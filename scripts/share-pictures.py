# Makes the picture shown when a comparison or a guide is shared: its title under the wordmark, on the day's light.
# Run from this folder with `python3 scripts/share-pictures.py`, after adding or renaming one. Needs Google Chrome.
import base64, html, pathlib, re, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT = ROOT / "public/daytone/share"
OUT.mkdir(exist_ok=True)
b64 = lambda p: base64.b64encode((ROOT / "public/daytone" / p).read_bytes()).decode()
titles = {f"compare-{s}": f"Daytone or {n}?" for s, n in re.findall(r'slug: "([^"]+)", name: "([^"]+)"', (ROOT / "lib/compare.ts").read_text())}
titles |= {f"guide-{s}": t for s, t in re.findall(r'slug: "([^"]+)", title: "([^"]+)"', (ROOT / "lib/guides.tsx").read_text())}
PAGE = """<!doctype html><meta charset=utf-8><style>@font-face{font-family:M;src:url(data:font/woff2;base64,%s);font-weight:200 900}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:0 110px;display:grid;place-content:center;justify-items:center;gap:52px;background:linear-gradient(#e4f0fe,#efeff2 52%%,#fdeee2);font-family:M;color:#111113;text-align:center}
img{width:330px}h1{margin:0;font-size:72px;font-weight:300;line-height:1.18;letter-spacing:-.02em;text-wrap:balance}</style>
<img src="data:image/svg+xml;base64,%s"><h1>%s</h1>"""

def make(one):
    name, title = one
    with tempfile.TemporaryDirectory() as d:
        page = pathlib.Path(d) / "p.html"
        page.write_text(PAGE % (b64("mulish.woff2"), b64("wordmark-small-on-light.svg"), html.escape(title)))
        subprocess.run([CHROME, "--headless=new", f"--user-data-dir={d}/chrome", "--hide-scrollbars", "--window-size=1200,630",
                        "--virtual-time-budget=1500", f"--screenshot={OUT / (name + '.png')}", page.as_uri()], capture_output=True, timeout=40, check=True)
    return name

with ThreadPoolExecutor(3) as pool:
    print(len(list(pool.map(make, titles.items()))), "pictures")
