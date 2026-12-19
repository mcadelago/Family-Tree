#!/usr/bin/env python3
"""
End-to-end Playwright Chromium UI, SVG Typography & Visual Screenshot QA runner
for The Cadelago & Phillips Family Parchment.

Can run against a local checkout (spins up an ephemeral 127.0.0.1 HTTP server)
or against the live GitHub Pages URL via --url.
"""
import argparse
import http.server
import json
import os
import socketserver
import sys
import threading
import time
import urllib.parse

from playwright.sync_api import sync_playwright

DEFAULT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_local_server(root_dir):
    def make_handler(*args, **kwargs):
        return QuietHandler(*args, directory=root_dir, **kwargs)

    httpd = socketserver.TCPServer(("127.0.0.1", 0), make_handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, f"http://127.0.0.1:{port}/index.html"


def shot(page, out_dir, name):
    if not out_dir:
        return
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, name)
    page.screenshot(path=path, full_page=False)
    print(f"  [shot] {path}")


def audit_svg_bboxes(page):
    """Inspect real rendered SVG getBBox() for every plaque and decorative cartouche."""
    return page.evaluate("""() => {
      const svg = document.getElementById('parchment-svg');
      const stage = document.getElementById('viewport-stage');
      const prevCls = stage.className;
      stage.classList.remove('zoom-far', 'zoom-mid', 'zoom-near');
      stage.classList.add('zoom-near');

      const plaqueIssues = [];
      const nodes = svg.querySelectorAll('.node-group');
      for (const g of nodes) {
        const id = g.getAttribute('data-id');
        const rect = g.querySelector('.plaque-bg');
        if (!rect) continue;
        const rx = parseFloat(rect.getAttribute('x'));
        const ry = parseFloat(rect.getAttribute('y'));
        const rw = parseFloat(rect.getAttribute('width'));
        const rh = parseFloat(rect.getAttribute('height'));
        const rRight = rx + rw;
        const rBottom = ry + rh;

        const ctm = g.getCTM();
        const texts = Array.from(g.querySelectorAll('text'));
        const boxes = [];
        for (const t of texts) {
          if (!t.textContent || !t.textContent.trim()) continue;
          const b0 = t.getBBox();
          if (b0.width === 0 && b0.height === 0) continue;
          const tctm = t.getCTM();
          const relM = ctm.inverse().multiply(tctm);
          const p1 = new DOMPoint(b0.x, b0.y).matrixTransform(relM);
          const p2 = new DOMPoint(b0.x + b0.width, b0.y + b0.height).matrixTransform(relM);
          const b = {
            x: Math.min(p1.x, p2.x),
            y: Math.min(p1.y, p2.y),
            right: Math.max(p1.x, p2.x),
            bottom: Math.max(p1.y, p2.y)
          };
          boxes.push({ text: t.textContent, ...b });
          if (b.x < rx + 6 || b.right > rRight - 6 || b.y < ry + 6 || b.bottom > rBottom - 4) {
            plaqueIssues.push({
              node: id,
              type: 'plaque-clip',
              text: t.textContent,
              textBox: [Math.round(b.x), Math.round(b.y), Math.round(b.right), Math.round(b.bottom)],
              rectBox: [Math.round(rx), Math.round(ry), Math.round(rRight), Math.round(rBottom)]
            });
          }
          const pImg = g.querySelector('image.plaque-portrait-img');
          if (pImg) {
            const pb = pImg.getBBox();
            if (b.x < pb.x + pb.width + 4 && b.right > pb.x - 4 && b.y < pb.y + pb.height + 4 && b.bottom > pb.y - 4) {
              plaqueIssues.push({
                node: id,
                type: 'plaque-portrait-overlap',
                text: t.textContent,
                textBox: [Math.round(b.x), Math.round(b.y), Math.round(b.right), Math.round(b.bottom)],
                portraitBox: [Math.round(pb.x), Math.round(pb.y), Math.round(pb.x + pb.width), Math.round(pb.y + pb.height)]
              });
            }
          }
        }
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i], b = boxes[j];
            if (a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y) {
              plaqueIssues.push({
                node: id,
                type: 'plaque-text-overlap',
                t1: a.text,
                t2: b.text
              });
            }
          }
        }
      }

      const cartoucheIssues = [];
      for (const cid of ['migration-vignette', 'heraldic-summary', 'scribe-legend']) {
        const cg = document.getElementById(cid);
        if (!cg) continue;
        const outer = cg.querySelector('rect');
        const ox = parseFloat(outer.getAttribute('x'));
        const oy = parseFloat(outer.getAttribute('y'));
        const ow = parseFloat(outer.getAttribute('width'));
        const oh = parseFloat(outer.getAttribute('height'));
        const ctm = cg.getCTM();

        const tBoxes = [];
        for (const t of cg.querySelectorAll('text')) {
          if (!t.textContent || !t.textContent.trim()) continue;
          const b = t.getBBox();
          const tctm = t.getCTM();
          // Convert text bbox to cartouche local coordinates via inverse(cg.getCTM()) * t.getCTM()
          const relM = ctm.inverse().multiply(tctm);
          const p1 = new DOMPoint(b.x, b.y).matrixTransform(relM);
          const p2 = new DOMPoint(b.x + b.width, b.y + b.height).matrixTransform(relM);
          const box = { text: t.textContent, x: Math.min(p1.x, p2.x), y: Math.min(p1.y, p2.y), right: Math.max(p1.x, p2.x), bottom: Math.max(p1.y, p2.y) };
          tBoxes.push(box);
          if (box.x < ox + 8 || box.right > ox + ow - 8 || box.y < oy + 8 || box.bottom > oy + oh - 6) {
            cartoucheIssues.push({
              cartouche: cid,
              type: 'cartouche-clip',
              text: box.text,
              textBox: [Math.round(box.x), Math.round(box.y), Math.round(box.right), Math.round(box.bottom)],
              bounds: [Math.round(ox), Math.round(oy), Math.round(ox + ow), Math.round(oy + oh)]
            });
          }
        }
        for (let i = 0; i < tBoxes.length; i++) {
          for (let j = i + 1; j < tBoxes.length; j++) {
            const a = tBoxes[i], b = tBoxes[j];
            if (a.x + 1 < b.right && a.right - 1 > b.x && a.y + 1 < b.bottom && a.bottom - 1 > b.y) {
              cartoucheIssues.push({
                cartouche: cid,
                type: 'cartouche-text-overlap',
                t1: a.text,
                t2: b.text,
                b1: [Math.round(a.x), Math.round(a.y), Math.round(a.right), Math.round(a.bottom)],
                b2: [Math.round(b.x), Math.round(b.y), Math.round(b.right), Math.round(b.bottom)]
              });
            }
          }
        }
      }

      stage.className = prevCls;
      return {
        nodeCount: nodes.length,
        unionCount: svg.querySelectorAll('.union-knot').length,
        plaqueIssues,
        cartoucheIssues
      };
    }""")


