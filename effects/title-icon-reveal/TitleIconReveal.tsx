import React, {useEffect, useState} from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {TitleIconRevealProps} from "./presets";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const useNotoSansSc = () => {
  const [handle] = useState(() => delayRender("Loading Noto Sans SC"));

  useEffect(() => {
    const font = new FontFace(
      "Noto Sans SC",
      `url('${staticFile("assets/fonts/noto-sans-sc/NotoSansSC-Variable.ttf")}') format('truetype')`,
      {weight: "100 900"},
    );

    font
      .load()
      .then((loadedFont) => {
        document.fonts.add(loadedFont);
        continueRender(handle);
      })
      .catch((error) => {
        console.error("Failed to load Noto Sans SC", error);
        continueRender(handle);
      });
  }, [handle]);
};

const Background: React.FC<{path: string; color: string}> = ({path, color}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: color, overflow: "hidden"}}>
      {path ? (
        <Img
          src={staticFile(path)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: interpolate(frame, [0, durationInFrames], [1, 1.04], clamp),
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.58) 52%, rgba(255,255,255,0.12) 100%)",
        }}
      />
    </AbsoluteFill>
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
        <Audio src={staticFile(whooshPath)} volume={0.32} />
      </Sequence>
      <Sequence layout="none" from={fps} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.55} />
      </Sequence>
    </>
  );
};

export const TitleIconReveal: React.FC<TitleIconRevealProps> = ({
  title,
  subtitle,
  eyebrow,
  iconPath,
  backgroundPath,
  titleColor,
  subtitleColor,
  accentColor,
  backgroundColor,
  enableSfx,
  whooshPath,
  popPath,
}) => {
  useNotoSansSc();
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const iconSpring = spring({
    frame,
    fps,
    config: {damping: 13, stiffness: 115, mass: 0.75},
  });

  const contentOpacity = interpolate(
    frame,
    [durationInFrames - fps / 2, durationInFrames - 1],
    [1, 0],
    clamp,
  );

  return (
    <AbsoluteFill style={{fontFamily: "Noto Sans SC, sans-serif"}}>
      <Background path={backgroundPath} color={backgroundColor} />
      <AbsoluteFill
        style={{
          padding: "92px 112px",
          justifyContent: "center",
          alignItems: "flex-start",
          opacity: contentOpacity,
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 28,
              backgroundColor: "rgba(255,255,255,0.72)",
              border: `2px solid ${accentColor}`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              opacity: interpolate(frame, [0, fps / 3], [0, 1], clamp),
              scale: iconSpring,
              rotate: `${interpolate(iconSpring, [0, 1], [-12, 0])}deg`,
            }}
          >
            {iconPath ? (
              <Img
                src={staticFile(iconPath)}
                style={{width: 58, height: 58, color: accentColor}}
              />
            ) : null}
          </div>

          <div
            style={{
              marginTop: 38,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 5,
              color: accentColor,
              opacity: interpolate(frame, [fps / 4, fps], [0, 1], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              }),
              translate: `0 ${interpolate(frame, [fps / 4, fps], [18, 0], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              })}px`,
            }}
          >
            {eyebrow}
          </div>

          <h1
            style={{
              margin: "26px 0 0",
              maxWidth: 1200,
              fontSize: 92,
              fontWeight: 720,
              lineHeight: 1.16,
              letterSpacing: -2,
              color: titleColor,
              opacity: interpolate(frame, [fps / 3, fps * 1.4], [0, 1], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              }),
              translate: `0 ${interpolate(frame, [fps / 3, fps * 1.4], [54, 0], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              })}px`,
            }}
          >
            {title}
          </h1>

          <div
            style={{
              width: interpolate(frame, [fps, fps * 2], [0, 280], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              }),
              height: 5,
              marginTop: 34,
              borderRadius: 999,
              backgroundColor: accentColor,
            }}
          />

          <p
            style={{
              margin: "28px 0 0",
              maxWidth: 980,
              fontSize: 32,
              fontWeight: 430,
              lineHeight: 1.6,
              color: subtitleColor,
              opacity: interpolate(frame, [fps * 0.9, fps * 1.9], [0, 1], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              }),
              translate: `0 ${interpolate(frame, [fps * 0.9, fps * 1.9], [30, 0], {
                ...clamp,
                easing: Easing.out(Easing.cubic),
              })}px`,
            }}
          >
            {subtitle}
          </p>
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          right: 90,
          bottom: 62,
          fontSize: 18,
          letterSpacing: 2,
          color: subtitleColor,
          opacity: interpolate(frame, [fps * 1.5, fps * 2.2], [0, 0.7], clamp),
        }}
      >
        TITLE · ICON · REVEAL
      </div>

      {enableSfx ? <SoundEffects whooshPath={whooshPath} popPath={popPath} /> : null}
    </AbsoluteFill>
  );
};
