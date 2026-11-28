import React from 'react';
import {random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {palette, tween, useUnit} from '../core';
import {font, FontName} from '../fonts';

export type TextProps = {
	text: string;
	size?: number;
	color?: string;
	fontName?: FontName;
	delay?: number;
};

const base = (u: number, size: number, color: string, fontName: FontName): React.CSSProperties => ({
	...font(fontName),
	fontSize: size * u,
	color,
	lineHeight: 1.1,
	textAlign: 'center',
	whiteSpace: 'pre',
});

/** Letters spring up from behind a mask, one after another. */
export const LetterRise: React.FC<TextProps> = ({
	text,
	size = 180,
	color = palette.paper,
	fontName = 'anton',
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const u = useUnit();
	return (
		<div style={{...base(u, size, color, fontName), display: 'flex', overflow: 'hidden'}}>
			{[...text].map((char, i) => {
				const p = spring({frame: frame - delay - i * 2, fps, config: {damping: 14}});
				return (
					<span key={i} style={{display: 'inline-block', translate: `0 ${(1 - p) * 115}%`}}>
						{char}
					</span>
				);
			})}
		</div>
	);
};

/** Words drift up out of a heavy blur. */
export const BlurIn: React.FC<TextProps> = ({
	text,
	size = 150,
	color = palette.paper,
	fontName = 'instrumentSerif',
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<div style={{...base(u, size, color, fontName), display: 'flex', gap: '0.28em'}}>
			{text.split(' ').map((word, i) => {
				const p = tween(frame, delay + i * 7, 24);
				return (
					<span
						key={i}
						style={{opacity: p, filter: `blur(${(1 - p) * 30 * u}px)`, translate: `0 ${(1 - p) * 40 * u}px`}}
					>
						{word}
					</span>
				);
			})}
		</div>
	);
};

/** Terminal style typing with a blinking caret. */
export const Typewriter: React.FC<TextProps & {framesPerChar?: number}> = ({
	text,
	size = 84,
	color = palette.lime,
	fontName = 'mono',
	delay = 0,
	framesPerChar = 2,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const count = Math.max(0, Math.min(text.length, Math.floor((frame - delay) / framesPerChar)));
	const caret = count < text.length || Math.floor(frame / 15) % 2 === 0;
	return (
		<div style={base(u, size, color, fontName)}>
			{text.slice(0, count)}
			<span style={{opacity: caret ? 1 : 0}}>▌</span>
			<span style={{opacity: 0}}>{text.slice(count)}</span>
		</div>
	);
};

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@$?';

/** Random characters that lock into the real word from left to right. */
export const Scramble: React.FC<TextProps> = ({
	text,
	size = 120,
	color = palette.cyan,
	fontName = 'mono',
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const output = [...text]
		.map((char, i) => {
			if (char === ' ' || frame >= delay + 12 + i * 3) return char;
			return GLYPHS[Math.floor(random(`${i}-${Math.floor(frame / 2)}`) * GLYPHS.length)];
		})
		.join('');
	return <div style={base(u, size, color, fontName)}>{output}</div>;
};

/** A marker block sweeps in behind the highlighted word. */
export const HighlightSweep: React.FC<TextProps & {highlight: string; marker?: string}> = ({
	text,
	highlight,
	size = 130,
	color = palette.ink,
	marker = palette.lime,
	fontName = 'poppins',
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const sweep = tween(frame, delay + 18, 20);
	return (
		<div
			style={{
				...base(u, size, color, fontName),
				display: 'flex',
				gap: '0.28em',
				opacity: tween(frame, delay, 14),
			}}
		>
			{text.split(' ').map((word, i) => (
				<span key={i} style={{position: 'relative'}}>
					{word === highlight ? (
						<span
							style={{
								position: 'absolute',
								inset: '4% -0.12em',
								background: marker,
								scale: `${sweep} 1`,
								transformOrigin: 'left',
								rotate: '-1.5deg',
							}}
						/>
					) : null}
					<span style={{position: 'relative'}}>{word}</span>
				</span>
			))}
		</div>
	);
};

/** Top and bottom halves slide in from opposite sides and lock together. */
export const SplitSlice: React.FC<TextProps> = ({
	text,
	size = 220,
	color = palette.paper,
	fontName = 'bebas',
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const x = (1 - tween(frame, delay, 28)) * 600 * u;
	const style = base(u, size, color, fontName);
	return (
		<div style={{position: 'relative', opacity: tween(frame, delay, 8)}}>
			<div style={{...style, clipPath: 'inset(0 0 50% 0)', translate: `${-x}px 0`}}>{text}</div>
			<div
				style={{...style, position: 'absolute', inset: 0, clipPath: 'inset(50% 0 0 0)', translate: `${x}px 0`}}
			>
				{text}
			</div>
		</div>
	);
};
