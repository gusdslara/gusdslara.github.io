
### Ultra-Fast, SEO and GEO optimized, Premium Portfolio Landing Page built with SvelteKit, SvelteMotion, GSAP & Three.js

[![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)](https://kit.svelte.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.dot-js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)


---

- **Core**: [SvelteKit](https://kit.svelte.dev/) for server-side rendering and lightning-fast client-side navigation.
- **Language**: [TypeScript](https://www.typescriptlang.org/) for robust, type-safe development.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first responsive design, complemented by **SCSS** for complex custom animations and styles.
- **Animations**: 
    - **[GSAP](https://greensock.com/gsap/)**: Powering complex scroll-triggered animations and high-performance sequencing.
    - **[SvelteMotion](https://github.com/immannino/svelte-motion)**: Orchestrating seamless component-level transitions and interactive UI feedback (Framer Motion equivalent for Svelte).
- **3D Graphics**: [Three.js](https://threejs.org/) for integrating interactive 3D models.
- **Build System**: [Vite](https://vitejs.dev/) for a near-instant development experience and optimized production bundles.

---

## ✨ Key Features

- 📱 **Fully Responsive**: Optimized for every screen size, from mobile devices to ultra-wide monitors.
- 🎨 **Premium UI/UX**: Minimalist and rounded components with smooth animations.
- 🚀 **Performance Optimized**: Lazy-loaded components, optimized asset delivery, and minimal bundle size.
- 📦 **Modular Architecture**: Highly organized component structure for scalability and maintainability.
- 🌍 **Internationalization (i18n)**: one prerendered URL per language: `/` (EN, x-default), `/pt/` (PT-BR), `/es/` (ES), each with its own `lang`, title, description, canonical, `hreflang` and JSON-LD. An inline `<head>` script sends visitors whose saved choice or browser language is PT/ES from `/` to their page before the first paint (no EN→PT flash). The switcher stores the choice in `localStorage` (`user_language`).
- 🏗️ **SSG (Static Site Generation)**: Pre-rendered pages for maximum speed and SEO.
- 🏗️ **Self-hosted**: Served from my own VPS (Caddy with automatic HTTPS) at [gustavolara.pro](https://gustavolara.pro).
- 🤖 **AI & SEO Optimized**: Advanced Open Graph, Twitter Cards, GEO tags for regional targeting (Brazil), and rich JSON-LD schema for accurate indexing by Google's AI Overviews and ChatGPT Web Search.

---

## 📂 Project Structure

```bash
/src
├── lib
│   ├── components   # Atomic and complex UI components
│   │   ├── common   # Reusable elements (buttons, modals, etc.)
│   │   ├── home     # Section-specific components for the landing page
│   │   └── layout   # Core layout parts like Navbar and Footer
│   ├── config       # Global settings and constants
│   ├── data         # Static content (projects, experience, education)
│   ├── services     # External API integrations or complex logic
│   └── utils        # Helper functions and shared utilities
├── routes           # SvelteKit page routes
├── styles           # Global SCSS and Tailwind directives
└── app.html         # Main HTML entry point
```

---

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gusdslara/gusdslara.github.io.git
   ```
2. Install dependencies:
   ```bash
   bun install
   ```

### Development

Run the development server with HMR:
```bash
bun run dev
```

### Build

Compile the project for production:
```bash
bun run build
```
The static site is generated in the `/docs` directory, which is what goes to the VPS.

### Images

Run `./scripts/optimize-images.sh` after adding PNG/JPG files to `static/assets`: it creates a `.webp` next to each one (max 1920px wide, via `cwebp`) and rewrites the references in `src/` when the WebP is smaller. Originals are kept. Requires `webp` and `imagemagick` (`ffmpeg` is installed too, for video).

### Responsive thumbnails

Below-the-fold thumbnails use `rimg()` (`src/lib/utils/img.ts`), which swaps in a variant sized to where the image is shown (`srcset` with `1x`/`2x`). Variants are made from measured display sizes, so the layout does not change:

```bash
devctl up .                                                   # serve the build
B=http://127.0.0.1:4173 OUT=$PWD/scripts/image-display-sizes.json bun scripts/measure-image-sizes.mjs   # needs playwright
python3 scripts/responsive-images.py                          # writes *.wNNN.webp + src/lib/data/imageVariants.json
```

### Sections load on demand (islands)

The sections below the hero (`About`, `Education`, `Showcases`, `Platforms`, `Contact`) are rendered in full in the prerendered HTML, so search engines and AI crawlers read everything without JS. In the browser, `Island.svelte` keeps that HTML and only downloads and hydrates a section when it nears the viewport, when the URL points to it (`#section`, `?project=`), or when it receives focus. The JSON-LD is injected by `hooks.server.ts`, outside the Svelte tree.

Run `python3 scripts/check-html-nesting.py docs` after the build. HTML the parser rearranges (a `<button>` inside a `<button>`, a block inside `<p>`) breaks hydration and makes Svelte re-render the whole page.

### Serving locally with devctl

`devctl` (in `~/dev/tools/devctl`) manages the local servers of all projects (dev, static/SSG, SSR), so no test server is left orphaned:

```bash
devctl up .        # build (SSG) and serve in the background
devctl             # list running servers: name, mode, URL, PID, origin
devctl stop .      # stop this project's server
devctl prune       # stop orphaned servers (asks first; -y skips the prompt)
devctl logs -f     # follow a devctl server's log
```

Note: the `tropicaliacraft-launcher.apk` file is gitignored (larger than GitHub's limit) and only exists on the VPS, so `devctl up` fails during prerendering on a machine without it.

---

## 🛠️ Deployment (VPS)

The site is **not** served by GitHub Pages, despite the repository name. [gustavolara.pro](https://gustavolara.pro) and `www.gustavolara.pro` point to my VPS, where Caddy serves `/var/www/gustavolara.pro` with automatic HTTPS. Content-hashed chunks in `/_app/immutable/` are cached forever; everything else revalidates on each load.

Publishing is manual, with the `deployer` CLI (`~/dev/tools/vps-deployer`):

```bash
bun run build                                        # writes /docs
git add -A && git commit && git push                 # docs/ is versioned with the source
deployer upload docs/ /var/www/gustavolara.pro/      # incremental rsync, no --delete
```

The build is precompressed (`.br`/`.gz` next to each file, gitignored) and Caddy serves them with `precompressed`. The `gustavolara.pro` block on the VPS (`/opt/caddy/Caddyfile`) has no SPA fallback: unknown URLs get `404.html` with status 404, `www` redirects to the apex, `/assets/*` is cached for 7 days and it sends HSTS/nosniff/Referrer-Policy/Permissions-Policy. Keep it that way: a `try_files … /index.html` fallback would serve the English home for `/pt/` and `/es/`.

Do **not** use `deployer deploy static` or `--delete` here: the VPS keeps files that are not in `/docs` (old APKs in `assets/downloads`, `musicas/`, `wasm/`, `exported-models/`, `tropicaliacraft-launcher.apk`) and a mirrored delete would remove them.

To check that the new build is live, compare the entry hash:

```bash
ls docs/_app/immutable/entry/
curl -s https://gustavolara.pro/ | grep -o '_app/immutable/entry/start[^"]*'
```

If `deployer` reports that the SSH key is not loaded, run `deployer unlock` (it opens a KDE window for the key's passphrase).

---

## 🤖 SEO & AI Indexation Optimization

This portfolio is heavily optimized for modern search engines and AI parsers. The following optimizations have been deployed:

- **Advanced Metadata**: Includes comprehensive **Open Graph (OG)** and **Twitter Card** tags ensuring rich, visual previews when shared on social media and communication platforms.
- **GEO Targeted Tags**: Configured with `geo.region`, `geo.placename`, `geo.position`, and `ICBM` metatags focused on Brazil, explicitly boosting local/regional search ranking.
- **Rich JSON-LD Schema (AI Indexation)**: Injects an `application/ld+json` schema defining a `Person` and a `WebSite` within the `<svelte:head>`. This semantic structure explicitly provides context to AI crawlers (e.g., Google's AI Overview, ChatGPT Search) regarding the author, expertise (Software Architecture, Microservices, SvelteKit, etc.), external profiles (GitHub/LinkedIn), and general portfolio details.

---
