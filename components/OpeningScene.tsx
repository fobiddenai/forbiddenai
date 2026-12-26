"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Mark } from "@/components/Mark";
import { createScene, LIFT, unitFor } from "@/components/scene403";
import { site } from "@/lib/site";

const LINES = [
  { text: "Too small for big software.", from: 0.3 },
  { text: "Too private for someone else’s server.", from: 0.46 },
  { text: "Too messy for a template.", from: 0.62 },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The opening: scroll is the timeline. The logo's slash opens like a door, the
 * reasons people get turned away go past, and the page continues on the other
 * side. Without WebGL or with reduced motion everything is plain, readable HTML.
 */
export function OpeningScene() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current;
    const surface = canvas.current;
    if (!root || !surface) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (calm.matches) return;
    const scene = createScene(surface);
    if (!scene) {
      root.dataset.still = "true";
      return;
    }
    root.dataset.live = "true";

    const title = root.querySelector<HTMLElement>("[data-title]");
    const lines = [...root.querySelectorAll<HTMLElement>("[data-line]")];
    const last = root.querySelector<HTMLElement>("[data-last]");
    let frame = 0;
    let visible = true;
    const light: [number, number] = [-0.5, 0.9];
    let aim: [number, number] | null = null;

    const show = (el: HTMLElement | null, alpha: number, transform: string) => {
      if (!el) return;
      el.style.opacity = String(alpha);
      el.style.transform = transform;
      el.style.visibility = alpha < 0.01 ? "hidden" : "visible";
    };

    const tick = (now: number) => {
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
      const box = root.getBoundingClientRect();
      const t = clamp(-box.top / Math.max(1, box.height - window.innerHeight));
      const s = now / 1000;
      document.documentElement.toggleAttribute("data-opening", box.bottom > window.innerHeight * 0.6);
      const target = aim ?? [Math.cos(s * 0.45) * 0.95, 0.35 + Math.sin(s * 0.6) * 0.55];
      light[0] += (target[0] - light[0]) * 0.06;
      light[1] += (target[1] - light[1]) * 0.06;
      scene.draw(s, clamp((t - 0.04) / 0.36), clamp((t - 0.36) / 0.46), clamp((t - 0.95) / 0.05), light);

      const gone = clamp((t - 0.02) / 0.12);
      show(title, 1 - gone, `translateY(${-gone * 60}px)`);
      lines.forEach((el, i) => {
        const k = (t - LINES[i].from) / 0.16;
        const alpha = clamp(k * 5) * clamp((1 - k) * 5);
        show(el, k < 0 || k > 1 ? 0 : alpha, `translateY(-50%) scale(${0.8 + clamp(k) * 0.35})`);
      });
      const end = clamp((t - 0.8) / 0.1);
      show(last, end, `translateY(calc(-50% + ${(1 - end) * 50}px))`);
    };
    const start = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = surface.getBoundingClientRect();
      const unit = unitFor(box.width, box.height);
      aim = [
        (event.clientX - box.left - box.width / 2) / unit,
        (box.height * (0.5 - LIFT) - (event.clientY - box.top)) / unit,
      ];
    };
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) document.documentElement.removeAttribute("data-opening");
      start();
    });
    watcher.observe(root);
    const sizes = new ResizeObserver(() => scene.resize());
    sizes.observe(surface);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", start);
    start();
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", start);
      scene.stop();
      delete root.dataset.live;
      document.documentElement.removeAttribute("data-opening");
    };
  }, []);

  return (
    <section ref={section} className="opening" aria-labelledby="opening-title">
      <div className="opening-stage">
        <canvas ref={canvas} className="opening-canvas" aria-hidden />
        <Mark className="opening-still" />
        <div data-title className="opening-title frame">
          <h1 id="opening-title" className="display text-[clamp(2.9rem,8.3vw,9rem)]">
            Built for what’s forbidden.
          </h1>
          <div className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
            <p className="max-w-[34ch] text-lg leading-relaxed text-soft">{site.lede}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tools" className="button button-solid">See our tools</Link>
              <Link href="/services" className="button">Work with us</Link>
            </div>
          </div>
        </div>
        {LINES.map((line) => (
          <p key={line.text} data-line className="opening-line display">{line.text}</p>
        ))}
        <p data-last className="opening-line opening-last display">That’s where we build.</p>
      </div>
    </section>
  );
}
