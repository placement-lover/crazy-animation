# Crazy Animation

A motion design library for [Remotion](https://www.remotion.dev): animated text, fonts, transitions and motion backgrounds, written in React and TypeScript.

76 demos: 12 text animations, 11 font demos (specimens, pairing boards and layouts), 8 transitions, 10 motion elements and 35 scenes: studio, promo, editorial, kinetic, whiteboard, colour-block and app-ad. There is also a film grain overlay, shown on top of `Aurora`.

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

## Font pairings

Two-line type lockups built from open-licensed Google Fonts:

```tsx
<FontPair preset="success" top="SUMMER" bottom="Collection" color="#c64354" scale={3} />
```

Preset names are in `src/pairings/presets.ts`. Each notes the reference pairing it takes its idea from; the fonts here are look-alikes, not those originals.

### Layouts

| | | |
|---|---|---|
| ![PairStack](previews/PairStack.gif)<br>`PairStack` | ![PairOverlap](previews/PairOverlap.gif)<br>`PairOverlap` | ![PairOutline](previews/PairOutline.gif)<br>`PairOutline` |
| ![PairLetterSwap](previews/PairLetterSwap.gif)<br>`PairLetterSwap` | ![PairArch](previews/PairArch.gif)<br>`PairArch` |   |

### Boards

| | | |
|---|---|---|
| ![PairingsModern](previews/PairingsModern.gif)<br>`PairingsModern` | ![PairingsFormula](previews/PairingsFormula.gif)<br>`PairingsFormula` | ![PairingsRetro](previews/PairingsRetro.gif)<br>`PairingsRetro` |
| ![SpecimenLuxury](previews/SpecimenLuxury.gif)<br>`SpecimenLuxury` | ![SpecimenDisplay](previews/SpecimenDisplay.gif)<br>`SpecimenDisplay` |   |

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

## Studio type

Blurred entrances with a hard ease-out, for clean product videos.

| | | |
|---|---|---|
| ![ZoomBlurIn](previews/ZoomBlurIn.gif)<br>`ZoomBlurIn` | ![GradientType](previews/GradientType.gif)<br>`GradientType` | ![WordRise](previews/WordRise.gif)<br>`WordRise` |
| ![LetterCascade](previews/LetterCascade.gif)<br>`LetterCascade` | ![SettleColor](previews/SettleColor.gif)<br>`SettleColor` | ![SmearType](previews/SmearType.gif)<br>`SmearType` |

## Promo

A virtual camera across words, a cursor click, glows and a counting pill.

| | | |
|---|---|---|
| ![PanSentence](previews/PanSentence.gif)<br>`PanSentence` | ![GlowType](previews/GlowType.gif)<br>`GlowType` | ![PillCounter](previews/PillCounter.gif)<br>`PillCounter` |

## Editorial

Quiet word builds, a rapid word wall and a slash logo reveal.

| | | |
|---|---|---|
| ![WordBuild](previews/WordBuild.gif)<br>`WordBuild` | ![WordWall](previews/WordWall.gif)<br>`WordWall` | ![SlashReveal](previews/SlashReveal.gif)<br>`SlashReveal` |

## Kinetic

Fast mixed-type moves. `SymbolStrobe` flashes: use it briefly and warn viewers where needed.

| | | |
|---|---|---|
| ![RansomWord](previews/RansomWord.gif)<br>`RansomWord` | ![FontShuffle](previews/FontShuffle.gif)<br>`FontShuffle` | ![SliceSwap](previews/SliceSwap.gif)<br>`SliceSwap` |
| ![TextTunnel](previews/TextTunnel.gif)<br>`TextTunnel` | ![LetterBalls](previews/LetterBalls.gif)<br>`LetterBalls` | ![TumbleLetters](previews/TumbleLetters.gif)<br>`TumbleLetters` |
| ![TagPile](previews/TagPile.gif)<br>`TagPile` | ![SelectionSnap](previews/SelectionSnap.gif)<br>`SelectionSnap` | ![SymbolStrobe](previews/SymbolStrobe.gif)<br>`SymbolStrobe` |
| ![TileStack](previews/TileStack.gif)<br>`TileStack` |   |   |

## Whiteboard

Marker strokes, hand-drawn rings and boxes, mind maps, a drawn arrow that moves the camera, and doodles.

| | | |
|---|---|---|
| ![MarkerType](previews/MarkerType.gif)<br>`MarkerType` | ![HandCircle](previews/HandCircle.gif)<br>`HandCircle` | ![LoudRing](previews/LoudRing.gif)<br>`LoudRing` |
| ![MarkerBox](previews/MarkerBox.gif)<br>`MarkerBox` | ![HighlighterPass](previews/HighlighterPass.gif)<br>`HighlighterPass` | ![MindMap](previews/MindMap.gif)<br>`MindMap` |
| ![ArrowPan](previews/ArrowPan.gif)<br>`ArrowPan` | ![DoodleSheet](previews/DoodleSheet.gif)<br>`DoodleSheet` |   |

## Colour blocks

A zoom through nested worlds and a title assembled from flat blocks.

| | | |
|---|---|---|
| ![InfiniteZoom](previews/InfiniteZoom.gif)<br>`InfiniteZoom` | ![BlockTitle](previews/BlockTitle.gif)<br>`BlockTitle` |   |

## App ad

A notification pile-up, a calm calendar card and a splitting photo strip. `PanelSplit` takes your own photos or video as `panels`.

| | | |
|---|---|---|
| ![NotificationStorm](previews/NotificationStorm.gif)<br>`NotificationStorm` | ![GlassCalendar](previews/GlassCalendar.gif)<br>`GlassCalendar` | ![PanelSplit](previews/PanelSplit.gif)<br>`PanelSplit` |

## Folders

| Path | What is in it |
|---|---|
| `src/text` | Text animations |
| `src/fonts` | Font loader |
| `src/pairings` | Pairing faces, presets and the `FontPair` block |
| `src/transitions` | Transition presentations |
| `src/motion` | Backgrounds and motion elements |
| `src/reels` | Scene blocks: studio, promo, editorial, kinetic, whiteboard, colour-block, app-ad |
| `src/showcase` | One demo per block |
| `previews` | GIFs, rebuilt with `npm run previews` |

## Licence

The code in this repository is released under the [MIT licence](LICENSE). Fonts are loaded from Google Fonts and keep their own open licences.

## Remotion licence

This library runs on Remotion, which has its own [licence](https://www.remotion.dev/license). It is free for individuals and small teams; larger companies need a paid licence.