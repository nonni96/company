import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://[domain].is";

interface PageMetadataOptions {
  title: string;
  description: string;
  locale: string;
  path: string;
  ogLocale: string;
}

export function generatePageMetadata({
  title,
  description,
  locale,
  path,
  ogLocale,
}: PageMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const alternatePath = locale === "is" ? `/en${path === "/" ? "" : path}` : path.replace(/^\/en/, "") || "/";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "innon",
      locale: ogLocale,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/og/default.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    alternates: {
      canonical: url,
      languages: {
        is: `${SITE_URL}${locale === "is" ? path : alternatePath}`,
        en: `${SITE_URL}${locale === "en" ? path : alternatePath}`,
      },
    },
  };
}
