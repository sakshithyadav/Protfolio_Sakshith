const fs = require('fs');
const ws = 'C:/Users/HP-VICTUS/OneDrive/Desktop/claude-desktop-mvp/reference/assets/';
const files = { main: ws + 'index-ygGEYp1N.js', newton: ws + 'NewtonsCradle-QqvLo7fe.js', chess: ws + 'ChessPuzzle-uu4BpxbR.js' };
for (const [k, p] of Object.entries(files)) {
  const t = fs.readFileSync(p, 'utf8');
  console.log('=== ' + k + ' ===');
  const res = [
    ['react-dom', /react-dom[^\n]{0,60}/gi],
    ['react version', /version:\s*["']([0-9]+\.[0-9]+\.[0-9]+)["']/g],
    ['matter', /Matter\.js[^\n]{0,60}/g],
    ['framer', /framer-motion[^\n]{0,60}/gi],
    ['chessjs', /chess\.js[^\n]{0,60}/gi],
  ];
  for (const [name, re] of res) {
    const m = [...t.matchAll(re)].slice(0, 3);
    if (m.length) console.log(name + ' -> ' + m.map(x => x[0].slice(0, 90)).join(' | '));
  }
}
const css = fs.readFileSync(ws + 'index-BchzK7Lf.css', 'utf8');
const banner = css.match(/tailwindcss v[0-9.]+/);
console.log('tailwind banner:', banner ? banner[0] : 'not found');
const versions = [...new Set([...css.matchAll(/--tw-[a-z-]+/g)].map(x => x[0]))].slice(0, 5);
console.log('tw vars sample:', versions.join(', '));
