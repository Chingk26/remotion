export type IworkmateTutorialStep = {
  shortTitle: string;
  eyebrow: string;
  title: string;
  description: string;
};

/** 标注框与指针的位置参数（均为占画布百分比） */
export type AnnotationSpec = {
  /** 标注框左上角 x 坐标（%） */
  x: number;
  /** 标注框左上角 y 坐标（%） */
  y: number;
  /** 标注框宽度（%） */
  width: number;
  /** 标注框高度（%） */
  height: number;
  /** 标注框第几帧开始显示 */
  from: number;
  /** 标注框第几帧消失（可选，不填则全程显示） */
  to?: number;
  /** 标注框上的文字标签（可选） */
  label?: string;
  /** 标签贴哪一侧（默认左上；贴右侧可避开上方文字） */
  labelAlign?: "left" | "right";
  /** 指针目标 x 坐标（%） */
  cursorX: number;
  /** 指针目标 y 坐标（%） */
  cursorY: number;
  /** 指针几帧后开始移动 */
  cursorStart: number;
  /** 指针几帧后到达目标 */
  cursorEnd: number;
  /** 指针几帧后点击 */
  cursorClick: number;
};

export type IworkmatePptTutorialProps = {
  productName: string;
  videoTitle: string;
  videoSubtitle: string;
  closingTitle: string;
  closingSubtitle: string;
  steps: IworkmateTutorialStep[];
  images: {
    home: string;
    pagesAuto: string;
    pagesMenu: string;
    pagesTen: string;
    template: string;
    prompt: string;
    generating: string;
    editor: string;
    cover: string;
    data: string;
  };
  accentColor: string;
  secondaryColor: string;
  textColor: string;
  mutedColor: string;
  backgroundColor: string;
  cameraIntensity: number;
  showPointer: boolean;
  /** 场景 5「描述需求」的放大讲解样式：推镜特写 / 抽卡放大 */
  promptZoom: "camera" | "card";
  enableSfx: boolean;
  /** 解说配音 + BGM */
  enableVoiceover: boolean;
  /** 底部字幕 */
  enableSubtitles: boolean;
  soundVolume: number;
  whooshPath: string;
  popPath: string;

  // ── 场景 2：选择工具 ───────────────────────────────
  toolAnnotation: AnnotationSpec;

  // ── 场景 3：设置页数 ───────────────────────────────
  pagesAnnotation: AnnotationSpec;

  // ── 场景 4：选择模板 ───────────────────────────────
  templateAnnotation: AnnotationSpec;

  // ── 场景 5：描述需求 ───────────────────────────────
  promptAnnotation: AnnotationSpec;

  // ── 场景 6：自动生成 ───────────────────────────────
  generationAnnotation: AnnotationSpec;

  // ── 场景 7：生成结果 ───────────────────────────────
  resultAnnotation: AnnotationSpec;
};

/**
 * 原版 iWorkMate PPT 教学视频的内容预设。
 *
 * 参考素材：C:\Users\68300419\WorkBuddy SEC\2026-11-30-16-35-37\recording_20261130_164427.mp4
 * 的原始成片 506742100.mp4（1280×720 / 30fps / 2100 帧 / 70 秒）。
 * 文案、章节顺序、界面截图与标注位置均按该原片还原。
 */
