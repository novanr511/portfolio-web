import type { Metadata } from "next";
import Content from "@/content/data-analytics/portfolio/subscription-churn-retention.mdx";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { site } from "@/lib/site";

const title = "Subscription churn: who renews and who leaves";
const description =
  "A subscription churn and retention case study on anonymized KKBox data: auto-renew, plan length, tenure, revenue concentration and a user-level model check.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/data-analytics/portfolio/subscription-churn-retention" },
  openGraph: {
    siteName: "Rachmadwipa Novandri",
    title: title + ": Rachmadwipa Novandri",
    description,
    url: "/data-analytics/portfolio/subscription-churn-retention",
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
      summary="Subscription events turned into churn segments, a revenue view and a model check, with the label's limits stated."
      sourceLabel="Kaggle: WSDM KKBox churn prediction challenge"
      sourceUrl="https://www.kaggle.com/c/kkbox-churn-prediction-challenge"
      retrievedAt="2026-12-09"
    >
      <Content />
    </PortfolioCasePage>
  );
}