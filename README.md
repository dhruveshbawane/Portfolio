# Dhruvesh Bawane: Cybersecurity Portfolio

A one-page portfolio in English (`/`) and German (`/de/`). It is exported as static files, so it needs no server, database or environment variables.

## Run it

Requires [Node.js](https://nodejs.org) 22.18 or newer.

```powershell
npm install
npm run dev
```

The site opens at <http://localhost:3000>.

| Command | Purpose |
| --- | --- |
| `npm run build` | Writes the finished site to `out/` |
| `npm run preview` | Serves `out/` at <http://127.0.0.1:4173> with the production security headers |
| `npm run check` | Confirms that all languages have the same structure and emphasis |
| `npm run typecheck` | Checks the TypeScript code |
| `npm run assets` | Rebuilds project screenshots and icons. Needs the VANTAGE and Overwatch folders next to this one. |

## Edit it

| To change | Edit |
| --- | --- |
| Achievement figures | `METRICS` in `src/content/site.ts`. The hero and Experience follow in both languages. Never put an employer's product names or internal details next to them. |
| Links, site address, certificates | `src/content/site.ts` |
| Text | `src/content/en.ts` and `src/content/de.ts`. `**Double asterisks**` make text bold. Run `npm run check` afterwards. |
| CV | Replace `public/files/dhruvesh-bawane-cv.pdf` and keep the file name |
| Logo and tab icon | Pixel drawings in `scripts/brand/`: `mascot-*` for the tab icon, `mark-*` for the header and footer. Run `npm run assets`, then raise `v` in `src/components/Document.tsx`. |
| Theme colours | `src/styles/tokens.css`. The menu names and browser colours are in `THEMES` in `src/content/site.ts`. |

A section title's `fit` value is its width in the display font. If you change a title and it becomes too wide, raise that number.

`public/og.png` is the preview image shown when the link is shared. It is a fixed image, so replace it if the name or tagline changes.

## Add a language

1. Add an entry to `LOCALES` in `src/content/locales.ts`.
2. Translate `src/content/en.ts` into a new file and add it to `src/content/index.ts`.
3. Copy the folder `src/app/(de)`, rename both levels to the new code and change `CONTENT.de`.
4. Run `npm run typecheck` and `npm run check`. They report missing texts.

The language switch, metadata, sitemap and 404 page follow by themselves. The display fonts only contain Latin characters, so a language such as Russian also needs a font with Cyrillic.

## Structure

```text
src/app/          Routes for English, German and the 404 page
src/components/   Sections, controls, motion and the hero dot field
src/content/      All text, links and figures
src/styles/       Colour tokens and styles by section
public/           Fonts, images, icons and CV
scripts/          Asset build, content check and local preview
```

## Deploy

**Vercel:** import the repository and keep the detected Next.js settings. `vercel.json` adds the security headers.

**Other static hosts:** run `npm run build` and upload the contents of `out/` to the root of a domain. A subfolder address, such as a GitHub Pages project site, also needs `basePath` in `next.config.ts` and matching asset paths. Set the security headers at the host, because `vercel.json` only works on Vercel.

If the address changes, update `SITE_URL` in `src/content/site.ts` first.

## Accessibility and motion

The site works with a keyboard and without JavaScript. With "reduce motion" enabled in the operating system, content appears without entrance animation. The moving ribbon has a pause button.

## Credits

Anton, Barlow Condensed and IBM Plex Sans are served locally under the SIL Open Font License. The licence texts are in `public/fonts/`. Project screenshots come from the VANTAGE and Overwatch repositories. Certification badges belong to their issuers.
