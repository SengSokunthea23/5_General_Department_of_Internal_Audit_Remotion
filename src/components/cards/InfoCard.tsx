import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CLAMP, FONT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { ColumnHeader, Timed } from "../primitives/ColumnHeader";
import { KhmerReveal } from "../primitives/KhmerReveal";

/**
 * G06 — Information card (light, full-screen): line-drawn document icon on the left,
 * label / headline / date pill / body on the right. Used for legal references.
 */
export type InfoData = {
  label?: string;
  headline: string; // "\n" for line breaks; {cyan} / [red] markup
  pill?: Timed;
  body?: Timed;
};

const DOC = { x: 410, y: 300, w: 300, h: 400 };

export const InfoCard: React.FC<{ data: InfoData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);

  const outline = e(6, 30);
  const per = 2 * (DOC.w + DOC.h);
  const seal = e(data.pill?.at ?? 30, 20);
  const lines = [0, 1, 2, 3, 4].map((i) => e(20 + i * 4, 14));

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <rect
          x={DOC.x}
          y={DOC.y}
          width={DOC.w}
          height={DOC.h}
          rx={22}
          fill={MOC.white}
          fillOpacity={0.85 * outline}
          stroke={MOC.cyanDeep}
          strokeWidth={3}
          strokeDasharray={`${outline * per} ${per}`}
          style={{ filter: `drop-shadow(0 24px 40px rgba(11,143,196,${0.16 * outline}))` }}
        />
        {lines.map((k, i) => (
          <rect
            key={i}
            x={DOC.x + 40}
            y={DOC.y + 70 + i * 46}
            width={(i === 0 ? 150 : i === 4 ? 120 : 220) * k}
            height={i === 0 ? 14 : 9}
            rx={5}
            fill={i === 0 ? MOC.cyanDeep : MOC.track}
          />
        ))}
        {/* seal: circle motif (not the emblem) */}
        <g opacity={seal} transform={`translate(${DOC.x + DOC.w - 80} ${DOC.y + DOC.h - 80}) scale(${0.8 + 0.2 * seal})`}>
          <circle r={46} fill="none" stroke={MOC.red} strokeWidth={3} />
          <circle r={34} fill="none" stroke={MOC.red} strokeWidth={1.5} strokeDasharray="3 5" />
          <circle r={10} fill={MOC.red} />
        </g>
      </svg>

      <div style={{ position: "absolute", left: 900, top: 250, width: 860 }}>
        <ColumnHeader label={data.label} title={data.headline} pill={data.pill} width={860} titleSize={TYPE.h1} />
        {data.body && (
          <KhmerReveal at={data.body.at ?? 60}>
            <div
              style={{
                marginTop: 22,
                fontFamily: FONT.body,
                fontWeight: 500,
                fontSize: TYPE.body + 4,
                color: MOC.inkSoft,
                lineHeight: 1.65,
                maxWidth: 860,
              }}
            >
              {data.body.text}
            </div>
          </KhmerReveal>
        )}
      </div>
    </AbsoluteFill>
  );
};
