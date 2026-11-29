import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
	ArrowPan,
	BlockTitle,
	DoodleSheet,
	GlassCalendar,
	HandCircle,
	HighlighterPass,
	InfiniteZoom,
	marker,
	MarkerBox,
	MarkerType,
	MindMap,
	NotificationStorm,
	PanelSplit,
	Whiteboard,
} from '../library';

type Demo = [id: string, component: React.FC];

const board = (node: React.ReactNode): React.FC => {
	const Board = () => <Whiteboard>{node}</Whiteboard>;
	return Board;
};

const full = (node: React.ReactNode): React.FC => {
	const Full = () => <AbsoluteFill>{node}</AbsoluteFill>;
	return Full;
};

export const whiteboardDemos: Demo[] = [
	['MarkerType', board(<MarkerType text="Idea" />)],
	['HandCircle', board(<HandCircle text={'Plan the\nNEXT ONE'} />)],
	['LoudRing', board(<HandCircle text={'Say it\nlouder'} color={marker.berry} width={55} />)],
	['MarkerBox', board(<MarkerBox text={'Brain\nstorm'} />)],
	['HighlighterPass', board(<HighlighterPass words={['Sketch', 'Connect', 'Ship']} />)],
	[
		'MindMap',
		board(
			<MindMap
				every={10}
				centre={'New\nvideo'}
				branches={[
					{label: 'Script', x: 520, y: 240},
					{label: 'Footage', x: 1500, y: 250},
					{label: 'Edit', x: 1580, y: 610},
					{label: 'Sound', x: 1250, y: 920},
					{label: 'Publish', x: 600, y: 880},
				]}
			/>,
		),
	],
	['ArrowPan', board(<ArrowPan from="Draft" to="Final" />)],
	['DoodleSheet', board(<DoodleSheet />)],
];

export const composeDemos: Demo[] = [
	['InfiniteZoom', full(<InfiniteZoom />)],
	['BlockTitle', full(<BlockTitle title="Motion" />)],
];

export const appDemos: Demo[] = [
	[
		'NotificationStorm',
		full(
			<NotificationStorm
				notes={[
					{from: 'Sam', message: 'Free for a quick call?'},
					{from: 'Calendar', message: 'Review at 11:30', color: '#d93f34'},
					{from: 'Priya', message: 'Following up on this', color: '#7a58d6'},
					{from: 'Health', message: 'Sleep score: 52', color: '#c02f6b'},
					{from: 'Network', message: '3 new profile views', color: '#1766c2'},
					{from: 'Bank', message: 'Payment declined', color: '#a31d3a'},
					{from: 'Alex', message: 'We have a problem', color: '#27845b'},
					{from: 'Mail', message: '48 unread', color: '#2d7fe0'},
					{from: 'Rhea', message: 'Running late', color: '#b36a12'},
					{from: 'Wallet', message: 'Request: $40', color: '#147c9e'},
					{from: 'Jo', message: 'I need your help', color: '#55606e'},
					{from: 'Reminder', message: 'Call the clinic', color: '#e0562b'},
				]}
			/>,
		),
	],
	['GlassCalendar', full(<GlassCalendar />)],
	['PanelSplit', full(<PanelSplit caption="Made for wherever you are." />)],
];
