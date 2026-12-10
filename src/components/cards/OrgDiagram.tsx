import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, FONT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { KhmerReveal } from "../primitives/KhmerReveal";

/**
 * G10 — Organisational diagram (dark, full-screen).
 * Parent node → connector lines draw → child nodes; each child's NAME appears only
 * when it is spoken (cue from the SRT). Nothing is shown that the speaker has not said.
 */
export type OrgChild = {
  tag: string; // shown when the node appears, e.g. "នាយកដ្ឋានទី ១"
  name?: string[]; // lines revealed at nameAt (omit if not stated in the source)
  nameAt?: number;
  secondary?: boolean; // lighter style (e.g. secretariat)
};

export type OrgData = {
  parent: string;
  /** line under the parent, revealed at summaryAt; {x} = cyan emphasis */
  summary?: string;
  summaryAt?: number;
  childrenAt: number;
  children: OrgChild[];
};

const W = 1920;
const PARENT = { y: 250, w: 860, h: 120 };
const BUS_Y = 520;
const CHILD = { y: 600, w: 520, h: 250, gap: 60 };
/** height of one name line (TYPE.h3 × line-height 1.5) */
const NAME_LINE = Math.round(TYPE.h3 * 1.5);

const Emph: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\{[^}]+\})/g).map((p, i) =>
      p.startsWith("{") ? (
        <span key={i} style={{ color: MOC.cyan, fontFamily: FONT.headline, fontWeight: 700 }}>
          {p.slice(1, -1)}
        </span>
      ) : (
        <span key={i}>{p}</span>
      ),
    )}
  </>
);

