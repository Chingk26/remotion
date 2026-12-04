import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";

/**
 * 「描述需求」场景共用的数据与组件：
 * - 需求文字的三段讲解内容与实测坐标
 * - 推镜特写 + 分段聚光 + 底部讲解卡（PromptZoomScene）
 * - 预览合成 PromptZoomDemo 复用同一套数据
 */

export type Rect = {x: number; y: number; w: number; h: number};

export type Segment = {
  id: string;
  from: number;
  to: number;
  rect: Rect;
  title: string;
  lines: string[];
  points: string[];
};

export const ACCENT = "#3157D5";
export const SECONDARY = "#49A98C";
export const TEXT_COLOR = "#17233F";
export const MUTED_COLOR = "#64718B";
export const BG = "#F5F7FC";
export const PROMPT_IMAGE = "assets/iworkmate-ppt-tutorial/app-prompt.jpg";

/** 截图在 BrowserCard 内的实际绘制区域（1920×1080 画布坐标） */
export const IMG_AREA = {left: 540, top: 220, width: 1320, height: 754};

/** 需求文字块范围：按 app-prompt.jpg（1920×1128）实测 x 442..1119 / y 278..692 换算 */
export const BLOCK = {left: 831, top: 401, width: 494, height: 297};

/** 预览合成用的居中特写窗口 */
export const WIN = {left: 367, top: 92, width: 1186, height: 744};

/** 浏览器卡片整块的位置 */
export const CARD_RECT = {left: 540, top: 170, width: 1320, height: 804};

export const LENS_ZOOM = 2.2;

export const CARD_W = 1180;
export const CARD_H = 566;
export const CARD_CX = 960;
export const CARD_CY = 452;

export const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
export const easeInOut = Easing.inOut(Easing.cubic);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const PROMPT_SEGMENTS: Segment[] = [
  {
    id: "01",
    from: 26,
    to: 88,
    rect: {x: 22.8, y: 24.0, w: 35.6, h: 3.0},
    title: "说清「给谁看、要几页」",
    lines: ["做一份《2027 年度部门预算评审汇报》PPT，面向集团管理层，共 10 页。"],
    points: ["汇报对象：集团管理层", "篇幅：10 页", "主题：年度预算评审"],
  },
  {
    id: "02",
    from: 112,
    to: 172,
    rect: {x: 22.8, y: 27.3, w: 35.6, h: 15.4},
    title: "先给大纲，一页一行",
    lines: [
      "1. 封面：2027 年度部门预算评审汇报",
      "2. 2026 年预算执行回顾：执行率 98.6%，节约 120 万元",
      "3. 2027 年预算总盘子：1.28 亿元，同比增长 6.8%",
      "4. 支出结构：人员、采购、研发、运维四类占比",
      "5. 重点投入一：智能制造改造",
    ],
    points: ["编号连续，正好 10 页", "关键数字直接写进需求"],
  },
  {
    id: "03",
    from: 196,
    to: 258,
    rect: {x: 22.8, y: 43.7, w: 35.6, h: 18.4},
    title: "再补重点、风险与排版要求",
    lines: [
      "6. 重点投入二：数据治理与报表自动化",
      "7. 重点投入三：一线技能人才培养",
      "8. 成本控制措施：集中采购、预算刚性、供应商优化",
      "9. 风险与应对：价格波动、项目延期、人才流失",
      "10. 2027 年关键里程碑与下一步计划",
      "要求：按所选模板的统一风格排版，图表优先，少用大段文字。",
    ],
    points: ["重点投入 → 内容有轻重", "风险与里程碑 → 结构完整", "排版要求 → 图表优先"],
  },
];

export const rectToScreen = (r: Rect) => ({
  left: IMG_AREA.left + (r.x / 100) * IMG_AREA.width,
  top: IMG_AREA.top + (r.y / 100) * IMG_AREA.height,
  width: (r.w / 100) * IMG_AREA.width,
  height: (r.h / 100) * IMG_AREA.height,
});

export const centerOf = (r: Rect) => {
  const s = rectToScreen(r);
  return {x: s.left + s.width / 2, y: s.top + s.height / 2};
};

const RECT_KEYS = PROMPT_SEGMENTS.flatMap((seg) => [
  {f: seg.from, rect: seg.rect},
  {f: seg.to, rect: seg.rect},
]);

export const sampleRect = (frame: number): Rect => {
  const keys = RECT_KEYS;
  if (frame <= keys[0].f) {
    return keys[0].rect;
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const t = easeInOut((frame - a.f) / Math.max(1, b.f - a.f));
      return {
        x: lerp(a.rect.x, b.rect.x, t),
        y: lerp(a.rect.y, b.rect.y, t),
        w: lerp(a.rect.w, b.rect.w, t),
        h: lerp(a.rect.h, b.rect.h, t),
      };
    }
  }
  return keys[keys.length - 1].rect;
};

export const segmentOpacity = (frame: number, seg: Segment) =>
  interpolate(frame, [seg.from - 8, seg.from + 6], [0, 1], clamp) *
  interpolate(frame, [seg.to - 6, seg.to + 8], [1, 0], clamp);

