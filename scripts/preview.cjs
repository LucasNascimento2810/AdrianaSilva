// Empacota a exportação padrão do Expo em um HTML local sem servidor ou CDN.
const fs = require('node:fs');
const path = require('node:path');
const dist = path.resolve(process.argv[2] || 'dist');
const dest = path.resolve(process.argv[3] || 'Mooo-Babys.html');
const read = (name) => fs.readFileSync(path.join(dist, name));
const data = (file, type) => `data:${type};base64,${read(file).toString('base64')}`;
const input = read('index.html').toString();
const script = input.match(/<script src="(\/_expo\/static\/js\/web\/[\w-]+\.js)" defer><\/script>/);
if (!script) throw Error('Confira a exportação web do Expo.');
let assets = 0;
const bundle = read(script[1])
  .toString()
  .replace(/"(\/assets\/[\w@./-]+\.(ttf|png))"/g, (_, name, ext) => {
    if (name.includes('..')) throw Error('Caminho inválido');
    assets++;
    return JSON.stringify(data(name, ext === 'ttf' ? 'font/ttf' : 'image/png'));
  })
  .replace(/<\/script/gi, '<\\/script');
if (assets < 7) throw Error('Verifique fontes e imagens');
const html = input
  .replace('/favicon.ico', data('favicon.ico', 'image/x-icon'))
  .replace('</head>', `<!-- ${readLicense()} --></head>`)
  .replace(script[0], () => `<script>${bundle}</script>`);
function readLicense() {
  return fs
    .readFileSync('node_modules/@expo-google-fonts/nunito/LICENSE_FONT', 'utf8')
    .replaceAll('--', '—');
}
fs.writeFileSync(dest, html);
console.log(`${assets} arquivos incorporados: ${dest}`);
