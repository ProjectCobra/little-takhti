# Instagram carousel 30 Dec 2026: New year months of the year (Grade 1 calendar, Grade 2 months of the year).
# Run: python3 source/video/shorts/carousel-2026-12-30-months.py OUTDIR
import sys, base64
from pathlib import Path
from playwright.sync_api import sync_playwright

SRC = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
F = SRC / 'tools' / 'fonts' / 'node_modules' / '@fontsource'
G, Y, M, C = '#123B28', '#FFD93B', '#1F7A4C', '#FFFBEA'


def uri(p):
    p = Path(p)
    mime = {'svg': 'image/svg+xml', 'webp': 'image/webp', 'png': 'image/png'}[p.suffix[1:]]
    return f'data:{mime};base64,' + base64.b64encode(p.read_bytes()).decode()


IMG = lambda n: uri(SRC / 'img' / f'{n}.svg')
TK = lambda n: uri(SRC / 'tools' / 'video2' / 'assets' / 'glow' / f'tk-{n}.webp')
LOGO = uri(SRC / 'src' / 'favicon.svg')

CSS = f"""
@import url('file://{F}/baloo-2/700.css'); @import url('file://{F}/baloo-2/800.css');
@import url('file://{F}/lexend/400.css'); @import url('file://{F}/lexend/600.css');
@import url('file://{F}/noto-nastaliq-urdu/700.css');
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1080px;height:1350px;overflow:hidden;font-family:Lexend;position:relative}}
.g{{background:{G};color:{C}}} .y{{background:{Y};color:{G}}}
.h{{font-family:'Baloo 2';font-weight:800;line-height:1.02}}
.logo{{position:absolute;left:60px;top:56px;display:flex;align-items:center;gap:14px;padding:12px 28px 12px 12px;border-radius:40px;font-family:'Baloo 2';font-weight:800;font-size:32px}}
.logo img{{width:56px;height:56px;border-radius:14px}}
.g .logo{{background:{C};color:{G}}} .y .logo{{background:{G};color:{C}}}
.num{{position:absolute;right:60px;top:64px;border:4px solid currentColor;border-radius:40px;padding:8px 20px;font-family:'Baloo 2';font-weight:800;font-size:28px}}
.pill{{display:inline-block;padding:14px 30px;border-radius:40px;font-family:'Baloo 2';font-weight:800;font-size:32px}}
.dots{{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 2px,transparent 2px);background-size:36px 36px}}
.y .dots{{background-image:radial-gradient(rgba(18,59,40,.08) 2px,transparent 2px)}}
.tk{{position:absolute;width:150px}}
bdi{{font-family:'Noto Nastaliq Urdu';font-weight:700}}
"""

MONTHS = [('January', 31), ('February', 28), ('March', 31), ('April', 30), ('May', 31), ('June', 30),
          ('July', 31), ('August', 31), ('September', 30), ('October', 31), ('November', 30), ('December', 31)]


def page(cls, n, body):
    return f"""<!doctype html><html><head><meta charset=utf-8><style>{CSS}</style></head>
<body class="{cls}"><div class=dots></div><div class=logo><img src="{LOGO}">Little Takhti</div><div class=num>{n}/4</div>{body}</body></html>"""


# Slide 1: yellow cover, headline at the top, a ring of 12 months below
ring = ''
import math
for i, (m, _) in enumerate(MONTHS):
    a = -math.pi / 2 + i * math.pi / 6
    x, yy = 540 + 250 * math.cos(a), 930 + 250 * math.sin(a)
    bg = G if i % 2 == 0 else M
    ring += f'<div style="position:absolute;left:{x-62:.0f}px;top:{yy-62:.0f}px;width:124px;height:124px;border-radius:50%;background:{bg};color:{C};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 8px 0 rgba(18,59,40,.25)"><div class=h style="font-size:46px;color:{Y}">{i+1}</div><div style="font-family:\'Baloo 2\';font-weight:700;font-size:24px;margin-top:-6px">{m[:3]}</div></div>'
