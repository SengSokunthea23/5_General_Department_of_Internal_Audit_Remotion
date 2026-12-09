import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { SOURCE_VIDEO, sec } from "./config";
import { CARDS, LOWER_THIRDS, SPEAKER } from "./data/timeline";
import { FullCard } from "./components/FullCard";
import { LowerThird } from "./components/LowerThird";

export type GdiaBrollProps = {
  showOverlays: boolean;
  volume: number;
};

/** Place children between two times (seconds). */
const At: React.FC<{ from: number; to: number; name: string; children: (dur: number) => React.ReactNode }> = ({
  from,
  to,
  name,
  children,
}) => {
  const dur = Math.max(1, sec(to) - sec(from));
  return (
    <Sequence from={sec(from)} durationInFrames={dur} name={name} layout="none">
      {children(dur)}
    </Sequence>
  );
};

export const GdiaBroll: React.FC<GdiaBrollProps> = ({ showOverlays, volume }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {/* V1 — original footage + original audio (untouched; plays under every card) */}
      <OffthreadVideo src={staticFile(SOURCE_VIDEO)} volume={volume} />

      {showOverlays && (
        <AbsoluteFill>
          {/* V2 — full-screen typographic cards (reference style) */}
          {CARDS.map((card) => (
            <At key={card.name} from={card.from} to={card.to} name={card.name}>
              {(dur) => <FullCard card={card} dur={dur} />}
            </At>
          ))}

          {/* V3 — lower third */}
          {LOWER_THIRDS.map((l, i) => (
            <At key={i} from={l.from} to={l.to} name="Lower third — speaker">
              {(dur) => <LowerThird name={SPEAKER.name} role={SPEAKER.role} dur={dur} />}
            </At>
          ))}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
