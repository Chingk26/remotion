/**
 * tutorial-deck —— 幻灯片式教学视频模板
 *
 * 风格复刻自参考录屏（recording_20261130_164427.mp4，md5 7aca84e4…）：
 * 浅灰底、顶部面包屑 + 章节角标 + 进度线、小 kicker + 大粗标题、
 * 白色圆角卡片、关键词高亮（彩色字 / 色块 chip / 荧光笔 marker）、
 * 底部深色字幕条。默认文案是参考片内容的占位，请替换为自己的内容。
 */

export type DeckTone = "ink" | "orange" | "blue" | "green" | "purple" | "muted";

/** 富文本片段：tone 控制颜色，chip 给词加色块底，marker 加荧光笔横扫，strike 加删除线 */
export type DeckTextSegment = {
  text: string;
  tone?: DeckTone;
  chip?: "orange" | "blue";
  marker?: boolean;
  strike?: boolean;
};

export type DeckChapter = {
  /** 角标序号，如 "01" */
  index: string;
  /** 角标文字，如 "视频模型 vs Remotion" */
  label: string;
};

export type DeckPill = {
  icon?: string;
  segments: DeckTextSegment[];
};

export type TocCard = {
  /** staticFile 路径，如 "assets/tutorial-deck/card-01.jpg" */
  image: string;
  number: string;
  title: string;
  subtitle: string;
  /** 底部圆形图标的主题色 */
  color: string;
};

export type ListItem = {
  icon: string;
  label: string;
};

export type CompareCard = {
  icon: string;
  title: string;
  items: ListItem[];
  /** true = 强调卡（实色）；false = 弱化卡（半透明显示） */
  emphasis?: boolean;
};

type SceneBase = {
  durationInFrames: number;
  chapter: DeckChapter;
  /** 底部字幕条文字，留空则不显示 */
  subtitle?: string;
};

export type TitleSceneSpec = SceneBase & {
  type: "title";
  /** 主标题上方的一行小字（可含 chip 片段） */
  overtitle: DeckTextSegment[];
  /** 大标题（可含 tone 片段） */
  title: DeckTextSegment[];
  /** 标题下方的胶囊标签 */
  pills: DeckPill[];
};

export type ContentsSceneSpec = SceneBase & {
  type: "contents";
  kicker: string;
  title: DeckTextSegment[];
  lead: string;
  cards: TocCard[];
};

export type ContentSceneSpec = SceneBase & {
  type: "content";
  kicker: string;
  title: DeckTextSegment[];
  /** 左侧媒体图（staticFile 路径） */
  media: string;
  /** 媒体图左上角的悬浮标签 */
  mediaTag?: string;
  /** 媒体图上的浮标 chip */
  mediaChips?: {icon: string; label: string; dotColor: string}[];
  cardTitle: DeckTextSegment[];
  items: ListItem[];
};

export type CompareSceneSpec = SceneBase & {
  type: "compare";
  kicker: string;
  title: DeckTextSegment[];
  /** 卡片上方的浮动结论标签（小倾斜），留空不显示 */
  verdict?: string;
  cards: [CompareCard, CompareCard];
};

export type ClosingSceneSpec = SceneBase & {
  type: "closing";
  /** 顶部居中小标题 */
  heading: string;
  cards: TocCard[];
  cta: DeckTextSegment[];
};

export type DeckSceneSpec =
  | TitleSceneSpec
  | ContentsSceneSpec
  | ContentSceneSpec
  | CompareSceneSpec
  | ClosingSceneSpec;

export type TutorialDeckProps = {
  /** 左上角系列名（粗体部分） */
  seriesTitle: string;
  /** 左上角系列名（灰色部分，"/" 之后） */
  seriesSubtitle: string;
  scenes: DeckSceneSpec[];
};

export const DECK_COLORS = {
  bg: "#F4F6FA",
  ink: "#232A3D",
  body: "#454D63",
  muted: "#98A0B3",
  faint: "#B9C0CF",
  accent: "#4C6BD9",
  kicker: "#7C8DB5",
  orange: "#E8864B",
  green: "#2F9E62",
  purple: "#7B5CDB",
  red: "#DE5252",
  marker: "#FFE194",
  card: "#FFFFFF",
  track: "#E4E8F1",
  pillBg: "#2B3244",
  chipOrangeBg: "#FDEADD",
  chipOrangeText: "#D8722C",
  chipBlueBg: "#E3EAFA",
  chipBlueText: "#4C6BD9",
};

