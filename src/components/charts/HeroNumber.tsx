import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { ColumnHeader, Timed, ValueRow } from "../primitives/ColumnHeader";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText } from "../primitives/Rich";

/**
 * G05b — Hero number (light, full-screen): one large verified number on the left,
 * context on the right, plus either
 *  - share:     a single bar for a stated percentage (e.g. "more than 90 %"), or
 *  - breakdown: a stacked bar whose parts must add up to the hero value (throws otherwise).
 */
export type HeroData = {
  title: string;
  period?: Timed;
  value: number;
  unit: string;
  valueAt: number;
  share?: { percent: number; prefix?: string; at: number; label: string; labelAt?: number };
  breakdown?: { label: string; value: number; at: number }[];
};

const CENTER = { x: 560, y: 540 };
/** clearly distinct steps of the MOC cyan family (dark → light) */
const PART_COLORS = [MOC.teal, MOC.cyanDeep, MOC.cyan];

export const HeroNumber: React.FC<{ data: HeroData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  if (data.breakdown) {
    const sum = data.breakdown.reduce((s, b) => s + b.value, 0);
    if (sum !== data.value) throw new Error(`HeroNumber "${data.title}": breakdown ${sum} ≠ ${data.value}`);
  }

  const ring = e(6, 40);
  const count = Math.round(e(data.valueAt, MOTION.numberCount) * data.value);
  const numIn = e(data.valueAt, 12);
  const orbit = (frame / 240) * Math.PI * 2 - Math.PI / 2;
  const R = 270;
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* left: number inside a fine globe ring */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={CENTER.x} cy={CENTER.y} r={R} fill={MOC.white} fillOpacity={0.7 * ring} />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={R}
          fill="none"
          stroke={MOC.cyanDeep}
          strokeOpacity={0.45}
          strokeWidth={2}
          strokeDasharray={`${ring * 2 * Math.PI * R} ${2 * Math.PI * R}`}
          transform={`rotate(-90 ${CENTER.x} ${CENTER.y})`}
        />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={R + 26}
          fill="none"
          stroke={MOC.cyan}
          strokeOpacity={0.25 * ring}
          strokeWidth={1}
          strokeDasharray="2 9"
        />
        <circle cx={CENTER.x + Math.cos(orbit) * R} cy={CENTER.y + Math.sin(orbit) * R} r={8} fill={MOC.cyan} opacity={ring} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: CENTER.x - 300,
          top: CENTER.y - 170,
          width: 600,
          height: 340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: numIn,
          transform: `scale(${0.92 + 0.08 * numIn})`,
          filter: numIn < 1 ? `blur(${(1 - numIn) * 10}px)` : undefined,
        }}
      >
        <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 210, lineHeight: 1.1 }}>{kh(count)}</GradientText>
        <div style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: TYPE.h3 + 4, color: MOC.ink, lineHeight: 1.4 }}>
          {data.unit}
        </div>
      </div>

      {/* right column */}
      <div style={{ position: "absolute", left: 1000, top: data.breakdown ? 210 : 270, width: 760 }}>
        <ColumnHeader title={data.title} pill={data.period} />

        {data.share && (
          <div style={{ marginTop: 34 }}>
            <KhmerReveal at={data.share.at}>
              <div style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: TYPE.h1, color: MOC.cyanDeep, lineHeight: 1.3 }}>
                {data.share.prefix && <span style={{ fontSize: TYPE.h2, marginRight: 14 }}>{data.share.prefix}</span>}
                {kh(Math.round(e(data.share.at, 30) * data.share.percent))}%
              </div>
            </KhmerReveal>
            <div
              style={{
                marginTop: 12,
                height: 18,
                width: 760,
                borderRadius: 9,
                background: MOC.track,
                overflow: "hidden",
                opacity: e(data.share.at - 6, 8),
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${e(data.share.at, 30) * data.share.percent}%`,
                  borderRadius: 9,
                  background: `linear-gradient(90deg, ${MOC.cyanDeep}, ${MOC.cyan})`,
                }}
              />
            </div>
            <KhmerReveal at={data.share.labelAt ?? data.share.at + 10}>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: FONT.body,
                  fontWeight: 500,
                  fontSize: TYPE.body + 2,
                  color: MOC.inkSoft,
                  lineHeight: 1.6,
                }}
              >
                {data.share.label}
              </div>
            </KhmerReveal>
          </div>
        )}

        {data.breakdown && (
          <div style={{ marginTop: 26 }}>
            <div style={{ display: "flex", gap: 6, height: 18, width: 760, opacity: e(data.breakdown[0].at - 8, 8) }}>
              {data.breakdown.map((b, i) => (
                <div key={i} style={{ flex: b.value, height: "100%", borderRadius: 9, background: MOC.track, overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${e(b.at, 20) * 100}%`,
                      borderRadius: 9,
                      background: PART_COLORS[i % PART_COLORS.length],
                    }}
                  />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10 }}>
              {data.breakdown.map((b, i) => (
                <ValueRow
                  key={i}
                  at={b.at}
                  label={b.label.replace("\n", " ")}
                  value={kh(b.value)}
                  color={MOC.ink}
                  dot={PART_COLORS[i % PART_COLORS.length]}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
