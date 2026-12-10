import type { Metadata } from "next";
import { OMAHA_FAQS, OmahaServicesPage } from "@/components/OmahaServicesPage";
import { cityPlace } from "@/lib/places";
import { documentTitle } from "@/lib/seo";
import { businessId, site } from "@/lib/site";

const path = "/professional-grill-cleaning-repair-services-in-omaha-nebraska";
const title = documentTitle("Omaha Grill Cleaning & Repair");
const description =
  "Mobile professional grill cleaning and repair in Omaha, NE. 50-step deep cleans, maintenance, multi-tenant service, and grill repair for Weber, Traeger, built-ins, and more. Serving Elkhorn, Gretna, The Ridges, and the Omaha metro.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  keywords: [
    "grill cleaning Omaha",
    "professional grill cleaning Omaha Nebraska",
    "grill repair Omaha",
    "Weber grill cleaning Omaha",
    "Traeger cleaning Omaha",
    "built-in grill cleaning Omaha",
    "mobile grill cleaning Elkhorn",
    "grill cleaning Gretna NE",
    "outdoor kitchen cleaning Omaha",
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
        alt: "Professional grill cleaning in Omaha, Nebraska",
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

function OmahaJsonLd() {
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
    about: [cityPlace("Omaha"), { "@id": businessId }],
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
        name: "Omaha Grill Cleaning & Repair",
        item: pageUrl,
      },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: OMAHA_FAQS.map((item) => ({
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

export default function OmahaServicesRoute() {
  return (
    <>
      <OmahaJsonLd />
      <OmahaServicesPage />
    </>
  );
}
