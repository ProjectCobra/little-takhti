# Shorts batch 1 (28 Dec 2026): one per grade, mixed formats. Build: python3 source/tools/video2/shorts.py source/video/shorts/2026-12-28.py
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools' / 'video2'))
from shorts import short, hook, teach, fact, myth, quiz, outro, shape

C, S, T = shape('circle', 125), shape('square', 125), shape('triangle', 125)
TAIL = ("Free worksheets, quiz and games for grown-ups to print: littletakhti.com (tap the website link on the Little Takhti channel page)\n"
        "Subscribe for a new learning video every day: youtube.com/@LittleTakhti\n#LittleTakhti #KidsLearning #Shorts")

SHORTS = [
    # Nursery Maths: quick quiz with shape pictures as the answers (Nursery children cannot read yet)
    short('nursery-maths-t13-short', 'Nursery', 'Maths', 'Circles, squares and triangles around us',
          'nursery-maths-circles-squares-and-triangles-around-us-worksheets', bg='playroom', kind='Quiz',
          title='Shapes Quiz for Kids: Circle, Square or Triangle? #shorts',
          desc='Can your little one spot the shape? A coin, a slice of pizza and a window: circle, square or triangle? Pause and play along with Takhti.\n' + TAIL,
          tags=['shapes for kids', 'shapes quiz', 'circle square triangle', 'nursery maths', 'preschool shapes', 'shapes around us', 'learning shorts'],
          beats=[
              hook('Can you name <em>these shapes?</em>', 'Can you name these shapes? Let\'s play!', ['shape:circle', 'shape:square', 'shape:triangle']),
              teach('A circle is round. A square has four sides. A triangle has three sides.',
                    ['shape:circle', 'shape:square', 'shape:triangle'], labels=['circle', 'square', 'triangle'], w=280),
              quiz(1, 'What shape is this coin?', 'coin', [C, S, T], C, 'A circle! It is round.'),
              quiz(2, 'What shape is this slice of pizza?', 'pizza', [C, S, T], T, 'A triangle! Three sides.'),
              quiz(3, 'What shape is this window?', 'window', [C, S, T], S, 'A square! Four sides.'),
              outro('Well done! Look for shapes all around you today.'),
          ]),
    # KG General Knowledge: mini lesson, then two quick checks
    short('kg-gk-t5-short', 'KG', 'General Knowledge', 'Animals and their young',
          'kg-general-knowledge-animals-and-their-young-worksheets', bg='park', kind='Mini lesson',
          title='Baby Animal Names for Kids: Calf, Lamb, Chick, Cub #shorts',
          desc='What is a baby cow called? Learn baby animal names with Takhti: calf, lamb, chick, cub, then try the quick quiz.\n' + TAIL,
          tags=['baby animal names', 'animals and their young', 'baby animals for kids', 'KG general knowledge', 'calf lamb chick cub', 'kindergarten science', 'learning shorts'],
          beats=[
              hook('What is a baby <em>cow</em> called?', 'Do you know what a baby cow is called?', ['cow']),
              teach('A cow\'s baby is a calf.', ['cow'], label='cow → calf', w=420),
              teach('A sheep\'s baby is a lamb.', ['ewe'], label='sheep → lamb', w=420),
              teach('A hen\'s baby is a chick.', ['chicken', 'baby-chick'], label='hen → chick', w=360),
              teach('And a lion\'s baby is a cub!', ['lion'], label='lion → cub', w=420),
              quiz(1, 'What is a baby cat called?', 'cat', ['kitten', 'puppy', 'cub'], 'kitten', 'A kitten!'),
              quiz(2, 'What is a baby horse called?', 'horse', ['foal', 'lamb'], 'foal', 'A foal!'),
              outro('Super! Now tell a grown-up three baby animal names.'),
          ]),
    # Grade 1 Science: myth or fact
    short('science-t11-short', 'Grade 1', 'Science', 'Animal groups',
          'class-1-science-animal-groups-worksheets', bg='garden', fx={'fireflies': True}, kind='Myth or fact',
          title='Is a Bat a Bird? Animal Groups for Kids #shorts',
          desc='A bat can fly, so is it a bird? And can every bird fly? Find out with Takhti: bats and whales are mammals, and a penguin is a bird that cannot fly.\n' + TAIL,
          tags=['is a bat a bird', 'animal groups for kids', 'mammals and birds', 'grade 1 science', 'animal classification', 'science facts for kids', 'learning shorts'],
          beats=[
              hook('Is a bat a <em>bird?</em>', 'A bat can fly. So is a bat a bird?', ['bat']),
              myth('A bat is a bird', 'Lots of people think a bat is a bird, because it flies.',
                   'A bat is a mammal.', 'But a bat is a mammal! It has fur, and it feeds its babies milk.', ['bat']),
              myth('Every bird can fly', 'And can every bird fly?',
                   'A penguin is a bird. It cannot fly!', 'No! A penguin cannot fly, but it is a bird. It has feathers and lays eggs.', ['penguin']),
              quiz(1, 'A whale lives in the sea. Is it a fish or a mammal?', 'spouting-whale', ['fish', 'mammal'], 'mammal', 'A mammal, just like a bat!'),
              outro('Now you know! Bats and whales are mammals.'),
          ]),
    # Grade 2 Science: did you know
    short('g2-science-t6-short', 'Grade 2', 'Science', 'Earth and sky',
          'class-2-science-earth-and-sky-worksheets', bg='hilltop', kind='Did you know', tint='rgba(16,22,64,.58)',
          title='Why Does the Moon Shine? Earth and Sky for Kids #shorts',
          desc='Did you know the Moon does not make its own light? The Sun does, and the Moon shines because sunlight falls on it. Learn it with Takhti, then try the quiz.\n' + TAIL,
          tags=['why does the moon shine', 'moon facts for kids', 'earth and sky', 'grade 2 science', 'sun and moon for kids', 'science facts for kids', 'learning shorts'],
          beats=[
              hook('The Moon has <em>no light</em> of its own!', 'Did you know? The Moon does not make its own light!', ['full-moon']),
              fact('The Sun makes its own light. The Sun is a star.', 'The Sun makes <em>its own light</em>', ['sun']),
              fact('The Moon shines because sunlight falls on it, and bounces back to us.', 'Sunlight falls on the Moon, so it <em>shines</em>', ['sun', 'full-moon']),
              quiz(1, 'True or false? The Moon makes its own light.', 'full-moon', ['True', 'False'], 'False', 'False! It shines with sunlight.'),
              quiz(2, 'Which one makes its own light?', ['sun', 'full-moon'], ['Sun', 'Moon'], 'Sun', 'The Sun!'),
              outro('Look at the Moon tonight, and remember: that is sunlight!'),
          ]),
    # Grade 3 Science: quick-fire quiz
    short('g3-science-t3-short', 'Grade 3', 'Science', 'States of matter',
          'class-3-science-states-of-matter-worksheets', bg='home', fx={'rays': False}, kind='Quick-fire quiz',
          title='Solid, Liquid or Gas? 3 Second Science Quiz for Kids #shorts',
          desc='Solid, liquid or gas? Three seconds for each one! A quick states of matter quiz with Takhti: a brick, a glass of milk, the air in a balloon, and a bonus question about melting ice.\n' + TAIL,
          tags=['solid liquid gas', 'states of matter for kids', 'grade 3 science', 'science quiz for kids', 'melting and freezing', 'matter for kids', 'learning shorts'],
          beats=[
              hook('Solid, liquid or gas? <em>3 seconds</em> each!', 'Solid, liquid or gas? You get three seconds each. Ready?', ['brick', 'glass-of-milk', 'balloon']),
              teach('A solid keeps its shape. A liquid flows and takes the shape of its container. A gas spreads out to fill any space.',
                    ['brick', 'glass-of-milk', 'balloon'], labels=['solid', 'liquid', 'gas'], w=260),
              quiz(1, 'A brick?', 'brick', ['solid', 'liquid', 'gas'], 'solid', 'Solid!'),
              quiz(2, 'The milk in this glass?', 'glass-of-milk', ['solid', 'liquid', 'gas'], 'liquid', 'Liquid!'),
              quiz(3, 'The air inside a balloon?', 'balloon', ['solid', 'liquid', 'gas'], 'gas', 'Gas!'),
              quiz(4, 'Bonus! Ice melts into water. Is that heating or cooling?', 'ice', ['heating', 'cooling'], 'heating', 'Heating! Heat melts the ice.'),
              outro('How many did you get right? Well done!'),
          ]),
]
