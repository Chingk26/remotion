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
import type {LowerThirdRevealProps} from "./presets";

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

const Background: React.FC<{
  path: string;
  color: string;
}> = ({path, color}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: color, overflow: "hidden"}}>
      {path ? (
        <>
          <Img
            src={staticFile(path)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              scale: interpolate(frame, [0, durationInFrames], [1, 1.05], clamp),
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg, rgba(5,14,15,0.78) 0%, rgba(5,14,15,0.34) 58%, rgba(5,14,15,0.42) 100%)",
            }}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const Quote: React.FC<{
  quote: string;
  textColor: string;
  accentColor: string;
}> = ({quote, textColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        bottom: 326,
        display: "flex",
        alignItems: "center",
        gap: 18,
        maxWidth: 980,
        color: textColor,
        fontSize: 31,
        fontWeight: 520,
        lineHeight: 1.5,
        textShadow: "0 2px 20px rgba(0,0,0,0.35)",
        opacity: interpolate(frame, [fps * 0.45, fps * 1.25], [0, 1], clamp),
        translate: interpolate(
          frame,
          [fps * 0.45, fps * 1.25],
          ["0px 24px", "0px 0px"],
          {...clamp, easing: Easing.out(Easing.cubic)},
        ),
      }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          flexShrink: 0,
          backgroundColor: accentColor,
          rotate: "45deg",
        }}
      />
      {quote}
    </div>
  );
};

const Card: React.FC<{
  name: string;
  role: string;
  initials: string;
  cardColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
}> = ({name, role, initials, cardColor, textColor, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const monogramSpring = spring({
    frame: frame - fps * 0.25,
    fps,
    config: {damping: 13, stiffness: 125, mass: 0.72},
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        bottom: 110,
        width: 840,
        height: 176,
        display: "flex",
        alignItems: "center",
        borderRadius: 24,
        overflow: "hidden",
        backgroundColor: cardColor,
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 24px 70px rgba(0,0,0,0.28)",
        clipPath: `inset(0 ${interpolate(
          frame,
          [0, fps * 0.8],
          [100, 0],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}% 0 0)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 7,
          backgroundColor: accentColor,
          transformOrigin: "center top",
          scale: `1 ${interpolate(frame, [0, fps * 0.55], [0, 1], clamp)}`,
        }}
      />
      <div
        style={{
          width: 104,
          height: 104,
          margin: "0 30px 0 38px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: accentColor,
          color: cardColor,
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: 1,
          scale: monogramSpring,
          rotate: `${interpolate(monogramSpring, [0, 1], [-16, 0])}deg`,
        }}
      >
        {initials}
      </div>
      <div style={{flex: 1, overflow: "hidden", paddingRight: 30}}>
        <div
          style={{
            color: textColor,
            fontSize: 42,
            fontWeight: 720,
            lineHeight: 1.2,
            letterSpacing: 1,
            opacity: interpolate(frame, [fps * 0.35, fps * 0.8], [0, 1], clamp),
            translate: interpolate(
              frame,
              [fps * 0.35, fps * 0.95],
              ["0px 48px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        >
          {name}
        </div>
        <div
          style={{
            marginTop: 13,
            color: mutedColor,
            fontSize: 18,
            fontWeight: 520,
            letterSpacing: 2.2,
            whiteSpace: "nowrap",
            opacity: interpolate(frame, [fps * 0.65, fps * 1.25], [0, 1], clamp),
            translate: interpolate(
              frame,
              [fps * 0.65, fps * 1.25],
              ["0px 20px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        >
          {role}
        </div>
      </div>
      <div
        style={{
          width: 44,
          height: 44,
          marginRight: 32,
          borderRadius: "50%",
          border: `2px solid ${accentColor}`,
          opacity: interpolate(frame, [fps * 0.9, fps * 1.5], [0, 0.65], clamp),
        }}
      />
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
          [durationInFrames - fps * 0.5, durationInFrames - 1],
          [1, 0],
          clamp,
        ),
        translate: interpolate(
          frame,
          [durationInFrames - fps * 0.5, durationInFrames - 1],
          ["0px 0px", "0px 30px"],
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
        <Audio src={staticFile(whooshPath)} volume={0.25} />
      </Sequence>
      <Sequence
        layout="none"
        from={Math.round(fps * 0.55)}
        durationInFrames={fps}
      >
        <Audio src={staticFile(popPath)} volume={0.4} />
      </Sequence>
    </>
  );
};

export const LowerThirdReveal: React.FC<LowerThirdRevealProps> = ({
  name,
  role,
  initials,
  quote,
  backgroundPath,
  backgroundColor,
  cardColor,
  textColor,
  mutedColor,
  accentColor,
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
      <Background path={backgroundPath} color={backgroundColor} />
      <Outro>
        <Quote quote={quote} textColor={textColor} accentColor={accentColor} />
        <Card
          name={name}
          role={role}
          initials={initials}
          cardColor={cardColor}
          textColor={textColor}
          mutedColor={mutedColor}
          accentColor={accentColor}
        />
      </Outro>
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
