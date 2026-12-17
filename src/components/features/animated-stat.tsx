"use client";

import { useEffect, useRef } from "react";

type AnimatedStatProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** BCP 47 locale for number grouping (en-IN gives 1,00,000). */
  locale: string;
  /** Count-up duration in ms. */
  duration?: number;
};

/**
 * A number that counts up from 0 when it scrolls into view.
 * The final value is server-rendered (no-JS, SEO, screen readers read the real number via
 * the visually hidden copy); the animation only rewrites the visible copy. No animation under
 * html[data-lite] or prefers-reduced-motion. No dependencies: a few hundred bytes.
 */
export function AnimatedStat({ value, decimals = 0, prefix = "", suffix = "", locale, duration = 1400 }: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const final = format(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (document.documentElement.hasAttribute("data-lite")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fmt = (n: number) =>
      `${prefix}${n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = fmt(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        el.textContent = fmt(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, decimals, prefix, suffix, locale, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </>
  );
}
