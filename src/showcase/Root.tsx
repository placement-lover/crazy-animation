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

const reel = catalog.filter((e) => !e.height);

/** Every 16:9 demo back to back, labelled. */
const Showreel: React.FC = () => (
	<Series>
		{/* Portrait boards would be squashed into the 16:9 reel, so they are left out. */}
		{reel.map(({id, category, duration, component: Demo}) => (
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
			durationInFrames={reel.reduce((sum, e) => sum + e.duration, 0)}
			{...size}
		/>
		{(['Text', 'Fonts', 'Transitions', 'Motion', 'Studio', 'Promo', 'Editorial', 'Kinetic', 'Whiteboard', 'Blocks', 'App'] as const).map((category) => (
			<Folder key={category} name={category}>
				{catalog
					.filter((e) => e.category === category)
					.map((e) => (
						<Composition
							key={e.id}
							id={e.id}
							component={e.component}
							durationInFrames={e.duration}
							{...size}
							width={e.width ?? size.width}
							height={e.height ?? size.height}
						/>
					))}
			</Folder>
		))}
	</>
);
