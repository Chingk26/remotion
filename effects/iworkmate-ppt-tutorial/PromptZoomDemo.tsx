import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  Brand,
  BrowserCard,
  SceneProgress,
  TutorialBackground,
  useNotoSansSc,
} from "./IworkmatePptTutorial";
import {
  ACCENT,
  BG,
  BLOCK,
  CARD_RECT,
  CaptionCard,
  IMG_AREA,
  LENS_ZOOM,
  PROMPT_IMAGE,
  PROMPT_SEGMENTS,
  PromptCardScene,
  SECONDARY,
  TEXT_COLOR,
  WIN,
  clamp,
  easeInOut,
  lerp,
  rectToScreen,
  sampleRect,
  segmentOpacity,
} from "./promptZoom";

/**
 * 「描述需求」场景里大段需求文字的分段放大讲解动效。
 *
 * 三种方案（通过 variant 切换）：
 * - camera：镜头推近文字区域，底部字幕条讲解，段落之间平移，最后拉回全景
 * - card  ：全景压暗，把段落从原文位置「抽出」成一张放大卡片，讲完缩回原位
 * - lens  ：全景保留，圆角放大镜跟随段落，镜内 2.2× 放大，镜外压暗模糊
 */

export type ZoomVariant = "camera" | "card" | "lens";

const BASE_ZOOM = WIN.width / BLOCK.width;

const BaseScreen: React.FC = () => (
  <BrowserCard
    src={PROMPT_IMAGE}
    settled
    accentColor={ACCENT}
    cameraIntensity={1}
    showPointer={false}
  />
);

const CameraVariant: React.FC<{frame: number}> = ({frame}) => {
  // 从整张浏览器卡片推近到需求文字块，再拉回
  const push =
    interpolate(frame, [14, 50], [0, 1], {...clamp, easing: easeInOut}) *
    interpolate(frame, [252, 288], [1, 0], {...clamp, easing: easeInOut});

  const win = {
    left: lerp(CARD_RECT.left, WIN.left, push),
    top: lerp(CARD_RECT.top, WIN.top, push),
    width: lerp(CARD_RECT.width, WIN.width, push),
    height: lerp(CARD_RECT.height, WIN.height, push),
  };
  const s = lerp(1, BASE_ZOOM, push);
  const cx = lerp(CARD_RECT.left + CARD_RECT.width / 2, BLOCK.left + BLOCK.width / 2, push);
  const cy = lerp(CARD_RECT.top + CARD_RECT.height / 2, BLOCK.top + BLOCK.height / 2, push);
  const tx = win.width / 2 / s - cx;
  const ty = win.height / 2 / s - cy;

  const baseOpacity = 1 - 0.55 * push;

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: baseOpacity,
          filter: `blur(${10 * push}px)`,
        }}
      >
        <BaseScreen />
      </div>

      <div
        style={{
          position: "absolute",
          left: win.left,
          top: win.top,
          width: win.width,
          height: win.height,
          borderRadius: 28,
          overflow: "hidden",
          opacity: 1,
          border: `1px solid rgba(71,91,143,${0.16 * push})`,
          boxShadow: `0 42px 100px rgba(46,65,115,${0.24 * push}), 0 8px 24px rgba(46,65,115,${0.1 * push})`,
          backgroundColor: "#FFFFFF",
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: "0 0",
            transform: `scale(${s}) translate(${tx}px, ${ty}px)`,
          }}
        >
          <BaseScreen />
          {PROMPT_SEGMENTS.map((seg) => {
            const opacity = segmentOpacity(frame, seg);
            if (opacity <= 0) {
              return null;
            }
            const r = rectToScreen(seg.rect);
            const box = {
              left: r.left - 14,
              top: r.top - 10,
              width: r.width + 28,
              height: r.height + 20,
            };
            const scrim = "rgba(246,249,255,0.72)";
            return (
              <React.Fragment key={seg.id}>
                <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: box.top, backgroundColor: scrim, opacity, zIndex: 5}} />
                <div style={{position: "absolute", left: 0, top: box.top + box.height, width: 1920, height: 1080, backgroundColor: scrim, opacity, zIndex: 5}} />
                <div style={{position: "absolute", left: 0, top: box.top, width: box.left, height: box.height, backgroundColor: scrim, opacity, zIndex: 5}} />
                <div style={{position: "absolute", left: box.left + box.width, top: box.top, width: 1920, height: box.height, backgroundColor: scrim, opacity, zIndex: 5}} />
                <div
                  style={{
                    position: "absolute",
                    left: box.left,
                    top: box.top,
                    width: box.width,
                    height: box.height,
                    borderRadius: 10,
                    borderLeft: `5px solid ${ACCENT}`,
                    boxShadow: `inset 0 0 0 1.5px rgba(49,87,213,0.22)`,
                    opacity,
                    zIndex: 6,
                  }}
                />
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div style={{position: "absolute", left: 64, top: 38, opacity: 1}}>
        <Brand productName="iWorkMate" accentColor={ACCENT} textColor={TEXT_COLOR} />
      </div>
      <div style={{position: "absolute", right: 64, top: 58, opacity: 1}}>
        <SceneProgress active={4} accentColor={ACCENT} />
      </div>

      <CaptionCard frame={frame} />
    </>
  );
};

