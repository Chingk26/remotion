import React, {useEffect, useState} from "react";
import {Audio} from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {TextLinesRevealProps} from "./presets";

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

const getLineStart = (index: number, fps: number) =>
  Math.round(fps * (0.35 + index * 0.6));

const Atmosphere: React.FC<{
  count: number;
  textColor: string;
  mutedColor: string;
  accentColor: string;
}> = ({count, textColor, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 82% 18%, ${accentColor} 0%, transparent 52%)`,
          opacity: 0.12,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 8% 92%, ${mutedColor} 0%, transparent 48%)`,
          opacity: 0.08,
        }}
      />
      <AbsoluteFill
        style={{
          width: "110%",
          height: "110%",
          left: "-5%",
          top: "-5%",
          backgroundImage: `linear-gradient(${mutedColor} 1px, transparent 1px), linear-gradient(90deg, ${mutedColor} 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 76%)",
          opacity: 0.045,
          translate: interpolate(
            frame,
            [0, durationInFrames],
            ["0px 0px", "40px 40px"],
            clamp,
          ),
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 42,
          right: 100,
          color: textColor,
          fontSize: 190,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: -10,
          opacity: 0.045,
        }}
      >
        {String(count).padStart(2, "0")}
      </div>
    </>
  );
};

const Header: React.FC<{
  kicker: string;
  accentColor: string;
  mutedColor: string;
}> = ({kicker, accentColor, mutedColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 88,
        left: 112,
        right: 112,
        display: "flex",
        alignItems: "center",
        gap: 18,
        color: mutedColor,
        fontSize: 19,
        fontWeight: 600,
        letterSpacing: 5,
        opacity: interpolate(frame, [0, fps * 0.6], [0, 1], clamp),
        translate: interpolate(
          frame,
          [0, fps * 0.6],
          ["0px 16px", "0px 0px"],
          {...clamp, easing: Easing.out(Easing.cubic)},
        ),
      }}
    >
      <div
        style={{
          width: 12,
          height: 12,
          backgroundColor: accentColor,
          rotate: "45deg",
        }}
      />
      {kicker}
    </div>
  );
};

const LineItem: React.FC<{
  line: string;
  index: number;
  textColor: string;
  mutedColor: string;
  accentColor: string;
}> = ({line, index, textColor, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = getLineStart(index, fps);
  const end = start + Math.round(fps * 0.7);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 30,
        padding: "18px 0 22px",
        borderBottom: `1px solid ${mutedColor}`,
        opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
      }}
    >
      <div
        style={{
          width: 44,
          flexShrink: 0,
          color: index === 1 ? accentColor : mutedColor,
          fontSize: 18,
          fontWeight: 650,
          letterSpacing: 2,
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>
      <div style={{flex: 1, overflow: "hidden", paddingBottom: 8}}>
        <div
          style={{
            color: index === 1 ? accentColor : textColor,
            fontSize: 84,
            fontWeight: index === 1 ? 760 : 620,
            lineHeight: 1.18,
            letterSpacing: -2.5,
            overflowWrap: "break-word",
            opacity: interpolate(frame, [start, start + 6], [0, 1], clamp),
            translate: interpolate(
              frame,
              [start, end],
              ["0px 120px", "0px 0px"],
              {...clamp, easing: Easing.out(Easing.cubic)},
            ),
          }}
        >
          {line}
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC<{
  footer: string;
  count: number;
  accentColor: string;
  mutedColor: string;
}> = ({footer, count, accentColor, mutedColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = interpolate(
    frame,
    [fps * 2, fps * 2.7],
    [0, 0.8],
    clamp,
  );

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 112,
          bottom: 62,
          display: "flex",
          alignItems: "center",
          gap: 12,
          color: mutedColor,
          fontSize: 16,
          letterSpacing: 3,
          opacity,
        }}
      >
        <div style={{width: 36, height: 3, backgroundColor: accentColor}} />
        {String(count).padStart(2, "0")} LINES
      </div>
      <div
        style={{
          position: "absolute",
          right: 112,
          bottom: 62,
          color: mutedColor,
          fontSize: 16,
          letterSpacing: 3,
          opacity,
        }}
      >
        {footer}
      </div>
    </>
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
          ["0px 0px", "0px -28px"],
          {...clamp, easing: Easing.in(Easing.cubic)},
        ),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const SoundEffects: React.FC<{
  count: number;
  whooshPath: string;
  popPath: string;
}> = ({count, whooshPath, popPath}) => {
  const {fps} = useVideoConfig();

  return (
    <>
      <Sequence layout="none" durationInFrames={2 * fps}>
        <Audio src={staticFile(whooshPath)} volume={0.26} />
      </Sequence>
      {Array.from({length: count}, (_, index) => (
        <Sequence
          key={index}
          layout="none"
          from={getLineStart(index, fps) + Math.round(fps * 0.35)}
          durationInFrames={fps}
        >
          <Audio
            src={staticFile(popPath)}
            volume={index === 1 ? 0.48 : 0.34}
          />
        </Sequence>
      ))}
    </>
  );
};

export const TextLinesReveal: React.FC<TextLinesRevealProps> = ({
  kicker,
  lines,
  footer,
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
      <Atmosphere
        count={lines.length}
        textColor={textColor}
        mutedColor={mutedColor}
        accentColor={accentColor}
      />
      <Outro>
        <Header
          kicker={kicker}
          accentColor={accentColor}
          mutedColor={mutedColor}
        />
        <div
          style={{
            position: "absolute",
            top: 210,
            bottom: 180,
            left: 112,
            right: 112,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {lines.map((line, index) => (
            <LineItem
              key={`${index}-${line}`}
              line={line}
              index={index}
              textColor={textColor}
              mutedColor={mutedColor}
              accentColor={accentColor}
            />
          ))}
        </div>
        <Footer
          footer={footer}
          count={lines.length}
          accentColor={accentColor}
          mutedColor={mutedColor}
        />
      </Outro>
      {enableSfx ? (
        <SoundEffects
          count={lines.length}
          whooshPath={whooshPath}
          popPath={popPath}
        />
      ) : null}
    </AbsoluteFill>
  );
};
