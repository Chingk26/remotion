import React, {useEffect, useState} from "react";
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
import type {
  TutorialCallout,
  TutorialChapter,
  TutorialScreenCaptureProps,
} from "./presets";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const useNotoSansSc = () => {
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

const easeOut = Easing.out(Easing.cubic);

const enter = (frame: number, from: number, duration = 24) =>
  interpolate(frame, [from, from + duration], [0, 1], {
    ...clamp,
    easing: easeOut,
  });

const FadeAtEnd: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
}> = ({children, durationInFrames}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 12, Math.max(13, durationInFrames - 16), durationInFrames - 1],
    [0, 1, 1, 0],
    clamp,
  );

  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const TopAndBottomBands: React.FC<{color: string}> = ({color}) => (
  <>
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 52,
        backgroundColor: color,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 54,
        backgroundColor: color,
      }}
    />
  </>
);

const SeriesHeader: React.FC<{
  seriesTitle: string;
  episodeLabel: string;
  inkColor: string;
}> = ({seriesTitle, episodeLabel, inkColor}) => (
  <>
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 69,
        color: inkColor,
        fontSize: 19,
        lineHeight: 1,
        fontWeight: 720,
      }}
    >
      {seriesTitle}
    </div>
    <div
      style={{
        position: "absolute",
        right: 64,
        top: 70,
        color: inkColor,
        fontSize: 16,
        lineHeight: 1,
        fontWeight: 610,
        opacity: 0.56,
      }}
    >
      {episodeLabel}
    </div>
  </>
);

