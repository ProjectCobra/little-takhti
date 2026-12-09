# Writes source/src/daily.js: 5-a-day morning sheets (term plan Q1).
# One pack per grade per school week (weeks 1 to 17), five pages (Monday to Friday),
# five quick questions a day from that week's Maths and English topics, plus one "remember" question.
# Run: python3 source/tools/gen_daily.py   (deterministic: same output every time)
# Grades are added one batch at a time: add a GRADE entry below with its week plan and generators.
import json, os, random

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'src', 'daily.js')
J = lambda x: json.dumps(x, ensure_ascii=False)
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

# block makers (same helpers as grades.js)
def F(h, items, cols=None): return ('F', h, items, cols)
def CH(h, items, opts=None): return ('CH', h, items, opts)
def BX(h, rows): return ('BX', h, rows)
def CT(h, items): return ('CT', h, items)
def CL(h, items): return ('CL', h, items)
def WP(h, items): return ('WP', h, items)
def FP(h, pairs, cols=2): return ('FP', h, pairs, cols)
def CP(h, triples, opts): return ('CP', h, triples, opts)
def SO(h, cats, words, ans): return ('SO', h, cats, words, ans)
def MA(h, left, right): return ('MA', h, left, right)
def BK(items): return ('BK', items)
def PA(text): return ('PA', text)
def NO(text): return ('NO', text)
def WR(h, items): return ('WR', h, items)

def js(b):
    k = b[0]; a = [x for x in b[1:]]
    # keep each question to about three rows so five fit on a page
    if k in ('CH', 'CP', 'MA') and len(a[1]) > 3: a[1] = a[1][:3]
    if k == 'MA': a[2] = a[2][:3]
    if k in ('F', 'WP'):
        cols = a[2] if k == 'F' and len(a) > 2 and a[2] else 1
        cap = {1: 2, 2: 4, 3: 6}[cols]
        a[1] = a[1][:cap]
    while a and a[-1] is None: a.pop()
    return k + '(' + ','.join(J(x) for x in a) + ')'

def pick(r, pool, n): return r.sample(pool, min(n, len(pool)))
def shuf(r, xs): xs = list(xs); r.shuffle(xs); return xs
def opt2(r, right, wrong):
    """[right, wrong] in random order, with the index of the right one"""
    if r.random() < .5: return [right, wrong], 0
    return [wrong, right], 1

NAMES = ['Ali', 'Sara', 'Bilal', 'Hira', 'Zain', 'Fatima', 'Hamza', 'Zara', 'Usman', 'Mariam', 'Ahmed', 'Noor', 'Saad', 'Iqra', 'Daniyal', 'Amna']

# =====================================================================================
# GRADE 1 MATHS (numbers to 20, then to 100)
# =====================================================================================
def m_n20(r, v):
    v %= 5
    if v == 0:
        rows = []
        for _ in range(2):
            s = r.randint(1, 15); seq = [str(s + i) for i in range(6)]
            for i in r.sample(range(1, 6), 2): seq[i] = '{{' + seq[i] + '}}'
            rows.append('|'.join(seq))
        return [BX('Write the missing numbers.', rows)]
    if v == 1:
        ns = r.sample(range(2, 20), 4)
        return [F('Write the number before and after.', [f'{{{{{n-1}}}}}, {n}, {{{{{n+1}}}}}' for n in ns], 2)]
    if v == 2:
        it = []
        for _ in range(4):
            a, b = r.sample(range(1, 21), 2); o, i = opt2(r, str(max(a, b)), str(min(a, b)))
            it.append([f'{o[0]} or {o[1]}', o, i])
        return [CH('Circle the bigger number.', it)]
    if v == 3:
        return [CT('Count and write the number.', [[r.randint(11, 20), s] for s in r.sample(['star', 'heart', 'circle', 'square'], 2)])]
    ns = r.sample(range(11, 20), 4)
    return [F('Tens and ones.', [f'{n} = 1 ten and {{{{{n-10}}}}} ones' for n in ns], 2)]

def m_bonds(r, v):
    v %= 4
    if v == 0:
        ns = r.sample(range(0, 11), 4)
        return [F('Make 10.', [f'{a} + {{{{{10-a}}}}} = 10' for a in ns], 2)]
    if v == 1:
        ns = r.sample(range(2, 19), 4)
        return [F('Make 20.', [f'{a} + {{{{{20-a}}}}} = 20' for a in ns], 2)]
    if v == 2:
        ns = r.sample(range(1, 10), 4)
        return [F('How many more to make 10?', [f'{a} and {{{{{10-a}}}}} more make 10' for a in ns], 2)]
    w = r.randint(6, 10); a = r.randint(1, w - 1)
    return [F(f'Write the number bonds for {w}.', [f'{a} + {{{{{w-a}}}}} = {w}', f'{{{{{w-a+1 if w-a+1<=w else 0}}}}} + {a-1} = {w}', f'{w} = {w-2} + {{{{2}}}}', f'{w} = {{{{{w}}}}} + 0'], 2)]

