# Browser UI & Visual Testing Checklist

Run tests against both a local HTTP server (`python3 -m http.server 8765`, stopping it cleanly afterward) and the live GitHub Pages deployment (`https://mcadelago.github.io/Family-Tree/`).

## 1. Console, Network & Asset Integrity
- [ ] Open DevTools Console and Network tabs on initial load: **0 JS exceptions, 0 uncaught promise rejections, 0 404/failed requests**.
- [ ] Verify all Google Fonts (`Cinzel Decorative`, `IM Fell English`, `IM Fell English SC`, `Pinyon Script`, `Cormorant Garamond`) load cleanly (`200 OK`).
- [ ] Optionally verify `file://.../index.html` renders the complete SVG without CORS errors (classic `<script defer>` architecture).

## 2. Initial Framing & Visual Polish (Desktop `1440×900` & Mobile `390×844`)
- [ ] **Initial Desktop Load (`1440×900`):** Verify `fitBounds` frames `Michael John Cadelago` (proband pulsing star), siblings `Angela` & `Joe`, BOTH parents (`Harry Cadelago Jr.` & `Margery V. Phillips`), and BOTH grandparent pairs (`Harry A. & Helen` and `Robert James & Sadie Paddy Wilks`) with `zoom-mid` details legible and zero HUD overlap.
- [ ] **Full Parchment Overview (`Fit All` / hotkey `0`):** Verify entire `8000 × 5400` canvas fits comfortably in the viewport without clipping corners or borders. Check `zoom-far` LOD cleanly hides dense sub-details while keeping large plaque titles readable.
- [ ] **Cartouches & Vignette Atlas:** Zoom in to `(1460, 1180)` (Migration Atlas) and `(1460, 2150)` (Archival Registry & *Cà del Lago* shield). Verify zero text overlaps between map pin labels, shield caption (`Morphological Etymology Emblem`), 1798 Genoa Catasto text, and the Patriot Roll (`David Kirby`, `Leonard Douthitt Tarrant`, `Dr. Philip Atkinson`, `Henry Fayson Van Doveracke`).
- [ ] **No Card/Edge Overlaps Across All 12 Tiers:** Spot-check Tier I–VI (Colonial VA & County Sligo/Mayo), Tier VII (`house-*` + Luther/Mary Delilah/Edwin/Mathilde), Tier IX (`alfred-cadelago` dashed `?` lead + Robert/Sadie), Tier X (Christopher..Margery, ensuring `harryjr-rosanne` & `harryjr-margery` rings never overlap labels), and Tier XII (`Ellen` & `Hannah Zullinger`).
- [ ] **Wax Seals & Patriot Gold Stars:** Confirm `David Kirby` (`#A065495`) and `Leonard Douthitt Tarrant` (`#A212262`) display the Gold-Star Crimson Wax Seal, all direct-line ancestors display the Crimson Wax Seal, and `alfred-cadelago` displays the dashed border + `?` badge.
- [ ] **Mobile Responsive (`390×844`):** Verify top HUD wraps cleanly, bottom minimap hides gracefully, Chronicle bar stays usable, touch drag & pinch-zoom work smoothly, and slide-out Dossier Drawer scrolls cleanly without cutting off text.

## 3. Google-Maps Pan, Zoom, Minimap & Controls
- [ ] **Drag + Inertia:** Drag across parchment and release — confirm smooth coasting inertia and edge clamping.
- [ ] **Cursor-Anchored Wheel Zoom & `+` / `-` Buttons:** Wheel over a distant plaque (`Dr. Philip Atkinson` or `house-cadelago`) — verify zoom stays anchored under the cursor and transitions `zoom-far` ↔ `zoom-mid` ↔ `zoom-near` smoothly (`#zoom-readout` updates accurately).
- [ ] **Double-Click Zoom & Shift+Dbl-Click Zoom Out:** Verify smooth eased zoom around pointer.
- [ ] **Keyboard Navigation:** Test `WASD` / Arrow keys, `+`/`-`, `0` (Fit All), `M` (Center on Michael), `/` (Focus Search), and `Esc` (close modals/drawers/traces).
- [ ] **Minimap Sync & Click/Drag Navigation:** Click and drag `#minimap-viewport-rect` in bottom-left minimap; test `Hide`/`Show` toggle.

## 4. Search, Illuminated Dossier, Lineage Tracer & Margin Notes
- [ ] **Fuzzy Search (`/`):** Search `"Wilks"`, `"Margery"`, `"Kirby"`, `"Sligo"`, `"Bedonia"`, `"1939 fire"`, `"Broderick"`, `"Catasto"` — test keyboard arrow navigation (`ArrowDown`/`Enter`) and click selection flying to the card.
- [ ] **Illuminated Dossier Drawer:** Open dossiers for `Margery V. Phillips`, `Sadie Paddy Wilks`, `Dr. Philip Atkinson`, `David Kirby`, `Robert Orme` (verify Staffordshire *Burke's* caveat shows clearly), and `house-cadelago` (verify *Cà del Lago* morphological etymology + `1798` `Franco Cadelago q. Pellegrino` Catasto note).
- [ ] **Relative Chips:** Click a parent/spouse/child chip inside the drawer (`Margery` -> `Robert James Phillips` -> `Vesta A. Atkinson` -> `Dr. Philip Atkinson`) and verify smooth camera flight.
- [ ] **BFS Lineage Tracer (`✦ Trace Lineage to Michael`):**
  - Trace from `john-kerby` (1698 VA) -> verify shortest path through `David Kirby`, `Solomon Kerby`, `Agnes Kirby`, `Louisa Hudson`, `Mary Delilah Ewing`, `Walter Phillips`, `Robert Phillips`, `Margery V. Phillips`, `Michael` illuminates cleanly alongside gold botanical leaves.
  - Trace from `house-cadelago` -> verify paternal path through `Alberto`, `Harry A.`, `Harry Jr.`, `Michael`.
  - Click `Clear Trace` and verify full canvas opacity restores.
- [ ] **`Direct Line` & `Ink Wobble` Toggles:** Toggle `Direct Line` (fades collaterals while keeping both paternal and maternal direct bloodlines crisp); toggle `Ink Wobble` on/off and visually compare crisp vs. hand-sketched SVG strokes.

## 5. Chronicle Guided Tour, Colophon & Local Notes Persistence
- [ ] **16-Chapter Chronicle Tour:** Step through all 16 chapters (`Next ▶`, `◀ Prev`), verify badge `Chronicle X / 16` updates accurately and camera lands squarely on each target plaque; test `▶ Play` / `❚❚ Pause` autoplay and `Hide`/`Show`.
- [ ] **Sources / Colophon Modal (`❦ Sources`):** Confirm BOTH paternal and maternal archival sections render cleanly inside modal; close via `✕` or backdrop click or `Esc`.
- [ ] **Scribe's Margin Notes (`localStorage`):** Save a test note in `sadie-paddy-wilks`'s dossier, reload the page, confirm persistence in `localStorage` (`cadelago_family_scribe_notes_v1`), test JSON download (`Export Local Margin Notes`), then clear test note before capturing clean final screenshots.
