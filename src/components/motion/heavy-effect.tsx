"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

/**
 * Gate for heavy effects (Framer Motion glow, background video, 3D, scroll scrub...).
 *
 * The poster (a static image or plain markup) is server-rendered and always shown first.
 * The effect's code is only downloaded and mounted when ALL of these hold:
 * - site.json features.lite is false,
 * - the visitor does not prefer reduced motion,
 * - the visitor has not turned on data saver (navigator.connection.saveData),
 * - the trigger fires:
 *   - "visible": the poster has scrolled near the viewport;
 *   - "interaction": the visitor scrolls, touches, clicks or presses a key anywhere
 *     (or, on mouse/trackpad devices, the page has been idle for `idleMs`).
 *     Used by the hero glow: the first paint and Lighthouse never pay for Framer Motion,
 *     and the animation starts as soon as the visitor does anything.
 * Otherwise the poster stays: that is the fallback.
 *
 * Effects are registered below with next/dynamic so each lives in its own chunk.
 * Add a new effect: create it in ./effects/, add it to EFFECTS and EffectProps,
 * render <HeavyEffect effect="name" props={...} poster={...} />.
 */
const EFFECTS = {
  glow: dynamic(() => import("./effects/ambient-glow").then((m) => m.AmbientGlow), { ssr: false }),
};

type EffectProps = {
  glow: Record<string, never>;
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  trigger?: "visible" | "interaction";
  /** "interaction" trigger only: also load after this idle time on fine-pointer devices. 0 = never. */
  idleMs?: number;
  /** Extra kill switch from the caller (e.g. site.json features.heroGlow). */
  disabled?: boolean;
  className?: string;
  /** Called once the effect is allowed to mount (its chunk starts loading). */
  onEnable?: () => void;
};

function canEnhance(lite: boolean): boolean {
  if (lite) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !connection?.saveData;
}

export function HeavyEffect<K extends keyof typeof EFFECTS>({
  effect,
  props,
  poster,
  trigger = "visible",
  idleMs = 0,
  disabled = false,
  className,
  onEnable,
}: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const onEnableRef = useRef(onEnable);

  useEffect(() => {
    onEnableRef.current = onEnable;
  }, [onEnable]);

  useEffect(() => {
    if (disabled || !canEnhance(lite)) return;
    const el = ref.current;
    if (!el) return;
    let done = false;
    const enable = () => {
      if (done) return;
      done = true;
      cleanup();
      setEnabled(true);
      onEnableRef.current?.();
    };

    if (trigger === "visible") {
      const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && enable(), {
        rootMargin: "200px",
      });
      observer.observe(el);
      const cleanup = () => observer.disconnect();
      return cleanup;
    }

    const events = ["scroll", "wheel", "pointerdown", "touchstart", "keydown"] as const;
    const opts = { passive: true, once: true } as const;
    events.forEach((name) => window.addEventListener(name, enable, opts));
    el.addEventListener("pointerenter", enable, opts);
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const timer = idleMs > 0 && fine ? window.setTimeout(enable, idleMs) : undefined;
    function cleanup() {
      events.forEach((name) => window.removeEventListener(name, enable));
      el?.removeEventListener("pointerenter", enable);
      if (timer) window.clearTimeout(timer);
    }
    return cleanup;
  }, [lite, trigger, idleMs, disabled]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {poster}
      {enabled ? <Effect {...props} /> : null}
    </div>
  );
}
