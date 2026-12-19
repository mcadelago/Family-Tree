(function (global) {
  'use strict';

  var NS = (global.CadelagoTree = global.CadelagoTree || {});
  var STORAGE_KEY = 'cadelago_family_scribe_notes_v1';

  var CONFIDENCE_LABELS = {
    'verified-primary': 'Verified Primary Record',
    'verified-secondary': 'Verified Genealogy Archive',
    'archival-unconfirmed': 'Archival Lead · Kinship Unconfirmed',
    'surname-heritage': 'Old-World Surname Horizon'
  };

  function loadNotes() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function saveNotes(notesObj) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(notesObj));
      return true;
    } catch (err) {
      return false;
    }
  }

  function clearEl(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function escText(parent, tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    parent.appendChild(el);
    return el;
  }

  function init() {
    var data = NS.DATA;
    if (!data) return;

    var stageEl = document.getElementById('viewport-stage');
    var worldEl = document.getElementById('world-transform');
    var svgEl = document.getElementById('parchment-svg');
    var minimapEl = document.getElementById('minimap-svg');
    var zoomReadoutEl = document.getElementById('zoom-readout');

    var peopleById = NS.Renderer.renderParchment(svgEl, minimapEl, data);
    var notesStore = loadNotes();

    var selectedId = null;
    var activeLineageIds = null;
    var chronicleIdx = 0;
    var tourTimer = null;
    var searchHighlightIdx = -1;
    var searchMatches = [];

    /* Drawer DOM refs */
    var drawerEl = document.getElementById('dossier-drawer');
    var drawerCloseBtn = document.getElementById('dossier-close');
    var dossierConfidenceEl = document.getElementById('dossier-confidence');
    var dossierRoleEl = document.getElementById('dossier-role');
    var dossierNameEl = document.getElementById('dossier-name');
    var dossierSubmetaEl = document.getElementById('dossier-submeta');
    var dossierBodyEl = document.getElementById('dossier-body');
    var btnTraceLineage = document.getElementById('btn-trace-lineage');
    var btnFocusNode = document.getElementById('btn-focus-node');

    /* Lineage banner refs */
    var lineageBannerEl = document.getElementById('lineage-banner');
    var lineageTextEl = document.getElementById('lineage-banner-text');
    var btnClearLineage = document.getElementById('btn-clear-lineage');

    /* Search refs */
    var searchInput = document.getElementById('search-input');
    var searchClearBtn = document.getElementById('search-clear');
    var searchResultsEl = document.getElementById('search-results');

    /* Toolbar & zoom refs */
    var btnDirectOnly = document.getElementById('btn-direct-only');
    var btnWobble = document.getElementById('btn-wobble');
    var btnFitAll = document.getElementById('btn-fit-all');
    var btnCenterMichael = document.getElementById('btn-center-michael');
    var btnColophon = document.getElementById('btn-colophon');
    var btnZoomIn = document.getElementById('btn-zoom-in');
    var btnZoomOut = document.getElementById('btn-zoom-out');
    var btnZoomFit = document.getElementById('btn-zoom-fit');

    /* Minimap collapse */
    var minimapPanel = document.getElementById('minimap-panel');
    var btnToggleMinimap = document.getElementById('btn-toggle-minimap');

    /* Chronicle refs */
    var chronicleBar = document.getElementById('chronicle-bar');
    var chronicleYearEl = document.getElementById('chronicle-year');
    var chronicleTitleEl = document.getElementById('chronicle-title');
    var chronicleCaptionEl = document.getElementById('chronicle-caption');
    var chronicleStepBadgeEl = document.getElementById('chronicle-step-badge');
    var btnChroniclePrev = document.getElementById('btn-chronicle-prev');
    var btnChronicleNext = document.getElementById('btn-chronicle-next');
    var btnChroniclePlay = document.getElementById('btn-chronicle-play');
    var btnChronicleToggle = document.getElementById('btn-chronicle-toggle');

    /* Colophon modal refs */
    var colophonModal = document.getElementById('colophon-modal');
    var btnCloseColophon = document.getElementById('btn-close-colophon');
    var btnExportNotes = document.getElementById('btn-export-notes');
    var relicLightbox = document.getElementById('relic-lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxCredit = document.getElementById('lightbox-credit');
    var btnCloseLightbox = document.getElementById('btn-close-lightbox');

    function openLightbox(src, caption, credit) {
      if (!relicLightbox || !src) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption || 'Archival Plate';
      lightboxCaption.textContent = caption || '';
      lightboxCredit.textContent = credit ? ('Source: ' + credit) : '';
      relicLightbox.classList.add('open');
      relicLightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      if (!relicLightbox) return;
      relicLightbox.classList.remove('open');
      relicLightbox.setAttribute('aria-hidden', 'true');
    }

    if (btnCloseLightbox) {
      btnCloseLightbox.addEventListener('click', closeLightbox);
    }
    if (relicLightbox) {
      relicLightbox.addEventListener('click', function (e) {
        if (e.target === relicLightbox) closeLightbox();
      });
    }

    var viewport = NS.Viewport.createViewport({
      stageEl: stageEl,
      worldEl: worldEl,
      minimapEl: minimapEl,
      zoomReadoutEl: zoomReadoutEl,
      worldWidth: data.WORLD.width,
      worldHeight: data.WORLD.height,
      onCardTap: function (id) {
        selectPerson(id, true);
      },
      onStageTap: function () {
        closeDrawer();
      }
    });

    /* ---------------- Selection & Illuminated Dossier Drawer ---------------- */

    function updateSelectedNodeStyles() {
      var groups = svgEl.querySelectorAll('.node-group');
      for (var i = 0; i < groups.length; i++) {
        var g = groups[i];
        if (g.getAttribute('data-id') === selectedId) {
          g.classList.add('is-selected');
        } else {
          g.classList.remove('is-selected');
        }
      }
    }

    function openDrawerFor(person) {
      if (!person) return;

      dossierConfidenceEl.className = 'confidence-pill confidence-' + person.confidence;
      dossierConfidenceEl.textContent = CONFIDENCE_LABELS[person.confidence] || person.confidence;
      dossierRoleEl.textContent = person.role || '';
      dossierNameEl.textContent = person.name;

      var subParts = [];
      if (person.maidenName && person.name.indexOf(person.maidenName) === -1) {
        subParts.push('née ' + person.maidenName);
      }
      if (person.nicknames && person.nicknames.length) {
        subParts.push('Recorded as: ' + person.nicknames.join(', '));
      }
      dossierSubmetaEl.textContent = subParts.join(' · ');

      btnTraceLineage.style.display = person.id === 'michael-john-cadelago' ? 'inline-flex' : 'inline-flex';
      btnTraceLineage.textContent = person.id === 'michael-john-cadelago'
        ? '✦ Highlight Direct Bloodline'
        : '✦ Trace Lineage to Michael';

      clearEl(dossierBodyEl);

      /* Framed Antique Portrait Plate (if verified photo exists) */
      if (person.photo) {
        var fig = document.createElement('figure');
        fig.className = 'dossier-portrait-plate';
        var imgWrap = document.createElement('button');
        imgWrap.type = 'button';
        imgWrap.className = 'plate-zoom-btn';
        imgWrap.title = 'Click to view full-size portrait';
        var pImg = document.createElement('img');
        pImg.src = person.photo;
        pImg.alt = person.photoCaption || person.name;
        pImg.className = 'dossier-portrait-img';
        imgWrap.appendChild(pImg);
        imgWrap.addEventListener('click', function () {
          openLightbox(person.photo, person.photoCaption || person.name, person.photoCredit || '');
        });
        fig.appendChild(imgWrap);

        if (person.signaturePhoto) {
          var sigWrap = document.createElement('div');
          sigWrap.className = 'dossier-signature-wrap';
          var sigImg = document.createElement('img');
          sigImg.src = person.signaturePhoto;
          sigImg.alt = person.name + ' handwritten signature';
          sigImg.className = 'dossier-signature-img';
          sigWrap.appendChild(sigImg);
          fig.appendChild(sigWrap);
        }

        if (person.photoCaption || person.photoCredit) {
          var cap = document.createElement('figcaption');
          cap.className = 'plate-caption';
          if (person.photoCaption) escText(cap, 'span', 'plate-caption-main', person.photoCaption);
          if (person.photoCredit) escText(cap, 'span', 'plate-caption-credit', 'Archive: ' + person.photoCredit);
          fig.appendChild(cap);
        }
        dossierBodyEl.appendChild(fig);
      }

      /* Vitals Grid */
      var vitals = document.createElement('div');
      vitals.className = 'dossier-vitals';
      var vitalItems = [
        { lbl: 'Birth / Origin', val: person.birthDate || 'Not publicly indexed' },
        { lbl: 'Birthplace', val: person.birthPlace || 'Not publicly indexed' },
        { lbl: 'Passing / Status', val: person.deathDate || 'Living / Unrecorded' },
        { lbl: 'Key Places', val: person.deathPlace || person.cardPlace || 'United States / Europe' }
      ];
      for (var vi = 0; vi < vitalItems.length; vi++) {
        var item = document.createElement('div');
        item.className = 'vital-item';
        escText(item, 'span', 'vital-label', vitalItems[vi].lbl);
        escText(item, 'span', '', vitalItems[vi].val);
        vitals.appendChild(item);
      }
      dossierBodyEl.appendChild(vitals);

      /* Biography + Stories */
      var bioSec = document.createElement('div');
      bioSec.className = 'dossier-section';
      escText(bioSec, 'h3', '', person.isHouse ? 'Ancestral History & Etymology' : 'Chronicle & Biography');
      escText(bioSec, 'p', 'dossier-bio', person.bio);
      if (person.stories && person.stories.length) {
        for (var si = 0; si < person.stories.length; si++) {
          escText(bioSec, 'div', 'story-callout', person.stories[si]);
        }
      }
      dossierBodyEl.appendChild(bioSec);

      /* Occupations & Addresses */
      if ((person.occupations && person.occupations.length) || (person.addresses && person.addresses.length)) {
        var lifeSec = document.createElement('div');
        lifeSec.className = 'dossier-section';
        escText(lifeSec, 'h3', '', 'Vocations & Historical Addresses');
        var ul = document.createElement('ul');
        ul.className = 'fact-list';
        if (person.occupations) {
          for (var oi = 0; oi < person.occupations.length; oi++) {
            escText(ul, 'li', '', person.occupations[oi]);
          }
        }
        if (person.addresses) {
          for (var ai = 0; ai < person.addresses.length; ai++) {
            escText(ul, 'li', '', 'Residence / Site: ' + person.addresses[ai]);
          }
        }
        lifeSec.appendChild(ul);
        dossierBodyEl.appendChild(lifeSec);
      }

      /* Family Connections */
      var relGroups = [
        { label: person.isHouse ? 'Connected Pioneers:' : 'Parents / Origin:', ids: person.isHouse ? person.children : person.parents },
        { label: 'Spouse / Partner:', ids: person.spouses },
        { label: 'Siblings:', ids: person.siblings },
        { label: person.isHouse ? 'Descendants:' : 'Children:', ids: person.isHouse ? [] : person.children }
      ];
      var hasAnyRel = false;
      for (var rg = 0; rg < relGroups.length; rg++) {
        if (relGroups[rg].ids && relGroups[rg].ids.length) { hasAnyRel = true; break; }
      }
      if (hasAnyRel) {
        var relSec = document.createElement('div');
        relSec.className = 'dossier-section';
        escText(relSec, 'h3', '', 'Family Ties on the Parchment');
        var grid = document.createElement('div');
        grid.className = 'relatives-grid';

        for (var rgi = 0; rgi < relGroups.length; rgi++) {
          var grp = relGroups[rgi];
          if (!grp.ids || !grp.ids.length) continue;
          var row = document.createElement('div');
          row.className = 'rel-chips';
          escText(row, 'span', 'rel-group-label', grp.label);
          for (var ri = 0; ri < grp.ids.length; ri++) {
            var relPerson = peopleById[grp.ids[ri]];
            if (!relPerson) continue;
            var chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'rel-chip' + (relPerson.isDirectLine ? ' is-direct' : '');
            chip.textContent = relPerson.shortTitle || relPerson.name;
            (function (targetId) {
              chip.addEventListener('click', function () {
                selectPerson(targetId, true);
              });
            })(relPerson.id);
            row.appendChild(chip);
          }
          grid.appendChild(row);
        }
        relSec.appendChild(grid);
        dossierBodyEl.appendChild(relSec);
      }

      /* Primary Archival Relic Plates (Wills, Plaques, Historic Title Pages) */
      var relics = [];
      if (person.relicPhoto) {
        relics.push({ src: person.relicPhoto, caption: person.relicCaption || person.name, credit: person.relicCredit || '' });
      }
      if (person.relicPhoto2) {
        relics.push({ src: person.relicPhoto2, caption: person.relicCaption2 || person.name, credit: person.relicCredit2 || '' });
      }
      if (relics.length) {
        var relicSec = document.createElement('div');
        relicSec.className = 'dossier-section';
        escText(relicSec, 'h3', '', relics.length > 1 ? 'Primary Archival Plates & Documents' : 'Primary Archival Plate');
        for (var rli = 0; rli < relics.length; rli++) {
          (function (rl) {
            var rFig = document.createElement('figure');
            rFig.className = 'dossier-relic-plate';
            var rBtn = document.createElement('button');
            rBtn.type = 'button';
            rBtn.className = 'plate-zoom-btn';
            rBtn.title = 'Click to enlarge archival plate';
            var rImg = document.createElement('img');
            rImg.src = rl.src;
            rImg.alt = rl.caption;
            rImg.className = 'dossier-relic-img';
            rBtn.appendChild(rImg);
            rBtn.addEventListener('click', function () {
              openLightbox(rl.src, rl.caption, rl.credit);
            });
            rFig.appendChild(rBtn);
            var rCap = document.createElement('figcaption');
            rCap.className = 'plate-caption';
            escText(rCap, 'span', 'plate-caption-main', rl.caption);
            if (rl.credit) escText(rCap, 'span', 'plate-caption-credit', 'Source: ' + rl.credit + ' · Click plate to enlarge');
            rFig.appendChild(rCap);
            relicSec.appendChild(rFig);
          })(relics[rli]);
        }
        dossierBodyEl.appendChild(relicSec);
      }

      /* Primary Sources */
      if (person.sources && person.sources.length) {
        var srcSec = document.createElement('div');
        srcSec.className = 'dossier-section';
        escText(srcSec, 'h3', '', 'Archival Sources & Citations');
        for (var sci = 0; sci < person.sources.length; sci++) {
          var s = person.sources[sci];
          var box = document.createElement('div');
          box.className = 'source-item';
          escText(box, 'strong', '', s.label);
          escText(box, 'span', '', s.detail);
          srcSec.appendChild(box);
        }
        dossierBodyEl.appendChild(srcSec);
      }

      /* Next Archival Research Leads */
      if (person.researchLeads && person.researchLeads.length) {
        var leadSec = document.createElement('div');
        leadSec.className = 'dossier-section';
        escText(leadSec, 'h3', '', 'Next Archival Research Leads');
        var leadBox = document.createElement('div');
        leadBox.className = 'lead-box';
        var lul = document.createElement('ul');
        lul.className = 'fact-list';
        for (var li = 0; li < person.researchLeads.length; li++) {
          escText(lul, 'li', '', person.researchLeads[li]);
        }
        leadBox.appendChild(lul);
        leadSec.appendChild(leadBox);
        dossierBodyEl.appendChild(leadSec);
      }

      /* Private Scribe's Margin Note */
      var noteSec = document.createElement('div');
      noteSec.className = 'dossier-section';
      escText(noteSec, 'h3', '', "Scribe's Margin Note (Saved Locally)");
      var ta = document.createElement('textarea');
      ta.className = 'margin-note-area';
      ta.placeholder = 'Record family stories, exact dates, or maternal-line notes for ' + (person.shortTitle || person.name) + '…';
      ta.value = notesStore[person.id] || '';
      var noteStatus = document.createElement('div');
      noteStatus.className = 'note-save-status';
      if (notesStore[person.id]) {
        noteStatus.textContent = 'Saved in this browser.';
      }
      ta.addEventListener('input', function () {
        var val = ta.value.trim();
        if (val) notesStore[person.id] = val;
        else delete notesStore[person.id];
        var ok = saveNotes(notesStore);
        noteStatus.textContent = ok ? (val ? 'Margin note inscribed locally.' : 'Note cleared.') : 'Unable to access browser storage.';
      });
      noteSec.appendChild(ta);
      noteSec.appendChild(noteStatus);
      dossierBodyEl.appendChild(noteSec);

      drawerEl.classList.add('open');
      drawerEl.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
      selectedId = null;
      updateSelectedNodeStyles();
      drawerEl.classList.remove('open');
      drawerEl.setAttribute('aria-hidden', 'true');
    }

    function selectPerson(id, shouldFly) {
      var person = peopleById[id];
      if (!person) return;
      selectedId = id;
      updateSelectedNodeStyles();
      openDrawerFor(person);

      if (shouldFly) {
        var targetScale = Math.max(viewport.getState().scale, 0.96);
        /* Offset slightly left when desktop drawer is open so card stays clearly visible */
        var drawerOffsetWorld = (global.innerWidth > 900) ? (190 / targetScale) : 0;
        viewport.flyTo(person.x + drawerOffsetWorld, person.y, targetScale, 620);
      }
    }

    /* ---------------- Lineage Path Tracer ---------------- */

    function buildUndirectedGraph() {
      var adj = {};
      function addLink(a, b) {
        if (!a || !b) return;
        adj[a] = adj[a] || [];
        adj[b] = adj[b] || [];
        if (adj[a].indexOf(b) === -1) adj[a].push(b);
        if (adj[b].indexOf(a) === -1) adj[b].push(a);
      }
      for (var i = 0; i < data.PEOPLE.length; i++) {
        var p = data.PEOPLE[i];
        var lists = [p.parents || [], p.children || [], p.spouses || []];
        for (var li = 0; li < lists.length; li++) {
          for (var j = 0; j < lists[li].length; j++) {
            addLink(p.id, lists[li][j]);
          }
        }
      }
      return adj;
    }

    function findShortestPath(startId, goalId) {
      if (startId === goalId) return [startId];
      var adj = buildUndirectedGraph();
      var queue = [[startId]];
      var visited = {};
      visited[startId] = true;

      while (queue.length) {
        var path = queue.shift();
        var tail = path[path.length - 1];
        var neighbors = adj[tail] || [];
        for (var i = 0; i < neighbors.length; i++) {
          var nxt = neighbors[i];
          if (visited[nxt]) continue;
          var nextPath = path.concat([nxt]);
          if (nxt === goalId) return nextPath;
          visited[nxt] = true;
          queue.push(nextPath);
        }
      }
      return null;
    }

    function applyLineageHighlight(nodeIdsSet, summaryText) {
      activeLineageIds = nodeIdsSet;
      svgEl.classList.add('lineage-tracing');

      var nodeGroups = svgEl.querySelectorAll('.node-group');
      for (var i = 0; i < nodeGroups.length; i++) {
        var nid = nodeGroups[i].getAttribute('data-id');
        nodeGroups[i].classList.toggle('is-lineage', !!nodeIdsSet[nid]);
      }

      var unionById = {};
      for (var ui = 0; ui < data.UNIONS.length; ui++) {
        unionById[data.UNIONS[ui].id] = data.UNIONS[ui];
      }

      var unionKnots = svgEl.querySelectorAll('.union-knot');
      for (var uk = 0; uk < unionKnots.length; uk++) {
        var uid = unionKnots[uk].getAttribute('data-union-id');
        var u = unionById[uid];
        var activeU = u && nodeIdsSet[u.p1] && nodeIdsSet[u.p2];
        unionKnots[uk].classList.toggle('is-lineage', !!activeU);
      }

      var edgePaths = svgEl.querySelectorAll('.edge-path');
      for (var ei = 0; ei < edgePaths.length; ei++) {
        var ep = edgePaths[ei];
        var fromId = ep.getAttribute('data-from');
        var fromType = ep.getAttribute('data-from-type');
        var toId = ep.getAttribute('data-to');
        var activeE = false;
        if (nodeIdsSet[toId]) {
          if (fromType === 'union') {
            var uu = unionById[fromId];
            activeE = !!(uu && (nodeIdsSet[uu.p1] || nodeIdsSet[uu.p2]));
          } else {
            activeE = !!nodeIdsSet[fromId];
          }
        }
        ep.classList.toggle('is-lineage', activeE);
      }

      lineageTextEl.textContent = summaryText;
      lineageBannerEl.classList.add('visible');
    }

    function clearLineageHighlight() {
      activeLineageIds = null;
      svgEl.classList.remove('lineage-tracing');
      var els = svgEl.querySelectorAll('.is-lineage');
      for (var i = 0; i < els.length; i++) els[i].classList.remove('is-lineage');
      lineageBannerEl.classList.remove('visible');
    }

    function traceSelectedToMichael() {
      if (!selectedId) return;
      var person = peopleById[selectedId];
      if (!person) return;

      if (selectedId === 'michael-john-cadelago') {
        var directSet = {};
        var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (var i = 0; i < data.PEOPLE.length; i++) {
          var p = data.PEOPLE[i];
          if (p.isDirectLine) {
            directSet[p.id] = true;
            minX = Math.min(minX, p.x - p.w / 2);
            maxX = Math.max(maxX, p.x + p.w / 2);
            minY = Math.min(minY, p.y - p.h / 2);
            maxY = Math.max(maxY, p.y + p.h / 2);
          }
        }
        applyLineageHighlight(directSet, 'Showing Michael John Cadelago\'s Direct Ancestral Bloodline (Italy, Wales, England, Prussia, Ireland, Normandy & Colonial Virginia → California)');
        viewport.fitBounds({ minX: minX, maxX: maxX, minY: minY, maxY: maxY }, 70, 720);
        return;
      }

      var path = findShortestPath(selectedId, 'michael-john-cadelago');
      if (!path) return;

      var set = {};
      var pMinX = Infinity, pMaxX = -Infinity, pMinY = Infinity, pMaxY = -Infinity;
      for (var k = 0; k < path.length; k++) {
        set[path[k]] = true;
        var nd = peopleById[path[k]];
        if (nd) {
          pMinX = Math.min(pMinX, nd.x - nd.w / 2);
          pMaxX = Math.max(pMaxX, nd.x + nd.w / 2);
          pMinY = Math.min(pMinY, nd.y - nd.h / 2);
          pMaxY = Math.max(pMaxY, nd.y + nd.h / 2);
        }
      }
      var stepsCount = Math.max(1, path.length - 1);
      applyLineageHighlight(
        set,
        'Lineage Path: ' + (person.shortTitle || person.name) + ' → Michael John Cadelago (' + stepsCount + ' link' + (stepsCount === 1 ? '' : 's') + ')'
      );
      viewport.fitBounds({ minX: pMinX, maxX: pMaxX, minY: pMinY, maxY: pMaxY }, 90, 720);
    }

    /* ---------------- Fuzzy Search ---------------- */

    function scorePerson(p, q) {
      var query = q.toLowerCase().trim();
      if (!query) return 0;
      var hayName = (p.name + ' ' + (p.shortTitle || '') + ' ' + (p.maidenName || '') + ' ' + (p.nicknames || []).join(' ')).toLowerCase();
      var hayPlace = ((p.birthPlace || '') + ' ' + (p.deathPlace || '') + ' ' + (p.addresses || []).join(' ')).toLowerCase();
      var hayRest = ((p.role || '') + ' ' + (p.cardDates || '') + ' ' + (p.occupations || []).join(' ') + ' ' + (p.bio || '')).toLowerCase();

      if (hayName.indexOf(query) === 0) return 120;
      if (hayName.indexOf(query) !== -1) return 90;
      if (hayPlace.indexOf(query) !== -1) return 60;
      if (hayRest.indexOf(query) !== -1) return 35;

      /* Multi-word token match */
      var tokens = query.split(/\s+/);
      if (tokens.length > 1) {
        var combined = hayName + ' ' + hayPlace + ' ' + hayRest;
        var allHit = true;
        for (var i = 0; i < tokens.length; i++) {
          if (combined.indexOf(tokens[i]) === -1) { allHit = false; break; }
        }
        if (allHit) return 50;
      }
      return 0;
    }

    function renderSearchResults(q) {
      clearEl(searchResultsEl);
      searchHighlightIdx = -1;
      searchMatches = [];

      var trimmed = q.trim();
      searchClearBtn.classList.toggle('visible', trimmed.length > 0);
      if (!trimmed) {
        searchResultsEl.classList.remove('open');
        return;
      }

      var scored = [];
      for (var i = 0; i < data.PEOPLE.length; i++) {
        var s = scorePerson(data.PEOPLE[i], trimmed);
        if (s > 0) scored.push({ person: data.PEOPLE[i], score: s });
      }
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return (b.person.isDirectLine ? 1 : 0) - (a.person.isDirectLine ? 1 : 0);
      });

      searchMatches = scored.slice(0, 12);
      if (!searchMatches.length) {
        var empty = document.createElement('div');
        empty.className = 'search-item';
        escText(empty, 'div', 'search-item-sub', 'No parchment entries match "' + trimmed + '".');
        searchResultsEl.appendChild(empty);
        searchResultsEl.classList.add('open');
        return;
      }

      for (var m = 0; m < searchMatches.length; m++) {
        var p = searchMatches[m].person;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-item';

        var topRow = document.createElement('div');
        topRow.className = 'search-item-title';
        escText(topRow, 'span', '', p.name);
        if (p.isProband) {
          escText(topRow, 'span', 'search-badge', 'Proband');
        } else if (p.isDirectLine) {
          escText(topRow, 'span', 'search-badge', 'Direct Line');
        } else if (p.isHouse) {
          escText(topRow, 'span', 'search-badge', 'Origin');
        }
        btn.appendChild(topRow);
        escText(btn, 'div', 'search-item-sub', (p.cardDates || '') + (p.cardPlace ? ' · ' + p.cardPlace : ''));

        (function (personId) {
          btn.addEventListener('click', function () {
            searchResultsEl.classList.remove('open');
            selectPerson(personId, true);
          });
        })(p.id);

        searchResultsEl.appendChild(btn);
      }
      searchResultsEl.classList.add('open');
    }

    searchInput.addEventListener('input', function () {
      renderSearchResults(searchInput.value);
    });

    searchInput.addEventListener('focus', function () {
      if (searchInput.value.trim()) renderSearchResults(searchInput.value);
    });

    searchInput.addEventListener('keydown', function (e) {
      var items = searchResultsEl.querySelectorAll('button.search-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        searchHighlightIdx = (searchHighlightIdx + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        searchHighlightIdx = (searchHighlightIdx - 1 + items.length) % items.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        var pick = searchHighlightIdx >= 0 ? searchMatches[searchHighlightIdx] : searchMatches[0];
        if (pick) {
          searchResultsEl.classList.remove('open');
          selectPerson(pick.person.id, true);
        }
        return;
      } else {
        return;
      }
      for (var i = 0; i < items.length; i++) {
        items[i].classList.toggle('active', i === searchHighlightIdx);
      }
    });

    searchClearBtn.addEventListener('click', function () {
      searchInput.value = '';
      renderSearchResults('');
      searchInput.focus();
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-wrap')) {
        searchResultsEl.classList.remove('open');
      }
    });

    /* ---------------- Chronicle Guided Tour ---------------- */

    function renderChronicleStep(fly) {
      var ch = data.CHRONICLE[chronicleIdx];
      if (!ch) return;
      chronicleStepBadgeEl.textContent = 'Chronicle ' + ch.step + ' / ' + data.CHRONICLE.length;
      chronicleYearEl.textContent = ch.year;
      chronicleTitleEl.textContent = ch.title;
      chronicleCaptionEl.textContent = ch.caption;

      if (fly) {
        selectedId = ch.targetId;
        updateSelectedNodeStyles();
        viewport.flyTo(ch.x, ch.y, ch.scale, 850);
      }
    }

    function stopAutoTour() {
      if (tourTimer) {
        clearInterval(tourTimer);
        tourTimer = null;
      }
      btnChroniclePlay.classList.remove('is-active');
      btnChroniclePlay.textContent = '▶ Play';
    }

    btnChroniclePrev.addEventListener('click', function () {
      stopAutoTour();
      chronicleIdx = (chronicleIdx - 1 + data.CHRONICLE.length) % data.CHRONICLE.length;
      renderChronicleStep(true);
    });

    btnChronicleNext.addEventListener('click', function () {
      stopAutoTour();
      chronicleIdx = (chronicleIdx + 1) % data.CHRONICLE.length;
      renderChronicleStep(true);
    });

    btnChroniclePlay.addEventListener('click', function () {
      if (tourTimer) {
        stopAutoTour();
      } else {
        chronicleBar.classList.remove('is-collapsed');
        btnChronicleToggle.textContent = 'Hide';
        btnChroniclePlay.classList.add('is-active');
        btnChroniclePlay.textContent = '❚❚ Pause';
        renderChronicleStep(true);
        tourTimer = setInterval(function () {
          chronicleIdx = (chronicleIdx + 1) % data.CHRONICLE.length;
          renderChronicleStep(true);
        }, 5200);
      }
    });

    btnChronicleToggle.addEventListener('click', function () {
      var collapsed = chronicleBar.classList.toggle('is-collapsed');
      btnChronicleToggle.textContent = collapsed ? 'Show' : 'Hide';
    });

    /* ---------------- HUD Controls & Keyboard ---------------- */

    drawerCloseBtn.addEventListener('click', closeDrawer);
    btnTraceLineage.addEventListener('click', traceSelectedToMichael);
    btnFocusNode.addEventListener('click', function () {
      if (!selectedId) return;
      var p = peopleById[selectedId];
      if (p) {
        var s = Math.max(viewport.getState().scale, 1.05);
        var offset = (global.innerWidth > 900) ? (190 / s) : 0;
        viewport.flyTo(p.x + offset, p.y, s, 540);
      }
    });
    btnClearLineage.addEventListener('click', clearLineageHighlight);

    btnDirectOnly.addEventListener('click', function () {
      var on = svgEl.classList.toggle('direct-only');
      btnDirectOnly.classList.toggle('is-active', on);
    });

    btnWobble.addEventListener('click', function () {
      var noWobble = svgEl.classList.toggle('no-wobble');
      btnWobble.classList.toggle('is-active', !noWobble);
    });

    btnFitAll.addEventListener('click', function () {
      stopAutoTour();
      viewport.fitWorld(720);
    });

    btnZoomFit.addEventListener('click', function () {
      stopAutoTour();
      viewport.fitWorld(720);
    });

    btnCenterMichael.addEventListener('click', function () {
      stopAutoTour();
      selectPerson('michael-john-cadelago', true);
    });

    btnZoomIn.addEventListener('click', function () {
      viewport.zoomBy(1.32);
    });

    btnZoomOut.addEventListener('click', function () {
      viewport.zoomBy(1 / 1.32);
    });

    if (btnToggleMinimap) {
      btnToggleMinimap.addEventListener('click', function () {
        var col = minimapPanel.classList.toggle('is-collapsed');
        btnToggleMinimap.textContent = col ? 'Show' : 'Hide';
      });
    }

    /* Colophon Modal & Export Notes */
    function openColophon() {
      colophonModal.classList.add('open');
      colophonModal.setAttribute('aria-hidden', 'false');
    }
    function closeColophon() {
      colophonModal.classList.remove('open');
      colophonModal.setAttribute('aria-hidden', 'true');
    }

    btnColophon.addEventListener('click', openColophon);
    btnCloseColophon.addEventListener('click', closeColophon);
    colophonModal.addEventListener('click', function (e) {
      if (e.target === colophonModal) closeColophon();
    });

    btnExportNotes.addEventListener('click', function () {
      var payload = {
        exportedAt: new Date().toISOString(),
        chartTitle: 'Cadelago Family Parchment (Michael John Cadelago)',
        notes: loadNotes()
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'cadelago-scribe-notes.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    /* SVG keyboard activation for accessibility */
    svgEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var g = e.target.closest && e.target.closest('.node-group');
        if (g) {
          e.preventDefault();
          selectPerson(g.getAttribute('data-id'), true);
        }
      }
    });

    global.addEventListener('keydown', function (e) {
      var tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea';

      if (e.key === 'Escape') {
        if (relicLightbox && relicLightbox.classList.contains('open')) {
          closeLightbox();
        } else if (colophonModal.classList.contains('open')) {
          closeColophon();
        } else if (searchResultsEl.classList.contains('open')) {
          searchResultsEl.classList.remove('open');
          searchInput.blur();
        } else if (drawerEl.classList.contains('open')) {
          closeDrawer();
        } else if (activeLineageIds) {
          clearLineageHighlight();
        }
        return;
      }

      if (typing) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === '0') {
        e.preventDefault();
        viewport.fitWorld(680);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        selectPerson('michael-john-cadelago', true);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        viewport.zoomBy(1.28);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        viewport.zoomBy(1 / 1.28);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        viewport.panBy(110, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        viewport.panBy(-110, 0);
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        viewport.panBy(0, 110);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        viewport.panBy(0, -110);
      }
    });

    /* ---------------- Initial Framing ---------------- */

    renderChronicleStep(false);
    /* Start framing Michael, siblings (with cameo portraits), BOTH parents (Harry Jr. & Margery V. Phillips), and both grandparent lines */
    viewport.fitBounds({
      minX: 4060,
      maxX: 8060,
      minY: 4460,
      maxY: 6060
    }, 64, 0);
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
