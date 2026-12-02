export type TutorialCallout = {
  /** Left/top position and size as percentages of the screenshot stage. */
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  from: number;
  to?: number;
  cursor?: {
    x: number;
    y: number;
    from: number;
    to: number;
    clickAt?: number;
  };
};

export type TutorialChapter = {
  id: string;
  durationInFrames: number;
  kicker: string;
  title: string;
  body: string;
  subtitle: string;
  imagePath: string;
  imageAlt?: string;
  imageLabel?: string;
  bullets?: string[];
  callout?: TutorialCallout;
};

export type TutorialTitleCard = {
  durationInFrames: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: string[];
};

export type TutorialRecapItem = {
  title: string;
  detail: string;
};

export type TutorialRecap = {
  durationInFrames: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  subtitleLine: string;
  items: TutorialRecapItem[];
};

export type TutorialScreenCaptureTheme = {
  canvasColor: string;
  inkColor: string;
  mutedColor: string;
  accentColor: string;
  highlightColor: string;
  bandColor: string;
};

export type TutorialScreenCaptureProps = {
  seriesTitle: string;
  episodeLabel: string;
  titleCard: TutorialTitleCard;
  chapters: TutorialChapter[];
  recap: TutorialRecap;
  theme: TutorialScreenCaptureTheme;
};

export const tutorialScreenCaptureDefaults: TutorialScreenCaptureProps = {
  seriesTitle: "REMOTION 教程 / 从想到制作",
  episodeLabel: "04 / 录屏讲解",
  titleCard: {
    durationInFrames: 180,
    eyebrow: "A SIMPLE, PRACTICAL TUTORIAL",
    title: "从想法到作品\n制作你自己的教学视频",
    subtitle:
      "不追求华丽的包装，先把一个真实流程讲清楚。模板保留参考视频的版式、节奏和录屏展示方式。",
    meta: ["真实录屏", "左侧讲解", "底部旁白"],
  },
  chapters: [
    {
      id: "prepare",
      durationInFrames: 270,
      kicker: "STEP 1 · PREPARE",
      title: "先写下这段教程\n真正要解决的问题",
      body:
        "不要从界面开始讲。先用一句话说明观众看完能完成什么，再把过程拆成可以逐段录制的操作。",
      subtitle: "把目标写清楚，后面的录屏和旁白就不会散。",
      bullets: ["一句话目标", "拆出操作顺序", "只保留必要步骤"],
      imagePath: "assets/demo/tutorial-screen.svg",
      imageAlt: "教程界面的中性色录屏占位图",
      imageLabel: "WORKSPACE / GUIDE",
      callout: {
        x: 4,
        y: 16,
        width: 29,
        height: 68,
        label: "先列出任务",
        from: 54,
        cursor: {x: 22, y: 43, from: 24, to: 58, clickAt: 68},
      },
    },
    {
      id: "demonstrate",
      durationInFrames: 270,
      kicker: "STEP 2 · DEMONSTRATE",
      title: "让操作画面\n承担大部分信息",
      body:
        "左侧只留下当前步骤需要知道的说明。右侧放大真实界面，通过标注、聚焦和光标引导视线。",
      subtitle: "讲一步，做一步；画面负责证明，文字负责解释。",
      bullets: ["聚焦当前区域", "一次只讲一个动作", "旁白短于正文"],
      imagePath: "assets/demo/tutorial-screen.svg",
      imageAlt: "教程界面中的代码编辑区域",
      imageLabel: "WORKSPACE / BUILD",
      callout: {
        x: 40,
        y: 18,
        width: 51,
        height: 57,
        label: "展示关键操作",
        from: 48,
        cursor: {x: 72, y: 55, from: 24, to: 64, clickAt: 74},
      },
    },
    {
      id: "review",
      durationInFrames: 270,
      kicker: "STEP 3 · REVIEW",
      title: "在结果出现后\n停一下，再解释",
      body:
        "结果刚生成时不要立刻切走。给观众半拍到一秒看清变化，再用一句话指出应该检查的地方。",
      subtitle: "结果画面要停稳，观众才能把操作和结果对应起来。",
      bullets: ["保留结果停顿", "指出检查位置", "避免连续切屏"],
      imagePath: "assets/demo/tutorial-screen.svg",
      imageAlt: "教程界面的预览和结果区域",
      imageLabel: "WORKSPACE / PREVIEW",
      callout: {
        x: 61,
        y: 18,
        width: 35,
        height: 65,
        label: "检查生成结果",
        from: 58,
        cursor: {x: 80, y: 50, from: 28, to: 70, clickAt: 80},
      },
    },
    {
      id: "finish",
      durationInFrames: 270,
      kicker: "STEP 4 · FINISH",
      title: "把收尾也做得克制\n只留下下一步",
      body:
        "最后的回顾不需要重新讲完整流程。重复四个关键动作，告诉观众可以用同一套方法继续做自己的内容。",
      subtitle: "讲清楚方法，就可以结束；不要留下录屏软件或桌面的尾巴。",
      bullets: ["回顾关键动作", "给出下一次入口", "保留干净尾帧"],
      imagePath: "assets/demo/tutorial-screen.svg",
      imageAlt: "教程界面的最终完成状态",
      imageLabel: "WORKSPACE / EXPORT",
      callout: {
        x: 39,
        y: 60,
        width: 55,
        height: 20,
        label: "完成并回到起点",
        from: 60,
        cursor: {x: 68, y: 70, from: 30, to: 68, clickAt: 80},
      },
    },
  ],
  recap: {
    durationInFrames: 300,
    eyebrow: "WORKFLOW COMPLETE",
    title: "整个过程其实很朴素",
    subtitle: "明确目标、展示操作、停稳结果、干净收尾。",
    subtitleLine: "换掉截图和文案，这就是一套可以反复使用的教学模板。",
    items: [
      {title: "写目标", detail: "先定义观众看完能完成什么"},
      {title: "拆步骤", detail: "每段只保留一个核心动作"},
      {title: "做引导", detail: "用聚焦、标注和光标说明重点"},
      {title: "收回尾", detail: "在结果讲清楚后立刻结束"},
    ],
  },
  theme: {
    canvasColor: "#F2F3F8",
    inkColor: "#16181D",
    mutedColor: "#666A73",
    accentColor: "#C95032",
    highlightColor: "#E4B84B",
    bandColor: "#08090B",
  },
};
