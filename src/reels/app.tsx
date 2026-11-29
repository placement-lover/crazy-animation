import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, tween, useUnit} from '../core';
import {sans} from './shared';

/** App-ad moves: a notification pile-up, a calm calendar card and a splitting photo strip. */

const accent = '#f4683c';

export const WarmGlow: React.FC<{children?: React.ReactNode}> = ({children}) => {
	const frame = useCurrentFrame();
	const x = 30 + Math.sin(frame / 22) * 18;
	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(circle at ${x}% 30%, #ffdc93 0%, transparent 55%), radial-gradient(circle at ${100 - x}% 80%, #ff9455 0%, transparent 60%), #ffbb7d`,
				overflow: 'hidden',
			}}
		>
			{children}
		</AbsoluteFill>
	);
};

const glass = (u: number): React.CSSProperties => ({
	background: 'rgba(255, 247, 236, 0.72)',
	border: `${2 * u}px solid rgba(255,255,255,0.75)`,
	borderRadius: 30 * u,
	boxShadow: `0 ${18 * u}px ${50 * u}px rgba(150, 60, 10, 0.18)`,
});

export type Note = {from: string; message: string; color?: string};

const NoteCard: React.FC<Note> = ({from, message, color = accent}) => {
	const u = useUnit();
	return (
		<div style={{...glass(u), display: 'flex', alignItems: 'center', gap: 28 * u, padding: `${30 * u}px ${42 * u}px`, whiteSpace: 'nowrap'}}>
			<div
				style={{
					...sans(700),
					width: 92 * u,
					height: 92 * u,
					borderRadius: '50%',
					background: color,
					color: '#fff',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: 44 * u,
				}}
			>
				{from.slice(0, 1)}
			</div>
			<div>
				<div style={{...sans(700), fontSize: 36 * u, color: '#1c1210'}}>{from}</div>
				<div style={{...sans(500), fontSize: 38 * u, color: '#3a2a24'}}>{message}</div>
			</div>
		</div>
	);
};

/** Places for the background cards: x and y in percent, then depth (below 1 is far, above 1 near). */
const SLOTS: [number, number, number][] = [
	[30, 20, 0.7],
	[70, 19, 1.05],
	[11, 47, 0.85],
	[34, 75, 0.78],
	[70, 74, 0.82],
	[88, 47, 0.5],
	[78, 91, 0.55],
	[14, 88, 0.5],
	[54, 90, 0.42],
	[50, 11, 0.4],
	[92, 14, 1.5],
];

/**
 * Cards pile up at different depths, out of focus when far or very near,
 * then the camera rushes into the first one.
 */
export const NotificationStorm: React.FC<{notes: Note[]; every?: number; rushAt?: number}> = ({
	notes,
	every = 5,
	rushAt = 66,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const [focus, ...rest] = notes;
	const rush = tween(frame, rushAt, 24, 0, 1, (t) => t * t * t);
	const push = 1 + tween(frame, 0, rushAt, 0, 0.14, ease.inOut) + rush * 4.5;
	return (
		<WarmGlow>
			<AbsoluteFill style={{scale: `${push}`, filter: `blur(${rush * 7 * u}px)`, opacity: 1 - tween(frame, rushAt + 19, 5)}}>
				{rest.map((note, i) => {
					const [x, y, depth] = SLOTS[i % SLOTS.length];
					const p = tween(frame, 6 + i * every, 6, 0, 1, ease.back);
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: `${x}%`,
								top: `${y}%`,
								translate: '-50% -50%',
								scale: `${p * depth * (1 + (depth - 0.8) * tween(frame, 0, rushAt, 0, 0.25))}`,
								filter: `blur(${Math.max(0, Math.abs(depth - 0.85) - 0.12) * 14 * u}px)`,
								opacity: 0.55 + Math.min(depth, 1) * 0.45,
							}}
						>
							<NoteCard {...note} />
						</div>
					);
				})}
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<div style={{scale: `${1.05 + random('wobble') * 0.05}`}}>
						<NoteCard {...focus} />
					</div>
				</AbsoluteFill>
			</AbsoluteFill>
		</WarmGlow>
	);
};

