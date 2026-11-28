import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, palette, tween, useUnit} from '../core';
import {font, FontName} from '../fonts';

const COLORS = [palette.lime, palette.pink, palette.cyan, palette.orange, palette.violet];

/** Confetti shot from the centre, falling under gravity. */
export const ConfettiBurst: React.FC<{count?: number; delay?: number}> = ({count = 140, delay = 0}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const t = frame - delay;
	if (t < 0) return null;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{Array.from({length: count}, (_, i) => {
				const angle = random(`ca${i}`) * Math.PI * 2;
				const speed = 12 + random(`cs${i}`) * 30;
				const drag = (1 - Math.pow(0.93, t)) / 0.07;
				const x = Math.cos(angle) * speed * drag * u;
				const y = (Math.sin(angle) * speed * drag + 0.22 * t * t) * u;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: '50%',
							top: '50%',
							width: 18 * u,
							height: 30 * u,
							background: COLORS[i % COLORS.length],
							translate: `${x}px ${y}px`,
							rotate: `${t * (random(`cr${i}`) * 24 - 12)}deg`,
							scale: `${Math.cos(t / 4 + i)} 1`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};

/** Expanding rings, circles, squares and triangles around a focal point. */
export const ShapeBurst: React.FC<{count?: number; delay?: number}> = ({count = 16, delay = 0}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const p = tween(frame, delay, 34);
	const clips = ['circle(50%)', 'inset(0)', 'polygon(50% 0, 100% 100%, 0 100%)'];
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{Array.from({length: count}, (_, i) => {
				const angle = (i / count) * Math.PI * 2;
				const distance = (300 + random(`sd${i}`) * 220) * u * p;
				const size = (34 + random(`ss${i}`) * 60) * u;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: `calc(50% - ${size / 2}px)`,
							top: `calc(50% - ${size / 2}px)`,
							width: size,
							height: size,
							background: COLORS[i % COLORS.length],
							clipPath: clips[i % clips.length],
							translate: `${Math.cos(angle) * distance}px ${Math.sin(angle) * distance}px`,
							rotate: `${p * 180 + frame}deg`,
							scale: `${tween(frame, delay, 16, 0, 1, ease.back)}`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};

/** Endless scrolling text band. */
export const Marquee: React.FC<{
	text: string;
	speed?: number;
	background?: string;
	color?: string;
	angle?: number;
	offsetY?: number;
	fontName?: FontName;
}> = ({text, speed = 8, background = palette.lime, color = palette.ink, angle = -6, offsetY = 0, fontName = 'anton'}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	// Two identical halves, so sliding by -50% loops without a seam.
	const half = <span style={{paddingRight: '0.5em'}}>{`${text}  ✦  `.repeat(6)}</span>;
	const travel = ((frame * speed) / 40) % 50;
	return (
		<div
			style={{
				position: 'absolute',
				left: '-15%',
				width: '130%',
				top: `calc(50% + ${offsetY * u}px)`,
				translate: '0 -50%',
				rotate: `${angle}deg`,
				background,
				color,
				overflow: 'hidden',
				padding: `${14 * u}px 0`,
			}}
		>
			<div
				style={{
					...font(fontName),
					fontSize: 100 * u,
					whiteSpace: 'pre',
					display: 'flex',
					width: 'max-content',
					translate: `${speed >= 0 ? -travel : -50 - travel}% 0`,
				}}
			>
				{half}
				{half}
			</div>
		</div>
	);
};

/** Rotating circular text with a centre mark. */
export const SpinBadge: React.FC<{text: string; size?: number; color?: string; center?: string}> = ({
	text,
	size = 560,
	color = palette.lime,
	center = '✦',
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const px = size * u;
	return (
		<div style={{position: 'relative', width: px, height: px, scale: `${tween(frame, 0, 20, 0, 1, ease.back)}`}}>
			<svg viewBox="0 0 200 200" width={px} height={px} style={{rotate: `${frame * 1.4}deg`}}>
				<path id="ca-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" fill="none" />
				<text fill={color} fontSize="19" style={font('spaceGrotesk')}>
					<textPath href="#ca-circle" textLength="470" lengthAdjust="spacing">
						{text}
					</textPath>
				</text>
			</svg>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: px * 0.3,
					color,
				}}
			>
				{center}
			</div>
		</div>
	);
};

/** A hand-drawn scribble that draws itself. */
export const Scribble: React.FC<{color?: string; width?: number; delay?: number}> = ({
	color = palette.pink,
	width = 1200,
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const p = tween(frame, delay, 40, 0, 1, ease.inOut);
	return (
		<svg viewBox="0 0 600 160" width={width * u} height={(width * u * 160) / 600} fill="none">
			<path
				d="M20 100 C 90 20, 150 20, 150 80 S 210 150, 270 80 S 350 20, 370 90 S 450 150, 500 70 L 580 45 M 545 25 L 582 44 L 558 80"
				stroke={color}
				strokeWidth="12"
				strokeLinecap="round"
				strokeLinejoin="round"
				pathLength={1}
				strokeDasharray="1 1"
				strokeDashoffset={1 - p}
				opacity={p > 0 ? 1 : 0}
			/>
		</svg>
	);
};

/** Concentric rings pulsing outward. */
export const Ripple: React.FC<{color?: string; rings?: number}> = ({color = palette.cyan, rings = 5}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const u = useUnit();
	return (
		<svg width={width} height={height} style={{position: 'absolute'}}>
			{Array.from({length: rings}, (_, i) => {
				const life = (frame / 60 + i / rings) % 1;
				return (
					<circle
						key={i}
						cx={width / 2}
						cy={height / 2}
						r={(40 + life * 480) * u}
						fill="none"
						stroke={color}
						strokeWidth={(14 * (1 - life) + 1) * u}
						opacity={1 - life}
					/>
				);
			})}
		</svg>
	);
};

/** Circular progress ring with a percentage. */
export const ProgressRing: React.FC<{value?: number; color?: string; size?: number; delay?: number}> = ({
	value = 87,
	color = palette.lime,
	size = 600,
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const current = tween(frame, delay, 55, 0, value, ease.inOut);
	return (
		<div style={{position: 'relative', width: size * u, height: size * u}}>
			<svg viewBox="0 0 100 100" width={size * u} height={size * u} style={{rotate: '-90deg'}}>
				<circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="9" />
				<circle
					cx="50"
					cy="50"
					r="42"
					fill="none"
					stroke={color}
					strokeWidth="9"
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray="100 100"
					strokeDashoffset={100 - current}
				/>
			</svg>
			<div
				style={{
					...font('spaceGrotesk'),
					position: 'absolute',
					inset: 0,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: size * 0.24 * u,
					color: palette.white,
				}}
			>
				{Math.round(current)}%
			</div>
		</div>
	);
};
