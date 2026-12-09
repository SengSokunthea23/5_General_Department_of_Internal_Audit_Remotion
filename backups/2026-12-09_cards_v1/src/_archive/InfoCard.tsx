import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Card } from "../data/timeline";
import { COLORS, FPS } from "../config";
import { BODY_FONT, HEADLINE_FONT } from "../fonts";
import { countUp, enter, pop, scalePop } from "../lib/anim";
import { kh } from "../lib/khmer";
import { useMotion } from "../lib/motion";
import { Fade, GlassCard, RevealLines } from "./GlassCard";
import { Icon } from "./Icon";

/** Absolute time (s) → frame offset inside this card's sequence. */
const at = (card: Card, seconds: number | undefined, fallback: number) =>
  seconds === undefined ? fallback : Math.max(0, Math.round((seconds - card.from) * FPS));

const Heading: React.FC<{ icon: Card["icon"]; lines: string[] }> = ({ icon, lines }) => (
  <div style={{ display: "flex", gap: 18, alignItems: "flex-start", marginBottom: 24 }}>
    <div style={{ flexShrink: 0, marginTop: 4 }}>
      <Icon name={icon} delay={8} />
    </div>
    <RevealLines
      lines={lines}
      delay={10}
      style={{ fontFamily: HEADLINE_FONT, fontWeight: 600, fontSize: 30, lineHeight: 1.55, color: COLORS.navy }}
    />
  </div>
);

const BigNumber: React.FC<{ value: number; unit: string; delay: number }> = ({ value, unit, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPop = useMotion() === "pop";

  if (!isPop) {
    return (
      <Fade delay={delay} style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
        <span style={{ fontFamily: HEADLINE_FONT, fontWeight: 700, fontSize: 124, lineHeight: 1.15, color: COLORS.blue }}>
          {kh(countUp(frame, value, delay, 32))}
        </span>
        <span style={{ fontFamily: HEADLINE_FONT, fontWeight: 600, fontSize: 40, color: COLORS.navy }}>{unit}</span>
      </Fade>
    );
  }

  // POP: number springs up from 0.8 scale with soft overshoot, unit follows 5 frames later,
  // and a small scale-pop accents the moment the count lands.
  const s = pop(frame, fps, delay);
  const u = pop(frame, fps, delay + 5);
  const countLen = 28;
  const land = scalePop(frame, fps, delay + countLen, 0.04);
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
      <span
        style={{
          fontFamily: HEADLINE_FONT,
          fontWeight: 700,
          fontSize: 124,
          lineHeight: 1.15,
          color: COLORS.blue,
          display: "inline-block",
          opacity: enter(frame, delay, 8),
          transform: `translateY(${(1 - s) * 30}px) scale(${(0.8 + 0.2 * s) * land})`,
          transformOrigin: "left bottom",
        }}
      >
        {kh(countUp(frame, value, delay, countLen))}
      </span>
      <span
        style={{
          fontFamily: HEADLINE_FONT,
          fontWeight: 600,
          fontSize: 40,
          color: COLORS.navy,
          display: "inline-block",
          opacity: enter(frame, delay + 5, 8),
          transform: `translateY(${(1 - u) * 20}px)`,
        }}
      >
        {unit}
      </span>
    </div>
  );
};

const Note: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => (
  <Fade
    delay={delay}
    style={{
      marginTop: 18,
      paddingTop: 16,
      borderTop: "1px solid rgba(10,42,94,0.15)",
      fontFamily: BODY_FONT,
      fontSize: 26,
      lineHeight: 1.6,
      color: COLORS.muted,
    }}
  >
    {children}
  </Fade>
);

const Ring: React.FC<{ percent: number; delay: number }> = ({ percent, delay }) => {
  const frame = useCurrentFrame();
  const p = enter(frame, delay, 40);
  const r = 78;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: 190, height: 190, flexShrink: 0, opacity: enter(frame, delay - 6, 10) }}>
      <svg width={190} height={190} viewBox="0 0 190 190" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={95} cy={95} r={r} stroke={COLORS.softCyan} strokeWidth={16} fill="none" />
        <circle
          cx={95}
          cy={95}
          r={r}
          stroke={COLORS.cyan}
          strokeWidth={16}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - (percent / 100) * p)}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: HEADLINE_FONT,
          fontWeight: 700,
          fontSize: 54,
          color: COLORS.navy,
        }}
      >
        {kh(Math.round(percent * p))}%
      </div>
    </div>
  );
};

