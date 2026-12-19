# Agent Instructions — Cadelago & Phillips Family Tree

Welcome! This repository hosts **The Cadelago & Phillips Family Parchment**, an interactive Google-Maps-style genealogical chart for **Michael John Cadelago** (son of **Harry Cadelago Jr.** and **Margery V. Phillips**).

- **Live Site (GitHub Pages):** https://mcadelago.github.io/Family-Tree/
- **Repository:** https://github.com/mcadelago/Family-Tree
- **Workspace Skill:** Read [`.agents/skills/cadelago-family-tree/SKILL.md`](.agents/skills/cadelago-family-tree/SKILL.md) before running browser tests, editing genealogical data, or extending research.

## Quick Orientation

1. **Architecture & Zero-Build Rule:**
   - Pure vanilla HTML/CSS/SVG/JS (`index.html`, `css/parchment.css`, `js/data.js`, `js/atlas-paths.js`, `js/parchment-renderer.js`, `js/viewport.js`, `js/app.js`, and local images in `assets/photos/`).
   - Uses classic `<script defer>` tags attached to `window.CadelagoTree` (never ES modules or `fetch()` for local JSON) so `index.html` works identically over `file://`, local HTTP (`python3 -m http.server 8765`), and GitHub Pages.
2. **Canvas Geometry (`12200 × 6180`):**
   - **197 nodes** (**118 direct-line**), **75 unions**, **121 edges**, **14 historical tiers**, **22 Chronicle chapters**, **6 portrait cameos**, **7 archival document/monument plates**, and a **Natural Earth 1:50m copperplate *Carta Geografica*** (spanning **Wales & Leeds**, **Pisa**, **Sesta Godano**, **Bedonia**, and **Maierà, Calabria**).
   - **Paternal Wing (Left/Center):** Cadelago (`1747`/`1798` Genoa *Catasto*, Sesta Godano `1891` mother *Antonia Righotto*, `1909` *S.S. La Bretagne*), Deri & Moni (4 primary Tuscan generations in Bagni San Giuliano, Pisa back to `1767`), Granelli & Bonardi (Bedonia, Parma -> `1920/1921` -> `1925` NYC marriage -> Potrero Hill SF), and Marota / Trifilio / Laino / Pignataro / De Felice (3 Calabrian generations in Maierà & Verbicaro back to `1765`), plus WWII WAC veteran *Clara Lola (Cadelago) Ridella Colgan* (`1918–2005`), *Harry Albert Cadelago Sr.* (`1925–1992`), *Ernest Cadelago* (`1921–2015`), and *Helen Margaret Granelli* (`1926–2017`).
   - **Maternal Wing (Right/Top → Center):** Phillips (*James Phillips III* & *Eliza Douglass*, m. `1821` Hamilton Co., OH -> *Luther Rose Phillips* -> *Walter Leonidas Phillips* `1871–1923` -> WWII aviator *Robert James Phillips* `1920–2011`), Ewing (*Nathan Ewing* -> *Jonathan Nathan Ewing* -> *Mary Delilah Ewing*), Mueller & Ackermann (3 Prussian generations via `1880` Milwaukee census back to `c. 1805`), Atkinson / Leech / Orme / Campbell / Leach (Sligo/Mayo `1811`/`1824` Killala bonds, *Dr. Philip Atkinson, Ph.D.*, *Edwin Victor Atkinson* `1858–1910`), Colonial VA & Revolutionary Patriots (`DAR #A065495`, `#A212262`, `1626` Normandy Huguenots), and **6 newly verified UK generations on Sadie "Paddy" Wilks's line** (`1922` Llanwrtyd Wells, Wales -> `1944` Farnley, Leeds -> `1946` *SS Santa Paula* war bride -> `1982` Napa; parents *Arthur George Wilks* `1893–1950` & *Margery Roberts* `1895–14 Mar 1948`; back to *Arthur Lusty* `1758–1831` in Gloucestershire, *Thomas Wilks* & *Esther James* in Herefordshire, *William Pritchard* & *Sarah Ann Hall* in Monmouthshire, and *George Roberts* & *Sarah Jane Dawson* in Yorkshire) -> *Margery Vesta "Margie" Phillips* (`2 May 1948, Vallejo – 30 Aug 2012, Napa`, Napa HS `'66`) & her four siblings.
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
