import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["is", "en"],
  defaultLocale: "is",
  localePrefix: {
    mode: "as-needed",
  },
});
