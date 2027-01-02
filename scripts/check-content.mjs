// Verifies that every language carries the same content: same keys, same list
// lengths, same number of **bold** passages, no empty strings.
import { CONTENT } from "../src/content/index.ts";
import { DEFAULT_LOCALE, LOCALES } from "../src/content/locales.ts";

const problems = [];
const bold = (text) => (text.match(/\*\*[^*]+\*\*/g) ?? []).length;
let strings = 0;

const reference = DEFAULT_LOCALE.code;
function compare(a, b, at, code) {
  // Job titles and subjects list their permitted line breaks, which differ by language.
  if (/\.roles\.\d+\.title$/.test(at)) return;
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) return problems.push(`${at}: different type`);
  if (typeof a === "string") {
    strings += 1;
    if (!a.trim() || !b.trim()) problems.push(`${at}: empty text`);
    if (bold(a) !== bold(b)) problems.push(`${at}: ${bold(a)} bold in ${reference}, ${bold(b)} in ${code}`);
    if (((a.match(/\*\*/g) ?? []).length + (b.match(/\*\*/g) ?? []).length) % 2) problems.push(`${at}: unbalanced **`);
    return;
  }
  if (a && typeof a === "object") {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const key of keys) {
      if (!(key in a) || !(key in b)) problems.push(`${at}.${key}: missing in ${key in a ? code : reference}`);
      else compare(a[key], b[key], `${at}.${key}`, code);
    }
  }
}
for (const { code } of LOCALES) {
  if (CONTENT[code].locale !== code) problems.push(`${code}: content file has locale "${CONTENT[code].locale}"`);
  if (code !== reference) compare(CONTENT[reference], CONTENT[code], "content", code);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`Content check passed: ${strings} texts in ${LOCALES.map(({ code }) => code).join(", ")} match in structure and emphasis.`);
