import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ko", "en"],
  defaultLocale: "ko",
  pathnames: {
    "/": "/",
    "/about": {
      ko: "/about",
      en: "/about",
    },
    "/instructors": {
      ko: "/instructors",
      en: "/instructors",
    },
    "/instructors/[slug]": {
      ko: "/instructors/[slug]",
      en: "/instructors/[slug]",
    },
    "/courses": {
      ko: "/courses",
      en: "/courses",
    },
    "/courses/[slug]": {
      ko: "/courses/[slug]",
      en: "/courses/[slug]",
    },
    "/contact": {
      ko: "/contact",
      en: "/contact",
    },
    "/privacy": {
      ko: "/privacy",
      en: "/privacy",
    },
    "/terms": {
      ko: "/terms",
      en: "/terms",
    },
  },
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
