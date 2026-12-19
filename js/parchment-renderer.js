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

    /* Subtle tiled paper-fiber grain overlay (lightweight 320x320 pattern for smooth 60fps zoom) */
    el('rect', {
      x: 0, y: 0, width: W, height: H,
      fill: 'url(#parchment-grain-pat)',
      opacity: 0.14
    }, bgLayer);

    /* Subtle cartographic rhumb lines radiating across the chart */
    var rhumbLayer = el('g', {
      stroke: '#6c4d2b',
      'stroke-width': 1,
      opacity: 0.12,
      'stroke-dasharray': '12 16'
    }, bgLayer);
    var angles = [-68, -52, -35, -18, 0, 16, 34];
    var compassY = H - 440;
    for (var a = 0; a < angles.length; a++) {
      var rad = (angles[a] * Math.PI) / 180;
      el('line', {
        x1: 480,
        y1: compassY,
        x2: 480 + Math.cos(rad) * 12400,
        y2: compassY + Math.sin(rad) * 12400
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
    var W = data.WORLD.width;
    var H = data.WORLD.height;
    var cxW = W / 2;
    var decLayer = el('g', { id: 'layer-decorations' }, svg);
    var defs = svg.querySelector('defs');

    /* 1. Top Center Title Banner (centered at W/2) */
    var bL = cxW - 1880;
    var bR = cxW + 1880;
    var banner = el('g', { 'class': 'parchment-ink-wobble' }, decLayer);
    el('path', {
      d: 'M ' + bL + ' 155 L ' + bR + ' 155 Q ' + (bR + 45) + ' 250 ' + bR + ' 345 L ' + bL + ' 345 Q ' + (bL - 45) + ' 250 ' + bL + ' 155 Z',
      fill: '#efe0b8',
      stroke: '#3a2513',
      'stroke-width': 3.4,
      filter: 'url(#soft-drop-shadow)'
    }, banner);
    el('path', {
      d: 'M ' + (bL + 22) + ' 170 L ' + (bR - 22) + ' 170 L ' + (bR - 22) + ' 330 L ' + (bL + 22) + ' 330 Z',
      fill: 'none',
      stroke: '#8b2e1f',
      'stroke-width': 1.5
    }, banner);
    /* Decorative ribbon tails */
    el('path', {
      d: 'M ' + bL + ' 184 L ' + (bL - 85) + ' 184 L ' + (bL - 50) + ' 250 L ' + (bL - 85) + ' 316 L ' + bL + ' 316',
      fill: '#e3cc98', stroke: '#3a2513', 'stroke-width': 2.2
    }, banner);
    el('path', {
      d: 'M ' + bR + ' 184 L ' + (bR + 85) + ' 184 L ' + (bR + 50) + ' 250 L ' + (bR + 85) + ' 316 L ' + bR + ' 316',
      fill: '#e3cc98', stroke: '#3a2513', 'stroke-width': 2.2
    }, banner);

    txt('Albero Genealogico · Cadelago & Phillips', {
      x: cxW, y: 226,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 48,
      'font-weight': 700,
      fill: '#2b1d11',
      'letter-spacing': '0.03em'
    }, decLayer);
    txt('Charted for Michael John Cadelago · Son of Harry Cadelago Jr. & Margery V. Phillips', {
      x: cxW, y: 274,
      'text-anchor': 'middle',
      'font-family': 'var(--font-script)',
      'font-size': 33,
      fill: '#8b2e1f'
    }, decLayer);
    txt('1171 Verona · 1626 Normandy · 1639 Virginia · 1758 Gloucs. · 1767 Pisa · 1896 Bedonia · Wales & Leeds · California · 2026', {
      x: cxW, y: 312,
      'text-anchor': 'middle',
      'font-family': 'var(--font-sc)',
      'font-size': 16.5,
      'letter-spacing': '0.07em',
      fill: '#533820'
    }, decLayer);

    /* 2. Upper-Left High-Precision Natural Earth Copperplate Carta Geografica (x: 240..2680, y: 620..1740) */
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
    txt('Copperplate Geographic Atlas (Natural Earth 1:50m) · Two Ancestral Hemispheres Converging in Northern California', {
      x: 1460, y: 716,
      'text-anchor': 'middle',
      'font-family': 'var(--font-body)',
      'font-style': 'italic',
      'font-size': 17,
      fill: '#6c4d2b'
    }, mig);

    var atlas = NS.ATLAS_DATA;
    var panelHeaders = [
      { x: 286, y: 742, w: 748, h: 900 },
      { x: 1086, y: 742, w: 748, h: 900 },
      { x: 1886, y: 742, w: 748, h: 900 }
    ];

    if (atlas && atlas.panels) {
      for (var pa = 0; pa < atlas.panels.length; pa++) {
        var ap = atlas.panels[pa];
        var ph = panelHeaders[pa];
        var bx = ap.box[0], by = ap.box[1], bw = ap.box[2], bh = ap.box[3];

        /* Outer panel frame */
        el('rect', {
          x: ph.x, y: ph.y, width: ph.w, height: ph.h, rx: 4,
          fill: '#f4e7c6', stroke: '#4d341c', 'stroke-width': 1.8
        }, mig);

        /* Panel title & subtitle */
        txt(ap.title, {
          x: ph.x + ph.w / 2, y: ph.y + 30,
          'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 16.5, 'font-weight': 700, fill: '#8b2e1f'
        }, mig);
        txt(ap.sub, {
          x: ph.x + ph.w / 2, y: ph.y + 51,
          'text-anchor': 'middle', 'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 14, fill: '#533820'
        }, mig);

        /* Per-panel clipPath inside <defs> */
        var clipId = 'clip-atlas-' + ap.id;
        var existingClip = svg.querySelector('#' + clipId);
        if (existingClip) existingClip.parentNode.removeChild(existingClip);
        var cp = el('clipPath', { id: clipId }, defs);
        el('rect', { x: bx, y: by, width: bw, height: bh }, cp);

        /* Sea-chart background inside neatline */
        var mapG = el('g', { 'clip-path': 'url(#' + clipId + ')' }, mig);
        el('rect', { x: bx, y: by, width: bw, height: bh, fill: 'url(#atlas-sea-grad)' }, mapG);

        /* Graticule lines */
        if (ap.graticule) {
          for (var vi = 0; vi < ap.graticule.v.length; vi++) {
            var gv = ap.graticule.v[vi];
            el('line', { x1: gv.x, y1: by, x2: gv.x, y2: by + bh, stroke: '#5a6b68', 'stroke-width': 0.7, opacity: 0.3 }, mapG);
          }
          for (var hi2 = 0; hi2 < ap.graticule.h.length; hi2++) {
            var gh = ap.graticule.h[hi2];
            el('line', { x1: bx, y1: gh.y, x2: bx + bw, y2: gh.y, stroke: '#5a6b68', 'stroke-width': 0.7, opacity: 0.3 }, mapG);
          }
        }

        /* Subtle Latin cartographic sea lettering */
        if (ap.seaLabel) {
          txt(ap.seaLabel.text, {
            x: ap.seaLabel.x, y: ap.seaLabel.y,
            'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-style': 'italic', 'font-size': 12.5,
            'letter-spacing': '0.26em', fill: '#4f6669', opacity: 0.56,
            transform: ap.seaLabel.rot ? ('rotate(' + ap.seaLabel.rot + ',' + ap.seaLabel.x + ',' + ap.seaLabel.y + ')') : null
          }, mapG);
        }
        if (ap.seaLabel2) {
          txt(ap.seaLabel2.text, {
            x: ap.seaLabel2.x, y: ap.seaLabel2.y,
            'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-style': 'italic', 'font-size': 11.5,
            'letter-spacing': '0.22em', fill: '#4f6669', opacity: 0.52,
            transform: ap.seaLabel2.rot ? ('rotate(' + ap.seaLabel2.rot + ',' + ap.seaLabel2.x + ',' + ap.seaLabel2.y + ')') : null
          }, mapG);
        }

        /* Coastal sea-ripple halos under landmasses */
        if (ap.contextLand) {
          el('path', { d: ap.contextLand, fill: 'none', stroke: '#4d666a', 'stroke-width': 4.5, opacity: 0.11, 'stroke-linejoin': 'round' }, mapG);
        }
        if (ap.otherStates) {
          el('path', { d: ap.otherStates, fill: 'none', stroke: '#4d666a', 'stroke-width': 4.5, opacity: 0.12, 'stroke-linejoin': 'round' }, mapG);
        }
        if (ap.focusLand) {
          el('path', { d: ap.focusLand, fill: 'none', stroke: '#496368', 'stroke-width': 6.5, opacity: 0.16, 'stroke-linejoin': 'round' }, mapG);
          el('path', { d: ap.focusLand, fill: 'none', stroke: '#496368', 'stroke-width': 2.8, opacity: 0.24, 'stroke-linejoin': 'round' }, mapG);
        }

        /* Context neighboring lands (soft parchment) */
        if (ap.contextLand) {
          el('path', { d: ap.contextLand, fill: '#ebe0be', stroke: '#8c724c', 'stroke-width': 0.95, 'stroke-linejoin': 'round' }, mapG);
        }
        if (ap.otherStates) {
          el('path', { d: ap.otherStates, fill: '#eadab3', stroke: '#8c724c', 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, mapG);
        }

        /* Highlighted Ancestral Homelands (warm antique gold-parchment) */
        if (ap.focusLand) {
          el('path', { d: ap.focusLand, fill: '#dfc386', stroke: '#3c2614', 'stroke-width': 1.45, 'stroke-linejoin': 'round' }, mapG);
        }

        /* Rivers */
        if (ap.rivers) {
          el('path', { d: ap.rivers, fill: 'none', stroke: '#5c787d', 'stroke-width': 1.0, opacity: 0.65, 'stroke-linecap': 'round' }, mapG);
        }

        /* Lakes & Inland Bays (Great Lakes, Clear Lake, Lake Tahoe, San Francisco Bay!) */
        if (ap.lakes) {
          el('path', { d: ap.lakes, fill: '#d6dfd0', stroke: '#4b6569', 'stroke-width': 0.95, 'stroke-linejoin': 'round' }, mapG);
        }
        if (ap.bays) {
          el('path', { d: ap.bays, fill: '#d6dfd0', stroke: '#3c2614', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, mapG);
        }

        /* Engraved mountain molehills */
        if (ap.mountains) {
          el('path', { d: ap.mountains, fill: '#c8a86a', 'fill-opacity': 0.32, stroke: '#6c4d2b', 'stroke-width': 1.15, 'stroke-linecap': 'round' }, mapG);
        }

        /* Miniature ocean compass star inside Panel I bottom-left sea */
        if (ap.id === 'p1') {
          var mc = el('g', { transform: 'translate(358, 1548)' }, mapG);
          el('circle', { cx: 0, cy: 0, r: 24, fill: '#f3e7c8', 'fill-opacity': 0.72, stroke: '#5a4024', 'stroke-width': 1.1 }, mc);
          el('polygon', { points: '0,-21 4,-4 21,0 4,4 0,21 -4,4 -21,0 -4,-4', fill: '#8b2e1f', stroke: '#2b1d11', 'stroke-width': 0.7 }, mc);
          el('polygon', { points: '0,-14 3,-3 14,0 3,3 0,14 -3,3 -14,0 -3,-3', fill: '#d4b168', transform: 'rotate(45)' }, mc);
          txt('N', { x: 0, y: -27, 'text-anchor': 'middle', 'font-family': 'var(--font-display)', 'font-size': 11, 'font-weight': 700, fill: '#8b2e1f' }, mc);
        }

        /* Copperplate Scale Bar tucked cleanly in bottom-right corner of each panel */
        if (ap.scalePx) {
          var sbW = Math.max(60, Math.min(130, ap.scalePx));
          var sbX = bx + bw - sbW - 18;
          var sbY = by + bh - 22;
          el('rect', { x: sbX - 6, y: sbY - 17, width: sbW + 12, height: 28, rx: 2, fill: '#f4e7c6', 'fill-opacity': 0.85, stroke: '#7d5f3b', 'stroke-width': 0.8 }, mapG);
          el('rect', { x: sbX, y: sbY, width: sbW, height: 5, fill: '#f4e7c6', stroke: '#3a2513', 'stroke-width': 0.9 }, mapG);
          el('rect', { x: sbX, y: sbY, width: sbW / 2, height: 5, fill: '#3a2513' }, mapG);
          txt(ap.scaleLabel, { x: sbX + sbW / 2, y: sbY - 4, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 10, 'font-weight': 700, fill: '#3a2513' }, mapG);
        }

        /* Exact Lat/Lon Pins + Ink Leader Lines + Haloed Callout Labels */
        for (var pi2 = 0; pi2 < ap.pins.length; pi2++) {
          var pn = ap.pins[pi2];
          /* Subtle leader line from geographic pin to callout label */
          if (pn.leader) {
            var endX = pn.anchor === 'end' ? pn.lx + 5 : pn.lx - 5;
            var endY = pn.ly - 4;
            el('line', {
              x1: pn.x, y1: pn.y, x2: endX, y2: endY,
              stroke: pn.color, 'stroke-width': 1.15, opacity: 0.78, 'stroke-dasharray': '3 2'
            }, mapG);
          }
          el('circle', { cx: pn.x, cy: pn.y, r: 4.8, fill: pn.color, stroke: '#fbf2d8', 'stroke-width': 1.5 }, mapG);
          txt(pn.label, {
            x: pn.lx, y: pn.ly,
            'text-anchor': pn.anchor, 'font-family': 'var(--font-body)', 'font-size': 13.8, 'font-weight': 700,
            fill: '#23160c', stroke: '#f4e7c6', 'stroke-width': 3.8, 'paint-order': 'stroke'
          }, mapG);
          if (pn.sub) {
            txt(pn.sub, {
              x: pn.lx, y: pn.ly + 19,
              'text-anchor': pn.anchor, 'font-family': 'var(--font-body)', 'font-style': 'italic', 'font-size': 11.8,
              fill: '#5a3d20', stroke: '#f4e7c6', 'stroke-width': 3.2, 'paint-order': 'stroke'
            }, mapG);
          }
        }

        /* Double Copperplate Neatline Frame + Degree Labels */
        el('rect', { x: bx, y: by, width: bw, height: bh, fill: 'none', stroke: '#3a2513', 'stroke-width': 2.0 }, mig);
        el('rect', { x: bx - 4, y: by - 4, width: bw + 8, height: bh + 8, fill: 'none', stroke: '#7a5a35', 'stroke-width': 0.9 }, mig);
        if (ap.graticule) {
          for (var vt = 0; vt < ap.graticule.v.length; vt++) {
            var tv = ap.graticule.v[vt];
            el('line', { x1: tv.x, y1: by, x2: tv.x, y2: by + 6, stroke: '#3a2513', 'stroke-width': 1.1 }, mig);
            el('line', { x1: tv.x, y1: by + bh - 6, x2: tv.x, y2: by + bh, stroke: '#3a2513', 'stroke-width': 1.1 }, mig);
            txt(tv.label, {
              x: tv.x, y: by + 16, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 9.8,
              fill: '#5c4123', stroke: '#f4e7c6', 'stroke-width': 2.5, 'paint-order': 'stroke'
            }, mig);
          }
          for (var ht = 0; ht < ap.graticule.h.length; ht++) {
            var th = ap.graticule.h[ht];
            el('line', { x1: bx, y1: th.y, x2: bx + 6, y2: th.y, stroke: '#3a2513', 'stroke-width': 1.1 }, mig);
            el('line', { x1: bx + bw - 6, y1: th.y, x2: bx + bw, y2: th.y, stroke: '#3a2513', 'stroke-width': 1.1 }, mig);
            txt(th.label, {
              x: bx + 10, y: th.y - 3, 'text-anchor': 'start', 'font-family': 'var(--font-sc)', 'font-size': 9.8,
              fill: '#5c4123', stroke: '#f4e7c6', 'stroke-width': 2.5, 'paint-order': 'stroke'
            }, mig);
          }
        }
      }

      /* Graceful Engraved Intercontinental Migration Connectors between Panels */
      var a = atlas.arcs;
      if (a) {
        /* Ireland / Normandy → Colonial Virginia (routed cleanly through upper corridor) */
        el('path', {
          d: 'M ' + a.ireland[0] + ' ' + a.ireland[1] + ' C 860 768, 1260 815, ' + a.virginia[0] + ' ' + a.virginia[1],
          fill: 'none', stroke: '#385848', 'stroke-width': 2.1, 'stroke-dasharray': '7 6', opacity: 0.72
        }, mig);
        /* Genova / Liguria → San Francisco (routed cleanly across lower sea margin) */
        el('path', {
          d: 'M ' + a.genova[0] + ' ' + a.genova[1] + ' C 1120 1665, 1780 1665, ' + a.sf[0] + ' ' + a.sf[1],
          fill: 'none', stroke: '#8b2e1f', 'stroke-width': 2.2, 'stroke-dasharray': '7 6', opacity: 0.78
        }, mig);
        /* Missouri / Heartland → Upper Lake, CA (routed smoothly across upper-mid gap) */
        el('path', {
          d: 'M ' + a.missouri[0] + ' ' + a.missouri[1] + ' C 1620 845, 1890 845, ' + a.upperlake[0] + ' ' + a.upperlake[1],
          fill: 'none', stroke: '#3f5560', 'stroke-width': 2.1, 'stroke-dasharray': '7 6', opacity: 0.74
        }, mig);
      }
    }

    txt('Atlantic Passages (1626–1925)  ·  Appalachian & Prairie Frontier (1777–1900)  ·  Overland & Sea Routes to California', {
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
      'Paternal Wing: SF Directories, 1909 La Bretagne, Pisa (1767) & Calabria',
      'Maternal Wing: UK GRO FreeBMD, Wales & Leeds (1758+), Prussia & Ohio',
      'Upper Lake Cemetery (CA), Charles Parish Register (VA) & DAR/SAR Rolls',
      'FamilySearch Civil Acts, 1956 War Bride Naturalization & Napa Archives'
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
      { title: '★ David Kirby & Leonard Tarrant (Rev. War)', desc: 'Revolutionary Patriots · DAR #A065495 (VA/KY) & #A212262 (SC)' },
      { title: '✒ Dr. Philip Atkinson, Ph.D. (1826–1898)', desc: 'Knox College Ph.D. \'84 · Author of Early Books on Electricity' },
      { title: '⚓ Henry Fayson Van Doveracke (b. 1626)', desc: 'French Huguenot Cooper · Normandy → York Co., Virginia' },
      { title: '✈ WWII Generation · Phillips, Ernie & Clara', desc: 'USAAF Aviator, Navy Photo Recon, WAC Pvt. & War Bride Sadie' },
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

    /* Wing Headers comfortably positioned above Tier IX (bandTop=3280, card tops=3467) */
    txt('PATERNAL WING  ·  CADELAGO, DERI, GRANELLI, BONARDI & MAROTA', {
      x: 2800, y: 3395,
      'text-anchor': 'middle', 'font-family': 'var(--font-display)', 'font-size': 21, 'font-weight': 700, 'letter-spacing': '0.07em', fill: '#8b2e1f'
    }, decLayer);
    txt('MATERNAL WING  ·  PHILLIPS, EWING, ATKINSON, MUELLER & WILKS', {
      x: 8400, y: 3395,
      'text-anchor': 'middle', 'font-family': 'var(--font-display)', 'font-size': 21, 'font-weight': 700, 'letter-spacing': '0.07em', fill: '#385848'
    }, decLayer);

    /* 4. Lower-Left 16-Point Antique Compass Rose (cx: 480, cy: H - 440) */
    var compass = el('g', {
      id: 'compass-rose',
      transform: 'translate(480, ' + (H - 440) + ')',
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

    /* 5. Lower-Right Scribe's Legend & Colophon Cartouche (anchored cleanly to bottom-right) */
    var lx0 = W - 940;
    var ly0 = H - 690;
    var colophon = el('g', { id: 'scribe-legend' }, decLayer);
    el('rect', {
      x: lx0, y: ly0, width: 700, height: 500, rx: 6,
      fill: '#eeddb6', stroke: '#3a2513', 'stroke-width': 2.6,
      'class': 'parchment-ink-wobble',
      filter: 'url(#soft-drop-shadow)'
    }, colophon);
    el('rect', {
      x: lx0 + 16, y: ly0 + 16, width: 668, height: 468, rx: 3,
      fill: 'none', stroke: '#8b2e1f', 'stroke-width': 1.2
    }, colophon);

    txt("SCRIBE'S LEGEND & KEY", {
      x: lx0 + 350, y: ly0 + 56,
      'text-anchor': 'middle',
      'font-family': 'var(--font-display)',
      'font-size': 21,
      'font-weight': 700,
      fill: '#2b1d11'
    }, colophon);

    var legY = ly0 + 96;
    el('line', { x1: lx0 + 45, y1: legY, x2: lx0 + 125, y2: legY, stroke: '#2b1d11', 'stroke-width': 4.5 }, colophon);
    el('line', { x1: lx0 + 45, y1: legY, x2: lx0 + 125, y2: legY, stroke: '#8b2e1f', 'stroke-width': 1.5 }, colophon);
    txt('Direct Bloodline to Michael (Paternal & Maternal)', { x: lx0 + 145, y: legY + 5, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: lx0 + 45, y1: legY + 38, x2: lx0 + 125, y2: legY + 38, stroke: '#6a4b2c', 'stroke-width': 2.3 }, colophon);
    txt('Collateral Sibling / Cousin Branch', { x: lx0 + 145, y: legY + 43, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: lx0 + 45, y1: legY + 76, x2: lx0 + 125, y2: legY + 76, stroke: '#3f5560', 'stroke-width': 2.2, 'stroke-dasharray': '8 7' }, colophon);
    txt('Old-World Horizon (Italy & UK → California)', { x: lx0 + 145, y: legY + 81, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: lx0 + 85, cy: legY + 116, r: 11, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': 1.8 }, colophon);
    txt('Crimson Wax Seal · Direct Ancestor', { x: lx0 + 145, y: legY + 121, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: lx0 + 85, cy: legY + 154, r: 12, fill: '#96281b', stroke: '#d5a94c', 'stroke-width': 2 }, colophon);
    var stCx = lx0 + 85, stCy = legY + 154;
    el('polygon', {
      points: stCx + ',' + (stCy - 9) + ' ' + (stCx + 3) + ',' + (stCy - 2) + ' ' + (stCx + 10) + ',' + (stCy - 2) + ' ' + (stCx + 4) + ',' + (stCy + 2) + ' ' + (stCx + 6) + ',' + (stCy + 9) + ' ' + stCx + ',' + (stCy + 5) + ' ' + (stCx - 6) + ',' + (stCy + 9) + ' ' + (stCx - 4) + ',' + (stCy + 2) + ' ' + (stCx - 10) + ',' + (stCy - 2) + ' ' + (stCx - 3) + ',' + (stCy - 2),
      fill: '#f6df97'
    }, colophon);
    txt('Gold-Star Seal · Revolutionary War Patriot', { x: lx0 + 145, y: legY + 159, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: lx0 + 85, cy: legY + 194, r: 12, fill: '#dfd0a8', stroke: '#9c7420', 'stroke-width': 2.2 }, colophon);
    el('circle', { cx: lx0 + 85, cy: legY + 194, r: 8.5, fill: 'none', stroke: '#3a2513', 'stroke-width': 1 }, colophon);
    txt('Sepia Medallion · Verified Family Portrait', { x: lx0 + 145, y: legY + 199, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('rect', { x: lx0 + 58, y: legY + 223, width: 54, height: 20, rx: 4, fill: '#9c7420', stroke: '#3a2513', 'stroke-width': 1 }, colophon);
    txt('PLATE', { x: lx0 + 85, y: legY + 237, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 10.5, 'font-weight': 700, fill: '#fbf2d8' }, colophon);
    txt('Archival Plate · Primary Will, Plaque or Book', { x: lx0 + 145, y: legY + 238, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('circle', { cx: lx0 + 78, cy: legY + 273, r: 8, fill: 'none', stroke: '#9c7420', 'stroke-width': 2.2 }, colophon);
    el('circle', { cx: lx0 + 92, cy: legY + 273, r: 8, fill: 'none', stroke: '#8b2e1f', 'stroke-width': 2.2 }, colophon);
    txt('Entwined Rings · Marriage / Union', { x: lx0 + 145, y: legY + 278, 'font-size': 16.5, fill: '#2b1d11' }, colophon);

    el('line', { x1: lx0 + 40, y1: ly0 + 398, x2: lx0 + 660, y2: ly0 + 398, stroke: '#7d5932', 'stroke-width': 1.2 }, colophon);
    txt('Strictly verified from public directories, censuses, obituaries', {
      x: lx0 + 350, y: ly0 + 428, 'text-anchor': 'middle', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
    }, colophon);
    txt('and parish/vital registries · Zero invented links or dates.', {
      x: lx0 + 350, y: ly0 + 452, 'text-anchor': 'middle', 'font-style': 'italic', 'font-size': 14.5, fill: '#533820'
    }, colophon);
    txt('Anno Domini MMXXVI', {
      x: lx0 + 350, y: ly0 + 477, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 14, fill: '#8b2e1f', 'letter-spacing': '0.12em'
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
        txt(edge.label || '? Archival Lead', {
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
    var defs = svg.querySelector('defs');

    for (var i = 0; i < data.PEOPLE.length; i++) {
      var p = data.PEOPLE[i];
      var left = p.x - p.w / 2;
      var top = p.y - p.h / 2;
      var hasPhoto = Boolean(p.photo);
      var hasRelic = Boolean(p.relicPhoto);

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

      /* Antique Sepia Oval Cameo Portrait on left of plaque (for verified human portraits) */
      var textCenterX = p.x;
      var textAvailW = p.w - 28;
      if (hasPhoto) {
        var pCx = left + 56;
        var pCy = top + p.h / 2 + 4;
        var pR = 40;
        var pClipId = 'clip-portrait-' + p.id;
        var oldPClip = svg.querySelector('#' + pClipId);
        if (oldPClip) oldPClip.parentNode.removeChild(oldPClip);
        var pcp = el('clipPath', { id: pClipId }, defs);
        el('circle', { cx: pCx, cy: pCy, r: pR }, pcp);

        /* Warm gilded mat ring */
        el('circle', { cx: pCx, cy: pCy, r: pR + 5, fill: '#e8d4a2', stroke: '#9c7420', 'stroke-width': 2.2 }, g);
        el('circle', { cx: pCx, cy: pCy, r: pR + 1.5, fill: '#d6be86', stroke: '#3a2513', 'stroke-width': 1.1 }, g);

        var imgEl = el('image', {
          href: p.photo,
          x: pCx - pR,
          y: pCy - pR,
          width: pR * 2,
          height: pR * 2,
          preserveAspectRatio: 'xMidYMid slice',
          'clip-path': 'url(#' + pClipId + ')',
          filter: 'url(#sepia-portrait)',
          'class': 'plaque-portrait-img'
        }, g);
        imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', p.photo);

        /* Inner delicate brass vignette ring */
        el('circle', { cx: pCx, cy: pCy, r: pR, fill: 'none', stroke: '#3a2513', 'stroke-width': 1.2, opacity: 0.72, 'pointer-events': 'none' }, g);

        /* Shift text block cleanly right of cameo */
        var textLeft = left + 108;
        var textRight = left + p.w - 14;
        textCenterX = (textLeft + textRight) / 2;
        textAvailW = textRight - textLeft;
      } else if (hasRelic) {
        /* Subtle antique brass Archival Plate badge neatly inside inner top-left corner (clears both outer border and title ascenders) */
        var rb = el('g', { transform: 'translate(' + (left + 12) + ',' + (top + 6) + ')' }, g);
        el('rect', { x: 0, y: 0, width: 46, height: 13, rx: 3, fill: '#9c7420', stroke: '#3a2513', 'stroke-width': 0.9, opacity: 0.94 }, rb);
        txt('PLATE', {
          x: 23, y: 9.8, 'text-anchor': 'middle', 'font-family': 'var(--font-sc)', 'font-size': 8.8, 'font-weight': 700, fill: '#fbf2d8', 'letter-spacing': '0.06em'
        }, rb);
      }

      /* Title text (always visible, wrapped safely inside card width) */
      var maxChars = hasPhoto
        ? Math.max(14, Math.floor(textAvailW / 9.8))
        : (p.isHouse ? 27 : (p.w >= 280 ? 23 : (p.w >= 245 ? 21 : 19)));
      var titleLines = wrapLines(p.shortTitle || p.name, maxChars, 2);
      var titleYStart = titleLines.length === 1 ? (top + 43) : (top + 35);
      var lineStep = p.isProband ? 25 : 23;
      for (var tl = 0; tl < titleLines.length; tl++) {
        txt(titleLines[tl], {
          x: textCenterX,
          y: titleYStart + tl * lineStep,
          'text-anchor': 'middle',
          'font-family': p.isHouse ? 'var(--font-display)' : 'var(--font-sc)',
          'font-size': p.isProband ? 19 : (hasPhoto ? 15.8 : (p.isHouse ? 17.5 : 16.5)),
          'font-weight': 700,
          fill: p.isHouse ? '#263a44' : '#2b1d11',
          'class': p.isHouse ? 'node-house-title' : 'node-title-text'
        }, g);
      }

      /* Mid-zoom details: dates & place */
      var midBaseY = titleLines.length === 1 ? (top + 68) : (top + 81);
      txt(p.cardDates || '', {
        x: textCenterX,
        y: midBaseY,
        'text-anchor': 'middle',
        'font-family': 'var(--font-body)',
        'font-size': hasPhoto ? 12.8 : 13.5,
        'font-weight': 700,
        fill: '#8b2e1f',
        'class': 'lod-mid'
      }, g);

      var placeY = midBaseY + 19;
      txt(p.cardPlace || '', {
        x: textCenterX,
        y: placeY,
        'text-anchor': 'middle',
        'font-family': 'var(--font-body)',
        'font-style': 'italic',
        'font-size': hasPhoto ? 12.2 : 12.8,
        fill: '#533820',
        'class': 'lod-mid'
      }, g);

      /* Near-zoom detail: occupation / address / dossier prompt */
      var detailStr = p.cardDetail || '';
      var detailMaxChars = Math.max(22, Math.floor(textAvailW / 6.0));
      var detailLines = wrapLines(detailStr, detailMaxChars, 1);
      if (detailLines.length) {
        var detailY = Math.max(placeY + 20, top + p.h - 15);
        txt(detailLines[0], {
          x: textCenterX,
          y: detailY,
          'text-anchor': 'middle',
          'font-family': 'var(--font-body)',
          'font-size': hasPhoto ? 11.4 : 11.8,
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