export const tutorialDeckDefaults: TutorialDeckProps = {
  seriesTitle: "REMOTION 教程",
  seriesSubtitle: "从探索到制作",
  scenes: [
    {
      type: "title",
      durationInFrames: 90,
      chapter: {index: "00", label: "开场"},
      subtitle: "没有什么一个 Skill 搞定",
      overtitle: [
        {text: "一期很 "},
        {text: "朴素", chip: "orange"},
        {text: " 也很 "},
        {text: "啰嗦", chip: "blue"},
        {text: " 的"},
      ],
      title: [{text: "Remotion "}, {text: "教程", tone: "orange"}],
      pills: [
        {icon: "✦", segments: [{text: "一个 Skill 搞定", strike: true}]},
        {icon: "❝", segments: [{text: "一句话就能做出来"}]},
      ],
    },
    {
      type: "contents",
      durationInFrames: 150,
      chapter: {index: "00", label: "开场"},
      subtitle: "其实就藏在各个环节里",
      kicker: "CONTENTS",
      title: [{text: "这期内容，分成四个部分"}],
      lead: "很多问题的答案，就藏在各个环节里",
      cards: [
        {
          image: "assets/tutorial-deck/card-01.jpg",
          number: "01",
          title: "视频模型 vs Remotion",
          subtitle: "有什么区别？",
          color: "#E8864B",
        },
        {
          image: "assets/tutorial-deck/card-02.jpg",
          number: "02",
          title: "不同模型与 Agent",
          subtitle: "能力和局限",
          color: "#4C6BD9",
        },
        {
          image: "assets/tutorial-deck/card-03.jpg",
          number: "03",
          title: "动画制作前的准备",
          subtitle: "Skills · 环境依赖 · 项目搭建",
          color: "#2F9E62",
        },
        {
          image: "assets/tutorial-deck/card-04.jpg",
          number: "04",
          title: "动画制作过程拆解",
          subtitle: "方案探索 · 制作方法",
          color: "#7B5CDB",
        },
      ],
    },
    {
      type: "content",
      durationInFrames: 150,
      chapter: {index: "01", label: "视频模型 vs Remotion"},
      subtitle: "音符位置和动画轨迹高度同步",
      kicker: "CASE",
      title: [{text: "音乐动画，"}, {text: "难在哪里", tone: "blue"}],
      media: "assets/tutorial-deck/media-notes.jpg",
      mediaTag: "♫ 音符跳跃 · Remotion",
      mediaChips: [
        {icon: "●", label: "右手声部", dotColor: "#4C6BD9"},
        {icon: "●", label: "左手声部", dotColor: "#E8864B"},
      ],
      cardTitle: [{text: "三件事，必须"}, {text: "高度同步", marker: true}],
      items: [
        {icon: "♫", label: "音乐节奏"},
        {icon: "♡", label: "音符位置"},
        {icon: "↝", label: "动画轨迹"},
      ],
    },
    {
      type: "compare",
      durationInFrames: 150,
      chapter: {index: "04", label: "动画制作 · 接入地图数据"},
      subtitle: "其实 Web 服务就够用了",
      kicker: "区别",
      title: [{text: "Web 服务 vs JS API"}],
      verdict: "✓ Web 服务就够用了",
      cards: [
        {
          icon: "▤",
          title: "Web 服务",
          emphasis: true,
          items: [
            {icon: "◉", label: "地理数据：经纬度 / 路线"},
            {icon: "▦", label: "静态地图图片"},
          ],
        },
        {
          icon: "❖",
          title: "JS API",
          emphasis: false,
          items: [
            {icon: "✧", label: "网页里加载交互式地图"},
            {icon: "▣", label: "拖拽、缩放、点击"},
          ],
        },
      ],
    },
    {
      type: "closing",
      durationInFrames: 120,
      chapter: {index: "05", label: "结尾"},
      subtitle: "也欢迎提出来",
      heading: "REMOTION 教程 · 从探索到制作",
      cards: [
        {
          image: "assets/tutorial-deck/card-01.jpg",
          number: "01",
          title: "视频模型 vs Remotion",
          subtitle: "",
          color: "#E8864B",
        },
        {
          image: "assets/tutorial-deck/card-02.jpg",
          number: "02",
          title: "不同模型与 Agent",
          subtitle: "",
          color: "#4C6BD9",
        },
        {
          image: "assets/tutorial-deck/card-03.jpg",
          number: "03",
          title: "动画制作前的准备",
          subtitle: "",
          color: "#2F9E62",
        },
        {
          image: "assets/tutorial-deck/card-04.jpg",
          number: "04",
          title: "动画制作过程拆解",
          subtitle: "",
          color: "#7B5CDB",
        },
      ],
      cta: [
        {text: "还有想探讨的？ "},
        {text: "欢迎提出来", tone: "purple"},
      ],
    },
  ],
};
