"""Little Takhti simple reels: flat, text-led reels (words pop in, one flat picture per beat, music, no voice).

Usage: python3 source/tools/video2/simple_reel.py source/video/simple/<id>.json out.mp4 [music file] [--frames 1,5,9]
Spec: {"beats": [{"bg": "yellow|green|cream", "d": seconds, "chip": "..", "text": "words with *yellow or green highlight*",
       "sub": "..", "art": {"sun": 0..1} or {"img": ["rose", ..]} or null, "steps": ["..", ..], "note": ".."}, ..]}
Voice: add "say" to a beat (a string, or a list: title line, one line per step, then the note). Beat lengths and the step
timing follow the voice. Uses the Kokoro narrator af_heart through kokoro-onnx (pip install kokoro-onnx soundfile; model files
kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases, folder in KOKORO_DIR).
Recorded voice instead (vidIQ, Jessica is the chosen narrator): "vo": [{"url": .., "d": seconds}, ..] next to "say", one clip per line
(or VOICE_FILE=<the joined recording>, with "s": start seconds on each clip).
Riddle beats: "art": {"plant": "roots|stem|leaves|flower"}, "reveal": "Roots", "think": seconds; line 1 is the riddle, line 2 the answer.
Adds the end screen (reel_end.html). Without a music file the reel uses the built-in soft tune from lesson.py.
"""
import sys, json, subprocess, tempfile, base64
from pathlib import Path
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]; SRC = HERE.parents[1]
FPS, END = 30, 4.0
HTML = r'''<html><head><style>
@font-face{font-family:B;src:url(source/tools/fonts/node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2)}
@font-face{font-family:B6;src:url(source/tools/fonts/node_modules/@fontsource/baloo-2/files/baloo-2-latin-600-normal.woff2)}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;font-family:B}
#bg,#bg2,#tex,#wrap{position:absolute;inset:0}#tex{opacity:.16;mix-blend-mode:multiply}
.logo{position:absolute;left:70px;top:150px;display:flex;align-items:center;gap:16px;border-radius:99px;padding:12px 34px 12px 14px;font-size:44px;background:#fff;color:#123B28}
.chip{position:absolute;left:70px;top:285px;border-radius:99px;padding:10px 34px 6px;font-size:44px}
.txt{position:absolute;left:70px;width:920px;top:400px;font-size:104px;line-height:1.08}.txt span{display:inline-block}
.sub{position:absolute;left:70px;width:900px;font-family:B6;font-size:54px;line-height:1.25}
.art{position:absolute;left:70px;top:880px;width:940px;height:700px;border-radius:48px;overflow:hidden;border:12px solid #fff;box-shadow:0 14px 0 rgba(0,0,0,.18);background:#fff}
.img{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:50px}
.step{position:absolute;min-height:172px;display:flex;align-items:center;left:70px;width:940px;background:#fff;color:#123B28;border-radius:36px;padding:14px 36px 8px 130px;font-size:52px;line-height:1.15;box-shadow:0 10px 0 rgba(0,0,0,.15)}
.step i{position:absolute;left:30px;top:49px;width:74px;height:74px;border-radius:50%;background:#123B28;color:#FFD93B;font-style:normal;text-align:center;line-height:82px;font-size:48px}
.note{position:absolute;left:70px;width:940px;top:1490px;border-radius:36px;padding:26px 40px 20px;font-size:46px;background:#123B28;color:#fff}
#tk{position:absolute;right:50px;top:95px;width:180px}
</style></head><body><div id=bg></div><div id=bg2></div><svg id=tex width=1080 height=1920><filter id=n><feTurbulence type=fractalNoise baseFrequency=.8 numOctaves=3 /><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .9 0"/></filter><rect width=1080 height=1920 filter=url(#n) /></svg>
<div id=wrap></div><script>
const S=__SPEC__,IMG=__IMG__,LOGO=`__LOGO__`,C={yellow:['#FFD93B','#123B28','#1F7A4C'],green:['#123B28','#fff','#FFD93B'],cream:['#FFF6DC','#123B28','#1F7A4C']};
const cl=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-cl(x),3),back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},io=x=>{x=cl(x);return x*x*(3-2*x)};
let T=0;S.beats.forEach(b=>{b.t=T;T+=b.d});
function scene(p,bob){ // p 0 = 9 am, .5 = noon, 1 = 3 pm; the shadow always falls away from the Sun
 const a=Math.PI*(.13+.74*p),sx=458-370*Math.cos(a),sy=430-360*Math.sin(a),dir=p<.5?1:-1;
 const day=1-Math.abs(p-.5)*2,low=p>.5?1-day:0,mix=(u,v,k)=>Math.round(u+(v-u)*k),sky=`rgb(${mix(190,255,low)},${mix(228,224,low)},${mix(255,190,low)})`;
 const k=1.35*Math.min(1,Math.abs(Math.cos(a)/Math.sin(a))/2.3);
 return `<svg viewBox="0 0 916 676" width=916 height=676><rect width=916 height=676 fill="${sky}"/><circle cx=${sx} cy=${sy+30} r=${52+2*Math.sin(bob*3)} fill=#FFC21A stroke=#FF9F1A stroke-width=8 /><rect y=430 width=916 height=246 fill=#8CCB6A />
 <g fill=#2E5A33 ><ellipse cx=458 cy=484 rx=44 ry=13 /><g transform="matrix(0 .42 ${-dir*k} -.1 ${458+dir*k*481} ${486+48.1-458*.42})"><rect x=436 y=395 width=18 height=90 /><rect x=462 y=395 width=18 height=90 /><rect x=426 y=300 width=64 height=112 rx=22 /><circle cx=458 cy=266 r=38 /></g></g>
 <g><rect x=436 y=395 width=18 height=86 rx=6 fill=#123B28 /><rect x=462 y=395 width=18 height=86 rx=6 fill=#123B28 /><rect x=426 y=300 width=64 height=112 rx=22 fill=#EF5B45 /><circle cx=458 cy=266 r=38 fill=#D99A6C /><path d="M420 262a38 38 0 0 1 76 0q-38-22-76 0" fill=#3B2620 /></g></svg>`}
function plant(part,r,t){ // r = reveal progress 0..1; the asked part stays bright, the rest fades
 const o=q=>part=='all'||q==part?1:1-.78*r,z=q=>q==part?`transform="translate(${CX[q][0]} ${CX[q][1]}) scale(${1+.1*r+.03*r*Math.sin(t*6)}) translate(${-CX[q][0]} ${-CX[q][1]})"`:'',CX={roots:[458,480],stem:[458,470],leaves:[458,340],flower:[458,150]};
 const pet=[0,1,2,3,4,5].map(i=>`<circle cx=${458+58*Math.cos(i*Math.PI/3)} cy=${150+58*Math.sin(i*Math.PI/3)} r=40 fill=#F48FB1 />`).join('');
 return `<svg viewBox="0 0 916 676" width=916 height=676><rect width=916 height=676 fill=#CDEBFF /><rect y=470 width=916 height=206 fill=#B9835A /><rect y=462 width=916 height=22 fill=#8CCB6A />
 <g opacity=${o('roots')} ${z('roots')} fill=none stroke=#FFF1D6 stroke-width=15 stroke-linecap=round><path d="M458 478V640M458 505Q400 540 350 612M458 505Q516 540 566 612M458 545Q425 575 405 645M458 545Q491 575 511 645M405 545Q350 555 305 550M511 545Q566 555 611 550"/></g>
 <g opacity=${o('stem')} ${z('stem')}><rect x=445 y=190 width=26 height=290 rx=12 fill=#3E9B5B /></g>
 <g opacity=${o('leaves')} ${z('leaves')} fill=#2FB36A stroke=#1F7A4C stroke-width=5><path d="M450 390Q300 400 262 300Q410 270 450 390Z"/><path d="M466 330Q616 340 654 240Q506 210 466 330Z"/><path d="M446 384L300 322M470 324L616 262" stroke-width=4 /></g>
 <g opacity=${o('flower')} ${z('flower')}>${pet}<circle cx=458 cy=150 r=42 fill=#FFC21A /></g></svg>`}
window.render=t=>{let i=S.beats.findIndex(b=>t<b.t+b.d);if(i<0)i=S.beats.length-1;const b=S.beats[i],pb=S.beats[i-1],u=t-b.t,c=C[b.bg];
 bg.style.background=pb?C[pb.bg][0]:c[0];bg2.style.background=c[0];bg2.style.clipPath=pb?`circle(${ease(u/.45)*2300}px at 1000px 1900px)`:'none';
 let h=`<div class=logo>${LOGO}Little Takhti</div>`;
 if(b.chip)h+=`<div class=chip style="background:${c[2]};color:${b.bg=='green'?'#123B28':'#fff'};transform:scale(${back(u/.3)});transform-origin:left">${b.chip}</div>`;
 let hi=false;h+=`<div class=txt style="color:${c[1]}">`+b.text.split(' ').map((w,k)=>{if(w[0]=='*')hi=true;const x=(u-.15-k*.13)/.28,on=hi;if(/\*[?!.,]*$/.test(w)&&w.length>1&&w.lastIndexOf('*')>0||(w[0]!='*'&&w.includes('*')))hi=false;return `<span style="opacity:${cl(x*2)};transform:translateY(${(1-back(x))*50}px) rotate(${(1-ease(x))*-4}deg);${on?'color:'+c[2]:''}">${w.replaceAll('*','')}</span>`}).join(' ')+'</div>';
 const n=b.text.split(' ').length,td=.3+n*.13;
 if(b.art){const same=pb&&pb.art&&(('sun'in b.art)&&('sun'in pb.art)||b.art.plant&&pb.art.plant),k=same?1:back((u-.2)/.45);let inn;
  if(b.art.plant)inn=plant(b.art.plant,b.at?ease((u-b.at[0])/.4):0,t);else if('sun'in b.art){const p=b.art.to!=null?b.art.sun+(b.art.to-b.art.sun)*io((u-.5)/(b.d-1)):same?pb.artEnd+(b.art.sun-pb.artEnd)*io(u/.9):b.art.sun;b.artEnd=b.art.to??b.art.sun;inn=scene(p,t)}
  else inn='<div class=img>'+b.art.img.map((m,j)=>`<img src="${IMG[m]}" style="width:${b.art.img.length>2?230:330}px;transform:scale(${back((u-.4-j*.2)/.4)}) rotate(${Math.sin(t*2+j)*3}deg)">`).join('')+'</div>';
  h+=`<div class=art style="transform:scale(${k})">${inn}</div>`}
 if(b.reveal){const A=b.at[0],th=b.think||2.4,left=(A-u)/th;if(left>0&&left<=1)h+=`<div style="position:absolute;right:20px;top:820px;width:170px;height:170px;border-radius:50%;background:#EF5B45;border:10px solid #fff;color:#fff;font-size:110px;line-height:168px;text-align:center;transform:scale(${back((1-left)*th/.25)})">${Math.min(3,Math.ceil(left*3))}</div>`;
  if(u>=A)h+=`<div style="position:absolute;left:70px;width:940px;top:1610px;text-align:center"><span style="display:inline-block;background:#fff;color:#1F7A4C;border-radius:40px;padding:22px 60px 8px;font-size:120px;line-height:1;box-shadow:0 12px 0 rgba(0,0,0,.18);transform:scale(${back((u-A)/.35)})">${b.reveal}</span></div>`}
 if(b.sub)h+=`<div class=sub style="color:${c[1]};top:${b.art?1620:760}px;opacity:${cl((u-td)/.3)};transform:translateY(${(1-ease((u-td)/.3))*30}px)">${b.sub}</div>`;
 (b.steps||[]).forEach((s,j)=>{const x=(u-(b.at?b.at[j]:.7+j*.7))/.35;h+=`<div class=step style="top:${720+j*190}px;opacity:${cl(x*2)};transform:translateX(${(1-back(x))*140}px)"><i>${j+1}</i>${s}</div>`});
 if(b.note)h+=`<div class=note style="opacity:${cl((u-(b.at?b.at[(b.steps||[]).length]:.7+(b.steps||[]).length*.7))/.3)}">${b.note}</div>`;
 h+=`<img id=tk src="source/tools/video2/assets/glow/tk-${i==S.beats.length-1?'cheer':'wave'}.webp" style="transform:translateY(${Math.sin(t*2.4)*8}px)">`;
 wrap.innerHTML=h};window.total=T;for(let i=0;i<S.beats.length;i++)render(S.beats[i].t+.01);render(0)</script></body></html>'''


