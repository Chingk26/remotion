const {execFileSync} = require("child_process");

const FFMPEG =
  "C:/Users/68300419/WorkBuddy SEC/2026-11-24-12-58-28/iWorkMate-录制环境-1.2.0-20261124/motion/bin/ffmpeg.exe";

const X = 20;
const Y = 60;
const W = 220;
const H = 70;

const buf = execFileSync(
  FFMPEG,
  [
    "-v",
    "error",
    "-i",
    "E:/remotion/public/assets/iworkmate-ppt-tutorial/app-home.jpg",
    "-vf",
    `crop=${W}:${H}:${X}:${Y},format=rgb24`,
    "-f",
    "rawvideo",
    "-pix_fmt",
    "rgb24",
    "-",
  ],
  {maxBuffer: 16 * 1024 * 1024},
);

const px = (x, y) => [buf[(y * W + x) * 3], buf[(y * W + x) * 3 + 1], buf[(y * W + x) * 3 + 2]];

// 背景取样（右上角）
console.log("背景色:", px(W - 5, 3).join(","), px(W - 40, 3).join(","), px(5, 3).join(","));

const bg = px(W - 5, 3);
const isBg = (c) =>
  Math.abs(c[0] - bg[0]) < 12 && Math.abs(c[1] - bg[1]) < 12 && Math.abs(c[2] - bg[2]) < 12;

let minX = 1e9;
let maxX = -1e9;
let minY = 1e9;
let maxY = -1e9;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (!isBg(px(x, y))) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}
console.log("logo 边界(相对裁剪):", minX, maxX, minY, maxY);
console.log("logo 边界(原图):", minX + X, maxX + X, minY + Y, maxY + Y);
console.log("尺寸:", maxX - minX + 1, "x", maxY - minY + 1);
