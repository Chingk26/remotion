import json
import re
import subprocess

FFMPEG = (
    "C:/Users/68300419/WorkBuddy SEC/2026-11-24-12-58-28/"
    "iWorkMate-录制环境-1.2.0-20261124/motion/bin/ffmpeg.exe"
)
FPS = 30

SEGMENTS = [
    ("s1", 0.0, 4.0, "用 iWorkMate，把需求变成 PPT。"),
    ("s2", 4.0, 6.0, "第一步，在首页选择「演示」，进入演示文稿制作。"),
    ("s3", 10.0, 6.0, "先把页数从「自动」改成十页，确定这次的篇幅。"),
    ("s4", 16.0, 7.0, "再挑一个模板，让整套版式统一，这里选上海电气新版汇报模板。"),
    ("s5", 23.0, 12.0, "把需求一次说清楚：给谁看、要几页、每一页写什么。数字要具体，最后补上排版要求。"),
    ("s6", 35.0, 10.0, "发送之后，助手会理解需求、拆好大纲，再一页一页生成。"),
    ("s7", 45.0, 6.0, "生成完成，得到一个可以下载的 PPTX 文件。"),
    ("s8", 51.0, 15.0, "打开检查一遍：页数对不对，模板风格统不统一，图表和关键数字有没有错。"),
    ("s9", 66.0, 10.0, "确认没问题，导出可编辑的 PPTX，就可以拿去汇报了。"),
]


def duration(path: str) -> float:
    out = subprocess.run([FFMPEG, "-i", path], capture_output=True, text=True, errors="ignore").stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", out)
    h, mi, s = int(m.group(1)), int(m.group(2)), float(m.group(3))
    return h * 3600 + mi * 60 + s


def split_cues(text: str):
    """按句号断句；单句过长时在中间最接近的逗号处断成两行。"""
    sentences = [p.strip() for p in re.split(r"(?<=[。！？])", text) if p.strip()]
    cues = []
    for sentence in sentences:
        if len(sentence) <= 26:
            cues.append(sentence)
            continue
        cut = None
        mid = len(sentence) / 2
        for m in re.finditer(r"[，、：]", sentence):
            if cut is None or abs(m.start() - mid) < abs(cut - mid):
                cut = m.start()
        if cut is None:
            cues.append(sentence)
        else:
            cues.append(sentence[: cut + 1].strip())
            cues.append(sentence[cut + 1 :].strip())
    return cues or [text]


lines = []
for seg_id, start, scene_len, text in SEGMENTS:
    path = f"E:/remotion/public/assets/audio/vo/{seg_id}.mp3"
    dur = duration(path)
    assert dur <= scene_len + 0.3, f"{seg_id} 超出场景长度 {dur} > {scene_len}"
    cues = split_cues(text)
    total_chars = sum(len(c) for c in cues)
    t = start
    cue_objs = []
    for c in cues:
        share = dur * len(c) / total_chars
        cue_objs.append(
            {
                "text": c,
                "from": round(t * FPS),
                "to": round((t + share) * FPS) - 1,
            }
        )
        t += share
    lines.append(
        {
            "from": round(start * FPS),
            "duration": round(dur * FPS) + 4,
            "src": f"assets/audio/vo/{seg_id}.mp3",
            "cues": cue_objs,
        }
    )

ts = "// 由 scripts/gen-voiceover-ts.py 生成，改动请同步改脚本\n"
ts += "export type VoiceCue = {text: string; from: number; to: number};\n"
ts += "export type VoiceSegment = {from: number; duration: number; src: string; cues: VoiceCue[]};\n\n"
ts += 'export const BGM_SRC = "assets/audio/vo/bgm.mp3";\n'
ts += "export const BGM_VOLUME = 0.4;\n\n"
ts += "export const VOICEOVER: VoiceSegment[] = [\n"
for l in lines:
    ts += "  {\n"
    ts += f'    from: {l["from"]},\n    duration: {l["duration"]},\n    src: "{l["src"]}",\n'
    ts += "    cues: [\n"
    for c in l["cues"]:
        ts += f'      {{text: "{c["text"]}", from: {c["from"]}, to: {c["to"]}}},\n'
    ts += "    ],\n  },\n"
ts += "];\n"

with open(r"E:/remotion/effects/iworkmate-ppt-tutorial/voiceoverData.ts", "w", encoding="utf-8") as f:
    f.write(ts)

print(ts[:400])
print("...")
print("segments:", len(lines), "cues:", sum(len(l["cues"]) for l in lines))
