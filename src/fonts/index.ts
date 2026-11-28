import {loadFont as anton} from '@remotion/google-fonts/Anton';
import {loadFont as archivoBlack} from '@remotion/google-fonts/ArchivoBlack';
import {loadFont as bebasNeue} from '@remotion/google-fonts/BebasNeue';
import {loadFont as bungee} from '@remotion/google-fonts/Bungee';
import {loadFont as caveat} from '@remotion/google-fonts/Caveat';
import {loadFont as dmSerif} from '@remotion/google-fonts/DMSerifDisplay';
import {loadFont as instrumentSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as jetBrainsMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as monoton} from '@remotion/google-fonts/Monoton';
import {loadFont as montserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as permanentMarker} from '@remotion/google-fonts/PermanentMarker';
import {loadFont as playfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as poppins} from '@remotion/google-fonts/Poppins';
import {loadFont as spaceGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import {loadFont as syne} from '@remotion/google-fonts/Syne';
import {loadFont as unbounded} from '@remotion/google-fonts/Unbounded';

const latin = {subsets: ['latin' as const]};

/** Font family names, ready to drop into `fontFamily`. All are open-licensed Google Fonts. */
export const fonts = {
	anton: anton('normal', {...latin, weights: ['400']}).fontFamily,
	archivoBlack: archivoBlack('normal', {...latin, weights: ['400']}).fontFamily,
	bebas: bebasNeue('normal', {...latin, weights: ['400']}).fontFamily,
	bungee: bungee('normal', {...latin, weights: ['400']}).fontFamily,
	caveat: caveat('normal', {...latin, weights: ['700']}).fontFamily,
	dmSerif: dmSerif('normal', {...latin, weights: ['400']}).fontFamily,
	instrumentSerif: instrumentSerif('italic', {...latin, weights: ['400']}).fontFamily,
	mono: jetBrainsMono('normal', {...latin, weights: ['500']}).fontFamily,
	monoton: monoton('normal', {...latin, weights: ['400']}).fontFamily,
	montserrat: montserrat('normal', {...latin, weights: ['500', '900']}).fontFamily,
	marker: permanentMarker('normal', {...latin, weights: ['400']}).fontFamily,
	playfair: playfair('normal', {...latin, weights: ['700']}).fontFamily,
	poppins: poppins('normal', {...latin, weights: ['600', '800']}).fontFamily,
	spaceGrotesk: spaceGrotesk('normal', {...latin, weights: ['500', '700']}).fontFamily,
	syne: syne('normal', {...latin, weights: ['800']}).fontFamily,
	unbounded: unbounded('normal', {...latin, weights: ['800']}).fontFamily,
};

export type FontName = keyof typeof fonts;

/** Weight that each font was loaded with (the heaviest one when there are two). */
export const fontWeights: Record<FontName, number> = {
	anton: 400,
	archivoBlack: 400,
	bebas: 400,
	bungee: 400,
	caveat: 700,
	dmSerif: 400,
	instrumentSerif: 400,
	mono: 500,
	monoton: 400,
	montserrat: 900,
	marker: 400,
	playfair: 700,
	poppins: 800,
	spaceGrotesk: 700,
	syne: 800,
	unbounded: 800,
};

/** `style={{...font('anton')}}` sets family, weight and style correctly. */
export const font = (name: FontName) => ({
	fontFamily: fonts[name],
	fontWeight: fontWeights[name],
	fontStyle: name === 'instrumentSerif' ? ('italic' as const) : ('normal' as const),
});
