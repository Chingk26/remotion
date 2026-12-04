import React, {useEffect, useState} from "react";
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
import {
  DECK_COLORS as C,
  CompareSceneSpec,
  ContentsSceneSpec,
  ClosingSceneSpec,
  ContentSceneSpec,
  DeckChapter,
  DeckSceneSpec,
  DeckTextSegment,
  TitleSceneSpec,
  TocCard,
  TutorialDeckProps,
} from "./presets";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
const easeOut = Easing.out(Easing.cubic);

const FONT_FAMILY = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';

const useNotoSansSc = () => {
  const [handle] = useState(() => delayRender("Loading deck font"));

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

/** 上升 + 淡入的标准入场 */
const enter = (frame: number, delay: number, duration = 22) => {
  const t = interpolate(frame, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  return {opacity: t, translate: (1 - t) * 28};
};

const toneColor = (tone?: DeckTextSegment["tone"]) => {
  switch (tone) {
    case "orange":
      return C.orange;
    case "blue":
      return C.accent;
    case "green":
      return C.green;
    case "purple":
      return C.purple;
    case "muted":
      return C.muted;
    default:
      return undefined;
  }
};

/** 荧光笔 marker：文字就位后底色从左向右扫出 */
const Marker: React.FC<{delay: number}> = ({delay}) => {
  const frame = useCurrentFrame();
  const scaleX = interpolate(frame, [delay, delay + 14], [0, 1], {
    ...clamp,
    easing: easeOut,
  });

  return (
    <span
      style={{
        position: "absolute",
        left: -4,
        right: -4,
        bottom: 2,
        height: "0.5em",
        backgroundColor: C.marker,
        borderRadius: 4,
        transform: `scaleX(${scaleX})`,
        transformOrigin: "left center",
        zIndex: -1,
      }}
    />
  );
};

const Segment: React.FC<{seg: DeckTextSegment; markerDelay: number}> = ({
  seg,
  markerDelay,
}) => {
  const chipStyle: React.CSSProperties = seg.chip
    ? {
        backgroundColor:
          seg.chip === "orange" ? C.chipOrangeBg : C.chipBlueBg,
        color: seg.chip === "orange" ? C.chipOrangeText : C.chipBlueText,
        borderRadius: 10,
        padding: "0.02em 0.22em",
      }
    : {};

  return (
    <span
      style={{
        position: "relative",
        color: seg.chip ? undefined : toneColor(seg.tone),
        textDecoration: seg.strike ? "line-through" : undefined,
        textDecorationThickness: seg.strike ? "0.08em" : undefined,
        ...chipStyle,
      }}
    >
      {seg.marker ? <Marker delay={markerDelay} /> : null}
      {seg.text}
    </span>
  );
};

const RichText: React.FC<{
  segments: DeckTextSegment[];
  delay?: number;
  stagger?: number;
}> = ({segments, delay = 0, stagger = 6}) => {
  return (
    <>
      {segments.map((seg, i) => (
        <Segment key={i} seg={seg} markerDelay={delay + i * stagger} />
      ))}
    </>
  );
};

/** 顶部：面包屑 + 章节角标 + 进度线 */
const DeckHeader: React.FC<{
  seriesTitle: string;
  seriesSubtitle: string;
  chapter: DeckChapter;
  /** 0..1 进度线填充比例 */
  progress: number;
}> = ({seriesTitle, seriesSubtitle, chapter, progress}) => {
  const frame = useCurrentFrame();
  const a = enter(frame, 0, 18);

  return (
    <div style={{opacity: a.opacity, transform: `translateY(${-a.translate}px)`}}>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 46,
          fontSize: 26,
          lineHeight: 1,
          display: "flex",
          alignItems: "baseline",
          gap: 14,
        }}
      >
        <span style={{fontWeight: 800, color: C.ink}}>{seriesTitle}</span>
        <span style={{color: C.faint, fontWeight: 400}}>/</span>
        <span style={{color: C.muted, fontWeight: 500}}>{seriesSubtitle}</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 66,
          top: 84,
          width: 190,
          height: 3,
          borderRadius: 2,
          backgroundColor: C.accent,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 64,
          top: 48,
          fontSize: 24,
          lineHeight: 1,
          display: "flex",
          alignItems: "baseline",
          gap: 12,
        }}
      >
        <span style={{fontWeight: 800, color: C.accent}}>{chapter.index}</span>
        <span style={{color: C.body, fontWeight: 500}}>{chapter.label}</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 100,
          height: 3,
          borderRadius: 2,
          backgroundColor: C.track,
        }}
      >
        <div
          style={{
            width: `${Math.round(progress * 100)}%`,
            height: "100%",
            borderRadius: 2,
            background: `linear-gradient(90deg, ${C.accent}, #8FB0FF)`,
          }}
        />
      </div>
    </div>
  );
};

