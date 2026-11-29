import React from 'react';
import {AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, tween, useUnit} from '../core';
import {fonts} from '../fonts';
import {reelType, sans, serif} from './shared';

/** Maximal kinetic typography: fast pops, mixed faces, slices, tiles and rings. */

const PAPER = '#f5f3f4';
const INK = '#171416';
const UI_BLUE = '#0a66f0';

const centre: React.CSSProperties = {alignItems: 'center', justifyContent: 'center', overflow: 'hidden'};

const MIX: React.CSSProperties[] = [
	serif(true),
	{fontFamily: reelType.pixel, fontWeight: 600},
	sans(700),
	{fontFamily: fonts.anton},
	{fontFamily: fonts.dmSerif},
	{fontFamily: fonts.unbounded, fontWeight: 800},
];

/**
 * Every letter in a different face, added one at a time.
 * With `shuffle`, letters keep trading faces until `settleAt`.
 */
export const RansomWord: React.FC<{text: string; size?: number; every?: number; shuffle?: boolean; settleAt?: number}> = ({
	text,
	size = 270,
	every = 3,
	shuffle = false,
	settleAt = 60,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const settled = shuffle && frame >= settleAt;
	return (
		<AbsoluteFill style={{...centre, background: PAPER}}>
			<div style={{display: 'flex', alignItems: 'center', color: INK, fontSize: size * u}}>
				{[...text].map((char, i) => {
					const p = tween(frame, i * every, 6, 0, 1, ease.back);
					const turn = shuffle ? Math.floor(frame / 3) : 0;
					const face = settled ? sans(700) : MIX[(i + turn) % MIX.length];
					const loose = settled || shuffle ? 0 : 1;
					return (
						<span
							key={i}
							style={{
								...face,
								display: 'inline-block',
								whiteSpace: 'pre',
								margin: `0 ${-0.015 * loose}em`,
								scale: `${p * (1 + (random(`size${i}`) - 0.5) * 0.4 * loose)}`,
								rotate: `${(random(`turn${i}`) - 0.5) * 18 * loose + (1 - p) * -60}deg`,
								translate: `0 ${((random(`base${i}`) - 0.5) * 70 + Math.sin(frame / 7 + i) * 8) * u * loose}px`,
							}}
						>
							{char}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** Horizontal bands shear sideways while one word replaces another. */
export const SliceSwap: React.FC<{from: string; to: string; at?: number; duration?: number; size?: number}> = ({
	from,
	to,
	at = 30,
	duration = 12,
	size = 280,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const p = tween(frame, at, duration, 0, 1, (t) => t);
	const strength = Math.sin(p * Math.PI);
	const bands = 30;
	return (
		<AbsoluteFill style={{background: PAPER}}>
			{Array.from({length: bands}, (_, i) => {
				const switched = p > 0.25 + random(`when${i}`) * 0.5;
				const shift = (random(`shift${i}-${Math.floor(frame / 2)}`) - 0.5) * 520 * strength * u;
				return (
					<AbsoluteFill
						key={i}
						style={{
							...centre,
							clipPath: `inset(${(i / bands) * 100}% 0 ${100 - ((i + 1) / bands) * 100 - 0.15}% 0)`,
							translate: `${shift}px 0`,
						}}
					>
						<div style={{...sans(700), fontStyle: 'italic', fontSize: size * u, color: INK, whiteSpace: 'pre'}}>
							{switched ? to : from}
						</div>
					</AbsoluteFill>
				);
			})}
		</AbsoluteFill>
	);
};

/** A blank keyboard key drawn in CSS. */
export const Keycap: React.FC<{label: string; size?: number}> = ({label, size = 230}) => {
	const u = useUnit();
	const s = size * u;
	return (
		<div
			style={{
				width: s,
				height: s * 0.92,
				borderRadius: s * 0.2,
				background: 'linear-gradient(160deg, #e9e6e8, #a8a2a6)',
				boxShadow: `0 ${s * 0.09}px ${s * 0.14}px rgba(0,0,0,0.25)`,
				position: 'relative',
			}}
		>
			<div
				style={{
					...sans(600),
					position: 'absolute',
					inset: `${s * 0.07}px ${s * 0.14}px ${s * 0.19}px`,
					borderRadius: s * 0.13,
					background: 'linear-gradient(170deg, #ffffff, #e4e0e3)',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: s * 0.2,
					color: INK,
				}}
			>
				{label}
			</div>
		</div>
	);
};

/** One sentence repeated on rings that turn around a key. */
export const TextTunnel: React.FC<{phrase: string; label?: string; rings?: number}> = ({phrase, label = 'go', rings = 4}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const u = useUnit();
	const open = tween(frame, 0, 20);
	return (
		<AbsoluteFill style={{...centre, background: '#fff'}}>
			<svg width={width} height={height} style={{position: 'absolute', scale: `${1.8 - 0.8 * open}`}}>
				{Array.from({length: rings}, (_, i) => {
					const r = (300 + i * 150) * u;
					const around = 2 * Math.PI * r;
					const fontSize = (112 + i * 22) * u;
					const copies = Math.max(1, Math.round(around / (phrase.length * fontSize * 0.5)));
					const id = `ca-ring-${i}`;
					return (
						<g
							key={id}
							transform={`rotate(${frame * (1.6 - i * 0.25) + i * 70} ${width / 2} ${height / 2})`}
						>
							<path
								id={id}
								fill="none"
								d={`M ${width / 2 - r} ${height / 2} a ${r} ${r} 0 1 1 ${r * 2} 0 a ${r} ${r} 0 1 1 ${-r * 2} 0`}
							/>
							<text fill={INK} fontSize={fontSize} style={sans(700)}>
								<textPath href={`#${id}`} textLength={around} lengthAdjust="spacingAndGlyphs">
									{phrase.repeat(copies)}
								</textPath>
							</text>
						</g>
					);
				})}
			</svg>
			<div style={{scale: `${tween(frame, 8, 10, 0, 1, ease.back)}`, rotate: `${Math.sin(frame / 16) * 10 - 8}deg`}}>
				<Keycap label={label} />
			</div>
		</AbsoluteFill>
	);
};

/** Letters in black dots fly in from all over and line up. */
export const LetterBalls: React.FC<{text: string; size?: number}> = ({text, size = 150}) => {
	const frame = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();
	const u = useUnit();
	const chars = [...text];
	const d = Math.min(size * u, (width * 0.92) / chars.length);
	return (
		<AbsoluteFill style={{background: '#fff'}}>
			{chars.map((char, i) => {
				if (char === ' ') return null;
				const p = spring({frame: frame - 6 - i * 2, fps, config: {damping: 13, mass: 0.8}});
				const startX = random(`bx${i}`) * width;
				const startY = random(`by${i}`) * height;
				const endX = width / 2 + (i - (chars.length - 1) / 2) * d;
				const endY = height / 2 + Math.sin(frame / 8 + i * 0.8) * 12 * u;
				return (
					<div
						key={i}
						style={{
							...sans(700),
							position: 'absolute',
							left: startX + (endX - startX) * p - d / 2,
							top: startY + (endY - startY) * p - d / 2,
							width: d,
							height: d,
							borderRadius: '50%',
							background: INK,
							color: '#fff',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: d * 0.5,
							rotate: `${(1 - p) * (random(`br${i}`) * 540 - 270)}deg`,
						}}
					>
						{char}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/** Giant letters tumble in, overshoot the frame and keep turning slowly. */
export const TumbleLetters: React.FC<{text: string; size?: number}> = ({text, size = 620}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const u = useUnit();
	return (
		<AbsoluteFill style={{...centre, background: PAPER, flexDirection: 'row'}}>
			{[...text].map((char, i) => {
				const p = spring({frame: frame - i * 3, fps, config: {damping: 12}});
				const angle = (i % 2 === 0 ? -1 : 1) * (14 + random(`ta${i}`) * 20);
				return (
					<span
						key={i}
						style={{
							...sans(700),
							fontSize: size * u,
							color: INK,
							lineHeight: 0.8,
							margin: `0 ${-0.04 * size * u}px`,
							scale: `${p}`,
							rotate: `${angle + (1 - p) * 120 + frame * 0.12 * (i % 2 === 0 ? 1 : -1)}deg`,
							translate: `0 ${(i % 2 === 0 ? -1 : 1) * 90 * u}px`,
						}}
					>
						{char}
					</span>
				);
			})}
		</AbsoluteFill>
	);
};

/** Name tags pop up one after another and bury the word behind them. */
export const TagPile: React.FC<{word: string; tags: string[]; every?: number}> = ({word, tags, every = 4}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const arrive = tween(frame, 0, 12);
	return (
		<AbsoluteFill style={{...centre, background: PAPER}}>
			<div style={{...centre, position: 'relative', display: 'flex', scale: `${1 + tween(frame, 16, 50) * 0.25}`}}>
				<div
					style={{
						...serif(true),
						fontSize: 260 * u,
						color: INK,
						letterSpacing: `${(1 - arrive) * 0.2 - 0.02}em`,
						opacity: arrive,
						padding: `${120 * u}px ${100 * u}px`,
					}}
				>
					{word}
				</div>
				{tags.map((tag, i) => {
					const p = tween(frame, 18 + i * every, 6, 0, 1, ease.back);
					const column = i % 3;
					return (
						<div
							key={tag}
							style={{
								...sans(600),
								position: 'absolute',
								left: `${8 + column * 31 + random(`gx${i}`) * 8}%`,
								top: `${24 + Math.floor(i / 3) * 17 + random(`gy${i}`) * 6}%`,
								background: '#2b282b',
								color: '#fff',
								fontSize: 50 * u,
								padding: `${22 * u}px ${44 * u}px`,
								borderRadius: 12 * u,
								whiteSpace: 'nowrap',
								scale: `${p}`,
							}}
						>
							<span
								style={{
									position: 'absolute',
									left: '50%',
									top: -11 * u,
									width: 24 * u,
									height: 24 * u,
									translate: '-50% 0',
									rotate: '45deg',
									background: '#2b282b',
								}}
							/>
							{tag}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** Letters jump around the baseline, snap level, and get selected like on a phone. */
export const SelectionSnap: React.FC<{word: string; size?: number}> = ({word, size = 260}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const level = tween(frame, 20, 10, 0, 1, ease.back);
	const select = tween(frame, 10, 20);
	const handle = (side: 'left' | 'right') => (
		<span
			style={{position: 'absolute', [side]: -4 * u, top: 0, bottom: 0, width: 8 * u, background: UI_BLUE, scale: `1 ${select}`}}
		>
			<span
				style={{
					position: 'absolute',
					left: '50%',
					[side === 'left' ? 'top' : 'bottom']: -34 * u,
					width: 38 * u,
					height: 38 * u,
					translate: '-50% 0',
					borderRadius: '50%',
					background: UI_BLUE,
				}}
			/>
		</span>
	);
	return (
		<AbsoluteFill style={{...centre, background: PAPER}}>
			<div style={{position: 'relative', scale: `${1 + (1 - tween(frame, 0, 14)) * 0.8}`}}>
				<span
					style={{position: 'absolute', inset: 0, background: 'rgba(10, 102, 240, 0.38)', scale: `${select} 1`, transformOrigin: 'left'}}
				/>
				{handle('left')}
				{handle('right')}
				<div style={{...sans(700), position: 'relative', display: 'flex', fontSize: size * u, color: INK, padding: `0 ${14 * u}px`}}>
					{[...word].map((char, i) => (
						<span
							key={i}
							style={{
								display: 'inline-block',
								translate: `0 ${(random(`jump${i}-${Math.floor(frame / 5)}`) - 0.5) * 110 * u * (1 - level)}px`,
								opacity: tween(frame, i * 2, 4),
							}}
						>
							{char}
						</span>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** Single symbols flashing on alternating grounds. Use briefly: flashing can bother viewers. */
export const SymbolStrobe: React.FC<{symbols?: string[]; every?: number}> = ({symbols = ['*', '?', '@', '&', '#', '!'], every = 6}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const beat = Math.floor(frame / every);
	const dark = beat % 2 === 1;
	return (
		<AbsoluteFill style={{...centre, background: dark ? '#000' : PAPER}}>
			<div style={{...sans(700), fontSize: 300 * u, color: dark ? '#fff' : INK}}>{symbols[beat % symbols.length]}</div>
		</AbsoluteFill>
	);
};

/** Letters on black and white tiles stack over each other, then collapse to a point. */
export const TileStack: React.FC<{text: string; every?: number; collapseAt?: number}> = ({text, every = 4, collapseAt = 66}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const chars = [...text.replace(/ /g, '')];
	const collapse = tween(frame, collapseAt, 14, 0, 1, ease.inOut);
	const columns = Math.ceil(chars.length / 2);
	return (
		<AbsoluteFill style={{...centre, background: PAPER}}>
			<AbsoluteFill style={{scale: `${(1 + tween(frame, 0, collapseAt) * 0.25) * (1 - collapse)}`}}>
				{chars.map((char, i) => {
					const p = tween(frame, i * every, 7, 0, 1, ease.back);
					const x = ((i % columns) - (columns - 1) / 2) * 290 + (random(`tx${i}`) - 0.5) * 90;
					const y = (Math.floor(i / columns) - 0.5) * 355 + (random(`ty${i}`) - 0.5) * 50;
					const dark = i % 2 === 0;
					return (
						<div
							key={i}
							style={{
								fontFamily: fonts.anton,
								position: 'absolute',
								left: '50%',
								top: '50%',
								width: 360 * u,
								height: 380 * u,
								translate: `calc(-50% + ${x * u}px) calc(-50% + ${y * u}px)`,
								background: dark ? INK : '#fff',
								color: dark ? '#fff' : INK,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 290 * u,
								scale: `${p}`,
							}}
						>
							{char}
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
