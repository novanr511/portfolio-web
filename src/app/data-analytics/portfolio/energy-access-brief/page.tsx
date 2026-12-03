import type { Metadata } from "next";
import Content from "@/content/data-analytics/portfolio/energy-access-brief.mdx";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electricity access: who closed the gap and who stalled",
  description: "A cross-country read of eight-year electricity-access observations, with a decision on where a gap-closing programme belongs.",
  alternates: { canonical: "/data-analytics/portfolio/energy-access-brief" },
  openGraph: {
    siteName: "Rachmadwipa Novandri",
    title: "Electricity access: who closed the gap and who stalled: Rachmadwipa Novandri",
    description: "A cross-country read of eight-year electricity-access observations, with a decision on where a gap-closing programme belongs.",
    url: "/data-analytics/portfolio/energy-access-brief",
    images: [`${site.url}/opengraph-image`],
  },
  twitter: { card: "summary_large_image", title: "Electricity access: who closed the gap and who stalled", description: "A cross-country read of eight-year electricity-access observations, with a decision on where a gap-closing programme belongs." },
};

export default function Page() {
  return (
    <PortfolioCasePage
      eyebrow="Portfolio case study"
      title="Electricity access: who closed the gap and who stalled"
      summary="A cross-country read of eight-year electricity-access observations, with a decision on where a gap-closing programme belongs."
      sourceLabel="World Bank Open Data, EG.ELC.ACCS.ZS"
      sourceUrl="https://api.worldbank.org/v2/country/UGA/indicator/EG.ELC.ACCS.ZS?format=json"
    >
      <Content />
    </PortfolioCasePage>
  );
}
