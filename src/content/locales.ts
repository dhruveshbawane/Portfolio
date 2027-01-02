/**
 * The languages of the site. Routes, language switch, metadata, sitemap, 404 page and
 * number formats all read this list. The first entry is the default and x-default.
 * README.md ("Add a language") lists the steps for a new one.
 */
export const LOCALES = [
  { code: "en", path: "/", name: "English", region: "en-GB", notFound: "This page does not exist.", open: "Portfolio in English" },
  { code: "de", path: "/de/", name: "Deutsch", region: "de-DE", notFound: "Diese Seite gibt es nicht.", open: "Portfolio auf Deutsch" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];
export const DEFAULT_LOCALE = LOCALES[0];
export const localeOf = (code: Locale) => LOCALES.find((locale) => locale.code === code)!;

/** hreflang map, for example { en: "/", de: "/de/" }. */
export const localePaths = (base = "") => Object.fromEntries(LOCALES.map(({ code, path }) => [code, base + path]));
