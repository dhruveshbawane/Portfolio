/**
 * Facts that do not depend on the language.
 *
 * METRICS is the single source for the achievement figures. Changing a number here
 * updates the hero and Experience in both languages.
 * Never put product names, configurations or other internal details of an employer
 * next to these figures.
 */
export const METRICS = {
  alerts: 10000,
  endpoints: 4700,
  satisfaction: 95,
} as const;

export const SITE_URL = "https://dhruveshbawane.vercel.app";

export const LINKS = {
  email: "dhruveshbawane@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhruvesh-bawane/",
  github: "https://github.com/dhruveshbawane",
  cv: "/files/dhruvesh-bawane-cv.pdf",
} as const;

export const THEMES = [
  { id: "cyber-blue", name: "Cyber Blue", accent: "#5b98ff", canvas: "#080c14" },
  { id: "editorial-red", name: "Editorial Red", accent: "#ff4e63", canvas: "#0d090b" },
  { id: "violet-cinema", name: "Violet Cinema", accent: "#ae82ff", canvas: "#0d0a13" },
  { id: "noir", name: "Noir", accent: "#bdb5a4", canvas: "#000000" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];
export const DEFAULT_THEME: ThemeId = "cyber-blue";
export const THEME_KEY = "portfolio-theme";

export const PROJECT_LINKS = {
  vantage: {
    dashboard: "https://dhruveshbawane.github.io/VANTAGE/dashboard/",
    report: "https://dhruveshbawane.github.io/VANTAGE/Project-Report/VANTAGE-Project-Report.pdf",
    source: "https://github.com/dhruveshbawane/VANTAGE",
  },
  overwatch: {
    dashboard: "https://dhruveshbawane.github.io/Overwatch/",
    report: "https://dhruveshbawane.github.io/Overwatch/Project-Report/Overwatch-Project-Report.pdf",
    source: "https://github.com/dhruveshbawane/Overwatch",
  },
} as const;

export const CERTIFICATES = [
  { badge: "/images/badges/network-plus.webp", name: "CompTIA Network+ CE", issuer: "CompTIA", href: "https://cp.certmetrics.com/comptia/en/public/verify/credential/9497ea3a65b34a5187be8d73e2a9adf6" },
  { badge: "/images/badges/tech-plus.webp", name: "CompTIA Tech+", issuer: "CompTIA", href: "https://cp.certmetrics.com/comptia/en/public/verify/credential/c77ead1261fc440699c728e4abd38a8d" },
  { badge: "/images/badges/ms-fundamentals.svg", name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", href: "https://learn.microsoft.com/api/credentials/share/en-us/dhruvesh-bawane/8F088C60CC8668CA?sharingId=A43EA0E61CB029F4" },
  { badge: "/images/badges/ms-fundamentals.svg", name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)", issuer: "Microsoft", href: "https://learn.microsoft.com/api/credentials/share/en-us/dhruvesh-bawane/2999F716E6C0301?sharingId=A43EA0E61CB029F4" },
  { badge: "/images/badges/itil.webp", name: "ITIL 4 Foundation Certificate in IT Service Management", issuer: "PeopleCert", href: "https://drive.google.com/file/d/140ZnLeEmTtGnOT9jQHVGJd0_EBdStYfh/view?usp=drive_link" },
  { badge: "/images/badges/python.webp", name: "CS50's Introduction to Programming with Python (CS50P)", issuer: "CS50, Harvard University", href: "https://cs50.harvard.edu/certificates/0f299962-ed39-4806-b1e3-76fad77dbd61" },
] as const;