/** A frosted calendar grows in, fills chosen dates one by one, then narrows to a slot. */
export const GlassCalendar: React.FC<{heading?: string; picks?: number[]; narrowAt?: number}> = ({
	heading = 'Next session: Thu 8, 10:00',
	picks = [8, 15, 22],
	narrowAt = 72,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const arrive = tween(frame, 0, 20);
	const narrow = tween(frame, narrowAt, 14, 0, 1, ease.inOut);
	const width = 1060;
	return (
		<WarmGlow>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<div
					style={{
						...glass(u),
						width: width * u * (1 - narrow * 0.78),
						height: 640 * u,
						overflow: 'hidden',
						display: 'flex',
						justifyContent: 'center',
						scale: `${0.5 + arrive * 0.5 + frame * 0.0012}`,
						opacity: arrive,
					}}
				>
					<div style={{width: width * u, flexShrink: 0, padding: `${56 * u}px ${70 * u}px`, boxSizing: 'border-box'}}>
						<div style={{...sans(600), fontSize: 44 * u, color: '#1c1210', marginBottom: 40 * u}}>{heading}</div>
						<div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: 26 * u, justifyItems: 'center'}}>
							{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
								<div key={i} style={{...sans(500), fontSize: 32 * u, color: '#8a6a5c'}}>
									{day}
								</div>
							))}
							{Array.from({length: 21}, (_, i) => {
								const date = i + 4;
								const order = picks.indexOf(date);
								const fill = order < 0 ? 0 : tween(frame, 24 + order * 9, 9, 0, 1, ease.back);
								return (
									<div
										key={date}
										style={{
											...sans(600),
											position: 'relative',
											width: 86 * u,
											height: 86 * u,
											borderRadius: '50%',
											background: '#fff',
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
											fontSize: 34 * u,
											color: fill > 0.5 ? '#fff' : '#1c1210',
											opacity: tween(frame, 6 + i * 0.5, 8),
										}}
									>
										<span style={{position: 'absolute', inset: 0, borderRadius: '50%', background: accent, scale: `${fill}`}} />
										<span style={{position: 'relative'}}>{date}</span>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</AbsoluteFill>
		</WarmGlow>
	);
};

/** Words fade from dim to full, one after another. */
export const WordFade: React.FC<{text: string; delay?: number; every?: number; size?: number; color?: string}> = ({
	text,
	delay = 0,
	every = 5,
	size = 76,
	color = '#fff',
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<div style={{...sans(600), fontSize: size * u, color, display: 'flex', gap: '0.26em', whiteSpace: 'pre'}}>
			{text.split(' ').map((word, i) => (
				<span key={i} style={{opacity: tween(frame, delay + i * every, 9)}}>
					{word}
				</span>
			))}
		</div>
	);
};

/**
 * One slim strip opens, then more slide out sideways until the frame is split.
 * Pass photos or video as `panels`; colour fills stand in when none are given.
 */
export const PanelSplit: React.FC<{caption: string; panels?: React.ReactNode[]}> = ({caption, panels}) => {
	const frame = useCurrentFrame();
	const {width} = useVideoConfig();
	const open = tween(frame, 4, 30, 0, 1, ease.inOut);
	const content =
		panels ??
		['#6b4636, #2c1c18', '#3d5566, #141f29', '#75604a, #2e241b', '#8a5a3c, #33201a'].map((pair) => (
			<AbsoluteFill key={pair} style={{background: `linear-gradient(160deg, ${pair})`}} />
		));
	const strip = width / content.length;
	// The strips together grow from one slim slot to the full width.
	const total = width * (0.25 + open * 0.75);
	return (
		<WarmGlow>
			<div
				style={{
					position: 'absolute',
					top: 0,
					bottom: 0,
					left: (width - total) / 2,
					width: total,
					overflow: 'hidden',
					// Keeps the panels' stacking order below the caption.
					isolation: 'isolate',
				}}
			>
				{content.map((panel, i) => {
					const x = (i * (total - strip)) / Math.max(1, content.length - 1);
					return (
						<div
							key={i}
							style={{position: 'absolute', top: 0, bottom: 0, left: x, width: strip + 1, overflow: 'hidden', zIndex: content.length - i}}
						>
							<AbsoluteFill style={{scale: `${1.12 - open * 0.12}`}}>{panel}</AbsoluteFill>
						</div>
					);
				})}
				<AbsoluteFill style={{background: 'rgba(0,0,0,0.28)', zIndex: content.length + 1}} />
			</div>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<WordFade text={caption} delay={14} />
			</AbsoluteFill>
		</WarmGlow>
	);
};
