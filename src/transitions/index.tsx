import React from 'react';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {AbsoluteFill, Easing, random} from 'remotion';
import {palette} from '../core';

/**
 * Custom presentations for `<TransitionSeries.Transition presentation={whipPan()} />`.
 * Each one maps progress (0 to 1) to a style for the entering and exiting scene.
 */
type NoProps = Record<string, unknown>;

type Look = {style?: React.CSSProperties; overlay?: React.ReactNode};

const make = (look: (p: number, entering: boolean) => Look): TransitionPresentation<NoProps> => {
	const Component: React.FC<TransitionPresentationComponentProps<NoProps>> = ({
		children,
		presentationDirection,
		presentationProgress,
	}) => {
		const entering = presentationDirection === 'entering';
		const {style, overlay} = look(presentationProgress, entering);
		return (
			<AbsoluteFill>
				<AbsoluteFill style={style}>{children}</AbsoluteFill>
				{entering ? overlay : null}
			</AbsoluteFill>
		);
	};
	return {component: Component, props: {}};
};

const inOut = Easing.bezier(0.76, 0, 0.24, 1);

/** Fast sideways camera whip with motion blur. */
export const whipPan = () =>
	make((p, entering) => {
		const t = inOut(p);
		return {
			style: {
				translate: `${entering ? (1 - t) * 100 : -t * 100}% 0`,
				filter: `blur(${Math.sin(p * Math.PI) * 28}px)`,
			},
		};
	});

/** The old scene rushes past the camera, the new one lands from behind. */
export const zoomPunch = () =>
	make((p, entering) => {
		const t = inOut(p);
		return {
			style: {
				scale: `${entering ? 0.5 + t * 0.5 : 1 + t * 1.8}`,
				opacity: entering ? t : 1 - t,
				filter: `blur(${Math.sin(p * Math.PI) * 16}px)`,
			},
		};
	});

/** A circle opens from the centre. */
export const circleReveal = () =>
	make((p, entering) => ({
		style: entering ? {clipPath: `circle(${inOut(p) * 75}% at 50% 50%)`} : undefined,
	}));

/** A slanted edge wipes across, led by a colour band. */
export const diagonalWipe = (color: string = palette.lime) =>
	make((p, entering) => {
		const x = inOut(p) * 150 - 25;
		const edge = (offset: number) =>
			`polygon(0 0, ${x + offset + 15}% 0, ${x + offset - 15}% 100%, 0 100%)`;
		return {
			style: entering ? {clipPath: edge(-6)} : undefined,
			overlay: (
				<AbsoluteFill
					style={{
						background: color,
						clipPath: `polygon(${x + 9}% 0, ${x + 15}% 0, ${x - 15}% 100%, ${x - 21}% 100%)`,
					}}
				/>
			),
		};
	});

/** Venetian blinds. */
export const blinds = (count = 10) =>
	make((p, entering) => {
		if (!entering) return {};
		const stripe = 100 / count;
		const mask = `repeating-linear-gradient(180deg, #000 0, #000 ${inOut(p) * stripe}%, transparent ${inOut(p) * stripe}%, transparent ${stripe}%)`;
		return {style: {maskImage: mask, WebkitMaskImage: mask}};
	});

/** Spins and shrinks away while the next scene spins in. */
export const spinSwap = () =>
	make((p, entering) => {
		const t = inOut(p);
		const visible = entering ? p >= 0.5 : p < 0.5;
		const amount = entering ? 1 - t : t;
		return {
			style: {
				opacity: visible ? 1 : 0,
				scale: `${Math.max(0, 1 - amount * 1.6)}`,
				rotate: `${(entering ? -1 : 1) * amount * 200}deg`,
			},
		};
	});

/** Hard cut hidden under a colour flash. */
export const colorFlash = (color: string = palette.white) =>
	make((p, entering) => ({
		style: entering ? {opacity: p >= 0.5 ? 1 : 0} : undefined,
		overlay: <AbsoluteFill style={{background: color, opacity: 1 - Math.abs(p - 0.5) * 2}} />,
	}));

/** Jittering digital cut with hue shift. */
export const glitchCut = () =>
	make((p, entering) => {
		const strength = Math.sin(p * Math.PI);
		const step = Math.floor(p * 14);
		const jump = (random(`glitch-${step}-${entering}`) - 0.5) * 14 * strength;
		return {
			style: {
				opacity: entering ? (random(`cut-${step}`) < p ? 1 : 0) : 1,
				translate: `${jump}% 0`,
				filter: `hue-rotate(${strength * 120}deg) saturate(${1 + strength * 2})`,
			},
		};
	});
