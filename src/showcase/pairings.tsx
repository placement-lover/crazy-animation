import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FilmGrain, tween, useUnit} from '../library';
import {FaceName, faces, faceStyle} from '../pairings/faces';
import {FontPair, FontPairProps} from '../pairings/FontPair';
import {formulaPairings, modernPairings, PairingName, retroPairings} from '../pairings/presets';

/** Boards are 1200x1800; this keeps preset sizes equal to board pixels. */
const BOARD = 1080 / 1200;

type Theme = {background: string; ink: string; soft: string; grain?: boolean};

const themes = {
	modern: {background: '#f2f2f2', ink: '#2f2f2f', soft: '#2f2f2f'},
	formula: {background: '#f2ede9', ink: '#230a04', soft: '#938373', grain: true},
	retro: {background: '#f2ebdd', ink: '#c64354', soft: '#c64354', grain: true},
	luxury: {background: '#fefdf9', ink: '#1a311c', soft: '#1a311c'},
} satisfies Record<string, Theme>;

const Title: React.FC<{text: string; color: string}> = ({text, color}) => {
	const u = useUnit() * BOARD;
	return (
		<div style={{...faceStyle('outfit'), fontSize: 66 * u, color, textAlign: 'center', paddingTop: 54 * u}}>{text}</div>
	);
};

const pairBoard = (title: string, names: string[], theme: Theme): React.FC => {
	const Board = () => {
		const u = useUnit() * BOARD;
		return (
			<AbsoluteFill style={{background: theme.background}}>
				<Title text={title} color={theme.ink} />
				<div
					style={{
						flex: 1,
						display: 'grid',
						gridTemplateColumns: '1fr 1fr',
						gridAutoRows: '1fr',
						padding: `${20 * u}px 0 ${40 * u}px`,
					}}
				>
					{(names as PairingName[]).map((name, i) => (
						<div
							key={name}
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								// An odd last pair sits centred across both columns.
								gridColumn: i === names.length - 1 && names.length % 2 ? 'span 2' : undefined,
							}}
						>
							<FontPair preset={name} color={theme.ink} softColor={theme.soft} scale={BOARD} delay={i * 2} />
						</div>
					))}
				</div>
				{theme.grain ? <FilmGrain opacity={0.28} /> : null}
			</AbsoluteFill>
		);
	};
	return Board;
};

type Group = [heading: string, names: FaceName[]];

const luxuryGroups: Group[] = [
	['Heavy swash serif', ['dmSerif', 'abril', 'yeseva']],
	['Tall contrast serif', ['bodoni', 'oranienbaum']],
	['Hairline', ['italiana', 'poiret']],
	['Elegant text serif', ['cormorant', 'marcellus', 'gilda']],
	['Flared sans caps', ['tenor']],
	['Formal script', ['greatVibes', 'alexBrush', 'pinyon', 'italianno']],
];

const displayGroups: Group[] = [
	['Techno', ['orbitron', 'audiowide', 'michroma', 'syncopate']],
	['Condensed poster', ['anton', 'fjalla', 'bebas', 'oswald']],
	['Friendly geometric', ['figtree', 'outfit', 'quicksand', 'bricolage']],
	['Chunky and retro', ['lilita', 'fraunces', 'amaranth']],
	['Brush script', ['lobster', 'kaushan', 'damion', 'leckerli']],
];

const specimenBoard = (title: string, groups: Group[], theme: Theme): React.FC => {
	const Board = () => {
		const frame = useCurrentFrame();
		const u = useUnit() * BOARD;
		return (
			<AbsoluteFill style={{background: theme.background}}>
				<Title text={title} color={theme.ink} />
				<div style={{columnCount: 2, columnGap: 30 * u, padding: `${50 * u}px ${40 * u}px`}}>
					{groups.map(([heading, names], g) => (
						<div key={heading} style={{breakInside: 'avoid', marginBottom: 56 * u, textAlign: 'center'}}>
							<div
								style={{
									...faceStyle('inter'),
									fontSize: 22 * u,
									letterSpacing: '0.18em',
									textTransform: 'uppercase',
									color: theme.soft,
									opacity: 0.65,
									borderBottom: `${1.5 * u}px solid ${theme.ink}`,
									paddingBottom: 8 * u,
								}}
							>
								{heading}
							</div>
							{names.map((name, i) => {
								const p = tween(frame, g * 4 + i * 3, 18);
								return (
									<div
										key={name}
										style={{
											...faceStyle(name),
											fontSize: 64 * u,
											lineHeight: 1.75,
											whiteSpace: 'nowrap',
											color: theme.ink,
											opacity: p,
											translate: `0 ${(1 - p) * 24 * u}px`,
										}}
									>
										{faces[name].name.replace(/ (Display|Italic|Script|Grotesque|Garamond|\d+)$/, '')}
									</div>
								);
							})}
						</div>
					))}
				</div>
			</AbsoluteFill>
		);
	};
	return Board;
};

export const boards: [string, React.FC][] = [
	['PairingsModern', pairBoard('Modern Pairings', Object.keys(modernPairings), themes.modern)],
	['PairingsFormula', pairBoard('Pairing Formula', Object.keys(formulaPairings), themes.formula)],
	['PairingsRetro', pairBoard('Layered Pairings', Object.keys(retroPairings), themes.retro)],
	['SpecimenLuxury', specimenBoard('Luxury Faces', luxuryGroups, themes.luxury)],
	['SpecimenDisplay', specimenBoard('Display Faces', displayGroups, themes.modern)],
];

const hero = (props: FontPairProps, theme: Theme): React.FC => {
	const Hero = () => (
		<AbsoluteFill style={{background: theme.background, alignItems: 'center', justifyContent: 'center'}}>
			<FontPair {...props} color={theme.ink} softColor={theme.soft} />
			{theme.grain ? <FilmGrain opacity={0.28} /> : null}
		</AbsoluteFill>
	);
	return Hero;
};

/** One full-screen demo per layout. */
export const layoutDemos: [string, React.FC][] = [
	['PairStack', hero({preset: 'pleasure', scale: 3}, themes.modern)],
	['PairOverlap', hero({preset: 'success', scale: 3.4}, themes.retro)],
	['PairOutline', hero({preset: 'stroke', scale: 3.4}, themes.retro)],
	['PairLetterSwap', hero({preset: 'beauty', scale: 3.4}, themes.retro)],
	['PairArch', hero({preset: 'screen', scale: 3.4}, themes.retro)],
];
