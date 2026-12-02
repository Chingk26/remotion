export type LayeredLogoSceneProps = {
  logoPath: string;
  brandName: string;
  tagline: string;
  closingText: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  cameraIntensity: number;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const layeredLogoSceneDefaults: LayeredLogoSceneProps = {
  logoPath: "assets/motion-2-5d/foreground/layers.svg",
  brandName: "REMOTION EFFECTS",
  tagline: "DEPTH IN EVERY LAYER",
  closingText: "让品牌，在空间里落定",
  textColor: "#F2F7F5",
  mutedColor: "#9AB7B1",
  accentColor: "#72E0C2",
  backgroundColor: "#102625",
  cameraIntensity: 1,
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