def m_add(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(4):
            a = r.randint(1, 8); b = r.randint(1, 10 - a); it.append(f'{a} + {b} = {{{{{a+b}}}}}')
        return [F('Add.', it, 2)]
    if v == 1:
        it = []
        for _ in range(4):
            a = r.randint(5, 14); b = r.randint(2, 20 - a); it.append(f'{a} + {b} = {{{{{a+b}}}}}')
        return [F('Add within 20.', it, 2)]
    if v == 2:
        ns = r.sample(range(2, 11), 4)
        return [F('Doubles. Add.', [f'{n} + {n} = {{{{{2*n}}}}}' for n in ns], 2)]
    it = []
    for _ in range(4):
        a, b, c = r.randint(1, 6), r.randint(1, 6), r.randint(1, 6); it.append(f'{a} + {b} + {c} = {{{{{a+b+c}}}}}')
    return [F('Add three numbers.', it, 2)]

def m_sub(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(4):
            a = r.randint(4, 10); b = r.randint(1, a - 1); it.append(f'{a} − {b} = {{{{{a-b}}}}}')
        return [F('Take away.', it, 2)]
    if v == 1:
        it = []
        for _ in range(4):
            a = r.randint(11, 20); b = r.randint(2, 9); it.append(f'{a} − {b} = {{{{{a-b}}}}}')
        return [F('Subtract within 20.', it, 2)]
    if v == 2:
        it = []
        for _ in range(4):
            a = r.randint(8, 20); b = r.randint(2, 7); it.append(f'{a} − {{{{{b}}}}} = {a-b}')
        return [F('Write the missing number.', it, 2)]
    rows = []
    for _ in range(2):
        s = r.randint(10, 20); seq = [str(s - i) for i in range(6)]
        for i in r.sample(range(1, 6), 2): seq[i] = '{{' + seq[i] + '}}'
        rows.append('|'.join(seq))
    return [BX('Count back. Write the missing numbers.', rows)]

def m_x2(r, v):
    v %= 4
    if v == 0:
        ns = r.sample(range(1, 11), 4)
        return [F('The 2 times table.', [f'{n} × 2 = {{{{{2*n}}}}}' for n in ns], 2)]
    if v == 1:
        s = r.choice([0, 2, 4, 6]); seq = [str(s + 2 * i) for i in range(6)]
        for i in r.sample(range(1, 6), 3): seq[i] = '{{' + seq[i] + '}}'
        s2 = r.choice([8, 10, 12]); seq2 = [str(s2 + 2 * i) for i in range(5)]
        for i in r.sample(range(1, 5), 2): seq2[i] = '{{' + seq2[i] + '}}'
        return [BX('Count in twos.', ['|'.join(seq), '|'.join(seq2)])]
    if v == 2:
        ns = r.sample(range(2, 11), 4)
        return [F('How many twos?', [f'{{{{{n}}}}} twos make {2*n}' for n in ns], 2)]
    things = [('pairs of socks', 'socks'), ('pairs of shoes', 'shoes'), ('bicycles', 'wheels'), ('birds', 'legs'), ('children', 'eyes')]
    (g, t), (g2, t2) = r.sample(things, 2); a, b = r.randint(3, 9), r.randint(2, 8)
    return [WP('Word problems.', [f'There are {a} {g}. How many {t}? {{{{{2*a}}}}}', f'There are {b} {g2}. How many {t2}? {{{{{2*b}}}}}'])]

SH = [('triangle', 3, 3), ('square', 4, 4), ('rectangle', 4, 4), ('pentagon', 5, 5), ('hexagon', 6, 6), ('circle', 0, 0)]
SOLID = [('soccer-ball', 'a football', 'sphere'), ('game-die', 'a dice', 'cube'), ('package', 'a box', 'cuboid'), ('battery', 'a battery', 'cylinder'), ('soft-ice-cream', 'an ice cream cone', 'cone')]
def m_shapes(r, v):
    v %= 5
    if v == 0:
        return [F('Sides and corners.', [f'{n}: {{{{{s}}}}} sides, {{{{{c}}}}} corners' for n, s, c in pick(r, SH, 3)], 1)]
    if v == 1:
        it = []
        for img, desc, sol in pick(r, SOLID, 4):
            other = r.choice([x[2] for x in SOLID if x[2] != sol]); o, i = opt2(r, sol, other); it.append([desc, o, i])
        return [CH('What solid shape is it? Circle.', it)]
    if v == 2:
        return [CT('Count the shapes.', [[r.randint(4, 9), s] for s in r.sample(['tri', 'circle', 'square', 'star'], 2)])]
    if v == 3:
        pool = [('triangle', 0), ('circle', 1), ('semicircle', 2), ('square', 0), ('oval', 1), ('rectangle', 0)]
        return [CH('Straight, curved or both? Circle.', [list(x) for x in pick(r, pool, 4)], ['straight', 'curved', 'both'])]
    pool = [('I have 3 sides and 3 corners. I am a {{triangle}}.'), ('I am round and have no corners. I am a {{circle}}.'), ('I have 4 equal sides. I am a {{square}}.'),
            ('I have 6 sides. I am a {{hexagon}}.'), ('I have 5 sides. I am a {{pentagon}}.'), ('I am a solid shape and I roll. I look like a ball. I am a {{sphere}}.')]
    return [F('Shape riddles.', pick(r, pool, 3), 1)]

def m_money(r, v):
    v %= 5
    if v == 0:
        c = [1, 2, 5, 10, 20, 50]; it = []
        for _ in range(4):
            a, b = r.choice(c), r.choice(c[:4]); it.append(f'Rs {a} + Rs {b} = Rs {{{{{a+b}}}}}')
        return [F('How much altogether?', it, 2)]
    if v == 1:
        pool = [('Rs 1', 0), ('Rs 2', 0), ('Rs 5', 0), ('Rs 10 coin', 0), ('Rs 20', 1), ('Rs 50', 1), ('Rs 100', 1), ('Rs 500', 1), ('Rs 1000', 1)]
        return [CH('Coin or note? Circle.', [list(x) for x in pick(r, pool, 4)], ['coin', 'note'])]
    if v == 2:
        vals = [1, 2, 5, 10, 20, 50, 100, 500]; it = []
        for _ in range(4):
            a, b = r.sample(vals, 2); o, i = opt2(r, f'Rs {max(a,b)}', f'Rs {min(a,b)}'); it.append(['', o, i])
        return [CH('Circle the one worth more.', it)]
    if v == 3:
        items = [('a pencil', 10), ('an eraser', 5), ('a juice', 20), ('a sweet', 5), ('a sharpener', 15), ('a lollipop', 10)]
        it = []
        for name, p in pick(r, items, 3):
            pay = 20 if p < 20 else 50; it.append(f'Pay Rs {pay} for {name} (Rs {p}). Change: Rs {{{{{pay-p}}}}}')
        return [F('Find the change.', it, 1)]
    n1, n2 = r.sample(NAMES, 2); a, b = r.choice([10, 20]), r.choice([5, 10]); c = r.choice([5, 10, 20])
    return [WP('Money word problems.', [f'{n1} has a Rs {a} note and a Rs {b} coin. {n1} has Rs {{{{{a+b}}}}}.', f'A toy costs Rs {c + 10}. {n2} has Rs {c}. {n2} needs Rs {{{{10}}}} more.'])]

DAYS_W = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
def m_time(r, v):
    v %= 4
    if v == 0:
        return [CL("What time is it? Write o'clock or half past.", [[h, r.choice([0, 30])] for h in r.sample(range(1, 13), 3)])]
    if v == 1:
        it = []
        for i in r.sample(range(7), 3): it.append(f'The day after {DAYS_W[i]} is {{{{{DAYS_W[(i+1)%7]}}}}}.')
        return [F('Days of the week.', it, 1)]
    if v == 2:
        it = []
        for i in r.sample(range(12), 3): it.append(f'The month after {MONTHS[i]} is {{{{{MONTHS[(i+1)%12]}}}}}.')
        return [F('Months of the year.', it, 1)]
    pool = [['Which is longer?', ['1 minute', '1 hour'], 1], ['Which is longer?', ['1 day', '1 week'], 1], ['How many days in a week?', ['5', '7'], 1],
            ['Half past 3 comes after ...', ["3 o'clock", "4 o'clock"], 0], ['We eat breakfast in the ...', ['morning', 'night'], 0], ['The long hand points to 6 at ...', ["o'clock", 'half past'], 1]]
    return [CH('Circle the answer.', pick(r, pool, 4))]

def m_measure(r, v):
    v %= 4
    if v == 0:
        pool = [('a pencil', 'a bus'), ('a spoon', 'a bed'), ('a crayon', 'a ruler'), ('an ant', 'a snake'), ('a key', 'a door')]
        it = []
        for s, l in pick(r, pool, 4):
            o, i = opt2(r, l, s); it.append(['', o, i])
        return [CH('Which is longer? Circle.', it)]
    if v == 1:
        pool = [('a feather', 'a brick'), ('a balloon', 'a watermelon'), ('a leaf', 'a book'), ('a sock', 'a shoe'), ('an apple', 'a pumpkin')]
        it = []
        for l, h in pick(r, pool, 4):
            o, i = opt2(r, h, l); it.append(['', o, i])
        return [CH('Which is heavier? Circle.', it)]
    if v == 2:
        it = []
        for _ in range(4):
            a, b = r.sample(range(3, 20), 2); o, i = opt2(r, f'{max(a,b)} cm', f'{min(a,b)} cm'); it.append(['', o, i])
        return [CH('Circle the longer length.', it)]
    a, b = r.sample(range(6, 16), 2); a, b = max(a, b), min(a, b); c, d = r.randint(2, 6), r.randint(1, 5)
    return [WP('Measuring problems.', [f'A pencil is {a} cm long. A crayon is {b} cm long. The pencil is {{{{{a-b}}}}} cm longer.', f'A jug holds {c} cups of water. A bottle holds {d} cups. Together they hold {{{{{c+d}}}}} cups.'])]

NW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
WRONG = {'twelve': 'twelf', 'fourteen': 'forteen', 'fifteen': 'fiveteen', 'eighteen': 'eightteen', 'nineteen': 'ninteen', 'eleven': 'elevan', 'twenty': 'twenti', 'thirteen': 'threeteen', 'eight': 'eigt', 'seven': 'sevan'}
def m_names(r, v):
    v %= 4
    if v == 0:
        ns = r.sample(range(1, 21), 4)
        return [F('Write the number.', [f'{NW[n]} = {{{{{n}}}}}' for n in ns], 2)]
    if v == 1:
        ns = r.sample(range(1, 21), 3)
        return [F('Write the number name.', [f'{n} = {{{{{NW[n]}}}}}' for n in ns], 1)]
    if v == 2:
        it = []
        for w in r.sample(list(WRONG), 4):
            o, i = opt2(r, w, WRONG[w]); it.append(['', o, i])
        return [CH('Circle the right spelling.', it)]
    ns = r.sample(range(1, 21), 4)
    return [MA('Match the number to its name.', [str(n) for n in ns], [NW[n] for n in ns])]

def m_compare(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(6):
            a, b = r.sample(range(1, 21), 2); it.append(f'{a} {{{{{">" if a > b else "<"}}}}} {b}')
        return [F('Write > or <.', it, 3)]
    if v == 1:
        it = []
        for _ in range(4):
            a = r.randint(1, 20); b = r.choice([a, r.randint(1, 20)]); s = '=' if a == b else ('>' if a > b else '<'); it.append([f'{a} ... {b}', ['>', '<', '='], ['>', '<', '='].index(s)])
        return [CH('Circle >, < or =.', it)]
    if v == 2:
        ns = r.sample(range(1, 20), 3)
        return [F('One more and one less.', [f'One more than {n} is {{{{{n+1}}}}}. One less is {{{{{n-1}}}}}.' for n in ns], 1)]
    it = []
    for _ in range(3):
        xs = r.sample(range(1, 21), 3); s = sorted(xs); it.append(f'{xs[0]}, {xs[1]}, {xs[2]} → {{{{{s[0]}}}}}, {{{{{s[1]}}}}}, {{{{{s[2]}}}}}')
    return [F('Order from smallest to biggest.', it, 1)]

def story(r):
    n = r.choice(NAMES); t = r.choice([('apples', 'red-apple'), ('marbles', 'blue-circle'), ('stickers', 'star'), ('pencils', 'pencil'), ('balloons', 'balloon'), ('books', 'books')])[0]
    k = r.randint(0, 3)
    if k == 0:
        a, b = r.randint(3, 12), r.randint(2, 8); return f'{n} has {a} {t}. {n} gets {b} more. Now {n} has {{{{{a+b}}}}} {t}.'
    if k == 1:
        a = r.randint(8, 20); b = r.randint(2, a - 2); return f'{n} has {a} {t}. {n} gives away {b}. {n} has {{{{{a-b}}}}} {t} left.'
    if k == 2:
        a, b = r.randint(4, 12), r.randint(2, 8); n2 = r.choice([x for x in NAMES if x != n]); return f'{n} has {a} {t}. {n2} has {b} {t}. Together they have {{{{{a+b}}}}} {t}.'
    a, b = r.randint(10, 20), r.randint(2, 9); n2 = r.choice([x for x in NAMES if x != n]); return f'{n} has {a} {t}. {n2} has {b} {t}. {n} has {{{{{a-b}}}}} more.'
def m_stories(r, v):
    v %= 3
    if v == 2:
        pool = [('Ali had 9 sweets and ate 3.', 'take away'), ('Sara has 5 red beads and 4 blue beads.', 'add'), ('7 birds sat on a wall. 2 flew away.', 'take away'), ('Zain got 6 cards, then 5 more.', 'add'), ('There were 12 eggs. 4 broke.', 'take away'), ('Hira picked 8 flowers and then 3 more.', 'add')]
        return [CH('Add or take away? Circle.', [[s, ['add', 'take away'].index(a)] for s, a in pick(r, pool, 4)], ['add', 'take away'])]
    return [WP('Story sums.', [story(r) for _ in range(2 if v == 0 else 3)])]

def m_pv(r, v):
    v %= 4
    if v == 0:
        ns = r.sample(range(21, 100), 3)
        return [F('Tens and ones.', [f'{n} = {{{{{n//10}}}}} tens and {{{{{n%10}}}}} ones' for n in ns], 1)]
    if v == 1:
        ns = r.sample(range(21, 100), 4)
        return [F('Make the number.', [f'{n//10} tens and {n%10} ones = {{{{{n}}}}}' for n in ns], 2)]
    if v == 2:
        ns = [n for n in r.sample(range(21, 100), 8) if n % 10][:3]
        return [F('What is the tens digit worth?', [f'In {n}, the {n//10} is worth {{{{{(n//10)*10}}}}}.' for n in ns], 1)]
    ns = r.sample(range(20, 90), 3)
    return [F('Ten more and ten less.', [f'Ten more than {n} is {{{{{n+10}}}}}. Ten less is {{{{{n-10}}}}}.' for n in ns], 1)]

def m_order(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(3):
            xs = r.sample(range(10, 100), 3); s = sorted(xs); it.append(f'{xs[0]}, {xs[1]}, {xs[2]} → {{{{{s[0]}}}}}, {{{{{s[1]}}}}}, {{{{{s[2]}}}}}')
        return [F('Order from smallest to biggest.', it, 1)]
    if v == 1:
        ns = r.sample(range(21, 99), 4)
        return [F('Before and after.', [f'{{{{{n-1}}}}}, {n}, {{{{{n+1}}}}}' for n in ns], 2)]
    if v == 2:
        s = r.choice([10, 20, 30]); seq = [str(s + 10 * i) for i in range(6)]
        for i in r.sample(range(1, 6), 3): seq[i] = '{{' + seq[i] + '}}'
        s2 = r.randint(40, 80); seq2 = [str(s2 + i) for i in range(6)]
        for i in r.sample(range(1, 6), 2): seq2[i] = '{{' + seq2[i] + '}}'
        return [BX('Count on. Fill in the numbers.', ['|'.join(seq), '|'.join(seq2)])]
    it = []
    for _ in range(3):
        xs = r.sample(range(10, 100), 3); s = sorted(xs, reverse=True); it.append(f'{xs[0]}, {xs[1]}, {xs[2]} → {{{{{s[0]}}}}}, {{{{{s[1]}}}}}, {{{{{s[2]}}}}}')
    return [F('Order from biggest to smallest.', it, 1)]

# =====================================================================================
# GRADE 1 ENGLISH (former Grade 2 work: CLAUDE.md "English is one level up")
# =====================================================================================
NOUNS = ['cat', 'school', 'apple', 'teacher', 'bus', 'tree', 'pencil', 'garden', 'kite', 'book', 'chair', 'mango', 'bird', 'house', 'doctor', 'river']
VERBS = ['jump', 'run', 'eat', 'swim', 'sing', 'read', 'write', 'clap', 'sleep', 'kick', 'climb', 'draw', 'cook', 'dig', 'skip', 'shout']
VSENT = [('Fish {{swim}} in the pond.', 'swim'), ('I {{kick}} the football.', 'kick'), ('We {{read}} a book at bedtime.', 'read'), ('Monkeys {{climb}} the tall trees.', 'climb'),
         ('Ammi will {{cook}} rice for lunch.', 'cook'), ('The dog likes to {{dig}} in the mud.', 'dig'), ('Babies {{sleep}} in a cot.', 'sleep'), ('Birds {{fly}} high in the sky.', 'fly'),
         ('I {{write}} my name with a pencil.', 'write'), ('We {{drink}} milk from a glass.', 'drink'), ('We {{clap}} our hands when we are happy.', 'clap')]
NVS = [('The cat sleeps.', 'cat', 'sleeps'), ('Birds sing.', 'Birds', 'sing'), ('Ali runs fast.', 'Ali', 'runs'), ('The baby cries.', 'baby', 'cries'), ('The sun shines.', 'sun', 'shines'),
       ('Hira draws a tree.', 'Hira', 'draws'), ('The dog barks.', 'dog', 'barks'), ('The bell rings.', 'bell', 'rings'), ('The frog jumps.', 'frog', 'jumps')]
def e_nounverb(r, v):
    v %= 4
    if v == 0:
        ws = [(w, 0) for w in pick(r, NOUNS, 2)] + [(w, 1) for w in pick(r, VERBS, 3)]
        return [CH('Noun or verb? Circle.', [list(x) for x in shuf(r, ws)], ['noun', 'verb'])]
    if v == 1:
        s = pick(r, VSENT, 3)
        return [BK(shuf(r, [x[1] for x in s])), F('Write a verb from the box.', [x[0] for x in s], 1)]
    s = pick(r, NVS, 4); it = []
    for sent, n, vb in s:
        o, i = opt2(r, n if v == 2 else vb, vb if v == 2 else n); it.append([sent, o, i])
    return [CH('Circle the noun in each sentence.' if v == 2 else 'Circle the verb in each sentence.', it)]

ADJ = [('a red kite', 'red', 'kite'), ('a tall tree', 'tall', 'tree'), ('a hot cup', 'hot', 'cup'), ('a fluffy cat', 'fluffy', 'cat'), ('a big bus', 'big', 'bus'), ('a sweet mango', 'sweet', 'mango'),
       ('a cold drink', 'cold', 'drink'), ('a happy baby', 'happy', 'baby'), ('a shiny coin', 'shiny', 'coin'), ('a long snake', 'long', 'snake'), ('a soft pillow', 'soft', 'pillow'), ('a tiny ant', 'tiny', 'ant')]
ADJP = {('big', 'small'): [('elephant', 'an elephant', 0), ('ant', 'an ant', 1), ('bus', 'a bus', 0), ('mouse', 'a mouse', 1), ('spouting-whale', 'a whale', 0), ('lady-beetle', 'a ladybird', 1)],
        ('hot', 'cold'): [('sun', 'the sun', 0), ('ice', 'ice', 1), ('fire', 'a fire', 0), ('snowman', 'a snowman', 1), ('hot-beverage', 'a cup of tea', 0), ('soft-ice-cream', 'an ice cream', 1)],
        ('fast', 'slow'): [('snail', 'a snail', 1), ('rocket', 'a rocket', 0), ('turtle', 'a turtle', 1), ('airplane', 'a plane', 0), ('person-running', 'a runner', 0), ('worm', 'a worm', 1)],
        ('soft', 'hard'): [('feather', 'a feather', 0), ('rock', 'a rock', 1), ('teddy-bear', 'a teddy', 0), ('brick', 'a brick', 1), ('cloud', 'a cloud', 0), ('nut-and-bolt', 'a bolt', 1)]}
OPP = [('big', 'small'), ('hot', 'cold'), ('happy', 'sad'), ('tall', 'short'), ('fast', 'slow'), ('clean', 'dirty'), ('full', 'empty'), ('wet', 'dry'), ('heavy', 'light'), ('hard', 'soft'), ('open', 'closed'), ('up', 'down')]
def e_adj(r, v):
    v %= 3
    if v == 0:
        it = []
        for ph, a, n in pick(r, ADJ, 4):
            o, i = opt2(r, a, n); it.append([ph, o, i])
        return [CH('Circle the adjective (describing word).', it)]
    if v == 1:
        k = r.choice(list(ADJP)); return [CP('Look at the picture. Circle the adjective.', pick(r, ADJP[k], 4), list(k))]
    return [F('Write the opposite adjective.', [f'{a} → {{{{{b}}}}}' for a, b in pick(r, OPP, 4)], 2)]

TELL = ['I like mangoes', 'The sun is hot', 'We go to school', 'My cat is black', 'Ali has a red kite', 'It is raining', 'Nani makes tea', 'The bus is late', 'I can ride a bike', 'The park is big']
ASK = ['Where is my bag', 'Can you swim', 'What is your name', 'Do you like milk', 'Is it hot today', 'Who is at the door', 'How old are you', 'Can I have a pen', 'Are you ready', 'When is lunch']
NOTS = ['the big red', 'under the', 'my green', 'went to the', 'a happy', 'and the cat', 'in the box']
LOWER = ['the dog is big', 'we play in the park', 'my bag is blue', 'the sun is hot', 'i like cake', 'hira has a cat']
def e_sent(r, v):
    v %= 4
    if v == 0:
        ws = [(s, 0) for s in pick(r, TELL, 2)] + [(s, 1) for s in pick(r, ASK, 2)]
        return [CH('Telling or asking? Circle.', [list(x) for x in shuf(r, ws)], ['telling', 'asking'])]
    if v == 1:
        ws = [s + '{{.}}' for s in pick(r, TELL, 2)] + [s + '{{?}}' for s in pick(r, ASK, 2)]
        return [F('Put a full stop (.) or a question mark (?) at the end.', shuf(r, ws), 1)]
    if v == 2:
        ws = [(s + '.', 0) for s in pick(r, TELL, 2)] + [(s, 1) for s in pick(r, NOTS, 2)]
        return [CH('Is it a sentence? Circle.', [list(x) for x in shuf(r, ws)], ['yes', 'no'])]
    ss = pick(r, LOWER, 2)
    return [F('Write the sentence correctly.', [f'{s} → {{{{{(s[0].upper() + s[1:]).replace(" i ", " I ").replace("I like", "I like")}.}}}}' for s in ss], 1)]

AMIS = [('I ... seven.', 0), ('She ... my sister.', 1), ('They ... at school.', 2), ('We ... friends.', 2), ('The cat ... asleep.', 1), ('You ... kind.', 2), ('He ... tall.', 1), ('I ... ready.', 0), ('The birds ... in the tree.', 2), ('It ... cold today.', 1)]
PAST = ['jump', 'play', 'walk', 'help', 'cook', 'kick', 'clean', 'paint', 'open', 'look', 'wash', 'call', 'climb', 'pull']
PRON = ['Ali has a kite. {{He}} flies it.', 'Sara likes milk. {{She}} drinks it every day.', 'The boys play cricket. {{They}} are happy.', 'Nani is kind. {{She}} tells stories.',
        'Bilal and I go to school. {{We}} walk together.', 'The cat is hungry. {{It}} wants fish.', 'Dada reads the paper. {{He}} wears glasses.', 'The girls are twins. {{They}} look alike.']
CONJ = [('I have a pen ... a pencil.', 0), ('I am tired ... I ran fast.', 2), ('I like apples ... I do not like lemons.', 1), ('We stayed in ... it was raining.', 2), ('Ali can swim ... he cannot ride a bike.', 1),
        ('Sara ... Hira are friends.', 0), ('I wore a coat ... it was cold.', 2), ('The bag is big ... it is light.', 1), ('We ate rice ... daal.', 0)]
def e_pron(r, v):
    v %= 4
    if v == 0: return [CH('Circle am, is or are.', [[s, ['am', 'is', 'are'], a] for s, a in pick(r, AMIS, 4)])]
    if v == 1: return [F('Write it in the past (yesterday).', [f'{w} → {{{{{w}ed}}}}' for w in pick(r, PAST, 4)], 2)]
    if v == 2:
        s = pick(r, PRON, 3); return [BK(['He', 'She', 'It', 'We', 'They']), F('Write a pronoun from the box.', s, 1)]
    return [CH('Circle and, but or because.', [[s, ['and', 'but', 'because'], a] for s, a in pick(r, CONJ, 4)])]

BLEND = [('frog', '{{fr}}og'), ('deciduous-tree', '{{tr}}ee'), ('star', '{{st}}ar'), ('crab', '{{cr}}ab'), ('drum', '{{dr}}um'), ('triangular-flag', '{{fl}}ag'), ('snake', '{{sn}}ake'),
         ('snail', '{{sn}}ail'), ('broom', '{{br}}oom'), ('bread', '{{br}}ead'), ('grapes', '{{gr}}apes'), ('train', '{{tr}}ain'), ('spider', '{{sp}}ider'), ('airplane', '{{pl}}ane'), ('crown', '{{cr}}own')]
VT = [('rain', 'rane'), ('boat', 'bote'), ('seed', 'sead'), ('tree', 'trea'), ('coat', 'cote'), ('play', 'plai'), ('sheep', 'sheap'), ('snail', 'snale'), ('toad', 'tode'), ('green', 'grean'), ('day', 'dai'), ('goat', 'gote'), ('sleep', 'sleap')]
VTF = ['r{{ai}}n', 'g{{oa}}t', 'sn{{ai}}l', 'p{{ai}}nt', 'sh{{ee}}p', 'qu{{ee}}n', 'c{{oa}}t', 'tr{{ai}}n', 'thr{{ee}}', 't{{oa}}d', 'f{{ee}}t', 'tr{{ee}}']
YEND = [('happy', 0), ('fly', 1), ('sunny', 0), ('cry', 1), ('baby', 0), ('sky', 1), ('funny', 0), ('my', 1), ('party', 0), ('try', 1), ('puppy', 0), ('dry', 1)]
def e_blends(r, v):
    v %= 4
    if v == 0: return [FP('Write the blend.', [list(x) for x in pick(r, BLEND, 4)], 2)]
    if v == 1:
        it = []
        for a, b in pick(r, VT, 4):
            o, i = opt2(r, a, b); it.append(['', o, i])
        return [CH('Circle the right spelling.', it)]
    if v == 2: return [F('Add ai, ee or oa.', pick(r, VTF, 6), 3)]
    return [CH('What sound does the y make? Circle.', [list(x) for x in pick(r, YEND, 4)], ['ee (as in happy)', 'igh (as in my)'])]

RHY = [('sun', 'fun', 'sit'), ('cat', 'hat', 'cup'), ('tree', 'bee', 'top'), ('pink', 'sink', 'pen'), ('night', 'light', 'nest'), ('rain', 'train', 'rope'), ('sky', 'fly', 'sea'), ('ball', 'wall', 'bell'),
       ('moon', 'spoon', 'map'), ('day', 'play', 'dog'), ('red', 'bed', 'rod'), ('cake', 'lake', 'kite'), ('star', 'car', 'stop'), ('blue', 'shoe', 'bag')]
COUP = ['The sun is hot. I like it a {{lot}}.', 'Look at the tree. I can see a {{bee}}.', 'The moon is bright. It shines at {{night}}.', 'A big red ball rolls to the {{wall}}.',
        'I see a star. It is very {{far}}.', 'The green frog sat on a {{log}}.', 'My little goat has a warm {{coat}}.', 'Come out and play on this sunny {{day}}.', 'The rain went on and on. Then the clouds were {{gone}}.']
FAM = {'-at': ['cat', 'hat', 'mat', 'bat'], '-ig': ['pig', 'dig', 'big', 'wig'], '-op': ['top', 'hop', 'mop', 'pop'], '-en': ['hen', 'pen', 'ten', 'men'], '-ug': ['bug', 'mug', 'hug', 'rug']}
POEMTF = [('A poem often has rhyming words.', 0), ('Rhyming words end with the same sound.', 0), ('Cat and dog rhyme.', 1), ('A poem is written in lines.', 0), ('Pink and sink rhyme.', 0), ('Moon and sun rhyme.', 1), ('Light and night rhyme.', 0)]
def e_poems(r, v):
    v %= 4
    if v == 0:
        it = []
        for w, a, b in pick(r, RHY, 4):
            o, i = opt2(r, a, b); it.append([w, o, i])
        return [CH('Circle the word that rhymes.', it)]
    if v == 1:
        s = pick(r, COUP, 3); ans = [x.split('{{')[1].split('}}')[0] for x in s]
        return [BK(shuf(r, ans)), F('Finish the rhyme with a word from the box.', s, 1)]
    if v == 2:
        fams = r.sample(list(FAM), 3); ws = []
        for k, f in enumerate(fams): ws += [(w, k) for w in r.sample(FAM[f], 2)]
        ws = shuf(r, ws); return [SO('Sort the rhyming words.', fams, [w for w, _ in ws], [k for _, k in ws])]
    return [CH('True or false? Circle.', [list(x) for x in pick(r, POEMTF, 4)], ['True', 'False'])]

STORIES = [
    ("Zain's Kite", 'Zain has a green kite. On Sunday he went to the park with Abbu. The wind was strong, so the kite flew high. Then the string got stuck in a tree. Abbu helped Zain get it down.',
     ["Zain's kite is {{green}}.", 'He went to the park with {{Abbu}}.', 'The kite got stuck in a {{tree}}.'], [('The wind was strong.', 0), ('Zain went to the park on Friday.', 1)]),
    ('The Rainy Day', 'It rained all morning, so Hira could not play outside. She made a paper boat with her brother. When the rain stopped, they put the boat in a puddle. It floated!',
     ['Hira could not play {{outside}}.', 'She made a paper {{boat}}.', 'They put it in a {{puddle}}.'], [('The boat sank.', 1), ('Hira made the boat with her brother.', 0)]),
    ("Nani's Garden", 'Nani has a small garden. She grows tomatoes, mint and roses. Every evening Bilal waters the plants. Bilal likes the tomatoes best because he can eat them.',
     ['Nani grows tomatoes, mint and {{roses}}.', 'Bilal waters the plants every {{evening}}.', 'Bilal likes the {{tomatoes}} best.'], [('Nani has a very big garden.', 1), ('Bilal can eat the tomatoes.', 0)]),
    ('The Lost Cat', "Sara's cat, Snowy, was lost. Sara looked under the bed and behind the sofa. Then she heard a soft meow from the cupboard. Snowy was asleep on a pile of warm towels.",
     ["The cat's name is {{Snowy}}.", 'Snowy was in the {{cupboard}}.', 'Snowy was sleeping on warm {{towels}}.'], [('Sara looked under the bed.', 0), ('Snowy was in the garden.', 1)]),
    ('Sports Day', 'It was sports day at school. Hamza ran in the sack race. He fell down once, but he got up and kept going. He came third and got a medal. His friends cheered for him.',
     ['Hamza ran in the {{sack}} race.', 'He came {{third}}.', 'His friends {{cheered}} for him.'], [('Hamza gave up after he fell.', 1), ('Hamza got a medal.', 0)]),
    ('A Trip to the Zoo', "On Saturday, Usman's class went to the zoo. They saw a tall giraffe eating leaves. The monkeys jumped from branch to branch. Usman liked the lion best, but it was asleep in the sun.",
     ['The class went to the zoo on {{Saturday}}.', 'The giraffe was eating {{leaves}}.', 'Usman liked the {{lion}} best.'], [('The monkeys jumped from branch to branch.', 0), ('The lion was running.', 1)]),
    ('Making Lassi', 'Ammi made sweet lassi for lunch. She put yogurt, milk and sugar in a jug. Fatima stirred it with a big spoon. They added ice to make it cold. Everyone said it was delicious.',
     ['Ammi put yogurt, milk and {{sugar}} in a jug.', 'Fatima stirred it with a big {{spoon}}.', 'They added {{ice}} to make it cold.'], [('The lassi was for dinner.', 1), ('Everyone liked the lassi.', 0)]),
]
def e_read(r, v, k=None):
    t, txt, fills, tfs = STORIES[(v if k is None else k) % len(STORIES)]
    return [PA(f'<b>{t}</b><br>{txt}'), F('Read the story. Fill in.', fills, 1), CH('True or false? Circle.', [list(x) for x in tfs], ['True', 'False'])]
e_read.reads = len(STORIES)

TOD = [('I wake up and brush my teeth.', 0), ('I eat lunch after school.', 1), ('I put on my pyjamas and go to bed.', 2), ('I eat breakfast.', 0), ('The moon and stars come out.', 2), ('I come home from school.', 1), ('I say good morning to Ammi.', 0), ('I say good night to Abbu.', 2)]
SEQS = [['dig a hole', 'put in the seed', 'cover it with soil', 'water it'], ['boil the water', 'put in the tea leaves', 'add milk', 'drink the tea'], ['wake up', 'go to school', 'come home', 'go to bed'],
        ['write the letter', 'put it in an envelope', 'write the address', 'post it'], ['take two slices of bread', 'spread the butter', 'put in the cheese', 'eat the sandwich']]
SPEAK = [('"Open your books at page 10."', 'teacher', 'baker'), ('"Your bread is ready!"', 'baker', 'pilot'), ('"Fasten your seat belts."', 'pilot', 'doctor'), ('"Open your mouth and say aah."', 'doctor', 'farmer'),
         ('"Next stop, Mall Road!"', 'bus driver', 'teacher'), ('"The cows need milking."', 'farmer', 'pilot'), ('"Here is your letter."', 'postman', 'doctor')]
BUB = [('Can I play too?', 0), ('Thank you, Ammi!', 0), ('Hello, Nani!', 0), ('Look at that kite!', 0), ('The sun went down.', 1), ('Ali walked to school.', 1), ('The cat slept on the mat.', 1), ('It was a cold day.', 1)]
def e_myday(r, v):
    v %= 4
    if v == 0: return [CH('Morning, afternoon or night? Circle.', [list(x) for x in pick(r, TOD, 4)], ['morning', 'afternoon', 'night'])]
    if v == 1:
        s = r.choice(SEQS); o = shuf(r, list(enumerate(s)))
        return [F('Number the steps 1 to 4 in order.', [f'{w}: {{{{{i+1}}}}}' for i, w in o], 2)]
    if v == 2:
        it = []
        for q, a, b in pick(r, SPEAK, 4):
            o, i = opt2(r, a, b); it.append([q, o, i])
        return [CH('Who is speaking? Circle.', it)]
    ws = pick(r, [x for x in BUB if x[1] == 0], 2) + pick(r, [x for x in BUB if x[1] == 1], 2)
    return [CH('Would it go in a speech bubble? Circle.', [list(x) for x in shuf(r, ws)], ['yes, someone says it', 'no'])]

COMP = [('sun', 'flower'), ('rain', 'bow'), ('foot', 'ball'), ('tooth', 'brush'), ('butter', 'fly'), ('bed', 'room'), ('class', 'room'), ('cup', 'cake'), ('star', 'fish'), ('pop', 'corn'), ('snow', 'man'), ('sea', 'shell'),
        ('play', 'ground'), ('birth', 'day'), ('tea', 'pot'), ('hand', 'bag')]
COMPP = [('rainbow', 'rain + bow = {{rainbow}}'), ('sunflower', 'sun + flower = {{sunflower}}'), ('butterfly', 'butter + fly = {{butterfly}}'), ('toothbrush', 'tooth + brush = {{toothbrush}}'),
         ('snowman', 'snow + man = {{snowman}}'), ('teapot', 'tea + pot = {{teapot}}'), ('soccer-ball', 'foot + ball = {{football}}')]
SYN = [('big', 'large', 'tiny'), ('small', 'little', 'huge'), ('happy', 'glad', 'sad'), ('fast', 'quick', 'slow'), ('start', 'begin', 'stop'), ('shut', 'close', 'open'), ('cold', 'chilly', 'hot'),
       ('pretty', 'beautiful', 'ugly'), ('jump', 'leap', 'sit'), ('smile', 'grin', 'frown'), ('sick', 'ill', 'well'), ('talk', 'speak', 'listen'), ('shout', 'yell', 'whisper')]
def e_syn(r, v):
    v %= 4
    if v == 0: return [F('Join the words to make a compound word.', [f'{a} + {b} = {{{{{a+b}}}}}' for a, b in pick(r, COMP, 4)], 2)]
    if v == 1: return [FP('Look at the picture. Write the compound word.', [list(x) for x in pick(r, COMPP, 4)], 2)]
    if v == 2:
        it = []
        for w, a, b in pick(r, SYN, 4):
            o, i = opt2(r, a, b); it.append([w, o, i])
        return [CH('Circle the word that means the same (synonym).', it)]
    s = pick(r, SYN, 4); return [MA('Match the words that mean the same.', [x[0] for x in s], [x[1] for x in s])]

LPART = [('Dear Uncle Ahmed,', 0), ('Your friend, Zain', 2), ('Dear Mariam,', 0), ('With love, Hira', 2), ('Thank you for the lovely gift.', 1), ('I had fun at your house last week.', 1), ('Best wishes, Bilal', 2), ('We are going to the beach on Sunday.', 1)]
LFILL = [(['{{Dear}} Nani,', 'Thank you for the {{gift}}.', 'I {{love}} it very much.', 'Love {{from}}, Sara'], ['Dear', 'gift', 'love', 'from']),
         (['{{Dear}} Dada,', 'I miss you a {{lot}}.', 'Please come to {{visit}} us soon.', 'Your grandson, {{Ali}}'], ['Dear', 'lot', 'visit', 'Ali']),
         (['{{Dear}} Zara,', 'Please come to my {{party}} on Saturday.', 'We will eat {{cake}} and play games.', 'Your {{friend}}, Noor'], ['Dear', 'party', 'cake', 'friend'])]
LTF = [('A letter often starts with Dear.', 0), ('We write the date at the top.', 0), ('The ending tells us who wrote the letter.', 0), ('We sign our name at the very top.', 1),
       ('An envelope has the address on it.', 0), ('We put the stamp inside the letter.', 1), ('A letter has a greeting.', 0)]
def e_letter(r, v):
    v %= 4
    if v == 0:
        ws = pick(r, [x for x in LPART if x[1] == 0], 1) + pick(r, [x for x in LPART if x[1] == 1], 2) + pick(r, [x for x in LPART if x[1] == 2], 1)
        return [CH('Which part of a letter is it? Circle.', [list(x) for x in shuf(r, ws)], ['greeting', 'body', 'ending'])]
    if v == 1:
        it, bank = r.choice(LFILL); return [BK(shuf(r, bank)), F('Fill in the letter with words from the box.', it, 1)]
    if v == 2: return [CH('True or false? Circle.', [list(x) for x in pick(r, LTF, 4)], ['True', 'False'])]
    parts = [('the greeting (Dear ...)', 2), ('your name at the end', 4), ('the date', 1), ('the body (what you want to say)', 3)]
    return [F('Number the parts of a letter 1 to 4 in order.', [f'{p}: {{{{{n}}}}}' for p, n in shuf(r, parts)], 1)]

ING = [('read', 'reading'), ('jump', 'jumping'), ('eat', 'eating'), ('sing', 'singing'), ('play', 'playing'), ('cook', 'cooking'), ('sleep', 'sleeping'), ('kick', 'kicking'), ('fly', 'flying'), ('draw', 'drawing'),
       ('ride', 'riding'), ('make', 'making'), ('bake', 'baking'), ('write', 'writing'), ('smile', 'smiling'), ('dance', 'dancing'),
       ('run', 'running'), ('swim', 'swimming'), ('sit', 'sitting'), ('hop', 'hopping'), ('clap', 'clapping'), ('dig', 'digging'), ('skip', 'skipping')]
ISARE = [('Ali ... reading a book.', 1), ('The children ... playing.', 2), ('I ... eating an apple.', 0), ('The cat ... sleeping.', 1), ('We ... singing a song.', 2), ('Nani ... cooking rice.', 1),
         ('They ... running fast.', 2), ('I ... drawing a tree.', 0), ('The ducks ... swimming.', 2), ('Dada ... watering the plants.', 1)]
INGP = [('person-running', 'The boy is {{running}}.'), ('cook', 'The cook is {{cooking}}.'), ('sleeping-face', 'The baby is {{sleeping}}.'), ('person-walking', 'She is {{walking}}.'),
        ('writing-hand', 'He is {{writing}}.'), ('artist', 'She is {{painting}}.'), ('clapping-hands', 'We are {{clapping}}.'), ('yawning-face', 'He is {{yawning}}.')]
INGS = [('Ali (kick) the ball.', 'Ali {{is kicking}} the ball.'), ('Sara (read) a book.', 'Sara {{is reading}} a book.'), ('The birds (sing).', 'The birds {{are singing}}.'),
        ('I (eat) rice.', 'I {{am eating}} rice.'), ('We (play) cricket.', 'We {{are playing}} cricket.'), ('Ammi (cook) daal.', 'Ammi {{is cooking}} daal.')]
def e_ing(r, v):
    v %= 4
    if v == 0:
        s = pick(r, ING[:10], 2) + pick(r, ING[10:16], 1) + pick(r, ING[16:], 1)
        return [F('Add -ing. Watch out for the e and double letters!', [f'{a} → {{{{{b}}}}}' for a, b in s], 2)]
    if v == 1: return [CH('Circle am, is or are.', [[s, ['am', 'is', 'are'], a] for s, a in pick(r, ISARE, 4)])]
    if v == 2:
        s = pick(r, INGP, 4); return [BK(shuf(r, [x[1].split('{{')[1].split('}}')[0] for x in s])), FP('What is happening? Use the box.', [list(x) for x in s], 2)]
    return [F('Write it with is, am or are and -ing.', [f'{a} → {b}' for a, b in pick(r, INGS, 3)], 1)]

ABCW = ['apple', 'ball', 'cat', 'dog', 'egg', 'fish', 'goat', 'hat', 'ink', 'jam', 'kite', 'lion', 'mango', 'nest', 'owl', 'pen', 'queen', 'rabbit', 'sun', 'tiger', 'umbrella', 'van', 'web', 'yak', 'zebra']
AL = 'abcdefghijklmnopqrstuvwxyz'
def e_abc(r, v):
    v %= 4
    if v == 0:
        it = []
        for i in r.sample(range(1, 24), 4): it.append(f'{AL[i-1]} {{{{{AL[i]}}}}} {AL[i+1]}')
        return [F('Write the missing letter.', it, 2)]
    if v == 1:
        it = []
        for _ in range(3):
            ws = r.sample(ABCW, 3); s = sorted(ws); it.append(f'{ws[0]}, {ws[1]}, {ws[2]} → {{{{{s[0]}}}}}, {{{{{s[1]}}}}}, {{{{{s[2]}}}}}')
        return [F('Put the words in ABC order.', it, 1)]
    if v == 2:
        it = []
        for i in r.sample(range(1, 25), 4): it.append(f'{{{{{AL[i-1]}}}}} {AL[i]} {{{{{AL[i+1]}}}}}')
        return [F('Write the letter before and after.', it, 2)]
    it = []
    for _ in range(4):
        a, b = r.sample(ABCW, 2); o = [a, b]; it.append(['', o, o.index(min(a, b))])
    return [CH('Which comes first in ABC order? Circle.', it)]

CAPW = ['pakistan', 'monday', 'lahore', 'karachi', 'friday', 'december', 'islamabad', 'sunday', 'quetta', 'july', 'peshawar', 'march']
DOTQ = ['My name is Bilal', 'Where do you live', 'The sky is blue', 'Can I have some water', 'We have a new car', 'What is in the box', 'I love my family', 'Is the shop open']
CAPC = [('My name is Zara.', 'my name is zara.'), ('I live in Lahore.', 'i live in lahore.'), ('We go to school on Monday.', 'we go to school on monday.'), ('Ali and I play cricket.', 'ali and i play cricket.'),
        ('Is it cold in Murree?', 'is it cold in murree?'), ('Sara has a cat.', 'sara has a cat.')]
CAPF = [('i live in karachi.', 'I live in Karachi.'), ('my friend is hamza.', 'My friend is Hamza.'), ('we go to the park on sunday.', 'We go to the park on Sunday.'), ('can i come too?', 'Can I come too?'),
        ('nani lives in multan.', 'Nani lives in Multan.')]
def e_caps(r, v):
    v %= 4
    if v == 0: return [F('Write it with a capital letter.', [f'{w} → {{{{{w.capitalize()}}}}}' for w in pick(r, CAPW, 4)], 2)]
    if v == 1:
        ws = [s + ('{{?}}' if s.split()[0] in ('Where', 'Can', 'What', 'Is') else '{{.}}') for s in pick(r, DOTQ, 4)]
        return [F('Full stop (.) or question mark (?)? Write it.', ws, 1)]
    if v == 2:
        it = []
        for a, b in pick(r, CAPC, 3):
            o, i = opt2(r, a, b); it.append(['', o, i])
        return [CH('Circle the sentence that is written correctly.', it)]
    return [F('Fix the sentence. Write it correctly.', [f'{a} → {{{{{b}}}}}' for a, b in pick(r, CAPF, 2)], 1)]

ENDP = [('bed', 'be{{d}}'), ('drum', 'dru{{m}}'), ('sun', 'su{{n}}'), ('pen', 'pe{{n}}'), ('bread', 'brea{{d}}'), ('broom', 'broo{{m}}'), ('full-moon', 'moo{{n}}'), ('bird', 'bir{{d}}'), ('lemon', 'lemo{{n}}'),
        ('cloud', 'clou{{d}}'), ('gem-stone', 'ge{{m}}'), ('swan', 'swa{{n}}'), ('worm', 'wor{{m}}'), ('raised-hand', 'han{{d}}')]
ENDW = {0: ['bed', 'mud', 'red', 'lid', 'sad'], 1: ['ham', 'jam', 'drum', 'swim', 'him'], 2: ['pen', 'bin', 'sun', 'van', 'ten']}
MN = [('ja_', 0), ('pe_', 1), ('dru_', 0), ('su_', 1), ('swi_', 0), ('te_', 1), ('ha_', 0), ('va_', 1), ('hi_', 0), ('bi_', 1)]
CHG = [('man', 'n', 'd', 'mad'), ('bud', 'd', 'n', 'bun'), ('him', 'm', 'd', 'hid'), ('had', 'd', 'm', 'ham'), ('mud', 'd', 'm', 'mum'), ('gum', 'm', 'n', 'gun'), ('din', 'n', 'd', 'did')]
def e_end(r, v):
    v %= 4
    if v == 0: return [FP('Write the last sound: d, m or n.', [list(x) for x in pick(r, ENDP, 4)], 2)]
    if v == 1:
        ws = []
        for k in range(3): ws += [(w, k) for w in r.sample(ENDW[k], 2)]
        ws = shuf(r, ws); return [SO('Sort by the last sound.', ['ends in d', 'ends in m', 'ends in n'], [w for w, _ in ws], [k for _, k in ws])]
    if v == 2: return [CH('Which letter ends the word? Circle m or n.', [list(x) for x in pick(r, MN, 4)], ['m', 'n'])]
    return [F('Change the last letter. Write the new word.', [f'{a}: change {x} to {y} → {{{{{b}}}}}' for a, x, y, b in pick(r, CHG, 3)], 1)]

SYL = [('cat', 1), ('tiger', 2), ('butterfly', 3), ('sun', 1), ('garden', 2), ('elephant', 3), ('apple', 2), ('rain', 1), ('winter', 2), ('banana', 3), ('moon', 1), ('rainbow', 2), ('umbrella', 3), ('snow', 1), ('pencil', 2), ('potato', 3), ('mango', 2), ('tree', 1)]
TTF = [('A tanka has 5 lines.', 0), ('A tanka must rhyme.', 1), ('The first line of a tanka has 5 syllables.', 0), ('The second line has 7 syllables.', 0), ('A tanka comes from Japan.', 0), ('A tanka has 3 lines.', 1), ('The last two lines have 7 syllables each.', 0)]
L5 = ['Cold wind in the trees', 'Bright sun in the sky', 'Rain taps on the roof', 'Snow falls on the hills']
L7 = ['The birds sing a happy song', 'I wear my warm woolly hat', 'Little ducks swim in the pond', 'The moon shines on the water']
SEAS = [('fog and cold nights', 0), ('hot sun and mangoes', 1), ('new flowers and buds', 2), ('falling leaves', 3), ('woolly hats and scarves', 0), ('ice lollies and fans', 1)]
def e_tanka(r, v):
    v %= 4
    if v == 0: return [F('Clap and count the syllables.', [f'{w}: {{{{{n}}}}}' for w, n in pick(r, SYL, 6)], 3)]
    if v == 1: return [CH('True or false? Circle.', [list(x) for x in pick(r, TTF, 4)], ['True', 'False'])]
    if v == 2:
        it = []
        for a, b in zip(pick(r, L5, 3), pick(r, L7, 3)):
            o, i = opt2(r, a, b); it.append(['', o, i])
        return [CH('Circle the line with 5 syllables.', it)]
    SN = ['winter', 'summer', 'spring', 'autumn']; it = []
    for ph, k in pick(r, SEAS, 4):
        o, i = opt2(r, SN[k], r.choice([x for x in SN if x != SN[k]])); it.append([ph, o, i])
    return [CH('Season words for a tanka. Which season? Circle.', it)]

# remember-question pools (one quick review a day)
G1 = {
    'name': 'Grade 1', 'sid': 'maths',
    'maths': {1: ('Numbers to 20', m_n20), 2: ('Number bonds', m_bonds), 3: ('Addition', m_add), 4: ('Subtraction', m_sub), 5: ('2 times table', m_x2),
              7: ('Shapes and lines', m_shapes), 8: ('Money', m_money), 9: ('Time', m_time), 10: ('Measuring', m_measure),
              12: ('Number names to 20', m_names), 13: ('Comparing numbers', m_compare), 14: ('Adding and taking away stories', m_stories),
              15: ('Place value: tens and ones', m_pv), 16: ('Ordering numbers to 100', m_order)},
    'mrev': {6: [1, 2, 3, 4, 5], 11: [7, 8, 9, 10, 3, 4], 17: [12, 13, 14, 15, 16]},
    'english': {1: ('Nouns and verbs', e_nounverb), 2: ('Adjectives', e_adj), 3: ('Sentences and punctuation', e_sent), 4: ('Pronouns, is/am/are and past tense', e_pron),
                5: ('Blends and long vowels', e_blends), 6: ('Poems about the world', e_poems), 7: ('Reading for meaning', e_read), 8: ('My day and speech bubbles', e_myday),
                9: ('Synonyms and compound words', e_syn), 10: ('Writing a letter', e_letter), 12: ('What is happening? (is + -ing)', e_ing), 13: ('Alphabetical order', e_abc),
                14: ('Capital letters, full stops and question marks', e_caps), 15: ('Ending sounds d, m and n', e_end), 16: ('Tanka poems', e_tanka)},
    'erev': {11: [1, 2, 3, 4, 5, 6, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
    'bonus': {(4, 1), (4, 3), (8, 0), (11, 4), (13, 0), (17, 0)},
}

# =====================================================================================
# GRADE 2 MATHS (numbers to 1000, tables 2 to 5 and 10, money, time, measures, fractions)
# =====================================================================================
def B(x): return '{{' + str(x) + '}}'
def U(n, f):
    """n different items from the maker f (no repeated sums on one page)"""
    out = []
    for _ in range(200):
        x = f()
        if x not in out: out.append(x)
        if len(out) == n: break
    return out
TENSW = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
def words(n):
    if n == 1000: return 'one thousand'
    h, t = n // 100, n % 100; out = []
    if h: out.append(NW[h] + ' hundred')
    if t:
        s = NW[t] if t <= 20 else TENSW[t // 10] + ('-' + NW[t % 10] if t % 10 else '')
        out.append(('and ' if h else '') + s)
    return ' '.join(out)

def m2_pv(r, v):
    v %= 6
    if v == 0:
        ns = r.sample(range(101, 1000), 2)
        return [F('Hundreds, tens and ones.', [f'{n} = {B(n//100)} hundreds, {B(n//10%10)} tens and {B(n%10)} ones' for n in ns], 1)]
    if v == 1:
        ns = r.sample(range(101, 1000), 4)
        return [F('Write the number.', [f'{n//100*100} + {n//10%10*10} + {n%10} = {B(n)}' for n in ns], 2)]
    if v == 2:
        ns = r.sample(range(101, 1000), 2)
        return [F('Write the number in figures.', [f'{words(n)} = {B(n)}' for n in ns], 1)]
    if v == 3:
        it = []
        for _ in range(6):
            a, b = r.sample(range(100, 1000), 2); it.append(f'{a} {B(">" if a > b else "<")} {b}')
        return [F('Write > or <.', it, 3)]
    if v == 4:
        ns = r.sample(range(110, 890), 2)
        return [F('10 more and 100 less.', [f'10 more than {n} is {B(n+10)}. 100 less is {B(n-100)}.' for n in ns], 1)]
    ns = [n for n in r.sample(range(111, 1000), 12) if len(set(str(n))) == 3 and '0' not in str(n)][:4]
    it = []
    for n in ns:
        d = r.choice([0, 1]); dig = str(n)[d]; it.append(f'In {n}, the {dig} is worth {B(int(dig) * (100 if d == 0 else 10))}')
    return [F('What is the digit worth?', it, 2)]

def m2_addA(r, v):
    v %= 4
    if v == 0:
        it = []
        while len(it) < 4:
            a, b = r.randint(15, 68), r.randint(15, 29)
            if a % 10 + b % 10 >= 10 and a + b < 100: it.append(f'{a} + {b} = {B(a+b)}')
        return [F('Add. Carry a ten when you need to.', it, 2)]
    if v == 1:
        it = []
        while len(it) < 4:
            a, b = r.randint(31, 95), r.randint(12, 29)
            if a % 10 < b % 10 and a > b: it.append(f'{a} − {b} = {B(a-b)}')
        return [F('Subtract. Borrow a ten when you need to.', it, 2)]
    if v == 2:
        n1, n2 = r.sample(NAMES, 2); a, b = r.randint(25, 58), r.randint(17, 39); c, d = r.randint(60, 95), r.randint(18, 45)
        return [WP('Word problems.', [f'{n1} has {a} stickers and gets {b} more. Now {n1} has {B(a+b)} stickers.', f'A bus has {c} seats. {d} seats are full. {B(c-d)} seats are empty.'])]
    it = []
    for _ in range(4):
        a, b = r.randint(12, 79), r.randint(11, 19); s = r.choice(['+', '−'])
        if s == '−' and a < b: a, b = b, a
        need = (a % 10 + b % 10 >= 10) if s == '+' else (a % 10 < b % 10)
        it.append([f'{a} {s} {b}', ['yes', 'no'], 0 if need else 1])
    return [CH('Do you need to regroup (carry or borrow)? Circle.', it)]

def m2_addB(r, v):
    v %= 6
    if v == 0:
        it = []
        while len(it) < 4:
            a, b = r.randint(125, 580), r.randint(116, 390)
            if a % 10 + b % 10 >= 10 or a // 10 % 10 + b // 10 % 10 >= 10: it.append(f'{a} + {b} = {B(a+b)}')
        return [F('Add. Carry when you need to.', it, 2)]
    if v == 1:
        it = []
        while len(it) < 4:
            a, b = r.randint(320, 980), r.randint(115, 299)
            if a % 10 < b % 10 or a // 10 % 10 < b // 10 % 10: it.append(f'{a} − {b} = {B(a-b)}')
        return [F('Subtract. Borrow when you need to.', it, 2)]
    if v == 2:
        n1 = r.choice(NAMES); a, b = r.randint(150, 450), r.randint(120, 380); c, d = r.randint(400, 900), r.randint(125, 350)
        return [WP('Shop and school problems.', [f'A shop sold {a} pencils on Monday and {b} on Tuesday. It sold {B(a+b)} pencils in all.', f'Our school has {c} children. {d} are in the hall. {B(c-d)} are in class.'])]
    if v == 3:
        it = []
        for _ in range(4):
            a, b = r.randint(110, 600), r.randint(110, 390); it.append(f'{a+b} − {b} = {B(a)}')
        return [F('Check it: take away to undo the adding.', it, 2)]
    if v == 4:
        it = []
        for _ in range(3):
            a, b = r.randint(115, 480), r.randint(115, 480); s = a + b; wrong = s + r.choice([10, -10, 100])
            sh = r.choice([s, wrong]); it.append([f'{a} + {b} = {sh}', ['right', 'wrong'], 0 if sh == s else 1])
        return [CH('Spot the mistake. Right or wrong? Circle.', it)]
    return m2_addA(r, r.choice([0, 1, 3]))

def m2_x2510(r, v):
    v %= 5
    if v == 0:
        def f(): t = r.choice([2, 5, 10]); n = r.randint(2, 12); return f'{n} × {t} = {B(n*t)}'
        return [F('Multiply.', U(4, f), 2)]
    if v == 1:
        rows = []
        for st in (5, 10):
            s = st * r.randint(0, 3); seq = [str(s + st * i) for i in range(6)]
            for i in r.sample(range(1, 6), 3): seq[i] = B(seq[i])
            rows.append('|'.join(seq))
        return [BX('Count in 5s and 10s.', rows)]
    if v == 2:
        def f(): g, n = r.randint(2, 9), r.choice([2, 5, 10]); return f'{g} groups of {n} = {B(g*n)}'
        return [F('Groups of. Write the total.', U(4, f), 2)]
    if v == 3:
        a, b = r.randint(3, 9), r.randint(3, 9)
        pool = [f'One hand has 5 fingers. {a} hands have {B(5*a)} fingers.', f'Pencils come in packs of 10. {b} packs have {B(10*b)} pencils.',
                f'A pair has 2 socks. {a} pairs have {B(2*a)} socks.', f'A Rs 5 coin is worth 5 rupees. {b} coins are worth Rs {B(5*b)}.']
        return [WP('Word problems.', pick(r, pool, 2))]
    def f(): t = r.choice([2, 5, 10]); n = r.randint(2, 12); return f'{t} × {B(n)} = {n*t}'
    return [F('Write the missing number.', U(4, f), 2)]

def m2_money(r, v):
    v %= 5
    if v == 0:
        def f(): a, b = r.choice([10, 20, 50, 100]), r.choice([5, 10, 20, 50]); return f'Rs {a} + Rs {b} = Rs {B(a+b)}'
        return [F('How much money?', U(4, f), 2)]
    if v == 1:
        it = []
        for p in r.sample([15, 25, 35, 40, 45, 55, 60, 65, 70, 85, 90], 4): it.append(f'Rs 100 − Rs {p} = Rs {B(100-p)}')
        return [F('Change from Rs 100.', it, 2)]
    if v == 2:
        items = [('a kite', 45), ('a book', 120), ('a ball', 80), ('a box of crayons', 150), ('a lunch box', 220), ('a water bottle', 180), ('a cap', 95)]
        (n1, p1), (n2, p2) = r.sample(items, 2); nm = r.choice(NAMES); (n3, p3) = r.choice(items)
        return [WP('Bazaar problems.', [f'{nm} buys {n1} for Rs {p1} and {n2} for Rs {p2}. That is Rs {B(p1+p2)} altogether.', f'{n3.capitalize()} costs Rs {p3}. Pay with Rs 500. The change is Rs {B(500-p3)}.'])]
    if v == 3:
        it = []
        while len(it) < 3:
            k, nt = r.randint(2, 5), r.choice([10, 20, 50]); x = r.choice([50, 75, 100, 150, 200])
            if k * nt == x: continue
            o, i = opt2(r, f'{k} × Rs {nt}', f'Rs {x}'); it.append(['', o, i if k * nt > x else 1 - i])
        return [CH('Which is worth more? Circle.', it)]
    it = []
    for t in r.sample([30, 60, 70, 120, 150, 550, 520, 600], 4):
        big = max(x for x in (10, 20, 50, 100, 500) if x < t); it.append(f'Rs {t} = Rs {big} + Rs {B(t-big)}')
    return [F('Make the amount with two notes.', it, 2)]

def m2_time(r, v):
    v %= 5
    if v == 0:
        return [CL('What time is it? Write the time.', [[h, r.choice([15, 45, 30, 15, 45])] for h in r.sample(range(1, 13), 3)])]
    if v == 1:
        pool = ['1 hour = {{60}} minutes', 'half an hour = {{30}} minutes', 'a quarter of an hour = {{15}} minutes', '2 hours = {{120}} minutes',
                '1 day = {{24}} hours', '1 week = {{7}} days', '1 year = {{12}} months', '2 weeks = {{14}} days', '1 minute = {{60}} seconds']
        return [F('Minutes, hours, days.', pick(r, pool, 4), 2)]
    if v == 2:
        it = []
        for _ in range(2):
            i, k = r.randint(0, 6), r.randint(2, 5); it.append(f'Today is {DAYS_W[i]}. In {k} days it will be {B(DAYS_W[(i+k)%7])}.')
        return [F('Days later.', it, 1)]
    if v == 3:
        pool = [('How many days in April?', '30', '31'), ('How many days in a year (not a leap year)?', '365', '366'), ('Which month can have 29 days?', 'February', 'March'),
                ('Which is longer?', '70 minutes', '1 hour'), ('Quarter past 4 is ...', '4:15', '4:45'), ('Quarter to 6 is ...', '5:45', '6:15'),
                ('The month after December is ...', 'January', 'November'), ('How many days in July?', '31', '30')]
        it = []
        for q, a, b in pick(r, pool, 4):
            o, i = opt2(r, a, b); it.append([q, o, i])
        return [CH('Circle the answer.', it)]
    pool = [("quarter past 3", '3:15'), ("half past 7", '7:30'), ("quarter to 9", '8:45'), ("quarter past 11", '11:15'), ("quarter to 2", '1:45'), ("half past 10", '10:30'), ("quarter to 12", '11:45')]
    return [F('Write the time in numbers.', [f'{a} = {B(b)}' for a, b in pick(r, pool, 4)], 2)]

def m2_measure(r, v):
    v %= 5
    if v == 0:
        pool = [('the length of a pencil', 'cm', 'm'), ('the height of a building', 'm', 'cm'), ('the mass of a bag of rice', 'kg', 'g'), ('the mass of a pencil', 'g', 'kg'),
                ('the water in a bucket', 'litres', 'ml'), ('medicine on a spoon', 'ml', 'litres'), ('the length of a classroom', 'm', 'cm'), ('the mass of an apple', 'g', 'kg'),
                ('the juice in a glass', 'ml', 'litres'), ('the mass of a goat', 'kg', 'g')]
        it = []
        for t, a, b in pick(r, pool, 4):
            o, i = opt2(r, a, b); it.append([t, o, i])
        return [CH('Which unit would you use? Circle.', it)]
    if v == 1:
        pool = ['1 m = {{100}} cm', '2 m = {{200}} cm', '1 kg = {{1000}} g', '3 kg = {{3000}} g', '1 litre = {{1000}} ml', '2 litres = {{2000}} ml',
                'half a metre = {{50}} cm', 'half a kilogram = {{500}} g', 'half a litre = {{500}} ml']
        return [F('Change the units.', pick(r, pool, 4), 2)]
    if v == 2:
        it = []
        while len(it) < 3:
            m, c = r.randint(1, 3), r.choice([60, 90, 120, 150, 180, 250, 320])
            if c == 100 * m: continue
            o, i = opt2(r, f'{m} m', f'{c} cm'); it.append(['', o, i if 100 * m > c else 1 - i])
        return [CH('Which is longer? Circle.', it)]
    if v == 3:
        a, b = r.randint(40, 90), r.randint(10, 35); c, d = r.randint(2, 6), r.randint(2, 5)
        return [WP('Measuring problems.', [f'A ribbon is {a} cm long. Sara cuts off {b} cm. {B(a-b)} cm is left.', f'A bag of flour has a mass of {c} kg. {d} bags have a mass of {B(c*d)} kg.'])]
    it = []
    for u in r.sample(['cm', 'kg', 'ml', 'm', 'g', 'litres'], 4):
        a, b = (r.randint(120, 450), r.randint(50, 300)) if u in ('ml', 'g') else (r.randint(12, 60), r.randint(5, 30))
        it.append(f'{a} {u} + {b} {u} = {B(a+b)} {u}')
    return [F('Add the measures.', it, 2)]

SOL3 = [('cube', 6, 12, 8), ('cuboid', 6, 12, 8), ('square-based pyramid', 5, 8, 5), ('triangular prism', 5, 9, 6)]
LSYM = [('A', 0), ('B', 0), ('C', 0), ('F', 1), ('G', 1), ('H', 0), ('J', 1), ('L', 1), ('M', 0), ('N', 1), ('P', 1), ('R', 1), ('T', 0), ('U', 0), ('V', 0), ('Z', 1)]
def m2_shapes(r, v):
    v %= 5
    if v == 0:
        return [F('Faces, edges and corners.', [f'A {n} has {B(f)} faces, {B(e)} edges and {B(c)} corners.' for n, f, e, c in pick(r, SOL3, 2)], 1)]
    if v == 1:
        return [CH('Does the capital letter have a line of symmetry? Circle.', [[f'the letter {l}', ['yes', 'no'], k] for l, k in pick(r, LSYM, 4)])]
    if v == 2:
        pool = [('a tin of beans', 'cylinder', 'cone'), ('a dice', 'cube', 'sphere'), ('a football', 'sphere', 'cylinder'), ('a cereal box', 'cuboid', 'cone'),
                ('a party hat', 'cone', 'cube'), ('an orange', 'sphere', 'cuboid'), ('a brick', 'cuboid', 'sphere'), ('an ice cream cone', 'cone', 'cylinder')]
        it = []
        for t, a, b in pick(r, pool, 4):
            o, i = opt2(r, a, b); it.append([t, o, i])
        return [CH('Name the 3D shape. Circle.', it)]
    if v == 3:
        pool = ['I have 6 square faces. I am a {{cube}}.', 'I have 1 curved face and no edges. I am a {{sphere}}.', 'I have a circle face, a curved face and a point. I am a {{cone}}.',
                'I have 2 circle faces and 1 curved face. I am a {{cylinder}}.', 'I have a square base and 4 triangle faces. I am a {{pyramid}}.']
        return [F('Shape riddles.', pick(r, pool, 2), 1)]
    pool = [('A square has 4 lines of symmetry.', 0), ('A rectangle has 4 lines of symmetry.', 1), ('A cube has 8 corners.', 0), ('A cylinder has corners.', 1),
            ('A sphere can roll.', 0), ('A cone has 2 flat faces.', 1), ('The letter H is symmetrical.', 0), ('A cuboid has 6 faces.', 0)]
    return [CH('True or false? Circle.', [list(x) for x in pick(r, pool, 4)], ['True', 'False'])]

def m2_half(r, v):
    v %= 5
    if v == 0:
        return [F('Find half.', [f'Half of {2*k} = {B(k)}' for k in r.sample(range(3, 26), 4)], 2)]
    if v == 1:
        return [F('Find a quarter.', [f'A quarter of {4*k} = {B(k)}' for k in r.sample(range(2, 11), 4)], 2)]
    if v == 2:
        pool = [('A cake is cut into 2 equal parts.', 0), ('A roti is torn into 2 parts, one big and one small.', 1), ('An apple is cut into 2 parts of the same size.', 0),
                ('A square is cut into 4 equal parts.', 1), ('A ribbon is cut into 2 equal pieces.', 0), ('A pizza is cut into 3 equal slices.', 1)]
        return [CH('Is it cut into halves? Circle.', [list(x) for x in pick(r, pool, 4)], ['yes', 'no'])]
    if v == 3:
        pool = ['2 quarters = {{1}} half', '4 quarters = {{1}} whole', '2 halves = {{1}} whole', '1 half = {{2}} quarters', 'Half of 1 hour = {{30}} minutes',
                'A quarter of 1 hour = {{15}} minutes', 'Half of Rs 100 = Rs {{50}}', 'A quarter of Rs 100 = Rs {{25}}']
        return [F('Halves and quarters.', pick(r, pool, 4), 2)]
    a, b = r.randint(4, 15), r.randint(2, 6); n1 = r.choice(NAMES)
    return [WP('Word problems.', [f'{n1} has {2*a} sweets and gives half to a friend. {n1} gives away {B(a)} sweets.', f'There are {4*b} children. A quarter of them walk to school. {B(b)} children walk.'])]

def m2_pict(r, v):
    v %= 5
    if v == 0:
        a, b, c = r.sample(range(2, 7), 3)
        return [F(f'Each ★ stands for 2 children. Mango {"★"*a}, Apple {"★"*b}, Banana {"★"*c}. How many children chose each fruit?',
                  [f'Mango: {B(2*a)}', f'Apple: {B(2*b)}', f'Banana: {B(2*c)}', f'In all: {B(2*(a+b+c))}'], 2)]
    if v == 1:
        def f(): g, x = r.randint(1, 4), r.randint(1, 4); return f'{g} groups of 5 and {x} more = {B(5*g+x)}'
        return [F('Tally marks come in groups of 5. How many?', U(4, f), 2)]
    if v == 2:
        a, b, c = r.sample(range(4, 16), 3)
        return [WP(f'Class 2 voted: cricket {a}, football {b}, hockey {c}.', [f'How many children voted altogether? {B(a+b+c)}', f'How many more chose cricket than hockey? {B(abs(a-c))}' if a > c else f'How many more chose hockey than cricket? {B(c-a)}'])]
    if v == 3:
        d = dict(zip(['red', 'blue', 'green', 'yellow'], r.sample(range(3, 12), 4))); top = max(d, key=d.get); low = min(d, key=d.get)
        txt = ', '.join(f'{k} {n}' for k, n in d.items())
        o1, i1 = opt2(r, top, low); o2, i2 = opt2(r, low, top)
        return [CH(f'Favourite colours: {txt}.', [['Which colour is the most liked?', o1, i1], ['Which colour is the least liked?', o2, i2]])]
    it = []
    for k in r.sample(range(2, 7), 4): it.append(f'{"★"*k} = {B(5*k)} books')
    return [F('Each ★ stands for 5 books. How many books?', it, 2)]

def m2_div(r, v):
    v %= 5
    if v == 0:
        def f(): t = r.choice([2, 5, 10]); n = r.randint(2, 10); return f'{n*t} ÷ {t} = {B(n)}'
        return [F('Divide.', U(4, f), 2)]
    if v == 1:
        it = []
        for _ in range(2):
            k = r.choice([2, 5, 10]); n = r.randint(2, 9); t = r.choice(['sweets', 'marbles', 'stickers', 'biscuits'])
            it.append(f'{n*k} {t} are shared equally by {k} children. Each child gets {B(n)}.')
        return [F('Share equally.', it, 1)]
    if v == 2:
        def f(): k = r.choice([2, 5, 10]); n = r.randint(2, 10); return f'Groups of {k} in {n*k}: {B(n)}'
        return [F('How many groups?', U(4, f), 2)]
    if v == 3:
        a, b = r.randint(2, 9), r.randint(2, 9)
        return [WP('Word problems.', [f'{5*a} children make teams of 5. There are {B(a)} teams.', f'Rs {10*b} is shared equally by 10 friends. Each friend gets Rs {B(b)}.'])]
    it = []
    for _ in range(2):
        a, b = r.randint(2, 10), r.choice([2, 5, 10]); it.append(f'{a} × {b} = {a*b}, so {a*b} ÷ {b} = {B(a)}')
    return [F('Fact families.', it, 1)]

def m2_x34(r, v):
    v %= 6
    if v == 0: return [F('The 3 times table.', [f'{n} × 3 = {B(3*n)}' for n in r.sample(range(1, 13), 4)], 2)]
    if v == 1: return [F('The 4 times table.', [f'{n} × 4 = {B(4*n)}' for n in r.sample(range(1, 13), 4)], 2)]
    if v == 2:
        rows = []
        for st in (3, 4):
            s = st * r.randint(0, 3); seq = [str(s + st * i) for i in range(6)]
            for i in r.sample(range(1, 6), 3): seq[i] = B(seq[i])
            rows.append('|'.join(seq))
        return [BX('Count in 3s and 4s.', rows)]
    if v == 3:
        a, b = r.randint(3, 9), r.randint(3, 9)
        pool = [f'A tricycle has 3 wheels. {a} tricycles have {B(3*a)} wheels.', f'A chair has 4 legs. {b} chairs have {B(4*b)} legs.',
                f'A triangle has 3 sides. {b} triangles have {B(3*b)} sides.', f'A car has 4 wheels. {a} cars have {B(4*a)} wheels.']
        return [WP('Word problems.', pick(r, pool, 2))]
    if v == 4:
        def f(): t, n = r.choice([3, 4]), r.randint(2, 12); ans = t * n; sh = r.choice([ans, ans + t, ans - 1]); return [f'{n} × {t} = {sh}', ['right', 'wrong'], 0 if sh == ans else 1]
        return [CH('Right or wrong? Circle.', U(4, f))]
    def f(): a, b = r.choice([3, 4]), r.randint(5, 12); return f'{a} × {b} = {b} × {B(a)}'
    return [F('Turn it around.', U(4, f), 2)]

def m2_frac(r, v):
    v %= 6
    if v == 0: return [F('Find a third.', [f'1/3 of {3*k} = {B(k)}' for k in r.sample(range(2, 11), 4)], 2)]
    if v == 1:
        def mk():
            f = r.choice(['1/2', '1/4', '1/3', '3/4']); k = r.randint(2, 8)
            n, a = {'1/2': (2 * k, k), '1/4': (4 * k, k), '1/3': (3 * k, k), '3/4': (4 * k, 3 * k)}[f]; return f'{f} of {n} = {B(a)}'
        return [F('Find the fraction of the amount.', U(4, mk), 2)]
    if v == 2:
        it = []
        for _ in range(3):
            n = r.choice([3, 4, 5, 6, 8]); m = r.randint(1, n - 1); t = r.choice(['pizza', 'cake', 'chocolate bar', 'roti'])
            o, i = opt2(r, f'{m}/{n}', f'{n-m}/{n}' if n - m != m else f'{m}/{n+1}'); it.append([f'A {t} has {n} equal parts. {m} are eaten. What fraction is eaten?', o, i])
        return [CH('Circle the fraction.', it)]
    if v == 3:
        pool = [('A cake is cut into 4 equal slices.', 0), ('A paper is torn into 3 pieces of different sizes.', 1), ('A pizza is cut into 3 slices of the same size.', 0),
                ('A rope is cut into 4 pieces, two long and two short.', 1), ('A square is folded into 2 equal halves.', 0), ('A chapati is broken into 2 uneven bits.', 1)]
        return [CH('Are the parts equal? Circle.', [list(x) for x in pick(r, pool, 4)], ['yes', 'no'])]
    if v == 4:
        a, b = r.randint(2, 6), r.randint(2, 6); n = r.choice(NAMES)
        return [WP('Fraction stories.', [f'There are {3*a} mangoes. 1/3 of them are ripe. {B(a)} mangoes are ripe.', f'{n} has Rs {4*b*5}. {n} spends 1/4 of it. {n} spends Rs {B(b*5)}.'])]
    pool = ['2/4 = {{1}}/2', '1/2 = {{2}}/4', '3 thirds make {{1}} whole', '4 quarters make {{1}} whole', '2 quarters make {{1}} half', '2 halves make {{1}} whole']
    return [F('Equal fractions.', pick(r, pool, 4), 2)]

def hm(h, m):
    h = (h + m // 60 - 1) % 12 + 1; return f'{h}:{m % 60:02d}'
def m2_time5(r, v):
    v %= 6
    if v == 0: return [CL('What time is it? Write the time.', [[h, r.choice([5, 10, 20, 25, 35, 40, 50, 55])] for h in r.sample(range(1, 13), 3)])]
    if v == 1:
        return [F('The minute hand counts in fives.', [f'Minute hand on {k}: {B(5*k)} minutes past' for k in r.sample(range(1, 12), 4)], 2)]
    if v == 2:
        def f():
            h = r.randint(1, 12); m = r.choice([5, 10, 20, 25])
            return f'{m} past {h} = {B(hm(h, m))}' if r.random() < .5 else f'{m} to {h % 12 + 1} = {B(hm(h, 60 - m))}'
        return [F('Write the time in numbers.', U(4, f), 2)]
    if v == 3:
        it = []
        for _ in range(2):
            h = r.randint(1, 11); a = r.choice([0, 5, 10, 15]); b = a + r.choice([15, 20, 25, 30, 35])
            it.append(f'From {hm(h, a)} to {hm(h, b)} is {B(b-a)} minutes.')
        return [F('How long?', it, 1)]
    if v == 4:
        it = []
        for _ in range(2):
            h = r.randint(1, 12); m = r.choice([20, 35, 45, 50, 55]); k = r.choice([10, 15, 20])
            it.append(f'{k} minutes after {hm(h, m)} is {B(hm(h, m + k))}.')
        return [F('Before and after.', it, 1)]
    n = r.choice(NAMES); h = r.randint(2, 6); a = r.choice([10, 15, 20]); d = r.choice([20, 25, 30])
    return [WP('Time stories.', [f'{n} starts homework at {hm(h, a)} and works for {d} minutes. {n} finishes at {B(hm(h, a + d))}.', f'Lunch break is from 12:30 to 1:05. It lasts {B(35)} minutes.'])]

# =====================================================================================
# GRADE 2 ENGLISH (former Grade 3 work: CLAUDE.md "English is one level up")
# =====================================================================================
POS4 = [('mountain', 0), ('teacher', 0), ('happiness', 0), ('swim', 1), ('laugh', 1), ('build', 1), ('bright', 2), ('noisy', 2), ('gentle', 2), ('quickly', 3), ('softly', 3), ('yesterday', 3)]
PRON2 = ['Ali and I → {{we}}', 'the girls → {{they}}', 'my mother → {{she}}', 'the book → {{it}}', 'Bilal → {{he}}', 'the boys and I → {{we}}', 'Grandpa → {{he}}', 'the pencils → {{they}}']
ADVS = [('The tortoise walked slowly.', 'slowly', 'walked'), ('Sara sang sweetly.', 'sweetly', 'sang'), ('The dog barked loudly.', 'loudly', 'dog'), ('We will play tomorrow.', 'tomorrow', 'play'),
        ('He finished his work quickly.', 'quickly', 'work'), ('The baby slept peacefully.', 'peacefully', 'baby')]
ADJS2 = [('The tall boy ran to school.', 'tall', 'ran'), ('A shiny car stopped here.', 'shiny', 'car'), ('We ate juicy mangoes.', 'juicy', 'ate'), ('The old house was empty.', 'old', 'house'),
         ('My little sister laughed.', 'little', 'sister'), ('Ali wore a woolly hat.', 'woolly', 'hat')]
def e2_pos(r, v):
    v %= 4
    if v == 0: return [CH('Noun, verb, adjective or adverb? Circle.', [list(x) for x in pick(r, POS4, 4)], ['noun', 'verb', 'adjective', 'adverb'])]
    if v == 1: return [F('Write a pronoun for the words.', pick(r, PRON2, 4), 2)]
    src = ADVS if v == 2 else ADJS2; it = []
    for s, a, b in pick(r, src, 4):
        o, i = opt2(r, a, b); it.append([s, o, i])
    return [CH('Circle the adverb.' if v == 2 else 'Circle the adjective.', it)]

PRE = ['un + happy = {{unhappy}}', 're + write = {{rewrite}}', 'un + lock = {{unlock}}', 're + fill = {{refill}}', 'un + kind = {{unkind}}', 're + play = {{replay}}', 'dis + agree = {{disagree}}', 'un + tidy = {{untidy}}']
SUF = ['care + ful = {{careful}}', 'help + less = {{helpless}}', 'teach + er = {{teacher}}', 'hope + ful = {{hopeful}}', 'fear + less = {{fearless}}', 'farm + er = {{farmer}}', 'play + ful = {{playful}}', 'paint + er = {{painter}}', 'use + less = {{useless}}']
MEAN = [('unkind', 'not kind', 'very kind'), ('redo', 'do again', 'not do'), ('careless', 'without care', 'full of care'), ('joyful', 'full of joy', 'without joy'),
        ('baker', 'a person who bakes', 'a cake'), ('reread', 'read again', 'not read'), ('painless', 'without pain', 'full of pain'), ('unsafe', 'not safe', 'safe again')]
FIX = [('___tidy (not tidy)', ['un', 're'], 0), ('___fill (fill again)', ['un', 're'], 1), ('pain___ (with no pain)', ['ful', 'less'], 1), ('colour___ (full of colour)', ['ful', 'less'], 0),
       ('___agree (not agree)', ['dis', 're'], 0), ('___build (build again)', ['un', 're'], 1), ('sing___ (a person who sings)', ['er', 'less'], 0), ('help___ (giving help)', ['ful', 'less'], 0)]
def e2_fix(r, v):
    v %= 4
    if v == 0: return [F('Add the prefix. Write the new word.', pick(r, PRE, 4), 2)]
    if v == 1: return [F('Add the suffix. Write the new word.', pick(r, SUF, 4), 2)]
    if v == 2:
        it = []
        for w, a, b in pick(r, MEAN, 4):
            o, i = opt2(r, a, b); it.append([w, o, i])
        return [CH('What does it mean? Circle.', it)]
    return [CH('Which prefix or suffix fits? Circle.', [list(x) for x in pick(r, FIX, 4)])]

TOPS = [('cats', 'Cats make wonderful pets.', 'My cat ate some fish.'), ('the beach', 'A day at the beach is full of fun.', 'The sand was hot.'),
        ('our school', 'Our school is a happy place to learn.', 'The bell rang at nine.'), ('winter', 'Winter in Lahore is cold and foggy.', 'I have a red scarf.'),
        ('healthy food', 'Eating healthy food keeps us strong.', 'I ate an apple today.'), ('Eid', 'Eid is a time for family and sharing.', 'We ate sweets.')]
ODD = [('Our school garden', 'We grow roses there.', 'I like aeroplanes.'), ('Looking after a pet', 'Give your pet fresh water.', 'Lahore is a big city.'),
       ('A rainy day', 'We splashed in the puddles.', 'My uncle is a pilot.'), ('Making tea', 'Boil the water first.', 'Football is a fun game.'),
       ('The zoo', 'The lions were sleeping.', 'I lost my pencil at home.')]
PTF = [('A paragraph is about one main idea.', 0), ('The topic sentence is often the first sentence.', 0), ('Every sentence in a paragraph can be about something different.', 1),
       ('We start a new paragraph on a new line.', 0), ('A paragraph has only one sentence.', 1), ('Linking words like first and then help the reader.', 0)]
def e2_para(r, v):
    v %= 4
    if v == 0:
        it = []
        for t, a, b in pick(r, TOPS, 3):
            o, i = opt2(r, a, b); it.append([f'About {t}:', o, i])
        return [CH('Which is the better topic sentence? Circle.', it)]
    if v == 1:
        it = []
        for t, a, b in pick(r, ODD, 3):
            o, i = opt2(r, b, a); it.append([f'{t}:', o, i])
        return [CH('Which sentence does not belong in the paragraph? Circle.', it)]
    if v == 2:
        return [BK(['First', 'Next', 'Then', 'Finally']), F('Fill in the linking words from the box.', ['{{First}}, wash your hands. {{Next}}, take two slices of bread.', '{{Then}}, spread the butter. {{Finally}}, eat your sandwich!'], 1)]
    return [CH('True or false? Circle.', [list(x) for x in pick(r, PTF, 4)], ['True', 'False'])]

CPN = [('Lahore', 1), ('city', 0), ('Monday', 1), ('river', 0), ('Indus', 1), ('teacher', 0), ('Pakistan', 1), ('mountain', 0), ('January', 1), ('school', 0), ('Karachi', 1), ('girl', 0)]
PLU = [('child', 'children'), ('mouse', 'mice'), ('man', 'men'), ('woman', 'women'), ('tooth', 'teeth'), ('foot', 'feet'), ('sheep', 'sheep'), ('leaf', 'leaves'), ('knife', 'knives'),
       ('baby', 'babies'), ('box', 'boxes'), ('lady', 'ladies'), ('wolf', 'wolves'), ('bus', 'buses'), ('city', 'cities'), ('dish', 'dishes'), ('potato', 'potatoes')]
TNS = [('I played cricket yesterday.', 0), ('She is reading a book.', 1), ('We will go to Murree.', 2), ('Ali eats an apple every day.', 1), ('They visited Nani last week.', 0),
       ('I will help you tomorrow.', 2), ('The baby cried all night.', 0), ('Birds build nests in spring.', 1), ('It will rain soon.', 2)]
IRR = [('go', 'went'), ('eat', 'ate'), ('see', 'saw'), ('run', 'ran'), ('write', 'wrote'), ('take', 'took'), ('come', 'came'), ('sit', 'sat'), ('drink', 'drank'), ('swim', 'swam'),
       ('give', 'gave'), ('make', 'made'), ('buy', 'bought'), ('sing', 'sang')]
def e2_ntense(r, v):
    v %= 4
    if v == 0: return [CH('Common or proper noun? Circle.', [list(x) for x in pick(r, CPN, 4)], ['common', 'proper'])]
    if v == 1: return [F('Write the plural.', [f'{a} → {B(b)}' for a, b in pick(r, PLU, 4)], 2)]
    if v == 2: return [CH('Past, present or future? Circle.', [list(x) for x in pick(r, TNS, 4)], ['past', 'present', 'future'])]
    return [F('Write the past tense.', [f'{a} → {B(b)}' for a, b in pick(r, IRR, 4)], 2)]

MAGE = [('cap', 'cape'), ('kit', 'kite'), ('hop', 'hope'), ('cub', 'cube'), ('tap', 'tape'), ('pin', 'pine'), ('not', 'note'), ('man', 'mane'), ('rob', 'robe'), ('tub', 'tube'), ('fin', 'fine'), ('hat', 'hate')]
SIL = ['{{k}}nife', '{{w}}rite', 'lam{{b}}', 'com{{b}}', '{{k}}nee', '{{w}}rist', 'thum{{b}}', '{{k}}nock', '{{w}}rong', '{{g}}nome', '{{k}}not', 'clim{{b}}']
EDS = [('jumped', 0), ('played', 1), ('wanted', 2), ('helped', 0), ('called', 1), ('painted', 2), ('looked', 0), ('opened', 1), ('needed', 2), ('kicked', 0), ('cleaned', 1), ('landed', 2), ('washed', 0), ('rained', 1), ('shouted', 2)]
SPW = [('lamb', 'lam'), ('thumb', 'thum'), ('knee', 'nee'), ('wrist', 'rist'), ('hope', 'hoap'), ('bone', 'boan'), ('flute', 'floot'), ('smile', 'smial'), ('comb', 'coam'), ('knock', 'nock')]
def e2_spell(r, v):
    v %= 4
    if v == 0: return [F('Add magic e. Write the new word.', [f'{a} → {B(b)}' for a, b in pick(r, MAGE, 4)], 2)]
    if v == 1: return [F('Write the silent letter.', pick(r, SIL, 6), 3)]
    if v == 2: return [CH('How does the -ed end sound? Circle.', [list(x) for x in pick(r, EDS, 4)], ['t', 'd', 'id'])]
    it = []
    for a, b in pick(r, SPW, 4):
        o, i = opt2(r, a, b); it.append(['', o, i])
    return [CH('Circle the right spelling.', it)]

RHY2 = [('boat', 'coat', 'boot'), ('shore', 'more', 'share'), ('hill', 'still', 'hall'), ('sea', 'tree', 'say'), ('high', 'sky', 'hay'), ('light', 'bright', 'late'),
        ('play', 'day', 'pie'), ('wind', 'grinned', 'wound'), ('green', 'seen', 'grin'), ('town', 'down', 'tan')]
PWORD = [('A verse is ...', 'a group of lines in a poem', 'one word'), ('Rhyming words ...', 'end with the same sound', 'start with the same letter'),
         ('An acrostic poem ...', 'uses the letters of a word to start each line', 'has no lines'), ('The poet is ...', 'the person who wrote the poem', 'the name of the poem'),
         ('Rhythm is ...', 'the beat of a poem', 'the colour of a poem'), ('The title is ...', 'the name of the poem', 'the last line')]
FAM2 = {'-oat': ['boat', 'coat', 'goat', 'float'], '-ight': ['light', 'night', 'bright', 'sight'], '-all': ['ball', 'tall', 'wall', 'small'], '-ing': ['sing', 'ring', 'king', 'swing'], '-ake': ['cake', 'lake', 'make', 'snake']}
def e2_poems(r, v):
    v %= 4
    if v == 0:
        it = []
        for w, a, b in pick(r, RHY2, 4):
            o, i = opt2(r, a, b); it.append([w, o, i])
        return [CH('Circle the word that rhymes.', it)]
    if v == 1:
        it = []
        for q, a, b in pick(r, PWORD, 3):
            o, i = opt2(r, a, b); it.append([q, o, i])
        return [CH('Poem words. Circle the meaning.', it)]
    if v == 2: return [F('Clap and count the syllables.', [f'{w}: {B(n)}' for w, n in pick(r, SYL, 6)], 3)]
    fams = r.sample(list(FAM2), 3); ws = []
    for k, f in enumerate(fams): ws += [(w, k) for w in r.sample(FAM2[f], 2)]
    ws = shuf(r, ws); return [SO('Sort the rhyming words.', fams, [w for w, _ in ws], [k for _, k in ws])]

PASS2 = [
    ('The Markhor', 'The markhor is the national animal of Pakistan. It is a wild goat with long, twisted horns. Markhors live high in the mountains of the north, where they climb steep rocks to find leaves and grass. People now protect them so that their numbers can grow.',
     ('The markhor is a special wild goat of Pakistan.', 'Goats like to eat grass.'), [('Why must markhors be good climbers?', 'They live on steep mountains.', 'They live near the sea.'), ('Why do people protect markhors?', 'So there will be more of them.', 'So their horns grow longer.')]),
    ('Crossing the Road', "Hamza and his Abbu wait at the zebra crossing. They look right, then left, then right again. When the road is clear, they walk across. Hamza holds Abbu's hand all the way. Crossing safely takes a minute, but it keeps everyone safe.",
     ('How to cross the road safely.', "Hamza's new shoes."), [('Why do they look both ways?', 'to check for cars', 'to find a friend'), ('Is Hamza a small boy or a grown-up?', 'a small boy', 'a grown-up')]),
    ('The School Garden', 'Class 2 has a small garden behind the school. Every Monday the children water the plants and pull out the weeds. In spring the garden is full of marigolds and roses. The children feel proud when visitors stop to look.',
     ('Class 2 looks after a school garden.', 'Visitors come to school by bus.'), [('How do the children feel about their garden?', 'proud and happy', 'bored'), ('Why do they pull out the weeds?', 'to help the flowers grow', 'to make a mess')]),
    ('A Cold Morning', 'Zara woke up and saw her breath like smoke in the air. Frost covered the grass outside, and Ammi was making hot tea in the kitchen. Zara put on her thick jumper, a scarf and gloves before she went out.',
     ('It was a very cold morning.', 'Zara likes tea.'), [('What season is it?', 'winter', 'summer'), ('Why did Zara wear gloves?', 'to keep her hands warm', 'to play cricket')]),
    ('The Missing Book', 'Usman could not find his maths book anywhere. He looked in his bag, under his bed and on the shelf. At last his little sister came in holding it. She had been drawing pictures inside! Usman laughed and gave her a notebook of her own.',
     ('Usman finds his missing book.', "Usman's sister goes to school."), [('Was Usman angry at the end?', 'No, he laughed.', 'Yes, he shouted.'), ('Why did Usman give his sister a notebook?', 'so she can draw in her own book', 'because she was hungry')]),
    ('The Camel', 'Camels live in hot, dry deserts like the Thar Desert in Pakistan. They can walk for days without drinking water. Their wide feet stop them sinking into the soft sand, and long eyelashes keep the sand out of their eyes.',
     ('Camels are made for life in the desert.', 'The Thar Desert is very big.'), [('Why are wide feet useful in the desert?', 'They help camels walk on sand.', 'They help camels swim.'), ('Why is a camel useful on a long desert trip?', 'It can go for days without water.', 'It can fly.')]),
    ('Helping Nani', "On Sunday, Mariam went to Nani's house. Nani's knees hurt, so Mariam carried the shopping bags and swept the yard. In the evening Nani made kheer as a thank-you.",
     ('Mariam helps her grandmother.', 'Nani has a big yard.'), [('Why did Mariam carry the bags?', "Nani's knees hurt.", 'The bags were empty.'), ('How did Nani feel about the help?', 'thankful', 'angry')]),
]
def e2_read(r, v, k=None):
    t, txt, (ma, mb), infs = PASS2[(v if k is None else k) % len(PASS2)]
    o, i = opt2(r, ma, mb); it = []
    for q, a, b in infs:
        o2, i2 = opt2(r, a, b); it.append([q, o2, i2])
    return [PA(f'<b>{t}</b><br>{txt}'), CH('What is the main idea? Circle.', [['', o, i]]), CH('Think and circle.', it)]
e2_read.reads = len(PASS2)

TTYPE = [('Please come to my party on Friday at 4 pm.', 0), ('First, cut the lemon. Next, squeeze the juice.', 1), ('Dear Diary, today I went to the zoo.', 2),
         ('You are invited to our school fun fair!', 0), ('Stir the water until the sugar melts.', 1), ('Today was the best day of my life.', 2)]
BOSS = [('Mix the flour and water.', 'Mix', 'flour'), ('Pour the juice into a glass.', 'Pour', 'glass'), ('Cut the paper in half.', 'Cut', 'paper'),
        ('Add a spoon of sugar.', 'Add', 'sugar'), ('Wash your hands first.', 'Wash', 'hands'), ('Fold the card carefully.', 'Fold', 'card')]
SEQ2 = [['cut the lemons', 'squeeze the juice into a jug', 'add water and sugar', 'stir and serve with ice'], ['fill the pot with soil', 'make a small hole', 'drop in a seed', 'water it every day'],
        ['write the date at the top', 'write Dear Diary', 'write about your day', 'close your diary'], ['fold the paper in half', 'draw a picture on the front', 'write a message inside', 'give the card to a friend']]
TXTF = [('An invitation tells you the date, time and place.', 0), ('Instructions have steps in order.', 0), ('A diary is written for the whole school to read.', 1),
        ('Instructions use bossy verbs like mix and cut.', 0), ('An invitation never says where the party is.', 1), ('A diary is about the writer\'s own day.', 0)]
def e2_texts(r, v):
    v %= 4
    if v == 0: return [CH('What kind of writing is it? Circle.', [list(x) for x in pick(r, TTYPE, 3)], ['invitation', 'instructions', 'diary'])]
    if v == 1:
        it = []
        for s, a, b in pick(r, BOSS, 4):
            o, i = opt2(r, a, b); it.append([s, o, i])
        return [CH('Circle the bossy verb (command word).', it)]
    if v == 2:
        s = r.choice(SEQ2); o = shuf(r, list(enumerate(s)))
        return [F('Number the steps 1 to 4 in order.', [f'{w}: {B(i+1)}' for i, w in o], 2)]
    return [CH('True or false? Circle.', [list(x) for x in pick(r, TXTF, 4)], ['True', 'False'])]

COMMA = ['I bought eggs{{,}} milk{{,}} bread and rice.', 'We saw lions{{,}} tigers{{,}} monkeys and bears.', 'My bag has books{{,}} pencils{{,}} a ruler and a rubber.',
         'Nani grows mint{{,}} tomatoes{{,}} chillies and roses.', 'Red{{,}} blue{{,}} green and yellow are my favourite colours.', 'Ali{{,}} Sara{{,}} Hira and Zain went to the park.']
SPCH = [('"Come here," said Ammi.', '"Come here, said Ammi."'), ('"I am hungry," said Bilal.', 'I am hungry, "said Bilal."'), ('Sara asked, "Where is my bag?"', 'Sara "asked, Where is my bag?"'),
        ('"Well done!" said the teacher.', '"Well done! said" the teacher.'), ('"It is raining," said Dada.', '"It is raining, said Dada".')]
CONT = [('do not', "don't"), ('I am', "I'm"), ('it is', "it's"), ('we are', "we're"), ('cannot', "can't"), ('she will', "she'll"), ('they have', "they've"), ('is not', "isn't"), ('did not', "didn't"), ('you are', "you're")]
POSS = [("the dog's bone", 'the dogs bone'), ("Sara's bag", 'Saras bag'), ("the cat's tail", 'the cats tail'), ("Dada's glasses", 'Dadas glasses'), ("the teacher's desk", 'the teachers desk')]
def e2_punct(r, v):
    v %= 4
    if v == 0: return [F('Put the commas in the list.', pick(r, COMMA, 2), 1)]
    if v == 1:
        it = []
        for a, b in pick(r, SPCH, 3):
            o, i = opt2(r, a, b); it.append(['', o, i])
        return [CH('Which has the speech marks right? Circle.', it)]
    if v == 2: return [F('Write the short form with an apostrophe.', [f'{a} → {B(b)}' for a, b in pick(r, CONT, 4)], 2)]
    it = []
    for a, b in pick(r, POSS, 4):
        o, i = opt2(r, a, b); it.append(['', o, i])
    return [CH('Who owns it? Circle the one with the apostrophe in the right place.', it)]

BME = [('Once upon a time, there was a little fox.', 0), ('Suddenly, the bridge began to shake!', 1), ('And they all lived happily ever after.', 2), ('One sunny morning, Ali set off for the market.', 0),
       ('At last, everyone was safe at home.', 2), ('Then a loud noise came from the forest.', 1)]
CSET = [('a brave little girl', 0), ('a dark forest', 1), ('a busy bazaar', 1), ('a kind old farmer', 0), ('a castle on a hill', 1), ('a clever crow', 0), ('a school playground', 1), ('a lost puppy', 0)]
STF = [('A story has a beginning, a middle and an end.', 0), ('The setting is where and when the story happens.', 0), ('The characters are the people or animals in a story.', 0),
       ('The problem usually comes at the very end.', 1), ('A story plan helps you write.', 0), ('Every story must start with Once upon a time.', 1)]
def e2_story(r, v):
    v %= 4
    if v == 0: return [CH('Beginning, middle or end? Circle.', [list(x) for x in pick(r, BME, 3)], ['beginning', 'middle', 'end'])]
    if v == 1: return [CH('Character or setting? Circle.', [list(x) for x in pick(r, CSET, 4)], ['character', 'setting'])]
    if v == 2:
        return [BK(['Once upon a time', 'Suddenly', 'Finally']), F('Fill in the story words from the box.', ['{{Once upon a time}}, a tiny mouse lived in a barn.', '{{Suddenly}}, a cat jumped in! {{Finally}}, the mouse ran home safely.'], 1)]
    return [CH('True or false? Circle.', [list(x) for x in pick(r, STF, 4)], ['True', 'False'])]

LY = [('quick', 'quickly'), ('slow', 'slowly'), ('loud', 'loudly'), ('happy', 'happily'), ('gentle', 'gently'), ('careful', 'carefully'), ('easy', 'easily'), ('brave', 'bravely'),
      ('soft', 'softly'), ('angry', 'angrily'), ('kind', 'kindly'), ('sad', 'sadly')]
ADV3 = [('The lion roared loudly.', 'loudly', 'lion'), ('Sara sang sweetly.', 'sweetly', 'sang'), ('We will go tomorrow.', 'tomorrow', 'go'), ('The children played outside.', 'outside', 'children'),
        ('He always brushes his teeth.', 'always', 'teeth'), ('The old man walked slowly.', 'slowly', 'old')]
HWW = [('quickly', 0), ('yesterday', 1), ('here', 2), ('carefully', 0), ('soon', 1), ('upstairs', 2), ('loudly', 0), ('today', 1), ('outside', 2)]
ADVF = [('The baby is asleep, so please talk {{quietly}}.', 'quietly'), ('Carry the eggs {{carefully}} so they do not break.', 'carefully'), ('The cheetah ran {{quickly}}.', 'quickly'), ('The thunder boomed {{loudly}}.', 'loudly')]
def e2_adverb(r, v):
    v %= 4
    if v == 0: return [F('Add -ly to make an adverb. Watch the spelling!', [f'{a} → {B(b)}' for a, b in pick(r, LY, 4)], 2)]
    if v == 1:
        it = []
        for s, a, b in pick(r, ADV3, 4):
            o, i = opt2(r, a, b); it.append([s, o, i])
        return [CH('Circle the adverb.', it)]
    if v == 2: return [CH('Does the adverb tell how, when or where? Circle.', [list(x) for x in pick(r, HWW, 4)], ['how', 'when', 'where'])]
    s = pick(r, ADVF, 2); return [BK(shuf(r, [x[1] for x in s])), F('Write an adverb from the box.', [x[0] for x in s], 1)]

SIMF = [('as busy as a', 'bee'), ('as light as a', 'feather'), ('as brave as a', 'lion'), ('as quiet as a', 'mouse'), ('as slow as a', 'snail'), ('as tall as a', 'giraffe'), ('as fast as a', 'cheetah'), ('as sweet as', 'honey')]
ISSIM = [('Her smile was as bright as the sun.', 0), ('The cat sat on the mat.', 1), ('He ran like the wind.', 0), ('The baby slept like a log.', 0), ('I like mangoes.', 1),
         ('The water was as cold as ice.', 0), ('We went to the park.', 1)]
LIKEAS = [('He swims ... a fish.', ['like', 'as'], 0), ('She is ... busy as a bee.', ['like', 'as'], 1), ('The snow was ... white as milk.', ['like', 'as'], 1),
          ('My brother eats ... a horse.', ['like', 'as'], 0), ('The stars shine ... diamonds.', ['like', 'as'], 0), ('The box was ... light as a feather.', ['like', 'as'], 1)]
CMPD = [('The clouds were like cotton wool.', 'clouds and cotton wool', 'clouds and rain'), ('Ali is as strong as an ox.', 'Ali and an ox', 'Ali and a tree'),
        ('The road was as straight as a ruler.', 'a road and a ruler', 'a road and a car'), ('Her hands were as cold as ice.', 'hands and ice', 'hands and gloves')]
def e2_simile(r, v):
    v %= 4
    if v == 0:
        s = pick(r, SIMF, 4); return [BK(shuf(r, [b for _, b in s])), F('Finish the simile with a word from the box.', [f'{a} {B(b)}' for a, b in s], 2)]
    if v == 1: return [CH('Is it a simile? Circle.', [list(x) for x in pick(r, ISSIM, 4)], ['yes', 'no'])]
    if v == 2: return [CH('Like or as? Circle.', [list(x) for x in pick(r, LIKEAS, 4)])]
    it = []
    for s, a, b in pick(r, CMPD, 3):
        o, i = opt2(r, a, b); it.append([s, o, i])
    return [CH('Which two things are compared? Circle.', it)]

FO = [('Lahore is a city in Pakistan.', 0), ('Lahore is the best city in the world.', 1), ('A week has seven days.', 0), ('Maths is the most fun subject.', 1), ('Water freezes when it is very cold.', 0),
      ('Cats are nicer than dogs.', 1), ('The sun rises in the east.', 0), ('Biryani is the tastiest food.', 1), ('A spider has eight legs.', 0), ('Winter is the best season.', 1)]
OPW = [('That is a beautiful garden.', 'beautiful', 'garden'), ('Mangoes are delicious.', 'delicious', 'Mangoes'), ('The game was exciting.', 'exciting', 'game'),
       ('I think it was a lovely day.', 'lovely', 'day'), ('This is the best book ever.', 'best', 'book'), ('The film was boring.', 'boring', 'film')]
CHK = [('The Indus is a river in Pakistan.', 0), ('Red is the prettiest colour.', 1), ('There are 12 months in a year.', 0), ('Summer holidays are too short.', 1),
       ('An elephant is bigger than a mouse.', 0), ('Puzzles are fun.', 1)]
FSUM = ['A spider has 8 legs. 2 spiders have {{16}} legs.', 'A week has 7 days. 2 weeks have {{14}} days.', 'A year has 12 months. Half a year is {{6}} months.', 'An insect has 6 legs. 3 insects have {{18}} legs.']
def e2_fact(r, v):
    v %= 4
    if v == 0: return [CH('Fact or opinion? Circle.', [list(x) for x in pick(r, FO, 4)], ['fact', 'opinion'])]
    if v == 1:
        it = []
        for s, a, b in pick(r, OPW, 4):
            o, i = opt2(r, a, b); it.append([s, o, i])
        return [CH('Circle the opinion word.', it)]
    if v == 2: return [CH('Can you check it is true? Circle.', [list(x) for x in pick(r, CHK, 3)], ['yes, a fact', 'no, an opinion'])]
    return [F('Fact sums.', pick(r, FSUM, 2), 1)]

BPART = [('the name of the book', 'title', 'author'), ('the person who wrote the book', 'author', 'illustrator'), ('the person who drew the pictures', 'illustrator', 'author'),
         ('a short piece on the back cover about the book', 'blurb', 'title'), ('a list of chapters at the front', 'contents', 'blurb'), ('the edge of the book you see on a shelf', 'spine', 'title')]
BFO = [('The book has 20 pages.', 0), ('The story is very funny.', 1), ('The book has a red cover.', 0), ('The ending was the best part.', 1), ('The main character is a girl called Noor.', 0), ('Everyone should read this book.', 1)]
BTF = [('A book review tells others what you think of a book.', 0), ('A good review gives away the ending.', 1), ('Star ratings show how much you liked a book.', 0),
       ('A review should give reasons for your opinion.', 0), ('A spoiler tells the reader what happens at the end.', 0), ('The author is the person who drew the pictures.', 1)]
def e2_review(r, v):
    v %= 4
    if v == 0:
        it = []
        for d, a, b in pick(r, BPART, 4):
            o, i = opt2(r, a, b); it.append([d, o, i])
        return [CH('Which part of a book is it? Circle.', it)]
    if v == 1: return [CH('Fact or opinion? Circle.', [list(x) for x in pick(r, BFO, 4)], ['fact', 'opinion'])]
    if v == 2:
        return [BK(['characters', 'setting', 'exciting', 'recommend']), F('Fill in the review words from the box.', ['The {{characters}} are the people in the story, and the {{setting}} is where it happens.', 'The story was so {{exciting}} that I {{recommend}} it to everyone.'], 1)]
    return [CH('True or false? Circle.', [list(x) for x in pick(r, BTF, 4)], ['True', 'False'])]

WRHY = [('snow', 'glow', 'sun'), ('cold', 'gold', 'cloud'), ('frost', 'lost', 'fast'), ('night', 'white', 'note'), ('freeze', 'breeze', 'frozen'), ('ice', 'nice', 'ace'), ('coat', 'boat', 'cot'), ('fog', 'log', 'fig')]
SENSE = [('the crunch of feet on frost', 1), ('the taste of hot soup', 4), ('the cold wind on my cheeks', 2), ('white fog over the fields', 0), ('the smell of roasting peanuts', 3), ('the crackle of a fire', 1), ('soft woolly gloves', 2)]
WSYL = [('frost', 1), ('winter', 2), ('snowflake', 2), ('blanket', 2), ('icicle', 3), ('December', 3), ('cold', 1), ('woolly', 2), ('chilly', 2), ('shivering', 3), ('fireside', 2), ('scarf', 1)]
WSIM = [('The snow was as white as milk.', 'The snow was white.'), ('The wind howled like a wolf.', 'The wind was loud.'), ('The ice was as hard as a rock.', 'The ice was hard.'), ('My hands felt like ice cubes.', 'My hands were cold.')]
def e2_winter(r, v):
    v %= 4
    if v == 0:
        it = []
        for w, a, b in pick(r, WRHY, 4):
            o, i = opt2(r, a, b); it.append([w, o, i])
        return [CH('Circle the word that rhymes.', it)]
    if v == 1: return [CH('Which sense do you use? Circle.', [list(x) for x in pick(r, SENSE, 3)], ['see', 'hear', 'feel', 'smell', 'taste'])]
    if v == 2: return [F('Clap and count the syllables.', [f'{w}: {B(n)}' for w, n in pick(r, WSYL, 6)], 3)]
    it = []
    for a, b in pick(r, WSIM, 3):
        o, i = opt2(r, a, b); it.append(['', o, i])
    return [CH('Which line uses a simile? Circle.', it)]

G2 = {
    'name': 'Grade 2', 'sid': 'g2-maths',
    'maths': {1: ('Numbers to 1000', m2_pv), 2: ('Adding and subtracting', m2_addA), 3: ('Multiplying by 2, 5 and 10', m2_x2510), 4: ('Money and shopping', m2_money),
              5: ('Time and calendar', m2_time), 6: ('Length, mass and capacity', m2_measure), 7: ('Shapes and symmetry', m2_shapes), 8: ('Halves and quarters', m2_half),
              9: ('Pictographs', m2_pict), 10: ('Sharing and division', m2_div), 12: ('Place value to 1000', m2_pv), 13: ('Adding and subtracting with regrouping', m2_addB),
              14: ('Multiplying by 3 and 4', m2_x34), 15: ('Fractions of shapes and amounts', m2_frac), 16: ('Telling time to 5 minutes', m2_time5)},
    'mrev': {11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
    'english': {1: ('Parts of speech', e2_pos), 2: ('Prefixes and suffixes', e2_fix), 3: ('Paragraph writing', e2_para), 4: ('Nouns, plurals and tenses', e2_ntense),
                5: ('Spelling patterns', e2_spell), 6: ('Classic poems', e2_poems), 7: ('Main idea and inference', e2_read), 8: ('Diary, invitation and instructions', e2_texts),
                9: ('Punctuation', e2_punct), 10: ('Story writing', e2_story), 12: ('Adverbs', e2_adverb), 13: ('Similes', e2_simile), 14: ('Fact and opinion', e2_fact),
                15: ('Book review', e2_review), 16: ('Poems about winter', e2_winter)},
    'erev': {11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
    'bonus': {(1, 4), (10, 1), (10, 4), (11, 0), (14, 4), (15, 1), (15, 3)},
}

def heading(n, label, blocks):
    """put the question number and a short label on the first block that has a heading"""
    out = []; done = False
    for b in blocks:
        if not done and b[0] not in ('BK', 'PA', 'NO'):
            b = (b[0], f'{n}. {label}: {b[1]}') + tuple(b[2:]); done = True
        out.append(b)
    return out

def est(b):
    """rough rendered height in px at zoom 1 (A4 body is about 800 px)"""
    k = b[0]; h = 40 if (len(b) > 1 and isinstance(b[1], str) and b[1]) else 0
    if k == 'CH':
        def row(it):
            opts = it[1] if isinstance(it[1], list) else (b[3] or [])
            return 86 if len(str(it[0])) + sum(len(o) + 5 for o in opts) > 50 else 43
        return h + sum(row(it) for it in b[2])
    if k == 'CP': return h + 56 * len(b[2])
    if k == 'MA': return h + 44 * len(b[2])
    if k == 'WP': return h + 80 * len(b[2])
    if k == 'F':
        cols = b[3] or 1; rows = -(-len(b[2]) // cols); return h + (44 if cols > 1 else 46) * rows
    if k == 'FP': return h + 72 * -(-len(b[2]) // (b[3] or 2))
    if k == 'BX': return h + 56 * len(b[2])
    if k == 'CT': return h + 125
    if k == 'CL': return h + 175
    if k == 'SO': return h + 140
    if k == 'BK': return 56
    if k == 'PA': return 80 + 34 * (len(b[1]) // 60 + 1)
    return h + 50

def fit(blocks, budget=680):
    """drop the last item of the tallest trimmable question until the page fits"""
    blocks = [list(b) for b in blocks]
    for b in blocks:
        if b[0] in ('CH', 'CP', 'MA') and len(b[2]) > 3: b[2] = b[2][:3]
        if b[0] == 'MA': b[3] = b[3][:len(b[2])]
        if b[0] in ('F', 'WP'):
            cols = (b[3] if b[0] == 'F' else None) or 1; b[2] = b[2][:{1: 2, 2: 4, 3: 6}[cols]]
    while sum(est(b) for b in blocks) > budget:
        def low(b):
            if b[0] in ('F', 'FP') and (b[3] or 1) > 1: return b[3]
            return 1 if b[0] == 'WP' else 2
        cand = [b for b in blocks if b[0] in ('CH', 'CP', 'MA', 'WP', 'F', 'FP') and len(b[2]) > low(b)]
        if not cand: cand = [b for b in blocks if b[0] in ('WP', 'F') and len(b[2]) > 1 and (b[0] != 'F' or (b[3] or 1) == 1)]
        if not cand and any(x[0] == 'PA' for x in blocks): cand = [b for b in blocks if b[0] == 'CH' and len(b[2]) > 1]
        if not cand: break
        b = max(cand, key=lambda b: est(b) / len(b[2]) * (1 if b[0] != 'F' or (b[3] or 1) == 1 else 1 / (b[3])))
        b[2] = b[2][:-(b[3] if b[0] in ('F', 'FP') and (b[3] or 1) > 1 else 1)]
        if b[0] == 'MA': b[3] = b[3][:len(b[2])]
    return [tuple(b) for b in blocks]

EST = {}
def week_pages(G, w):
    pages = []
    M, E = G['maths'], G['english']
    for d, day in enumerate(DAYS):
        r = random.Random(f"{G['sid']}-{w}-{d}")
        qs = []
        # maths: two questions on this week's topic (or two revision topics)
        if w in M:
            mt, mf = M[w]; qs.append(('Maths', mf(r, d))); qs.append(('Maths', mf(r, d + 2)))
            earlier = [k for k in M if k < w]
            if earlier:
                k = r.choice(earlier); qs.append(('Remember', M[k][1](r, r.randint(0, 4))))
            else:
                qs.append(('Maths', mf(r, d + 3)))
            mname = mt
        else:
            ts = G['mrev'][w]; a, b, c = ts[d % len(ts)], ts[(d + 1) % len(ts)], ts[(d + 2) % len(ts)]
            for k, vv in ((a, d), (b, d + 1), (c, d + 2)): qs.append(('Maths', M[k][1](r, vv)))
            mname = 'term revision'
        # english: two questions on this week's topic
        if w in E:
            et, ef = E[w]
            if getattr(ef, 'reads', 0):
                bl = ef(r, d, (w * 5 + d) % ef.reads)  # one short story a day: counts as questions 4 and 5
                qs.append(('English', bl[:2])); qs.append(('English', bl[2:]))
            else:
                qs.append(('English', ef(r, d))); qs.append(('English', ef(r, d + 2)))
            ename = et
        else:
            ts = G['erev'][w]; a, b = ts[(2 * d) % len(ts)], ts[(2 * d + 1) % len(ts)]
            for k, vv in ((a, d), (b, d + 1)):
                f = E[k][1]; qs.append(('English', f(r, vv) if not getattr(f, 'reads', 0) else f(r, vv)[:2]))
            ename = 'term revision'
        blocks = []
        for n, (lab, bl) in enumerate(qs, 1): blocks += heading(n, lab, bl)
        blocks = fit(blocks)
        EST[(G['sid'], w, d)] = sum(est(b) for b in blocks)
        if (w, d) in G.get('bonus', ()):  # pages the fill check found a little short (render_sheets.py fill)
            blocks.append(WR('Bonus: make up your own sum for a grown-up to solve.' if d % 2 else 'Bonus: write a sentence with a word from today.', ['________________________________________________']))
        blocks.append(NO('<b>My score</b>: ______ / 5 questions all right &nbsp; ★★★ for all 5!'))
        title = f'5-a-day Week {w}: {day}'
        instr = 'Five quick questions. Do one at a time, then a grown-up checks with the answer key.'
        obj = f'Five minutes of daily practice: {mname} (Maths) and {ename} (English).'
        pages.append('pg(' + ','.join(J(x) for x in (title, instr, obj)) + ',\n   ' + ',\n   '.join(js(b) for b in blocks) + ')')
    return pages

def grade_js(G):
    out = [f"/* {G['name']}: 5-a-day, weeks 1 to 17 (generated by source/tools/gen_daily.py: edit the generator, not this block) */",
           'DAILY.push(({addDaily})=>{']
    for w in range(1, 18):
        out.append(f" addDaily({J(G['sid'])},{w},[\n  " + ',\n  '.join(week_pages(G, w)) + ']);')
    out.append('});')
    return '\n'.join(out)

if __name__ == '__main__':
    parts = ['/* 5-a-day morning sheets (term plan Q1): one pack per grade per week, weeks 1 to 17. Generated by source/tools/gen_daily.py.\n'
             '   Pages are added after every DEPTH page (data.js), at the very end of the subject. */']
    for G in (G1, G2):
        parts.append(grade_js(G))
    open(OUT, 'w').write('\n'.join(parts) + '\n')
    print('wrote', OUT)
