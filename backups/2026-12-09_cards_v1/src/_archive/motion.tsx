import React, { createContext, useContext } from "react";

/**
 * Motion language for a scene.
 *  - "ease": original restrained ease-out
 *  - "pop":  POP & BOUNCE (spring entrances, controlled overshoot, scale-pop)
 * Set per chapter / card in data/timeline.ts (`motion: "pop"`).
 */
export type MotionStyle = "ease" | "pop";

const MotionContext = createContext<MotionStyle>("ease");

export const MotionProvider: React.FC<{ value?: MotionStyle; children: React.ReactNode }> = ({ value, children }) => (
  <MotionContext.Provider value={value ?? "ease"}>{children}</MotionContext.Provider>
);

export const useMotion = () => useContext(MotionContext);
