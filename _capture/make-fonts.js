// Build site/fonts: copy the mirrored WOFF2 subsets and rewrite the Google Fonts
// CSS to point at local /fonts/ paths so the rebuild never touches the network.
const fs = require('fs');
const path = require('path');
const src = 'C:/Users/HP-VICTUS/OneDrive/Desktop/claude-desktop-mvp/reference/_external/fonts';
const dst = 'C:/Users/HP-VICTUS/OneDrive/Desktop/claude-desktop-mvp/site/fonts';
fs.mkdirSync(dst, { recursive: true });

let out = '';
for (const f of ['google-fonts-1.css', 'google-fonts-2.css']) {
  const t = fs.readFileSync(path.join(src, f), 'utf8');
  const local = t.replace(
    /url\((https:\/\/fonts\.gstatic\.com\/[^)]+\/([^\/)]+\.woff2))\)/g,
    (m, full, name) => `url(/fonts/${name})`
  );
  out += `/* from ${f} (URLs rewritten to local /fonts/) */\n` + local + '\n';
}
fs.writeFileSync(path.join(dst, 'fonts.css'), out);

let n = 0;
for (const f of fs.readdirSync(src)) {
  if (f.endsWith('.woff2')) { fs.copyFileSync(path.join(src, f), path.join(dst, f)); n++; }
}
console.log('woff2 copied:', n);
console.log('fonts.css bytes:', fs.statSync(path.join(dst, 'fonts.css')).size);
console.log('remaining remote URLs:', (out.match(/fonts\.gstatic/g) || []).length);
