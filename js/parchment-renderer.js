(function (global) {
  'use strict';

  var NS = (global.CadelagoTree = global.CadelagoTree || {});
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function txt(content, attrs, parent) {
    var node = el('text', attrs, parent);
    node.textContent = content;
    return node;
  }

  function wrapLines(str, maxChars, maxLines) {
    if (!str) return [];
    var words = str.split(/\s+/);
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + ' ' + words[i] : words[i];
      if (test.length <= maxChars) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        cur = words[i];
      }
    }
    if (cur) lines.push(cur);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      lines[maxLines - 1] = last.slice(0, Math.max(0, maxChars - 1)) + '…';
    }
    return lines;
  }

  function buildLeafPath(cx, cy, angleDeg, len) {
    var rad = (angleDeg * Math.PI) / 180;
    var cos = Math.cos(rad);
    var sin = Math.sin(rad);
    var tipX = cx + cos * len;
    var tipY = cy + sin * len;
    var perpX = -sin * (len * 0.42);
    var perpY = cos * (len * 0.42);
    var midX = cx + cos * (len * 0.5);
    var midY = cy + sin * (len * 0.5);
    return (
      'M ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
      ' Q ' + (midX + perpX).toFixed(1) + ' ' + (midY + perpY).toFixed(1) +
      ' ' + tipX.toFixed(1) + ' ' + tipY.toFixed(1) +
      ' Q ' + (midX - perpX).toFixed(1) + ' ' + (midY - perpY).toFixed(1) +
      ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' Z'
    );
  }

  function renderBackgroundAndBorder(svg, data) {
    var W = data.WORLD.width;
    var H = data.WORLD.height;
    var bgLayer = el('g', { id: 'layer-parchment-bg' }, svg);

    /* Base vellum surface */
    el('rect', {
      x: 0, y: 0, width: W, height: H,
      fill: 'url(#parchment-base-grad)'
    }, bgLayer);

    /* Aged coffee/tea stain clouds & foxing */
    var stains = [
      { cx: 680, cy: 520, rx: 480, ry: 310, op: 0.24 },
      { cx: 4520, cy: 480, rx: 520, ry: 340, op: 0.22 },
      { cx: 2620, cy: 1750, rx: 920, ry: 540, op: 0.14 },
      { cx: 880, cy: 2740, rx: 540, ry: 380, op: 0.24 },
      { cx: 4380, cy: 2780, rx: 600, ry: 390, op: 0.26 },
      { cx: 1920, cy: 1080, rx: 380, ry: 220, op: 0.13 },
      { cx: 3420, cy: 2350, rx: 420, ry: 260, op: 0.12 }
    ];
    for (var i = 0; i < stains.length; i++) {
      var st = stains[i];
      el('ellipse', {
        cx: st.cx, cy: st.cy, rx: st.rx, ry: st.ry,
        fill: 'url(#tea-stain-grad)',
        opacity: st.op
      }, bgLayer);
    }

    /* Subtle paper-fiber grain overlay */
    el('rect', {
      x: 0, y: 0, width: W, height: H,
      fill: '#d7bd84',
      opacity: 0.14,
      filter: 'url(#parchment-grain)'
    }, bgLayer);

    /* Subtle cartographic rhumb lines radiating across the chart */
    var rhumbLayer = el('g', {
      stroke: '#6c4d2b',
      'stroke-width': 1,
      opacity: 0.12,
      'stroke-dasharray': '12 16'
    }, bgLayer);
    var angles = [-68, -52, -35, -18, 0, 16, 34];
    for (var a = 0; a < angles.length; a++) {
      var rad = (angles[a] * Math.PI) / 180;
      el('line', {
        x1: 490,
        y1: 3010,
        x2: 490 + Math.cos(rad) * 4900,
        y2: 3010 + Math.sin(rad) * 4900
      }, rhumbLayer);
    }
    el('line', { x1: 2600, y1: 120, x2: 2600, y2: 3380 }, rhumbLayer);
    el('line', { x1: 120, y1: 1750, x2: 5080, y2: 1750 }, rhumbLayer);

    /* Warm deckled edge shading */
    el('rect', {
      x: 0, y: 0, width: W, height: H,
      fill: 'url(#edge-vignette-grad)',
      'pointer-events': 'none'
    }, bgLayer);

    /* Ornate Double-Ruled Calligrapher Border */
    var borderLayer = el('g', {
      id: 'layer-border',
      'class': 'parchment-ink-wobble'
    }, svg);

    el('rect', {
      x: 84, y: 84, width: W - 168, height: H - 168,
      fill: 'none', stroke: '#3a2513', 'stroke-width': 4.2, rx: 4
    }, borderLayer);
    el('rect', {
      x: 102, y: 102, width: W - 204, height: H - 204,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.8
    }, borderLayer);
    el('rect', {
      x: 114, y: 114, width: W - 228, height: H - 228,
      fill: 'none', stroke: '#523820', 'stroke-width': 1.4,
      'stroke-dasharray': '18 6 4 6'
    }, borderLayer);

    /* Corner Foliate Medallions */
    var corners = [
      { cx: 114, cy: 114, sx: 1, sy: 1 },
      { cx: W - 114, cy: 114, sx: -1, sy: 1 },
      { cx: 114, cy: H - 114, sx: 1, sy: -1 },
      { cx: W - 114, cy: H - 114, sx: -1, sy: -1 }
    ];
    for (var c = 0; c < corners.length; c++) {
      var cr = corners[c];
      var cg = el('g', {
        transform: 'translate(' + cr.cx + ',' + cr.cy + ') scale(' + cr.sx + ',' + cr.sy + ')'
      }, borderLayer);
      el('circle', { cx: 0, cy: 0, r: 34, fill: '#ebd8ab', stroke: '#3a2513', 'stroke-width': 2.5 }, cg);
      el('circle', { cx: 0, cy: 0, r: 23, fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.5 }, cg);
      el('path', {
        d: 'M 36 -8 Q 92 -12 128 8 M -8 36 Q -12 92 8 128 M 18 18 Q 52 52 72 34',
        fill: 'none', stroke: '#3a2513', 'stroke-width': 2.2, 'stroke-linecap': 'round'
      }, cg);
      el('path', { d: buildLeafPath(112, 6, -15, 22), fill: '#385848', stroke: '#2b1d11', 'stroke-width': 1 }, cg);
      el('path', { d: buildLeafPath(6, 112, 105, 22), fill: '#385848', stroke: '#2b1d11', 'stroke-width': 1 }, cg);
      el('circle', { cx: 0, cy: 0, r: 8, fill: '#8b2e1f' }, cg);
    }
  }

  function renderEraBands(svg, data) {
    var eraLayer = el('g', { id: 'layer-eras' }, svg);
    for (var i = 0; i < data.ERAS.length; i++) {
      var era = data.ERAS[i];
      el('line', {
        x1: 145, y1: era.bandTop,
        x2: 5055, y2: era.bandTop,
        stroke: '#6c4d2b',
        'stroke-width': 1.2,
        'stroke-dasharray': '6 10',
        opacity: 0.32
      }, eraLayer);

      /* Left marginalia label */
      var leftG = el('g', { opacity: 0.85 }, eraLayer);
      txt('TIER ' + era.roman, {
        x: 150, y: era.y - 34,
        'font-family': 'var(--font-display)',
        'font-size': 15,
        'font-weight': 700,
        fill: '#8b2e1f',
        'letter-spacing': '0.1em'
      }, leftG);
      txt(era.title, {
        x: 150, y: era.y - 10,
        'font-family': 'var(--font-sc)',
        'font-size': 17,
        fill: '#3a2513'
      }, leftG);
      txt(era.years, {
        x: 150, y: era.y + 13,
        'font-family': 'var(--font-body)',
        'font-style': 'italic',
        'font-size': 14,
        fill: '#6b4d2e'
      }, leftG);

      /* Right marginalia marker */
      txt(era.roman + ' · ' + era.subtitle, {
        x: 5045, y: era.y - 8,
        'text-anchor': 'end',
        'font-family': 'var(--font-sc)',
        'font-size': 14,
        fill: '#6b4d2e',
        opacity: 0.78
      }, eraLayer);
    }
  }

  function renderHeaderAndCartouches(svg, data) {
    var decLayer = el('g', { id: 'layer-decorations' }, svg);

    /* 1. Top Center Title Banner (x: 1300..3900, y: 195..390) */
    var banner = el('g', { 'class': 'parchment-ink-wobble' }, decLayer);
    el('path', {
      d: 'M 1340 205 L 3860 205 Q 3895 292 3860 382 L 1340 382 Q 1305 292 1340 205 Z',
      fill: '#efe0b8',
      stroke: '#3a2513',
      'stroke-width': 3.2,
      filter: 'url(#soft-drop-shadow)'
    }, banner);
    el('path', {
      d: 'M 1358 219 L 3842 219 L 3842 368 L 1358 368 Z',
      fill: 'none',
      stroke: '#8b2e1f',
      'stroke-width': 1.5
    }, banner);
    /* Decorative ribbon tails */
    el('path', {
      d: 'M 1340 232 L 1265 232 L 1295 292 L 1265 355 L 1340 355',
      fill: '#e3cc98', stroke: '#3a2513', 'stroke-width': 2.2
    }, banner);
    el('path', {
      d: 'M 3860 232 L 3935 232 L 3905 292 L 3935 355 L 3860 355',
      fill: '#e3cc98', stroke: '#3a2513', 'stroke-width': 2.2
    }, banner);

    txt('Albero Genealogico della Famiglia Cadelago', {
      x: 2600, y: 274,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 48,
      'font-weight': 700,
      fill: '#2b1d11',
      'letter-spacing': '0.03em'
    }, decLayer);
    txt('Charted for Michael John Cadelago · Son of Harry Cadelago Jr.', {
      x: 2600, y: 318,
      'text-anchor': 'middle',
      'font-family': 'var(--font-script)',
      'font-size': 33,
      fill: '#8b2e1f'
    }, decLayer);
    txt('1171 Verona  ·  1747 Genova  ·  1896 Bedonia  ·  1917 Perkins  ·  San Francisco  ·  Napa Valley  ·  2026', {
      x: 2600, y: 354,
      'text-anchor': 'middle',
      'font-family': 'var(--font-sc)',
      'font-size': 16.5,
      'letter-spacing': '0.08em',
      fill: '#533820'
    }, decLayer);

    /* 2. Upper-Left Migration Vignette Map (x: 220..1140, y: 195..620) */
    var mig = el('g', { id: 'migration-vignette' }, decLayer);
    el('rect', {
      x: 220, y: 195, width: 920, height: 425, rx: 6,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.6,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, mig);
    el('rect', {
      x: 234, y: 209, width: 892, height: 397, rx: 3,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.2
    }, mig);
    txt('CARTA GEOGRAFICA · OLD WORLD TO GOLDEN GATE', {
      x: 680, y: 237,
      'text-anchor': 'middle',
      'font-family': 'var(--font-sc)',
      'font-size': 16,
      'font-weight': 700,
      'letter-spacing': '0.09em',
      fill: '#2b1d11'
    }, mig);

    /* Graticule lines inside map */
    var mapGrid = el('g', { stroke: '#6c4d2b', 'stroke-width': 0.8, opacity: 0.28 }, mig);
    el('line', { x1: 240, y1: 315, x2: 1120, y2: 315 }, mapGrid);
    el('line', { x1: 240, y1: 425, x2: 1120, y2: 425 }, mapGrid);
    el('line', { x1: 240, y1: 530, x2: 1120, y2: 530 }, mapGrid);
    el('line', { x1: 580, y1: 252, x2: 580, y2: 595 }, mapGrid);
    el('line', { x1: 775, y1: 252, x2: 775, y2: 595 }, mapGrid);

    /* Stylized Italy outline (left panel x: 255..565, y: 260..585) */
    el('path', {
      d: 'M 285 288 Q 338 265 408 272 Q 465 280 482 325 L 442 356 Q 462 394 495 432 Q 528 468 548 518 Q 558 552 522 572 Q 496 565 488 532 Q 456 492 428 456 Q 396 418 378 392 Q 350 370 326 352 Q 294 338 272 328 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.2,
      'class': 'parchment-ink-wobble'
    }, mig);
    /* Apennine hachures */
    el('path', {
      d: 'M 338 308 L 348 298 L 358 308 M 368 320 L 378 310 L 388 320 M 404 358 L 414 348 L 424 358',
      fill: 'none', stroke: '#6c4d2b', 'stroke-width': 1.4
    }, mig);

    /* Italy pins */
    var itPins = [
      { x: 356, y: 298, label: 'Bedonia (Parma)', dx: 12, dy: -8, anchor: 'start' },
      { x: 320, y: 318, label: 'Genova', dx: -10, dy: -8, anchor: 'end' },
      { x: 342, y: 334, label: 'Levanto / Lizza', dx: 12, dy: 5, anchor: 'start' },
      { x: 382, y: 365, label: 'Toscana (Deri)', dx: 12, dy: 4, anchor: 'start' },
      { x: 518, y: 534, label: 'Calabria (Marota)', dx: -12, dy: 6, anchor: 'end' }
    ];
    for (var ip = 0; ip < itPins.length; ip++) {
      var p = itPins[ip];
      el('circle', { cx: p.x, cy: p.y, r: 5, fill: '#8b2e1f', stroke: '#f7eccb', 'stroke-width': 1.5 }, mig);
      txt(p.label, {
        x: p.x + p.dx, y: p.y + p.dy,
        'text-anchor': p.anchor,
        'font-family': 'var(--font-body)',
        'font-size': 13.5,
        'font-weight': 700,
        fill: '#2b1d11'
      }, mig);
    }

    /* Stylized California outline (right panel x: 790..1110, y: 260..585) */
    el('path', {
      d: 'M 835 270 L 952 270 L 952 365 L 1068 518 L 1034 574 Q 980 572 938 548 Q 898 510 868 465 Q 842 422 835 375 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.2,
      'class': 'parchment-ink-wobble'
    }, mig);
    /* Sea Voyage Dotted Arrow */
    el('path', {
      d: 'M 515 335 C 615 268, 725 462, 855 408',
      fill: 'none', stroke: '#3f5560', 'stroke-width': 2.2, 'stroke-dasharray': '7 6'
    }, mig);
    txt('Atlantic & Continental Passage', {
      x: 682, y: 344,
      'text-anchor': 'middle',
      'font-family': 'var(--font-body)',
      'font-style': 'italic',
      'font-size': 13,
      fill: '#3f5560'
    }, mig);
    txt('c. 1900 – 1925', {
      x: 682, y: 363,
      'text-anchor': 'middle',
      'font-family': 'var(--font-sc)',
      'font-size': 12,
      fill: '#3f5560'
    }, mig);

    var caPins = [
      { x: 892, y: 365, label: 'Napa Valley', dx: 12, dy: -6, anchor: 'start' },
      { x: 932, y: 392, label: 'Perkins / Sac. (1917)', dx: 12, dy: 4, anchor: 'start' },
      { x: 862, y: 405, label: 'San Francisco', dx: 12, dy: 14, anchor: 'start' },
      { x: 868, y: 425, label: 'Colma & Redwood City', dx: 12, dy: 24, anchor: 'start' }
    ];
    for (var cp = 0; cp < caPins.length; cp++) {
      var q = caPins[cp];
      el('circle', { cx: q.x, cy: q.y, r: 5, fill: '#8b2e1f', stroke: '#f7eccb', 'stroke-width': 1.5 }, mig);
      txt(q.label, {
        x: q.x + q.dx, y: q.y + q.dy,
        'text-anchor': q.anchor,
        'font-family': 'var(--font-body)',
        'font-size': 13.5,
        'font-weight': 700,
        fill: '#2b1d11'
      }, mig);
    }
    txt('Potrero Hill (Texas & Utah Sts) · North Beach · Portola', {
      x: 680, y: 590,
      'text-anchor': 'middle',
      'font-family': 'var(--font-body)',
      'font-style': 'italic',
      'font-size': 13,
      fill: '#533820'
    }, mig);

    /* 3. Upper-Right Heraldic Seal & Archival Summary Cartouche (x: 4080..4980, y: 195..590) */
    var herald = el('g', { id: 'heraldic-summary' }, decLayer);
    el('rect', {
      x: 4080, y: 195, width: 900, height: 395, rx: 6,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.6,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, herald);
    el('rect', {
      x: 4094, y: 209, width: 872, height: 367, rx: 3,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.2
    }, herald);

    /* Heraldic Shield (left side of cartouche) */
    var shield = el('g', { transform: 'translate(4215, 378)' }, herald);
    el('path', {
      d: 'M -78 -110 L 78 -110 L 78 12 Q 78 88 0 128 Q -78 88 -78 12 Z',
      fill: '#f5e8c5', stroke: '#3a2513', 'stroke-width': 3,
      'class': 'parchment-ink-wobble'
    }, shield);
    el('path', {
      d: 'M -64 -96 L 64 -96 L 64 8 Q 64 74 0 110 Q -64 74 -64 8 Z',
      fill: 'none', stroke: '#9c7420', 'stroke-width': 2
    }, shield);
    /* Top gold band & 8-point star */
    el('path', {
      d: 'M -64 -96 L 64 -96 L 64 -38 L -64 -38 Z',
      fill: '#8b2e1f', opacity: 0.9
    }, shield);
    el('polygon', {
      points: '0,-86 6,-72 20,-67 6,-62 0,-48 -6,-62 -20,-67 -6,-72',
      fill: '#f6df97'
    }, shield);
    /* Stylized Cà del Lago house & Ligurian lake waves */
    el('path', {
      d: 'M -24 6 L 0 -18 L 24 6 L 24 34 L -24 34 Z',
      fill: '#9c7420', stroke: '#2b1d11', 'stroke-width': 1.8
    }, shield);
    el('path', {
      d: 'M -46 52 Q -22 40 0 52 Q 22 64 46 52 M -38 72 Q -18 62 0 72 Q 18 82 38 72',
      fill: 'none', stroke: '#3f5560', 'stroke-width': 3, 'stroke-linecap': 'round'
    }, shield);
    txt('CÀ DEL LAGO', {
      x: 0, y: 152,
      'text-anchor': 'middle',
      'font-family': 'var(--font-sc)',
      'font-size': 13.5,
      'font-weight': 700,
      'letter-spacing': '0.1em',
      fill: '#8b2e1f'
    }, shield);

    /* Dynamic Stats from DATA */
    var totalEntries = data.PEOPLE.length;
    var housesCount = 0;
    var individualsCount = 0;
    var primaryCount = 0;
    for (var pi = 0; pi < data.PEOPLE.length; pi++) {
      if (data.PEOPLE[pi].isHouse) housesCount++;
      else individualsCount++;
      if (data.PEOPLE[pi].confidence === 'verified-primary') primaryCount++;
    }
    txt('ARCHIVAL DOSSIER & REGISTRY', {
      x: 4350, y: 248,
      'font-family': 'var(--font-sc)',
      'font-size': 17,
      'font-weight': 700,
      'letter-spacing': '0.07em',
      fill: '#8b2e1f'
    }, herald);
    var summaryLines = [
      totalEntries + ' Charted Entries (' + individualsCount + ' Individuals · ' + housesCount + ' Ancestral Houses)',
      data.UNIONS.length + ' Documented Unions · ' + data.ERAS.length + ' Historical Tiers',
      primaryCount + ' Primary-Verified Records (Directories & Obituaries)',
      '1928–1963 Polk\'s San Francisco City Directories',
      'Tulocay, Italian Cemetery & SF Chronicle Archives',
      'Geneanet (vchiesa), FamilySearch & ISR La Spezia'
    ];
    for (var si = 0; si < summaryLines.length; si++) {
      txt('• ' + summaryLines[si], {
        x: 4350, y: 294 + si * 38,
        'font-family': 'var(--font-body)',
        'font-size': 16.5,
        fill: '#2b1d11'
      }, herald);
    }
    txt('Click any plaque to inspect sources & trace lineage', {
      x: 4350, y: 536,
      'font-family': 'var(--font-body)',
      'font-style': 'italic',
      'font-size': 15.5,
      fill: '#6c4d2b'
    }, herald);

    /* 4. Lower-Left 16-Point Antique Compass Rose (cx: 490, cy: 3010, r: 165) */
    var compass = el('g', {
      id: 'compass-rose',
      transform: 'translate(490, 3010)',
      'class': 'parchment-ink-wobble'
    }, decLayer);
    el('circle', { cx: 0, cy: 0, r: 162, fill: '#eeddb6', opacity: 0.75, stroke: '#49301a', 'stroke-width': 2.5 }, compass);
    el('circle', { cx: 0, cy: 0, r: 146, fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.4 }, compass);
    el('circle', { cx: 0, cy: 0, r: 112, fill: 'none', stroke: '#5c3f24', 'stroke-width': 1.1, 'stroke-dasharray': '4 5' }, compass);

    /* 8 secondary points */
    for (var rIdx = 0; rIdx < 8; rIdx++) {
      var deg = rIdx * 45 + 22.5;
      el('polygon', {
        points: '0,-110 10,-22 0,0 -10,-22',
        fill: rIdx % 2 === 0 ? '#7b5834' : '#c8a664',
        stroke: '#2b1d11',
        'stroke-width': 1,
        transform: 'rotate(' + deg + ')'
      }, compass);
    }
    /* 4 ordinal points (NE, SE, SW, NW) */
    for (var oIdx = 0; oIdx < 4; oIdx++) {
      var odeg = oIdx * 90 + 45;
      var og = el('g', { transform: 'rotate(' + odeg + ')' }, compass);
      el('polygon', { points: '0,-134 15,-22 0,0', fill: '#533820', stroke: '#2b1d11', 'stroke-width': 1 }, og);
      el('polygon', { points: '0,-134 -15,-22 0,0', fill: '#ebd5a0', stroke: '#2b1d11', 'stroke-width': 1 }, og);
    }
    /* 4 cardinal points (N, E, S, W) */
    var cardinals = [
      { deg: 0, lbl: 'N', x: 0, y: -172 },
      { deg: 90, lbl: 'E', x: 174, y: 7 },
      { deg: 180, lbl: 'S', x: 0, y: 184 },
      { deg: 270, lbl: 'W', x: -176, y: 7 }
    ];
    for (var kIdx = 0; kIdx < cardinals.length; kIdx++) {
      var cd = cardinals[kIdx];
      var cg2 = el('g', { transform: 'rotate(' + cd.deg + ')' }, compass);
      el('polygon', {
        points: '0,-156 20,-24 0,0',
        fill: cd.lbl === 'N' ? '#8b2e1f' : '#2b1d11',
        stroke: '#2b1d11', 'stroke-width': 1.2
      }, cg2);
      el('polygon', {
        points: '0,-156 -20,-24 0,0',
        fill: '#f5e8c4',
        stroke: '#2b1d11', 'stroke-width': 1.2
      }, cg2);
      txt(cd.lbl, {
        x: cd.x, y: cd.y,
        'text-anchor': 'middle',
        'font-family': 'var(--font-display)',
        'font-size': 22,
        'font-weight': 700,
        fill: cd.lbl === 'N' ? '#8b2e1f' : '#2b1d11'
      }, compass);
    }
    el('circle', { cx: 0, cy: 0, r: 16, fill: '#9c7420', stroke: '#2b1d11', 'stroke-width': 2 }, compass);
    el('circle', { cx: 0, cy: 0, r: 6, fill: '#8b2e1f' }, compass);

    /* 5. Lower-Right Scribe's Legend & Colophon Cartouche (x: 4320..4980, y: 2860..3320) */
    var colophon = el('g', { id: 'scribe-legend' }, decLayer);
    el('rect', {
      x: 4320, y: 2860, width: 660, height: 460, rx: 6,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.6,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, colophon);
    el('rect', {
      x: 4334, y: 2874, width: 632, height: 432, rx: 3,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.2
    }, colophon);

    txt("SCRIBE'S LEGEND & KEY", {
      x: 4650, y: 2914,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 20,
      'font-weight': 700,
      fill: '#2b1d11'
    }, colophon);

    /* Legend items */
    var legY = 2956;
    /* Direct trunk sample */
    el('line', { x1: 4365, y1: legY, x2: 4445, y2: legY, stroke: '#2b1d11', 'stroke-width': 4.5 }, colophon);
    el('line', { x1: 4365, y1: legY, x2: 4445, y2: legY, stroke: '#8b2e1f', 'stroke-width': 1.5 }, colophon);
    txt('Direct Bloodline to Michael', { x: 4465, y: legY + 5, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    /* Collateral sample */
    el('line', { x1: 4365, y1: legY + 42, x2: 4445, y2: legY + 42, stroke: '#6a4b2c', 'stroke-width': 2.3 }, colophon);
    txt('Collateral Sibling / Cousin Branch', { x: 4465, y: legY + 47, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    /* Ocean crossing sample */
    el('line', { x1: 4365, y1: legY + 84, x2: 4445, y2: legY + 84, stroke: '#3f5560', 'stroke-width': 2.2, 'stroke-dasharray': '8 7' }, colophon);
    txt('Old-World Horizon (Italy → California)', { x: 4465, y: legY + 89, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    /* Unconfirmed archival lead sample */
    el('line', { x1: 4365, y1: legY + 126, x2: 4445, y2: legY + 126, stroke: '#8b2e1f', 'stroke-width': 2.2, 'stroke-dasharray': '5 6' }, colophon);
    txt('Archival Lead (Kinship Unconfirmed)', { x: 4465, y: legY + 131, 'font-size': 16.5, fill: '#8b2e1f' }, colophon);

    /* Wax seal & rings sample */
    el('circle', { cx: 4405, cy: legY + 170, r: 12, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': 1.8 }, colophon);
    txt('Crimson Wax Seal · Direct Ancestor', { x: 4465, y: legY + 176, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: 4398, cy: legY + 214, r: 8, fill: 'none', stroke: '#9c7420', 'stroke-width': 2.2 }, colophon);
    el('circle', { cx: 4412, cy: legY + 214, r: 8, fill: 'none', stroke: '#8b2e1f', 'stroke-width': 2.2 }, colophon);
    txt('Entwined Rings · Marriage / Union', { x: 4465, y: legY + 220, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: 4360, y1: 3212, x2: 4940, y2: 3212, stroke: '#7d5932', 'stroke-width': 1.2 }, colophon);
    txt('Every fact strictly verified from primary city directories,', {
      x: 4650, y: 3246, 'text-anchor': 'middle', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
    }, colophon);
    txt('vital obituaries & historical registries · No invented dates.', {
      x: 4650, y: 3270, 'text-anchor': 'middle', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
    }, colophon);
    txt('Anno Domini MMXXVI', {
      x: 4650, y: 3297, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 13.5, fill: '#8b2e1f', 'letter-spacing': '0.12em'
    }, colophon);
  }

  function renderBranchesAndUnions(svg, data, peopleById) {
    var branchLayer = el('g', { id: 'layer-branches' }, svg);
    var unionLayer = el('g', { id: 'layer-unions' }, svg);
    var unionsById = {};

    /* 1. Compute union coordinates & render partner bridges + wedding rings */
    for (var i = 0; i < data.UNIONS.length; i++) {
      var u = data.UNIONS[i];
      var p1 = peopleById[u.p1];
      var p2 = peopleById[u.p2];
      var left = p1.x <= p2.x ? p1 : p2;
      var right = p1.x <= p2.x ? p2 : p1;
      var x1 = left.x + left.w / 2;
      var x2 = right.x - right.w / 2;
      var uy = (p1.y + p2.y) / 2;
      var ux = (x1 + x2) / 2;
      unionsById[u.id] = { x: ux, y: uy, data: u };

      var ug = el('g', {
        'class': 'union-knot',
        'data-union-id': u.id,
        'data-direct': u.isDirectLine ? 'true' : 'false'
      }, unionLayer);

      /* Slight calligraphic arch connecting spouses */
      el('path', {
        d: 'M ' + x1 + ' ' + uy + ' Q ' + ux + ' ' + (uy - 10) + ' ' + x2 + ' ' + uy,
        fill: 'none',
        stroke: u.isDirectLine ? '#8b2e1f' : '#6c4d2b',
        'stroke-width': u.isDirectLine ? 3.2 : 2.1,
        'class': 'parchment-ink-wobble'
      }, ug);

      /* Entwined wedding rings */
      el('circle', {
        cx: ux - 6, cy: uy - 4, r: 9,
        fill: '#f4e7c6', stroke: '#9c7420', 'stroke-width': 2.2
      }, ug);
      el('circle', {
        cx: ux + 6, cy: uy - 4, r: 9,
        fill: 'none', stroke: u.isDirectLine ? '#8b2e1f' : '#5c3f24', 'stroke-width': 2.2
      }, ug);

      if (u.label) {
        txt(u.label, {
          x: ux,
          y: uy - 21,
          'text-anchor': 'middle',
          'font-family': 'var(--font-body)',
          'font-style': 'italic',
          'font-size': 13,
          fill: u.isDirectLine ? '#8b2e1f' : '#5c3f24',
          'class': 'lod-mid'
        }, ug);
      }
    }

    /* 2. Render edges (curved calligraphic vines) */
    for (var ei = 0; ei < data.EDGES.length; ei++) {
      var edge = data.EDGES[ei];
      var sx, sy;
      if (edge.fromType === 'union') {
        var uInfo = unionsById[edge.from];
        sx = uInfo.x;
        sy = uInfo.y + 4;
      } else {
        var srcP = peopleById[edge.from];
        sx = srcP.x;
        sy = srcP.y + srcP.h / 2;
      }
      var dstP = peopleById[edge.to];
      var tx = dstP.x;
      var ty = dstP.y - dstP.h / 2;

      var dy = ty - sy;
      var c1y = sy + dy * 0.48;
      var c2y = ty - dy * 0.45;
      var dStr = 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
                 ' C ' + sx.toFixed(1) + ' ' + c1y.toFixed(1) +
                 ', ' + tx.toFixed(1) + ' ' + c2y.toFixed(1) +
                 ', ' + tx.toFixed(1) + ' ' + ty.toFixed(1);

      var edgeAttrs = {
        d: dStr,
        fill: 'none',
        'class': 'edge-path parchment-ink-wobble',
        'data-from': edge.from,
        'data-from-type': edge.fromType,
        'data-to': edge.to,
        'data-direct': edge.isDirectLine ? 'true' : 'false',
        'stroke-linecap': 'round'
      };

      if (edge.kind === 'horizon') {
        edgeAttrs.stroke = edge.isDirectLine ? '#3f5560' : '#6b7e86';
        edgeAttrs['stroke-width'] = edge.isDirectLine ? 2.6 : 1.9;
        edgeAttrs['stroke-dasharray'] = '9 8';
        el('path', edgeAttrs, branchLayer);
      } else if (edge.kind === 'unconfirmed') {
        edgeAttrs.stroke = '#8b2e1f';
        edgeAttrs['stroke-width'] = 2.2;
        edgeAttrs['stroke-dasharray'] = '6 7';
        el('path', edgeAttrs, branchLayer);
        txt('? Archival Lead', {
          x: (sx + tx) / 2 + 12,
          y: (sy + ty) / 2 - 4,
          'font-family': 'var(--font-body)',
          'font-style': 'italic',
          'font-size': 13,
          fill: '#8b2e1f',
          'class': 'lod-mid'
        }, branchLayer);
      } else if (edge.isDirectLine) {
        /* Outer dark iron-gall trunk */
        edgeAttrs.stroke = '#2b1d11';
        edgeAttrs['stroke-width'] = 5.4;
        el('path', edgeAttrs, branchLayer);

        /* Inner rubrication crimson/gold thread */
        el('path', {
          d: dStr,
          fill: 'none',
          stroke: '#9b3724',
          'stroke-width': 1.8,
          'class': 'edge-path',
          'data-from': edge.from,
          'data-from-type': edge.fromType,
          'data-to': edge.to,
          'data-direct': 'true'
        }, branchLayer);

        /* Small hand-sketched botanical leaves along direct bloodline vine */
        var midX = (sx + tx) / 2;
        var midY = (sy + ty) / 2;
        el('path', {
          d: buildLeafPath(midX - 4, midY - 12, -135, 19),
          fill: '#385848', stroke: '#2b1d11', 'stroke-width': 1.1, opacity: 0.9,
          'class': 'edge-path', 'data-from': edge.from, 'data-to': edge.to, 'data-direct': 'true'
        }, branchLayer);
        el('path', {
          d: buildLeafPath(midX + 4, midY + 14, 42, 18),
          fill: '#486b56', stroke: '#2b1d11', 'stroke-width': 1.1, opacity: 0.9,
          'class': 'edge-path', 'data-from': edge.from, 'data-to': edge.to, 'data-direct': 'true'
        }, branchLayer);
      } else {
        edgeAttrs.stroke = '#654729';
        edgeAttrs['stroke-width'] = 2.4;
        el('path', edgeAttrs, branchLayer);
      }
    }
  }

  function renderNodes(svg, data) {
    var nodeLayer = el('g', { id: 'layer-nodes' }, svg);

    for (var i = 0; i < data.PEOPLE.length; i++) {
      var p = data.PEOPLE[i];
      var left = p.x - p.w / 2;
      var top = p.y - p.h / 2;

      var g = el('g', {
        'class': 'node-group',
        'data-id': p.id,
        'data-direct': p.isDirectLine ? 'true' : 'false',
        'data-house': p.isHouse ? 'true' : 'false',
        role: 'button',
        tabindex: '0',
        'aria-label': p.name
      }, nodeLayer);

      /* Selection glow halo */
      el('rect', {
        x: left - 8, y: top - 8, width: p.w + 16, height: p.h + 16, rx: 10,
        fill: 'none',
        stroke: '#8b2e1f',
        'stroke-width': 3.5,
        'stroke-dasharray': '10 5',
        'class': 'selection-halo'
      }, g);

      /* Proband (Michael) extra outer golden aura */
      if (p.isProband) {
        el('rect', {
          x: left - 10, y: top - 10, width: p.w + 20, height: p.h + 20, rx: 11,
          fill: 'none',
          stroke: '#9c7420',
          'stroke-width': 2.4
        }, g);
      }

      /* Plaque fill & border */
      var fillHex = '#f5ead0';
      var strokeHex = '#49301a';
      var strokeW = 2;
      var dash = null;

      if (p.isProband) {
        fillHex = '#fbf2d8';
        strokeHex = '#8b2e1f';
        strokeW = 3;
      } else if (p.isHouse) {
        fillHex = '#ede0be';
        strokeHex = '#3f5560';
        strokeW = 2.2;
        dash = '8 4';
      } else if (p.isDirectLine) {
        fillHex = '#f7ecd1';
        strokeHex = '#3a2513';
        strokeW = 2.5;
      } else if (p.confidence === 'archival-unconfirmed') {
        fillHex = '#f1e3c4';
        strokeHex = '#8b2e1f';
        strokeW = 1.8;
        dash = '6 5';
      }

      el('rect', {
        x: left, y: top, width: p.w, height: p.h, rx: 6,
        fill: fillHex,
        stroke: strokeHex,
        'stroke-width': strokeW,
        'stroke-dasharray': dash,
        'class': 'plaque-bg parchment-ink-wobble',
        filter: 'url(#soft-drop-shadow)'
      }, g);

      /* Inner hand-sketched double border */
      el('rect', {
        x: left + 6, y: top + 6, width: p.w - 12, height: p.h - 12, rx: 3,
        fill: 'none',
        stroke: p.isHouse ? '#3f5560' : (p.isDirectLine ? '#8b2e1f' : '#8d6c45'),
        'stroke-width': 1,
        opacity: 0.72,
        'pointer-events': 'none'
      }, g);

      /* Top rubrication accent ribbon */
      el('rect', {
        x: left + 7, y: top + 7, width: p.w - 14, height: 6, rx: 2,
        fill: p.isHouse ? '#3f5560' : (p.isDirectLine ? '#8b2e1f' : '#9c7420'),
        opacity: p.isDirectLine || p.isHouse ? 0.88 : 0.48,
        'pointer-events': 'none'
      }, g);

      /* Corner dots inside plaque */
      var cOff = 12;
      var corners = [
        [left + cOff, top + cOff + 4],
        [left + p.w - cOff, top + cOff + 4],
        [left + cOff, top + p.h - cOff],
        [left + p.w - cOff, top + p.h - cOff]
      ];
      for (var ci = 0; ci < corners.length; ci++) {
        el('circle', {
          cx: corners[ci][0], cy: corners[ci][1], r: 1.8,
          fill: '#7d5932', opacity: 0.65, 'pointer-events': 'none'
        }, g);
      }

      /* Direct-line Crimson Wax Seal (top-right corner) or Proband Compass Star */
      if (p.isProband) {
        var starG = el('g', { transform: 'translate(' + (left + p.w - 22) + ',' + (top + 24) + ')' }, g);
        el('circle', {
          cx: 0, cy: 0, r: 22,
          fill: 'none', stroke: '#8b2e1f', 'stroke-width': 2.2,
          'class': 'proband-pulse-ring'
        }, starG);
        el('circle', { cx: 0, cy: 0, r: 14, fill: '#8b2e1f', stroke: '#d9b25f', 'stroke-width': 2 }, starG);
        el('polygon', {
          points: '0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5',
          fill: '#fbf0cf'
        }, starG);
      } else if (p.isDirectLine && !p.isHouse) {
        var sealG = el('g', { transform: 'translate(' + (left + p.w - 19) + ',' + (top + 22) + ')' }, g);
        el('circle', { cx: 0, cy: 0, r: 10.5, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': 1.5 }, sealG);
        el('circle', { cx: 0, cy: 0, r: 6.5, fill: 'none', stroke: '#f3d89b', 'stroke-width': 0.9, opacity: 0.8 }, sealG);
      } else if (p.confidence === 'archival-unconfirmed') {
        var qBadge = el('g', { transform: 'translate(' + (left + p.w - 19) + ',' + (top + 22) + ')' }, g);
        el('circle', { cx: 0, cy: 0, r: 9.5, fill: '#f6e7c3', stroke: '#8b2e1f', 'stroke-width': 1.4 }, qBadge);
        txt('?', {
          x: 0, y: 4, 'text-anchor': 'middle',
          'font-family': 'var(--font-display)', 'font-size': 13, 'font-weight': 700, fill: '#8b2e1f'
        }, qBadge);
      }

      /* Title text (always visible, wrapped safely inside card width) */
      var maxChars = p.isHouse ? 27 : (p.w >= 280 ? 23 : 20);
      var titleLines = wrapLines(p.shortTitle || p.name, maxChars, 2);
      var titleYStart = titleLines.length === 1 ? (top + 44) : (top + 37);
      for (var tl = 0; tl < titleLines.length; tl++) {
        txt(titleLines[tl], {
          x: p.x,
          y: titleYStart + tl * 20,
          'text-anchor': 'middle',
          'font-family': p.isHouse ? 'var(--font-display)' : 'var(--font-sc)',
          'font-size': p.isProband ? 19 : (p.isHouse ? 17.5 : 16.5),
          'font-weight': 700,
          fill: p.isHouse ? '#263a44' : '#2b1d11',
          'class': p.isHouse ? 'node-house-title' : 'node-title-text'
        }, g);
      }

      /* Mid-zoom details: dates & place */
      var midBaseY = titleLines.length === 1 ? top + 68 : top + 77;
      txt(p.cardDates || '', {
        x: p.x,
        y: midBaseY,
        'text-anchor': 'middle',
        'font-family': 'var(--font-body)',
        'font-size': 13.5,
        'font-weight': 700,
        fill: '#8b2e1f',
        'class': 'lod-mid'
      }, g);

      txt(p.cardPlace || '', {
        x: p.x,
        y: midBaseY + 18,
        'text-anchor': 'middle',
        'font-family': 'var(--font-body)',
        'font-style': 'italic',
        'font-size': 12.8,
        fill: '#533820',
        'class': 'lod-mid'
      }, g);

      /* Near-zoom detail: occupation / address / dossier prompt */
      var detailStr = p.cardDetail || '';
      var detailLines = wrapLines(detailStr, p.w >= 280 ? 36 : 31, 1);
      if (detailLines.length) {
        txt(detailLines[0], {
          x: p.x,
          y: top + p.h - 16,
          'text-anchor': 'middle',
          'font-family': 'var(--font-body)',
          'font-size': 11.8,
          fill: '#3a5748',
          'class': 'lod-near'
        }, g);
      }
    }
  }

  function renderMinimap(minimapSvg, data) {
    if (!minimapSvg) return;
    while (minimapSvg.firstChild) minimapSvg.removeChild(minimapSvg.firstChild);

    minimapSvg.setAttribute('viewBox', '0 0 ' + data.WORLD.width + ' ' + data.WORLD.height);

    /* Border frame */
    el('rect', {
      x: 90, y: 90, width: data.WORLD.width - 180, height: data.WORLD.height - 180,
      fill: 'none', stroke: '#6c4d2b', 'stroke-width': 18
    }, minimapSvg);

    var peopleById = {};
    for (var i = 0; i < data.PEOPLE.length; i++) peopleById[data.PEOPLE[i].id] = data.PEOPLE[i];

    /* Direct edges schematic */
    for (var ei = 0; ei < data.EDGES.length; ei++) {
      var e = data.EDGES[ei];
      if (!e.isDirectLine) continue;
      var sx, sy;
      if (e.fromType === 'union') {
        var u = null;
        for (var ui = 0; ui < data.UNIONS.length; ui++) {
          if (data.UNIONS[ui].id === e.from) { u = data.UNIONS[ui]; break; }
        }
        var u1 = peopleById[u.p1], u2 = peopleById[u.p2];
        sx = (u1.x + u2.x) / 2;
        sy = (u1.y + u2.y) / 2;
      } else {
        sx = peopleById[e.from].x;
        sy = peopleById[e.from].y;
      }
      var dst = peopleById[e.to];
      el('line', {
        x1: sx, y1: sy, x2: dst.x, y2: dst.y,
        stroke: '#8b2e1f', 'stroke-width': 18, opacity: 0.65
      }, minimapSvg);
    }

    /* Node blips */
    for (var pi = 0; pi < data.PEOPLE.length; pi++) {
      var p = data.PEOPLE[pi];
      el('rect', {
        x: p.x - p.w / 2,
        y: p.y - p.h / 2,
        width: p.w,
        height: p.h,
        rx: 20,
        fill: p.isProband ? '#8b2e1f' : (p.isDirectLine ? '#612516' : (p.isHouse ? '#3f5560' : '#7b5c3a')),
        opacity: p.isDirectLine ? 0.95 : 0.72
      }, minimapSvg);
    }

    /* Viewport indicator rect */
    el('rect', {
      id: 'minimap-viewport-rect',
      x: 0, y: 0, width: 1200, height: 800
    }, minimapSvg);
  }

  function renderParchment(svg, minimapSvg, data) {
    /* Clear existing dynamic layers while keeping <defs> */
    var children = Array.prototype.slice.call(svg.children);
    for (var i = 0; i < children.length; i++) {
      if (children[i].tagName.toLowerCase() !== 'defs') {
        svg.removeChild(children[i]);
      }
    }

    svg.setAttribute('viewBox', '0 0 ' + data.WORLD.width + ' ' + data.WORLD.height);

    var peopleById = {};
    for (var pi = 0; pi < data.PEOPLE.length; pi++) {
      peopleById[data.PEOPLE[pi].id] = data.PEOPLE[pi];
    }

    renderBackgroundAndBorder(svg, data);
    renderEraBands(svg, data);
    renderHeaderAndCartouches(svg, data);
    renderBranchesAndUnions(svg, data, peopleById);
    renderNodes(svg, data);
    renderMinimap(minimapSvg, data);

    return peopleById;
  }

  NS.Renderer = {
    renderParchment: renderParchment
  };
})(window);
