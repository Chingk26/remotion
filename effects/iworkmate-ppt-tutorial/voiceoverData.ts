// 由 scripts/gen-voiceover-ts.py 生成，改动请同步改脚本
export type VoiceCue = {text: string; from: number; to: number};
export type VoiceSegment = {from: number; duration: number; src: string; cues: VoiceCue[]};

export const BGM_SRC = "assets/audio/vo/bgm.mp3";
export const BGM_VOLUME = 0.4;

export const VOICEOVER: VoiceSegment[] = [
  {
    from: 0,
    duration: 109,
    src: "assets/audio/vo/s1.mp3",
    cues: [
      {text: "用 iWorkMate，把需求变成 PPT。", from: 0, to: 104},
    ],
  },
  {
    from: 120,
    duration: 139,
    src: "assets/audio/vo/s2.mp3",
    cues: [
      {text: "第一步，在首页选择「演示」，进入演示文稿制作。", from: 120, to: 254},
    ],
  },
  {
    from: 300,
    duration: 138,
    src: "assets/audio/vo/s3.mp3",
    cues: [
      {text: "先把页数从「自动」改成十页，确定这次的篇幅。", from: 300, to: 433},
    ],
  },
  {
    from: 480,
    duration: 186,
    src: "assets/audio/vo/s4.mp3",
    cues: [
      {text: "再挑一个模板，让整套版式统一，", from: 480, to: 573},
      {text: "这里选上海电气新版汇报模板。", from: 574, to: 661},
    ],
  },
  {
    from: 690,
    duration: 259,
    src: "assets/audio/vo/s5.mp3",
    cues: [
      {text: "把需求一次说清楚：给谁看、要几页、每一页写什么。", from: 690, to: 846},
      {text: "数字要具体，最后补上排版要求。", from: 847, to: 944},
    ],
  },
  {
    from: 1050,
    duration: 173,
    src: "assets/audio/vo/s6.mp3",
    cues: [
      {text: "发送之后，助手会理解需求、拆好大纲，再一页一页生成。", from: 1050, to: 1218},
    ],
  },
  {
    from: 1350,
    duration: 143,
    src: "assets/audio/vo/s7.mp3",
    cues: [
      {text: "生成完成，得到一个可以下载的 PPTX 文件。", from: 1350, to: 1488},
    ],
  },
  {
    from: 1530,
    duration: 218,
    src: "assets/audio/vo/s8.mp3",
    cues: [
      {text: "打开检查一遍：页数对不对，模板风格统不统一，", from: 1530, to: 1668},
      {text: "图表和关键数字有没有错。", from: 1669, to: 1743},
    ],
  },
  {
    from: 1980,
    duration: 168,
    src: "assets/audio/vo/s9.mp3",
    cues: [
      {text: "确认没问题，导出可编辑的 PPTX，", from: 1980, to: 2088},
      {text: "就可以拿去汇报了。", from: 2089, to: 2143},
    ],
  },
];
