# Writes source/src/daily.js: 5-a-day morning sheets (term plan Q1).
# One pack per grade per school week (weeks 1 to 17), five pages (Monday to Friday),
# five quick questions a day from that week's Maths and English topics, plus one "remember" question.
# Run: python3 source/tools/gen_daily.py   (deterministic: same output every time)
# Grades are added one batch at a time: add a GRADE entry below with its week plan and generators.
import re, json, os, random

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

# =====================================================================================
# GRADE 3 MATHS (tables to 10, numbers to 10,000, fractions, bar models, measures, data, time, money)
# =====================================================================================
def tf(r, pool, n=4):
    return [list(x) for x in pick(r, pool, n)]

def m3_muldiv(r, v):
    v %= 6
    if v == 0:
        def f(): t, n = r.choice([3, 4, 6, 8]), r.randint(2, 12); return f'{n} × {t} = {B(n*t)}'
        return [F('Multiply.', U(4, f), 2)]
    if v == 1:
        def f(): t, n = r.choice([3, 4, 6, 8]), r.randint(2, 12); return f'{n*t} ÷ {t} = {B(n)}'
        return [F('Divide.', U(4, f), 2)]
    if v == 2:
        it = []
        for _ in range(2):
            k = r.choice([3, 4, 6, 8]); n = r.randint(3, 9); t = r.choice(['marbles', 'stickers', 'biscuits', 'pencils', 'cards'])
            it.append(f'{n*k} {t} are shared equally among {k} children. Each child gets {B(n)}.')
        return [F('Share equally.', it, 1)]
    if v == 3:
        a, b = r.randint(4, 9), r.randint(3, 9)
        pool = [f'A box holds 6 eggs. {a} boxes hold {B(6*a)} eggs.', f'A spider has 8 legs. {b} spiders have {B(8*b)} legs.',
                f'32 children sit in rows of 4. There are {B(8)} rows.', f'A pack has 3 juice boxes. {a} packs have {B(3*a)} juice boxes.',
                f'Rs {8*b} is shared equally by 8 friends. Each friend gets Rs {B(b)}.']
        return [WP('Word problems.', pick(r, pool, 2))]
    if v == 4:
        def f(): t, n = r.choice([3, 4, 6, 8]), r.randint(2, 12); return f'{t} × {B(n)} = {n*t}'
        return [F('Write the missing number.', U(4, f), 2)]
    def f():
        t, n = r.choice([3, 4, 6, 8]), r.randint(3, 12); ans = t * n; sh = r.choice([ans, ans + t, ans - 2])
        return [f'{n} × {t} = {sh}', ['right', 'wrong'], 0 if sh == ans else 1]
    return [CH('Right or wrong? Circle.', U(3, f))]

def m3_frac(r, v):
    v %= 6
    if v == 0:
        def f():
            fr = r.choice(['1/2', '1/3', '1/4', '1/5', '1/10']); d = int(fr[2:]); k = r.randint(2, 9); return f'{fr} of {d*k} = {B(k)}'
        return [F('Find the fraction of the number.', U(4, f), 2)]
    if v == 1:
        def f():
            d = r.choice([3, 4, 5]); m = r.randint(2, d - 1); k = r.randint(2, 6); return f'{m}/{d} of {d*k} = {B(m*k)}'
        return [F('Find the fraction. Divide, then multiply.', U(4, f), 2)]
    if v == 2:
        it = []
        for _ in range(3):
            a, b = r.sample([2, 3, 4, 5, 6, 8, 10], 2)
            o, i = opt2(r, f'1/{min(a,b)}', f'1/{max(a,b)}'); it.append(['', o, i])
        return [CH('Which fraction is bigger? Circle.', it)]
    if v == 3:
        pool = [('1/2 is bigger than 1/4.', 0), ('1/3 is bigger than 1/2.', 1), ('3/4 is more than 1/2.', 0), ('2/4 is the same as 1/2.', 0),
                ('1/5 of 20 is 5.', 1), ('A whole cut into 3 equal parts gives thirds.', 0), ('1/10 is bigger than 1/8.', 1), ('4 quarters make 1 whole.', 0)]
        return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]
    if v == 4:
        a, b = r.randint(2, 6), r.randint(2, 5); n = r.choice(NAMES)
        return [WP('Fraction stories.', [f'There are {4*a} children in a class. 1/4 of them wear glasses. {B(a)} children wear glasses.',
                                          f'{n} has {3*b} sweets and eats 2/3 of them. {n} eats {B(2*b)} sweets.'])]
    it = []
    for _ in range(3):
        d = r.choice([3, 4, 5, 6, 8]); m = r.randint(1, d - 1); t = r.choice(['pizza', 'cake', 'chocolate bar', 'pie'])
        wrong = f'{d-m}/{d}' if d - m != m else f'{m}/{d+1}'
        o, i = opt2(r, f'{m}/{d}', wrong); it.append([f'A {t} has {d} equal parts. {m} are eaten.', o, i])
    return [CH('What fraction is eaten? Circle.', it)]

def m3_bar(r, v):
    v %= 5
    if v == 0:
        it = []
        for _ in range(3):
            a, b = r.randint(120, 480), r.randint(110, 450); it.append(f'Whole {B(a+b)} | part {a} | part {b}')
        return [F('Part-whole bar model. Find the whole.', it, 1)]
    if v == 1:
        it = []
        for _ in range(3):
            a, b = r.randint(110, 450), r.randint(120, 400); it.append(f'Whole {a+b} | part {a} | part {B(b)}')
        return [F('Part-whole bar model. Find the missing part.', it, 1)]
    if v == 2:
        n1, n2 = r.sample(NAMES, 2); a = r.randint(120, 300); d = r.randint(25, 90)
        return [WP('Comparison bar models.', [f'{n1} has {a} stamps. {n2} has {d} more. {n2} has {B(a+d)} stamps.',
                                               f'A red ribbon is {a} cm. A blue ribbon is {d} cm shorter. The blue ribbon is {B(a-d)} cm.'])]
    if v == 3:
        a, b, c = r.randint(150, 350), r.randint(60, 140), r.randint(40, 90); p = r.randint(4, 9) * 10; k = r.randint(3, 6)
        return [WP('Two-step problems. Draw a bar model.', [f'A shop has {a} eggs. It sells {b} in the morning and {c} in the afternoon. {B(a-b-c)} eggs are left.',
                                                              f'{k} books cost Rs {p} each. Pay with Rs 500. The change is Rs {B(500-k*p)}.'])]
    it = []
    for _ in range(3):
        a, b = r.randint(150, 450), r.randint(50, 150); o, i = opt2(r, f'{a} + {b}', f'{a} − {b}')
        it.append([f'{a} sweets and {b} more. How many in all?', o, i] if r.random() < .5 else [f'{a} sweets, {b} are eaten. How many left?', o, 1 - i])
    return [CH('Which number sentence matches? Circle.', it)]

def m3_measure(r, v):
    v %= 5
    if v == 0:
        pool = ['1 km = {{1000}} m', '1 m = {{100}} cm', '1 cm = {{10}} mm', '3 m = {{300}} cm', '2 km = {{2000}} m', '5 cm = {{50}} mm',
                '1 kg = {{1000}} g', '4 kg = {{4000}} g', '1 l = {{1000}} ml', '3 l = {{3000}} ml', '1/2 km = {{500}} m', '1/2 l = {{500}} ml']
        return [F('Change the units.', pick(r, pool, 4), 2)]
    if v == 1:
        pool = [('the distance from Lahore to Karachi', 'km', 'm'), ('the length of an ant', 'mm', 'm'), ('the height of a door', 'm', 'km'),
                ('the mass of a watermelon', 'kg', 'g'), ('the mass of a coin', 'g', 'kg'), ('the water in a bathtub', 'l', 'ml'),
                ('a spoon of medicine', 'ml', 'l'), ('the length of a pencil', 'cm', 'km')]
        it = []
        for t, a, b in pick(r, pool, 4):
            o, i = opt2(r, a, b); it.append([t, o, i])
        return [CH('Which unit would you use? Circle.', it)]
    if v == 2:
        it = []
        while len(it) < 3:
            a, b = r.randint(1, 4), r.choice([750, 1250, 1500, 2500, 3200, 900, 4500])
            if 1000 * a == b: continue
            u = r.choice([('kg', 'g'), ('l', 'ml'), ('km', 'm')])
            o, i = opt2(r, f'{a} {u[0]}', f'{b} {u[1]}'); it.append(['', o, i if 1000 * a > b else 1 - i])
        return [CH('Which is more? Circle.', it)]
    if v == 3:
        a, b = r.randint(2, 4), r.choice([250, 350, 450, 600]); c, d = r.randint(120, 180), r.randint(25, 60)
        return [WP('Measurement problems.', [f'A jug holds {a} l. {b} ml is poured out. {B(a*1000-b)} ml is left.',
                                              f'Sara is {c} cm tall. Her brother is {d} cm shorter. He is {B(c-d)} cm tall.'])]
    it = []
    for _ in range(4):
        m, c = r.randint(1, 5), r.randint(5, 95); it.append(f'{m} m {c} cm = {B(100*m+c)} cm')
    return [F('Metres and centimetres.', it, 2)]

def m3_data(r, v):
    v %= 5
    if v == 0:
        k = r.choice([2, 4, 5, 10]); a, b, c = r.sample(range(2, 7), 3)
        return [F(f'Each ★ stands for {k} books read. Class A {"★"*a}, Class B {"★"*b}, Class C {"★"*c}.',
                  [f'Class A: {B(k*a)}', f'Class B: {B(k*b)}', f'Class C: {B(k*c)}', f'Total: {B(k*(a+b+c))}'], 2)]
    if v == 1:
        def f(): g, x = r.randint(1, 6), r.randint(0, 4); return f'{g} groups of 5 tally marks and {x} more = {B(5*g+x)}'
        return [F('Read the tally marks.', U(2, f), 1)]
    if v == 2:
        d = dict(zip(['cricket', 'football', 'hockey', 'squash'], [r.randint(2, 9) * 5 for _ in range(4)]))
        top = max(d, key=d.get); txt = ', '.join(f'{k} {n}' for k, n in d.items()); s = sorted(d.values())
        return [F(f'Bar graph: favourite sports. {txt}.', [f'The most popular sport is {B(top)}.', f'Difference between the tallest and shortest bars: {B(s[-1]-s[0])}'], 1)]
    if v == 3:
        pool = [('A tally of 5 is drawn as 4 lines and 1 across.', 0), ('A pictograph uses pictures to show data.', 0), ('The tallest bar shows the smallest number.', 1),
                ('A key tells you what each picture stands for.', 0), ('Bar graphs need a scale on the side.', 0), ('Tally marks are grouped in tens.', 1)]
        return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]
    a, b, c = [r.randint(3, 12) for _ in range(3)]
    return [WP(f'Pets in Class 3: cats {a}, birds {b}, fish {c}.', [f'How many pets altogether? {B(a+b+c)}', f'How many more cats than fish? {B(a-c)}' if a >= c else f'How many more fish than cats? {B(c-a)}'])]

def m3_angle(r, v):
    v %= 5
    if v == 0:
        it = []
        for _ in range(2):
            a, b = r.randint(4, 15), r.randint(3, 12)
            it.append(f'A rectangle {a} cm long and {b} cm wide has a perimeter of {B(2*(a+b))} cm.')
        return [F('Find the perimeter.', it, 1)]
    if v == 1:
        def f(): s = r.randint(3, 12); n, k = r.choice([('square', 4), ('equilateral triangle', 3)]); return f'A {n} with sides of {s} cm: {B(k*s)} cm'
        return [F('Perimeter of regular shapes.', U(2, f), 1)]
    if v == 2:
        pool = [('the corner of a book', 'a right angle', 'not a right angle'), ('the hands at 3 o\'clock', 'a right angle', 'not a right angle'),
                ('the hands at 2 o\'clock', 'smaller than a right angle', 'bigger than a right angle'), ('the hands at 5 o\'clock', 'bigger than a right angle', 'smaller than a right angle'),
                ('the corner of a door', 'a right angle', 'not a right angle'), ('the hands at 1 o\'clock', 'smaller than a right angle', 'bigger than a right angle')]
        it = []
        for t, a, b in pick(r, pool, 3):
            o, i = opt2(r, a, b); it.append([t, o, i])
        return [CH('What kind of angle? Circle.', it)]
    if v == 3:
        pool = [('Railway tracks are parallel lines.', 0), ('Parallel lines meet at a point.', 1), ('Perpendicular lines meet at a right angle.', 0),
                ('A square has 4 right angles.', 0), ('A triangle can have 2 right angles.', 1), ('Perimeter is the distance around a shape.', 0),
                ('A rectangle has 2 pairs of parallel sides.', 0), ('A right angle is half a turn.', 1)]
        return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]
    a, b = r.randint(10, 30), r.randint(5, 20); s = r.randint(5, 15)
    return [WP('Perimeter problems.', [f'A garden is {a} m long and {b} m wide. A fence goes all the way round. The fence is {B(2*(a+b))} m long.',
                                       f'A square tile has sides of {s} cm. Its perimeter is {B(4*s)} cm.'])]

def words4(n):
    th, rest = n // 1000, n % 1000; out = []
    if th: out.append(NW[th] + ' thousand')
    if rest:
        w = words(rest)
        if th and rest < 100: w = 'and ' + w
        out.append(w)
    return ' '.join(out)

def m3_pv(r, v):
    v %= 6
    if v == 0:
        ns = r.sample(range(1001, 9999), 2)
        return [F('Thousands, hundreds, tens and ones.', [f'{n} = {B(n//1000)} th, {B(n//100%10)} h, {B(n//10%10)} t, {B(n%10)} o' for n in ns], 1)]
    if v == 1:
        ns = r.sample(range(1001, 9999), 4)
        return [F('Write the number.', [f'{n//1000*1000} + {n//100%10*100} + {n//10%10*10} + {n%10} = {B(n)}' for n in ns], 1)]
    if v == 2:
        ns = r.sample(range(1100, 9999), 2)
        return [F('Write the number in figures.', [f'{words4(n)} = {B(n)}' for n in ns], 1)]
    if v == 3:
        it = []
        for _ in range(6):
            a = r.randint(1000, 9999); b = a + r.choice([-1, 1]) * r.choice([1, 10, 100, 1000, 90, 900])
            if b < 1000 or b > 9999: b = a + 10
            it.append(f'{a} {B(">" if a > b else "<")} {b}')
        return [F('Write > or <.', it, 3)]
    if v == 4:
        ns = r.sample(range(1200, 8800), 2)
        return [F('1000 more and 100 less.', [f'1000 more than {n} is {B(n+1000)}. 100 less is {B(n-100)}.' for n in ns], 1)]
    ns = [n for n in r.sample(range(1111, 9999), 20) if len(set(str(n))) == 4 and '0' not in str(n)][:4]
    it = []
    for n in ns:
        d = r.randint(0, 2); dig = str(n)[d]; it.append(f'In {n}, the {dig} is worth {B(int(dig) * [1000, 100, 10][d])}')
    return [F('What is the digit worth?', it, 2)]

def m3_add(r, v):
    v %= 5
    if v == 0:
        it = []
        while len(it) < 4:
            a, b = r.randint(1200, 5800), r.randint(1150, 3900)
            if a % 10 + b % 10 >= 10 or a // 10 % 10 + b // 10 % 10 >= 10: it.append(f'{a} + {b} = {B(a+b)}')
        return [F('Add. Carry when you need to.', it, 2)]
    if v == 1:
        it = []
        while len(it) < 4:
            a, b = r.randint(4000, 9800), r.randint(1150, 3900)
            if a % 10 < b % 10 or a // 10 % 10 < b // 10 % 10: it.append(f'{a} − {b} = {B(a-b)}')
        return [F('Subtract. Borrow when you need to.', it, 2)]
    if v == 2:
        a, b = r.randint(1500, 4500), r.randint(1200, 3800); c, d = r.randint(5000, 9500), r.randint(1250, 3500)
        return [WP('Word problems.', [f'A library has {a} English and {b} Urdu books. That is {B(a+b)} books.',
                                      f'A cricket ground has {c} seats. {d} are empty. {B(c-d)} people are watching.'])]
    if v == 3:
        it = []
        for _ in range(4):
            a, b = r.randint(1100, 5000), r.randint(1100, 4000); it.append(f'{a+b} − {b} = {B(a)}')
        return [F('Check it: subtract to undo the adding.', it, 2)]
    it = []
    for _ in range(3):
        a, b = r.randint(1150, 4800), r.randint(1150, 4800); s = a + b; wrong = s + r.choice([10, -10, 100, 1000])
        sh = r.choice([s, wrong]); it.append([f'{a} + {b} = {sh}', ['right', 'wrong'], 0 if sh == s else 1])
    return [CH('Spot the mistake. Right or wrong? Circle.', it)]

