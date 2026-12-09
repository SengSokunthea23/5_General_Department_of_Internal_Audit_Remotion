import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS, FPS, MARGIN } from "../config";
import type { Chapter } from "../data/timeline";
import { BODY_FONT, HEADLINE_FONT } from "../fonts";
import { enter, exit } from "../lib/anim";
import { kh2 } from "../lib/khmer";

/**
 * Persistent top-left chapter tracker (animated timeline).
 * Rendered inside a Sequence that starts at the first chapter.
 */
export const ChapterIndicator: React.FC<{ chapters: Chapter[]; startSec: number; dur: number }> = ({
  chapters,
  startSec,
  dur,
}) => {
  const frame = useCurrentFrame();
  const t = startSec + frame / FPS;
  const idx = Math.max(0, chapters.findIndex((c) => t >= c.from && t < c.to));
  const current = chapters[idx];
  const sinceChange = Math.round((t - current.from) * FPS);

  const show = enter(frame, 0, 20) * exit(frame, dur, 15);
  const labelP = enter(sinceChange, 0, 18);

  return (
    <div
      style={{
        position: "absolute",
        left: MARGIN,
        top: 64,
        opacity: show,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "12px 22px",
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(16px)",
        borderRadius: 4,
        boxShadow: "0 8px 24px rgba(10,42,94,0.12)",
      }}
    >
      <span style={{ fontFamily: HEADLINE_FONT, fontWeight: 700, fontSize: 26, color: COLORS.blue }}>
        {kh2(current.n)}
        <span style={{ color: COLORS.muted, fontWeight: 500 }}> / {kh2(chapters.length)}</span>
      </span>
      <div style={{ display: "flex", gap: 5 }}>
        {chapters.map((c, i) => (
          <div
            key={c.n}
            style={{
              width: 28,
              height: 4,
              borderRadius: 2,
              background: i < idx ? COLORS.blue : i === idx ? COLORS.cyan : "rgba(10,42,94,0.15)",
            }}
          />
        ))}
      </div>
      <span
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 600,
          fontSize: 24,
          color: COLORS.navy,
          opacity: labelP,
          transform: `translateX(${(1 - labelP) * 10}px)`,
        }}
      >
        {current.label}
      </span>
    </div>
  );
};
