import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kh2 } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText, Rich } from "../primitives/Rich";

/**
 * G07 — Editorial timeline step (light): one strategic direction per card.
 * A progress rail with all steps stays in the same place on every card, so the eight
 * separate cards read as one continuous list.
 */
export type DirectionData = {
  step: number;
  of: number;
  lines: [string, string];
  /** 3rd line: detail wording taken from the SRT; `at` = frame relative to the card (default: after line 2) */
  detail?: { text: string; at?: number };
};

const RAIL = { x0: 190, x1: 1730, y: 900 };

export const DirectionStep: React.FC<{ data: DirectionData; dur: number; fadeOut?: boolean }> = ({ data, dur, fadeOut = true }) => {
  const frame = useCurrentFrame();
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const textOut = fadeOut ? interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP) : 1;
  const { step, of } = data;
  const x = (i: number) => RAIL.x0 + ((RAIL.x1 - RAIL.x0) * i) / (of - 1);
  const advance = e(10, 24);
  const railTo = x(step - 2 < 0 ? 0 : step - 2) + (x(step - 1) - x(Math.max(0, step - 2))) * advance;
  const numIn = e(8, 18);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* step number */}
      <div style={{ position: "absolute", left: 190, top: 250, opacity: numIn, transform: `translateY(${(1 - numIn) * 24}px)` }}>
        <div style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: TYPE.h3, color: MOC.cyanDeep, lineHeight: 1.5 }}>ទិសដៅទី</div>
        <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 240, lineHeight: 1.05 }}>{kh2(step)}</GradientText>
      </div>
      <div
        style={{
          position: "absolute",
          left: 640,
          top: 290,
          width: 4,
          height: 360 * e(14, 20),
          borderRadius: 2,
          background: `linear-gradient(180deg, ${MOC.cyan}, ${MOC.cyanDeep})`,
        }}
      />

      {/* text */}
      <div
        style={{
          position: "absolute",
          left: 720,
          top: 0,
          height: 900,
          width: 1060,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <KhmerReveal at={16}>
          <div
            style={{
              fontFamily: FONT.headline,
              fontWeight: 500,
              fontSize: TYPE.h2,
              color: MOC.inkSoft,
              lineHeight: 1.5,
              whiteSpace: "nowrap",
            }}
          >
            <Rich text={data.lines[0]} tone="light" />
          </div>
        </KhmerReveal>
        <KhmerReveal at={26} len={22}>
          <div
            style={{
              fontFamily: FONT.headline,
              fontWeight: 700,
              fontSize: TYPE.h1 + 4,
              color: MOC.ink,
              lineHeight: 1.45,
              whiteSpace: "nowrap",
            }}
          >
            <Rich text={data.lines[1]} tone="light" />
          </div>
        </KhmerReveal>
        {data.detail && (
          <KhmerReveal at={Math.max(40, data.detail.at ?? 40)} rise={10}>
            <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 20 }}>
              <span
                style={{
                  width: 46,
                  height: 4,
                  borderRadius: 2,
                  background: `linear-gradient(90deg, ${MOC.cyan}, ${MOC.cyanDeep})`,
                  flex: "none",
                }}
              />
              <span
                style={{
                  fontFamily: FONT.body,
                  fontWeight: 500,
                  fontSize: TYPE.body + 6,
                  color: MOC.inkSoft,
                  lineHeight: 1.6,
                  whiteSpace: "nowrap",
                }}
              >
                {data.detail.text}
              </span>
            </div>
          </KhmerReveal>
        )}
      </div>

      {/* progress rail */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={RAIL.x0} y1={RAIL.y} x2={RAIL.x1} y2={RAIL.y} stroke={MOC.track} strokeWidth={3} />
        <line x1={RAIL.x0} y1={RAIL.y} x2={railTo} y2={RAIL.y} stroke={MOC.cyan} strokeWidth={3} />
        {Array.from({ length: of }, (_, i) => {
          const n = i + 1;
          const current = n === step;
          const past = n < step;
          const pop = current ? e(24, 14) : 1;
          return (
            <g key={i}>
              {current && <circle cx={x(i)} cy={RAIL.y} r={28 * pop} fill={MOC.cyan} fillOpacity={0.18} />}
              <circle
                cx={x(i)}
                cy={RAIL.y}
                r={current ? 14 * pop : 9}
                fill={past || current ? MOC.cyanDeep : MOC.white}
                stroke={past || current ? MOC.cyanDeep : MOC.track}
                strokeWidth={3}
              />
            </g>
          );
        })}
      </svg>
      {Array.from({ length: of }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x(i) - 40,
            top: RAIL.y + 26,
            width: 80,
            textAlign: "center",
            fontFamily: FONT.headline,
            fontWeight: i + 1 === step ? 700 : 500,
            fontSize: i + 1 === step ? 28 : 22,
            color: i + 1 === step ? MOC.cyanDeep : MOC.inkSoft,
            opacity: i + 1 === step ? 1 : 0.7,
          }}
        >
          {kh2(i + 1)}
        </div>
      ))}
    </AbsoluteFill>
  );
};
