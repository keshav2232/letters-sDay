import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve('dist');
const dataUrl = async (file,type) => `data:${type};base64,${(await readFile(path.join(dir,file))).toString('base64')}`;
let html = await readFile(path.join(dir,'index.html'),'utf8');
let fonts = await readFile(path.join(dir,'assets/fonts.css'),'utf8');
for (const match of [...fonts.matchAll(/url\((font-\d+\.ttf)\)/g)]) {
  fonts = fonts.replace(match[0],`url('${await dataUrl('assets/'+match[1],'font/ttf')}')`);
}
let styles = await readFile(path.join(dir,'styles.css'),'utf8');
styles = styles.replaceAll("url('assets/grain.svg')",`url('${await dataUrl('assets/grain.svg','image/svg+xml')}')`);
html = html.replace('<link rel="stylesheet" href="assets/fonts.css">',`<style>${fonts}</style>`)
  .replace('<link rel="stylesheet" href="styles.css">',`<style>${styles}</style>`)
  .replace('<script src="app.js" defer></script>','')
  .replace('href="assets/favicon.svg"',`href="${await dataUrl('assets/favicon.svg','image/svg+xml')}"`)
  .replace('src="assets/piano.mp3"',`src="${await dataUrl('assets/piano.mp3','audio/mpeg')}"`)
  .replace('</body>',`<script>${await readFile(path.join(dir,'app.js'),'utf8')}</script></body>`);
const output = path.resolve('..','A Letter for Divya.html');
await writeFile(output,html,'utf8');
console.log(`Created standalone website: ${output}`);
