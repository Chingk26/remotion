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
import type {
  IworkmatePptTutorialProps,
  IworkmateTutorialStep,
  AnnotationSpec,
} from "./presets";
import {PromptCardScene, PromptZoomScene} from "./promptZoom";
import {SubtitleLayer, VoiceoverLayer} from "./voiceover";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

type CursorMove = {
  x: number;
  y: number;
  start: number;
  end: number;
  click: number;
};

type ScreenState = {
  src: string;
  from: number;
};

const SCENES = [
  {from: 0, duration: 120},
  {from: 120, duration: 180},
  {from: 300, duration: 180},
  {from: 480, duration: 210},
  {from: 690, duration: 360},
  {from: 1050, duration: 300},
  {from: 1350, duration: 180},
  {from: 1530, duration: 450},
  {from: 1980, duration: 300},
];

export const useNotoSansSc = () => {
  const [handle] = useState(() => delayRender("Loading tutorial font"));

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

const SparkIcon: React.FC<{size?: number; color?: string}> = ({
  size = 28,
  color = "#3157D5",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M16 2C17.4 10.1 21.9 14.6 30 16C21.9 17.4 17.4 21.9 16 30C14.6 21.9 10.1 17.4 2 16C10.1 14.6 14.6 10.1 16 2Z"
      fill={color}
    />
    <path d="M25 3L26.2 6.8L30 8L26.2 9.2L25 13L23.8 9.2L20 8L23.8 6.8L25 3Z" fill="#69BFA7" />
  </svg>
);

const CheckIcon: React.FC<{size?: number; color?: string}> = ({
  size = 24,
  color = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 12.5L9.2 17L19 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PointerIcon: React.FC<{color: string}> = ({color}) => (
  <svg width="42" height="50" viewBox="0 0 42 50" fill="none">
    <path
      d="M6 4L34 29L22 30L17 43L6 4Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const Brand: React.FC<{
  productName: string;
  accentColor: string;
  textColor: string;
  /** 封面用：在 iWorkMate logo 左侧并排上海电气 logo */
  partner?: boolean;
}> = ({productName, textColor, partner = false}) => (
  <div style={{display: "flex", alignItems: "center", gap: 20}}>
    {partner ? (
      <>
        <Img
          src={staticFile("assets/logos/shanghai-electric.png")}
          alt="上海电气"
          style={{height: 46, width: "auto", display: "block"}}
        />
        <div style={{width: 1, height: 42, backgroundColor: "rgba(75,96,150,0.18)"}} />
      </>
    ) : null}
    <div style={{display: "flex", alignItems: "center", gap: 15}}>
      <Img
        src={staticFile("assets/logos/iworkmate.png")}
        alt={productName}
        style={{height: 31, width: "auto", display: "block"}}
      />
      <div style={{width: 1, height: 26, backgroundColor: "rgba(75,96,150,0.16)"}} />
      <div style={{color: textColor, fontSize: 11, fontWeight: 650, letterSpacing: 2.6, opacity: 0.55}}>
        PPT WORKFLOW
      </div>
    </div>
  </div>
);
export const TutorialBackground: React.FC<{
  backgroundColor: string;
  accentColor: string;
  secondaryColor: string;
}> = ({backgroundColor, accentColor, secondaryColor}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{backgroundColor, overflow: "hidden"}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 82% 12%, rgba(116,155,255,0.20), transparent 34%), radial-gradient(circle at 4% 88%, rgba(105,191,167,0.16), transparent 32%), linear-gradient(135deg, #FBFCFF 0%, #F5F7FC 52%, #EEF3FF 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(rgba(60,83,140,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(60,83,140,0.055) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(115deg, black, transparent 60%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 470,
          height: 470,
          right: -180,
          top: 190,
          borderRadius: "50%",
          border: `2px solid ${accentColor}18`,
          transform: `translateY(${Math.sin(frame / 90) * 16}px) rotate(${frame * 0.025}deg)`,
        }}
      >
        <div style={{position: "absolute", inset: 54, borderRadius: "50%", border: `1px solid ${secondaryColor}30`}} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 40,
          bottom: 90,
          width: 170,
          height: 170,
          borderRadius: 46,
          border: `1px solid ${secondaryColor}35`,
          transform: `rotate(${18 + frame * 0.018}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const SceneProgress: React.FC<{
  active: number;
  accentColor: string;
}> = ({active, accentColor}) => (
  <div style={{display: "flex", alignItems: "center", gap: 16}}>
    <span style={{fontSize: 13, color: "#72809D", fontWeight: 650, letterSpacing: 1.5}}>
      {String(active + 1).padStart(2, "0")} / 09
    </span>
    <div style={{display: "flex", gap: 6}}>
      {SCENES.map((scene, index) => (
        <div
          key={scene.from}
          style={{
            width: index === active ? 32 : 18,
            height: 5,
            borderRadius: 5,
            backgroundColor: index <= active ? accentColor : "#D9E0EF",
            opacity: index < active ? 0.42 : 1,
          }}
        />
      ))}
    </div>
  </div>
);

const SceneShell: React.FC<{
  children: React.ReactNode;
  index: number;
  duration: number;
  productName: string;
  accentColor: string;
  textColor: string;
  fade?: boolean;
  partner?: boolean;
}> = ({children, index, duration, productName, accentColor, textColor, fade = true, partner = false}) => {
  const frame = useCurrentFrame();
  const opacity = fade
    ? interpolate(
        frame,
        [0, 10, Math.max(11, duration - 10), duration - 1],
        [0, 1, 1, 0.12],
        clamp,
      )
    : 1;

  return (
    <AbsoluteFill style={{opacity, perspective: 1800, perspectiveOrigin: "58% 45%"}}>
      <div style={{position: "absolute", left: 64, top: 38}}>
        <Brand productName={productName} accentColor={accentColor} textColor={textColor} partner={partner} />
      </div>
      <div style={{position: "absolute", right: 64, top: 58}}>
        <SceneProgress active={index} accentColor={accentColor} />
      </div>
      {children}
    </AbsoluteFill>
  );
};

const SceneCopy: React.FC<{
  step: IworkmateTutorialStep;
  index: number;
  accentColor: string;
  textColor: string;
  mutedColor: string;
  children?: React.ReactNode;
}> = ({step, index, accentColor, textColor, mutedColor, children}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [8, 34], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 190,
        width: 410,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 28}px)`,
      }}
    >
      <div style={{display: "flex", alignItems: "center", gap: 12, marginBottom: 24}}>
        <div
          style={{
            minWidth: 48,
            height: 30,
            padding: "0 12px",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            backgroundColor: accentColor,
            fontSize: 13,
            fontWeight: 750,
            letterSpacing: 1.2,
          }}
        >
          {String(index).padStart(2, "0")}
        </div>
        <div style={{color: accentColor, fontSize: 14, fontWeight: 700, letterSpacing: 2}}>{step.eyebrow}</div>
      </div>
      <div
        style={{
          color: textColor,
          fontSize: 52,
          lineHeight: 1.2,
          fontWeight: 760,
          letterSpacing: -2,
          whiteSpace: "pre-line",
        }}
      >
        {step.title}
      </div>
      <div style={{width: 52, height: 4, borderRadius: 4, backgroundColor: accentColor, margin: "28px 0 24px"}} />
      <div style={{color: mutedColor, fontSize: 23, lineHeight: 1.72, fontWeight: 450}}>{step.description}</div>
      {children}
    </div>
  );
};

