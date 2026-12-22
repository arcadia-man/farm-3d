// Packs everything into one file, dist/index.html. Netlify publishes it, and it also opens with a double click.  npm run build
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="((?!https?:)[^"]+)">/g, (_, f) => `<style>\n${read(f)}</style>`);
html = html.replace(
  /<script src="((?!https?:)[^"]+)"><\/script>/g,
  (_, f) => `<script>\n${read(f).replace(/<\/script/g, '<\\/script')}\n</script>`,
);

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist', 'index.html');
fs.writeFileSync(out, html);
console.log(`Built ${path.relative(root, out)} (${Math.round(html.length / 1024)} KB)`);
