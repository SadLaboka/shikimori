import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {assembleCss, sha256} from './build-css.mjs';
import {recolorCss} from './build-emerald-scarlet.mjs';

const root = new URL('../', import.meta.url);
const theme = new URL('css/themes/frieren-fern/', root);
const candidate = new URL('.preview/frieren-fern/candidate.css', root);
const output = new URL('styles.css', theme);

async function build(mode) {
  if (!['--candidate', '--write', '--check'].includes(mode) || process.argv.length !== 3)
    throw new Error('Choose --candidate, --write or --check.');

  const base = (await assembleCss(fileURLToPath(root))).toString('utf8');
  const colors = JSON.parse(await readFile(new URL('colors.json', theme), 'utf8'));
  const palette = await readFile(new URL('palette.css', theme), 'utf8');
  const bytes = Buffer.from(recolorCss(base, colors) + '\n' + palette);
  const target = mode === '--candidate' ? candidate : output;
  if (mode === '--check') {
    if (!bytes.equals(await readFile(output))) throw new Error('Frieren & Fern CSS is stale.');
  } else {
    if (mode === '--write' && !bytes.equals(await readFile(candidate)))
      throw new Error('Rebuild and verify the candidate first.');
    await mkdir(new URL('.', target), {recursive: true});
    await writeFile(target, bytes);
  }
  console.log(JSON.stringify({output: fileURLToPath(target), bytes: bytes.length, sha256: sha256(bytes)}));
}

build(process.argv[2]).catch(error => { console.error(error.message); process.exitCode = 1; });
