import React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {ease, tween, useUnit} from '../core';
import {along, gradientText, heat, sans} from './shared';

/** Clean product-reel type: every entrance is blurred and eases out hard. */

export const StudioPaper: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill
		style={{
			background:
				'radial-gradient(ellipse at 50% 50%, #e8e7e9 45%, transparent 100%), linear-gradient(100deg, #dfe3cd, #e4e4e6 40%, #d5e5e4)',
			alignItems: 'center',
			justifyContent: 'center',
			overflow: 'hidden',
		}}
	>
		{children}
	</AbsoluteFill>
);

const line: React.CSSProperties = {display: 'flex', justifyContent: 'center', whiteSpace: 'pre', lineHeight: 1.25};

/** The word crashes in from far too big, sharpening as it lands. */
export const ZoomBlurIn: React.FC<{text: string; size?: number; from?: number; delay?: number; ink?: string}> = ({
	text,
	size = 170,
	from = 2.7,
	delay = 0,
	ink = '#141216',
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const p = tween(frame, delay, 18);
	return (
		<div
			style={{
				...sans(500),
				...line,
				fontSize: size * u,
				color: ink,
				scale: `${from + (1 - from) * p}`,
				filter: `blur(${(1 - p) * 16 * u}px)`,
				opacity: tween(frame, delay, 10),
			}}
		>
			{text}
		</div>
	);
};

/** Types a gradient word after a plain lead, letting the line re-centre smoothly. */
export const GradientType: React.FC<{
	lead?: string;
	text: string;
	size?: number;
	framesPerChar?: number;
	delay?: number;
	stops?: string[];
}> = ({lead = '', text, size = 150, framesPerChar = 3, delay = 14, stops = heat}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const chars = [...text];
	const arrive = tween(frame, 0, 12);
	return (
		<div style={{...sans(500), ...line, fontSize: size * u}}>
			<span style={{color: '#141216', opacity: arrive, filter: `blur(${(1 - arrive) * 12 * u}px)`}}>{lead}</span>
			<span style={{display: 'flex', marginLeft: `${tween(frame, delay - 4, 10) * (lead ? 0.26 : 0)}em`}}>
				{chars.map((char, i) => {
					const p = tween(frame, delay + i * framesPerChar, 9);
					// The gradient drifts a little while it is on screen.
					const t = i / Math.max(1, chars.length - 1) + Math.sin(frame / 18) * 0.08;
					return (
						<span
							key={i}
							style={{
								display: 'inline-block',
								maxWidth: `${p * 1.1}em`,
								opacity: p,
								filter: `blur(${(1 - p) * 10 * u}px)`,
								color: along(stops, t),
							}}
						>
							{char}
						</span>
					);
				})}
			</span>
		</div>
	);
};

/** Words rise into place a few frames apart; the last one takes the gradient. */
export const WordRise: React.FC<{text: string; size?: number; stagger?: number; exitAt?: number; stops?: string[]}> = ({
	text,
	size = 130,
	stagger = 4,
	exitAt = 70,
	stops = heat,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const words = text.split(' ');
	const out = tween(frame, exitAt, 14, 0, 1, ease.inOut);
	return (
		<div
			style={{
				...sans(500),
				...line,
				gap: '0.24em',
				fontSize: size * u,
				color: '#141216',
				translate: `0 ${-out * 70 * u}px`,
				filter: `blur(${out * 12 * u}px)`,
				opacity: 1 - out,
			}}
		>
			{words.map((word, i) => {
				const p = tween(frame, i * stagger, 16);
				return (
					<span
						key={i}
						style={{
							...(i === words.length - 1 ? gradientText(stops.slice(1)) : null),
							opacity: p,
							translate: `0 ${(1 - p) * 42 * u}px`,
							filter: `blur(${(1 - p) * 8 * u}px)`,
						}}
					>
						{word}
					</span>
				);
			})}
		</div>
	);
};

/** One big word: letters rise one by one, then the word leaves up through a soft mask. */
export const LetterCascade: React.FC<{
	text: string;
	color?: string;
	size?: number;
	stagger?: number;
	exitAt?: number;
}> = ({text, color = '#4a00e0', size = 290, stagger = 2, exitAt = 64}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const out = tween(frame, exitAt, 12, 0, 1, ease.inOut);
	const mask = 'linear-gradient(180deg, transparent 0%, #000 24%, #000 100%)';
	return (
		<div style={{maskImage: mask, WebkitMaskImage: mask, overflow: 'hidden', padding: `0 ${20 * u}px`}}>
			<div style={{...sans(500), ...line, fontSize: size * u, translate: `0 ${-out * 100}%`}}>
				{[...text].map((char, i) => {
					const p = tween(frame, i * stagger, 14);
					return (
						<span
							key={i}
							style={{
								...gradientText([`${color}33 12%`, `${color} 78%`], 180),
								display: 'inline-block',
								opacity: p,
								translate: `0 ${(1 - p) * 30}%`,
							}}
						>
							{char}
						</span>
					);
				})}
			</div>
		</div>
	);
};

/** Words blur in spaced wide and hot, then close up and cool to ink. */
export const SettleColor: React.FC<{text: string; size?: number; hot?: string; ink?: string; stagger?: number}> = ({
	text,
	size = 130,
	hot = '#ec1e9a',
	ink = '#1c0a18',
	stagger = 9,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<div style={{...sans(600), ...line, fontSize: size * u}}>
			{text.split(' ').map((word, i) => {
				const p = tween(frame, i * stagger, 12);
				const close = tween(frame, i * stagger, 22);
				return (
					<span
						key={i}
						style={{
							marginLeft: i === 0 ? 0 : `${0.24 + (1 - close) * 0.5}em`,
							color: interpolateColors(tween(frame, i * stagger + 14, 22), [0, 1], [hot, ink]),
							opacity: p,
							filter: `blur(${(1 - p) * 12 * u}px)`,
						}}
					>
						{word}
					</span>
				);
			})}
		</div>
	);
};

/** An address typed behind a blinking caret, with a ghost trailing each keystroke. */
export const SmearType: React.FC<{text: string; size?: number; framesPerChar?: number; delay?: number}> = ({
	text,
	size = 130,
	framesPerChar = 3,
	delay = 12,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const count = Math.max(0, Math.min(text.length, Math.floor((frame - delay) / framesPerChar)));
	const since = (frame - delay) % framesPerChar;
	const typing = count > 0 && count < text.length;
	const caret = typing || Math.floor(frame / 9) % 2 === 0;
	const render = (key: string, offset: number, opacity: number) => (
		<div key={key} style={{...sans(500), ...line, fontSize: size * u, translate: `${offset * u}px 0`, opacity}}>
			{[...text.slice(0, count)].map((char, i) => (
				<span
					key={i}
					style={{
						color: interpolateColors(
							tween(frame, delay + (i + 1) * framesPerChar, 24),
							[0, 1],
							['#ec1e9a', '#1c0a18'],
						),
					}}
				>
					{char}
				</span>
			))}
			<span style={{color: '#ec1e9a', opacity: caret ? 1 : 0, fontWeight: 400}}>|</span>
		</div>
	);
	return (
		<div style={{position: 'relative'}}>
			{render('main', 0, 1)}
			{typing && since === 0 ? (
				<div style={{position: 'absolute', inset: 0}}>{render('ghost', -18, 0.3)}</div>
			) : null}
		</div>
	);
};
