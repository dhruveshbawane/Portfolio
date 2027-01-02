"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { DEFAULT_THEME, LINKS, THEMES, THEME_KEY, type ThemeId } from "../content/site.ts";
import { LOCALES, type Locale } from "../content/locales.ts";
import type { Content } from "../content/types.ts";
import { BrandMark, Icon } from "./icons.tsx";

type Ui = Content["ui"];

/* ---------- Theme ---------- */

const currentTheme = () => (document.documentElement.dataset.theme as ThemeId | undefined) ?? DEFAULT_THEME;
const subscribeTheme = (listener: () => void) => {
  addEventListener("portfolio-theme", listener);
  return () => removeEventListener("portfolio-theme", listener);
};

/** The browser toolbar on phones follows the theme. */
function paintBrowser(id: ThemeId) {
  const theme = THEMES.find((item) => item.id === id) ?? THEMES[0];
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.canvas);
}

function setTheme(id: ThemeId, origin?: HTMLElement) {
  const root = document.documentElement;
  if (id === currentTheme()) return;
  const apply = () => {
    root.dataset.theme = id;
    try { localStorage.setItem(THEME_KEY, id); } catch { /* The choice still applies to this visit. */ }
    dispatchEvent(new Event("portfolio-theme"));
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const box = origin?.getBoundingClientRect();
  root.style.setProperty("--wipe-x", `${box ? box.left + box.width / 2 : innerWidth / 2}px`);
  root.style.setProperty("--wipe-y", `${box ? box.top + box.height / 2 : 0}px`);
  root.classList.add("theme-wipe");
  document.startViewTransition(apply).finished.finally(() => root.classList.remove("theme-wipe"));
}

function ThemeOptions({ ui, onPick }: { ui: Ui; onPick?: () => void }) {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => DEFAULT_THEME);
  return (
    <div className="theme-options" role="group" aria-label={ui.chooseTheme}>
      {THEMES.map((option) => (
        <button key={option.id} type="button" aria-pressed={theme === option.id} onClick={(event) => { setTheme(option.id, event.currentTarget); onPick?.(); }}>
          <i style={{ backgroundImage: `linear-gradient(90deg, ${option.canvas} 50%, ${option.accent} 50%)` }} />
          <span>{option.name}</span>
          <Icon name="check" />
        </button>
      ))}
    </div>
  );
}

/** Closes a popover on Escape, on a click elsewhere and when focus leaves it. */
function usePopover<T extends HTMLElement>() {
  const [open, setOpen] = useState(false);
  const box = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => { if (!box.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (box.current?.contains(document.activeElement)) box.current.querySelector<HTMLElement>("[aria-expanded]")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const onBlur = (event: React.FocusEvent) => {
    if (event.relatedTarget && !box.current?.contains(event.relatedTarget as Node)) setOpen(false);
  };
  const hover = {
    onPointerEnter: (event: React.PointerEvent) => { if (event.pointerType === "mouse") setOpen(true); },
    onPointerLeave: (event: React.PointerEvent) => { if (event.pointerType === "mouse") setOpen(false); },
  };
  return { open, setOpen, box, props: { ref: box, onBlur, ...hover } };
}

function ThemePicker({ ui }: { ui: Ui }) {
  const { open, setOpen, props } = usePopover<HTMLDivElement>();
  const id = useId();
  return (
    <div className="theme-picker" {...props}>
      <button className="control" type="button" aria-expanded={open} aria-controls={id} onClick={(event) => setOpen(event.detail === 0 ? !open : true)}>
        <i className="swatch" /><span>{ui.theme}</span>
      </button>
      <div className="popover" id={id} data-open={open} inert={!open}><ThemeOptions ui={ui} /></div>
    </div>
  );
}

/* ---------- Language ---------- */

function LanguageSwitch({ ui, locale }: { ui: Ui; locale: Locale }) {
  // Keeps the reader in the section they are reading.
  const keepPlace = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const section = document.documentElement.dataset.section;
    const url = new URL(event.currentTarget.href);
    url.hash = section ?? "";
    event.currentTarget.href = url.href;
  };
  return (
    <div className="language" role="group" aria-label={ui.language}>
      {LOCALES.map(({ code, path, name }) => (
        <a key={code} href={path} lang={code} hrefLang={code} title={name} aria-label={name} aria-current={locale === code ? "true" : undefined} onClick={keepPlace}>{code.toUpperCase()}</a>
      ))}
    </div>
  );
}

/* ---------- Header ---------- */

export function Header({ content }: { content: Content }) {
  const { ui, nav, locale } = content;
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    paintBrowser(currentTheme());
    const onTheme = () => paintBrowser(currentTheme());
    addEventListener("portfolio-theme", onTheme);
    // The full navigation appears from this width; an open menu would trap the page.
    const wide = matchMedia("(min-width: 1180px)");
    const onWide = () => { if (wide.matches) close(); };
    wide.addEventListener("change", onWide);
    return () => { removeEventListener("portfolio-theme", onTheme); wide.removeEventListener("change", onWide); };
  }, []);

  return (
    <header className="site-header">
      <a className="identity" href="#top" aria-label={ui.home}><BrandMark /><span>Dhruvesh Bawane</span></a>
      <nav className="main-nav" aria-label={ui.mainNav}>
        {nav.map(({ id, label }) => <a className="nav-link" key={id} href={`#${id}`} data-nav={id}>{label}</a>)}
      </nav>
      <div className="header-controls">
        <a className="control control-cv" href={LINKS.cv} download><Icon name="download" /><span>{ui.cv}</span></a>
        <ThemePicker ui={ui} />
        <LanguageSwitch ui={ui} locale={locale} />
        <button className="control menu-button" type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><span>{ui.menu}</span><i aria-hidden="true" /></button>
      </div>
      <div className="reading-progress" aria-hidden="true" />
      <dialog className="menu" ref={menu} aria-label={ui.menu}>
        <div className="menu-top">
          <span className="identity"><BrandMark /><span>Dhruvesh Bawane</span></span>
          <button className="control" type="button" aria-label={ui.close} onClick={close}><Icon name="close" /></button>
        </div>
        <nav aria-label={ui.mainNav}>
          {nav.map(({ id, label }, i) => <a key={id} href={`#${id}`} data-nav={id} style={{ "--i": i } as React.CSSProperties} onClick={close}>{label}</a>)}
        </nav>
        <div className="menu-foot">
          <ThemeOptions ui={ui} />
          <LanguageSwitch ui={ui} locale={locale} />
          <a className="button" href={LINKS.cv} download onClick={close}><span>{ui.cv}</span><i><Icon name="download" /></i></a>
        </div>
      </dialog>
    </header>
  );
}

