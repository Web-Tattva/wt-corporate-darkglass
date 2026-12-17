/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, bg-glass, text-glow...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Dark Premium Glass" style: deep obsidian base, translucent glass cards with luminous
 * 1px borders, and two radial glow accents (glow-1, glow-2). Dark is the default mode;
 * the light mode keeps the same structure on a pale base.
 * - `tokens.colors` holds the neutral base (background, text, borders, glass).
 * - COLOR_PRESETS hold the accent + glow set. Pick one in site.json `theme.colorPreset`
 *   (indigo | emerald | amber). A preset overrides only the accent-related variables.
 * - `stage` is the darkest band (stats, CTA, RFQ aside); it stays dark in both modes.
 * - Fonts: one import in ./fonts.ts.
 *
 * Glow colours are precomputed OKLCH values WITH alpha. Do not build them with
 * color-mix() in CSS: big color-mix gradients cost seconds of raster on a throttled phone.
 *
 * To add a preset: add its name to ./presets.ts and an entry to COLOR_PRESETS below.
 * Keep foreground/background pairs at WCAG AA contrast (4.5:1): primary-foreground on
 * primary, stage-foreground and stage-accent on stage, muted-foreground on background.
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  warning: string;
  border: string;
  input: string;
  ring: string;
  /** Brand highlight used for eyebrows, numbers, small accents. */
  highlight: string;
  /** Tinted surface for alternating sections. */
  surface: string;
  /** Translucent glass fill for cards and panels. */
  glass: string;
  /** Luminous 1px border of glass cards. */
  "glass-border": string;
  /** Border of a glass card on hover / focus (accent tinted). */
  "glass-border-strong": string;
  /** Radial glow colours (with alpha) for the hero, bands and featured cards. */
  "glow-1": string;
  "glow-2": string;
  /** Page-header / hero gradient (from -> to). */
  "hero-from": string;
  "hero-to": string;
  /** WhatsApp button background + text/icon colour (keep 4.5:1 contrast: white text sits on it). */
  whatsapp: string;
  "whatsapp-foreground": string;
  /** Darkest band (stats, CTA, RFQ aside), its text and its accent. Dark in both modes. */
  stage: string;
  "stage-foreground": string;
  "stage-accent": string;
};

