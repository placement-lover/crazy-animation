import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {tween, useUnit} from '../core';
import {sans, serif} from './shared';

/** Editorial brand-spot moves: quiet word builds, a rapid word wall and a slash logo reveal. */

const blue = '#2e56d3';
const navy = '#1c2340';

/** Words appear one at a time with no tween, then a serif word slides in to finish. */
export const WordBuild: React.FC<{
	text: string;
	accent: string;
	every?: number;
	accentAt?: number;
	size?: number;
}> = ({text, accent, every = 6, accentAt = 42, size = 92}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const words = text.split(' ').slice(0, Math.floor(frame / every));
	const p = tween(frame, accentAt, 12);
	return (
		<AbsoluteFill style={{background: '#f6f4f4', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{...sans(500), fontSize: size * u, color: navy, whiteSpace: 'pre', display: 'flex', alignItems: 'baseline'}}>
				{words.join(' ')}
				{frame >= accentAt ? (
					<span
						style={{
							...serif(),
							color: blue,
							marginLeft: `${0.24 + (1 - p) * 1.6}em`,
							fontSize: '1.08em',
							opacity: tween(frame, accentAt, 4),
						}}
					>
						{accent}
					</span>
				) : null}
			</div>
		</AbsoluteFill>
	);
};

/** A wall of dim words with one serif word in the centre; both reshuffle on every beat. */
export const WordWall: React.FC<{words: string[]; every?: number; background?: string}> = ({
	words,
	every = 13,
	background = blue,
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const beat = Math.floor(frame / every);
	const filler = (seed: string, count: number) =>
		Array.from({length: count}, (_, i) => words[Math.floor(random(`${seed}-${beat}-${i}`) * words.length)]).join(' ');
	const rows = 13;
	const middle = Math.floor(rows / 2);
	return (
		<AbsoluteFill style={{background, overflow: 'hidden', justifyContent: 'center', alignItems: 'center'}}>
			{Array.from({length: rows}, (_, row) => (
				<div
					key={row}
					style={{
						...sans(500),
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'baseline',
						gap: '0.26em',
						whiteSpace: 'pre',
						fontSize: 86 * u,
						lineHeight: 1.12,
						height: 96 * u,
						color: navy,
					}}
				>
					{row === middle ? (
						<>
							{/* Equal flex boxes keep the hero word exactly centred. */}
							<span style={{flex: 1, minWidth: 0, display: 'flex', justifyContent: 'flex-end', width: 900 * u}}>
								{filler('left', 4)}
							</span>
							<span style={{...serif(), color: '#fff', fontSize: '1.12em', letterSpacing: 0}}>
								{words[beat % words.length]}
							</span>
							<span style={{flex: 1, minWidth: 0, width: 900 * u}}>{filler('right', 4)}</span>
						</>
					) : (
						filler(`row${row}`, 9)
					)}
				</div>
			))}
		</AbsoluteFill>
	);
};

/** A slanted bar covers the wordmark, then narrows into the slash between its two halves. */
export const SlashReveal: React.FC<{left: string; right: string; delay?: number; background?: string; accent?: string}> = ({
	left,
	right,
	delay = 8,
	background = '#0c2448',
	accent = '#0a57e0',
}) => {
	const frame = useCurrentFrame();
	const u = useUnit();
	const p = tween(frame, delay, 22);
	const side: React.CSSProperties = {...sans(700), fontSize: 190 * u, color: '#fff', letterSpacing: '0.02em'};
	return (
		<AbsoluteFill style={{background, alignItems: 'center', justifyContent: 'center'}}>
			<div style={{display: 'flex', alignItems: 'center'}}>
				<span style={side}>{left}</span>
				<span style={{width: 100 * u, height: 150 * u, position: 'relative', zIndex: 1}}>
					<span
						style={{
							position: 'absolute',
							top: 0,
							bottom: 0,
							left: '50%',
							width: (760 - p * 710) * u,
							translate: '-50% 0',
							transform: 'skewX(-24deg)',
							background: accent,
							opacity: tween(frame, delay - 6, 6),
						}}
					/>
				</span>
				<span style={side}>{right}</span>
			</div>
		</AbsoluteFill>
	);
};
