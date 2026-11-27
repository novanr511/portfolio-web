#!/usr/bin/env node
/**
 * Scheduled publisher — mempromosikan artikel yang sudah lolos QA pada
 * publish_at tertentu. publish_at hanya mengontrol kapan slug masuk allowlist;
 * frontmatter date sengaja tidak diubah otomatis.
 *
 * Queue: docs/publish-queue.json
 *
 * Usage:
 *   node scripts/scheduled-publish.mjs --check   # validasi + rencana, tanpa tulis/deploy
 *   node scripts/scheduled-publish.mjs           # promosi + gate + build + deploy + verifikasi
 *
 * Prasyarat mode publish:
 *   - kredensial deploy: VERCEL_TOKEN, atau auth_mode "cli" (sesi CLI Vercel)
 *   - working tree bersih, kecuali file milik publisher (allowlist, queue, output/, temp)
 *   - lock tidak sedang dipegang run lain
 */
import { readFile, writeFile, appendFile, open, unlink, stat, rename } from "node:fs/promises";
import { appendFileSync, writeFileSync, renameSync, unlinkSync } from "node:fs";
import { execFileSync, execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const queuePath = join(root, "docs", "publish-queue.json");
const allowPath = join(root, "src", "lib", "curated-slugs.ts");
const configPath = join(root, "docs", "publish-config.json");
const successLog = join(root, "output", "scheduled-publish.log");
const errorLog = join(root, "output", "scheduled-publish-error.log");
const lockPath = join(root, "output", ".scheduled-publish.lock");
const checkOnly = process.argv.includes("--check");
const WIB = "Asia/Jakarta";
const VERCEL_CLI = "vercel@67.0.0";
const LOCK_MAX_AGE_MS = 2 * 60 * 60 * 1000;
const PUBLISHER_FILES = ["src/lib/curated-slugs.ts", "docs/publish-queue.json"];
const isPublisherFile = (path) =>
  PUBLISHER_FILES.includes(path) ||
  path.startsWith("output/") ||
  /^(?:src\/lib\/curated-slugs\.ts|docs\/publish-queue\.json)\.tmp-\d+$/.test(path);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fail = (message) => {
  throw new Error(message);
};

let errorHandled = false;
let emergencyHandler = null;
const reportFatal = (err) => {
  if (errorHandled) return;
  const message = err instanceof Error ? err.message : String(err);
  if (emergencyHandler) {
    emergencyHandler(`fatal: ${message}`);
    return;
  }
  errorHandled = true;
  console.error(`GAGAL: ${message}`);
  appendFile(errorLog, `[${new Date().toISOString()}] ${message}\n`, "utf8")
    .catch(() => {})
    .finally(() => process.exit(1));
};
process.on("uncaughtException", reportFatal);
process.on("unhandledRejection", reportFatal);

const localDateKey = (value) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: WIB,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));

function positiveInt(value, name, fallback) {
  const raw = value ?? fallback;
  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) fail(`${name} harus integer positif, diterima: ${JSON.stringify(raw)}`);
  return n;
}

async function atomicWrite(path, content) {
  const tmp = `${path}.tmp-${process.pid}`;
  await writeFile(tmp, content, "utf8");
  await rename(tmp, path);
}

async function acquireLock() {
  const payload = JSON.stringify({ pid: process.pid, createdAt: new Date().toISOString() });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const handle = await open(lockPath, "wx");
      try {
        await handle.writeFile(payload, "utf8");
      } catch (err) {
        await handle.close().catch(() => {});
        await unlink(lockPath).catch(() => {});
        throw err;
      }
      return handle;
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
      const info = await stat(lockPath).catch(() => null);
      if (!info || Date.now() - info.mtimeMs < LOCK_MAX_AGE_MS) {
        fail(`lock aktif: ${lockPath}. Tunggu atau hapus jika sudah stale (> 2 jam).`);
      }
      await unlink(lockPath).catch(() => {});
    }
  }
  fail(`tidak bisa membuat lock: ${lockPath}`);
}

function run(cmd) {
  console.log(`$ ${cmd}`);
  return execSync(cmd, { cwd: root, stdio: "inherit", timeout: 600000 });
}

