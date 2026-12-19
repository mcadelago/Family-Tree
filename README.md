# The Cadelago & Phillips Family Parchment

An interactive, hand-sketched calligrapher's genealogy chart for **Michael John Cadelago** (son of **Harry Cadelago Jr.** and **Margery Vesta "Margie" Phillips**, 1948–2012), uniting **195 verified individuals and ancestral houses** (**118 direct-line ancestors**, **73 unions**, **121 edges**) across **14 historical tiers** (`1171 – 2026`) on a `12200 × 6180` aged yellowed-parchment SVG canvas with Google-Maps-style pan, zoom, minimap, Natural Earth copperplate *Carta Geografica*, 6 antique sepia portrait cameos, 7 primary archival document plates, 22-chapter guided chronicle tour, and illuminated source dossiers.

**Live GitHub Pages URL:** https://mcadelago.github.io/Family-Tree/

## Lineages Charted
- **Paternal Wing (Italian Heritage → San Francisco & Napa):** Liguria (`1747` Genova parish acts, `1798` Genoa *Catasto* `Franco Cadelago q. Pellegrino`, Sesta Godano `1891` mother *Antonia Righotto*, `1909` *S.S. La Bretagne* arrival of *Alberto/Bartolomeo Cadelago* `1891–1990`), Tuscany (4 primary generations of *Deri*, *Moni*, and *Del Corso* in Bagni San Giuliano, Pisa back to `1767`), Bedonia, Parma (*Giovanni Granelli* & *Margherita Mazza*, *Angelo Bonardi* & *Francesca Ponzini* -> *Giuseppe Granelli* `1896–1972` & *Clementina Albina Bonardi* `1904–1999`), and Calabria (3 generations of *Marota*, *Trifilio*, *Laino*, *Pignataro* & *De Felice* in Maierà and Verbicaro back to `1765`) -> `1917` Perkins, CA -> Potrero Hill (`930 Texas St` & `468 Utah St`) -> WWII Navy recon (*Ernest Cadelago* `1921–2015` & 106-year centenarian *Cecile Marota*) & WWII WAC (*Clara Cadelago Colgan* `1918–2005`) -> Portola (`268 Somerset St`, *Harry A. Cadelago Sr.* `1925–1992` & *Helen Granelli* `1926–2017`) -> Napa Valley.
- **Maternal Wing (Normandy, Colonial Virginia, Sligo/Mayo, Prussia, Wales & England → Upper Lake & Napa):** `1626` French Huguenot cooper *Henry Fayson Van Doveracke* & `1639+` Colonial Virginia (*Kerby*, *Clarke*, *Owen*, *Lansford*, *Tarrant*, *Brooke*), Anglo-Irish families along Killala Bay in Co. Sligo & Mayo (*Leech*, *Orme*, *Atkinson*, *Campbell*, *Leach*), **American Revolutionary War Patriots** *David Kirby* (`DAR #A065495`) & *Leonard Douthitt Tarrant* (`DAR #A212262`), *Dr. Philip Atkinson, Ph.D.* (Knox College `'53`/`'84`), three Prussian generations of *Mueller* & *Ackermann* (`1880` Milwaukee Census -> *Edwin Victor Atkinson* `1858–1910` & *Mathilde Mueller* `1867–1958`), Ohio/Virginia pioneers *James Phillips III* & *Eliza Douglass* (`m. 1821` Hamilton Co., OH) + *Nathan Ewing* -> *Jonathan Nathan Ewing* & *Louisa Jane Hudson* -> *Luther Rose Phillips* & *Mary Delilah Ewing* -> *Walter Leonidas Phillips* (`1871–1923`) & *Vesta A. Atkinson* (`1887–1965`) -> WWII aviator *Robert James Phillips* (`1920–2011`) & Welsh-born British war bride *Sadie "Paddy" Wilks* (`27 Sep 1922 Llanwrtyd Wells, Wales – 8 Mar 1982 Napa`; `m. 26 Aug 1944 Farnley, Leeds`, `SS Santa Paula` `1946`; traced 6 verified UK generations via *Arthur George Wilks* `1893–1950` & *Margery Roberts* `1895–14 Mar 1948` back to *Arthur Lusty* `1758–1831` in Gloucestershire, Herefordshire, Monmouthshire & Yorkshire) -> *Margery Vesta "Margie" Phillips* (`2 May 1948, Vallejo – 30 Aug 2012, Napa`, Napa HS `'66`) & siblings (*Charles Tyson* `1947–2022`, *Rob*, *John*, *Gwenda*).

