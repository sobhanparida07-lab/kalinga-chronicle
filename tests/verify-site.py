"""Lightweight zero-dependency automated verification for Kalinga Chronicle.
Runs in <5 seconds on local machines or GitHub Actions.
"""
import glob, json, os, re, subprocess, sys, xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
errors = []

# 1. JS / MJS syntax check
js_files = sorted(glob.glob("*.js") + glob.glob("*.mjs"))
for f in js_files:
    res = subprocess.run(["node", "--check", f], capture_output=True, text=True)
    if res.returncode != 0:
        errors.append(f"JS syntax error in {f}: {res.stderr.strip()}")

# 2. HTML internal links & src assets
pages = sorted(glob.glob("*.html") + glob.glob("book/**/*.html", recursive=True))
for path in pages:
    base = os.path.dirname(path) or "."
    with open(path, encoding="utf-8", errors="ignore") as fh:
        text = fh.read()
    for m in re.findall(r'src="(\./[^"?#]+|\.\./[^"?#]+)"', text):
        full = os.path.normpath(os.path.join(base, m))
        if not os.path.exists(full):
            errors.append(f"Missing src in {path}: {m}")
    for m in re.findall(r'href="(\./[^"?#]+|\.\./[^"?#]+)"', text):
        full = os.path.normpath(os.path.join(base, m))
        if not os.path.exists(full):
            errors.append(f"Broken href in {path}: {m}")

# 3. Service Worker precache check
with open("sw.js", encoding="utf-8") as fh:
    sw_txt = fh.read()
for u in re.findall(r"'(\./[^']+)'", sw_txt):
    if u != "./" and not os.path.exists(u):
        errors.append(f"Missing SW precache entry: {u}")

# 4. Valid JSON & XML files
for jf in ("search-index.json", "manifest.webmanifest", "assets/real/credits.json"):
    if os.path.exists(jf):
        try:
            json.load(open(jf, encoding="utf-8"))
        except Exception as e:
            errors.append(f"Invalid JSON in {jf}: {e}")

if os.path.exists("sitemap.xml"):
    try:
        ET.parse("sitemap.xml")
    except Exception as e:
        errors.append(f"Invalid XML in sitemap.xml: {e}")

if errors:
    print("TEST FAILED:")
    for err in errors:
        print("  -", err)
    sys.exit(1)

print(f"ALL TESTS PASSED: {len(js_files)} JS/MJS, {len(pages)} HTML pages, SW precache, JSON & XML verified.")
