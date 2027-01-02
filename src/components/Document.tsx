import type { Metadata, Viewport } from "next";
import "../styles/index.css";
import { DEFAULT_THEME, LINKS, SITE_URL, THEME_KEY, THEMES } from "../content/site.ts";
import { DEFAULT_LOCALE, localeOf, localePaths } from "../content/locales.ts";
import type { Content } from "../content/types.ts";

export const viewport: Viewport = { themeColor: THEMES[0].canvas, colorScheme: "dark" };

export function metadataFor(content: Content): Metadata {
  const { path: url, region } = localeOf(content.locale);
  const { title, description } = content.meta;
  const image = { url: "/og.png", width: 1200, height: 630, alt: "Dhruvesh Bawane, Cybersecurity" };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "Dhruvesh Bawane", url: SITE_URL }],
    alternates: { canonical: url, languages: { ...localePaths(), "x-default": DEFAULT_LOCALE.path } },
    openGraph: { type: "website", url, title, description, siteName: "Dhruvesh Bawane", locale: region.replace("-", "_"), images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    // Browsers keep tab icons for a long time. Raise v when the icon changes.
    icons: {
      icon: { url: "/favicon.ico?v=7", sizes: "16x16 32x32 64x64" },
      apple: "/apple-touch-icon.png?v=7",
    },
    manifest: "/site.webmanifest",
  };
}

/**
 * Runs before first paint: restores the saved theme and switches entrance motion on.
 * If the page scripts never start, the `motion` class is removed again so that no
 * content can stay hidden.
 */
export const themeScript = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem(${JSON.stringify(THEME_KEY)})}catch(e){}
d.dataset.theme=${JSON.stringify(THEMES.map((theme) => theme.id))}.indexOf(t)>-1?t:${JSON.stringify(DEFAULT_THEME)};
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){if(!d.dataset.ready)d.classList.remove("motion")},4000)}})()`;

export function Document({ content, children }: { content: Content; children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dhruvesh Bawane",
    url: SITE_URL,
    jobTitle: "Cybersecurity professional",
    knowsAbout: ["Security operations", "SIEM", "Detection engineering", "Endpoint security", "Vulnerability management"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Parul University" },
    sameAs: [LINKS.linkedin, LINKS.github],
  };
  return (
    <html lang={content.locale} data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/anton-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/ibm-plex-sans-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
