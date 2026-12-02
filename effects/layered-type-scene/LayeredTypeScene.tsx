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
import type {LayeredTypeSceneProps} from "./presets";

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
          background: `radial-gradient(circle at 68% 42%, ${accentColor} 0%, transparent 52%)`,
          opacity: 0.1,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${mutedColor} 1px, transparent 1px), linear-gradient(90deg, ${mutedColor} 1px, transparent 1px)`,
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 76%)",
          opacity: 0.04,
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-32px 24px"], clamp),
        }}
      />
    </>
  );
};

const BackgroundWord: React.FC<{
  children: React.ReactNode;
  color: string;
}> = ({children, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 50,
        top: 150,
        width: 1400,
        color,
        fontSize: 250,
        fontWeight: 850,
        lineHeight: 1,
        letterSpacing: -12,
        textAlign: "center",
        opacity: interpolate(frame, [0, fps * 1.2], [0.03, 0.065], clamp),
        transform: `translate3d(${Math.sin((frame / fps) * 0.5) * 12}px, 0px, -220px) rotateY(-8deg)`,
      }}
    >
      {children}
    </div>
  );
};

const TypeLayer: React.FC<{
  text: string;
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  delay: number;
  phase: number;
  intensity: number;
}> = ({text, x, y, z, size, color, delay, phase, intensity}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);
  const floatY = Math.sin((localFrame / fps) * 0.8 + phase) * 8;
  const zNow =
    z * intensity +
    interpolate(localFrame, [0, 48], [190, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        overflow: "hidden",
        color,
        fontSize: size,
        fontWeight: 770,
        lineHeight: 1.16,
        letterSpacing: -5,
        whiteSpace: "nowrap",
        textShadow: "0 24px 50px rgba(0,0,0,0.22)",
        opacity: interpolate(frame, [delay, delay + 12], [0.45, 1], clamp),
        transform: `translate3d(0px, ${floatY}px, ${zNow}px)`,
      }}
    >
      <div
        style={{
          translate: interpolate(
            localFrame,
            [0, 42],
            ["0px 120px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        {text}
      </div>
    </div>
  );
};

const FloatingBadge: React.FC<{
  path: string;
  x: number;
  y: number;
  z: number;
  phase: number;
  accentColor: string;
}> = ({path, x, y, z, phase, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const floatY = Math.sin((frame / fps) * 0.9 + phase) * 11;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 78,
        height: 78,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 22,
        backgroundColor: "rgba(242,247,245,0.92)",
        border: `2px solid ${accentColor}`,
        boxShadow: "0 18px 38px rgba(0,0,0,0.22)",
        transform: `translate3d(0px, ${floatY}px, ${z}px) rotate(${interpolate(
          frame,
          [0, fps * 1.2],
          [-14, 9],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}deg)`,
      }}
    >
      <Img src={staticFile(path)} alt="" style={{width: 39, height: 39}} />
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
    interpolate(frame, [0, 48], [-28 * intensity, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    interpolate(frame, [48, 105, durationInFrames], [0, 3 * intensity, 0], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
  const pitch = interpolate(frame, [0, 48], [12 * intensity, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "48%",
        width: 1500,
        height: 850,
        marginLeft: -750,
        marginTop: -425,
        transformStyle: "preserve-3d",
        transform: `rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${interpolate(
          frame,
          [0, 48],
          [1.14, 1],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 190,
          width: 1120,
          height: 400,
          border: `1px solid ${"#9AB7B1"}`,
          opacity: 0.1,
          transform: "translate3d(30px, 20px, -40px) rotateY(-6deg)",
        }}
      />
      {children}
    </div>
  );
};

const SceneCopy: React.FC<{
  eyebrow: string;
  footer: string;
  mutedColor: string;
  accentColor: string;
}> = ({eyebrow, footer, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 62,
          left: 96,
          display: "flex",
          alignItems: "center",
          gap: 15,
          color: accentColor,
          fontSize: 18,
          fontWeight: 650,
          letterSpacing: 4,
          opacity: interpolate(frame, [fps * 0.7, fps * 1.5], [0, 1], clamp),
        }}
      >
        <div
          style={{width: 11, height: 11, backgroundColor: accentColor, rotate: "45deg"}}
        />
        {eyebrow}
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: mutedColor,
          fontSize: 16,
          fontWeight: 550,
          letterSpacing: 3,
          opacity: interpolate(frame, [fps * 1.2, fps * 2.2], [0, 0.85], clamp),
        }}
      >
        <span style={{color: accentColor}}>02 / TYPE IN SPACE</span>
        <span>{footer}</span>
      </div>
    </>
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
        <Audio src={staticFile(popPath)} volume={0.4} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 1.7)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.22} />
      </Sequence>
    </>
  );
};

export const LayeredTypeScene: React.FC<LayeredTypeSceneProps> = ({
  eyebrow,
  titleLines,
  backgroundWord,
  footer,
  iconPaths,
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
        perspectiveOrigin: "52% 46%",
      }}
    >
      <Backdrop accentColor={accentColor} mutedColor={mutedColor} />
      <World intensity={cameraIntensity}>
        <BackgroundWord color={textColor}>{backgroundWord}</BackgroundWord>
        <TypeLayer
          text={titleLines[0] || ""}
          x={160}
          y={230}
          z={140}
          size={142}
          color={textColor}
          delay={0}
          phase={0}
          intensity={cameraIntensity}
        />
        <TypeLayer
          text={titleLines[1] || ""}
          x={340}
          y={400}
          z={280}
          size={154}
          color={accentColor}
          delay={6}
          phase={1.4}
          intensity={cameraIntensity}
        />
        {iconPaths[0] ? (
          <FloatingBadge
            path={iconPaths[0]}
            x={1220}
            y={180}
            z={360}
            phase={0.4}
            accentColor={accentColor}
          />
        ) : null}
        {iconPaths[1] ? (
          <FloatingBadge
            path={iconPaths[1]}
            x={1100}
            y={580}
            z={310}
            phase={2.2}
            accentColor={accentColor}
          />
        ) : null}
      </World>
      <SceneCopy
        eyebrow={eyebrow}
        footer={footer}
        mutedColor={mutedColor}
        accentColor={accentColor}
      />
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
