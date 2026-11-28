# Crazy Animation

A motion design library for [Remotion](https://www.remotion.dev): animated text, fonts, transitions and motion backgrounds, written in React and TypeScript.

31 demos: 12 text animations, 16 fonts (one specimen demo), 8 transitions and 10 motion elements. There is also a film grain overlay, shown on top of `Aurora`.

## Quick start

```bash
git clone https://github.com/placement-lover/crazy-animation.git
cd crazy-animation
npm install
npm run studio      # browse every block
npm run showreel    # render out/showreel.mp4
```

## Use a block

Import from `src/library.ts`:

```tsx
import {Aurora, LetterRise, Stage} from './library';

export const Intro = () => (
  <Stage>
    <Aurora />
    <LetterRise text="HELLO" size={260} />
  </Stage>
);
```

Transitions plug into `@remotion/transitions`:

```tsx
<TransitionSeries.Transition
  presentation={whipPan()}
  timing={linearTiming({durationInFrames: 24})}
/>
```

Fonts are open-licensed Google Fonts: `style={{...font('anton')}}`.

Blocks scale with the canvas, so they can be used in 16:9, 9:16 or 1:1. Text size may need adjusting on narrow canvases; the previews here are 16:9.

## Text animations

| | | |
|---|---|---|
| ![LetterRise](previews/LetterRise.gif)<br>`LetterRise` | ![BlurIn](previews/BlurIn.gif)<br>`BlurIn` | ![Typewriter](previews/Typewriter.gif)<br>`Typewriter` |
| ![Scramble](previews/Scramble.gif)<br>`Scramble` | ![HighlightSweep](previews/HighlightSweep.gif)<br>`HighlightSweep` | ![SplitSlice](previews/SplitSlice.gif)<br>`SplitSlice` |
| ![Glitch](previews/Glitch.gif)<br>`Glitch` | ![Wave](previews/Wave.gif)<br>`Wave` | ![OutlineStack](previews/OutlineStack.gif)<br>`OutlineStack` |
| ![WordPop](previews/WordPop.gif)<br>`WordPop` | ![GradientShine](previews/GradientShine.gif)<br>`GradientShine` | ![CountUp](previews/CountUp.gif)<br>`CountUp` |

## Fonts

| | | |
|---|---|---|
| ![FontParade](previews/FontParade.gif)<br>`FontParade` |   |   |

## Transitions

| | | |
|---|---|---|
| ![WhipPan](previews/WhipPan.gif)<br>`WhipPan` | ![ZoomPunch](previews/ZoomPunch.gif)<br>`ZoomPunch` | ![CircleReveal](previews/CircleReveal.gif)<br>`CircleReveal` |
| ![DiagonalWipe](previews/DiagonalWipe.gif)<br>`DiagonalWipe` | ![Blinds](previews/Blinds.gif)<br>`Blinds` | ![SpinSwap](previews/SpinSwap.gif)<br>`SpinSwap` |
| ![ColorFlash](previews/ColorFlash.gif)<br>`ColorFlash` | ![GlitchCut](previews/GlitchCut.gif)<br>`GlitchCut` |   |

## Motion design

| | | |
|---|---|---|
| ![Aurora](previews/Aurora.gif)<br>`Aurora` | ![GridFloor](previews/GridFloor.gif)<br>`GridFloor` | ![Starfield](previews/Starfield.gif)<br>`Starfield` |
| ![ConfettiBurst](previews/ConfettiBurst.gif)<br>`ConfettiBurst` | ![ShapeBurst](previews/ShapeBurst.gif)<br>`ShapeBurst` | ![Marquee](previews/Marquee.gif)<br>`Marquee` |
| ![SpinBadge](previews/SpinBadge.gif)<br>`SpinBadge` | ![Scribble](previews/Scribble.gif)<br>`Scribble` | ![Ripple](previews/Ripple.gif)<br>`Ripple` |
| ![ProgressRing](previews/ProgressRing.gif)<br>`ProgressRing` |   |   |

## Folders

| Path | What is in it |
|---|---|
| `src/text` | Text animations |
| `src/fonts` | Font loader |
| `src/transitions` | Transition presentations |
| `src/motion` | Backgrounds and motion elements |
| `src/showcase` | One demo per block |
| `previews` | GIFs, rebuilt with `npm run previews` |

## Remotion licence

This library runs on Remotion, which has its own [licence](https://www.remotion.dev/license). It is free for individuals and small teams; larger companies need a paid licence.