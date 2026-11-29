import {loadFont as abrilFatface} from '@remotion/google-fonts/AbrilFatface';
import {loadFont as alexBrush} from '@remotion/google-fonts/AlexBrush';
import {loadFont as amaranth} from '@remotion/google-fonts/Amaranth';
import {loadFont as anton} from '@remotion/google-fonts/Anton';
import {loadFont as arimo} from '@remotion/google-fonts/Arimo';
import {loadFont as audiowide} from '@remotion/google-fonts/Audiowide';
import {loadFont as bebasNeue} from '@remotion/google-fonts/BebasNeue';
import {loadFont as belleza} from '@remotion/google-fonts/Belleza';
import {loadFont as bodoniModa} from '@remotion/google-fonts/BodoniModa';
import {loadFont as bricolage} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont as comfortaa} from '@remotion/google-fonts/Comfortaa';
import {loadFont as cormorant} from '@remotion/google-fonts/CormorantGaramond';
import {loadFont as damion} from '@remotion/google-fonts/Damion';
import {loadFont as dmSerif} from '@remotion/google-fonts/DMSerifDisplay';
import {loadFont as figtree} from '@remotion/google-fonts/Figtree';
import {loadFont as fjallaOne} from '@remotion/google-fonts/FjallaOne';
import {loadFont as fraunces} from '@remotion/google-fonts/Fraunces';
import {loadFont as gildaDisplay} from '@remotion/google-fonts/GildaDisplay';
import {loadFont as greatVibes} from '@remotion/google-fonts/GreatVibes';
import {loadFont as inter} from '@remotion/google-fonts/Inter';
import {loadFont as italiana} from '@remotion/google-fonts/Italiana';
import {loadFont as italianno} from '@remotion/google-fonts/Italianno';
import {loadFont as jost} from '@remotion/google-fonts/Jost';
import {loadFont as kaushan} from '@remotion/google-fonts/KaushanScript';
import {loadFont as leckerli} from '@remotion/google-fonts/LeckerliOne';
import {loadFont as lexend} from '@remotion/google-fonts/Lexend';
import {loadFont as libreBaskerville} from '@remotion/google-fonts/LibreBaskerville';
import {loadFont as lilita} from '@remotion/google-fonts/LilitaOne';
import {loadFont as lobster} from '@remotion/google-fonts/Lobster';
import {loadFont as marcellus} from '@remotion/google-fonts/Marcellus';
import {loadFont as michroma} from '@remotion/google-fonts/Michroma';
import {loadFont as saintDelafield} from '@remotion/google-fonts/MrsSaintDelafield';
import {loadFont as mulish} from '@remotion/google-fonts/Mulish';
import {loadFont as nunito} from '@remotion/google-fonts/Nunito';
import {loadFont as openSans} from '@remotion/google-fonts/OpenSans';
import {loadFont as oranienbaum} from '@remotion/google-fonts/Oranienbaum';
import {loadFont as orbitron} from '@remotion/google-fonts/Orbitron';
import {loadFont as oswald} from '@remotion/google-fonts/Oswald';
import {loadFont as outfit} from '@remotion/google-fonts/Outfit';
import {loadFont as pinyon} from '@remotion/google-fonts/PinyonScript';
import {loadFont as poiretOne} from '@remotion/google-fonts/PoiretOne';
import {loadFont as quicksand} from '@remotion/google-fonts/Quicksand';
import {loadFont as sacramento} from '@remotion/google-fonts/Sacramento';
import {loadFont as syncopate} from '@remotion/google-fonts/Syncopate';
import {loadFont as tenorSans} from '@remotion/google-fonts/TenorSans';
import {loadFont as tinos} from '@remotion/google-fonts/Tinos';
import {loadFont as urbanist} from '@remotion/google-fonts/Urbanist';
import {loadFont as varelaRound} from '@remotion/google-fonts/VarelaRound';
import {loadFont as yesevaOne} from '@remotion/google-fonts/YesevaOne';

