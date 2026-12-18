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
      { cx: 740, cy: 520, rx: 540, ry: 340, op: 0.24 },
      { cx: W - 760, cy: 540, rx: 580, ry: 360, op: 0.22 },
      { cx: W * 0.5, cy: H * 0.52, rx: 1120, ry: 680, op: 0.14 },
      { cx: 1080, cy: H - 720, rx: 620, ry: 410, op: 0.24 },
      { cx: W - 920, cy: H - 680, rx: 680, ry: 430, op: 0.25 },
      { cx: 2980, cy: 1380, rx: 460, ry: 270, op: 0.13 },
      { cx: 5120, cy: 3680, rx: 520, ry: 310, op: 0.12 }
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
        x1: 480,
        y1: 4950,
        x2: 480 + Math.cos(rad) * 7800,
        y2: 4950 + Math.sin(rad) * 7800
      }, rhumbLayer);
    }
    el('line', { x1: W / 2, y1: 120, x2: W / 2, y2: H - 120 }, rhumbLayer);
    el('line', { x1: 120, y1: H / 2, x2: W - 120, y2: H / 2 }, rhumbLayer);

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
    var W = data.WORLD.width;
    var eraLayer = el('g', { id: 'layer-eras' }, svg);
    for (var i = 0; i < data.ERAS.length; i++) {
      var era = data.ERAS[i];
      var sx = era.lineStartX || 145;
      el('line', {
        x1: sx, y1: era.bandTop,
        x2: W - 145, y2: era.bandTop,
        stroke: '#6c4d2b',
        'stroke-width': 1.2,
        'stroke-dasharray': '6 10',
        opacity: 0.34
      }, eraLayer);

      /* Left tier rubricated heading tucked cleanly inside top of band (above card tops) */
      var leftG = el('g', { opacity: 0.88 }, eraLayer);
      txt('TIER ' + era.roman + ' · ' + era.title.toUpperCase(), {
        x: sx + 8, y: era.bandTop + 26,
        'font-family': 'var(--font-display)',
        'font-size': 15,
        'font-weight': 700,
        fill: '#8b2e1f',
        'letter-spacing': '0.07em'
      }, leftG);
      txt(era.years, {
        x: sx + 8, y: era.bandTop + 47,
        'font-family': 'var(--font-body)',
        'font-style': 'italic',
        'font-size': 14,
        fill: '#6b4d2e'
      }, leftG);

      /* Right marginalia subtitle marker */
      txt(era.roman + ' · ' + era.subtitle, {
        x: W - 154, y: era.bandTop + 26,
        'text-anchor': 'end',
        'font-family': 'var(--font-sc)',
        'font-size': 14.5,
        fill: '#6b4d2e',
        opacity: 0.82
      }, eraLayer);
    }
  }

  function renderHeaderAndCartouches(svg, data) {
    var decLayer = el('g', { id: 'layer-decorations' }, svg);

    /* 1. Top Center Title Banner (x: 2050..5950, y: 145..355) */
    var banner = el('g', { 'class': 'parchment-ink-wobble' }, decLayer);
    el('path', {
      d: 'M 2120 155 L 5880 155 Q 5925 250 5880 345 L 2120 345 Q 2075 250 2120 155 Z',
      fill: '#efe0b8',
      stroke: '#3a2513',
      'stroke-width': 3.4,
      filter: 'url(#soft-drop-shadow)'
    }, banner);
    el('path', {
      d: 'M 2142 170 L 5858 170 L 5858 330 L 2142 330 Z',
      fill: 'none',
      stroke: '#8b2e1f',
      'stroke-width': 1.5
    }, banner);
    /* Decorative ribbon tails */
    el('path', {
      d: 'M 2120 184 L 2035 184 L 2070 250 L 2035 316 L 2120 316',
      fill: '#e3cc98', stroke: '#3a2513', 'stroke-width': 2.2
    }, banner);
    el('path', {
      d: 'M 5880 184 L 5965 184 L 5930 250 L 5965 316 L 5880 316',
      fill: '#e3cc98', stroke: '#3a2513', 'stroke-width': 2.2
    }, banner);

    txt('Albero Genealogico · Cadelago & Phillips', {
      x: 4000, y: 226,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 48,
      'font-weight': 700,
      fill: '#2b1d11',
      'letter-spacing': '0.03em'
    }, decLayer);
    txt('Charted for Michael John Cadelago · Son of Harry Cadelago Jr. & Margery V. Phillips', {
      x: 4000, y: 274,
      'text-anchor': 'middle',
      'font-family': 'var(--font-script)',
      'font-size': 33,
      fill: '#8b2e1f'
    }, decLayer);
    txt('1171 Verona · 1626 Normandy · 1662 Virginia · 1668 Sligo · 1747 Genova · 1896 Bedonia · San Francisco · Upper Lake · Napa Valley · 2026', {
      x: 4000, y: 312,
      'text-anchor': 'middle',
      'font-family': 'var(--font-sc)',
      'font-size': 16.5,
      'letter-spacing': '0.07em',
      fill: '#533820'
    }, decLayer);

    /* 2. Upper-Left Grand Dual-Wing Migration Atlas (x: 240..2680, y: 620..1740) */
    var mig = el('g', { id: 'migration-vignette' }, decLayer);
    el('rect', {
      x: 240, y: 620, width: 2440, height: 1120, rx: 8,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.8,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, mig);
    el('rect', {
      x: 258, y: 638, width: 2404, height: 1084, rx: 4,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.4
    }, mig);
    txt('CARTA GEOGRAFICA · OLD WORLD ORIGINS, COLONIAL VIRGINIA & CALIFORNIA', {
      x: 1460, y: 684,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 24,
      'font-weight': 700,
      'letter-spacing': '0.08em',
      fill: '#2b1d11'
    }, mig);
    txt('Two ancestral hemispheres converging across four centuries to Northern California', {
      x: 1460, y: 716,
      'text-anchor': 'middle',
      'font-family': 'var(--font-body)',
      'font-style': 'italic',
      'font-size': 17,
      fill: '#6c4d2b'
    }, mig);

    /* 3 internal cartographic panels inside Atlas */
    var panels = [
      { x: 286, y: 742, w: 748, h: 900, title: 'I. OLD WORLD ORIGINS', sub: 'Ireland, England, Normandy & Italy' },
      { x: 1086, y: 742, w: 748, h: 900, title: 'II. ATLANTIC TO HEARTLAND', sub: 'Virginia Colony → KY · IL · MO' },
      { x: 1886, y: 742, w: 748, h: 900, title: 'III. THE GOLDEN STATE', sub: 'Upper Lake · SF · Oakland · Napa' }
    ];
    for (var pa = 0; pa < panels.length; pa++) {
      var pn = panels[pa];
      el('rect', {
        x: pn.x, y: pn.y, width: pn.w, height: pn.h, rx: 4,
        fill: '#f4e7c6', stroke: '#6c4d2b', 'stroke-width': 1.6
      }, mig);
      /* Subtle latitude/longitude graticule */
      for (var gx = 1; gx <= 3; gx++) {
        el('line', {
          x1: pn.x + pn.w * (gx / 4), y1: pn.y + 62,
          x2: pn.x + pn.w * (gx / 4), y2: pn.y + pn.h,
          stroke: '#6c4d2b', 'stroke-width': 0.7, opacity: 0.24
        }, mig);
      }
      for (var gy = 1; gy <= 3; gy++) {
        el('line', {
          x1: pn.x, y1: pn.y + 62 + (pn.h - 62) * (gy / 4),
          x2: pn.x + pn.w, y2: pn.y + 62 + (pn.h - 62) * (gy / 4),
          stroke: '#6c4d2b', 'stroke-width': 0.7, opacity: 0.24
        }, mig);
      }
      txt(pn.title, {
        x: pn.x + pn.w / 2, y: pn.y + 30,
        'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 16.5, 'font-weight': 700, fill: '#8b2e1f'
      }, mig);
      txt(pn.sub, {
        x: pn.x + pn.w / 2, y: pn.y + 52,
        'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
      }, mig);
    }

    /* Panel I Landmasses: Ireland + Great Britain (top-left) & Normandy/Italy (bottom/right) */
    el('path', {
      d: 'M 332 885 Q 372 862 412 882 Q 422 932 405 975 Q 368 992 330 962 Q 320 920 332 885 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.1, 'class': 'parchment-ink-wobble'
    }, mig);
    el('path', {
      d: 'M 472 848 Q 528 845 538 898 Q 565 955 572 1002 Q 515 1018 468 996 Q 486 942 465 900 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.1, 'class': 'parchment-ink-wobble'
    }, mig);
    el('path', {
      d: 'M 478 1068 Q 542 1052 608 1082 L 585 1142 L 478 1125 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 1.8, 'class': 'parchment-ink-wobble'
    }, mig);
    /* Stylized Italy outline */
    el('path', {
      d: 'M 632 1175 Q 698 1148 776 1158 Q 842 1168 860 1222 L 814 1260 Q 838 1308 878 1358 Q 915 1405 938 1472 Q 950 1515 906 1542 Q 872 1532 862 1488 Q 822 1435 790 1388 Q 752 1338 730 1304 Q 696 1276 668 1252 Q 628 1234 612 1218 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.3, 'class': 'parchment-ink-wobble'
    }, mig);
    /* Apennine hachures */
    el('path', {
      d: 'M 692 1200 L 704 1188 L 716 1200 M 728 1218 L 740 1206 L 752 1218 M 772 1268 L 784 1256 L 796 1268',
      fill: 'none', stroke: '#6c4d2b', 'stroke-width': 1.5
    }, mig);

    var owPins = [
      { x: 345, y: 902, label: 'Easky / Kilglass, Co. Sligo', dx: 12, dy: -6, anchor: 'start' },
      { x: 342, y: 924, label: 'Ballina, Co. Mayo', dx: 12, dy: 8, anchor: 'start' },
      { x: 528, y: 976, label: 'Campton, Bedfordshire', dx: 12, dy: 4, anchor: 'start' },
      { x: 536, y: 1084, label: 'Normandy (1626)', dx: 12, dy: 4, anchor: 'start' },
      { x: 752, y: 1172, label: 'Bedonia (Parma)', dx: 12, dy: -8, anchor: 'start' },
      { x: 710, y: 1204, label: 'Genova (1747 / 1798)', dx: -10, dy: -12, anchor: 'end' },
      { x: 734, y: 1228, label: 'Levanto / Lizza', dx: 12, dy: 4, anchor: 'start' },
      { x: 778, y: 1272, label: 'Toscana (Deri)', dx: 12, dy: 4, anchor: 'start' },
      { x: 904, y: 1488, label: 'Calabria (Marota)', dx: -12, dy: 6, anchor: 'end' }
    ];
    for (var oi = 0; oi < owPins.length; oi++) {
      var op = owPins[oi];
      el('circle', { cx: op.x, cy: op.y, r: 5.5, fill: '#8b2e1f', stroke: '#f7eccb', 'stroke-width': 1.5 }, mig);
      txt(op.label, {
        x: op.x + op.dx, y: op.y + op.dy,
        'text-anchor': op.anchor, 'font-family': 'var(--font-body)', 'font-size': 14.5, 'font-weight': 700, fill: '#2b1d11'
      }, mig);
    }

    /* Panel II Landmasses: Eastern US Frontier Belt */
    el('path', {
      d: 'M 1165 985 Q 1340 968 1580 960 L 1755 955 Q 1785 1035 1742 1140 Q 1712 1240 1658 1340 Q 1600 1445 1515 1525 L 1220 1510 Q 1165 1380 1152 1210 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.2, 'class': 'parchment-ink-wobble'
    }, mig);
    /* Appalachian ridge hachures */
    el('path', {
      d: 'M 1575 1130 L 1588 1116 L 1601 1130 M 1545 1175 L 1558 1161 L 1571 1175 M 1515 1220 L 1528 1206 L 1541 1220',
      fill: 'none', stroke: '#6c4d2b', 'stroke-width': 1.6
    }, mig);

    var usPins = [
      { x: 1695, y: 1172, label: 'York / Surry / Essex VA (1639+)', dx: -12, dy: -8, anchor: 'end' },
      { x: 1648, y: 1228, label: 'Henry / Pittsylvania VA (1777)', dx: -12, dy: 8, anchor: 'end' },
      { x: 1586, y: 1326, label: 'Greenville, SC (1791)', dx: 12, dy: 5, anchor: 'start' },
      { x: 1472, y: 1212, label: 'Warren Co., KY (1792–1816)', dx: -12, dy: 4, anchor: 'end' },
      { x: 1392, y: 1034, label: 'Chicago & Peoria, IL (1840–1911)', dx: 12, dy: -4, anchor: 'start' },
      { x: 1286, y: 1126, label: 'Putnam Co. MO & IA (1848)', dx: 12, dy: -6, anchor: 'start' },
      { x: 1245, y: 1308, label: 'Oklahoma (1900)', dx: 12, dy: 5, anchor: 'start' }
    ];
    for (var up = 0; up < usPins.length; up++) {
      var uPin = usPins[up];
      el('circle', { cx: uPin.x, cy: uPin.y, r: 5.5, fill: '#385848', stroke: '#f7eccb', 'stroke-width': 1.5 }, mig);
      txt(uPin.label, {
        x: uPin.x + uPin.dx, y: uPin.y + uPin.dy,
        'text-anchor': uPin.anchor, 'font-family': 'var(--font-body)', 'font-size': 14, 'font-weight': 700, fill: '#2b1d11'
      }, mig);
    }

    /* Panel III Landmass: Stylized California Coast & Interior Valleys */
    el('path', {
      d: 'M 2032 852 L 2292 852 L 2292 1085 L 2545 1418 L 2472 1546 Q 2350 1540 2258 1488 Q 2168 1405 2102 1302 Q 2046 1198 2032 1095 Z',
      fill: '#e2ca95', stroke: '#4b331c', 'stroke-width': 2.3, 'class': 'parchment-ink-wobble'
    }, mig);

    var caPins = [
      { x: 2116, y: 978, label: 'Upper Lake & Clear Lake (1870s–2011)', dx: 14, dy: -8, anchor: 'start' },
      { x: 2124, y: 1034, label: 'Napa Valley & Sonoma', dx: 14, dy: -4, anchor: 'start' },
      { x: 2212, y: 1068, label: 'Perkins / Sacramento (1917)', dx: 14, dy: 4, anchor: 'start' },
      { x: 2088, y: 1112, label: 'San Francisco (Potrero, North Beach)', dx: 14, dy: 6, anchor: 'start' },
      { x: 2118, y: 1144, label: 'Oakland (1920) & Colma / Redwood City', dx: 14, dy: 14, anchor: 'start' },
      { x: 2218, y: 1326, label: 'Santa Maria (1930)', dx: 14, dy: 5, anchor: 'start' }
    ];
    for (var cp = 0; cp < caPins.length; cp++) {
      var q = caPins[cp];
      el('circle', { cx: q.x, cy: q.y, r: 5.5, fill: '#8b2e1f', stroke: '#f7eccb', 'stroke-width': 1.5 }, mig);
      txt(q.label, {
        x: q.x + q.dx, y: q.y + q.dy,
        'text-anchor': q.anchor, 'font-family': 'var(--font-body)', 'font-size': 14.5, 'font-weight': 700, fill: '#2b1d11'
      }, mig);
    }

    /* Connecting Intercontinental Migration Routes across panels */
    el('path', {
      d: 'M 545 920 C 790 830, 1020 1120, 1685 1170',
      fill: 'none', stroke: '#3f5560', 'stroke-width': 2.2, 'stroke-dasharray': '8 6'
    }, mig);
    el('path', {
      d: 'M 730 1215 C 1180 1440, 1680 1380, 2088 1098',
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 2.2, 'stroke-dasharray': '8 6'
    }, mig);
    el('path', {
      d: 'M 1295 1138 C 1600 980, 1840 970, 2116 1002',
      fill: 'none', stroke: '#385848', 'stroke-width': 2.2, 'stroke-dasharray': '8 6'
    }, mig);
    txt('Atlantic Passages (1639–1925)  ·  Appalachian & Prairie Frontier (1777–1900)  ·  Overland to California', {
      x: 1460, y: 1686,
      'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 16.5, fill: '#3a2513'
    }, mig);

    /* 3. Upper-Left Archival Registry, Etymological Crest & Patriot Honor Roll (x: 240..2680, y: 1810..2500) */
    var herald = el('g', { id: 'heraldic-summary' }, decLayer);
    el('rect', {
      x: 240, y: 1810, width: 2440, height: 690, rx: 8,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.8,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, herald);
    el('rect', {
      x: 258, y: 1828, width: 2404, height: 654, rx: 4,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.4
    }, herald);

    /* Left column: Etymological Crest Shield (centered at x=470, y=2070) */
    var shield = el('g', { transform: 'translate(470, 2075)' }, herald);
    el('path', {
      d: 'M -86 -120 L 86 -120 L 86 14 Q 86 98 0 142 Q -86 98 -86 14 Z',
      fill: '#f5e8c5', stroke: '#3a2513', 'stroke-width': 3.2,
      'class': 'parchment-ink-wobble'
    }, shield);
    el('path', {
      d: 'M -70 -104 L 70 -104 L 70 10 Q 70 82 0 122 Q -70 82 -70 10 Z',
      fill: 'none', stroke: '#9c7420', 'stroke-width': 2
    }, shield);
    el('path', {
      d: 'M -70 -104 L 70 -104 L 70 -40 L -70 -40 Z',
      fill: '#8b2e1f', opacity: 0.9
    }, shield);
    el('polygon', {
      points: '0,-92 7,-76 22,-70 7,-64 0,-48 -7,-64 -22,-70 -7,-76',
      fill: '#f6df97'
    }, shield);
    el('path', {
      d: 'M -28 8 L 0 -18 L 28 8 L 28 38 L -28 38 Z',
      fill: '#9c7420', stroke: '#2b1d11', 'stroke-width': 1.8
    }, shield);
    el('path', {
      d: 'M -52 58 Q -25 44 0 58 Q 25 72 52 58 M -42 80 Q -20 68 0 80 Q 20 92 42 80',
      fill: 'none', stroke: '#3f5560', 'stroke-width': 3.2, 'stroke-linecap': 'round'
    }, shield);
    txt('CÀ DEL LAGO', {
      x: 0, y: 174, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 15.5, 'font-weight': 700, 'letter-spacing': '0.1em', fill: '#8b2e1f'
    }, shield);
    txt('Morphological Etymology Emblem', {
      x: 0, y: 198, 'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 14, fill: '#533820'
    }, shield);
    txt('"House of the Lake" (Pavia/Verona toponyms;', {
      x: 0, y: 222, 'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-size': 13.5, fill: '#6c4d2b'
    }, shield);
    txt('no attested medieval noble crest)', {
      x: 0, y: 242, 'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-size': 13.5, fill: '#6c4d2b'
    }, shield);
    txt('1798 Catasto: Franco Cadelago q. Pellegrino', {
      x: 0, y: 274, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 13.5, 'font-weight': 700, fill: '#2b1d11'
    }, shield);
    txt('Vico Largo di Prè / Fondaco n. 317, Genova', {
      x: 0, y: 294, 'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 13.5, fill: '#533820'
    }, shield);

    /* Vertical dividers inside Cartouche */
    el('line', { x1: 685, y1: 1862, x2: 685, y2: 2448, stroke: '#8d6c45', 'stroke-width': 1.4, 'stroke-dasharray': '5 6' }, herald);
    el('line', { x1: 1655, y1: 1862, x2: 1655, y2: 2448, stroke: '#8d6c45', 'stroke-width': 1.4, 'stroke-dasharray': '5 6' }, herald);

    /* Center column: Dynamic Archival Stats */
    var totalEntries = data.PEOPLE.length;
    var housesCount = 0;
    var individualsCount = 0;
    var primaryCount = 0;
    for (var pi = 0; pi < data.PEOPLE.length; pi++) {
      if (data.PEOPLE[pi].isHouse) housesCount++;
      else individualsCount++;
      if (data.PEOPLE[pi].confidence === 'verified-primary') primaryCount++;
    }
    txt('ARCHIVAL DOSSIER & DUAL-WING REGISTRY', {
      x: 725, y: 1882,
      'font-family': 'var(--font-display)', 'font-size': 19, 'font-weight': 700, 'letter-spacing': '0.06em', fill: '#8b2e1f'
    }, herald);
    var summaryLines = [
      totalEntries + ' Charted Entries (' + individualsCount + ' Individuals · ' + housesCount + ' Italian Houses)',
      data.UNIONS.length + ' Documented Unions · ' + data.ERAS.length + ' Historical Tiers (1171 – 2026)',
      primaryCount + ' Primary-Verified Records (Directories, Census & Vital Acts)',
      'Paternal Wing: 1928–63 SF Directories, 1798 Genoa Catasto & Bedonia',
      'Maternal Wing: WikiTree (Atkinson-3645, Ewing-7404, Phillips-63188)',
      'Upper Lake Cemetery (CA), Charles Parish Register (VA) & DAR/SAR Rolls',
      'Napa High \'66, Napa Music Directorships & Bay Area Obituaries'
    ];
    for (var si = 0; si < summaryLines.length; si++) {
      txt('• ' + summaryLines[si], {
        x: 725, y: 1938 + si * 66,
        'font-family': 'var(--font-body)', 'font-size': 18, fill: '#2b1d11'
      }, herald);
    }
    txt('Click any parchment plaque to inspect primary citations & trace lineage to Michael', {
      x: 725, y: 2436,
      'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 16.5, fill: '#6c4d2b'
    }, herald);

    /* Right column: Patriot & Historical Honor Roll */
    txt('NOTABLE ANCESTORS & PATRIOT ROLL', {
      x: 1695, y: 1882,
      'font-family': 'var(--font-display)', 'font-size': 19, 'font-weight': 700, 'letter-spacing': '0.06em', fill: '#8b2e1f'
    }, herald);
    var honorItems = [
      { title: '★ David Kirby (1738–1811)', desc: 'Revolutionary Patriot · DAR #A065495 · 1777 Henry Co. Oath & KY Grant' },
      { title: '★ Leonard Douthitt Tarrant (1713–1791)', desc: 'Revolutionary Patriot · DAR #A212262 · Guilford Courthouse Supply' },
      { title: '✒ Dr. Philip Atkinson, Ph.D. (1826–1898)', desc: 'Knox College Ph.D. \'84 · Author of Early Books on Electricity' },
      { title: '⚓ Henry Fayson Van Doveracke (b. 1626)', desc: 'French Huguenot Cooper · Normandy → York Co., Virginia' },
      { title: '❦ Cecile Marota & Helen Granelli Cadelago', desc: '106-Year SF Centenarian & 1944 Commerce HS / Wells Fargo' },
      { title: '♫ Harry Cadelago Jr. & Angela Zullinger', desc: 'Napa HS Music Director & Sac Philharmonic Dir. / SF Opera' }
    ];
    for (var hi = 0; hi < honorItems.length; hi++) {
      var hy = 1940 + hi * 82;
      txt(honorItems[hi].title, {
        x: 1695, y: hy,
        'font-family': 'var(--font-sc)', 'font-size': 17, 'font-weight': 700, fill: '#2b1d11'
      }, herald);
      txt(honorItems[hi].desc, {
        x: 1716, y: hy + 24,
        'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 15.5, fill: '#533820'
      }, herald);
    }

    /* Wing Headers comfortably positioned above Tier VII (bandTop=2760, card tops=2908) */
    txt('PATERNAL WING  ·  CADELAGO, DERI, GRANELLI, BONARDI & MAROTA', {
      x: 2040, y: 2852,
      'text-anchor': 'middle', 'font-family': 'var(--font-display)', 'font-size': 21, 'font-weight': 700, 'letter-spacing': '0.07em', fill: '#8b2e1f'
    }, decLayer);
    txt('MATERNAL WING  ·  PHILLIPS, EWING, ATKINSON & WILKS', {
      x: 5380, y: 2852,
      'text-anchor': 'middle', 'font-family': 'var(--font-display)', 'font-size': 21, 'font-weight': 700, 'letter-spacing': '0.07em', fill: '#385848'
    }, decLayer);

    /* 4. Lower-Left 16-Point Antique Compass Rose (cx: 480, cy: 4950, r: 162) */
    var compass = el('g', {
      id: 'compass-rose',
      transform: 'translate(480, 4950)',
      'class': 'parchment-ink-wobble'
    }, decLayer);
    el('circle', { cx: 0, cy: 0, r: 162, fill: '#eeddb6', opacity: 0.78, stroke: '#49301a', 'stroke-width': 2.5 }, compass);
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

    /* 5. Lower-Right Scribe's Legend & Colophon Cartouche (x: 7060..7760, y: 4720..5210) */
    var colophon = el('g', { id: 'scribe-legend' }, decLayer);
    el('rect', {
      x: 7060, y: 4720, width: 700, height: 490, rx: 6,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.6,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, colophon);
    el('rect', {
      x: 7076, y: 4736, width: 668, height: 458, rx: 3,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.2
    }, colophon);

    txt("SCRIBE'S LEGEND & KEY", {
      x: 7410, y: 4778,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 21,
      'font-weight': 700,
      fill: '#2b1d11'
    }, colophon);

    var legY = 4820;
    el('line', { x1: 7105, y1: legY, x2: 7185, y2: legY, stroke: '#2b1d11', 'stroke-width': 4.5 }, colophon);
    el('line', { x1: 7105, y1: legY, x2: 7185, y2: legY, stroke: '#8b2e1f', 'stroke-width': 1.5 }, colophon);
    txt('Direct Bloodline to Michael (Paternal & Maternal)', { x: 7205, y: legY + 5, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: 7105, y1: legY + 40, x2: 7185, y2: legY + 40, stroke: '#6a4b2c', 'stroke-width': 2.3 }, colophon);
    txt('Collateral Sibling / Cousin Branch', { x: 7205, y: legY + 45, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: 7105, y1: legY + 80, x2: 7185, y2: legY + 80, stroke: '#3f5560', 'stroke-width': 2.2, 'stroke-dasharray': '8 7' }, colophon);
    txt('Old-World Horizon (Italy → California)', { x: 7205, y: legY + 85, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: 7105, y1: legY + 120, x2: 7185, y2: legY + 120, stroke: '#8b2e1f', 'stroke-width': 2.2, 'stroke-dasharray': '5 6' }, colophon);
    txt('Archival Lead (Kinship Unconfirmed)', { x: 7205, y: legY + 125, 'font-size': 16.5, fill: '#8b2e1f' }, colophon);

    el('circle', { cx: 7145, cy: legY + 162, r: 11.5, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': 1.8 }, colophon);
    txt('Crimson Wax Seal · Direct Ancestor', { x: 7205, y: legY + 168, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: 7145, cy: legY + 202, r: 12.5, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': 2 }, colophon);
    el('polygon', { points: '7145,5013 7148,5020 7155,5020 7149,5024 7151,5031 7145,5027 7139,5031 7141,5024 7135,5020 7142,5020', fill: '#f6df97' }, colophon);
    txt('Gold-Star Seal · Revolutionary War Patriot', { x: 7205, y: legY + 208, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: 7138, cy: legY + 244, r: 8, fill: 'none', stroke: '#9c7420', 'stroke-width': 2.2 }, colophon);
    el('circle', { cx: 7152, cy: legY + 244, r: 8, fill: 'none', stroke: '#8b2e1f', 'stroke-width': 2.2 }, colophon);
    txt('Entwined Rings · Marriage / Union', { x: 7205, y: legY + 250, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: 7100, y1: 5106, x2: 7720, y2: 5106, stroke: '#7d5932', 'stroke-width': 1.2 }, colophon);
    txt('Strictly verified from public directories, censuses, obituaries', {
      x: 7410, y: 5138, 'text-anchor': 'middle', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
    }, colophon);
    txt('and parish/vital registries · Zero invented links or dates.', {
      x: 7410, y: 5162, 'text-anchor': 'middle', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
    }, colophon);
    txt('Anno Domini MMXXVI', {
      x: 7410, y: 5189, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 14, fill: '#8b2e1f', 'letter-spacing': '0.12em'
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
          'class': 'edge-path', 'data-from': edge.from, 'data-from-type': edge.fromType, 'data-to': edge.to, 'data-direct': 'true'
        }, branchLayer);
        el('path', {
          d: buildLeafPath(midX + 4, midY + 14, 42, 18),
          fill: '#486b56', stroke: '#2b1d11', 'stroke-width': 1.1, opacity: 0.9,
          'class': 'edge-path', 'data-from': edge.from, 'data-from-type': edge.fromType, 'data-to': edge.to, 'data-direct': 'true'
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
        el('circle', { cx: 0, cy: 0, r: p.isPatriot ? 12.5 : 10.5, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': p.isPatriot ? 2 : 1.5 }, sealG);
        if (p.isPatriot) {
          el('polygon', { points: '0,-8.5 2.4,-2.4 8.5,-2.4 3.6,1.6 5.4,7.8 0,4 -5.4,7.8 -3.6,1.6 -8.5,-2.4 -2.4,-2.4', fill: '#f6df97' }, sealG);
        } else {
          el('circle', { cx: 0, cy: 0, r: 6.5, fill: 'none', stroke: '#f3d89b', 'stroke-width': 0.9, opacity: 0.8 }, sealG);
        }
      } else if (p.confidence === 'archival-unconfirmed') {
        var qBadge = el('g', { transform: 'translate(' + (left + p.w - 19) + ',' + (top + 22) + ')' }, g);
        el('circle', { cx: 0, cy: 0, r: 9.5, fill: '#f6e7c3', stroke: '#8b2e1f', 'stroke-width': 1.4 }, qBadge);
        txt('?', {
          x: 0, y: 4, 'text-anchor': 'middle',
          'font-family': 'var(--font-display)', 'font-size': 13, 'font-weight': 700, fill: '#8b2e1f'
        }, qBadge);
      }

      /* Title text (always visible, wrapped safely inside card width) */
      var maxChars = p.isHouse ? 27 : (p.w >= 280 ? 23 : (p.w >= 245 ? 21 : 19));
      var titleLines = wrapLines(p.shortTitle || p.name, maxChars, 2);
      var titleYStart = titleLines.length === 1 ? (top + 43) : (top + 35);
      var lineStep = p.isProband ? 25 : 23;
      for (var tl = 0; tl < titleLines.length; tl++) {
        txt(titleLines[tl], {
          x: p.x,
          y: titleYStart + tl * lineStep,
          'text-anchor': 'middle',
          'font-family': p.isHouse ? 'var(--font-display)' : 'var(--font-sc)',
          'font-size': p.isProband ? 19 : (p.isHouse ? 17.5 : 16.5),
          'font-weight': 700,
          fill: p.isHouse ? '#263a44' : '#2b1d11',
          'class': p.isHouse ? 'node-house-title' : 'node-title-text'
        }, g);
      }

      /* Mid-zoom details: dates & place */
      var midBaseY = titleLines.length === 1 ? (top + 68) : (top + 81);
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

      var placeY = midBaseY + 19;
      txt(p.cardPlace || '', {
        x: p.x,
        y: placeY,
        'text-anchor': 'middle',
        'font-family': 'var(--font-body)',
        'font-style': 'italic',
        'font-size': 12.8,
        fill: '#533820',
        'class': 'lod-mid'
      }, g);

      /* Near-zoom detail: occupation / address / dossier prompt */
      var detailStr = p.cardDetail || '';
      var detailMaxChars = Math.max(28, Math.floor((p.w - 28) / 5.9));
      var detailLines = wrapLines(detailStr, detailMaxChars, 1);
      if (detailLines.length) {
        var detailY = Math.max(placeY + 20, top + p.h - 15);
        txt(detailLines[0], {
          x: p.x,
          y: detailY,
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

    svg.setAttribute('width', data.WORLD.width);
    svg.setAttribute('height', data.WORLD.height);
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
