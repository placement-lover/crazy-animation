import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, ease, tween, useUnit} from '../core';
import {candy, gradientText, sans, sansReady} from './shared';

/** SaaS promo moves: a virtual camera across words, a cursor click, halo rings and a counting pill. */

/** A soft crescent of colour sweeping behind white-background type. */
export const GlowArc: React.FC = () => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<AbsoluteFill style={{background: '#f5f4f5', overflow: 'hidden'}}>
			{['#ee6aa8', '#c58be8'].map((color, i) => (
				<div
					key={color}
					style={{
						position: 'absolute',
						width: (1500 - i * 220) * u,
						height: (900 - i * 160) * u,
						right: (-260 + i * 160) * u + Math.sin(frame / 24 + i) * 50 * u,
						top: (-330 + i * 90) * u,
						borderRadius: '50%',
						borderBottom: `${(150 - i * 40) * u}px solid ${color}`,
						rotate: `${-18 + Math.sin(frame / 40) * 5}deg`,
						filter: `blur(${(60 + i * 20) * u}px)`,
						opacity: 0.75,
					}}
				/>
			))}
		</AbsoluteFill>
	);
};

/** Drifting pink, violet and blue glow for white type. */
export const CometGlow: React.FC = () => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const blobs = [
		{color: '#6d8cf5', x: 30, y: 66, w: 1100, h: 380},
		{color: '#9a2fe8', x: 54, y: 50, w: 900, h: 500},
		{color: '#e0459d', x: 38, y: 46, w: 600, h: 360},
		{color: '#e86bd6', x: 80, y: 32, w: 800, h: 300},
	];
	return (
		<AbsoluteFill style={{background: '#fdfcfe', overflow: 'hidden'}}>
			{blobs.map((b, i) => (
				<div
					key={b.color}
					style={{
						position: 'absolute',
						left: `${b.x + Math.sin(frame / 20 + i * 1.8) * 5}%`,
						top: `${b.y + Math.cos(frame / 26 + i) * 5}%`,
						width: b.w * u,
						height: b.h * u,
						translate: '-50% -50%',
						rotate: '-16deg',
						borderRadius: '50%',
						background: b.color,
						filter: `blur(${100 * u}px)`,
						opacity: 0.82,
					}}
				/>
			))}
		</AbsoluteFill>
	);
};

/** Layout width of each word in the DOM, measured once the font has loaded. */
const useWordWidths = (words: string[], fontSize: number) => {
	const [handle] = useState(() => delayRender('Measuring words'));
	const [widths, setWidths] = useState<number[] | null>(null);
	const key = words.join('|');
	useEffect(() => {
		sansReady().then(() => {
			const probe = document.createElement('span');
			Object.assign(probe.style, sans(600), {
				fontWeight: '600',
				fontSize: `${fontSize}px`,
				position: 'absolute',
				visibility: 'hidden',
				whiteSpace: 'pre',
			});
			document.body.appendChild(probe);
			setWidths(
				key.split('|').map((word) => {
					probe.textContent = word;
					return probe.offsetWidth;
				}),
			);
			probe.remove();
			continueRender(handle);
		});
	}, [fontSize, handle, key]);
	return widths;
};
const Cursor: React.FC<{size: number}> = ({size}) => (
	<svg viewBox="0 0 24 24" width={size} height={size}>
		<path
			d="M9 11V4.5a1.7 1.7 0 0 1 3.4 0V10l5.6 1.2c1.2.3 2 1.4 1.8 2.6l-.9 5.4c-.2 1.3-1.300 2.3-2.600 2.3H11c-.8 0-1.600-.4-2.1-1.100L4.700 14.600c-.6-.9-.4-2 .5-2.500.7-.4 1.5-.3 2.1.3L9 14z"
			fill="#fff"
			stroke="#5b0a9c"
			strokeWidth="1.5"
			strokeLinejoin="round"
		/>
	</svg>
);

/**
 * The camera pans from word to word. Only the newest word keeps the gradient.
 * With `clickAt`, a cursor flies in and presses that word.
 */
