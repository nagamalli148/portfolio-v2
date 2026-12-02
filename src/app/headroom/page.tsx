import type { Metadata } from "next";
import { CaseStudyPage } from "@/src/components/CaseStudyPage";
import { portfolioContent } from "@/src/content";

export const metadata: Metadata = {
  title: "Headroom Case Study - Malli",
  description:
    "How research, a study-first concept, and the Glass Sanctuary design system shaped Headroom.",
};

export default function HeadroomPage() {
  return (
    <CaseStudyPage
      caseStudy={portfolioContent.caseStudies.headroom}
      previousHref="/paynora"
      previousLabel="← Previous: PayNora"
    />
  );
}
