const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/HP-VICTUS/OneDrive/Desktop/claude-desktop-mvp/reference/_external/fonts';
const files = ['google-fonts-1.css', 'google-fonts-2.css'];
const map = new Map();
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  const blocks = t.split('@font-face').slice(1);
  for (const b of blocks) {
    const fam = (b.match(/font-family:\s*'([^']+)'/) || [])[1] || '?';
    const style = (b.match(/font-style:\s*([^;]+)/) || [])[1] || '?';
    const weight = (b.match(/font-weight:\s*([^;]+)/) || [])[1] || '?';
    const url = (b.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/) || [])[1];
    if (!url) continue;
    const name = path.basename(new URL(url).pathname);
    if (!map.has(name)) map.set(name, []);
    map.get(name).push(`${fam} ${style} ${weight}`);
  }
}
const rows = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
console.log('mapped woff2: ' + rows.length);
for (const [name, uses] of rows) console.log(name + '  <=  ' + [...new Set(uses)].join('; '));
