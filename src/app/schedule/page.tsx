import type { Metadata } from "next";
import { SCHEDULE_FAQS, SchedulePage } from "@/components/SchedulePage";
import { documentTitle } from "@/lib/seo";
import { ONLINE_SCHEDULING_ENABLED, site } from "@/lib/site";

const path = "/schedule";
const title = documentTitle(
  ONLINE_SCHEDULING_ENABLED ? "Schedule Grill Cleaning" : "Winter Grill Scheduling",
);
const description = ONLINE_SCHEDULING_ENABLED
  ? "Reserve your Husker Grill Cleaning appointment online via Housecall Pro, call (402) 672-6272, or email photos. No payment due today. No one needs to be home. Omaha & Lincoln."
  : `Online scheduling is paused for winter. Call, text, or email Husker Grill Cleaning at ${site.phoneDisplay} or ${site.email}. Omaha and Lincoln metros.`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  keywords: ONLINE_SCHEDULING_ENABLED
    ? [
        "schedule grill cleaning",
        "book grill cleaning Omaha",
        "book grill cleaning Lincoln",
        "Husker Grill Cleaning appointment",
        "Housecall Pro grill cleaning",
      ]
    : [
        "schedule grill cleaning",
        "winter grill cleaning Omaha",
        "winter grill cleaning Lincoln",
        "Husker Grill Cleaning appointment",
        "call to schedule grill cleaning",
      ],
  alternates: {
    canonical: path,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: path,
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: "/images/hero.webp",
        width: 1200,
        height: 630,
        alt: "Schedule Husker Grill Cleaning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function ScheduleJsonLd() {
  const pageUrl = `${site.domain}${path}`;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: site.name,
      url: site.domain,
    },
    potentialAction: ONLINE_SCHEDULING_ENABLED
      ? {
          "@type": "ReserveAction",
          target: site.bookingUrl,
          name: "Reserve My Appointment",
        }
      : {
          "@type": "CommunicateAction",
          name: "Call, text, or email to schedule",
          target: [
            `tel:${site.phoneTel}`,
            `sms:${site.phoneTel}`,
            `mailto:${site.email}`,
          ],
        },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: site.domain,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Schedule",
        item: pageUrl,
      },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SCHEDULE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}

export default function ScheduleRoute() {
  return (
    <>
      <ScheduleJsonLd />
      <SchedulePage />
    </>
  );
}
