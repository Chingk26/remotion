import React from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {useNotoSerifSc} from "../art-deco-shared/useNotoSerifSc";
import type {ArtDecoTitleProps} from "./presets";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const Background: React.FC<{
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
          opacity: 0.58,
          scale: interpolate(frame, [0, durationInFrames], [1.04, 1.1], clamp),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(11,11,11,0.82) 0%, rgba(11,11,11,0.34) 60%, rgba(11,11,11,0.5) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const Frame: React.FC<{path: string}> = ({path}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <Img
      src={staticFile(path)}
      style={{
        position: "absolute",
        left: "4%",
        top: "6%",
        width: "92%",
        height: "88%",
        objectFit: "fill",
        opacity: interpolate(frame, [0, fps * 1.2], [0.2, 0.65], clamp),
        scale: interpolate(frame, [0, fps * 1.3], [0.975, 1], clamp),
      }}
    />
  );
};

const FoilPanel: React.FC<{
  foilPath: string;
  fanPath: string;
  accentColor: string;
  mutedColor: string;
}> = ({foilPath, fanPath, accentColor, mutedColor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 82,
        right: 88,
        bottom: 82,
        width: "35%",
        padding: 16,
        border: `1px solid ${accentColor}`,
        backgroundColor: "#111111",
        boxShadow: "0 28px 80px rgba(0,0,0,0.36)",
        clipPath: `inset(0 0 0 ${interpolate(
          frame,
          [0, fps * 1.2],
          [100, 0],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}%)`,
      }}
    >
      <Img
        src={staticFile(foilPath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.58,
          scale: interpolate(frame, [0, durationInFrames], [1.12, 1.04], clamp),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,11,11,0.1) 0%, rgba(11,11,11,0.58) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "10%",
          right: "10%",
          top: "16%",
          opacity: interpolate(frame, [fps * 0.6, fps * 1.8], [0.1, 0.7], clamp),
          transform: `rotate(${interpolate(frame, [0, durationInFrames], [-5, 5], clamp)}deg)`,
        }}
      >
        <Img src={staticFile(fanPath)} style={{width: "100%"}} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 30,
          right: 30,
          bottom: 26,
          color: mutedColor,
          fontSize: 13,
          fontWeight: 550,
          letterSpacing: 3,
          textAlign: "center",
          opacity: interpolate(frame, [fps * 1.2, fps * 2.2], [0, 0.9], clamp),
        }}
      >
        GEOMETRY / GOLD / ORDER
      </div>
    </div>
  );
};

const TitleCopy: React.FC<{
  title: string;
  subtitle: string;
  eyebrow: string;
  dividerPath: string;
  titleColor: string;
  mutedColor: string;
  accentColor: string;
}> = ({title, subtitle, eyebrow, dividerPath, titleColor, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 110,
        bottom: 110,
        left: 108,
        width: "55%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          color: accentColor,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: 4,
          opacity: interpolate(frame, [fps * 0.3, fps * 0.9], [0, 1], clamp),
        }}
      >
        <div style={{width: 52, height: 2, backgroundColor: accentColor}} />
        {eyebrow}
      </div>
      <h1
        style={{
          margin: "34px 0 0",
          color: titleColor,
          fontFamily: "Noto Serif SC Variable, serif",
          fontSize: 92,
          fontWeight: 650,
          lineHeight: 1.24,
          letterSpacing: 1,
          whiteSpace: "pre-line",
          opacity: interpolate(frame, [fps * 0.45, fps * 1.2], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 0.45, fps * 1.3],
            ["-64px 0px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        {title}
      </h1>
      <Img
        src={staticFile(dividerPath)}
        style={{
          width: 400,
          height: 80,
          margin: "14px 0 0",
          opacity: interpolate(frame, [fps * 0.9, fps * 1.8], [0, 0.9], clamp),
        }}
      />
      <p
        style={{
          margin: "20px 0 0",
          maxWidth: 640,
          color: mutedColor,
          fontFamily: "Noto Serif SC Variable, serif",
          fontSize: 26,
          fontWeight: 500,
          lineHeight: 1.75,
          letterSpacing: 1,
          opacity: interpolate(frame, [fps, fps * 2], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps, fps * 2],
            ["0px 24px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        {subtitle}
      </p>
      <div
        style={{
          marginTop: 34,
          color: accentColor,
          fontSize: 13,
          fontWeight: 550,
          letterSpacing: 3,
          opacity: interpolate(frame, [fps * 1.4, fps * 2.4], [0, 0.8], clamp),
        }}
      >
        BLACK / GOLD / FORM
      </div>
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
      <Sequence layout="none" from={Math.round(fps)} durationInFrames={2 * fps}>
        <Audio src={staticFile(popPath)} volume={0.34} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 2.4)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.18} />
      </Sequence>
    </>
  );
};

export const ArtDecoTitle: React.FC<ArtDecoTitleProps> = ({
  title,
  subtitle,
  eyebrow,
  backgroundPath,
  foilPath,
  fanPath,
  framePath,
  dividerPath,
  titleColor,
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
      <Background path={backgroundPath} color={backgroundColor} />
      <Frame path={framePath} />
      <FoilPanel
        foilPath={foilPath}
        fanPath={fanPath}
        accentColor={accentColor}
        mutedColor={mutedColor}
      />
      <TitleCopy
        title={title}
        subtitle={subtitle}
        eyebrow={eyebrow}
        dividerPath={dividerPath}
        titleColor={titleColor}
        mutedColor={mutedColor}
        accentColor={accentColor}
      />
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