const Callout: React.FC<{spec: AnnotationSpec; accentColor: string}> = ({spec, accentColor}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [spec.from, spec.from + 12], [0, 1], clamp);
  const exit = spec.to === undefined ? 1 : interpolate(frame, [spec.to - 10, spec.to], [1, 0], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: `${spec.x}%`,
        top: `${spec.y}%`,
        width: `${spec.width}%`,
        height: `${spec.height}%`,
        border: `2.5px solid ${accentColor}`,
        borderRadius: 10,
        backgroundColor: `${accentColor}0D`,
        boxShadow: `0 0 0 4px ${accentColor}12`,
        opacity: enter * exit,
        pointerEvents: "none",
      }}
    >
      {spec.label ? (
        <div
          style={{
            position: "absolute",
            left: spec.labelAlign === "right" ? "auto" : -2,
            right: spec.labelAlign === "right" ? -2 : "auto",
            top: -38,
            padding: "8px 14px",
            borderRadius: 10,
            color: "#FFFFFF",
            backgroundColor: accentColor,
            fontSize: 16,
            lineHeight: 1,
            fontWeight: 700,
            whiteSpace: "nowrap",
            boxShadow: `0 8px 20px ${accentColor}33`,
          }}
        >
          {spec.label}
        </div>
      ) : null}
    </div>
  );
};

const Cursor: React.FC<{
  moves: CursorMove[];
  accentColor: string;
}> = ({moves, accentColor}) => {
  const frame = useCurrentFrame();
  const first = moves[0];
  const last = moves[moves.length - 1];
  let x = 91;
  let y = 86;

  moves.forEach((move, index) => {
    if (frame < move.start) {
      return;
    }

    const previous = index === 0 ? {x: 91, y: 86} : moves[index - 1];
    x = interpolate(frame, [move.start, move.end], [previous.x, move.x], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    y = interpolate(frame, [move.start, move.end], [previous.y, move.y], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
  });

  const opacity = interpolate(
    frame,
    [first.start - 8, first.start, last.click + 24, last.click + 34],
    [0, 1, 1, 0],
    clamp,
  );
  const clickScale = moves.reduce(
    (scale, move) =>
      scale * interpolate(frame, [move.click - 3, move.click, move.click + 6], [1, 0.8, 1], clamp),
    1,
  );

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: 46,
        height: 54,
        opacity,
        transform: `scale(${clickScale})`,
        transformOrigin: "6px 4px",
        filter: "drop-shadow(0 6px 8px rgba(31,45,85,0.25))",
        pointerEvents: "none",
        zIndex: 8,
      }}
    >
      {moves.map((move) => {
        const ringOpacity = interpolate(frame, [move.click, move.click + 3, move.click + 20], [0, 0.65, 0], clamp);
        const ringScale = interpolate(frame, [move.click, move.click + 20], [0.35, 1.8], clamp);
        return (
          <div
            key={move.click}
            style={{
              position: "absolute",
              left: -18,
              top: -18,
              width: 58,
              height: 58,
              borderRadius: "50%",
              border: `3px solid ${accentColor}`,
              opacity: ringOpacity,
              transform: `scale(${ringScale})`,
            }}
          />
        );
      })}
      <PointerIcon color={accentColor} />
    </div>
  );
};

