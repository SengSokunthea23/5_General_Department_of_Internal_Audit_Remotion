import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CLAMP, FONT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { KhmerReveal } from "./KhmerReveal";
import { Rich, Tone } from "./Rich";

export type Timed<T = string> = { text: T; at?: number };

/**
 * Right-column header shared by every information scene:
 * optional label → title (lines split at "\n", never inside a word) → pill → cyan divider.
 */
export const ColumnHeader: React.FC<{
  label?: string;
  title: string;
  pill?: Timed;
  tone?: Tone;
  width?: number;
  titleSize?: number;
}> = ({ label, title, pill, tone = "light", width = 760, titleSize = TYPE.h2 + 4 }) => {
  const frame = useCurrentFrame();
  const lines = title.split("\n");
  const titleAt = label ? 14 : 8;
  const pillAt = pill?.at ?? titleAt + 10 + lines.length * 4;
  const divider = interpolate(frame - (titleAt + 14), [0, 24], [0, 1], { ...CLAMP, easing: MOTION.easeOut });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width }}>
      {label && (
        <KhmerReveal at={6} rise={8}>
          <div
            style={{
              fontFamily: FONT.body,
              fontWeight: 500,
              fontSize: TYPE.label + 4,
              color: tone === "dark" ? MOC.cyanLight : MOC.cyanDeep,
              lineHeight: 1.6,
            }}
          >
            {label}
          </div>
        </KhmerReveal>
      )}
      {lines.map((l, i) => (
        <KhmerReveal key={i} at={titleAt + i * 4}>
          <div
            style={{
              fontFamily: FONT.headline,
              fontWeight: 700,
              fontSize: titleSize,
              color: tone === "dark" ? MOC.white : MOC.ink,
              lineHeight: 1.45,
              whiteSpace: "nowrap",
            }}
          >
            <Rich text={l} tone={tone} />
          </div>
        </KhmerReveal>
      ))}
      {pill && (
        <KhmerReveal at={pillAt} rise={8}>
          <div
            style={{
              marginTop: 14,
              padding: "6px 26px 10px",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${MOC.cyanDeep}, ${MOC.cyan})`,
              color: MOC.white,
              fontFamily: FONT.headline,
              fontWeight: 600,
              fontSize: TYPE.label + 4,
              lineHeight: 1.5,
              whiteSpace: "nowrap",
            }}
          >
            {pill.text}
          </div>
        </KhmerReveal>
      )}
      <div
        style={{
          marginTop: 32,
          height: 4,
          width: width * divider,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${MOC.cyan}, ${MOC.cyanLight} 60%, transparent)`,
        }}
      />
    </div>
  );
};

/** Size of every number in a ValueRow — one size for all rows so the column reads as a clean table. */
const ROW_VALUE_SIZE = TYPE.h2 + 8;

/**
 * A label/value row under the header.
 * All values share one size, a fixed-width right-aligned box and vertical centring, so they line up
 * exactly; `strong` only adds weight to the label (emphasis is carried by colour, not size).
 */
export const ValueRow: React.FC<{
  at: number;
  label: string;
  value: string;
  color: string;
  strong?: boolean;
  dot?: string;
}> = ({ at, label, value, color, strong, dot }) => (
  <KhmerReveal at={at} style={{ width: "100%" }}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 96,
        borderBottom: `1.5px solid ${MOC.track}`,
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontFamily: FONT.body,
          fontSize: TYPE.body + 2,
          fontWeight: strong ? 600 : 500,
          color: strong ? MOC.ink : MOC.inkSoft,
          lineHeight: 1.6,
        }}
      >
        {dot && <span style={{ width: 16, height: 16, borderRadius: 4, background: dot, flex: "none" }} />}
        {label}
      </span>
      <span
        style={{
          width: 160,
          textAlign: "right",
          fontFamily: FONT.headline,
          fontSize: ROW_VALUE_SIZE,
          fontWeight: 700,
          color,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </span>
    </div>
  </KhmerReveal>
);
