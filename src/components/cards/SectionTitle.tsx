import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { Timed } from "../primitives/ColumnHeader";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText, Rich } from "../primitives/Rich";

/**
 * G03 — Chapter title (dark, full-screen).
 * Large chapter index | vertical cyan rule | kicker + headline + optional pill.
 */
export type SectionData = {
  index: string; // Khmer digits, e.g. "០១"
  kicker: Timed;
  headline: Timed; // supports {cyan} / [red] markup and "\n"
  pill?: Timed;
};

export const SectionTitle: React.FC<{ data: SectionData; dur: number; fadeOut?: boolean }> = ({ data, dur, fadeOut = true }) => {
  const frame = useCurrentFrame();
  // short chapter cards (< ~4.4 s) compress their default timings so everything is read before the exit
  const k = Math.min(1, dur / 110);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const idx = e(12 * k, 22 * k);
  const rule = e(16 * k, 20 * k);
  const textOut = fadeOut ? interpolate(frame, [dur - 12, dur - 2], [1, 0], CLAMP) : 1;
  const kickerAt = data.kicker.at ?? Math.round(20 * k);
  const headAt = data.headline.at ?? kickerAt + Math.round(10 * k);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      <div style={{ position: "absolute", left: 190, top: 0, height: 1080, display: "flex", alignItems: "center", gap: 64 }}>
        <div style={{ opacity: idx, transform: `translateX(${(1 - idx) * -40}px)` }}>
          <GradientText tone="dark" style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 230, lineHeight: 1 }}>
            {data.index}
          </GradientText>
        </div>
        <div
          style={{
            width: 4,
            height: 300 * rule,
            borderRadius: 2,
            background: `linear-gradient(180deg, ${MOC.cyanLight}, ${MOC.cyanDeep})`,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <KhmerReveal at={kickerAt}>
            <div
              style={{
                fontFamily: FONT.headline,
                fontWeight: 500,
                fontSize: 50,
                color: "rgba(255,255,255,0.82)",
                lineHeight: 1.5,
                whiteSpace: "nowrap",
              }}
            >
              <Rich text={data.kicker.text} tone="dark" />
            </div>
          </KhmerReveal>
          {data.headline.text.split("\n").map((l, i) => (
            <KhmerReveal key={i} at={headAt + i * 5} len={22}>
              <div
                style={{
                  fontFamily: FONT.headline,
                  fontWeight: 700,
                  fontSize: 92,
                  color: MOC.white,
                  lineHeight: 1.4,
                  whiteSpace: "nowrap",
                }}
              >
                <Rich text={l} tone="dark" />
              </div>
            </KhmerReveal>
          ))}
          {data.pill && (
            <KhmerReveal at={data.pill.at ?? headAt + Math.round(14 * k)} rise={8}>
              <div
                style={{
                  marginTop: 20,
                  padding: "6px 30px 10px",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${MOC.cyanDeep}, ${MOC.cyan})`,
                  color: MOC.white,
                  fontFamily: FONT.headline,
                  fontWeight: 600,
                  fontSize: 36,
                  lineHeight: 1.5,
                }}
              >
                {data.pill.text}
              </div>
            </KhmerReveal>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