def h24(h, m):
    h = (h + m // 60) % 24; m %= 60
    return f'{(h - 1) % 12 + 1}:{m:02d} {"a.m." if h < 12 else "p.m."}'
def m3_time(r, v):
    v %= 5
    if v == 0:
        pool = [('breakfast', 'a.m.', 'p.m.'), ('school assembly', 'a.m.', 'p.m.'), ('dinner', 'p.m.', 'a.m.'), ('afternoon tea', 'p.m.', 'a.m.'),
                ('watching the sunrise', 'a.m.', 'p.m.'), ('bedtime', 'p.m.', 'a.m.'), ('coming home from school', 'p.m.', 'a.m.')]
        it = []
        for t, a, b in pick(r, pool, 4):
            o, i = opt2(r, a, b); it.append([t, o, i])
        return [CH('a.m. or p.m.? Circle.', it)]
    if v == 1:
        it = []
        for _ in range(2):
            h = r.randint(7, 15); a = r.choice([0, 10, 15, 20, 30]); d = r.choice([25, 35, 40, 45, 50, 70, 85])
            it.append(f'From {h24(h, a)} to {h24(h, a + d)} is {B(d)} minutes.')
        return [F('How long?', it, 1)]
    if v == 2:
        st = r.choice([7, 8]); m0 = r.choice([0, 15, 30]); gaps = [r.choice([20, 25, 30, 35]) for _ in range(2)]
        stops = ['Lahore', 'Gujranwala', 'Wazirabad']; ts = [m0]
        for g in gaps: ts.append(ts[-1] + g)
        txt = ', '.join(f'{s} {h24(st, t)}' for s, t in zip(stops, ts))
        return [F(f'Train times: {txt}', [f'Lahore to Gujranwala takes {B(gaps[0])} minutes.', f'The whole trip takes {B(ts[-1]-m0)} minutes.'], 1)]
    if v == 3:
        pool = ['1 hour = {{60}} minutes', '1 day = {{24}} hours', '1 minute = {{60}} seconds', '2 hours = {{120}} minutes', '1 week = {{7}} days',
                '1 year = {{365}} days', 'half an hour = {{30}} minutes', '3 hours = {{180}} minutes', '1 leap year = {{366}} days']
        return [F('Units of time.', pick(r, pool, 4), 2)]
    n = r.choice(NAMES); h = r.randint(3, 5); a = r.choice([10, 20, 40]); d = r.choice([45, 50, 75])
    return [WP('Time stories.', [f'{n} plays cricket from {h24(12+h, a)} for {d} minutes, until {B(h24(12+h, a+d))}.',
                                 f'A film starts at 6:30 p.m. and ends at 8:15 p.m. It lasts {B("1 hour 45 minutes")}.'])]

def m3_money(r, v):
    v %= 5
    if v == 0:
        items = [('notebook', 85), ('pencil box', 240), ('school bag', 1250), ('water bottle', 380), ('geometry set', 450), ('storybook', 520), ('glue stick', 65)]
        (a, p), (b, q), (c, s) = r.sample(items, 3)
        return [F(f'Read the bill: {a} Rs {p}, {b} Rs {q}, {c} Rs {s}.', [f'Total = Rs {B(p+q+s)}', f'Change from Rs 2000 = Rs {B(2000-p-q-s)}'], 1)]
    if v == 1:
        def f(): p, k = r.choice([25, 45, 60, 75, 120, 150, 250]), r.randint(2, 6); return f'{k} × Rs {p} = Rs {B(k*p)}'
        return [F('Multiply money.', U(4, f), 2)]
    if v == 2:
        it = []
        for _ in range(3):
            u = r.choice([20, 25, 30, 40, 50]); k = r.choice([3, 4, 5, 6]); big = u * k - r.choice([10, 20, 30])
            o, i = opt2(r, f'{k} for Rs {big}', f'1 for Rs {u}'); it.append([f'Which is the better buy for {k} pens?', o, i])
        return [CH('Best buy. Circle.', it)]
    if v == 3:
        n = r.choice(NAMES); p, k = r.choice([120, 150, 180, 240]), r.randint(2, 4); q = r.choice([350, 450, 650])
        return [WP('Shopping problems.', [f'{n} buys {k} T-shirts at Rs {p} each and a cap for Rs {q}. The bill is Rs {B(k*p+q)}.',
                                          f'A bill is Rs {k*p+q}. {n} pays Rs 2000. The change is Rs {B(2000-k*p-q)}.'])]
    it = []
    for t in r.sample([1250, 2750, 3600, 4500, 1850, 5200, 6100], 4):
        big = 1000 * (t // 1000); it.append(f'Rs {t} = Rs {big} + Rs {B(t-big)}')
    return [F('Split the amount.', it, 2)]

def m3_mul2(r, v):
    v %= 6
    if v == 0:
        def f(): a = r.randint(12, 99); return f'{a} × 10 = {B(a*10)}'
        return [F('Multiply by 10.', U(4, f), 2)]
    if v == 1:
        def f(): a, b = r.randint(2, 9), r.randint(2, 9) * 10; return f'{a} × {b} = {B(a*b)}'
        return [F('Multiples of 10.', U(4, f), 2)]
    if v == 2:
        it = []
        for _ in range(2):
            a, b = r.randint(12, 49), r.randint(3, 9); t, o = a // 10 * 10, a % 10
            it.append(f'{a} × {b} = {t} × {b} + {o} × {b} = {B(t*b)} + {B(o*b)} = {B(a*b)}')
        return [F('Split it up.', it, 1)]
    if v == 3:
        def f(): a, b = r.randint(13, 99), r.randint(3, 9); return f'{a} × {b} = {B(a*b)}'
        return [F('Column method. Multiply.', U(4, f), 2)]
    if v == 4:
        a, b = r.randint(12, 45), r.randint(4, 9); c, d = r.randint(15, 35), r.randint(12, 25)
        return [WP('Word problems.', [f'A box has {a} crayons. {b} boxes have {B(a*b)} crayons.', f'There are {d} rows of chairs with {c} chairs in each row. There are {B(c*d)} chairs.'])]
    it = []
    for _ in range(3):
        a, b = r.randint(21, 89), r.randint(3, 9); est_ = round(a, -1) * b
        o, i = opt2(r, str(est_), str(est_ * 10)); it.append([f'{a} × {b} is about', o, i])
    return [CH('Estimate first. Circle.', it)]

def m3_div(r, v):
    v %= 6
    if v == 0:
        it = []
        for _ in range(4):
            d = r.randint(3, 9); q = r.randint(3, 9); rem = r.randint(1, d - 1); it.append(f'{d*q+rem} ÷ {d} = {B(q)} r {B(rem)}')
        return [F('Divide. Write the remainder.', it, 2)]
    if v == 1:
        def f(): d, q = r.randint(2, 9), r.randint(2, 9) * 10; return f'{d*q} ÷ {d} = {B(q)}'
        return [F('Divide tens.', U(4, f), 2)]
    if v == 2:
        def f(): d, q = r.randint(3, 9), r.randint(11, 25); return f'{d*q} ÷ {d} = {B(q)}'
        return [F('Short division.', U(4, f), 2)]
    if v == 3:
        it = []
        for _ in range(2):
            a, b = r.randint(3, 9), r.randint(12, 24); it.append(f'{a} × {b} = {a*b}, so {a*b} ÷ {a} = {B(b)} and {a*b} ÷ {b} = {B(a)}')
        return [F('Fact families.', it, 1)]
    if v == 4:
        k = r.choice([4, 5, 6]); n = k * r.randint(6, 9) + r.randint(1, k - 1); c = r.choice([3, 4]); m = c * r.randint(12, 20)
        return [WP('Word problems.', [f'{n} children go on a trip. Each van holds {k}. They need {B(-(-n//k))} vans.',
                                      f'{m} apples are packed in bags of {c}. That makes {B(m//c)} bags.'])]
    it = []
    for _ in range(3):
        d, q = r.randint(3, 9), r.randint(11, 30); sh = r.choice([q, q + 1, q - 1])
        it.append([f'{d*q} ÷ {d} = {sh}. Check: {sh} × {d} = {sh*d}', ['right', 'wrong'], 0 if sh == q else 1])
    return [CH('Check by multiplying. Right or wrong?', it)]

def m3_eqfrac(r, v):
    v %= 6
    if v == 0:
        def f():
            n, d = r.choice([(1, 2), (1, 3), (2, 3), (1, 4), (3, 4), (1, 5), (2, 5)]); k = r.randint(2, 5)
            return f'{n}/{d} = {B(n*k)}/{d*k}' if r.random() < .5 else f'{n}/{d} = {n*k}/{B(d*k)}'
        return [F('Make equal fractions. Multiply top and bottom.', U(4, f), 2)]
    if v == 1:
        def f():
            n, d = r.choice([(1, 2), (1, 3), (2, 3), (1, 4), (3, 4), (1, 5), (2, 5), (3, 5)]); k = r.randint(2, 5)
            return f'{n*k}/{d*k} = {B(n)}/{B(d)}'
        return [F('Simplify.', U(4, f), 2)]
    if v == 2:
        it = []
        for _ in range(3):
            n, d = r.choice([(1, 2), (1, 3), (1, 4), (3, 4), (2, 3)]); k = r.randint(2, 4)
            o, i = opt2(r, f'{n*k}/{d*k}', f'{n*k}/{d*k+1}'); it.append([f'Which is equal to {n}/{d}?', o, i])
        return [CH('Circle the equal fraction.', it)]
    if v == 3:
        pool = [('2/4 = 1/2', 0), ('3/6 = 1/3', 1), ('4/8 = 1/2', 0), ('2/6 = 1/3', 0), ('6/8 = 3/4', 0), ('2/5 = 4/12', 1), ('5/10 = 1/2', 0), ('3/9 = 1/4', 1)]
        return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]
    if v == 4:
        n = r.choice(NAMES); m = r.choice(NAMES)
        return [WP('Fraction stories.', [f'{n} eats 2/8 of a pizza. {m} eats 1/4 of the same size pizza. Did they eat the same amount? {B("yes")}',
                                          f'A cake has 12 slices. Half of it is {B(6)} slices, so 1/2 = {B(6)}/12.'])]
    it = []
    for _ in range(3):
        a, b = r.choice([(1, 2), (1, 3), (1, 4), (2, 3), (3, 4)]), r.choice([(1, 2), (1, 3), (1, 4), (2, 3), (3, 4)])
        if a == b: continue
        x, y = a[0] / a[1], b[0] / b[1]; o, i = opt2(r, f'{a[0]}/{a[1]}', f'{b[0]}/{b[1]}'); it.append(['', o, i if x > y else 1 - i])
    return [CH('Which fraction is bigger? Use the fraction wall in your head. Circle.', it or [['', ['1/2', '1/4'], 0]])]

def m3_area(r, v):
    v %= 6
    if v == 0:
        def f(): a, b = r.randint(3, 12), r.randint(2, 9); return f'A rectangle {a} cm by {b} cm: area {B(a*b)} square cm'
        return [F('Find the area: rows × columns.', U(2, f), 1)]
    if v == 1:
        def f(): a, b = r.randint(3, 12), r.randint(2, 9); return f'A rectangle {a} cm by {b} cm: perimeter {B(2*(a+b))} cm'
        return [F('Find the perimeter: add all the sides.', U(2, f), 1)]
    if v == 2:
        pool = [('the fence around a field', 'perimeter', 'area'), ('the carpet to cover a floor', 'area', 'perimeter'), ('the lace around a tablecloth', 'perimeter', 'area'),
                ('the grass to cover a lawn', 'area', 'perimeter'), ('the frame around a photo', 'perimeter', 'area'), ('the paint for a wall', 'area', 'perimeter')]
        it = []
        for t, a, b in pick(r, pool, 3):
            o, i = opt2(r, a, b); it.append([t, o, i])
        return [CH('Area or perimeter? Circle.', it)]
    if v == 3:
        it = []
        for _ in range(2):
            a, b = r.randint(3, 10), r.randint(2, 8); it.append(f'Area {a*b} square cm, one side {a} cm. The other side is {B(b)} cm.')
        return [F('Find the missing side.', it, 1)]
    if v == 4:
        a, b = r.randint(5, 12), r.randint(3, 8); s = r.randint(4, 9)
        return [WP('Word problems.', [f'A room is {a} m long and {b} m wide. Its floor has an area of {B(a*b)} square m.',
                                      f'A square garden has sides of {s} m. Its perimeter is {B(4*s)} m and its area is {B(s*s)} square m.'])]
    pool = [('A 4 by 3 rectangle has an area of 12 squares.', 0), ('Area is measured in cm.', 1), ('A 6 by 2 and a 4 by 3 rectangle have the same area.', 0),
            ('Perimeter is the space inside a shape.', 1), ('A square with sides of 5 cm has a perimeter of 20 cm.', 0), ('A 5 by 5 square has an area of 10 squares.', 1)]
    return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]

