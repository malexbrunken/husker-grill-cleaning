import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  VENT_FAQS,
  VentTypeArticle,
} from "@/components/learn/VentTypeArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("direct-vent-vs-vented-gas-logs-cleaning")!;

export const metadata: Metadata = learnMetadata({
  path: guide.href,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function VentTypePage() {
  return (
    <>
      <LearnJsonLd
        path={guide.href}
        title={guide.title}
        description={guide.description}
        faqs={VENT_FAQS}
      />
      <VentTypeArticle />
    </>
  );
}
