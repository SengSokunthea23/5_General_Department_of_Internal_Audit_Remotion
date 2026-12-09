import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FPS } from "../config";
import type { Background, FullCard as FullCardData, Line } from "../data/timeline";
import { BODY_FONT, HEADLINE_FONT } from "../fonts";
import { EASE_OUT } from "../lib/anim";
import { CardBackground } from "./Backgrounds";

// Where the MOC emblem sits in the source footage. Cards get a hole here so the
// ORIGINAL emblem from the footage shows through untouched (as in the reference video).
export const LOGO_HOLE = { x: 1756, y: 102, r: 53 };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const PALETTE: Record<Background, { text: string; blue: string; red: string; pillBg: string; pillText: string; sub: string }> = {
  paper: { text: "#2A2C30", blue: "#1460AA", red: "#D7191F", pillBg: "#CFE6F5", pillText: "#0A2A5E", sub: "#5B6170" },
  sky: { text: "#0A2A5E", blue: "#1468C2", red: "#E81820", pillBg: "rgba(255,255,255,0.85)", pillText: "#0A2A5E", sub: "#3D5878" },
  network: { text: "#FFFFFF", blue: "#5CCEF8", red: "#FF6166", pillBg: "#28C0F0", pillText: "#FFFFFF", sub: "#C9DDEE" },
};

const SIZE = {
  sm: { font: BODY_FONT, px: 34, weight: 500 },
  md: { font: HEADLINE_FONT, px: 50, weight: 600 },
  lg: { font: HEADLINE_FONT, px: 72, weight: 700 },
  xl: { font: HEADLINE_FONT, px: 150, weight: 700 },
} as const;

/** Parse {blue} and [red] emphasis markup. */
const Rich: React.FC<{ text: string; bg: Background }> = ({ text, bg }) => {
  const c = PALETTE[bg];
  const parts = text.split(/(\{[^}]+\}|\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("{")) return <span key={i} style={{ color: c.blue, fontFamily: HEADLINE_FONT, fontWeight: 700 }}>{p.slice(1, -1)}</span>;
        if (p.startsWith("[")) return <span key={i} style={{ color: c.red, fontFamily: HEADLINE_FONT, fontWeight: 700 }}>{p.slice(1, -1)}</span>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
};

/**
 * One line, revealed left→right through a soft feathered mask (reference motion).
 * blur lines (numbers) additionally resolve from blur → sharp with a gentle scale settle.
 */
const RevealLine: React.FC<{ line: Line; bg: Background; start: number }> = ({ line, bg, start }) => {
  const frame = useCurrentFrame() - start;
  const c = PALETTE[bg];

  const wipeLen = line.blur ? 16 : line.size === "lg" || line.size === "xl" ? 22 : 18;
  const p = interpolate(frame, [0, wipeLen], [0, 1], { ...clamp, easing: EASE_OUT });
  const edge = p * 140 - 25; // feather width 25%
  const mask = `linear-gradient(90deg, #000 ${edge}%, transparent ${edge + 25}%)`;

  if (line.pill) {
    const q = interpolate(frame, [0, 14], [0, 1], { ...clamp, easing: EASE_OUT });
    return (
      <div
        style={{
          display: "inline-block",
          margin: "10px 0",
          padding: "6px 30px 10px",
          borderRadius: 14,
          background: c.pillBg,
          color: c.pillText,
          fontFamily: HEADLINE_FONT,
          fontWeight: 600,
          fontSize: 34,
          lineHeight: 1.5,
          opacity: q,
          transform: `scale(${0.94 + 0.06 * q})`,
          filter: `blur(${(1 - q) * 6}px)`,
        }}
      >
        <Rich text={line.text} bg={bg} />
      </div>
    );
  }

  const s = SIZE[line.size ?? "md"];
  const b = line.blur ? interpolate(frame, [0, 22], [1, 0], { ...clamp, easing: EASE_OUT }) : 0;

  return (
    <div
      style={{
        display: "inline-block",
        fontFamily: s.font,
        fontWeight: s.weight,
        fontSize: s.px,
        lineHeight: line.size === "xl" ? 1.25 : 1.55,
        color: line.size === "sm" ? c.sub : c.text,
        whiteSpace: "nowrap",
        WebkitMaskImage: mask,
        maskImage: mask,
        filter: b > 0.001 ? `blur(${b * 14}px)` : undefined,
        transform: line.blur ? `scale(${1 + b * 0.06})` : undefined,
        opacity: frame < 0 ? 0 : 1,
      }}
    >
      <Rich text={line.text} bg={bg} />
    </div>
  );
};

export const FullCard: React.FC<{ card: FullCardData; dur: number }> = ({ card, dur }) => {
  const frame = useCurrentFrame();

  // background: quick cut-in (4f), fades out last 8f; text fades out slightly earlier
  const bgO = interpolate(frame, [0, 4, dur - 8, dur], [0, 1, 1, 0], clamp);
  const textO = interpolate(frame, [dur - 14, dur - 4], [1, 0], clamp);

  // default stagger: 8f after cut, then 12f between lines; `at` overrides
  let next = 8;
  const starts = card.lines.map((l) => {
    const s = l.at !== undefined ? Math.max(0, Math.round((l.at - card.from) * FPS)) : next;
    next = Math.max(next, s) + 12;
    return s;
  });

  const hole = `radial-gradient(circle ${LOGO_HOLE.r}px at ${LOGO_HOLE.x}px ${LOGO_HOLE.y}px, transparent 97%, #000 100%)`;

  return (
    <AbsoluteFill style={{ opacity: bgO, WebkitMaskImage: hole, maskImage: hole }}>
      <CardBackground type={card.bg} />
      <AbsoluteFill
        style={{
          opacity: textO,
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
          padding: "0 140px",
        }}
      >
        {card.lines.map((l, i) => (
          <RevealLine key={i} line={l} bg={card.bg} start={starts[i]} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
