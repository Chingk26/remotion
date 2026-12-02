import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { TitleIconReveal } from "../effects/title-icon-reveal";
import { TextLinesReveal } from "../effects/text-lines-reveal";
import { ImageTitleReveal } from "../effects/image-title-reveal";
import { LowerThirdReveal } from "../effects/lower-third-reveal";
import { LogoOutroReveal } from "../effects/logo-outro-reveal";
import { LayeredCardScene } from "../effects/layered-card-scene";
import { LayeredLogoScene } from "../effects/layered-logo-scene";
import { LayeredGalleryScene } from "../effects/layered-gallery-scene";
import { LayeredTypeScene } from "../effects/layered-type-scene";
import { ObsidianGoldLogo } from "../effects/obsidian-gold-logo";
import { ArtDecoTitle } from "../effects/art-deco-title";
import { GoldFrameGallery } from "../effects/gold-frame-gallery";
import { IworkmatePptTutorial } from "../effects/iworkmate-ppt-tutorial";
import {
  TutorialScreenCapture,
  tutorialScreenCaptureDefaults,
} from "../effects/tutorial-screen-capture";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />
      <Folder name="Custom-Effects">
        <Composition
          id="TitleIconReveal"
          component={TitleIconReveal}
          durationInFrames={120}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "让创意，持续生长",
            subtitle: "把代码、素材和动效，沉淀成可复用的创作能力",
            eyebrow: "REMOTION EFFECTS LIBRARY",
            iconPath: "assets/icons/lucide/sparkles.svg",
            backgroundPath: "assets/images/stock/gradient-light-codioful.jpg",
            titleColor: "#17324D",
            subtitleColor: "#486581",
            accentColor: "#176B63",
            backgroundColor: "#F4FAF8",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="TextLinesReveal"
          component={TextLinesReveal}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            kicker: "REMOTION EFFECTS LIBRARY",
            lines: ["把灵感，写成画面", "让重点，逐行出现", "将创意，沉淀为模板"],
            footer: "TEXT · LINES · REVEAL",
            textColor: "#F2F7F5",
            mutedColor: "#9AB7B1",
            accentColor: "#72E0C2",
            backgroundColor: "#102625",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="ImageTitleReveal"
          component={ImageTitleReveal}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "让好创意，\n一眼被看见",
            subtitle: "用图片建立情绪，用标题留下记忆",
            eyebrow: "IMAGE TITLE COVER",
            imagePath: "assets/images/stock/paper-layers-valentin-ivantsov.jpg",
            imageAlt: "橙黄色抽象纸张层叠背景",
            caption: "FORM / COLOR / COMPOSITION",
            titleColor: "#30251F",
            subtitleColor: "#75685F",
            accentColor: "#D95735",
            backgroundColor: "#F6F1E8",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="LowerThirdReveal"
          component={LowerThirdReveal}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            name: "林一帆",
            role: "创意导演 · MOTION DESIGNER",
            initials: "LY",
            quote: "让每一帧，都有存在的理由",
            backgroundPath: "assets/images/stock/workspace-pramod-tiwari.jpg",
            backgroundColor: "#101819",
            cardColor: "#102625",
            textColor: "#F2F7F5",
            mutedColor: "#A5BBB7",
            accentColor: "#72E0C2",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="LogoOutroReveal"
          component={LogoOutroReveal}
          durationInFrames={120}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoPath: "assets/icons/lucide/layers.svg",
            brandName: "REMOTION EFFECTS",
            tagline: "CREATE ONCE · REUSE ALWAYS",
            closingText: "让每一个创意，都能反复生长",
            textColor: "#F2F7F5",
            mutedColor: "#9AB7B1",
            accentColor: "#72E0C2",
            backgroundColor: "#102625",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="LayeredCardScene"
          component={LayeredCardScene}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            eyebrow: "2.5D LAYERED MOTION",
            title: "让界面，拥有空间",
            footer: "DEPTH / PARALLAX / CAMERA",
            backgroundPath: "assets/motion-2-5d/backgrounds/pastel-geometric-steve-johnson.jpg",
            primaryCardPath: "assets/motion-2-5d/cards/image-title-reveal-090.png",
            secondaryCardPath: "assets/motion-2-5d/cards/text-lines-reveal-090.png",
            tertiaryCardPath: "assets/motion-2-5d/cards/logo-outro-reveal-090.png",
            iconPaths: [
              "assets/motion-2-5d/foreground/sparkles.svg",
              "assets/motion-2-5d/foreground/layers.svg",
              "assets/motion-2-5d/foreground/palette.svg",
            ],
            textColor: "#30251F",
            mutedColor: "#75685F",
            accentColor: "#D95735",
            backgroundColor: "#F6F1E8",
            cameraIntensity: 1,
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="LayeredLogoScene"
          component={LayeredLogoScene}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoPath: "assets/motion-2-5d/foreground/layers.svg",
            brandName: "REMOTION EFFECTS",
            tagline: "DEPTH IN EVERY LAYER",
            closingText: "让品牌，在空间里落定",
            textColor: "#F2F7F5",
            mutedColor: "#9AB7B1",
            accentColor: "#72E0C2",
            backgroundColor: "#102625",
            cameraIntensity: 1,
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="LayeredGalleryScene"
          component={LayeredGalleryScene}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            eyebrow: "2.5D IMAGE WALL",
            title: "让画面，彼此有距离",
            footer: "FORM / LIGHT / SPACE",
            backgroundPath: "assets/motion-2-5d/backgrounds/pastel-pink-gray-steve-johnson.jpg",
            imagePaths: [
              "assets/images/stock/paper-layers-valentin-ivantsov.jpg",
              "assets/images/stock/workspace-pramod-tiwari.jpg",
              "assets/motion-2-5d/backgrounds/futuristic-pastel-steve-johnson.jpg",
              "assets/motion-2-5d/backgrounds/pastel-pink-gray-steve-johnson.jpg",
            ],
            textColor: "#30251F",
            mutedColor: "#75685F",
            accentColor: "#D95735",
            backgroundColor: "#F6F1E8",
            cameraIntensity: 1,
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="LayeredTypeScene"
          component={LayeredTypeScene}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            eyebrow: "2.5D TYPE SPACE",
            titleLines: ["把想法", "变成画面"],
            backgroundWord: "CREATE",
            footer: "TYPE / DEPTH / RHYTHM",
            iconPaths: [
              "assets/motion-2-5d/foreground/sparkles.svg",
              "assets/motion-2-5d/foreground/code.svg",
            ],
            textColor: "#F2F7F5",
            mutedColor: "#9AB7B1",
            accentColor: "#72E0C2",
            backgroundColor: "#102625",
            cameraIntensity: 1,
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
          }}
        />
        <Composition
          id="ObsidianGoldLogo"
          component={ObsidianGoldLogo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoPath: "assets/motion-2-5d/foreground/layers.svg",
            brandName: "OBSIDIAN",
            tagline: "ART DECO COLLECTION",
            closingText: "以经典，映现当代",
            backgroundPath: "assets/art-deco/backgrounds/black-marble-tirachard-kumtanom.jpg",
            framePath: "assets/art-deco/vectors/deco-double-frame.svg",
            sunburstPath: "assets/art-deco/vectors/deco-sunburst.svg",
            dividerPath: "assets/art-deco/vectors/deco-divider.svg",
            textColor: "#F4EBDD",
            mutedColor: "#B9A98F",
            accentColor: "#D9B878",
            backgroundColor: "#0B0B0B",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/magic-sparkle-whoosh.mp3",
          }}
        />
        <Composition
          id="ArtDecoTitle"
          component={ArtDecoTitle}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "以经典，\n定义奢华",
            subtitle: "几何、光泽与克制的秩序之美",
            eyebrow: "THE ART DECO COLLECTION",
            backgroundPath: "assets/art-deco/backgrounds/black-satin-tamanna-rumee.jpg",
            foilPath: "assets/art-deco/backgrounds/gold-foil-jan-kopriva.jpg",
            fanPath: "assets/art-deco/vectors/deco-fan.svg",
            framePath: "assets/art-deco/vectors/deco-double-frame.svg",
            dividerPath: "assets/art-deco/vectors/deco-divider.svg",
            titleColor: "#F4EBDD",
            mutedColor: "#B9A98F",
            accentColor: "#D9B878",
            backgroundColor: "#0B0B0B",
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/magic-sparkle-whoosh.mp3",
          }}
        />
        <Composition
          id="GoldFrameGallery"
          component={GoldFrameGallery}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            eyebrow: "THE GOLDEN GALLERY",
            title: "以光影，珍藏片刻",
            footer: "BLACK / GOLD / MEMORY",
            backgroundPath: "assets/art-deco/backgrounds/black-marble-tirachard-kumtanom.jpg",
            imagePaths: [
              "assets/images/stock/paper-layers-valentin-ivantsov.jpg",
              "assets/images/stock/workspace-pramod-tiwari.jpg",
              "assets/motion-2-5d/backgrounds/futuristic-pastel-steve-johnson.jpg",
            ],
            framePath: "assets/art-deco/vectors/deco-double-frame.svg",
            fanPath: "assets/art-deco/vectors/deco-fan.svg",
            textColor: "#F4EBDD",
            mutedColor: "#B9A98F",
            accentColor: "#D9B878",
            backgroundColor: "#0B0B0B",
            cameraIntensity: 1,
            enableSfx: true,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/magic-sparkle-whoosh.mp3",
          }}
        />
      </Folder>
      <Folder name="Tutorials">
        <Composition
          id="TutorialScreenCapture"
          component={TutorialScreenCapture}
          durationInFrames={1560}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={tutorialScreenCaptureDefaults}
        />
        <Composition
          id="IworkmatePptTutorial"
          component={IworkmatePptTutorial}
          durationInFrames={2100}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            productName: "Motion Effects",
            videoTitle: "Build a Presentation\nwith a Clear Workflow",
            videoSubtitle: "A generic walkthrough from setup to review,\nusing a reusable Remotion composition.",
            closingTitle: "A complete, reusable presentation workflow",
            closingSubtitle: "Configure the scene, replace the demo asset, and customize the copy for your own project.",
            steps: [{
              shortTitle: "Intro",
              eyebrow: "PPT TUTORIAL",
              title: "Build a presentation",
              description: "A reusable walkthrough scene",
            }, {
              shortTitle: "Choose a tool",
              eyebrow: "SELECT TOOL",
              title: "Choose a workflow\nand get started",
              description: "Use the generic demo screen as a placeholder for your own product setup.",
            }, {
              shortTitle: "Set the scope",
              eyebrow: "SET PAGE COUNT",
              title: "Define page count\nand structure",
              description: "Adjust the annotation and timing to match your own interface.",
            }, {
              shortTitle: "Pick a template",
              eyebrow: "CHOOSE TEMPLATE",
              title: "Choose a visual\ntemplate",
              description: "Replace the demo image and colors with assets from your project.",
            }, {
              shortTitle: "Write the brief",
              eyebrow: "DESCRIBE YOUR NEEDS",
              title: "Explain the goal\nin one pass",
              description: "Update the copy to describe the content and structure you need.",
            }, {
              shortTitle: "Generate the pages",
              eyebrow: "GENERATE",
              title: "Watch the layout\ncome together",
              description: "Use this section to demonstrate generation, loading, or transition states.",
            }, {
              shortTitle: "Review",
              eyebrow: "REVIEW THE RESULT",
              title: "Check the cover,\ncharts and data",
              description: "Use the generic screen to demonstrate review and quality checks.",
            }, {
              shortTitle: "Export",
              eyebrow: "EXPORT",
              title: "Export when ready",
              description: "Repeat the workflow with your own assets",
            }],
            images: {
              home: "assets/demo/workflow-screen.svg",
              pagesAuto: "assets/demo/workflow-screen.svg",
              pagesTen: "assets/demo/workflow-screen.svg",
              template: "assets/demo/workflow-screen.svg",
              prompt: "assets/demo/workflow-screen.svg",
              generating: "assets/demo/workflow-screen.svg",
              cover: "assets/demo/workflow-screen.svg",
              data: "assets/demo/workflow-screen.svg",
            },
            accentColor: "#3157D5",
            secondaryColor: "#49A98C",
            textColor: "#17233F",
            mutedColor: "#64718B",
            backgroundColor: "#F5F7FC",
            cameraIntensity: 1,
            showPointer: true,
            enableSfx: true,
            soundVolume: 0.8,
            whooshPath: "assets/audio/sfx/fast-whoosh-transition.mp3",
            popPath: "assets/audio/sfx/explainer-light-pop.mp3",
            toolAnnotation: {
              x: 27.6,
              y: 42.4,
              width: 4.9,
              height: 5,
              from: 48,
              label: "Choose a tool",
              cursorX: 31.3,
              cursorY: 45,
              cursorStart: 24,
              cursorEnd: 70,
              cursorClick: 76,
            },
            pagesAnnotation: {
              x: 60.7,
              y: 34.2,
              width: 10.5,
              height: 8.8,
              from: 38,
              label: "Set page count",
              cursorX: 65.4,
              cursorY: 38.2,
              cursorStart: 20,
              cursorEnd: 68,
              cursorClick: 76,
            },
            pagesCursorOnAuto: true,
            templateAnnotation: {
              x: 35.6,
              y: 46.5,
              width: 14,
              height: 18.5,
              from: 62,
              label: "Choose a template",
              cursorX: 42.2,
              cursorY: 55,
              cursorStart: 30,
              cursorEnd: 92,
              cursorClick: 101,
            },
            promptAnnotation: {
              x: 20.7,
              y: 15.2,
              width: 67.5,
              height: 45.5,
              from: 38,
              to: 246,
              label: "Describe the goal",
              cursorX: 86.2,
              cursorY: 62,
              cursorStart: 205,
              cursorEnd: 275,
              cursorClick: 284,
            },
            generationAnnotation: {
              x: 22.2,
              y: 31.5,
              width: 73.5,
              height: 17,
              from: 32,
              label: "Generate",
              cursorX: 0,
              cursorY: 0,
              cursorStart: 9999,
              cursorEnd: 9999,
              cursorClick: 9999,
            },
          }}
        />
      </Folder>

    </>
  );
};
