export type TitleIconRevealProps = {
  title: string;
  subtitle: string;
  eyebrow: string;
  iconPath: string;
  backgroundPath: string;
  titleColor: string;
  subtitleColor: string;
  accentColor: string;
  backgroundColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const titleIconRevealDefaults: TitleIconRevealProps = {
  title: "让创意，持续生长",
  subtitle: "把代码、素材和动效，沉淀成可复用的创作能力",
  eyebrow: "REMOTION EFFECTS LIBRARY",
  iconPath: "assets/icons/lucide/sparkles.svg",
  backgroundPath: "assets/images/stock/gradient-light-codioful.jpg",
  titleColor: "#17324D",
  subtitleColor: "#486581",
  accentColor: "#176B63",
  backgroundColor: "#F4FAF8",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