export const PanSentence: React.FC<{words: string[]; size?: number; framesPerWord?: number; clickAt?: number}> = ({
	words,
	size = 150,
	framesPerWord = 18,
	clickAt,
}) => {
	const frame = useCurrentFrame();
	const {width} = useVideoConfig();
	const u = useUnit();
	const fontSize = size * u;
	const widths = useWordWidths(words, fontSize);
	if (!widths) return null;

	const gap = fontSize * 0.26;
	const left = widths.map((_, i) => widths.slice(0, i).reduce((s, w) => s + w + gap, 0));
	// Early words are framed as a group; once the line is too wide, the camera follows the newest word.
	const targets = widths.map((w, i) => {
		const groupWidth = left[i] + w;
		return groupWidth < width * 0.78 ? groupWidth / 2 : left[i] + w / 2 - width * 0.06;
	});
	const camera = targets.reduce(
		(x, target, i) => (i === 0 ? target : x + (target - x) * tween(frame, i * framesPerWord, 14)),
		0,
	);
	const intro = tween(frame, 0, 14);
	const active = Math.min(words.length - 1, Math.floor(frame / framesPerWord));
	const press =
		clickAt === undefined ? 0 : interpolate(frame, [clickAt, clickAt + 4, clickAt + 12], [0, 1, 0], clamp);
	const fly = clickAt === undefined ? 0 : tween(frame, clickAt - 18, 18);

	return (
		<AbsoluteFill style={{scale: `${1.9 - 0.9 * intro}`}}>
			{words.map((word, i) => {
				const p = tween(frame, i * framesPerWord, 12);
				const past = i < active ? tween(frame, (i + 1) * framesPerWord, 12) : 0;
				return (
					<div
						key={i}
						style={{
							...sans(600),
							position: 'absolute',
							top: '50%',
							left: width / 2 + left[i] - camera,
							fontSize,
							whiteSpace: 'pre',
							translate: `${(1 - p) * 160 * u}px -50%`,
							opacity: p,
							scale: i === active ? `${1 - press * 0.16}` : '1',
						}}
					>
						<span style={{...gradientText(candy), opacity: 1 - past}}>{word}</span>
						<span style={{position: 'absolute', left: 0, color: '#8b7592', opacity: past}}>{word}</span>
					</div>
				);
			})}
			{clickAt !== undefined && frame >= clickAt - 18 ? (
				<div
					style={{
						position: 'absolute',
						left: `${88 - fly * 34}%`,
						top: `${104 - fly * 49 - Math.sin(fly * Math.PI) * 6}%`,
						scale: `${0.6 + fly * 0.4 - press * 0.15}`,
					}}
				>
					<Cursor size={120 * u} />
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** Halo pills bloom outward while the centre label counts up, then swaps to a final word. */
export const PillCounter: React.FC<{
	from?: number;
	to?: number;
	suffix?: string;
	finalLabel?: string;
	swapAt?: number;
}> = ({from = 2, to = 10, suffix = 'x better', finalLabel = 'Feedback', swapAt = 68}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const grow = tween(frame, 8, 18, 0, 1, ease.back);
	const value = Math.round(tween(frame, 14, 40, from, to));
	const swap = tween(frame, swapAt, 12);
	const push = 1 + tween(frame, swapAt - 4, 24, 0, 0.45, ease.inOut);
	return (
		<AbsoluteFill style={{background: '#fcfaff', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', scale: `${push}`}}>
				{[5, 4, 3, 2, 1].map((ring) => {
					const p = tween(frame, ring * 2, 20);
					const breathe = 1 + Math.sin(frame / 12 - ring * 0.7) * 0.025;
					return (
						<div
							key={ring}
							style={{
								position: 'absolute',
								width: (440 + ring * 270) * u,
								height: (140 + ring * 220) * u,
								borderRadius: 999 * u,
								background: 'rgba(186, 52, 244, 0.17)',
								scale: `${p * breathe}`,
								opacity: p,
							}}
						/>
					);
				})}
				<div
					style={{
						...sans(600),
						width: 500 * u * grow,
						height: 160 * u * grow,
						borderRadius: 999 * u,
						background: 'linear-gradient(100deg, #fbe9f6, #ddd8fb)',
						boxShadow: `0 ${10 * u}px ${30 * u}px rgba(90, 20, 140, 0.18)`,
						position: 'relative',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						overflow: 'hidden',
						fontSize: 70 * u,
						color: '#17101f',
						whiteSpace: 'pre',
					}}
				>
					<span style={{translate: `0 ${-swap * 130}%`, opacity: (1 - swap) * tween(frame, 14, 8)}}>
						{value}
						{suffix}
					</span>
					<span style={{...gradientText(candy), position: 'absolute', translate: `0 ${(1 - swap) * 130}%`}}>
						{finalLabel}
					</span>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
