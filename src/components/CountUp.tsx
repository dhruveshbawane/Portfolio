"use client";

import { useEffect, useRef } from "react";

const DURATION = 1700;

/**
 * Counts up to a figure once, when it first becomes visible. The final value is in the
 * HTML from the start, so it is also shown without JavaScript or with reduced motion.
 * The box keeps its final width while counting, so nothing around it moves.
 */
export function CountUp({ value, locale, suffix = "+" }: { value: number; locale: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !document.documentElement.classList.contains("motion")) return;
    const format = new Intl.NumberFormat(locale);
    const final = format.format(value) + suffix;
    let frame = 0;

    const run = () => {
      node.style.width = `${node.getBoundingClientRect().width}px`;
      const begin = performance.now();
      const step = (now: number) => {
        const progress = Math.min(Math.max(now - begin, 0) / DURATION, 1);
        const eased = 1 - (1 - progress) ** 4;
        node.textContent = progress < 1 ? format.format(Math.round(value * eased)) + suffix : final;
        if (progress < 1) frame = requestAnimationFrame(step);
        else node.style.width = "";
      };
      step(begin);
    };

    // Measured with the display font, otherwise the reserved width would be wrong.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      document.fonts.ready.then(run);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); node.textContent = final; node.style.width = ""; };
  }, [value, locale, suffix]);

  return <span ref={ref} className="count">{new Intl.NumberFormat(locale).format(value) + suffix}</span>;
}
