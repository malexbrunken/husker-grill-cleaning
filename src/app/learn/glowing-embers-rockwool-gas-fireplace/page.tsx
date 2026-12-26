import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  ROCKWOOL_FAQS,
  RockwoolArticle,
} from "@/components/learn/RockwoolArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("glowing-embers-rockwool-gas-fireplace")!;

export const metadata: Metadata = learnMetadata({
  path: guide.href,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function RockwoolPage() {
  return (
    <>
      <LearnJsonLd
        path={guide.href}
        title={guide.title}
        description={guide.description}
        faqs={ROCKWOOL_FAQS}
      />
      <RockwoolArticle />
    </>
  );
}
