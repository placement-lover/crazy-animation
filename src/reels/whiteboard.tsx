import {loadFont as chewy} from '@remotion/google-fonts/Chewy';
import {loadFont as patrickHand} from '@remotion/google-fonts/PatrickHand';
import {loadFont as shadows} from '@remotion/google-fonts/ShadowsIntoLight';
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, tween, useUnit} from '../core';

/** Hand-drawn whiteboard moves: marker strokes, rings, boxes, mind maps and doodles. */

const latin = {subsets: ['latin' as const]};
export const handType = {
	print: patrickHand('normal', {...latin, weights: ['400']}).fontFamily,
	bold: chewy('normal', {...latin, weights: ['400']}).fontFamily,
	thin: shadows('normal', {...latin, weights: ['400']}).fontFamily,
};

export const marker = {
	blue: '#1383f0',
	red: '#ff4a22',
	berry: '#e0145a',
	yellow: '#f5d92f',
	green: '#22e696',
	ink: '#15131a',
};

export const Whiteboard: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill
		style={{
			background: 'radial-gradient(ellipse at 50% 50%, #f6f5f4 55%, #fbefe6 100%)',
			overflow: 'hidden',
		}}
	>
		{children}
	</AbsoluteFill>
);

/**
 * A path that draws itself. Coordinates are in 1920x1080 board space;
 * the SVG is scaled to the canvas.
 */
export const Stroke: React.FC<{
	d: string;
	delay?: number;
	duration?: number;
	color?: string;
	width?: number;
	opacity?: number;
	cap?: 'round' | 'butt' | 'square';
}> = ({d, delay = 0, duration = 18, color = marker.ink, width = 6, opacity = 1, cap = 'round'}) => {
	const frame = useCurrentFrame();
	const p = tween(frame, delay, duration, 0, 1, ease.inOut);
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
			<path
				d={d}
				fill="none"
				stroke={color}
				strokeWidth={width}
				strokeLinecap={cap}
				strokeLinejoin="round"
				pathLength={1}
				strokeDasharray="1 1"
				strokeDashoffset={1 - p}
				opacity={p > 0 ? opacity : 0}
			/>
		</svg>
	);
};

/** Handwriting typed one letter at a time, centred on a board position. */
export const HandText: React.FC<{
	text: string;
	x?: number;
	y?: number;
	size?: number;
	delay?: number;
	every?: number;
	face?: keyof typeof handType;
	color?: string;
	tilt?: number;
}> = ({text, x = 960, y = 540, size = 80, delay = 0, every = 2, face = 'print', color = marker.ink, tilt = 0}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<div
			style={{
				position: 'absolute',
				left: `${(x / 1920) * 100}%`,
				top: `${(y / 1080) * 100}%`,
				translate: '-50% -50%',
				rotate: `${tilt}deg`,
				fontFamily: handType[face],
				fontSize: size * u,
				lineHeight: 1,
				textAlign: 'center',
				whiteSpace: 'pre',
				color,
			}}
		>
			{[...text].map((char, i) => (
				<span key={i} style={{opacity: tween(frame, delay + i * every, 3)}}>
					{char}
				</span>
			))}
		</div>
	);
};

/** A marker swipes back and forth to build a patch, then the word is written on it. */
export const MarkerType: React.FC<{text: string; color?: string; delay?: number}> = ({
	text,
	color = marker.blue,
	delay = 0,
}) => (
	<>
		<Stroke d="M 640 505 C 850 465, 1060 450, 1290 450" color={color} width={105} delay={delay} duration={9} cap="square" />
		<Stroke d="M 1285 525 C 1070 540, 880 565, 650 600" color={color} width={105} delay={delay + 9} duration={10} cap="square" />
		<Stroke d="M 660 585 C 860 590, 1050 590, 1270 625" color={color} width={80} delay={delay + 19} duration={10} cap="square" />
		<HandText text={text} y={535} size={210} delay={delay + 18} every={3} />
	</>
);

