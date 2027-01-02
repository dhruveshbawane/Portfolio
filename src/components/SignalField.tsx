"use client";

import { useEffect, useRef } from "react";

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const LEVELS = 6;
const DOTS = 9600;

/**
 * The hero disc. It stands for the investigated alerts as a whole, not one dot per alert;
 * the caption beside it says so.
 * A slow ripple runs outwards; the pointer acts as a lens that opens the field.
 * Plain 2D canvas, about 30 frames per second, paused when it is not visible.
 */
export function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const unit = new Float32Array(DOTS * 3);
    for (let i = 0; i < DOTS; i++) {
      const radius = Math.sqrt((i + 0.5) / DOTS);
      unit[i * 3] = Math.cos(i * GOLDEN_ANGLE) * radius;
      unit[i * 3 + 1] = Math.sin(i * GOLDEN_ANGLE) * radius;
      unit[i * 3 + 2] = radius;
    }

    let size = 0;
    let dot = 1;
    let accent = "";
    let ink = "";
    let frame = 0;
    let last = 0;
    let visible = true;
    const born = performance.now();
    const pointer = { x: 9, y: 9, strength: 0, target: 0 };

    const readColours = () => {
      const style = getComputedStyle(canvas);
      accent = style.getPropertyValue("--accent").trim();
      ink = style.getPropertyValue("--ink").trim();
    };

    const draw = (now: number) => {
      const half = size / 2;
      const reach = half * 0.96;
      const time = reduced.matches ? 0 : (now - born) / 1000;
      const opening = reduced.matches ? 1 : 1 - (1 - Math.min(time / 1.6, 1)) ** 4;
      pointer.strength += (pointer.target - pointer.strength) * 0.12;
      const buckets: number[][] = Array.from({ length: LEVELS + 1 }, () => []);

      for (let i = 0; i < DOTS; i++) {
        const radius = unit[i * 3 + 2]!;
        let x = unit[i * 3]! * opening;
        let y = unit[i * 3 + 1]! * opening;
        const wave = Math.sin(radius * 9 - time * 0.9 + Math.sin(i * 0.013) * 0.5);
        let level = 0.38 + 0.3 * wave + 0.16 * Math.sin(i * 12.9898);
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 0.3) * pointer.strength;
        if (near > 0) {
          x += dx * near * 0.55;
          y += dy * near * 0.55;
          level += near;
        }
        const bucket = near > 0.35 ? LEVELS : Math.max(0, Math.min(LEVELS - 1, Math.floor(level * LEVELS)));
        buckets[bucket]!.push(half + x * reach, half + y * reach);
      }

      context.clearRect(0, 0, size, size);
      buckets.forEach((points, bucket) => {
        const lens = bucket === LEVELS;
        const side = dot * (lens ? 1.25 : 0.6 + (bucket / LEVELS) * 0.55);
        context.globalAlpha = lens ? 1 : 0.22 + (bucket / LEVELS) * 0.78;
        context.fillStyle = lens ? ink : accent;
        for (let p = 0; p < points.length; p += 2) context.fillRect(points[p]! - side / 2, points[p + 1]! - side / 2, side, side);
      });
      context.globalAlpha = 1;
    };

    const loop = (now: number) => {
      frame = 0;
      if (now - last > 30) { draw(now); last = now; }
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(loop);
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(loop); };

    const resize = () => {
      const width = canvas.clientWidth;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      size = Math.round(width * ratio);
      canvas.width = size;
      canvas.height = size;
      // Dot size follows the free area per dot, so the disc keeps its tone at every size.
      dot = Math.max(1, Math.sqrt((Math.PI * (size / 2) ** 2) / DOTS) * 0.46);
      draw(performance.now());
      start();
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      pointer.target = Math.hypot(pointer.x, pointer.y) < 1.25 ? 1 : 0;
    };
    // The hero stays pinned under the next section, so "covered" is decided by scroll position.
    const onScroll = () => {
      const now = scrollY < innerHeight;
      if (now && !visible) { visible = now; start(); }
      visible = now;
    };
    const onTheme = () => { readColours(); draw(performance.now()); };

    readColours();
    onScroll();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("portfolio-theme", onTheme);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", onScroll);
      removeEventListener("portfolio-theme", onTheme);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="signal-field" aria-hidden="true" />;
}
