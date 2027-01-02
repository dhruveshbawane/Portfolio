import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { Title } from "../content/types.ts";

/** Renders **bold** passages. Used for every language, so emphasis can not get lost in translation. */
export function Rich({ text }: { text: string }) {
  return text.split(/\*\*([^*]+)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/** Lines that may only break where the content says so. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      <span className="line">{line}</span>
      {/* A word joined by a hyphen continues without a space. */}
      {i < lines.length - 1 && (line.endsWith("-") ? <wbr /> : " ")}
    </Fragment>
  ));
}

export function SectionHead({ id, title, note }: { id: string; title: Title; note?: ReactNode }) {
  return (
    <header className="section-head" data-reveal>
      <h2 id={`${id}-title`} className="display" style={{ "--fit": title.fit } as CSSProperties}><span className="rise">{title.text}</span></h2>
      {note && <p>{note}</p>}
    </header>
  );
}

/** A word whose letters slide together from a wide setting, as in the reference film titles. */
export function FanWord({ text, className = "" }: { text: string; className?: string }) {
  const letters = Array.from(text);
  return (
    <span className={`fan ${className}`}>
      {letters.map((letter, i) => {
        return <span key={i} style={{ "--i": i } as CSSProperties} className={letter === "." ? "stop" : undefined}>{letter === " " ? "\u00a0" : letter}</span>;
      })}
    </span>
  );
}
