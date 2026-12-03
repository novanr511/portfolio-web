import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { answers } from "@/lib/answers";

export const metadata: Metadata = {
  title: "Answers for buyers",
  description: "Direct answers to the questions buyers ask about web development, technical SEO and data analysis work.",
  alternates: { canonical: "/answers" },
};

export default function AnswersIndex() {
  return (
    <ViewTransition enter={{ default: "none" }} exit={{ default: "none" }} default="none">
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-16">
        <Link href="/" className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"><span aria-hidden>←</span> Home</Link>
        <header className="mt-9">
          <p className="page-eyebrow">Buyer questions</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Answers</h1>
          <p className="page-subtitle mt-4 max-w-2xl text-[16px]">One question per page, answered first, with evidence and stated limits.</p>
        </header>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {answers.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 4) * 30}>
              <Link href={`/answers/${a.slug}`} className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5">
                <h2 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">{a.title}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{a.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </ViewTransition>
  );
}