def voice(spec, wav, silent=False):
    """speak every beat's "say" (or fetch its "vo" clips), set beat lengths and step times, and write one voice track"""
    import os, numpy as np
    parts, sr, k, full = [], 24000, None, None
    for b in spec['beats']:
        lines = b.get('say') or []; lines = [lines] if isinstance(lines, str) else lines
        a = [np.zeros(int(.3 * sr))]; n = len(a[0]); starts = []
        for i, ln in enumerate(lines):
            if b.get('vo'):
                if os.environ.get('VOICE_FILE') and not silent:  # one recording holding every line, cut at each line's "s" (start seconds)
                    if full is None: full = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.environ['VOICE_FILE'], '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-'], capture_output=True, check=True).stdout, dtype='<f4')
                    x = full[int(b['vo'][i]['s'] * sr):int((b['vo'][i]['s'] + b['vo'][i]['d']) * sr)]
                elif silent: x = np.zeros(int(b['vo'][i]['d'] * sr))
                else:
                    import urllib.request
                    f = Path(wav).with_name('clip.mp3')
                    rq = urllib.request.Request(b['vo'][i]['url'], headers={'User-Agent': 'Mozilla/5.0'})
                    f.write_bytes(urllib.request.urlopen(rq, timeout=60).read())
                    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-'], capture_output=True, check=True).stdout, dtype='<f4')
            else:
                if k is None:
                    from kokoro_onnx import Kokoro
                    kd = Path(os.environ.get('KOKORO_DIR', '.')); k = Kokoro(str(kd / 'kokoro-v1.0.onnx'), str(kd / 'voices-v1.0.bin'))
                x, sr = k.create(ln, voice=spec.get('voice', 'af_heart'), speed=spec.get('speed', .95), lang='en-us')
            ix = np.flatnonzero(np.abs(x) > .01)
            if len(ix): x = x[max(0, ix[0] - int(.03 * sr)):ix[-1] + int(.12 * sr)]
            starts.append(n / sr); last = i == len(lines) - 1
            gap = np.zeros(int((b['think'] if b.get('think') and i == 0 else .25) * sr)); a += [x, gap]; n += len(x) + len(gap)
        if len(starts) > 1: b['at'] = [round(t, 2) for t in starts[1:]]
        if lines: b['d'] = round(max(n / sr + (.7 if b.get('reveal') else .3), 2.2), 2)
        x = np.concatenate(a); L = int(b['d'] * sr); parts.append(np.pad(x, (0, max(0, L - len(x))))[:L])
    if silent: return
    import wave
    x = np.concatenate(parts); x = x / max(1e-6, np.abs(x).max()) * .9
    with wave.open(str(wav), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x * 32767).astype('<i2').tobytes())


