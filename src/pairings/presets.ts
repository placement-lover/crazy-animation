import type {FaceName} from './faces';

export type Line = {
	text: string;
	face: FaceName;
	/** Font size in px on a 1080p canvas at scale 1. */
	size: number;
	/** Letter spacing in em. */
	tracking?: number;
	/** Vertical stretch, for taller condensed headlines. */
	stretch?: number;
	/** Use the soft second colour. */
	soft?: boolean;
};

export type Layout = 'stack' | 'overlap' | 'outline' | 'swap' | 'arch';

export type Pairing = {
	/** The pairing on the reference chart that this one takes its idea from. */
	inspiredBy: string;
	layout: Layout;
	top: Line;
	bottom: Line;
	/** Space between the lines in px; negative pulls the second line up over the first. */
	gap?: number;
	/** `swap` layout: face for the swapped capitals, and which letter of each line gets it. */
	swap?: {face: FaceName; top: number; bottom: number};
};

const pair = (
	inspiredBy: string,
	top: Line,
	bottom: Line,
	extra: Partial<Omit<Pairing, 'inspiredBy' | 'top' | 'bottom'>> = {},
): Pairing => ({inspiredBy, top, bottom, layout: 'stack', ...extra});

export const modernPairings = {
	purpose: pair('Musero x Ertinas', {text: 'DESIGNED', face: 'bricolage', size: 84}, {text: 'with Purpose', face: 'urbanist', size: 52}),
	form: pair('Mageitan x Menirva', {text: 'FORM', face: 'bodoni', size: 96}, {text: 'Meets Function', face: 'lexendThin', size: 38}),
	pleasure: pair('Montelisa x Magi Sans', {text: 'SIMPLE', face: 'anton', size: 112, stretch: 1.25}, {text: 'PLEASURE', face: 'jostThin', size: 46}, {gap: 14}),
	vision: pair('Samthon x Nuvica', {text: 'CLEAN LINES', face: 'oswald', size: 70}, {text: 'CLEAR VISION', face: 'urbanist', size: 44}),
	future: pair('Milkyrain x Open Sans', {text: 'Built', face: 'lilita', size: 112}, {text: 'for the Future', face: 'openSans', size: 38}),
	nature: pair('Elegist x Marlino', {text: 'Modern', face: 'italiana', size: 100}, {text: 'by Nature', face: 'tenor', size: 46}),
	ideas: pair('Rivage x Ertinas', {text: 'Simple', face: 'belleza', size: 124}, {text: 'Forms, Strong Ideas', face: 'urbanistThin', size: 32}, {gap: 6}),
	minimal: pair('Granity x Inter', {text: 'Minimal', face: 'oranienbaum', size: 112}, {text: 'BUT MEANINGFUL', face: 'inter', size: 29}, {gap: -10}),
	crafted: pair('Clean Fragile x Mirava', {text: 'Crafted', face: 'italiana', size: 106}, {text: 'with Precision', face: 'quicksand', size: 36}),
	clarity: pair('Morely x Kanetin', {text: 'CLARITY', face: 'marcellus', size: 74}, {text: 'Over Complexity', face: 'figtree', size: 38}),
} satisfies Record<string, Pairing>;

export const formulaPairings = {
	mirador: pair('Mirador / Outfit', {text: 'MIRADOR', face: 'dmSerif', size: 76}, {text: 'OUTFIT', face: 'outfit', size: 28, tracking: 0.22}, {gap: -4}),
	roman: pair('Times New Roman / Citadel Script', {text: 'Times Roman', face: 'tinos', size: 66}, {text: 'Citadel Script', face: 'greatVibes', size: 66}, {gap: -4}),
	neutral: pair('Helvetica / SF Pro', {text: 'HELVETICA', face: 'arimo', size: 66}, {text: 'Sf Pro', face: 'inter', size: 30, soft: true}, {gap: -4}),
	signature: pair('Extenda / Arinttika Signature', {text: 'EXTENDA', face: 'anton', size: 92, stretch: 1.2}, {text: 'Arinttika Signature', face: 'saintDelafield', size: 82, soft: true}, {layout: 'overlap', gap: -24}),
	geometry: pair('Bauhaus / Baskerville', {text: 'Bauhaus', face: 'comfortaa', size: 84}, {text: 'Baskerville', face: 'baskerville', size: 32}),
	alternate: pair('Restaglick / Bromolek', {text: 'Restaglick', face: 'cormorant', size: 100}, {text: 'BROMOLEK', face: 'bodoni', size: 34}, {gap: 6}),
	brush: pair('Sinethar / England Hand', {text: 'Sinethar', face: 'lobster', size: 90}, {text: 'England Hand', face: 'italianno', size: 60}, {gap: -2}),
} satisfies Record<string, Pairing>;

export const retroPairings = {
	success: pair('Essonnes & Parlare', {text: 'DESIGN', face: 'bodoniItalic', size: 92}, {text: 'Success', face: 'alexBrush', size: 90}, {layout: 'overlap', gap: -30}),
	styles: pair('Futura & Sloop', {text: 'PAIRING', face: 'jostBold', size: 86}, {text: 'Styles', face: 'pinyon', size: 96}, {layout: 'overlap', gap: -34}),
	beauty: pair('Bickham Script & Helvetica', {text: 'BEAUTY', face: 'arimo', size: 76}, {text: 'DESIGN', face: 'arimo', size: 76}, {layout: 'swap', gap: -6, swap: {face: 'greatVibes', top: 0, bottom: 4}}),
	mono: pair('Filmotype Keynote & Helvetica', {text: 'Mono.', face: 'kaushan', size: 118}, {text: '-DESIGN-', face: 'arimo', size: 34, tracking: 0.3}, {gap: -6}),
	holiday: pair('Espiritu Regular & Script', {text: 'Holiday', face: 'amaranth', size: 102}, {text: 'Retro style', face: 'sacramento', size: 52}, {gap: -14}),
	sweet: pair('Fields & Proxima Soft', {text: 'Sweet', face: 'fraunces', size: 112}, {text: 'Rounded design', face: 'nunito', size: 34}, {gap: -14}),
	stroke: pair('Bebas Neue & Gelato Luxe', {text: 'STROKE', face: 'bebas', size: 150}, {text: 'Beauty', face: 'damion', size: 92}, {layout: 'outline'}),
	screen: pair('Bookmania Bold Italic & Domus', {text: 'Screen', face: 'frauncesItalic', size: 104}, {text: 'TYPOGRAPHY', face: 'varela', size: 34, tracking: 0.14}, {layout: 'arch', gap: -8}),
	luxurious: pair('Norman & Ebony Light', {text: 'FRESCA', face: 'gilda', size: 94}, {text: 'FEELS LUXURIOUS', face: 'mulish', size: 28, tracking: 0.06}, {gap: -2}),
	change: pair('Bodoni Std & Angela Heart', {text: 'FOCUS', face: 'bodoni', size: 100}, {text: 'Change', face: 'leckerli', size: 62}, {layout: 'overlap', gap: -22}),
} satisfies Record<string, Pairing>;

export const pairings = {...modernPairings, ...formulaPairings, ...retroPairings};

export type PairingName = keyof typeof pairings;
