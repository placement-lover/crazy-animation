import React from 'react';
import {linearTiming, TransitionSeries, type TransitionPresentation} from '@remotion/transitions';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {
	Aurora,
	blinds,
	BlurIn,
	circleReveal,
	colorFlash,
	ConfettiBurst,
	CountUp,
	diagonalWipe,
	FilmGrain,
	font,
	fonts,
	FontName,
	Glitch,
	glitchCut,
	GradientShine,
	GridFloor,
	HighlightSweep,
	LetterRise,
	Marquee,
	OutlineStack,
	palette,
	ProgressRing,
	Ripple,
	Scramble,
	Scribble,
	ShapeBurst,
	SpinBadge,
	spinSwap,
	SplitSlice,
	Stage,
	Starfield,
	tween,
	Typewriter,
	useUnit,
	Wave,
	whipPan,
	WordPop,
	zoomPunch,
} from '../library';
import {boards, layoutDemos} from './pairings';
import {editorialDemos, kineticDemos, promoDemos, studioDemos} from './reels';
import {appDemos, composeDemos, whiteboardDemos} from './reels2';

export type Entry = {
	id: string;
	category: 'Text' | 'Fonts' | 'Transitions' | 'Motion' | 'Studio' | 'Promo' | 'Editorial' | 'Kinetic' | 'Whiteboard' | 'Blocks' | 'App';
	duration: number;
	component: React.FC;
	/** Defaults to 1920x1080. */
	width?: number;
	height?: number;
};

const on = (node: React.ReactNode, background?: string): React.FC => {
	const Demo = () => <Stage background={background}>{node}</Stage>;
	return Demo;
};

const text: Entry[] = (
	[
		['LetterRise', on(<LetterRise text="LETTER RISE" size={220} />)],
		['BlurIn', on(<BlurIn text="soft focus reveal" size={190} />)],
		['Typewriter', on(<Typewriter text="> npm run crazy" size={110} />)],
		['Scramble', on(<Scramble text="DECODING SIGNAL" />)],
		['HighlightSweep', on(<HighlightSweep text="make it pop" highlight="pop" size={180} />, palette.paper)],
		['SplitSlice', on(<SplitSlice text="SPLIT SLICE" size={300} />)],
		['Glitch', on(<Glitch text="GLITCH" size={300} />)],
		['Wave', on(<Wave text="WAVY!" size={290} />)],
		['OutlineStack', on(<OutlineStack text="ECHO" size={210} echoes={2} />)],
		['WordPop', on(<WordPop text="stop scrolling and watch this" size={240} />, palette.violet)],
		['GradientShine', on(<GradientShine text="Shine On" size={240} />)],
		['CountUp', on(<CountUp to={125000} suffix="+" />)],
	] as const
).map(([id, component]) => ({id, category: 'Text', duration: 90, component}));

const FontParade: React.FC = () => {
	const frame = useCurrentFrame();
	const u = useUnit();
	return (
		<Stage background={palette.paper}>
			<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: `${6 * u}px ${150 * u}px`, alignItems: 'center'}}>
				{(Object.keys(fonts) as FontName[]).map((name, i) => (
					<div
						key={name}
						style={{
							...font(name),
							fontSize: 90 * u,
							lineHeight: 1.2,
							color: palette.ink,
							whiteSpace: 'nowrap',
							opacity: tween(frame, i * 3, 15),
							translate: `0 ${tween(frame, i * 3, 20, 40 * u, 0)}px`,
						}}
					>
						{name}
					</div>
				))}
			</div>
		</Stage>
	);
};

const Scene: React.FC<{label: string; background: string; color: string}> = ({label, background, color}) => {
	const u = useUnit();
	return (
		<Stage background={background}>
			<div style={{...font('anton'), fontSize: 420 * u, color}}>{label}</div>
		</Stage>
	);
};

const transitionDemo = (presentation: () => TransitionPresentation<Record<string, unknown>>): React.FC => {
	const Demo = () => (
		<AbsoluteFill style={{background: palette.ink}}>
			<TransitionSeries>
				<TransitionSeries.Sequence durationInFrames={45}>
					<Scene label="ONE" background={palette.blue} color={palette.paper} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition
					presentation={presentation()}
					timing={linearTiming({durationInFrames: 24})}
				/>
				<TransitionSeries.Sequence durationInFrames={54}>
					<Scene label="TWO" background={palette.pink} color={palette.ink} />
				</TransitionSeries.Sequence>
			</TransitionSeries>
		</AbsoluteFill>
	);
	return Demo;
};

const transitions: Entry[] = (
	[
		['WhipPan', () => whipPan()],
		['ZoomPunch', () => zoomPunch()],
		['CircleReveal', () => circleReveal()],
		['DiagonalWipe', () => diagonalWipe()],
		['Blinds', () => blinds()],
		['SpinSwap', () => spinSwap()],
		['ColorFlash', () => colorFlash()],
		['GlitchCut', () => glitchCut()],
	] as const
).map(([id, presentation]) => ({
	id,
	category: 'Transitions',
	duration: 75,
	component: transitionDemo(presentation),
}));

const motion: Entry[] = (
	[
		['Aurora', on(<><Aurora /><FilmGrain /></>)],
		['GridFloor', on(<GridFloor />)],
		['Starfield', on(<Starfield />)],
		['ConfettiBurst', on(<><LetterRise text="YAY!" size={260} /><ConfettiBurst delay={10} /></>)],
		['ShapeBurst', on(<><ShapeBurst delay={6} /><LetterRise text="BOOM" delay={8} /></>)],
		[
			'Marquee',
			on(
				<>
					<Marquee text="CRAZY ANIMATION" offsetY={-130} />
					<Marquee text="MOTION DESIGN" speed={-8} angle={5} offsetY={170} background={palette.pink} />
				</>,
			),
		],
		['SpinBadge', on(<SpinBadge text="CRAZY ANIMATION • MOTION LIBRARY • " />)],
		['Scribble', on(<Scribble />, palette.paper)],
		['Ripple', on(<Ripple />)],
		['ProgressRing', on(<ProgressRing />)],
	] as const
).map(([id, component]) => ({id, category: 'Motion', duration: 90, component}));

const reels: Entry[] = (
	[
		['Studio', studioDemos],
		['Promo', promoDemos],
		['Editorial', editorialDemos],
		['Kinetic', kineticDemos],
		['Whiteboard', whiteboardDemos],
		['Blocks', composeDemos],
		['App', appDemos],
	] as const
).flatMap(([category, demos]) => demos.map(([id, component]): Entry => ({id, category, duration: 90, component})));

export const catalog: Entry[] = [
	...text,
	{id: 'FontParade', category: 'Fonts', duration: 90, component: FontParade},
	...boards.map(
		([id, component]): Entry => ({
			id,
			category: 'Fonts',
			duration: 90,
			component,
			width: 1200,
			height: id === 'SpecimenLuxury' ? 1400 : 1800,
		}),
	),
	...layoutDemos.map(([id, component]): Entry => ({id, category: 'Fonts', duration: 90, component})),
	...transitions,
	...motion,
	...reels,
];
