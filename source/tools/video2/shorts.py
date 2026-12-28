"""Little Takhti educational Shorts: build portrait lesson specs from a short script.

Usage:
  python3 source/tools/video2/shorts.py source/video/shorts/<batch>.py   # writes source/video/lessons/<id>.json for each short
Then render as usual (push to dev, or locally: VOICE=0 python3 source/tools/video2/lesson.py <id> --frames 1,5,9).
After the render, add the end screen: python3 source/tools/video2/short_finish.py <id> <lesson.mp4> <out.mp4>

Style (Sumbul, Dec 2026, "like the big reel channels, but for kids' learning"): a hook in the first second
in huge words, calm narrator, big reel captions a few words at a time, one idea per beat, quick quiz with a
3 second countdown, 30 to 50 seconds, then the Little Takhti end screen.

A batch file defines SHORTS = [short(...), ...] using the helpers below.
Beats:
  hook(text_html, say, props=[], who="T")       big hook words and up to 3 pictures
  teach(say, props=[], chip=None, label=None)   one idea: pictures with a label card
  fact(say, big, props=[])                      a "Did you know?" card with big words
  myth(claim, say_claim, truth, say_truth, props=[])  myth then fact, with a red cross on the myth
  quiz(n, say_q, pic, opts, ans, say_a, secs=3) question, picture, 2 or 3 options, countdown, answer
  outro(say)                                    closing line with Takhti cheering
"""
import json, sys, runpy, re
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent.parent
LESSONS = SRC / 'video' / 'lessons'
W, H = 1080, 1920
CARD = '<div style="width:{w}px;height:{h}px;background:#fff;border:5px solid #123B28;border-bottom-width:14px;border-radius:36px"></div>'


def _key(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())[:10] or 'x'


def short(id, grade, subject, topic, page, beats, bg='garden', fx=None, title=None, desc=None, tags=None, kind='Quiz', tint=None):
    return dict(tint=tint, id=id, grade=grade, subject=subject, topic=topic, page=page, beats=beats, bg=bg, fx=fx or {},
                title=title, desc=desc, tags=tags or [], kind=kind)


def hook(html, say, props=(), who='T', size=140):
    return ('hook', dict(html=html, say=say, props=list(props), who=who, size=size))


def teach(say, props=(), label=None, chip=None, who='N', w=300, labels=None):
    return ('teach', dict(say=say, props=list(props), label=label, chip=chip, who=who, w=w, labels=labels))


def fact(say, big, props=(), chip='Did you know?', who='N'):
    return ('fact', dict(say=say, big=big, props=list(props), chip=chip, who=who))


def myth(claim, say_claim, truth, say_truth, props=()):
    return ('myth', dict(claim=claim, say_claim=say_claim, truth=truth, say_truth=say_truth, props=list(props)))


def quiz(n, say_q, pics, opts, ans, say_a, secs=3, qtext=None):
    return ('quiz', dict(n=n, say_q=say_q, pics=[pics] if isinstance(pics, str) else list(pics), opts=opts, ans=ans,
                         say_a=say_a, secs=secs, qtext=qtext))


def outro(say):
    return ('outro', dict(say=say))


SHAPES = {
    'circle': '<svg width="{w}" height="{w}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#FFC93B" stroke="#123B28" stroke-width="5"/></svg>',
    'square': '<svg width="{w}" height="{w}" viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="4" fill="#4FC3F7" stroke="#123B28" stroke-width="5"/></svg>',
    'triangle': '<svg width="{w}" height="{w}" viewBox="0 0 100 100"><path d="M50 8 L94 88 L6 88 Z" fill="#FF8A65" stroke="#123B28" stroke-width="5" stroke-linejoin="round"/></svg>',
}


def shape(name, w=110):
    """an inline shape drawing, usable as a prop ("shape:circle") or inside an option card"""
    return SHAPES[name].format(w=w)


