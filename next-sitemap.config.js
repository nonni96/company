/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://[domain].is",
  generateRobotsTxt: true,
  alternateRefs: [
    {
      href: "https://[domain].is",
      hreflang: "is",
    },
    {
      href: "https://[domain].is/en",
      hreflang: "en",
    },
  ],
};