function curl(args) {
  return execFileSync("curl", args, {
    cwd: root,
    encoding: "utf8",
    timeout: 40000,
    maxBuffer: 10 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function unrelatedChanges() {
  const output = execSync("git status --porcelain --untracked-files=all", {
    cwd: root,
    encoding: "utf8",
  });
  // Jangan trim seluruh output: baris pertama diawali spasi status.
  return output
    .split("\n")
    .filter(Boolean)
    .map((line) => line.slice(3))
    .filter((path) => !isPublisherFile(path));
}

// ---------- muat dan validasi state ----------
const queueText = await readFile(queuePath, "utf8");
const queue = JSON.parse(queueText);
if (!Array.isArray(queue)) fail("docs/publish-queue.json bukan array");

const seen = new Set();
for (const [i, entry] of queue.entries()) {
  for (const field of ["slug", "qa_approved", "publish_at", "status"]) {
    if (!(field in entry)) fail(`queue[${i}] kehilangan field ${field}`);
  }
  if (typeof entry.qa_approved !== "boolean") fail(`queue[${i}] qa_approved harus boolean`);
  if (!["queued", "published", "skipped", "failed", "deployed_unverified"].includes(entry.status)) {
    fail(`queue[${i}] status tidak dikenal: ${entry.status}`);
  }
  if (!/^[a-z0-9-]+$/.test(entry.slug)) fail(`queue[${i}] slug tidak valid: ${entry.slug}`);
  if (seen.has(entry.slug)) fail(`slug duplikat di queue: ${entry.slug}`);
  seen.add(entry.slug);
  if (!Number.isFinite(Date.parse(entry.publish_at))) fail(`publish_at tidak valid: ${entry.publish_at}`);
  if (!/[+-]\d{2}:\d{2}$/.test(entry.publish_at)) fail(`publish_at harus membawa offset: ${entry.publish_at}`);
}

const allow = await readFile(allowPath, "utf8");
if (!allow.includes("] as const;")) fail("penanda akhir allowlist tidak ditemukan");
const allowSlugs = new Set([...allow.matchAll(/^  "([a-z0-9-]+)",\r?$/gm)].map((m) => m[1]));
if (allowSlugs.size === 0) fail("allowlist kosong atau formatnya berubah");

// Rekonsiliasi entri yang sudah masuk allowlist tetapi masih "queued".
// Bisa terjadi bila run sebelumnya terhenti setelah stage sebelum queue ditulis.
let reconciledCount = 0;
for (const entry of queue) {
  if (entry.status === "queued" && allowSlugs.has(entry.slug)) {
    entry.status = "deployed_unverified";
    entry.note = `${entry.note || ""} slug sudah ada di allowlist saat startup; butuh verifikasi manual`.trim();
    reconciledCount++;
  }
}
// Entri deployed_unverified dari run sebelumnya bisa diverifikasi ulang.
if (!checkOnly) {
  for (const entry of queue) {
    if (entry.status !== "deployed_unverified") continue;
    const needle = `https://novandri.com/articles/${entry.slug}`;
    try {
      const xml = curl(["-fsS", "--max-time", "20", "https://novandri.com/sitemap.xml"]);
      const code = curl(["-sS", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "15", needle]);
      if (xml.includes(needle) && code === "200") {
        entry.status = "published";
        entry.published_at = new Date().toISOString();
        entry.note = `${entry.note || ""} terverifikasi saat startup`.trim();
        reconciledCount++;
      }
    } catch {}
  }
}
if (reconciledCount) {
  console.warn(`PERINGATAN: ${reconciledCount} entri queue direkonsiliasi.`);
}

const cfg = JSON.parse(await readFile(configPath, "utf8"));
const MAX_PER_DAY = positiveInt(process.env.MAX_PER_DAY ?? cfg.max_per_day, "MAX_PER_DAY", 15);
const MAX_PER_RUN = positiveInt(process.env.MAX_PER_RUN ?? cfg.max_per_run, "MAX_PER_RUN", 1);
const authMode = process.env.PUBLISH_AUTH_MODE ?? cfg.auth_mode ?? "token";
if (!["token", "cli"].includes(authMode)) fail(`auth_mode tidak dikenal: ${authMode}`);

const now = new Date();
const todayKey = localDateKey(now);
const doneToday = queue.filter((entry) => {
  if (entry.status !== "published" || !entry.published_at) return false;
  if (!Number.isFinite(Date.parse(entry.published_at))) return false;
  return localDateKey(entry.published_at) === todayKey;
}).length;
const capacity = Math.max(0, MAX_PER_DAY - doneToday);

const due = queue
  .filter(
    (entry) =>
      entry.status === "queued" &&
      entry.qa_approved === true &&
      !allowSlugs.has(entry.slug) &&
      Date.parse(entry.publish_at) <= now.getTime()
  )
  .sort((a, b) => Date.parse(a.publish_at) - Date.parse(b.publish_at))
  .slice(0, Math.min(capacity, MAX_PER_RUN));

console.log(`sekarang: ${now.toISOString()} (${todayKey} WIB)`);
console.log(
  `sudah publish hari ini: ${doneToday} | kuota: ${capacity} (maks ${MAX_PER_DAY}/hari, maks ${MAX_PER_RUN}/run)`
);
console.log(`due diproses: ${due.length} artikel`);
for (const entry of due) console.log(`  ${entry.slug} (${entry.publish_at})`);

if (due.length > 0) {
  const staleDates = [];
  for (const entry of due) {
    const file = join(root, "src", "content", "articles", `${entry.slug}.mdx`);
    try {
      const text = await readFile(file, "utf8");
      const match = text.match(/^date:\s*"?([\d-]+)"?/m);
      if (match && match[1] < todayKey) staleDates.push(`${entry.slug} (frontmatter ${match[1]})`);
    } catch {
      console.warn(`PERINGATAN file tidak ada: ${entry.slug}`);
    }
  }
  if (staleDates.length) {
    console.warn(`PERINGATAN tanggal frontmatter lebih lama dari hari publish:\n  ${staleDates.join("\n  ")}`);
  }
}

if (checkOnly) {
  const tokenReady = Boolean(process.env.VERCEL_TOKEN?.trim());
  let changes = [];
  try {
    changes = unrelatedChanges();
  } catch {
    changes = ["<git status gagal>"];
  }
  console.log(`preflight --check: VERCEL_TOKEN ${tokenReady ? "ada" : "TIDAK ada"}`);
  console.log(`preflight --check: auth_mode ${authMode}${authMode === "cli" ? " (sesi CLI Vercel)" : ""}`);
  console.log(`preflight --check: entri perlu rekonsiliasi: ${reconciledCount}`);
  console.log(`preflight --check: perubahan di luar file publisher: ${changes.length}`);
  if (changes.length) console.log(`  contoh: ${changes.slice(0, 5).join(", ")}`);
  console.log("mode check: tidak ada penulisan, tidak ada deploy.");
  process.exit(0);
}

// Persist rekonsiliasi sebelum kemungkinan exit karena tidak ada artikel due.
if (reconciledCount) {
  await atomicWrite(queuePath, JSON.stringify(queue, null, 2) + "\n");
}

if (due.length === 0) {
  console.log("tidak ada artikel due; tidak ada penulisan atau deploy.");
  process.exit(0);
}

// ---------- preflight sebelum mutasi apa pun ----------
let token;
try {
  token = process.env.VERCEL_TOKEN?.trim();
  const allowCli = authMode === "cli" || process.env.ALLOW_CACHED_VERCEL_AUTH === "1";
  if (!token && !allowCli) {
    fail(
      'Kredensial deploy tidak ada: set VERCEL_TOKEN atau auth_mode: "cli" di docs/publish-config.json. ' +
        "Tidak ada perubahan yang dilakukan."
    );
  }

  const changes = unrelatedChanges();
  if (changes.length && process.env.ALLOW_DIRTY_TREE !== "1") {
    fail(
      `working tree memiliki ${changes.length} perubahan di luar file publisher. ` +
        `Commit dulu atau set ALLOW_DIRTY_TREE=1 jika disengaja. Contoh: ${changes.slice(0, 5).join(", ")}`
    );
  }

  if (!token) {
    let whoami;
    try {
      whoami = execFileSync("npx", ["-y", VERCEL_CLI, "whoami"], {
        cwd: root,
        encoding: "utf8",
        timeout: 120000,
        maxBuffer: 1024 * 1024,
        env: { ...process.env, CI: "1" },
        stdio: ["ignore", "pipe", "pipe"],
      }).trim();
    } catch (err) {
      const detail = String(err.stderr || err.message).split("\n").filter(Boolean).slice(-6).join("\n");
      fail(`sesi CLI Vercel tidak tersedia: ${detail}`);
    }
    const expectedAccount = process.env.VERCEL_ACCOUNT ?? "novandri511";
    if (whoami !== expectedAccount) {
      fail(`sesi CLI Vercel ${whoami} tidak cocok dengan akun diharapkan ${expectedAccount}`);
    }
    console.log(`menggunakan sesi CLI Vercel: ${whoami}`);
  }

  let vercelLink;
  try {
    vercelLink = JSON.parse(await readFile(join(root, ".vercel", "project.json"), "utf8"));
  } catch (err) {
    fail(`.vercel/project.json tidak bisa dibaca: ${err.message}`);
  }
  const expectedProject = process.env.VERCEL_PROJECT_NAME ?? "portfolio-web";
  if (vercelLink.projectName !== expectedProject) {
    fail(`proyek Vercel tertaut ${vercelLink.projectName}, diharapkan ${expectedProject}`);
  }
} catch (err) {
  errorHandled = true;
  console.error(`GAGAL: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}

let lockHandle;
let lockOwned = false;
let allowStaged = false;
let deployed = false;
let completed = false;

const syncCleanup = (message) => {
  if (allowStaged && !deployed) {
    try {
      const tmp = `${allowPath}.tmp-${process.pid}`;
      writeFileSync(tmp, allow, "utf8");
      renameSync(tmp, allowPath);
    } catch (restoreError) {
      console.error(`ROLLBACK allowlist gagal: ${restoreError.message}`);
    }
  }
  for (const entry of due) {
    if (entry.status !== "queued") continue;
    if (deployed) {
      entry.status = "deployed_unverified";
      entry.note = `${entry.note || ""} ${message}`.trim();
    } else {
      entry.last_attempt_at = new Date().toISOString();
      entry.last_error = message;
    }
  }
  try {
    const tmp = `${queuePath}.tmp-${process.pid}`;
    writeFileSync(tmp, JSON.stringify(queue, null, 2) + "\n", "utf8");
    renameSync(tmp, queuePath);
  } catch {}
  if (lockOwned) {
    try {
      unlinkSync(lockPath);
    } catch {}
  }
};

const abortNow = (reason) => {
  if (errorHandled || completed) return;
  errorHandled = true;
  const message = reason.startsWith("fatal: ") ? reason.slice(7) : `proses dihentikan oleh ${reason}`;
  console.error(`GAGAL: ${message}`);
  try {
    appendFileSync(errorLog, `[${new Date().toISOString()}] ${message}\n`, "utf8");
  } catch {}
  syncCleanup(message);
  process.exit(1);
};

emergencyHandler = (message) => abortNow(message);
process.on("SIGTERM", () => abortNow("SIGTERM"));
process.on("SIGINT", () => abortNow("SIGINT"));

try {
  lockHandle = await acquireLock();
  lockOwned = true;

  for (const entry of due) {
    const file = join(root, "src", "content", "articles", `${entry.slug}.mdx`);
    try {
      await readFile(file);
    } catch {
      entry.status = "skipped";
      entry.note = `${entry.note || ""} file tidak ada saat publish`.trim();
      entry.last_attempt_at = new Date().toISOString();
      entry.last_error = `file artikel tidak ada: ${entry.slug}`;
      fail(`file artikel tidak ada: ${entry.slug}`);
    }
  }

  const additions = due.filter((entry) => entry.status === "queued").map((entry) => `  "${entry.slug}",\n`);
  const endMarker = allow.lastIndexOf("] as const;");
  const nextAllow = allow.slice(0, endMarker) + additions.join("") + allow.slice(endMarker);

  // Stage allowlist supaya gate dan build berjalan pada state yang akan di-deploy.
  await atomicWrite(allowPath, nextAllow);
  allowStaged = true;

  run("node scripts/check-mdx.mjs");
  run("node scripts/check-articles.mjs");
  run("node scripts/check-title-duplicates.mjs");
  run("npx tsc --noEmit");
  run("npm run build");

  let deployOutput;
  try {
    deployOutput = execFileSync("npx", ["-y", VERCEL_CLI, "deploy", "--prod", "--yes"], {
      cwd: root,
      encoding: "utf8",
      timeout: 600000,
      maxBuffer: 10 * 1024 * 1024,
      env: token ? { ...process.env, VERCEL_TOKEN: token, CI: "1" } : { ...process.env, CI: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (err) {
    const detail = String(err.stderr || err.message).split("\n").filter(Boolean).slice(-8).join("\n");
    fail(`deploy gagal: ${detail}`);
  }
  deployed = true;
  const urlMatch = deployOutput.match(/https:\/\/[^\s"']+/);
  console.log(`deploy URL: ${urlMatch ? urlMatch[0] : "(tidak ter-ekstrak dari output CLI)"}`);

  // Verifikasi spesifik, bukan sekadar menghitung jumlah artikel di sitemap.
  for (const entry of due) {
    if (entry.status !== "queued") continue;
    const needle = `https://novandri.com/articles/${entry.slug}`;
    let inSitemap = false;
    for (let attempt = 0; attempt < 5 && !inSitemap; attempt++) {
      if (attempt > 0) await sleep(5000);
      const xml = curl(["-fsS", "--max-time", "30", "https://novandri.com/sitemap.xml"]);
      inSitemap = xml.includes(needle);
    }
    if (!inSitemap) fail(`slug ${entry.slug} tidak muncul di sitemap setelah deploy`);

    let status = "";
    for (let attempt = 0; attempt < 3 && status !== "200"; attempt++) {
      if (attempt > 0) await sleep(5000);
      status = curl(["-sS", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "20", needle]);
    }
    if (status !== "200") fail(`HTTP ${status || "tidak ada respons"} untuk ${needle}`);

    // Semua slug di-deploy bersamaan, jadi tandai satu per satu setelah terverifikasi.
    entry.status = "published";
    entry.published_at = new Date().toISOString();
  }
  await atomicWrite(queuePath, JSON.stringify(queue, null, 2) + "\n");
  await appendFile(
    successLog,
    `[${new Date().toISOString()}] published ${due.filter((entry) => entry.status === "published").length} artikel; ${due.map((entry) => entry.slug).join(", ")}\n`,
    "utf8"
  );
  completed = true;
  console.log("selesai.");
} catch (err) {
  errorHandled = true;
  const message = err instanceof Error ? err.message : String(err);
  console.error(`GAGAL: ${message}`);
  await appendFile(errorLog, `[${new Date().toISOString()}] ${message}\n`, "utf8").catch(() => {});

  // Kalau deploy sudah berhasil, jangan rollback allowlist: artikel sudah live.
  if (allowStaged && !deployed) {
    await atomicWrite(allowPath, allow).catch((restoreError) => {
      console.error(`ROLLBACK allowlist gagal: ${restoreError.message}`);
    });
  }
  for (const entry of due) {
    if (entry.status !== "queued") continue;
    if (deployed) {
      entry.status = "deployed_unverified";
      entry.note = `${entry.note || ""} deploy berhasil tapi verifikasi gagal: ${message}`.trim();
    } else {
      entry.last_attempt_at = new Date().toISOString();
      entry.last_error = message;
    }
  }
  await atomicWrite(queuePath, JSON.stringify(queue, null, 2) + "\n").catch((writeError) => {
    console.error(`GAGAL menulis queue: ${writeError.message}`);
  });
  process.exitCode = 1;
} finally {
  if (lockHandle) {
    await lockHandle.close().catch(() => {});
    if (lockOwned) await unlink(lockPath).catch(() => {});
  }
}
