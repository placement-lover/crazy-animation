import React from 'react';
import {random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {palette, tween, useUnit} from '../core';
import {font} from '../fonts';
import type {TextProps} from './reveals';

/** RGB split with jumping horizontal slices. */
export const Glitch: React.FC<TextProps> = ({
	text,
	size = 210,
	color = palette.white,
	fontName = 'archivoBlack',
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const step = Math.floor(frame / 3);
	const burst = random(`burst-${Math.floor(frame / 9)}`) > 0.45 ? 1 : 0.15;
	const shift = (seed: string, amount: number) => (random(`${seed}-${step}`) - 0.5) * amount * u * burst;
	const style: React.CSSProperties = {...font(fontName), fontSize: size * u, whiteSpace: 'pre', lineHeight: 1};
	const layer: React.CSSProperties = {...style, position: 'absolute', inset: 0, mixBlendMode: 'screen'};
	const top = random(`slice-${step}`) * 80;
	return (
		<div style={{position: 'relative', isolation: 'isolate'}}>
			<div style={{...style, color}}>{text}</div>
			<div style={{...layer, color: '#ff0055', translate: `${shift('r', 60)}px ${shift('ry', 14)}px`}}>{text}</div>
			<div style={{...layer, color: '#00e5ff', translate: `${shift('b', 60)}px ${shift('by', 14)}px`}}>{text}</div>
			<div
				style={{
					...style,
					position: 'absolute',
					inset: 0,
					color,
					clipPath: `inset(${top}% 0 ${Math.max(0, 86 - top)}% 0)`,
					translate: `${shift('s', 180)}px 0`,
				}}
			>
				{text}
			</div>
		</div>
	);
};

/** Letters ride a travelling sine wave, each in a different colour. */
export const Wave: React.FC<TextProps & {colors?: string[]}> = ({
	text,
	size = 170,
	fontName = 'bungee',
	colors = [palette.pink, palette.orange, palette.lime, palette.cyan, palette.violet],
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<div style={{...font(fontName), fontSize: size * u, display: 'flex', whiteSpace: 'pre'}}>
			{[...text].map((char, i) => (
				<span
					key={i}
					style={{
						color: colors[i % colors.length],
						translate: `0 ${Math.sin(frame / 6 - i * 0.6) * 38 * u}px`,
						rotate: `${Math.cos(frame / 6 - i * 0.6) * 6}deg`,
					}}
				>
					{char}
				</span>
			))}
		</div>
	);
};

/** A solid word with outlined echoes sliding out above and below. */
export const OutlineStack: React.FC<TextProps & {echoes?: number}> = ({
	text,
	size = 190,
	color = palette.lime,
	fontName = 'unbounded',
	delay = 0,
	echoes = 3,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const style: React.CSSProperties = {...font(fontName), fontSize: size * u, whiteSpace: 'pre', lineHeight: 1};
	return (
		<div style={{position: 'relative', scale: `${tween(frame, delay, 20, 0.6, 1)}`}}>
			{Array.from({length: echoes * 2}, (_, i) => {
				const level = Math.floor(i / 2) + 1;
				const dir = i % 2 === 0 ? -1 : 1;
				const p = tween(frame, delay + 10 + level * 5, 22);
				return (
					<div
						key={i}
						style={{
							...style,
							position: 'absolute',
							inset: 0,
							color: 'transparent',
							WebkitTextStroke: `${2.5 * u}px ${color}`,
							translate: `0 ${dir * level * size * 0.92 * u * p}px`,
							opacity: p * (1 - level / (echoes + 1)),
						}}
					>
						{text}
					</div>
				);
			})}
			<div style={{...style, color}}>{text}</div>
		</div>
	);
};

/** One word at a time, punched in. Built for short-form captions. */
export const WordPop: React.FC<TextProps & {framesPerWord?: number; accent?: string}> = ({
	text,
	size = 230,
	color = palette.white,
	accent = palette.lime,
	fontName = 'montserrat',
	delay = 0,
	framesPerWord = 12,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const u = useUnit();
	const words = text.split(' ');
	const index = Math.max(0, Math.min(words.length - 1, Math.floor((frame - delay) / framesPerWord)));
	const p = spring({frame: frame - delay - index * framesPerWord, fps, config: {damping: 11, mass: 0.5}});
	return (
		<div
			style={{
				...font(fontName),
				fontSize: size * u,
				color: index % 3 === 2 ? accent : color,
				textTransform: 'uppercase',
				scale: `${0.5 + p * 0.5}`,
				rotate: `${(index % 2 === 0 ? -1 : 1) * 3}deg`,
				textShadow: `0 ${10 * u}px 0 rgba(0,0,0,0.45)`,
			}}
		>
			{words[index]}
		</div>
	);
};

/** A band of light travels through gradient-filled text. */
export const GradientShine: React.FC<TextProps> = ({text, size = 170, fontName = 'syne', delay = 0}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<div
			style={{
				...font(fontName),
				fontSize: size * u,
				whiteSpace: 'pre',
				backgroundImage: `linear-gradient(100deg, ${palette.violet} 0%, ${palette.pink} 35%, #fff 50%, ${palette.orange} 65%, ${palette.violet} 100%)`,
				backgroundSize: '250% 100%',
				backgroundPosition: `${100 - ((frame * 2.2) % 200)}% 0`,
				WebkitBackgroundClip: 'text',
				backgroundClip: 'text',
				color: 'transparent',
				opacity: tween(frame, delay, 18),
				padding: `0 ${10 * u}px`,
			}}
		>
			{text}
		</div>
	);
};

/** A number that counts up and settles. */
export const CountUp: React.FC<{
	to: number;
	prefix?: string;
	suffix?: string;
	size?: number;
	color?: string;
	delay?: number;
}> = ({to, prefix = '', suffix = '', size = 300, color = palette.orange, delay = 0}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const value = Math.round(tween(frame, delay, 60, 0, to));
	return (
		<div style={{...font('spaceGrotesk'), fontSize: size * u, color, fontVariantNumeric: 'tabular-nums'}}>
			{prefix}
			{value.toLocaleString('en-US')}
			{suffix}
		</div>
	);
};
