import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {useNotoSerifSc} from "../art-deco-shared/useNotoSerifSc";
import type {ObsidianGoldLogoProps} from "./presets";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const GoldBackground: React.FC<{
  path: string;
  color: string;
}> = ({path, color}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: color, overflow: "hidden"}}>
      <Img
        src={staticFile(path)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.62,
          scale: interpolate(frame, [0, durationInFrames], [1.04, 1.1], clamp),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(11,11,11,0.08) 0%, rgba(11,11,11,0.66) 76%)",
        }}
      />
    </AbsoluteFill>
  );
};

const FrameLayer: React.FC<{
  framePath: string;
  sunburstPath: string;
}> = ({framePath, sunburstPath}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  return (
    <>
      <Img
        src={staticFile(framePath)}
        style={{
          position: "absolute",
          left: "6%",
          top: "8%",
          width: "88%",
          height: "84%",
          objectFit: "fill",
          opacity: interpolate(frame, [0, fps * 1.2], [0.2, 0.82], clamp),
          scale: interpolate(frame, [0, fps * 1.4], [0.96, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          }),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "43%",
          width: 570,
          height: 570,
          marginLeft: -285,
          marginTop: -285,
          opacity: interpolate(frame, [0, fps * 1.4], [0.08, 0.3], clamp),
          transform: `rotate(${interpolate(
            frame,
            [0, durationInFrames],
            [-14, 12],
            clamp,
          )}deg) scale(${interpolate(frame, [0, fps * 1.4], [0.88, 1], clamp)})`,
        }}
      >
        <Img src={staticFile(sunburstPath)} style={{width: "100%", height: "100%"}} />
      </div>
    </>
  );
};

const Shimmer: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(115deg, transparent 36%, rgba(217,184,120,0.14) 50%, transparent 64%)",
        translate: interpolate(
          frame,
          [fps * 0.8, fps * 2.4],
          ["-110% 0%", "110% 0%"],
          {...clamp, easing: Easing.inOut(Easing.sin)},
        ),
        pointerEvents: "none",
      }}
    />
  );
};

const LogoLockup: React.FC<{
  logoPath: string;
  brandName: string;
  tagline: string;
  dividerPath: string;
  textColor: string;
  accentColor: string;
}> = ({logoPath, brandName, tagline, dividerPath, textColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 15, stiffness: 90, mass: 0.9},
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 36,
      }}
    >
      <div
        style={{
          width: 148,
          height: 148,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: accentColor,
          border: "3px solid #F0D49A",
          boxShadow: "0 20px 64px rgba(217,184,120,0.18)",
          scale: logoSpring,
          rotate: `${interpolate(logoSpring, [0, 1], [24, 45])}deg`,
        }}
      >
        <Img
          src={staticFile(logoPath)}
          alt={`${brandName} logo`}
          style={{width: 70, height: 70, rotate: "-45deg"}}
        />
      </div>
      <h1
        style={{
          margin: "54px 0 0",
          color: textColor,
          fontFamily: "Noto Serif SC Variable, serif",
          fontSize: 76,
          fontWeight: 650,
          lineHeight: 1.2,
          letterSpacing: 8,
          opacity: interpolate(frame, [fps * 0.7, fps * 1.5], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 0.7, fps * 1.5],
            ["0px 38px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        {brandName}
      </h1>
      <div
        style={{
          marginTop: 22,
          color: accentColor,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: 5,
          opacity: interpolate(frame, [fps, fps * 1.9], [0, 1], clamp),
        }}
      >
        {tagline}
      </div>
      <Img
        src={staticFile(dividerPath)}
        style={{
          width: 430,
          height: 86,
          marginTop: 8,
          opacity: interpolate(frame, [fps * 1.2, fps * 2.1], [0, 0.9], clamp),
        }}
      />
    </AbsoluteFill>
  );
};

const ClosingText: React.FC<{
  children: React.ReactNode;
  color: string;
}> = ({children, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 92,
        color,
        fontFamily: "Noto Serif SC Variable, serif",
        fontSize: 24,
        fontWeight: 500,
        letterSpacing: 4,
        textAlign: "center",
        opacity: interpolate(frame, [fps * 2, fps * 3], [0, 0.9], clamp),
      }}
    >
      {children}
    </div>
  );
};

const SoundEffects: React.FC<{
  whooshPath: string;
  popPath: string;
}> = ({whooshPath, popPath}) => {
  const {fps} = useVideoConfig();

  return (
    <>
      <Sequence layout="none" durationInFrames={2 * fps}>
        <Audio src={staticFile(whooshPath)} volume={0.2} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 0.7)} durationInFrames={2 * fps}>
        <Audio src={staticFile(popPath)} volume={0.38} />
      </Sequence>
    </>
  );
};

export const ObsidianGoldLogo: React.FC<ObsidianGoldLogoProps> = ({
  logoPath,
  brandName,
  tagline,
  closingText,
  backgroundPath,
  framePath,
  sunburstPath,
  dividerPath,
  textColor,
  mutedColor,
  accentColor,
  backgroundColor,
  enableSfx,
  whooshPath,
  popPath,
}) => {
  useNotoSerifSc();

  return (
    <AbsoluteFill style={{backgroundColor, overflow: "hidden"}}>
      <GoldBackground path={backgroundPath} color={backgroundColor} />
      <FrameLayer framePath={framePath} sunburstPath={sunburstPath} />
      <Shimmer />
      <LogoLockup
        logoPath={logoPath}
        brandName={brandName}
        tagline={tagline}
        dividerPath={dividerPath}
        textColor={textColor}
        accentColor={accentColor}
      />
      <ClosingText color={mutedColor}>{closingText}</ClosingText>
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
