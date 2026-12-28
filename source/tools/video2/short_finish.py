"""Add the Little Takhti end screen to a rendered Short (4.5 s, 0.5 s fade, audio faded out) and pick its cover.

Usage: python3 source/tools/video2/short_finish.py <lesson.mp4> <out.mp4> [cover_seconds]
Writes <out.mp4> and <out>-cover.jpg (the frame at cover_seconds, default 1.2: the hook).
"""
import subprocess, sys, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent


def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]).decode())


def main():
    src, out = Path(sys.argv[1]), Path(sys.argv[2]); cover = float(sys.argv[3]) if len(sys.argv) > 3 else 1.2
    png = out.with_name(out.stem + '-end.png')
    html = (HERE / 'reel_end.html').read_text().replace('Watch more learning songs', 'Watch more learning videos')
    tmp = ROOT / 'short_end_tmp.html'; tmp.write_text(html)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.goto(tmp.resolve().as_uri()); pg.wait_for_timeout(600); pg.screenshot(path=str(png)); b.close()
    tmp.unlink()
    d = dur(src); off = d - 0.5
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(src), '-loop', '1', '-t', '4.5', '-i', str(png), '-f', 'lavfi', '-t', '4.5', '-i', 'anullsrc=r=44100:cl=mono',
                    '-filter_complex',
                    f'[1:v]scale=1080:1920,fps=30,format=yuv420p,setsar=1[e];[0:v]fps=30,format=yuv420p,setsar=1[m];[m][e]xfade=transition=fade:duration=0.5:offset={off:.3f}[v];'
                    f'[0:a]aformat=sample_rates=44100:channel_layouts=mono[a0];[a0][2:a]acrossfade=d=0.5[a1];[a1]afade=t=out:st={d + 2.5:.3f}:d=1.5[a]',
                    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', str(out)], check=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(cover), '-i', str(out), '-frames:v', '1', '-q:v', '2', str(out.with_name(out.stem + '-cover.jpg'))], check=True)
    png.unlink(missing_ok=True)
    print('ok', out, round(dur(out), 2))


if __name__ == '__main__':
    main()
