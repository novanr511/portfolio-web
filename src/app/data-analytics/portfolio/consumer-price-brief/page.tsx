import type { Metadata } from "next";
import Content from "@/content/data-analytics/portfolio/consumer-price-brief.mdx";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Consumer price inflation: peak, decline and renewed pressure",
  description: "Peak-to-latest inflation comparison across nine countries, separating sustained decline from renewed pressure.",
  alternates: { canonical: "/data-analytics/portfolio/consumer-price-brief" },
  openGraph: {
    siteName: "Rachmadwipa Novandri",
    title: "Consumer price inflation: peak, decline and renewed pressure: Rachmadwipa Novandri",
    description: "Peak-to-latest inflation comparison across nine countries, separating sustained decline from renewed pressure.",
    url: "/data-analytics/portfolio/consumer-price-brief",
    images: [`${site.url}/opengraph-image`],
  },
  twitter: { card: "summary_large_image", title: "Consumer price inflation: peak, decline and renewed pressure", description: "Peak-to-latest inflation comparison across nine countries, separating sustained decline from renewed pressure." },
};

export default function Page() {
  return (
    <PortfolioCasePage
      eyebrow="Portfolio case study"
      title="Consumer price inflation: peak, decline and renewed pressure"
      summary="Peak-to-latest inflation comparison across nine countries, separating sustained decline from renewed pressure."
      sourceLabel="World Bank Open Data, FP.CPI.TOTL.ZG"
      sourceUrl="https://api.worldbank.org/v2/country/LKA/indicator/FP.CPI.TOTL.ZG?format=json"
    >
      <Content />
    </PortfolioCasePage>
  );
}
