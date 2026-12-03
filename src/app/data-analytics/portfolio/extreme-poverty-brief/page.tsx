import type { Metadata } from "next";
import Content from "@/content/data-analytics/portfolio/extreme-poverty-brief.mdx";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Extreme poverty: where the decline stalled",
  description: "A cross-country first-to-latest and previous-to-latest comparison that separates sustained decline from flat or reversed series.",
  alternates: { canonical: "/data-analytics/portfolio/extreme-poverty-brief" },
  openGraph: {
    siteName: "Rachmadwipa Novandri",
    title: "Extreme poverty: where the decline stalled: Rachmadwipa Novandri",
    description: "A cross-country first-to-latest and previous-to-latest comparison that separates sustained decline from flat or reversed series.",
    url: "/data-analytics/portfolio/extreme-poverty-brief",
    images: [`${site.url}/opengraph-image`],
  },
  twitter: { card: "summary_large_image", title: "Extreme poverty: where the decline stalled", description: "A cross-country first-to-latest and previous-to-latest comparison that separates sustained decline from flat or reversed series." },
};

export default function Page() {
  return (
    <PortfolioCasePage
      eyebrow="Portfolio case study"
      title="Extreme poverty: where the decline stalled"
      summary="A cross-country first-to-latest and previous-to-latest comparison that separates sustained decline from flat or reversed series."
      sourceLabel="World Bank Open Data, SI.POV.DDAY"
      sourceUrl="https://api.worldbank.org/v2/country/IND/indicator/SI.POV.DDAY?format=json"
    >
      <Content />
    </PortfolioCasePage>
  );
}