const ProductOverlay: React.FC<{
  kind: "template" | "prompt" | "generating";
  from: number;
  accentColor: string;
}> = ({kind, from, accentColor}) => {
  const frame = useCurrentFrame();
  const open = interpolate(frame, [from, from + 8], [0, 1], clamp);

  if (kind === "template") {
    const templates = [
      {name: "自动", colors: ["#F3F4F6", "#E5E7EB"]},
      {name: "上海电气新版汇报模板", colors: ["#D7EAE2", "#B9D8EE"]},
      {name: "通用", colors: ["#E5E9FF", "#C9D4FF"]},
      {name: "商务咨询", colors: ["#17202B", "#273444"]},
      {name: "学术", colors: ["#F2F1EB", "#E4E1D5"]},
      {name: "投资分析", colors: ["#E2F3F1", "#C8E3EF"]},
      {name: "红色政务", colors: ["#C94438", "#E2725F"]},
      {name: "个人介绍", colors: ["#FCE8E3", "#F5D4D1"]},
    ];

    return (
      <div
        style={{
          position: "absolute",
          left: "23.1%",
          top: "39.1%",
          width: "47.4%",
          padding: 16,
          borderRadius: 14,
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E6EC",
          boxShadow: "0 18px 42px rgba(31,41,55,0.16)",
          opacity: open,
          transform: `translateY(${(1 - open) * 6}px)`,
          zIndex: 3,
        }}
      >
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 13}}>
          <span style={{color: "#30343B", fontSize: 17, fontWeight: 650}}>选择模板</span>
          <span style={{color: "#9298A3", fontSize: 12}}>8 个模板</span>
        </div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12}}>
          {templates.map((template, index) => (
            <div key={template.name}>
              <div
                style={{
                  position: "relative",
                  height: 64,
                  borderRadius: 7,
                  background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]})`,
                  border: index === 1 ? `2px solid ${accentColor}` : "1px solid #E5E7EB",
                  boxShadow: index === 1 ? `0 0 0 3px ${accentColor}14` : "none",
                }}
              >
                <div style={{position: "absolute", left: 10, top: 11, width: "52%", height: 5, borderRadius: 4, backgroundColor: index === 3 ? "#D7E66A" : "rgba(70,85,110,0.20)"}} />
                <div style={{position: "absolute", left: 10, top: 24, width: "72%", height: 4, borderRadius: 4, backgroundColor: index === 3 ? "rgba(255,255,255,0.24)" : "rgba(70,85,110,0.12)"}} />
                {index === 1 ? (
                  <div style={{position: "absolute", right: 6, top: 6, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: accentColor}}>
                    <CheckIcon size={12} />
                  </div>
                ) : null}
              </div>
              <div style={{marginTop: 7, color: index === 1 ? accentColor : "#565D68", fontSize: 11, lineHeight: 1.35, fontWeight: index === 1 ? 650 : 500}}>
                {template.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "prompt") {
    const lines = [
      "做一份《2027 年度部门预算评审汇报》PPT，面向集团管理层，共 10 页。",
      "1. 封面：2027 年度部门预算评审汇报",
      "2. 2026 年预算执行回顾：执行率 98.6%，节约 120 万元",
      "3. 2027 年预算总盘子：1.28 亿元，同比增长 6.8%",
      "4. 支出结构：人员、采购、研发、运维四类占比",
      "5. 重点投入：智能制造改造、数据治理与报表自动化",
      "6. 成本控制措施：集中采购、预算刚性、供应商优化",
      "7. 风险与应对：价格波动、项目延期、人才流失",
      "8. 关键里程碑与下一步计划",
      "要求：按所选模板统一风格排版，图表优先，少用大段文字。",
    ];

    return (
      <div
        style={{
          position: "absolute",
          left: "21.85%",
          top: "17.3%",
          width: "49%",
          height: "56.4%",
          padding: "16px 18px 14px",
          borderRadius: 18,
          backgroundColor: "#FFFFFF",
          border: "1px solid #E4E7EC",
          boxShadow: "0 8px 24px rgba(31,41,55,0.06)",
          color: "#4B515C",
          zIndex: 3,
        }}
      >
        <div style={{display: "inline-flex", alignItems: "center", gap: 7, padding: "5px 9px", borderRadius: 6, backgroundColor: "#F5F6F8", color: "#59606C", fontSize: 12, fontWeight: 600}}>
          <span style={{color: "#9B6B43"}}>▰</span> 演示文稿制作 <span style={{color: "#A3A8B0", marginLeft: 5}}>×</span>
        </div>
        <div style={{marginTop: 12, height: 286, overflow: "hidden", fontSize: 12.5, lineHeight: 1.72, fontWeight: 450}}>
          {lines.map((line, index) => {
            const visible = interpolate(frame, [22 + index * 13, 28 + index * 13], [0, 1], clamp);
            return <div key={line} style={{opacity: visible}}>{line}</div>;
          })}
        </div>
        <div style={{position: "absolute", left: 18, right: 18, bottom: 14, display: "flex", alignItems: "center", gap: 9, color: "#737984", fontSize: 11.5}}>
          <span style={{padding: "6px 8px", border: "1px solid #E5E7EB", borderRadius: 6}}>页数&nbsp; 10 页⌄</span>
          <span style={{padding: "6px 8px", border: "1px solid #E5E7EB", borderRadius: 6}}>模板&nbsp; 上海电气新版汇报模板⌄</span>
          <div style={{marginLeft: "auto", width: 34, height: 34, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#292D33", color: "#FFFFFF", fontSize: 20}}>➤</div>
        </div>
      </div>
    );
  }

  const labels = ["理解需求", "拆分 10 页大纲", "配置图表与数据", "逐页生成内容", "检查版式与页数"];
  const active = Math.min(labels.length - 1, Math.max(0, Math.floor((frame - 36) / 43)));

  return (
    <div
      style={{
        position: "absolute",
        left: "21.85%",
        top: "17.3%",
        width: "49%",
        minHeight: "48%",
        padding: 20,
        borderRadius: 18,
        backgroundColor: "#FFFFFF",
        border: "1px solid #E4E7EC",
        boxShadow: "0 8px 24px rgba(31,41,55,0.06)",
        opacity: open,
        zIndex: 3,
      }}
    >
      <div style={{padding: "13px 15px", borderRadius: 10, backgroundColor: "#F5F6F8", color: "#4B515C", fontSize: 14, lineHeight: 1.55}}>
        做一份《2027 年度部门预算评审汇报》PPT，面向集团管理层，共 10 页。
      </div>
      <div style={{display: "flex", alignItems: "center", gap: 9, margin: "20px 0 15px", color: "#30343B", fontSize: 16, fontWeight: 650}}>
        <SparkIcon size={22} color={accentColor} /> iWorkMate 正在生成演示文稿
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: 8}}>
        {labels.map((label, index) => {
          const done = index < active;
          const current = index === active;
          return (
            <div key={label} style={{display: "flex", alignItems: "center", gap: 11, height: 38, padding: "0 11px", borderRadius: 8, backgroundColor: current ? "#F3F6FF" : "transparent", color: done || current ? accentColor : "#9298A3", fontSize: 13.5, fontWeight: current ? 650 : 500}}>
              <div style={{width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: done ? accentColor : current ? `${accentColor}18` : "#EEF0F3", border: current ? `1.5px solid ${accentColor}` : "none"}}>
                {done ? <CheckIcon size={12} /> : <div style={{width: 5, height: 5, borderRadius: "50%", backgroundColor: current ? accentColor : "#B3B8C0"}} />}
              </div>
              {label}
              {current ? <span style={{marginLeft: "auto", fontSize: 11, color: "#8A96BC"}}>进行中</span> : null}
              {done ? <span style={{marginLeft: "auto", fontSize: 11, color: "#8A96BC"}}>完成</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const BrowserCard: React.FC<{
  src: string;
  secondarySrc?: string;
  states?: ScreenState[];
  swapAt?: number;
  cursorMoves?: CursorMove[];
  overlay?: "template" | "prompt" | "generating";
  overlayFrom?: number;
  settled?: boolean;
  accentColor: string;
  cameraIntensity: number;
  annotation?: AnnotationSpec;
  annotations?: AnnotationSpec[];
  status?: string;
  statusFrom?: number;
  showPointer: boolean;
}> = ({
  src,
  secondarySrc,
  states = [],
  swapAt = 70,
  cursorMoves,
  overlay,
  overlayFrom = 0,
  settled = false,
  accentColor,
  cameraIntensity,
  annotation,
  annotations = [],
  status,
  statusFrom = 70,
  showPointer,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = settled ? 1 : spring({frame, fps, config: {damping: 200}});
  const floatY = settled ? 0 : Math.sin((frame / fps) * 0.8) * 4 * cameraIntensity;
  const secondOpacity = secondarySrc
    ? interpolate(frame, [swapAt, swapAt + 16], [0, 1], clamp)
    : 0;
  const statusOpacity = interpolate(frame, [statusFrom, statusFrom + 14], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: 540,
        top: 170,
        width: 1320,
        transformStyle: "preserve-3d",
        transform: settled
          ? "none"
          : `translate3d(${(1 - enter) * 90}px, ${(1 - enter) * 60 + floatY}px, ${(1 - enter) * -140}px) rotateY(${-5 * cameraIntensity - (1 - enter) * 7}deg) rotateX(${1.5 * cameraIntensity}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          height: 804,
          borderRadius: 26,
          backgroundColor: "#DDE5F5",
          transform: "translate3d(22px, 24px, -70px)",
          opacity: 0.72,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          height: 804,
          borderRadius: 26,
          backgroundColor: "#E9EDF7",
          transform: "translate3d(10px, 12px, -35px)",
        }}
      />
      <div
        style={{
          position: "relative",
          width: 1320,
          height: 804,
          borderRadius: 25,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border: "1px solid rgba(71,91,143,0.16)",
          boxShadow: "0 38px 90px rgba(46,65,115,0.20), 0 8px 22px rgba(46,65,115,0.09)",
        }}
      >
        <div
          style={{
            height: 50,
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            gap: 8,
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #EDF0F6",
          }}
        >
          {["#FF8A7A", "#F5C96A", "#72CDA9"].map((color) => (
            <div key={color} style={{width: 10, height: 10, borderRadius: "50%", backgroundColor: color}} />
          ))}
          <div style={{marginLeft: 14, color: "#65718A", fontSize: 14, fontWeight: 600}}>iWorkMate · 演示文稿制作</div>
          <div style={{marginLeft: "auto", color: "#9AA5B9", fontSize: 12, letterSpacing: 1.2}}>REAL WORKFLOW</div>
        </div>
        <div style={{position: "relative", width: 1320, height: 754, overflow: "hidden"}}>
          <Img
            src={staticFile(src)}
            alt="iWorkMate 真实操作界面"
            style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "fill"}}
          />
          {secondarySrc ? (
            <Img
              src={staticFile(secondarySrc)}
              alt="操作后的 iWorkMate 界面"
              style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "fill", opacity: secondOpacity}}
            />
          ) : null}
          {states.map((state) => (
            <Img
              key={state.src}
              src={staticFile(state.src)}
              alt="点击后的 iWorkMate 界面状态"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "fill",
                opacity: interpolate(frame, [state.from, state.from + 5], [0, 1], clamp),
              }}
            />
          ))}
          {overlay ? <ProductOverlay kind={overlay} from={overlayFrom} accentColor={accentColor} /> : null}
          {annotation ? <Callout spec={annotation} accentColor={accentColor} /> : null}
          {annotations.map((spec) => (
            <Callout key={spec.label} spec={spec} accentColor={accentColor} />
          ))}
          {showPointer ? (
            <Cursor
              moves={cursorMoves ?? (annotation ? [{
                x: annotation.cursorX,
                y: annotation.cursorY,
                start: annotation.cursorStart,
                end: annotation.cursorEnd,
                click: annotation.cursorClick,
              }] : [])}
              accentColor={accentColor}
            />
          ) : null}
        </div>
      </div>
      {status ? (
        <div
          style={{
            position: "absolute",
            right: 28,
            top: -72,
            display: "flex",
            alignItems: "center",
            gap: 10,
            maxWidth: 620,
            padding: "14px 20px",
            borderRadius: 15,
            color: accentColor,
            backgroundColor: "#FFFFFF",
            border: `1px solid ${accentColor}25`,
            boxShadow: "0 16px 36px rgba(49,72,130,0.16)",
            fontSize: 17,
            fontWeight: 650,
            opacity: statusOpacity,
            transform: `translateY(${(1 - statusOpacity) * 14}px)`,
          }}
        >
          <div style={{width: 25, height: 25, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: accentColor, flexShrink: 0}}>
            <CheckIcon size={17} />
          </div>
          {status}
        </div>
      ) : null}
    </div>
  );
};



