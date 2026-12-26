import type { Metadata } from "next";
import { LearnJsonLd, learnMetadata } from "@/components/LearnArticleLayout";
import {
  LOG_SOOT_FAQS,
  LogSootArticle,
} from "@/components/learn/LogSootArticle";
import { getLearnGuide } from "@/lib/learn-guides";

const guide = getLearnGuide("gas-fireplace-log-placement-soot")!;

export const metadata: Metadata = learnMetadata({
  path: guide.href,
  title: guide.seoTitle,
  description: guide.description,
  keyword: guide.keyword,
});

export default function LogSootPage() {
  return (
    <>
      <LearnJsonLd
        path={guide.href}
        title={guide.title}
        description={guide.description}
        faqs={LOG_SOOT_FAQS}
      />
      <LogSootArticle />
    </>
  );
}
