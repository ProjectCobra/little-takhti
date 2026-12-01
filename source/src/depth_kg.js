/* Content depth for this grade: DEPTH.push(({more,addPages,addPaper})=>{...}). See depth_g1.js and CLAUDE.md "Content depth". */

/* P2: KG Term 2 Practice Papers (Maths, English, Urdu, General Knowledge), 10 pages each (P2, then P2b), marks on every question */
DEPTH.push(({addPaper})=>{
 const HOW=['How did I do? Write one thing you can do now.',['I can ______________________________.']];
 addPaper('kg-maths',[
  pg('Maths Practice Paper (1)','Answer every question. A grown-up can read the questions aloud. Mark it out of 149.','Practise numbers to 50 for the end of term test.',
   NO('Score: ______ / 149<br>★ 0 to 73 keep practising &nbsp; ★★ 74 to 115 good work &nbsp; ★★★ 116 to 149 super!'),
   BX('1. Write the missing numbers. (6 marks)',['26|27|{{28}}|29|{{30}}','41|{{42}}|43|{{44}}|45','{{37}}|38|39|40|{{41}}']),
   F('2. Tens and ones. (4 marks)',['3 tens and 5 ones = {{35}}','4 tens and 2 ones = {{42}}','2 tens and 0 ones = {{20}}','47 = {{4}} tens and 7 ones'],2),
   CH('3. Circle the bigger number. (4 marks)',[['28 or 32',['28','32'],1],['45 or 39',['45','39'],0],['17 or 41',['17','41'],1],['50 or 49',['50','49'],0]]),
   BX('4. Count in tens. (3 marks)',['10|{{20}}|30|{{40}}|{{50}}'])),
  pg('Maths Practice Paper (2)','Two parts make a whole. Find the missing part.','Practise number bonds to 5 and to 10.',
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'10 fingers: 7 up and 3 down. 7 and 3 make 10.','Number bonds'),
   F('5. Number bonds to 10. (6 marks)',['7 + {{3}} = 10','4 + {{6}} = 10','{{5}} + 5 = 10','2 + {{8}} = 10','9 + {{1}} = 10','{{0}} + 10 = 10'],3),
   F('6. Number bonds to 5. (3 marks)',['3 + {{2}} = 5','1 + {{4}} = 5','{{5}} + 0 = 5'],3),
   CH('7. Circle the pair that makes 10. (3 marks)',[['',['6 and 4','6 and 3'],0],['',['8 and 1','8 and 2'],1],['',['5 and 5','5 and 4'],0]]),
   F('8. Part, part, whole. (3 marks)',['Whole 10. One part is 7. The other part is {{3}}.','Whole 8. One part is 2. The other part is {{6}}.','Whole 5. One part is 1. The other part is {{4}}.'],1)),
  pg('Maths Practice Paper (3)','Read each story carefully. Do you add or take away?','Practise adding and taking away within 10.',
   F('9. Add. (4 marks)',['3 + 4 = {{7}}','5 + 2 = {{7}}','6 + 3 = {{9}}','4 + 4 = {{8}}'],2),
   F('10. Take away. (4 marks)',['8 - 3 = {{5}}','9 - 4 = {{5}}','7 - 7 = {{0}}','10 - 6 = {{4}}'],2),
   CH('11. Add or take away? Circle. (2 marks)',[['4 birds sit on a wall. 2 fly away.',['add','take away'],1],['Ali has 3 kites. He gets 2 more.',['add','take away'],0]]),
   WP('12. Word problems. (4 marks)',['Sara has 5 pencils. Ammi gives her 3 more. Now she has {{8}} pencils.','There are 9 balloons. 4 pop. {{5}} balloons are left.','6 ducks swim. 4 more ducks come. Now there are {{10}} ducks.','Hamza has 10 sweets. He eats 3. He has {{7}} sweets left.'])),
  pg('Maths Practice Paper (4)','Think about measuring and halves. Keep going: this paper has ten pages.','Practise measuring with hands and feet, and halves.',
   CH('13. Longer or shorter? Circle. (2 marks)',[['A pencil is ... than a table.',['longer','shorter'],1],['A bus is ... than a car.',['longer','shorter'],0]]),
   CH('14. Hand spans or foot steps? Circle. (2 marks)',[['To measure a book, use ...',['hand spans','foot steps'],0],['To measure the classroom, use ...',['hand spans','foot steps'],1]]),
   WP('15. Measuring stories. (2 marks)',['The table is 6 hand spans long. The desk is 4 hand spans long. The {{table}} is longer.','The mat is 5 foot steps long. The rug is 8 foot steps long. The rug is {{3}} foot steps longer.']),
   F('16. Halves. (4 marks)',['Half of 4 is {{2}}.','Half of 8 is {{4}}.','Half of 10 is {{5}}.','2 halves make {{1}} whole.'],4),
   CH('17. Halves or not halves? Circle. (2 marks)',[['A roti cut into 2 equal parts',['halves','not halves'],0],['A cake cut into a big piece and a small piece',['halves','not halves'],1]])),
  pg('Maths Practice Paper (5)','Count on and count back carefully.','Practise numbers to 50.',
   BX('18. Write the missing numbers. (6 marks)',['31|{{32}}|33|{{34}}|35','46|47|{{48}}|{{49}}|50','{{20}}|21|22|{{23}}|24']),
   F('19. One more and one less. (6 marks)',['One more than 29 is {{30}}.','One less than 40 is {{39}}.','One more than 44 is {{45}}.','One less than 25 is {{24}}.','One more than 37 is {{38}}.','One less than 50 is {{49}}.'],2),
   CH('20. Circle the smaller number. (4 marks)',[['33 or 23',['33','23'],1],['19 or 41',['19','41'],0],['50 or 15',['50','15'],1],['36 or 38',['36','38'],0]]),
   F('21. Tens and ones. (4 marks)',['2 tens and 6 ones = {{26}}','4 tens and 9 ones = {{49}}','5 tens and 0 ones = {{50}}','31 = {{3}} tens and 1 one'],2)),
  pg('Maths Practice Paper (6)','Two numbers that make 10 are friends. Find the friend.','Practise number bonds to 10.',
   F('22. Number bonds to 10. (8 marks)',['1 + {{9}} = 10','3 + {{7}} = 10','6 + {{4}} = 10','{{2}} + 8 = 10','{{10}} + 0 = 10','5 + {{5}} = 10','8 + {{2}} = 10','{{7}} + 3 = 10'],4),
   {t:'picsum',h:'24. Count and add. Do they make 10? (4 marks)',items:[[6,4,'star'],[3,7,'heart'],[5,5,'circle'],[8,2,'square']]},
   CH('23. True or false? Circle. (4 marks)',[['4 and 6 make 10.',0],['3 and 5 make 10.',1],['9 and 1 make 10.',0],['2 and 7 make 10.',1]],TF),
   WP('24. Word problems. (2 marks)',['There are 10 eggs in a box. 7 are white. The rest are brown. {{3}} eggs are brown.','Ten children play. 6 are boys. {{4}} are girls.'])),
  pg('Maths Practice Paper (7)','Read each story. Do you add or take away?','Practise adding and taking away stories.',
   F('25. Add. (6 marks)',['2 + 5 = {{7}}','6 + 2 = {{8}}','1 + 8 = {{9}}','3 + 3 = {{6}}','7 + 3 = {{10}}','4 + 5 = {{9}}'],3),
   F('26. Take away. (6 marks)',['6 - 2 = {{4}}','9 - 5 = {{4}}','10 - 3 = {{7}}','8 - 8 = {{0}}','7 - 1 = {{6}}','5 - 3 = {{2}}'],3),
   WP('27. Word problems. (4 marks)',['Zara has 4 red beads and 5 blue beads. She has {{9}} beads.','There are 8 mangoes on a tree. 3 fall down. {{5}} mangoes are left on the tree.','7 children are on the bus. 2 more get on. Now {{9}} children are on the bus.','Dadi makes 10 rotis. We eat 6. {{4}} rotis are left.']),
   CH('28. Add or take away? Circle. (2 marks)',[['Ahmed has 6 marbles. He loses 2.',['add','take away'],1],['There are 3 cats. 3 more come.',['add','take away'],0]])),
  pg('Maths Practice Paper (8)','Compare lengths. Start measuring at one end.','Practise measuring with hands and feet.',
   CH('29. Which is longer? Circle. (4 marks)',[['a train or a car',['a train','a car'],0],['a spoon or a bed',['a spoon','a bed'],1],['a snake or a worm',['a snake','a worm'],0],['a crayon or a bench',['a crayon','a bench'],1]]),
   CH('30. Hand spans or foot steps? Circle. (4 marks)',[['To measure the playground, use ...',['hand spans','foot steps'],1],['To measure a book, use ...',['hand spans','foot steps'],0],['To measure a long corridor, use ...',['hand spans','foot steps'],1],['To measure a table, use ...',['hand spans','foot steps'],0]]),
   WP('31. Measuring stories. (3 marks)',['The rug is 7 foot steps long. The mat is 4 foot steps long. The {{rug}} is longer.','The bench is 9 hand spans long. The table is 6 hand spans long. The bench is {{3}} hand spans longer.','One stick is 3 hand spans long. Another stick is 2 hand spans long. End to end they are {{5}} hand spans long.'])),
  pg('Maths Practice Paper (9)','Halves are 2 equal parts.','Practise halves.',
   CN(['pizza','red-apple'],'Halves are 2 equal parts. Both parts are the same size. 2 halves make 1 whole.','Halves'),
   F('32. Find half. (6 marks)',['Half of 2 is {{1}}.','Half of 6 is {{3}}.','Half of 10 is {{5}}.','Half of 4 is {{2}}.','Half of 8 is {{4}}.','Half of 12 is {{6}}.'],3),
   CH('33. Halves or not halves? Circle. (4 marks)',[['An apple cut into 2 equal parts',['halves','not halves'],0],['A sandwich cut into 3 parts',['halves','not halves'],1],['A paper folded into 2 same parts',['halves','not halves'],0],['A roti torn into a big piece and a small piece',['halves','not halves'],1]]),
   WP('34. Sharing stories. (3 marks)',['Ammi shares 8 grapes between 2 children. Each child gets {{4}} grapes.','There are 6 biscuits. Half are eaten. {{3}} biscuits are left.','Bilal has 10 marbles. He gives half to his sister. He gives her {{5}} marbles.'])),
  pg('Maths Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about numbers, bonds, stories, measuring and halves.',
   CH('35. True or false? Circle. (5 marks)',[['35 comes just before 36.',0],['6 and 4 make 10.',0],['Half of 6 is 2.',1],['A bus is shorter than a bicycle.',1],['9 - 9 = 0',0]],TF),
   WP('36. Think and solve. (4 marks)',['I am 1 more than 39. What am I? {{40}}','I have 2 tens and 5 ones. What am I? {{25}}','Sana has 10 stickers. She gives away half. She has {{5}} stickers left.','Hamza says 3 + 6 = 10. He is wrong. The right answer is {{9}}.']),
   CH('37. Spot the mistake. Circle the wrong one. (2 marks)',[['',['5 + 5 = 10','4 + 5 = 10'],1],['',['Half of 8 is 4','Half of 8 is 2'],1]]),
   WR(...HOW))]);

 addPaper('kg-english',[
  pg('English Practice Paper (1)','Answer every question. A grown-up can read the questions aloud. Mark it out of 128.','Practise the long e sound for the end of term test.',
   NO('Score: ______ / 128<br>★ 0 to 63 keep practising &nbsp; ★★ 64 to 99 good work &nbsp; ★★★ 100 to 128 super!'),
   BK(['ee','ea']),
   FP('1. Write ee or ea. (6 marks)',[['ewe','sh{{ee}}p'],['deciduous-tree','tr{{ee}}'],['honeybee','b{{ee}}'],['footprints','f{{ee}}t'],['leaf-fluttering-in-wind','l{{ea}}f'],['hot-beverage','t{{ea}}']],3),
   CH('2. Long e or short e? Circle. (6 marks)',[['bed',1],['green',0],['ten',1],['meat',0],['see',0],['pen',1]],['long e','short e'])),
  pg('English Practice Paper (2)','Say each word out loud. Listen for the first two sounds.','Practise the blends bl, cl and fl.',
   BK(['bl','cl','fl']),
   FP('3. Write bl, cl or fl. (6 marks)',[['blue-circle','{{bl}}ue'],['alarm-clock','{{cl}}ock'],['tulip','{{fl}}ower'],['fly','{{fl}}y'],['clapping-hands','{{cl}}ap'],['triangular-flag','{{fl}}ag']],3),
   CH('4. Circle the word that starts with the blend. (4 marks)',[['bl',['black','back'],0],['cl',['cap','clap'],1],['fl',['flat','fat'],0],['bl',['lock','block'],1]]),
   CH('5. Choose the right word. (3 marks)',[['A ___ is a small insect with wings.',['fly','flag'],0],['We ___ our hands when we are happy.',['clock','clap'],1],['The sky is ___ on a sunny day.',['black','blue'],1]])),
  pg('English Practice Paper (3)','A sentence starts with a capital letter and ends with a full stop.','Practise I can sentences and opposites.',
   F('6. Put the words in order. (2 marks)',['can / I / jump → {{I can jump.}}','run / can / I → {{I can run.}}'],1),
   CH('7. Circle the sentence that is written correctly. (2 marks)',[['',['i can swim.','I can swim.'],1],['',['I can read.','I can read'],0]]),
   CH('8. Can or cannot? Circle. (4 marks)',[['A fish ___ swim.',['can','cannot'],0],['A cat ___ fly.',['can','cannot'],1],['A bird ___ fly.',['can','cannot'],0],['A cow ___ talk.',['can','cannot'],1]]),
   BK(['cold','small','night','sad']),
   F('9. Write the opposite. (4 marks)',['hot → {{cold}}','big → {{small}}','day → {{night}}','happy → {{sad}}'],2),
   CP('10. Hot or cold? Circle. (2 marks)',[['snowflake','snow',1],['fire','fire',0]],['hot','cold'])),
  pg('English Practice Paper (4)','Read the story, then answer. Keep going: this paper has ten pages.','Practise reading a short story and answering questions.',
   PA('Bilal and the Green Ball\nBilal has a green ball. He kicks it in the park. Oh no! The ball goes over the wall. Bilal is sad.\nThen an old man comes out of his house. He has the ball. "Is this your ball?" he asks. Bilal smiles. "Thank you!" he says.'),
   CH('11. Circle the right answer. (4 marks)',[['What colour is the ball?',['green','red'],0],['Where does Bilal kick the ball?',['at school','in the park'],1],['How does Bilal feel when the ball goes over the wall?',['happy','sad'],1],['Who has the ball?',['an old man','a dog'],0]]),
   BK(['ball','wall','you']),
   F('12. Beginning, middle and end. Fill in. (3 marks)',['First, Bilal kicks the {{ball}}.','Next, the ball goes over the {{wall}}.','Last, Bilal says, "Thank {{you}}!"'],1),
   WR('13. Write a sentence that starts with I can. Use a capital I and a full stop. (2 marks)',['I can ______________________________.'])),
  pg('English Practice Paper (5)','Say each word out loud. Listen for the long e sound.','Practise the long e sound: ee and ea.',
   BK(['ee','ea']),
   FP('14. Write ee or ea. (6 marks)',[['seedling','s{{ee}}d'],['tooth','t{{ee}}th'],['wheel','wh{{ee}}l'],['beach-with-umbrella','b{{ea}}ch'],['eagle','{{ea}}gle'],['water-wave','s{{ea}}']],3),
   CH('15. Long e or short e? Circle. (6 marks)',[['feet',0],['red',1],['beach',0],['hen',1],['leaf',0],['web',1]],['long e','short e']),
   CH('16. Choose the right word. (3 marks)',[['I ___ a book.',['read','red'],0],['A ___ makes honey.',['bed','bee'],1],['We swim in the ___.',['sea','set'],0]])),
  pg('English Practice Paper (6)','Blend the two sounds at the start of each word.','Practise the blends bl, cl and fl.',
   BK(['bl','cl','fl']),
   FP('17. Write bl, cl or fl. (6 marks)',[['blossom','{{bl}}ossom'],['cloud','{{cl}}oud'],['clown-face','{{cl}}own'],['flamingo','{{fl}}amingo'],['black-circle','{{bl}}ack'],['flashlight','{{fl}}ashlight']],3),
   CH('18. Which blend do you hear? Circle. (6 marks)',[['block',0],['clip',1],['flat',2],['class',1],['blink',0],['flip',2]],['bl','cl','fl']),
   CH('19. Real word or not? Circle. (4 marks)',[['clap',0],['flob',1],['blue',0],['clim',1]],['real','not real'])),
  pg('English Practice Paper (7)','A sentence starts with a capital letter and ends with a full stop.','Practise sentences with I can.',
   F('20. Put the words in order. (4 marks)',['can / I / sing → {{I can sing.}}','I / draw / can → {{I can draw.}}','hop / can / I → {{I can hop.}}','can / I / clap → {{I can clap.}}'],1),
   CH('21. Circle the sentence that is written correctly. (3 marks)',[['',['i can hop.','I can hop.'],1],['',['I can skip.','I can skip'],0],['',['I can ride a bike.','i can ride a bike'],0]]),
   CH('22. Can or cannot? Circle. (4 marks)',[['A dog ___ bark.',['can','cannot'],0],['A fish ___ walk.',['can','cannot'],1],['A baby ___ drive a car.',['can','cannot'],1],['A duck ___ swim.',['can','cannot'],0]]),
   WR('23. Write two things you can do. (2 marks)',['I can ______________________________.','I can ______________________________.'])),
  pg('English Practice Paper (8)','Opposites are words that mean the other way.','Practise opposites.',
   BK(['down','open','slow','old','wet','empty','small','cold','fast']),
   F('24. Write the opposite. (6 marks)',['up → {{down}}','shut → {{open}}','fast → {{slow}}','new → {{old}}','dry → {{wet}}','full → {{empty}}'],3),
   CH('25. Circle the opposite. (4 marks)',[['The opposite of tall is ...',['short','long'],0],['The opposite of happy is ...',['glad','sad'],1],['The opposite of day is ...',['night','sun'],0],['The opposite of in is ...',['on','out'],1]]),
   F('26. Finish the sentence. (3 marks)',['An elephant is big. A mouse is {{small}}.','Fire is hot. Ice is {{cold}}.','A tortoise is slow. A rabbit is {{fast}}.'],1),
   CH('27. Circle the pair of opposites. (4 marks)',[['',['hot and cold','hot and warm'],0],['',['big and huge','big and small'],1],['',['wet and dry','wet and damp'],0],['',['fast and quick','fast and slow'],1]])),
  pg('English Practice Paper (9)','Read the story, then answer.','Practise reading a short story and answering questions.',
   PA('The Lost Kitten\nHina and Abbu went to the park. They heard a small sound. Meow! Meow! A little grey kitten was under a bench. It was cold and hungry.\nHina gave it some milk. Abbu found its owner, an old lady next door. She was so happy. "Thank you, Hina!" she said.'),
   CH('28. Circle the right answer. (3 marks)',[['Where did Hina and Abbu go?',['to the park','to the zoo'],0],['What colour was the kitten?',['black','grey'],1],['Where was the kitten?',['under a bench','up a tree'],0]]),
   CH('29. True or false? Circle. (2 marks)',[['The kitten was hot.',1],['The kitten belonged to an old lady.',0]],TF),
   BK(['sound','milk','owner']),
   F('30. Beginning, middle and end. Fill in. (3 marks)',['First, they heard a small {{sound}}.','Next, Hina gave the kitten {{milk}}.',"Last, Abbu found the kitten's {{owner}}."],1)),
  pg('English Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about sounds, blends, sentences, opposites and stories.',
   CH('31. Circle the odd one out. (3 marks)',[['flag, flower, clap',['flag','flower','clap'],2],['bee, tree, bed',['bee','tree','bed'],2],['big, small, blue',['big','small','blue'],2]]),
   CH('32. True or false? Circle. (4 marks)',[['Sheep has a long e sound.',0],['Cloud starts with bl.',1],['The opposite of up is down.',0],['A sentence ends with a full stop.',0]],TF),
   F('33. Fix the sentence. Write it correctly. (2 marks)',['i can swim → {{I can swim.}}','the bee is on the tree → {{The bee is on the tree.}}'],1),
   WR('34. Write a sentence with a long e word (like tree or sea). (2 marks)',['______________________________________.']),
   WR(...HOW))]);

 addPaper('kg-urdu',[
  pg('امتحانی پرچہ (۱)|Practice paper 1','ہر سوال کریں۔ بڑے سوال پڑھ کر سنا سکتے ہیں۔ ۸۶ میں سے نمبر دیں۔','Practise four letter words for the end of term test.',
   NO('نمبر: ______ / ۸۶<br>★ ۰ سے ۴۲: اور مشق کریں &nbsp; ★★ ۴۳ سے ۶۶: اچھا کام &nbsp; ★★★ ۶۷ سے ۸۶: شاباش!'),
   F('۱۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',['ب + ن + د + ر = {{بندر}}','ک + ر + س + ی = {{کرسی}}','چ + ا + ب + ی = {{چابی}}','ت + ت + ل + ی = {{تتلی}}'],2,1),
   BK(['کتاب','بکری','مرغی','چاند']),
   FP('۲۔ تصویر دیکھ کر لفظ لکھیں۔ (۴ نمبر)',[['open-book','{{کتاب}}'],['goat','{{بکری}}'],['chicken','{{مرغی}}'],['crescent-moon','{{چاند}}']],2),
   CH('۳۔ کتنے حروف ہیں؟ دائرہ لگائیں۔ (۲ نمبر)',[['کرسی',1],['قلم',0]],['تین','چار'])),
  pg('امتحانی پرچہ (۲)|Practice paper 2','جملہ پورا خیال بتاتا ہے۔ ایک کے لیے ہے، زیادہ کے لیے ہیں۔','Practise simple sentences.',
   CH('۴۔ ہے یا ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['یہ ایک کتاب ___۔',0],['یہ دو بلیاں ___۔',1],['باغ میں بہت پھول ___۔',1],['آسمان نیلا ___۔',0]],['ہے','ہیں']),
   CH('۵۔ صحیح جملے پر دائرہ لگائیں۔ (۲ نمبر)',[['',['یہ گھر بڑا ہے۔','گھر بڑا یہ ہے۔'],0],['',['ہے میرا بستہ یہ۔','یہ میرا بستہ ہے۔'],1]]),
   BK(['میٹھا','ٹھنڈی','اونچا']),
   F('۶۔ جملہ پورا کریں۔ (۳ نمبر)',['آم {{میٹھا}} ہے۔','برف {{ٹھنڈی}} ہے۔','پہاڑ {{اونچا}} ہے۔'],1,1)),
  pg('امتحانی پرچہ (۳)|Practice paper 3','رنگ، شکلیں اور نظم "سردی"۔','Practise colours, shapes, the winter poem and rhyming words.',
   MA('۷۔ رنگ ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)',['لال','نیلا','پیلا','ہرا'],['red','blue','yellow','green']),
   BK(['دائرہ','چوکور','تکون','ہوا','کوٹ','رضائی','لائی','گاؤ']),
   FP('۸۔ شکل کا نام لکھیں۔ (۳ نمبر)',[['full-moon','پورا چاند {{دائرہ}} ہے۔'],['yellow-square','یہ {{چوکور}} ہے۔'],['triangular-ruler','یہ {{تکون}} ہے۔']],3),
   F('۹۔ نظم کے خالی لفظ لکھیں۔ (۳ نمبر)',['ٹھنڈی ٹھنڈی {{ہوا}} بھی لائی','ٹوپی، موزے، {{کوٹ}} نکالو','رات کو اوڑھو نرم {{رضائی}}'],1,1),
   F('۱۰۔ ہم قافیہ لفظ لکھیں۔ (۲ نمبر)',['آئی ۔ {{لائی}}','کھاؤ ۔ {{گاؤ}}'],2,1)),
  pg('امتحانی پرچہ (۴)|Practice paper 4','کہانی پڑھیں اور سوال کریں۔ یہ پرچہ دس صفحوں کا ہے۔','Practise reading a short story.',
   PA('سارہ کی بلی\nسارہ کے پاس ایک سفید بلی ہے۔ اس کا نام برفی ہے۔ برفی کو دودھ بہت پسند ہے۔\nایک دن برفی چھت پر چڑھ گئی اور نیچے نہ اتر سکی۔ سارہ نے ابو کو بلایا۔ ابو سیڑھی لائے اور برفی کو نیچے اتارا۔ سارہ نے ابو کا شکریہ ادا کیا۔'),
   CH('۱۱۔ صحیح جواب پر دائرہ لگائیں۔ (۳ نمبر)',[['بلی کا رنگ کیا ہے؟',['سفید','کالا'],0],['برفی کو کیا پسند ہے؟',['چائے','دودھ'],1],['برفی کو نیچے کس نے اتارا؟',['ابو نے','امی نے'],0]]),
   CH('۱۲۔ صحیح یا غلط؟ (۲ نمبر)',[['برفی درخت پر چڑھ گئی۔',1],['ابو سیڑھی لائے۔',0]],['صحیح','غلط']),
   CH('۱۳۔ صحیح جواب پر دائرہ لگائیں۔ (۲ نمبر)',[['سارہ نے کس کو بلایا؟',['ابو کو','امی کو'],0],['برفی کہاں چڑھ گئی؟',['درخت پر','چھت پر'],1]])),
  pg('امتحانی پرچہ (۵)|Practice paper 5','حروف جوڑیں اور لفظ توڑیں۔','Practise four letter words.',
   F('۱۴۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',['م + ر + غ + ا = {{مرغا}}','گ + ڑ + ی + ا = {{گڑیا}}','ج + و + ت + ا = {{جوتا}}','ب + س + ت + ہ = {{بستہ}}'],2,1),
   F('۱۵۔ لفظ توڑیں۔ (۲ نمبر)',['گاجر = گ + ا + {{ج}} + ر','پتنگ = {{پ}} + ت + ن + گ'],2,1),
   BK(['گاجر','پتنگ','تتلی','چابی']),
   FP('۱۶۔ تصویر دیکھ کر لفظ لکھیں۔ (۴ نمبر)',[['carrot','{{گاجر}}'],['kite','{{پتنگ}}'],['butterfly','{{تتلی}}'],['key','{{چابی}}']],2),
   CH('۱۷۔ کتنے حروف ہیں؟ دائرہ لگائیں۔ (۲ نمبر)',[['گاجر',2],['قلم',1]],['دو','تین','چار'])),
  pg('امتحانی پرچہ (۶)|Practice paper 6','جملہ پورا خیال بتاتا ہے۔ جملے کے آخر میں ختمہ (۔) لگاتے ہیں۔','Practise simple sentences.',
   CH('۱۸۔ ہے یا ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['یہ میرا قلم ___۔',0],['درخت پر چڑیاں ___۔',1],['دودھ سفید ___۔',0],['میز پر دو کتابیں ___۔',1]],['ہے','ہیں']),
   BK(['لال','ٹھنڈا','گول','میٹھی']),
   F('۱۹۔ جملہ پورا کریں۔ (۴ نمبر)',['سیب {{لال}} ہے۔','پانی {{ٹھنڈا}} ہے۔','گیند {{گول}} ہے۔','جلیبی {{میٹھی}} ہے۔'],2,1),
   CH('۲۰۔ صحیح جملے پر دائرہ لگائیں۔ (۲ نمبر)',[['',['بلی دودھ پیتی ہے۔','دودھ بلی ہے پیتی۔'],0],['',['ہیں آسمان پر تارے۔','آسمان پر تارے ہیں۔'],1]])),
  pg('امتحانی پرچہ (۷)|Practice paper 7','رنگ اور شکلیں پہچانیں۔','Practise colours and shapes.',
   BK(['لال','نیلا','ہرا','پیلا']),
   FP('۲۱۔ رنگ کا نام لکھیں۔ (۴ نمبر)',[['red-circle','{{لال}}'],['blue-circle','{{نیلا}}'],['green-circle','{{ہرا}}'],['yellow-circle','{{پیلا}}']],2),
   CH('۲۲۔ صحیح رنگ پر دائرہ لگائیں۔ (۳ نمبر)',[['طوطا ___ ہوتا ہے۔',['ہرا','کالا'],0],['دودھ ___ ہوتا ہے۔',['لال','سفید'],1],['آسمان ___ ہوتا ہے۔',['پیلا','نیلا'],1]]),
   CH('۲۳۔ صحیح جواب پر دائرہ لگائیں۔ (۲ نمبر)',[['گیند کی شکل ___ جیسی ہے۔',['دائرے','تکون'],0],['چوکور کے کتنے کونے ہیں؟',['تین','چار'],1]])),
  pg('امتحانی پرچہ (۸)|Practice paper 8','نظم "سردی" پڑھیں اور سوال کریں۔','Practise the winter poem.',
   PA('سردی آئی، سردی آئی\nٹھنڈی ٹھنڈی ہوا بھی لائی\nٹوپی، موزے، کوٹ نکالو\nسردی سے خود کو بچا لو\nمونگ پھلی اور گُڑ بھی کھاؤ\nدھوپ میں بیٹھ کے گانا گاؤ\nرات کو اوڑھو نرم رضائی\nسردی آئی، سردی آئی'),
   CH('۲۴۔ صحیح جواب پر دائرہ لگائیں۔ (۲ نمبر)',[['سردی اپنے ساتھ کیا لائی؟',['ٹھنڈی ہوا','گرم ہوا'],0],['نظم میں کیا کھانے کو کہا ہے؟',['آئس کریم','مونگ پھلی اور گُڑ'],1]]),
   BK(['بچا لو','آئی']),
   F('۲۵۔ ہم قافیہ لفظ لکھیں۔ (۲ نمبر)',['نکالو ۔ {{بچا لو}}','رضائی ۔ {{آئی}}'],2,1)),
  pg('امتحانی پرچہ (۹)|Practice paper 9','کہانی پڑھیں اور سوال کریں۔','Practise reading a short story.',
   PA('احمد کا پودا\nاحمد نے ایک گملے میں بیج بویا۔ وہ روز پودے کو پانی دیتا تھا۔ کچھ دن بعد ایک ننھا سا ہرا پتا نکلا۔ احمد بہت خوش ہوا۔\nایک دن احمد پانی دینا بھول گیا۔ پودا مرجھا گیا۔ امی نے کہا، "پودے کو پانی دو۔" احمد نے پانی دیا اور پودا پھر سے ہرا بھرا ہو گیا۔'),
   CH('۲۶۔ صحیح جواب پر دائرہ لگائیں۔ (۳ نمبر)',[['احمد نے کیا بویا؟',['بیج','آم'],0],['پتے کا رنگ کیا تھا؟',['لال','ہرا'],1],['پودا کیوں مرجھا گیا؟',['پانی نہیں ملا','دھوپ نہیں ملی'],0]]),
   CH('۲۷۔ صحیح یا غلط؟ (۲ نمبر)',[['احمد روز پودے کو پانی دیتا تھا۔',0],['ابو نے کہا، پودے کو پانی دو۔',1]],['صحیح','غلط'])),
  pg('امتحانی پرچہ (۱۰)|Practice paper 10','سوچ کر جواب دیں۔ دسوں صفحوں کے نمبر جمع کریں۔','Think about words, sentences, colours, the poem and stories.',
   CH('۲۸۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۴ نمبر)',[['پتنگ میں چار حروف ہیں۔',0],['تکون کے تین کونے ہیں۔',0],['کیلا نیلا ہوتا ہے۔',1],['سردی میں رضائی اوڑھتے ہیں۔',0]],['صحیح','غلط']),
   CH('۲۹۔ الگ لفظ پر دائرہ لگائیں۔ (۲ نمبر)',[['لال، نیلا، گاجر',['لال','نیلا','گاجر'],2],['دائرہ، تکون، بکری',['دائرہ','تکون','بکری'],2]]),
   WR('۳۰۔ اپنے بارے میں ایک جملہ لکھیں۔ (۲ نمبر)',['میرا نام ______________________ ہے۔']),
   WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']))]);

 addPaper('kg-gk',[
  pg('General Knowledge Practice Paper (1)','Answer every question. A grown-up can read the questions aloud. Mark it out of 111.','Practise our solar system for the end of term test.',
   NO('Score: ______ / 111<br>★ 0 to 55 keep practising &nbsp; ★★ 56 to 86 good work &nbsp; ★★★ 87 to 111 super!'),
   CH('1. True or false? Circle. (4 marks)',[['The Earth goes around the Sun.',0],['There are 8 planets.',0],['The Moon makes its own light.',1],['The Sun is a star.',0]],TF),
   BK(['Earth','Moon','spins']),
   F('2. Fill in. (3 marks)',['We live on planet {{Earth}}.','The {{Moon}} goes around the Earth.','The Earth {{spins}} to make day and night.'],1),
   CH('3. Day sky or night sky? Circle. (2 marks)',[['We see the Sun.',0],['We see lots of stars.',1]],['day sky','night sky'])),
  pg('General Knowledge Practice Paper (2)','Look at each picture. Then circle or fill in.','Practise food we eat.',
   CP('4. From a plant or an animal? Circle. (4 marks)',[['carrot','a carrot',0],['egg','an egg',1],['glass-of-milk','milk',1],['red-apple','an apple',0]],['plant','animal']),
   CP('5. Every day or sometimes? Circle. (4 marks)',[['banana','fruit',0],['candy','sweets',1],['green-salad','vegetables',0],['doughnut','doughnuts',1]],['every day','sometimes']),
   BK(['breakfast','lunch','dinner']),
   F('6. Meals of the day. (3 marks)',['We eat {{breakfast}} in the morning.','We eat {{lunch}} in the afternoon.','We eat {{dinner}} at night.'],1)),
  pg('General Knowledge Practice Paper (3)','Think about the weather. Then think about who works where.','Practise clothes for each season and places in our town.',
   CP('7. Summer or winter? Circle. (4 marks)',[['coat','a coat',1],['shorts','shorts',0],['gloves','gloves',1],['t-shirt','a T-shirt',0]],['summer','winter']),
   CH('8. Wool or cotton? Circle. (2 marks)',[['___ keeps us warm in winter.',['wool','cotton'],0],['___ keeps us cool in summer.',['wool','cotton'],1]]),
   CH('9. What do I need? Circle. (2 marks)',[['It is raining. I need ...',['an umbrella','sunglasses'],0],['It is sunny and hot. I need ...',['gloves','a cap'],1]]),
   MA('10. Who works here? Write the letter in the box. (4 marks)',['teacher','doctor','firefighter','police officer'],['school','hospital','fire station','police station'])),
  pg('General Knowledge Practice Paper (4)','Read and think. Keep going: this paper has ten pages.','Practise places in our town and winter animals and birds.',
   CH('11. Where do we go? Circle. (3 marks)',[['To play on the swings, we go to the ...',['park','hospital'],0],['To post a letter, we go to the ...',['school','post office'],1],['To buy bread and milk, we go to the ...',['shop','fire station'],0]]),
   CH('12. True or false? Circle. (4 marks)',[['Bears sleep through the winter.',0],['Some birds fly to warmer places in winter.',0],['Squirrels store nuts for the winter.',0],['Penguins live in hot deserts.',1]],TF),
   BK(['fur','feathers']),
   F('13. Fill in. (2 marks)',['A polar bear has thick {{fur}} to keep warm.','Birds fluff up their {{feathers}} to keep warm.'],1),
   CH('14. Circle the right answer. (2 marks)',[['A hedgehog sleeps through the ...',['winter','summer'],0],['A penguin keeps warm with its thick ...',['scales','feathers'],1]])),
  pg('General Knowledge Practice Paper (5)','Think about the Sun, the Earth and the Moon.','Practise our solar system.',
   CN(['sun','globe-showing-asia-australia','crescent-moon'],'The Sun is a star. It gives us light and heat. The Earth is our planet. The Moon goes around the Earth.','Our solar system'),
   CH('15. True or false? Circle. (4 marks)',[['The Sun is very hot.',0],['People can live on the Sun.',1],['The Earth is round.',0],['We see stars only in the day.',1]],TF),
   CH('16. Circle the right answer. (3 marks)',[['The biggest thing in our solar system is the ...',['Sun','Moon'],0],['It is night when our side of the Earth faces ...',['towards the Sun','away from the Sun'],1],['The planet we live on is ...',['Mars','Earth'],1]]),
   BK(['star','planets']),
   F('17. Fill in. (2 marks)',['The Sun is a {{star}}.','There are 8 {{planets}} in our solar system.'],1)),
  pg('General Knowledge Practice Paper (6)','Good food helps us grow strong.','Practise food we eat.',
   CP('18. From a plant or an animal? Circle. (4 marks)',[['banana','a banana',0],['fish','fish',1],['cheese-wedge','cheese',1],['ear-of-corn','corn',0]],['plant','animal']),
   CP('19. Every day or sometimes? Circle. (4 marks)',[['carrot','carrots',0],['lollipop','lollipops',1],['glass-of-milk','milk',0],['doughnut','doughnuts',1]],['every day','sometimes']),
   CH('20. Circle the right answer. (2 marks)',[['We should drink lots of ...',['fizzy drinks','water'],1],['Before we eat, we ...',['wash our hands','play in mud'],0]]),
   BK(['fruit','vegetables']),
   F('21. Fill in. (2 marks)',['An apple is a {{fruit}}.','Carrots and peas are {{vegetables}}.'],1)),
  pg('General Knowledge Practice Paper (7)','We wear different clothes in different weather.','Practise clothes for each season.',
   CP('22. Summer or winter? Circle. (4 marks)',[['scarf','a scarf',1],['sunglasses','sunglasses',0],['billed-cap','a cap',0],['socks','woolly socks',1]],['summer','winter']),
   CH('23. Rainy day. Circle. (2 marks)',[['On a rainy day we wear ...',['a raincoat','a swimsuit'],0],['In the rain we carry ...',['sunglasses','an umbrella'],1]]),
   CH('24. True or false? Circle. (3 marks)',[['Woollen clothes keep us warm.',0],['We wear thick coats in hot summer.',1],['Light cotton clothes keep us cool.',0]],TF),
   DR('25. Draw yourself in clothes for a hot summer day. (2 marks)',120)),
  pg('General Knowledge Practice Paper (8)','Many people work in our town to help us.','Practise places in our town and staying safe on the road.',
   MA('26. Who works here? Write the letter in the box. (4 marks)',['a baker','a librarian','a pilot','a postman'],['bakery','library','airport','post office']),
   CH('27. Where do we go? Circle. (4 marks)',[['To see a doctor, we go to the ...',['hospital','park'],0],['To borrow books, we go to the ...',['zoo','library'],1],['To see animals, we go to the ...',['zoo','bank'],0],['To catch a train, we go to the ...',['shop','railway station'],1]]),
   CH('28. Safe on the road. Circle. (3 marks)',[['We cross the road at the ...',['zebra crossing','middle of the road'],0],['A red light means ...',['go','stop'],1],['A green light means ...',['go','stop'],0]]),
   CH('29. Who helps us? Circle. (2 marks)',[['A firefighter puts out ...',['fires','letters'],0],['A postman brings us ...',['bread','letters'],1]])),
  pg('General Knowledge Practice Paper (9)','Animals have clever ways to stay warm in winter.','Practise winter animals and birds.',
   CP('30. Cold place or hot place? Circle. (4 marks)',[['polar-bear','a polar bear',0],['camel','a camel',1],['penguin','a penguin',0],['lizard','a desert lizard',1]],['cold place','hot place']),
   CH('31. True or false? Circle. (4 marks)',[['Some animals sleep all winter.',0],['Hedgehogs sleep through the winter.',0],['Some birds fly far away to warmer places in winter.',0],['A polar bear has thin fur.',1]],TF),
   BK(['nuts','fat','warm']),
   F('32. Fill in. (3 marks)',['Squirrels store {{nuts}} for the winter.','Bears eat a lot to store {{fat}} before winter.','Some birds fly to {{warm}} places in winter.'],1)),
  pg('General Knowledge Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about space, food, clothes, our town and animals.',
   CH('33. True or false? Circle. (5 marks)',[['The Moon goes around the Earth.',0],['Sweets are good to eat every day.',1],['We wear a cap on a sunny day.',0],['A librarian works in a bakery.',1],['Penguins live in cold places.',0]],TF),
   CH('34. Day or night? Circle. (2 marks)',[['We see the Sun in the ...',['day','night'],0],['We see lots of stars at ...',['day','night'],1]]),
   CH('35. Circle the odd one out. (3 marks)',[['Sun, Moon, carrot',['Sun','Moon','carrot'],2],['coat, scarf, shorts',['coat','scarf','shorts'],2],['school, park, banana',['school','park','banana'],2]]),
   WR('36. Write one place in your town you like to visit. (2 marks)',['______________________________________']),
   WR(...HOW))]);
});

/* D5: KG Maths topics 1 to 4 (Numbers to 20, More and less, Patterns, Adding to 10).
   Same method as the Nursery D batches: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='kg-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PSUM=(h,items)=>({t:'picsum',h,items});
 const BOND=items=>({t:'bond',items});

 /* ---- Topic 1: Numbers to 20 ---- */
 mo(1,'Count and Write',
  PI('B. Count. Circle the right number.',[[13,'star',[13,15,12]],[17,'circle',[16,17,18]],[15,'heart',[15,14,19]]]),
  F('C. Ten and some more.',['10 and 3 make {{13}}','10 and 6 make {{16}}','10 and 9 make {{19}}','10 and 10 make {{20}}'],2));
 mo(2,'Trace 11 to 19',
  BX('B. Fill in the missing numbers. Say them aloud.',['10|{{11}}|12|{{13}}|14|{{15}}','15|{{16}}|17|{{18}}|19|{{20}}']),
  F('C. Write the number.',['1 ten and 2 ones = {{12}}','1 ten and 7 ones = {{17}}','1 ten and 4 ones = {{14}}','1 ten and 9 ones = {{19}}'],2));
 mo(3,'Number Track',
  BX('B. Count back. Fill in.',['20|19|{{18}}|17|{{16}}|15','14|{{13}}|12|{{11}}|10|{{9}}']),
  F('C. Just before and just after.',['Just after 12 comes {{13}}.','Just before 15 comes {{14}}.','Just after 19 comes {{20}}.','Just before 11 comes {{10}}.'],2),
  BX('D. Write the number in between.',['11|{{12}}|13','14|{{15}}|16','18|{{19}}|20','9|{{10}}|11']),
  WP('E. A grown-up reads. Write the answer.',['Bilal is number 14 in the line. Who is just after him? Number {{15}}.','There are 19 eggs. Ammi buys 1 more. Now there are {{20}} eggs.']));
 addPages(S,'Numbers to 20',[
  pg('Numbers to 20 Warm-up ★','Start here if the teen numbers are new. Count slowly with a grown-up.','Count and write numbers 11 to 15 with support.',
   CT('A. Count and write.',[[11,'star'],[12,'circle'],[13,'heart'],[14,'square']]),
   TR('B. Trace the numbers.',['11','12','13'],5),
   BX('C. Fill in.',['10|{{11}}|12|13|{{14}}|15|16']),
   F('D. Ten and some more.',['10 and 1 make {{11}}','10 and 5 make {{15}}'],2)),
  pg('Numbers to 20 Challenge ★★★','A grown-up reads each question. Think carefully.','Order, compare and count back with numbers to 20.',
   CH('A. True or false? Circle.',[['17 comes just after 16.',0],['12 is bigger than 20.',1],['15 is between 14 and 16.',0],['19 comes just before 18.',1]],TF),
   BX('B. Count back from 20. Fill in.',['20|{{19}}|18|{{17}}|16|{{15}}','15|14|{{13}}|12|{{11}}|10']),
   F('C. Think it through.',['I am 1 ten and 8 ones. I am {{18}}.','I am one more than 19. I am {{20}}.','I am one less than 13. I am {{12}}.','I am between 15 and 17. I am {{16}}.'],2),
   F('D. Put in order, smallest first.',['14, 11, 17 → {{11, 14, 17}}','20, 12, 16 → {{12, 16, 20}}'],2),
   WP('E. Word problem.',['Sara has 10 stickers and 6 more. Hamza has 15 stickers. Who has more? {{Sara}}'])),
  pg('Topic Test: Numbers to 20 (1)','A grown-up reads each question and marks it out of 22.','Check counting and writing numbers to 20.',
   SC(22,11,18),
   CT('1. Count and write. (4 marks)',[[12,'star'],[15,'heart'],[18,'circle'],[20,'square']]),
   BX('2. Write the missing numbers. (6 marks)',['10|{{11}}|12|{{13}}|14|{{15}}','16|{{17}}|18|{{19}}|{{20}}']),
   PI('3. Count. Circle the right number. (3 marks)',[[14,'heart',[13,14,15]],[11,'star',[11,17,12]],[19,'tri',[18,20,19]]])),
  pg('Topic Test: Numbers to 20 (2)','Add up your marks from both pages.','Check teen numbers, comparing and number stories.',
   F('4. Ten and some more. (4 marks)',['10 and 2 make {{12}}','10 and 5 make {{15}}','10 and 8 make {{18}}','10 and 7 make {{17}}'],2),
   CH('5. Circle the bigger number. (3 marks)',[['13 or 16',['13','16'],1],['19 or 11',['19','11'],0],['20 or 18',['20','18'],0]]),
   WP('6. A grown-up reads. Write the answer. (2 marks)',['Ammi buys 10 eggs and 4 more. How many eggs? {{14}}','Ali has 15 marbles. He gets 1 more. Now he has {{16}} marbles.']),
   DR('Draw 12 dots: a row of 10 and 2 more.',110),
   HOW),
  pg('Word Mat: Numbers to 20','Keep this mat on the table. Point and say each number.','Know the numbers 11 to 20 and that they are ten and some more.',
   NO('<b>Teen numbers: ten and some more</b><br><span style="font-size:20px">11 eleven = 10 + 1 &nbsp; 12 twelve = 10 + 2 &nbsp; 13 thirteen = 10 + 3<br>14 fourteen = 10 + 4 &nbsp; 15 fifteen = 10 + 5 &nbsp; 16 sixteen = 10 + 6<br>17 seventeen = 10 + 7 &nbsp; 18 eighteen = 10 + 8 &nbsp; 19 nineteen = 10 + 9<br>20 twenty = 10 + 10</span>'),
   BX('Count to 20.',['1|2|3|4|5|6|7|8|9|10','11|12|13|14|15|16|17|18|19|20']),
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'Ten fingers make 10. Show 10 fingers, then a friend shows 4 more: 10 and 4 make 14.','Ten and some more'),
   NO('<b>Maths words</b><br><b>teen numbers</b>: 13 to 19 · <b>ten</b>: a full row of ten · <b>ones</b>: the extra ones<br><b>before</b>, <b>after</b>, <b>between</b> · <b>count back</b>: 20, 19, 18 …'),
   BK(['eleven','twelve','fifteen','twenty','ten','ones','before','after']),
   DR('Draw 15 dots: a row of 10 and 5 more.',90))]);

 /* ---- Topic 2: More and less ---- */
 mo(4,'Which Has More?',
  FP('B. Count. Write more or less.',[['red-apple','5 apples is {{more}} than 3 apples.'],['balloon','2 balloons is {{less}} than 6 balloons.'],['duck','7 ducks is {{more}} than 4 ducks.'],['cookie','1 biscuit is {{less}} than 5 biscuits.']]),
  CH('C. Circle the bigger number.',[['8 or 5',['8','5'],0],['3 or 9',['3','9'],1],['14 or 11',['14','11'],0],['12 or 17',['12','17'],1]]));
 mo(5,'One More, One Less',
  BX('B. One less, the number, one more.',['{{6}}|7|{{8}}','{{10}}|11|{{12}}','{{13}}|14|{{15}}','{{18}}|19|{{20}}']),
  WP('C. A grown-up reads. Write the answer.',['Zara has 6 bangles. Nani gives her one more. Now she has {{7}} bangles.','There are 12 birds on a wall. One flies away. Now there are {{11}} birds.','Bilal is 5. His brother is one year older. His brother is {{6}}.']));
 mo(6,'Biggest and Smallest',
  F('C. Put in order, smallest first.',['7, 2, 5 → {{2, 5, 7}}','13, 18, 10 → {{10, 13, 18}}','9, 15, 4 → {{4, 9, 15}}','20, 11, 16 → {{11, 16, 20}}'],2),
  CH('D. True or false? Circle.',[['9 is more than 6.',0],['12 is less than 8.',1],['20 is the biggest of 20, 2 and 12.',0],['3 is more than 13.',1]],TF),
  WP('E. Word problem.',['Ali has 8 kites, Sara has 12 and Hamza has 5. Who has the most? {{Sara}} Who has the fewest? {{Hamza}}']));
 addPages(S,'More and less',[
  pg('More and Less Warm-up ★','Start here if comparing is new. Line the shapes up to check.','Compare two small groups and find which has more.',
   CM('A. Circle the group with more.',[[3,1,'star'],[2,5,'heart'],[4,2,'circle']]),
   FP('B. Count. Write more or less.',[['mango','4 mangoes is {{more}} than 2.'],['egg','1 egg is {{less}} than 3.']]),
   F('C. One more.',['One more than 2 is {{3}}.','One more than 5 is {{6}}.','One more than 7 is {{8}}.'],3),
   CH('D. Circle the bigger number.',[['2 or 4',['2','4'],1],['6 or 3',['6','3'],0],['5 or 1',['5','1'],0]])),
  pg('More and Less Challenge ★★★','A grown-up reads each question. Think carefully.','Compare numbers to 20 and find how many more.',
   CH('A. True or false? Circle.',[['One less than 10 is 9.',0],['One more than 15 is 14.',1],['17 is less than 19.',0],['11 is more than 18.',1]],TF),
   F('B. How many more?',['7 is {{2}} more than 5.','10 is {{3}} more than 7.','6 is {{4}} more than 2.'],1),
   F('C. Think it through.',['I am one less than 20. I am {{19}}.','I am one more than 11. I am {{12}}.','I am two more than 8. I am {{10}}.'],1),
   F('D. Put in order, biggest first.',['6, 14, 9 → {{14, 9, 6}}','17, 3, 11 → {{17, 11, 3}}'],2),
   WP('E. Word problem.',['Sara has 9 sweets. Ali has 6 sweets. Sara has {{3}} more sweets than Ali.'])),
  pg('Topic Test: More and Less (1)','A grown-up reads each question and marks it out of 21.','Check comparing groups, one more and one less.',
   SC(21,11,17),
   CM('1. Circle the group with more. (3 marks)',[[7,4,'star'],[5,8,'circle'],[6,3,'heart']]),
   F('2. One more and one less. (6 marks)',['One more than 6 is {{7}}.','One less than 6 is {{5}}.','One more than 13 is {{14}}.','One less than 13 is {{12}}.','One more than 19 is {{20}}.','One less than 10 is {{9}}.'],2),
   CH('3. Circle the bigger number. (3 marks)',[['9 or 4',['9','4'],0],['15 or 18',['15','18'],1],['20 or 12',['20','12'],0]])),
  pg('Topic Test: More and Less (2)','Add up your marks from both pages.','Check biggest, smallest and order.',
   CH('4. Circle the smallest number. (3 marks)',[['',['7','3','9'],1],['',['14','16','11'],2],['',['2','12','20'],0]]),
   F('5. Put in order, smallest first. (2 marks)',['8, 3, 6 → {{3, 6, 8}}','17, 10, 14 → {{10, 14, 17}}'],2),
   WP('6. Word problems. (2 marks)',['Hamza has 4 cars. He gets one more. Now he has {{5}} cars.','There are 9 ducks. One swims away. Now there are {{8}} ducks.']),
   CH('7. True or false? Circle. (2 marks)',[['5 is less than 8.',0],['16 is more than 19.',1]],TF),
   DR('Draw 3 balls and 1 more. How many now?',80),
   HOW),
  pg('Word Mat: More and Less','Keep this mat on the table. Use the words when you compare.','Know the words more, less, biggest, smallest, one more and one less.',
   CN(['red-apple','red-apple','red-apple','red-apple','red-apple'],'5 apples and 2 apples: 5 is more, 2 is less. Line them up to check!','More and less'),
   CM('More: the group with more is circled.',[[6,3,'star']]),
   {t:'numline'},
   NO('<b>Maths words</b><br><b>more</b>: the bigger group · <b>less</b> or <b>fewer</b>: the smaller group<br><b>one more</b>: count on 1 (7 → 8) · <b>one less</b>: count back 1 (7 → 6)<br><b>biggest</b>: the most · <b>smallest</b>: the least · <b>same</b>: equal groups'),
   BK(['more','less','fewer','one more','one less','biggest','smallest','same']),
   DR('Draw a plate with more biscuits than this mat has words.',90))]);

 /* ---- Topic 3: Patterns ---- */
 mo(7,'What Comes Next?',
  CH('B. Which colour comes next? Circle.',[['red, blue, red, blue, red, ...',['blue','red'],0],['green, green, yellow, green, green, ...',['green','yellow'],1],['pink, white, pink, white, ...',['pink','white'],0]]),
  PT('C. What comes next? Draw it.',[[['square','tri','square','tri','square'],'tri'],[['circle','circle','star','circle','circle'],'star']]),
  F('D. Finish the pattern.',['clap, stamp, clap, stamp, {{clap}}','up, down, up, down, {{up}}'],2));
 mo(8,'Number Patterns',
  BX('B. Count on. Fill in.',['11|12|13|{{14}}|{{15}}','16|17|{{18}}|{{19}}|20']),
  BX('C. Count back. Fill in.',['10|9|8|{{7}}|{{6}}','20|19|{{18}}|{{17}}|16']),
  F('D. What comes next?',['1, 2, 1, 2, 1, {{2}}','5, 5, 6, 5, 5, {{6}}','3, 4, 3, 4, {{3}}','2, 4, 6, {{8}}'],2));
 mo(9,'Make a Pattern',
  CH('B. Circle what comes next.',[['spoon, fork, spoon, fork, ...',['spoon','fork'],0],['big, small, big, small, ...',['big','small'],0],['sun, moon, sun, moon, sun, ...',['sun','moon'],1]]),
  F('C. Finish the pattern.',['big, small, big, small, {{big}}','1, 1, 2, 1, 1, {{2}}','hop, hop, jump, hop, hop, {{jump}}','A, B, A, B, {{A}}'],2));
 addPages(S,'Patterns',[
  pg('Patterns Warm-up ★','Start here if patterns are new. Say the pattern out loud.','Continue an AB pattern with support.',
   PT('A. What comes next? Draw it.',[[['star','heart','star','heart','star'],'heart'],[['circle','square','circle','square','circle'],'square'],[['tri','star','tri','star','tri'],'star']]),
   CH('B. Which colour comes next? Circle.',[['red, blue, red, blue, ...',['red','green'],0],['yellow, green, yellow, ...',['green','blue'],0]]),
   F('C. Say it and finish it.',['clap, clap, clap, {{clap}}','1, 2, 1, 2, {{1}}'],2),
   CO('D. Colour: blue, red, blue, red.',[['square','blue'],['square','red'],['square','blue'],['square','red']])),
  pg('Patterns Challenge ★★★','A grown-up reads each question. Think carefully.','Find the rule in harder patterns and number patterns.',
   PT('A. What comes next? Draw it.',[[['circle','star','heart','circle','star'],'heart'],[['square','square','tri','tri','square'],'square']]),
   CH('B. True or false? Circle.',[['In 2, 4, 6, 8 the next number is 10.',0],['In red, blue, red, blue the next colour is blue.',1],['In 10, 20, 30 the next number is 40.',0]],TF),
   BX('C. Find the rule. Fill in.',['5|10|15|{{20}}|{{25}}','20|19|18|{{17}}|{{16}}','1|3|5|{{7}}|{{9}}']),
   F('D. Spot the mistake. Circle the wrong one and write the right one.',['circle, star, circle, star, star → the last one should be {{circle}}','2, 4, 6, 7, 10 → 7 should be {{8}}'],1)),
  pg('Topic Test: Patterns (1)','A grown-up reads each question and marks it out of 20.','Check shape and number patterns.',
   SC(20,10,16),
   PT('1. What comes next? Draw it. (4 marks)',[[['heart','circle','heart','circle','heart'],'circle'],[['star','star','square','star','star'],'square'],[['tri','circle','tri','circle','tri'],'circle'],[['square','heart','heart','square','heart'],'heart']]),
   BX('2. Number patterns. (6 marks)',['2|4|6|{{8}}|{{10}}','10|20|30|{{40}}|{{50}}','5|10|15|{{20}}|{{25}}']),
   NO('Tip: say each pattern out loud before you write. Listen for the part that repeats.')),
  pg('Topic Test: Patterns (2)','Add up your marks from both pages.','Check colour, action and number patterns.',
   CH('3. Which colour comes next? Circle. (3 marks)',[['red, yellow, red, yellow, ...',['red','yellow'],0],['blue, blue, green, blue, blue, ...',['blue','green'],1],['white, black, white, black, ...',['white','black'],0]]),
   F('4. What comes next? (3 marks)',['1, 2, 1, 2, 1, {{2}}','clap, stamp, clap, stamp, {{clap}}','3, 4, 5, 6, {{7}}'],1),
   CH('5. True or false? Circle. (2 marks)',[['In 1, 2, 3, 4 the next number is 5.',0],['In star, moon, star, moon the next is moon.',1]],TF),
   DR('6. Make your own pattern with two shapes. (2 marks)',90),
   HOW),
  pg('Word Mat: Patterns','Keep this mat on the table. Say each pattern out loud.','Know what a pattern is and how to find what comes next.',
   NO('<b>A pattern repeats.</b> Find the part that repeats, then say it again and again.'),
   PT('Shape pattern: circle, star, circle, star …',[[['circle','star','circle','star','circle'],'star']]),
   NO('<b>Number patterns</b><br><span style="font-size:20px">count in 2s: 2, 4, 6, 8, 10 &nbsp; count in 5s: 5, 10, 15, 20, 25<br>count in 10s: 10, 20, 30, 40, 50</span>'),
   NO('<b>Maths words</b><br><b>pattern</b>: things in an order that repeats · <b>repeat</b>: do it again<br><b>next</b>: what comes after · <b>rule</b>: how the pattern works'),
   BK(['pattern','repeat','next','rule','colour','shape','count in 2s']),
   CH('Which comes next?',[['clap, stamp, clap, stamp, ...',['clap','stamp'],0],['1, 2, 1, 2, ...',['1','2'],0]]),
   DR('Draw a pattern on a bead necklace.',100))]);

 /* ---- Topic 4: Adding to 10 ---- */
 mo(10,'Add the Shapes',
  PSUM('B. Count the shapes. Add.',[[3,2,'star'],[4,3,'circle'],[5,4,'heart'],[6,2,'square']]),
  F('C. Add.',['1 + 1 = {{2}}','3 + 3 = {{6}}','5 + 5 = {{10}}','2 + 7 = {{9}}'],4),
  WP('D. A grown-up reads. Write the answer.',['Ali has 2 red cars and 3 blue cars. How many cars? {{5}}','Zara has 4 bangles and 4 more. How many bangles? {{8}}']));
 mo(11,'Story Sums',
  FP('B. Look and add.',[['red-apple','3 apples and 4 apples make {{7}} apples.'],['balloon','5 balloons and 2 more make {{7}} balloons.'],['duck','6 ducks and 3 ducks make {{9}} ducks.'],['kite','4 kites and 4 kites make {{8}} kites.']]),
  PSUM('C. Count the shapes. Add.',[[2,5,'heart'],[7,1,'star'],[3,6,'circle']]),
  F('D. Add.',['4 + 2 = {{6}}','5 + 3 = {{8}}','1 + 9 = {{10}}'],3));
 mo(12,'Make 10',
  NO('<b>A. Fill in the missing number to make 10.</b>'),
  BOND([[10,6,4,2],[10,3,7,1],[10,8,2,2],[10,5,5,1]]),
  CH('B. Circle the pair that makes 10.',[['',['6 and 4','6 and 3'],0],['',['8 and 1','8 and 2'],1],['',['9 and 1','9 and 2'],0]]),
  WP('C. Word problems.',['There are 10 eggs in a tray. 7 are white. {{3}} are brown.','Sara has 4 pencils. How many more to make 10? {{6}}']));
 addPages(S,'Adding to 10',[
  pg('Adding to 10 Warm-up ★','Start here if adding is new. Count all the shapes, one by one.','Add two small groups by counting all.',
   PSUM('A. Count the shapes. Add.',[[1,2,'star'],[2,2,'heart'],[3,1,'circle'],[2,3,'square']]),
   FP('B. Look and add.',[['mango','2 mangoes and 1 mango make {{3}}.'],['egg','3 eggs and 2 eggs make {{5}}.']]),
   F('C. Add. Use your fingers.',['1 + 2 = {{3}}','2 + 2 = {{4}}','4 + 1 = {{5}}','3 + 2 = {{5}}'],4),
   WP('D. A grown-up reads. Write the answer.',['Ali has 2 kites. He gets 2 more. Now he has {{4}} kites.','There are 3 ducks and 1 more comes. Now there are {{4}} ducks.']),
   DR('E. Draw 2 apples and 3 apples. How many in all?',90)),
  pg('Adding to 10 Challenge ★★★','A grown-up reads each question. Think carefully.','Add within 10, find missing numbers and spot mistakes.',
   CH('A. True or false? Circle.',[['4 + 3 = 7',0],['5 + 4 = 8',1],['6 + 4 = 10',0],['2 + 5 = 9',1]],TF),
   F('B. Find the missing number.',['3 + {{4}} = 7','{{5}} + 4 = 9','6 + {{2}} = 8','{{1}} + 9 = 10'],2),
   F('C. Spot the mistake. Write the right answer.',['Ali says 6 + 3 = 8. It is {{9}}.','Sara says 7 + 2 = 10. It is {{9}}.'],1),
   F('D. Two ways to make 8.',['{{4}} + {{4}} = 8','{{5}} + {{3}} = 8'],2),
   WP('E. Word problem.',['Hamza has 3 kites. Bilal has 2 more than Hamza. How many kites do they have in all? {{8}}'])),
  pg('Topic Test: Adding to 10 (1)','A grown-up reads each question and marks it out of 24.','Check adding two groups within 10.',
   SC(24,12,19),
   PSUM('1. Count the shapes. Add. (4 marks)',[[3,3,'star'],[4,2,'heart'],[5,3,'circle'],[6,4,'square']]),
   F('2. Add. (6 marks)',['2 + 3 = {{5}}','4 + 4 = {{8}}','6 + 1 = {{7}}','5 + 4 = {{9}}','3 + 7 = {{10}}','2 + 6 = {{8}}'],3),
   NO('<b>3. Fill in the missing number. (3 marks)</b>'),
   BOND([[10,4,6,2],[10,9,1,1],[10,2,8,2]])),
  pg('Topic Test: Adding to 10 (2)','Add up your marks from both pages.','Check making 10 and adding stories.',
   F('4. Make 10. (4 marks)',['9 + {{1}} = 10','7 + {{3}} = 10','5 + {{5}} = 10','4 + {{6}} = 10'],4),
   WP('5. Word problems. (4 marks)',['Ammi has 4 eggs. She buys 3 more. Now she has {{7}} eggs.','There are 5 birds. 5 more come. Now there are {{10}} birds.','Ali has 6 marbles and 2 more. He has {{8}} marbles.','2 ducks and 7 ducks make {{9}} ducks.']),
   CH('6. Circle the pair that makes 10. (3 marks)',[['',['3 and 7','3 and 6'],0],['',['5 and 4','5 and 5'],1],['',['2 and 8','2 and 7'],0]]),
   NO('Tip: check each answer by counting on from the bigger number.'),
   HOW),
  pg('Word Mat: Adding to 10','Keep this mat on the table. Use it when you add.','Know the words add, plus, equals, make and the pairs that make 10.',
   CN(['red-apple','red-apple','red-apple','mango','mango'],'3 apples and 2 mangoes make 5 fruits. 3 + 2 = 5.','Adding'),
   NO('<b>Pairs that make 10</b><br><span style="font-size:20px">0 + 10 &nbsp; 1 + 9 &nbsp; 2 + 8 &nbsp; 3 + 7 &nbsp; 4 + 6 &nbsp; 5 + 5</span>'),
   {t:'numline'},
   NO('<b>Maths words</b><br><b>add</b>: put together · <b>plus</b> (+): and · <b>equals</b> (=): makes<br><b>in all</b> or <b>altogether</b>: how many when we put them together<br><b>count on</b>: start at the bigger number and count up'),
   BK(['add','plus','equals','make','in all','count on','total']),
   PSUM('Count with me.',[[4,3,'star']]),
   DR('Draw your own adding picture.',100))]);
});

/* D6: KG Maths topics 5 to 8 (Taking away, Shapes all around, Ordinal numbers, Counting in 2s, 5s and 10s).
   Same method as D5: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='kg-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SUB=(h,items)=>({t:'picsub',h,items});
 const PAIRS=(h,items)=>({t:'groups',h,items});

 /* ---- Topic 5: Taking away ---- */
 mo(13,'Take Away',
  SUB('B. Cross out. Write how many are left.',[[6,2,'star'],[5,3,'heart'],[8,4,'circle'],[7,1,'square']]),
  FP('C. Look and take away.',[['red-apple','5 apples. Eat 1. {{4}} are left.'],['balloon','6 balloons. 2 pop. {{4}} are left.'],['cookie','4 biscuits. Eat 3. {{1}} is left.'],['egg','7 eggs. Use 2. {{5}} are left.']]),
  F('D. Take away.',['9 − 3 = {{6}}','6 − 6 = {{0}}','10 − 2 = {{8}}','5 − 4 = {{1}}'],4));
 mo(14,'How Many Left?',
  SUB('B. Cross out. Write how many are left.',[[9,3,'heart'],[6,4,'star'],[10,5,'circle']]),
  WP('C. A grown-up reads. Write the answer.',['There are 10 mangoes on a tree. 4 fall down. {{6}} are left on the tree.','Hamza has 8 marbles. He loses 2. He has {{6}} marbles left.','There are 5 ducks in a pond. 5 swim away. {{0}} are left.']),
  DR('D. Draw 7 kites. Cross out 3. How many are left? ____',110));
 mo(15,'Add or Take Away?',
  F('B. Add or take away? Write + or − in the box.',['4 {{+}} 2 = 6','7 {{−}} 3 = 4','5 {{+}} 5 = 10','9 {{−}} 1 = 8','3 {{+}} 4 = 7','8 {{−}} 6 = 2'],3),
  WP('C. A grown-up reads. Write the answer.',['Sara has 3 dolls. She gets 2 more. Now she has {{5}} dolls.','There are 8 rotis. The family eats 5. {{3}} rotis are left.','6 birds sit on a tree. 3 more come. Now there are {{9}} birds.','Ali has 9 sweets. He gives 4 to Bilal. Ali has {{5}} sweets left.']),
  CH('D. True or false? Circle.',[['6 − 2 = 4',0],['5 + 3 = 9',1],['10 − 5 = 5',0]],TF));
 addPages(S,'Taking away',[
  pg('Taking Away Warm-up ★','Start here if taking away is new. Use real toys or beads.','Take away from a small group by crossing out.',
   SUB('A. Cross out. Write how many are left.',[[3,1,'star'],[4,2,'heart'],[5,1,'circle'],[4,3,'square']]),
   FP('B. Look and take away.',[['mango','3 mangoes. Eat 1. {{2}} are left.'],['duck','4 ducks. 2 swim away. {{2}} are left.']]),
   F('C. Take away. Use your fingers.',['3 − 1 = {{2}}','4 − 1 = {{3}}','5 − 2 = {{3}}','2 − 2 = {{0}}'],4),
   WP('D. A grown-up reads. Write the answer.',['Zara has 5 bangles. 1 breaks. She has {{4}} bangles left.']),
   DR('E. Draw 4 balls. Cross out 1. How many are left?',90)),
  pg('Taking Away Challenge ★★★','A grown-up reads each question. Think carefully.','Take away within 10, find missing numbers and spot mistakes.',
   CH('A. True or false? Circle.',[['8 − 3 = 5',0],['7 − 4 = 2',1],['10 − 10 = 0',0],['9 − 2 = 6',1]],TF),
   F('B. Find the missing number.',['7 − {{2}} = 5','10 − {{6}} = 4','{{9}} − 3 = 6','{{5}} − 5 = 0'],2),
   F('C. Spot the mistake. Write the right answer.',['Ali says 9 − 4 = 6. It is {{5}}.','Sara says 6 − 3 = 2. It is {{3}}.'],1),
   WP('D. Word problems.',['There are 10 children. 3 go home, then 2 more go home. {{5}} children are left.','Hamza had some sweets. He ate 2 and now has 6. He had {{8}} sweets at the start.'])),
  pg('Topic Test: Taking Away (1)','A grown-up reads each question and marks it out of 22.','Check taking away by crossing out.',
   SC(26,13,21),
   SUB('1. Cross out. Write how many are left. (4 marks)',[[5,2,'star'],[7,3,'heart'],[9,4,'circle'],[6,5,'square']]),
   F('2. Take away. (6 marks)',['4 − 2 = {{2}}','6 − 1 = {{5}}','8 − 5 = {{3}}','10 − 3 = {{7}}','7 − 7 = {{0}}','9 − 6 = {{3}}'],3),
   F('3. Write the missing number. (4 marks)',['8 − {{3}} = 5','{{6}} − 2 = 4','9 − {{9}} = 0','10 − {{1}} = 9'],4),
   WP('4. A grown-up reads. Write the answer. (2 marks)',['There are 9 buns. Ali eats 1. {{8}} buns are left.','6 frogs sit on a log. 3 jump off. {{3}} frogs are left.'])),
  pg('Topic Test: Taking Away (2)','Add up your marks from both pages.','Check take-away stories and add or take away.',
   WP('5. Word problems. (4 marks)',['There are 8 eggs. Ammi uses 3. {{5}} eggs are left.','6 kites fly. 2 come down. {{4}} kites are still flying.','Bilal has 10 crayons. He gives 4 away. He has {{6}} left.','5 cats sit on a wall. 1 jumps off. {{4}} cats are left.']),
   CH('6. Add or take away? Circle. (4 marks)',[['3 more friends come.',0],['2 biscuits are eaten.',1],['Abbu buys 5 more apples.',0],['4 birds fly away.',1]],['add','take away']),
   CH('7. True or false? Circle. (2 marks)',[['9 − 3 = 6',0],['5 − 2 = 4',1]],TF),
   HOW),
  pg('Word Mat: Taking Away','Keep this mat on the table. Use the words when you take away.','Know the words take away, minus, left and fewer.',
   CN(['cookie','cookie','cookie','cookie','cookie'],'5 biscuits. Eat 2. Count what is left: 3. We write 5 − 2 = 3.','Taking away'),
   SUB('Cross out and count what is left.',[[6,2,'star']]),
   {t:'numline'},
   NO('<b>Maths words</b><br><b>take away</b>: some go away · <b>minus</b> (−): take away<br><b>left</b>: how many are still there · <b>fewer</b>: not as many<br><b>count back</b>: start at the big number and count back · <b>zero</b> (0): none left'),
   NO('<b>Take-away facts</b>: <span style="font-size:19px">5 − 1 = 4 &nbsp; 6 − 2 = 4 &nbsp; 8 − 3 = 5 &nbsp; 10 − 4 = 6 &nbsp; 7 − 7 = 0</span>'),
   BK(['take away','minus','left','fewer','count back','zero','equals']),
   DR('Draw your own take-away picture.',90))]);

 /* ---- Topic 6: Shapes all around ---- */
 mo(16,'Name the Shape',
  CH('B. Circle the right name.',[['It is round. It has no corners.',['circle','square'],0],['It has 3 sides and 3 corners.',['triangle','square'],0],['It has 4 sides, all the same.',['square','triangle'],0],['It has 4 sides: 2 long and 2 short.',['rectangle','circle'],0]]),
  DR('C. Draw a circle, a square and a triangle.',110));
 mo(17,'Shapes at Home',
  CP('B. What shape is it? Circle.',[['pizza','a pizza',['circle','square'],0],['door','a door',['rectangle','triangle'],0],['window','a window',['square','circle'],0],['coin','a coin',['circle','triangle'],0]]),
  F('C. Name one thing at home that is …',['a circle: {{a plate}}','a square: {{a tile}}','a triangle: {{a samosa}}','a rectangle: {{a book}}'],2),
  DR('D. Draw something round you can find in your kitchen.',110));
 mo(18,'Count the Sides',
  F('B. How many corners?',['A triangle has {{3}} corners.','A square has {{4}} corners.','A rectangle has {{4}} corners.','A circle has {{0}} corners.'],2),
  CH('C. True or false? Circle.',[['A circle has 2 sides.',1],['A triangle has 3 corners.',0],['A square has 4 sides.',0]],TF));
 addPages(S,'Shapes all around',[
  pg('Shapes Warm-up ★','Start here if shape names are new. Trace each shape with a finger first.','Name and trace a circle, square and triangle.',
   TS('A. Trace the shapes.',['circle','square','tri','circle']),
   SP('B. Circle the shape that matches the name.',[['circle',['circle','square'],0],['square',['tri','square'],1],['triangle',['tri','circle'],0]]),
   CO('C. Colour: circle yellow, square red, triangle green.',[['circle','yellow'],['square','red'],['tri','green']])),
  pg('Shapes Challenge ★★★','A grown-up reads each question. Think carefully.','Use sides and corners to name shapes and solve shape puzzles.',
   CH('A. True or false? Circle.',[['A rectangle has 4 corners.',0],['A triangle has 4 sides.',1],['A circle has no corners.',0],['A square has 3 sides.',1]],TF),
   F('B. Who am I?',['I have 3 sides and 3 corners. I am a {{triangle}}.','I am round. I roll. I am a {{circle}}.','I have 4 sides, 2 long and 2 short. I am a {{rectangle}}.'],1),
   F('C. Count the sides.',['2 triangles have {{6}} sides in all.','2 squares have {{8}} sides in all.'],1),
   F('D. Spot the mistake. Write the right word.',['Sara says a samosa is a square. It is a {{triangle}}.','Ali says a roti is a triangle. It is a {{circle}}.'],1),
   DR('E. Draw a robot using circles, squares and triangles.',100)),
  pg('Topic Test: Shapes (1)','A grown-up reads each question and marks it out of 20.','Check naming flat shapes.',
   SC(24,12,19),
   SP('1. Circle the shape that matches the name. (4 marks)',[['square',['circle','square','tri'],1],['triangle',['tri','star','circle'],0],['circle',['square','heart','circle'],2],['star',['tri','star','square'],1]]),
   CO('2. Colour: circle blue, square red, triangle yellow. (3 marks)',[['circle','blue'],['square','red'],['tri','yellow']]),
   CP('3. What shape is it? Circle. (3 marks)',[['pizza','a pizza',['circle','square'],0],['door','a door',['rectangle','triangle'],0],['coin','a coin',['circle','square'],0]])),
  pg('Topic Test: Shapes (2)','Add up your marks from both pages.','Check sides, corners and shapes around us.',
   F('4. Sides and corners. (6 marks)',['A triangle has {{3}} sides and {{3}} corners.','A square has {{4}} sides and {{4}} corners.','A circle has {{0}} corners.','A rectangle has {{4}} sides.'],1),
   CH('5. True or false? Circle. (4 marks)',[['A circle is round.',0],['A triangle has 4 corners.',1],['A door is a rectangle.',0],['A square has 3 sides.',1]],TF),
   F('6. Name it. (2 marks)',['A roti is a {{circle}}.','A samosa is a {{triangle}}.'],2),
   DR('7. Draw a house with a square and a triangle. (2 marks)',110),
   HOW),
  pg('Word Mat: Shapes','Keep this mat on the table. Point and say each shape.','Know the names, sides and corners of flat shapes.',
   NO('<b>Shape facts</b><br><span style="font-size:19px"><b>circle</b>: round, 0 corners &nbsp; <b>triangle</b>: 3 sides, 3 corners<br><b>square</b>: 4 sides all the same, 4 corners &nbsp; <b>rectangle</b>: 4 sides (2 long, 2 short), 4 corners</span>'),
   CN(['pizza','coin','window','door'],'Shapes are all around us: a pizza and a coin are circles, a window is a square, a door is a rectangle and a samosa is a triangle.','Shapes around us'),
   NO('<b>Maths words</b><br><b>side</b>: a straight edge · <b>corner</b>: where two sides meet<br><b>round</b>: no corners · <b>flat shape</b>: a shape we can draw on paper'),
   CH('Point and say.',[['a plate',['circle','square'],0],['a samosa',['triangle','square'],0],['a book',['rectangle','circle'],0]]),
   BK(['circle','square','triangle','rectangle','star','side','corner','round']),
   DR('Draw a picture using only shapes.',90))]);

 /* ---- Topic 7: Ordinal numbers ---- */
 mo(19,'1st to 5th',
  CY('B. The animals are in a line. Read the places.',[['rabbit','1st'],['duck','2nd'],['cat','3rd'],['dog','4th'],['frog','5th']]),
  CH('C. Look at the line above. Circle.',[['Who is 1st?',['rabbit','dog'],0],['Who is 3rd?',['duck','cat'],1],['Who is 5th?',['frog','rabbit'],0],['What place is the dog?',['4th','2nd'],0],['What place is the duck?',['2nd','5th'],0]]),
  F('D. Write the place.',['one → {{1st}}','two → {{2nd}}','three → {{3rd}}','four → {{4th}}','five → {{5th}}'],3));
 mo(20,'The Race',
  CY('B. A race. Who came in which place?',[['sports-medal','1st Hira'],['person-running','2nd Omar'],['person-running','3rd Sana'],['person-running','4th Bilal']]),
  CH('C. Circle.',[['Who was 2nd?',['Omar','Hira'],0],['Who was last?',['Bilal','Sana'],0],['Who came just after Hira?',['Omar','Sana'],0]]),
  F('D. Finish the sentence.',['Sana came {{3rd}}.','Hira won. She came {{1st}}.','Bilal came after Sana. He came {{4th}}.'],1));
 mo(21,'Days in Order',
  F('B. Write the next day.',['The 4th day is {{Thursday}}.','The 5th day is {{Friday}}.'],1),
  BX('C. Fill in the days of the school week.',['Monday|{{Tuesday}}|Wednesday|{{Thursday}}|Friday']),
  CH('D. Circle the right place.',[['Monday is the … day of the school week.',['1st','3rd'],0],['Wednesday is the … day.',['2nd','3rd'],1],['Friday is the … day.',['5th','4th'],0],['Tuesday is the … day.',['2nd','1st'],0]]),
  WP('E. A grown-up reads. Write the answer.',['Zara reads a book on the 1st day of the school week. That day is {{Monday}}.']));
 addPages(S,'Ordinal numbers',[
  pg('Ordinal Numbers Warm-up ★','Start here if 1st, 2nd and 3rd are new. Line up three toys and say the places.','Use 1st, 2nd and 3rd for position.',
   CY('A. Point and say: 1st, 2nd, 3rd.',[['duck','1st'],['hatching-chick','2nd'],['chicken','3rd']]),
   CH('B. Look at the line above. Circle.',[['Who is 1st?',['duck','chicken'],0],['Who is 3rd?',['chicken','hatching chick'],0],['Who is 2nd?',['hatching chick','duck'],0]]),
   CO('C. Colour the 1st circle red, the 2nd yellow and the 3rd blue.',[['circle','red'],['circle','yellow'],['circle','blue']]),
   MA('D. Match the word to the place.',['first','second','third'],['1st','2nd','3rd'])),
  pg('Ordinal Numbers Challenge ★★★','A grown-up reads each question. Think carefully.','Use ordinal numbers to 10th and solve position puzzles.',
   CY('A. Ten children in a line.',[['person-running','1st'],['person-running','2nd'],['person-running','3rd'],['person-running','4th'],['person-running','5th'],['person-running','6th'],['person-running','7th'],['person-running','8th'],['person-running','9th'],['person-running','10th']]),
   CH('B. True or false? Circle.',[['2nd comes just after 1st.',0],['The 5th day of the school week is Monday.',1],['10th is the last place in a line of 10.',0],['3rd comes before 2nd.',1]],TF),
   F('C. Think it through.',['Ali is 3rd. Sara is just behind him. Sara is {{4th}}.','There are 5 cars. The red car is last. It is {{5th}}.','Hamza is 6th. Who is just in front? The {{5th}} child.'],1)),
  pg('Topic Test: Ordinal Numbers (1)','A grown-up reads each question and marks it out of 20.','Check the words and places 1st to 5th.',
   SC(20,10,16),
   MA('1. Match the word to the place. (5 marks)',['first','second','third','fourth','fifth'],['1st','2nd','3rd','4th','5th']),
   CY('Look at the line.',[['cat','1st'],['dog','2nd'],['rabbit','3rd'],['frog','4th'],['duck','5th']]),
   CH('2. Look at the line. Circle. (3 marks)',[['Who is 2nd?',['dog','frog'],0],['Who is 5th?',['duck','cat'],0],['What place is the rabbit?',['3rd','1st'],0]])),
  pg('Topic Test: Ordinal Numbers (2)','Add up your marks from both pages.','Check places in races, lines and days.',
   CH('3. Look at the letters A B C D E. Circle. (4 marks)',[['Which letter is 1st?',['A','E'],0],['Which letter is 3rd?',['B','C'],1],['Which letter is 5th?',['E','D'],0],['What place is D?',['4th','2nd'],0]]),
   F('4. Days of the school week. (3 marks)',['The 1st day is {{Monday}}.','The 3rd day is {{Wednesday}}.','The 5th day is {{Friday}}.'],3),
   WP('5. A grown-up reads. Write the answer. (3 marks)',['In a race Sara was 1st, Ali was 2nd and Zara was 3rd. Who won? {{Sara}}','Who came 3rd? {{Zara}}','What place was Ali? {{2nd}}']),
   CH('6. True or false? Circle. (2 marks)',[['4th comes after 3rd.',0],['1st is the last place.',1]],TF),
   HOW),
  pg('Word Mat: Ordinal Numbers','Keep this mat on the table. Say the places in order.','Know the words for places in a line.',
   CY('Places in a line',[['sports-medal','1st first'],['person-running','2nd second'],['person-running','3rd third'],['person-running','4th fourth'],['person-running','5th fifth']]),
   NO('<b>Number and place</b><br><span style="font-size:19px">1 → 1st first &nbsp; 2 → 2nd second &nbsp; 3 → 3rd third &nbsp; 4 → 4th fourth &nbsp; 5 → 5th fifth<br>6 → 6th sixth &nbsp; 7 → 7th seventh &nbsp; 8 → 8th eighth &nbsp; 9 → 9th ninth &nbsp; 10 → 10th tenth</span>'),
   NO('<b>Days of the school week</b><br>1st Monday · 2nd Tuesday · 3rd Wednesday · 4th Thursday · 5th Friday'),
   NO('<b>Maths words</b><br><b>first</b>: at the front · <b>last</b>: at the end · <b>next</b>: just after<br><b>before</b>: in front of · <b>after</b>: behind · <b>place</b>: where you are in a line'),
   BK(['first','second','third','fourth','fifth','last','next','place']),
   DR('Draw 3 cars in a race. Write 1st, 2nd and 3rd.',90))]);

 /* ---- Topic 8: Counting in 2s, 5s and 10s ---- */
 mo(22,'Count in 2s',
  PAIRS('B. Count the pairs in 2s.',[2,3,4,5]),
  FP('C. Count in 2s.',[['socks','3 pairs of socks: 2, 4, {{6}} socks.'],['eye','4 children: 2, 4, 6, {{8}} eyes.'],['running-shoe','5 pairs of shoes: {{10}} shoes.'],['gloves','2 pairs of gloves: {{4}} gloves.']]),
  BX('D. Count in 2s. Fill in.',['0|2|{{4}}|6|{{8}}|10','10|{{12}}|14|{{16}}|18|{{20}}']),
  WP('E. A grown-up reads. Write the answer.',['There are 6 children. Each has 2 hands. Count in 2s: {{12}} hands.']));
 mo(23,'Count in 10s',
  FP('B. Count in 10s.',[['hand-with-fingers-splayed','2 children hold up both hands: 10, {{20}} fingers.'],['coin','3 coins of 10 rupees: 10, 20, {{30}} rupees.'],['egg','4 boxes of 10 eggs: {{40}} eggs.'],['pencil','5 boxes of 10 pencils: {{50}} pencils.']]),
  BX('C. Count back in 10s. Fill in.',['100|90|{{80}}|70|{{60}}','50|{{40}}|30|{{20}}|10']),
  F('D. What comes next?',['10, 20, 30, {{40}}','40, 50, 60, {{70}}','70, 80, 90, {{100}}','30, 40, {{50}}, 60'],2),
  WP('E. A grown-up reads. Write the answer.',['Ammi has 6 notes of 10 rupees. Count in 10s: she has {{60}} rupees.']));
 mo(24,'Count in 5s',
  FP('B. Count in 5s.',[['hand-with-fingers-splayed','2 hands: 5, {{10}} fingers.'],['hand-with-fingers-splayed','3 hands: 5, 10, {{15}} fingers.'],['footprints','4 feet: {{20}} toes.'],['coin','5 coins of 5 rupees: {{25}} rupees.']]),
  BX('C. Count back in 5s. Fill in.',['50|45|{{40}}|35|{{30}}','25|{{20}}|15|{{10}}|5']),
  F('D. What comes next?',['5, 10, 15, {{20}}','25, 30, 35, {{40}}','40, 45, {{50}}'],3),
  CH('E. True or false? Circle.',[['When we count in 5s we say 5, 10, 15.',0],['20 comes after 15 when we count in 5s.',0],['When we count in 5s we say 12.',1]],TF));
 addPages(S,'Counting in 2s, 5s and 10s',[
  pg('Counting in 2s, 5s and 10s Warm-up ★','Start here if skip counting is new. Clap on every number you say.','Count in 2s to 10 and in 10s to 50 with support.',
   PAIRS('A. Count the pairs in 2s.',[1,2,3]),
   BX('B. Count in 2s. Fill in.',['2|{{4}}|6|{{8}}|10']),
   FP('C. Count in 2s.',[['socks','2 pairs of socks: 2, {{4}} socks.'],['eye','3 children: 2, 4, {{6}} eyes.']]),
   BX('D. Count in 10s. Fill in.',['10|{{20}}|30|{{40}}|50']),
   WP('E. A grown-up reads. Write the answer.',['Ammi has 2 notes of 10 rupees. Count in 10s: she has {{20}} rupees.']),
   DR('F. Draw 3 pairs of shoes. Count them in 2s.',90)),
  pg('Counting in 2s, 5s and 10s Challenge ★★★','A grown-up reads each question. Think carefully.','Find the counting rule, spot mistakes and solve skip counting problems.',
   CH('A. Count in 2s, 5s or 10s? Circle.',[['10, 20, 30, 40',['2s','5s','10s'],2],['2, 4, 6, 8',['2s','5s','10s'],0],['5, 10, 15, 20',['2s','5s','10s'],1]]),
   F('B. Spot the mistake. Write the right number.',['2, 4, 6, 7, 10: 7 should be {{8}}','10, 20, 30, 50: 50 should be {{40}}','5, 10, 15, 25: 25 should be {{20}}'],1),
   BX('C. Fill in.',['14|16|{{18}}|{{20}}','35|40|{{45}}|{{50}}','60|70|{{80}}|{{90}}']),
   WP('D. Word problems.',['There are 7 children. How many hands? Count in 2s: {{14}}','Abbu has 8 notes of 10 rupees. He has {{80}} rupees.','4 children hold up one hand each. Count in 5s: {{20}} fingers.'])),
  pg('Topic Test: Counting in 2s, 5s and 10s (1)','A grown-up reads each question and marks it out of 24.','Check counting in 2s, 5s and 10s.',
   SC(26,13,21),
   BX('1. Count in 2s. (4 marks)',['2|4|{{6}}|8|{{10}}','12|{{14}}|16|{{18}}|20']),
   BX('2. Count in 5s. (4 marks)',['5|{{10}}|15|{{20}}|25','30|35|{{40}}|45|{{50}}']),
   BX('3. Count in 10s. (4 marks)',['10|20|{{30}}|40|{{50}}','60|{{70}}|80|{{90}}|100']),
   PAIRS('4. Count the pairs in 2s. (2 marks)',[3,4])),
  pg('Topic Test: Counting in 2s, 5s and 10s (2)','Add up your marks from both pages.','Check skip counting in stories.',
   FP('5. Count. (4 marks)',[['socks','4 pairs of socks: {{8}} socks.'],['hand-with-fingers-splayed','2 hands: {{10}} fingers.'],['coin','3 coins of 10 rupees: {{30}} rupees.'],['eye','5 children: {{10}} eyes.']]),
   F('6. What comes next? (3 marks)',['20, 30, 40, {{50}}','6, 8, 10, {{12}}','15, 20, 25, {{30}}'],3),
   CH('7. True or false? Circle. (3 marks)',[['10, 20, 30 is counting in 10s.',0],['2, 4, 5, 6 is counting in 2s.',1],['5, 10, 15 is counting in 5s.',0]],TF),
   WP('8. Word problems. (2 marks)',['There are 4 children. Count their eyes in 2s: {{8}} eyes.','Abbu has 5 notes of 10 rupees: {{50}} rupees.']),
   HOW),
  pg('Word Mat: Counting in 2s, 5s and 10s','Keep this mat on the table. Count out loud and clap.','Know the counting patterns for 2s, 5s and 10s.',
   NO('<b>Count in 2s</b>: <span style="font-size:20px">2, 4, 6, 8, 10, 12, 14, 16, 18, 20</span>'),
   NO('<b>Count in 5s</b>: <span style="font-size:20px">5, 10, 15, 20, 25, 30, 35, 40, 45, 50</span>'),
   NO('<b>Count in 10s</b>: <span style="font-size:20px">10, 20, 30, 40, 50, 60, 70, 80, 90, 100</span>'),
   CN(['socks','hand-with-fingers-splayed','coin'],'Socks come in 2s. A hand has 5 fingers. A coin can be 10 rupees. Counting in groups is quicker than counting in ones!','Counting in groups'),
   NO('<b>Maths words</b><br><b>pair</b>: 2 things that go together · <b>skip count</b>: jump to every 2nd, 5th or 10th number<br><b>count on</b>: go up · <b>count back</b>: go down'),
   BK(['pair','count in 2s','count in 5s','count in 10s','skip count','pattern']),
   DR('Draw 5 hands. Count the fingers in 5s.',90))]);
});

/* D7: KG Maths topics 9 to 12 (Coins and notes, Time words, Numbers to 50, Number bonds to 10).
   Same method as D5 and D6: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='kg-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const BOND=items=>({t:'bond',items});
 const PSUM=(h,items)=>({t:'picsum',h,items});

 /* ---- Topic 9: Coins and notes ---- */
 mo(25,'Know the Coins',
  CN(['coin','coin','coin'],'Pakistan has coins of 1, 2, 5 and 10 rupees. Notes are paper money: 10, 20, 50, 100 rupees and more. Look at the number to know what it is worth.','Coins and notes'),
  CH('B. Coin or note? Circle.',[['Rs 1',['coin','note'],0],['Rs 50',['coin','note'],1],['Rs 2',['coin','note'],0],['Rs 100',['coin','note'],1]]),
  F('C. Write the value of the note.',['the 20 rupee note: Rs {{20}}','the 50 rupee note: Rs {{50}}','the 100 rupee note: Rs {{100}}','the 10 rupee note: Rs {{10}}'],4),
  MA('D. Match the words to the money.',['one rupee','two rupees','five rupees','ten rupees'],['Rs 1','Rs 2','Rs 5','Rs 10']));
 mo(26,'Which Is More?',
  CH('B. Circle the one worth less.',[['',['Rs 5','Rs 1'],1],['',['Rs 10','Rs 2'],1],['',['Rs 20','Rs 50'],0],['',['Rs 100','Rs 10'],1]]),
  F('C. Write more or less.',['Rs 10 is {{more}} than Rs 5.','Rs 2 is {{less}} than Rs 5.','Rs 50 is {{more}} than Rs 20.','Rs 1 is {{less}} than Rs 2.'],2),
  F('D. Put in order, smallest first.',['Rs 5, Rs 1, Rs 2 → {{Rs 1, Rs 2, Rs 5}}','Rs 50, Rs 10, Rs 20 → {{Rs 10, Rs 20, Rs 50}}'],1),
  WP('E. A grown-up reads. Write the answer.',['Ali has a Rs 5 coin. Sara has a Rs 2 coin. Who has more money? {{Ali}}','A toy costs Rs 10. Hamza has Rs 5. Does he have enough? {{no}}']));
 mo(27,'Add the Coins',
  F('B. How much in all?',['Rs 10 + Rs 5 = Rs {{15}}','Rs 2 + Rs 1 = Rs {{3}}','Rs 10 + Rs 10 = Rs {{20}}','Rs 5 + Rs 1 = Rs {{6}}','Rs 2 + Rs 2 + Rs 1 = Rs {{5}}','Rs 5 + Rs 2 + Rs 2 = Rs {{9}}'],2),
  FP('C. Play shop. How much for both?',[['candy','a sweet Rs 2 and a sweet Rs 2: Rs {{4}}'],['balloon','a balloon Rs 5 and a sweet Rs 2: Rs {{7}}'],['pencil','a pencil Rs 5 and a pencil Rs 5: Rs {{10}}'],['lollipop','a lollipop Rs 3 and a sweet Rs 2: Rs {{5}}']]),
  WP('D. A grown-up reads. Write the answer.',['Hamza has a Rs 5 coin and a Rs 2 coin. He has Rs {{7}}.','Zara has two Rs 10 notes. She has Rs {{20}}.','Bilal has Rs 10. He spends Rs 5. He has Rs {{5}} left.']),
  DR('E. Draw coins that make Rs 8.',100));
 addPages(S,'Coins and notes',[
  pg('Coins and Notes Warm-up ★','Start here if money is new. Look at real coins with a grown-up.','Know the coins Rs 1, 2, 5 and 10 and add two small coins.',
   FP('A. Write the value of each coin.',[['coin','This coin says 1. It is Rs {{1}}.'],['coin','This coin says 2. It is Rs {{2}}.'],['coin','This coin says 5. It is Rs {{5}}.'],['coin','This coin says 10. It is Rs {{10}}.']]),
   CH('B. Circle the one worth more.',[['',['Rs 1','Rs 2'],1],['',['Rs 5','Rs 2'],0],['',['Rs 1','Rs 5'],1]]),
   F('C. Add the coins.',['Rs 1 + Rs 1 = Rs {{2}}','Rs 2 + Rs 1 = Rs {{3}}','Rs 2 + Rs 2 = Rs {{4}}'],3),
   WP('D. A grown-up reads. Write the answer.',['Ali has a Rs 1 coin and another Rs 1 coin. He has Rs {{2}}.']),
   DR('E. Draw a piggy bank with 3 coins inside.',90)),
  pg('Coins and Notes Challenge ★★★','A grown-up reads each question. Think carefully.','Make amounts in different ways, find change and spot mistakes.',
   CH('A. True or false? Circle.',[['Rs 5 is worth more than Rs 2.',0],['Two Rs 5 coins make Rs 10.',0],['Rs 1 + Rs 2 = Rs 4',1],['Rs 50 is less than Rs 20.',1]],TF),
   F('B. Two ways to make Rs 10.',['Rs 5 + Rs {{5}} = Rs 10','Rs 2 + Rs 2 + Rs 2 + Rs 2 + Rs {{2}} = Rs 10'],1),
   F('C. Spot the mistake. Write the right answer.',['Sara says Rs 5 + Rs 2 = Rs 8. It is Rs {{7}}.','Ali says Rs 10 + Rs 5 = Rs 20. It is Rs {{15}}.'],1),
   WP('D. Word problems.',['A toy car costs Rs 10. Hamza pays with a Rs 20 note. He gets Rs {{10}} back.','Sara has Rs 5. A sweet costs Rs 2. She buys 2 sweets. She has Rs {{1}} left.','Bilal has three Rs 5 coins. He has Rs {{15}}.']),
   DR('E. Draw the fewest coins that make Rs 7.',70)),
  pg('Topic Test: Coins and Notes (1)','A grown-up reads each question and marks it out of 23.','Check knowing coins and notes and comparing them.',
   SC(23,12,19),
   F('1. Write the value. (4 marks)',['the 1 rupee coin: Rs {{1}}','the 5 rupee coin: Rs {{5}}','the 20 rupee note: Rs {{20}}','the 100 rupee note: Rs {{100}}'],2),
   CH('2. Coin or note? Circle. (4 marks)',[['Rs 2',['coin','note'],0],['Rs 20',['coin','note'],1],['Rs 1',['coin','note'],0],['Rs 50',['coin','note'],1]]),
   CH('3. Circle the one worth more. (4 marks)',[['',['Rs 2','Rs 5'],1],['',['Rs 10','Rs 1'],0],['',['Rs 20','Rs 50'],1],['',['Rs 100','Rs 10'],0]]),
   NO('Tip: a coin is round metal money and a note is paper money. Look at the number to see what it is worth.')),
  pg('Topic Test: Coins and Notes (2)','Add up your marks from both pages.','Check adding coins and money stories.',
   F('4. How much in all? (4 marks)',['Rs 2 + Rs 2 = Rs {{4}}','Rs 5 + Rs 1 = Rs {{6}}','Rs 5 + Rs 5 = Rs {{10}}','Rs 10 + Rs 2 = Rs {{12}}'],2),
   WP('5. A grown-up reads. Write the answer. (3 marks)',['Ali has a Rs 5 coin and a Rs 1 coin. He has Rs {{6}}.','A sweet costs Rs 2. Sara buys 2 sweets. She pays Rs {{4}}.','Hamza has Rs 10. He spends Rs 2. He has Rs {{8}} left.']),
   CH('6. True or false? Circle. (2 marks)',[['Rs 10 is more than Rs 5.',0],['Rs 2 + Rs 2 = Rs 5',1]],TF),
   DR('7. Draw coins that make Rs 6. (2 marks)',90),
   HOW),
  pg('Word Mat: Coins and Notes','Keep this mat on the table. Point and say each amount.','Know Pakistani coins and notes and the words for money.',
   NO('<b>Coins</b>: <span style="font-size:20px">Rs 1 &nbsp; Rs 2 &nbsp; Rs 5 &nbsp; Rs 10</span><br><b>Notes</b>: <span style="font-size:20px">Rs 10 &nbsp; Rs 20 &nbsp; Rs 50 &nbsp; Rs 100 &nbsp; Rs 500 &nbsp; Rs 1000</span>'),
   CN(['coin','money-bag','shopping-bags'],'We use coins and notes to buy things at a shop. Rs means rupees. A bigger coin is not always worth more: look at the number.','Money'),
   NO('<b>Ways to make Rs 10</b><br><span style="font-size:19px">Rs 5 + Rs 5 &nbsp; Rs 5 + Rs 2 + Rs 2 + Rs 1 &nbsp; one Rs 10 coin &nbsp; one Rs 10 note</span>'),
   NO('<b>Maths words</b><br><b>coin</b>: round metal money · <b>note</b>: paper money · <b>rupee</b> (Rs): money in Pakistan<br><b>cost</b>: how much we pay · <b>pay</b>: give money · <b>change</b>: money we get back · <b>worth</b>: how much it is'),
   CH('Which is worth more? Point and say.',[['',['Rs 5','Rs 10'],1],['',['Rs 50','Rs 20'],0]]),
   BK(['coin','note','rupee','cost','pay','change','spend','save']),
   DR('Draw your own shop with prices.',90))]);

 /* ---- Topic 10: Time words ---- */
 mo(28,'Morning, Afternoon, Night',
  CY('B. A day in order.',[['sunrise','morning'],['sun','afternoon'],['sunset','evening'],['crescent-moon','night']]),
  F('C. Fill in: morning, afternoon or night.',['The sun comes up in the {{morning}}.','We see the moon at {{night}}.','We eat lunch in the {{afternoon}}.','We go to bed at {{night}}.'],1),
  CH('D. True or false? Circle.',[['We eat breakfast at night.',1],['We wake up in the morning.',0],['It is dark at night.',0]],TF));
 mo(29,'Days of the Week',
  NO('<b>The 7 days of the week</b><br><span style="font-size:20px">Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</span>'),
  F('B. Write the day after.',['After Monday comes {{Tuesday}}.','After Wednesday comes {{Thursday}}.','After Saturday comes {{Sunday}}.','After Sunday comes {{Monday}}.'],2),
  F('C. Write the day before.',['Before Tuesday comes {{Monday}}.','Before Friday comes {{Thursday}}.','Before Sunday comes {{Saturday}}.'],1),
  F('D. Think about it.',['There are {{7}} days in a week.','The day after today is called {{tomorrow}}.','The day before today is called {{yesterday}}.'],1),
  WP('E. A grown-up reads. Write the answer.',['If today is Monday, tomorrow is {{Tuesday}}.','If today is Thursday, yesterday was {{Wednesday}}.']));
 mo(30,"O'Clock",
  CN(['alarm-clock'],"A clock has a short hand and a long hand. The short hand shows the hour. When the long hand points to 12, it is o'clock.","O'clock"),
  CL('B. What time is it?',[[1,0],[6,0],[10,0]]),
  F('C. Fill in.',["At 7 o'clock the long hand points to {{12}} and the short hand points to {{7}}."],1));
 addPages(S,'Time words',[
  pg('Time Words Warm-up ★','Start here if time words are new. Talk about your own day.','Use morning and night, and name the days of the week.',
   CY('A. Point and say.',[['sunrise','morning'],['crescent-moon','night']]),
   CH('B. Morning or night? Circle.',[['wake up',['morning','night'],0],['sleep in bed',['morning','night'],1],['see the stars',['morning','night'],1]]),
   BX('C. Fill in the days.',['Monday|{{Tuesday}}|Wednesday|{{Thursday}}','Friday|{{Saturday}}|Sunday']),
   CL('D. Say the time with a grown-up.',[[2,0],[5,0],[9,0]])),
  pg('Time Words Challenge ★★★','A grown-up reads each question. Think carefully.','Order the days, use yesterday and tomorrow, and read o\'clock and half past.',
   CH('A. True or false? Circle.',[['There are 7 days in a week.',0],['Friday comes just after Saturday.',1],['At 3 o\'clock the long hand points to 12.',0]],TF),
   F('B. Think it through.',['Today is Tuesday. Tomorrow is {{Wednesday}}.','Today is Sunday. Yesterday was {{Saturday}}.','Today is Friday. The day after tomorrow is {{Sunday}}.'],1),
   NO('<b>Half past</b>: when the long hand points to 6, it is half past. The short hand is just past the hour.'),
   CL('C. What time is it?',[[4,0],[6,30],[11,0]]),
   WP('D. Word problems.',["Ali goes to bed at 8 o'clock. Sara goes 1 hour later. Sara goes at {{9}} o'clock."])),
  pg('Topic Test: Time Words (1)','A grown-up reads each question and marks it out of 21.','Check times of day and days of the week.',
   SC(21,11,17),
   CH('1. Morning, afternoon or night? Circle. (4 marks)',[['wake up',0],['see the moon',2],['come home from school',1],['go to sleep',2]],['morning','afternoon','night']),
   BX('2. Fill in the days. (4 marks)',['Monday|{{Tuesday}}|Wednesday|{{Thursday}}','{{Friday}}|Saturday|{{Sunday}}']),
   F('3. Fill in. (4 marks)',['There are {{7}} days in a week.','The day after Friday is {{Saturday}}.','The day before Monday is {{Sunday}}.','We eat lunch in the {{afternoon}}.'],1),
   NO('Tip: say the days of the week like a song before you start.')),
  pg('Topic Test: Time Words (2)','Add up your marks from both pages.','Check reading o\'clock times.',
   CL('4. What time is it? (3 marks)',[[3,0],[7,0],[12,0]]),
   F('5. Fill in. (2 marks)',["At 5 o'clock the short hand points to {{5}}.","At o'clock the long hand points to {{12}}."],1),
   WP('6. A grown-up reads. Write the answer. (2 marks)',['Today is Wednesday. Tomorrow is {{Thursday}}.',"School starts at 8 o'clock. One hour later it is {{9}} o'clock."]),
   DR("7. Draw a clock showing 6 o'clock. (2 marks)",80),
   HOW),
  pg('Word Mat: Time Words','Keep this mat on the table. Use the words when you talk about your day.','Know the words for parts of the day, the days of the week and o\'clock.',
   CY('Parts of the day',[['sunrise','morning'],['sun','afternoon'],['sunset','evening'],['crescent-moon','night']]),
   NO('<b>Days of the week</b><br><span style="font-size:19px">1 Monday · 2 Tuesday · 3 Wednesday · 4 Thursday · 5 Friday · 6 Saturday · 7 Sunday</span>'),
   CL('O\'clock times',[[3,0],[9,0],[12,0]]),
   NO("<b>Time words</b><br><b>today</b>: this day · <b>yesterday</b>: the day before today · <b>tomorrow</b>: the day after today<br><b>hour hand</b>: the short hand · <b>minute hand</b>: the long hand · <b>o'clock</b>: the long hand points to 12"),
   BK(['morning','afternoon','evening','night','today','yesterday','tomorrow',"o'clock"]))]);

 /* ---- Topic 11: Numbers to 50 ---- */
 mo(31,'Tens and Ones',
  F('B. How many tens and ones?',['27 = {{2}} tens and {{7}} ones','45 = {{4}} tens and {{5}} ones','38 = {{3}} tens and {{8}} ones','19 = {{1}} ten and {{9}} ones'],2),
  CH('C. Circle the number.',[['3 tens and 2 ones',['32','23'],0],['4 tens and 6 ones',['64','46'],1],['2 tens and 0 ones',['20','2'],0],['1 ten and 5 ones',['15','51'],0]]),
  WP('D. A grown-up reads. Write the answer.',['Ali has 4 bundles of 10 sticks and 3 more sticks. He has {{43}} sticks.','Sara has 2 trays of 10 eggs and 8 more eggs. She has {{28}} eggs.']));
 mo(32,'Count to 30',
  BX('B. Count on. Fill in.',['18|19|{{20}}|21|{{22}}','24|{{25}}|26|{{27}}|28']),
  BX('C. Count back. Fill in.',['30|29|{{28}}|27|{{26}}','25|{{24}}|23|{{22}}|21']),
  F('D. Just before and just after.',['Just after 23 comes {{24}}.','Just before 30 comes {{29}}.','Just after 29 comes {{30}}.','Just before 21 comes {{20}}.'],2),
  F('E. Tens and ones.',['2 tens and 6 ones = {{26}}','2 tens and 9 ones = {{29}}','3 tens and 0 ones = {{30}}'],3),
  WP('F. A grown-up reads. Write the answer.',['There are 25 children in a class. 1 more comes. Now there are {{26}} children.']));
 mo(33,'Count to 50',
  BX('B. Count back. Fill in.',['50|49|{{48}}|47|{{46}}','40|{{39}}|38|{{37}}|36']),
  MA('C. Match the number to its word.',['20','30','40','50'],['twenty','thirty','forty','fifty']),
  F('D. What comes next?',['37, 38, 39, {{40}}','46, 47, 48, {{49}}','29, 30, 31, {{32}}'],3),
  WP('E. A grown-up reads. Write the answer.',['Hamza counts 39 steps. He takes 1 more step. Now he has counted {{40}} steps.']));
 mo(34,'Counting in Tens',
  FP('B. Count in tens.',[['hand-with-fingers-splayed','3 children show both hands: {{30}} fingers.'],['coin','4 notes of Rs 10: Rs {{40}}.'],['pencil','5 boxes of 10 pencils: {{50}} pencils.'],['crayon','2 boxes of 10 crayons: {{20}} crayons.']]),
  BX('C. Count back in tens.',['50|{{40}}|30|{{20}}|10']),
  F('D. How many tens?',['20 is {{2}} tens.','40 is {{4}} tens.','50 is {{5}} tens.'],3),
  WP('E. A grown-up reads. Write the answer.',['Ammi buys 3 trays of 10 eggs. She has {{30}} eggs.']));
 mo(35,'Before, After, Between',
  BX('B. Write the number in between.',['22|{{23}}|24','31|{{32}}|33','39|{{40}}|41','47|{{48}}|49']),
  CH('C. True or false? Circle.',[['The number after 39 is 40.',0],['The number before 30 is 31.',1],['35 is between 34 and 36.',0]],TF));
 mo(36,'Which Is Bigger?',
  CH('B. Circle the smaller number.',[['',['27','37'],0],['',['44','40'],1],['',['15','50'],0],['',['33','38'],0]]),
  F('C. Put in order, smallest first.',['34, 19, 27 → {{19, 27, 34}}','42, 50, 24 → {{24, 42, 50}}'],1),
  F('D. Write more or less.',['40 is {{more}} than 30.','21 is {{less}} than 29.','48 is {{more}} than 39.'],1),
  WP('E. A grown-up reads. Write the answer.',['Ali has 35 marbles. Bilal has 41 marbles. Who has more? {{Bilal}}']));
 mo(37,'Trays and Bundles',
  F('B. Write the number.',['3 bundles of 10 and 4 more = {{34}}','1 bundle of 10 and 8 more = {{18}}','5 bundles of 10 = {{50}}','2 bundles of 10 and 2 more = {{22}}'],2),
  CN(['pencil','pencil','pencil'],'Tie 10 pencils with a band to make a bundle. Count the bundles in tens, then count the loose ones: 10, 20, 30, 31, 32.','Bundles of ten'),
  WP('C. A grown-up reads. Write the answer.',['A shop has 4 trays of 10 eggs and 7 loose eggs. That is {{47}} eggs.','Hamza has 26 sticks. He makes bundles of 10. He makes {{2}} bundles and has {{6}} sticks left over.']));
 mo(38,'Number Stories',
  WP('B. More number stories.',['There are 20 girls and 10 boys on the bus. There are {{30}} children.','Bilal has 45 stickers. He gives 1 away. He has {{44}} left.','A tree has 30 mangoes. 10 more grow. Now it has {{40}} mangoes.']),
  CH('C. Who has more? Circle.',[['Ali 28 sweets, Sara 32 sweets',['Ali','Sara'],1],['Zara 46 beads, Hamza 39 beads',['Zara','Hamza'],0]]),
  DR('D. Draw 3 bundles of 10 sticks and 2 more. Write the number.',100));
 mo(39,'Count On',
  F('B. Count back. Write where you stop.',['Start at 30. Count back 2: {{28}}','Start at 45. Count back 3: {{42}}','Start at 21. Count back 4: {{17}}','Start at 50. Count back 5: {{45}}'],2),
  BX('C. Count on in ones. Fill in.',['36|37|{{38}}|{{39}}|40','{{41}}|42|43|{{44}}|45']),
  F('D. Count on 10.',['20 and 10 more is {{30}}.','14 and 10 more is {{24}}.','33 and 10 more is {{43}}.'],1),
  WP('E. A grown-up reads. Write the answer.',['Sara has 25 beads. She gets 3 more. Count on: she has {{28}} beads.','There are 40 chairs. 2 more come. Now there are {{42}} chairs.']),
  DR('F. Draw jumps on a number line from 23 to 26.',90));
 mo(40,'Write to 50',
  BX('B. Fill in the missing numbers.',['21|22|{{23}}|24|25|{{26}}|27|28|{{29}}|30','31|{{32}}|33|34|{{35}}|36|37|{{38}}|39|40','41|42|43|{{44}}|45|46|{{47}}|48|49|{{50}}']),
  F('C. Write the number for the word.',['thirty-five {{35}}','forty-two {{42}}','twenty-eight {{28}}','fifty {{50}}'],2),
  F('D. What comes next?',['19, 20, {{21}}','39, 40, {{41}}','48, 49, {{50}}'],3),
  CH('E. True or false? Circle.',[['After 29 comes 30.',0],['After 40 comes 50.',1]],TF));
 addPages(S,'Numbers to 50',[
  pg('Numbers to 50 Warm-up ★','Start here if numbers past 20 are new. Count with a grown-up.','Count and write numbers from 20 to 30 and count in tens.',
   BX('A. Fill in.',['20|21|{{22}}|23|{{24}}|25','25|26|{{27}}|28|{{29}}|30']),
   TR('B. Trace the numbers.',['21','25','30'],5),
   BX('C. Count in tens.',['10|{{20}}|30|{{40}}|50']),
   F('D. Tens and ones.',['2 tens and 1 one = {{21}}','2 tens and 5 ones = {{25}}'],2),
   WP('E. A grown-up reads. Write the answer.',['Ali has 2 bundles of 10 sticks. He has {{20}} sticks.'])),
  pg('Numbers to 50 Challenge ★★★','A grown-up reads each question. Think carefully.','Use tens and ones, compare and order numbers to 50, and spot mistakes.',
   CH('A. True or false? Circle.',[['43 is 4 tens and 3 ones.',0],['28 is bigger than 32.',1],['After 39 comes 40.',0],['50 is 4 tens.',1]],TF),
   F('B. Who am I?',['I have 3 tens and 6 ones. I am {{36}}.','I am 10 more than 25. I am {{35}}.','I am between 47 and 49. I am {{48}}.','I am one less than 40. I am {{39}}.'],2),
   F('C. Spot the mistake. Write the right number.',['37, 38, 39, 30, 41: 30 should be {{40}}','2 tens and 4 ones is 42: it should be {{24}}'],1),
   F('D. Put in order, biggest first.',['29, 41, 35 → {{41, 35, 29}}','18, 50, 23 → {{50, 23, 18}}'],1),
   WP('E. Word problem.',['Sara has 3 bundles of 10 sticks and 5 more. Ali has 38 sticks. Who has more? {{Ali}}'])),
  pg('Topic Test: Numbers to 50 (1)','A grown-up reads each question and marks it out of 30.','Check counting, tens and ones to 50.',
   SC(30,15,24),
   BX('1. Write the missing numbers. (8 marks)',['26|{{27}}|28|{{29}}|30','33|{{34}}|35|{{36}}|37','41|{{42}}|43|{{44}}|{{45}}|{{46}}']),
   F('2. Tens and ones. (6 marks)',['3 tens and 5 ones = {{35}}','4 tens and 2 ones = {{42}}','27 = {{2}} tens and {{7}} ones','50 = {{5}} tens and {{0}} ones'],1),
   BX('3. Count in tens, then count back in tens. (5 marks)',['10|20|{{30}}|{{40}}|{{50}}','50|{{40}}|30|{{20}}|10'])),
  pg('Topic Test: Numbers to 50 (2)','Add up your marks from both pages.','Check comparing, before and after, and number stories.',
   CH('4. Circle the bigger number. (3 marks)',[['',['34','43'],1],['',['50','45'],0],['',['29','31'],1]]),
   F('5. Before, after and between. (3 marks)',['The number after 39 is {{40}}.','The number before 25 is {{24}}.','The number between 47 and 49 is {{48}}.'],1),
   WP('6. A grown-up reads. Write the answer. (3 marks)',['Ammi has 2 trays of 10 eggs and 4 more. She has {{24}} eggs.','There are 30 children. 1 more comes. There are {{31}}.','Start at 44. Count on 3. You stop at {{47}}.']),
   CH('7. True or false? Circle. (2 marks)',[['50 is 5 tens.',0],['19 is bigger than 30.',1]],TF),
   HOW),
  pg('Word Mat: Numbers to 50','Keep this mat on the table. Point and say each number.','Know the numbers to 50 as tens and ones.',
   BX('Numbers 1 to 50',['1|2|3|4|5|6|7|8|9|10','11|12|13|14|15|16|17|18|19|20','21|22|23|24|25|26|27|28|29|30','31|32|33|34|35|36|37|38|39|40','41|42|43|44|45|46|47|48|49|50']),
   NO('<b>Tens</b>: <span style="font-size:19px">10 ten · 20 twenty · 30 thirty · 40 forty · 50 fifty</span><br><b>34</b> = 3 tens and 4 ones = thirty-four'),
   CN(['abacus','egg'],'One tray holds 10 eggs. Count the full trays in tens, then the loose eggs in ones.','Tens and ones'),
   NO('<b>Maths words</b><br><b>tens</b>: groups of ten · <b>ones</b>: single ones · <b>bundle</b>: ten tied together<br><b>before</b>, <b>after</b>, <b>between</b> · <b>count on</b> · <b>count back</b>'),
   BK(['twenty','thirty','forty','fifty','tens','ones','bundle','between']))]);

 /* ---- Topic 12: Number bonds to 10 ---- */
 mo(41,'What Is a Number Bond?',
  NO('<b>B. Fill in the missing part.</b>'),
  BOND([[10,7,3,2],[10,4,6,2],[10,9,1,2],[10,2,8,1]]),
  WP('C. A grown-up reads. Write the answer.',['Hold up 10 fingers. Put 4 down. {{6}} are up.','10 children play. 3 go home. {{7}} are still playing.']));
 mo(42,'Bonds to 5',
  NO('<b>B. Fill in the missing part.</b>'),
  BOND([[5,3,2,2],[5,1,4,1],[5,4,1,2],[5,0,5,2]]),
  WP('C. A grown-up reads. Write the answer.',['Sara has 5 bangles. 2 are red. {{3}} are green.']));
 mo(43,'Bonds to 10',
  F('B. Write the missing first number.',['{{3}} + 7 = 10','{{6}} + 4 = 10','{{8}} + 2 = 10','{{10}} + 0 = 10'],4),
  NO('<b>C. Fill in the missing part.</b>'),
  BOND([[10,5,5,2],[10,3,7,1],[10,6,4,2]]));
 mo(44,'Part, Part, Whole',
  NO('<b>B. Fill in the missing part.</b>'),
  BOND([[8,5,3,2],[6,2,4,1],[9,4,5,2],[7,7,0,2]]),
  WP('C. A grown-up reads. Write the answer.',['There are 9 sweets. 6 are red. {{3}} are yellow.']),
  F('D. Find the whole.',['Parts 3 and 4. Whole {{7}}','Parts 5 and 1. Whole {{6}}','Parts 2 and 6. Whole {{8}}'],3));
 mo(45,'Picture Bonds',
  PSUM('B. Count the two parts. Write the whole.',[[6,4,'star'],[3,7,'circle'],[8,2,'heart']]),
  FP('C. Look and write the missing part.',[['kite','10 kites: 3 fly high, {{7}} fly low.'],['duck','10 ducks: 9 swim, {{1}} sleeps.']]),
  NO('<b>D. Fill in the missing part.</b>'),
  BOND([[10,6,4,2],[10,1,9,2]]));
 mo(46,'Make 10',
  F('B. Make 10.',['4 + {{6}} = 10','7 + {{3}} = 10','2 + {{8}} = 10','9 + {{1}} = 10','5 + {{5}} = 10','0 + {{10}} = 10'],3),
  NO('<b>C. Fill in the missing part.</b>'),
  BOND([[10,8,2,2],[10,3,7,2],[10,6,4,1]]),
  WP('D. A grown-up reads. Write the answer.',['A box holds 10 pencils. It has 6. {{4}} more are needed to fill it.']));
 mo(47,'Bond Partners',
  F('B. Write the partner that makes 10.',['6 and {{4}}','8 and {{2}}','3 and {{7}}','9 and {{1}}','10 and {{0}}','5 and {{5}}'],3),
  CH('C. True or false? Circle.',[['7 and 3 make 10.',0],['6 and 5 make 10.',1],['2 and 8 make 10.',0],['4 and 4 make 10.',1]],TF),
  BOND([[10,2,8,2],[10,7,3,1]]));
 mo(48,'Bond Stories',
  WP('B. More bond stories.',['There are 10 birds. 6 sit on the wall. {{4}} sit on the tree.','Zara has 5 sweets. She eats 2. {{3}} are left.','10 kites fly. 5 come down. {{5}} are still flying.']),
  DR('C. Draw 10 apples: some in a basket and some on a plate. Write your bond.',100),
  WR('',['______ in the basket and ______ on the plate make 10.']));
 mo(49,'Ten Fingers',
  CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'Two hands have 10 fingers. Fingers up and fingers down always make 10. 8 up and 2 down make 10.','Ten fingers'),
  NO('<b>B. Fill in the missing part.</b>'),
  BOND([[10,8,2,2],[10,1,9,2],[10,4,6,1]]),
  CH('C. Circle the right answer.',[['7 fingers up. How many down?',['3','4'],0],['5 fingers down. How many up?',['5','6'],0],['1 finger up. How many down?',['8','9'],1]]));
 mo(50,'Draw a Bond',
  NO('<b>Fill in the missing part.</b>'),
  BOND([[10,3,7,2],[10,8,2,1],[10,5,5,2]]),
  F('Write a bond to 10.',['{{1}} and {{9}}','{{2}} and {{8}}','{{4}} and {{6}}'],3),
  WP('A grown-up reads. Write the answer.',['There are 10 cups. 6 are full. {{4}} are empty.']));
 addPages(S,'Number bonds to 10',[
  pg('Number Bonds Warm-up ★','Start here if number bonds are new. Use fingers or beads.','Find bonds to 5 using pictures and fingers.',
   PSUM('A. Count the two parts. Write the whole.',[[2,3,'star'],[4,1,'heart'],[1,4,'circle']]),
   NO('<b>B. Fill in the missing part.</b>'),
   BOND([[5,3,2,2],[5,4,1,2],[5,2,3,2]]),
   F('C. Bonds to 5.',['2 and {{3}} make 5.','1 and {{4}} make 5.','5 and {{0}} make 5.'],3),
   WP('D. A grown-up reads. Write the answer.',['Hold up 5 fingers. Put 2 down. {{3}} are up.']),
   DR('E. Draw 5 beads. Colour some red and the rest blue.',70)),
  pg('Number Bonds Challenge ★★★','A grown-up reads each question. Think carefully.','Use bonds to 10 to find missing parts and spot mistakes.',
   CH('A. True or false? Circle.',[['3 and 7 make 10.',0],['6 and 3 make 10.',1],['10 and 0 make 10.',0],['5 and 4 make 10.',1]],TF),
   F('B. Missing numbers.',['{{2}} + 8 = 10','10 = 6 + {{4}}','10 = {{1}} + 9','7 + {{3}} = 10'],2),
   F('C. Spot the mistake. Write the right number.',['Ali says 4 and 5 make 10. 4 and {{6}} make 10.','Sara says 8 and 3 make 10. 8 and {{2}} make 10.'],1),
   F('D. How many bonds to 10 can you find?',['0 + 10, 1 + {{9}}, 2 + {{8}}, 3 + {{7}}, 4 + {{6}}, 5 + {{5}}'],1),
   WP('E. Word problem.',['Hamza needs 10 marbles. He has 3 in one pocket and 4 in the other. He needs {{3}} more.'])),
  pg('Topic Test: Number Bonds (1)','A grown-up reads each question and marks it out of 24.','Check bonds to 5 and to 10.',
   SC(24,12,19),
   NO('<b>1. Fill in the missing part. (4 marks)</b>'),
   BOND([[5,2,3,2],[10,6,4,2],[10,3,7,1],[8,5,3,2]]),
   F('2. Make 10. (6 marks)',['9 + {{1}} = 10','7 + {{3}} = 10','4 + {{6}} = 10','5 + {{5}} = 10','2 + {{8}} = 10','0 + {{10}} = 10'],3),
   CH('3. Circle the pair that makes 10. (3 marks)',[['',['6 and 4','6 and 5'],0],['',['8 and 1','8 and 2'],1],['',['3 and 7','3 and 6'],0]])),
  pg('Topic Test: Number Bonds (2)','Add up your marks from both pages.','Check part, part, whole and bond stories.',
   F('4. Find the missing part. (4 marks)',['Whole 7: parts 4 and {{3}}','Whole 9: parts 6 and {{3}}','Whole 10: parts 8 and {{2}}','Whole 5: parts 1 and {{4}}'],2),
   WP('5. A grown-up reads. Write the answer. (3 marks)',['There are 10 eggs. 7 are white. {{3}} are brown.','Hold up 10 fingers. Put 5 down. {{5}} are up.','Sara needs 10 beads. She has 9. She needs {{1}} more.']),
   CH('6. True or false? Circle. (2 marks)',[['4 and 6 make 10.',0],['3 and 3 make 10.',1]],TF),
   DR('7. Draw 10 balls. Colour some red and the rest blue. Write your bond. (2 marks)',100),
   HOW),
  pg('Word Mat: Number Bonds to 10','Keep this mat on the table. Say each bond like a rhyme.','Know the pairs that make 5 and 10.',
   NO('<b>Bonds to 10</b><br><span style="font-size:20px">0 + 10 &nbsp; 1 + 9 &nbsp; 2 + 8 &nbsp; 3 + 7 &nbsp; 4 + 6 &nbsp; 5 + 5</span><br><b>Bonds to 5</b><br><span style="font-size:20px">0 + 5 &nbsp; 1 + 4 &nbsp; 2 + 3</span>'),
   BOND([[10,7,3,-1],[5,2,3,-1]]),
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'Fingers up and fingers down always make 10. Say it like a rhyme: seven and three make ten!','Ten fingers'),
   NO('<b>Maths words</b><br><b>whole</b>: the total · <b>part</b>: one of the groups · <b>bond</b>: two parts that make a whole<br><b>partner</b>: the number that goes with another to make 10 · <b>make</b>: add up to'),
   BK(['whole','part','bond','partner','make 10','pair']),
   DR('Draw your own number bond.',80))]);
});

/* D8: KG Maths topics 13 to 15 (Adding and taking away stories, Measuring with hands and feet, Halves).
   Same method as D5 to D7: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='kg-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PSUM=(h,items)=>({t:'picsum',h,items});
 const AT=['add','take away'];

 /* ---- Topic 13: Adding and taking away stories ---- */
 mo(51,'Put Together, Take Away',
  PSUM('B. Count the two groups. Write how many in all.',[[3,2,'star'],[4,4,'heart'],[5,1,'circle']]),
  CH('C. More or fewer? Circle.',[['3 more birds come.',['more','fewer'],0],['2 sweets are eaten.',['more','fewer'],1],['Ammi buys 5 more eggs.',['more','fewer'],0],['4 balloons pop.',['more','fewer'],1]]),
  WP('D. A grown-up reads. Write the answer.',['Sara has 4 beads. She gets 2 more. She has {{6}} beads.','Ali has 6 beads. He loses 2. He has {{4}} beads.']));
 mo(52,'Adding Pictures',
  PSUM('B. Count and add.',[[2,3,'star'],[4,2,'heart'],[3,5,'circle'],[6,1,'square']]),
  FP('C. Write the sum.',[['fish','3 fish + 4 fish = {{7}} fish'],['kite','5 kites + 2 kites = {{7}} kites'],['egg','4 eggs + 4 eggs = {{8}} eggs'],['candy','6 sweets + 3 sweets = {{9}} sweets']]),
  DR('D. Draw 4 balls and 3 more balls. Write how many in all.',90));
 mo(53,'Taking Away Pictures',
  CN(['balloon','balloon','balloon'],'To take away, start with the whole group. Cross out the ones that go. Then count the ones that are left. 5 balloons, cross out 2, 3 are left.','Cross out and count'),
  FP('B. Write how many are left.',[['duck','7 ducks. 2 swim away. {{5}} are left.'],['banana','5 bananas. Hamza eats 1. {{4}} are left.'],['kite','6 kites. 3 come down. {{3}} are still flying.'],['fish','9 fish. 4 hide. {{5}} can be seen.']]),
  F('C. Write the take away sum.',['5 take away 2: 5 - 2 = {{3}}','8 take away 4: 8 - 4 = {{4}}','10 take away 3: 10 - 3 = {{7}}'],1),
  DR('D. Draw 6 apples. Cross out 2. How many are left?',75));
 mo(54,'Add or Take Away?',
  CH('B. Circle + or -.',[['4 ○ 2 = 6',0],['7 ○ 3 = 4',1],['5 ○ 5 = 10',0],['9 ○ 1 = 8',1],['3 ○ 3 = 0',1]],['+','-']),
  WP('C. Add or take away? Write the answer.',['There are 6 cats. 2 more come. Now there are {{8}} cats.','There are 6 cats. 2 run off. Now there are {{4}} cats.','Bilal has 3 pencils. Abbu gives him 4 more. He has {{7}} pencils.','There are 10 eggs. 5 break. {{5}} eggs are left.']));
 mo(55,'Adding Sums',
  F('B. More sums.',['3 + 4 = {{7}}','5 + 4 = {{9}}','6 + 4 = {{10}}','1 + 8 = {{9}}','0 + 6 = {{6}}','5 + 5 = {{10}}'],3),
  BR('C. The two parts make the whole. Write the whole in the ? box.',[[4,3,7,2],[5,4,9,2],[6,2,8,2]]),
  F('D. Missing numbers.',['3 + {{2}} = 5','4 + {{4}} = 8','{{6}} + 1 = 7','{{5}} + 5 = 10'],2));
 mo(56,'Taking Away Sums',
  CN(['hand-with-fingers-splayed'],'Use your fingers to take away. Hold up 8 fingers. Put 3 down. Count the fingers still up: 5. So 8 - 3 = 5.','Take away with fingers'),
  F('B. More take away sums.',['7 - 3 = {{4}}','9 - 2 = {{7}}','10 - 4 = {{6}}','6 - 6 = {{0}}','8 - 5 = {{3}}','10 - 8 = {{2}}'],3),
  BR('C. Find the missing part. Write it in the ? box.',[[6,3,9,1],[7,3,10,1]]),
  F('D. Missing numbers.',['8 - {{2}} = 6','6 - {{3}} = 3','{{9}} - 4 = 5','{{10}} - 5 = 5'],2));
 mo(57,'Adding Stories',
  FP('B. Picture stories. Write how many in all.',[['bird','4 birds sit on a wall. 3 more land. {{7}} birds'],['red-apple','Ammi buys 5 apples and 5 more. {{10}} apples'],['soccer-ball','2 balls in a box and 6 on the grass. {{8}} balls'],['teddy-bear','Zoya has 3 teddies. She gets 1 more. {{4}} teddies']]),
  F('C. Write the sum for each story.',['4 birds and 3 more: 4 + 3 = {{7}}','5 apples and 5 more: 5 + 5 = {{10}}'],1),
  DR('D. Draw a picture for: 3 cars and 4 more cars. How many?',90));
 mo(58,'Taking Away Stories',
  FP('B. Picture stories. Write how many are left.',[['balloon','8 balloons. 3 pop. {{5}} left'],['cookie','7 biscuits. Hamza eats 2. {{5}} left'],['duck','10 ducks. 6 go home. {{4}} left'],['pencil','5 pencils. 1 breaks. {{4}} left']]),
  F('C. Write the sum for each story.',['8 balloons, 3 pop: 8 - 3 = {{5}}','10 ducks, 6 go home: 10 - 6 = {{4}}'],1),
  DR('D. Draw 7 stars. Cross out 4. How many are left?',90));
 mo(59,'Story Strip',
  CY('B. Another story strip.',[['bus','6 children on the bus'],['child','2 get on: {{8}}'],['child','4 get off: {{4}}'],['child','3 get on: {{7}}']]),
  WP('C. A grown-up reads. Write the answer.',['A plate has 5 rotis. Abbu adds 3. The family eats 6. {{2}} rotis are left.','4 birds sit in a tree. 4 more come. Then 2 fly away. {{6}} birds are in the tree.']));
 mo(60,'My Number Story',
  WP('Finish each story with a number.',['There were 5 kites in the sky. Then 2 more came. Now there are {{7}} kites.','There were 9 frogs on a log. Then 4 jumped in the water. Now there are {{5}} frogs.']),
  WR('Write your own story.',['There were ______ ____________.','Then ______ more came. Now there are ______.']));
 addPages(S,'Adding and taking away stories',[
  pg('Adding and Taking Away Warm-up ★','Start here if adding and taking away are new. Use toys or fingers.','Add and take away small groups up to 5.',
   PSUM('A. Count and add.',[[1,2,'star'],[2,2,'heart'],[3,1,'circle']]),
   FP('B. How many are left?',[['balloon','3 balloons. 1 pops. {{2}} are left.'],['cookie','4 biscuits. I eat 2. {{2}} are left.']]),
   F('C. Add and take away.',['2 + 1 = {{3}}','3 + 2 = {{5}}','4 - 1 = {{3}}','5 - 2 = {{3}}'],2),
   CH('D. Add or take away? Circle.',[['1 more duck comes.',0],['2 ducks swim away.',1]],AT),
   DR('E. Draw 2 fish and 2 more fish. How many?',80)),
  pg('Adding and Taking Away Challenge ★★★','A grown-up reads each question. Think carefully.','Find missing numbers, spot mistakes and solve two-step stories.',
   CH('A. True or false? Circle.',[['6 + 3 = 9',0],['8 - 5 = 2',1],['4 + 4 = 8',0],['10 - 7 = 3',0]],TF),
   F('B. Missing numbers.',['{{3}} + 4 = 7','9 - {{6}} = 3','5 + {{5}} = 10','{{8}} - 2 = 6'],2),
   F('C. Spot the mistake. Write the right answer.',['Ali says 7 - 2 = 9. It is {{5}}.','Sara says 3 + 5 = 7. It is {{8}}.'],1),
   WP('D. Two-step stories.',['There are 4 cows in a field. 3 more come. Then 2 go to the barn. {{5}} cows are in the field.','Bilal has 10 sweets. He gives 3 to Zara and 2 to Omar. He has {{5}} left.'])),
  pg('Topic Test: Adding and Taking Away (1)','A grown-up reads each question and marks it out of 26.','Check adding and taking away within 10.',
   SC(26,13,21),
   PSUM('1. Count and add. (4 marks)',[[4,3,'star'],[2,5,'heart'],[6,2,'circle'],[3,3,'square']]),
   F('2. Add. (6 marks)',['3 + 2 = {{5}}','4 + 5 = {{9}}','6 + 4 = {{10}}','2 + 7 = {{9}}','5 + 3 = {{8}}','1 + 6 = {{7}}'],3),
   F('3. Take away. (6 marks)',['5 - 1 = {{4}}','7 - 4 = {{3}}','9 - 3 = {{6}}','10 - 6 = {{4}}','8 - 2 = {{6}}','6 - 5 = {{1}}'],3),
   NO('Tip: for adding, count on from the bigger number. For taking away, count back or use your fingers.')),
  pg('Topic Test: Adding and Taking Away (2)','Add up your marks from both pages.','Check choosing add or take away and solving stories.',
   CH('4. Add or take away? Circle. (4 marks)',[['3 more friends come.',0],['2 cakes are eaten.',1],['5 birds fly away.',1],['Abbu buys 4 more bananas.',0]],AT),
   WP('5. A grown-up reads. Write the answer. (4 marks)',['Zoya has 6 flowers. She picks 3 more. She has {{9}} flowers.','There are 8 eggs. 2 break. {{6}} eggs are left.','5 boys and 4 girls play. {{9}} children play.','There are 7 mangoes. Dada eats 3. {{4}} are left.']),
   CH('6. True or false? Circle. (2 marks)',[['5 + 2 = 7',0],['9 - 4 = 6',1]],TF),
   HOW),
  pg('Word Mat: Adding and Taking Away','Keep this mat on the table. Use the clue words when you hear a story.','Know the signs and words for adding and taking away.',
   NO('<b>Add +</b>: put together and get more. <span style="font-size:20px">3 + 2 = 5</span><br><b>Take away -</b>: some go and fewer are left. <span style="font-size:20px">5 - 2 = 3</span>'),
   CN(['red-apple','red-apple','red-apple'],'Adding stories say more, join, come and in all. Taking away stories say left, eaten, go away, fly off and pop.','Clue words'),
   BR('Part, part, whole: 3 and 2 make 5',[[3,2,5,-1]]),
   NO('<b>Maths words</b><br><b>add</b> or <b>plus</b> (+): put together · <b>take away</b> or <b>minus</b> (-): some go<br><b>equals</b> (=): is the same as · <b>in all</b>: the total · <b>left</b>: what is still there'),
   BK(['add','plus','take away','minus','equals','in all','left','more','fewer']),
   DR('Draw your own adding story.',80))]);

 /* ---- Topic 14: Measuring with hands and feet ---- */
 mo(61,'How Long Is It?',
  CP('B. Long or short? Circle.',[['pencil','a pencil',1],['bed','a bed',0],['bus','a bus',0],['paperclip','a paper clip',1]],['long','short']),
  DR('C. Draw round your hand. Show the hand span from thumb to little finger.',100));
 mo(62,'Hand Spans',
  CN(['hand-with-fingers-splayed'],'Stretch your hand wide. Put your thumb at the start. Put the next span where your little finger ended. Leave no gaps.','No gaps'),
  CH('B. Which is longer? Circle.',[['',['a book: 2 spans','a desk: 5 spans'],1],['',['a bed: 9 spans','a cup: 1 span'],0],['',['a door: 8 spans','a chair: 3 spans'],0]]),
  F('C. How many spans?',['A box is 3 spans. Two boxes in a line are {{6}} spans.','A book is 2 spans. A table is 4 spans more. The table is {{6}} spans.'],1),
  WR('D. Measure at home.',['My book is ______ hand spans long.','My pillow is ______ hand spans long.']));
 mo(63,'Longer or Shorter?',
  CP('B. Look and circle.',[['bus','A bus is ... than a bicycle.',0],['spoon','A spoon is ... than a broom.',1],['snake','A snake is ... than a worm.',0],['crayon','A crayon is ... than a ruler.',1]],['longer','shorter']),
  F('C. Fill in longer or shorter.',['6 spans is {{longer}} than 3 spans.','2 steps is {{shorter}} than 7 steps.','9 spans is {{longer}} than 5 spans.'],1));
 mo(64,'Foot Steps',
  CN(['footprints'],'To measure in foot steps, put your heel right against your toes each time. Walk slowly, heel to toe, and count each step.','Heel to toe'),
  CH('B. More steps or fewer steps? Circle.',[['a long corridor',['more','fewer'],0],['a small mat',['more','fewer'],1],['a big playground',['more','fewer'],0]]),
  WP('C. A grown-up reads. Write the answer.',['The kitchen is 8 steps. The bathroom is 5 steps. The kitchen is {{3}} steps longer.','Omar walks 4 steps, then 4 more. He walks {{8}} steps.']));
 mo(65,'Hands or Feet?',
  CN(['hand-with-fingers-splayed','footprints'],'Use hand spans for small things like a book or a table. Use foot steps for big things like a room or a garden. Big things need lots and lots of hand spans!','Choose a good way'),
  CH('B. True or false? Circle.',[['We use foot steps to measure a pencil.',1],['We use hand spans to measure a book.',0],['We use foot steps to measure a garden.',0]],TF),
  F('C. Fill in hands or feet.',['To measure a chair, I use my {{hands}}.','To measure a playground, I use my {{feet}}.'],1));
 mo(66,'Measure in Order',
  CY('B. Steps to measure with foot steps.',[['footprints','Stand at one {{end}}'],['footprints','Put heel to toe'],['right-arrow','Walk to the other end'],['input-numbers','{{count}} the steps']]),
  CH('C. Good or not good? Circle.',[['Leave gaps between spans.',['good','not good'],1],['Count every span.',['good','not good'],0]]));
 mo(67,'Which Is Longest?',
  F('B. Order from shortest to longest.',['cup 1, book 2, bed 9 → {{cup, book, bed}}','table 6, pen 1, door 8 → {{pen, table, door}}'],1),
  CH('C. Circle the shortest.',[['',['rope 5 spans','ribbon 2 spans','stick 4 spans'],1],['',['rug 6 steps','mat 2 steps','room 10 steps'],1]]),
  WP('D. A grown-up reads. Write the answer.',["Ali, Sara and Omar measure their scarves. Ali: 5 spans. Sara: 7 spans. Omar: 4 spans. The longest scarf is {{Sara's}}.","The shortest scarf is {{Omar's}}."]));
 mo(68,'Big Hands, Small Hands',
  F('B. Who needs more?',['Abbu: 4 spans. Omar: 7 spans. {{Omar}} needs more spans.','Ammi: 5 steps. Hira: 8 steps. {{Hira}} needs more steps.'],1),
  CN(['straight-ruler'],'A ruler is the same for everyone. That is why shops and builders use rulers and measuring tapes, not hands.','Rulers'),
  WP('C. A grown-up reads. Write the answer.',['Abbu measures the rug: 3 steps. Zoya measures it: 5 steps. Zoya takes {{2}} more steps.']));
 mo(69,'Measuring Stories',
  WP('B. More stories.',['A ribbon is 3 spans. Sara cuts 1 span off. Now it is {{2}} spans.','The garden is 10 steps. Omar has walked 6 steps. He has {{4}} steps to go.','Two mats are 3 steps each. In a line they are {{6}} steps.']),
  CH('C. True or false? Circle.',[['A 7 span table is longer than a 4 span table.',0],['3 steps is longer than 5 steps.',1]],TF),
  DR('D. Draw a measuring story. Write the number.',90));
 mo(70,'My Measuring',
  CN(['hand-with-fingers-splayed','footprints','straight-ruler'],'Measure each thing two times to check. If you get the same number both times, well done!','Check it'),
  WR('B. Measure with a grown-up.',["The grown-up's spans: the table is ______ spans.",'My spans: the table is ______ spans.','Who needed more spans? ______________']),
  DR('C. Draw the longest thing you measured.',140));
 addPages(S,'Measuring with hands and feet',[
  pg('Measuring Warm-up ★','Start here if measuring is new. Try it with a grown-up.','Know long and short, and count hand spans and foot steps.',
   CN(['hand-with-fingers-splayed','footprints'],'Stretch your hand wide: that is one hand span. Walk heel to toe: each one is a foot step.','Spans and steps'),
   CP('A. Long or short? Circle.',[['pencil','a pencil',1],['bus','a bus',0],['spoon','a spoon',1],['snake','a long snake',0]],['long','short']),
   FP('B. Count and write.',[['books','span, span: {{2}} spans'],['door','step, step, step: {{3}} steps']]),
   CH('C. Circle the longer one.',[['',['2 spans','5 spans'],1],['',['6 steps','3 steps'],0]]),
   DR('D. Draw round your hand.',100)),
  pg('Measuring Challenge ★★★','A grown-up reads each question. Think carefully.','Compare and order lengths, spot mistakes and explain why answers differ.',
   CH('A. True or false? Circle.',[['A small hand needs more spans than a big hand.',0],['10 steps is shorter than 6 steps.',1],['A room is best measured in foot steps.',0],['Leaving gaps gives the right answer.',1]],TF),
   F('B. Think it through.',['A table is 6 spans. A desk is 2 spans shorter. The desk is {{4}} spans.','A rope is 3 spans. Two ropes in a line are {{6}} spans.'],1),
   F('C. Spot the mistake.',['Ali says 8 spans is shorter than 5 spans. 8 spans is {{longer}}.','Sara left gaps and got 2 spans. With no gaps she got 3 spans. The right answer is {{3}} spans.'],1),
   F('D. Order, longest first.',['door 8, cup 1, table 6 → {{door, table, cup}}'],1),
   WP('E. Why are the numbers different?',["Omar measures the sofa: 7 spans. Abbu measures it: 4 spans. Abbu's hands are {{bigger}}."])),
  pg('Topic Test: Measuring (1)','A grown-up reads each question and marks it out of 21.','Check choosing hands or feet and comparing lengths.',
   SC(21,11,17),
   CP('1. Hands or feet? Circle. (4 marks)',[['books','a book',0],['school','a classroom',1],['pencil','a pencil',0],['national-park','a park',1]],['hands','feet']),
   CH('2. Circle the longer one. (4 marks)',[['',['3 spans','7 spans'],1],['',['9 steps','4 steps'],0],['',['1 span','6 spans'],1],['',['10 steps','5 steps'],0]]),
   F('3. Fill in longer or shorter. (3 marks)',['5 spans is {{shorter}} than 8 spans.','9 steps is {{longer}} than 2 steps.','4 spans is {{longer}} than 1 span.'],1),
   NO('Tip: more spans or steps means longer.')),
  pg('Topic Test: Measuring (2)','Add up your marks from both pages.','Check finding the longest and solving measuring stories.',
   CH('4. Circle the longest. (2 marks)',[['book 2 spans, bed 9 spans, cup 1 span',['book','bed','cup'],1],['rug 5 steps, mat 1 step, room 7 steps',['rug','mat','room'],2]]),
   WP('5. A grown-up reads. Write the answer. (3 marks)',['The table is 6 spans. The book is 2 spans. The table is {{4}} spans longer.','Ali walks 3 steps, then 5 more. He walks {{8}} steps.','The rug is 7 steps. Hira has walked 4 steps. She has {{3}} steps to go.']),
   CH('6. Yes or no? Circle. (3 marks)',[['All hands are the same size.',1],['We leave no gaps when we measure.',0],['A ruler is the same for everyone.',0]],YN),
   DR('7. Draw something that is longer than your hand. (2 marks)',90),
   HOW),
  pg('Word Mat: Measuring','Keep this mat on the table. Use the words when you compare things.','Know the words for measuring and comparing length.',
   CN(['hand-with-fingers-splayed','footprints','straight-ruler'],'A hand span goes from thumb to little finger. A foot step goes heel to toe. A ruler is the same for everyone.','Ways to measure'),
   CY('How to measure',[['hand-with-fingers-splayed','stretch'],['straight-ruler','start at the end'],['right-arrow','no gaps'],['input-numbers','count']]),
   NO('<b>Compare</b><br><span style="font-size:19px">short · shorter · shortest &nbsp;&nbsp; long · longer · longest</span><br>A bed (9 spans) is longer than a book (2 spans).'),
   NO('<b>Maths words</b><br><b>measure</b>: find how long · <b>hand span</b>: thumb to little finger · <b>foot step</b>: heel to toe<br><b>compare</b>: see which is longer · <b>gap</b>: a space we must not leave'),
   BK(['long','short','longer','shorter','longest','shortest','measure','span','step']),
   DR('Draw three things: short, long and longest.',80))]);

 /* ---- Topic 15: Halves ---- */
 mo(71,'What Is Half?',
  FR('B. Each shape has 2 equal parts. One is shaded. Write 1/2.',[[2,1,'circle'],[2,1,'rect']]),
  FP('C. Look and write.',[['pizza','A pizza cut into 2 equal parts: each part is a {{half}}.'],['sandwich','2 halves make {{1}} whole sandwich.']]),
  DR('D. Draw a circle. Cut it into 2 halves.',90));
 mo(72,'Shaded Halves',
  CN(['pizza'],'Halves must be equal. Fold a paper circle so the edges meet. The fold line cuts it into 2 equal halves.','Fold to check'),
  CH('B. Is one half shaded? Circle yes or no.',[['A circle in 2 equal parts, 1 part shaded',0],['A square in 2 equal parts, both parts shaded',1],['A square in 2 equal parts, 1 part shaded',0],['A circle in 2 equal parts, no part shaded',1]],YN),
  F('C. Fill in.',['A shape cut into halves has {{2}} parts.','If 1 half is shaded, {{1}} half is not shaded.'],1));
 mo(73,'Equal or Not?',
  CN(['flatbread','flatbread'],'Equal parts are the same size. If one piece is big and one is small, they are not halves.','Equal parts'),
  CP('B. Halves or not halves? Circle.',[['red-apple','an apple cut down the middle',0],['watermelon','a melon cut into a big and a small piece',1],['cookie','a biscuit broken into 2 same size pieces',0],['birthday-cake','a cake cut into 4 pieces',1]],['halves','not halves']),
  F('C. Fill in equal or not equal.',['Two pieces the same size are {{equal}}.','A big piece and a tiny piece are {{not equal}}.'],1));
 mo(74,'Half of a Group',
  BX('B. Share into 2 equal groups.',['4 apples|{{2}}|{{2}}','6 eggs|{{3}}|{{3}}','10 beads|{{5}}|{{5}}']),
  WP('C. A grown-up reads. Write the answer.',['Ammi has 8 eggs. She uses half. She uses {{4}} eggs.','A pair has 2 shoes. Half of them is {{1}} shoe.']));
 mo(75,'Food Halves',
  CN(['red-apple','banana'],'At home we cut fruit, roti and sandwiches in half to share fairly. Cut down the middle so each half is the same size.','Halves at home'),
  FP('B. More food halves.',[['flatbread','Half of 2 rotis is {{1}} roti.'],['grapes','Half of 10 grapes is {{5}} grapes.'],['egg','Half of 4 eggs is {{2}} eggs.'],['mango','Half of 8 mangoes is {{4}} mangoes.']]),
  CH('C. Circle the right answer.',[['2 halves of a roti make',['1 roti','2 rotis'],0],['Half of 6 bananas',['3','4'],0]]),
  DR('D. Draw a sandwich cut into 2 halves.',70));
 mo(76,'Share Fairly',
  CN(['candy','candy'],'To share fairly between 2, give one to you, one to me, one to you, one to me, until none are left. Then count each group.','Fair sharing'),
  BX('B. More sharing.',['2 cakes|half for me|{{1}}|half for you|{{1}}','4 kites|half for me|{{2}}|half for you|{{2}}']),
  CH('C. Fair or not fair? Circle.',[['Ali gets 3 sweets, Sara gets 3 sweets.',['fair','not fair'],0],['Ali gets 5 sweets, Sara gets 1 sweet.',['fair','not fair'],1],['Zara gets 2 nuts, Bilal gets 6 nuts.',['fair','not fair'],1]]));
 mo(77,'Cutting a Roti',
  CY('B. Share a mango in half.',[['mango','Take one mango'],['fork-and-knife-with-plate','Cut down the {{middle}}'],['mango','Check both parts are {{equal}}'],['busts-in-silhouette','2 children get 2 {{halves}}']]),
  CH('C. Circle the right word.',[['A roti cut down the middle gives 2 ...',['halves','wholes'],0],['2 halves put back together make a ...',['whole','half'],0]]));
 mo(78,'Which Is Half?',
  F('B. Write half of each number.',['Half of 4 = {{2}}','Half of 10 = {{5}}','Half of 6 = {{3}}','Half of 2 = {{1}}','Half of 8 = {{4}}','Half of 12 = {{6}}'],3),
  CH('C. True or false? Circle.',[['Half of 8 is 4.',0],['Half of 6 is 2.',1],['Half of 10 is 5.',0]],TF),
  WP('D. A grown-up reads. Write the answer.',['Abbu has Rs 10. He gives half to Omar. Omar gets Rs {{5}}.','There are 4 children. Half are girls. {{2}} are girls.']),
  DR('E. Draw 8 dots. Circle half of them.',80));
 mo(79,'Half Stories',
  FP('B. Picture stories.',[['pizza','A pizza is cut in half. Omar eats 1 half. {{1}} half is left.'],['balloon','6 balloons. Half are red. {{3}} are red.'],['duck','4 ducks. Half swim away. {{2}} are left.'],['cookie','10 biscuits. Half are eaten. {{5}} are left.']]),
  CH('C. Circle the right answer.',[['Half of the 8 children wear caps. How many?',['4','6'],0],['Half of 2 socks are blue. How many?',['1','2'],0]]),
  DR('D. Draw a story about sharing in half.',90));
 mo(80,'Draw the Halves',
  FR('B. Write 1/2 for each shaded half.',[[2,1,'circle'],[2,1,'rect']]),
  F('C. Fill in.',['2 halves make {{1}} whole.','Half of 4 is {{2}}.'],2),
  CH('D. Yes or no? Circle.',[['Both halves are the same size.',0],['A half is bigger than the whole.',1]],YN));
 addPages(S,'Halves',[
  pg('Halves Warm-up ★','Start here if halves are new. Cut a roti or fold paper with a grown-up.','Know that a half is one of 2 equal parts and share small groups.',
   CN(['pizza'],'Cut something into 2 equal parts. Each part is a half.','Half'),
   FR('A. Write 1/2 in the box.',[[2,1,'circle'],[2,1,'rect']]),
   CH('B. Halves or not halves? Circle.',[['2 pieces the same size',['halves','not halves'],0],['a big piece and a small piece',['halves','not halves'],1]]),
   BX('C. Share into 2 equal groups.',['2 sweets|{{1}}|{{1}}','4 sweets|{{2}}|{{2}}']),
   F('D. Fill in.',['Half of 2 is {{1}}.','Half of 4 is {{2}}.'],2),
   DR('E. Draw an apple cut in half.',80)),
  pg('Halves Challenge ★★★','A grown-up reads each question. Think carefully.','Find halves of numbers, work backwards and spot mistakes.',
   CH('A. True or false? Circle.',[['Half of 10 is 5.',0],['3 equal pieces are halves.',1],['Half of 8 is 3.',1],['2 halves make a whole.',0]],TF),
   F('B. Who am I?',['Half of me is 3. I am {{6}}.','Half of me is 5. I am {{10}}.','Half of me is 4. I am {{8}}.'],1),
   F('C. Spot the mistake. Write the right answer.',['Ali says half of 6 is 2. It is {{3}}.','Sara says half of 10 is 4. It is {{5}}.'],1),
   WP('D. Word problems.',['Zoya has 8 grapes. She gives half to Omar. Then she eats 1. She has {{3}} left.','Abbu cuts 2 rotis in half. There are {{4}} halves.','Can 5 sweets be shared into 2 equal groups with none left over? {{no}}'])),
  pg('Topic Test: Halves (1)','A grown-up reads each question and marks it out of 24.','Check knowing halves of shapes and numbers.',
   SC(24,12,19),
   FR('1. Write 1/2 in the box. (2 marks)',[[2,1,'circle'],[2,1,'rect']]),
   CH('2. Halves or not halves? Circle. (4 marks)',[['a roti cut into 2 parts the same size',['halves','not halves'],0],['an apple cut into a big and a small piece',['halves','not halves'],1],['a cake cut into 3 pieces',['halves','not halves'],1],['a sandwich cut down the middle',['halves','not halves'],0]]),
   F('3. Write half of each number. (5 marks)',['Half of 2 = {{1}}','Half of 4 = {{2}}','Half of 6 = {{3}}','Half of 8 = {{4}}','Half of 10 = {{5}}'],3),
   NO('Tip: to find half, share into 2 equal groups and count one group.')),
  pg('Topic Test: Halves (2)','Add up your marks from both pages.','Check fair sharing and half stories.',
   BX('4. Share fairly into 2 groups. (6 marks)',['6 sweets|{{3}}|{{3}}','10 nuts|{{5}}|{{5}}','4 eggs|{{2}}|{{2}}']),
   WP('5. A grown-up reads. Write the answer. (3 marks)',['Ali has 8 marbles. He gives half to Sara. Sara gets {{4}} marbles.','A mango is cut in half. Hira eats 1 half. {{1}} half is left.','10 children play. Half are girls. {{5}} are girls.']),
   CH('6. Yes or no? Circle. (2 marks)',[['Both halves are the same size.',0],['A half is one of 3 parts.',1]],YN),
   DR('7. Draw a circle cut into 2 halves. Colour one half. (2 marks)',90),
   HOW),
  pg('Word Mat: Halves','Keep this mat on the table. Fold, cut and share to check.','Know what a half is and find half of small numbers.',
   CN(['pizza','flatbread'],'A half is one of 2 equal parts. 2 halves make 1 whole. To find half of a group, share it into 2 equal groups.','Halves'),
   FR('One half is shaded. Write 1/2 in each box.',[[2,1,'circle'],[2,1,'rect']]),
   NO('<b>Halves of numbers</b><br><span style="font-size:19px">half of 2 is 1 · half of 4 is 2 · half of 6 is 3 · half of 8 is 4 · half of 10 is 5</span>'),
   NO('<b>Maths words</b><br><b>half</b>: one of 2 equal parts · <b>halves</b>: 2 equal parts · <b>whole</b>: all of it<br><b>equal</b>: the same size · <b>share</b>: give out · <b>fair</b>: everyone gets the same'),
   BK(['half','halves','whole','equal','share','fair','middle']),
   DR('Draw something you can cut in half.',80))]);
});

/* D25: KG English topics 1 to 4 (Short vowel sounds; CVC words; Sight words; Position and comparing).
   Same method as the Nursery English batches (D21 to D24). */
DEPTH.push(({addPages})=>{const S='kg-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const CIRC=(h,items,correct)=>({t:'circ',h,items,correct});
 const AE=['a','e'],IOU=['i','o','u'],V=['a','e','i','o','u'];

 /* ---- Topic 1: Short vowel sounds ---- */
 mo(1,'Short a and e',
  CP('B. Say the word. Is the middle sound a or e? Circle.',[['cat','cat',0],['bed','bed',1],['bat','bat',0],['pen','pen',1],['billed-cap','cap',0],['chicken','hen',1]],AE),
  SO('C. Read the words. Sort them into a words and e words.',['short a','short e'],['man','red','jam','leg','van','web'],[0,1,0,1,0,1]));
 mo(2,'Short i, o and u',
  CP('B. Say the word. Circle the middle sound.',[['pig','pig',0],['dog','dog',1],['sun','sun',2],['fox','fox',1],['bus','bus',2],['fish','fish',0]],IOU),
  SO('C. Read the words. Sort them.',['short i','short o','short u'],['sit','hot','cut','lip','mop','bun'],[0,1,2,0,1,2]),
  F('D. Write the missing vowel: i, o or u.',['h{{o}}t (not cold)','b{{u}}g (a small insect)','s{{i}}x (the number 6)','m{{o}}p (it cleans the floor)'],2));
 mo(3,'Which Vowel?',
  FP('B. Look at the picture. Write the missing vowel.',[['cat','c{{a}}t'],['bed','b{{e}}d'],['pig','p{{i}}g'],['dog','d{{o}}g'],['bus','b{{u}}s'],['fox','f{{o}}x']],3),
  CH('C. True or false? Circle.',[['You can hear u in sun.',0],['You can hear a in pen.',1],['You can hear o in hot.',0],['You can hear e in pig.',1]],TF));
 addPages(S,'Short vowel sounds',[
  pg('Short Vowels Warm-up ★','Start here if vowels are new. Say each vowel sound with a grown-up.','Hear the short a and e sounds in small words.',
   CN(['red-apple','egg'],'a e i o u are vowels. Every word needs one. a as in apple, e as in egg.','Vowels'),
   TR('A. Trace and say the vowels.',['a e i o u'],2),
   CP('B. Say the word. Circle the middle sound.',[['cat','cat',0],['bed','bed',1],['bat','bat',0],['pen','pen',1]],AE),
   FP('C. Write the missing a.',[['cat','c{{a}}t'],['bat','b{{a}}t'],['ant','{{a}}nt'],['billed-cap','c{{a}}p']],2)),
  pg('Short Vowels Challenge ★★★','Read each word on your own first. A grown-up can help.','Hear and change the middle vowel to make new words.',
   CH('A. Which word has a different vowel sound? Circle it.',[['',['hat','map','pen'],2],['',['sun','bus','pig'],2],['',['dog','hot','bed'],2],['',['lip','sit','cup'],2]]),
   CH('B. Change the vowel. Circle the real word.',[['c _ t',['cut','cet'],0],['b _ d',['bod','bed'],1],['p _ t',['pot','pet'],0],['h _ m',['ham','hum'],0]]),
   CH('C. Spot the mistake. Is the word spelt right? Circle yes or no.',[['sun',0],['pyg',1],['bed',0],['dogg',1]],YN),
   F('D. Write a word with each vowel.',['a: {{cat}}','e: {{bed}}','i: {{pig}}','o: {{dog}}','u: {{sun}}'],3)),
  pg('Topic Test: Short Vowels (1)','A grown-up reads the instructions and marks the test out of 20.','Check hearing the short vowel in a word.',
   SC(20,10,16),
   CP('1. Say the word. Circle the middle sound. (6 marks)',[['cat','cat',0],['bed','bed',1],['pig','pig',2],['dog','dog',3],['sun','sun',4],['pen','pen',1]],V),
   FP('2. Write the missing vowel. (4 marks)',[['bat','b{{a}}t'],['fox','f{{o}}x'],['bus','b{{u}}s'],['fish','f{{i}}sh']],2)),
  pg('Topic Test: Short Vowels (2)','Add up your marks from both pages.','Check sorting and reading short vowel words.',
   SO('3. Sort the words. (4 marks)',['short a','short o'],['man','hot','bag','top'],[0,1,0,1]),
   CH('4. Circle the word that fits. (4 marks)',[['The ___ is hot.',['sun','sin'],0],['I have a red ___.',['bag','big'],0],['A ___ can oink.',['peg','pig'],1],['The ___ can run.',['dog','dig'],0]]),
   CH('5. Which word has a different vowel sound? (2 marks)',[['',['hen','ten','bus'],2],['',['hut','cup','lid'],2]]),
   HOW),
  pg('Word Mat: Short Vowels','Keep this mat on the table. Point to each vowel and say its sound.','Know the five short vowel sounds and a word for each.',
   CN(['red-apple','cat','bat'],'a as in apple, cat and bat.','Short a'),
   CN(['egg','bed','pen'],'e as in egg, bed and pen.','Short e'),
   CN(['pig','fish'],'i as in pig, fish and sit.','Short i'),
   CN(['octopus','dog','fox'],'o as in octopus, dog and fox.','Short o'),
   CN(['umbrella-with-rain-drops','sun','bus'],'u as in umbrella, sun and bus.','Short u'),
   NO('<span style="font-size:22px"><b>a e i o u</b> are vowels. Every word has one.</span><br>Change the vowel, change the word: <b>bag · big · bog · bug</b> &nbsp; <b>pan · pen · pin</b>'))]);

 /* ---- Topic 2: CVC words ---- */
 mo(4,'Blend the Sounds',
  FP('B. Look at the picture. Blend and write the word.',[['bat','b – a – t → {{bat}}'],['pen','p – e – n → {{pen}}'],['pig','p – i – g → {{pig}}'],['fox','f – o – x → {{fox}}'],['bus','b – u – s → {{bus}}'],['bug','b – u – g → {{bug}}']],2),
  PC('C. Look at the picture. Circle the right word.',['sun','dog','cat','bed'],[['',['sun','sit'],0],['',['dig','dog'],1],['',['cat','cut'],0],['',['bad','bed'],1]]));
 mo(5,'Rhyming Words',
  CH('B. Which word rhymes? Circle it.',[['cat',['hat','cup'],0],['bed',['red','bus'],0],['pig',['dog','wig'],1],['sun',['run','sit'],0],['hop',['top','hen'],0]]),
  FP('C. Look at the picture. Write the rhyming word.',[['bat','cat rhymes with {{bat}}'],['dog','log rhymes with {{dog}}'],['sun','bun rhymes with {{sun}}'],['pen','ten rhymes with {{pen}}']],2));
 mo(6,'Read and Choose',
  FP('B. Look at the picture. Write the word.',[['cat','The {{cat}} is on the bed.'],['bus','We get on the {{bus}}.'],['sun','The {{sun}} is hot.'],['pig','The {{pig}} is in the mud.']],2),
  CH('C. Read. True or false? Circle.',[['A pig can fly.',1],['A cat can sit on a mat.',0],['The sun is hot.',0],['A bus can hop.',1]],TF),
  WR('D. Read and copy the sentence.',['The cat sat on the mat. ______________________________']));
 addPages(S,'CVC words',[
  pg('CVC Words Warm-up ★','Start here if blending is new. Say each sound, then say them fast.','Blend three sounds to read a small word.',
   CN(['cat','sun'],'A CVC word has 3 sounds: c – a – t. Say the sounds, then say them fast: cat!','Blend it'),
   FP('A. Look at the picture. Blend and write.',[['cat','c – a – t → {{cat}}'],['sun','s – u – n → {{sun}}'],['dog','d – o – g → {{dog}}'],['pig','p – i – g → {{pig}}']],2),
   PC('B. Look at the picture. Circle the word.',['bat','bus','pen','fox'],[['',['bat','bus'],0],['',['bed','bus'],1],['',['pen','pin'],0],['',['fox','fan'],0]]),
   CH('C. Which word rhymes? Circle it.',[['cat',['hat','hen'],0],['sun',['run','sit'],0],['dog',['log','dig'],0]])),
  pg('CVC Words Challenge ★★★','Read each word on your own first. A grown-up can help.','Blend, spell and spot mistakes in CVC words.',
   CH('A. Spot the mistake. Is the word spelt right? Circle yes or no.',[['A big dgo.',1],['A red hen.',0],['A hot snu.',1],['A wet cat.',0]],YN),
   F('B. Put the letters in order to make a word.',['t a c → {{cat}}','g i p → {{pig}}','n e p → {{pen}}','s u b → {{bus}}'],2),
   F('C. Change one letter to make a new word.',['cat → {{h}}at','pen → {{t}}en','dog → {{l}}og','sun → {{r}}un'],2),
   CH('D. Read. Circle the sentence that makes sense.',[['',['The hen sat on an egg.','The egg sat on a hen.'],0],['',['A dog can dig.','A dog can fly.'],0]]),
   CH('E. Which word does not rhyme? Circle it.',[['',['cat','hat','dog'],2],['',['pen','ten','sun'],2],['',['pig','wig','bus'],2]])),
  pg('Topic Test: CVC Words (1)','A grown-up reads the instructions and marks the test out of 20.','Check blending and writing CVC words.',
   SC(20,10,16),
   FP('1. Look at the picture. Write the word. (6 marks)',[['cat','{{cat}}'],['dog','{{dog}}'],['sun','{{sun}}'],['pen','{{pen}}'],['pig','{{pig}}'],['bus','{{bus}}']],2),
   CH('2. Blend the sounds. Circle the word. (4 marks)',[['h + e + n',['hen','hat'],0],['m + o + p',['map','mop'],1],['r + u + g',['rug','rag'],0],['w + i + g',['wag','wig'],1]]),
   DR('Draw one of the words from question 1. Write the word under it.',100)),
  pg('Topic Test: CVC Words (2)','Add up your marks from both pages.','Check rhyming and reading CVC words in sentences.',
   CH('3. Which word rhymes? Circle it. (4 marks)',[['hat',['mat','men'],0],['log',['leg','dog'],1],['fun',['run','fan'],0],['pen',['pin','ten'],1]]),
   CH('4. Circle the word that fits. (4 marks)',[['I nap on my ___.',['bed','bad'],0],['A ___ can oink.',['pig','peg'],0],['The ___ is hot.',['sun','sit'],0],['I drink from a ___.',['cap','cup'],1]]),
   WR('5. Read and copy. (2 marks)',['A big red bus. ______________________________']),
   DR('Draw the big red bus.',110),
   HOW),
  pg('Word Mat: CVC Words','Keep this mat on the table. Blend each word: say the sounds, then say them fast.','Read and spell CVC words with every vowel.',
   CN(['cat','bat','billed-cap'],'cat · bat · cap · map · hat · jam','a words'),
   CN(['bed','pen','chicken'],'bed · pen · hen · ten · leg · red','e words'),
   CN(['pig','fish'],'pig · sit · pin · lid · wig · six','i words'),
   CN(['dog','fox'],'dog · fox · hot · pot · log · mop','o words'),
   CN(['sun','bus','bug'],'sun · bus · bug · cup · hut · rug','u words'),
   NO('<b>Rhyming families</b>: cat, hat, mat · pen, ten, hen · pig, wig, big · dog, log, fog · sun, run, bun'))]);

 /* ---- Topic 3: Sight words ---- */
 mo(7,'Trace the Sight Words',
  CH('B. Circle the sight word in each line.',[['',['the','cat','sun'],0],['',['pig','and','bed'],1],['',['dog','hat','is'],2],['',['to','fox','bus'],0]]));
 mo(8,'Fill In the Sight Word',
  CH('B. Circle the right word.',[['___ like milk.',['I','is'],0],['The dog ___ big.',['is','to'],0],['I go ___ school.',['to','and'],0],['A cat ___ a dog.',['and','the'],0],['I ___ hop.',['can','see'],0]]),
  WR('C. Use the word in your own sentence.',['can: ________________________________','see: ________________________________']));
 mo(9,'Find the Word',
  CIRC('B. Circle every and.',['and','an','and','at','end','and','as','and'],['and']),
  CIRC('C. Circle every is.',['is','it','is','in','his','is','if','is'],['is']),
  CH('D. Read. How many times can you see the or The? Circle.',[['The cat and the dog sat on the mat.',['2','3'],1],['I see the sun.',['1','2'],0],['The hen is in the hut.',['2','3'],0]]));
 addPages(S,'Sight words',[
  pg('Sight Words Warm-up ★','Start here if sight words are new. Read each word with a grown-up.','Read and write the sight words I, is and the.',
   CN(['open-book','eye'],'Sight words are words we see a lot. We read them fast, just by looking: I, the, is, and, to.','Sight words'),
   TR('A. Trace the sight words.',['I','is','the'],4),
   CIRC('B. Circle every the.',['the','he','the','she','the','then','the','he'],['the']),
   F('C. Write I or is.',['{{I}} can run.','The sun {{is}} hot.','{{I}} see a cat.','It {{is}} big.'],2)),
  pg('Sight Words Challenge ★★★','Read each sentence on your own first. A grown-up can help.','Read sight words in sentences and spot mistakes.',
   CH('A. Spot the mistake. Is the sentence right? Circle yes or no.',[['I can see a dog.',0],['The cat is to big.',1],['I and Ali can run.',0],['Look at and moon.',1]],YN),
   BK(['the','and','is','to','I','can','see','go']),
   F('B. Fill in with a word from the box.',['{{I}} {{can}} hop.','We {{go}} {{to}} the park.','{{The}} cat {{is}} on the mat.','I {{see}} a hen {{and}} a dog.'],1),
   WR('C. Write a sentence with the and is.',['____________________________________']),
   CIRC('D. Circle every can.',['can','cat','can','man','can','cap','fan','can'],['can'])),
  pg('Topic Test: Sight Words (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding and reading sight words.',
   SC(24,12,20),
   CIRC('1. Circle every and. (4 marks)',['and','an','end','and','at','and','add','and'],['and']),
   CH('2. Circle the sight word in each line. (4 marks)',[['',['is','pig','sun'],0],['',['hat','to','cat'],1],['',['bed','fox','the'],2],['',['can','dog','bus'],0]]),
   TR('3. Trace. (2 marks)',['see','and'],3)),
  pg('Topic Test: Sight Words (2)','Add up your marks from both pages.','Check using sight words in sentences.',
   BK(['I','is','the','to','can','see']),
   F('4. Fill in with a word from the box. (6 marks)',['{{I}} like mangoes.','This {{is}} my book.','I {{can}} jump.','I go {{to}} school.','I {{see}} a bird.','Look at {{the}} sun.'],2),
   CH('5. Circle the right word. (6 marks)',[['A hen ___ a duck.',['and','is'],0],['I ___ a cat.',['see','to'],0],['The bus ___ red.',['is','I'],0],['Go ___ bed.',['to','the'],0],['___ can swim.',['I','is'],0],['We ___ to the park.',['go','see'],0]]),
   WR('6. Write a sentence that starts with I can. (2 marks)',['I can ______________________________.']),
   HOW),
  pg('Word Mat: Sight Words','Keep this mat on the table. Read the words fast, just by looking.','Read the KG sight words quickly.',
   NO('<div style="font-size:30px;text-align:center;line-height:1.6"><b>I · the · and · is · to</b><br><b>can · see · go · we · my</b><br><b>a · it · in · on · me</b></div>'),
   CN(['eye','open-book'],'Look at the word. Say it. Spell it. Cover it. Write it. Check it.','How to learn a sight word'),
   NO('<b>Sentences with sight words</b><br>I can see the sun. · We go to school. · This is my bag. · I see a cat and a dog. · It is in the box.'),
   BK(['I','the','and','is','to','can','see','go']),
   DR('Write your favourite sight word big and colour it in.',190))]);

 /* ---- Topic 4: Position and comparing ---- */
 mo(10,'Where Is It?',
  BK(['in','on','under','above','next to','behind']),
  F('B. Fill in with a word from the box.',['The fish swims {{in}} the water.','My cap is {{on}} my head.','The ball rolled {{under}} the bed. I cannot see it.','The plane flies {{above}} the houses.','I sit {{next to}} my friend.','Zain hides {{behind}} the door.'],1),
  CH('C. True or false? Circle.',[['Shoes go on our feet.',0],['The sky is under the ground.',1],['Eggs can be in a nest.',0]],TF));
 mo(11,'Tall, Taller, Tallest',
  CH('B. Circle the right word.',[['A mouse is ___ than a cat.',['smaller','bigger'],0],['A giraffe is ___ than a dog.',['shorter','taller'],1],['A pencil is ___ than a ruler.',['shorter','longer'],0],['An ant is the ___ of all.',['smallest','biggest'],0]]),
  F('C. Add er and est.',['tall → {{taller}} → {{tallest}}','small → {{smaller}} → {{smallest}}','long → {{longer}} → {{longest}}','short → {{shorter}} → {{shortest}}'],1));
 mo(12,'Days of the Week',
  F('B. Write the day.',['The day after Monday is {{Tuesday}}.','The day before Friday is {{Thursday}}.','The day after Saturday is {{Sunday}}.','The day before Tuesday is {{Monday}}.'],1),
  CH('C. True or false? Circle.',[['There are 7 days in a week.',0],['Friday comes after Saturday.',1],['Sunday comes after Saturday.',0],['Monday comes before Tuesday.',0]],TF),
  WR('D. Write.',['Today is ______________.','Tomorrow will be ______________.']));
 addPages(S,'Position and comparing',[
  pg('Position and Comparing Warm-up ★','Start here if position words are new. Use a toy and a box to act them out.','Use in, on and under, and say which is bigger.',
   CN(['teddy-bear','package'],'Put a toy in the box, on the box and under the box. Say where it is each time.','In, on, under'),
   BK(['in','on','under']),
   F('A. Fill in with a word from the box.',['The milk is {{in}} the glass.','The hat is {{on}} my head.','The cat sleeps {{under}} the table.'],1),
   PC('B. Look at the picture. Circle the right word.',['elephant','mouse','giraffe','ant'],[['An elephant is ___.',['big','small'],0],['A mouse is ___.',['big','small'],1],['A giraffe is ___.',['tall','short'],0],['An ant is ___.',['big','small'],1]]),
   CH('C. Circle the bigger one.',[['',['a cat','a cow'],1],['',['a bus','a ball'],0],['',['a house','a cup'],0]])),
  pg('Position and Comparing Challenge ★★★','Read each question on your own first. A grown-up can help.','Use position words, compare three things and order the days.',
   CH('A. True or false? Circle.',[['A cat is bigger than an elephant.',1],['A bus is longer than a bicycle.',0],['A worm is the tallest animal.',1],['A giraffe is taller than a goat.',0]],TF),
   F('B. Think it through.',['Ali is taller than Sara. Sara is taller than Hamza. The tallest is {{Ali}}.','A rope is longer than a pencil. The {{pencil}} is shorter.'],1),
   F('C. Put the days in order.',['Thursday, Tuesday, Wednesday → {{Tuesday}}, {{Wednesday}}, {{Thursday}}','Sunday, Friday, Saturday → {{Friday}}, {{Saturday}}, {{Sunday}}'],1),
   F('D. Opposites.',['above and {{under}}','in and {{out}}','tall and {{short}}','big and {{small}}'],2),
   CH('E. Circle the right word.',[['The moon is ___ the sky.',['in','under'],0],['Socks go ___ our feet.',['on','above'],0],['A roof is ___ a house.',['on','under'],0]])),
  pg('Topic Test: Position and Comparing (1)','A grown-up reads the instructions and marks the test out of 20.','Check position words and comparing words.',
   SC(20,10,16),
   BK(['in','on','under','above','next to']),
   F('1. Fill in with a word from the box. (5 marks)',['The fish is {{in}} the pond.','The book is {{on}} the desk.','The shoes are {{under}} the bed.','The sun is {{above}} the clouds.','I stand {{next to}} Ammi.'],1),
   CH('2. Circle the right word. (5 marks)',[['A goat is ___ than a camel.',['shorter','taller'],0],['A lion is ___ than a cat.',['bigger','smaller'],0],['A snake is ___ than a worm.',['longer','shorter'],0],['The elephant is the ___.',['biggest','smallest'],0],['An ant is ___ than a dog.',['smaller','bigger'],0]])),
  pg('Topic Test: Position and Comparing (2)','Add up your marks from both pages.','Check the days of the week and er and est words.',
   F('3. Write the missing day. (4 marks)',['Monday, {{Tuesday}}, Wednesday','Thursday, {{Friday}}, Saturday','Saturday, {{Sunday}}, Monday','Tuesday, {{Wednesday}}, Thursday'],1),
   F('4. Add er and est. (4 marks)',['big → bigger → {{biggest}}','long → {{longer}} → longest','small → {{smaller}} → smallest','tall → taller → {{tallest}}'],1),
   CH('5. True or false? (2 marks)',[['There are 7 days in a week.',0],['Sunday comes before Saturday.',1]],TF),
   DR('Draw a ball under a chair.',100),
   HOW),
  pg('Word Mat: Position and Comparing','Keep this mat on the table. Act out each position word with a toy.','Know position words, comparing words and the days of the week.',
   CN(['package','teddy-bear'],'in · on · under · above · next to · behind · in front of','Where is it?'),
   CN(['giraffe','goat','mouse'],'tall, taller, tallest · big, bigger, biggest · small, smaller, smallest · long, longer, longest','Comparing'),
   NO('<b>Days of the week</b><br><span style="font-size:22px">Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday</span><br>There are <b>7</b> days in a week. Every day starts with a capital letter.'),
   NO('<b>Opposites</b>: in and out · above and under · tall and short · big and small · long and short'),
   BK(['in','on','under','above','taller','tallest','bigger','biggest']),
   DR('Draw a cup on a table and a cat under the table.',120))]);
});

/* D26: KG English topics 5 to 8 (Sounds sh, ch, th; Rhymes and rhyming words; Read and answer; Writing words).
   Same method as D25. */
DEPTH.push(({addPages})=>{const S='kg-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const SCT=['sh','ch','th'];

 /* ---- Topic 5: Sounds sh, ch, th ---- */
 mo(13,'sh or ch?',
  CP('B. Look at the picture. Say the word. Circle the first sound.',[['spiral-shell','shell',0],['thumbs-up','thumb',2],['cherries','cherries',1],['shark','shark',0]],SCT),
  CH('C. Say the word. Is the sound at the end sh or ch? Circle.',[['fish',0],['lunch',1],['much',1]],['sh','ch']));
 mo(14,'Add the Sound',
  FP('B. Look at the picture. Write sh, ch or th.',[['ship','{{sh}}ip'],['fish','fi{{sh}}'],['chair','{{ch}}air'],['cheese-wedge','{{ch}}eese'],['thumbs-up','{{th}}umb'],['bathtub','ba{{th}}'],['tooth','too{{th}}'],['hatching-chick','{{ch}}ick']],2),
  F('C. Write sh, ch or th to finish the word.',['A {{sh}}ark can swim fast.','I eat my lun{{ch}} at school.','I brush my tee{{th}}.','Please {{sh}}ut the door.','{{Th}}is is my bag.','The hen has a little {{ch}}ick.'],2));
 mo(15,'Read and Match',
  PC('B. Look at the picture. Circle the right word.',['ship','chair','bathtub','shark'],[['',['ship','chip'],0],['',['share','chair'],1],['',['bath','bat'],0],['',['shark','sharp'],0]]),
  CH('C. Read. True or false? Circle.',[['We sit on a chair.',0],['A ship can fly.',1],['A chick is bigger than a cow.',1]],TF),
  WR('D. Read and copy.',['The fish is in the dish. ______________________________']));
 addPages(S,'Sounds sh, ch, th',[
  pg('sh, ch, th Warm-up ★','Start here if these sounds are new. Say each sound with a grown-up.','Hear sh, ch and th at the start of words.',
   CN(['ship','chair','thumbs-up'],'Two letters can make one sound. s and h make sh as in ship. c and h make ch as in chair. t and h make th as in thumb.','Two letters, one sound'),
   TR('A. Trace and say.',['sh ch th'],2),
   CP('B. Look at the picture. Circle the first sound.',[['ship','ship',0],['chair','chair',1],['thumbs-up','thumb',2],['shark','shark',0]],SCT),
   FP('C. Write sh.',[['ship','{{sh}}ip'],['fish','fi{{sh}}'],['shark','{{sh}}ark'],['running-shoe','{{sh}}oe']],2)),
  pg('sh, ch, th Challenge ★★★','Read each word on your own first. A grown-up can help.','Hear, spell and change sh, ch and th in words.',
   CH('A. Which word has a different sound? Circle it.',[['',['ship','shop','chin'],2],['',['chair','chick','thin'],2],['',['bath','moth','dish'],2],['',['lunch','much','fish'],2]]),
   CH('B. Spot the mistake. Is the sentence spelt right? Circle yes or no.',[['A big fich swims.',1],['I sit on a chair.',0],['I brush my teef.',1],['A ship is on the sea.',0]],YN),
   F('C. Change the first sound to make a new word.',['ship → {{ch}}ip','shop → {{ch}}op','chin → {{th}}in','chat → {{th}}at'],2),
   CH('D. Circle the word that fits.',[['A baby hen is a ___.',['chick','ship'],0],['I wash in the ___.',['bath','shop'],0],['We buy food at the ___.',['shop','moth'],0],['I have one ___ on each hand.',['thumb','chin'],0]])),
  pg('Topic Test: sh, ch, th (1)','A grown-up reads the instructions and marks the test out of 20.','Check hearing sh, ch and th in words.',
   SC(20,10,16),
   CP('1. Look at the picture. Circle the first sound. (6 marks)',[['ship','ship',0],['cheese-wedge','cheese',1],['thumbs-up','thumb',2],['spiral-shell','shell',0],['chair','chair',1],['shark','shark',0]],SCT),
   FP('2. Write sh, ch or th. (4 marks)',[['fish','fi{{sh}}'],['chair','{{ch}}air'],['bathtub','ba{{th}}'],['tooth','too{{th}}']],2)),
  pg('Topic Test: sh, ch, th (2)','Add up your marks from both pages.','Check reading sh, ch and th words.',
   CH('3. Circle the word that fits. (4 marks)',[['I eat ___ at school.',['lunch','ship'],0],['A ___ swims in the sea.',['shark','chair'],0],['I sit on a ___.',['chair','bath'],0],['I brush my ___.',['teeth','shop'],0]]),
   MA('4. Match the word to its meaning. Write the letter in the box. (4 marks)',['shop','teeth','chick','ship'],['we buy things here','we brush them','a baby hen','it sails on the sea']),
   CH('5. Which word has a different sound? Circle it. (2 marks)',[['',['shell','shut','chop'],2],['',['thin','thumb','chin'],2]]),
   HOW),
  pg('Word Mat: sh, ch, th','Keep this mat on the table. Say each sound and read the words.','Know the sounds sh, ch and th and words that use them.',
   CN(['ship','fish','spiral-shell'],'ship · shop · shell · fish · dish · wash','sh'),
   CN(['chair','cheese-wedge','hatching-chick'],'chair · chick · cheese · chop · lunch · much','ch'),
   CN(['thumbs-up','bathtub','tooth'],'thumb · thin · this · that · bath · tooth','th'),
   NO('<b>Say it right</b><br>sh is the quiet sound: put a finger on your lips, shh.<br>ch is the train sound: ch, ch, ch.<br>th: put your tongue between your teeth.'),
   BK(['ship','shop','fish','chair','chick','lunch','thumb','bath']),
   DR('Draw a fish and a ship. Write sh under them.',100))]);

 /* ---- Topic 6: Rhymes and rhyming words ---- */
 mo(16,'Hickory Dickory Dock',
  CH('B. Which word rhymes? Circle it.',[['dock',['sock','duck'],0],['one',['sun','mouse'],0],['clock',['lock','click'],0]]),
  FP('C. Look at the picture. Write the word that rhymes.',[['mouse','house rhymes with {{mouse}}'],['cat','hat rhymes with {{cat}}'],['dog','log rhymes with {{dog}}'],['sun','run rhymes with {{sun}}']],2));
 mo(17,'Rhyme Families',
  CH('B. Which word does not rhyme? Circle it.',[['',['cat','mat','pin'],2],['',['top','mop','bed'],2],['',['fin','tin','hop'],2],['',['hen','pen','bus'],2]]),
  FP('C. Look at the picture. Finish the rhyme family.',[['bat','cat, hat, {{bat}}'],['pen','hen, ten, {{pen}}'],['pig','big, wig, {{pig}}'],['dog','log, fog, {{dog}}'],['bug','mug, rug, {{bug}}'],['sun','bun, fun, {{sun}}']],2));
 mo(18,'Hot Cross Buns',
  CH('B. Read the rhyme again. Circle the answer.',[['What are hot?',['buns','cups'],0],['How much is one bun?',['a penny','ten rupees'],0],['Which word rhymes with buns?',['runs','bins'],0]]),
  CH('C. Do they rhyme? Circle yes or no.',[['bun and sun',0],['hot and pot',0],['cross and cup',1],['two and cat',1]],YN));
 addPages(S,'Rhymes and rhyming words',[
  pg('Rhymes Warm-up ★','Start here if rhyming is new. Say each pair out loud with a grown-up.','Hear when two words rhyme.',
   CN(['cat','bat'],'Rhyming words end with the same sound: cat, hat, bat, mat.','Rhymes'),
   CH('A. Do they rhyme? Circle yes or no.',[['cat and hat',0],['sun and run',0],['dog and pen',1],['pig and wig',0]],YN),
   PC('B. Look at the picture. Circle the word that rhymes.',['cat','sun','dog','pen'],[['',['hat','hen'],0],['',['bun','bed'],0],['',['log','leg'],0],['',['ten','tin'],0]]),
   F('C. Finish the rhyme.',['I see a cat. It sat on a m{{at}}.','The sun is fun. Let us r{{un}}.'],1)),
  pg('Rhymes Challenge ★★★','Read each one on your own first. A grown-up can help.','Find, finish and make rhymes.',
   CH('A. Which word does not rhyme? Circle it.',[['',['moon','spoon','star'],2],['',['cake','lake','kite'],2],['',['bell','shell','ball'],2],['',['coat','boat','book'],2]]),
   BK(['log','bed','car','tree']),
   F('B. Finish the rhyme with a word from the box.',['The frog sat on a {{log}}.','I see a bee in a {{tree}}.','Ted went to {{bed}}.','A star is far from my {{car}}.'],1),
   CH('C. True or false? Circle.',[['Rhyming words end with the same sound.',0],['cat and cup rhyme.',1],['clock and dock rhyme.',0],['moon and spoon rhyme.',0]],TF),
   WR('D. Write three words that rhyme with pig.',['pig, ________, ________, ________'])),
  pg('Topic Test: Rhymes (1)','A grown-up reads the instructions and marks the test out of 20.','Check hearing rhyming words.',
   SC(20,10,16),
   CH('1. Do they rhyme? Circle yes or no. (6 marks)',[['hat and mat',0],['pen and pig',1],['log and dog',0],['sun and bun',0],['cup and cat',1],['bed and red',0]],YN),
   PC('2. Look at the picture. Circle the word that rhymes. (4 marks)',['cat','fox','bed','bug'],[['',['bat','bed'],0],['',['box','bus'],0],['',['red','rat'],0],['',['mug','map'],0]]),
   DR('Draw a cat in a hat.',80)),
  pg('Topic Test: Rhymes (2)','Add up your marks from both pages.','Check rhyme families and rhymes we know.',
   SO('3. Sort into rhyme families. (6 marks)',['cat','hen'],['hat','pen','mat','ten','bat','men'],[0,1,0,1,0,1]),
   CH('4. Which word does not rhyme? Circle it. (2 marks)',[['',['top','hop','sun'],2],['',['wig','dig','cup'],2]]),
   F('5. Finish the rhyme. (2 marks)',['Hickory, dickory, dock, the mouse ran up the {{clock}}.','Hot cross buns! One a penny, two a penny, hot cross {{buns}}!'],1),
   DR('Draw the mouse and the clock.',90),
   HOW),
  pg('Word Mat: Rhymes','Keep this mat on the table. Read each family and add your own rhymes.','Know rhyme families and the rhymes we learnt.',
   CN(['cat','bat'],'cat · hat · bat · mat · sat · rat','The at family'),
   CN(['pen'],'pen · hen · ten · men · den','The en family'),
   CN(['pig'],'pig · wig · big · dig · fig','The ig family'),
   CN(['dog'],'dog · log · fog · frog · jog','The og family'),
   CN(['sun'],'sun · run · bun · fun · one','The un family'),
   NO('<b>Rhyming words</b> end with the same sound.<br><b>Rhymes we know</b>: Hickory Dickory Dock (dock, clock) · Hot Cross Buns (buns, one, penny)'))]);

 /* ---- Topic 7: Read and answer ---- */
 mo(19,'Sam and the Cat',
  CH('B. Read the story again. True or false? Circle.',[['Sam has a red cap.',0],['The cap is on the bed.',1],['The cat is fat.',0],['The cat sits on Sam.',1]],TF),
  F('C. Fill in from the story.',['Sam has a red {{cap}}.','A fat {{cat}} sits on the cap.','Sam is {{sad}}.','The cat runs {{off}}.'],2),
  DR('D. Draw the fat cat on the red cap.',90));
 mo(20,'The Hen',
  F('B. Fill in from the story.',['Ben has a {{hen}}.','The hen is in a {{pen}}.','The hen has {{ten}} eggs.','Ben gets the eggs for {{Mum}}.'],2),
  CH('C. Circle the answer.',[['How many eggs?',['ten','two'],0],['Where is the hen?',['in a pen','on a bus'],0],['Who gets the eggs?',['Ben','the hen'],0]]),
  CH('D. Find the rhymes in the story.',[['hen rhymes with',['pen','pig'],0]]),
  WR('E. Read and copy.',['The hen has ten eggs. ____________________']));
 mo(21,'Story Order',
  CY('B. Pip the Pup: read the story in order.',[['dog','Pip digs in the {{mud}}.'],['bathtub','Pip gets a big {{bath}}.'],['sparkles','Now Pip is {{fresh}} and fit.']]),
  F('C. Number the sentences 1, 2, 3 in order.',['The hen sits on her eggs. {{2}}','A chick hops out of an egg. {{3}}','The hen makes a nest. {{1}}'],1),
  BK(['First','Next','Last']),
  F('D. Fill in with a word from the box.',['{{First}} I get up.','{{Next}} I eat my egg.','{{Last}} I go to school.'],1));
 addPages(S,'Read and answer',[
  pg('Read and Answer Warm-up ★','Start here if reading stories is new. Read the story with a grown-up.','Read three short sentences and answer questions.',
   CN(['open-book','eye'],'Read the story. Point to each word. Read the question. Look back in the story to find the answer.','How to answer'),
   PA('Tom has a dog. The dog is big. The dog can run.'),
   CH('A. Circle the answer.',[['Who has a dog?',['Tom','Sam'],0],['Is the dog big or small?',['big','small'],0],['What can the dog do?',['run','fly'],0]]),
   CH('B. Yes or no? Circle.',[['Tom has a cat.',1],['The dog can run.',0]],YN),
   DR('C. Draw Tom and his big dog.',120)),
  pg('Read and Answer Challenge ★★★','Read the story on your own first. A grown-up can help.','Answer questions, order events and say why.',
   PA('Meena has a big red box. In the box is a hat, a cup and a pen. Meena puts on the hat. She drinks milk from the cup. Then she writes her name with the pen. "This is the best box!" said Meena.'),
   CH('A. Circle the answer.',[['What colour is the box?',['red','tan'],0],['What is NOT in the box?',['a hat','a bag'],1],['What does Meena drink?',['milk','tea'],0],['What does she do with the pen?',['writes her name','draws a cat'],0]]),
   F('B. Number the sentences 1, 2, 3 in order.',['She drinks milk. {{2}}','She writes her name. {{3}}','She puts on the hat. {{1}}'],1),
   CH('C. Why is Meena happy? Circle.',[['',['She likes the things in the box.','The box is empty.'],0]]),
   WR('D. What would you put in a box?',['I would put ____________________ in my box.'])),
  pg('Topic Test: Read and Answer (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a short story and answering questions.',
   SC(20,10,16),
   PA('Ali has a fan. The fan is red. It is a hot day. Ali sits by the fan. Now Ali is not hot.'),
   CH('1. Circle the answer. (4 marks)',[['What does Ali have?',['a fan','a cat'],0],['What colour is the fan?',['red','blue'],0],['Is it a hot day or a cold day?',['hot','cold'],0],['Where does Ali sit?',['by the fan','on a bus'],0]]),
   CH('2. True or false? Circle. (4 marks)',[['The fan is red.',0],['It is a cold day.',1],['Ali sits by the fan.',0],['Ali is hot at the end.',1]],TF),
   F('3. Fill in from the story. (2 marks)',['Ali has a {{fan}}.','Now Ali is not {{hot}}.'],2)),
  pg('Topic Test: Read and Answer (2)','Add up your marks from both pages.','Check story order and finding facts.',
   PA('A pig sat in the mud. A dog ran up. "Can I sit in the mud?" said the dog. "Yes," said the pig. The pig and the dog sat in the mud. They had fun.'),
   CH('4. Circle the answer. (4 marks)',[['Where did the pig sit?',['in the mud','on a mat'],0],['Who ran up?',['a dog','a cat'],0],['What did the pig say?',['Yes','No'],0],['Did they have fun?',['yes','no'],0]]),
   F('5. Number the sentences 1, 2, 3 in order. (3 marks)',['The dog and the pig sat in the mud. {{3}}','A pig sat in the mud. {{1}}','A dog ran up. {{2}}'],1),
   CH('6. Yes or no? Circle. (3 marks)',[['The dog ran up.',0],['The pig said no.',1],['They sat in the mud.',0]],YN),
   HOW),
  pg('Word Mat: Read and Answer','Keep this mat on the table. Use it when you read a story.','Know question words and story order words.',
   CN(['open-book','eye'],'1. Read the story. 2. Read the question. 3. Look back in the story. 4. Circle or write the answer.','How to answer'),
   NO('<b>Question words</b><br><b>Who?</b> a person or animal · <b>What?</b> a thing · <b>Where?</b> a place<br><b>When?</b> a time · <b>How many?</b> a number · <b>Why?</b> a reason'),
   CY('Story order',[['egg','First, an egg.'],['hatching-chick','Next, a chick.'],['chicken','Last, a hen.']]),
   NO('<b>Story order words</b>: first · next · then · last'),
   BK(['who','what','where','when','first','next','last']),
   DR('Draw your favourite story character.',90))]);

 /* ---- Topic 8: Writing words ---- */
 mo(22,'Missing Letter',
  FP('B. Look at the picture. Write the missing letter.',[['cat','{{c}}at'],['dog','do{{g}}'],['sun','s{{u}}n'],['pig','{{p}}ig'],['bed','be{{d}}'],['fox','f{{o}}x'],['bus','bu{{s}}'],['pen','{{p}}en']],2),
  F('C. Write the missing vowel in the sentence.',['I have a b{{a}}g.','The h{{e}}n is red.','A fr{{o}}g can hop.','My c{{u}}p is full.'],2));
 mo(23,'Copy the Sentence',
  NO('Remember: a capital letter at the start · a finger space between words · a full stop at the end.'),
  CH('B. Is the sentence written right? Circle yes or no.',[['the dog is big.',1],['Ilikemilk.',1],['The sun is hot',1]],YN),
  FP('C. Look at the picture. Finish the sentence.',[['cat','The {{cat}} sat.'],['pig','I see a {{pig}}.'],['bus','The {{bus}} is red.'],['sun','The {{sun}} is hot.']],2),
  WR('D. Write it again with a capital letter and a full stop.',['the hen is in the pen  ______________________________','i like jam  ______________________________']));
 mo(24,'All About Me',
  WR('B. Write more about you.',['My best friend is ______________.','My favourite colour is ______________.','I can ______________.','I live in ______________.','There are ______ people in my family.','My favourite food is ______________.']));
 addPages(S,'Writing words',[
  pg('Writing Words Warm-up ★','Start here if writing words is new. Say each word slowly with a grown-up.','Write the sounds you hear in small words.',
   CN(['pencil','writing-hand'],'Say the word slowly: c-a-t. Write one letter for each sound you hear.','Sound it out'),
   FP('A. Look at the picture. Write the first letter.',[['cat','{{c}}at'],['sun','{{s}}un'],['dog','{{d}}og'],['pig','{{p}}ig']],2),
   TR('B. Trace the sentence.',['I can see a cat.'],2),
   F('C. Write the missing vowel.',['h{{a}}t','p{{e}}n','s{{i}}t','m{{u}}g'],4),
   WR('D. Copy the sentence.',['I can see a cat. ______________________________']),
   DR('E. Draw the cat.',80)),
  pg('Writing Words Challenge ★★★','Try each one on your own first. A grown-up can help.','Spell whole words and write a correct sentence.',
   FP('A. Look at the picture. Write the whole word.',[['cat','{{cat}}'],['dog','{{dog}}'],['bus','{{bus}}'],['fox','{{fox}}'],['pen','{{pen}}'],['bed','{{bed}}']],3),
   CH('B. Spot the spelling mistake. Is the word right? Circle yes or no.',[['pyg',1],['hen',0],['sunn',1],['cup',0]],YN),
   F('C. Put the words in order to make a sentence.',['sat. / cat / The → {{The cat sat.}}','hot. / is / sun / The → {{The sun is hot.}}'],1),
   WR('D. Write your own sentence about a pet. Use a capital letter and a full stop.',['____________________________________']),
   CH('E. Which sentence is written right? Circle it.',[['',['the dog can run.','The dog can run.'],1],['',['I like jam.','i like jam'],0]])),
  pg('Topic Test: Writing Words (1)','A grown-up reads the instructions and marks the test out of 24.','Check spelling short words.',
   SC(24,12,20),
   FP('1. Look at the picture. Write the word. (6 marks)',[['cat','{{cat}}'],['pig','{{pig}}'],['sun','{{sun}}'],['bed','{{bed}}'],['fox','{{fox}}'],['bus','{{bus}}']],3),
   F('2. Write the missing vowel. (4 marks)',['c{{u}}p','h{{e}}n','l{{o}}g','b{{a}}g'],4),
   F('3. Put the letters in order to make a word. (4 marks)',['g o d → {{dog}}','n u s → {{sun}}','t a h → {{hat}}','n e h → {{hen}}'],2),
   DR('Draw one word from question 3. Write the word under it.',140)),
  pg('Topic Test: Writing Words (2)','Add up your marks from both pages.','Check writing sentences with capitals, spaces and full stops.',
   CH('4. Is the sentence written right? Circle yes or no. (4 marks)',[['I see a dog.',0],['the cat is fat.',1],['Ihaveabag.',1],['The bus is red.',0]],YN),
   WR('5. Copy the sentence neatly. (2 marks)',['I can see a red bus. ______________________________']),
   WR('6. Write a sentence about you. Start with I. (4 marks: capital, spaces, full stop, makes sense)',['____________________________________','____________________________________']),
   DR('Draw a picture for your sentence.',120),
   HOW),
  pg('Word Mat: Writing Words','Keep this mat on the table. Use it when you write.','Know how to write a word and a good sentence.',
   CN(['pencil','writing-hand'],'1. Say the word slowly. 2. Hear each sound. 3. Write one letter for each sound. 4. Read it back.','Writing a word'),
   NO('<b>A good sentence</b> has: a capital letter at the start · finger spaces between words · a full stop at the end.<br>Example: <b>I can see a cat.</b>'),
   CN(['cat','dog','sun'],'cat · dog · sun · pen · pig · bus · hen · bed · cup · fox','Words I can write'),
   NO('<b>Words about me</b>: my name · I am · I like · I can · my family · my school'),
   BK(['I','can','see','the','is','like','my']),
   DR('Write your name in your best writing.',150))]);
});

/* D27: KG English topics 9 to 12 (Capital and small letters; Naming and doing words; Long vowel sounds with e; Blends bl, cl, fl).
   Same method as D25 and D26. */
DEPTH.push(({addPages})=>{const S='kg-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const CS=['capital','small'],ND=['naming word','doing word'],SL=['short e','long e'],BCF=['bl','cl','fl'];

 /* ---- Topic 9: Capital and small letters ---- */
 mo(25,'Match the Letters',
  MA('B. Match each capital letter to its small letter.',['E','H','N','Q','T'],['e','h','n','q','t']),
  CH('C. Circle the small letter that matches.',[['G',['g','q'],0],['B',['d','b'],1],['P',['p','q'],0],['D',['b','d'],1]]),
  F('D. Write the capital letter.',['a → {{A}}','r → {{R}}','g → {{G}}'],3));
 mo(26,'Write the Small Letter',
  F('B. Now write the capital letter.',['b → {{B}}','k → {{K}}','s → {{S}}','w → {{W}}','j → {{J}}','u → {{U}}','y → {{Y}}','z → {{Z}}'],2),
  F('C. Write the missing small letters.',['a b {{c}} d','e {{f}} g h','i j k {{l}}','m {{n}} o p','q r {{s}} t','u v {{w}} x'],3),
  NO('Tip: say the letter name, then write both shapes: Bb, Kk, Ss.'),
  TR('D. Trace the small letters.',['a b c d e f g'],2));
 mo(27,'Capital or Small?',
  NO('Names of people, places and days start with a capital letter: Ali, Lahore, Monday. A sentence starts with a capital letter too.'),
  F('C. Write the name again with a capital letter.',['ali → {{Ali}}','sara → {{Sara}}','lahore → {{Lahore}}','monday → {{Monday}}','zain → {{Zain}}','karachi → {{Karachi}}'],2),
  CH('D. Which is written right? Circle it.',[['',['the cat is big.','The cat is big.'],1],['',['I live in Lahore.','I live in lahore.'],0]]));
 addPages(S,'Capital and small letters',[
  pg('Capital and Small Warm-up ★','Start here if capital letters are new. Say each letter with a grown-up.','Match capital and small letters that look alike.',
   CN(['abc','input-latin-letters'],'Every letter has two shapes. A is the capital letter and a is the small letter. They say the same sound.','Two shapes, one sound'),
   TR('A. Trace the pairs.',['Aa Bb Cc Dd Ee'],2),
   MA('B. Match the capital to the small letter.',['C','O','S','W','Z'],['c','o','s','w','z']),
   F('C. Write the small letter.',['C → {{c}}','O → {{o}}','S → {{s}}','P → {{p}}'],4),
   DR('D. Write your name. Colour the capital letter.',90)),
  pg('Capital and Small Challenge ★★★','Try each one on your own first. A grown-up can help.','Use capital letters in names and sentences.',
   CH('A. Which pair does not match? Circle it.',[['',['Bb','Dd','Gq'],2],['',['Rr','Hn','Ee'],1],['',['Pd','Mm','Ff'],0],['',['Tt','Kk','Ab'],2]]),
   CH('B. Spot the mistake. Is it written right? Circle yes or no.',[['My cat is called Billu.',0],['i like mangoes.',1],['We went to karachi.',1],['Today is Friday.',0]],YN),
   F('C. Write the sentence again with capital letters.',['my name is ali. → {{My name is Ali.}}','we live in lahore. → {{We live in Lahore.}}'],1),
   CH('D. Circle the word that needs a capital letter.',[['I play with sara.',['play','sara'],1],['We go to school on monday.',['monday','school'],0],['the bus is red.',['the','red'],0]])),
  pg('Topic Test: Capital and Small (1)','A grown-up reads the instructions and marks the test out of 20.','Check matching capital and small letters.',
   SC(20,10,16),
   MA('1. Match the capital to the small letter. (5 marks)',['A','G','R','D','Q'],['a','g','r','d','q']),
   F('2. Write the small letter. (5 marks)',['B → {{b}}','H → {{h}}','E → {{e}}','N → {{n}}','L → {{l}}'],5),
   CH('3. Capital or small? Circle. (4 marks)',[['K',0],['f',1],['W',0],['b',1]],CS)),
  pg('Topic Test: Capital and Small (2)','Add up your marks from both pages.','Check using capital letters.',
   F('4. Write the capital letter. (3 marks)',['m → {{M}}','t → {{T}}','y → {{Y}}'],3),
   F('5. Write the name with a capital letter. (2 marks)',['sara → {{Sara}}','lahore → {{Lahore}}'],2),
   CH('6. Which is written right? Circle it. (1 mark)',[['',['the sun is hot.','The sun is hot.'],1]]),
   DR('Draw a picture of you. Write your name with a capital letter.',150),
   HOW),
  pg('Word Mat: Capital and Small Letters','Keep this mat on the table. Say each pair and point to the capital.','Know all the capital and small letter pairs.',
   NO('<b>Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm</b><br><b>Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz</b>'),
   CN(['abc','input-latin-letters'],'Same shape, just bigger: Cc Oo Ss Vv Ww Xx Zz. Different shape: Aa Bb Dd Ee Gg Hh Qq Rr.','Look at the shapes'),
   NO('<b>Use a capital letter for</b>: the start of a sentence · names of people (Ali, Sara) · places (Lahore, Pakistan) · days (Monday) · the word I'),
   NO('<b>Take care</b>: b and d face different ways. p and q face different ways.'),
   BK(['Ali','Sara','Lahore','Pakistan','Monday','I']),
   DR('Write your name and the name of your city.',110))]);

 /* ---- Topic 10: Naming and doing words ---- */
 mo(28,'Naming Words',
  NO('A naming word names a person, an animal, a place or a thing: girl, cat, school, cup.'),
  FP('B. Look at the picture. Write the naming word.',[['cat','{{cat}}'],['bus','{{bus}}'],['pen','{{pen}}'],['red-apple','{{apple}}'],['chair','{{chair}}'],['dog','{{dog}}']],3),
  CH('C. Is it a naming word? Circle yes or no.',[['tree',0],['run',1],['book',0],['jump',1],['girl',0],['sing',1]],YN));
 mo(29,'Doing Words',
  NO('A doing word tells us what someone does: run, eat, swim, sleep.'),
  BK(['fly','swim','run','sleep','read','eat']),
  FP('B. Look at the picture. Write the doing word from the box.',[['bird','A bird can {{fly}}.'],['fish','A fish can {{swim}}.'],['person-running','I can {{run}}.'],['sleeping-face','I {{sleep}} at night.'],['open-book','I {{read}} a book.'],['red-apple','I {{eat}} an apple.']],2),
  CH('C. Is it a doing word? Circle yes or no.',[['clap',0],['bag',1],['hop',0]],YN));
 mo(30,'Naming or Doing?',
  CH('B. Naming word or doing word? Circle.',[['dog',0],['kick',1],['ball',0],['drink',1],['house',0],['write',1]],ND),
  CH('C. Circle the doing word in the sentence.',[['The cat sleeps.',['cat','sleeps'],1],['Ali kicks the ball.',['kicks','ball'],0]]),
  CH('D. Circle the naming word in the sentence.',[['The duck swims.',['duck','swims'],0],['I eat rice.',['eat','rice'],1]]));
 addPages(S,'Naming and doing words',[
  pg('Naming and Doing Warm-up ★','Start here if this is new. Point to the picture and say the word with a grown-up.','Name things and actions in pictures.',
   CN(['cat','person-running'],'Naming words name things: cat, ball, house. Doing words tell what someone does: run, jump, eat.','Naming and doing'),
   FP('A. Write the naming word.',[['cat','{{cat}}'],['sun','{{sun}}'],['bus','{{bus}}'],['fish','{{fish}}']],2),
   CP('B. Look at the picture. Circle the doing word.',[['person-running','run',0],['sleeping-face','sleep',1],['clapping-hands','clap',2]],['run','sleep','clap']),
   DR('C. Draw yourself doing something you like.',120)),
  pg('Naming and Doing Challenge ★★★','Try each one on your own first. A grown-up can help.','Find naming and doing words in sentences.',
   CH('A. Which word is not a naming word? Circle it.',[['',['cup','bag','jump'],2],['',['swim','cow','bed'],0],['',['pen','eat','hat'],1],['',['tree','door','sing'],2]]),
   CH('B. True or false? Circle.',[['run is a doing word.',0],['school is a doing word.',1],['ball is a naming word.',0],['eat is a naming word.',1]],TF),
   BK(['barks','swims','flies','moos']),
   F('C. Finish the sentence with a doing word from the box.',['The dog {{barks}}.','The fish {{swims}}.','The bird {{flies}}.','The cow {{moos}}.'],2),
   WR('D. Write a sentence. Use one naming word and one doing word.',['____________________________________'])),
  pg('Topic Test: Naming and Doing (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding naming words and doing words.',
   SC(20,10,16),
   FP('1. Look at the picture. Write the naming word. (4 marks)',[['dog','{{dog}}'],['chair','{{chair}}'],['pen','{{pen}}'],['red-apple','{{apple}}']],2),
   CH('2. Naming word or doing word? Circle. (6 marks)',[['cat',0],['swim',1],['book',0],['hop',1],['bus',0],['eat',1]],ND)),
  pg('Topic Test: Naming and Doing (2)','Add up your marks from both pages.','Check naming and doing words in sentences.',
   SO('3. Sort the words. (6 marks)',['Naming word','Doing word'],['cup','read','tree','kick','girl','clap'],[0,1,0,1,0,1]),
   CH('4. Circle the doing word. (2 marks)',[['The bird sings.',['bird','sings'],1],['Sam jumps.',['jumps','Sam'],0]]),
   CH('5. Circle the naming word. (2 marks)',[['The duck swims.',['duck','swims'],0],['I drink milk.',['drink','milk'],1]]),
   DR('Draw a dog. Write what it can do.',100),
   HOW),
  pg('Word Mat: Naming and Doing Words','Keep this mat on the table. Read the words and act out the doing words.','Know naming words and doing words.',
   CN(['girl','cat','school'],'Naming words name a person, an animal, a place or a thing.<br>girl · boy · cat · dog · school · house · cup · ball · tree · bus','Naming words'),
   CN(['person-running','sleeping-face','clapping-hands'],'Doing words tell what someone does.<br>run · jump · eat · drink · sleep · read · swim · clap · sing · fly','Doing words'),
   NO('<b>A sentence often has both</b>: The <b>dog</b> (naming) <b>barks</b> (doing). The <b>bird</b> <b>flies</b>. <b>I</b> <b>read</b>.'),
   BK(['cat','bus','tree','run','eat','swim']),
   DR('Draw one naming word and one doing word.',110))]);

 /* ---- Topic 11: Long vowel sounds with e ---- */
 mo(31,'The Long e Sound',
  CP('B. Look at the picture. Say the word. Short e or long e? Circle.',[['honeybee','bee',1],['bed','bed',0],['deciduous-tree','tree',1],['egg','egg',0],['ewe','sheep',1],['pen','pen',0]],SL));
 mo(32,'Words with ee',
  FP('B. Look at the picture. Write ee.',[['ewe','sh{{ee}}p'],['footprints','f{{ee}}t'],['green-circle','gr{{ee}}n'],['cheese-wedge','ch{{ee}}se']],2),
  F('C. Write ee to finish the word.',['s{{ee}}','w{{ee}}k','m{{ee}}t','kn{{ee}}','b{{ee}}f','f{{ee}}d'],3),
  CH('D. Circle the word that fits.',[['A ___ says baa.',['sheep','ship'],0],['I have two ___.',['feet','fat'],0],['There are 7 days in a ___.',['week','wet'],0]]),
  WR('E. Read and copy.',['I see a bee in the tree. ______________________________']));
 mo(33,'Words with ea',
  FP('B. Look at the picture. Write ea.',[['beach-with-umbrella','b{{ea}}ch'],['open-book','r{{ea}}d'],['teacup-without-handle','t{{ea}}'],['fallen-leaf','l{{ea}}f']],2),
  F('C. Write ea to finish the word.',['m{{ea}}t','s{{ea}}t','b{{ea}}n','p{{ea}}','dr{{ea}}m','cl{{ea}}n'],3),
  CH('D. Circle the word that fits.',[['I ___ my lunch.',['eat','at'],0],['Please sit on this ___.',['seat','set'],0],['Wash your hands. Keep them ___.',['clean','clap'],0]]),
  WR('E. Read and copy.',['I read a book by the sea. ______________________________']));
 mo(34,'Just e',
  CH('B. Circle the word that fits.',[['___ is my dad.',['He','Hat'],0],['___ is my mum.',['She','Ship'],0],['Can you see ___?',['me','men'],0],['___ go to school.',['We','Wet'],0]]),
  F('C. Write he, she, we or me.',['Ali is a boy. {{He}} is six.','Sara is a girl. {{She}} can run.','Mum and I go out. {{We}} go to the shop.','Look at {{me}}! I can hop.'],1));
 mo(35,'Sort the Words',
  SO('B. Sort the words by how long e is spelt.',['ee','ea','e'],['tree','leaf','me','seed','tea','he','bee','eat','we'],[0,1,2,0,1,2,0,1,2]),
  CH('C. Which word does not have long e? Circle it.',[['',['see','bed','tea'],1],['',['leaf','ten','green'],1],['',['she','red','sheep'],1],['',['peg','meat','feet'],0]]));
 mo(36,'Choose the Word',
  PC('B. Look at the picture. Circle the right word.',['honeybee','ewe','fallen-leaf','beach-with-umbrella'],[['',['bee','bed'],0],['',['ship','sheep'],1],['',['leaf','left'],0],['',['bench','beach'],1]]),
  CH('C. Circle the word that fits.',[['We swim in the ___.',['sea','set'],0],['A bird can ___ a seed.',['eat','egg'],0],['I brush my ___.',['teeth','ten'],0],['Please keep the room ___.',['clean','clap'],0]]));
 mo(37,'Read and Answer',
  F('B. Fill in from the story.',['I see a {{bee}} in the green tree.','It sits on a {{leaf}}.','Then it flies to the {{sea}}.','We eat a {{treat}}.'],2),
  CH('C. Circle the answer.',[['What colour is the tree?',['green','red'],0],['Where does the bee fly?',['to the sea','to school'],0],['What do we sit on?',['a seat','a bed'],0]]),
  CH('D. Find a long e word in the story.',[['',['bee','bed'],0],['',['ten','tree'],1]]),
  DR('E. Draw the bee on the leaf.',60));
 mo(38,'Rhyme Time',
  CH('B. Do they rhyme? Circle yes or no.',[['bee and tree',0],['leaf and log',1],['sheep and sleep',0],['me and men',1]],YN),
  F('C. Finish the rhyme family.',['bee, see, tr{{ee}}','eat, seat, m{{eat}}','feet, meet, gr{{eet}}','me, we, h{{e}}'],2),
  FP('D. Look at the picture. Write a word that rhymes.',[['honeybee','see rhymes with {{bee}}'],['ewe','sleep rhymes with {{sheep}}'],['deciduous-tree','three rhymes with {{tree}}'],['footprints','meet rhymes with {{feet}}']],2));
 mo(39,'Count the Long e',
  WP('More sentences. Write how many long e words.',['I eat a green bean. Long e words: {{3}}','We see the sea. Long e words: {{3}}','He has a seed. Long e words: {{2}}']),
  CH('B. Circle the long e word in the sentence.',[['A bee is small.',['bee','small'],0],['I can read.',['can','read'],1],['The cat is on the seat.',['seat','cat'],0],['Look at the green bag.',['bag','green'],1],['My dog sleeps.',['sleeps','dog'],0]]),
  WR('C. Write two long e words for things in your home.',['________________   ________________']));
 mo(40,'My Long e Sentence',
  BK(['bee','tree','sea','leaf','sheep','green']),
  F('A. Finish the sentence with a word from the box.',['A {{bee}} can buzz.','The {{sheep}} says baa.','The grass is {{green}}.','A {{leaf}} fell down.','We swim in the {{sea}}.','A bird sits in the {{tree}}.'],2),
  CH('B. Circle the long e word.',[['',['bed','bee'],1],['',['tea','ten'],0],['',['men','me'],1]]),
  WR('C. Write one more sentence with a long e word.',['____________________________________']));
 addPages(S,'Long vowel sounds with e',[
  pg('Long e Warm-up ★','Start here if long e is new. Stretch the sound with a grown-up: beeeee.','Hear long e in words with ee.',
   CN(['honeybee','deciduous-tree'],'Long e says its name: /ee/. bee · tree · see. We often write it ee.','Long e'),
   TR('A. Trace and say.',['ee ee ee'],2),
   CP('B. Short e or long e? Circle.',[['honeybee','bee',1],['bed','bed',0],['deciduous-tree','tree',1],['pen','pen',0]],SL),
   FP('C. Write ee.',[['honeybee','b{{ee}}'],['deciduous-tree','tr{{ee}}'],['footprints','f{{ee}}t'],['seedling','s{{ee}}d']],2),
   DR('D. Draw a bee in a tree.',70)),
  pg('Long e Challenge ★★★','Read each word on your own first. A grown-up can help.','Read, spell and spot long e words.',
   CH('A. Which word has a different sound? Circle it.',[['',['bee','see','bed'],2],['',['leaf','pen','tea'],1],['',['me','men','we'],1],['',['feet','seat','net'],2]]),
   CH('B. Spot the mistake. Is the word spelt right? Circle yes or no.',[['tree',0],['sheap',1],['leaf',0],['gren',1]],YN),
   F('C. Add ee or ea to make a long e word.',['b + ee = {{bee}}','t + ea = {{tea}}','s + ea = {{sea}}','tr + ee = {{tree}}'],2),
   CH('D. Read and choose. Circle.',[['We drink this.',['tea','sea'],0],['It has a lot of water and waves.',['sea','see'],0]]),
   WR('E. Write a sentence with two long e words.',['____________________________________'])),
  pg('Topic Test: Long e (1)','A grown-up reads the instructions and marks the test out of 20.','Check hearing and spelling long e.',
   SC(20,10,16),
   CP('1. Short e or long e? Circle. (6 marks)',[['honeybee','bee',1],['egg','egg',0],['ewe','sheep',1],['bed','bed',0],['deciduous-tree','tree',1],['pen','pen',0]],SL),
   FP('2. Write ee or ea. (4 marks)',[['footprints','f{{ee}}t'],['fallen-leaf','l{{ea}}f'],['teacup-without-handle','t{{ea}}'],['green-circle','gr{{ee}}n']],2)),
  pg('Topic Test: Long e (2)','Add up your marks from both pages.','Check reading long e words.',
   CH('3. Circle the word that fits. (4 marks)',[['A ___ can buzz.',['bee','bed'],0],['I ___ at night.',['sleep','slip'],0],['We swim in the ___.',['sea','set'],0],['___ is my mum.',['She','Ship'],0]]),
   SO('4. Sort the words. (4 marks)',['ee','ea'],['seed','meat','week','bean'],[0,1,0,1]),
   CH('5. Do they rhyme? Circle yes or no. (2 marks)',[['bee and tree',0],['leaf and log',1]],YN),
   DR('Draw a sheep on green grass.',100),
   HOW),
  pg('Word Mat: Long e','Keep this mat on the table. Read the words and stretch the long e sound.','Know three ways to spell long e.',
   CN(['honeybee','deciduous-tree','ewe'],'bee · see · tree · three · feet · green · seed · sheep · week · sleep','ee'),
   CN(['fallen-leaf','teacup-without-handle','beach-with-umbrella'],'leaf · tea · sea · eat · seat · meat · bean · read · beach · clean','ea'),
   CN(['girl','boy'],'me · we · he · she · be','e at the end'),
   NO('<b>Short e or long e?</b><br>short e: bed · pen · hen · red · ten<br>long e: bee · tea · she · tree · sea'),
   BK(['bee','tree','leaf','sea','she','green']),
   DR('Draw one ee word and one ea word.',90))]);

 /* ---- Topic 12: Blends bl, cl, fl ---- */
 mo(41,'What Is a Blend?',
  CH('B. Say the word. Circle the blend you hear at the start.',[['black',0],['clap',1],['flat',2],['club',1]],BCF),
  F('C. Write the blend.',['{{bl}}ue','{{cl}}ock','{{fl}}ag'],3));
 mo(42,'Words with bl',
  FP('B. Look at the picture. Write bl.',[['black-circle','{{bl}}ack'],['blue-square','{{bl}}ue'],['blossom','{{bl}}ossom'],['winking-face','{{bl}}ink']],2),
  F('C. Write bl to finish the word.',['{{bl}}ock','{{bl}}ow','{{bl}}ot','{{bl}}ess','{{bl}}ade','{{bl}}anket'],3),
  CH('D. Circle the word that fits.',[['The sky is ___.',['blue','clue'],0],['Crows are ___.',['black','back'],0],['I ___ out the candles on my cake.',['blow','bow'],0],['I build a tower with each ___.',['block','lock'],0]]),
  WR('E. Read and copy.',['The black cat has a blue blanket. ____________________']));
 mo(43,'Words with cl',
  F('B. Write cl to finish the word.',['{{cl}}ap','{{cl}}ip','{{cl}}ass','{{cl}}imb','{{cl}}ean','{{cl}}iff'],3),
  CH('C. Circle the word that fits.',[['A ___ tells the time.',['clock','lock'],0],['We ___ our hands.',['clap','lap'],0],['A white ___ is in the sky.',['cloud','loud'],0],['A ___ has a red nose.',['clown','crown'],0],['I can ___ a tree.',['climb','limb'],0]]),
  CH('D. True or false? Circle.',[['clock starts with cl.',0],['clap starts with bl.',1]],TF),
  WR('E. Read and copy.',['The clown can clap. ______________________________']));
 mo(44,'Words with fl',
  F('B. Write fl to finish the word.',['{{fl}}at','{{fl}}ip','{{fl}}ap','{{fl}}oor','{{fl}}ute','{{fl}}ow'],3),
  CH('C. Circle the word that fits.',[['A bird can ___.',['fly','sky'],0],['A ___ is pink.',['flamingo','mango'],0],['A rose is a ___.',['flower','flour'],0],['Our ___ is green and white.',['flag','bag'],0],['Sweep the ___.',['floor','door'],0]]),
  CH('D. True or false? Circle.',[['fly starts with fl.',0],['flag starts with cl.',1]],TF),
  WR('E. Read and copy.',['A fly sat on the flag. ______________________________']));
 mo(45,'Build the Words',
  F('B. Build more words.',['bl + ink = {{blink}}','cl + ock = {{clock}}','fl + ip = {{flip}}','bl + ue = {{blue}}','cl + ub = {{club}}','fl + ap = {{flap}}'],2),
  F('C. Change the blend to make a new word.',['clap → change cl to fl → {{flap}}','block → change bl to cl → {{clock}}','flip → change fl to cl → {{clip}}','clock → change cl to fl → {{flock}}'],1),
  CH('D. Which is a real word? Circle it.',[['',['black','blak'],0],['',['clag','flag'],1],['',['clap','blap'],0],['',['bloo','blue'],1]]),
  F('E. Take away the l. What word is left?',['clap → {{cap}}','black → {{back}}','flat → {{fat}}','clamp → {{camp}}'],2));
 mo(46,'Sort the Blends',
  SO('B. Sort more words.',['bl','cl','fl'],['blow','climb','flower','block','cloud','flat','blossom','clown','flip'],[0,1,2,0,1,2,0,1,2]),
  CH('C. Does the word start with a blend? Circle yes or no.',[['clap',0],['cat',1],['flag',0],['fan',1],['blue',0],['bag',1]],YN));
 mo(47,'Choose the Word',
  PC('B. Look at the picture. Circle the right word.',['alarm-clock','triangular-flag','cloud','clapping-hands'],[['',['clock','block'],0],['',['flag','flat'],0],['',['cloud','loud'],0],['',['flap','clap'],1]]),
  CH('C. Circle the word that fits.',[['A ___ can buzz.',['fly','flag'],0],['I wear a ___ hat.',['black','clap'],0],['We go to ___ at nine.',['class','flash'],0],['I sleep under a ___.',['blanket','clock'],0]]));
 mo(48,'Read and Answer',
  F('B. Fill in from the story.',['A {{black}} fly sat on a flag.','A {{clown}} came to clap and play.','The fly flew up to a big white {{cloud}}.','Then it sat on a {{blue}} flower.'],2),
  CH('C. Circle the answer.',[['What colour is the fly?',['black','red'],0],['Where did the fly go?',['to a cloud','to a clock'],0],['What colour is the flower?',['blue','pink'],0]]),
  CH('D. Find the blend. Circle the word that starts with fl.',[['',['fly','clown'],0],['',['black','flower'],1]]));
 mo(49,'Count the Blends',
  WP('More sentences. Write how many blend words.',['The clown has a black flag. Blend words: {{3}}','Flip the blue block. Blend words: {{3}}']),
  CH('B. Circle the blend word in the sentence.',[['I can clap.',['can','clap'],1],['The bird can fly.',['fly','bird'],0],['My bag is black.',['bag','black'],1],['Look at the clock.',['clock','look'],0]]));
 mo(50,'My Blend Sentence',
  BK(['clock','flag','blue','clap','fly','cloud']),
  F('A. Finish the sentence with a word from the box.',['The sky is {{blue}}.','A {{fly}} can buzz.','The {{clock}} says ten.','Our {{flag}} is green and white.','We {{clap}} our hands.','A {{cloud}} is in the sky.'],2),
  CH('B. Circle the blend word.',[['',['cap','clap'],1],['',['flag','fan'],0],['',['bag','black'],1]]));
 addPages(S,'Blends bl, cl, fl',[
  pg('Blends Warm-up ★','Start here if blends are new. Say each blend slowly, then fast, with a grown-up.','Hear bl, cl and fl at the start of words.',
   CN(['blue-circle','alarm-clock','triangular-flag'],'Say two sounds fast: b + l = bl (blue). c + l = cl (clock). f + l = fl (flag).','Blends'),
   TR('A. Trace and say.',['bl cl fl'],2),
   CP('B. Look at the picture. Circle the blend.',[['blue-circle','blue',0],['alarm-clock','clock',1],['triangular-flag','flag',2],['cloud','cloud',1]],BCF),
   FP('C. Write the blend.',[['blue-circle','{{bl}}ue'],['alarm-clock','{{cl}}ock'],['triangular-flag','{{fl}}ag'],['fly','{{fl}}y']],2),
   DR('D. Draw a flag.',50)),
  pg('Blends Challenge ★★★','Read each word on your own first. A grown-up can help.','Read, build and spell words with blends.',
   CH('A. Which word has a different blend? Circle it.',[['',['black','blue','clap'],2],['',['clock','flag','cloud'],1],['',['fly','flat','blink'],2],['',['club','clip','flip'],2]]),
   CH('B. Spot the mistake. Is the word spelt right? Circle yes or no.',[['flagg',1],['clock',0],['bloo (the colour)',1],['clap',0]],YN),
   F('C. Write the whole word.',['It tells the time: {{clock}}','The colour of the sky: {{blue}}','A small insect that buzzes: {{fly}}','We do this with our hands: {{clap}}'],1),
   F('D. Change one letter to make a new word.',['flap → fl _ p → {{flip}}','clap → cl _ p → {{clip}}','black → bl _ ck → {{block}}'],1)),
  pg('Topic Test: Blends (1)','A grown-up reads the instructions and marks the test out of 20.','Check hearing bl, cl and fl.',
   SC(20,10,16),
   CP('1. Look at the picture. Circle the blend. (6 marks)',[['blue-circle','blue',0],['alarm-clock','clock',1],['fly','fly',2],['blossom','blossom',0],['clapping-hands','clap',1],['flamingo','flamingo',2]],BCF),
   FP('2. Write bl, cl or fl. (4 marks)',[['triangular-flag','{{fl}}ag'],['cloud','{{cl}}oud'],['black-circle','{{bl}}ack'],['clown-face','{{cl}}own']],2)),
  pg('Topic Test: Blends (2)','Add up your marks from both pages.','Check reading and building blend words.',
   F('3. Build the word. (4 marks)',['bl + ock = {{block}}','cl + ap = {{clap}}','fl + at = {{flat}}','cl + ip = {{clip}}'],2),
   CH('4. Circle the word that fits. (4 marks)',[['The sky is ___.',['blue','clue'],0],['A bird can ___.',['fly','fry'],0],['The ___ says nine.',['clock','block'],0],['Our ___ is green and white.',['flag','flat'],0]]),
   CH('5. Does it start with a blend? Circle yes or no. (2 marks)',[['clap',0],['cat',1]],YN),
   DR('Draw a clown with a flag.',100),
   HOW),
  pg('Word Mat: Blends bl, cl, fl','Keep this mat on the table. Say each blend and read the words.','Know words that start with bl, cl and fl.',
   CN(['blue-circle','black-circle','blossom'],'blue · black · block · blink · blow · blanket · blossom','bl'),
   CN(['alarm-clock','cloud','clapping-hands'],'clock · clap · cloud · clown · clip · class · climb','cl'),
   CN(['triangular-flag','fly','flamingo'],'flag · fly · flat · flip · flower · floor · flamingo','fl'),
   NO('<b>Say it right</b>: we hear both sounds in a blend. Do not drop the l: <b>cl</b>ap, not cap. <b>fl</b>at, not fat.'),
   BK(['blue','black','clock','clap','flag','fly']),
   DR('Draw one bl, one cl and one fl thing.',90))]);
});

/* D28: KG English topics 13 to 15 (Sentences with I can; Opposites; Reading short stories).
   Same method as D25 to D27. The drawing boxes on p60, p70 and p80 are made shorter so the new work fits.
   Also tops up the D27 word mats (p145, p150, p160). */
DEPTH.push(({addPages})=>{const S='kg-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const dh=(n,i,h)=>{const b=PAGES[S][n-1].blocks[i];if(b&&b.t==='draw')b.boxes[0][1]=h;else console.warn('depth: draw mismatch',S,n,i)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const CC=['can','cannot'],ICC=['I can','I cannot'],FNL=['first','next','last'];

 /* ---- Topic 13: Sentences with I can ---- */
 mo(51,'I Can!',
  FP('B. More actions. Look at the picture. Write the doing word.',[['person-walking','I can {{walk}}.'],['open-book','I can {{read}}.'],['writing-hand','I can {{write}}.'],['soccer-ball','I can {{kick}}.']],2),
  CH('C. Is it a sentence? Circle yes or no.',[['I can run.',0],['can run',1],['I can hop.',0],['run hop',1]],YN));
 mo(52,'What Can I Do?',
  CH('B. Circle the word that fits.',[['I can ___ a song.',['sing','sit'],0],['I can ___ my milk.',['drink','dog'],0],['I can ___ in the pool.',['swim','sun'],0],['I can ___ my teeth.',['brush','bus'],0]]),
  WR('C. Copy the sentence.',['I can paint a picture. ______________________________']));
 mo(53,'Capital I',
  NO('Remember: the word I is always a capital letter. A sentence ends with a full stop.'),
  F('B. Write the sentence again the right way.',['i can run. → {{I can run.}}','I can sit → {{I can sit.}}','i can clap → {{I can clap.}}'],1),
  CH('C. Spot the mistake. Is it written right? Circle yes or no.',[['I can read.',0],['i can skip.',1],['I can draw',1],['I can eat.',0],['I can Swim.',1]],YN),
  TR('D. Trace.',['I can'],2));
 mo(54,'Right Order',
  F('B. Put the words in order. Write the sentence.',['run. / I / can → {{I can run.}}','can / I / hop. → {{I can hop.}}','I / sing. / can → {{I can sing.}}','a / I / can / ball. / kick → {{I can kick a ball.}}'],1),
  CH('C. Which word comes first in the sentence? Circle it.',[['can · I · jump.',['I','can'],0],['read. · I · can',['read.','I'],1],['hop. · can · I',['hop.','I'],1]]),
  WR('D. Copy the sentence.',['I can ride a bike. ______________________________']),
  NO('Tip: a sentence about you starts with I. The doing word comes after can.'));
 mo(55,'Can or Cannot?',
  CH('B. True or false? Circle.',[['A duck can swim.',0],['A dog can fly.',1],['A horse can run.',0],['A fish can climb a tree.',1]],TF),
  F('C. Write can or cannot.',['A bird {{can}} fly.','A cat {{cannot}} talk.','A rabbit {{can}} hop.'],1));
 mo(56,'Read About Zain',
  F('B. Fill in from the story.',['Zain can run {{fast}}.','Zain can kick a {{ball}}.','He reads a book with {{Ammi}}.','His {{kite}} can fly.'],2),
  CH('C. Circle the answer.',[['Who is the story about?',['Zain','Ali'],0],['What can Zain not do?',['fly like a bird','run fast'],0],['Who reads with Zain?',['Ammi','Abbu'],0]]),
  DR('D. Draw Zain and his kite.',70));
 mo(57,'Me or Not Me?',
  CP('B. Look at the picture. Can you do it? Circle I can or I cannot.',[['person-walking','walk to the door',0],['bird','fly in the sky',1],['clapping-hands','clap my hands',0],['fish','breathe under water',1],['toothbrush','brush my teeth',0],['elephant','lift an elephant',1]],ICC),
  WR('C. Write one thing you can do and one thing you cannot do.',['I can ________________________.','I cannot ______________________.']));
 mo(58,'Finish the Sentence',
  BK(['song','cake','kite','bike','book']),
  F('B. Finish the sentence with a word from the box.',['I can sing a {{song}}.','I can eat a {{cake}}.','I can fly a {{kite}}.','I can ride a {{bike}}.','I can read a {{book}}.'],1),
  CH('C. Circle the best ending.',[['I can drink',['my milk.','my shoe.'],0],['I can wear',['my cap.','my apple.'],0],['I can brush',['my hair.','my bus.'],0]]));
 mo(59,'Count the Words',
  NO('Clap once for each word. <b>I can hop.</b> has 3 words: I · can · hop.'),
  WP('B. More sentences. Count the words.',['I can run fast. Words: {{4}}','I can eat. Words: {{3}}','I can ride my bike. Words: {{5}}','I can fly a red kite. Words: {{6}}']),
  CH('C. Which sentence is longer? Circle it.',[['',['I can sit.','I can sit on a chair.'],1],['',['I can draw a big cat.','I can draw.'],0]]));
 dh(60,1,180);
 mo(60,'My I Can Sentences',
  BK(['run','jump','read','swim','sing','draw']),
  WR('More sentences. Use a word from the box.',['I can ________________________.','I can ________________________.']),
  NO('<b>Check your sentences</b>: ☐ a capital I at the start &nbsp; ☐ a doing word &nbsp; ☐ a full stop at the end'),
  CH('Circle the sentence written the right way.',[['',['i can run','I can run.'],1],['',['I can sing.','I Can sing'],0]]));
 addPages(S,'Sentences with I can',[
  pg('I Can Warm-up ★','Start here if sentences are new. Act out each action, then say the sentence with a grown-up.','Say and write I can sentences.',
   CN(['person-running','clapping-hands'],'I can run. I can clap. A sentence starts with a capital letter and ends with a full stop.','I can'),
   TR('A. Trace the sentences.',['I can run.','I can clap.'],2),
   CP('B. Look at the picture. Circle the doing word.',[['person-running','I can ___.',0],['clapping-hands','I can ___.',1],['person-walking','I can ___.',2]],['run','clap','walk']),
   FP('C. Write the doing word.',[['open-book','I can {{read}}.'],['soccer-ball','I can {{kick}}.']],2),
   DR('D. Draw yourself. Say: I can ...',70)),
  pg('I Can Challenge ★★★','Try each one on your own first. A grown-up can help.','Write, order and check I can sentences.',
   CH('A. Spot the mistake. Is it written right? Circle yes or no.',[['I can jump.',0],['i can run.',1],['I can sing',1],['I can draw a cat.',0]],YN),
   F('B. Put the words in order.',['ball. / I / kick / can / a → {{I can kick a ball.}}','my / can / I / name. / write → {{I can write my name.}}'],1),
   CH('C. Circle can or cannot.',[['A snail ___ run fast.',CC,1],['A frog ___ jump.',CC,0],['A cow ___ fly.',CC,1],['A fish ___ swim.',CC,0]]),
   WP('D. Count the words.',['I can swim in the sea. Words: {{6}}','I cannot fly. Words: {{3}}']),
   WR('E. Write a sentence with cannot.',['I cannot ________________________.'])),
  pg('Topic Test: I Can (1)','A grown-up reads the instructions and marks the test out of 20.','Check writing I can sentences.',
   SC(20,10,16),
   FP('1. Look at the picture. Write the doing word. (4 marks)',[['person-running','I can {{run}}.'],['clapping-hands','I can {{clap}}.'],['open-book','I can {{read}}.'],['kite','I can {{fly}} a kite.']],2),
   CH('2. Circle the sentence written the right way. (3 marks)',[['',['i can hop.','I can hop.'],1],['',['I can sing.','I can sing'],0],['',['I can swim.','i can swim'],0]]),
   CH('3. Circle can or cannot. (3 marks)',[['A fish ___ swim.',CC,0],['A cow ___ fly.',CC,1],['A bird ___ fly.',CC,0]])),
  pg('Topic Test: I Can (2)','Add up your marks from both pages.','Check word order and counting words.',
   F('4. Put the words in order. (2 marks)',['run. / I / can → {{I can run.}}','I / a / can / book. / read → {{I can read a book.}}'],1),
   MA('5. Match the start to the end. (3 marks)',['I can kick','I can drink','I can brush'],['a ball.','my milk.','my teeth.']),
   WP('6. Count the words. (2 marks)',['I can jump. Words: {{3}}','I can ride a bike. Words: {{5}}']),
   WR('7. Write your own I can sentence. One mark each for a capital I, a doing word and a full stop. (3 marks)',['____________________________________']),
   DR('Draw your sentence.',90),
   HOW),
  pg('Word Mat: Sentences with I Can','Keep this mat on the table. Read the sentences and act them out.','Know how to write an I can sentence.',
   CN(['person-running','writing-hand'],'A sentence tells a whole idea. It starts with a capital letter and ends with a full stop. The word I is always a capital letter.','A sentence'),
   NO('<b>I can</b> + a doing word + a full stop.<br>I can <b>run</b>. &nbsp; I can <b>read</b> a book. &nbsp; I can <b>kick</b> a ball. &nbsp; I can <b>fly</b> a kite.'),
   CN(['fish','bird','cow'],'A fish can swim. A bird can fly. A cow cannot fly. We say can when something is possible and cannot when it is not.','can and cannot'),
   BK(['run','jump','hop','clap','read','write','sing','swim','kick','fly']),
   NO('<b>Check</b>: ☐ capital I &nbsp; ☐ a doing word &nbsp; ☐ a full stop .'),
   DR('Draw something you can do. Write: I can ...',130))]);

 /* ---- Topic 14: Opposites ---- */
 mo(61,'What Is an Opposite?',
  CH('B. Circle the opposite.',[['big',['small','tall'],0],['hot',['warm','cold'],1],['up',['down','top'],0],['happy',['glad','sad'],1],['fast',['slow','quick'],0]]),
  F('C. Write the opposite.',['big → {{small}}','hot → {{cold}}','up → {{down}}'],3));
 mo(62,'Picture Opposites',
  BK(['big','small','tall','happy','sad']),
  FP('B. Look at the picture. Write the word from the box.',[['elephant','An elephant is {{big}}.'],['mouse','A mouse is {{small}}.'],['giraffe','A giraffe is {{tall}}.'],['smiling-face','This face is {{happy}}.'],['crying-face','This face is {{sad}}.']],3),
  CH('C. True or false? Circle.',[['Ice is hot.',1],['A rabbit is fast.',0],['A snail is fast.',1],['Fire is hot.',0]],TF));
 mo(63,'Day and Night',
  CP('B. Look at the picture. Day or night? Circle.',[['sun','The sun shines.',0],['crescent-moon','The moon is out.',1],['sleeping-face','We sleep.',1],['school','We go to school.',0]],['day','night']),
  F('C. Write the opposite.',['open → {{shut}}','full → {{empty}}','wet → {{dry}}','in → {{out}}'],2));
 mo(64,'Trace the Pairs',
  TR('More pairs to trace.',['day night','fast slow'],4),
  MA('B. Match the opposites.',['day','fast','open','full'],['night','slow','shut','empty']));
 mo(65,'Which Is It?',
  PC('B. Look at the picture. Circle the right word.',['turtle','rabbit','ice','fire'],[['A turtle is ...',['fast','slow'],1],['A rabbit is ...',['fast','slow'],0],['Ice is ...',['hot','cold'],1],['Fire is ...',['hot','cold'],0]]),
  CH('C. Circle the word that fits.',[['An elephant is ___ and a mouse is small.',['big','tall'],0],['The sun is out in the ___.',['night','day'],1],['My glass is empty. Please make it ___.',['full','dry'],0],['I go up the stairs and then ___.',['down','in'],0]]));
 mo(66,'Finish the Sentence',
  BK(['cold','slow','down','small','shut']),
  F('B. Write the opposite of the word in bold.',['Tea is <b>hot</b>. Ice cream is {{cold}}.','A rabbit is <b>fast</b>. A snail is {{slow}}.','The kite goes <b>up</b>. The rain comes {{down}}.','A cow is <b>big</b>. A kitten is {{small}}.','The door is <b>open</b>. Now it is {{shut}}.'],1),
  WR('C. Copy the sentence.',['A big dog and a small cat. ______________________________']),
  CH('D. Circle the opposite.',[['wet',['dry','cold'],0],['full',['empty','big'],0]]));
 mo(67,'Sort the Words',
  SO('B. Sort more words.',['hot things','cold things'],['fire','ice','sun','snowman','tea','ice cream'],[0,1,0,1,0,1]),
  CH('C. Are they opposites? Circle yes or no.',[['big and small',0],['hot and cold',0],['up and fast',1],['day and night',0],['wet and happy',1],['open and shut',0]],YN));
 mo(68,'Read and Answer',
  F('B. Find the opposite in the story.',['big and {{small}}','fast and {{slow}}','day and {{night}}'],3),
  CH('C. Circle the answer.',[['Who has a big dog?',['Sam','Zoya'],0],['Which pet is slow?',['the cat','the dog'],0],['When do they play?',['in the day','at night'],0]]),
  DR('D. Draw the big dog and the small cat.',90));
 mo(69,'Opposite Sums',
  WP('More. Read and solve.',['There are 6 hot cups and 3 cold cups. That is {{9}} cups.','7 lights are on. 2 go off. {{5}} lights are still on.','A box has 4 big buttons and 4 small buttons. That is {{8}} buttons.']),
  CH('B. Circle the answer.',[['5 cups are full and 5 are empty. How many cups?',['10','5'],0],['3 doors are open. 1 shuts. How many are open now?',['2','4'],0]]));
 dh(70,0,140);dh(70,1,140);
 mo(70,'Draw Opposites',
  F('A. Write the opposite.',['tall → {{short}}','fast → {{slow}}','day → {{night}}','happy → {{sad}}'],2),
  WR('B. Write a sentence with a pair of opposites.',['____________________________________']),
  CH('C. Circle the opposite.',[['tall',['short','big'],0],['in',['out','on'],0],['old',['new','big'],0]]));
 addPages(S,'Opposites',[
  pg('Opposites Warm-up ★','Start here if opposites are new. Show big and small with your arms.','Know big and small, hot and cold.',
   CN(['elephant','mouse'],'An elephant is big. A mouse is small. Big and small are opposites.','Opposites'),
   TR('A. Trace and say.',['big small'],2),
   CP('B. Big or small? Circle.',[['elephant','elephant',0],['mouse','mouse',1],['ant','ant',1],['spouting-whale','whale',0]],['big','small']),
   CP('C. Hot or cold? Circle.',[['fire','fire',0],['ice','ice',1],['sun','sun',0],['snowman','snowman',1]],['hot','cold']),
   DR('D. Draw a big ball and a small ball.',45)),
  pg('Opposites Challenge ★★★','Try each one on your own first. A grown-up can help.','Find, check and write opposites.',
   CH('A. Which is not an opposite pair? Circle it.',[['',['big, small','hot, cold','up, sun'],2],['',['day, night','fast, tall','open, shut'],1],['',['wet, dry','full, empty','happy, run'],2]]),
   CH('B. Spot the mistake. True or false? Circle.',[['The opposite of hot is cold.',0],['The opposite of up is top.',1],['The opposite of fast is slow.',0],['The opposite of full is big.',1]],TF),
   F('C. Write the opposite.',['tall → {{short}}','day → {{night}}','wet → {{dry}}','in → {{out}}','open → {{shut}}','old → {{new}}'],3),
   F('D. Finish with an opposite.',['A lion is big but an ant is {{small}}.','Summer is hot but winter is {{cold}}.'],1),
   WR('E. Write two opposite words of your own.',['____________ and ____________'])),
  pg('Topic Test: Opposites (1)','A grown-up reads the instructions and marks the test out of 20.','Check matching and finding opposites.',
   SC(20,10,16),
   MA('1. Match the opposites. (5 marks)',['big','hot','up','day','fast'],['small','cold','down','night','slow']),
   PC('2. Look at the picture. Circle the word. (5 marks)',['giraffe','mouse','fire','ice','turtle'],[['A giraffe is ...',['tall','short'],0],['A mouse is ...',['big','small'],1],['Fire is ...',['hot','cold'],0],['Ice is ...',['hot','cold'],1],['A turtle is ...',['fast','slow'],1]])),
  pg('Topic Test: Opposites (2)','Add up your marks from both pages.','Check writing and using opposites.',
   F('3. Write the opposite. (4 marks)',['open → {{shut}}','full → {{empty}}','wet → {{dry}}','happy → {{sad}}'],2),
   CH('4. Are they opposites? Circle yes or no. (4 marks)',[['in and out',0],['big and tall',1],['day and night',0],['hot and fun',1]],YN),
   F('5. Finish the sentence. (2 marks)',['The sun is out in the day. The moon is out at {{night}}.','A rabbit is fast. A snail is {{slow}}.'],1),
   DR('Draw something hot and something cold.',120),
   HOW),
  pg('Word Mat: Opposites','Keep this mat on the table. Say a word, then say its opposite.','Know pairs of opposite words.',
   CN(['elephant','mouse'],'Opposites are words that mean very different things. An elephant is big. A mouse is small.','Opposites'),
   NO('<b>big</b> · small &nbsp; <b>hot</b> · cold &nbsp; <b>up</b> · down &nbsp; <b>fast</b> · slow<br><b>day</b> · night &nbsp; <b>open</b> · shut &nbsp; <b>full</b> · empty &nbsp; <b>wet</b> · dry<br><b>happy</b> · sad &nbsp; <b>tall</b> · short &nbsp; <b>in</b> · out &nbsp; <b>old</b> · new'),
   CN(['fire','ice'],'Fire is hot. Ice is cold.','hot and cold'),
   CN(['rabbit','snail'],'A rabbit is fast. A snail is slow.','fast and slow'),
   NO('<b>Take care</b>: short can be the opposite of tall (a short tree) or of long (a short rope).'),
   DR('Draw a pair of opposites.',120))]);

 /* ---- Topic 15: Reading short stories ---- */
 mo(71,'What Is a Story?',
  MA('B. Match the word to what it means.',['characters','beginning','end'],['the people or animals in a story','how a story starts','how a story finishes']),
  CH('C. Circle the answer.',[['A story is about a cat and a dog. Who are the characters?',['the cat and the dog','the house'],0],['Which part comes first in a story?',['the beginning','the end'],0],['Which part comes last in a story?',['the middle','the end'],1]]));
 mo(72,'The Red Kite',
  F('B. Fill in from the story.',['Ali had a {{red}} kite.','He ran up the {{hill}}.','The {{wind}} was strong.','The kite got stuck in a {{tree}}.'],2),
  CH('C. Circle the answer.',[['How did Ali feel at the end?',['happy','sad'],0],['Who helped Ali?',['Abbu','Sara'],0]]),
  DR('D. Draw the red kite stuck in the tree.',80));
 mo(73,'Who, Where, What?',
  NO('<b>Who</b> is in the story? <b>Where</b> does it happen? <b>What</b> goes wrong?'),
  MA('B. Match the question to the answer from The Red Kite.',['Who is the story about?','Where did he fly the kite?','What went wrong?','Who helped?'],['Ali','on a hill','the kite got stuck','Abbu']),
  CH('C. Does it tell us who or where? Circle.',[['Ali',['who','where'],0],['on a hill',['who','where'],1],['in a tree',['who','where'],1],['Abbu',['who','where'],0]]),
  DR('D. Draw the hill and the tree from the story.',60));
 mo(74,'The Lost Shoe',
  F('B. Fill in from the story.',['Sara could not find her {{shoe}}.','She looked under the {{bed}}.','She looked in the {{box}}.','The {{puppy}} had the shoe.'],2),
  CH('C. True or false? Circle.',[['The shoe was under the bed.',1],['The puppy had the shoe in his mouth.',0],['Sara was angry at the end.',1]],TF),
  DR('D. Draw the puppy with the shoe.',70));
 mo(75,'Story in Order',
  F('B. The Lost Shoe. Write first, next or last.',['Sara sees the puppy with her shoe. → {{last}}','Sara cannot find her shoe. → {{first}}','She looks under the bed and in the box. → {{next}}'],1));
 mo(76,'Story Words',
  BK(['hen','egg','chick','hill','wind']),
  FP('B. More story words. Look at the picture. Write the word.',[['chicken','a little {{hen}}'],['egg','an {{egg}}'],['hatching-chick','a yellow {{chick}}'],['mountain','up the {{hill}}'],['wind-face','a strong {{wind}}']],3),
  CH('C. Which story is it from? Circle.',[['a kite',['The Red Kite','The Lost Shoe'],0],['a puppy',['The Red Kite','The Lost Shoe'],1],['a chick',['The Hen and the Egg','The Red Kite'],0],['a shoe',['The Lost Shoe','The Hen and the Egg'],0]]));
 mo(77,'The Hen and the Egg',
  BK(['egg','days','cracks','chick']),
  CY('B. Put the story in order. Fill in the words.',[['chicken','The hen sits on her {{egg}}'],['hourglass-done','She sits for many {{days}}'],['egg','Tap, tap! The egg {{cracks}}'],['hatching-chick','Out comes a {{chick}}']]));
 mo(78,'How Do They Feel?',
  CN(['smiling-face','crying-face','thinking-face'],'Characters have feelings. They can feel happy, sad, worried or surprised. Look for clues in the story.','Feelings'),
  CP('B. Look at the face. How does it feel? Circle.',[['smiling-face','This face is ...',0],['crying-face','This face is ...',1],['sleeping-face','This face is ...',2],['hugging-face','This face is ...',0]],['happy','sad','sleepy']),
  CH('C. How would you feel? Circle.',[['You lose your favourite toy.',['happy','sad'],1],['You get a new kite.',['happy','sad'],0],['Your friend helps you.',['happy','sad'],0]]));
 mo(79,'Story Sums',
  WP('More. Read and solve.',['Ali flies 1 kite. Hamza flies 2 kites. {{3}} kites fly in the sky.','The puppy has 4 shoes. Sara takes 2 back. The puppy has {{2}} shoes left.']),
  CH('B. Circle the answer.',[['1 hen and 4 chicks. How many birds?',['5','4'],0],['5 kites. 2 get stuck in a tree. How many still fly?',['3','7'],0],['The hen has 2 eggs. She lays 1 more. How many eggs?',['3','1'],0]]));
 dh(80,0,190);
 mo(80,'My Favourite Story',
  MA('A. Match the story to its character.',['The Red Kite','The Lost Shoe','The Hen and the Egg'],['Ali','Sara','the hen']),
  WR('B. Tell one story in three sentences.',['First ________________________________.','Next ________________________________.','Last ________________________________.']));
 addPages(S,'Reading short stories',[
  pg('Stories Warm-up ★','Start here if reading stories is new. A grown-up reads the story first, then you read it.','Read a very short story and answer questions.',
   CN(['open-book','child'],'A story has a beginning, a middle and an end: first, next, last.','Stories'),
   PA('Tom has a ball. The ball rolls away. Tom looks and looks. He finds it under a chair. Tom is happy.'),
   CH('A. Circle the answer.',[['Who has a ball?',['Tom','Sara'],0],['What goes wrong?',['the ball rolls away','the ball pops'],0],['How does Tom feel at the end?',['happy','sad'],0]]),
   BK(['ball','chair','happy']),
   CY('B. Put the story in order. Fill in the words.',[['soccer-ball','Tom has a {{ball}}'],['chair','He finds it under a {{chair}}'],['smiling-face','Tom is {{happy}}']]),
   DR('C. Draw Tom and his ball.',60)),
  pg('Stories Challenge ★★★','Read the story on your own first. A grown-up can help.','Find the character, the order and the feelings in a story.',
   PA('Hina planted a seed in a pot. Every day she gave it water. One day she saw a small green shoot. Then the plant grew a yellow flower. Hina gave the flower to her Nani. Nani gave Hina a big smile.'),
   CH('A. Circle the answer.',[['Who planted the seed?',['Hina','Nani'],0],['What did Hina give the seed every day?',['water','milk'],0],['What colour was the flower?',['yellow','red'],0]]),
   F('B. Write first, next or last.',['Hina gave the flower to Nani. → {{last}}','Hina planted a seed. → {{first}}','A green shoot came up. → {{next}}'],1),
   CH('C. Spot the mistake. True or false? Circle.',[['Hina gave the seed water every day.',0],['The flower was blue.',1],['Hina kept the flower.',1]],TF),
   WR('D. How do you think Nani felt? Why?',['Nani felt ________ because ____________________.'])),
  pg('Topic Test: Stories (1)','A grown-up reads the instructions and marks the test out of 20. The child reads the story.','Check reading a story and finding facts.',
   SC(20,10,16),
   PA('Bilal has a little cat called Pip. One day Pip climbed up a tall tree. Pip could not get down. Bilal was worried. Dada got a ladder and helped Pip down. Bilal gave Pip a big hug.'),
   CH('1. Circle yes or no. (4 marks)',[['Pip is a dog.',1],['Pip climbed a tree.',0],['Bilal was worried.',0],['Ammi helped Pip down.',1]],YN),
   F('2. Fill in from the story. (4 marks)',['The cat is called {{Pip}}.','Pip climbed a tall {{tree}}.','{{Dada}} got a ladder.','Bilal gave Pip a big {{hug}}.'],2),
   CH('3. Circle the answer. (2 marks)',[['Who is the story about?',['Bilal and Pip','Sara and her puppy'],0],['Where did Pip go?',['up a tree','under the bed'],0]])),
  pg('Topic Test: Stories (2)','Add up your marks from both pages. Read the story about Pip again.','Check story order, feelings and story words.',
   F('4. Write first, next or last. (3 marks)',['Bilal gave Pip a big hug. → {{last}}','Pip climbed up a tall tree. → {{first}}','Dada got a ladder. → {{next}}'],1),
   CH('5. How did they feel? Circle. (3 marks)',[['Bilal, when Pip was stuck',['worried','happy'],0],['Bilal, at the end',['sad','happy'],1],['Pip, up the tall tree',['scared','happy'],0]]),
   MA('6. Match the story word to what it means. (2 marks)',['characters','end'],['the people or animals in a story','how a story finishes']),
   WR('7. Write one sentence about what Pip did. (2 marks)',['____________________________________']),
   DR('Draw Pip in the tree.',90),
   HOW),
  pg('Word Mat: Reading Stories','Keep this mat on the table. Use it when you read a story.','Know story words and the questions to ask.',
   CN(['open-book','child'],'A story has characters, a place, a problem and an end. It goes in order: beginning, middle, end.','A story'),
   NO('<b>Story words</b>: character · beginning · middle · end · first · next · last · problem'),
   NO('<b>Ask</b>: <b>Who</b> is in the story? <b>Where</b> is it? <b>What</b> goes wrong? <b>How</b> is it fixed? <b>How</b> do they feel?'),
   CN(['smiling-face','crying-face','thinking-face'],'happy · sad · worried · surprised · scared','Feelings words'),
   CN(['kite','running-shoe','hatching-chick'],'The Red Kite · The Lost Shoe · The Hen and the Egg','Our stories'),
   DR('Draw your favourite character.',130))]);

 /* ---- D27 word mats: small top-ups ---- */
 mo(145,'Word Mat: Capital and Small Letters',
  NO('<b>Sentences with capital letters</b>: My name is Sara. I live in Pakistan. Today is Monday.'),
  TR('Trace the pairs.',['Aa Bb Dd Ee Gg'],2));
 mo(150,'Word Mat: Naming and Doing Words',
  CN(['school','house'],'Places are naming words too: school · house · park · shop · zoo','Places'));
 mo(160,'Word Mat: Blends bl, cl, fl',
  NO('<b>Blend sentences</b>: The clown can clap. A fly sat on the blue flag. The black clock is on the wall.'));
});

/* D45: KG Urdu topics 1 to 4 (حروفِ تہجی، دو حرفی الفاظ، تین حرفی الفاظ، زبر، زیر، پیش).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='kg-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],ZZP=['زبر','زیر','پیش'],DT=['دو','تین'];
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});

 /* ---- Topic 1: حروفِ تہجی ---- */
 mo(1,'حروف ترتیب سے لکھیں',
  BX('پہلے اور بعد والا حرف لکھیں۔',['{{ا}}|ب|{{پ}}','{{ج}}|چ|{{ح}}','{{ر}}|ڑ|{{ز}}','{{س}}|ش|{{ص}}']),
  CH('کون سا حرف پہلے آتا ہے؟ دائرہ لگائیں۔',[['',['ب','ت'],0],['',['خ','ح'],1],['',['ذ','د'],1],['',['ش','ص'],0]]));
 mo(2,'مزید حروف',
  BX('پہلے اور بعد والا حرف لکھیں۔',['{{ط}}|ظ|{{ع}}','{{غ}}|ف|{{ق}}','{{ک}}|گ|{{ل}}','{{ل}}|م|{{ن}}']),
  CH('کون سا حرف پہلے آتا ہے؟ دائرہ لگائیں۔',[['',['ف','ع'],1],['',['گ','ک'],1],['',['م','ن'],0],['',['ی','و'],1]]));
 mo(3,'پہلا حرف',
  CP('تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔',[['duck','بطخ',0],['lion','شیر',1],['dog','کتا',2],['fish','مچھلی',3]],['ب','ش','ک','م']),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['carrot','{{گ}}اجر'],['tomato','{{ٹ}}ماٹر'],['rabbit','{{خ}}رگوش'],['elephant','{{ہ}}اتھی'],['sun','{{س}}ورج'],['door','{{د}}روازہ']],3));
 addPages(S,'حروفِ تہجی',[
  pg('آسان مشق ★: حروفِ تہجی|Urdu Alphabet Warm-up ★','بڑے کے ساتھ حروف ترتیب سے بولیں۔ پھر لکھیں۔','Say and write the first Urdu letters in order, with help.',
   CN(['mango','duck','kite'],'اردو دائیں سے بائیں لکھی جاتی ہے۔ ا سے آم، ب سے بطخ، پ سے پتنگ۔','حروف کی قطار'),
   BX('الف۔ خالی خانوں میں حروف لکھیں۔',['ا|ب|{{پ}}|ت|{{ٹ}}','ج|{{چ}}|ح|{{خ}}|د']),
   TR('ب۔ حروف پر لکھیں اور نام بولیں۔',['ب','پ'],5),
   MA('ج۔ حرف کو لفظ سے ملائیں۔',['ا','ب','پ'],['آم','بطخ','پتنگ'])),
  pg('مشکل مشق ★★★: حروفِ تہجی|Urdu Alphabet Challenge ★★★','غور سے سوچیں۔ حروف کی ترتیب یاد کریں۔','Find missing letters, check facts about letter order and think of words.',
   CH('الف۔ درمیان میں کون سا حرف آئے گا؟',[['ر ___ ز',['ڑ','ذ'],0],['س ___ ص',['ض','ش'],1],['ک ___ ل',['گ','م'],0],['ع ___ ف',['ق','غ'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['ب کے بعد پ آتا ہے۔',0],['م کے بعد ل آتا ہے۔',1],['س کے بعد ش آتا ہے۔',0],['ک سے پہلے گ آتا ہے۔',1]],SG),
   F('ج۔ ہر حرف سے ایک لفظ لکھیں۔',['ج: {{جہاز}}','ش: {{شیر}}','ک: {{کتاب}}','م: {{مچھلی}}'],2,1)),
  pg('جانچ: حروفِ تہجی (۱)|Topic Test: Urdu Alphabet (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check writing the Urdu letters in order.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   BX('۱۔ خالی خانوں میں حروف لکھیں۔ (۶ نمبر)',['ا|{{ب}}|پ|{{ت}}|ٹ|ث','ر|{{ڑ}}|ز|ژ|{{س}}|ش','ف|ق|{{ک}}|گ|{{ل}}|م']),
   CH('۲۔ کون سا حرف پہلے آتا ہے؟ (۴ نمبر)',[['',['ت','ب'],1],['',['خ','ح'],1],['',['ن','م'],1],['',['ص','ض'],0]]),
   NO('یاد رکھیں: اردو دائیں سے بائیں پڑھی اور لکھی جاتی ہے۔')),
  pg('جانچ: حروفِ تہجی (۲)|Topic Test: Urdu Alphabet (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check first letters of picture words and letters before and after.',
   {t:'choice',h:'۳۔ تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔ (۴ نمبر)',img:['carrot','sun','elephant','books'],items:[['گاجر',['گ','ک'],0],['سورج',['ش','س'],1],['ہاتھی',['ہ','ح'],0],['کتاب',['گ','ک'],1]]},
   MA('۴۔ حرف کو لفظ سے ملائیں۔ (۴ نمبر)',['ج','ق','ٹ','ر'],['جہاز','قلم','ٹماٹر','روٹی']),
   BX('۵۔ پہلے اور بعد والا حرف لکھیں۔ (۲ نمبر)',['{{ج}}|چ|{{ح}}']),
   HOW),
  pg('الفاظ کی تختی: حروفِ تہجی|Word Mat: Urdu Alphabet','یہ تختی سامنے رکھیں۔ حروف ترتیب سے بولیں۔','Know the whole Urdu alphabet in order and a word for many letters.',
   NO('<span style="font-size:26px">ا ب پ ت ٹ ث ج چ ح خ<br>د ڈ ذ ر ڑ ز ژ س ش ص<br>ض ط ظ ع غ ف ق ک گ ل<br>م ن و ہ ھ ء ی ے</span>'),
   CN(['mango','duck','kite','butterfly'],'ا سے آم، ب سے بطخ، پ سے پتنگ، ت سے تتلی۔','حرف اور لفظ'),
   CN(['lion','books','fish','house'],'ش سے شیر، ک سے کتاب، م سے مچھلی، گ سے گھر۔','اور لفظ'),
   NO('<b>ترتیب کیسے یاد کریں؟</b><br>پانچ پانچ حروف کے گروہ بنا کر گائیں۔ ہر روز ایک گروہ زیادہ۔'),
   BK(['حروفِ تہجی','حرف','پہلے','بعد','درمیان','ترتیب']))]);

 /* ---- Topic 2: دو حرفی الفاظ ---- */
 mo(4,'حروف جوڑیں',
  FP('تصویر دیکھیں۔ حروف جوڑ کر لفظ لکھیں۔',[['mango','آ + م = {{آم}}'],['red-heart','د + ل = {{دل}}'],['bus','ب + س = {{بس}}'],['potable-water','ن + ل = {{نل}}'],['fire','آ + گ = {{آگ}}'],['rose','گ + ل = {{گل}}']],3),
  CH('کون سا جوڑ صحیح ہے؟',[['ہ + م',['ہم','مہ'],0],['ت + م',['مت','تم'],1],['ک + ب',['کب','بک'],0],['ج + ب',['بج','جب'],1]]));
 mo(5,'لفظ توڑیں',
  FP('تصویر دیکھیں۔ دونوں حروف لکھیں۔',[['feather','پر = {{پ}} + {{ر}}'],['bathtub','ٹب = {{ٹ}} + {{ب}}'],['cup-with-straw','کپ = {{ک}} + {{پ}}'],['bridge-at-night','پل = {{پ}} + {{ل}}']],2),
  F('اور توڑیں۔',['دو = {{د + و}}','جب = {{ج + ب}}','رس = {{ر + س}}'],3,1),
  CH('پہلا حرف کون سا ہے؟',[['نل',['ن','ل'],0],['گل',['ل','گ'],1],['تم',['ت','م'],0],['دل',['ل','د'],1]]));
 mo(6,'صحیح لفظ',
  NAMES('تصویر کا صحیح لفظ چنیں۔',['potable-water','rose','feather','bus'],[[['نل','دل'],0],[['پل','گل'],1],[['پر','بس'],0],[['سب','بس'],1]]),
  F('جملہ پورا کریں۔',['{{نل}} سے پانی آتا ہے۔','{{آم}} میٹھا ہے۔'],2,1));
 addPages(S,'دو حرفی الفاظ',[
  pg('آسان مشق ★: دو حرفی الفاظ|Two Letter Words Warm-up ★','بڑے کے ساتھ حروف بولیں، پھر ملا کر لفظ بولیں۔','Join two letters to read easy picture words, with help.',
   CN(['mango','fire'],'دو حروف جوڑیں تو لفظ بنتا ہے: آ + م = آم، آ + گ = آگ۔','دو حروف، ایک لفظ'),
   FP('الف۔ تصویر دیکھیں۔ حروف جوڑیں۔',[['mango','آ + م = {{آم}}'],['red-heart','د + ل = {{دل}}'],['bus','ب + س = {{بس}}']],3),
   TR('ب۔ لفظوں پر لکھیں۔',['آم','بس'],4),
   MA('ج۔ لفظ کو اس کے معنی سے ملائیں۔',['آم','نل','گل'],['ایک پھل','پانی آتا ہے','ایک پھول'])),
  pg('مشکل مشق ★★★: دو حرفی الفاظ|Two Letter Words Challenge ★★★','غور سے سوچیں۔ ایک حرف بدلیں تو لفظ بدل جاتا ہے۔','Change one letter to make a new word, spot longer words and use two letter words in sentences.',
   CH('الف۔ ایک حرف بدلیں۔ نیا لفظ کون سا بنا؟',[['دل کا د بدل کر ک',['کل','دک'],0],['بس کا ب بدل کر ر',['سر','رس'],1],['ہم کا ہ بدل کر ت',['تم','ہت'],0],['جب کا ج بدل کر ک',['جک','کب'],1]]),
   BK(['دو','پل','نل','آگ']),
   F('ب۔ ڈبے سے لفظ چن کر جملہ پورا کریں۔',['ایک اور ایک {{دو}} ہوتے ہیں۔','دریا پر {{پل}} ہے۔','{{نل}} سے پانی آتا ہے۔','{{آگ}} گرم ہوتی ہے۔'],1)),
  pg('جانچ: دو حرفی الفاظ (۱)|Topic Test: Two Letter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check joining and breaking two letter words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   FP('۱۔ تصویر دیکھیں۔ حروف جوڑ کر لکھیں۔ (۶ نمبر)',[['mango','آ + م = {{آم}}'],['fire','آ + گ = {{آگ}}'],['rose','گ + ل = {{گل}}'],['potable-water','ن + ل = {{نل}}'],['bus','ب + س = {{بس}}'],['bridge-at-night','پ + ل = {{پل}}']],3),
   F('۲۔ لفظ توڑیں۔ (۶ نمبر)',['دل = {{د + ل}}','تم = {{ت + م}}','کپ = {{ک + پ}}','سب = {{س + ب}}','جب = {{ج + ب}}','دو = {{د + و}}'],2,1),
   NO('<b>یاد رکھیں</b><br>پہلے ہر حرف کی آواز بولیں، پھر جلدی سے ملا کر پورا لفظ بولیں۔')),
  pg('جانچ: دو حرفی الفاظ (۲)|Topic Test: Two Letter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check reading two letter words with pictures and in sentences.',
   NAMES('۳۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['feather','red-heart','cup-with-straw','bathtub'],[[['پر','پل'],0],[['گل','دل'],1],[['کپ','کب'],0],[['تب','ٹب'],1]]),
   CH('۴۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['ایک اور ایک ___',['دو','دل'],0],['___ ایک میٹھا پھل ہے۔',['آگ','آم'],1],['ہم ___ میں سکول جاتے ہیں۔',['بس','سب'],0],['پھول کو ___ بھی کہتے ہیں۔',['پل','گل'],1]]),
   HOW),
  pg('الفاظ کی تختی: دو حرفی الفاظ|Word Mat: Two Letter Words','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور اس کے حروف بولیں۔','Know many two letter Urdu words and how to blend them.',
   CN(['mango','fire','red-heart','rose'],'آم، آگ، دل، گل۔','دو حرفی الفاظ'),
   CN(['bus','potable-water','bridge-at-night','feather'],'بس، نل، پل، پر۔','اور الفاظ'),
   NO('<span style="font-size:26px">دو · جو · ہم · تم · دل · بس · گل · پل · کل<br>آم · نل · سو · تو · اب · جب · سب · کب · کپ</span>'),
   NO('<b>کیسے جوڑیں؟</b><br>پہلا حرف بولیں، پھر دوسرا، پھر جلدی سے ملا کر: د ... ل ... دل!'),
   BK(['حرف','لفظ','جوڑیں','توڑیں','پہلا','آخری']))]);

 /* ---- Topic 3: تین حرفی الفاظ ---- */
 mo(7,'حروف جوڑیں',
  FP('تصویر دیکھیں۔ حروف جوڑ کر لفظ لکھیں۔',[['red-apple','س + ی + ب = {{سیب}}'],['ear','ک + ا + ن = {{کان}}'],['nose','ن + ا + ک = {{ناک}}'],['house','گ + ھ + ر = {{گھر}}'],['ice','ب + ر + ف = {{برف}}'],['ox','ب + ی + ل = {{بیل}}']],3),
  CH('کون سا جوڑ صحیح ہے؟',[['ق + ل + م',['قلم','قمل'],0],['ش + ہ + د',['شدہ','شہد'],1],['ج + ا + ل',['جال','لاج'],0],['ک + م + ر',['کرم','کمر'],1]]));
 mo(8,'لفظ توڑیں',
  FP('تصویر دیکھیں۔ لفظ توڑیں۔',[['lion','شیر = {{ش + ی + ر}}'],['crown','تاج = {{ت + ا + ج}}'],['ear','کان = {{ک + ا + ن}}'],['ice','برف = {{ب + ر + ف}}']],2),
  CH('پہلا حرف کون سا ہے؟',[['قلم',['ق','ک'],0],['سیب',['ش','س'],1],['نمک',['ن','م'],0],['جال',['چ','ج'],1]]));
 mo(9,'جملہ مکمل کریں',
  BK(['ناک','بیل','تاج','شیر']),
  FP('تصویر دیکھیں۔ جملہ مکمل کریں۔',[['nose','یہ {{ناک}} ہے۔'],['ox','یہ {{بیل}} ہے۔'],['crown','یہ {{تاج}} ہے۔'],['lion','یہ {{شیر}} ہے۔']],2));
 addPages(S,'تین حرفی الفاظ',[
  pg('آسان مشق ★: تین حرفی الفاظ|Three Letter Words Warm-up ★','بڑے کے ساتھ تینوں حروف بولیں، پھر ملا کر لفظ بولیں۔','Join three letters to read easy picture words, with help.',
   CN(['red-apple','ear'],'تین حروف جوڑیں: س + ی + ب = سیب، ک + ا + ن = کان۔','تین حروف، ایک لفظ'),
   FP('الف۔ تصویر دیکھیں۔ حروف جوڑیں۔',[['red-apple','س + ی + ب = {{سیب}}'],['ear','ک + ا + ن = {{کان}}'],['nose','ن + ا + ک = {{ناک}}']],3),
   TR('ب۔ لفظوں پر لکھیں۔',['سیب','کان'],3),
   MA('ج۔ ملائیں۔',['کان','ناک','سیب'],['سنتے ہیں','سونگھتے ہیں','کھاتے ہیں'])),
  pg('مشکل مشق ★★★: تین حرفی الفاظ|Three Letter Words Challenge ★★★','غور سے سوچیں۔ حرف بدلیں یا ترتیب ٹھیک کریں۔','Change one letter, unjumble letters and spot the odd word out.',
   CH('الف۔ ایک حرف بدلیں۔ نیا لفظ کون سا بنا؟',[['کان کا ک بدل کر ج',['جان','کاج'],0],['شیر کا ش بدل کر ب',['شیب','بیر'],1],['مور کا م بدل کر چ',['مچر','چور'],1],['جال کا ج بدل کر د',['دال','جاد'],0]]),
   CH('ب۔ کون سا لفظ باقی سے الگ ہے؟',[['',['سیب','کیلا','قلم'],2],['',['کان','ناک','تاج'],2],['',['شیر','بیل','دال'],2]]),
   F('ج۔ حروف کی ترتیب ٹھیک کر کے لفظ لکھیں۔',['م ل ق = {{قلم}}','ب ی س = {{سیب}}','ر و م = {{مور}}','ک م ن = {{نمک}}'],2,1)),
  pg('جانچ: تین حرفی الفاظ (۱)|Topic Test: Three Letter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check joining and breaking three letter words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   FP('۱۔ حروف جوڑ کر لکھیں۔ (۶ نمبر)',[['red-apple','س + ی + ب = {{سیب}}'],['lion','ش + ی + ر = {{شیر}}'],['crown','ت + ا + ج = {{تاج}}'],['ox','ب + ی + ل = {{بیل}}'],['nose','ن + ا + ک = {{ناک}}'],['house','گ + ھ + ر = {{گھر}}']],3),
   F('۲۔ لفظ توڑیں۔ (۶ نمبر)',['قلم = {{ق + ل + م}}','دال = {{د + ا + ل}}','کان = {{ک + ا + ن}}','مور = {{م + و + ر}}','نمک = {{ن + م + ک}}','جال = {{ج + ا + ل}}'],2,1),
   NO('<b>یاد رکھیں</b><br>ا د ڈ ذ ر ڑ ز ژ و آگے نہیں جڑتے۔ اس لیے کان اور دال ٹوٹے ہوئے لگتے ہیں۔')),
  pg('جانچ: تین حرفی الفاظ (۲)|Topic Test: Three Letter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check counting letters and using three letter words in sentences.',
   CH('۳۔ کتنے حروف ہیں؟ (۴ نمبر)',[['شیر',1],['دل',0],['جال',1],['ہم',0]],DT),
   BK(['قلم','شہد','ناک','شیر']),
   F('۴۔ جملہ مکمل کریں۔ (۴ نمبر)',['میں {{قلم}} سے لکھتا ہوں۔','{{شہد}} میٹھا ہوتا ہے۔','ہم {{ناک}} سے سونگھتے ہیں۔','{{شیر}} جنگل کا بادشاہ ہے۔'],1),
   HOW),
  pg('الفاظ کی تختی: تین حرفی الفاظ|Word Mat: Three Letter Words','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور اس کے حروف بولیں۔','Know many three letter Urdu words and letters that do not join forward.',
   CN(['red-apple','ear','nose','house'],'سیب، کان، ناک، گھر۔','تین حرفی الفاظ'),
   CN(['lion','ox','crown','ice'],'شیر، بیل، تاج، برف۔','اور الفاظ'),
   NO('<span style="font-size:26px">قلم · نمک · سیب · کان · ناک · شہد<br>کمر · سبق · بیر · ریل · دیا · جال<br>تاج · دال · مور · شیر · بیل · برف</span>'),
   NO('<b>یاد رکھیں</b><br>کچھ حروف آگے نہیں جڑتے: ا د ڈ ذ ر ڑ ز ژ و۔ اس لیے کان اور مور ٹوٹے ہوئے لگتے ہیں۔ یہ ٹھیک ہے۔'),
   BK(['تین','حروف','جوڑیں','توڑیں','جملہ']))]);

 /* ---- Topic 4: زبر، زیر، پیش ---- */
 mo(10,'آواز پہچانیں',
  CH('اور لفظ۔ اعراب پر دائرہ لگائیں۔',[['ہَم',0],['گِن',1],['دُم',2]],ZZP),
  {t:'circ',h:'زبر والے لفظوں پر دائرہ لگائیں۔',items:['بَس','دِل','نَل','گُل','ہَم','سُن','جَب','مِل'],correct:['بَس','نَل','ہَم','جَب']});
 mo(11,'پڑھیں',
  F('اعراب کے ساتھ جوڑیں اور پڑھیں۔',['جَ + ب = {{جَب}}','سُ + ن = {{سُن}}','مِ + ل = {{مِل}}','ہَ + م = {{ہَم}}','تُ + م = {{تُم}}','اِ + س = {{اِس}}'],3,1),
  FP('تصویر دیکھیں۔ لفظ اعراب کے ساتھ لکھیں۔',[['bus','{{بَس}}'],['red-heart','{{دِل}}'],['rose','{{گُل}}'],['potable-water','{{نَل}}'],['bridge-at-night','{{پُل}}'],['feather','{{پَر}}']],3),
  TR('اعراب کے ساتھ لکھیں اور آواز بولیں۔',['بَ','بُ'],5));
 mo(12,'صحیح لفظ',
  NAMES('تصویر کے لیے صحیح لفظ چنیں۔',['red-heart','bridge-at-night','feather','cup-with-straw'],[[['دَل','دِل'],1],[['پُل','پِل'],0],[['پَر','پُر'],0],[['کُپ','کَپ'],1]]),
  CH('جملے کے لیے صحیح لفظ چنیں۔',[['___ سکول جاتے ہیں۔',['ہَم','ہِم'],0],['بلی کی ___ لمبی ہے۔',['دَم','دُم'],1],['ہم ___ کر کھیلتے ہیں۔',['مِل','مُل'],0]]));
 addPages(S,'زبر، زیر، پیش',[
  pg('آسان مشق ★: زبر، زیر، پیش|Zabar, Zer, Pesh Warm-up ★','بڑے کے ساتھ آواز بولیں: بَ، بِ، بُ۔ پھر لکھیں۔','Hear and trace the three short vowel marks, with help.',
   NO('<span style="font-size:24px"><b>زبر</b> حرف کے اوپر: بَ &nbsp; <b>زیر</b> حرف کے نیچے: بِ &nbsp; <b>پیش</b> اوپر چھوٹی واؤ: بُ</span>'),
   TR('الف۔ حروف پر لکھیں اور آواز بولیں۔',['بَ','بِ'],5),
   CH('ب۔ کون سا اعراب ہے؟ دائرہ لگائیں۔',[['بَ',0],['بِ',1],['بُ',2]],ZZP),
   MA('ج۔ ملائیں۔',['زبر','زیر','پیش'],['اوپر چھوٹی لکیر','نیچے چھوٹی لکیر','اوپر چھوٹی واؤ'])),
  pg('مشکل مشق ★★★: زبر، زیر، پیش|Zabar, Zer, Pesh Challenge ★★★','غور سے پڑھیں۔ اعراب بدلیں تو آواز بدل جاتی ہے۔','Spot the different vowel mark, choose the right word and add vowel marks.',
   CH('الف۔ کس لفظ کا اعراب الگ ہے؟',[['',['بَس','نَل','دِل'],2],['',['گُل','تُم','ہَم'],2],['',['مِل','اِس','سُن'],2]]),
   CH('ب۔ صحیح لفظ چنیں۔',[['بلی کی ___',['دُم','دِم'],0],['کہانی ___ کر سوئیں۔',['سَن','سُن'],1],['ہم ___ کر کھیلیں۔',['مِل','مَل'],0],['دریا پر ___ ہے۔',['پَل','پُل'],1]]),
   F('ج۔ اعراب لگا کر لکھیں۔',['بس (زبر) = {{بَس}}','دل (زیر) = {{دِل}}','گل (پیش) = {{گُل}}','تم (پیش) = {{تُم}}'],2,1)),
  pg('جانچ: زبر، زیر، پیش (۱)|Topic Test: Zabar, Zer, Pesh (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check naming the vowel marks and reading words with them.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   CH('۱۔ اعراب پہچانیں۔ دائرہ لگائیں۔ (۶ نمبر)',[['نَل',0],['دِل',1],['گُل',2],['جَب',0],['سُن',2],['اِس',1]],ZZP),
   F('۲۔ جوڑیں اور پڑھیں۔ (۴ نمبر)',['بَ + س = {{بَس}}','دِ + ل = {{دِل}}','تُ + م = {{تُم}}','ہَ + م = {{ہَم}}'],2,1)),
  pg('جانچ: زبر، زیر، پیش (۲)|Topic Test: Zabar, Zer, Pesh (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check choosing words with the right vowel marks.',
   NAMES('۳۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['rose','bus','bridge-at-night','red-heart'],[[['گُل','گَل'],0],[['بُس','بَس'],1],[['پُل','پَل'],0],[['دُل','دِل'],1]]),
   CH('۴۔ صحیح یا غلط؟ (۴ نمبر)',[['بَس میں زبر ہے۔',0],['دِل میں پیش ہے۔',1],['سُن میں پیش ہے۔',0],['مِل میں زبر ہے۔',1]],SG),
   HOW),
  pg('الفاظ کی تختی: زبر، زیر، پیش|Word Mat: Zabar, Zer, Pesh','یہ تختی سامنے رکھیں۔ ہر لفظ اعراب کے ساتھ پڑھیں۔','Know the three short vowel marks and words that use them.',
   NO('<span style="font-size:26px"><b>زبر</b>: بَس · نَل · ہَم · جَب · سَب · اَب<br><b>زیر</b>: دِل · مِل · اِس · گِن · کِس<br><b>پیش</b>: گُل · تُم · دُم · سُن · پُل · چُپ</span>'),
   CN(['bus','red-heart','rose'],'بَس میں زبر، دِل میں زیر، گُل میں پیش۔','تین اعراب'),
   NO('<b>ہاتھ کا کھیل</b><br>زبر پر ہاتھ اوپر، زیر پر ہاتھ نیچے، پیش پر ہاتھ آگے۔'),
   TR('لکھیں اور آواز بولیں۔',['تَ','تُ'],5),
   BK(['زبر','زیر','پیش','اعراب','آواز']))]);
});

/* D46: KG Urdu topics 5 to 8 (نظم: ہماری گائے، جملے پڑھنا، آسان واحد جمع، آسان متضاد).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   The poem is only quoted with the two lines already on the site. All exercises original. */
DEPTH.push(({addPages})=>{const S='kg-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],EB=['ایک','بہت'];
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});
 const PICS=(h,imgs,items)=>({t:'choice',h,img:imgs,items});

 /* ---- Topic 5: نظم: ہماری گائے ---- */
 mo(13,'نظم پڑھیں',
  CH('نظم کے بارے میں اور سوال۔',[['یہ نظم کس نے لکھی؟',['اسماعیل میرٹھی','علامہ اقبال'],0],['نظم میں کس جانور کا ذکر ہے؟',['بکری','گائے'],1]]),
  TR('نظم کے لفظوں پر لکھیں۔',['گائے','شکر'],4));
 mo(14,'گائے سے کیا ملتا ہے؟',
  CN(['cow','glass-of-milk','cheese-wedge'],'گائے ہمیں دودھ دیتی ہے۔ دودھ سے دہی، مکھن، پنیر اور لسی بنتی ہے۔','گائے کا تحفہ'),
  FP('تصویر دیکھیں۔ نام لکھیں۔',[['glass-of-milk','{{دودھ}}'],['cheese-wedge','{{پنیر}}'],['cow','{{گائے}}'],['ox','{{بیل}}']],2));
 mo(15,'ہم قافیہ',
  CH('ہم قافیہ لفظ پر دائرہ لگائیں۔',[['گائے',['کھائے','دودھ'],0],['بھائی',['گھاس','مٹھائی'],1],['گھاس',['پاس','گائے'],0],['شیر',['بیل','کھیر'],1],['مور',['دال','چور'],1]]),
  {t:'circ',h:'گائے کے ہم قافیہ لفظوں پر دائرہ لگائیں۔',items:['آئے','جائے','بلی','کھائے','قلم','پائے'],correct:['آئے','جائے','کھائے','پائے']},
  F('ہم قافیہ لفظ لکھیں۔',['گھاس: {{پاس}}','مور: {{چور}}','دال: {{لال}}','شیر: {{کھیر}}'],2,1));
 addPages(S,'نظم: ہماری گائے',[
  pg('آسان مشق ★: ہماری گائے|Our Cow Warm-up ★','بڑے کے ساتھ نظم بولیں۔ پھر لفظ پڑھیں اور لکھیں۔','Say the poem, read cow words and trace them, with help.',
   CN(['cow','glass-of-milk'],'گائے ایک پالتو جانور ہے۔ گائے گھاس کھاتی ہے اور ہمیں دودھ دیتی ہے۔','ہماری گائے'),
   NAMES('الف۔ تصویر کا صحیح نام چنیں۔',['cow','glass-of-milk','ox'],[[['گائے','بلی'],0],[['پانی','دودھ'],1],[['بیل','شیر'],0]]),
   MA('ب۔ ملائیں۔',['گائے','دودھ','گھاس'],['ایک جانور','پینے کی چیز','گائے کا کھانا'])),
  pg('مشکل مشق ★★★: ہماری گائے|Our Cow Challenge ★★★','غور سے سوچیں۔ صحیح بات چنیں اور لکھیں۔','Check facts about cows, find the odd word out and think of words.',
   CH('الف۔ صحیح یا غلط؟',[['گائے گھاس کھاتی ہے۔',0],['گائے انڈے دیتی ہے۔',1],['دہی دودھ سے بنتا ہے۔',0],['گائے کی آواز میاؤں ہے۔',1]],SG),
   CH('ب۔ کون سا لفظ باقی سے الگ ہے؟',[['',['دودھ','دہی','پتنگ'],2],['',['گائے','بکری','کرسی'],2],['',['آئے','جائے','قلم'],2]]),
   F('ج۔ سوچ کر لکھیں۔',['گائے کے بچے کو {{بچھڑا}} کہتے ہیں۔','دودھ سے {{لسی}} بنتی ہے۔','گائے {{گھاس}} کھاتی ہے۔'],1,1)),
  pg('جانچ: ہماری گائے (۱)|Topic Test: Our Cow (1)','بڑے سوال پڑھ کر سنائیں اور ۱۹ میں سے نمبر دیں۔','Check cow words and what we get from a cow.',
   SC('۱۹','۸','۹','۱۴','۱۵','۱۹'),
   NAMES('۱۔ تصویر کا صحیح نام چنیں۔ (۴ نمبر)',['cow','glass-of-milk','cheese-wedge','ox'],[[['گائے','بکری'],0],[['دہی','دودھ'],1],[['پنیر','روٹی'],0],[['شیر','بیل'],1]]),
   CH('۲۔ گائے سے ملتا ہے یا نہیں؟ (۶ نمبر)',[['دودھ',0],['مکھن',0],['انڈا',1],['دہی',0],['شہد',1],['لسی',0]],['گائے سے','گائے سے نہیں'])),
  pg('جانچ: ہماری گائے (۲)|Topic Test: Our Cow (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check the poem lines, rhyming words and matching.',
   F('۳۔ نظم کی سطریں پوری کریں۔ (۲ نمبر)',['رب کا شکر ادا کر {{بھائی}}','جس نے ہماری گائے {{بنائی}}'],1,1),
   CH('۴۔ ہم قافیہ لفظ چنیں۔ (۳ نمبر)',[['گائے',['جائے','گھاس'],0],['بھائی',['دودھ','مٹھائی'],1],['دال',['گائے','لال'],1]]),
   MA('۵۔ ملائیں۔ (۴ نمبر)',['گائے','مرغی','شہد کی مکھی','بھیڑ'],['دودھ','انڈا','شہد','اون']),
   HOW),
  pg('الفاظ کی تختی: ہماری گائے|Word Mat: Our Cow','یہ تختی سامنے رکھیں۔ لفظ پڑھیں اور نظم بولیں۔','Know cow words, farm animals and rhyming words from the poem.',
   NO('<span style="font-size:24px">رب کا شکر ادا کر بھائی<br>جس نے ہماری گائے بنائی<br>(اسماعیل میرٹھی)</span>'),
   CN(['cow','glass-of-milk','cheese-wedge'],'گائے، دودھ، پنیر۔','گائے اور دودھ'),
   CN(['ox','goat','water-buffalo','ewe'],'بیل، بکری، بھینس، بھیڑ۔','اور پالتو جانور'),
   NO('<span style="font-size:26px">گائے · بچھڑا · دودھ · دہی · مکھن<br>لسی · پنیر · گھاس · شکر</span>'),
   NO('<b>ہم قافیہ</b><br>گائے، آئے، جائے، کھائے<br>بھائی، بنائی، مٹھائی'))]);

 /* ---- Topic 6: جملے پڑھنا ---- */
 mo(16,'جملہ پڑھیں',
  CH('اور جملے۔ پڑھیں اور جواب چنیں۔',[['یہ قلم ہے۔ یہ کیا ہے؟',['قلم','کپ'],0],['آسمان نیلا ہے۔ آسمان کیسا ہے؟',['لال','نیلا'],1],['امی کھانا پکاتی ہیں۔ کھانا کون پکاتا ہے؟',['امی','بلی'],0],['مور ناچتا ہے۔ کون ناچتا ہے؟',['گائے','مور'],1]]),
  FP('تصویر دیکھیں۔ جملہ مکمل کریں۔',[['cat','یہ {{بلی}} ہے۔'],['kite','یہ {{پتنگ}} ہے۔'],['open-book','یہ {{کتاب}} ہے۔'],['house','یہ {{گھر}} ہے۔']],2));
 mo(17,'خالی جگہ',
  BK(['دودھ','گیند','پھول','چاند']),
  F('اور جملے مکمل کریں۔',['بلی {{دودھ}} پیتی ہے۔','باغ میں {{پھول}} کھلے ہیں۔','رات کو {{چاند}} نکلتا ہے۔','علی {{گیند}} سے کھیلتا ہے۔'],1,1),
  CH('صحیح لفظ چنیں۔',[['سورج ___ نکلتا ہے۔',['دن کو','رات کو'],0],['ہم ___ سے سنتے ہیں۔',['ناک','کان'],1]]));
 mo(18,'نقل کریں',
  TR('لفظوں پر لکھیں۔',['یہ','ہے'],5),
  WR('اور جملے صاف صاف لکھیں۔',['یہ میری کتاب ہے۔ ____________________','بلی دودھ پیتی ہے۔ ____________________','آسمان نیلا ہے۔ ____________________']),
  NO('<b>یاد رکھیں</b><br>ہر لفظ کے بعد تھوڑی جگہ چھوڑیں۔ جملے کے آخر میں ختمہ (۔) لگائیں۔'));
 addPages(S,'جملے پڑھنا',[
  pg('آسان مشق ★: جملے پڑھنا|Reading Sentences Warm-up ★','بڑے کے ساتھ جملہ پڑھیں۔ ہر لفظ پر انگلی رکھیں۔','Read very short sentences with pictures, with help.',
   CN(['house','cat'],'جملہ چند لفظوں سے بنتا ہے۔ یہ گھر ہے۔ یہ بلی ہے۔ جملے کے آخر میں ختمہ (۔) لگاتے ہیں۔','جملہ'),
   FP('الف۔ تصویر دیکھیں۔ جملہ پڑھیں اور لفظ لکھیں۔',[['house','یہ {{گھر}} ہے۔'],['cat','یہ {{بلی}} ہے۔'],['mango','یہ {{آم}} ہے۔']],3),
   TR('ب۔ جملے پر لکھیں۔',['یہ گھر ہے۔'],3),
   MA('ج۔ ملائیں۔',['بلی','مچھلی','چڑیا'],['دودھ پیتی ہے','پانی میں رہتی ہے','اڑتی ہے'])),
  pg('مشکل مشق ★★★: جملے پڑھنا|Reading Sentences Challenge ★★★','غور سے پڑھیں۔ صحیح جملہ چنیں اور جملے بنائیں۔','Spot the sensible sentence, build sentences from jumbled words and answer questions.',
   CH('الف۔ کون سا جملہ صحیح ہے؟',[['',['بلی دودھ پیتی ہے۔','بلی کتاب پیتی ہے۔'],0],['',['مچھلی اڑتی ہے۔','چڑیا اڑتی ہے۔'],1],['',['رات کو سورج نکلتا ہے۔','رات کو چاند نکلتا ہے۔'],1]]),
   F('ب۔ لفظ ترتیب سے لکھ کر جملہ بنائیں۔',['ہے / کتاب / یہ = {{یہ کتاب ہے۔}}','ہے / نیلا / آسمان = {{آسمان نیلا ہے۔}}'],1,1),
   PA('سارہ کے پاس ایک طوطا ہے۔ طوطا ہرا ہے۔ وہ مرچ کھاتا ہے۔'),
   CH('ج۔ پڑھیں اور جواب دیں۔',[['طوطا کس کا ہے؟',['سارہ کا','علی کا'],0],['طوطا کیسا ہے؟',['لال','ہرا'],1],['طوطا کیا کھاتا ہے؟',['مرچ','گھاس'],0]])),
  pg('جانچ: جملے پڑھنا (۱)|Topic Test: Reading Sentences (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading short sentences and answering questions.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ جملہ پڑھیں اور جواب چنیں۔ (۶ نمبر)',[['یہ کرسی ہے۔ یہ کیا ہے؟',['کرسی','میز'],0],['گیند لال ہے۔ گیند کیسی ہے؟',['نیلی','لال'],1],['احمد سکول جاتا ہے۔ احمد کہاں جاتا ہے؟',['سکول','بازار'],0],['چڑیا درخت پر ہے۔ چڑیا کہاں ہے؟',['زمین پر','درخت پر'],1],['دادی کہانی سناتی ہیں۔ کہانی کون سناتا ہے؟',['دادی','بلی'],0],['کتا بھونکتا ہے۔ کون بھونکتا ہے؟',['بلی','کتا'],1]]),
   FP('۲۔ تصویر دیکھیں۔ جملہ مکمل کریں۔ (۴ نمبر)',[['chair','یہ {{کرسی}} ہے۔'],['dog','یہ {{کتا}} ہے۔'],['sun','یہ {{سورج}} ہے۔'],['fish','یہ {{مچھلی}} ہے۔']],2)),
  pg('جانچ: جملے پڑھنا (۲)|Topic Test: Reading Sentences (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check completing and building sentences.',
   BK(['پانی','پھول','چاند','دودھ']),
   F('۳۔ جملہ مکمل کریں۔ (۴ نمبر)',['مچھلی {{پانی}} میں رہتی ہے۔','باغ میں {{پھول}} ہیں۔','رات کو {{چاند}} نکلتا ہے۔','بلی {{دودھ}} پیتی ہے۔'],1,1),
   F('۴۔ لفظ ترتیب سے لکھ کر جملہ بنائیں۔ (۴ نمبر)',['ہے / قلم / یہ = {{یہ قلم ہے۔}}','ہے / اڑتی / چڑیا = {{چڑیا اڑتی ہے۔}}'],1,1),
   WR('۵۔ اپنے بارے میں ایک جملہ لکھیں۔ (۲ نمبر)',['میرا نام ____________ ہے۔']),
   HOW),
  pg('الفاظ کی تختی: جملے پڑھنا|Word Mat: Reading Sentences','یہ تختی سامنے رکھیں۔ چھوٹے لفظ اور جملے پڑھیں۔','Know small sentence words, question words and how to write a sentence.',
   NO('<span style="font-size:26px">یہ · وہ · ہے · ہیں · میں · ہم<br>کیا؟ · کون؟ · کہاں؟ · کیسا؟</span>'),
   CN(['house','cat','sun'],'یہ گھر ہے۔ بلی دودھ پیتی ہے۔ سورج دن کو نکلتا ہے۔','نمونے کے جملے'),
   NO('<b>جملہ کیسے لکھیں؟</b><br>۱۔ دائیں طرف سے شروع کریں۔<br>۲۔ ہر لفظ کے بعد جگہ چھوڑیں۔<br>۳۔ آخر میں ختمہ (۔) لگائیں۔'),
   CN(['bird','fish'],'چڑیا اڑتی ہے۔ مچھلی تیرتی ہے۔','کون کیا کرتا ہے؟'),
   BK(['جملہ','لفظ','ختمہ','پڑھیں','لکھیں','سوال']))]);

 /* ---- Topic 7: آسان واحد جمع ---- */
 mo(19,'ایک یا بہت',
  CH('اور لفظ۔ ایک یا بہت؟',[['گڑیا',0],['کیلے',1]],EB),
  {t:'circ',h:'جمع والے لفظوں پر دائرہ لگائیں۔',items:['بلیاں','گھوڑا','کتابیں','انڈا','لڑکے','چڑیاں','پنکھا','گاڑیاں'],correct:['بلیاں','کتابیں','لڑکے','چڑیاں','گاڑیاں']});
 mo(20,'جمع لکھیں',
  F('اور جمع لکھیں۔',['لڑکا ← {{لڑکے}}','کیلا ← {{کیلے}}','انڈا ← {{انڈے}}','بلی ← {{بلیاں}}','چڑیا ← {{چڑیاں}}','گاڑی ← {{گاڑیاں}}'],2,1),
  F('واحد لکھیں۔',['کتابیں ← {{کتاب}}','لڑکیاں ← {{لڑکی}}','پنکھے ← {{پنکھا}}','میزیں ← {{میز}}'],2,1),
  NO('<b>دیکھیں</b>: لڑکا ← لڑکے &nbsp; بلی ← بلیاں &nbsp; کتاب ← کتابیں'));
 mo(21,'گن کر بولیں',
  FP('تصویر دیکھیں۔ جمع لکھیں۔',[['banana','کیلا ← {{کیلے}}'],['egg','انڈا ← {{انڈے}}'],['open-book','کتاب ← {{کتابیں}}'],['chair','کرسی ← {{کرسیاں}}']],2),
  CH('صحیح لفظ چنیں۔',[['ایک ___',['کیلا','کیلے'],0],['تین ___',['انڈا','انڈے'],1]]));
 addPages(S,'آسان واحد جمع',[
  pg('آسان مشق ★: واحد جمع|One and Many Warm-up ★','بڑے ایک چیز اور بہت سی چیزیں دکھائیں۔ بچہ لفظ بولے۔','Tell one from many and trace easy plural words, with help.',
   CN(['banana','grapes'],'ایک چیز ہو تو واحد۔ بہت سی چیزیں ہوں تو جمع۔ ایک کیلا، بہت سے کیلے۔','ایک اور بہت'),
   CH('الف۔ ایک یا بہت؟',[['کیلا',0],['بلیاں',1]],EB),
   TR('ب۔ لفظوں پر لکھیں۔',['کیلا','کیلے'],3),
   MA('ج۔ واحد کو جمع سے ملائیں۔',['کتاب','لڑکا','بلی'],['کتابیں','لڑکے','بلیاں'])),
  pg('مشکل مشق ★★★: واحد جمع|One and Many Challenge ★★★','غور سے سوچیں۔ غلطی ڈھونڈیں اور ٹھیک کریں۔','Check plural facts, find the odd word out and fix mistakes.',
   CH('الف۔ صحیح یا غلط؟',[['کتاب کی جمع کتابیں ہے۔',0],['لڑکا کی جمع لڑکیاں ہے۔',1],['کرسی کی جمع کرسیاں ہے۔',0],['بلیاں واحد ہے۔',1]],SG),
   CH('ب۔ کون سا لفظ باقی سے الگ ہے؟',[['',['کتابیں','بلیاں','گھوڑا'],2],['',['لڑکا','کیلا','انڈے'],2],['',['گڑیاں','کرسی','چڑیاں'],1]]),
   F('ج۔ غلطی ٹھیک کریں۔ صحیح لفظ لکھیں۔',['میرے پاس دو کیلا ہیں۔ {{کیلے}}','درخت پر تین چڑیا ہیں۔ {{چڑیاں}}','میز پر ایک کتابیں ہے۔ {{کتاب}}'],1,1)),
  pg('جانچ: واحد جمع (۱)|Topic Test: One and Many (1)','بڑے سوال پڑھ کر سنائیں اور ۱۹ میں سے نمبر دیں۔','Check telling one from many and writing plurals.',
   SC('۱۹','۸','۹','۱۴','۱۵','۱۹'),
   CH('۱۔ ایک یا بہت؟ (۶ نمبر)',[['لڑکے',1],['گڑیا',0],['کرسیاں',1],['انڈا',0],['کتابیں',1],['پنکھا',0]],EB),
   F('۲۔ جمع لکھیں۔ (۴ نمبر)',['کیلا ← {{کیلے}}','بلی ← {{بلیاں}}','کتاب ← {{کتابیں}}','لڑکا ← {{لڑکے}}'],2,1),
   NO('یاد رکھیں: ایک چیز کے لیے واحد، بہت سی چیزوں کے لیے جمع۔')),
  pg('جانچ: واحد جمع (۲)|Topic Test: One and Many (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check plurals with pictures and in phrases.',
   FP('۳۔ تصویر دیکھیں۔ جمع لکھیں۔ (۴ نمبر)',[['egg','انڈا ← {{انڈے}}'],['chair','کرسی ← {{کرسیاں}}'],['bird','چڑیا ← {{چڑیاں}}'],['automobile','گاڑی ← {{گاڑیاں}}']],2),
   CH('۴۔ صحیح لفظ چنیں۔ (۵ نمبر)',[['ایک ___',['انڈا','انڈے'],0],['دو ___',['کتاب','کتابیں'],1],['تین ___',['لڑکا','لڑکے'],1],['ایک ___',['بلی','بلیاں'],0],['ایک ___',['کرسی','کرسیاں'],0]]),
   HOW),
  pg('الفاظ کی تختی: واحد جمع|Word Mat: One and Many','یہ تختی سامنے رکھیں۔ واحد اور جمع ساتھ ساتھ پڑھیں۔','Know common singular and plural pairs.',
   NO('<span style="font-size:24px">کتاب ← کتابیں · لڑکا ← لڑکے · بلی ← بلیاں<br>کیلا ← کیلے · انڈا ← انڈے · کرسی ← کرسیاں<br>گاڑی ← گاڑیاں · چڑیا ← چڑیاں · گڑیا ← گڑیاں</span>'),
   CN(['banana','egg','bird'],'ایک کیلا، بہت سے کیلے۔ ایک انڈا، بہت سے انڈے۔ ایک چڑیا، بہت سی چڑیاں۔','ایک اور بہت'),
   NO('<b>کچھ لفظ نہیں بدلتے</b><br>ایک درخت، دو درخت۔ ایک پھول، بہت سے پھول۔'),
   NO('<b>کھیل</b><br>بڑے ایک چیز دکھائیں، بچہ واحد بولے۔ پھر بہت سی چیزیں، بچہ جمع بولے۔'),
   BK(['واحد','جمع','ایک','بہت','گنیں']))]);

 /* ---- Topic 8: آسان متضاد ---- */
 mo(22,'الٹ ملائیں',
  MA('اور ملائیں۔',['صبح','اندر','موٹا','نیا'],['شام','باہر','پتلا','پرانا']),
  F('متضاد لکھیں۔',['بڑا ← {{چھوٹا}}','دن ← {{رات}}','گرم ← {{ٹھنڈا}}','اوپر ← {{نیچے}}'],2,1));
 mo(23,'صحیح لفظ',
  CH('اور جملے۔',[['سورج ___ کو نکلتا ہے۔',['دن','رات'],0],['آگ ___ ہوتی ہے۔',['ٹھنڈی','گرم'],1],['زرافے کی گردن ___ ہے۔',['لمبی','چھوٹی'],0]]),
  PICS('تصویر دیکھیں۔ صحیح لفظ چنیں۔',['elephant','ant','fire','ice'],[['ہاتھی',['بڑا','چھوٹا'],0],['چیونٹی',['بڑی','چھوٹی'],1],['آگ',['گرم','ٹھنڈی'],0],['برف',['گرم','ٹھنڈی'],1]]));
 mo(24,'تصویر',
  CP('تصویر دیکھیں۔ دن یا رات؟',[['sun','سورج',0],['crescent-moon','چاند',1],['sunrise','صبح',0],['owl','الو جاگتا ہے',1]],['دن','رات']),
  FP('تصویر دیکھیں۔ متضاد لکھیں۔',[['fire','گرم ← {{ٹھنڈا}}'],['elephant','بڑا ← {{چھوٹا}}']],2));
 addPages(S,'آسان متضاد',[
  pg('آسان مشق ★: آسان متضاد|Easy Opposites Warm-up ★','بڑے کے ساتھ الٹ لفظ بولیں اور ہاتھ سے کر کے دکھائیں۔','Match and trace easy opposite words, with help.',
   CN(['elephant','ant'],'متضاد الٹ لفظ ہوتے ہیں۔ ہاتھی بڑا ہے، چیونٹی چھوٹی ہے۔','الٹ لفظ'),
   MA('الف۔ ملائیں۔',['بڑا','دن','گرم'],['چھوٹا','رات','ٹھنڈا']),
   CP('ب۔ گرم یا ٹھنڈا؟',[['fire','آگ',0],['ice','برف',1],['sun','سورج',0],['snowman','برف کا پتلا',1]],['گرم','ٹھنڈا'])),
  pg('مشکل مشق ★★★: آسان متضاد|Easy Opposites Challenge ★★★','غور سے سوچیں۔ ہر جوڑا الٹ ہے یا نہیں؟','Check opposite pairs, spot the pair that is not opposite and use opposites in sentences.',
   CH('الف۔ صحیح یا غلط؟',[['دن کا متضاد رات ہے۔',0],['اوپر کا متضاد اندر ہے۔',1],['نیا کا متضاد پرانا ہے۔',0],['موٹا کا متضاد لمبا ہے۔',1]],SG),
   CH('ب۔ کون سا جوڑا متضاد نہیں؟',[['',['بڑا، چھوٹا','گرم، ٹھنڈا','دن، سورج'],2],['',['اوپر، نیچے','صبح، دوپہر','اندر، باہر'],1]]),
   F('ج۔ متضاد لکھ کر جملہ پورا کریں۔',['ہاتھی بڑا ہے، چیونٹی {{چھوٹی}} ہے۔','آگ گرم ہے، برف {{ٹھنڈی}} ہے۔','دن کو سورج، {{رات}} کو چاند۔','پتنگ اوپر ہے، گیند {{نیچے}} ہے۔'],1,1)),
  pg('جانچ: آسان متضاد (۱)|Topic Test: Easy Opposites (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check matching and writing opposites.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   MA('۱۔ متضاد ملائیں۔ (۶ نمبر)',['بڑا','دن','اوپر','گرم','اندر','نیا'],['چھوٹا','رات','نیچے','ٹھنڈا','باہر','پرانا']),
   F('۲۔ متضاد لکھیں۔ (۴ نمبر)',['صبح ← {{شام}}','موٹا ← {{پتلا}}','نیچے ← {{اوپر}}','تیز ← {{آہستہ}}'],2,1)),
  pg('جانچ: آسان متضاد (۲)|Topic Test: Easy Opposites (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check opposites with pictures and in sentences.',
   PICS('۳۔ تصویر دیکھیں۔ صحیح لفظ چنیں۔ (۴ نمبر)',['elephant','ant','fire','ice'],[['ہاتھی',['چھوٹا','بڑا'],1],['چیونٹی',['چھوٹی','بڑی'],0],['آگ',['ٹھنڈی','گرم'],1],['برف',['ٹھنڈی','گرم'],0]]),
   CH('۴۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['رات کو ___ نکلتا ہے۔',['سورج','چاند'],1],['برف ___ ہوتی ہے۔',['ٹھنڈی','گرم'],0],['پرندے ___ اڑتے ہیں۔',['نیچے','اوپر'],1],['بارش میں ہم ___ کھیلتے ہیں۔',['اندر','باہر'],0]]),
   HOW),
  pg('الفاظ کی تختی: آسان متضاد|Word Mat: Easy Opposites','یہ تختی سامنے رکھیں۔ ہر جوڑا پڑھیں۔','Know common Urdu opposite pairs.',
   NO('<span style="font-size:24px">بڑا ↔ چھوٹا · دن ↔ رات · اوپر ↔ نیچے<br>گرم ↔ ٹھنڈا · اندر ↔ باہر · صبح ↔ شام<br>نیا ↔ پرانا · موٹا ↔ پتلا · تیز ↔ آہستہ</span>'),
   CN(['elephant','ant'],'ہاتھی بڑا، چیونٹی چھوٹی۔','بڑا اور چھوٹا'),
   CN(['sun','crescent-moon'],'دن کو سورج، رات کو چاند۔','دن اور رات'),
   CN(['fire','ice'],'آگ گرم، برف ٹھنڈی۔','گرم اور ٹھنڈا'),
   NO('<b>کھیل</b><br>بڑے ایک لفظ بولیں، بچہ اس کا الٹ بولے۔'),
   BK(['متضاد','الٹ','جوڑا']))]);
});

/* D47: KG Urdu topics 9 to 12 (دنوں کے نام، آسان مذکر مؤنث، چار حرفی الفاظ، آسان جملے).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic. All exercises original. */
DEPTH.push(({addPages})=>{const S='kg-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],MF=['مذکر','مؤنث'],TF=['تین','چار'],HH=['ہے','ہیں'];
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});
 const PICS=(h,imgs,items)=>({t:'choice',h,img:imgs,items});

 /* ---- Topic 9: دنوں کے نام ---- */
 mo(25,'دن ترتیب سے',
  F('اگلا دن لکھیں۔',['پیر کے بعد {{منگل}}','بدھ کے بعد {{جمعرات}}','جمعہ کے بعد {{ہفتہ}}','اتوار کے بعد {{پیر}}'],2,1),
  F('پچھلا دن لکھیں۔',['منگل سے پہلے {{پیر}}','جمعہ سے پہلے {{جمعرات}}','اتوار سے پہلے {{ہفتہ}}','بدھ سے پہلے {{منگل}}'],2,1),
  TR('دنوں کے نام پر لکھیں۔',['پیر','منگل'],3));
 mo(26,'ملائیں',
  MA('اور ملائیں۔',['بدھ','جمعرات','ہفتہ'],['Wednesday','Thursday','Saturday']),
  CH('صحیح انگریزی نام چنیں۔',[['پیر',['Monday','Friday'],0],['جمعہ',['Sunday','Friday'],1],['منگل',['Thursday','Tuesday'],1]]));
 mo(27,'میرا دن',
  CH('سوچ کر جواب دیں۔',[['آج پیر ہے۔ کل کون سا دن ہوگا؟',['منگل','اتوار'],0],['ہفتے میں کتنے دن ہوتے ہیں؟',['پانچ','سات'],1]]),
  WR('اور لکھیں۔',['کل __________ تھا۔','کل __________ ہوگا۔']));
 addPages(S,'دنوں کے نام',[
  pg('آسان مشق ★: دنوں کے نام|Days of the Week Warm-up ★','بڑے کے ساتھ دن ترتیب سے بولیں۔ پھر لکھیں۔','Say the days in order and trace them, with help.',
   CN(['calendar'],'ہفتے میں سات دن ہیں۔ ہر صبح بولیں: آج کون سا دن ہے؟','سات دن'),
   BK(['منگل','جمعرات','اتوار']),
   F('الف۔ خالی جگہ میں دن لکھیں۔',['پیر، {{منگل}}','بدھ، {{جمعرات}}','ہفتہ، {{اتوار}}'],1,1),
   TR('ب۔ دنوں کے نام پر لکھیں۔',['پیر','بدھ'],3)),
  pg('مشکل مشق ★★★: دنوں کے نام|Days of the Week Challenge ★★★','غور سے سوچیں۔ کل، آج اور کل کا دن بتائیں۔','Check facts about the week, find the odd word out and work out yesterday and tomorrow.',
   CH('الف۔ صحیح یا غلط؟',[['ہفتے میں سات دن ہوتے ہیں۔',0],['منگل کے بعد جمعہ آتا ہے۔',1],['جمعرات کے بعد جمعہ آتا ہے۔',0],['اتوار کے بعد ہفتہ آتا ہے۔',1]],SG),
   CH('ب۔ کون سا لفظ باقی سے الگ ہے؟',[['',['پیر','منگل','گائے'],2],['',['جمعہ','سیب','اتوار'],1],['',['کتاب','بدھ','ہفتہ'],0]]),
   F('ج۔ سوچ کر لکھیں۔',['آج بدھ ہے۔ کل {{جمعرات}} ہوگا۔','آج جمعہ ہے۔ کل {{جمعرات}} تھا۔','آج اتوار ہے۔ کل {{پیر}} ہوگا۔'],1,1)),
  pg('جانچ: دنوں کے نام (۱)|Topic Test: Days of the Week (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check the days in order and their English names.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   F('۱۔ خالی جگہ میں دن لکھیں۔ (۶ نمبر)',['پیر، {{منگل}}، {{بدھ}}','{{جمعرات}}، جمعہ، {{ہفتہ}}','ہفتہ، {{اتوار}}، {{پیر}}'],1,1),
   MA('۲۔ ملائیں۔ (۴ نمبر)',['پیر','بدھ','جمعہ','اتوار'],['Monday','Wednesday','Friday','Sunday']),
   CH('۳۔ سوچ کر جواب چنیں۔ (۳ نمبر)',[['آج منگل ہے۔ کل کون سا دن تھا؟',['بدھ','پیر'],1],['آج جمعہ ہے۔ کل کون سا دن ہوگا؟',['ہفتہ','جمعرات'],0],['جمعرات سے پہلے کون سا دن آتا ہے؟',['جمعہ','بدھ'],1]])),
  pg('جانچ: دنوں کے نام (۲)|Topic Test: Days of the Week (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check the next day, yesterday and tomorrow.',
   CH('۴۔ اگلا دن چنیں۔ (۷ نمبر)',[['پیر کے بعد',['منگل','جمعہ'],0],['جمعہ کے بعد',['جمعرات','ہفتہ'],1],['جمعرات کے بعد',['بدھ','جمعہ'],1],['ہفتہ کے بعد',['اتوار','پیر'],0],['منگل کے بعد',['اتوار','بدھ'],1],['اتوار کے بعد',['ہفتہ','پیر'],1],['بدھ کے بعد',['جمعرات','منگل'],0]]),
   NO('یاد رکھیں: اتوار کے بعد پھر پیر آتا ہے اور ہفتہ دوبارہ شروع ہوتا ہے۔'),
   HOW),
  pg('الفاظ کی تختی: دنوں کے نام|Word Mat: Days of the Week','یہ تختی سامنے رکھیں۔ ہر روز دن کا نام پڑھیں۔','Know the seven days in Urdu and English, in order.',
   NO('<span style="font-size:24px">۱۔ پیر (Monday) &nbsp; ۲۔ منگل (Tuesday)<br>۳۔ بدھ (Wednesday) &nbsp; ۴۔ جمعرات (Thursday)<br>۵۔ جمعہ (Friday) &nbsp; ۶۔ ہفتہ (Saturday)<br>۷۔ اتوار (Sunday)</span>'),
   CN(['calendar','spiral-calendar'],'ہفتے میں سات دن ہوتے ہیں۔ اتوار کے بعد پھر پیر آتا ہے۔','ہفتہ'),
   NO('<b>کل، آج، کل</b><br>جو دن گزر گیا: کل تھا۔ آج کا دن: آج ہے۔ جو دن آئے گا: کل ہوگا۔'),
   NO('<b>کھیل</b><br>بڑے ایک دن بولیں، بچہ اگلا دن بولے۔'),
   BK(['دن','ہفتہ','آج','کل','پہلے','بعد']))]);

 /* ---- Topic 10: آسان مذکر مؤنث ---- */
 mo(28,'جوڑے',
  MA('اور ملائیں۔',['نانا','بھائی','شیر','چچا'],['نانی','بہن','شیرنی','چچی']),
  F('مؤنث لکھیں۔',['لڑکا ← {{لڑکی}}','دادا ← {{دادی}}','بکرا ← {{بکری}}','گھوڑا ← {{گھوڑی}}'],2,1),
  NO('<b>دیکھیں</b>: آخر کا ا اکثر ی بن جاتا ہے: لڑکا ← لڑکی، مرغا ← مرغی، دادا ← دادی'));
 mo(29,'لڑکا یا لڑکی',
  CP('تصویر دیکھیں۔ مذکر یا مؤنث؟',[['boy','لڑکا',0],['girl','لڑکی',1],['old-man','دادا',0],['old-woman','دادی',1]],MF),
  CH('اور لفظ۔ مذکر یا مؤنث؟',[['بہن',1],['چچا',0]],MF));
 mo(30,'میرا خاندان',
  BK(['ابو','امی','دادا','دادی']),
  FP('تصویر دیکھیں۔ نام لکھیں۔',[['man','{{ابو}}'],['woman','{{امی}}'],['old-man','{{دادا}}'],['old-woman','{{دادی}}']],2),
  WR('اپنے خاندان کے بارے میں لکھیں۔',['مجھے __________ کے ساتھ کھیلنا اچھا لگتا ہے۔']));
 addPages(S,'آسان مذکر مؤنث',[
  pg('آسان مشق ★: مذکر مؤنث|Boy and Girl Words Warm-up ★','بڑے کے ساتھ جوڑے بولیں: لڑکا، لڑکی۔ پھر لکھیں۔','Tell boy words from girl words and match easy pairs, with help.',
   CN(['boy','girl'],'لڑکا مذکر ہے۔ لڑکی مؤنث ہے۔ ایسے لفظوں کے جوڑے ہوتے ہیں۔','مذکر مؤنث'),
   CP('الف۔ مذکر یا مؤنث؟',[['boy','لڑکا',0],['girl','لڑکی',1],['man','ابو',0],['woman','امی',1]],MF),
   MA('ب۔ جوڑے ملائیں۔',['لڑکا','ابو','دادا'],['لڑکی','امی','دادی'])),
  pg('مشکل مشق ★★★: مذکر مؤنث|Boy and Girl Words Challenge ★★★','غور سے سوچیں۔ جوڑے پہچانیں اور پورے کریں۔','Check pairs, find the odd word out and complete harder pairs.',
   CH('الف۔ صحیح یا غلط؟',[['مرغا کا مؤنث مرغی ہے۔',0],['بھائی کا مؤنث چچی ہے۔',1],['شیر کا مؤنث شیرنی ہے۔',0],['دادی مذکر ہے۔',1]],SG),
   CH('ب۔ کون سا لفظ باقی سے الگ ہے؟',[['',['لڑکا','دادا','بہن'],2],['',['امی','نانی','بیٹا'],2],['',['مرغی','گھوڑی','بکرا'],2]]),
   F('ج۔ جوڑا پورا کریں۔',['ہاتھی ← {{ہتھنی}}','مور ← {{مورنی}}','بیل ← {{گائے}}','بادشاہ ← {{ملکہ}}'],2,1),
   NO('یاد رکھیں: کچھ جوڑے بالکل الگ لفظ ہوتے ہیں: ابو، امی۔ بھائی، بہن۔ بیل، گائے۔')),
  pg('جانچ: مذکر مؤنث (۱)|Topic Test: Boy and Girl Words (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check sorting boy and girl words and matching pairs.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   CH('۱۔ مذکر یا مؤنث؟ (۶ نمبر)',[['لڑکی',1],['نانا',0],['مرغا',0],['بیٹی',1],['بھائی',0],['چچی',1]],MF),
   MA('۲۔ جوڑے ملائیں۔ (۴ نمبر)',['بیٹا','شیر','گھوڑا','نانا'],['بیٹی','شیرنی','گھوڑی','نانی'])),
  pg('جانچ: مذکر مؤنث (۲)|Topic Test: Boy and Girl Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check writing girl words and sorting animal pictures.',
   F('۳۔ مؤنث لکھیں۔ (۴ نمبر)',['لڑکا ← {{لڑکی}}','دادا ← {{دادی}}','مرغا ← {{مرغی}}','بکرا ← {{بکری}}'],2,1),
   CP('۴۔ تصویر دیکھیں۔ مذکر یا مؤنث؟ (۴ نمبر)',[['chicken','مرغی',1],['lion','شیر',0],['ox','بیل',0],['cow','گائے',1]],MF),
   NO('یاد رکھیں: مذکر لڑکوں اور نر جانوروں کے لیے، مؤنث لڑکیوں اور مادہ جانوروں کے لیے۔'),
   HOW),
  pg('الفاظ کی تختی: مذکر مؤنث|Word Mat: Boy and Girl Words','یہ تختی سامنے رکھیں۔ ہر جوڑا پڑھیں۔','Know common masculine and feminine pairs.',
   NO('<span style="font-size:24px">لڑکا ↔ لڑکی · ابو ↔ امی · بھائی ↔ بہن<br>دادا ↔ دادی · نانا ↔ نانی · چچا ↔ چچی<br>بیٹا ↔ بیٹی · مرغا ↔ مرغی · شیر ↔ شیرنی<br>گھوڑا ↔ گھوڑی · بیل ↔ گائے · مور ↔ مورنی</span>'),
   CN(['boy','girl'],'لڑکا مذکر، لڑکی مؤنث۔','لڑکا اور لڑکی'),
   CN(['ox','cow'],'بیل مذکر، گائے مؤنث۔','بیل اور گائے'),
   NO('<b>اصول</b><br>آخر کا ا اکثر ی بن جاتا ہے: لڑکا ← لڑکی، بیٹا ← بیٹی۔'),
   BK(['مذکر','مؤنث','جوڑا']))]);

 /* ---- Topic 11: چار حرفی الفاظ ---- */
 mo(31,'چار حروف جوڑیں',
  F('اور حروف جوڑیں۔',['ب + ن + د + ر = {{بندر}}','ک + ر + س + ی = {{کرسی}}','ت + ت + ل + ی = {{تتلی}}','چ + ا + ب + ی = {{چابی}}'],2,1),
  TR('لفظوں پر لکھیں۔',['بندر','کرسی'],4));
 mo(32,'تصویر اور لفظ',
  BK(['چاند','کرسی','چابی','پنسل']),
  FP('اور تصویریں۔',[['crescent-moon','{{چاند}}'],['chair','{{کرسی}}'],['key','{{چابی}}'],['pencil','{{پنسل}}']],2),
  NAMES('تصویر کا صحیح نام چنیں۔',['butterfly','open-book'],[[['تتلی','مکھی'],0],[['قلم','کتاب'],1]]));
 mo(33,'لفظ توڑیں',
  CN(['open-book'],'لفظ توڑنے کا مطلب ہے اس کے حروف الگ الگ لکھنا: کتاب = ک + ت + ا + ب','لفظ توڑیں'),
  F('اور لفظ توڑیں۔',['کتاب = ک + {{ت}} + ا + ب','بکری = ب + ک + {{ر}} + ی','چاند = چ + ا + {{ن}} + د','مرغی = م + ر + {{غ}} + ی'],2,1),
  F('لفظ کے سارے حروف لکھیں۔',['پنسل = {{پ}} + {{ن}} + {{س}} + {{ل}}','بندر = {{ب}} + {{ن}} + {{د}} + {{ر}}','کرسی = {{ک}} + {{ر}} + {{س}} + {{ی}}'],1,1));
 mo(34,'کتنے حروف؟',
  CH('اور لفظ۔',[['چابی',1],['میز',0]],TF),
  {t:'circ',h:'چار حرفی لفظوں پر دائرہ لگائیں۔',items:['کرسی','آم','بندر','قلم','چاند','سیب','مرغی','دل'],correct:['کرسی','بندر','چاند','مرغی']});
 mo(35,'حرف لکھیں',
  BK(['ا','ب','ل','چ']),
  F('اور خالی جگہ۔',['کت{{ا}}ب','{{ب}}کری','تت{{ل}}ی','{{چ}}اند'],2,1),
  BK(['س','غ','د']),
  F('یہ بھی پورے کریں۔',['پن{{س}}ل','مر{{غ}}ی','بن{{د}}ر'],3,1));
 mo(36,'معنی ملائیں',
  MA('اور ملائیں۔',['کتاب','بکری','چابی','پنسل'],['book','goat','key','pencil']),
  CH('صحیح معنی چنیں۔',[['چاند',['moon','sun'],0],['کتاب',['bag','book'],1],['تتلی',['butterfly','bird'],0]]));
 mo(37,'جملہ پورا کریں',
  CH('اور جملے۔',[['___ انڈا دیتی ہے۔',['کرسی','مرغی'],1],['میں ___ پڑھتا ہوں۔',['کتاب','بندر'],0]]),
  BK(['بکری','پنسل','چاند']),
  F('خالی جگہ میں لکھیں۔',['میں {{پنسل}} سے لکھتا ہوں۔','{{بکری}} میں میں کرتی ہے۔','آسمان پر {{چاند}} چمک رہا ہے۔'],1,1));
 mo(38,'جانور یا چیز؟',
  CP('تصویر دیکھیں۔ جانور یا چیز؟',[['butterfly','تتلی',0],['key','چابی',1],['goat','بکری',0],['chair','کرسی',1]],['جانور','چیز']),
  NO('یاد رکھیں: جانور سانس لیتے، کھاتے اور چلتے پھرتے ہیں۔ چیزیں یہ کام نہیں کرتیں۔'));
 mo(39,'گنتی کے سوال',
  CN(['chicken','egg'],'جمع: چیزیں بڑھ جاتی ہیں۔ تفریق: چیزیں کم ہو جاتی ہیں۔','گنتی'),
  WP('اور سوال۔',['درخت پر ۳ بندر ہیں۔ ۲ اور آ گئے۔ اب {{۵}} بندر ہیں۔','مرغی کے ۵ انڈے تھے۔ ۲ میں سے چوزے نکل آئے۔ اب {{۳}} انڈے ہیں۔','کمرے میں ۴ کرسیاں ہیں۔ ابو ۲ اور لائے۔ اب {{۶}} کرسیاں ہیں۔','میرے پاس ۳ پنسلیں ہیں۔ میں نے ۱ بھائی کو دی۔ اب {{۲}} پنسلیں ہیں۔']));
 mo(40,'لکھیں',
  TR('اور لفظوں پر لکھیں۔',['مرغی','کرسی'],3),
  WR('اپنے چار حرفی لفظ لکھیں۔',['۱۔ __________ &nbsp; ۲۔ __________','۳۔ __________ &nbsp; ۴۔ __________']));
 addPages(S,'چار حرفی الفاظ',[
  pg('آسان مشق ★: چار حرفی الفاظ|Four Letter Words Warm-up ★','بڑے کے ساتھ ہر حرف بولیں، پھر لفظ جوڑیں۔','Read, join and trace easy four letter words, with help.',
   CN(['open-book','goat'],'کتاب میں چار حروف ہیں: ک، ت، ا، ب۔ بکری میں بھی چار حروف ہیں: ب، ک، ر، ی۔','چار حروف'),
   NAMES('الف۔ تصویر کا صحیح نام چنیں۔',['open-book','goat','crescent-moon'],[[['کتاب','قلم'],0],[['گائے','بکری'],1],[['چاند','سورج'],0]]),
   F('ب۔ حروف جوڑیں۔',['ک + ت + ا + ب = {{کتاب}}','چ + ا + ن + د = {{چاند}}'],1,1),
   TR('ج۔ لفظوں پر لکھیں۔',['کتاب','چاند'],3)),
  pg('مشکل مشق ★★★: چار حرفی الفاظ|Four Letter Words Challenge ★★★','غور سے سوچیں۔ حروف گنیں اور ترتیب سے لفظ بنائیں۔','Check letter counts, find the odd word out and unscramble words.',
   CH('الف۔ صحیح یا غلط؟',[['کتاب میں چار حروف ہیں۔',0],['قلم میں چار حروف ہیں۔',1],['بندر ایک جانور ہے۔',0],['چابی ایک جانور ہے۔',1]],SG),
   CH('ب۔ کون سا لفظ تین حرفی ہے؟',[['',['کتاب','بکری','قلم'],2],['',['سیب','چاند','کرسی'],0],['',['تتلی','بندر','گھر'],2]]),
   F('ج۔ حروف ترتیب سے رکھ کر لفظ بنائیں۔',['ا، ب، ک، ت = {{کتاب}}','ی، ک، ب، ر = {{بکری}}','د، ن، چ، ا = {{چاند}}'],1,1)),
  pg('جانچ: چار حرفی الفاظ (۱)|Topic Test: Four Letter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading, joining and counting four letter words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   FP('۱۔ تصویر دیکھیں۔ نام لکھیں۔ (۴ نمبر)',[['open-book','{{کتاب}}'],['goat','{{بکری}}'],['chicken','{{مرغی}}'],['butterfly','{{تتلی}}']],2),
   F('۲۔ حروف جوڑیں۔ (۴ نمبر)',['ب + ن + د + ر = {{بندر}}','ک + ر + س + ی = {{کرسی}}','چ + ا + ب + ی = {{چابی}}','پ + ن + س + ل = {{پنسل}}'],2,1),
   CH('۳۔ تین یا چار حروف؟ (۴ نمبر)',[['چاند',1],['سیب',0],['تتلی',1],['قلم',0]],TF)),
  pg('جانچ: چار حرفی الفاظ (۲)|Topic Test: Four Letter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check missing letters and four letter words in sentences.',
   F('۴۔ رہ جانے والا حرف لکھیں۔ (۴ نمبر)',['کت{{ا}}ب','بن{{د}}ر','مر{{غ}}ی','{{ک}}رسی'],2,1),
   CH('۵۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['___ درخت پر ہے۔',['کرسی','بندر'],1],['میں ___ پر بیٹھا ہوں۔',['کرسی','تتلی'],0],['___ پھول پر بیٹھی ہے۔',['چابی','تتلی'],1],['رات کو ___ نکلتا ہے۔',['چاند','کتاب'],0]]),
   NO('یاد رکھیں: لفظ پڑھتے وقت ہر حرف کی آواز بولیں، پھر سب جوڑ دیں۔'),
   HOW),
  pg('الفاظ کی تختی: چار حرفی الفاظ|Word Mat: Four Letter Words','یہ تختی سامنے رکھیں۔ لفظ پڑھیں اور حروف گنیں۔','Know common four letter Urdu words and how to break them into letters.',
   NO('<span style="font-size:26px">کتاب · بکری · چاند · مرغی · بندر<br>کرسی · تتلی · چابی · پنسل</span>'),
   CN(['open-book','goat','crescent-moon','chicken'],'کتاب، بکری، چاند، مرغی۔','تصویر والے لفظ'),
   CN(['butterfly','key','chair','pencil'],'تتلی، چابی، کرسی، پنسل۔','اور لفظ'),
   NO('<b>لفظ توڑیں</b><br>کتاب = ک + ت + ا + ب<br>ا، د، ر جیسے حروف آگے والے حرف سے نہیں ملتے۔'),
   BK(['حرف','لفظ','جوڑیں','توڑیں','گنیں']))]);

 /* ---- Topic 12: آسان جملے ---- */
 mo(41,'جملہ کیا ہے؟',
  CH('اور پڑھیں۔',[['بلی دودھ پیتی ہے۔',0],['دودھ بلی',1],['آسمان نیلا ہے۔',0],['نیلا',1]],['جملہ ہے','جملہ نہیں']));
 mo(42,'یہ کیا ہے؟',
  BK(['کتا','سورج','کرسی','مچھلی']),
  FP('اور تصویریں۔',[['dog','یہ {{کتا}} ہے۔'],['sun','یہ {{سورج}} ہے۔'],['chair','یہ {{کرسی}} ہے۔'],['fish','یہ {{مچھلی}} ہے۔']],2),
  TR('جملے پر لکھیں۔',['یہ سیب ہے۔'],2));
 mo(43,'کیسا ہے؟',
  CH('اور جملے۔',[['چینی ___ ہے۔',['میٹھی','کڑوی'],0],['آگ ___ ہے۔',['ٹھنڈی','گرم'],1]]),
  BK(['لال','سفید','ہرا']),
  F('خالی جگہ میں لکھیں۔',['طوطا {{ہرا}} ہے۔','دودھ {{سفید}} ہے۔','ٹماٹر {{لال}} ہے۔'],1,1));
 mo(44,'ہے یا ہیں؟',
  CH('اور جملے۔',[['یہ کرسیاں ___۔',1],['یہ چڑیا ___۔',0]],HH),
  F('ہے یا ہیں لکھیں۔',['یہ ایک گیند {{ہے}}۔','یہ دو گیندیں {{ہیں}}۔'],1,1));
 mo(45,'کون کیا کرتا ہے؟',
  MA('اور ملائیں۔',['مرغی','گائے','مور','بندر'],['انڈا دیتی ہے۔','دودھ دیتی ہے۔','ناچتا ہے۔','اچھلتا ہے۔']),
  CH('صحیح لفظ چنیں۔',[['مچھلی ___ ہے۔',['تیرتی','اڑتی'],0],['کتا ___ ہے۔',['ناچتا','بھونکتا'],1],['گھوڑا ___ ہے۔',['دوڑتا','تیرتا'],0]]));
 mo(46,'صحیح جملہ',
  CH('اور جملے۔',[['',['بلی سوتی ہے۔','سوتی ہے بلی۔'],0],['',['ہے نیلا آسمان۔','آسمان نیلا ہے۔'],1],['',['یہ میرا گھر ہے۔','گھر یہ ہے میرا۔'],0]]),
  F('لفظ ترتیب سے لکھ کر جملہ بنائیں۔',['ہے / کتا / یہ = {{یہ کتا ہے۔}}','ہے / پیلا / پھول = {{پھول پیلا ہے۔}}','ہے / اڑتی / تتلی = {{تتلی اڑتی ہے۔}}'],1,1));
 mo(47,'کہانی پڑھیں',
  PA('زینب کی ایک بلی ہے۔ بلی کا نام مانو ہے۔ مانو سفید ہے۔ وہ دودھ پیتی ہے اور گیند سے کھیلتی ہے۔'),
  CH('پڑھیں اور جواب چنیں۔',[['بلی کس کی ہے؟',['زینب کی','احمد کی'],0],['بلی کا نام کیا ہے؟',['مٹھو','مانو'],1],['مانو کس رنگ کی ہے؟',['سفید','کالی'],0],['مانو کس سے کھیلتی ہے؟',['کتاب','گیند'],1]]));
 mo(48,'لفظ چنیں',
  BK(['کتاب','پانی','سیب','دھوپ']),
  F('اور جملے۔',['میں {{کتاب}} پڑھتا ہوں۔','پودوں کو {{پانی}} دو۔','{{سیب}} لال ہے۔','دن میں {{دھوپ}} ہوتی ہے۔'],1,1));
 mo(49,'گنتی کے جملے',
  CN(['red-apple','bird'],'پڑھیں، گنیں، پھر جواب لکھیں۔','گنتی کے جملے'),
  WP('اور سوال۔',['ٹوکری میں ۴ آم ہیں۔ ابو ۱ اور لائے۔ اب {{۵}} آم ہیں۔','میز پر ۶ کتابیں ہیں۔ میں نے ۲ اٹھا لیں۔ اب {{۴}} کتابیں ہیں۔','تالاب میں ۲ بطخیں ہیں۔ ۳ اور آ گئیں۔ اب {{۵}} بطخیں ہیں۔','میرے پاس ۵ ٹافیاں ہیں۔ میں نے ۲ بہن کو دیں۔ اب {{۳}} ٹافیاں ہیں۔']));
 mo(50,'میرے جملے',
  WR('اور جملے لکھیں۔',['مجھے ______________ پسند ہے۔','میرا دوست ______________ ہے۔']),
  NO('یاد رکھیں: جملہ دائیں طرف سے لکھیں اور آخر میں ختمہ (۔) لگائیں۔'));
 addPages(S,'آسان جملے',[
  pg('آسان مشق ★: آسان جملے|Simple Sentences Warm-up ★','بڑے کے ساتھ جملہ پڑھیں۔ ہر لفظ پر انگلی رکھیں۔','Read and finish very short sentences with pictures, with help.',
   CN(['red-apple'],'لفظ مل کر جملہ بناتے ہیں: یہ سیب ہے۔ جملے کے آخر میں (۔) لگاتے ہیں۔','جملہ'),
   BK(['سیب','بلی','پتنگ']),
   FP('الف۔ تصویر دیکھیں۔ جملہ مکمل کریں۔',[['red-apple','یہ {{سیب}} ہے۔'],['cat','یہ {{بلی}} ہے۔'],['kite','یہ {{پتنگ}} ہے۔']],3),
   CH('ب۔ ہے یا ہیں؟',[['یہ بلی ___۔',0],['یہ بلیاں ___۔',1]],HH),
   TR('ج۔ جملے پر لکھیں۔',['یہ سیب ہے۔'],2)),
  pg('مشکل مشق ★★★: آسان جملے|Simple Sentences Challenge ★★★','غور سے پڑھیں۔ غلطی ڈھونڈیں اور جملے بنائیں۔','Spot wrong sentences, fix mistakes and build sentences from jumbled words.',
   CH('الف۔ جملہ صحیح ہے یا غلط؟',[['یہ بکریاں ہے۔',1],['یہ کتابیں ہیں۔',0],['آگ ٹھنڈی ہے۔',1],['دودھ سفید ہے۔',0]],SG),
   F('ب۔ غلطی ٹھیک کریں۔ صحیح لفظ لکھیں۔',['یہ کتابیں ہے۔ {{ہیں}}','برف گرم ہے۔ {{ٹھنڈی}}','مچھلی اڑتی ہے۔ {{تیرتی}}'],1,1),
   F('ج۔ لفظ ترتیب سے لکھ کر جملہ بنائیں۔',['ہیں / بکریاں / یہ = {{یہ بکریاں ہیں۔}}','ہے / میٹھا / آم = {{آم میٹھا ہے۔}}'],1,1)),
  pg('جانچ: آسان جملے (۱)|Topic Test: Simple Sentences (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check what a sentence is, picture sentences and ہے or ہیں.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ جملہ ہے یا نہیں؟ (۴ نمبر)',[['یہ گھر ہے۔',0],['گھر',1],['پھول لال ہے۔',0],['لال پھول',1]],['جملہ ہے','جملہ نہیں']),
   BK(['کتا','گھر','سورج','مچھلی']),
   FP('۲۔ تصویر دیکھیں۔ جملہ مکمل کریں۔ (۴ نمبر)',[['dog','یہ {{کتا}} ہے۔'],['house','یہ {{گھر}} ہے۔'],['sun','یہ {{سورج}} ہے۔'],['fish','یہ {{مچھلی}} ہے۔']],2)),
  pg('جانچ: آسان جملے (۲)|Topic Test: Simple Sentences (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check describing words and building sentences.',
   F('۳۔ ہے یا ہیں لکھیں۔ (۴ نمبر)',['یہ گائے {{ہے}}۔','یہ کرسیاں {{ہیں}}۔','یہ قلم {{ہے}}۔','یہ انڈے {{ہیں}}۔'],2,1),
   BK(['سفید','گرم','میٹھی','ہرا']),
   F('۴۔ صحیح لفظ لکھیں۔ (۴ نمبر)',['دودھ {{سفید}} ہے۔','آگ {{گرم}} ہے۔','چینی {{میٹھی}} ہے۔','طوطا {{ہرا}} ہے۔'],2,1),
   F('۵۔ لفظ ترتیب سے لکھ کر جملہ بنائیں۔ (۴ نمبر، ہر جملہ ۲)',['ہے / گھر / یہ = {{یہ گھر ہے۔}}','ہے / دوڑتا / گھوڑا = {{گھوڑا دوڑتا ہے۔}}'],1,1),
   HOW),
  pg('الفاظ کی تختی: آسان جملے|Word Mat: Simple Sentences','یہ تختی سامنے رکھیں۔ جملے بنانے والے لفظ پڑھیں۔','Know sentence words, ہے and ہیں, and describing words.',
   NO('<span style="font-size:26px">یہ · وہ · ہے · ہیں · میرا · میری</span>'),
   CN(['goat','goat'],'یہ بکری ہے۔ (ایک) &nbsp; یہ بکریاں ہیں۔ (بہت)','ہے اور ہیں'),
   NO('<b>کیسا ہے؟</b><br>لال · سفید · ہرا · نیلا · بڑا · چھوٹا<br>گرم · ٹھنڈا · میٹھا'),
   CN(['red-apple','ice'],'سیب لال ہے۔ برف ٹھنڈی ہے۔','نمونے کے جملے'),
   NO('<b>جملہ کیسے لکھیں؟</b><br>دائیں طرف سے شروع کریں۔ آخر میں ختمہ (۔) لگائیں۔'),
   BK(['جملہ','لفظ','ختمہ','ہے','ہیں']))]);
});

/* D48: KG Urdu topics 13 to 15 (رنگ اور شکلیں، نظم: سردی، مختصر کہانی اور سوالات).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic. All exercises original. */
DEPTH.push(({addPages})=>{const S='kg-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});
 const PICS=(h,imgs,items)=>({t:'choice',h,img:imgs,items});
 const SG=['صحیح','غلط'],SH=['دائرہ','چوکور','تکون'],WS=['سردی','گرمی'],FE=['اداس','خوش'];

 /* ---- Topic 13: رنگ اور شکلیں ---- */
 mo(51,'رنگ',
  CH('صحیح رنگ چنیں۔',[['ٹماٹر کا رنگ',['لال','نیلا'],0],['کیلے کا رنگ',['ہرا','پیلا'],1],['آسمان کا رنگ',['نیلا','لال'],0],['پتے کا رنگ',['پیلا','ہرا'],1]]));
 mo(52,'اور رنگ',
  BK(['کالا','سفید','نارنجی','جامنی']),
  F('خالی جگہ میں رنگ لکھیں۔',['کوا {{کالا}} ہوتا ہے۔','دودھ {{سفید}} ہوتا ہے۔','مالٹا {{نارنجی}} ہوتا ہے۔','بینگن {{جامنی}} ہوتا ہے۔'],1,1),
  TR('رنگ کے نام پر لکھیں۔',['کالا'],3));
 mo(53,'معنی ملائیں',
  MA('اور ملائیں۔',['سفید','نارنجی','جامنی','بھورا'],['white','orange','purple','brown']),
  CH('صحیح انگریزی نام چنیں۔',[['نیلا',['blue','red'],0],['ہرا',['yellow','green'],1],['سفید',['white','black'],0],]));
 mo(54,'کس رنگ کا؟',
  PICS('اور تصویریں۔ صحیح رنگ چنیں۔',['tomato','sun','snowflake','eggplant'],[['ٹماٹر',['لال','ہرا'],0],['سورج',['کالا','پیلا'],1],['برف',['سفید','کالی'],0],['بینگن',['نارنجی','جامنی'],1]]),
  NO('<b>دیکھیں</b>: کچھ رنگ چیز کے ساتھ بدلتے ہیں: ہرا پتا، ہری گھاس۔ پیلا سورج، پیلی گیند۔'));
 mo(55,'شکلیں',
  CP('تصویر دیکھیں۔ کون سی شکل ہے؟',[['soccer-ball','گیند',0],['framed-picture','تصویر کا فریم',1],['triangular-flag','جھنڈی',2],['coin','سکہ',0]],SH));
 mo(56,'شکلیں بنائیں',
  BK(['دائرہ','چوکور','تکون']),
  F('شکل کا نام لکھیں۔',['گول شکل: {{دائرہ}}','چار کونے: {{چوکور}}','تین کونے: {{تکون}}'],1,1));
 mo(57,'جملے پورے کریں',
  BK(['لال','کالا','جامنی','نارنجی']),
  F('اور جملے۔',['ٹماٹر {{لال}} ہے۔','کوا {{کالا}} ہے۔','بینگن {{جامنی}} ہے۔','گاجر {{نارنجی}} ہے۔'],2,1),
  CH('صحیح رنگ چنیں۔',[['دودھ ___ ہے۔',['سفید','کالا'],0],['طوطا ___ ہے۔',['نیلا','ہرا'],1],['کیلا ___ ہے۔',['پیلا','جامنی'],0],['رات کا آسمان ___ ہے۔',['پیلا','کالا'],1]]));
 mo(58,'رنگ یا شکل؟',
  SO('اور لفظ۔',['رنگ','شکل'],['ہرا','پیلا','دائرہ','جامنی','تکون','بھورا'],[0,0,1,0,1,0]),
  NO('یاد رکھیں: لال، پیلا، نیلا رنگ ہیں۔ دائرہ، چوکور، تکون شکلیں ہیں۔'));
 mo(59,'گنتی',
  CN(['red-circle','red-circle','blue-circle'],'۲ لال دائرے اور ۱ نیلا دائرہ۔ کل ۳ دائرے۔','گنیں'),
  WP('اور سوال۔',['ڈبے میں ۲ ہرے اور ۲ پیلے رنگ ہیں۔ کل {{۴}} رنگ ہیں۔','۲ تکون ہیں۔ ہر تکون کے ۳ کونے ہیں۔ کل {{۶}} کونے ہیں۔','سارہ کے پاس ۵ لال غبارے تھے۔ ۲ پھٹ گئے۔ اب {{۳}} غبارے ہیں۔','میز پر ۳ نیلی اور ۳ لال کتابیں ہیں۔ کل {{۶}} کتابیں ہیں۔']));
 mo(60,'میری تصویر',
  WR('اپنی تصویر کے بارے میں لکھیں۔',['میری تصویر میں ______ دائرے ہیں۔','میری تصویر میں ______ تکون ہیں۔','میں نے ______________ رنگ بھرا۔']),
  NO('بڑوں کو اپنی تصویر دکھائیں اور ہر شکل اور رنگ کا نام بتائیں۔'));
 addPages(S,'رنگ اور شکلیں',[
  pg('آسان مشق ★: رنگ اور شکلیں|Colours and Shapes Warm-up ★','بڑے کے ساتھ رنگ اور شکلوں کے نام بولیں۔ پھر لکھیں۔','Name four colours and three shapes, with help.',
   CN(['red-circle','yellow-circle','blue-circle','green-circle'],'لال، پیلا، نیلا، ہرا۔ ہر روز گھر میں یہ رنگ ڈھونڈیں۔','چار رنگ'),
   PICS('الف۔ رنگ کا صحیح نام چنیں۔',['red-circle','yellow-circle','blue-circle','green-circle'],[['',['لال','نیلا'],0],['',['ہرا','پیلا'],1],['',['نیلا','لال'],0],['',['پیلا','ہرا'],1]]),
   CP('ب۔ کون سی شکل ہے؟',[['coin','سکہ',0],['window','کھڑکی',1],['triangular-flag','جھنڈی',2]],SH)),
  pg('مشکل مشق ★★★: رنگ اور شکلیں|Colours and Shapes Challenge ★★★','غور سے سوچیں۔ غلطی ڈھونڈیں اور کونے گنیں۔','Check facts, spot mistakes and count corners.',
   CH('الف۔ صحیح یا غلط؟',[['کوا سفید ہوتا ہے۔',1],['برف سفید ہوتی ہے۔',0],['چوکور کے تین کونے ہوتے ہیں۔',1],['سکہ دائرہ ہے۔',0]],SG),
   F('ب۔ غلطی ٹھیک کریں۔ صحیح رنگ لکھیں۔',['گھاس نیلی ہے۔ {{ہری}}','کیلا کالا ہے۔ {{پیلا}}','دودھ لال ہے۔ {{سفید}}'],1,1),
   WP('ج۔ کونے گنیں۔',['۲ چوکور کے کل {{۸}} کونے ہیں۔','۱ تکون اور ۱ چوکور کے کل {{۷}} کونے ہیں۔','۳ دائروں کے کل {{۰}} کونے ہیں۔'])),
  pg('جانچ: رنگ اور شکلیں (۱)|Topic Test: Colours and Shapes (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check colour names, their English words and colours of things.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   BK(['لال','پیلا','نیلا','ہرا']),
   FP('۱۔ رنگ کا نام لکھیں۔ (۴ نمبر)',[['red-circle','{{لال}}'],['yellow-circle','{{پیلا}}'],['blue-circle','{{نیلا}}'],['green-circle','{{ہرا}}']],2),
   MA('۲۔ ملائیں۔ (۴ نمبر)',['کالا','سفید','نارنجی','جامنی'],['black','white','orange','purple']),
   CH('۳۔ صحیح رنگ چنیں۔ (۲ نمبر)',[['کیلا',['پیلا','نیلا'],0],['کوا',['سفید','کالا'],1]])),
  pg('جانچ: رنگ اور شکلیں (۲)|Topic Test: Colours and Shapes (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check shape names, sorting and colour sentences.',
   CP('۴۔ کون سی شکل ہے؟ (۴ نمبر)',[['coin','سکہ',0],['window','کھڑکی',1],['pizza','پیزا کا ٹکڑا',2],['soccer-ball','گیند',0]],SH),
   BK(['نیلا','ہری','سفید','پیلا']),
   F('۵۔ خالی جگہ میں رنگ لکھیں۔ (۴ نمبر)',['آسمان {{نیلا}} ہے۔','گھاس {{ہری}} ہے۔','برف {{سفید}} ہے۔','سورج {{پیلا}} ہے۔'],2,1),
   NO('یاد رکھیں: تکون کے ۳ کونے، چوکور کے ۴ کونے، دائرے کا کوئی کونا نہیں۔'),
   HOW),
  pg('الفاظ کی تختی: رنگ اور شکلیں|Word Mat: Colours and Shapes','یہ تختی سامنے رکھیں۔ رنگ اور شکلوں کے نام پڑھیں۔','Know nine colour words and three shape words in Urdu.',
   NO('<span style="font-size:24px">لال (red) · پیلا (yellow) · نیلا (blue)<br>ہرا (green) · کالا (black) · سفید (white)<br>نارنجی (orange) · جامنی (purple) · بھورا (brown)</span>'),
   CN(['red-circle','yellow-circle','blue-circle','green-circle','orange-circle'],'لال، پیلا، نیلا، ہرا، نارنجی۔','رنگ'),
   CN(['blue-circle','yellow-square','triangular-flag'],'دائرہ گول ہے۔ چوکور کے ۴ کونے ہیں۔ تکون کے ۳ کونے ہیں۔','شکلیں'),
   NO('<b>دیکھیں</b><br>ہرا پتا، ہری گھاس۔ نیلا آسمان، نیلی گیند۔ کالا کوا، کالی بلی۔'),
   BK(['رنگ','شکل','کونا','دائرہ','چوکور','تکون']))]);

 /* ---- Topic 14: نظم: سردی ---- */
 mo(61,'نظم پڑھیں',
  CH('اور سوال۔',[['ہم سر پر کیا پہنتے ہیں؟',['ٹوپی','موزے'],0],['ہم کیا کھاتے ہیں؟',['آم','مونگ پھلی'],1],['رات کو ہم کیا اوڑھتے ہیں؟',['رضائی','کوٹ'],0]]));
 mo(62,'مشکل الفاظ',
  BK(['رضائی','گُڑ','دھوپ','موزے']),
  F('صحیح لفظ لکھیں۔',['رات کو ہم {{رضائی}} اوڑھتے ہیں۔','{{گُڑ}} میٹھا ہوتا ہے۔','ہم {{دھوپ}} میں بیٹھتے ہیں۔','ہم پاؤں میں {{موزے}} پہنتے ہیں۔'],1,1));
 mo(63,'ہم قافیہ الفاظ',
  MA('ہم قافیہ لفظ ملائیں۔',['دال','گول','آم','چور'],['بال','ڈھول','کام','مور']),
  NO('یاد رکھیں: ہم قافیہ لفظوں کا آخر ایک جیسا بولتا ہے: آئی، لائی، رضائی۔'));
 mo(64,'نظم پوری کریں',
  BK(['آئی','گُڑ','ٹوپی','بچا لو']),
  F('اور سطریں۔',['سردی {{آئی}}، سردی آئی','مونگ پھلی اور {{گُڑ}} بھی کھاؤ','{{ٹوپی}}، موزے، کوٹ نکالو','سردی سے خود کو {{بچا لو}}'],1,1));
 mo(65,'تصویر اور لفظ',
  BK(['دستانے','مفلر','چائے','دھوپ']),
  FP('اور تصویریں۔ سردی کی چیزوں کے نام لکھیں۔',[['gloves','{{دستانے}}'],['scarf','{{مفلر}}'],['hot-beverage','{{چائے}}'],['sun','{{دھوپ}}']],2),
  NAMES('تصویر کا صحیح نام چنیں۔',['coat','socks'],[[['کوٹ','ٹوپی'],0],[['دستانے','موزے'],1]]));
 mo(66,'سوال و جواب',
  CH('اور سوال۔',[['نظم کس موسم کے بارے میں ہے؟',['سردی','گرمی'],0],['ہم کوٹ کب پہنتے ہیں؟',['سردی میں','گرمی میں'],0],['ہم دن میں کہاں بیٹھتے ہیں؟',['بارش میں','دھوپ میں'],1],['گُڑ کیسا ہوتا ہے؟',['کڑوا','میٹھا'],1]]),
  WR('جواب لکھیں۔',['سردی میں میں __________ پہنتا ہوں۔','رات کو میں __________ اوڑھتا ہوں۔']));
 mo(67,'سردی یا گرمی؟',
  CP('تصویر دیکھیں۔ سردی یا گرمی؟',[['snowman','برف کا پتلا',0],['watermelon','تربوز',1],['gloves','دستانے',0],['scarf','مفلر',0]],WS),
  CH('صحیح یا غلط؟',[['سردی میں ہوا ٹھنڈی ہوتی ہے۔',0],['گرمی میں ہم رضائی اوڑھتے ہیں۔',1]],SG));
 mo(68,'ترتیب',
  CH('پہلے کیا آتا ہے؟',[['',['صبح','رات'],0],['',['شام','دوپہر'],1],['',['رات','شام'],1]]),
  F('دن کے حصے ترتیب سے لکھیں۔',['صبح، {{دوپہر}}، شام، {{رات}}'],1,1));
 mo(69,'گنتی',
  CN(['socks','socks'],'موزے جوڑے میں آتے ہیں۔ ایک جوڑا = ۲ موزے۔','جوڑا'),
  WP('اور سوال۔',['ابو کے پاس ۲ جوڑے موزے ہیں۔ کل {{۴}} موزے ہیں۔','امی نے ۴ کپ چائے بنائی۔ ۱ کپ ٹھنڈا ہو گیا۔ اب {{۳}} گرم کپ ہیں۔','الماری میں ۳ ٹوپیاں اور ۳ مفلر ہیں۔ کل {{۶}} چیزیں ہیں۔']));
 mo(70,'میری سردی',
  WR('اور لکھیں۔',['سردی میں میں __________ کھاتا ہوں۔','سردی میں میں __________ پہنتا ہوں۔','سردی کی ایک اچھی چیز: __________']),
  NO('ٹوپی · کوٹ · رضائی'));
 addPages(S,'نظم: سردی',[
  pg('آسان مشق ★: نظم سردی|Winter Poem Warm-up ★','بڑے کے ساتھ نظم کی پہلی دو سطریں پڑھیں۔ پھر لکھیں۔','Read two lines of the poem and name winter things, with help.',
   PA('سردی آئی، سردی آئی\nٹھنڈی ٹھنڈی ہوا بھی لائی'),
   BK(['ٹوپی','کوٹ','موزے']),
   FP('الف۔ تصویر دیکھیں۔ نام لکھیں۔',[['billed-cap','{{ٹوپی}}'],['coat','{{کوٹ}}'],['socks','{{موزے}}']],3),
   CH('ب۔ سردی میں ہوا کیسی ہوتی ہے؟',[['',['ٹھنڈی','گرم'],0]]),
   TR('ج۔ لفظوں پر لکھیں۔',['سردی','ہوا'],3)),
  pg('مشکل مشق ★★★: نظم سردی|Winter Poem Challenge ★★★','غور سے سوچیں۔ ہم قافیہ لفظ ڈھونڈیں اور غلطی ٹھیک کریں۔','Find rhymes, the odd word out and mistakes about winter.',
   CH('الف۔ کون سا لفظ باقی سے الگ ہے؟',[['',['کوٹ','مفلر','تربوز'],2],['',['رضائی','پنکھا','دستانے'],1],['',['آئی','لائی','موزے'],2]]),
   F('ب۔ غلطی ٹھیک کریں۔ صحیح لفظ لکھیں۔',['سردی میں ہوا گرم ہوتی ہے۔ {{ٹھنڈی}}','گُڑ کڑوا ہوتا ہے۔ {{میٹھا}}','رات کو ہم ٹوپی اوڑھتے ہیں۔ {{رضائی}}'],1,1),
   F('ج۔ ہم قافیہ لفظ لکھیں۔',['آئی ۔ {{لائی}}','کھاؤ ۔ {{گاؤ}}'],2,1),
   WR('د۔ نظم کی ایک سطر یاد سے لکھیں۔',['__________________________'])),
  pg('جانچ: نظم سردی (۱)|Topic Test: Winter Poem (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check new words, poem lines and picture names.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   MA('۱۔ ملائیں۔ (۴ نمبر)',['رضائی','گُڑ','دھوپ','موزے'],['quilt','jaggery','sunshine','socks']),
   BK(['ہوا','کوٹ','دھوپ','رضائی']),
   F('۲۔ نظم پوری کریں۔ (۴ نمبر)',['ٹھنڈی ٹھنڈی {{ہوا}} بھی لائی','ٹوپی، موزے، {{کوٹ}} نکالو','{{دھوپ}} میں بیٹھ کے گانا گاؤ','رات کو اوڑھو نرم {{رضائی}}'],2,1),
   FP('۳۔ نام لکھیں۔ (۴ نمبر)',[['billed-cap','{{ٹوپی}}'],['socks','{{موزے}}'],['coat','{{کوٹ}}'],['peanuts','{{مونگ پھلی}}']],2)),
  pg('جانچ: نظم سردی (۲)|Topic Test: Winter Poem (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check rhymes, questions and sorting winter and summer things.',
   CH('۴۔ صحیح جواب چنیں۔ (۴ نمبر)',[['آئی کا ہم قافیہ',['لائی','ٹوپی'],0],['کھاؤ کا ہم قافیہ',['کوٹ','گاؤ'],1],['رات کو ہم کیا اوڑھتے ہیں؟',['رضائی','ٹوپی'],0],['نظم میں کون سی چیز میٹھی ہے؟',['کوٹ','گُڑ'],1]]),
   CH('۵۔ سردی یا گرمی؟ (۴ نمبر)',[['رضائی',0],['پنکھا',1],['کوٹ',0],['تربوز',1]],WS),
   HOW),
  pg('الفاظ کی تختی: نظم سردی|Word Mat: Winter Poem','یہ تختی سامنے رکھیں۔ نظم اور نئے لفظ پڑھیں۔','Know the poem, its new words and its rhymes.',
   PA('سردی آئی، سردی آئی\nٹھنڈی ٹھنڈی ہوا بھی لائی\nٹوپی، موزے، کوٹ نکالو\nسردی سے خود کو بچا لو'),
   NO('<span style="font-size:22px">رضائی (quilt) · گُڑ (jaggery) · دھوپ (sunshine)<br>موزے (socks) · ٹوپی (cap) · کوٹ (coat)</span>'),
   CN(['coat','gloves','scarf','peanuts'],'کوٹ، دستانے، مفلر، مونگ پھلی: سردی کی چیزیں۔','سردی'),
   NO('<b>ہم قافیہ</b><br>آئی، لائی، رضائی · کھاؤ، گاؤ · نکالو، بچا لو'),
   BK(['نظم','سطر','ہم قافیہ','سردی']))]);

 /* ---- Topic 15: مختصر کہانی اور سوالات ---- */
 mo(71,'کہانی پڑھیں',
  CH('اور سوال۔',[['طوطا کس کا تھا؟',['علی کا','سارہ کا'],0],['مٹھو روز صبح کیا بولتا تھا؟',['علی! علی!','شکریہ!'],0],['مٹھو کہاں ملا؟',['چھت پر','آم کے پیڑ پر'],1],['علی نے مٹھو کو کیا دکھائی؟',['ہری مرچ','روٹی'],0]]),
  F('کہانی سے لفظ لکھیں۔',['ایک دن {{پنجرہ}} کھلا رہ گیا۔','علی بہت {{اداس}} ہوا۔'],1,1));
 mo(72,'نئے الفاظ',
  BK(['طوطا','پنجرہ','پیڑ','اداس']),
  F('صحیح لفظ لکھیں۔',['{{طوطا}} ہرا ہوتا ہے۔','یہ طوطے کا {{پنجرہ}} ہے۔','{{پیڑ}} پر آم لگے ہیں۔','مٹھو اڑ گیا تو علی {{اداس}} ہوا۔'],1,1),
  CH('صحیح معنی چنیں۔',[['طوطا',['parrot','crow'],0],['پیڑ',['leaf','tree'],1]]));
 mo(73,'خالی جگہ پُر کریں',
  BK(['ہرا','علی','اداس','خوش']),
  F('اور جملے۔',['طوطا {{ہرا}} تھا۔','مٹھو روز بولتا: {{علی}}! علی!','مٹھو اڑ گیا تو علی {{اداس}} ہوا۔','مٹھو واپس آیا تو علی {{خوش}} ہوا۔'],1,1));
 mo(74,'صحیح یا غلط؟',
  CH('اور جملے۔',[['طوطے کا رنگ لال تھا۔',1],['علی نے مٹھو کو ہری مرچ دکھائی۔',0],['مٹھو واپس آ گیا۔',0],['مٹھو کا نام موتی تھا۔',1],['مٹھو شام کو ملا۔',0]],SG),
  F('غلط جملہ ٹھیک کریں۔',['طوطے کا رنگ لال تھا۔ ← طوطے کا رنگ {{ہرا}} تھا۔','مٹھو کا نام موتی تھا۔ ← مٹھو کا نام {{مٹھو}} تھا۔'],1,1));
 mo(75,'ترتیب',
  CH('پہلے کیا ہوا؟',[['',['مٹھو اڑ گیا۔','مٹھو واپس آ گیا۔'],0],['',['علی نے مٹھو کو پیڑ پر دیکھا۔','پنجرہ کھلا رہ گیا۔'],1],['',['علی اداس ہوا۔','علی نے مرچ دکھائی۔'],0]]),
  F('۱ سے ۳ نمبر لکھیں۔',['{{۲}} مٹھو اڑ گیا۔','{{۳}} مٹھو واپس آ گیا۔','{{۱}} پنجرہ کھلا رہ گیا۔'],1,1));
 mo(76,'تصویر اور لفظ',
  NAMES('تصویر کا صحیح نام چنیں۔',['parrot','mango','cat','glass-of-milk'],[[['طوطا','کوا'],0],[['سیب','آم'],1],[['بلی','کتا'],0],[['پانی','دودھ'],1]]),
  TR('لفظ پر لکھیں۔',['طوطا'],3));
 mo(77,'علی کیسا محسوس کرتا ہے؟',
  CH('آپ کیسا محسوس کریں گے؟',[['میری گیند گم ہو گئی۔',0],['امی نے مجھے نئی کتاب دی۔',1],['میرا دوست بیمار ہے۔',0],['آج میری سالگرہ ہے۔',1]],FE),
  BK(['اداس','خوش']),
  F('خالی جگہ میں لکھیں۔',['مٹھو اڑ گیا۔ علی {{اداس}} تھا۔','مٹھو نے شکریہ کہا۔ سب {{خوش}} تھے۔'],1,1));
 mo(78,'دوسری کہانی',
  CH('اور سوال۔',[['دودھ کس نے گرایا؟',['موتی نے','سارہ نے'],0],['فرش کس نے صاف کیا؟',['موتی نے','سارہ نے'],1]]),
  BK(['سفید','پیالہ','صاف']),
  F('خالی جگہ پُر کریں۔',['موتی {{سفید}} ہے۔','موتی نے دودھ کا {{پیالہ}} گرا دیا۔','سارہ نے فرش {{صاف}} کیا۔'],1,1));
 mo(79,'گنتی',
  CN(['parrot','parrot','mango'],'پڑھیں، گنیں، پھر جواب لکھیں۔','کہانی کی گنتی'),
  WP('اور سوال۔',['پنجرے میں ۲ طوطے تھے۔ ۱ اڑ گیا۔ اب {{۱}} طوطا ہے۔','سارہ نے موتی کو ۳ پیالے دودھ دیا اور پھر ۲ اور۔ کل {{۵}} پیالے۔','پیڑ پر ۵ آم تھے۔ ۳ اور لگ گئے۔ اب {{۸}} آم ہیں۔']));
 mo(80,'میری کہانی',
  WR('اور لکھیں۔',['کہانی میں __________ اڑ گیا۔','آخر میں علی __________ ہوا۔','مجھے __________ کی کہانی اچھی لگی۔']),
  NO('پہلے · پھر · آخر میں'));
 addPages(S,'مختصر کہانی اور سوالات',[
  pg('آسان مشق ★: مختصر کہانی|Short Story Warm-up ★','بڑے کے ساتھ چھوٹی کہانی پڑھیں۔ ہر لفظ پر انگلی رکھیں۔','Read a very short story and answer with help.',
   PA('احمد کے پاس ایک لال گیند ہے۔ وہ باغ میں گیند سے کھیلتا ہے۔ احمد خوش ہے۔'),
   CH('الف۔ صحیح جواب چنیں۔',[['گیند کس کی ہے؟',['احمد کی','علی کی'],0],['گیند کا رنگ کیا ہے؟',['نیلا','لال'],1],['احمد کہاں کھیلتا ہے؟',['باغ میں','گھر میں'],0]]),
   BK(['گیند','خوش']),
   F('ب۔ خالی جگہ پُر کریں۔',['احمد کی {{گیند}} لال ہے۔','احمد {{خوش}} ہے۔'],1,1),
   TR('ج۔ لفظ پر لکھیں۔',['گیند'],3)),
  pg('مشکل مشق ★★★: مختصر کہانی|Short Story Challenge ★★★','غور سے پڑھیں۔ سوچ کر جواب دیں۔','Read a new story, answer why questions and put events in order.',
   PA('ہما نے گملے میں ایک بیج بویا۔ وہ روز اسے پانی دیتی تھی۔ کچھ دن بعد ایک ننھا پودا نکلا۔ پھر اس پر ایک پیلا پھول کھلا۔ ہما بہت خوش ہوئی۔'),
   CH('الف۔ سوچ کر جواب چنیں۔',[['پودا کیوں اُگا؟',['ہما روز پانی دیتی تھی','ہما سو گئی'],0],['پھول کا رنگ کیا تھا؟',['پیلا','لال'],0],['ہما کیوں خوش ہوئی؟',['پھول کھلا','بارش ہوئی'],0]]),
   F('ب۔ ۱ سے ۴ نمبر لکھیں۔',['{{۳}} ننھا پودا نکلا۔','{{۱}} ہما نے بیج بویا۔','{{۴}} پیلا پھول کھلا۔','{{۲}} ہما روز پانی دیتی تھی۔'],2,1),
   WR('ج۔ کہانی کا نیا نام لکھیں۔',['__________________']),
   NO('یاد رکھیں: پودے کو پانی، دھوپ اور ہوا چاہیے۔')),
  pg('جانچ: مختصر کہانی (۱)|Topic Test: Short Story (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check reading the Mithu story and its new words.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   PA('علی کے پاس ایک ہرا طوطا تھا۔ اس کا نام مٹھو تھا۔ ایک دن پنجرہ کھلا رہ گیا اور مٹھو اڑ گیا۔ شام کو مٹھو آم کے پیڑ پر ملا اور واپس آ گیا۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['طوطے کا نام کیا تھا؟',['مٹھو','موتی'],0],['طوطے کا رنگ کیا تھا؟',['لال','ہرا'],1],['مٹھو کیوں اڑ گیا؟',['پنجرہ کھلا تھا','بارش تھی'],0],['مٹھو کہاں ملا؟',['چھت پر','آم کے پیڑ پر'],1]]),
   MA('۲۔ ملائیں۔ (۴ نمبر)',['طوطا','پنجرہ','پیڑ','اداس'],['parrot','cage','tree','sad'])),
  pg('جانچ: مختصر کہانی (۲)|Topic Test: Short Story (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check true or false, story order and feelings.',
   CH('۳۔ صحیح یا غلط؟ (۴ نمبر)',[['مٹھو امرود کے پیڑ پر تھا۔',1],['علی نے مٹھو کو ہری مرچ دکھائی۔',0],['مٹھو واپس آ گیا۔',0],['علی کے پاس بلی تھی۔',1]],SG),
   F('۴۔ ۱ سے ۴ نمبر لکھیں۔ (۴ نمبر)',['{{۲}} مٹھو اڑ گیا۔','{{۴}} مٹھو واپس آ گیا۔','{{۱}} پنجرہ کھلا رہ گیا۔','{{۳}} مٹھو پیڑ پر ملا۔'],2,1),
   CH('۵۔ علی کیسا تھا؟ (۲ نمبر)',[['مٹھو اڑ گیا۔',0],['مٹھو واپس آ گیا۔',1]],FE),
   HOW),
  pg('الفاظ کی تختی: مختصر کہانی|Word Mat: Short Story','یہ تختی سامنے رکھیں۔ کہانی کے لفظ اور سوال پڑھیں۔','Know story words, question words and feeling words.',
   NO('<span style="font-size:24px">طوطا (parrot) · پنجرہ (cage) · پیڑ (tree)<br>اداس (sad) · خوش (happy) · مرچ (chilli)</span>'),
   CN(['parrot','mango','hot-pepper','deciduous-tree'],'طوطا، آم، مرچ، پیڑ: مٹھو کی کہانی کے لفظ۔','کہانی کے لفظ'),
   NO('<b>سوال کے لفظ</b><br>کون؟ · کیا؟ · کہاں؟ · کب؟ · کیوں؟'),
   CN(['crying-face','smiling-face'],'مٹھو اڑ گیا: علی اداس۔ مٹھو واپس آیا: علی خوش۔','احساس'),
   NO('<b>کہانی کی ترتیب</b><br>پہلے · پھر · آخر میں'),
   BK(['کہانی','سوال','جواب','پہلے','آخر']))]);
});

/* D77: KG General Knowledge topics 1 to 4 (Seasons and weather; Plants; Community helpers; Healthy habits and safety).
   Same method as D73: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='kg-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SW=['summer','winter'],FV=['fruit','vegetable'],SF=['safe','not safe'],SN=['spring','summer','autumn','winter'];

 /* ---- Topic 1: Seasons and weather ---- */
 mo(1,'Four Seasons',
  CN(['blossom','sun','fallen-leaf','snowflake'],'A year has four seasons: spring, summer, autumn and winter. In spring flowers bloom. Summer is hot. In autumn leaves fall. Winter is cold. In Pakistan the monsoon brings heavy rain in summer.','The four seasons'),
  CP('Which season is it? Circle.',[['blossom','flowers bloom',0],['sun','very hot days',1],['fallen-leaf','leaves fall',2],['snowflake','cold and snowy',3]],SN));
 mo(2,'What to Wear?',
  CN(['t-shirt','billed-cap','coat','scarf'],'In summer we wear light cotton clothes and a cap to stay cool. In winter we wear a sweater, a coat and a scarf to stay warm.','Dress for the weather'),
  CP('Summer or winter? Circle.',[['shorts','shorts',0],['gloves','gloves',1],['sunglasses','sunglasses',0],['socks','woolly socks',1],['thong-sandal','sandals',0],['scarf','scarf',1]],SW),
  F('Write.',['On a rainy day I take an {{umbrella}}.'],1));
 mo(3,'The Weather Today',
  CP('What is the weather like? Circle.',[['sun','sun',0],['cloud-with-rain','rain',1],['cloud','clouds',2],['wind-face','wind',3]],['sunny','rainy','cloudy','windy']),
  WP('Listen and count.',['It was sunny on 4 days and rainy on 3 days. That is {{7}} days.']));
 addPages(S,'Seasons and weather',[
  pg('Seasons Warm-up ★','Start here if season words are new. Look out of the window together and talk about the weather.','Name the seasons and the weather with help.',
   CN(['sun','cloud-with-rain','snowflake'],'sunny · rainy · snowy','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['sun','{{s}}un'],['cloud','{{c}}loud'],['umbrella','{{u}}mbrella'],['coat','{{c}}oat']],2),
   MA('B. Draw a line.',['sun','rain','snow'],['sunglasses','umbrella','coat']),
   CP('C. Hot or cold? Circle.',[['sun','summer sun',0],['snowman','snowman',1],['soft-ice-cream','ice cream',1],['hot-beverage','hot tea',0]],['hot','cold'])),
  pg('Seasons Challenge ★★★','A grown-up reads each question. Think carefully.','Order the seasons, match clothes to weather and spot the odd one out.',
   CH('A. Which one does not belong? Circle it.',[['winter',['coat','scarf','sandals'],2],['summer',['fan','ice lolly','quilt'],2],['rain',['umbrella','sunglasses','raincoat'],1]]),
   CH('B. Which season comes next? Circle.',[['spring, summer, ...',['autumn','spring'],0],['autumn, winter, ...',['spring','summer'],0],['winter, spring, ...',['summer','winter'],0]]),
   CH('C. True or false? Circle.',[['Leaves fall in autumn.',0],['We wear gloves in summer.',1],['Clouds bring rain.',0],['The monsoon brings heavy rain.',0],['Snow is hot.',1]],TF),
   CH('D. What am I? Circle.',[['I am bright and hot. I shine in the day.',['the sun','the moon'],0],['I keep you dry in the rain.',['an umbrella','a cap'],0],['I am white and cold. I fall in the mountains.',['snow','sand'],0]])),
  pg('Topic Test: Seasons and Weather (1)','A grown-up reads each question and marks the test out of 20.','Check the four seasons and dressing for the weather.',
   SC(20,10,16),
   MA('1. Draw a line. (4 marks)',['spring','summer','autumn','winter'],['flowers bloom','hot days','leaves fall','cold days']),
   CP('2. Summer or winter? Circle. (6 marks)',[['coat','coat',1],['sunglasses','sunglasses',0],['gloves','gloves',1],['shorts','shorts',0],['scarf','scarf',1],['soft-ice-cream','ice cream',0]],SW)),
  pg('Topic Test: Seasons and Weather (2)','Add up your marks from both pages.','Check weather words and what we need for each weather.',
   CH('3. Circle the right word. (5 marks)',[['When it rains we use an ...',['umbrella','ice cream'],0],['When it is sunny it is ...',['hot','wet'],0],['Snow falls in ...',['winter','summer'],0],['Clouds bring ...',['rain','sand'],0],['Leaves fall in ...',['autumn','spring'],0]]),
   CH('4. True or false? Circle. (3 marks)',[['A year has four seasons.',0],['We drink hot soup in summer.',1],['Flowers bloom in spring.',0]],TF),
   DR('5. Draw your favourite season. (2 marks)',140),
   HOW),
  pg('Word Mat: Seasons and Weather','Keep this mat on the table. Point to each picture and say the word.','Know the seasons, weather words and clothes.',
   CN(['blossom','sun','fallen-leaf','snowflake'],'spring · summer · autumn · winter','The four seasons'),
   CN(['sun','cloud','cloud-with-rain','wind-face','cloud-with-snow'],'sunny · cloudy · rainy · windy · snowy','Weather words'),
   CN(['t-shirt','billed-cap','coat','scarf','umbrella'],'cotton shirt · cap · coat · scarf · umbrella','What we wear'),
   NO('<b>Season facts</b><br>Summer is hot: we eat mangoes and use a fan. Winter is cold: we wear sweaters and drink hot soup. The monsoon brings heavy rain in summer.'),
   BK(['season','spring','summer','autumn','winter','monsoon','sunny','rainy','cloudy','windy']),
   DR('Draw today\'s weather.',110))]);

 /* ---- Topic 2: Plants ---- */
 mo(4,'Parts of a Plant',
  CN(['seedling','sunflower','deciduous-tree'],'A plant has roots, a stem, leaves and flowers. Many plants make fruits with seeds inside. A tree is a big plant. Its hard, woody stem is called a trunk.','Plant parts'),
  CH('Which part is it? Circle.',[['It is under the soil.',['roots','flower'],0],['It is green and flat.',['leaf','root'],0],['It holds the plant up.',['stem','seed'],0],['A new plant grows from it.',['seed','leaf'],0]]),
  DR('Draw a plant. Show the roots, stem, leaves and a flower.',150));
 mo(5,'What Plants Need',
  CN(['droplet','sun','wind-face','potted-plant'],'Plants need water, sunlight, air and soil to grow. A plant with no water wilts and dies.','Plants need'),
  CY('How does a seed grow? Say the order.',[['beans','a seed'],['seedling','a shoot'],['potted-plant','a young plant'],['sunflower','a flower']]),
  CP('Healthy or not healthy? Circle.',[['potted-plant','watered every day',0],['wilted-flower','no water for a week',1]],['healthy','not healthy']));
 mo(6,'Fruits and Vegetables',
  CP('Fruit or vegetable? Circle.',[['watermelon','watermelon',0],['onion','onion',1],['cherries','cherries',0],['broccoli','broccoli',1],['grapes','grapes',0],['eggplant','brinjal',1]],FV),
  CH('Where does it grow? Circle.',[['a mango',['on a tree','under the ground'],0],['a potato',['on a tree','under the ground'],1],['a carrot',['on a tree','under the ground'],1]]));
 addPages(S,'Plants',[
  pg('Plants Warm-up ★','Start here if plant words are new. Look at a real plant together and touch each part.','Name the parts of a plant with help.',
   CN(['seedling','potted-plant','deciduous-tree'],'seed · plant · tree','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['seedling','{{s}}eed'],['sunflower','{{f}}lower'],['leaf-fluttering-in-wind','{{l}}eaf'],['deciduous-tree','{{t}}ree']],2),
   CP('B. Does a plant need it? Circle yes or no.',[['droplet','water',0],['sun','sunlight',0],['candy','sweets',1],['television','TV',1]],YN),
   DR('C. Draw a flower in a pot.',130)),
  pg('Plants Challenge ★★★','A grown-up reads each question. Think carefully.','Use plant parts, the needs of plants and sorting food.',
   CH('A. Which one is not a plant? Circle it.',[['',['tree','grass','rock'],2],['',['rose','cat','sunflower'],1],['',['cactus','spinach','spoon'],2]]),
   CH('B. What am I? Circle.',[['I hold the plant in the soil and drink water.',['roots','flower'],0],['I am colourful and smell nice.',['flower','stem'],0],['I am the woody stem of a tree.',['trunk','leaf'],0],['I am inside a fruit. A new plant grows from me.',['seed','root'],0]]),
   CH('C. True or false? Circle.',[['Plants need sunlight.',0],['A plant can grow in the dark with no water.',1],['A potato grows under the ground.',0],['A mango is a vegetable.',1]],TF),
   WP('D. Listen and count.',['A plant has 3 flowers. 2 more open. Now it has {{5}} flowers.','Ali plants 4 seeds. 1 does not grow. {{3}} plants grow.'])),
  pg('Topic Test: Plants (1)','A grown-up reads each question and marks the test out of 20.','Check the parts of a plant and what plants need.',
   SC(20,10,16),
   MA('1. Draw a line. (5 marks)',['roots','stem','leaf','flower','seed'],['hold the plant in the soil','holds the plant up','makes food for the plant','is colourful','a new plant grows from it']),
   CP('2. Does a plant need it? Circle yes or no. (5 marks)',[['droplet','water',0],['sun','sunlight',0],['wind-face','air',0],['teddy-bear','toys',1],['television','TV',1]],YN)),
  pg('Topic Test: Plants (2)','Add up your marks from both pages.','Check fruits and vegetables and how plants grow.',
   CP('3. Fruit or vegetable? Circle. (6 marks)',[['mango','mango',0],['potato','potato',1],['banana','banana',0],['carrot','carrot',1],['grapes','grapes',0],['onion','onion',1]],FV),
   CH('4. What comes first? Circle. (2 marks)',[['',['seed','flower'],0],['',['shoot','tree'],0]]),
   DR('5. Draw a plant and colour its leaves green. (2 marks)',140),
   HOW),
  pg('Word Mat: Plants','Keep this mat on the table. Point to each picture and say the word.','Know plant parts, what plants need and fruits and vegetables.',
   CN(['seedling','sunflower','deciduous-tree'],'roots · stem · leaves · flower · fruit · seed · trunk','Parts of a plant'),
   CN(['droplet','sun','wind-face','potted-plant'],'water · sunlight · air · soil','Plants need'),
   CN(['mango','banana','red-apple','carrot','potato','onion'],'mango · banana · apple · carrot · potato · onion','Fruits and vegetables'),
   NO('<b>How a plant grows</b><br>seed → shoot → young plant → plant with flowers → fruit with seeds'),
   BK(['plant','root','stem','leaf','flower','fruit','seed','tree','water','sunlight']),
   DR('Draw a tree with fruit on it.',110))]);

 /* ---- Topic 3: Community helpers ---- */
 mo(7,'Who Helps Us?',
  CN(['health-worker','teacher','police-officer','farmer'],'A doctor keeps us well. A teacher helps us learn. A farmer grows our food.','Our helpers'),
  CP('Who is it? Circle.',[['firefighter','',0],['farmer','',1],['police-officer','',2],['cook','',3]],['firefighter','farmer','police officer','cook']));
 mo(8,'Tools They Use',
  CP('Who uses it? Circle.',[['stethoscope','stethoscope',0],['tractor','tractor',1],['scissors','scissors',2],['fire-engine','fire engine',3]],['doctor','farmer','barber','firefighter']),
  CH('Which tool? Circle.',[['A cook uses a ...',['pot','plough'],0],['A teacher uses a ...',['book','hose'],0],['A painter uses a ...',['brush','stethoscope'],0]]));
 mo(9,'Who Would You Call?',
  CN(['ambulance','police-car','fire-engine'],'Some helpers rush to help us. An ambulance takes sick people to hospital. A police car comes when there is trouble. A fire engine comes to put out fires.','Helpers on the way'),
  MA('Draw a line.',['ambulance','fire engine','police car'],['doctor and nurse','firefighter','police officer']),
  WP('',['3 doctors and 2 nurses work at the clinic. That is {{5}} helpers.']));
 addPages(S,'Community helpers',[
  pg('Helpers Warm-up ★','Start here if helper names are new. Talk about helpers you meet each day.','Name helpers and their jobs with help.',
   CN(['health-worker','teacher','farmer'],'doctor · teacher · farmer','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['health-worker','{{d}}octor'],['teacher','{{t}}eacher'],['farmer','{{f}}armer'],['cook','{{c}}ook']],2),
   MA('B. Draw a line.',['doctor','farmer','teacher'],['makes us well','grows food','teaches us']),
   DR('C. Draw a helper you know.',130)),
  pg('Helpers Challenge ★★★','A grown-up reads each question. Think carefully.','Match helpers to jobs and tools and spot the odd one out.',
   CH('A. Which one is not a tool? Circle it.',[['doctor',['stethoscope','thermometer','kite'],2],['farmer',['plough','tractor','crayon'],2],['barber',['comb','scissors','spoon'],2]]),
   CH('B. Who am I? Circle.',[['I fly an aeroplane.',['pilot','tailor'],0],['I fix cars.',['mechanic','baker'],0],['I bake bread and cakes.',['baker','postman'],0],['I sew clothes.',['tailor','farmer'],0]]),
   CH('C. True or false? Circle.',[['A firefighter puts out fires.',0],['A farmer brings letters.',1],['Girls and boys can both be doctors.',0],['A police officer helps when we are lost.',0]],TF),
   WP('D. Listen and count.',['2 fire engines and 1 ambulance come. That is {{3}} cars.','The baker bakes 5 cakes. He sells 2. {{3}} are left.'])),
  pg('Topic Test: Community Helpers (1)','A grown-up reads each question and marks the test out of 20.','Check helpers and their jobs.',
   SC(20,10,16),
   MA('1. Draw a line. (6 marks)',['doctor','teacher','farmer','firefighter','postman','police officer'],['makes us well','teaches us','grows our food','puts out fires','brings letters','keeps us safe']),
   CP('2. Who uses it? Circle. (4 marks)',[['stethoscope','stethoscope',0],['tractor','tractor',1],['scissors','scissors',2],['fire-engine','fire engine',3]],['doctor','farmer','barber','firefighter'])),
  pg('Topic Test: Community Helpers (2)','Add up your marks from both pages.','Check who to call and the tools helpers use.',
   CH('3. Who would you call? Circle. (4 marks)',[['Someone is very ill.',['doctor','tailor'],0],['There is a fire.',['firefighter','baker'],0],['I am lost in the bazaar.',['police officer','farmer'],0],['My shirt is torn.',['tailor','pilot'],0]]),
   CH('4. Circle the tool. (4 marks)',[['a cook',['pot','hose'],0],['a teacher',['book','plough'],0],['a barber',['comb','tractor'],0],['a painter',['brush','oven'],0]]),
   DR('5. Draw what you want to be. (2 marks)',140),
   HOW),
  pg('Word Mat: Community Helpers','Keep this mat on the table. Point to each picture and say the word.','Know helpers, their jobs and their tools.',
   CN(['health-worker','teacher','police-officer','farmer','firefighter'],'doctor · teacher · police officer · farmer · firefighter','Helpers'),
   CN(['stethoscope','tractor','scissors','fire-engine','books'],'stethoscope · tractor · scissors · fire engine · books','Tools'),
   NO('<b>Jobs</b><br>doctor: makes us well · teacher: teaches us · farmer: grows food · firefighter: puts out fires · postman: brings letters · tailor: sews clothes · baker: bakes bread'),
   NO('<b>Say thank you</b><br>Helpers work hard for us. We say thank you to the sweeper, the guard, the driver and the shopkeeper.'),
   BK(['helper','doctor','teacher','farmer','tailor','baker','postman','pilot','tool','thank you']),
   DR('Draw a helper with their tool.',110))]);

 /* ---- Topic 4: Healthy habits and safety ---- */
 mo(10,'Healthy Habits',
  CN(['toothbrush','soap','bed','soccer-ball'],'We brush our teeth twice a day, wash our hands, sleep early and play outside.','Stay healthy'),
  CY('Wash your hands. Say each step.',[['droplet','wet'],['soap','soap'],['bubbles','rub'],['hand-with-fingers-splayed','rinse and dry']]),
  CP('Healthy food? Circle yes or no.',[['red-apple','apple',0],['candy','sweets every day',1],['glass-of-milk','milk',0]],YN));
 mo(11,'Stay Safe',
  CN(['vertical-traffic-light','stop-sign','warning'],'Red means stop. Green means go. We cross the road holding a grown-up\'s hand.','Road safety'),
  CH('What does it mean? Circle.',[['a red light',['stop','go'],0],['a green light',['stop','go'],1]]),
  CP('Safe to play with? Circle.',[['teddy-bear','teddy',0],['fire','fire',1],['kitchen-knife','knife',1],['electric-plug','plug',1]],SF));
 mo(12,'Emergency Numbers',
  CN(['telephone','ambulance','police-car','fire-engine'],'In an emergency a grown-up calls for help. Learn your home address and a parent\'s phone number too.','Call for help'),
  MA('Draw a line.',['1122','15','16'],['rescue','police','fire brigade']));
 addPages(S,'Healthy habits and safety',[
  pg('Healthy and Safe Warm-up ★','Start here if these words are new. Act out each habit together.','Name healthy habits and safe things with help.',
   CN(['toothbrush','soap','bed'],'brush · wash · sleep','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['toothbrush','{{b}}rush'],['soap','{{s}}oap'],['bed','{{b}}ed'],['red-apple','{{a}}pple']],2),
   CP('B. Good habit? Circle yes or no.',[['toothbrush','brushing teeth',0],['candy','lots of sweets',1],['soap','washing hands',0],['television','TV all day',1]],YN),
   DR('C. Draw yourself brushing your teeth.',130)),
  pg('Healthy and Safe Challenge ★★★','A grown-up reads each question. Think carefully.','Choose healthy habits, stay safe and know who to call.',
   CH('A. Which one is not safe? Circle it.',[['',['hold hands','play with matches','wear a seatbelt'],1],['',['touch a hot iron','eat fruit','wash hands'],0],['',['go with a stranger','tell Ammi','stay with Abbu'],0]]),
   CH('B. What should you do? Circle.',[['You are lost in a shop.',['tell a guard or police officer','run outside'],0],['You find some pills.',['give them to a grown-up','eat them'],0]]),
   CH('C. True or false? Circle.',[['We brush our teeth twice a day.',0],['We play with plugs.',1],['Rescue is 1122.',0],['We cross the road alone.',1]],TF),
   F('D. Write the number.',['Rescue: {{1122}}','Police: {{15}}','Fire: {{16}}'],3)),
  pg('Topic Test: Healthy and Safe (1)','A grown-up reads each question and marks the test out of 20.','Check healthy habits and healthy food.',
   SC(20,10,16),
   CH('1. Good habit? Circle yes or no. (6 marks)',[['Wash hands before eating.',0],['Eat lots of sweets.',1],['Sleep early.',0],['Brush teeth at night.',0],['Watch TV all day.',1],['Play outside.',0]],YN),
   CP('2. Healthy food? Circle yes or no. (4 marks)',[['red-apple','apple',0],['candy','sweets',1],['glass-of-milk','milk',0],['lollipop','lollipop',1]],YN),
   DR('Draw your toothbrush. (no marks)',60)),
  pg('Topic Test: Healthy and Safe (2)','Add up your marks from both pages.','Check staying safe and emergency numbers.',
   CP('3. Safe or not safe? Circle. (4 marks)',[['fire','playing with fire',1],['teddy-bear','playing with a teddy',0],['kitchen-knife','playing with a knife',1],['automobile','wearing a seatbelt',0]],SF),
   F('4. Write the number. (3 marks)',['Rescue: {{1122}}','Police: {{15}}','Fire brigade: {{16}}'],1),
   CH('5. Circle. (3 marks)',[['Red light means ...',['stop','go'],0],['Green light means ...',['stop','go'],1],['We cross the road with a ...',['grown-up','friend'],0]]),
   HOW),
  pg('Word Mat: Healthy Habits and Safety','Keep this mat on the table. Point to each picture and say the word.','Know healthy habits, safety rules and emergency numbers.',
   CN(['toothbrush','soap','bed','soccer-ball','red-apple'],'brush teeth · wash hands · sleep early · play outside · eat fruit','Healthy habits'),
   CN(['vertical-traffic-light','stop-sign','automobile'],'red: stop · green: go · hold hands · wear a seatbelt','Road safety'),
   NO('<b>Do not touch</b><br>fire · matches · knives · plugs · medicine · a hot iron'),
   NO('<b>Emergency numbers</b><br>Rescue 1122 · Police 15 · Fire brigade 16'),
   BK(['healthy','habit','clean','safe','danger','stop','go','rescue','police','fire']),
   DR('Draw a traffic light. Colour it red, yellow and green.',130))]);
});

/* D78: KG General Knowledge topics 5 to 8 (Animals and their young; Our country Pakistan; My five senses; Water).
   Same method as D77: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat.
   Match blocks: the right column is written in answer order (the renderer shuffles it). */
DEPTH.push(({addPages})=>{const S='kg-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PW=['pet','wild'],PFW=['pet','farm','wild'],LW=['land','water'],LS=['loud','soft'],SS=['sweet','sour'],SW=['saving','wasting'],SN=['eyes','ears','nose','tongue','skin'];

 /* ---- Topic 5: Animals and their young ---- */
 mo(13,'Baby Animals',
  CN(['chicken','baby-chick'],'A baby animal looks like its mother but it is smaller. A hen has a chick.','Mothers and babies'),
  CH('Name the baby. Circle.',[['sheep',['lamb','cub'],0],['horse',['kid','foal'],1],['lion',['cub','chick'],0]]),
  WP('Listen and count.',['A hen has 4 chicks. 2 more hatch. Now she has {{6}} chicks.']));
 mo(14,'Where Do They Live?',
  CN(['nest-with-eggs','spider-web','honeybee','rabbit'],'Animals need a home to stay safe and warm. A bird lives in a nest, a bee in a hive, a spider in a web and a rabbit in a burrow under the ground. Fish live in water.','Animal homes'),
  CP('Does it live on land or in water? Circle.',[['fish','fish',1],['camel','camel',0],['whale','whale',1],['elephant','elephant',0]],LW));
 mo(15,'Pet or Wild?',
  CN(['cat','cow','lion'],'Pets live with us. Farm animals give us milk and eggs. Wild animals find their own food.','Pet, farm or wild'),
  CP('Pet, farm or wild? Circle.',[['rabbit','rabbit',0],['goat','goat',1],['elephant','elephant',2],['parrot','parrot',0]],PFW));
 addPages(S,'Animals and their young',[
  pg('Animals Warm-up ★','Start here if animal words are new. Make the animal sounds together.','Name animals and their babies with help.',
   CN(['chicken','baby-chick'],'hen and chick','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['cat','{{c}}at'],['dog','{{d}}og'],['cow','{{c}}ow'],['goat','{{g}}oat']],2),
   MA('B. Draw a line from the mother to the baby.',['hen','cat','dog'],['chick','kitten','puppy']),
   CP('C. Pet or wild? Circle.',[['cat','cat',0],['lion','lion',1],['dog','dog',0],['tiger','tiger',1]],PW)),
  pg('Animals Challenge ★★★','A grown-up reads each question. Think carefully.','Use baby names, animal homes and pet, farm or wild.',
   CH('A. Which one does not belong? Circle it.',[['pets',['cat','parrot','tiger'],2],['live in water',['fish','whale','camel'],2],['farm animals',['cow','goat','lion'],2]]),
   CH('B. What am I? Circle.',[['I am a baby cow.',['calf','cub'],0],['I am a baby sheep.',['lamb','kid'],0],['I hatch from an egg and say cheep.',['chick','puppy'],0],['I am a baby lion.',['cub','foal'],0]]),
   CH('C. True or false? Circle.',[['A bee lives in a hive.',0],['A lion is a pet.',1],['A spider makes a web.',0],['A puppy is a baby cat.',1]],TF),
   WP('D. Listen and count.',['A duck has 5 ducklings. 2 swim away. {{3}} are left.','There are 2 nests. Each nest has 2 eggs. That is {{4}} eggs.'])),
  pg('Topic Test: Animals and Their Young (1)','A grown-up reads each question and marks the test out of 20.','Check baby animal names and pets and wild animals.',
   SC(20,10,16),
   MA('1. Draw a line from the mother to the baby. (5 marks)',['cat','dog','hen','cow','sheep'],['kitten','puppy','chick','calf','lamb']),
   CP('2. Pet or wild? Circle. (6 marks)',[['cat','cat',0],['lion','lion',1],['parrot','parrot',0],['tiger','tiger',1],['rabbit','rabbit',0],['bear','bear',1]],PW)),
  pg('Topic Test: Animals and Their Young (2)','Add up your marks from both pages.','Check animal homes and caring for animals.',
   CH('3. Where does it live? Circle. (4 marks)',[['a bird',['nest','kennel'],0],['a bee',['hive','web'],0],['a rabbit',['burrow','nest'],0],['a fish',['water','tree'],0]]),
   CH('4. True or false? Circle. (3 marks)',[['A goat\'s baby is a kid.',0],['We pull a cat\'s tail.',1],['A horse lives in a stable.',0]],TF),
   DR('5. Draw an animal and its baby. (2 marks)',140),
   HOW),
  pg('Word Mat: Animals and Their Young','Keep this mat on the table. Point to each picture and say the word.','Know baby names, animal homes and pet, farm and wild animals.',
   NO('<b>Mothers and babies</b><br>cat: kitten · dog: puppy · hen: chick · cow: calf · goat: kid · sheep: lamb · horse: foal · duck: duckling · lion: cub'),
   CN(['nest-with-eggs','honeybee','spider-web','rabbit','fish'],'bird: nest · bee: hive · spider: web · rabbit: burrow · fish: water','Animal homes'),
   CN(['cat','parrot','cow','goat','lion','elephant'],'pets: cat, parrot · farm: cow, goat · wild: lion, elephant','Pet, farm or wild'),
   NO('<b>Be kind to animals</b><br>Give them food and clean water. Be gentle. Never tease an animal.'),
   BK(['baby','mother','pet','farm','wild','nest','hive','burrow','kitten','puppy']),
   DR('Draw your favourite animal.',110))]);

 /* ---- Topic 6: Our country Pakistan ---- */
 mo(16,'Our Flag',
  CN(['crescent-moon','star','triangular-flag'],'Our flag is dark green and white. On the green part there is a white crescent moon and a white star with five points.','The flag of Pakistan'),
  CH('True or false? Circle.',[['Our flag is green and white.',0],['Our flag has a sun on it.',1],['The star on our flag is white.',0],['We put up flags on 14 August.',0]],TF));
 mo(17,'Pakistan Facts',
  CN(['mango','snow-capped-mountain','water-wave'],'Pakistan is our country. Islamabad is the capital. Karachi is the biggest city. K2 is our highest mountain. The Indus is our longest river.','Our country'),
  MA('Match.',['capital','national language','national fruit','national flower'],['Islamabad','Urdu','mango','jasmine']),
  F('Write.',['Our country is {{Pakistan}}.','Our highest mountain is {{K2}}.'],1));
 mo(18,'Our Hero',
  CN(['open-book','writing-hand'],'Quaid-e-Azam Muhammad Ali Jinnah is the founder of Pakistan. He was born in Karachi on 25 December. Allama Muhammad Iqbal is our national poet. He was born on 9 November.','Our heroes'),
  CH('Circle.',[['Quaid-e-Azam was born on 25 ...',['December','March'],0],['Quaid-e-Azam was born in ...',['Karachi','Quetta'],0],['Allama Iqbal was a ...',['poet','pilot'],0]]));
 addPages(S,'Our country Pakistan',[
  pg('Pakistan Warm-up ★','Start here if these words are new. Look at a flag or a coin together.','Know the flag and a few facts about Pakistan with help.',
   CN(['crescent-moon','star'],'crescent moon and star','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['crescent-moon','{{m}}oon'],['star','{{s}}tar'],['mango','{{m}}ango'],['triangular-flag','{{f}}lag']],2),
   CH('B. Circle the colours of our flag.',[['',['green','red'],0],['',['blue','white'],1]]),
   CH('C. Circle.',[['Our country is ...',['Pakistan','China'],0],['Our capital is ...',['Islamabad','London'],0]]),
   DR('D. Colour the flag of Pakistan: green and white.',120)),
  pg('Pakistan Challenge ★★★','A grown-up reads each question. Think carefully.','Use facts about Pakistan, its days and its heroes.',
   CH('A. Which one does not belong? Circle it.',[['cities of Pakistan',['Lahore','Karachi','Paris'],2],['on our flag',['star','moon','sun'],2],['national things',['mango','jasmine','apple'],2]]),
   CH('B. What am I? Circle.',[['I am the capital of Pakistan.',['Islamabad','Karachi'],0],['I am the highest mountain in Pakistan.',['K2','Margalla'],0],['I am our longest river.',['the Indus','the Ravi'],0],['I am our national language.',['Urdu','English'],0]]),
   CH('C. True or false? Circle.',[['Pakistan Day is on 23 March.',0],['Quaid-e-Azam was born in Lahore.',1],['Allama Iqbal is our national poet.',0],['Karachi is a big city by the sea.',0]],TF),
   WP('D. Listen and count.',['Bilal puts up 3 flags. Sara puts up 4 flags. That is {{7}} flags.','There are 10 lights. 2 go out. {{8}} lights are on.'])),
  pg('Topic Test: Our Country Pakistan (1)','A grown-up reads each question and marks the test out of 20.','Check the flag and facts about Pakistan.',
   SC(20,10,16),
   CH('1. Circle the right answer. (5 marks)',[['The capital of Pakistan is ...',['Islamabad','Dubai'],0],['Our national language is ...',['Urdu','French'],0],['Our national fruit is the ...',['mango','apple'],0],['Our national flower is ...',['jasmine','rose'],0],['The biggest city is ...',['Karachi','Murree'],0]]),
   F('2. Fill in. (3 marks)',['Our flag is {{green}} and {{white}}.','It has a crescent moon and a {{star}}.'],1),
   CH('3. Circle. (2 marks)',[['The founder of Pakistan is ...',['Quaid-e-Azam','Allama Iqbal'],0],['Our national poet is ...',['Allama Iqbal','Quaid-e-Azam'],0]])),
  pg('Topic Test: Our Country Pakistan (2)','Add up your marks from both pages.','Check special days and Pakistan facts.',
   MA('4. Match the day. (4 marks)',['14 August','23 March','25 December','9 November'],['Independence Day','Pakistan Day','Quaid-e-Azam\'s birthday','Iqbal Day']),
   CH('5. True or false? Circle. (4 marks)',[['K2 is our highest mountain.',0],['The Indus is a river.',0],['Our flag is red.',1],['Pakistan is our country.',0]],TF),
   DR('6. Draw the flag of Pakistan. (2 marks)',130),
   HOW),
  pg('Word Mat: Our Country Pakistan','Keep this mat on the table. Point to each picture and say the word.','Know the flag, national symbols, special days and heroes.',
   CN(['crescent-moon','star','triangular-flag'],'Our flag: dark green and white, a white crescent moon and a white star.','Our flag'),
   NO('<b>National things</b><br>capital: Islamabad · language: Urdu · fruit: mango · flower: jasmine'),
   CN(['snow-capped-mountain','water-wave','mango'],'highest mountain: K2 · longest river: the Indus · biggest city: Karachi','Our land'),
   NO('<b>Special days</b><br>14 August: Independence Day · 23 March: Pakistan Day · 25 December: Quaid-e-Azam\'s birthday · 9 November: Iqbal Day'),
   NO('<b>Our heroes</b><br>Quaid-e-Azam Muhammad Ali Jinnah: founder of Pakistan · Allama Muhammad Iqbal: national poet'),
   BK(['Pakistan','flag','capital','Islamabad','Urdu','mango','jasmine','Quaid-e-Azam','Iqbal','Indus']))]);

 /* ---- Topic 7: My five senses ---- */
 mo(19,'Which Sense?',
  CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'We have five senses. We see with our eyes, hear with our ears, smell with our nose, taste with our tongue and feel with our skin.','Our five senses'),
  CP('Which body part do you use? Circle.',[['rainbow','see a rainbow',0],['bell','hear a bell',1],['rose','smell a rose',2],['lemon','taste a lemon',3]],['eyes','ears','nose','tongue']),
  CH('Circle.',[['I feel a soft teddy with my ...',['skin','ears'],0],['I hear music with my ...',['ears','nose'],0]]));
 mo(20,'Match the Sense',
  CP('Sweet or sour? Circle.',[['candy','sweet',0],['lemon','lemon',1],['mango','ripe mango',0],['soft-ice-cream','ice cream',0]],SS),
  CP('Soft or hard? Circle.',[['teddy-bear','teddy',0],['rock','rock',1],['feather','feather',0],['ice','ice',1]],['soft','hard']));
 mo(21,'Loud or Soft?',
  CN(['loudspeaker','shushing-face','drum','bell'],'Our ears hear sounds. Some sounds are loud, like a drum or a car horn. Some sounds are soft, like a whisper. Very loud sounds can hurt our ears.','Loud and soft sounds'),
  CP('Loud or soft? Circle.',[['loudspeaker','loudspeaker',0],['shushing-face','whisper',1],['police-car','police siren',0],['cat','cat purring',1],['drum','drum',0],['baby','baby sleeping',1]],LS),
  CH('Our senses keep us safe. Circle.',[['We hear a car horn and stop.',['ears','tongue'],0],['We smell smoke and tell a grown-up.',['nose','eyes'],0]]));
 addPages(S,'My five senses',[
  pg('Senses Warm-up ★','Start here if these words are new. Point to each body part and name it.','Name the five sense organs with help.',
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'eyes · ears · nose · tongue · skin','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['eye','{{e}}ye'],['ear','{{e}}ar'],['nose','{{n}}ose'],['hand-with-fingers-splayed','{{h}}and']],2),
   MA('B. Draw a line.',['eyes','ears','nose'],['see','hear','smell']),
   CP('C. Loud or soft? Circle.',[['drum','drum',0],['shushing-face','whisper',1]],LS),
   DR('D. Draw your face. Show your eyes, ears, nose and mouth.',110)),
  pg('Senses Challenge ★★★','A grown-up reads each question. Think carefully.','Use more than one sense and think about staying safe.',
   CH('A. Which one does not belong? Circle it.',[['things we smell',['rose','perfume','rainbow'],2],['things we hear',['bell','drum','cloud'],2],['things that taste sweet',['honey','mango','lemon'],2]]),
   CH('B. Which senses? Circle the two right ones.',[['Eating a mango',['tongue and nose','ears and skin'],0],['Watching and hearing TV',['eyes and ears','nose and tongue'],0],['Holding a hot cup',['skin','ears'],0]]),
   CH('C. True or false? Circle.',[['We taste with our tongue.',0],['We hear with our nose.',1],['Loud sounds can hurt our ears.',0],['We should taste things we find on the floor.',1]],TF),
   CH('D. What am I? Circle.',[['I help you see colours.',['eyes','ears'],0],['I cover your whole body and feel hot and cold.',['skin','tongue'],0]])),
  pg('Topic Test: My Five Senses (1)','A grown-up reads each question and marks the test out of 20.','Check the five senses and the body parts we use.',
   SC(20,10,16),
   MA('1. Draw a line. (5 marks)',['eyes','ears','nose','tongue','skin'],['see','hear','smell','taste','touch']),
   CP('2. Which body part? Circle. (5 marks)',[['rainbow','see a rainbow',0],['bell','hear a bell',1],['rose','smell a rose',2],['lemon','taste a lemon',3],['teddy-bear','feel a teddy',4]],SN)),
  pg('Topic Test: My Five Senses (2)','Add up your marks from both pages.','Check loud and soft sounds and tastes.',
   CP('3. Loud or soft? Circle. (4 marks)',[['drum','drum',0],['shushing-face','whisper',1],['loudspeaker','loudspeaker',0],['cat','cat purring',1]],LS),
   CH('4. Sweet or sour? Circle. (4 marks)',[['a lemon',1],['honey',0],['a ripe mango',0],['imli (tamarind)',1]],SS),
   DR('5. Draw something you like to smell. (2 marks)',140),
   HOW),
  pg('Word Mat: My Five Senses','Keep this mat on the table. Point to each picture and say the word.','Know the five senses and words for sounds, tastes and touch.',
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'see · hear · smell · taste · touch','Five senses'),
   NO('<b>Sounds</b><br>loud: drum, horn, siren · soft: whisper, cat purring, leaves rustling'),
   CN(['candy','lemon','mango'],'sweet: sweets, mango, honey · sour: lemon, imli','Tastes'),
   NO('<b>Touch</b><br>soft: teddy, cotton · hard: rock, ice · hot: tea · cold: ice cream · rough: tree bark · smooth: glass'),
   NO('<b>Stay safe</b><br>Never taste something you do not know. Do not look straight at the sun. Cover your ears near very loud sounds.'),
   BK(['sense','see','hear','smell','taste','touch','loud','soft','sweet','sour']))]);

 /* ---- Topic 8: Water ---- */
 mo(22,'Uses of Water',
  CN(['potable-water','shower','potted-plant','cooking'],'All living things need water. We use water to drink, cook, wash, bathe and water plants. Animals drink water too.','We need water'),
  CP('Does it need water to live? Circle yes or no.',[['potted-plant','a plant',0],['cow','a cow',0],['rock','a rock',1],['fish','a fish',0],['books','a book',1],['baby','a baby',0]],YN));
 mo(23,'Where Is Water?',
  CN(['cloud-with-rain','snow-capped-mountain','water-wave'],'Rain falls from clouds. Snow on the mountains melts and flows into rivers. Sea water is salty, so we cannot drink it.','Where water comes from'),
  CY('Where does rain come from? Say each step.',[['sun','the sun warms the water'],['cloud','water goes up and makes clouds'],['cloud-with-rain','rain falls'],['water-wave','water flows to rivers and the sea']],1),
  CH('True or false? Circle.',[['Sea water is salty.',0],['Ice is frozen water.',0]],TF));
 mo(24,'Save Water',
  CN(['potable-water','bucket','toothbrush'],'Clean water is precious. Close the tap while you brush your teeth. Use a bucket, not a hose, to wash the car. Tell a grown-up about a dripping tap.','Save water'),
  CP('Saving or wasting? Circle.',[['toothbrush','tap off while brushing',0],['water-pistol','playing with water',1],['bucket','washing the car with a bucket',0],['shower','a very long shower',1]],SW),
  WP('Listen and count.',['Ali fills 3 buckets. Sara fills 2 buckets. That is {{5}} buckets.','A tap drips 4 drops, then 4 more. That is {{8}} drops.']));
 addPages(S,'Water',[
  pg('Water Warm-up ★','Start here if these words are new. Pour water into a cup together and talk about it.','Name uses of water with help.',
   CN(['droplet','potable-water','bucket'],'water · tap · bucket','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['droplet','{{w}}ater'],['cloud-with-rain','{{r}}ain'],['bucket','{{b}}ucket'],['fish','{{f}}ish']],2),
   CP('B. Do we use water for it? Circle yes or no.',[['potable-water','drinking',0],['soap','washing hands',0],['books','reading',1],['potted-plant','watering plants',0]],YN),
   DR('C. Draw yourself drinking a glass of water.',120)),
  pg('Water Challenge ★★★','A grown-up reads each question. Think carefully.','Think about where water comes from and how to save it.',
   CH('A. Which one does not belong? Circle it.',[['water we find',['river','sea','sand'],2],['saving water',['close the tap','fix a drip','leave the tap on'],2],['lives in water',['fish','whale','camel'],2]]),
   CH('B. What am I? Circle.',[['I fall from the clouds.',['rain','sand'],0],['I am salty water.',['the sea','a river'],0],['I am frozen water.',['ice','steam'],0],['I am the biggest river in Pakistan.',['the Indus','the Thames'],0]]),
   CH('C. True or false? Circle.',[['We can drink sea water.',1],['Plants need water.',0],['A dripping tap wastes water.',0],['Snow melts into rivers.',0]],TF),
   WP('D. Listen and count.',['Abbu waters 4 plants. Ammi waters 3 plants. That is {{7}} plants.','There are 9 cups of water. We drink 3. {{6}} cups are left.'])),
  pg('Topic Test: Water (1)','A grown-up reads each question and marks the test out of 20.','Check uses of water and where water is found.',
   SC(20,10,16),
   CP('1. Does it need water to live? Circle yes or no. (6 marks)',[['potted-plant','a plant',0],['rock','a rock',1],['cow','a cow',0],['books','a book',1],['fish','a fish',0],['baby','a baby',0]],YN),
   MA('2. Match. (4 marks)',['sea','river','rain','well'],['salty water','flows from the mountains','falls from clouds','water under the ground'])),
  pg('Topic Test: Water (2)','Add up your marks from both pages.','Check saving water and water facts.',
   CP('3. Saving or wasting? Circle. (4 marks)',[['toothbrush','tap off while brushing',0],['shower','a very long shower',1],['bucket','a bucket for the car',0],['water-pistol','playing with the hose',1]],SW),
   CH('4. True or false? Circle. (4 marks)',[['Rain falls from clouds.',0],['Sea water is sweet.',1],['Ice is frozen water.',0],['Animals need water.',0]],TF),
   DR('5. Draw one way to save water. (2 marks)',140),
   HOW),
  pg('Word Mat: Water','Keep this mat on the table. Point to each picture and say the word.','Know uses of water, where it comes from and how to save it.',
   CN(['potable-water','cooking','shower','potted-plant'],'drink · cook · bathe · water plants','We use water to'),
   CN(['cloud-with-rain','snow-capped-mountain','water-wave'],'rain · snow · river · sea · well','Where water comes from'),
   NO('<b>Water facts</b><br>All living things need water. Sea water is salty. Ice is frozen water. The Indus is the biggest river in Pakistan.'),
   NO('<b>Save water</b><br>Close the tap. Use a bucket. Fix a dripping tap. Take a short bath.'),
   BK(['water','rain','river','sea','ice','tap','bucket','drink','save','waste']),
   DR('Draw rain falling from a cloud.',110))]);
});

/* D79: KG General Knowledge topics 9 to 12 (Festivals; Birds and insects; Our solar system; Food we eat).
   Same method as D78: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat.
   Also tops up four D78 pages that were just under 0.75 (no new marks). Match blocks: the right column is written in answer order. */
DEPTH.push(({addPages})=>{const S='kg-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const BI=['bird','insect'],DN=['day','night'],ES=['everyday','sometimes'],PA2=['plant','animal'],MEAL=['breakfast','lunch','dinner'];

 /* ---- D78 pages just under 0.75 ---- */
 mo(114,'Topic Test: Animals and Their Young (2)',DR('Colour: a bird in its nest. (no marks)',60));
 mo(118,'Topic Test: Our Country Pakistan (1)',DR('Colour the star and the moon. (no marks)',90));
 mo(125,'Word Mat: My Five Senses',DR('Draw something you like to taste.',70));
 mo(130,'Word Mat: Water',NO('<b>Water words</b><br>drop · tap · cloud · wet · dry · splash'));

 /* ---- Topic 9: Festivals ---- */
 mo(25,'Which Festival?',
  CN(['crescent-moon','wrapped-gift','goat','triangular-flag','kite'],'We celebrate many festivals in Pakistan. Eid-ul-Fitr comes after Ramadan, the month of fasting. On Eid-ul-Adha families share meat with friends and the poor. On 14 August we put up green and white flags. In spring some people fly kites.','Festivals in Pakistan'),
  CP('Which festival? Circle.',[['wrapped-gift','Eidi after Ramadan',0],['goat','sharing meat',1],['triangular-flag','flags on 14 August',2],['kite','kites in spring',3]],['Eid-ul-Fitr','Eid-ul-Adha','Independence Day','Basant']));
 mo(26,'Eid Day',
  CN(['dress','money-bag','handshake','bowl-with-spoon'],'On Eid we wake up early and wear new clothes. We hug our family and say "Eid Mubarak". Children get Eidi. We eat sweet dishes like sheer khurma and visit our relatives.','Eid day'),
  CY('What happens on Eid? Say the order.',[['sunrise','wake up early'],['dress','wear new clothes'],['handshake','say Eid Mubarak'],['bowl-with-spoon','eat sheer khurma']]),
  WP('Listen and count.',['Sara has 3 bangles. Nani gives her 2 more. Now she has {{5}} bangles.']));
 mo(27,'My Festival',
  WR('Write.',['My favourite festival is ______________________.','On this day I ______________________.']),
  CH('Circle the right word.',[['On Eid we wear ...',['new clothes','school uniform'],0],['On 14 August we put up ...',['flags','umbrellas'],0],['At Basant people fly ...',['kites','rockets'],0]]),
  NO('<b>Friends of many faiths</b><br>Christians in Pakistan celebrate Christmas on 25 December. Hindus celebrate Holi with colours and Diwali with lamps. We wish our friends a happy festival.'));
 addPages(S,'Festivals',[
  pg('Festivals Warm-up ★','Start here if festival words are new. Look at photos of a festival together and talk about them.','Name festivals and what we do with help.',
   CN(['crescent-moon','triangular-flag','kite'],'Eid · 14 August · Basant','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['triangular-flag','{{f}}lag'],['kite','{{k}}ite'],['wrapped-gift','{{g}}ift'],['crescent-moon','{{m}}oon']],2),
   MA('B. Draw a line.',['Eid','14 August','Basant'],['new clothes','flags','kites']),
   CH('C. Do we do it on Eid? Circle yes or no.',[['wear new clothes',0],['visit family',0],['go to school',1],['eat sweet dishes',0]],YN)),
  pg('Festivals Challenge ★★★','A grown-up reads each question. Think carefully.','Match festivals to what people do and spot the odd one out.',
   CH('A. Which one does not belong? Circle it.',[['Eid',['new clothes','Eidi','school bag'],2],['14 August',['flags','green and white','snowman'],2],['Basant',['kites','spring','umbrella'],2]]),
   CH('B. What am I? Circle.',[['I am money children get on Eid.',['Eidi','pocket'],0],['I am a sweet dish made with milk.',['sheer khurma','salad'],0],['I am the day Pakistan was born.',['14 August','25 March'],0],['I fly high at Basant.',['a kite','a rocket'],0]]),
   CH('C. True or false? Circle.',[['Eid-ul-Fitr comes after Ramadan.',0],['On 14 August we put up red flags.',1],['Christians celebrate Christmas.',0],['We share food with the poor on Eid.',0]],TF),
   WP('D. Listen and count.',['Ammi puts 4 flags on the roof and 3 on the gate. That is {{7}} flags.','Hira has 6 balloons. 2 pop. {{4}} are left.'])),
  pg('Topic Test: Festivals (1)','A grown-up reads each question and marks the test out of 20.','Check festivals in Pakistan and what we do.',
   SC(20,10,16),
   MA('1. Draw a line. (4 marks)',['Eid-ul-Fitr','Eid-ul-Adha','Independence Day','Basant'],['after Ramadan','sharing meat','flags on 14 August','kites in spring']),
   CH('2. Do we do it on Eid? Circle yes or no. (6 marks)',[['wear new clothes',0],['go to school',1],['say Eid Mubarak',0],['get Eidi',0],['sleep all day',1],['visit relatives',0]],YN)),
  pg('Topic Test: Festivals (2)','Add up your marks from both pages.','Check festival facts and festivals of our friends.',
   CH('3. Circle the right word. (4 marks)',[['Our flags are green and ...',['white','red'],0],['At Basant we fly ...',['kites','planes'],0],['Christmas is on 25 ...',['December','August'],0],['Holi is a festival of ...',['colours','snow'],0]]),
   CH('4. True or false? Circle. (4 marks)',[['Eid is a happy day.',0],['We put up flags on 14 August.',0],['Children get Eidi on Eid.',0],['Eid is a sad day.',1]],TF),
   DR('5. Draw yourself on Eid day. (2 marks)',140),
   HOW),
  pg('Word Mat: Festivals','Keep this mat on the table. Point to each picture and say the word.','Know festivals, festival words and what we do.',
   CN(['crescent-moon','goat','triangular-flag','kite'],'Eid-ul-Fitr · Eid-ul-Adha · Independence Day · Basant','Festivals in Pakistan'),
   CN(['dress','money-bag','bowl-with-spoon','handshake'],'new clothes · Eidi · sheer khurma · Eid Mubarak','On Eid'),
   NO('<b>Festival facts</b><br>Eid-ul-Fitr comes after Ramadan. On Eid-ul-Adha we share meat. 14 August is Independence Day. Basant welcomes spring with kites.'),
   NO('<b>Our friends\' festivals</b><br>Christmas on 25 December · Holi, the festival of colours · Diwali, the festival of lamps'),
   BK(['festival','Eid','Eidi','flag','kite','gift','share','visit','sweet','happy']),
   DR('Draw a festival card for a friend.',110))]);

 /* ---- Topic 10: Birds and insects ---- */
 mo(28,'Bird or Insect?',
  CN(['parrot','feather','nest-with-eggs'],'A bird has feathers, two wings, two legs and a beak. Birds lay eggs in nests. Most birds can fly.','Birds'),
  CN(['butterfly','ant','honeybee'],'An insect has six legs and three body parts. Many insects have wings and two feelers.','Insects'),
  CP('Bird or insect? Circle.',[['owl','owl',0],['lady-beetle','ladybird',1],['peacock','peacock',0],['mosquito','mosquito',1]],BI));
 mo(29,'Count the Legs',
  CN(['duck','ant','spider'],'A bird has 2 legs. An insect has 6 legs. A spider is not an insect. It has 8 legs.','Count the legs'),
  CP('How many legs? Circle.',[['duck','duck',0],['ant','ant',1],['spider','spider',2],['honeybee','bee',1],['eagle','eagle',0],['lady-beetle','ladybird',1]],['2','6','8']),
  WP('Listen and count.',['2 birds sit on a wall. Each bird has 2 legs. That is {{4}} legs.','There are 3 butterflies and 2 bees. That is {{5}} insects.']));
 mo(30,'Where Do They Live?',
  CN(['nest-with-eggs','honeybee','ant','spider-web'],'A bird builds a nest of twigs. Bees live in a hive and make honey. Ants live together in an anthill under the ground. A spider spins a web to catch flies.','Homes'),
  CH('Circle.',[['Bees make ...',['honey','milk'],0],['A bird lays ...',['eggs','seeds'],0],['A spider catches flies in its ...',['web','nest'],0],['Bees help flowers make ...',['seeds','stones'],0]]),
  DR('Draw a bird in its nest.',110));
 addPages(S,'Birds and insects',[
  pg('Birds and Insects Warm-up ★','Start here if these words are new. Look for birds and insects in the garden together.','Name birds and insects with help.',
   CN(['bird','butterfly','ant'],'bird · butterfly · ant','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['bird','{{b}}ird'],['butterfly','{{b}}utterfly'],['ant','{{a}}nt'],['honeybee','{{b}}ee']],2),
   CP('B. Can it fly? Circle yes or no.',[['parrot','parrot',0],['ant','ant',1],['butterfly','butterfly',0],['snail','snail',1]],YN),
   MA('C. Draw a line.',['bird','bee','spider'],['nest','hive','web'])),
  pg('Birds and Insects Challenge ★★★','A grown-up reads each question. Think carefully.','Use body parts, legs and homes to sort animals.',
   CH('A. Which one does not belong? Circle it.',[['birds',['crow','parrot','ant'],2],['insects',['bee','fly','duck'],2],['6 legs',['ant','ladybird','spider'],2]]),
   CH('B. What am I? Circle.',[['I have feathers and a beak.',['a bird','an insect'],0],['I have 8 legs and spin a web.',['a spider','a bee'],0],['I make honey.',['a bee','an ant'],0],['I am a bird but I cannot fly. I swim in icy seas.',['a penguin','a crow'],0]]),
   CH('C. True or false? Circle.',[['All birds lay eggs.',0],['A spider is an insect.',1],['An insect has 6 legs.',0],['A bird has 4 legs.',1]],TF),
   WP('D. Listen and count.',['An ant has 6 legs. A bird has 2 legs. The ant has {{4}} more legs.','3 bees and 3 bees fly to a flower. That is {{6}} bees.'])),
  pg('Topic Test: Birds and Insects (1)','A grown-up reads each question and marks the test out of 20.','Check birds and insects and their legs.',
   SC(20,10,16),
   CP('1. Bird or insect? Circle. (6 marks)',[['parrot','parrot',0],['ant','ant',1],['owl','owl',0],['butterfly','butterfly',1],['duck','duck',0],['honeybee','bee',1]],BI),
   F('2. Write the number. (4 marks)',['A bird has {{2}} legs.','An insect has {{6}} legs.','A spider has {{8}} legs.','A bird has {{2}} wings.'],1)),
  pg('Topic Test: Birds and Insects (2)','Add up your marks from both pages.','Check homes and facts about birds and insects.',
   MA('3. Draw a line. (4 marks)',['bird','bee','ant','spider'],['nest','hive','anthill','web']),
   CH('4. True or false? Circle. (4 marks)',[['Birds have feathers.',0],['Bees make honey.',0],['A spider has 6 legs.',1],['Most birds can fly.',0]],TF),
   DR('5. Draw an insect. Give it 6 legs. (2 marks)',140),
   HOW),
  pg('Word Mat: Birds and Insects','Keep this mat on the table. Point to each picture and say the word.','Know birds, insects, their legs and their homes.',
   CN(['parrot','crow','owl','peacock','duck'],'parrot · crow · owl · peacock · duck','Birds'),
   CN(['butterfly','ant','honeybee','lady-beetle','mosquito'],'butterfly · ant · bee · ladybird · mosquito','Insects'),
   NO('<b>Bodies</b><br>Bird: feathers, beak, 2 wings, 2 legs, lays eggs. Insect: 6 legs, 3 body parts, 2 feelers, many have wings. Spider: 8 legs, not an insect.'),
   NO('<b>Homes</b><br>bird: nest · bee: hive · ant: anthill · spider: web'),
   BK(['bird','insect','feather','beak','wing','leg','nest','hive','web','honey']),
   DR('Draw a butterfly. Colour its wings.',110))]);

 /* ---- Topic 11: Our solar system ---- */
 mo(31,'The Sun and Its Planets',
  CH('Circle.',[['The Sun is a ...',['star','planet'],0],['We live on ...',['Earth','Mars'],0],['There are ... planets.',['eight','three'],0],['The planets go around the ...',['Sun','Moon'],0]]),
  NO('<b>Did you know?</b><br>The Sun is so big that more than a million Earths could fit inside it. It looks small because it is very far away.'));
 mo(32,'Planet Facts',
  CN(['ringed-planet','sun','globe-showing-asia-australia'],'Mercury is closest to the Sun. Venus is the hottest planet. Earth has water and air. Mars looks red. Jupiter is the biggest. Saturn has rings. Uranus and Neptune are icy and far away.','Meet the planets'),
  CH('Which planet? Circle.',[['I am the biggest planet.',['Jupiter','Mercury'],0],['I have big rings.',['Saturn','Earth'],0],['I am the red planet.',['Mars','Venus'],0],['We live on me.',['Earth','Neptune'],0]]));
 mo(33,'Eight Planets',
  CN(['sun','ringed-planet'],'Say the planets in order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.','Planets in order'),
  CH('Which comes next? Circle.',[['Mercury, Venus, ...',['Earth','Saturn'],0],['Earth, Mars, ...',['Jupiter','Venus'],0],['Saturn, Uranus, ...',['Neptune','Mars'],0]]),
  F('Write the number.',['Earth is planet number {{3}}.','Neptune is planet number {{8}}.'],1));
 mo(34,'Day and Night',
  CY('Earth spins all day. Say the order.',[['sunrise','morning'],['sun','afternoon'],['sunset','evening'],['crescent-moon','night']],1),
  CP('Day or night? Circle.',[['sun','the Sun is up',0],['owl','owls hunt',1],['star','stars shine',1],['soccer-ball','we play in the park',0]],DN));
 mo(35,'The Moon',
  CN(['full-moon','first-quarter-moon','crescent-moon'],'The Moon has no light of its own. It shines because the Sun lights it up. The Moon seems to change shape: full moon, half moon and crescent moon.','Moon shapes'),
  CH('True or false? Circle.',[['The Moon goes around the Earth.',0],['The Moon makes its own light.',1],['The Moon can look like a thin crescent.',0],['The Moon is bigger than the Earth.',1]],TF));
 mo(36,'Our Star, the Sun',
  CN(['sun','sunflower','sunglasses'],'The Sun is a star. It is a giant ball of very hot gas. It gives us light and heat. Plants need sunlight to grow. Never look straight at the Sun: it can hurt your eyes.','Our star, the Sun'),
  CH('Circle.',[['The Sun gives us light and ...',['heat','rain'],0],['Plants need ... to grow.',['sunlight','sweets'],0],['On a sunny day I wear a cap and ...',['sunglasses','gloves'],0]]),
  NO('<b>Did you know?</b><br>Light from the Sun takes about 8 minutes to reach the Earth. The Sun rises in the east and sets in the west.'));
 mo(37,'Going to Space',
  CY('A trip to space. Say the order.',[['astronaut','put on a space suit'],['rocket','blast off in a rocket'],['satellite','go around the Earth'],['globe-showing-asia-australia','come back home']]),
  NO('<b>Did you know?</b><br>Astronauts float inside their spaceship. They tie their sleeping bags to the wall so they do not float away!'));
 mo(38,'In the Sky',
  CN(['sun','rainbow','full-moon','star'],'In the day we see the Sun, clouds and sometimes a rainbow. At night we see the Moon and stars. Sometimes we can see the Moon in the day too.','Day sky, night sky'),
  CP('Day sky or night sky? Circle.',[['sun','the Sun',0],['star','lots of stars',1],['rainbow','a rainbow',0],['owl','an owl flying',1]],['day sky','night sky']),
  CH('What helps us see far away stars? Circle.',[['',['a telescope','a spoon'],0]]));
 mo(39,'Space Sums',
  WP('More space sums.',['I see 3 stars, then 4 more. That is {{7}} stars.','A rocket has 5 windows. 2 are closed. {{3}} are open.','Saturn is planet 6. The planet before it is planet {{5}}.','2 astronauts walk on the Moon. 2 stay in the rocket. That is {{4}} astronauts.']));
 mo(40,'My Space Picture',
  WR('Label your picture. Write.',['The Sun is a ______________.','I live on planet ______________.']),
  CH('Circle.',[['The planet with rings is ...',['Saturn','Earth'],0],['The red planet is ...',['Mars','Venus'],0]]));
 addPages(S,'Our solar system',[
  pg('Space Warm-up ★','Start here if space words are new. Look at the sky together in the day and at night.','Name the Sun, Moon, stars and Earth with help.',
   CN(['sun','full-moon','star','globe-showing-asia-australia'],'Sun · Moon · star · Earth','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['sun','{{S}}un'],['full-moon','{{M}}oon'],['star','{{s}}tar'],['rocket','{{r}}ocket']],2),
   CP('B. Day or night? Circle.',[['sun','Sun',0],['crescent-moon','Moon',1],['star','stars',1],['rainbow','rainbow',0]],DN),
   DR('C. Draw the Sun and the Moon.',120)),
  pg('Space Challenge ★★★','A grown-up reads each question. Think carefully.','Use planet facts, day and night and the Moon.',
   CH('A. Which one does not belong? Circle it.',[['planets',['Mars','Jupiter','Moon'],2],['in the night sky',['stars','Moon','rainbow'],2],['an astronaut needs',['space suit','rocket','kite'],2]]),
   CH('B. What am I? Circle.',[['I am the planet closest to the Sun.',['Mercury','Neptune'],0],['I am the biggest planet.',['Jupiter','Earth'],0],['I go around the Earth.',['the Moon','the Sun'],0],['I am a star. I give light and heat.',['the Sun','Mars'],0]]),
   CH('C. True or false? Circle.',[['Earth spins to make day and night.',0],['The Sun is a planet.',1],['Saturn has rings.',0],['There is air to breathe in space.',1]],TF),
   F('D. Write the missing planets.',['Mercury, Venus, {{Earth}}, Mars','Jupiter, {{Saturn}}, Uranus, Neptune'],1)),
  pg('Topic Test: Our Solar System (1)','A grown-up reads each question and marks the test out of 20.','Check the Sun, the planets and Earth.',
   SC(20,10,16),
   MA('1. Draw a line. (5 marks)',['Earth','Mars','Jupiter','Saturn','Mercury'],['we live here','the red planet','the biggest planet','has rings','closest to the Sun']),
   CH('2. Circle. (5 marks)',[['The Sun is a ...',['star','planet'],0],['There are ... planets.',['eight','ten'],0],['Earth is planet number ...',['3','5'],0],['The planets go around the ...',['Sun','Moon'],0],['The hottest planet is ...',['Venus','Neptune'],0]])),
  pg('Topic Test: Our Solar System (2)','Add up your marks from both pages.','Check day and night, the Moon and space travel.',
   CP('3. Day or night? Circle. (4 marks)',[['sun','the Sun is up',0],['star','stars shine',1],['owl','owls hunt',1],['soccer-ball','we play outside',0]],DN),
   CH('4. True or false? Circle. (4 marks)',[['The Moon goes around the Earth.',0],['Astronauts go to space in a rocket.',0],['The Moon makes its own light.',1],['We should look straight at the Sun.',1]],TF),
   DR('5. Draw Earth and the Moon. (2 marks)',140),
   HOW),
  pg('Word Mat: Our Solar System','Keep this mat on the table. Point to each picture and say the word.','Know the planets, the Sun, the Moon and space words.',
   CN(['sun','globe-showing-asia-australia','full-moon','star'],'The Sun is a star. Earth is a planet. The Moon goes around the Earth.','Sun, Earth and Moon'),
   NO('<b>The eight planets</b><br>1 Mercury · 2 Venus · 3 Earth · 4 Mars · 5 Jupiter · 6 Saturn · 7 Uranus · 8 Neptune'),
   NO('<b>Planet facts</b><br>Mercury: closest to the Sun · Venus: hottest · Earth: our home · Mars: red · Jupiter: biggest · Saturn: rings'),
   CN(['rocket','astronaut','telescope','satellite'],'rocket · astronaut · telescope · satellite','Space words'),
   BK(['Sun','star','planet','Earth','Moon','orbit','spin','day','night','space']),
   DR('Draw a rocket.',110))]);

 /* ---- Topic 12: Food we eat ---- */
 mo(41,'Why We Eat',
  CH('Circle.',[['Food gives us ...',['energy','sleep'],0],['Milk helps our bones and ... grow strong.',['teeth','hair'],0],['Fruit and vegetables keep us ...',['healthy','sleepy'],0]]));
 mo(42,'Name the Food',
  CN(['flatbread','curry-rice','meat-on-bone','glass-of-milk'],'In Pakistan we eat roti, rice, daal, sabzi, meat and chicken. We drink milk, lassi and water.','Food at home'),
  BK(['banana','grapes','bread','honey']),
  FP('Write the food word.',[['banana','{{banana}}'],['grapes','{{grapes}}'],['bread','{{bread}}'],['honey-pot','{{honey}}']],2));
 mo(43,'Everyday or Sometimes?',
  CP('Everyday or sometimes? Circle.',[['banana','banana',0],['french-fries','chips',1],['glass-of-milk','milk',0],['candy','sweets',1],['cooked-rice','rice',0],['hamburger','burger',1]],ES));
 mo(44,'Where Does It Come From?',
  CN(['cow','chicken','honeybee','sheaf-of-rice'],'Some food comes from animals: milk from cows, eggs from hens and honey from bees. Some food comes from plants: roti from wheat, fruit from trees and vegetables from the farm.','Where food comes from'),
  CP('Where does it come from? Circle.',[['glass-of-milk','milk',0],['egg','egg',1],['honey-pot','honey',2],['flatbread','roti',3]],['a cow','a hen','bees','wheat']));
 mo(45,'Plant or Animal?',
  CN(['carrot','egg'],'Food from plants: fruit, vegetables, rice, wheat and daal. Food from animals: milk, eggs, meat, fish, cheese and honey.','Plants and animals'),
  SO('Write each food under plant or animal.',['plant','animal'],['banana','meat','daal','fish','potato','honey'],[0,1,0,1,0,1]));
 mo(46,'Meals of the Day',
  CP('Which meal? Circle.',[['egg','paratha and egg in the morning',0],['curry-rice','rice and daal at midday',1],['meat-on-bone','roti and curry in the evening',2]],MEAL),
  NO('<b>Breakfast is important</b><br>A good breakfast gives us energy for school. Milk, eggs, paratha, fruit and porridge are good breakfast foods.'),
  WR('Write.',['For breakfast I ate ______________________.']));
 mo(47,'Good Eating Habits',
  CN(['soap','fork-and-knife-with-plate','potable-water'],'Wash your hands before you eat. Sit down to eat. Chew slowly. Do not waste food. Drink clean water.','Good eating habits'),
  CY('At mealtime. Say the order.',[['soap','wash hands'],['fork-and-knife-with-plate','sit at the table'],['bowl-with-spoon','eat slowly'],['soap','wash hands again']]),
  CH('Good habit or bad habit? Circle.',[['wasting food',1],['saying thank you for the food',0],['sharing with a friend',0]],['good habit','bad habit']));
 mo(48,'Food at Home',
  F('Write.',['Ammi made {{daal}} and rice.','Hira ate a {{roti}} with her daal.'],1),
  CH('True or false? Circle.',[['Abbu made a salad.',0],['They had ice cream for pudding.',1],['The mango was sweet.',0]],TF),
  DR('Draw your family at dinner.',110));
 mo(49,'Food Sums',
  WP('More food sums.',['There are 3 bananas and 3 apples. That is {{6}} fruits.','Dada buys 10 eggs. 4 break. {{6}} eggs are left.','There are 2 plates. Each plate has 2 roti. That is {{4}} roti.','I have 7 grapes. I eat 2. {{5}} grapes are left.','Nani makes 5 ladoos and 5 more. That is {{10}} ladoos.']));
 mo(50,'My Healthy Plate',
  CN(['green-salad','cooked-rice','egg','glass-of-milk'],'A healthy plate has lots of fruit and vegetables, some roti or rice, and some daal, eggs, meat or fish. Drink water or milk.','A healthy plate'),
  CH('Circle the healthier choice.',[['',['an apple','sweets'],0],['',['water','a fizzy drink'],0],['',['daal and rice','chips'],0]]));
 addPages(S,'Food we eat',[
  pg('Food Warm-up ★','Start here if food words are new. Name the foods in your kitchen together.','Name common foods with help.',
   CN(['red-apple','flatbread','glass-of-milk','egg'],'apple · roti · milk · egg','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['red-apple','{{a}}pple'],['egg','{{e}}gg'],['glass-of-milk','{{m}}ilk'],['banana','{{b}}anana']],2),
   CP('B. Fruit or vegetable? Circle.',[['mango','mango',0],['carrot','carrot',1],['grapes','grapes',0],['potato','potato',1]],['fruit','vegetable']),
   DR('C. Draw your favourite fruit.',120)),
  pg('Food Challenge ★★★','A grown-up reads each question. Think carefully.','Sort foods, plan meals and choose healthy habits.',
   CH('A. Which one does not belong? Circle it.',[['fruit',['mango','banana','carrot'],2],['from animals',['milk','egg','rice'],2],['everyday food',['daal','apple','sweets'],2]]),
   CH('B. What am I? Circle.',[['I come from a hen.',['an egg','a mango'],0],['Bees make me.',['honey','bread'],0],['I am the meal we eat in the morning.',['breakfast','dinner'],0],['Roti is made from me.',['wheat','milk'],0]]),
   CH('C. True or false? Circle.',[['We wash our hands before we eat.',0],['Sweets are everyday food.',1],['Milk comes from a cow.',0],['Lunch is in the morning.',1]],TF),
   WP('D. Listen and count.',['Ammi cuts 1 apple into 4 pieces and 1 more into 4 pieces. That is {{8}} pieces.','There are 9 roti. We eat 5. {{4}} roti are left.'])),
  pg('Topic Test: Food We Eat (1)','A grown-up reads each question and marks the test out of 20.','Check food names and everyday and sometimes foods.',
   SC(20,10,16),
   CP('1. Fruit or vegetable? Circle. (4 marks)',[['banana','banana',0],['broccoli','broccoli',1],['grapes','grapes',0],['onion','onion',1]],['fruit','vegetable']),
   CP('2. Everyday or sometimes? Circle. (6 marks)',[['red-apple','apple',0],['candy','sweets',1],['glass-of-milk','milk',0],['french-fries','chips',1],['egg','egg',0],['hamburger','burger',1]],ES)),
  pg('Topic Test: Food We Eat (2)','Add up your marks from both pages.','Check where food comes from, meals and eating habits.',
   MA('3. Draw a line. (4 marks)',['milk','eggs','honey','roti'],['a cow','a hen','bees','wheat']),
   CH('4. Circle. (4 marks)',[['We eat breakfast in the ...',['morning','night'],0],['Before we eat we wash our ...',['hands','shoes'],0],['Fish comes from an ...',['animal','plant'],0],['Daal comes from a ...',['plant','cow'],0]]),
   DR('5. Draw a healthy meal. (2 marks)',140),
   HOW),
  pg('Word Mat: Food We Eat','Keep this mat on the table. Point to each picture and say the word.','Know food words, where food comes from and healthy habits.',
   CN(['red-apple','banana','mango','carrot','potato'],'fruit: apple, banana, mango · vegetables: carrot, potato','Fruit and vegetables'),
   CN(['flatbread','cooked-rice','glass-of-milk','egg','meat-on-bone'],'roti · rice · milk · egg · meat','Food at home'),
   NO('<b>Where food comes from</b><br>cow: milk · hen: eggs · bees: honey · wheat: roti · trees: fruit'),
   NO('<b>Meals</b><br>breakfast in the morning · lunch at midday · dinner in the evening. Everyday food: fruit, vegetables, milk, daal, roti. Sometimes food: sweets, chips, fizzy drinks.'),
   BK(['food','fruit','vegetable','milk','egg','roti','breakfast','lunch','dinner','healthy']),
   DR('Draw a fruit and a vegetable.',100))]);
});

/* D80: KG General Knowledge topics 13 to 15 (Clothes for each season; Places in our town; Winter animals and birds).
   Same method as D79: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat.
   Also tops up four D79 pages that were just under 0.75 (no new marks). Match blocks: the right column is written in answer order. */
DEPTH.push(({addPages})=>{const S='kg-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SW=['summer','winter'],HC=['hot day','cold day'],GN=['good','not good'],WIN=['sleeps all winter','flies away','grows thick fur'];

 /* ---- D79 pages just under 0.75 ---- */
 mo(133,'Topic Test: Festivals (1)',DR('Draw and colour a kite for Basant. (no marks)',80));
 mo(138,'Topic Test: Birds and Insects (1)',DR('Draw and colour a butterfly. (no marks)',60));
 mo(140,'Word Mat: Birds and Insects',NO('<b>Did you know?</b><br>A bee does a little dance to tell the other bees where to find flowers.'));
 mo(143,'Topic Test: Our Solar System (1)',DR('Draw and colour the Sun and Saturn. (no marks)',80));

 /* ---- Topic 13: Clothes for each season ---- */
 mo(51,'Weather and Clothes',
  CH('Circle the right word.',[['In summer we wear ... clothes.',['light','thick'],0],['In winter we wear ... clothes.',['warm','thin'],0],['On a rainy day we wear a ...',['raincoat','swimsuit'],0]]),
  NO('<b>Did you know?</b><br>Light colours like white keep us cooler in the hot sun. Dark colours soak up the heat.'));
 mo(52,'Name the Clothes',
  CN(['coat','gloves','scarf','socks'],'coat · gloves · scarf · socks','Warm clothes'),
  CP('Hot day or cold day? Circle.',[['shorts','shorts',0],['gloves','gloves',1],['sunglasses','sunglasses',0],['scarf','scarf',1],['thong-sandal','sandals',0],['coat','coat',1]],HC),
  F('Write the missing letter.',['c{{a}}p','co{{a}}t','s{{o}}cks','sc{{a}}rf'],2));
 mo(53,'What Should I Wear?',
  CN(['sun','cloud-with-rain','wind-face','cloud-with-snow'],'Look at the sky before you get dressed. Sunny: wear light clothes and a cap. Windy: wear a jacket. Rainy: wear a raincoat. Snowy: wear a thick coat, gloves and boots.','Look at the weather'),
  CP('What should I take? Circle.',[['sun','a sunny day',0],['cloud-with-rain','a rainy day',1],['cloud-with-snow','a snowy day',2],['beach-with-umbrella','a hot day at the beach',0]],['a cap','an umbrella','gloves']),
  WR('Look outside today. Write.',['Today it is ______________. I am wearing ______________.']));
 mo(54,'Cotton and Wool',
  CN(['ewe','scissors','socks'],'Wool is cut from a sheep. It does not hurt the sheep: the wool grows back, like our hair. The wool is spun into yarn and knitted into sweaters, socks and shawls.','From sheep to sweater'),
  CH('Circle.',[['Wool comes from a ...',['sheep','hen'],0],['Cotton is ...',['thin and light','thick and heavy'],0],['A woolly shawl keeps us ...',['warm','wet'],0]]),
  NO('<b>Did you know?</b><br>Cotton grows on a plant. Farmers in Punjab and Sindh grow lots of cotton.'));
 mo(55,'Summer or Winter?',
  CN(['sun','t-shirt','shorts','snowflake','coat'],'Summer: T-shirt, shorts, sandals, sunhat. Winter: coat, sweater, gloves, shawl, woolly hat.','Summer clothes, winter clothes'),
  CP('Summer or winter? Circle.',[['t-shirt','T-shirt',0],['coat','coat',1],['sunglasses','sunglasses',0],['gloves','gloves',1],['shorts','shorts',0],['scarf','scarf',1]],SW));
 mo(56,'Pick the Right One',
  CN(['umbrella-with-rain-drops','sunglasses','gloves','hiking-boot'],'umbrella: keeps the rain off · sunglasses: protect our eyes · gloves: keep our hands warm · boots: keep our feet dry','What is it for?'),
  MA('Draw a line.',['umbrella','sunglasses','gloves','boots'],['keeps the rain off','protect our eyes from bright sun','keep our hands warm','keep our feet dry in snow']),
  CH('Which one is silly? Circle it.',[['On a hot day ...',['a T-shirt','a thick coat'],1],['In the snow ...',['boots','sandals'],1],['In the rain ...',['a raincoat','sunglasses'],1]]));
 mo(57,'A Trip to Murree',
  CH('Circle.',[['Where did Sana go?',['Murree','Karachi'],0],['What was the weather like?',['cold and snowy','hot and sunny'],0],['What did Sana take for her hands?',['gloves','socks'],0]]),
  NO('<b>Did you know?</b><br>Murree is a hill town near Islamabad. It is high up in the hills, so it is cold and it often snows in winter.'),
  WR('What would you pack for Murree? Write.',['I would pack ______________ and ______________.']));
 mo(58,'Getting Dressed',
  CN(['sunrise','socks','coat'],'On a cold morning we get dressed in order. Vest and shirt first, then a sweater, then socks and shoes, and a coat last of all.','Getting dressed'),
  CH('What goes on first? Circle.',[['',['socks','shoes'],0],['',['shirt','coat'],0],['',['vest','sweater'],0]]));
 mo(59,'Clothes Sums',
  WP('More clothes sums.',['Ammi buys 2 caps for Ali and 2 for Hira. That is {{4}} caps.','There are 8 socks on the line. 3 fall down. {{5}} are still on the line.','A coat has 5 buttons. 1 is lost. Now it has {{4}} buttons.','Dada has 4 shawls. He gives 1 to Nani. He has {{3}} shawls left.']),
  F('Count the pairs.',['2 gloves make {{1}} pair.','4 socks make {{2}} pairs.','6 shoes make {{3}} pairs.'],1));
 mo(60,'Dress for a Season',
  CH('Circle what you would wear.',[['in summer',['a cotton kurta','a woolly hat'],0],['in winter',['a sweater','shorts'],0],['in the rain',['a raincoat','sunglasses'],0]]),
  BK(['T-shirt','coat','scarf','cap','gloves','sandals']),
  NO('<b>Talk about it</b><br>What do you wear to school in winter? What do you wear at home in summer?'));
 addPages(S,'Clothes for each season',[
  pg('Clothes Warm-up ★','Start here if clothes words are new. Open the cupboard together and name the clothes.','Name clothes for hot and cold days with help.',
   CN(['t-shirt','coat','billed-cap','socks'],'T-shirt · coat · cap · socks','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['t-shirt','{{T}}-shirt'],['coat','{{c}}oat'],['socks','{{s}}ocks'],['gloves','{{g}}loves']],2),
   CP('B. Hot day or cold day? Circle.',[['shorts','shorts',0],['coat','coat',1],['sunglasses','sunglasses',0],['gloves','gloves',1]],HC),
   DR('C. Draw yourself in your coat.',120)),
  pg('Clothes Challenge ★★★','A grown-up reads each question. Think carefully.','Choose clothes for the weather and know cotton and wool.',
   CH('A. Which one does not belong? Circle it.',[['winter clothes',['coat','gloves','shorts'],2],['summer clothes',['T-shirt','sandals','scarf'],2],['a rainy day',['umbrella','raincoat','sunglasses'],2]]),
   CH('B. What am I? Circle.',[['I keep your hands warm.',['gloves','socks'],0],['I am made from sheep\'s wool.',['a sweater','a T-shirt'],0],['I keep the rain off your head.',['an umbrella','a cap'],0],['I protect your eyes from the bright sun.',['sunglasses','a scarf'],0]]),
   CH('C. True or false? Circle.',[['Wool keeps us warm.',0],['We wear gloves in hot summer.',1],['Cotton is light and cool.',0],['We wear boots in the snow.',0]],TF),
   WP('D. Listen and count.',['Ali has 3 pairs of socks. That is {{6}} socks.','There are 7 coats on the hooks. 2 children take theirs. {{5}} coats are left.'])),
  pg('Topic Test: Clothes for Each Season (1)','A grown-up reads each question and marks the test out of 20.','Check summer and winter clothes and clothes for the weather.',
   SC(20,10,16),
   CP('1. Summer or winter? Circle. (6 marks)',[['t-shirt','T-shirt',0],['coat','coat',1],['shorts','shorts',0],['gloves','gloves',1],['thong-sandal','sandals',0],['scarf','scarf',1]],SW),
   MA('2. Draw a line. (4 marks)',['It is hot and sunny.','It is raining.','It is snowing.','It is windy.'],['a cap','an umbrella','boots and gloves','a jacket']),
   DR('Draw and colour a woolly hat. (no marks)',80)),
  pg('Topic Test: Clothes for Each Season (2)','Add up your marks from both pages.','Check cotton, wool and getting dressed.',
   CH('3. Circle. (4 marks)',[['Wool comes from a ...',['sheep','cow'],0],['Cotton keeps us ...',['cool','wet'],0],['We put on socks before ...',['shoes','a vest'],0],['A woolly shawl keeps us ...',['warm','cold'],0]]),
   CH('4. True or false? Circle. (4 marks)',[['We wear gloves on our hands.',0],['We wear shorts in the snow.',1],['Sunglasses protect our eyes.',0],['A raincoat keeps us dry.',0]],TF),
   DR('5. Draw what you wear on a rainy day. (2 marks)',140),
   HOW),
  pg('Word Mat: Clothes for Each Season','Keep this mat on the table. Point to each picture and say the word.','Know clothes for each season and what they are made of.',
   CN(['t-shirt','shorts','billed-cap','sunglasses','thong-sandal'],'T-shirt · shorts · cap · sunglasses · sandals','Summer clothes'),
   CN(['coat','scarf','gloves','socks','hiking-boot'],'coat · scarf · gloves · socks · boots','Winter clothes'),
   NO('<b>Weather and clothes</b><br>sunny: cap and light clothes · rainy: raincoat and umbrella · windy: jacket · snowy: coat, gloves and boots'),
   NO('<b>Cloth</b><br>Cotton grows on a plant. It is thin and cool. Wool comes from sheep. It is thick and warm.'),
   BK(['clothes','summer','winter','rainy','cotton','wool','coat','gloves','scarf','cap']),
   DR('Draw your favourite clothes.',100))]);

 /* ---- Topic 14: Places in our town ---- */
 mo(61,'Our Town',
  CP('Why do we go here? Circle.',[['school','school',0],['hospital','hospital',1],['national-park','park',2],['convenience-store','shop',3]],['to learn','to get well','to play','to buy things']));
 mo(62,'Name the Place',
  CP('Where am I? Circle.',[['books','I read books here.',0],['syringe','I get an injection here.',1],['shopping-cart','I push a trolley here.',2],['playground-slide','I go down the slide here.',3]],['library','hospital','shop','park']),
  F('Write the missing letter.',['sch{{o}}ol','sh{{o}}p','p{{a}}rk','b{{a}}nk'],2));
 mo(63,'Who Works Here?',
  CN(['teacher','health-worker','firefighter','police-officer'],'Many helpers work in our town. A teacher works at school. Doctors and nurses work at the hospital. Firefighters work at the fire station. Police officers keep us safe.','Helpers in our town'),
  CH('Who am I? Circle.',[['I sell fruit and vegetables.',['a shopkeeper','a pilot'],0],['I bring letters to your house.',['a postman','a farmer'],0],['I drive the bus.',['a bus driver','a cook'],0]]),
  WP('Listen and count.',['3 doctors and 2 nurses work at the hospital. That is {{5}} helpers.']));
 mo(64,'Where Do We Go?',
  CP('Where do we go? Circle.',[['envelope','to post a letter',0],['money-bag','to keep money safe',1],['train','to catch a train',2]],['post office','bank','station']),
  CH('True or false? Circle.',[['We catch a train at the bank.',1],['We post letters at the post office.',0],['We keep money safe at the bank.',0],['We buy stamps at the park.',1]],TF));
 mo(65,'Places and Things',
  CN(['books','stethoscope','shopping-cart'],'Each place has its own things. A school has books and desks. A hospital has beds and medicine. A shop has shelves and trolleys.','Things in places'),
  MA('Draw a line.',['swings and slides','stamps and letters','trains and tickets','bread and milk'],['park','post office','station','shop']),
  CH('Which one does not belong? Circle it.',[['at school',['books','pencils','a fire engine'],2],['at the park',['swings','a slide','a stethoscope'],2]]));
 mo(66,'Getting There',
  CP('How do they go? Circle.',[['bus','Ali goes to school in a ...',0],['auto-rickshaw','Ammi goes to the shop in a ...',1],['bicycle','Bilal rides to the park on a ...',2]],['bus','rickshaw','bicycle']),
  CH('Road safety. Circle.',[['We cross the road at the ...',['zebra crossing','middle of the road'],0],['A red light means ...',['stop','go'],0],['When we cross, we hold a grown-up\'s ...',['hand','bag'],0]]));
 mo(67,'Sort the Places',
  CN(['school','national-park','hospital'],'Some places help us learn: school and library. Some places are for play: park and stadium. Some places help us when we need help: hospital, police station and fire station.','Why we go'),
  CP('Learn, play or get help? Circle.',[['books','library',0],['stadium','stadium',1],['police-car','police station',2],['school','school',0],['playground-slide','park',1],['ambulance','hospital',2]],['to learn','to play','to get help']));
 mo(68,'Read the Map',
  CH('More map questions. Circle.',[['What is next to the Bank?',['Post office','Park'],0],['What is above the Park?',['School','Station'],0],['What is in the top right corner?',['Mosque','Station'],0]]));
 mo(69,'Town Sums',
  WP('More town sums.',['A bus has 6 people. 3 more get on. Now there are {{9}} people.','There are 10 letters at the post office. The postman takes 4. {{6}} are left.','Ali buys 2 eggs and 3 apples at the shop. That is {{5}} things.','There are 4 cars at the petrol pump. 1 drives away. {{3}} cars are left.']),
  DR('Draw 5 houses in a row.',90));
 mo(70,'My Town',
  CH('Where would you go? Circle.',[['I have a toothache.',['the dentist','the park'],0],['I want to buy a toy.',['the shop','the post office'],0],['There is a fire!',['call the fire station','go to the bank'],0]]),
  BK(['town','school','hospital','park','shop','bank','station','road']),
  WR('Write.',['I live in ______________.']));
 addPages(S,'Places in our town',[
  pg('Town Warm-up ★','Start here if these words are new. Name the places you pass on the way to school.','Name places in town with help.',
   CN(['house','school','hospital','convenience-store'],'house · school · hospital · shop','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['school','{{s}}chool'],['house','{{h}}ouse'],['bank','{{b}}ank'],['national-park','{{p}}ark']],2),
   MA('B. Draw a line.',['school','hospital','park'],['learn','get well','play']),
   DR('C. Draw your house.',120)),
  pg('Town Challenge ★★★','A grown-up reads each question. Think carefully.','Know what each place is for and who works there.',
   CH('A. Which one does not belong? Circle it.',[['places to learn',['school','library','petrol pump'],2],['things at a hospital',['bed','stethoscope','swing'],2],['people at school',['teacher','pupil','pilot'],2]]),
   CH('B. Where am I? Circle.',[['I am full of books to borrow.',['a library','a bank'],0],['Trains stop here.',['a station','a shop'],0],['You buy stamps here.',['a post office','a park'],0],['Fire engines wait here.',['a fire station','a school'],0]]),
   CH('C. True or false? Circle.',[['A doctor works at a hospital.',0],['We keep money at the park.',1],['We cross at a zebra crossing.',0],['A postman brings letters.',0]],TF),
   WP('D. Listen and count.',['On my road there are 4 houses and 3 shops. That is {{7}} places.','A town has 2 parks and 2 schools. That is {{4}} places.'])),
  pg('Topic Test: Places in Our Town (1)','A grown-up reads each question and marks the test out of 20.','Check places in town and who works there.',
   SC(20,10,16),
   CH('1. Why do we go here? Circle. (6 marks)',[['school',0],['hospital',1],['park',2],['library',0],['clinic',1],['playground',2]],['to learn','to get well','to play']),
   MA('2. Draw a line. (4 marks)',['teacher','doctor','firefighter','police officer'],['school','hospital','fire station','police station']),
   DR('Draw and colour a fire engine. (no marks)',150)),
  pg('Topic Test: Places in Our Town (2)','Add up your marks from both pages.','Check more places and road safety.',
   CH('3. Circle. (4 marks)',[['We post letters at the ...',['post office','bank'],0],['We catch a train at the ...',['station','shop'],0],['We keep money safe at the ...',['bank','park'],0],['We buy milk at the ...',['shop','school'],0]]),
   CH('4. True or false? Circle. (4 marks)',[['A red light means stop.',0],['We play in the road.',1],['We cross at a zebra crossing.',0],['Doctors work at the fire station.',1]],TF),
   DR('5. Draw your favourite place in town. (2 marks)',140),
   HOW),
  pg('Word Mat: Places in Our Town','Keep this mat on the table. Point to each picture and say the word.','Know places in town, who works there and how we get there.',
   CN(['house','school','hospital','mosque','national-park'],'house · school · hospital · mosque · park','Places'),
   CN(['convenience-store','post-office','bank','station','bus-stop'],'shop · post office · bank · station · bus stop','More places'),
   NO('<b>Who works where?</b><br>teacher: school · doctor and nurse: hospital · firefighter: fire station · police officer: police station · shopkeeper: shop · postman: post office'),
   NO('<b>Getting around</b><br>walk · bicycle · rickshaw · bus · car · train. Cross at the zebra crossing. Red means stop, green means go.'),
   BK(['town','place','road','school','hospital','park','shop','bank','station','map']),
   DR('Draw a map of your street.',100))]);

 /* ---- Topic 15: Winter animals and birds ---- */
 mo(71,'Keeping Warm',
  CP('How does it keep warm? Circle.',[['ewe','sheep',0],['polar-bear','polar bear',0],['duck','duck',1],['penguin','penguin',1]],['thick fur or wool','feathers']),
  CH('Circle.',[['A bear has thick ...',['fur','scales'],0],['A bird fluffs up its ...',['feathers','legs'],0],['Penguins stand close together to keep ...',['warm','wet'],0]]));
 mo(72,'Sleeping Through Winter',
  CH('True or false? Circle.',[['Hibernation is a long winter sleep.',0],['Bears sleep in a safe den.',0],['Cows hibernate.',1]],TF),
  NO('<b>Getting ready</b><br>Before winter a bear eats lots of food and gets fat. The fat keeps it going while it sleeps.'));
 mo(73,'Birds That Travel',
  CN(['swan','duck','eagle'],'Many birds that visit Pakistan in winter come from cold Siberia, far to the north. They rest on lakes and wetlands in Sindh and Punjab.','Winter visitors'),
  WP('Listen and count.',['10 cranes land on the lake. 4 fly on. {{6}} cranes stay.','2 ducks swim. 5 more land. That is {{7}} ducks.']));
 mo(74,'Snow Animals',
  CN(['polar-bear','penguin','leopard','goat'],'Some animals live where it snows a lot. The polar bear and the penguin live in icy lands. The snow leopard and the markhor live high in the snowy mountains of Pakistan.','Animals of snow and ice'),
  CP('Where does it live? Circle.',[['polar-bear','polar bear',0],['penguin','penguin',0],['leopard','snow leopard',1],['goat','markhor',1]],['icy lands','snowy mountains']),
  NO('<b>Did you know?</b><br>The markhor is the national animal of Pakistan.'));
 mo(75,'How Do They Stay Warm?',
  CP('How does it stay warm? Circle.',[['frog','frog',2],['ewe','sheep',0],['owl','owl',1],['fox','fox',0]],['thick fur or wool','fluffy feathers','sleeps all winter']),
  CH('True or false? Circle.',[['Animals buy coats in winter.',1],['Fur keeps animals warm.',0],['Ducks have waterproof feathers.',0]],TF));
 mo(76,'Storing Food',
  CN(['honeybee','honey-pot','mouse'],'Other animals save food too. Bees store honey in their hive to eat in winter. Some mice store seeds in their burrow.','More food savers'),
  CH('True or false? Circle.',[['Bees store honey for winter.',0],['There is lots of food in winter.',1],['Squirrels hide nuts in autumn.',0]],TF));
 mo(77,'Sort the Animals',
  CP('What does it do in winter? Circle.',[['hedgehog','hedgehog',0],['swan','swan',1],['wolf','wolf',2],['frog','frog',0]],WIN),
  CH('Which one does not belong? Circle it.',[['sleep all winter',['bear','hedgehog','duck'],2],['fly away',['crane','duck','wolf'],2]]));
 mo(78,'Helping Birds in Winter',
  CN(['bird','sheaf-of-rice','potable-water','nest-with-eggs'],'Winter is hard for birds. Food is hard to find and water can freeze. We can help: put out grain and clean water, and never disturb a nest.','Helping birds'),
  CP('Good for birds? Circle.',[['sheaf-of-rice','grain on the roof',0],['potable-water','a bowl of clean water',0],['nest-with-eggs','taking eggs from a nest',1],['cat','letting a cat chase birds',1]],GN),
  DR('Draw a bird drinking from a water bowl.',110));
 mo(79,'Winter Animal Sums',
  WP('More winter sums.',['A penguin has 2 eggs. Another penguin has 1 egg. That is {{3}} eggs.','8 swans are on the lake. 4 fly away. {{4}} swans are left.','A polar bear catches 2 fish, then 3 more. It has {{5}} fish.','6 birds drink at the bowl. 1 more comes. Now {{7}} birds drink.']),
  DR('Draw 5 snowflakes.',90));
 mo(80,'My Winter Animal',
  CH('Circle.',[['A long winter sleep is called ...',['hibernation','a holiday'],0],['Birds that fly to warm places ...',['travel','hide'],0],['A squirrel hides ... for winter.',['nuts','toys'],0]]),
  BK(['winter','fur','feathers','fat','hibernate','nest','snow','cold']),
  NO('<b>Talk about it</b><br>Which winter animal do you like best? How does it keep warm?'));
 addPages(S,'Winter animals and birds',[
  pg('Winter Animals Warm-up ★','Start here if these words are new. Look at animal pictures together and talk about fur and feathers.','Name winter animals and how they keep warm with help.',
   CN(['polar-bear','penguin','duck','bear'],'polar bear · penguin · duck · bear','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['bear','{{b}}ear'],['duck','{{d}}uck'],['fox','{{f}}ox'],['penguin','{{p}}enguin']],2),
   CP('B. Fur or feathers? Circle.',[['polar-bear','polar bear',0],['duck','duck',1],['fox','fox',0],['owl','owl',1]],['fur','feathers']),
   DR('C. Draw a bear asleep in its den.',120)),
  pg('Winter Animals Challenge ★★★','A grown-up reads each question. Think carefully.','Explain how animals and birds get through the winter.',
   CH('A. Which one does not belong? Circle it.',[['have feathers',['duck','penguin','fox'],2],['sleep all winter',['bear','hedgehog','crane'],2],['live in snow and ice',['polar bear','penguin','camel'],2]]),
   CH('B. What am I? Circle.',[['I sleep all winter in a den.',['a bear','a duck'],0],['I am a bird. I swim in icy seas but I cannot fly.',['a penguin','a crane'],0],['I hide nuts in autumn.',['a squirrel','a polar bear'],0],['I am the national animal of Pakistan.',['the markhor','the lion'],0]]),
   CH('C. True or false? Circle.',[['Some birds fly to Pakistan in winter.',0],['Hibernation is a long sleep.',0],['A polar bear has thin fur.',1],['Animals wear coats from shops.',1]],TF),
   WP('D. Listen and count.',['A squirrel hides 5 nuts. It finds 3 in winter. {{2}} nuts are still hidden.','4 swans and 4 ducks rest on the lake. That is {{8}} birds.'])),
  pg('Topic Test: Winter Animals and Birds (1)','A grown-up reads each question and marks the test out of 20.','Check what animals do in winter and how they keep warm.',
   SC(20,10,16),
   CH('1. What does it do in winter? Circle. (6 marks)',[['bear',0],['duck',1],['wolf',2],['hedgehog',0],['swan',1],['fox',2]],['sleeps','flies away','grows fur']),
   MA('2. Draw a line. (4 marks)',['sheep','duck','polar bear','squirrel'],['thick wool','waterproof feathers','thick white fur','hides nuts']),
   DR('Draw and colour a penguin. (no marks)',100)),
  pg('Topic Test: Winter Animals and Birds (2)','Add up your marks from both pages.','Check winter words and helping birds.',
   CH('3. Circle. (4 marks)',[['A long winter sleep is called ...',['hibernation','a holiday'],0],['A squirrel collects nuts in ...',['autumn','winter'],0],['The markhor lives in the ...',['mountains','sea'],0],['A penguin has ...',['feathers','fur'],0]]),
   CH('4. Good for birds in winter? Circle. (4 marks)',[['a bowl of clean water',0],['grain on the roof',0],['chasing birds',1],['taking eggs from a nest',1]],GN),
   DR('5. Draw a winter animal keeping warm. (2 marks)',140),
   HOW),
  pg('Word Mat: Winter Animals and Birds','Keep this mat on the table. Point to each picture and say the word.','Know winter animals, winter birds and ways to keep warm.',
   CN(['polar-bear','penguin','leopard','goat'],'polar bear · penguin · snow leopard · markhor','Animals of snow and ice'),
   CN(['bear','hedgehog','frog'],'bear · hedgehog · frog','They sleep all winter'),
   CN(['duck','swan'],'ducks · cranes · swans','Birds that travel'),
   NO('<b>Ways to keep warm</b><br>thick fur · wool · fluffy feathers · a layer of fat · sleeping in a den · huddling together'),
   BK(['winter','cold','snow','fur','feathers','fat','hibernate','travel','den','nest']),
   DR('Draw your favourite winter animal.',90))]);
});
