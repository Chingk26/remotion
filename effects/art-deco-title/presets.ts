export type ArtDecoTitleProps = {
  title: string;
  subtitle: string;
  eyebrow: string;
  backgroundPath: string;
  foilPath: string;
  fanPath: string;
  framePath: string;
  dividerPath: string;
  titleColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const artDecoTitleDefaults: ArtDecoTitleProps = {
  title: "以经典，\n定义奢华",
  subtitle: "几何、光泽与克制的秩序之美",
  eyebrow: "THE ART DECO COLLECTION",
  backgroundPath: "assets/art-deco/backgrounds/black-satin-tamanna-rumee.jpg",
  foilPath: "assets/art-deco/backgrounds/gold-foil-jan-kopriva.jpg",
  fanPath: "assets/art-deco/vectors/deco-fan.svg",
  framePath: "assets/art-deco/vectors/deco-double-frame.svg",
  dividerPath: "assets/art-deco/vectors/deco-divider.svg",
  titleColor: "#F4EBDD",
  mutedColor: "#B9A98F",
  accentColor: "#D9B878",
  backgroundColor: "#0B0B0B",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/magic-sparkle-whoosh.mp3",
};
