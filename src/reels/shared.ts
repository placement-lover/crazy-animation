import {loadFont as inter} from '@remotion/google-fonts/Inter';
import {loadFont as newsreader} from '@remotion/google-fonts/Newsreader';
import {loadFont as pixelify} from '@remotion/google-fonts/PixelifySans';
import {interpolateColors} from 'remotion';

const latin = {subsets: ['latin' as const]};
const interFont = inter('normal', {...latin, weights: ['400', '500', '600', '700']});
const sansFamily = interFont.fontFamily;
/** Resolves once the sans face is usable, for blocks that measure text. */
export const sansReady = interFont.waitUntilDone;
const serifFamily = newsreader('normal', {...latin, weights: ['400']}).fontFamily;
newsreader('italic', {...latin, weights: ['500']});
const pixelFamily = pixelify('normal', {...latin, weights: ['600']}).fontFamily;

export const reelType = {sans: sansFamily, serif: serifFamily, pixel: pixelFamily};

export const sans = (weight: 400 | 500 | 600 | 700 = 500): React.CSSProperties => ({
	fontFamily: sansFamily,
	fontWeight: weight,
	letterSpacing: '-0.03em',
});

export const serif = (italic = false): React.CSSProperties => ({
	fontFamily: serifFamily,
	fontWeight: italic ? 500 : 400,
	fontStyle: italic ? 'italic' : 'normal',
});

export const heat = ['#2a1016', '#e8322f', '#d81e9a', '#4a00e0'];
export const candy = ['#ee3a7c', '#b012d8', '#7a3cf0'];

/** Colour at position `t` (0 to 1) along a list of stops. */
export const along = (stops: string[], t: number) =>
	interpolateColors(
		Math.min(1, Math.max(0, t)),
		stops.map((_, i) => i / (stops.length - 1)),
		stops,
	);

export const gradientText = (stops: string[], angle = 90): React.CSSProperties => ({
	backgroundImage: `linear-gradient(${angle}deg, ${stops.join(', ')})`,
	WebkitBackgroundClip: 'text',
	backgroundClip: 'text',
	color: 'transparent',
});
