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
import type {LogoOutroRevealProps} from "./presets";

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

const Backdrop: React.FC<{
  accentColor: string;
  mutedColor: string;
}> = ({accentColor, mutedColor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, ${accentColor} 0%, transparent 48%)`,
          opacity: 0.11,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 8% 96%, ${mutedColor} 0%, transparent 42%)`,
          opacity: 0.07,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          border: `1px solid ${accentColor}`,
          borderRadius: "50%",
          opacity: 0.07,
          rotate: `${interpolate(frame, [0, durationInFrames], [0, 18])}deg`,
          scale: interpolate(frame, [0, durationInFrames], [0.96, 1.04], clamp),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          width: 520,
          height: 520,
          marginLeft: -260,
          marginTop: -260,
          border: `1px dashed ${mutedColor}`,
          borderRadius: "50%",
          opacity: 0.09,
          rotate: `${interpolate(frame, [0, durationInFrames], [0, -24])}deg`,
        }}
      />
    </>
  );
};

const Brand: React.FC<{
  logoPath: string;
  brandName: string;
  tagline: string;
  closingText: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  backgroundColor: string;
}> = ({
  logoPath,
  brandName,
  tagline,
  closingText,
  textColor,
  mutedColor,
  accentColor,
  backgroundColor,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 13, stiffness: 112, mass: 0.78},
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 40,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 152,
          height: 152,
          marginBottom: 38,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -42,
            border: `2px solid ${accentColor}`,
            borderRadius: "50%",
            opacity: interpolate(frame, [0, fps * 1.2], [0.5, 0], clamp),
            scale: interpolate(frame, [0, fps * 1.2], [0.72, 1.35], clamp),
          }}
        />
        <div
          style={{
            width: 152,
            height: 152,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 38,
            backgroundColor: "#F2F7F5",
            boxShadow: "0 22px 70px rgba(114,224,194,0.18)",
            scale: logoSpring,
            rotate: `${interpolate(logoSpring, [0, 1], [-18, 0])}deg`,
          }}
        >
          {logoPath ? (
            <Img
              src={staticFile(logoPath)}
              alt={`${brandName} logo`}
              style={{width: 72, height: 72}}
            />
          ) : (
            <span style={{color: backgroundColor, fontSize: 72, fontWeight: 800}}>
              {brandName.charAt(0)}
            </span>
          )}
        </div>
        <div
          style={{
            position: "absolute",
            top: 2,
            right: 2,
            width: 24,
            height: 24,
            borderRadius: "50%",
            backgroundColor: accentColor,
            border: `5px solid ${backgroundColor}`,
            opacity: interpolate(frame, [fps * 0.4, fps * 0.9], [0, 1], clamp),
            scale: interpolate(frame, [fps * 0.4, fps * 0.9], [0, 1], clamp),
          }}
        />
      </div>

      <div style={{overflow: "hidden"}}>
        <h1
          style={{
            margin: 0,
            color: textColor,
            fontSize: 58,
            fontWeight: 720,
            lineHeight: 1.25,
            letterSpacing: 1.5,
            textAlign: "center",
            opacity: interpolate(frame, [fps * 0.55, fps * 1.2], [0, 1], clamp),
            translate: interpolate(
              frame,
              [fps * 0.55, fps * 1.35],
              ["0px 58px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        >
          {brandName}
        </h1>
      </div>

      <div
        style={{
          marginTop: 26,
          display: "flex",
          alignItems: "center",
          gap: 16,
          opacity: interpolate(frame, [fps * 0.9, fps * 1.6], [0, 1], clamp),
        }}
      >
        <div
          style={{
            width: 82,
            height: 2,
            backgroundColor: mutedColor,
            opacity: 0.5,
            scale: interpolate(frame, [fps * 0.9, fps * 1.6], [0, 1], clamp),
          }}
        />
        <div
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            backgroundColor: accentColor,
          }}
        />
        <div
          style={{
            width: 82,
            height: 2,
            backgroundColor: mutedColor,
            opacity: 0.5,
            scale: interpolate(frame, [fps * 0.9, fps * 1.6], [0, 1], clamp),
          }}
        />
      </div>

      <div
        style={{
          marginTop: 24,
          color: accentColor,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: 4.5,
          textAlign: "center",
          opacity: interpolate(frame, [fps * 1.15, fps * 1.95], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 1.15, fps * 1.95],
            ["0px 18px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        {tagline}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 64,
          color: mutedColor,
          fontSize: 18,
          fontWeight: 430,
          letterSpacing: 2,
          textAlign: "center",
          opacity: interpolate(frame, [fps * 1.9, fps * 2.8], [0, 0.85], clamp),
        }}
      >
        {closingText}
      </div>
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
        <Audio src={staticFile(whooshPath)} volume={0.24} />
      </Sequence>
      <Sequence
        layout="none"
        from={Math.round(fps * 0.5)}
        durationInFrames={fps}
      >
        <Audio src={staticFile(popPath)} volume={0.44} />
      </Sequence>
      <Sequence
        layout="none"
        from={Math.round(fps * 1.45)}
        durationInFrames={fps}
      >
        <Audio src={staticFile(popPath)} volume={0.24} />
      </Sequence>
    </>
  );
};

export const LogoOutroReveal: React.FC<LogoOutroRevealProps> = ({
  logoPath,
  brandName,
  tagline,
  closingText,
  textColor,
  mutedColor,
  accentColor,
  backgroundColor,
  enableSfx,
  whooshPath,
  popPath,
}) => {
  useNotoSansSc();

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        color: textColor,
        fontFamily: "Noto Sans SC, sans-serif",
        overflow: "hidden",
      }}
    >
      <Backdrop accentColor={accentColor} mutedColor={mutedColor} />
      <Brand
        logoPath={logoPath}
        brandName={brandName}
        tagline={tagline}
        closingText={closingText}
        textColor={textColor}
        mutedColor={mutedColor}
        accentColor={accentColor}
        backgroundColor={backgroundColor}
      />
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