const ring = (cx: number, cy: number, rx: number, ry: number) =>
	// Starts and ends off-centre so the two ends cross, like a real pen.
	`M ${cx - rx * 0.75} ${cy - ry * 0.75} C ${cx - rx * 0.2} ${cy - ry * 1.25}, ${cx + rx * 1.05} ${cy - ry}, ${cx + rx} ${cy} ` +
	`C ${cx + rx * 0.97} ${cy + ry * 1.2}, ${cx - rx * 1.05} ${cy + ry * 1.15}, ${cx - rx} ${cy + ry * 0.05} ` +
	`C ${cx - rx * 0.98} ${cy - ry * 0.6}, ${cx - rx * 0.55} ${cy - ry}, ${cx - rx * 0.25} ${cy - ry * 1.02}`;

/** A ring is drawn around a word while it types. Use a thick coloured `width` for a loud version. */
export const HandCircle: React.FC<{
	text: string;
	color?: string;
	width?: number;
	delay?: number;
	size?: number;
}> = ({text, color = marker.ink, width = 7, delay = 0, size = 120}) => (
	<>
		<Stroke d={ring(960, 540, 400, 300)} color={color} width={width} delay={delay} duration={22} />
		<HandText text={text} size={size} delay={delay + 8} />
	</>
);

/** A thick marker box drawn one side after another around a headline. */
export const MarkerBox: React.FC<{text: string; color?: string; delay?: number}> = ({
	text,
	color = marker.blue,
	delay = 0,
}) => {
	const sides = [
		'M 560 330 C 800 320, 1100 300, 1360 290',
		'M 1355 295 C 1370 450, 1385 600, 1400 760',
		'M 1395 755 C 1100 765, 850 775, 570 790',
		'M 575 785 C 560 640, 555 500, 555 335',
	];
	return (
		<>
			{sides.map((d, i) => (
				<Stroke key={d} d={d} color={color} width={80} delay={delay + i * 7} duration={8} cap="square" />
			))}
			<HandText text={text} size={170} face="bold" delay={delay + 10} />
		</>
	);
};

/** A yellow highlighter passes over each word in turn. */
export const HighlighterPass: React.FC<{words: string[]; color?: string; every?: number}> = ({
	words,
	color = marker.yellow,
	every = 18,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 50 * u}}>
			{words.map((word, i) => (
				<div
					key={word}
					style={{
						fontFamily: handType.print,
						fontSize: 140 * u,
						lineHeight: 1,
						color: marker.ink,
						position: 'relative',
						rotate: `${(random(`tilt${i}`) - 0.5) * 7}deg`,
						opacity: tween(frame, i * 4, 8),
					}}
				>
					<span
						style={{
							position: 'absolute',
							inset: `6% -4% 0`,
							background: color,
							borderRadius: 12 * u,
							scale: `${tween(frame, 20 + i * every, 14, 0, 1, ease.inOut)} 1`,
							transformOrigin: 'left',
						}}
					/>
					<span style={{position: 'relative'}}>{word}</span>
				</div>
			))}
		</AbsoluteFill>
	);
};

const DOODLES = [
	'M 10 85 L 50 8 L 82 88 L 5 35 L 95 32 Z',
	'M 50 55 C 62 48, 62 68, 46 68 C 26 66, 30 32, 56 30 C 90 30, 90 86, 46 90 C 4 90, 0 20, 52 8',
	'M 50 50 C 20 15, 0 40, 5 55 C 12 82, 35 70, 50 50 C 65 30, 88 18, 95 45 C 100 62, 80 85, 50 50',
	'M 2 55 l 12 -18 l 12 30 l 12 -30 l 12 30 l 12 -30 l 12 30 l 12 -30 l 14 20',
	'M 50 8 L 92 85 L 8 85 Z',
	'M 5 60 C 30 40, 55 38, 90 48 M 70 28 L 93 48 L 68 66',
	'M 30 10 L 22 90 M 70 10 L 62 90 M 10 35 L 90 30 M 8 68 L 88 63',
	'M 50 12 C 76 10, 92 32, 88 55 C 84 82, 58 94, 36 86 C 10 74, 6 44, 22 26 C 30 17, 40 12, 56 14',
];

