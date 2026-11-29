import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
	CometGlow,
	GlowArc,
	GradientType,
	LetterBalls,
	LetterCascade,
	PanSentence,
	PillCounter,
	RansomWord,
	SelectionSnap,
	SettleColor,
	SlashReveal,
	SliceSwap,
	SmearType,
	StudioPaper,
	SymbolStrobe,
	TagPile,
	TextTunnel,
	TileStack,
	TumbleLetters,
	WordBuild,
	WordRise,
	WordWall,
	ZoomBlurIn,
} from '../library';

type Demo = [id: string, component: React.FC];

const studio = (node: React.ReactNode): React.FC => {
	const Studio = () => <StudioPaper>{node}</StudioPaper>;
	return Studio;
};

const full = (node: React.ReactNode): React.FC => {
	const Full = () => <AbsoluteFill>{node}</AbsoluteFill>;
	return Full;
};

export const studioDemos: Demo[] = [
	['ZoomBlurIn', studio(<ZoomBlurIn text="Get moving" />)],
	['GradientType', studio(<GradientType lead="Type" text="in colour" />)],
	['WordRise', studio(<WordRise text="Words that move" />)],
	['LetterCascade', studio(<LetterCascade text="Export" />)],
	['SettleColor', studio(<SettleColor text="Focus on craft" />)],
	['SmearType', studio(<SmearType text="yoursite.com" />)],
];

export const promoDemos: Demo[] = [
	[
		'PanSentence',
		full(
			<>
				<GlowArc />
				<PanSentence words={['Make', 'your', 'ideas', 'move']} clickAt={70} />
			</>,
		),
	],
	[
		'GlowType',
		full(
			<>
				<CometGlow />
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<ZoomBlurIn text="Make it move" from={0.5} ink="#fff" size={200} />
				</AbsoluteFill>
			</>,
		),
	],
	['PillCounter', full(<PillCounter suffix="x faster" finalLabel="Shipped" />)],
];

export const editorialDemos: Demo[] = [
	['WordBuild', full(<WordBuild text="Every frame made with" accent="care." />)],
	['WordWall', full(<WordWall words={['rhythm', 'colour', 'timing', 'contrast', 'focus', 'patience', 'play', 'craft']} />)],
	['SlashReveal', full(<SlashReveal left="CRA" right="ZY" />)],
];

export const kineticDemos: Demo[] = [
	['RansomWord', full(<RansomWord text="creative" />)],
	['FontShuffle', full(<RansomWord text="motion" shuffle every={0} />)],
	['SliceSwap', full(<SliceSwap from="Before" to="AFTER" />)],
	['TextTunnel', full(<TextTunnel phrase="keep it moving. " />)],
	['LetterBalls', full(<LetterBalls text="BOUNCE IT" />)],
	['TumbleLetters', full(<TumbleLetters text="WOW" />)],
	['TagPile', full(<TagPile word="everyone" tags={['asha', 'ben', 'carla', 'dev', 'elif', 'farid', 'gita', 'hugo']} />)],
	['SelectionSnap', full(<SelectionSnap word="focus" />)],
	['SymbolStrobe', full(<SymbolStrobe />)],
	['TileStack', full(<TileStack text="STACKS" />)],
];
