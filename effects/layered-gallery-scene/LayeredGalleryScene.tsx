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
import type {LayeredGallerySceneProps} from "./presets";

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
        <Img
          src={staticFile(path)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.45,
            scale: interpolate(frame, [0, durationInFrames], [1.06, 1.15], clamp),
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.08) 72%)",
        }}
      />
    </AbsoluteFill>
  );
};

const GalleryCard: React.FC<{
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
  const floatY = Math.sin((localFrame / fps) * 0.75 + phase) * 9;
  const zNow =
    z * intensity +
    interpolate(localFrame, [0, 52], [170, 0], {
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
        padding: 10,
        borderRadius: 18,
        backgroundColor: "#FAF7F1",
        border: "1px solid rgba(255,255,255,0.65)",
        boxShadow: "0 28px 58px rgba(48,37,31,0.24)",
        opacity: interpolate(frame, [delay, delay + 10], [0.65, 1], clamp),
        transform: `translate3d(0px, ${floatY}px, ${zNow}px) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <Img
        src={staticFile(src)}
        alt=""
        style={{
          width: "100%",
          height: "calc(100% - 38px)",
          objectFit: "cover",
          borderRadius: 11,
        }}
      />
      <div
        style={{
          height: 38,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 5px",
          color: mutedColor,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 2,
        }}
      >
        <span>FRAME {String(index + 1).padStart(2, "0")}</span>
        <span style={{color: accentColor}}>2.5D</span>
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
    interpolate(frame, [0, 54], [-30 * intensity, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    interpolate(frame, [54, 120, durationInFrames], [0, 4 * intensity, 0], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
  const pitch = interpolate(frame, [0, 54], [10 * intensity, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const cameraX =
    interpolate(frame, [0, 54], [-170 * intensity, 0], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    interpolate(frame, [54, 120, durationInFrames], [0, -60 * intensity, 0], clamp);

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
        transform: `translate3d(${cameraX}px, 0px, 0px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${interpolate(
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
          fontSize: 18,
          fontWeight: 650,
          letterSpacing: 4,
          opacity: interpolate(frame, [fps * 0.7, fps * 1.5], [0, 1], clamp),
        }}
      >
        <div style={{width: 46, height: 4, backgroundColor: accentColor}} />
        {eyebrow}
      </div>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          bottom: 54,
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
            fontSize: 48,
            fontWeight: 730,
            letterSpacing: -1.5,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: mutedColor,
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
        <Audio src={staticFile(whooshPath)} volume={0.24} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 1.5)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.38} />
      </Sequence>
      <Sequence layout="none" from={Math.round(fps * 3.5)} durationInFrames={fps}>
        <Audio src={staticFile(popPath)} volume={0.2} />
      </Sequence>
    </>
  );
};

export const LayeredGalleryScene: React.FC<LayeredGallerySceneProps> = ({
  eyebrow,
  title,
  footer,
  backgroundPath,
  imagePaths,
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
        fontFamily: "Noto Sans SC, sans-serif",
        overflow: "hidden",
        perspective: 1500,
        perspectiveOrigin: "52% 46%",
      }}
    >
      <Background path={backgroundPath} color={backgroundColor} />
      <World intensity={cameraIntensity}>
        {imagePaths[3] ? (
          <GalleryCard
            src={imagePaths[3]}
            x={1180}
            y={80}
            width={500}
            height={330}
            z={-140}
            rotateY={-10}
            phase={2.5}
            delay={10}
            index={3}
            intensity={cameraIntensity}
            accentColor={accentColor}
            mutedColor={mutedColor}
          />
        ) : null}
        {imagePaths[1] ? (
          <GalleryCard
            src={imagePaths[1]}
            x={80}
            y={300}
            width={620}
            height={400}
            z={20}
            rotateY={10}
            phase={1.2}
            delay={5}
            index={1}
            intensity={cameraIntensity}
            accentColor={accentColor}
            mutedColor={mutedColor}
          />
        ) : null}
        {imagePaths[2] ? (
          <GalleryCard
            src={imagePaths[2]}
            x={1120}
            y={420}
            width={520}
            height={340}
            z={100}
            rotateY={-7}
            phase={2}
            delay={8}
            index={2}
            intensity={cameraIntensity}
            accentColor={accentColor}
            mutedColor={mutedColor}
          />
        ) : null}
        {imagePaths[0] ? (
          <GalleryCard
            src={imagePaths[0]}
            x={610}
            y={80}
            width={480}
            height={650}
            z={240}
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
