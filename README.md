# Mundoimex Corporate Web Demo

Modern, responsive corporate web application built with React and Vite for **Mundoimex Global Lojistik ve Dış Ticaret A.Ş.** and **Mundoimex Gümrük Müşavirliği A.Ş.**

- **Repository:** https://github.com/yigit-cevik/Munodimex_demo
- **Live Demo (GitHub Pages):** https://yigit-cevik.github.io/Munodimex_demo/

---

## Overview

Designed around Mundoimex's *"Tam Zamanında"* ("Just in Time") principle, this application streamlines access to core logistics, warehousing, and customs brokerage services while presenting the group's history, quality policy, and official corporate identity on a dedicated About page.

### Key Highlights

- **Official Vector Brand System:** Exact Bézier SVG reconstructions from the corporate identity manual—including the equinox-tilted globe emblem (`Emblem`), primary and division wordmarks (`MUNDOiMEX` & `MUNDOWRCX`), and `Open Sans Platin` subtitled legal lockups (`Wordmark`).
- **Adaptive Surface Rules:** Automatic positive/negative color adaptation across dark, light, turquoise, and accent surfaces.
- **Official Brand Palette:**
  - **Turquoise (`--turkuaz`):** `#4ACCD4` *(PANTONE 319 C — Group shared color)*
  - **Orange (`--lojistik`):** `#F56600` *(PANTONE 165 C — Mundoimex Global Lojistik ve Dış Ticaret A.Ş.)*
  - **Red (`--gumruk`):** `#CE142B` *(Mundoimex Gümrük Müşavirliği A.Ş.)*
  - **Green (`--geri-donusum`):** `#4F8B0D` *(Mundowrcx Geri Dönüşüm Sanayi ve Ticaret A.Ş.)*

---

## Pages & Sections

| Route | Description |
| --- | --- |
| `/` | **Home:** Hero with animated orbital emblem & quick-action bar, **Gümrük Çözümleri** (İthalat, İhracat, Askıya Alma, Danışmanlık interactive tabs & hover slider), **Lojistik Çözümleri** (Kara, Hava, Deniz custom vector showcase cards), **Depolama** (bonded & non-bonded warehouse capabilities), and **E-Gümrük · Kariyer · Teklif** interactive cards |
| `/#/hakkimizda` | **About (`Hakkımızda`):** Key figures, scroll-driven interactive **Timeline** of Mundoimex's 25+ year industry background, **Quality Policy**, **Logo Story**, Pantone color swatches, and the **Group Companies** showcase |

### Modals & Forms

Accessible modal dialogs (`Esc`, backdrop click, focus restoration) handle:
- **Teklif Formu** (Quote Request)
- **Kariyer Başvurusu** (Career Application)
- **E-Gümrük Uygulamaları** (ICS, EORI, AEO, REX, Single Window, SEA)
- **İletişim** (Address, phone/fax/email details, and embedded Google Maps)

Forms operate serverless by composing pre-filled `mailto:info@mundoimex.com` messages in the visitor's email client.

---

## Tech Stack

- **Framework:** [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- **Animations:** [Motion](https://motion.dev/) (`motion/react`)
- **Typography:** [Archivo Variable](https://fontsource.org/fonts/archivo) (`@fontsource-variable/archivo`)
- **Styling:** Custom CSS with design tokens (`src/styles/tokens.css`, `src/styles/base.css`, `src/styles/site.css`)
- **Deployment:** `gh-pages` static deployment (`base: './'` for portable subpath hosting)

---

## Project Structure

```text
├── public/                 # SVG & PNG favicons and static assets
├── src/
│   ├── assets/             # High-resolution emblem WebP asset
│   ├── components/         # Logo, logoPaths, Header, Footer, Orbit, Timeline, HoverSlider, Vehicles, Modal
│   ├── data/
│   │   └── content.js      # Centralized site copy, company metadata, and group structure
│   ├── pages/              # Site (Home) and AboutPage (#/hakkimizda)
│   ├── sections/           # Hero, Customs, Logistics, Storage, Services
│   ├── styles/             # tokens.css, base.css, site.css
│   ├── App.jsx             # Hash-based route switcher & modal configuration
│   └── main.jsx            # Application entry point
├── DESIGN.md               # UI/UX and brand design notes
├── index.html              # Root HTML document
└── vite.config.js          # Vite configuration
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and `npm`

### Installation & Local Development

```bash
npm install
npm run dev
```

### Production Build & Local Preview

```bash
npm run build
npm run preview
```

### Deploy to GitHub Pages

Builds the production bundle into `dist/` and publishes it to the `gh-pages` branch:

```bash
npm run deploy
```

---

## License & Attribution

All trademarks, company names, logos, and corporate content belong to **Mundoimex Global Lojistik ve Dış Ticaret A.Ş.**, **Mundoimex Gümrük Müşavirliği A.Ş.**, and **Mundowrcx Geri Dönüşüm Sanayi ve Ticaret A.Ş.**