const LensVariant: React.FC<{frame: number}> = ({frame}) => {
  const rect = rectToScreen(sampleRect(frame));
  const visible =
    interpolate(frame, [18, 34], [0, 1], clamp) *
    interpolate(frame, [258, 276], [1, 0], clamp);

  const lensW = Math.min(rect.width * LENS_ZOOM + 70, 1180);
  const lensH = Math.max(rect.height * LENS_ZOOM + 80, 190);
  const rawLeft = rect.left + rect.width / 2 - lensW / 2;
  const rawTop = rect.top + rect.height / 2 - lensH / 2;
  const lensLeft = Math.min(Math.max(rawLeft, 48), 1872 - lensW);
  const lensTop = Math.min(Math.max(rawTop, 120), 844 - lensH);

  const imgW = IMG_AREA.width * LENS_ZOOM;
  const imgH = IMG_AREA.height * LENS_ZOOM;
  const imgLeft = lensW / 2 - (lensLeft + lensW / 2 - IMG_AREA.left) * LENS_ZOOM;
  const imgTop = lensH / 2 - (lensTop + lensH / 2 - IMG_AREA.top) * LENS_ZOOM;

  return (
    <>
      <BaseScreen />

      <AbsoluteFill
        style={{
          backgroundColor: `rgba(20,30,56,${0.46 * visible})`,
          backdropFilter: `blur(${4 * visible}px)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: lensLeft,
          top: lensTop,
          width: lensW,
          height: lensH,
          borderRadius: 20,
          overflow: "hidden",
          opacity: visible,
          border: `3px solid ${ACCENT}`,
          boxShadow: `0 0 0 8px rgba(49,87,213,0.16), 0 40px 90px rgba(12,22,46,0.48)`,
          backgroundColor: "#FFFFFF",
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile(PROMPT_IMAGE)}
          style={{
            position: "absolute",
            left: imgLeft,
            top: imgTop,
            width: imgW,
            height: imgH,
            objectFit: "fill",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 14,
            bottom: 12,
            padding: "6px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(23,35,63,0.80)",
            color: "#FFFFFF",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 0.4,
          }}
        >
          × {LENS_ZOOM}
        </div>
      </div>

      <div style={{position: "absolute", left: 64, top: 38, opacity: 1 - visible * 0.6}}>
        <Brand productName="iWorkMate" accentColor={ACCENT} textColor={TEXT_COLOR} />
      </div>
      <div style={{position: "absolute", right: 64, top: 58, opacity: 1 - visible * 0.6}}>
        <SceneProgress active={4} accentColor={ACCENT} />
      </div>

      <CaptionCard frame={frame} />
    </>
  );
};

export const PromptZoomDemo: React.FC<{variant: ZoomVariant}> = ({variant}) => {
  useNotoSansSc();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        color: TEXT_COLOR,
        fontFamily: "Noto Sans SC, Microsoft YaHei, sans-serif",
        overflow: "hidden",
      }}
    >
      <TutorialBackground backgroundColor={BG} accentColor={ACCENT} secondaryColor={SECONDARY} />
      {variant === "camera" ? <CameraVariant frame={frame} /> : null}
      {variant === "card" ? <PromptCardScene base={<BaseScreen />} /> : null}
      {variant === "lens" ? <LensVariant frame={frame} /> : null}
    </AbsoluteFill>
  );
};
