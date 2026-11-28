import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {palette, useUnit} from '../core';

/** Soft colour blobs drifting like northern lights. */
export const Aurora: React.FC<{colors?: string[]; background?: string}> = ({
	colors = [palette.violet, palette.pink, palette.blue, palette.cyan],
	background = palette.ink,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<AbsoluteFill style={{background, overflow: 'hidden'}}>
			{colors.map((color, i) => (
				<div
					key={color + i}
					style={{
						position: 'absolute',
						width: 900 * u,
						height: 900 * u,
						borderRadius: '50%',
						background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
						left: `${(i / colors.length) * 90 - 10 + Math.sin(frame / 28 + i * 2) * 12}%`,
						top: `${10 + Math.cos(frame / 36 + i * 1.7) * 28}%`,
						mixBlendMode: 'screen',
					}}
				/>
			))}
		</AbsoluteFill>
	);
};

/** Retro perspective grid scrolling toward the camera, with a sunset disc. */
export const GridFloor: React.FC<{line?: string}> = ({line = palette.pink}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const u = useUnit();
	const horizon = height * 0.55;
	const depth = height - horizon;
	const scroll = (frame / 18) % 1;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#12002b 0%, #3b0a57 55%, #0b0015 55%)', overflow: 'hidden'}}>
			<div
				style={{
					position: 'absolute',
					left: '50%',
					top: '55%',
					width: 520 * u,
					height: 520 * u,
					translate: '-50% -72%',
					borderRadius: '50%',
					background: `linear-gradient(${palette.orange}, ${palette.pink})`,
					clipPath: 'inset(0 0 28% 0)',
				}}
			/>
			<svg width={width} height={height} style={{position: 'absolute'}}>
				<g stroke={line} strokeWidth={3 * u}>
					{Array.from({length: 29}, (_, i) => (
						<line key={`v${i}`} x1={width / 2} y1={horizon} x2={width / 2 + (i - 14) * 260 * u} y2={height} />
					))}
					{/* Row spacing shrinks with distance: y is proportional to 1 / z. */}
					{Array.from({length: 18}, (_, i) => {
						const y = horizon + depth / (i + 1 - scroll);
						return <line key={`h${i}`} x1={0} y1={y} x2={width} y2={y} opacity={Math.min(1, (y - horizon) / (60 * u))} />;
					})}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** Stars rushing outward from the centre. */
export const Starfield: React.FC<{count?: number; color?: string}> = ({count = 220, color = palette.white}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const u = useUnit();
	return (
		<AbsoluteFill style={{background: palette.ink}}>
			<svg width={width} height={height}>
				{Array.from({length: count}, (_, i) => {
					const angle = random(`a${i}`) * Math.PI * 2;
					const life = (random(`o${i}`) + frame / (50 + random(`s${i}`) * 60)) % 1;
					const reach = Math.hypot(width, height) / 2;
					const r1 = life ** 2.2 * reach;
					const r2 = r1 + life * 60 * u;
					return (
						<line
							key={i}
							x1={width / 2 + Math.cos(angle) * r1}
							y1={height / 2 + Math.sin(angle) * r1}
							x2={width / 2 + Math.cos(angle) * r2}
							y2={height / 2 + Math.sin(angle) * r2}
							stroke={color}
							strokeWidth={(1 + life * 4) * u}
							strokeLinecap="round"
							opacity={life}
						/>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

/** Animated film grain overlay. Place it above any scene. */
export const FilmGrain: React.FC<{opacity?: number}> = ({opacity = 0.22}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
			<svg width="100%" height="100%">
				<filter id="ca-grain">
					<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={frame % 24} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter="url(#ca-grain)" />
			</svg>
		</AbsoluteFill>
	);
};
