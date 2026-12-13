import type { Metadata } from "next";
import SearchClient from "./search-client";

export const metadata: Metadata = {
  title: "Search",
  description: "Search articles, data stories, and data notes on novandri.com.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
      <p className="page-eyebrow">Search</p>
      <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Search this site</h1>
      <div className="mt-8">
        <SearchClient />
      </div>
    </div>
  );
}
