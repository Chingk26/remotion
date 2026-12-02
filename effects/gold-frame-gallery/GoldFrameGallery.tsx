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
import type {GoldFrameGalleryProps} from "./presets";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const Background: React.FC<{
  path: string;
  color: string;
  fanPath: string;
}> = ({path, color, fanPath}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: color, overflow: "hidden"}}>
      <Img
        src={staticFile(path)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.52,
          scale: interpolate(frame, [0, durationInFrames], [1.04, 1.11], clamp),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(11,11,11,0.12) 0%, rgba(11,11,11,0.72) 82%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 80,
          width: 820,
          marginLeft: -410,
          opacity: interpolate(frame, [0, fps * 1.5], [0.02, 0.12], clamp),
          transform: `rotate(${interpolate(frame, [0, durationInFrames], [-5, 5], clamp)}deg)`,
        }}
      >
        <Img src={staticFile(fanPath)} style={{width: "100%"}} />
      </div>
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
        opacity: interpolate(frame, [0, fps * 1.4], [0.15, 0.55], clamp),
      }}
    />
  );
};

const GoldCard: React.FC<{
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  rotateY: number;
  phase: number;
  delay: number;
  index: number;
  intensity: number;
  accentColor: string;
  mutedColor: string;
}> = ({
  src,
  x,
  y,
  width,
  height,
  z,
  rotateY,
  phase,
  delay,
  index,
  intensity,
  accentColor,
  mutedColor,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);
  const floatY = Math.sin((localFrame / fps) * 0.7 + phase) * 8;
  const zNow =
    z * intensity +
    interpolate(localFrame, [0, 54], [160, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        display: "flex",
        flexDirection: "column",
        padding: 13,
        border: `2px solid ${accentColor}`,
        backgroundColor: "#111111",
        boxShadow: "0 26px 68px rgba(0,0,0,0.48)",
        opacity: interpolate(frame, [delay, delay + 12], [0.5, 1], clamp),
        transform: `translate3d(0px, ${floatY}px, ${zNow}px) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 5,
          border: `1px solid ${accentColor}`,
          opacity: 0.45,
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
      <Img
        src={staticFile(src)}
        alt=""
        style={{
          width: "100%",
          height: "calc(100% - 40px)",
          objectFit: "cover",
        }}
      />
      <div
        style={{
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 4px",
          color: mutedColor,
          fontFamily: "Noto Serif SC Variable, serif",
          fontSize: 14,
          fontWeight: 550,
          letterSpacing: 2,
        }}
      >
        <span>No. {String(index + 1).padStart(2, "0")}</span>
        <span style={{color: accentColor}}>GOLD</span>
      </div>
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
    interpolate(frame, [0, 54], [-26 * intensity, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    interpolate(frame, [54, 120, durationInFrames], [0, 3 * intensity, 0], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
  const pitch = interpolate(frame, [0, 54], [10 * intensity, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "48%",
        width: 1700,
        height: 900,
        marginLeft: -850,
        marginTop: -450,
        transformStyle: "preserve-3d",
        transform: `translate3d(${interpolate(
          frame,
          [0, 54],
          [-120 * intensity, 0],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}px, 0px, 0px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${interpolate(
          frame,
          [0, 54],
          [1.12, 1],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )})`,
      }}
    >
      {children}
    </div>
  );
};

const SceneCopy: React.FC<{
  eyebrow: string;
  title: string;
  footer: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
}> = ({eyebrow, title, footer, textColor, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 90,
          display: "flex",
          alignItems: "center",
          gap: 15,
          color: accentColor,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: 4,
          opacity: interpolate(frame, [fps * 0.7, fps * 1.5], [0, 1], clamp),
        }}
      >
        <div style={{width: 48, height: 2, backgroundColor: accentColor}} />
        {eyebrow}
      </div>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          bottom: 56,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 48,
          opacity: interpolate(frame, [fps * 1.2, fps * 2.2], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 1.2, fps * 2.2],
            ["0px 22px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        <div
          style={{
            color: textColor,
            fontFamily: "Noto Serif SC Variable, serif",
            fontSize: 50,
            fontWeight: 650,
            letterSpacing: 1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: mutedColor,
            fontFamily: "Noto Serif SC Variable, serif",
            fontSize: 16,
            fontWeight: 550,
            letterSpacing: 3,
            textAlign: "right",
          }}
        >
          {footer}
        </div>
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
        <Audio src={staticFile(whooshPath)} volume={0.2} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 1.4)} durationInFrames={2 * fps}>
        <Audio src={staticFile(popPath)} volume={0.34} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 3.4)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.18} />
      </Sequence>
    </>
  );
};

export const GoldFrameGallery: React.FC<GoldFrameGalleryProps> = ({
  eyebrow,
  title,
  footer,
  backgroundPath,
  imagePaths,
  framePath,
  fanPath,
  textColor,
  mutedColor,
  accentColor,
  backgroundColor,
  cameraIntensity,
  enableSfx,
  whooshPath,
  popPath,
}) => {
  useNotoSerifSc();

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: "hidden",
        perspective: 1500,
        perspectiveOrigin: "52% 46%",
      }}
    >
      <Background path={backgroundPath} color={backgroundColor} fanPath={fanPath} />
      <Frame path={framePath} />
      <World intensity={cameraIntensity}>
        {imagePaths[1] ? (
          <GoldCard
            src={imagePaths[1]}
            x={80}
            y={300}
            width={620}
            height={400}
            z={10}
            rotateY={9}
            phase={1.2}
            delay={5}
            index={1}
            intensity={cameraIntensity}
            accentColor={accentColor}
            mutedColor={mutedColor}
          />
        ) : null}
        {imagePaths[2] ? (
          <GoldCard
            src={imagePaths[2]}
            x={1120}
            y={330}
            width={520}
            height={360}
            z={90}
            rotateY={-8}
            phase={2.1}
            delay={8}
            index={2}
            intensity={cameraIntensity}
            accentColor={accentColor}
            mutedColor={mutedColor}
          />
        ) : null}
        {imagePaths[0] ? (
          <GoldCard
            src={imagePaths[0]}
            x={610}
            y={70}
            width={480}
            height={660}
            z={220}
            rotateY={-4}
            phase={0}
            delay={0}
            index={0}
            intensity={cameraIntensity}
            accentColor={accentColor}
            mutedColor={mutedColor}
          />
        ) : null}
      </World>
      <SceneCopy
        eyebrow={eyebrow}
        title={title}
        footer={footer}
        textColor={textColor}
        mutedColor={mutedColor}
        accentColor={accentColor}
      />
      {enableSfx ? (
        <SoundEffects whooshPath={whooshPath} popPath={popPath} />
      ) : null}
    </AbsoluteFill>
  );
};
