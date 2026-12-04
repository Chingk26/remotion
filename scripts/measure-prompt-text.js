const {execFileSync} = require("child_process");

const FFMPEG =
  "C:/Users/68300419/WorkBuddy SEC/2026-11-24-12-58-28/iWorkMate-录制环境-1.2.0-20261124/motion/bin/ffmpeg.exe";

const CX = 442;
const CY = 150;
const CW = 876;
const CH = 700;

const buf = execFileSync(
  FFMPEG,
  [
    "-v",
    "error",
    "-i",
    "E:/remotion/public/assets/iworkmate-ppt-tutorial/app-prompt.jpg",
    "-vf",
    `crop=${CW}:${CH}:${CX}:${CY},format=gray`,
    "-f",
    "rawvideo",
    "-pix_fmt",
    "gray",
    "-",
  ],
  {maxBuffer: 64 * 1024 * 1024},
);

const px = (x, y) => buf[y * CW + x];
const DARK = 115;

const rows = [];
for (let y = 0; y < CH; y++) {
  let count = 0;
  for (let x = 0; x < CW; x++) {
    if (px(x, y) < DARK) count++;
  }
  rows.push(count);
}

const lines = [];
let start = -1;
for (let y = 0; y < CH; y++) {
  const isText = rows[y] > 6;
  if (isText && start === -1) start = y;
  if (!isText && start !== -1) {
    if (y - start > 5) lines.push([start + CY, y + CY]);
    start = -1;
  }
}

let minX = 1e9;
let maxX = -1e9;
for (const [y0, y1] of lines) {
  let lo = 1e9;
  let hi = -1e9;
  for (let y = y0 - CY; y < y1 - CY; y++) {
    for (let x = 0; x < CW; x++) {
      if (px(x, y) < DARK) {
        if (x < lo) lo = x;
        if (x > hi) hi = x;
      }
    }
  }
  const isTextRow = y0 > 220 && y1 < 700;
  if (isTextRow) {
    if (lo < minX) minX = lo;
    if (hi > maxX) maxX = hi;
  }
  console.log(
    `y ${String(y0).padStart(4)}..${String(y1).padEnd(4)}  x ${String(lo + CX).padStart(4)}..${String(hi + CX).padEnd(4)}  ${isTextRow ? "TEXT" : "-"}`,
  );
}

console.log("\n正文横向范围: x", minX + CX, "..", maxX + CX);
