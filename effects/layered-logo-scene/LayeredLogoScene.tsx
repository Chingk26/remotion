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
import type {LayeredLogoSceneProps} from "./presets";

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
          opacity: 0.12,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${mutedColor} 1px, transparent 1px), linear-gradient(90deg, ${mutedColor} 1px, transparent 1px)`,
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 74%)",
          opacity: 0.045,
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "32px 24px"], clamp),
        }}
      />
    </>
  );
};

const LogoPlaque: React.FC<{
  logoPath: string;
  brandName: string;
  accentColor: string;
  backgroundColor: string;
}> = ({logoPath, brandName, accentColor, backgroundColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logoSpring = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 105, mass: 0.82},
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 400,
          top: 140,
          width: 200,
          height: 200,
          borderRadius: 48,
          border: `2px solid ${accentColor}`,
          opacity: 0.2,
          transform: "translate3d(-86px, 56px, -140px) rotateY(-14deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 400,
          top: 140,
          width: 200,
          height: 200,
          borderRadius: 48,
          border: `2px solid ${accentColor}`,
          opacity: 0.3,
          transform: "translate3d(76px, -42px, -60px) rotateY(12deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 314,
          top: 54,
          width: 372,
          height: 372,
          borderRadius: "50%",
          border: `1px solid ${accentColor}`,
          opacity: interpolate(frame, [0, fps * 1.4], [0.45, 0.08], clamp),
          transform: `translate3d(0px, 0px, ${interpolate(
            frame,
            [0, fps * 1.4],
            [90, -80],
            clamp,
          )}px) scale(${interpolate(frame, [0, fps * 1.4], [0.72, 1.2], clamp)})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 400,
          top: 140,
          width: 200,
          height: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 48,
          backgroundColor: "#F2F7F5",
          border: `5px solid ${backgroundColor}`,
          boxShadow: "0 28px 80px rgba(114,224,194,0.2)",
          transform: `translate3d(0px, 0px, ${200 + interpolate(
            frame,
            [0, fps * 1.2],
            [170, 0],
            {...clamp, easing: Easing.out(Easing.cubic)},
          )}px) rotateY(${interpolate(logoSpring, [0, 1], [-22, 0])}deg) scale(${logoSpring})`,
        }}
      >
        {logoPath ? (
          <Img
            src={staticFile(logoPath)}
            alt={`${brandName} logo`}
            style={{width: 92, height: 92}}
          />
        ) : (
          <span style={{color: backgroundColor, fontSize: 88, fontWeight: 800}}>
            {brandName.charAt(0)}
          </span>
        )}
      </div>
    </>
  );
};

const BrandCopy: React.FC<{
  brandName: string;
  tagline: string;
  textColor: string;
  accentColor: string;
}> = ({brandName, tagline, textColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 450,
        textAlign: "center",
        transform: "translateZ(120px)",
      }}
    >
      <div style={{overflow: "hidden"}}>
        <h1
          style={{
            margin: 0,
            color: textColor,
            fontSize: 58,
            fontWeight: 730,
            lineHeight: 1.25,
            letterSpacing: 1.5,
            opacity: interpolate(frame, [fps * 0.55, fps * 1.2], [0, 1], clamp),
            translate: interpolate(
              frame,
              [fps * 0.55, fps * 1.35],
              ["0px 54px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        >
          {brandName}
        </h1>
      </div>
      <div
        style={{
          marginTop: 22,
          color: accentColor,
          fontSize: 17,
          fontWeight: 620,
          letterSpacing: 4.5,
          opacity: interpolate(frame, [fps * 1.1, fps * 1.9], [0, 1], clamp),
        }}
      >
        {tagline}
      </div>
    </div>
  );
};

const FloatingBadge: React.FC<{
  iconPath: string;
  x: number;
  y: number;
  z: number;
  phase: number;
  accentColor: string;
}> = ({iconPath, x, y, z, phase, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const floatY = Math.sin((frame / fps) * 0.85 + phase) * 12;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 76,
        height: 76,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 22,
        backgroundColor: "rgba(242,247,245,0.92)",
        border: `2px solid ${accentColor}`,
        boxShadow: "0 18px 36px rgba(0,0,0,0.22)",
        transform: `translate3d(0px, ${floatY}px, ${z}px) rotate(${interpolate(
          frame,
          [0, fps * 1.2],
          [-16, 8],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}deg)`,
      }}
    >
      <Img src={staticFile(iconPath)} alt="" style={{width: 38, height: 38}} />
    </div>
  );
};

const World: React.FC<{
  children: React.ReactNode;
  intensity: number;
}> = ({children, intensity}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const yaw =
    interpolate(frame, [0, 48], [32 * intensity, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    interpolate(frame, [48, 105, durationInFrames], [0, 3 * intensity, 0], clamp);
  const pitch = interpolate(frame, [0, 48], [14 * intensity, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "46%",
        width: 1000,
        height: 700,
        marginLeft: -500,
        marginTop: -350,
        transformStyle: "preserve-3d",
        transform: `rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${interpolate(
          frame,
          [0, 48],
          [1.14, 1],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )})`,
      }}
    >
      {children}
    </div>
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
        bottom: 60,
        color,
        fontSize: 18,
        letterSpacing: 2,
        textAlign: "center",
        opacity: interpolate(frame, [fps * 1.9, fps * 2.8], [0, 0.85], clamp),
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
        <Audio src={staticFile(whooshPath)} volume={0.24} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 0.5)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.42} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 1.45)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.22} />
      </Sequence>
    </>
  );
};

export const LayeredLogoScene: React.FC<LayeredLogoSceneProps> = ({
  logoPath,
  brandName,
  tagline,
  closingText,
  textColor,
  mutedColor,
  accentColor,
  backgroundColor,
  cameraIntensity,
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
        perspective: 1400,
        perspectiveOrigin: "50% 44%",
      }}
    >
      <Backdrop accentColor={accentColor} mutedColor={mutedColor} />
      <World intensity={cameraIntensity}>
        <LogoPlaque
          logoPath={logoPath}
          brandName={brandName}
          accentColor={accentColor}
          backgroundColor={backgroundColor}
        />
        <BrandCopy
          brandName={brandName}
          tagline={tagline}
          textColor={textColor}
          accentColor={accentColor}
        />
        <FloatingBadge
          iconPath="assets/motion-2-5d/foreground/sparkles.svg"
          x={80}
          y={120}
          z={310}
          phase={0.4}
          accentColor={accentColor}
        />
        <FloatingBadge
          iconPath="assets/motion-2-5d/foreground/palette.svg"
          x={850}
          y={330}
          z={360}
          phase={2.1}
          accentColor={accentColor}
        />
      </World>
      <ClosingText color={mutedColor}>{closingText}</ClosingText>
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
