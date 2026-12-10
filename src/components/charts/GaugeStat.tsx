import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { ColumnHeader } from "../primitives/ColumnHeader";
import type { HeroData } from "./HeroNumber";
import { CitySkyline } from "../primitives/CitySkyline";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText } from "../primitives/Rich";

/**
 * G05e — Hero number + semicircle gauge (dark). The gauge fills to the stated share
 * ("more than 90 %" → fills to 90, labelled "ជាង"). Requires data.share.
 */
const G = { cx: 1390, cy: 650, r: 290, stroke: 44 };

export const GaugeStat: React.FC<{ data: HeroData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const share = data.share;
  if (!share) throw new Error(`GaugeStat "${data.title}" needs share`);
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });

  const n = e(data.valueAt, MOTION.numberCount);
  const pop = spring({ frame: frame - data.valueAt, fps, config: { damping: 14, stiffness: 140 } });
  const track = e(8, 30);
  const fill = e(share.at, 36) * (share.percent / 100);
  const half = Math.PI * G.r;
  const arc = `M ${G.cx - G.r} ${G.cy} A ${G.r} ${G.r} 0 0 1 ${G.cx + G.r} ${G.cy}`;
  const tipA = Math.PI * (1 - fill);
  const tip = { x: G.cx + Math.cos(tipA) * G.r, y: G.cy - Math.sin(tipA) * G.r };
  const labelAt = share.labelAt ?? share.at + 10;
  const labelIn = spring({ frame: frame - labelAt, fps, config: { damping: 15, stiffness: 150 } });
  const pulse = (frame % 40) / 40; // 1.6 s pulse of the dot's halo

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* bottom-left: commercial skyline line art (client 2026-12-10: public calls ↔ commerce) */}
      <CitySkyline x={110} baseline={1010} start={14} />

      {/* left */}
      <div style={{ position: "absolute", left: 190, top: 200, width: 760 }}>
        <ColumnHeader title={data.title} pill={data.period} tone="dark" width={700} />
        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "baseline",
            gap: 24,
            opacity: Math.min(1, n * 3),
            transform: `translateY(${(1 - pop) * 40}px)`,
            filter: n < 1 ? `blur(${(1 - n) * 12}px)` : undefined,
          }}
        >
          <GradientText tone="dark" style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 240, lineHeight: 1.05 }}>
            {kh(Math.round(n * data.value))}
          </GradientText>
          <span style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: 60, color: MOC.white }}>{data.unit}</span>
        </div>
      </div>

      {/* right: gauge */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="gFill" gradientUnits="userSpaceOnUse" x1={G.cx - G.r} y1={0} x2={G.cx + G.r} y2={0}>
            <stop offset="0%" stopColor={MOC.cyanDeep} />
            <stop offset="60%" stopColor={MOC.cyan} />
            <stop offset="100%" stopColor={MOC.cyanLight} />
          </linearGradient>
          <filter id="gGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <path
          d={arc}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={G.stroke}
          strokeLinecap="round"
          strokeDasharray={`${half * track} ${half}`}
        />
        {/* ticks every 10 % */}
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * (1 - i / 10);
          const r1 = G.r + G.stroke / 2 + 14;
          const r2 = r1 + (i % 5 === 0 ? 22 : 12);
          return (
            <line
              key={i}
              x1={G.cx + Math.cos(a) * r1}
              y1={G.cy - Math.sin(a) * r1}
              x2={G.cx + Math.cos(a) * r2}
              y2={G.cy - Math.sin(a) * r2}
              stroke="rgba(255,255,255,0.4)"
              strokeWidth={2}
              opacity={track}
            />
          );
        })}
        <g filter="url(#gGlow)" opacity={0.6}>
          <path
            d={arc}
            fill="none"
            stroke={MOC.cyan}
            strokeWidth={G.stroke}
            strokeLinecap="round"
            strokeDasharray={`${half * fill} ${half}`}
          />
        </g>
        <path
          d={arc}
          fill="none"
          stroke="url(#gFill)"
          strokeWidth={G.stroke}
          strokeLinecap="round"
          strokeDasharray={`${half * fill} ${half}`}
        />
        {fill > 0.01 && <circle cx={tip.x} cy={tip.y} r={12} fill={MOC.white} />}
      </svg>
      <div style={{ position: "absolute", left: G.cx - 300, top: G.cy - 170, width: 600, textAlign: "center", opacity: e(share.at, 12) }}>
        {share.prefix && (
          <span style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: 52, color: MOC.cyanLight, marginRight: 14 }}>
            {share.prefix}
          </span>
        )}
        <span style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 130, color: MOC.white, lineHeight: 1.1 }}>
          {kh(Math.round(e(share.at, 36) * share.percent))}%
        </span>
      </div>
      {/* label as a glass button (client 2026-12-10): blurred backdrop, gradient stroke, soft glow, pulsing dot */}
      <div style={{ position: "absolute", left: G.cx - 460, top: G.cy + 56, width: 920, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "14px 42px 18px 30px",
            borderRadius: 999,
            border: "2px solid transparent",
            background:
              "linear-gradient(135deg, rgba(20,70,90,0.55), rgba(8,32,42,0.35)) padding-box, " +
              `linear-gradient(120deg, ${MOC.cyanLight}, rgba(255,255,255,0.25) 50%, ${MOC.cyan}) border-box`,
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            boxShadow: "0 0 34px rgba(47,195,242,0.28), inset 0 1px 0 rgba(255,255,255,0.18)",
            opacity: Math.min(1, labelIn * 1.4),
            transform: `translateY(${(1 - labelIn) * 26}px) scale(${0.9 + 0.1 * labelIn})`,
          }}
        >
          <span style={{ position: "relative", width: 14, height: 14, flex: "none" }}>
            <span
              style={{
                position: "absolute",
                inset: -8 * pulse,
                borderRadius: "50%",
                background: MOC.cyan,
                opacity: 0.35 * (1 - pulse),
              }}
            />
            <span
              style={{ position: "absolute", inset: 0, borderRadius: "50%", background: MOC.cyan, boxShadow: `0 0 12px ${MOC.cyan}` }}
            />
          </span>
          <KhmerReveal at={labelAt + 4}>
            <span style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 36, color: MOC.white, lineHeight: 1.5, whiteSpace: "nowrap" }}>
              {share.label}
            </span>
          </KhmerReveal>
        </div>
      </div>
    </AbsoluteFill>
  );
};
