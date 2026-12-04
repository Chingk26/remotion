import asyncio
import json
import os
import sys

import edge_tts

OUT_DIR = r"E:/remotion/public/assets/audio/vo"
os.makedirs(OUT_DIR, exist_ok=True)

VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+6%"
PITCH = "+0Hz"

# (id, 场景起始秒, 场景时长秒, 文案)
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


async def synth(seg_id: str, text: str) -> str:
    path = os.path.join(OUT_DIR, f"{seg_id}.mp3")
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    await communicate.save(path)
    return path


async def main():
    meta = []
    for seg_id, start, length, text in SEGMENTS:
        path = await synth(seg_id, text)
        size = os.path.getsize(path)
        meta.append(
            {
                "id": seg_id,
                "start": start,
                "sceneLength": length,
                "text": text,
                "file": f"assets/audio/vo/{seg_id}.mp3",
                "bytes": size,
            }
        )
        print(f"{seg_id}: {size} bytes  ({text})")
    with open(r"E:/temp/vo-meta.json", "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)


asyncio.run(main())
