import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ease, tween, useUnit} from '../core';
import {faceStyle} from './faces';
import {Line, PairingName, pairings} from './presets';

export type FontPairProps = {
	preset: PairingName;
	/** Replace the demo words. */
	top?: string;
	bottom?: string;
	color?: string;
	softColor?: string;
	scale?: number;
	delay?: number;
};

/** A two-line type lockup: the main word rises, the accent line follows. */
export const FontPair: React.FC<FontPairProps> = ({
	preset,
	top,
	bottom,
	color = '#2f2f2f',
	softColor = color,
	scale = 1,
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const k = useUnit() * scale;
	const {layout, gap = 4, swap, ...pairing} = pairings[preset];
	const first = {...pairing.top, text: top ?? pairing.top.text};
	const second = {...pairing.bottom, text: bottom ?? pairing.bottom.text};

	const style = (line: Line): React.CSSProperties => ({
		...faceStyle(line.face),
		fontSize: line.size * k,
		letterSpacing: `${line.tracking ?? 0}em`,
		// Trailing tracking would push centred text off centre.
		marginRight: `${-(line.tracking ?? 0)}em`,
		color: line.soft ? softColor : color,
		lineHeight: 1.12,
		whiteSpace: 'pre',
		scale: `1 ${line.stretch ?? 1}`,
	});

	const rise = tween(frame, delay, 22);
	const follow = tween(frame, delay + 10, 22);
	// Scripts are written on from left to right.
	const write = tween(frame, delay + 12, 28, 0, 1, ease.inOut);

	const swapped = (text: string, index: number) =>
		[...text].map((char, i) =>
			swap && i === index ? (
				<span
					key={i}
					style={{
						...faceStyle(swap.face),
						fontSize: '1.65em',
						lineHeight: 0,
						verticalAlign: '-0.06em',
						opacity: tween(frame, delay + 14, 18),
					}}
				>
					{char}
				</span>
			) : (
				char
			),
		);

	const mainStyle: React.CSSProperties = {
		...style(first),
		opacity: rise,
		translate: `0 ${(1 - rise) * 40 * k}px`,
		...(layout === 'outline' ? {color: 'transparent', WebkitTextStroke: `${2 * k}px ${color}`} : null),
	};

	let accent: React.ReactNode;
	if (layout === 'arch') {
		const chars = [...second.text];
		const middle = (chars.length - 1) / 2;
		accent = (
			<div style={{...style(second), display: 'flex', marginTop: gap * k, opacity: follow}}>
				{chars.map((char, i) => {
					const x = (i - middle) / (middle || 1);
					return (
						<span key={i} style={{translate: `0 ${(x * x - 1) * 14 * k}px`, rotate: `${x * 10}deg`}}>
							{char}
						</span>
					);
				})}
			</div>
		);
	} else if (layout === 'overlap' || layout === 'outline') {
		accent = (
			<div
				style={{
					...style(second),
					position: layout === 'outline' ? 'absolute' : 'relative',
					marginTop: layout === 'outline' ? 0 : gap * k,
					rotate: layout === 'outline' ? '-8deg' : '0deg',
					// At 0 the right inset passes the left edge, so no stray swash shows early.
					clipPath: `inset(-60% ${(1 - write) * 140 - 20}% -60% -20%)`,
				}}
			>
				{second.text}
			</div>
		);
	} else {
		accent = (
			<div
				style={{
					...style(second),
					marginTop: gap * k,
					opacity: follow,
					translate: `0 ${(1 - follow) * 26 * k}px`,
				}}
			>
				{layout === 'swap' && swap ? swapped(second.text, swap.bottom) : second.text}
			</div>
		);
	}

	return (
		<div style={{position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
			<div style={mainStyle}>{layout === 'swap' && swap ? swapped(first.text, swap.top) : first.text}</div>
			{accent}
		</div>
	);
};
