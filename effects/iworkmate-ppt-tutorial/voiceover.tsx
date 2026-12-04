import React from "react";
import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from "remotion";
import {BGM_SRC, BGM_VOLUME, VOICEOVER} from "./voiceoverData";

/** 背景音乐 + 分场景解说音轨 */
export const VoiceoverLayer: React.FC = () => (
  <>
    <Audio src={staticFile(BGM_SRC)} volume={BGM_VOLUME} />
    {VOICEOVER.map((segment) => (
      <Sequence key={segment.src} from={segment.from} durationInFrames={segment.duration}>
        <Audio src={staticFile(segment.src)} volume={1} />
      </Sequence>
    ))}
  </>
);

const ALL_CUES = VOICEOVER.flatMap((segment) => segment.cues);

/** 底部字幕：跟着解说逐句出现 */
export const SubtitleLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = ALL_CUES.find((item) => frame >= item.from && frame <= item.to);

  if (!cue) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "flex-end",
        paddingBottom: 24,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          padding: "12px 28px",
          borderRadius: 11,
          backgroundColor: "rgba(20,30,50,0.80)",
          color: "#FFFFFF",
          fontSize: 30,
          lineHeight: 1.35,
          fontWeight: 600,
          letterSpacing: 0.3,
          boxShadow: "0 12px 30px rgba(15,26,52,0.22)",
          whiteSpace: "pre-wrap",
          textAlign: "center",
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
