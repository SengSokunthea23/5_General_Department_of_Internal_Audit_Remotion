/**
 * MOC THEME — the single source of every color, gradient, type size and motion constant.
 * Components must import from here; never hard-code colors in a scene.
 *
 * Core colors: sampled from the official logo PNGs (4_Adobe_After_Effect/3_MOC_Logo_Animation/1_Logo_MoC)
 * and consistent with the brief. They are working values, not certified brand specifications.
 * Extended colors: brand-derived gradient partners (approved by the client 2026-12-09:
 * "MOC colors, gradients allowed, some points need not be pure logo colors").
 */
import { Easing } from "remotion";
import { BODY_FONT, HEADLINE_FONT } from "./fonts";

export const MOC = {
  // core (logo)
  cyan: "#2FC3F2",
  cyanLight: "#3DC3EE",
  red: "#ED1D24",
  black: "#040707",
  white: "#FFFFFF",
  // extended (brand-derived)
  cyanSoft: "#EAF8FD",
  cyanMist: "#CFEFFB",
  cyanDeep: "#0B8FC4",
  teal: "#0B3A4A",
  tealDeep: "#061E27",
  grey: "#F2F4F5",
  ink: "#0D1B22",
  inkSoft: "#4A5D66",
  /** neutral track for rings / bars (light scenes) */
  track: "#E1E7EB",
  /** call-centre azure (MOC Call Center 1266 artwork) — light top → deep bottom */
  azureLight: "#5AB2FF",
  azure: "#2E8BF0",
  azureDeep: "#1A66D6",
} as const;

export const GRADIENT = {
  /** light scenes: white → soft cyan */
  light: `linear-gradient(160deg, ${MOC.white} 0%, ${MOC.cyanSoft} 55%, ${MOC.cyanMist} 100%)`,
  /** dark scenes: deep teal glow → MOC black */
  dark: `radial-gradient(ellipse 120% 90% at 50% 0%, ${MOC.teal} 0%, ${MOC.tealDeep} 55%, ${MOC.black} 100%)`,
  /** accent strokes, rings, lines */
  cyan: [MOC.cyanDeep, MOC.cyan, MOC.cyanLight] as const,
  red: ["#C8101A", MOC.red] as const,
};

export const FONT = { headline: HEADLINE_FONT, body: BODY_FONT };

/** Type scale for 1920×1080 (px). */
export const TYPE = {
  hero: 168, // statistic number
  h1: 72,
  h2: 52,
  h3: 40,
  body: 32,
  label: 26,
} as const;

export const LAYOUT = {
  width: 1920,
  height: 1080,
  margin: 96,
  /** Where the MOC watermark sits in the source footage; full-screen cards leave a hole here. */
  logoHole: { x: 1756, y: 102, r: 53 },
} as const;

export const MOTION = {
  easeOut: Easing.bezier(0.22, 1, 0.36, 1),
  easeIn: Easing.bezier(0.55, 0, 0.75, 0.2),
  easeInOut: Easing.bezier(0.65, 0, 0.35, 1),
  /** frames */
  textReveal: 18,
  numberCount: 30,
  transitionIn: 18,
  transitionOut: 10,
  stagger: 8,
} as const;

export const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** CSS mask that punches the watermark hole into a full-screen card. */
export const logoHoleMask = () => {
  const { x, y, r } = LAYOUT.logoHole;
  return `radial-gradient(circle ${r}px at ${x}px ${y}px, transparent 97%, #000 100%)`;
};
