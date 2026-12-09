import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import type { Background } from "../data/timeline";

/** Light grey paper with fine grain + soft vignette (reference: stats on paper). */
const Paper: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#E8E8E5", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${1 + frame * 0.00025})` }}>
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.55, mixBlendMode: "multiply" }}>
          <filter id="paperGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.35" />
            </feComponentTransfer>
          </filter>
          <rect width="100%" height="100%" filter="url(#paperGrain)" />
        </svg>
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.25, mixBlendMode: "multiply" }}>
          <filter id="paperCloud">
            <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="2" seed="3" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#paperCloud)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.10) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Soft light-blue gradient with slow diagonal light streaks (reference: titles). */
const Sky: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = frame * 0.6;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(165deg, #F2FAFE 0%, #D6EEF9 50%, #B7DDF1 100%)", overflow: "hidden" }}>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: -400,
            left: -300 + i * 560 + drift,
            width: 180 + i * 40,
            height: 2000,
            transform: "rotate(28deg)",
            background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)",
            filter: "blur(30px)",
          }}
        />
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 60%)" }} />
    </AbsoluteFill>
  );
};

/** Dark navy with a drifting digital network + light rays (reference: key statistics). */
const Network: React.FC = () => {
  const frame = useCurrentFrame();
  const nodes = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        x: random(`x${i}`) * 1920,
        y: random(`y${i}`) * 1080,
        vx: (random(`vx${i}`) - 0.5) * 0.35,
        vy: (random(`vy${i}`) - 0.5) * 0.35,
        r: 1.2 + random(`r${i}`) * 2.2,
      })),
    [],
  );
  const pts = nodes.map((n) => ({ ...n, x: n.x + n.vx * frame, y: n.y + n.vy * frame }));
  const links: { a: number; b: number; o: number }[] = [];
  for (let a = 0; a < pts.length; a++) {
    for (let b = a + 1; b < pts.length; b++) {
      const d = Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y);
      if (d < 210) links.push({ a, b, o: 1 - d / 210 });
    }
  }
  const rays = interpolate(Math.sin(frame / 40), [-1, 1], [0.18, 0.3]);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 20%, #1C5582 0%, #0C2A4C 55%, #06162B 100%)", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: rays,
          background:
            "conic-gradient(from 180deg at 50% -10%, transparent 0deg, rgba(120,210,255,0.35) 8deg, transparent 16deg, transparent 24deg, rgba(120,210,255,0.25) 30deg, transparent 38deg, transparent 330deg, rgba(120,210,255,0.3) 340deg, transparent 350deg)",
          filter: "blur(18px)",
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {links.map((l, i) => (
          <line
            key={i}
            x1={pts[l.a].x}
            y1={pts[l.a].y}
            x2={pts[l.b].x}
            y2={pts[l.b].y}
            stroke="#7FD3F7"
            strokeOpacity={l.o * 0.28}
            strokeWidth={1}
          />
        ))}
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#BDEBFF" fillOpacity={0.75} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45) 100%)" }} />
    </AbsoluteFill>
  );
};

export const CardBackground: React.FC<{ type: Background }> = ({ type }) =>
  type === "paper" ? <Paper /> : type === "sky" ? <Sky /> : <Network />;
