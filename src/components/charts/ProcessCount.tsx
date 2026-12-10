import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { ColumnHeader, Timed } from "../primitives/ColumnHeader";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText } from "../primitives/Rich";

/**
 * G12 — Process / count (light): N nodes on a circle light up one by one when the count is spoken;
 * the right column lists what the document covers (each item revealed on its SRT cue).
 */
export type ProcessData = {
  title: string;
  items: Timed[];
  count: number;
  countLabel: string;
  countAt: number;
};

const CENTER = { x: 560, y: 540 };
const R = 230;

export const ProcessCount: React.FC<{ data: ProcessData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const ring = e(6, 30);
  const pts = Array.from({ length: data.count }, (_, i) => {
    const a = (i / data.count) * Math.PI * 2 - Math.PI / 2;
    return { x: CENTER.x + Math.cos(a) * R, y: CENTER.y + Math.sin(a) * R, on: e(data.countAt + i * 3, 10) };
  });
  const lit = pts.filter((p) => p.on > 0.5).length;
  const numIn = e(data.countAt, 12);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={CENTER.x} cy={CENTER.y} r={R - 40} fill={MOC.white} fillOpacity={0.75 * ring} />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={R}
          fill="none"
          stroke={MOC.track}
          strokeWidth={3}
          strokeDasharray={`${ring * 2 * Math.PI * R} ${2 * Math.PI * R}`}
          transform={`rotate(-90 ${CENTER.x} ${CENTER.y})`}
        />
        {pts.slice(0, -1).map((p, i) => (
          <line
            key={i}
            x1={p.x}
            y1={p.y}
            x2={p.x + (pts[i + 1].x - p.x) * pts[i + 1].on}
            y2={p.y + (pts[i + 1].y - p.y) * pts[i + 1].on}
            stroke={MOC.cyan}
            strokeWidth={3}
          />
        ))}
        {pts.map((p, i) => (
          <g key={i} opacity={ring}>
            <circle cx={p.x} cy={p.y} r={26} fill={MOC.white} stroke={p.on > 0 ? MOC.cyan : MOC.track} strokeWidth={3} />
            <circle cx={p.x} cy={p.y} r={18 * p.on} fill={MOC.cyanDeep} />
          </g>
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          left: CENTER.x - 180,
          top: CENTER.y - 130,
          width: 360,
          height: 260,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: numIn,
          transform: `scale(${0.92 + 0.08 * numIn})`,
        }}
      >
        <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 170, lineHeight: 1.1 }}>
          {kh(Math.max(1, lit))}
        </GradientText>
        <div style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: TYPE.body, color: MOC.inkSoft, lineHeight: 1.5 }}>
          {data.countLabel}
        </div>
      </div>

      <div style={{ position: "absolute", left: 1000, top: 270, width: 760 }}>
        <ColumnHeader title={data.title} />
        <div style={{ marginTop: 24 }}>
          {data.items.map((it, i) => (
            <KhmerReveal key={i} at={it.at ?? 30 + i * 12}>
              <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "10px 0" }}>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: MOC.cyan,
                    flex: "none",
                    boxShadow: `0 0 0 6px ${MOC.cyanSoft}`,
                  }}
                />
                <span style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: TYPE.body + 4, color: MOC.ink, lineHeight: 1.6 }}>
                  {it.text}
                </span>
              </div>
            </KhmerReveal>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