/** One small hand-drawn symbol at a board position. It jitters slightly once drawn. */
export const Doodle: React.FC<{
	shape: number;
	x: number;
	y: number;
	size?: number;
	color?: string;
	delay?: number;
}> = ({shape, x, y, size = 110, color = marker.ink, delay = 0}) => {
	const frame = useCurrentFrame();
	const {width} = useVideoConfig();
	const k = (size * width) / 1920;
	const p = tween(frame, delay, 16, 0, 1, ease.inOut);
	const boil = Math.floor(frame / 5);
	return (
		<svg
			viewBox="-8 -8 116 116"
			width={k}
			height={k}
			style={{
				position: 'absolute',
				left: `${(x / 1920) * 100}%`,
				top: `${(y / 1080) * 100}%`,
				translate: '-50% -50%',
				rotate: `${(random(`boil${shape}-${boil}`) - 0.5) * 7}deg`,
				overflow: 'visible',
			}}
		>
			<path
				d={DOODLES[shape % DOODLES.length]}
				fill="none"
				stroke={color}
				strokeWidth={5}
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

/** A sheet of doodles drawing on in a grid. */
export const DoodleSheet: React.FC = () => (
	<>
		{Array.from({length: 18}, (_, i) => (
			<Doodle
				key={i}
				shape={i}
				x={285 + (i % 6) * 270}
				y={270 + Math.floor(i / 6) * 270}
				size={160}
				color={[marker.ink, marker.blue, marker.red][Math.floor(i / 6)]}
				delay={i * 3}
			/>
		))}
	</>
);

type Branch = {label: string; x: number; y: number};

/**
 * A mind map: the centre ring draws, then each spoke and label in turn,
 * while the camera drifts across the board.
 */
export const MindMap: React.FC<{centre: string; branches: Branch[]; every?: number}> = ({
	centre,
	branches,
	every = 12,
}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill style={{scale: `${1.14 - tween(frame, 0, 90) * 0.14}`, rotate: `${Math.sin(frame / 45) * 1.6}deg`}}>
			<Stroke d={ring(960, 540, 220, 185)} duration={18} />
			<HandText text={centre} size={84} delay={8} />
			{branches.map((b, i) => {
				const dx = b.x - 960;
				const dy = b.y - 540;
				const length = Math.hypot(dx, dy);
				const at = (d: number) => `${960 + (dx / length) * d} ${540 + (dy / length) * d}`;
				const start = 22 + i * every;
				return (
					<React.Fragment key={b.label}>
						<Stroke d={`M ${at(250)} L ${at(length - 110)}`} delay={start} duration={7} width={5} />
						<HandText text={b.label} x={b.x} y={b.y} size={84} delay={start + 6} every={1} tilt={(random(`m${i}`) - 0.5) * 14} />
					</React.Fragment>
				);
			})}
			<Doodle shape={1} x={260} y={560} color={marker.red} delay={30} />
			<Doodle shape={2} x={900} y={130} color={marker.blue} delay={48} />
			<Doodle shape={6} x={300} y={930} color="#8a8790" delay={62} />
		</AbsoluteFill>
	);
};

/** A drawn arrow leads the camera from one idea to the next. */
export const ArrowPan: React.FC<{from: string; to: string; at?: number}> = ({from, to, at = 30}) => {
	const frame = useCurrentFrame();
	const travel = tween(frame, at + 6, 28, 0, 1, ease.inOut);
	const blur = Math.sin(travel * Math.PI) * 9;
	return (
		<AbsoluteFill style={{translate: `${-travel * 100}% 0`, filter: `blur(${blur}px)`}}>
			<HandCircle text={from} />
			<AbsoluteFill style={{left: '100%'}}>
				<HandCircle text={to} delay={at + 22} />
			</AbsoluteFill>
			{/* The arrow lives on a board twice as wide, bridging the two ideas. */}
			<AbsoluteFill style={{left: '50%'}}>
				<Stroke d="M 460 620 C 760 800, 1120 800, 1420 640" delay={at} duration={26} width={9} />
				<Stroke d="M 1345 645 L 1425 637 L 1400 715" delay={at + 26} duration={6} width={9} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
