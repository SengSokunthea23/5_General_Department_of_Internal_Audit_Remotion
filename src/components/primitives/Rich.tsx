import React from "react";
import { FONT, MOC } from "../../theme/tokens";

export type Tone = "light" | "dark";

/**
 * Inline emphasis markup for Khmer copy:
 *   {text} → MOC cyan (bold)
 *   [text] → MOC red (bold) — use sparingly
 *   <text> → call-centre azure gradient (bold), e.g. the 1266 hotline number
 */
export const Rich: React.FC<{ text: string; tone: Tone }> = ({ text, tone }) => (
  <>
    {text
      .split(/(\{[^}]+\}|\[[^\]]+\]|<[^>]+>)/g)
      .filter(Boolean)
      .map((p, i) => {
        if (p.startsWith("<"))
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT.headline,
                fontWeight: 700,
                background: `linear-gradient(180deg, ${MOC.azureLight} 0%, ${MOC.azure} 55%, ${MOC.azureDeep} 100%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                filter: "drop-shadow(0 6px 18px rgba(46,139,240,0.35))",
              }}
            >
              {p.slice(1, -1)}
            </span>
          );
        if (p.startsWith("{"))
          return (
            <span key={i} style={{ color: tone === "dark" ? MOC.cyan : MOC.cyanDeep, fontFamily: FONT.headline, fontWeight: 700 }}>
              {p.slice(1, -1)}
            </span>
          );
        if (p.startsWith("["))
          return (
            <span key={i} style={{ color: MOC.red, fontFamily: FONT.headline, fontWeight: 700 }}>
              {p.slice(1, -1)}
            </span>
          );
        return <span key={i}>{p}</span>;
      })}
  </>
);

/** Text with a cyan gradient fill (numbers, indexes). */
export const GradientText: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tone?: Tone }> = ({
  children,
  style,
  tone = "light",
}) => (
  <span
    style={{
      ...style,
      background:
        tone === "dark"
          ? `linear-gradient(180deg, ${MOC.white} 0%, ${MOC.cyanLight} 100%)`
          : `linear-gradient(160deg, ${MOC.cyan} 0%, ${MOC.cyanDeep} 100%)`,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
    }}
  >
    {children}
  </span>
);