ROM = [(10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
def roman(n):
    out = ''
    for k, s in [(50, 'L'), (40, 'XL')] + ROM:
        while n >= k: out += s; n -= k
    return out
def m3_roman(r, v):
    v %= 5
    if v == 0:
        return [F('Write in Roman numerals.', [f'{n} = {B(roman(n))}' for n in r.sample(range(1, 31), 4)], 2)]
    if v == 1:
        return [F('Write the number.', [f'{roman(n)} = {B(n)}' for n in r.sample(range(1, 31), 4)], 2)]
    if v == 2:
        it = []
        for _ in range(3):
            a, b = r.sample(range(1, 31), 2); o, i = opt2(r, roman(max(a, b)), roman(min(a, b))); it.append(['', o, i])
        return [CH('Which is bigger? Circle.', it)]
    if v == 3:
        pool = [('IV means 4.', 0), ('VI means 4.', 1), ('IX means 9.', 0), ('XX means 20.', 0), ('IIII is the usual way to write 4.', 1), ('XV means 15.', 0), ('XI means 9.', 1), ('There is no Roman numeral for zero.', 0)]
        return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]
    h = r.randint(1, 12); c = r.randint(1, 30)
    return [WP('Roman numerals around us.', [f'A clock shows the hour hand on {roman(h)}. That is {B(h)} o\'clock.', f'Chapter {roman(c)} of a book is chapter {B(c)}.'])]

# =====================================================================================
# GRADE 3 ENGLISH (written at Grade 4 level: CLAUDE.md "English is one level up")
# =====================================================================================
def chs(r, pool, n=3):
    """pool of (question, right, wrong) -> CH items"""
    it = []
    for q, a, b in pick(r, pool, n):
        o, i = opt2(r, a, b); it.append([q, o, i])
    return it

KN = [('Karachi', 1), ('teacher', 0), ('herd', 2), ('kindness', 3), ('Monday', 1), ('river', 0), ('flock', 2), ('courage', 3), ('Indus', 1),
      ('pencil', 0), ('team', 2), ('honesty', 3), ('Faisal Mosque', 1), ('city', 0), ('bunch', 2), ('friendship', 3)]
COLL = [('a {{flock}} of sheep', 'flock'), ('a {{herd}} of cows', 'herd'), ('a {{swarm}} of bees', 'swarm'), ('a {{pride}} of lions', 'pride'),
        ('a {{bunch}} of grapes', 'bunch'), ('a {{school}} of fish', 'school'), ('a {{pack}} of wolves', 'pack'), ('a {{team}} of players', 'team'),
        ('a {{bouquet}} of flowers', 'bouquet'), ('a {{fleet}} of ships', 'fleet')]
ABST = [('happy', 'happiness'), ('kind', 'kindness'), ('brave', 'bravery'), ('free', 'freedom'), ('friend', 'friendship'), ('honest', 'honesty'),
        ('angry', 'anger'), ('wise', 'wisdom'), ('child', 'childhood'), ('dark', 'darkness'), ('sad', 'sadness'), ('strong', 'strength')]
def e3_nouns(r, v):
    v %= 4
    if v == 0: return [CH('What kind of noun? Circle.', [list(x) for x in pick(r, KN, 3)], ['common', 'proper', 'collective', 'abstract'])]
    if v == 1: return [F('Write the collective noun.', [a for a, _ in pick(r, COLL, 4)], 2)]
    if v == 2: return [F('Make the abstract noun.', [f'{a} → {B(b)}' for a, b in pick(r, ABST, 4)], 2)]
    pool = [('An abstract noun is something you can touch.', 1), ('Proper nouns begin with a capital letter.', 0), ('A swarm is a group of bees.', 0),
            ('Happiness is an abstract noun.', 0), ('Lahore is a common noun.', 1), ('Team is a collective noun.', 0), ('Bravery is a proper noun.', 1)]
    return [CH('True or false? Circle.', tf(r, pool), ['True', 'False'])]

PASTF = [('Yesterday we (go) to the zoo.', 'went'), ('Last night I (eat) biryani.', 'ate'), ('She (write) a letter to her uncle.', 'wrote'),
         ('The boys (run) to the park.', 'ran'), ('Ali (catch) the ball.', 'caught'), ('We (see) a rainbow after the rain.', 'saw'),
         ('Hira (bring) her lunch box.', 'brought'), ('The baby (sleep) all afternoon.', 'slept'), ('I (buy) a new pencil.', 'bought'), ('They (swim) in the sea.', 'swam')]
PCONT = [('Look! The birds (fly) south.', 'are flying'), ('Ammi (cook) dinner now.', 'is cooking'), ('I (read) a good book at the moment.', 'am reading'),
         ('The children (play) in the yard.', 'are playing'), ('Listen! Someone (knock) at the door.', 'is knocking'), ('We (wait) for the bus.', 'are waiting'),
         ('The sun (shine) brightly today.', 'is shining'), ('Bilal (write) his homework.', 'is writing')]
WTEN = [('We will visit Murree next summer.', 2), ('She is drawing a picture.', 1), ('They played hockey yesterday.', 0), ('I walk to school every day.', 1),
        ('The train left at six.', 0), ('Dada will tell us a story.', 2), ('He was reading a comic.', 0), ('I am eating a mango.', 1), ('It will rain tomorrow.', 2)]
def e3_tense(r, v):
    v %= 3
    if v == 0: return [F('Write the simple past.', [re.sub(r'\(.*?\)', B(a), s) for s, a in pick(r, PASTF, 2)], 1)]
    if v == 1: return [F('Write the present continuous.', [re.sub(r'\(.*?\)', B(a), s) for s, a in pick(r, PCONT, 2)], 1)]
    return [CH('Which tense? Circle.', [list(x) for x in pick(r, WTEN, 3)], ['past', 'present', 'future'])]

AGR = [('The dog ... barking.', ['is', 'are'], 0), ('My friends ... coming.', ['is', 'are'], 1), ('Last year she ... in Grade 2.', ['was', 'were'], 0),
       ('The mangoes ... sweet yesterday.', ['was', 'were'], 1), ('Everyone ... ready.', ['is', 'are'], 0), ('The children ... tired.', ['is', 'are'], 1),
       ('Sara ... a new bag.', ['has', 'have'], 0), ('We ... two cats.', ['has', 'have'], 1), ('... your brother play cricket?', ['Do', 'Does'], 1),
       ('... they live in Lahore?', ['Do', 'Does'], 0), ('Each boy ... a book.', ['has', 'have'], 0), ('The team ... won the match.', ['has', 'have'], 0)]
SES = [('watch', 'watches'), ('fly', 'flies'), ('play', 'plays'), ('push', 'pushes'), ('cry', 'cries'), ('go', 'goes'), ('fix', 'fixes'), ('carry', 'carries'),
       ('wash', 'washes'), ('jump', 'jumps'), ('miss', 'misses'), ('study', 'studies')]
def e3_agree(r, v):
    v %= 3
    if v == 2: return [F('Add -s or -es after he, she or it.', [f'he {a} → he {B(b)}' for a, b in pick(r, SES, 4)], 2)]
    pool = AGR[:6] if v == 0 else AGR[6:]
    return [CH('Circle the verb that agrees with the subject.', [list(x) for x in pick(r, pool, 3)])]

CMP = [('tall', 'taller', 'tallest'), ('big', 'bigger', 'biggest'), ('happy', 'happier', 'happiest'), ('fast', 'faster', 'fastest'), ('hot', 'hotter', 'hottest'),
       ('easy', 'easier', 'easiest'), ('small', 'smaller', 'smallest'), ('funny', 'funnier', 'funniest'), ('large', 'larger', 'largest'), ('thin', 'thinner', 'thinnest')]
MOM = [('This book is ... interesting than that one.', ['more', 'most'], 0), ('She is the ... beautiful singer in the class.', ['more', 'most'], 1),
       ('A cheetah is ... than a lion.', ['faster', 'more fast'], 0), ('This is the ... delicious mango I have eaten.', ['more', 'most'], 1),
       ('Maths is ... difficult than art for me.', ['more', 'most'], 0), ('Everest is the ... mountain in the world.', ['highest', 'most high'], 0)]
GBB = [('good', 'better', 'best'), ('bad', 'worse', 'worst'), ('many', 'more', 'most'), ('little', 'less', 'least')]
def e3_adj(r, v):
    v %= 4
    if v == 0: return [F('Write the comparative and superlative.', [f'{a}, {B(b)}, {B(c)}' for a, b, c in pick(r, CMP, 4)], 2)]
    if v == 1: return [CH('Circle the right word.', [list(x) for x in pick(r, MOM, 3)])]
    if v == 2: return [F('Tricky ones.', [f'{a}, {B(b)}, {B(c)}' for a, b, c in pick(r, GBB, 2)], 1)]
    pool = [('Ali got a ... mark than me.', 'better', 'gooder'), ('Today is the ... day of the year.', 'hottest', 'hotest'), ('My cold is ... than yesterday.', 'worse', 'badder'),
            ('That was the ... film ever!', 'funniest', 'funnyest'), ('A whale is ... than a shark.', 'bigger', 'biger')]
    return [CH('Circle the correct spelling.', chs(r, pool))]

PREP = [('The cat is hiding ... the bed.', ['under', 'at'], 0), ('We have a holiday ... December.', ['in', 'on'], 0), ('School starts ... 8 o\'clock.', ['at', 'in'], 0),
        ('My birthday is ... Friday.', ['on', 'in'], 0), ('The bird flew ... the window.', ['through', 'on'], 0), ('Put the books ... the shelf.', ['on', 'at'], 0),
        ('He walked ... the river to the shop.', ['along', 'in'], 0), ('The ball rolled ... the table.', ['under', 'during'], 0)]
CJ = [('I wanted to play, ... it was raining.', ['but', 'and'], 0), ('We stayed inside ... it was very hot.', ['because', 'or'], 0),
      ('Would you like tea ... juice?', ['or', 'so'], 0), ('I was hungry, ... I ate a sandwich.', ['so', 'but'], 0), ('Wash your hands ... you eat.', ['before', 'or'], 0),
      ('She smiled ... she saw her friend.', ['when', 'but'], 0), ('He was tired, ... he kept running.', ['but', 'so'], 0)]
def e3_prep(r, v):
    v %= 3
    def mix(pool):
        it = []
        for q, o, i in pick(r, pool, 3):
            if r.random() < .5: o = o[::-1]; i = 1 - i
            it.append([q, o, i])
        return it
    if v == 0: return [CH('Circle the preposition.', mix(PREP))]
    if v == 1: return [CH('Circle the joining word (conjunction).', mix(CJ))]
    pool = ['I like tea. I like coffee. → I like tea {{and}} coffee.', 'It was late. We went home. → It was late, {{so}} we went home.',
            'She is small. She is strong. → She is small {{but}} strong.', 'He was sad. He lost his kite. → He was sad {{because}} he lost his kite.']
    return [F('Join the sentences.', pick(r, pool, 2), 1)]

SHORT = [('do not', "don't"), ('I am', "I'm"), ('it is', "it's"), ('we are', "we're"), ('cannot', "can't"), ('they will', "they'll"), ('she has', "she's"),
         ('would not', "wouldn't"), ('I have', "I've"), ('could not', "couldn't"), ('you are', "you're"), ('let us', "let's")]
BEL = [('the bag of the boy', "the boy's bag", "the boys bag"), ('the toys of the children', "the children's toys", "the childrens toys"),
       ('the tail of the cat', "the cat's tail", "the cats' tail"), ('the house of my aunt', "my aunt's house", "my aunts house"),
       ('the books of the girls', "the girls' books", "the girl's books"), ('the car of Dad', "Dad's car", "Dads' car")]
LISTS = ['We need eggs{{,}} flour{{,}} sugar and milk.', 'I packed a hat{{,}} a scarf{{,}} gloves and a coat.', 'Mangoes{{,}} grapes{{,}} apples and dates are fruits.',
         'She visited Lahore{{,}} Multan{{,}} Quetta and Karachi.', 'Red{{,}} blue{{,}} green and yellow are my favourite colours.']
def e3_apos(r, v):
    v %= 3
    if v == 0: return [F('Write the short form.', [f'{a} = {B(b)}' for a, b in pick(r, SHORT, 4)], 2)]
    if v == 1: return [CH('Which shows belonging correctly? Circle.', chs(r, BEL))]
    return [F('Put in the commas.', pick(r, LISTS, 2), 1)]

SPOK = [('"Where are you going?" asked Ammi.', '"Where are you going? asked Ammi."'), ('"Watch out!" shouted Bilal.', 'Watch out! "shouted Bilal."'),
        ('Sara said, "I love reading."', 'Sara said, I love "reading."'), ('"Let\'s play cricket," said Zain.', '"Let\'s play cricket, said Zain."'),
        ('The teacher said, "Open your books."', 'The teacher "said, Open your books."')]
SAV = [('"Help! I am stuck!" ... Hamza.', 'shouted', 'whispered'), ('"What time is it?" ... Noor.', 'asked', 'laughed'),
       ('"Shh, the baby is asleep," ... Ammi.', 'whispered', 'shouted'), ('"That joke is so funny!" ... Iqra.', 'laughed', 'cried'),
       ('"I lost my puppy," ... the little boy sadly.', 'sobbed', 'giggled'), ('"Can I come too?" ... Saad.', 'asked', 'replied')]
WHO = [('"Your bread is fresh today," said the baker.', 'the baker'), ('Dada smiled and said, "Sit down and I will tell you a story."', 'Dada'),
       ('"I scored a goal!" cried Usman.', 'Usman'), ('"Please wash your hands," said the nurse.', 'the nurse'), ('Mariam asked, "Is this your pen?"', 'Mariam')]
def e3_speech(r, v):
    v %= 3
    if v == 0: return [CH('Which one uses speech marks correctly? Circle.', chs(r, [('', a, b) for a, b in SPOK]))]
    if v == 1: return [CH('Choose the best speech verb. Circle.', chs(r, SAV))]
    return [F('Who is speaking?', [f'{s} Speaker: {B(a)}' for s, a in pick(r, WHO, 2)], 1)]

HOM = [('I can ... the sea.', 'see', 'sea'), ('We ate ... mangoes.', 'eight', 'ate'), ('The wind ... my hat away.', 'blew', 'blue'),
       ('Put it over ...', 'there', 'their'), ('I ... the answer.', 'know', 'no'), ('She has a ... in her hair.', 'flower', 'flour'),
       ('The ... is shining.', 'sun', 'son'), ('Can you ... me?', 'hear', 'here'), ('I ... a letter.', 'write', 'right'), ('... is your bag?', 'Where', 'Wear')]
SYN3 = [('begin', 'start', 'finish'), ('quick', 'fast', 'slow'), ('shout', 'yell', 'whisper'), ('tiny', 'small', 'huge'), ('angry', 'cross', 'calm'),
        ('look', 'gaze', 'hide'), ('brave', 'fearless', 'scared'), ('clever', 'smart', 'silly')]
ANT3 = [('ancient', 'modern', 'old'), ('generous', 'selfish', 'kind'), ('arrive', 'leave', 'come'), ('noisy', 'quiet', 'loud'), ('narrow', 'wide', 'thin'),
        ('heavy', 'light', 'big'), ('remember', 'forget', 'know'), ('early', 'late', 'soon')]
def e3_syn(r, v):
    v %= 3
    if v == 0: return [CH('Circle the right homophone.', chs(r, HOM))]
    if v == 1: return [CH('Circle the synonym (same meaning).', chs(r, SYN3))]
    return [CH('Circle the antonym (opposite).', chs(r, ANT3))]

PASS3 = [
    ('How Mangoes Reach Us', 'In spring, mango trees in Multan are covered in small flowers. By June the fruit is ripe. Farmers pick the mangoes by hand and pack them in wooden boxes with straw. Trucks carry the boxes to markets in big cities. Finally, the shopkeeper sells them to families like yours.',
     ('Mangoes travel from farms to our homes in several steps.', 'Multan is a city in Punjab.'), ('Farmers pack the mangoes in boxes.', 'The mangoes reach the market.', 'The trees flower.')),
    ('Making Paper', 'Most paper is made from wood. First, logs are cut into tiny chips. Next, the chips are cooked with water into a soft pulp. Then the pulp is pressed flat. Last of all, it is dried and cut into sheets.',
     ('Paper is made from wood in a number of steps.', 'Paper is white.'), ('The pulp is pressed flat.', 'The sheets are cut.', 'Logs are cut into chips.')),
    ('The Lost Kite', 'Zain flew his new kite on the roof. Suddenly a strong wind snapped the string, and the kite floated over the street. Zain ran downstairs and followed it to the park. A kind old man had caught it in a tree. Zain thanked him and walked home smiling.',
     ('Zain loses his kite and gets it back.', 'Kites are made of paper.'), ('The man caught the kite.', 'Zain walked home.', 'The string snapped.')),
    ('The Water Cycle', 'The sun heats water in seas and rivers, and it rises into the air as water vapour. High in the sky the vapour cools and turns into tiny drops that make clouds. When the drops get heavy, they fall as rain. The rain flows back into rivers and seas, and the cycle starts again.',
     ('Water moves in a cycle between the earth and the sky.', 'Clouds are white.'), ('Clouds form.', 'Rain falls.', 'The sun heats the water.')),
    ('A Visit to the Doctor', 'Hira had a sore throat, so Abbu took her to the clinic. They waited in the waiting room and read a magazine. When the doctor called her name, Hira opened her mouth wide. The doctor gave her some medicine and told her to rest. Two days later she felt much better.',
     ('Hira visits the doctor and gets better.', 'Clinics have magazines.'), ('The doctor gave her medicine.', 'Hira felt better.', 'They waited in the waiting room.')),
    ('Planting a Tree', 'Our class planted a neem tree on Earth Day. First, we dug a deep hole. Then we put the young tree in and filled the hole with soil. After that, we watered it well. Now we take turns to water it every week, and it has grown taller than our teacher.',
     ('The class plants and looks after a tree.', 'Neem trees are green.'), ('We filled the hole with soil.', 'We watered it well.', 'We dug a deep hole.')),
]
def e3_read(r, v, k=None):
    t, txt, (sa, sb), evs = PASS3[(v if k is None else k) % len(PASS3)]
    o, i = opt2(r, sa, sb)
    first = evs[2]; o2, i2 = opt2(r, first, evs[r.choice([0, 1])])
    last = evs[1]; o3, i3 = opt2(r, last, evs[2])
    return [PA(f'<b>{t}</b><br>{txt}'), CH('Which is the best summary? Circle.', [['', o, i]]),
            CH('Sequencing. Circle.', [['Which happened first?', o2, i2], ['Which happened last?', o3, i3]])]
e3_read.reads = len(PASS3)

LPARTS = [('Dear Sir,', 'greeting', 'ending'), ('Yours sincerely, Bilal Khan', 'ending', 'greeting'), ('12 Mall Road, Lahore', 'address', 'ending'),
          ('I am writing to ask about the library hours.', 'body', 'greeting'), ('Dear Nani,', 'greeting', 'body'), ('Love from, Sara', 'ending', 'address')]
FORM = [('Dear Principal, I am writing to request...', 0), ('Hi Zara! Guess what happened today?', 1), ('Yours faithfully,', 0), ('See you soon! Lots of love,', 1),
        ('I would be grateful if you could reply.', 0), ("Can't wait to see you!", 1), ('Dear Sir or Madam,', 0)]
EM = [('An email needs a subject line.', 0), ('You write the address of the person you send it to.', 0), ('A formal email can start with "Hey dude".', 1),
      ('Emails can have files attached.', 0), ('You should always check an email before sending it.', 0), ('Emails are sent by post.', 1)]
def e3_letter(r, v):
    v %= 3
    if v == 0: return [CH('Which part of the letter is it? Circle.', chs(r, LPARTS))]
    if v == 1: return [CH('Formal or informal? Circle.', [list(x) for x in pick(r, FORM, 3)], ['formal', 'informal'])]
    return [CH('Emails. True or false? Circle.', tf(r, EM, 3), ['True', 'False'])]

ADVQ = [('She visits her cousins every week.', 3), ('The cat slept peacefully.', 0), ('We will leave tomorrow.', 1), ('The children played outside.', 2),
        ('He always brushes his teeth.', 3), ('The rain fell heavily.', 0), ('I saw her yesterday.', 1), ('Put the box upstairs.', 2), ('They often go to the beach.', 3)]
FRONT = [('After lunch{{,}} we went to the park.', ''), ('Early in the morning{{,}} the birds began to sing.', ''), ('Slowly and carefully{{,}} she opened the box.', ''),
         ('Before bedtime{{,}} Dada read us a story.', ''), ('Without a sound{{,}} the cat crept closer.', '')]
DEG = [('The soup was ... hot that I could not eat it.', 'so', 'very'), ('This puzzle is ... easy.', 'quite', 'quiet'), ('He ran ... fast.', 'extremely', 'extreme'),
       ('I am ... tired to walk.', 'too', 'to'), ('The film was ... good.', 'really', 'real')]
def e3_adverb(r, v):
    v %= 4
    if v == 0: return [CH('What does the adverb tell us? Circle.', [list(x) for x in pick(r, ADVQ, 3)], ['how', 'when', 'where', 'how often'])]
    if v == 1: return [F('Fronted adverbials. Put in the comma.', [a for a, _ in pick(r, FRONT, 2)], 1)]
    if v == 2: return [CH('Adverbs of degree. Circle.', chs(r, DEG))]
    pool = [('The tortoise moved ...', 'slowly', 'slow'), ('She sang ...', 'beautifully', 'beautiful'), ('Speak ... in the library.', 'quietly', 'quiet'),
            ('He finished his work ...', 'quickly', 'quick'), ('The lion roared ...', 'fiercely', 'fierce')]
    return [CH('Circle the adverb that finishes the sentence.', chs(r, pool))]

FIG = [('The stars danced in the sky.', 'personification', 'simile'), ('Her hands were as cold as ice.', 'simile', 'metaphor'),
       ('The classroom was a zoo.', 'metaphor', 'simile'), ('I have told you a million times!', 'hyperbole', 'simile'),
       ('Sizzling sausages sat on silver plates.', 'alliteration', 'metaphor'), ('The wind whispered through the trees.', 'personification', 'hyperbole'),
       ('He runs like a cheetah.', 'simile', 'personification'), ('My bag weighs a ton!', 'hyperbole', 'alliteration'), ('Time is a thief.', 'metaphor', 'simile')]
IDI = [("It's raining cats and dogs.", 'It is raining very hard.', 'Animals are falling.'), ('That test was a piece of cake.', 'It was very easy.', 'It was about baking.'),
       ('Break a leg!', 'Good luck!', 'Be careful!'), ('He let the cat out of the bag.', 'He told a secret.', 'He freed a pet.'),
       ("I'm feeling under the weather.", 'I feel a bit ill.', 'I am standing in the rain.'), ('Hold your horses!', 'Wait a moment.', 'Ride faster.')]
SIMF3 = [('as brave as a', 'lion'), ('as busy as a', 'bee'), ('as light as a', 'feather'), ('as cold as', 'ice'), ('as quiet as a', 'mouse'), ('as wise as an', 'owl'),
         ('as slow as a', 'snail'), ('as white as', 'snow')]
def e3_fig(r, v):
    v %= 3
    if v == 0: return [CH('Name the figurative language. Circle.', chs(r, FIG))]
    if v == 1: return [CH('What does the idiom mean? Circle.', chs(r, IDI, 2))]
    return [F('Finish the simile.', [f'{a} {B(b)}' for a, b in pick(r, SIMF3, 4)], 2)]

FOP = [('Pakistan has four provinces.', 0), ('Cricket is the best game in the world.', 1), ('Water boils at 100 °C.', 0), ('Everyone should eat more vegetables.', 1),
       ('The Indus flows into the Arabian Sea.', 0), ('Homework is boring.', 1), ('A week has seven days.', 0), ('Our school has the nicest garden in Lahore.', 1)]
POW = [('Our juice is ... delicious!', 'amazingly', 'quite'), ('You ... visit our new park.', 'must', 'might'), ('This is the ... offer of the year!', 'best', 'okay'),
       ('Join us for an ... day out!', 'unforgettable', 'ordinary'), ('Act ... to save water!', 'now', 'later')]
LINK = ['{{Firstly}}, plastic bags harm animals.', 'Trees give us shade. {{Also}}, they clean the air.', 'Reading is fun. {{Furthermore}}, it helps us learn new words.',
        '{{Finally}}, everyone should help keep our city clean.', 'Some say homework is useless. {{However}}, it helps us practise.']
PTRK = [('"9 out of 10 children love Crunchy Cereal!"', 'using numbers', 'a question'), ('"Don\'t you want a cleaner school?"', 'a question', 'using numbers'),
        ('"Buy now before they are all gone!"', 'making you hurry', 'a fact'), ('"Super, sparkly, smiley toothpaste!"', 'alliteration', 'a question')]
def e3_pers(r, v):
    v %= 4
    if v == 0: return [CH('Fact or opinion? Circle.', [list(x) for x in pick(r, FOP, 3)], ['fact', 'opinion'])]
    if v == 1: return [CH('Circle the more persuasive word.', chs(r, POW))]
    if v == 2: return [F('Linking words for an argument.', pick(r, LINK, 2), 1)]
    return [CH('Which persuasive trick is used? Circle.', chs(r, PTRK))]

RHY3 = [('light', 'night', 'list'), ('stream', 'dream', 'stem'), ('cold', 'gold', 'cloud'), ('rain', 'plain', 'ring'), ('shore', 'roar', 'shoe'),
        ('bright', 'kite', 'brick'), ('tree', 'free', 'try'), ('away', 'today', 'awake')]
RPAT = [('Lines 1 and 2 rhyme, then lines 3 and 4 rhyme.', 'AABB', 'ABAB'), ('Lines 1 and 3 rhyme, and lines 2 and 4 rhyme.', 'ABAB', 'AABB'),
        ('day / play / night / light', 'AABB', 'ABAB'), ('sun / moon / fun / soon', 'ABAB', 'AABB'), ('cat / sun / hat / run', 'ABAB', 'AABB'), ('sea / tree / sky / fly', 'AABB', 'ABAB')]
SYL3 = [('mountain', 2), ('butterfly', 3), ('rhythm', 2), ('caterpillar', 4), ('poem', 2), ('wonderful', 3), ('star', 1), ('elephant', 3), ('alligator', 4), ('rainbow', 2), ('watermelon', 4), ('cloud', 1)]
DEV = [('Pitter, patter, pitter, patter, goes the rain.', 'repetition', 'alliteration'), ('Busy bees buzz by.', 'alliteration', 'repetition'),
       ('Crash! Bang! The thunder roared.', 'sound words', 'alliteration'), ('Row, row, row your boat.', 'repetition', 'sound words'), ('Six slippery snails slid slowly.', 'alliteration', 'repetition')]
def e3_poetry(r, v):
    v %= 4
    if v == 0:
        it = []
        for a, b, c in pick(r, RHY3, 3):
            o, i = opt2(r, b, c); it.append([a, o, i])
        return [CH('Circle the word that rhymes.', it)]
    if v == 1: return [CH('What is the rhyme pattern? Circle.', chs(r, RPAT))]
    if v == 2: return [F('Clap and count the syllables.', [f'{w}: {B(n)}' for w, n in pick(r, SYL3, 6)], 3)]
    return [CH('Which sound device is used? Circle.', chs(r, DEV))]

NF = [
    ('The Snow Leopard', 'Snow leopards live in the high mountains of northern Pakistan, such as the Karakoram. Their thick grey fur keeps them warm, and their long tail helps them balance on rocky cliffs. A snow leopard can leap up to 15 metres in one jump. Sadly, there are very few left, so people are working hard to protect them.',
     [('Where do snow leopards live?', 'in high mountains', 'in deserts'), ('What helps them balance?', 'their long tail', 'their whiskers'), ('How far can one leap?', 'up to 15 metres', 'up to 50 metres')]),
    ('Honey Bees', 'Honey bees live together in a hive. Each hive has one queen, who lays the eggs. Worker bees collect nectar from flowers and turn it into honey. While they visit flowers, they carry pollen from one plant to another, which helps new fruit and seeds to grow.',
     [('Who lays the eggs?', 'the queen', 'the workers'), ('What do bees make honey from?', 'nectar', 'leaves'), ('How do bees help plants?', 'They carry pollen.', 'They water them.')]),
    ('The Badshahi Mosque', 'The Badshahi Mosque in Lahore was built in 1673 by the Mughal emperor Aurangzeb. It is made of red sandstone with white marble domes. For over 300 years it has been one of the largest mosques in the world. Every year thousands of visitors come to see its beautiful courtyard.',
     [('In which city is it?', 'Lahore', 'Karachi'), ('Who built it?', 'Aurangzeb', 'Akbar'), ('What is it made of?', 'red sandstone and marble', 'wood and glass')]),
    ('Keeping Teeth Healthy', 'Children have 20 milk teeth, and adults have 32 teeth. To keep teeth healthy, brush them twice a day for two minutes. Eating too many sweets can cause holes, called cavities. A visit to the dentist every six months helps catch problems early.',
     [('How many teeth do adults have?', '32', '20'), ('How often should you brush?', 'twice a day', 'once a week'), ('What are cavities?', 'holes in teeth', 'new teeth')]),
    ('K2', 'K2 is the second highest mountain in the world. It stands 8,611 metres tall on the border of Pakistan and China, in the Karakoram range. It is very hard to climb because of its steep slopes and sudden storms. Climbers often call it the "Savage Mountain".',
     [('How tall is K2?', '8,611 metres', '8,848 metres'), ('Which mountain range is it in?', 'the Karakoram', 'the Alps'), ('Why is it hard to climb?', 'steep slopes and storms', 'it is very flat')]),
]
NFF = [('the list at the front of a book showing chapters', 'contents page', 'glossary'), ('a list of hard words and their meanings', 'glossary', 'contents page'),
       ('words under a picture that explain it', 'caption', 'heading'), ('the title at the top of a section', 'heading', 'caption'), ('an alphabetical list of topics at the back', 'index', 'heading')]
def e3_nonfic(r, v, k=None):
    t, txt, qs = NF[(v if k is None else k) % len(NF)]
    it = []
    for q, a, b in pick(r, qs, 2):
        o, i = opt2(r, a, b); it.append([q, o, i])
    return [PA(f'<b>{t}</b><br>{txt}'), CH('Read and find. Circle.', it[:1]), CH('Look closer. Circle.', it[1:] + chs(r, NFF, 1))]
e3_nonfic.reads = len(NF)

G3 = {
    'name': 'Grade 3', 'sid': 'g3-maths',
    'maths': {1: ('Multiplication and division', m3_muldiv), 2: ('Fractions', m3_frac), 3: ('Bar models', m3_bar), 4: ('Measurement', m3_measure),
              5: ('Data handling', m3_data), 6: ('Angles and perimeter', m3_angle), 7: ('Place value to 10,000', m3_pv), 8: ('Adding and subtracting big numbers', m3_add),
              9: ('Time and timetables', m3_time), 10: ('Money and bills', m3_money), 12: ('Multiplying 2-digit numbers', m3_mul2), 13: ('Long division basics', m3_div),
              14: ('Equivalent fractions', m3_eqfrac), 15: ('Area and perimeter', m3_area), 16: ('Roman numerals', m3_roman)},
    'mrev': {11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
    'english': {1: ('Kinds of nouns', e3_nouns), 2: ('Tenses', e3_tense), 3: ('Subject and verb agreement', e3_agree), 4: ('Comparing adjectives', e3_adj),
                5: ('Prepositions and conjunctions', e3_prep), 6: ('Apostrophes and commas', e3_apos), 7: ('Direct speech', e3_speech),
                8: ('Synonyms, antonyms and homophones', e3_syn), 9: ('Reading: sequencing and summarising', e3_read), 10: ('Letters and emails', e3_letter),
                12: ('Adverbs and adverbials', e3_adverb), 13: ('Figurative language', e3_fig), 14: ('Persuasive writing', e3_pers),
                15: ('Poetry: rhyme and rhythm', e3_poetry), 16: ('Reading comprehension: non-fiction', e3_nonfic)},
    'erev': {11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
    'bonus': {(2, 0), (2, 1), (5, 1), (5, 2), (5, 3), (5, 4), (6, 0), (6, 1), (6, 3), (7, 2), (10, 2), (12, 0), (12, 2), (12, 4), (13, 0), (13, 3), (15, 1), (17, 1)},
}

# =====================================================================================
# KG MATHS (ages 5 to 6: numbers to 20, then to 50; a grown-up reads the questions aloud)
# =====================================================================================
def seqrow(r, lo, hi, n=6, gaps=2, step=1):
    s = r.randint(lo, hi - step * (n - 1)); seq = [str(s + step * i) for i in range(n)]
    for i in r.sample(range(1, n), gaps): seq[i] = B(seq[i])
    return '|'.join(seq)

def k_n20(r, v):
    v %= 5
    if v == 0: return [BX('Write the missing numbers.', [seqrow(r, 1, 20), seqrow(r, 1, 20)])]
    if v == 1: return [F('Write the number that comes next.', [f'{n}, {B(n+1)}' for n in r.sample(range(1, 19), 4)], 2)]
    if v == 2: return [CT('Count and write the number.', [[r.randint(5, 15), s] for s in r.sample(['star', 'heart', 'circle', 'square'], 2)])]
    if v == 3:
        it = []
        for _ in range(4):
            a, b = r.sample(range(1, 21), 2); o, i = opt2(r, str(max(a, b)), str(min(a, b))); it.append([f'{o[0]} or {o[1]}', o, i])
        return [CH('Circle the bigger number.', it)]
    ns = r.sample(range(1, 11), 4)
    return [MA('Match the number to its name.', [str(n) for n in ns], [NW[n] for n in ns])]

def k_more(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(4):
            a, b = r.sample(range(1, 11), 2); o, i = opt2(r, str(max(a, b)), str(min(a, b))); it.append([f'Which is more: {o[0]} or {o[1]}?', o, i])
        return [CH('More. Circle.', it)]
    if v == 1:
        it = []
        for _ in range(4):
            a, b = r.sample(range(1, 11), 2); o, i = opt2(r, str(min(a, b)), str(max(a, b))); it.append([f'Which is less: {o[0]} or {o[1]}?', o, i])
        return [CH('Less. Circle.', it)]
    if v == 2: return [F('One more.', [f'One more than {n} is {B(n+1)}.' for n in r.sample(range(1, 15), 2)] + [f'One less than {n} is {B(n-1)}.' for n in r.sample(range(2, 15), 2)], 1)]
    n1, n2 = r.sample(NAMES, 2); a, b = r.sample(range(2, 10), 2); t = r.choice(['sweets', 'balloons', 'stickers', 'apples'])
    return [WP('Who has more?', [f'{n1} has {a} {t}. {n2} has {b} {t}. {B(n1 if a > b else n2)} has more.', f'{n1} has {a} {t}. {n2} has {b} {t}. {B(n1 if a < b else n2)} has less.'])]

PAT_W = [['red', 'blue'], ['big', 'small'], ['up', 'down'], ['sun', 'moon'], ['cat', 'dog'], ['clap', 'jump']]
PAT_3 = [['A', 'B', 'C'], ['1', '2', '3'], ['cat', 'dog', 'pig'], ['sun', 'sky', 'sea']]
PAT_BX = [['cat', 'dog'], ['A', 'B'], ['O', 'X'], ['up', 'in'], ['sun', 'sky'], ['5', '6']]  # short words: they sit in small boxes
def k_pat(r, v):
    v %= 4
    if v == 0:
        rows = []
        for p in pick(r, PAT_BX, 2):
            seq = [p[i % 2] for i in range(6)]; seq[4] = B(seq[4]); seq[5] = B(seq[5]); rows.append('|'.join(seq))
        return [BX('Finish the pattern.', rows)]
    if v == 1:
        rows = []
        for p in pick(r, PAT_3, 2):
            seq = [p[i % 3] for i in range(6)]; seq[3] = B(seq[3]); seq[5] = B(seq[5]); rows.append('|'.join(seq))
        return [BX('Finish the pattern.', rows)]
    if v == 2:
        it = []
        for p in pick(r, PAT_W, 3):
            o, i = opt2(r, p[0], p[1]); it.append([', '.join(p * 2) + ', ...', o, i])
        return [CH('What comes next? Circle.', it)]
    return [BX('Number patterns. Fill in.', [seqrow(r, 1, 12, 6, 2, 1), '|'.join(B(x) if i in (3, 5) else x for i, x in enumerate(['1', '2', '1', '2', '1', '2']))])]

def k_add(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(4):
            a = r.randint(1, 6); b = r.randint(1, 10 - a); it.append(f'{a} + {b} = {B(a+b)}')
        return [F('Add.', it, 2)]
    if v == 1: return [F('Doubles. Add.', [f'{n} + {n} = {B(2*n)}' for n in r.sample(range(1, 6), 4)], 2)]
    if v == 2:
        it = []
        for _ in range(4):
            a = r.randint(1, 9); it.append(f'{a} + 1 = {B(a+1)}')
        return [F('Add 1 or add 0.', it[:2] + [f'{a} + 0 = {B(a)}' for a in r.sample(range(1, 10), 2)], 2)]
    n = r.choice(NAMES); a, b = r.randint(1, 5), r.randint(1, 5); t = r.choice(['ducks', 'kites', 'cars', 'books'])
    a2, b2 = r.randint(2, 6), r.randint(1, 4)
    return [WP('Story sums.', [f'{n} has {a} {t}. {n} gets {b} more. Now {n} has {B(a+b)} {t}.', f'{a2} birds sit on a tree. {b2} more come. Now there are {B(a2+b2)} birds.'])]

def k_sub(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(4):
            a = r.randint(3, 10); b = r.randint(1, a - 1); it.append(f'{a} − {b} = {B(a-b)}')
        return [F('Take away.', it, 2)]
    if v == 1: return [BX('Count back. Fill in.', ['|'.join(B(x) if i in (2, 4) else x for i, x in enumerate([str(s - j) for j in range(6)])) for s in r.sample(range(6, 11), 2)])]
    if v == 2: return [F('Take away 1, or take away all.', [f'{a} − 1 = {B(a-1)}' for a in r.sample(range(2, 11), 2)] + [f'{a} − {a} = {B(0)}' for a in r.sample(range(2, 10), 2)], 2)]
    a, b = r.randint(5, 10), r.randint(1, 4); c, d = r.randint(4, 9), r.randint(1, 3)
    return [WP('Story sums.', [f'There are {a} apples on a plate. Ali eats {b}. {B(a-b)} apples are left.', f'{c} balloons are at a party. {d} pop. {B(c-d)} balloons are left.'])]

SHP2 = [('circle', 0, 0), ('triangle', 3, 3), ('square', 4, 4), ('rectangle', 4, 4)]
SHOBJ = [('a coin', 'circle', 'square'), ('a clock', 'circle', 'triangle'), ('a door', 'rectangle', 'circle'), ('a pizza', 'circle', 'square'), ('a window', 'square', 'circle'),
         ('a slice of pizza', 'triangle', 'circle'), ('a book', 'rectangle', 'triangle'), ('a ball', 'circle', 'rectangle'), ('a flag on a stick', 'triangle', 'circle'), ('a dice face', 'square', 'triangle')]
def k_shapes(r, v):
    v %= 4
    if v == 0: return [F('Sides and corners.', [f'A {n} has {B(s)} sides and {B(c)} corners.' for n, s, c in pick(r, SHP2[1:], 2)], 1)]
    if v == 1: return [CH('What shape is it? Circle.', chs(r, SHOBJ, 4))]
    if v == 2: return [CT('Count the shapes.', [[r.randint(3, 9), s] for s in r.sample(['tri', 'circle', 'square', 'star'], 2)])]
    pool = ['I am round. I have no corners. I am a {{circle}}.', 'I have 3 sides. I am a {{triangle}}.', 'I have 4 sides that are all the same. I am a {{square}}.',
            'I have 4 sides: 2 long and 2 short. I am a {{rectangle}}.']
    return [F('Shape riddles.', pick(r, pool, 2), 1)]

ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th']
ORDW = ['first', 'second', 'third', 'fourth', 'fifth']
def k_ord(r, v):
    v %= 4
    if v == 0:
        rows = []
        for s in r.sample(range(0, 5), 2):
            seq = ORD[s:s + 5]; seq = [B(x) if i in (2, 4) else x for i, x in enumerate(seq)]; rows.append('|'.join(seq))
        return [BX('Write what comes next.', rows)]
    if v == 1:
        it = []
        for i in r.sample(range(5), 3):
            o, ix = opt2(r, ORD[i], ORD[(i + 1) % 5]); it.append([ORDW[i], o, ix])
        return [CH('Match the word. Circle.', it)]
    if v == 2:
        rc = shuf(r, NAMES[:6])[:4]
        return [NO('Race: ' + ', '.join(f'{n} came {ORDW[i]}' for i, n in enumerate(rc)) + '.'),
                F('Who came...', [f'1st? {B(rc[0])}', f'3rd? {B(rc[2])}'], 2)]
    it = []
    for i in r.sample(range(1, 9), 3):
        o, ix = opt2(r, ORD[i + 1], ORD[i - 1]); it.append([f'What comes after {ORD[i]}?', o, ix])
    return [CH('Circle.', it)]

def k_skip(r, v):
    v %= 4
    if v == 0: return [BX('Count in 2s.', ['|'.join(B(x) if i in (2, 4) else x for i, x in enumerate([str(2 * j + s) for j in range(6)])) for s in r.sample([0, 2, 4], 2)])]
    if v == 1: return [BX('Count in 5s.', ['|'.join(B(x) if i in (2, 4) else x for i, x in enumerate([str(5 * j + s) for j in range(6)])) for s in r.sample([0, 5, 10], 2)])]
    if v == 2: return [BX('Count in 10s.', ['|'.join(B(x) if i in (1, 3, 4) else x for i, x in enumerate([str(10 * j + s) for j in range(6)])) for s in r.sample([0, 10, 20], 2)])]
    a, b = r.randint(2, 6), r.randint(2, 5)
    return [WP('Count the legs and fingers.', [f'{a} birds. Each bird has 2 legs. Count in 2s: {B(2*a)} legs.', f'{b} hands. Each hand has 5 fingers. Count in 5s: {B(5*b)} fingers.'])]

def k_money(r, v):
    v %= 4
    if v == 0:
        pool = [('Rs 1', 0), ('Rs 2', 0), ('Rs 5', 0), ('Rs 20', 1), ('Rs 50', 1), ('Rs 100', 1), ('Rs 500', 1), ('Rs 1000', 1)]
        return [CH('Coin or note? Circle.', [list(x) for x in pick(r, pool, 4)], ['coin', 'note'])]
    if v == 1:
        it = []
        for _ in range(4):
            a, b = r.choice([1, 2, 5]), r.choice([1, 2, 5]); it.append(f'Rs {a} + Rs {b} = Rs {B(a+b)}')
        return [F('How much altogether?', it, 2)]
    if v == 2:
        vals = [1, 2, 5, 10, 20, 50, 100]; it = []
        for _ in range(4):
            a, b = r.sample(vals, 2); o, i = opt2(r, f'Rs {max(a,b)}', f'Rs {min(a,b)}'); it.append(['', o, i])
        return [CH('Circle the one worth more.', it)]
    n = r.choice(NAMES); a, b = r.choice([2, 5]), r.choice([1, 2, 5]); p = r.choice([3, 4, 6, 7])
    return [WP('Shopping.', [f'{n} has a Rs {a} coin and a Rs {b} coin. {n} has Rs {B(a+b)}.', f'A sweet costs Rs {p}. {n} has Rs 10. Can {n} buy it? {B("yes")}'])]

def k_time(r, v):
    v %= 4
    if v == 0:
        pool = [('We eat breakfast in the ...', 0), ('We see the moon and stars at ...', 2), ('We come home from school in the ...', 1), ('The sun comes up in the ...', 0),
                ('We go to bed at ...', 2), ('We eat lunch in the ...', 1)]
        return [CH('Morning, afternoon or night? Circle.', [list(x) for x in pick(r, pool, 3)], ['morning', 'afternoon', 'night'])]
    if v == 1: return [F('Days of the week.', [f'The day after {DAYS_W[i]} is {B(DAYS_W[(i+1)%7])}.' for i in r.sample(range(7), 2)], 1)]
    if v == 2: return [F("O'clock. Read and write the time.", [f"The long hand is on 12. The short hand is on {h}. It is {B(h)} o'clock." for h in r.sample(range(1, 13), 2)], 1)]
    pool = [['Which takes longer?', ['brushing teeth', 'a night of sleep'], 1], ['Which takes longer?', ['a school day', 'a clap'], 0], ['Today is Monday. Tomorrow is ...', ['Sunday', 'Tuesday'], 1],
            ['Today is Friday. Yesterday was ...', ['Thursday', 'Saturday'], 0], ['How many days in a week?', ['7', '10'], 0], ['Which is faster?', ['a blink', 'a walk to school'], 0]]
    return [CH('Circle the answer.', pick(r, pool, 3))]

def k_n50(r, v):
    v %= 4
    if v == 0: return [BX('Write the missing numbers.', [seqrow(r, 21, 50), seqrow(r, 21, 50)])]
    if v == 1: return [F('Tens and ones.', [f'{n//10} tens and {n%10} ones = {B(n)}' for n in r.sample(range(21, 50), 4)], 2)]
    if v == 2:
        it = []
        for _ in range(4):
            a, b = r.sample(range(15, 51), 2); o, i = opt2(r, str(max(a, b)), str(min(a, b))); it.append([f'{o[0]} or {o[1]}', o, i])
        return [CH('Circle the bigger number.', it)]
    return [F('Before and after.', [f'{B(n-1)}, {n}, {B(n+1)}' for n in r.sample(range(21, 49), 4)], 2)]

def k_bonds(r, v):
    v %= 4
    if v == 0: return [F('Make 10.', [f'{a} + {B(10-a)} = 10' for a in r.sample(range(0, 11), 4)], 2)]
    if v == 1: return [F('Make 5.', [f'{a} + {B(5-a)} = 5' for a in r.sample(range(0, 6), 4)], 2)]
    if v == 2:
        w = r.randint(6, 9); a, b = r.sample(range(1, w), 2)
        return [F(f'Number bonds for {w}.', [f'{a} + {B(w-a)} = {w}', f'{b} + {B(w-b)} = {w}', f'{w} = {B(w)} + 0', f'{B(w-1)} + 1 = {w}'], 2)]
    a = r.randint(1, 9)
    return [WP('Bond stories.', [f'There are 10 fingers. {a} are up. {B(10-a)} are down.', f'10 eggs fit in a box. There are {10-a} eggs. {B(a)} more will fill it.'])]

def k_stories(r, v):
    v %= 3
    if v == 2:
        pool = [('Ali had 6 sweets and ate 2.', 1), ('Sara has 3 red beads and 4 blue beads.', 0), ('7 birds sat on a wall. 2 flew away.', 1), ('Zain got 5 cards, then 3 more.', 0),
                ('There were 8 eggs. 3 broke.', 1), ('Hira picked 4 flowers and then 4 more.', 0)]
        return [CH('Add or take away? Circle.', [list(x) for x in pick(r, pool, 4)], ['add', 'take away'])]
    def st():
        n = r.choice(NAMES); t = r.choice(['apples', 'marbles', 'stickers', 'pencils', 'balloons']); k = r.randint(0, 1)
        if k == 0:
            a, b = r.randint(2, 8), r.randint(1, 5); return f'{n} has {a} {t}. {n} gets {b} more. Now {n} has {B(a+b)} {t}.'
        a = r.randint(5, 12); b = r.randint(1, 4); return f'{n} has {a} {t}. {n} gives away {b}. {n} has {B(a-b)} {t} left.'
    return [WP('Story sums.', [st() for _ in range(2)])]

LONG = [('a pencil', 'a bus'), ('a spoon', 'a bed'), ('a crayon', 'a ruler'), ('an ant', 'a snake'), ('a key', 'a door'), ('a shoe', 'a table')]
TALL = [('a cat', 'a giraffe'), ('a flower', 'a tree'), ('a baby', 'Abbu'), ('a chair', 'a house'), ('a cup', 'a fridge')]
HEAVY = [('a feather', 'a brick'), ('a balloon', 'a watermelon'), ('a leaf', 'a book'), ('a sock', 'a school bag'), ('an apple', 'a pumpkin')]
def k_measure(r, v):
    v %= 4
    if v == 0:
        it = []
        for s, l in pick(r, LONG, 3):
            o, i = opt2(r, l, s); it.append(['Longer:', o, i])
        return [CH('Which is longer? Circle.', it)]
    if v == 1:
        it = []
        for s, l in pick(r, TALL, 3):
            o, i = opt2(r, l, s); it.append(['Taller:', o, i])
        return [CH('Which is taller? Circle.', it)]
    if v == 2:
        it = []
        for l, h in pick(r, HEAVY, 3):
            o, i = opt2(r, h, l); it.append(['Heavier:', o, i])
        return [CH('Which is heavier? Circle.', it)]
    a, b = r.sample(range(4, 13), 2); c, d = r.sample(range(3, 10), 2)
    return [WP('Hands and feet.', [f'The table is {a} hands long. The bed is {b} hands long. The {B("bed" if b > a else "table")} is longer.',
                                   f'The rug is {c} feet long. The mat is {d} feet long. The {B("rug" if c < d else "mat")} is shorter.'])]

def k_half(r, v):
    v %= 4
    if v == 0: return [F('Half of a number.', [f'Half of {2*n} is {B(n)}.' for n in r.sample(range(1, 6), 4)], 2)]
    if v == 1:
        pool = [('A half is one of 2 equal parts.', 0), ('Two halves make one whole.', 0), ('If I cut a roti into 2 equal parts, each part is a half.', 0),
                ('A big piece and a small piece are two halves.', 1), ('Half of 4 is 3.', 1), ('Half of 10 is 5.', 0)]
        return [CH('True or false? Circle.', tf(r, pool, 3), ['true', 'false'])]
    if v == 2:
        pool = [('a circle cut into 2 equal parts', 'halves', 'not halves'), ('an apple cut into a big piece and a small piece', 'not halves', 'halves'),
                ('a square cut down the middle', 'halves', 'not halves'), ('a roti torn into 2 different pieces', 'not halves', 'halves'), ('a sandwich cut corner to corner', 'halves', 'not halves')]
        return [CH('Halves or not halves? Circle.', chs(r, pool, 3))]
    n1, n2 = r.sample(NAMES, 2); a = 2 * r.randint(2, 5); b = 2 * r.randint(1, 4)
    return [WP('Sharing in half.', [f'{n1} and {n2} share {a} grapes equally. Each gets {B(a//2)} grapes.', f'Ammi cuts {b//2} rotis in half. There are {B(b)} halves.'])]

GK = {
    'name': 'KG', 'sid': 'kg-maths',
    'maths': {1: ('Numbers to 20', k_n20), 2: ('More and less', k_more), 3: ('Patterns', k_pat), 4: ('Adding to 10', k_add), 5: ('Taking away', k_sub),
              6: ('Shapes all around', k_shapes), 7: ('Ordinal numbers', k_ord), 8: ('Counting in 2s, 5s and 10s', k_skip), 9: ('Coins and notes', k_money), 10: ('Time words', k_time),
              12: ('Numbers to 50', k_n50), 13: ('Number bonds to 10', k_bonds), 14: ('Adding and taking away stories', k_stories), 15: ('Measuring with hands and feet', k_measure), 16: ('Halves', k_half)},
    'mrev': {11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
}

# =====================================================================================
# KG ENGLISH (phonics, CVC words, sight words, first sentences; a grown-up reads the questions aloud)
# =====================================================================================
SVOW = [('cat', 'c{{a}}t'), ('bat', 'b{{a}}t'), ('ant', '{{a}}nt'), ('dog', 'd{{o}}g'), ('fox', 'f{{o}}x'), ('pig', 'p{{i}}g'), ('sun', 's{{u}}n'), ('bug', 'b{{u}}g'),
        ('bus', 'b{{u}}s'), ('bed', 'b{{e}}d'), ('pen', 'p{{e}}n'), ('egg', '{{e}}gg'), ('top-hat', 'h{{a}}t'), ('fish', 'f{{i}}sh')]
VOWQ = [('cat', 'a', 'o'), ('dog', 'o', 'a'), ('pig', 'i', 'e'), ('sun', 'u', 'a'), ('bed', 'e', 'i'), ('hen', 'e', 'u'), ('cup', 'u', 'o'), ('map', 'a', 'i'),
        ('pot', 'o', 'u'), ('sit', 'i', 'a'), ('net', 'e', 'o'), ('rug', 'u', 'i')]
def ek_vowel(r, v):
    v %= 3
    if v == 0: return [FP('Write the missing vowel.', [list(x) for x in pick(r, SVOW, 4)], 2)]
    if v == 1: return [CH('Which vowel do you hear in the middle? Circle.', chs(r, VOWQ, 4))]
    pool = [('a', 'apple', 'egg'), ('e', 'egg', 'ant'), ('i', 'insect', 'orange'), ('o', 'octopus', 'umbrella'), ('u', 'umbrella', 'insect')]
    return [CH('Which word starts with this vowel? Circle.', chs(r, pool, 3))]

CVCF = [('cat', '{{c}}at'), ('dog', '{{d}}og'), ('pig', '{{p}}ig'), ('sun', '{{s}}un'), ('bed', '{{b}}ed'), ('fox', '{{f}}ox'), ('bus', '{{b}}us'), ('bat', '{{b}}at'), ('pen', '{{p}}en'), ('bug', '{{b}}ug')]
CVCL = [('cat', 'ca{{t}}'), ('dog', 'do{{g}}'), ('pig', 'pi{{g}}'), ('sun', 'su{{n}}'), ('bed', 'be{{d}}'), ('fox', 'fo{{x}}'), ('bus', 'bu{{s}}'), ('bat', 'ba{{t}}'), ('pen', 'pe{{n}}'), ('bug', 'bu{{g}}')]
BLENDW = ['c-a-t', 'd-o-g', 'p-i-g', 's-u-n', 'b-e-d', 'm-a-p', 'h-e-n', 'c-u-p', 'r-e-d', 'b-i-n', 'h-o-t', 'm-u-d', 'j-a-m', 'l-e-g']
CVCR = [('cat', 'hat', 'cup'), ('pig', 'wig', 'pan'), ('sun', 'run', 'sit'), ('hen', 'pen', 'hot'), ('dog', 'log', 'dig'), ('bug', 'rug', 'bag'), ('map', 'cap', 'mop'), ('pot', 'dot', 'pet')]
def ek_cvc(r, v):
    v %= 4
    if v == 0: return [FP('Write the first sound.', [list(x) for x in pick(r, CVCF, 4)], 2)]
    if v == 1: return [FP('Write the last sound.', [list(x) for x in pick(r, CVCL, 4)], 2)]
    if v == 2: return [F('Blend the sounds. Write the word.', [f'{w} → {B(w.replace("-", ""))}' for w in pick(r, BLENDW, 4)], 2)]
    it = []
    for a, b, c in pick(r, CVCR, 3):
        o, i = opt2(r, b, c); it.append([f'{a} rhymes with', o, i])
    return [CH('Circle the rhyming word.', it)]

SIGHT = [('I {{can}} run.', 'can'), ('{{The}} sun is hot.', 'The'), ('I {{see}} a cat.', 'see'), ('This {{is}} my bag.', 'is'), ('We {{go}} to school.', 'go'),
         ('I {{like}} mangoes.', 'like'), ('This is {{my}} pen.', 'my'), ('Ali {{and}} Sara play.', 'and'), ('{{We}} are happy.', 'We'), ('It is {{a}} big dog.', 'a'),
         ('Look {{at}} the bird.', 'at'), ('I am {{in}} the park.', 'in')]
SIGHTS = [('the', 'teh'), ('see', 'sea'), ('said', 'sed'), ('was', 'wos'), ('you', 'yu'), ('like', 'lik'), ('come', 'cum'), ('they', 'thay'), ('have', 'hav'), ('here', 'hear')]
def ek_sight(r, v):
    v %= 3
    if v == 0:
        s = pick(r, SIGHT, 3); return [BK(shuf(r, [x[1] for x in s])), F('Write a word from the box.', [x[0] for x in s], 1)]
    if v == 1:
        it = []
        for a, b in pick(r, SIGHTS, 4):
            o, i = opt2(r, a, b); it.append(['', o, i])
        return [CH('Circle the right spelling.', it)]
    s = pick(r, SIGHT, 2); return [F('Read and copy the sentence.', [x[0].replace('{{', '').replace('}}', '') + ' → ________________' for x in s], 1)]

POSQ = [('Fish swim ... the water.', 'in', 'on'), ('Birds fly ... the trees.', 'over', 'under'), ('We put socks ... our feet.', 'on', 'under'), ('The cat hides ... the bed.', 'under', 'over'),
        ('The book is ... the table.', 'on', 'in'), ('The pencils are ... the box.', 'in', 'over'), ('The sun is ... the clouds.', 'above', 'below'), ('My shoes are ... the chair.', 'under', 'above')]
CMPQ = [('An elephant is ... than a mouse.', 'bigger', 'smaller'), ('A snail is ... than a car.', 'slower', 'faster'), ('A giraffe is ... than a cat.', 'taller', 'shorter'),
        ('An ant is ... than a dog.', 'smaller', 'bigger'), ('A rocket is ... than a bicycle.', 'faster', 'slower'), ('A baby is ... than Dada.', 'younger', 'older')]
POSO = [('in', 'out'), ('up', 'down'), ('on', 'off'), ('over', 'under'), ('above', 'below'), ('front', 'back')]
def ek_pos(r, v):
    v %= 3
    if v == 0: return [CH('Where is it? Circle.', chs(r, POSQ, 4))]
    if v == 1: return [CH('Compare. Circle.', chs(r, CMPQ, 3))]
    return [F('Write the opposite.', [f'{a} → {B(b)}' for a, b in pick(r, POSO, 4)], 2)]

DIG = [('ship', '{{sh}}ip'), ('spiral-shell', '{{sh}}ell'), ('shorts', '{{sh}}orts'), ('shark', '{{sh}}ark'), ('chair', '{{ch}}air'), ('cheese-wedge', '{{ch}}eese'),
       ('chicken', '{{ch}}icken'), ('cherries', '{{ch}}erries'), ('fish', 'fi{{sh}}'), ('tooth', 'too{{th}}'), ('thumbs-up', '{{th}}umb'), ('toothbrush', 'toothbru{{sh}}')]
DIGQ = [('ship', 'sh', 'ch'), ('chin', 'ch', 'th'), ('three', 'th', 'sh'), ('shop', 'sh', 'th'), ('chips', 'ch', 'sh'), ('thin', 'th', 'ch'), ('shoe', 'sh', 'ch'), ('cheese', 'ch', 'th')]
DIGE = [('fish', 'sh', 'ch'), ('lunch', 'ch', 'th'), ('bath', 'th', 'sh'), ('dish', 'sh', 'th'), ('much', 'ch', 'sh'), ('moth', 'th', 'ch')]
def ek_dig(r, v):
    v %= 3
    if v == 0: return [FP('Write sh, ch or th.', [list(x) for x in pick(r, DIG, 4)], 2)]
    if v == 1: return [CH('Which sound does it start with? Circle.', chs(r, DIGQ, 4))]
    return [CH('Which sound does it end with? Circle.', chs(r, DIGE, 3))]

RHYK = [('cat', 'hat', 'dog'), ('sun', 'bun', 'sit'), ('bee', 'tree', 'bed'), ('cake', 'lake', 'cup'), ('star', 'car', 'stop'), ('ball', 'wall', 'bell'), ('moon', 'spoon', 'man'),
        ('frog', 'log', 'fan'), ('goat', 'boat', 'gate'), ('king', 'ring', 'kite')]
RHYYN = [('cat, mat', 0), ('sun, fun', 0), ('pig, dog', 1), ('hen, ten', 0), ('box, fox', 0), ('bed, cup', 1), ('car, star', 0), ('fish, ball', 1), ('cake, lake', 0), ('bus, pen', 1)]
RHYF = ['Twinkle, twinkle, little star. I can see you from my {{car}}.', 'The fat cat sat on a {{mat}}.', 'A big red hen sat in a {{pen}}.', 'The little bee sat in a {{tree}}.',
        'Look at the frog sit on a {{log}}.', 'I like my goat and my little {{boat}}.']
def ek_rhyme(r, v):
    v %= 3
    if v == 0:
        it = []
        for a, b, c in pick(r, RHYK, 3):
            o, i = opt2(r, b, c); it.append([f'{a} rhymes with', o, i])
        return [CH('Circle the rhyming word.', it)]
    if v == 1: return [CH('Do they rhyme? Circle.', tf(r, RHYYN, 4), ['yes', 'no'])]
    return [BK(['car', 'mat', 'pen', 'tree', 'log', 'boat']), F('Finish the rhyme with a word from the box.', pick(r, RHYF, 2), 1)]

KSTO = [
    ('My Cat', 'I have a cat. My cat is black. It likes milk. It naps on my bed.', [('The cat is black.', 0), ('The cat likes milk.', 0), ('The cat naps on a tree.', 1)], ('What does the cat like?', 'milk', 'jam')),
    ('At the Park', 'Sara and Ali go to the park. Sara gets on the swing. Ali kicks a red ball. They have fun.', [('Sara gets on the swing.', 0), ('The ball is red.', 0), ('Ali is sad.', 1)], ('Where do they go?', 'the park', 'the shop')),
    ('The Big Bus', 'The bus is big and yellow. It stops at the school. Ten children get on. The bus goes fast.', [('The bus is yellow.', 0), ('The bus stops at the shop.', 1), ('Ten children get on.', 0)], ('What colour is the bus?', 'yellow', 'red')),
    ('Rain', 'It is wet. The rain falls on the roof. I put on my coat. I jump in a big puddle.', [('It is a hot day.', 1), ('I put on my coat.', 0), ('I jump in a puddle.', 0)], ('What falls on the roof?', 'rain', 'snow')),
    ('Hen and Eggs', 'The red hen has six eggs. She sits on them. One day the eggs crack. Out come six chicks!', [('The hen is red.', 0), ('The hen has ten eggs.', 1), ('Out come the chicks.', 0)], ('How many eggs?', 'six', 'two')),
    ('My Kite', 'Dada got me a kite. It is green and pink. We go up on the roof. My kite flies up high.', [('Dada got me a kite.', 0), ('The kite is blue.', 1), ('The kite flies high.', 0)], ('Who got the kite?', 'Dada', 'Nani')),
]
def ek_read(r, v, k=None):
    t, txt, yn, (q, a, b) = KSTO[(v if k is None else k) % len(KSTO)]
    o, i = opt2(r, a, b)
    return [PA(f'<b>{t}</b><br>{txt}'), CH('Yes or no? Circle.', [list(x) for x in yn[:2]], ['yes', 'no']), CH('Circle the answer.', [[q, o, i], [yn[2][0], ['yes', 'no'], yn[2][1]]])]
ek_read.reads = len(KSTO)

WRW = [('cat', '{{cat}}'), ('dog', '{{dog}}'), ('sun', '{{sun}}'), ('bus', '{{bus}}'), ('pig', '{{pig}}'), ('bed', '{{bed}}'), ('fox', '{{fox}}'), ('egg', '{{egg}}'), ('pen', '{{pen}}'), ('ant', '{{ant}}')]
JUMB = [('t-a-c', 'cat'), ('g-o-d', 'dog'), ('n-u-s', 'sun'), ('g-i-p', 'pig'), ('n-e-h', 'hen'), ('p-u-c', 'cup'), ('d-e-b', 'bed'), ('t-o-h', 'hot')]
PLS = ['cat', 'dog', 'pen', 'bag', 'cup', 'hat', 'bed', 'pig', 'book', 'kite']
def ek_write(r, v):
    v %= 3
    if v == 0: return [FP('Look at the picture. Write the word.', [list(x) for x in pick(r, WRW, 4)], 2)]
    if v == 1: return [F('Put the letters in order.', [f'{a} → {B(b)}' for a, b in pick(r, JUMB, 4)], 2)]
    return [F('One and more than one. Add s.', [f'one {w}, two {B(w + "s")}' for w in pick(r, PLS, 4)], 2)]

LET = 'abdefghmnqrt'
def ek_caps(r, v):
    v %= 4
    if v == 0: return [F('Write the capital letter.', [f'{c} → {B(c.upper())}' for c in r.sample(LET, 6)], 3)]
    if v == 1: return [F('Write the small letter.', [f'{c.upper()} → {B(c)}' for c in r.sample(LET, 6)], 3)]
    if v == 2:
        pool = [('Ali', 'ali'), ('Lahore', 'lahore'), ('Monday', 'monday'), ('Sara', 'sara'), ('Karachi', 'karachi'), ('Pakistan', 'pakistan'), ('I am six.', 'i am six.')]
        it = []
        for a, b in pick(r, pool, 3):
            o, i = opt2(r, a, b); it.append(['', o, i])
        return [CH('Circle the one written correctly.', it)]
    pool = [('the cat sat.', 'The cat sat.'), ('my bag is red.', 'My bag is red.'), ('we can run.', 'We can run.'), ('it is hot.', 'It is hot.')]
    return [F('Write it with a capital letter at the start.', [f'{a} → {B(b)}' for a, b in pick(r, pool, 2)], 1)]

KNV = [('cat', 0), ('run', 1), ('book', 0), ('jump', 1), ('ball', 0), ('eat', 1), ('tree', 0), ('swim', 1), ('mango', 0), ('sing', 1), ('bus', 0), ('clap', 1)]
KVS = [('Fish {{swim}}.', 'swim'), ('Birds {{fly}}.', 'fly'), ('Dogs {{bark}}.', 'bark'), ('I {{eat}} rice.', 'eat'), ('We {{sing}} a song.', 'sing'), ('Frogs {{hop}}.', 'hop'), ('I {{read}} a book.', 'read')]
KNS = [('The cat sleeps.', 'cat', 'sleeps'), ('Birds sing.', 'Birds', 'sing'), ('The dog runs.', 'dog', 'runs'), ('The sun shines.', 'sun', 'shines'), ('The baby claps.', 'baby', 'claps'), ('The frog jumps.', 'frog', 'jumps')]
def ek_nv(r, v):
    v %= 3
    if v == 0: return [CH('Naming word or doing word? Circle.', tf(r, KNV, 4), ['naming', 'doing'])]
    if v == 1:
        s = pick(r, KVS, 3); return [BK(shuf(r, [x[1] for x in s])), F('Write the doing word.', [x[0] for x in s], 1)]
    it = []
    for s, n, vb in pick(r, KNS, 3):
        o, i = opt2(r, n, vb); it.append([s, o, i])
    return [CH('Circle the naming word.', it)]

LE = [('honeybee', 'b{{ee}}'), ('deciduous-tree', 'tr{{ee}}'), ('seedling', 's{{ee}}d'), ('sleeping-face', 'sl{{ee}}p'), ('leaf-fluttering-in-wind', 'l{{ea}}f'), ('hot-beverage', 't{{ea}}'),
      ('spouting-whale', 's{{ea}}'), ('ewe', 'sh{{ee}}p')]
LESH = [('bed', 0), ('bee', 1), ('pen', 0), ('tree', 1), ('hen', 0), ('see', 1), ('leg', 0), ('leaf', 1), ('net', 0), ('sea', 1)]
LEJ = ['w{{e}}', 'h{{e}}', 'm{{e}}', 'sh{{e}}', 'b{{e}}']
def ek_longe(r, v):
    v %= 3
    if v == 0: return [FP('Write ee or ea.', [list(x) for x in pick(r, LE, 4)], 2)]
    if v == 1: return [CH('Short e or long e? Circle.', tf(r, LESH, 4), ['short e', 'long e'])]
    return [NO('Little words like we, he and me end with e. The e says /ee/.'), F('Write e to finish the word.', pick(r, LEJ, 3), 3)]

BLFL = [('blue-circle', '{{bl}}ue'), ('black-circle', '{{bl}}ack'), ('blossom', '{{bl}}ossom'), ('cloud', '{{cl}}oud'), ('clapping-hands', '{{cl}}ap'), ('clown-face', '{{cl}}own'),
        ('mantelpiece-clock', '{{cl}}ock'), ('fly', '{{fl}}y'), ('triangular-flag', '{{fl}}ag'), ('flamingo', '{{fl}}amingo')]
BLQ = [('flag', 'fl', 'bl'), ('clap', 'cl', 'fl'), ('blue', 'bl', 'cl'), ('flower', 'fl', 'bl'), ('clock', 'cl', 'bl'), ('block', 'bl', 'fl'), ('class', 'cl', 'fl'), ('flat', 'fl', 'cl')]
BLS = ['The sky is {{blue}}.', 'We {{clap}} our hands.', 'A {{fly}} is on the jam.', 'The {{clock}} says 3 o\'clock.', 'I wave the {{flag}}.', 'The {{cloud}} is white.']
def ek_blend(r, v):
    v %= 3
    if v == 0: return [FP('Write bl, cl or fl.', [list(x) for x in pick(r, BLFL, 4)], 2)]
    if v == 1: return [CH('Which blend does it start with? Circle.', chs(r, BLQ, 4))]
    s = pick(r, BLS, 3)
    return [BK(shuf(r, [re.search(r'\{\{(.*?)\}\}', x).group(1) for x in s])), F('Write a word from the box.', s, 1)]

ICAN = ['I can {{run}}.', 'I can {{jump}}.', 'I can {{read}}.', 'I can {{swim}}.', 'I can {{clap}}.', 'I can {{draw}}.', 'I can {{sing}}.', 'I can {{hop}}.']
ICJ = [('can / I / run', 'I can run.'), ('I / jump / can', 'I can jump.'), ('can / I / sing', 'I can sing.'), ('see / I / can / a cat', 'I can see a cat.'), ('can / I / hop', 'I can hop.')]
ICOK = [('I can run.', 'i can run'), ('I can see a bus.', 'I can see a bus'), ('I can jump.', 'i can jump.'), ('I can swim.', 'I can swim'), ('I can draw a sun.', 'i can draw a sun')]
def ek_ican(r, v):
    v %= 3
    if v == 0:
        s = pick(r, ICAN, 3); return [BK(shuf(r, [re.search(r'\{\{(.*?)\}\}', x).group(1) for x in s])), F('Finish the sentence.', s, 1)]
    if v == 1: return [F('Put the words in order.', [f'{a} → {B(b)}' for a, b in pick(r, ICJ, 2)], 1)]
    it = []
    for a, b in pick(r, ICOK, 3):
        o, i = opt2(r, a, b); it.append(['', o, i])
    return [CH('Circle the sentence with a capital letter and a full stop.', it)]

KOPP = [('big', 'small'), ('hot', 'cold'), ('happy', 'sad'), ('tall', 'short'), ('fast', 'slow'), ('up', 'down'), ('wet', 'dry'), ('open', 'shut'), ('day', 'night'), ('in', 'out'), ('old', 'new'), ('full', 'empty')]
def ek_opp(r, v):
    v %= 3
    if v == 0: return [F('Write the opposite.', [f'{a} → {B(b)}' for a, b in pick(r, KOPP, 4)], 2)]
    if v == 1:
        it = []
        for a, b in pick(r, KOPP, 3):
            wrong = r.choice([x[0] for x in KOPP if x[0] not in (a, b)]); o, i = opt2(r, b, wrong); it.append([f'The opposite of {a} is', o, i])
        return [CH('Circle the opposite.', it)]
    k = r.choice([('big', 'small'), ('hot', 'cold'), ('fast', 'slow')]); return [CP('Look at the picture. Circle the word.', pick(r, ADJP[k], 4), list(k))]

KSTO2 = [
    ('The Lost Ball', 'Bilal has a red ball. He kicks it and it rolls away. He looks under the bed. He looks in the box. At last he finds it in the garden.', [('The ball is red.', 0), ('The ball is in the box.', 1), ('Bilal finds the ball.', 0)], ('Where is the ball?', 'in the garden', 'under the bed')),
    ('Hop, Frog!', 'A green frog sits on a log. A fly buzzes past. The frog hops up and gets the fly. Then he jumps in the pond.', [('The frog is green.', 0), ('The frog sits on a rock.', 1), ('The frog gets the fly.', 0)], ('Where does the frog jump?', 'in the pond', 'in a bag')),
    ('Cake for Nani', 'It is Nani\'s birthday. Ammi and I make a cake. We add eggs and milk. Nani says, "Yum! Thank you!"', [('It is Nani\'s birthday.', 0), ('We make a pizza.', 1), ('Nani likes the cake.', 0)], ('Who has a birthday?', 'Nani', 'Abbu')),
    ('The Snowman', 'It is cold in Murree. Zara and Hamza make a snowman. He has a carrot nose. They give him a red scarf.', [('It is cold.', 0), ('The snowman has a carrot nose.', 0), ('The scarf is blue.', 1)], ('What is the nose?', 'a carrot', 'a stick')),
    ('The Little Seed', 'Noor puts a seed in a pot. She gives it water and sun. One day a little green shoot comes up. Noor is so happy.', [('Noor puts the seed in a pot.', 0), ('The seed gets no water.', 1), ('A green shoot comes up.', 0)], ('How does Noor feel?', 'happy', 'sad')),
    ('Duck Goes Swimming', 'Duck wants to swim. She waddles to the pond. Splash! She swims with her three ducklings. Then they all have a nap.', [('Duck wants to swim.', 0), ('Duck goes to the sea.', 1), ('They have a nap.', 0)], ('How many ducklings?', 'three', 'five')),
]
def ek_read2(r, v, k=None):
    t, txt, yn, (q, a, b) = KSTO2[(v if k is None else k) % len(KSTO2)]
    o, i = opt2(r, a, b)
    return [PA(f'<b>{t}</b><br>{txt}'), CH('Yes or no? Circle.', [list(x) for x in yn[:2]], ['yes', 'no']), CH('Circle the answer.', [[q, o, i], [yn[2][0], ['yes', 'no'], yn[2][1]]])]
ek_read2.reads = len(KSTO2)

GK['english'] = {1: ('Short vowel sounds', ek_vowel), 2: ('CVC words', ek_cvc), 3: ('Sight words', ek_sight), 4: ('Position and comparing', ek_pos), 5: ('Sounds sh, ch, th', ek_dig),
                 6: ('Rhymes and rhyming words', ek_rhyme), 7: ('Read and answer', ek_read), 8: ('Writing words', ek_write), 9: ('Capital and small letters', ek_caps),
                 10: ('Naming and doing words', ek_nv), 12: ('Long vowel sounds with e', ek_longe), 13: ('Blends bl, cl, fl', ek_blend), 14: ('Sentences with I can', ek_ican),
                 15: ('Opposites', ek_opp), 16: ('Reading short stories', ek_read2)}
GK['erev'] = {11: [1, 2, 3, 4, 5, 6, 8, 9, 10], 17: [12, 13, 14, 15]}
GK['bonus'] = {(4, 0), (4, 2), (4, 4), (6, 4), (9, 3), (10, 4), (12, 3), (14, 1), (16, 0), (16, 4), (17, 1)}
GK['budget'] = 680  # KG pages use bigger clocks and notes than est() allows for

# =====================================================================================
# NURSERY MATHS (ages 4 to 5: numbers to 10, then to 20; a grown-up reads every question aloud)
# =====================================================================================
def TR(h, rows, n=6): return ('TR', h, rows, n)
def LN(h, items): return ('LN', h, items)

def n_bigger(r, lo, hi, n=3, word='bigger'):
    it = []
    for _ in range(n):
        a, b = r.sample(range(lo, hi + 1), 2)
        right, wrong = (max(a, b), min(a, b)) if word == 'bigger' else (min(a, b), max(a, b))
        o, i = opt2(r, str(right), str(wrong)); it.append([f'{o[0]} or {o[1]}', o, i])
    return [CH(f'Circle the {word} number.', it)]

def n_rows2(r, lo, hi, gaps=2, gaps2=None):
    """two different rows of six numbers with gaps"""
    a = seqrow(r, lo, hi, 6, gaps); b = seqrow(r, lo, hi, 6, gaps2 or gaps)
    while b == a: b = seqrow(r, lo, hi, 6, gaps2 or gaps)
    return [a, b]

BODYN = [('How many noses do you have?', 1), ('How many eyes do you have?', 2), ('How many ears do you have?', 2), ('How many legs does a cat have?', 4),
         ('How many legs does a hen have?', 2), ('How many fingers on one hand?', 5), ('How many wheels on a bicycle?', 2), ('How many wheels on a car?', 4), ('How many tails does a dog have?', 1)]
def nm_n5(r, v):
    v %= 5
    if v == 0: return [CT('Count and write the number.', [[r.randint(1, 5), s] for s in r.sample(['star', 'heart', 'circle', 'square'], 2)])]
    if v == 1: return [BX('Write the missing numbers.', ['|'.join(B(x) if x in g else str(x) for x in range(1, 6)) for g in r.sample([(2, 4), (3, 5), (2, 5), (3, 4), (4, 5), (2, 3)], 2)])]
    if v == 2: return n_bigger(r, 1, 5)
    if v == 3: return [F('Count and answer.', [f'{q} {B(a)}' for q, a in pick(r, BODYN, 2)], 1)]
    return [F('Write the number that comes next.', [f'{n}, {B(n+1)}' for n in r.sample(range(1, 5), 4)], 2)]

FING = [(5, 1), (5, 2), (5, 3), (5, 4), (5, 5)]
def nm_n10(r, v):
    v %= 5
    if v == 0: return [CT('Count and write the number.', [[r.randint(6, 10), s] for s in r.sample(['star', 'heart', 'circle', 'square', 'tri'], 2)])]
    if v == 1: return [BX('Write the missing numbers.', n_rows2(r, 1, 10))]
    if v == 2: return n_bigger(r, 1, 10)
    if v == 3: return [F('Show me with your fingers.', [f'{a} fingers and {b} more fingers make {B(a+b)}.' for a, b in pick(r, FING, 2)], 1)]
    return [F('Write the number that comes next.', [f'{n}, {B(n+1)}' for n in r.sample(range(5, 10), 4)], 2)]

SHOBJN = [('A coin is a ...', 'circle', 'square'), ('A slice of pizza is a ...', 'triangle', 'circle'), ('The sun is round like a ...', 'circle', 'triangle'),
          ('A dice face is a ...', 'square', 'circle'), ('A party hat is a ...', 'triangle', 'square'), ('A roti is a ...', 'circle', 'square'), ('A plate is a ...', 'circle', 'triangle'),
          ('A sandwich cut corner to corner makes two ...', 'triangles', 'circles')]
SHPIC = [('coin', 'A coin is a {{circle}}.'), ('full-moon', 'A full moon is a {{circle}}.'), ('star', 'This is a {{star}}.'), ('red-heart', 'This is a {{heart}}.'),
         ('triangular-flag', 'This flag is a {{triangle}}.'), ('game-die', 'A dice has {{square}} faces.'), ('red-square', 'This is a {{square}}.'), ('red-circle', 'This is a {{circle}}.')]
def nm_shapes(r, v):
    v %= 4
    if v == 0: return [CT('Count the shapes.', [[r.randint(2, 6), s] for s in r.sample(['tri', 'circle', 'square', 'star', 'heart'], 2)])]
    if v == 1: return [CH('What shape is it? Circle.', chs(r, SHOBJN, 3))]
    if v == 2: return [BK(['circle', 'square', 'triangle', 'star', 'heart']), FP('Name the shape.', [list(x) for x in pick(r, SHPIC, 4)], 2)]
    pool = ['I am round. I am a {{circle}}.', 'I have 3 sides. I am a {{triangle}}.', 'I have 4 sides, all the same. I am a {{square}}.', 'I have 5 points. I am a {{star}}.']
    return [F('Shape riddles.', pick(r, pool, 2), 1)]

def nm_order(r, v):
    v %= 5
    if v == 0: return [BX('Write the missing numbers.', n_rows2(r, 1, 10, 2, 3))]
    if v == 1: return [F('Before and after.', [f'{B(n-1)}, {n}, {B(n+1)}' for n in r.sample(range(2, 10), 4)], 2)]
    if v == 2: return n_bigger(r, 1, 10, 3, 'smaller')
    if v == 3:
        it = []
        for _ in range(2):
            s = r.randint(1, 7); xs = [s, s + 1, s + 2]; sh = shuf(r, xs)
            while sh == xs: sh = shuf(r, xs)
            it.append(f'{", ".join(map(str, sh))} → {B(", ".join(map(str, xs)))}')
        return [F('Put the numbers in order, smallest first.', it, 1)]
    it = []
    for n in r.sample(range(1, 9), 3):
        o, i = opt2(r, str(n + 1), str(n - 1 if n > 1 else n + 2)); it.append([f'What comes after {n}?', o, i])
    return [CH('Circle.', it)]

N_ODD = [('banana, mango, bus', 'bus', 'mango'), ('cat, dog, apple', 'apple', 'dog'), ('car, bus, cow', 'cow', 'bus'), ('red, blue, cake', 'cake', 'blue'),
       ('sock, shoe, fish', 'fish', 'shoe'), ('pen, pencil, duck', 'duck', 'pen'), ('hen, duck, chair', 'chair', 'hen'), ('milk, juice, kite', 'kite', 'milk')]
GOES = [('sock', 'shoe'), ('cup', 'saucer'), ('lock', 'key'), ('bat', 'ball'), ('pencil', 'paper'), ('toothbrush', 'toothpaste'), ('bucket', 'spade')]
ANFO = [('cow', 'a cow', 0), ('red-apple', 'an apple', 1), ('dog', 'a dog', 0), ('banana', 'a banana', 1), ('duck', 'a duck', 0), ('carrot', 'a carrot', 1),
        ('goat', 'a goat', 0), ('bread', 'bread', 1), ('horse', 'a horse', 0), ('grapes', 'grapes', 1)]
COLQ = [('A banana is ...', 'yellow', 'blue'), ('Grass is ...', 'green', 'red'), ('The sky is ...', 'blue', 'pink'), ('A tomato is ...', 'red', 'blue'),
        ('Milk is ...', 'white', 'green'), ('A crow is ...', 'black', 'yellow'), ('An orange is ...', 'orange', 'purple')]
def nm_sort(r, v):
    v %= 4
    if v == 0: return [CH('Which one does not belong? Circle.', chs(r, N_ODD, 3))]
    if v == 1:
        p = pick(r, GOES, 3); return [MA('Match the things that go together.', [a for a, b in p], [b for a, b in p])]
    if v == 2: return [CP('Animal or food? Circle.', pick(r, ANFO, 4), ['animal', 'food'])]
    return [CH('What colour is it? Circle.', chs(r, COLQ, 3))]

LONGN = [('a pencil', 'a bus'), ('a spoon', 'a bed'), ('an ant', 'a snake'), ('a key', 'a door'), ('a shoe', 'a table'), ('a crayon', 'a ruler')]
HEAVYN = [('a feather', 'a brick'), ('a balloon', 'a watermelon'), ('a leaf', 'a book'), ('a sock', 'a school bag'), ('a cup', 'a cow')]
HLPIC = [('elephant', 'an elephant', 0), ('feather', 'a feather', 1), ('watermelon', 'a watermelon', 0), ('balloon', 'a balloon', 1), ('cow', 'a cow', 0),
         ('leaf-fluttering-in-wind', 'a leaf', 1), ('brick', 'a brick', 0), ('butterfly', 'a butterfly', 1)]
def nm_measure(r, v):
    v %= 4
    if v == 0:
        it = []
        for s, l in pick(r, LONGN, 3):
            o, i = opt2(r, l, s); it.append(['Longer:', o, i])
        return [CH('Which is longer? Circle.', it)]
    if v == 1:
        it = []
        for l, h in pick(r, HEAVYN, 3):
            o, i = opt2(r, h, l); it.append(['Heavier:', o, i])
        return [CH('Which is heavier? Circle.', it)]
    if v == 2: return [CP('Heavy or light? Circle.', pick(r, HLPIC, 4), ['heavy', 'light'])]
    it = []
    for s, l in pick(r, LONGN, 3):
        o, i = opt2(r, s, l); it.append(['Shorter:', o, i])
    return [CH('Which is shorter? Circle.', it)]

THINGS = ['balloons', 'sweets', 'apples', 'cars', 'ducks', 'books']
def nm_more1(r, v):
    v %= 4
    if v == 0: return [F('One more.', [f'One more than {n} is {B(n+1)}.' for n in r.sample(range(1, 10), 2)], 1)]
    if v == 1: return [F('One less.', [f'One less than {n} is {B(n-1)}.' for n in r.sample(range(2, 11), 2)], 1)]
    if v == 2:
        it = []
        for n in r.sample(range(2, 10), 3):
            k = r.randint(0, 1)
            if k: o, i = opt2(r, str(n + 1), str(n - 1)); it.append([f'One more than {n}:', o, i])
            else: o, i = opt2(r, str(n - 1), str(n + 1)); it.append([f'One less than {n}:', o, i])
        return [CH('Circle.', it)]
    n1, n2 = r.sample(NAMES, 2); a, b = r.randint(2, 8), r.randint(3, 9); t1, t2 = r.sample(THINGS, 2)
    return [WP('Little stories.', [f'{n1} has {a} {t1}. {n1} gets 1 more. Now {n1} has {B(a+1)}.', f'{n2} has {b} {t2}. {n2} gives 1 away. Now {n2} has {B(b-1)}.'])]

PATN = [['red', 'blue'], ['cat', 'dog'], ['up', 'down'], ['sun', 'moon'], ['big', 'small'], ['clap', 'jump']]
def nm_pat(r, v):
    v %= 4
    if v == 0:
        rows = []
        for p in pick(r, PAT_BX, 2):
            seq = [p[i % 2] for i in range(6)]; seq[4] = B(seq[4]); seq[5] = B(seq[5]); rows.append('|'.join(seq))
        return [BX('Finish the pattern.', rows)]
    if v == 1:
        it = []
        for p in pick(r, PATN, 3):
            o, i = opt2(r, p[0], p[1]); it.append([', '.join(p * 2) + ', ...', o, i])
        return [CH('What comes next? Circle.', it)]
    if v == 2:
        it = []
        for p in pick(r, [['circle', 'square'], ['star', 'heart'], ['triangle', 'circle'], ['heart', 'square']], 3):
            o, i = opt2(r, p[0], p[1]); it.append([', '.join(p * 2) + ', ...', o, i])
        return [CH('Shape patterns. What comes next?', it)]
    return [BX('Number patterns. Fill in.', ['|'.join(B(x) if i in (3, 5) else x for i, x in enumerate(['1', '2', '1', '2', '1', '2'])),
                                             '|'.join(B(x) if i in (4, 5) else x for i, x in enumerate(['5', '6', '5', '6', '5', '6']))])]

FIRSTQ = [('put on socks', 'put on shoes'), ('wake up', 'go to bed'), ('wash hands', 'eat lunch'), ('an egg', 'a chick'), ('a seed', 'a flower'), ('open the door', 'walk in'),
          ('fill the cup', 'drink'), ('peel the banana', 'eat it')]
def nm_ord(r, v):
    v %= 4
    if v == 0:
        it = []
        for a, b in pick(r, FIRSTQ, 3):
            o, i = opt2(r, a, b); it.append(['First:', o, i])
        return [CH('What comes first? Circle.', it)]
    if v == 1:
        it = []
        for a, b in pick(r, FIRSTQ, 3):
            o, i = opt2(r, b, a); it.append(['Last:', o, i])
        return [CH('What comes last? Circle.', it)]
    rc = shuf(r, NAMES[:8])[:3]
    if v == 2:
        return [NO(f'Race: {rc[0]} came first. {rc[1]} came next. {rc[2]} came last.'), F('Who came...', [f'first? {B(rc[0])}', f'last? {B(rc[2])}'], 2)]
    return [NO(f'In the line: {rc[0]} is first, {rc[1]} is next, {rc[2]} is last.'), F('Who is...', [f'next? {B(rc[1])}', f'first? {B(rc[0])}'], 2)]

def nm_back(r, v):
    v %= 4
    if v == 0: return [BX('Count back. Fill in.', ['|'.join(B(x) if i in (2, 4) else x for i, x in enumerate([str(s - j) for j in range(6)])) for s in r.sample(range(5, 11), 2)])]
    if v == 1: return [F('Count back to zero.', [f'3, 2, 1, {B(0)}', f'5, 4, {B(3)}, 2', f'{B(10)}, 9, 8, 7', f'4, 3, {B(2)}, 1'], 2)]
    if v == 2:
        pool = [['How many legs does a fish have?', ['0', '2'], 0], ['Which number means none?', ['1', '0'], 1], ['3 birds fly away from 3. How many are left?', ['0', '3'], 0],
                ['How many wheels does a boat have?', ['0', '4'], 0], ['An empty box has how many toys?', ['0', '5'], 0]]
        return [CH('Zero. Circle.', pick(r, pool, 3))]
    a, b = r.randint(2, 5), r.randint(3, 6)
    return [WP('Little stories.', [f'There are {a} birds on a tree. {a} fly away. Now there are {B(0)} birds.', f'There are {b} sweets. You eat 1. Now there are {B(b-1)} sweets.'])]

def nm_n15(r, v):
    v %= 5
    if v == 0: return [CT('Count and write the number.', [[r.randint(10, 15), s] for s in r.sample(['star', 'heart', 'circle', 'square'], 2)])]
    if v == 1: return [BX('Write the missing numbers.', n_rows2(r, 8, 15))]
    if v == 2: return [F('Ten and some more.', [f'10 and {n-10} more make {B(n)}.' for n in r.sample(range(11, 16), 2)], 1)]
    if v == 3: return n_bigger(r, 8, 15)
    return [F('Write the number that comes next.', [f'{n}, {B(n+1)}' for n in r.sample(range(9, 15), 4)], 2)]

BIGP = [('elephant', 'an elephant', 0), ('ant', 'an ant', 1), ('bus', 'a bus', 0), ('mouse', 'a mouse', 1), ('spouting-whale', 'a whale', 0), ('lady-beetle', 'a ladybird', 1),
        ('house', 'a house', 0), ('honeybee', 'a bee', 1)]
TALLN = [('a cat', 'a giraffe'), ('a flower', 'a tree'), ('a baby', 'Abbu'), ('a chair', 'a house'), ('a cup', 'a fridge'), ('a duck', 'a camel')]
def nm_size(r, v):
    v %= 4
    if v == 0: return [CP('Big or small? Circle.', pick(r, BIGP, 4), ['big', 'small'])]
    if v == 1:
        it = []
        for s, t in pick(r, TALLN, 3):
            o, i = opt2(r, t, s); it.append(['Taller:', o, i])
        return [CH('Which is taller? Circle.', it)]
    if v == 2:
        it = []
        for s, t in pick(r, TALLN, 3):
            o, i = opt2(r, s, t); it.append(['Shorter:', o, i])
        return [CH('Which is shorter? Circle.', it)]
    pool = ['An elephant is {{big}}.', 'An ant is {{small}}.', 'A giraffe is {{tall}}.', 'A mouse is {{small}}.', 'A tree is {{tall}}.', 'A baby is {{short}}.']
    return [BK(['big', 'small', 'tall', 'short']), F('Write a word from the box.', pick(r, pool, 2), 1)]

SIDES = ['A triangle has {{3}} sides.', 'A square has {{4}} sides.', 'A circle has {{0}} corners.', 'A triangle has {{3}} corners.', 'A square has {{4}} corners.']
def nm_shapes2(r, v):
    v %= 4
    if v == 0: return [CH('What shape is it? Circle.', chs(r, SHOBJN, 3))]
    if v == 1: return [F('Sides and corners.', pick(r, SIDES, 2), 1)]
    if v == 2: return [CT('Count the shapes.', [[r.randint(3, 8), s] for s in r.sample(['tri', 'circle', 'square'], 2)])]
    return [BK(['circle', 'square', 'triangle', 'star', 'heart']), FP('Name the shape.', [list(x) for x in pick(r, SHPIC, 4)], 2)]

def nm_add(r, v):
    v %= 4
    if v == 0:
        it = []
        for _ in range(4):
            a = r.randint(1, 4); b = r.randint(1, 5 - a); it.append(f'{a} + {b} = {B(a+b)}')
        return [F('Add.', it, 2)]
    if v == 1:
        pool = ['cats', 'ducks', 'balls', 'stars', 'cars']
        it = []
        for t in pick(r, pool, 2):
            a = r.randint(1, 3); b = r.randint(1, 3); one = t[:-1]
            it.append(f'{a} {one if a == 1 else t} and {b} {one if b == 1 else t} make {B(a+b)} {t}.')
        return [F('Put them together.', it, 1)]
    if v == 2:
        it = []
        for _ in range(3):
            a = r.randint(1, 4); b = r.randint(1, 5 - a); o, i = opt2(r, str(a + b), str(a + b + 1)); it.append([f'{a} + {b} =', o, i])
        return [CH('Circle the answer.', it)]
    n = r.choice(NAMES); a, b = r.randint(1, 3), r.randint(1, 2); c, d = r.randint(1, 3), r.randint(1, 2)
    bl = 'balloon' if a == 1 else 'balloons'; dk = '1 duck swims' if c == 1 else f'{c} ducks swim'; mc = '1 more comes' if d == 1 else f'{d} more come'
    return [WP('Little stories.', [f'{n} has {a} {bl}. Ammi gives {b} more. Now {n} has {B(a+b)} balloons.', f'{dk} in the pond. {mc}. Now there are {B(c+d)} ducks.'])]

def nm_n20(r, v):
    v %= 5
    if v == 0: return [CT('Count and write the number.', [[r.randint(14, 20), s] for s in r.sample(['star', 'heart', 'circle', 'square'], 2)])]
    if v == 1: return [BX('Write the missing numbers.', n_rows2(r, 11, 20))]
    if v == 2: return [F('Write the number that comes next.', [f'{n}, {B(n+1)}' for n in r.sample(range(12, 20), 4)], 2)]
    if v == 3: return n_bigger(r, 10, 20)
    return [F('Before and after.', [f'{B(n-1)}, {n}, {B(n+1)}' for n in r.sample(range(12, 20), 4)], 2)]

GN = {
    'name': 'Nursery', 'sid': 'nursery-maths',
    'maths': {1: ('Numbers 1 to 5', nm_n5), 2: ('Numbers 6 to 10', nm_n10), 3: ('Shapes', nm_shapes), 4: ('Numbers in order', nm_order), 5: ('Sorting and matching', nm_sort),
              6: ('Long, short, heavy, light', nm_measure), 7: ('One more, one less', nm_more1), 8: ('Simple patterns', nm_pat), 9: ('First, next, last', nm_ord),
              10: ('Counting back and zero', nm_back), 12: ('Numbers to 15', nm_n15), 13: ('Big and small, tall and short', nm_size),
              14: ('Circles, squares and triangles around us', nm_shapes2), 15: ('Adding with pictures', nm_add), 16: ('Counting to 20 with objects', nm_n20)},
    'mrev': {11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 17: [12, 13, 14, 15, 16]},
}

# =====================================================================================
# NURSERY ENGLISH (pencil control, letter sounds, talking and listening; a grown-up reads aloud)
# =====================================================================================
PENTF = [('We sit up straight to write.', 0), ('We hold the pencil with our fingers, not our fist.', 0), ('We press very, very hard.', 1),
         ('We start at the dot and go slowly.', 0), ('We write lying on the floor.', 1), ('We keep the paper still with our other hand.', 0)]
def en_pencil(r, v):
    v %= 4
    if v == 0: return [LN('Trace the lines from left to right.', pick(r, ['straight', 'slant', 'steps'], 2))]
    if v == 1: return [LN('Trace the waves and zigzags.', pick(r, ['wave', 'zigzag', 'bumps'], 2))]
    if v == 2: return [LN('Trace slowly. Do not lift your pencil.', pick(r, ['wave', 'bumps', 'zigzag', 'straight'], 2))]
    return [CH('Yes or no? Circle.', tf(r, PENTF, 3), ['yes', 'no'])]

SAM = [('red-apple', '{{a}}pple'), ('ant', '{{a}}nt'), ('banana', '{{b}}anana'), ('bus', '{{b}}us'), ('bear', '{{b}}ear'), ('cat', '{{c}}at'), ('cow', '{{c}}ow'),
       ('dog', '{{d}}og'), ('duck', '{{d}}uck'), ('egg', '{{e}}gg'), ('elephant', '{{e}}lephant'), ('fish', '{{f}}ish'), ('frog', '{{f}}rog'), ('goat', '{{g}}oat'),
       ('grapes', '{{g}}rapes'), ('hut', '{{h}}ut'), ('horse', '{{h}}orse'), ('jeans', '{{j}}eans'), ('kite', '{{k}}ite'), ('lion', '{{l}}ion'), ('lemon', '{{l}}emon'),
       ('mango', '{{m}}ango'), ('monkey', '{{m}}onkey')]
SNZ = [('nest-with-eggs', '{{n}}est'), ('nose', '{{n}}ose'), ('octopus', '{{o}}ctopus'), ('ox', '{{o}}x'), ('pig', '{{p}}ig'), ('parrot', '{{p}}arrot'), ('rabbit', '{{r}}abbit'),
       ('rocket', '{{r}}ocket'), ('sun', '{{s}}un'), ('snake', '{{s}}nake'), ('tiger', '{{t}}iger'), ('tomato', '{{t}}omato'), ('umbrella', '{{u}}mbrella'),
       ('violin', '{{v}}iolin'), ('watermelon', '{{w}}atermelon'), ('window', '{{w}}indow'), ('yellow-circle', '{{y}}ellow'), ('x-ray', '{{x}}-ray')]
def first_letter_pairs(pool):
    return [(img, w.replace('{{', '').replace('}}', ''), w[2]) for img, w in pool]
def startq(r, pool, n=3):
    fl = first_letter_pairs(pool); it = []
    for img, word, l in pick(r, fl, n):
        other = r.choice([x[2] for x in fl if x[2] != l]); o, i = opt2(r, l, other); it.append([f'{word} starts with', o, i])
    return [CH('Circle the first sound.', it)]
def en_am(r, v):
    v %= 4
    if v == 0: return [FP('Say the word. Write the first sound.', [list(x) for x in pick(r, SAM, 4)], 2)]
    if v == 1: return startq(r, SAM)
    if v == 2:
        ls = r.sample('abcdefghklm', 2); return [TR('Trace the letters.', ls, 6)]
    k = r.choice([('b', 'd'), ('c', 'g'), ('m', 'l'), ('a', 'e')])
    pool = [(img, w.replace('{{', '').replace('}}', ''), 0 if w[2] == k[0] else 1) for img, w in SAM if w[2] in k]
    return [CP(f'Does it start with {k[0]} or {k[1]}? Circle.', pick(r, pool, 4), list(k))]

def en_nz(r, v):
    v %= 4
    if v == 0: return [FP('Say the word. Write the first sound.', [list(x) for x in pick(r, SNZ, 4)], 2)]
    if v == 1: return startq(r, SNZ)
    if v == 2:
        ls = r.sample('nprstuvwy', 2); return [TR('Trace the letters.', ls, 6)]
    k = r.choice([('s', 't'), ('p', 'r'), ('n', 'w'), ('o', 'u')])
    pool = [(img, w.replace('{{', '').replace('}}', ''), 0 if w[2] == k[0] else 1) for img, w in SNZ if w[2] in k]
    return [CP(f'Does it start with {k[0]} or {k[1]}? Circle.', pick(r, pool, 4), list(k))]

POSN = [('Fish swim ... the water.', 'in', 'on'), ('The cat hides ... the bed.', 'under', 'on'), ('The cup is ... the table.', 'on', 'under'),
        ('The pencils are ... the box.', 'in', 'on'), ('We wear a hat ... our head.', 'on', 'in'), ('The ball rolls ... the chair.', 'under', 'in')]
MAGIC = [('Ammi gives you a sweet. You say ...', 'thank you', 'go away'), ('You want some water. You say ...', 'please', 'no'),
         ('You bump into a friend. You say ...', 'sorry', 'yes'), ('You meet Nani in the morning. You say ...', 'good morning', 'good night'),
         ('Your friend gives you a crayon. You say ...', 'thank you', 'sorry'), ('You go to bed. You say ...', 'good night', 'hello')]
def en_talk(r, v):
    v %= 4
    if v == 0: return [CH('In, on or under? Circle.', chs(r, POSN, 3))]
    if v == 1: return [CH('Magic words. Circle.', chs(r, MAGIC, 3))]
    if v == 2: return [CP('Big or small? Circle.', pick(r, BIGP, 4), ['big', 'small'])]
    it = []
    for a, b in pick(r, [('an ant', 'an elephant'), ('a cat', 'a horse'), ('a mouse', 'a cow'), ('a bee', 'a bus'), ('a duck', 'a camel')], 3):
        o, i = opt2(r, b, a); it.append(['Bigger:', o, i])
    return [CH('Which is bigger? Circle.', it)]

SATP = [('sun', '{{s}}un'), ('snake', '{{s}}nake'), ('star', '{{s}}tar'), ('socks', '{{s}}ocks'), ('ant', '{{a}}nt'), ('red-apple', '{{a}}pple'), ('tiger', '{{t}}iger'),
        ('tomato', '{{t}}omato'), ('turtle', '{{t}}urtle'), ('pig', '{{p}}ig'), ('pencil', '{{p}}encil'), ('parrot', '{{p}}arrot'), ('penguin', '{{p}}enguin')]
def en_satp(r, v):
    v %= 4
    if v == 0: return [FP('Write s, a, t or p.', [list(x) for x in pick(r, SATP, 4)], 2)]
    if v == 1:
        k = r.choice([('s', 't'), ('a', 'p'), ('s', 'p'), ('t', 'p')])
        pool = [(img, w.replace('{{', '').replace('}}', ''), 0 if w[2] == k[0] else 1) for img, w in SATP if w[2] in k]
        return [CP(f'Does it start with {k[0]} or {k[1]}? Circle.', pick(r, pool, 4), list(k))]
    if v == 2: return [F('Say the sounds. Write the word.', [f'{w} → {B(w.replace("-", ""))}' for w in pick(r, ['s-a-t', 'p-a-t', 't-a-p', 'a-t'], 4)], 2)]
    return [TR('Trace the letters.', r.sample('satp', 2), 6)]

RHYQ = [('Twinkle, twinkle, little ...', 'star', 'moon'), ('Humpty Dumpty sat on a ...', 'wall', 'bed'), ('Jack and Jill went up the ...', 'hill', 'tree'),
        ('Baa, baa, black sheep, have you any ...', 'wool', 'milk'), ('Hickory, dickory, dock, the mouse ran up the ...', 'clock', 'tree'),
        ('Jack and Jill went to fetch a pail of ...', 'water', 'milk')]
RHYYNN = [('cat, hat', 0), ('sun, fun', 0), ('pig, dog', 1), ('hen, ten', 0), ('bed, cup', 1), ('star, car', 0), ('fish, ball', 1), ('wall, ball', 0), ('hill, bus', 1)]
RHYMA = [('cat', 'hat'), ('sun', 'bun'), ('star', 'car'), ('hill', 'mill'), ('wall', 'ball'), ('dock', 'clock'), ('bee', 'tree')]
def en_rhymes(r, v):
    v %= 4
    if v == 0: return [CH('Finish the rhyme. Circle.', chs(r, RHYQ, 3))]
    if v == 1: return [CH('Do they rhyme? Circle.', tf(r, RHYYNN, 4), ['yes', 'no'])]
    if v == 2:
        p = pick(r, RHYMA, 3); return [MA('Match the rhyming words.', [a for a, b in p], [b for a, b in p])]
    it = []
    for a, b, c in pick(r, RHYK, 3):
        o, i = opt2(r, b, c); it.append([f'{a} rhymes with', o, i])
    return [CH('Circle the rhyming word.', it)]

NSTO = [
    ('The Red Ball', 'Ali has a red ball. He throws it up high. The ball lands in a tree. Abbu gets it down.', [('The ball is red.', 0), ('The ball lands in a pond.', 1), ('Abbu gets the ball.', 0)], ('What colour is the ball?', 'red', 'blue')),
    ('Little Duck', 'A little duck goes to the pond. She swims and swims. She sees a fish. Quack, quack!', [('The duck goes to the pond.', 0), ('The duck sees a cat.', 1), ('The duck can swim.', 0)], ('Where does the duck go?', 'the pond', 'the shop')),
    ('Bath Time', 'Sara has a bath. The water is warm. She plays with bubbles. Then Ammi dries her with a towel.', [('The water is cold.', 1), ('Sara plays with bubbles.', 0), ('Ammi dries Sara.', 0)], ('What does Sara play with?', 'bubbles', 'a kite')),
    ('My Cat Mano', 'Mano is my cat. She is white and soft. She drinks milk. She sleeps in a basket.', [('Mano is a cat.', 0), ('Mano is black.', 1), ('Mano drinks milk.', 0)], ('Where does Mano sleep?', 'in a basket', 'in a tree')),
    ('Rain', 'Drip, drop! It is raining. Bilal puts on his boots. He jumps in a puddle. Splash!', [('It is raining.', 0), ('Bilal puts on his boots.', 0), ('Bilal stays in bed.', 1)], ('What does Bilal jump in?', 'a puddle', 'a box')),
    ('The Picnic', 'We go to the park. We sit on a big mat. We eat sandwiches and mangoes. A bird comes to say hello.', [('We go to the park.', 0), ('We sit on a chair.', 1), ('We eat mangoes.', 0)], ('Who comes to say hello?', 'a bird', 'a lion')),
]
def en_listen(r, v, k=None):
    t, txt, yn, (q, a, b) = NSTO[(v if k is None else k) % len(NSTO)]
    o, i = opt2(r, a, b)
    return [PA(f'<b>{t}</b><br>{txt}'), CH('Listen. Yes or no? Circle.', [list(x) for x in yn[:2]], ['yes', 'no']), CH('Circle the answer.', [[q, o, i], [yn[2][0], ['yes', 'no'], yn[2][1]]])]
en_listen.reads = len(NSTO)

SKY = [('In the sky I see the ...', 'sun', 'shoe'), ('At night I see the ...', 'moon', 'mango'), ('Birds fly in the ...', 'sky', 'cup'), ('A plane flies in the ...', 'sky', 'sea'),
       ('Fish live in the ...', 'water', 'tree'), ('We sleep in a ...', 'bed', 'bag')]
FRUITP = [('banana', 'a banana', 0), ('automobile', 'a car', 1), ('grapes', 'grapes', 0), ('red-apple', 'an apple', 0), ('chair', 'a chair', 1), ('mango', 'a mango', 0),
          ('watermelon', 'a watermelon', 0), ('bus', 'a bus', 1), ('cherries', 'cherries', 0), ('kite', 'a kite', 1)]
FAMQ = [("Ammi's mother is ...", 'Nani', 'Abbu'), ("Abbu's mother is ...", 'Dadi', 'Nana'), ('Your father is ...', 'Abbu', 'Ammi'), ('Your mother is ...', 'Ammi', 'Dada'),
        ("Abbu's father is ...", 'Dada', 'Nani')]
SEEP = [('cat', 'I see a {{cat}}.'), ('dog', 'I see a {{dog}}.'), ('sun', 'I see the {{sun}}.'), ('bus', 'I see a {{bus}}.'), ('kite', 'I see a {{kite}}.'), ('fish', 'I see a {{fish}}.')]
def en_tell(r, v):
    v %= 4
    if v == 0: return [CH('Circle the word.', chs(r, SKY, 3))]
    if v == 1: return [CP('Fruit or not a fruit? Circle.', pick(r, FRUITP, 4), ['fruit', 'not a fruit'])]
    if v == 2: return [CH('My family. Circle.', chs(r, FAMQ, 3))]
    s = pick(r, SEEP, 4); return [BK(shuf(r, [re.search(r'\{\{(.*?)\}\}', w).group(1) for _, w in s])), FP('Look and tell. Write the word.', [list(x) for x in s], 2)]

ACTP = [('person-running', 'I can {{run}}.'), ('person-walking', 'I can {{walk}}.'), ('clapping-hands', 'I can {{clap}}.'), ('sleeping-face', 'I can {{sleep}}.'),
        ('writing-hand', 'I can {{write}}.'), ('waving-hand', 'I can {{wave}}.')]
ACTQ = [('What does a fish do?', 'swim', 'fly'), ('What does a bird do?', 'fly', 'swim'), ('What do we do with a ball?', 'kick', 'eat'), ('What do we do with a book?', 'read', 'drink'),
        ('What does a frog do?', 'hop', 'read'), ('What do we do with a toothbrush?', 'brush', 'kick'), ('What does a dog do?', 'bark', 'sing')]
ACTTF = [('A fish can swim.', 0), ('A cat can fly.', 1), ('A bird can fly.', 0), ('A frog can hop.', 0), ('A cow can read.', 1), ('A baby can clap.', 0), ('A chair can run.', 1)]
def en_action(r, v):
    v %= 4
    if v == 0:
        s = pick(r, ACTP, 4); return [BK(shuf(r, [re.search(r'\{\{(.*?)\}\}', w).group(1) for _, w in s])), FP('Write the action word.', [list(x) for x in s], 2)]
    if v == 1: return [CH('Circle the action word.', chs(r, ACTQ, 3))]
    if v == 2: return [CH('Yes or no? Circle.', tf(r, ACTTF, 4), ['yes', 'no'])]
    return [F('Do it, then write it.', pick(r, ['Clap your hands. I {{clap}}.', 'Jump up high. I {{jump}}.', 'Wave hello. I {{wave}}.', 'Hop on one leg. I {{hop}}.'], 2), 1)]

def snd_topic(pool, letters, pairs):
    def f(r, v):
        v %= 4
        if v == 0: return [FP(f'Write {", ".join(letters[:-1])} or {letters[-1]}.', [list(x) for x in pick(r, pool, 4)], 2)]
        if v == 1:
            k = r.choice(pairs)
            pl = [(img, w.replace('{{', '').replace('}}', ''), 0 if w[2] == k[0] else 1) for img, w in pool if w.startswith('{{') and w[2] in k]
            return [CP(f'Does it start with {k[0]} or {k[1]}? Circle.', pick(r, pl, 4), list(k))]
        if v == 2: return startq(r, [x for x in pool if x[1].startswith('{{')])
        return [TR('Trace the letters.', r.sample(letters, 2), 6)]
    return f
CMDG = [('cat', '{{c}}at'), ('cow', '{{c}}ow'), ('carrot', '{{c}}arrot'), ('mango', '{{m}}ango'), ('monkey', '{{m}}onkey'), ('mouse', '{{m}}ouse'), ('dog', '{{d}}og'),
        ('duck', '{{d}}uck'), ('drum', '{{d}}rum'), ('goat', '{{g}}oat'), ('grapes', '{{g}}rapes'), ('guitar', '{{g}}uitar')]
OGUL = [('octopus', '{{o}}ctopus'), ('ox', '{{o}}x'), ('goat', '{{g}}oat'), ('grapes', '{{g}}rapes'), ('girl', '{{g}}irl'), ('umbrella', '{{u}}mbrella'), ('up-arrow', '{{u}}p'),
        ('lion', '{{l}}ion'), ('lemon', '{{l}}emon'), ('leaf-fluttering-in-wind', '{{l}}eaf'), ('lizard', '{{l}}izard')]
FBEH = [('fish', '{{f}}ish'), ('frog', '{{f}}rog'), ('fox', '{{f}}ox'), ('feather', '{{f}}eather'), ('banana', '{{b}}anana'), ('bus', '{{b}}us'), ('bed', '{{b}}ed'),
        ('bear', '{{b}}ear'), ('egg', '{{e}}gg'), ('elephant', '{{e}}lephant'), ('hut', '{{h}}ut'), ('horse', '{{h}}orse'), ('house', '{{h}}ouse')]
en_cmdg = snd_topic(CMDG, ['c', 'm', 'd', 'g'], [('c', 'm'), ('d', 'g'), ('c', 'g'), ('m', 'd')])
_ogul = snd_topic(OGUL, ['o', 'g', 'u', 'l'], [('o', 'u'), ('g', 'l'), ('l', 'o'), ('u', 'g')])
_fbeh = snd_topic(FBEH, ['f', 'b', 'e', 'h'], [('f', 'b'), ('e', 'h'), ('b', 'h'), ('f', 'e')])
MIDO = [('dog', 'o', 'u'), ('sun', 'u', 'o'), ('mug', 'u', 'o'), ('log', 'o', 'u'), ('hot', 'o', 'u'), ('cup', 'u', 'o'), ('pot', 'o', 'u'), ('bus', 'u', 'o')]
def en_ogul(r, v):
    if v % 5 == 4: return [CH('Which sound is in the middle? Circle.', chs(r, MIDO, 3))]
    return _ogul(r, v)
BDQ = [('bed', 'b', 'd'), ('dog', 'd', 'b'), ('bus', 'b', 'd'), ('duck', 'd', 'b'), ('ball', 'b', 'd'), ('doll', 'd', 'b'), ('bat', 'b', 'd'), ('drum', 'd', 'b')]
def en_fbeh(r, v):
    if v % 5 == 4: return [CH('b or d? Circle the first sound.', chs(r, BDQ, 3))]
    return _fbeh(r, v)

CAPL = 'abdefghmnrt'
def en_caps(r, v):
    v %= 4
    if v == 0: return [F('Write the big letter.', [f'{c} → {B(c.upper())}' for c in r.sample(CAPL, 6)], 3)]
    if v == 1: return [F('Write the small letter.', [f'{c.upper()} → {B(c)}' for c in r.sample(CAPL, 6)], 3)]
    if v == 2:
        ls = r.sample(CAPL, 3); return [MA('Match the big letter to the small letter.', [c.upper() for c in ls], ls)]
    it = []
    for c in r.sample(CAPL, 3):
        o, i = opt2(r, c.upper(), c); it.append([f'Big {c.upper()}:', o, i])
    return [CH('Circle the big letter.', it)]

LAB = [('cat', '{{cat}}'), ('dog', '{{dog}}'), ('sun', '{{sun}}'), ('bus', '{{bus}}'), ('pig', '{{pig}}'), ('bed', '{{bed}}'), ('egg', '{{egg}}'), ('fox', '{{fox}}'),
       ('hut', '{{hut}}'), ('cow', '{{cow}}'), ('ant', '{{ant}}'), ('ox', '{{ox}}')]
LABQ = [('A cat says ...', 'meow', 'moo'), ('A cow says ...', 'moo', 'quack'), ('A dog says ...', 'woof', 'meow'), ('A duck says ...', 'quack', 'woof'), ('A hen says ...', 'cluck', 'moo')]
SAMEW = [('cat', 'cat', 'cot'), ('dog', 'dog', 'dig'), ('sun', 'sun', 'son'), ('bed', 'bed', 'bad'), ('pig', 'pig', 'peg'), ('bus', 'bus', 'bun')]
def en_labels(r, v):
    v %= 4
    if v == 0:
        s = pick(r, LAB, 4); return [BK(shuf(r, [w[2:-2] for _, w in s])), FP('Label the picture. Write the word.', [list(x) for x in s], 2)]
    if v == 1:
        it = []
        for w, a, b in pick(r, SAMEW, 3):
            o, i = opt2(r, a, b); it.append([f'Find the word {w}:', o, i])
        return [CH('Circle the same word.', it)]
    if v == 2: return [CH('Animal sounds. Circle.', chs(r, LABQ, 3))]
    return [startq(r, SAMP_ALL, 3)[0]]

N_WRHY = ['Cold wind blows, wiggle your {{toes}}.', 'Hot tea in a cup, drink it all {{up}}.', 'Snow on the hill, sit very {{still}}.',
        'Warm socks on my feet, a wool hat on my {{head}}.', 'The night is long, sing a winter {{song}}.', 'Rain on the street, cold little {{feet}}.']
WCLO = [('On a cold day I wear a ...', 'coat', 'swimsuit'), ('On my hands I wear ...', 'gloves', 'shoes'), ('Round my neck I wear a ...', 'scarf', 'belt'),
        ('On a cold night I drink ...', 'hot milk', 'ice water'), ('In winter the air is ...', 'cold', 'hot'), ('Snow is ...', 'white', 'red')]
WRYN = [('snow, go', 0), ('cold, old', 0), ('coat, boat', 0), ('hat, cup', 1), ('feet, street', 0), ('wind, sock', 1), ('tea, me', 0), ('hill, bed', 1)]
def en_wrhyme(r, v):
    v %= 4
    if v == 0:
        s = pick(r, N_WRHY, 2); return [BK(shuf(r, [re.search(r'\{\{(.*?)\}\}', x).group(1) for x in s])), F('Finish the winter rhyme with a word from the box.', s, 1)]
    if v == 1: return [CH('Winter. Circle.', chs(r, WCLO, 3))]
    if v == 2: return [CH('Do they rhyme? Circle.', tf(r, WRYN, 4), ['yes', 'no'])]
    p = pick(r, [('snow', 'go'), ('coat', 'boat'), ('cold', 'old'), ('hat', 'cat'), ('tea', 'bee')], 3)
    return [MA('Match the rhyming words.', [a for a, b in p], [b for a, b in p])]

SAMP_ALL = SAM + SNZ
GN['english'] = {1: ('Pencil control', en_pencil), 2: ('Letter sounds a to m', en_am), 3: ('Letter sounds n to z', en_nz), 4: ('Talking words', en_talk),
                 5: ('First sounds s, a, t, p', en_satp), 6: ('Nursery rhymes', en_rhymes), 7: ('Listen and answer', en_listen), 8: ('Draw and tell', en_tell),
                 9: ('Action words', en_action), 10: ('Sounds c, m, d, g', en_cmdg), 12: ('Sounds o, g, u, l', en_ogul), 13: ('Sounds f, b, e, h', en_fbeh),
                 14: ('Big and small letters', en_caps), 15: ('Picture words and labels', en_labels), 16: ('Rhymes and songs about winter', en_wrhyme)}
GN['erev'] = {11: [1, 2, 3, 4, 5, 6, 8, 9, 10], 17: [12, 13, 14, 15, 16]}
GN['bonus'] = {(2, 3), (3, 1), (9, 3), (14, 0)}
GN['bonus_txt'] = 'Bonus: tell a grown-up one thing you learned today. The grown-up writes it here.'
GN['budget'] = 620
GN['hard'] = 740

IMGS_USED = [x[0] for pool in (SHPIC, ANFO, HLPIC, BIGP, SAM, SNZ, SATP, FRUITP, SEEP, ACTP, CMDG, OGUL, FBEH, LAB) for x in pool]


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
    if k == 'TR': return h + 100 * len(b[2])
    if k == 'LN': return h + 84 * len(b[2])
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
        blocks = fit(blocks, G.get('budget', 680))
        if G.get('hard'):  # Nursery: counting, tracing and box rows cannot be trimmed by fit(), so drop a row from the tallest one
            blocks = [list(b) for b in blocks]
            while sum(est(tuple(b)) for b in blocks) > G['hard']:
                cand = [b for b in blocks if b[0] in ('LN', 'TR', 'BX') and len(b[2]) > 1]
                if not cand: break
                b = max(cand, key=lambda b: est(tuple(b))); b[2] = b[2][:-1]
            blocks = [tuple(b) for b in blocks]
        EST[(G['sid'], w, d)] = sum(est(b) for b in blocks)
        if (w, d) in G.get('bonus', ()):  # pages the fill check found a little short (render_sheets.py fill)
            blocks.append(WR(G.get('bonus_txt') or ('Bonus: make up your own sum for a grown-up to solve.' if d % 2 else 'Bonus: write a sentence with a word from today.'), ['________________________________________________']))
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
    for G in (G1, G2, G3, GK, GN):
        parts.append(grade_js(G))
    open(OUT, 'w').write('\n'.join(parts) + '\n')
    print('wrote', OUT)
