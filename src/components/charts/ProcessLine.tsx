import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { kh, kh2 } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { ColumnHeader } from "../primitives/ColumnHeader";
import { KhmerReveal } from "../primitives/KhmerReveal";
import type { ProcessData } from "./ProcessCount";

/**
 * G12b — Horizontal process line (light): numbered steps draw left → right when the count is spoken.
 * Only numbers are shown on the steps — the principles are not named in the source.
 */
const LINE = { x0: 230, x1: 1690, y: 790 };

export const ProcessLine: React.FC<{ data: ProcessData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const n = data.count;
  const x = (i: number) => LINE.x0 + ((LINE.x1 - LINE.x0) * i) / (n - 1);
  const draw = e(data.countAt, 26);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      <div style={{ position: "absolute", left: 190, top: 160, width: 900 }}>
        <ColumnHeader title={data.title} width={900} titleSize={60} />
      </div>
      {/* items (what the SOP covers) */}
      <div style={{ position: "absolute", left: 190, top: 340, display: "flex", gap: 22 }}>
        {data.items.map((it, i) => (
          <KhmerReveal key={i} at={it.at ?? 30 + i * 12} rise={10}>
            <div
              style={{
                padding: "10px 30px 14px",
                borderRadius: 18,
                background: MOC.white,
                border: `2px solid ${MOC.cyanMist}`,
                boxShadow: "0 14px 30px rgba(11,143,196,0.12)",
                fontFamily: FONT.body,
                fontWeight: 500,
                fontSize: 34,
                color: MOC.ink,
                lineHeight: 1.55,
                whiteSpace: "nowrap",
              }}
            >
              {it.text}
            </div>
          </KhmerReveal>
        ))}
      </div>
      {/* count label */}
      <div
        style={{
          position: "absolute",
          right: 230,
          top: 600,
          display: "flex",
          alignItems: "baseline",
          gap: 18,
          opacity: e(data.countAt, 12),
        }}
      >
        <span style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: 44, color: MOC.inkSoft }}>{data.countLabel}</span>
        <span style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 110, color: MOC.cyanDeep, lineHeight: 1 }}>{kh(n)}</span>
      </div>

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="plLine" gradientUnits="userSpaceOnUse" x1={LINE.x0} y1={0} x2={LINE.x1} y2={0}>
            <stop offset="0%" stopColor={MOC.cyanDeep} />
            <stop offset="100%" stopColor={MOC.cyan} />
          </linearGradient>
        </defs>
        <line x1={LINE.x0} y1={LINE.y} x2={LINE.x1} y2={LINE.y} stroke={MOC.track} strokeWidth={4} opacity={e(10, 20)} />
        <line x1={LINE.x0} y1={LINE.y} x2={LINE.x0 + (LINE.x1 - LINE.x0) * draw} y2={LINE.y} stroke="url(#plLine)" strokeWidth={6} />
      </svg>
      {Array.from({ length: n }, (_, i) => {
        const s = spring({ frame: frame - data.countAt - i * 3.5, fps, config: { damping: 13, stiffness: 170 } });
        const ghost = e(12 + i * 2, 12);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x(i) - 48,
              top: LINE.y - 48,
              width: 96,
              height: 96,
              borderRadius: "50%",
              background: s > 0.05 ? `linear-gradient(145deg, ${MOC.cyan}, ${MOC.cyanDeep})` : MOC.white,
              border: `3px solid ${s > 0.05 ? MOC.white : MOC.track}`,
              boxShadow: s > 0.05 ? "0 12px 28px rgba(11,143,196,0.35)" : undefined,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: ghost,
              transform: `scale(${s > 0.05 ? 0.7 + 0.3 * s : 0.7})`,
              fontFamily: FONT.headline,
              fontWeight: 700,
              fontSize: 36,
              color: s > 0.05 ? MOC.white : MOC.inkSoft,
            }}
          >
            {kh2(i + 1)}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
