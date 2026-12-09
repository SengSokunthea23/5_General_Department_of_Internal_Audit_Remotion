import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "../config";
import { BODY_FONT, HEADLINE_FONT } from "../fonts";
import { enter } from "../lib/anim";
import { kh2 } from "../lib/khmer";
import { GlassCard, RevealLines } from "./GlassCard";
import { Icon } from "./Icon";

/** One "direction" (Chapter IV) with a step counter / process tracker. */
export const DirectionItem: React.FC<{ index: number; total: number; lines: string[]; dur: number }> = ({
  index,
  total,
  lines,
  dur,
}) => {
  const frame = useCurrentFrame();
  return (
    <GlassCard dur={dur}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
        <Icon name="target" size={40} delay={4} />
        <span style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 26, color: COLORS.muted }}>
          ទិសដៅអនុវត្តការងារបន្ត
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
        <span style={{ fontFamily: HEADLINE_FONT, fontWeight: 700, fontSize: 84, lineHeight: 1.15, color: COLORS.blue }}>
          {kh2(index + 1)}
        </span>
        <span style={{ fontFamily: HEADLINE_FONT, fontWeight: 500, fontSize: 32, color: COLORS.muted }}>/ {kh2(total)}</span>
      </div>

      <RevealLines
        lines={lines}
        delay={10}
        style={{ fontFamily: HEADLINE_FONT, fontWeight: 600, fontSize: 32, lineHeight: 1.6, color: COLORS.navy }}
      />

      {/* process tracker */}
      <div style={{ display: "flex", gap: 8, marginTop: 28 }}>
        {Array.from({ length: total }).map((_, i) => {
          const active = i === index;
          const p = active ? enter(frame, 16, 24) : 1;
          return (
            <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: COLORS.softCyan, overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: i < index ? "100%" : active ? `${p * 100}%` : "0%",
                  background: active ? COLORS.cyan : COLORS.blue,
                }}
              />
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};
