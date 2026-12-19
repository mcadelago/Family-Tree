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

Authenticated **FamilySearch**, **FreeBMD**, and **Lake County CAGenWeb** research (Dec 2026) resolved almost the entire original backlog — unlocking 6 verified UK generations on Sadie "Paddy" Wilks's line back to `1758`, 4 Tuscan generations on Argene "Jennie" Deri's line back to `1767`, 3 Calabrian generations on Ferdinando Marota's line back to `1765`, 2 Prussian generations on Mathilde Mueller's line, parents for Luther Rose Phillips (`James Phillips III × Eliza Douglass`), Bedonia parents for Giuseppe Granelli & Clementina Bonardi, Clara L. Cadelago's WWII WAC service, and Margery Vesta Phillips's exact birth (`2 May 1948, Vallejo`) and 4 siblings. See `references/research-context.md` for full citations and remaining narrow leads:

1. **Bartolomeo ("Alberto") Cadelago's Father (`Sesta Godano, 16 Jan 1891`):** Casarza Ligure and Borzonasca 1891 open FamilySearch films were inspected and ruled out; post-1865 Sesta Godano civil acts are not microfilmed on FamilySearch (`antenati.cultura.gov.it` archive backend was offline during inspection). Next step: request the 16 Jan 1891 birth act from the *Comune di Sesta Godano* (La Spezia) or retry Antenati when online.
2. **Bedonia, Parma Civil Births (`1896` & `1904`):** FamilySearch Catalog `koha:525769` (*Nati 1880–1908*, Film `1961517`, DGS `007843166`) is restricted to FamilySearch Centers / Affiliate Libraries. View on-site (or via Antenati when online) to trace one generation above *Giovanni Granelli × Margherita Mazza* and *Angelo Bonardi × Francesca Ponzini*.
3. **UK Cousin `Stewart Wilks` & Brother `Robert Wilks`:** FreeBMD disambiguated `James W. Wilks × Alice Spaven` (not a son of Alfred Wilks). Check complete post-1922 GRO UK birth/marriage indexes (or optional £8 GRO PDF `Sep 1944 Leeds 9b 442` for Sadie's 1944 street address & wedding witnesses) to link UK cousin *Stewart Wilks* precisely.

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
