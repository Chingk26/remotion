export type LayeredTypeSceneProps = {
  eyebrow: string;
  titleLines: string[];
  backgroundWord: string;
  footer: string;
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

export const layeredTypeSceneDefaults: LayeredTypeSceneProps = {
  eyebrow: "2.5D TYPE SPACE",
  titleLines: ["把想法", "变成画面"],
  backgroundWord: "CREATE",
  footer: "TYPE / DEPTH / RHYTHM",
  iconPaths: [
    "assets/motion-2-5d/foreground/sparkles.svg",
    "assets/motion-2-5d/foreground/code.svg",
  ],
  textColor: "#F2F7F5",
  mutedColor: "#9AB7B1",
  accentColor: "#72E0C2",
  backgroundColor: "#102625",
  cameraIntensity: 1,
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