def _row(props, y, w, gap=None, at=None, step=0.25):
    n = len(props); gap = gap or min(w + 60, (W - 120) // max(1, n))
    out = []
    for i, p in enumerate(props):
        x = W / 2 + (i - (n - 1) / 2) * gap
        if p.startswith('shape:'):
            e = {'k': 'html', 'html': shape(p[6:], int(w * 0.8)), 'x': round(x), 'y': y, 'wob': 3}
        else:
            e = {'k': 'prop', 'p': p, 'w': w, 'x': round(x), 'y': y, 'wob': 3}
        if at: e['at'] = at; e['atOff'] = i * step
        out.append(e)
    return out


def build(sh):
    script, scenes = [], []
    mascot_side = {'x': 150, 'y': 330, 's': 0.5, 'wave': True}
    grade_chip = {'k': 'chip', 'text': f"{sh['grade']} · {sh['subject']}", 'x': W // 2, 'y': 150, 'size': 44, 'fix': True, 'snd': None}
    for bi, (kind, b) in enumerate(sh['beats']):
        mark = f'{kind}{bi}'
        script.append(['mark', mark]); script.append(['wait', 0.25])
        els = [dict(grade_chip, at=f'@{mark}')]
        sc = {'type': 'free', 'mark': mark, 'els': els, 'mascot': dict(mascot_side)}
        if sh.get('tint'): sc['bg'] = sh['tint']
        if kind == 'hook':
            k = f'h{bi}'
            script.append(['say', b['who'], k, b['say']]); script.append(['wait', 0.4])
            els.append({'k': 'html', 'html': f'<div class="hook" style="font-size:{b["size"]}px;width:980px">{b["html"]}</div>',
                        'x': W // 2, 'y': 680, 'at': f'@{mark}+0.05', 'pd': 0.4})
            els += _row(b['props'], 1110, 300, at=f'{k}+0.3')
        elif kind == 'teach':
            k = f't{bi}'
            script.append(['say', b['who'], k, b['say']]); script.append(['wait', 0.5])
            n = len(b['props']); w = b['w'] if n <= 2 else min(b['w'], 260)
            if b['chip']:
                els.append({'k': 'chip', 'text': b['chip'], 'x': W // 2, 'y': 320, 'size': 64, 'at': f'@{mark}+0.1'})
            els.append({'k': 'html', 'html': CARD.format(w=980, h=560), 'x': W // 2, 'y': 760, 'at': f'@{mark}', 'snd': None})
            py = 700 if (b['label'] or b['labels']) else 760
            row = _row(b['props'], py, w, at=f'{k}+0.2', step=0.35); els += row
            for i, lb in enumerate(b['labels'] or []):
                els.append({'k': 'tag', 'text': lb, 'x': row[i]['x'], 'y': 930, 'size': 52, 'at': row[i]['at'], 'atOff': row[i]['atOff'] + 0.15, 'snd': None})
            if b['label']:
                els.append({'k': 'html', 'html': f'<div class="big" style="font-size:72px;color:#123B28;white-space:nowrap;text-align:center">{b["label"]}</div>',
                            'x': W // 2, 'y': 950, 'at': f'{k}+0.8'})
        elif kind == 'fact':
            k = f'f{bi}'
            script.append(['say', b['who'], k, b['say']]); script.append(['wait', 0.6])
            els.append({'k': 'chip', 'text': b['chip'], 'x': W // 2, 'y': 320, 'size': 64, 'at': f'@{mark}+0.1'})
            els += _row(b['props'], 640, 320, at=f'{k}+0.2', step=0.4)
            els.append({'k': 'html', 'html': f'<div class="hook" style="font-size:96px;width:980px">{b["big"]}</div>',
                        'x': W // 2, 'y': 1040, 'at': f'{k}+0.6'})
        elif kind == 'myth':
            k1, k2 = f'm{bi}', f'mt{bi}'
            script.append(['say', 'N', k1, b['say_claim']]); script.append(['wait', 0.5])
            script.append(['say', 'N', k2, b['say_truth']]); script.append(['wait', 0.6])
            els += _row(b['props'], 580, 420, at=f'{k1}+0.1', step=0.3)
            els.append({'k': 'tag', 'text': f'Myth: {b["claim"]}', 'x': W // 2, 'y': 880, 'size': 66, 'at': f'{k1}+0.4',
                        'cross': f'{k2}-0.1', 'crossS': 0.9, 'moves': [{'at': f'{k2}', 'o': 0.45, 'd': 0.4}]})
            els.append({'k': 'html', 'html': f'<div style="background:#1F7A4C;color:#fff;border:5px solid #fff;border-radius:36px;padding:18px 40px 12px;width:940px;text-align:center" class="big"><span style="font-size:46px;color:#FFD93B">FACT</span><br><span style="font-size:64px;line-height:1.1">{b["truth"]}</span></div>',
                        'x': W // 2, 'y': 1110, 'at': f'{k2}+0.2', 'snd': {'n': 'ding', 'g': 0.4}})
        elif kind == 'quiz':
            n = b['n']; kq, ka = f'q{n}', f'a{n}'
            script.append(['say', 'N', kq, b['say_q']]); script.append(['wait', b['secs'] + 0.5])
            script.append(['say', 'T', ka, b['say_a']]); script.append(['wait', 0.7])
            els.append({'k': 'chip', 'text': f'Question {n}', 'x': W // 2, 'y': 280, 'size': 58, 'at': f'@{mark}+0.1'})
            if b['qtext']:
                els.append({'k': 'html', 'html': f'<div class="big" style="font-size:64px;color:#123B28;text-align:center;width:900px;line-height:1.1">{b["qtext"]}</div>',
                            'x': W // 2, 'y': 400, 'at': f'@{mark}+0.2'})
            els.append({'k': 'html', 'html': CARD.format(w=820, h=580), 'x': W // 2, 'y': 730, 'at': f'@{mark}', 'snd': None})
            np_ = len(b['pics'])
            els += _row(b['pics'], 730, 440 if np_ == 1 else 280, at=f'@{mark}+0.2', step=0.15)
            els.append({'k': 'timer', 'n': b['secs'], 'd': 190, 'x': 935, 'y': 290, 'at': f'{kq}$+0.15', 'out': f'{ka}-0.1', 'snd': None})
            opts = b['opts']; no = len(opts); ow = 300 if no == 3 else 420; gap = ow + 30
            for i, o in enumerate(opts):
                right = o == b['ans']
                e = {'k': 'card', 'html': o, 'size': 66 if len(o) > 6 else 80, 'x': round(W / 2 + (i - (no - 1) / 2) * gap), 'y': 1205,
                     'style': f'width:{ow}px;height:170px;padding:14px 10px 0', 'at': f'{kq}$-0.3', 'atOff': i * 0.12, 'snd': {'n': 'pop', 'g': 0.3, 'p': 1.3}}
                if right:
                    e['on'] = [{'at': ka, 'css': 'background:#1F7A4C!important;color:#fff'}]
                    e['moves'] = [{'at': ka, 's': 1.12, 'd': 0.35, 'ease': 'back'}]
                else:
                    e['moves'] = [{'at': ka, 'o': 0.3, 's': 0.9, 'd': 0.35}]
                els.append(e)
            assert b['ans'] in opts, (sh['id'], b)
            ai = opts.index(b['ans'])
            sc['confetti'] = [{'at': ka, 'x': round(W / 2 + (ai - (no - 1) / 2) * gap), 'y': 1150, 'n': 70}]
        elif kind == 'outro':
            k = f'o{bi}'
            script.append(['say', 'T', k, b['say']]); script.append(['wait', 0.8])
            els.append({'k': 'html', 'html': '<div class="hook" style="font-size:120px;width:980px">Well <em>done!</em></div>',
                        'x': W // 2, 'y': 520, 'at': f'@{mark}+0.1'})
            els.append({'k': 'chip', 'text': 'littletakhti.com', 'x': W // 2, 'y': 760, 'size': 64, 'bg': '#FFD93B', 'fg': '#123B28', 'at': f'{k}+0.4'})
            sc['mascot'] = {'x': W // 2, 'y': 1080, 's': 0.9, 'cheer': [[f'@{mark}', f'{k}$+1']]}
            sc['confetti'] = [{'at': f'@{mark}+0.2', 'x': W // 2, 'y': 500, 'n': 90}]
        scenes.append(sc)
    first = scenes[0]['mark']
    spec = {
        'id': sh['id'], 'theme': 'glow', 'portrait': True, 'cap': 'reel', 'short': True,
        'tts': 'kokoro', 'kokoro_voices': {'N': ['af_heart', 0.95], 'T': ['af_bella', 1.05]}, 'edge_voices': {'N': ['en-US-AvaMultilingualNeural', '-2%', '+0Hz'], 'T': ['en-US-AnaNeural', '+0%', '+0Hz']},
        'grade': sh['grade'], 'subject': sh['subject'], 'topic': sh['topic'], 'page': sh['page'],
        'scene_bg': sh['bg'],
        **({'tint': sh['tint']} if sh.get('tint') else {}), 'bg_fx': {'rays': True, 'fireflies': False, **sh['fx']},
        'meta': {'title': sh['title'] or f"{sh['topic']} #shorts | Little Takhti", 'description': sh['desc'] or '', 'tags': sh['tags']},
        'thumb_at': [first, 1.2], 'script': script, 'scenes': scenes,
    }
    return spec


def main():
    batch = runpy.run_path(sys.argv[1])
    for sh in batch['SHORTS']:
        spec = build(sh)
        (LESSONS / f"{sh['id']}.json").write_text(json.dumps(spec, indent=1, ensure_ascii=False) + '\n')
        print('wrote', sh['id'])


if __name__ == '__main__':
    main()
