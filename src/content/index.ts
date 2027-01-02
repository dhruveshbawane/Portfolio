import { de } from "./de.ts";
import { en } from "./en.ts";
import type { Locale } from "./locales.ts";
import type { Content } from "./types.ts";

/** Every language in LOCALES must have an entry here, otherwise the type check fails. */
export const CONTENT: Record<Locale, Content> = { en, de };
