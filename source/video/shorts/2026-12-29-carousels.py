# Instagram carousels remade as native reels (asked by Sumbul, 29 Dec 2026). Sample first: five senses riddles (carousel 28 Dec).
# Build: python3 source/tools/video2/shorts.py source/video/shorts/2026-12-29-carousels.py
import sys, base64
from pathlib import Path
SRC = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(SRC / 'tools' / 'video2'))
from shorts import short, hook, quiz, outro


def pic(name, w=140):
    """a picture answer card (KG children point, they do not read yet)"""
    return f'<img style="width:{w}px;height:{w}px;display:block;margin:0 auto" src="data:image/svg+xml;base64,{base64.b64encode((SRC / "img" / (name + ".svg")).read_bytes()).decode()}">'


EYE, EAR, NOSE, TONGUE, HAND = (pic(n) for n in ('eye', 'ear', 'nose', 'tongue', 'hand-with-fingers-splayed'))
TAIL = ("Free worksheets, quiz and games for grown-ups to print: littletakhti.com (tap the website link on the Little Takhti channel page)\n"
        "Subscribe for a new learning video every day: youtube.com/@LittleTakhti\n#LittleTakhti #KidsLearning #Shorts")

SHORTS = [
    short('kg-gk-senses-riddles-short', 'KG', 'General Knowledge', 'My five senses',
          'kg-general-knowledge-my-five-senses-worksheets', bg='home', fx={'rays': False}, kind='Riddles',
          title='Five Senses Riddles for Kids: Which Sense Is It? #shorts',
          desc='Five tiny riddles about the five senses. Point to the eye, ear, nose, tongue or hand before the timer ends!\n' + TAIL,
          tags=['five senses for kids', 'five senses riddles', 'riddles for kids', 'see hear smell taste touch', 'KG general knowledge', 'learning shorts'],
          beats=[
              hook('Can you guess <em>which sense</em> it is?', 'Can you guess which sense it is? Point to the answer!', ['eye', 'ear', 'nose']),
              quiz(1, 'I put a rose close to my face. Mmm, so sweet!', 'rose', [EYE, NOSE, HAND], NOSE, 'Smell! With our nose.'),
              quiz(2, 'Ding dong! I know someone is at the door, without looking.', 'bell', [EAR, EYE, TONGUE], EAR, 'Hearing! With our ears.'),
              quiz(3, 'I spot lots of colours in the sky.', 'rainbow', [NOSE, TONGUE, EYE], EYE, 'Sight! With our eyes.'),
              quiz(4, 'I lick a slice of lemon. Ooh, sour!', 'lemon', [TONGUE, EAR, HAND], TONGUE, 'Taste! With our tongue.'),
              quiz(5, 'I hug my teddy. He feels soft and fluffy.', 'teddy-bear', [EAR, HAND, NOSE], HAND, 'Touch! With our skin.'),
              outro('Well done! Now find something at home for each sense.'),
          ]),
]
