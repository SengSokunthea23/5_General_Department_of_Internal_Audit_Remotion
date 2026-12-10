import React, { useMemo } from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { GRADIENT, LAYOUT, MOC } from "../../theme/tokens";

/**
 * G11 — MOC brand background.
 * Supporting motifs only (never the emblem itself):
 *  - concentric "globe" circles, slowly rotating
 *  - smooth "ocean" wave lines along the bottom
 *  - (dark) seeded trade-network nodes — deterministic, no Math.random
 */
export type BackgroundVariant = "light" | "dark" | "gradient";

/** Full-bleed MOC gradient with slowly drifting soft light blobs (Apple / Meta "mesh" feel). */
const GradientMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 25;
  const blob = (x: number, y: number, r: number, color: string, dx: number, dy: number, speed: number) => (
    <div
      style={{
        position: "absolute",
        left: x + Math.sin(t * speed) * dx - r,
        top: y + Math.cos(t * speed * 0.8) * dy - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: "blur(40px)",
      }}
    />
  );
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${MOC.teal} 0%, ${MOC.cyanDeep} 38%, ${MOC.cyan} 72%, ${MOC.cyanLight} 100%)`,
        overflow: "hidden",
      }}
    >
      {blob(1500, 200, 520, "rgba(255,255,255,0.35)", 80, 40, 0.35)}
      {blob(300, 900, 600, "rgba(6,30,39,0.55)", 60, 50, 0.28)}
      {blob(900, 560, 420, "rgba(61,195,238,0.45)", 120, 60, 0.22)}
      {blob(1750, 950, 380, "rgba(11,58,74,0.45)", 50, 40, 0.3)}
    </AbsoluteFill>
  );
};

export const BrandBackground: React.FC<{
  variant: BackgroundVariant;
  /** centre of the globe circles */
  globe?: { x: number; y: number; r: number };
}> = ({ variant, globe = { x: 1500, y: 540, r: 420 } }) => {
  const frame = useCurrentFrame();
  const grad = variant === "gradient";
  const dark = variant === "dark" || grad; // gradient uses light-on-colour motifs
  const line = grad ? MOC.white : dark ? MOC.cyan : MOC.cyanDeep;
  const { width: W, height: H } = LAYOUT;

  const nodes = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        x: random(`bx${i}`) * W,
        y: random(`by${i}`) * H,
        vx: (random(`bvx${i}`) - 0.5) * 0.25,
        vy: (random(`bvy${i}`) - 0.5) * 0.25,
      })),
    [W, H],
  );
  const pts = nodes.map((n) => ({ x: n.x + n.vx * frame, y: n.y + n.vy * frame }));

  const wave = (offset: number, amp: number, len: number, speed: number) => {
    let d = "";
    for (let i = 0; i <= 64; i++) {
      const x = (i / 64) * W;
      const y = offset + Math.sin((x / len) * Math.PI * 2 + frame * speed) * amp;
      d += `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return d;
  };

  return (
    <AbsoluteFill style={{ background: dark ? GRADIENT.dark : GRADIENT.light, overflow: "hidden" }}>
      {grad && <GradientMesh />}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {/* globe circles */}
        <g transform={`rotate(${frame * 0.05} ${globe.x} ${globe.y})`} fill="none" stroke={line}>
          {[1, 0.78, 0.56, 0.34].map((k, i) => (
            <circle
              key={i}
              cx={globe.x}
              cy={globe.y}
              r={globe.r * k}
              strokeOpacity={dark ? 0.1 + i * 0.02 : 0.08 + i * 0.015}
              strokeWidth={i === 0 ? 2 : 1.2}
              strokeDasharray={i % 2 ? "2 10" : undefined}
            />
          ))}
          <ellipse cx={globe.x} cy={globe.y} rx={globe.r} ry={globe.r * 0.36} strokeOpacity={dark ? 0.1 : 0.07} />
          <ellipse cx={globe.x} cy={globe.y} rx={globe.r * 0.36} ry={globe.r} strokeOpacity={dark ? 0.1 : 0.07} />
        </g>

        {/* network (dark only) */}
        {dark &&
          !grad &&
          pts.map((a, i) =>
            pts.slice(i + 1).map((b, j) => {
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              return d < 190 ? (
                <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={MOC.cyan} strokeOpacity={(1 - d / 190) * 0.16} />
              ) : null;
            }),
          )}
        {dark && !grad && pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={1.8} fill={MOC.cyanLight} fillOpacity={0.45} />)}

        {/* ocean waves */}
        <path d={wave(H - 120, 18, 900, 0.02)} stroke={line} strokeOpacity={dark ? 0.22 : 0.16} strokeWidth={2} fill="none" />
        <path d={wave(H - 90, 14, 700, -0.025)} stroke={line} strokeOpacity={dark ? 0.14 : 0.1} strokeWidth={1.5} fill="none" />
        <path
          d={wave(H - 60, 10, 560, 0.03)}
          stroke={dark ? MOC.cyanLight : MOC.cyan}
          strokeOpacity={dark ? 0.1 : 0.08}
          strokeWidth={1}
          fill="none"
        />
      </svg>
      {/* vignette */}
      <AbsoluteFill
        style={{
          background: grad
            ? "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(4,7,7,0.25) 100%)"
            : dark
              ? "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.45) 100%)"
              : "radial-gradient(ellipse at 40% 45%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 60%)",
        }}
      />
    </AbsoluteFill>
  );
};
