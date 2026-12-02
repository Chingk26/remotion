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
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {ImageTitleRevealProps} from "./presets";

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

const Backdrop: React.FC<{accentColor: string}> = ({accentColor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <>
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          left: -230,
          bottom: -270,
          border: `2px solid ${accentColor}`,
          borderRadius: "50%",
          opacity: 0.13,
          scale: interpolate(frame, [0, durationInFrames], [0.94, 1.05], clamp),
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 66,
          left: 100,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: accentColor,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 69,
          left: 122,
          width: 220,
          height: 2,
          backgroundColor: accentColor,
          opacity: 0.35,
        }}
      />
    </>
  );
};

const Copy: React.FC<{
  title: string;
  subtitle: string;
  eyebrow: string;
  titleColor: string;
  subtitleColor: string;
  accentColor: string;
}> = ({title, subtitle, eyebrow, titleColor, subtitleColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        bottom: 150,
        left: 100,
        width: "48%",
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
          fontSize: 18,
          fontWeight: 650,
          letterSpacing: 4,
          opacity: interpolate(frame, [fps * 0.25, fps * 0.8], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 0.25, fps * 0.8],
            ["-24px 0px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        <div style={{width: 48, height: 4, backgroundColor: accentColor}} />
        {eyebrow}
      </div>

      <div style={{marginTop: 34, maxWidth: 820, overflow: "hidden"}}>
        <h1
          style={{
            margin: 0,
            color: titleColor,
            fontSize: 84,
            fontWeight: 760,
            lineHeight: 1.17,
            letterSpacing: -3,
            whiteSpace: "pre-line",
            overflowWrap: "break-word",
            opacity: interpolate(
              frame,
              [fps * 0.35, fps * 0.95],
              [0, 1],
              clamp,
            ),
            translate: interpolate(
              frame,
              [fps * 0.35, fps * 1.15],
              ["-72px 0px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        >
          {title}
        </h1>
      </div>

      <div
        style={{
          width: interpolate(
            frame,
            [fps * 0.85, fps * 1.65],
            [0, 128],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
          height: 5,
          marginTop: 34,
          borderRadius: 999,
          backgroundColor: accentColor,
        }}
      />

      <p
        style={{
          margin: "28px 0 0",
          maxWidth: 620,
          color: subtitleColor,
          fontSize: 28,
          fontWeight: 430,
          lineHeight: 1.6,
          opacity: interpolate(frame, [fps * 0.95, fps * 1.8], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 0.95, fps * 1.8],
            ["0px 28px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        {subtitle}
      </p>
    </div>
  );
};

const ImagePanel: React.FC<{
  imagePath: string;
  imageAlt: string;
  caption: string;
  accentColor: string;
}> = ({imagePath, imageAlt, caption, accentColor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 54,
        right: 54,
        bottom: 54,
        width: "44%",
        borderRadius: 32,
        overflow: "hidden",
        backgroundColor: accentColor,
        filter: "drop-shadow(0 24px 42px rgba(56, 35, 24, 0.18))",
        clipPath: `inset(0 0 0 ${interpolate(
          frame,
          [0, fps * 1.1],
          [100, 0],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}%)`,
      }}
    >
      {imagePath ? (
        <Img
          src={staticFile(imagePath)}
          alt={imageAlt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: interpolate(
              frame,
              [0, durationInFrames],
              [1.14, 1.03],
              clamp,
            ),
            translate: interpolate(
              frame,
              [0, fps * 1.4],
              ["70px 0px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, transparent 52%, rgba(30, 16, 10, 0.62) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 34,
          right: 34,
          bottom: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          color: "#FFFFFF",
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: 2.2,
          opacity: interpolate(frame, [fps * 1.1, fps * 1.8], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 1.1, fps * 1.8],
            ["0px 24px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        <span>{caption}</span>
        <span style={{fontSize: 28, fontWeight: 400, lineHeight: 1}}>↗</span>
      </div>
    </div>
  );
};

const Footer: React.FC<{
  subtitleColor: string;
  accentColor: string;
}> = ({subtitleColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        bottom: 64,
        display: "flex",
        alignItems: "center",
        gap: 14,
        color: subtitleColor,
        fontSize: 16,
        fontWeight: 550,
        letterSpacing: 3,
        opacity: interpolate(frame, [fps * 1.4, fps * 2.1], [0, 0.85], clamp),
      }}
    >
      <span style={{color: accentColor, fontSize: 18}}>03</span>
      <span>IMAGE · TITLE · REVEAL</span>
    </div>
  );
};

const Outro: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          frame,
          [durationInFrames - fps * 0.6, durationInFrames - 1],
          [1, 0],
          clamp,
        ),
        translate: interpolate(
          frame,
          [durationInFrames - fps * 0.6, durationInFrames - 1],
          ["0px 0px", "0px -24px"],
          {...clamp, easing: Easing.in(Easing.cubic)},
        ),
      }}
    >
      {children}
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
        <Audio src={staticFile(whooshPath)} volume={0.28} />
      </Sequence>
      <Sequence
        layout="none"
        from={Math.round(fps * 1.2)}
        durationInFrames={fps}
      >
        <Audio src={staticFile(popPath)} volume={0.42} />
      </Sequence>
    </>
  );
};

export const ImageTitleReveal: React.FC<ImageTitleRevealProps> = ({
  title,
  subtitle,
  eyebrow,
  imagePath,
  imageAlt,
  caption,
  titleColor,
  subtitleColor,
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
        fontFamily: "Noto Sans SC, sans-serif",
        overflow: "hidden",
      }}
    >
      <Backdrop accentColor={accentColor} />
      <Outro>
        <Copy
          title={title}
          subtitle={subtitle}
          eyebrow={eyebrow}
          titleColor={titleColor}
          subtitleColor={subtitleColor}
          accentColor={accentColor}
        />
        <ImagePanel
          imagePath={imagePath}
          imageAlt={imageAlt}
          caption={caption}
          accentColor={accentColor}
        />
        <Footer subtitleColor={subtitleColor} accentColor={accentColor} />
      </Outro>
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
