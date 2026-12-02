export type LayeredCardSceneProps = {
  eyebrow: string;
  title: string;
  footer: string;
  backgroundPath: string;
  primaryCardPath: string;
  secondaryCardPath: string;
  tertiaryCardPath: string;
  iconPaths: string[];
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  cameraIntensity: number;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const layeredCardSceneDefaults: LayeredCardSceneProps = {
  eyebrow: "2.5D LAYERED MOTION",
  title: "让界面，拥有空间",
  footer: "DEPTH / PARALLAX / CAMERA",
  backgroundPath: "assets/motion-2-5d/backgrounds/pastel-geometric-steve-johnson.jpg",
  primaryCardPath: "assets/motion-2-5d/cards/image-title-reveal-090.png",
  secondaryCardPath: "assets/motion-2-5d/cards/text-lines-reveal-090.png",
  tertiaryCardPath: "assets/motion-2-5d/cards/logo-outro-reveal-090.png",
  iconPaths: [
    "assets/motion-2-5d/foreground/sparkles.svg",
    "assets/motion-2-5d/foreground/layers.svg",
    "assets/motion-2-5d/foreground/palette.svg",
  ],
  textColor: "#30251F",
  mutedColor: "#75685F",
  accentColor: "#D95735",
  backgroundColor: "#F6F1E8",
  cameraIntensity: 1,
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
