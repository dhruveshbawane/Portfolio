import type { Locale } from "./locales.ts";

/**
 * All languages implement this one type, so a section, bullet group or label can
 * not exist in one language and be missing in the other.
 *
 * Text fields may contain **bold**. `npm run check` verifies that all languages
 * have the same number of list items and the same number of bold passages.
 */
export type SectionId = "about" | "experience" | "skills" | "projects" | "education" | "certifications" | "contact";

/** `fit` is the width of the text in em when set in Anton. It lets the title fill, but never exceed, its column. */
export type Title = { text: string; fit: number };

export type Role = {
  /** Title split at the only places where it may wrap. */
  title: string[];
  period: string;
  /** What the official title does not say, for example that the role was an internship. */
  context?: string;
  /** Achievements shown as large figures below the title. */
  figures?: { value: string; label: string }[];
  points: string[];
  award?: { before: string; name: string; after: string };
};

export type ProjectKey = "vantage" | "overwatch";
export type Project = {
  key: ProjectKey;
  name: string;
  fit: number;
  kind: string;
  summary: string[];
  meta: { label: string; value: string }[];
  figures: { value: string; label: string }[];
  flowTitle: string;
  flow: { name: string; detail: string }[];
  views: { label: string; alt: string }[];
  links: { dashboard: string; report: string; source: string };
};

export type Content = {
  locale: Locale;
  meta: { title: string; description: string };
  nav: { id: SectionId; label: string }[];
  ui: {
    skip: string; mainNav: string; menu: string; close: string; email: string; theme: string; chooseTheme: string;
    language: string; cv: string; cvLong: string; top: string; home: string; newTab: string;
    connect: string; closeConnect: string; copyEmail: string; copied: string; pause: string; play: string; views: string;
  };
  hero: { tagline: string; projects: string; experience: string; alerts: string; endpoints: string; field: string };
  about: { title: Title; lead: string; body: string; focusTitle: string; focus: { name: string; proof: string }[] };
  experience: { title: Title; employer: { name: string; place: string; period: string }; roles: Role[] };
  skills: { title: Title; note: string; groups: { name: string; items: string[] }[] };
  tools: { title: Title; note: string; groups: { name: string; tools: string[] }[] };
  projects: { title: Title; note: string; linkTitles: { dashboard: string; report: string; source: string }; items: Project[] };
  education: {
    title: Title; degree: string; subject: string[]; university: string; place: string;
    facts: { label: string; value: string }[];
    rankTitle: string; ranks: { place: number; total: number; label: string; sentence: string }[]; rankNote: string;
    courseworkTitle: string; coursework: { name: string; items: string[] }[];
  };
  certifications: { title: Title; note: string; issuer: string; earned: string; validUntil: string; items: { earned: string; valid?: string; action: string }[] };
  contact: { lineOne: Title; lineTwo: Title; text: string; links: { email: string; linkedin: string; github: string; cv: string } };
  footer: { nav: string; elsewhere: string; rights: string };
};
