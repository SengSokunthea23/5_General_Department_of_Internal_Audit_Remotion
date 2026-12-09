import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS, MARGIN } from "../config";
import { BODY_FONT, HEADLINE_FONT } from "../fonts";
import { enter, exit } from "../lib/anim";

export const LowerThird: React.FC<{ name: string; role: string; dur: number }> = ({ name, role, dur }) => {
  const frame = useCurrentFrame();
  const bar = enter(frame, 0, 16);
  const nameP = enter(frame, 6, 18);
  const roleP = enter(frame, 11, 18);
  const out = exit(frame, dur, 12);

  return (
    <div style={{ position: "absolute", left: MARGIN, bottom: 110, opacity: out, display: "flex" }}>
      {/* vertical accent line draws down */}
      <div style={{ width: 6, background: COLORS.cyan, transform: `scaleY(${bar})`, transformOrigin: "top" }} />
      <div
        style={{
          background: "rgba(10,42,94,0.92)",
          padding: "20px 40px 22px 32px",
          clipPath: `inset(0 ${(1 - bar) * 100}% 0 0)`,
        }}
      >
        <div
          style={{
            fontFamily: HEADLINE_FONT,
            fontWeight: 700,
            fontSize: 46,
            lineHeight: 1.45,
            color: COLORS.white,
            opacity: nameP,
            transform: `translateY(${(1 - nameP) * 14}px)`,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontWeight: 500,
            fontSize: 28,
            lineHeight: 1.5,
            color: "#BFE9FA",
            opacity: roleP,
            transform: `translateY(${(1 - roleP) * 14}px)`,
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
};