const TipPills: React.FC<{items: string[]; accentColor: string; delay?: number}> = ({
  items,
  accentColor,
  delay = 45,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 18], [0, 1], clamp);

  return (
    <div style={{display: "flex", flexWrap: "wrap", gap: 10, marginTop: 30, opacity, transform: `translateY(${(1 - opacity) * 12}px)`}}>
      {items.map((item) => (
        <div
          key={item}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            backgroundColor: "#FFFFFF",
            border: `1px solid ${accentColor}22`,
            color: accentColor,
            fontSize: 16,
            fontWeight: 620,
            boxShadow: "0 8px 20px rgba(52,72,130,0.06)",
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
};

const GenerationSteps: React.FC<{accentColor: string; mutedColor: string}> = ({accentColor, mutedColor}) => {
  const frame = useCurrentFrame();
  const labels = ["理解需求", "拆分大纲", "配置图表", "逐页生成", "检查内容"];
  const active = Math.min(4, Math.max(0, Math.floor((frame - 45) / 43)));

  return (
    <div style={{marginTop: 26, display: "flex", flexDirection: "column", gap: 9}}>
      {labels.map((label, index) => {
        const revealed = frame >= 45 + index * 43;
        const current = index === active;
        return (
          <div
            key={label}
            style={{
              height: 45,
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "0 14px",
              borderRadius: 11,
              color: revealed ? accentColor : mutedColor,
              backgroundColor: current ? "#FFFFFF" : "transparent",
              border: current ? `1px solid ${accentColor}20` : "1px solid transparent",
              boxShadow: current ? "0 8px 20px rgba(52,72,130,0.07)" : "none",
              fontSize: 17,
              fontWeight: current ? 680 : 520,
              opacity: revealed ? 1 : 0.45,
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: revealed ? accentColor : "#DDE3EF",
                flexShrink: 0,
              }}
            >
              {revealed ? <CheckIcon size={14} /> : <div style={{width: 5, height: 5, borderRadius: "50%", backgroundColor: "#FFFFFF"}} />}
            </div>
            {label}
          </div>
        );
      })}
    </div>
  );
};

const IntroCard: React.FC<{
  src: string;
  left: number;
  top: number;
  width: number;
  ratio: number;
  rotateY: number;
  rotateZ: number;
  z: number;
  delay: number;
  accentColor: string;
  cameraIntensity: number;
}> = ({src, left, top, width, ratio, rotateY, rotateZ, z, delay, accentColor, cameraIntensity}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);
  const enter = spring({frame: localFrame, fps, config: {damping: 180}});
  const opacity = interpolate(frame, [delay, delay + 10], [0, 1], clamp);
  const floatY = Math.sin(localFrame / 35 + delay) * 7 * cameraIntensity;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height: width * ratio,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        border: `1px solid ${accentColor}18`,
        boxShadow: "0 32px 70px rgba(48,66,112,0.20)",
        opacity,
        transform: `translate3d(0, ${(1 - enter) * 80 + floatY}px, ${z * cameraIntensity}px) rotateY(${rotateY * cameraIntensity}deg) rotateZ(${rotateZ}deg)`,
      }}
    >
      <Img src={staticFile(src)} alt="PPT 教学画面" style={{width: "100%", height: "100%", objectFit: "cover"}} />
      <AbsoluteFill style={{background: "linear-gradient(135deg, rgba(255,255,255,0.16), transparent 40%)"}} />
    </div>
  );
};

