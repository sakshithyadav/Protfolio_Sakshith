const fs = require('fs');
const path = require('path');
const ws = 'C:/Users/HP-VICTUS/OneDrive/Desktop/claude-desktop-mvp';
const main = path.join(ws, 'reference/assets/index-ygGEYp1N.js');
const newton = path.join(ws, 'reference/assets/NewtonsCradle-QqvLo7fe.js');
const chess = path.join(ws, 'reference/assets/ChessPuzzle-uu4BpxbR.js');
const css = path.join(ws, 'reference/assets/index-BchzK7Lf.css');

function walk(d, out = []) {
  for (const n of fs.readdirSync(d)) {
    const p = path.join(d, n);
    const s = fs.statSync(p);
    if (s.isDirectory()) walk(p, out);
    else out.push(path.relative(ws, p).replace(/\\/g, '/') + '  ' + s.size);
  }
  return out;
}

console.log('--- workspace files ---');
console.log(walk(ws).sort().join('\n'));

console.log('\n--- CSS head ---');
console.log(fs.readFileSync(css, 'utf8').split('\n').slice(0, 40).join('\n'));

console.log('\n--- theme tokens ---');
const cssText = fs.readFileSync(css, 'utf8');
const tokens = [...new Set(cssText.match(/--(?:color|font)-[a-z0-9-]+:[^;]+/g) || [])];
console.log(tokens.slice(0, 60).join('\n'));

const t = fs.readFileSync(main, 'utf8');
const n = fs.readFileSync(newton, 'utf8');
const c = fs.readFileSync(chess, 'utf8');

console.log('\n--- library / data markers ---');
const checks = [
  ['matter version', /Matter\.js[^\n]{0,80}/i, n],
  ['react version', /react-dom@?[\d.]+/i, t],
  ['framer motion marker', /framer-motion[^\s"']{0,40}/i, t],
  ['chess.js marker', /chess\.js[^\s"']{0,40}/i, c],
  ['react-chessboard marker', /react-chessboard[^\s"']{0,40}/i, c],
  ['leetcode api', /https:\/\/leetcode-api[^"'`\s]+/, t],
  ['formspree', /formspree[^"'`\s]*/i, t],
  ['formspree uuid', /b0e0f427-5e3a-4255-afc0-954df21c146b/, t],
  ['instagram reels', /https:\/\/www\.instagram\.com\/reel\/[^"'`\s]+/g, t],
  ['section ids', /id: `(home|about|experience|projects|skills|certifications|leetcode|space|life|contact)`/g, t],
  ['image assets', /\/assets\/[A-Za-z0-9_-]+\.webp/g, t],
];
for (const [name, re, src] of checks) {
  const m = src.match(re);
  if (!m) { console.log(name + ': none'); continue; }
  const vals = [...new Set(Array.isArray(m) ? m : [m[0]])];
  console.log(name + ': ' + vals.slice(0, 12).join(', '));
}

console.log('\n--- newton app constants ---');
for (const re of [/newtonsCradle\([^)]*\)/g, /newtonsCradle[^\n]{0,120}/g, /restitution:\s*[\d.]+/g, /frictionAir:\s*[\d.]+/g]) {
  const m = n.match(re);
  if (m) console.log(re + ' => ' + [...new Set(m)].slice(0, 8).join(' | '));
}

console.log('\n--- chess puzzles ---');
const fens = [...new Set(c.match(/fen: `([^`]+)`/g) || [])];
console.log(fens.join('\n'));