export const activeSegment = (frame: number): Segment | undefined =>
  PROMPT_SEGMENTS.find((seg) => frame >= seg.from - 8 && frame <= seg.to + 8);

/** 底部讲解卡 */
export const CaptionCard: React.FC<{
  frame: number;
  accentColor?: string;
  textColor?: string;
  mutedColor?: string;
}> = ({
  frame,
  accentColor = ACCENT,
  textColor = TEXT_COLOR,
  mutedColor = MUTED_COLOR,
}) => {
  const current = activeSegment(frame);
  const bandOpacity =
    interpolate(frame, [20, 34], [0, 1], clamp) *
    interpolate(frame, [262, 282], [1, 0], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: 74,
        right: 74,
        top: 856,
        height: 152,
        borderRadius: 24,
        backgroundColor: "rgba(255,255,255,0.97)",
        border: "1px solid rgba(49,87,213,0.10)",
        boxShadow: "0 20px 48px rgba(46,65,115,0.12)",
        opacity: bandOpacity,
        zIndex: 30,
      }}
    >
      {PROMPT_SEGMENTS.map((seg) => {
        const opacity = segmentOpacity(frame, seg);
        if (opacity <= 0) {
          return null;
        }
        return (
          <div
            key={seg.id}
            style={{
              position: "absolute",
              left: 36,
              right: 36,
              top: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              gap: 26,
              opacity,
              transform: `translateY(${(1 - opacity) * 14}px)`,
            }}
          >
            <div
              style={{
                minWidth: 66,
                height: 42,
                padding: "0 14px",
                borderRadius: 13,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: accentColor,
                color: "#FFFFFF",
                fontSize: 19,
                fontWeight: 750,
                letterSpacing: 0.6,
                boxShadow: `0 10px 24px ${accentColor}33`,
                flexShrink: 0,
              }}
            >
              {seg.id}
            </div>
            <div style={{flex: 1}}>
              <div
                style={{
                  color: textColor,
                  fontSize: 38,
                  fontWeight: 780,
                  letterSpacing: -1.2,
                  lineHeight: 1.2,
                }}
              >
                {seg.title}
              </div>
              <div style={{display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap"}}>
                {seg.points.map((point) => (
                  <div
                    key={point}
                    style={{
                      padding: "7px 13px",
                      borderRadius: 9,
                      backgroundColor: "rgba(49,87,213,0.08)",
                      color: accentColor,
                      fontSize: 17,
                      fontWeight: 600,
                    }}
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{
                color: mutedColor,
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: 2.4,
                flexShrink: 0,
                paddingBottom: 4,
              }}
            >
              {current?.id === seg.id ? "ZOOM IN" : ""}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * 推镜特写：从整张浏览器卡片推近到需求文字块，逐段聚光讲解，最后拉回。
 * `base` 会被渲染两次——一次作为压暗的背景，一次作为特写窗口里的放大内容。
 */
export const PromptZoomScene: React.FC<{
  base: React.ReactElement;
  accentColor?: string;
  textColor?: string;
  mutedColor?: string;
  win?: {left: number; top: number; width: number; height: number};
}> = ({
  base,
  accentColor = ACCENT,
  textColor = TEXT_COLOR,
  mutedColor = MUTED_COLOR,
  win = WIN,
}) => {
  const frame = useCurrentFrame();

  const push =
    interpolate(frame, [14, 50], [0, 1], {...clamp, easing: easeInOut}) *
    interpolate(frame, [252, 288], [1, 0], {...clamp, easing: easeInOut});

  const zoom = win.width / BLOCK.width;
  const rect = {
    left: lerp(CARD_RECT.left, win.left, push),
    top: lerp(CARD_RECT.top, win.top, push),
    width: lerp(CARD_RECT.width, win.width, push),
    height: lerp(CARD_RECT.height, win.height, push),
  };
  const s = lerp(1, zoom, push);
  const cx = lerp(CARD_RECT.left + CARD_RECT.width / 2, BLOCK.left + BLOCK.width / 2, push);
  const cy = lerp(CARD_RECT.top + CARD_RECT.height / 2, BLOCK.top + BLOCK.height / 2, push);
  const tx = rect.width / 2 / s - cx;
  const ty = rect.height / 2 / s - cy;

  const scrim = "rgba(246,249,255,0.72)";

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - 0.55 * push,
          filter: `blur(${10 * push}px)`,
        }}
      >
        {base}
      </div>

      <div
        style={{
          position: "absolute",
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: 28,
          overflow: "hidden",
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
          {base}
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
                    borderLeft: `5px solid ${accentColor}`,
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

      <CaptionCard
        frame={frame}
        accentColor={accentColor}
        textColor={textColor}
        mutedColor={mutedColor}
      />
    </>
  );
};

/**
 * 抽卡放大：全景压暗后，把当前段落「抽」成一张放大白卡，讲完缩回原位。
 * 与 PromptZoomScene 二选一，通过 presets 里的 `promptZoom` 切换。
 */
export const PromptCardScene: React.FC<{
  base: React.ReactElement;
  accentColor?: string;
  textColor?: string;
  mutedColor?: string;
  centerX?: number;
}> = ({
  base,
  accentColor = ACCENT,
  textColor = TEXT_COLOR,
  mutedColor = MUTED_COLOR,
  centerX = CARD_CX,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [16, 44], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(frame, [250, 274], [1, 0], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const p = enter * exit;

  const origin = centerOf(PROMPT_SEGMENTS[0].rect);
  const x = lerp(origin.x, centerX, p);
  const y = lerp(origin.y, CARD_CY, p);
  const scale = lerp(0.34, 1, p);

  return (
    <>
      {base}

      <AbsoluteFill
        style={{
          backgroundColor: `rgba(23,35,63,${0.28 * Math.min(1, p * 1.6)})`,
          backdropFilter: `blur(${3 * Math.min(1, p * 1.6)}px)`,
        }}
      />

      {PROMPT_SEGMENTS.map((seg) => {
        const opacity = segmentOpacity(frame, seg);
        if (opacity <= 0) {
          return null;
        }
        const r = rectToScreen(seg.rect);
        return (
          <div
            key={seg.id}
            style={{
              position: "absolute",
              left: r.left - 10,
              top: r.top - 8,
              width: r.width + 20,
              height: r.height + 16,
              borderRadius: 10,
              border: `2px solid ${accentColor}`,
              backgroundColor: "rgba(49,87,213,0.10)",
              opacity: opacity * 0.9,
              zIndex: 20,
            }}
          />
        );
      })}

      <div
        style={{
          position: "absolute",
          left: x - CARD_W / 2,
          top: y - CARD_H / 2,
          width: CARD_W,
          height: CARD_H,
          opacity: Math.min(1, p * 1.8),
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          borderRadius: 26,
          backgroundColor: "#FFFFFF",
          border: "1px solid rgba(49,87,213,0.14)",
          boxShadow: "0 46px 110px rgba(21,34,66,0.30), 0 10px 26px rgba(21,34,66,0.14)",
          overflow: "hidden",
          zIndex: 40,
        }}
      >
        <div
          style={{
            height: 68,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 36px",
            borderBottom: "1px solid #EDF1F8",
            backgroundColor: "#FBFCFF",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 8}}>
            {["#FF8A7A", "#F5C96A", "#72CDA9"].map((c) => (
              <div key={c} style={{width: 9, height: 9, borderRadius: "50%", backgroundColor: c}} />
            ))}
          </div>
          <div style={{color: mutedColor, fontSize: 15, fontWeight: 600, letterSpacing: 1.4, marginLeft: 6}}>
            需求原文 · 局部放大
          </div>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 14px",
              borderRadius: 9,
              backgroundColor: "rgba(49,87,213,0.08)",
              color: accentColor,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            × 2.3 放大
          </div>
        </div>

        <div style={{position: "relative", height: CARD_H - 68, padding: "28px 36px 32px"}}>
          {PROMPT_SEGMENTS.map((seg) => {
            const opacity = segmentOpacity(frame, seg);
            if (opacity <= 0) {
              return null;
            }
            return (
              <div
                key={seg.id}
                style={{
                  position: "absolute",
                  left: 36,
                  right: 36,
                  top: "50%",
                  opacity,
                  transform: `translateY(-50%) translateY(${(1 - opacity) * 12}px)`,
                }}
              >
                <div style={{display: "flex", alignItems: "center", gap: 12}}>
                  <div
                    style={{
                      minWidth: 48,
                      height: 28,
                      padding: "0 11px",
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: accentColor,
                      color: "#FFFFFF",
                      fontSize: 15,
                      fontWeight: 750,
                    }}
                  >
                    {seg.id}
                  </div>
                  <div style={{color: textColor, fontSize: 33, fontWeight: 780, letterSpacing: -0.8}}>
                    {seg.title}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 20,
                    padding: "20px 24px",
                    borderRadius: 16,
                    backgroundColor: "#F7F9FD",
                    border: "1px solid #E7EDF8",
                    borderLeft: `4px solid ${accentColor}`,
                  }}
                >
                  {seg.lines.map((line) => (
                    <div
                      key={line}
                      style={{
                        color: "#2A3550",
                        fontSize: 26,
                        lineHeight: 1.8,
                        fontWeight: 480,
                        letterSpacing: -0.2,
                      }}
                    >
                      {line}
                    </div>
                  ))}
                </div>

                <div style={{display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap"}}>
                  {seg.points.map((point) => (
                    <div
                      key={point}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "9px 15px",
                        borderRadius: 10,
                        backgroundColor: "rgba(73,169,140,0.10)",
                        color: "#2F7E67",
                        fontSize: 18,
                        fontWeight: 620,
                      }}
                    >
                      <div style={{width: 6, height: 6, borderRadius: "50%", backgroundColor: SECONDARY}} />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
