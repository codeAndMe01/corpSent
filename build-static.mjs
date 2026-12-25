import {cpSync, writeFileSync, mkdirSync, readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = join(root, 'dist');
const html = readFileSync(join(root, 'index.html'), 'utf8');
if (/\btype=["']module["']/.test(html)) throw Error('Module entry detected. Use the Vite build.');
mkdirSync(output, {recursive:true});
cpSync(join(root, 'public'), output, {recursive:true});
writeFileSync(join(output, 'index.html'), html.replace(/(src|href)="\/(?!\/)/g, '$1="./'));
for (const name of ['app.js','motion.js']) {
  const path = join(output, name);
  writeFileSync(path, readFileSync(path,'utf8').replaceAll('/assets/', './assets/'));
}
for (const [,file] of html.matchAll(/(?:src|href)="\/(?!\/)([^"]+)"/g)) {
  if (!existsSync(join(output,file))) throw Error('Missing asset: '+file);
}
console.log('Static site ready in dist');
