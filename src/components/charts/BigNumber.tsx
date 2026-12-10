import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import type { HeroData } from "./HeroNumber";
import { KhmerReveal } from "../primitives/KhmerReveal";

/**
 * G05c — Big number, "gradient style" (Apple-like): full MOC gradient, white type,
 * the title reads first, then one huge number resolves from blur when it is spoken.
 */
export const BigNumber: React.FC<{ data: HeroData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const n = interpolate(frame - data.valueAt, [0, MOTION.numberCount], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const pop = spring({ frame: frame - data.valueAt, fps, config: { damping: 14, stiffness: 140 } });
  const line = interpolate(frame - 20, [0, 26], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const lines = data.title.split("\n");

  return (
    <AbsoluteFill style={{ opacity: textOut, alignItems: "center" }}>
      {/* title */}
      <div style={{ position: "absolute", top: 150, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        {lines.map((l, i) => (
          <KhmerReveal key={i} at={8 + i * 5}>
            <div
              style={{
                fontFamily: FONT.headline,
                fontWeight: 700,
                fontSize: 60,
                color: MOC.white,
                lineHeight: 1.45,
                whiteSpace: "nowrap",
                textShadow: "0 4px 24px rgba(4,7,7,0.25)",
              }}
            >
              {l}
            </div>
          </KhmerReveal>
        ))}
        {data.period && (
          <KhmerReveal at={data.period.at ?? 24} rise={8}>
            <div
              style={{
                marginTop: 16,
                padding: "6px 30px 10px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.16)",
                border: "1.5px solid rgba(255,255,255,0.55)",
                color: MOC.white,
                fontFamily: FONT.headline,
                fontWeight: 600,
                fontSize: 32,
                lineHeight: 1.5,
                backdropFilter: "blur(6px)",
              }}
            >
              {data.period.text}
            </div>
          </KhmerReveal>
        )}
      </div>

      {/* hairline */}
      <div
        style={{
          position: "absolute",
          top: 500,
          height: 2,
          width: 900 * line,
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
        }}
      />

      {/* number */}
      <div
        style={{
          position: "absolute",
          top: 520,
          display: "flex",
          alignItems: "baseline",
          gap: 34,
          opacity: Math.min(1, n * 3),
          transform: `translateY(${(1 - pop) * 60}px) scale(${1.12 - 0.12 * pop})`,
          filter: n < 1 ? `blur(${(1 - n) * 16}px)` : undefined,
        }}
      >
        <span
          style={{
            fontFamily: FONT.headline,
            fontWeight: 700,
            fontSize: 330,
            lineHeight: 1.05,
            color: MOC.white,
            textShadow: "0 20px 60px rgba(4,7,7,0.3)",
          }}
        >
          {kh(Math.round(n * data.value))}
        </span>
        <span style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: 72, color: "rgba(255,255,255,0.92)" }}>{data.unit}</span>
      </div>
    </AbsoluteFill>
  );
};
