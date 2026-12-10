import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { CLAMP, MOC, MOTION } from "../../theme/tokens";

/**
 * Line-art commercial skyline (supporting motif): office towers, shops with awnings, a market stall.
 * Each building draws its outline in turn (stroke animation), then its windows light up and twinkle.
 * Deterministic (seeded) — no Math.random.
 */
type Building =
  | { kind: "tower"; x: number; w: number; h: number; mast?: boolean }
  | { kind: "office"; x: number; w: number; h: number }
  | { kind: "shop"; x: number; w: number; h: number }
  | { kind: "stall"; x: number; w: number; h: number };

const BUILDINGS: Building[] = [
  { kind: "tower", x: 0, w: 92, h: 250, mast: true },
  { kind: "shop", x: 104, w: 120, h: 96 },
  { kind: "office", x: 236, w: 130, h: 178 },
  { kind: "shop", x: 378, w: 104, h: 84 },
  { kind: "tower", x: 494, w: 78, h: 300 },
  { kind: "stall", x: 584, w: 130, h: 104 },
  { kind: "office", x: 726, w: 96, h: 140 },
];

export const CitySkyline: React.FC<{
  /** left edge and ground line (px) */
  x: number;
  baseline: number;
  /** frame the drawing starts */
  start?: number;
  color?: string;
  opacity?: number;
}> = ({ x, baseline, start = 16, color = MOC.cyan, opacity = 0.55 }) => {
  const frame = useCurrentFrame();
  const e = (s: number, len: number) => interpolate(frame - s, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const W = 840;
  const H = 340;
  const g = (y: number) => H - y; // y measured up from the ground

  const draw = (i: number) => e(start + i * 5, 34);
  const stroke = (p: number) => ({
    pathLength: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1 - p,
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  });

  const windows = (b: Building, i: number, p: number) => {
    const cols = b.kind === "tower" ? 3 : b.kind === "office" ? 4 : 0;
    if (!cols) return null;
    const rows = Math.floor((b.h - 40) / 26);
    const cw = (b.w - 24) / cols;
    const out: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const seed = `${i}-${r}-${c}`;
        if (random(seed) < 0.35) continue; // some windows stay dark
        const on = e(start + i * 5 + 30 + random(`d${seed}`) * 30, 10) * p;
        const twinkle = 0.65 + 0.35 * Math.sin(frame / (9 + random(`t${seed}`) * 14) + random(`p${seed}`) * 6);
        out.push(
          <rect
            key={seed}
            x={b.x + 12 + c * cw + 3}
            y={g(b.h - 22 - r * 26)}
            width={cw - 8}
            height={12}
            rx={2}
            fill={color}
            opacity={on * twinkle * 0.7}
          />,
        );
      }
    }
    return out;
  };

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{
        position: "absolute",
        left: x,
        top: baseline - H,
        opacity,
        // fade towards the top and the left edge so it stays a background motif
        WebkitMaskImage: "linear-gradient(0deg, #000 35%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 18%)",
        WebkitMaskComposite: "source-in",
        maskImage: "linear-gradient(0deg, #000 35%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 18%)",
        maskComposite: "intersect",
      }}
    >
      {/* ground */}
      <line x1={0} y1={H - 1} x2={W} y2={H - 1} {...stroke(e(start - 6, 40))} />
      {BUILDINGS.map((b, i) => {
        const p = draw(i);
        const top = g(b.h);
        return (
          <g key={i}>
            {b.kind === "tower" && (
              <>
                <path d={`M ${b.x} ${H} V ${top + 14} L ${b.x + b.w / 2} ${top} L ${b.x + b.w} ${top + 14} V ${H}`} {...stroke(p)} />
                {b.mast && (
                  <path
                    d={`M ${b.x + b.w / 2} ${top} V ${top - 34} M ${b.x + b.w / 2 - 8} ${top - 22} H ${b.x + b.w / 2 + 8}`}
                    {...stroke(p)}
                  />
                )}
              </>
            )}
            {b.kind === "office" && (
              <path d={`M ${b.x} ${H} V ${top} H ${b.x + b.w} V ${H} M ${b.x - 6} ${top} H ${b.x + b.w + 6}`} {...stroke(p)} />
            )}
            {b.kind === "shop" && (
              <>
                {/* walls + roof */}
                <path d={`M ${b.x} ${H} V ${top + 20} H ${b.x + b.w} V ${H}`} {...stroke(p)} />
                {/* striped awning */}
                <path
                  d={
                    `M ${b.x - 6} ${top + 20} L ${b.x + 6} ${top} H ${b.x + b.w - 6} L ${b.x + b.w + 6} ${top + 20} ` +
                    Array.from({ length: 6 }, (_, k) => {
                      const sx = b.x - 6 + ((b.w + 12) / 6) * k;
                      const sw = (b.w + 12) / 6;
                      return `M ${sx} ${top + 20} Q ${sx + sw / 2} ${top + 34} ${sx + sw} ${top + 20}`;
                    }).join(" ")
                  }
                  {...stroke(p)}
                />
                {/* door + window */}
                <path d={`M ${b.x + 14} ${H} V ${H - 40} H ${b.x + 40} V ${H}`} {...stroke(p)} />
                <rect x={b.x + 52} y={H - 46} width={b.w - 66} height={26} rx={3} {...stroke(p)} />
              </>
            )}
            {b.kind === "stall" && (
              <>
                <path d={`M ${b.x + 8} ${H} V ${top + 30} M ${b.x + b.w - 8} ${H} V ${top + 30}`} {...stroke(p)} />
                <path d={`M ${b.x} ${top + 30} L ${b.x + b.w / 2} ${top} L ${b.x + b.w} ${top + 30} Z`} {...stroke(p)} />
                <path d={`M ${b.x + 8} ${H - 34} H ${b.x + b.w - 8}`} {...stroke(p)} />
                {/* hanging sign */}
                <rect x={b.x + b.w / 2 - 22} y={top + 40} width={44} height={20} rx={4} {...stroke(p)} />
              </>
            )}
            {windows(b, i, p)}
          </g>
        );
      })}
    </svg>
  );
};