/** The accent-related variables a colour preset sets. */
type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "glass-border-strong"
  | "glow-1"
  | "glow-2"
  | "hero-from"
  | "hero-to"
  | "stage"
  | "stage-accent";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    /** Tailwind spacing unit (p-1 = 1 unit). */
    unit: string;
    /** Vertical padding of a default <Section>. */
    section: string;
    /** Vertical padding of a compact <Section size="sm">. */
    sectionSm: string;
    /** Max width of <Container>. */
    container: string;
    /** Horizontal padding of <Container>. */
    gutter: string;
    /** Height of the sticky header (used for scroll offsets). */
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.985 0.004 270)",
      foreground: "oklch(0.2 0.03 275)",
      card: "oklch(1 0 0 / 0.85)",
      "card-foreground": "oklch(0.2 0.03 275)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.2 0.03 275)",
      primary: "oklch(0.48 0.2 280)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.95 0.012 275)",
      "secondary-foreground": "oklch(0.25 0.04 275)",
      muted: "oklch(0.955 0.008 275)",
      "muted-foreground": "oklch(0.46 0.03 275)",
      accent: "oklch(0.95 0.025 280)",
      "accent-foreground": "oklch(0.3 0.08 280)",
      destructive: "oklch(0.55 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.5 0.13 155)",
      warning: "oklch(0.55 0.14 70)",
      border: "oklch(0.2 0.03 275 / 0.1)",
      input: "oklch(0.2 0.03 275 / 0.16)",
      ring: "oklch(0.52 0.2 280)",
      highlight: "oklch(0.48 0.2 280)",
      surface: "oklch(0.965 0.008 275)",
      glass: "oklch(1 0 0 / 0.7)",
      "glass-border": "oklch(0.2 0.03 275 / 0.1)",
      "glass-border-strong": "oklch(0.48 0.2 280 / 0.45)",
      "glow-1": "oklch(0.75 0.14 280 / 0.3)",
      "glow-2": "oklch(0.82 0.11 210 / 0.28)",
      "hero-from": "oklch(0.97 0.015 280)",
      "hero-to": "oklch(0.97 0.012 220)",
      whatsapp: "oklch(0.5 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
      stage: "oklch(0.17 0.035 278)",
      "stage-foreground": "oklch(0.97 0.005 275)",
      "stage-accent": "oklch(0.84 0.12 205)",
    },
    dark: {
      background: "oklch(0.135 0.018 275)",
      foreground: "oklch(0.96 0.006 275)",
      card: "oklch(0.2 0.022 275 / 0.62)",
      "card-foreground": "oklch(0.96 0.006 275)",
      popover: "oklch(0.18 0.022 275)",
      "popover-foreground": "oklch(0.96 0.006 275)",
      primary: "oklch(0.74 0.15 280)",
      "primary-foreground": "oklch(0.16 0.04 280)",
      secondary: "oklch(0.23 0.022 275)",
      "secondary-foreground": "oklch(0.95 0.006 275)",
      muted: "oklch(0.21 0.02 275)",
      "muted-foreground": "oklch(0.75 0.02 275)",
      accent: "oklch(0.26 0.045 280)",
      "accent-foreground": "oklch(0.96 0.01 280)",
      destructive: "oklch(0.7 0.19 22)",
      "destructive-foreground": "oklch(0.16 0.03 275)",
      success: "oklch(0.76 0.15 158)",
      warning: "oklch(0.82 0.14 80)",
      border: "oklch(1 0 0 / 0.1)",
      input: "oklch(1 0 0 / 0.16)",
      ring: "oklch(0.74 0.15 280)",
      highlight: "oklch(0.8 0.12 280)",
      surface: "oklch(0.155 0.02 275)",
      glass: "oklch(0.22 0.025 275 / 0.55)",
      "glass-border": "oklch(1 0 0 / 0.12)",
      "glass-border-strong": "oklch(0.74 0.15 280 / 0.55)",
      "glow-1": "oklch(0.6 0.2 285 / 0.3)",
      "glow-2": "oklch(0.7 0.14 210 / 0.2)",
      "hero-from": "oklch(0.17 0.04 285)",
      "hero-to": "oklch(0.13 0.02 240)",
      whatsapp: "oklch(0.5 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
      stage: "oklch(0.11 0.02 278)",
      "stage-foreground": "oklch(0.97 0.005 275)",
      "stage-accent": "oklch(0.84 0.12 205)",
    },
  },
  radius: "0.75rem",
  shadow: {
    light: {
      sm: "0 1px 3px 0 oklch(0.2 0.03 275 / 0.07)",
      md: "0 10px 30px -10px oklch(0.2 0.03 275 / 0.15)",
      lg: "0 24px 60px -16px oklch(0.2 0.03 275 / 0.22)",
    },
    dark: {
      sm: "0 2px 8px -2px oklch(0 0 0 / 0.45), inset 0 1px 0 0 oklch(1 0 0 / 0.05)",
      md: "0 12px 36px -10px oklch(0 0 0 / 0.6), inset 0 1px 0 0 oklch(1 0 0 / 0.07)",
      lg: "0 24px 64px -16px oklch(0 0 0 / 0.72), inset 0 1px 0 0 oklch(1 0 0 / 0.09)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.75rem, 8.5vw, 6.5rem)",
    sectionSm: "clamp(2.5rem, 5vw, 4rem)",
    container: "76rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4rem",
  },
  og: { from: "#0d0b1f", to: "#231a52", text: "#ede9fe" },
  motion: {
    durationFast: "160ms",
    durationBase: "320ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

/**
 * Dark Premium Glass accent presets (Corporate, Industrial & B2B family).
 * - indigo:  violet-indigo + cyan glow. Software, IT services, cloud and hosting, consultants.
 * - emerald: emerald + lime glow. Renewables, solar, agri/poultry/fisheries, food processing,
 *            pharma, waste management, packaging.
 * - amber:   molten amber + copper glow. Construction, steel, fabrication, machinery,
 *            logistics, warehousing, security agencies, signage.
 */
export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  indigo: {
    light: {
      primary: "oklch(0.48 0.2 280)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.025 280)",
      "accent-foreground": "oklch(0.3 0.08 280)",
      ring: "oklch(0.52 0.2 280)",
      highlight: "oklch(0.48 0.2 280)",
      "glass-border-strong": "oklch(0.48 0.2 280 / 0.45)",
      "glow-1": "oklch(0.75 0.14 280 / 0.3)",
      "glow-2": "oklch(0.82 0.11 210 / 0.28)",
      "hero-from": "oklch(0.97 0.015 280)",
      "hero-to": "oklch(0.97 0.012 220)",
      stage: "oklch(0.17 0.035 278)",
      "stage-accent": "oklch(0.84 0.12 205)",
    },
    dark: {
      primary: "oklch(0.74 0.15 280)",
      "primary-foreground": "oklch(0.16 0.04 280)",
      accent: "oklch(0.26 0.045 280)",
      "accent-foreground": "oklch(0.96 0.01 280)",
      ring: "oklch(0.74 0.15 280)",
      highlight: "oklch(0.8 0.12 280)",
      "glass-border-strong": "oklch(0.74 0.15 280 / 0.55)",
      "glow-1": "oklch(0.6 0.2 285 / 0.3)",
      "glow-2": "oklch(0.7 0.14 210 / 0.2)",
      "hero-from": "oklch(0.17 0.04 285)",
      "hero-to": "oklch(0.13 0.02 240)",
      stage: "oklch(0.11 0.02 278)",
      "stage-accent": "oklch(0.84 0.12 205)",
    },
    og: { from: "#0d0b1f", to: "#231a52", text: "#ede9fe" },
  },
  emerald: {
    light: {
      primary: "oklch(0.47 0.12 162)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.03 160)",
      "accent-foreground": "oklch(0.3 0.07 162)",
      ring: "oklch(0.52 0.12 162)",
      highlight: "oklch(0.47 0.12 162)",
      "glass-border-strong": "oklch(0.47 0.12 162 / 0.45)",
      "glow-1": "oklch(0.82 0.12 162 / 0.32)",
      "glow-2": "oklch(0.88 0.14 125 / 0.26)",
      "hero-from": "oklch(0.97 0.018 162)",
      "hero-to": "oklch(0.975 0.015 125)",
      stage: "oklch(0.18 0.03 170)",
      "stage-accent": "oklch(0.88 0.16 128)",
    },
    dark: {
      primary: "oklch(0.78 0.14 162)",
      "primary-foreground": "oklch(0.17 0.04 165)",
      accent: "oklch(0.26 0.045 165)",
      "accent-foreground": "oklch(0.96 0.01 160)",
      ring: "oklch(0.78 0.14 162)",
      highlight: "oklch(0.83 0.13 160)",
      "glass-border-strong": "oklch(0.78 0.14 162 / 0.5)",
      "glow-1": "oklch(0.65 0.15 162 / 0.26)",
      "glow-2": "oklch(0.75 0.16 128 / 0.16)",
      "hero-from": "oklch(0.17 0.035 170)",
      "hero-to": "oklch(0.13 0.018 250)",
      stage: "oklch(0.11 0.02 175)",
      "stage-accent": "oklch(0.88 0.16 128)",
    },
    og: { from: "#06140f", to: "#0f3b2c", text: "#ecfdf5" },
  },
  amber: {
    light: {
      primary: "oklch(0.5 0.14 55)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.96 0.03 70)",
      "accent-foreground": "oklch(0.32 0.07 55)",
      ring: "oklch(0.56 0.14 55)",
      highlight: "oklch(0.5 0.14 55)",
      "glass-border-strong": "oklch(0.5 0.14 55 / 0.45)",
      "glow-1": "oklch(0.85 0.12 70 / 0.32)",
      "glow-2": "oklch(0.8 0.12 35 / 0.24)",
      "hero-from": "oklch(0.975 0.018 75)",
      "hero-to": "oklch(0.97 0.012 40)",
      stage: "oklch(0.18 0.015 60)",
      "stage-accent": "oklch(0.84 0.14 75)",
    },
    dark: {
      primary: "oklch(0.8 0.14 72)",
      "primary-foreground": "oklch(0.18 0.04 60)",
      accent: "oklch(0.27 0.04 65)",
      "accent-foreground": "oklch(0.96 0.015 75)",
      ring: "oklch(0.8 0.14 72)",
      highlight: "oklch(0.84 0.13 75)",
      "glass-border-strong": "oklch(0.8 0.14 72 / 0.5)",
      "glow-1": "oklch(0.7 0.16 65 / 0.24)",
      "glow-2": "oklch(0.62 0.15 35 / 0.18)",
      "hero-from": "oklch(0.18 0.03 60)",
      "hero-to": "oklch(0.13 0.015 260)",
      stage: "oklch(0.11 0.012 60)",
      "stage-accent": "oklch(0.84 0.14 75)",
    },
    og: { from: "#15100a", to: "#3d2812", text: "#fef3c7" },
  },
};

/** Base tokens with a colour preset applied. */
export function withPreset(preset: ColorPresetName, t: Tokens = tokens): Tokens {
  const p = COLOR_PRESETS[preset];
  return {
    ...t,
    colors: { light: { ...t.colors.light, ...p.light }, dark: { ...t.colors.dark, ...p.dark } },
    og: p.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens (with a colour preset) to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(preset: ColorPresetName, base: Tokens = tokens): string {
  const t = withPreset(preset, base);
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
