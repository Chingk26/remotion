export type LayeredGallerySceneProps = {
  eyebrow: string;
  title: string;
  footer: string;
  backgroundPath: string;
  imagePaths: string[];
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  cameraIntensity: number;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const layeredGallerySceneDefaults: LayeredGallerySceneProps = {
  eyebrow: "2.5D IMAGE WALL",
  title: "让画面，彼此有距离",
  footer: "FORM / LIGHT / SPACE",
  backgroundPath: "assets/motion-2-5d/backgrounds/pastel-pink-gray-steve-johnson.jpg",
  imagePaths: [
    "assets/images/stock/paper-layers-valentin-ivantsov.jpg",
    "assets/images/stock/workspace-pramod-tiwari.jpg",
    "assets/motion-2-5d/backgrounds/futuristic-pastel-steve-johnson.jpg",
    "assets/motion-2-5d/backgrounds/pastel-pink-gray-steve-johnson.jpg",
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
