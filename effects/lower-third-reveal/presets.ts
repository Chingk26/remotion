export type LowerThirdRevealProps = {
  name: string;
  role: string;
  initials: string;
  quote: string;
  backgroundPath: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const lowerThirdRevealDefaults: LowerThirdRevealProps = {
  name: "林一帆",
  role: "创意导演 · MOTION DESIGNER",
  initials: "LY",
  quote: "让每一帧，都有存在的理由",
  backgroundPath: "assets/images/stock/workspace-pramod-tiwari.jpg",
  backgroundColor: "#101819",
  cardColor: "#102625",
  textColor: "#F2F7F5",
  mutedColor: "#A5BBB7",
  accentColor: "#72E0C2",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
