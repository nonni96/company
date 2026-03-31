const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://[domain].is";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "innon",
    url: SITE_URL,
    email: "hello@[domain].is",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Reykjavík",
      addressCountry: "IS",
    },
    serviceType: [
      "Web Design",
      "Web Development",
      "SEO",
      "Website Hosting",
    ],
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "innon",
    url: SITE_URL,
  };
}
