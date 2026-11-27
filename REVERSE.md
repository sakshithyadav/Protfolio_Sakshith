# REVERSE.md — teardown of `konnuruyashwanth.dev` → rebuild as **Sakshith Gangi**

Captured: 27 November 2026
Reference copy: `reference/` (42 files, 2,458,217 bytes)
Analysis artifacts: `_capture/` (network log, DOM, screenshot, readable bundles)
Target: a visually identical portfolio whose content belongs to **Sakshith Gangi**, not the original owner.

> **Read this first — the "3D" question.**
> This site has **no 3D scene and no camera**. There is no Three.js, no WebGL context, no
> scene graph, no `PerspectiveCamera`, no field of view, no projection matrix. What looks
> "3D" is a flat 2D collage: layered images, small CSS rotations, drop shadows, blur and
> scale-on-hover. The only real-time graphics are **three 2D canvases** — a Matter.js
> Newton's cradle, a chessboard, and a scratch-off card. Section 5 proves this and explains
> each canvas; Section 5.6 explains what you would have to add if you actually want a 3D
> scene (that would be a new feature, not a copy).

---

## 1. How the site was captured (evidence, not guesses)

| Step | What was done | Result |
|---|---|---|
| 1 | Launched a temporary headless Chrome with the DevTools Protocol on port `9337` | Chrome 158.0.8127.88 |
| 2 | Recorded every network request, the rendered DOM, console output and a screenshot via `_capture/capture.js` | 31 requests, 22 performance resources, 1,392 DOM nodes, 0 exceptions |
| 3 | Downloaded each first-party URL with `curl.exe` and checked HTTP status + `Content-Type` | Every saved file returned `200` with the expected MIME type |
| 4 | Re-opened the page with REA's browser observer | title `Konnuru Yashwanth — AI Product Builder`, origin `https://www.konnuruyashwanth.dev`, 4 scripts, 3 console logs + 1 Matter.js deprecation warning, **0 exceptions** |
| 5 | Verified every file by signature/length (RIFF/WEBP, `wOF2` header, JPEG SOI/EOI, JS/CSS terminators, HTML/SVG markers) | **42/42 valid, 0 mismatches** |

Exact first-party addresses requested by the browser:

```
/                                   (HTML shell)
/assets/index-ygGEYp1N.js           (main bundle)
/assets/index-BchzK7Lf.css          (main stylesheet)
/assets/NewtonsCradle-QqvLo7fe.js   (lazy chunk)
/assets/ChessPuzzle-uu4BpxbR.js     (lazy chunk)
/assets/sticker-DxkopXK3.webp
/assets/polaroid-Dz7Okf0A.webp
/assets/learn-5Ieu6QO0.webp
/assets/positive-C_qMS4Z3.webp
/assets/run1-DAjxj5cK.webp
/assets/run2-Qx7IbzZv.webp
/assets/run3-Cd7DtnXg.webp
/assets/run4-DdQ23wEY.webp
/favicon.svg
/_vercel/insights/script.js         (analytics)
/_vercel/insights/view              (POST beacon — not a file)
```

Two extra files were fetched deliberately because the browser does not request them on load:

- `/og.jpg` — referenced only by `og:image` / `twitter:image` meta tags (1200×630).
- `/robots.txt`, `/sitemap.xml`, `*.webmanifest` — all returned **404**; nothing saved.

Third-party hosts seen: `fonts.googleapis.com`, `fonts.gstatic.com`,
`leetcode-api-faisalshohag.vercel.app`, `www.instagram.com`. These are external services,
not site files. The font files they serve were mirrored into `_external/fonts/` so the
design can be rebuilt offline.

---

## 2. What the site actually is

