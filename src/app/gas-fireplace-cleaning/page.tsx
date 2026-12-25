import type { Metadata } from "next";
import {
  GAS_FIREPLACE_FAQS,
  GasFireplaceCleaningPage,
} from "@/components/GasFireplaceCleaningPage";
import { cityPlace, nebraskaPlace } from "@/lib/places";
import { businessId, site } from "@/lib/site";

const path = "/gas-fireplace-cleaning";
const title =
  "Gas Fireplace Cleaning in Lincoln & Omaha, NE | Husker Grill Cleaning";
const description =
  "Gas fireplace cleaning in Lincoln and Omaha, NE. Flat $199 + tax Refresh and $269 + tax firebox restoration for indoor, seasonal-room, and outdoor gas fireplaces.";

const MAPPED_CITIES = [
  "Lincoln",
  "Hickman",
  "Waverly",
  "Roca",
  "Omaha",
  "Gretna",
  "Papillion",
  "La Vista",
  "Bellevue",
  "Elkhorn",
  "Valley",
] as const;

const UNMAPPED_CITIES = ["Seward", "Crete", "Bennington", "Ralston"] as const;

function fireplaceAreaServed() {
  return [
    ...MAPPED_CITIES.map((city) => cityPlace(city)),
    ...UNMAPPED_CITIES.map((city) => ({
      "@type": "City" as const,
      name: city,
      containedInPlace: nebraskaPlace(),
    })),
  ];
}

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  keywords: [
    "gas fireplace cleaning",
    "gas fireplace cleaning Lincoln NE",
    "gas fireplace cleaning Omaha NE",
    "gas fireplace glass cleaning",
    "gas log cleaning",
    "gas fireplace refresh",
    "firebox restoration",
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
        url: "/brand/logo-square.webp",
        width: 1200,
        height: 630,
        alt: "Gas fireplace cleaning in Lincoln and Omaha, NE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/brand/logo-square.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function GasFireplaceJsonLd() {
  const pageUrl = `${site.domain}${path}`;
  const areaServed = fireplaceAreaServed();

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.name,
    description:
      "Gas fireplace cleaning for working direct-vent gas fireplaces and vented gas log sets in the Lincoln and Omaha metros.",
    url: site.domain,
    telephone: site.phoneTel,
    email: site.email,
    image: `${site.domain}/brand/logo-square.webp`,
    priceRange: "$$",
    openingHours: site.hours.openingHours,
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.googleReviews.ratingValue,
      bestRating: site.googleReviews.bestRating,
      reviewCount: site.googleReviews.reviewCount,
    },
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Gas Fireplace Cleaning",
    serviceType: "Gas fireplace cleaning",
    description,
    url: pageUrl,
    provider: { "@id": businessId },
    areaServed,
    offers: [
      {
        "@type": "Offer",
        name: "Gas Fireplace Refresh",
        price: "199",
        priceCurrency: "USD",
        description:
          "Gas Fireplace Refresh, about 60 to 75 minutes on site. Price is $199 + tax.",
      },
      {
        "@type": "Offer",
        name: "Full Firebox Restoration",
        price: "269",
        priceCurrency: "USD",
        description:
          "Full Firebox Restoration, about 90 to 120 minutes on site. Price is $269 + tax.",
      },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: GAS_FIREPLACE_FAQS.map((item) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}

export default function GasFireplaceCleaningRoute() {
  return (
    <>
      <GasFireplaceJsonLd />
      <GasFireplaceCleaningPage />
    </>
  );
}
