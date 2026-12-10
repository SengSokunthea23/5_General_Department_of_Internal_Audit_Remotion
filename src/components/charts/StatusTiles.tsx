import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { KhmerReveal } from "../primitives/KhmerReveal";
import type { StatisticData } from "./Statistic";

/**
 * G06b — Status tiles (dark, Meta-style cards): total | completed | in progress.
 * Each tile pops up from below on its SRT cue; line icons draw themselves.
 */
type Icon = "stack" | "check" | "clock";

const IconDraw: React.FC<{ type: Icon; p: number; color: string }> = ({ type, p, color }) => {
  const len = 400;
  const dash = { strokeDasharray: len, strokeDashoffset: len * (1 - p) };
  return (
    <svg width={96} height={96} viewBox="0 0 96 96" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      {type === "stack" && (
        <>
          <rect x={22} y={14} width={52} height={66} rx={8} style={dash} />
          <path d="M34 34 H62 M34 48 H62 M34 62 H52" style={dash} />
        </>
      )}
      {type === "check" && (
        <>
          <circle cx={48} cy={48} r={34} style={dash} />
          <path d="M32 49 L44 61 L66 37" style={dash} />
        </>
      )}
      {type === "clock" && (
        <>
          <circle cx={48} cy={48} r={34} style={dash} />
          <path d="M48 28 V48 L62 58" style={dash} />
        </>
      )}
    </svg>
  );
};

export const StatusTiles: React.FC<{ data: StatisticData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { total, done, remaining, cues } = data;
  if (done.value + remaining.value !== total.value)
    throw new Error(`Tiles "${data.title}": ${done.value} + ${remaining.value} ≠ ${total.value}`);
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });

  const tiles: { at: number; value: number; label: string; icon: Icon; tone: "glass" | "cyan" | "red" }[] = [
    { at: cues.total, value: total.value, label: total.label, icon: "stack", tone: "glass" },
    { at: cues.done, value: done.value, label: done.label, icon: "check", tone: "cyan" },
    { at: cues.remaining, value: remaining.value, label: remaining.label, icon: "clock", tone: "red" },
  ];
  const W = 500;
  const G = 40;
  const x0 = (1920 - (3 * W + 2 * G)) / 2;

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      <div style={{ position: "absolute", top: 150, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <KhmerReveal at={8}>
          <div
            style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 64, color: MOC.white, lineHeight: 1.45, whiteSpace: "nowrap" }}
          >
            {data.title.replace("\n", "")}
          </div>
        </KhmerReveal>
        {data.period && (
          <KhmerReveal at={data.period.at ?? 20} rise={8}>
            <div
              style={{
                marginTop: 12,
                padding: "6px 30px 10px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${MOC.cyanDeep}, ${MOC.cyan})`,
                color: MOC.white,
                fontFamily: FONT.headline,
                fontWeight: 600,
                fontSize: 32,
                lineHeight: 1.5,
              }}
            >
              {data.period.text}
            </div>
          </KhmerReveal>
        )}
      </div>

      {tiles.map((t, i) => {
        const s = spring({ frame: frame - t.at, fps, config: { damping: 15, stiffness: 130 } });
        const bg =
          t.tone === "cyan"
            ? `linear-gradient(150deg, ${MOC.cyan} 0%, ${MOC.cyanDeep} 100%)`
            : t.tone === "red"
              ? "linear-gradient(150deg, rgba(237,29,36,0.22) 0%, rgba(6,30,39,0.9) 100%)"
              : "linear-gradient(150deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 100%)";
        const border = t.tone === "red" ? MOC.red : t.tone === "cyan" ? "rgba(255,255,255,0.35)" : "rgba(61,195,238,0.45)";
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x0 + i * (W + G),
              top: 440,
              width: W,
              height: 400,
              borderRadius: 32,
              background: bg,
              border: `2px solid ${border}`,
              boxShadow: t.tone === "cyan" ? "0 30px 70px rgba(47,195,242,0.35)" : "0 30px 70px rgba(0,0,0,0.35)",
              opacity: Math.min(1, s * 1.4),
              transform: `translateY(${(1 - s) * 120}px)`,
              padding: "40px 44px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <IconDraw type={t.icon} p={e(t.at + 6, 22)} color={t.tone === "red" ? MOC.red : MOC.white} />
            <div>
              <div style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: MOC.white }}>
                {kh(t.value)}
              </div>
              <div
                style={{
                  fontFamily: FONT.headline,
                  fontWeight: 600,
                  fontSize: 36,
                  lineHeight: 1.5,
                  color: "rgba(255,255,255,0.9)",
                  whiteSpace: "nowrap",
                }}
              >
                {t.label}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
