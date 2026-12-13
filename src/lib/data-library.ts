import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

export type DatasetColumn = {
  name: string;
  type: string;
  unit: string;
  definition: string;
};

export type DatasetEntry = {
  id: string;
  title: string;
  domain: string;
  source_title: string;
  source_url: string;
  retrieved_at: string;
  license_note: string;
  unit: string;
  frequency: string;
  geography: string;
  period_start: string;
  period_end: string;
  columns: DatasetColumn[];
  file: string;
  checksum: string;
  stories: string[];
  method_note: string;
  revision_note: string;
};

const registryDir = path.join(process.cwd(), "data", "registry");

let datasetsCache: Promise<DatasetEntry[]> | null = null;

export async function getDatasets(): Promise<DatasetEntry[]> {
  datasetsCache ??= loadDatasets();
  return datasetsCache;
}

async function loadDatasets(): Promise<DatasetEntry[]> {
  const files = (await readdir(registryDir)).filter((file) => file.endsWith(".json")).sort();
  const entries = await Promise.all(
    files.map(async (file) => JSON.parse(await readFile(path.join(registryDir, file), "utf8")) as DatasetEntry)
  );
  return entries.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getDataset(id: string): Promise<DatasetEntry | null> {
  if (!/^[a-z0-9-]+$/.test(id)) return null;
  const entries = await getDatasets();
  return entries.find((entry) => entry.id === id) ?? null;
}

export async function readDatasetRows(entry: DatasetEntry, limit?: number): Promise<string[][]> {
  if (!/^[a-z0-9-]+$/.test(entry.id)) return [];
  const file = path.join(process.cwd(), "data", "datasets", entry.id + ".csv");
  const raw = await readFile(file, "utf8");
  const lines = raw.trim().split("\n").map((line) => line.trim());
  const rows = lines.map((line) => line.split(",")).filter((row) => row.length === 2);
  return limit ? rows.slice(0, limit) : rows;
}
