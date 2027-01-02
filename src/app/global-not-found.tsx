import type { Metadata } from "next";
import "../styles/index.css";
import { DEFAULT_LOCALE, LOCALES } from "../content/locales.ts";
import { themeScript } from "../components/Document.tsx";

export const metadata: Metadata = { title: "Page not found | Dhruvesh Bawane", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang={DEFAULT_LOCALE.code} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <main className="lost">
          <img className="brand-mark" src="/brand/mark-86.png" alt="" width={172} height={172} />
          <h1>404</h1>
          <p>{LOCALES.map(({ code, notFound }) => <span key={code} lang={code}>{notFound} </span>)}</p>
          <p>{LOCALES.map(({ code, path, open }) => <span key={code}><a className="text-link" href={path} lang={code}>{open}</a> </span>)}</p>
        </main>
      </body>
    </html>
  );
}
