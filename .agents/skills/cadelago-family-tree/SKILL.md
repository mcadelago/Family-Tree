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
- **`scripts/run_ui_tests.py`** — Automated Playwright Chromium QA suite testing Desktop (`1440×900`) & Mobile (`390×844`) layout, SVG `getBBox()` text fitting (`--strict-svg`), search, dossier drawer, BFS lineage traces, Chronicle tour, `localStorage` Margin Notes, and PNG screenshot capture.

---

## Workflow 1: Browser UI & Visual QA Testing

Headless Chromium & Playwright can run cleanly inside Docker without installing Node/Chromium onto the Synology DSM OS.

1. **One-time Docker image setup** (if `cadelago-playwright:v1.66.0` is not present locally):
   ```bash
   docker build -t cadelago-playwright:v1.66.0 - <<'EOF'
   FROM mcr.microsoft.com/playwright/python:v1.66.0-noble
   RUN pip install --no-cache-dir --break-system-packages playwright==1.66.0 \
    && chmod -R a+rX /ms-playwright
   EOF
   ```
2. **Run automated Playwright UI & SVG typography QA** against your local checkout (with optional screenshot export):
   ```bash
   docker run --rm --shm-size=512m --user "$(id -u):$(id -g)" -e HOME=/tmp \
     -v "$(pwd -P):/repo:ro" \
     -v "/tmp/ui_shots:/shots" \
     cadelago-playwright:v1.66.0 \
     python3 /repo/.agents/skills/cadelago-family-tree/scripts/run_ui_tests.py --root /repo --out-dir /shots --strict-svg
   ```
   Or test the live GitHub Pages deployment directly:
   ```bash
   docker run --rm --shm-size=512m --user "$(id -u):$(id -g)" -e HOME=/tmp \
     -v "$(pwd -P):/repo:ro" cadelago-playwright:v1.66.0 \
     python3 /repo/.agents/skills/cadelago-family-tree/scripts/run_ui_tests.py --url https://mcadelago.github.io/Family-Tree/ --strict-svg
   ```
3. Visually inspect captured PNGs and cross-check every item in `references/ui-test-checklist.md` (initial framing, `Fit All`, Tier I–VI plaques, Migration Atlas, `#ink-wobble`, `Direct Line`, desktop + mobile responsive layout). Fix any visual or CSS defects directly in `css/parchment.css`, `js/parchment-renderer.js`, `js/viewport.js`, or `js/app.js`.

---

## Workflow 2: Browser-Assisted Genealogy Research

Several high-value primary archives blocked automated HTTP clients (Cloudflare/403/JS walls) and are ready for direct inspection in your browser. Read `references/research-context.md` before researching. Highest-priority leads:

1. **`Sadie "Paddy" Wilks` & UK Wilks Ancestry (#1 Frontier — Now Anchored in Leeds, Yorkshire!):** Official UK GRO Civil Registration (`FreeBMD`) proved **`WILKS, Sadie` married `PHILLIPS, Robert J` in Q3 (Sep) 1944, Leeds, West Riding of Yorkshire, England (`Vol. 9b, Page 442`)** — independently confirmed by references to `Paddy Wilks`, `Leeds`, and `England` in Robert J. Phillips's June 28, 2011 *Napa Valley Register* obituary. Next step: order the £8 digital PDF of **GRO Marriage Certificate Sep 1944 · Leeds · Vol. 9b · Page 442** at `gro.gov.uk` to obtain Sadie's exact age, her father's full name & occupation, witnesses (possibly brother `Robert Wilks`), and her Leeds address — then trace UK `1921`/`1911`/`1901` Censuses, `ScotlandsPeople`, and `GRONI` (Northern Ireland), plus verify the exact link to UK cousin `Stewart Wilks`.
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
