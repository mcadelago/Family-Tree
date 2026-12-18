#!/usr/bin/env python3
"""
Static geometry, integrity, syntax, and privacy validator for
The Cadelago & Phillips Family Parchment.

Exits 0 on complete pass; exits 1 with an itemized error report otherwise.
"""
import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))


def check_html_assets():
    index_path = os.path.join(ROOT, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        html = f.read()

    errors = []
    if re.search(r'<script[^>]+type=["\']module["\']', html, re.I):
        errors.append("index.html uses type=\"module\", which breaks file:// compatibility.")

    refs = re.findall(r'(?:src|href)=["\'](?!https?://)([^"\']+)["\']', html)
    for rel in refs:
        target = os.path.join(ROOT, rel)
        if not os.path.isfile(target):
            errors.append(f"Missing local asset referenced in index.html: {rel}")
    return html, errors


def check_delimiters(path):
    with open(path, "r", encoding="utf-8") as f:
        text = f.read()

    pairs = {"(": ")", "[": "]", "{": "}"}
    closing = {v: k for k, v in pairs.items()}
    stack = []
    in_str = None
    esc = False
    line = 1
    i = 0
    n = len(text)
    is_css = path.endswith(".css")

    while i < n:
        ch = text[i]
        if ch == "\n":
            line += 1
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == in_str:
                in_str = None
            i += 1
            continue

        if ch in ("'", '"') or (not is_css and ch == "`"):
            in_str = ch
            i += 1
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            end = text.find("*/", i + 2)
            if end == -1:
                return f"{os.path.relpath(path, ROOT)}:{line}: Unclosed /* comment"
            line += text[i:end].count("\n")
            i = end + 2
            continue
        if not is_css and ch == "/" and i + 1 < n and text[i + 1] == "/":
            end = text.find("\n", i + 2)
            i = n if end == -1 else end + 1
            line += 1
            continue
        if ch in pairs:
            stack.append((ch, line))
        elif ch in closing:
            if not stack or stack[-1][0] != closing[ch]:
                return f"{os.path.relpath(path, ROOT)}:{line}: Unexpected closing {ch!r}"
            stack.pop()
        i += 1

    if in_str:
        return f"{os.path.relpath(path, ROOT)}: Unclosed string literal {in_str!r}"
    if stack:
        ch, ln = stack[-1]
        return f"{os.path.relpath(path, ROOT)}:{ln}: Unclosed {ch!r}"
    return None


def extract_js_literal(text, var_name, open_ch):
    close_ch = "]" if open_ch == "[" else "}"
    m = re.search(rf"var\s+{var_name}\s*=\s*{re.escape(open_ch)}", text)
    if not m:
        raise ValueError(f"Could not find `var {var_name}` in js/data.js")
    i = m.end() - 1
    start = i
    depth = 0
    in_str = None
    esc = False
    while i < len(text):
        c = text[i]
        if in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == in_str:
                in_str = None
        else:
            if c in ("'", '"'):
                in_str = c
            elif c == "/" and i + 1 < len(text) and text[i + 1] == "*":
                end = text.find("*/", i + 2)
                i = len(text) if end == -1 else end + 1
                continue
            elif c == "/" and i + 1 < len(text) and text[i + 1] == "/":
                end = text.find("\n", i + 2)
                i = len(text) if end == -1 else end + 1
                continue
            elif c == open_ch:
                depth += 1
            elif c == close_ch:
                depth -= 1
                if depth == 0:
                    return text[start:i + 1]
        i += 1
    raise ValueError(f"Unclosed `var {var_name}` in js/data.js")


def js_to_py(js_str):
    out = []
    i = 0
    n = len(js_str)
    while i < n:
        ch = js_str[i]
        if ch in ("'", '"'):
            q = ch
            i += 1
            buf = []
            while i < n:
                c = js_str[i]
                if c == "\\":
                    nxt = js_str[i + 1]
                    if nxt == "'":
                        buf.append("'")
                    elif nxt == '"':
                        buf.append('\\"')
                    elif nxt == "\\":
                        buf.append("\\\\")
                    else:
                        buf.append("\\" + nxt)
                    i += 2
                elif c == q:
                    i += 1
                    break
                else:
                    if c == '"':
                        buf.append('\\"')
                    elif c == "\n":
                        buf.append("\\n")
                    else:
                        buf.append(c)
                    i += 1
            out.append('"' + "".join(buf) + '"')
        elif ch == "/" and i + 1 < n and js_str[i + 1] == "*":
            end = js_str.find("*/", i + 2)
            i = n if end == -1 else end + 2
        elif ch == "/" and i + 1 < n and js_str[i + 1] == "/":
            end = js_str.find("\n", i + 2)
            i = n if end == -1 else end + 1
        elif ch.isalpha() or ch == "_":
            j = i
            while j < n and (js_str[j].isalnum() or js_str[j] == "_"):
                j += 1
            word = js_str[i:j]
            k = j
            while k < n and js_str[k] in " \t\r\n":
                k += 1
            if k < n and js_str[k] == ":":
                out.append('"' + word + '"')
            else:
                out.append(word)
            i = j
        else:
            out.append(ch)
            i += 1
    cleaned = re.sub(r",(\s*[}\]])", r"\1", "".join(out))
    return json.loads(cleaned)


def seg_intersect(p1, p2, p3, p4):
    def ccw(A, B, C):
        return (C[1] - A[1]) * (B[0] - A[0]) > (B[1] - A[1]) * (C[0] - A[0])
    return ccw(p1, p3, p4) != ccw(p2, p3, p4) and ccw(p1, p2, p3) != ccw(p1, p2, p4)


def check_data_and_geometry():
    errors = []
    with open(os.path.join(ROOT, "js", "data.js"), "r", encoding="utf-8") as f:
        text = f.read()

    world = js_to_py(extract_js_literal(text, "WORLD", "{"))
    eras = js_to_py(extract_js_literal(text, "ERAS", "["))
    people = js_to_py(extract_js_literal(text, "PEOPLE", "["))
    unions = js_to_py(extract_js_literal(text, "UNIONS", "["))
    edges = js_to_py(extract_js_literal(text, "EDGES", "["))
    chronicle = js_to_py(extract_js_literal(text, "CHRONICLE", "["))

    people_by_id = {}
    for p in people:
        pid = p["id"]
        if pid in people_by_id:
            errors.append(f"Duplicate person ID: {pid}")
        people_by_id[pid] = p

    union_by_id = {}
    for u in unions:
        uid = u["id"]
        if uid in union_by_id:
            errors.append(f"Duplicate union ID: {uid}")
        union_by_id[uid] = u
        for key in ("p1", "p2"):
            if u[key] not in people_by_id:
                errors.append(f"Union {uid}.{key} references missing person: {u[key]}")
        for c in u.get("children", []):
            if c not in people_by_id:
                errors.append(f"Union {uid}.children references missing person: {c}")

    for p in people:
        for grp in ("parents", "spouses", "children", "siblings"):
            for ref in p.get(grp, []):
                if ref not in people_by_id:
                    errors.append(f"Person {p['id']}.{grp} references missing person: {ref}")

    for idx, e in enumerate(edges):
        if e["fromType"] == "union":
            if e["from"] not in union_by_id:
                errors.append(f"Edge #{idx} references missing union: {e['from']}")
        elif e["from"] not in people_by_id:
            errors.append(f"Edge #{idx} references missing person: {e['from']}")
        if e["to"] not in people_by_id:
            errors.append(f"Edge #{idx} target missing person: {e['to']}")

    for ch in chronicle:
        tid = ch.get("targetId")
        if tid and tid not in people_by_id:
            errors.append(f"Chronicle step {ch.get('step')} references missing targetId: {tid}")

    # 2D bounding box overlap check (all nodes + decorative cartouches)
    W, H = world["width"], world["height"]
    decor = {
        "title-banner": (W / 2 - 1965, 145, W / 2 + 1965, 355),
        "migration-atlas": (240, 620, 2680, 1740),
        "heraldic-registry": (240, 1810, 2680, 2500),
        "compass-rose": (300, H - 620, 660, H - 260),
        "scribe-legend": (W - 940, H - 690, W - 240, H - 190),
    }

    # Verify all referenced local portraits & archival plates exist on disk
    photo_count = 0
    relic_count = 0
    for p in people:
        for field in ("photo", "signaturePhoto", "relicPhoto", "relicPhoto2"):
            val = p.get(field)
            if val:
                if field == "photo":
                    photo_count += 1
                elif field.startswith("relic"):
                    relic_count += 1
                fpath = os.path.join(ROOT, val)
                if not os.path.isfile(fpath) or os.path.getsize(fpath) < 500:
                    errors.append(f"Missing or empty asset for {p['id']}.{field}: {val}")

    boxes = {}
    for p in people:
        x1 = p["x"] - p["w"] / 2.0
        y1 = p["y"] - p["h"] / 2.0
        x2 = p["x"] + p["w"] / 2.0
        y2 = p["y"] + p["h"] / 2.0
        boxes[p["id"]] = (x1, y1, x2, y2)
        if x1 < 180 or x2 > W - 180 or y1 < 130 or y2 > H - 110:
            errors.append(f"Out of parchment safe margin: {p['id']} ({x1:.0f}, {y1:.0f}, {x2:.0f}, {y2:.0f})")

    for did, box in decor.items():
        boxes[f"DECOR:{did}"] = box

    PAD = 14
    bkeys = list(boxes.keys())
    for i in range(len(bkeys)):
        for j in range(i + 1, len(bkeys)):
            a, b = boxes[bkeys[i]], boxes[bkeys[j]]
            if a[0] - PAD < b[2] and a[2] + PAD > b[0] and a[1] - PAD < b[3] and a[3] + PAD > b[1]:
                errors.append(f"Bounding-box overlap (pad={PAD}px): {bkeys[i]} <-> {bkeys[j]}")

    # Union horizontal ring gap check
    for u in unions:
        p1, p2 = people_by_id[u["p1"]], people_by_id[u["p2"]]
        left, right = (p1, p2) if p1["x"] <= p2["x"] else (p2, p1)
        gap = (right["x"] - right["w"] / 2.0) - (left["x"] + left["w"] / 2.0)
        if gap < 44:
            errors.append(f"Union {u['id']} spouse gap too tight for rings ({gap:.1f}px < 44px)")

    # Straight-line edge crossing check
    segs = []
    for e in edges:
        if e["fromType"] == "union":
            u = union_by_id[e["from"]]
            u1, u2 = people_by_id[u["p1"]], people_by_id[u["p2"]]
            sx, sy = (u1["x"] + u2["x"]) / 2.0, (u1["y"] + u2["y"]) / 2.0 + 4.0
        else:
            src_p = people_by_id[e["from"]]
            sx, sy = src_p["x"], src_p["y"] + src_p["h"] / 2.0
        dst_p = people_by_id[e["to"]]
        tx, ty = dst_p["x"], dst_p["y"] - dst_p["h"] / 2.0
        segs.append(((sx, sy), (tx, ty), e["from"], e["to"]))

    for i in range(len(segs)):
        for j in range(i + 1, len(segs)):
            if segs[i][2] == segs[j][2] or segs[i][3] == segs[j][3]:
                continue
            if seg_intersect(segs[i][0], segs[i][1], segs[j][0], segs[j][1]):
                errors.append(f"Edge crossing: {segs[i][2]}->{segs[i][3]} X {segs[j][2]}->{segs[j][3]}")

    return {
        "world": f"{W}x{H}",
        "eras": len(eras),
        "people": len(people),
        "unions": len(unions),
        "edges": len(edges),
        "chronicle": len(chronicle),
        "direct": sum(1 for p in people if p.get("isDirectLine")),
        "patriots": sum(1 for p in people if p.get("isPatriot")),
        "portraits": photo_count,
        "archival_plates": relic_count,
    }, errors


def check_privacy_guard():
    # Construct patterns dynamically so literal restricted terms never appear in source
    banned_patterns = [
        r"\b2132\s+" + "holmes" + r"\b",
        r"\b1225\s+" + "temblor" + r"\b",
        r"\b" + "holmes" + r"\s+ave\b",
        r"\b" + "temblor" + r"\s+(?:st|street)\b",
    ]
    rx = re.compile("|".join(banned_patterns), re.I)
    errors = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d != ".git"]
        for fname in filenames:
            if not fname.endswith((".js", ".html", ".css", ".md", ".py", ".txt", ".json")):
                continue
            fpath = os.path.join(dirpath, fname)
            with open(fpath, "r", encoding="utf-8", errors="replace") as f:
                for lno, line in enumerate(f, 1):
                    if rx.search(line):
                        errors.append(f"Privacy violation at {os.path.relpath(fpath, ROOT)}:{lno}")
    return errors


def main():
    all_errors = []
    html, html_errs = check_html_assets()
    all_errors.extend(html_errs)

    for rel in ("css/parchment.css", "js/data.js", "js/atlas-paths.js", "js/parchment-renderer.js", "js/viewport.js", "js/app.js"):
        err = check_delimiters(os.path.join(ROOT, rel))
        if err:
            all_errors.append(err)

    stats, data_errs = check_data_and_geometry()
    all_errors.extend(data_errs)

    if f'width="{stats["world"].split("x")[0]}" height="{stats["world"].split("x")[1]}"' not in html:
        all_errors.append(f"index.html <svg> dimensions do not match WORLD ({stats['world']})")

    all_errors.extend(check_privacy_guard())

    print("=== CADELAGO & PHILLIPS PARCHMENT VERIFICATION ===")
    print(json.dumps(stats, indent=2))
    if all_errors:
        print(f"\nFAILED with {len(all_errors)} issue(s):")
        for e in all_errors:
            print("  -", e)
        sys.exit(1)
    print("\nALL CHECKS PASSED: 0 overlaps, 0 crossings, 0 dangling IDs, 0 privacy hits.")
    sys.exit(0)


if __name__ == "__main__":
    main()
