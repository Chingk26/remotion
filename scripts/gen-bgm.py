import math
import os
import struct
import wave

SR = 44100
DURATION = 76.0
OUT = r"E:/temp/bgm.wav"

# C - G/B - Am - F，每个和弦 19 秒
CHORDS = [
    [130.81, 196.00, 261.63, 329.63],  # C3 G3 C4 E4
    [123.47, 196.00, 246.94, 293.66],  # B2 G3 B3 D4
    [110.00, 164.81, 261.63, 329.63],  # A2 E3 C4 E4
    [87.31, 174.61, 220.00, 261.63],   # F2 F3 A3 C4
]
SEG = DURATION / len(CHORDS)


def envelope(t, length, attack=3.0, release=3.0):
    if t < attack:
        return t / attack
    if t > length - release:
        return max(0.0, (length - t) / release)
    return 1.0


frames = []
total = int(SR * DURATION)
buf = [0.0] * total

for ci, chord in enumerate(CHORDS):
    start = ci * SEG
    end = min(DURATION, start + SEG + 1.2)  # 轻微重叠，衔接更顺
    i0 = int(start * SR)
    i1 = int(end * SR)
    for i in range(i0, i1):
        t = i / SR - start
        env = envelope(t, end - start)
        trem = 1.0 + 0.06 * math.sin(2 * math.pi * 0.11 * t)
        sample = 0.0
        for k, f in enumerate(chord):
            # 每个音轻微失谐 + 不同相位，做合唱感
            for det in (-0.6, 0.6):
                sample += math.sin(2 * math.pi * (f + det) * (i / SR) + k) / (len(chord) * 2)
            # 二次谐波，增加一点亮度
            sample += 0.12 * math.sin(2 * math.pi * f * 2 * (i / SR) + k) / len(chord)
        buf[i] += sample * env * trem * 0.32

# 简单一阶低通，去掉刺耳的高频
alpha = 0.16
prev = 0.0
for i in range(total):
    prev = prev + alpha * (buf[i] - prev)
    buf[i] = prev

# 归一化到 -14 dBFS 左右，留足给解说的空间
peak = max(1e-9, max(abs(v) for v in buf))
gain = 0.2 / peak

with wave.open(OUT, "w") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    data = bytearray()
    for v in buf:
        s = int(max(-1.0, min(1.0, v * gain)) * 32767)
        data += struct.pack("<h", s)
    w.writeframes(bytes(data))

print("wrote", OUT, os.path.getsize(OUT), "bytes")
