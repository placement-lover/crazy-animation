// Renders previews/<Block>.gif for every composition.
// `node scripts/render-previews.mjs` (all) or `... Glitch Wave` (some).
// Add --stills to save one PNG per block to out/stills for a quick visual check.
import {bundle} from '@remotion/bundler';
import {getCompositions, renderMedia, renderStill} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const stills = args.includes('--stills');
const only = args.filter((a) => !a.startsWith('--'));

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const all = await getCompositions(serveUrl);
const picked = all.filter((c) => c.id !== 'Showreel' && (!only.length || only.includes(c.id)));
const dir = path.join(root, stills ? 'out/stills' : 'previews');
mkdirSync(dir, {recursive: true});

for (const composition of picked) {
	if (stills) {
		// Transitions run from frame 21 to 45, so catch them a third of the way in.
		const frame = composition.durationInFrames === 75 ? 29 : 55;
		const scale = composition.height > composition.width ? 0.75 : 0.5;
		await renderStill({serveUrl, composition, frame, scale, output: path.join(dir, `${composition.id}.png`)});
	} else {
		await renderMedia({
			serveUrl,
			composition,
			codec: 'gif',
			scale: 0.25,
			everyNthFrame: 2,
			outputLocation: path.join(dir, `${composition.id}.gif`),
		});
	}
	console.log('done', composition.id);
}
