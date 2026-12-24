import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, FONT, MOC, MOTION } from "../../theme/tokens";
import { kh, kh2 } from "../../utils/khmer";
import { KhmerReveal } from "../primitives/KhmerReveal";
import { GradientText } from "../primitives/Rich";
import type { ProcessData } from "./ProcessCount";

/**
 * G12c — Split-screen document stack (SOP).
 * Left: MOC gradient panel with the title and what the document covers (glass chips, SRT cues).
 * Right: the count as a large number + one "page" row per item, sliding in when the count is spoken.
 * Rows carry only numbers and placeholder lines — the items are not named in the source.
 */
const PANEL_W = 860;
const ROWS = { x: 1250, y0: 300, w: 500, h: 54, gap: 14 };
const LINE_WIDTHS = [0.82, 0.64, 0.74, 0.58, 0.9, 0.68, 0.76]; // varied placeholder lengths (deterministic)

export const ProcessSplit: React.FC<{ data: ProcessData; dur: number; fadeOut?: boolean }> = ({ data, dur, fadeOut = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const textOut = fadeOut ? interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP) : 1;
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });
  const t = frame / 25;
  const [titleMain, titleSub] = data.title.includes("(")
    ? [data.title.split("(")[0].trim(), "(" + data.title.split("(")[1]]
    : [data.title, ""];
  const panelIn = e(0, 20);
  const n = data.count;
  const numIn = spring({ frame: frame - data.countAt, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* ── left: gradient panel ─────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: PANEL_W,
          height: 1080,
          overflow: "hidden",
          background: `linear-gradient(160deg, ${MOC.teal} 0%, ${MOC.cyanDeep} 55%, ${MOC.cyan} 100%)`,
          transform: `translateX(${(1 - panelIn) * -PANEL_W * 0.25}px)`,
          boxShadow: "30px 0 80px rgba(11,58,74,0.25)",
        }}
      >
        {/* soft moving light */}
        <div
          style={{
            position: "absolute",
            left: 420 + Math.sin(t * 0.4) * 60 - 380,
            top: 160 + Math.cos(t * 0.3) * 40 - 380,
            width: 760,
            height: 760,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,255,255,0.28) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
        {/* concentric globe arcs (supporting motif, not the emblem) */}
        <svg width={PANEL_W} height={1080} style={{ position: "absolute", inset: 0 }}>
          {[520, 400, 280].map((r, i) => (
            <circle
              key={i}
              cx={PANEL_W - 40}
              cy={1000}
              r={r}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.12 + i * 0.04}
              strokeWidth={i === 0 ? 2 : 1.2}
            />
          ))}
        </svg>

        <div style={{ position: "absolute", left: 150, top: 250, width: PANEL_W - 230 }}>
          <KhmerReveal at={8}>
            <div
              style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 64, color: MOC.white, lineHeight: 1.4, whiteSpace: "nowrap" }}
            >
              {titleMain}
            </div>
          </KhmerReveal>
          {titleSub && (
            <KhmerReveal at={14}>
              <div
                style={{
                  fontFamily: FONT.headline,
                  fontWeight: 700,
                  fontSize: 120,
                  lineHeight: 1.1,
                  letterSpacing: 4,
                  // solid fill (client 2026-12-10: outline-only was hard to read)
                  filter: "drop-shadow(0 10px 24px rgba(4,7,7,0.25))",
                }}
              >
                <span
                  style={{
                    background: `linear-gradient(180deg, ${MOC.white} 0%, ${MOC.white} 45%, ${MOC.cyanMist} 100%)`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {titleSub}
                </span>
              </div>
            </KhmerReveal>
          )}
          <div
            style={{
              marginTop: 30,
              height: 3,
              width: 420 * e(18, 24),
              borderRadius: 2,
              background: "linear-gradient(90deg, #FFFFFF, rgba(255,255,255,0))",
            }}
          />
          <div style={{ marginTop: 34, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
            {data.items.map((it, i) => (
              <KhmerReveal key={i} at={it.at ?? 30 + i * 12} rise={12}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "10px 30px 14px 18px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.14)",
                    border: "1.5px solid rgba(255,255,255,0.45)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: MOC.white,
                      color: MOC.cyanDeep,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT.headline,
                      fontWeight: 700,
                      fontSize: 22,
                      flex: "none",
                    }}
                  >
                    ✓
                  </span>
                  <span
                    style={{
                      fontFamily: FONT.body,
                      fontWeight: 500,
                      fontSize: 34,
                      color: MOC.white,
                      lineHeight: 1.5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {it.text}
                  </span>
                </div>
              </KhmerReveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── right: count + document pages ───────────────────── */}
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 330,
          width: 260,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: Math.min(1, numIn * 1.5),
          transform: `translateY(${(1 - numIn) * 50}px)`,
        }}
      >
        <GradientText style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: 260, lineHeight: 1.05 }}>{kh(n)}</GradientText>
        <div style={{ fontFamily: FONT.headline, fontWeight: 600, fontSize: 36, color: MOC.ink, lineHeight: 1.5, textAlign: "center" }}>
          {data.countLabel}
        </div>
      </div>

      {Array.from({ length: n }, (_, i) => {
        const s = spring({ frame: frame - data.countAt - 4 - i * 3, fps, config: { damping: 16, stiffness: 150 } });
        const ghost = e(10 + i * 2, 14);
        const lit = s > 0.05;
        const y = ROWS.y0 + i * (ROWS.h + ROWS.gap);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: ROWS.x,
              top: y,
              width: ROWS.w,
              height: ROWS.h,
              borderRadius: 16,
              background: MOC.white,
              border: `1.5px solid ${lit ? MOC.cyanMist : MOC.track}`,
              boxShadow: lit ? "0 12px 28px rgba(11,143,196,0.16)" : undefined,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "0 18px",
              opacity: Math.max(ghost * 0.45, Math.min(1, s * 1.3)),
              transform: `translateX(${lit ? (1 - s) * 120 : 0}px)`,
            }}
          >
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                background: lit ? `linear-gradient(145deg, ${MOC.cyan}, ${MOC.cyanDeep})` : MOC.track,
                color: MOC.white,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT.headline,
                fontWeight: 700,
                fontSize: 19,
                flex: "none",
              }}
            >
              {kh2(i + 1)}
            </span>
            <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
              <span
                style={{
                  height: 8,
                  width: `${LINE_WIDTHS[i % LINE_WIDTHS.length] * 100}%`,
                  borderRadius: 4,
                  background: lit ? MOC.cyanMist : MOC.track,
                }}
              />
              <span
                style={{ height: 6, width: `${LINE_WIDTHS[(i + 3) % LINE_WIDTHS.length] * 60}%`, borderRadius: 3, background: MOC.track }}
              />
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
