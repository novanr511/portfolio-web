import type { Metadata } from "next";
import Content from "@/content/data-analytics/portfolio/data-library-reproducibility.mdx";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "A reproducible public-data library",
  description: "How 900 sourced notes and graphics are regenerated from batch manifests and four validation scripts.",
  alternates: { canonical: "/data-analytics/portfolio/data-library-reproducibility" },
  openGraph: {
    siteName: "Rachmadwipa Novandri",
    title: "A reproducible public-data library: Rachmadwipa Novandri",
    description: "How 900 sourced notes and graphics are regenerated from batch manifests and four validation scripts.",
    url: "/data-analytics/portfolio/data-library-reproducibility",
    images: [`${site.url}/opengraph-image`],
  },
  twitter: { card: "summary_large_image", title: "A reproducible public-data library", description: "How 900 sourced notes and graphics are regenerated from batch manifests and four validation scripts." },
};

export default function Page() {
  return (
    <PortfolioCasePage
      eyebrow="Portfolio case study"
      title="A reproducible public-data library"
      summary="How 900 sourced notes and graphics are regenerated from batch manifests and four validation scripts."
      sourceLabel="World Bank Open Data and SEC XBRL endpoints"
      sourceUrl="https://api.worldbank.org/v2/country/IDN/indicator/NY.GDP.MKTP.CD?format=json"
    >
      <Content />
    </PortfolioCasePage>
  );
}