/** 底部深色字幕胶囊 */
export const SubtitlePill: React.FC<{text: string; delay?: number}> = ({
  text,
  delay = 6,
}) => {
  const frame = useCurrentFrame();
  const a = enter(frame, delay, 14);

  if (!text) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 56,
        display: "flex",
        justifyContent: "center",
        opacity: a.opacity,
        transform: `translateY(${a.translate * 0.7}px)`,
      }}
    >
      <div
        style={{
          backgroundColor: C.pillBg,
          color: "#FFFFFF",
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.3,
          padding: "16px 40px",
          borderRadius: 14,
          boxShadow: "0 14px 34px rgba(35, 42, 61, 0.22)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Kicker: React.FC<{text: string; delay?: number; center?: boolean}> = ({
  text,
  delay = 0,
  center = false,
}) => {
  const frame = useCurrentFrame();
  const a = enter(frame, delay, 16);

  return (
    <div
      style={{
        fontSize: 22,
        fontWeight: 600,
        letterSpacing: 8,
        textTransform: "uppercase" as const,
        color: C.kicker,
        textAlign: center ? "center" : "left",
        opacity: a.opacity,
        transform: `translateY(${a.translate}px)`,
      }}
    >
      {text}
    </div>
  );
};

const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1200px 700px at 50% 30%, #FBFCFE 0%, ${C.bg} 70%)`,
    }}
  />
);

/* ---------------- 标题页 ---------------- */

export const TitleScene: React.FC<
  TitleSceneSpec & {seriesTitle: string; seriesSubtitle: string; progress: number}
> = (spec) => {
  const frame = useCurrentFrame();
  const over = enter(frame, 4);
  const title = enter(frame, 10, 26);
  const pills = enter(frame, 22);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <Background />
      <DeckHeader
        seriesTitle={spec.seriesTitle}
        seriesSubtitle={spec.seriesSubtitle}
        chapter={spec.chapter}
        progress={spec.progress}
      />
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 32,
          fontWeight: 600,
          color: C.ink,
          opacity: over.opacity,
          transform: `translateY(${over.translate}px)`,
        }}
      >
        <RichText segments={spec.overtitle} delay={10} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 132,
          fontWeight: 800,
          letterSpacing: -2,
          color: C.ink,
          opacity: title.opacity,
          transform: `translateY(${title.translate * 1.4}px)`,
        }}
      >
        <RichText segments={spec.title} delay={16} stagger={10} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 28,
          opacity: pills.opacity,
          transform: `translateY(${pills.translate}px)`,
        }}
      >
        {spec.pills.map((pill, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: C.card,
              borderRadius: 999,
              padding: "18px 36px",
              fontSize: 30,
              fontWeight: 600,
              color: C.ink,
              boxShadow: "0 18px 44px rgba(35, 42, 61, 0.10)",
            }}
          >
            <span style={{color: C.accent, fontSize: 28}}>{pill.icon}</span>
            <span>
              <RichText segments={pill.segments} />
            </span>
          </div>
        ))}
      </div>
      <SubtitlePill text={spec.subtitle ?? ""} />
    </AbsoluteFill>
  );
};

/* ---------------- 目录页 ---------------- */

