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
    pagesTen: string;
    template: string;
    prompt: string;
    generating: string;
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
  enableSfx: boolean;
  soundVolume: number;
  whooshPath: string;
  popPath: string;

  // ── 场景 2：选择工具 ───────────────────────────────
  toolAnnotation: AnnotationSpec;

  // ── 场景 3：设置页数 ───────────────────────────────
  pagesAnnotation: AnnotationSpec;
  /** 场景 3 指针是否指向「自动」选项（true）还是「10 页」（false） */
  pagesCursorOnAuto: boolean;

  // ── 场景 4：选择模板 ───────────────────────────────
  templateAnnotation: AnnotationSpec;

  // ── 场景 5：描述需求 ───────────────────────────────
  promptAnnotation: AnnotationSpec;

  // ── 场景 6：自动生成 ───────────────────────────────
  generationAnnotation: AnnotationSpec;
};