s1 = page('y', 1, f"""
<div style="position:absolute;left:60px;top:180px;right:60px">
 <div class=pill style="background:{G};color:{Y}">New year 2027 · ages 5 to 8</div>
 <div class=h style="font-size:88px;line-height:1.16;margin-top:26px">Can your child name all <span style="background:{G};color:{Y};padding:0 16px 4px;border-radius:22px">12 months?</span></div>
 <div style="font-size:33px;line-height:1.4;margin-top:34px;max-width:900px">A chart to save, a handy knuckle trick and a family calendar to make together.</div>
</div>
{ring}
<div style="position:absolute;left:425px;top:815px;width:230px;height:230px;border-radius:50%;background:{C};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 10px 0 rgba(18,59,40,.2)">
 <img src="{IMG('spiral-calendar')}" style="width:100px"><div class=h style="font-size:56px">2027</div></div>
<div class=pill style="position:absolute;left:60px;bottom:56px;background:{G};color:{Y}">Swipe for the trick &rarr;</div>
<img class=tk src="{TK('wave')}" style="right:40px;bottom:30px;width:170px">
""")

# Slide 2: green, the 12 months chart
tiles = ''
for i, (m, d) in enumerate(MONTHS):
    rot = [-1.5, 1, -0.5, 1.5][i % 4]
    note = '<div style="font-size:19px;margin-top:2px">29 in a leap year</div>' if m == 'February' else ''
    k = Y if d == 31 else (C if d == 30 else '#FFE9A8')
    tiles += f'<div style="background:{C};color:{G};border-radius:26px;padding:16px 12px;text-align:center;transform:rotate({rot}deg);box-shadow:0 8px 0 rgba(0,0,0,.25);height:212px;display:flex;flex-direction:column;justify-content:center"><div class=h style="font-size:30px;color:{M}">{i+1}</div><div class=h style="font-size:{34 if len(m)>7 else 40}px">{m}</div><div style="display:inline-block;margin:6px auto 0;background:{G if d==31 else M};color:{Y if d==31 else C};border-radius:20px;padding:3px 16px;font-weight:600;font-size:23px">{d} days</div>{note}</div>'
s2 = page('g', 2, f"""
<div style="position:absolute;left:60px;right:60px;top:170px">
 <div class=h style="font-size:78px">The 12 months <span style="color:{Y}">in order</span></div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:26px;margin-top:36px">{tiles}</div>
 <div style="background:{Y};color:{G};border-radius:28px;padding:26px 34px;margin-top:50px;transform:rotate(-1deg);font-size:31px;line-height:1.4"><b class=h style="font-size:34px">Save this chart:</b> say the months in order each morning, like a little song. 2027 is not a leap year: February has 28 days.</div>
</div>
""")

# Slide 3: yellow, the knuckle trick
def fist(x, labels):
    # four knuckles; labels: list of 7 (knuckle, dip, knuckle, ...) month names or ''
    s = f'<rect x="{x}" y="120" width="400" height="170" rx="46" fill="{G}"/>'
    for k in range(4):
        cx = x + 56 + k * 96
        s += f'<circle cx="{cx}" cy="124" r="48" fill="{G}"/>'
    for j, lab in enumerate(labels):
        if not lab:
            continue
        cx = x + 56 + j * 48
        knuckle = j % 2 == 0
        if knuckle:
            s += f'<circle cx="{cx}" cy="94" r="12" fill="{Y}"/>'
            s += f'<text x="{cx}" y="48" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="30" fill="{G}">{lab}</text>'
        else:
            s += f'<circle cx="{cx}" cy="150" r="9" fill="{C}"/>'
            s += f'<text x="{cx}" y="{232}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="28" fill="{C}">{lab}</text>'
    return s


svg = f'<svg viewBox="0 0 900 300" width="900" height="300">{fist(20, ["Jan","Feb","Mar","Apr","May","Jun","Jul"])}{fist(480, ["Aug","Sep","Oct","Nov","Dec","",""])}</svg>'
steps = [('1', 'Make two fists and put them side by side.'),
         ('2', 'Say the months in order as you touch a knuckle, then the dip, then the next knuckle. Start with January.'),
         ('3', 'After July on the last knuckle, jump to the first knuckle of the other hand for August.')]