const TocCardView: React.FC<{card: TocCard; delay: number; tall: boolean}> = ({
  card,
  delay,
  tall,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = enter(frame, delay);
  const pop = spring({
    frame: frame - delay,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  return (
    <div
      style={{
        width: tall ? 400 : 380,
        height: tall ? 560 : 330,
        backgroundColor: C.card,
        borderRadius: 24,
        boxShadow: "0 24px 60px rgba(35, 42, 61, 0.10)",
        padding: 28,
        display: "flex",
        flexDirection: "column",
        opacity: a.opacity,
        transform: `translateY(${a.translate * 1.6}px) scale(${0.96 + pop * 0.04})`,
        position: "relative",
      }}
    >
      <div
        style={{
          borderRadius: 16,
          overflow: "hidden",
          height: tall ? 190 : 160,
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile(card.image)}
          style={{width: "100%", height: "100%", objectFit: "cover"}}
        />
      </div>
      {tall ? (
        <>
          <div
            style={{
              marginTop: 24,
              fontSize: 26,
              fontWeight: 700,
              color: C.faint,
            }}
          >
            {card.number}
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 32,
              fontWeight: 800,
              color: C.ink,
              lineHeight: 1.3,
            }}
          >
            {card.title}
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 22,
              fontWeight: 500,
              color: C.muted,
              lineHeight: 1.4,
            }}
          >
            {card.subtitle}
          </div>
          <div
            style={{
              marginTop: "auto",
              width: 54,
              height: 54,
              borderRadius: 999,
              backgroundColor: `${card.color}1F`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
            }}
          >
            💡
          </div>
        </>
      ) : (
        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "baseline",
            gap: 12,
          }}
        >
          <span style={{fontSize: 24, fontWeight: 800, color: card.color}}>
            {card.number}
          </span>
          <span style={{fontSize: 24, fontWeight: 700, color: C.ink}}>
            {card.title}
          </span>
        </div>
      )}
    </div>
  );
};

export const ContentsScene: React.FC<
  ContentsSceneSpec & {seriesTitle: string; seriesSubtitle: string; progress: number}
> = (spec) => {
  const frame = useCurrentFrame();
  const head = enter(frame, 4);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <Background />
      <DeckHeader
        seriesTitle={spec.seriesTitle}
        seriesSubtitle={spec.seriesSubtitle}
        chapter={spec.chapter}
        progress={spec.progress}
      />
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 0,
          right: 0,
          opacity: head.opacity,
          transform: `translateY(${head.translate}px)`,
        }}
      >
        <Kicker text={spec.kicker} center />
        <div
          style={{
            marginTop: 22,
            textAlign: "center",
            fontSize: 64,
            fontWeight: 800,
            color: C.ink,
          }}
        >
          <RichText segments={spec.title} delay={10} />
        </div>
        <div
          style={{
            marginTop: 18,
            textAlign: "center",
            fontSize: 26,
            fontWeight: 500,
            color: C.muted,
          }}
        >
          {spec.lead}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 44,
        }}
      >
        {spec.cards.map((card, i) => (
          <TocCardView key={i} card={card} delay={12 + i * 6} tall />
        ))}
      </div>
      <SubtitlePill text={spec.subtitle ?? ""} />
    </AbsoluteFill>
  );
};

/* ---------------- 内容页（左媒体 + 右卡片） ---------------- */

export const ContentScene: React.FC<
  ContentSceneSpec & {seriesTitle: string; seriesSubtitle: string; progress: number}