/** One loaded cut of a font. Spread `faceStyle(face)` into a style object. */
export type Face = {name: string; family: string; weight: number; italic?: boolean};

type Loader = (
	style: never,
	options: {weights: never[]; subsets: never[]},
) => {fontFamily: string};

const face = (name: string, load: unknown, weight = 400, italic = false): Face => {
	const {fontFamily} = (load as Loader)((italic ? 'italic' : 'normal') as never, {
		weights: [String(weight)] as never[],
		subsets: ['latin'] as never[],
	});
	return {name, family: fontFamily, weight, italic};
};

/** Open-licensed Google Fonts chosen as look-alikes for popular display and pairing faces. */
export const faces = {
	abril: face('Abril Fatface', abrilFatface),
	alexBrush: face('Alex Brush', alexBrush),
	amaranth: face('Amaranth', amaranth, 700),
	anton: face('Anton', anton),
	arimo: face('Arimo', arimo, 700),
	audiowide: face('Audiowide', audiowide),
	bebas: face('Bebas Neue', bebasNeue),
	belleza: face('Belleza', belleza),
	bodoni: face('Bodoni Moda', bodoniModa, 600),
	bodoniItalic: face('Bodoni Moda Italic', bodoniModa, 800, true),
	bricolage: face('Bricolage Grotesque', bricolage, 800),
	comfortaa: face('Comfortaa', comfortaa, 700),
	cormorant: face('Cormorant Garamond', cormorant, 500),
	damion: face('Damion', damion),
	dmSerif: face('DM Serif Display', dmSerif),
	figtree: face('Figtree', figtree, 600),
	fjalla: face('Fjalla One', fjallaOne),
	fraunces: face('Fraunces', fraunces, 800),
	frauncesItalic: face('Fraunces Italic', fraunces, 800, true),
	gilda: face('Gilda Display', gildaDisplay),
	greatVibes: face('Great Vibes', greatVibes),
	inter: face('Inter', inter),
	italiana: face('Italiana', italiana),
	italianno: face('Italianno', italianno),
	jostThin: face('Jost 200', jost, 200),
	jostBold: face('Jost 700', jost, 700),
	kaushan: face('Kaushan Script', kaushan),
	leckerli: face('Leckerli One', leckerli),
	lexendThin: face('Lexend 200', lexend, 200),
	baskerville: face('Libre Baskerville', libreBaskerville),
	lilita: face('Lilita One', lilita),
	lobster: face('Lobster', lobster),
	marcellus: face('Marcellus', marcellus),
	michroma: face('Michroma', michroma),
	saintDelafield: face('Mrs Saint Delafield', saintDelafield),
	mulish: face('Mulish', mulish, 300),
	nunito: face('Nunito', nunito, 800),
	openSans: face('Open Sans', openSans, 300),
	oranienbaum: face('Oranienbaum', oranienbaum),
	orbitron: face('Orbitron', orbitron, 800),
	oswald: face('Oswald', oswald, 700),
	outfit: face('Outfit', outfit),
	pinyon: face('Pinyon Script', pinyon),
	poiret: face('Poiret One', poiretOne),
	quicksand: face('Quicksand', quicksand),
	sacramento: face('Sacramento', sacramento),
	syncopate: face('Syncopate', syncopate, 700),
	tenor: face('Tenor Sans', tenorSans),
	tinos: face('Tinos', tinos, 700),
	tinosItalic: face('Tinos Italic', tinos, 700, true),
	urbanistThin: face('Urbanist 200', urbanist, 200),
	urbanist: face('Urbanist 300', urbanist, 300),
	varela: face('Varela Round', varelaRound),
	yeseva: face('Yeseva One', yesevaOne),
};

export type FaceName = keyof typeof faces;

export const faceStyle = (name: FaceName): React.CSSProperties => ({
	fontFamily: faces[name].family,
	fontWeight: faces[name].weight,
	fontStyle: faces[name].italic ? 'italic' : 'normal',
});
