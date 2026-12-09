import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";
import { HEADLINE_FONT } from "../fonts";
import { enter, pop, scalePop } from "../lib/anim";
import { kh2 } from "../lib/khmer";
import { useMotion } from "../lib/motion";
import { GlassCard, RevealLines } from "./GlassCard";

/** Kinetic chapter title in a navy panel (right column). */
export const ChapterTitle: React.FC<{ n: number; title: string[]; dur: number }> = ({ n, title, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPop = useMotion() === "pop";

  const num = isPop ? pop(frame, fps, 4) : enter(frame, 6, 20);
  const numO = enter(frame, isPop ? 4 : 6, 10);
  const line = enter(frame, 12, 26);

  // POP: once all lines have landed, the whole title gives a subtle scale-pop
  const lastLineIn = 12 + (title.length - 1) * 5 + 14;
  const scale = isPop ? scalePop(frame, fps, lastLineIn, 0.03) : 1;

  return (
    <GlassCard dur={dur} variant="navy" scale={scale}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18 }}>
        <div
          style={{
            fontFamily: HEADLINE_FONT,
            fontWeight: 700,
            fontSize: 92,
            lineHeight: 1.1,
            color: COLORS.cyan,
            opacity: numO,
            transform: isPop
              ? `translateY(${(1 - num) * 24}px) scale(${0.85 + 0.15 * num})`
              : `translateY(${(1 - num) * 20}px)`,
            transformOrigin: "left bottom",
          }}
        >
          {kh2(n)}
        </div>
        <div style={{ flex: 1, height: 2, background: "rgba(255,255,255,0.35)", transform: `scaleX(${line})`, transformOrigin: "left" }} />
      </div>
      <RevealLines
        lines={title}
        delay={12}
        stagger={5}
        style={{ fontFamily: HEADLINE_FONT, fontWeight: 700, fontSize: 48, lineHeight: 1.5 }}
      />
    </GlassCard>
  );
};
