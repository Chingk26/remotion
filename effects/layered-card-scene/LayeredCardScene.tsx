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
import type {LayeredCardSceneProps} from "./presets";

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
  textColor: string;
}> = ({path, color, textColor}) => {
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
            opacity: 0.9,
            scale: interpolate(frame, [0, durationInFrames], [1.06, 1.14], clamp),
            translate: interpolate(
              frame,
              [0, durationInFrames],
              ["-20px 0px", "20px 0px"],
              clamp,
            ),
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(120deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.04) 70%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${textColor} 1px, transparent 1px), linear-gradient(90deg, ${textColor} 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 78%)",
          opacity: 0.035,
        }}
      />
    </AbsoluteFill>
  );
};

const FloatingCard: React.FC<{
  src: string;
  x: number;
  y: number;
  width: number;
  z: number;
  rotateY: number;
  phase: number;
  delay: number;
  intensity: number;
}> = ({src, x, y, width, z, rotateY, phase, delay, intensity}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);
  const floatY = Math.sin((localFrame / fps) * 0.85 + phase) * 8;
  const driftX = Math.cos((localFrame / fps) * 0.65 + phase) * 5;
  const zNow =
    z * intensity +
    interpolate(localFrame, [0, 54], [160, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
  const angle =
    rotateY +
    interpolate(localFrame, [0, 54], [rotateY * 0.7, 0], {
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
        height: Math.round((width * 9) / 16),
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        border: "1px solid rgba(255,255,255,0.55)",
        boxShadow: "0 30px 60px rgba(48,37,31,0.24)",
        backfaceVisibility: "hidden",
        opacity: interpolate(frame, [delay, delay + 10], [0.6, 1], clamp),
        transform: `translate3d(${driftX}px, ${floatY}px, ${zNow}px) rotateY(${angle}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <Img
        src={staticFile(src)}
        alt=""
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 38%)",
        }}
      />
    </div>
  );
};

const FloatingIcon: React.FC<{
  path: string;
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  delay: number;
  accentColor: string;
}> = ({path, x, y, z, size, phase, delay, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);
  const floatY = Math.sin((localFrame / fps) * 0.95 + phase) * 12;
  const rotate =
    interpolate(localFrame, [0, 48], [-18, 8], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    Math.sin((localFrame / fps) * 0.7 + phase) * 5;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: Math.round(size * 0.26),
        backgroundColor: "rgba(255,255,255,0.88)",
        border: `2px solid ${accentColor}`,
        boxShadow: "0 18px 34px rgba(48,37,31,0.2)",
        opacity: interpolate(frame, [delay, delay + 10], [0.5, 1], clamp),
        transform: `translate3d(0px, ${floatY}px, ${z + interpolate(
          localFrame,
          [0, 48],
          [220, 0],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}px) rotate(${rotate}deg)`,
      }}
    >
      <Img
        src={staticFile(path)}
        alt=""
        style={{width: size * 0.5, height: size * 0.5}}
      />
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
    interpolate(frame, [54, 120, durationInFrames], [0, 2.5 * intensity, 0], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
  const pitch =
    interpolate(frame, [0, 54], [12 * intensity, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    interpolate(frame, [54, 120, durationInFrames], [0, -1.2 * intensity, 0], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
  const scale =
    interpolate(frame, [0, 54], [1.16, 1], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) *
    interpolate(frame, [54, 120, durationInFrames], [1, 1.025, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: 1600,
        height: 900,
        marginLeft: -800,
        marginTop: -450,
        transformStyle: "preserve-3d",
        transform: `translate3d(${interpolate(
          frame,
          [0, 54],
          [120 * intensity, 0],
          {...clamp, easing: Easing.out(Easing.cubic)},
        )}px, 0px, 0px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`,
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
          top: 64,
          left: 100,
          display: "flex",
          alignItems: "center",
          gap: 15,
          color: accentColor,
          fontSize: 18,
          fontWeight: 650,
          letterSpacing: 4,
          opacity: interpolate(frame, [fps * 0.8, fps * 1.6], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 0.8, fps * 1.6],
            ["0px -18px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        <div
          style={{
            width: 11,
            height: 11,
            backgroundColor: accentColor,
            rotate: "45deg",
          }}
        />
        {eyebrow}
      </div>
      <div
        style={{
          position: "absolute",
          left: 100,
          right: 100,
          bottom: 62,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 48,
          opacity: interpolate(frame, [fps * 1.2, fps * 2.2], [0, 1], clamp),
          translate: interpolate(
            frame,
            [fps * 1.2, fps * 2.2],
            ["0px 24px", "0px 0px"],
            {...clamp, easing: Easing.out(Easing.cubic)},
          ),
        }}
      >
        <div
          style={{
            color: textColor,
            fontSize: 50,
            fontWeight: 730,
            lineHeight: 1.2,
            letterSpacing: -1.5,
          }}
        >
          {title}
        </div>
        <div
          style={{
            maxWidth: 420,
            color: mutedColor,
            fontSize: 16,
            fontWeight: 550,
            letterSpacing: 3,
            lineHeight: 1.7,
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
        <Audio src={staticFile(whooshPath)} volume={0.25} />
      </Sequence>
      <Sequence
        layout="none"
        from={Math.round(fps * 1.5)}
        durationInFrames={fps}
      >
        <Audio src={staticFile(popPath)} volume={0.4} />
      </Sequence>
      <Sequence
        layout="none"
        from={Math.round(fps * 3)}
        durationInFrames={fps}
      >
        <Audio src={staticFile(popPath)} volume={0.2} />
      </Sequence>
    </>
  );
};

export const LayeredCardScene: React.FC<LayeredCardSceneProps> = ({
  eyebrow,
  title,
  footer,
  backgroundPath,
  primaryCardPath,
  secondaryCardPath,
  tertiaryCardPath,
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

  const icons = [
    {x: 1240, y: 80, z: 340, size: 86, phase: 0.2, delay: 0},
    {x: 220, y: 100, z: 280, size: 72, phase: 1.4, delay: 5},
    {x: 1430, y: 570, z: 390, size: 68, phase: 2.6, delay: 10},
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily: "Noto Sans SC, sans-serif",
        overflow: "hidden",
        perspective: 1400,
        perspectiveOrigin: "52% 46%",
      }}
    >
      <Background path={backgroundPath} color={backgroundColor} textColor={textColor} />
      <World intensity={cameraIntensity}>
        <FloatingCard
          src={tertiaryCardPath}
          x={1080}
          y={260}
          width={500}
          z={-80}
          rotateY={-10}
          phase={2.2}
          delay={8}
          intensity={cameraIntensity}
        />
        <FloatingCard
          src={secondaryCardPath}
          x={60}
          y={380}
          width={560}
          z={60}
          rotateY={8}
          phase={1.1}
          delay={4}
          intensity={cameraIntensity}
        />
        <FloatingCard
          src={primaryCardPath}
          x={440}
          y={180}
          width={740}
          z={220}
          rotateY={-5}
          phase={0}
          delay={0}
          intensity={cameraIntensity}
        />
        {iconPaths.slice(0, icons.length).map((path, index) => {
          const icon = icons[index];
          return (
            <FloatingIcon
              key={`${index}-${path}`}
              path={path}
              x={icon.x}
              y={icon.y}
              z={icon.z}
              size={icon.size}
              phase={icon.phase}
              delay={icon.delay}
              accentColor={accentColor}
            />
          );
        })}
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
