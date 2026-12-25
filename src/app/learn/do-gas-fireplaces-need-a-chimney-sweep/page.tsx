import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  CHIMNEY_FAQS,
  ChimneySweepArticle,
} from "@/components/learn/ChimneySweepArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("do-gas-fireplaces-need-a-chimney-sweep")!;
const path = guide.href;

export const metadata: Metadata = learnMetadata({
  path,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function ChimneySweepPage() {
  return (
    <>
      <LearnJsonLd
        path={path}
        title={guide.title}
        description={guide.description}
        faqs={CHIMNEY_FAQS}
      />
      <ChimneySweepArticle />
    </>
  );
}
