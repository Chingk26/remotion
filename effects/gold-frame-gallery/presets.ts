export type GoldFrameGalleryProps = {
  eyebrow: string;
  title: string;
  footer: string;
  backgroundPath: string;
  imagePaths: string[];
  framePath: string;
  fanPath: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  cameraIntensity: number;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const goldFrameGalleryDefaults: GoldFrameGalleryProps = {
  eyebrow: "THE GOLDEN GALLERY",
  title: "以光影，珍藏片刻",
  footer: "BLACK / GOLD / MEMORY",
  backgroundPath: "assets/art-deco/backgrounds/black-marble-tirachard-kumtanom.jpg",
  imagePaths: [
    "assets/images/stock/paper-layers-valentin-ivantsov.jpg",
    "assets/images/stock/workspace-pramod-tiwari.jpg",
    "assets/motion-2-5d/backgrounds/futuristic-pastel-steve-johnson.jpg",
  ],
  framePath: "assets/art-deco/vectors/deco-double-frame.svg",
  fanPath: "assets/art-deco/vectors/deco-fan.svg",
  textColor: "#F4EBDD",
  mutedColor: "#B9A98F",
  accentColor: "#D9B878",
  backgroundColor: "#0B0B0B",
  cameraIntensity: 1,
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/magic-sparkle-whoosh.mp3",
};
