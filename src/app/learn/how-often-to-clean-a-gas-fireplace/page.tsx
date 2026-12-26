import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  HOW_OFTEN_FAQS,
  HowOftenArticle,
} from "@/components/learn/HowOftenArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("how-often-to-clean-a-gas-fireplace")!;

export const metadata: Metadata = learnMetadata({
  path: guide.href,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function HowOftenPage() {
  return (
    <>
      <LearnJsonLd
        path={guide.href}
        title={guide.title}
        description={guide.description}
        faqs={HOW_OFTEN_FAQS}
      />
      <HowOftenArticle />
    </>
  );
}
