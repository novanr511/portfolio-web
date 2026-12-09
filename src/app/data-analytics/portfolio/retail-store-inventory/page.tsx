import type { Metadata } from "next";
import Content from "@/content/data-analytics/portfolio/retail-store-inventory.mdx";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { site } from "@/lib/site";

const title = "Retail store inventory: a stock review workflow";
const description =
  "A store level sales and stock review built on public synthetic data, with a live Excel workbook, SQL queries and explicit data quality checks.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/data-analytics/portfolio/retail-store-inventory" },
  openGraph: {
    siteName: "Rachmadwipa Novandri",
    title: title + ": Rachmadwipa Novandri",
    description,
    url: "/data-analytics/portfolio/retail-store-inventory",
    images: [`${site.url}/opengraph-image`],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Page() {
  return (
    <PortfolioCasePage
      eyebrow="Portfolio case study"
      title={title}
      summary="Daily store and product data turned into a stock review queue, with the Excel workbook and SQL left visible."
      sourceLabel="Kaggle: Retail Store Inventory and Sales Data"
      sourceUrl="https://www.kaggle.com/datasets/sandhyapeesara/retail-store-inventory"
      retrievedAt="2026-12-09"
    >
      <Content />
    </PortfolioCasePage>
  );
}