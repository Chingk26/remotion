export type ImageTitleRevealProps = {
  title: string;
  subtitle: string;
  eyebrow: string;
  imagePath: string;
  imageAlt: string;
  caption: string;
  titleColor: string;
  subtitleColor: string;
  accentColor: string;
  backgroundColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const imageTitleRevealDefaults: ImageTitleRevealProps = {
  title: "让好创意，\n一眼被看见",
  subtitle: "用图片建立情绪，用标题留下记忆",
  eyebrow: "IMAGE TITLE COVER",
  imagePath: "assets/images/stock/paper-layers-valentin-ivantsov.jpg",
  imageAlt: "橙黄色抽象纸张层叠背景",
  caption: "FORM / COLOR / COMPOSITION",
  titleColor: "#30251F",
  subtitleColor: "#75685F",
  accentColor: "#D95735",
  backgroundColor: "#F6F1E8",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