def run_desktop_tests(browser, target_url, out_dir, strict_svg):
    print("\n=== DESKTOP UI & VISUAL QA (1440x900) ===")
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page = ctx.new_page()

    console_errors = []
    page_errors = []
    http_errors = []
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: page_errors.append(str(e)))
    page.on("response", lambda r: http_errors.append(f"{r.status} {r.url}") if r.status >= 400 and "favicon.ico" not in r.url else None)

    page.goto(target_url, wait_until="networkidle", timeout=30000)
    page.evaluate("() => document.fonts.ready")
    page.wait_for_timeout(450)

    # 1. Verify initial framing & counts
    svg_audit = audit_svg_bboxes(page)
    print(f"Nodes rendered: {svg_audit['nodeCount']} (expected 197), Unions: {svg_audit['unionCount']} (expected 75)")
    assert svg_audit["nodeCount"] == 197, f"Expected 197 nodes, got {svg_audit['nodeCount']}"
    assert svg_audit["unionCount"] == 75, f"Expected 75 unions, got {svg_audit['unionCount']}"

    # Verify all SVG cameo portrait <image> elements loaded cleanly
    svg_imgs = page.evaluate("""() => {
      const imgs = Array.from(document.querySelectorAll('#parchment-svg image.plaque-portrait-img'));
      return imgs.map(im => ({ href: im.getAttribute('href'), w: im.getBBox().width, h: im.getBBox().height }));
    }""")
    print("SVG Portrait Cameos:", json.dumps(svg_imgs))
    assert len(svg_imgs) >= 6, f"Expected >= 6 portrait cameos on SVG, got {len(svg_imgs)}"
    for im in svg_imgs:
        assert im["w"] > 40 and im["h"] > 40, f"Portrait cameo collapsed: {im}"

    # Verify Michael & both parents visible in initial desktop frame
    init_vis = page.evaluate("""() => {
      const check = {};
      for (const id of ['michael-john-cadelago', 'harry-cadelago-jr', 'margery-phillips-cadelago']) {
        const el = document.querySelector(`.node-group[data-id="${id}"]`);
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        check[id] = { cx: Math.round(cx), cy: Math.round(cy), inView: cx >= 0 && cx <= window.innerWidth && cy >= 0 && cy <= window.innerHeight };
      }
      return check;
    }""")
    print("Initial framing vis:", json.dumps(init_vis))
    for k, v in init_vis.items():
        assert v["inView"], f"Expected {k} inside initial desktop frame, got {v}"

    shot(page, out_dir, "01_desktop_initial.png")

    # Verify Margery memorial status (May 2, 1948 Vallejo – Aug 30, 2012) + Robert Phillips + UK Wilks branch!
    page.click("#search-input")
    page.fill("#search-input", "Sadie")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item").first.click()
    page.wait_for_timeout(950)
    sadie_txt = page.locator("#dossier-drawer").inner_text()
    assert "Llanwrtyd Wells" in sadie_txt and "Arthur George Wilks" in sadie_txt and "9b" in sadie_txt, f"Expected Llanwrtyd Wells + Arthur George Wilks + GRO 9b 442 in Sadie dossier: {sadie_txt[:300]}"
    shot(page, out_dir, "09_desktop_uk_wilks_branch.png")
    page.click("#search-input")
    page.fill("#search-input", "Margery Vesta")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item").first.click()
    page.wait_for_timeout(950)
    marg_txt = page.locator("#dossier-drawer").inner_text()
    assert "May 2, 1948" in marg_txt and "Vallejo" in marg_txt and "August 30, 2012" in marg_txt and "Living" not in marg_txt, f"Expected May 2, 1948 Vallejo + Aug 30, 2012 memorial in Margery dossier: {marg_txt[:260]}"
    marg_imgs = page.evaluate("""() => Array.from(document.querySelectorAll('#dossier-drawer img')).map(i => ({src: i.getAttribute('src'), nw: i.naturalWidth, nh: i.naturalHeight}))""")
    assert len(marg_imgs) >= 1 and marg_imgs[0]["nw"] > 0, f"Margery portrait broken: {marg_imgs}"
    shot(page, out_dir, "10_desktop_margery_memorial.png")
    # Also verify Clara Cadelago WWII WAC & Luther Rose Phillips -> James Phillips III
    page.click("#search-input")
    page.fill("#search-input", "Clara")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item", has_text="Clara").first.click()
    page.wait_for_timeout(750)
    assert "Women's Army Corps" in page.locator("#dossier-drawer").inner_text()
    page.click("#search-input")
    page.fill("#search-input", "Luther Rose")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item", has_text="Luther").first.click()
    page.wait_for_timeout(750)
    assert "James Phillips III" in page.locator("#dossier-drawer").inner_text()
    # Verify completed maternal aunts, uncles & first cousins
    page.click("#search-input")
    page.fill("#search-input", "Gwenda")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item", has_text="Gwenda Jean").first.click()
    page.wait_for_timeout(850)
    gw_txt = page.locator("#dossier-drawer").inner_text()
    assert "John S. McQuilkin" in gw_txt and "Lindsey McQuilkin" in gw_txt and "Sadie McQuilkin" in gw_txt, f"Expected McQuilkin spouse & daughters: {gw_txt[:300]}"
    page.locator("#dossier-body .rel-chip", has_text="Hannah McQuilkin").first.click()
    page.wait_for_timeout(700)
    assert "Connor Eaton" in page.locator("#dossier-drawer").inner_text()
    page.click("#dossier-close")
    page.wait_for_timeout(200)
    shot(page, out_dir, "11_desktop_aunts_uncles_cousins.png")
    page.click("#search-clear")
    page.wait_for_timeout(200)

    # Report SVG BBox findings
    print(f"SVG Plaque BBox issues: {len(svg_audit['plaqueIssues'])}")
    for iss in svg_audit["plaqueIssues"][:20]:
        print("  [plaque]", json.dumps(iss))
    print(f"SVG Cartouche BBox issues: {len(svg_audit['cartoucheIssues'])}")
    for iss in svg_audit["cartoucheIssues"][:20]:
        print("  [cartouche]", json.dumps(iss))

    # 2. Fit All -> zoom-far check
    page.click("#btn-fit-all")
    page.wait_for_function("() => parseInt(document.getElementById('zoom-readout').textContent, 10) <= 11", timeout=5000)
    page.wait_for_timeout(200)
    fit_state = page.evaluate("""() => ({
      zoomText: document.getElementById('zoom-readout').textContent,
      stageClasses: document.getElementById('viewport-stage').className,
      worldRect: (() => {
        const r = document.getElementById('parchment-svg').getBoundingClientRect();
        return { left: Math.round(r.left), top: Math.round(r.top), right: Math.round(r.right), bottom: Math.round(r.bottom) };
      })()
    })""")
    print("Fit All state:", json.dumps(fit_state))
    assert "zoom-far" in fit_state["stageClasses"], f"Expected zoom-far after Fit All: {fit_state}"
    assert fit_state["worldRect"]["left"] >= -5 and fit_state["worldRect"]["right"] <= 1445, f"Parchment horizontally clipped on Fit All: {fit_state}"
    shot(page, out_dir, "02_desktop_fit_all.png")

    # 3. Pan/Minimap & Zoom directly onto the Natural Earth Copperplate Carta Geografica!
    mm_box = page.locator("#minimap-svg").bounding_box()
    assert mm_box and mm_box["width"] > 100
    # Step 1 of Chronicle jumps straight to Carta Geografica (1460, 1180)
    page.click("#btn-chronicle-prev")
    page.wait_for_timeout(150)
    # Click minimap centered on Carta Geografica (1460, 1180 in 12200x6180)
    page.mouse.click(mm_box["x"] + mm_box["width"] * (1460 / 12200), mm_box["y"] + mm_box["height"] * (1180 / 6180))
    page.wait_for_timeout(200)
    for _ in range(4):
        page.click("#btn-zoom-in")
        page.wait_for_timeout(280)
    shot(page, out_dir, "03_desktop_atlas_closeup.png")

    # Test drag pan & toggles
    before_tf = page.locator("#world-transform").evaluate("el => el.style.transform")
    page.mouse.move(720, 450)
    page.mouse.down()
    page.mouse.move(540, 360, steps=8)
    page.mouse.up()
    page.wait_for_timeout(350)
    after_tf = page.locator("#world-transform").evaluate("el => el.style.transform")
    assert before_tf != after_tf, "Drag pan did not update world-transform"

    page.click("#btn-wobble")
    assert page.locator("#parchment-svg.no-wobble").count() == 1, "Ink Wobble toggle failed"
    page.click("#btn-wobble")
    assert page.locator("#parchment-svg.no-wobble").count() == 0

    page.click("#btn-direct-only")
    assert page.locator("#parchment-svg.direct-only").count() == 1, "Direct Line toggle failed"
    page.click("#btn-direct-only")
    assert page.locator("#parchment-svg.direct-only").count() == 0

    # 4. Chronicle Tour -> Step 2 (1626 Normandy & Colonial Founders) and verify Robert Brooke marble plaque dossier
    page.click("#btn-chronicle-next")
    page.wait_for_timeout(950)
    badge = page.locator("#chronicle-step-badge").inner_text()
    print("Chronicle after Next click:", badge)
    assert "/ 22" in badge, f"Expected 22 chronicle chapters, got {badge}"
    shot(page, out_dir, "04_desktop_colonial_founders.png")
    # Open Dr. Philip Atkinson portrait + signature + 1895 book dossier via search!
    page.click("#search-input")
    page.fill("#search-input", "Philip Atkinson")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item").first.click()
    page.wait_for_timeout(950)
    atk_imgs = page.evaluate("""async () => {
      const imgs = Array.from(document.querySelectorAll('#dossier-drawer img'));
      await Promise.all(imgs.map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })));
      return imgs.map(i => ({src: i.getAttribute('src'), nw: i.naturalWidth, nh: i.naturalHeight}));
    }""")
    print("Dr. Philip Atkinson dossier images:", json.dumps(atk_imgs))
    assert len(atk_imgs) >= 3, f"Expected portrait + signature + 1895 book in Atkinson dossier, got {atk_imgs}"
    for im in atk_imgs:
        assert im["nw"] > 0, f"Broken image in Atkinson dossier: {im}"
    shot(page, out_dir, "05_desktop_atkinson_portrait_dossier.png")

    # Also test clicking a Relic Plate (Robert Brooke marble plaque) & Lightbox!
    page.click("#search-input")
    page.fill("#search-input", "Robert Brooke")
    page.wait_for_timeout(250)
    page.locator("#search-results .search-item").first.click()
    page.wait_for_timeout(950)
    brooke_imgs = page.evaluate("""() => Array.from(document.querySelectorAll('#dossier-drawer img')).map(i => ({src: i.getAttribute('src'), nw: i.naturalWidth, nh: i.naturalHeight}))""")
    print("Robert Brooke dossier images:", json.dumps(brooke_imgs))
    assert len(brooke_imgs) >= 1 and brooke_imgs[0]["nw"] > 0, f"Brooke marble plaque missing: {brooke_imgs}"
    shot(page, out_dir, "06_desktop_brooke_plaque_dossier.png")
    page.click("#dossier-close")
    page.wait_for_timeout(250)

    # 5. Search + Illuminated Dossier + BFS Lineage Trace
    page.click("#search-input")
    page.fill("#search-input", "Wilks")
    page.wait_for_timeout(150)
    assert page.locator("#search-results.open .search-item").count() >= 4, "Search for 'Wilks' should match Sadie, House of Wilks, Robert & Stewart"
    page.locator("#search-results .search-item", has_text="Sadie").first.click()
    page.wait_for_timeout(750)
    assert page.locator("#dossier-drawer.open").count() == 1, "Drawer did not open from search result"
    assert "Sadie" in page.locator("#dossier-name").inner_text() and "Wilks" in page.locator("#dossier-name").inner_text()

    # Relative chip navigation inside drawer
    page.locator("#dossier-body .rel-chip", has_text="Robert James Phillips").first.click()
    page.wait_for_timeout(750)
    assert "Robert James Phillips" in page.locator("#dossier-name").inner_text()

    # Trace maternal 1698 VA ancestor to Michael
    page.fill("#search-input", "John Kerby")
    page.wait_for_timeout(150)
    page.locator("#search-results .search-item", has_text="John Kerby").first.click()
    page.wait_for_timeout(750)
    assert "John Kerby" in page.locator("#dossier-name").inner_text()
    page.click("#btn-trace-lineage")
    page.wait_for_timeout(850)
    trace_stats = page.evaluate("""() => ({
      tracing: document.getElementById('parchment-svg').classList.contains('lineage-tracing'),
      bannerVis: document.getElementById('lineage-banner').classList.contains('visible'),
      bannerText: document.getElementById('lineage-banner-text').textContent,
      nodesLit: document.querySelectorAll('#parchment-svg .node-group.is-lineage').length,
      edgesLit: document.querySelectorAll('#parchment-svg .edge-path.is-lineage').length
    })""")
    print("Maternal BFS trace stats:", json.dumps(trace_stats))
    assert trace_stats["tracing"] and trace_stats["bannerVis"]
    assert trace_stats["nodesLit"] >= 10, f"Too few lit nodes along maternal path: {trace_stats}"
    assert trace_stats["edgesLit"] >= 8, f"Too few lit edges along maternal path: {trace_stats}"
    shot(page, out_dir, "05_desktop_dossier_and_lineage.png")

    # Paternal lineage trace check
    page.fill("#search-input", "House of Cadelago")
    page.wait_for_timeout(150)
    page.locator("#search-results .search-item", has_text="House of Cadelago").first.click()
    page.wait_for_timeout(750)
    assert "morphological" in page.locator("#dossier-body").inner_text().lower()
    assert "q. pellegrino" in page.locator("#dossier-body").inner_text().lower()
    page.click("#btn-trace-lineage")
    page.wait_for_timeout(800)
    assert page.locator("#parchment-svg .node-group[data-id='alberto-cadelago'].is-lineage").count() == 1
    page.click("#btn-clear-lineage")
    assert page.locator("#parchment-svg.lineage-tracing").count() == 0

    # 6. Colophon modal check
    page.click("#btn-colophon")
    page.wait_for_timeout(200)
    assert page.locator("#colophon-modal.open").count() == 1
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    assert page.locator("#colophon-modal.open").count() == 0

    # 7. Margin note persistence across reload
    page.fill("#search-input", "Wilks")
    page.wait_for_timeout(120)
    page.locator("#search-results .search-item", has_text="Sadie").first.click()
    page.wait_for_timeout(700)
    page.fill(".margin-note-area", "UI Test Temporary Note")
    page.wait_for_timeout(120)
    assert "inscribed" in page.locator(".note-save-status").inner_text().lower()
    page.reload(wait_until="networkidle")
    page.evaluate("() => document.fonts.ready")
    page.fill("#search-input", "Wilks")
    page.wait_for_timeout(120)
    page.locator("#search-results .search-item", has_text="Sadie").first.click()
    page.wait_for_timeout(700)
    assert page.locator(".margin-note-area").input_value() == "UI Test Temporary Note"
    page.fill(".margin-note-area", "")
    page.wait_for_timeout(100)
    page.click("#dossier-close")

    # 8. Near zoom centered on Michael & Parents
    page.click("#btn-center-michael")
    page.wait_for_timeout(750)
    page.click("#dossier-close")
    page.click("#btn-zoom-in")
    page.wait_for_timeout(350)
    assert "zoom-near" in page.locator("#viewport-stage").get_attribute("class")
    shot(page, out_dir, "06_desktop_near_proband.png")

    ctx.close()

    assert not console_errors, f"Desktop console errors: {console_errors}"
    assert not page_errors, f"Desktop page errors: {page_errors}"
    assert not http_errors, f"Desktop HTTP >=400 responses: {http_errors}"
    if strict_svg:
        assert not svg_audit["plaqueIssues"], f"Strict SVG plaque issues: {svg_audit['plaqueIssues']}"
        assert not svg_audit["cartoucheIssues"], f"Strict SVG cartouche issues: {svg_audit['cartoucheIssues']}"
    return svg_audit


