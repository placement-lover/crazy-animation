import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, tween, useUnit} from '../core';
import {sans} from './shared';

/** Flat colour-block moves: a zoom through nested worlds and a title assembled from blocks. */

export const blocks = {
	pink: '#fdb4ea',
	amber: '#feba3a',
	sky: '#25c8fb',
	green: '#1fbf6f',
	violet: '#b983fc',
	orange: '#fb5000',
	grey: '#d4d4d4',
};

const Rect: React.FC<{x: number; y: number; w: number; h: number; color: string}> = ({x, y, w, h, color}) => (
	<div style={{position: 'absolute', left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, background: color}} />
);

const loose: React.ReactNode = (
	<AbsoluteFill style={{background: '#fff'}}>
		<Rect x={22} y={24} w={19} h={22} color={blocks.pink} />
		<Rect x={66} y={26} w={7} h={26} color={blocks.amber} />
		<Rect x={59} y={52} w={13} h={22} color={blocks.grey} />
		<Rect x={60} y={14} w={7} h={12} color="#dedede" />
		<Rect x={27} y={74} w={14} h={6} color="#e8e8e8" />
		<Rect x={23} y={82} w={5} h={9} color={blocks.green} />
		<Rect x={59} y={80} w={9} h={13} color={blocks.sky} />
	</AbsoluteFill>
);

const grid: React.ReactNode = (
	<AbsoluteFill
		style={{
			background: '#030303',
			backgroundImage:
				'linear-gradient(rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.28) 1px, transparent 1px)',
			backgroundSize: '4.1666% 7.4074%',
		}}
	/>
);

const discs: React.ReactNode = (
	<AbsoluteFill style={{background: '#e6e6e6', isolation: 'isolate'}}>
		<Rect x={0} y={52} w={100} h={48} color={blocks.violet} />
		<AbsoluteFill>
			{[
				{color: blocks.amber, left: '-4%', top: '-22%'},
				{color: blocks.pink, left: '44%', top: '-26%'},
				{color: blocks.green, left: '42%', top: '34%'},
			].map((d) => (
				<div
					key={d.color}
					style={{
						position: 'absolute',
						left: d.left,
						top: d.top,
						width: '56%',
						aspectRatio: '1',
						borderRadius: '50%',
						background: d.color,
						mixBlendMode: 'multiply',
					}}
				/>
			))}
		</AbsoluteFill>
	</AbsoluteFill>
);

const rings: React.ReactNode = (
	<AbsoluteFill
		style={{
			background:
				'repeating-radial-gradient(circle at 50% 50%, #1c3328 0 3.1%, #6f9a86 3.1% 3.22%, #1c3328 3.22% 6.2%, #8a7a52 6.2% 6.32%)',
		}}
	/>
);

const paper: React.ReactNode = <AbsoluteFill style={{background: '#ececec'}} />;

/**
 * Zooms through a chain of worlds; each one starts as a small window in the centre of the last.
 * `worlds` are full-frame React nodes, outermost first.
 */
export const InfiniteZoom: React.FC<{
	worlds?: React.ReactNode[];
	delay?: number;
	duration?: number;
	window?: number;
}> = ({worlds = [loose, grid, discs, rings, paper], delay = 10, duration = 70, window = 0.2}) => {
	const frame = useCurrentFrame();
	// Depth is measured in worlds, so every nesting level takes the same time.
	const depth = tween(frame, delay, duration, 0, worlds.length - 1, ease.inOut);
	const creep = 1 + interpolate(frame, [0, delay], [0, 0.05], clamp);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#fff', scale: `${creep}`}}>
			{worlds.map((world, i) => {
				const scale = Math.pow(window, i - depth);
				// Skip worlds that are smaller than a speck or fully covered by a later one.
				if (scale < 0.004 || i < Math.floor(depth) - 1) return null;
				return (
					<AbsoluteFill key={i} style={{scale: `${scale}`, overflow: 'hidden'}}>
						{world}
					</AbsoluteFill>
				);
			})}
		</AbsoluteFill>
	);
};

/** A title assembles letter by letter: outline first, then solid, tinted by blocks behind it. */
export const BlockTitle: React.FC<{lead?: string; title: string; every?: number}> = ({
	lead = 'Introducing',
	title,
	every = 4,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const flash = [blocks.violet, blocks.orange, blocks.green];
	const grow = (start: number) => tween(frame, start, 18);
	const swap = tween(frame, 56, 14, 0, 1, ease.inOut);
	const exit = tween(frame, 80, 10, 0, 1, ease.inOut);
	const block = (style: React.CSSProperties) => (
		<div style={{position: 'absolute', mixBlendMode: 'multiply', ...style}} />
	);
	return (
		<AbsoluteFill style={{background: '#eeeeee', isolation: 'isolate', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{...sans(700), position: 'relative', display: 'flex', fontSize: 250 * u, color: '#050505', translate: `${-exit * 14}% 0`}}>
				{[...title].map((char, i) => {
					const age = frame - 10 - i * every;
					const solid = age >= 6;
					return (
						<span
							key={i}
							style={{
								opacity: age >= 0 ? 1 : 0,
								color: solid ? (age < 9 ? flash[i % flash.length] : '#050505') : 'transparent',
								WebkitTextStroke: solid ? undefined : `${2 * u}px #9a9a9a`,
							}}
						>
							{char}
						</span>
					);
				})}
			</div>
			<div style={{...sans(500), position: 'absolute', top: '30%', fontSize: 52 * u, color: '#111', opacity: tween(frame, 4, 6)}}>
				{lead}
			</div>
			{block({left: '12%', top: '20%', width: '15%', height: '27%', background: blocks.pink, scale: `${grow(0) * (1 - exit)}`})}
			{block({left: '56%', top: '53%', width: `${34 * grow(6) * (1 - swap)}%`, height: '19%', background: blocks.sky})}
			{block({left: '44%', top: '42%', width: `${15 * tween(frame, 62, 14)}%`, height: '12%', background: blocks.green})}
			{Array.from({length: 7}, (_, i) => {
				const p = tween(frame, 14 + i * 6, 8, 0, 1, ease.back);
				const size = (30 + random(`s${i}`) * 90) * u;
				const x = i % 2 === 0 ? 6 + random(`x${i}`) * 16 : 78 + random(`x${i}`) * 16;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: `${x}%`,
							top: `${10 + random(`y${i}`) * 74}%`,
							width: size,
							height: size,
							background: Object.values(blocks)[i],
							scale: `${p}`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