st = ''.join(f'<div style="display:flex;gap:20px;align-items:flex-start;margin-top:18px"><div class=h style="flex:none;width:58px;height:58px;border-radius:50%;background:{G};color:{Y};font-size:36px;display:flex;align-items:center;justify-content:center">{a}</div><div style="font-size:29px;line-height:1.38;padding-top:6px">{b}</div></div>' for a, b in steps)
s3 = page('y', 3, f"""
<div style="position:absolute;left:60px;right:60px;top:170px">
 <div class=h style="font-size:80px">The knuckle trick</div>
 <div style="font-size:30px;margin-top:6px">How many days in a month? Your hands know!</div>
 {st}
 <div style="background:{C};border-radius:34px;padding:30px 30px 18px;margin-top:30px;transform:rotate(1deg);box-shadow:0 10px 0 rgba(18,59,40,.2)">{svg}
  <div style="display:flex;gap:18px;margin-top:10px">
   <div style="flex:1;background:{G};color:{C};border-radius:22px;padding:16px 20px;font-size:27px"><b class=h style="color:{Y};font-size:32px">On a knuckle:</b> 31 days</div>
   <div style="flex:1;background:{M};color:{C};border-radius:22px;padding:16px 20px;font-size:27px"><b class=h style="font-size:32px">In a dip:</b> 30 days<br><span style="font-size:23px">(February: 28 or 29)</span></div>
  </div></div>
 <div style="background:{G};color:{C};border-radius:28px;padding:22px 30px;margin-top:34px;transform:rotate(-1deg);font-size:29px;line-height:1.4"><b class=h style="color:{Y};font-size:33px">Spot it:</b> July and August sit side by side on knuckles, so both have 31 days.</div>
</div>
""")

# Slide 4: green, family calendar activity, quick quiz, site
acts = [('memo', 'Write the 12 months down a big sheet of paper, one line each.'),
        ('birthday-cake', 'Add family birthdays and fun days, like the first day back at school.'),
        ('crayon', 'Each month, your child crosses off the days and draws one thing they did.')]
ac = ''.join(f'<div style="display:flex;gap:22px;align-items:center;background:{C};color:{G};border-radius:28px;padding:26px 28px;margin-top:22px;transform:rotate({r}deg)"><img src="{IMG(i)}" style="width:76px;flex:none"><div style="font-size:31px;line-height:1.38">{t}</div></div>' for (i, t), r in zip(acts, [-1, 0.8, -0.6]))
s4 = page('g', 4, f"""
<div style="position:absolute;left:60px;right:60px;top:166px">
 <div class=h style="font-size:70px">Make a <span style="color:{Y}">family year calendar</span></div>
 {ac}
 <div style="border:4px dashed {Y};border-radius:28px;padding:20px 28px;margin-top:34px;font-size:30px;line-height:1.45">
  <b class=h style="color:{Y};font-size:32px">Quick quiz:</b> Which month comes after March? How many days in June? Which month is the shortest?<br>
  <span style="opacity:.9;font-size:27px">Answers: April · 30 days · February</span></div>
</div>
<div style="position:absolute;left:60px;bottom:52px">
 <div style="font-size:31px">Free worksheets and quiz games</div>
 <div class=h style="font-size:72px;color:{Y}">littletakhti.com</div>
 <div class=pill style="background:{Y};color:{G};font-size:28px;padding:8px 24px;margin-top:6px">Link in bio</div>
</div>
<img class=tk src="{TK('cheer')}" style="right:60px;bottom:150px;width:140px">
<div dir=rtl style="position:absolute;right:60px;bottom:40px;font-size:46px"><bdi>ننھے قدم، اونچی اڑان</bdi></div>
""")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1350})
    for i, h in enumerate([s1, s2, s3, s4], 1):
        f = OUT / f'{i}.html'
        f.write_text(h)
        pg.goto(f'file://{f}')
        pg.wait_for_timeout(600)
        pg.screenshot(path=str(OUT / f'{i}.png'))
    b.close()
print('ok')