/* ---------- Floating contact button ---------- */

export function ConnectDock({ content }: { content: Content }) {
  const { ui, contact } = content;
  const { open, setOpen, props } = usePopover<HTMLDivElement>();
  const id = useId();
  const links = [
    { name: "email" as const, label: contact.links.email, title: ui.email, href: `mailto:${LINKS.email}` },
    { name: "linkedin" as const, label: contact.links.linkedin, title: "LinkedIn", href: LINKS.linkedin },
    { name: "github" as const, label: contact.links.github, title: "GitHub", href: LINKS.github },
  ];
  return (
    <div className="dock" {...props}>
      <div className="popover dock-panel" id={id} data-open={open} inert={!open}>
        {links.map((link) => (
          <a key={link.name} href={link.href} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
            <Icon name={link.name} /><span>{link.title}</span><Icon name="arrow" />
          </a>
        ))}
        <a href="#top" onClick={() => setOpen(false)}><Icon name="up" /><span>{ui.top}</span></a>
      </div>
      <button type="button" aria-expanded={open} aria-controls={id} aria-label={open ? ui.closeConnect : ui.connect} onClick={(event) => setOpen(event.detail === 0 ? !open : true)}>
        <Icon name="contact" />
      </button>
    </div>
  );
}

/* ---------- Small helpers ---------- */

export function CopyEmail({ ui }: { ui: Ui }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); } catch { location.href = `mailto:${LINKS.email}`; }
  };
  return (
    <button className="copy" type="button" onClick={copy}>
      <Icon name={copied ? "check" : "copy"} /><span aria-live="polite">{copied ? ui.copied : ui.copyEmail}</span>
    </button>
  );
}

export function Ribbon({ items, ui }: { items: string[]; ui: Ui }) {
  const [paused, setPaused] = useState(false);
  const run = (hidden: boolean) => <ul aria-hidden={hidden || undefined}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
  return (
    <div className="ribbon" data-paused={paused}>
      <div className="ribbon-track">{run(false)}{run(true)}{run(true)}</div>
      <button type="button" aria-label={paused ? ui.play : ui.pause} onClick={() => setPaused(!paused)}><Icon name={paused ? "play" : "pause"} /></button>
    </div>
  );
}

export function ProjectStage({ name, label, views, images }: {
  name: string; label: string; views: { label: string; alt: string }[];
  images: { src: string; srcSet?: string; width: number; height: number }[];
}) {
  const [active, setActive] = useState(0);
  return (
    <div className={`stage stage-${name}`} data-active={active}>
      <div className="stage-area">
        {images.map((image, i) => (
          <button className="shot" type="button" key={image.src} aria-label={views[i]!.label} aria-pressed={active === i} onClick={() => setActive(i)}>
            {/* Static export: plain images with fixed dimensions, already resized by scripts/build-assets.mjs. */}
            <img src={image.src} srcSet={image.srcSet} sizes={image.srcSet && "(min-width: 1000px) 70vw, 100vw"} width={image.width} height={image.height} alt={views[i]!.alt} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <div className="stage-tabs" role="group" aria-label={label}>
        {views.map((view, i) => <button type="button" key={view.label} aria-pressed={active === i} onClick={() => setActive(i)}>{view.label}</button>)}
      </div>
    </div>
  );
}
