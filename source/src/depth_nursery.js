/* Content depth for this grade: DEPTH.push(({more,addPages,addPaper})=>{...}). See depth_g1.js and CLAUDE.md "Content depth". */

/* P1: Nursery Term 2 Practice Papers (Maths, English, Urdu, General Knowledge), 10 pages each (P1, then P1b), marks on every question */
DEPTH.push(({addPaper})=>{
 const HOW=['How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']];
 addPaper('nursery-maths',[
  pg('Maths Practice Paper (1)','Answer every question. A grown-up reads each question aloud and marks it out of 112.','Practise numbers to 20 for the end of term test.',
   NO('Score: ______ / 112<br>★ 0 to 55 keep practising &nbsp; ★★ 56 to 86 good work &nbsp; ★★★ 87 to 112 super!'),
   CT('1. Count and write the number. (4 marks)',[[11,'star'],[14,'heart'],[17,'circle'],[20,'square']]),
   BX('2. Write the missing numbers. (4 marks)',['10|11|{{12}}|13|{{14}}|15','16|{{17}}|18|{{19}}|20']),
   CH('3. Circle the bigger number. (3 marks)',[['11 or 15',['11','15'],1],['18 or 13',['18','13'],0],['20 or 16',['20','16'],0]])),
  pg('Maths Practice Paper (2)','Look at each picture carefully before you circle.','Practise big and small, tall and short, and shapes.',
   CP('4. Circle big or small. (4 marks)',[['elephant','an elephant',0],['ant','an ant',1],['spouting-whale','a whale',0],['mouse','a mouse',1]],['big','small']),
   CP('5. Circle tall or short. (2 marks)',[['giraffe','a giraffe',0],['potted-plant','a little plant',1]],['tall','short']),
   SP('6. Circle the right shape. (4 marks)',[['circle',['square','circle','tri'],1],['triangle',['tri','star','square'],0],['square',['heart','circle','square'],2],['star',['tri','circle','star'],2]])),
  pg('Maths Practice Paper (3)','Count each group, then add.','Practise adding with pictures and numbers.',
   {t:'picsum',h:'7. Count and add. (4 marks)',items:[[2,1,'star'],[3,2,'heart'],[4,1,'circle'],[2,2,'square']]},
   F('8. Add. (4 marks)',['1 + 1 = {{2}}','2 + 3 = {{5}}','4 + 2 = {{6}}','3 + 3 = {{6}}'],2),
   CH('9. How many sides? (2 marks)',[['A triangle has ... sides.',['3','4'],0],['A square has ... sides.',['3','4'],1]]),
   DR('10. Draw 3 circles and 2 triangles. (2 marks)',130)),
  pg('Maths Practice Paper (4)','A grown-up reads the word problems aloud. Keep going: this paper has ten pages.','Practise comparing groups and simple word problems.',
   CM('11. Circle the group with more. (2 marks)',[[6,4,'star'],[3,7,'circle']]),
   WP('12. Word problems. (4 marks)',['Ali has 2 red balloons and 2 blue balloons. How many balloons does he have? {{4}}','There are 3 ducks in the pond. 1 more comes. How many ducks are there now? {{4}}','Sara has 5 apples. Hamza has 3 apples. Who has more? {{Sara}}','Dada buys 2 oranges and 3 bananas. How many fruits does he buy? {{5}}']),
   BX('13. Count back. Fill in. (4 marks)',['10|9|{{8}}|7|{{6}}','15|{{14}}|13|12|{{11}}'])),
  pg('Maths Practice Paper (5)','Count carefully. Touch each picture as you count.','Practise numbers to 20.',
   CT('14. Count and write the number. (4 marks)',[[12,'star'],[15,'heart'],[18,'circle'],[13,'square']]),
   F('15. What comes next? (6 marks)',['12, 13, {{14}}','16, 17, {{18}}','9, 10, {{11}}','18, 19, {{20}}','5, 6, {{7}}','13, 14, {{15}}'],2),
   CH('16. Circle the smaller number. (4 marks)',[['12 or 19',['12','19'],0],['17 or 14',['17','14'],1],['20 or 11',['20','11'],1],['8 or 15',['8','15'],0]])),
  pg('Maths Practice Paper (6)','Look at the size of each thing.','Practise big and small, tall and short.',
   CP('17. Circle big or small. (4 marks)',[['bus','a bus',0],['lady-beetle','a ladybird',1],['house','a house',0],['cherries','cherries',1]],['big','small']),
   CP('18. Circle tall or short. (4 marks)',[['deciduous-tree','a tree',0],['mushroom','a mushroom',1],['office-building','a building',0],['hut','a hut',1]],['tall','short']),
   CH('19. Circle the right word. (3 marks)',[['An elephant is ... than a cat.',['bigger','smaller'],0],['A mouse is ... than a cow.',['bigger','smaller'],1],['A giraffe is ... than a goat.',['taller','shorter'],0]])),
  pg('Maths Practice Paper (7)','Shapes are all around us.','Practise circles, squares and triangles.',
   CN(['coin','window','triangular-flag'],'A circle is round and has no corners. A square has 4 equal sides and 4 corners. A triangle has 3 sides and 3 corners.','Shapes around us'),
   CP('20. What shape is it? Circle. (4 marks)',[['coin','a coin',0],['pizza','a slice of pizza',1],['window','a window',2],['triangular-flag','a flag',1]],['circle','triangle','square']),
   SP('21. Circle the right shape. (3 marks)',[['circle',['square','circle','tri'],1],['triangle',['circle','tri','heart'],1],['square',['square','star','tri'],0]]),
   F('22. How many corners? (3 marks)',['A triangle has {{3}} corners.','A square has {{4}} corners.','A circle has {{0}} corners.'],1)),
  pg('Maths Practice Paper (8)','Count both groups, then add them together.','Practise adding with pictures and numbers.',
   {t:'picsum',h:'23. Count and add. (4 marks)',items:[[3,1,'heart'],[2,4,'star'],[5,2,'circle'],[1,3,'square']]},
   F('24. Add. (6 marks)',['2 + 2 = {{4}}','1 + 4 = {{5}}','3 + 2 = {{5}}','5 + 1 = {{6}}','4 + 3 = {{7}}','2 + 6 = {{8}}'],3),
   WP('25. Word problems. (3 marks)',['There are 4 red cars and 3 blue cars. How many cars are there? {{7}}','There are 3 cats and 2 dogs. How many pets are there? {{5}}','Hina has 4 pencils. She gets 1 more. How many pencils does she have now? {{5}}'])),
  pg('Maths Practice Paper (9)','Count to 20. Ten and some more makes a teen number.','Practise counting to 20 with objects.',
   CT('26. Count and write. (4 marks)',[[16,'star'],[19,'heart'],[17,'square'],[20,'circle']]),
   BX('27. Fill in the missing numbers. (5 marks)',['11|{{12}}|13|{{14}}|15','16|17|{{18}}|{{19}}|{{20}}']),
   CH('28. Ten and some more. Circle. (3 marks)',[['10 and 3 more makes ...',['13','30'],0],['10 and 5 more makes ...',['15','51'],0],['10 and 8 more makes ...',['80','18'],1]])),
  pg('Maths Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about numbers, shapes, size and adding.',
   CH('29. True or false? Circle. (4 marks)',[['15 comes after 14.',0],['A square is round.',1],['2 + 2 = 5',1],['A giraffe is tall.',0]],TF),
   CM('30. Circle the group with more. (2 marks)',[[5,8,'heart'],[9,6,'square']]),
   WP('31. Think and solve. (3 marks)',['I am the number after 9. What am I? {{10}}','I am 1 more than 15. What am I? {{16}}','Ali has 2 apples. Sara has 2 apples too. How many apples are there in all? {{4}}']),
   WR(...HOW))]);

 addPaper('nursery-english',[
  pg('English Practice Paper (1)','Answer every question. A grown-up reads each question aloud and marks it out of 136.','Practise the sounds o, g, u, l, f, b, e and h.',
   NO('Score: ______ / 136<br>★ 0 to 67 keep practising &nbsp; ★★ 68 to 105 good work &nbsp; ★★★ 106 to 136 super!'),
   FP('1. Write the first sound. (6 marks)',[['octopus','{{o}}ctopus'],['goat','{{g}}oat'],['lion','{{l}}ion'],['fish','{{f}}ish'],['banana','{{b}}anana'],['horse','{{h}}orse']],3),
   CP('2. Does it start with e? Circle yes or no. (4 marks)',[['egg','egg',0],['elephant','elephant',0],['cat','cat',1],['bed','bed',1]],['Yes','No']),
   FP('3. Write u or l. (2 marks)',[['bug','b{{u}}g'],['leaf-fluttering-in-wind','{{l}}eaf']])),
  pg('English Practice Paper (2)','Look at each big letter. Circle its small letter partner.','Practise big (capital) and small letters.',
   CH('4. Circle the small letter partner. (6 marks)',[['A',['a','e'],0],['B',['d','b'],1],['G',['g','q'],0],['H',['n','h'],1],['L',['l','i'],0],['F',['t','f'],1]]),
   CH('5. Names start with a big letter. Circle the right one. (4 marks)',[['',['ali','Ali'],1],['',['Sara','sara'],0],['',['bilal','Bilal'],1],['',['Zoya','zoya'],0]]),
   F('6. Write the big letter. (4 marks)',['a → {{A}}','b → {{B}}','e → {{E}}','h → {{H}}'],4),
   F('7. Write the small letter. (4 marks)',['G → {{g}}','L → {{l}}','F → {{f}}','U → {{u}}'],4)),
  pg('English Practice Paper (3)','Look at each picture. Circle or write its label.','Practise reading and writing picture labels.',
   {t:'choice',h:'8. Circle the right label. (4 marks)',img:['cat','bus','sun','dog'],items:[['',['cat','sun'],0],['',['dog','bus'],1],['',['sun','cat'],0],['',['bus','dog'],1]]},
   FP('9. Write the label. (4 marks)',[['egg','{{egg}}'],['fox','{{fox}}'],['bed','{{bed}}'],['fish','{{fish}}']]),
   CP('10. Is the label right? Circle yes or no. (4 marks)',[['frog','frog',0],['duck','dog',1],['sun','sun',0],['horse','house',1]],['Yes','No'])),
  pg('English Practice Paper (4)','Say each pair out loud. Keep going: this paper has ten pages.','Practise hearing words that rhyme.',
   CH('11. Do they rhyme? Circle yes or no. (4 marks)',[['cat and hat',0],['sun and run',0],['bed and cup',1],['snow and go',0]],['Yes','No']),
   CH('12. Which word rhymes? (2 marks)',[['hat rhymes with ...',['mat','dog'],0],['fun rhymes with ...',['bed','sun'],1]]),
   CH('13. Circle the odd one out. (2 marks)',[['cap, map, dog',['cap','map','dog'],2],['fox, sun, box',['fox','sun','box'],1]]),
   BK(['mat','fun']),
   F('14. Write a rhyming word from the box. (2 marks)',['cat, hat, {{mat}}','sun, run, {{fun}}'],2),
   CH('15. Which word rhymes? (2 marks)',[['bed rhymes with ...',['red','cup'],0],['dog rhymes with ...',['hat','log'],1]])),
  pg('English Practice Paper (5)','Say each word slowly. Listen for the first sound.','Practise the sounds o, g, u and l.',
   FP('16. Write the first sound. (6 marks)',[['ox','{{o}}x'],['grapes','{{g}}rapes'],['umbrella-with-rain-drops','{{u}}mbrella'],['lemon','{{l}}emon'],['wrapped-gift','{{g}}ift'],['lady-beetle','{{l}}adybird']],3),
   CH('17. Which sound do you hear first? Circle. (4 marks)',[['log',['l','g'],0],['gum',['u','g'],1],['up',['u','o'],0],['on',['l','o'],1]]),
   CP('18. Does it start with g? Circle yes or no. (4 marks)',[['goat','goat',0],['girl','girl',0],['lion','lion',1],['umbrella-with-rain-drops','umbrella',1]],['Yes','No'])),
  pg('English Practice Paper (6)','Say each word slowly. Listen for the first sound.','Practise the sounds f, b, e and h.',
   FP('19. Write the first sound. (6 marks)',[['fox','{{f}}ox'],['soccer-ball','{{b}}all'],['chicken','{{h}}en'],['house','{{h}}ouse'],['feather','{{f}}eather'],['bus','{{b}}us']],3),
   CP('20. Does it start with h? Circle yes or no. (4 marks)',[['hamster','hamster',0],['hut','hut',0],['fish','fish',1],['bed','bed',1]],['Yes','No']),
   F('21. Write f, b, e or h. (4 marks)',['{{f}}an','{{b}}ag','{{e}}gg','{{h}}at'],4),
   CH('22. Circle the word that starts with e. (2 marks)',[['',['egg','bed'],0],['',['hen','elephant'],1]])),
  pg('English Practice Paper (7)','Every small letter has a big letter partner.','Practise big (capital) and small letters.',
   F('23. Write the big letter. (8 marks)',['o → {{O}}','g → {{G}}','u → {{U}}','l → {{L}}','f → {{F}}','e → {{E}}','h → {{H}}','b → {{B}}'],3),
   CH('24. Circle the big letter partner. (4 marks)',[['b',['D','B'],1],['h',['H','N'],0],['f',['E','F'],1],['g',['G','C'],0]]),
   CH('25. Are they partners? Circle yes or no. (4 marks)',[['A a',0],['B d',1],['H h',0],['F t',1]],['Yes','No']),
   F('26. Write the small letter. (4 marks)',['O → {{o}}','B → {{b}}','H → {{h}}','U → {{u}}'],4)),
  pg('English Practice Paper (8)','A label tells us the name of a thing.','Practise reading and writing picture labels.',
   {t:'choice',h:'27. Circle the right label. (4 marks)',img:['pig','top-hat','fox','bug'],items:[['',['pig','peg'],0],['',['cat','hat'],1],['',['fox','box'],0],['',['bag','bug'],1]]},
   FP('28. Write the label. (6 marks)',[['sun','{{sun}}'],['dog','{{dog}}'],['chicken','{{hen}}'],['bus','{{bus}}'],['cat','{{cat}}'],['fish','{{fish}}']],3),
   DR('29. Draw something that starts with b. Write its label. (2 marks)',170)),
  pg('English Practice Paper (9)','A grown-up reads the rhyme. Say it together, then answer.','Practise rhymes about winter.',
   PA('Cold, cold, winter is here,\nWarm socks on, I give a cheer!\nHat on my head, scarf so red,\nHot soup for lunch, then off to bed.'),
   CH('30. Circle the right answer. (3 marks)',[['What colour is the scarf?',['red','blue'],0],['What is for lunch?',['ice cream','hot soup'],1],['Is it winter or summer?',['winter','summer'],0]]),
   F('31. Find the rhyming word in the rhyme. (2 marks)',['head rhymes with {{red}}','here rhymes with {{cheer}}'],2),
   CP('32. Do we wear it in winter? Circle yes or no. (4 marks)',[['scarf','scarf',0],['gloves','gloves',0],['shorts','shorts',1],['coat','coat',0]],['Yes','No'])),
  pg('English Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about sounds, letters, labels and rhymes.',
   CH('33. Circle the odd one out. (3 marks)',[['hen, pen, cat',['hen','pen','cat'],2],['big, dig, sun',['big','dig','sun'],2],['fox, box, bed',['fox','box','bed'],2]]),
   CH('34. Same first sound? Circle the word. (2 marks)',[['fish and ...',['fan','bus'],0],['bat and ...',['hat','bag'],1]]),
   F('35. Fix it. Write the name with a big letter. (2 marks)',['ali → {{Ali}}','sara → {{Sara}}'],2),
   CP('36. Is the label right? Circle yes or no. (4 marks)',[['lion','lion',0],['goat','coat',1],['fox','fox',0],['egg','leg',1]],['Yes','No']),
   WR(...HOW))]);

 addPaper('nursery-urdu',[
  pg('امتحانی پرچہ (۱)|Practice paper 1','ہر سوال کریں۔ بڑے سوال پڑھ کر سنائیں اور ۹۱ میں سے نمبر دیں۔','Practise letters with dots for the end of term test.',
   NO('نمبر: ______ / ۹۱<br>★ ۰ سے ۴۴: اور مشق کریں &nbsp; ★★ ۴۵ سے ۷۰: اچھا کام &nbsp; ★★★ ۷۱ سے ۹۱: شاباش!'),
   CH('۱۔ کتنے نقطے ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['ب',0],['ت',1],['پ',2],['ق',1]],['ایک','دو','تین']),
   CH('۲۔ نقطہ اوپر ہے یا نیچے؟ (۴ نمبر)',[['ن',0],['ب',1],['ف',0],['ج',1]],['اوپر','نیچے'])),
  pg('امتحانی پرچہ (۲)|Practice paper 2','حروف جوڑ کر لفظ بنائیں اور لفظ توڑیں۔','Practise joining two letters and breaking words.',
   F('۳۔ حروف جوڑ کر لکھیں۔ (۴ نمبر)',['ب + ا = {{با}}','ک + ب = {{کب}}','د + ل = {{دل}}','س + ب = {{سب}}'],2,1),
   F('۴۔ لفظ توڑیں۔ (۴ نمبر)',['بس = {{ب}} + س','گل = گ + {{ل}}','تب = {{ت}} + ب','اب = ا + {{ب}}'],2,1),
   TR('۵۔ خوش خط لکھیں۔ (۱ نمبر)',['بس'],4),
   CH('۶۔ کتنے حروف ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['بس',0],['دل',0],['مور',1],['کتا',1]],['دو','تین'])),
  pg('امتحانی پرچہ (۳)|Practice paper 3','تصویر دیکھیں اور صحیح جواب پر دائرہ لگائیں۔','Practise two-letter picture words and winter words.',
   {t:'choice',h:'۷۔ تصویر دیکھ کر صحیح لفظ پر دائرہ لگائیں۔ (۴ نمبر)',img:['mango','fire','snowflake','coat'],items:[['',['آم','آگ'],0],['',['کپ','آگ'],1],['',['برف','ٹب'],0],['',['چائے','کوٹ'],1]]},
   CH('۸۔ سردی یا گرمی؟ دائرہ لگائیں۔ (۴ نمبر)',[['مفلر',0],['آئس کریم',1],['کوٹ',0],['تربوز',1]],['سردی','گرمی']),
   F('۹۔ پہلا حرف لکھیں۔ (۲ نمبر)',['{{ک}}وٹ','{{ب}}رف'],2,1)),
  pg('امتحانی پرچہ (۴)|Practice paper 4','نظم سنیں اور ساتھ پڑھیں۔ پھر سوال کریں۔ یہ پرچہ دس صفحوں کا ہے۔','Practise a short poem and rhyming words.',
   PA('بادل آئے، بادل آئے\nساتھ میں بارش لے کر آئے\nٹپ ٹپ بوندیں، چھم چھم پانی\nخوش ہیں بچے، خوش ہیں نانی'),
   CH('۱۰۔ صحیح جواب پر دائرہ لگائیں۔ (۲ نمبر)',[['بادل اپنے ساتھ کیا لائے؟',['بارش','برف'],0],['بوندیں کیسے گرتی ہیں؟',['ٹپ ٹپ','دھم دھم'],0]]),
   BK(['نانی','اندھیرا']),
   F('۱۱۔ ہم آواز لفظ لکھیں۔ (۲ نمبر)',['پانی ۔ {{نانی}}','سویرا ۔ {{اندھیرا}}'],2,1),
   CH('۱۲۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۲ نمبر)',[['بادل سے بارش ہوتی ہے۔',0],['بارش میں ہم چھتری لیتے ہیں۔',0]],['صحیح','غلط'])),
  pg('امتحانی پرچہ (۵)|Practice paper 5','نقطے گنیں اور دیکھیں کہ نقطے کہاں ہیں۔','Practise letters with dots.',
   CH('۱۳۔ کتنے نقطے ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['ث',2],['ن',0],['چ',2],['ف',0]],['ایک','دو','تین']),
   CH('۱۴۔ نقطہ اوپر ہے یا نیچے؟ (۴ نمبر)',[['ت',0],['ج',1],['ز',0],['خ',0]],['اوپر','نیچے']),
   CH('۱۵۔ بغیر نقطے والے حرف پر دائرہ لگائیں۔ (۲ نمبر)',[['',['ب','ا'],1],['',['د','ذ'],0]])),
  pg('امتحانی پرچہ (۶)|Practice paper 6','حروف جوڑ کر لفظ بنائیں اور لفظ توڑیں۔','Practise joining two letters and breaking words.',
   F('۱۶۔ حروف جوڑ کر لکھیں۔ (۴ نمبر)',['ج + ب = {{جب}}','ک + ل = {{کل}}','ن + ل = {{نل}}','ت + ل = {{تل}}'],2,1),
   F('۱۷۔ لفظ توڑیں۔ (۴ نمبر)',['کم = {{ک}} + م','دم = د + {{م}}','پل = {{پ}} + ل','سر = س + {{ر}}'],2,1),
   TR('۱۸۔ خوش خط لکھیں۔ (۱ نمبر)',['نل'],4),
   CH('۱۹۔ کتنے حروف ہیں؟ دائرہ لگائیں۔ (۲ نمبر)',[['نل',0],['کلی',1]],['دو','تین'])),
  pg('امتحانی پرچہ (۷)|Practice paper 7','تصویر دیکھیں، لفظ پڑھیں اور پہلا حرف لکھیں۔','Practise two-letter picture words.',
   {t:'choice',h:'۲۰۔ تصویر دیکھ کر صحیح لفظ پر دائرہ لگائیں۔ (۴ نمبر)',img:['bus','red-heart','bridge-at-night','potable-water'],items:[['',['بس','دل'],0],['',['پل','دل'],1],['',['پل','نل'],0],['',['آم','نل'],1]]},
   F('۲۱۔ پہلا حرف لکھیں۔ (۴ نمبر)',['{{آ}}م','{{د}}ل','{{ب}}س','{{ن}}ل'],4,1),
   CP('۲۲۔ تصویر اور لفظ ٹھیک ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['mango','آم',0],['fire','دل',1],['bus','بس',0],['red-heart','نل',1]],['صحیح','غلط'])),
  pg('امتحانی پرچہ (۸)|Practice paper 8','سردی کے الفاظ پڑھیں اور خالی جگہ پُر کریں۔','Practise winter words.',
   CN(['snowflake','scarf','hot-beverage'],'سردی میں ٹھنڈ ہوتی ہے۔ ہم گرم کپڑے پہنتے ہیں اور گرم چائے پیتے ہیں۔ پہاڑوں پر برف گرتی ہے۔','سردی کا موسم'),
   BK(['برف','کوٹ','دستانے','چائے']),
   F('۲۳۔ خالی جگہ پُر کریں۔ (۴ نمبر)',['پہاڑوں پر {{برف}} گرتی ہے۔','میں سردی میں {{کوٹ}} پہنتا ہوں۔','ہاتھوں میں {{دستانے}} پہنو۔','دادی گرم {{چائے}} پیتی ہیں۔'],1,1),
   CH('۲۴۔ سردی یا گرمی؟ دائرہ لگائیں۔ (۲ نمبر)',[['لحاف',0],['پنکھا',1]],['سردی','گرمی'])),
  pg('امتحانی پرچہ (۹)|Practice paper 9','نظم سنیں اور ساتھ پڑھیں۔ پھر سوال کریں۔','Practise a short poem about the sun.',
   PA('سورج آیا، سورج آیا\nساتھ میں اپنے دھوپ لایا\nچڑیا بولی چوں چوں چوں\nمرغا بولا ککڑوں کوں'),
   CH('۲۵۔ صحیح جواب پر دائرہ لگائیں۔ (۳ نمبر)',[['سورج اپنے ساتھ کیا لایا؟',['دھوپ','بارش'],0],['چڑیا کیا بولی؟',['ککڑوں کوں','چوں چوں'],1],['ککڑوں کوں کون بولا؟',['مرغا','بلی'],0]]),
   BK(['لایا','کوں']),
   F('۲۶۔ ہم آواز لفظ لکھیں۔ (۲ نمبر)',['آیا ۔ {{لایا}}','چوں ۔ {{کوں}}'],2,1),
   CH('۲۷۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۲ نمبر)',[['سورج دھوپ لایا۔',0],['بلی بولی ککڑوں کوں۔',1]],['صحیح','غلط'])),
  pg('امتحانی پرچہ (۱۰)|Practice paper 10','سوچ کر جواب دیں۔ دسوں صفحوں کے نمبر جمع کریں۔','Think about letters, words, winter and poems.',
   CH('۲۸۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۴ نمبر)',[['ب کے نیچے ایک نقطہ ہے۔',0],['ت کے اوپر تین نقطے ہیں۔',1],['د + ل = دل',0],['گرمی میں برف گرتی ہے۔',1]],['صحیح','غلط']),
   CH('۲۹۔ الگ لفظ پر دائرہ لگائیں۔ (۲ نمبر)',[['کوٹ، مفلر، پنکھا',['کوٹ','مفلر','پنکھا'],2],['بارش، بادل، آم',['بارش','بادل','آم'],2]]),
   DR('۳۰۔ سورج اور بادل کی تصویر بنائیں۔ (۲ نمبر)',110),
   WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']))]);

 addPaper('nursery-gk',[
  pg('General Knowledge Practice Paper (1)','Answer every question. A grown-up reads each question aloud and marks it out of 110.','Practise my family for the end of term test.',
   NO('Score: ______ / 110<br>★ 0 to 54 keep practising &nbsp; ★★ 55 to 85 good work &nbsp; ★★★ 86 to 110 super!'),
   MA('1. Match. Write the letter in the box. (4 marks)',['Abbu','Ammi','Dada','Nani'],['my father','my mother',"Abbu's father","Ammi's mother"]),
   CP('2. Young or old? Circle. (4 marks)',[['baby','a baby',0],['old-man','Nana',1],['boy','my big brother',0],['old-woman','Dadi',1]],['young','old']),
   BK(['father','brother']),
   F('3. Fill in. (2 marks)',['This is Abbu. He is my {{father}}.','This is my baby {{brother}}.'])),
  pg('General Knowledge Practice Paper (2)','Use the word box. Then circle the magic word.','Practise our helpers at home and kind words.',
   BK(['cook','driver','gardener','guard']),
   F('4. Name the helper. (4 marks)',['The {{cook}} makes roti.','The {{driver}} drives the car.','The {{gardener}} waters the plants.','The {{guard}} opens the gate.']),
   CH('5. Magic words. Circle the right one. (2 marks)',[['Ammi gives me food. I say ...',['thank you','sorry'],0],['I broke a cup. I say ...',['please','sorry'],1]]),
   CH('6. What is it for? (3 marks)',[['A broom is for ...',['sweeping','cooking'],0],['Soap is for ...',['sleeping','washing'],1],['A basket is for ...',['carrying clothes','driving'],0]]),
   CH('7. Safe or not safe? (2 marks)',[['Touching the hot stove',1],['Asking a grown-up to cut fruit',0]],['safe','not safe'])),
  pg('General Knowledge Practice Paper (3)','Look at the pictures. Circle or fill in.','Practise winter in Pakistan and washing hands.',
   CP('8. Winter or summer? Circle. (4 marks)',[['scarf','a scarf',0],['watermelon','a watermelon',1],['gloves','gloves',0],['sunglasses','sunglasses',1]],['winter','summer']),
   BK(['water','soap','rub','dry']),
   CY('9. Wash your hands. Fill in the steps. (4 marks)',[['droplet','Wet hands with {{water}}'],['soap','Put on {{soap}}'],['bubbles','{{rub}} and count to 20'],['hand-with-fingers-splayed','Rinse and {{dry}}']]),
   CH('10. Yes or no? (2 marks)',[['It snows in the mountains in winter.',0],['We can drink dirty water.',1]],['Yes','No'])),
  pg('General Knowledge Practice Paper (4)','Listen and think. Keep going: this paper has ten pages.','Practise sounds around us and keeping clean.',
   CP('11. Loud or quiet? Circle. (4 marks)',[['drum','a drum',0],['mouse','a mouse',1],['ambulance','an ambulance',0],['feather','a falling feather',1]],['loud','quiet']),
   BK(['moo','quack','woof','tweet']),
   F('12. Animal sounds. (4 marks)',['The cow says {{moo}}.','The duck says {{quack}}.','The dog says {{woof}}.','The bird says {{tweet}}.'],2),
   CH('13. Clean or not clean? Circle. (3 marks)',[['Brushing teeth every morning',0],['Licking dirty fingers',1],['Cutting our nails',0]],['clean','not clean']),
   CH('14. What do we hear? Circle. (2 marks)',[['In the morning to wake up we hear ...',['an alarm clock','a drum'],0],['Someone is at the door. We hear ...',['the doorbell','a cow'],0]])),
  pg('General Knowledge Practice Paper (5)','Think about the people in your family.','Practise my family.',
   CN(['man','woman','boy','girl','baby'],'A family loves and cares for each other. Families can be big or small. We help and share at home.','My family'),
   BK(['grandfather','grandmother','sister','uncle']),
   F('15. Fill in. (4 marks)',['Dada is my {{grandfather}}.','Dadi is my {{grandmother}}.','My Baji is my big {{sister}}.',"Chacha is Abbu's brother. He is my {{uncle}}."],1),
   CH('16. How can I help my family? Circle. (3 marks)',[['After playing I ...',['put my toys away','throw my toys'],0],['When Dadi is tired I ...',['shout','bring her water'],1],['At dinner I ...',['help set the table','hide'],0]]),
   CH('17. Who is who? Circle. (2 marks)',[["Abbu's sister is my ...",['Phuppo','Nani'],0],["Ammi's brother is my ...",['Chacha','Mamoo'],1]])),
  pg('General Knowledge Practice Paper (6)','Many people help us at home. We say thank you.','Practise our helpers at home.',
   MA('18. Match the thing to the helper. Write the letter in the box. (4 marks)',['a cooking pot','a car','a watering can','a gate'],['cook','driver','gardener','guard']),
   CH('19. Safe or not safe? Circle. (3 marks)',[['playing with matches',1],["holding Ammi's hand to cross the road",0],['putting toys back so nobody trips',0]],['safe','not safe']),
   CH('20. Kind words. Circle. (2 marks)',[['Someone helps you. You say ...',['thank you','go away'],0],['You want water. You say ...',['give water','water, please'],1]]),
   CH('21. What is it for? Circle. (4 marks)',[['A bucket is for ...',['carrying water','sleeping'],0],['A spoon is for ...',['sweeping','eating'],1],['A towel is for ...',['drying','cooking'],0],['A rolling pin is for ...',['washing','making roti'],1]])),
  pg('General Knowledge Practice Paper (7)','Winter is the cold season.','Practise winter in Pakistan.',
   CP('22. Do we wear it on a cold winter day? Circle yes or no. (4 marks)',[['coat','a coat',0],['socks','warm socks',0],['shorts','shorts',1],['t-shirt','only a t-shirt',1]],['Yes','No']),
   CH('23. Winter in Pakistan. Circle. (3 marks)',[['In winter the days are ...',['short','long'],0],['Snow falls on the ...',['mountains','beach'],0],['A hot winter food is ...',['ice cream','roasted sweet potato'],1]]),
   CP('24. Winter food or summer food? Circle. (2 marks)',[['roasted-sweet-potato','sweet potato',0],['mango','mango',1]],['winter','summer']),
   DR('25. Draw yourself dressed for a cold day. (2 marks)',120)),
  pg('General Knowledge Practice Paper (8)','Clean water keeps us healthy.','Practise water and keeping clean.',
   CN(['droplet','potable-water'],'We need clean water to drink, cook and wash. We close the tap and do not waste water.','Water'),
   CH('26. Save water or waste water? Circle. (4 marks)',[['closing the tap while brushing',0],['leaving the tap running',1],['giving leftover water to plants',0],['playing with the hose for fun',1]],['save','waste']),
   BK(['toothbrush','soap','comb','towel']),
   F('27. What do I use? (4 marks)',['I brush my teeth with a {{toothbrush}}.','I wash my hands with {{soap}}.','I fix my hair with a {{comb}}.','I dry my face with a {{towel}}.'],1),
   CH('28. Clean water or dirty water? Circle. (2 marks)',[['water from a muddy puddle',1],['boiled and cooled water',0]],['clean','dirty'])),
  pg('General Knowledge Practice Paper (9)','Close your eyes and listen. What can you hear?','Practise sounds around us.',
   BK(['meow','baa','tick tock','ding dong']),
   FP('29. Write the sound. (4 marks)',[['cat','{{meow}}'],['ewe','{{baa}}'],['mantelpiece-clock','{{tick tock}}'],['bell','{{ding dong}}']]),
   CH('30. Loud or quiet? Circle. (4 marks)',[['a whisper',1],['a fire engine',0],['a ticking clock',1],['thunder',0]],['loud','quiet']),
   CH('31. Circle the right answer. (1 mark)',[['We hear with our ...',['ears','eyes'],0]]),
   CH('32. Who makes this sound? Circle. (3 marks)',[['moo',['cow','duck'],0],['quack',['dog','duck'],1],['woof',['dog','cat'],0]])),
  pg('General Knowledge Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about family, helpers, winter, water and sounds.',
   CH('33. True or false? Circle. (5 marks)',[["Nana is Ammi's father.",0],['The gardener cooks our food.',1],['It snows in Karachi every winter.',1],['We wash our hands before we eat.',0],['A drum makes a quiet sound.',1]],TF),
   CP('34. Winter or summer? Circle. (4 marks)',[['snowman','a snowman',0],['soft-ice-cream','ice cream',1],['coat','a coat',0],['sun','a hot sunny day',1]],['winter','summer']),
   WR('35. Write or draw one way you help at home. (2 marks)',['______________________________________']),
   WR(...HOW))]);
});

/* D1: Nursery Maths topics 1 to 4 (Numbers 1 to 5, Numbers 6 to 10, Shapes, Numbers in order).
   Top up the old 3-page packs, then a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat per topic.
   Old pages share titles (Count and Write), so they are found by page number and checked by title. */
DEPTH.push(({addPages})=>{const S='nursery-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);

 /* ---- Topic 1: Numbers 1 to 5 ---- */
 mo(1,'Count and Circle',
  PI('B. Count again. Circle the right number.',[[2,'heart',[1,2,3]],[4,'star',[4,2,5]],[1,'square',[3,1,2]],[5,'circle',[5,4,3]]]),
  CM('C. Circle the group with more.',[[2,4,'star'],[5,3,'heart']]));
 mo(2,'Trace 1 to 5',
  BX('Fill in the missing numbers. Say them aloud.',['1|{{2}}|3|{{4}}|5','1|2|{{3}}|4|{{5}}','{{1}}|2|3|{{4}}|5']));
 mo(3,'Count and Write',
  {t:'draw',grid:1,boxes:[['Draw 3 balls.',120],['Draw 5 dots.',120],['Draw 2 flowers.',120],['Draw 4 stars.',120]]},
  CM('Circle the group with more.',[[3,1,'heart'],[2,4,'square']]));
 addPages(S,'Numbers 1 to 5',[
  pg('Numbers 1 to 5 Warm-up ★','Start here if counting is new. Touch each picture as you count.','Count up to 3, then up to 5, with lots of help.',
   CT('A. Count and write.',[[1,'star'],[2,'heart'],[3,'circle'],[2,'square']]),
   TR('B. Trace the numbers.',['1','2','3'],7),
   PI('C. Count. Circle the number.',[[3,'heart',[3,1]],[1,'star',[2,1]],[2,'circle',[2,3]]]),
   ),
  pg('Numbers 1 to 5 Challenge ★★★','A grown-up reads each question. Think carefully.','Use numbers to 5: order, one more, one less and comparing.',
   CH('A. True or false? Circle.',[['2 comes after 1.',0],['5 is less than 3.',1],['4 comes before 5.',0],['3 comes after 4.',1]],TF),
   BX('B. Count back. Fill in.',['5|4|{{3}}|2|{{1}}','5|{{4}}|3|{{2}}|1']),
   F('C. Think it through.',['I am one more than 3. I am {{4}}.','I am one less than 2. I am {{1}}.','I come just after 4. I am {{5}}.','I am between 2 and 4. I am {{3}}.'],2),
   CM('D. Circle the group with more.',[[4,5,'circle'],[3,2,'tri']])),
  pg('Topic Test: Numbers 1 to 5 (1)','A grown-up reads each question and marks it out of 20.','Check counting and writing numbers 1 to 5.',
   SC(20,10,16),
   CT('1. Count and write. (4 marks)',[[3,'star'],[5,'heart'],[2,'circle'],[4,'square']]),
   BX('2. Write the missing numbers. (4 marks)',['1|{{2}}|3|{{4}}|5','{{1}}|2|{{3}}|4|5']),
   PI('3. Count. Circle the right number. (3 marks)',[[1,'heart',[1,2,3]],[4,'star',[3,4,5]],[5,'tri',[5,2,4]]])),
  pg('Topic Test: Numbers 1 to 5 (2)','Add up your marks from both pages.','Check comparing groups and matching numbers to 5.',
   CM('4. Circle the group with more. (3 marks)',[[2,5,'star'],[4,1,'circle'],[3,5,'heart']]),
   MA('5. Match the number to the dots. (4 marks)',['3','5','1','4'],['● ● ●','● ● ● ● ●','●','● ● ● ●']),
   WP('6. A grown-up reads. Write the answer. (2 marks)',['Hamza has 3 cars and 1 bus. How many toys? {{4}}','Sara sees 5 ducks. She counts them: 1, 2, 3, 4, 5. How many ducks? {{5}}']),
   HOW),
  pg('Word Mat: Numbers 1 to 5','Keep this mat on the table. Point and say each number.','Know the numbers 1 to 5, their names and their dots.',
   NO('<b>Numbers and names</b><br><span style="font-size:26px">1 one ● &nbsp; 2 two ●● &nbsp; 3 three ●●● &nbsp; 4 four ●●●● &nbsp; 5 five ●●●●●</span>'),
   CT('Count with me.',[[1,'star'],[2,'star'],[3,'star'],[4,'star'],[5,'star']]),
   NO('<b>Maths words</b><br><b>count</b>: say one number for each thing · <b>how many?</b>: the last number you say<br><b>more</b>: the bigger group · <b>before</b> and <b>after</b>: 2 comes before 3, 4 comes after 3'),
   BK(['one','two','three','four','five','count','more','how many']),
   DR('Show 5 on your fingers. Draw your hand.',150))]);

 /* ---- Topic 2: Numbers 6 to 10 ---- */
 mo(4,'Count and Circle',
  PI('B. Count again. Circle the right number.',[[7,'circle',[7,8,6]],[10,'star',[9,10,8]],[6,'square',[6,9,7]]]),
  CM('C. Circle the group with more.',[[6,9,'heart'],[8,7,'star']]));
 mo(5,'Trace 6 to 10',
  BX('Fill in the missing numbers. Say them aloud.',['6|{{7}}|8|{{9}}|10','1|2|3|4|5|{{6}}|7|{{8}}|9|{{10}}']));
 mo(6,'Count and Write',
  F('Write the number that comes next.',['5, {{6}}','7, {{8}}','8, {{9}}','9, {{10}}','6, {{7}}','4, {{5}}'],3),
  {t:'draw',grid:1,boxes:[['Draw 6 dots.',110],['Draw 8 lines.',110]]},
  CT('Count and write.',[[8,'tri'],[10,'circle']]));
 addPages(S,'Numbers 6 to 10',[
  pg('Numbers 6 to 10 Warm-up ★','Start here if numbers after 5 are new. Count slowly with a grown-up.','Count 6 to 10 objects with support.',
   CT('A. Count and write.',[[6,'star'],[7,'circle'],[6,'heart'],[8,'square']]),
   TR('B. Trace the numbers.',['6','7','8'],7),
   BX('C. Fill in.',['5|{{6}}|7|8','6|7|{{8}}|9|10'])),
  pg('Numbers 6 to 10 Challenge ★★★','A grown-up reads each question. Think carefully.','Order, compare and count back with numbers to 10.',
   CH('A. True or false? Circle.',[['9 comes after 8.',0],['6 is more than 10.',1],['7 comes before 8.',0],['10 comes before 9.',1]],TF),
   BX('B. Count back from 10. Fill in.',['10|9|{{8}}|7|{{6}}','10|{{9}}|8|{{7}}|6|{{5}}']),
   F('C. Think it through.',['I am one more than 9. I am {{10}}.','I am one less than 7. I am {{6}}.','I am between 7 and 9. I am {{8}}.','I come just before 10. I am {{9}}.'],2),
   CH('D. Circle the bigger number.',[['6 or 9',['6','9'],1],['10 or 7',['10','7'],0],['8 or 6',['8','6'],0]])),
  pg('Topic Test: Numbers 6 to 10 (1)','A grown-up reads each question and marks it out of 21.','Check counting and writing numbers 6 to 10.',
   SC(21,11,17),
   CT('1. Count and write. (4 marks)',[[6,'star'],[9,'heart'],[7,'circle'],[10,'square']]),
   BX('2. Write the missing numbers. (4 marks)',['6|{{7}}|8|{{9}}|10','{{6}}|7|8|9|{{10}}']),
   PI('3. Count. Circle the right number. (3 marks)',[[8,'heart',[7,8,9]],[6,'star',[6,10,8]],[9,'tri',[10,9,7]]])),
  pg('Topic Test: Numbers 6 to 10 (2)','Add up your marks from both pages.','Check comparing and ordering numbers to 10.',
   CM('4. Circle the group with more. (3 marks)',[[6,9,'star'],[10,7,'circle'],[8,6,'heart']]),
   F('5. What comes next? (4 marks)',['6, {{7}}','8, {{9}}','9, {{10}}','7, {{8}}'],2),
   WP('6. A grown-up reads. Write the answer. (3 marks)',['There are 6 eggs and 1 more. How many eggs? {{7}}','Ali counts 10 fingers. How many fingers? {{10}}','There are 9 kites. 1 flies away. How many are left? {{8}}']),
   HOW),
  pg('Word Mat: Numbers 6 to 10','Keep this mat on the table. Point and say each number.','Know the numbers 6 to 10, their names and their dots.',
   NO('<b>Numbers and names</b><br><span style="font-size:24px">6 six ●●●●● ● &nbsp; 7 seven ●●●●● ●●<br>8 eight ●●●●● ●●● &nbsp; 9 nine ●●●●● ●●●● &nbsp; 10 ten ●●●●● ●●●●●</span>'),
   CT('Count with me.',[[6,'heart'],[7,'heart'],[8,'heart'],[9,'heart'],[10,'heart']]),
   NO('<b>Maths words</b><br><b>ten</b>: all the fingers on two hands · <b>next</b>: the number that comes after · <b>count back</b>: 10, 9, 8, 7, 6'),
   BK(['six','seven','eight','nine','ten','next','count back']),
   DR('Show 10 on your fingers. Draw your two hands.',150))]);

 /* ---- Topic 3: Shapes ---- */
 mo(7,'Colour the Shapes',
  CP('B. What shape is it? Circle.',[['coin','a coin',0],['window','a window',1],['triangular-flag','a flag',2],['soccer-ball','a ball',0]],['circle','square','triangle']),
  CT('C. Count the shapes.',[[3,'tri'],[5,'circle']]));
 mo(8,'Find the Shape',
  SP('B. Circle the same shape.',[['Find a circle.',['star','circle','square'],1],['Find a triangle.',['heart','square','tri'],2],['Find a square.',['square','tri','circle'],0]]));
 mo(9,'Trace the Shapes',
  PT('B. What comes next? Draw it.',[[['circle','square','circle','square','circle'],'square'],[['tri','tri','star','tri','tri'],'star']]),
  SP('C. Circle the same shape.',[['Find a star.',['star','heart','circle'],0],['Find a heart.',['square','tri','heart'],2],['Find a circle.',['tri','circle','star'],1]]));
 addPages(S,'Shapes',[
  pg('Shapes Warm-up ★','Start here if shapes are new. Trace with your finger first.','Name and trace circles, squares and triangles.',
   TS('A. Trace the shapes.',['circle','square','tri']),
   SP('B. Circle the shape the grown-up says.',[['circle',['circle','square'],0],['square',['tri','square'],1],['triangle',['tri','circle'],0]]),
   CO('C. Colour the shapes.',[['circle','red'],['square','blue'],['tri','yellow']])),
  pg('Shapes Challenge ★★★','A grown-up reads each question. Think carefully.','Know sides and corners and find shapes around us.',
   CH('A. How many sides or corners?',[['A triangle has ... sides.',['3','4'],0],['A square has ... sides.',['3','4'],1],['A circle has ... corners.',['0','4'],0]]),
   CH('B. True or false? Circle.',[['A ball is round like a circle.',0],['A triangle has 4 corners.',1],['A square has 4 sides the same.',0]],TF),
   CP('C. Circle the shape.',[['cookie','a biscuit',0],['window','a window',1],['triangular-flag','a flag',2],['full-moon','the full moon',0]],['circle','square','triangle']),
   PT('D. What comes next? Draw it.',[[['circle','tri','square','circle','tri'],'square']])),
  pg('Topic Test: Shapes (1)','A grown-up reads each question and marks it out of 20.','Check naming and tracing shapes.',
   SC(20,10,16),
   SP('1. Circle the shape the grown-up says. (4 marks)',[['circle',['square','circle','tri'],1],['triangle',['tri','heart','square'],0],['square',['star','circle','square'],2],['star',['heart','star','tri'],1]]),
   CT('2. Count the shapes. (4 marks)',[[2,'tri'],[5,'circle'],[3,'square'],[4,'heart']]),
   TS('3. Trace the shapes. (2 marks)',['circle','tri'])),
  pg('Topic Test: Shapes (2)','Add up your marks from both pages.','Check finding shapes around us and patterns.',
   CP('4. What shape is it? Circle. (4 marks)',[['alarm-clock','a clock',0],['wrapped-gift','a gift box',1],['pizza','a slice of pizza',2],['cookie','a biscuit',0]],['circle','square','triangle']),
   CH('5. How many sides? (2 marks)',[['triangle',['3','4'],0],['square',['3','4'],1]]),
   PT('6. What comes next? Draw it. (2 marks)',[[['star','heart','star','heart','star'],'heart'],[['square','square','circle','square','square'],'circle']]),
   DR('7. Draw a circle and a triangle. (2 marks)',120),
   HOW),
  pg('Word Mat: Shapes','Keep this mat on the table. Trace each shape with your finger.','Know the names of shapes and the words sides and corners.',
   CO('Shapes and their names: circle, square, triangle, star, heart',[['circle','red'],['square','blue'],['tri','yellow'],['star','green'],['heart','pink']]),
   NO('<b>Shape words</b><br><b>circle</b>: round, no corners, like a roti or a coin<br><b>square</b>: 4 sides the same, 4 corners, like a window<br><b>triangle</b>: 3 sides, 3 corners, like a samosa<br><b>side</b>: a straight edge · <b>corner</b>: where two sides meet'),
   BK(['circle','square','triangle','star','heart','side','corner','round']),
   DR('Draw something round from your home.',130))]);

 /* ---- Topic 4: Numbers in order ---- */
 mo(10,'Count and Write',
  CM('B. Circle the group with more.',[[6,8,'star'],[9,5,'circle']]),
  BX('C. Write the numbers in order.',['1|{{2}}|{{3}}|4|{{5}}|6|{{7}}|8|{{9}}|10']),
  F('D. What comes next?',['4, 5, {{6}}','7, 8, {{9}}','1, 2, {{3}}'],3));
 mo(11,'What Comes Next?',
  F('B. What comes next?',['2, 3, {{4}}','5, 6, {{7}}','7, 8, {{9}}','1, 2, {{3}}','8, 9, {{10}}','3, 4, {{5}}'],3),
  BX('C. Count back. Fill in.',['10|9|{{8}}|7|{{6}}','5|{{4}}|3|{{2}}|1']),
  CT('D. Count and write.',[[4,'heart'],[9,'square']]),
  CM('E. Circle the group with more.',[[5,7,'circle'],[8,6,'star']]));
 mo(12,'Before and After',
  BX('B. Write the number in between.',['2|{{3}}|4','5|{{6}}|7','8|{{9}}|10','6|{{7}}|8']),
  CH('C. Circle the number that comes first.',[['4 or 7',['4','7'],0],['9 or 3',['9','3'],1],['6 or 5',['6','5'],1],['2 or 8',['2','8'],0]]),
  F('D. A grown-up reads. Write the answer.',['Ali is number 5 in the line. Who is just after him? Number {{6}}.','The bus is number 9. The bus just before it is number {{8}}.']));
 addPages(S,'Numbers in order',[
  pg('Numbers in Order Warm-up ★','Start here if counting in order is new. Say the numbers together.','Say and write numbers 1 to 10 in order with support.',
   TR('A. Trace 1 to 10.',['1 2 3 4 5','6 7 8 9 10'],3),
   BX('B. Fill in the missing numbers.',['1|2|{{3}}|4|5','6|7|{{8}}|9|10']),
   F('C. What comes next?',['1, 2, {{3}}','4, 5, {{6}}','8, 9, {{10}}'],3),
   CT('D. Count and write.',[[5,'star'],[7,'circle']]),
   DR('E. Draw 3 balls.',110)),
  pg('Numbers in Order Challenge ★★★','A grown-up reads each question. Think carefully.','Order numbers to 10, count back and find numbers between.',
   CH('A. True or false? Circle.',[['7 comes just after 6.',0],['4 is between 5 and 6.',1],['After 9 comes 10.',0],['3 comes after 8.',1]],TF),
   F('B. Put the numbers in order, smallest first.',['5, 2, 8 → {{2, 5, 8}}','9, 4, 6 → {{4, 6, 9}}','10, 1, 7 → {{1, 7, 10}}','3, 7, 5 → {{3, 5, 7}}'],2),
   BX('C. Count back. Fill in.',['10|{{9}}|{{8}}|7|6|{{5}}|4|{{3}}|2|1']),
   F('D. Think it through.',['I am just after 7 and just before 9. I am {{8}}.','Count back from 4: 4, 3, {{2}}, {{1}}.'],1),
   CM('E. Circle the group with more.',[[7,9,'star'],[10,8,'heart']])),
  pg('Topic Test: Numbers in Order (1)','A grown-up reads each question and marks it out of 26.','Check counting and writing numbers in order to 10.',
   SC(26,13,21),
   CT('1. Count and write. (4 marks)',[[8,'star'],[5,'heart'],[10,'circle'],[6,'square']]),
   BX('2. Fill in the missing numbers. (4 marks)',['1|2|{{3}}|4|{{5}}','6|{{7}}|8|9|{{10}}']),
   F('3. What comes next? (3 marks)',['3, 4, {{5}}','6, 7, {{8}}','8, 9, {{10}}'],3),
   PI('4. Count. Circle the right number. (3 marks)',[[7,'heart',[6,7,8]],[9,'star',[9,10,8]],[6,'tri',[5,6,7]]])),
  pg('Topic Test: Numbers in Order (2)','Add up your marks from both pages.','Check before, after and between.',
   F('5. Just before or just after. (4 marks)',['Just after 4 comes {{5}}.','Just before 7 comes {{6}}.','Just after 9 comes {{10}}.','Just before 3 comes {{2}}.'],2),
   BX('6. Write the number in between. (3 marks)',['1|{{2}}|3','4|{{5}}|6','8|{{9}}|10']),
   BX('7. Count back. (2 marks)',['5|4|{{3}}|{{2}}|1']),
   CH('8. Circle the bigger number. (3 marks)',[['4 or 9',['4','9'],1],['10 or 6',['10','6'],0],['7 or 8',['7','8'],1]]),
   HOW),
  pg('Word Mat: Numbers in Order','Keep this mat on the table. Count along the line.','Know the order of numbers 0 to 10 and the words before, after and between.',
   NO('<b>Count to 10</b><br><span style="font-size:24px">1&nbsp;one · 2&nbsp;two · 3&nbsp;three · 4&nbsp;four · 5&nbsp;five · 6&nbsp;six · 7&nbsp;seven · 8&nbsp;eight · 9&nbsp;nine · 10&nbsp;ten</span>'),
   {t:'numline'},
   NO('<b>Order words</b><br><b>before</b>: just behind (4 is before 5) · <b>after</b>: just ahead (6 is after 5)<br><b>between</b>: in the middle (5 is between 4 and 6) · <b>first</b>, <b>next</b>, <b>last</b><br><b>count on</b>: 1, 2, 3 … · <b>count back</b>: 10, 9, 8 …'),
   BK(['before','after','between','first','next','last','order','count back']),
   DR('Draw 10 beads on a string.',240))]);
});

/* D2: Nursery Maths topics 5 to 8 (Sorting and matching; Long, short, heavy, light; One more, one less; Simple patterns).
   Same method as D1: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SD=['same','different'];

 /* ---- Topic 5: Sorting and matching ---- */
 mo(13,'More or Fewer?',
  CT('B. Count each group. Write the number.',[[5,'star'],[3,'heart'],[6,'circle'],[2,'square']]),
  CH('C. Which group has fewer? Circle.',[['5 stars or 3 stars',['5 stars','3 stars'],1],['2 balls or 6 balls',['2 balls','6 balls'],0],['7 cats or 4 cats',['7 cats','4 cats'],1],['1 kite or 5 kites',['1 kite','5 kites'],0]]));
 mo(14,'Same or Different?',
  MA('B. Match the groups with the same number.',['● ● ●','● ●','● ● ● ●','●'],['★ ★ ★','★ ★','★ ★ ★ ★','★']),
  CP('C. Look at the two things. Same or different?',[['red-apple','an apple and an apple',0],['cat','a cat and a dog',1],['banana','a banana and a banana',0],['kite','a kite and a bus',1]],SD));
 mo(15,'Sort by Colour',
  SO('B. Sort: animal or food?',['animal','food'],['cat','mango','dog','bread','cow','egg'],[0,1,0,1,0,1]),
  CH('C. Circle the odd one out.',[['apple, mango, banana, bus',['mango','bus'],1],['cat, dog, cow, spoon',['spoon','cow'],0]]),
  CP('D. What colour is it? Circle.',[['banana','a banana',1],['red-apple','an apple',0],['leafy-green','a leaf',2],['tomato','a tomato',0]],['red','yellow','green']));
 addPages(S,'Sorting and matching',[
  pg('Sorting and Matching Warm-up ★','Start here if sorting is new. Use real toys or fruit first.','Sort into two groups and find the group with more, with help.',
   CP('A. Is it an animal or a food? Circle.',[['cat','a cat',0],['banana','a banana',1],['dog','a dog',0],['bread','bread',1]],['animal','food']),
   CM('B. Circle the group with more.',[[2,5,'star'],[4,1,'heart']]),
   CT('C. Count and write.',[[3,'circle'],[3,'square']]),
   CH('D. Are the two groups above the same?',[['3 circles and 3 squares',0]],SD),
   DR('E. Draw 2 balls and 2 kites.',110)),
  pg('Sorting and Matching Challenge ★★★','A grown-up reads each question. Think carefully.','Sort in more than one way, compare groups and explain.',
   CH('A. True or false? Circle.',[['5 is more than 3.',0],['2 apples and 2 mangoes are the same number.',0],['A cow is a food.',1],['4 is fewer than 1.',1]],TF),
   SO('B. Sort the things: sky, sea or land?',['sky','sea','land'],['kite','fish','cow','bird','boat','car'],[0,1,2,0,1,2]),
   WP('C. A grown-up reads. Write the answer.',['Ali has 3 cars. Sara has 3 cars. Do they have the same? {{yes}}','There are 5 red balls and 2 blue balls. Which colour has more? {{red}}','Make the groups the same: 4 cups and 3 plates. How many more plates? {{1}}']),
   CH('D. Circle the odd one out.',[['cat, cow, dog, mango',['mango','cow'],0],['bus, car, kite, rickshaw',['car','kite'],1]])),
  pg('Topic Test: Sorting and Matching (1)','A grown-up reads each question and marks it out of 20.','Check sorting into groups and comparing groups.',
   SC(20,10,16),
   CM('1. Circle the group with more. (3 marks)',[[3,6,'star'],[5,2,'circle'],[4,7,'heart']]),
   CH('2. Same or different number? (3 marks)',[['4 apples and 4 mangoes',0],['2 dogs and 5 dogs',1],['3 hats and 3 coats',0]],SD),
   SO('3. Sort: animal or food? (4 marks)',['animal','food'],['duck','rice','horse','egg'],[0,1,0,1])),
  pg('Topic Test: Sorting and Matching (2)','Add up your marks from both pages.','Check colours, odd one out and matching groups.',
   CP('4. What colour is it? Circle. (4 marks)',[['sun','the sun',1],['tomato','a tomato',0],['leafy-green','a leaf',2],['lemon','a lemon',1]],['red','yellow','green']),
   CH('5. Circle the odd one out. (2 marks)',[['red, green, blue, cat',['cat','red'],0],['bus, car, apple, bicycle',['car','apple'],1]]),
   MA('6. Match the same number. (4 marks)',['● ●','● ● ● ●','●','● ● ●'],['2','4','1','3']),
   HOW),
  pg('Word Mat: Sorting and Matching','Keep this mat on the table. Point and say each word.','Know the words for sorting and comparing groups.',
   CN(['red-apple','banana','leafy-green'],'We can sort things by colour, by kind (animals, food, toys) or by size. Things in one group are the same in some way.','Sorting'),
   CM('more and fewer: the left group has more, the right group has fewer.',[[6,3,'star']]),
   NO('<b>Maths words</b><br><b>sort</b>: put things that are alike together · <b>group</b>: things that go together<br><b>more</b>: the bigger number · <b>fewer</b>: the smaller number · <b>the same</b>: equal, none left over<br><b>match</b>: find the pair · <b>odd one out</b>: the one that does not belong'),
   BK(['sort','group','more','fewer','same','different','match','odd one out']),
   DR('Draw 3 red things and 3 yellow things.',140))]);

 /* ---- Topic 6: Long, short, heavy, light ---- */
 mo(16,'Long or Short?',
  CP('B. Long or short? Circle.',[['snake','a snake',0],['ant','an ant',1],['locomotive','a train',0],['crayon','a crayon',1]],['long','short']),
  CH('C. Which is longer? Circle.',[['a bus or a bicycle',['bus','bicycle'],0],['a pencil or a road',['pencil','road'],1],['a worm or a snake',['worm','snake'],1]]),
  DR('D. Draw a long line and a short line.',80));
 mo(17,'Tall or Short?',
  CP('B. Tall or short? Circle.',[['giraffe','a giraffe',0],['mouse','a mouse',1],['palm-tree','a palm tree',0],['mushroom','a mushroom',1]],['tall','short']),
  CY('C. Short, taller, tallest. Write the missing word.',[['deciduous-tree','{{short}}',34],['deciduous-tree','taller',54],['deciduous-tree','{{tallest}}',80]]));
 mo(18,'Heavy or Light?',
  CP('B. Heavy or light? Circle.',[['elephant','an elephant',0],['feather','a feather',1],['watermelon','a watermelon',0],['balloon','a balloon',1]],['heavy','light']),
  CH('C. Which is heavier? Circle.',[['a book or a feather',['book','feather'],0],['a leaf or a rock',['leaf','rock'],1]]),
  CN(['balance-scale'],'The heavy side of a balance goes down. The light side goes up.','How a balance works'));
 addPages(S,'Long, short, heavy, light',[
  pg('Long, Short, Heavy, Light Warm-up ★','Start here if these words are new. Hold real things and compare.','Use long, short, tall, heavy and light with help.',
   CP('A. Long or short? Circle.',[['snake','a snake',0],['ant','an ant',1]],['long','short']),
   CP('B. Tall or short? Circle.',[['giraffe','a giraffe',0],['mouse','a mouse',1]],['tall','short']),
   CP('C. Heavy or light? Circle.',[['elephant','an elephant',0],['feather','a feather',1]],['heavy','light']),
   CH('D. Which is longer? Circle.',[['a bus or a bicycle',['bus','bicycle'],0],['a worm or a snake',['worm','snake'],1]]),
   DR('E. Draw a long snake.',110)),
  pg('Long, Short, Heavy, Light Challenge ★★★','A grown-up reads each question. Think carefully.','Compare and order by length, height and weight, and explain.',
   CH('A. True or false? Circle.',[['A big thing is always heavy.',1],['A giraffe is taller than a cat.',0],['A feather is light.',0],['A train is shorter than a pencil.',1]],TF),
   CY('B. Put in order: shortest to longest. Write the words.',[['pencil','{{shortest}}',34],['pencil','longer',54],['pencil','{{longest}}',80]]),
   WP('C. A grown-up reads. Write the answer.',['A balloon is big. Is it heavy or light? {{light}}','Ali is taller than Sara. Who is shorter? {{Sara}}','A rock and a leaf are on a balance. Which side goes down? {{rock}}']),
   DR('D. Draw something big but light.',120)),
  pg('Topic Test: Long, Short, Heavy, Light (1)','A grown-up reads each question and marks it out of 23.','Check long and short, tall and short.',
   SC(23,12,19),
   CP('1. Long or short? Circle. (4 marks)',[['snake','a snake',0],['ant','an ant',1],['locomotive','a train',0],['crayon','a crayon',1]],['long','short']),
   CP('2. Tall or short? Circle. (4 marks)',[['giraffe','a giraffe',0],['mushroom','a mushroom',1],['palm-tree','a palm tree',0],['cat','a cat',1]],['tall','short']),
   CH('3. Who is taller? Circle. (3 marks)',[['a man or a baby',['man','baby'],0],['a cat or a horse',['cat','horse'],1],['a tree or a flower',['tree','flower'],0]])),
  pg('Topic Test: Long, Short, Heavy, Light (2)','Add up your marks from both pages.','Check heavy and light and comparing two things.',
   CP('4. Heavy or light? Circle. (4 marks)',[['elephant','an elephant',0],['feather','a feather',1],['watermelon','a watermelon',0],['balloon','a balloon',1]],['heavy','light']),
   CH('5. Which is heavier? Circle. (3 marks)',[['a bag of books or a leaf',['bag','leaf'],0],['a sponge or a brick',['sponge','brick'],1],['a cow or a duck',['cow','duck'],0]]),
   CH('6. Which is longer? Circle. (3 marks)',[['a bus or a bicycle',['bus','bicycle'],0],['a worm or a snake',['worm','snake'],1],['a road or a pencil',['road','pencil'],0]]),
   DR('7. Draw a tall tree. (2 marks)',80),
   HOW),
  pg('Word Mat: Long, Short, Heavy, Light','Keep this mat on the table. Point and say each word.','Know the words for comparing length, height and weight.',
   CN(['snake','ant'],'A snake is <b>long</b>. An ant is <b>short</b>. We compare length side by side, starting at the same line.','Long and short'),
   CN(['giraffe','mouse'],'A giraffe is <b>tall</b>. A mouse is <b>short</b>. We compare height standing up, feet on the floor.','Tall and short'),
   CN(['elephant','feather'],'An elephant is <b>heavy</b>. A feather is <b>light</b>. Hold them or use a balance: the heavy side goes down.','Heavy and light'),
   CY('Short, taller, tallest',[['deciduous-tree','short',34],['deciduous-tree','taller',54],['deciduous-tree','tallest',80]]),
   BK(['long','short','tall','heavy','light','longer','taller','heavier']))]);

 /* ---- Topic 7: One more, one less ---- */
 mo(19,'One More',
  WP('B. A grown-up reads. Write the answer.',['Ali has 4 balloons. He gets one more. How many now? {{5}}','There are 6 ducks. One more comes. How many now? {{7}}','Sara has 2 books. Ammi gives her one more. How many now? {{3}}']),
  {t:'draw',grid:1,boxes:[['Draw 3 stars. Then draw one more.',110],['Draw 5 dots. Then draw one more.',110]]},
  CH('D. Circle one more.',[['one more than 6',['5','7'],1],['one more than 3',['4','2'],0],['one more than 9',['8','10'],1]]));
 mo(20,'One Less',
  WP('B. A grown-up reads. Write the answer.',['There are 5 mangoes. Zara eats one. How many now? {{4}}','There are 8 birds. One flies away. How many now? {{7}}','Hamza has 3 kites. One is lost. How many now? {{2}}']),
  {t:'draw',grid:1,boxes:[['Draw 4 balls. Cross out one.',110],['Draw 6 dots. Cross out one.',110]]},
  CH('D. Circle one less.',[['one less than 6',['5','7'],0],['one less than 4',['5','3'],1],['one less than 10',['9','11'],0]]));
 mo(21,'Count the Stars',
  BX('B. Write one less and one more.',['{{3}}|4|{{5}}','{{6}}|7|{{8}}','{{1}}|2|{{3}}','{{8}}|9|{{10}}']),
  PI('C. Count. Circle the right number.',[[5,'star',[4,5,6]],[8,'heart',[8,7,9]],[3,'circle',[2,4,3]]]),
  F('D. Fill in.',['One more than 5 is {{6}}.','One less than 5 is {{4}}.','One more than 7 is {{8}}.','One less than 1 is {{0}}.'],2));
 addPages(S,'One more, one less',[
  pg('One More, One Less Warm-up ★','Start here if this is new. Use real spoons or blocks: add one, take one.','Find one more and one less with numbers to 5, with help.',
   CT('A. Count and write.',[[2,'star'],[3,'star'],[4,'heart'],[5,'heart']]),
   CH('B. Which group has one more? Circle.',[['2 stars or 3 stars',['2 stars','3 stars'],1]]),
   F('C. One more.',['1, one more is {{2}}','3, one more is {{4}}','4, one more is {{5}}'],3),
   F('D. One less.',['2, one less is {{1}}','5, one less is {{4}}','3, one less is {{2}}'],3),
   DR('E. Draw 2 apples. Then draw one more.',170)),
  pg('One More, One Less Challenge ★★★','A grown-up reads each question. Think carefully.','Use one more and one less to 10 and explain answers.',
   CH('A. True or false? Circle.',[['One more than 8 is 9.',0],['One less than 4 is 5.',1],['One less than 1 is 0.',0],['One more than 9 is 8.',1]],TF),
   BX('B. Write one less and one more.',['{{4}}|5|{{6}}','{{8}}|9|{{10}}','{{0}}|1|{{2}}','{{5}}|6|{{7}}']),
   F('C. Think it through.',['I am one more than 6. I am {{7}}.','I am one less than 10. I am {{9}}.','One more than me is 4. I am {{3}}.','One less than me is 7. I am {{8}}.'],2),
   WP('D. A grown-up reads.',['5 children are on the bus. One gets off and one gets on. How many now? {{5}}'])),
  pg('Topic Test: One More, One Less (1)','A grown-up reads each question and marks it out of 25.','Check one more than a number to 10.',
   SC(25,13,20),
   F('1. Write one more. (4 marks)',['2, one more is {{3}}','5, one more is {{6}}','7, one more is {{8}}','9, one more is {{10}}'],2),
   CH('2. Circle one more. (3 marks)',[['one more than 4',['5','3'],0],['one more than 6',['5','7'],1],['one more than 1',['2','0'],0]]),
   WP('3. A grown-up reads. Write the answer. (2 marks)',['Bilal has 3 cars. He gets one more. How many now? {{4}}','There are 7 eggs. Ammi puts in one more. How many now? {{8}}']),
   BX('4. Write one more. (3 marks)',['3|{{4}}','6|{{7}}','8|{{9}}'])),
  pg('Topic Test: One More, One Less (2)','Add up your marks from both pages.','Check one less than a number to 10.',
   F('5. Write one less. (4 marks)',['4, one less is {{3}}','6, one less is {{5}}','10, one less is {{9}}','2, one less is {{1}}'],2),
   BX('6. Write one less and one more. (6 marks)',['{{2}}|3|{{4}}','{{7}}|8|{{9}}','{{5}}|6|{{7}}']),
   WP('7. A grown-up reads. Write the answer. (3 marks)',['There are 5 birds. One flies away. How many now? {{4}}','There are 9 sweets. Sara eats one. How many now? {{8}}','There is 1 cup. It breaks. How many now? {{0}}']),
   HOW),
  pg('Word Mat: One More, One Less','Keep this mat on the table. Hop along the line.','Know that one more is the next number and one less is the number before.',
   CN(['red-apple'],'<b>One more</b>: add one and count on. 3 apples and one more makes 4.<br><b>One less</b>: take one away and count back. 3 apples, one less makes 2.','One more, one less'),
   {t:'numline'},
   NO('<b>Hop on the line</b><br>One more: hop one step forward → &nbsp; 5 → 6<br>One less: hop one step back ← &nbsp; 5 → 4<br>One less than 1 is 0: none left.'),
   BK(['one more','one less','add','take away','count on','count back','none','zero']),
   DR('Draw 4 balloons. Draw one more.',170))]);

 /* ---- Topic 8: Simple patterns ---- */
 mo(22,'What Comes Next?',
  PT('B. Draw the next two shapes, one at a time.',[[['star','heart','star','heart','star'],'heart'],[['square','tri','square','tri','square'],'tri']]),
  CH('C. What comes next? Circle.',[['cat, dog, cat, dog, ...',['cat','dog'],0],['up, down, up, down, ...',['up','down'],0],['big, small, big, small, big, ...',['big','small'],1]]),
  CH('D. Is it a pattern? Circle.',[['● ○ ● ○ ● ○',0],['● ● ○ ○ ○ ●',1]],YN));
 mo(23,'Colour Patterns',
  CO('B. Colour the pattern: yellow, green, yellow, green.',[['square','yellow'],['square','green'],['square','yellow'],['square','green']]),
  PT('C. What comes next? Draw it.',[[['circle','circle','star','circle','circle'],'star'],[['heart','tri','heart','tri','heart'],'tri']]),
  CH('D. Clap and stamp. What comes next?',[['clap, stamp, clap, stamp, ...',['clap','stamp'],0]]));
 mo(24,'Make a Pattern',
  PT('B. Finish the patterns first.',[[['circle','square','circle','square','circle'],'square'],[['star','star','heart','star','star'],'heart']]),
  CH('C. Is it a pattern? Circle.',[['red, blue, red, blue, red, blue',0],['red, red, blue, green, yellow',1]],YN),
  CH('D. What comes next? Circle.',[['red, yellow, red, yellow, ...',['red','blue'],0],['sun, moon, sun, moon, sun, ...',['sun','moon'],1]]));
 addPages(S,'Simple patterns',[
  pg('Simple Patterns Warm-up ★','Start here if patterns are new. Say the pattern aloud first.','Copy and continue AB patterns with help.',
   PT('A. What comes next? Draw it.',[[['circle','star','circle','star','circle'],'star'],[['heart','square','heart','square','heart'],'square']]),
   CO('B. Colour: red, yellow, red, yellow.',[['circle','red'],['circle','yellow'],['circle','red'],['circle','yellow']]),
   CH('C. What comes next? Circle.',[['clap, stamp, clap, ...',['stamp','clap'],0]]),
   DR('D. Copy this pattern: ● ○ ● ○ ● ○',100)),
  pg('Simple Patterns Challenge ★★★','A grown-up reads each question. Think carefully.','Continue harder patterns (ABB, ABC), find mistakes and make patterns.',
   PT('A. What comes next? Draw it.',[[['star','heart','heart','star','heart'],'heart'],[['circle','square','tri','circle','square'],'tri']]),
   CH('B. Spot the mistake. Which one is wrong?',[['red, blue, red, red, red, blue (which place?)',['3rd','4th'],1],['cat, dog, cat, dog, dog, dog (which place?)',['5th','2nd'],0]]),
   CH('C. True or false? Circle.',[['A pattern repeats again and again.',0],['circle, square, circle, square is a pattern.',0],['1, 2, 1, 2, 1 comes next is 1.',1]],TF),
   DR('D. Make your own pattern with three shapes.',170)),
  pg('Topic Test: Simple Patterns (1)','A grown-up reads each question and marks it out of 20.','Check continuing shape and colour patterns.',
   SC(20,10,16),
   PT('1. What comes next? Draw it. (4 marks)',[[['circle','tri','circle','tri','circle'],'tri'],[['star','square','star','square','star'],'square'],[['heart','heart','circle','heart','heart'],'circle'],[['square','circle','square','circle','square'],'circle']]),
   CO('2. Colour the pattern: green, red, green, red. (2 marks)',[['tri','green'],['tri','red'],['tri','green'],['tri','red']])),
  pg('Topic Test: Simple Patterns (2)','Add up your marks from both pages.','Check sound and word patterns and making a pattern.',
   CH('3. What comes next? Circle. (4 marks)',[['clap, stamp, clap, stamp, ...',['clap','stamp'],0],['big, small, big, small, big, ...',['big','small'],1],['red, blue, red, blue, ...',['red','green'],0],['up, down, up, ...',['up','down'],1]]),
   CH('4. Is it a pattern? Circle. (4 marks)',[['● ○ ● ○ ● ○',0],['● ● ○ ● ○ ○',1],['★ ♥ ★ ♥ ★ ♥',0],['★ ★ ★ ♥ ★',1]],YN),
   DR('5. Make your own pattern with two shapes. (6 marks)',120),
   HOW),
  pg('Word Mat: Simple Patterns','Keep this mat on the table. Say each pattern aloud.','Know that a pattern repeats in the same order.',
   CN(['red-circle','blue-circle','red-circle','blue-circle'],'A <b>pattern</b> repeats in the same order again and again. Say it, then say what comes next: red, blue, red, blue, <b>red</b>!','Pattern'),
   PT('AB pattern: two things take turns.',[[['circle','star','circle','star','circle'],'star']]),
   PT('ABB pattern: one, then two the same.',[[['heart','square','square','heart','square'],'square']]),
   NO('<b>Pattern words</b><br><b>pattern</b>: the same order again and again · <b>repeat</b>: do it again<br><b>next</b>: what comes after · <b>mistake</b>: the part that does not fit'),
   BK(['pattern','repeat','next','colour','shape','clap','stamp','mistake']),
   DR('Draw a bead pattern: red, blue, red, blue.',130))]);
});

/* D3: Nursery Maths topics 9 to 12 (First, next, last; Counting back and zero; Numbers to 15; Big and small, tall and short).
   Same method as D1 and D2: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PS=(h,items)=>({t:'picsub',h,items});
 const FNL=['first','next','last'];

 /* ---- Topic 9: First, next, last ---- */
 mo(25,'Who Is First?',
  PA('Four animals run a race. The rabbit is first. The dog is second. The duck is third. The turtle is last.'),
  CH('B. Listen again. Circle the answer.',[['Who is first?',['rabbit','duck'],0],['Who is last?',['dog','turtle'],1],['Who is second?',['dog','rabbit'],0],['Who is third?',['turtle','duck'],1]]),
  CY('C. Look at the race. Write first or last.',[['rabbit','{{first}}'],['dog','second'],['duck','third'],['turtle','{{last}}']]));
 mo(26,'In Order',
  CH('B. What happens first? Circle.',[['Open the door or walk in?',['open the door','walk in'],0],['Take a bath or put on clothes?',['take a bath','put on clothes'],0],['Eat the mango or cut the mango?',['eat','cut'],1]]),
  BK(FNL),
  CY('C. A chick hatches. Write first, next, last.',[['egg','{{first}}'],['hatching-chick','{{next}}'],['chicken','{{last}}']]),
  CY('D. A plant grows. Write first, next, last.',[['seedling','{{first}}'],['potted-plant','{{next}}'],['sunflower','{{last}}']]));
 mo(27,'Draw the Line',
  CY('B. Look at the line of things that go.',[['bus','1st'],['automobile','2nd'],['bicycle','3rd'],['auto-rickshaw','last']]),
  CH('C. Circle the answer.',[['Which is first?',['bus','bicycle'],0],['Which is last?',['car','rickshaw'],1],['Which is second?',['car','bus'],0],['Which is third?',['bicycle','bus'],0]]));
 addPages(S,'First, next, last',[
  pg('First, Next, Last Warm-up ★','Start here if these words are new. Line up three toys and say first, next, last.','Use first, next and last with help.',
   CY('A. Look at the line.',[['cat','first'],['dog','next'],['cow','last']]),
   CH('B. Circle the answer.',[['Who is first?',['cat','cow'],0],['Who is last?',['dog','cow'],1],['Who is next after the cat?',['dog','cow'],0]]),
   CH('C. What happens first? Circle.',[['Wake up or go to school?',['wake up','go to school'],0],['Wash hands or eat?',['wash hands','eat'],0]]),
   CY('D. Write first or last.',[['egg','{{first}}'],['hatching-chick','next'],['chicken','{{last}}']]),
   DR('E. Draw 3 balls in a line. Colour the first ball red.',120)),
  pg('First, Next, Last Challenge ★★★','A grown-up reads each question. Think carefully.','Use first, second, third and last, and put events in order.',
   CH('A. True or false? Circle.',[['First comes before last.',0],['In a line of 3, the second one is in the middle.',0],['We put on shoes, then socks.',1],['The last one in a line is at the end.',0]],TF),
   PA('Five children wait for the bus. Ali is first. Sara is second. Hamza is third. Zara is fourth. Bilal is last.'),
   CH('B. Listen. Circle the answer.',[['Who is third?',['Hamza','Ali'],0],['Who is just after Ali?',['Sara','Zara'],0],['Who is just before Bilal?',['Zara','Hamza'],0],['How many children wait?',['4','5'],1]]),
   CY('C. Put in order: first, next, last.',[['cloud','{{first}}'],['cloud-with-rain','{{next}}'],['rainbow','{{last}}']]),
   DR('D. Draw what you do first, next and last in the morning.',55)),
  pg('Topic Test: First, Next, Last (1)','A grown-up reads each question and marks it out of 20.','Check first, second, third and last in a line.',
   SC(20,10,16),
   PA('The ducks walk to the pond. The big duck is first. The brown duck is second. The small duck is last.'),
   CH('1. Listen. Circle the answer. (3 marks)',[['Who is first?',['big duck','small duck'],0],['Who is last?',['brown duck','small duck'],1],['Who is second?',['brown duck','big duck'],0]]),
   CY('2. Look at the line. Write first or last. (2 marks)',[['lion','{{first}}'],['horse','second'],['goat','third'],['mouse','{{last}}']]),
   CH('3. Look at the line above. Circle. (3 marks)',[['Which animal is second?',['horse','goat'],0],['Which animal is third?',['lion','goat'],1],['Which animal is just after the lion?',['horse','mouse'],0]])),
  pg('Topic Test: First, Next, Last (2)','Add up your marks from both pages.','Check putting events in order.',
   CH('4. What happens first? Circle. (4 marks)',[['Brush teeth or go to bed?',['brush teeth','go to bed'],0],['Plant a seed or pick a flower?',['plant a seed','pick a flower'],0],['Eat or wash the plate?',['eat','wash the plate'],0],['Put on a coat or go out in the cold?',['put on a coat','go out'],0]]),
   CY('5. Write first, next, last. (3 marks)',[['egg','{{first}}'],['hatching-chick','{{next}}'],['chicken','{{last}}']]),
   CY('6. Write first, next, last. (3 marks)',[['seedling','{{first}}'],['potted-plant','{{next}}'],['sunflower','{{last}}']]),
   DR('7. Draw 3 cars in a line. Colour the last car blue. (2 marks)',70),
   HOW),
  pg('Word Mat: First, Next, Last','Keep this mat on the table. Point and say each word.','Know the words for order and position.',
   CN(['rabbit','dog','turtle'],'In a race, the one at the front is <b>first</b>. The one at the end is <b>last</b>. The ones in between are <b>second</b>, <b>third</b> and so on.','Order in a line'),
   CY('First, next, last',[['egg','first'],['hatching-chick','next'],['chicken','last']]),
   CY('1st, 2nd, 3rd, 4th',[['bus','1st first'],['automobile','2nd second'],['bicycle','3rd third'],['auto-rickshaw','4th last']]),
   NO('<b>Order words</b><br><b>first</b>: at the front, comes before all · <b>next</b>: comes after<br><b>last</b>: at the end · <b>before</b> and <b>after</b> · <b>second</b>, <b>third</b>: 2nd and 3rd in line'),
   BK(['first','next','last','second','third','before','after','line']))]);

 /* ---- Topic 10: Counting back and zero ---- */
 mo(28,'Rocket Countdown',
  CN(['rocket'],'Count back to make the rocket fly: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0. Blast off!','Counting back'),
  BX('B. Count back. Write the missing numbers.',['{{10}}|9|8|{{7}}|6|{{5}}','4|{{3}}|2|{{1}}|0','8|{{7}}|6|{{5}}|4|{{3}}']),
  F('C. What comes just before? Write it.',['{{4}}, 5','{{8}}, 9','{{2}}, 3','{{9}}, 10'],4),
  PS('D. Cross out one. How many are left?',[[5,1,'star'],[3,1,'heart'],[7,1,'circle']]));
 mo(29,'Zero Means None',
  CN(['basket'],'<b>Zero</b> means none. If you eat all 3 sweets, there are 0 left. We write zero like this: 0.','Zero'),
  PS('B. Cross them all out. How many are left?',[[3,3,'circle'],[2,2,'star'],[4,4,'heart']]),
  WP('C. A grown-up reads. Write the answer.',['There are 2 kites in the sky. Both fly away. How many now? {{0}}','There are 4 cups. None break. How many now? {{4}}','There is 1 egg. Ammi cooks it. How many now? {{0}}']));
 mo(30,'Count and Colour',
  BX('B. Count back from 10 to 0.',['10|{{9}}|8|{{7}}|6|{{5}}','{{4}}|3|{{2}}|1|{{0}}']),
  PI('C. Count. Circle the right number.',[[6,'star',[6,5,7]],[3,'heart',[2,3,4]],[9,'circle',[8,10,9]]]),
  DR('D. Draw 0 apples on the plate. What do you see?',55));
 addPages(S,'Counting back and zero',[
  pg('Counting Back and Zero Warm-up ★','Start here if counting back is new. Hold up 5 fingers and fold one down at a time.','Count back from 5 and know that 0 means none, with help.',
   BX('A. Count back from 5. Say each number.',['5|4|3|2|1|0']),
   BX('B. Write the missing numbers.',['5|{{4}}|3|{{2}}|1','5|4|{{3}}|2|{{1}}']),
   PS('C. Cross out one. How many are left?',[[3,1,'star'],[4,1,'circle']]),
   PS('D. Cross them all out. How many are left?',[[2,2,'heart']]),
   CH('E. Circle the zero.',[['Which number means none?',['1','0'],1]]),
   DR('F. Draw an empty plate. It has 0 cookies.',100)),
  pg('Counting Back and Zero Challenge ★★★','A grown-up reads each question. Think carefully.','Count back from 10, use zero and solve stories.',
   CH('A. True or false? Circle.',[['When we count back, the numbers get smaller.',0],['Zero means a lot.',1],['Just before 6 comes 5.',0],['10, 9, 7, 8 is counting back.',1]],TF),
   BX('B. Count back. Fill in.',['{{10}}|{{9}}|8|7|{{6}}','6|{{5}}|{{4}}|3|{{2}}','{{3}}|2|{{1}}|{{0}}']),
   WP('C. A grown-up reads. Write the answer.',['There are 4 birds on a wall. One flies away, then another. How many now? {{2}}','Hamza has 3 sweets. He eats them all. How many now? {{0}}','A rocket count starts at 5. What number comes last? {{0}}']),
   CH('D. Spot the mistake. Which number is wrong?',[['7, 6, 5, 3, 2',['5','3'],1],['9, 8, 7, 7, 5',['the second 7','9'],0]])),
  pg('Topic Test: Counting Back and Zero (1)','A grown-up reads each question and marks it out of 25.','Check counting back from 10.',
   SC(25,13,20),
   BX('1. Count back. Write the missing numbers. (6 marks)',['10|{{9}}|8|{{7}}|6','5|{{4}}|3|{{2}}|1|{{0}}','9|8|{{7}}|6|5']),
   NO('Use the number line to help you count back.'),{t:'numline'},
   F('2. What comes just before? (6 marks)',['{{6}}, 7','{{2}}, 3','{{9}}, 10','{{0}}, 1','{{4}}, 5','{{7}}, 8'],3),
   PS('3. Cross out one. How many are left? (3 marks)',[[6,1,'star'],[4,1,'heart'],[8,1,'circle']])),
  pg('Topic Test: Counting Back and Zero (2)','Add up your marks from both pages.','Check zero and counting back stories.',
   PS('4. Cross them all out. How many are left? (2 marks)',[[3,3,'circle'],[5,5,'star']]),
   CH('5. Is the answer zero? Circle. (4 marks)',[['2 ducks, 2 swim away',0],['4 mangoes, eat 2',1],['1 cup breaks',0],['5 balls, lose none',1]],YN),
   WP('6. A grown-up reads. Write the answer. (3 marks)',['There are 3 cars. One drives away. How many now? {{2}}','There are 2 apples. Sara eats both. How many now? {{0}}','There are 6 kites. One gets lost. How many now? {{5}}']),
   CH('7. Circle the number that means none. (1 mark)',[['Which is zero?',['0','10'],0]]),
   HOW),
  pg('Word Mat: Counting Back and Zero','Keep this mat on the table. Count back with your finger.','Know how to count back and that 0 means none.',
   CN(['rocket'],'<b>Counting back</b>: say the numbers getting smaller. 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0. Blast off!','Count back'),
   CN(['basket'],'<b>Zero</b> means none, nothing left. An empty basket has 0 things in it.','Zero: 0'),
   {t:'numline'},
   NO('<b>Hop back on the line</b><br>Start at 10 and hop back one step at a time ← until you reach 0.<br>One less than 1 is 0.'),
   BX('Count back from 10 to 0',['10|9|8|7|6|5','5|4|3|2|1|0']),
   PS('5 take away 5 leaves 0',[[5,5,'star']]),
   BK(['count back','zero','none','empty','before','one less','left','blast off']))]);

 /* ---- Topic 11: Numbers to 15 ---- */
 mo(31,'After Ten',
  CT('B. Count and write.',[[13,'heart'],[15,'circle'],[14,'star'],[11,'square']]),
  F('C. Ten and some more.',['10 and 1 more is {{11}}','10 and 3 more is {{13}}','10 and 5 more is {{15}}','10 and 2 more is {{12}}'],2));
 mo(32,'Count and Write',
  CT('B. Count again. Write how many.',[[12,'star'],[15,'heart'],[11,'square'],[14,'circle']]),
  CH('C. Which number is bigger? Circle.',[['12 or 15',['12','15'],1],['14 or 11',['14','11'],0],['13 or 10',['13','10'],0]]));
 mo(33,'Write 11, 12, 13',
  BX('B. Write the missing numbers.',['10|{{11}}|12|{{13}}','{{11}}|12|{{13}}|14']),
  CT('C. Count. Write 11, 12 or 13.',[[12,'heart'],[13,'star'],[11,'circle'],[12,'square']]));
 mo(34,'Write 14 and 15',
  TR('B. Trace again.',['14','15'],6),
  CT('C. Count. Write 14 or 15.',[[14,'star'],[15,'heart'],[15,'circle'],[14,'square']]));
 mo(35,'Missing Numbers',
  BX('B. Count back. Fill in.',['15|{{14}}|13|{{12}}|11','{{10}}|9|8|{{7}}|6']),
  F('C. What comes next?',['11, 12, {{13}}','13, 14, {{15}}','9, 10, {{11}}','12, 13, {{14}}'],2),
  F('D. What comes just before?',['{{14}}, 15','{{11}}, 12','{{12}}, 13','{{10}}, 11'],4),
  BX('E. Fill in 1 to 15.',['{{1}}|2|3|{{4}}|5|{{6}}|7|8','{{9}}|10|11|{{12}}|13|14|{{15}}']));
 mo(36,'How Many?',
  PI('B. Count again. Circle the number.',[[13,'heart',[13,14,12]],[15,'star',[11,15,14]],[12,'circle',[12,13,11]]]),
  DR('C. Draw 11 dots.',100));
 mo(37,'Which Has More?',
  CM('B. Circle the group that has more.',[[11,15,'star'],[13,8,'square']]),
  CH('C. Which is more? Circle.',[['11 or 14',['11','14'],1],['15 or 12',['15','12'],0],['10 or 13',['10','13'],1],['14 or 9',['14','9'],0]]));
 mo(38,'Ten and Some More',
  {t:'picsum',h:'B. Ten and some more. Count them all.',items:[[10,1,'circle'],[10,3,'star'],[10,4,'heart']]},
  F('C. Fill in.',['10 and {{2}} more make 12.','10 and {{5}} more make 15.','10 and {{3}} more make 13.','10 and {{1}} more make 11.'],2),
  WP('D. A grown-up reads. Write the answer.',['A box has 10 crayons and 4 more crayons. How many crayons? {{14}}','There are 10 children and 1 teacher. How many people? {{11}}']));
 mo(39,'Number Stories',
  WP('B. A grown-up reads. Write the answer.',['There are 14 crayons. Ali takes 1. How many now? {{13}}','Zara has 11 stickers. She gets 1 more. How many now? {{12}}','There are 10 cars and 5 more come. How many cars? {{15}}']),
  DR('C. Draw a story about 12 stars.',110));
 mo(40,'Draw 13',
  DR('B. Draw 15 dots.',140),
  CH('C. Circle the right number.',[['ten and three more',['13','15'],0],['ten and five more',['14','15'],1]]));
 addPages(S,'Numbers to 15',[
  pg('Numbers to 15 Warm-up ★','Start here if 11 to 15 are new. Count real buttons or beans with a grown-up.','Count and write 11 to 15 with help.',
   CN(['star'],'After 10 we say 11, 12, 13, 14, 15. Count on from 10, one at a time.','Count on from 10'),
   CT('A. Count. Write how many.',[[11,'circle'],[12,'star']]),
   TR('B. Trace the numbers.',['11','13','15'],5),
   BX('C. Write the missing numbers.',['10|11|{{12}}|13','13|{{14}}|15'])),
  pg('Numbers to 15 Challenge ★★★','A grown-up reads each question. Think carefully.','Order, compare and use numbers to 15 and explain.',
   CH('A. True or false? Circle.',[['14 is more than 12.',0],['After 13 comes 15.',1],['15 is ten and five more.',0],['11 is less than 10.',1]],TF),
   BX('B. Count back from 15. Fill in.',['15|{{14}}|{{13}}|12|{{11}}|10']),
   F('C. Think it through.',['I am one more than 13. I am {{14}}.','I am one less than 12. I am {{11}}.','I come just after 14. I am {{15}}.','I am 10 and 3 more. I am {{13}}.'],2),
   WP('D. A grown-up reads.',['There are 12 eggs. Ammi buys 2 more. How many eggs now? {{14}}','Bilal has 15 marbles. He gives 1 away. How many now? {{14}}','A tray holds 10 cups and 3 more. How many cups? {{13}}'])),
  pg('Topic Test: Numbers to 15 (1)','A grown-up reads each question and marks it out of 22.','Check counting, writing and comparing 11 to 15.',
   SC(22,11,18),
   CT('1. Count. Write how many. (4 marks)',[[12,'star'],[14,'circle'],[11,'heart'],[15,'square']]),
   BX('2. Write the missing numbers. (5 marks)',['10|{{11}}|12|{{13}}|14|{{15}}','11|12|{{13}}|{{14}}|15']),
   CM('3. Circle the group that has more. (2 marks)',[[13,10,'star'],[11,15,'circle']])),
  pg('Topic Test: Numbers to 15 (2)','Add up your marks from both pages.','Check ten and some more, bigger numbers and stories.',
   F('4. Ten and some more. (4 marks)',['10 and 2 more is {{12}}','10 and 4 more is {{14}}','10 and 1 more is {{11}}','10 and 5 more is {{15}}'],2),
   CH('5. Which is more? Circle. (4 marks)',[['12 or 14',['12','14'],1],['15 or 11',['15','11'],0],['13 or 9',['13','9'],0],['10 or 12',['10','12'],1]]),
   WP('6. A grown-up reads. Write the answer. (3 marks)',['There are 13 balloons. 1 pops. How many now? {{12}}','Sara has 14 beads. She gets 1 more. How many now? {{15}}','Ali counts 10 ducks and 1 more. How many ducks? {{11}}']),
   HOW),
  pg('Word Mat: Numbers to 15','Keep this mat on the table. Point and count.','Know the numbers 11 to 15 as ten and some more.',
   CN(['star'],'11 to 15 are ten and some more. <b>11</b> is ten and 1. <b>12</b> is ten and 2. <b>13</b> is ten and 3. <b>14</b> is ten and 4. <b>15</b> is ten and 5.','Ten and some more'),
   {t:'numline'},
   BX('Count from 1 to 15',['1|2|3|4|5','6|7|8|9|10','11|12|13|14|15']),
   NO('<b>Number names</b><br>11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen'),
   {t:'picsum',h:'10 and 5 more is 15',items:[[10,5,'circle']]},
   BK(['eleven','twelve','thirteen','fourteen','fifteen','ten','more','count on']))]);

 /* ---- Topic 12: Big and small, tall and short ---- */
 mo(41,'Big and Small',
  CP('B. Big or small? Circle.',[['bus','a bus',0],['honeybee','a bee',1],['house','a house',0],['red-apple','an apple',1]],['big','small']),
  CH('C. Which is bigger? Circle.',[['a lion or a cat',['lion','cat'],0],['a pea or a watermelon',['pea','watermelon'],1]]));
 mo(42,'Small, Bigger, Biggest',
  CY('B. Write small or big under the first and last.',[['soccer-ball','{{small}}',34],['soccer-ball','middle',54],['soccer-ball','{{big}}',80]]),
  CH('C. Which is the biggest? Circle.',[['a cat, a cow, an elephant',['cat','elephant'],1],['a car, a bus, a bicycle',['bus','bicycle'],0]]));
 mo(43,'Tall and Short',
  CP('B. Tall or short? Circle.',[['palm-tree','a palm tree',0],['mushroom','a mushroom',1],['giraffe','a giraffe',0],['duck','a duck',1]],['tall','short']),
  CH('C. Who is taller? Circle.',[['Abbu or a baby',['Abbu','baby'],0],['a goat or a camel',['goat','camel'],1]]));
 mo(44,'Short to Tall',
  CY('B. Write short or tall under the first and last.',[['person','{{short}}',34],['person','middle',54],['person','{{tall}}',80]]),
  CH('C. Which is the tallest? Circle.',[['a hut, a house, a tall building',['hut','tall building'],1],['a flower, a bush, a tree',['tree','flower'],0]]));
 mo(45,'Which Is Bigger?',
  CP('B. Big or small? Circle.',[['elephant','an elephant',0],['ant','an ant',1],['whale','a whale',0],['mouse','a mouse',1]],['big','small']),
  CH('C. Which is smaller? Circle.',[['a cup or a bucket?',['cup','bucket'],0],['a ship or a boat?',['ship','boat'],1],['a mango or a grape?',['mango','grape'],1]]),
  DR('D. Draw a big circle and a small circle.',90));
 mo(46,'Taller or Shorter?',
  CP('B. Tall or short? Circle.',[['giraffe','a giraffe',0],['rabbit','a rabbit',1],['office-building','a tall building',0],['hut','a hut',1]],['tall','short']),
  F('C. Write taller or shorter.',['A camel is {{taller}} than a dog.','A mouse is {{shorter}} than a horse.','A pencil is {{shorter}} than a door.'],1));
 mo(47,'Big or Small?',
  SO('B. Sort again: big or small?',['big','small'],['elephant','ant','ship','button','tree','grape'],[0,1,0,1,0,1]),
  CP('C. Big or small? Circle.',[['camel','a camel',0],['honeybee','a bee',1],['bus','a bus',0],['lady-beetle','a ladybird',1]],['big','small']));
 mo(48,'Size Pictures',
  CP('B. Look and circle.',[['palm-tree','A palm tree is ...',0],['ant','An ant is ...',1]],['tall','short']),
  CP('C. Look and circle.',[['elephant','An elephant is ...',0],['grapes','A grape is ...',1],['house','A house is ...',0],['mouse','A mouse is ...',1]],['big','small']),
  CH('D. Which is taller? Circle.',[['a giraffe or a mouse',['giraffe','mouse'],0],['a tulip or a palm tree',['tulip','palm tree'],1]]));
 mo(49,'Size Stories',
  WP('B. A grown-up reads. Write the answer.',['Ali has a big kite and a small kite. How many kites? {{2}}','There are 4 tall trees. 1 falls down. How many tall trees now? {{3}}','Sara has 2 small dolls and 2 big dolls. How many dolls? {{4}}']),
  CH('C. Listen. Circle the answer.',[['A cow and a cat. Which is bigger?',['cow','cat'],0],['A tree and a flower. Which is shorter?',['tree','flower'],1]]));
 mo(50,'Draw Big and Small',
  CH('B. Look at your pictures. Circle.',[['Which ball is big?',['the first','the second'],0],['Which is taller, the tree or the flower?',['tree','flower'],0]]),
  DR('C. Draw a small house and a big house.',140));
 addPages(S,'Big and small, tall and short',[
  pg('Big and Small, Tall and Short Warm-up ★','Start here if these words are new. Compare real things at home.','Use big, small, tall and short with help.',
   CP('A. Big or small? Circle.',[['elephant','an elephant',0],['mouse','a mouse',1]],['big','small']),
   CP('B. Tall or short? Circle.',[['giraffe','a giraffe',0],['rabbit','a rabbit',1]],['tall','short']),
   CH('C. Which is bigger? Circle.',[['a ball or a house',['ball','house'],1],['a bus or a car',['bus','car'],0]]),
   CY('D. Look: small to big.',[['red-apple','small',34],['red-apple','middle',54],['red-apple','big',80]]),
   DR('E. Draw a big ball.',110)),
  pg('Big and Small, Tall and Short Challenge ★★★','A grown-up reads each question. Think carefully.','Compare and order sizes and explain answers.',
   CH('A. True or false? Circle.',[['A cat is bigger than a cow.',1],['A tree is taller than a flower.',0],['A mouse is small.',0],['A hut is taller than a tall building.',1]],TF),
   CY('B. Order from small to big. Write small, bigger, biggest.',[['balloon','{{small}}',34],['balloon','{{bigger}}',54],['balloon','{{biggest}}',80]]),
   WP('C. A grown-up reads. Write the answer.',['Ali is taller than Hamza. Hamza is taller than baby. Who is the tallest? {{Ali}}','A box is too small for a ball. Do we need a bigger box or a smaller box? {{bigger}}']),
   CH('D. Circle the odd one out.',[['elephant, whale, ant, bus',['ant','bus'],0],['giraffe, tree, tall building, mushroom',['mushroom','tree'],0]])),
  pg('Topic Test: Big and Small, Tall and Short (1)','A grown-up reads each question and marks it out of 22.','Check big and small.',
   SC(22,11,18),
   CP('1. Big or small? Circle. (4 marks)',[['elephant','an elephant',0],['ant','an ant',1],['house','a house',0],['honeybee','a bee',1]],['big','small']),
   CH('2. Which is bigger? Circle. (3 marks)',[['a cow or a cat',['cow','cat'],0],['a grape or a melon',['grape','melon'],1],['a bus or a bicycle',['bus','bicycle'],0]]),
   CY('3. Write small or big. (2 marks)',[['balloon','{{small}}',34],['balloon','middle',54],['balloon','{{big}}',80]])),
  pg('Topic Test: Big and Small, Tall and Short (2)','Add up your marks from both pages.','Check tall and short and taller and shorter.',
   CP('4. Tall or short? Circle. (4 marks)',[['giraffe','a giraffe',0],['mushroom','a mushroom',1],['palm-tree','a palm tree',0],['rabbit','a rabbit',1]],['tall','short']),
   BK(['taller','shorter']),
   F('5. Write taller or shorter. (3 marks)',['A tree is {{taller}} than a flower.','A baby is {{shorter}} than Ammi.','A camel is {{taller}} than a goat.'],1),
   CY('6. Write short or tall. (2 marks)',[['evergreen-tree','{{short}}',34],['evergreen-tree','middle',54],['evergreen-tree','{{tall}}',80]]),
   DR('7. Draw a tall tree and a short flower. (4 marks)',60),
   HOW),
  pg('Word Mat: Big and Small, Tall and Short','Keep this mat on the table. Point and say each word.','Know the words for size and height.',
   CN(['elephant','mouse'],'An elephant is <b>big</b>. A mouse is <b>small</b>.','Big and small'),
   CN(['giraffe','rabbit'],'A giraffe is <b>tall</b>. A rabbit is <b>short</b>. Stand them side by side to compare.','Tall and short'),
   CY('Small, bigger, biggest',[['red-apple','small',34],['red-apple','bigger',54],['red-apple','biggest',80]]),
   CY('Short, taller, tallest',[['evergreen-tree','short',34],['evergreen-tree','taller',54],['evergreen-tree','tallest',80]]),
   BK(['big','small','bigger','smaller','tall','short','taller','shorter']))]);
});

/* D4: Nursery Maths topics 13 to 15 (Circles, squares and triangles around us; Adding with pictures; Counting to 20 with objects).
   Same method as D1 to D3: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SH=['circle','square','triangle'];
 const PSUM=(h,items)=>({t:'picsum',h,items});

 /* ---- Topic 13: Circles, squares and triangles around us ---- */
 mo(51,'Three Shapes',
  CP('B. Look again. Circle the shape.',[['wheel','a wheel',0],['game-die','a dice',1],['pizza','a slice of pizza',2],['cookie','a biscuit',0]],SH),
  CT('C. Count the shapes. Write how many.',[[3,'circle'],[4,'square'],[5,'tri'],[2,'circle']]));
 mo(52,'Trace the Shapes',
  CH('B. Name the shape you traced. Circle.',[['It is round.',['circle','square'],0],['It has 3 sides.',['triangle','square'],0],['It has 4 sides.',['circle','square'],1]]),
  F('C. Write the number.',['A square has {{4}} sides.','A triangle has {{3}} sides.'],2),
  BK(['circle','square','triangle','round','sides']),
  NO('Tip: run your finger along each side and count out loud: one, two, three.'));
 mo(53,'Shapes at Home',
  SO('B. Write each thing under its shape.',SH,['plate','dice','pizza slice','wheel','window','flag'],[0,1,2,0,1,2]),
  CH('C. Circle the shape.',[['A coin is a ...',['circle','triangle'],0],['A tile is a ...',['square','circle'],0],['A slice of cheese can be a ...',['triangle','circle'],0]]),
  DR('D. Draw one round thing in your home.',90));
 mo(54,'Sides and Corners',
  CH('B. True or false? Circle.',[['A square has 4 corners.',0],['A triangle has 4 sides.',1],['A circle is round.',0],['A circle has 3 corners.',1]],TF),
  CP('C. How many sides? Circle.',[['triangular-flag','a flag',0],['yellow-square','a square',1]],['3 sides','4 sides']));
 mo(55,'Colour the Shapes',
  CT('B. Count. Write how many.',[[6,'circle'],[4,'tri'],[5,'square'],[3,'star']]),
  CH('C. Circle the answer.',[['Which shape is round?',['circle','square'],0],['Which shape has 3 corners?',['square','triangle'],1]]),
  BK(['circle','square','triangle','round','sides','corners']));
 mo(56,'Sort the Things',
  CP('B. Look. Circle the shape.',[['coin','a coin',0],['window','a window',1],['triangular-flag','a flag',2],['doughnut','a doughnut',0],['framed-picture','a frame',1],['cheese-wedge','cheese',2]],SH),
  CT('C. Count. Write how many.',[[5,'circle'],[3,'tri'],[4,'square'],[6,'circle']]),
  DR('D. Draw a square tile and a round plate.',50));
 mo(57,'Count the Shapes',
  CM('B. Circle the group that has more.',[[3,5,'tri'],[6,2,'circle'],[4,1,'square']]),
  PI('C. Count. Circle the right number.',[[5,'square',[4,5,6]],[3,'circle',[3,2,4]],[7,'tri',[6,7,8]]]),
  F('D. Count the sides and write.',['1 triangle has {{3}} sides.','2 triangles have {{6}} sides.','1 square has {{4}} sides.'],1));
 mo(58,'Which Shape?',
  CP('B. Look and circle.',[['wheel','a wheel is a ...',0],['game-die','a dice is a ...',1],['pizza','a pizza slice is a ...',2],['coin','a coin is a ...',0]],SH),
  CH('C. Listen. Circle the shape.',[['I am round and I roll.',['circle','square'],0],['I have 3 sides.',['triangle','circle'],0],['I have 4 sides the same.',['square','triangle'],0],['I have no corners.',['circle','triangle'],0]]),
  DR('D. Draw a shape. Say its name.',50));
 mo(59,'Shape Stories',
  CT('B. Count the shapes. Write how many.',[[3,'circle'],[2,'square'],[4,'tri'],[5,'circle']]),
  CH('C. Listen. Circle the answer.',[['Zara has 2 round biscuits and eats 1. How many left?',['1','2'],0],['Ali draws 1 square and 1 triangle. How many shapes?',['2','3'],0]]));
 mo(60,'Shape House',
  CH('B. Look at your house. Circle.',[['The roof is a ...',['triangle','circle'],0],['The sun is a ...',['circle','square'],0]]),
  F('C. How many did you draw? Write.',['triangles: {{____}}','squares: {{____}}','circles: {{____}}'],3));
 addPages(S,'Circles, squares and triangles around us',[
  pg('Shapes Warm-up ★','Start here if shapes are new. Hold a plate, a book and a sandwich cut in half.','Name a circle, a square and a triangle with help.',
   CN(['blue-circle','yellow-square','triangular-flag'],'This is a <b>circle</b>. This is a <b>square</b>. This is a <b>triangle</b>.','Three shapes'),
   TS('A. Trace each shape with your finger, then a crayon.',['circle','square','tri']),
   CP('B. Circle the shape.',[['coin','a coin',0],['window','a window',1],['triangular-flag','a flag',2]],SH),
   CO('C. Colour the shapes.',[['circle','red'],['square','blue'],['tri','yellow']])),
  pg('Shapes Challenge ★★★','A grown-up reads each question. Think carefully.','Use sides and corners to name and sort shapes, and explain.',
   CH('A. True or false? Circle.',[['A square turned on its corner is still a square.',0],['A triangle has 3 corners.',0],['A circle has 1 corner.',1],['A dice has square faces.',0]],TF),
   CH('B. Guess my shape. Circle.',[['I have 4 sides and 4 corners.',['square','triangle'],0],['I have no sides that are straight.',['circle','square'],0],['I have 1 fewer side than a square.',['triangle','circle'],0]]),
   CH('C. Spot the odd one out. Circle it.',[['coin, plate, wheel, flag',['flag','coin'],0],['window, tile, dice, pizza slice',['pizza slice','tile'],0]]),
   F('D. Count all the sides.',['2 squares have {{8}} sides.','1 triangle and 1 square have {{7}} sides.'],1),
   DR('E. Draw a robot using circles, squares and triangles.',60)),
  pg('Topic Test: Shapes (1)','A grown-up reads each question and marks it out of 22.','Check naming circles, squares and triangles.',
   SC(22,11,18),
   CP('1. Circle the shape. (6 marks)',[['wheel','a wheel',0],['game-die','a dice',1],['pizza','a pizza slice',2],['coin','a coin',0],['window','a window',1],['triangular-flag','a flag',2]],SH),
   CT('2. Count. Write how many. (4 marks)',[[4,'circle'],[3,'square'],[5,'tri'],[2,'square']])),
  pg('Topic Test: Shapes (2)','Add up your marks from both pages.','Check sides, corners and sorting shapes.',
   F('3. Write the number. (4 marks)',['A triangle has {{3}} sides.','A square has {{4}} sides.','A triangle has {{3}} corners.','A circle has {{0}} corners.'],1),
   SO('4. Write each thing under its shape. (6 marks)',SH,['coin','tile','flag','plate','window','cheese'],[0,1,2,0,1,2]),
   DR('5. Draw a triangle and a square. (2 marks)',150),
   HOW),
  pg('Word Mat: Shapes','Keep this mat on the table. Point and say each word.','Know the names of circles, squares and triangles.',
   CN(['blue-circle','coin','wheel'],'A <b>circle</b> is round. It has no sides and no corners. A coin and a wheel are circles.','Circle'),
   CN(['yellow-square','window','game-die'],'A <b>square</b> has 4 straight sides that are the same and 4 corners. A window and a dice face are squares.','Square'),
   CN(['triangular-flag','pizza','cheese-wedge'],'A <b>triangle</b> has 3 sides and 3 corners. A flag and a pizza slice can be triangles.','Triangle'),
   NO('<b>Shape words</b><br><b>side</b>: a straight edge · <b>corner</b>: where two sides meet · <b>round</b>: curved, no corners'),
   TS('Trace and say',['circle','square','tri']),
   BK(['circle','square','triangle','side','corner','round','straight','shape']))]);

 /* ---- Topic 14: Adding with pictures ---- */
 mo(61,'Putting Together',
  PSUM('B. Count both groups. How many in all?',[[3,1,'heart'],[2,2,'square'],[1,4,'circle']]),
  FP('C. Look and write how many in all.',[['red-apple','2 apples and 1 more apple make {{3}}.'],['banana','1 banana and 1 more make {{2}}.'],['balloon','3 balloons and 2 more make {{5}}.'],['duck','2 ducks and 2 more make {{4}}.']],2),
  BK(['add','+','in all','more','together']));
 mo(62,'Count and Add',
  F('B. Add. Write the answer.',['1 + 2 = {{3}}','2 + 2 = {{4}}','3 + 1 = {{4}}','2 + 3 = {{5}}','1 + 1 = {{2}}','4 + 1 = {{5}}'],3),
  CH('C. Circle the right answer.',[['2 + 1',['3','4'],0],['3 + 2',['4','5'],1]]),
  PSUM('D. Count and add.',[[1,3,'star'],[2,2,'circle']]));
 mo(63,'Fruit Sums',
  FP('B. Look and add.',[['grapes','2 + 2 = {{4}}'],['tangerine','1 + 3 = {{4}}'],['red-apple','3 + 2 = {{5}}'],['banana','2 + 1 = {{3}}']],2),
  PSUM('C. Count and add.',[[2,1,'circle'],[3,2,'star']]),
  DR('D. Draw 2 mangoes and 1 more mango.',90));
 mo(64,'Add One More',
  PSUM('B. Add one more. Count them all.',[[1,1,'star'],[2,1,'heart'],[3,1,'circle'],[4,1,'square']]),
  F('C. One more than ...',['One more than 2 is {{3}}.','One more than 4 is {{5}}.','One more than 1 is {{2}}.','One more than 3 is {{4}}.'],2),
  DR('D. Draw 3 stars. Draw 1 more. How many now?',80));
 mo(65,'Toy Sums',
  PSUM('B. Count and add.',[[2,2,'circle'],[1,3,'heart'],[3,2,'square'],[4,1,'star']]),
  WP('C. A grown-up reads. Write the answer.',['Ali has 2 kites. He gets 2 more. How many kites now? {{4}}','Sara has 3 dolls and 1 teddy. How many toys? {{4}}','There are 1 red ball and 4 blue balls. How many balls? {{5}}']),
  CH('D. Circle the answer.',[['1 car + 2 cars',['3','4'],0],['2 drums + 1 drum',['2','3'],1]]));
 mo(66,'Which Sum?',
  PSUM('B. Count and add.',[[1,2,'circle'],[2,3,'heart'],[3,1,'star']]),
  CH('C. Which sum makes 5? Circle.',[['2 + 3 or 2 + 2',['2 + 3','2 + 2'],0],['4 + 1 or 3 + 1',['4 + 1','3 + 1'],0],['1 + 3 or 1 + 4',['1 + 3','1 + 4'],1]]),
  MA('D. Draw a line from each sum to its answer.',['1 + 3','2 + 3','1 + 1'],['2','4','5']));
 mo(67,'Draw and Add',
  PSUM('B. Count and add.',[[2,2,'star'],[4,1,'circle']]),
  F('C. Add.',['1 + 4 = {{5}}','3 + 1 = {{4}}','2 + 1 = {{3}}'],3),
  CH('D. Circle the answer.',[['1 + 2',['3','2'],0],['2 + 3',['4','5'],1]]));
 mo(68,'Animal Stories',
  FP('B. Look and add.',[['rabbit','1 rabbit + 2 rabbits = {{3}}'],['cat','2 cats + 1 cat = {{3}}'],['bird','3 birds + 2 birds = {{5}}'],['fish','2 fish + 2 fish = {{4}}']],2),
  CH('C. Listen. Circle the answer.',[['4 hens eat. 1 more hen comes. How many hens?',['5','4'],0],['1 cow and 1 goat. How many animals?',['1','2'],1]]),
  DR('D. Draw 2 frogs and 1 more frog.',80));
 mo(69,'Match the Sum',
  MA('B. Draw a line again.',['4 + 1','1 + 2','1 + 1','2 + 2'],['3','2','4','5']),
  PSUM('C. Count and add.',[[1,3,'heart'],[2,1,'circle'],[3,2,'square']]),
  F('D. Fill in the answer.',['2 + 2 = {{4}}','3 + 1 = {{4}}'],2));
 mo(70,'My Adding Picture',
  WP('B. A grown-up reads. Write the answer.',['There are 3 cookies on a plate. Ammi puts 1 more. How many cookies? {{4}}','2 children play. 3 more come. How many children? {{5}}']),
  PSUM('C. Count and add.',[[2,1,'star']]));
 addPages(S,'Adding with pictures',[
  pg('Adding Warm-up ★','Start here if adding is new. Use real spoons or blocks: make two groups, push them together and count.','Add two small groups to 3 with help.',
   CN(['red-apple','red-apple'],'1 apple and 1 more apple. Push them together. Count: one, two. 1 + 1 = 2.','Put together'),
   PSUM('A. Count both groups. How many in all?',[[1,1,'circle'],[1,2,'star'],[2,1,'heart']]),
   FP('B. Look and add.',[['balloon','1 + 1 = {{2}}'],['kite','2 + 1 = {{3}}']],2),
   CH('C. Circle the answer.',[['1 + 1',['2','3'],0],['1 + 2',['3','4'],0]]),
   DR('D. Draw 1 ball. Draw 1 more ball.',100)),
  pg('Adding Challenge ★★★','A grown-up reads each question. Think carefully.','Add to 5, find missing parts and spot mistakes.',
   CH('A. True or false? Circle.',[['2 + 2 = 4',0],['3 + 1 = 5',1],['1 + 4 = 4 + 1',0],['When we add, the number gets smaller.',1]],TF),
   F('B. What is missing?',['2 + {{1}} = 3','{{3}} + 1 = 4','1 + {{4}} = 5','2 + {{3}} = 5'],2),
   CH('C. Spot the mistake. Which sum is wrong?',[['2 + 1 = 3 or 2 + 2 = 5',['2 + 1 = 3','2 + 2 = 5'],1],['1 + 3 = 4 or 3 + 2 = 4',['1 + 3 = 4','3 + 2 = 4'],1]]),
   WP('D. A grown-up reads. Write the answer.',['Hamza has 5 sweets in two hands. 2 are in one hand. How many are in the other hand? {{3}}','Zara has 2 red beads and 2 blue beads. Bilal has 3 beads. Who has more? {{Zara}}']),
   DR('E. Draw two groups that make 5 in all.',60)),
  pg('Topic Test: Adding (1)','A grown-up reads each question and marks it out of 20.','Check adding pictures to 5.',
   SC(20,10,16),
   PSUM('1. Count and add. (4 marks)',[[2,1,'circle'],[3,2,'star'],[1,3,'heart'],[2,2,'square']]),
   FP('2. Look and add. (4 marks)',[['red-apple','2 + 1 = {{3}}'],['duck','1 + 1 = {{2}}'],['balloon','3 + 1 = {{4}}'],['teddy-bear','4 + 1 = {{5}}']],2),
   NO('Use your fingers, the pictures or the number line to help you count them all.'),{t:'numline'}),
  pg('Topic Test: Adding (2)','Add up your marks from both pages.','Check sums and adding stories.',
   F('3. Add. (4 marks)',['1 + 2 = {{3}}','2 + 3 = {{5}}','3 + 1 = {{4}}','2 + 2 = {{4}}'],2),
   MA('4. Draw a line from each sum to its answer. (3 marks)',['1 + 1','4 + 1','2 + 1'],['5','3','2']),
   WP('5. A grown-up reads. Write the answer. (3 marks)',['2 birds sit on a wall. 2 more come. How many birds? {{4}}','Ali has 3 cars. He gets 1 more. How many cars? {{4}}','There are 4 eggs and 1 more egg. How many eggs? {{5}}']),
   DR('6. Draw 1 + 2 with stars. (2 marks)',60),
   HOW),
  pg('Word Mat: Adding','Keep this mat on the table. Point and say each word.','Know the words and sign for adding.',
   CN(['red-apple','red-apple','red-apple'],'<b>Adding</b> means putting groups together. 2 apples + 1 apple = 3 apples. Count them all.','Adding'),
   NO('<b>Signs</b><br><b>+</b> means add, put together · <b>=</b> means makes, is the same as<br>Say it: two <b>plus</b> one <b>makes</b> three.'),
   PSUM('Sums to 5',[[1,1,'star'],[2,1,'star'],[2,2,'star'],[3,2,'star']]),
   BX('Ways to make 5',['1 + 4|2 + 3|3 + 2|4 + 1']),
   {t:'numline'},
   BK(['add','plus','+','makes','=','in all','more','together']))]);

 /* ---- Topic 15: Counting to 20 with objects ---- */
 mo(71,'Up to Twenty',
  CT('B. Count. Write how many.',[[18,'heart'],[20,'circle']]),
  BX('C. Say and write 11 to 20.',['11|{{12}}|13|{{14}}|15','16|{{17}}|18|{{19}}|20']),
  F('D. Ten and some more.',['10 and 6 more is {{16}}','10 and 9 more is {{19}}','10 and 10 more is {{20}}'],3));
 mo(72,'Count and Write',
  CT('B. Count again. Write how many.',[[17,'tri'],[16,'square']]),
  CH('C. Which number is bigger? Circle.',[['16 or 19',['16','19'],1],['20 or 17',['20','17'],0],['18 or 15',['18','15'],0]]));
 mo(73,'Write 16, 17, 18',
  CT('B. Count. Write 16, 17 or 18.',[[16,'star'],[18,'circle'],[17,'heart'],[18,'square']]),
  BX('C. Write the missing numbers.',['15|{{16}}|{{17}}|{{18}}|19']));
 mo(74,'Write 19 and 20',
  CT('B. Count. Write 19 or 20.',[[19,'star'],[20,'heart'],[20,'square'],[19,'circle']]),
  F('C. What comes next?',['17, 18, {{19}}','18, 19, {{20}}'],2),
  BX('D. Fill in 11 to 20.',['11|12|{{13}}|14|{{15}}','{{16}}|17|18|{{19}}|{{20}}']));
 mo(75,'Missing Numbers',
  BX('B. Count back. Fill in.',['20|{{19}}|18|{{17}}|16','15|{{14}}|13|{{12}}|11']),
  F('C. What comes just before?',['{{19}}, 20','{{16}}, 17','{{13}}, 14','{{17}}, 18'],4),
  F('D. What comes just after?',['18, {{19}}','15, {{16}}','19, {{20}}','11, {{12}}'],4),
  {t:'numline'});
 mo(76,'How Many?',
  CM('B. Circle the group that has more.',[[16,12,'star'],[14,19,'circle']]),
  DR('C. Draw 16 dots in two rows.',90));
 mo(77,'Ten and Some More',
  PSUM('B. Ten and some more. Count them all.',[[10,6,'circle'],[10,9,'star']]),
  F('C. Fill in.',['10 and {{7}} more make 17.','10 and {{8}} more make 18.','10 and {{9}} more make 19.','10 and {{6}} more make 16.'],2),
  BK(['ten','sixteen','seventeen','eighteen','nineteen','twenty']));
 mo(78,'One More, One Less',
  F('B. One more. Write it.',['One more than 15 is {{16}}.','One more than 17 is {{18}}.','One more than 18 is {{19}}.'],1),
  F('C. One less. Write it.',['One less than 17 is {{16}}.','One less than 19 is {{18}}.','One less than 16 is {{15}}.'],1),
  BX('D. Write the numbers on both sides.',['{{15}}|16|{{17}}','{{17}}|18|{{19}}','{{18}}|19|{{20}}']),
  CH('E. Circle the answer.',[['Which is one more than 19?',['20','18'],0],['Which is one less than 17?',['18','16'],1]]));
 mo(79,'Counting Stories',
  WP('B. A grown-up reads. Write the answer.',['There are 17 eggs. Ammi buys 1 more. How many now? {{18}}','Hamza has 20 sweets. He eats 1. How many now? {{19}}']),
  CH('C. Listen. Circle the answer.',[['10 cars and 7 more cars. How many?',['17','16'],0],['One less than 20 is ...',['19','18'],0]]),
  DR('D. Draw a story about 16 balloons.',80));
 mo(80,'My Collection',
  CH('B. Look at your 20 things. Circle.',[['How many in each row?',['10','5'],0],['How many rows?',['2','3'],0]]),
  F('C. Fill in.',['10 and 10 make {{20}}.','Twenty is {{two}} tens.'],2),
  BX('D. Count your things in tens.',['1|2|3|4|5|6|7|8|9|10','11|12|13|14|15|16|17|18|19|20']));
 addPages(S,'Counting to 20 with objects',[
  pg('Counting to 20 Warm-up ★','Start here if 16 to 20 are new. Count real beans or buttons with a grown-up, moving each one.','Count and write 16 to 20 with help.',
   CN(['star'],'After 15 we say 16, 17, 18, 19, 20. Line up 10 first, then count on.','Count on from 10'),
   CT('A. Count. Write how many.',[[16,'circle'],[18,'star']]),
   TR('B. Trace the numbers.',['16','18','20'],5),
   BX('C. Write the missing numbers.',['15|16|{{17}}|18','18|{{19}}|20'])),
  pg('Counting to 20 Challenge ★★★','A grown-up reads each question. Think carefully.','Order, compare and use numbers to 20 and explain.',
   CH('A. True or false? Circle.',[['19 is more than 17.',0],['After 18 comes 20.',1],['20 is two tens.',0],['16 is less than 14.',1]],TF),
   F('B. Think it through.',['I am one more than 17. I am {{18}}.','I am one less than 20. I am {{19}}.','I am 10 and 6 more. I am {{16}}.','I come just before 17. I am {{16}}.'],2),
   CH('C. Spot the mistake. Which number is wrong?',[['16, 17, 19, 19, 20',['the first 19','16'],0],['20, 19, 18, 18, 16',['the second 18','20'],0]]),
   WP('D. A grown-up reads. Write the answer.',['There are 18 children. 2 more come. How many now? {{20}}','Ali has 16 stickers. Sara has 19 stickers. Who has more? {{Sara}}','A box has 10 pencils. There are 7 more on the table. How many pencils? {{17}}'])),
  pg('Topic Test: Counting to 20 (1)','A grown-up reads each question and marks it out of 22.','Check counting and writing 16 to 20.',
   SC(22,11,18),
   CT('1. Count. Write how many. (4 marks)',[[17,'star'],[19,'circle'],[16,'heart'],[20,'square']]),
   BX('2. Write the missing numbers. (6 marks)',['14|{{15}}|16|{{17}}|18','{{16}}|17|{{18}}|19|{{20}}','{{11}}|12|13|14|15']),
   NO('Use the number line to help you.'),{t:'numline'}),
  pg('Topic Test: Counting to 20 (2)','Add up your marks from both pages.','Check ten and some more, one more, one less and stories.',
   F('3. Ten and some more. (3 marks)',['10 and 8 more is {{18}}','10 and 6 more is {{16}}','10 and 9 more is {{19}}'],3),
   F('4. One more and one less. (4 marks)',['One more than 16 is {{17}}.','One more than 19 is {{20}}.','One less than 18 is {{17}}.','One less than 17 is {{16}}.'],1),
   CH('5. Which is more? Circle. (2 marks)',[['17 or 20',['17','20'],1],['18 or 16',['18','16'],0]]),
   WP('6. A grown-up reads. Write the answer. (3 marks)',['There are 10 ducks and 7 more. How many ducks? {{17}}','Zara has 19 beads. She gets 1 more. How many beads? {{20}}','There are 18 cups. 1 breaks. How many cups now? {{17}}']),
   HOW),
  pg('Word Mat: Counting to 20','Keep this mat on the table. Point and count.','Know the numbers 16 to 20 as ten and some more.',
   CN(['star'],'16 to 20 are ten and some more. <b>16</b> is ten and 6. <b>17</b> is ten and 7. <b>18</b> is ten and 8. <b>19</b> is ten and 9. <b>20</b> is two tens.','Ten and some more'),
   BX('Count from 1 to 20',['1|2|3|4|5|6|7|8|9|10','11|12|13|14|15|16|17|18|19|20']),
   NO('<b>Number names</b><br>16 sixteen · 17 seventeen · 18 eighteen · 19 nineteen · 20 twenty<br><b>One more</b>: count on one · <b>One less</b>: count back one'),
   PSUM('10 and 10 more is 20',[[10,10,'circle']]),
   {t:'numline'},
   BK(['sixteen','seventeen','eighteen','nineteen','twenty','ten','one more','one less']))]);
});

/* D21: Nursery English topics 1 to 4 (Pencil control; Letter sounds a to m; Letter sounds n to z; Talking words).
   Same method as D1: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const BS=['big','small'],IOU=['in','on','under'];

 /* ---- Topic 1: Pencil control ---- */
 mo(1,'Lines Left to Right',
  LN('Now trace these on your own. Do not lift your pencil.',['straight','slant','steps']));
 mo(2,'Waves and Zigzags',
  LN('Trace again. Go slowly like a little boat on the waves.',['wave','zigzag','bumps']));
 mo(3,'Loops and Circles',
  LN('Keep going round and round. Start at the green dot.',['circles','loops','circles','loops']));
 addPages(S,'Pencil control',[
  pg('Pencil Control Warm-up ★','Start here if holding a pencil is new. Trace with a finger first, then a crayon.','Trace big, simple lines and shapes with lots of help.',
   LN('A. Trace the straight lines.',['straight','straight','straight']),
   TS('B. Trace around the shapes.',['circle','square','circle']),
   CO('C. Colour each shape. Try to stay inside the lines.',[['circle','red'],['square','blue'],['heart','pink']])),
  pg('Pencil Control Challenge ★★★','Trace each line in one go, without lifting your pencil.','Trace mixed lines and shapes with a steady hand, then draw them on your own.',
   LN('A. Trace the tricky lines.',['zigzag','loops','bumps']),
   TS('B. Trace the shapes. Start at the top.',['tri','star','heart']),
   {t:'draw',boxes:[['C. Draw a wave on your own.',110],['D. Draw a zigzag on your own.',110]]}),
  pg('Topic Test: Pencil Control (1)','A grown-up watches and gives 1 mark for each line traced from the dot to the star.','Check tracing straight, slanting, wavy and looped lines.',
   SC(14,7,11),
   LN('1. Trace the straight and slanting lines. (2 marks)',['straight','slant']),
   LN('2. Trace the waves and zigzags. (2 marks)',['wave','zigzag']),
   LN('3. Trace the loops and circles. (2 marks)',['loops','circles'])),
  pg('Topic Test: Pencil Control (2)','Add up your marks from both pages.','Check tracing shapes, colouring neatly and drawing lines.',
   TS('4. Trace the shapes. (3 marks)',['circle','square','tri']),
   CO('5. Colour each shape. Stay inside the lines. (3 marks)',[['circle','yellow'],['square','green'],['star','blue']]),
   DR('6. Draw a big circle and a zigzag line. (2 marks)',150),
   HOW),
  pg('Word Mat: Pencil Control','Keep this mat on the table. Trace each line with a finger and say its name.','Know the names of the lines we trace and how to hold a pencil.',
   NO('<b>Hold your pencil like this</b><br>Pinch it near the tip with your thumb and pointing finger. Rest it on your middle finger. Sit up straight and hold the paper with your other hand.'),
   NO('<b>Line words</b><br><b>straight</b> ── &nbsp; <b>slanting</b> ╲ &nbsp; <b>wave</b> 〰 &nbsp; <b>zigzag</b> /\\/\\ &nbsp; <b>loop</b> ➰ &nbsp; <b>circle</b> ○<br><b>left to right</b>: start at the green dot and go to the star'),
   LN('Trace and say the names.',['straight','wave','zigzag','loops','circles']),
   BK(['straight','slanting','wave','zigzag','loop','circle','left','right']))]);

 /* ---- Topic 2: Letter sounds a to m ---- */
 mo(4,'Trace a b c d',
  CP('Say the word. Circle the first sound.',[['red-apple','apple',0],['soccer-ball','ball',1],['cat','cat',2],['dog','dog',3],['ant','ant',0],['bus','bus',1]],['a','b','c','d']));
 mo(5,'Trace e f g h i',
  CP('Say the word. Circle the first sound.',[['egg','egg',0],['fish','fish',1],['goat','goat',2],['horse','horse',3],['elephant','elephant',0]],['e','f','g','h']));
 addPages(S,'Letter sounds a to m',[
  pg('Letter Sounds a to m Warm-up ★','Start here if letter sounds are new. Say each sound with a grown-up.','Hear and trace the sounds a, b and c.',
   TR('A. Trace and say the sound.',['a','b','c'],6),
   CP('B. Does it start with a? Circle yes or no.',[['red-apple','apple',0],['ant','ant',0],['dog','dog',1],['cat','cat',1]],YN),
   MA('C. Draw a line from the letter to the picture word.',['a','b','c'],['apple','ball','cat'])),
  pg('Letter Sounds a to m Challenge ★★★','A grown-up reads each word. Listen carefully.','Hear first sounds, spot the odd one out and tell b from d.',
   CH('A. Which word does not start with the same sound? Circle it.',[['',['bus','bed','cat'],2],['',['mango','kite','mouse'],1],['',['fish','fox','goat'],2]]),
   CH('B. b or d? Circle the first sound.',[['bed',['b','d'],0],['dog',['b','d'],1],['banana',['b','d'],0],['duck',['b','d'],1]]),
   FP('C. Write the first letter.',[['dog','{{d}}og'],['fish','{{f}}ish'],['kite','{{k}}ite'],['mango','{{m}}ango']],2),
   CH('D. Same first sound? Circle yes or no.',[['cat, cow',0],['jam, jug',0],['goat, lion',1]],YN)),
  pg('Topic Test: Letter Sounds a to m (1)','A grown-up reads each word and marks the test out of 20.','Check hearing and writing the sounds a to m.',
   SC(20,10,16),
   {t:'choice',h:'1. Say the word. Circle the first sound. (6 marks)',img:['red-apple','soccer-ball','cat','dog','fish','goat'],items:[['apple',['a','e'],0],['ball',['d','b'],1],['cat',['c','k'],0],['dog',['b','d'],1],['fish',['f','h'],0],['goat',['j','g'],1]]},
   FP('2. Write the first letter. (4 marks)',[['horse','{{h}}orse'],['kite','{{k}}ite'],['lion','{{l}}ion'],['mango','{{m}}ango']],2)),
  pg('Topic Test: Letter Sounds a to m (2)','Add up your marks from both pages.','Check matching sounds and tracing letters.',
   CH('3. Same first sound? Circle yes or no. (4 marks)',[['bat, bus',0],['milk, moon',0],['egg, fan',1],['jug, hen',1]],YN),
   MA('4. Draw a line from the letter to the picture word. (4 marks)',['b','e','g','j'],['bus','egg','goat','jeans']),
   TR('5. Trace the letters. (2 marks)',['b','d'],6),
   HOW),
  pg('Word Mat: Letter Sounds a to m','Keep this mat on the table. Point to each letter and say its sound.','Know a sound and a word for each letter from a to m.',
   CN(['red-apple','soccer-ball','cat','dog'],'Every letter makes a sound. a as in apple, b as in ball, c as in cat, d as in dog.','Letter sounds'),
   CN(['egg','fish','goat','horse'],'e as in egg, f as in fish, g as in goat, h as in horse.','More sounds'),
   CN(['jeans','kite','lion','mango'],'j as in jeans, k as in kite, l as in lion, m as in mango.','More sounds'),
   NO('<span style="font-size:24px"><b>a</b> apple · <b>b</b> ball · <b>c</b> cat · <b>d</b> dog · <b>e</b> egg · <b>f</b> fish · <b>g</b> goat<br><b>h</b> horse · <b>i</b> insect · <b>j</b> jeans · <b>k</b> kite · <b>l</b> lion · <b>m</b> mango</span>'),
   NO('<b>Sound words</b><br><b>sound</b>: what a letter says · <b>first sound</b>: the sound at the start of a word<br><b>b</b> and <b>d</b>: b is a bat then a ball, d is a drum then a stick'),
   BK(['a','b','c','d','e','f','g','h','i','j','k','l','m']))]);

 /* ---- Topic 3: Letter sounds n to z ---- */
 mo(7,'Trace n o p q r',
  CP('Say the word. Circle the first sound.',[['nest-with-eggs','nest',0],['octopus','octopus',1],['pig','pig',2],['rabbit','rabbit',3],['pen','pen',2]],['n','o','p','r']));
 mo(8,'Trace s t u v w',
  CP('Say the word. Circle the first sound.',[['sun','sun',0],['tomato','tomato',1],['umbrella-with-rain-drops','umbrella',2],['violin','violin',3],['window','window',4]],['s','t','u','v','w']));
 mo(9,'Trace x y z',
  CH('Listen again. Circle the first sound.',[['zip',['z','s'],0],['yak',['y','u'],0],['zoo',['s','z'],1],['yo-yo',['w','y'],1]]),
  NO('<b>Did you know?</b> x is often at the end of a word: fo<b>x</b>, bo<b>x</b>, si<b>x</b>.'));
 addPages(S,'Letter sounds n to z',[
  pg('Letter Sounds n to z Warm-up ★','Start here if these sounds are new. Say each sound with a grown-up.','Hear and trace the sounds s, t and p.',
   TR('A. Trace and say the sound.',['s','t','p'],6),
   CP('B. Does it start with s? Circle yes or no.',[['sun','sun',0],['snake','snake',0],['pig','pig',1],['socks','socks',0]],YN),
   MA('C. Draw a line from the letter to the picture word.',['s','t','p'],['sun','tomato','pen'])),
  pg('Letter Sounds n to z Challenge ★★★','A grown-up reads each word. Listen carefully.','Hear first sounds, spot the odd one out and tell p from q.',
   CH('A. Which word does not start with the same sound? Circle it.',[['',['sun','sock','rose'],2],['',['pen','pig','tap'],2],['',['rabbit','robot','window'],2]]),
   CH('B. p or q? Circle the letter.',[['pig',['p','q'],0],['queen',['p','q'],1],['pen',['p','q'],0],['quilt',['p','q'],1]]),
   FP('C. Write the first letter.',[['rabbit','{{r}}abbit'],['sun','{{s}}un'],['turtle','{{t}}urtle'],['worm','{{w}}orm']],2),
   CH('D. Same first sound? Circle yes or no.',[['net, nose',0],['van, vet',0],['zip, yak',1]],YN)),
  pg('Topic Test: Letter Sounds n to z (1)','A grown-up reads each word and marks the test out of 20.','Check hearing and writing the sounds n to z.',
   SC(20,10,16),
   {t:'choice',h:'1. Say the word. Circle the first sound. (6 marks)',img:['nest-with-eggs','octopus','pig','rabbit','sun','tomato'],items:[['nest',['n','m'],0],['octopus',['a','o'],1],['pig',['p','q'],0],['rabbit',['n','r'],1],['sun',['s','z'],0],['tomato',['f','t'],1]]},
   FP('2. Write the first letter. (4 marks)',[['umbrella-with-rain-drops','{{u}}mbrella'],['violin','{{v}}iolin'],['window','{{w}}indow'],['snake','{{s}}nake']],2)),
  pg('Topic Test: Letter Sounds n to z (2)','Add up your marks from both pages.','Check matching sounds and tracing letters.',
   CH('3. Same first sound? Circle yes or no. (4 marks)',[['pen, pig',0],['rose, sun',1],['tap, toy',0],['van, web',1]],YN),
   MA('4. Draw a line from the letter to the picture word. (4 marks)',['n','r','t','w'],['nose','robot','turtle','watermelon']),
   TR('5. Trace the letters. (2 marks)',['p','q'],6),
   HOW),
  pg('Word Mat: Letter Sounds n to z','Keep this mat on the table. Point to each letter and say its sound.','Know a sound and a word for each letter from n to z.',
   CN(['nest-with-eggs','octopus','pig','rabbit'],'Every letter makes a sound. n as in nest, o as in octopus, p as in pig, r as in rabbit.','Letter sounds'),
   CN(['sun','tomato','umbrella-with-rain-drops','violin'],'s as in sun, t as in tomato, u as in umbrella, v as in violin.','More sounds'),
   CN(['window','fox'],'w as in window. x is at the end of fox and box.','More sounds'),
   NO('<span style="font-size:24px"><b>n</b> nest · <b>o</b> octopus · <b>p</b> pig · <b>q</b> queen · <b>r</b> rabbit · <b>s</b> sun · <b>t</b> tomato<br><b>u</b> umbrella · <b>v</b> van · <b>w</b> window · <b>x</b> box · <b>y</b> yak · <b>z</b> zip</span>'),
   NO('<b>Sound words</b><br><b>sound</b>: what a letter says · <b>first sound</b>: the sound at the start of a word<br><b>x</b> is often at the end: fox, box, six · <b>p</b> and <b>q</b> look alike: p has its tail on the left'),
   BK(['n','o','p','q','r','s','t','u','v','w','x','y','z']))]);

 /* ---- Topic 4: Talking words ---- */
 mo(10,'Big and Small',
  CP('Look at the picture. Circle big or small.',[['giraffe','a giraffe',0],['lady-beetle','a ladybird',1],['house','a house',0],['cherries','cherries',1]],BS),
  CH('Which one is bigger? Circle.',[['',['a cat','a cow'],1],['',['a bus','a car'],0],['',['a mouse','a horse'],1]]));
 mo(11,'In, On, Under',
  CH('Listen. Where is it? Circle in, on or under.',[['The fish is in the bowl.',0],['The hat is on Abu\'s head.',1],['The dog is under the table.',2],['The milk is in the cup.',0],['The book is on the desk.',1],['The cat is under the bed.',2]],IOU),
  DR('Draw a ball under a chair.',170));
 mo(12,'Magic Words',
  CH('What do we say? Circle the magic word.',[['Nano gives you a sweet.',['Thank you','Sorry'],0],['You want to play with a toy.',['Please','Allah Hafiz'],0],['You step on a friend\'s foot.',['Thank you','Sorry'],1],['You go home after school.',['Allah Hafiz','Please'],0],['You meet your teacher.',['Sorry','Assalam o Alaikum'],1]]),
  DR('Draw yourself saying thank you to someone.',170));
 addPages(S,'Talking words',[
  pg('Talking Words Warm-up ★','Start here if these words are new. Show each word with real toys first.','Use big and small, in and on, and please and thank you with help.',
   CP('A. Circle big or small.',[['elephant','an elephant',0],['ant','an ant',1],['spouting-whale','a whale',0],['mouse','a mouse',1]],BS),
   CH('B. Listen. Circle in or on.',[['The ball is in the box.',0],['The cup is on the table.',1],['The pen is in the bag.',0],['The hat is on my head.',1],['The fish is in the water.',0]],['in','on']),
   MA('C. What do we say? Draw a line.',['You want water.','You get a gift.','You bump into a friend.'],['Please','Thank you','Sorry']),
   DR('D. Draw a big ball and a small ball.',100)),
  pg('Talking Words Challenge ★★★','A grown-up reads each question. Think carefully.','Compare sizes, use in, on and under, and choose the right polite words.',
   CH('A. True or false? Circle.',[['An ant is bigger than a cat.',1],['A bus is bigger than a ball.',0],['A mountain is small.',1],['A button is small.',0]],TF),
   CH('B. Where is it? Circle in, on or under.',[['The bird sits ... its nest.',0],['The shoes are ... the bed.',2],['The clock is ... the wall.',1],['The book is ... the bag.',0]],IOU),
   CH('C. Which is the kind thing to say? Circle.',[['A friend falls down.',['Are you OK?','Ha ha!'],0],['You want a turn on the swing.',['Move!','May I have a turn, please?'],1],['Dadi brings you food.',['Thank you, Dadi.','I do not want it.'],0]]),
   DR('D. Draw a big tree and a small flower.',140)),
  pg('Topic Test: Talking Words (1)','A grown-up reads each question and marks the test out of 19.','Check big and small, and in, on and under.',
   SC(19,10,15),
   CP('1. Circle big or small. (6 marks)',[['elephant','an elephant',0],['ant','an ant',1],['mountain','a mountain',0],['mouse','a mouse',1],['bus','a bus',0],['cherries','cherries',1]],BS),
   CH('2. Listen. Circle in, on or under. (4 marks)',[['The cat is under the table.',2],['The bird is on the roof.',1],['The toys are in the box.',0],['The ball is under the bed.',2]],IOU)),
  pg('Topic Test: Talking Words (2)','Add up your marks from both pages.','Check magic words and comparing sizes.',
   MA('3. What do we say? Draw a line. (4 marks)',['You want a biscuit.','Ammi gives you juice.','You drop your friend\'s book.','You meet your teacher.'],['Please','Thank you','Sorry','Assalam o Alaikum']),
   CH('4. Which one is bigger? Circle. (3 marks)',[['',['a cat','a cow'],1],['',['an elephant','a duck'],0],['',['a pen','a bus'],1]]),
   DR('5. Draw a ball in a box. (2 marks)',150),
   HOW),
  pg('Word Mat: Talking Words','Keep this mat on the table. Point, say the word and show it with a toy.','Know size words, position words and magic words.',
   CN(['elephant','ant'],'An elephant is big. An ant is small.','Big and small'),
   CN(['wrapped-gift','hugging-face'],'When someone gives us a gift, we smile and say thank you.','Magic words'),
   NO('<b>Where is it?</b><br><b>in</b>: inside, like a fish in a bowl · <b>on</b>: on top, like a cup on a table · <b>under</b>: below, like a cat under a bed'),
   NO('<b>Magic words</b><br><b>Please</b> when we ask · <b>Thank you</b> when we get something · <b>Sorry</b> when we hurt someone<br><b>Assalam o Alaikum</b> when we meet · <b>Allah Hafiz</b> when we leave'),
   BK(['big','small','bigger','in','on','under','please','thank you','sorry']),
   DR('Put a toy in, on or under a box. Draw where it is.',140))]);
});

/* D22: Nursery English topics 5 to 8 (First sounds s a t p; Nursery rhymes; Listen and answer; Draw and tell).
   Same method as D21. Rhymes are traditional (public domain). */
DEPTH.push(({addPages})=>{const S='nursery-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SATP=['s','a','t','p'],RH=['Rhyme','No rhyme'];

 /* ---- Topic 5: First sounds s a t p ---- */
 mo(13,'Trace s a t p',
  CP('Say the word. Circle the first sound.',[['sun','sun',0],['red-apple','apple',1],['tomato','tomato',2],['pig','pig',3],['snake','snake',0],['ant','ant',1]],SATP));
 mo(14,'Which Sound First?',
  FP('Write the first letter.',[['socks','{{s}}ocks'],['ant','{{a}}nt'],['turtle','{{t}}urtle'],['pen','{{p}}en']],2),
  MA('Draw a line from the letter to the word with that first sound.',['s','a','t','p'],['spoon','apple','tiger','pizza']));
 mo(15,'Same Sound?',
  CP('Does it start with p? Circle yes or no.',[['pig','pig',0],['penguin','penguin',0],['sun','sun',1],['pizza','pizza',0],['tomato','tomato',1],['pen','pen',0]],YN),
  CH('Which word does not start with the same sound? Circle it.',[['',['sun','sock','pan'],2],['',['tap','top','ant'],2],['',['apple','ant','pig'],2]]));
 addPages(S,'First sounds s a t p',[
  pg('First Sounds s a t p Warm-up ★','Start here if these sounds are new. Say each sound with a grown-up.','Hear and trace the sounds s and a.',
   TR('A. Trace and say the sound.',['s','a'],6),
   CP('B. Does it start with s? Circle yes or no.',[['sun','sun',0],['socks','socks',0],['ant','ant',1],['snake','snake',0]],YN),
   MA('C. Draw a line from the letter to the picture word.',['s','a','t','p'],['sun','ant','tomato','pen'])),
  pg('First Sounds s a t p Challenge ★★★','A grown-up reads each word. Listen carefully.','Hear first and last sounds and spot the odd one out.',
   CH('A. Which word does not start with the same sound? Circle it.',[['',['sit','sun','tap'],2],['',['pot','pan','sock'],2],['',['top','tin','ant'],2]]),
   CH('B. Listen for the last sound. Circle it.',[['cat',['t','s'],0],['bus',['p','s'],1],['cap',['p','t'],0],['hat',['a','t'],1]]),
   FP('C. Write the first letter.',[['spider','{{s}}pider'],['pizza','{{p}}izza'],['tomato','{{t}}omato'],['ant','{{a}}nt']],2),
   CH('D. Make a word. Circle the word you hear.',[['s + a + t',['sat','pat'],0],['p + a + t',['tap','pat'],1],['t + a + p',['tap','sap'],0]])),
  pg('Topic Test: First Sounds s a t p (1)','A grown-up reads each word and marks the test out of 20.','Check hearing and writing the sounds s, a, t and p.',
   SC(20,10,16),
   {t:'choice',h:'1. Say the word. Circle the first sound. (6 marks)',img:['sun','ant','tomato','pig','snake','pen'],items:[['sun',['s','t'],0],['ant',['p','a'],1],['tomato',['t','s'],0],['pig',['a','p'],1],['snake',['s','p'],0],['pen',['t','p'],1]]},
   FP('2. Write the first letter. (4 marks)',[['socks','{{s}}ocks'],['red-apple','{{a}}pple'],['turtle','{{t}}urtle'],['penguin','{{p}}enguin']],2)),
  pg('Topic Test: First Sounds s a t p (2)','Add up your marks from both pages.','Check matching sounds and tracing letters.',
   CH('3. Same first sound? Circle yes or no. (4 marks)',[['sun, sock',0],['pen, pot',0],['tap, ant',1],['sit, pig',1]],YN),
   MA('4. Draw a line from the letter to the picture word. (4 marks)',['s','a','t','p'],['star','apple','tomato','pizza']),
   TR('5. Trace the letters. (2 marks)',['t','p'],6),
   HOW),
  pg('Word Mat: First Sounds s a t p','Keep this mat on the table. Point to each letter and say its sound.','Know a sound and a word for s, a, t and p, and blend them into small words.',
   CN(['sun','snake','socks'],'s says sss, like a snake. sun, snake, socks.','The sound s'),
   CN(['red-apple','ant'],'a as in apple and ant.','The sound a'),
   CN(['tomato','turtle'],'t as in tomato and turtle. Say it short: t, not tuh.','The sound t'),
   CN(['pig','pen','pizza'],'p as in pig, pen and pizza.','The sound p'),
   NO('<span style="font-size:24px"><b>s</b> sun · <b>a</b> ant · <b>t</b> tomato · <b>p</b> pig</span><br><b>Put the sounds together</b>: a + t = <b>at</b> · s + a + t = <b>sat</b> · p + a + t = <b>pat</b> · t + a + p = <b>tap</b>'),
   BK(['s','a','t','p','at','sat','pat','tap']),
   NO('<b>Say it</b>: s s s sun · a a a ant · t t t tomato · p p p pig'))]);

 /* ---- Topic 6: Nursery rhymes ---- */
 mo(16,'Twinkle, Twinkle',
  CH('Listen to the rhyme again. Circle the answer.',[['What is little?',['a star','a cat'],0],['Where is the star?',['up high','under a bed'],0],['The star is like a ...',['diamond','shoe'],0]]),
  CP('Can you see it in the sky? Circle yes or no.',[['star','a star',0],['sun','the sun',0],['crescent-moon','the moon',0],['dog','a dog',1]],YN));
 mo(17,'Humpty Dumpty',
  CH('Which word rhymes? Circle it.',[['wall',['fall','cup'],0],['men',['ten','bus'],0],['king',['ring','hat'],0]]),
  CP('Humpty was an egg. Which things can break? Circle yes or no.',[['egg','an egg',0],['teddy-bear','a teddy',1],['glass-of-milk','a glass',0],['soccer-ball','a ball',1]],YN));
 mo(18,'Rhyme Time',
  MA('Draw a line to the word that rhymes.',['cake','moon','frog','mouse'],['snake','spoon','dog','house']));
 addPages(S,'Nursery rhymes',[
  pg('Nursery Rhymes Warm-up ★','Start here if rhymes are new. Say the rhyme together many times.','Say a short rhyme and hear two words that rhyme.',
   PA('Baa, baa, black sheep,\nHave you any wool?\nYes sir, yes sir,\nThree bags full.'),
   CH('A. Listen. Circle the answer.',[['What colour is the sheep?',['black','pink'],0],['How many bags?',['three','ten'],0]]),
   CP('B. Do they rhyme? Circle.',[['cat','cat, hat',0],['star','star, car',0],['dog','dog, cup',1],['honeybee','bee, tree',0]],RH),
   DR('C. Draw the black sheep.',150)),
  pg('Nursery Rhymes Challenge ★★★','A grown-up reads each rhyme. Listen carefully.','Finish a rhyme, spot the odd one out and make your own rhymes.',
   PA('Jack and Jill went up the hill\nTo fetch a pail of water.\nJack fell down and broke his crown,\nAnd Jill came tumbling after.'),
   CH('A. Listen. Circle the answer.',[['Where did Jack and Jill go?',['up the hill','to the shop'],0],['What did they fetch?',['water','milk'],0],['Who fell down first?',['Jack','Jill'],0]]),
   CH('B. Which word does not rhyme? Circle it.',[['',['hill','Jill','cup'],2],['',['cat','hat','sun'],2],['',['bee','tree','fish'],2]]),
   CH('C. Finish the rhyme. Circle the word.',[['A fat cat sat on a ...',['mat','cup'],0],['I see a bee in the ...',['tree','box'],0],['The sun is hot. Look at the ...',['pot','dog'],0]]),
   WR('D. Say a word that rhymes with man. A grown-up writes it.',['man, ______'])),
  pg('Topic Test: Nursery Rhymes (1)','A grown-up reads each question and marks the test out of 19.','Check hearing rhyming words and answering questions about a rhyme.',
   SC(19,10,15),
   CH('1. Which word rhymes? Circle it. (6 marks)',[['star',['car','pen'],0],['wall',['bed','ball'],1],['cat',['hat','cup'],0],['bee',['dog','tree'],1],['moon',['spoon','fish'],0],['frog',['sun','dog'],1]]),
   PA('Hickory, dickory, dock,\nThe mouse ran up the clock.\nThe clock struck one,\nThe mouse ran down,\nHickory, dickory, dock.'),
   CH('2. Listen to the rhyme. Circle the answer. (3 marks)',[['Who ran up the clock?',['a mouse','a cat'],0],['The clock struck ...',['one','ten'],0],['Then the mouse ran ...',['down','away to sea'],0]])),
  pg('Topic Test: Nursery Rhymes (2)','Add up your marks from both pages.','Check matching rhyming words.',
   CP('3. Do they rhyme? Circle. (4 marks)',[['sun','sun, bun',0],['cake','cake, snake',0],['fish','fish, pig',1],['mouse','mouse, house',0]],RH),
   MA('4. Draw a line to the word that rhymes. (4 marks)',['hat','goat','king','dock'],['bat','boat','ring','clock']),
   DR('5. Draw the little star in the sky. (2 marks)',140),
   HOW),
  pg('Word Mat: Nursery Rhymes','Keep this mat on the table. Say the rhyming pairs and clap the beat.','Know what rhyming words are and say some favourite rhymes.',
   CN(['cat','top-hat'],'Rhyming words sound the same at the end. cat, hat.','Rhyme'),
   CN(['star','automobile'],'star and car rhyme. Twinkle, twinkle, little star.','Rhyme'),
   CN(['mouse','house'],'mouse and house rhyme. The mouse ran up the clock.','Rhyme'),
   NO('<b>Rhyming pairs</b><br>cat, hat · sun, bun · bee, tree · moon, spoon · frog, dog · cake, snake · wall, fall · hill, Jill'),
   NO('<b>Rhymes we know</b><br>Twinkle, Twinkle, Little Star · Humpty Dumpty · Baa, Baa, Black Sheep · Jack and Jill · Hickory, Dickory, Dock'),
   BK(['rhyme','star','wall','sheep','hill','clock','mouse','moon']),
   DR('Draw two things that rhyme, like a cat and a hat.',120))]);

 /* ---- Topic 7: Listen and answer ---- */
 mo(19,"Moti's Bone",
  CH('True or false? Circle.',[['Moti is a cat.',1],['Moti hides the bone.',0],['Moti goes to sleep.',0],['The bone is small.',1]],TF),
  DR('Draw Moti hiding his bone.',150));
 mo(20,'Rain, Rain',
  CH('True or false? Circle.',[['It is sunny.',1],['Hina jumps in a puddle.',0],['Her book gets wet.',1],['Ammi laughs.',0]],TF),
  CP('What do we use when it rains? Circle yes or no.',[['umbrella-with-rain-drops','umbrella',0],['coat','raincoat',0],['sunglasses','sunglasses',1],['hiking-boot','boots',0]],YN));
 mo(21,'What Comes First?',
  CH('Listen. Circle what happens last.',[['Eat lunch or wash your hands?',['eat lunch','wash your hands'],0],['Open the door or go out?',['open the door','go out'],1],['Fill the glass or drink the milk?',['fill the glass','drink the milk'],1]]),
  CY('Look at the pictures. Say first, next, last.',[['seedling','First: a little plant'],['potted-plant','Next: it grows'],['sunflower','Last: a flower']]),
  CY('Say first, next, last.',[['egg','First: an egg'],['hatching-chick','Next: it hatches'],['chicken','Last: a hen']]));
 addPages(S,'Listen and answer',[
  pg('Listen and Answer Warm-up ★','Start here if listening to stories is new. Read the story twice and point to the pictures.','Answer who and what questions about a very short story.',
   CN(['cat'],'This is Billu. Billu is a cat.','Who?'),
   PA('Billu is a white cat. Billu drinks milk. Then Billu sleeps on the mat.'),
   CH('A. Listen. Circle the answer.',[['Who is in the story?',['Billu','Moti'],0],['What colour is Billu?',['white','red'],0],['What does Billu drink?',['milk','tea'],0],['Where does Billu sleep?',['on the mat','in a tree'],0]]),
   DR('B. Draw Billu on the mat.',150),
   MA('C. Draw a line to the answer.',['Who?','What?','Where?'],['Billu','milk','on the mat'])),
  pg('Listen and Answer Challenge ★★★','A grown-up reads the story. Listen carefully, then answer.','Answer who, what, where and why questions and put events in order.',
   PA('Dada and Bilal go to the park. Bilal takes his kite. The wind is strong, so the kite goes up, up, up! Then it starts to rain. Dada and Bilal run home and drink hot tea.'),
   CH('A. Listen. Circle the answer.',[['Where do they go?',['to the park','to the shop'],0],['What does Bilal take?',['a kite','a bat'],0],['Why does the kite go up?',['the wind is strong','it is hot'],0],['Why do they run home?',['it rains','they are hungry'],0]]),
   CH('B. True or false? Circle.',[['Dada goes to the park.',0],['They drink cold juice.',1],['The kite goes up high.',0]],TF),
   CH('C. What happens first? Circle.',[['They go to the park, or it rains?',['they go to the park','it rains'],0],['They run home, or they drink tea?',['they run home','they drink tea'],0]])),
  pg('Topic Test: Listen and Answer (1)','A grown-up reads each story and marks the test out of 18.','Check answering questions about a story read aloud.',
   SC(18,9,14),
   PA('Tota the parrot is green. He lives in a big tree. Every morning he eats a red chilli and says, "Hello!"'),
   CH('1. Listen. Circle the answer. (4 marks)',[['Who is Tota?',['a parrot','a dog'],0],['What colour is Tota?',['green','blue'],0],['Where does Tota live?',['in a tree','in a box'],0],['What does Tota eat?',['a chilli','a cake'],0]]),
   PA('Nani makes rotis. Hina helps her. They put the hot rotis in a basket. Then they eat with Abbu.'),
   CH('2. Listen. Circle the answer. (4 marks)',[['Who makes rotis?',['Nani','Abbu'],0],['Who helps her?',['Hina','Moti'],0],['Where do the rotis go?',['in a basket','in a bag'],0],['Who do they eat with?',['Abbu','the cat'],0]])),
  pg('Topic Test: Listen and Answer (2)','Add up your marks from both pages.','Check putting events in order and remembering a story.',
   CH('3. What happens first? Circle. (4 marks)',[['Put on shoes or go out?',['put on shoes','go out'],0],['Cut the cake or eat it?',['cut the cake','eat it'],0],['Wake up or brush your teeth?',['wake up','brush your teeth'],0],['Fall asleep or get into bed?',['fall asleep','get into bed'],1]]),
   CH('4. Think about Tota. True or false? Circle. (4 marks)',[['Tota is a parrot.',0],['Tota lives in a house.',1],['Tota says "Hello!"',0],['Tota eats a cake.',1]],TF),
   DR('5. Draw Tota in his tree. (2 marks)',140),
   HOW),
  pg('Word Mat: Listen and Answer','Keep this mat on the table. Use these question words when you share a story.','Know the question words we use to talk about a story.',
   CN(['ear','speaking-head'],'Good listeners look at the speaker, keep still and think about the words.','Good listening'),
   NO('<b>Question words</b><br><b>Who?</b> a person or animal: Moti, Hina, Tota<br><b>What?</b> a thing or what happens: a bone, a kite<br><b>Where?</b> a place: in the garden, in a tree<br><b>Why?</b> the reason: because it rains'),
   CY('<b>Order words</b>',[['sunrise','first'],['sun','next'],['sunset','last']]),
   NO('<b>Story words</b><br><b>story</b>: a tale with a start, a middle and an end · <b>character</b>: who the story is about · <b>listen</b>: use your ears and think'),
   BK(['who','what','where','why','first','next','last','listen']))]);

 /* ---- Topic 8: Draw and tell ---- */
 mo(22,'My Favourite Fruit',
  CP('Which ones are fruits? Circle yes or no.',[['banana','banana',0],['mango','mango',0],['carrot','carrot',1],['grapes','grapes',0],['red-apple','apple',0],['potato','potato',1]],YN));
 mo(23,'Trace and Say',
  FP('Write the missing letter. Then say the word.',[['ant','{{a}}nt'],['pen','{{p}}en'],['sun','{{s}}un'],['tomato','{{t}}omato']],2),
  DR('Draw something that starts with s. Tell a grown-up what it is.',140));
 mo(24,'My Family',
  MA('Draw a line. Who is who?',['Ammi','Abbu','Dadi','Dada'],['mother','father','grandmother','grandfather']),
  NO('Tell a grown-up: This is my ______. He likes ______. She likes ______.'),
  CH('True or false? Circle.',[['A family helps each other.',0],['A baby can cook dinner.',1],['Dadi is Abbu\'s mother.',0]],TF));
 addPages(S,'Draw and tell',[
  pg('Draw and Tell Warm-up ★','Start here if drawing to tell is new. Talk about each picture first.','Name what is in a picture and draw a simple thing.',
   CP('A. Look and say. What is it? Circle.',[['sun','sun or moon?',0],['cat','cat or cow?',0],['house','house or car?',0],['red-apple','apple or egg?',0]],['first word','second word']),
   CN(['sun','house','deciduous-tree'],'We can draw a picture to tell what we see: a sun, a house and a tree.','Pictures tell'),
   DR('B. Draw a big yellow sun.',140),
   DR('C. Draw a ball. Tell a grown-up its colour.',140)),
  pg('Draw and Tell Challenge ★★★','Think first, then draw. Tell a grown-up about your picture.','Draw a picture with three things in it and tell about it in a sentence.',
   CH('A. Which sentence tells about the picture? Circle.',[['🐱 on a 🛏️',['The cat is on the bed.','The dog is in the car.'],0],['☀️ and 🌳',['It is night.','The sun is up.'],1],['🍎🍎🍎',['three apples','one banana'],0]]),
   DR('B. Draw a garden with a tree, a flower and a bird.',190),
   WR('C. Tell a grown-up about your garden. They write your words.',['In my garden I see ____________________.']),
   CH('D. Good drawing and telling. True or false?',[['We can tell a story with a picture.',0],['Every picture must be neat.',1],['We can say what our picture shows.',0]],TF)),
  pg('Topic Test: Draw and Tell (1)','A grown-up reads each question and marks the test out of 18.','Check naming things in pictures and first sounds.',
   SC(18,9,14),
   CP('1. Which ones are fruits? Circle yes or no. (6 marks)',[['mango','mango',0],['carrot','carrot',1],['banana','banana',0],['grapes','grapes',0],['onion','onion',1],['watermelon','watermelon',0]],YN),
   FP('2. Write the missing letter. Say the word. (4 marks)',[['socks','{{s}}ocks'],['ant','{{a}}nt'],['turtle','{{t}}urtle'],['pig','{{p}}ig']],2)),
  pg('Topic Test: Draw and Tell (2)','Add up your marks from both pages.','Check tracing words, family words and drawing to tell.',
   TR('3. Trace the words. (2 marks)',['sat','tap'],4),
   MA('4. Draw a line. Who is who? (4 marks)',['Ammi','Abbu','Nani','Nana'],['mother','father','grandmother','grandfather']),
   DR('5. Draw your home. Tell a grown-up one thing about it. (2 marks)',150),
   HOW),
  pg('Word Mat: Draw and Tell','Keep this mat on the table. Use these words to talk about your pictures.','Know words for family, fruit and colours to use when we draw and tell.',
   CN(['mango','banana','grapes','red-apple'],'Fruits: mango, banana, grapes, apple. Which one do you like best?','Fruits'),
   CN(['old-woman','man','woman','baby'],'A family can be big or small. Families love and help each other.','My family'),
   NO('<b>Family words</b><br><b>Ammi</b> mother · <b>Abbu</b> father · <b>Dadi, Nani</b> grandmother · <b>Dada, Nana</b> grandfather · <b>brother</b> · <b>sister</b> · <b>baby</b>'),
   NO('<b>Telling words</b><br>This is my ______. · I can see a ______. · It is big. It is small. · It is red, yellow, green or blue.'),
   BK(['draw','tell','picture','family','fruit','colour','big','small']),
   DR('Draw a fruit. Tell a grown-up: It is ______.',130))]);
});

/* D23: Nursery English topics 9 to 12 (Action words; Sounds c, m, d, g; Sounds o, g, u, l; Sounds f, b, e, h).
   Same method as D21 and D22. */
DEPTH.push(({addPages})=>{const S='nursery-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const CMDG=['c','m','d','g'],OGUL=['o','g','u','l'],FBEH=['f','b','e','h'];

 /* ---- Topic 9: Action words ---- */
 mo(25,'Do the Action',
  PC('Look at the picture. Circle the action word.',['person-running','clapping-hands','waving-hand','sleeping-face','writing-hand','person-walking'],
   [['',['run','eat'],0],['',['sit','clap'],1],['',['wave','cook'],0],['',['jump','sleep'],1],['',['write','swim'],0],['',['walk','drink'],0]]),
  CH('Can it do that? True or false? Circle.',[['A fish can swim.',0],['A cat can fly.',1],['A bird can fly.',0],['A dog can read.',1]],TF));
 mo(26,'What Do We Do?',
  PC('What do we do with it? Circle.',['soccer-ball','open-book','glass-of-milk','bed','paintbrush','toothbrush'],
   [['a ball',['kick','read'],0],['a book',['eat','read'],1],['milk',['drink','throw'],0],['a bed',['sleep','cook'],0],['a brush',['paint','swim'],0],['a toothbrush',['brush','kick'],0]]),
  MA('What do these animals do? Draw a line.',['a fish','a bird','a frog','a dog'],['swims','flies','hops','barks']));
 PAGES[S][26].blocks[0].boxes[0][1]=190; PAGES[S][29].blocks[0].boxes[0][1]=230;
 mo(27,'Draw an Action',
  CH('Finish the sentence. Circle the action word.',[['I ___ my teeth.',['brush','kick'],0],['We ___ a book.',['read','drink'],0],['Birds ___ in the sky.',['fly','swim'],0],['I ___ my milk.',['drink','sleep'],0]]),
  TR('Trace the action words.',['run','hop','clap'],4));
 addPages(S,'Action words',[
  pg('Action Words Warm-up ★','Start here if action words are new. Do each action together first.','Know that action words tell what we do.',
   CN(['person-running','clapping-hands'],'Action words tell what we do. We run. We clap. We jump.','Action words'),
   PC('A. Look at the picture. Circle the action.',['person-running','clapping-hands','sleeping-face','waving-hand'],
    [['',['run','sleep'],0],['',['clap','eat'],0],['',['jump','sleep'],1],['',['wave','sit'],0]]),
   MA('B. Do the action. Draw a line to the part of the body you used.',['clap','kick','wave','nod'],['hands','foot','hand','head']),
   DR('C. Draw yourself jumping.',140)),
  pg('Action Words Challenge ★★★','A grown-up reads each question. Think, then circle.','Spot action words, choose the right action for a sentence and tell what you can do.',
   CH('A. Which word is not an action word? Circle it.',[['',['run','jump','apple'],2],['',['clap','cat','hop'],1],['',['sing','swim','table'],2]]),
   CH('B. Choose the action that makes sense. Circle it.',[['The baby ___ in her cot.',['sleeps','flies'],0],['Abbu ___ the car.',['drives','eats'],0],['The fish ___ in the pond.',['swims','reads'],0],['Ammi ___ dinner.',['cooks','barks'],0]]),
   CH('C. True or false? Circle.',[['A cow can fly.',1],['A frog can hop.',0],['A baby can drive a car.',1],['A bird can sing.',0]],TF),
   WR('D. Tell a grown-up two things you can do. They write your words.',['I can ________ and ________.'])),
  pg('Topic Test: Action Words (1)','A grown-up reads each question and marks the test out of 20.','Check naming actions in pictures and who does what.',
   SC(20,10,16),
   PC('1. Look at the picture. Circle the action word. (6 marks)',['person-running','clapping-hands','waving-hand','sleeping-face','writing-hand','person-walking'],
    [['',['run','read'],0],['',['cook','clap'],1],['',['wave','eat'],0],['',['sleep','kick'],0],['',['swim','write'],1],['',['walk','sing'],0]]),
   MA('2. Who does it? Draw a line. (4 marks)',['a fish','a bird','a dog','a frog'],['swims','flies','barks','hops'])),
  pg('Topic Test: Action Words (2)','Add up your marks from both pages.','Check action words in sentences and drawing an action.',
   CH('3. Finish the sentence. Circle the action word. (4 marks)',[['I ___ my hands.',['wash','fly'],0],['We ___ a ball.',['kick','sleep'],0],['A cat ___ milk.',['drinks','drives'],0],['I ___ in my bed.',['sleep','swim'],0]]),
   CH('4. Is it an action word? Circle yes or no. (4 marks)',[['jump',0],['cup',1],['sing',0],['tree',1]],YN),
   DR('5. Draw yourself doing your favourite action. Tell a grown-up the action word. (2 marks)',150),
   HOW),
  pg('Word Mat: Action Words','Keep this mat on the table. Do each action as you say the word.','Know action words for what we do every day.',
   CN(['person-running','person-walking'],'We use our legs to run, walk, jump, hop and kick.','Legs'),
   CN(['clapping-hands','waving-hand','writing-hand'],'We use our hands to clap, wave, write and paint.','Hands'),
   CN(['glass-of-milk','sleeping-face','open-book'],'Every day we eat, drink, read and sleep.','Every day'),
   NO('<b>Action words</b><br>run · walk · jump · hop · kick · clap · wave · write · paint · eat · drink · read · sleep · swim · fly · sing'),
   BK(['run','jump','clap','wave','eat','drink','read','sleep']),
   NO('<b>Say it</b>: I can run. I can clap. I can jump. What can you do?'),
   DR('Draw something you can do. Say the action word.',110))]);

 /* ---- Topic 10: Sounds c, m, d, g ---- */
 mo(28,'Trace c m d g',
  CP('Say the word. Circle the first sound.',[['cat','cat',0],['mango','mango',1],['dog','dog',2],['goat','goat',3],['carrot','carrot',0],['drum','drum',2]],CMDG));
 mo(29,'First Sound',
  FP('Write the first letter.',[['cow','{{c}}ow'],['mouse','{{m}}ouse'],['duck','{{d}}uck'],['grapes','{{g}}rapes']],2),
  MA('Draw a line from the letter to the word with that first sound.',CMDG,['cup','moon','door','girl']));
 mo(30,'Sound Hunt',
  CP('Does it start with m? Circle yes or no.',[['mango','mango',0],['mouse','mouse',0],['dog','dog',1],['mushroom','mushroom',0],['cat','cat',1],['crescent-moon','moon',0]],YN),
  CH('Which word does not start with the same sound? Circle it.',[['',['cat','cup','dog'],2],['',['map','man','goat'],2],['',['duck','door','milk'],2]]));
 addPages(S,'Sounds c, m, d, g',[
  pg('Sounds c m d g Warm-up ★','Start here if these sounds are new. Say each sound with a grown-up.','Hear and trace the sounds c and m.',
   TR('A. Trace and say the sound.',['c','m'],6),
   CP('B. Does it start with c? Circle yes or no.',[['cat','cat',0],['cow','cow',0],['mango','mango',1],['carrot','carrot',0]],YN),
   MA('C. Draw a line from the letter to the picture word.',CMDG,['cat','mouse','dog','goat'])),
  pg('Sounds c m d g Challenge ★★★','A grown-up reads each word. Listen carefully.','Hear first and last sounds and blend small words.',
   CH('A. Which word does not start with the same sound? Circle it.',[['',['cot','cup','mat'],2],['',['dig','dot','gum'],2],['',['get','gap','map'],2]]),
   CH('B. Listen for the last sound. Circle it.',[['mud',['d','m'],0],['bag',['g','c'],0],['jam',['m','d'],0],['red',['g','d'],1]]),
   FP('C. Write the first letter.',[['camel','{{c}}amel'],['mushroom','{{m}}ushroom'],['doughnut','{{d}}oughnut'],['guitar','{{g}}uitar']],2),
   CH('D. Make a word. Circle the word you hear.',[['c + a + t',['cat','mat'],0],['d + o + g',['dog','dig'],0],['m + a + p',['cap','map'],1]])),
  pg('Topic Test: Sounds c m d g (1)','A grown-up reads each word and marks the test out of 20.','Check hearing and writing the sounds c, m, d and g.',
   SC(20,10,16),
   PC('1. Say the word. Circle the first sound. (6 marks)',['cat','mouse','dog','goat','cow','drum'],[['cat',['c','d'],0],['mouse',['g','m'],1],['dog',['d','c'],0],['goat',['g','m'],0],['cow',['m','c'],1],['drum',['d','g'],0]]),
   FP('2. Write the first letter. (4 marks)',[['candle','{{c}}andle'],['mango','{{m}}ango'],['duck','{{d}}uck'],['gloves','{{g}}loves']],2)),
  pg('Topic Test: Sounds c m d g (2)','Add up your marks from both pages.','Check matching sounds and tracing letters.',
   CH('3. Same first sound? Circle yes or no. (4 marks)',[['cat, cup',0],['moon, dog',1],['dig, duck',0],['goat, man',1]],YN),
   MA('4. Draw a line from the letter to the word. (4 marks)',CMDG,['cake','milk','door','girl']),
   TR('5. Trace the letters. (2 marks)',['m','g'],6),
   HOW),
  pg('Word Mat: Sounds c m d g','Keep this mat on the table. Point to each letter and say its sound.','Know a sound and a word for c, m, d and g, and blend them into small words.',
   CN(['cat','cow','carrot'],'c says c, like a little cough. cat, cow, carrot.','The sound c'),
   CN(['mango','mouse','mushroom'],'m says mmm, like yummy food. mango, mouse, mushroom.','The sound m'),
   CN(['dog','duck','drum'],'d as in dog, duck and drum. Tap your tongue: d, d, d.','The sound d'),
   CN(['goat','girl','grapes'],'g as in goat, girl and grapes.','The sound g'),
   NO('<span style="font-size:24px"><b>c</b> cat · <b>m</b> mango · <b>d</b> dog · <b>g</b> goat</span><br><b>Put the sounds together</b>: c + a + t = <b>cat</b> · m + a + t = <b>mat</b> · d + o + g = <b>dog</b> · g + o + t = <b>got</b>'),
   BK(['c','m','d','g','cat','mat','dog','got']))]);

 /* ---- Topic 11: Sounds o, g, u, l ---- */
 mo(31,'The Sound o',
  FP('Write the missing o.',[['octopus','{{o}}ctopus'],['ox','{{o}}x'],['dog','d{{o}}g'],['lollipop','l{{o}}llipop']],2),
  CH('Can you hear o in the middle? Circle yes or no.',[['dog',0],['pot',0],['cat',1],['top',0]],YN));
 mo(32,'Write o and O',
  CP('Does it start with o? Circle yes or no.',[['octopus','octopus',0],['ox','ox',0],['egg','egg',1],['ant','ant',1]],YN),
  CH('Circle the word with o.',[['',['pot','pat'],0],['',['hen','hot'],1],['',['sit','sock'],1]]));
 mo(33,'The Sound g',
  CP('Does it start with g? Circle yes or no.',[['goat','goat',0],['guitar','guitar',0],['dog','dog',1],['grapes','grapes',0],['cat','cat',1],['girl','girl',0]],YN));
 mo(34,'Write g and G',
  FP('Write the missing g.',[['dog','do{{g}}'],['pig','pi{{g}}'],['bug','bu{{g}}'],['goat','{{g}}oat']],2),
  CH('Circle the word with g.',[['',['gum','mum'],0],['',['bat','bag'],1],['',['got','hot'],0]]));
 mo(35,'The Sound u',
  CP('Can you hear u? Circle yes or no.',[['bus','bus',0],['sun','sun',0],['bug','bug',0],['cat','cat',1],['up-arrow','up',0],['pig','pig',1]],YN),
  CH('Circle the word with u.',[['',['bus','bat'],0],['',['cap','cup'],1],['',['sun','sit'],0]]));
 mo(36,'Write u and U',
  FP('Write the missing u.',[['sun','s{{u}}n'],['bus','b{{u}}s'],['umbrella-with-rain-drops','{{u}}mbrella'],['up-arrow','{{u}}p']],2),
  CH('Circle the word with u.',[['',['mug','map'],0],['',['pin','pun'],1],['',['tub','tab'],0]]));
 mo(37,'The Sound l',
  CP('Does it start with l? Circle yes or no.',[['lion','lion',0],['lemon','lemon',0],['lizard','lizard',0],['dog','dog',1],['leaf-fluttering-in-wind','leaf',0],['fish','fish',1]],YN));
 mo(38,'Write l and L',
  FP('Write the first letter.',[['lemon','{{l}}emon'],['lizard','{{l}}izard'],['light-bulb','{{l}}ight'],['locked','{{l}}ock']],2),
  CH('Circle the word that starts with l.',[['',['lip','tip'],0],['',['bed','leg'],1],['',['log','dog'],0]]));
 mo(39,'Which Sound?',
  FP('Write the first letter: o, g, u or l.',[['ox','{{o}}x'],['gloves','{{g}}loves'],['up-arrow','{{u}}p'],['lemon','{{l}}emon']],2),
  MA('Draw a line from the letter to the word.',OGUL,['octopus','goat','umbrella','lion']));
 mo(40,'My l Picture',
  CP('Say the word. Circle the first sound.',[['lollipop','lollipop',3],['octopus','octopus',0],['guitar','guitar',1],['umbrella-with-rain-drops','umbrella',2],['lady-beetle','ladybird',3],['goat','goat',1]],OGUL));
 addPages(S,'Sounds o, g, u, l',[
  pg('Sounds o g u l Warm-up ★','Start here if these sounds are new. Say each sound with a grown-up.','Hear and trace the sounds o and u.',
   TR('A. Trace and say the sound.',['o','u'],6),
   CP('B. Does it start with l? Circle yes or no.',[['lion','lion',0],['lemon','lemon',0],['cat','cat',1],['leaf-fluttering-in-wind','leaf',0]],YN),
   MA('C. Draw a line from the letter to the picture word.',OGUL,['ox','goat','up','lion'])),
  pg('Sounds o g u l Challenge ★★★','A grown-up reads each word. Listen carefully.','Hear first and middle sounds and blend small words.',
   CH('A. Which word does not start with the same sound? Circle it.',[['',['log','leg','dog'],2],['',['up','us','on'],2],['',['got','gum','lot'],2]]),
   CH('B. Listen for the middle sound. Circle it.',[['hot',['o','u'],0],['bun',['o','u'],1],['dog',['o','u'],0],['mug',['o','u'],1]]),
   FP('C. Write the first letter.',[['lollipop','{{l}}ollipop'],['grapes','{{g}}rapes'],['umbrella-with-rain-drops','{{u}}mbrella'],['octopus','{{o}}ctopus']],2),
   CH('D. Make a word. Circle the word you hear.',[['l + o + g',['log','leg'],0],['g + u + m',['gum','mug'],0],['u + p',['up','on'],0]])),
  pg('Topic Test: Sounds o g u l (1)','A grown-up reads each word and marks the test out of 20.','Check hearing and writing the sounds o, g, u and l.',
   SC(20,10,16),
   PC('1. Say the word. Circle the first sound. (6 marks)',['octopus','goat','umbrella-with-rain-drops','lion','lemon','grapes'],[['octopus',['o','u'],0],['goat',['l','g'],1],['umbrella',['u','o'],0],['lion',['l','g'],0],['lemon',['g','l'],1],['grapes',['g','o'],0]]),
   FP('2. Write the first letter. (4 marks)',[['ox','{{o}}x'],['gloves','{{g}}loves'],['up-arrow','{{u}}p'],['leaf-fluttering-in-wind','{{l}}eaf']],2)),
  pg('Topic Test: Sounds o g u l (2)','Add up your marks from both pages.','Check matching sounds and tracing letters.',
   CH('3. Same first sound? Circle yes or no. (4 marks)',[['lion, leaf',0],['goat, octopus',1],['up, umbrella',0],['log, gum',1]],YN),
   MA('4. Draw a line from the letter to the word. (4 marks)',OGUL,['ox','girl','up','lemon']),
   TR('5. Trace the letters. (2 marks)',['g','l'],6),
   HOW),
  pg('Word Mat: Sounds o g u l','Keep this mat on the table. Point to each letter and say its sound.','Know a sound and a word for o, g, u and l, and blend them into small words.',
   CN(['octopus','ox'],'o as in octopus and ox. Open your mouth wide like a big O.','The sound o'),
   CN(['goat','girl','guitar'],'g as in goat, girl and guitar.','The sound g'),
   CN(['umbrella-with-rain-drops','up-arrow','bus'],'u as in umbrella, up and bus.','The sound u'),
   CN(['lion','lemon','leaf-fluttering-in-wind'],'l as in lion, lemon and leaf. Your tongue touches the top of your mouth.','The sound l'),
   NO('<span style="font-size:24px"><b>o</b> octopus · <b>g</b> goat · <b>u</b> umbrella · <b>l</b> lion</span><br><b>Put the sounds together</b>: l + o + g = <b>log</b> · g + o + t = <b>got</b> · u + p = <b>up</b> · m + u + g = <b>mug</b>'),
   BK(['o','g','u','l','log','got','up','mug']))]);

 /* ---- Topic 12: Sounds f, b, e, h ---- */
 mo(41,'The Sound f',
  CP('Does it start with f? Circle yes or no.',[['fish','fish',0],['fox','fox',0],['fire','fire',0],['bus','bus',1],['feather','feather',0],['egg','egg',1]],YN));
 mo(42,'Write f and F',
  CH('Circle the word that starts with f.',[['',['fan','pan'],0],['',['hat','fat'],1],['',['fig','big'],0],['',['ten','fun'],1]]),
  TR('Trace the f word.',['fan'],4));
 mo(43,'The Sound b',
  CP('Does it start with b? Circle yes or no.',[['soccer-ball','ball',0],['bear','bear',0],['cat','cat',1],['balloon','balloon',0],['bell','bell',0],['fish','fish',1]],YN));
 mo(44,'Write b and B',
  PC('b or d? Say the word. Circle the first sound.',['bed','dog','bus','duck'],[['bed',['b','d'],0],['dog',['b','d'],1],['bus',['b','d'],0],['duck',['b','d'],1]]),
  NO('<b>Tip</b>: for <b>b</b>, draw the bat first, then the ball. For <b>d</b>, draw the ball first, then the bat.'));
 mo(45,'The Sound e',
  FP('Write the missing e.',[['egg','{{e}}gg'],['elephant','{{e}}lephant'],['bed','b{{e}}d'],['pen','p{{e}}n']],2),
  CH('Can you hear e in the middle? Circle yes or no.',[['hen',0],['net',0],['cup',1],['leg',0]],YN));
 mo(46,'Write e and E',
  CP('Can you hear e? Circle yes or no.',[['envelope','envelope',0],['pen','pen',0],['cat','cat',1],['bed','bed',0],['sun','sun',1],['egg','egg',0]],YN));
 mo(47,'The Sound h',
  CP('Does it start with h? Circle yes or no.',[['horse','horse',0],['hut','hut',0],['hammer','hammer',0],['fish','fish',1],['hedgehog','hedgehog',0],['egg','egg',1]],YN));
 mo(48,'Write h and H',
  FP('Write the first letter.',[['hammer','{{h}}ammer'],['hedgehog','{{h}}edgehog'],['hamster','{{h}}amster'],['chicken','{{h}}en']],2),
  CH('Circle the word that starts with h.',[['',['hat','cat'],0],['',['pot','hot'],1],['',['hen','pen'],0]]));
 mo(49,'Which Sound?',
  FP('Write the first letter: f, b, e or h.',[['fox','{{f}}ox'],['bear','{{b}}ear'],['envelope','{{e}}nvelope'],['hut','{{h}}ut']],2),
  MA('Draw a line from the letter to the word.',FBEH,['feather','bell','egg','hat']));
 mo(50,'My b Picture',
  CP('Say the word. Circle the first sound.',[['balloon','balloon',1],['fire','fire',0],['elephant','elephant',2],['house','house',3],['bird','bird',1],['feather','feather',0]],FBEH));
 addPages(S,'Sounds f, b, e, h',[
  pg('Sounds f b e h Warm-up ★','Start here if these sounds are new. Say each sound with a grown-up.','Hear and trace the sounds f and h.',
   TR('A. Trace and say the sound.',['f','h'],6),
   CP('B. Does it start with b? Circle yes or no.',[['banana','banana',0],['bus','bus',0],['egg','egg',1],['bed','bed',0]],YN),
   MA('C. Draw a line from the letter to the picture word.',FBEH,['fish','bus','egg','horse'])),
  pg('Sounds f b e h Challenge ★★★','A grown-up reads each word. Listen carefully.','Hear first and middle sounds, tell b from d and blend small words.',
   CH('A. Which word does not start with the same sound? Circle it.',[['',['fan','fig','hen'],2],['',['bed','bus','fox'],2],['',['hat','hop','egg'],2]]),
   CH('B. b or d? Listen and circle the first sound.',[['bed',['b','d'],0],['dig',['b','d'],1],['big',['b','d'],0],['den',['b','d'],1]]),
   CH('C. Listen for the middle sound. Circle it.',[['hen',['e','u'],0],['bed',['e','o'],0],['fun',['e','u'],1],['hot',['e','o'],1]]),
   CH('D. Make a word. Circle the word you hear.',[['h + e + n',['hen','ten'],0],['b + e + d',['bed','red'],0],['f + a + n',['fan','man'],0]])),
  pg('Topic Test: Sounds f b e h (1)','A grown-up reads each word and marks the test out of 20.','Check hearing and writing the sounds f, b, e and h.',
   SC(20,10,16),
   PC('1. Say the word. Circle the first sound. (6 marks)',['fish','banana','egg','horse','bird','fox'],[['fish',['f','h'],0],['banana',['b','e'],0],['egg',['h','e'],1],['horse',['h','f'],0],['bird',['e','b'],1],['fox',['b','f'],1]]),
   FP('2. Write the first letter. (4 marks)',[['frog','{{f}}rog'],['bed','{{b}}ed'],['elephant','{{e}}lephant'],['house','{{h}}ouse']],2)),
  pg('Topic Test: Sounds f b e h (2)','Add up your marks from both pages.','Check matching sounds and tracing letters.',
   CH('3. Same first sound? Circle yes or no. (4 marks)',[['fish, fox',0],['bed, hat',1],['egg, elephant',0],['hen, bus',1]],YN),
   MA('4. Draw a line from the letter to the word. (4 marks)',FBEH,['fire','bear','envelope','hammer']),
   TR('5. Trace the letters. (2 marks)',['b','e'],6),
   HOW),
  pg('Word Mat: Sounds f b e h','Keep this mat on the table. Point to each letter and say its sound.','Know a sound and a word for f, b, e and h, and blend them into small words.',
   CN(['fish','frog','fox'],'f says fff. Put your top teeth on your bottom lip and blow. fish, frog, fox.','The sound f'),
   CN(['banana','bus','bird'],'b as in banana, bus and bird. Press your lips together, then pop.','The sound b'),
   CN(['egg','elephant'],'e as in egg and elephant.','The sound e'),
   CN(['horse','house','hut'],'h is a little puff of air. horse, house, hut.','The sound h'),
   NO('<span style="font-size:24px"><b>f</b> fish · <b>b</b> bus · <b>e</b> egg · <b>h</b> horse</span><br><b>Put the sounds together</b>: h + e + n = <b>hen</b> · b + e + d = <b>bed</b> · f + a + n = <b>fan</b> · h + o + t = <b>hot</b><br><b>b or d?</b> b: bat, then ball · d: ball, then bat'),
   BK(['f','b','e','h','hen','bed','fan','hot']))]);
});

/* D24: Nursery English topics 13 to 15 (Big and small letters; Picture words and labels; Rhymes and songs about winter).
   Same method as D21 to D23. */
DEPTH.push(({addPages})=>{const S='nursery-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const dh=(n,i,h)=>{const b=PAGES[S][n-1].blocks[i];if(b&&b.t==='draw')b.boxes[0][1]=h;else console.warn('depth: draw mismatch',S,n,i)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const CIRC=(h,items,correct)=>({t:'circ',h,items,correct});

 /* ---- Topic 13: Big and small letters ---- */
 mo(51,'Two Ways to Write',
  MA('Draw a line from the big letter to its small letter.',['E','F','G','H'],['h','e','g','f']),
  CH('Circle the small letter partner.',[['I',['i','l'],0],['J',['g','j'],1],['K',['k','h'],0],['M',['n','m'],1]]));
 mo(52,'Trace Aa, Bb, Cc',
  TR('Now trace these. Say the sound each time.',['Dd','Ee'],4),
  CH('Circle the small letter partner.',[['A',['a','o'],0],['B',['d','b'],1],['C',['c','e'],0],['D',['b','d'],1]]));
 mo(53,'Find the Partner',
  MA('Draw a line from the big letter to its small letter.',['M','N','P','R','T'],['r','t','m','p','n']),
  CH('Circle the big letter partner.',[['b',['B','D'],0],['d',['P','D'],1],['q',['Q','G'],0],['y',['V','Y'],1]]));
 mo(54,'Same Shape, Bigger',
  CH('Do the big and small letter look the same? Circle yes or no.',[['O o',0],['A a',1],['S s',0],['G g',1],['W w',0],['B b',1]],YN),
  CH('Circle the small letter partner.',[['C',['c','e'],0],['U',['n','u'],1],['Z',['z','s'],0]]));
 mo(55,'First Letter',
  FP('Say the picture name. Write its big letter.',[['dog','{{D}} d  dog'],['egg','{{E}} e  egg'],['goat','{{G}} g  goat'],['lion','{{L}} l  lion']],2),
  CP('Circle the big letter for the first sound.',[['cat','cat',0],['sun','sun',1],['mango','mango',2],['rabbit','rabbit',3]],['C','S','M','R']));
 mo(56,'Names Start Big',
  CH('Circle the name that is written the right way.',[['',['hina','Hina'],1],['',['Omar','omar'],0],['',['ahmed','Ahmed'],1],['',['Maryam','maryam'],0]]),
  CH('True or false? Circle.',[['Ali starts with a big letter.',0],['We write names with a small first letter.',1]],TF),
  WR('Ask a grown-up to help you write your name. Start with a big letter.',['My name is ______________________.']));
 mo(57,'Spot the Big Letters',
  CIRC('Now circle every small letter.',['m','N','o','P','q','R','s','T','u','V','w','X'],['m','o','q','s','u','w']),
  SO('Write each letter under big or small.',['big','small'],['D','e','F','g','H','i'],[0,1,0,1,0,1]),
  MA('Draw a line from the big letter to its small letter.',['N','P','R','T'],['t','n','r','p']));
 mo(58,'Big or Small?',
  SO('Sort these letters too.',['big','small'],['A','b','K','d','L','e'],[0,1,0,1,0,1]),
  CH('Is it a big letter? Circle yes or no.',[['B',0],['h',1],['Z',0],['q',1],['F',0],['m',1]],YN));
 mo(59,'Count Them',
  WP('Count the big letters. Write the number.',['Bilal has {{1}} big letter.','Hina and Omar have {{2}} big letters.','Big Red Bus has {{3}} big letters.','Baby Bear has {{2}} big letters.']),
  F('Write the big letter.',['a {{A}}','b {{B}}','d {{D}}','e {{E}}','g {{G}}','h {{H}}'],3));
 dh(60,0,100); dh(60,1,120);
 mo(60,'My Name',
  TR('Trace the big and small letters.',['Aa','Mm','Ss'],5),
  CH('Circle the small letter partner.',[['N',['n','m'],0],['R',['p','r'],1],['T',['t','f'],0]]));
 addPages(S,'Big and small letters',[
  pg('Big and Small Letters Warm-up ★','Start here if big and small letters are new. Trace with your finger first.','Know that a letter has a big and a small shape.',
   CN(['input-latin-letters'],'A big letter and a small letter make the same sound. Big A, small a. Big B, small b.','Two shapes'),
   TR('A. Trace and say.',['Aa','Bb'],5),
   MA('B. Draw a line from the big letter to its small letter.',['A','B','C','D'],['c','a','d','b']),
   CH('C. Circle the big letter.',[['',['A','a'],0],['',['b','B'],1],['',['C','c'],0]])),
  pg('Big and Small Letters Challenge ★★★','A grown-up reads each question. Look carefully.','Match tricky pairs, spot mistakes in names and sort letters.',
   CH('A. Tricky pairs. Circle the small letter partner.',[['G',['g','q'],0],['Q',['p','q'],1],['B',['d','b'],1],['D',['b','d'],1]]),
   CH('B. Spot the mistake. Is the name written the right way? Circle yes or no.',[['Ali',0],['sara',1],['Bilal',0],['zoya',1]],YN),
   SO('C. Sort the letters.',['big','small'],['Q','g','J','y','E','r','N','b'],[0,1,0,1,0,1,0,1])),
  pg('Topic Test: Big and Small Letters (1)','A grown-up reads each question and marks the test out of 20.','Check matching big and small letters.',
   SC(20,10,16),
   CH('1. Circle the small letter partner. (8 marks)',[['A',['a','e'],0],['D',['b','d'],1],['F',['f','t'],0],['G',['q','g'],1],['M',['m','n'],0],['L',['i','l'],1],['R',['r','n'],0],['Q',['p','q'],1]]),
   MA('2. Draw a line from the big letter to its small letter. (4 marks)',['H','P','S','T'],['s','h','t','p'])),
  pg('Topic Test: Big and Small Letters (2)','Add up your marks from both pages.','Check big letters in names and sorting letters.',
   CH('3. Circle the name that is written the right way. (4 marks)',[['',['omar','Omar'],1],['',['Hina','hina'],0],['',['ali','Ali'],1],['',['Sara','sara'],0]]),
   SO('4. Write each letter under big or small. (2 marks)',['big','small'],['K','e'],[0,1]),
   TR('5. Trace the letters. (2 marks)',['Bb','Gg'],5),
   HOW),
  pg('Word Mat: Big and Small Letters','Keep this mat on the table. Point to each pair and say the sound.','Know the big and small shape of every letter.',
   CN(['input-latin-letters'],'Every letter has a big (capital) shape and a small shape. They make the same sound.','Big and small'),
   NO('<span style="font-size:26px;letter-spacing:2px">Aa Bb Cc Dd Ee Ff Gg Hh Ii<br>Jj Kk Ll Mm Nn Oo Pp Qq Rr<br>Ss Tt Uu Vv Ww Xx Yy Zz</span>'),
   NO('<b>Look the same, only bigger</b>: Cc · Oo · Ss · Uu · Vv · Ww · Xx · Zz<br><b>Look different</b>: Aa · Bb · Dd · Ee · Gg · Hh · Qq · Rr'),
   CN(['boy','girl'],'Names start with a big letter: Ali, Sara, Bilal, Hina.','Names'),
   BK(['A a','B b','D d','G g','H h','Q q','R r']),
   DR('Write the first letter of your name, big and small.',100))]);

 /* ---- Topic 14: Picture words and labels ---- */
 mo(61,'Words Tell Us',
  BK(['ant','cow','fox','pig']),
  FP('Write the label from the box.',[['cow','{{cow}}'],['pig','{{pig}}'],['fox','{{fox}}'],['ant','{{ant}}']],2),
  CH('True or false? Circle.',[['A label is a word that names a picture.',0],['Under a dog we write the word cat.',1],['Labels help us read.',0]],TF));
 mo(62,'Read the Labels',
  PC('Circle the right label.',['cat','dog','sun','bus'],[['',['cat','cup'],0],['',['dig','dog'],1],['',['sun','sit'],0],['',['bed','bus'],1]]),
  MA('Draw a line from the word to what it is.',['cat','sun','bus'],['it shines in the sky','it says meow','we ride in it']));
 mo(63,'Write the Label',
  BK(['pig','fox','key','ant']),
  FP('Write the label from the box.',[['pig','{{pig}}'],['fox','{{fox}}'],['key','{{key}}'],['ant','{{ant}}']],2),
  PC('Circle the right label.',['egg','pen'],[['',['egg','leg'],0],['',['pin','pen'],1]]));
 mo(64,'First Sound',
  BK(['b','k','s','d']),
  FP('Write the first letter.',[['bus','{{b}}us'],['kite','{{k}}ite'],['sun','{{s}}un'],['duck','{{d}}uck']],2),
  CP('Say the word. Circle the first sound.',[['cat','cat',0],['pig','pig',1],['tooth','tooth',2]],['c','p','t']));
 mo(65,'Which Label?',
  PC('Look at each picture. Circle the right word.',['cow','pig','egg','bed','pen','key'],[['',['cow','cup'],0],['',['peg','pig'],1],['',['egg','ant'],0],['',['bed','bus'],0],['',['hen','pen'],1],['',['key','kite'],0]]),
  CH('True or false? Circle.',[['The word under a fish says fish.',0],['A label can help us learn to read.',0]],TF));
 mo(66,'Labels at Home',
  BK(['door','window','clock','cup']),
  FP('Write the label from the box.',[['door','{{door}}'],['window','{{window}}'],['mantelpiece-clock','{{clock}}'],['cup-with-straw','{{cup}}']],2),
  CH('Where will you stick this label? Circle.',[['bed',['bedroom','kitchen'],0],['pot',['bathroom','kitchen'],1],['soap',['bathroom','bedroom'],0]]));
 mo(67,'Find the Word',
  CIRC('Circle every word dog.',['dog','dig','dog','log','dog','dot','fog','dog','hog','dog'],['dog']),
  CIRC('Circle every word sun.',['sun','son','sun','run','bun','sun','sit','sun','fun','sun'],['sun']),
  CH('Which word is the same? Circle it.',[['bus',['bud','bus','bun'],1],['pen',['pen','pin','hen'],0],['cup',['cap','cut','cup'],2]]));
 mo(68,'Label the Face',
  BK(['tooth','tongue','hand']),
  FP('Write the label from the box.',[['tooth','{{tooth}}'],['tongue','{{tongue}}'],['hand-with-fingers-splayed','{{hand}}']],3),
  MA('What do we do with it? Draw a line.',['eye','ear','nose','tongue'],['smell','see','taste','hear']),
  WP('Count and write.',['I have {{2}} eyes.','I have {{2}} ears.']));
 mo(69,'Count the Labels',
  WP('Listen and count. Write the answer.',['Omar labels a cup, a pen and a bed. He writes {{3}} labels.','Hina has 5 picture cards. She reads 3. {{2}} cards are left.','There are 2 cats and 2 dogs. That is {{4}} animals.','Ammi writes door and window. She writes {{2}} words.']),
  PC('Circle the right label.',['fish','kite'],[['',['fish','dish'],0],['',['bite','kite'],1]]));
 dh(70,0,230);
 mo(70,'My Labelled Picture',
  BK(['bed','door','window','television']),
  FP('Label the things in a room.',[['bed','{{bed}}'],['door','{{door}}'],['window','{{window}}'],['television','{{television}}']],2),
  CH('Circle the right label.',[['a thing we sleep on',['bed','bus'],0],['a thing we watch',['television','telephone'],0]]));
 addPages(S,'Picture words and labels',[
  pg('Picture Words Warm-up ★','Start here if labels are new. Say each picture name first.','Know that a word can name a picture.',
   CN(['label','cat'],'A label is a word next to a picture. It tells us the name. cat, dog, sun.','Labels'),
   TR('A. Trace the labels.',['cat','dog','sun'],4),
   PC('B. Circle the right label.',['cat','dog','sun','bus'],[['',['cat','dog'],0],['',['sun','dog'],1],['',['sun','bus'],0],['',['cat','bus'],1]])),
  pg('Picture Words Challenge ★★★','A grown-up reads each question. Look at the letters carefully.','Read and write labels, spot wrong labels and hear first sounds.',
   CH('A. Spot the mistake. Is the label right? Circle yes or no.',[['A picture of a dog says dog.',0],['A picture of a sun says bus.',1],['A picture of a cup says cap.',1],['A picture of a pen says pen.',0]],YN),
   FP('B. Write the label. Say each sound as you write.',[['cat','{{c}}{{a}}{{t}}'],['sun','{{s}}{{u}}{{n}}'],['pig','{{p}}{{i}}{{g}}'],['bed','{{b}}{{e}}{{d}}']],2),
   CH('C. Which word does not start with the same sound? Circle it.',[['',['bus','bed','cat'],2],['',['pen','pig','sun'],2],['',['dog','duck','fox'],2]]),
   CH('D. Which word is the same? Circle it.',[['fish',['fish','dish','fist'],0],['kite',['bite','kit','kite'],2]])),
  pg('Topic Test: Picture Words (1)','A grown-up reads each question and marks the test out of 20.','Check reading labels for pictures.',
   SC(20,10,16),
   PC('1. Circle the right label. (6 marks)',['cat','bus','fish','egg','pen','sun'],[['',['cat','cot'],0],['',['bed','bus'],1],['',['fish','fan'],0],['',['ant','egg'],1],['',['pen','pin'],0],['',['six','sun'],1]]),
   MA('2. Draw a line from the word to what it is. (4 marks)',['bed','cup','door','sun'],['it shines in the sky','we open it to go out','we sleep on it','we drink from it'])),
  pg('Topic Test: Picture Words (2)','Add up your marks from both pages.','Check writing labels and first sounds.',
   FP('3. Write the label. Use dog, cow, key, pig. (4 marks)',[['dog','{{dog}}'],['cow','{{cow}}'],['key','{{key}}'],['pig','{{pig}}']],2),
   FP('4. Write the first letter. (4 marks)',[['fish','{{f}}ish'],['house','{{h}}ouse'],['mango','{{m}}ango'],['rabbit','{{r}}abbit']],2),
   TR('5. Trace the labels. (2 marks)',['cup','bed'],3),
   HOW),
  pg('Word Mat: Picture Words','Keep this mat on the table. Point to each picture and read its label.','Read short picture words and labels.',
   CN(['label','cat','dog'],'A label is a word next to a picture. It tells us the name of the thing.','Labels'),
   FP('Animals',[['cat','cat'],['dog','dog'],['pig','pig'],['cow','cow']],4),
   FP('Things',[['cup-with-straw','cup'],['bed','bed'],['pen','pen'],['bus','bus']],4),
   FP('My face',[['eye','eye'],['ear','ear'],['nose','nose'],['tooth','tooth']],4),
   NO('<b>Labels at home</b>: door · window · bed · cup · clock · television<br><b>Say it</b>: This is a cat. The label says <b>cat</b>.'),
   DR('Draw something. Ask a grown-up to help you write its label.',100))]);

 /* ---- Topic 15: Rhymes and songs about winter ---- */
 mo(71,'Words That Rhyme',
  CH('Do they rhyme? Circle yes or no.',[['fun and run',0],['pig and wig',0],['hat and hen',1],['cot and pot',0]],YN),
  MA('Draw a line to the word that rhymes.',['cat','sun','bed','snow'],['red','go','hat','fun']));
 mo(72,'Snow Is Falling',
  CH('Circle the word that rhymes.',[['slow rhymes with ...',['go','hat'],0],['toe rhymes with ...',['cup','snow'],1]]),
  TR('Trace the rhyming words from the rhyme.',['snow','go'],4));
 mo(73,'Which Word Rhymes?',
  PC('Say the picture name. Circle the word that rhymes.',['pig','fox','dog','coat'],[['pig rhymes with ...',['wig','cat'],0],['fox rhymes with ...',['sun','box'],1],['dog rhymes with ...',['log','bed'],0],['coat rhymes with ...',['hat','boat'],1]]),
  CH('Circle the word that rhymes.',[['mat rhymes with ...',['bat','bus'],0],['hen rhymes with ...',['pig','ten'],1],['cup rhymes with ...',['pup','pen'],0]]));
 mo(74,'Trace the Rhymes',
  CH('Do they rhyme? Circle yes or no.',[['hat and mat',0],['sun and cat',1]],YN));
 mo(75,'Hot Tea Song',
  CH('Do they rhyme? Circle yes or no.',[['cup and up',0],['feet and sweet',0],['cup and feet',1]],YN),
  MA('Draw a line to the word that rhymes.',['cup','feet','hot'],['pot','up','sweet']));
 mo(76,'Find the Rhymes',
  CIRC('Circle every word that rhymes with cat.',['hat','dog','mat','sun','bat','pen','sat','cup','fat','rat'],['hat','mat','bat','sat','fat','rat']),
  CH('Circle the word that rhymes.',[['go rhymes with ...',['snow','sun'],0],['bed rhymes with ...',['red','bus'],0],['pin rhymes with ...',['pot','tin'],1]]),
  MA('Draw a line to the word that rhymes.',['fox','pig','hen'],['ten','box','wig']));
 mo(77,'Odd One Out',
  CH('Say the words. Circle the one that does not rhyme.',[['sun, fun, cat',['sun','fun','cat'],2],['bed, red, pot',['bed','red','pot'],2],['go, snow, hat',['go','snow','hat'],2],['cup, pup, pen',['cup','pup','pen'],2]]),
  MA('Draw a line to the word that rhymes.',['cap','hen','box','wig'],['fox','pig','map','ten']),
  CH('Do they rhyme? Circle yes or no.',[['map and cap',0],['fox and dog',1]],YN));
 mo(78,'Getting Ready Song',
  CP('Do we wear it on a cold day? Circle yes or no.',[['coat','a coat',0],['shorts','shorts',1],['scarf','a scarf',0],['sunglasses','sunglasses',1]],YN),
  CH('What comes first? Circle.',[['Put on your coat or go out to play?',['coat','play'],0]]));
 mo(79,'Snowflake Count',
  WP('Listen to the rhyme. Write the answer.',['2 pairs of gloves, then 2 more. Now there are {{4}} by the door.','5 snowflakes fall. 1 melts away. Now {{4}} snowflakes stay.','3 warm socks, 1 more, oh no! Now there are {{4}} in a row.']),
  CH('Circle the bigger number.',[['3 or 5 snowmen',['3','5'],1],['4 or 2 hats',['4','2'],0],['1 or 6 cups',['1','6'],1]]));
 dh(80,0,190);
 mo(80,'My Winter Rhyme',
  CH('Circle the word that rhymes.',[['snow rhymes with ...',['go','hat'],0],['slow rhymes with ...',['toe','cup'],0]]),
  MA('Draw a line to the word that rhymes.',['coat','hat','tea'],['cat','me','boat']));
 addPages(S,'Rhymes and songs about winter',[
  pg('Winter Rhymes Warm-up ★','Start here if rhymes are new. Say each pair slowly with a grown-up.','Hear words that sound the same at the end.',
   CN(['cat','billed-cap'],'Rhyming words sound the same at the end. cat, hat, mat all end in at.','Rhymes'),
   CH('A. Do they rhyme? Circle yes or no.',[['cat and hat',0],['sun and fun',0],['cat and dog',1],['snow and go',0]],YN),
   MA('B. Draw a line to the word that rhymes.',['cat','sun','bed'],['fun','red','hat']),
   TR('C. Trace the rhyming words.',['cat','hat'],4)),
  pg('Winter Rhymes Challenge ★★★','A grown-up reads each question. Listen to the ends of the words.','Find rhymes, spot the odd one out and finish a rhyme.',
   CH('A. Circle the one that does not rhyme.',[['',['coat','boat','cup'],2],['',['snow','go','sun'],2],['',['hat','bat','mat','pen'],3]]),
   PA('Cold wind blows,\nOn my nose.\nHat on my head,\nThen into ___!'),
   CH('B. Finish the rhyme. Circle the word.',[['Hat on my head, then into ...',['bed','cup'],0],['Cold wind blows, on my ...',['nose','hand'],0]]),
   CH('C. Circle the word that rhymes.',[['sock rhymes with ...',['rock','sun','hat'],0],['tea rhymes with ...',['cup','me','hot'],1]]),
   WR('D. Say a word that rhymes with cat. A grown-up writes it.',['cat rhymes with ________.'])),
  pg('Topic Test: Winter Rhymes (1)','A grown-up reads each question and marks the test out of 20.','Check hearing rhyming words.',
   SC(20,10,16),
   CH('1. Do they rhyme? Circle yes or no. (8 marks)',[['hat and mat',0],['sun and bed',1],['snow and go',0],['fox and box',0],['cup and pig',1],['ten and hen',0],['bed and red',0],['go and hat',1]],YN),
   MA('2. Draw a line to the word that rhymes. (4 marks)',['cat','sun','bed','pig'],['wig','red','fun','hat'])),
  pg('Topic Test: Winter Rhymes (2)','Add up your marks from both pages.','Check the odd one out and remembering a rhyme.',
   CH('3. Circle the one that does not rhyme. (2 marks)',[['',['cap','map','dog'],2],['',['sun','run','hat'],2]]),
   CH('4. Think of our Snow rhyme. Circle the word. (4 marks)',[['Snow, snow, falling ...',['slow','fast'],0],['On my hat and on my ...',['toe','nose'],0],['slow rhymes with ...',['snow','sun'],0],['toe rhymes with ...',['go','cat'],0]]),
   TR('5. Trace the rhyming words. (2 marks)',['snow','go'],4),
   HOW),
  pg('Word Mat: Winter Rhymes','Keep this mat on the table. Say each family of rhyming words.','Know rhyming word families and our winter rhymes.',
   CN(['cat','billed-cap'],'Rhyming words sound the same at the end.','Rhymes'),
   NO('<span style="font-size:22px"><b>at</b>: cat · hat · mat · bat<br><b>un</b>: sun · fun · run · bun<br><b>snow</b>: snow · go · slow · toe<br><b>ed</b>: bed · red · fed<br><b>up</b>: cup · up · pup<br><b>ox</b>: fox · box</span>'),
   CN(['snowman','snowflake','hot-beverage'],'Our winter rhymes: Snow Is Falling, Hot Tea Song, Getting Ready Song.','Rhymes we know'),
   CN(['coat','scarf','gloves','socks'],'Winter words: coat, scarf, gloves, hat, socks, snow, tea.','Winter words'),
   BK(['cat','hat','snow','go','cup','up','bed','red']))]);
});

/* D41: Nursery Urdu topics 1 to 4 (لکیروں کی مشق، حروف ا سے خ، حروف د سے ی، حروف اور تصویریں).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic. Original exercises. */
DEPTH.push(({addPages})=>{const S='nursery-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'],DT=['کوئی نہیں','ایک','دو','تین'],UP=['اوپر','نیچے'];

 /* ---- Topic 1: لکیروں کی مشق ---- */
 mo(1,'سیدھی لکیریں',
  LN('اب خود لکیریں بنائیں۔ دائیں طرف سبز نقطے سے شروع کریں۔',['straight','slant','steps']));
 mo(2,'لہریں اور زگ زیگ',
  LN('دوبارہ بنائیں۔ کشتی کی طرح آہستہ آہستہ چلیں۔',['wave','zigzag','bumps']));
 mo(3,'گول لکیریں',
  LN('گول گول گھمائیں۔ سبز نقطے سے شروع کریں۔',['circles','loops','circles']));
 addPages(S,'لکیروں کی مشق',[
  pg('آسان مشق ★: لکیریں|Lines Warm-up ★','پہلے انگلی سے، پھر موم رنگ سے لکیر بنائیں۔','Trace big, simple lines and shapes from right to left, with help.',
   LN('الف۔ سیدھی لکیروں پر لکھیں۔',['straight','straight','straight']),
   TS('ب۔ شکلوں پر لکھیں۔',['circle','square','circle']),
   CO('ج۔ شکلوں میں رنگ بھریں۔ لکیر سے باہر نہ جائیں۔',[['circle','red'],['square','blue'],['heart','pink']])),
  pg('مشکل مشق ★★★: لکیریں|Lines Challenge ★★★','پنسل اٹھائے بغیر ایک بار میں لکیر بنائیں۔','Trace mixed lines from right to left with a steady hand, then draw them alone.',
   LN('الف۔ مشکل لکیروں پر لکھیں۔',['zigzag','loops','bumps']),
   TS('ب۔ شکلوں پر لکھیں۔ اوپر سے شروع کریں۔',['tri','star','heart']),
   {t:'draw',boxes:[['ج۔ خود ایک لہر بنائیں۔',100],['د۔ خود ایک زگ زیگ بنائیں۔',100]]}),
  pg('جانچ: لکیریں (۱)|Topic Test: Lines (1)','بڑے دیکھیں اور ہر صحیح لکیر کا ایک نمبر دیں۔ کل نمبر ۱۴۔','Check tracing straight, slanting, wavy and looped lines from right to left.',
   SC('۱۴','۶','۷','۱۰','۱۱','۱۴'),
   LN('۱۔ سیدھی اور ترچھی لکیروں پر لکھیں۔ (۲ نمبر)',['straight','slant']),
   LN('۲۔ لہروں اور زگ زیگ پر لکھیں۔ (۲ نمبر)',['wave','zigzag']),
   LN('۳۔ گول لکیروں پر لکھیں۔ (۲ نمبر)',['loops','circles'])),
  pg('جانچ: لکیریں (۲)|Topic Test: Lines (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check tracing shapes, colouring neatly and knowing which way Urdu goes.',
   TS('۴۔ شکلوں پر لکھیں۔ (۳ نمبر)',['circle','square','tri']),
   CO('۵۔ رنگ بھریں۔ لکیر سے باہر نہ جائیں۔ (۳ نمبر)',[['circle','yellow'],['square','green'],['star','blue']]),
   DR('۶۔ ایک بڑا دائرہ اور ایک زگ زیگ بنائیں۔ (۲ نمبر)',120),
   HOW),
  pg('الفاظ کی تختی: لکیریں|Word Mat: Lines','یہ تختی سامنے رکھیں۔ انگلی سے لکیر بنائیں اور نام بولیں۔','Know the names of lines in Urdu and the right-to-left direction.',
   NO('<b>پنسل ایسے پکڑیں</b><br>انگوٹھے اور انگلی سے پنسل نوک کے پاس پکڑیں۔ سیدھے بیٹھیں اور دوسرے ہاتھ سے کاغذ پکڑیں۔'),
   NO('<b>لکیروں کے نام</b><br><b>سیدھی لکیر</b> ── &nbsp; <b>ترچھی لکیر</b> ╱ &nbsp; <b>لہر</b> 〰 &nbsp; <b>زگ زیگ</b> /\\/\\ &nbsp; <b>گول لکیر</b> ○<br><b>دائیں سے بائیں</b>: سبز نقطے سے شروع کریں اور ستارے تک جائیں۔'),
   LN('لکھیں اور نام بولیں۔',['straight','wave','zigzag']),
   BK(['سیدھی','ترچھی','لہر','زگ زیگ','دائرہ','دائیں','بائیں']))]);

 /* ---- Topic 2: حروف ا سے خ ---- */
 mo(4,'ا ب پ ت',
  CP('تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔',[['mango','آم',0],['duck','بطخ',1],['kite','پتنگ',2],['butterfly','تتلی',3]],['ا','ب','پ','ت']));
 mo(5,'ٹ ث ج چ',
  CP('تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔',[['tomato','ٹماٹر',0],['airplane','جہاز',1],['bird','چڑیا',2],['key','چابی',2]],['ٹ','ج','چ']));
 mo(6,'ح خ اور پہچان',
  {t:'circ',h:'ہر خ پر دائرہ لگائیں۔',items:['ح','خ','ج','خ','چ','ح','خ','ج','خ','ح','چ','خ'],correct:['خ']},
  CP('تصویر دیکھ کر پہلے حرف پر دائرہ لگائیں۔',[['rabbit','خرگوش',0],['mango','آم',1]],['خ','ا']));
 addPages(S,'حروف ا سے خ',[
  pg('آسان مشق ★: ا سے خ|Letters Alif to Khay Warm-up ★','بڑے کے ساتھ حرف کا نام بولیں۔ پھر لکھیں۔','Trace and say ا ب پ and match them to pictures, with help.',
   TR('الف۔ حروف پر لکھیں اور نام بولیں۔',['ا','ب','پ'],5),
   CP('ب۔ کیا یہ لفظ ب سے شروع ہوتا ہے؟ دائرہ لگائیں۔',[['duck','بطخ',0],['goat','بکری',0],['mango','آم',1]],HN),
   MA('ج۔ حرف کو لفظ سے ملائیں۔',['ا','ب','پ'],['آم','بلی','پتنگ'])),
  pg('مشکل مشق ★★★: ا سے خ|Letters Alif to Khay Challenge ★★★','غور سے دیکھیں۔ نقطے گنیں۔','Tell look-alike letters apart by their dots and spot the odd one out.',
   CH('الف۔ الگ حرف پر دائرہ لگائیں۔',[['',['ب','ب','ت'],2],['',['ج','چ','ج'],1],['',['ح','خ','ح'],1]]),
   CH('ب۔ نقطہ اوپر ہے یا نیچے؟',[['ب',1],['ت',0],['ج',1],['خ',0]],UP),
   FP('ج۔ پہلا حرف لکھیں۔',[['duck','{{ب}}طخ'],['butterfly','{{ت}}تلی'],['airplane','{{ج}}ہاز'],['rabbit','{{خ}}رگوش']],2)),
  pg('جانچ: ا سے خ (۱)|Topic Test: Alif to Khay (1)','بڑے لفظ پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check first letters and dots for ا to خ.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   {t:'choice',h:'۱۔ تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔ (۶ نمبر)',img:['mango','goat','kite','watermelon','airplane','bird'],items:[['آم',['ا','ب'],0],['بکری',['پ','ب'],1],['پتنگ',['پ','ت'],0],['تربوز',['ٹ','ت'],1],['جہاز',['ج','چ'],0],['چڑیا',['ج','چ'],1]]},
   CH('۲۔ کتنے نقطے ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['ب',1],['ت',2],['ث',3],['ح',0]],DT)),
  pg('جانچ: ا سے خ (۲)|Topic Test: Alif to Khay (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check matching letters to words and tracing.',
   MA('۳۔ حرف کو لفظ سے ملائیں۔ (۴ نمبر)',['ب','ٹ','چ','خ'],['بطخ','ٹماٹر','چاند','خرگوش']),
   FP('۴۔ پہلا حرف لکھیں۔ (۴ نمبر)',[['butterfly','{{ت}}تلی'],['egg','{{ا}}نڈا'],['top-hat','{{ٹ}}وپی'],['running-shoe','{{ج}}وتا']],2),
   CH('۵۔ نقطہ اوپر ہے یا نیچے؟ (۲ نمبر)',[['ت',0],['ب',1]],UP),
   HOW),
  pg('الفاظ کی تختی: ا سے خ|Word Mat: Alif to Khay','یہ تختی سامنے رکھیں۔ حرف پر انگلی رکھیں اور لفظ بولیں۔','Know a word for each letter from ا to خ and where the dots go.',
   CN(['mango','duck','kite','butterfly'],'ا سے آم، ب سے بطخ، پ سے پتنگ، ت سے تتلی۔','حرف اور لفظ'),
   CN(['tomato','airplane','bird','rabbit'],'ٹ سے ٹماٹر، ج سے جہاز، چ سے چڑیا، خ سے خرگوش۔','اور حروف'),
   NO('<span style="font-size:26px"><b>ا</b> آم · <b>ب</b> بطخ · <b>پ</b> پتنگ · <b>ت</b> تتلی · <b>ٹ</b> ٹماٹر<br><b>ث</b> ثمر · <b>ج</b> جہاز · <b>چ</b> چڑیا · <b>ح</b> حلوہ · <b>خ</b> خرگوش</span>'),
   NO('<b>نقطے</b><br>ب: ایک نقطہ نیچے · پ: تین نقطے نیچے · ت: دو نقطے اوپر · ث: تین نقطے اوپر<br>ج: ایک نقطہ نیچے · چ: تین نقطے نیچے · ح: کوئی نقطہ نہیں · خ: ایک نقطہ اوپر'),
   BK(['ا','ب','پ','ت','ٹ','ث','ج','چ','ح','خ']))]);

 /* ---- Topic 3: حروف د سے ی ---- */
 mo(7,'د ذ ر ز',
  CP('تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔',[['door','دروازہ',0],['glass-of-milk','دودھ',0],['bread','روٹی',1],['giraffe','زرافہ',2],['bear','ریچھ',1]],['د','ر','ز']));
 mo(8,'س ش ک گ',
  CP('تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔',[['red-apple','سیب',0],['lion','شیر',1],['dog','کتا',2],['cow','گائے',3]],['س','ش','ک','گ']));
 mo(9,'م ن و ی',
  CP('تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔',[['fish','مچھلی',0],['nose','ناک',1],['chicken','مرغی',0],['potable-water','نل',1]],['م','ن']));
 addPages(S,'حروف د سے ی',[
  pg('آسان مشق ★: د سے ی|Letters Daal to Yay Warm-up ★','بڑے کے ساتھ حرف کا نام بولیں۔ پھر لکھیں۔','Trace and say د س م and match them to pictures, with help.',
   TR('الف۔ حروف پر لکھیں اور نام بولیں۔',['د','س','م'],5),
   CP('ب۔ کیا یہ لفظ س سے شروع ہوتا ہے؟ دائرہ لگائیں۔',[['red-apple','سیب',0],['dog','کتا',1],['snake','سانپ',0]],HN),
   MA('ج۔ حرف کو لفظ سے ملائیں۔',['د','س','م'],['دودھ','سیب','مچھلی'])),
  pg('مشکل مشق ★★★: د سے ی|Letters Daal to Yay Challenge ★★★','غور سے دیکھیں۔ نقطہ ہی فرق بتاتا ہے۔','Tell look-alike letters apart, spot the odd one out and find first letters.',
   CH('الف۔ الگ حرف پر دائرہ لگائیں۔',[['',['د','ذ','د'],1],['',['ر','ر','ز'],2],['',['س','ش','س'],1],['',['ک','گ','ک'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['ذ پر ایک نقطہ ہے۔',0],['ر پر ایک نقطہ ہے۔',1],['ش پر تین نقطے ہیں۔',0]],SG),
   FP('ج۔ پہلا حرف لکھیں۔',[['giraffe','{{ز}}رافہ'],['lion','{{ش}}یر'],['cow','{{گ}}ائے'],['nose','{{ن}}اک']],2)),
  pg('جانچ: د سے ی (۱)|Topic Test: Daal to Yay (1)','بڑے لفظ پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check first letters and dots for د to ی.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   {t:'choice',h:'۱۔ تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔ (۶ نمبر)',img:['door','bread','red-apple','lion','dog','fish'],items:[['دروازہ',['د','ذ'],0],['روٹی',['ز','ر'],1],['سیب',['س','ش'],0],['شیر',['س','ش'],1],['کتا',['ک','گ'],0],['مچھلی',['ن','م'],1]]},
   CH('۲۔ نقطہ ہے یا نہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['ذ',0],['ر',1],['ن',0],['م',1]],HN)),
  pg('جانچ: د سے ی (۲)|Topic Test: Daal to Yay (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check matching letters to words and tracing.',
   MA('۳۔ حرف کو لفظ سے ملائیں۔ (۴ نمبر)',['ز','گ','م','ن'],['زرافہ','گائے','مرغی','ناک']),
   FP('۴۔ پہلا حرف لکھیں۔ (۴ نمبر)',[['red-heart','{{د}}ل'],['bear','{{ر}}یچھ'],['sun','{{س}}ورج'],['carrot','{{گ}}اجر']],2),
   CH('۵۔ نقطہ ہے یا نہیں؟ (۲ نمبر)',[['ز',0],['د',1]],HN),
   HOW),
  pg('الفاظ کی تختی: د سے ی|Word Mat: Daal to Yay','یہ تختی سامنے رکھیں۔ حرف پر انگلی رکھیں اور لفظ بولیں۔','Know a word for each letter from د to ی and the look-alike pairs.',
   CN(['door','bread','giraffe','red-apple'],'د سے دروازہ، ر سے روٹی، ز سے زرافہ، س سے سیب۔','حرف اور لفظ'),
   CN(['lion','dog','cow','fish'],'ش سے شیر، ک سے کتا، گ سے گائے، م سے مچھلی۔','اور حروف'),
   NO('<span style="font-size:26px"><b>د</b> دودھ · <b>ذ</b> ذائقہ · <b>ر</b> روٹی · <b>ز</b> زرافہ · <b>س</b> سیب · <b>ش</b> شیر<br><b>ک</b> کتا · <b>گ</b> گائے · <b>م</b> مچھلی · <b>ن</b> ناک · <b>و</b> وردی · <b>ی</b> یاد</span>'),
   NO('<b>ملتے جلتے حروف</b><br>د اور ذ: ذ پر ایک نقطہ · ر اور ز: ز پر ایک نقطہ · س اور ش: ش پر تین نقطے<br>ک اور گ: گ پر ایک لکیر زیادہ · ن پر ایک نقطہ، م پر کوئی نقطہ نہیں'),
   BK(['د','ذ','ر','ز','س','ش','ک','گ','م','ن','و','ی']))]);

 /* ---- Topic 4: حروف اور تصویریں ---- */
 mo(10,'پہلا حرف',
  CP('تصویر دیکھیں۔ پہلے حرف پر دائرہ لگائیں۔',[['grapes','انگور',0],['cat','بلی',1],['pencil','پنسل',2],['star','تارا',3]],['ا','ب','پ','ت']));
 mo(11,'ملائیں',
  CP('تصویر کا نام اور حرف ٹھیک ہیں؟ دائرہ لگائیں۔',[['books','کتاب: ک',0],['cow','گائے: ج',1],['airplane','جہاز: ج',0],['bird','چڑیا: د',1],['door','دروازہ: د',0],['fish','مچھلی: ن',1]],SG));
 mo(12,'لکھیں',
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['duck','{{ب}}طخ'],['kite','{{پ}}تنگ'],['butterfly','{{ت}}تلی'],['egg','{{ا}}نڈا']],2));
 addPages(S,'حروف اور تصویریں',[
  pg('آسان مشق ★: حروف اور تصویریں|Letters and Pictures Warm-up ★','بڑے تصویر کا نام آہستہ بولیں۔ پہلی آواز پر زور دیں۔','Hear the first letter of picture words, with help.',
   CP('الف۔ کیا یہ لفظ ک سے شروع ہوتا ہے؟ دائرہ لگائیں۔',[['books','کتاب',0],['dog','کتا',0],['banana','کیلا',0],['cow','گائے',1]],HN),
   CP('ب۔ تصویر دیکھیں۔ پہلے حرف پر دائرہ لگائیں۔',[['mango','آم',0],['cat','بلی',1],['fish','مچھلی',2]],['ا','ب','م']),
   TR('ج۔ حروف پر لکھیں۔',['ک','م'],5)),
  pg('مشکل مشق ★★★: حروف اور تصویریں|Letters and Pictures Challenge ★★★','غور سے سنیں اور سوچیں۔','Find the odd one out by first letter and fix wrong letters.',
   CH('الف۔ کس کا پہلا حرف الگ ہے؟ دائرہ لگائیں۔',[['بکری، بطخ، شیر',['بکری','بطخ','شیر'],2],['سیب، سورج، گائے',['سیب','سورج','گائے'],2],['کتا، کیلا، مچھلی',['کتا','کیلا','مچھلی'],2]]),
   CH('ب۔ صحیح یا غلط؟',[['چڑیا چ سے شروع ہوتا ہے۔',0],['ہاتھی ب سے شروع ہوتا ہے۔',1],['انار اور آم ا سے شروع ہوتے ہیں۔',0],['تتلی پ سے شروع ہوتا ہے۔',1]],SG),
   F('ج۔ ایسا لفظ بولیں یا لکھیں جو اس حرف سے شروع ہو۔',['ب: {{بطخ}}','س: {{سیب}}','م: {{مچھلی}}','ک: {{کتا}}'],2,1)),
  pg('جانچ: حروف اور تصویریں (۱)|Topic Test: Letters and Pictures (1)','بڑے تصویر کا نام بولیں اور ۲۰ میں سے نمبر دیں۔','Check hearing first letters of picture words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   {t:'choice',h:'۱۔ تصویر دیکھیں۔ پہلے حرف پر دائرہ لگائیں۔ (۶ نمبر)',img:['grapes','pencil','star','sun','cow','chicken'],items:[['انگور',['ا','ب'],0],['پنسل',['ت','پ'],1],['تارا',['ت','ٹ'],0],['سورج',['ش','س'],1],['گائے',['گ','ک'],0],['مرغی',['ن','م'],1]]},
   CP('۲۔ تصویر کا نام اور حرف ٹھیک ہیں؟ (۴ نمبر)',[['kite','پتنگ: پ',0],['lion','شیر: س',1],['bear','ریچھ: ر',0],['horse','گھوڑا: ک',1]],SG)),
  pg('جانچ: حروف اور تصویریں (۲)|Topic Test: Letters and Pictures (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check matching and writing first letters.',
   MA('۳۔ حرف کو تصویر کے نام سے ملائیں۔ (۴ نمبر)',['ج','چ','د','ز'],['جہاز','چابی','دروازہ','زرافہ']),
   FP('۴۔ پہلا حرف لکھیں۔ (۴ نمبر)',[['goat','{{ب}}کری'],['dog','{{ک}}تا'],['snake','{{س}}انپ'],['nose','{{ن}}اک']],2),
   DR('۵۔ ب سے شروع ہونے والی ایک چیز کی تصویر بنائیں۔ (۲ نمبر)',110),
   HOW),
  pg('الفاظ کی تختی: حروف اور تصویریں|Word Mat: Letters and Pictures','یہ تختی سامنے رکھیں۔ تصویر کا نام بولیں اور پہلا حرف بتائیں۔','Know picture words for many Urdu letters.',
   CN(['grapes','goat','pencil','star'],'انگور ا سے، بکری ب سے، پنسل پ سے، تارا ت سے۔','پہلا حرف'),
   CN(['airplane','key','door','snake'],'جہاز ج سے، چابی چ سے، دروازہ د سے، سانپ س سے۔','اور تصویریں'),
   CN(['lion','banana','horse','chicken'],'شیر ش سے، کیلا ک سے، گھوڑا گ سے، مرغی م سے۔','اور تصویریں'),
   NO('<b>پہلا حرف کیسے ڈھونڈیں؟</b><br>لفظ آہستہ بولیں: بـــ ـلی۔ جو آواز سب سے پہلے آئے، وہی پہلا حرف ہے۔'),
   BK(['تصویر','لفظ','حرف','پہلا حرف','آواز']),
   DR('گھر کی ایک چیز کی تصویر بنائیں اور اس کا پہلا حرف لکھیں۔',110))]);
});

/* D42: Nursery Urdu topics 5 to 8 (رنگ اور گنتی، ننھی نظمیں، جسم کے حصے، پھل اور سبزیاں).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Original exercises; the two new rhymes are original. */
DEPTH.push(({addPages})=>{const S='nursery-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'];
 const COL=(c,w)=>`<span style="color:${c};font-size:30px">●</span> ${w}`;

 /* ---- Topic 5: رنگ اور گنتی ---- */
 mo(13,'رنگوں کے نام',
  CP('چیز کا رنگ کیا ہے؟ صحیح رنگ پر دائرہ لگائیں۔',[['red-apple','سیب',0],['banana','کیلا',1],['cucumber','کھیرا',2],['droplet','پانی کا قطرہ',3]],['سرخ','پیلا','سبز','نیلا']),
  CH('صحیح یا غلط؟',[['سیب سرخ ہوتا ہے۔',0],['کیلا نیلا ہوتا ہے۔',1]],SG));
 mo(14,'کیا رنگ ہے؟',
  CP('تصویر دیکھیں۔ صحیح رنگ پر دائرہ لگائیں۔',[['carrot','گاجر',0],['egg','انڈا',1],['bear','ریچھ',2]],['نارنجی','سفید','بھورا']),
  CH('صحیح یا غلط؟',[['گھاس سبز ہوتی ہے۔',0],['کوا سفید ہوتا ہے۔',1]],SG));
 mo(15,'گنتی',
  CT('گنیں اور لکھیں۔',[[3,'star'],[5,'heart'],[2,'circle'],[4,'square']]),
  BX('خالی خانے میں گنتی لکھیں۔',['۱|{{۲}}|۳|{{۴}}|۵','{{۱}}|۲|{{۳}}|۴|{{۵}}']),
  MA('گنتی کو لفظ سے ملائیں۔',['۱','۲','۳'],['ایک','دو','تین']));
 addPages(S,'رنگ اور گنتی',[
  pg('آسان مشق ★: رنگ اور گنتی|Colours and Counting Warm-up ★','بڑے کے ساتھ رنگ کا نام بولیں اور انگلی سے گنیں۔','Name red, yellow and green things and count to three, with help.',
   CP('الف۔ کیا یہ سرخ ہے؟ دائرہ لگائیں۔',[['red-apple','سیب',0],['tomato','ٹماٹر',0],['banana','کیلا',1],['red-heart','دل',0]],HN),
   CT('ب۔ گنیں اور لکھیں۔',[[1,'star'],[2,'heart'],[3,'circle'],[2,'square']]),
   CO('ج۔ رنگ بھریں: دائرہ پیلا، دل سرخ۔',[['circle','yellow'],['heart','red']])),
  pg('مشکل مشق ★★★: رنگ اور گنتی|Colours and Counting Challenge ★★★','غور سے سوچیں، پھر جواب دیں۔','Find the odd colour out, order numbers both ways and solve tiny counting problems.',
   CH('الف۔ کس کا رنگ الگ ہے؟ دائرہ لگائیں۔',[['سیب، ٹماٹر، کیلا',['سیب','ٹماٹر','کیلا'],2],['پتا، گھاس، دودھ',['پتا','گھاس','دودھ'],2],['آسمان، سمندر، کوا',['آسمان','سمندر','کوا'],2]]),
   BX('ب۔ الٹی گنتی۔ خالی خانے بھریں۔',['۵|{{۴}}|۳|{{۲}}|۱']),
   CH('ج۔ صحیح یا غلط؟',[['۳ کے بعد ۴ آتا ہے۔',0],['۵ سے پہلے ۲ آتا ہے۔',1],['۱ سب سے چھوٹا ہے۔',0]],SG),
   WP('د۔ سوچیں اور لکھیں۔',['میرے پاس ۲ سرخ اور ۱ نیلا غبارہ ہے۔ کل غبارے: {{۳}}','ٹوکری میں ۴ پیلے کیلے ہیں۔ ایک کھا لیا۔ باقی کیلے: {{۳}}'])),
  pg('جانچ: رنگ اور گنتی (۱)|Topic Test: Colours and Counting (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check colour names and counting to five.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CP('۱۔ چیز کا رنگ کیا ہے؟ دائرہ لگائیں۔ (۶ نمبر)',[['red-apple','سیب',0],['banana','کیلا',1],['leafy-green','پالک',2],['carrot','گاجر',3],['tomato','ٹماٹر',0],['sun','سورج',1]],['سرخ','پیلا','سبز','نارنجی']),
   CT('۲۔ گنیں اور لکھیں۔ (۴ نمبر)',[[4,'star'],[2,'heart'],[5,'circle'],[3,'square']])),
  pg('جانچ: رنگ اور گنتی (۲)|Topic Test: Colours and Counting (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check number words, number order and colouring.',
   MA('۳۔ گنتی کو لفظ سے ملائیں۔ (۴ نمبر)',['۲','۳','۴','۵'],['دو','تین','چار','پانچ']),
   BX('۴۔ خالی خانے بھریں۔ (۴ نمبر)',['۱|{{۲}}|۳|{{۴}}|۵','۵|{{۴}}|۳|{{۲}}|۱']),
   CO('۵۔ رنگ بھریں: ستارہ پیلا، مربع نیلا۔ (۲ نمبر)',[['star','yellow'],['square','blue']]),
   HOW),
  pg('الفاظ کی تختی: رنگ اور گنتی|Word Mat: Colours and Counting','یہ تختی سامنے رکھیں۔ رنگ پر انگلی رکھیں اور نام بولیں۔','Know ten colour names and the numbers one to five in Urdu.',
   CN(['red-apple','banana','leafy-green','droplet'],'سیب سرخ، کیلا پیلا، پالک سبز، پانی نیلا۔','رنگ'),
   NO('<span style="font-size:24px">'+[['#E53935','سرخ'],['#FDD835','پیلا'],['#43A047','سبز'],['#1E88E5','نیلا'],['#FB8C00','نارنجی']].map(c=>COL(...c)).join(' &nbsp; ')+'<br>'+[['#EC407A','گلابی'],['#8E24AA','جامنی'],['#795548','بھورا'],['#212121','کالا'],['#BDBDBD','سفید']].map(c=>COL(...c)).join(' &nbsp; ')+'</span>'),
   NO('<span style="font-size:26px"><b>۱</b> ایک · <b>۲</b> دو · <b>۳</b> تین · <b>۴</b> چار · <b>۵</b> پانچ</span><br>گنتے وقت ہر چیز کو ایک بار چھوئیں اور ایک نمبر بولیں۔'),
   CT('گنیں اور بولیں۔',[[1,'heart'],[3,'star']]),
   BK(['رنگ','سرخ','پیلا','سبز','نیلا','گنتی','ایک','دو','تین','چار','پانچ']))]);

 /* ---- Topic 6: ننھی نظمیں ---- */
 const CHIRIYA='ننھی چڑیا آئی ہے\nدانہ چگنے آئی ہے\nچوں چوں گانا گاتی ہے\nپھر اڑ کر گھر جاتی ہے';
 mo(16,'مچھلی جل کی رانی',
  CH('نظم کے بارے میں اور سوال۔ صحیح جواب پر دائرہ لگائیں۔',[['مچھلی کس کی رانی ہے؟',['جل کی','جنگل کی'],0],['مچھلی کا جیون کیا ہے؟',['پانی','ہوا'],0],['باہر نکالو تو مچھلی...',['مر جائے گی','ناچے گی'],0]]),
  F('نظم کی لائن مکمل کریں۔',['مچھلی جل کی {{رانی}} ہے','جیون اس کا {{پانی}} ہے'],1,1),BK(['رانی','پانی']));
 mo(17,'ہم آواز',
  CH('کیا یہ لفظ ملتے جلتے ہیں؟',[['ناک، خاک',0],['گول، ڈھول',0],['مور، شور',0],['بلی، سیب',1]],HN),
  CH('کون سا لفظ ملتا جلتا ہے؟ دائرہ لگائیں۔',[['رات',['بات','مور'],0],['گول',['آم','ڈھول'],1]]));
 mo(18,'تصویر بنائیں',
  CP('کون پانی میں رہتا ہے؟ دائرہ لگائیں۔',[['fish','مچھلی',0],['spouting-whale','وہیل',0],['cat','بلی',1],['cow','گائے',1]],HN));
 addPages(S,'ننھی نظمیں',[
  pg('آسان مشق ★: ننھی نظمیں|Little Rhymes Warm-up ★','بڑے نظم پڑھیں۔ بچہ ساتھ ساتھ بولے اور تالی بجائے۔','Say a short new rhyme and hear simple rhyming words, with help.',
   PA(CHIRIYA),
   CP('الف۔ نظم میں کون آیا؟ دائرہ لگائیں۔',[['bird','چڑیا',0],['cat','بلی',1],['dog','کتا',1]],HN),
   CH('ب۔ کیا یہ لفظ ملتے جلتے ہیں؟',[['چڑیا، گڑیا',0],['آم، شام',0],['بلی، کتاب',1]],HN)),
  pg('مشکل مشق ★★★: ننھی نظمیں|Little Rhymes Challenge ★★★','غور سے سنیں۔ لفظ کا آخری حصہ بولیں۔','Find rhyming words, spot the odd one out and finish rhyme lines.',
   CH('الف۔ کون سا لفظ ملتا جلتا ہے؟',[['گانا',['کھانا','مور'],0],['گڑیا',['گاجر','چڑیا'],1],['شام',['بلی','کام'],1]]),
   CH('ب۔ کون سا لفظ نہیں ملتا؟ دائرہ لگائیں۔',[['ناک، خاک، گائے',['ناک','خاک','گائے'],2],['رانی، پانی، سیب',['رانی','پانی','سیب'],2],['مور، چور، کیلا',['مور','چور','کیلا'],2]]),
   F('ج۔ نظم کی لائن مکمل کریں۔',['ٹن ٹن ٹن گھنٹی {{بولی}}','ہم نے اپنی کاپی {{کھولی}}'],1,1),BK(['بولی','کھولی'])),
  pg('جانچ: ننھی نظمیں (۱)|Topic Test: Little Rhymes (1)','بڑے نظم اور سوال پڑھ کر سنائیں اور ۱۴ میں سے نمبر دیں۔','Check listening to a rhyme and hearing rhyming words.',
   SC('۱۴','۶','۷','۱۰','۱۱','۱۴'),
   PA(CHIRIYA),
   CH('۱۔ نظم کے بارے میں صحیح جواب پر دائرہ لگائیں۔ (۴ نمبر)',[['چڑیا کیا چگنے آئی؟',['دانہ','روٹی'],0],['چڑیا کیسے بولتی ہے؟',['چوں چوں','میاؤں'],0],['پھر چڑیا کہاں جاتی ہے؟',['اسکول','گھر'],1],['چڑیا کیسی ہے؟',['ننھی','موٹی'],0]]),
   CH('۲۔ صحیح یا غلط؟ (۲ نمبر)',[['چڑیا نے گانا گایا۔',0],['چڑیا تالاب میں تیری۔',1]],SG)),
  pg('جانچ: ننھی نظمیں (۲)|Topic Test: Little Rhymes (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check matching rhyming pairs and finishing rhyme lines.',
   MA('۳۔ ملتے جلتے لفظ ملائیں۔ (۴ نمبر)',['رانی','مور','گول','ناک'],['پانی','چور','ڈھول','خاک']),
   CH('۴۔ کیا یہ لفظ ملتے جلتے ہیں؟ (۴ نمبر)',[['گاتی، جاتی',0],['چاند، مور',1],['گول، ڈھول',0],['ناک، سیب',1]],HN),
   HOW),
  pg('الفاظ کی تختی: ننھی نظمیں|Word Mat: Little Rhymes','یہ تختی سامنے رکھیں۔ ملتے جلتے لفظ مل کر بولیں۔','Know what rhyming words are and say pairs of them.',
   NO('<b>ہم آواز لفظ کیا ہیں؟</b><br>جن لفظوں کا آخر ایک جیسا بولا جائے، وہ ہم آواز ہیں: رانی، پانی۔ نظموں میں ایسے لفظ لائنوں کے آخر میں آتے ہیں۔'),
   NO('<span style="font-size:26px">رانی، پانی · گول، ڈھول · ناک، خاک · مور، چور<br>رات، بات · آم، شام · گانا، کھانا · چڑیا، گڑیا</span>'),
   CN(['fish','bird','bell'],'مچھلی جل کی رانی۔ ننھی چڑیا گانا گاتی۔ گھنٹی ٹن ٹن بولی۔','ہماری نظمیں'),
   BK(['نظم','لائن','ہم آواز','تالی','گانا']),
   DR('اپنی پسند کی نظم کی تصویر بنائیں۔',130))]);

 /* ---- Topic 7: جسم کے حصے ---- */
 mo(19,'جسم کے حصے',
  CP('یہ کام ہم کس سے کرتے ہیں؟ دائرہ لگائیں۔',[['open-book','کتاب دیکھنا',0],['musical-note','گانا سننا',1],['blossom','پھول سونگھنا',2],['soccer-ball','گیند کو ٹھوکر',3]],['آنکھ','کان','ناک','پاؤں']),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['eye','{{آ}}نکھ'],['ear','{{ک}}ان'],['nose','{{ن}}اک'],['tooth','{{د}}انت']],4));
 mo(20,'کتنے ہیں؟',
  FP('تصویر دیکھیں۔ گن کر لکھیں۔',[['hand-with-fingers-splayed','ایک ہاتھ کی انگلیاں: {{۵}}'],['footprints','پاؤں: {{۲}}'],['tongue','زبان: {{۱}}']],1),
  CH('صحیح جواب پر دائرہ لگائیں۔',[['ہمارے کتنے پاؤں ہیں؟',['دو','چار'],0],['ہمارا منہ ایک ہے یا دو؟',['ایک','دو'],0],['ہماری کتنی آنکھیں ہیں؟',['تین','دو'],1]]));
 mo(21,'تصویر بنائیں',
  CH('صحیح یا غلط؟',[['ہم آنکھ سے سنتے ہیں۔',1],['ہم ناک سے سونگھتے ہیں۔',0],['ہم پاؤں سے چلتے ہیں۔',0],['ہم کان سے کھاتے ہیں۔',1]],SG));
 addPages(S,'جسم کے حصے',[
  pg('آسان مشق ★: جسم کے حصے|Body Parts Warm-up ★','بڑے کے ساتھ ہر حصے کو چھوئیں اور نام بولیں۔','Point to and name eye, ear, nose and hand, with help.',
   CN(['eye','ear','nose','hand-with-fingers-splayed'],'آنکھ، کان، ناک، ہاتھ۔ ہر ایک کو چھوئیں اور نام بولیں۔','جسم کے حصے'),
   {t:'choice',h:'الف۔ تصویر کا صحیح نام چنیں۔',img:['eye','ear','nose','hand-with-fingers-splayed'],items:[['',['آنکھ','کان'],0],['',['ناک','کان'],1],['',['ناک','ہاتھ'],0],['',['آنکھ','ہاتھ'],1]]},
   TR('ب۔ حروف پر لکھیں: آنکھ کا آ، کان کا ک، ناک کا ن۔',['آ','ک','ن'],5)),
  pg('مشکل مشق ★★★: جسم کے حصے|Body Parts Challenge ★★★','سوچ کر جواب دیں۔ مشکل ہو تو اپنے جسم کو چھو کر دیکھیں۔','Spot the odd one out, finish sentences about the senses and count body parts.',
   CH('الف۔ کون جسم کا حصہ نہیں؟ دائرہ لگائیں۔',[['آنکھ، کان، سیب',['آنکھ','کان','سیب'],2],['ہاتھ، کتاب، پاؤں',['ہاتھ','کتاب','پاؤں'],1],['گاجر، ناک، منہ',['گاجر','ناک','منہ'],0]]),
   F('ب۔ خالی جگہ پُر کریں۔',['ہم {{آنکھ}} سے دیکھتے ہیں۔','ہم {{کان}} سے سنتے ہیں۔','ہم {{ناک}} سے سونگھتے ہیں۔','ہم {{زبان}} سے چکھتے ہیں۔'],1,1),BK(['ناک','زبان','آنکھ','کان']),
   WP('ج۔ سوچیں اور لکھیں۔',['دو بچوں کی کل آنکھیں: {{۴}}','دو ہاتھوں کی کل انگلیاں: {{۱۰}}'])),
  pg('جانچ: جسم کے حصے (۱)|Topic Test: Body Parts (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check naming body parts and what we do with them.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   {t:'choice',h:'۱۔ تصویر کا صحیح نام چنیں۔ (۶ نمبر)',img:['eye','ear','nose','hand-with-fingers-splayed','footprints','tongue'],items:[['',['آنکھ','ناک'],0],['',['ہاتھ','کان'],1],['',['ناک','منہ'],0],['',['پاؤں','ہاتھ'],1],['',['پاؤں','کان'],0],['',['دانت','زبان'],1]]},
   CH('۲۔ صحیح یا غلط؟ (۴ نمبر)',[['ہم کان سے سنتے ہیں۔',0],['ہم ہاتھ سے سونگھتے ہیں۔',1],['ہم آنکھ سے دیکھتے ہیں۔',0],['ہم ناک سے چلتے ہیں۔',1]],SG)),
  pg('جانچ: جسم کے حصے (۲)|Topic Test: Body Parts (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check matching parts to jobs and counting body parts.',
   MA('۳۔ حصے کو اس کے کام سے ملائیں۔ (۴ نمبر)',['آنکھ','کان','ناک','پاؤں'],['دیکھنا','سننا','سونگھنا','چلنا']),
   FP('۴۔ گن کر لکھیں۔ (۴ نمبر)',[['eye','آنکھیں: {{۲}}'],['nose','ناک: {{۱}}'],['hand-with-fingers-splayed','ایک ہاتھ کی انگلیاں: {{۵}}'],['footprints','پاؤں: {{۲}}']],2),
   DR('۵۔ ایک چہرہ بنائیں: دو آنکھیں، ایک ناک اور ایک منہ۔ (۲ نمبر)',120),
   HOW),
  pg('الفاظ کی تختی: جسم کے حصے|Word Mat: Body Parts','یہ تختی سامنے رکھیں۔ حصے کو چھوئیں اور نام بولیں۔','Know the Urdu names of body parts and the five senses.',
   CN(['eye','ear','nose','tongue'],'آنکھ سے دیکھنا، کان سے سننا، ناک سے سونگھنا، زبان سے چکھنا۔','حواس'),
   CN(['hand-with-fingers-splayed','footprints','tooth'],'ہاتھ سے پکڑنا اور چھونا، پاؤں سے چلنا، دانت سے چبانا۔','اور حصے'),
   NO('<span style="font-size:26px">سر · بال · آنکھ · کان · ناک · منہ · دانت · زبان<br>گردن · ہاتھ · انگلی · پیٹ · ٹانگ · پاؤں</span>'),
   NO('<b>گنتی</b>: آنکھیں ۲ · کان ۲ · ناک ۱ · منہ ۱ · ہاتھ ۲ · ایک ہاتھ کی انگلیاں ۵ · پاؤں ۲'),
   BK(['جسم','آنکھ','کان','ناک','منہ','ہاتھ','پاؤں','دیکھنا','سننا']),
   DR('اپنا چہرہ بنائیں۔ آنکھ، ناک اور کان پر انگلی رکھ کر نام بولیں۔',110))]);

 /* ---- Topic 8: پھل اور سبزیاں ---- */
 mo(22,'پھل یا سبزی',
  CP('تصویر دیکھیں۔ پھل یا سبزی پر دائرہ لگائیں۔',[['grapes','انگور',0],['onion','پیاز',1],['watermelon','تربوز',0],['cucumber','کھیرا',1]],['پھل','سبزی']));
 mo(23,'رنگ ملائیں',
  CP('اس کا رنگ کیا ہے؟ دائرہ لگائیں۔',[['carrot','گاجر',0],['tomato','ٹماٹر',1],['cucumber','کھیرا',2],['banana','کیلا',3]],['نارنجی','سرخ','سبز','پیلا']),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['carrot','{{گ}}اجر'],['onion','{{پ}}یاز'],['grapes','{{ا}}نگور'],['watermelon','{{ت}}ربوز']],2));
 mo(24,'پسندیدہ پھل',
  CP('کیا یہ پھل ہے؟ دائرہ لگائیں۔',[['cherries','چیری',0],['potato','آلو',1],['tangerine','کینو',0],['onion','پیاز',1]],HN));
 addPages(S,'پھل اور سبزیاں',[
  pg('آسان مشق ★: پھل اور سبزیاں|Fruits and Vegetables Warm-up ★','بڑے کے ساتھ تصویر کا نام بولیں۔ ہو سکے تو اصلی پھل دکھائیں۔','Name common fruits and vegetables and tell a fruit, with help.',
   CN(['mango','banana','carrot','potato'],'آم اور کیلا پھل ہیں۔ گاجر اور آلو سبزیاں ہیں۔','پھل اور سبزی'),
   CP('الف۔ کیا یہ پھل ہے؟ دائرہ لگائیں۔',[['mango','آم',0],['banana','کیلا',0],['carrot','گاجر',1],['red-apple','سیب',0]],HN),
   MA('ب۔ تصویر کے نام کو رنگ سے ملائیں۔',['کیلا','گاجر','سیب'],['پیلا','نارنجی','سرخ'])),
  pg('مشکل مشق ★★★: پھل اور سبزیاں|Fruits and Vegetables Challenge ★★★','سوچ کر جواب دیں۔','Find the odd one out, decide true or false and solve fruit problems.',
   CH('الف۔ کون الگ ہے؟ دائرہ لگائیں۔',[['آم، کیلا، آلو',['آم','کیلا','آلو'],2],['گاجر، انگور، پیاز',['گاجر','انگور','پیاز'],1],['سیب، کھیرا، تربوز',['سیب','کھیرا','تربوز'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['کیلا پیلا ہوتا ہے۔',0],['آلو ایک پھل ہے۔',1],['گاجر زمین کے اندر اگتی ہے۔',0],['تربوز اندر سے سرخ ہوتا ہے۔',0]],SG),
   WP('ج۔ سوچیں اور لکھیں۔',['ٹوکری میں ۳ آم اور ۲ کیلے ہیں۔ کل پھل: {{۵}}','پلیٹ میں ۴ سیب تھے۔ ۱ کھا لیا۔ باقی سیب: {{۳}}'])),
  pg('جانچ: پھل اور سبزیاں (۱)|Topic Test: Fruits and Vegetables (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check sorting fruits and vegetables and naming their colours.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CP('۱۔ پھل یا سبزی؟ دائرہ لگائیں۔ (۶ نمبر)',[['mango','آم',0],['potato','آلو',1],['grapes','انگور',0],['carrot','گاجر',1],['watermelon','تربوز',0],['onion','پیاز',1]],['پھل','سبزی']),
   CP('۲۔ رنگ پر دائرہ لگائیں۔ (۴ نمبر)',[['banana','کیلا',0],['tomato','ٹماٹر',1],['cucumber','کھیرا',2],['carrot','گاجر',3]],['پیلا','سرخ','سبز','نارنجی'])),
  pg('جانچ: پھل اور سبزیاں (۲)|Topic Test: Fruits and Vegetables (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check first letters of fruit and vegetable names and sorting words.',
   FP('۳۔ پہلا حرف لکھیں۔ (۴ نمبر)',[['mango','{{آ}}م'],['carrot','{{گ}}اجر'],['red-apple','{{س}}یب'],['potato','{{آ}}لو']],2),
   SO('۴۔ لفظوں کو صحیح خانے میں لکھیں۔ (۴ نمبر)',['پھل','سبزی'],['کیلا','مٹر','انگور','بھنڈی'],[0,1,0,1]),
   DR('۵۔ ایک پھل اور ایک سبزی کی تصویر بنائیں۔ (۲ نمبر)',95),
   HOW),
  pg('الفاظ کی تختی: پھل اور سبزیاں|Word Mat: Fruits and Vegetables','یہ تختی سامنے رکھیں۔ تصویر کا نام بولیں اور بتائیں: پھل یا سبزی؟','Know Urdu names of common fruits and vegetables.',
   CN(['mango','banana','red-apple','grapes','watermelon'],'آم، کیلا، سیب، انگور، تربوز۔','پھل'),
   CN(['carrot','potato','onion','tomato','cucumber'],'گاجر، آلو، پیاز، ٹماٹر، کھیرا۔','سبزیاں'),
   NO('<b>یاد رکھیں</b><br>پھل اکثر میٹھے ہوتے ہیں اور کچے بھی کھائے جاتے ہیں۔ بہت سی سبزیاں پکا کر کھائی جاتی ہیں۔ دونوں ہمیں صحت مند رکھتے ہیں۔'),
   NO('<span style="font-size:24px">کیلا پیلا · سیب سرخ · گاجر نارنجی · کھیرا سبز · بینگن جامنی</span>'),
   BK(['پھل','سبزی','آم','کیلا','سیب','انگور','گاجر','آلو','پیاز','ٹماٹر']),
   DR('اپنی پسند کا ایک پھل اور ایک سبزی بنائیں۔',100))]);
});

/* D43: Nursery Urdu topics 9 to 12 (جانوروں کے نام، گنتی ۶ سے ۱۰، نقطے والے حروف، دو حروف جوڑنا).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='nursery-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'],PJ=['پالتو','جنگلی'],DOTS=['ایک','دو','تین'],UD=['اوپر','نیچے'];
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});

 /* ---- Topic 9: جانوروں کے نام ---- */
 mo(25,'جانور پہچانیں',
  NAMES('تصویر دیکھیں۔ جانور کا صحیح نام چنیں۔',['lion','elephant','horse','goat'],[[['ہاتھی','شیر'],1],[['ہاتھی','گھوڑا'],0],[['بکری','گھوڑا'],1],[['بکری','بلی'],0]]),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['cat','{{ب}}لی'],['dog','{{ک}}تا'],['cow','{{گ}}ائے'],['lion','{{ش}}یر']],4));
 mo(26,'گھر کا یا جنگل کا',
  CP('پالتو یا جنگلی؟ دائرہ لگائیں۔',[['cow','گائے',0],['giraffe','زرافہ',1],['goat','بکری',0],['bear','ریچھ',1]],PJ),
  CH('صحیح یا غلط؟',[['شیر جنگل میں رہتا ہے۔',0],['ہاتھی گھر میں رہتا ہے۔',1]],SG));
 mo(27,'تصویر بنائیں',
  CH('یہ جانور کیا کھاتا ہے؟ دائرہ لگائیں۔',[['گائے',['گھاس','پتھر'],0],['خرگوش',['جوتا','گاجر'],1],['بندر',['کیلا','کتاب'],0],['چڑیا',['چائے','دانہ'],1]]));
 addPages(S,'جانوروں کے نام',[
  pg('آسان مشق ★: جانوروں کے نام|Animal Names Warm-up ★','بڑے کے ساتھ تصویر کا نام اور آواز بولیں۔','Name four farm animals and their sounds, with help.',
   CN(['cat','dog','cow','chicken'],'بلی، کتا، گائے، مرغی۔ تصویر پر انگلی رکھیں اور نام بولیں۔','جانور'),
   NAMES('الف۔ تصویر کا صحیح نام چنیں۔',['cat','dog','cow','chicken'],[[['بلی','گائے'],0],[['مرغی','کتا'],1],[['گائے','بلی'],0],[['کتا','مرغی'],1]]),
   MA('ب۔ جانور کو آواز سے ملائیں۔',['بلی','کتا','مرغا'],['میاؤں','بھوں بھوں','ککڑوں کوں'])),
  pg('مشکل مشق ★★★: جانوروں کے نام|Animal Names Challenge ★★★','غور سے سوچیں، پھر جواب دیں۔','Find the odd animal out, judge animal facts and solve tiny animal problems.',
   CH('الف۔ کون الگ ہے؟ دائرہ لگائیں۔',[['طوطا، الو، گائے',['طوطا','الو','گائے'],2],['گائے، بکری، شیر',['گائے','بکری','شیر'],2],['مچھلی، مینڈک، گھوڑا',['مچھلی','مینڈک','گھوڑا'],2]]),
   CH('ب۔ صحیح یا غلط؟',[['مرغی انڈا دیتی ہے۔',0],['مچھلی درخت پر چڑھتی ہے۔',1],['اونٹ ریگستان میں رہتا ہے۔',0],['ہاتھی کی سونڈ ہوتی ہے۔',0]],SG),
   WP('ج۔ سوچیں اور لکھیں۔',['ایک گائے کی ٹانگیں: {{۴}}','۲ بلیاں اور ۱ کتا۔ کل جانور: {{۳}}'])),
  pg('جانچ: جانوروں کے نام (۱)|Topic Test: Animal Names (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check naming animals and sorting pet and wild animals.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   NAMES('۱۔ تصویر کا صحیح نام چنیں۔ (۴ نمبر)',['parrot','fish','camel','rabbit'],[[['کوا','طوطا'],1],[['مینڈک','مچھلی'],1],[['اونٹ','گائے'],0],[['چوہا','خرگوش'],1]]),
   CP('۲۔ پالتو یا جنگلی؟ دائرہ لگائیں۔ (۴ نمبر)',[['dog','کتا',0],['lion','شیر',1],['goat','بکری',0],['giraffe','زرافہ',1]],PJ)),
  pg('جانچ: جانوروں کے نام (۲)|Topic Test: Animal Names (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check animal sounds and first letters of animal names.',
   MA('۳۔ جانور کو آواز سے ملائیں۔ (۴ نمبر)',['بلی','کتا','بکری','چڑیا'],['میاؤں','بھوں بھوں','میں میں','چوں چوں']),
   FP('۴۔ پہلا حرف لکھیں۔ (۴ نمبر)',[['lion','{{ش}}یر'],['elephant','{{ہ}}اتھی'],['fish','{{م}}چھلی'],['horse','{{گ}}ھوڑا']],2),
   DR('۵۔ ایک پالتو جانور کی تصویر بنائیں۔ (۲ نمبر)',110),
   HOW),
  pg('الفاظ کی تختی: جانوروں کے نام|Word Mat: Animal Names','یہ تختی سامنے رکھیں۔ تصویر کا نام اور آواز بولیں۔','Know Urdu names of pet and wild animals and some animal sounds.',
   CN(['cat','dog','cow','goat','horse','chicken'],'بلی، کتا، گائے، بکری، گھوڑا، مرغی۔','پالتو جانور'),
   CN(['lion','elephant','bear','giraffe','crocodile'],'شیر، ہاتھی، ریچھ، زرافہ، مگرمچھ۔','جنگلی جانور'),
   NO('<b>آوازیں</b><br><span style="font-size:24px">بلی: میاؤں · کتا: بھوں بھوں · بکری: میں میں · مرغا: ککڑوں کوں · چڑیا: چوں چوں</span>'),
   NO('<b>یاد رکھیں</b><br>پالتو جانور ہمارے گھر یا کھیت میں رہتے ہیں۔ جنگلی جانور جنگل میں رہتے ہیں۔'),
   BK(['جانور','پالتو','جنگلی','بلی','کتا','گائے','بکری','شیر','ہاتھی','آواز']),
   DR('اپنا پسندیدہ جانور بنائیں اور اس کی آواز بولیں۔',110))]);

 /* ---- Topic 10: گنتی ۶ سے ۱۰ ---- */
 mo(28,'گنتی لکھیں',
  MA('گنتی کو لفظ سے ملائیں۔',['۶','۷','۸','۹','۱۰'],['چھ','سات','آٹھ','نو','دس']),
  CT('گنیں اور لکھیں۔',[[6,'heart'],[9,'star']]),
  CH('صحیح یا غلط؟',[['سات = ۷',0],['نو = ۶',1]],SG));
 mo(29,'ترتیب',
  BX('خالی خانے بھریں۔',['{{۶}}|۷|{{۸}}|۹|{{۱۰}}','۵|{{۶}}|۷|{{۸}}|۹']),
  BX('الٹی گنتی۔ خالی خانے بھریں۔',['۱۰|{{۹}}|۸|{{۷}}|۶']),
  CH('کون بڑا ہے؟ دائرہ لگائیں۔',[['',['۶','۹'],1],['',['۱۰','۷'],0],['',['۸','۵'],0],['',['۶','۷'],1]]));
 mo(30,'گنیں',
  CT('اور گنیں اور لکھیں۔',[[9,'tri'],[6,'heart'],[8,'star'],[10,'circle']]),
  WP('سوچیں اور لکھیں۔',['ایک ہاتھ میں ۵ انگلیاں ہیں۔ دونوں ہاتھوں میں: {{۱۰}}','میرے پاس ۶ ٹافیاں تھیں۔ امی نے ۱ اور دی۔ اب ٹافیاں: {{۷}}']));
 addPages(S,'گنتی ۶ سے ۱۰',[
  pg('آسان مشق ★: گنتی ۶ سے ۱۰|Counting 6 to 10 Warm-up ★','بڑے کے ساتھ انگلیوں پر گنیں: چھ، سات، آٹھ، نو، دس۔','Count and write six to ten, with help.',
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'ایک ہاتھ پر ۵ انگلیاں، دونوں ہاتھوں پر ۱۰۔ گنیں: چھ، سات، آٹھ، نو، دس۔','دس تک گنتی'),
   CT('الف۔ گنیں اور لکھیں۔',[[6,'star'],[7,'heart'],[6,'circle'],[8,'square']]),
   BX('ب۔ خالی خانے بھریں۔',['۶|{{۷}}|۸|{{۹}}|۱۰']),
   TR('ج۔ گنتی پر لکھیں۔',['۶','۷'],4)),
  pg('مشکل مشق ★★★: گنتی ۶ سے ۱۰|Counting 6 to 10 Challenge ★★★','غور سے سوچیں، پھر جواب دیں۔','Order numbers both ways, find the smallest and solve tiny counting problems.',
   CH('الف۔ سب سے چھوٹا کون؟ دائرہ لگائیں۔',[['',['۶','۹','۷'],0],['',['۱۰','۸','۹'],1],['',['۹','۱۰','۷'],2]]),
   CH('ب۔ صحیح یا غلط؟',[['۸ کے بعد ۹ آتا ہے۔',0],['۱۰ سے پہلے ۷ آتا ہے۔',1]],SG),
   BX('ج۔ الٹی گنتی۔ خالی خانے بھریں۔',['۱۰|{{۹}}|{{۸}}|۷|{{۶}}']),
   WP('د۔ سوچیں اور لکھیں۔',['۸ چوزے ہیں۔ ۱ اور آ گیا۔ کل چوزے: {{۹}}','۱۰ غبارے تھے۔ ۱ پھٹ گیا۔ باقی غبارے: {{۹}}'])),
  pg('جانچ: گنتی ۶ سے ۱۰ (۱)|Topic Test: Counting 6 to 10 (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check counting objects and number words six to ten.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CT('۱۔ گنیں اور لکھیں۔ (۴ نمبر)',[[7,'star'],[9,'heart'],[6,'circle'],[10,'square']]),
   MA('۲۔ گنتی کو لفظ سے ملائیں۔ (۵ نمبر)',['۶','۷','۸','۹','۱۰'],['چھ','سات','آٹھ','نو','دس']),
   WP('۳۔ سوچیں اور لکھیں۔ (۱ نمبر)',['ایک ہاتھ میں ۵ انگلیاں ہیں۔ دونوں ہاتھوں میں: {{۱۰}}'])),
  pg('جانچ: گنتی ۶ سے ۱۰ (۲)|Topic Test: Counting 6 to 10 (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check number order and comparing numbers.',
   BX('۴۔ خالی خانے بھریں۔ (۵ نمبر)',['۵|{{۶}}|۷|{{۸}}|۹|۱۰','۱۰|{{۹}}|۸|{{۷}}|{{۶}}']),
   CH('۵۔ کون بڑا ہے؟ دائرہ لگائیں۔ (۴ نمبر)',[['',['۷','۹'],1],['',['۱۰','۶'],0],['',['۸','۷'],0],['',['۶','۸'],1]]),
   DR('۶۔ سات ستارے بنائیں۔ (۱ نمبر)',100),
   HOW),
  pg('الفاظ کی تختی: گنتی ۶ سے ۱۰|Word Mat: Counting 6 to 10','یہ تختی سامنے رکھیں۔ گنتی پر انگلی رکھیں اور بولیں۔','Know the Urdu numbers and number words six to ten.',
   NO('<span style="font-size:30px"><b>۶</b> چھ · <b>۷</b> سات · <b>۸</b> آٹھ · <b>۹</b> نو · <b>۱۰</b> دس</span>'),
   NO('<b>ایک سے دس</b><br><span style="font-size:28px">۱ · ۲ · ۳ · ۴ · ۵ · ۶ · ۷ · ۸ · ۹ · ۱۰</span>'),
   NO('<b>اردو اور انگریزی گنتی</b><br><span style="font-size:24px">۶ = 6 · ۷ = 7 · ۸ = 8 · ۹ = 9 · ۱۰ = 10</span>'),
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'دونوں ہاتھوں پر دس انگلیاں ہیں۔ گنتے وقت ہر انگلی ایک بار چھوئیں۔','دس انگلیاں'),
   CT('گنیں اور بولیں۔',[[6,'star'],[10,'heart']]),
   BK(['گنتی','چھ','سات','آٹھ','نو','دس','بڑا','چھوٹا']))]);

 /* ---- Topic 11: نقطے والے حروف ---- */
 mo(31,'ایک نقطہ',
  CH('کیا اس حرف پر ایک نقطہ ہے؟',[['ن',0],['ت',1],['ف',0],['پ',1]],HN));
 mo(32,'دو نقطے',
  NO('ت کے اوپر دو نقطے ہیں۔ ق کے اوپر بھی دو نقطے ہیں۔'),
  CH('کس حرف پر دو نقطے ہیں؟ دائرہ لگائیں۔',[['',['ت','ب'],0],['',['ن','ق'],1],['',['ت','ث'],0],['',['ف','ق'],1]]));
 mo(33,'تین نقطے',
  CH('کس حرف پر تین نقطے ہیں؟ دائرہ لگائیں۔',[['',['پ','ب'],0],['',['ت','ث'],1],['',['چ','ج'],0],['',['س','ش'],1]]),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['kite','{{پ}}تنگ'],['bird','{{چ}}ڑیا'],['lion','{{ش}}یر']],3));
 mo(34,'نقطے گنیں',
  CH('اور گنیں۔ کتنے نقطے ہیں؟',[['ش',2],['ج',0],['ف',0],['چ',2]],DOTS));
 mo(35,'اوپر یا نیچے؟',
  CH('نقطے اوپر ہیں یا نیچے؟',[['ق',0],['ث',0],['چ',1],['ش',0],['خ',0]],UD));
 mo(36,'ب پ ت ث',
  MA('نقطوں کو حرف سے ملائیں۔',['نیچے ایک نقطہ','اوپر دو نقطے','نیچے تین نقطے','اوپر تین نقطے'],['ب','ت','پ','ث']),
  CH('ج چ ح خ: صحیح حرف چنیں۔',[['نیچے ایک نقطہ',['ج','چ'],0],['اوپر ایک نقطہ',['ح','خ'],1]]));
 mo(37,'پہلا حرف',
  FP('اور تصویریں۔ پہلا حرف لکھیں۔',[['duck','{{ب}}طخ'],['rabbit','{{خ}}رگوش'],['ship','{{ج}}ہاز'],['onion','{{پ}}یاز']],2),BK(['ب','خ','ج','پ']),
  CH('پہلے حرف پر کتنے نقطے ہیں؟',[['تتلی',1],['پتنگ',2]],DOTS));
 mo(38,'نقطے والا حرف',
  CH('اور جوڑیاں: نقطے والے حرف پر دائرہ لگائیں۔',[['',['ط','ظ'],1],['',['ف','ک'],0],['',['ل','ن'],1],['',['ق','م'],0]]));
 mo(39,'نقطے والے حروف ڈھونڈیں',
  {t:'circ',h:'اور ڈھونڈیں۔ نقطے والے حروف پر دائرہ لگائیں۔',items:['ف','ک','ث','ل','چ','و','ز','ح','پ','ہ','خ','ع'],correct:['ف','ث','چ','ز','پ','خ']},
  {t:'circ',h:'ایک بار اور ڈھونڈیں۔',items:['ق','د','ذ','ص','ض','ر','غ','ش','م','ن','ط','س'],correct:['ق','ذ','ض','غ','ش','ن']},
  TR('نقطے والے حرف پر لکھیں۔',['غ'],5));
 mo(40,'میرا حرف',
  CH('صحیح یا غلط؟',[['ب کے نیچے ایک نقطہ ہے۔',0],['ت کے نیچے دو نقطے ہیں۔',1],['پ کے نیچے تین نقطے ہیں۔',0],['ن کے اوپر ایک نقطہ ہے۔',0]],SG));
 addPages(S,'نقطے والے حروف',[
  pg('آسان مشق ★: نقطے والے حروف|Letters with Dots Warm-up ★','بڑے کے ساتھ نقطے گنیں اور بتائیں: اوپر یا نیچے؟','Count the dots on ب ت پ ن and say where they go, with help.',
   CN(['star'],'ب کے نیچے ایک نقطہ۔ ت کے اوپر دو نقطے۔ پ کے نیچے تین نقطے۔ نقطے گنیں اور بولیں۔','نقطے گنیں'),
   CH('الف۔ کتنے نقطے ہیں؟',[['ب',0],['ت',1],['پ',2],['ن',0]],DOTS),
   CH('ب۔ نقطہ اوپر ہے یا نیچے؟',[['ن',0],['ب',1],['ت',0],['پ',1]],UD)),
  pg('مشکل مشق ★★★: نقطے والے حروف|Letters with Dots Challenge ★★★','غور سے سوچیں۔ نقطے بدلیں تو حرف بدل جاتا ہے۔','Change letters by adding dots, find the odd letter out and add up dots.',
   CH('الف۔ نقطے لگائیں تو کون سا حرف بنے گا؟',[['ب کے نیچے دو اور نقطے',['پ','ث'],0],['ت کے اوپر ایک اور نقطہ',['ث','ن'],0],['ح کے اوپر ایک نقطہ',['ج','خ'],1],['س کے اوپر تین نقطے',['ش','ص'],0]]),
   CH('ب۔ کون الگ ہے؟ دائرہ لگائیں۔',[['ب، ن، ت',['ب','ن','ت'],2],['پ، چ، ب',['پ','چ','ب'],2],['ا، د، ش',['ا','د','ش'],2]]),
   WP('ج۔ نقطے جمع کریں۔',['ب اور ت کے کل نقطے: {{۳}}','پ اور ث کے کل نقطے: {{۶}}'])),
  pg('جانچ: نقطے والے حروف (۱)|Topic Test: Letters with Dots (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check counting dots and saying whether they go above or below.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ کتنے نقطے ہیں؟ (۴ نمبر)',[['ب',0],['ت',1],['ث',2],['چ',2]],DOTS),
   CH('۲۔ نقطے اوپر ہیں یا نیچے؟ (۴ نمبر)',[['پ',1],['ش',0],['ج',1],['ف',0]],UD)),
  pg('جانچ: نقطے والے حروف (۲)|Topic Test: Letters with Dots (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check finding dotted letters and telling ب پ ت ث apart.',
   {t:'circ',h:'۳۔ نقطے والے حروف پر دائرہ لگائیں۔ (۶ نمبر)',items:['ب','ا','ت','د','ن','ر','خ','م','ش','ل','ف','س'],correct:['ب','ت','ن','خ','ش','ف']},
   MA('۴۔ نقطوں کو حرف سے ملائیں۔ (۴ نمبر)',['نیچے ایک نقطہ','اوپر دو نقطے','نیچے تین نقطے','اوپر تین نقطے'],['ب','ت','پ','ث']),
   CH('۵۔ صحیح یا غلط؟ (۲ نمبر)',[['ن کے اوپر ایک نقطہ ہے۔',0],['ق کے نیچے دو نقطے ہیں۔',1]],SG),
   HOW),
  pg('الفاظ کی تختی: نقطے والے حروف|Word Mat: Letters with Dots','یہ تختی سامنے رکھیں۔ حرف پر انگلی رکھیں اور نقطے گنیں۔','Know which Urdu letters have one, two or three dots, and where the dots go.',
   NO('<b>ایک نقطہ</b><br><span style="font-size:30px">ب · ج · خ · ذ · ز · ض · ظ · غ · ف · ن</span>'),
   NO('<b>دو نقطے</b><br><span style="font-size:30px">ت · ق</span>'),
   NO('<b>تین نقطے</b><br><span style="font-size:30px">پ · ث · چ · ژ · ش</span>'),
   NO('<b>نقطے کہاں ہیں؟</b><br>نیچے: ب · پ · ج · چ &nbsp;&nbsp; اوپر: ت · ث · ن · ش · خ · ف'),
   CN(['star'],'ب پ ت ث کی شکل ایک جیسی ہے۔ صرف نقطے بدلتے ہیں۔ لکھتے وقت نقطے آخر میں لگائیں۔','ایک شکل، کئی حروف'),
   BK(['نقطہ','نقطے','اوپر','نیچے','ایک','دو','تین','حرف']))]);

 /* ---- Topic 12: دو حروف جوڑنا ---- */
 mo(41,'حروف ملائیں',
  F('اور جوڑیں۔',['س + ا = {{سا}}','ک + ا = {{کا}}','ن + ا = {{نا}}','ل + ا = {{لا}}'],2,1),
  CH('صحیح جوڑ چنیں۔',[['ب + ا',['با','اب'],0],['ک + ا',['اک','کا'],1],['م + ا',['ما','ام'],0]]));
 mo(42,'لکھیں',
  TR('اور لکھیں۔',['سا','کا'],4));
 mo(43,'اور جوڑیں',
  F('حروف جوڑ کر لفظ لکھیں۔',['ت + م = {{تم}}','ہ + م = {{ہم}}','س + ب = {{سب}}','د + ن = {{دن}}'],2,1),
  FP('تصویر دیکھیں۔ حروف جوڑ کر لکھیں۔',[['red-heart','د + ل = {{دل}}'],['rose','گ + ل = {{گل}}'],['bus','ب + س = {{بس}}'],['feather','پ + ر = {{پر}}']],2),
  CH('کون سا جوڑ صحیح ہے؟',[['ت + م',['تم','مت'],0],['ہ + م',['مہ','ہم'],1],['ک + ب',['کب','بک'],0]]));
 mo(44,'لفظ توڑیں',
  F('اور توڑیں۔',['دل = {{د}} + ل','کم = ک + {{م}}','ہم = {{ہ}} + م','پل = پ + {{ل}}','چل = {{چ}} + ل','دن = د + {{ن}}'],2,1),
  FP('تصویر دیکھیں۔ دونوں حروف لکھیں۔',[['rose','گل = {{گ}} + {{ل}}'],['bus','بس = {{ب}} + {{س}}'],['red-heart','دل = {{د}} + {{ل}}'],['bridge-at-night','پل = {{پ}} + {{ل}}']],2),
  CH('پہلا حرف کون سا ہے؟',[['تم',['ت','م'],0],['سب',['ب','س'],1]]));
 mo(45,'کون نہیں ملتا؟',
  CH('اور دیکھیں۔ جو حرف آگے نہیں ملتا اس پر دائرہ لگائیں۔',[['',['ر','ن'],0],['',['ج','و'],1]]),
  TR('آگے نہ ملنے والے حروف پر لکھیں۔',['د ر و'],3));
 mo(46,'لکھیں',
  TR('اور لکھیں۔',['تم','ہم'],4));
 mo(47,'تصویر والے لفظ',
  NAMES('تصویر کا صحیح لفظ چنیں۔',['red-heart','rose','bus','feather'],[[['دل','گل'],0],[['بس','گل'],1],[['بس','پر'],0],[['دل','پر'],1]]),
  FP('آخری حرف لکھیں۔',[['red-heart','د{{ل}}'],['bus','ب{{س}}'],['rose','گ{{ل}}'],['feather','پ{{ر}}']],4),
  FP('پہلا حرف لکھیں۔',[['feather','{{پ}}ر'],['bridge-at-night','{{پ}}ل']],2));
 mo(48,'جوڑی ملائیں',
  MA('اور ملائیں۔',['س + ب','ہ + م','پ + ل','د + ن'],['سب','ہم','پل','دن']),
  F('جوڑ کر لکھیں۔',['ا + ب = {{اب}}','ج + ب = {{جب}}','ک + م = {{کم}}','ت + ب = {{تب}}','ک + ل = {{کل}}','س + ن = {{سن}}'],3,1));
 mo(49,'کتنے حروف؟',
  CH('اور گنیں۔ کتنے حروف ہیں؟',[['کان',1],['تم',0],['بلی',1],['پل',0],['ناک',1]],['دو','تین']));
 mo(50,'میرا لفظ',
  F('لفظ مکمل کریں۔',['د{{ل}}','ب{{س}}','{{ت}}م','{{ہ}}م'],4,1),BK(['ل','س','ت','ہ']));
 addPages(S,'دو حروف جوڑنا',[
  pg('آسان مشق ★: دو حروف جوڑنا|Joining Two Letters Warm-up ★','بڑے کے ساتھ حروف بولیں، پھر جوڑ کر پڑھیں۔','Join a letter with ا and read short joined sounds, with help.',
   CN(['handshake'],'ب + ا = با۔ م + ا = ما۔ جب حروف ملتے ہیں تو پہلا حرف چھوٹا ہو جاتا ہے۔','حروف جوڑنا'),
   F('الف۔ حروف جوڑیں۔',['ب + ا = {{با}}','م + ا = {{ما}}','ک + ا = {{کا}}','ن + ا = {{نا}}'],2,1),
   TR('ب۔ جڑے ہوئے حروف پر لکھیں۔',['با','ما','کا'],4),
   FP('ج۔ تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['red-heart','{{د}}ل'],['bus','{{ب}}س']],2)),
  pg('مشکل مشق ★★★: دو حروف جوڑنا|Joining Two Letters Challenge ★★★','غور سے دیکھیں۔ حروف کی ترتیب بدلے تو لفظ بدل جاتا ہے۔','Notice letter order, know which letters join forward and break words apart.',
   CH('الف۔ کون سا جوڑ صحیح ہے؟',[['ب + س',['بس','سب'],0],['س + ب',['بس','سب'],1],['ک + ب',['کب','بک'],0],['م + ہ',['ہم','مہ'],1]]),
   CH('ب۔ کیا یہ حرف آگے والے حرف سے ملتا ہے؟',[['ب',0],['د',1],['ک',0],['ر',1]],HN),
   F('ج۔ لفظ توڑیں۔',['اب = {{ا}} + {{ب}}','تب = {{ت}} + {{ب}}','جب = {{ج}} + {{ب}}'],3,1)),
  pg('جانچ: دو حروف جوڑنا (۱)|Topic Test: Joining Two Letters (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check joining two letters and knowing letters that do not join forward.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   F('۱۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',['ب + س = {{بس}}','د + ل = {{دل}}','ت + م = {{تم}}','ک + ب = {{کب}}'],2,1),
   CH('۲۔ جو حرف آگے نہیں ملتا اس پر دائرہ لگائیں۔ (۴ نمبر)',[['',['د','ب'],0],['',['ک','ر'],1],['',['و','م'],0],['',['ت','ز'],1]]),
   CH('۳۔ کتنے حروف ہیں؟ (۲ نمبر)',[['دل',0],['مور',1]],['دو','تین'])),
  pg('جانچ: دو حروف جوڑنا (۲)|Topic Test: Joining Two Letters (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check reading picture words, breaking words apart and counting letters.',
   FP('۴۔ تصویر دیکھیں۔ لفظ لکھیں۔ (۴ نمبر)',[['red-heart','{{دل}}'],['rose','{{گل}}'],['bus','{{بس}}'],['feather','{{پر}}']],4),BK(['دل','گل','بس','پر']),
   F('۵۔ لفظ توڑیں۔ (۴ نمبر)',['دن = {{د}} + ن','پل = پ + {{ل}}','کم = {{ک}} + م','چل = چ + {{ل}}'],2,1),
   DR('۶۔ دل یا گل کی تصویر بنائیں اور نیچے لفظ لکھیں۔ (۲ نمبر)',140),
   HOW),
  pg('الفاظ کی تختی: دو حروف جوڑنا|Word Mat: Joining Two Letters','یہ تختی سامنے رکھیں۔ جڑے ہوئے حروف اور لفظ پڑھیں۔','Know joined forms with ا, letters that do not join forward and two letter words.',
   CN(['handshake'],'حروف ملتے ہیں تو پہلا حرف چھوٹا ہو جاتا ہے: ب + ا = با۔','حروف جوڑنا'),
   NO('<span style="font-size:30px">با · تا · جا · سا · کا · لا · ما · نا</span>'),
   NO('<b>یہ حروف آگے نہیں ملتے</b><br><span style="font-size:30px">ا · د · ر · ز · و</span>'),
   CN(['red-heart','rose','bus','feather','bridge-at-night'],'دل، گل، بس، پر، پل۔','دو حرفی لفظ'),
   NO('<span style="font-size:26px">اب · سب · تب · کب · جب · تم · ہم · دن · کم · چل</span>'),
   BK(['حرف','جوڑنا','لفظ','دل','گل','بس','پر','پل']))]);
});

/* D44: Nursery Urdu topics 13 to 15 (تصویر والے دو حرفی الفاظ، سردی کے الفاظ، ننھی نظمیں: بارش اور دھوپ).
   Old pages topped up, plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='nursery-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں یا بتائیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'],SW=['سردی','گرمی'],RS=['بارش','دھوپ'];
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});

 /* ---- Topic 13: تصویر والے دو حرفی الفاظ ---- */
 mo(51,'تصویر اور لفظ',
  NAMES('تصویر دیکھیں۔ صحیح لفظ چنیں۔',['mango','fire','bathtub','feather'],[[['آم','آگ'],0],[['کپ','آگ'],1],[['ٹب','پر'],0],[['دو','پر'],1]]),
  F('حروف جوڑ کر لفظ لکھیں۔',['آ + م = {{آم}}','آ + گ = {{آگ}}'],2,1));
 mo(52,'لکھیں',
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['feather','{{پر}}'],['cup-with-straw','{{کپ}}'],['bathtub','{{ٹب}}'],['mango','{{آم}}']],4),BK(['پر','کپ','ٹب','آم']));
 mo(53,'پہلا حرف',
  FP('اور تصویریں۔ پہلا حرف لکھیں۔',[['red-heart','{{د}}ل'],['rose','{{گ}}ل'],['bus','{{ب}}س'],['bridge-at-night','{{پ}}ل']],2),BK(['د','گ','ب','پ']),
  CH('پہلا حرف کون سا ہے؟',[['آم',['آ','م'],0],['کپ',['پ','ک'],1]]));
 mo(54,'آخری حرف',
  FP('اور تصویریں۔ آخری حرف لکھیں۔',[['red-heart','د{{ل}}'],['bus','ب{{س}}'],['cup-with-straw','ک{{پ}}'],['bridge-at-night','پ{{ل}}']],2),BK(['ل','س','پ']),
  CH('آخری حرف کون سا ہے؟',[['آگ',['آ','گ'],1],['دو',['و','د'],0]]));
 mo(55,'صحیح لفظ',
  NAMES('اور تصویریں۔ صحیح لفظ پر دائرہ لگائیں۔',['bathtub','red-heart','rose','bus'],[[['ٹب','کپ'],0],[['پل','دل'],1],[['گل','آگ'],0],[['پر','بس'],1]]),
  CH('صحیح یا غلط؟',[['آم ایک پھل ہے۔',0],['آگ ٹھنڈی ہوتی ہے۔',1]],SG));
 mo(56,'حروف جوڑیں',
  F('اور جوڑیں۔',['آ + گ = {{آگ}}','د + و = {{دو}}','د + ل = {{دل}}','ب + س = {{بس}}'],2,1),
  FP('تصویر دیکھیں۔ حروف جوڑ کر لکھیں۔',[['rose','گ + ل = {{گل}}'],['bridge-at-night','پ + ل = {{پل}}'],['mango','آ + م = {{آم}}'],['cup-with-straw','ک + پ = {{کپ}}']],2),
  CH('کون سا جوڑ صحیح ہے؟',[['ک + پ',['کپ','پک'],0],['ٹ + ب',['بٹ','ٹب'],1],['پ + ر',['پر','رپ'],0]]));
 mo(57,'لفظ توڑیں',
  F('اور توڑیں۔',['آم = {{آ}} + م','ٹب = ٹ + {{ب}}','دل = {{د}} + ل','بس = ب + {{س}}'],2,1),
  FP('تصویر دیکھیں۔ دونوں حروف لکھیں۔',[['mango','آم = {{آ}} + {{م}}'],['feather','پر = {{پ}} + {{ر}}'],['bathtub','ٹب = {{ٹ}} + {{ب}}'],['cup-with-straw','کپ = {{ک}} + {{پ}}']],2),
  CH('دوسرا حرف کون سا ہے؟',[['آگ',['گ','آ'],0],['دو',['د','و'],1]]));
 mo(58,'آم ڈھونڈیں',
  {t:'circ',h:'ہر جگہ جہاں کپ لکھا ہے، دائرہ لگائیں۔',items:['کپ','پر','کپ','آم','ٹب','کپ','دو','آگ','کپ','پر'],correct:['کپ']},
  {t:'circ',h:'ہر جگہ جہاں پر لکھا ہے، دائرہ لگائیں۔',items:['پر','دو','آم','پر','کپ','پر','ٹب','پر','آگ','دو'],correct:['پر']},
  CH('کتنی بار؟ گنیں۔',[['اوپر کپ کتنی بار ہے؟',['۳','۴'],1],['اوپر پر کتنی بار ہے؟',['۴','۲'],0]]));
 mo(59,'یہ کیا ہے؟',
  FP('اور جملے پورے کریں۔',[['bathtub','یہ {{ٹب}} ہے۔'],['red-heart','یہ {{دل}} ہے۔'],['rose','یہ {{گل}} ہے۔'],['bus','یہ {{بس}} ہے۔']],2),BK(['ٹب','دل','گل','بس']),
  CH('صحیح جملہ چنیں۔',[['',['یہ آم ہے۔','آم یہ ہے۔'],0],['',['ہے کپ یہ۔','یہ کپ ہے۔'],1]]));
 mo(60,'میرا لفظ',
  MA('لفظ کو انگریزی سے ملائیں۔',['آم','آگ','کپ','پر'],['mango','fire','cup','feather']));
 addPages(S,'تصویر والے دو حرفی الفاظ',[
  pg('آسان مشق ★: تصویر والے دو حرفی الفاظ|Two Letter Picture Words Warm-up ★','بڑے کے ساتھ تصویر کا نام بولیں، پھر لفظ پر انگلی رکھ کر پڑھیں۔','Read and trace easy two letter picture words, with help.',
   CN(['mango','cup-with-straw','feather'],'آم، کپ، پر۔ ہر لفظ میں دو حروف ہیں۔ پہلے حرف بولیں، پھر لفظ۔','دو حروف، ایک لفظ'),
   NAMES('الف۔ تصویر کا صحیح لفظ چنیں۔',['mango','cup-with-straw','feather'],[[['آم','کپ'],0],[['پر','کپ'],1],[['پر','آم'],0]]),
   TR('ب۔ لفظوں پر لکھیں۔',['آم','کپ','پر'],4)),
  pg('مشکل مشق ★★★: تصویر والے دو حرفی الفاظ|Two Letter Picture Words Challenge ★★★','غور سے سوچیں۔ ایک حرف بدلیں تو لفظ بدل جاتا ہے۔','Change one letter to make a new word, find the odd word out and fix mistakes.',
   CH('الف۔ ایک حرف بدلیں۔ نیا لفظ کون سا بنا؟',[['آم کا م بدل کر گ',['آگ','آپ'],0],['دل کا د بدل کر گ',['گل','دو'],0],['پل کا ل بدل کر ر',['پر','پک'],0],['بس کا ب بدل کر س',['سب','سس'],1]]),
   CH('ب۔ کون الگ ہے؟ دائرہ لگائیں۔',[['آم، کپ، کوٹ',['آم','کپ','کوٹ'],2],['دل، گل، بارش',['دل','گل','بارش'],2],['پر، چھتری، ٹب',['پر','چھتری','ٹب'],1]]),
   CH('ج۔ صحیح یا غلط؟',[['آم میں دو حروف ہیں۔',0],['کپ کا پہلا حرف پ ہے۔',1],['ٹب کا آخری حرف ب ہے۔',0]],SG)),
  pg('جانچ: تصویر والے دو حرفی الفاظ (۱)|Topic Test: Two Letter Picture Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading picture words and hearing first and last letters.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   NAMES('۱۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['mango','fire','bathtub','feather'],[[['آم','آگ'],0],[['کپ','آگ'],1],[['ٹب','دل'],0],[['بس','پر'],1]]),
   FP('۲۔ پہلا حرف لکھیں۔ (۲ نمبر)',[['cup-with-straw','{{ک}}پ'],['red-heart','{{د}}ل']],2),
   FP('۳۔ آخری حرف لکھیں۔ (۲ نمبر)',[['fire','آ{{گ}}'],['bus','ب{{س}}']],2)),
  pg('جانچ: تصویر والے دو حرفی الفاظ (۲)|Topic Test: Two Letter Picture Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check joining and breaking two letter words and reading tiny sentences.',
   F('۴۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',['آ + م = {{آم}}','پ + ر = {{پر}}','ٹ + ب = {{ٹب}}','د + و = {{دو}}'],2,1),
   F('۵۔ لفظ توڑیں۔ (۴ نمبر)',['کپ = {{ک}} + پ','آگ = آ + {{گ}}','گل = {{گ}} + ل','پل = پ + {{ل}}'],2,1),
   FP('۶۔ جملہ پورا کریں۔ (۲ نمبر)',[['mango','یہ {{آم}} ہے۔'],['cup-with-straw','یہ {{کپ}} ہے۔']],2),
   DR('۷۔ ایک دو حرفی لفظ کی تصویر بنائیں اور لفظ لکھیں۔ (۲ نمبر)',100),
   HOW),
  pg('الفاظ کی تختی: تصویر والے دو حرفی الفاظ|Word Mat: Two Letter Picture Words','یہ تختی سامنے رکھیں۔ تصویر کا نام بولیں اور لفظ پڑھیں۔','Know common two letter Urdu words with pictures and the letters in them.',
   CN(['mango','fire','feather','cup-with-straw','bathtub'],'آم، آگ، پر، کپ، ٹب۔','تصویر والے لفظ'),
   CN(['red-heart','rose','bus','bridge-at-night'],'دل، گل، بس، پل۔','اور لفظ'),
   NO('<b>لفظ اور حروف</b><br><span style="font-size:24px">آم = آ + م · آگ = آ + گ · پر = پ + ر · کپ = ک + پ · ٹب = ٹ + ب · دو = د + و</span>'),
   NO('<b>یاد رکھیں</b><br>آ کے اوپر مد ہوتی ہے۔ آم اور آگ میں مد لگانا نہ بھولیں۔'),
   BK(['لفظ','حرف','پہلا','آخری','آم','آگ','پر','کپ','ٹب','دو']))]);

 /* ---- Topic 14: سردی کے الفاظ ---- */
 mo(61,'سردی آ گئی',
  NAMES('تصویر دیکھیں۔ صحیح لفظ چنیں۔',['snowflake','coat','scarf','gloves'],[[['برف','آگ'],0],[['کپ','کوٹ'],1],[['مفلر','چائے'],0],[['موزے','دستانے'],1]]));
 mo(62,'لکھیں',
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['billed-cap','{{ٹوپی}}'],['socks','{{موزے}}'],['hot-beverage','{{چائے}}'],['fire','{{آگ}}']],2),BK(['ٹوپی','موزے','چائے','آگ']));
 mo(63,'یہ کیا ہے؟',
  FP('اور جملے پورے کریں۔',[['scarf','یہ {{مفلر}} ہے۔'],['gloves','یہ {{دستانے}} ہیں۔'],['billed-cap','یہ {{ٹوپی}} ہے۔'],['peanuts','یہ {{مونگ پھلی}} ہے۔']],2),BK(['مفلر','دستانے','ٹوپی','مونگ پھلی']),
  MA('تصویر والے لفظ کو انگریزی سے ملائیں۔',['مفلر','دستانے','مونگ پھلی'],['scarf','gloves','peanuts']));
 mo(64,'پہلا حرف',
  FP('اور تصویریں۔ پہلا حرف لکھیں۔',[['billed-cap','{{ٹ}}وپی'],['hot-beverage','{{چ}}ائے'],['gloves','{{د}}ستانے'],['scarf','{{م}}فلر']],2),BK(['ٹ','چ','د','م']),
  CH('پہلا حرف کون سا ہے؟',[['برف',['ب','ر'],0],['کوٹ',['ٹ','ک'],1]]));
 mo(65,'صحیح لفظ',
  NAMES('اور تصویریں۔ صحیح لفظ پر دائرہ لگائیں۔',['socks','billed-cap','peanuts','tangerine'],[[['موزے','کوٹ'],0],[['آگ','ٹوپی'],1],[['مونگ پھلی','برف'],0],[['چائے','مالٹا'],1]]),
  CH('صحیح یا غلط؟',[['دستانے پاؤں میں پہنتے ہیں۔',1],['ٹوپی سر پر پہنتے ہیں۔',0]],SG));
 mo(66,'سردی یا گرمی؟',
  CH('یہ کب ہوتا ہے؟ دائرہ لگائیں۔',[['ہم پنکھا چلاتے ہیں۔',1],['ہم آگ کے پاس بیٹھتے ہیں۔',0]],SW),
  CP('اور تصویریں۔ سردی یا گرمی؟',[['snowman','برف کا آدمی',0],['sunglasses','دھوپ کا چشمہ',1]],SW));
 mo(67,'ملائیں',
  MA('اور ملائیں۔',['ٹوپی','موزے','دستانے','مفلر'],['cap','socks','gloves','scarf']),
  MA('چیز کو اس کے کام سے ملائیں۔',['کوٹ','دستانے','ٹوپی','موزے'],['جسم گرم رکھتا ہے','ہاتھ گرم رکھتے ہیں','سر گرم رکھتی ہے','پاؤں گرم رکھتے ہیں']));
 mo(68,'برف ڈھونڈیں',
  {t:'circ',h:'ہر جگہ جہاں کوٹ لکھا ہے، دائرہ لگائیں۔',items:['کوٹ','ٹوپی','کوٹ','برف','چائے','کوٹ','آگ','موزے','کوٹ','ٹوپی'],correct:['کوٹ']},
  {t:'circ',h:'ہر جگہ جہاں ٹوپی لکھا ہے، دائرہ لگائیں۔',items:['آگ','ٹوپی','موزے','ٹوپی','کوٹ','برف','ٹوپی','چائے','ٹوپی','آم'],correct:['ٹوپی']},
  CH('کتنی بار؟ گنیں۔',[['اوپر کوٹ کتنی بار ہے؟',['۴','۳'],0],['اوپر ٹوپی کتنی بار ہے؟',['۵','۴'],1]]));
 mo(69,'گنتی',
  WP('اور سوال۔ سنیں اور جواب لکھیں۔',['دادی نے ۲ مالٹے دیے، پھر ۲ اور۔ کل {{۴}} مالٹے۔','میز پر ۵ مونگ پھلیاں ہیں۔ بلال نے ۲ کھا لیں۔ باقی {{۳}} ہیں۔','ایک برف کا آدمی بنا، پھر ایک اور۔ کل {{۲}} برف کے آدمی۔']),
  CH('کون زیادہ ہے؟ دائرہ لگائیں۔',[['۳ ٹوپیاں یا ۵ ٹوپیاں',['۳','۵'],1],['۴ موزے یا ۲ موزے',['۴','۲'],0]]));
 mo(70,'میں سردی میں',
  CP('سردی میں کیا پہنیں؟ ہاں یا نہیں پر دائرہ لگائیں۔',[['coat','کوٹ',0],['sunglasses','دھوپ کا چشمہ',1],['gloves','دستانے',0],['scarf','مفلر',0]],HN));
 addPages(S,'سردی کے الفاظ',[
  pg('آسان مشق ★: سردی کے الفاظ|Winter Words Warm-up ★','بڑے کے ساتھ تصویر کا نام بولیں اور لفظ پر لکھیں۔','Name and trace easy winter words, with help.',
   CN(['coat','billed-cap','socks'],'کوٹ، ٹوپی، موزے۔ سردی میں ہم یہ گرم چیزیں پہنتے ہیں۔','گرم کپڑے'),
   NAMES('الف۔ تصویر کا صحیح لفظ چنیں۔',['coat','billed-cap','socks'],[[['کوٹ','ٹوپی'],0],[['موزے','ٹوپی'],1],[['موزے','کوٹ'],0]]),
   TR('ب۔ لفظوں پر لکھیں۔',['کوٹ','ٹوپی'],3)),
  pg('مشکل مشق ★★★: سردی کے الفاظ|Winter Words Challenge ★★★','غور سے سوچیں، پھر جواب دیں۔','Find the odd one out, spot a mistake and solve winter word problems.',
   CH('الف۔ کون الگ ہے؟ دائرہ لگائیں۔',[['کوٹ، مفلر، آئس کریم',['کوٹ','مفلر','آئس کریم'],2],['چائے، برف، تربوز',['چائے','برف','تربوز'],2],['ٹوپی، دستانے، پنکھا',['ٹوپی','دستانے','پنکھا'],2]]),
   CH('ب۔ غلطی ڈھونڈیں۔ کون سا جملہ غلط ہے؟',[['',['ہم ہاتھوں میں دستانے پہنتے ہیں۔','ہم پاؤں میں ٹوپی پہنتے ہیں۔'],1],['',['برف ٹھنڈی ہوتی ہے۔','چائے ٹھنڈی ہوتی ہے۔'],1]]),
   WP('ج۔ سوچیں اور لکھیں۔',['ایک بچے کے ۲ ہاتھ ہیں۔ ۲ بچوں کو دستانے چاہییں: {{۴}}','۳ بچے ہیں۔ ہر ایک کو ۱ ٹوپی۔ کل ٹوپیاں: {{۳}}'])),
  pg('جانچ: سردی کے الفاظ (۱)|Topic Test: Winter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check naming winter things and hearing first letters.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   NAMES('۱۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['snowflake','coat','gloves','hot-beverage'],[[['برف','آم'],0],[['کپ','کوٹ'],1],[['دستانے','موزے'],0],[['آگ','چائے'],1]]),
   FP('۲۔ پہلا حرف لکھیں۔ (۴ نمبر)',[['snowflake','{{ب}}رف'],['socks','{{م}}وزے'],['billed-cap','{{ٹ}}وپی'],['fire','{{آ}}گ']],2),BK(['ب','م','ٹ','آ'])),
  pg('جانچ: سردی کے الفاظ (۲)|Topic Test: Winter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check sorting winter and summer things and matching winter words.',
   CP('۳۔ سردی یا گرمی؟ دائرہ لگائیں۔ (۴ نمبر)',[['scarf','مفلر',0],['watermelon','تربوز',1],['snowman','برف کا آدمی',0],['soft-ice-cream','آئس کریم',1]],SW),
   MA('۴۔ اردو لفظ کو انگریزی سے ملائیں۔ (۴ نمبر)',['برف','کوٹ','چائے','موزے'],['snow','coat','tea','socks']),
   HOW),
  pg('الفاظ کی تختی: سردی کے الفاظ|Word Mat: Winter Words','یہ تختی سامنے رکھیں۔ تصویر کا نام بولیں اور لفظ پڑھیں۔','Know Urdu words for winter clothes, winter foods and winter weather.',
   CN(['coat','billed-cap','scarf','gloves','socks'],'کوٹ، ٹوپی، مفلر، دستانے، موزے۔','گرم کپڑے'),
   CN(['hot-beverage','peanuts','tangerine','carrot'],'چائے، مونگ پھلی، مالٹا، گاجر کا حلوہ۔','سردی کے کھانے'),
   CN(['snowflake','snowman','fog','fire'],'برف، برف کا آدمی، دھند، آگ۔','سردی کا موسم'),
   NO('<b>کون سی چیز کہاں؟</b><br>ٹوپی: سر پر · مفلر: گلے میں · دستانے: ہاتھوں میں · موزے: پاؤں میں'),
   BK(['سردی','ٹھنڈ','برف','کوٹ','ٹوپی','مفلر','دستانے','موزے','چائے','آگ']))]);

 /* ---- Topic 15: ننھی نظمیں: بارش اور دھوپ ---- */
 mo(71,'بارش کی نظم',
  CH('اور سوال۔ صحیح جواب پر دائرہ لگائیں۔',[['پانی کیسے گرتا ہے؟',['چھم چھم','ٹن ٹن'],0],['کون خوش ہیں؟',['بچے اور نانی','بلی اور کتا'],0]]),
  CH('صحیح یا غلط؟',[['بادل بارش لے کر آئے۔',0],['نظم میں برف گری۔',1]],SG));
 mo(72,'یہ کیا ہے؟',
  FP('اور جملے پورے کریں۔',[['cloud','یہ {{بادل}} ہے۔'],['umbrella-with-rain-drops','یہ {{چھتری}} ہے۔'],['sun','یہ {{سورج}} ہے۔'],['droplet','یہ {{بوند}} ہے۔']],2),BK(['بادل','چھتری','سورج','بوند']),
  NAMES('صحیح لفظ چنیں۔',['cloud','sun'],[[['بادل','سورج'],0],[['بارش','سورج'],1]]));
 mo(73,'لکھیں',
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['cloud','{{بادل}}'],['cloud-with-rain','{{بارش}}'],['droplet','{{پانی}}']],3),BK(['بادل','بارش','پانی']),
  CH('پہلا حرف کون سا ہے؟',[['بادل',['ب','د'],0],['پانی',['ن','پ'],1]]));
 mo(74,'دھوپ کی نظم',
  CH('اور سوال۔ صحیح جواب پر دائرہ لگائیں۔',[['کیا گیا؟',['اندھیرا','سورج'],0],['دھوپ کس کے من کو بھائی؟',['بچوں کے','بادلوں کے'],0]]),
  CH('صحیح یا غلط؟',[['سورج نکلا تو رات ہو گئی۔',1],['دھوپ گرم ہے۔',0]],SG));
 mo(75,'لکھیں',
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['sun','{{س}}ورج'],['cloud','{{ب}}ادل'],['umbrella-with-rain-drops','{{چ}}ھتری'],['droplet','{{ب}}وند']],2),BK(['س','ب','چ','ب']),
  CH('صحیح یا غلط؟',[['دھوپ ٹھنڈی ہوتی ہے۔',1]],SG));
 mo(76,'ہم آواز لفظ',
  CH('کیا یہ لفظ ہم آواز ہیں؟',[['پانی ۔ نانی',0],['بادل ۔ سورج',1],['سویرا ۔ اندھیرا',0],['آئی ۔ دھوپ',1]],HN));
 mo(77,'بارش یا دھوپ؟',
  CH('یہ کب ہوتا ہے؟ دائرہ لگائیں۔',[['ہم چھتری کھولتے ہیں۔',0],['کپڑے جلدی سوکھتے ہیں۔',1],['زمین گیلی ہو جاتی ہے۔',0],['ہم دھوپ کا چشمہ پہنتے ہیں۔',1]],RS));
 mo(78,'ملائیں',
  MA('اور ملائیں۔',['بوند','دھوپ','پانی','گرم'],['drop','sunshine','water','hot']),
  MA('تصویر والے لفظ کو اس کی بات سے ملائیں۔',['بادل','سورج','چھتری'],['اس سے بارش گرتی ہے','اس سے دھوپ آتی ہے','یہ ہمیں بارش سے بچاتی ہے']));
 mo(79,'گنتی',
  WP('اور سوال۔ سنیں اور جواب لکھیں۔',['۵ بچے بارش میں کھیل رہے تھے۔ ۲ گھر چلے گئے۔ اب {{۳}} بچے ہیں۔','امی نے ۲ چھتریاں خریدیں۔ ابو نے ۱ اور۔ کل {{۳}} چھتریاں۔','آسمان پر ۴ بادل تھے۔ ہوا ۱ کو لے گئی۔ اب {{۳}} بادل ہیں۔']),
  CH('کون زیادہ ہے؟ دائرہ لگائیں۔',[['۲ بادل یا ۴ بادل',['۲','۴'],1],['۵ بوندیں یا ۳ بوندیں',['۵','۳'],0]]));
 mo(80,'میری تصویر',
  F('لفظ چنیں اور جملہ پورا کریں۔',['آسمان پر {{بادل}} ہیں۔','{{سورج}} نکل آیا۔'],1,1),BK(['بادل','سورج']));
 addPages(S,'ننھی نظمیں: بارش اور دھوپ',[
  pg('آسان مشق ★: بارش اور دھوپ|Rain and Sun Warm-up ★','بڑے کے ساتھ نظم کی پہلی دو سطریں بولیں، پھر سوال کریں۔','Join in with the rain poem and name rain and sun words, with help.',
   PA('بادل آئے، بادل آئے\nساتھ میں بارش لے کر آئے'),
   CN(['cloud','cloud-with-rain','sun'],'بادل سے بارش گرتی ہے۔ سورج سے دھوپ آتی ہے۔','بارش اور دھوپ'),
   NAMES('الف۔ تصویر کا صحیح لفظ چنیں۔',['cloud','sun','umbrella-with-rain-drops'],[[['بادل','سورج'],0],[['چھتری','سورج'],1],[['چھتری','بادل'],0]]),
   TR('ب۔ لفظوں پر لکھیں۔',['بارش','دھوپ'],4)),
  pg('مشکل مشق ★★★: بارش اور دھوپ|Rain and Sun Challenge ★★★','غور سے سوچیں، پھر جواب دیں۔','Put events in order, find the odd word out and match rhyming words.',
   CH('الف۔ پہلے کیا ہوتا ہے؟ دائرہ لگائیں۔',[['',['بادل آتے ہیں','بارش گرتی ہے'],0],['',['سورج نکلتا ہے','سویرا ہوتا ہے'],0]]),
   CH('ب۔ کون الگ ہے؟ دائرہ لگائیں۔',[['بادل، بوند، سورج',['بادل','بوند','سورج'],2],['دھوپ، گرم، چھتری',['دھوپ','گرم','چھتری'],2]]),
   MA('ج۔ ہم آواز لفظ ملائیں۔',['پانی','سویرا','آئی'],['اندھیرا','بھائی','نانی']),
   CH('د۔ صحیح یا غلط؟',[['بارش کے بعد زمین گیلی ہو جاتی ہے۔',0],['رات کو سورج نکلتا ہے۔',1]],SG)),
  pg('جانچ: ننھی نظمیں (۱)|Topic Test: Rain and Sun Poems (1)','بڑے بارش کی نظم (صفحہ ۷۱) پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check understanding of the rain poem and naming rain and sun words.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   CH('۱۔ نظم سنیں۔ صحیح جواب چنیں۔ (۲ نمبر)',[['بادل کیا لائے؟',['بارش','دھوپ'],0],['کون خوش ہیں؟',['بچے اور نانی','بادل'],0]]),
   NAMES('۲۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['cloud','sun','droplet','umbrella-with-rain-drops'],[[['بادل','بارش'],0],[['چھتری','سورج'],1],[['بوند','دھوپ'],0],[['بادل','چھتری'],1]]),
   FP('۳۔ پہلا حرف لکھیں۔ (۳ نمبر)',[['sun','{{س}}ورج'],['cloud','{{ب}}ادل'],['umbrella-with-rain-drops','{{چ}}ھتری']],3)),
  pg('جانچ: ننھی نظمیں (۲)|Topic Test: Rain and Sun Poems (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check rhyming words and sorting rain and sun things.',
   F('۴۔ ہم آواز لفظ لکھیں۔ (۳ نمبر)',['پانی ۔ {{نانی}}','سویرا ۔ {{اندھیرا}}','آئی ۔ {{بھائی}}'],1,1),BK(['نانی','اندھیرا','بھائی']),
   CP('۵۔ بارش یا دھوپ؟ دائرہ لگائیں۔ (۴ نمبر)',[['umbrella-with-rain-drops','چھتری',0],['sunglasses','دھوپ کا چشمہ',1],['cloud-with-rain','کالے بادل',0],['sunflower','سورج مکھی',1]],RS),
   HOW),
  pg('الفاظ کی تختی: بارش اور دھوپ|Word Mat: Rain and Sun','یہ تختی سامنے رکھیں۔ تصویر کا نام بولیں اور لفظ پڑھیں۔','Know rain and sun words from the two poems and their rhyming pairs.',
   CN(['cloud','cloud-with-rain','droplet','umbrella-with-rain-drops'],'بادل، بارش، بوند، چھتری۔','بارش کے لفظ'),
   CN(['sun','sunrise','sunglasses','sunflower'],'سورج، سویرا، دھوپ کا چشمہ، سورج مکھی۔','دھوپ کے لفظ'),
   NO('<b>ہم آواز لفظ</b><br><span style="font-size:26px">پانی ۔ نانی · سویرا ۔ اندھیرا · آئی ۔ بھائی</span>'),
   NO('<b>آوازیں</b><br><span style="font-size:24px">ٹپ ٹپ بوندیں · چھم چھم پانی</span>'),
   CN(['rainbow'],'بارش کے بعد دھوپ نکلے تو کبھی آسمان پر رنگوں کی کمان بنتی ہے۔ اسے دھنک کہتے ہیں۔','دھنک'),
   BK(['بادل','بارش','بوند','پانی','چھتری','سورج','دھوپ','گرم','سویرا','اندھیرا']))]);
});

/* D73: Nursery General Knowledge topics 1 to 4 (My body; Colours; Animals; Fruits and vegetables).
   Same method as D21: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const FV=['fruit','vegetable'],FJ=['farm','jungle'];

 /* ---- Topic 1: My body ---- */
 mo(1,'My Five Senses',
  CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'We have five senses. We see with our eyes, hear with our ears, smell with our nose, taste with our tongue and touch with our hands and skin.','Our five senses'),
  CH('Listen. Which part helps? Circle.',[['I hear the bell.',['ears','nose'],0],['I see a kite.',['tongue','eyes'],1],['I smell a flower.',['nose','hands'],0],['I feel soft fur.',['ears','hands'],1]]));
 mo(2,'How Many?',
  CN(['eye','ear','nose','hand-with-fingers-splayed','footprints'],'Look at your body. Some parts come in twos: 2 eyes, 2 ears, 2 hands and 2 feet. Some parts we have only 1 of: 1 nose and 1 mouth.','One or two?'),
  CH('One or two? Circle.',[['nose',['1','2'],0],['legs',['1','2'],1],['mouth',['1','2'],0],['feet',['1','2'],1],['head',['1','2'],0],['arms',['1','2'],1]]),
  F('Count and write.',['fingers on two hands: {{10}}','toes on one foot: {{5}}'],2),
  DR('Draw your hand. Count the fingers.',100));
 mo(3,'Keeping Clean',
  CP('What do we use to keep clean? Circle yes or no.',[['soap','soap',0],['lollipop','lollipop',1]],YN),
  CY('Wash your hands. Say each step.',[['droplet','wet'],['soap','soap'],['bubbles','rub'],['hand-with-fingers-splayed','rinse and dry']]));
 addPages(S,'My body',[
  pg('My Body Warm-up ★','Start here if body words are new. Point to each part on yourself first.','Name the eyes, ears, nose, mouth, hands and feet with help.',
   CN(['eye','ear','nose'],'This is my eye. This is my ear. This is my nose.','Touch and say'),
   FP('A. Say the word. Trace the last letters.',[['eye','ey{{e}}'],['ear','ea{{r}}'],['nose','nos{{e}}'],['hand-with-fingers-splayed','han{{d}}']],2),
   MA('B. Draw a line from the part to what it does.',['eyes','ears','nose'],['hear','see','smell']),
   DR('C. Draw a face with 2 eyes, 1 nose and 1 mouth.',140)),
  pg('My Body Challenge ★★★','A grown-up reads each question. Think carefully.','Use the five senses, count body parts and choose good habits.',
   CH('A. True or false? Circle.',[['We hear with our nose.',1],['We have 2 eyes.',0],['We taste with our tongue.',0],['One hand has 4 fingers.',1],['We should brush our teeth at night.',0]],TF),
   CH('B. Which sense do we use most? Circle.',[['Eating a sweet mango',['taste','hear'],0],['Listening to a song',['touch','hear'],1],['Looking at a rainbow',['see','smell'],0],['Feeling a soft teddy',['taste','touch'],1]]),
   CH('C. Which one does not belong? Circle it.',[['',['eyes','ears','banana'],2],['',['soap','toothbrush','mud'],2],['',['hand','foot','kite'],2]]),
   F('D. Count and write.',['2 hands have {{10}} fingers.','2 eyes and 2 ears make {{4}}.'],1)),
  pg('Topic Test: My Body (1)','A grown-up reads each question and marks the test out of 20.','Check the five senses and counting body parts.',
   SC(20,10,16),
   CH('1. Which sense? Circle. (5 marks)',[['eyes',['see','hear'],0],['ears',['smell','hear'],1],['nose',['smell','taste'],0],['tongue',['touch','taste'],1],['hands',['touch','see'],0]]),
   F('2. How many? Write the number. (5 marks)',['eyes: {{2}}','nose: {{1}}','ears: {{2}}','mouth: {{1}}','fingers on one hand: {{5}}'],2),
   DR('Draw your face with 2 eyes, 2 ears, 1 nose and 1 mouth. (no marks)',190)),
  pg('Topic Test: My Body (2)','Add up your marks from both pages.','Check good habits and naming body parts.',
   CH('3. Good habit? Circle yes or no. (4 marks)',[['Washing hands before eating',0],['Biting nails',1],['Brushing teeth',0],['Eating with dirty hands',1]],YN),
   MA('4. Draw a line. (4 marks)',['I see with my','I hear with my','I smell with my','I walk with my'],['eyes','ears','nose','legs']),
   DR('5. Draw yourself washing your hands. (2 marks)',150),
   HOW),
  pg('Word Mat: My Body','Keep this mat on the table. Point to each picture, say the word and touch that part.','Know the names of body parts and the five senses.',
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'eyes see · ears hear · nose smells · tongue tastes · hands touch','My five senses'),
   CN(['soap','toothbrush','shower'],'We keep clean with soap and water. We brush our teeth in the morning and at night.','Keeping clean'),
   NO('<span style="font-size:24px"><b>head</b> · <b>hair</b> · <b>eyes</b> · <b>ears</b> · <b>nose</b> · <b>mouth</b> · <b>teeth</b><br><b>arms</b> · <b>hands</b> · <b>fingers</b> · <b>legs</b> · <b>knees</b> · <b>feet</b> · <b>toes</b></span>'),
   NO('<b>Count on me</b><br>1 head · 1 nose · 1 mouth · 2 eyes · 2 ears · 2 hands · 2 feet · 5 fingers on each hand · 10 toes'),
   BK(['eyes','ears','nose','tongue','hands','see','hear','smell','taste','touch','clean']),
   DR('Draw yourself. Label your eyes, nose and hands.',150))]);

 /* ---- Topic 2: Colours ---- */
 mo(4,'Colour Them Right',
  CN(['red-apple','banana','leaf-fluttering-in-wind','blue-circle'],'Red, yellow, green and blue are colours all around us. A red apple, a yellow banana, a green leaf and the blue sky.','Colours around us'),
  CO('Colour each one again.',[['star','purple'],['heart','red'],['square','yellow']]));
 mo(5,'What Colour Is It?',
  CP('What colour is it? Circle.',[['red-apple','apple',0],['banana','banana',1],['carrot','carrot',2],['eggplant','brinjal',3]],['red','yellow','orange','purple']),
  CH('Listen. Circle the colour.',[['grass',['green','red'],0],['snow',['black','white'],1],['the sun',['yellow','blue'],0],['a crow',['white','black'],1],['a tomato',['red','blue'],0]]));
 mo(6,'Colour Sort',
  CP('Is it green? Circle yes or no.',[['leafy-green','spinach',0],['cucumber','cucumber',0],['red-apple','apple',1],['frog','frog',0],['banana','banana',1],['parrot','parrot',0]],YN),
  DR('Draw two things that are red.',120));
 addPages(S,'Colours',[
  pg('Colours Warm-up ★','Start here if colour names are new. Point to real things of each colour first.','Name red, yellow, green and blue with help.',
   CN(['red-circle','yellow-circle','green-circle','blue-circle'],'red · yellow · green · blue','Say the colours'),
   CO('A. Colour each shape with its colour.',[['circle','red'],['circle','yellow'],['circle','blue']]),
   MA('B. Draw a line to the colour.',['banana','grass','sky','apple'],['yellow','green','blue','red']),
   CH('C. Is it red? Circle yes or no.',[['a tomato',0],['a chilli',0],['a banana',1],['the sky',1]],YN)),
  pg('Colours Challenge ★★★','A grown-up reads each question. Think carefully.','Match colours to things, mix colours and spot the odd one out.',
   CH('A. Which one is a different colour? Circle it.',[['',['grass','leaf','sun'],2],['',['milk','snow','crow'],2],['',['banana','lemon','sky'],2]]),
   CH('B. Mix two colours. What do you get? Circle.',[['red + yellow',['orange','blue'],0],['blue + yellow',['green','pink'],0],['red + white',['pink','black'],0]]),
   CH('C. True or false? Circle.',[['A crow is black.',0],['Grass is purple.',1],['Our flag is green and white.',0],['A ripe mango can be yellow.',0]],TF),
   CO('D. A rainbow starts red, orange, yellow. Colour the stars in that order.',[['star','red'],['star','orange'],['star','yellow']])),
  pg('Topic Test: Colours (1)','A grown-up reads each question and marks the test out of 20.','Check naming colours and matching them to things.',
   SC(20,10,16),
   CO('1. Colour each shape. (5 marks)',[['circle','red'],['square','blue'],['star','yellow'],['heart','pink'],['tri','green']]),
   CH('2. What colour is it? Circle. (5 marks)',[['an apple',['red','blue'],0],['a banana',['green','yellow'],1],['spinach',['green','pink'],0],['a carrot',['purple','orange'],1],['a brinjal',['purple','white'],0]])),
  pg('Topic Test: Colours (2)','Add up your marks from both pages.','Check sorting by colour and mixing colours.',
   MA('3. Draw a line. (4 marks)',['sky','milk','crow','grass'],['blue','white','black','green']),
   SO('4. Write each word under its colour. (4 marks)',['Red','Yellow'],['tomato','lemon','chilli','banana'],[0,1,0,1]),
   CH('5. Mix! Circle. (2 marks)',[['red + yellow make ...',['orange','green'],0],['blue + yellow make ...',['purple','green'],1]]),
   HOW),
  pg('Word Mat: Colours','Keep this mat on the table. Point to each colour and say its name.','Know the names of colours and things of each colour.',
   CN(['red-circle','orange-circle','yellow-circle','green-circle','blue-circle','purple-circle'],'red · orange · yellow · green · blue · purple. These are the colours of the rainbow.','Rainbow colours'),
   CN(['red-apple','banana','leafy-green','eggplant'],'a red apple · a yellow banana · green spinach · a purple brinjal','Colours of food'),
   NO('<b>More colours</b><br><b>white</b>: milk, snow · <b>black</b>: a crow, night · <b>pink</b>: a rose · <b>brown</b>: a tree trunk, soil'),
   NO('<b>Mixing colours</b><br>red + yellow = orange · blue + yellow = green · red + white = pink'),
   BK(['red','orange','yellow','green','blue','purple','pink','white','black','brown']),
   DR('Draw a rainbow. Use red, orange, yellow, green, blue and purple.',150))]);

 /* ---- Topic 3: Animals ---- */
 mo(7,'Animal Sounds',
  CN(['cow','cat','dog','duck'],'Animals make sounds. The cow says moo, the cat says meow, the dog says woof and the duck says quack.','Animal sounds'),
  CP('Who says it? Circle.',[['rooster','cock-a-doodle-doo',0],['horse','neigh',1],['lion','roar',2],['honeybee','buzz',3]],['rooster','horse','lion','bee']),
  F('Write the sound.',['The cat says {{meow}}.','The cow says {{moo}}.'],1));
 mo(8,'Animal Homes',
  CP('Where does it live? Circle.',[['bird','a bird',0],['fish','a fish',1],['honeybee','a bee',2],['dog','a dog',3]],['nest','water','hive','kennel']),
  CN(['nest-with-eggs','fish','honeybee'],'Animals need a home to stay safe. A bird lays eggs in a nest. A fish lives in water. Bees live in a hive.','Animal homes'),
  DR('Draw a bird in its nest.',120));
 mo(9,'Farm or Jungle?',
  CP('Farm or jungle? Circle.',[['cow','cow',0],['lion','lion',1],['goat','goat',0],['monkey','monkey',1],['chicken','hen',0],['giraffe','giraffe',1]],FJ),
  CH('What does it give us? Circle.',[['A cow gives us ...',['milk','wool'],0],['A hen gives us ...',['eggs','milk'],0],['A sheep gives us ...',['eggs','wool'],1]]));
 addPages(S,'Animals',[
  pg('Animals Warm-up ★','Start here if animal names are new. Look at pictures or toys and make each sound together.','Name common animals and their sounds with help.',
   FP('A. Say the name. Trace the last letter.',[['cow','co{{w}}'],['cat','ca{{t}}'],['dog','do{{g}}'],['duck','duc{{k}}']],2),
   MA('B. Draw a line to the sound.',['cow','cat','duck'],['quack','moo','meow']),
   CP('C. Can it fly? Circle yes or no.',[['bird','bird',0],['cow','cow',1],['butterfly','butterfly',0],['dog','dog',1]],YN),
   DR('D. Draw your favourite animal.',120)),
  pg('Animals Challenge ★★★','A grown-up reads each question. Think carefully.','Use animal sounds, homes and groups, and spot the odd one out.',
   CH('A. Which one does not belong? Circle it.',[['farm animals',['cow','goat','lion'],2],['animals that fly',['parrot','crow','camel'],2],['animals in water',['fish','turtle','horse'],2]]),
   CH('B. Who am I? Circle.',[['I say quack. I swim in a pond.',['duck','dog'],0],['I am big and grey. I have a long trunk.',['mouse','elephant'],1],['I live in a hive and make honey.',['bee','cat'],0]]),
   CH('C. True or false? Circle.',[['A fish lives in water.',0],['A lion lives on a farm.',1],['A baby cat is a kitten.',0],['A cow says woof.',1]],TF),
   MA('D. Draw a line from the mother to her baby.',['cat','dog','hen'],['puppy','chick','kitten'])),
  pg('Topic Test: Animals (1)','A grown-up reads each question and marks the test out of 20.','Check animal sounds and homes.',
   SC(20,10,16),
   MA('1. Match the animal to its sound. (5 marks)',['cow','cat','dog','duck','lion'],['quack','roar','moo','woof','meow']),
   CH('2. Where does it live? Circle. (5 marks)',[['a bird',['nest','water'],0],['a fish',['hive','water'],1],['a bee',['hive','den'],0],['a horse',['nest','stable'],1],['a lion',['den','hive'],0]]),
   DR('Draw a bird in its nest. (no marks)',90)),
  pg('Topic Test: Animals (2)','Add up your marks from both pages.','Check farm and jungle animals and what animals give us.',
   CP('3. Farm or jungle? Circle. (6 marks)',[['goat','goat',0],['elephant','elephant',1],['chicken','hen',0],['monkey','monkey',1],['water-buffalo','buffalo',0],['giraffe','giraffe',1]],FJ),
   CH('4. What does it give us? (2 marks)',[['A cow gives us ...',['milk','honey'],0],['A bee gives us ...',['eggs','honey'],1]]),
   DR('5. Draw a farm animal. (2 marks)',140),
   HOW),
  pg('Word Mat: Animals','Keep this mat on the table. Point to each animal, say its name and make its sound.','Know animal names, sounds, homes and groups.',
   CN(['cow','goat','chicken','horse','water-buffalo'],'cow · goat · hen · horse · buffalo. They live on a farm and help us.','Farm animals'),
   CN(['lion','elephant','monkey','giraffe'],'lion · elephant · monkey · giraffe. They live in the jungle or the wild.','Jungle animals'),
   NO('<b>Sounds</b><br>cow: moo · cat: meow · dog: woof · goat: maa · duck: quack · lion: roar · bee: buzz · horse: neigh'),
   NO('<b>Homes</b><br>bird: nest · fish: water · bee: hive · lion: den · horse: stable · dog: kennel'),
   BK(['cow','cat','dog','goat','duck','lion','hen','farm','jungle','nest','hive']),
   DR('Draw an animal and its home.',150))]);

 /* ---- Topic 4: Fruits and vegetables ---- */
 mo(10,'Fruit or Vegetable?',
  CN(['mango','banana','carrot','potato'],'Fruits are often sweet, like a mango or a banana. Vegetables are cooked or eaten raw, like a carrot or a potato. Both keep us healthy.','Fruits and vegetables'),
  CP('Fruit or vegetable? Circle.',[['grapes','grapes',0],['onion','onion',1],['watermelon','watermelon',0],['eggplant','brinjal',1],['cherries','cherries',0],['cucumber','cucumber',1]],FV));
 mo(11,'What Colour?',
  CP('What colour is it? Circle.',[['carrot','carrot',0],['red-apple','apple',1],['leafy-green','spinach',2],['lemon','lemon',3]],['orange','red','green','yellow']),
  CO('Colour the shapes like the fruits: a red cherry, a yellow lemon, a green guava.',[['circle','red'],['circle','yellow'],['circle','green']]));
 mo(12,'My Favourite',
  CH('Where does it grow? Circle.',[['a mango',['on a tree','under the ground'],0],['a potato',['on a tree','under the ground'],1],['a carrot',['on a tree','under the ground'],1],['an apple',['on a tree','under the ground'],0]]),
  CP('Do we peel it before we eat? Circle yes or no.',[['banana','banana',0],['grapes','grapes',1],['tangerine','orange',0]],YN));
 addPages(S,'Fruits and vegetables',[
  pg('Fruits and Vegetables Warm-up ★','Start here if these names are new. Show real fruits and vegetables from the kitchen.','Name common fruits and vegetables with help.',
   FP('A. Say the name. Trace the first letter.',[['mango','{{m}}ango'],['banana','{{b}}anana'],['carrot','{{c}}arrot'],['potato','{{p}}otato']],2),
   MA('B. Draw a line to the colour.',['banana','carrot','apple'],['red','yellow','orange']),
   CP('C. Is it a fruit? Circle yes or no.',[['red-apple','apple',0],['onion','onion',1],['grapes','grapes',0],['potato','potato',1]],YN),
   DR('D. Draw a fruit you ate today.',110)),
  pg('Fruits and Vegetables Challenge ★★★','A grown-up reads each question. Think carefully.','Sort fruits and vegetables, use colours and spot the odd one out.',
   CH('A. Which one is not a fruit? Circle it.',[['',['mango','apple','onion'],2],['',['grapes','potato','banana'],1]]),
   CH('B. Who am I? Circle.',[['I am long and yellow. Monkeys love me.',['banana','peas'],0],['I am orange. Rabbits love me.',['carrot','onion'],0],['I am big and green outside, red inside.',['watermelon','lemon'],0]]),
   CH('C. True or false? Circle.',[['A lemon is sour.',0],['Peas are blue.',1],['We grow vegetables in soil.',0],['A potato is a fruit.',1]],TF),
   SO('D. Write each word in the right box.',['Fruit','Vegetable'],['mango','peas','apple','carrot','grapes','onion'],[0,1,0,1,0,1])),
  pg('Topic Test: Fruits and Vegetables (1)','A grown-up reads each question and marks the test out of 20.','Check telling fruits from vegetables.',
   SC(20,10,16),
   CP('1. Fruit or vegetable? Circle. (6 marks)',[['mango','mango',0],['potato','potato',1],['banana','banana',0],['carrot','carrot',1],['grapes','grapes',0],['onion','onion',1]],FV),
   CH('2. Which one is a fruit? Circle. (4 marks)',[['',['apple','onion'],0],['',['potato','banana'],1],['',['grapes','carrot'],0],['',['peas','mango'],1]])),
  pg('Topic Test: Fruits and Vegetables (2)','Add up your marks from both pages.','Check the colours of fruits and vegetables.',
   MA('3. Draw a line to the colour. (5 marks)',['banana','tomato','peas','carrot','brinjal'],['yellow','red','green','orange','purple']),
   CH('4. Sweet or sour? Circle. (3 marks)',[['a ripe mango',['sweet','sour'],0],['a lemon',['sweet','sour'],1],['a banana',['sweet','sour'],0]]),
   DR('5. Draw one fruit and one vegetable. (2 marks)',140),
   HOW),
  pg('Word Mat: Fruits and Vegetables','Keep this mat on the table. Point to each picture and say its name.','Know the names and colours of fruits and vegetables.',
   CN(['mango','banana','red-apple','grapes','watermelon'],'mango · banana · apple · grapes · watermelon','Fruits'),
   CN(['carrot','potato','onion','tomato','eggplant'],'carrot · potato · onion · tomato · brinjal','Vegetables'),
   NO('<b>Colours</b><br>yellow banana · red apple · green peas · orange carrot · purple brinjal · green and red watermelon'),
   NO('<b>Taste words</b><br><b>sweet</b>: mango, banana · <b>sour</b>: lemon · <b>juicy</b>: watermelon, orange'),
   BK(['fruit','vegetable','mango','banana','apple','carrot','potato','onion','sweet','sour']),
   DR('Draw a plate with one fruit and one vegetable.',150))]);
});

/* D74: Nursery General Knowledge topics 5 to 8 (My home; Transport; Weather; Day and night).
   Same method as D73: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const LWA=['land','water','air'],DN=['day','night'];

 /* ---- Topic 5: My home ---- */
 mo(13,'Rooms of the House',
  CN(['bed','cooking','bathtub','couch-and-lamp'],'A home has rooms. We sleep in the bedroom, cook in the kitchen, wash in the bathroom and sit together in the lounge.','Rooms in a home'),
  CP('Which room is it in? Circle.',[['bed','bed',0],['cooking','pot and pan',1],['bathtub','bathtub',2],['couch-and-lamp','sofa',3]],['bedroom','kitchen','bathroom','lounge']));
 mo(14,'Things at Home',
  CN(['door','window','chair','television'],'Every home has a door to come in and windows to let in light and air. We sit on chairs and some homes have a TV.','Things in a home'),
  CP('Do we find it at home? Circle yes or no.',[['bed','bed',0],['chair','chair',0],['elephant','elephant',1],['television','TV',0],['ship','ship',1],['window','window',0]],YN),
  F('Count and write.',['doors in my home: ______','windows in my room: ______'],1));
 mo(15,'My Family',
  CN(['house','man','woman','child','old-woman'],'Our home is where our family lives. We help each other and keep our home clean and tidy.','Home and family'),
  CH('Good helper at home? Circle yes or no.',[['I put my toys away.',0],['I throw my shoes on the floor.',1],['I help to set the table.',0],['I keep the tap running.',1]],YN));
 addPages(S,'My home',[
  pg('My Home Warm-up ★','Start here if room names are new. Walk through your home and name each room together.','Name rooms and things at home with help.',
   CN(['house','door','window'],'This is a house. This is a door. This is a window.','Look and say'),
   FP('A. Say the word. Trace the last letter.',[['bed','be{{d}}'],['door','doo{{r}}'],['chair','chai{{r}}'],['house','hous{{e}}']],2),
   MA('B. Draw a line to the room.',['bed','stove','soap'],['kitchen','bathroom','bedroom']),
   DR('C. Draw your bed.',130)),
  pg('My Home Challenge ★★★','A grown-up reads each question. Think carefully.','Match things and jobs to rooms and spot the odd one out.',
   CH('A. Which one does not belong in a kitchen? Circle it.',[['',['pot','stove','bed'],2],['',['plate','pillow','spoon'],1],['',['soap','fridge','pan'],0]]),
   CH('B. Where am I? Circle.',[['I have a bath and wash my hair.',['bathroom','lounge'],0],['I help Ammi cook roti.',['bedroom','kitchen'],1],['I sit with my family and talk.',['lounge','bathroom'],0]]),
   CH('C. True or false? Circle.',[['We sleep in the kitchen.',1],['A window lets in light.',0],['We cook on a stove.',0],['A door has wheels.',1]],TF),
   F('D. Count and write.',['A bed has {{4}} legs.','A chair has {{4}} legs.'],1)),
  pg('Topic Test: My Home (1)','A grown-up reads each question and marks the test out of 20.','Check rooms of a home and what we do in them.',
   SC(20,10,16),
   CP('1. Which room? Circle. (4 marks)',[['bed','bed',0],['cooking','pot',1],['bathtub','bathtub',2],['couch-and-lamp','sofa',3]],['bedroom','kitchen','bathroom','lounge']),
   CH('2. Where do we do this? Circle. (6 marks)',[['sleep',['bedroom','kitchen'],0],['cook',['kitchen','bathroom'],0],['take a bath',['lounge','bathroom'],1],['watch TV',['lounge','bathroom'],0],['wash our hands',['bathroom','bedroom'],0],['eat food',['bathroom','dining room'],1]])),
  pg('Topic Test: My Home (2)','Add up your marks from both pages.','Check things at home and helping at home.',
   MA('3. Draw a line to the room. (4 marks)',['pillow','pan','towel','sofa'],['bedroom','kitchen','bathroom','lounge']),
   CH('4. Good helper? Circle yes or no. (4 marks)',[['I put my toys away.',0],['I leave the lights on.',1],['I make my bed.',0],['I draw on the walls.',1]],YN),
   DR('5. Draw your favourite room. (2 marks)',150),
   HOW),
  pg('Word Mat: My Home','Keep this mat on the table. Point to each picture and say the word.','Know the names of rooms and things at home.',
   CN(['bed','cooking','bathtub','couch-and-lamp'],'bedroom · kitchen · bathroom · lounge','Rooms'),
   CN(['door','window','chair','television','toilet'],'door · window · chair · TV · toilet','Things at home'),
   NO('<b>What we do</b><br>We <b>sleep</b> in the bedroom · <b>cook</b> in the kitchen · <b>wash</b> in the bathroom · <b>sit and talk</b> in the lounge'),
   NO('<b>Helping at home</b><br>put toys away · make my bed · set the table · switch off the lights'),
   BK(['home','house','room','bed','door','window','chair','kitchen','bathroom','lounge']),
   DR('Draw your home. Draw a door and two windows.',150))]);

 /* ---- Topic 6: Transport ---- */
 mo(16,'Land, Water or Air?',
  CN(['automobile','ship','airplane'],'We travel in many ways. Cars, buses and trains go on land. Boats and ships go on water. Aeroplanes fly in the air.','Ways we travel'),
  CP('Where does it go? Circle.',[['bus','bus',0],['sailboat','sailboat',1],['airplane','aeroplane',2],['train','train',0],['canoe','canoe',1]],LWA));
 mo(17,'How Many Wheels?',
  CN(['bicycle','auto-rickshaw','automobile'],'Count the wheels. A bicycle has 2 wheels. A rickshaw has 3 wheels. A car has 4 wheels.','Count the wheels'),
  CP('How many wheels? Circle.',[['bicycle','bicycle',0],['auto-rickshaw','rickshaw',1],['automobile','car',2],['motorcycle','motorbike',0],['taxi','taxi',2]],['2','3','4']),
  CH('Does it have wheels? Circle yes or no.',[['a bus',0],['a boat',1],['a cycle',0],['a ship',1]],YN),
  DR('Draw a bicycle. Draw its 2 wheels.',60));
 mo(18,'Draw a Ride',
  CN(['vertical-traffic-light'],'Red light means stop. Yellow means get ready. Green means go. Always hold a grown-up\'s hand to cross the road.','Road safety'),
  CH('Safe or not safe? Circle.',[['Wearing a seatbelt in the car',0],['Running across the road',1],['Holding hands to cross',0],['Wearing a helmet on a motorbike',0]],['safe','not safe']));
 addPages(S,'Transport',[
  pg('Transport Warm-up ★','Start here if vehicle names are new. Look out of the window and name what goes by.','Name common vehicles with help.',
   FP('A. Say the name. Trace the last letter.',[['automobile','ca{{r}}'],['bus','bu{{s}}'],['ship','shi{{p}}'],['train','trai{{n}}']],2),
   MA('B. Draw a line to where it goes.',['car','boat','aeroplane'],['air','land','water']),
   CO('C. Colour the traffic light: red, yellow, green.',[['circle','red'],['circle','yellow'],['circle','green']]),
   DR('D. Draw a car.',110)),
  pg('Transport Challenge ★★★','A grown-up reads each question. Think carefully.','Sort vehicles, count wheels and know safety rules.',
   CH('A. Which one does not belong? Circle it.',[['on land',['car','bus','ship'],2],['in the air',['aeroplane','helicopter','train'],2],['on water',['boat','ship','rickshaw'],2]]),
   CH('B. Who am I? Circle.',[['I have 3 wheels and carry people in the city.',['rickshaw','ship'],0],['I fly high in the sky.',['bus','aeroplane'],1],['I run on a track.',['train','boat'],0],['I bring help when there is a fire.',['fire engine','taxi'],0]]),
   CH('C. True or false? Circle.',[['A car has 4 wheels.',0],['A ship flies in the air.',1],['Green light means go.',0],['We wear a helmet on a motorbike.',0]],TF),
   F('D. Count the wheels and write.',['2 bicycles have {{4}} wheels.','1 car and 1 bicycle have {{6}} wheels.'],1)),
  pg('Topic Test: Transport (1)','A grown-up reads each question and marks the test out of 20.','Check land, water and air transport.',
   SC(20,10,16),
   CP('1. Land, water or air? Circle. (6 marks)',[['automobile','car',0],['ship','ship',1],['airplane','aeroplane',2],['bus','bus',0],['sailboat','boat',1],['train','train',0]],LWA),
   CP('2. How many wheels? Circle. (4 marks)',[['bicycle','bicycle',0],['auto-rickshaw','rickshaw',1],['automobile','car',2],['motorcycle','motorbike',0]],['2','3','4'])),
  pg('Topic Test: Transport (2)','Add up your marks from both pages.','Check vehicle names and road safety.',
   MA('3. Draw a line. (4 marks)',['fire engine','ambulance','police car','tractor'],['farm','fire','sick people','police']),
   CH('4. Safe or not safe? Circle. (4 marks)',[['Holding hands to cross the road',0],['Playing on the road',1],['Wearing a seatbelt',0],['Putting my head out of the bus window',1]],['safe','not safe']),
   DR('5. Draw how you go to school. (2 marks)',150),
   HOW),
  pg('Word Mat: Transport','Keep this mat on the table. Point to each picture and say its name.','Know the names of vehicles and where they go.',
   CN(['automobile','bus','auto-rickshaw','bicycle','train'],'car · bus · rickshaw · bicycle · train. They go on land.','Land'),
   CN(['ship','sailboat','canoe'],'ship · boat · canoe. They go on water.','Water'),
   CN(['airplane','rocket'],'aeroplane · helicopter · rocket. They go in the air.','Air'),
   NO('<b>Wheels</b><br>bicycle: 2 · motorbike: 2 · rickshaw: 3 · car: 4<br><b>Traffic light</b><br>red: stop · yellow: get ready · green: go'),
   BK(['car','bus','rickshaw','bicycle','train','boat','ship','aeroplane','wheel','road','stop','go']),
   DR('Draw a vehicle and where it goes.',130))]);

 /* ---- Topic 7: Weather ---- */
 mo(19,'What Is the Weather?',
  CN(['sun','cloud-with-rain','wind-face','cloud-with-snow'],'The weather changes. It can be sunny, rainy, windy or snowy. We look at the sky to see the weather.','Kinds of weather'),
  CP('What is the weather? Circle.',[['sun','sun',0],['cloud-with-rain','rain',1],['wind-face','wind',2],['cloud-with-snow','snow',3]],['sunny','rainy','windy','snowy']),
  CH('Listen. Hot or cold? Circle.',[['a sunny summer day',['hot','cold'],0],['a snowy day',['hot','cold'],1],['a winter morning',['hot','cold'],1]]));
 mo(20,'What Do I Wear?',
  CN(['umbrella-with-rain-drops','sunglasses','scarf','gloves'],'We wear clothes for the weather. On a rainy day we take an umbrella. On a sunny day we wear a cap. On a cold day we wear a sweater, a scarf and gloves.','Dress for the weather'),
  CP('When do we use it? Circle.',[['umbrella','umbrella',0],['billed-cap','cap',1],['scarf','scarf',2],['gloves','gloves',2],['sunglasses','sunglasses',1]],['rainy','sunny','cold']),
  DR('Draw yourself on a rainy day.',120));
 mo(21,"Today's Weather",
  CN(['rainbow','cloud'],'Clouds can bring rain. After the rain, when the sun comes out, we can sometimes see a rainbow.','After the rain'),
  CH('Today is it ...? Tick one. Ask a grown-up to help.',[['sunny or cloudy?',['sunny','cloudy'],0],['hot or cold?',['hot','cold'],0],['windy or still?',['windy','still'],0],['wet or dry?',['wet','dry'],1]]));
 addPages(S,'Weather',[
  pg('Weather Warm-up ★','Start here if weather words are new. Look out of the window together and say what you see.','Name sunny, rainy and windy weather with help.',
   CN(['sun','cloud-with-rain','wind-face'],'sunny · rainy · windy','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['sun','{{s}}un'],['cloud-with-rain','{{r}}ain'],['wind-face','{{w}}ind'],['cloud','{{c}}loud']],2),
   MA('B. Draw a line.',['sunny','rainy','cold'],['umbrella','sweater','cap']),
   DR('C. Draw the sun.',120)),
  pg('Weather Challenge ★★★','A grown-up reads each question. Think carefully.','Match weather, clothes and clues, and spot the odd one out.',
   CH('A. Which one does not belong on a cold day? Circle it.',[['',['sweater','scarf','sunglasses'],2],['',['gloves','sandals','woolly hat'],1]]),
   CH('B. What is the weather? Circle.',[['My kite flies high. The trees move.',['windy','snowy'],0],['I need my umbrella. There are puddles.',['sunny','rainy'],1],['It is hot. I drink lots of water.',['sunny','snowy'],0]]),
   CH('C. True or false? Circle.',[['Rain comes from clouds.',0],['We wear a sweater on a hot day.',1],['Snow is cold.',0],['A rainbow has many colours.',0]],TF),
   CY('D. Say the order. What comes next?',[['cloud','clouds come'],['cloud-with-rain','it rains'],['sun','the sun comes out'],['rainbow','a rainbow']])),
  pg('Topic Test: Weather (1)','A grown-up reads each question and marks the test out of 20.','Check naming kinds of weather.',
   SC(20,10,16),
   CP('1. What is the weather? Circle. (4 marks)',[['sun','sun',0],['cloud-with-rain','rain',1],['wind-face','wind',2],['cloud-with-snow','snow',3]],['sunny','rainy','windy','snowy']),
   CH('2. Hot or cold? Circle. (6 marks)',[['a sunny day in summer',['hot','cold'],0],['snow',['hot','cold'],1],['ice',['hot','cold'],1],['a cup of tea',['hot','cold'],0],['a winter night',['hot','cold'],1],['the sun',['hot','cold'],0]]),
   DR('Draw a cloud. (no marks)',100)),
  pg('Topic Test: Weather (2)','Add up your marks from both pages.','Check what we wear in each kind of weather.',
   MA('3. Draw a line. (4 marks)',['rainy','sunny','cold','windy'],['umbrella','cap','gloves','kite']),
   CP('4. Hot day or cold day? Circle. (4 marks)',[['scarf','scarf',1],['sunglasses','sunglasses',0],['gloves','gloves',1],['shorts','shorts',0]],['hot day','cold day']),
   DR('5. Draw today\'s weather. (2 marks)',140),
   HOW),
  pg('Word Mat: Weather','Keep this mat on the table. Point to each picture and say the word.','Know weather words and what to wear.',
   CN(['sun','cloud','cloud-with-rain','wind-face','cloud-with-snow'],'sunny · cloudy · rainy · windy · snowy','Kinds of weather'),
   CN(['umbrella','billed-cap','scarf','gloves','coat'],'umbrella · cap · scarf · gloves · coat','What we wear'),
   NO('<b>Hot and cold</b><br><b>hot</b>: sunny summer days · <b>cold</b>: winter, snow and ice'),
   NO('<b>After the rain</b><br>When the sun shines after rain, we may see a <b>rainbow</b>.'),
   BK(['sun','cloud','rain','wind','snow','hot','cold','umbrella','rainbow','weather']),
   DR('Draw yourself in today\'s weather.',150))]);

 /* ---- Topic 8: Day and night ---- */
 mo(22,'Day or Night?',
  CN(['sun','crescent-moon','star'],'In the day the sun gives us light. At night it is dark and we can see the moon and stars.','Day and night'),
  CP('Day or night? Circle.',[['sun','sun',0],['crescent-moon','moon',1],['star','stars',1],['school','school',0],['sleeping-face','sleeping',1]],DN));
 mo(23,'Sun and Moon',
  CN(['sunrise','sunset'],'The sun comes up in the morning: sunrise. It goes down in the evening: sunset.','Sunrise and sunset'),
  CH('Sun or moon? Circle.',[['It is hot and bright.',['sun','moon'],0],['It shines at night.',['sun','moon'],1]]),
  CO('Colour the shapes: a yellow sun and a yellow star.',[['circle','yellow'],['star','yellow']]));
 mo(24,'My Bedtime',
  CN(['toothbrush','open-book','bed'],'At bedtime we brush our teeth, read a story and go to sleep. Sleep helps us grow and feel happy.','Bedtime'),
  CY('Say the order of your evening.',[['fork-and-knife-with-plate','dinner'],['toothbrush','brush teeth'],['open-book','story'],['bed','sleep']]),
  CH('Day or night? Circle.',[['eat breakfast',['day','night'],0],['go to bed',['day','night'],1],['go to school',['day','night'],0]]));
 addPages(S,'Day and night',[
  pg('Day and Night Warm-up ★','Start here if day and night words are new. Look at the sky in the day and in the evening.','Tell day from night with help.',
   CN(['sun','crescent-moon'],'day: the sun is up · night: the moon and stars','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['sun','{{s}}un'],['crescent-moon','{{m}}oon'],['star','{{s}}tar'],['bed','{{b}}ed']],2),
   MA('B. Draw a line.',['sun','moon','bed'],['sleep','day','night']),
   DR('C. Draw the moon and stars.',120)),
  pg('Day and Night Challenge ★★★','A grown-up reads each question. Think carefully.','Order the day, use clues and spot the odd one out.',
   CH('A. Which one does not belong at night? Circle it.',[['',['moon','stars','breakfast'],2],['',['sleep','school','dark'],1]]),
   CH('B. Who am I? Circle.',[['I am big and bright. I give light in the day.',['sun','moon'],0],['I sleep in the day and fly at night.',['owl','hen'],0],['I come up in the morning and go down in the evening.',['sun','star'],0]]),
   CH('C. True or false? Circle.',[['It is dark at night.',0],['We go to school at night.',1],['The sun gives us light.',0],['An owl is awake at night.',0]],TF),
   CY('D. Put the day in order. Say it.',[['sunrise','morning'],['sun','afternoon'],['sunset','evening'],['crescent-moon','night']])),
  pg('Topic Test: Day and Night (1)','A grown-up reads each question and marks the test out of 20.','Check telling day from night.',
   SC(20,10,16),
   CP('1. Day or night? Circle. (6 marks)',[['sun','sun',0],['crescent-moon','moon',1],['star','stars',1],['school','school',0],['sleeping-face','sleeping',1],['playground-slide','park',0]],DN),
   CH('2. Sun or moon? Circle. (4 marks)',[['It is very hot.',['sun','moon'],0],['We see it at night.',['sun','moon'],1],['It comes up in the morning.',['sun','moon'],0],['It can look like a thin smile.',['sun','moon'],1]])),
  pg('Topic Test: Day and Night (2)','Add up your marks from both pages.','Check bedtime habits and the parts of the day.',
   CH('3. Good bedtime habit? Circle yes or no. (4 marks)',[['Brushing my teeth',0],['Eating lots of sweets',1],['Reading a story',0],['Playing games very late',1]],YN),
   MA('4. Draw a line. (4 marks)',['morning','afternoon','evening','night'],['sunrise','lunch','sunset','sleep']),
   DR('5. Draw the night sky. (2 marks)',150),
   HOW),
  pg('Word Mat: Day and Night','Keep this mat on the table. Point to each picture and say the word.','Know day and night words and the parts of the day.',
   CN(['sunrise','sun','sunset','crescent-moon'],'morning · afternoon · evening · night','Parts of the day'),
   CN(['sun','crescent-moon','star','owl'],'In the day we see the sun. At night we see the moon and stars. The owl is awake at night.','Day and night'),
   NO('<b>In the day</b>: wake up, eat breakfast, go to school, play<br><b>At night</b>: eat dinner, brush teeth, read a story, sleep'),
   NO('<b>Did you know?</b> Sometimes we can see the moon in the day too!'),
   BK(['day','night','sun','moon','star','morning','evening','dark','light','sleep']),
   DR('Draw one thing you do in the day and one at night.',140))]);
});

/* D75: Nursery General Knowledge topics 9 to 12 (Clothes; Good manners; My family; Our helpers at home).
   Same method as D74: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='nursery-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HC=['hot day','cold day'],KU=['kind','unkind'],YO=['young','old'];

 /* ---- Topic 9: Clothes ---- */
 mo(25,'Name the Clothes',
  CN(['t-shirt','jeans','socks','running-shoe','billed-cap'],'We wear clothes to cover our body and keep warm or cool. A shirt goes on top, trousers on our legs, socks and shoes on our feet and a cap on our head.','Our clothes'),
  CP('What is it? Circle.',[['t-shirt','',0],['socks','',1],['dress','',2],['gloves','',3]],['shirt','socks','dress','gloves']));
 mo(26,'Hot or Cold?',
  CN(['sun','shorts','cloud-with-snow','coat'],'On a hot day we wear thin cotton clothes, like shorts and a T-shirt. On a cold day we wear warm clothes, like a coat, a sweater and socks.','Hot day, cold day'),
  CP('When do we wear it? Circle.',[['shorts','shorts',0],['coat','coat',1],['scarf','scarf',1],['t-shirt','T-shirt',0],['thong-sandal','chappal',0],['gloves','gloves',1]],HC));
 mo(27,'Dress Up',
  CH('What do we wear on a cold day? Circle.',[['on my head',['woolly hat','sunglasses'],0],['on my hands',['gloves','rings'],0],['on my body',['sweater','vest'],0],['on my feet',['socks and shoes','chappal'],0]]),
  F('Count and write.',['A pair of socks is {{2}} socks.','A pair of shoes is {{2}} shoes.'],1));
 addPages(S,'Clothes',[
  pg('Clothes Warm-up ★','Start here if clothes words are new. Name each piece as your child gets dressed.','Name common clothes with help.',
   CN(['t-shirt','socks','billed-cap'],'This is a shirt. These are socks. This is a cap.','Look and say'),
   FP('A. Say the word. Trace the last letter.',[['billed-cap','ca{{p}}'],['dress','dres{{s}}'],['coat','coa{{t}}'],['socks','sock{{s}}']],2),
   MA('B. Draw a line from the clothes to the body part.',['cap','socks','gloves'],['hands','head','feet']),
   DR('C. Draw your favourite shirt.',130)),
  pg('Clothes Challenge ★★★','A grown-up reads each question. Think carefully.','Match clothes to the weather and body, and spot the odd one out.',
   CH('A. Which one does not belong on a cold day? Circle it.',[['',['coat','scarf','shorts'],2],['',['gloves','sunglasses','socks'],1],['',['sweater','chappal','woolly hat'],1]]),
   CH('B. What am I? Circle.',[['I keep your neck warm.',['scarf','shoe'],0],['I keep the rain off you.',['umbrella','cap'],0],['You wear me on your feet before your shoes.',['socks','gloves'],0],['I keep the sun out of your eyes.',['sunglasses','socks'],0]]),
   CH('C. True or false? Circle.',[['We wear gloves on our feet.',1],['A coat keeps us warm.',0],['We wear shorts in the snow.',1],['Socks come in pairs.',0]],TF),
   CY('D. Say the order. What do we put on first?',[['socks','socks'],['running-shoe','shoes'],['coat','coat'],['scarf','scarf']])),
  pg('Topic Test: Clothes (1)','A grown-up reads each question and marks the test out of 20.','Check naming clothes and where we wear them.',
   SC(20,10,16),
   CP('1. What is it? Circle. (4 marks)',[['t-shirt','',0],['socks','',1],['coat','',2],['billed-cap','',3]],['shirt','socks','coat','cap']),
   MA('2. Draw a line to where we wear it. (6 marks)',['cap','gloves','socks','scarf','shirt','trousers'],['head','hands','feet','neck','body','legs'])),
  pg('Topic Test: Clothes (2)','Add up your marks from both pages.','Check clothes for hot and cold days.',
   CP('3. Hot day or cold day? Circle. (6 marks)',[['shorts','shorts',0],['coat','coat',1],['scarf','scarf',1],['sunglasses','sunglasses',0],['gloves','gloves',1],['thong-sandal','chappal',0]],HC),
   CH('4. Circle the right one. (2 marks)',[['When it rains we take ...',['an umbrella','sunglasses'],0],['At night we wear ...',['a coat to bed','night clothes'],1]]),
   DR('5. Draw yourself dressed for a cold day. (2 marks)',140),
   HOW),
  pg('Word Mat: Clothes','Keep this mat on the table. Point to each picture and say the word.','Know the names of clothes and when we wear them.',
   CN(['t-shirt','jeans','dress','socks','running-shoe'],'shirt · trousers · dress · socks · shoes','Every day'),
   CN(['coat','scarf','gloves','hiking-boot'],'coat · scarf · gloves · boots. They keep us warm.','Cold days'),
   CN(['shorts','billed-cap','sunglasses','thong-sandal'],'shorts · cap · sunglasses · chappal. They keep us cool.','Hot days'),
   NO('<b>Where we wear it</b><br>head: cap, hat · neck: scarf · hands: gloves · body: shirt, coat · legs: trousers · feet: socks, shoes'),
   BK(['shirt','trousers','dress','socks','shoes','cap','coat','scarf','gloves','sweater']),
   DR('Draw your school uniform.',120))]);

 /* ---- Topic 10: Good manners ---- */
 mo(28,'Magic Words',
  CN(['speech-balloon','smiling-face','wrapped-gift','handshake'],'Magic words make people happy. We say please when we ask for something, thank you when we get something and sorry when we hurt someone.','Magic words'),
  CP('What do we say? Circle.',[['wrapped-gift','You get a present.',1],['cup-with-straw','You want some juice.',0],['crying-face','You bump into a friend.',2],['waving-hand','You meet your teacher.',3]],['please','thank you','sorry','hello']));
 mo(29,'Kind or Unkind?',
  CN(['hugging-face','teddy-bear','thumbs-up'],'Being kind means being nice to others. We share our toys, help our friends, wait for our turn and use a soft voice.','Being kind'),
  CP('Kind or unkind? Circle.',[['teddy-bear','sharing my teddy',0],['pouting-face','snatching a toy',1],['raised-hand','waiting for my turn',0],['crying-face','laughing when a friend falls',1]],KU));
 mo(30,'My Kind Act',
  CH('Good manners? Circle yes or no.',[['I wait for my turn.',0],['I talk with food in my mouth.',1],['I say thank you.',0],['I knock before I go in.',0]],YN),
  F('Write the magic word.',['May I have some water, {{please}}?','{{Thank you}} for my gift.'],1));
 addPages(S,'Good manners',[
  pg('Good Manners Warm-up ★','Start here if magic words are new. Use them at home all day and praise your child when they do too.','Say please, thank you and sorry with help.',
   CN(['speech-balloon','smiling-face','handshake'],'please · thank you · sorry','Say the magic words'),
   FP('A. Say the word. Trace the first letter.',[['speech-balloon','{{p}}lease'],['wrapped-gift','{{t}}hank you'],['crying-face','{{s}}orry'],['waving-hand','{{h}}ello']],2),
   CP('B. Is it kind? Circle yes or no.',[['handshake','shaking hands',0],['pouting-face','shouting',1],['hugging-face','a hug for Nani',0],['thumbs-down','pushing in the line',1]],YN),
   DR('C. Draw a smiling face.',120)),
  pg('Good Manners Challenge ★★★','A grown-up reads each question. Think carefully.','Choose the right words and kind actions, and spot the odd one out.',
   CH('A. Which one is not good manners? Circle it.',[['',['saying please','sharing','snatching'],2],['',['shouting','waiting my turn','saying sorry'],0],['',['saying thank you','pushing','helping'],1]]),
   CH('B. What should I say? Circle.',[['I want to pass. A man is in the way.',['excuse me','go away'],0],['Nani gives me a sweet.',['thank you','sorry'],0],['I spill water on my friend\'s book.',['sorry','please'],0],['I want a turn on the swing.',['may I, please?','give it to me!'],0]]),
   CH('C. True or false? Circle.',[['We cover our mouth when we sneeze.',0],['We grab food from other plates.',1],['We say sorry when we hurt someone.',0],['We wait for our turn.',0]],TF)),
  pg('Topic Test: Good Manners (1)','A grown-up reads each question and marks the test out of 20.','Check the magic words.',
   SC(20,10,16),
   CH('1. What do we say? Circle. (5 marks)',[['You get a gift.',['thank you','sorry'],0],['You want a pencil.',['please','sorry'],0],['You step on a foot.',['sorry','thank you'],0],['You meet a friend.',['hello','sorry'],0],['A friend helps you.',['thank you','please'],0]]),
   F('2. Write the magic word. (5 marks)',['Pass the salt, {{please}}.','{{Thank you}} for the cake.','{{Sorry}} I was late.','{{Excuse me}}, can I pass?','{{Hello}}, how are you?'],1)),
  pg('Topic Test: Good Manners (2)','Add up your marks from both pages.','Check kind and unkind actions.',
   CP('3. Kind or unkind? Circle. (6 marks)',[['teddy-bear','sharing toys',0],['pouting-face','shouting',1],['raised-hand','waiting my turn',0],['thumbs-down','pushing',1],['handshake','helping a friend up',0],['crying-face','calling names',1]],KU),
   CH('4. Good manners at the table? Circle yes or no. (2 marks)',[['I eat with my mouth closed.',0],['I throw my food.',1]],YN),
   DR('5. Draw yourself being kind. (2 marks)',140),
   HOW),
  pg('Word Mat: Good Manners','Keep this mat on the table. Point to each word and say it in a kind voice.','Know the magic words and kind actions.',
   CN(['speech-balloon','wrapped-gift','crying-face','waving-hand'],'please · thank you · sorry · hello · excuse me','Magic words'),
   CN(['teddy-bear','handshake','raised-hand','hugging-face'],'share · help · wait my turn · be gentle','Kind actions'),
   NO('<b>When do we say it?</b><br><b>please</b>: when we ask · <b>thank you</b>: when we get something · <b>sorry</b>: when we hurt someone · <b>excuse me</b>: when we want to pass'),
   NO('<b>At the table</b><br>wash hands · sit nicely · eat with mouth closed · say thank you'),
   BK(['please','thank you','sorry','hello','excuse me','kind','share','help','turn','gentle']),
   DR('Draw a kind thing you can do today.',120))]);

 /* ---- Topic 11: My family ---- */
 mo(31,'This Is a Family',
  CP('Who is it? Circle.',[['baby','',0],['old-woman','',1],['man','',2],['girl','',3]],['baby','Nani','Abbu','sister']),
  F('Write the word.',['Abbu is my {{father}}.','Ammi is my {{mother}}.'],1));
 mo(32,'Who Is It?',
  CN(['old-man','old-woman','man','woman','boy','girl'],'Abbu\'s mother and father are Dadi and Dada. Ammi\'s mother and father are Nani and Nana. My brother is a boy and my sister is a girl.','Who is who?'),
  CH('Boy or girl? Circle.',[['brother',['boy','girl'],0],['sister',['boy','girl'],1],['Abbu',['man','woman'],0],['Ammi',['man','woman'],1]]));
 mo(33,'Young or Old?',
  CN(['baby','child','man','old-man'],'People grow older every year. A baby is very young. Grandparents are old. Grown-ups are in between.','Young and old'),
  CH('Who is older? Circle.',[['',['baby','Abbu'],1],['',['Dadi','my sister'],0],['',['me','Nana'],1],['',['my baby brother','Ammi'],1]]),
  CH('Young or old? Circle.',[['a new baby',YO,0],['Dada',YO,1],['a kitten',YO,0]]));
 mo(34,'We Grow Up',
  CN(['baby','child','man','old-man'],'We all grow. A baby grows into a child. A child grows into a grown-up. A grown-up can become a grandparent.','We grow up'),
  CH('What can a baby do? Circle yes or no.',[['drink milk',0],['drive a car',1],['sleep a lot',0],['go to school',1]],YN),
  DR('Draw yourself as a baby.',110));
 mo(35,'Kind at Home',
  CN(['hugging-face','red-heart','broom'],'We are kind to our family. We help, we share, we say sorry and we look after little ones and grandparents.','Kind at home'),
  CP('Kind or not kind? Circle.',[['teddy-bear','giving baby a toy',0],['pouting-face','shouting at Dadi',1],['broom','helping to sweep',0],['hugging-face','a hug for Abbu',0]],['kind','not kind']));
 mo(36,'Things We Do Together',
  CN(['fork-and-knife-with-plate','open-book','soccer-ball','automobile'],'Families do things together. We eat together, read together, play together and go out together.','Together time'),
  CP('What are we doing? Circle.',[['fork-and-knife-with-plate','',0],['open-book','',1],['soccer-ball','',2],['birthday-cake','',3]],['eating','reading','playing','a party']));
 mo(37,'Happy or Sad?',
  CN(['smiling-face','crying-face','hugging-face'],'Everyone feels happy or sad sometimes. When someone in our family is sad, we can give them a hug or help them.','Feelings'),
  CP('How do they feel? Circle.',[['smiling-face','',0],['crying-face','',1],['smiling-face-with-smiling-eyes','',0],['pensive-face','',1]],['happy','sad']),
  CH('What can I do when my brother is sad? Circle.',[['give him a hug',['yes','no'],0],['laugh at him',['yes','no'],1],['share my toy',['yes','no'],0]]));
 mo(38,'Magic Words',
  CN(['speech-balloon','wrapped-gift','crying-face'],'We use magic words at home too: please, thank you and sorry. They help our family feel happy.','Magic words at home'),
  CH('What do I say? Circle.',[['Abbu gives me a toy.',['thank you','sorry'],0],['I want more roti.',['please','sorry'],0],['I wake up the baby.',['sorry','please'],0],['Dadi tells me a story.',['thank you','please'],0]]),
  MA('Draw a line.',['please','thank you','sorry'],['I get a gift.','I want some milk.','I broke a toy.']));
 mo(39,'Counting My Family',
  CN(['man','woman','boy','girl','baby'],'Count the people: Abbu, Ammi, a boy, a girl and a baby. That makes 5 people in this family.','Count the family'),
  F('Count and write.',['eyes on 2 people: {{4}}','hands on 3 people: {{6}}'],1),
  WP('',['Dada and Dadi come to lunch. 4 of us are at home. Now we are {{6}}.']));
 mo(40,'My Family',
  WR('Write or ask a grown-up to help.',['There are ______ people in my family.','My family likes to ______________________ together.'])),
 addPages(S,'My family',[
  pg('My Family Warm-up ★','Start here if family words are new. Look at family photos and name each person.','Name family members with help.',
   CN(['man','woman','baby'],'This is Abbu. This is Ammi. This is the baby.','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['man','{{A}}bbu'],['woman','{{A}}mmi'],['baby','{{b}}aby'],['old-woman','{{N}}ani']],2),
   MA('B. Draw a line.',['Abbu','Ammi','Nani'],['mother','grandmother','father']),
   DR('C. Draw one person in your family.',130)),
  pg('My Family Challenge ★★★','A grown-up reads each question. Think carefully.','Use family words, order ages and count family members.',
   CH('A. Who am I? Circle.',[['I am Abbu\'s mother.',['Dadi','Nani'],0],['I am Ammi\'s father.',['Dada','Nana'],1],['I am Ammi\'s son.',['brother','sister'],0],['I am Abbu\'s father.',['Dada','Nana'],0]]),
   CH('B. Which one is not a person in a family? Circle it.',[['',['sister','brother','table'],2],['',['Nani','window','Dada'],1]]),
   CH('C. True or false? Circle.',[['A baby is older than Dadi.',1],['Families can be big or small.',0],['Ammi\'s mother is my Nani.',0],['We help our family.',0]],TF),
   CY('D. Who comes next? Say the order from youngest to oldest.',[['baby','baby'],['child','child'],['man','grown-up'],['old-man','grandparent']])),
  pg('Topic Test: My Family (1)','A grown-up reads each question and marks the test out of 20.','Check family words.',
   SC(20,10,16),
   MA('1. Draw a line. (4 marks)',['Abbu','Ammi','Dadi','Nana'],['my father','my mother','Abbu\'s mother','Ammi\'s father']),
   CP('2. Young or old? Circle. (6 marks)',[['baby','baby',0],['old-man','Dada',1],['boy','brother',0],['old-woman','Nani',1],['girl','sister',0],['older-person','Nana',1]],YO)),
  pg('Topic Test: My Family (2)','Add up your marks from both pages.','Check growing up, kind acts and magic words at home.',
   CY('3. Fill in the missing words. (2 marks)',[['baby','baby'],['child','{{child}}'],['man','grown-up'],['old-man','{{grandparent}}']]),
   CH('4. Kind or not kind? Circle. (4 marks)',[['sharing with my sister',['kind','not kind'],0],['shouting at baby',['kind','not kind'],1],['helping Dadi walk',['kind','not kind'],0],['hiding Abbu\'s keys',['kind','not kind'],1]]),
   F('5. Write the magic word. (2 marks)',['Ammi gives me food. I say {{thank you}}.','I broke a cup. I say {{sorry}}.'],1),
   DR('6. Draw your family eating together. (2 marks)',130),
   HOW),
  pg('Word Mat: My Family','Keep this mat on the table. Point to each picture and say the word.','Know family words and things families do.',
   CN(['man','woman','boy','girl','baby'],'Abbu (father) · Ammi (mother) · brother · sister · baby','My family'),
   CN(['old-man','old-woman'],'Dada and Dadi are Abbu\'s father and mother. Nana and Nani are Ammi\'s father and mother.','Grandparents'),
   NO('<b>We grow up</b><br>baby → child → grown-up → grandparent'),
   NO('<b>Together</b><br>We eat, read, play and go out together. We help, share and say please, thank you and sorry.'),
   BK(['family','father','mother','brother','sister','baby','Dada','Dadi','Nana','Nani']),
   DR('Draw your family.',140))]);

 /* ---- Topic 12: Our helpers at home ---- */
 mo(41,'Who Helps at Home?',
  CP('Who is it? Circle.',[['cook','',0],['farmer','',1],['automobile','',2],['woman','',3]],['cook','gardener','driver','Ammi']),
  F('Write.',['The {{cook}} makes our food.'],1));
 mo(42,'Who Does It?',
  CN(['cook','potted-plant','automobile','door'],'Each helper has a job. The cook makes food. The gardener looks after the plants. The driver drives the car. The guard looks after the gate.','Helpers and jobs'),
  CH('Who does it? Circle.',[['makes roti',['cook','driver'],0],['waters the roses',['gardener','guard'],0],['drives us to school',['driver','cook'],0],['opens the gate',['guard','gardener'],0]]));
 mo(43,'Name the Helper',
  CN(['cook','farmer','person'],'Helpers work hard for us. We are kind to them and we always say thank you.','Thank our helpers'),
  CH('True or false? Circle.',[['A gardener drives the car.',1],['A cook makes food.',0],['We say thank you to helpers.',0]],TF));
 mo(44,'Tools Helpers Use',
  CN(['broom','bucket','sponge','cooking','potted-plant'],'Helpers use tools. A broom sweeps the floor. A bucket holds water. A sponge cleans dishes. A pan is for cooking.','Tools at home'),
  CP('Who uses it? Circle.',[['cooking','pan',0],['broom','broom',1],['potted-plant','plant pot',2],['automobile','car key',3]],['cook','cleaner','gardener','driver']));
 mo(45,'I Can Help Too',
  CN(['broom','basket','socks','potted-plant'],'Children can help at home too. I can put away my toys, fold my socks, carry the small basket and water the plants.','I can help'),
  CP('Can I do it to help? Circle yes or no.',[['socks','fold my socks',0],['teddy-bear','put away my toys',0],['kitchen-knife','cut with a sharp knife',1],['potted-plant','water a plant',0]],YN));
 mo(46,'Say Thank You',
  CN(['speech-balloon','hugging-face','cook'],'Saying thank you shows we care. We thank everyone who helps us: Ammi, Abbu, the cook, the driver and our friends.','Thank you'),
  CH('What do I say? Circle.',[['The driver takes me to school.',['thank you','sorry'],0],['I want the gardener to show me a flower.',['please','sorry'],0],['I spill milk on the clean floor.',['sorry','thank you'],0],['The cook gives me a snack.',['thank you','please'],0]]),
  DR('Draw a thank you card for a helper.',100));
 mo(47,'A Day at Home',
  CH('When do we do it? Circle.',[['eat breakfast',['morning','night'],0],['go to bed',['morning','night'],1],['eat lunch',['afternoon','night'],0]]),
  F('Write.',['I help at home in the {{morning}}.'],1));
 mo(48,'Safe at Home',
  CN(['fire','kitchen-knife','electric-plug','warning'],'Some things at home are not safe for children. Do not touch the hot stove, sharp knives or plugs. Ask a grown-up for help.','Stay safe'),
  CP('Safe or not safe? Circle.',[['electric-plug','touching a plug',1],['soap','washing my hands',0],['kitchen-knife','playing with a knife',1],['teddy-bear','playing with my teddy',0]],['safe','not safe']));
 mo(49,'Helper Sums',
  CN(['potted-plant','potted-plant','potted-plant','socks','socks'],'We can count when we help. 3 plants to water. 2 socks to fold.','Count as you help'),
  F('Count and write.',['plants: {{3}}','socks: {{2}}'],2));
 mo(50,'How I Help',
  WR('Write or ask a grown-up to help.',['I help at home by ______________________.','My helper chart job is ______________________.'])),
 addPages(S,'Our helpers at home',[
  pg('Helpers at Home Warm-up ★','Start here if helper words are new. Talk about who does each job in your home.','Name helpers at home and their jobs with help.',
   CN(['cook','farmer','automobile'],'cook · gardener · driver','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['cook','{{c}}ook'],['broom','{{b}}room'],['bucket','{{b}}ucket'],['soap','{{s}}oap']],2),
   MA('B. Draw a line.',['cook','gardener','driver'],['plants','car','food']),
   DR('C. Draw a broom.',130)),
  pg('Helpers at Home Challenge ★★★','A grown-up reads each question. Think carefully.','Match helpers, tools and jobs, and stay safe.',
   CH('A. Which one does not belong? Circle it.',[['cook\'s tools',['pan','spoon','car key'],2],['cleaning tools',['broom','sponge','crayon'],2],['gardener\'s tools',['watering can','spade','pillow'],2]]),
   CH('B. Who am I? Circle.',[['I make food in the kitchen.',['cook','driver'],0],['I look after the flowers.',['gardener','guard'],0],['I keep the gate safe at night.',['guard','cook'],0]]),
   CH('C. True or false? Circle.',[['Children can help at home.',0],['We play with sharp knives.',1],['We thank our helpers.',0],['A broom is for cooking.',1]],TF),
   WP('D. Listen and count.',['The cook makes 4 roti. I eat 1. {{3}} roti are left.','I water 2 plants. Abbu waters 3. We water {{5}} plants.'])),
  pg('Topic Test: Helpers at Home (1)','A grown-up reads each question and marks the test out of 20.','Check helpers and their jobs.',
   SC(20,10,16),
   MA('1. Draw a line from the helper to the job. (4 marks)',['cook','driver','gardener','guard'],['makes food','drives the car','waters plants','looks after the gate']),
   CH('2. Who uses it? Circle. (6 marks)',[['a pan',['cook','driver'],0],['a broom',['cleaner','guard'],0],['a plant pot',['driver','gardener'],1],['a car',['driver','cook'],0],['a big spoon',['gardener','cook'],1],['a hose pipe',['gardener','cook'],0]])),
  pg('Topic Test: Helpers at Home (2)','Add up your marks from both pages.','Check helping, safety and saying thank you.',
   CH('3. Helping or not helping? Circle. (4 marks)',[['folding my clothes',['helping','not helping'],0],['leaving toys on the floor',['helping','not helping'],1],['watering the plants',['helping','not helping'],0],['spilling juice and walking away',['helping','not helping'],1]]),
   CP('4. Safe or not safe? Circle. (4 marks)',[['fire','touching the hot stove',1],['soap','washing my hands',0],['electric-plug','playing with a plug',1],['open-book','reading a book',0]],['safe','not safe']),
   DR('5. Draw yourself helping at home. (2 marks)',130),
   HOW),
  pg('Word Mat: Helpers at Home','Keep this mat on the table. Point to each picture and say the word.','Know helpers at home, their tools and ways to help.',
   CN(['cook','farmer','automobile','door'],'cook · gardener · driver · guard','Helpers at home'),
   CN(['broom','bucket','sponge','cooking','soap'],'broom · bucket · sponge · pan · soap','Tools'),
   NO('<b>I can help</b><br>put toys away · make my bed · fold my socks · set the table · water the plants'),
   NO('<b>Stay safe</b><br>Do not touch the hot stove, sharp knives or plugs. Always say <b>thank you</b> to helpers.'),
   BK(['help','cook','driver','gardener','guard','broom','bucket','clean','safe','thank you']),
   DR('Draw a helper at work.',130))]);
 /* second top-up after the fill check */
 mo(29,'Kind or Unkind?',CH('Circle kind or unkind.',[['helping a friend tie a shoe',KU,0],['taking a toy without asking',KU,1]]));
 mo(30,'My Kind Act',F('Finish the sentence.',['I can be kind by ______________________.'],1));
 mo(35,'Kind at Home',F('Write.',['I help my family by ______________________.'],1));
 mo(39,'Counting My Family',WP('',['Ammi makes 3 cups of tea for Abbu, Dada and Dadi. She makes {{3}} cups.','There are 2 boys and 2 girls. There are {{4}} children.']));
 mo(40,'My Family',CN(['man','woman','old-woman','child'],'Every family is special. Some are big and some are small. A family loves and looks after each other.','Every family is special'));
 mo(42,'Who Does It?',F('Write the helper.',['The {{driver}} drives the car.','The {{cook}} makes the food.'],1));
 mo(43,'Name the Helper',MA('Draw a line.',['cook','gardener','driver'],['car','kitchen','garden']));
 mo(47,'A Day at Home',CN(['sunrise','sun','sunset','crescent-moon'],'Every day we help at home. In the morning we make our bed. In the evening we put our toys away.','Helping all day'));
 mo(48,'Safe at Home',CH('Who should do it? Circle.',[['cut the fruit',['a grown-up','me'],0],['put my shoes away',['a grown-up','me'],1],['switch on the iron',['a grown-up','me'],0]]));
 mo(49,'Helper Sums',WP('Listen and count.',['I put 2 cups on the table. Ammi puts 2 more. There are {{4}} cups.','The gardener picks 5 flowers. He gives me 1. He has {{4}} left.']));
 mo(50,'How I Help',CN(['broom','socks','teddy-bear','potted-plant'],'Little hands can help a lot! Sweep, fold socks, tidy toys and water the plants.','Little helpers'));
 {const p=PAGES[S].find(x=>x.title==='Topic Test: Good Manners (1)');if(p)p.blocks.push(DR('Draw two friends sharing. (no marks)',90));}
 {const p=PAGES[S].find(x=>x.title==='Topic Test: Helpers at Home (1)');if(p)p.blocks.push(DR('Draw a helper at home. (no marks)',90));}
});

/* ===== D76: Nursery General Knowledge topics 13 to 15 ===== */
DEPTH.push(({addPages})=>{const S='nursery-gk';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Draw a smiley face or write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const WS=['winter','summer'],CH2=['cold','hot'],LQ=['loud','quiet'],CL=['clean','not clean'],SF=['safe','not safe'],GN=['good','not good'];

 /* ---- Topic 13: Winter in Pakistan ---- */
 mo(51,'Winter Is Here',
  CP('Cold or hot? Circle.',[['snowflake','snow',0],['sun','summer sun',1],['cold-face','I shiver',0],['hot-face','I sweat',1]],CH2),
  F('Write the word.',['In winter the weather is {{cold}}.','In winter the nights are {{long}}.'],1));
 mo(52,'Warm Clothes',
  CN(['coat','scarf','gloves','socks'],'Warm clothes keep the cold out. A coat keeps our body warm, a scarf keeps our neck warm, gloves keep our hands warm and socks keep our feet warm.','Keep warm'),
  MA('Draw a line to where we wear it.',['scarf','gloves','socks','coat'],['hands','neck','body','feet']),
  CH('Which one is warm? Circle.',[['',['coat','shorts'],0],['',['sunglasses','gloves'],1],['',['woolly hat','cap'],0]]));
 mo(53,'Winter or Summer?',
  CN(['snowflake','sun'],'Winter is the cold time of the year. Summer is the hot time of the year. In Pakistan winter comes in December and January.','Two seasons'),
  CH('Winter or summer? Circle.',[['We sit in the sun to get warm.',WS,0],['We switch on the fan.',WS,1],['We sleep under a thick quilt.',WS,0],['We swim to cool down.',WS,1]]),
  F('Write.',['We eat ice cream in {{summer}}.','We wear a coat in {{winter}}.'],1));
 mo(54,'Snow on the Mountains',
  CH('What is snow like? Circle.',[['Snow is ...',['cold','hot'],0],['Snow is ...',['white','green'],0],['Snow is ...',['soft','sharp'],0]]),
  CY('How do we make a snowman? Say the order.',[['snowflake','make a big ball'],['snowman','add a small ball on top'],['carrot','add a nose'],['scarf','add a scarf']]),
  WP('Listen and count.',['Ali makes 2 snowmen. Sara makes 1. They make {{3}} snowmen.']));
 mo(55,'Winter Food',
  CN(['peanuts','tangerine','carrot','bowl-with-spoon'],'In winter we eat foods that warm us up: peanuts, oranges, carrot halwa and hot soup. We drink hot tea and milk.','Winter food'),
  CP('Winter food or summer food? Circle.',[['peanuts','peanuts',0],['watermelon','watermelon',1],['tangerine','oranges',0],['mango','mango',1],['roasted-sweet-potato','sweet potato',0],['soft-ice-cream','ice lolly',1]],WS));
 mo(56,'Foggy Mornings',
  CP('Is it safe? Circle.',[['automobile','a car going slowly in the fog',0],['fire','playing near the fire',1],['coat','wearing a warm coat',0],['bus','playing on the road',1]],SF),
  CH('True or false? Circle.',[['Fog is like a cloud near the ground.',0],['In fog we can see very far.',1],['Cars go slowly in the fog.',0]],TF));
 mo(57,'What Do We Do?',
  CN(['hot-beverage','bed','sun','coat'],'In winter we keep warm. We drink hot drinks, sleep under a thick quilt, sit in the sunshine and wear warm clothes.','Keeping warm'),
  CP('Does it keep us warm? Circle yes or no.',[['hot-beverage','hot tea',0],['soft-ice-cream','ice cream',1],['coat','a coat',0],['shorts','shorts',1],['sun','sunshine',0],['socks','socks',0]],YN),
  F('Write.',['We drink hot {{soup}}.','We sit in the {{sun}}.'],1));
 mo(58,'A Cold Morning',
  CN(['sunrise','socks','coat','scarf'],'On a cold morning we get ready step by step. First we put on socks, then a coat and then a scarf. Now we are warm!','Getting ready'),
  CH('What comes first? Circle.',[['',['socks','shoes'],0],['',['coat','scarf'],0],['',['wake up','go to school'],0]]),
  MA('Draw a line.',['I wake up','I put on','I drink','I go'],['in my bed','my warm coat','hot milk','to school']));
 mo(59,'Winter Sums',
  CN(['gloves','socks'],'Gloves and socks come in pairs. A pair is 2. Two pairs of socks make 4 socks.','Pairs'),
  F('Count and write.',['1 pair of gloves = {{2}} gloves','2 pairs of socks = {{4}} socks'],1),
  WP('',['Ammi makes 3 cups of tea and 2 cups of milk. That is {{5}} cups.']));
 mo(60,'Me in Winter',
  CH('What do I wear in winter? Circle yes or no.',[['a coat',0],['shorts',1],['a scarf',0]],YN),
  WR('Write or ask a grown-up to help.',['In winter I like to ______________________.']));
 addPages(S,'Winter in Pakistan',[
  pg('Winter Warm-up ★','Start here if winter words are new. Look out of the window each morning and talk about the weather.','Name winter things with help.',
   CN(['snowflake','coat','hot-beverage'],'snow · coat · hot tea','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['coat','{{c}}oat'],['scarf','{{s}}carf'],['socks','{{s}}ocks'],['snowman','{{s}}nowman']],2),
   CP('B. Is it cold? Circle yes or no.',[['snowflake','snow',0],['sun','summer sun',1],['cold-face','a cold face',0]],YN),
   DR('C. Draw a snowman.',130)),
  pg('Winter Challenge ★★★','A grown-up reads each question. Think carefully.','Sort winter things, spot the odd one out and solve winter puzzles.',
   CH('A. Which one does not belong in winter? Circle it.',[['',['coat','scarf','swimming'],2],['',['ice cream','hot tea','soup'],0],['',['gloves','sunglasses','socks'],1]]),
   CH('B. What am I? Circle.',[['I am white and cold. I fall in the mountains.',['snow','rain'],0],['I am like a cloud near the ground.',['fog','sun'],0],['I am orange and juicy. You eat me in winter.',['orange','mango'],0],['I keep your hands warm.',['gloves','socks'],0]]),
   CH('C. True or false? Circle.',[['It snows in Murree and Swat.',0],['Winter days are long and hot.',1],['We sit near the heater with a grown-up.',0],['We drink hot tea in winter.',0]],TF),
   WP('D. Listen and count.',['There are 4 gloves. That is {{2}} pairs.','Abbu buys 5 oranges. We eat 2. {{3}} are left.'])),
  pg('Topic Test: Winter (1)','A grown-up reads each question and marks the test out of 20.','Check winter weather and warm clothes.',
   SC(20,10,16),
   CP('1. Winter or summer? Circle. (6 marks)',[['scarf','scarf',0],['watermelon','watermelon',1],['coat','coat',0],['sunglasses','sunglasses',1],['hot-beverage','hot tea',0],['soft-ice-cream','ice cream',1]],WS),
   MA('2. Draw a line to where we wear it. (4 marks)',['gloves','scarf','socks','coat'],['hands','neck','feet','body'])),
  pg('Topic Test: Winter (2)','Add up your marks from both pages.','Check snow, fog, winter food and keeping safe.',
   CH('3. Circle the right word. (4 marks)',[['Snow is ...',['cold','hot'],0],['In fog it is hard to ...',['see','eat'],0],['Winter nights are ...',['long','short'],0],['It snows in the ...',['mountains','sea'],0]]),
   CP('4. Safe or not safe? Circle. (4 marks)',[['fire','touching the heater',1],['coat','wearing a warm coat',0],['bus','running on a foggy road',1],['hot-beverage','drinking warm milk',0]],SF),
   DR('5. Draw a winter food you like. (2 marks)',130),
   HOW),
  pg('Word Mat: Winter in Pakistan','Keep this mat on the table. Point to each picture and say the word.','Know winter words, clothes and food.',
   CN(['snowflake','snow-capped-mountain','snowman','fog'],'snow · mountains · snowman · fog','Winter weather'),
   CN(['coat','scarf','gloves','socks'],'coat · scarf · gloves · socks','Warm clothes'),
   CN(['peanuts','tangerine','carrot','hot-beverage'],'peanuts · oranges · carrot halwa · hot tea','Winter food'),
   NO('<b>Winter facts</b><br>Winter is cold. Days are short and nights are long. It snows in the mountains, like Murree and Swat. Some mornings are foggy.'),
   BK(['winter','cold','snow','fog','coat','scarf','gloves','socks','peanuts','quilt']),
   DR('Draw yourself on a cold day.',110))]);

 /* ---- Topic 14: Water and keeping clean ---- */
 mo(61,'We Need Water',
  CP('Who needs water? Circle yes or no.',[['girl','children',0],['potted-plant','plants',0],['cow','animals',0],['rock','a rock',1]],YN),
  F('Write.',['We {{drink}} water every day.','Plants need {{water}} to grow.'],1));
 mo(62,'Uses of Water',
  CN(['potable-water','bathtub','soap','potted-plant'],'We use water in many ways. We drink it, we bathe in it, we wash our hands and clothes with it and we water the plants.','Water helps us'),
  MA('Draw a line.',['We drink','We wash','We water','We cook'],['our hands','the plants','a glass of water','rice in water']),
  CH('Do we use water for it? Circle yes or no.',[['washing clothes',0],['reading a book',1],['brushing teeth',0]],YN));
 mo(63,'Wash Your Hands',
  CH('Circle the right word.',[['We wash hands with ...',['soap','mud'],0],['We rub our hands and count to ...',['20','2'],0],['Then we ...',['dry them','lick them'],0]]),
  F('Write.',['Soap makes {{bubbles}}.'],1));
 mo(64,'When Do We Wash?',
  CP('Wash your hands? Circle yes or no.',[['fork-and-knife-with-plate','before eating',0],['soccer-ball','after playing outside',0],['dog-face','after touching a pet',0],['open-book','before reading a book',1]],YN),
  F('Write.',['Germs are very {{tiny}}.'],1));
 mo(65,'Clean Things',
  CN(['toothbrush','soap','shower','sponge'],'These things help us keep clean. A toothbrush cleans our teeth. Soap and a shower clean our body. A sponge cleans dishes.','Keeping clean'),
  MA('Draw a line.',['toothbrush','soap','shower','sponge'],['teeth','hands','body','dishes']),
  CH('Which one keeps us clean? Circle.',[['',['soap','sweets'],0],['',['mud','toothbrush'],1],['',['shower','crayon'],0]]));
 mo(66,'Clean or Not Clean?',
  CN(['soap','toothbrush','bathtub'],'Clean habits keep germs away. We brush our teeth, take a bath, cut our nails and wear clean clothes.','Clean habits'),
  CP('Clean or not clean? Circle.',[['toothbrush','brushing teeth',0],['bathtub','taking a bath',0],['dog-face','a muddy dog on the bed',1],['socks','wearing dirty socks again',1]],CL));
 mo(67,'Save Water',
  CP('Good or not good? Circle.',[['potable-water','a dripping tap',1],['bucket','a bucket bath',0],['potted-plant','watering a plant with a cup',0],['bathtub','a tap running all day',1]],GN),
  F('Write.',['We turn off the {{tap}}.','Water is {{precious}}.'],1));
 mo(68,'Match It',
  CN(['toothbrush','soap','bucket','broom'],'Each thing has a job. We use the right thing to keep ourselves and our home clean.','The right job'),
  CH('What do we use? Circle.',[['to clean our teeth',['toothbrush','broom'],0],['to sweep the floor',['broom','soap'],0],['to wash our hands',['soap','bucket'],0],['to carry water',['bucket','toothbrush'],0]]));
 mo(69,'Water Sums',
  CN(['droplet','droplet','droplet'],'We can count when we use water. 1 glass, 2 glasses, 3 glasses of water.','Count with water'),
  F('Count and write.',['glasses of water: 3 and 2 more = {{5}}','buckets: 2 and 1 more = {{3}}'],1),
  WP('',['There are 4 toothbrushes in the cup. Abbu takes 1. {{3}} are left.']));
 mo(70,'I Keep Clean',
  CH('Do I do it? Circle yes or no.',[['I brush my teeth.',0],['I wash my hands with soap.',0],['I take a bath.',0]],YN),
  WR('Write or ask a grown-up to help.',['I keep clean by ______________________.']));
 addPages(S,'Water and keeping clean',[
  pg('Keeping Clean Warm-up ★','Start here if these words are new. Say each word at bath time and when you wash hands together.','Name water and clean things with help.',
   CN(['droplet','soap','toothbrush'],'water · soap · toothbrush','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['soap','{{s}}oap'],['bucket','{{b}}ucket'],['toothbrush','{{t}}oothbrush'],['droplet','{{w}}ater']],2),
   MA('B. Draw a line.',['soap','toothbrush','water'],['teeth','drink','hands']),
   DR('C. Draw a bar of soap with bubbles.',130)),
  pg('Keeping Clean Challenge ★★★','A grown-up reads each question. Think carefully.','Know when to wash, save water and spot the odd one out.',
   CH('A. Which one does not keep us clean? Circle it.',[['',['soap','shower','mud'],2],['',['toothbrush','sweets','sponge'],1],['',['towel','bubbles','dirty socks'],2]]),
   CH('B. What am I? Circle.',[['I make bubbles on your hands.',['soap','sponge'],0],['I clean your teeth.',['toothbrush','broom'],0],['I hold water for a bath.',['bucket','cup'],0],['I am tiny and make us ill. Soap washes me away.',['germs','bubbles'],0]]),
   CH('C. True or false? Circle.',[['We wash hands before we eat.',0],['We leave the tap running.',1],['Dirty water is good to drink.',1],['Plants need water.',0]],TF),
   CY('D. Say the order. How do we wash our hands?',[['droplet','wet'],['soap','soap'],['bubbles','rub'],['hand-with-fingers-splayed','dry']])),
  pg('Topic Test: Keeping Clean (1)','A grown-up reads each question and marks the test out of 20.','Check uses of water and washing hands.',
   SC(20,10,16),
   MA('1. Draw a line. (4 marks)',['toothbrush','soap','bucket','broom'],['cleans teeth','cleans hands','holds water','cleans the floor']),
   CP('2. Wash your hands? Circle yes or no. (6 marks)',[['fork-and-knife-with-plate','before eating',0],['soccer-ball','after playing outside',0],['dog-face','after touching a pet',0],['sleeping-face','while I sleep',1],['toilet','after the toilet',0],['television','while watching TV',1]],YN)),
  pg('Topic Test: Keeping Clean (2)','Add up your marks from both pages.','Check clean habits and saving water.',
   CH('3. Clean or not clean? Circle. (4 marks)',[['brushing teeth',CL,0],['muddy shoes on the bed',CL,1],['taking a bath',CL,0],['licking dirty fingers',CL,1]]),
   CH('4. Good or not good? Circle. (4 marks)',[['turning off the tap',GN,0],['a dripping tap',GN,1],['using a bucket to wash the car',GN,0],['playing with the hose a long time',GN,1]]),
   DR('5. Draw yourself brushing your teeth. (2 marks)',130),
   HOW),
  pg('Word Mat: Water and Keeping Clean','Keep this mat on the table. Point to each picture and say the word.','Know water words, clean things and when to wash.',
   CN(['potable-water','bathtub','potted-plant','droplet'],'drink · bath · water the plants · water','We use water'),
   CN(['soap','toothbrush','shower','sponge','bucket'],'soap · toothbrush · shower · sponge · bucket','Clean things'),
   NO('<b>Wash your hands</b><br>before we eat · after the toilet · after playing outside · after touching a pet'),
   NO('<b>Save water</b><br>Turn off the tap while you brush. Use a bucket, not a pipe. Fix a dripping tap.'),
   BK(['water','soap','wash','clean','germs','tap','bath','brush','dry','save']),
   DR('Draw something you clean every day.',110))]);

 /* ---- Topic 15: Sounds around us ---- */
 mo(71,'We Hear Sounds',
  CP('Does it make a sound? Circle yes or no.',[['bell','a bell',0],['dog-face','a dog',0],['rock','a rock',1],['drum','a drum',0]],YN),
  F('Write.',['We hear with our {{ears}}.'],1));
 mo(72,'Animal Sounds',
  CN(['cow','duck','dog-face','rooster'],'Animals make sounds. A cow says moo, a duck says quack, a dog says woof and a rooster says cock-a-doodle-doo in the morning.','Animal sounds'),
  MA('Draw a line.',['cat','sheep','rooster','lion'],['baa','roar','meow','cock-a-doodle-doo']),
  CH('Who says it? Circle.',[['moo',['cow','duck'],0],['woof',['dog','bird'],0],['quack',['cat','duck'],1]]));
 mo(73,'Loud or Quiet?',
  CN(['speaker-high-volume','speaker-low-volume'],'Some sounds are loud, like a drum or a siren. Some sounds are quiet, like a whisper or a mouse. We use a quiet voice when a baby sleeps.','Loud and quiet'),
  CH('Loud or quiet? Circle.',[['a whisper',LQ,1],['a big bang',LQ,0],['a ticking clock',LQ,1],['a shout',LQ,0]]));
 mo(74,'Sounds at Home',
  CP('What makes the sound? Circle.',[['telephone','ring ring',0],['alarm-clock','tick tock',1],['door','knock knock',2]],['phone','clock','door']),
  F('Write.',['The clock goes tick {{tock}}.','The phone goes {{ring}} ring.'],1));
 mo(75,'Home or Outside?',
  CN(['television','automobile'],'At home we hear the TV, the phone and the fan. Outside we hear cars, buses, birds and the wind.','Where is the sound?'),
  CH('Where do we hear it? Circle.',[['a bus horn',['home','outside'],1],['a whistling kettle',['home','outside'],0],['a train',['home','outside'],1]]));
 mo(76,'Sounds That Help Us',
  CP('What does the sound tell us? Circle.',[['ambulance','a siren',0],['alarm-clock','an alarm',1],['bell','the school bell',2]],['move out of the way','wake up','time for class']),
  F('Write.',['The {{siren}} says move out of the way.'],1));
 mo(77,'Music Sounds',
  CN(['drum','bell','guitar','trumpet'],'We make music in different ways. We bang a drum, ring a bell, strum a guitar and blow a trumpet. We can clap and sing too!','Making music'),
  CH('How do we play it? Circle.',[['drum',['bang it','blow it'],0],['trumpet',['bang it','blow it'],1],['bell',['ring it','strum it'],0],['guitar',['blow it','strum it'],1]]));
 mo(78,'Sort the Sounds',
  CN(['cow','automobile'],'Animals make sounds like moo and baa. Machines make sounds like beep and vroom.','Animal or machine?'),
  CP('Animal or machine? Circle.',[['duck','quack',0],['ambulance','nee naw',1],['ewe','baa',0],['telephone','ring',1],['bird','tweet',0],['automobile','vroom',1]],['animal','machine']));
 mo(79,'Sound Stories',
  CN(['clapping-hands','clapping-hands','clapping-hands'],'We can count sounds. Clap 3 times: one, two, three!','Count the claps'),
  F('Count and write.',['clap 2 times and 2 more = {{4}} claps','bell rings 1 time and 2 more = {{3}} rings'],1),
  WP('',['2 cows say moo and 2 ducks say quack. That is {{4}} animals.']));
 mo(80,'My Loud Sound',
  CH('Loud or quiet? Circle.',[['a lion roar',LQ,0],['a soft whisper',LQ,1]]),
  WR('Write or ask a grown-up to help.',['My favourite sound is ______________________.']));
 addPages(S,'Sounds around us',[
  pg('Sounds Warm-up ★','Start here if sound words are new. Sit quietly together and name the sounds you hear.','Name sounds and what makes them with help.',
   CN(['ear','bell','drum'],'ear · bell · drum','Look and say'),
   FP('A. Say the word. Trace the first letter.',[['bell','{{b}}ell'],['drum','{{d}}rum'],['ear','{{e}}ar'],['duck','{{d}}uck']],2),
   MA('B. Draw a line.',['cow','duck','dog'],['quack','woof','moo']),
   DR('C. Draw your ears.',130)),
  pg('Sounds Challenge ★★★','A grown-up reads each question. Think carefully.','Match sounds to their makers, sort loud and quiet and spot the odd one out.',
   CH('A. Which one does not make a sound? Circle it.',[['',['bell','drum','pillow'],2],['',['dog','rock','duck'],1],['',['phone','clock','crayon'],2]]),
   CH('B. What am I? Circle.',[['I ring at school when it is time.',['bell','drum'],0],['I say nee naw. Move out of my way!',['ambulance','bicycle'],0],['I go tick tock on the wall.',['clock','phone'],0],['I say cock-a-doodle-doo in the morning.',['rooster','cow'],0]]),
   CH('C. True or false? Circle.',[['We hear with our eyes.',1],['A mouse is quiet.',0],['We shout when a baby sleeps.',1],['A siren tells us to move away.',0]],TF),
   WP('D. Listen and count.',['The bell rings 3 times and then 2 more. It rings {{5}} times.','4 birds sing. 1 flies away. {{3}} birds sing.'])),
  pg('Topic Test: Sounds (1)','A grown-up reads each question and marks the test out of 20.','Check animal sounds and loud and quiet sounds.',
   SC(20,10,16),
   MA('1. Draw a line to the sound. (4 marks)',['cow','duck','dog','cat'],['moo','quack','woof','meow']),
   CP('2. Loud or quiet? Circle. (6 marks)',[['drum','a drum',0],['mouse','a mouse',1],['ambulance','a siren',0],['feather','a feather',1],['fire-engine','a fire engine',0],['sleeping-face','a sleeping baby',1]],LQ)),
  pg('Topic Test: Sounds (2)','Add up your marks from both pages.','Check home sounds, helpful sounds and music.',
   CH('3. Home or outside? Circle. (4 marks)',[['the TV',['home','outside'],0],['a bus horn',['home','outside'],1],['the phone',['home','outside'],0],['a train',['home','outside'],1]]),
   CH('4. Circle the right one. (4 marks)',[['We hear with our ...',['ears','nose'],0],['We bang a ...',['drum','trumpet'],0],['An alarm clock helps us ...',['wake up','eat'],0],['A siren says ...',['move away','come close'],0]]),
   DR('5. Draw something that makes music. (2 marks)',130),
   HOW),
  pg('Word Mat: Sounds Around Us','Keep this mat on the table. Point to each picture and make the sound.','Know sound words, animal sounds and loud and quiet.',
   CN(['ear','speaker-high-volume','speaker-low-volume'],'We hear with our ears. Sounds can be loud or quiet.','Hearing'),
   CN(['cow','duck','dog-face','cat','rooster'],'moo · quack · woof · meow · cock-a-doodle-doo','Animal sounds'),
   CN(['drum','bell','guitar','trumpet'],'bang · ring · strum · blow','Music'),
   NO('<b>Helpful sounds</b><br>siren: move out of the way · school bell: time for class · alarm clock: wake up'),
   BK(['sound','ear','loud','quiet','bell','drum','siren','music','listen','whisper']),
   DR('Draw something you can hear.',110))]);
 /* second top-up after the fill check */
 mo(59,'Winter Sums',WP('',['Sara has 2 oranges. Ali has 2. They have {{4}} oranges.']));
 mo(63,'Wash Your Hands',CH('Clean hands or dirty hands? Circle.',[['after soap and water',['clean','dirty'],0],['after playing in mud',['clean','dirty'],1]]));
 mo(66,'Clean or Not Clean?',F('Write.',['I brush my {{teeth}} every morning.'],1));
 mo(68,'Match It',F('Write.',['A {{broom}} sweeps the floor.'],1));
 mo(69,'Water Sums',WP('',['2 ducks swim in the pond. 1 more comes. {{3}} ducks swim.']));
 mo(75,'Home or Outside?',F('Write.',['Outside I hear a {{bus}}.'],1));
 mo(77,'Music Sounds',F('Write.',['We bang the {{drum}}.'],1));
 mo(79,'Sound Stories',WP('',['The dog barks 2 times. Then it barks 2 more. It barks {{4}} times.']));
 mo(80,'My Loud Sound',F('Write.',['A lion makes a {{loud}} sound.'],1));
 {const p=PAGES[S].find(x=>x.title==='Word Mat: Water and Keeping Clean');if(p)p.blocks.push(NO('<b>Clean habits</b><br>brush teeth · take a bath · cut nails · wear clean clothes'));}

});
