export type TextLinesRevealProps = {
  kicker: string;
  lines: string[];
  footer: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const textLinesRevealDefaults: TextLinesRevealProps = {
  kicker: "REMOTION EFFECTS LIBRARY",
  lines: ["把灵感，写成画面", "让重点，逐行出现", "将创意，沉淀为模板"],
  footer: "TEXT · LINES · REVEAL",
  textColor: "#F2F7F5",
  mutedColor: "#9AB7B1",
  accentColor: "#72E0C2",
  backgroundColor: "#102625",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
