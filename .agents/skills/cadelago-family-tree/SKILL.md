---
name: cadelago-family-tree
description: Guide for UI/browser visual testing, expanding verified paternal and maternal genealogical research, validating SVG layout geometry, and deploying The Cadelago & Phillips Family Parchment to GitHub Pages. Use when testing the live or local app with a headless/interactive browser, researching unresolved ancestors such as Sadie Paddy Wilks or Luther Rose Phillips, or editing js/data.js and rendering code.
---

# Cadelago & Phillips Family Parchment Skill

This skill transfers full research context, browser UI verification procedures, static geometry checks, and GitHub Pages deployment steps to a browser-equipped agent taking over the **Family-Tree** repository.

## Core Reference Files

- **`references/ui-test-checklist.md`** — End-to-end browser QA checklist (desktop `1440×900` & mobile `390×844` visual checks, console/network errors, SVG text fitting, pan/zoom/minimap, semantic zoom LOD, dossier drawer, lineage tracing, search, chronicle tour, `localStorage` Margin Notes export).
- **`references/research-context.md`** — Complete verified paternal & maternal genealogy compendium, verbatim 1920–1963 city directory transcriptions, WikiTree/Find a Grave/DAR IDs, false-match warnings, and prioritized browser-research leads.
- **`scripts/verify_tree.py`** — Automated integrity validator (asset checks, JS/CSS delimiter balance, 0 dangling/duplicate IDs, 2D bounding-box overlap detection across all 78 cards + 5 cartouches, edge crossing check, and public privacy guard).

---

## Workflow 1: Browser UI & Visual QA Testing

The previous CLI environment had no Chromium/Playwright browser; **browser visual and interactive verification is your top priority.**

1. Start a local static server from the repository root (stop it cleanly when done):
   ```bash
   python3 -m http.server 8765
   ```
   Test both `http://localhost:8765/` and the live deployment at `https://mcadelago.github.io/Family-Tree/`.
2. Execute every check in `references/ui-test-checklist.md`, especially:
   - Zero console errors, zero uncaught page errors, zero 404/failed requests, and Google Fonts loaded cleanly.
   - Visual screenshot inspection across desktop (`1440×900`) and mobile (`390×844`): confirm initial framing (`Michael`, siblings, `Harry Cadelago Jr.`, `Margery V. Phillips`, both grandparent pairs), `Fit All` (`0`), Tier I–VI maternal plaques, Migration Atlas, and Heraldic Registry render cleanly without cropped text or overlapping chrome.
   - Semantic zoom transitions (`zoom-far` -> `zoom-mid` -> `zoom-near`), `#ink-wobble` toggle, `Direct Line` filter, search (`/`), illuminated dossier drawer, BFS `"Trace Lineage to Michael"` on both paternal (`house-cadelago`) and maternal (`david-kirby` / `dr-philip-atkinson`) nodes, and the 16-chapter Chronicle tour.
3. Fix any visual, CSS, wrapping, or interaction defects directly in `css/parchment.css`, `js/parchment-renderer.js`, `js/viewport.js`, or `js/app.js`.

---

## Workflow 2: Browser-Assisted Genealogy Research

Several high-value primary archives blocked automated HTTP clients (Cloudflare/403/JS walls) and are ready for direct inspection in your browser. Read `references/research-context.md` before researching. Highest-priority leads:

1. **`Sadie Paddy Wilks` (Maternal Grandmother — #1 Frontier):** Log into `familysearch.org`, open the linked profile for `Robert James Phillips` (1920–c. 2011) and `Sadie Paddy Wilks`, and inspect her attached parents, birth/death dates, California Death/Marriage Indices, 1920–1950 U.S. Censuses (Lake / Mendocino / Sonoma / Napa, including Indian Population Schedules for "Paddy" in Upper Lake), and Lake County Library Mauldin Notes.
2. **`Luther Rose Phillips` (`Phillips-63188`, 1833–1894) & `Walter Leonidas Phillips` (b. c. 1877–78):** Inspect Find a Grave memorial `#110888515`, CAGenWeb `ulcem1.htm`–`ulcem3.htm`, and 1850–1930 California censuses on FamilySearch to determine Luther's birth state, parents (relation to James & Jane Shelton / Eliza Douglass Phillips), and Walter's post-1920 vital dates.
3. **`Margery V. Phillips` Siblings:** Check public Lake/Napa indices & Napa High School '66–'68 archives to verify any siblings of Margery (maternal aunts/uncles of Michael), keeping living addresses strictly omitted.
4. **Paternal Italian Brick Walls:** Interactive access on `antenati.cultura.gov.it` (Genova, Levanto, Bedonia civil acts), `gw.geneanet.org/vchiesa` (check whether Giuseppe Granelli & Albina Bonardi share identical dates by clerical echo), `cdnc.ucr.edu` (*California Digital Newspaper Collection*), and `californiabirthindex.org`.

---

## Workflow 3: Updating Data, Validating & Deploying

1. When editing `js/data.js`, preserve the `window.CadelagoTree` script pattern (no ES modules). Place new nodes in an open slot within their generation tier (`140px` vertical clearance, `16px+` horizontal clearance, no crossed parent-child vines).
2. Run the automated verification script (must exit `0` with 0 overlaps, 0 crossings, and 0 privacy hits):
   ```bash
   python3 .agents/skills/cadelago-family-tree/scripts/verify_tree.py
   ```
3. Commit to `main` and push to GitHub (Pages auto-deploys via `.nojekyll` from `main / (root)`):
   ```bash
   git checkout -B main && git add -A && git commit -m "<clear summary>" && git push origin main
   ```
4. Confirm deployment status at `https://api.github.com/repos/mcadelago/Family-Tree/actions/runs?per_page=3` and verify `https://mcadelago.github.io/Family-Tree/` returns HTTP 200 with updated assets.