const Dot: React.FC<{ color: string }> = ({ color }) => (
  <span style={{ width: 14, height: 14, borderRadius: 7, background: color, display: "inline-block", flexShrink: 0, marginTop: 14 }} />
);

const Bar: React.FC<{ ratio: number; delay: number; color?: string }> = ({ ratio, delay, color = COLORS.cyan }) => {
  const frame = useCurrentFrame();
  const p = enter(frame, delay, 30);
  return (
    <div style={{ height: 12, background: COLORS.softCyan, borderRadius: 6, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${ratio * p * 100}%`, background: color, borderRadius: 6 }} />
    </div>
  );
};

export const InfoCard: React.FC<{ card: Card; dur: number }> = ({ card, dur }) => {
  const frame = useCurrentFrame();
  const body = { fontFamily: BODY_FONT, fontSize: 28, lineHeight: 1.6, color: COLORS.ink } as const;
  const v = at(card, card.valueAt, 20); // key figure lands when it is spoken

  return (
    <GlassCard dur={dur}>
      <Heading icon={card.icon} lines={card.heading} />

      {card.kind === "stat" && (
        <>
          <BigNumber value={card.value} unit={card.unit} delay={v} />
          {card.note ? <Note delay={at(card, card.noteAt, v + 14)}>{card.note}</Note> : null}
        </>
      )}

      {card.kind === "ring" && (
        <>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <Ring percent={card.percent} delay={v} />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Fade delay={v + 10} style={{ display: "flex", gap: 12 }}>
                <Dot color={COLORS.cyan} />
                <div style={body}>
                  <b style={{ fontFamily: HEADLINE_FONT, color: COLORS.blue }}>{kh(countUp(frame, card.done, v + 10))}</b> អនុសាសន៍
                  <br />
                  {card.doneLabel}
                </div>
              </Fade>
              <Fade delay={v + 20} style={{ display: "flex", gap: 12 }}>
                <Dot color="#B8C4D4" />
                <div style={body}>
                  <b style={{ fontFamily: HEADLINE_FONT, color: COLORS.navy }}>{kh(card.total - card.done)}</b> អនុសាសន៍
                  <br />
                  {card.restLabel}
                </div>
              </Fade>
            </div>
          </div>
          <Note delay={v + 30}>{card.note}</Note>
        </>
      )}

      {card.kind === "cases" && (
        <>
          <BigNumber value={card.total} unit="ករណី" delay={v} />
          <Fade delay={v + 12} style={{ ...body, display: "flex", gap: 12 }}>
            <Dot color={COLORS.cyan} />
            <span>
              ដោះស្រាយបញ្ចប់ជាស្ថាពរ <b style={{ fontFamily: HEADLINE_FONT }}>{kh(card.resolved)}</b> ករណី
            </span>
          </Fade>
          <Fade delay={v + 24} style={{ ...body, display: "flex", gap: 12 }}>
            <Dot color="#B8C4D4" />
            <span>
              កំពុងដោះស្រាយបញ្ចប់ <b style={{ fontFamily: HEADLINE_FONT }}>{kh(card.pending)}</b> ករណី
            </span>
          </Fade>
        </>
      )}

      {card.kind === "calls" && (
        <>
          <BigNumber value={card.value} unit="លើក" delay={v} />
          <Fade delay={v + 10} style={{ ...body, color: COLORS.muted, marginBottom: 22 }}>
            {card.caption}
          </Fade>
          <Fade delay={at(card, card.shareAt, v + 24)}>
            <div style={{ ...body, fontWeight: 600, color: COLORS.navy, marginBottom: 12 }}>{card.shareLabel}</div>
            <Bar ratio={card.share / 100} delay={at(card, card.shareAt, v + 24) + 4} />
          </Fade>
        </>
      )}

      {card.kind === "bars" && (
        <>
          <BigNumber value={card.value} unit={card.unit} delay={v} />
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            {card.bars.map((b, i) => {
              const max = Math.max(...card.bars.map((x) => x.value));
              const d = at(card, b.at, v + 14 + i * 8);
              return (
                <Fade key={i} delay={d}>
                  <div style={{ ...body, fontSize: 26, display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span>{b.label}</span>
                    <b style={{ fontFamily: HEADLINE_FONT, color: COLORS.blue }}>{kh(b.value)} លើក</b>
                  </div>
                  <Bar ratio={b.value / max} delay={d + 4} />
                </Fade>
              );
            })}
          </div>
        </>
      )}
    </GlassCard>
  );
};
