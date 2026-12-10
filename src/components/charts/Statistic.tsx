import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kh } from "../../utils/khmer";
import { CLAMP, FONT, GRADIENT, MOC, MOTION, TYPE } from "../../theme/tokens";
import { ColumnHeader, Timed, ValueRow } from "../primitives/ColumnHeader";

/**
 * G05 — Statistic: segmented ring (one segment per item) + labelled rows. Light, full-screen.
 *  - neutral grey track → cyan gradient for completed → MOC red for remaining
 *  - the percentage is CALCULATED (never typed); hide it with showPercent:false when the speaker gives none
 *  - throws if completed + remaining ≠ total
 */
export type StatisticData = {
  title: string;
  period?: Timed;
  total: { label: string; value: number };
  done: { label: string; value: number };
  remaining: { label: string; value: number };
  showPercent?: boolean;
  /** frames relative to the card start — taken from the SRT */
  cues: { total: number; done: number; remaining: number };
};

const RING = { cx: 560, cy: 560, r: 250, stroke: 34 };

const Arc: React.FC<{ from: number; to: number; color: string; width?: number; r?: number; opacity?: number }> = ({
  from,
  to,
  color,
  width = RING.stroke,
  r = RING.r,
  opacity = 1,
}) => {
  const c = 2 * Math.PI * r;
  const len = Math.max(0, to - from) * c;
  if (len <= 0.01) return null;
  return (
    <circle
      cx={RING.cx}
      cy={RING.cy}
      r={r}
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth={width}
      strokeDasharray={`${len} ${c}`}
      transform={`rotate(${-90 + from * 360} ${RING.cx} ${RING.cy})`}
    />
  );
};

export const Statistic: React.FC<{ data: StatisticData; dur: number }> = ({ data, dur }) => {
  const frame = useCurrentFrame();
  const { total, done, remaining, cues, showPercent = true } = data;
  if (done.value + remaining.value !== total.value) {
    throw new Error(`Statistic "${data.title}": ${done.value} + ${remaining.value} ≠ ${total.value}`);
  }
  const pct = Math.round((done.value / total.value) * 100);
  const e = (start: number, len: number) => interpolate(frame - start, [0, len], [0, 1], { ...CLAMP, easing: MOTION.easeOut });

  const n = total.value;
  const gap = Math.min(0.014, 0.35 / n);
  const seg = (i: number) => [i / n + gap / 2, (i + 1) / n - gap / 2] as const;

  const track = e(6, 28); // segments draw in clockwise
  const outline = e(10, 36);
  const doneFill = e(cues.done, 34) * done.value; // in segment units
  const redFill = e(cues.remaining, 22) * remaining.value;

  const totalCount = Math.round(e(cues.total, 24) * total.value);
  const pctCount = Math.round(e(cues.done, 34) * pct);
  const swap = showPercent ? e(cues.done - 4, 10) : 0;
  const centreIn = e(cues.total, 14);
  const textOut = interpolate(frame, [dur - 14, dur - 4], [1, 0], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: textOut }}>
      {/* centre disc */}
      <div
        style={{
          position: "absolute",
          left: RING.cx - (RING.r - RING.stroke / 2 - 14),
          top: RING.cy - (RING.r - RING.stroke / 2 - 14),
          width: (RING.r - RING.stroke / 2 - 14) * 2,
          height: (RING.r - RING.stroke / 2 - 14) * 2,
          borderRadius: "50%",
          background: MOC.white,
          boxShadow: `0 24px 60px rgba(11,143,196,${0.14 * track}), inset 0 0 0 1px rgba(11,143,196,0.06)`,
          opacity: track,
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient
            id="statCyan"
            gradientUnits="userSpaceOnUse"
            x1={RING.cx - RING.r}
            y1={RING.cy - RING.r}
            x2={RING.cx + RING.r}
            y2={RING.cy + RING.r}
          >
            <stop offset="0%" stopColor={GRADIENT.cyan[2]} />
            <stop offset="50%" stopColor={GRADIENT.cyan[1]} />
            <stop offset="100%" stopColor={GRADIENT.cyan[0]} />
          </linearGradient>
          <linearGradient id="statRed" gradientUnits="userSpaceOnUse" x1={RING.cx - RING.r} y1={RING.cy - RING.r} x2={RING.cx} y2={RING.cy}>
            <stop offset="0%" stopColor={GRADIENT.red[1]} />
            <stop offset="100%" stopColor={GRADIENT.red[0]} />
          </linearGradient>
        </defs>

        {/* thin outer guide ring */}
        <Arc from={0} to={outline} color={MOC.cyanDeep} width={1.5} r={RING.r + RING.stroke / 2 + 16} opacity={0.35} />

        {/* track: one neutral segment per item */}
        {Array.from({ length: n }, (_, i) => {
          const [a, b] = seg(i);
          return <Arc key={`t${i}`} from={a} to={Math.min(b, track)} color={MOC.track} />;
        })}

        {/* completed */}
        <g style={{ filter: "drop-shadow(0 6px 10px rgba(11,143,196,0.28))" }}>
          {Array.from({ length: done.value }, (_, i) => {
            const k = Math.min(1, Math.max(0, doneFill - i));
            const [a, b] = seg(i);
            return <Arc key={`d${i}`} from={a} to={a + (b - a) * k} color="url(#statCyan)" />;
          })}
        </g>

        {/* remaining */}
        <g style={{ filter: "drop-shadow(0 6px 10px rgba(237,29,36,0.25))" }}>
          {Array.from({ length: remaining.value }, (_, j) => {
            const i = done.value + j;
            const k = Math.min(1, Math.max(0, redFill - j));
            const [a, b] = seg(i);
            return <Arc key={`r${i}`} from={a} to={a + (b - a) * k} color="url(#statRed)" />;
          })}
        </g>
      </svg>

      {/* centre label */}
      <div
        style={{
          position: "absolute",
          left: RING.cx - 220,
          top: RING.cy - 130,
          width: 440,
          height: 260,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ position: "absolute", opacity: centreIn * (1 - swap), textAlign: "center" }}>
          <div style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: TYPE.hero, color: MOC.ink, lineHeight: 1.1 }}>
            {kh(totalCount)}
          </div>
          <div style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: TYPE.body, color: MOC.inkSoft, lineHeight: 1.6 }}>
            {total.label}
          </div>
        </div>
        {showPercent && (
          <div style={{ position: "absolute", opacity: swap, textAlign: "center", transform: `scale(${0.94 + 0.06 * swap})` }}>
            <div style={{ fontFamily: FONT.headline, fontWeight: 700, fontSize: TYPE.hero, color: MOC.cyanDeep, lineHeight: 1.1 }}>
              {kh(pctCount)}
              <span style={{ fontSize: TYPE.hero * 0.55 }}>%</span>
            </div>
            <div style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: TYPE.body, color: MOC.inkSoft, lineHeight: 1.6 }}>
              {done.label}
            </div>
          </div>
        )}
      </div>

      {/* right column */}
      <div style={{ position: "absolute", left: 1000, top: 230, width: 760 }}>
        <ColumnHeader title={data.title} pill={data.period} />
        <div style={{ width: "100%", marginTop: 8 }}>
          <ValueRow at={cues.total} label={total.label} value={kh(total.value)} color={MOC.ink} dot={MOC.track} />
          <ValueRow at={cues.done} label={done.label} value={kh(done.value)} color={MOC.cyanDeep} strong dot={MOC.cyan} />
          <ValueRow at={cues.remaining} label={remaining.label} value={kh(remaining.value)} color={MOC.red} dot={MOC.red} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
