# Enterprise RAG — Interactive HTML Deck

Premium **light-first** presentation with **three themes** — **light**, **dark**, and **sunset** (warm dusk). Glass UI, animated flows, cost charts, security explorer, and fullscreen presenter mode.

## Stack

React 19, Vite 8, Tailwind CSS v4, Framer Motion, GSAP, Recharts, Lucide.

## Commands

```bash
cd enterprise-rag-deck
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build
npm run preview
```

## Presenter controls

- **Arrow keys** / **Space**: next slide  
- **Left** / **PageUp**: previous slide  
- **Home** / **End**: first / last slide  
- **Sun / Moon / sunset icon** (toolbar): cycle **light → dark → sunset**  
- **F**: fullscreen (or use the toolbar button)  
- **Escape**: close architecture explorer overlay  

## PowerPoint

The generated `.pptx` lives in the parent repo:

`../slides/Enterprise_RAG_ServiceNow_Master_Deck.pptx`

Regenerate:

```bash
../.venv/bin/python ../scripts/generate_master_enterprise_rag_pptx.py
```

Typography: **Inter** is loaded from Google Fonts (Satoshi / General Sans are proprietary; substitute Inter + system UI for parity).