def run_mobile_tests(browser, target_url, out_dir):
    print("\n=== MOBILE UI & RESPONSIVE QA (390x844) ===")
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
    page = ctx.new_page()

    console_errors = []
    page_errors = []
    http_errors = []
    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: page_errors.append(str(e)))
    page.on("response", lambda r: http_errors.append(f"{r.status} {r.url}") if r.status >= 400 and "favicon.ico" not in r.url else None)

    page.goto(target_url, wait_until="networkidle", timeout=30000)
    page.evaluate("() => document.fonts.ready")
    page.wait_for_timeout(450)

    mob_check = page.evaluate("""() => ({
      minimapDisplay: getComputedStyle(document.getElementById('minimap-panel')).display,
      docOverflowX: document.documentElement.scrollWidth > window.innerWidth + 2,
      topbarRect: document.getElementById('hud-topbar').getBoundingClientRect().right
    })""")
    print("Mobile layout check:", json.dumps(mob_check))
    assert mob_check["minimapDisplay"] == "none", "Minimap should be hidden at 390px mobile width"
    assert not mob_check["docOverflowX"], "Mobile horizontal document overflow detected"
    shot(page, out_dir, "07_mobile_initial.png")

    page.fill("#search-input", "Margery Vesta")
    page.wait_for_timeout(150)
    page.locator("#search-results .search-item", has_text="Margery").first.click()
    page.wait_for_timeout(750)
    assert page.locator("#dossier-drawer.open").count() == 1
    assert "Margery" in page.locator("#dossier-name").inner_text()
    drawer_r = page.locator("#dossier-drawer").bounding_box()
    print("Mobile drawer bbox:", json.dumps(drawer_r))
    assert drawer_r and drawer_r["x"] >= 0 and (drawer_r["x"] + drawer_r["width"]) <= 391
    shot(page, out_dir, "08_mobile_dossier.png")

    ctx.close()
    assert not console_errors, f"Mobile console errors: {console_errors}"
    assert not page_errors, f"Mobile page errors: {page_errors}"
    assert not http_errors, f"Mobile HTTP >=400 responses: {http_errors}"


def main():
    ap = argparse.ArgumentParser(description="Playwright UI QA for Cadelago & Phillips Family Parchment")
    ap.add_argument("--root", default=DEFAULT_ROOT, help="Repository root for local server mode")
    ap.add_argument("--url", default=None, help="Explicit URL (e.g., https://mcadelago.github.io/Family-Tree/)")
    ap.add_argument("--out-dir", default=None, help="Directory to write visual QA PNG screenshots")
    ap.add_argument("--strict-svg", action="store_true", help="Fail if any SVG text plaque or cartouche bbox clips/overlaps")
    args = ap.parse_args()

    httpd = None
    target_url = args.url
    if not target_url:
        httpd, target_url = start_local_server(os.path.abspath(args.root))
    print(f"Testing target: {target_url}")

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(args=["--disable-dev-shm-usage", "--no-sandbox"])
            try:
                run_desktop_tests(browser, target_url, args.out_dir, args.strict_svg)
                run_mobile_tests(browser, target_url, args.out_dir)
            finally:
                browser.close()
    finally:
        if httpd:
            httpd.shutdown()
            httpd.server_close()

    print("\nALL PLAYWRIGHT UI TESTS PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    main()
