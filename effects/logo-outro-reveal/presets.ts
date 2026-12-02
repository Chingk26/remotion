export type LogoOutroRevealProps = {
  logoPath: string;
  brandName: string;
  tagline: string;
  closingText: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
  enableSfx: boolean;
  whooshPath: string;
  popPath: string;
};

export const logoOutroRevealDefaults: LogoOutroRevealProps = {
  logoPath: "assets/icons/lucide/layers.svg",
  brandName: "REMOTION EFFECTS",
  tagline: "CREATE ONCE · REUSE ALWAYS",
  closingText: "让每一个创意，都能反复生长",
  textColor: "#F2F7F5",
  mutedColor: "#9AB7B1",
  accentColor: "#72E0C2",
  backgroundColor: "#102625",
  enableSfx: true,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",
};