| Property | Value |
|---|---|
| Type | Single-page static site (SPA), no router, anchor navigation only |
| Build tool | Vite (hashed `assets/…` names, `modulepreload` polyfill, `vite:preloadError` handler) |
| UI | React **19.2.7** (`react-dom` reconciler version string in the bundle) |
| Animation | Framer Motion (v12-era API: `useScroll`, `useTransform`, `useSpring`, `motion`, `AnimatePresence`, `layoutId`) |
| Styling | Tailwind CSS **4.3.0** (banner in the CSS) with `@theme` tokens |
| Physics | Matter.js **0.20.0** (bundled inside the Newton's Cradle chunk) |
| Chess | `chess.js`-style rules engine (SAN, `_moves({legal:true})`, `isCheckmate`, promotion) bundled inside the chess chunk |
| Backend | None. Static hosting + one serverless form endpoint (`api.web3forms.com`) |
| Analytics | Vercel Web Analytics (`/_vercel/insights/script.js`) |
| Content | Hard-coded arrays inside the main JS bundle — there is no CMS or JSON API |
| Sections | `home`, `about`, `experience`, `projects`, `leetcode`, `skills`, `certifications`, `space` (Instagram), `life` (Off the Clock), `contact` |

The raw HTML is only **1,956 bytes**: a `<div id="root">`, the two font `<link>`s, meta
tags, the module script and the stylesheet. Every word and image is injected by React.

### Theme tokens (copy these verbatim)

```css
--color-brand-accent: #c29f74;   /* warm gold */
--color-brand-dark:   #1d130c;   /* near-black brown */
--color-brand-medium: #4e3621;   /* mid brown */
--color-brand-light:  #f3eee3;   /* cream page background */
--font-sans:    "Inter", ui-sans-serif, system-ui, sans-serif;
--font-display: "Fraunces", ui-serif, Georgia, serif;
--font-script:  "Caveat", ui-serif, cursive;
```

Decorative display faces used only inside the LeetCode card slogan:
`Rye`, `Alfa Slab One`, `Abril Fatface`.

---

## 3. Complete file inventory (42 files)

### 3.1 Root

| File | Bytes | Purpose |
|---|---:|---|
| `index.html` | 1,956 | Vite entry shell. UTF-8, `lang="en"`, favicon link, Google Fonts preconnect + two CSS links, description/OG/Twitter/canonical meta, title, `<div id="root">`, module script, stylesheet. |
| `favicon.svg` | 351 | Monogram favicon (original owner's initial + gold dot). Replace with `S.` or your own mark. |
| `og.jpg` | 52,175 | 1200×630 social preview card used by Open Graph and Twitter tags. Replace with your own card. |

### 3.2 `assets/` — application code

| File | Bytes | Purpose |
|---|---:|---|
| `assets/index-ygGEYp1N.js` | 415,432 | **Main bundle.** React 19.2.7 + Framer Motion + every section component, all content arrays, the command palette, Konami easter egg, scratch card, LeetCode fetch, contact form, nav, footer. This is the file you edit (or replace with a source rebuild). |
| `assets/index-BchzK7Lf.css` | 60,832 | **Compiled Tailwind 4.3.0.** Theme tokens, utility classes, `@keyframes dropBounce / marquee / fall / pulse`, grid backgrounds, scrollbar rules. `scroll-behavior: smooth` is present. |
| `assets/NewtonsCradle-QqvLo7fe.js` | 86,718 | Lazy chunk. Matter.js 0.20.0 + the cradle React component: engine, 2D canvas renderer, runner, mouse constraint, `ResizeObserver`. |
| `assets/ChessPuzzle-uu4BpxbR.js` | 110,693 | Lazy chunk. Chess rules engine + board UI + drag/drop + two endgame FEN puzzles. |

> Keep `reference/assets/index-ygGEYp1N.js` as the original minified download. Readable
> copies live only in `_capture/formatted/`; never overwrite the reference with prettier
> output.

### 3.3 `assets/` — images (all WebP)

| File | Bytes | Dimensions/role | Purpose |
|---|---:|---|---|
| `assets/sticker-DxkopXK3.webp` | 94,416 | portrait cutout | Hero right column: cut-out portrait with `drop-shadow`, floating labels and a dashed SVG path. **Do not reuse** — replace with a neutral placeholder until Sakshith supplies a photo. |
| `assets/polaroid-Dz7Okf0A.webp` | 170,304 | polaroid | About collage, back layer (`rotate(-6deg)`). |
| `assets/learn-5Ieu6QO0.webp` | 37,804 | polaroid | About collage, top-right (`rotate(6deg)`). |
| `assets/positive-C_qMS4Z3.webp` | 58,776 | polaroid | About collage, front layer (`rotate(-4deg)`). |
| `assets/run1-DAjxj5cK.webp` | 114,368 | run photo | "Off the Clock" run gallery / lightbox. |
| `assets/run2-Qx7IbzZv.webp` | 75,470 | run photo | Run gallery / lightbox. |
| `assets/run3-Cd7DtnXg.webp` | 134,580 | run photo | Run gallery / lightbox. |
| `assets/run4-DdQ23wEY.webp` | 145,158 | run photo | Birthday-22K thumbnail and lightbox. |

All eight are valid RIFF/WEBP containers whose declared RIFF size equals the file size.

### 3.4 `_external/fonts/` — mirrored Google Fonts

| File | Bytes | Purpose |
|---|---:|---|
| `google-fonts-1.css` | 9,514 | CSS for Fraunces (italic + normal, 300–600), Inter (300–900), Caveat (500–700). |
| `google-fonts-2.css` | 2,972 | CSS for Abril Fatface (400), Alfa Slab One (400), Rye (400). |

| WOFF2 file | Bytes | Family / style / weight |
|---|---:|---|
| `6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjdfeQ_5Y.woff2` | 22,128 | Fraunces italic 300–600 |
| `6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjdPeQ_5Y.woff2` | 71,460 | Fraunces italic 300–600 |
| `6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjeveQ.woff2` | 81,520 | Fraunces italic 300–600 |
| `6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxC9TeA.woff2` | 67,304 | Fraunces normal 300–600 |
| `6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxCBTeO-U.woff2` | 19,700 | Fraunces normal 300–600 |
| `6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxCFTeO-U.woff2` | 59,388 | Fraunces normal 300–600 |
| `6NUQ8FmMKwSEKjnm5-4v-4Jh2d1he-Wv.woff2` | 7,916 | Alfa Slab One 400 |
| `6NUQ8FmMKwSEKjnm5-4v-4Jh2dJhew.woff2` | 19,052 | Alfa Slab One 400 |
| `6NUQ8FmMKwSEKjnm5-4v-4Jh2dxhe-Wv.woff2` | 19,492 | Alfa Slab One 400 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa0ZL7SUc.woff2` | 18,748 | Inter 300–900 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1pL7SUc.woff2` | 18,996 | Inter 300–900 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2` | 48,256 | Inter 300–900 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa25L7SUc.woff2` | 85,068 | Inter 300–900 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2JL7SUc.woff2` | 25,960 | Inter 300–900 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2pL7SUc.woff2` | 10,252 | Inter 300–900 |
| `UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2ZL7SUc.woff2` | 11,232 | Inter 300–900 |
| `Wnz6HAc5bAfYB2Q7aDYYmg8.woff2` | 29,472 | Caveat 500–700 |
| `Wnz6HAc5bAfYB2Q7azYYmg8.woff2` | 42,856 | Caveat 500–700 |
| `Wnz6HAc5bAfYB2Q7YjYYmg8.woff2` | 77,216 | Caveat 500–700 |
| `Wnz6HAc5bAfYB2Q7ZjYY.woff2` | 74,932 | Caveat 500–700 |
| `zOL64pLDlL1D99S8g8PtiKchq-dmjQ.woff2` | 13,156 | Abril Fatface 400 |
| `zOL64pLDlL1D99S8g8PtiKchq-lmjdLh.woff2` | 7,716 | Abril Fatface 400 |
| `r05XGLJT86YzEZ7t.woff2` | 41,416 | Rye 400 |
| `r05XGLJT86YzH57tbOo.woff2` | 8,944 | Rye 400 |

Every WOFF2 begins with `wOF2` and its big-endian header length equals the file size.

### 3.5 `_vercel/insights/`

| File | Bytes | Purpose |
|---|---:|---|
| `_vercel/insights/script.js` | 4,518 | Vercel Web Analytics loader. The server forced Brotli, so the saved file is the **decompressed** JavaScript (not the raw response bytes). Delete it if you do not deploy on Vercel. |

---

## 4. Architecture and section map

One React tree, rendered into `#root`. Fixed chrome (`Bd` progress bar, `Zd` nav, `Wd`
command palette, `Jd` Konami overlay) sits above the ten `<section>`s.

| # | `id` | Nav label | Component (formatted bundle) | What it renders | Motion |
|---|---|---|---|---|---|
| 1 | `home` | Home | `ef` (~20,618) | Two-column hero: eyebrow, 3-line headline with hand-drawn underline SVG, paragraph, two CTAs, social row; right: portrait, dashed animated path, two floating cards (`rotate(-6deg)`, `rotate(3deg)`) | Staggered `variants` on mount (`custom` 0 → 0.85), path `pathLength` 0→1 |
| 2 | `about` | About | `sf` (~20,901) | Three overlapping polaroids, "Hi, I'm …" copy, script tagline, three animated counters | `whileInView` once, `margin:-120px`; images slide up with 0.15 s stagger; counters rAF-animated over 1,400 ms |
| 3 | `experience` | Experience | `uf` (~21,081) | Timeline: vertical rule, two role cards with tags, certificate link, three open-source rows | Scroll-linked `scaleY` on the accent line (spring 90/22), viewport reveals |
| 4 | `projects` | Projects | `vf` (~21,538) | Two tabs (`Featured`, `Data & ML`) with shared-layout pill, featured cards, compact rows, reel links | `layoutId:"projectTab"`, `AnimatePresence` height/opacity |
| 5 | `leetcode` | LeetCode | `Pf` (~22,261) | Live stats fetched from a public LeetCode API: totals, difficulty donuts, recent solves, "Stay. Sharp. Strong." slogan | Skeleton pulses, SVG stroke-dash progress, count-up numbers |
| 6 | `skills` | Skills | `xf` (~21,903) | Grid-paper background, grouped skill tags, marquee row, terminal card | CSS `marquee`, terminal types `yash --verify` at 90 ms/char |
| 7 | `certifications` | Certifications | `Ef` (~22,082) | Three credential cards with issuer, year, skills, PDF link | `whileHover:{y:-8}` |
| 8 | `space` | Instagram | `If` (~22,583) | Three Instagram reel embeds via `instagram.com/embed.js` | Embed script loads once; native embeds |
| 9 | `life` | Off the Clock | `Jf` (~22,944) | Two hobby cards: running (stats, 3-photo lightbox, Strava) and chess (lazy chessboard, scratch card) | Lightbox fade, `whileHover` lifts, chess canvas |
| 10 | `contact` | Contact | `$f` (~23,251) | Dark panel, large heading, phone/email, web3forms form (first/last name, email, message) | Heading parallax `y:-20% → 30%`; form state machine |

Footer: black, monospace, three columns (services / location + status / links), owner's
socials, copyright. Replace all of it.

Chrome components:

| Component | Bundle line | Behavior |
|---|---:|---|
| `Bd` | ~20,143 | Fixed 3 px gold bar, `scaleX = scrollYProgress`, `origin-left`, `z-70`. |
| `Zd` | ~20,485 | Fixed nav. At `scrollY > 40` it becomes cream/blur with border+shadow; mobile menu is a separate state; desktop links underline on hover; brand is `Yash.`. |
| `Wd` | ~20,184 | Command palette: `Ctrl/Cmd+K`, fuzzy `includes` filter over 10 sections + 5 external links, ↑/↓/Enter/Escape, backdrop. |
| `Jd` | ~20,362 | Konami code (`↑↑↓↓←→←→ B A`) drops 26 emoji for 6 s. |
| `yf` | ~21,662 | Scratch card canvas: beige grid + "scratch me!!!!", `destination-out` brush r=16, reveals the layer below; resets on resize. |
| `qf` | ~22,771 | Run gallery: stacked thumbnails, full-screen lightbox, ←/→/Esc, body scroll lock. |

---

## 5. The "3D scene and camera": what is really there

### 5.1 The finding, with proof

| Check | Result |
|---|---|
| `three`, `THREE.`, `WebGLRenderer`, `Scene`, `PerspectiveCamera`, `OrthographicCamera`, `fov`, `projectionMatrix`, `quaternion` in all four JS files | **0 matches** |
| `getContext('webgl')` / `getContext('webgl2')` | **0 matches** |
| `perspective`, `transform-style`, `preserve-3d` in the CSS | **0 matches** |
| `rotateX` / `rotateY` / `translateZ` / `perspective` in the main JS | 3/7/7/4 hits — **all inside Framer Motion's transform engine** (lines ~13,948–17,651 of the formatted bundle), i.e. library capability, not site usage |
| Site-authored 3D transforms | Only 2D `rotate(-6deg)`, `rotate(3deg)`, `rotate(6deg)`, `rotate(-4deg)`, `rotate(10deg)` on cards/polaroids |

So: **no scene, no camera, no renderer, no lights, no depth buffer.** If a brief says
"recreate the 3D scene and camera", the correct deliverable is a 2D layered composition
plus two physics canvases — inventing a 3D scene would not match the reference.

### 5.2 Canvas #1 — Newton's Cradle (`NewtonsCradle-QqvLo7fe.js`)

A real rigid-body simulation rendered to a transparent 2D canvas.

```
Engine.create()
  positionIterations = 12
  velocityIterations = 10
  constraintIterations = 4
Render.create({ element, engine, options: {
  width, height, background:'transparent',
  wireframes:false, pixelRatio: devicePixelRatio
}})
Render.run(render); Runner.create(); Runner.run(runner, engine)
```

Geometry, computed from the container width `w` and height `h`:

```js
d = clamp((w - 24) / (7 * 2.2), 9, 13)   // ball radius
g = (w - 7 * d * 2) / 2 + d              // x of first ball
_ = d + 8                                 // anchor height
v = Math.min(h - _ - d - 24, 105)         // string length
cradle = Composites.newtonsCradle(g, _, 7, d, v)
```

Per ball: `friction 0`, `frictionAir 0`, `frictionStatic 0`, `restitution 1`,
`slop 0.01`, fill `#241811`, stroke `#c29f74`, line width 1.5. Strings are constraints
with stroke `rgba(29,19,12,0.35)`. A static 2.5 px bar (`#1d130c`) is added above the
balls. A `MouseConstraint` lets the visitor drag a ball. A `ResizeObserver` tears the
engine/renderer down and rebuilds on width change. This is why the console shows
`matter-js: Composites.newtonsCradle deprecated` — the site uses the old helper.

**Why a copy sometimes shows only vertical strings:** the balls are drawn, but if the
string length `v` is too long for the container (or the canvas height is 0 at first
measure), the balls sit below the visible area. The reference clamps `v` to 105 px and
re-measures via `ResizeObserver`; keep both.

### 5.3 Canvas #2 — Chess (`ChessPuzzle-uu4BpxbR.js`)

- Bundles a `chess.js`-style engine: `_moves({legal:true})`, SAN generation, `inCheck()`,
  `isCheckmate()`, `isDraw()`, fifty-move rule, promotion flags.
- Board UI: 8×8 grid, 64 squares, draggable pieces, drop targets, spare-piece tray,
  orientation, responsive square size, pointer events.
- The reference ships **two endgame puzzles**, not a full game:
  - `5r1k/6pp/8/6N1/8/1Q6/8/6K1 w - - 0 1`
  - `6k1/5p1p/6p1/8/2B5/8/8/5QK1 w - - 0 1`
- No engine opponent and no evaluation bar; it is a solvable puzzle widget, not a game.

### 5.4 Canvas #3 — Scratch card (`yf`, main bundle)

A 2D canvas painted with `#efe9db`, a 26 px grid, and "scratch me!!!!" in Caveat 22 px.
`globalCompositeOperation = 'destination-out'` turns the pointer into an eraser
(`arc(x, y, 16)`), revealing the DOM underneath. It resets when the card width changes.

### 5.5 Where the depth illusion actually comes from

1. **Layering** — z-index 0/10/20/30/40 on the hero path, portrait, note, badge.
2. **Small rotations** — ±3–10° on cards and polaroids, so edges are not parallel.
3. **Directional shadows** — `drop-shadow(0 20px 30px rgba(29,19,12,.3))`,
   `0 18px 45px rgba(29,19,12,.25)`, etc.
4. **Scale on hover** — `hover:scale-[1.04]`, `group-hover:scale-105`.
5. **Blurred color blobs** — `blur-3xl` behind the About collage.
6. **Backdrop blur** — nav and lightbox overlays.
7. **A hand-drawn dashed SVG path** that animates its `pathLength` from 0 to 1.

### 5.6 If you truly want a 3D scene (optional, not part of the copy)

Add `three` + `@react-three/fiber` + `@react-three/drei`, create a `<Canvas>` with a
`PerspectiveCamera` (e.g. fov 45, position `[0, 0, 6]`), lights, and a `useFrame` loop.
That is a **new feature**; it will not look like the reference, which is deliberately flat.
Do not add it while claiming "exact copy".

---

## 6. Scroll and motion system (exact behavior)

### 6.1 Global progress bar

```jsx
const { scrollYProgress } = useScroll();          // whole document
<motion.div style={{ scaleX: scrollYProgress }}
  className="fixed top-0 left-0 right-0 h-[3px] bg-brand-accent origin-left z-[70]" />
```

No spring here — the bar tracks the raw scroll position, so it is perfectly linear.

### 6.2 Nav state

A plain `scroll` listener sets `scrolled = window.scrollY > 40`. Three visual states:
transparent (`py-5`) → cream/blur with border+shadow (`py-3`) → dark (`py-4`) when the
mobile menu is open. Anchor clicks rely on CSS `scroll-behavior: smooth`; the command
palette instead calls `scrollIntoView({ behavior: 'smooth' })`.

### 6.3 Hero entrance (not scroll-linked)

`motion.div/h1/p` share a variants object and receive `custom` delays 0, 0.1, 0.2, 0.3,
0.4, 0.85. Each child animates opacity + y (and the image scale) once on mount. Scrolling
does not move the hero.

### 6.4 About reveal and counters

`useInView(ref, { once: true, margin: '-120px' })` flips a boolean; the collage slides up
in a 0.15 s stagger and the text fades up 0.15 s later. The three counters are driven by
`requestAnimationFrame` over **1,400 ms** with an ease-out, zero-padded to two digits.

### 6.5 Experience timeline (the only scroll-linked section)

```js
const { scrollYProgress } = useScroll({
  target: ref,
  offset: ['start 65%', 'end 65%'],
});
const scaleY = useSpring(scrollYProgress, {
  stiffness: 90, damping: 22, restDelta: 0.001,
});
<motion.div style={{ scaleY }} className="… origin-top" />
```

So the gold line grows exactly while the section's top passes 65 % of the viewport and
finishes when its bottom passes 65 %. The spring smooths jitter. Cards themselves are
static; only the line is scroll-driven.

### 6.6 Projects tabs

`layoutId="projectTab"` makes the active pill slide between tabs; `AnimatePresence`
cross-fades the card grid. Hover moves rows 8 px right (`hover:px-2`) and the arrow 4 px.

### 6.7 Skills

- Grid-paper background is two CSS linear-gradients at `50px 50px`, masked to fade at the
  bottom.
- The marquee is a CSS `@keyframes marquee` track (duplicated content for a seamless loop).
- The terminal types the command at **90 ms per character**, then waits 350 ms and reveals
  the fake JSON panel. The command string is `yash --verify` (13 characters).

### 6.8 Certifications / Life hovers

`whileHover={{ y: -8 }}` on cards; shadows deepen over 500 ms. The run thumbnails scale
1.05 on hover. The lightbox fades in over 250 ms and locks `body` overflow.

### 6.9 Contact parallax

```js
const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
const y = useTransform(scrollYProgress, [0, 1], ['-20%', '30%']);
<motion.h2 style={{ y }} … />
```

The huge heading drifts downward as the panel crosses the viewport. Nothing else in the
section is scroll-linked.

### 6.10 CSS keyframes present

`dropBounce`, `marquee`, `fall`, `pulse`. No `prefers-reduced-motion` branch was found in
the bundle; add one if accessibility matters to you.

---

## 7. Interaction inventory (keep these when you rebuild)

| Interaction | Trigger | Notes |
|---|---|---|
| Command palette | `Ctrl/Cmd+K` | Filters 10 sections + GitHub/LinkedIn/Instagram/LeetCode/email. ↑/↓/Enter/Esc. |
| Konami easter egg | `↑↑↓↓←→←→ B A` | 26 emoji fall for 6 s; `pointer-events-none`. |
| Scratch card | Pointer drag on the chess card | `destination-out` eraser, radius 16, resets on resize. |
| Run lightbox | "See my runs" | ←/→/Esc, click backdrop, scroll lock. |
| Newton's cradle | Drag any ball | Matter.js mouse constraint; collisions are real. |
| Chess | Drag a piece | Legal moves only; two endgame puzzles in the reference. |
| Instagram embeds | On mount | Injects `instagram.com/embed.js` once, calls `instgrm.Embeds.process()`. |
| LeetCode stats | On mount | `fetch('https://leetcode-api-faisalshohag.vercel.app/<username>')`, abortable, skeleton + error link. |
| Contact form | Submit | `POST https://api.web3forms.com/submit` with `access_key`, subject, name, email, message; success/error state. |
| Analytics | Page load | `/_vercel/insights/script.js` + `/_vercel/insights/view` beacon. |
| Console greeting | Load | Three styled `console.log`s (identity, email, Konami hint) + Matter.js warning. |

---

## 8. Personalization map for **Sakshith Gangi**

Everything below is content, not layout. Keep the components, swap the data. Put it in one
`src/data/profile.js` so the nav, hero, about, projects, terminal, footer and meta all read
from the same source.

### 8.1 Identity and brand

| Where | Reference value (remove) | Sakshith value |
|---|---|---|
| Nav brand | `Yash.` | `Sakshith.` (or `Sakshith Gangi`) |
| Hero eyebrow | `Konnuru Yashwanth · Open to Opportunities` | `Sakshith Gangi · AI Developer` |
| `<title>` | `Konnuru Yashwanth — AI Product Builder` | `Sakshith Gangi — AI Developer & Generative AI Engineer` |
| Meta description | owner's tagline | `AI Developer and Generative AI Engineer building RAG, agentic AI and Python backends.` |
| Canonical / `og:url` | `https://www.konnuruyashwanth.dev/` | `[PLACEHOLDER: your domain]` |
| Favicon | `Y.` monogram | `S.` monogram (edit `favicon.svg`) |
| OG image | owner's 1200×630 card | `[PLACEHOLDER: your 1200×630 card]` |
| Console greeting | owner's name/email | `Sakshith Gangi · AI Developer · sakshithyadav10@gmail.com` |

### 8.2 Hero

| Element | Reference | Sakshith |
|---|---|---|
| Headline | "I build things that work — and things that *think*." | Keep the structure; it fits GenAI. Optionally "I build things that work — and things that *reason*." |
| Sub-line | "AI Product Builder — … retrieval-augmented systems to on-device language models." | "AI Developer — I build retrieval-augmented, agentic and LLM-powered applications with Python, LangGraph and FastAPI." |
| CTAs | `View My Work`, `Get in Touch` | Keep. |
| Socials | GitHub `YashhCanCode`, LinkedIn `yashwanth-konnuru`, Instagram `yashhcancode`, LeetCode `Yashcancode` | GitHub `https://github.com/sakshithyadav`, LinkedIn `https://www.linkedin.com/in/sakshith-gangi-699815258/`, **no Instagram / no LeetCode** (omit those icons) |
| Portrait | owner's cut-out | `[PLACEHOLDER: neutral avatar]` — profile supplies no photo; do **not** use the friend's portrait |
| Floating note | "Yuppp that's me" | Keep or change to "That's me" |
| Floating badge | "AI Engineer Intern @ Fly Rank AI" | Remove (no internship). Replace with "B.Tech CSE (Data Science) · 2026" or "Open to AI roles" |
| Dashed path | decorative | Keep. |

### 8.3 About + education

| Element | Reference | Sakshith |
|---|---|---|
| Heading | "Hi, I'm *Yash*." | "Hi, I'm *Sakshith*." |
| Paragraph | owner's bio | Profile bio: AI Developer / Generative AI Engineer; Agentic AI, multi-agent systems, RAG, LLMs, ML, Python backends. |
| Script line | "always building, always learning." | Keep. |
| Counters | `10+ Projects Built`, `3 Open-Source Repos`, `1 AI Internship` | `8 Projects Built`, `2 Hackathon Awards`, `5 Certifications` — all supported by the profile. **Do not** claim OSS repos or an internship. |
| Education | not shown as a card in the reference | Add a compact education block (the profile asks for it): B.Tech CSE (Data Science), Marri Laxman Reddy Institute of Technology and Management, Nov 2022 – May 2026, **CGPA 9.04/10**; Intermediate (MPC), Sri Chaitanya Junior College, Jul 2020 – Mar 2022, **CGPA 9.8/10**. |
| Polaroids | owner's photos | `[PLACEHOLDER: 3 neutral/abstract images]` or typographic cards. Do not reuse owner images. |

### 8.4 "Experience" → "Practical Experience"

The reference has a paid internship + an AI-trainer role. Sakshith has **no formal work
experience**. Rename the section (e.g. "Practical Experience" / "My Journey") and replace
the two cards with project-based entries, clearly not employment:

1. **Agentic AI & RAG projects** — TripMate AI, Enterprise IT Support Copilot, Medical
   Knowledge Assistant. Tags: Python, LangGraph, FastAPI, Qdrant, Pinecone, Groq, Ollama.
2. **Machine learning & data science** — Credit Risk (XGBoost), Student Mental Health
   (Random Forest + FastAPI + Streamlit), Kalashala (Flask + Pandas + Streamlit).
   Tags: Scikit-learn, XGBoost, Pandas, FastAPI, Streamlit.

Remove the certificate link, the Fly Rank project link and the open-source rows (freeCodeCamp,
Supabase, cBioPortal) — Sakshith has no verified OSS contributions.

### 8.5 Projects

Reference tabs: `Featured` (6) and `Data & ML` (5). Suggested split for Sakshith:

**Featured (3, per profile priority)**

1. **TripMate AI — Multi-Agent Travel Planning System**
   LangGraph supervisor, specialized agents, MCP tools (Tavily, AviationStack, weather),
   input guardrails, human-in-the-loop approval, itinerary revision, FastAPI REST APIs,
   PostgreSQL checkpointing, Groq→Ollama fallback.
   Tech: Python, LangGraph, MCP, FastAPI, PostgreSQL, Groq, Ollama.
   Links: `[PLACEHOLDER: GitHub]`, `[PLACEHOLDER: live demo]`.
2. **Enterprise IT Support Agentic RAG Copilot**
   LangGraph agentic RAG, query routing, evidence grading, Tavily fallback, query rewriting,
   safe refusal, provider-agnostic LLM layer (Groq/Ollama), local embeddings + Pinecone,
   PDF/DOCX/TXT/MD ingestion, evaluation harness.
   Reported project test results: routing 14/14, retrieval 10/10, answers 10/10, avg latency
   7.9 s on Groq — label them "project test results", not benchmarks.
   Tech: Python, LangGraph, Groq, Ollama, Pinecone, Tavily.
3. **Medical Knowledge Assistant — Enterprise Advanced RAG**
   Recursive chunking, Qdrant, hybrid semantic + BM25 retrieval, reranking, OpenAI/Groq/Ollama,
   FastAPI, guardrails, citations, PDF/DOCX/TXT.
   Tech: Python, RAG, Qdrant, BM25, FastAPI.

**Data & ML (up to 5)**

4. **Credit Risk Assessment (XGBoost)** — class weighting, tuning, evaluation; reported
   held-out accuracy 0.92, precision 0.85, recall 0.80, F1 0.82. Only claim SHAP if the repo
   actually implements it.
5. **Student Mental Health Score Predictor** — Random Forest, RandomizedSearchCV,
   scikit-learn pipelines, FastAPI + Pydantic, Streamlit.
6. **Kalashala — TS EAPCET College Predictor** — Flask APIs, Pandas filtering, Streamlit.
7. **Movie Recommendation NLP** — `[PLACEHOLDER: description/stack/URL]`.
8. **Book My Show Bot** — `[PLACEHOLDER: description/stack/URL]`.

Remove every `YashhCanCode` link, the CodeRAG reel, the `evolve-frontend-eta.vercel.app`
demo, and the "In Progress" Job Co-Pilot card.

### 8.6 Skills

Replace the reference groups with the profile's groups (no percentage bars):

- **Programming:** Python, SQL, Java, OOP, Data Structures
- **Backend & APIs:** FastAPI, Flask, REST, Pydantic, Streamlit
- **GenAI & LLMs:** LLMs, Prompt Engineering, RAG, Embeddings, Groq, Ollama, OpenAI APIs
- **Agentic AI & RAG:** LangGraph, LangChain, Agentic RAG, AI agents, RAG evaluation, Tavily, MCP, vector DBs, hybrid retrieval
- **Databases & retrieval:** MySQL, PostgreSQL, Qdrant, Pinecone, BM25
- **ML & DL:** Scikit-learn, regression, classification, XGBoost, Random Forest, ANN/CNN/RNN, TensorFlow, TF-IDF, cosine similarity
- **Data science & viz:** Pandas, Power BI, Tableau, Matplotlib, Seaborn, EDA
- **Tools:** Git, GitHub, Docker, Jupyter, VS Code

### 8.7 Certifications

Reference: DataCamp, Anthropic, Smart Interviews with PDF links. Replace with the five
confirmed certificates and **no dates/IDs/URLs** until supplied:

1. Artificial Intelligence — Infosys Foundation
2. Artificial Intelligence — ICT Academy
3. Programming Essentials in Python — Cisco
4. Data Analysis with MySQL — MySQL
5. Exploratory Data Analysis — EDA

Card links: `[PLACEHOLDER: certificate PDF/URL]`. Do not fabricate credential IDs.

### 8.8 LeetCode section

The reference fetches live stats for `Yashcancode`. Sakshith has **no LeetCode profile**.
Choose one:

- **Hide the section** and remove it from the nav (cleanest), or
- **Repurpose** it as "Coding Profiles" with GitHub + LinkedIn cards and no invented numbers,
  or
- Show a static card: "LeetCode profile not published yet" + `[PLACEHOLDER]`.

Do not keep the "Stay. Sharp. Strong." owner slogan or the API username.

### 8.9 Instagram / "Space"

The reference embeds three of the owner's reels. Sakshith has no supplied Instagram. Either
hide the section or replace the embeds with a neutral "Gallery" placeholder. Remove
`instagram.com/embed.js` if the section is hidden.

### 8.10 "Off the Clock"

The reference is built around the owner's running stats (100 km in 3 months, 10 km longest,
22 km on his 22nd birthday), Strava link, run photos, chess puzzles and a scratch card.
The profile supplies **no hobbies**. Keep the layout but use placeholders:

- Two cards: `[PLACEHOLDER: hobby 1]`, `[PLACEHOLDER: hobby 2]`.
- No Strava link, no run photos, no birthday claim.
- **Chess must be a real 8×8 board with all 32 pieces and legal moves** (see 8.13).
- **Newton's Cradle must show five balls** (see 8.13).

### 8.11 Contact

| Field | Reference | Sakshith |
|---|---|---|
| Phone | `+91 81254 09656` | `+91 93472 27299` (`tel:+919347227299`) |
| Email | `yashwanthkonnuru@gmail.com` | `sakshithyadav10@gmail.com` |
| Form endpoint | web3forms key `b0e0f427-…` | **create your own web3forms access key**; never reuse the owner's |
| Location | Hyderabad, India | Hyderabad, Telangana, India |
| Footer services | "AI Engineering & Backend Systems / LLMs, RAG, On-device AI / Full-Stack" | "Generative AI & Agentic Systems / RAG, LLMs, Python Backends / Data Science" |
| Footer links | owner's GitHub/LinkedIn/Instagram/LeetCode/email | Sakshith's GitHub, LinkedIn, email only |

### 8.12 Terminal, preloader, metadata

| Item | Reference | Sakshith |
|---|---|---|
| Terminal command | `yash --verify` (13 chars) | `sakshith --verify` (17 chars) — update the 13-char cutoff if you keep the typing length logic |
| Terminal JSON | fake GitHub/identity data | Real, verifiable fields only: name, role, location, education, top skills, project names. **No follower/repo counts.** |
| Konami emoji | 🏃‍♂️ ♟️ 🤖 🚀 ☕ 🏆 💻 🎉 | Keep or swap for your own set. |
| Console logs | owner identity + email + Konami hint | Your identity + email + hint. |
| `og:title` / `twitter:title` | owner | `Sakshith Gangi — AI Developer` |

### 8.13 Required deviations from the reference (non-negotiable per your profile)

1. **Newton's Cradle: five balls, all visible, swinging.**
   The reference hard-codes seven in three places. Change:
   ```js
   d = clamp((w - 24) / (5 * 2.2), 9, 13);
   g = (w - 5 * d * 2) / 2 + d;
   cradle = Composites.newtonsCradle(g, _, 5, d, v);
   barX = g + 4 * d;          // was g + 6 * d
   barW = 4 * d * 2 + d;      // was 6 * d * 2 + d
   ```
   Keep `restitution 1`, zero friction, the `MouseConstraint`, and the `ResizeObserver`.
   Test at 320 px, 768 px and 1440 px; all five balls and their strings must be on-canvas.
2. **Chess: full starting position, 32 pieces, legal moves.**
   Replace the two endgame FENs with:
   ```
   rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
   ```
   The bundled rules engine already enforces legality; keep drag/drop and promotion. Do not
   ship an empty grid.
3. **No invented metrics.** Counters become 8 projects / 2 awards / 5 certifications.
   Credit-risk metrics are the only numbers you may quote, labelled as project test results.
4. **CGPA:** 9.04/10 (B.Tech) and 9.8/10 (Intermediate).
5. **No owner identity anywhere:** `Yash`, `Konnuru`, `YashhCanCode`, `yashhcancode`,
   `Yashcancode`, `yashwanth-konnuru`, `yashwanthkonnuru@gmail.com`, `+918125409656`,
   Fly Rank AI, CrowdGen, the owner's projects, reels, Strava, run stats, portrait.
6. **No owner images.** Replace all eight WebP photos with neutral placeholders or your own.
7. **Awards:** 3rd place, Internal SIH, MLRITM, **2025** (profile says use 2025
   provisionally); Winner, Bug Bounty Competition, MLRITM, 2024.
8. **Experience framing:** "Practical Experience" / "My Journey", never "employment".

### 8.14 Placeholders you must fill (profile marks these NOT PROVIDED)

- Professional portrait photo.
- Final resume PDF (download button).
- GitHub URL for each of the 8 projects.
- Live demo URLs, if any.
- Details/stacks for Movie Recommendation NLP and Book My Show Bot.
- Certificate PDFs/images, credential URLs, issue years.
- Personal domain (canonical/OG URLs).
- LeetCode profile (or confirm the section is hidden).
- School education details (optional).
- Hobby content/photos for "Off the Clock".
- Confirmation of the SIH year (2024 vs 2025).
- Project completion status for each repo.

---

## 9. Rebuild recipe

### 9.1 Stack

```bash
npm create vite@latest sakshith-portfolio -- --template react
cd sakshith-portfolio
npm install
npm install framer-motion matter-js chess.js
npm install tailwindcss @tailwindcss/vite
```

Use React 19 to match the reference. Tailwind 4 uses the Vite plugin and `@import
"tailwindcss";` in `src/index.css` (no `tailwind.config.js` required).

### 9.2 Suggested source layout

```
src/
  main.jsx
  App.jsx
  index.css                 # theme tokens + keyframes from reference CSS
  data/profile.js           # single source of truth for all content
  components/
    Nav.jsx  ScrollProgress.jsx  CommandPalette.jsx  Konami.jsx
    Hero.jsx  About.jsx  Experience.jsx  Projects.jsx
    LeetCode.jsx  Skills.jsx  Certifications.jsx
    Instagram.jsx  Life.jsx  Contact.jsx  Footer.jsx
    NewtonCradle.jsx  ChessBoard.jsx  ScratchCard.jsx
public/
  favicon.svg  og.jpg  assets/…  fonts/…
```

### 9.3 Asset placement

- Copy the eight WebP files to `public/assets/` (or `src/assets/` if you import them).
- Copy the 24 WOFF2 + 2 CSS files to `public/fonts/` and rewrite the `@font-face` `src`
  URLs to `/fonts/…` so you do not depend on Google at runtime.
- Keep `index.html` meta structure, but change title/description/OG/canonical.

### 9.4 Build and verify

```bash
npm run build
npm run preview
```

Then check, in a real browser:

- [ ] Nav brand reads **Sakshith**, never Yash.
- [ ] Hero portrait is a placeholder, not the owner.
- [ ] Counters show 8 / 2 / 5, not 10+ / 3 / 1.
- [ ] CGPA shows 9.04 and 9.8.
- [ ] Projects are TripMate, IT Support Copilot, Medical RAG, Credit Risk, Mental Health,
      Kalashala (+ placeholders).
- [ ] No `YashhCanCode` / `yashwanth` / Fly Rank / CrowdGen strings anywhere (grep the build).
- [ ] Newton's Cradle shows **5** balls, strings, and real collisions; drag works.
- [ ] Chess shows **32** pieces on an **8×8** board; illegal moves are rejected.
- [ ] Terminal types `sakshith --verify` and shows only real data.
- [ ] Contact form posts to **your** web3forms key and shows success/error.
- [ ] Mobile menu, Ctrl+K palette, Konami code, scratch card, lightbox all work.
- [ ] No console errors; only intentional logs.
- [ ] Lighthouse/contrast sanity check; add `prefers-reduced-motion` if desired.

### 9.5 Search-and-destroy list for the original owner

Run this against `src/` and `public/` before shipping:

```
Yash  Konnuru  YashhCanCode  yashhcancode  Yashcancode  yashwanth-konnuru
yashwanthkonnuru  +918125409656  81254  Fly Rank  CrowdGen  CodeRAG  Evolve
Job Co-Pilot  freeCodeCamp  Supabase  cBioPortal  Strava  Da8AOYFTleM
DaN61pwTATu  DaX6qZmTjAr  DanZDQizT5k  DbVxjKYp8E8  b0e0f427-5e3a-4255-afc0-954df21c146b
```

Also grep for `8.31` (the owner's CGPA) and `10+` / `3 Open-Source` / `1 AI Internship`.

---

## 10. File count by type (real, verified on disk)

| Extension | Count | Bytes |
|---|---:|---:|
| `.css` | 3 | 73,318 |
| `.html` | 1 | 1,956 |
| `.jpg` | 1 | 52,175 |
| `.js` | 4 | 617,361 |
| `.svg` | 1 | 351 |
| `.webp` | 8 | 830,876 |
| `.woff2` | 24 | 882,180 |
| **Total** | **42** | **2,458,217** |

Breakdown: 3 CSS = 1 app stylesheet + 2 Google Fonts CSS; 4 JS = main bundle + 2 lazy
chunks + Vercel analytics; 8 WebP = 1 hero portrait + 3 About polaroids + 4 run photos;
24 WOFF2 = Fraunces (6), Inter (7), Caveat (4), Alfa Slab One (3), Abril Fatface (2),
Rye (2).

`_capture/` is analysis material, not part of the site: `capture.js`, `inspect.js`,
`font-map.js`, `verify.js`, `versions.js`, `network.json`, `page.html`, `screenshot.png`,
and three readable bundles under `formatted/`.

---

## 11. Bottom line

- The reference is a **flat, warm-beige React SPA** with excellent typography, layered
  collages and Framer Motion micro-interactions — not a 3D experience.
- The only "physics" is the Matter.js Newton's cradle (7 balls in the reference; **5** for
  you) and the chess puzzle (endgames in the reference; **full 8×8 / 32 pieces** for you).
- Scroll work is: one linear progress bar, one spring-smoothed timeline line, one contact
  heading parallax, plus viewport reveals and counters. Everything else is hover/tab/typing
  animation.
- Rebuild the layout and interactions, then replace **every** content array with
  `src/data/profile.js`. The profile's corrections (brand, CGPA, 5 balls, full board, real
  project names, no fake metrics) are the acceptance criteria.