const PageNumber: React.FC<{
  index: number;
  total: number;
  mutedColor: string;
}> = ({index, total, mutedColor}) => (
  <div
    style={{
      position: "absolute",
      left: 121,
      bottom: 88,
      color: mutedColor,
      fontSize: 14,
      lineHeight: 1,
      fontWeight: 650,
      fontVariantNumeric: "tabular-nums",
    }}
  >
    {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
  </div>
);

const Subtitle: React.FC<{
  text: string;
  inkColor: string;
  startFrame?: number;
}> = ({text, inkColor, startFrame = 18}) => {
  const frame = useCurrentFrame();
  const opacity = enter(frame, startFrame, 18);

  return (
    <div
      style={{
        position: "absolute",
        left: 330,
        right: 330,
        bottom: 76,
        minHeight: 46,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: inkColor,
        fontSize: 28,
        lineHeight: 1.45,
        textAlign: "center",
        fontWeight: 540,
        opacity,
        transform: `translateY(${(1 - opacity) * 12}px)`,
        whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  );
};

const BrowserStage: React.FC<{
  chapter: TutorialChapter;
  index: number;
  accentColor: string;
  inkColor: string;
  mutedColor: string;
}> = ({chapter, index, accentColor, inkColor, mutedColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = enter(frame, 10 + index * 2, 30);
  const scale = interpolate(reveal, [0, 1], [0.985, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: 730,
        top: 139,
        width: 1120,
        height: 760,
        opacity: reveal,
        transform: `translateY(${(1 - reveal) * 18}px) scale(${scale})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: 4,
          backgroundColor: "#FFFFFF",
          border: "3px solid #1B1D22",
          boxShadow: "0 24px 54px rgba(17,19,24,0.13)",
        }}
      >
        <div
          style={{
            height: 44,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 18px",
            borderBottom: "1px solid #D8D9DE",
            backgroundColor: "#E9E9ED",
          }}
        >
          {["#E57A68", "#E8BE65", "#7AB58A"].map((color) => (
            <div
              key={color}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: color,
              }}
            />
          ))}
          <div
            style={{
              marginLeft: 12,
              color: "#73777F",
              fontSize: 12,
              fontWeight: 650,
            }}
          >
            {chapter.imageLabel ?? "TUTORIAL SCREEN"}
          </div>
        </div>
        <div style={{position: "relative", width: "100%", height: "calc(100% - 44px)"}}>
          <Img
            src={staticFile(chapter.imagePath)}
            alt={chapter.imageAlt ?? chapter.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <Callout
            callout={chapter.callout}
            accentColor={accentColor}
            inkColor={inkColor}
            mutedColor={mutedColor}
          />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 17,
          bottom: -41,
          color: mutedColor,
          fontSize: 13,
          lineHeight: 1,
          fontWeight: 650,
        }}
      >
        SCREEN {String(index + 1).padStart(2, "0")} · REAL PRODUCT VIEW
      </div>
    </div>
  );
};

const Cursor: React.FC<{
  accentColor: string;
  x: number;
  y: number;
  opacity: number;
  click: number;
}> = ({accentColor, x, y, opacity, click}) => {
  const clickScale = interpolate(click, [0, 0.5, 1], [1, 0.82, 1], clamp);
  const ringOpacity = interpolate(click, [0, 0.2, 1], [0, 0.7, 0], clamp);
  const ringScale = interpolate(click, [0, 1], [0.35, 2.2], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: 0,
        height: 0,
        opacity,
        transform: `scale(${clickScale})`,
        transformOrigin: "6px 4px",
        zIndex: 5,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: `3px solid ${accentColor}`,
          opacity: ringOpacity,
          transform: `scale(${ringScale})`,
        }}
      />
      <svg width="34" height="42" viewBox="0 0 34 42" fill="none">
        <path
          d="M4 3L28 25L17 26L13 38L4 3Z"
          fill="#FFFFFF"
          stroke="#111318"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const Callout: React.FC<{
  callout?: TutorialCallout;
  accentColor: string;
  inkColor: string;
  mutedColor: string;
}> = ({callout, accentColor, inkColor, mutedColor}) => {
  const frame = useCurrentFrame();

  if (!callout) {
    return null;
  }

  const from = callout.from;
  const to = callout.to ?? Number.POSITIVE_INFINITY;
  const enterProgress = enter(frame, from, 18);
  const exitProgress = interpolate(frame, [to - 12, to], [0, 1], clamp);
  const opacity = Math.max(0, enterProgress - exitProgress);

  const cursor = callout.cursor;
  const cursorMove = cursor
    ? interpolate(frame, [cursor.from, cursor.to], [0, 1], {
        ...clamp,
        easing: Easing.inOut(Easing.cubic),
      })
    : 0;
  const cursorStartX = callout.x + callout.width * 0.23;
  const cursorStartY = callout.y + callout.height * 0.76;
  const cursorX = cursor
    ? interpolate(cursorMove, [0, 1], [cursorStartX, cursor.x], clamp)
    : cursorStartX;
  const cursorY = cursor
    ? interpolate(cursorMove, [0, 1], [cursorStartY, cursor.y], clamp)
    : cursorStartY;
  const click = cursor?.clickAt
    ? interpolate(frame, [cursor.clickAt, cursor.clickAt + 12], [0, 1], clamp)
    : 0;

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(18,20,25,0.44)",
          opacity: opacity * 0.24,
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${callout.x}%`,
          top: `${callout.y}%`,
          width: `${callout.width}%`,
          height: `${callout.height}%`,
          border: `4px solid ${accentColor}`,
          backgroundColor: "rgba(255,255,255,0.01)",
          boxShadow: `0 0 0 999px rgba(18,20,25,${opacity * 0.4})`,
          borderRadius: 3,
          opacity,
          zIndex: 2,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -4,
            top: -42,
            height: 34,
            display: "flex",
            alignItems: "center",
            padding: "0 13px",
            borderRadius: 3,
            backgroundColor: accentColor,
            color: "#FFFFFF",
            fontSize: 14,
            lineHeight: 1,
            fontWeight: 720,
            whiteSpace: "nowrap",
          }}
        >
          {callout.label}
        </div>
      </div>
      {cursor && opacity > 0.01 ? (
        <Cursor
          accentColor={accentColor}
          x={cursorX}
          y={cursorY}
          opacity={interpolate(frame, [cursor.from, cursor.from + 10], [0, 1], clamp)}
          click={click}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          right: 18,
          bottom: 18,
          display: "flex",
          alignItems: "center",
          gap: 8,
          color: inkColor,
          fontSize: 12,
          lineHeight: 1,
          fontWeight: 650,
          opacity: opacity * 0.8,
          zIndex: 4,
        }}
      >
        <div
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: accentColor,
          }}
        />
        <span style={{color: mutedColor}}>FOCUSED STEP</span>
      </div>
    </>
  );
};

const ChapterCopy: React.FC<{
  chapter: TutorialChapter;
  inkColor: string;
  mutedColor: string;
  accentColor: string;
}> = ({chapter, inkColor, mutedColor, accentColor}) => {
  const frame = useCurrentFrame();
  const kickerIn = enter(frame, 8, 18);
  const headingIn = enter(frame, 14, 26);
  const bodyIn = enter(frame, 24, 28);
  const bulletsIn = enter(frame, 36, 25);

  return (
    <div
      style={{
        position: "absolute",
        left: 121,
        top: 173,
        width: 550,
      }}
    >
      <div
        style={{
          color: accentColor,
          fontSize: 17,
          lineHeight: 1.2,
          fontWeight: 760,
          opacity: kickerIn,
        }}
      >
        {chapter.kicker}
      </div>
      <div
        style={{
          marginTop: 24,
          color: inkColor,
          fontSize: 49,
          lineHeight: 1.22,
          fontWeight: 780,
          whiteSpace: "pre-line",
          opacity: headingIn,
          transform: `translateY(${(1 - headingIn) * 18}px)`,
        }}
      >
        {chapter.title}
      </div>
      <div
        style={{
          marginTop: 30,
          color: mutedColor,
          fontSize: 24,
          lineHeight: 1.72,
          fontWeight: 480,
          whiteSpace: "pre-line",
          opacity: bodyIn,
          transform: `translateY(${(1 - bodyIn) * 14}px)`,
        }}
      >
        {chapter.body}
      </div>
      {chapter.bullets?.length ? (
        <div
          style={{
            marginTop: 34,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: bulletsIn,
            transform: `translateY(${(1 - bulletsIn) * 12}px)`,
          }}
        >
          {chapter.bullets.map((bullet, index) => {
            const bulletIn = enter(frame, 42 + index * 7, 18);
            return (
              <div
                key={bullet}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  color: inkColor,
                  fontSize: 17,
                  lineHeight: 1.5,
                  fontWeight: 550,
                  opacity: bulletIn,
                }}
              >
                <div
                  style={{
                    width: 21,
                    height: 21,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `1px solid ${accentColor}`,
                    borderRadius: "50%",
                    color: accentColor,
                    fontSize: 11,
                    fontWeight: 760,
                  }}
                >
                  {index + 1}
                </div>
                {bullet}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

const LessonChapter: React.FC<{
  chapter: TutorialChapter;
  index: number;
  total: number;
  props: TutorialScreenCaptureProps;
}> = ({chapter, index, total, props}) => (
  <FadeAtEnd durationInFrames={chapter.durationInFrames}>
    <ChapterCopy
      chapter={chapter}
      inkColor={props.theme.inkColor}
      mutedColor={props.theme.mutedColor}
      accentColor={props.theme.accentColor}
    />
    <BrowserStage
      chapter={chapter}
      index={index}
      accentColor={props.theme.accentColor}
      inkColor={props.theme.inkColor}
      mutedColor={props.theme.mutedColor}
    />
    <PageNumber index={index + 1} total={total} mutedColor={props.theme.mutedColor} />
    <Subtitle text={chapter.subtitle} inkColor={props.theme.inkColor} />
  </FadeAtEnd>
);

const TitleCardScene: React.FC<{
  props: TutorialScreenCaptureProps;
}> = ({props}) => {
  const frame = useCurrentFrame();
  const titleIn = enter(frame, 10, 30);
  const copyIn = enter(frame, 20, 30);
  const metaIn = enter(frame, 42, 26);
  const rightIn = enter(frame, 24, 36);
  const titleLines = props.titleCard.title.split("\n");

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 112,
          top: 188,
          width: 880,
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 18}px)`,
        }}
      >
        <div
          style={{
            color: props.theme.accentColor,
            fontSize: 17,
            lineHeight: 1.2,
            fontWeight: 760,
          }}
        >
          {props.titleCard.eyebrow}
        </div>
        <div
          style={{
            marginTop: 30,
            color: props.theme.inkColor,
            fontSize: 76,
            lineHeight: 1.17,
            fontWeight: 790,
            whiteSpace: "pre-line",
          }}
        >
          {titleLines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 118,
          top: 548,
          width: 720,
          color: props.theme.mutedColor,
          fontSize: 26,
          lineHeight: 1.68,
          fontWeight: 470,
          opacity: copyIn,
          transform: `translateY(${(1 - copyIn) * 16}px)`,
        }}
      >
        {props.titleCard.subtitle}
      </div>
      <div
        style={{
          position: "absolute",
          left: 118,
          bottom: 132,
          display: "flex",
          gap: 12,
          opacity: metaIn,
        }}
      >
        {props.titleCard.meta.map((item, index) => (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "11px 15px",
              border: "1px solid rgba(22,24,29,0.15)",
              color: props.theme.inkColor,
              fontSize: 15,
              lineHeight: 1,
              fontWeight: 570,
            }}
          >
            <span style={{color: props.theme.accentColor, fontWeight: 760}}>
              0{index + 1}
            </span>
            {item}
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          right: 112,
          top: 174,
          width: 700,
          height: 650,
          display: "grid",
          gridTemplateRows: "1fr 1fr 1fr",
          borderTop: "2px solid #1B1D22",
          borderBottom: "2px solid #1B1D22",
          opacity: rightIn,
          transform: `translateX(${(1 - rightIn) * 22}px)`,
        }}
      >
        {props.chapters.slice(0, 3).map((chapter, index) => (
          <div
            key={chapter.id}
            style={{
              display: "grid",
              gridTemplateColumns: "78px 1fr",
              alignItems: "center",
              borderBottom:
                index < Math.min(3, props.chapters.length) - 1
                  ? "1px solid rgba(22,24,29,0.15)"
                  : "none",
            }}
          >
            <div
              style={{
                color: props.theme.accentColor,
                fontSize: 15,
                fontWeight: 760,
              }}
            >
              STEP {index + 1}
            </div>
            <div
              style={{
                color: props.theme.inkColor,
                fontSize: 29,
                lineHeight: 1.35,
                fontWeight: 690,
                whiteSpace: "pre-line",
              }}
            >
              {chapter.kicker.split("·")[1]?.trim() ?? chapter.title}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const RecapScene: React.FC<{
  props: TutorialScreenCaptureProps;
}> = ({props}) => {
  const frame = useCurrentFrame();
  const titleIn = enter(frame, 10, 26);
  const gridIn = enter(frame, 24, 30);
  const footerIn = enter(frame, 100, 28);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 115,
          top: 154,
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 16}px)`,
        }}
      >
        <div
          style={{
            color: props.theme.accentColor,
            fontSize: 17,
            lineHeight: 1.2,
            fontWeight: 760,
          }}
        >
          {props.recap.eyebrow}
        </div>
        <div
          style={{
            marginTop: 20,
            color: props.theme.inkColor,
            fontSize: 61,
            lineHeight: 1.2,
            fontWeight: 790,
          }}
        >
          {props.recap.title}
        </div>
        <div
          style={{
            marginTop: 18,
            color: props.theme.mutedColor,
            fontSize: 23,
            lineHeight: 1.55,
            fontWeight: 480,
          }}
        >
          {props.recap.subtitle}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 114,
          right: 114,
          top: 425,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 18,
          opacity: gridIn,
        }}
      >
        {props.recap.items.map((item, index) => {
          const itemIn = enter(frame, 32 + index * 10, 20);
          return (
            <div
              key={item.title}
              style={{
                minHeight: 180,
                padding: "24px 22px",
                borderTop: `4px solid ${index === 0 ? props.theme.accentColor : props.theme.inkColor}`,
                backgroundColor: "rgba(255,255,255,0.62)",
                opacity: itemIn,
                transform: `translateY(${(1 - itemIn) * 16}px)`,
              }}
            >
              <div
                style={{
                  color: props.theme.accentColor,
                  fontSize: 13,
                  lineHeight: 1,
                  fontWeight: 760,
                }}
              >
                0{index + 1}
              </div>
              <div
                style={{
                  marginTop: 22,
                  color: props.theme.inkColor,
                  fontSize: 25,
                  lineHeight: 1.35,
                  fontWeight: 700,
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  marginTop: 12,
                  color: props.theme.mutedColor,
                  fontSize: 16,
                  lineHeight: 1.55,
                }}
              >
                {item.detail}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 114,
          right: 114,
          bottom: 176,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: footerIn,
          transform: `translateY(${(1 - footerIn) * 16}px)`,
        }}
      >
        <div style={{height: 2, flex: 1, backgroundColor: props.theme.inkColor, opacity: 0.34}} />
        <div
          style={{
            color: props.theme.inkColor,
            fontSize: 20,
            lineHeight: 1.4,
            fontWeight: 620,
            textAlign: "center",
          }}
        >
          {props.recap.subtitleLine}
        </div>
        <div style={{height: 2, flex: 1, backgroundColor: props.theme.inkColor, opacity: 0.34}} />
      </div>
      <Subtitle
        text={props.recap.subtitleLine}
        inkColor={props.theme.inkColor}
        startFrame={86}
      />
    </AbsoluteFill>
  );
};

export const TutorialScreenCapture: React.FC<TutorialScreenCaptureProps> = (
  props,
) => {
  useNotoSansSc();

  const titleDuration = props.titleCard.durationInFrames;
  const chaptersDuration = props.chapters.reduce(
    (sum, chapter) => sum + chapter.durationInFrames,
    0,
  );
  let chapterStart = titleDuration;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: props.theme.canvasColor,
        color: props.theme.inkColor,
        fontFamily: "Noto Sans SC, Microsoft YaHei, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,24,29,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(22,24,29,0.035) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.55,
        }}
      />
      <TopAndBottomBands color={props.theme.bandColor} />
      <SeriesHeader
        seriesTitle={props.seriesTitle}
        episodeLabel={props.episodeLabel}
        inkColor={props.theme.inkColor}
      />

      <Sequence durationInFrames={titleDuration}>
        <FadeAtEnd durationInFrames={titleDuration}>
          <TitleCardScene props={props} />
        </FadeAtEnd>
      </Sequence>

      {props.chapters.map((chapter, index) => {
        const start = chapterStart;
        chapterStart += chapter.durationInFrames;

        return (
          <Sequence
            key={chapter.id}
            from={start}
            durationInFrames={chapter.durationInFrames}
          >
            <LessonChapter
              chapter={chapter}
              index={index}
              total={props.chapters.length}
              props={props}
            />
          </Sequence>
        );
      })}

      <Sequence
        from={titleDuration + chaptersDuration}
        durationInFrames={props.recap.durationInFrames}
      >
        <FadeAtEnd durationInFrames={props.recap.durationInFrames}>
          <RecapScene props={props} />
        </FadeAtEnd>
      </Sequence>
    </AbsoluteFill>
  );
};