const CoverScene: React.FC<{
  props: IworkmatePptTutorialProps;
}> = ({props}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [5, 36], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const chipsOpacity = interpolate(frame, [48, 70], [0, 1], clamp);

  return (
    <>
      <div style={{position: "absolute", left: 82, top: 236, width: 770, opacity: enter, transform: `translateY(${(1 - enter) * 34}px)`}}>
        <div style={{display: "flex", alignItems: "center", gap: 10, color: props.accentColor, fontSize: 16, fontWeight: 700, letterSpacing: 3}}>
          <SparkIcon size={22} color={props.accentColor} />
          PPT 制作 · 完整教学
        </div>
        <div style={{marginTop: 28, color: props.textColor, fontSize: 76, lineHeight: 1.18, fontWeight: 780, letterSpacing: -3.5, whiteSpace: "pre-line"}}>
          {props.videoTitle}
        </div>
        <div style={{marginTop: 30, width: 680, color: props.mutedColor, fontSize: 24, lineHeight: 1.7, whiteSpace: "pre-line"}}>{props.videoSubtitle}</div>
      </div>
      <IntroCard src={props.images.data} left={1260} top={170} width={510} ratio={698 / 1170} rotateY={-12} rotateZ={4} z={-80} delay={16} accentColor={props.accentColor} cameraIntensity={props.cameraIntensity} />
      <IntroCard src={props.images.home} left={1100} top={600} width={680} ratio={880 / 1540} rotateY={-8} rotateZ={-3} z={10} delay={28} accentColor={props.accentColor} cameraIntensity={props.cameraIntensity} />
      <IntroCard src={props.images.cover} left={880} top={330} width={790} ratio={698 / 1170} rotateY={-7} rotateZ={-1.5} z={130} delay={8} accentColor={props.accentColor} cameraIntensity={props.cameraIntensity} />
      <div style={{position: "absolute", left: 82, bottom: 116, display: "flex", gap: 12, opacity: chipsOpacity}}>
        {["选择工具", "页数与模板", "描述需求", "生成与检查"].map((item, index) => (
          <div key={item} style={{display: "flex", alignItems: "center", gap: 9, padding: "12px 17px", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.86)", border: "1px solid rgba(75,96,150,0.12)", color: props.textColor, fontSize: 16, fontWeight: 600}}>
            <span style={{color: props.accentColor, fontSize: 12, fontWeight: 800}}>0{index + 1}</span>
            {item}
          </div>
        ))}
      </div>
    </>
  );
};

const SlideCard: React.FC<{
  src: string;
  label: string;
  left: number;
  top: number;
  width: number;
  rotateY?: number;
  rotateZ?: number;
  z?: number;
  opacity?: number;
  accentColor: string;
}> = ({src, label, left, top, width, rotateY = 0, rotateZ = 0, z = 0, opacity = 1, accentColor}) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width,
      opacity,
      transform: `translate3d(0, 0, ${z}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
      transformStyle: "preserve-3d",
    }}
  >
    <div
      style={{
        width,
        height: (width * 698) / 1170,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        border: `1px solid ${accentColor}18`,
        boxShadow: "0 34px 76px rgba(45,64,111,0.20)",
      }}
    >
      <Img src={staticFile(src)} alt={label} style={{width: "100%", height: "100%", objectFit: "cover"}} />
    </div>
    <div style={{display: "inline-flex", alignItems: "center", gap: 8, marginTop: 16, padding: "8px 13px", borderRadius: 9, backgroundColor: "#FFFFFF", color: accentColor, fontSize: 15, fontWeight: 650, boxShadow: "0 8px 20px rgba(52,72,130,0.08)"}}>
      <div style={{width: 7, height: 7, borderRadius: "50%", backgroundColor: accentColor}} />
      {label}
    </div>
  </div>
);

const ResultScene: React.FC<{
  props: IworkmatePptTutorialProps;
}> = ({props}) => {
  const frame = useCurrentFrame();
  const step = props.steps[7];
  const titleEnter = interpolate(frame, [5, 32], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const coverLeft = interpolate(frame, [0, 110, 165], [420, 420, 90], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const coverTop = interpolate(frame, [0, 110, 165], [255, 255, 350], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const coverWidth = interpolate(frame, [0, 110, 165], [1000, 1000, 820], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const coverRotate = interpolate(frame, [110, 165], [0, 7], clamp);
  const dataOpacity = interpolate(frame, [120, 150], [0, 1], clamp);
  const dataLeft = interpolate(frame, [120, 175], [1280, 900], {...clamp, easing: Easing.out(Easing.cubic)});
  const dataTop = interpolate(frame, [120, 175], [390, 285], {...clamp, easing: Easing.out(Easing.cubic)});
  const dataRotate = interpolate(frame, [120, 175], [-18, -6], clamp);
  const checksOpacity = interpolate(frame, [185, 215], [0, 1], clamp);

  return (
    <>
      <div style={{position: "absolute", left: 78, top: 130, opacity: titleEnter, transform: `translateY(${(1 - titleEnter) * 22}px)`}}>
        <div style={{color: props.accentColor, fontSize: 14, fontWeight: 700, letterSpacing: 2.5}}>{step.eyebrow}</div>
        <div style={{marginTop: 12, color: props.textColor, fontSize: 49, fontWeight: 760, letterSpacing: -1.8}}>{step.title}</div>
        <div style={{marginTop: 12, color: props.mutedColor, fontSize: 21}}>{step.description}</div>
      </div>
      <SlideCard src={props.images.cover} label="01 / 10 · 检查封面与页数" left={coverLeft} top={coverTop} width={coverWidth} rotateY={coverRotate} rotateZ={-1} z={30} accentColor={props.accentColor} />
      <SlideCard src={props.images.data} label="03 / 10 · 复核图表与数据" left={dataLeft} top={dataTop} width={900} rotateY={dataRotate} rotateZ={1.2} z={100} opacity={dataOpacity} accentColor={props.secondaryColor} />
      <div style={{position: "absolute", left: 90, right: 90, bottom: 74, display: "flex", justifyContent: "center", gap: 18, opacity: checksOpacity, transform: `translateY(${(1 - checksOpacity) * 16}px)`}}>
        {["页数与结构完整", "模板风格统一", "数字与图表复核"].map((item) => (
          <div key={item} style={{display: "flex", alignItems: "center", gap: 10, padding: "13px 20px", borderRadius: 13, backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(60,85,140,0.10)", color: props.textColor, fontSize: 17, fontWeight: 600, boxShadow: "0 10px 24px rgba(52,72,130,0.07)"}}>
            <div style={{width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: props.secondaryColor}}>
              <CheckIcon size={15} />
            </div>
            {item}
          </div>
        ))}
      </div>
    </>
  );
};

const SummaryScene: React.FC<{props: IworkmatePptTutorialProps}> = ({props}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [8, 36], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const bandEnter = interpolate(frame, [120, 160], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const recap = [
    {title: "选择演示", detail: "从首页进入 PPT 制作"},
    {title: "页数与模板", detail: "10 页 · 上海电气新版汇报模板"},
    {title: "描述需求", detail: "说明对象、结构、数据和排版"},
    {title: "生成与检查", detail: "逐页生成，复核后导出 PPTX"},
  ];

  return (
    <>
      <div style={{position: "absolute", left: 80, top: 145, width: 800, opacity: enter, transform: `translateY(${(1 - enter) * 26}px)`}}>
        <div style={{color: props.accentColor, fontSize: 15, fontWeight: 700, letterSpacing: 2.6}}>WORKFLOW COMPLETE</div>
        <div style={{marginTop: 17, color: props.textColor, fontSize: 58, lineHeight: 1.22, fontWeight: 780, letterSpacing: -2.4}}>{props.closingTitle}</div>
        <div style={{marginTop: 20, color: props.mutedColor, fontSize: 22, lineHeight: 1.65}}>{props.closingSubtitle}</div>
      </div>
      <div style={{position: "absolute", left: 80, top: 390, width: 790, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16}}>
        {recap.map((item, index) => {
          const itemEnter = interpolate(frame, [38 + index * 12, 62 + index * 12], [0, 1], clamp);
          return (
            <div key={item.title} style={{minHeight: 122, padding: "20px 22px", borderRadius: 17, backgroundColor: "rgba(255,255,255,0.90)", border: "1px solid rgba(63,86,139,0.10)", boxShadow: "0 12px 28px rgba(52,72,130,0.07)", opacity: itemEnter, transform: `translateY(${(1 - itemEnter) * 20}px)`}}>
              <div style={{display: "flex", alignItems: "center", gap: 11}}>
                <div style={{width: 30, height: 30, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", backgroundColor: index === 3 ? props.secondaryColor : props.accentColor, fontSize: 13, fontWeight: 750}}>{index + 1}</div>
                <div style={{color: props.textColor, fontSize: 21, fontWeight: 700}}>{item.title}</div>
              </div>
              <div style={{marginTop: 12, color: props.mutedColor, fontSize: 16, lineHeight: 1.5}}>{item.detail}</div>
            </div>
          );
        })}
      </div>
      <IntroCard src={props.images.data} left={1240} top={210} width={520} ratio={698 / 1170} rotateY={-12} rotateZ={4} z={-50} delay={20} accentColor={props.secondaryColor} cameraIntensity={props.cameraIntensity} />
      <IntroCard src={props.images.cover} left={930} top={390} width={790} ratio={698 / 1170} rotateY={-8} rotateZ={-2} z={100} delay={35} accentColor={props.accentColor} cameraIntensity={props.cameraIntensity} />
      <div style={{position: "absolute", left: 80, right: 80, bottom: 68, height: 124, borderRadius: 22, display: "flex", alignItems: "center", padding: "0 32px", backgroundColor: props.textColor, boxShadow: "0 24px 54px rgba(31,46,85,0.20)", opacity: bandEnter, transform: `translateY(${(1 - bandEnter) * 28}px)`}}>
        <div style={{width: 56, height: 56, borderRadius: 17, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: props.secondaryColor}}>
          <CheckIcon size={34} />
        </div>
        <div style={{marginLeft: 22}}>
<div style={{color: "#FFFFFF", fontSize: 28, fontWeight: 700}}>检查无误后，导出可编辑 PPTX</div>
          <div style={{marginTop: 6, color: "rgba(255,255,255,0.62)", fontSize: 16}}>下载后可以继续修改，用于正式汇报</div>
        </div>
        <div style={{marginLeft: "auto", display: "flex", alignItems: "center", gap: 12, color: "#FFFFFF", fontSize: 22, fontWeight: 700}}>
          <SparkIcon size={28} color="#8DB2FF" />
          {props.productName}
        </div>
      </div>
    </>
  );
};

const SoundEffects: React.FC<{
  volume: number;
  whooshPath: string;
  popPath: string;
}> = ({volume, whooshPath, popPath}) => {
  const pops = [48, 196, 366, 424, 550, 620, 1046, 1285, 1478, 1690, 2150];

  return (
    <>
      {SCENES.map((scene, index) => (
        <Sequence key={scene.from} layout="none" from={scene.from + 3} durationInFrames={Math.min(70, scene.duration - 3)}>
          <Audio src={staticFile(whooshPath)} volume={volume * (index === 0 ? 0.2 : index >= 1 && index <= 5 ? 0.025 : 0.12)} />
        </Sequence>
      ))}
      {pops.map((from) => (
        <Sequence key={from} layout="none" from={from} durationInFrames={45}>
          <Audio src={staticFile(popPath)} volume={volume * 0.22} />
        </Sequence>
      ))}
    </>
  );
};

export const IworkmatePptTutorial: React.FC<IworkmatePptTutorialProps> = (props) => {
  useNotoSansSc();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: props.backgroundColor,
        color: props.textColor,
        fontFamily: "Noto Sans SC, Microsoft YaHei, sans-serif",
        overflow: "hidden",
      }}
    >
      <TutorialBackground backgroundColor={props.backgroundColor} accentColor={props.accentColor} secondaryColor={props.secondaryColor} />

      {props.enableVoiceover ? <VoiceoverLayer /> : null}

      <Sequence durationInFrames={SCENES[0].duration}>
        <SceneShell index={0} duration={SCENES[0].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} partner>
          <CoverScene props={props} />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[1].from} durationInFrames={SCENES[1].duration}>
        <SceneShell index={1} duration={SCENES[1].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} fade={false}>
          <SceneCopy step={props.steps[1]} index={1} accentColor={props.accentColor} textColor={props.textColor} mutedColor={props.mutedColor}>
            <TipPills items={["首页新建", "选择「演示」"]} accentColor={props.accentColor} />
          </SceneCopy>
          <BrowserCard
            src={props.images.home}
            secondarySrc={props.images.pagesAuto}
            swapAt={80}
            settled
            accentColor={props.accentColor}
            cameraIntensity={props.cameraIntensity}
            annotation={props.toolAnnotation}
            status="已进入演示文稿制作"
            statusFrom={88}
            showPointer={props.showPointer}
          />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[2].from} durationInFrames={SCENES[2].duration}>
        <SceneShell index={2} duration={SCENES[2].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} fade={false}>
          <SceneCopy step={props.steps[2]} index={2} accentColor={props.accentColor} textColor={props.textColor} mutedColor={props.mutedColor}>
            <TipPills items={["自动", "→", "10 页"]} accentColor={props.accentColor} delay={132} />
          </SceneCopy>
          <BrowserCard
            src={props.images.pagesAuto}
            states={[
              {src: props.images.pagesMenu, from: 68},
              {src: props.images.pagesTen, from: 126},
            ]}
            cursorMoves={[
              {x: 26.7, y: 37.1, start: 18, end: 56, click: 66},
              {x: 25.7, y: 51.6, start: 84, end: 114, click: 124},
            ]}
            settled
            accentColor={props.accentColor}
            cameraIntensity={props.cameraIntensity}
            annotation={props.pagesAnnotation}
            status="页数：自动 → 10 页"
            statusFrom={134}
            showPointer={props.showPointer}
          />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[3].from} durationInFrames={SCENES[3].duration}>
        <SceneShell index={3} duration={SCENES[3].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} fade={false}>
          <SceneCopy step={props.steps[3]} index={3} accentColor={props.accentColor} textColor={props.textColor} mutedColor={props.mutedColor}>
            <TipPills items={["统一版式", "贴合汇报场景"]} accentColor={props.accentColor} delay={85} />
          </SceneCopy>
          <BrowserCard
            src={props.images.pagesTen}
            states={[{src: props.images.template, from: 76}]}
            cursorMoves={[
              {x: 36.0, y: 37.1, start: 24, end: 60, click: 70},
              {x: 49.2, y: 45.7, start: 90, end: 130, click: 140},
            ]}
            settled
            accentColor={props.accentColor}
            cameraIntensity={props.cameraIntensity}
            annotation={props.templateAnnotation}
            status="已选：上海电气新版汇报模板"
            statusFrom={150}
            showPointer={props.showPointer}
          />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[4].from} durationInFrames={SCENES[4].duration}>
        <SceneShell index={4} duration={SCENES[4].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} fade={false}>
          <SceneCopy step={props.steps[4]} index={4} accentColor={props.accentColor} textColor={props.textColor} mutedColor={props.mutedColor}>
            <TipPills items={["汇报对象", "10 页结构", "真实数据", "排版要求"]} accentColor={props.accentColor} delay={55} />
          </SceneCopy>
          {(() => {
            const promptBase = (
              <BrowserCard
                src={props.images.pagesTen}
                states={[{src: props.images.prompt, from: 30}]}
                cursorMoves={[{x: 68.2, y: 69.6, start: 315, end: 350, click: 356}]}
                settled
                accentColor={props.accentColor}
                cameraIntensity={props.cameraIntensity}
                status="对象、结构、数据与版式都已说明"
                statusFrom={320}
                showPointer={props.showPointer}
              />
            );

            return props.promptZoom === "card" ? (
              <PromptCardScene
                base={promptBase}
                centerX={1200}
                accentColor={props.accentColor}
                textColor={props.textColor}
                mutedColor={props.mutedColor}
              />
            ) : (
              <PromptZoomScene
                base={promptBase}
                win={{left: 600, top: 96, width: 1186, height: 744}}
                accentColor={props.accentColor}
                textColor={props.textColor}
                mutedColor={props.mutedColor}
              />
            );
          })()}
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[5].from} durationInFrames={SCENES[5].duration}>
        <SceneShell index={5} duration={SCENES[5].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} fade={false}>
          <SceneCopy step={props.steps[5]} index={5} accentColor={props.accentColor} textColor={props.textColor} mutedColor={props.mutedColor}>
            <GenerationSteps accentColor={props.accentColor} mutedColor={props.mutedColor} />
          </SceneCopy>
          <BrowserCard
            src={props.images.generating}
            settled
            accentColor={props.accentColor}
            cameraIntensity={props.cameraIntensity}
            annotation={props.generationAnnotation}
            status={props.steps[5].shortTitle}
            statusFrom={230}
            showPointer={false}
          />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[6].from} durationInFrames={SCENES[6].duration}>
        <SceneShell index={6} duration={SCENES[6].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor} fade={false}>
          <SceneCopy step={props.steps[6]} index={6} accentColor={props.accentColor} textColor={props.textColor} mutedColor={props.mutedColor}>
            <TipPills items={["结构说明", "检查通过", "可下载 PPTX"]} accentColor={props.accentColor} delay={40} />
          </SceneCopy>
          <BrowserCard
            src={props.images.editor}
            settled
            accentColor={props.accentColor}
            cameraIntensity={props.cameraIntensity}
            annotation={props.resultAnnotation}
            status="已生成：2027年度部门预算评审汇报.pptx"
            statusFrom={140}
            showPointer={props.showPointer}
            cursorMoves={[{x: 87.6, y: 71.8, start: 60, end: 120, click: 128}]}
          />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[7].from} durationInFrames={SCENES[7].duration}>
        <SceneShell index={7} duration={SCENES[7].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor}>
          <ResultScene props={props} />
        </SceneShell>
      </Sequence>

      <Sequence from={SCENES[8].from} durationInFrames={SCENES[8].duration}>
        <SceneShell index={8} duration={SCENES[8].duration} productName={props.productName} accentColor={props.accentColor} textColor={props.textColor}>
          <SummaryScene props={props} />
        </SceneShell>
      </Sequence>

      {props.enableSfx ? <SoundEffects volume={props.soundVolume} whooshPath={props.whooshPath} popPath={props.popPath} /> : null}
      {props.enableSubtitles ? <SubtitleLayer /> : null}
    </AbsoluteFill>
  );
};
