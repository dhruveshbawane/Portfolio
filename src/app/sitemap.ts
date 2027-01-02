import type { MetadataRoute } from "next";
import { localePaths } from "../content/locales.ts";
import { SITE_URL } from "../content/site.ts";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = localePaths(SITE_URL);
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
