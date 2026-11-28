import React from 'react';
import {AbsoluteFill, Composition, Folder, Series} from 'remotion';
import {font, palette, useUnit} from '../library';
import {catalog} from './catalog';

const size = {width: 1920, height: 1080, fps: 30};

const Label: React.FC<{text: string}> = ({text}) => {
	const u = useUnit();
	return (
		<div
			style={{
				...font('mono'),
				position: 'absolute',
				left: 40 * u,
				bottom: 36 * u,
				fontSize: 34 * u,
				color: palette.white,
				background: 'rgba(0,0,0,0.65)',
				padding: `${8 * u}px ${18 * u}px`,
				borderRadius: 8 * u,
			}}
		>
			{text}
		</div>
	);
};

/** Every block back to back, labelled. */
const Showreel: React.FC = () => (
	<Series>
		{catalog.map(({id, category, duration, component: Demo}) => (
			<Series.Sequence key={id} durationInFrames={duration}>
				<AbsoluteFill>
					<Demo />
					<Label text={`${category} / ${id}`} />
				</AbsoluteFill>
			</Series.Sequence>
		))}
	</Series>
);

export const Root: React.FC = () => (
	<>
		<Composition
			id="Showreel"
			component={Showreel}
			durationInFrames={catalog.reduce((sum, e) => sum + e.duration, 0)}
			{...size}
		/>
		{(['Text', 'Fonts', 'Transitions', 'Motion'] as const).map((category) => (
			<Folder key={category} name={category}>
				{catalog
					.filter((e) => e.category === category)
					.map((e) => (
						<Composition key={e.id} id={e.id} component={e.component} durationInFrames={e.duration} {...size} />
					))}
			</Folder>
		))}
	</>
);
