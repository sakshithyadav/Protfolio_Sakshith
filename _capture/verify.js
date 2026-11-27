const fs = require('fs');
const path = require('path');
const ws = 'C:/Users/HP-VICTUS/OneDrive/Desktop/claude-desktop-mvp';
const ref = path.join(ws, 'reference');

function walk(d, out = []) {
  for (const n of fs.readdirSync(d)) {
    const p = path.join(d, n);
    const s = fs.statSync(p);
    if (s.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

console.log('--- completeness ---');
let bad = 0;
for (const f of walk(ref)) {
  const b = fs.readFileSync(f);
  const ext = path.extname(f).toLowerCase();
  let ok = true, why = '';
  if (ext === '.webp') {
    const riff = b.readUInt32LE(4) + 8;
    ok = b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP' && riff === b.length;
    why = `riff=${riff} file=${b.length}`;
  } else if (ext === '.woff2') {
    const len = b.readUInt32BE(8);
    ok = b.toString('ascii', 0, 4) === 'wOF2' && len === b.length;
    why = `header=${len} file=${b.length}`;
  } else if (ext === '.jpg') {
    ok = b[0] === 0xff && b[1] === 0xd8 && b[b.length - 2] === 0xff && b[b.length - 1] === 0xd9;
    why = 'jpeg markers';
  } else if (ext === '.js') {
    const t = b.toString('utf8').trimEnd();
    ok = !/^<!doctype/i.test(t) && /[};)]$/.test(t);
    why = 'ends ' + JSON.stringify(t.slice(-1));
  } else if (ext === '.css') {
    const t = b.toString('utf8').trimEnd();
    ok = !/^<!doctype/i.test(t) && t.endsWith('}');
    why = 'ends ' + JSON.stringify(t.slice(-1));
  } else if (ext === '.html') {
    const t = b.toString('utf8').trimEnd();
    ok = /^<!doctype/i.test(t) && /<\/html>$/i.test(t);
    why = 'html markers';
  } else if (ext === '.svg') {
    const t = b.toString('utf8').trimEnd();
    ok = t.includes('<svg') && t.endsWith('</svg>');
    why = 'svg markers';
  }
  if (!ok) { bad++; console.log('BAD ' + path.relative(ref, f) + ' :: ' + why); }
}
console.log('bad files: ' + bad);

const css = fs.readFileSync(path.join(ref, 'assets/index-BchzK7Lf.css'), 'utf8');
console.log('\nscroll-behavior: ' + (css.includes('scroll-behavior') ? 'present' : 'absent'));
console.log('keyframes: ' + [...new Set(css.match(/@keyframes\s+([A-Za-z0-9_-]+)/g) || [])].join(', '));

const t = fs.readFileSync(path.join(ws, '_capture/formatted/index.pretty.js'), 'utf8');
function block(startMarker, len = 1800) {
  const i = t.indexOf(startMarker);
  if (i < 0) return startMarker + ': not found';
  return t.slice(i, i + len);
}
console.log('\n--- mf ---\n' + block('mf = {', 600));
console.log('\n--- ff (featured projects) ---\n' + block('ff = [', 2200));
console.log('\n--- pf (data projects) ---\n' + block('pf = [', 2200));
console.log('\n--- terminal strings ---\n' + block('Sf = `', 300) + '\n' + block('Kd = [', 300));