export const iworkmatePptTutorialDefaults: IworkmatePptTutorialProps = {
  productName: "iWorkMate",
  videoTitle: "用 iWorkMate\n把需求变成 PPT",
  videoSubtitle: "从选择演示工具，到检查导出，\n完整走一遍真实操作流程。",
  closingTitle: "从需求到 PPT，完整走一遍",
  closingSubtitle:
    "选择演示、设定页数与模板、描述需求，最后生成、检查并导出可编辑 PPTX。",
  steps: [
    {
      shortTitle: "开场",
      eyebrow: "PPT 制作 · 完整教学",
      title: "用 iWorkMate\n把需求变成 PPT",
      description: "从选择演示工具，到检查导出，\n完整走一遍真实操作流程。",
    },
    {
      shortTitle: "选择演示",
      eyebrow: "SELECT TOOL",
      title: "选择「演示」\n开始制作",
      description: "从首页的新建区域选择「演示」，进入演\n示文稿制作。",
    },
    {
      shortTitle: "设定页数",
      eyebrow: "SET PAGE COUNT",
      title: "把页数\n设为 10 页",
      description: "点击页数，将「自动」调整为「10\n页」，先确定汇报篇幅。",
    },
    {
      shortTitle: "选择模板",
      eyebrow: "CHOOSE TEMPLATE",
      title: "选择本次\n汇报模板",
      description: "在模板列表中选择「上海电气新版汇\n报模板」，统一整套版式。",
    },
    {
      shortTitle: "描述需求",
      eyebrow: "DESCRIBING YOUR NEEDS",
      title: "把需求\n一次说清楚",
      description: "说明汇报对象、10 页结构、关键数据和\n指标要求，再发送需求。",
    },
    {
      shortTitle: "自动生成",
      eyebrow: "GENERATE",
      title: "发送后，\n自动生成",
      description: "助手会理解需求、拆分大纲、配置图表\n并逐页生成，最后进入检查。",
    },
    {
      shortTitle: "生成结果",
      eyebrow: "GENERATED RESULT",
      title: "生成完成，\n得到 PPTX 文件",
      description: "助手输出结构说明与检查结果，\n并生成可下载的 PPTX 文件。",
    },
    {
      shortTitle: "检查结果",
      eyebrow: "REVIEW THE RESULT",
      title: "检查封面、图表和数据",
      description: "生成完成后，检查页数、模板风格、图表和关键数字。",
    },
    {
      shortTitle: "导出可编辑 PPTX",
      eyebrow: "EXPORT",
      title: "检查无误后，导出可编辑 PPTX",
      description: "下载后可以继续修改，用于正式汇报。",
    },
  ],
  images: {
    home: "assets/iworkmate-ppt-tutorial/app-home.jpg",
    pagesAuto: "assets/iworkmate-ppt-tutorial/app-pages-closed.jpg",
    pagesMenu: "assets/iworkmate-ppt-tutorial/app-pages-menu.jpg",
    pagesTen: "assets/iworkmate-ppt-tutorial/app-pages-ten.jpg",
    template: "assets/iworkmate-ppt-tutorial/app-template.jpg",
    prompt: "assets/iworkmate-ppt-tutorial/app-prompt.jpg",
    generating: "assets/iworkmate-ppt-tutorial/app-generate.jpg",
    editor: "assets/iworkmate-ppt-tutorial/app-editor.jpg",
    cover: "assets/iworkmate-ppt-tutorial/slide-cover.jpg",
    data: "assets/iworkmate-ppt-tutorial/slide-chart.jpg",
  },
  accentColor: "#3157D5",
  secondaryColor: "#49A98C",
  textColor: "#17233F",
  mutedColor: "#64718B",
  backgroundColor: "#F5F7FC",
  cameraIntensity: 1,
  showPointer: true,
  promptZoom: "camera",
  enableSfx: true,
  enableVoiceover: true,
  enableSubtitles: true,
  soundVolume: 0.8,
  whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
  popPath: "assets/audio/sfx/explainer-light-pop.mp3",

  // ── 场景 2：选择工具 ───────────────────────────────
  // 坐标以新实机首页（1920×1128）为基准标定：「演示」按钮 x603-731 y590-639
  toolAnnotation: {
    x: 31.0,
    y: 51.8,
    width: 7.4,
    height: 5.2,
    from: 48,
    label: "选择演示工具",
    cursorX: 34.7,
    cursorY: 54.4,
    cursorStart: 24,
    cursorEnd: 70,
    cursorClick: 76,
  },

  // ── 场景 3：设置页数 ───────────────────────────────
  // 「页数」chip x436-591 y399-439
  pagesAnnotation: {
    x: 22.3,
    y: 34.8,
    width: 8.5,
    height: 4.6,
    from: 28,
    label: "点击页数，再选 10 页",
    cursorX: 26.7,
    cursorY: 37.1,
    cursorStart: 18,
    cursorEnd: 56,
    cursorClick: 66,
  },

  // ── 场景 4：选择模板 ───────────────────────────────
  // 「模板」chip x616-767 y399-439
  templateAnnotation: {
    x: 31.6,
    y: 34.8,
    width: 8.8,
    height: 4.6,
    from: 42,
    label: "点击模板",
    cursorX: 36.0,
    cursorY: 37.1,
    cursorStart: 24,
    cursorEnd: 86,
    cursorClick: 101,
  },

  // ── 场景 5：描述需求 ───────────────────────────────
  // 输入卡片整体 x413-1360 y181-781（含合成浮层底部工具行）
  promptAnnotation: {
    x: 21.0,
    y: 15.5,
    width: 50.5,
    height: 59.0,
    from: 24,
    to: 276,
    label: "一次性写需求",
    cursorX: 67.2,
    cursorY: 69.0,
    cursorStart: 205,
    cursorEnd: 275,
    cursorClick: 284,
  },

  // ── 场景 6：自动生成 ───────────────────────────────
  // 实机生成截图（653Z）中「个人助理·开始制版」回复块 x500-1038 y660-835
  generationAnnotation: {
    x: 26.0,
    y: 58.5,
    width: 28.0,
    height: 15.5,
    from: 32,
    label: "自动生成过程",
    cursorX: 0,
    cursorY: 0,
    cursorStart: 9999,
    cursorEnd: 9999,
    cursorClick: 9999,
  },

  // ── 场景 7：生成结果 ───────────────────────────────
  // 实机完成截图（658Z）中 PPTX 文件卡 x455-1682 y761-855，下载按钮中心 (1682,810)
  resultAnnotation: {
    x: 23.7,
    y: 67.5,
    width: 63.9,
    height: 8.3,
    from: 40,
    label: "生成完成，可下载",
    labelAlign: "right",
    cursorX: 87.6,
    cursorY: 71.8,
    cursorStart: 60,
    cursorEnd: 120,
    cursorClick: 128,
  },
};