## Interactive Features
- **Google-Maps-Style Navigation:** Smooth cursor-anchored scroll/pinch zoom, drag pan with inertia, double-click zoom, keyboard navigation (`WASD`/Arrows, `+`/`−`, `0` Fit All, `M` Michael, `/` Search), and a clickable/draggable overview minimap.
- **Hand-Sketched Calligraphic Parchment & Natural Earth Copperplate Atlas:** High-precision Natural Earth 1:50m triple-panel *Carta Geografica* (Ireland/UK/Normandy/Italy, Eastern/Central US + Great Lakes, and California + San Francisco Bay + Clear Lake + Lake Tahoe), *Cà del Lago* morphological etymology shield & 1798 *Catasto* note, Honor Roll, Gold-Star Patriot seals, antique sepia circular portrait cameos, archival `PLATE` seals, botanical branch vines, crimson wax seals, and semantic zoom levels of detail.
- **Illuminated Scribe's Dossier & Archival Plate Lightbox:** Click any plaque to inspect framed antique portraits, handwritten signature facsimiles (*Dr. Philip Atkinson*), clickable full-size primary archival plates (Essex County *Robert Brooke* marble courthouse plaque, *David Kirby* SAR Patriot application & 1811 Kentucky will, *Leonard Tarrant* 1791 SC will, 1906 *William & Mary Quarterly* Kerby chronicle, 1895 *Electricity for Everybody* & 1843 *Lucrezia e Atreo* title pages), primary citations, shortest-path BFS lineage tracing to Michael, and browser-saved Scribe's Margin Notes (with JSON export).
- **22-Chapter Guided Chronicle Tour:** Travel chronologically from the copperplate *Carta Geografica*, 1626 Normandy Huguenots, and 17th-century Virginia founders through Revolutionary Patriots, 1758 Gloucestershire/Wales/Yorkshire, 1765 Calabria & 1767 Pisa, Genoa's 1798 Catasto, Prussia-to-Milwaukee & Upper Lake homesteads, Potrero Hill WWII service, San Francisco's 106-year centenarian *Cecilia Marota Cadelago*, and Napa Valley.

## Workspace Agent Skill & Verification (For Browser QA / Continuing Research)
This repository ships with an Antigravity workspace skill and orientation docs for browser-equipped agents:
- **`AGENTS.md`** — Quick repository orientation & privacy guardrails.
- **`.agents/skills/cadelago-family-tree/SKILL.md`** — Full skill workflow (browser visual QA checklist, prioritized research leads for *Sadie Paddy Wilks* & *Luther Rose Phillips*, and GitHub Pages deploy steps).
- **`.agents/skills/cadelago-family-tree/scripts/verify_tree.py`** — Zero-dependency validator checking JS/CSS syntax, referential integrity, 2D plaque/cartouche overlaps, edge crossings, and public privacy rules.
- **`.agents/skills/cadelago-family-tree/scripts/run_ui_tests.py`** — Automated Playwright Chromium desktop & mobile UI, SVG `getBBox()`, and screenshot QA suite (`cadelago-playwright:v1.66.0` Docker image).

## Local Development & Verification
No build step is required. Open `index.html` directly or run:
```bash
python3 .agents/skills/cadelago-family-tree/scripts/verify_tree.py
python3 -m http.server 8765

# Full Playwright Chromium QA (via Docker):
docker run --rm --shm-size=512m --user "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "$(pwd -P):/repo:ro" cadelago-playwright:v1.66.0 \
  python3 /repo/.agents/skills/cadelago-family-tree/scripts/run_ui_tests.py --root /repo --strict-svg
```
