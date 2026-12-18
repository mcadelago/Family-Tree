# Agent Instructions — Cadelago & Phillips Family Tree

Welcome! This repository hosts **The Cadelago & Phillips Family Parchment**, an interactive Google-Maps-style genealogical chart for **Michael John Cadelago** (son of **Harry Cadelago Jr.** and **Margery V. Phillips**).

- **Live Site (GitHub Pages):** https://mcadelago.github.io/Family-Tree/
- **Repository:** https://github.com/mcadelago/Family-Tree
- **Workspace Skill:** Read [`.agents/skills/cadelago-family-tree/SKILL.md`](.agents/skills/cadelago-family-tree/SKILL.md) before running browser tests, editing genealogical data, or extending research.

## Quick Orientation

1. **Architecture & Zero-Build Rule:**
   - Pure vanilla HTML/CSS/SVG/JS (`index.html`, `css/parchment.css`, `js/data.js`, `js/atlas-paths.js`, `js/parchment-renderer.js`, `js/viewport.js`, `js/app.js`, and local images in `assets/photos/`).
   - Uses classic `<script defer>` tags attached to `window.CadelagoTree` (never ES modules or `fetch()` for local JSON) so `index.html` works identically over `file://`, local HTTP (`python3 -m http.server 8765`), and GitHub Pages.
2. **Canvas Geometry (`8800 × 6180`):**
   - **108 nodes**, **36 unions**, **72 edges**, **14 historical tiers**, **18 Chronicle chapters**, **6 portrait cameos**, **7 archival document/monument plates**, and a **Natural Earth 1:50m copperplate *Carta Geografica*** (including **Leeds, Yorkshire 1944**).
   - **Paternal Wing (Left/Center):** Cadelago, Deri, Granelli, Bonardi, and Marota lineages across Liguria (`1747` / `1798` Genoa Catasto), Bedonia (`1896`), Perkins (`1917`), San Francisco (`1920–2026`), and Napa Valley.
   - **Maternal Wing (Right/Top → Center):** Phillips, Ewing, Atkinson, Wilks (Leeds, Yorkshire `GRO Sep 1944, Vol. 9b p. 442` + UK kin *Robert Wilks* & *Stewart Wilks*), Kirby, Tarrant, Hudson, Leech, Orme, Campbell, Owen, Brooke, Clarke, and Van Doveracke lineages from `1626` Norman Huguenots, Colonial Virginia, and County Sligo/Mayo through Revolutionary War Patriots (`DAR #A065495`, `#A212262`), `Dr. Philip Atkinson, Ph.D.`, Upper Lake homesteaders, Oakland (`1920`), WWII aviator *Robert James Phillips* (`1920–2011`), and *Margery Vesta "Margie" Phillips Cadelago* (`1948–2012`, Napa HS `'66`).
3. **Mandatory Guardrails:**
   - **Privacy:** Never commit living individuals' home street addresses to this public repository (city/state only for living relatives). Historical addresses of deceased ancestors from 1920–1963 city directories and public obituaries are fine.
   - **Genealogical Accuracy:** Never invent dates or merge unconfirmed namesakes. Do not re-add the unproven *Burke's* `James Orme → Staffordshire` link as verified fact, and do not conflate `Luther Rose Phillips` (d. 1894) with `Schuyler Douglas Phillips` (m. 1902).
   - **Static & Browser Validation:** Run the static validator and Playwright Chromium UI QA suite before pushing:
     ```bash
     python3 .agents/skills/cadelago-family-tree/scripts/verify_tree.py
     docker run --rm --shm-size=512m --user "$(id -u):$(id -g)" -e HOME=/tmp \
       -v "$(pwd -P):/repo:ro" cadelago-playwright:v1.66.0 \
       python3 /repo/.agents/skills/cadelago-family-tree/scripts/run_ui_tests.py --root /repo --strict-svg
     ```