export const OrgDiagram: React.FC<{ data: OrgData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);

  const n = data.children.length;
  const rowW = n * CHILD.w + (n - 1) * CHILD.gap;
  const x0 = (W - rowW) / 2;
  const centers = data.children.map((_, i) => x0 + i * (CHILD.w + CHILD.gap) + CHILD.w / 2);

  const parentIn = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  const stem = e(data.childrenAt, 14);
  const bus = e(data.childrenAt + 8, 18);
  const parentBottom = PARENT.y + PARENT.h;

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* connectors */}
      <svg width={W} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          {/* userSpaceOnUse: a bounding-box gradient on a perfectly horizontal line has zero height and renders nothing */}
          <linearGradient id="orgLine" gradientUnits="userSpaceOnUse" x1={centers[0]} y1={0} x2={centers[n - 1]} y2={0}>
            <stop offset="0%" stopColor={MOC.cyanDeep} />
            <stop offset="50%" stopColor={MOC.cyan} />
            <stop offset="100%" stopColor={MOC.cyanDeep} />
          </linearGradient>
        </defs>
        <line x1={W / 2} y1={parentBottom} x2={W / 2} y2={parentBottom + (BUS_Y - parentBottom) * stem} stroke={MOC.cyan} strokeWidth={3} />
        <line
          x1={W / 2 - (W / 2 - centers[0]) * bus}
          y1={BUS_Y}
          x2={W / 2 + (centers[n - 1] - W / 2) * bus}
          y2={BUS_Y}
          stroke="url(#orgLine)"
          strokeWidth={3}
        />
        {centers.map((cx, i) => {
          const d = e(data.childrenAt + 22 + i * 6, 12);
          return (
            <g key={i}>
              <line x1={cx} y1={BUS_Y} x2={cx} y2={BUS_Y + (CHILD.y - BUS_Y) * d} stroke={MOC.cyan} strokeWidth={3} />
              <circle cx={cx} cy={BUS_Y} r={7 * Math.min(1, bus * 1.4)} fill={MOC.cyan} />
            </g>
          );
        })}
        <circle cx={W / 2} cy={BUS_Y} r={9 * bus} fill={MOC.white} stroke={MOC.cyan} strokeWidth={3} />
      </svg>

      {/* parent node */}
      <div
        style={{
          position: "absolute",
          left: (W - PARENT.w) / 2,
          top: PARENT.y,
          width: PARENT.w,
          height: PARENT.h,
          borderRadius: 24,
          background: `linear-gradient(135deg, ${MOC.cyanDeep} 0%, ${MOC.cyan} 100%)`,
          boxShadow: `0 0 60px rgba(47,195,242,${0.35 * parentIn}), 0 20px 50px rgba(0,0,0,0.35)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: parentIn,
          transform: `translateY(${(1 - parentIn) * 30}px) scale(${0.96 + 0.04 * parentIn})`,
        }}
      >
        <KhmerReveal at={16}>
          <div style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: TYPE.h2 + 4, color: MOC.white, lineHeight: 1.5 }}>
            {data.parent}
          </div>
        </KhmerReveal>
      </div>

      {data.summary !== undefined && (
        <div style={{ position: "absolute", top: PARENT.y + PARENT.h + 40, width: W, display: "flex", justifyContent: "center" }}>
          <KhmerReveal at={data.summaryAt ?? data.childrenAt}>
            <div
              style={{
                fontFamily: FONT.body,
                fontWeight: 500,
                fontSize: TYPE.body + 2,
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.6,
                padding: "2px 28px 6px",
                background: MOC.tealDeep,
                borderRadius: 12,
              }}
            >
              <Emph text={data.summary} />
            </div>
          </KhmerReveal>
        </div>
      )}

      {/* child nodes */}
      {data.children.map((c, i) => {
        const start = data.childrenAt + 30 + i * 6;
        const s = spring({ frame: frame - start, fps, config: { damping: 18, stiffness: 140 } });
        const named = c.nameAt !== undefined ? e(c.nameAt, 16) : 0;
        const border = c.secondary ? "rgba(61,195,238,0.45)" : `rgba(47,195,242,${0.35 + 0.65 * named})`;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: centers[i] - CHILD.w / 2,
              top: CHILD.y,
              width: CHILD.w,
              height: CHILD.h,
              borderRadius: 22,
              border: `2px solid ${border}`,
              borderStyle: c.secondary ? "dashed" : "solid",
              background: c.secondary
                ? "rgba(255,255,255,0.04)"
                : `linear-gradient(160deg, rgba(47,195,242,${0.1 + 0.14 * named}) 0%, rgba(6,30,39,0.85) 100%)`,
              boxShadow: named > 0 ? `0 0 ${40 * named}px rgba(47,195,242,${0.3 * named})` : undefined,
              opacity: Math.min(1, s * 1.2),
              transform: `translateY(${(1 - s) * 40}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 30px",
              textAlign: "center",
            }}
          >
            {/* tag: starts large, white and centred (same as a node without a name); when the name is
                spoken it shrinks, turns cyan and is pushed up by the name growing in underneath */}
            <div
              style={{
                fontFamily: FONT.headline,
                fontWeight: 600,
                fontSize: interpolate(named, [0, 1], [TYPE.h3 + 4, TYPE.label + 2]),
                color: interpolateColors(named, [0, 1], [MOC.white, MOC.cyanLight]),
                lineHeight: 1.5,
                whiteSpace: "nowrap",
              }}
            >
              {c.tag}
            </div>
            {c.name && c.nameAt !== undefined && (
              <div style={{ height: named * (c.name.length * NAME_LINE + 8), marginTop: 0, overflow: named < 1 ? "hidden" : undefined }}>
                <KhmerReveal at={c.nameAt}>
                  <div style={{ paddingTop: 8 }}>
                    {c.name.map((l, k) => (
                      <div
                        key={k}
                        style={{
                          fontFamily: FONT.headline,
                          fontWeight: 700,
                          fontSize: TYPE.h3,
                          color: MOC.white,
                          lineHeight: 1.5,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {l}
                      </div>
                    ))}
                  </div>
                </KhmerReveal>
              </div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
