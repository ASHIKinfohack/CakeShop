# Maison Crème Coimbatore

Local **HTML, CSS, and React (Vite)** export of the Framer project **Fortuitous Suggestions** (`Maison Crème Coimbatore | Bespoke Celebration Cakes`).

## Prerequisites

- **For React (Vite) version (recommended):**
  - **Node.js** `>= 18.x` (tested with Node `24.11.1`)
  - **npm** `>= 9.x` (bundled with Node.js)
  - A modern web browser (Chrome, Edge, Firefox, or Safari)
  - Optional: internet connection to load Google Fonts (`Cormorant Garamond` and `Inter`)
- **For static HTML/CSS version:**
  - Only a modern web browser (no Node.js required)

## Option 1: Run the React + Vite App

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Option 2: Open the Static HTML + CSS Version

Open `static/index.html` directly in your browser (uses `src/styles/main.css` and `public/images/*`).

## Project Structure

```text
maison-creme/
├── index.html                  # Vite HTML entry
├── package.json                # React 18 + Vite 5 dependencies & scripts
├── vite.config.js              # Vite configuration
├── public/
│   └── images/                 # Exported Framer cake photography (7 PNGs)
├── src/
│   ├── main.jsx                # React root mount
│   ├── App.jsx                 # Main page assembly
│   ├── data/
│   │   └── content.js          # Site copy, WhatsApp URL, CMS items, steps & reviews
│   ├── styles/
│   │   └── main.css            # Design tokens, typography presets & responsive breakpoints
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── SignatureCreations.jsx
│       ├── CustomOrders.jsx
│       ├── Reviews.jsx
│       ├── Footer.jsx
│       ├── FloatingWhatsApp.jsx
│       └── Icons.jsx
└── static/
    └── index.html              # Zero-build standalone HTML version
```

## Responsive Breakpoints

Matches the original Framer project:
- **Desktop:** `>= 1200px` (3-column cake & review grids, side-by-side hero)
- **Tablet:** `810px – 1199px` (2-column cake grid, stacked hero/nav/steps/reviews)
- **Phone:** `<= 809px` (1-column grids, compact typography & padding)
