"use client";

import { useEffect } from "react";

/** One observer for entrances, one scroll handler for navigation state. No animation library. */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ready = "true";

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        // Also reveal what was jumped over, so nothing above the viewport stays hidden.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll("[data-reveal]").forEach((node) => reveal.observe(node));

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[data-section]"));
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-nav]"));
    let current: string | undefined = "";
    let frame = 0;
    let previous = scrollY;
    let goingUp = false;
    const update = () => {
      frame = 0;
      const line = innerHeight * 0.4;
      const section = sections.findLast((node) => node.getBoundingClientRect().top <= line)?.dataset.section;
      root.classList.toggle("is-scrolled", scrollY > 24);
      if (Math.abs(scrollY - previous) > 6) { goingUp = scrollY < previous; previous = scrollY; }
      // Wide screens have a free margin for the button. Elsewhere it only appears when scrolling back.
      root.classList.toggle("show-dock", scrollY > innerHeight * 0.8 && section !== "contact" && (goingUp || innerWidth >= 1280));
      const range = root.scrollHeight - innerHeight;
      root.style.setProperty("--read", String(range > 0 ? Math.min(scrollY / range, 1) : 0));
      if (section === current) return;
      current = section;
      if (section) root.dataset.section = section; else delete root.dataset.section;
      for (const link of links) {
        if (link.dataset.nav === section) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      reveal.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
