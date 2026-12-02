export type ObsidianGoldLogoProps = {
  logoPath: string;
  brandName: string;
  tagline: string;
  closingText: string;
  backgroundPath: string;
  framePath: string;
  sunburstPath: string;
  dividerPath: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const obsidianGoldLogoDefaults: ObsidianGoldLogoProps = {
  logoPath: "assets/motion-2-5d/foreground/layers.svg",
  brandName: "OBSIDIAN",
  tagline: "ART DECO COLLECTION",
  closingText: "以经典，映现当代",
  backgroundPath: "assets/art-deco/backgrounds/black-marble-tirachard-kumtanom.jpg",
  framePath: "assets/art-deco/vectors/deco-double-frame.svg",
  sunburstPath: "assets/art-deco/vectors/deco-sunburst.svg",
  dividerPath: "assets/art-deco/vectors/deco-divider.svg",
  textColor: "#F4EBDD",
  mutedColor: "#B9A98F",
  accentColor: "#D9B878",
  backgroundColor: "#0B0B0B",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/magic-sparkle-whoosh.mp3",
};