> = (spec) => {
  const frame = useCurrentFrame();
  const head = enter(frame, 4);
  const media = enter(frame, 10);
  const card = enter(frame, 16);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <Background />
      <DeckHeader
        seriesTitle={spec.seriesTitle}
        seriesSubtitle={spec.seriesSubtitle}
        chapter={spec.chapter}
        progress={spec.progress}
      />
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 148,
          opacity: head.opacity,
          transform: `translateY(${head.translate}px)`,
        }}
      >
        <Kicker text={spec.kicker} />
        <div
          style={{
            marginTop: 20,
            fontSize: 60,
            fontWeight: 800,
            color: C.ink,
            lineHeight: 1.2,
          }}
        >
          <RichText segments={spec.title} delay={10} />
        </div>
      </div>

      {/* 左：媒体面板 */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 330,
          width: 820,
          opacity: media.opacity,
          transform: `translateY(${media.translate * 1.4}px)`,
        }}
      >
        {spec.mediaTag ? (
          <div
            style={{
              position: "absolute",
              top: -26,
              left: 8,
              zIndex: 2,
              backgroundColor: C.card,
              borderRadius: 999,
              padding: "12px 24px",
              fontSize: 24,
              fontWeight: 600,
              color: C.orange,
              boxShadow: "0 12px 30px rgba(35, 42, 61, 0.12)",
            }}
          >
            {spec.mediaTag}
          </div>
        ) : null}
        <div
          style={{
            width: 820,
            height: 470,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(35, 42, 61, 0.16)",
            position: "relative",
          }}
        >
          <Img
            src={staticFile(spec.media)}
            style={{width: "100%", height: "100%", objectFit: "cover"}}
          />
          {spec.mediaChips?.map((chip, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: 24 + i * 64,
                right: 28,
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: C.card,
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 22,
                fontWeight: 700,
                color: C.ink,
                boxShadow: "0 10px 24px rgba(0, 0, 0, 0.25)",
              }}
            >
              <span style={{color: chip.dotColor, fontSize: 16}}>●</span>
              {chip.label}
            </div>
          ))}
        </div>
      </div>

      {/* 右：要点卡片 */}
      <div
        style={{
          position: "absolute",
          left: 924,
          top: 330,
          width: 932,
          minHeight: 470,
          backgroundColor: C.card,
          borderRadius: 24,
          boxShadow: "0 24px 60px rgba(35, 42, 61, 0.10)",
          padding: "44px 48px",
          opacity: card.opacity,
          transform: `translateY(${card.translate * 1.4}px)`,
        }}
      >
        <div style={{fontSize: 38, fontWeight: 800, color: C.ink}}>
          <RichText segments={spec.cardTitle} delay={22} />
        </div>
        <div style={{marginTop: 30, display: "flex", flexDirection: "column"}}>
          {spec.items.map((item, i) => {
            const row = enter(frame, 26 + i * 6);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "22px 0",
                  borderTop: i === 0 ? "none" : `2px solid ${C.track}`,
                  opacity: row.opacity,
                  transform: `translateY(${row.translate * 0.6}px)`,
                }}
              >
                <span style={{fontSize: 26, color: C.accent, width: 36}}>
                  {item.icon}
                </span>
                <span style={{fontSize: 30, fontWeight: 600, color: C.body}}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <SubtitlePill text={spec.subtitle ?? ""} />
    </AbsoluteFill>
  );
};

/* ---------------- 对比页（双卡片） ---------------- */

export const CompareScene: React.FC<
  CompareSceneSpec & {seriesTitle: string; seriesSubtitle: string; progress: number}
