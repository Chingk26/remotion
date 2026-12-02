# Motion Effects Library

A personal collection of reusable motion graphics effects built with Remotion and React. Each composition is designed to be previewed in Remotion Studio, customized through props, and rendered for use in videos or presentations.

## Effects

- `TitleIconReveal`: Title with an icon and supporting copy.
- `TextLinesReveal`: Sequential text-line reveal with an atmospheric background.
- `ImageTitleReveal`: Editorial image and title composition.
- `LowerThirdReveal`: Animated lower-third card for names, roles, and captions.
- `LogoOutroReveal`: Brand lockup and closing scene.
- `LayeredCardScene`: 2.5D floating card composition.
- `LayeredLogoScene`: Layered logo and brand reveal.
- `LayeredGalleryScene`: Floating image gallery with 2.5D motion.
- `LayeredTypeScene`: Typographic layering and depth effects.
- `ObsidianGoldLogo`: Dark luxury logo reveal.
- `ArtDecoTitle`: Art Deco-inspired title card.
- `GoldFrameGallery`: Gold-framed image gallery scene.
- `IworkmatePptTutorial`: Generic product-workflow tutorial with replaceable screenshots.

Open `src/Root.tsx` to see every composition and its default props.

## Requirements

- Node.js `20.19.0+`, `22.13.0+`, or `24+`
- npm

## Getting Started

Install dependencies:

```bash
npm install
```

Open Remotion Studio:

```bash
npm run dev
```

Run lint and type checking:

```bash
npm run lint
```

Render a composition:

```bash
npx remotion render <composition-id> out/<composition-id>.mp4
```

For example:

```bash
npx remotion render TitleIconReveal out/title-icon-reveal.mp4
```

## Project Structure

```text
effects/          Reusable effect components, presets, and exports
src/Root.tsx      Remotion Studio composition registry
public/assets/    Local fonts, images, icons, audio, and license records
```

## Asset Licenses

The source code and original project assets in this repository are released under the MIT License. Third-party assets retain their original licenses and are not relicensed by this project.

Asset sources and attribution notes are recorded in `public/assets/_sources.csv`. License records are available in `public/assets/_licenses/`. Please review them before redistributing or using the assets commercially.

This project uses Remotion. Remotion has its own license terms, which are separate from this repository's MIT license. See the [Remotion license documentation](https://www.remotion.dev/docs/license) before using Remotion in your own project.

## License

Project source code: [MIT](LICENSE).

Third-party dependencies and assets: see their respective license files and records.
