# Sakshith Gangi — AI Developer Portfolio

> 🚀 **Live Demo:** [protfolio-sakshith.vercel.app](https://protfolio-sakshith.vercel.app)

An interactive personal portfolio for **Sakshith Gangi** (AI Developer & Generative AI Engineer), built with a static HTML/CSS/JS shell and **11 modular micro-widgets** powered by React 19, Vite 6, Tailwind CSS v4, and Framer Motion.

---

## Architecture Overview

Instead of a single monolithic SPA, this project uses a **hybrid static shell + micro-widget architecture**:

- **`site/`** holds the main HTML document (`site/index.html`), core stylesheet (`site/assets/css/style.css`), self-hosted fonts (`site/fonts/`), static images/certificates (`site/assets/`), and vanilla JS (`site/assets/js/main.js`).
- **`*-widget/`** folders are independent Vite projects. Running `npm run build` inside any widget compiles a self-contained ES module (`.js`) and stylesheet (`.css`) directly into `site/assets/<widget>/`.
- **`server.js`** is a zero-dependency Node.js static server that serves `site/` locally at `http://127.0.0.1:8788`.

---

## Project Structure

```text
Protfolio_Sakshith/
├── server.js                  # Zero-dependency Node.js static server (port 8788)
├── site/                      # Production-ready static site & compiled widget bundles
│   ├── index.html             # Main page shell mounting all scenes and widgets
│   ├── favicon.svg
│   ├── fonts/                 # Self-hosted WOFF2 fonts & fonts.css
│   ├── vendor/                # Local vendor modules (three.module.js)
│   └── assets/
│       ├── css/style.css      # Core layout, theme, and section styles
│       ├── js/main.js         # Scroll progress, nav, reveal animations, counters,
│       │                      # Konami easter egg, and Ctrl/Cmd+K command palette
│       ├── about/             # Polaroid & profile images
│       ├── certs/             # Certificate PNGs (Cisco, Python, MySQL, Power BI, etc.)
│       └── <widget>/          # Compiled JS/CSS output from each *-widget/ directory
│
├── preloader-widget/          # Signature preloader (React + Framer Motion)
├── stickynote-widget/         # Seam sticky notes for Education & Highlights (Vanilla JS/CSS)
├── experience-widget/         # Scroll-linked experience timeline (React + Framer Motion)
├── projects-widget/           # Interactive projects showcase (React + Framer Motion)
├── leetcode-widget/           # Live LeetCode stats section (React + Framer Motion)
├── scratchcard-widget/        # Interactive canvas scratch-off card (React)
├── certifications-widget/     # Certifications showcase (React + Framer Motion)
├── space-widget/              # "Beyond" / Instagram Reels section (React + Framer Motion)
├── chess-widget/              # Interactive chess puzzle (React + chess.js + react-chessboard)
├── contact-widget/            # Contact section (React + Framer Motion)
├── footer-widget/             # Footer section (React + Framer Motion)
│
├── reference/                 # Reference capture assets
├── _capture/                  # Capture, font-mapping, and verification scripts
└── REVERSE.md                 # Architecture & capture notes
```

---

## Sections & Interactive Features

| Section | Anchor | Source | Highlights |
|---|---|---|---|
| **Preloader** | `#preloader-gate` | `preloader-widget/` | Animated signature preloader gate |
| **Hero** | `#home` | `site/index.html` | Intro, CTA buttons, social links, portrait |
| **About** | `#about` | `site/index.html` | Polaroid collage, bio, animated stat counters |
| **Sticky Notes** | `#stickynote-*` | `stickynote-widget/` | Education & highlight sticky notes between sections |
| **Experience** | `#experience` | `experience-widget/` | Scroll-linked timeline |
| **Projects** | `#projects` | `projects-widget/` | Interactive project cards & tabs |
| **LeetCode** | `#leetcode` | `leetcode-widget/` | Live LeetCode stats |
| **Skills** | `#skills` | `site/index.html` + `scratchcard-widget/` | 8 skill categories + interactive scratch-off card |
| **Certifications** | `#certifications` | `certifications-widget/` | Certificate gallery (`site/assets/certs/`) |
| **Beyond / Space** | `#space` | `space-widget/` | Reels / beyond-coding showcase |
| **Off the Clock** | `#offtheclock` | `chess-widget/` | Playable chess puzzle (`chess.js` + `react-chessboard`) |
| **Contact** | `#contact` | `contact-widget/` | Contact form & links |
| **Footer** | — | `footer-widget/` | Site footer |

### Built-in UX Extras (`site/assets/js/main.js`)
- **Scroll progress bar** and sticky scrolled navigation state
- **Reveal-on-scroll** animations (`IntersectionObserver`) and **eased stat counters**
- **Command Palette** (`Ctrl + K` / `Cmd + K`) for quick section & link navigation
- **Konami Code Easter Egg** (`↑ ↑ ↓ ↓ ← → ← → B A`)

---

## Tech Stack

- **Core Shell:** HTML5, CSS3, Vanilla JavaScript (ES Modules), Node.js (`http`, `fs`, `path`)
- **Widget Framework:** React `19.2.6`, React DOM `19.2.6`
- **Build Tooling:** Vite `6.3.5`, `@vitejs/plugin-react` `4.5.2`
- **Styling:** Tailwind CSS `4.3.0` (`@tailwindcss/vite`)
- **Animations & Interactivity:** Framer Motion `12.x`, `chess.js` `1.4.0`, `react-chessboard` `5.10.0`

---

## Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)

### 1. Run the Full Portfolio Site
Because `site/` already contains the compiled widget bundles and `server.js` uses only built-in Node.js modules, you can run the site immediately from the project root without installing any root packages:

```powershell
node server.js
```

Open **http://127.0.0.1:8788** in your browser.

> **VS Code Tip:** Open the `Protfolio_Sakshith` folder in VS Code, press `` Ctrl + ` `` to open the integrated terminal, run `node server.js`, and **Ctrl + Click** `http://127.0.0.1:8788`. Press `Ctrl + C` to stop the server.

---

### 2. Edit or Rebuild an Individual Widget
Each `*-widget/` directory is an independent Vite project that outputs directly to `site/assets/<widget>/`.

For example, to work on `chess-widget`:

```powershell
cd chess-widget
npm install
npm run dev      # Start Vite dev server for isolated widget development
npm run build    # Rebuild bundle into ../site/assets/chess-puzzle/
```

Repeat the same `npm install` + `npm run build` workflow in any `*-widget/` folder after editing its source files, then refresh `http://127.0.0.1:8788` to see the updated widget inside the full portfolio.