> = (spec) => {
  const frame = useCurrentFrame();
  const head = enter(frame, 4);
  const verdictA = enter(frame, 18);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <Background />
      <DeckHeader
        seriesTitle={spec.seriesTitle}
        seriesSubtitle={spec.seriesSubtitle}
        chapter={spec.chapter}
        progress={spec.progress}
      />
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 148,
          opacity: head.opacity,
          transform: `translateY(${head.translate}px)`,
        }}
      >
        <Kicker text={spec.kicker} />
        <div
          style={{
            marginTop: 20,
            fontSize: 60,
            fontWeight: 800,
            color: C.ink,
            lineHeight: 1.2,
          }}
        >
          <RichText segments={spec.title} delay={10} />
        </div>
      </div>

      {spec.verdict ? (
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 300,
            zIndex: 2,
            backgroundColor: C.card,
            borderRadius: 12,
            padding: "14px 26px",
            fontSize: 26,
            fontWeight: 700,
            color: C.green,
            boxShadow: "0 14px 34px rgba(35, 42, 61, 0.14)",
            transform: `rotate(-5deg) translateY(${verdictA.translate}px)`,
            opacity: verdictA.opacity,
          }}
        >
          {spec.verdict}
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 80,
        }}
      >
        {spec.cards.map((card, i) => {
          const a = enter(frame, 14 + i * 8);
          const dimmed = card.emphasis === false;

          return (
            <div
              key={i}
              style={{
                width: 790,
                minHeight: 420,
                backgroundColor: C.card,
                borderRadius: 24,
                boxShadow: dimmed
                  ? "0 16px 40px rgba(35, 42, 61, 0.06)"
                  : "0 24px 60px rgba(35, 42, 61, 0.12)",
                padding: "44px 48px",
                opacity: a.opacity * (dimmed ? 0.45 : 1),
                transform: `translateY(${a.translate * 1.4}px)`,
              }}
            >
              <div style={{display: "flex", alignItems: "center", gap: 16}}>
                <span style={{fontSize: 30, color: C.green}}>{card.icon}</span>
                <span style={{fontSize: 38, fontWeight: 800, color: C.ink}}>
                  {card.title}
                </span>
              </div>
              <div
                style={{marginTop: 24, display: "flex", flexDirection: "column"}}
              >
                {card.items.map((item, j) => (
                  <div
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "18px 0",
                      borderTop: j === 0 ? "none" : `2px solid ${C.track}`,
                    }}
                  >
                    <span style={{fontSize: 24, color: C.kicker, width: 32}}>
                      {item.icon}
                    </span>
                    <span style={{fontSize: 28, fontWeight: 500, color: C.body}}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <SubtitlePill text={spec.subtitle ?? ""} />
    </AbsoluteFill>
  );
};

/* ---------------- 结尾页 ---------------- */

const ClosingCard: React.FC<{card: TocCard; delay: number}> = ({
  card,
  delay,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = enter(frame, delay);
  const check = spring({
    frame: frame - delay - 14,
    fps,
    config: {damping: 11, stiffness: 160},
  });

  return (
    <div style={{position: "relative"}}>
      <TocCardView card={card} delay={delay} tall={false} />
      <div
        style={{
          position: "absolute",
          top: -18,
          right: -14,
          width: 52,
          height: 52,
          borderRadius: 999,
          backgroundColor: C.green,
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 24px rgba(47, 158, 98, 0.4)",
          transform: `scale(${Math.max(0, check)})`,
          opacity: a.opacity,
        }}
      >
        ✓
      </div>
    </div>
  );
};

export const ClosingScene: React.FC<
  ClosingSceneSpec & {seriesTitle: string; seriesSubtitle: string; progress: number}
> = (spec) => {
  const frame = useCurrentFrame();
  const head = enter(frame, 4);
  const cta = enter(frame, 30);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <Background />
      <DeckHeader
        seriesTitle={spec.seriesTitle}
        seriesSubtitle={spec.seriesSubtitle}
        chapter={spec.chapter}
        progress={spec.progress}
      />
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 30,
          fontWeight: 600,
          color: C.muted,
          opacity: head.opacity,
          transform: `translateY(${head.translate}px)`,
        }}
      >
        {spec.heading}
      </div>
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
        }}
      >
        {spec.cards.map((card, i) => (
          <ClosingCard key={i} card={card} delay={10 + i * 6} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: 730,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 42,
          fontWeight: 800,
          color: C.ink,
          opacity: cta.opacity,
          transform: `translateY(${cta.translate}px)`,
        }}
      >
        <span style={{marginRight: 18}}>💬</span>
        <RichText segments={spec.cta} delay={36} />
      </div>
      <SubtitlePill text={spec.subtitle ?? ""} />
    </AbsoluteFill>
  );
};

/* ---------------- 整片拼装 ---------------- */

const SceneBody: React.FC<{
  spec: DeckSceneSpec;
  seriesTitle: string;
  seriesSubtitle: string;
  progress: number;
}> = ({spec, seriesTitle, seriesSubtitle, progress}) => {
  const shared = {seriesTitle, seriesSubtitle, progress};

  switch (spec.type) {
    case "title":
      return <TitleScene {...spec} {...shared} />;
    case "contents":
      return <ContentsScene {...spec} {...shared} />;
    case "content":
      return <ContentScene {...spec} {...shared} />;
    case "compare":
      return <CompareScene {...spec} {...shared} />;
    case "closing":
      return <ClosingScene {...spec} {...shared} />;
  }
};

export const TutorialDeck: React.FC<TutorialDeckProps> = (props) => {
  useNotoSansSc();

  const total = props.scenes.reduce((sum, s) => sum + s.durationInFrames, 0);
  let cursor = 0;

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, backgroundColor: C.bg}}>
      {props.scenes.map((spec, i) => {
        const from = cursor;
        cursor += spec.durationInFrames;
        const progress = total <= 1 ? 1 : cursor / total;

        return (
          <Sequence
            key={i}
            from={from}
            durationInFrames={spec.durationInFrames}
          >
            <SceneBody
              spec={spec}
              seriesTitle={props.seriesTitle}
              seriesSubtitle={props.seriesSubtitle}
              progress={progress}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const tutorialDeckTotalFrames = (scenes: DeckSceneSpec[]) =>
  scenes.reduce((sum, s) => sum + s.durationInFrames, 0);