def main():
    from playwright.sync_api import sync_playwright
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; spec = json.loads(Path(a[0]).read_text()); out = Path(a[1])
    fr = None
    if '--frames' in sys.argv: v = sys.argv[sys.argv.index('--frames') + 1]; fr = [float(x) for x in v.split(',')]; a = [x for x in a if x != v]
    d = Path(tempfile.mkdtemp()); vo = None
    if any(b.get('say') for b in spec['beats']): vo = d / 'v.wav'; voice(spec, vo, bool(fr) or '--silent' in sys.argv); vo = vo if vo.exists() else None
    names = {m for b in spec['beats'] for m in ((b.get('art') or {}).get('img') or [])}
    img = {m: 'data:image/svg+xml;base64,' + base64.b64encode((SRC / 'img' / f'{m}.svg').read_bytes()).decode() for m in names}
    logo = (SRC / 'src' / 'favicon.svg').read_text(); logo = logo[logo.index('<svg'):].replace('<svg', '<svg style="width:64px;height:64px"', 1)
    tmp = ROOT / 'simple_reel_tmp.html'
    tmp.write_text(HTML.replace('__SPEC__', json.dumps(spec)).replace('__IMG__', json.dumps(img)).replace('__LOGO__', logo))
    end = ROOT / 'simple_end_tmp.html'; end.write_text((HERE / 'reel_end.html').read_text().replace('Watch more learning songs', 'Watch more learning videos'))
    try:
        with sync_playwright() as p:
            br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1080, 'height': 1920})
            pg.goto(end.as_uri()); pg.wait_for_timeout(500); pg.screenshot(path=str(d / 'end.png'))
            pg.goto(tmp.as_uri()); pg.wait_for_timeout(500); T = pg.evaluate('total')
            if fr:
                for i, t in enumerate(fr): pg.evaluate(f'render({t})'); pg.screenshot(path=f'{out.with_suffix("")}-{i}.jpg', type='jpeg')
                print('total', T + END); return
            n = round(T * FPS); ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', str(d / 'm.mp4')], stdin=subprocess.PIPE)
            for i in range(n): pg.evaluate(f'render({i / FPS})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close(); ff.wait(); br.close()
    finally:
        tmp.unlink(missing_ok=True); end.unlink(missing_ok=True)
    total = T + END
    if len(a) > 2: mus = a[2]
    else:
        import importlib.util, numpy as np, wave
        sys.argv = ['lesson.py']; s = importlib.util.spec_from_file_location('lesson', HERE / 'lesson.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
        x = np.asarray(m.music(total)); x = x / max(1e-6, np.abs(x).max()) * .7; mus = d / 'm.wav'
        with wave.open(str(mus), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(m.SR); w.writeframes((x * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(d / 'm.mp4'), '-loop', '1', '-t', str(END + .4), '-i', str(d / 'end.png'), '-stream_loop', '-1', '-i', str(mus), *(['-i', str(vo)] if vo else []), '-filter_complex',
        f'[0:v]fps={FPS},format=yuv420p,setsar=1[a];[1:v]scale=1080:1920,fps={FPS},format=yuv420p,setsar=1[b];[a][b]xfade=duration=0.4:offset={T - .4:.3f}[v];[2:a]afade=t=out:st={total - 1.6:.2f}:d=1.6,volume={.16 if vo else .8}' + ('[mu];[3:a]aresample=44100,volume=1.3,apad[vv];[mu][vv]amix=inputs=2:duration=first:normalize=0,alimiter=limit=.85:level=disabled[au]' if vo else '[au]'),
        '-map', '[v]', '-map', '[au]', '-t', f'{total:.2f}', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', str(out)], check=True)
    print('ok', out, total)


if __name__ == '__main__':
    main()
