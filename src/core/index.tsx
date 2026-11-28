import React from 'react';
import {AbsoluteFill, Easing, interpolate, useVideoConfig} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ease = {
	out: Easing.bezier(0.16, 1, 0.3, 1),
	inOut: Easing.bezier(0.76, 0, 0.24, 1),
	back: Easing.bezier(0.34, 1.56, 0.64, 1),
};

/** Eased value from `from` to `to`, starting at frame `start` and lasting `duration` frames. */
export const tween = (
	frame: number,
	start: number,
	duration: number,
	from = 0,
	to = 1,
	easing: (t: number) => number = ease.out,
) => interpolate(frame, [start, start + duration], [from, to], {...clamp, easing});

/** 1 unit = 1px on a 1080p canvas, so blocks scale to 16:9, 9:16 and 1:1. */
export const useUnit = () => {
	const {width, height} = useVideoConfig();
	return Math.min(width, height) / 1080;
};

export const palette = {
	ink: '#0b0b0f',
	paper: '#f4f1ea',
	white: '#ffffff',
	lime: '#c8ff3d',
	pink: '#ff3d8b',
	blue: '#3d6bff',
	orange: '#ff7a1a',
	violet: '#8b5cf6',
	cyan: '#22d3ee',
};

export const Stage: React.FC<{background?: string; children?: React.ReactNode}> = ({
	background = palette.ink,
	children,
}) => (
	<AbsoluteFill
		style={{background, alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}
	>
		{children}
	</AbsoluteFill>
);
