"use client";

import { LazyMotion, m, MotionConfig } from "motion/react";

/**
 * Hero ambient glow (Framer Motion): two drifting radial orbs and a slow light sweep.
 * Mounted only through <HeavyEffect>, i.e. never under features.lite, features.heroGlow false,
 * prefers-reduced-motion or data saver, and only after the first interaction. Colours are the
 * --glow-1 / --glow-2 tokens of the active preset.
 */
export function AmbientGlow() {
  return (
    <LazyMotion features={() => import("../motion-features").then((mod) => mod.default)} strict>
      <MotionConfig reducedMotion="user">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <m.div
            className="absolute -top-32 left-[8%] h-[26rem] w-[26rem] rounded-full md:h-[34rem] md:w-[34rem]"
            style={{ background: "radial-gradient(circle, var(--glow-1) 0%, transparent 68%)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: [0, 60, -20, 0], y: [0, 30, -10, 0], scale: [1, 1.1, 0.95, 1] }}
            transition={{ opacity: { duration: 1.2 }, default: { duration: 18, repeat: Infinity, ease: "easeInOut" } }}
          />
          <m.div
            className="absolute top-[18%] right-[4%] h-[22rem] w-[22rem] rounded-full md:h-[30rem] md:w-[30rem]"
            style={{ background: "radial-gradient(circle, var(--glow-2) 0%, transparent 68%)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: [0, -50, 20, 0], y: [0, -24, 18, 0], scale: [1, 0.94, 1.08, 1] }}
            transition={{ opacity: { duration: 1.2 }, default: { duration: 22, repeat: Infinity, ease: "easeInOut" } }}
          />
          <m.div
            className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12"
            style={{ background: "linear-gradient(90deg, transparent, var(--glass-border), transparent)" }}
            initial={{ x: "0%" }}
            animate={{ x: ["0%", "450%"] }}
            transition={{ duration: 9, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
          />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
