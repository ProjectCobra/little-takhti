/* Content depth for this grade: DEPTH.push(({more,addPages,addPaper})=>{...}). See depth_g1.js and CLAUDE.md "Content depth". */

/* P5: Grade 3 Term 2 Practice Papers. 10 pages each, marks on every question, total and star bands on page 1,
   the "How did I do?" line on page 10. They cover each subject's five term 2 topics (topics 11 to 15). Original questions only.
   The total is worked out from the "(n marks)" in each heading, so it always matches the questions. */
DEPTH.push(({addPaper})=>{
 const UD=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
 const SC=n=>NO(`Score: ______ / ${n}<br>★ 0 to ${Math.floor(n/2)-1} keep practising &nbsp; ★★ ${Math.floor(n/2)} to ${Math.round(n*0.78)-1} good work &nbsp; ★★★ ${Math.round(n*0.78)} to ${n} super!`);
 const SCU=n=>NO(`نمبر: ______ / ${UD(n)}<br>★ ۰ سے ${UD(Math.floor(n/2)-1)}: اور مشق کریں &nbsp; ★★ ${UD(Math.floor(n/2))} سے ${UD(Math.round(n*0.78)-1)}: اچھا کام &nbsp; ★★★ ${UD(Math.round(n*0.78))} سے ${UD(n)}: شاباش!`);
 const HOW=["How did I do?",["I can ____________________. I will practise ____________________."]];
 const HOWU=["میں نے کیسا کیا؟",["مجھے ____________________ آتا ہے۔ میں ____________________ کی اور مشق کروں گا / گی۔"]];
 const L="______________________________________________________";
 const paper=(sid,pages,ur)=>{
  let t=0;
  pages.forEach(p=>p.blocks.forEach(b=>{const h=b.h||"";let m=h.match(/\((\d+) marks?\)/);if(m)t+=+m[1];
   m=h.match(/\(([۰-۹]+) نمبر\)/);if(m)t+=+[...m[1]].map(c=>"۰۱۲۳۴۵۶۷۸۹".indexOf(c)).join("");}));
  pages[0].blocks.unshift(ur?SCU(t):SC(t));
  pages[0].instr=ur?`ہر سوال کریں۔ کل ${UD(t)} نمبر ہیں۔ پرچہ دس صفحوں کا ہے۔`:`Answer every question. Show your working where you can. Mark it out of ${t}. This paper has ten pages.`;
  addPaper(sid,pages);
 };

 /* ---------- Maths: multiplying 2-digit numbers, long division, equivalent fractions, area and perimeter, Roman numerals ---------- */
 paper("g3-maths",[
  pg("Maths Practice Paper (1)","","Practise multiplying 2-digit numbers for the term 2 test.",
   F("1. Multiply by 10 and 100. (4 marks)",["23 × 10 = {{230}}","45 × 100 = {{4500}}","70 × 10 = {{700}}","8 × 100 = {{800}}"],2),
   F("2. Use a fact you know. (4 marks)",["3 × 4 = 12, so 30 × 4 = {{120}}","2 × 6 = 12, so 20 × 6 = {{120}}","4 × 5 = 20, so 40 × 5 = {{200}}","6 × 3 = 18, so 60 × 3 = {{180}}"],2),
   F("3. Split the tens and ones, then add. (4 marks)",["23 × 4 = 80 + 12 = {{92}}","34 × 3 = {{90}} + 12 = 102","15 × 6 = 60 + {{30}} = 90","42 × 5 = 200 + 10 = {{210}}"],2),
   CH("4. Right or wrong? Circle. (4 marks)",[["25 × 4 = 100",0],["13 × 3 = 33",1],["50 × 6 = 300",0],["11 × 5 = 65",1]],["right","wrong"])),
  pg("Maths Practice Paper (2)","Use the column method. Multiply the ones first and carry.","Practise the column method, word problems and estimating.",
   CN(["pencil","notebook"],"26 × 3: 6 × 3 = 18, write 8 and carry 1 ten. 2 tens × 3 = 6 tens, add the 1 carried = 7 tens. The answer is 78.","Column method"),
   F("5. Multiply. Show your working. (6 marks)",["26 × 3 = {{78}}","47 × 2 = {{94}}","35 × 4 = {{140}}","58 × 3 = {{174}}","63 × 5 = {{315}}","29 × 6 = {{174}}"],3),
   WP("6. Word problems. (4 marks)",["A box holds 24 eggs. 5 boxes hold {{120}} eggs.","A bus has 48 seats. 3 buses have {{144}} seats.","A mango costs Rs 35. 4 mangoes cost Rs {{140}}.","A year has 52 weeks. 2 years have {{104}} weeks."]),
   CH("7. Round to the nearest 10 to estimate. Circle. (3 marks)",[["29 × 4 is about ...",["120","80"],0],["51 × 6 is about ...",["300","600"],0],["38 × 5 is about ...",["150","200"],1]])),
  pg("Maths Practice Paper (3)","Division shares a number into equal groups.","Practise division facts, fact families and remainders.",
   F("8. Divide. (8 marks)",["24 ÷ 4 = {{6}}","35 ÷ 5 = {{7}}","56 ÷ 8 = {{7}}","63 ÷ 9 = {{7}}","72 ÷ 8 = {{9}}","48 ÷ 6 = {{8}}","81 ÷ 9 = {{9}}","42 ÷ 7 = {{6}}"],4),
   F("9. Use the multiplication fact. (4 marks)",["10 × 6 = 60, so 60 ÷ 10 = {{6}}","7 × 6 = 42, so 42 ÷ 6 = {{7}}","9 × 4 = 36, so 36 ÷ 9 = {{4}}","8 × 5 = 40, so 40 ÷ {{5}} = 8"],1),
   F("10. Divide. Write the remainder. (6 marks)",["17 ÷ 5 = {{3 r 2}}","23 ÷ 4 = {{5 r 3}}","29 ÷ 3 = {{9 r 2}}","38 ÷ 6 = {{6 r 2}}","45 ÷ 7 = {{6 r 3}}","50 ÷ 8 = {{6 r 2}}"],2),
   MA("11. Match the word to its meaning. Write the letter in the box. (3 marks)",["dividend","divisor","quotient"],["the number we divide","the number we divide by","the answer"])),
  pg("Maths Practice Paper (4)","Use short division. Check by multiplying back.","Practise short division and division word problems.",
   F("12. Short division. (4 marks)",["72 ÷ 3 = {{24}}","84 ÷ 4 = {{21}}","96 ÷ 4 = {{24}}","65 ÷ 5 = {{13}}"],2),
   WP("13. Word problems. Think: round up or down? (4 marks)",["30 children go on a trip. A van holds 8 children. They need {{4}} vans.","45 eggs are packed in boxes of 6. {{7}} boxes are full.","Rs 84 is shared equally between 4 children. Each gets Rs {{21}}.","96 pencils are put in packs of 8. There are {{12}} packs."]),
   CH("14. Check by multiplying. Right or wrong? Circle. (3 marks)",[["96 ÷ 4 = 24",0],["75 ÷ 5 = 14",1],["68 ÷ 2 = 34",0]],["right","wrong"]),
   CH("15. Circle the right answer. (2 marks)",[["26 ÷ 4 has a remainder of ...",["2","6"],0],["A remainder must be ... the divisor.",["smaller than","bigger than"],0]])),
  pg("Maths Practice Paper (5)","Equivalent fractions show the same amount.","Practise equivalent fractions and simplifying.",
   CN(["chocolate-bar","balance-scale"],"1/2 = 2/4 = 4/8. To make an equivalent fraction, multiply the top and the bottom by the same number. To simplify, divide them both by the same number.","Equivalent fractions"),
   F("16. Fill in the missing number. (6 marks)",["1/2 = {{2}}/4","1/3 = 2/{{6}}","3/4 = {{6}}/8","2/5 = 4/{{10}}","1/4 = {{3}}/12","2/3 = 6/{{9}}"],3),
   F("17. Write in its simplest form. (8 marks)",["4/8 = {{1/2}}","6/9 = {{2/3}}","5/10 = {{1/2}}","6/8 = {{3/4}}","2/4 = {{1/2}}","3/12 = {{1/4}}","8/10 = {{4/5}}","9/12 = {{3/4}}"],4),
   CH("18. Equivalent or not? Circle. (5 marks)",[["1/2 and 3/6",0],["2/3 and 3/4",1],["2/8 and 1/4",0],["3/9 and 1/3",0],["4/5 and 8/12",1]],["equivalent","not equivalent"])),
  pg("Maths Practice Paper (6)","Find fractions of amounts. Compare fractions.","Practise fractions of amounts, comparing and word problems.",
   F("19. Find the fraction of the amount. (6 marks)",["1/4 of 20 = {{5}}","3/4 of 20 = {{15}}","1/3 of 18 = {{6}}","2/3 of 18 = {{12}}","1/5 of 35 = {{7}}","2/5 of 35 = {{14}}"],2),
   F("20. Write >, < or =. (4 marks)",["3/4 {{>}} 5/8","1/2 {{=}} 4/8","2/6 {{<}} 1/2","2/3 {{>}} 4/9"],4),
   WP("21. Word problems. (3 marks)",["A cake has 8 equal slices. Hina eats 2 slices. That is 2/8, the same as {{1/4}} of the cake.","24 children are in a class. 1/2 of them walk to school. {{12}} children walk.","Ali has Rs 40. He spends 3/4 of it. He spends Rs {{30}}."]),
   CH("22. Circle the bigger fraction. (2 marks)",[["",["1/3","1/5"],0],["",["3/10","1/2"],1]])),
  pg("Maths Practice Paper (7)","Perimeter is the distance around a shape. Area is the space inside it.","Practise perimeter and area.",
   NO("Perimeter: add all the sides (cm, m). Area of a rectangle: length × width (sq cm, sq m)."),
   F("23. Find the perimeter. (4 marks)",["a rectangle 6 cm by 4 cm: {{20}} cm","a square with sides of 5 cm: {{20}} cm","a rectangle 10 m by 3 m: {{26}} m","a triangle with sides 4 cm, 5 cm and 6 cm: {{15}} cm"],2),
   F("24. Find the area. (4 marks)",["a rectangle 5 cm by 3 cm: {{15}} sq cm","a square with sides of 4 cm: {{16}} sq cm","a rectangle 7 cm by 2 cm: {{14}} sq cm","a rectangle 9 m by 4 m: {{36}} sq m"],2),
   CH("25. Area or perimeter? Circle. (5 marks)",[["paint to cover a wall",0],["a carpet to cover a floor",0],["a fence around a garden",1],["tiles for a bathroom wall",0],["a ribbon around the edge of a card",1]],["area","perimeter"])),
  pg("Maths Practice Paper (8)","Use what you know to find missing sides and solve problems.","Practise area and perimeter problems.",
   WP("26. Find the missing side. (3 marks)",["A rectangle has an area of 24 sq cm and a length of 6 cm. Its width is {{4}} cm.","A square has a perimeter of 32 cm. Each side is {{8}} cm.","A rectangle has a perimeter of 18 cm and a length of 5 cm. Its width is {{4}} cm."]),
   WP("27. Word problems. (4 marks)",["A garden is 8 m long and 5 m wide. A fence around it is {{26}} m long.","Tiles are 1 m by 1 m. A floor 6 m by 4 m needs {{24}} tiles.","A square photo frame has sides of 15 cm. Its perimeter is {{60}} cm.","A room is 5 m by 5 m. Carpet costs Rs 100 for each sq m. The carpet costs Rs {{2500}}."]),
   CH("28. True or false? Circle. (2 marks)",[["A 6 by 2 rectangle and a 4 by 3 rectangle have the same area.",0],["They also have the same perimeter.",1]],TF)),
  pg("Maths Practice Paper (9)","Roman numerals use letters for numbers.","Practise reading and writing Roman numerals.",
   CN(["classical-building","mantelpiece-clock"],"I = 1, V = 5, X = 10, L = 50, C = 100. Same or smaller letter after: add (VI = 6). Smaller letter before a bigger one: take away (IV = 4, XC = 90).","Roman numerals"),
   F("29. Write the number. (8 marks)",["III = {{3}}","VII = {{7}}","XIV = {{14}}","XIX = {{19}}","XL = {{40}}","LXXV = {{75}}","XXII = {{22}}","LV = {{55}}"],4),
   F("30. Write the Roman numeral. (8 marks)",["8 = {{VIII}}","12 = {{XII}}","24 = {{XXIV}}","39 = {{XXXIX}}","50 = {{L}}","90 = {{XC}}","16 = {{XVI}}","45 = {{XLV}}"],4),
   CH("31. Right or wrong? Circle. (5 marks)",[["IIII = 4",1],["IX = 9",0],["VV = 10",1],["XV = 15",0],["IC = 99",1]],["right","wrong"])),
  pg("Maths Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about multiplying, dividing, fractions, area and Roman numerals.",
   CH("32. True or false? Circle. (4 marks)",[["40 × 10 = 400",0],["3/6 is the same as 1/2",0],["37 ÷ 5 = 7 r 3",1],["XC means 110",1]],TF),
   F("33. Spot the mistake. Write the right answer. (3 marks)",["Bilal says 23 × 4 = 82. The right answer is {{92}}.","Sara says 50 ÷ 6 = 8 r 4. The right answer is {{8 r 2}}.","Umar says a square with 7 cm sides has a perimeter of 28 sq cm. The right unit is {{cm}}."],1),
   WP("34. Two-step problems. (2 marks)",["Pencils cost Rs 15 each. Ayan buys 6 and pays with Rs 100. His change is Rs {{10}}.","96 apples are packed in bags of 8. Each bag sells for Rs 50. The shop gets Rs {{600}}."]),
   WR(...HOW))
 ]);

 /* ---------- English (Grade 4 level): adverbs and adverbials, figurative language, persuasive writing, poetry, non-fiction reading ---------- */
 paper("g3-english",[
  pg("English Practice Paper (1)","","Practise reading a non-fiction text for the term 2 test.",
   PA("The Markhor\nThe markhor is the national animal of Pakistan. It is a wild goat that lives high in the mountains of the north. The males have long horns that twist like corkscrews. Markhor are excellent climbers. They leap from rock to rock to escape snow leopards. In winter they move down the mountains to find food. Today local people protect them, so their numbers are growing again."),
   CH("1. Circle the right answer. (4 marks)",[["What is a markhor?",["a wild goat","a wild sheep"],0],["Where does it live?",["in deserts","high in the mountains"],1],["Which animal hunts it?",["the snow leopard","the eagle"],0],["Why are there more markhor today?",["new roads were built","local people protect them"],1]]),
   CH("2. Fact or opinion? Circle. (2 marks)",[["The markhor is the national animal of Pakistan.",0],["The markhor is the most beautiful animal in the world.",1]],["fact","opinion"])),
  pg("English Practice Paper (2)","Adverbs and adverbials tell us how, when, where, how often or how much.","Practise adverbs, fronted adverbials and adverbs of degree.",
   CH("3. What does the adverb tell us? Circle. (4 marks)",[["She rarely eats sweets.",3],["The guests arrived early.",1],["He wrote neatly.",0],["Our cousins live nearby.",2]],["how","when","where","how often"]),
   F("4. Complete the table. (4 marks)",["fast, faster, {{fastest}}","carefully, {{more carefully}}, most carefully","well, {{better}}, best","badly, worse, {{worst}}"],2),
   F("5. Add the comma. Write the word that comes just before it. (3 marks)",["After lunch we played cricket. → After {{lunch}}, we played cricket.","With a loud bang the door closed. → With a loud {{bang}}, the door closed.","Every morning Dada Jan walks in the park. → Every {{morning}}, Dada Jan walks in the park."],1),
   BK(["too","extremely","hardly"]),
   F("6. Choose an adverb of degree. (3 marks)",["The tea is {{too}} hot to drink.","K2 is an {{extremely}} high mountain.","It was so dark that I could {{hardly}} see."],1)),
  pg("English Practice Paper (3)","Figurative language paints a picture in the reader's mind.","Practise similes, metaphors, personification and idioms.",
   CH("7. Simile or metaphor? Circle. (4 marks)",[["The moon was a silver coin.",1],["He was as brave as a lion.",0],["The classroom was a zoo.",1],["Her eyes shone like stars.",0]],["simile","metaphor"]),
   MA("8. Match the word to its meaning. Write the letter in the box. (3 marks)",["onomatopoeia","alliteration","hyperbole"],["a word that sounds like its noise","nearby words start the same","a huge exaggeration"]),
   BK(["very hard","very easy","very rarely","very nervous"]),
   F("9. What does the idiom mean? (4 marks)",["I have butterflies in my tummy. → I feel {{very nervous}}.","It is raining cats and dogs. → raining {{very hard}}","The test was a piece of cake. → {{very easy}}","We eat out once in a blue moon. → {{very rarely}}"],1)),
  pg("English Practice Paper (4)","Persuasive writing tries to make the reader agree or act.","Practise facts, opinions, persuasive tricks and linking words.",
   CH("10. Fact or opinion? Circle. (4 marks)",[["Lahore has a famous fort.",0],["Cricket is the most exciting sport.",1],["Plastic bags can take hundreds of years to break down.",0],["Everyone should love maths.",1]],["fact","opinion"]),
   MA("11. Match the persuasive trick to its example. Write the letter in the box. (4 marks)",["rhetorical question","rule of three","emotive words","repetition"],["Do you want a dirty park?","quick, cheap and tasty","a beautiful, peaceful place","Never give up. Never!"]),
   BK(["Firstly","Furthermore","therefore","In conclusion"]),
   F("12. Our school needs a library. Fill in the linking words. (4 marks)",["{{Firstly}}, reading helps us learn new words.","{{Furthermore}}, a library is a quiet place to study.","Books cost a lot, {{therefore}} sharing them saves money.","{{In conclusion}}, every school should have a library."],1)),
  pg("English Practice Paper (5)","Read the poem aloud. Listen for rhyme and rhythm.","Practise rhyme, rhyme patterns, syllables and sound tricks.",
   CH("13. Circle the word that rhymes. (4 marks)",[["night",["kite","day"],0],["blue",["black","shoe"],1],["cold",["gold","warm"],0],["rain",["snow","train"],1]]),
   PA("Morning\nThe morning sun is warm and bright,\nThe birds begin to sing,\nThe garden fills with golden light,\nAnd bees are on the wing."),
   F("14. Answer about the poem. (3 marks)",["bright rhymes with {{light}}","sing rhymes with {{wing}}","The rhyme pattern is {{ABAB}}."],3),
   F("15. Clap the syllables. Write how many. (4 marks)",["kite {{1}}","garden {{2}}","butterfly {{3}}","caterpillar {{4}}"],4),
   CH("16. Which sound trick is it? Circle. (3 marks)",[["Buzz! went the bee.",["onomatopoeia","alliteration"],0],["Silly snakes slide slowly.",["repetition","alliteration"],1],["Rain, rain, rain all day.",["repetition","simile"],0]])),
  pg("English Practice Paper (6)","Non-fiction books have features that help us find facts quickly.","Practise fiction and non-fiction and the features of non-fiction books.",
   MA("17. Match the feature to its job. Write the letter in the box. (5 marks)",["contents page","index","glossary","caption","heading"],["lists the chapters at the front","an A to Z list of topics at the back, with page numbers","explains hard words","words under a picture","tells what a section is about"]),
   CH("18. Fiction or non-fiction? Circle. (4 marks)",[["a book about how volcanoes erupt",1],["a story about a talking parrot",0],["a recipe for chicken karahi",1],["a fairy tale about a magic carpet",0]],["fiction","non-fiction"]),
   F("19. Put the glossary words in alphabetical order. (2 marks)",["glacier, delta, valley → {{delta, glacier, valley}}","orbit, crater, gravity → {{crater, gravity, orbit}}"],1),
   CH("20. Where would you look? Circle. (2 marks)",[["to find the page about snow leopards",["the index","the caption"],0],["to find what migration means",["the contents page","the glossary"],1]])),
  pg("English Practice Paper (7)","Read the text. Then answer the questions.","Practise finding the main idea and details in a second text.",
   PA("Busy Honeybees\nHoneybees live together in a home called a hive. Each hive has one queen, who lays all the eggs. The worker bees collect nectar and pollen from flowers, and clean the hive. When a worker finds good flowers, she flies back and does a waggle dance to show the others where to go. Bees turn nectar into honey and store it in wax cells shaped like hexagons. As they fly from flower to flower, bees carry pollen, which helps plants make seeds and fruit."),
   CH("21. Circle the right answer. (4 marks)",[["Where do honeybees live?",["in a hive","in a nest of mud"],0],["Who lays the eggs?",["the workers","the queen"],1],["What do bees make honey from?",["nectar","leaves"],0],["How do bees help plants?",["they eat the bugs","they carry pollen"],1]]),
   F("22. Find it in the text. (3 marks)",["The {{queen}} lays all the eggs.","Bees show the way with a {{waggle}} dance.","Wax cells are shaped like {{hexagons}}."],1),
   WR("23. Write the main idea of the text in one sentence. (2 marks)",[L])),
  pg("English Practice Paper (8)","Use adverbials and figurative language in your own sentences.","Practise writing with adverbials, similes and personification.",
   BK(["mouse","feather","ice","owl","bee","ox"]),
   F("24. Finish the simile. (6 marks)",["as quiet as a {{mouse}}","as light as a {{feather}}","as cold as {{ice}}","as wise as an {{owl}}","as busy as a {{bee}}","as strong as an {{ox}}"],2),
   CH("25. Is it personification? Circle. (4 marks)",[["The leaves danced in the wind.",0],["The boy danced at the wedding.",1],["The sun smiled down on the fields.",0],["The stars winked at us.",0]],YN),
   WR("26. Rewrite with the adverbial at the front. Remember the comma. (2 marks)",["We went to Murree in December. → ________________________________","The children laughed during the play. → ____________________________"]),
   WR("27. Write one sentence with a hyperbole and one with a metaphor. (2 marks)",["Hyperbole: _____________________________________________","Metaphor: ______________________________________________"])),
  pg("English Practice Paper (9)","Read the letter. Think about how it persuades.","Practise reading and planning persuasive writing.",
   PA("Dear Principal,\nI think our school should have a vegetable garden. Firstly, children would learn how food grows. Furthermore, we could eat fresh, healthy vegetables at lunch. Do you want us to stay indoors all day? A garden gives fresh air, exercise and fun. Therefore, please give us a corner of the playground.\nYours sincerely,\nZara, Grade 3"),
   CH("28. Circle the right answer. (2 marks)",[["What does Zara want?",["a vegetable garden","a new library"],0],["Which is a rhetorical question?",["Do you want us to stay indoors all day?","Yours sincerely"],0]]),
   F("29. Find it in the letter. (3 marks)",["The rule of three: fresh air, exercise and {{fun}}.","An emotive word about vegetables: fresh, {{healthy}}","A linking word that shows a result: {{Therefore}}"],1),
   WR("30. Plan a persuasive piece: Children should have more time to play. (2 marks)",["My opinion: ________________________________________","Two reasons: ______________________________________"])),
  pg("English Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about adverbs, figurative language, persuasion, poems and non-fiction.",
   CH("31. True or false? Circle. (5 marks)",[["A fronted adverbial is followed by a comma.",0],["A metaphor uses like or as.",1],["A glossary is at the back of a book.",0],["Night and kite rhyme.",0],["An opinion can always be proved.",1]],TF),
   F("32. Spot the mistake. Write the right word. (3 marks)",["She ran quick to the bus. → {{quickly}}","The wind whispered is a simile. → it is {{personification}}","A contents page is at the back of a book. → at the {{front}}"],1),
   WR("33. Write two sentences about winter. Use a simile in one and an adverb in the other. (2 marks)",[L,L]),
   WR(...HOW))
 ]);
 /* ---------- Science: food chains, teeth and digestion, light and reflection, sound and vibration, Earth and the Moon ---------- */
 paper("g3-science",[
  pg("Science Practice Paper (1)","","Practise food chains for the term 2 test.",
   CH("1. Producer or consumer? Circle. (4 marks)",[["grass",0],["rabbit",1],["mango tree",0],["eagle",1]],["producer","consumer"]),
   CH("2. Herbivore, carnivore or omnivore? Circle. (4 marks)",[["cow",0],["lion",1],["human",2],["crow",2]],["herbivore","carnivore","omnivore"]),
   BK(["fox","leaves","eagle"]),
   F("3. Complete the food chains. (3 marks)",["grass → rabbit → {{fox}}","{{leaves}} → caterpillar → bird","seeds → mouse → snake → {{eagle}}"],1)),
  pg("Science Practice Paper (2)","A predator hunts other animals. Its prey is the animal it eats.","Practise predators, prey and how food chains link.",
   CN(["eagle","snake"],"Food chain: grass → grasshopper → frog → snake. The arrow means is eaten by. It shows which way the energy goes.","Predator and prey"),
   CH("4. In this food chain, is it a predator, prey or both? Circle. (3 marks)",[["grasshopper",1],["frog",2],["snake",0]],["predator","prey","both"]),
   BK(["eaten","sunlight","omnivore"]),
   F("5. Fill in. (3 marks)",["The arrow in a food chain means is {{eaten}} by.","Plants make their own food using {{sunlight}}, water and air.","An animal that eats plants and animals is an {{omnivore}}."],1),
   CH("6. All the frogs in the food chain above disappear. Circle. (2 marks)",[["The grasshoppers will ...",["increase","decrease"],0],["The snakes will have ...",["less food","more food"],0]]),
   WR("7. Write a food chain from a garden or a pond. Use three living things. (2 marks)",[L])),
  pg("Science Practice Paper (3)","Teeth cut, tear and grind our food.","Practise types of teeth and caring for them.",
   MA("8. Match the teeth to their job. Write the letter in the box. (3 marks)",["incisors","canines","molars"],["cut food at the front","tear food","grind and crush food at the back"]),
   BK(["20","32","enamel","acid"]),
   F("9. Fill in. (4 marks)",["Children have {{20}} milk teeth.","Adults have {{32}} teeth.","The hard white outside of a tooth is {{enamel}}.","Sugar feeds germs that make {{acid}}."],1),
   CH("10. Good or bad for your teeth? Circle. (4 marks)",[["brushing twice a day",0],["eating sweets between meals",1],["visiting the dentist",0],["fizzy drinks every day",1]],["good","bad"])),
  pg("Science Practice Paper (4)","Digestion breaks food into tiny pieces that pass into the blood.","Practise the journey of food through the body.",
   CN(["fork-and-knife-with-plate","high-voltage"],"Food goes from the mouth, down the food pipe, into the stomach, then the small intestine and the large intestine. The goodness passes into the blood and gives us energy.","Digestion"),
   F("11. Number the parts in order, 1 to 5. (5 marks)",["stomach {{3}}","mouth {{1}}","large intestine {{5}}","food pipe {{2}}","small intestine {{4}}"],2),
   MA("12. Match. Write the letter in the box. (3 marks)",["saliva","stomach","small intestine"],["wets food so it is easy to swallow","churns food with strong juices","passes goodness into the blood"]),
   CH("13. True or false? Circle. (3 marks)",[["Digestion breaks food into tiny pieces.",0],["Chewing well makes digestion harder.",1],["The small intestine is longer than the large intestine.",0]],TF)),
  pg("Science Practice Paper (5)","We need light to see.","Practise light sources and materials.",
   CH("14. Light source or not? Circle. (4 marks)",[["the Sun",0],["the Moon",1],["a candle flame",0],["a mirror",1]],["light source","not a light source"]),
   SO("15. Sort the materials. Write each one in the right group. (6 marks)",["transparent","translucent","opaque"],["clear glass","tissue paper","wood","frosted glass","a book","clear plastic"],[0,1,2,1,2,0]),
   BK(["straight","opaque","short"]),
   F("16. Fill in. (3 marks)",["Light travels in {{straight}} lines.","A shadow forms when an {{opaque}} object blocks light.","At midday, when the Sun is high, shadows are {{short}}."],1)),
  pg("Science Practice Paper (6)","Light bounces off smooth, shiny surfaces.","Practise reflection, mirrors and shadows.",
   CN(["mirror","flashlight"],"Reflection is light bouncing off a surface. Mirrors, still water and polished metal reflect light well. A mirror image is reversed.","Reflection"),
   CH("17. Reflects well or reflects little? Circle. (4 marks)",[["a mirror",0],["black cloth",1],["still water",0],["rough wood",1]],["reflects well","reflects little"]),
   BK(["reflection","left","front"]),
   F("18. Fill in. (3 marks)",["Light bouncing off a surface is called {{reflection}}.","Raise your right hand: your mirror image raises its {{left}} hand.","Words in a mirror look back to {{front}}."],1),
   CH("19. Shadows. Circle. (3 marks)",[["At 8 in the morning the shadow is ...",["long","short"],0],["At 12 noon the shadow is ...",["long","short"],1],["Move a toy closer to the torch. Its shadow gets ...",["bigger","smaller"],0]])),
  pg("Science Practice Paper (7)","Every sound is made by something vibrating.","Practise how sound is made, pitch and volume.",
   CH("20. Circle the right answer. (4 marks)",[["Sound is made when something ...",["vibrates","melts"],0],["Sound travels fastest through ...",["air","solids"],1],["In space there is ...",["no sound","loud sound"],0],["When you speak, your ... vibrate.",["ears","vocal cords"],1]]),
   CH("21. High pitch or low pitch? Circle. (4 marks)",[["a whistle",0],["a lion's roar",1],["a bird's tweet",0],["a big drum",1]],["high pitch","low pitch"]),
   BK(["loud","soft","quieter"]),
   F("22. Fill in. (3 marks)",["Big vibrations make {{loud}} sounds.","Tap a drum gently and the sound is {{soft}}.","Sounds get {{quieter}} as you move further away."],1)),
  pg("Science Practice Paper (8)","Strings and drums make different notes.","Practise changing pitch and how sound travels.",
   CN(["guitar","musical-note"],"Short, thin, tight strings vibrate fast and make high notes. Long, thick, loose strings vibrate slowly and make low notes.","Changing pitch"),
   CH("23. Circle the right answer. (4 marks)",[["Which makes a higher note?",["a short string","a long string"],0],["Which makes a lower note?",["a thin string","a thick string"],1],["Which makes a higher note?",["a tight string","a loose string"],0],["A high note comes from vibrations that are ...",["slow","fast"],1]]),
   CH("24. Is the sound travelling through a solid, a liquid or a gas? Circle. (4 marks)",[["Your ear is on a table and you hear a tap.",0],["A dolphin hears clicks in the sea.",1],["You hear a bird in the garden.",2],["Whales call to each other across the ocean.",1]],["solid","liquid","gas"]),
   WR("25. Write two ways to protect your ears from very loud sounds. (2 marks)",[L,L])),
  pg("Science Practice Paper (9)","Earth spins and travels around the Sun. The Moon travels around Earth.","Practise day and night, the Moon and gravity.",
   CH("26. Circle the right answer. (5 marks)",[["Earth spins once every ...",["24 hours","365 days"],0],["Earth travels around the Sun in about ...",["30 days","365 days"],1],["The Moon travels around ...",["Earth","Mars"],0],["The Moon shines because ...",["it makes its own light","it reflects sunlight"],1],["The round holes on the Moon are ...",["craters","oceans"],0]]),
   BK(["rotation","orbit","gravity","phases"]),
   F("27. Fill in. (4 marks)",["Earth spinning round is called {{rotation}}.","The path around the Sun is an {{orbit}}.","The pull that keeps our feet on the ground is {{gravity}}.","The changing shapes of the Moon are called {{phases}}."],1),
   CH("28. Circle the right answer. (2 marks)",[["The side of Earth facing the Sun has ...",["day","night"],0],["The Sun seems to set in the ...",["east","west"],1]])),
  pg("Science Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about food chains, digestion, light, sound and space.",
   CH("29. True or false? Circle. (5 marks)",[["The Moon is a light source.",1],["Molars grind food.",0],["A carnivore eats only plants.",1],["Sound can travel through water.",0],["On the Moon you could jump higher than on Earth.",0]],TF),
   F("30. Spot the mistake. Write the right word. (3 marks)",["Ali says the stomach comes before the food pipe. → the {{food pipe}} comes first","Sara says a whistle has a low pitch. → it has a {{high}} pitch","Hamza says the Moon goes around Earth once a day. → about once a {{month}}"],1),
   WR("31. Explain why your shadow is short at midday. (2 marks)",[L,L]),
   WR(...HOW))
 ]);

 /* ---------- History: the Mughal empire, Sir Syed Ahmad Khan, Fatima Jinnah, Ancient Persia, explorers and maps ---------- */
 paper("g3-history",[
  pg("History Practice Paper (1)","","Practise the Mughal empire for the term 2 test.",
   CH("1. Circle the right answer. (4 marks)",[["The first Mughal emperor was ...",["Babur","Akbar"],0],["Babur won the Battle of Panipat in ...",["1947","1526"],1],["The Taj Mahal was built by ...",["Shah Jahan","Aurangzeb"],0],["The Mughals ruled for over ... years.",["30","300"],1]]),
   F("2. Number the emperors in order, 1 to 4. (4 marks)",["Akbar {{2}}","Aurangzeb {{4}}","Babur {{1}}","Shah Jahan {{3}}"],2),
   CH("3. True or false? Circle. (5 marks)",[["Mughal gardens had fountains and water channels.",0],["Babur came from Central Asia.",0],["The Mughals ruled only for ten years.",1],["Shah Jahan built the Taj Mahal in memory of his wife.",0],["The Mughal empire never reached the land that is Pakistan today.",1]],TF)),
  pg("History Practice Paper (2)","Lahore has many Mughal buildings.","Practise Mughal buildings and Sir Syed Ahmad Khan.",
   CN(["castle","national-park"],"In Lahore you can visit the Lahore Fort, the Shalimar Gardens built by Shah Jahan, and the Badshahi Mosque built by Aurangzeb.","Mughal Lahore"),
   MA("4. Match the place or event to the emperor. Write the letter in the box. (3 marks)",["Shalimar Gardens","Badshahi Mosque","Battle of Panipat"],["Shah Jahan","Aurangzeb","Babur"]),
   CH("5. Sir Syed Ahmad Khan. Circle. (4 marks)",[["He was born in ...",["Karachi","Delhi"],1],["He believed the key to a better future was ...",["education","war"],0],["In 1875 he opened a school at ...",["Lahore","Aligarh"],1],["His magazine was called ...",["Tahzib-ul-Akhlaq","the Rihla"],0]]),
   WP("6. Timeline maths. (3 marks)",["Babur won at Panipat in 1526. That was {{500}} years before 2026.","Sir Syed was born in 1817 and died in 1898. He lived for {{81}} years.","The Aligarh school opened in 1875 and became a university in 1920. That is {{45}} years later."])),
  pg("History Practice Paper (3)","Sir Syed wanted Muslims to learn modern subjects.","Practise Sir Syed's work for education.",
   CN(["school","graduation-cap"],"Sir Syed set up the Scientific Society to translate English books on science and history into Urdu. His school at Aligarh taught science, maths and English as well as Urdu, Persian and Arabic.","Education for all"),
   BK(["1864","English","Urdu","England"]),
   F("7. Fill in. (4 marks)",["He set up the Scientific Society in {{1864}}.","It translated {{English}} books into {{Urdu}}.","In 1869 he visited {{England}}."],1),
   CH("8. True or false? Circle. (3 marks)",[["Students at Aligarh learnt science and English.",0],["Sir Syed did not care about schools.",1],["In 1920 the college became Aligarh Muslim University.",0]],TF),
   WR("9. Why do you think Sir Syed wanted Muslims to learn science and English? (2 marks)",[L,L])),
  pg("History Practice Paper (4)","Fatima Jinnah is the Mother of the Nation.","Practise the life and work of Fatima Jinnah.",
   CH("10. Circle the right answer. (4 marks)",[["Fatima Jinnah was the ... of Quaid-e-Azam.",["younger sister","daughter"],0],["She was born in ...",["Lahore","Karachi"],1],["The people of Pakistan call her ...",["Madar-e-Millat","Shaheen"],0],["Madar-e-Millat means ...",["Daughter of the East","Mother of the Nation"],1]]),
   BK(["dentist","1929","women"]),
   F("11. Fill in. (3 marks)",["She trained as a {{dentist}}.","In {{1929}} she moved in with her brother.","She encouraged Muslim {{women}} to join the Pakistan Movement."],1),
   CH("12. What does it show about her? Circle. (2 marks)",[["She travelled with her brother for almost twenty years.",["loyalty","laziness"],0],["She helped refugees in 1947.",["greed","kindness"],1]]),
   WP("13. Timeline maths. (1 mark)",["She was born in 1893. In 1947 she was {{54}} years old."])),
  pg("History Practice Paper (5)","Ancient Persia was one of the biggest empires the world had seen.","Practise Ancient Persia and how it was ruled.",
   CN(["world-map","crown"],"About 2,500 years ago Persian kings ruled from Egypt and Turkey in the west to the River Indus in the east. Darius the Great built Persepolis.","Ancient Persia"),
   CH("14. Circle the right answer. (5 marks)",[["Ancient Persia was in the land that is now ...",["Iran","Egypt"],0],["The first great Persian king was ...",["Akbar","Cyrus"],1],["It stretched east as far as the River ...",["Nile","Indus"],1],["Darius built the palace city of ...",["Persepolis","Harappa"],0],["Persian gold coins were called ...",["rupees","darics"],1]]),
   MA("15. Match the word to its meaning. Write the letter in the box. (5 marks)",["satrap","satrapy","Royal Road","the King's Eyes and Ears","daric"],["a governor","a province of the empire","a long road with rest stations","inspectors who checked the governors","a Persian gold coin"])),
  pg("History Practice Paper (6)","BCE years count down towards year 1.","Practise BCE dates and how Persia kept in touch.",
   WP("16. Timeline maths. (3 marks)",["Cyrus began to build the empire about 550 BCE. Alexander took it in 330 BCE. That is {{220}} years later.","Which came first, 550 BCE or 330 BCE? {{550 BCE}}","Relay riders crossed 2,700 km of the Royal Road in 9 days. They rode {{300}} km each day."]),
   CH("17. True or false? Circle. (4 marks)",[["Riders on fresh horses carried messages like a relay race.",0],["Darius split the empire into satrapies.",0],["The ruins of Persepolis can still be seen in Iran.",0],["Persia had no roads at all.",1]],TF),
   WR("18. Why did the Persian empire need the Royal Road? (2 marks)",[L,L]),
   CH("19. Circle the right answer. (1 mark)",[["Darius made taxes ...",["fair","secret"],0]])),
  pg("History Practice Paper (7)","Explorers travelled to learn about new places.","Practise famous explorers and mapmakers.",
   MA("20. Match the explorer to what they did. Write the letter in the box. (5 marks)",["Ibn Battuta","Al-Idrisi","Marco Polo","Zheng He","Vasco da Gama"],["travelled for 29 years and wrote the Rihla","made a world map in 1154","went from Venice in Italy to China","a Chinese admiral who led huge treasure ships","sailed around Africa to India"]),
   BK(["Morocco","Rihla","south"]),
   F("21. Fill in. (3 marks)",["Ibn Battuta was born in {{Morocco}}.","His travels were written in a book called the {{Rihla}}.","On Al-Idrisi's map, {{south}} was at the top."],1),
   CH("22. True or false? Circle. (2 marks)",[["Most places explorers reached already had people living there.",0],["Long ago, explorers travelled by plane.",1]],TF)),
  pg("History Practice Paper (8)","Explorers needed tools to find their way.","Practise explorers' tools and old and new maps.",
   BK(["compass","sails","anchor","hourglass"]),
   FP("23. Write the tool. (4 marks)",[["compass","A {{compass}} needle points north."],["sailboat","Wind fills the {{sails}}."],["anchor","An {{anchor}} keeps a ship still."],["hourglass-done","An {{hourglass}} measures time."]],2),
   CH("24. Old map or new map? Circle. (4 marks)",[["has pictures of sea monsters",0],["made from satellite photos",1],["has blank spaces for unknown lands",0],["shows where you are with a blue dot",1]],["old map","new map"]),
   WP("25. Timeline maths. (2 marks)",["Ibn Battuta travelled from 1325 to 1354. That is {{29}} years.","Al-Idrisi made his map in 1154. Vasco da Gama reached India in 1498. That is {{344}} years later."])),
  pg("History Practice Paper (9)","Put the term's history in order.","Practise a timeline of the term 2 topics.",
   F("26. Number the events in order, 1 to 5 (oldest first). (5 marks)",["Sir Syed opens his school at Aligarh. {{4}}","Darius builds Persepolis. {{1}}","Fatima Jinnah helps refugees in Pakistan. {{5}}","Al-Idrisi makes his world map. {{2}}","Babur wins the Battle of Panipat. {{3}}"],1),
   CH("27. Who am I? Circle. (5 marks)",[["I won the Battle of Panipat in 1526.",["Babur","Darius"],0],["I built a grand palace city in Persia.",["Darius","Babur"],0],["I started a school at Aligarh.",["Ibn Battuta","Sir Syed"],1],["I looked after the Quaid and his health.",["Fatima Jinnah","Mumtaz Mahal"],0],["I travelled for 29 years.",["Al-Idrisi","Ibn Battuta"],1]]),
   WR("28. Choose one person from this term. Write two reasons they are remembered. (2 marks)",[L,L])),
  pg("History Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about the Mughals, Sir Syed, Fatima Jinnah, Persia and explorers.",
   CH("29. True or false? Circle. (6 marks)",[["The Badshahi Mosque is in Lahore.",0],["Sir Syed was born in 1947.",1],["Fatima Jinnah was a dentist.",0],["Persepolis is in Pakistan.",1],["Zheng He was a Chinese admiral.",0],["Al-Idrisi made his map in 1154.",0]],TF),
   F("30. Spot the mistake. Write the right word. (3 marks)",["Aurangzeb was the first Mughal emperor. → {{Babur}}","Sir Syed opened his school at Lahore. → {{Aligarh}}","Ibn Battuta came from China. → {{Morocco}}"],1),
   WR("31. Which of this term's people would you most like to meet? Why? (2 marks)",[L,L,L]),
   WR(...HOW))
 ]);

 /* ---------- Geography: climate zones, natural resources, population and cities, pollution, reading atlases ---------- */
 paper("g3-geography",[
  pg("Geography Practice Paper (1)","","Practise climate zones for the term 2 test.",
   CH("1. Weather or climate? Circle. (4 marks)",[["It is raining in Lahore today.",0],["Karachi is usually warm all year.",1],["The Sahara gets very little rain every year.",1],["It is windy this afternoon.",0]],["weather","climate"]),
   CH("2. Circle the right answer. (3 marks)",[["Near the Equator it is ...",["hot","cold"],0],["Near the Poles it is ...",["hot","cold"],1],["The Equator is ...",["a real wall","an imaginary line"],1]]),
   WP("3. January temperatures: Karachi 19 °C, Lahore 13 °C, Quetta 4 °C, Skardu −2 °C. (3 marks)",["Karachi is {{6}} degrees warmer than Lahore.","Lahore is {{9}} degrees warmer than Quetta.","The coldest city is {{Skardu}}."])),
  pg("Geography Practice Paper (2)","Plants and animals are suited to their climate.","Practise climate zones and how living things cope.",
   CN(["desert","cactus"],"A desert gets very little rain. The Thar desert in Sindh and the Sahara in Africa are deserts. A cactus stores water. A camel can go for days without drinking.","Deserts"),
   MA("4. Match the climate zone to its description. Write the letter in the box. (4 marks)",["hot desert","polar","rainforest","mild"],["very dry, hot days, cold nights","freezing cold, ice and snow","hot and wet all year","not too hot and not too cold"]),
   CH("5. Why does it help? Circle. (3 marks)",[["A cactus has thick stems.",["to store water","to catch fish"],0],["A polar bear has thick fur.",["to keep cool","to keep warm"],1],["A camel has wide feet.",["to walk on sand","to swim"],0]]),
   WR("6. Describe the climate where you live. (2 marks)",[L,L])),
  pg("Geography Practice Paper (3)","Natural resources come from nature.","Practise renewable and non-renewable resources.",
   CH("7. Renewable or non-renewable? Circle. (6 marks)",[["sunlight",0],["coal",1],["wind",0],["gas",1],["trees",0],["oil",1]],["renewable","non-renewable"]),
   BK(["Salt","pink","water"]),
   F("8. Fill in. (3 marks)",["The Khewra Salt Mine is in the {{Salt}} Range in Punjab.","Its rock salt is {{pink}}.","Tarbela Dam uses {{water}} to make electricity."],1),
   CH("9. Circle the right answer. (2 marks)",[["Non-renewable resources ...",["will run out","grow back"],0],["Renewable resources ...",["will run out","can be used again and again"],1]])),
  pg("Geography Practice Paper (4)","We use natural resources every day.","Practise how we use and save resources.",
   MA("10. Match the resource to how we use it. Write the letter in the box. (5 marks)",["cotton","water at a dam","gas","soil","wood"],["making cloth","making electricity","cooking food","growing crops","making furniture"]),
   CH("11. Saving or wasting? Circle. (6 marks)",[["walking to a nearby shop instead of driving",0],["leaving the TV on all night",1],["switching off the fan when you leave",0],["leaving the tap running",1],["planting a new tree",0],["throwing away paper with one side used",1]],["saving","wasting"]),
   WR("12. Write two ways your family can save gas or electricity. (2 marks)",[L,L])),
  pg("Geography Practice Paper (5)","Population is the number of people in a place.","Practise population, villages, towns and cities.",
   CN(["busts-in-silhouette","cityscape"],"A census counts all the people in a country. Pakistan's census in 2023 counted more than 240 million people. Moving from villages to cities is called migration.","Population"),
   CH("13. Village, town or city? Circle. (3 marks)",[["millions of people, tall buildings and universities",2],["farms and a few hundred people",0],["shops, schools and a market",1]],["village","town","city"]),
   CH("14. Rural or urban? Circle. (4 marks)",[["a farm with buffaloes",0],["a busy city street",1],["a small mountain village",0],["a shopping centre in Karachi",1]],["rural","urban"]),
   BK(["census","migration","density"]),
   F("15. Fill in. (3 marks)",["Counting all the people is a {{census}}.","Moving from villages to cities is {{migration}}.","How many people live in each square kilometre is population {{density}}."],1)),
  pg("Geography Practice Paper (6)","Some places are crowded and some are empty.","Practise why cities grow and population maths.",
   CH("16. Why do people move to cities? Circle. (4 marks)",[["to find jobs",0],["to go to good schools",0],["to have fewer hospitals",1],["to get electricity",0]],["a reason","not a reason"]),
   WP("17. Population maths. (3 marks)",["A town has 2,000 people on 10 sq km. That is {{200}} people in each sq km.","City A has 500 people in each sq km. City B has 300. City A has {{200}} more.","A village of 600 people grows by 150. Now it has {{750}} people."]),
   CH("18. Crowded or empty? Circle. (3 marks)",[["flat land near a river",0],["high, snowy mountains",1],["a dry desert",1]],["crowded","empty"])),
  pg("Geography Practice Paper (7)","Pollution makes the environment dirty or unsafe.","Practise types of pollution and the Air Quality Index.",
   CH("19. Which kind of pollution? Circle. (4 marks)",[["smoke from factories",0],["plastic in a river",1],["litter in a park",2],["loud horns at night",3]],["air","water","land","noise"]),
   NO("Air Quality Index (AQI): 0 to 50 good, 51 to 100 fair, 101 to 200 unhealthy, over 200 very unhealthy."),
   BK(["good","fair","unhealthy","very unhealthy"]),
   F("20. Read the AQI. (4 marks)",["AQI 30 is {{good}}.","AQI 150 is {{unhealthy}}.","AQI 80 is {{fair}}.","AQI 250 is {{very unhealthy}}."],2),
   CH("21. On a day with AQI 300, what should you do? Circle. (2 marks)",[["",["play outside all day","stay indoors more"],1],["",["wear a mask outside","burn rubbish"],0]])),
  pg("Geography Practice Paper (8)","Reduce, reuse and recycle.","Practise the three Rs and caring for the environment.",
   CN(["recycling-symbol","litter-in-bin-sign"],"Reduce means use less. Reuse means use things again. Recycle means turn old things into new things.","The three Rs"),
   CH("22. Reduce, reuse or recycle? Circle. (8 marks)",[["turning old bottles into new ones",2],["using a jar as a pencil pot",1],["taking a cloth bag to the shop",0],["turning old paper into new paper",2],["giving old clothes to a cousin",1],["switching off lights",0],["mending a torn bag instead of buying a new one",1],["turning old cans into new cans",2]],["reduce","reuse","recycle"]),
   WR("23. Write two ways to make your school less polluted. (2 marks)",[L,L,L])),
  pg("Geography Practice Paper (9)","An atlas is a book of maps.","Practise directions, continents, oceans and atlas skills.",
   CH("24. Look at a map of Pakistan. Circle. (4 marks)",[["Lahore is ... of Karachi.",["north-east","south-west"],0],["Quetta is ... of Lahore.",["north-east","south-west"],1],["Gilgit is ... of Islamabad.",["north","south"],0],["Karachi is ... of Islamabad.",["north-east","south-west"],1]]),
   F("25. Fill in. (5 marks)",["There are {{7}} continents and {{5}} oceans.","Pakistan is in the continent of {{Asia}}.","The ocean south of Pakistan is the {{Indian}} Ocean.","The biggest ocean is the {{Pacific}}."],1),
   MA("26. Match the atlas word to its meaning. Write the letter in the box. (4 marks)",["key","scale","index","compass rose"],["explains the symbols on a map","shows how map distances compare to real ones","an A to Z list of places at the back","shows north, south, east and west"])),
  pg("Geography Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about climate, resources, population, pollution and atlases.",
   CH("27. True or false? Circle. (6 marks)",[["Climate is the weather on one day.",1],["Karachi is a big port city.",0],["Coal is non-renewable.",0],["Cities are urban places.",0],["AQI 20 means very dirty air.",1],["Between north and east is north-east.",0]],TF),
   F("28. Spot the mistake. Write the right word. (3 marks)",["The Thar desert is in Balochistan. → {{Sindh}}","Wind will run out one day. → wind is {{renewable}}","Antarctica is an ocean. → it is a {{continent}}"],1),
   WR("29. Why do few people live high in the mountains? (2 marks)",[L,L,L]),
   WR(...HOW))
 ]);
 /* ---------- Social Studies: provinces and capitals, our constitution, taxes and public services, volunteering, global citizens ---------- */
 paper("g3-social",[
  pg("Social Studies Practice Paper (1)","","Practise provinces and their capitals for the term 2 test.",
   MA("1. Match the province to its capital. Write the letter in the box. (4 marks)",["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan"],["Lahore","Karachi","Peshawar","Quetta"]),
   BK(["Gilgit","Muzaffarabad","Islamabad"]),
   F("2. Fill in. (3 marks)",["The capital of Gilgit-Baltistan is {{Gilgit}}.","The capital of Azad Jammu and Kashmir is {{Muzaffarabad}}.","The capital of Pakistan is {{Islamabad}}."],1),
   CH("3. Circle the right answer. (3 marks)",[["The biggest province by land is ...",["Punjab","Balochistan"],1],["The city with the busiest port is ...",["Karachi","Quetta"],0],["Mohenjo-daro is in ...",["Sindh","Punjab"],0]])),
  pg("Social Studies Practice Paper (2)","Each province has its own places and its own capital.","Practise places in each province.",
   CH("4. Which province is it in? Circle. (4 marks)",[["Gwadar port",3],["Lahore Fort",0],["Khyber Pass",2],["Mohenjo-daro",1]],["Punjab","Sindh","KP","Balochistan"]),
   CH("5. True or false? Circle. (3 marks)",[["More people live in Punjab than in any other province.",0],["Quetta is famous for its fruit.",0],["Peshawar is the capital of Sindh.",1]],TF),
   WR("6. Write the name of your province, its capital and one thing it is famous for. (2 marks)",[L,L])),
  pg("Social Studies Practice Paper (3)","A constitution is the most important set of rules for a country.","Practise our constitution and the parts of government.",
   CH("7. Circle the right answer. (4 marks)",[["A constitution is ...",["the most important set of rules for a country","a story book"],0],["Our constitution was passed in ...",["1947","1973"],1],["It came into force on 14 August ...",["1973","1956"],0],["A change to the constitution is called an ...",["election","amendment"],1]]),
   MA("8. Match. Write the letter in the box. (4 marks)",["Parliament","the Prime Minister and ministers","the courts","the President"],["makes laws","run the country","make sure laws are followed fairly","the head of state"]),
   CH("9. True or false? Circle. (3 marks)",[["All other laws must follow the constitution.",0],["The constitution says what rights people have.",0],["Anyone can change the constitution on their own.",1]],TF)),
  pg("Social Studies Practice Paper (4)","Rights come with duties.","Practise rights, duties and how the constitution is changed.",
   CN(["handshake","triangular-flag"],"Every citizen has rights, like going to school and being treated fairly. Every citizen also has duties, like being loyal to Pakistan, obeying the law and looking after public places.","Rights and duties"),
   CH("10. Right or duty? Circle. (6 marks)",[["going to school",0],["obeying the law",1],["being treated fairly",0],["being loyal to Pakistan",1],["practising your religion freely",0],["looking after public places",1]],["right","duty"]),
   WP("11. Two thirds means 2 out of every 3. (3 marks)",["A club has 9 members. Two thirds of 9 is {{6}}.","A class of 30 votes. Two thirds of 30 is {{20}}.","A house of Parliament has 300 members. Two thirds of 300 is {{200}}."])),
  pg("Social Studies Practice Paper (5)","Taxes pay for public services.","Practise taxes and public services.",
   CH("12. Public service or private service? Circle. (6 marks)",[["a government school",0],["a private hospital",1],["a government hospital",0],["a private tuition centre",1],["a police station",0],["a toy shop",1]],["public","private"]),
   BK(["tax","sales","income","FBR"]),
   F("13. Fill in. (4 marks)",["Money people pay to the government is a {{tax}}.","Tax added to the price of things we buy is {{sales}} tax.","Tax paid from the money people earn is {{income}} tax.","In Pakistan many taxes are collected by the {{FBR}}."],1),
   CH("14. Circle the right answer. (2 marks)",[["Taxes help pay for ...",["schools and roads","private toys"],0],["A plan for how to spend money is a ...",["budget","receipt"],0]])),
  pg("Social Studies Practice Paper (6)","Every year the government makes a budget.","Practise public services and budget maths.",
   MA("15. Match the public service to its job. Write the letter in the box. (4 marks)",["fire engine","streetlights","rubbish collection","police"],["puts out fires","light the roads at night","keeps the streets clean","keep us safe"]),
   WP("16. Budget maths. (4 marks)",["A toy costs Rs 200. Sales tax adds Rs 36. The total is Rs {{236}}.","A town spends Rs 500 on schools, Rs 300 on roads and Rs 200 on parks. It spends Rs {{1000}} in all.","Half of Rs 800 goes to hospitals. That is Rs {{400}}.","A family pays Rs 50 tax each month. In a year it pays Rs {{600}}."]),
   CH("17. True or false? Circle. (2 marks)",[["Parliament talks about the budget and votes on it.",0],["Public parks are paid for by nobody.",1]],TF)),
  pg("Social Studies Practice Paper (7)","A volunteer helps others without being paid.","Practise what volunteers do.",
   CN(["handshake","red-heart"],"Volunteers give their time, skills and kindness. They help in hospitals, schools, parks, animal shelters and after floods.","Volunteers"),
   CH("18. Is it volunteering? Circle. (4 marks)",[["helping at a flood relief camp for free",0],["a shopkeeper selling fruit",1],["reading to little children at a library for free",0],["a bus driver doing his paid job",1]],YN),
   BK(["paid","community","grown-up"]),
   F("19. Fill in. (3 marks)",["A volunteer helps others without being {{paid}}.","Volunteering makes our {{community}} stronger.","Children should volunteer with a {{grown-up}}."],1),
   WR("20. Write two ways a Grade 3 child can volunteer. (2 marks)",[L,L,L])),
  pg("Social Studies Practice Paper (8)","When many people give a little, a lot gets done.","Practise how volunteering helps everyone.",
   CN(["smiling-face","busts-in-silhouette"],"Volunteering helps people who need it. It also helps the volunteer: we make new friends, learn new skills and feel happy.","Everyone gains"),
   WP("21. Volunteer maths. (3 marks)",["12 children each plant 3 trees. They plant {{36}} trees.","5 volunteers each give 2 hours. They give {{10}} hours.","45 food packs are shared equally by 9 families. Each family gets {{5}} packs."]),
   CH("22. Good plan or not? Circle. (4 marks)",[["Collecting old books for a village school",0],["Going to help at night without telling a grown-up",1],["Cleaning litter from the park with gloves on",0],["Giving away your little brother's toys without asking",1]],["good plan","not a good plan"])),
  pg("Social Studies Practice Paper (9)","We are citizens of Pakistan and of the world.","Practise the United Nations, children's rights and the Global Goals.",
   CH("23. Circle the right answer. (4 marks)",[["The United Nations was started in ...",["1945","1973"],0],["Pakistan joined the UN in ...",["1990","1947"],1],["The part of the UN that helps children is ...",["UNICEF","the FBR"],0],["The UN has ... member countries.",["19","193"],1]]),
   CH("24. Is it a right of every child? Circle. (4 marks)",[["to go to school",0],["to play",0],["to have the newest phone",1],["to be safe from harm",0]],YN),
   BK(["17","2030","water"]),
   F("25. Fill in. (3 marks)",["In 2015 the UN agreed {{17}} Global Goals.","They aim to make the world better by {{2030}}.","One goal is clean {{water}} for everyone."],1)),
  pg("Social Studies Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about provinces, the constitution, taxes, volunteering and global citizens.",
   CH("26. True or false? Circle. (5 marks)",[["Quetta is the capital of Balochistan.",0],["Parliament makes laws.",0],["Volunteers are always paid.",1],["Sales tax is added to things we buy.",0],["Only grown-ups have rights.",1]],TF),
   F("27. Spot the mistake. Write the right word. (3 marks)",["Lahore is the capital of KP. → {{Peshawar}}","Our constitution was passed in 1947. → {{1973}}","The UN was started in 2015. → {{1945}}"],1),
   WR("28. How can you be a good global citizen? Write two ideas. (2 marks)",[L,L,L]),
   WR(...HOW))
 ]);

 /* ---------- ICT: spreadsheets, making a poster, loops and conditions, online research, cyberbullying and kindness ---------- */
 paper("g3-computer",[
  pg("ICT Practice Paper (1)","","Practise spreadsheets for the term 2 test.",
   MA("1. Match the word to its meaning. Write the letter in the box. (4 marks)",["cell","row","column","formula"],["one box in the grid","goes across and has a number","goes down and has a letter","starts with = and works out an answer"]),
   NO("A1 Fruit, B1 Monday, C1 Tuesday. A2 Apples, B2 5, C2 7. A3 Bananas, B3 8, C3 6. A4 Mangoes, B4 4, C4 9."),
   F("2. Use the table. (4 marks)",["B3 = {{8}}","C4 = {{9}}","The cell with Apples is {{A2}}.","=B2+C2 gives {{12}}"],2),
   CH("3. Circle the right answer. (2 marks)",[["Rows are named with ...",["numbers","letters"],0],["Columns are named with ...",["numbers","letters"],1]])),
  pg("ICT Practice Paper (2)","Formulas do the maths for us.","Practise SUM and other formulas.",
   CN(["laptop","bar-chart"],"=SUM(B2:B4) adds every cell from B2 to B4. The colon means to. * means multiply and / means divide.","Formulas"),
   F("4. Use the table on page 1. (5 marks)",["=SUM(B2:B4) = {{17}}","=SUM(C2:C4) = {{22}}","=B4*2 = {{8}}","=C3/2 = {{3}}","=B3-B4 = {{4}}"],2),
   CH("5. What does it mean? Circle. (3 marks)",[["*",["multiply","add"],0],["/",["take away","divide"],1],[":",["to","equals"],0]]),
   WP("6. Savings: Week 1 Rs 50, Week 2 Rs 30, Week 3 Rs 70, Week 4 Rs 40. (2 marks)",["=SUM(B2:B5) gives Rs {{190}}.","The most was saved in Week {{3}}."])),
  pg("ICT Practice Paper (3)","A poster shares one message quickly.","Practise what makes a good poster.",
   CH("7. Good poster or not? Circle. (6 marks)",[["a title you can read from far away",0],["a picture that has nothing to do with the message",1],["a big, clear title",0],["ten different fonts",1],["one picture that matches the message",0],["long paragraphs of tiny words",1]],["good","not good"]),
   MA("8. Match. Write the letter in the box. (3 marks)",["purpose","audience","contrast"],["why you are making the poster","who will read it","how different two colours are"]),
   CH("9. Easy to read or hard to read? Circle. (4 marks)",[["pale grey words on a white background",1],["dark green words on a cream background",0],["yellow words on a white background",1],["white words on a dark blue background",0]],["easy to read","hard to read"])),
  pg("ICT Practice Paper (4)","Plan your poster before you make it.","Practise font sizes and planning a poster.",
   CN(["framed-picture","artist-palette"],"On an A4 poster the title can be size 48 to 72. Other words should be at least size 18. Use only one or two fonts.","Poster sizes"),
   BK(["title","18","fonts"]),
   F("10. Fill in. (3 marks)",["The biggest words on a poster are the {{title}}.","Other words should be at least size {{18}}.","Use only one or two {{fonts}}."],1),
   CH("11. Which poster suits little children? Circle. (2 marks)",[["",["big pictures and few words","long sentences and tiny pictures"],0],["",["bright, clear colours","pale, faded colours"],0]]),
   WR("12. Plan a poster: Save Water. (4 marks)",["Audience: _________________________________________","Title: ____________________________________________","Picture: __________________________________________","Three key words: ___________________________________"])),
  pg("ICT Practice Paper (5)","Algorithms use sequences, loops and conditions.","Practise sequences, loops and conditions.",
   CH("13. Sequence, loop or condition? Circle. (4 marks)",[["brush teeth, wash face, comb hair",0],["repeat 4 times: move 10",1],["if the light is red, then stop, else go",2],["open the door, walk in, sit down",0]],["sequence","loop","condition"]),
   BK(["3","4","90","120"]),
   F("14. Fill in. (4 marks)",["move, move, move is the same as repeat {{3}} times: move","To draw a square: repeat {{4}} times: move 10, turn {{90}} degrees","To draw a triangle: repeat 3 times: move 10, turn {{120}} degrees"],1),
   CH("15. True or false? Circle. (2 marks)",[["A forever loop repeats without stopping.",0],["A condition is a question with a yes or no answer.",0]],TF),
   CH("16. Code: if it is raining, then take an umbrella, else wear a cap. Circle. (3 marks)",[["It is raining.",["take an umbrella","wear a cap"],0],["It is sunny.",["take an umbrella","wear a cap"],1],["It is raining hard.",["wear a cap","take an umbrella"],1]])),
  pg("ICT Practice Paper (6)","Follow the code step by step.","Practise tracing code and finding bugs.",
   NO("Code: score = 0. Repeat 5 times: add 1 to score. If score > 4, then say Well done, else say Try again."),
   F("17. Trace the code. (4 marks)",["After the loop, score is {{5}}.","The sprite says {{Well done}}.","If the loop repeats 3 times, score is {{3}}.","Then the sprite says {{Try again}}."],1),
   CH("18. Find the bug. Circle. (3 marks)",[["To draw a square: repeat 3 times: move 10, turn 90.",["the number of repeats","the turn"],0],["To draw a triangle: repeat 3 times: move 10, turn 90.",["the number of repeats","the turn"],1],["If score > 4 then say Try again, else say Well done.",["the messages are swapped","nothing is wrong"],0]]),
   CH("19. True or false? Circle. (2 marks)",[["Loops make code shorter.",0],["A bug is a small insect in the computer.",1]],TF)),
  pg("ICT Practice Paper (7)","Research means looking for information to answer a question.","Practise keywords and search results.",
   F("20. Write the keywords. (4 marks)",["What is the biggest desert in the world? → {{biggest desert world}}","How tall is K2? → {{K2 height}}","What do pandas eat? → {{panda food}}","When was the Badshahi Mosque built? → {{Badshahi Mosque built}}"],1),
   MA("21. Match the part of a search result. Write the letter in the box. (3 marks)",["title","snippet","Ad or Sponsored"],["the name of the web page","a short summary of the page","a result someone paid to show"]),
   CH("22. Trust it or check it first? Circle. (6 marks)",[["a university website",0],["a pop-up that says you have won a prize",1],["a museum's website",0],["a page trying to sell you something",1],["a well-known news service",0],["a page with no writer and no date",1]],["trust it","check it first"])),
  pg("ICT Practice Paper (8)","Good researchers check facts and use their own words.","Practise checking sources and writing in your own words.",
   CN(["magnifying-glass-tilted-left","laptop"],"Before you trust a website, ask: Who wrote it? When was it written? Is it trying to sell me something? Can I find the same fact on two other good websites?","Check your sources"),
   BK(["two","sources","own words"]),
   F("23. Fill in. (3 marks)",["Check each fact on at least {{two}} trusted websites.","At the end of a project, list your {{sources}}.","Write what you learnt in your {{own words}}."],1),
   CH("24. True or false? Circle. (4 marks)",[["The first search result is always the best.",1],["Research online with a grown-up nearby.",0],["Copying a whole page and calling it yours is fair.",1],["If two good sources agree, the fact is probably true.",0]],TF),
   WR("25. Write one fact you found about a topic and where you found it. (2 marks)",["Fact: ____________________________________________","Source: __________________________________________"])),
  pg("ICT Practice Paper (9)","There is a real person behind every screen.","Practise spotting cyberbullying and being kind online.",
   CH("26. Kind or unkind online? Circle. (4 marks)",[["sending a mean message again and again",1],["saying well done on a friend's drawing",0],["sharing an embarrassing photo of someone",1],["inviting someone left out to join the game",0]],["kind","unkind"]),
   CH("27. Bystander or upstander? Circle. (4 marks)",[["joins in laughing at a mean post",0],["sees bullying and does nothing",0],["tells a grown-up",1],["sends a kind message to the person being hurt",1]],["bystander","upstander"]),
   BK(["True","Helpful","Inspiring","Necessary","Kind"]),
   F("28. Before you post, THINK. (5 marks)",["T: Is it {{True}}?","H: Is it {{Helpful}}?","I: Is it {{Inspiring}}?","N: Is it {{Necessary}}?","K: Is it {{Kind}}?"],2)),
  pg("ICT Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about spreadsheets, posters, code, research and online kindness.",
   CH("29. True or false? Circle. (5 marks)",[["=SUM adds a group of cells.",0],["A poster should have long paragraphs.",1],["A loop repeats instructions.",0],["Every website tells the truth.",1],["An upstander helps someone who is bullied.",0]],TF),
   F("30. Spot the mistake. Write the right word. (3 marks)",["In a spreadsheet, x means multiply. → {{*}}","Use six fonts on a poster. → one or {{two}}","A square needs repeat 3 times. → repeat {{4}} times"],1),
   WR("31. A friend gets a mean message in a game chat. Write two things they should do. (2 marks)",[L,L,L]),
   WR(...HOW))
 ]);

 /* ---------- AI: translation, AI in games, ethics, AI and the environment, building a prompt plan ---------- */
 paper("g3-ai",[
  pg("AI Practice Paper (1)","","Practise translation and languages for the term 2 test.",
   CH("1. Circle the right answer. (4 marks)",[["Translation apps change words from one ... to another.",["language","colour"],0],["The AI learned from millions of ...",["translated sentences","songs only"],0],["Translation apps can miss jokes, poems and ...",["numbers","idioms"],1],["Important work should be checked by ...",["a person who knows both languages","nobody"],0]]),
   CH("2. Is the app enough, or should a person check? Circle. (3 marks)",[["the word for apple on a menu",0],["a poem for a school competition",1],["the instructions on a medicine",1]],["app is enough","a person should check"]),
   F("3. A word-for-word translation of an idiom can be silly. (1 mark)",["It is raining cats and dogs means it is raining very {{hard}}."],1)),
  pg("AI Practice Paper (2)","Many games use AI.","Practise how AI plays and learns games.",
   CN(["video-game","chess-pawn","joystick"],"A computer player in chess or ludo uses AI to choose its moves. Characters in video games use AI to chase, hide or help. Game makers decide how the AI behaves.","AI in games"),
   CH("4. Does it use AI? Circle. (4 marks)",[["a computer chess player choosing its move",0],["a wooden chess board",1],["a game that makes levels harder as you get better",0],["a paper snakes and ladders board",1]],YN),
   BK(["itself","wins","champions"]),
   F("5. Fill in. (3 marks)",["Some chess programs learned by playing against {{itself}} millions of times.","They kept the moves that led to {{wins}}.","In the end they beat world {{champions}}."],1),
   CH("6. Healthy gaming? Circle. (3 marks)",[["setting a timer before you play",0],["playing until very late at night",1],["taking breaks to move and stretch",0]],["healthy","not healthy"])),
  pg("AI Practice Paper (3)","Ethics means thinking about what is right and fair.","Practise who decides the rules for AI.",
   CN(["balance-scale","busts-in-silhouette","robot"],"AI does not choose its own rules. People decide: the companies that build it, the government that makes laws, and the people who use it.","Who decides?"),
   CH("7. Who decides? Circle. (3 marks)",[["the laws about AI",["the government","the AI"],0],["how a chatbot should answer",["the chatbot","the company that builds it"],1],["whether you use AI for homework",["you and your teacher","the AI"],0]]),
   MA("8. Match the value to its meaning. Write the letter in the box. (4 marks)",["fair","safe","honest","private"],["works the same for everyone","does not cause harm","tells the truth","keeps personal details hidden"]),
   WR("9. A school wants a face camera for attendance. Write one good thing and one worry. (2 marks)",["Good thing: ______________________________________","Worry: ___________________________________________"])),
  pg("AI Practice Paper (4)","Good rules keep AI fair, safe, honest and private.","Practise spotting fair and unfair uses of AI.",
   CN(["shield","locked-with-key"],"Fair means AI works for everyone. Safe means it causes no harm. Honest means it does not trick people. Private means it keeps our details secret.","Good rules for AI"),
   CH("10. Fair or unfair? Circle. (6 marks)",[["A homework app gives the same help to every child.",0],["A photo app works badly for people with darker skin.",1],["A voice app only understands grown-ups.",1],["A reading app works in Urdu and English.",0],["A camera shares children's photos with strangers.",1],["A helper asks before it saves your name.",0]],["fair","unfair"]),
   CH("11. True or false? Circle. (3 marks)",[["AI chooses its own rules.",1],["People should check that AI is fair.",0],["Private details should be kept safe.",0]],TF),
   WR("12. Write one rule you think every AI should follow. (2 marks)",[L,L])),
  pg("AI Practice Paper (5)","AI can help protect the planet.","Practise how AI helps the environment.",
   CN(["globe-showing-asia-australia","satellite","deciduous-tree"],"AI looks through satellite pictures and marks changes: a smaller forest, a drying lake or a melting glacier. Scientists then check the marked places.","AI for the planet"),
   CH("13. How can AI help? Circle. (4 marks)",[["spotting forest fires from satellite pictures",0],["predicting floods",0],["saving energy in buildings",0],["planting trees by itself in every city",1]],["AI can help","AI cannot do this"]),
   BK(["satellites","glacier","scientists"]),
   F("14. Fill in. (3 marks)",["{{satellites}} take pictures of the whole Earth.","AI can spot a {{glacier}} melting in Gilgit-Baltistan.","{{scientists}} check the places AI marks."],1),
   WP("15. Picture maths. (2 marks)",["A satellite takes 400 pictures a day. In 5 days it takes {{2000}} pictures.","AI marks 12 of 400 pictures. People check {{12}} pictures, not 400."])),
  pg("AI Practice Paper (6)","AI uses electricity and water in big data centres.","Practise using AI wisely.",
   CN(["high-voltage","droplet"],"Huge data centres run AI. They use a lot of electricity, and water to keep the computers cool. Using AI for a big problem is worth it. Using it for silly things all day wastes energy.","AI uses energy"),
   CH("16. Worth the energy or a waste? Circle. (6 marks)",[["helping doctors read X-rays",0],["writing 50 versions of your name for fun",1],["warning people about a flood",0],["asking a chatbot the same silly joke 100 times",1],["finding sick crops early",0],["making pictures all day just for fun",1]],["worth it","a waste"]),
   CH("17. Circle the right answer. (2 marks)",[["Data centres use a lot of ...",["electricity","sand"],0],["People must use AI ...",["wisely","all day"],0]]),
   WR("18. Write two ways AI could help keep Pakistan's rivers clean. (2 marks)",[L,L,L])),
  pg("AI Practice Paper (7)","A clear prompt gets a better answer.","Practise the parts of a good prompt.",
   CN(["speech-balloon","robot","memo"],"A prompt is what you type or say to a chatbot. A good prompt says what you want, who it is for, any details and the form of the answer. Then you check the answer.","Prompts"),
   MA("19. Match the part of a prompt to its example. Write the letter in the box. (4 marks)",["what you want","who it is for","details","the form of the answer"],["explain the water cycle","for a Grade 3 child","use the words evaporation and rain","as 4 short steps"]),
   CH("20. Which prompt is better? Circle. (4 marks)",[["",["draw","describe a cat for a picture book, in 3 sentences"],1],["",["tell me about plants","list 3 things plants need, for a Grade 3 child"],1],["",["write a short poem about the moon for my class","moon"],0],["",["explain fractions with a pizza example, in 3 steps","fractions"],0]])),
  pg("AI Practice Paper (8)","If the first answer is not right, ask again with more details.","Practise improving prompts and using answers honestly.",
   CN(["repeat-button","speech-balloon","thinking-face"],"If the first answer is not right, ask again and say what to change. Never copy an answer as your own work.","Ask again"),
   BK(["shorter","simpler","example","list"]),
   F("21. What should you ask? (4 marks)",["The answer is one long paragraph. → Make it a {{list}}.","The answer is too long. → Make it {{shorter}}.","The words are too hard. → Use {{simpler}} words.","I do not understand. → Add an {{example}}."],1),
   CH("22. True or false? Circle. (3 marks)",[["You can copy a chatbot answer as your own homework.",1],["You should check the answer.",0],["A good prompt says what you want.",0]],TF),
   WR("23. Write a good prompt to learn about the markhor. (3 marks)",[L,L])),
  pg("AI Practice Paper (9)","Remember all five AI topics from this term.","Practise translation, games, ethics, the environment and prompts.",
   CH("24. Which topic is it about? Circle. (5 marks)",[["a computer chess player",1],["an app that changes English into Urdu",0],["AI that spots a melting glacier",3],["deciding if a face camera is fair",2],["asking a chatbot for 4 short steps",4]],["translation","games","ethics","environment","prompts"]),
   WP("25. AI maths. (3 marks)",["A chess program played 1000 games and won 750. It lost or drew {{250}} games.","A translation app gets 18 of 20 sentences right. It gets {{2}} wrong.","A prompt asks for 4 steps. The answer gives 6. That is {{2}} too many."])),
  pg("AI Practice Paper (10)","Think carefully. Add up your marks from all ten pages.","Reason about AI in translation, games, ethics, the environment and prompts.",
   CH("26. True or false? Circle. (5 marks)",[["Translation apps never make mistakes.",1],["Game makers decide how game AI behaves.",0],["AI decides its own rules.",1],["AI uses electricity.",0],["Asking again with more details can give a better answer.",0]],TF),
   F("27. Spot the mistake. Write the right word. (3 marks)",["AI checks every important translation itself. → a {{person}} should check","Using AI for silly things saves energy. → it {{wastes}} energy","A good prompt never says who it is for. → it {{says}} who it is for"],1),
   WR("28. How will you use AI wisely? Write two ideas. (2 marks)",[L,L,L]),
   WR(...HOW))
 ]);

 /* ---------- Urdu: زمانہ، رموزِ اوقاف، کہانی نویسی، نظم کا مطالعہ، فہمِ عبارت ---------- */
 paper("g3-urdu",[
  pg("امتحانی پرچہ (۱)|Practice paper 1","","Practise tenses (zamana) for the term 2 test.",
   CH("۱۔ زمانہ پہچانیں۔ دائرہ لگائیں۔ (۴ نمبر)",[["احمد نے خط لکھا۔",0],["بچے کھیل رہے ہیں۔",1],["میں کل آؤں گا۔",2],["کل بارش ہوگی۔",2]],["ماضی","حال","مستقبل"]),
   BK(["گیا","جاتا ہے","جائے گا"]),
   F("۲۔ خالی جگہ میں صحیح فعل لکھیں۔ (۳ نمبر)",["کل علی بازار {{گیا}}۔","علی روز سکول {{جاتا ہے}}۔","علی اگلے ہفتے لاہور {{جائے گا}}۔"],1,1)),
  pg("امتحانی پرچہ (۲)|Practice paper 2","زمانے تین ہیں: ماضی، حال اور مستقبل۔","Practise changing the tense of sentences.",
   F("۳۔ جملے کا زمانہ بدلیں۔ (۴ نمبر)",["میں کھانا کھاتا ہوں۔ (ماضی) ← میں نے کھانا {{کھایا}}۔","وہ کتاب پڑھتی ہے۔ (مستقبل) ← وہ کتاب {{پڑھے گی}}۔","ہم پارک گئے۔ (حال) ← ہم پارک {{جاتے ہیں}}۔","بچے کھیلیں گے۔ (ماضی) ← بچے {{کھیلے}}۔"],1,1),
   CH("۴۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۲ نمبر)",[["مستقبل کے جملے کے آخر میں اکثر گا، گی یا گے آتا ہے۔",0],["\"میں نے پانی پیا\" حال کا جملہ ہے۔",1]],["صحیح","غلط"]),
   WR("۵۔ تین جملے لکھیں: ایک ماضی، ایک حال اور ایک مستقبل کا۔ (۳ نمبر)",["ماضی: ________________________________","حال: _________________________________","مستقبل: ______________________________"])),
  pg("امتحانی پرچہ (۳)|Practice paper 3","رموزِ اوقاف سے پتا چلتا ہے کہ کہاں رکنا ہے اور کیسے پڑھنا ہے۔","Practise punctuation marks in Urdu.",
   CH("۶۔ جملے کے آخر میں کون سا نشان آئے گا؟ دائرہ لگائیں۔ (۴ نمبر)",[["تم کہاں جا رہے ہو",1],["آج موسم بہت اچھا ہے",0],["واہ کتنا پیارا پھول ہے",2],["کیا تم نے کھانا کھایا",1]],["۔","؟","!"]),
   MA("۷۔ نشان کو اس کے نام سے ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)",["۔","؟","،","!"],["ختمہ","سوالیہ نشان","سکتہ","ندائیہ نشان"]),
   CH("۸۔ کون سا جملہ درست لکھا ہے؟ دائرہ لگائیں۔ (۲ نمبر)",[["",["میں نے آم، کیلے اور سیب خریدے۔","میں نے آم کیلے، اور سیب خریدے۔"],0],["",["تمہارا نام کیا ہے۔","تمہارا نام کیا ہے؟"],1]])),
  pg("امتحانی پرچہ (۴)|Practice paper 4","کسی کی کہی ہوئی بات واوین “ ” میں لکھتے ہیں۔","Practise speech marks and using every punctuation mark.",
   CN(["speech-balloon","pencil"],"بات سے پہلے رابطہ (:) لگاتے ہیں اور بات کو واوین “ ” کے اندر لکھتے ہیں۔ جیسے: امی نے کہا: “ہاتھ دھو کر آؤ۔”","واوین"),
   F("۹۔ خالی جگہ میں صحیح نشان لگائیں۔ (۴ نمبر)",["کیا تم میرے ساتھ چلو گے{{؟}}","ارے{{!}} بارش ہو گئی۔","میرے بستے میں کتاب{{،}} کاپی اور پنسل ہے۔","آج سکول میں چھٹی ہے{{۔}}"],2,1),
   CH("۱۰۔ واوین کہاں لگیں گے؟ دائرہ لگائیں۔ (۲ نمبر)",[["ابو نے کہا: جلدی سو جاؤ۔",["“جلدی سو جاؤ۔”","“ابو نے کہا”"],0],["استانی نے پوچھا: سبق یاد ہے؟",["“استانی نے پوچھا”","“سبق یاد ہے؟”"],1]]),
   WR("۱۱۔ ایک سوالیہ جملہ اور ایک ندائیہ جملہ لکھیں۔ (۲ نمبر)",["سوالیہ: _______________________________","ندائیہ: _______________________________"])),
  pg("امتحانی پرچہ (۵)|Practice paper 5","ہر کہانی کا عنوان، کردار، آغاز، درمیانی حصہ اور انجام ہوتا ہے۔","Practise the parts of a story and story joining words.",
   MA("۱۲۔ ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)",["عنوان","کردار","آغاز","انجام"],["کہانی کا نام","کہانی کے لوگ یا جانور","کہانی کا شروع","کہانی کا آخر"]),
   BK(["ایک دن","پھر","اچانک","آخرکار"]),
   F("۱۳۔ کہانی کے ربط والے الفاظ لکھیں۔ (۴ نمبر)",["{{ایک دن}} حامد باغ میں گیا۔","{{پھر}} اس نے درخت پر ایک گھونسلا دیکھا۔","{{اچانک}} چڑیا کا ایک بچہ نیچے گر گیا۔","{{آخرکار}} حامد نے بچے کو گھونسلے میں رکھ دیا۔"],1,1),
   CH("۱۴۔ صحیح جواب پر دائرہ لگائیں۔ (۲ نمبر)",[["حامد کی کہانی کا سبق کیا ہے؟",["جانوروں پر رحم کرو","درخت پر مت چڑھو"],0],["کہانی میں کرداروں کی بات چیت کو کیا کہتے ہیں؟",["عنوان","مکالمہ"],1]])),
  pg("امتحانی پرچہ (۶)|Practice paper 6","خاکہ پڑھیں اور کہانی لکھیں۔","Practise putting a story in order and writing one.",
   F("۱۵۔ کہانی کے جملوں کو ترتیب دیں۔ ۱ سے ۴ تک نمبر لکھیں۔ (۴ نمبر)",["استاد نے اسے شاباش دی۔ {{۴}}","اسے ایک گرا ہوا بٹوہ ملا۔ {{۲}}","بلال سکول کے میدان میں کھیل رہا تھا۔ {{۱}}","اس نے بٹوہ استاد کو دے دیا۔ {{۳}}"],1,1),
   CH("۱۶۔ اس کہانی کا سبق کیا ہے؟ دائرہ لگائیں۔ (۱ نمبر)",[["",["ایمانداری","جلد بازی"],0]]),
   NO("خاکہ: ایک بچی، بارش کا دن، بھیگی ہوئی بلی، گھر لانا، دودھ پلانا۔ سبق: رحم دلی۔"),
   WR("۱۷۔ خاکے کی مدد سے کہانی لکھیں۔ عنوان بھی لکھیں۔ (۵ نمبر)",["عنوان: ________________________________","______________________________________________","______________________________________________","______________________________________________","______________________________________________"])),
  pg("امتحانی پرچہ (۷)|Practice paper 7","شاعری میں لکھی گئی تحریر کو نظم کہتے ہیں۔","Practise poem words and rhyming words.",
   MA("۱۸۔ ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)",["شاعر","مصرع","شعر","قافیہ"],["نظم لکھنے والا","نظم کی ایک سطر","دو مصرعے مل کر","آخر میں آنے والے ہم آواز الفاظ"]),
   CH("۱۹۔ ہم قافیہ لفظ پر دائرہ لگائیں۔ (۴ نمبر)",[["رات",["بات","دن"],0],["پھول",["پتا","دھول"],1],["آسمان",["جہان","زمین"],0],["ہوا",["پانی","دوا"],1]]),
   CH("۲۰۔ نظم یا نثر؟ دائرہ لگائیں۔ (۲ نمبر)",[["ایک کہانی جو جملوں میں لکھی ہو",1],["مصرعوں میں لکھی ہوئی تحریر جس میں قافیہ ہو",0]],["نظم","نثر"])),
  pg("امتحانی پرچہ (۸)|Practice paper 8","نظم پڑھیں اور سوالوں کے جواب دیں۔","Practise reading a new poem: rhyme, refrain and main idea.",
   PA("ہمارا میدان\nسبز سبز گھاس کا میدان ہے\nیہ ہمارے سکول کی شان ہے\nدوڑیں، کھیلیں، ہنسیں، گائیں\nہر بچے کی یہ مسکان ہے"),
   F("۲۱۔ نظم کے بارے میں لکھیں۔ (۴ نمبر)",["نظم کا عنوان: {{ہمارا میدان}}","میدان کا ہم قافیہ لفظ: {{شان}}","ہر شعر کے آخر میں بار بار آنے والا لفظ (ردیف): {{ہے}}","نظم میں کتنے مصرعے ہیں؟ {{چار}}"],1,1),
   CH("۲۲۔ صحیح جواب پر دائرہ لگائیں۔ (۱ نمبر)",[["بچے میدان میں کیا کرتے ہیں؟",["سوتے ہیں","کھیلتے ہیں"],1]]),
   WR("۲۳۔ اس نظم کا مرکزی خیال لکھیں۔ (۲ نمبر)",["______________________________________________"])),
  pg("امتحانی پرچہ (۹)|Practice paper 9","عبارت غور سے پڑھیں۔ پھر سوالوں کے جواب دیں۔","Practise reading a passage and answering in full sentences.",
   PA("ہمارا قومی پرندہ\nچکور پاکستان کا قومی پرندہ ہے۔ یہ پہاڑی علاقوں میں رہتا ہے۔ اس کے پر بھورے اور سرمئی ہوتے ہیں اور اس کی چونچ اور پاؤں سرخ ہوتے ہیں۔ چکور زمین پر دانے، بیج اور کیڑے کھاتا ہے۔ یہ زیادہ اونچا نہیں اڑتا بلکہ تیزی سے دوڑتا ہے۔"),
   CH("۲۴۔ صحیح جواب پر دائرہ لگائیں۔ (۳ نمبر)",[["چکور کہاں رہتا ہے؟",["سمندر میں","پہاڑی علاقوں میں"],1],["چکور کی چونچ کس رنگ کی ہے؟",["سرخ","پیلی"],0],["چکور زیادہ تر کیا کرتا ہے؟",["اونچا اڑتا ہے","تیزی سے دوڑتا ہے"],1]]),
   BK(["بھورے","دانے","کیڑے"]),
   F("۲۵۔ عبارت سے خالی جگہ پُر کریں۔ (۳ نمبر)",["اس کے پر {{بھورے}} اور سرمئی ہوتے ہیں۔","چکور زمین پر {{دانے}}، بیج اور {{کیڑے}} کھاتا ہے۔"],1,1)),
  pg("امتحانی پرچہ (۱۰)|Practice paper 10","غور سے سوچیں۔ دسوں صفحوں کے نمبر جمع کریں۔","Reason about tenses, punctuation, stories, poems and reading.",
   CH("۲۶۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۴ نمبر)",[["\"وہ کل آئے گا\" ماضی کا جملہ ہے۔",1],["ہر کہانی کا ایک عنوان ہوتا ہے۔",0],["نظم کی ایک سطر کو شعر کہتے ہیں۔",1],["جواب ہمیشہ مکمل جملوں میں لکھنا چاہیے۔",0]],["صحیح","غلط"]),
   F("۲۷۔ غلطی درست کریں۔ صحیح لفظ لکھیں۔ (۲ نمبر)",["ارے؟ بارش ہو گئی۔ ← ارے کے بعد {{!}} آئے گا۔","دو مصرعوں سے ایک قافیہ بنتا ہے۔ ← ایک {{شعر}} بنتا ہے۔"],1,1),
   WR("۲۸۔ \"میرا پسندیدہ موسم\" پر دو جملے لکھیں۔ رموزِ اوقاف کا خیال رکھیں۔ (۲ نمبر)",["______________________________________________","______________________________________________"]),
   WR(...HOWU))
 ],1);
});

/* D17: Grade 3 Maths topics 1 to 4 (Multiplication and division, Fractions, Bar models, Measurement).
   Same method as depth_g2.js D13 to D16: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='g3-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const MD=['multiply','divide'],AS=['add','subtract'];
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};

 /* ---- Topic 1: Multiplication and division ---- */
 mo(1,'Times Tables 3 and 4',
  CN(['abacus'],'The 3 times table counts in threes: 3, 6, 9, 12. The 4 times table is double the 2 times table: 2 × 6 = 12, so 4 × 6 = 24. Double the 3s to get the 6s, and double the 4s to get the 8s.','Tables that are linked'),
  BX('B. Count in threes and in fours.',['3|6|{{9}}|12|{{15}}|18|{{21}}|24|{{27}}|30','4|8|{{12}}|16|{{20}}|24|{{28}}|32|{{36}}|40']),
  F('C. Missing numbers.',['{{7}} × 4 = 28','3 × {{8}} = 24','{{11}} × 3 = 33','4 × {{12}} = 48','{{6}} × 3 = 18','4 × {{9}} = 36'],3),
  F('D. Double to find the 6s and 8s.',['3 × 7 = 21, so 6 × 7 = {{42}}','4 × 6 = 24, so 8 × 6 = {{48}}','3 × 9 = 27, so 6 × 9 = {{54}}','4 × 8 = 32, so 8 × 8 = {{64}}'],2));
 mo(2,'Sharing Equally',
  CN(['cookie'],'Dividing is the opposite of multiplying. If 4 × 6 = 24, then 24 ÷ 4 = 6 and 24 ÷ 6 = 4. Dividing can mean sharing into equal groups, or finding how many groups there are.','Divide with your tables'),
  FP('C. Share equally. Fill in.',[['cookie','27 biscuits shared by 3 children: {{9}} each'],['red-apple','36 apples in bags of 4: {{9}} bags'],['pencil','21 pencils in 3 pots: {{7}} in each pot'],['egg','40 eggs in boxes of 4: {{10}} boxes']],2),
  F('D. Write the fact family.',['3 × 8 = 24, 8 × 3 = {{24}}, 24 ÷ 3 = {{8}}, 24 ÷ 8 = {{3}}','4 × 9 = 36, 9 × 4 = {{36}}, 36 ÷ 4 = {{9}}, 36 ÷ 9 = {{4}}'],1),
  F('E. Missing numbers.',['{{33}} ÷ 3 = 11','{{44}} ÷ 4 = 11','16 ÷ {{4}} = 4','27 ÷ {{3}} = 9'],2));
 mo(3,'Word Problems',
  NO('<b>Multiply or divide?</b> Multiply when you know how many groups and how many are in each group. Divide when you know the total and need to find how many in each group, or how many groups.'),
  WP('B. More problems.',['A cricket team has 11 players. 3 teams have {{33}} players.','A van carries 4 boxes of mangoes on each trip. It makes 7 trips. It carries {{28}} boxes.','36 children sit at tables of 4. They need {{9}} tables.','A pack of 3 juice boxes costs Rs 90. One juice box costs Rs {{30}}.']),
  CH('C. Multiply or divide? Circle.',[['There are 8 bags of 4 oranges. How many oranges?',0],['30 cards are shared by 3 friends. How many each?',1]],MD));
 addPages(S,'Multiplication and division',[
  pg('Multiplication and Division Warm-up ★','Start here if the 3 and 4 times tables are new. Use counters or beans.','Count in 3s and 4s and find totals of equal groups.',
   CN(['egg'],'Equal groups have the same number in each group. 3 groups of 4 is 4 + 4 + 4 = 12, so 3 × 4 = 12. Sharing 12 into 3 equal groups gives 4 in each group, so 12 ÷ 3 = 4.','Equal groups'),
   FP('A. Count the groups.',[['red-apple','3 bags of 3 apples: 3 + 3 + 3 = {{9}}'],['bicycle','A tricycle has 3 wheels. 4 tricycles have {{12}} wheels.'],['cat','A cat has 4 legs. 2 cats have {{8}} legs.'],['cookie','5 plates of 4 biscuits: {{20}} biscuits']],2),
   BX('B. Count on.',['3|6|{{9}}|12|{{15}}','4|8|{{12}}|16|{{20}}']),
   F('C. Times facts.',['3 × 3 = {{9}}','5 × 4 = {{20}}','10 × 4 = {{40}}'],3),
   F('D. Share equally.',['6 sweets for 3 children: {{2}} each','12 sweets for 4 children: {{3}} each','15 sweets for 3 children: {{5}} each','20 sweets for 4 children: {{5}} each'],2)),
  pg('Multiplication and Division Challenge ★★★','Think carefully. Show your thinking.','Reason about multiplying and dividing: spot mistakes, solve puzzles and explain.',
   CH('A. True or false? Circle.',[['7 × 4 = 28',0],['9 × 3 = 24',1],['4 × 6 is the same as 6 × 4.',0],['36 ÷ 4 = 8',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 8 × 3 = 21. It is {{24}}.','Sara says 32 ÷ 4 = 9. It is {{8}}.','Zain says 6 × 4 = 6 + 4 = 10. It is {{24}}.'],1),
   F('C. Puzzles.',['I am in the 3 and the 4 times tables. I am less than 20. I am {{12}}.','Divide me by 4 and you get 7. I am {{28}}.','{{6}} × 4 = 8 × 3','3 × {{8}} = 4 × 6 = {{24}}']),
   WP('D. Think it through.',['Hira has 30 stickers. She puts 4 on each page. She fills {{7}} pages and has {{2}} left over.','Bilal buys 4 pencils at Rs 15 each and 3 erasers at Rs 10 each. He pays Rs {{90}}.'])),
  pg('Topic Test: Multiplication and division (1)','Answer every question. Ask a grown-up to mark it out of 44.','Check times facts, division facts, missing numbers and fact families.',
   SC(44,22,34),
   F('1. Times facts. (8 marks)',['6 × 3 = {{18}}','7 × 4 = {{28}}','9 × 3 = {{27}}','8 × 4 = {{32}}','4 × 3 = {{12}}','12 × 4 = {{48}}','11 × 3 = {{33}}','6 × 4 = {{24}}'],4),
   F('2. Divide. (6 marks)',['21 ÷ 3 = {{7}}','36 ÷ 4 = {{9}}','24 ÷ 3 = {{8}}','16 ÷ 4 = {{4}}','30 ÷ 3 = {{10}}','40 ÷ 4 = {{10}}'],3),
   F('3. Missing numbers. (4 marks)',['{{9}} × 4 = 36','3 × {{5}} = 15','{{28}} ÷ 4 = 7','27 ÷ {{3}} = 9'],2),
   F('4. Write the fact family. (6 marks: 1 for each box)',['3 × 6 = 18, 6 × 3 = {{18}}, 18 ÷ 3 = {{6}}, 18 ÷ 6 = {{3}}','4 × 7 = 28, 7 × 4 = {{28}}, 28 ÷ 4 = {{7}}, 28 ÷ 7 = {{4}}'],1),
   BX('5. Count on. (4 marks)',['12|15|18|{{21}}|{{24}}','20|24|28|{{32}}|{{36}}'])),
  pg('Topic Test: Multiplication and division (2)','Answer every question. Add up your marks from both pages.','Check choosing multiply or divide, word problems and spotting mistakes.',
   CH('6. Multiply or divide? Circle. (4 marks)',[['6 boxes of 4 cakes. How many cakes?',0],['24 pens shared by 3 children. How many each?',1],['How many groups of 4 in 32?',1],['A triangle has 3 sides. How many sides on 7 triangles?',0]],MD),
   WP('7. Word problems. (8 marks: 2 each)',['A flower has 4 petals. 8 flowers have {{32}} petals.','27 children make teams of 3. There are {{9}} teams.','Ammi buys 3 dozen eggs. A dozen is 12. She buys {{36}} eggs.','Rs 40 is shared by 4 children. Each gets Rs {{10}}.']),
   F('8. Spot the mistake. Write the right answer. (4 marks: 2 each)',['Hina says 7 × 3 = 24. It is {{21}}.','Ali says 36 ÷ 3 = 11. It is {{12}}.'],1),
   HOW),
  pg('Word Mat: Multiplication and division','Keep this mat on the table while you work. Say the tables out loud.','Know the 3, 4, 6 and 8 times tables and the words for multiplying and dividing.',
   TB([1,2,3,4,5,6,7,8,9,10].map(n=>[`${n} × 3 = <b>${n*3}</b>`,`${n} × 4 = <b>${n*4}</b>`,`${n} × 6 = <b>${n*6}</b>`,`${n} × 8 = <b>${n*8}</b>`]),['3 times table','4 times table','6 times table','8 times table']),
   NO('<b>Fact family</b>: 3 × 4 = 12 &nbsp;·&nbsp; 4 × 3 = 12 &nbsp;·&nbsp; 12 ÷ 3 = 4 &nbsp;·&nbsp; 12 ÷ 4 = 3'),
   NO('<b>Tips</b><br>1. Turn it around: 3 × 8 = 8 × 3.<br>2. The 6s are double the 3s. The 8s are double the 4s.<br>3. Check a division by multiplying: 28 ÷ 4 = 7 because 7 × 4 = 28.<br>4. Divide means share equally or make equal groups.'),
   NO('<b>Maths words</b>: <b>multiply</b> · <b>times</b> · <b>product</b> · <b>groups of</b> · <b>divide</b> · <b>share</b> · <b>equal groups</b> · <b>fact family</b> · <b>inverse</b> · <b>left over</b>'),
   BK(['multiply','product','divide','share','equal','fact family','inverse','left over']))]);

 /* ---- Topic 2: Fractions ---- */
 mo(4,'Halves, Thirds, Quarters',
  CN(['pizza'],'A fraction is an equal part of a whole. The bottom number (the denominator) tells how many equal parts. The top number (the numerator) tells how many parts we take. ¾ means 3 of 4 equal parts.','Equal parts'),
  F('B. Fill in.',['In ¾ the numerator is {{3}} and the denominator is {{4}}.','A shape cut into 5 equal parts: each part is one {{fifth}}.','{{2}} quarters make one half.','{{3}} thirds make one whole.'],1));
 mo(5,'Fraction of a Number',
  CN(['cookie'],'To find a unit fraction of a number, divide by the bottom number: ¼ of 20 = 20 ÷ 4 = 5. To find ¾ of 20, find ¼ first, then multiply by 3: 5 × 3 = 15.','Fractions of amounts'),
  F('B. Find the fraction.',['⅕ of 25 = {{5}}','⅒ of 50 = {{5}}','⅙ of 18 = {{3}}','⅛ of 32 = {{4}}','⅓ of 30 = {{10}}','¼ of 36 = {{9}}'],3),
  F('C. Find more than one part.',['¾ of 12 = {{9}}','⅔ of 15 = {{10}}','¾ of 40 = {{30}}','⅖ of 20 = {{8}}'],2),
  FP('D. Look and solve.',[['red-apple','¼ of 16 apples are red: {{4}}'],['cookie','⅓ of 24 biscuits are eaten: {{8}}'],['balloon','½ of 18 balloons pop: {{9}}'],['pencil','⅕ of 30 pencils are blue: {{6}}']],2));
 mo(6,'Compare Fractions',
  CN(['pizza'],'When the top numbers are the same, the fraction with the smaller bottom number is bigger: ½ is bigger than ¼ because halves are bigger pieces. When the bottom numbers are the same, compare the top numbers: ¾ is bigger than ¼.','Comparing fractions'),
  F('C. Write > or <.',['⅕ {{<}} ⅓','⅝ {{>}} ⅜','½ {{>}} ⅙','⅖ {{<}} ⅘','¼ {{<}} ½','⅞ {{>}} ⅛'],3),
  F('D. Order from smallest to greatest.',['½, ¼, ⅓ → {{¼, ⅓, ½}}','⅗, ⅕, ⅘ → {{⅕, ⅗, ⅘}}'],1));
 addPages(S,'Fractions',[
  pg('Fractions Warm-up ★','Start here if fractions are new. Fold a sheet of paper to help you.','Name halves, thirds and quarters and find half and a quarter of small numbers.',
   CN(['flatbread'],'Cut a roti into 2 equal parts: each part is a half (½). 3 equal parts: each is a third (⅓). 4 equal parts: each is a quarter (¼). The parts must be the same size.','Halves, thirds and quarters'),
   FR('A. Write the fraction that is shaded.',[[2,1,'rect'],[4,1,'circle'],[3,1,'circle'],[4,3,'rect']]),
   F('B. Half of the number.',['½ of 4 = {{2}}','½ of 8 = {{4}}','½ of 10 = {{5}}','½ of 14 = {{7}}','½ of 20 = {{10}}','½ of 6 = {{3}}'],3),
   F('C. A quarter of the number.',['¼ of 4 = {{1}}','¼ of 8 = {{2}}','¼ of 12 = {{3}}','¼ of 16 = {{4}}'],2),
   CH('D. Circle the bigger part.',[['',['½','¼'],0],['',['⅓','½'],1]])),
  pg('Fractions Challenge ★★★','Think carefully. Show your thinking.','Reason about fractions: spot mistakes, compare and solve puzzles.',
   CH('A. True or false? Circle.',[['¼ is bigger than ⅓.',1],['¾ of 8 is 6.',0],['Two halves make one whole.',0],['⅕ of 20 is 5.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says ⅓ of 21 is 3. It is {{7}}.','Sara says ⅛ is bigger than ½ because 8 is bigger than 2. The bigger fraction is {{½}}.','Zain says ¾ of 16 is 4. It is {{12}}.'],1),
   F('C. Puzzles.',['¼ of me is 6. I am {{24}}.','⅓ of me is 5. I am {{15}}.','½ of 30 = ⅓ of {{45}}','¼ of 20 = ½ of {{10}}']),
   WP('D. Think it through.',['Hamza has 24 marbles. He gives ¼ to Ali and ⅓ to Sara. He gives away {{14}} marbles and keeps {{10}}.','A ribbon is 40 cm long. Hina uses ⅗ of it. She uses {{24}} cm.'])),
  pg('Topic Test: Fractions (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check naming fractions, the parts of a fraction and fractions of numbers.',
   SC(34,17,27),
   FR('1. Write the fraction that is shaded. (4 marks)',[[3,2,'rect'],[8,5,'circle'],[6,4,'rect'],[5,3,'circle']]),
   F('2. Fill in. (4 marks)',['In ⅝ the denominator is {{8}}.','In ⅗ the numerator is {{3}}.','{{4}} quarters make one whole.','{{2}} halves make one whole.'],2),
   F('3. Find the fraction. (6 marks)',['½ of 18 = {{9}}','⅓ of 27 = {{9}}','¼ of 28 = {{7}}','⅕ of 35 = {{7}}','⅒ of 90 = {{9}}','⅙ of 24 = {{4}}'],3),
   F('4. Find more than one part. (4 marks)',['¾ of 16 = {{12}}','⅔ of 21 = {{14}}','⅖ of 15 = {{6}}','¾ of 100 = {{75}}'],2)),
  pg('Topic Test: Fractions (2)','Answer every question. Add up your marks from both pages.','Check comparing and ordering fractions and fraction word problems.',
   F('5. Write > or <. (4 marks)',['⅓ {{>}} ¼','⅖ {{<}} ⅗','⅙ {{<}} ½','⅞ {{>}} ⅝'],2),
   F('6. Order from smallest to greatest. (2 marks)',['⅓, ⅛, ½ → {{⅛, ⅓, ½}}','¾, ¼, ½ → {{¼, ½, ¾}}'],1),
   WP('7. Word problems. (8 marks: 2 each)',['A bag has 20 sweets. ¼ of them are red. {{5}} sweets are red.','A pizza has 8 slices. Ali eats 3 slices. He eats {{⅜}} of the pizza.','There are 30 children. ⅔ of them like cricket. {{20}} children like cricket.','Abbu has Rs 900. He saves ⅓ of it. He saves Rs {{300}}.']),
   CH('8. Circle the right answer. (2 marks)',[['Which is the biggest?',['⅕','½','⅛'],1],['Which is equal to one whole?',['⅔','⅗','4/4'],2]]),
   HOW),
  pg('Word Mat: Fractions','Keep this mat on the table while you work. Read the words together.','Know fraction names and how to find a fraction of a number.',
   CN(['pizza'],'A fraction is an equal part of a whole. ¾ means the whole is cut into 4 equal parts and we take 3 of them. The top number is the numerator. The bottom number is the denominator.','What a fraction means'),
   TB([['½','one half','2'],['⅓','one third','3'],['¼','one quarter','4'],['⅕','one fifth','5'],['⅙','one sixth','6'],['⅛','one eighth','8'],['⅒','one tenth','10']],['fraction','we say','equal parts in the whole']),
   NO('<b>Example</b>: ¾ of 20. First find ¼: 20 ÷ 4 = 5. Then take 3 quarters: 5 × 3 = 15. So ¾ of 20 = 15.'),
   NO('<b>Tips</b><br>1. The parts must be equal.<br>2. Same top number: the smaller bottom number is the bigger fraction (½ &gt; ¼).<br>3. Same bottom number: the bigger top number is the bigger fraction (¾ &gt; ¼).'),
   NO('<b>Maths words</b>: <b>fraction</b> · <b>whole</b> · <b>equal parts</b> · <b>half</b> · <b>third</b> · <b>quarter</b> · <b>numerator</b> · <b>denominator</b> · <b>compare</b> · <b>order</b>'),
   BK(['fraction','whole','equal parts','half','third','quarter','numerator','denominator']))]);

 /* ---- Topic 3: Bar models ---- */
 mo(7,'Part-Whole Bar Models',
  CN(['abacus'],'A bar model shows the whole and its parts. Whole = part + part. If the whole is missing, add the parts. If a part is missing, take the other part away from the whole.','Parts and the whole'),
  WP('B. Draw a bar model, then solve.',['A school has 236 boys and 258 girls. There are {{494}} children.','A tank holds 600 litres. 245 litres are used. {{355}} litres are left.']));
 mo(8,'Comparison Problems',
  CN(['straight-ruler'],'In a comparison bar model we draw two bars, one under the other. The extra bit on the longer bar is the difference: bigger − smaller.','Comparing with bars'),
  WP('B. More problems.',['Hamza scored 68 runs. Ali scored 29 fewer. Ali scored {{39}} runs.','A pencil costs Rs 45. A pen costs Rs 30 more. The pen costs Rs {{75}}.','Zara has 125 stickers. Hira has 160. Hira has {{35}} more.']),
  CH('C. Add or subtract? Circle.',[['Sara has 40 beads. Hina has 15 more. How many does Hina have?',0],['A blue bag costs Rs 300. A red bag costs Rs 80 less. How much is the red bag?',1],['Ali is 132 cm tall. Bilal is 118 cm. How much taller is Ali?',1]],AS));
 mo(9,'Two-Step Problems',
  NO('<b>Two steps</b>: first find the number you need, then use it to answer the question. Draw a bar model for each step.'),
  WP('B. More problems.',['A farmer has 120 sheep and 85 goats. He sells 60 animals. He has {{145}} animals left.','Ali has Rs 500. He buys a book for Rs 180 and a pen for Rs 95. He has Rs {{225}} left.','4 boxes have 25 apples each. 18 apples are bad. {{82}} apples are good.','A bus has 45 seats. 28 people get on, then 9 more. {{8}} seats are empty.']));
 addPages(S,'Bar models',[
  pg('Bar Models Warm-up ★','Start here if bar models are new. Use two strips of paper to help you.','Find the whole or a missing part with small numbers.',
   CN(['abacus'],'The long bar is the whole. It is split into parts. 6 and 4 are the parts and 10 is the whole: 6 + 4 = 10, 10 − 4 = 6 and 10 − 6 = 4.','Whole and parts'),
   BR('A. Find the missing number.',[[6,4,10,2],[12,8,20,1],[15,5,20,0],[30,20,50,2]]),
   F('B. Fill in.',['Parts 7 and 3. Whole: {{10}}','Parts 25 and 25. Whole: {{50}}','Whole 15, one part 9. Other part: {{6}}','Whole 40, one part 10. Other part: {{30}}'],2),
   WP('C. Think it through.',['Ali has 8 red cars and 6 blue cars. He has {{14}} cars.'])),
  pg('Bar Models Challenge ★★★','Think carefully. Draw a bar model for every question.','Solve harder bar model problems with more than one step.',
   CH('A. True or false? Circle.',[['If the whole is 80 and one part is 35, the other part is 45.',0],['The difference between 150 and 90 is 70.',1],['Whole = part + part.',0]],TF),
   WP('B. Think it through.',['Sara and Hina have 90 stickers in all. Sara has 20 more than Hina. Hina has {{35}} stickers and Sara has {{55}}.','A red ribbon is 3 times as long as a blue ribbon. The blue ribbon is 15 cm. The red ribbon is {{45}} cm.','A book costs Rs 250. A bag costs Rs 150 more than the book. Together they cost Rs {{650}}.','Ali had some marbles. He won 24 and lost 9. Now he has 50. He started with {{35}}.']),
   F('C. Spot the mistake. Write it right.',['Zain: "Whole 300, part 120, so the other part is 420." It is {{180}}.','Hira: "Ali has 40, Bilal has 15 fewer, so Bilal has 55." It is {{25}}.'],1)),
  pg('Topic Test: Bar models (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check finding the whole, a missing part and the difference.',
   SC(32,16,25),
   BR('1. Find the missing number. (3 marks)',[[340,160,500,2],[275,125,400,0],[150,450,600,1]]),
   F('2. Write the number sentence. (4 marks: 2 each)',['Parts 340 and 160: 340 + 160 = {{500}}','Whole 400, one part 125: 400 − 125 = {{275}}'],1),
   WP('3. Find the difference. Draw a bar model to help. (9 marks: 3 each)',['Ali has 95 cards and Sara has 60. Ali has {{35}} more.','A tree is 450 cm. A pole is 300 cm. The tree is {{150}} cm taller.','Hamza scored 72 runs and Zain scored 48. The difference is {{24}} runs.'])),
  pg('Topic Test: Bar models (2)','Answer every question. Add up your marks from both pages.','Check comparison and two-step problems.',
   CH('4. Add or subtract? Circle. (4 marks)',[['Hira has 30 beads. Sara has 12 more. How many does Sara have?',0],['A pen is Rs 60. A pencil is Rs 25 less. How much is the pencil?',1],['How many more is 85 than 50?',1],['A bus has 26 boys and 19 girls. How many children?',0]],AS),
   WP('5. Two-step problems. (12 marks: 3 each)',['A shop had 200 eggs. It sold 75 in the morning and 60 in the afternoon. {{65}} eggs are left.','Ali buys 2 books at Rs 120 each. He pays with Rs 500. His change is Rs {{260}}.','There are 6 rows of 8 chairs. 13 chairs are empty. {{35}} people are sitting.','Sara has 45 stickers. Hina has 15 more than Sara. Together they have {{105}} stickers.']),
   HOW),
  pg('Word Mat: Bar models','Keep this mat on the table while you work. Read the words together.','Know the two kinds of bar model and the words that go with them.',
   CN(['abacus'],'Part-whole: one long bar is the whole, split into parts. Whole = part + part. Comparison: two bars, one under the other. The extra bit on the longer bar is the difference.','Two kinds of bar model'),
   NO('<b>Part-whole example</b>: 400 + 300 = 700, so 700 − 400 = 300 and 700 − 300 = 400.<br><b>Comparison example</b>: Ali has 85 and Sara has 60. The difference is 85 − 60 = 25. Ali has 25 more and Sara has 25 fewer.'),
   NO('<b>Steps</b><br>1. Read the problem twice.<br>2. Draw the bars. Write the numbers you know.<br>3. Put a ? on the part you need to find.<br>4. Add to find a whole. Subtract to find a part or a difference.<br>5. Check that your answer makes sense.'),
   NO('<b>Maths words</b>: <b>bar model</b> · <b>whole</b> · <b>part</b> · <b>total</b> · <b>difference</b> · <b>more than</b> · <b>fewer than</b> · <b>compare</b> · <b>two-step</b> · <b>check</b>'),
   BK(['bar model','whole','part','total','difference','more than','fewer than','two-step']),
   DR('Draw a bar model for 300 + 200 = 500. Mark the whole and the parts.',90))]);

 /* ---- Topic 4: Measurement ---- */
 mo(10,'Units of Length',
  CN(['straight-ruler'],'We measure short things in millimetres (mm) and centimetres (cm), and longer things in metres (m). Long journeys are in kilometres (km). 10 mm = 1 cm.','Units of length'),
  F('B. Convert.',['4 cm = {{40}} mm','60 mm = {{6}} cm','1 m 50 cm = {{150}} cm','250 cm = {{2}} m {{50}} cm','2 km 500 m = {{2500}} m','4500 m = {{4}} km {{500}} m'],2),
  CH('C. Which unit would you use? Circle.',[['the length of an ant',['mm','km'],0],['the height of a door',['m','km'],0],['Lahore to Karachi',['m','km'],1],['the length of a pencil',['cm','km'],0]]),
  F('D. Write >, < or =.',['1 m {{=}} 100 cm','3 km {{>}} 300 m','45 mm {{<}} 5 cm','120 cm {{<}} 2 m'],2));
 mo(11,'Mass and Capacity',
  CN(['balance-scale','droplet'],'Mass is how heavy something is: grams (g) and kilograms (kg). Capacity is how much a container holds: millilitres (ml) and litres.','Mass and capacity'),
  F('B. Convert.',['1 kg 250 g = {{1250}} g','3500 g = {{3}} kg {{500}} g','2 litres 300 ml = {{2300}} ml','1750 ml = {{1}} litre {{750}} ml','a quarter of a kilogram = {{250}} g','6 kg = {{6000}} g'],2),
  CP('C. Grams or kilograms? Circle.',[['banana','a banana',0],['watermelon','a watermelon',1],['pencil','a pencil',0],['elephant','a baby elephant',1]],['g','kg']));
 mo(12,'Measurement Problems',
  NO('<b>Same units first.</b> Before you add or subtract measures, change them to the same unit. 1 m + 40 cm = 100 cm + 40 cm = 140 cm.'),
  WP('B. More problems.',['A ribbon is 2 m long. Sara cuts off 75 cm. {{125}} cm is left.','A bag of flour has a mass of 5 kg. Ammi uses 1500 g. {{3500}} g is left.','A bottle holds 1 litre. Ali pours out 4 glasses of 200 ml. {{200}} ml is left.','School is 1 km 200 m from Hina\'s home. She walks there and back. She walks {{2400}} m.']),
  F('C. Add or subtract the measures.',['3 kg 400 g + 2 kg 300 g = {{5}} kg {{700}} g','5 m 80 cm − 2 m 30 cm = {{3}} m {{50}} cm','1 litre 500 ml + 750 ml = {{2}} litres {{250}} ml'],1));
 addPages(S,'Measurement',[
  pg('Measurement Warm-up ★','Start here if units are new. Look at a ruler, a scale and a jug.','Know the units and change whole metres, kilograms and litres.',
   CN(['straight-ruler','balance-scale','droplet'],'Length: cm and m. Mass: g and kg. Capacity: ml and litres. 100 cm = 1 m, 1000 g = 1 kg and 1000 ml = 1 litre.','Units we use'),
   F('A. Convert.',['1 m = {{100}} cm','2 m = {{200}} cm','1 kg = {{1000}} g','2 kg = {{2000}} g','1 litre = {{1000}} ml','3 litres = {{3000}} ml'],3),
   CP('B. Which unit? Circle.',[['pencil','length of a pencil',0],['watermelon','mass of a watermelon',1],['bucket','water in a bucket',2],['bed','length of a bed',3]],['cm','kg','litres','m']),
   F('C. Add.',['20 cm + 30 cm = {{50}} cm','2 kg + 3 kg = {{5}} kg','500 ml + 500 ml = {{1000}} ml','1 m + 1 m = {{2}} m'],2),
   WP('D. Think it through.',['Ali is 120 cm tall. His sister is 10 cm shorter. She is {{110}} cm tall.'])),
  pg('Measurement Challenge ★★★','Think carefully. Change to the same unit first.','Reason about measures: compare, convert and solve harder problems.',
   CH('A. True or false? Circle.',[['1 km is longer than 900 m.',0],['2500 g is less than 2 kg.',1],['Half a litre is 500 ml.',0],['15 mm is longer than 2 cm.',1]],TF),
   F('B. Order from smallest to largest.',['1 m, 90 cm, 150 cm → {{90 cm, 1 m, 150 cm}}','2 kg, 1500 g, 2500 g → {{1500 g, 2 kg, 2500 g}}'],1),
   F('C. Spot the mistake. Write it right.',['Sara says 3 m 5 cm = 35 cm. It is {{305}} cm.','Ali says 4 kg 50 g = 4500 g. It is {{4050}} g.'],1),
   WP('D. Think it through.',['A jug holds 2 litres. A glass holds 250 ml. The jug fills {{8}} glasses.','A box has a mass of 1 kg 200 g. 3 boxes have a mass of {{3}} kg {{600}} g.','A race is 1 km. Hamza has run 650 m. He has {{350}} m to go.']),
   WR('E. Explain. How do you change 3 km 40 m into metres?',['______________________________________________________'])),
  pg('Topic Test: Measurement (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check converting units of length, mass and capacity.',
   SC(34,17,27),
   F('1. Convert length. (6 marks)',['5 cm = {{50}} mm','3 m = {{300}} cm','2 m 45 cm = {{245}} cm','6 km = {{6000}} m','80 mm = {{8}} cm','1 km 300 m = {{1300}} m'],3),
   F('2. Convert mass and capacity. (6 marks)',['4 kg = {{4000}} g','2 kg 600 g = {{2600}} g','7000 g = {{7}} kg','5 litres = {{5000}} ml','1 litre 250 ml = {{1250}} ml','half a litre = {{500}} ml'],3),
   CH('3. Which unit would you use? Circle. (4 marks)',[['the mass of a bag of rice',['g','kg'],1],['the water in a cup',['ml','litres'],0],['the length of a ladybird',['mm','m'],0],['Islamabad to Lahore',['m','km'],1]])),
  pg('Topic Test: Measurement (2)','Answer every question. Add up your marks from both pages.','Check comparing measures and measurement word problems.',
   F('4. Write >, < or =. (4 marks)',['250 cm {{>}} 2 m','1 kg {{=}} 1000 g','800 ml {{<}} 1 litre','35 mm {{<}} 4 cm'],2),
   WP('5. Word problems. (10 marks: 2 each)',['A rope is 5 m long. 1 m 60 cm is cut off. {{340}} cm is left.','Ammi buys 2 kg of rice and 750 g of lentils. Together they weigh {{2750}} g.','A bottle has 1500 ml of juice. 3 glasses of 300 ml are poured. {{600}} ml is left.','Bilal cycles 2 km 300 m in the morning and 1 km 700 m in the evening. He cycles {{4}} km.','A bag of sugar is 1 kg. Ammi shares it into 4 equal bags. Each bag is {{250}} g.']),
   F('6. Spot the mistake. (4 marks: 2 each)',['Ali says 2 m 8 cm = 280 cm. It is {{208}} cm.','Hina says 3 litres 50 ml = 350 ml. It is {{3050}} ml.'],1),
   HOW),
  pg('Word Mat: Measurement','Keep this mat on the table while you work. Read the words together.','Know the units of length, mass and capacity and how to change them.',
   CN(['straight-ruler','balance-scale','droplet'],'Length tells how long or tall. Mass tells how heavy. Capacity tells how much a container holds. Change to the same unit before you add, subtract or compare.','Measures'),
   TB([['length','mm, cm, m, km','10 mm = 1 cm · 100 cm = 1 m · 1000 m = 1 km'],['mass','g, kg','1000 g = 1 kg · 500 g = half a kilogram'],['capacity','ml, litres','1000 ml = 1 litre · 500 ml = half a litre']],['measure','units','facts']),
   NO('<b>Example</b>: 2 m 35 cm = 200 cm + 35 cm = 235 cm.<br><b>Example</b>: 3250 g = 3000 g + 250 g = 3 kg 250 g.'),
   NO('<b>Tips</b><br>1. Kilo means 1000: 1 kilogram = 1000 grams, 1 kilometre = 1000 metres.<br>2. Milli means a thousandth: 1000 ml = 1 litre.<br>3. A zero holds a place: 2 m 5 cm is 205 cm, not 25 cm.<br>4. Read the scale carefully and write the unit with your answer.'),
   NO('<b>Maths words</b>: <b>length</b> · <b>height</b> · <b>mass</b> · <b>capacity</b> · <b>millimetre</b> · <b>centimetre</b> · <b>metre</b> · <b>kilometre</b> · <b>gram</b> · <b>kilogram</b> · <b>millilitre</b> · <b>litre</b> · <b>convert</b>'),
   BK(['length','mass','capacity','metre','kilogram','litre','convert','unit']))]);
});

/* D18: Grade 3 Maths topics 5 to 8 (Data handling, Angles and perimeter, Place value to 10,000, Adding and subtracting big numbers).
   Same method as D17: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat.
   Small inline drawings (bar graphs, angles, lines, shapes with side lengths) are plain SVG inside notes. */
DEPTH.push(({addPages})=>{const S='g3-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const AS=['add','subtract'];
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const TL=n=>{let s='';for(let i=0;i<Math.floor(n/5);i++)s+='<span style="display:inline-block;font-weight:800;letter-spacing:2px;padding:0 3px;margin-right:6px;background:linear-gradient(to top right,transparent 45%,#123B28 45%,#123B28 57%,transparent 57%)">||||</span>';if(n%5)s+='<b style="letter-spacing:2px">'+'|'.repeat(n%5)+'</b>';return s};
 const PGT=(cap,rows)=>NO(`<b>${cap}</b><table style="border-collapse:collapse;margin:6px auto 0;font-size:16px">${rows.map(([l,ic,n])=>`<tr><td style="border:1px solid #9aa;padding:3px 10px;font-weight:700;text-align:left">${l}</td><td style="border:1px solid #9aa;padding:2px 8px;min-width:300px;text-align:left">${Array(n).fill(`<img src="img/${ic}.svg" alt="" style="width:26px;height:26px;vertical-align:middle;margin:1px">`).join('')}</td></tr>`).join('')}</table>`);
 /* bar graph: rows of [label, value]; scale 0 to max in steps */
 const BG=(cap,rows,max,step)=>{const W=480,H=176,L=40,T=10,B=28,ph=H-T-B,sw=(W-L-10)/rows.length;let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin:4px auto;font-family:Lexend,sans-serif">`;
  for(let v=0;v<=max;v+=step){const y=T+ph*(1-v/max);s+=`<line x1="${L}" y1="${y}" x2="${W-10}" y2="${y}" stroke="#cfd8d3" stroke-width="1"/><text x="${L-6}" y="${y+4}" font-size="12" text-anchor="end" fill="#123B28">${v}</text>`}
  rows.forEach(([l,v],i)=>{const x=L+sw*i+sw*0.2,w=sw*0.6,h=ph*v/max;s+=`<rect x="${x}" y="${T+ph-h}" width="${w}" height="${h}" fill="#1F7A4C" rx="2"/><text x="${x+w/2}" y="${H-10}" font-size="13" text-anchor="middle" fill="#123B28">${l}</text>`});
  s+=`<line x1="${L}" y1="${T}" x2="${L}" y2="${T+ph}" stroke="#123B28" stroke-width="2"/><line x1="${L}" y1="${T+ph}" x2="${W-10}" y2="${T+ph}" stroke="#123B28" stroke-width="2"/></svg>`;return NO(`<b>${cap}</b>${s}`)};
 /* angles: [degrees, label] */
 const AG1=(d,l)=>{const r=d*Math.PI/180,vx=d>90?50:14,x=vx+52*Math.cos(r),y=62-52*Math.sin(r);let s=`<svg viewBox="0 0 104 84" width="104" height="84"><line x1="${vx}" y1="62" x2="${vx+50}" y2="62" stroke="#123B28" stroke-width="3" stroke-linecap="round"/><line x1="${vx}" y1="62" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#123B28" stroke-width="3" stroke-linecap="round"/>`;if(d===90)s+=`<path d="M${vx} 50 h12 v12" fill="none" stroke="#1F7A4C" stroke-width="2"/>`;return s+`<text x="52" y="80" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28">${l}</text></svg>`};
 const AG=(cap,list)=>NO(`<b>${cap}</b><div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">${list.map(([d,l])=>AG1(d,l)).join('')}</div>`);
 /* line pairs: kind p parallel, x perpendicular, i intersecting, v vertical, h horizontal */
 const LP1=(k,l)=>{const ln=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#123B28" stroke-width="3" stroke-linecap="round"/>`;let s='<svg viewBox="0 0 104 84" width="104" height="84">';
  if(k==='p')s+=ln(12,22,92,22)+ln(12,48,92,48);if(k==='x')s+=ln(12,35,92,35)+ln(52,6,52,64)+'<path d="M52 23 h12 v12" fill="none" stroke="#1F7A4C" stroke-width="2"/>';if(k==='i')s+=ln(12,60,92,10)+ln(12,14,92,56);if(k==='v')s+=ln(52,6,52,64);if(k==='h')s+=ln(12,35,92,35);if(k==='q')s+=ln(20,62,44,6)+ln(56,62,80,6);
  return s+`<text x="52" y="80" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28">${l}</text></svg>`};
 const LP=(cap,list)=>NO(`<b>${cap}</b><div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">${list.map(([k,l])=>LP1(k,l)).join('')}</div>`);
 /* shapes with side lengths: ['r',w,h,unit,label] rectangle, ['t',a,b,c,unit,label] triangle, ['h',side,unit,label] hexagon */
 const SH1=s=>{const t=(x,y,v)=>`<text x="${x}" y="${y}" font-size="13" text-anchor="middle" fill="#123B28">${v}</text>`;let o='<svg viewBox="0 0 130 112" width="130" height="112">',lab;
  if(s[0]==='r'){const [,w,h,u,l]=s,W=Math.min(96,24+w*8),Hh=Math.min(64,16+h*8),x=42,y=18;o='<svg viewBox="0 0 150 112" width="150" height="112">'+`<rect x="${x}" y="${y}" width="${W}" height="${Hh}" fill="#FFF3D1" stroke="#123B28" stroke-width="2.5"/>`+t(x+W/2,y-4,w+' '+u)+`<text x="${x-4}" y="${y+Hh/2+4}" font-size="13" text-anchor="end" fill="#123B28">${h} ${u}</text>`;lab=l;return o+`<text x="${x+W/2}" y="108" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28">${lab}</text></svg>`}
  if(s[0]==='t'){const [,a,b,c,u,l]=s;o+=`<polygon points="65,10 112,80 18,80" fill="#FFF3D1" stroke="#123B28" stroke-width="2.5"/>`+`<text x="34" y="44" font-size="13" text-anchor="end" fill="#123B28">${a} ${u}</text><text x="96" y="44" font-size="13" text-anchor="start" fill="#123B28">${b} ${u}</text>`+t(65,94,c+' '+u).replace('y="94"','y="94"');lab=l}
  if(s[0]==='h'){const [,a,u,l]=s,pts=[0,1,2,3,4,5].map(i=>{const r=Math.PI/3*i;return (65+34*Math.cos(r)).toFixed(1)+','+(48+34*Math.sin(r)).toFixed(1)}).join(' ');o+=`<polygon points="${pts}" fill="#FFF3D1" stroke="#123B28" stroke-width="2.5"/>`+`<text x="65" y="12" font-size="13" text-anchor="middle" fill="#123B28">each side ${a} ${u}</text>`;lab=l}
  return o+`<text x="65" y="108" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28">${lab}</text></svg>`};
 const SH=(cap,list)=>NO(`<b>${cap}</b><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${list.map(SH1).join('')}</div>`);

 /* ---- Topic 5: Data handling ---- */
 mo(13,'Pictograph',
  CN(['bar-chart','clipboard'],'A pictograph shows data with pictures or symbols. Always read the key first. If one symbol stands for 2, multiply the number of symbols by 2. If one symbol stands for 10, multiply by 10.','Read the key first'),
  PGT('B. Cricket balls sold in a week. Key: each picture = 10 balls.',[['Monday','cricket-game',4],['Tuesday','cricket-game',6],['Wednesday','cricket-game',3],['Thursday','cricket-game',5]]),
  F('',['Monday: {{40}} balls','Tuesday: {{60}} balls','Wednesday: {{30}} balls','The best day was {{Tuesday}}.','{{30}} more were sold on Tuesday than Wednesday.','{{180}} balls were sold in the four days.'],2));
 mo(14,'Tally Marks',
  CN(['clipboard','pencil'],'Each line stands for 1. The fifth line goes across the first four to make a group of 5. Count in fives, then add the lines left over.','Tally charts'),
  TB([['Cricket',TL(14),''],['Hockey',TL(8),''],['Football',TL(11),''],['Badminton',TL(6),'']],['Favourite sport','Tally','Total']),
  F('B. Use the tally chart.',['Cricket: {{14}}','Hockey: {{8}}','Football: {{11}}','The favourite sport is {{cricket}}.','{{39}} children were asked.','{{8}} more chose cricket than badminton.'],2));
 mo(15,'Bar Graph Questions',
  CN(['bar-chart'],'A bar graph has a title, labels and a scale. Read the top of each bar across to the scale. Longer bars show more. Count the steps on the scale carefully: here each line is 2.','Reading a bar graph'),
  BG('B. Kites sold in one week',[['Mon',12],['Tue',8],['Wed',16],['Thu',10],['Fri',14]],18,2),
  F('',['Monday: {{12}} kites','Thursday: {{10}} kites','Most kites were sold on {{Wednesday}}.','Fewest kites were sold on {{Tuesday}}.','Wednesday sold {{8}} more than Tuesday.','{{60}} kites were sold in the week.'],2));
 addPages(S,'Data handling',[
  pg('Data Handling Warm-up ★','Start here if charts are new. Point and count each picture.','Read a pictograph with a key of 1 and count tally marks.',
   CN(['bird'],'In this pictograph one picture stands for one bird. Count the pictures in each row. The longest row shows the most.','One picture, one bird'),
   PGT('A. Birds seen in the garden. Key: each picture = 1 bird.',[['Sparrows','bird',7],['Parrots','parrot',3],['Doves','dove',6],['Ducks','duck',4]]),
   F('',['Sparrows: {{7}}','Parrots: {{3}}','Doves: {{6}}','Ducks: {{4}}','The most were {{sparrows}}.','The fewest were {{parrots}}.','{{20}} birds were seen.','{{4}} more sparrows than parrots.'],2),
   F('B. Count the tally marks.',[TL(6)+' = {{6}}',TL(9)+' = {{9}}',TL(12)+' = {{12}}',TL(15)+' = {{15}}'],2),
   CH('C. Circle the right word.',[['The longest row shows the',['most','fewest'],0],['The key tells us what one',['picture stands for','row is called'],0]])),
  pg('Data Handling Challenge ★★★','Think carefully. Show your thinking.','Read a pictograph with a key of 4 and a bar graph in fives, spot mistakes and solve data puzzles.',
   PGT('A. Favourite games. Key: each picture = 4 children.',[['Cricket','cricket-game',7],['Football','soccer-ball',5],['Basketball','basketball',3],['Kite flying','kite',2]]),
   F('',['Cricket: {{28}}','Football: {{20}}','Basketball: {{12}}','Kite flying: {{8}}','{{68}} children voted.','Cricket had {{16}} more votes than basketball.'],2),
   BG('B. Visitors to a museum',[['Mon',25],['Tue',40],['Wed',15],['Thu',35]],45,5),
   F('',['Tuesday had {{40}} visitors.','Wednesday had {{15}} visitors.','{{115}} visitors came in the four days.','Thursday had {{20}} more than Wednesday.'],2),
   F('C. Spot the mistake.',['Ali says 5 football pictures mean 5 children. They mean {{20}}.'],1)),
  pg('Topic Test: Data handling (1)','Answer every question. Ask a grown-up to mark it out of 24.','Check reading pictographs and tally charts.',
   SC(24,12,19),
   PGT('1. Mangoes picked. Key: each picture = 2 mangoes. (6 marks)',[['Ali','mango',6],['Sara','mango',8],['Hamza','mango',3],['Hira','mango',5]]),
   F('',['Ali: {{12}}','Sara: {{16}}','Hamza: {{6}}','Hira: {{10}}','Most: {{Sara}}','Total: {{44}}'],3),
   TB([['Red',TL(13)],['Blue',TL(9)],['Green',TL(16)],['Yellow',TL(7)]],['Favourite colour','Tally']),
   F('2. Use the tally chart. (4 marks)',['Red: {{13}}','Green: {{16}}','Blue and yellow together: {{16}}','Total: {{45}}'],2),
   WR('3. Draw tally marks. (4 marks: 2 each)',['14: ______________________','21: ______________________'])),
  pg('Topic Test: Data handling (2)','Answer every question. Add up your marks from both pages.','Check reading a bar graph and data word problems.',
   BG('4. Books read by Grade 3 in a month',[['Ali',6],['Sara',10],['Hamza',4],['Zara',8],['Bilal',12]],12,2),
   F('(6 marks)',['Sara read {{10}} books.','Zara read {{8}} books.','{{Bilal}} read the most.','{{Hamza}} read the fewest.','Bilal read {{8}} more than Hamza.','They read {{40}} books in all.'],3),
   CH('5. True or false? Circle. (4 marks)',[['Every pictograph needs a key.',0],['A tally group of five has 5 straight lines side by side.',1],['The scale on a bar graph can go up in 2s, 5s or 10s.',0],['The shortest bar shows the most.',1]],TF),
   HOW),
  pg('Word Mat: Data handling','Keep this mat on the table while you work. Read the words together.','Know tally charts, pictographs, bar graphs and the words for data.',
   CN(['bar-chart','clipboard'],'Data is information we collect. Ask a question, keep a tally, then show the answers in a pictograph or a bar graph. Read the key or the scale before you count.','Collecting data'),
   TB([['1',TL(1)],['4',TL(4)],['5',TL(5)],['7',TL(7)],['10',TL(10)],['13',TL(13)]],['Number','Tally']),
   BG('Example bar graph: pets at home',[['Cats',6],['Dogs',4],['Fish',8]],10,2),
   NO('<b>Data words</b>: <b>data</b> · <b>survey</b> · <b>tally</b> · <b>pictograph</b> · <b>key</b> · <b>bar graph</b> · <b>scale</b> · <b>title</b> · <b>most</b> · <b>fewest</b> · <b>total</b> · <b>difference</b>'),
   BK(['tally','pictograph','key','bar graph','scale','survey','data','total']))]);

 /* ---- Topic 6: Angles and perimeter ---- */
 mo(16,'Right Angles',
  CN(['triangular-ruler'],'An angle is the amount of turn between two lines that meet. A right angle is a square corner, like the corner of a book. An acute angle is smaller than a right angle. An obtuse angle is bigger than a right angle.','Kinds of angle'),
  AG('B. Look at each angle.',[[90,'A'],[40,'B'],[130,'C'],[60,'D'],[150,'E'],[90,'F']]),
  F('',['A is a {{right}} angle.','B is an {{acute}} angle.','C is an {{obtuse}} angle.','D is an {{acute}} angle.','E is an {{obtuse}} angle.','F is a {{right}} angle.'],2),
  F('C. Turns and right angles.',['A half turn is {{2}} right angles.','A full turn is {{4}} right angles.'],2));
 mo(17,'Perimeter',
  CN(['straight-ruler'],'Perimeter is the distance all the way around a shape. Add the lengths of all the sides. A rectangle has two long sides and two short sides, so its perimeter is long + short + long + short.','Perimeter'),
  SH('B. Find the perimeter of each shape.',[['r',7,4,'cm','A'],['r',5,5,'cm','B'],['t',6,5,7,'cm','C'],['h',3,'cm','D']]),
  F('',['A: {{22}} cm','B: {{20}} cm','C: {{18}} cm','D: {{18}} cm'],4),
  F('C. Find the missing side.',['A square has a perimeter of 36 cm. Each side is {{9}} cm.','A rectangle is 6 cm long. Its perimeter is 20 cm. It is {{4}} cm wide.'],1),
  WP('D. Think it through.',['A garden is 12 m long and 8 m wide. A fence around it is {{40}} m long.']));
 mo(18,'Lines',
  CN(['straight-ruler'],'Horizontal lines go across, like the horizon. Vertical lines go straight up and down. Parallel lines stay the same distance apart and never meet, like railway tracks. Perpendicular lines meet at a right angle, like the corner of a window.','Kinds of line'),
  LP('B. Name each line or pair of lines.',[['h','A'],['v','B'],['p','C'],['x','D'],['q','E']]),
  F('',['A is {{horizontal}}.','B is {{vertical}}.','C shows {{parallel}} lines.','D shows {{perpendicular}} lines.','E shows {{parallel}} lines.'],2),
  CH('C. True or false? Circle.',[['The letter H has two parallel lines.',0],['Parallel lines meet at a corner.',1]],TF));
 addPages(S,'Angles and perimeter',[
  pg('Angles and Perimeter Warm-up ★','Start here if angles are new. Use the corner of a page to check.','Find right angles and add the sides of simple shapes.',
   CN(['triangular-ruler'],'Fold a piece of paper twice to make a right angle checker. Put its corner in the angle. If it fits exactly, it is a right angle.','Right angle checker'),
   AG('A. Is it a right angle?',[[90,'A'],[45,'B'],[90,'C'],[120,'D']]),
   CH('',[['A',0],['B',1],['C',0],['D',1]],YN),
   SH('B. Add the sides.',[['r',4,2,'cm','A'],['r',3,3,'cm','B'],['t',4,4,4,'cm','C']]),
   F('',['A: 4 + 2 + 4 + 2 = {{12}} cm','B: 3 + 3 + 3 + 3 = {{12}} cm','C: 4 + 4 + 4 = {{12}} cm'],1)),
  pg('Angles and Perimeter Challenge ★★★','Think carefully. Show your thinking.','Reason about angles, lines and perimeter: spot mistakes and solve puzzles.',
   CH('A. True or false? Circle.',[['An obtuse angle is smaller than a right angle.',1],['A rectangle has 4 right angles.',0],['Two rectangles can have the same perimeter but different shapes.',0],['A triangle can have 2 right angles.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says a rectangle 8 cm by 3 cm has a perimeter of 11 cm. It is {{22}} cm.','Sara says a half turn is 1 right angle. It is {{2}} right angles.','Zain says a square with a perimeter of 20 cm has sides of 4 cm. They are {{5}} cm.'],1),
   F('C. Puzzles.',['A rectangle has a perimeter of 18 cm. It is 5 cm long. It is {{4}} cm wide.','Two squares with sides of 3 cm are put side by side to make a rectangle. Its perimeter is {{18}} cm.','A regular hexagon has a perimeter of 42 cm. Each side is {{7}} cm.']),
   WP('D. Think it through.',['A field is 50 m long and 30 m wide. Hamza runs round it twice. He runs {{320}} m.','Wire costs Rs 10 a metre. A square pen has sides of 6 m. The wire costs Rs {{240}}.'])),
  pg('Topic Test: Angles and perimeter (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check naming angles, lines and turns.',
   SC(32,16,26),
   AG('1. Name each angle: right, acute or obtuse. (5 marks)',[[90,'A'],[30,'B'],[140,'C'],[70,'D'],[110,'E']]),
   F('',['A: {{right}}','B: {{acute}}','C: {{obtuse}}','D: {{acute}}','E: {{obtuse}}'],3),
   LP('2. Name the lines. (4 marks)',[['p','A'],['x','B'],['v','C'],['h','D']]),
   F('',['A: {{parallel}}','B: {{perpendicular}}','C: {{vertical}}','D: {{horizontal}}'],2),
   F('3. Turns. (4 marks)',['A quarter turn = {{1}} right angle','A half turn = {{2}} right angles','Three quarter turns = {{3}} right angles','A full turn = {{4}} right angles'],2)),
  pg('Topic Test: Angles and perimeter (2)','Answer every question. Add up your marks from both pages.','Check finding perimeters, missing sides and word problems.',
   SH('4. Find the perimeter. (4 marks)',[['r',9,3,'cm','A'],['r',6,6,'cm','B'],['t',5,8,9,'cm','C'],['h',4,'cm','D']]),
   F('',['A: {{24}} cm','B: {{24}} cm','C: {{22}} cm','D: {{24}} cm'],4),
   F('5. Find the missing side. (6 marks: 2 each)',['A square has a perimeter of 28 cm. Each side is {{7}} cm.','A rectangle is 10 cm long. Its perimeter is 30 cm. It is {{5}} cm wide.','A triangle has sides of 6 cm and 6 cm. Its perimeter is 20 cm. The third side is {{8}} cm.'],1),
   WP('6. Word problems. (9 marks: 3 each)',['A playground is 40 m long and 25 m wide. Its perimeter is {{130}} m.','Ammi sews lace round a square cushion with sides of 45 cm. She needs {{180}} cm of lace.','A rectangle and a square both have a perimeter of 16 cm. The square has sides of {{4}} cm.']),
   HOW),
  pg('Word Mat: Angles and perimeter','Keep this mat on the table while you work. Read the words together.','Know the kinds of angles and lines and how to find a perimeter.',
   AG('Angles',[[40,'acute'],[90,'right'],[130,'obtuse']]),
   LP('Lines',[['h','horizontal'],['v','vertical'],['p','parallel'],['x','perpendicular']]),
   SH('Perimeter: add all the sides',[['r',6,3,'cm','6+3+6+3 = 18 cm'],['r',4,4,'cm','4 × 4 = 16 cm']]),
   NO('<b>Tips</b><br>1. A right angle is a square corner. Acute is smaller. Obtuse is bigger.<br>2. A quarter turn is 1 right angle. A full turn is 4 right angles.<br>3. Perimeter of a square = side × 4.<br>4. Perimeter of a rectangle = long + short + long + short.<br>5. Write the unit (cm or m) with your answer.'),
   NO('<b>Maths words</b>: <b>angle</b> · <b>right angle</b> · <b>acute</b> · <b>obtuse</b> · <b>turn</b> · <b>horizontal</b> · <b>vertical</b> · <b>parallel</b> · <b>perpendicular</b> · <b>perimeter</b> · <b>side</b>'),
   BK(['angle','right angle','acute','obtuse','parallel','perpendicular','perimeter','side']))]);

 /* ---- Topic 7: Place value to 10,000 ---- */
 mo(19,'Thousands, Hundreds, Tens, Ones',
  CN(['abacus','input-numbers'],'In a 4-digit number each digit has a place. In 3,582 the 3 is 3 thousands (3,000), the 5 is 5 hundreds (500), the 8 is 8 tens (80) and the 2 is 2 ones. A zero holds a place when there is nothing there.','Place value'),
  TB([['3','5','8','2'],['6','0','4','7'],['9','2','0','5']],['Thousands','Hundreds','Tens','Ones']),
  F('B. Write the numbers from the chart.',['Row 1: {{3,582}}','Row 2: {{6,047}}','Row 3: {{9,205}}'],3),
  F('C. Split the number.',['6,384 = 6,000 + {{300}} + {{80}} + 4','9,027 = 9,000 + {{20}} + {{7}}','4,510 = {{4,000}} + 500 + {{10}}','8,203 = {{8,000}} + {{200}} + 3'],2),
  F('D. What is the digit worth?',['In 7,512 the 7 is worth {{7,000}}.','In 2,946 the 9 is worth {{900}}.','In 5,138 the 3 is worth {{30}}.'],3),
  F('E. 1,000 or 100 more or less.',['1,000 more than 4,250 = {{5,250}}','100 less than 3,040 = {{2,940}}'],2));
 mo(20,'Number Words',
  CN(['open-book'],'Read a 4-digit number in two parts: the thousands, then the rest. 4,312 is four thousand, three hundred and twelve. When there are no hundreds, say the thousands and then the tens and ones: 7,009 is seven thousand and nine.','Reading big numbers'),
  F('B. Write in numbers.',['four thousand three hundred and twelve = {{4,312}}','seven thousand and nine = {{7,009}}','two thousand five hundred and eighty = {{2,580}}','five thousand and forty-four = {{5,044}}'],1),
  CH('C. Circle the number.',[['three thousand and sixty',['3,600','3,060','3,006'],1],['six thousand two hundred and five',['6,205','6,250','6,025'],0],['nine thousand and ninety',['9,900','9,009','9,090'],2]]),
  FP('D. Write the number in words.',[['stadium','The stadium has 5,000 seats: {{five thousand}}']],1));
 mo(21,'Compare and Order',
  CN(['balance-scale'],'Compare 4-digit numbers from the left: thousands first, then hundreds, tens and ones. > means greater than and < means less than.','Compare from the left'),
  F('B. Write > or <.',['6,099 {{<}} 6,909','4,750 {{>}} 4,705','3,001 {{>}} 2,999','8,420 {{<}} 8,442','5,600 {{>}} 5,060','7,315 {{<}} 7,351'],3),
  F('C. Order from smallest to greatest.',['3,450, 3,045, 3,504 → {{3,045, 3,450, 3,504}}','7,820, 8,720, 7,280 → {{7,280, 7,820, 8,720}}'],1),
  F('D. Round to the nearest 1,000.',['3,800 → {{4,000}}','6,200 → {{6,000}}','4,500 → {{5,000}}','8,950 → {{9,000}}'],4),
  WP('E. Think it through.',['On Saturday 4,256 people came to the match and on Sunday 4,652. More came on {{Sunday}}.']));
 addPages(S,'Place value to 10,000',[
  pg('Place Value Warm-up ★','Start here if 4-digit numbers are new. Use a place value chart.','Read and write 4-digit numbers using thousands, hundreds, tens and ones.',
   CN(['abacus'],'10 ones make 1 ten. 10 tens make 1 hundred. 10 hundreds make 1 thousand. So 1,000 is the same as ten hundreds.','Ten makes the next place'),
   TB([['2','4','1','6'],['5','3','0','8']],['Thousands','Hundreds','Tens','Ones']),
   F('A. Write the numbers from the chart.',['Row 1: {{2,416}}','Row 2: {{5,308}}'],2),
   F('B. Fill in.',['3,000 + 200 + 50 + 1 = {{3,251}}','1,000 + 400 + 6 = {{1,406}}','6,000 + 700 + 20 = {{6,720}}','4,000 + 90 + 3 = {{4,093}}'],2),
   BX('C. Count in thousands.',['1,000|2,000|{{3,000}}|4,000|{{5,000}}|6,000|{{7,000}}|8,000|{{9,000}}|10,000']),
   BX('D. Count in hundreds.',['3,100|3,200|{{3,300}}|3,400|{{3,500}}|{{3,600}}']),
   CH('E. Circle the bigger number.',[['',['2,500','5,200'],1],['',['4,090','4,900'],1]])),
  pg('Place Value Challenge ★★★','Think carefully. Show your thinking.','Reason about 4-digit numbers: spot mistakes, round and solve number puzzles.',
   CH('A. True or false? Circle.',[['In 4,072 the 0 is worth nothing, so 4,072 is the same as 472.',1],['10 hundreds make 1,000.',0],['6,500 rounded to the nearest 1,000 is 7,000.',0],['9,999 is the largest 4-digit number.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali writes six thousand and five as 6,500. It is {{6,005}}.','Sara says 100 more than 3,950 is 3,960. It is {{4,050}}.','Zain says 5,089 > 5,098. It should be {{<}}.'],1),
   F('C. Number puzzles.',['I have 5 thousands, 0 hundreds, 3 tens and 7 ones. I am {{5,037}}.','The largest number with the digits 3, 8, 1 and 6 is {{8,631}}.','The smallest number with the digits 3, 8, 1 and 6 is {{1,368}}.','I am 1,000 less than 10,000. I am {{9,000}}.']),
   WP('D. Think it through.',['A school has 2,486 books. It gets 100 more each month. After 3 months it has {{2,786}} books.','A car has gone 6,480 km. Rounded to the nearest 1,000 that is {{6,000}} km.'])),
  pg('Topic Test: Place value to 10,000 (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check place value, number words and splitting numbers.',
   SC(34,17,27),
   F('1. What is the digit 6 worth? (4 marks)',['6,124: {{6,000}}','3,647: {{600}}','8,065: {{60}}','2,316: {{6}}'],4),
   F('2. Write in numbers. (6 marks)',['three thousand four hundred and twenty = {{3,420}}','nine thousand and seven = {{9,007}}','five thousand six hundred and eleven = {{5,611}}','two thousand and eighty = {{2,080}}','one thousand three hundred = {{1,300}}','seven thousand seven hundred and seventy = {{7,770}}'],1),
   F('3. Split the number. (4 marks)',['7,253 = 7,000 + {{200}} + 50 + 3','4,608 = 4,000 + 600 + {{8}}','9,340 = {{9,000}} + 300 + 40','1,075 = 1,000 + {{70}} + 5'],2),
   F('4. More or less. (4 marks)',['1,000 more than 3,600 = {{4,600}}','100 less than 5,000 = {{4,900}}','10 more than 2,995 = {{3,005}}','1,000 less than 7,450 = {{6,450}}'],2)),
  pg('Topic Test: Place value to 10,000 (2)','Answer every question. Add up your marks from both pages.','Check comparing, ordering and rounding 4-digit numbers.',
   F('5. Write > or <. (4 marks)',['5,410 {{>}} 5,140','2,999 {{<}} 3,000','8,067 {{<}} 8,076','6,300 {{>}} 6,030'],2),
   F('6. Order from smallest to greatest. (4 marks: 2 each)',['4,620, 4,260, 4,602 → {{4,260, 4,602, 4,620}}','9,010, 9,100, 9,001 → {{9,001, 9,010, 9,100}}'],1),
   F('7. Round to the nearest 1,000. (4 marks)',['2,300 → {{2,000}}','5,700 → {{6,000}}','7,500 → {{8,000}}','3,499 → {{3,000}}'],4),
   WP('8. Word problems. (4 marks: 2 each)',['A shop sold 3,250 eggs in May and 3,520 in June. More were sold in {{June}}.','A number has 8 thousands, 4 hundreds, no tens and 6 ones. It is {{8,406}}.']),
   HOW),
  pg('Word Mat: Place value to 10,000','Keep this mat on the table while you work. Read the numbers out loud.','Know the value of each digit in a 4-digit number and how to compare and round.',
   TB([['<b>4</b>','<b>7</b>','<b>0</b>','<b>5</b>'],['4,000','700','0','5']],['Thousands','Hundreds','Tens','Ones']),
   NO('<b>4,705</b> = 4,000 + 700 + 5 = four thousand, seven hundred and five.<br>The zero shows there are no tens.'),
   CN(['abacus'],'10 ones = 1 ten · 10 tens = 1 hundred · 10 hundreds = 1 thousand · 10 thousands = 10,000','The places'),
   NO('<b>Compare</b>: start from the left. 5,<b>3</b>20 &gt; 5,<b>2</b>90 because 3 hundreds is more than 2 hundreds.<br><b>Round to the nearest 1,000</b>: look at the hundreds digit. 0 to 4 round down, 5 to 9 round up. 3,<b>4</b>00 → 3,000 · 3,<b>6</b>00 → 4,000'),
   NO('<b>Maths words</b>: <b>digit</b> · <b>place value</b> · <b>thousands</b> · <b>hundreds</b> · <b>tens</b> · <b>ones</b> · <b>greater than</b> · <b>less than</b> · <b>order</b> · <b>round</b> · <b>nearest</b>'),
   BK(['digit','place value','thousands','hundreds','greater than','less than','round','order']))]);

 /* ---- Topic 8: Adding and subtracting big numbers ---- */
 mo(22,'Add with Carrying',
  CN(['abacus'],'Line up the digits: ones under ones, tens under tens. Add the ones first. If they make 10 or more, carry 1 ten to the tens column. Do the same for the tens and the hundreds.','Column adding'),
  F('B. Add. Use columns if you need to.',['2,345 + 1,232 = {{3,577}}','4,678 + 2,145 = {{6,823}}','3,906 + 1,587 = {{5,493}}','5,555 + 2,445 = {{8,000}}','1,789 + 2,456 = {{4,245}}','6,038 + 2,974 = {{9,012}}'],2),
  F('C. Add in your head.',['3,400 + 2,000 = {{5,400}}','4,500 + 600 = {{5,100}}','2,990 + 10 = {{3,000}}','7,250 + 250 = {{7,500}}'],2),
  F('D. Estimate first. Round to the nearest 1,000.',['2,890 + 3,120 is about {{3,000}} + {{3,000}} = {{6,000}}','4,150 + 1,960 is about {{4,000}} + {{2,000}} = {{6,000}}'],1));
 mo(23,'Subtract with Borrowing',
  CN(['abacus'],'Line up the digits. Start with the ones. If the top digit is smaller, borrow 1 ten from the next column: the ten becomes 10 ones. To borrow across a zero, go to the next column that has something to give.','Column subtracting'),
  F('B. Subtract.',['5,876 − 2,354 = {{3,522}}','6,432 − 2,718 = {{3,714}}','4,005 − 1,678 = {{2,327}}','8,000 − 3,456 = {{4,544}}','7,215 − 4,890 = {{2,325}}','9,100 − 5,275 = {{3,825}}'],2),
  F('C. Check by adding back.',['3,714 + 2,718 = {{6,432}}','2,327 + 1,678 = {{4,005}}'],2),
  F('D. Subtract in your head.',['6,500 − 3,000 = {{3,500}}','5,000 − 1 = {{4,999}}','4,200 − 300 = {{3,900}}','8,050 − 50 = {{8,000}}'],2),
  WP('E. Think it through.',['A shop had 3,000 pencils. It sold 1,465. It has {{1,535}} left.']));
 mo(24,'Word Problems',
  NO('<b>Add or subtract?</b> Add to find a total or "how many altogether". Subtract to find what is left, the difference, or "how many more". Draw a bar model if you are not sure.'),
  WP('B. More problems.',['A library had 3,450 books. It bought 1,275 more. Now it has {{4,725}} books.','A farmer picked 2,640 mangoes and sold 1,895. He has {{745}} left.','4,250 people came on Saturday and 3,875 on Sunday. {{8,125}} came in all, and {{375}} more came on Saturday.']),
  CH('C. Add or subtract? Circle.',[['A plane flies 1,350 km, then 2,400 km. How far in all?',0],['A tank holds 5,000 litres. 1,250 litres are used. How much is left?',1]],AS));
 addPages(S,'Adding and subtracting big numbers',[
  pg('Adding and Subtracting Warm-up ★','Start here if big sums are new. Line up the digits carefully.','Add and subtract 3-digit and 4-digit numbers with little or no carrying.',
   CN(['abacus'],'Write the numbers in columns: thousands, hundreds, tens, ones. Add or subtract the ones first, then the tens, then the hundreds, then the thousands.','Columns'),
   F('A. Add. No carrying.',['1,234 + 2,345 = {{3,579}}','4,102 + 3,050 = {{7,152}}','2,500 + 1,400 = {{3,900}}','6,021 + 1,300 = {{7,321}}'],2),
   F('B. Subtract. No borrowing.',['5,678 − 2,345 = {{3,333}}','7,950 − 4,200 = {{3,750}}','3,486 − 1,040 = {{2,446}}','9,999 − 5,555 = {{4,444}}'],2),
   F('C. Add or take away thousands.',['3,000 + 4,000 = {{7,000}}','8,000 − 5,000 = {{3,000}}','2,600 + 1,000 = {{3,600}}','6,400 − 2,000 = {{4,400}}'],2),
   WP('D. Think it through.',['A shop has 1,200 red pens and 1,500 blue pens. It has {{2,700}} pens.','A wall has 2,500 bricks. 1,000 fall down. {{1,500}} bricks are left.'])),
  pg('Adding and Subtracting Challenge ★★★','Think carefully. Show your thinking.','Reason about adding and subtracting: missing digits, mistakes and two-step problems.',
   CH('A. True or false? Circle.',[['3,999 + 1 = 4,000',0],['5,000 − 2,345 = 3,345',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 2,768 + 1,456 = 3,114. It is {{4,224}}.','Sara says 6,000 − 1,234 = 5,234. It is {{4,766}}.','Zain says 4,507 − 2,390 = 2,217. It is {{2,117}}.'],1),
   F('C. Find the missing number.',['{{2,500}} + 3,500 = 6,000','7,300 − {{2,800}} = 4,500','4,250 + {{750}} = 5,000','{{9,000}} − 4,125 = 4,875']),
   WP('D. Two-step problems.',['A train had 1,250 passengers. At the first station 375 got off and 640 got on. Now it has {{1,515}} passengers.','Hira has Rs 5,000. She buys a school bag for Rs 1,850 and shoes for Rs 2,375. She has Rs {{775}} left.','Two numbers add up to 8,000. One is 3,650. The other is {{4,350}}.'])),
  pg('Topic Test: Adding and subtracting (1)','Answer every question. Ask a grown-up to mark it out of 36.','Check adding and subtracting 4-digit numbers.',
   SC(36,18,29),
   F('1. Add. (8 marks)',['2,468 + 3,579 = {{6,047}}','4,444 + 4,556 = {{9,000}}','3,456 + 2,123 = {{5,579}}','2,785 + 1,346 = {{4,131}}','4,609 + 3,592 = {{8,201}}','1,999 + 2,001 = {{4,000}}','5,370 + 2,840 = {{8,210}}','678 + 2,455 = {{3,133}}'],2),
   F('2. Subtract. (8 marks)',['9,000 − 4,567 = {{4,433}}','6,123 − 3,987 = {{2,136}}','6,789 − 3,456 = {{3,333}}','5,312 − 2,647 = {{2,665}}','7,000 − 2,481 = {{4,519}}','4,050 − 1,275 = {{2,775}}','8,604 − 3,750 = {{4,854}}','3,000 − 999 = {{2,001}}'],2),
   F('3. In your head. (6 marks)',['3,250 + 750 = {{4,000}}','6,000 − 1,500 = {{4,500}}','5,600 + 400 = {{6,000}}','7,000 − 300 = {{6,700}}','2,450 + 1,000 = {{3,450}}','9,010 − 20 = {{8,990}}'],2)),
  pg('Topic Test: Adding and subtracting (2)','Answer every question. Add up your marks from both pages.','Check estimating, checking and word problems.',
   F('4. Estimate. Round to the nearest 1,000, then add. (2 marks)',['3,860 + 2,190 is about {{6,000}}','5,120 + 2,940 is about {{8,000}}'],2),
   F('5. Check by adding back. (2 marks)',['5,000 − 1,850 = 3,150. Check: 3,150 + 1,850 = {{5,000}}','6,420 − 2,780 = 3,640. Check: 3,640 + 2,780 = {{6,420}}'],1),
   WP('6. Word problems. (10 marks: 2 each)',['A school has 1,245 boys and 1,318 girls. It has {{2,563}} children.','A road is 3,500 m long. 1,750 m is built. {{1,750}} m is left.','Ali has 2,600 stamps. Sara has 1,980. Ali has {{620}} more.','A shop sold 2,350 apples on Monday and 1,875 on Tuesday. It sold {{4,225}} apples.','A tank had 4,000 litres. 1,350 litres were used, then 900 litres were added. It has {{3,550}} litres.']),
   HOW),
  pg('Word Mat: Adding and subtracting big numbers','Keep this mat on the table while you work. Read the steps together.','Know the column method for adding and subtracting and how to check your answer.',
   TB([['','<small>1</small>','','<small>1</small>',''],['','2','7','5','8'],['+','1','4','3','6'],['','4','1','9','4']],['','Th','H','T','O']),
   NO('<b>Adding</b>: 8 + 6 = 14. Write 4, carry 1 ten. 5 + 3 + 1 = 9 tens. 7 + 4 = 11 hundreds: write 1, carry 1 thousand. 2 + 1 + 1 = 4 thousands. So 2,758 + 1,436 = 4,194.'),
   NO('<b>Subtracting</b>: 5,000 − 1,236. Borrow across the zeros: 5,000 is 4 thousands, 9 hundreds, 9 tens and 10 ones. 10 − 6 = 4, 9 − 3 = 6, 9 − 2 = 7, 4 − 1 = 3. So 5,000 − 1,236 = 3,764.<br><b>Check</b>: 3,764 + 1,236 = 5,000.'),
   NO('<b>Tips</b><br>1. Line up ones under ones.<br>2. Estimate first so you know about how big the answer should be.<br>3. Check a subtraction by adding back.<br>4. Add for a total. Subtract for what is left or the difference.'),
   NO('<b>Maths words</b>: <b>add</b> · <b>sum</b> · <b>total</b> · <b>altogether</b> · <b>carry</b> · <b>subtract</b> · <b>difference</b> · <b>left</b> · <b>borrow</b> · <b>estimate</b> · <b>check</b>'),
   BK(['sum','total','carry','difference','borrow','estimate','check','column']))]);
});

/* ---- D19: Grade 3 Maths topics 9 to 12 ---- */
DEPTH.push(({addPages})=>{const S='g3-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const AP=['a.m.','p.m.'];
 const PV=TB([['23','','','2','3'],['23 × 10','','2','3','0'],['23 × 100','2','3','0','0']],['','Th','H','T','O']);
 const TT=[6,7,8,9].map(n=>['<b>'+n+'</b>',...[1,2,3,4,5,6,7,8,9,10].map(k=>n*k)]);

 /* ---- Topic 9: Time and timetables ---- */
 mo(25,'a.m. and p.m.',
  CN(['sunrise','crescent-moon'],'A day has 24 hours, so the hour hand goes round the clock twice. a.m. is for the hours from midnight to midday: the morning. p.m. is for the hours from midday to midnight: the afternoon, evening and night. 12 noon is midday.','a.m. and p.m.'),
  CH('B. a.m. or p.m.? Circle.',[['lunch at 1:15',1],['waking up at 6:45',0],['the sun sets at 5:30',1],['the news at 9:00 at night',1]],AP),
  F('C. Time facts.',['1 hour = {{60}} minutes','1 minute = {{60}} seconds','1 day = {{24}} hours','half an hour = {{30}} minutes','a quarter of an hour = {{15}} minutes','1 week = {{7}} days'],2));
 mo(26,'How Long?',
  CN(['stopwatch','alarm-clock'],"To find how long something takes, count on from the start time. Count on to the next o'clock, then count the whole hours, then the minutes left. 9:40 to 11:15 is 20 minutes to 10:00, 1 hour to 11:00 and 15 more minutes: 1 hour 35 minutes.",'Count on'),
  F('B. How long?',['7:30 to 8:10 = {{40}} minutes','11:45 to 12:20 = {{35}} minutes','3:50 to 5:05 = {{1 hour 15}} minutes','9:40 to 11:15 = {{1 hour 35}} minutes','6:20 to 6:55 = {{35}} minutes','1:10 to 4:40 = {{3 hours 30}} minutes'],2),
  WP('C. Think it through.',['A cricket match starts at 2:30 p.m. and ends at 6:00 p.m. It lasts {{3 hours 30 minutes}}.','Sara starts her homework at 4:45 p.m. She works for 50 minutes. She finishes at {{5:35 p.m.}}']));
 mo(27,'Train Timetable',
  TB([['Lahore','8:00 a.m.','2:15 p.m.'],['Faisalabad','9:30 a.m.','3:40 p.m.'],['Khanewal','11:45 a.m.','5:50 p.m.'],['Multan','12:30 p.m.','6:35 p.m.']],['Station','Train A','Train B']),
  F('B. Use the two-train timetable.',['Train B leaves Lahore at {{2:15 p.m.}}','Train A reaches Khanewal at {{11:45 a.m.}}','Train A takes {{2 hours 15 minutes}} from Faisalabad to Khanewal.','Train B takes {{45}} minutes from Khanewal to Multan.','Train B takes {{4 hours 20 minutes}} from Lahore to Multan.','The faster train from Lahore to Multan is Train {{B}}.'],1),
  WP('C. Think it through.',['Bilal gets to Faisalabad station at 3:10 p.m. He waits {{30}} minutes for Train B.']));
 addPages(S,'Time and timetables',[
  pg('Time Warm-up ★','Start here if telling the time is new. Use a real clock if you can.','Read the time to 5 minutes, use a.m. and p.m. and find simple time intervals.',
   CN(['mantelpiece-clock'],'The short hand shows the hour. The long hand shows the minutes. For the long hand each number is 5 minutes: 1 is 5 minutes past, 2 is 10 minutes past, 3 is 15 minutes past, and so on.','Reading the minutes'),
   CL('A. Write the time.',[[5,30],[8,15],[4,10]]),
   F('B. Count in fives.',['long hand on 4 = {{20}} minutes past','long hand on 7 = {{35}} minutes past','long hand on 9 = {{45}} minutes past','long hand on 11 = {{55}} minutes past'],2),
   F('C. How long?',['2:00 to 3:00 = {{1}} hour','5:00 to 5:30 = {{30}} minutes','10:15 to 10:45 = {{30}} minutes','7:00 to 9:00 = {{2}} hours'],2)),
  pg('Time Challenge ★★★','Think carefully. Show your thinking.','Reason about time: spot mistakes, solve puzzles and read a bus timetable.',
   CH('A. True or false? Circle.',[['12 noon is midday.',0],['There are 100 minutes in an hour.',1],['From 11:30 a.m. to 1:00 p.m. is 1 hour 30 minutes.',0],['A film from 7:50 p.m. to 9:10 p.m. lasts 1 hour 40 minutes.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 9:45 to 10:15 is 70 minutes. It is {{30}} minutes.','Sara says 40 minutes after 6:30 is 6:70. It is {{7:10}}.','Zain says 3 hours is 180 seconds. It is 180 {{minutes}}.'],1),
   TB([['School','1:30 p.m.'],['Mall Road','1:50 p.m.'],['Canal Bridge','2:25 p.m.'],['Model Town','3:05 p.m.']],['Bus stop','Time']),
   WP('C. Use the bus timetable.',['The bus takes {{55}} minutes from School to Canal Bridge.','The whole trip takes {{1 hour 35 minutes}}.','One day the bus is 10 minutes late at every stop. It reaches Model Town at {{3:15 p.m.}}'])),
  pg('Topic Test: Time and timetables (1)','Answer every question. Ask a grown-up to mark it out of 25.','Check reading clocks, a.m. and p.m. and time facts.',
   SC(25,13,20),
   CL('1. Write the time. (3 marks)',[[6,50],[12,5],[3,35]]),
   CH('2. a.m. or p.m.? Circle. (6 marks)',[['the school bus at 7:10 in the morning',0],['afternoon tea at 4:00',1],['the moon is high at 11:00 at night',1],['the market opens at 9:00 in the morning',0],['lunch at 12:45',1],['the alarm rings at 6:00 to wake you',0]],AP),
   F('3. Time facts. (6 marks)',['2 hours = {{120}} minutes','3 minutes = {{180}} seconds','2 days = {{48}} hours','1 hour 45 minutes = {{105}} minutes','2 weeks = {{14}} days','half a day = {{12}} hours'],2)),
  pg('Topic Test: Time and timetables (2)','Answer every question. Add up your marks from both pages.','Check finding how long, reading a timetable and time word problems.',
   F('4. How long? (4 marks)',['8:15 to 8:50 = {{35}} minutes','10:40 to 11:25 = {{45}} minutes','4:55 to 6:10 = {{1 hour 15}} minutes','9:00 a.m. to 1:00 p.m. = {{4}} hours'],2),
   TB([['Running race','9:00 a.m.','9:40 a.m.'],['Long jump','9:40 a.m.','10:30 a.m.'],['Break','10:30 a.m.','11:00 a.m.'],['Tug of war','11:00 a.m.','11:45 a.m.'],['Prizes','11:45 a.m.','12:15 p.m.']],['Sports day','Starts','Ends']),
   F('5. Use the sports day timetable. (4 marks)',['The long jump lasts {{50}} minutes.','Tug of war ends at {{11:45 a.m.}}','Straight after the break comes {{tug of war}}.','Sports day lasts {{3 hours 15 minutes}}.'],2),
   WP('6. Word problem. (2 marks)',['Hamza sleeps from 9:00 p.m. to 6:30 a.m. He sleeps for {{9 hours 30 minutes}}.']),
   HOW),
  pg('Word Mat: Time and timetables','Keep this mat on the table while you work. Read the words together.','Know time facts, a.m. and p.m., and how to find how long and read a timetable.',
   TB([['1 minute','60 seconds'],['1 hour','60 minutes'],['half an hour','30 minutes'],['a quarter of an hour','15 minutes'],['1 day','24 hours'],['1 week','7 days']],['Time','is the same as']),
   TB([['Minutes past','5','10','15','20','25','30','35','40','45','50','55','0']],['Long hand on','1','2','3','4','5','6','7','8','9','10','11','12']),
   CN(['sunrise','crescent-moon'],'a.m. is from midnight to midday. p.m. is from midday to midnight. 12 noon is midday. 12 midnight starts a new day.','a.m. and p.m.'),
   NO('<b>How long?</b> Count on. 9:40 to 11:15 → 20 minutes to 10:00, 1 hour to 11:00, 15 more minutes = <b>1 hour 35 minutes</b>.<br><b>Timetables</b>: find the row for the place, then read across to the time. Subtract the times to see how long a trip takes.'),
   NO('<b>Time words</b>: <b>second</b> · <b>minute</b> · <b>hour</b> · <b>a.m.</b> · <b>p.m.</b> · <b>midday</b> · <b>midnight</b> · <b>timetable</b> · <b>starts</b> · <b>ends</b> · <b>how long</b> · <b>late</b> · <b>early</b>'),
   BK(['minute','hour','a.m.','p.m.','midday','midnight','timetable','how long']))]);

 /* ---- Topic 10: Money and bills ---- */
 mo(28,'Read the Bill',
  CN(['receipt','money-bag'],'A bill lists each thing you buy and its price. Multiply when you buy more than one, then add to find the total. To find the change, subtract the total from the money you paid. Rs means rupees.','Bills and change'),
  TB([['Bread','2','Rs 150'],['Eggs, 1 dozen','1','Rs 360'],['Milk, 1 litre','3','Rs 220'],['Butter','1','Rs 490']],['Item','How many','Price each']),
  F('B. Use the second bill.',['2 breads cost Rs {{300}}','3 litres of milk cost Rs {{660}}','The total bill is Rs {{1,810}}','Change from Rs 2,000 is Rs {{190}}','Butter costs Rs {{130}} more than eggs.','Without the butter the bill is Rs {{1,320}}'],2));
 mo(29,'Multiply Money',
  CN(['coin','shopping-cart'],'When you buy many of the same thing, multiply the price by how many. 4 pens at Rs 35: 30 × 4 = 120 and 5 × 4 = 20, so they cost Rs 140. Always write Rs with your answer.','Multiplying prices'),
  FP('B. How much?',[['banana','A dozen bananas cost Rs 180. 2 dozen cost Rs {{360}}.'],['notebook','A notebook costs Rs 65. 4 notebooks cost Rs {{260}}.'],['soccer-ball','A football costs Rs 850. 3 footballs cost Rs {{2,550}}.'],['crayon','A box of crayons costs Rs 125. 5 boxes cost Rs {{625}}.'],['glass-of-milk','Milk is Rs 220 a litre. 6 litres cost Rs {{1,320}}.'],['bus','A bus ticket is Rs 75. 8 tickets cost Rs {{600}}.']],2),
  WP('C. Two steps.',['Zara buys 3 pens at Rs 40 each and a ruler for Rs 55. She pays Rs {{175}}.']));
 mo(30,'Best Buy',
  CN(['shopping-bags','balance-scale'],'To find the best buy, work out the price of one. 3 pens for Rs 90 is Rs 30 each. 5 pens for Rs 125 is Rs 25 each. So 5 pens for Rs 125 is the better buy.','Best buy'),
  F('B. Find the price of one.',['2 mangoes for Rs 160: one costs Rs {{80}}','4 pencils for Rs 100: one costs Rs {{25}}','3 juices for Rs 180: one costs Rs {{60}}','5 erasers for Rs 75: one costs Rs {{15}}','10 eggs for Rs 300: one costs Rs {{30}}','6 buns for Rs 240: one costs Rs {{40}}'],2),
  CH('C. Which is the better buy? Circle.',[['',['3 pens for Rs 90','5 pens for Rs 125'],1],['',['2 kg rice for Rs 600','5 kg rice for Rs 1,400'],1]]));
 addPages(S,'Money and bills',[
  pg('Money Warm-up ★','Start here if bills are new. Use real coins and notes if you can.','Add money, find change from Rs 100 and read a short bill.',
   CN(['coin','money-bag'],'In Pakistan we use rupees (Rs). Our coins are Rs 1, Rs 2, Rs 5 and Rs 10. Notes we use a lot are Rs 10, Rs 20, Rs 50, Rs 100, Rs 500, Rs 1,000 and Rs 5,000.','Pakistani money'),
   F('A. Add the money.',['Rs 50 + Rs 20 + Rs 10 = Rs {{80}}','Rs 100 + Rs 100 + Rs 50 = Rs {{250}}','Rs 500 + Rs 100 + Rs 20 = Rs {{620}}','Rs 1,000 + Rs 500 = Rs {{1,500}}'],2),
   F('B. Find the change from Rs 100.',['spend Rs 70 → Rs {{30}}','spend Rs 45 → Rs {{55}}','spend Rs 85 → Rs {{15}}','spend Rs 20 → Rs {{80}}'],2),
   TB([['Pencil','Rs 20'],['Eraser','Rs 15'],['Sharpener','Rs 25']],['Item','Price']),
   F('C. Use the bill.',['The total is Rs {{60}}','Change from Rs 100 is Rs {{40}}','The cheapest thing is the {{eraser}}.'],1),
   F('D. Double it.',['2 pencils cost Rs {{40}}','2 erasers cost Rs {{30}}'],2)),
  pg('Money Challenge ★★★','Think carefully. Show your thinking.','Reason about money: spot mistakes, use a menu and solve puzzles.',
   CH('A. True or false? Circle.',[['5 notebooks at Rs 60 each cost Rs 300.',0],['The change from Rs 1,000 for a Rs 640 bill is Rs 460.',1],['3 for Rs 150 is cheaper each than 4 for Rs 180.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 4 books at Rs 125 cost Rs 400. They cost Rs {{500}}.','Sara says the change from Rs 500 for Rs 365 is Rs 235. It is Rs {{135}}.','Zain says 6 juices at Rs 45 cost Rs 240. They cost Rs {{270}}.'],1),
   TB([['Chicken roll','Rs 280'],['Samosa','Rs 60'],['Juice','Rs 90'],['Kheer','Rs 150']],['Canteen menu','Price']),
   WP('C. Use the menu.',['Hira buys 2 chicken rolls and 2 juices. She pays Rs {{740}}.','Bilal has Rs 500. He buys 3 samosas and a kheer. He has Rs {{170}} left.','Abbu buys 5 samosas and pays with Rs 1,000. His change is Rs {{700}}.','With Rs 400 you can buy {{4}} juices at most.'])),
  pg('Topic Test: Money and bills (1)','Answer every question. Ask a grown-up to mark it out of 28.','Check reading a bill, multiplying prices and finding change.',
   SC(28,14,22),
   TB([['Rice, 1 kg','2','Rs 340'],['Oil, 1 litre','1','Rs 580'],['Sugar, 1 kg','3','Rs 160'],['Tea, 1 packet','1','Rs 450']],['Item','How many','Price each']),
   F('1. Use the bill. (6 marks)',['2 kg of rice cost Rs {{680}}','3 kg of sugar cost Rs {{480}}','The total is Rs {{2,190}}','Change from Rs 3,000 is Rs {{810}}','The highest price each is for the {{oil}}.','Oil costs Rs {{130}} more than tea.'],2),
   F('2. Multiply. (6 marks)',['Rs 35 × 4 = Rs {{140}}','Rs 60 × 7 = Rs {{420}}','Rs 125 × 3 = Rs {{375}}','Rs 210 × 5 = Rs {{1,050}}','Rs 48 × 2 = Rs {{96}}','Rs 450 × 4 = Rs {{1,800}}'],2),
   F('3. Find the change. (4 marks)',['Rs 100 − Rs 64 = Rs {{36}}','Rs 500 − Rs 285 = Rs {{215}}','Rs 1,000 − Rs 455 = Rs {{545}}','Rs 5,000 − Rs 3,250 = Rs {{1,750}}'],2)),
  pg('Topic Test: Money and bills (2)','Answer every question. Add up your marks from both pages.','Check finding the price of one, the best buy and money word problems.',
   F('4. Find the price of one. (4 marks)',['3 kites for Rs 270: Rs {{90}} each','5 cups for Rs 400: Rs {{80}} each','4 balls for Rs 360: Rs {{90}} each','8 pens for Rs 200: Rs {{25}} each'],2),
   CH('5. Which is the better buy? Circle. (4 marks)',[['',['2 soaps for Rs 180','3 soaps for Rs 240'],1],['',['4 kg flour for Rs 520','5 kg flour for Rs 700'],0],['',['6 eggs for Rs 210','10 eggs for Rs 320'],1],['',['2 bottles for Rs 150','3 bottles for Rs 240'],0]]),
   WP('6. Word problems. (4 marks: 2 each)',['A school bag costs Rs 1,450 and shoes cost Rs 2,350. Together they cost Rs {{3,800}}.','Nani buys 4 kg of mangoes at Rs 275 a kg. She pays Rs {{1,100}}.']),
   HOW),
  pg('Word Mat: Money and bills','Keep this mat on the table while you work. Read the words together.','Know how to read a bill, find change, multiply prices and find the best buy.',
   CN(['coin','money-bag'],'Coins: Rs 1, Rs 2, Rs 5, Rs 10. Notes: Rs 10, Rs 20, Rs 50, Rs 100, Rs 500, Rs 1,000, Rs 5,000.','Pakistani money'),
   TB([['Juice','2','Rs 90','Rs 180'],['Samosa','3','Rs 60','Rs 180'],['Cake slice','1','Rs 240','Rs 240'],['<b>Total</b>','','','<b>Rs 600</b>']],['Item','How many','Price each','Cost']),
   NO('<b>Change</b> = money paid − total. Pay Rs 1,000 for a Rs 600 bill: the change is Rs 400. Count up to check: 600 + 400 = 1,000.<br><b>Multiply prices</b>: 4 at Rs 35 → 30 × 4 = 120 and 5 × 4 = 20, so Rs 140.<br><b>Best buy</b>: find the price of one, then compare.'),
   TB([['3 pens for Rs 90','Rs 30 each'],['5 pens for Rs 125','Rs 25 each: the better buy']],['Offer','Price of one']),
   NO('<b>Money words</b>: <b>rupees (Rs)</b> · <b>coin</b> · <b>note</b> · <b>price</b> · <b>cost</b> · <b>bill</b> · <b>total</b> · <b>change</b> · <b>each</b> · <b>cheaper</b> · <b>dearer</b> · <b>best buy</b> · <b>save</b> · <b>spend</b>'),
   BK(['price','cost','bill','total','change','each','cheaper','best buy']))]);

 /* ---- Topic 11: Multiplying 2-digit numbers ---- */
 mo(31,'Multiplying by 10',
  PV,
  F('B. Multiply by 100.',['6 × 100 = {{600}}','18 × 100 = {{1,800}}','40 × 100 = {{4,000}}','{{35}} × 100 = 3,500'],2),
  F('C. Find the missing number.',['{{10}} × 47 = 470','56 × {{100}} = 5,600','{{9}} × 10 = 90','{{120}} × 10 = 1,200'],2),
  WP('D. Think it through.',['One sack of rice weighs 25 kg. 100 sacks weigh {{2,500}} kg.']));
 mo(32,'Multiples of 10',
  CN(['abacus'],'Use a times table fact and make it ten times bigger. 4 × 7 = 28, so 40 × 7 = 280. It works the other way too: 4 × 70 = 280.','Times table facts help'),
  F('B. Use the fact.',['3 × 8 = 24, so 30 × 8 = {{240}}','6 × 7 = 42, so 60 × 7 = {{420}}','5 × 9 = 45, so 50 × 9 = {{450}}','8 × 4 = 32, so 8 × 40 = {{320}}','7 × 7 = 49, so 70 × 7 = {{490}}','9 × 6 = 54, so 9 × 60 = {{540}}'],2),
  F('C. Find the missing number.',['{{30}} × 6 = 180','50 × {{4}} = 200','{{80}} × 3 = 240','{{20}} × 9 = 180'],2),
  WP('D. Think it through.',['A van carries 40 boxes. 6 vans carry {{240}} boxes.','Each row of the stadium has 90 seats. 5 rows have {{450}} seats.','A book costs Rs 70. 8 books cost Rs {{560}}.']));
 mo(33,'Split It Up',
  F('B. Split and multiply.',['53 × 3 = 150 + {{9}} = {{159}}','27 × 4 = 80 + {{28}} = {{108}}','64 × 2 = 120 + {{8}} = {{128}}','36 × 5 = 150 + {{30}} = {{180}}','48 × 3 = {{120}} + 24 = {{144}}','72 × 6 = {{420}} + 12 = {{432}}'],2),
  F('C. Multiply. Show how you split.',['29 × 3 = {{87}}','45 × 6 = {{270}}','56 × 4 = {{224}}','83 × 5 = {{415}}'],2),
  WP('D. Think it through.',['A crate has 34 bottles. 4 crates have {{136}} bottles.','A week has 7 days. 15 weeks have {{105}} days.']));
 mo(34,'The Grid Method',
  CN(['input-numbers'],'The grid method splits the number into tens and ones. Write them along the top and the other number down the side. Multiply in each box, then add the boxes: 57 × 4 = 200 + 28 = 228.','The grid'),
  TB([['<b>4</b>','200','28']],['×','50','7']),
  F('B. Use a grid.',['52 × 3 = {{156}}','74 × 4 = {{296}}','86 × 2 = {{172}}','39 × 6 = {{234}}','67 × 5 = {{335}}','93 × 8 = {{744}}'],2),
  WP('C. Think it through.',['A bus seats 56 children. 7 buses seat {{392}} children.']));
 mo(35,'Column Method',
  TB([['','<small>1</small>',''],['','2','6'],['×','','3'],['','7','8']],['','T','O']),
  F('B. More column sums. Watch the carrying.',['27 × 4 = {{108}}','63 × 5 = {{315}}','48 × 6 = {{288}}','75 × 7 = {{525}}','89 × 3 = {{267}}','94 × 9 = {{846}}'],2),
  F('C. Missing digits.',['2□ × 3 = 78. The missing digit is {{6}}.'],1),
  WP('D. Think it through.',['A packet has 36 biscuits. 6 packets have {{216}} biscuits.']));
 mo(36,'Two 2-digit Numbers',
  CN(['input-numbers'],'For 14 × 13, split both numbers: 10 and 4, 10 and 3. Make a grid with four boxes. Multiply in each box, then add all four: 100 + 40 + 30 + 12 = 182.','A grid for two 2-digit numbers'),
  TB([['<b>10</b>','100','40'],['<b>3</b>','30','12']],['×','10','4']),
  F('B. Use a grid.',['12 × 12 = {{144}}','13 × 15 = {{195}}','11 × 17 = {{187}}','16 × 14 = {{224}}','22 × 12 = {{264}}','15 × 15 = {{225}}'],2),
  WP('C. Think it through.',['A hall has 14 rows with 12 chairs in each. It has {{168}} chairs.','A day has 24 hours. 11 days have {{264}} hours.']));
 mo(37,'Picture Problems',
  FP('B. More picture problems.',[['bread','A baker puts 24 buns on a tray. 6 trays hold {{144}} buns.'],['soccer-ball','A team has 11 players. 8 teams have {{88}} players.'],['crayon','A box has 12 crayons. 9 boxes have {{108}} crayons.'],['kite','A kite costs Rs 65. 4 kites cost Rs {{260}}.']],2),
  WP('C. Two steps.',['A box holds 16 mangoes. Abbu buys 4 boxes and the family eats 5 mangoes. {{59}} mangoes are left.','Pens cost Rs 25 each. Hira buys 6 pens and pays with Rs 200. Her change is Rs {{50}}.']));
 mo(38,'Word Problems',
  NO('<b>Key words</b>: "each", "every", "times", "rows of" and "groups of" often mean multiply. Underline the numbers, draw a bar model if it helps, and check that your answer makes sense.'),
  WP('B. Two-step problems.',['A shop has 4 shelves with 28 toys on each. It sells 30 toys. {{82}} toys are left.','A bus ticket costs Rs 45. Ammi buys 3 tickets and pays with Rs 200. Her change is Rs {{65}}.']));
 mo(39,'Estimate First',
  F('B. Round to the nearest 10 and estimate.',['38 × 3 is about {{40}} × 3 = {{120}}','62 × 4 is about {{60}} × 4 = {{240}}','47 × 5 is about {{50}} × 5 = {{250}}','71 × 6 is about {{70}} × 6 = {{420}}'],1),
  CH('C. Is the answer sensible? Use an estimate. Circle.',[['39 × 4 = 156',0],['52 × 3 = 1,560',1],['68 × 2 = 36',1],['81 × 5 = 405',0]],YN),
  WP('D. Think it through.',['A box has 49 pencils. Zain thinks 6 boxes have about 300 pencils. The real answer is {{294}}.']));
 mo(40,'Number Detective',
  F('B. Missing numbers.',['{{23}} × 4 = 92','15 × {{6}} = 90','{{12}} × 8 = 96','34 × {{3}} = 102'],2),
  F('C. Number puzzles.',['I am a 2-digit number. Times 5 I make 85. I am {{17}}.','Double 46, then double again: {{184}}.','The product of 25 and 4 is {{100}}.'],1),
  CH('D. True or false? Circle.',[['24 × 5 is the same as 12 × 10.',0],['Any whole number times 10 ends in 0.',0],['45 × 2 = 80',1]],TF));
 addPages(S,'Multiplying 2-digit numbers',[
  pg('Multiplying Warm-up ★','Start here if multiplying is new. Use counters if you need them.','Multiply by 10, use repeated adding and split a 2-digit number to multiply.',
   CN(['abacus'],'Multiplying is a quick way to add equal groups. 3 groups of 12 is 12 + 12 + 12 = 36, so 12 × 3 = 36. Split 12 into 10 and 2 to make it easy: 10 × 3 = 30 and 2 × 3 = 6.','Equal groups'),
   F('A. Times 10.',['3 × 10 = {{30}}','8 × 10 = {{80}}','12 × 10 = {{120}}','25 × 10 = {{250}}'],2),
   F('B. Repeated adding.',['11 + 11 + 11 = {{33}}, so 11 × 3 = {{33}}','14 + 14 = {{28}}, so 14 × 2 = {{28}}','20 + 20 + 20 + 20 = {{80}}, so 20 × 4 = {{80}}'],1),
   F('C. Split and multiply.',['13 × 2: 10 × 2 = {{20}}, 3 × 2 = {{6}}, total {{26}}','21 × 4: 20 × 4 = {{80}}, 1 × 4 = {{4}}, total {{84}}','12 × 5: 10 × 5 = {{50}}, 2 × 5 = {{10}}, total {{60}}'],1),
   FP('D. Picture problems.',[['egg','A box has 12 eggs. 2 boxes have {{24}} eggs.'],['pencil','A pack has 10 pencils. 6 packs have {{60}} pencils.']],2)),
  pg('Multiplying Challenge ★★★','Think carefully. Show your thinking.','Reason about multiplication: spot mistakes, solve digit puzzles and multi-step problems.',
   CH('A. True or false? Circle.',[['16 × 4 is the same as 16 × 2 × 2.',0],['30 × 7 = 21',1],['13 × 12 = 156',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 34 × 5 = 150 + 4 = 154. It is {{170}}.','Sara says 47 × 3 = 121. It is {{141}}.','Zain says 25 × 100 = 2,050. It is {{2,500}}.'],1),
   F('C. Puzzles.',['Use 3, 4 and 5 once each to make a 2-digit × 1-digit sum with the biggest answer: {{43}} × {{5}} = {{215}}','Two numbers multiply to make 96. One is 8. The other is {{12}}.','Which is bigger, 19 × 6 or 23 × 5? {{23 × 5}}']),
   WP('D. Think it through.',['A school has 8 classes. Each class has 4 rows of 9 desks. The school has {{288}} desks.','Hamza runs 45 m each lap. He runs 12 laps. He runs {{540}} m.','Mangoes cost Rs 85 a kg. Ammi buys 6 kg and pays with Rs 1,000. Her change is Rs {{490}}.'])),
  pg('Topic Test: Multiplying 2-digit numbers (1)','Answer every question. Ask a grown-up to mark it out of 45.','Check multiplying by 10 and 100, multiples of 10, splitting and the column method.',
   SC(45,23,36),
   F('1. Multiply. (9 marks)',['46 × 10 = {{460}}','8 × 100 = {{800}}','30 × 7 = {{210}}','50 × 6 = {{300}}','90 × 4 = {{360}}','72 × 100 = {{7,200}}','64 × 10 = {{640}}','40 × 8 = {{320}}','15 × 100 = {{1,500}}'],3),
   F('2. Split and multiply. (8 marks)',['24 × 3 = {{72}}','35 × 4 = {{140}}','52 × 5 = {{260}}','43 × 6 = {{258}}','17 × 4 = {{68}}','63 × 3 = {{189}}','26 × 3 = {{78}}','45 × 2 = {{90}}'],2),
   F('3. Use the column method. (8 marks)',['28 × 3 = {{84}}','47 × 4 = {{188}}','66 × 5 = {{330}}','59 × 7 = {{413}}','84 × 6 = {{504}}','95 × 8 = {{760}}','37 × 6 = {{222}}','78 × 9 = {{702}}'],2)),
  pg('Topic Test: Multiplying 2-digit numbers (2)','Answer every question. Add up your marks from both pages.','Check the grid method, estimating and word problems.',
   F('4. Use a grid. (6 marks)',['12 × 14 = {{168}}','13 × 13 = {{169}}','21 × 15 = {{315}}','18 × 11 = {{198}}','14 × 15 = {{210}}','23 × 12 = {{276}}'],2),
   F('5. Estimate. Round to the nearest 10 first. (6 marks)',['48 × 4 is about {{200}}','61 × 7 is about {{420}}','29 × 9 is about {{270}}','83 × 3 is about {{240}}','52 × 6 is about {{300}}','78 × 4 is about {{320}}'],2),
   WP('6. Word problems. (8 marks: 2 each)',['A shop sells 26 kites a day. In 7 days it sells {{182}} kites.','A crate holds 36 eggs. 5 crates hold {{180}} eggs.','A train has 9 carriages with 64 seats in each. It has {{576}} seats.','Ali buys 4 books at Rs 115 each. He pays Rs {{460}}.']),
   HOW),
  pg('Word Mat: Multiplying 2-digit numbers','Keep this mat on the table while you work. Read the steps together.','Know how to multiply by 10 and 100 and use the grid and column methods.',
   PV,
   TB([['<b>4</b>','200','28']],['×','50','7']),
   TB([['<b>10</b>','100','40'],['<b>3</b>','30','12']],['×','10','4']),
   NO('<b>Grid</b>: 57 × 4 → 50 × 4 = 200 and 7 × 4 = 28, so 57 × 4 = 228.<br><b>Column</b>: 26 × 3 → 6 × 3 = 18, write 8 and carry 1 ten. 2 tens × 3 = 6 tens, add the 1: 7 tens. Answer 78.<br><b>Two 2-digit numbers</b>: 14 × 13 → 100 + 40 + 30 + 12 = 182.<br><b>Estimate</b>: round to the nearest 10 first. 29 × 4 is about 30 × 4 = 120.'),
   NO('<b>Maths words</b>: <b>multiply</b> · <b>times</b> · <b>product</b> · <b>groups of</b> · <b>split</b> · <b>grid method</b> · <b>column method</b> · <b>carry</b> · <b>estimate</b> · <b>multiple of 10</b>'),
   BK(['multiply','product','groups of','split','grid','column','carry','estimate']))]);

 /* ---- Topic 12: Long division basics ---- */
 mo(41,'Sharing and Grouping',
  FP('B. Share or group.',[['cookie','15 cookies shared by 3 children: {{5}} each'],['red-apple','24 apples in bags of 4: {{6}} bags'],['pencil','18 pencils shared by 6 children: {{3}} each'],['egg','30 eggs in boxes of 10: {{3}} boxes']],2),
  F('C. Name the parts of 36 ÷ 4 = 9.',['The dividend is {{36}}.','The divisor is {{4}}.','The quotient is {{9}}.'],3),
  F('D. Divide.',['48 ÷ 6 = {{8}}','63 ÷ 9 = {{7}}','32 ÷ 4 = {{8}}','49 ÷ 7 = {{7}}'],2));
 mo(42,'Fact Families',
  F('B. Write the fact family for 5, 8 and 40.',['5 × 8 = {{40}}','8 × 5 = {{40}}','40 ÷ 5 = {{8}}','40 ÷ 8 = {{5}}'],2),
  F('C. Write the fact family for 6, 9 and 54.',['6 × 9 = {{54}}','9 × 6 = {{54}}','54 ÷ 6 = {{9}}','54 ÷ 9 = {{6}}'],2),
  F('D. Use a multiplication fact to divide.',['32 ÷ 4 = {{8}} because 4 × 8 = 32','45 ÷ 5 = {{9}} because 5 × 9 = 45','63 ÷ 7 = {{9}} because 7 × 9 = 63','48 ÷ 8 = {{6}} because 8 × 6 = 48'],1),
  CH('E. Which fact helps? Circle.',[['56 ÷ 8',['7 × 8 = 56','6 × 8 = 48'],0],['36 ÷ 4',['4 × 8 = 32','4 × 9 = 36'],1]]));
 mo(43,'Remainders',
  FP('B. Share and find what is left.',[['candy','23 sweets shared by 4 children: {{5}} each, {{3}} left'],['mango','17 mangoes in bags of 3: {{5}} bags, {{2}} left'],['crayon','29 crayons in boxes of 6: {{4}} boxes, {{5}} left'],['coin','Rs 38 shared by 5 friends: Rs {{7}} each, Rs {{3}} left']],2),
  F('C. Divide.',['31 ÷ 4 = {{7}} r {{3}}','47 ÷ 6 = {{7}} r {{5}}','58 ÷ 9 = {{6}} r {{4}}','67 ÷ 8 = {{8}} r {{3}}'],2),
  CH('D. Can this be the remainder? Circle.',[['dividing by 4, remainder 3',0],['dividing by 5, remainder 6',1]],YN));
 mo(44,'Dividing Tens',
  CN(['abacus'],'Use a times table fact. 8 ÷ 2 = 4, so 80 ÷ 2 = 40 and 800 ÷ 2 = 400. The answer is ten times bigger because the number we divide is ten times bigger.','Ten times bigger'),
  F('B. Use the fact.',['6 ÷ 2 = 3, so 60 ÷ 2 = {{30}}','12 ÷ 4 = 3, so 120 ÷ 4 = {{30}}','15 ÷ 3 = 5, so 150 ÷ 3 = {{50}}','28 ÷ 7 = 4, so 280 ÷ 7 = {{40}}','36 ÷ 6 = 6, so 360 ÷ 6 = {{60}}','45 ÷ 9 = 5, so 450 ÷ 9 = {{50}}'],2),
  F('C. Divide by 10.',['70 ÷ 10 = {{7}}','250 ÷ 10 = {{25}}','600 ÷ 10 = {{60}}','1,000 ÷ 10 = {{100}}'],2),
  WP('D. Think it through.',['Rs 240 is shared by 6 children. Each gets Rs {{40}}.','320 bricks are put in 8 equal piles. Each pile has {{40}} bricks.']));
 mo(45,'Split It Up',
  F('B. Split and divide. Split into numbers you can divide easily.',['69 ÷ 3: 60 ÷ 3 = {{20}}, 9 ÷ 3 = {{3}}, answer {{23}}','88 ÷ 4: 80 ÷ 4 = {{20}}, 8 ÷ 4 = {{2}}, answer {{22}}','72 ÷ 6: 60 ÷ 6 = {{10}}, 12 ÷ 6 = {{2}}, answer {{12}}','91 ÷ 7: 70 ÷ 7 = {{10}}, 21 ÷ 7 = {{3}}, answer {{13}}'],1),
  F('C. Divide. Show how you split.',['46 ÷ 2 = {{23}}','55 ÷ 5 = {{11}}','64 ÷ 4 = {{16}}','78 ÷ 6 = {{13}}'],2),
  WP('D. Think it through.',['84 pencils are packed in 4 equal boxes. Each box has {{21}} pencils.']));
 mo(46,'Short Division',
  F('B. Short division with remainders.',['53 ÷ 4 = {{13}} r {{1}}','79 ÷ 6 = {{13}} r {{1}}','87 ÷ 5 = {{17}} r {{2}}','95 ÷ 8 = {{11}} r {{7}}'],2),
  F('C. Bigger numbers.',['168 ÷ 4 = {{42}}','255 ÷ 5 = {{51}}','396 ÷ 3 = {{132}}','248 ÷ 8 = {{31}}'],2),
  WP('D. Think it through.',['96 sweets are shared by 8 children. Each gets {{12}} sweets.']));
 mo(47,'Picture Problems',
  FP('B. More picture problems.',[['bread','48 buns go on trays of 6. That fills {{8}} trays.'],['books','63 books go on 7 shelves equally. Each shelf has {{9}} books.'],['balloon','52 balloons are shared by 4 classes. Each class gets {{13}}.'],['soccer-ball','33 players make teams of 11. There are {{3}} teams.']],2),
  WP('C. Two steps.',['A box has 72 crayons. They are shared by 6 children. Each child gives 2 away. Each has {{10}} left.']));
 mo(48,'Word Problems',
  WP('B. Round up or down?',['45 children sit 6 to a table. They need {{8}} tables.','Rs 250 buys notebooks at Rs 40 each. You can buy {{6}} notebooks.','58 eggs are packed in boxes of 6. That makes {{9}} full boxes.','A lift takes 9 people. 30 people need {{4}} trips.']));
 mo(49,'Check by Multiplying',
  CH('B. Check by multiplying. Is it right? Circle.',[['84 ÷ 7 = 12',0],['76 ÷ 4 = 18',1],['90 ÷ 6 = 15',0],['72 ÷ 3 = 26',1]],YN),
  F('C. Check a remainder: multiply, then add the remainder.',['29 ÷ 4 = 7 r 1. Check: 7 × 4 + 1 = {{29}}','47 ÷ 5 = 9 r 2. Check: 9 × 5 + 2 = {{47}}','65 ÷ 8 = 8 r 1. Check: 8 × 8 + 1 = {{65}}'],1),
  F('D. Divide, then check.',['78 ÷ 6 = {{13}} Check: 13 × 6 = {{78}}','92 ÷ 4 = {{23}} Check: 23 × 4 = {{92}}'],1));
 mo(50,'Number Detective',
  F('B. Missing numbers.',['{{72}} ÷ 8 = 9','56 ÷ {{7}} = 8','{{60}} ÷ 5 = 12','91 ÷ {{7}} = 13'],2),
  F('C. Puzzles.',['I am between 20 and 30. Divided by 4 I leave 1. Divided by 5 I leave 0. I am {{25}}.','Half of 96 is {{48}}. A quarter of 96 is {{24}}.','There are {{12}} sevens in 84.'],1),
  CH('D. True or false? Circle.',[['20 ÷ 4 is the same as 10 ÷ 2.',0],['48 ÷ 6 = 9',1]],TF));
 addPages(S,'Long division basics',[
  pg('Division Warm-up ★','Start here if dividing is new. Share real things if you can.','Share fairly and use times tables to divide.',
   CN(['cookie','child'],'Sharing means giving things out one at a time until they are all gone. 12 cookies shared by 3 children: each child gets 4. We write 12 ÷ 3 = 4.','Sharing fairly'),
   FP('A. Share fairly.',[['cookie','10 cookies for 2 children: {{5}} each'],['red-apple','12 apples for 4 children: {{3}} each'],['candy','15 sweets for 5 children: {{3}} each'],['balloon','8 balloons for 2 children: {{4}} each']],2),
   F('B. Divide.',['6 ÷ 2 = {{3}}','20 ÷ 5 = {{4}}','18 ÷ 3 = {{6}}','40 ÷ 10 = {{4}}','16 ÷ 4 = {{4}}','14 ÷ 2 = {{7}}'],3),
   F('C. Use the times table.',['2 × 6 = 12, so 12 ÷ 2 = {{6}}','5 × 7 = 35, so 35 ÷ 5 = {{7}}','10 × 3 = 30, so 30 ÷ 10 = {{3}}'],1),
   WP('D. Think it through.',['20 children make 4 equal lines. Each line has {{5}} children.'])),
  pg('Division Challenge ★★★','Think carefully. Show your thinking.','Reason about division: remainders, mistakes, puzzles and two-step problems.',
   CH('A. True or false? Circle.',[['37 ÷ 5 = 7 r 2',0],['A remainder can be bigger than the divisor.',1],['50 children in vans of 8 need 6 vans.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 84 ÷ 4 = 12. It is {{21}}.','Sara says 43 ÷ 6 = 6 r 7. It is {{7}} r {{1}}.','Zain says 150 ÷ 5 = 3. It is {{30}}.'],1),
   F('C. Puzzles.',['I am divided by 6 and the answer is 14. I am {{84}}.','The biggest remainder you can get when you divide by 9 is {{8}}.','A number divided by 4 is 18 r 3. The number is {{75}}.']),
   WP('D. Two-step problems.',['Ammi has 96 samosas. She puts them in boxes of 8 and gives 3 boxes away. She has {{9}} boxes left.','Rs 500 is shared by 4 children. Each spends Rs 60. Each has Rs {{65}} left.','A rope 85 m long is cut into 6 m pieces. There are {{14}} pieces and {{1}} m left over.'])),
  pg('Topic Test: Long division basics (1)','Answer every question. Ask a grown-up to mark it out of 45.','Check division facts, fact families and remainders.',
   SC(45,23,36),
   F('1. Divide. (9 marks)',['36 ÷ 4 = {{9}}','42 ÷ 7 = {{6}}','72 ÷ 9 = {{8}}','90 ÷ 3 = {{30}}','160 ÷ 4 = {{40}}','350 ÷ 5 = {{70}}','54 ÷ 6 = {{9}}','80 ÷ 2 = {{40}}','63 ÷ 7 = {{9}}'],3),
   F('2. Write the fact families for 6, 7 and 42 and for 8, 9 and 72. (8 marks)',['6 × 7 = {{42}}','7 × 6 = {{42}}','42 ÷ 6 = {{7}}','42 ÷ 7 = {{6}}','8 × 9 = {{72}}','9 × 8 = {{72}}','72 ÷ 8 = {{9}}','72 ÷ 9 = {{8}}'],2),
   F('3. Divide and write the remainder. (10 marks)',['26 ÷ 3 = {{8}} r {{2}}','39 ÷ 5 = {{7}} r {{4}}','50 ÷ 7 = {{7}} r {{1}}','45 ÷ 8 = {{5}} r {{5}}','61 ÷ 9 = {{6}} r {{7}}'],1)),
  pg('Topic Test: Long division basics (2)','Answer every question. Add up your marks from both pages.','Check short division, word problems and checking by multiplying.',
   F('4. Short division. (8 marks)',['56 ÷ 4 = {{14}}','75 ÷ 3 = {{25}}','96 ÷ 6 = {{16}}','98 ÷ 7 = {{14}}','85 ÷ 5 = {{17}}','72 ÷ 4 = {{18}}','91 ÷ 7 = {{13}}','84 ÷ 3 = {{28}}'],2),
   WP('5. Word problems. (8 marks: 2 each)',['A book has 96 pages. Hira reads 8 pages a day. She finishes in {{12}} days.','60 pencils are shared by 5 children. Each gets {{12}} pencils.','34 children go in cars of 4. They need {{9}} cars.','Rs 200 buys juice boxes at Rs 30 each. You can buy {{6}} juice boxes.']),
   F('6. Check by multiplying. (2 marks)',['68 ÷ 4 = 17. Check: 17 × 4 = {{68}}','81 ÷ 3 = 27. Check: 27 × 3 = {{81}}'],1),
   HOW),
  pg('Word Mat: Long division basics','Keep this mat on the table while you work. Read the words together.','Know the words for division, short division, remainders and how to check.',
   NO('<b>36 ÷ 4 = 9</b> &nbsp; 36 is the <b>dividend</b>, 4 is the <b>divisor</b> and 9 is the <b>quotient</b>.'),
   CN(['cookie','package'],'Sharing: 12 shared by 3 is 4 each. Grouping: 12 in groups of 3 makes 4 groups. Both are 12 ÷ 3 = 4.','Sharing and grouping'),
   TB(TT,['×','1','2','3','4','5','6','7','8','9','10']),
   NO('<b>Short division</b>: 72 ÷ 3 → 3 into 7 goes 2 with 1 left. Carry the 1 to make 12. 3 into 12 goes 4. Answer 24.<br><b>Remainders</b>: 17 ÷ 5 = 3 r 2. The remainder is always smaller than the divisor.<br><b>Check</b>: quotient × divisor + remainder = dividend. 3 × 5 + 2 = 17.<br><b>Round up or down</b>: 50 children, 8 in a van → 6 r 2, so they need 7 vans.'),
   NO('<b>Maths words</b>: <b>divide</b> · <b>share</b> · <b>group</b> · <b>dividend</b> · <b>divisor</b> · <b>quotient</b> · <b>remainder</b> · <b>fact family</b> · <b>inverse</b> · <b>round up</b> · <b>round down</b>'),
   BK(['divide','share','group','divisor','quotient','remainder','inverse','check']))]);
});

/* ---- D20: Grade 3 Maths topics 13 to 15 ---- */
DEPTH.push(({addPages})=>{const S='g3-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const AO=['area','perimeter'];
 const ROW=(cap,svgs)=>NO(`${cap?'<b>'+cap+'</b>':''}<div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:flex-end">${svgs.join('')}</div>`);
 /* fraction wall: one whole per row */
 const FW=rows=>{const W=560,h=30,C=['#FFF3D1','#FFD93B','#BDE8CC','#FFE7A3','#D8F0E0','#FFF8D6','#CDEBD9'];let s=`<svg viewBox="0 0 ${W+20} ${rows.length*h+10}" width="${W+20}" height="${rows.length*h+10}" style="display:block;margin:4px auto;font-family:Lexend,sans-serif">`;
  rows.forEach((n,j)=>{const w=W/n;for(let i=0;i<n;i++)s+=`<rect x="${(10+i*w).toFixed(1)}" y="${5+j*h}" width="${w.toFixed(1)}" height="${h}" fill="${C[j%7]}" stroke="#123B28" stroke-width="1.5"/><text x="${(10+i*w+w/2).toFixed(1)}" y="${5+j*h+20}" font-size="14" text-anchor="middle" fill="#123B28">${n===1?'1 whole':'1/'+n}</text>`});return NO(s+'</svg>')};
 /* area grids: '#' is a 1 sq cm square, rows split by '/' */
 const R=(w,h)=>Array(h).fill('#'.repeat(w)).join('/');
 const AR1=([pat,l])=>{const c=18,rows=pat.split('/'),W=Math.max(...rows.map(r=>r.length))*c,H=rows.length*c,SW=Math.max(W+4,150),ox=(SW-W)/2;let s=`<svg viewBox="0 0 ${SW} ${H+26}" width="${SW}" height="${H+26}">`;
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='#')s+=`<rect x="${ox+i*c}" y="${2+j*c}" width="${c}" height="${c}" fill="#BDE8CC" stroke="#123B28" stroke-width="1.5"/>`}));
  return s+`<text x="${SW/2}" y="${H+20}" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28" font-family="Lexend,sans-serif">${l}</text></svg>`};
 const AR=(cap,list)=>ROW(cap,list.map(AR1));
 /* rectangle with side labels */
 const RS1=([w,h,l,sw,sh])=>{const W=sw||100,Hh=sh||56,x=(200-W)/2+14,y=20,t=(a,b,v,an)=>`<text x="${a}" y="${b}" font-size="13" text-anchor="${an||'middle'}" fill="#123B28" font-family="Lexend,sans-serif">${v}</text>`;
  return `<svg viewBox="0 0 200 ${Hh+52}" width="200" height="${Hh+52}"><rect x="${x}" y="${y}" width="${W}" height="${Hh}" fill="#FFF3D1" stroke="#123B28" stroke-width="2.5"/>${t(x+W/2,y-6,w)}${t(x-5,y+Hh/2+4,h,'end')}<text x="100" y="${y+Hh+26}" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28" font-family="Lexend,sans-serif">${l}</text></svg>`};
 const RS=(cap,list)=>ROW(cap,list.map(RS1));
 /* clock face with Roman numerals */
 const RN=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
 const RC1=([h,m,l])=>{let s='<svg viewBox="0 0 130 150" width="124" height="143"><circle cx="65" cy="65" r="60" fill="#FFFBEA" stroke="#123B28" stroke-width="3"/>';
  RN.forEach((t,i)=>{const a=i*Math.PI/6-Math.PI/2;s+=`<text x="${(65+47*Math.cos(a)).toFixed(1)}" y="${(65+47*Math.sin(a)+4).toFixed(1)}" font-size="${t.length>3?9:11}" font-weight="700" text-anchor="middle" fill="#123B28" font-family="Georgia,serif">${t}</text>`});
  if(h!=null){const ha=((h%12)+m/60)*Math.PI/6-Math.PI/2,ma=m*Math.PI/30-Math.PI/2;s+=`<line x1="65" y1="65" x2="${(65+24*Math.cos(ha)).toFixed(1)}" y2="${(65+24*Math.sin(ha)).toFixed(1)}" stroke="#123B28" stroke-width="5" stroke-linecap="round"/><line x1="65" y1="65" x2="${(65+36*Math.cos(ma)).toFixed(1)}" y2="${(65+36*Math.sin(ma)).toFixed(1)}" stroke="#1F7A4C" stroke-width="3" stroke-linecap="round"/>`}
  return s+`<circle cx="65" cy="65" r="4" fill="#123B28"/><text x="65" y="145" font-size="14" font-weight="700" text-anchor="middle" fill="#123B28" font-family="Lexend,sans-serif">${l}</text></svg>`};
 const RC=(cap,list)=>ROW(cap,list.map(RC1));

 /* ---- Topic 13: Equivalent fractions ---- */
 mo(51,'Fractions Are Equal Parts',
  FR('B. Write the fraction that is shaded.',[[4,3,'circle'],[6,2,'rect'],[8,5,'circle'],[5,4,'rect']]),
  F('C. Fill in the blanks.',['In 7/9 the denominator is {{9}}.','In 4/10 the numerator is {{4}}.','A whole cut into 6 equal parts: each part is {{1/6}}.','3/3 of a cake is the {{whole}} cake.',],2));
 mo(52,'Same Amount, Different Names',
  FR('B. Write each fraction. They all show the same amount.',[[2,1,'rect'],[4,2,'rect'],[6,3,'rect'],[8,4,'rect']]),
  F('C. Make them equal.',['1/3 = {{3}}/9','1/4 = {{3}}/12','3/4 = {{6}}/8','2/5 = {{4}}/10','1/2 = {{6}}/12'],2));
 mo(53,'The Fraction Wall',
  FW([1,2,3,4,6,8]),
  F('B. Use the fraction wall.',['1/2 = {{2}}/4 = {{4}}/8','1/3 = {{2}}/6','2/3 = {{4}}/6','1/4 = {{2}}/8','3/4 = {{6}}/8','4/4 = 1 {{whole}}'],2));
 mo(54,'Multiply Top and Bottom',
  CN(['pizza','light-bulb'],'Multiplying the top and bottom by the same number is like cutting every slice into smaller equal slices. Take 1/2 of a pizza. Cut each half into 3 and you have 3/6. The amount of pizza stays the same.','Why it works'),
  F('B. Multiply top and bottom by 2.',['1/5 = {{2}}/10','3/8 = {{6}}/16','2/7 = {{4}}/14','5/6 = {{10}}/12'],2),
  F('C. Make more equivalent fractions.',['1/2 = 2/4 = 3/{{6}} = 4/{{8}}','1/3 = 2/{{6}} = 3/{{9}} = 4/{{12}}','1/5 = 2/{{10}} = 3/{{15}} = 4/{{20}}'],1),
  WP('D. Think it through.',['Hira says 2/3 = 4/5 because she added 2 to the top and the bottom. Multiply instead: 2/3 = 4/{{6}}.']));
 mo(55,'Simplify It',
  CN(['chocolate-bar','check-mark-button'],'A fraction is in its simplest form when no number except 1 divides both the top and the bottom. 3/4 is in its simplest form. 4/6 is not, because 2 divides both: 4/6 = 2/3.','Simplest form'),
  F('B. Simplify.',['2/4 = {{1}}/2','9/12 = {{3}}/4','4/10 = {{2}}/5','10/12 = {{5}}/6','2/8 = {{1}}/4','6/12 = {{1}}/2'],2),
  CH('C. Is it in its simplest form? Circle.',[['2/3',0],['4/8',1],['5/6',0],['6/9',1],],YN));
 mo(56,'Picture Fractions',
  FR('B. Write the fraction that is shaded.',[[8,4,'circle'],[6,2,'circle'],[4,2,'rect'],[10,5,'rect']]),
  F('C. Now simplify each fraction in B.',['1. 4/8 = {{1/2}}','2. 2/6 = {{1/3}}','3. 2/4 = {{1/2}}','4. 5/10 = {{1/2}}'],2));
 mo(57,'Fractions of Amounts',
  FP('B. Work it out.',[['red-apple','1/5 of 25 apples = {{5}} apples'],['cookie','3/5 of 25 cookies = {{15}} cookies'],['mango','1/6 of 18 mangoes = {{3}} mangoes'],['coin','2/3 of Rs 60 = Rs {{40}}'],['flatbread','3/4 of 12 rotis = {{9}} rotis'],['notebook','5/8 of 16 notebooks = {{10}} notebooks']],2),
  WP('C. Think it through.',['A class has 30 children. 2/5 of them like cricket best. {{12}} children like cricket best.','Abbu has Rs 500. He spends 1/4 of it. He spends Rs {{125}}.']));
 mo(58,'Compare Fractions',
  CN(['balance-scale','pizza'],'Same denominators: the bigger numerator is the bigger fraction, so 5/8 > 3/8. Numerators both 1: the smaller denominator is the bigger fraction, so 1/3 > 1/5, because the whole is cut into fewer, bigger parts.','Two quick rules'),
  F('B. Write >, < or =.',['3/8 {{<}} 5/8','1/3 {{>}} 1/5','2/4 {{=}} 1/2','4/6 {{>}} 1/2','3/10 {{<}} 2/5','6/8 {{=}} 3/4'],2),
  F('C. Order from smallest to biggest.',['1/2, 1/8, 1/4 → {{1/8, 1/4, 1/2}}','3/6, 1/6, 5/6 → {{1/6, 3/6, 5/6}}'],1));
 mo(59,'Word Problems',
  WP('More problems.',['Zain cut a cake into 12 pieces and gave away 6. In simplest form he gave away {{1/2}} of the cake.','A jug holds 20 glasses of juice. 3/4 of it is drunk. {{15}} glasses are drunk.','Bilal ran 4/8 of a track. Sara ran 3/4 of it. {{Sara}} ran further.','A box has 18 eggs. 1/3 of them are brown. {{12}} eggs are not brown.']));
 mo(60,'Fraction Challenge',
  CH('True or false? Circle.',[['1/8 is bigger than 1/4.',1],['2/5 = 4/10',0],['To make equal fractions, add the same number to the top and bottom.',1]],TF),
  F('Fill in the missing numbers.',['{{3}}/4 = 9/12','2/{{5}} = 8/20','{{1}}/3 = 4/12','5/{{10}} = 1/2'],2));
 addPages(S,'Equivalent fractions',[
  pg('Fractions Warm-up ★','Start here if fractions are new. Fold a paper strip to help.','Name halves, quarters and thirds and see when two fractions are the same amount.',
   CN(['pizza'],'A fraction shows equal parts of a whole. 1/2 means 1 of 2 equal parts. 1/4 means 1 of 4 equal parts. Two fractions are equal when they cover the same amount.','Halves and quarters'),
   FR('A. Write the fraction that is shaded.',[[2,1,'circle'],[4,2,'circle'],[4,1,'rect'],[3,1,'rect']]),
   F('B. Fill in.',['2 halves make {{1}} whole.','4 quarters make {{1}} whole.','2 quarters are the same as 1 {{half}}.','1/2 of 10 = {{5}}','1/4 of 8 = {{2}}','1/2 of 20 = {{10}}'],2),
   CH('C. Do they show the same amount? Circle.',[['1/2 and 2/4',0],['1/2 and 1/4',1],['2/2 and 1 whole',0]],YN)),
  pg('Fractions Challenge ★★★','Think carefully. Show your thinking.','Reason about equivalent fractions: spot mistakes and solve puzzles.',
   CH('A. True or false? Circle.',[['5/10, 4/8 and 3/6 are all equal to 1/2.',0],['2/3 is smaller than 3/6.',1],['12/16 in its simplest form is 3/4.',0],['3/5 of 20 is 15.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 1/6 > 1/3. It is 1/6 {{<}} 1/3.','Sara says 3/4 = 4/5. It is 3/4 = {{6}}/8.','Zain says 8/12 in its simplest form is 4/6. It is {{2/3}}.'],1),
   WP('C. Puzzles.',['I am equal to 1/2. My denominator is 14. My numerator is {{7}}.','I am equal to 3/4. My numerator is 15. My denominator is {{20}}.','Mariam ate 2/8 of a pizza and Hamza ate 1/4. Together they ate {{1/2}} of the pizza.','Hira has 24 sweets. She gives 1/3 to Ali and 1/4 to Sara. She has {{10}} sweets left.'])),
  pg('Topic Test: Equivalent fractions (1)','Answer every question. Ask a grown-up to mark it out of 28.','Check naming, making and simplifying equivalent fractions.',
   SC(28,14,22),
   FR('1. Write the fraction that is shaded. (4 marks)',[[3,2,'circle'],[8,3,'rect'],[6,5,'circle'],[4,1,'rect']]),
   F('2. Make equivalent fractions. (6 marks)',['1/2 = {{3}}/6','1/3 = {{4}}/12','3/4 = {{9}}/12','2/5 = {{6}}/15','1/4 = {{5}}/20','2/3 = {{10}}/15'],2),
   F('3. Simplify. (6 marks)',['5/10 = {{1/2}}','4/12 = {{1/3}}','6/8 = {{3/4}}','9/12 = {{3/4}}','8/10 = {{4/5}}','3/9 = {{1/3}}'],2)),
  pg('Topic Test: Equivalent fractions (2)','Answer every question. Add up your marks from both pages.','Check comparing fractions, fractions of amounts and word problems.',
   F('4. Write >, < or =. (4 marks)',['2/5 {{<}} 4/5','1/4 {{>}} 1/6','3/6 {{=}} 1/2','5/8 {{<}} 3/4'],2),
   F('5. Find the amount. (4 marks)',['1/3 of 27 = {{9}}','3/4 of 20 = {{15}}','2/5 of 35 = {{14}}','5/6 of 12 = {{10}}'],2),
   WP('6. Word problems. (4 marks)',['A rope is 60 cm long. 2/3 of it is used. {{40}} cm is used.','Hamza read 6/12 of a book. Nida read 1/2 of the same book. They read {{the same}} amount.','There are 28 children. 1/4 of them bring lunch from home. {{21}} children do not.','A cake is cut into 8 slices and 6 are eaten. In simplest form, {{3/4}} of the cake is eaten.']),
   HOW),
  pg('Word Mat: Equivalent fractions','Keep this mat on the table while you work. Read the words together.','Know the fraction wall, equivalent fractions, simplest form and fractions of amounts.',
   FW([1,2,3,4,6,8]),
   TB([['1/2','2/4','3/6','4/8','5/10'],['1/3','2/6','3/9','4/12','5/15'],['1/4','2/8','3/12','4/16','5/20']],['Fraction','top and bottom × 2','× 3','× 4','× 5']),
   CN(['chocolate-bar','balance-scale'],'Equivalent fractions show the same amount. Multiply or divide the top and the bottom by the same number. Never add!','Remember'),
   NO('<b>Simplest form</b>: divide the top and bottom by the same number until only 1 divides both. 8/12 → 4/6 → 2/3.<br><b>Fraction of an amount</b>: divide by the bottom, then multiply by the top. 3/4 of 20 → 20 ÷ 4 = 5 → 5 × 3 = 15.'),
   NO('<b>Fraction words</b>: <b>numerator</b> · <b>denominator</b> · <b>equivalent</b> · <b>simplify</b> · <b>simplest form</b> · <b>fraction wall</b> · <b>half</b> · <b>third</b> · <b>quarter</b> · <b>whole</b>'),
   BK(['numerator','denominator','equivalent','simplify','simplest form','whole','half','quarter']))]);

 /* ---- Topic 14: Area and perimeter ---- */
 mo(61,'What Is Perimeter?',
  RS('B. Find the perimeter of each shape.',[['6 cm','2 cm','A'],['4 cm','4 cm','B',64,64],['8 cm','3 cm','C',120,50]]),
  F('',['A = {{16}} cm','B = {{16}} cm','C = {{22}} cm'],2),
  F('C. Fill in.',['A square with 10 cm sides has a perimeter of {{40}} cm.','A triangle with sides of 3 cm, 4 cm and 5 cm has a perimeter of {{12}} cm.'],1));
 mo(62,'Add the Sides',
  CN(['triangular-ruler','straight-ruler'],'A quick way for a rectangle: add one long side and one short side, then double it. A rectangle 7 cm by 3 cm: 7 + 3 = 10, and 10 × 2 = 20 cm.','Add and double'),
  RS('B. Find the perimeter.',[['9 cm','2 cm','A',120,40],['5 cm','5 cm','B',64,64],['12 m','6 m','C']]),
  F('',['A = {{22}} cm','B = {{20}} cm','C = {{36}} m'],2),
  WP('C. Think it through.',['A square table has sides of 2 m. Its perimeter is {{8}} m.','A rectangle is 15 cm by 5 cm. Its perimeter is {{40}} cm.']));
 mo(63,'What Is Area?',
  AR('B. Count the squares. Each square is 1 sq cm.',[[R(3,2),'A'],[R(4,3),'B'],['###/#../#..','C'],['####/####/##..','D']]),
  F('',['A = {{6}} sq cm','B = {{12}} sq cm','C = {{5}} sq cm','D = {{10}} sq cm'],2),
  CH('C. Which has the bigger area? Circle.',[['Bigger area:',['A','C'],0],['Bigger area:',['B','D'],0]]));
 mo(64,'Rows Times Columns',
  AR('B. Count the rows and columns. Then multiply.',[[R(5,2),'A'],[R(3,3),'B'],[R(6,4),'C']]),
  F('',['A: {{2}} rows of 5 = {{10}} sq cm','B: 3 rows of 3 = {{9}} sq cm','C: 4 rows of {{6}} = {{24}} sq cm'],1),
  WP('C. Think it through.',['A chessboard has 8 rows of 8 squares. It has {{64}} squares.','A wall has 9 rows of 7 tiles. It has {{63}} tiles.','A garden bed is 9 m by 4 m. Its area is {{36}} sq m.']));
 mo(65,'Area or Perimeter?',
  CN(['green-square','straight-ruler'],'Perimeter is the edge: fences, frames, borders, lace and running around. Area is the inside: carpets, tiles, paint, grass and covers. Perimeter is in cm or m. Area is in sq cm or sq m.','Edge or inside?'),
  CH('B. Area or perimeter? Circle.',[['a border around a notice board',1],['a carpet for the room',0],['lights around a window frame',1],['paint for a door',0],['grass for a cricket pitch',0],['a wall around a school',1]],AO));
 mo(66,'Real-Life Measuring',
  WP('B. Think it through.',['A cushion cover is 40 cm by 40 cm. Its area is {{1,600}} sq cm.','A playground is 60 m by 40 m. A fence around it is {{200}} m long.','A door is 2 m by 1 m. Abbu paints both sides. He paints {{4}} sq m.','A mat is 3 m by 2 m. Ammi sews lace around it. She needs {{10}} m of lace.']));
 mo(67,'Find the Missing Side',
  RS('B. Find the missing side.',[['? cm','4 cm','A: area 32 sq cm',120,48],['8 m','? m','B: perimeter 22 m',100,40],['? cm','? cm','C: square, area 49 sq cm',60,60]]),
  F('',['A: missing side = {{8}} cm','B: missing side = {{3}} m','C: each side = {{7}} cm'],1),
  F('C. More missing sides.',['Area 45 sq cm, width 5 cm. Length = {{9}} cm','Perimeter 30 cm, length 10 cm. Width = {{5}} cm','Square, area 64 sq m. Side = {{8}} m','Square, perimeter 48 cm. Side = {{12}} cm'],1));
 mo(68,'Same Area, Different Shape',
  AR('B. Each shape has an area of 12 sq cm.',[[R(12,1),'A'],[R(6,2),'B'],[R(4,3),'C']]),
  F('',['A: 12 cm by 1 cm, perimeter = {{26}} cm','B: 6 cm by 2 cm, perimeter = {{16}} cm','C: 4 cm by 3 cm, perimeter = {{14}} cm','The longest perimeter is shape {{A}}.'],1));
 mo(69,'Word Problems',
  WP('More problems.',['A square garden has sides of 9 m. Fencing costs Rs 200 a metre. The fence costs Rs {{7,200}}.','A room is 6 m by 5 m. One box of tiles covers 3 sq m. Abbu needs {{10}} boxes.','A photo is 15 cm by 10 cm. A frame goes around it. The frame is {{50}} cm long.']));
 mo(70,'Design a Garden',
  CN(['seedling','deciduous-tree'],"Here is Zara's plan. Her garden is 7 m long and 4 m wide. Area = 7 × 4 = 28 sq m. Perimeter = 7 + 4 + 7 + 4 = 22 m, so she needs 22 m of fence.",'An example plan'),
  F('Check her plan.',['If Zara makes the garden 8 m long instead, the area is {{32}} sq m.','The fence would then be {{24}} m long.'],1));
 addPages(S,'Area and perimeter',[
  pg('Area and Perimeter Warm-up ★','Start here if area and perimeter are new. Use squared paper to help.','Count squares for area and add the sides for perimeter.',
   CN(['green-square','straight-ruler'],'Perimeter is the distance around the edge of a shape: add all the sides. Area is the space inside a shape: count the squares.','Two ideas'),
   AR('A. Count the squares to find the area.',[[R(2,2),'A'],[R(3,1),'B'],[R(4,2),'C']]),
   F('',['A = {{4}} squares','B = {{3}} squares','C = {{8}} squares'],2),
   RS('B. Add the sides to find the perimeter.',[['3 cm','1 cm','D',96,32],['2 cm','2 cm','E',60,60]]),
   F('',['D: 3 + 1 + 3 + 1 = {{8}} cm','E: 2 + 2 + 2 + 2 = {{8}} cm'],1),
   CH('C. Area or perimeter? Circle.',[['a fence around a field',1],['a carpet on the floor',0],['a frame around a photo',1]],AO)),
  pg('Area and Perimeter Challenge ★★★','Think carefully. Show your thinking.','Reason about area and perimeter: spot mistakes, split shapes and solve puzzles.',
   CH('A. True or false? Circle.',[['A square with 4 cm sides has the same number for its area and its perimeter.',0],['Two rectangles with the same perimeter always have the same area.',1],['If you double the sides of a square, its area doubles too.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says a 6 cm by 4 cm rectangle has a perimeter of 24 cm. It is {{20}} cm.','Sara says a 7 m by 3 m room has an area of 20 sq m. It is {{21}} sq m.','Zain says area is measured in cm. It is measured in {{sq cm}}.'],1),
   AR('C. Find the area of this L shape. Split it into two rectangles.',[['###/###/######/######','L shape']]),
   F('',['Top part: 3 × 2 = {{6}} sq cm','Bottom part: 6 × 2 = {{12}} sq cm','Total area = {{18}} sq cm'],1)),
  pg('Topic Test: Area and perimeter (1)','Answer every question. Ask a grown-up to mark it out of 24.','Check finding perimeter and area.',
   SC(24,12,19),
   RS('1. Find the perimeter. (3 marks)',[['10 cm','3 cm','A',120,40],['6 m','6 m','B',64,64],['15 cm','5 cm','C',120,44]]),
   F('',['A = {{26}} cm','B = {{24}} m','C = {{40}} cm'],2),
   AR('2. Find the area. Each square is 1 sq cm. (3 marks)',[[R(5,3),'D'],[R(7,2),'E'],['####/####/##..','F']]),
   F('',['D = {{15}} sq cm','E = {{14}} sq cm','F = {{10}} sq cm'],2),
   F('3. Use length × width. (6 marks)',['3 cm by 9 cm = {{27}} sq cm','6 m by 7 m = {{42}} sq m','8 cm by 5 cm = {{40}} sq cm','10 m by 10 m = {{100}} sq m','4 cm by 12 cm = {{48}} sq cm','9 m by 6 m = {{54}} sq m'],2)),
  pg('Topic Test: Area and perimeter (2)','Answer every question. Add up your marks from both pages.','Check choosing area or perimeter, missing sides and word problems.',
   CH('4. Area or perimeter? Circle. (4 marks)',[['tiles for a kitchen floor',0],['a ribbon around a gift box lid',1],['paint for a wall',0],['a hedge around a park',1]],AO),
   F('5. Find the missing side. (4 marks)',['Area 28 sq cm, length 7 cm. Width = {{4}} cm','Square, perimeter 32 m. Side = {{8}} m','Perimeter 26 cm, length 9 cm. Width = {{4}} cm','Area 54 sq m, width 6 m. Length = {{9}} m'],1),
   WP('6. Word problems. (4 marks)',['A field is 40 m by 25 m. A fence around it is {{130}} m long.','A classroom floor is 9 m by 6 m. Its area is {{54}} sq m.','A rug is 4 m by 3 m. It costs Rs 500 a sq m. The rug costs Rs {{6,000}}.','A square card has 11 cm sides. Its perimeter is {{44}} cm.']),
   HOW),
  pg('Word Mat: Area and perimeter','Keep this mat on the table while you work. Read the words together.','Know what area and perimeter mean, how to find them and their units.',
   ROW('',[RS1(['8 cm','3 cm','Perimeter: 8 + 3 + 8 + 3 = 22 cm',128,48]),AR1([R(8,3),'Area: 8 × 3 = 24 sq cm'])]),
   TB([['Perimeter','the distance around the edge','add all the sides','cm, m'],['Area','the space inside','length × width','sq cm, sq m']],['Word','What it means','How to find it','Units']),
   CN(['green-square','straight-ruler'],'Square: perimeter = side × 4, area = side × side. Rectangle: perimeter = (length + width) × 2, area = length × width. Missing side: divide the area by the side you know.','Quick rules'),
   NO('<b>Area or perimeter?</b> Edge jobs (fence, frame, border, lace, running round) use perimeter. Inside jobs (carpet, tiles, paint, grass) use area.'),
   NO('<b>Words</b>: <b>perimeter</b> · <b>area</b> · <b>length</b> · <b>width</b> · <b>side</b> · <b>square centimetre (sq cm)</b> · <b>square metre (sq m)</b> · <b>rectangle</b> · <b>square</b>'),
   BK(['perimeter','area','length','width','side','sq cm','sq m','rectangle']))]);

 /* ---- Topic 15: Roman numerals ---- */
 mo(71,'Numbers from Rome',
  RC('B. Roman numerals on a clock. Write the time.',[[3,0,'A'],[9,0,'B'],[6,30,'C'],[11,0,'D']]),
  F('',["A: {{3}} o'clock","B: {{9}} o'clock","C: half past {{6}}","D: {{11}} o'clock"],2),
  F('C. Write the Roman numeral.',['1 = {{I}}','5 = {{V}}','10 = {{X}}','50 = {{L}}','100 = {{C}}','2 = {{II}}'],2));
 mo(72,'Adding Letters',
  CN(['classical-building','light-bulb'],'Read Roman numerals from left to right and add as you go. LXVII: L is 50, X is 10, V is 5, I is 1 and I is 1. 50 + 10 + 5 + 1 + 1 = 67.','Read and add'),
  F('B. Write as a Roman numeral.',['6 = {{VI}}','13 = {{XIII}}','21 = {{XXI}}','35 = {{XXXV}}','52 = {{LII}}','61 = {{LXI}}','75 = {{LXXV}}','120 = {{CXX}}'],2));
 mo(73,'Taking Away',
  CN(['scroll','thinking-face'],'Up to 100 there are four take-away pairs: IV = 4, IX = 9, XL = 40 and XC = 90. Look for a small letter just in front of a bigger one. 94 = 90 + 4 = XC + IV = XCIV.','The take-away pairs'),
  F('B. Write as a Roman numeral.',['24 = {{XXIV}}','29 = {{XXIX}}','39 = {{XXXIX}}','41 = {{XLI}}','49 = {{XLIX}}','94 = {{XCIV}}'],2),
  CH('C. Which one means the number? Circle.',[['4',['IV','VI'],0],['9',['XI','IX'],1],['40',['XL','LX'],0],['90',['CX','XC'],1]]));
 mo(74,'Roman Rules',
  F('More practice. Write it the Roman way.',['3 = {{III}}','8 = {{VIII}}','30 = {{XXX}}','80 = {{LXXX}}'],2),
  CH('True or false? Circle.',[['LL is a correct way to write 100.',1],['VIII means 8.',0],['IC is the right way to write 99.',1]],TF));
 mo(75,'Write in Roman Numerals',
  TB([['10','X','1','I'],['20','XX','2','II'],['30','XXX','3','III'],['40','XL','4','IV'],['50','L','5','V'],['60','LX','6','VI'],['70','LXX','7','VII'],['80','LXXX','8','VIII'],['90','XC','9','IX']],['Tens','Roman','Ones','Roman']),
  F('More numbers. Use the table.',['53 = {{LIII}}','77 = {{LXXVII}}','91 = {{XCI}}','38 = {{XXXVIII}}'],2));
 mo(76,'Roman Numerals Around Us',
  RC('More Roman clocks. Write the time.',[[2,0,'A'],[7,30,'B'],[10,0,'C'],[4,30,'D']]),
  F('',["A: {{2}} o'clock","B: half past {{7}}","C: {{10}} o'clock","D: half past {{4}}"],2),
  F('Write the Roman numeral for each hour.',['3 → {{III}}','8 → {{VIII}}','11 → {{XI}}','12 → {{XII}}'],2));
 mo(77,'Which Is Bigger?',
  F('Write >, < or =.',['XIV {{<}} XVI','XL {{=}} 40','LXX {{>}} LV','XCIX {{<}} C','XIX {{>}} XVIII','XXX {{<}} XXXV'],2),
  F('Order from smallest to biggest.',['X, V, L, I → {{I, V, X, L}}','XL, XC, L → {{XL, L, XC}}'],1),
  CH('Circle the biggest.',[['Biggest:',['XXV','XIX','XXI'],0],['Biggest:',['LX','XL','XC'],2],['Biggest:',['IX','XI','VIII'],1]]));
 mo(78,'Spot the Mistake',
  CH('Is it written correctly? Circle.',[['XXIX = 29',0],['VX = 5',1],['XLV = 45',0],['IIX = 8',1],['LXL = 90',1],['XCV = 95',0]],YN),
  F('Write it correctly.',['8 written as IIX should be {{VIII}}','90 written as LXL should be {{XC}}'],1));
 mo(79,'Word Problems',
  WP('More problems.',['A film comes in Part III. The next part is Part {{IV}}.','Sara is IX years old. Her brother is VI years older. He is {{15}}.','A clock face shows the numbers I to XII. The biggest is {{12}}.']));
 mo(80,'My Roman Numerals',
  F('Count in tens the Roman way.',['10 = {{X}}','20 = {{XX}}','30 = {{XXX}}','40 = {{XL}}','50 = {{L}}','60 = {{LX}}','70 = {{LXX}}','80 = {{LXXX}}','90 = {{XC}}','100 = {{C}}'],2),
  F('Write the next Roman numeral.',['XVIII, XIX, {{XX}}','XXXVIII, XXXIX, {{XL}}','LXXXVIII, LXXXIX, {{XC}}','XCVIII, XCIX, {{C}}'],2));
 addPages(S,'Roman numerals',[
  pg('Roman Numerals Warm-up ★','Start here if Roman numerals are new. Say each one aloud.','Read and write Roman numerals from 1 to 12.',
   CN(['mantelpiece-clock'],'The Romans used letters for numbers. I is 1, V is 5 and X is 10. II is 1 + 1 = 2. VI is 5 + 1 = 6. A small I in front of V or X takes 1 away: IV is 4 and IX is 9.','I, V and X'),
   TB([['I','II','III','IV','V','VI','VII','VIII','IX','X'],['1','2','3','4','5','6','7','8','9','10']]),
   F('A. Write the number.',['II = {{2}}','V = {{5}}','VII = {{7}}','X = {{10}}','III = {{3}}','VI = {{6}}'],2),
   F('B. Write the Roman numeral.',['1 = {{I}}','4 = {{IV}}','8 = {{VIII}}','9 = {{IX}}'],2),
   RC('C. Write the hour.',[[5,0,'A'],[12,0,'B']]),
   F('',["A: {{5}} o'clock","B: {{12}} o'clock"],2)),
  pg('Roman Numerals Challenge ★★★','Think carefully. Show your thinking.','Reason about Roman numerals: work out sums, spot mistakes and solve puzzles.',
   CH('A. True or false? Circle.',[['XC is bigger than LXXX.',0],['XLIX + I = L',0],['88 written as LXXXVIII has 4 letters.',1],['The Romans wrote zero as O.',1]],TF),
   F('B. Work it out. Write the answer in Roman numerals.',['X + V = {{XV}}','XX + IX = {{XXIX}}','L − X = {{XL}}','XXV + XXV = {{L}}','C − I = {{XCIX}}','XII × II = {{XXIV}}'],2),
   WP('C. Puzzles.',['I have three letters that are all the same. I am more than 20 and less than 100. I am {{XXX}}.','Use X, V and I once each to make the biggest number you can: {{XVI}}.','Hamza is XI. His grandfather is LXX. His grandfather is {{59}} years older.'])),
  pg('Topic Test: Roman numerals (1)','Answer every question. Ask a grown-up to mark it out of 33.','Check reading and writing Roman numerals to 100.',
   SC(33,17,26),
   F('1. Write the number. (8 marks)',['VIII = {{8}}','XIV = {{14}}','XIX = {{19}}','XXXVI = {{36}}','XLII = {{42}}','LXV = {{65}}','LXXXIX = {{89}}','XCVII = {{97}}'],2),
   F('2. Write in Roman numerals. (6 marks)',['7 = {{VII}}','16 = {{XVI}}','24 = {{XXIV}}','45 = {{XLV}}','70 = {{LXX}}','99 = {{XCIX}}'],2),
   F('3. What comes next? Write in Roman numerals. (4 marks)',['VIII, IX, {{X}}','XIII, XIV, {{XV}}','XXXVIII, XXXIX, {{XL}}','LXXXVIII, LXXXIX, {{XC}}'],2),
   CH('4. Circle the correct Roman numeral. (4 marks)',[['14',['XIV','XIIII'],0],['40',['XXXX','XL'],1],['90',['XC','LXXXX'],0],['9',['VIIII','IX'],1]])),
  pg('Topic Test: Roman numerals (2)','Answer every question. Add up your marks from both pages.','Check Roman clocks, comparing, fixing mistakes and word problems.',
   RC('5. Write the time. (2 marks)',[[8,0,'A'],[1,30,'B']]),
   F('',["A: {{8}} o'clock","B: half past {{1}}"],2),
   F('6. Write >, < or =. (4 marks)',['XV {{>}} XI','XL {{<}} LX','XC {{=}} 90','LIX {{<}} LXI'],2),
   F('7. Fix the mistake. (2 marks)',['4 written as IIII should be {{IV}}','40 written as XXXX should be {{XL}}'],1),
   WP('8. Word problems. (3 marks)',['A book has XXX pages of stories and XX pages of puzzles. It has {{50}} pages in all.','Ali is in Class III. In two years he will be in Class {{V}}.','A king ruled for XLV years. That is {{45}} years.']),
   HOW),
  pg('Word Mat: Roman numerals','Keep this mat on the table while you work. Read the words together.','Know the Roman numeral letters, the rules and the numbers to 100.',
   TB([['Letter','I','V','X','L','C'],['Number','1','5','10','50','100']]),
   TB([['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'],['1','2','3','4','5','6','7','8','9','10','11','12']]),
   TB([['X','XX','XXX','XL','L','LX','LXX','LXXX','XC','C'],['10','20','30','40','50','60','70','80','90','100']]),
   CN(['scroll','classical-building'],'Add when a letter is the same as or smaller than the one before it: VI = 6, XV = 15. Take away when a smaller letter comes just before a bigger one: IV = 4, IX = 9, XL = 40, XC = 90. Never write the same letter more than three times in a row.','The rules'),
   RC('',[[null,0,'Clock face']]),
   NO('<b>Roman numeral words</b>: <b>Roman numeral</b> · <b>Ancient Rome</b> · <b>letter</b> · <b>add</b> · <b>take away</b> · <b>tens</b> · <b>ones</b> · <b>clock face</b> · <b>chapter</b>'),
   BK(['I','V','X','L','C','IV','IX','XL','XC']))]);
});

/* ---- D37: Grade 3 English topics 1 to 4 (Kinds of nouns; Tenses; Subject and verb agreement; Comparing adjectives).
   Same method as the Grade 2 English batches (D33 to D36). Written at Grade 4 level. All passages written for the site. ---- */
DEPTH.push(({addPages})=>{const S='g3-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const FL=t=>t+L.slice(0,46-t.length);
 const NK=['common','proper','collective','abstract'];
 const TN=['present','continuous','past','future'];

 /* ---- Topic 1: Kinds of nouns ---- */
 mo(1,'Common, Proper or Collective?',
  CN(['books','round-pushpin'],'A <b>common noun</b> names any person, place or thing: girl, city. A <b>proper noun</b> is a special name and starts with a capital: Hina, Quetta. A <b>collective noun</b> names a group: a team, a crowd.','Kinds of nouns'),
  CH('B. What kind of noun is the underlined word? Circle.',[['The <u>crowd</u> cheered loudly.',2],['We flew to <u>Gilgit</u> in June.',1],['My <u>uncle</u> grows oranges.',0],['A <u>flock</u> of sheep crossed the road.',2],],['common','proper','collective']),
  F('C. Write a proper noun for each common noun.',['a city: {{Lahore}}','a river: {{Ravi}}','a month: {{March}}','a mountain: {{K2}}'],2));
 mo(2,'Collective Nouns',
  FP('B. Look at the picture. Write the collective noun.',[['ewe','a {{flock}} of sheep'],['lion','a {{pride}} of lions'],['books','a {{pile}} of books'],['honeybee','a {{swarm}} of bees']],2),
  BK(['fleet','band','crowd','team']),
  F('C. Use a collective noun from the box.',['A {{fleet}} of ships sailed into Karachi harbour.','The {{band}} played music at the wedding.','A {{crowd}} waited outside the stadium.','The cricket {{team}} has eleven players.'],1));
 mo(3,'Abstract Nouns',
  NO('<b>Abstract nouns</b> name feelings, ideas and qualities. You cannot see, touch, hear, smell or taste them: love, anger, truth, patience, sleep, fear.'),
  F('B. Underline the abstract noun. Write it.',['Hamza showed great courage in the race. {{courage}}','Her kindness made everyone smile. {{kindness}}','We felt joy when it rained. {{joy}}','Always tell the truth. {{truth}}'],1),
  WR('C. Write a sentence about a friend. Use an abstract noun.',[L]));
 addPages(S,'Kinds of nouns',[
  pg('Kinds of Nouns Warm-up ★','Start here if kinds of nouns are new. Say each word aloud first.','Tell common, proper and collective nouns apart with support.',
   CN(['house','round-pushpin','busts-in-silhouette'],'<b>common</b>: any thing (dog, city) · <b>proper</b>: a special name with a capital (Karachi) · <b>collective</b>: a group (team) · <b>abstract</b>: a feeling or idea (joy)','Four kinds of nouns'),
   CP('A. Look at the picture. Circle the kind of noun.',[['dog','dog',0],['mosque','Faisal Mosque',1],['busts-in-silhouette','crowd',2],['red-heart','love',3]],NK),
   CH('B. Circle the proper noun.',[['',['city','Multan'],1],['',['Sunday','day'],0],['',['river','Jhelum'],1]]),
   F('C. Add the capital letters.',['{{Q}}uetta','{{M}}onday','{{N}}anga {{P}}arbat'],3)),
  pg('Kinds of Nouns Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and explain all four kinds of nouns.',
   PA('A Day at Clifton Beach\nOn Saturday my family drove to Clifton Beach in Karachi. A crowd of people was already there. A herd of camels walked along the sand. My little sister squealed with delight when a wave touched her feet. Dada told us that patience is needed to build a good sandcastle.'),
   F('A. Find in the text.',['two proper nouns: {{Saturday}}, {{Karachi}}','three collective nouns: {{family}}, {{crowd}}, {{herd}}','two abstract nouns: {{delight}}, {{patience}}','two common nouns: {{sand}}, {{wave}}'],1),
   CH('B. True or false? Circle.',[['Every proper noun starts with a capital letter.',0],['"Happiness" is a common noun.',1],['Abstract nouns name things you can touch.',1]],TF),
   F('C. Spot the mistake. Write the sentence correctly.',['we visited lahore fort in april. → {{We visited Lahore Fort in April.}}','A flock of cows ate the grass. → {{A herd of cows ate the grass.}}'],1),
   F('D. Make the abstract noun.',['wise → {{wisdom}}','strong → {{strength}}','sad → {{sadness}}','proud → {{pride}}'],2)),
  pg('Topic Test: Kinds of Nouns (1)','A grown-up reads the instructions and marks the test out of 20.','Check common, proper and collective nouns.',
   SC(20,10,16),
   SO('1. Sort the nouns. (6 marks)',['common','proper','collective'],['teacher','Peshawar','herd','window','Ramzan','team'],[0,1,2,0,1,2]),
   F('2. Write the collective noun. (4 marks)',['a {{pride}} of lions','a {{swarm}} of bees','a {{school}} of fish','a {{bunch}} of keys'],2),
   NO('Tip: a proper noun is a special name, so it always starts with a capital letter.'),
   DR('Draw a group of animals. Write its collective noun under it.',150)),
  pg('Topic Test: Kinds of Nouns (2)','Add up your marks from both pages.','Check abstract nouns and using nouns in writing.',
   CH('3. Concrete or abstract? Circle. (4 marks)',[['honesty',1],['bottle',0],['fear',1],['garden',0]],['concrete','abstract']),
   F('4. Make the abstract noun. (4 marks)',['happy → {{happiness}}','free → {{freedom}}','friend → {{friendship}}','brave → {{bravery}}'],2),
   WR('5. Write a sentence with a proper noun and an abstract noun. (2 marks)',[L]),
   DR('Draw a picture of kindness. Write one sentence about it.',140),
   HOW),
  pg('Word Mat: Kinds of Nouns','Keep this mat on the table. Use it when you read and write.','Know the four kinds of nouns with examples.',
   TB([['common','any person, place or thing','boy, city, river'],['proper','a special name, starts with a capital','Hina, Lahore, Ravi'],['collective','a name for a group','team, crowd, herd'],['abstract','a feeling, idea or quality','joy, truth, courage']],['kind','meaning','examples']),
   TB([['a herd of','cows, goats, deer'],['a flock of','sheep, birds'],['a pride of','lions'],['a swarm of','bees'],['a school of','fish'],['a bunch of','grapes, keys, flowers'],['a fleet of','ships, buses']],['collective noun','for']),
   CN(['red-heart','light-bulb'],'kind → kindness · brave → bravery · free → freedom · wise → wisdom · child → childhood · friend → friendship','Making abstract nouns'),
   BK(['noun','common','proper','collective','abstract','capital']),
   WR('Write one noun of each kind.',[FL('common: '),FL('proper: ')]))]);

 /* ---- Topic 2: Tenses ---- */
 mo(4,'Simple Past',
  NO('Most verbs add <b>-ed</b> for the past: walk → walked. <b>Irregular</b> verbs change: go → went, eat → ate, run → ran, buy → bought.'),
  F('B. Write the past tense.',['eat → {{ate}}','run → {{ran}}','sing → {{sang}}','bring → {{brought}}','catch → {{caught}}','fly → {{flew}}'],3),
  CH('C. Circle the correct past tense.',[['Last week we ___ a kite.',['flew','flyed'],0],['Abbu ___ a new bag for me.',['buyed','bought'],1],['She ___ the answer.',['knew','knowed'],0],['The baby ___ all night.',['slept','sleeped'],0]]));
 mo(5,'Present Continuous',
  F('B. Write the -ing word. Watch the spelling.',['run → {{running}}','make → {{making}}','swim → {{swimming}}','write → {{writing}}','sit → {{sitting}}','smile → {{smiling}}'],3),
  FP('C. What is happening? Finish the sentence.',[['person-running','He {{is running}} fast.'],['writing-hand','She {{is writing}} a letter.'],['bird','The birds {{are flying}}.'],['yawning-face','The baby {{is yawning}}.']],2),
  WR('D. What are people in your home doing right now? Write two sentences.',[L,L]));
 mo(6,'Which Tense?',
  F('B. Change the sentence to the tense shown.',['I play hockey. (past) {{I played hockey.}}','She walks to school. (future) {{She will walk to school.}}','We ate lunch. (continuous) {{We are eating lunch.}}'],1));
 addPages(S,'Tenses',[
  pg('Tenses Warm-up ★','Start here if tenses are new. Look for the time clue in each sentence.','Use past, present and future with support.',
   CN(['spiral-calendar','alarm-clock'],'<b>Yesterday</b> (past): I played. · <b>Every day</b> (present): I play. · <b>Now</b> (continuous): I am playing. · <b>Tomorrow</b> (future): I will play.','When does it happen?'),
   CH('A. Find the time clue. When does it happen? Circle.',[['Yesterday I cooked rice.',2],['Tomorrow I will cook rice.',3],['I cook rice every Sunday.',0],['Look! I am cooking rice.',1]],TN),
   MA('B. Match the verb to its past tense.',['go','see','eat'],['went','saw','ate']),
   F('C. Finish with will.',['Tomorrow I {{will}} visit Nani.','Next week we {{will}} have a test.'],1)),
  pg('Tenses Challenge ★★★','Read each question on your own first. A grown-up can help.','Use tenses correctly in a text and fix tense mistakes.',
   PA('The Science Fair\nLast month our school held a science fair. Saad built a model of a windmill. Right now he is writing a report about it. Next year he will make a solar oven. His teacher says he works very hard.'),
   F('A. Find a verb in each tense.',['past: {{held}}','present continuous: {{is writing}}','future: {{will make}}','simple present: {{works}}'],2),
   F('B. Spot the mistake. Write the sentence correctly.',['Yesterday I goed to the park. → {{Yesterday I went to the park.}}','Tomorrow we visited the zoo. → {{Tomorrow we will visit the zoo.}}','Look! The cat is climb the tree. → {{Look! The cat is climbing the tree.}}'],1),
   CH('C. True or false? Circle.',[['"Will" shows the future.',0],['"Swimed" is the correct past of swim.',1],['"Every day" is a clue for the present tense.',0]],TF),
   WR('D. Write two sentences about cricket: one past and one future.',[L,L])),
  pg('Topic Test: Tenses (1)','A grown-up reads the instructions and marks the test out of 20.','Check irregular past verbs and the present continuous.',
   SC(20,10,16),
   F('1. Write the past tense. (6 marks)',['go → {{went}}','see → {{saw}}','write → {{wrote}}','buy → {{bought}}','take → {{took}}','swim → {{swam}}'],3),
   F('2. Write the present continuous. (4 marks)',['Look! The baby {{is sleeping}}. (sleep)','We {{are waiting}} for Abbu. (wait)','I {{am drawing}} a map. (draw)','The boys {{are running}} home. (run)'],1),
   NO('Tip: for something happening now, use am, is or are with an -ing verb.'),
   DR('Draw someone in your family doing something right now. Write an -ing sentence about it.',170)),
  pg('Topic Test: Tenses (2)','Add up your marks from both pages.','Check naming and changing tenses.',
   CH('3. Which tense? Circle. (4 marks)',[['She will bake a cake.',3],['He reads every night.',0],['They are playing outside.',1],['We visited Murree.',2]],TN),
   F('4. Change to the past tense. (4 marks)',['I eat a mango. → {{I ate a mango.}}','She sings a song. → {{She sang a song.}}'],1),
   WR('5. Write one sentence about tomorrow. (2 marks)',[L]),
   DR('Draw what you did last weekend. Write a past tense sentence.',80),
   HOW),
  pg('Word Mat: Tenses','Keep this mat on the table. Use it when you write.','Know the four tenses, time clues and tricky past verbs.',
   TB([['simple present','every day, always','I play.'],['present continuous','now, look!, listen!','I am playing.'],['simple past','yesterday, last week','I played.'],['simple future','tomorrow, next year','I will play.']],['tense','time clues','example']),
   TB([['go','went','see','saw'],['eat','ate','write','wrote'],['buy','bought','bring','brought'],['run','ran','swim','swam'],['take','took','think','thought']],['now','past','now','past']),
   CN(['writing-hand','pencil'],'run → running · sit → sitting · make → making · write → writing · play → playing','-ing spelling'),
   BK(['tense','past','present','future','verb','irregular']),
   WR('Write one sentence about yesterday.',[L]))]);

 /* ---- Topic 3: Subject and verb agreement ---- */
 mo(7,'Is, Are, Was, Were',
  NO('One (singular): <b>is</b> now, <b>was</b> in the past. Many (plural): <b>are</b> now, <b>were</b> in the past. With <b>I</b>: am, was. With <b>you</b>: are, were.'),
  CH('B. Circle the right word.',[['The mangoes ___ ripe now.',['is','are'],1],['I ___ tired last night.',['was','were'],0],['You ___ my best friend.',['is','are'],1],['The children ___ in the garden yesterday.',['was','were'],1],['My bag ___ very heavy today.',['is','are'],0],['Dada and Dadi ___ at home last week.',['was','were'],1]]),
  F('C. Write is, are, was or were.',['There {{are}} thirty children in my class.','Last year the river {{was}} full of water.','The shops {{were}} closed on Eid.','My sister {{is}} eight years old.'],1));
 mo(8,'Has or Have, Do or Does',
  NO('He, she, it or one name: <b>has</b>, <b>does</b>. I, you, we, they or many: <b>have</b>, <b>do</b>.'),
  F('B. Write has or have.',['I {{have}} a red bicycle.','The cat {{has}} green eyes.','We {{have}} maths on Monday.','Saad {{has}} a cold today.'],2),
  F('C. Write do or does.',['{{Does}} Abbu drink tea?','{{Do}} you like cricket?','She {{does}} her homework at six.','They {{do}} not live in Lahore.'],2),
  WR('D. Write a question with does.',[L]));
 mo(9,'Adding -s or -es',
  NO('With he, she or it, add <b>-s</b>: runs. After s, sh, ch, x or o add <b>-es</b>: washes, goes. Consonant + y: change y to <b>-ies</b>: cry → cries.'),
  SO('B. Sort the verbs by their ending with he or she.',['-s','-es','-ies'],['play','wash','carry','sing','mix','study','jump','go','fly'],[0,1,2,0,1,2,0,1,2]),
  CH('C. Circle the right verb.',[['The baby ___ at night.',['cry','cries'],1],['My friends ___ to school by bus.',['go','goes'],0],['Ammi ___ the clothes on Sunday.',['wash','washes'],1],['The dogs ___ loudly.',['bark','barks'],0]]));
 addPages(S,'Subject and verb agreement',[
  pg('Agreement Warm-up ★','Start here if agreement is new. Ask: one or many?','Match verbs to one or many with support.',
   CN(['bust-in-silhouette','busts-in-silhouette'],'<b>One</b>: The boy runs. The boy is happy. The boy has a ball.<br><b>Many</b>: The boys run. The boys are happy. The boys have a ball.','One or many?'),
   CP('A. Look at the picture. One or many? Circle.',[['cat','The cat ___ milk.',0],['grapes','The grapes ___ sweet.',1],['dog','The dog ___ a bone.',0],['busts-in-silhouette','The men ___ here.',1]],['one','many']),
   CH('B. Circle the right word.',[['The bird ___ singing.',['is','are'],0],['The birds ___ singing.',['is','are'],1],['Bilal ___ a pet.',['has','have'],0],['We ___ a pet.',['has','have'],1]]),
   F('C. Add -s.',['He {{runs}}. (run)','She {{eats}}. (eat)','It {{jumps}}. (jump)'],3)),
  pg('Agreement Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and fix agreement mistakes and explain the rule.',
   PA('Our Street\nThere is a small bakery at the end of our street. The baker wakes up at four every morning. His two sons helps him. They carries the trays to the shop. The bread smell wonderful, and the customers is always happy.'),
   F('A. The text has four mistakes. Write each one correctly.',['helps → {{help}}','carries → {{carry}}','smell → {{smells}}','is → {{are}}'],2),
   CH('B. True or false? Circle.',[['"The team are" and "the team is" can both be heard, but we use "is" for one team.',0],['We say "I has a book."',1],['"Everyone" takes a singular verb: everyone is here.',0]],TF),
   F('C. Find the subject, then write the verb.',['The box of pencils {{is}} on the desk. (is / are)','The girls in my class {{play}} netball. (play / plays)','Each child {{has}} a book. (has / have)'],1),
   WR('D. Explain: why do we say "she watches" and not "she watchs"?',[L])),
  pg('Topic Test: Agreement (1)','A grown-up reads the instructions and marks the test out of 20.','Check is, are, was, were, has and have.',
   SC(20,10,16),
   F('1. Write is, are, was or were. (6 marks)',['The sky {{is}} blue today.','The roads {{were}} wet last night.','I {{was}} late yesterday.','You {{are}} very kind.','The flowers {{are}} lovely now.','The match {{was}} exciting last week.'],1),
   CH('2. Circle has or have. (4 marks)',[['My aunt ___ three cats.',['has','have'],0],['They ___ a big garden.',['has','have'],1],['I ___ a new pencil box.',['has','have'],1],['The tree ___ many leaves.',['has','have'],0]]),
   NO('Tip: find the subject first. One thing takes is, was and has. Many things take are, were and have.'),
   DR('Draw your classroom. Write one sentence with was and one with were.',120)),
  pg('Topic Test: Agreement (2)','Add up your marks from both pages.','Check -s and -es endings and fixing mistakes.',
   F('3. Write the verb with he or she. (4 marks)',['catch → she {{catches}}','try → he {{tries}}','fix → she {{fixes}}','sing → he {{sings}}'],2),
   F('4. Fix the mistake. (4 marks)',['The boys is late. → {{The boys are late.}}','She have a doll. → {{She has a doll.}}'],1),
   NO('Remember: he, she and it verbs end in -s, -es or -ies: plays, watches, flies.'),
   WR('5. Write a sentence about your best friend. Use has. (2 marks)',[L]),
   DR('Draw your family. Write one sentence with are.',175),
   HOW),
  pg('Word Mat: Subject and Verb Agreement','Keep this mat on the table. Use it when you write.','Know which verbs go with one and with many.',
   TB([['I','am','was','have','do'],['he, she, it, one name','is','was','has','does'],['we, you, they, many','are','were','have','do']],['subject','now','past','have','do']),
   CN(['writing-hand','magnifying-glass-tilted-left'],'Add <b>-s</b>: runs, plays · after s, sh, ch, x, o add <b>-es</b>: misses, washes, catches, fixes, goes · consonant + y → <b>-ies</b>: cries, flies','He, she, it verbs'),
   NO('<b>Find the subject first.</b> Who or what is doing the action? One or many? Then choose the verb.'),
   TB([['The dog barks.','The dogs bark.'],['The girl is happy.','The girls are happy.'],['He has a kite.','They have kites.'],['She does her work.','They do their work.']],['one','many']),
   BK(['subject','verb','singular','plural','agree']),
   WR('Write one sentence with is and one with are.',[L,L]))]);

 /* ---- Topic 4: Comparing adjectives ---- */
 mo(10,'-er and -est',
  CN(['mountain','trophy'],'Use <b>-er</b> to compare two things: Lahore is bigger than Sialkot.<br>Use <b>-est</b> for three or more: Karachi is the biggest city in Pakistan.','Comparing'),
  NO('<b>Spelling rules</b>: big → bigger (double the last letter after a short vowel) · happy → happier (y → i) · nice → nicer (just add -r)'),
  CH('B. Circle the right word.',[['A cheetah is ___ than a horse.',['faster','fastest'],0],['This is the ___ day of the year.',['hotter','hottest'],1],['My bag is ___ than yours.',['heavier','heaviest'],0],['K2 is the ___ mountain in Pakistan.',['higher','highest'],1],['A mouse is ___ than a cat.',['smaller','smallest'],0],['Who is the ___ in your family?',['taller','tallest'],1]]),
  F('C. Write both forms.',['thin → {{thinner}} → {{thinnest}}','easy → {{easier}} → {{easiest}}','wide → {{wider}} → {{widest}}','loud → {{louder}} → {{loudest}}'],2));
 mo(11,'More and Most',
  NO('Long adjectives (three or more beats) use <b>more</b> and <b>most</b>: beautiful, more beautiful, most beautiful. Never use both: not "more taller".'),
  F('B. Write more or most.',['This puzzle is {{more}} difficult than that one.','She is the {{most}} helpful girl in our class.','Cricket is {{more}} popular than hockey here.','That was the {{most}} exciting match ever.'],1),
  SO('C. Which way do they compare?',['-er and -est','more and most'],['strong','dangerous','cold','famous','quick','wonderful'],[0,1,0,1,0,1]));
 mo(12,'Good, Better, Best',
  TB([['good','better','best'],['bad','worse','worst'],['many','more','most'],['little','less','least'],['far','farther','farthest']],['one','two','three or more']),
  CH('B. Circle the right word.',[['My handwriting is ___ than last year.',['gooder','better'],1],['That was the ___ cold I have had.',['worst','baddest'],0],['I have ___ sweets than you.',['less','least'],0]]),
  WR('C. Write a sentence with best.',[L]));
 addPages(S,'Comparing adjectives',[
  pg('Comparing Warm-up ★','Start here if comparing is new. Line up three things and compare them.','Use -er and -est with support.',
   CN(['ant','dog','elephant'],'An ant is <b>small</b>. A dog is <b>bigger</b>. An elephant is the <b>biggest</b>.','Big, bigger, biggest'),
   F('A. Add -er and -est.',['tall → {{taller}} → {{tallest}}','long → {{longer}} → {{longest}}','fast → {{faster}} → {{fastest}}','old → {{older}} → {{oldest}}'],2),
   CP('B. Look at the picture. Circle the right word.',[['turtle','A turtle is ___ than a horse.',0],['rocket','A rocket is the ___.',1]],['slower','fastest']),
   CH('C. Two things or more than two? Circle.',[['Ali is taller than Saad.',['two','more than two'],0],['Hina is the tallest in the class.',['two','more than two'],1],['Tea is hotter than milk.',['two','more than two'],0]]),
   MA('D. Match.',['good','bad','many'],['better','worse','more'])),
  pg('Comparing Challenge ★★★','Read each question on your own first. A grown-up can help.','Read facts, compare carefully and fix comparing mistakes.',
   TB([['Ravi','720 km'],['Jhelum','725 km'],['Chenab','960 km'],['Indus','3,180 km']],['river','length (about)']),
   F('A. Use the table.',['The Chenab is {{longer}} than the Ravi.','The {{Indus}} is the longest river.','The {{Ravi}} is the shortest river in the table.','The Jhelum is a little {{longer}} than the Ravi.'],1),
   F('B. Spot the mistake. Write it correctly.',['This is the more tallest tree. → {{This is the tallest tree.}}','My kite is gooder than yours. → {{My kite is better than yours.}}','She is the most fastest runner. → {{She is the fastest runner.}}'],1),
   CH('C. True or false? Circle.',[['We use -est to compare two things.',1],['"Beautiful" uses more and most.',0],['The superlative of bad is worst.',0]],TF),
   WR('D. Compare two animals in one sentence.',[L])),
  pg('Topic Test: Comparing Adjectives (1)','A grown-up reads the instructions and marks the test out of 20.','Check -er, -est, more and most.',
   SC(20,10,16),
   F('1. Fill in the missing words. (6 marks)',['big → {{bigger}} → biggest','happy → happier → {{happiest}}','hot → {{hotter}} → hottest','wet → wetter → {{wettest}}','funny → {{funnier}} → funniest','safe → safer → {{safest}}'],2),
   CH('2. Circle the right words. (4 marks)',[['This story is ___ than that one.',['more interesting','interestinger'],0],['She is the ___ person I know.',['most careful','carefullest'],0],['Today is ___ than yesterday.',['colder','more colder'],0],['It is the ___ painting here.',['most beautiful','beautifullest'],0]]),
   NO('Tip: use -er or more to compare two things. Use -est or most for three or more.'),
   DR('Draw three pencils: long, longer and longest. Label them.',150)),
  pg('Topic Test: Comparing Adjectives (2)','Add up your marks from both pages.','Check irregular comparisons and writing.',
   F('3. Write the missing word. (4 marks)',['good → better → {{best}}','bad → {{worse}} → worst','many → {{more}} → most','little → less → {{least}}'],2),
   F('4. Fix the mistake. (4 marks)',['He is more taller than me. → {{He is taller than me.}}','This is the baddest day. → {{This is the worst day.}}'],1),
   NO('Remember: never use more and -er together. Say taller, not more taller.'),
   WR('5. Compare two cities in Pakistan. (2 marks)',[L]),
   DR('Draw three things from small to biggest. Label them.',175),
   HOW),
  pg('Word Mat: Comparing Adjectives','Keep this mat on the table. Use it when you write.','Know how to compare with -er, -est, more, most and irregular words.',
   TB([['short words','-er, -est','fast, faster, fastest'],['short vowel + one consonant','double it','big, bigger, biggest'],['ending in y','y → i','happy, happier, happiest'],['ending in e','add -r, -st','nice, nicer, nicest'],['long words','more, most','careful, more careful, most careful']],['rule','what to do','example']),
   TB([['good','better','best'],['bad','worse','worst'],['many','more','most'],['little','less','least']],['adjective','two','three or more']),
   NO('<b>Two things</b>: -er or more ... than. <b>Three or more</b>: the -est or the most. Never use both together.'),
   BK(['adjective','compare','comparative','superlative','than']),
   WR('Write a sentence about the tallest person you know.',[L,L]))]);
});

/* ---- D38: Grade 3 English topics 5 to 8 (Prepositions and conjunctions; Apostrophes and commas; Direct speech; Synonyms, antonyms and homophones).
   Same method as D37. Written at Grade 4 level. All passages written for the site. ---- */
DEPTH.push(({addPages})=>{const S='g3-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const CJ=['and','but','because','so'];

 /* ---- Topic 5: Prepositions and conjunctions ---- */
 mo(13,'Prepositions',
  NO('A <b>preposition</b> shows <b>where</b> something is (in, on, under, behind, between, across) or <b>when</b> something happens (at, on, in, before, after, during).'),
  SO('B. Which time preposition goes with each word?',['at','on','in'],["six o'clock",'Monday','July','night','Friday','winter'],[0,1,2,0,1,2]),
  CH('C. Circle the right preposition.',[['The cat jumped ___ the wall.',['over','at'],0],['We walked ___ the bridge to the other side.',['on','across'],1],['The plane flew ___ the clouds.',['above','in'],0],['We wash our hands ___ every meal.',['before','between'],0]]));
 mo(14,'Joining Words',
  CN(['link'],'<b>and</b> adds · <b>but</b> shows a difference · <b>because</b> gives a reason · <b>so</b> a result · <b>or</b> a choice · <b>when</b> tells the time · <b>if</b> sets a condition','Conjunctions'),
  F('B. Write or, when or if.',['Would you like tea {{or}} juice?','We will go out {{if}} the rain stops.','I was asleep {{when}} the phone rang.'],2),
  MA('C. Match the two halves.',['I wore my coat','The shop was closed,','We can play outside'],['because it was cold.','so we went home.','when the rain stops.']));
 mo(15,'Join the Sentences',
  NO('Tip: when you join two sentences, take out the first full stop and the capital letter of the second sentence, unless it is I or a name.'),
  CH('B. Which joined sentence is correct? Circle.',[['',['I was thirsty, so I drank some water.','I was thirsty. so I drank some water.'],0],['',['Hamza ran fast but. He lost the race.','Hamza ran fast, but he lost the race.'],1],['',['We stayed home because it was snowing.','We stayed home because. It was snowing.'],0]]),
  F('C. Finish each sentence your own way.',['I like summer because {{the days are long}}.','The bus was late, so {{we waited}}.','I wanted to go out, but {{it was raining}}.'],1));
 addPages(S,'Prepositions and conjunctions',[
  pg('Prepositions and Conjunctions Warm-up ★','Start here if these words are new. Act out the place words with a toy.','Use place prepositions and and, but, so with support.',
   CN(['package','cat'],'The cat is <b>in</b> the box. · The cat is <b>on</b> the box. · The cat is <b>under</b> the box. · The cat is <b>behind</b> the box. · The cat is <b>next to</b> the box.','Where is the cat?'),
   BK(['in','on','under','behind','next to']),
   F('A. Look around your room. Use a word from the box.',['My bed is {{next to}} the window.','My shoes are {{under}} the bed.','The books are {{on}} the shelf.','The clothes are {{in}} the cupboard.'],1),
   CH('B. Circle the joining word.',[['I like rice ___ daal.',['and','but'],0],['It was sunny, ___ it was cold.',['and','but'],1],['I was tired, ___ I went to bed.',['so','but'],0],['I can sing ___ dance.',['and','so'],0]]),
   MA('C. Match the time words.',['at','on','in'],['eight o\'clock','Sunday','March'])),
  pg('Prepositions and Conjunctions Challenge ★★★','Read each question on your own first. A grown-up can help.','Use prepositions and conjunctions in a text and fix mistakes.',
   PA('A Trip to Lahore Fort\nOn Sunday we drove to Lahore Fort. We parked between a bus and a rickshaw. We walked through a huge gate and climbed up the old steps. It was hot, so Abbu bought us cold drinks. I wanted to stay longer, but the fort closes at five o\'clock.'),
   F('A. Find in the text.',['three place prepositions: {{between}}, {{through}}, {{up}}','two time prepositions: {{on}}, {{at}}','two conjunctions: {{so}}, {{but}}'],1),
   F('B. Spot the mistake. Write it correctly.',['My birthday is on June. → {{My birthday is in June.}}','We go to school in Monday. → {{We go to school on Monday.}}','I was hungry because I ate a roti. → {{I was hungry, so I ate a roti.}}'],1),
   CH('C. True or false? Circle.',[['"Because" gives a reason.',0],['We say "at Sunday".',1],['"So" tells us what happened as a result.',0]],TF)),
  pg('Topic Test: Prepositions and Conjunctions (1)','A grown-up reads the instructions and marks the test out of 20.','Check prepositions of place and time.',
   SC(20,10,16),
   F('1. Write at, on or in. (6 marks)',['{{at}} half past three','{{on}} Tuesday','{{in}} December','{{in}} the morning','{{at}} night','{{on}} 23 March'],3),
   CH('2. Circle the right preposition. (4 marks)',[['The bird flew ___ the window.',['through','at'],0],['The ball is ___ the sofa.',['under','during'],0],['I fell asleep ___ the film.',['during','between'],0],['The school is ___ the park and the mosque.',['among','between'],1]]),
   NO('Tip: at for clock times, on for days and dates, in for months, years and seasons.'),
   DR('Draw a cat and a box. Write a sentence that says where the cat is.',160)),
  pg('Topic Test: Prepositions and Conjunctions (2)','Add up your marks from both pages.','Check conjunctions and joining sentences.',
   CH('3. Circle the best joining word. (4 marks)',[['I closed the window ___ it was windy.',2],['She was tired, ___ she kept walking.',1],['It started to rain, ___ we went inside.',3],['Ali ___ Hamza play cricket.',0]],CJ),
   F('4. Join the two sentences. (4 marks)',['The road was icy. We drove slowly. (so) → {{The road was icy, so we drove slowly.}}','I ate my lunch. I was hungry. (because) → {{I ate my lunch because I was hungry.}}'],1),
   WR('5. Write a sentence with but. (2 marks)',[L]),
   DR('Draw your school bag. Write what is in it and what is on it.',110),
   HOW),
  pg('Word Mat: Prepositions and Conjunctions','Keep this mat on the table. Use it when you write.','Know place and time prepositions and the main conjunctions.',
   TB([['in, on, under, behind','in front of, next to','between, among, above'],['across, through, over','into, out of, along','near, below, beside']],['place','place','place']),
   TB([['at','clock times, noon, night','at seven o\'clock'],['on','days and dates','on Monday, on 14 August'],['in','months, years, seasons, parts of the day','in May, in 2027, in winter'],['before, after, during','order of events','after school']],['time word','used for','example']),
   TB([['and','adds an idea'],['but, although','shows a difference'],['because','gives a reason'],['so','gives a result'],['or','gives a choice'],['when, if, until','tells when or what must happen']],['conjunction','job']),
   BK(['preposition','place','time','conjunction','join','reason']),
   WR('Write a sentence with a preposition and a conjunction.',[L]))]);

 /* ---- Topic 6: Apostrophes and commas ---- */
 mo(16,'Short Forms',
  CN(['scissors','pencil'],"An <b>apostrophe</b> ( ' ) takes the place of the missing letters: do not → don't, I have → I've, she will → she'll, will not → won't.",'Short forms'),
  F('B. Write the long form.',["isn't → {{is not}}","you're → {{you are}}","he's → {{he is}}","won't → {{will not}}","I've → {{I have}}","shouldn't → {{should not}}"],2),
  CH('C. Circle the correct short form.',[['did not',["did'nt","didn't"],1],['were not',["were'nt","weren't"],1],['she will',["she'll","shel'l"],0],['could not',["couldn't","could'nt"],0]]),
  F('D. Rewrite with short forms.',["I do not know. → {{I don't know.}}","We are late. → {{We're late.}}","It is not cold. → {{It isn't cold.}}"],1));
 mo(17,'Belonging',
  NO("One owner: add <b>'s</b> (the girl's bag). Many owners ending in s: add only <b>'</b> (the girls' bags). Many owners not ending in s: add <b>'s</b> (the children's toys)."),
  F('B. Write it with an apostrophe.',["the bat of Hamza → {{Hamza's bat}}","the nest of the bird → {{the bird's nest}}","the room of the boys → {{the boys' room}}","the books of the children → {{the children's books}}"],1),
  CH('C. One owner or many? Circle.',[["the dog's bone",0],["the dogs' bones",1],["the teachers' room",1],["my sister's dress",0]],['one owner','many owners']));
 mo(18,'Commas in Lists',
  F('B. Add the missing commas. Write the list.',['We need eggs milk bread and butter. → {{eggs, milk, bread and butter}}','Pakistan has mountains rivers deserts and beaches. → {{mountains, rivers, deserts and beaches}}','I packed a pencil a ruler and a rubber. → {{a pencil, a ruler and a rubber}}'],1),
  WR('C. Write a list sentence about your lunch box. Use commas and the word and.',[L]),
  NO('Commas go after <b>yes</b>, <b>no</b> and a name you speak to: Yes, I can. Sara, come here.'),
  F('D. Add the comma.',['Yes{{,}} I am ready.','Ali{{,}} please sit down.',],2));
 addPages(S,'Apostrophes and commas',[
  pg('Apostrophes and Commas Warm-up ★','Start here if apostrophes are new. Count the missing letters together.','Use apostrophes and list commas with support.',
   CN(['scissors','pencil'],"<b>is not</b> → isn't (the o is cut out) · <b>I am</b> → I'm (the a is cut out) · <b>Ali's bag</b> → the bag belongs to Ali",'Two jobs for an apostrophe'),
   MA('A. Match the long form to the short form.',['do not','I am','it is','can not'],["don't","I'm","it's","can't"]),
   CH('B. Short form or belonging? Circle.',[["Bilal's kite",1],["We're here.",0],["the cat's tail",1],["I'll help.",0]],['short form','belonging']),
   F('C. Put the commas in.',['red{{,}} blue{{,}} green and yellow','Monday{{,}} Tuesday and Wednesday'],1),
   F('D. Add the apostrophe.',["Saras doll → {{Sara's}} doll","dont → {{don't}}"],1)),
  pg('Apostrophes and Commas Challenge ★★★','Read each question on your own first. A grown-up can help.','Use apostrophes and commas correctly and fix mistakes.',
   PA("Packing for Murree\nIts snowing in Murree, so were packing warm clothes. Ammis bag has coats scarves gloves and hats. My brothers' boots are too small now. \"We'll buy new ones there,\" said Abbu."),
   F('A. The text has four mistakes. Write each one correctly.',["Its → {{It's}}","were → {{we're}}","Ammis → {{Ammi's}}","coats scarves gloves → {{coats, scarves, gloves}}"],2),
   CH('B. True or false? Circle.',[["\"Its\" with no apostrophe means belonging to it.",0],["\"The boys' room\" means the room of one boy.",1],["Won't is the short form of will not.",0]],TF),
   F('C. its or it\'s? Write.',["{{It's}} time for bed.","The dog wagged {{its}} tail.","{{It's}} a lovely day."],1),
   WR('D. Write a sentence with a short form and a list of three things.',[L])),
  pg('Topic Test: Apostrophes and Commas (1)','A grown-up reads the instructions and marks the test out of 20.','Check short forms with apostrophes.',
   SC(20,10,16),
   F('1. Write the short form. (6 marks)',["we are → {{we're}}","has not → {{hasn't}}","I will → {{I'll}}","they have → {{they've}}","is not → {{isn't}}","will not → {{won't}}"],3),
   F('2. Write the long form. (4 marks)',["can't → {{can not}}","she's → {{she is}}","we'll → {{we will}}","didn't → {{did not}}"],2),
   NO('Tip: the apostrophe goes exactly where the letters were taken out.'),
   DR('Draw a speech bubble. Write a sentence with two short forms in it.',160)),
  pg('Topic Test: Apostrophes and Commas (2)','Add up your marks from both pages.','Check apostrophes for belonging and commas.',
   F('3. Write it with an apostrophe. (4 marks)',["the tail of the horse → {{the horse's tail}}","the pen of the teacher → {{the teacher's pen}}","the toys of the babies → {{the babies' toys}}","the shoes of the men → {{the men's shoes}}"],1),
   F('4. Add the missing commas. (4 marks)',['I can see a cow{{,}} a goat{{,}} a hen and a duck.','Yes{{,}} I would like some tea. Hina{{,}} please pass the milk.'],1),
   WR('5. Write a list of four fruits in a sentence. (2 marks)',[L]),
   DR("Draw something that belongs to a friend. Write: This is ____'s ____.",110),
   HOW),
  pg('Word Mat: Apostrophes and Commas','Keep this mat on the table. Use it when you write.','Know short forms, belonging and comma rules.',
   TB([["do not","don't","I am","I'm"],["is not","isn't","you are","you're"],["can not","can't","it is","it's"],["will not","won't","we will","we'll"],["did not","didn't","I have","I've"]],['long','short','long','short']),
   TB([["one owner","add 's","the girl's bag"],["many owners ending in s","add '","the girls' bags"],["many owners, no s","add 's","the children's toys"]],['owner','rule','example']),
   CN(['pencil','memo'],"<b>its</b> = belonging to it (the cat licked its paw) · <b>it's</b> = it is (it's raining)",'its or it\'s?'),
   NO('<b>Commas</b>: between things in a list (pens, pencils and books) · after yes or no · after a name when you talk to someone (Ali, sit here).'),
   BK(['apostrophe','short form','belonging','comma','list']),
   WR("Write a sentence with it's.",[L]))]);

 /* ---- Topic 7: Direct speech ---- */
 mo(19,'Speech Marks',
  CN(['speech-balloon','speaking-head'],'Speech marks go around the exact words spoken. Start the spoken words with a capital letter. Put the comma, ? or ! <b>inside</b> the closing marks: "We won!" shouted Bilal.','Speech marks'),
  F('B. Write only the spoken words.',['"I love mangoes," said Hira. {{I love mangoes}}','"Where is the cat?" asked Saad. {{Where is the cat?}}','Dada said, "Close the door." {{Close the door.}}'],1),
  WR('C. Add the speech marks. Write the sentence.',['Is it time for lunch? asked Saad.',L]));
 mo(20,'Said, Asked, Shouted',
  NO('Instead of <b>said</b>, try: asked, replied, shouted, whispered, cried, laughed, explained, called, mumbled, giggled.'),
  CH('B. Circle the best word.',[['"Help! I am stuck!" ___ the boy.',['cried','whispered'],0],['"Shh, the baby is asleep," ___ Ammi.',['shouted','whispered'],1],['"What time is it?" ___ Dada.',['asked','replied'],0],['"Dinner is ready!" ___ Nani from the kitchen.',['called','whispered'],0]]),
  SO('C. Sort the speech words.',['loud','quiet'],['shouted','whispered','yelled','mumbled','screamed','murmured'],[0,1,0,1,0,1]));
 mo(21,'Who Is Speaking?',
  NO('Rule: start a <b>new line</b> each time a new person speaks.'),
  PA('At the Fruit Shop\n"Is the shop open?" asked Hamza.\n"Yes, until nine o\'clock," said the shopkeeper.\n"Do you have any mangoes?"\n"Only a few. They are the last of the summer," he replied.'),
  F('B. Answer.',['Who asked the first question? {{Hamza}}','When does the shop close? {{at nine o\'clock}}','Why are there only a few mangoes? {{They are the last of the summer.}}'],1),
  WR('C. What would you say to the shopkeeper? Use speech marks.',[L]));
 addPages(S,'Direct speech',[
  pg('Direct Speech Warm-up ★','Start here if speech marks are new. Draw the speech bubble first.','Turn speech bubbles into sentences with speech marks.',
   CN(['speech-balloon','boy'],'Bubble: <b>I am hungry.</b> → Sentence: <b>"I am hungry," said Ali.</b> The words in the bubble go inside the speech marks.','From bubble to speech marks'),
   CH('A. Circle the spoken words.',[['"Hello," said Sara.',['Hello','said Sara'],0],['"Let\'s go!" shouted Ali.',['shouted Ali',"Let's go!"],1],['Ammi asked, "Are you ready?"',['Are you ready?','Ammi asked'],0]]),
   CH('B. Circle the correct sentence.',[['',['"Good morning," said the teacher.','Good morning, "said the teacher."'],0],['',['"Thank you, said Bilal."','"Thank you," said Bilal.'],1]]),
   F('C. Add the speech marks.',['{{"}}Sit down,{{"}} said Miss Rabia.','{{"}}I can swim!{{"}} cried Hina.'],1)),
  pg('Direct Speech Challenge ★★★','Read each question on your own first. A grown-up can help.','Punctuate and write dialogue correctly.',
   PA('The Lost Ball\n"Where did my ball go?" asked Zain.\n"I saw it roll under the car," replied his sister.\n"can you reach it" said Zain.\n"Yes, but I need a stick," she said.'),
   F('A. Answer.',['Who lost the ball? {{Zain}}','Where was the ball? {{under the car}}','What did the sister need? {{a stick}}'],1),
   WR('B. One sentence in the text has three mistakes. Write it correctly.',[L]),
   CH('C. True or false? Circle.',[['The full stop or comma goes inside the closing speech marks.',0],['We start a new line for each new speaker.',0],['Speech marks go around the whole sentence.',1]],TF),
   WR('D. Write two lines of talk between you and a friend. Use asked and replied.',[L,L])),
  pg('Topic Test: Direct Speech (1)','A grown-up reads the instructions and marks the test out of 20.','Check speech marks and punctuation.',
   SC(20,10,16),
   CH('1. Circle the correctly punctuated sentence. (4 marks)',[['',['"Look at the moon," said Dada.','"Look at the moon", said Dada.'],0],['',['"Can I come"? asked Hina.','"Can I come?" asked Hina.'],1],['',['Abbu said, "We are late."','Abbu said, "we are late."'],0],['',['"Stop!" shouted the guard.','"Stop! shouted the guard."'],0]]),
   WR('2. Add the speech marks and commas. (6 marks)',['I like this book said Saad.',L,'Where are you going asked Ammi.',L,'Nani said come and eat.',L]),
   NO('Tip: capital letter first, punctuation inside the closing marks.')),
  pg('Topic Test: Direct Speech (2)','Add up your marks from both pages.','Check speech verbs and writing dialogue.',
   F('3. Write a better word for said. (4 marks)',['"Watch out!" {{shouted}} the man.','"Is it raining?" {{asked}} Bilal.','"Yes, it is," {{replied}} Sara.','"It\'s a secret," {{whispered}} Zara.'],2),
   F('4. Who is speaking? (4 marks)',['"Open your books," said the teacher. {{the teacher}}','"I scored a goal!" cried Hamza. {{Hamza}}','Abbu asked, "Who wants ice cream?" {{Abbu}}','"Me!" shouted the children. {{the children}}'],2),
   WR('5. Write a sentence that someone in your family said today. Use speech marks. (2 marks)',[L]),
   DR('Draw a comic with two speech bubbles.',110),
   HOW),
  pg('Word Mat: Direct Speech','Keep this mat on the table. Use it when you write.','Know the rules for speech marks and words to use instead of said.',
   CN(['speech-balloon','speaking-head'],'<b>"</b>Spoken words start with a capital,<b>"</b> said the teacher. Punctuation goes <b>inside</b> the marks.','How to write speech'),
   TB([['1','Open the speech marks.'],['2','Capital letter for the first spoken word.'],['3','Write the exact words.'],['4','Comma, ? or ! before closing the marks.'],['5','Who spoke? said Ali.'],['6','New speaker, new line.']],['step','rule']),
   TB([['loud','shouted, yelled, screamed, called'],['quiet','whispered, mumbled, murmured'],['questions','asked, wondered, enquired'],['answers','replied, answered, explained'],['feelings','laughed, cried, giggled, sighed']],['how','words for said']),
   BK(['speech marks','dialogue','speaker','asked','replied']),
   WR('Write one line of speech with whispered.',[L]))]);

 /* ---- Topic 8: Synonyms, antonyms and homophones ---- */
 mo(22,'Homophones',
  CN(['ear'],'<b>Homophones</b> sound the same but have different spellings and meanings: sea and see, hear and here, night and knight.','Homophones'),
  F('B. Write the right homophone.',['I can {{hear}} music. (hear / here)','Come {{here}}, please. (hear / here)','The {{knight}} rode a horse. (night / knight)','We {{ate}} lunch at one. (ate / eight)','The wind {{blew}} hard. (blue / blew)','I {{know}} the answer. (no / know)'],2),
  F("C. Write their, there or they're.",["{{They're}} going to the zoo.","The children lost {{their}} kite.","Put the bag over {{there}}."],1));
 mo(23,'Synonyms',
  NO('<b>Synonyms</b> are words with the same or nearly the same meaning: big, large, huge, enormous. Good writers choose the best one.'),
  CH('B. Circle the synonym of the word in bold.',[['The room was <b>tiny</b>.',['small','large'],0],['She was <b>furious</b>.',['calm','angry'],1],['The puppy is <b>clever</b>.',['smart','silly'],0],['We <b>finished</b> the work.',['started','completed'],1],['The soup is <b>delicious</b>.',['tasty','cold'],0],['The road was <b>busy</b>.',['empty','crowded'],1]]),
  F('C. Write a better synonym for the word in bold.',['We had a <b>nice</b> time. {{wonderful}}','It was a <b>big</b> storm. {{huge}}','I am very <b>happy</b>. {{delighted}}','The film was <b>bad</b>. {{awful}}'],2));
 mo(24,'Antonyms',
  NO('<b>Antonyms</b> are opposites. Some are made with a prefix: <b>un</b>happy, <b>dis</b>agree, <b>im</b>possible, <b>in</b>correct.'),
  F('B. Make the antonym with un, dis, im or in.',['kind → {{unkind}}','like → {{dislike}}','possible → {{impossible}}','correct → {{incorrect}}','tidy → {{untidy}}','honest → {{dishonest}}'],3),
  MA('C. Match the opposites.',['float','borrow','question','strong'],['sink','lend','answer','weak']));
 addPages(S,'Synonyms, antonyms and homophones',[
  pg('Word Pairs Warm-up ★','Start here if these words are new. Say each pair aloud.','Tell synonyms, antonyms and homophones apart with support.',
   CN(['thumbs-up','thumbs-down','ear'],'<b>Synonyms</b>: same meaning (big, large) · <b>Antonyms</b>: opposite meaning (big, small) · <b>Homophones</b>: same sound, different spelling (sea, see)','Three kinds of word pairs'),
   CP('A. Look at the picture. Circle the word that matches it.',[['sun','Which word names this?',0],['sailboat','Which word names this?',1],['eye','Which word sounds the same as this?',2]],['sun','sail','I']),
   CH('B. Same or opposite? Circle.',[['hot, cold',1],['glad, happy',0],['fast, quick',0],['up, down',1]],['same','opposite']),
   MA('C. Match the opposites.',['day','wet','open'],['night','dry','closed'])),
  pg('Word Pairs Challenge ★★★','Read each question on your own first. A grown-up can help.','Use word pairs in a text and fix homophone mistakes.',
   PA('A Windy Day\nYesterday the wind blue so hard that a branch fell near our house. My brother and I went outside to sea what had happened. The street was a mess, but we were happy to help tidy it. Their were leaves everywhere!'),
   F('A. The text has three homophone mistakes. Write each one correctly.',['blue → {{blew}}','sea → {{see}}','Their → {{There}}'],3),
   F('B. Find in the text.',['a synonym for glad: {{happy}}','an antonym for tidy: {{mess}}','an antonym for inside: {{outside}}'],1),
   CH('C. True or false? Circle.',[['"Enormous" is a synonym of "huge".',0],['"Polite" and "impolite" are synonyms.',1],['"Knight" and "night" are homophones.',0]],TF),
   WR('D. Write a sentence using both "two" and "too".',[L])),
  pg('Topic Test: Word Pairs (1)','A grown-up reads the instructions and marks the test out of 20.','Check homophones and synonyms.',
   SC(20,10,16),
   CH('1. Circle the right homophone. (6 marks)',[['I ___ a letter to Nani.',['rote','wrote'],1],['The cat has a long ___.',['tail','tale'],0],['Please ___ for me.',['wait','weight'],0],['We bought ___ eggs.',['for','four'],1],['That is the ___ answer.',['right','write'],0],['The ___ is shining.',['son','sun'],1]]),
   MA('2. Match the synonyms. (4 marks)',['shut','gift','unhappy','jump'],['close','present','sad','leap']),
   NO('Tip: read the whole sentence to choose the right homophone.'),
   DR('Draw a picture for "sea" and one for "see". Label them.',110)),
  pg('Topic Test: Word Pairs (2)','Add up your marks from both pages.','Check antonyms and choosing better words.',
   F('3. Write the antonym. (4 marks)',['ancient → {{modern}}','arrive → {{depart}}','agree → {{disagree}}','possible → {{impossible}}'],2),
   F('4. Write a synonym. (4 marks)',['huge → {{enormous}}','quick → {{fast}}','begin → {{start}}','shout → {{yell}}'],2),
   WR('5. Write a sentence with a pair of antonyms. (2 marks)',[L]),
   DR('Draw something big and something small. Write an antonym pair under them.',150),
   HOW),
  pg('Word Mat: Synonyms, Antonyms and Homophones','Keep this mat on the table. Use it when you write.','Know common synonyms, antonyms and homophones.',
   TB([['big','large, huge, enormous'],['small','tiny, little'],['happy','glad, cheerful, delighted'],['said','replied, shouted, whispered'],['good','great, wonderful, excellent'],['fast','quick, rapid, speedy']],['word','synonyms']),
   TB([['hot','cold','arrive','depart'],['strong','weak','borrow','lend'],['kind','unkind','agree','disagree'],['possible','impossible','correct','incorrect']],['word','antonym','word','antonym']),
   TB([['sea','see','two','too, to'],['hear','here','there','their, they\'re'],['right','write','sun','son'],['night','knight','tail','tale']],['word','homophone','word','homophone']),
   BK(['synonym','antonym','homophone','prefix','opposite']),
   WR('Write a sentence with their and there.',[L]))]);
});

/* ---- D39: Grade 3 English topics 9 to 12 ---- */
DEPTH.push(({addPages})=>{const S='g3-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const DV=['simile','metaphor','personification','hyperbole'];

 /* ---- Topic 9: Reading: sequencing and summarising ---- */
 mo(25,'How Mangoes Reach Us',
  NO('<b>Order words</b> show the steps: first, second, next, then, after that, later, finally, in the end.'),
  F('B. Write the order word from the passage.',['Step 1 starts with {{First}}.','Step 2 starts with {{Next}}.','Step 3 starts with {{Then}}.','Step 4 starts with {{Finally}}.'],2),
  WR('C. What do you think happens after a family buys the mangoes? Write one sentence.',[L]));
 mo(26,'Put It in Order',
  F('B. Number the steps for making chai from 1 to 5.',['{{4}} Add milk and sugar.','{{1}} Boil water in a pan.','{{2}} Add the tea leaves.','{{5}} Pour the chai into cups.','{{3}} Let it boil for two minutes.'],1),
  CH('C. Which happens first? Circle.',[['',['The egg hatches.','The hen lays an egg.'],1],['',['We eat dinner.','Ammi cooks dinner.'],1],['',['The plane lands.','The plane takes off.'],1]]));
 mo(27,'Summarise It',
  NO('A good <b>summary</b> is short (one or two sentences), tells who, what happened and how it ended, uses your own words and leaves out small details.'),
  CH('Big idea or small detail in the story about Hira? Circle.',[['Hira baked a cake for Nani.',0],['She mixed flour, eggs and sugar.',1],['The cake was a little burnt.',1],['Nani loved the cake.',0]],['big idea','small detail']));

 addPages(S,'Reading: sequencing and summarising',[
  pg('Sequencing Warm-up ★','Start here if order words are new. Act out each step.','Put simple steps in order with order words.',
   CN(['seedling','sunflower'],'<b>First</b> we plant a seed. <b>Next</b> we water it. <b>Then</b> the sun shines on it. <b>Finally</b> a flower grows.','Order words'),
   BK(['First','Next','Then','Finally']),
   CY('A. How a plant grows. Fill in the order words.',[['seedling','{{First}}, plant a seed.'],['droplet','{{Next}}, water it.'],['sun','{{Then}}, it gets sunlight.'],['sunflower','{{Finally}}, a flower grows.']]),
   CH('B. Which comes first? Circle.',[['',['wake up','eat breakfast'],0],['',['put on shoes','put on socks'],1],['',['open the book','read the story'],0],['',['eat the banana','peel the banana'],1]]),
   F('C. Number the morning in order, 1 to 4.',['{{3}} I walk to school.','{{1}} I wake up.','{{4}} The school bell rings.','{{2}} I eat breakfast.'],2)),
  pg('Sequencing Challenge ★★★','Read the story on your own first. A grown-up can help.','Sequence events in a story and write a summary.',
   PA('The Market Trip\nEarly on Saturday, Rayan and his Abbu took a rickshaw to the fruit market. First, they bought a dozen bananas. After that, they stopped at a stall full of oranges from Sargodha, and Abbu picked the juiciest ones. Rayan begged for a melon, but it was too heavy to carry. On the way home the rickshaw got a flat tyre, so they walked the last part, laughing and sharing an orange.'),
   F('A. Number the events in order, 1 to 5.',['{{3}} They bought oranges.','{{1}} They took a rickshaw.','{{5}} They walked home.','{{2}} They bought bananas.','{{4}} The rickshaw got a flat tyre.'],2),
   F('B. Answer.',['Why did they not buy a melon? {{It was too heavy to carry.}}','Where were the oranges from? {{Sargodha}}'],1),
   CH('C. True or false? Circle.',[['"After that" is an order word.',0],['A summary tells every small detail.',1],['A summary uses your own words.',0]],TF),
   WR('D. Summarise the story in one sentence.',[L])),
  pg('Topic Test: Sequencing and Summarising (1)','A grown-up reads the instructions and marks the test out of 20.','Check putting steps in order.',
   SC(20,10,16),
   F('1. Number the steps for planting a fruit tree, 1 to 6. (6 marks)',['{{2}} Put the young plant in the hole.','{{1}} Dig a hole.','{{4}} Water the plant.','{{3}} Fill the hole with soil.','{{6}} Years later, pick fruit from the tree.','{{5}} Keep watering it every week.'],1),
   F('2. Write an order word to begin each step. (4 marks)',['{{First}}, wet your hands.','{{Next}}, rub them with soap.','{{Then}}, rinse off the soap.','{{Finally}}, dry your hands.'],2),
   NO('Tip: look for what must happen before something else can happen.'),
   DR('Draw the four steps of washing your hands in four boxes.',150)),
  pg('Topic Test: Sequencing and Summarising (2)','Add up your marks from both pages.','Check reading for order and summarising.',
   PA('The Kite\nMehak made a red kite with her Dada. On the day of the contest the wind was strong. Her kite flew higher than all the others, but then the string snapped. The kite landed in a tree. Dada fetched it with a long stick and said that next year they would use a stronger string.'),
   F('3. Number the events in order, 1 to 4. (4 marks)',['{{3}} The string snapped.','{{1}} Mehak made a kite.','{{4}} Dada fetched the kite.','{{2}} The kite flew high.'],2),
   CH('4. Circle the best answer. (4 marks)',[['What colour was the kite?',['red','green'],0],['What was the weather like?',['windy','rainy'],0],['Where did the kite land?',['in a tree','on a roof'],0],['What will they change next year?',['the string','the colour'],0]]),
   WR('5. Write a one-sentence summary of The Kite. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Sequencing and Summarising','Keep this mat on the table. Use it when you read and write.','Know order words and how to write a summary.',
   TB([['beginning','first, to begin with, at first, one day'],['middle','next, then, after that, later, meanwhile'],['end','finally, at last, in the end, lastly']],['part','order words']),
   CN(['memo','pencil'],'A <b>summary</b> is a short retelling in your own words. Keep the big ideas. Leave out the small details.','Summary'),
   TB([['Who?','the main character'],['What happened?','the most important event'],['How did it end?','the ending']],['ask','to find']),
   NO('Time words help too: in the morning, at lunchtime, later that day, the next day, a week later.'),
   BK(['sequence','order','summary','big idea','detail','retell']),
   WR('Write three order words in the order you would use them.',[L]))]);

 /* ---- Topic 10: Letters and emails ---- */
 mo(28,'Parts of a Letter',
  PA('12 Canal Road, Faisalabad\n5 December 2026\nDear Khala Sana,\nThank you so much for the storybook you sent for my birthday. I have already read three stories! My favourite is about a clever fox. I hope you can visit us in the winter holidays.\nWith love,\nOmer'),
  F('B. Find each part in the letter.',['The greeting: {{Dear Khala Sana,}}','The closing: {{With love,}}','The signature: {{Omer}}','The date: {{5 December 2026}}'],2));
 mo(29,'Formal or Informal?',
  TB([['Dear Sir, Dear Madam, Dear Mrs Khan,','Dear Ali, Hi Nani!'],['full words: I am, do not',"short forms: I'm, don't"],['polite, serious words','friendly, chatty words'],['Yours faithfully, Yours sincerely,','Love, Best wishes, See you soon,']],['formal','informal']),
  F('B. Write formal or informal.',['a letter to the principal: {{formal}}','an email to your cousin: {{informal}}','a letter to a newspaper: {{formal}}','a card to your grandmother: {{informal}}','an email to a shop about a broken toy: {{formal}}','a note to your best friend: {{informal}}'],2));
 mo(30,'Write an Email',
  CN(['envelope','laptop'],'An email has: <b>To</b> (the email address) · <b>Subject</b> (a few words that say what it is about) · a greeting · the message · a closing and your name.','Parts of an email'),
  CH('B. Circle the best subject line.',[['inviting a friend to a party',['Hi','Party at my house on Saturday'],1],['asking a teacher about homework',['Question about maths homework','Hello!!!'],0],['thanking Nani for a gift',['Thank you for the lovely gift','Stuff'],0]]));

 addPages(S,'Letters and emails',[
  pg('Letters Warm-up ★','Start here if letters are new. Read the parts aloud.','Know the main parts of a letter with support.',
   CN(['envelope','writing-hand'],'Every letter has: <b>a greeting</b> (Dear Nani,) · <b>a body</b> (your message) · <b>a closing</b> (With love,) · <b>your name</b>','Letter parts'),
   CH('A. Greeting or closing? Circle.',[['Dear Ali,',0],['Love from,',1],['Dear Sir,',0],['Yours sincerely,',1],['Hi Sara,',0],['Best wishes,',1]],['greeting','closing']),
   BK(['Dear','Thank you','Love']),
   F('B. Fill in the letter.',['{{Dear}} Nani,','{{Thank you}} for the sweets. They were yummy!','{{Love}} from,','Hamid'],1)),
  pg('Letters Challenge ★★★','Read the letter on your own first. A grown-up can help.','Spot and fix mistakes in a formal letter.',
   PA('Dear Sir,\nI am writing to ask if our class can visit the city library on Friday. we are learning about books and authors, and a visit would help us a lot. Hey, can we borrow some books too?\nLove,\nClass 3'),
   F('A. The letter has three mistakes. Write each part correctly.',['we are learning → {{We are learning}}','Hey, can we borrow some books too? → {{Could we also borrow some books, please?}}','Love, → {{Yours faithfully,}}'],1),
   CH('B. True or false? Circle.',[['A formal letter uses friendly slang.',1],['"Yours faithfully" goes with "Dear Sir" or "Dear Madam".',0],['A subject line tells what an email is about.',0]],TF),
   WR('C. Write the first two sentences of a letter to your principal asking for a school garden.',[L])),
  pg('Topic Test: Letters and Emails (1)','A grown-up reads the instructions and marks the test out of 20.','Check formal and informal writing and the parts of a letter.',
   SC(20,10,16),
   CH('1. Formal or informal? Circle. (6 marks)',[['Dear Madam,',0],['Hi Hamza!',1],['Yours sincerely,',0],['See you soon!',1],['I am writing to complain about the noise.',0],["You won't believe what I saw!",1]],['formal','informal']),
   F('2. Number the parts of the letter, 1 to 4. (4 marks)',['{{3}} With love,','{{1}} Dear Mamoo,','{{4}} Saad','{{2}} Thank you for the cricket bat.'],2),
   NO('Tip: greeting at the start, closing and name at the end.'),
   DR('Draw an envelope. Write a name and an address on it.',150)),
  pg('Topic Test: Letters and Emails (2)','Add up your marks from both pages.','Check emails and formal words.',
   CH('3. Circle the best subject line. (4 marks)',[['asking for a library card',['Library card please','Yo'],0],['telling your class about a trip',['Class trip on Monday','Something'],0],['wishing a friend happy birthday',['Happy birthday, Zoya!','Message'],0],['asking for a lost bag',['?????','Lost blue school bag'],1]]),
   F('4. Write it in a formal way. (4 marks)',['Hi → {{Dear Sir,}}','Thanks a lot → {{Thank you very much}}',"I can't → {{I cannot}}",'Bye! → {{Yours sincerely,}}'],2),
   WR('5. Write a short thank-you email. (2 marks)',['Subject: ____________________','Dear ____________________,',L,'From, ____________________']),
   HOW),
  pg('Word Mat: Letters and Emails','Keep this mat on the table. Use it when you write.','Know the layout of letters and emails and formal and informal words.',
   TB([['1','your address and the date'],['2','greeting: Dear ______,'],['3','body: the message in short paragraphs'],['4','closing: With love, / Yours sincerely,'],['5','your name']],['part','what to write']),
   TB([['Dear Sir, Dear Madam,','Yours faithfully,'],['Dear Mrs Malik,','Yours sincerely,'],['Dear Nani, Hi Ali!','Love, Best wishes, See you soon,']],['greeting','closing']),
   CN(['envelope','laptop'],'<b>To:</b> the email address · <b>Subject:</b> a few words about the message · then greeting, message, closing and name','Email'),
   BK(['formal','informal','greeting','closing','subject','signature']),
   WR('Write a subject line for an email to your teacher.',[L]))]);

 /* ---- Topic 11: Adverbs and adverbials ---- */
 mo(31,'Adverbs Add Detail',
  NO('Making adverbs: most words add <b>ly</b> (quick → quickly) · y becomes <b>ily</b> (happy → happily) · le becomes <b>ly</b> (gentle → gently).'),
  F('B. Make adverbs.',['quick → {{quickly}}','soft → {{softly}}','happy → {{happily}}','gentle → {{gently}}','careful → {{carefully}}','easy → {{easily}}'],3),
  WR('C. Write a sentence about how you eat your lunch. Use an adverb.',[L]));
 mo(32,'How, When, Where, How Often',
  CH('C. What does the underlined adverb tell us? Circle.',[['She sings <u>beautifully</u>.',0],['We will leave <u>tomorrow</u>.',1],['The cat is hiding <u>outside</u>.',2],['I <u>sometimes</u> read before bed.',3]],['how','when','where','how often']),
  NO('How often: never → rarely → sometimes → often → usually → always'));
 mo(33,'Adverbial Phrases',
  CH('B. What does the adverbial tell us? Circle.',[['in the garden',1],['after lunch',0],['with a big smile',2],['before sunset',0],['across the road',1]],['when','where','how']));
 mo(34,'Fronted Adverbials',
  CH('B. Is the comma in the right place? Circle.',[['After dinner, we went for a walk.',0],['In the, morning the birds sang.',1],['Slowly, the snail climbed the wall.',0],['At the end of the day we, went home.',1]],['correct','wrong']),
  NO('Story starters: Once upon a time, · Suddenly, · Later that day, · Without warning, · As the sun rose,'));
 mo(35,'Move the Adverbial',
  F('B. Move the adverbial to the front. Write the new sentence.',['I read a story before bed. → {{Before bed, I read a story.}}','The farmer worked in the hot sun. → {{In the hot sun, the farmer worked.}}','We played cricket after lunch. → {{After lunch, we played cricket.}}'],1),
  CH('C. Circle the sentence with the comma in the right place.',[['',['Every morning, Dada walks in the park.','Every, morning Dada walks in the park.'],0],['',['With a smile Nani, opened the gift.','With a smile, Nani opened the gift.'],1]]));
 mo(36,'Adverbs of Degree',
  CH('B. Which is stronger? Circle.',[['',['quite cold','extremely cold'],1],['',['very tired','a bit tired'],0],['',['rather hot','too hot'],1],['',['fairly good','really good'],1]]),
  F('C. too or very? Write.',['This box is {{too}} heavy for me to lift.','The film was {{very}} funny.','The shoes are {{too}} small, so I cannot wear them.','The mountains are {{very}} beautiful.'],1));
 mo(37,'Comparing Adverbs',
  CH('B. Circle the right word.',[['Ali runs ___ than Bilal.',['fast','faster'],1],['Of all the birds, the eagle flies ___.',['highest','higher'],0],['Sara writes ___ than her brother.',['more neatly','neatlier'],0],['I did ___ in this test than the last one.',['better','gooder'],0],['The cheetah runs ___ of all animals.',['fastest','most fast'],0]]),
  F('C. Write the missing adverb.',['A car goes {{faster}} than a bicycle. (fast)','The tortoise moved {{more slowly}} than the rabbit. (slowly)','Hina sang the {{most sweetly}} of all. (sweetly)'],1));
 mo(38,'Pick the Best Adverb',
  CH('B. Circle the adverb that fits better.',[['The cat crept ___ towards the bird.',['silently','loudly'],0],['The happy children laughed ___.',['sadly','cheerfully'],1],['Ammi drove ___ in the heavy rain.',['carefully','carelessly'],0],['The lion roared ___.',['fiercely','gently'],0]]),
  WR('C. Write an adverb for each verb. Then use one in a sentence.',['whisper ________  run ________  shout ________  write ________',L]));
 mo(39,'Adverbials in a Story',
  CH('B. True or false? Circle.',[['Zain went down the stairs noisily.',1],['The kitten was behind the fridge.',0],['The family named the kitten the next morning.',0]],TF),
  F('C. Find an adverbial in the story that tells us:',['when: {{The next morning}}','where: {{In the kitchen}}','how: {{carefully}}'],1),
  WR('D. Add a sentence to the story. Start it with a fronted adverbial.',[L]));
 mo(40,'Write with Adverbials',
  NO('Adverbial bank: In the morning, · Suddenly, · All day long, · Outside, · heavily · quietly · later · soon · always'),
  NO('Checklist: ☐ an adverb of how &nbsp; ☐ an adverb of when &nbsp; ☐ a fronted adverbial with a comma &nbsp; ☐ capital letters and full stops'));

 addPages(S,'Adverbs and adverbials',[
  pg('Adverbs Warm-up ★','Start here if adverbs are new. Act out each adverb.','Find and make simple adverbs with support.',
   CN(['snail','person-running'],'The snail moves <b>slowly</b>. The boy runs <b>quickly</b>. Many adverbs end in <b>-ly</b> and tell us <b>how</b>.','Adverbs tell how'),
   CP('A. Look at the picture. Circle the adverb that fits.',[['snail','The snail moves ...',0],['person-running','The boy runs ...',1],['sleeping-face','The baby sleeps ...',2]],['slowly','quickly','quietly']),
   F('B. Add -ly.',['slow → {{slowly}}','loud → {{loudly}}','sad → {{sadly}}','neat → {{neatly}}'],2),
   CH('C. Circle the adverb.',[['She smiled sweetly.',['smiled','sweetly'],1],['We will go tomorrow.',['tomorrow','go'],0],['The dog barked loudly.',['dog','loudly'],1],['Please wait here.',['here','wait'],0]])),
  pg('Adverbs Challenge ★★★','Read the text on your own first. A grown-up can help.','Find and use adverbs and adverbials in a text.',
   PA('The Storm\nLate last night, the wind howled fiercely around our house. Rain beat heavily on the windows. Suddenly, the lights went out. Without a word, Abbu found a torch in the drawer. We sat together quietly and waited. Soon, the lights came back on and we cheered loudly.'),
   F('A. Find in the text.',['two fronted adverbials: {{Late last night}}, {{Without a word}}','two adverbs of how: {{fiercely}}, {{heavily}}','an adverb of when: {{Soon}}'],1),
   F('B. Write the comparing form.',['Abbu drove {{more carefully}} than usual. (carefully)','The wind blew {{harder}} than yesterday. (hard)'],1),
   CH('C. True or false? Circle.',[['"Very" is an adverb of degree.',0],['A fronted adverbial has a comma after it.',0],['We should say "She sings good."',1]],TF),
   WR('D. Write a sentence with a fronted adverbial and an adverb of degree.',[L])),
  pg('Topic Test: Adverbs and Adverbials (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of adverbs.',
   SC(20,10,16),
   SO('1. Sort the adverbs. (6 marks)',['how','when','where'],['bravely','yesterday','upstairs','softly','later','everywhere'],[0,1,2,0,1,2]),
   CH('2. Circle the adverb. (4 marks)',[['The baby slept peacefully.',['baby','peacefully'],1],['We often visit the zoo.',['often','zoo'],0],['The rain fell heavily.',['heavily','rain'],0],['I will phone you later.',['phone','later'],1]]),
   NO('Tip: ask how? when? where? or how often? about the verb.'),
   DR('Draw an animal. Write a sentence that says how it moves.',140)),
  pg('Topic Test: Adverbs and Adverbials (2)','Add up your marks from both pages.','Check fronted adverbials and comparing adverbs.',
   F('3. Add the comma after the fronted adverbial. (4 marks)',['After lunch{{,}} we read.','In the park{{,}} we saw ducks.','Slowly{{,}} the sun rose.','Every Friday{{,}} we visit Nani.'],2),
   F('4. Write the missing form. (4 marks)',['fast, {{faster}}, fastest','well, better, {{best}}','carefully, {{more carefully}}, most carefully','badly, {{worse}}, worst'],2),
   WR('5. Write a sentence with an adverb of how often. (2 marks)',[L]),
   DR('Draw a race. Write who ran fastest.',120),
   HOW),
  pg('Word Mat: Adverbs and Adverbials','Keep this mat on the table. Use it when you write.','Know kinds of adverbs, fronted adverbials and comparing adverbs.',
   TB([['how','slowly, bravely, neatly, loudly'],['when','now, soon, later, yesterday'],['where','here, outside, nearby, upstairs'],['how often','never, rarely, sometimes, always'],['how much','very, quite, too, almost, extremely']],['tells us','adverbs']),
   TB([['fast','faster','fastest'],['hard','harder','hardest'],['carefully','more carefully','most carefully'],['well','better','best'],['badly','worse','worst']],['adverb','comparing two','comparing many']),
   CN(['owl','crescent-moon'],'<b>In the middle of the night,</b> the owl hooted. A fronted adverbial comes first and has a <b>comma</b> after it.','Fronted adverbials'),
   BK(['adverb','adverbial','fronted','degree','comma']),
   WR('Write a sentence that starts with a fronted adverbial.',[L]))]);

 /* ---- Topic 12: Figurative language ---- */
 mo(41,'Words That Paint Pictures',
  MA('B. Match the figurative sentence to what it really means.',['The classroom was a zoo.','My feet are killing me!','The wind whispered.','Time flies.'],['The classroom was very noisy.','My feet hurt a lot.','The wind blew softly.','Time passes quickly.']),
  WR('C. Write a figurative sentence about the rain.',[L]));
 mo(42,'Similes and Metaphors',
  CH('B. Simile or metaphor? Circle.',[['The baby was as good as gold.',0],['Dada is a walking dictionary.',1],['The lake was like a mirror.',0],['My brother is a couch potato.',1],['She swims like a fish.',0],['The stars were diamonds in the sky.',1]],['simile','metaphor']),
  F('C. Turn the simile into a metaphor.',['The snow was like a blanket. → The snow was {{a blanket}}.','He is as busy as a bee. → He is {{a busy bee}}.'],1));
 mo(43,'Finish the Simile',
  MA('B. Match to make a simile.',['as busy as','as strong as','as sweet as','as white as'],['a bee','an ox','honey','snow']),
  NO('Good writers invent new similes: the road was as hot as a tawa · the kite danced like a bird with a long tail.'));
 mo(44,'Personification',
  BK(['nodded','smiled','groaned','tapped']),
  F('B. Finish with a human action from the box.',['The flowers {{nodded}} in the wind.','The sun {{smiled}} down on the fields.','The old car {{groaned}} up the hill.','The rain {{tapped}} on the window.'],2),
  WR('C. Write a sentence that makes the moon act like a person.',[L]));
 mo(45,'Sound Words and Same Sounds',
  CH('B. Onomatopoeia or alliteration? Circle.',[['Crash! The plate broke.',0],['Big brown bears bounce.',1],['The bees buzzed.',0],['Happy Hina hops home.',1]],['onomatopoeia','alliteration']));
 mo(46,'Hyperbole',
  MA('B. Match the hyperbole to what it really means.',['I am so hungry I could eat a horse.','This bag weighs a ton.','I have a million things to do.','I waited forever.'],['I am very hungry.','This bag is very heavy.','I have a lot to do.','I waited a long time.']),
  WR('C. Write your own hyperbole about a very hot day.',[L]));
 mo(47,'Idioms',
  CH('B. What does the idiom mean? Circle.',[['Hold your horses!',['wait a moment','ride a horse'],0],['It costs an arm and a leg.',['it is very expensive','it hurts'],0],['Let the cat out of the bag.',['tell a secret','open a bag'],0],['You are pulling my leg.',['you are joking','you are hurting me'],0]]),
  F('C. Use an idiom from part A.',['The maths test was easy. It was {{a piece of cake}}.','I won a gold medal, so I am {{over the moon}}.'],1));
 mo(48,'Name the Device',
  F('B. Write your own example of each.',['simile: {{as bright as the sun}}','metaphor: {{the moon is a lamp}}','personification: {{the trees waved}}'],1));
 mo(49,'Figurative Language in a Poem',
  CH('True or false? Circle.',[['The poem is about summer.',1],['The boots make a crunching sound.',0],["Ammi's chai is cold.",1]],TF));
 /* p50 (Write with Figurative Language): its answer key is already full, so it is left as it is. */

 addPages(S,'Figurative language',[
  pg('Figurative Language Warm-up ★','Start here if similes are new. Say each one aloud.','Know similes, metaphors and sound words with support.',
   CN(['lion','star'],'<b>Simile</b> uses like or as: as brave as a lion · <b>Metaphor</b> says it IS something: her eyes were stars · <b>Personification</b>: things act like people: the sun smiled','Word pictures'),
   FP('A. Finish the simile.',[['lion','as brave as a {{lion}}'],['honeybee','as busy as a {{bee}}'],['snowflake','as white as {{snow}}'],['feather','as light as a {{feather}}']],2),
   CH('B. Is it a simile? Circle.',[['as cold as ice',0],['The sky is blue.',1],['He runs like a cheetah.',0],['I like mangoes.',1]],YN),
   MA('C. Match the sound word to the thing.',['buzz','moo','tick tock','splash'],['a bee','a cow','a clock','water'])),
  pg('Figurative Language Challenge ★★★','Read the text on your own first. A grown-up can help.','Find and name figurative language in a text.',
   PA("Morning in the Village\nThe rooster was an alarm clock that never slept late. The sun peeped over the fields, and the sleepy river yawned and stretched. Tring, tring! went the milkman's bicycle bell. The tea was as sweet as honey, and I was so hungry I could have eaten a mountain of parathas."),
   BK(['simile','metaphor','personification','onomatopoeia','hyperbole']),
   F('A. Name each device.',['The rooster was an alarm clock: {{metaphor}}','the sleepy river yawned: {{personification}}','Tring, tring!: {{onomatopoeia}}','as sweet as honey: {{simile}}','eaten a mountain of parathas: {{hyperbole}}'],1),
   CH('B. True or false? Circle.',[['A metaphor uses like or as.',1],['Idioms should not be read word for word.',0],['"Silly snakes slither" is alliteration.',0]],TF),
   WR('C. Write a metaphor about your school.',[L])),
  pg('Topic Test: Figurative Language (1)','A grown-up reads the instructions and marks the test out of 20.','Check similes, metaphors, personification, hyperbole and idioms.',
   SC(20,10,16),
   CH('1. Name the device. Circle. (6 marks)',[['The trees danced in the wind.',2],['He is as strong as an ox.',0],['The road was a river of cars.',1],['I have walked a thousand miles today.',3],['She sings like a bird.',0],['The clouds cried all day.',2]],DV),
   F('2. What does the idiom mean? (4 marks)',['a piece of cake: {{very easy}}','under the weather: {{feeling ill}}','over the moon: {{very happy}}','hit the books: {{study hard}}'],2)),
  pg('Topic Test: Figurative Language (2)','Add up your marks from both pages.','Check making and using figurative language.',
   F('3. Finish the simile. (4 marks)',['as slow as a {{snail}}','as quiet as a {{mouse}}','as cold as {{ice}}','as wise as an {{owl}}'],2),
   CH('4. Onomatopoeia or alliteration? Circle. (4 marks)',[['Sizzle! went the pakoras.',0],['Six silly sheep sat still.',1],['Bang! The door shut.',0],['Tiny Tariq took ten toffees.',1]],['onomatopoeia','alliteration']),
   WR('5. Write a sentence with personification about the wind. (2 marks)',[L]),
   DR('Draw the wind as if it were a person.',128),
   HOW),
  pg('Word Mat: Figurative Language','Keep this mat on the table. Use it when you write.','Know the main kinds of figurative language.',
   TB([['simile','compares using like or as','as brave as a lion'],['metaphor','says one thing is another','the moon was a silver coin'],['personification','gives human actions to things','the wind howled'],['onomatopoeia','a word that sounds like its noise','buzz, crash, sizzle'],['alliteration','nearby words start with the same sound','seven silly snakes'],['hyperbole','a huge exaggeration','I waited forever']],['device','what it does','example']),
   TB([['a piece of cake','very easy'],['raining cats and dogs','raining very hard'],['over the moon','very happy'],['break the ice','start a friendly chat']],['idiom','meaning']),
   BK(['figurative','literal','simile','metaphor','idiom']),
   WR('Write your favourite simile.',[L]))]);
});

/* ---- D40: Grade 3 English topics 13 to 15 (Persuasive writing; Poetry: rhyme and rhythm; Reading comprehension: non-fiction).
   Same method as D37 to D39. Written at Grade 4 level. All passages and poems written for the site. ---- */
DEPTH.push(({addPages})=>{const S='g3-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const dh=(n,i,h)=>{const b=PAGES[S][n-1].blocks[i];if(b&&b.t==='draw')b.boxes[0][1]=h;else console.warn('depth: draw mismatch',S,n,i)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const FO=['fact','opinion'], TR=['question','repetition','rule of three','fact'];

 /* ---- Topic 13: Persuasive writing ---- */
 mo(51,'What Is Persuasive Writing?',
  NO('Where do we find persuasive writing? adverts · posters · letters · speeches · book reviews · signs such as <i>Keep our park clean!</i>'),
  CH('B. Does it persuade or just inform? Circle.',[['Hurry! Only three days left to join our art club!',0],['The art club meets on Tuesdays.',1],['You will love our crunchy, fresh samosas!',0],['A samosa has a pastry outside.',1]],['persuades','informs']));
 mo(52,'Opinion and Reasons',
  CH('B. Which reason is stronger? Circle.',[['We should have a school trip ...',['because we can learn about history at the museum.','because I want to.'],0],['Children should sleep early ...',['because it is dark.','because sleep helps us learn and grow.'],1],['We should recycle paper ...',['because it saves trees.','because paper is white.'],0]]),
  WR('C. Give a reason: Every school should have a playground because ...',[L]));
 mo(53,'Fact or Opinion?',
  CH('B. More sentences. Circle fact or opinion.',[['K2 is the second highest mountain in the world.',0],['K2 is the most beautiful mountain.',1],['A week has seven days.',0],['Mondays are the worst day.',1]],FO),
  F('C. Write the opinion clue word in each sentence.',['I think cats make great pets. {{think}}','Winter is the best season. {{best}}','Maths lessons are amazing. {{amazing}}','We should save water. {{should}}'],2));
 mo(54,'Power Words',
  CH('B. Which sentence is more persuasive? Circle.',[['',['Our park is nice.','Our park is a peaceful, green paradise!'],1],['',['Try our juicy, ice-cold mango shake!','We sell mango shake.'],0],['',['Litter is bad.','Litter is ugly, smelly and harmful to animals.'],1]]));
 mo(55,'Persuasive Tricks',
  CH('B. Name the trick. Circle.',[['Do you really want to miss the fun?',0],['Read, read and read some more!',1],['Our shoes are light, strong and comfy.',2],['8 out of 10 children chose our cereal.',3]],TR));
 mo(56,'Linking Words',
  SO('B. Sort the linking words.',['to order','to add more','to finish'],['firstly','furthermore','in conclusion','secondly','also','to sum up'],[0,1,2,0,1,2]),
  BK(['Firstly','Also','In conclusion']),
  F('C. Fill in the linking words.',['{{Firstly}}, reading is fun.','{{Also}}, it teaches us new words.','{{In conclusion}}, everyone should read for twenty minutes a day.'],1));
 mo(57,'Read and Spot',
  CH('True or false? Circle.',[['The letter ends with Yours sincerely.',0],['The writer gives only one reason.',1],['"Furthermore" adds another reason.',0]],TF));
 mo(58,'Advert Detective',
  CH('B. What does each advert want you to do? Circle.',[['Cool down with our creamy, dreamy ice cream!',['buy ice cream','eat vegetables'],0],['Run faster than ever in Zoom shoes!',['buy shoes','walk slowly'],0],['Smile brighter with Sparkle toothpaste!',['buy toothpaste','stop smiling'],0]]),
  NO('Adverts use <b>slogans</b>: short, catchy lines that are easy to remember, such as <i>Fresh, fast and full of flavour!</i>'),
  WR('C. Write a slogan for a new kind of chocolate milk.',[L]));
 mo(59,'Plan an Argument',
  CH('A. Which is the best opening? Circle.',[['',['Lunch.','I strongly believe that we need a longer lunch break.'],1],['',['In conclusion, I like lunch.','Everyone deserves time to eat and play, so lunch should be longer.'],1]]),
  SO('B. Sort the reasons for a longer lunch break.',['good reason','weak reason'],['We can eat slowly and not get tummy aches.','I just like lunch.','We need time to play and rest our brains.','My friend said so.'],[0,1,0,1]));
 dh(60,1,130);
 mo(60,'Write a Persuasive Poster',
  NO('Poster checklist: ☐ a big, bold title &nbsp; ☐ a rhetorical question &nbsp; ☐ power words &nbsp; ☐ the rule of three &nbsp; ☐ a call to action with an exclamation mark'),
  CH('Which is the best call to action? Circle.',[['',['Put your litter in the bin!','Bins are green.'],0],['',['Parks have grass.','Love your park, keep it clean!'],1]]));

 addPages(S,'Persuasive writing',[
  pg('Persuasive Writing Warm-up ★','Start here if persuading is new. Say each sentence in a persuading voice.','Give an opinion and a reason with support.',
   CN(['megaphone','thinking-face'],'To <b>persuade</b> means to make someone agree with you or do something. Give your <b>opinion</b> and a <b>reason</b>: I think we should plant trees <b>because</b> they give us shade.','Persuade'),
   CH('A. Is it trying to persuade you? Circle.',[['Buy our yummy biscuits today!',0],['The shop opens at 9 o\'clock.',1],['Come and see the best show in town!',0],['Lahore is in Punjab.',1]],YN),
   BK(['because','should','best','Please']),
   F('B. Fill in a word from the box.',['We {{should}} keep our classroom tidy.','Eat fruit {{because}} it keeps you healthy.','Our lemonade is the {{best}} in town!','{{Please}} come to our school fair!'],1),
   WR('C. Finish the sentence.',['Children should read every day because ______________________________.'])),
  pg('Persuasive Writing Challenge ★★★','Read the speech on your own first. A grown-up can help.','Find persuasive tricks in a text and add your own reason.',
   PA('Say No to Plastic Bags!\nDo you want our streets full of rubbish? Every day, thousands of plastic bags are thrown away in our city. Firstly, plastic bags block drains, so streets flood when it rains. Furthermore, goats and cows can eat them and become very sick. Cloth bags are strong, cheap and easy to carry. Therefore, let us all say no to plastic bags. Save our streets. Save our animals. Save our city!'),
   F('A. Find in the speech.',['the rhetorical question: {{Do you want our streets full of rubbish?}}','the rule of three: {{strong, cheap and easy to carry}}','two linking words: {{Firstly}} and {{Furthermore}}','the word that is repeated at the end: {{Save}}'],1),
   CH('B. Fact or opinion? Circle.',[['Plastic bags can block drains.',0],['Cloth bags are the most beautiful bags.',1],['Goats can eat plastic bags.',0]],FO),
   WR('C. Write one more reason to stop using plastic bags. Start with Finally,',[L])),
  pg('Topic Test: Persuasive Writing (1)','A grown-up reads the instructions and marks the test out of 20.','Check fact and opinion and linking words.',
   SC(20,10,16),
   CH('1. Fact or opinion? Circle. (6 marks)',[['Islamabad is the capital of Pakistan.',0],['Islamabad is the prettiest city.',1],['Cats have whiskers.',0],['Cats are better than dogs.',1],['Ice melts in the sun.',0],['Ice cream is the best pudding.',1]],FO),
   BK(['Firstly','Furthermore','Therefore','In conclusion']),
   F('2. Write the linking word from the box. (4 marks)',['{{Firstly}}, homework helps us practise.','{{Furthermore}}, it shows our parents what we learn.','It helps us remember. {{Therefore}}, homework is useful.','{{In conclusion}}, a little homework is a good thing.'],1),
   NO('Tip: a fact can be checked. An opinion is what someone thinks.'),
   DR('Draw an advert for your favourite fruit. Add a slogan.',95)),
  pg('Topic Test: Persuasive Writing (2)','Add up your marks from both pages.','Check persuasive tricks and power words.',
   CH('3. Name the trick. Circle. (4 marks)',[['Isn\'t it time we cleaned our beaches?',0],['Our bakery is warm, friendly and cheap.',2],['Stop. Look. Listen. Stop.',1],['Over 500 families shop here every week.',3]],TR),
   F('4. Write a power word: delicious, dangerous, amazing, cosy. (4 marks)',['Taste our {{delicious}} biryani!','Playing on the road is {{dangerous}}.','Watch the {{amazing}} magic show!','Stay warm in our soft, {{cosy}} jackets.'],1),
   WR('5. Write an opinion and a reason. Use because. (2 marks)',[L]),
   HOW),
  pg('Word Mat: Persuasive Writing','Keep this mat on the table. Use it when you write.','Know the tricks, words and plan of persuasive writing.',
   TB([['rhetorical question','Do you want a dirty park?'],['repetition','Save water. Save money. Save our planet.'],['rule of three','quick, cheap and tasty'],['facts and numbers','9 out of 10 children agree'],['power words','delicious, dangerous, amazing'],['call to action','Join us today!']],['trick','example']),
   TB([['to order','firstly, secondly, finally'],['to add more','furthermore, also, in addition'],['to show a result','therefore, so, as a result'],['to finish','in conclusion, to sum up']],['linking words','examples']),
   CN(['memo','pencil'],'<b>Plan:</b> an opening with your opinion · three reasons, one in each paragraph · a conclusion that says your opinion again','Plan'),
   BK(['persuade','opinion','reason','fact','slogan','advert']),
   WR('Write a slogan for your school.',[L]))]);

 /* ---- Topic 14: Poetry: rhyme and rhythm ---- */
 mo(61,'What Makes a Poem?',
  MA('B. Match the poetry word to its meaning.',['line','verse','rhyme','rhythm','poet'],['one row of words in a poem','a group of lines','words that end with the same sound','the beat of a poem','a person who writes poems']),
  F('C. Fill in.',['Ground rhymes with {{sound}}, and night rhymes with {{light}}.'],1));
 mo(62,'Rhyming Words',
  SO('B. Sort into rhyme families.',['rhymes with cake','rhymes with sing','rhymes with boat'],['lake','ring','coat','snake','king','goat','bake','wing','float'],[0,1,2,0,1,2,0,1,2]),
  CH('C. Odd one out: which does not rhyme? Circle.',[['',['hop','top','hat'],2],['',['fair','bear','bird'],2],['',['fly','sky','bee'],2]]));
 mo(63,'Rhyme Patterns',
  PA('The Moon\nThe moon comes out at night,\nAnd sails across the sky,\nA lamp of silver light\nThat waves as clouds go by.'),
  F('B. Fill in.',['Night rhymes with {{light}}.','Sky rhymes with {{by}}.','The rhyme pattern is {{ABAB}}.'],1));
 mo(64,'Finish the Rhyme',
  CH('B. Circle the rhyme that makes sense.',[['I like to swim in the pool, / when the water is nice and ___.',['cool','fool'],0],['My cat is fat, / she sleeps on the ___.',['mat','bat'],0],['I brush my teeth, I wash my face, / and put my books back in their ___.',['place','race'],0],['The bee went buzz, / its back had soft ___.',['fuzz','bus'],0]]),
  NO('Remember: the rhyme must make sense too. Meaning comes first!'));
 mo(65,'Feel the Rhythm',
  F('B. More words. Count the beats.',['pencil = {{2}}','banana = {{3}}','dog = {{1}}','umbrella = {{3}}','watermelon = {{4}}','rainbow = {{2}}'],3),
  CH('C. Which word has more beats? Circle.',[['',['cat','kitten'],1],['',['butterfly','bee'],0],['',['Pakistan','Lahore'],0],['',['hen','alligator'],1]]),
  NO('Clap this line: <b>JACK</b> and <b>JILL</b> went <b>UP</b> the <b>HILL</b>. It has four strong beats.'));
 mo(66,'Sound Words',
  BK(['crash','drip','pop','sizzle']),
  F('B. Fill in the sound word.',['The balloon went {{pop}}!','The pakoras {{sizzle}} in the pan.','{{Drip}}, drip goes the tap.','The plates fell with a {{crash}}.'],1));
 mo(67,'Repetition and Alliteration',
  CH('B. Repetition or alliteration? Circle.',[['Peter picked pink peaches.',1],['Run, run, as fast as you can!',0],['Lazy lions lie in the light.',1],['Row, row, row your boat.',0]],['repetition','alliteration']),
  WR('C. Write an alliteration with your own name, like Happy Hina hops home.',[L]));
 mo(68,'Read and Respond',
  CH('B. True or false? Circle.',[['The poem is about a hot summer day.',1],['The child wears a shawl.',0],['Ammi makes hot chai.',0]],TF),
  F('C. Fill in.',['The first four lines rhyme in pairs, so the rhyme pattern is {{AABB}}.'],1));
 mo(69,'Rhyme or No Rhyme?',
  CH('B. More pairs. Circle rhyme or no rhyme.',[['light and kite',0],['blue and shoe',0],['bread and red',0],['chair and chain',1],['green and grass',1],['boat and coat',0]],['rhyme','no rhyme']),
  NO('Tip: say the words aloud. Rhyme is about the sound, not the spelling.'),
  WR('C. Write two pairs of rhyming words of your own.',['________ and ________ &nbsp;&nbsp; ________ and ________']));
 mo(70,'Write Your Own Poem',
  BK(['day / play','rain / again','sky / high','night / bright','sun / fun','cat / mat']),
  NO('Example: <i>The sun is up, it is a lovely day, / So out we run to laugh and play.</i>'),
  NO('Poem checklist: ☐ four lines &nbsp; ☐ lines 1 and 2 rhyme &nbsp; ☐ lines 3 and 4 rhyme &nbsp; ☐ a steady beat &nbsp; ☐ one sound word or alliteration'));

 addPages(S,'Poetry: rhyme and rhythm',[
  pg('Poetry Warm-up ★','Start here if rhymes are new. Say each pair aloud.','Hear rhymes and count beats with support.',
   CN(['musical-note','clapping-hands'],'Words <b>rhyme</b> when their ends sound the same: c<b>at</b>, h<b>at</b>. <b>Rhythm</b> is the beat: clap it as you read.','Rhyme and rhythm'),
   BK(['frog','car','spoon','wish']),
   FP('A. Write the rhyming word from the box.',[['dog','a dog and a {{frog}}'],['star','a star on a {{car}}'],['crescent-moon','the moon and a {{spoon}}'],['fish','a fish makes a {{wish}}']],2),
   CH('B. Do they rhyme? Circle.',[['bee and tree',0],['sun and fun',0],['cat and cup',1],['night and kite',0],['ball and bed',1]],YN),
   F('C. Clap and count the beats.',['sun = {{1}}','rabbit = {{2}}','banana = {{3}}','pen = {{1}}'],2)),
  pg('Poetry Challenge ★★★','Read the poem aloud on your own first. A grown-up can help.','Find rhyme patterns and poetry tricks in a poem.',
   PA('Monsoon Rain\nDrip, drop! The rain is here,\nIt taps upon the door,\nThe thirsty fields all cheer,\nPour, rain, pour, rain, pour!\n\nPuddles pop and puddles plop,\nWe splash and jump and never stop,\nThen out comes the sun, so bright and round,\nAnd steam comes rising from the ground.'),
   F('A. Find in the poem.',['the first sound word: {{Drip}}','the rhyme pattern of verse 1: {{ABAB}}','the rhyme pattern of verse 2: {{AABB}}','a line with repetition: {{Pour, rain, pour, rain, pour!}}','a line with alliteration: {{Puddles pop and puddles plop}}'],1),
   WR('B. Write two lines about the sun that rhyme.',[L,L])),
  pg('Topic Test: Poetry (1)','A grown-up reads the instructions and marks the test out of 20.','Check rhyming words and beats.',
   SC(20,10,16),
   CH('1. Rhyme or no rhyme? Circle. (6 marks)',[['play and day',0],['moon and spoon',0],['tree and train',1],['bear and chair',0],['dog and duck',1],['fly and sky',0]],['rhyme','no rhyme']),
   F('2. Count the beats. (4 marks)',['jump = {{1}}','tiger = {{2}}','elephant = {{3}}','caterpillar = {{4}}'],2),
   NO('Tip: clap each beat as you say the word.'),
   DR('Draw a picture for the word rain. Write a word that rhymes with rain.',120)),
  pg('Topic Test: Poetry (2)','Add up your marks from both pages.','Check poetry tricks and rhyme.',
   CH('3. Name the trick. Circle. (4 marks)',[['Bang! went the drum.',0],['Six slippery snails.',1],['Go, go, go, go!',2],['Splash! The duck dived in.',0]],['sound word','alliteration','repetition']),
   F('4. Finish with a rhyming word: sky, wall, bright, head. (4 marks)',['The kite flew high up in the {{sky}}.','I threw the ball against the {{wall}}.','The stars at night are shining {{bright}}.','I put my hat upon my {{head}}.'],1),
   WR('5. Write two lines that rhyme. (2 marks)',['_________________________________ / _________________________________']),
   HOW),
  pg('Word Mat: Poetry','Keep this mat on the table. Use it when you write poems.','Know poetry words, rhyme patterns and poetry tricks.',
   TB([['line','one row of words'],['verse (stanza)','a group of lines'],['rhyme','end sounds that match: kite, night'],['rhythm','the beat: clap the strong sounds'],['AABB','lines 1 and 2 rhyme, lines 3 and 4 rhyme'],['ABAB','lines 1 and 3 rhyme, lines 2 and 4 rhyme']],['word','meaning']),
   TB([['onomatopoeia','buzz, splash, sizzle'],['alliteration','silly snakes slide slowly'],['repetition','rain, rain, rain all day']],['trick','example']),
   TB([['-ay','day, play, say, grey'],['-ight','night, light, kite, bright'],['-ee','tree, bee, sea, key'],['-ing','sing, ring, king, wing']],['rhyme family','words']),
   BK(['poem','poet','verse','rhyme','rhythm','beat']),
   WR('Write three words that rhyme with cat.',[L]))]);

 /* ---- Topic 15: Reading comprehension: non-fiction ---- */
 mo(71,'Fiction or Non-fiction?',
  CH('B. Fiction or non-fiction? Circle.',[['The Magic Flying Carpet',0],['How Rice Grows',1],['A Dragon Who Loved Biryani',0],['Facts About the Moon',1],['The Life of Quaid-e-Azam',1],['The Talking Teapot',0]],['fiction','non-fiction']));
 mo(72,'Features of Non-fiction',
  CH('B. Which feature would help you? Circle.',[['to find the chapter about birds',['contents page','caption'],0],['to find what nocturnal means',['glossary','heading'],0],['to see the parts of a plant',['diagram','index'],0],['to find the page about camels',['index','caption'],0]]));
 mo(73,'Read and Find',
  CH('True or false? Circle.',[['The dolphin lives in many rivers.',1],['Finding the way by echoes is called echolocation.',0]],TF));
 mo(74,'Main Idea and Details',
  CH('Main idea or detail? Circle.',[['Khewra is a famous salt mine.',0],['The salt is pink, red and white.',1],['There is a salt-water pool inside.',1]],['main idea','detail']));
 mo(75,'Using a Contents Page',
  CH('B. Where would you look? Circle.',[['to find out what habitat means',['Glossary','Birds'],0],['to read about the markhor in danger',['Animals in danger','Desert animals'],0],['to find every page about snakes',['Index','Contents'],0]]),
  NO('The contents page is at the front and goes in page order. The index is at the back and goes in A to Z order.'));
 mo(76,'Which Heading Fits?',
  NO('A good heading is short and tells you what the paragraph is mostly about.'),
  CH('More paragraphs. Circle the best heading.',[['Mangoes grow on tall trees in Sindh and Punjab. They are picked in summer.',['Where Mangoes Grow','Winter Sports'],0],['K2 is 8,611 metres high. It is the second highest mountain on Earth.',['A Giant Mountain','A Busy Market'],0]]));
 mo(77,'Glossary Words',
  MA('B. Match the glossary word to its meaning.',['herbivore','carnivore','camouflage','hibernate'],['an animal that eats only plants','an animal that eats meat','colours that help an animal hide','to sleep through the winter']),
  NO('A glossary is in <b>ABC order</b>, like a small dictionary at the back of the book.'),
  F('C. Write these glossary words in ABC order: prey, habitat, migrate',['1. {{habitat}} &nbsp; 2. {{migrate}} &nbsp; 3. {{prey}}'],1));
 mo(78,'Read a Table',
  WP('More questions.',['A horse is {{15}} km per hour faster than a rabbit.','A cheetah is {{55}} km per hour faster than a rabbit.']));
 mo(79,'Look Closer',
  CH('True or false? Circle.',[['The mine is very new.',1],['There is a model of Minar-e-Pakistan in the mine.',0]],TF));
 mo(80,'Make a Fact File',
  NO('Fact file checklist: ☐ a clear heading &nbsp; ☐ true facts only &nbsp; ☐ a glossary word &nbsp; ☐ a labelled picture &nbsp; ☐ a caption'),
  CH('Which sentence belongs in a fact file? Circle.',[['',['The snow leopard has thick fur.','Once upon a time a leopard could fly.'],0],['',['K2 is in Pakistan.','K2 is my best friend.'],0]]));

 addPages(S,'Reading comprehension: non-fiction',[
  pg('Non-fiction Warm-up ★','Start here if non-fiction is new. Look at a real book with a grown-up.','Tell fiction from non-fiction and know three features with support.',
   CN(['books','magnifying-glass-tilted-left'],'<b>Fiction</b> is made up, like a story about a talking cat. <b>Non-fiction</b> gives true facts, like a book about how cats live.','Fiction and non-fiction'),
   CH('A. Made up or true? Circle.',[['A lion that can fly a plane',0],['Lions live in groups called prides.',1],['A cat that speaks Urdu',0],['Cats have whiskers.',1],],['made up','true']),
   MA('B. Match the feature to its job.',['heading','caption','contents page'],['tells what a part is about','explains a picture','lists the chapters']),
   FP('C. Look and write: fiction or non-fiction?',[['dragon','A dragon who can sing: {{fiction}}'],['honeybee','How bees make honey: {{non-fiction}}']],1)),
  pg('Non-fiction Challenge ★★★','Read the text on your own first. A grown-up can help.','Retrieve facts, infer and use topic words in a non-fiction text.',
   PA('The Snow Leopard\nThe snow leopard lives high in the mountains of northern Pakistan. Its thick, grey fur keeps it warm in the freezing cold, and its spots help it hide among the rocks. Its wide paws work like snowshoes. Its long tail helps it balance on narrow ledges, and at night it wraps the tail around its face like a scarf. Snow leopards are predators: they hunt wild goats such as the ibex and the markhor. Only a few hundred snow leopards live in Pakistan, so they must be protected.'),
   F('A. Find the facts.',['Where does it live? {{high in the mountains of northern Pakistan}}','What helps it balance? {{its long tail}}','Name one animal it hunts. {{the ibex}}'],1),
   CH('B. Think. Circle the best answer.',[['Why are its spots helpful?',['they help it hide','they look pretty'],0],['Why must it be protected?',['only a few hundred are left','it is very big'],0],['Which glossary word means an animal that hunts?',['predator','prey'],0]]),
   WR('C. Write a caption for a photo of a snow leopard.',[L])),
  pg('Topic Test: Non-fiction (1)','A grown-up reads the instructions and marks the test out of 20.','Check fiction and non-fiction and text features.',
   SC(20,10,16),
   CH('1. Fiction or non-fiction? Circle. (6 marks)',[['All About Volcanoes',1],['The Elephant Who Could Fly',0],['How to Make Lemonade',1],['The Brave Little Teapot',0],['Animals of the Desert',1],['A Ghost at the Fair',0]],['fiction','non-fiction']),
   BK(['contents','glossary','index','caption']),
   F('2. Name the feature from the box. (4 marks)',['an A to Z list of topics at the back: {{index}}','words under a picture: {{caption}}','meanings of hard words: {{glossary}}','a list of chapters at the front: {{contents}}'],1),
   NO('Tip: think about where each feature is in a book.'),
   DR('Draw a labelled picture of a fruit with a caption.',95)),
  pg('Topic Test: Non-fiction (2)','Add up your marks from both pages.','Check reading and understanding a non-fiction text.',
   PA('The Markhor\nThe markhor is a wild goat with long, twisting horns. It is the national animal of Pakistan. Markhor live in the mountains of the north, where they climb steep, rocky cliffs with ease. In winter they come down to find food.'),
   CH('3. Circle the best answer. (4 marks)',[['What kind of animal is a markhor?',['a wild goat','a big cat'],0],['What are its horns like?',['twisting','straight'],0],['Where does it live?',['in the mountains','in the sea'],0],['Why does it come down in winter?',['to find food','to swim'],0]]),
   F('4. Answer. (4 marks)',['Is this fiction or non-fiction? {{non-fiction}}','The markhor is the national {{animal}} of Pakistan.','Markhor climb steep, rocky {{cliffs}}.','A good heading: {{The Markhor}}'],2),
   WR('5. Write one more question you would like to ask about the markhor. (2 marks)',[L]),
   HOW),
  pg('Word Mat: Non-fiction','Keep this mat on the table. Use it when you read.','Know the features of non-fiction and topic words.',
   TB([['contents page','front: chapters in page order'],['heading','tells what a part is about'],['caption','explains a picture'],['diagram','a labelled drawing'],['glossary','back: meanings of hard words, A to Z'],['index','back: topics A to Z with page numbers']],['feature','what it does']),
   TB([['made up by the writer','true facts'],['read from start to end','jump to the part you need'],['characters and a plot','headings, captions and diagrams']],['fiction','non-fiction']),
   TB([['habitat','a natural home'],['predator','an animal that hunts'],['prey','an animal that is hunted'],['endangered','in danger of dying out']],['topic word','meaning']),
   BK(['fact','main idea','detail','retrieve','infer']),
   WR('Name a non-fiction book you would like to read.',[L]))]);
});

/* D57: Grade 3 Urdu topics 1 to 4 (اسم؛ فعل؛ صفت؛ ضمیر).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises and passages written for the site. */
DEPTH.push(({addPages})=>{const S='g3-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔ میں ______________________ کی اور مشق کروں گا / گی۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],ZM=['ماضی','حال','مستقبل'],KS=['شخص','جگہ','جانور','چیز'],KH=['اسمِ خاص','اسمِ عام'];
 const L='____________________________________________';

 /* ---- Topic 1: اسم ---- */
 mo(1,'اسم پہچانیں',
  NO('<b>یاد رکھیں</b><br>کسی شخص، جگہ، جانور یا چیز کے نام کو <b>اسم</b> کہتے ہیں۔<br>مثالیں: ڈاکٹر، اسلام آباد، گھوڑا، پنسل'),
  CH('اور جملوں میں اسم پر دائرہ لگائیں۔',[['گھوڑا تیز دوڑتا ہے۔',['گھوڑا','تیز'],0],['امی بازار گئیں۔',['گئیں','بازار'],1],['پنکھا چل رہا ہے۔',['پنکھا','چل'],0]]),
  F('ہر جملے میں دو اسم ہیں۔ انہیں لکھیں۔',['احمد نے سیب کھایا۔ {{احمد، سیب}}','بلی چھت پر سو رہی ہے۔ {{بلی، چھت}}'],2,1));
 mo(2,'اسم کی قسمیں',
  CP('تصویر دیکھیں۔ بتائیں یہ شخص ہے، جگہ، جانور یا چیز؟',[['farmer','کسان',0],['school','اسکول',1],['camel','اونٹ',2],['umbrella-with-rain-drops','چھتری',3],['hospital','ہسپتال',1],['police-officer','سپاہی',0]],KS));
 mo(3,'جملے بنائیں',
  BK(['ڈاکٹر','چڑیا','بارش','بازار']),
  F('ڈبے میں سے اسم چن کر جملہ پورا کریں۔',['{{ڈاکٹر}} مریض کو دوا دیتا ہے۔','{{چڑیا}} درخت پر گھونسلا بناتی ہے۔','کل رات بہت {{بارش}} ہوئی۔','امی سبزی لینے {{بازار}} گئیں۔'],1,1),
  WR('ان اسموں سے بھی جملے بنائیں۔',['اسکول: ______________________','ہاتھی: ______________________']));
 addPages(S,'اسم',[
  pg('آسان مشق ★: اسم|Nouns Warm-up ★','بڑے کے ساتھ کمرے کی چیزوں کے نام لیں۔ ہر نام ایک اسم ہے۔','Trace a noun, name pictures and match nouns, with help.',
   CN(['girl','house','cat','chair'],'لڑکی، گھر، بلی، کرسی: یہ سب <b>نام</b> ہیں۔ نام کو اسم کہتے ہیں۔','اسم کیا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['اسم'],4),
   BK(['بلی','کرسی','گھر']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['cat','{{بلی}}'],['chair','{{کرسی}}'],['house','{{گھر}}']],3),
   CH('ج۔ اسم پر دائرہ لگائیں۔',[['',['کتاب','کھانا'],0],['',['میٹھا','آم'],1],['',['استاد','پڑھنا'],0]])),
  pg('مشکل مشق ★★★: اسم|Nouns Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, sort proper and common nouns and give examples.',
   NO('<b>اسمِ خاص</b>: کسی خاص شخص، جگہ یا چیز کا نام (لاہور، راوی، قائدِ اعظم)۔<br><b>اسمِ عام</b>: عام نام جو بہت سی چیزوں کے لیے ہو (شہر، دریا، لڑکا)۔'),
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['میز','کرسی','لکھنا'],2],['',['لاہور','ملتان','دریا'],2]]),
   SO('ب۔ ہر لفظ صحیح خانے میں لکھیں۔',KH,['کراچی','شہر','راوی','دریا','پاکستان','ملک'],[0,1,0,1,0,1]),
   F('ج۔ ہر اسمِ عام کے لیے ایک اسمِ خاص لکھیں۔',['شہر: {{کراچی}}','دریا: {{راوی}}','دن: {{جمعہ}}','مہینہ: {{مارچ}}'],2,1)),
  pg('جانچ: اسم (۱)|Topic Test: Nouns (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check finding nouns in sentences and sorting them by kind.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ جملے میں اسم پر دائرہ لگائیں۔ (۴ نمبر)',[['مور ناچ رہا ہے۔',['مور','ناچ'],0],['ہم نے پتنگ اڑائی۔',['اڑائی','پتنگ'],1],['دادی کہانی سناتی ہیں۔',['دادی','سناتی'],0],['پانی ٹھنڈا ہے۔',['ٹھنڈا','پانی'],1]]),
   CP('۲۔ تصویر دیکھیں۔ اسم کی قسم چنیں۔ (۶ نمبر)',[['teacher','استاد',0],['mosque','مسجد',1],['lion','شیر',2],['kite','پتنگ',3],['giraffe','زرافہ',2],['station','اسٹیشن',1]],KS)),
  pg('جانچ: اسم (۲)|Topic Test: Nouns (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check writing nouns, sorting proper and common nouns and writing a sentence.',
   F('۳۔ ہر جملے میں سے اسم لکھیں۔ (۴ نمبر)',['کسان کھیت میں ہے۔ {{کسان، کھیت}}','بچے پارک گئے۔ {{بچے، پارک}}'],1,1),
   SO('۴۔ اسمِ خاص یا اسمِ عام؟ (۴ نمبر)',KH,['اسلام آباد','لڑکا','چناب','کتاب'],[0,1,0,1]),
   WR('۵۔ اپنے گھر کے بارے میں دو جملے لکھیں۔ ہر جملے میں دو اسم ہوں۔ (۲ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: اسم|Word Mat: Nouns','یہ تختی سامنے رکھیں۔ ہر اسم پڑھیں اور اس کی قسم بتائیں۔','Know what a noun is, its kinds and proper and common nouns.',
   CN(['farmer','school','camel','pencil'],'کسان (شخص)، اسکول (جگہ)، اونٹ (جانور)، پنسل (چیز)','اسم: کسی کا نام'),
   NO('<span style="font-size:22px"><b>شخص</b>: استاد، ڈاکٹر، کسان، مالی، سپاہی، دادی<br><b>جگہ</b>: اسکول، بازار، پارک، ہسپتال، شہر، گاؤں<br><b>جانور</b>: شیر، گھوڑا، اونٹ، طوطا، بلی، زرافہ<br><b>چیز</b>: کتاب، قلم، گھڑی، چھتری، پنکھا، گیند</span>'),
   NO('<b>اسمِ خاص اور اسمِ عام</b><br>شہر، لاہور · دریا، راوی · ملک، پاکستان · پہاڑ، کے ٹو · دن، جمعہ'),
   NO('<b>یاد رکھیں</b><br>اسم سوال "کون؟" یا "کیا؟" کا جواب ہوتا ہے۔ "بڑا، میٹھا" اسم نہیں، یہ صفت ہیں۔'),
   BK(['اسم','شخص','جگہ','جانور','چیز','اسمِ خاص','اسمِ عام']))]);

 /* ---- Topic 2: فعل ---- */
 mo(4,'فعل پہچانیں',
  NO('<b>یاد رکھیں</b><br>جس لفظ سے کسی کام کا کرنا یا ہونا معلوم ہو، اسے <b>فعل</b> کہتے ہیں۔<br>اردو میں فعل عام طور پر جملے کے آخر میں آتا ہے۔'),
  BK(['دوڑ رہا','تیر رہی','اڑ رہا','لکھ رہا','سو رہا','پکا رہا']),
  FP('تصویر دیکھیں۔ کام کا لفظ لکھیں۔',[['person-running','لڑکا {{دوڑ رہا}} ہے۔'],['fish','مچھلی {{تیر رہی}} ہے۔'],['eagle','عقاب {{اڑ رہا}} ہے۔'],['writing-hand','احمد {{لکھ رہا}} ہے۔'],['sleeping-face','بچہ {{سو رہا}} ہے۔'],['cook','باورچی کھانا {{پکا رہا}} ہے۔']],3));
 mo(5,'صحیح فعل لکھیں',
  MA('ہر جانور کو اس کے کام سے ملائیں۔',['مرغا','کتا','گھوڑا','گائے','مینڈک'],['بانگ دیتا ہے','بھونکتا ہے','ہنہناتا ہے','دودھ دیتی ہے','ٹرٹراتا ہے']),
  F('جملے میں سے فعل لکھیں۔',['ہم شام کو کھیلتے ہیں۔ {{کھیلتے ہیں}}','دادا جان اخبار پڑھتے ہیں۔ {{پڑھتے ہیں}}'],1,1));
 mo(6,'زمانہ',
  CN(['hourglass-done','calendar'],'<b>ماضی</b>: جو کام ہو چکا (میں نے کھانا کھایا)۔<br><b>حال</b>: جو کام ہو رہا ہے (میں کھانا کھا رہا ہوں)۔<br><b>مستقبل</b>: جو کام ہوگا (میں کھانا کھاؤں گا)۔','تین زمانے'),
  CH('اور جملوں کا زمانہ بتائیں۔',[['کل بہت گرمی تھی۔',0],['ابو کل لاہور جائیں گے۔',2],['بچے کھیل رہے ہیں۔',1]],ZM));
 addPages(S,'فعل',[
  pg('آسان مشق ★: فعل|Verbs Warm-up ★','بڑے کے ساتھ کام کر کے دکھائیں اور ان کا نام بولیں: دوڑنا، کودنا، کھانا۔','Trace a verb, write action words from pictures and match, with help.',
   CN(['person-running','writing-hand'],'لڑکا <b>دوڑتا</b> ہے۔ لڑکی <b>لکھتی</b> ہے۔ کام بتانے والے لفظ کو فعل کہتے ہیں۔','فعل کیا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['فعل'],4),
   BK(['اڑتا','تیرتی','سوتا']),
   FP('ب۔ تصویر دیکھیں۔ فعل لکھیں۔',[['bird','پرندہ {{اڑتا}} ہے۔'],['fish','مچھلی {{تیرتی}} ہے۔'],['sleeping-face','بچہ {{سوتا}} ہے۔']],3),
   MA('ج۔ ملائیں۔',['قلم سے','آنکھ سے','کان سے'],['لکھتے ہیں','دیکھتے ہیں','سنتے ہیں'])),
  pg('مشکل مشق ★★★: فعل|Verbs Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, find the root word of a verb and change the tense.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['کھانا','پینا','میٹھا'],2],['',['دوڑا','گھوڑا','کودا'],1],['',['لکھے گا','پڑھے گا','کتاب'],2]]),
   NO('<b>مصدر</b>: فعل کی اصل شکل جس کے آخر میں "نا" آتا ہے۔ کھانا، پینا، لکھنا، سونا۔'),
   F('ب۔ ہر فعل کا مصدر لکھیں۔',['کھاتا ہے: {{کھانا}}','لکھا: {{لکھنا}}','دوڑیں گے: {{دوڑنا}}','پڑھ رہی ہے: {{پڑھنا}}'],2,1),
   F('ج۔ جملہ مستقبل میں لکھیں۔',['میں نے کتاب پڑھی۔ {{میں کتاب پڑھوں گا۔}}','ہم کرکٹ کھیل رہے ہیں۔ {{ہم کرکٹ کھیلیں گے۔}}'],1,1),
   CH('د۔ صحیح یا غلط؟',[['"دوڑیں گے" مستقبل کا فعل ہے۔',0],['"گیا" حال کا فعل ہے۔',1]],SG)),
  pg('جانچ: فعل (۱)|Topic Test: Verbs (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check finding verbs and writing verbs from pictures.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ جملے میں فعل پر دائرہ لگائیں۔ (۴ نمبر)',[['بچہ ہنستا ہے۔',['بچہ','ہنستا'],1],['امی کپڑے دھوتی ہیں۔',['دھوتی','کپڑے'],0],['گاڑی رک گئی۔',['گاڑی','رک'],1],['میں دودھ پیتا ہوں۔',['پیتا','دودھ'],0]]),
   BK(['دوڑ رہا','اڑ رہا','تیر رہی','لکھ رہا','پکا رہا','سو رہا']),
   FP('۲۔ تصویر دیکھیں۔ فعل لکھیں۔ (۶ نمبر)',[['person-running','لڑکا {{دوڑ رہا}} ہے۔'],['airplane','جہاز {{اڑ رہا}} ہے۔'],['fish','مچھلی {{تیر رہی}} ہے۔'],['writing-hand','علی {{لکھ رہا}} ہے۔'],['cook','باورچی {{پکا رہا}} ہے۔'],['sleeping-face','بچہ {{سو رہا}} ہے۔']],3)),
  pg('جانچ: فعل (۲)|Topic Test: Verbs (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check tenses, root words and writing sentences with verbs.',
   CH('۳۔ زمانہ بتائیں۔ (۴ نمبر)',[['ہم نے پھل کھائے۔',0],['بارش ہو رہی ہے۔',1],['میں کل اسکول جاؤں گی۔',2],['وہ گانا گا رہا ہے۔',1]],ZM),
   F('۴۔ مصدر لکھیں۔ (۴ نمبر)',['پیتا ہے: {{پینا}}','سویا: {{سونا}}','کھیلیں گے: {{کھیلنا}}','دیکھ رہی ہے: {{دیکھنا}}'],2,1),
   WR('۵۔ کل آپ نے کیا کیا؟ دو جملے لکھیں۔ (۲ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: فعل|Word Mat: Verbs','یہ تختی سامنے رکھیں۔ ہر فعل کو تینوں زمانوں میں بولیں۔','Know what a verb is, root words ending in نا and the three tenses.',
   CN(['person-running','writing-hand','cook'],'دوڑنا، لکھنا، پکانا: یہ سب کام ہیں۔ کام بتانے والا لفظ فعل ہے۔','فعل: کام کا لفظ'),
   NO('<span style="font-size:22px"><b>مصدر</b> (نا والی شکل): کھانا، پینا، سونا، جاگنا، پڑھنا، لکھنا، کھیلنا، دوڑنا، ہنسنا، رونا</span>'),
   NO('<span style="font-size:20px"><b>ماضی</b>: میں نے کھایا · وہ گیا · ہم کھیلے<br><b>حال</b>: میں کھاتا ہوں · وہ جا رہا ہے · ہم کھیل رہے ہیں<br><b>مستقبل</b>: میں کھاؤں گا · وہ جائے گا · ہم کھیلیں گے</span>'),
   NO('<b>یاد رکھیں</b><br>فعل جملے کے آخر میں ڈھونڈیں۔ مستقبل میں اکثر "گا، گی، گے" آتا ہے۔'),
   NO('<b>جملوں میں</b><br>بچے پارک میں <b>کھیلتے ہیں</b>۔ چڑیا <b>اڑ گئی</b>۔ امی روٹی <b>پکائیں گی</b>۔'),
   BK(['فعل','مصدر','زمانہ','ماضی','حال','مستقبل']))]);

 /* ---- Topic 3: صفت ---- */
 mo(7,'صفت پہچانیں',
  NO('<b>یاد رکھیں</b><br>جو لفظ کسی اسم کی اچھائی، برائی، رنگ، شکل، ذائقہ یا گنتی بتائے اسے <b>صفت</b> کہتے ہیں۔'),
  F('جملے میں سے صفت لکھیں۔',['یہ بہت لمبی سڑک ہے۔ {{لمبی}}','ہمارا باغ ہرا بھرا ہے۔ {{ہرا بھرا}}','علی ایک ذہین لڑکا ہے۔ {{ذہین}}'],1,1));
 mo(8,'صفت لکھیں',
  BK(['کھٹا','ٹھنڈی','بھاری','ہلکا','گرم','اونچا']),
  FP('تصویر دیکھیں۔ ڈبے میں سے صفت لکھیں۔',[['lemon','لیموں {{کھٹا}} ہوتا ہے۔'],['ice','برف {{ٹھنڈی}} ہوتی ہے۔'],['elephant','ہاتھی {{بھاری}} ہوتا ہے۔'],['feather','پر {{ہلکا}} ہوتا ہے۔'],['sun','سورج {{گرم}} ہوتا ہے۔'],['mountain','پہاڑ {{اونچا}} ہوتا ہے۔']],3));
 mo(9,'بیان کریں',
  CN(['mango'],'آم <b>پیلا</b>، <b>میٹھا</b> اور <b>رسیلا</b> ہوتا ہے۔ پیلا، میٹھا اور رسیلا تینوں صفات ہیں۔','چیز کو بیان کریں'),
  NO('<b>صفات کا ڈبہ</b><br>رنگ: لال، ہرا، نیلا، سفید · ذائقہ: میٹھا، کھٹا، نمکین، کڑوا<br>شکل: گول، لمبا، چھوٹا، بڑا · احساس: نرم، سخت، ٹھنڈا، گرم'),
  WR('ان کے لیے بھی دو صفات لکھیں۔',['برف: ________ اور ________','گلاب: ________ اور ________','میری امی: ________ اور ________']));
 addPages(S,'صفت',[
  pg('آسان مشق ★: صفت|Adjectives Warm-up ★','بڑے کے ساتھ چیزوں کو چھو کر پوچھیں: یہ کیسا ہے؟','Trace an adjective, choose describing words for pictures and match, with help.',
   CN(['red-apple','ice'],'سیب <b>لال</b> ہے۔ برف <b>ٹھنڈی</b> ہے۔ "کیسا" کا جواب دینے والا لفظ صفت ہے۔','صفت کیا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['صفت'],4),
   BK(['لال','ٹھنڈی','بڑا']),
   FP('ب۔ تصویر دیکھیں۔ صفت لکھیں۔',[['red-apple','{{لال}} سیب'],['ice','{{ٹھنڈی}} برف'],['elephant','{{بڑا}} ہاتھی']],3),
   MA('ج۔ ملائیں۔',['میٹھا','نیلا','نرم'],['شہد','آسمان','تکیہ'])),
  pg('مشکل مشق ★★★: صفت|Adjectives Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, make adjectives agree with nouns and compare.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['میٹھا','کھٹا','کرسی'],2],['',['دوڑنا','بہادر','ذہین'],0],['',['لمبا','موٹا','گھوڑا'],2]]),
   NO('<b>یاد رکھیں</b>: ا والی صفت اسم کے ساتھ بدلتی ہے۔ بڑا لڑکا، بڑی لڑکی، بڑے لڑکے۔'),
   F('ب۔ صفت کو صحیح شکل میں لکھیں۔',['(اچھا) {{اچھی}} کتاب','(کالا) {{کالے}} بادل','(نیلا) {{نیلی}} قمیص','(چھوٹا) {{چھوٹا}} بھائی'],2,1),
   F('ج۔ جملہ پورا کریں۔',['ہاتھی بڑا ہے، زرافہ اس سے {{لمبا}} ہے۔','چیتا سب جانوروں میں سب سے {{تیز}} دوڑتا ہے۔'],1,1),
   CH('د۔ صحیح یا غلط؟',[['"تین کتابیں" میں تین صفت ہے۔',0],['"میٹھا آم" میں آم صفت ہے۔',1]],SG)),
  pg('جانچ: صفت (۱)|Topic Test: Adjectives (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check finding adjectives and choosing adjectives for pictures.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ صفت پر دائرہ لگائیں۔ (۴ نمبر)',[['ٹھنڈا پانی',['پانی','ٹھنڈا'],1],['نیا جوتا',['نیا','جوتا'],0],['خوبصورت پھول',['پھول','خوبصورت'],1],['پانچ انڈے',['پانچ','انڈے'],0]]),
   BK(['کھٹا','ٹھنڈی','بھاری','ہلکا','گرم','اونچا']),
   FP('۲۔ تصویر دیکھیں۔ صفت لکھیں۔ (۶ نمبر)',[['lemon','{{کھٹا}} لیموں'],['ice','{{ٹھنڈی}} برف'],['elephant','{{بھاری}} ہاتھی'],['feather','{{ہلکا}} پر'],['fire','{{گرم}} آگ'],['mountain','{{اونچا}} پہاڑ']],3)),
  pg('جانچ: صفت (۲)|Topic Test: Adjectives (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check adjective forms, true or false and describing in sentences.',
   F('۳۔ صفت کو صحیح شکل میں لکھیں۔ (۴ نمبر)',['(لمبا) {{لمبی}} سڑک','(پیلا) {{پیلے}} پھول','(گندا) {{گندی}} قمیص','(موٹا) {{موٹا}} آدمی'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۴ نمبر)',[['صفت اسم کے بارے میں بتاتی ہے۔',0],['"لکھنا" ایک صفت ہے۔',1],['"سچا دوست" میں دوست موصوف ہے۔',0],['"کڑوا" ذائقہ بتانے والی صفت ہے۔',0]],SG),
   WR('۵۔ اپنی پسند کے پھل کو دو صفات کے ساتھ بیان کریں۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: صفت|Word Mat: Adjectives','یہ تختی سامنے رکھیں۔ چیزوں کو بیان کرتے وقت اس سے صفات چنیں۔','Know what an adjective is, kinds of adjectives and how they agree.',
   CN(['mango','lemon','ice'],'میٹھا آم، کھٹا لیموں، ٹھنڈی برف','صفت: کیسا؟ کتنا؟'),
   NO('<span style="font-size:22px"><b>رنگ</b>: لال، ہرا، نیلا، پیلا، سفید، کالا<br><b>ذائقہ</b>: میٹھا، کھٹا، نمکین، کڑوا، مزے دار<br><b>شکل اور ناپ</b>: گول، لمبا، چھوٹا، بڑا، موٹا، پتلا<br><b>خوبی</b>: بہادر، سچا، ذہین، محنتی، نیک<br><b>گنتی</b>: ایک، دو، تین، کچھ، بہت سے</span>'),
   NO('<b>صفت بدلتی ہے</b><br>بڑا گھر · بڑی گاڑی · بڑے کمرے<br>میٹھا آم · میٹھی کھیر · میٹھے بیر'),
   NO('<b>صفت اور موصوف</b>: ذہین لڑکی میں ذہین صفت ہے اور لڑکی موصوف۔'),
   BK(['صفت','موصوف','کیسا','کتنا','رنگ','ذائقہ']))]);

 /* ---- Topic 4: ضمیر ---- */
 mo(10,'ضمیر پہچانیں',
  NO('<b>یاد رکھیں</b><br>جو لفظ اسم کی جگہ آئے اسے <b>ضمیر</b> کہتے ہیں۔<br>مثالیں: میں، ہم، تم، آپ، وہ، یہ'),
  CH('اور جملوں میں ضمیر پر دائرہ لگائیں۔',[['آپ بہت اچھا پڑھاتی ہیں۔',['پڑھاتی','آپ'],1],['یہ میرا بستہ ہے۔',['یہ','بستہ'],0]]),
  F('ہر جملے میں سے ضمیر لکھیں۔',['ہم کل چڑیا گھر جائیں گے۔ {{ہم}}','تم نے کھانا کھا لیا؟ {{تم}}','وہ میری بہن ہے۔ {{وہ}}','میں روز سیر کرتا ہوں۔ {{میں}}'],2,1));
 mo(11,'نام کی جگہ ضمیر',
  CN(['woman-teacher','boy'],'استانی جی آئیں۔ <b>وہ</b> کلاس میں گئیں۔ دوسری بار نام نہیں دہرایا، "وہ" لکھ دیا۔','نام کی جگہ ضمیر'),
  BK(['وہ','ہم','آپ','وہ']),
  F('اور جملوں میں نام کی جگہ ضمیر لکھیں۔',['زینب ڈاکٹر ہے۔ {{وہ}} ہسپتال جاتی ہے۔','میں اور میرا بھائی بازار گئے۔ {{ہم}} نے پھل خریدے۔','دادا جان، {{آپ}} چائے پئیں گے؟','بچے میدان میں ہیں۔ {{وہ}} فٹ بال کھیل رہے ہیں۔'],1,1));
 mo(12,'قسمیں',
  CN(['speaking-head','ear','bust-in-silhouette'],'<b>متکلم</b>: بات کرنے والا (میں، ہم)<br><b>حاضر</b>: جس سے بات ہو (تم، آپ)<br><b>غائب</b>: جس کے بارے میں بات ہو (وہ، یہ)','ضمیر کی تین قسمیں'),
  CH('ضمیر کی قسم بتائیں۔',[['میں',0],['آپ',1],['وہ',2],['ہم',0]],['متکلم','حاضر','غائب']));
 addPages(S,'ضمیر',[
  pg('آسان مشق ★: ضمیر|Pronouns Warm-up ★','بڑے کے ساتھ اشارہ کر کے بولیں: میں، تم، وہ۔','Trace a pronoun, use pronouns for pictures and match, with help.',
   CN(['boy','girl'],'احمد کھیلتا ہے۔ <b>وہ</b> خوش ہے۔ "وہ" کا مطلب احمد۔ نام کی جگہ آنے والا لفظ ضمیر ہے۔','ضمیر کیا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['ضمیر'],4),
   BK(['وہ','میں','ہم']),
   F('ب۔ نام کی جگہ ضمیر لکھیں۔',['سارہ گا رہی ہے۔ {{وہ}} خوش ہے۔','میرا نام علی ہے۔ {{میں}} آٹھ سال کا ہوں۔','میں اور امی گھر میں ہیں۔ {{ہم}} کھانا پکا رہے ہیں۔'],1,1),
   CH('ج۔ ضمیر پر دائرہ لگائیں۔',[['',['تم','میز'],0],['',['گھر','ہم'],1]])),
  pg('مشکل مشق ★★★: ضمیر|Pronouns Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, use possessive pronouns and fix repeated names.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['میں','ہم','کتاب'],2],['',['تم','آپ','لاہور'],2],['',['وہ','میٹھا','یہ'],1]]),
   NO('<b>ملکیت بتانے والے ضمیر</b>: میرا، ہمارا، تمہارا، آپ کا، اس کا، ان کا'),
   BK(['میری','ہمارا','اس کا','آپ کی']),
   F('ب۔ جملہ پورا کریں۔',['یہ قلم میرا نہیں، احمد کا ہے۔ یہ {{اس کا}} قلم ہے۔','{{میری}} امی استانی ہیں۔','{{ہمارا}} اسکول بہت بڑا ہے۔','نانی جان، کیا یہ {{آپ کی}} عینک ہے؟'],1,1),
   F('ج۔ دوسرے جملے میں نام کی جگہ ضمیر لکھ کر دوبارہ لکھیں۔',['حامد نے پتنگ خریدی۔ حامد نے پتنگ اڑائی۔ {{اس نے پتنگ اڑائی۔}}'],1,1)),
  pg('جانچ: ضمیر (۱)|Topic Test: Pronouns (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check finding pronouns and using them in place of names.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   CH('۱۔ ضمیر پر دائرہ لگائیں۔ (۴ نمبر)',[['ہم نے پودا لگایا۔',['پودا','ہم'],1],['تم کب آؤ گے؟',['تم','کب'],0],['یہ بہت پیارا ہے۔',['پیارا','یہ'],1],['آپ کہاں رہتے ہیں؟',['آپ','کہاں'],0]]),
   F('۲۔ نام کی جگہ صحیح ضمیر لکھیں۔ (۶ نمبر)',['احمد بیمار ہے۔ {{وہ}} اسکول نہیں آیا۔','میں اور سارہ دوست ہیں۔ {{ہم}} ساتھ کھیلتے ہیں۔','ابو جان، {{آپ}} کب آئیں گے؟','میرا نام حامد ہے۔ {{میں}} تیسری جماعت میں ہوں۔','بلیاں چھت پر ہیں۔ {{وہ}} دھوپ سینک رہی ہیں۔','علی، {{تم}} نے سبق یاد کیا؟'],1,1)),
  pg('جانچ: ضمیر (۲)|Topic Test: Pronouns (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check kinds of pronouns, possessive pronouns and writing sentences.',
   CH('۳۔ ضمیر کی قسم بتائیں۔ (۳ نمبر)',[['ہم',0],['تم',1],['یہ',2]],['متکلم','حاضر','غائب']),
   CH('۴۔ صحیح لفظ چنیں۔ (۳ نمبر)',[['___ گھر قریب ہے۔',['ہم','ہمارا'],1],['___ دوست کہاں ہے؟',['تمہارا','تم'],0],['دادی جان، ___ دوا لے لیں۔',['آپ','تم'],0]]),
   WR('۵۔ اپنے دوست کے بارے میں ایک جملہ لکھیں جس میں ضمیر ہو۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: ضمیر|Word Mat: Pronouns','یہ تختی سامنے رکھیں۔ کہانی لکھتے وقت نام بار بار نہ لکھیں، ضمیر لگائیں۔','Know what a pronoun is, its three kinds and possessive pronouns.',
   CN(['speaking-head','ear','bust-in-silhouette'],'میں بولتا ہوں (متکلم)، تم سنتے ہو (حاضر)، وہ کھیلتا ہے (غائب)۔','ضمیر: نام کی جگہ'),
   NO('<span style="font-size:22px"><b>متکلم</b>: میں، ہم<br><b>حاضر</b>: تم، آپ<br><b>غائب</b>: وہ، یہ</span>'),
   NO('<span style="font-size:20px"><b>ملکیت</b>: میرا، میری · ہمارا، ہماری · تمہارا، تمہاری · آپ کا، آپ کی · اس کا، اس کی · ان کا، ان کی</span>'),
   NO('<b>یاد رکھیں</b><br>بڑوں کے لیے "آپ" بولیں۔ یہ ادب کی نشانی ہے۔<br>احمد آیا۔ وہ خوش تھا۔ (وہ = احمد)'),
   BK(['ضمیر','متکلم','حاضر','غائب','آپ','ملکیت']))]);
});

/* ===== D58: Grade 3 Urdu topics 5 to 8 (نظم: ہمدردی؛ درخواست اور خط؛ محاورے؛ حروفِ جار) ===== */
DEPTH.push(({addPages})=>{const S='g3-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔ میں ______________________ کی اور مشق کروں گا / گی۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const SG=['صحیح','غلط'],RK=['درخواست','خط'];
 const L='____________________________________________';
 const P2='پہنچوں کس طرح آشیاں تک\nہر چیز پہ چھا گیا اندھیرا\n\nسن کر بلبل کی آہ و زاری\nجگنو کوئی پاس ہی سے بولا';
 const P3='حاضر ہوں مدد کو جان و دل سے\nکیڑا ہوں اگرچہ میں ذرا سا\n\nکیا غم ہے جو رات ہے اندھیری\nمیں راہ میں روشنی کروں گا\n\nاللہ نے دی ہے مجھ کو مشعل\nچمکا کے مجھے دیا بنایا\n\nہیں لوگ وہی جہاں میں اچھے\nآتے ہیں جو کام دوسروں کے';

 /* ---- Topic 5: نظم: ہمدردی ---- */
 mo(13,'نظم پڑھیں',
  F('اور جواب لکھیں۔',['بلبل نے دن کیسے گزارا؟ {{اڑنے چگنے میں}}','"شجر" کا مطلب کیا ہے؟ {{درخت}}'],1,1),
  NO('<b>شاعر کے بارے میں</b><br>یہ نظم <b>علامہ محمد اقبال</b> نے لکھی۔ وہ سیالکوٹ میں پیدا ہوئے۔ انہیں <b>شاعرِ مشرق</b> کہتے ہیں۔ یہ نظم ان کی کتاب <b>بانگِ درا</b> میں ہے۔'));
 mo(14,'کہانی سمجھیں',
  NO('<b>نظم کے اگلے شعر</b>'),
  PA(P2),
  CH('صحیح یا غلط؟',[['جگنو نے مدد کرنے سے انکار کر دیا۔',1],['بلبل اپنے آشیانے تک جانا چاہتا تھا۔',0],['نظم کا سبق ہے کہ دوسروں کے کام آئیں۔',0]],SG));
 mo(15,'معنی',
  MA('اور لفظ ملائیں۔',['آشیاں','آہ و زاری','مشعل','جہاں'],['گھونسلا','رونا دھونا','روشنی','دنیا']),
  BK(['تنہا','اداس','آشیانے']),
  F('ڈبے میں سے لفظ چن کر جملہ پورا کریں۔',['چڑیا شام کو اپنے {{آشیانے}} میں لوٹ آئی۔','دوست کے بغیر علی {{تنہا}} بیٹھا تھا۔','کھلونا ٹوٹا تو بچہ {{اداس}} ہو گیا۔'],1,1));
 addPages(S,'نظم: ہمدردی',[
  pg('آسان مشق ★: نظم ہمدردی|Poem Warm-up ★','بڑے کے ساتھ نظم کی کہانی سنائیں اور تصویروں پر انگلی رکھیں۔','Trace a word, name pictures from the poem and match, with help.',
   CN(['bird','crescent-moon','sparkles'],'رات کو ایک <b>بلبل</b> راستہ بھول گیا۔ ایک <b>جگنو</b> نے روشنی کر کے اسے گھر پہنچایا۔ دوسروں کی مدد کرنا <b>ہمدردی</b> ہے۔','نظم کی کہانی'),
   TR('الف۔ لفظ پر لکھیں۔',['ہمدردی'],4),
   BK(['بلبل','درخت','گھونسلا']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['bird','{{بلبل}}'],['deciduous-tree','{{درخت}}'],['nest-with-eggs','{{گھونسلا}}']],3),
   MA('ج۔ ملائیں۔',['بلبل','جگنو','رات'],['اداس تھا','روشنی لایا','اندھیری تھی'])),
  pg('مشکل مشق ★★★: نظم ہمدردی|Poem Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Complete lines, explain meanings and think about the message.',
   F('الف۔ نظم کا مصرع پورا کریں۔',['ٹہنی پہ کسی شجر کی {{تنہا}}','بلبل تھا کوئی {{اداس}} بیٹھا','کیا غم ہے جو رات ہے {{اندھیری}}','میں راہ میں {{روشنی}} کروں گا'],2,1),
   CH('ب۔ کون سا لفظ الگ ہے؟',[['',['شجر','درخت','پیڑ','جگنو'],3],['',['اداس','غمگین','خوش','دکھی'],2]]),
   F('ج۔ اپنے لفظوں میں مطلب لکھیں۔',['"رات سر پہ آئی" {{رات ہو گئی}}','"کیڑا ہوں اگرچہ میں ذرا سا" {{میں چھوٹا سا کیڑا ہوں}}'],1,1),
   CH('د۔ صحیح یا غلط؟',[['جگنو چھوٹا تھا اس لیے مدد نہیں کر سکتا تھا۔',1],['نظم میں "مشعل" سے مراد جگنو کی روشنی ہے۔',0],['اچھے لوگ وہ ہیں جو دوسروں کے کام آئیں۔',0]],SG)),
  pg('جانچ: نظم ہمدردی (۱)|Topic Test: Poem (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check understanding of the poem and word meanings.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ صحیح جواب پر دائرہ لگائیں۔ (۴ نمبر)',[['بلبل کہاں بیٹھا تھا؟',['ٹہنی پر','چھت پر'],0],['بلبل اداس کیوں تھا؟',['رات ہو گئی تھی','بھوک لگی تھی'],0],['مدد کس نے کی؟',['جگنو نے','کوے نے'],0],['جگنو کے پاس کیا تھا؟',['روشنی','دانہ'],0]]),
   MA('۲۔ لفظ کو معنی سے ملائیں۔ (۶ نمبر)',['شجر','تنہا','اداس','آشیاں','مشعل','جہاں'],['درخت','اکیلا','غمگین','گھونسلا','روشنی','دنیا']),
   NO('یاد رکھیں: جواب سے پہلے سوال دو بار پڑھیں۔')),
  pg('جانچ: نظم ہمدردی (۲)|Topic Test: Poem (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check completing lines, true or false and the message of the poem.',
   F('۳۔ مصرع پورا کریں۔ (۴ نمبر)',['اڑنے چگنے میں دن {{گزارا}}','ہر چیز پہ چھا گیا {{اندھیرا}}','جگنو کوئی پاس ہی سے {{بولا}}','چمکا کے مجھے دیا {{بنایا}}'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۴ نمبر)',[['یہ نظم علامہ اقبال کی ہے۔',0],['بلبل دن میں راستہ بھولا۔',1],['جگنو نے کہا: میں راہ میں روشنی کروں گا۔',0],['جگنو بہت بڑا تھا۔',1]],SG),
   WR('۵۔ اس نظم سے ہمیں کیا سبق ملتا ہے؟ ایک جملہ لکھیں۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: نظم ہمدردی|Word Mat: Poem','یہ تختی سامنے رکھیں۔ نظم پڑھتے وقت مشکل لفظ یہاں دیکھیں۔','Know the poem words, the poet and the message of the poem.',
   CN(['bird','sparkles','nest-with-eggs'],'بلبل اداس تھا، جگنو نے روشنی کی، بلبل گھر پہنچ گیا۔','نظم: ہمدردی'),
   TB([['شجر','درخت'],['تنہا','اکیلا'],['اداس','غمگین'],['آشیاں','گھونسلا'],['آہ و زاری','رونا دھونا'],['مشعل','روشنی'],['جہاں','دنیا']],['لفظ','معنی']),
   NO('<b>شاعر</b>: علامہ محمد اقبال (شاعرِ مشرق) · <b>کتاب</b>: بانگِ درا'),
   NO('<b>نظم کا سبق</b><br>ہیں لوگ وہی جہاں میں اچھے<br>آتے ہیں جو کام دوسروں کے'),
   )]);

 /* ---- Topic 6: درخواست اور خط ---- */
 mo(16,'چھٹی کی درخواست',
  NO('<b>نمونہ</b>: بخدمت جناب پرنسپل صاحب، گورنمنٹ پرائمری اسکول، لاہور<br>جناب عالی! گزارش ہے کہ مجھے کل رات سے تیز بخار ہے۔ مہربانی فرما کر مجھے دو دن کی چھٹی دی جائے۔<br>آپ کا فرمانبردار شاگرد، علی احمد، جماعت سوم · ۳ دسمبر'),
  CH('صحیح جواب چنیں۔',[['علی کو کیا ہوا تھا؟',['بخار','چوٹ'],0],['کتنے دن کی چھٹی مانگی؟',['دو دن','پانچ دن'],0]]));
 mo(17,'خط کے حصے',
  NO('<b>نمونہ</b>: ہاسٹل، مری · ۵ دسمبر<br>پیاری امی جان، السلام علیکم! میں یہاں خیریت سے ہوں۔ کل ہم برف دیکھنے گئے۔ آپ کی بہت یاد آتی ہے۔<br>والسلام، آپ کا بیٹا، حامد'),
  F('خط میں سے ڈھونڈ کر لکھیں۔',['خط کس کو لکھا؟ {{امی جان کو}}','خط کس نے لکھا؟ {{حامد نے}}'],2,1),
  SO('یہ بات درخواست میں آتی ہے یا خط میں؟',RK,['جناب عالی','پیاری امی جان','آپ کا فرمانبردار شاگرد','آپ کی بہت یاد آتی ہے'],[0,1,0,1]));
 mo(18,'دادی کے نام خط',
  NO('<b>خط میں کیا لکھیں؟</b><br>۱۔ اپنا حال بتائیں · ۲۔ دادی جان کا حال پوچھیں · ۳۔ اسکول کی کوئی خبر · ۴۔ ملنے کی خواہش · ۵۔ دعا کی درخواست'),
  BK(['خیریت','یاد آتی ہے','دعاؤں میں یاد رکھیے گا','والسلام']),
  DR('لفافے پر دادی جان کا نام اور پتہ لکھیں۔',150));
 addPages(S,'درخواست اور خط',[
  pg('آسان مشق ★: درخواست اور خط|Letters Warm-up ★','بڑے کے ساتھ کوئی پرانا خط یا کارڈ دیکھیں اور اس کے حصے پڑھیں۔','Trace a word, name letter things from pictures and match openings, with help.',
   CN(['envelope','writing-hand','post-office'],'ہم <b>خط</b> لکھتے ہیں، <b>لفافے</b> میں ڈالتے ہیں اور <b>ڈاک خانے</b> سے بھیجتے ہیں۔','خط کیسے جاتا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['خط'],5),
   BK(['لفافہ','قلم','ڈاک خانہ']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['envelope','{{لفافہ}}'],['fountain-pen','{{قلم}}'],['post-office','{{ڈاک خانہ}}']],3),
   MA('ج۔ ملائیں: خط کیسے شروع کریں؟',['امی کو','استاد کو','دوست کو'],['پیاری امی جان','محترم استاد صاحب','پیارے دوست'])),
  pg('مشکل مشق ★★★: درخواست اور خط|Letters Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Spot mistakes, order the parts of an application and choose formal words.',
   F('الف۔ درخواست کے حصوں کو ترتیب سے نمبر دیں۔',['جناب عالی {{۲}}','بخدمت جناب پرنسپل صاحب {{۱}}','آپ کا فرمانبردار شاگرد {{۴}}','گزارش ہے کہ ... {{۳}}'],2,1),
   CH('ب۔ درخواست کے لیے صحیح جملہ چنیں۔',[['',['مجھے چھٹی دے دو۔','مہربانی فرما کر مجھے چھٹی دی جائے۔'],1],['',['جناب عالی!','ارے بھائی!'],0],['',['آپ کا فرمانبردار شاگرد','تمہارا یار'],0]]),
   CH('ج۔ غلطی ڈھونڈیں: کون سا حصہ ٹھیک نہیں؟',[['دادی جان کے خط میں "جناب عالی" لکھا۔',['ٹھیک','ٹھیک نہیں'],1],['پرنسپل کی درخواست میں تاریخ لکھی۔',['ٹھیک','ٹھیک نہیں'],0]]),
   NO('<b>یاد رکھیں</b>: درخواست میں ادب کے الفاظ: گزارش ہے، مہربانی فرما کر، عنایت ہوگی۔ خط میں پیار کے الفاظ: پیاری، یاد آتی ہے، دعا۔')),
  pg('جانچ: درخواست اور خط (۱)|Topic Test: Letters (1)','بڑے سوال پڑھ کر سنائیں اور ۱۹ میں سے نمبر دیں۔','Check the parts of an application and the words it uses.',
   SC('۱۹','۸','۹','۱۴','۱۵','۱۹'),
   BK(['بخدمت','جناب عالی','گزارش','مہربانی','فرمانبردار']),
   F('۱۔ درخواست کی خالی جگہیں پُر کریں۔ (۵ نمبر)',['{{بخدمت}} جناب ہیڈ مسٹریس صاحبہ','{{جناب عالی}}!','{{گزارش}} ہے کہ میری بہن کی شادی ہے۔','{{مہربانی}} فرما کر مجھے تین دن کی چھٹی دی جائے۔','آپ کی {{فرمانبردار}} شاگرد'],1,1),
   CH('۲۔ درخواست یا خط؟ (۴ نمبر)',[['پیارے ماموں جان، السلام علیکم!',1],['بخدمت جناب پرنسپل صاحب',0],['آپ کی بہت یاد آتی ہے۔',1],['چھٹی عنایت فرمائی جائے۔',0]],RK)),
  pg('جانچ: درخواست اور خط (۲)|Topic Test: Letters (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check letter parts, the order of a letter and writing a short letter.',
   F('۳۔ خط کے حصوں کو ترتیب سے نمبر دیں۔ (۴ نمبر)',['اصل بات {{۳}}','پتہ اور تاریخ {{۱}}','والسلام اور نام {{۴}}','پیارے بھائی جان، السلام علیکم {{۲}}'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۳ نمبر)',[['خط کے آخر میں تاریخ لکھتے ہیں۔',1],['خط کے شروع میں سلام لکھتے ہیں۔',0],['دوست کو "جناب عالی" لکھتے ہیں۔',1]],SG),
   WR('۵۔ اپنے دوست کو عید مبارک کا چھوٹا سا خط لکھیں۔ (۳ نمبر)',['پیارے / پیاری ________، السلام علیکم!',L,'آپ کا دوست / آپ کی دوست ________']),
   HOW),
  pg('الفاظ کی تختی: درخواست اور خط|Word Mat: Letters','یہ تختی سامنے رکھیں۔ درخواست یا خط لکھتے وقت یہاں سے الفاظ لیں۔','Know the parts and words of an application and an informal letter.',
   CN(['envelope','writing-hand','post-office'],'درخواست بڑوں سے کچھ مانگنے کے لیے، خط اپنوں کو حال بتانے کے لیے۔','درخواست اور خط'),
   TB([['بخدمت جناب ...','پیاری امی جان / پیارے دوست'],['جناب عالی!','السلام علیکم!'],['گزارش ہے کہ ...','میں خیریت سے ہوں۔'],['مہربانی فرما کر ...','آپ کی یاد آتی ہے۔'],['آپ کا فرمانبردار شاگرد','والسلام، آپ کا بیٹا / آپ کی بیٹی'],['نام، جماعت، تاریخ','پتہ اور تاریخ (اوپر)']],['درخواست','خط']),
   NO('<b>درخواست کی ترتیب</b>: بخدمت ← جناب عالی ← گزارش ← مہربانی ← فرمانبردار ← نام اور تاریخ'),
   NO('<b>خط کی ترتیب</b>: پتہ اور تاریخ ← القاب (پیاری امی جان) ← سلام ← اصل بات ← والسلام اور نام'),
   BK(['درخواست','خط','لفافہ','پتہ','تاریخ','القاب','والسلام']))]);

 /* ---- Topic 7: محاورے ---- */
 mo(19,'معنی ملائیں',
  NO('<b>یاد رکھیں</b><br>دو یا زیادہ لفظ مل کر جب اپنے اصل معنی کے بجائے کوئی اور مطلب دیں تو اسے <b>محاورہ</b> کہتے ہیں۔<br>مثال: "ناک میں دم کرنا" کا مطلب ناک سے کوئی تعلق نہیں، اس کا مطلب ہے بہت تنگ کرنا۔'),
  MA('اور محاورے ملائیں۔',['آگ بگولا ہونا','منہ میں پانی آنا','ہاتھ بٹانا','آنکھ لگنا'],['بہت غصے میں آنا','کھانے کو دل چاہنا','مدد کرنا','نیند آ جانا']),
  CH('صحیح مطلب چنیں۔',[['پھولے نہ سمانا',['بہت خوش ہونا','پھول توڑنا'],0],['ہوا سے باتیں کرنا',['بہت تیز دوڑنا','ہوا سے بولنا'],0]]));
 mo(20,'جملے میں',
  BK(['ہاتھ بٹاتی','منہ میں پانی','آگ بگولا','ہوا سے باتیں']),
  F('اور جملے مکمل کریں۔',['زینب گھر کے کاموں میں امی کا {{ہاتھ بٹاتی}} ہے۔','گرم جلیبیاں دیکھ کر {{منہ میں پانی}} آ گیا۔','شیشہ ٹوٹا دیکھ کر ابو {{آگ بگولا}} ہو گئے۔','گھوڑا {{ہوا سے باتیں}} کرنے لگا۔'],1,1),
  CP('تصویر دیکھیں۔ کون سا محاورہ ملتا ہے؟',[['horse','تیز دوڑتا گھوڑا',0],['sleeping-face','سوتا بچہ',1],['fire','غصہ',2]],['ہوا سے باتیں کرنا','آنکھ لگنا','آگ بگولا ہونا']));
 mo(21,'اپنا جملہ',
  NO('<b>محاوروں کا ڈبہ</b><br>آنکھوں کا تارا (بہت پیارا) · ناک میں دم کرنا (بہت تنگ کرنا)<br>ہاتھ پاؤں مارنا (کوشش کرنا) · دل باغ باغ ہونا (بہت خوش ہونا)<br>ہاتھ بٹانا (مدد کرنا) · منہ میں پانی آنا (کھانے کو دل چاہنا)'),
  WR('ڈبے میں سے چار اور محاوروں سے جملے بنائیں۔',['۱۔ '+L,'۲۔ '+L,'۳۔ '+L,'۴۔ '+L]),
  DR('مزے کی تصویر: "ناک میں دم کرنا" کے لفظی معنی کی تصویر بنائیں۔',130));
 addPages(S,'محاورے',[
  pg('آسان مشق ★: محاورے|Idioms Warm-up ★','بڑے کے ساتھ ہر محاورہ بولیں اور اس کا مطلب کر کے دکھائیں۔','Trace a word, match easy idioms with pictures and choose meanings, with help.',
   CN(['smiling-face-with-smiling-eyes','handshake'],'"دل باغ باغ ہونا" یعنی بہت خوش ہونا۔ "ہاتھ بٹانا" یعنی مدد کرنا۔ محاورے کا مطلب لفظوں سے الگ ہوتا ہے۔','محاورہ کیا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['محاورہ'],4),
   CP('ب۔ تصویر دیکھیں اور صحیح محاورہ چنیں۔',[['smiling-face-with-smiling-eyes','خوش بچہ',0],['handshake','مدد',1],['sleeping-face','نیند',2]],['دل باغ باغ ہونا','ہاتھ بٹانا','آنکھ لگنا']),
   MA('ج۔ ملائیں۔',['آنکھوں کا تارا','ہاتھ بٹانا','آنکھ لگنا'],['بہت پیارا','مدد کرنا','نیند آنا'])),
  pg('مشکل مشق ★★★: محاورے|Idioms Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Use idioms in the right place, find wrong uses and explain harder idioms.',
   MA('الف۔ ان مشکل محاوروں کو معنی سے ملائیں۔',['دانتوں تلے انگلی دبانا','ایڑی چوٹی کا زور لگانا','کان کھڑے ہونا','آسمان سر پر اٹھانا'],['حیران ہونا','پوری کوشش کرنا','ہوشیار ہو جانا','بہت شور کرنا']),
   CH('ب۔ محاورہ صحیح جگہ لگا ہے یا غلط؟',[['امتحان میں اول آ کر میرا دل باغ باغ ہو گیا۔',0],['بھائی نے کام میں ہاتھ بٹایا تو امی آگ بگولا ہو گئیں۔',1],['جادوگر کا کرتب دیکھ کر سب نے دانتوں تلے انگلی دبا لی۔',0],['بچوں نے کلاس میں آسمان سر پر اٹھا لیا تو استاد خوش ہوئے۔',1]],SG),
   F('ج۔ محاورہ لکھیں۔',['جب کوئی بہت محنت کرے: {{ایڑی چوٹی کا زور لگانا}}','جب کوئی بہت تنگ کرے: {{ناک میں دم کرنا}}'],1,1)),
  pg('جانچ: محاورے (۱)|Topic Test: Idioms (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check matching idioms to meanings and choosing the right meaning.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   MA('۱۔ محاورے کو معنی سے ملائیں۔ (۶ نمبر)',['آنکھوں کا تارا','ناک میں دم کرنا','ہاتھ پاؤں مارنا','دل باغ باغ ہونا','آگ بگولا ہونا','آنکھ لگنا'],['بہت پیارا','بہت تنگ کرنا','کوشش کرنا','بہت خوش ہونا','بہت غصے میں آنا','نیند آ جانا']),
   CH('۲۔ صحیح مطلب چنیں۔ (۴ نمبر)',[['ہاتھ بٹانا',['مدد کرنا','ہاتھ دھونا'],0],['منہ میں پانی آنا',['کھانے کو دل چاہنا','پیاس لگنا'],0],['ہوا سے باتیں کرنا',['بہت تیز دوڑنا','باتیں کرنا'],0],['پھولے نہ سمانا',['بہت خوش ہونا','پھول لگانا'],0]])),
  pg('جانچ: محاورے (۲)|Topic Test: Idioms (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check using idioms in sentences and writing your own sentence.',
   BK(['ہاتھ بٹایا','ناک میں دم','آگ بگولا']),
   F('۳۔ صحیح محاورہ لکھ کر جملہ مکمل کریں۔ (۳ نمبر)',['بلی نے سب کا {{ناک میں دم}} کر دیا۔','میں نے کام میں امی کا {{ہاتھ بٹایا}}۔','جھوٹ سن کر ابو {{آگ بگولا}} ہو گئے۔'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۳ نمبر)',[['"آنکھ لگنا" یعنی نیند آنا۔',0],['"دل باغ باغ ہونا" یعنی باغ میں جانا۔',1],['محاورے سے بات مزے دار بنتی ہے۔',0]],SG),
   WR('۵۔ کسی ایک محاورے سے اپنا جملہ بنائیں۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: محاورے|Word Mat: Idioms','یہ تختی سامنے رکھیں۔ کہانی اور مضمون میں ایک محاورہ ضرور لگائیں۔','Know common Urdu idioms and their meanings.',
   CN(['smiling-face-with-smiling-eyes','fire','horse'],'دل باغ باغ ہونا، آگ بگولا ہونا، ہوا سے باتیں کرنا','محاورہ: لفظ کچھ، مطلب کچھ'),
   TB([['آنکھوں کا تارا','بہت پیارا'],['ناک میں دم کرنا','بہت تنگ کرنا'],['ہاتھ پاؤں مارنا','کوشش کرنا'],['دل باغ باغ ہونا','بہت خوش ہونا'],['آگ بگولا ہونا','بہت غصے میں آنا'],['منہ میں پانی آنا','کھانے کو دل چاہنا'],['ہاتھ بٹانا','مدد کرنا'],['آنکھ لگنا','نیند آ جانا'],['ہوا سے باتیں کرنا','بہت تیز دوڑنا'],['دانتوں تلے انگلی دبانا','حیران ہونا']],['محاورہ','مطلب']),
   NO('<b>یاد رکھیں</b>: محاورے میں فعل بدل سکتا ہے: آگ بگولا ہونا، وہ آگ بگولا ہو گئے، میں آگ بگولا ہوا۔'),
   BK(['محاورہ','مطلب','جملہ','لفظی معنی']))]);

 /* ---- Topic 8: حروفِ جار ---- */
 mo(22,'پہچانیں',
  NO('<b>یاد رکھیں</b><br>جو لفظ دو اسموں کا تعلق بتائیں انہیں <b>حروفِ جار</b> کہتے ہیں۔<br>مثالیں: میں، پر، سے، تک، کو، کا، کی، کے<br>اردو میں حرفِ جار اسم کے بعد آتا ہے: میز <b>پر</b>، گھر <b>میں</b>۔'),
  CH('اور جملوں میں حرفِ جار پر دائرہ لگائیں۔',[['یہ علی کا بستہ ہے۔',['کا','بستہ'],0],['امی نے بچے کو دودھ دیا۔',['دودھ','کو'],1],['پنکھا چھت پر لگا ہے۔',['پنکھا','پر'],1]]),
  F('ہر جملے میں سے حرفِ جار لکھیں۔',['چڑیا گھونسلے میں ہے۔ {{میں}}','وہ پانی سے کھیل رہا ہے۔ {{سے}}'],2,1));
 mo(23,'خالی جگہ',
  BK(['میں','پر','سے','تک','کی','کو']),
  FP('تصویر دیکھیں۔ ڈبے میں سے حرفِ جار لکھیں۔',[['fish','مچھلی پانی {{میں}} تیرتی ہے۔'],['bird','پرندہ درخت {{پر}} بیٹھا ہے۔'],['bus','بس لاہور {{سے}} آئی۔'],['school','ہم اسکول {{تک}} پیدل گئے۔'],['cat','یہ سارہ {{کی}} بلی ہے۔'],['glass-of-milk','امی نے مجھ {{کو}} دودھ دیا۔']],2),
  );
 mo(24,'جملے بنائیں',
  NO('<b>جگہ بتانے والے الفاظ</b><br>کے اوپر · کے نیچے · کے اندر · کے باہر · کے پاس · کے پیچھے · کے آگے<br>مثال: گیند میز <b>کے نیچے</b> ہے۔ بلی دروازے <b>کے پیچھے</b> ہے۔'),
  WR('ان سے بھی جملے بنائیں۔',['پر: ______________________','تک: ______________________','کو: ______________________','کے نیچے: ______________________']),
  DR('اپنے کمرے کی تصویر بنائیں۔ نیچے دو جملے لکھیں کہ کون سی چیز کہاں ہے۔',120));
 addPages(S,'حروفِ جار',[
  pg('آسان مشق ★: حروفِ جار|Prepositions Warm-up ★','بڑے کے ساتھ ایک کھلونا میز پر، ڈبے میں اور کرسی کے نیچے رکھیں اور بولیں۔','Trace a word, use میں، پر، سے with pictures and match, with help.',
   CN(['package','teddy-bear'],'بھالو ڈبے <b>میں</b> ہے۔ بھالو ڈبے <b>پر</b> ہے۔ "میں، پر" جگہ بتاتے ہیں۔','حرفِ جار کیا ہے؟'),
   TR('الف۔ لفظ پر لکھیں۔',['حرفِ جار'],3),
   BK(['میں','پر','سے']),
   FP('ب۔ تصویر دیکھیں۔ لکھیں۔',[['fish','مچھلی پانی {{میں}} ہے۔'],['bird','چڑیا شاخ {{پر}} ہے۔'],['airplane','جہاز کراچی {{سے}} آیا۔']],3),
   CH('ج۔ حرفِ جار پر دائرہ لگائیں۔',[['',['پر','گھر'],0],['',['بلی','میں'],1],['',['سے','کتاب'],0]])),
  pg('مشکل مشق ★★★: حروفِ جار|Prepositions Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Fix wrong prepositions, choose کا، کی، کے and complete a passage.',
   NO('<b>کا، کی، کے</b>: اگلا اسم مذکر ہو تو "کا" (علی کا قلم)، مؤنث ہو تو "کی" (علی کی کتاب)، جمع یا ادب کے لیے "کے" (علی کے جوتے)۔'),
   BK(['کا','کی','کے']),
   F('الف۔ کا، کی یا کے لکھیں۔',['احمد {{کا}} بستہ','سارہ {{کی}} گڑیا','دادا جان {{کے}} جوتے','شیر {{کی}} دم'],2,1),
   F('ب۔ غلط حرفِ جار کاٹ کر صحیح لکھیں۔',['مچھلی پانی پر رہتی ہے۔ {{میں}}','میں نے دوست سے تحفہ دیا۔ {{کو}}','وہ صبح سے شام میں سویا۔ {{تک}}'],1,1),
   F('ج۔ عبارت پوری کریں۔',['علی صبح گھر {{سے}} نکلا۔ وہ اسکول {{تک}} پیدل گیا۔ کلاس {{میں}} اس نے بستہ میز {{پر}} رکھا۔'],1,1)),
  pg('جانچ: حروفِ جار (۱)|Topic Test: Prepositions (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check finding prepositions and using them with pictures.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ حرفِ جار پر دائرہ لگائیں۔ (۴ نمبر)',[['قلم بستے میں ہے۔',['میں','قلم'],0],['ہم پارک تک گئے۔',['پارک','تک'],1],['یہ امی کی چادر ہے۔',['کی','چادر'],0],['بارش سے زمین گیلی ہے۔',['زمین','سے'],1]]),
   BK(['میں','پر','سے','تک','کو','کا']),
   FP('۲۔ تصویر دیکھیں۔ حرفِ جار لکھیں۔ (۶ نمبر)',[['fish','مچھلی پانی {{میں}} ہے۔'],['bird','چڑیا درخت {{پر}} ہے۔'],['bus','بس پشاور {{سے}} آئی۔'],['person-walking','وہ دروازے {{تک}} گیا۔'],['dog','ابو نے کتے {{کو}} روٹی دی۔'],['soccer-ball','یہ حامد {{کا}} فٹ بال ہے۔']],2)),
  pg('جانچ: حروفِ جار (۲)|Topic Test: Prepositions (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check کا، کی، کے, true or false and writing a sentence.',
   F('۳۔ کا، کی یا کے لکھیں۔ (۴ نمبر)',['علی {{کی}} قمیص','امی {{کی}} کرسی','بچوں {{کے}} کھلونے','دادی {{کا}} کمرہ'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۴ نمبر)',[['"میں، پر، سے" حروفِ جار ہیں۔',0],['اردو میں حرفِ جار اسم سے پہلے آتا ہے۔',1],['"کتاب" ایک حرفِ جار ہے۔',1],['"تک" بتاتا ہے کہ کہاں تک۔',0]],SG),
   WR('۵۔ اپنے بستے کے بارے میں ایک جملہ لکھیں جس میں حرفِ جار ہو۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: حروفِ جار|Word Mat: Prepositions','یہ تختی سامنے رکھیں۔ جملے لکھتے وقت صحیح حرفِ جار چنیں۔','Know the common Urdu prepositions, کا، کی، کے and place words.',
   CN(['fish','bird','bus'],'مچھلی پانی میں · چڑیا درخت پر · بس لاہور سے','حرفِ جار: تعلق بتانے والا لفظ'),
   TB([['میں','اندر','بلی کمرے میں ہے۔'],['پر','اوپر','کتاب میز پر ہے۔'],['سے','کہاں سے','وہ گھر سے آیا۔'],['تک','کہاں تک','ہم پارک تک گئے۔'],['کو','کس کو','امی کو خط لکھا۔'],['کا، کی، کے','کس کا','علی کا قلم، علی کی کتاب']],['حرفِ جار','کیا بتاتا ہے','مثال']),
   NO('<b>جگہ بتانے والے الفاظ</b>: کے اوپر · کے نیچے · کے اندر · کے باہر · کے پاس · کے پیچھے · کے آگے'),
   NO('<b>یاد رکھیں</b>: حرفِ جار اسم کے بعد آتا ہے: گھر میں، میز پر، اسکول سے۔'),
   BK(['حروفِ جار','میں','پر','سے','تک','کو','کا، کی، کے']))]);
});

/* ===== D59: Grade 3 Urdu topics 9 to 12 (مضمون: میرا اسکول؛ کہانی: محنت کا پھل؛ زمانہ؛ رموزِ اوقاف) ===== */
DEPTH.push(({addPages})=>{const S='g3-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔ میں ______________________ کی اور مشق کروں گا / گی۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const SG=['صحیح','غلط'],T3=['ماضی','حال','مستقبل'],PT=['تعارف','تفصیل','اختتام'];
 const L='____________________________________________';

 /* ---- Topic 9: مضمون: میرا اسکول ---- */
 mo(25,'خیالات',
  CN(['school','woman-teacher','books'],'مضمون لکھنے سے پہلے <b>خیالات</b> جمع کریں۔ سوچیں: اسکول <b>کہاں</b> ہے؟ وہاں <b>کون</b> ہے؟ وہاں <b>کیا</b> ہوتا ہے؟ وہ <b>کیسا</b> ہے؟','خیالات جمع کریں'),
  
  
  
  WR('میرے اسکول کی تین اچھی باتیں',['۱۔ '+L,'۲۔ '+L,'۳۔ '+L]));
 mo(26,'ترتیب',
  NO('<b>مضمون کے تین حصے</b><br>۱۔ <b>تعارف</b>: اسکول کا نام اور جگہ۔<br>۲۔ <b>تفصیل</b>: عمارت، اساتذہ، مضامین اور کھیل۔<br>۳۔ <b>اختتام</b>: مجھے اپنا اسکول کیوں پسند ہے۔'),
  CH('یہ جملہ مضمون کے کس حصے کا ہے؟',[['میرا اسکول شہر کے بیچ میں ہے۔',PT,0],['اسکول میں ہر سال کھیلوں کا دن ہوتا ہے۔',PT,1],['مجھے اپنے اسکول پر فخر ہے۔',PT,2],['ہماری کلاس میں تیس بچے ہیں۔',PT,1],['میرے اسکول کا نام گلشن پبلک اسکول ہے۔',PT,0]]));
 mo(27,'مضمون لکھیں',
  BK(['کشادہ','مہربان','ہرا بھرا']),
  F('مضمون کے لیے اچھے لفظ: ڈبے میں سے صفت چن کر لکھیں۔',['کلاس کے کمرے بڑے اور {{کشادہ}} ہیں۔','ہماری استانی بہت {{مہربان}} ہیں۔','اسکول کا باغ {{ہرا بھرا}} ہے۔'],1,1),
  NO('<b>اپنا مضمون جانچیں</b><br>☐ پہلا جملہ اسکول کا نام بتاتا ہے۔ ☐ ہر جملہ نئی بات بتاتا ہے۔<br>☐ میں نے دو صفت لکھیں۔ ☐ آخری جملہ بتاتا ہے کہ اسکول کیوں پسند ہے۔ ☐ ہر جملے کے آخر میں ختمہ (۔) ہے۔'));
 addPages(S,'مضمون: میرا اسکول',[
  pg('آسان مشق ★: میرا اسکول|Essay Warm-up ★','بڑے کے ساتھ اسکول کی باتیں کریں، پھر ڈبے سے لفظ لے کر لکھیں۔','Trace a word, name school things from pictures and complete easy sentences, with help.',
   CN(['school','woman-teacher','child'],'یہ میرا <b>اسکول</b> ہے۔ یہاں میری <b>استانی</b> پڑھاتی ہیں۔ میں یہاں <b>پڑھتا</b> اور <b>کھیلتا</b> ہوں۔','میرا اسکول'),
   TR('الف۔ لفظ پر لکھیں۔',['اسکول'],4),
   BK(['استانی','کتاب','بستہ','گھنٹی']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['woman-teacher','{{استانی}}'],['open-book','{{کتاب}}'],['backpack','{{بستہ}}'],['bell','{{گھنٹی}}']],2)),
  pg('مشکل مشق ★★★: میرا اسکول|Essay Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Spot weak sentences, improve sentences with adjectives and plan an essay.',
   NO('<b>نمونہ مضمون</b>: میرا اسکول شہر کے ایک خاموش حصے میں ہے۔ اس کی عمارت سفید اور کشادہ ہے۔ ہمارے پاس ایک بڑا کتب خانہ اور ہرا بھرا میدان ہے۔ میری استانیاں محنت سے پڑھاتی ہیں۔ مجھے اپنا اسکول بہت پسند ہے۔'),
   CH('الف۔ کون سا جملہ "میرا اسکول" کے مضمون میں نہیں آنا چاہیے؟',[['',['اسکول میں ایک کتب خانہ ہے۔','میرے ماموں کی گاڑی نیلی ہے۔','ہماری کلاس روشن ہے۔'],1]]),
   F('ب۔ نمونہ مضمون میں سے ڈھونڈیں۔',['عمارت کیسی ہے؟ {{سفید اور کشادہ}}','میدان کیسا ہے؟ {{ہرا بھرا}}','اختتام کا جملہ: {{مجھے اپنا اسکول بہت پسند ہے۔}}'],1,1),
   WR('ج۔ صفت لگا کر جملہ بہتر بنائیں۔',['ہمارا اسکول اچھا ہے۔ ← '+L,'ہماری کلاس میں کھڑکیاں ہیں۔ ← '+L])),
  pg('جانچ: میرا اسکول (۱)|Topic Test: Essay (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check the parts of an essay and putting sentences in order.',
   SC('۱۶','۷','۸','۱۱','۱۲','۱۶'),
   CH('۱۔ یہ جملہ کس حصے کا ہے؟ (۴ نمبر)',[['میرے اسکول کا نام اقبال ماڈل اسکول ہے۔',PT,0],['ہمارے اسکول میں کمپیوٹر لیب ہے۔',PT,1],['میں اپنے اسکول سے بہت پیار کرتی ہوں۔',PT,2],['ہم روز صبح اسمبلی کرتے ہیں۔',PT,1]]),
   F('۲۔ مضمون کے جملوں کو ترتیب سے نمبر دیں۔ (۴ نمبر)',['آدھی چھٹی میں ہم میدان میں کھیلتے ہیں۔ {{۳}}','میرا اسکول میرے گھر کے پاس ہے۔ {{۱}}','میں اپنے اسکول پر فخر کرتا ہوں۔ {{۴}}','اسکول کی عمارت دو منزلہ ہے۔ {{۲}}'],1,1),
   NO('یاد رکھیں: مضمون تعارف سے شروع ہوتا ہے اور اختتام پر ختم ہوتا ہے۔')),
  pg('جانچ: میرا اسکول (۲)|Topic Test: Essay (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check adjectives for an essay and writing four sentences.',
   BK(['صاف','مہربان','بڑا','دلچسپ']),
   F('۳۔ صفت لکھ کر جملہ پورا کریں۔ (۴ نمبر)',['ہمارا میدان بہت {{بڑا}} ہے۔','ہماری استانی {{مہربان}} ہیں۔','ہماری کلاس {{صاف}} ہے۔','کتب خانے میں {{دلچسپ}} کتابیں ہیں۔'],2,1),
   WR('۴۔ "میرا اسکول" پر چار جملے لکھیں۔ (۴ نمبر)',['۱۔ '+L,'۲۔ '+L,'۳۔ '+L,'۴۔ '+L]),
   NO('یاد رکھیں: پہلا جملہ تعارف، آخری جملہ اختتام۔ ہر جملے کے آخر میں ختمہ (۔) لگائیں۔'),
   HOW),
  pg('الفاظ کی تختی: میرا اسکول|Word Mat: Essay','یہ تختی سامنے رکھیں۔ مضمون لکھتے وقت یہاں سے لفظ لیں۔','Know essay parts and useful words for writing about school.',
   CN(['school','books','playground-slide'],'تعارف ← تفصیل ← اختتام','مضمون کے تین حصے'),
   TB([['عمارت','کشادہ، دو منزلہ، سفید'],['کلاس','روشن، صاف ستھری'],['استانی / استاد','مہربان، محنتی'],['میدان','بڑا، ہرا بھرا'],['کتب خانہ','دلچسپ کتابیں'],['دوست','اچھے، مددگار']],['اسکول کی چیز','اس کے لیے صفت']),
   NO('<b>شروع کے جملے</b>: میرے اسکول کا نام ... ہے۔ · میرا اسکول ... میں ہے۔<br><b>آخر کے جملے</b>: مجھے اپنا اسکول بہت پسند ہے۔ · مجھے اپنے اسکول پر فخر ہے۔'),
   BK(['مضمون','تعارف','تفصیل','اختتام','خیالات','عمارت','اساتذہ','سرگرمیاں']))]);

 /* ---- Topic 10: کہانی: محنت کا پھل ---- */
 mo(28,'کہانی پڑھیں',
  F('اور جواب لکھیں۔',['کسان نے بیٹوں کو کیا بتایا؟ {{کھیت میں خزانہ چھپا ہے}}','بیٹوں نے آخر میں کھیت میں کیا بویا؟ {{بیج}}'],1,1),
  CH('صحیح یا غلط؟',[['کسان کے بیٹے شروع میں بہت محنتی تھے۔',1],['بیٹوں کو کھیت میں سونا ملا۔',1],['فصل بہت اچھی ہوئی۔',0]],SG));
 mo(29,'سبق',
  CN(['farmer','seedling','sheaf-of-rice'],'بیٹے خزانہ ڈھونڈتے رہے مگر کھدائی سے کھیت نرم ہو گیا اور فصل اچھی ہوئی۔ اصل خزانہ <b>محنت</b> تھی۔','کہانی کا سبق'),
  BK(['خزانہ','کھود','بیج','فصل']),
  CY('کہانی ترتیب سے: خالی جگہ پُر کریں۔',[['old-man','کسان نے کہا: کھیت میں {{خزانہ}} ہے۔'],['pick','بیٹوں نے سارا کھیت {{کھود}} ڈالا۔'],['seedling','پھر انہوں نے {{بیج}} بو دیے۔'],['sheaf-of-rice','{{فصل}} بہت اچھی ہوئی۔']]));
 mo(30,'معنی',
  BK(['محنت','فصل','سست','خزانہ']),
  F('ڈبے میں سے لفظ چن کر جملہ پورا کریں۔',['{{محنت}} کا پھل میٹھا ہوتا ہے۔','کسان نے گندم کی {{فصل}} کاٹی۔','{{سست}} لڑکا دیر سے اٹھا۔','بادشاہ کے پاس سونے کا {{خزانہ}} تھا۔'],1,1),
  
  F('جمع بنائیں۔',['بیٹا ← {{بیٹے}}','خزانہ ← {{خزانے}}','فصل ← {{فصلیں}}','دانہ ← {{دانے}}'],2,1));
 addPages(S,'کہانی: محنت کا پھل',[
  pg('آسان مشق ★: محنت کا پھل|Story Warm-up ★','بڑے کے ساتھ کہانی سنائیں اور تصویروں پر انگلی رکھیں۔','Trace a word, name story pictures and match, with help.',
   CN(['farmer','pick','sheaf-of-rice'],'کسان کے بیٹوں نے کھیت <b>کھودا</b>، <b>بیج</b> بوئے اور اچھی <b>فصل</b> اگائی۔','کہانی کی تصویریں'),
   TR('الف۔ لفظ پر لکھیں۔',['محنت'],5),
   BK(['کسان','بیج','فصل']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['farmer','{{کسان}}'],['seedling','{{بیج}}'],['sheaf-of-rice','{{فصل}}']],3),
   MA('ج۔ ملائیں۔',['کسان','بیٹے','فصل'],['بوڑھا تھا','سست تھے','اچھی ہوئی'])),
  pg('مشکل مشق ★★★: محنت کا پھل|Story Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Explain why things happened, compare two stories and write a new ending.',
   F('الف۔ کیوں؟ اپنے لفظوں میں لکھیں۔',['کسان نے خزانے کی بات کیوں کی؟ {{تاکہ بیٹے محنت کریں}}','فصل اچھی کیوں ہوئی؟ {{کھیت اچھی طرح کھدا ہوا تھا}}'],1,1),
   PA('محنتی چیونٹی: گرمیوں میں چیونٹی دانے جمع کرتی رہی اور ٹڈا گانے گاتا رہا۔ سردیوں میں چیونٹی کے پاس کھانا تھا اور ٹڈا بھوکا تھا۔'),
   CH('ب۔ دونوں کہانیوں کے بارے میں: صحیح یا غلط؟',[['چیونٹی اور کسان کے بیٹے آخر میں محنت سے کامیاب ہوئے۔',0],['ٹڈا کسان کے بیٹوں کی طرح شروع میں سست تھا۔',0],['ٹڈے نے سردیوں کے لیے دانے جمع کیے۔',1]],SG),
   
   WR('د۔ اگر بیٹے کھیت نہ کھودتے تو کیا ہوتا؟ دو جملے لکھیں۔',[L,L])),
  pg('جانچ: محنت کا پھل (۱)|Topic Test: Story (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check understanding of the story and word meanings.',
   SC('۱۶','۷','۸','۱۱','۱۲','۱۶'),
   CH('۱۔ صحیح جواب پر دائرہ لگائیں۔ (۴ نمبر)',[['کسان کے بیٹے کیسے تھے؟',['سست','محنتی'],0],['کسان نے خزانہ کہاں بتایا؟',['کھیت میں','گھر میں'],0],['کیا بیٹوں کو سونا ملا؟',['نہیں','ہاں'],0],['آخر میں کیا اچھا ہوا؟',['فصل','موسم'],0]]),
   MA('۲۔ لفظ کو معنی سے ملائیں۔ (۴ نمبر)',['سست','خزانہ','فصل','محنت'],['کاہل','دولت','کھیتی کی پیداوار','کوشش']),
   NO('یاد رکھیں: جواب سے پہلے سوال دو بار پڑھیں۔')),
  pg('جانچ: محنت کا پھل (۲)|Topic Test: Story (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check story order, true or false and the lesson of the story.',
   F('۳۔ کہانی کو ترتیب سے نمبر دیں۔ (۴ نمبر)',['بیٹوں نے کھیت میں بیج بوئے۔ {{۳}}','کسان نے خزانے کی بات کی۔ {{۱}}','فصل بہت اچھی ہوئی۔ {{۴}}','بیٹوں نے سارا کھیت کھود ڈالا۔ {{۲}}'],1,1),
   CH('۴۔ صحیح یا غلط؟ (۴ نمبر)',[['بیٹے کھیت کھودنے سے پہلے سست تھے۔',0],['کسان نے جھوٹ بول کر بیٹوں کو سزا دی۔',1],['بیٹے سمجھ گئے کہ محنت ہی خزانہ ہے۔',0],['کہانی میں کسان کی ایک بیٹی تھی۔',1]],SG),
   
   HOW),
  pg('الفاظ کی تختی: محنت کا پھل|Word Mat: Story','یہ تختی سامنے رکھیں۔ کہانی سناتے وقت یہ لفظ استعمال کریں۔','Know the story words, opposites and the lesson.',
   CN(['old-man','pick','seedling','sheaf-of-rice'],'کسان کی بات ← کھیت کی کھدائی ← بیج ← اچھی فصل','کہانی ایک نظر میں'),
   TB([['سست','کاہل','چست'],['محنت','کوشش','آرام'],['بوڑھا','بڑی عمر کا','جوان'],['اچھی','عمدہ','بری']],['لفظ','معنی','الٹ']),
   NO('<b>کہانی کا سبق</b>: محنت کا پھل میٹھا ہوتا ہے۔ محنت ہی اصل خزانہ ہے۔'),
   NO('<b>کہانی کے کردار</b>: بوڑھا کسان (عقل مند) · تین بیٹے (پہلے سست، پھر محنتی)<br><b>کہانی کی جگہ</b>: گاؤں کا کھیت'),
   CY('',[['old-man','کسان کی بات'],['pick','کھدائی'],['seedling','بیج بونا'],['sheaf-of-rice','اچھی فصل']]))]);

 /* ---- Topic 11: زمانہ ---- */
 mo(31,'زمانہ کیا ہے؟',
  
  MA('زمانے کو اس کے مطلب سے ملائیں۔',['ماضی','حال','مستقبل'],['گزرا ہوا وقت','موجودہ وقت','آنے والا وقت']));
 mo(32,'ماضی',
  F('جملے کو ماضی میں بدلیں۔',['میں خط لکھتا ہوں۔ ← میں نے خط {{لکھا}}۔','سارہ دودھ پیتی ہے۔ ← سارہ نے دودھ {{پیا}}۔','ہم کھانا کھاتے ہیں۔ ← ہم نے کھانا {{کھایا}}۔'],1,1),
  BK(['تھی','گئے','ہوئی']),
  FP('تصویر دیکھیں۔ ماضی کا فعل لکھیں۔',[['birthday-cake','کل میری سالگرہ {{تھی}}۔'],['airplane','ابو جہاز سے لاہور {{گئے}}۔'],['cloud-with-rain','رات کو بارش {{ہوئی}}۔']],3));
 mo(33,'حال',
  
  BK(['دوڑ رہا','پکا رہی','سو رہا']),
  FP('تصویر دیکھیں۔ ابھی کیا ہو رہا ہے؟',[['person-running','لڑکا {{دوڑ رہا}} ہے۔'],['cooking','امی کھانا {{پکا رہی}} ہیں۔'],['sleeping-face','بچہ {{سو رہا}} ہے۔']],3));
 mo(34,'مستقبل',
  TB([['میں','جاؤں گا','جاؤں گی'],['ہم','جائیں گے','جائیں گی'],['وہ','جائے گا','جائے گی']],['کون؟','لڑکا','لڑکی']),
  
  BK(['جائیں گے','ہو گی','کھلیں گے']),
  FP('تصویر دیکھیں۔ مستقبل کا فعل لکھیں۔',[['airplane','کل ہم کراچی {{جائیں گے}}۔'],['birthday-cake','اگلے ہفتے میری سالگرہ {{ہو گی}}۔'],['tulip','بہار میں پھول {{کھلیں گے}}۔']],3));
 mo(35,'تین زمانے',
  TB([['ماضی','میں نے کھیلا','وہ گئی'],['حال','میں کھیلتا ہوں','وہ جاتی ہے'],['مستقبل','میں کھیلوں گا','وہ جائے گی']],['زمانہ','کھیلنا','جانا']),
  F('یہ فعل بھی تینوں زمانوں میں لکھیں۔',['ماضی: میں نے سبق لکھا۔ | حال: میں سبق {{لکھتا}} ہوں۔ | مستقبل: میں سبق {{لکھوں}} گا۔'],1,1),
  
  WR('اپنا ایک فعل چنیں اور تینوں زمانوں میں جملے لکھیں۔',['ماضی: '+L,'حال: '+L,'مستقبل: '+L]));
 mo(36,'الفاظ اور زمانہ',
  NO('<b>"کل" کے دو مطلب</b>: گزرا ہوا کل (ماضی): کل میں اسکول <b>گیا</b>۔ آنے والا کل (مستقبل): کل میں اسکول <b>جاؤں گا</b>۔ فعل دیکھ کر پتا چلتا ہے۔'),
  CH('ان جملوں میں "کل" کون سا ہے؟',[['کل بہت بارش ہوئی۔',['گزرا ہوا کل','آنے والا کل'],0],['کل ہم نانی کے گھر جائیں گے۔',['گزرا ہوا کل','آنے والا کل'],1],['کل ابو نے نئی سائیکل خریدی۔',['گزرا ہوا کل','آنے والا کل'],0]]));
 mo(37,'تصویر دیکھیں',
  BK(['دیا','نکل رہا','بڑا ہو جائے گا']),
  F('ایک اور مثال: فعل لکھیں۔',['پچھلے ہفتے مرغی نے انڈا {{دیا}}۔','آج انڈے سے چوزہ {{نکل رہا}} ہے۔','کچھ ہفتوں بعد چوزہ {{بڑا ہو جائے گا}}۔'],1,1));
 mo(38,'گنتی کے سوال',
  WP('اور سوال حل کریں۔',['پچھلے مہینے دکان میں ۴۰ کتابیں تھیں۔ ۱۵ بک گئیں۔ اب {{۲۵}} کتابیں ہیں۔','کل احمد کے پاس ۵۰ روپے تھے۔ اس نے ۲۰ روپے کی کاپی خریدی۔ اس کے پاس {{۳۰}} روپے بچے۔','اگلے ہفتے ہم روز ۵ صفحے پڑھیں گے۔ سات دن میں {{۳۵}} صفحے ہوں گے۔','آج امی ۳ درجن انڈے لا رہی ہیں۔ یہ {{۳۶}} انڈے ہیں۔']));
 mo(39,'کہانی میں زمانہ',
  
  PA('آج اتوار ہے۔ ابو باغ میں پودوں کو پانی دے رہے ہیں۔ کل انہوں نے نئے پودے خریدے تھے۔ شام کو ہم سب مل کر گملے سجائیں گے۔'),
  F('اس عبارت میں سے فعل ڈھونڈیں۔',['حال: {{پانی دے رہے ہیں}}','ماضی: {{خریدے تھے}}','مستقبل: {{سجائیں گے}}'],1,1));
 mo(40,'میری ڈائری',
  NO('<b>نمونہ ڈائری</b>: پیر، ۷ دسمبر<br>کل میں نے دادی کے ساتھ پراٹھے بنائے۔ آج میں ہوم ورک کر رہی ہوں۔ کل میں سہیلی کی سالگرہ پر جاؤں گی۔'),
  F('نمونہ ڈائری میں سے فعل لکھیں۔',['ماضی: {{بنائے}}','حال: {{کر رہی ہوں}}','مستقبل: {{جاؤں گی}}'],3,1),
  NO('یاد رکھیں: ڈائری کے اوپر دن اور تاریخ ضرور لکھیں۔'));
 addPages(S,'زمانہ',[
  pg('آسان مشق ★: زمانہ|Tenses Warm-up ★','بڑے کے ساتھ پوچھیں: کل کیا کیا؟ ابھی کیا کر رہے ہو؟ کل کیا کرو گے؟','Trace tense words, match pictures to past, present and future, with help.',
   CN(['spiral-calendar','alarm-clock','hourglass-done'],'<b>ماضی</b>: کل میں نے کھیلا۔ <b>حال</b>: میں ابھی کھیل رہا ہوں۔ <b>مستقبل</b>: کل میں کھیلوں گا۔','تین زمانے'),
   TR('الف۔ لفظ پر لکھیں۔',['زمانہ'],4),
   CP('ب۔ تصویر اور جملہ دیکھیں۔ زمانہ چنیں۔',[['egg','کل مرغی نے انڈا دیا۔',0],['person-running','لڑکا ابھی دوڑ رہا ہے۔',1],['airplane','کل ہم سفر کریں گے۔',2]],T3),
   MA('ج۔ ملائیں۔',['میں نے کھایا۔','میں کھا رہا ہوں۔','میں کھاؤں گا۔'],['ماضی','حال','مستقبل'])),
  pg('مشکل مشق ★★★: زمانہ|Tenses Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Spot tense mistakes, change a paragraph into another tense and explain.',
   CH('الف۔ جملہ صحیح ہے یا غلط؟',[['کل میں اسکول جاؤں گا۔',0],['کل میں نے پتنگ اڑاؤں گا۔',1],['اگلے سال ہم نیا گھر خریدیں گے۔',0],['پچھلے ہفتے بارش ہو گی۔',1]],SG),
   F('ب۔ غلط فعل کاٹ کر صحیح لکھیں۔',['پچھلے سال ہم مری جائیں گے۔ {{گئے}}','آج کل میں روز سائیکل چلایا۔ {{چلاتا ہوں}}','اگلے ہفتے امتحان ہوا۔ {{ہو گا}}'],1,1),
   
   
   CH('ج۔ کون سا لفظ مستقبل نہیں بتاتا؟',[['',['اگلے سال','کچھ دن بعد','پچھلے مہینے','آنے والے ہفتے'],2]])),
  pg('جانچ: زمانہ (۱)|Topic Test: Tenses (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check naming the tense and changing verbs.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ زمانہ پہچانیں۔ (۶ نمبر)',[['بچوں نے کھانا کھایا۔',T3,0],['چڑیا گا رہی ہے۔',T3,1],['ہم کل پارک جائیں گے۔',T3,2],['امی نے کپڑے دھوئے۔',T3,0],['ابو اخبار پڑھتے ہیں۔',T3,1],['بارش ہو گی۔',T3,2]]),
   F('۲۔ بریکٹ میں دیے زمانے میں فعل لکھیں۔ (۴ نمبر)',['علی نے خط {{لکھا}}۔ (ماضی)','زینب گانا {{گا رہی}} ہے۔ (حال)','ہم کل کرکٹ {{کھیلیں}} گے۔ (مستقبل)','بچے پارک {{گئے}}۔ (ماضی)'],1,1)),
  pg('جانچ: زمانہ (۲)|Topic Test: Tenses (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check time words, three tenses and writing a sentence.',
   SO('۳۔ وقت کے لفظوں کو صحیح خانے میں لکھیں۔ (۶ نمبر)',T3,['پچھلے سال','ابھی','اگلے ہفتے','پچھلے مہینے','اس وقت','کچھ دن بعد'],[0,1,2,0,1,2]),
   F('۴۔ تینوں زمانوں میں لکھیں۔ (۴ نمبر)',['ماضی: اس نے پڑھا۔ | حال: وہ {{پڑھتا}} ہے۔ | مستقبل: وہ {{پڑھے}} گا۔','ماضی: ہم آئے۔ | حال: ہم {{آتے}} ہیں۔ | مستقبل: ہم {{آئیں}} گے۔'],1,1),
   NO('یاد رکھیں: مستقبل کے فعل کے آخر میں گا، گی یا گے آتا ہے۔'),
   NO('مثال: امی کل آئیں گی۔ بچے کل کھیلیں گے۔ ابو کل آئیں گے۔'),
   HOW),
  pg('الفاظ کی تختی: زمانہ|Word Mat: Tenses','یہ تختی سامنے رکھیں۔ جملہ لکھتے وقت زمانہ دیکھیں۔','Know the three tenses, their endings and time words.',
   CN(['spiral-calendar','alarm-clock','hourglass-done'],'گزرا ہوا وقت ← ماضی · موجودہ وقت ← حال · آنے والا وقت ← مستقبل','زمانہ'),
   TB([['ماضی','میں نے لکھا','کل، پچھلے سال، پچھلے ہفتے'],['حال','میں لکھتا ہوں / لکھ رہا ہوں','آج، ابھی، اس وقت، روز'],['مستقبل','میں لکھوں گا','کل، اگلے سال، کچھ دن بعد']],['زمانہ','مثال','وقت کے الفاظ']),
   NO('<b>مستقبل کی پہچان</b>: لڑکا ← گا · لڑکی ← گی · جمع ← گے'),
   CY('ایک چیز، تین زمانے',[['egg','پچھلے ہفتے: انڈا تھا (ماضی)'],['hatching-chick','آج: چوزہ نکل رہا ہے (حال)'],['chicken','کچھ ہفتوں بعد: بڑا ہو جائے گا (مستقبل)']]))]);

 /* ---- Topic 12: رموزِ اوقاف ---- */
 mo(41,'رموزِ اوقاف کیا ہیں؟',
  MA('نشان کو اس کے نام سے ملائیں۔',['۔','،','؟','!',':','“ ”'],['ختمہ','سکتہ','سوالیہ نشان','ندائیہ نشان','رابطہ','واوین']));
 mo(42,'ختمہ اور سوالیہ',
  F('جملے کے آخر میں ۔ یا ؟ لکھیں۔',['یہ کس کا بستہ ہے {{؟}}','میرا بھائی دس سال کا ہے {{۔}}','تم کب سوتے ہو {{؟}}','ہمارا اسکول صبح آٹھ بجے لگتا ہے {{۔}}'],2,1));
 mo(43,'سوال یا بیان؟',
  BK(['کہاں','کون','کب','کیوں']),
  F('سوالیہ لفظ لکھ کر سوال بنائیں۔',['تم {{کہاں}} رہتے ہو؟','دروازے پر {{کون}} ہے؟','تم اسکول {{کب}} جاتے ہو؟','بچہ {{کیوں}} رو رہا ہے؟'],2,1),
  F('بیان کو سوال میں بدلیں: شروع میں "کیا" لگائیں۔',['یہ تمہاری کتاب ہے۔ ← {{کیا}} یہ تمہاری کتاب ہے؟','آج چھٹی ہے۔ ← {{کیا}} آج چھٹی ہے؟'],1,1));
 mo(44,'سکتہ',
  F('سکتہ لگا کر فہرست لکھیں۔',['لال پیلا ہرا اور نیلا ← {{لال، پیلا، ہرا اور نیلا}}'],1,1));
 mo(45,'ندائیہ نشان',
  BK(['شاباش','افسوس','واہ','ارے']),
  F('ڈبے میں سے لفظ لکھیں۔',['{{شاباش}}! تم نے پورے نمبر لیے۔','{{افسوس}}! ہماری ٹیم ہار گئی۔','{{واہ}}! کتنا مزے دار کھانا ہے۔','{{ارے}}! بلی چھت پر چڑھ گئی۔'],1,1));
 mo(46,'واوین اور رابطہ',
  FP('بات کو رابطہ اور واوین کے ساتھ لکھیں۔',[['woman-teacher','استانی نے کہا: “{{کاپیاں جمع کرائیں۔}}”'],['old-man','دادا جان نے کہا: “{{میرے پاس آؤ۔}}”']],1),
  NO('یاد رکھیں: رابطہ (:) بات سے پہلے، واوین “ ” بات کے دونوں طرف۔'));
 mo(47,'نشان پہچانیں',
  CH('خالی جگہ میں کون سا نشان آئے گا؟',[['واہ ___ کتنا اونچا پہاڑ ہے۔',['۔','؟','!','،'],2],['تمہاری سالگرہ کب ہے ___',['۔','؟','!','،'],1],['ہاں ___ میں تیار ہوں۔',['۔','؟','!','،'],3],['پاکستان ہمارا ملک ہے ___',['۔','؟','!','،'],0]]));
 mo(48,'کہانی میں نشان',
  CH('کہانی کے بارے میں: صحیح یا غلط؟',[['زینب نے ابو سے سوال پوچھا۔',0],['زینب نے چڑیا گھر میں پانچ جانور دیکھے۔',1],['ابو کی بات واوین میں لکھی ہے۔',0]],SG),
  F('کہانی میں سے ڈھونڈ کر لکھیں۔',['ابو نے کیا کہا؟ {{ہاں، دھند ہٹ جائے تو چلیں گے۔}}','ابو کی بات کس لفظ سے شروع ہوتی ہے؟ {{ہاں}}'],1,1));
 mo(49,'غلطی درست کریں',
  NO('<b>غلطی والی عبارت</b>: علی نے پوچھا “امی کھانا کب ملے گا۔” امی نے کہا: “دس منٹ میں؟” علی بولا واہ۔ آج بریانی ہے'),
  WR('اسے درست نشانوں کے ساتھ دوبارہ لکھیں۔',[L,L,L]));
 mo(50,'خود لکھیں',
  NO('<b>جانچیں</b>: ☐ ہر جملے کے آخر میں نشان ہے۔ ☐ سوال کے آخر میں ؟ ہے۔ ☐ کسی کی بات واوین میں ہے۔'),
  CH('پہلے یہ مشق کریں: کون سا نشان لگے گا؟',[['کیا تم نے ناشتہ کیا ___',['۔','؟','!'],1]]));
 addPages(S,'رموزِ اوقاف',[
  pg('آسان مشق ★: رموزِ اوقاف|Punctuation Warm-up ★','بڑے کے ساتھ ہر نشان انگلی سے بنائیں اور اس کا نام بولیں۔','Trace marks, name them from pictures and choose ۔ or ؟, with help.',
   CN(['memo','red-question-mark','red-exclamation-mark'],'بات ختم ← <b>۔</b> · سوال ← <b>؟</b> · خوشی یا حیرت ← <b>!</b>','تین آسان نشان'),
   TR('الف۔ نشانوں پر لکھیں۔',['۔ ؟ ! ،'],4),
   BK(['ختمہ','سوالیہ','ندائیہ']),
   FP('ب۔ تصویر دیکھیں۔ نشان کا نام لکھیں۔',[['memo','۔ {{ختمہ}}'],['red-question-mark','؟ {{سوالیہ}}'],['red-exclamation-mark','! {{ندائیہ}}']],3),
   CH('ج۔ ۔ یا ؟',[['تمہارا نام کیا ہے',['۔','؟'],1],['میں سات سال کا ہوں',['۔','؟'],0],['آج دھوپ ہے',['۔','؟'],0]])),
  pg('مشکل مشق ★★★: رموزِ اوقاف|Punctuation Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Punctuate a passage, explain choices and spot hidden mistakes.',
   NO('<b>بغیر نشانوں کی عبارت</b>: احمد نے پوچھا کیا ہم میلے میں جائیں گے ابو نے کہا ہاں وہاں جھولے کھلونے اور مٹھائیاں ہوں گی احمد بولا واہ'),
   F('الف۔ کتنے نشان لگیں گے؟',['رابطہ (:) {{۳}}','سوالیہ نشان (؟) {{۱}}','ندائیہ نشان (!) {{۱}}','سکتہ (،) {{۲}}'],2,1),
   WR('ب۔ عبارت کو نشانوں کے ساتھ لکھیں۔',[L,L,L]),
   CH('ج۔ ایک ہی جملہ، دو نشان: کس کا مطلب کیا ہے؟',[['آج چھٹی ہے؟',['پوچھ رہا ہے','بتا رہا ہے'],0],['آج چھٹی ہے!',['خوش ہو رہا ہے','پوچھ رہا ہے'],0]])),
  pg('جانچ: رموزِ اوقاف (۱)|Topic Test: Punctuation (1)','بڑے سوال پڑھ کر سنائیں اور ۱۷ میں سے نمبر دیں۔','Check the names of the marks and choosing ۔ or ؟.',
   SC('۱۷','۷','۸','۱۲','۱۳','۱۷'),
   MA('۱۔ نشان کو نام سے ملائیں۔ (۶ نمبر)',['۔','،','؟','!',':','“ ”'],['ختمہ','سکتہ','سوالیہ نشان','ندائیہ نشان','رابطہ','واوین']),
   CH('۲۔ صحیح نشان پر دائرہ لگائیں۔ (۳ نمبر)',[['تم کس جماعت میں ہو',['۔','؟'],1],['کیا یہ تمہارا قلم ہے',['۔','؟'],1],['سورج مشرق سے نکلتا ہے',['۔','؟'],0]])),
  pg('جانچ: رموزِ اوقاف (۲)|Topic Test: Punctuation (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check correct sentences, the exclamation mark and writing a sentence.',
   CH('۳۔ درست جملے پر دائرہ لگائیں۔ (۲ نمبر)',[['پہلا یا دوسرا؟',['ابو نے کہا “چلو: گھر چلیں۔”','ابو نے کہا: “چلو، گھر چلیں۔”'],1],['پہلا یا دوسرا؟',['شاباش؟ تم جیت گئے۔','شاباش! تم جیت گئے۔'],1]]),
   F('۴۔ واہ، افسوس، ارے یا شاباش لکھ کر ندائیہ جملہ پورا کریں۔ (۴ نمبر)',['{{واہ}}! کتنا خوبصورت باغ ہے۔','{{افسوس}}! میری پنسل ٹوٹ گئی۔','{{ارے}}! تم یہاں کیسے آئے؟','{{شاباش}}! تم نے دوڑ جیت لی۔'],2,1),
   WR('۵۔ ایک سوال لکھیں اور آخر میں صحیح نشان لگائیں۔ (۲ نمبر)',[L]),
   NO('یاد رکھیں: لکھنے کے بعد ہر جملے کا آخری نشان دوبارہ دیکھیں۔'),
   HOW),
  pg('الفاظ کی تختی: رموزِ اوقاف|Word Mat: Punctuation','یہ تختی سامنے رکھیں۔ لکھنے کے بعد نشان ضرور جانچیں۔','Know each Urdu punctuation mark, its name and when to use it.',
   CN(['memo','red-question-mark','speech-balloon'],'صحیح نشان سے پڑھنے والا صحیح جگہ رکتا ہے اور صحیح انداز سے پڑھتا ہے۔','رموزِ اوقاف'),
   TB([['۔','ختمہ','جملہ ختم ہو','میں گھر گیا۔'],['؟','سوالیہ نشان','سوال ہو','تم کہاں ہو؟'],['،','سکتہ','فہرست، ہاں، نہیں','ہاں، میں آؤں گا۔'],['!','ندائیہ نشان','خوشی، حیرت، دکھ','واہ! کیا بات ہے۔'],[':','رابطہ','بات سے پہلے','امی نے کہا:'],['“ ”','واوین','کسی کی بات','“ہاتھ دھوؤ۔”']],['نشان','نام','کب؟','مثال']),
   NO('<b>یاد رکھیں</b>: اردو کا سوالیہ نشان ؟ انگریزی کے ? سے الٹی طرف مڑتا ہے۔'),
   BK(['رموزِ اوقاف','ختمہ','سکتہ','سوالیہ','ندائیہ','رابطہ','واوین']))]);
});

/* ===== D60: Grade 3 Urdu topics 13 to 15 (کہانی نویسی؛ نظم کا مطالعہ؛ فہمِ عبارت) ===== */
DEPTH.push(({addPages})=>{const S='g3-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔ میں ______________________ کی اور مشق کروں گا / گی۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const SG=['صحیح','غلط'],DG=['درست','غلط'],ABE=['آغاز','درمیان','انجام'],NN=['نظم','نثر'];
 const L='____________________________________________';

 /* ---- Topic 13: کہانی نویسی ---- */
 mo(51,'کہانی کے حصے',
  CH('کہانی "پیاسا کوا": یہ کہانی کا کون سا حصہ ہے؟',[['پیاسا کوا',['عنوان','کردار','سبق'],0],['کوا',['عنوان','کردار','سبق'],1],['عقل سے مشکل حل ہوتی ہے۔',['عنوان','کردار','سبق'],2]]));
 mo(52,'کردار اور جگہ',
  PA('شہر کے ایک بڑے پارک میں ایک بوڑھا مالی کام کرتا تھا۔ ایک دن دو بچوں نے کیاری سے پھول توڑ لیے۔ مالی نے پیار سے سمجھایا کہ پھول سب کے لیے ہیں۔ بچوں نے معافی مانگی اور نئے پودے لگانے میں مالی کی مدد کی۔'),
  F('اس کہانی کے بارے میں لکھیں۔',['کردار: {{مالی}} اور {{دو بچے}}','جگہ: شہر کا ایک بڑا {{پارک}}'],1,1));
 mo(53,'آغاز، درمیان، انجام',
  NO('<b>یاد رکھیں</b>: <b>آغاز</b> میں کردار اور جگہ کا پتا چلتا ہے۔ <b>درمیان</b> میں کوئی مشکل آتی ہے۔ <b>انجام</b> میں مشکل حل ہوتی ہے۔'),
  CH('یہ جملہ کہانی کے کس حصے کا ہے؟',[['ایک گاؤں میں بلال نام کا ایک لڑکا رہتا تھا۔',ABE,0],['ایک دن اس کی سائیکل کا پہیا ٹوٹ گیا۔',ABE,1],['بلال بہت اداس ہو گیا۔',ABE,1],['آخرکار بلال پھر سے سائیکل چلانے لگا۔',ABE,2]]));
 mo(54,'جوڑنے والے الفاظ',
  BK(['ایک دن','پھر','اس کے بعد','اچانک','آخرکار']),
  F('ڈبے میں سے لفظ چن کر کہانی مکمل کریں۔',['{{ایک دن}} حمزہ اپنے ابو کے ساتھ دریا کنارے گیا۔','{{پھر}} دونوں نے کنارے پر بیٹھ کر کھانا کھایا۔','{{اس کے بعد}} وہ کشتی میں سیر کرنے لگے۔','{{اچانک}} تیز ہوا چلی اور حمزہ کی ٹوپی اڑ گئی۔','{{آخرکار}} ملاح نے ٹوپی پانی سے نکال دی۔'],1,1));
 mo(55,'تصویری کہانی',
  CH('کہانی کے بارے میں: صحیح یا غلط؟',[['حمزہ پودے کو ہفتے میں ایک بار پانی دیتا تھا۔',1],['آخر میں پودے پر پھول کھلا۔',0]],SG));
 mo(56,'مکالمہ',
  CH('کس جملے میں واوین صحیح لگے ہیں؟',[['پہلا یا دوسرا؟',['امی نے کہا: “ہاتھ دھو لو۔”','امی نے “کہا: ہاتھ دھو لو۔”'],0],['پہلا یا دوسرا؟',['استاد نے “پوچھا”: کون آیا؟','استاد نے پوچھا: “کون آیا؟”'],1]]));
 mo(57,'کہانی کا سبق',
  MA('ان کہانیوں کو بھی ان کے سبق سے ملائیں۔',['لومڑی انگور نہ توڑ سکی تو بولی: انگور کھٹے ہیں۔','ننھے چوہے نے جال کاٹ کر شیر کو آزاد کیا۔','لالچی کتے نے پانی میں اپنا عکس دیکھا اور ہڈی گرا دی۔'],['جو چیز نہ ملے اسے برا نہیں کہنا چاہیے۔','چھوٹا دوست بھی بڑے کام آ سکتا ہے۔','لالچ بری بلا ہے۔']),
  CN(['open-book','thinking-face'],'کہانی کا <b>سبق</b> وہ اچھی بات ہے جو ہم کہانی سے سیکھتے ہیں۔ سبق ڈھونڈنے کے لیے پوچھیں: کردار نے کیا کیا اور اس کا نتیجہ کیا نکلا؟','سبق کیسے ڈھونڈیں؟'));
 mo(58,'کہانی ترتیب دیں',
  F('ایک اور کہانی: جملوں کو ترتیب سے نمبر دیں۔',['{{۲}} راستے میں اسے ایک بوڑھی عورت نظر آئی جس کا تھیلا بھاری تھا۔','{{۴}} بوڑھی عورت نے اسے بہت دعائیں دیں۔','{{۱}} عمر بازار سے گھر واپس آ رہا تھا۔','{{۳}} عمر نے تھیلا اٹھا کر اسے گھر تک پہنچایا۔'],1,1));
 mo(59,'خاکے سے کہانی',
  NO('<b>دوسرا خاکہ</b>: ایک پیاسی چیونٹی، دریا، پانی میں گرنا، کبوتر کا پتا پھینکنا، چیونٹی کا بچ جانا، شکاری، چیونٹی کا کاٹنا، کبوتر کا اڑ جانا۔'),
  CH('اس خاکے کے بارے میں',[['کہانی کے کردار کون ہیں؟',['چیونٹی، کبوتر اور شکاری','بلی اور چوہا'],0],['کہانی کی مشکل کیا ہے؟',['چیونٹی پانی میں گر گئی','چیونٹی کو کھانا نہیں ملا'],0],['کہانی کا سبق کیا ہے؟',['نیکی کا بدلہ نیکی','جلدی کا کام شیطان کا'],0]]));
 mo(60,'اپنی کہانی لکھیں',
  BK(['ایک دن','اچانک','پھر','آخرکار','خوش','بہادر','مہربان']),
  NO('<b>اپنی کہانی جانچیں</b>: ☐ عنوان ہے۔ ☐ کردار اور جگہ بتائی ہے۔ ☐ درمیان میں ایک مشکل ہے۔ ☐ انجام میں مشکل حل ہوئی۔ ☐ جوڑنے والے الفاظ لکھے۔ ☐ ہر جملے کے آخر میں ختمہ (۔) ہے۔'));
 addPages(S,'کہانی نویسی',[
  pg('آسان مشق ★: کہانی نویسی|Story Writing Warm-up ★','بڑے کے ساتھ تصویروں سے کہانی سنائیں، پھر لکھیں۔','Trace a word, name story pictures and order a picture story, with help.',
   CN(['open-book','pencil','smiling-face'],'ہر کہانی کا ایک <b>عنوان</b> ہوتا ہے۔ اس میں <b>کردار</b> ہوتے ہیں۔ کہانی کا <b>آغاز</b>، <b>درمیان</b> اور <b>انجام</b> ہوتا ہے۔','کہانی'),
   TR('الف۔ لفظ پر لکھیں۔',['کہانی'],4),
   BK(['کوا','گھڑا','کنکر']),
   FP('ب۔ تصویر دیکھیں۔ "پیاسا کوا" کی چیزوں کے نام لکھیں۔',[['bird','{{کوا}}'],['amphora','{{گھڑا}}'],['rock','{{کنکر}}']],3),
   CH('ج۔ یہ جملہ کہاں آئے گا؟',[['ایک دن ایک کوا بہت پیاسا تھا۔',['آغاز','انجام'],0],['کوا پانی پی کر اڑ گیا۔',['آغاز','انجام'],1]])),
  pg('مشکل مشق ★★★: کہانی نویسی|Story Writing Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find what is missing in a story, fix the order and improve a story.',
   PA('ادھوری کہانی: ایک دن سارہ پارک گئی۔ وہاں اس نے جھولا جھولا۔ پھر وہ گھر آ گئی۔'),
   CH('الف۔ اس کہانی میں کیا کمی ہے؟',[['',['کوئی مشکل نہیں آئی','عنوان نہیں ہو سکتا','کوئی کردار نہیں'],0]]),
   WR('ب۔ کہانی کے درمیان میں ایک مشکل لکھیں اور اسے حل کریں۔',[L,L]),
   F('ج۔ جوڑنے والا لفظ غلط جگہ ہے۔ صحیح لفظ لکھیں۔',['کہانی کا پہلا جملہ: آخرکار چیونٹی دانہ ڈھونڈنے نکلی۔ {{ایک دن}}','کہانی کا آخری جملہ: ایک دن سب دوست خوش ہو کر گھر لوٹ آئے۔ {{آخرکار}}'],1,1),
   CH('د۔ صحیح یا غلط؟',[['ہر کہانی میں مکالمہ ہونا ضروری ہے۔',1],['کہانی کا سبق اکثر انجام سے پتا چلتا ہے۔',0]],SG)),
  pg('جانچ: کہانی نویسی (۱)|Topic Test: Story Writing (1)','بڑے سوال پڑھ کر سنائیں اور ۱۷ میں سے نمبر دیں۔','Check the parts of a story, characters and setting, and linking words.',
   SC('۱۷','۷','۸','۱۲','۱۳','۱۷'),
   BK(['عنوان','کردار','انجام','سبق']),
   F('۱۔ خالی جگہ پُر کریں۔ (۴ نمبر)',['کہانی کا نام اس کا {{عنوان}} ہے۔','کہانی کے لوگ اور جانور {{کردار}} ہیں۔','کہانی کا آخر {{انجام}} ہے۔','کہانی سے ملنے والی اچھی بات {{سبق}} ہے۔'],2,1),
   SO('۲۔ کردار یا جگہ؟ (۴ نمبر)',['کردار','جگہ'],['خرگوش','جنگل','بادشاہ','محل'],[0,1,0,1]),
   CH('۳۔ صحیح جوڑنے والا لفظ چنیں۔ (۲ نمبر)',[['___ بارش شروع ہو گئی اور سب بھاگے۔',['اچانک','ایک دن'],0],['___ سب دوست گھر لوٹ آئے۔',['آخرکار','ایک دن'],0]])),
  pg('جانچ: کہانی نویسی (۲)|Topic Test: Story Writing (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check story order, the lesson of a story and dialogue.',
   F('۴۔ جملوں کو ترتیب سے نمبر دیں۔ (۴ نمبر)',['{{۳}} کچھوا آہستہ آہستہ چلتا رہا۔','{{۱}} خرگوش اور کچھوے نے دوڑ لگائی۔','{{۴}} کچھوا دوڑ جیت گیا۔','{{۲}} خرگوش راستے میں سو گیا۔'],1,1),
   CH('۵۔ خرگوش اور کچھوے کی کہانی کا سبق کیا ہے؟ (۱ نمبر)',[['',['لگاتار محنت سے کامیابی ملتی ہے۔','تیز دوڑنا اچھا ہے۔'],0]]),
   WR('۶۔ کچھوے نے دوڑ کے بعد کیا کہا ہو گا؟ مکالمہ لکھیں۔ (۲ نمبر)',['کچھوے نے کہا: “______________________________”']),
   HOW),
  pg('الفاظ کی تختی: کہانی نویسی|Word Mat: Story Writing','یہ تختی سامنے رکھیں۔ کہانی لکھتے وقت یہاں سے مدد لیں۔','Know the parts of a story, linking words and useful story words.',
   CY('کہانی کا راستہ',[['open-book','عنوان'],['child','کردار اور جگہ'],['thinking-face','آغاز'],['red-exclamation-mark','درمیان: مشکل'],['smiling-face','انجام اور سبق']]),
   TB([['آغاز','ایک دن، کسی زمانے میں، ایک گاؤں میں'],['درمیان','پھر، اس کے بعد، اچانک'],['انجام','آخرکار، آخر میں، اس دن سے']],['حصہ','جوڑنے والے الفاظ']),
   NO('<b>مکالمہ</b>: کسی کی بات واوین “ ” میں لکھیں۔ مثال: ابو نے کہا: “شاباش!”'),
   NO('<b>کہانی شروع کرنے کے جملے</b>: کسی گاؤں میں ایک ... رہتا تھا۔ · ایک صبح ... · بہت پرانی بات ہے ...<br><b>کہانی ختم کرنے کے جملے</b>: اس دن سے ... · آخرکار سب خوش ہو گئے۔ · اس نے سبق سیکھا کہ ...'),
   BK(['عنوان','کردار','جگہ','آغاز','درمیان','انجام','سبق','مکالمہ','خاکہ']))]);

 /* ---- Topic 14: نظم کا مطالعہ ---- */
 mo(61,'نظم کیا ہے؟',
  CH('صحیح یا غلط؟',[['نظم کی ایک سطر کو مصرع کہتے ہیں۔',0],['ایک شعر میں چار مصرعے ہوتے ہیں۔',1],['نظم لکھنے والے کو شاعر کہتے ہیں۔',0]],SG));
 mo(62,'نظم پڑھیں',
  F('نظم میں سے ڈھونڈ کر لکھیں۔',['باغ کس سے مہکا ہے؟ {{پھولوں سے}}','ہر چہرے پر کیا ہے؟ {{مسکان}}'],2,1));
 mo(63,'قافیہ',
  NO('<b>مثال</b>: چاند ستارے <b>پیارے</b> ہیں / آسمان کے <b>تارے</b> ہیں۔ یہاں پیارے اور تارے <b>قافیہ</b> ہیں۔'),
  CH('اور ہم قافیہ لفظ چنیں۔',[['مور کا ہم قافیہ',['شور','پر'],0],['ہوا کا ہم قافیہ',['دوا','پانی'],0]]));
 mo(64,'ردیف',
  PA('تول کر بولو\nسچ ہمیشہ بولا کرو\nپہلے بات کو تولا کرو'),
  F('اس شعر میں',['قافیہ: {{بولا}}، {{تولا}} · ردیف: {{کرو}}'],1,1));
 mo(65,'الفاظ و معانی',
  BK(['گلستان','مسکان','روشن','چہکار']),
  F('ڈبے میں سے لفظ چن کر جملہ پورا کریں۔',['سورج نکلا تو کمرہ {{روشن}} ہو گیا۔','بہار میں {{گلستان}} پھولوں سے بھر گیا۔','بچے کے چہرے پر پیاری سی {{مسکان}} تھی۔','صبح چڑیوں کی {{چہکار}} سنائی دی۔'],1,1));
 mo(66,'تصویر اور مصرع',
  CH('یہ مصرع کس چیز کے بارے میں ہے؟',[['نیلا نیلا چمکتا آسمان ہے',['آسمان','باغ'],0],['چڑیوں کی چہکار سے گونجا باغ',['پرندے','بچے'],0]]),
  WR('نظم میں سے اپنا پسندیدہ مصرع لکھیں اور بتائیں کیوں پسند ہے۔',['مصرع: '+L,'کیوں: '+L]));
 mo(67,'مرکزی خیال',
  PA('کالے بادل چھائے ہیں\nٹھنڈی ہوا بھی لائے ہیں\nبوندیں ٹپ ٹپ گرتی ہیں\nکلیاں ہنس کر کھلتی ہیں'),
  CH('اس نظم کا مرکزی خیال کیا ہے؟',[['',['بارش کا موسم خوشی لاتا ہے','گرمی بہت سخت ہے'],0]]));
 mo(68,'نظم یا نثر؟',
  CH('یہ نظم ہے یا نثر؟',[['کالے بادل چھائے ہیں',NN,0],['ہم کل چڑیا گھر گئے اور شیر دیکھا۔',NN,1],['سچ ہمیشہ بولا کرو',NN,0],['امی نے مزے دار کھیر بنائی۔',NN,1]]));
 mo(69,'ہم قافیہ الفاظ لکھیں',
  BK(['آم','بال','مور','ہاتھی','پانی','سونا']),
  F('ہر لفظ کا ہم قافیہ لفظ لکھیں۔',['نام ۔ {{آم}}','لال ۔ {{بال}}','شور ۔ {{مور}}','ساتھی ۔ {{ہاتھی}}','نانی ۔ {{پانی}}','کونا ۔ {{سونا}}'],2,1),
  WR('اپنی طرف سے ہم قافیہ لفظوں کی دو جوڑیاں لکھیں۔',['۱۔ __________ ۔ __________','۲۔ __________ ۔ __________']));
 mo(70,'اپنا شعر لکھیں',
  NO('<b>نمونہ شعر</b>: ننھی چڑیا <b>آئی</b> ہے / دانہ چن کر <b>لائی</b> ہے<br>قافیہ: آئی، لائی · ردیف: ہے'),
  BK(['آئی','لائی','گائی','بھائی','ہے','ہیں']));
 addPages(S,'نظم کا مطالعہ',[
  pg('آسان مشق ★: نظم کا مطالعہ|Poem Warm-up ★','بڑے کے ساتھ نظم کی سطر بلند آواز سے پڑھیں اور آخری لفظ پر تالی بجائیں۔','Trace a word, match rhyming pictures and spot rhyming words, with help.',
   CN(['scroll','musical-note'],'<b>نظم</b> مصرعوں میں لکھی جاتی ہے۔ مصرعوں کے آخر میں ملتی جلتی آواز والے لفظ آتے ہیں، جیسے <b>رات</b> اور <b>بات</b>۔','نظم'),
   TR('الف۔ لفظ پر لکھیں۔',['نظم'],5),
   BK(['مور','گلاب','تارا']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں اور ہم قافیہ لفظ بولیں۔',[['peacock','{{مور}} (شور)'],['rose','{{گلاب}} (کتاب)'],['star','{{تارا}} (پیارا)']],3),
   CH('ج۔ کیا یہ ہم قافیہ ہیں؟',[['رات، بات',['ہاں','نہیں'],0],['پھول، کتاب',['ہاں','نہیں'],1]])),
  pg('مشکل مشق ★★★: نظم کا مطالعہ|Poem Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find qafia and radeef, spot mistakes and complete a couplet.',
   PA('سردی\nٹھنڈی ٹھنڈی رات آئی ہے\nدادی نے رضائی بچھائی ہے\nامی نے گرم چائے بنائی ہے\nسب کے چہرے پر مسکان آئی ہے'),
   F('الف۔ نظم میں سے لکھیں۔',['ردیف: {{ہے}}','پہلے شعر کے قافیے: {{آئی}} اور {{بچھائی}}'],1,1),
   CH('ب۔ غلطی پکڑیں: صحیح یا غلط؟',[['اس نظم میں چار مصرعے اور دو شعر ہیں۔',0],['ردیف قافیے سے پہلے آتا ہے۔',1]],SG),
   F('ج۔ ہم قافیہ لفظ (جلائی، کھائی) لکھ کر مصرع پورا کریں۔',['ابو نے آگ {{جلائی}} ہے','ہم نے مونگ پھلی {{کھائی}} ہے'],1,1)),
  pg('جانچ: نظم کا مطالعہ (۱)|Topic Test: Poem Study (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check poem words and rhyming words.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   BK(['شاعر','مصرع','شعر','قافیہ','ردیف']),
   F('۱۔ خالی جگہ پُر کریں۔ (۵ نمبر)',['نظم لکھنے والا {{شاعر}} ہے۔','نظم کی ایک سطر {{مصرع}} ہے۔','دو مصرعے مل کر {{شعر}} بنتے ہیں۔','ہم آواز الفاظ {{قافیہ}} کہلاتے ہیں۔','بار بار آنے والا لفظ {{ردیف}} ہے۔'],1,1),
   CH('۲۔ ہم قافیہ لفظ پر دائرہ لگائیں۔ (۴ نمبر)',[['رات',['بات','دن'],0],['گلاب',['کتاب','پھول'],0],['تارا',['پیارا','چاند'],0],['دھول',['پھول','مٹی'],0]])),
  pg('جانچ: نظم کا مطالعہ (۲)|Topic Test: Poem Study (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check reading a short poem, poem or prose, and writing rhymes.',
   PA('چاند\nچاند گگن میں چمکا ہے\nسارا آنگن دمکا ہے'),
   F('۳۔ اس شعر میں (۳ نمبر)',['قافیہ: {{چمکا}} اور {{دمکا}}','ردیف: {{ہے}}'],1,1),
   CH('۴۔ نظم یا نثر؟ (۳ نمبر)',[['چاند گگن میں چمکا ہے',NN,0],['آج اسکول میں کھیلوں کا دن تھا۔',NN,1],['سچ ہمیشہ بولا کرو',NN,0]]),
   F('۵۔ ہم قافیہ لفظ لکھیں۔ (۳ نمبر)',['شام ۔ {{کام}}','پانی ۔ {{نانی}}','مور ۔ {{شور}}'],3,1),
   HOW),
  pg('الفاظ کی تختی: نظم کا مطالعہ|Word Mat: Poem Study','یہ تختی سامنے رکھیں۔ نظم پڑھتے اور لکھتے وقت دیکھیں۔','Know poem words, qafia and radeef, and rhyming word families.',
   CN(['scroll','fountain-pen','musical-note'],'مصرع + مصرع = شعر · شعر + شعر = نظم','نظم کیسے بنتی ہے؟'),
   TB([['شاعر','نظم لکھنے والا'],['مصرع','نظم کی ایک سطر'],['شعر','دو مصرعے'],['قافیہ','ہم آواز الفاظ: جہان، آسمان'],['ردیف','قافیے کے بعد بار بار آنے والا لفظ'],['مرکزی خیال','نظم کی سب سے اہم بات']],['لفظ','مطلب']),
   NO('<b>ہم قافیہ خاندان</b>: رات، بات، سات · شام، کام، آم، نام · تارا، پیارا، سارا · مور، شور، چور · پانی، نانی، رانی'),
   BK(['نظم','نثر','شاعر','مصرع','شعر','قافیہ','ردیف','عنوان']))]);

 /* ---- Topic 15: فہمِ عبارت ---- */
 mo(71,'فہمِ عبارت کیا ہے؟',
  CH('صحیح یا غلط؟',[['جواب ہمیشہ ایک لفظ میں لکھنا چاہیے۔',1],['سوال پڑھنے کے بعد عبارت دوبارہ پڑھنی چاہیے۔',0]],SG));
 mo(72,'عبارت پڑھیں',
  F('عبارت میں سے ڈھونڈ کر لکھیں۔',['بچے کیاریوں سے کیا نکالتے ہیں؟ {{گھاس}}','درخت ہمیں کیا دیتے ہیں؟ {{پھل، سایہ اور صاف ہوا}}'],1,1));
 mo(73,'الفاظ و معانی',
  BK(['کیاری','سایہ','شاخ','سوکھے']),
  F('ڈبے میں سے لفظ چن کر جملہ پورا کریں۔',['گرمی میں ہم درخت کے {{سایہ}} میں بیٹھے۔','چڑیا درخت کی {{شاخ}} پر بیٹھی ہے۔','خزاں میں {{سوکھے}} پتے گرتے ہیں۔','امی نے {{کیاری}} میں گلاب لگائے۔'],1,1));
 mo(74,'سوالات کے جوابات',
  CN(['memo','pencil'],'سوال کے الفاظ جواب میں استعمال کریں۔ سوال: باغ کہاں ہے؟ جواب: <b>باغ</b> دادا جان کے گھر کے پیچھے <b>ہے</b>۔','مکمل جملے میں جواب'),
  WR('مکمل جملوں میں جواب لکھیں۔',['۱۔ دادا جان پودوں کو پانی کب دیتے ہیں؟','جواب: '+L,'۲۔ بچے اتوار کو کیا کرتے ہیں؟','جواب: '+L]));
 mo(75,'درست یا غلط',
  CH('اور جملے: درست یا غلط؟',[['دادا جان شام کو پودوں کو پانی دیتے ہیں۔',1],['باغ میں لیموں کا درخت ہے۔',0]],DG),
  WR('غلط جملوں کو درست کر کے لکھیں۔',['باغ میں سیب کے درخت ہیں۔ ← '+L,'سردیوں میں درختوں پر آم لگتے ہیں۔ ← '+L]));
 mo(76,'مترادف اور متضاد',
  BK(['دنیا','باغ','درخت','پانی','خوش','ہوا']),
  F('ہر لفظ کا مترادف لکھیں۔',['جہان: {{دنیا}}','گلشن: {{باغ}}','پیڑ: {{درخت}}','آب: {{پانی}}','مسرور: {{خوش}}','نسیم: {{ہوا}}'],3,1),
  MA('متضاد ملائیں۔',['دن','اونچا','آگے','نیا'],['رات','نیچا','پیچھے','پرانا']));
 mo(77,'واحد اور جمع',
  F('اور جمع لکھیں۔',['درخت ۔ {{درخت}}','کیاری ۔ {{کیاریاں}}','شاخ ۔ {{شاخیں}}','پھل ۔ {{پھل}}'],4,1),
  SO('واحد یا جمع؟ صحیح خانے میں لکھیں۔',['واحد','جمع'],['پودا','پتے','چڑیاں','باغ'],[0,1,1,0]));
 mo(78,'مرکزی خیال',
  WR('"سکول کی لائبریری" کا مرکزی خیال ایک جملے میں لکھیں۔',[L]));
 mo(79,'ایک اور عبارت',
  F('عبارت میں سے ڈھونڈ کر لکھیں۔',['لائبریری میں کن مضامین کی کتابیں ہیں؟ {{کہانیوں، سائنس اور تاریخ}}','کتابیں ہماری بہترین {{دوست}} ہیں۔'],1,1));
 mo(80,'اپنی عبارت لکھیں',
  BK(['خوبصورت','صاف','بڑا','ہرا بھرا','پرسکون']),
  NO('<b>اپنی عبارت جانچیں</b>: ☐ عنوان ہے۔ ☐ ہر جملہ ایک ہی موضوع کے بارے میں ہے۔ ☐ دو صفت لکھیں۔ ☐ ہر جملے کے آخر میں ختمہ (۔) ہے۔'));
 addPages(S,'فہمِ عبارت',[
  pg('آسان مشق ★: فہمِ عبارت|Comprehension Warm-up ★','بڑے عبارت پڑھ کر سنائیں۔ بچہ جواب انگلی رکھ کر ڈھونڈے۔','Read a very short passage, trace a word and answer simple questions, with help.',
   TR('الف۔ لفظ پر لکھیں۔',['عبارت'],4),
   PA('ہمارا مرغا\nہمارے گھر میں ایک لال مرغا ہے۔ وہ ہر صبح بانگ دیتا ہے۔ ہم اسے دانہ اور پانی دیتے ہیں۔'),
   CP('ب۔ تصویر دیکھیں اور جواب چنیں۔',[['rooster','مرغے کا رنگ کیا ہے؟',0],['sunrise','مرغا بانگ کب دیتا ہے؟',1]],['لال','صبح','رات']),
   BK(['مرغا','دانہ','پانی']),
   F('ج۔ خالی جگہ پُر کریں۔',['ہمارے گھر میں ایک لال {{مرغا}} ہے۔','ہم اسے {{دانہ}} اور {{پانی}} دیتے ہیں۔'],1,1)),
  pg('مشکل مشق ★★★: فہمِ عبارت|Comprehension Challenge ★★★','غور سے پڑھیں۔ کچھ جواب عبارت میں سیدھے نہیں لکھے، سوچ کر بتائیں۔','Read a new passage, infer answers, explain why and find the main idea.',
   PA('بازار کی سیر\nجمعے کی شام ابو، زینب اور اس کا چھوٹا بھائی سبزی منڈی گئے۔ وہاں بہت رش تھا۔ ابو نے ٹماٹر، آلو اور پالک خریدے۔ زینب نے چھوٹے بھائی کا ہاتھ مضبوطی سے پکڑے رکھا۔ واپسی پر ابو نے دونوں کو گرم گرم جلیبیاں کھلائیں۔ گھر پہنچ کر زینب نے امی کو ساری بات سنائی۔'),
   CH('الف۔ سوچ کر جواب دیں۔',[['زینب نے بھائی کا ہاتھ کیوں پکڑے رکھا؟',['تاکہ وہ رش میں گم نہ ہو','تاکہ وہ جلیبی نہ کھائے'],0],['زینب اپنے بھائی کا کیسا خیال رکھتی ہے؟',['بہت اچھا','بالکل نہیں'],0]]),
   F('ب۔ عبارت میں سے لکھیں۔',['ابو نے کون سی سبزیاں خریدیں؟ {{ٹماٹر، آلو اور پالک}}','گرم کا متضاد: {{ٹھنڈا}}'],1,1),
   WR('ج۔ اس عبارت کا ایک نیا عنوان اور مرکزی خیال لکھیں۔',['عنوان: ____________________','مرکزی خیال: '+L])),
  pg('جانچ: فہمِ عبارت (۱)|Topic Test: Comprehension (1)','بڑے سوال پڑھ کر سنائیں اور ۱۷ میں سے نمبر دیں۔','Check reading a passage, answering questions and true or false.',
   SC('۱۷','۷','۸','۱۲','۱۳','۱۷'),
   PA('ہمارے محلے میں ایک چھوٹا سا ڈاکخانہ ہے۔ وہاں لوگ خط اور پارسل بھیجتے ہیں۔ ڈاکیا روز سائیکل پر گھر گھر خط پہنچاتا ہے۔ عید سے پہلے ڈاکخانے میں بہت کام ہوتا ہے کیونکہ لوگ اپنے رشتہ داروں کو عید کارڈ بھیجتے ہیں۔'),
   CH('۱۔ صحیح جواب پر دائرہ لگائیں۔ (۴ نمبر)',[['ڈاکخانہ کہاں ہے؟',['محلے میں','گاؤں سے باہر'],0],['ڈاکیا کس چیز پر خط پہنچاتا ہے؟',['سائیکل','گاڑی'],0],['ڈاکخانے میں لوگ کیا بھیجتے ہیں؟',['خط اور پارسل','کھانا'],0],['کس موقع پر بہت کام ہوتا ہے؟',['عید سے پہلے','گرمیوں میں'],0]]),
   CH('۲۔ درست یا غلط؟ (۳ نمبر)',[['ڈاکخانہ بہت بڑا ہے۔',1],['ڈاکیا روز خط لاتا ہے۔',0],['ڈاکیا پیدل خط پہنچاتا ہے۔',1]],DG)),
  pg('جانچ: فہمِ عبارت (۲)|Topic Test: Comprehension (2)','دونوں صفحوں کے نمبر جمع کریں۔ عبارت پچھلے صفحے پر ہے۔','Check word meanings, opposites, plurals and a full-sentence answer.',
   MA('۳۔ لفظ کو معنی سے ملائیں۔ (۳ نمبر)',['ڈاکیا','پارسل','رشتہ دار'],['خط پہنچانے والا','سامان کا بند ڈبا','خاندان کے لوگ']),
   F('۴۔ متضاد اور جمع لکھیں۔ (۴ نمبر)',['چھوٹا کا متضاد: {{بڑا}}','پہلے کا متضاد: {{بعد}}','خط کی جمع: {{خطوط}}','گھر کی جمع: {{گھر}}'],2,1),
   WR('۵۔ مکمل جملے میں جواب لکھیں: عید سے پہلے ڈاکخانے میں بہت کام کیوں ہوتا ہے؟ (۲ نمبر)',[L]),
   CH('۶۔ عبارت کا بہترین عنوان کیا ہے؟ (۱ نمبر)',[['',['ہمارا ڈاکخانہ','عید کی خریداری'],0]]),
   HOW),
  pg('الفاظ کی تختی: فہمِ عبارت|Word Mat: Comprehension','یہ تختی سامنے رکھیں۔ ہر عبارت پڑھتے وقت یہ قدم اٹھائیں۔','Know the steps for reading a passage, question words and word work.',
   CY('عبارت پڑھنے کے قدم',[['open-book','۱۔ عبارت پڑھیں'],['red-question-mark','۲۔ سوال پڑھیں'],['magnifying-glass-tilted-left','۳۔ جواب ڈھونڈیں'],['pencil','۴۔ مکمل جملہ لکھیں']]),
   TB([['کون؟','کسی شخص کے بارے میں'],['کیا؟','کسی چیز یا کام کے بارے میں'],['کب؟','وقت کے بارے میں'],['کہاں؟','جگہ کے بارے میں'],['کیوں؟','وجہ کے بارے میں']],['سوالیہ لفظ','جواب میں کیا بتائیں']),
   NO('<b>مترادف</b>: ایک جیسے معنی (خشک، سوکھا) · <b>متضاد</b>: الٹے معنی (صبح، شام)<br><b>مرکزی خیال</b>: عبارت کی سب سے اہم بات · <b>عنوان</b>: عبارت کا نام'),
   BK(['عبارت','سوال','جواب','مرکزی خیال','عنوان','مترادف','متضاد','واحد','جمع']))]);
});

/* D69: Grade 3 Science topics 1 to 4 (The human body; Forces and magnets; States of matter; Life cycles).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const ORG=['brain','heart','lungs','stomach'],SLG=['solid','liquid','gas'];

 /* ---- Topic 1: The human body ---- */
 mo(1,'Organs and Their Jobs',
  CN(['brain','red-heart','lungs'],'An <b>organ</b> is a body part with a special job. Organs work together to keep us alive.','Organs work together'),
  CP('B. Which organ is talking? Circle.',[['brain','"I help you think and remember."',0],['red-heart','"I pump blood all round your body."',1],['lungs','"I take in fresh air."',2],['pot-of-food','"I break down your lunch."',3]],ORG));
 mo(2,'Healthy or Unhealthy?',
  CN(['person-running','sleeping-face','potable-water','soap'],'Five keys to good health: a <b>balanced diet</b>, <b>exercise</b> every day, plenty of <b>sleep</b>, clean <b>water</b> and good <b>hygiene</b>.','Keys to good health'),
  MA('B. Match the habit to how it helps. Write the letter in the box.',['exercise','sleep','washing hands','drinking water','eating vegetables'],['makes the heart strong','lets the body rest','stops germs spreading','keeps the body working well','helps fight illness']),
  WR('C. Write one healthy habit you will try this week.',[L]));
 mo(3,'Body Facts',
  CN(['bone','person-running'],'<b>Muscles</b> are joined to bones. A muscle can only <b>pull</b>, so muscles work in <b>pairs</b>.','Bones and muscles'),
  BK(['joint','skull','ribs','spine']),
  F('B. Use the words in the box.',['The place where two bones meet is a {{joint}}.','The {{spine}} is also called the backbone.','The {{ribs}} protect the heart and lungs.','The {{skull}} protects the brain.'],1),
  CH('C. True or false? Circle.',[['Muscles push bones.',1],['The heart is a muscle.',0]],TF));
 addPages(S,'The human body',[
  pg('Human Body Warm-up ★','Start here if this topic is new. Point to each part on your own body.','Name the main organs and what they do.',
   CN(['person'],'Our body has parts we can see, like eyes, hands and feet. Inside are <b>organs</b> like the brain, heart, lungs and stomach, and <b>bones</b> that hold us up.','Inside our body'),
   CP('A. Name the organ. Circle.',[['brain','I think with it.',0],['red-heart','It beats in my chest.',1],['lungs','I breathe with them.',2]],['brain','heart','lungs']),
   BK(['brain','heart','lungs','bones']),
   F('B. Use the words in the box.',['I think with my {{brain}}.','My {{heart}} pumps blood.','I breathe with my {{lungs}}.','My {{bones}} hold me up.'],1),
   CH('C. Healthy or unhealthy? Circle.',[['brushing teeth',0],['eating sweets all day',1],['playing outside',0],['going to bed very late',1]],['healthy','unhealthy'])),
  pg('Human Body Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how organs, bones and muscles work together.',
   CH('A. True or false? Circle.',[['A newborn baby has more bones than an adult.',0],['The lungs pump blood round the body.',1],['Muscles work in pairs.',0],['The stomach is protected by the skull.',1],['Your heart beats faster when you run.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['heart','lungs','skull'],2],['',['spine','ribs','stomach'],2],['',['sleep','exercise','sweets'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Hamza says: "My muscles push my arm straight."',1],['Sara says: "The ribs keep my heart safe."',0],['Umar says: "Water helps my body work well."',0]],YN),
   WR('D. Why does your heart beat faster when you run? Use the word blood.',[L,L])),
  pg('Topic Test: The Human Body (1)','A grown-up reads the instructions and marks the test out of 20.','Check organs and bones.',
   SC(20,10,16),
   MA('1. Match the organ to its job. Write the letter in the box. (5 marks)',['brain','heart','lungs','stomach','skeleton'],['controls the body','pumps blood','take in air','breaks down food','holds the body up']),
   SO('2. Sort them. Is it an organ or a bone? (6 marks)',['Organ','Bone'],['heart','skull','lungs','spine','stomach','ribs'],[0,1,0,1,0,1])),
  pg('Topic Test: The Human Body (2)','Add up your marks from both pages.','Check muscles, joints and healthy habits.',
   CH('3. True or false? Circle. (5 marks)',[['Muscles can only pull.',0],['The skull protects the lungs.',1],['Exercise makes the heart stronger.',0],['A knee is a joint.',0],['We do not need sleep to grow.',1]],TF),
   BK(['skeleton','joint','hygiene','muscles']),
   F('4. Use the words in the box. (4 marks)',['All our bones together make the {{skeleton}}.','Two bones meet at a {{joint}}.','Keeping clean is called {{hygiene}}.','{{muscles}} pull on bones to move them.'],1),
   HOW),
  pg('Word Mat: The Human Body','Keep this mat on the table. Read the words together.','Know the key words and facts about the human body.',
   CN(['brain','red-heart','lungs'],'<b>brain</b>: controls the body · <b>heart</b>: pumps blood · <b>lungs</b>: take in air · <b>stomach</b>: breaks down food','Organs'),
   CN(['bone','x-ray'],'<b>skeleton</b>: about 206 bones in an adult · <b>skull</b> protects the brain · <b>ribs</b> protect the heart and lungs · <b>spine</b> (backbone) holds us up','Skeleton'),
   CN(['person-running'],'<b>muscles</b> are joined to bones and pull them · they work in <b>pairs</b> · bones meet at <b>joints</b>: elbow, knee, shoulder, hip','Muscles and joints'),
   NO('<b>Keys to good health</b>: balanced diet · exercise · sleep · clean water · hygiene<br><b>Did you know?</b> The heart is a muscle that never stops working.'),
   BK(['organ','brain','heart','lungs','stomach','skeleton','skull','ribs','spine','muscle','joint','hygiene']),
   DR('Draw a body outline. Draw and label the brain, heart and lungs.',80))]);

 /* ---- Topic 2: Forces and magnets ---- */
 mo(4,'Push or Pull?',
  CN(['soccer-ball','kite'],'A <b>force</b> is a push or a pull. Forces can start, stop, speed up, slow down, turn or squash things.','What forces do'),
  CH('B. What does the force do? Circle.',[['A goalkeeper catches the ball.',['stops it','changes its shape'],0],['You squeeze a lump of clay.',['changes its shape','makes it faster'],0]]),
  CP('C. Push or pull? Circle.',[['shopping-cart','moving a trolley in front of you',0],['tractor','a tractor towing a trailer',1],['fishing-pole','reeling in a fish',1],['bicycle','pressing the pedals',0]],['push','pull']));
 mo(5,'Magnetic or Not?',
  CN(['magnet','paperclip'],'A <b>magnet</b> attracts things made of <b>iron</b> or <b>steel</b>, and a few other metals like nickel. Most metals, like aluminium, copper, gold and silver, are <b>not</b> magnetic. Wood, plastic, glass and paper are not magnetic either.','Magnetic materials'),
  CP('B. Will a magnet pick it up? Circle.',[['paperclip','a steel paper clip',0],['safety-pin','a steel safety pin',0],['nut-and-bolt','an iron bolt',0],['pencil','a wooden pencil',1],['soccer-ball','a rubber ball',1],['page-with-curl','a sheet of paper',1]],YN));
 mo(6,'Magnet Facts',
  CN(['magnet','compass'],'Every magnet has a <b>north pole</b> (N) and a <b>south pole</b> (S). <b>Like</b> poles (N and N, S and S) <b>repel</b>: they push apart. <b>Unlike</b> poles (N and S) <b>attract</b>: they pull together.','Poles'),
  NO('Hamza tested three magnets. He counted how many paper clips each one held in a chain.'),
  TB([['Magnet A','4'],['Magnet B','9'],['Magnet C','6']],['Magnet','Paper clips held']),
  CH('B. Answer about Hamza\'s test.',[['Which magnet is the strongest?',['A','B','C'],1],['Which magnet is the weakest?',['A','B','C'],0]]));
 addPages(S,'Forces and magnets',[
  pg('Forces and Magnets Warm-up ★','Start here if this topic is new. Push and pull a toy car with a grown-up.','Spot pushes and pulls and test what a magnet picks up.',
   CN(['shopping-cart','kite'],'A <b>push</b> moves something away from you. A <b>pull</b> moves something towards you.','Push and pull'),
   CH('A. Push or pull? Circle.',[['kicking a ball',0],['pulling up socks',1],['closing a door',0],['pulling a wagon',1]],['push','pull']),
   CP('B. Does a magnet pick it up? Circle.',[['paperclip','a paper clip',0],['pencil','a pencil',1],['safety-pin','a pin',0],['crayon','a crayon',1]],YN),
   BK(['force','magnet','iron']),
   F('C. Use the words in the box.',['A push or a pull is a {{force}}.','A {{magnet}} pulls paper clips.','Magnets attract {{iron}}.'],1)),
  pg('Forces and Magnets Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain forces, friction and magnetic poles.',
   CN(['running-shoe','ice-skate'],'<b>Friction</b> is a force that slows moving things. Rough surfaces (carpet, grass) make a lot of friction. Smooth surfaces (ice, polished floor) make little friction.','Friction'),
   CH('A. True or false? Circle.',[['All shiny metals are magnetic.',1],['Friction helps us walk without slipping.',0],['Two south poles pull together.',1],['A ball rolls further on carpet than on tiles.',1]],TF),
   CH('B. Which surface has the most friction? Circle.',[['',['ice','sandpaper','glass'],1],['',['grass','polished floor','ice'],0]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Aiza says: "A foil wrapper is not magnetic."',0],['Zain says: "N and N poles attract."',1]],YN),
   WR('D. Why do football boots have studs on the bottom?',[L,L])),
  pg('Topic Test: Forces and Magnets (1)','A grown-up reads the instructions and marks the test out of 20.','Check pushes, pulls and magnetic materials.',
   SC(20,10,16),
   CH('1. Push or pull? Circle. (4 marks)',[['opening a drawer',1],['throwing a ball',0],['pulling a rope',1],['pushing a pram',0]],['push','pull']),
   SO('2. Sort the objects. (6 marks)',['Magnetic','Not magnetic'],['iron nail','plastic ruler','steel pin','glass marble','paper clip','wooden block'],[0,1,0,1,0,1])),
  pg('Topic Test: Forces and Magnets (2)','Add up your marks from both pages.','Check poles, friction and what forces do.',
   CH('3. Attract or repel? Circle. (4 marks)',[['N and N',1],['N and S',0],['S and S',1],['S and N',0]],['attract','repel']),
   CH('4. What does the force do? Circle. (2 marks)',[['You stamp on a can.',['changes its shape','makes it faster'],0],['A fielder stops the ball.',['stops it','changes its shape'],0]]),
   BK(['friction','repel','poles','force']),
   F('5. Use the words in the box. (4 marks)',['A magnet has two {{poles}}.','Like poles {{repel}}.','{{friction}} slows a rolling ball.','A push or a pull is a {{force}}.'],1),
   HOW),
  pg('Word Mat: Forces and Magnets','Keep this mat on the table. Read the words together.','Know the key words and facts about forces and magnets.',
   CN(['shopping-cart','fishing-pole'],'<b>force</b>: a push or a pull · forces make things start, stop, speed up, slow down, turn or change shape','Forces'),
   CN(['running-shoe','ice-skate'],'<b>friction</b>: a force that slows moving things · rough surfaces: more friction · smooth surfaces: less friction','Friction'),
   CN(['magnet','paperclip'],'<b>magnetic</b>: iron, steel, nickel · <b>not magnetic</b>: wood, plastic, glass, paper, rubber, aluminium, copper','Magnets'),
   NO('<b>Poles</b>: N and S · like poles <b>repel</b> (N+N, S+S) · unlike poles <b>attract</b> (N+S)<br><b>Uses of magnets</b>: compass, fridge door, toys, sorting cans for recycling'),
   BK(['force','push','pull','friction','magnet','attract','repel','pole','north','south']),
   DR('Draw two magnets that attract. Label the poles N and S.',80))]);

 /* ---- Topic 3: States of matter ---- */
 mo(7,'Solid, Liquid or Gas?',
  CN(['ice','droplet','wind-face'],'Everything around us is made of <b>matter</b>. Matter can be a <b>solid</b>, a <b>liquid</b> or a <b>gas</b>. These are the three states of matter.','Three states'),
  CP('B. Solid, liquid or gas? Circle.',[['rock','a rock',0],['glass-of-milk','milk',1],['balloon','the air in a balloon',2],['ice','an ice cube',0],['droplet','rain',1],['bubbles','the air in bubbles',2]],SLG));
 mo(8,'Changing State',
  CN(['fire','snowflake'],'<b>Heating</b> turns a solid into a liquid (<b>melting</b>) and a liquid into a gas (<b>evaporating</b> or <b>boiling</b>). <b>Cooling</b> turns a gas into a liquid (<b>condensing</b>) and a liquid into a solid (<b>freezing</b>).','Heating and cooling'),
  CH('B. Heating or cooling? Circle.',[['butter melting in a hot pan',0],['water turning to ice in the freezer',1]],['heating','cooling']),
  BK(['evaporates','condenses']),
  F('C. Use the words in the box.',['A puddle {{evaporates}} on a sunny day.','Water vapour {{condenses}} on a cold mirror.'],1));
 mo(9,'Properties',
  CN(['rock','glass-of-milk','balloon'],'<b>Solids</b> keep their own shape. <b>Liquids</b> flow and take the shape of their container. <b>Gases</b> spread out to fill any space, and most gases cannot be seen.','Properties of matter'),
  CH('B. Solid, liquid or gas? Circle.',[['It can be poured.',1],['It keeps its own shape.',0],['It fills the whole room.',2],['It can be squashed into a small space.',2],['It takes the shape of a cup.',1]],SLG),
  WR('C. Name one solid, one liquid and one gas in your kitchen.',['Solid: ____________  Liquid: ____________  Gas: ____________']));
 addPages(S,'States of matter',[
  pg('States of Matter Warm-up ★','Start here if this topic is new. Look at ice, water and the air in a balloon with a grown-up.','Sort simple things into solid, liquid and gas.',
   CN(['ice','droplet','balloon'],'Ice is a <b>solid</b>. Water is a <b>liquid</b>. The air in a balloon is a <b>gas</b>.','Solid, liquid, gas'),
   CP('A. Solid, liquid or gas? Circle.',[['rock','a stone',0],['glass-of-milk','milk',1],['wind-face','air',2],['books','a book',0],['droplet','water',1],['balloon','the air in a balloon',2]],SLG),
   BK(['melts','freezes','pour']),
   F('B. Use the words in the box.',['Ice cream {{melts}} in the sun.','Water {{freezes}} into ice.','We can {{pour}} a liquid.'],1)),
  pg('States of Matter Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain changes of state and tricky materials.',
   CH('A. True or false? Circle.',[['When water boils it turns into a gas.',0],['Melting needs cooling.',1],['Water vapour is a gas we cannot see.',0],['Clouds form when water vapour cools and condenses.',0]],TF),
   CN(['sun','cloud','cloud-with-rain'],'The <b>water cycle</b>: the Sun heats the sea, vapour rises, cools into clouds and falls as rain.','The water cycle'),
   BK(['evaporates','condenses','falls']),
   F('B. Use the words in the box.',['The Sun warms the sea and water {{evaporates}}.','High up, the vapour cools and {{condenses}} into clouds.','Rain {{falls}} back down to the ground.'],1),
   WR('C. Why do wet clothes dry faster on a hot, windy day?',[L,L])),
  pg('Topic Test: States of Matter (1)','A grown-up reads the instructions and marks the test out of 20.','Check sorting solids, liquids and gases.',
   SC(20,10,16),
   SO('1. Sort them. (9 marks)',['Solid','Liquid','Gas'],['brick','juice','steam','coin','oil','air','pencil','milk','smoke'],[0,1,2,0,1,2,0,1,2]),
   CH('2. Circle the answer. (3 marks)',[['Which keeps its own shape?',['solid','liquid','gas'],0],['Which spreads out to fill a room?',['solid','liquid','gas'],2],['Which takes the shape of its container but can be poured?',['solid','liquid','gas'],1]])),
  pg('Topic Test: States of Matter (2)','Add up your marks from both pages.','Check melting, freezing, evaporating and condensing.',
   CH('3. Heating or cooling? Circle. (4 marks)',[['ice melting',0],['juice freezing into a lolly',1],['a puddle drying up',0],['steam turning to drops on a lid',1]],['heating','cooling']),
   BK(['melting','freezing','evaporating','condensing']),
   F('4. Name the change. Use the words in the box. (4 marks)',['solid to liquid: {{melting}}','liquid to solid: {{freezing}}','liquid to gas: {{evaporating}}','gas to liquid: {{condensing}}'],2),
   HOW),
  pg('Word Mat: States of Matter','Keep this mat on the table. Read the words together.','Know the key words and facts about solids, liquids and gases.',
   CN(['rock','ice'],'<b>solid</b>: keeps its shape · can be held · stone, wood, ice, coin','Solid'),
   CN(['droplet','glass-of-milk'],'<b>liquid</b>: flows · takes the shape of its container · water, milk, oil, juice','Liquid'),
   CN(['balloon','wind-face'],'<b>gas</b>: spreads out to fill any space · often invisible · air, steam, water vapour','Gas'),
   NO('<b>Changes of state</b>: solid → liquid: <b>melting</b> · liquid → solid: <b>freezing</b> · liquid → gas: <b>evaporating</b> (or boiling) · gas → liquid: <b>condensing</b><br><b>Water</b> melts at 0 °C and boils at 100 °C'),
   BK(['matter','solid','liquid','gas','melt','freeze','evaporate','condense','boil','vapour']),
   DR('Draw water as a solid, a liquid and a gas. Label each one.',80))]);

 /* ---- Topic 4: Life cycles ---- */
 mo(10,'Butterfly Life Cycle',
  CN(['egg','bug','butterfly'],'A butterfly\'s body changes shape completely as it grows. This is called <b>metamorphosis</b>. egg → caterpillar (larva) → pupa (chrysalis) → adult butterfly → eggs again.','Metamorphosis'),
  BK(['egg','caterpillar','pupa','butterfly']),
  CY('B. Label the stages. Use the words in the box.',[['egg','{{egg}}'],['bug','{{caterpillar}}'],['leaf-fluttering-in-wind','{{pupa}}'],['butterfly','{{butterfly}}']],1),
  CH('C. Which stage? Circle.',[['It eats leaves and grows very fast.',['caterpillar','pupa'],0],['It does not eat. Its body changes inside a case.',['pupa','egg'],0],['It drinks nectar and lays eggs.',['butterfly','caterpillar'],0],['It is laid on a leaf.',['egg','pupa'],0]]));
 mo(11,'Frog Life Cycle',
  CN(['frog','water-wave'],'Frogs are <b>amphibians</b>. They start life in water and later live on land and in water. A tadpole breathes with <b>gills</b>. An adult frog breathes with <b>lungs</b> and through its skin.','Amphibians'),
  CY('B. Number the frog life cycle 1 to 4.',[['frog','{{4}} adult frog'],['egg','{{1}} frogspawn (eggs)'],['fish','{{2}} tadpole'],['frog','{{3}} froglet']],1),
  CH('C. True or false? Circle.',[['A tadpole lives on dry land.',1]],TF));
 mo(12,'Plant Life Cycle',
  CN(['tulip','honeybee'],'seed → <b>germination</b> → seedling → adult plant → flower → <b>pollination</b> (bees and wind carry pollen) → fruit with seeds → <b>seed dispersal</b> (seeds are spread to new places).','A flowering plant'),
  CH('B. How is the seed spread? Circle.',[['a dandelion seed with fluffy hairs',['wind','animals'],0],['a coconut floating in the sea',['water','wind'],0],['a mango seed dropped by a parrot',['animals','water'],0]]),
  BK(['germination','pollination','dispersal']),
  F('C. Use the words in the box.',['When a seed starts to grow, it is called {{germination}}.','When bees carry pollen between flowers, it is called {{pollination}}.','When seeds are spread to new places, it is called seed {{dispersal}}.'],1));
 addPages(S,'Life cycles',[
  pg('Life Cycles Warm-up ★','Start here if this topic is new. Look at baby photos and talk about how living things grow.','Order simple life cycles.',
   CN(['hatching-chick','chicken'],'All living things are born, <b>grow</b>, have young and die. This is a <b>life cycle</b>. A chick hatches from an egg and grows into a hen.','Living things grow'),
   CY('A. Number the hen\'s life cycle 1 to 3.',[['chicken','{{3}} hen'],['egg','{{1}} egg'],['hatching-chick','{{2}} chick']],1),
   CH('B. Who grows into who? Circle.',[['A caterpillar grows into a',['butterfly','bee'],0],['A tadpole grows into a',['frog','fish'],0],['A seed grows into a',['plant','stone'],0],['A baby grows into an',['adult','animal'],0]]),
   BK(['egg','grow','seed']),
   F('C. Use the words in the box.',['A frog lays an {{egg}} in water.','All living things {{grow}}.','A plant grows from a {{seed}}.'],1)),
  pg('Life Cycles Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare life cycles and explain each stage.',
   CH('A. True or false? Circle.',[['A baby lizard looks like a small adult lizard.',0],['A caterpillar looks like a small butterfly.',1],['A tadpole breathes with gills.',0],['A pupa eats lots of leaves.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['Has a pupa stage:',['butterfly','frog'],1],['Gives birth to live young:',['goat','hen'],1]]),
   CY('C. The human life cycle. Number the stages 1 to 5.',[['baby','{{1}} baby'],['old-man','{{5}} old age'],['child','{{2}} child'],['man','{{4}} adult'],['boy','{{3}} teenager']]),
   WR('D. How is a butterfly\'s life cycle different from a dog\'s?',[L,L])),
  pg('Topic Test: Life Cycles (1)','A grown-up reads the instructions and marks the test out of 20.','Check the butterfly and frog life cycles.',
   SC(20,10,16),
   CY('1. Number the butterfly life cycle 1 to 4. (4 marks)',[['butterfly','{{4}} butterfly'],['leaf-fluttering-in-wind','{{3}} pupa'],['egg','{{1}} egg'],['bug','{{2}} caterpillar']]),
   CY('2. Number the frog life cycle 1 to 4. (4 marks)',[['frog','{{3}} froglet'],['egg','{{1}} frogspawn'],['frog','{{4}} frog'],['fish','{{2}} tadpole']]),
   CH('3. Circle the answer. (3 marks)',[['A young butterfly is called a',['caterpillar','tadpole'],0],['A frog is an',['amphibian','insect'],0],['The change from caterpillar to butterfly is',['metamorphosis','germination'],0]])),
  pg('Topic Test: Life Cycles (2)','Add up your marks from both pages.','Check the plant life cycle and comparing life cycles.',
   MA('4. Match the word to its meaning. Write the letter in the box. (4 marks)',['germination','pollination','seed dispersal','fruit'],['a seed starts to grow','pollen is carried to a flower','seeds are spread to new places','keeps the seeds safe']),
   CH('5. True or false? Circle. (5 marks)',[['Every living thing has a life cycle.',0],['A seedling is a young plant.',0],['A tadpole lives on land.',1],['A hen gives birth to live chicks.',1],['A pupa does not eat.',0]],TF),
   HOW),
  pg('Word Mat: Life Cycles','Keep this mat on the table. Read the words together.','Know the key words and facts about life cycles.',
   CN(['egg','bug','butterfly'],'<b>butterfly</b>: egg → caterpillar (larva) → pupa (chrysalis) → butterfly · this change is <b>metamorphosis</b>','Insect'),
   CN(['egg','fish','frog'],'<b>frog</b>: frogspawn → tadpole → froglet → frog · frogs are <b>amphibians</b>','Amphibian'),
   CN(['seedling','tulip','red-apple'],'<b>plant</b>: seed → germination → seedling → adult plant → flower → pollination → fruit → seed dispersal','Flowering plant'),
   NO('<b>Birds</b>: egg → chick → adult · <b>Mammals</b> (cow, cat, people): live young → young → adult<br><b>Every life cycle</b>: born · grow · have young · die'),
   BK(['life cycle','metamorphosis','larva','pupa','amphibian','tadpole','germination','pollination','dispersal','mammal']),
   DR('Draw the life cycle of a butterfly in a circle with arrows.',80))]);
});

/* D70: Grade 3 Science topics 5 to 8 (Natural resources; The Sun and shadows; Habitats and adaptation; Electricity and safety).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const NM=['natural','man-made'],RRR=['reduce','reuse','recycle'],AWL=['air','water','land'],RN=['renewable','non-renewable'];
 const CI=['conductor','insulator'],SAFE=['safe','not safe'];

 /* ---- Topic 5: Natural resources ---- */
 mo(13,'Natural or Man-made?',
  CN(['droplet','wood','rock'],'A <b>natural resource</b> is something useful that comes from nature, like water, air, soil, wood, stone and sunlight. <b>Man-made</b> things are made by people from natural resources. Glass is made from sand, and paper is made from wood.','Natural resources'),
  CP('B. Natural or man-made? Circle.',[['sun','sunlight',0],['brick','a brick',1],['evergreen-tree','a tree',0],['rock','a stone',0]],NM));
 mo(14,'The 3 Rs',
  CN(['recycling-symbol','wastebasket'],'<b>Reduce</b>: use less. <b>Reuse</b>: use something again. <b>Recycle</b>: turn old things into new things. The 3 Rs save natural resources and make less rubbish.','The 3 Rs'),
  SO('B. Sort the rubbish for recycling.',['Paper','Plastic','Glass'],['newspaper','shampoo bottle','pickle jar','cereal box','plastic cup','glass bottle'],[0,1,2,0,1,2]),
  WR('C. Write one thing you can reuse at home and how you will use it.',[L]));
 mo(15,'Pollution',
  CN(['factory','automobile','litter-in-bin-sign'],'<b>Pollution</b> is when harmful things get into the air, water or land. Smoke, waste and litter harm plants, animals and people. In winter, smoke and fog can mix to make <b>smog</b>.','Pollution'),
  CH('B. Which kind of pollution is it? Circle.',[['black smoke from a chimney',0],['oil spilled into the sea',1],['plastic bags on an empty plot',2],['burning rubbish',0]],AWL),
  WP('C. Solve.',['A class picked up 18 bottles on Monday and 14 on Tuesday. They picked up {{32}} bottles.']));
 addPages(S,'Natural resources',[
  pg('Natural Resources Warm-up ★','Start here if this topic is new. Find things at home that come from nature.','Name natural resources and simple ways to care for them.',
   CN(['droplet','wind-face','evergreen-tree'],'Nature gives us <b>water</b> to drink, <b>air</b> to breathe, <b>soil</b> to grow food and <b>trees</b> for wood.','Gifts from nature'),
   CP('A. Where does it come from? Circle.',[['wood','wood for a table',0],['glass-of-milk','milk',1],['potable-water','drinking water',2]],['a tree','a cow','a river']),
   BK(['water','air','trees','bin']),
   F('B. Use the words in the box.',['We drink {{water}}.','We breathe {{air}}.','Wood comes from {{trees}}.','Put litter in the {{bin}}.'],1),
   CH('C. Good for the Earth or bad? Circle.',[['turning off a dripping tap',0],['throwing litter in a river',1],['planting a tree',0],['leaving lights on all day',1]],['good','bad'])),
  pg('Natural Resources Challenge ★★★','Read each question on your own first. A grown-up can help.','Sort renewable and non-renewable resources and explain the 3 Rs.',
   CN(['sun','wind-face','oil-drum'],'<b>Renewable</b> resources do not run out: sunlight, wind and flowing water. <b>Non-renewable</b> resources took millions of years to form and will run out one day: coal, oil and natural gas.','Renewable or not?'),
   CH('A. Renewable or non-renewable? Circle.',[['sunlight',0],['coal',1],['wind',0],['natural gas',1]],RN),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Throwing a bottle in the bin is the same as recycling it."',1],['Noor says: "Reduce is the best R because it makes the least rubbish."',0]],YN),
   WR('C. Why is it better to make electricity from sunlight than from coal?',[L,L])),
  pg('Topic Test: Natural Resources (1)','A grown-up reads the instructions and marks the test out of 20.','Check natural and man-made things and the 3 Rs.',
   SC(22,11,18),
   SO('1. Sort them. (6 marks)',['Natural','Man-made'],['water','plastic','soil','glass','wood','cement'],[0,1,0,1,0,1]),
   CH('2. Reduce, reuse or recycle? Circle. (4 marks)',[['taking a cloth bag to the shop',0],['filling an old bottle with water again',1],['sending old cans to be melted down',2],['turning off the fan when you leave',0]],RRR),
   CP('3. Natural or man-made? Circle. (2 marks)',[['sun','sunlight',0],['newspaper','a newspaper',1]],NM)),
  pg('Topic Test: Natural Resources (2)','Add up your marks from both pages.','Check pollution and renewable resources.',
   CH('4. Air, water or land pollution? Circle. (4 marks)',[['smoke from a car',0],['waste in a lake',1],['a rubbish heap in a park',2],['smog in winter',0]],AWL),
   CH('5. Renewable or non-renewable? Circle. (2 marks)',[['wind',0],['coal',1]],RN),
   BK(['resource','recycle','pollution','smog']),
   F('6. Use the words in the box. (4 marks)',['Water is a natural {{resource}}.','We {{recycle}} old paper to make new paper.','Smoke in the air is a kind of {{pollution}}.','Smoke and fog together make {{smog}}.'],1),
   HOW),
  pg('Word Mat: Natural Resources','Keep this mat on the table. Read the words together.','Know the key words and facts about natural resources.',
   CN(['droplet','evergreen-tree','rock'],'<b>natural resources</b>: water · air · soil · wood · stone · sunlight · minerals · coal · oil · gas','Natural resources'),
   CN(['recycling-symbol','wastebasket'],'<b>reduce</b>: use less · <b>reuse</b>: use again · <b>recycle</b>: make into something new','The 3 Rs'),
   CN(['factory','automobile'],'<b>air pollution</b>: smoke, dust, smog · <b>water pollution</b>: waste, oil, plastic · <b>land pollution</b>: litter, rubbish heaps','Pollution'),
   NO('<b>Renewable</b>: sunlight, wind, flowing water, trees (if we plant more) · <b>Non-renewable</b>: coal, oil, natural gas<br><b>In Pakistan</b>: natural gas from Sui (Balochistan) · coal from Thar (Sindh) · rock salt from Khewra (Punjab) · electricity from the water at Tarbela Dam'),
   BK(['resource','natural','man-made','renewable','reduce','reuse','recycle','pollution','smog','litter']),
   DR('Draw a poster that asks people to save water.',80))]);

 /* ---- Topic 6: The Sun and shadows ---- */
 mo(16,'The Solar System',
  CN(['sun','globe-showing-asia-australia','ringed-planet'],'The <b>Sun</b> is a star. Eight <b>planets</b> travel around it, each on its own path called an <b>orbit</b>. In order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.','Our solar system'),
  CH('B. Which planet? Circle.',[['the red planet',['Mars','Venus'],0],['the planet with big, bright rings',['Saturn','Mercury'],0],['the planet we live on',['Earth','Jupiter'],0]]),
  CH('C. True or false? Circle.',[['The Sun is a planet.',1],['The Moon travels round the Earth.',0],['Venus is closer to the Sun than Earth is.',0]],TF));
 mo(17,'Shadows',
  CN(['flashlight','teddy-bear'],'Light travels in straight lines. When an <b>opaque</b> object blocks the light, a dark <b>shadow</b> forms behind it. <b>Transparent</b> things, like clear glass, let light through and make almost no shadow.','How shadows form'),
  TB([['9 am','90 cm'],['12 noon','20 cm'],['3 pm','70 cm'],['5 pm','140 cm']],['Time','Shadow length']),
  CH('B. Daniyal measured the shadow of a stick in his garden. Use the table. Circle.',[['When was the shadow shortest?',['9 am','12 noon','5 pm'],1],['When was the shadow longest?',['9 am','12 noon','5 pm'],2],['Where was the Sun at 12 noon?',['high in the sky','low in the sky'],0]]));
 mo(18,'Directions',
  CN(['compass','sunrise'],'The four main directions are <b>north</b>, <b>east</b>, <b>south</b> and <b>west</b>. A <b>compass</b> needle always points north.','The compass'),
  {t:"map",rows:["mosque:Mosque|school:School|national-park:Park","convenience-store:Shop|house:Home|hospital:Hospital","bus-stop:Bus stop|post-office:Post office|bread:Bakery"]},
  F('B. Which way is it from the home? Write north, south, east or west.',['school: {{north}}','post office: {{south}}','hospital: {{east}}','shop: {{west}}'],2));
 addPages(S,'The Sun and shadows',[
  pg('Sun and Shadows Warm-up ★','Start here if this topic is new. Go outside on a sunny day and find your shadow.','Know that the Sun gives light and that blocking light makes a shadow.',
   CN(['sun','person-walking'],'The <b>Sun</b> gives us light and heat. When you stand in sunlight, your body blocks the light and makes a <b>shadow</b> on the ground.','Light and shadow'),
   CH('A. Circle the answer.',[['The Sun rises in the',['east','west'],0],['The Sun sets in the',['west','east'],0],['A shadow is',['dark','bright'],0]]),
   BK(['Sun','shadow','light','planets']),
   F('B. Use the words in the box.',['The {{Sun}} is a star.','A {{shadow}} forms when light is blocked.','The Sun gives us {{light}} and heat.','Eight {{planets}} go round the Sun.'],1),
   CP('C. Which one gives its own light? Circle yes or no.',[['sun','the Sun',0],['full-moon','the Moon',1],['light-bulb','a lamp',0],['mirror','a mirror',1]],YN)),
  pg('Sun and Shadows Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain day and night, shadows and the order of the planets.',
   CN(['globe-showing-asia-australia','sun'],'The Sun does not really move across the sky. The <b>Earth spins</b>. The side facing the Sun has <b>day</b>; the side facing away has <b>night</b>.','Day and night'),
   CH('A. True or false? Circle.',[['When it is day in Pakistan, it is night on the other side of the Earth.',0],['Shadows are longest at midday.',1],['The Moon makes its own light.',1]],TF),
   CY('B. Number the planets 1 to 4, starting nearest the Sun.',[['red-circle','{{4}} Mars'],['orange-circle','{{1}} Mercury'],['globe-showing-asia-australia','{{3}} Earth'],['yellow-circle','{{2}} Venus']]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Huda says: "My shadow is on the same side as the Sun."',1],['Faris says: "A tree\'s shadow is short at 12 noon."',0]],YN),
   WR('D. Why does a shadow change during the day?',[L,L])),
  pg('Topic Test: The Sun and Shadows (1)','A grown-up reads the instructions and marks the test out of 20.','Check the solar system and day and night.',
   SC(20,10,16),
   BK(['star','eight','orbit','Mercury','Jupiter']),
   F('1. Use the words in the box. (5 marks)',['The Sun is a {{star}}.','There are {{eight}} planets.','A planet\'s path round the Sun is its {{orbit}}.','{{Mercury}} is the planet closest to the Sun.','{{Jupiter}} is the biggest planet.'],1),
   CH('2. Circle the answer. (5 marks)',[['Earth spins once every',['24 hours','7 days'],0],['Earth goes round the Sun once every',['year','month'],0],['The side of Earth facing the Sun has',['day','night'],0],['The Sun rises in the',['east','west'],0],['The red planet is',['Mars','Saturn'],0]])),
  pg('Topic Test: The Sun and Shadows (2)','Add up your marks from both pages.','Check shadows and directions.',
   CH('3. True or false? Circle. (4 marks)',[['A shadow forms when light is blocked.',0],['Clear glass makes a very dark shadow.',1],['Shadows are long in the evening.',0],['Shadows are longest at midday.',1]],TF),
   CP('4. Opaque or transparent? Circle. (2 marks)',[['wood','a wooden door',0],['window','a clear window',1]],['opaque','transparent']),
   F('5. Write the direction. (4 marks)',['The Sun sets in the {{west}}.','A compass needle points {{north}}.','When you face north, east is on your {{right}}.','When you face north, your back is to the {{south}}.'],1),
   HOW),
  pg('Word Mat: The Sun and Shadows','Keep this mat on the table. Read the words together.','Know the key words and facts about the Sun, planets, shadows and directions.',
   CN(['sun','ringed-planet'],'<b>Sun</b>: a star · <b>planets</b> in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune · <b>orbit</b>: a planet\'s path','Solar system'),
   CN(['globe-showing-asia-australia'],'Earth <b>spins</b> once in 24 hours: day and night · Earth goes round the Sun once in about 365 days: one year','Day and night'),
   CN(['flashlight','teddy-bear'],'<b>shadow</b>: forms when light is blocked · <b>opaque</b>: blocks light · <b>transparent</b>: lets light through · shadows are long in the morning and evening, short at midday','Shadows'),
   NO('<b>Directions</b>: north · east · south · west (Never Eat Soggy Waffles) · the Sun rises in the <b>east</b> and sets in the <b>west</b> · a compass points <b>north</b>'),
   BK(['star','planet','orbit','spin','shadow','opaque','transparent','compass','north','east','south','west']),
   DR('Draw the Sun, a tree and the tree\'s shadow in the evening.',80))]);

 /* ---- Topic 7: Habitats and adaptation ---- */
 mo(19,'Habitats',
  CN(['desert','evergreen-tree','water-wave'],'A <b>habitat</b> is the natural home of a plant or animal. It gives them <b>food</b>, <b>water</b> and <b>shelter</b>. Deserts, forests, mountains, rivers, seas and grasslands are all habitats.','What is a habitat?'),
  CP('B. Where does it live? Circle.',[['camel','a camel',0],['fish','a fish',1],['monkey','a monkey',2],['cactus','a cactus',0]],['desert','river','forest']),
  CH('C. Which habitat in Pakistan? Circle.',[['the blind Indus river dolphin',['river','desert'],0],['the markhor, our national animal',['mountains','sea'],0]]));
 mo(20,'Adaptations',
  CN(['camel','cactus'],'An <b>adaptation</b> is a special body part or way of living that helps a plant or animal survive in its habitat. A camel has long eyelashes to keep out sand. A cactus stores water in its thick stem.','Adaptations'),
  CH('B. How does it help? Circle.',[['an owl\'s big eyes',['see at night','swim'],0],['a duck\'s webbed feet',['fly','swim'],1],['a fish\'s gills',['breathe in water','see in the dark'],0],['a cactus\'s sharp spines',['stop animals eating it','store food'],0]]),
  F('C. Finish the sentences.',['A polar bear has thick fur and fat to keep it {{warm}}.','A fish has fins to help it {{swim}}.'],1));
 mo(21,'Protect Habitats',
  CN(['deciduous-tree','national-park'],'Habitats are harmed when people cut down forests, pollute rivers and build on wild land. Animals lose their homes and food. <b>National parks</b> and <b>tree planting</b> help protect them.','Habitats in danger'),
  CH('B. Does it help or harm habitats? Circle.',[['cutting down a forest',1],['planting trees',0],['dumping waste in the sea',1],['picking up litter on a beach',0],['hunting animals for fun',1]],['helps','harms']),
  WP('C. Solve.',['A school planted 25 trees in March and 15 trees in August. It planted {{40}} trees.','A park had 60 deer. 12 more were born. Now it has {{72}} deer.']));
 addPages(S,'Habitats and adaptation',[
  pg('Habitats Warm-up ★','Start here if this topic is new. Name animals you see near your home and where they live.','Match animals to simple habitats.',
   CN(['house','nest-with-eggs'],'Animals need a home, just like us. An animal\'s natural home is called its <b>habitat</b>. A bird lives in a nest in a tree. A fish lives in water.','Animal homes'),
   CP('A. Where does it live? Circle.',[['fish','a fish',0],['bird','a bird',1],['camel','a camel',2]],['water','tree','desert']),
   BK(['habitat','water','desert','tree']),
   F('B. Use the words in the box.',['A fish lives in {{water}}.','A camel lives in the {{desert}}.','A monkey climbs a {{tree}}.','An animal\'s home is its {{habitat}}.'],1),
   CH('C. What does every animal need from its habitat? Circle yes or no.',[['food',0],['a television',1],['shelter',0]],YN)),
  pg('Habitats Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how adaptations help animals survive.',
   CN(['owl','bat'],'Some animals are <b>nocturnal</b>: they sleep in the day and come out at night. Owls and bats are nocturnal. Many desert animals come out at night to keep cool.','Nocturnal animals'),
   CH('A. True or false? Circle.',[['A camel\'s wide feet stop it sinking in sand.',0],['A polar bear would be well suited to the Thar Desert.',1],['Owls are nocturnal.',0],['An animal can grow gills in a week if it moves to a river.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['Lives in water:',['fish','dolphin','camel'],2],['Comes out at night:',['owl','bat','butterfly'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Rida says: "A cactus has spines so animals do not eat it."',0],['Omar says: "A fish could live in a desert if it tried hard."',1]],YN),
   WR('D. Choose an animal. How does one body part help it live in its habitat?',[L,L])),
  pg('Topic Test: Habitats (1)','A grown-up reads the instructions and marks the test out of 20.','Check habitats and the animals that live there.',
   SC(22,11,18),
   MA('1. Match the animal to its habitat. Write the letter in the box. (5 marks)',['camel','snow leopard','fish','monkey','polar bear'],['desert','mountains','river','forest','icy Arctic']),
   SO('2. Sort the living things. (6 marks)',['Desert','Water'],['cactus','crocodile','camel','dolphin','lizard','lotus'],[0,1,0,1,0,1]),
   CH('3. True or false? Circle. (2 marks)',[['A habitat gives food, water and shelter.',0],['A fish can live in a desert.',1]],TF)),
  pg('Topic Test: Habitats (2)','Add up your marks from both pages.','Check adaptations and protecting habitats.',
   MA('4. Match the adaptation to how it helps. Write the letter in the box. (4 marks)',['camel\'s long eyelashes','duck\'s webbed feet','owl\'s big eyes','giraffe\'s long neck'],['keep sand out','help it swim','help it see at night','reach high leaves']),
   CH('5. Helps or harms habitats? Circle. (2 marks)',[['planting trees',0],['oil in the sea',1]],['helps','harms']),
   BK(['habitat','adaptation','nocturnal']),
   F('6. Use the words in the box. (3 marks)',['An animal\'s natural home is its {{habitat}}.','A body part that helps an animal survive is an {{adaptation}}.','An animal that is awake at night is {{nocturnal}}.'],1),
   HOW),
  pg('Word Mat: Habitats and Adaptation','Keep this mat on the table. Read the words together.','Know the key words and facts about habitats and adaptations.',
   CN(['desert','snow-capped-mountain','water-wave'],'<b>habitat</b>: a natural home that gives food, water and shelter · desert · forest · mountains · river · sea · grassland','Habitats'),
   CN(['camel','cactus','polar-bear'],'<b>adaptation</b>: a body part or way of living that helps survival · camel: hump stores fat, wide feet · cactus: stores water, spines · polar bear: thick fur and fat','Adaptations'),
   CN(['owl','bat'],'<b>nocturnal</b>: awake at night, asleep in the day · owls, bats and many desert animals','Night animals'),
   NO('<b>Pakistan</b>: markhor (national animal) in the mountains · snow leopard in the north · Indus river dolphin in the Indus · green turtles on the Karachi coast<br><b>Protect habitats</b>: plant trees · keep rivers clean · national parks'),
   BK(['habitat','adaptation','shelter','desert','forest','mountain','nocturnal','gills','fins','webbed','camouflage']),
   DR('Draw an animal in its habitat. Label one adaptation.',80))]);

 /* ---- Topic 8: Electricity and safety ---- */
 mo(22,'Uses Electricity?',
  CN(['electric-plug','battery'],'Electricity gives us light, heat, sound and movement. <b>Mains electricity</b> comes from power stations through wires to the sockets in our homes. <b>Batteries</b> store a small amount of electricity for things we carry.','Where electricity comes from'),
  CP('B. Mains or battery? Circle.',[['flashlight','a torch',1],['television','a television',0],['mobile-phone','a mobile phone',1],['radio','a small radio',1]],['mains','battery']),
  WR('C. Write two things at home that use electricity to make heat.',[L]));
 mo(23,'Circuits',
  CN(['battery','light-bulb'],'A <b>circuit</b> is a loop that electricity flows round. A bulb lights only when the circuit is <b>complete</b>, with no gaps. A <b>switch</b> opens and closes the gap.','Circuits'),
  CH('B. Will the bulb light? Circle yes or no.',[['The wires are joined to both ends of the battery and to the bulb.',0],['One wire is loose.',1],['The switch is open (off).',1]],YN),
  CP('C. Conductor or insulator? Circle.',[['coin','a coin',0],['paperclip','a steel paper clip',0],['pencil','a wooden pencil',1],['crayon','a crayon',1]],CI));
 mo(24,'Be Safe',
  CN(['warning','high-voltage'],'Mains electricity is strong enough to hurt or kill. Never touch sockets, switches or plugs with wet hands. Never fly a kite near power lines. Tell a grown-up about broken wires.','Stay safe'),
  CP('B. Safe or not safe? Circle.',[['kite','flying a kite near power lines',1],['droplet','drying hands before using a switch',0],['electric-plug','pulling a plug out by its wire',1],['light-bulb','switching off lights when you leave',0]],SAFE),
  F('C. Finish the safety rules.',['Never touch a switch with {{wet}} hands.','Keep metal things out of {{sockets}}.','Tell a {{grown-up}} about a broken wire.'],1));
 addPages(S,'Electricity and safety',[
  pg('Electricity Warm-up ★','Start here if this topic is new. Walk round your home with a grown-up and spot things that use electricity.','Know which things use electricity and simple safety rules.',
   CN(['light-bulb','electric-plug'],'Many things in our homes need <b>electricity</b> to work: lights, fans, fridges and televisions. Some things use <b>batteries</b>.','Electricity at home'),
   CP('A. Does it use electricity? Circle yes or no.',[['light-bulb','a lamp',0],['books','a book',1],['television','a television',0],['bicycle','a bicycle',1],['mobile-phone','a phone',0],['teddy-bear','a teddy',1]],YN),
   BK(['switch','battery','wet','grown-up']),
   F('B. Use the words in the box.',['A torch uses a {{battery}}.','Press the {{switch}} to turn on the light.','Never touch a switch with {{wet}} hands.','Tell a {{grown-up}} if a wire is broken.'],1)),
  pg('Electricity Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain conductors, insulators and saving electricity.',
   CN(['coin','pencil'],'A <b>conductor</b> lets electricity flow through it: metals like copper, iron and steel. An <b>insulator</b> does not: plastic, rubber, wood and glass. Wires are copper inside and covered in plastic.','Conductors and insulators'),
   CH('A. True or false? Circle.',[['Copper is a good conductor.',0],['A plastic spoon would make a bulb light in a circuit.',1],['A switch makes a gap in the circuit when it is off.',0],['Water can carry electricity, so wet hands are dangerous.',0]],TF),
   WP('B. Solve.',['A bulb is left on for 3 hours each night. In 7 nights it is on for {{21}} hours.','A house has 9 bulbs. 4 are switched off. {{5}} are still on.']),
   WR('C. Write two ways your family can save electricity.',[L,L])),
  pg('Topic Test: Electricity (1)','A grown-up reads the instructions and marks the test out of 20.','Check what uses electricity and simple circuits.',
   SC(24,12,19),
   CH('1. Mains or battery? Circle. (4 marks)',[['a fridge',0],['a torch',1],['a ceiling fan',0],['a wrist watch',1]],['mains','battery']),
   BK(['battery','wires','bulb','switch','complete']),
   F('2. Use the words in the box. (5 marks)',['A {{battery}} pushes electricity round a circuit.','{{wires}} carry the electricity.','A {{bulb}} gives light.','A {{switch}} turns the circuit on and off.','The bulb lights only if the circuit is {{complete}}.'],1),
   CH('3. Will the bulb light? Circle yes or no. (2 marks)',[['The circuit is a complete loop.',0],['There is a gap in the circuit.',1]],YN)),
  pg('Topic Test: Electricity (2)','Add up your marks from both pages.','Check conductors, insulators and safety.',
   SO('4. Sort them. (6 marks)',['Conductor','Insulator'],['copper wire','rubber glove','iron nail','plastic ruler','steel spoon','wooden stick'],[0,1,0,1,0,1]),
   CH('5. Safe or not safe? Circle. (5 marks)',[['flying a kite near power lines',1],['switching off a fan before cleaning it',0],['touching a socket with wet hands',1],['telling a grown-up about a broken wire',0],['putting a pin into a socket',1]],SAFE),
   BK(['conductor','insulator']),
   F('6. Use the words in the box. (2 marks)',['A {{conductor}} lets electricity flow through it.','An {{insulator}} does not let electricity through.'],2),
   HOW),
  pg('Word Mat: Electricity and Safety','Keep this mat on the table. Read the words together.','Know the key words and facts about electricity and safety.',
   CN(['electric-plug','battery'],'<b>mains electricity</b>: from power stations through wires to sockets · <b>battery</b>: stores a small amount for things we carry','Electricity'),
   CN(['battery','light-bulb'],'<b>circuit</b>: a complete loop · battery + wires + bulb + switch · a gap stops the flow','Circuits'),
   CN(['coin','pencil'],'<b>conductors</b>: copper, iron, steel, other metals · <b>insulators</b>: plastic, rubber, wood, glass','Conductors and insulators'),
   NO('<b>Stay safe</b>: dry hands · nothing in sockets · no kites near power lines · tell a grown-up about broken wires<br><b>Save electricity</b>: switch off lights and fans · unplug chargers · use sunlight in the day'),
   BK(['electricity','mains','battery','circuit','switch','bulb','wire','conductor','insulator','socket']),
   DR('Draw a circuit with a battery, two wires and a bulb that lights.',80))]);
});

/* D71: Grade 3 Science topics 9 to 12 (Simple machines; Rocks and soil; Food chains; Teeth and digestion).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const RK=['igneous','sedimentary','metamorphic'],HCO=['herbivore','carnivore','omnivore'],GB=['good habit','bad habit'];

 /* ---- Topic 9: Simple machines ---- */
 mo(25,'Which Machine?',
  CN(['scissors','bicycle','screwdriver'],'A <b>simple machine</b> has few or no moving parts and makes work easier. There are six: the <b>lever</b>, the <b>wheel and axle</b>, the <b>pulley</b>, the <b>ramp</b> (a slope), the <b>wedge</b> and the <b>screw</b>.','Six simple machines'),
  CP('B. Which simple machine is it? Circle.',[['scissors','scissors',0],['axe','an axe',1],['nut-and-bolt','a bolt',2],['hammer','a hammer pulling out a nail',0]],['lever','wedge','screw']),
  F('C. Finish the sentences.',['A slope that helps us push things up is a {{ramp}}.','A wheel joined to a rod is a wheel and {{axle}}.','A rope over a wheel that helps lift things is a {{pulley}}.'],1));
 mo(26,'Why Use Machines?',
  CN(['wheelchair','playground-slide'],'Machines make work <b>easier</b>. A <b>ramp</b> lets us push a load up instead of lifting it. A <b>lever</b> lets a small push move a big load. We need less <b>force</b>.','Making work easier'),
  CH('B. True or false? Circle.',[['A long, gentle ramp needs less push than a short, steep one.',0],['A lever turns on a point called the fulcrum.',0],['Machines make work disappear.',1],['A wedge helps to split or cut things.',0]],TF),
  CH('C. Which way is easier? Circle.',[['Getting a heavy box onto a lorry:',['lift it straight up','push it up a ramp'],1],['Raising a flag to the top of a pole:',['climb the pole','pull the rope on a pulley'],1]]));
 mo(27,'Find Machines',
  CN(['house','gear'],'Simple machines are all around us. A <b>door handle</b> is a wheel and axle. A <b>bottle opener</b> is a lever. A <b>knife</b> is a wedge. A <b>jar lid</b> turns like a screw. A <b>flagpole</b> has a pulley.','Machines at home and school'),
  SO('A. Sort them.',['Lever','Wheel and axle','Wedge'],['see-saw','bicycle wheel','knife','bottle opener','door handle','axe'],[0,1,2,0,1,2]),
  MA('B. Match the job to the machine. Write the letter in the box.',['lift a bucket from a well','cut bread','go up a step in a wheelchair','hold two pieces of wood together'],['pulley','wedge','ramp','screw']));
 addPages(S,'Simple machines',[
  pg('Simple Machines Warm-up ★','Start here if this topic is new. Look for wheels, slopes and handles around you.','Know that simple machines help us push, pull and lift.',
   CN(['wheel','playground-slide'],'Machines help us do jobs. A <b>wheel</b> helps things roll. A <b>slope</b> helps us move things up. A <b>handle</b> helps us open doors.','Helpers for work'),
   CP('A. Does it have wheels? Circle yes or no.',[['bicycle','a bicycle',0],['books','a book',1],['bus','a bus',0],['teddy-bear','a teddy',1],['automobile','a car',0],['spoon','a spoon',1]],YN),
   BK(['wheel','ramp','lever','pulley']),
   F('B. Use the words in the box.',['A {{wheel}} helps a cart roll.','A {{ramp}} is a slope.','A see-saw is a {{lever}}.','A {{pulley}} has a rope and a wheel.'],1)),
  pg('Simple Machines Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain levers and compare how machines help.',
   CN(['scissors','hammer'],'Every lever has three parts: the <b>fulcrum</b> (the point it turns on), the <b>load</b> (what is moved) and the <b>effort</b> (the push or pull). The further the effort is from the fulcrum, the easier it is to lift the load.','Parts of a lever'),
   CH('A. True or false? Circle.',[['On a see-saw, the middle is the fulcrum.',0],['Pushing close to the fulcrum makes lifting easier.',1],['A pair of scissors is made of two levers.',0],['A screw is like a ramp wrapped round a rod.',0]],TF),
   CH('B. Which is the odd one out? Circle it.',[['Levers:',['see-saw','bottle opener','ramp'],2],['Wedges:',['axe','knife','pulley'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Zara says: "A longer ramp needs less push, but you walk further."',0],['Hamza says: "A pulley makes the bucket weigh less."',1]],YN),
   WR('D. A big child sits on one end of a see-saw. Where should a small child sit to lift them? Why?',[L])),
  pg('Topic Test: Simple Machines (1)','A grown-up reads the instructions and marks the test out of 22.','Check the six simple machines.',
   SC(22,11,18),
   MA('1. Match the machine to an example. Write the letter in the box. (6 marks)',['lever','wheel and axle','pulley','ramp','wedge','screw'],['see-saw','door handle','flagpole rope','slope for a wheelchair','axe','jar lid']),
   CH('2. True or false? Circle. (4 marks)',[['Machines make work easier.',0],['A ramp is a simple machine.',0],['A wedge is used to lift water from a well.',1],['A bicycle wheel is a wheel and axle.',0]],TF),
   CH('3. Circle the answer. (2 marks)',[['A slide in a park is a',['ramp','pulley'],0],['A door handle is a',['wheel and axle','wedge'],0]])),
  pg('Topic Test: Simple Machines (2)','Add up your marks from both pages.','Check levers and how machines help.',
   CP('4. Which machine is it? Circle. (3 marks)',[['scissors','scissors',0],['axe','an axe',1],['nut-and-bolt','a bolt',2]],['lever','wedge','screw']),
   BK(['fulcrum','load','effort','force']),
   F('5. Use the words in the box. (4 marks)',['A lever turns on the {{fulcrum}}.','The thing a lever moves is the {{load}}.','The push we give a lever is the {{effort}}.','A push or a pull is a {{force}}.'],1),
   WP('6. Solve. (3 marks)',['A ramp is made of 4 planks. Each plank is 2 metres long. The ramp is {{8}} metres long.','A pulley lifts 6 bags each time. In 5 lifts it lifts {{30}} bags.','Ali pulls the flag rope 3 times. Each pull raises the flag 2 metres. The flag goes up {{6}} metres.']),
   HOW),
  pg('Word Mat: Simple Machines','Keep this mat on the table. Read the words together.','Know the key words and facts about simple machines.',
   CN(['scissors','bicycle','axe'],'<b>lever</b>: see-saw, scissors · <b>wheel and axle</b>: bicycle, door handle · <b>pulley</b>: flagpole, well · <b>ramp</b>: slope, slide · <b>wedge</b>: axe, knife · <b>screw</b>: jar lid, bolt','Six simple machines'),
   CN(['wheelchair','nut-and-bolt'],'<b>ramp</b>: a slope · a <b>screw</b> is a ramp wrapped round a rod · a <b>wedge</b> is two ramps back to back','Ramps, screws and wedges'),
   CN(['hammer'],'<b>fulcrum</b>: the point a lever turns on · <b>load</b>: what is moved · <b>effort</b>: the push or pull','A lever'),
   NO('<b>Machines make work easier</b>: we need less force, but often move a longer way · a long ramp is gentler than a short, steep one · a pulley lets you pull <b>down</b> to lift <b>up</b>'),
   BK(['machine','lever','fulcrum','load','effort','wheel','axle','pulley','ramp','wedge','screw','force']),
   DR('Draw a see-saw. Label the fulcrum, the load and the effort.',80))]);

 /* ---- Topic 10: Rocks and soil ---- */
 mo(28,'Kinds of Rock',
  CN(['rock','mountain'],'<b>Igneous</b> rock forms when melted rock cools, like granite. <b>Sedimentary</b> rock forms from layers of sand and mud pressed together, like sandstone. <b>Metamorphic</b> rock is changed by heat and pressure, like marble.','Three kinds of rock'),
  CH('B. Which kind of rock? Circle.',[['granite',0],['sandstone',1],['marble',2]],RK));
 mo(29,'Soil',
  CN(['seedling','worm'],'Soil is a mix of tiny bits of rock, rotting plants and animals (called <b>humus</b>), water and air. It takes hundreds of years to make a few centimetres of soil. Worms mix the soil and make air spaces.','What is in soil?'),
  CH('B. Circle the answer.',[['The top layer of soil is called',['topsoil','bedrock'],0],['The solid rock under the soil is',['bedrock','humus'],0],['Dead leaves rotting into the soil make',['humus','sand'],0]]),
  CP('C. Is it found in soil? Circle yes or no.',[['rock','tiny bits of rock',0],['fallen-leaf','rotting leaves',0],['worm','worms',0],['candy','sweets',1]],YN));
 mo(30,'Soil Test',
  CN(['droplet','test-tube'],'Different soils hold different amounts of water. <b>Clay</b> soil is sticky and holds a lot of water. <b>Sandy</b> soil is gritty and lets water drain away fast. <b>Loam</b> is a mix of both and is best for most plants.','Clay, sand and loam'),
  TB([['clay','10 ml'],['sandy','45 ml'],['loam','25 ml']],['Soil','Water that drained through']),
  CH('B. Hira poured 50 ml of water through each soil. Use the table. Circle.',[['Which soil let the most water through?',['clay','sandy','loam'],1],['Which soil held the most water?',['clay','sandy','loam'],0],['How much water did the clay soil hold?',['40 ml','10 ml','50 ml'],0]]),
  WR('D. To make it a fair test, what must stay the same?',[L]));
 addPages(S,'Rocks and soil',[
  pg('Rocks and Soil Warm-up ★','Start here if this topic is new. Collect a few pebbles and look at some soil.','Know what rocks and soil are and how we use them.',
   CN(['rock','house'],'Rocks are hard and come from the ground. We use rocks to build houses, roads and walls. <b>Soil</b> is the soft layer on top of the ground where plants grow.','Rocks and soil'),
   CP('A. Is it rock? Circle yes or no.',[['rock','a pebble',0],['classical-building','a stone wall',0],['teddy-bear','a teddy',1],['wood','a wooden table',1]],YN),
   BK(['rocks','soil','worms','plants']),
   F('B. Use the words in the box.',['Pebbles are small {{rocks}}.','Plants grow in {{soil}}.','Small animals called {{worms}} live in soil.','Soil helps {{plants}} grow.'],1),
   CH('C. True or false? Circle.',[['All rocks are the same.',1],['Soil has water and air in it.',0],['Marble is a kind of rock.',0]],TF)),
  pg('Rocks and Soil Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain fossils, permeable rock and kinds of soil.',
   CN(['spiral-shell','bone'],'A <b>fossil</b> is the remains or shape of a plant or animal from long ago, kept in rock. Fossils are found in <b>sedimentary</b> rock, because mud and sand covered the dead plant or animal and slowly turned to rock.','Fossils'),
   NO('A <b>permeable</b> rock lets water soak into it, like sandstone and chalk. An <b>impermeable</b> rock does not, like granite and slate.'),
   CH('A. True or false? Circle.',[['Fossils are usually found in sedimentary rock.',0],['Marble is made when limestone is heated and squeezed.',0],['Sandy soil holds more water than clay soil.',1],['Slate is a good rock for roofs because water does not soak in.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Usman says: "Soil forms in one day."',1],['Sana says: "Loam is good for growing most plants."',0]],YN),
   WR('C. Plan a test to find which rock is the hardest. What will you do?',[L,L])),
  pg('Topic Test: Rocks and Soil (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of rock and their uses.',
   SC(20,10,16),
   CH('1. Igneous, sedimentary or metamorphic? Circle. (4 marks)',[['granite',0],['sandstone',1],['marble',2],['slate',2]],RK),
   MA('2. Match the rock to its use. Write the letter in the box. (4 marks)',['marble','slate','granite','chalk'],['shiny floors','roof tiles','kitchen counters','writing on a board']),
   CH('3. True or false? Circle. (2 marks)',[['Rocks are made of minerals.',0],['Granite is a soft rock.',1]],TF)),
  pg('Topic Test: Rocks and Soil (2)','Add up your marks from both pages.','Check soil and fossils.',
   BK(['topsoil','humus','bedrock','clay','sandy']),
   F('4. Use the words in the box. (5 marks)',['The top layer of soil is {{topsoil}}.','Rotting plants in soil make {{humus}}.','Solid rock under the soil is {{bedrock}}.','Sticky {{clay}} soil holds a lot of water.','Gritty {{sandy}} soil lets water drain fast.'],1),
   CP('5. Is it found in soil? Circle yes or no. (3 marks)',[['rock','tiny bits of rock',0],['worm','worms',0],['television','a television',1]],YN),
   CH('6. Circle the answer. (2 marks)',[['Fossils are found in',['sedimentary rock','igneous rock'],0],['The best soil for most plants is',['loam','bedrock'],0]]),
   HOW),
  pg('Word Mat: Rocks and Soil','Keep this mat on the table. Read the words together.','Know the key words and facts about rocks and soil.',
   CN(['rock','mountain'],'<b>igneous</b>: from melted rock that cooled (granite, basalt) · <b>sedimentary</b>: layers pressed together (sandstone, limestone, chalk) · <b>metamorphic</b>: changed by heat and pressure (marble, slate)','Kinds of rock'),
   CN(['seedling','worm'],'<b>soil</b>: bits of rock + humus + water + air · layers: <b>topsoil</b>, <b>subsoil</b>, <b>bedrock</b>','Soil'),
   CN(['droplet'],'<b>clay</b>: sticky, holds water · <b>sandy</b>: gritty, drains fast · <b>loam</b>: a mix, best for plants · <b>permeable</b>: lets water soak in','Kinds of soil'),
   NO('<b>Fossils</b>: remains of plants and animals from long ago, found in sedimentary rock<br><b>In Pakistan</b>: rock salt from Khewra · marble from Khyber Pakhtunkhwa and Balochistan'),
   BK(['rock','mineral','igneous','sedimentary','metamorphic','fossil','soil','humus','topsoil','bedrock','clay','loam']),
   DR('Draw the three layers of soil and label them.',80))]);

 /* ---- Topic 11: Food chains ---- */
 mo(31,'Energy from the Sun',
  CP('B. Can it make its own food? Circle yes or no.',[['herb','grass',0],['rabbit','a rabbit',1],['sunflower','a sunflower',0],['mushroom','a mushroom',1],['deciduous-tree','a tree',0],['cow','a cow',1]],YN),
  WR('C. Why does every food chain start with the Sun?',[L]));
 mo(32,'Producers and Consumers',
  CH('B. True or false? Circle.',[['All animals are consumers.',0],['A mango tree is a consumer.',1],['Producers need sunlight.',0],['A goat is a producer.',1]],TF),
  SO('C. Sort them.',['Producer','Consumer'],['wheat','sparrow','seaweed','crocodile','rose bush','bee'],[0,1,0,1,0,1]));
 mo(33,'Follow the Arrows',
  NO('Food chain: leaves → caterpillar → sparrow → hawk'),
  CH('B. Read the food chain. Circle.',[['The producer is the',['leaves','hawk'],0],['The caterpillar is eaten by the',['sparrow','leaves'],0],['The top predator is the',['hawk','caterpillar'],0],['The sparrow eats the',['caterpillar','hawk'],0]]),
  WR('C. Write your own food chain with three living things. Use arrows.',[L]));
 mo(34,'Herbivores, Carnivores, Omnivores',
  CN(['cow','lion','bear'],'You can tell what an animal eats from its teeth. <b>Herbivores</b> have wide, flat teeth to grind plants. <b>Carnivores</b> have sharp, pointed teeth to tear meat. <b>Omnivores</b> have both kinds.','Teeth tell the story'),
  CP('B. Herbivore, carnivore or omnivore? Circle.',[['goat','a goat',0],['leopard','a leopard',1],['chicken','a hen',2],['crocodile','a crocodile',1]],HCO));
 mo(35,'Predator and Prey',
  CN(['owl','mouse'],'Predators have features for hunting: sharp eyes, claws, beaks or teeth, and speed. Prey animals have features to escape: eyes on the sides of the head to watch all round, speed and colours that help them hide.','Hunt and escape'),
  MA('B. Match the predator to its prey. Write the letter in the box.',['owl','frog','eagle','shark'],['mouse','fly','snake','small fish']));
 mo(36,'Build a Chain',
  CN(['sun','herb'],'A food chain always starts with a <b>producer</b>. Next come the <b>consumers</b>. The animal at the end, which no other animal eats, is the <b>top predator</b>.','How to build a chain'),
  CY('B. Put this river food chain in order: heron, water plants, insects, small fish.',[['herb','{{water plants}}'],['bug','{{insects}}'],['fish','{{small fish}}'],['bird','{{heron}}']]),
  CH('C. Which is the top predator? Circle.',[['grass → goat → leopard',['leopard','goat'],0],['seeds → mouse → snake → eagle',['eagle','snake'],0],['leaves → caterpillar → frog → snake',['snake','frog'],0]]),
  WR('D. Why can a food chain not start with an animal?',[L]));
 mo(37,'Decomposers',
  CH('B. True or false? Circle.',[['Decomposers make dead things rot.',0],['Mushrooms make their food from sunlight.',1],['Without decomposers, dead leaves would pile up.',0]],TF));
 mo(38,'What If?',
  NO('Food chain 2: water plants → small fish → crocodile.'),
  CH('B. Think about food chain 2. Circle.',[['If the water plants died, the small fish would',['go hungry','have more food'],0],['If there were more small fish, the crocodiles would have',['more food','less food'],0],['If all the crocodiles left, the small fish would',['go up in number','go down in number'],0]]),
  WR('C. People catch too many fish from a lake. What might happen to the birds that eat fish?',[L,L]));
 mo(39,'Food Chain Maths',
  TB([['caterpillars','24'],['sparrows','6'],['hawks','1']],['Living thing','Number counted']),
  CH('B. Rabia counted animals in a park. Use the table. Circle.',[['How many more caterpillars than sparrows?',['18','30'],0],['Which animal had the fewest?',['hawks','caterpillars'],0],['How many animals altogether?',['31','30'],0]]),
  WP('C. Solve.',['Each sparrow eats 4 caterpillars a day. 6 sparrows eat {{24}} caterpillars a day.','A hawk catches 2 sparrows a week. In 3 weeks it catches {{6}} sparrows.']));
 mo(40,'My Food Chain',
  NO('<b>Ideas from Pakistan</b>: mountains: grass → markhor → snow leopard · river Indus: water plants → small fish → Indus river dolphin · sea: seaweed → small fish → shark'),
  CH('B. Is the food chain in the right order? Circle yes or no.',[['grass → markhor → snow leopard',0],['snake → mouse → seeds',1],['seaweed → small fish → shark',0]],YN));
 addPages(S,'Food chains',[
  pg('Food Chains Warm-up ★','Start here if this topic is new. Talk about what pets and farm animals eat.','Know that animals eat plants or other animals.',
   CN(['rabbit','carrot','fox'],'Every animal needs food. A rabbit eats carrots and grass. A fox eats the rabbit. This is a <b>food chain</b>: it shows who eats what.','Who eats what?'),
   CP('A. What does it eat? Circle.',[['rabbit','a rabbit',0],['cat','a cat',1],['cow','a cow',0],['lion','a lion',1]],['plants','animals']),
   BK(['sun','grass','eat','chain']),
   F('B. Use the words in the box.',['Plants need the {{sun}} to grow.','A cow eats {{grass}}.','Animals {{eat}} plants or other animals.','A food {{chain}} shows who eats what.'],1)),
  pg('Food Chains Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain food webs and what happens when a chain changes.',
   CN(['mushroom','worm'],'A <b>food web</b> is many food chains joined together. Most animals eat more than one thing, and most are eaten by more than one animal.','Food webs'),
   CH('A. True or false? Circle.',[['Energy passes from the Sun to plants to animals.',0],['A food chain can start with a lion.',1],['An animal can be in more than one food chain.',0],['Decomposers are found only in the sea.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Adeel says: "In grass → deer → leopard, the arrow means the deer eats the leopard."',1],['Mahnoor says: "A hen is an omnivore because it eats seeds and worms."',0]],YN),
   WR('C. Snakes eat mice, and mice eat crops. If farmers killed all the snakes, what would happen to the mice and the crops?',[L,L,L])),
  pg('Topic Test: Food Chains (1)','A grown-up reads the instructions and marks the test out of 22.','Check producers, consumers and what animals eat.',
   SC(22,11,18),
   SO('1. Sort them. (6 marks)',['Producer','Consumer'],['grass','frog','mango tree','eagle','seaweed','goat'],[0,1,0,1,0,1]),
   CH('2. Herbivore, carnivore or omnivore? Circle. (4 marks)',[['cow',0],['lion',1],['human',2],['shark',1]],HCO),
   CH('3. Predator or prey? Circle. (2 marks)',[['An eagle catches a snake. The eagle is the',['predator','prey'],0],['A frog eats a fly. The fly is the',['predator','prey'],1]])),
  pg('Topic Test: Food Chains (2)','Add up your marks from both pages.','Check building food chains and what happens when they change.',
   F('4. Put each food chain in order. (4 marks)',['goat, grass, leopard → {{grass}} → {{goat}} → leopard','mouse, eagle, seeds → seeds → {{mouse}} → {{eagle}}'],1),
   BK(['producer','decomposer','energy']),
   F('5. Use the words in the box. (3 marks)',['A plant is a {{producer}}.','A mushroom is a {{decomposer}}.','The arrows show {{energy}} moving.'],1),
   CH('6. Food chain: grass → rabbit → fox. Circle. (3 marks)',[['If the grass died, the rabbits would',['go hungry','grow fat'],0],['If there were no foxes, the rabbits would',['go up in number','go down in number'],0],['If all the rabbits left, the foxes would',['have less food','have more food'],0]]),
   HOW),
  pg('Word Mat: Food Chains','Keep this mat on the table. Read the words together.','Know the key words and facts about food chains.',
   CN(['sun','herb'],'<b>producer</b>: makes its own food using sunlight (plants) · <b>consumer</b>: eats other living things (animals)','Producers and consumers'),
   CN(['cow','lion','bear'],'<b>herbivore</b>: eats plants · <b>carnivore</b>: eats animals · <b>omnivore</b>: eats both','What animals eat'),
   CN(['owl','mouse'],'<b>predator</b>: hunts · <b>prey</b>: is hunted · <b>top predator</b>: at the end of the chain','Predator and prey'),
   NO('<b>Arrow →</b> means "is eaten by" and shows the energy moving · <b>decomposers</b>: mushrooms, worms, bacteria · <b>food web</b>: food chains joined together<br><b>Pakistan</b>: grass → markhor → snow leopard · water plants → small fish → Indus river dolphin'),
   BK(['producer','consumer','herbivore','carnivore','omnivore','predator','prey','decomposer','energy','food web']),
   DR('Draw a food chain from a garden. Use arrows.',80))]);

 /* ---- Topic 12: Teeth and digestion ---- */
 mo(41,'Why We Have Teeth',
  CH('B. Circle the answer.',[['Children have',['20 milk teeth','32 milk teeth'],0],['Adult teeth start to come in at about age',['6','2'],0],['Adults have',['32 teeth','20 teeth'],0]]),
  WP('C. Solve.',['A child has 20 milk teeth. 4 have fallen out. {{16}} are left.','An adult has 32 teeth: 16 on top and {{16}} on the bottom.']));
 mo(42,'Three Kinds of Teeth',
  CH('B. Circle the answer.',[['Which teeth are at the front?',['incisors','molars'],0],['Which teeth are pointed?',['canines','molars'],0],['Which teeth are at the back?',['molars','incisors'],0]]),
  CP('C. Which teeth does the animal use most? Circle.',[['lion','a lion tearing meat',0],['cow','a cow grinding grass',1],['rabbit','a rabbit nibbling a carrot',2]],['canines','molars','incisors']));
 mo(43,'Inside a Tooth',
  CH('B. True or false? Circle.',[['Enamel is the hardest thing in the body.',0],['The pulp has nerves in it.',0],['The root is above the gum.',1],['Dentine is under the enamel.',0]],TF),
  WR('C. Why does a tooth hurt when a hole reaches the pulp?',[L]));
 mo(44,'Caring for Teeth',
  CH('B. Circle the answer.',[['Tooth decay is caused by',['germs and sugar','water'],0],['We should brush for',['2 minutes','10 seconds'],0],['Toothpaste with fluoride helps',['make enamel strong','make teeth yellow'],0]]),
  WP('C. Solve.',['Saad ate 3 sweets on Monday and 5 on Tuesday. He ate {{8}} sweets.','We need a new toothbrush every 3 months. In a year we need {{4}} toothbrushes.']));
 mo(45,'What Is Digestion?',
  CY('B. Number the food journey 1 to 4.',[['dna','{{4}} small intestine'],['tooth','{{1}} mouth'],['test-tube','{{3}} stomach'],['right-arrow','{{2}} food pipe']]),
  NO('Digestion starts in the <b>mouth</b> and ends in the <b>large intestine</b>.'),
  WR('C. Why should we chew our food well?',[L]));
 mo(47,'Parts and Their Jobs',
  BK(['tongue','saliva','juices','intestine']),
  F('B. Use the words in the box.',['The {{tongue}} moves food round the mouth.','Spit, or {{saliva}}, makes food wet.','The stomach mixes food with strong {{juices}}.','The longest part is the small {{intestine}}.'],1),
  CH('C. True or false? Circle.',[['The small intestine is longer than the large intestine.',0],['Food goes from the stomach to the mouth.',1],['The food pipe joins the mouth to the stomach.',0]],TF));
 mo(48,'Healthy Tummy',
  CN(['broccoli','droplet'],'<b>Fibre</b> in fruit, vegetables, beans and whole wheat roti helps food move through the intestines. <b>Water</b> helps too. Washing hands stops germs that cause tummy upsets.','Help your tummy'),
  CP('B. Does it have lots of fibre? Circle yes or no.',[['broccoli','broccoli',0],['candy','sweets',1],['red-apple','an apple',0],['carrot','a carrot',0]],YN));
 mo(49,'Body Maths',
  TB([['Mon','2'],['Tue','1'],['Wed','2'],['Thu','2'],['Fri','0']],['Day','Times Bilal brushed']),
  CH('B. Bilal kept a brushing chart. Use the table. Circle.',[['How many times did he brush in all?',['7','10'],0],['On how many days did he brush twice?',['3','2'],0]]));
 mo(50,'My Healthy Teeth Plan',
  CP('B. Kind to teeth? Circle yes or no.',[['cheese-wedge','cheese',0],['lollipop','a lollipop',1],['carrot','carrot sticks',0],['doughnut','a doughnut',1]],YN),
  CH('C. Circle the better choice.',[['After eating sweets:',['rinse with water','go straight to sleep'],0]]));
 addPages(S,'Teeth and digestion',[
  pg('Teeth and Digestion Warm-up ★','Start here if this topic is new. Look at your teeth in a mirror and count them.','Know why we have teeth and how to look after them.',
   CN(['tooth','toothbrush'],'We use our <b>teeth</b> to bite and chew food. We <b>brush</b> them every morning and every night to keep them clean and strong.','Our teeth'),
   CP('A. Good for teeth? Circle yes or no.',[['toothbrush','brushing',0],['candy','lots of sweets',1],['glass-of-milk','milk',0],['lollipop','a lollipop at bedtime',1]],YN),
   BK(['teeth','brush','mouth','stomach']),
   F('B. Use the words in the box.',['We chew with our {{teeth}}.','We {{brush}} our teeth twice a day.','Food goes into the {{mouth}} first.','Food is mixed in the {{stomach}}.'],1),
   CH('C. Circle the answer.',[['Children have',['20 milk teeth','100 milk teeth'],0],['A dentist looks after our',['teeth','shoes'],0]])),
  pg('Teeth and Digestion Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how teeth suit food and how food is digested.',
   CN(['lion','cow'],'Animals have teeth that suit their food. Lions have long <b>canines</b> to grip and tear meat. Cows have wide, flat <b>molars</b> to grind grass. People are omnivores, so we have all three kinds.','Teeth and food'),
   CH('A. True or false? Circle.',[['A cow has long, sharp canines for tearing.',1],['People have incisors, canines and molars because we eat many foods.',0],['Goodness from food passes into the blood in the small intestine.',0],['Enamel grows back if it gets a hole.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ayan says: "Brushing only at night is enough."',1],['Laiba says: "Sticky sweets are worse for teeth because they stay on them longer."',0]],YN),
   WR('C. Explain how a bite of roti travels from your mouth to your blood.',[L,L,L])),
  pg('Topic Test: Teeth and Digestion (1)','A grown-up reads the instructions and marks the test out of 22.','Check teeth, their parts and how to care for them.',
   SC(22,11,18),
   MA('1. Match the tooth to its job. Write the letter in the box. (3 marks)',['incisors','canines','molars'],['cut and bite','tear','grind and crush']),
   BK(['enamel','dentine','pulp','root']),
   F('2. Use the words in the box. (4 marks)',['The hard white outside is {{enamel}}.','Under the enamel is {{dentine}}.','Nerves are in the {{pulp}}.','The {{root}} holds the tooth in the jaw.'],1),
   CH('3. Good or bad habit? Circle. (4 marks)',[['brushing twice a day',0],['sweets before bed',1],['visiting the dentist',0],['fizzy drinks all day',1]],GB)),
  pg('Topic Test: Teeth and Digestion (2)','Add up your marks from both pages.','Check the food journey and a healthy tummy.',
   CY('4. Number the food journey 1 to 5. (5 marks)',[['test-tube','{{3}} stomach'],['tooth','{{1}} mouth'],['droplet','{{5}} large intestine'],['right-arrow','{{2}} food pipe'],['dna','{{4}} small intestine']]),
   CH('5. True or false? Circle. (4 marks)',[['Adults have 32 teeth.',0],['Saliva makes food wet and soft.',0],['Digestion ends in the mouth.',1],['Fibre helps food move through the intestines.',0]],TF),
   WP('6. Solve. (2 marks)',['A child had 20 milk teeth and has lost 5. {{15}} are left.','You brush 2 times a day for 7 days. That is {{14}} times.']),
   HOW),
  pg('Word Mat: Teeth and Digestion','Keep this mat on the table. Read the words together.','Know the key words and facts about teeth and digestion.',
   CN(['tooth'],'<b>incisors</b>: cut · <b>canines</b>: tear · <b>molars</b>: grind · 20 milk teeth · 32 adult teeth','Teeth'),
   CN(['tooth','gem-stone'],'<b>enamel</b>: hard outside · <b>dentine</b> · <b>pulp</b>: nerves and blood vessels · <b>root</b>: holds the tooth in the jaw · <b>gum</b>','Inside a tooth'),
   CN(['fork-and-knife-with-plate'],'mouth → food pipe → stomach → small intestine → large intestine','The food journey'),
   NO('<b>Healthy teeth</b>: brush twice a day for 2 minutes · less sugar · visit the dentist<br><b>Healthy tummy</b>: water · fibre · chew slowly · wash hands'),
   BK(['incisor','canine','molar','enamel','dentine','pulp','root','decay','saliva','stomach','intestine','fibre']),
   DR('Draw a tooth. Label the enamel, the pulp and the root.',80))]);
});

/* D72: Grade 3 Science topics 13 to 15 (Light and reflection; Sound and vibration; Earth and the Moon).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const TTO=['transparent','translucent','opaque'],LS=['light source','not a light source'],HL=['high pitch','low pitch'],LSo=['loud','soft'],SLG=['solid','liquid','gas'];

 /* ---- Topic 13: Light and reflection ---- */
 mo(51,'Light Sources',
  BK(['Sun','candle','torch','reflects']),
  F('B. Use the words in the box.',['The biggest light source in our sky is the {{Sun}}.','A {{candle}} gives light when it burns.','We switch on a {{torch}} to see at night.','The Moon {{reflects}} light from the Sun.'],1));
 mo(52,'Light Travels in Straight Lines',
  CN(['flashlight','teddy-bear','eye'],'We see things when light <b>bounces off them</b> and travels in a straight line into our <b>eyes</b>. A torch shines on a teddy. The light bounces off the teddy and goes into our eyes, so we see the teddy.','How we see'),
  CH('B. Circle the answer.',[['We see a book because light',['bounces off it into our eyes','comes out of our eyes'],0]]),
  WR('C. Write how light from a lamp lets you see a cup.',[L]));
 mo(53,'Let the Light Through',
  CP('B. Transparent, translucent or opaque? Circle.',[['window','a clear window',0],['sunglasses','dark sunglasses',1],['wood','a wooden door',2]],TTO));
 mo(54,'Shadows',
  CH('B. True or false? Circle.',[['A clear glass makes a dark shadow.',1],['Your shadow is longest at midday.',1],['A shadow is on the side away from the light.',0],['Moving a torch closer to an object makes its shadow bigger.',0]],TF),
  CH('C. Which makes the darker shadow? Circle.',[['',['a book','a clear glass'],0],['',['a wooden block','a sheet of tissue paper'],0]]));
 mo(55,'Reflection',
  CP('B. Does it reflect light well, like a mirror? Circle yes or no.',[['mirror','a mirror',0],['spoon','a shiny spoon',0],['wood','a rough plank',1]],YN),
  F('C. Finish the sentences.',['Light bouncing off a surface is called {{reflection}}.','Smooth, {{shiny}} surfaces reflect light best.','Bike reflectors help drivers see cyclists at {{night}}.'],1));
 mo(56,'Mirror Images',
  NO('<b>Mirror writing</b>: hold this page up to a mirror. The word <span style="display:inline-block;transform:scaleX(-1);font-weight:700">AMBULANCE</span> is written back to front on the front of an ambulance, so drivers read it the right way in their car mirrors.'),
  CH('B. Circle the answer.',[['You wave your left hand at a mirror. Your image waves its',['right hand','left hand'],0],['You stand 2 m in front of a mirror. Your image looks',['2 m behind the mirror','10 m behind the mirror'],0],['Which letter looks the same in a mirror?',['A','R'],0],['Which word looks the same in a mirror?',['MOM','DAD'],0]]));
 mo(57,'Mirrors Help Us',
  CH('B. True or false? Circle.',[['A periscope uses two mirrors.',0],['Car mirrors help drivers see what is behind them.',0],['A dentist\'s mirror is used to see in the dark.',1]],TF),
  MA('C. Match. Write the letter in the box.',['car mirror','periscope','bike reflector'],['see behind you','see over a wall','be seen at night']));
 mo(58,'How Light Bounces',
  CN(['sun','full-moon','eye'],'We see the Moon in the same way. Light leaves the <b>Sun</b>, travels in a straight line to the <b>Moon</b>, bounces off it, and travels to our <b>eyes</b>. Light from the Sun takes about 8 minutes to reach Earth.','Seeing the Moon'),
  CH('B. Circle the answer.',[['When light hits a mirror it',['bounces off','stops'],0],['To see an object, light must go into our',['eyes','mouth'],0]]));
 mo(59,'Light Maths',
  TB([['shadow puppet 10 cm from the torch','40 cm'],['20 cm from the torch','25 cm'],['40 cm from the torch','15 cm']],['Puppet position','Shadow height']),
  CH('B. Use the table. Circle.',[['When was the shadow tallest?',['puppet 10 cm from the torch','puppet 40 cm from the torch'],0],['How much taller is the 40 cm shadow than the 15 cm one?',['25 cm','55 cm'],0]]));
 mo(60,'Shadow Investigation',
  TB([['9 am','5 paces'],['12 noon','1 pace'],['3 pm','4 paces']],['Time','My shadow']),
  CH('B. Bilal measured his shadow. Use the table. Circle.',[['When was his shadow shortest?',['12 noon','9 am'],0],['When was the Sun highest in the sky?',['12 noon','3 pm'],0]]));
 addPages(S,'Light and reflection',[
  pg('Light Warm-up ★','Start here if this topic is new. Switch a light on and off and talk about what you see.','Know that we need light to see and that light comes from light sources.',
   CN(['sun','light-bulb','candle'],'We need <b>light</b> to see. Light comes from the <b>Sun</b>, lamps, torches, candles and fire. These are called <b>light sources</b>. At night it is dark, so we switch on lights.','We need light'),
   CP('A. Does it give out light? Circle yes or no.',[['sun','the Sun',0],['books','a book',1],['candle','a burning candle',0]],YN),
   BK(['light','dark','shadow','mirror']),
   F('B. Use the words in the box.',['We need {{light}} to see.','At night it is {{dark}}.','I see my face in a {{mirror}}.','When I block the Sun, I make a {{shadow}}.'],1),
   CH('C. True or false? Circle.',[['The Sun gives us light.',0],['A book gives out light.',1]],TF)),
  pg('Light Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain shadows and reflections and spot mistakes.',
   CN(['flashlight','mirror'],'Light <b>travels in straight lines</b>. When it hits an opaque object, it is <b>blocked</b> and a shadow forms behind it. When it hits a smooth, shiny surface, it <b>bounces off</b> in a new straight line. This is reflection.','Blocked or bounced'),
   CH('A. True or false? Circle.',[['A translucent object makes a paler shadow than an opaque one.',0],['Shadows change shape during the day because the Sun moves across the sky.',1],['Shadows change during the day because Earth turns.',0],['A periscope works because light bounces off two mirrors.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Saad says: "We see because light shoots out of our eyes."',1],['Hira says: "The Moon is bright because it reflects the Sun\'s light."',0]],YN),
   WR('C. A puppet show needs a big shadow on the wall. Where should you hold the puppet, near the torch or near the wall? Why?',[L,L])),
  pg('Topic Test: Light and Reflection (1)','A grown-up reads the instructions and marks the test out of 22.','Check light sources and materials.',
   SC(22,11,18),
   CP('1. Light source or not? Circle. (4 marks)',[['sun','the Sun',0],['full-moon','the Moon',1],['candle','a burning candle',0],['mirror','a mirror',1]],LS),
   SO('2. Sort them. (6 marks)',['Transparent','Translucent','Opaque'],['clear glass','tissue paper','brick','frosted glass','clean water','wood'],[0,1,2,1,0,2]),
   CH('3. True or false? Circle. (2 marks)',[['Light travels in straight lines.',0],['Light can bend round corners.',1]],TF)),
  pg('Topic Test: Light and Reflection (2)','Add up your marks from both pages.','Check shadows, mirrors and reflection.',
   BK(['opaque','shadow','reflection','reversed','periscope']),
   F('4. Use the words in the box. (5 marks)',['A {{shadow}} forms when light is blocked.','Wood is {{opaque}}: it lets no light through.','Light bouncing off a mirror is {{reflection}}.','A mirror image is {{reversed}}.','A {{periscope}} uses two mirrors to see over things.'],1),
   CH('5. Circle the answer. (3 marks)',[['At midday, shadows are',['short','long'],0],['The best reflector is',['a mirror','a brick'],0],['We see the Moon because it',['reflects sunlight','makes its own light'],0]]),
   WP('6. Solve. (2 marks)',['A shadow is 5 m long at 8 am and 1 m long at noon. It got {{4}} m shorter.','3 torches each need 2 batteries. They need {{6}} batteries.']),
   HOW),
  pg('Word Mat: Light and Reflection','Keep this mat on the table. Read the words together.','Know the key words and facts about light.',
   CN(['sun','candle','light-bulb'],'<b>light source</b>: makes its own light (Sun, fire, candle, bulb, torch) · the <b>Moon</b> and mirrors only reflect light','Light sources'),
   CN(['window','sunglasses','wood'],'<b>transparent</b>: all light through (clear glass) · <b>translucent</b>: some light through (tissue paper) · <b>opaque</b>: no light through (wood, brick)','Materials'),
   CN(['mirror','eye'],'<b>reflection</b>: light bouncing off a surface · <b>mirror image</b>: reversed, same size · we see when light enters our <b>eyes</b>','Reflection'),
   NO('<b>Shadows</b>: made when an opaque object blocks light · long in the morning and evening, short at midday · bigger when the object is near the light<br><b>Stay safe</b>: never look straight at the Sun'),
   BK(['light','source','reflect','mirror','shadow','opaque','transparent','translucent','reversed','periscope']),
   DR('Draw a lamp, a ball and the ball\'s shadow. Add arrows for the light.',80))]);

 /* ---- Topic 14: Sound and vibration ---- */
 mo(61,'Sound Is a Vibration',
  CP('B. Is it vibrating to make a sound? Circle yes or no.',[['bell','a ringing bell',0],['books','a closed book on a shelf',1],['guitar','a guitar being played',0],['drum','a drum being hit',0]],YN),
  F('C. Finish the sentences.',['To vibrate means to move quickly back and {{forth}}.','When the vibrating stops, the {{sound}} stops.'],1));
 mo(62,'What Vibrates?',
  SO('B. How do we play it? Sort them.',['hit','pluck','blow'],['drum','guitar','trumpet','bell','violin','whistle'],[0,1,2,0,1,2]),
  CH('C. True or false? Circle.',[['Rice grains jump on a drum when it is hit, because the skin vibrates.',0],['A guitar string that is held still makes a sound.',1],['In a trumpet, the air inside vibrates.',0],['Bees buzz because their wings vibrate.',0]],TF));
 mo(63,'How Sound Travels',
  CP('B. What is the sound travelling through? Circle.',[['whale','a whale calling to another whale',1],['bell','a school bell across the playground',2],['ear','an ear pressed to a table',0],['dolphin','a dolphin clicking underwater',1]],SLG),
  CH('C. Circle the answer.',[['Sound travels fastest through',['a metal rail','air'],0],['Sound cannot travel through',['empty space','water'],0]]));
 mo(64,'How We Hear',
  CH('B. True or false? Circle.',[['The eardrum vibrates when sound reaches it.',0],['We hear with our brain and ears working together.',0],['Sound goes into the ear through the nose.',1]],TF));
 mo(65,'High and Low',
  CH('B. Circle the answer.',[['Fast vibrations make a',['high pitch','low pitch'],0],['A short, thin string makes a',['higher note','lower note'],0]]),
  F('C. Finish the sentences.',['How high or low a sound is, is called {{pitch}}.','A big drum makes a {{low}} sound.','A whistle makes a {{high}} sound.'],1));
 mo(66,'Loud and Soft',
  CP('B. Loud or soft? Circle.',[['airplane','a plane taking off',0],['alarm-clock','an alarm clock ringing',0],['cat','a cat purring',1],['ambulance','an ambulance siren',0],['mouse','a mouse squeaking',1],['high-voltage','thunder',0]],LSo));
 mo(67,'String Telephone',
  CH('B. Circle the answer.',[['If someone pinches the string, the sound',['stops','gets louder'],0],['A longer string makes the sound',['softer','louder'],0],['A better string to use is',['tight fishing line','loose wool'],0]]),
  WR('C. How could you make the string telephone work better? Write two ideas.',[L,L]));
 mo(68,'Protect Your Ears',
  CN(['headphone','construction-worker'],'Very loud sounds can <b>damage</b> the tiny parts inside our ears, and the damage may never get better. Keep headphones at a comfortable volume, take breaks, wear <b>ear muffs</b> near loud machines and move away from very loud noise.','Look after your hearing'),
  CH('B. True or false? Circle.',[['Loud music for a short time is safer than loud music for hours.',0],['Ear muffs make loud sounds softer.',0],['Damaged hearing always gets better by itself.',1],['We should clean ears by poking pencils in them.',1]],TF));
 mo(69,'Sound Maths',
  TB([['clap','1 second'],['school bell','8 seconds'],['drum beat','2 seconds'],['singing a note','5 seconds']],['Sound','How long it lasted']),
  CH('B. Use the table. Circle.',[['Which sound lasted longest?',['school bell','clap'],0],['How much longer was the bell than the drum beat?',['6 seconds','10 seconds'],0],['Two claps and one drum beat last',['4 seconds','3 seconds'],0]]));
 mo(70,'Make a Musical Instrument',
  NO('<b>Water glasses</b>: a glass with <b>more</b> water makes a <b>lower</b> note when you tap it. <b>Rubber bands</b>: a <b>tighter</b> or <b>thinner</b> band makes a <b>higher</b> note.'),
  CH('B. Circle the answer.',[['Which glass makes the lowest note when tapped?',['the fullest glass','the emptiest glass'],0],['To make a louder note, pluck the band',['harder','more gently'],0],['A thick, loose band makes a',['lower note','higher note'],0]]),
  F('C. Finish the sentence.',['My instrument makes sound when something {{vibrates}}.'],1));
 addPages(S,'Sound and vibration',[
  pg('Sound Warm-up ★','Start here if this topic is new. Close your eyes and listen. What can you hear?','Know that sounds are all around us and that we hear with our ears.',
   CN(['ear','bell','bird'],'Sounds are all around us. We hear sounds with our <b>ears</b>. Some sounds are <b>loud</b>, like a drum. Some are <b>soft</b>, like a whisper. Some are <b>high</b>, like a bird. Some are <b>low</b>, like a cow.','Listen!'),
   CP('A. Loud or soft? Circle.',[['drum','a big drum',0],['cat','a purring cat',1],['airplane','a plane',0],['mouse','a mouse',1],['ambulance','a siren',0],['person-walking','soft footsteps',1]],LSo),
   BK(['ears','loud','soft','vibrate']),
   F('B. Use the words in the box.',['We hear with our {{ears}}.','A whisper is {{soft}}.','Thunder is {{loud}}.','Things {{vibrate}} to make sounds.'],1)),
  pg('Sound Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain echoes, pitch and volume and spot mistakes.',
   CN(['bat','mountain'],'An <b>echo</b> is a sound that bounces back off a hard surface, like a cliff or a big empty hall. Bats make high squeaks and listen for the echoes to find insects in the dark. Soft materials like curtains and carpets soak up sound, so there are fewer echoes.','Echoes'),
   CH('A. True or false? Circle.',[['An echo is a reflected sound.',0],['A room full of cushions has more echoes than an empty hall.',1],['Bats use echoes to find food.',0],['Thunder and lightning happen together, but we see the lightning first because light is faster.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "A louder sound always has a higher pitch."',1],['Noor says: "Sound travels faster through wood than through air."',0],['Ali says: "Astronauts on the Moon can hear each other shout."',1]],YN),
   WR('C. You count 9 seconds between lightning and thunder. About how far away is the storm? Show how you know.',[L])),
  pg('Topic Test: Sound and Vibration (1)','A grown-up reads the instructions and marks the test out of 22.','Check vibrations, pitch and how sound travels.',
   SC(22,11,18),
   MA('1. What vibrates? Write the letter in the box. (4 marks)',['drum','guitar','trumpet','your voice'],['the skin','the strings','the air inside','the vocal cords']),
   CP('2. High or low pitch? Circle. (4 marks)',[['bird','a bird tweeting',0],['lion','a lion roaring',1],['mosquito','a mosquito buzzing',0],['cow','a cow mooing',1]],HL),
   CH('3. True or false? Circle. (4 marks)',[['Sound travels through water.',0],['Sound can travel in empty space.',1],['Sound travels faster through solids than through air.',0],['Big vibrations make soft sounds.',1]],TF)),
  pg('Topic Test: Sound and Vibration (2)','Add up your marks from both pages.','Check how we hear and the key words.',
   CY('4. Number the steps 1 to 4. (4 marks)',[['ear','{{3}} the eardrum vibrates'],['bell','{{1}} the bell vibrates'],['brain','{{4}} the brain hears the sound'],['wind-face','{{2}} vibrations travel through the air']]),
   BK(['pitch','volume','echo','vibrate']),
   F('5. Use the words in the box. (4 marks)',['Things {{vibrate}} to make sound.','How high or low a sound is, is its {{pitch}}.','How loud or soft a sound is, is its {{volume}}.','A sound that bounces back is an {{echo}}.'],1),
   CH('6. Circle the answer. (2 marks)',[['A tighter string makes a',['higher note','lower note'],0],['To look after your ears, keep headphones',['at a comfortable volume','very loud'],0]]),
   HOW),
  pg('Word Mat: Sound and Vibration','Keep this mat on the table. Read the words together.','Know the key words and facts about sound.',
   CN(['guitar','drum','trumpet'],'<b>vibrate</b>: move quickly back and forth · every sound is made by something vibrating: strings, a drum skin, air in a tube, our vocal cords','Making sound'),
   CN(['whale','ear'],'sound travels through <b>solids</b>, <b>liquids</b> and <b>gases</b> · fastest through solids · no sound in empty <b>space</b> · ear → <b>eardrum</b> → nerves → <b>brain</b>','Sound travels'),
   CN(['bird','lion'],'<b>pitch</b>: high (fast vibrations) or low (slow vibrations) · <b>volume</b>: loud (big vibrations) or soft (small vibrations)','Pitch and volume'),
   NO('<b>Echo</b>: a sound bouncing back off a hard surface · <b>thunder</b>: count the seconds after lightning, every 3 seconds is about 1 km<br><b>Care for ears</b>: comfortable volume · ear muffs near loud machines · nothing inside your ears'),
   BK(['sound','vibrate','vocal cords','eardrum','pitch','volume','echo','solid','liquid','gas']),
   DR('Draw an instrument. Label the part that vibrates.',80))]);

 /* ---- Topic 15: Earth and the Moon ---- */
 mo(71,'Our Planet Earth',
  BK(['planet','sphere','rotation','orbit','year']),
  F('B. Use the words in the box.',['Earth is a {{planet}}.','Earth is shaped like a ball, or {{sphere}}.','Earth spinning round is called {{rotation}}.','The path Earth takes round the Sun is its {{orbit}}.','One trip round the Sun is one {{year}}.'],1),
  CH('C. Circle the answer.',[['Earth goes round the',['Sun','Moon'],0]]));
 mo(72,'Day and Night',
  CH('B. True or false? Circle.',[['When it is day in Pakistan, it is night on the other side of Earth.',0],['The Sun really moves round Earth every day.',1],['Earth turns all the time, even when we sleep.',0]],TF),
  WR('C. Use a torch and a ball. How could you show day and night?',[L]));
 mo(73,'Light or Reflected Light?',
  CH('B. True or false? Circle.',[['The Moon is a light source.',1],['The Sun is a star.',0]],TF),
  F('C. Finish the sentences.',['The Sun is the nearest {{star}} to Earth.'],1));
 mo(74,'Our Moon',
  CN(['full-moon','globe-showing-asia-australia'],'The Moon is about <b>384,000 km</b> from Earth. Its gravity is too weak to hold air, so there is <b>no air</b>, no wind and no rain. In the day it is very hot, and at night it is very cold. Astronauts need space suits to stay alive.','More Moon facts'),
  BK(['satellite','craters']),
  F('B. Use the words in the box.',['The Moon is Earth\'s natural {{satellite}}.','Holes on the Moon are called {{craters}}.'],1));
 mo(75,'Phases of the Moon',
  CH('B. Circle the answer.',[['The Moon\'s shapes are called',['phases','craters'],0],['From one new moon to the next takes about',['29 days','7 days'],0],['The Moon seems to change shape because we see',['different amounts of its sunlit side','Earth\'s shadow on it'],0]]));
 mo(76,'Earth, Moon or Both?',
  CN(['globe-showing-asia-australia','full-moon'],'<b>Earth</b> has air, water, weather, plants and animals. The <b>Moon</b> has no air, no water, no weather and no life. <b>Both</b> are shaped like balls, both have gravity and both are lit by the Sun.','Earth and the Moon'),
  CH('B. Earth, Moon or both? Circle.',[['has rain and clouds',0],['has footprints that never blow away',1],['moves in an orbit',2],['is lit by the Sun',2]],['Earth','Moon','both']));
 mo(77,'People on the Moon',
  CH('B. True or false? Circle.',[['Neil Armstrong was the first person on the Moon.',0],['Apollo 11 landed on the Moon in 1999.',1],['Footprints on the Moon blow away in the wind.',1]],TF));
 mo(78,'Gravity',
  CP('B. Is gravity pulling it down? Circle yes or no.',[['red-apple','an apple falling from a tree',0],['droplet','rain falling',0],['soccer-ball','a ball coming down after a kick',0],['rocket','a rocket pushing up with its engines',1]],YN),
  F('C. Finish the sentence.',['The Moon\'s gravity is about one {{sixth}} of Earth\'s.'],1));
 mo(79,'Space Maths',
  TB([['Mon','full moon'],['Tue','gibbous'],['Wed','gibbous'],['Thu','half']],['Night','Moon shape seen']),
  CH('B. Sana kept a Moon chart. Use the table. Circle.',[['On how many nights was it gibbous?',['2','3'],0],['Is the lit part getting bigger or smaller?',['smaller','bigger'],0]]));
 mo(80,'My Moon Diary',
  CN(['full-moon','first-quarter-moon','waxing-crescent-moon'],'<b>Waxing</b> means the lit part is getting <b>bigger</b> each night, from new moon to full moon. <b>Waning</b> means it is getting <b>smaller</b>, from full moon back to new moon. The whole cycle takes about 29 days.','Waxing and waning'),
  CH('B. Circle the answer.',[['After the full moon, the Moon is',['waning','waxing'],0],['After the new moon, the Moon is',['waxing','waning'],0]]));
 addPages(S,'Earth and the Moon',[
  pg('Earth and Moon Warm-up ★','Start here if this topic is new. Look at the sky in the day and at night with a grown-up.','Know that we live on Earth and that the Sun and Moon are in the sky.',
   CN(['globe-showing-asia-australia','sun','full-moon'],'We live on <b>Earth</b>. Earth is round like a ball. In the day we see the <b>Sun</b>. At night we often see the <b>Moon</b> and the stars. The Moon goes round Earth.','Earth, Sun and Moon'),
   CP('A. Do we usually see it in the day or at night? Circle.',[['sun','the Sun',0],['star','stars',1],['sunrise','sunrise',0],['full-moon','a bright full moon',1]],['day','night']),
   BK(['Earth','Sun','Moon','round']),
   F('B. Use the words in the box.',['We live on {{Earth}}.','Earth is {{round}} like a ball.','The {{Sun}} gives us light and heat.','The {{Moon}} goes round Earth.'],1),
   CH('C. True or false? Circle.',[['The Moon changes shape in the sky.',0],['The Sun is cold.',1]],TF)),
  pg('Earth and Moon Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain day and night, the year and the Moon\'s phases.',
   CN(['sun','globe-showing-asia-australia','full-moon'],'Three movements: <b>Earth spins</b> once a day (day and night). <b>Earth orbits the Sun</b> once a year. <b>The Moon orbits Earth</b> about once a month (the phases). The word "month" comes from "Moon".','Spin and orbit'),
   CH('A. True or false? Circle.',[['Earth spinning gives us the year.',1],['The Moon takes about a month to go round Earth.',0],['When it is midday in Pakistan, it is night in some other countries.',0],['The Sun is much bigger than Earth.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Hassan says: "The Moon makes its own light, like a lamp."',1],['Sara says: "You weigh less on the Moon because its gravity is weaker."',0],['Ahmed says: "The Moon gets smaller because a cloud covers it."',1]],YN),
   WR('C. An astronaut can jump 1 metre high on Earth. About how high could she jump on the Moon? Why?',[L])),
  pg('Topic Test: Earth and the Moon (1)','A grown-up reads the instructions and marks the test out of 22.','Check how Earth moves and how Earth and the Moon compare.',
   SC(22,11,18),
   CH('1. True or false? Circle. (5 marks)',[['Earth spins once every 24 hours.',0],['The Sun goes round Earth.',1],['The Moon makes its own light.',1],['One orbit of the Sun takes about a year.',0],['The Moon has no air.',0]],TF),
   SO('2. Sort them. (6 marks)',['Earth','Moon','Both'],['has air to breathe','has craters and no wind','is shaped like a ball','has oceans','has gravity','goes round Earth'],[0,1,2,0,2,1]),
   CH('3. Circle the answer. (1 mark)',[['Day and night happen because',['Earth spins','the Moon moves'],0]])),
  pg('Topic Test: Earth and the Moon (2)','Add up your marks from both pages.','Check the Moon\'s phases, gravity and key words.',
   CY('4. Number the phases 1 to 4 as the Moon grows. (4 marks)',[['full-moon','{{4}} full moon'],['new-moon','{{1}} new moon'],['first-quarter-moon','{{3}} first quarter'],['waxing-crescent-moon','{{2}} crescent']]),
   BK(['rotation','orbit','crater','gravity']),
   F('5. Use the words in the box. (4 marks)',['Earth spinning is called {{rotation}}.','The path round the Sun is an {{orbit}}.','A round hole on the Moon is a {{crater}}.','The pull that makes things fall is {{gravity}}.'],1),
   WP('6. Solve. (2 marks)',['Earth spins once in 24 hours. In 2 days that is {{48}} hours.','A bag feels like 12 kg on Earth. On the Moon it feels like about {{2}} kg.']),
   HOW),
  pg('Word Mat: Earth and the Moon','Keep this mat on the table. Read the words together.','Know the key words and facts about Earth and the Moon.',
   CN(['globe-showing-asia-australia','sun'],'<b>planet</b>: Earth · <b>sphere</b>: ball shape · <b>rotation</b>: spins once in 24 hours (day and night) · <b>orbit</b>: goes round the Sun in about 365 days (a year)','Earth'),
   CN(['full-moon','astronaut'],'<b>satellite</b>: the Moon orbits Earth about once a month · <b>craters</b> · no air, wind or water · gravity about one sixth of Earth\'s','The Moon'),
   CN(['new-moon','waxing-crescent-moon','first-quarter-moon','waxing-gibbous-moon','full-moon'],'new moon → crescent → first quarter → gibbous → full moon · <b>waxing</b>: getting bigger · <b>waning</b>: getting smaller','Phases'),
   NO('<b>Light</b>: the Sun is a star and makes light · the Moon reflects sunlight<br><b>1969</b>: Apollo 11, Neil Armstrong, first person on the Moon'),
   BK(['planet','sphere','rotation','orbit','satellite','crater','phase','waxing','waning','gravity']),
   DR('Draw the Sun, Earth and the Moon. Add arrows to show what goes round what.',80))]);
});

/* D89: Grade 3 Social Studies topics 1 to 4. Old pages p1 to p12 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const LV=['federal','provincial','local'],GS=['goods','services'],FU=['fair','unfair'];

 /* ---- Topic 1: Our government ---- */
 mo(1,'What Does Government Do?',
  CN(['classical-building','school','hospital','police-officer'],'A <b>government</b> is the group of people who run a country. It makes <b>laws</b> and gives us <b>public services</b>: schools, hospitals, roads, clean water, police and parks. Public services are for <b>everyone</b>.','What is a government?'),
  CH('B. True or false? Circle.',[['Public services are only for rich people.',1],['The government makes laws.',0],['Government schools are public services.',0]],TF),
  WR('C. Name one public service near your home. How does it help you?',[L]));
 mo(2,'Levels of Government',
  CN(['classical-building','office-building','houses'],'Pakistan has <b>three levels</b> of government.<br><b>Federal</b> (in Islamabad): the whole country. Head: the <b>Prime Minister</b>.<br><b>Provincial</b> (in each provincial capital): schools, hospitals and police in that province. Head: the <b>Chief Minister</b>.<br><b>Local</b> (in our city, town or union council): streets, rubbish, drains and parks.','Three levels'),
  CH('B. Which level of government looks after it? Circle.',[['the army that guards the borders',0],['rubbish collection in our street',2],['schools and hospitals in Punjab',1],['the money (rupee notes) of Pakistan',0],['a broken drain on our road',2]],LV));
 mo(3,'Taxes',
  CN(['coin','receipt','classical-building','motorway'],'A <b>tax</b> is money that people and businesses pay to the government. The government uses taxes to pay for public services: teachers, doctors, roads, police and street lights. When we buy things in a shop, part of the price is often a <b>sales tax</b>. Adults who earn money may pay <b>income tax</b>.','Why do we pay taxes?'),
  CP('B. Is it paid for by taxes? Circle yes or no.',[['school','a government school',0],['candy','sweets you buy for yourself',1],['hospital','a government hospital',0],['motorway','a motorway',0],['video-game','your own video game',1],['police-officer','police officers',0]],YN));
 addPages(S,'Our government',[
  pg('Our Government Warm-up ★','Start here if this topic is new. Walk or drive past a school, hospital or police station and talk about who runs it.','Say what a government does.',
   CN(['classical-building','school','hospital'],'The <b>government</b> runs the country. It makes <b>laws</b> and gives us <b>services</b> like schools, hospitals and roads.','Government'),
   CP('A. Does the government give this service? Circle yes or no.',[['school','government schools',0],['hospital','government hospitals',0],['motorway','roads',0],['police-officer','police',0],['teddy-bear','my toys',1],['birthday-cake','my birthday cake',1]],YN),
   BK(['Islamabad','laws','taxes','Prime Minister']),
   F('B. Use the words in the box.',['The capital of Pakistan is {{Islamabad}}.','The government makes {{laws}}.','People pay {{taxes}} to the government.','The head of the federal government is the {{Prime Minister}}.'],1),
   DR('C. Draw a public service you use.',45)),
  pg('Our Government Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain the levels of government and how taxes are used.',
   CH('A. True or false? Circle.',[['The federal government is in Lahore.',1],['Each province has its own Chief Minister.',0],['Local government looks after rubbish and drains.',0],['Taxes pay for government schools.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "The Prime Minister fixes the drain in my street."',1],['Hira says: "If nobody paid taxes, there would be no money for hospitals."',0]],YN),
   SO('C. Sort the jobs. Which level of government?',['federal','provincial','local'],['printing rupee notes','running hospitals in Sindh','collecting rubbish','talking to other countries','building schools in KP','cleaning the park'],[0,1,2,0,1,2]),
   WR('D. The street light outside your house is broken. Which level of government would you tell? Why?',[L])),
  pg('Topic Test: Our Government (1)','A grown-up reads the instructions and marks the test out of 20.','Check what government does and its levels.',
   SC(20,10,16),
   MA('1. Match the service to what it does. (5 marks)',['hospitals','police','schools','roads','fire brigade'],['treat sick people','keep us safe','help children learn','help us travel','put out fires']),
   BK(['federal','provincial','local','Chief Minister','Prime Minister']),
   F('2. Use the words in the box. (5 marks)',['The government in Islamabad is the {{federal}} government.','The government of Punjab is a {{provincial}} government.','Our union council is part of the {{local}} government.','The head of a provincial government is the {{Chief Minister}}.','The head of the federal government is the {{Prime Minister}}.'],1)),
  pg('Topic Test: Our Government (2)','Add up your marks from both pages.','Check provinces, capitals and taxes.',
   MA('3. Match the province to its capital. (4 marks)',['Sindh','Punjab','Balochistan','Khyber Pakhtunkhwa'],['Karachi','Lahore','Quetta','Peshawar']),
   CH('4. True or false? Circle. (3 marks)',[['Taxes pay for roads and street lights.',0],['Only the Prime Minister pays taxes.',1],['Sales tax can be part of the price of things in shops.',0]],TF),
   WP('5. Solve. (3 marks)',['A city spends Rs 700 on a park and Rs 300 on a drain. It spends Rs {{1000}}.','A council plants 8 trees on each of 5 roads. It plants {{40}} trees.','There were 60 broken street lights. 45 were fixed. {{15}} are still broken.']),
   HOW),
  pg('Word Mat: Our Government','Keep this mat on the table. Read the words together.','Know the key words and facts about our government.',
   CN(['classical-building','office-building','houses'],'<b>Federal</b>: Islamabad · whole country · Prime Minister<br><b>Provincial</b>: Lahore, Karachi, Peshawar, Quetta · Chief Minister<br><b>Local</b>: our city, town or union council · streets, rubbish, drains, parks','Three levels of government'),
   CN(['school','hospital','police-officer','fire-engine','motorway'],'schools · hospitals · police · fire brigade · roads · clean water · parks · street lights','Public services'),
   CN(['coin','receipt'],'A <b>tax</b> is money paid to the government to pay for public services. <b>Income tax</b> is paid on money people earn. <b>Sales tax</b> is part of the price of things we buy.','Taxes'),
   NO('<b>Parliament</b> makes laws for the whole country. It has two houses: the <b>National Assembly</b> and the <b>Senate</b>. Each province has a <b>Provincial Assembly</b>.'),
   BK(['government','law','federal','provincial','local','Prime Minister','Chief Minister','tax','public service','Parliament']),
   DR('Draw a public service and write who pays for it.',90))]);

 /* ---- Topic 2: Jobs and professions ---- */
 mo(4,'Who Makes What?',
  CN(['cook','mechanic','scientist','farmer'],'A <b>job</b> or <b>profession</b> is the work a person does, often to earn money. Some people learn a <b>skill</b> from an elder, like a potter or a tailor. Others study for many years, like a doctor or an engineer. <b>Every job</b> is important and needs respect.','Jobs and skills'),
  CH('B. Which tool does each worker use? Circle.',[['a tailor',['scissors','spade'],0],['a carpenter',['saw','stethoscope'],0],['a farmer',['plough','paintbrush'],0],['a dentist',['mirror and drill','hammer'],0]]));
 mo(5,'Goods or Services?',
  CN(['bread','scissors','hospital'],'<b>Goods</b> are things people make or grow that we can touch and buy, like bread, shoes and furniture. <b>Services</b> are jobs people do for us, like teaching, cutting hair or treating a sick person.','Goods and services'),
  SO('B. Sort them. Goods or services?',GS,['a football from Sialkot','a haircut','a blue pot from Multan','a bus ride','a cotton shirt','fixing a car'],[0,1,0,1,0,1]));
 mo(6,'When I Grow Up',
  CN(['scientist','pilot','health-worker','technologist'],'To get a job, people need <b>skills</b>. Some skills come from school, like reading, writing and maths. Some come from practice, like sewing or cooking. Good workers are <b>honest</b>, <b>on time</b> and <b>work hard</b>.','Getting ready for work'),
  MA('B. Match the job to the skill it needs most.',['pilot','tailor','teacher','cook'],['knowing how to fly safely','sewing neatly','explaining clearly','making tasty, clean food']),
  DR('C. Draw yourself doing the job you want.',150));
 addPages(S,'Jobs and professions',[
  pg('Jobs Warm-up ★','Start here if this topic is new. Name the jobs of people you see on a busy street.','Name jobs and say what each worker does.',
   CN(['farmer','teacher','police-officer'],'A <b>job</b> is the work a person does. A <b>farmer</b> grows food. A <b>teacher</b> helps us learn. A <b>police officer</b> keeps us safe.','Jobs'),
   CP('A. Who is it? Circle.',[['farmer','grows food',0],['teacher','teaches children',1],['pilot','flies a plane',2],['mechanic','fixes cars',3]],['farmer','teacher','pilot','mechanic']),
   BK(['baker','tailor','doctor','postman']),
   F('B. Use the words in the box.',['A {{baker}} makes bread.','A {{tailor}} sews clothes.','A {{doctor}} helps sick people.','A {{postman}} brings letters.'],1)),
  pg('Jobs Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain goods, services and why every job matters.',
   CH('A. True or false? Circle.',[['A teacher gives a service.',0],['A farmer grows goods.',0],['Some jobs are not important.',1],['Sialkot is famous for making footballs.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "A sweeper\'s job is not important."',1],['Sana says: "A baker makes goods and a doctor gives a service."',0],['Bilal says: "Some workers make goods and sell them too."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['baker','tailor','barber'],2],['',['teaching','driving a bus','making shoes'],2],['',['bread','haircut','chair'],1]]),
   WR('D. What would happen if there were no sweepers for a month? Write two things.',[L,L])),
  pg('Topic Test: Jobs and Professions (1)','A grown-up reads the instructions and marks the test out of 20.','Check jobs and what workers do.',
   SC(20,10,16),
   MA('1. Match the worker to the work. (5 marks)',['carpenter','pharmacist','potter','engineer','tailor'],['makes furniture','gives medicines','makes clay pots','designs bridges','sews clothes']),
   CP('2. Which job uses this tool? Circle. (5 marks)',[['stethoscope','stethoscope',0],['scissors','scissors and thread',1],['tractor','tractor',2],['hammer','hammer and bricks',3],['books','books and board',4]],['doctor','tailor','farmer','builder','teacher'])),
  pg('Topic Test: Jobs and Professions (2)','Add up your marks from both pages.','Check goods, services and skills.',
   SO('3. Goods or services? (4 marks)',GS,['naan','a haircut','a chair','a bus ride'],[0,1,0,1]),
   CH('4. True or false? Circle. (3 marks)',[['Every job needs respect.',0],['A doctor makes goods.',1],['Good workers are honest and on time.',0]],TF),
   WP('5. Solve. (3 marks)',['A potter makes 7 pots a day. In 5 days he makes {{35}} pots.','A farmer picks 120 mangoes and sells 90. {{30}} are left.','A bus driver drives 3 trips a day for 4 days. He drives {{12}} trips.']),
   HOW),
  pg('Word Mat: Jobs and Professions','Keep this mat on the table. Read the words together.','Know the key words about jobs, goods and services.',
   CN(['bread','scissors','amphora','soccer-ball'],'things we can touch and buy: bread · clothes · furniture · pots · footballs · cars','Goods'),
   CN(['teacher','health-worker','police-officer','bus'],'work people do for us: teaching · treating the sick · keeping us safe · driving a bus · cutting hair','Services'),
   CN(['farmer','cook','mechanic','scientist','pilot'],'farmer · baker · tailor · carpenter · potter · doctor · nurse · engineer · pilot · mechanic · sweeper · shopkeeper','Jobs'),
   NO('<b>Made in Pakistan</b>: footballs and sports goods from Sialkot · blue pottery from Multan · cloth from Faisalabad · ajrak from Sindh. <b>Every job matters</b>, from sweeper to surgeon.'),
   BK(['job','profession','skill','goods','services','earn','tool','respect']),
   DR('Draw a worker and the tool they use.',90))]);

 /* ---- Topic 3: Cultures of Pakistan ---- */
 mo(7,'Provinces and Languages',
  CN(['world-map','speech-balloon','handshake'],'<b>Culture</b> is the way a group of people live: their language, food, dress, music, games and festivals. Pakistan has many cultures. <b>Urdu</b> is the <b>national language</b>, and <b>English</b> is also an official language. People also speak Punjabi, Sindhi, Pashto, Balochi, Saraiki, Hindko, Brahui, Shina, Balti and many more.','Many cultures, one country'),
  CH('B. True or false? Circle.',[['Urdu is the national language of Pakistan.',0],['Only one language is spoken in each province.',1],['Pashto is spoken in Khyber Pakhtunkhwa.',0]],TF),
  WR('C. Which languages are spoken in your home? Write how to say "hello" in one of them.',[L]));
 mo(8,'Food and Dress',
  CP('B. Which province or region is it famous in? Circle.',[['meat-on-bone','sajji',0],['scarf','ajrak',1],['flatbread','makki ki roti with saag',2],['thong-sandal','Peshawari chappal',3]],['Balochistan','Sindh','Punjab','Khyber Pakhtunkhwa']),
  MA('C. Match the dance to where it is from.',['bhangra','Khattak dance','Lewa'],['Punjab','Khyber Pakhtunkhwa','Balochistan']));
 mo(9,'Unity in Diversity',
  CN(['triangular-flag','handshake','crescent-moon'],'<b>Diversity</b> means being different in many ways. <b>Unity</b> means standing together. Pakistanis speak different languages and wear different clothes, but we share <b>one flag</b>, <b>one national anthem</b>, <b>Urdu</b> as our national language and a love for our country. People of all faiths are citizens of Pakistan.','Unity in diversity'),
  CH('B. Circle what all Pakistanis share.',[['',['the national flag','the same favourite food'],0],['',['the same home language','the national anthem'],1],['',['Independence Day','the same city'],0]]),
  WR('C. Your class has children from Sindh, Punjab and KP. Plan a Cultural Day. Write two things you will do.',[L]));
 addPages(S,'Cultures of Pakistan',[
  pg('Cultures Warm-up ★','Start here if this topic is new. Talk about the food, clothes and language of your own family.','Name some cultures and languages of Pakistan.',
   CN(['world-map','speech-balloon'],'<b>Culture</b> is how people live: their <b>language</b>, <b>food</b>, <b>clothes</b> and <b>festivals</b>. Pakistan has many cultures.','Culture'),
   MA('A. Match the province to a language spoken there.',['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan'],['Punjabi','Sindhi','Pashto','Balochi']),
   BK(['Urdu','shalwar kameez','flag','anthem']),
   F('B. Use the words in the box.',['Our national language is {{Urdu}}.','Our national dress is {{shalwar kameez}}.','Our {{flag}} is green and white.','We stand still for the national {{anthem}}.'],1),
   DR('C. Draw yourself in clothes you wear on a special day.',110)),
  pg('Cultures Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain diversity and what unites Pakistan.',
   CH('A. True or false? Circle.',[['Ajrak is a block-printed cloth from Sindh.',0],['Sajji is a famous dish from Gilgit-Baltistan.',1],['Shina is spoken in Gilgit-Baltistan.',0],['Every Pakistani speaks the same home language.',1],['Truck art is a famous Pakistani craft.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "People who speak a different language are not Pakistani."',1],['Hira says: "Learning about other cultures helps us respect each other."',0],['Omar says: "Peshawari chappals come from Khyber Pakhtunkhwa."',0]],YN),
   SO('C. Sort them.',['food','dress','language'],['chapli kebab','ajrak','Balochi','sajji','Chitrali cap','Hindko'],[0,1,2,0,1,2]),
   WR('D. What does "Unity in Diversity" mean? Give an example from your class.',[L])),
  pg('Topic Test: Cultures of Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check the provinces, languages and food of Pakistan.',
   SC(20,10,16),
   MA('1. Match the province or region to a language. (5 marks)',['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','Gilgit-Baltistan'],['Punjabi','Sindhi','Pashto','Balochi','Shina']),
   BK(['Urdu','ajrak','sajji','chapli kebab','shalwar kameez']),
   F('2. Use the words in the box. (5 marks)',['The national language of Pakistan is {{Urdu}}.','{{Ajrak}} is a printed cloth from Sindh.','{{Sajji}} is a roasted dish from Balochistan.','The {{chapli kebab}} is famous in Peshawar.','Our national dress is {{shalwar kameez}}.'],1)),
  pg('Topic Test: Cultures of Pakistan (2)','Add up your marks from both pages.','Check crafts, dances and unity.',
   MA('3. Match the craft or dance to its place. (4 marks)',['blue pottery','bhangra','Khattak dance','Lewa'],['Multan','Punjab','Khyber Pakhtunkhwa','Balochistan']),
   CH('4. True or false? Circle. (3 marks)',[['All Pakistanis share one flag and one national anthem.',0],['Diversity means everyone is the same.',1],['People of all faiths are citizens of Pakistan.',0]],TF),
   CH('5. Circle the kind thing to do. (3 marks)',[['A new girl speaks only Sindhi.',['help her learn Urdu words','laugh at her'],0],['A friend brings food from his province.',['try it politely','make faces'],0],['A class has many cultures.',['learn from each other','stay in small groups'],0]]),
   HOW),
  pg('Word Mat: Cultures of Pakistan','Keep this mat on the table. Read the words together.','Know the key words and facts about the cultures of Pakistan.',
   CN(['speech-balloon','world-map'],'<b>Urdu</b> (national language) · English (official) · Punjabi · Saraiki · Sindhi · Pashto · Hindko · Balochi · Brahui · Shina · Balti · Kashmiri','Languages'),
   CN(['meat-on-bone','flatbread','curry-rice'],'sajji (Balochistan) · chapli kebab (KP) · Sindhi biryani (Sindh) · saag and makki ki roti (Punjab)','Food'),
   CN(['scarf','thong-sandal','dress'],'shalwar kameez (national dress) · ajrak and Sindhi cap (Sindh) · Peshawari chappal and Chitrali cap (KP) · Balochi embroidered dress','Dress'),
   NO('<b>Dances</b>: bhangra (Punjab) · Khattak (KP) · Lewa (Balochistan) · Jhumar (Saraiki)<br><b>Crafts</b>: blue pottery (Multan) · ajrak printing (Sindh) · truck art<br><b>Unity in diversity</b>: one flag, one anthem, one nation'),
   BK(['culture','language','diversity','unity','tradition','craft','national','respect']),
   DR('Draw a food or dress from another province.',80))]);

 /* ---- Topic 4: Democracy and voting ---- */
 mo(10,'How We Choose Leaders',
  CN(['ballot-box-with-ballot','identification-card','classical-building'],'<b>Democracy</b> means the people choose their leaders. In Pakistan, citizens aged <b>18 or more</b> can vote. They show their <b>CNIC</b> (identity card) at a <b>polling station</b>, mark a <b>ballot paper</b> in secret and put it in a <b>ballot box</b>. The <b>Election Commission of Pakistan</b> runs elections. A general election is held about every <b>5 years</b>.','How voting works'),
  CY('B. The steps of voting.',[['identification-card','show your CNIC'],['page-with-curl','get a ballot paper'],['pencil','mark it in secret'],['ballot-box-with-ballot','put it in the box'],['check-mark-button','votes are counted']]));
 mo(11,'Fair or Unfair?',
  CN(['balance-scale','handshake'],'A <b>fair</b> election follows the rules. Every voter gets <b>one vote</b>. Nobody can see how you vote. Nobody can force or pay you to vote for someone. All votes are <b>counted honestly</b>. The candidate with the <b>most votes</b> wins, and everyone accepts the result.','Fair elections'),
  CH('B. Fair or unfair? Circle.',[['A candidate gives people money for their votes.',1],['Voters stand in a line and wait their turn.',0],['A voter shows his ballot to everyone.',1],['The loser congratulates the winner.',0]],FU),
  WP('C. Count the votes.',['Hira got 12 votes and Saad got 9. Hira won by {{3}} votes.','28 children voted. 15 voted for Ali. {{13}} voted for someone else.']));
 mo(12,'Class Election',
  CN(['raised-hand','speech-balloon','trophy'],'In a class election, <b>candidates</b> say what they will do for the class. This is called a <b>campaign</b>. Children vote in secret. The votes are counted in front of everyone, and the winner becomes class monitor.','Our class election'),
  NO('<b>Vote count</b><br>Candidate A ✔✔✔✔✔ ✔✔✔ = ____ &nbsp;&nbsp; Candidate B ✔✔✔✔✔ ✔✔✔✔✔ = ____ &nbsp;&nbsp; Winner: ____________'),
  WR('B. Write one promise you would make if you were a candidate.',[L]),
  DR('C. Design a poster for your campaign.',120));
 addPages(S,'Democracy and voting',[
  pg('Democracy Warm-up ★','Start here if this topic is new. Hold a family vote on what to cook for dinner.','Say how people choose leaders by voting.',
   CN(['ballot-box-with-ballot','raised-hand'],'In a <b>vote</b>, everyone gets to choose. The choice with the <b>most votes</b> wins. Choosing leaders by voting is called <b>democracy</b>.','Voting'),
   CH('A. Is it fair? Circle yes or no.',[['Everyone gets one vote.',0],['One person votes three times.',1],['Votes are counted honestly.',0],['A big boy tells you who to vote for.',1],['You vote in secret.',0]],YN),
   BK(['vote','18','most','secret']),
   F('B. Use the words in the box.',['In Pakistan, people can vote at age {{18}}.','The person with the {{most}} votes wins.','We {{vote}} to choose our leaders.','Voting is done in {{secret}}.'],1),
   DR('C. Draw a ballot box.',110)),
  pg('Democracy Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain fair elections and how leaders are chosen.',
   CH('A. True or false? Circle.',[['The Election Commission runs elections in Pakistan.',0],['A 12-year-old can vote in a general election.',1],['Members of the National Assembly choose the Prime Minister.',0],['Voters need their CNIC at the polling station.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "If I lose the class election, I should be angry with the winner."',1],['Sana says: "A secret vote means nobody can force you."',0]],YN),
   WP('C. Think it through.',['Three candidates got 11, 9 and 7 votes. {{27}} votes were cast.','The winner got 11 votes. The second got 9. The winner won by {{2}} votes.','If 3 voters changed from the winner to the second, the second would have {{12}} votes and would win.']),
   WR('D. Why should votes be secret? Write your reason.',[L])),
  pg('Topic Test: Democracy and Voting (1)','A grown-up reads the instructions and marks the test out of 20.','Check how voting works.',
   SC(20,10,16),
   BK(['democracy','18','ballot paper','polling station','Election Commission']),
   F('1. Use the words in the box. (5 marks)',['When people choose their leaders, it is called {{democracy}}.','In Pakistan you can vote at age {{18}}.','Voters go to a {{polling station}}.','Voters mark a {{ballot paper}} in secret.','The {{Election Commission}} runs elections.'],1),
   CH('2. Fair or unfair? Circle. (5 marks)',[['one person, one vote',0],['counting votes in secret and changing them',1],['waiting in line to vote',0],['forcing people to vote for someone',1],['accepting the result',0]],FU)),
  pg('Topic Test: Democracy and Voting (2)','Add up your marks from both pages.','Check counting votes and the steps of voting.',
   WP('3. Count the votes. (4 marks)',['Amna got 14 votes and Raza got 10. Amna won by {{4}} votes.','There are 32 children. 29 voted. {{3}} did not vote.','Team Green got 8 votes on Monday and 7 on Tuesday. That is {{15}} votes.','Saad got 6 votes. Ali got twice as many. Ali got {{12}} votes.']),
   CH('4. True or false? Circle. (3 marks)',[['A general election is held about every 5 years.',0],['The winner is the one with the fewest votes.',1],['Voters show their CNIC to vote.',0]],TF),
   F('5. Number the steps of voting from 1 to 3. (3 marks)',['put the ballot in the box {{3}}','show your CNIC {{1}}','mark the ballot paper in secret {{2}}']),
   HOW),
  pg('Word Mat: Democracy and Voting','Keep this mat on the table. Read the words together.','Know the key words about democracy and voting.',
   CN(['ballot-box-with-ballot','identification-card','page-with-curl'],'show your CNIC → get a ballot paper → mark it in secret → put it in the ballot box → votes are counted → most votes wins','How we vote'),
   CN(['balance-scale','handshake'],'one person, one vote · secret vote · no forcing or paying · honest counting · everyone accepts the result','Fair elections'),
   CN(['classical-building','office-building'],'The <b>Election Commission of Pakistan</b> runs elections. Citizens aged <b>18+</b> vote for members of the <b>National Assembly</b> and <b>Provincial Assemblies</b>. Members of the National Assembly choose the <b>Prime Minister</b>.','Elections in Pakistan'),
   BK(['democracy','vote','voter','candidate','campaign','ballot','polling station','election','majority','result']),
   DR('Draw a voter putting a ballot in the box.',90))]);
});

/* D90: Grade 3 Social Studies topics 5 to 8. Old pages p13 to p24 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const IE=['import','export'],FO=['fact','opinion'],HH=['helps','harms'];

 /* ---- Topic 5: Children's rights ---- */
 mo(13,'Rights',
  CN(['child','red-heart','school','hospital'],'A <b>right</b> is something every person should have, just because they are a person. In <b>1989</b> the United Nations agreed a list of rights for <b>every child</b> in the world. Every child has the right to a <b>name</b>, a <b>home and family</b>, <b>healthy food and clean water</b>, <b>school</b>, <b>play</b>, to be <b>safe from harm</b> and to be <b>listened to</b>.','What are rights?'),
  CP('B. Is it a need (a right) or just a want? Circle.',[['potable-water','clean water',0],['video-game','a new video game',1],['books','going to school',0],['candy','sweets every day',1]],['need','want']));
 mo(14,'Who Protects Rights?',
  CN(['woman','teacher','police-officer','classical-building'],'Many people protect children\'s rights. <b>Parents and families</b> give care, food and love. <b>Teachers</b> help children learn. <b>Doctors and nurses</b> keep them healthy. The <b>police</b> keep them safe. The <b>government</b> makes laws: in Pakistan, school is free and compulsory for children aged <b>5 to 16</b>.','Who helps?'),
  CH('B. True or false? Circle.',[['Only parents protect children\'s rights.',1],['The government makes laws to protect children.',0],['In Pakistan, school is free for children aged 5 to 16.',0]],TF),
  CH('C. Who would help? Circle.',[['Zain has a high fever.',['a doctor','a shopkeeper'],0],['Sana cannot read a hard word.',['a teacher','a pilot'],0],['Bilal is lost in a market.',['a police officer','a stranger in a car'],0]]));
 mo(15,'Speak Up',
  CN(['speaking-head','raised-hand','hugging-face'],'If you feel <b>unsafe</b>, <b>worried</b> or someone hurts you, <b>speak up</b>. Tell a <b>trusted adult</b>: a parent, grandparent, teacher or school counsellor. If they do not listen, <b>keep telling</b> until someone helps. It is <b>never your fault</b>. In an emergency in Pakistan you can call the police on <b>15</b> or Rescue on <b>1122</b>.','Speak up'),
  CH('B. Should you tell a trusted adult? Circle yes or no.',[['Someone at school keeps hitting you.',0],['A stranger online asks for your address.',0],['You got a gold star today.',1],['Someone says, "Keep this a secret, or else."',0],['A friend is being bullied.',0]],YN),
  MA('C. Match the problem to who you can call.',['a fire or an accident','someone is in danger from a thief'],['Rescue 1122','Police 15']));
 addPages(S,"Children's rights",[
  pg('Children\'s Rights Warm-up ★','Start here if this topic is new. Talk about what every child needs to grow up happy and healthy.','Name some rights every child has.',
   CN(['child','red-heart'],'A <b>right</b> is something <b>every</b> child should have. Every child should have <b>food</b>, <b>a home</b>, <b>school</b>, <b>play</b> and be <b>safe</b>.','Rights'),
   CP('A. Is it a right every child should have? Circle yes or no.',[['bread','healthy food',0],['school','going to school',0],['soccer-ball','time to play',0],['factory','working in a factory',1],['house','a safe home',0],['crying-face','being hurt',1]],YN),
   BK(['school','safe','play','trusted']),
   F('B. Use the words in the box.',['Every child has the right to go to {{school}}.','Every child has the right to be {{safe}}.','Every child has the right to {{play}}.','If I feel unsafe, I tell a {{trusted}} adult.'],1)),
  pg('Children\'s Rights Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain rights, responsibilities and who protects children.',
   CH('A. True or false? Circle.',[['The UN agreed the rights of the child in 1989.',0],['A child who works all day in a shop is enjoying his rights.',1],['Rights come with responsibilities.',0],['Children have the right to be listened to.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "If a grown-up hurts me, it is my fault."',1],['Hira says: "My right to play means I should let others play too."',0],['Daniyal says: "Only children in Pakistan have rights."',1]],YN),
   MA('C. Match the right to its responsibility.',['the right to learn','the right to be safe','the right to play','the right to be listened to'],['do my homework and listen in class','never hurt others','share and take turns','listen to others too']),
   WR('D. Many children cannot go to school. How could your class help?',[L])),
  pg('Topic Test: Children\'s Rights (1)','A grown-up reads the instructions and marks the test out of 20.','Check children\'s rights and who protects them.',
   SC(20,10,16),
   CH('1. A right or not a right? Circle. (6 marks)',[['to have a name',0],['to play',0],['to go to school',0],['to be hurt by others',1],['to have clean water',0],['to work instead of studying',1]],['a right','not a right']),
   MA('2. Match the person to how they protect children. (5 marks)',['parents','teachers','doctors','police','government'],['care for us','help us learn','keep us healthy','keep us safe','make laws'])),
  pg('Topic Test: Children\'s Rights (2)','Add up your marks from both pages.','Check speaking up and rights with responsibilities.',
   BK(['1989','15','1122','trusted','16']),
   F('3. Use the words in the box. (5 marks)',['The UN agreed the rights of the child in {{1989}}.','In Pakistan, school is free for children aged 5 to {{16}}.','To call the police in Pakistan, dial {{15}}.','To call Rescue, dial {{1122}}.','If I feel unsafe I tell a {{trusted}} adult.'],1),
   CH('4. Speak up or not? Circle. (2 marks)',[['Someone says you must keep a bad secret.',['tell a grown-up','keep it secret'],0],['A friend is planning a surprise birthday party.',['keep the happy surprise','call the police'],0]]),
   WR('5. Write one right and the responsibility that goes with it. (2 marks)',[L]),
   HOW),
  pg('Word Mat: Children\'s Rights','Keep this mat on the table. Read the words together.','Know the key words and facts about children\'s rights.',
   CN(['child','red-heart'],'a name · a home and family · healthy food and clean water · health care · school · play · safety · to be listened to','Every child has the right to'),
   CN(['woman','teacher','health-worker','police-officer','classical-building'],'parents and family · teachers · doctors and nurses · police · the government','Who protects rights?'),
   CN(['speaking-head','telephone'],'Tell a <b>trusted adult</b>. Keep telling until someone helps. It is never your fault.<br>Police: <b>15</b> &nbsp; Rescue: <b>1122</b>','Speak up'),
   NO('<b>1989</b>: the UN agreed the rights of the child. <b>Pakistan</b>: school is free and compulsory for ages 5 to 16. <b>Rights</b> come with <b>responsibilities</b>.'),
   BK(['right','responsibility','need','want','protect','safe','trusted adult','United Nations','UNICEF']),
   DR('Draw a poster: "Every child has the right to..."',80))]);

 /* ---- Topic 6: Trade ---- */
 mo(16,'Imports and Exports',
  CN(['ship','package','globe-with-meridians','money-bag'],'<b>Trade</b> means buying and selling goods. Countries trade too. When Pakistan <b>sells</b> goods to other countries, it <b>exports</b> them. When Pakistan <b>buys</b> goods from other countries, it <b>imports</b> them. Most goods travel by <b>ship</b> through the ports of <b>Karachi</b>, <b>Port Qasim</b> and <b>Gwadar</b>.','Imports and exports'),
  SO('B. Does Pakistan mostly import or export it?',IE,['petrol and oil','basmati rice','footballs from Sialkot','cotton cloth','big machines','tea from Kenya'],[0,1,1,1,0,0]));
 mo(17,'Made Where?',
  CN(['label','magnifying-glass-tilted-left','t-shirt'],'Many things have a <b>label</b> that says where they were made, for example <i>Made in Pakistan</i> or <i>Made in China</i>. Reading labels shows us that the things in our home come from <b>all over the world</b>.','Read the label'),
  BK(['Sialkot','Faisalabad','rice','Kenya','mangoes']),
  FP('B. Look at each picture. Fill in the blanks.',[['soccer-ball','Many footballs are made in {{Sialkot}}.'],['t-shirt','Cotton cloth is made in {{Faisalabad}}.'],['cooked-rice','Pakistan sells basmati {{rice}} abroad.'],['hot-beverage','Much of our tea comes from {{Kenya}}.'],['mango','Pakistani {{mangoes}} are sent abroad in summer.']]),
  WR('C. Find one more thing at home. Write where it was made.',['______________ was made in ______________.']));
 mo(18,'Trade Helps',
  CN(['handshake','factory','ship','coin'],'No country can make everything it needs. Trade lets countries <b>get what they do not have</b>. Pakistan has cotton and makes cloth, but has little oil. So it <b>sells cloth</b> and <b>buys oil</b>. Trade also <b>makes jobs</b>: farmers, factory workers, drivers, sailors and shopkeepers. Long ago, people <b>swapped</b> goods without money. This is called <b>barter</b>.','Why trade?'),
  WP('B. Solve.',['A shop buys 40 footballs and sells 25. It has {{15}} footballs left.','A ship carries 6 boxes of rice in each row. There are 8 rows. It carries {{48}} boxes.','Ali swaps 3 apples for 1 mango. For 4 mangoes he needs {{12}} apples.']));
 addPages(S,'Trade',[
  pg('Trade Warm-up ★','Start here if this topic is new. At the shop, read labels to see where things come from.','Say what trade, buying and selling mean.',
   CN(['shopping-cart','coin','ship'],'<b>Trade</b> is <b>buying</b> and <b>selling</b>. Countries trade too. Ships carry goods from one country to another.','Trade'),
   CH('A. Buy or sell? Circle.',[['Ammi pays for vegetables.',0],['The shopkeeper gives eggs for money.',1],['You pay for a pencil.',0],['A farmer gives wheat for money.',1]],['buy','sell']),
   BK(['ship','Sialkot','label','export']),
   F('B. Use the words in the box.',['Goods cross the sea by {{ship}}.','Many footballs are made in {{Sialkot}}.','A {{label}} tells us where a thing was made.','When we sell goods to other countries, we {{export}}.'],1),
   DR('C. Draw a ship carrying goods.',100)),
  pg('Trade Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why countries trade and how trade makes jobs.',
   CH('A. True or false? Circle.',[['Pakistan buys a lot of oil from other countries.',0],['Every country makes everything it needs.',1],['Gwadar is a port in Balochistan.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "Exports are goods we buy from other countries."',1],['Sana says: "When Pakistan sells more footballs, more people get jobs in Sialkot."',0]],YN),
   CY('C. The journey of a football. Read in order.',[['factory','made in Sialkot'],['package','packed in boxes'],['ship','sent from Karachi port'],['shopping-cart','sold in a shop abroad'],['soccer-ball','kicked by a child far away']]),
   WP('D. Think it through.',['A factory makes 200 footballs a day. In 5 days it makes {{1000}}.'])),
  pg('Topic Test: Trade (1)','A grown-up reads the instructions and marks the test out of 20.','Check imports, exports and trade words.',
   SC(20,10,16),
   BK(['trade','export','import','port','barter']),
   F('1. Use the words in the box. (5 marks)',['Buying and selling is called {{trade}}.','When we sell to other countries, we {{export}}.','When we buy from other countries, we {{import}}.','Karachi is a big {{port}} where ships come and go.','Swapping goods without money is called {{barter}}.'],1),
   SO('2. Import or export? (5 marks)',IE,['oil','basmati rice','cotton cloth','big machines','sports goods'],[0,1,1,0,1])),
  pg('Topic Test: Trade (2)','Add up your marks from both pages.','Check where goods come from and why trade helps.',
   MA('3. Match the goods to the place. (4 marks)',['footballs','cotton cloth','tea','a port'],['Sialkot','Faisalabad','Kenya','Karachi']),
   CH('4. True or false? Circle. (3 marks)',[['Trade helps countries get what they do not have.',0],['Trade makes jobs for people.',0],['A label never says where a thing was made.',1]],TF),
   WP('5. Solve. (3 marks)',['A shop has 90 mangoes and sells 55. {{35}} are left.','A lorry carries 7 boxes on each trip. In 6 trips it carries {{42}} boxes.','2 apples swap for 1 orange. 10 apples swap for {{5}} oranges.']),
   HOW),
  pg('Word Mat: Trade','Keep this mat on the table. Read the words together.','Know the key words and facts about trade.',
   CN(['ship','package'],'<b>export</b>: sell goods to other countries<br><b>import</b>: buy goods from other countries','Imports and exports'),
   CN(['soccer-ball','t-shirt','cooked-rice','mango'],'cotton cloth and clothes (Faisalabad) · footballs and sports goods (Sialkot) · basmati rice · mangoes · leather goods','Pakistan exports'),
   CN(['oil-drum','gear','hot-beverage','mobile-phone'],'oil and petrol · big machines · tea · mobile phones','Pakistan imports'),
   NO('<b>Ports</b>: Karachi · Port Qasim · Gwadar. <b>Barter</b>: swapping goods without money. Trade <b>makes jobs</b> for farmers, workers, drivers and sailors.'),
   BK(['trade','buy','sell','goods','import','export','port','label','barter','jobs']),
   DR('Draw something made in Pakistan and where it goes.',80))]);

 /* ---- Topic 7: Media and news ---- */
 mo(19,'Kinds of Media',
  CN(['newspaper','radio','television','laptop'],'<b>Media</b> are the ways we get news and information. <b>Print media</b>: newspapers, magazines and books. <b>Broadcast media</b>: radio and television. <b>Digital media</b>: websites, apps and social media on phones and computers. <b>Radio Pakistan</b> began in <b>1947</b> and <b>PTV</b>, Pakistan Television, began in <b>1964</b>.','Kinds of media'),
  SO('B. Sort the media.',['print','broadcast','digital'],['newspaper','radio','a website','magazine','television','a news app'],[0,1,2,0,1,2]),
  WR('C. Which media does your family use most for news? Why?',[L]));
 mo(20,'Fact or Opinion?',
  CN(['check-mark-button','thinking-face'],'A <b>fact</b> is true and can be <b>checked</b>: "The match ended 2 to 1." An <b>opinion</b> is what someone <b>thinks or feels</b>: "That was a boring match." Opinion words: <i>best, worst, boring, beautiful, I think, should</i>. Good news reports give the facts. <b>Adverts</b> try to make us buy things, so they often use opinions.','Fact or opinion?'),
  CH('B. Fact or opinion? Circle.',[['Pakistan won the 1992 Cricket World Cup.',0],['Mangoes are the nicest fruit.',1],['Islamabad is the capital of Pakistan.',0],['Everyone should love this new juice!',1]],FO),
  WR('C. Write one fact and one opinion about your school.',['Fact: ________________________________________','Opinion: _____________________________________']));
 mo(21,'Write a Headline',
  CN(['rolled-up-newspaper','memo','pencil'],'A <b>headline</b> is the title of a news story. It is <b>short</b> and <b>catches your eye</b>. A good news report answers the <b>5 Ws</b>: <b>Who?</b> <b>What?</b> <b>Where?</b> <b>When?</b> <b>Why?</b>','Headlines and the 5 Ws'),
  PA('Grade 3 Plants 50 Trees. On Monday morning, the children of Grade 3 planted 50 trees in the school garden. They did it to give shade and clean air. "We will water them every day," said the class monitor.'),
  F('B. Answer the 5 Ws.',['Who? {{Grade 3}}','What? {{planted 50 trees}}','Where? {{in the school garden}}','When? {{on Monday morning}}','Why? {{to give shade and clean air}}'],1),
  WR('C. Write a headline for something that happened at home this week.',[L]));
 addPages(S,'Media and news',[
  pg('Media Warm-up ★','Start here if this topic is new. Look at a newspaper or listen to the news together.','Name kinds of media and say what news is.',
   CN(['newspaper','radio','television'],'<b>Media</b> bring us <b>news</b>. We <b>read</b> a newspaper. We <b>listen</b> to the radio. We <b>watch</b> television. We use the <b>internet</b> on a phone or computer.','Media'),
   CP('A. Do we read, listen or watch? Circle.',[['newspaper','a newspaper',0],['radio','the radio',1],['television','television',2],['open-book','a magazine',0]],['read','listen','watch']),
   BK(['headline','fact','opinion','news']),
   F('B. Use the words in the box.',['A {{headline}} is the title of a news story.','A {{fact}} is true and can be checked.','An {{opinion}} is what someone thinks.','We watch the {{news}} on TV.'],1),
   DR('C. Draw your family getting the news.',90)),
  pg('Media Challenge ★★★','Read each question on your own first. A grown-up can help.','Check news, tell facts from opinions and spot adverts.',
   CH('A. True or false? Circle.',[['Everything on the internet is true.',1],['PTV began in 1964.',0],['An advert wants you to buy something.',0],['A good reporter checks facts.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "A message says school is closed tomorrow. I will tell everyone now."',1],['Hira says: "I will check the news in two trusted places first."',0],['Bilal says: "\'This is the best toy ever\' is a fact."',1]],YN),
   CH('C. Fact or opinion? Circle.',[['The school fair is on 10 March.',0],['The fair will be the most fun day ever.',1],['Tickets cost Rs 50.',0]],FO),
   WR('D. Your friend shares a scary message on a phone. What should you do?',[L,L])),
  pg('Topic Test: Media and News (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of media and news words.',
   SC(20,10,16),
   MA('1. Match the media to what it is. (5 marks)',['newspaper','radio','television','website','advert'],['printed news','news we hear','news we watch','online news','wants you to buy']),
   CH('2. Fact or opinion? Circle. (6 marks)',[['Karachi is by the sea.',0],['Karachi is the best city.',1],['It rained in Lahore today.',0],['Rainy days are boring.',1],['The news is at 9 o\'clock.',0],['News on TV is always boring.',1]],FO)),
  pg('Topic Test: Media and News (2)','Add up your marks from both pages.','Check the 5 Ws and checking news.',
   PA('Cat Saves Kittens. On Friday night, a brave cat carried her four kittens out of a burning shed in Multan. Firefighters came quickly. Everyone was safe.'),
   F('3. Answer the 5 Ws. (5 marks)',['Who? {{a brave cat}}','What did she do? {{carried her kittens out}}','Where? {{in Multan}}','When? {{on Friday night}}','Why? {{the shed was on fire}}'],1),
   CH('4. True or false? Circle. (2 marks)',[['We should check news in trusted places.',0],['Radio is broadcast media.',0]],TF),
   WR('5. Write a headline for this story. (2 marks)',[L]),
   HOW),
  pg('Word Mat: Media and News','Keep this mat on the table. Read the words together.','Know the key words about media and news.',
   CN(['newspaper','radio','television','laptop'],'<b>print</b>: newspapers, magazines · <b>broadcast</b>: radio, TV · <b>digital</b>: websites, apps, social media','Kinds of media'),
   CN(['check-mark-button','thinking-face'],'<b>fact</b>: true, can be checked · <b>opinion</b>: what someone thinks or feels (best, worst, I think)','Fact or opinion'),
   CN(['rolled-up-newspaper','magnifying-glass-tilted-left'],'Who? What? Where? When? Why? · Check news in two trusted places before you share it.','The 5 Ws'),
   NO('<b>Radio Pakistan</b>: 1947 · <b>PTV</b>: 1964 · An <b>advert</b> tries to sell you something. A <b>reporter</b> finds and writes the news.'),
   BK(['media','news','headline','reporter','fact','opinion','advert','print','broadcast','digital']),
   DR('Draw the front page of your own newspaper.',80))]);

 /* ---- Topic 8: Climate change ---- */
 mo(22,'What Is It?',
  CN(['sun','factory','automobile','thermometer'],'<b>Weather</b> is what the sky is like today. <b>Climate</b> is the usual weather of a place over many years. When we burn <b>coal, oil and gas</b> in cars, factories and power stations, gases like <b>carbon dioxide</b> go into the air. They trap heat like a blanket, so the Earth is getting <b>warmer</b>. This is <b>climate change</b>.','Weather and climate'),
  CH('B. Weather or climate? Circle.',[['It is raining in Lahore today.',0],['Jacobabad is usually very hot in summer.',1],['It is windy this morning.',0],['The north of Pakistan has cold winters every year.',1]],['weather','climate']));
 mo(23,'Helping the Planet',
  CN(['snow-capped-mountain','water-wave','hot-face'],'Climate change affects <b>Pakistan</b> a lot. Pakistan has <b>thousands of glaciers</b> in the north. As they melt faster, rivers can flood. In <b>2022</b>, huge floods covered about <b>one third</b> of Pakistan. Summers bring more <b>heatwaves</b>. Pakistan makes less than <b>1%</b> of the world\'s heat-trapping gases, but it is one of the countries most affected.','Climate change in Pakistan'),
  CP('B. Does it help or harm the planet? Circle.',[['bicycle','riding a bike to the shop',0],['light-bulb','leaving lights on all day',1],['seedling','planting a tree',0],['fire','burning plastic rubbish',1],['recycling-symbol','recycling paper',0],['sun','using solar panels',0]],HH));
 mo(24,'My Promise',
  CN(['sun','wind-face','droplet'],'<b>Clean energy</b> does not make heat-trapping gases. <b>Solar</b> power comes from the sun. <b>Wind</b> power comes from wind farms, like those at Jhimpir in Sindh. <b>Hydro</b> power comes from flowing water at dams, like <b>Tarbela Dam</b>. We can also <b>save energy</b>: switch off fans and lights, walk short distances and plant trees.','Clean energy'),
  MA('B. Match the clean energy to where it comes from.',['solar power','wind power','hydro power'],['the sun','the wind','flowing water at a dam']),
  WP('C. Solve.',['Our class planted 6 rows of 5 trees. We planted {{30}} trees.','A fan was left on for 8 hours. We cut it to 3 hours. We saved {{5}} hours.']));
 addPages(S,'Climate change',[
  pg('Climate Change Warm-up ★','Start here if this topic is new. Talk about how hot last summer was and how we keep cool.','Say what climate change is and one way to help.',
   CN(['sun','thermometer','deciduous-tree'],'The Earth is getting <b>warmer</b>. This is <b>climate change</b>. It brings more <b>heatwaves</b> and <b>floods</b>. We can help by <b>planting trees</b> and <b>saving energy</b>.','Climate change'),
   CP('A. Does it help the planet? Circle yes or no.',[['seedling','planting a tree',0],['person-walking','walking to a near shop',0],['light-bulb','switching off lights',0],['wastebasket','throwing litter in a river',1],['fire','burning rubbish',1],['potable-water','turning off the tap',0]],YN),
   BK(['warmer','trees','floods','sun']),
   F('B. Use the words in the box.',['The Earth is getting {{warmer}}.','Climate change can bring heavy {{floods}}.','Solar power comes from the {{sun}}.','We can plant {{trees}} for shade and clean air.'],1)),
  pg('Climate Change Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain causes and effects of climate change and clean energy.',
   CH('A. True or false? Circle.',[['Burning coal, oil and gas adds heat-trapping gases to the air.',0],['Weather and climate mean exactly the same thing.',1],['Tarbela Dam makes hydro power.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "One child cannot do anything to help the planet."',1],['Sana says: "Trees take in carbon dioxide, so planting trees helps."',0]],YN),
   SO('C. Cause or effect of climate change?',['cause','effect'],['burning fuel in cars','melting glaciers','cutting down forests','more heatwaves','smoke from factories','big floods'],[0,1,0,1,0,1]),
   WR('D. Pakistan makes very little of the world\'s heat-trapping gases but is badly affected. Is that fair? Why?',[L])),
  pg('Topic Test: Climate Change (1)','A grown-up reads the instructions and marks the test out of 20.','Check what climate change is and its effects.',
   SC(20,10,16),
   BK(['climate','carbon dioxide','glaciers','2022','heatwave']),
   F('1. Use the words in the box. (5 marks)',['The usual weather of a place over many years is its {{climate}}.','Burning fuel puts {{carbon dioxide}} into the air.','In the north of Pakistan, {{glaciers}} are melting faster.','Huge floods covered much of Pakistan in {{2022}}.','A long spell of very hot days is a {{heatwave}}.'],1),
   CH('2. Helps or harms? Circle. (5 marks)',[['planting trees',0],['leaving the fan on in an empty room',1],['walking to school',0],['burning plastic',1],['recycling',0]],HH)),
  pg('Topic Test: Climate Change (2)','Add up your marks from both pages.','Check clean energy and actions that help.',
   MA('3. Match. (4 marks)',['solar','wind','hydro','weather'],['power from the sun','power from moving air','power from flowing water','what the sky is like today']),
   CH('4. True or false? Circle. (3 marks)',[['Clean energy makes lots of smoke.',1],['Jhimpir in Sindh has wind farms.',0],['Saving energy helps the planet.',0]],TF),
   WP('5. Solve. (3 marks)',['A school plants 25 trees each month. In 4 months it plants {{100}} trees.','Last summer had 12 heatwave days. This summer had 17. That is {{5}} more.','A family uses 9 bulbs. They switch off 4. {{5}} are still on.']),
   HOW),
  pg('Word Mat: Climate Change','Keep this mat on the table. Read the words together.','Know the key words and facts about climate change.',
   CN(['factory','automobile','fire'],'burning coal, oil and gas · cutting down forests · smoke from factories and cars','Causes'),
   CN(['hot-face','water-wave','snow-capped-mountain'],'hotter summers and heatwaves · melting glaciers · floods · less water in some places','Effects in Pakistan'),
   CN(['sun','wind-face','droplet'],'<b>solar</b> (sun) · <b>wind</b> (Jhimpir wind farms) · <b>hydro</b> (Tarbela Dam)','Clean energy'),
   NO('<b>Weather</b>: today. <b>Climate</b>: over many years. <b>2022</b>: huge floods in Pakistan. <b>We can help</b>: plant trees, save water and energy, walk, recycle.'),
   BK(['climate','weather','climate change','carbon dioxide','glacier','flood','heatwave','solar','renewable','recycle']),
   DR('Draw a green city with clean energy.',80))]);
});

/* D91: Grade 3 Social Studies topics 9 to 12. Old pages p25 to p50 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const RS=['respectful','not respectful'],NW=['need','want'],PR=['Punjab','Sindh','KP','Balochistan'];

 /* ---- Topic 9: Respect and tolerance ---- */
 mo(25,'Respect',
  CN(['handshake','busts-in-silhouette','ear'],'<b>Respect</b> means treating other people the way we would like to be treated. <b>Tolerance</b> means accepting that other people may have a different <b>faith</b>, <b>language</b>, <b>dress</b>, <b>food</b> or <b>opinion</b>, and still being kind to them. We can <b>disagree politely</b> without being rude.','Respect and tolerance'),
  CP('B. Is it respectful? Circle.',[['ear','listening to a classmate',0],['crying-face','making fun of clothes',1],['waving-hand','greeting a neighbour',0],['pouting-face','leaving someone out',1]],RS));
 mo(26,'Many Faiths',
  CN(['mosque','church','hindu-temple','triangular-flag'],'Most people in Pakistan are <b>Muslims</b>. Pakistan is also home to <b>Christians</b>, <b>Hindus</b>, <b>Sikhs</b> and people of other faiths. The <b>white</b> part of our flag stands for these <b>minorities</b>. The constitution says everyone is <b>equal</b> and free to follow their faith. <b>11 August</b> is National Minorities Day in Pakistan.','People of many faiths'),
  BK(['white','equal','Kartarpur','Katas Raj','11 August']),
  F('B. Use the words in the box.',['The {{white}} part of our flag stands for minorities.','The constitution says all citizens are {{equal}}.','The {{Katas Raj}} temples are near Chakwal in Punjab.','Sikh visitors come to the gurdwara at {{Kartarpur}} in Narowal.','National Minorities Day is on {{11 August}}.'],1)
  );
 mo(27,'Same and Different',
  CN(['child','girl','boy','red-heart'],'We are all <b>different</b> in some ways: we may speak <b>Urdu, Punjabi, Sindhi, Pashto, Balochi, Saraiki</b> or another language at home, wear different clothes and eat different food. We are also the <b>same</b> in many ways: we all need <b>love</b>, <b>friends</b>, <b>food</b> and <b>school</b>, and we are all <b>Pakistanis</b>. Differences make our country colourful.','Same and different'),
  SO('B. Sort the ideas.',['same for everyone','can be different'],['needing food and water','home language','favourite colour','needing to feel safe','faith','needing friends'],[0,1,1,0,1,0]),
  CH('C. What would you do? Circle.',[['A new boy speaks only a little Urdu.',['help him learn words','laugh at him'],0]]));
 addPages(S,'Respect and tolerance',[
  pg('Respect Warm-up ★','Start here if this topic is new. Talk about friends who are different from you.','Say what respect means and show it in small ways.',
   CN(['handshake','smiling-face-with-smiling-eyes'],'<b>Respect</b> means being <b>kind</b> and <b>fair</b> to everyone. We <b>listen</b>, we <b>share</b> and we do not <b>laugh at</b> people who are different.','Respect'),
   CP('A. Kind or unkind? Circle.',[['ear','listening',0],['handshake','sharing',0],['crying-face','name-calling',1],['waving-hand','saying salam',0],['pouting-face','leaving someone out',1],['hugging-face','helping a new child',0]],['kind','unkind']),
   BK(['listen','share','different','kind']),
   F('B. Use the words in the box.',['When someone speaks, I {{listen}}.','I {{share}} my colours with my friends.','My friends can be {{different}} from me.','I am {{kind}} to everyone.'],1),
   DR('C. Draw yourself being kind to someone.',60)),
  pg('Respect Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain tolerance and solve problems about respect.',
   CH('A. True or false? Circle.',[['Tolerance means everyone must think the same.',1],['We can disagree with someone and still respect them.',0],['The white in our flag stands for minorities.',0],['Making fun of an accent is just a joke, so it is fine.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "She is from another province, so she cannot be my friend."',1],['Hira says: "I can learn a few words of my friend\'s language."',0],['Bilal says: "If I do not agree, I should stay quiet and walk away angry."',1]],YN),
   MA('C. Match the problem to a respectful answer.',['someone is left out at break','two friends disagree','a new child is shy','someone is teased'],['invite them to play','talk it out calmly','show them around','tell a teacher and stand by them']),
   WR('D. Why is it good for a country to have many languages and faiths?',[L])),
  pg('Topic Test: Respect and Tolerance (1)','A grown-up reads the instructions and marks the test out of 20.','Check what respect and tolerance mean.',
   SC(20,10,16),
   CH('1. Respectful or not? Circle. (6 marks)',[['waiting for your turn',0],['laughing at someone\'s clothes',1],['learning about a friend\'s festival',0],['name-calling',1],['helping a new student',0],['breaking a friend\'s toy on purpose',1]],RS),
   BK(['tolerance','minorities','equal','Urdu','listen']),
   F('2. Use the words in the box. (5 marks)',['Accepting people who are different is called {{tolerance}}.','The white in our flag stands for {{minorities}}.','The constitution says all citizens are {{equal}}.','The national language of Pakistan is {{Urdu}}.','When others speak, we {{listen}}.'],1)),
  pg('Topic Test: Respect and Tolerance (2)','Add up your marks from both pages.','Check places of worship and showing respect.',
   MA('3. Match the place of worship to the faith. (4 marks)',['mosque','church','temple','gurdwara'],['Muslims','Christians','Hindus','Sikhs']),
   CH('4. What should you do? Circle. (3 marks)',[['A friend has a different festival.',['wish them a happy festival','ignore them'],0],['Someone is bullied for their accent.',['tell a teacher','join in'],0],['You disagree with a friend.',['explain politely','call them names'],0]]),
   WR('5. Write one way you are the same as a friend and one way you are different. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Respect and Tolerance','Keep this mat on the table. Read the words together.','Know the key words and facts about respect and tolerance.',
   CN(['handshake','ear'],'<b>respect</b>: treat others as you want to be treated · <b>tolerance</b>: accept people who are different and stay kind','Big words'),
   CN(['mosque','church','hindu-temple'],'Muslims: mosque · Christians: church · Hindus: temple (mandir) · Sikhs: gurdwara','Places of worship'),
   CN(['speaking-head','busts-in-silhouette'],'Urdu (national language) · Punjabi · Sindhi · Pashto · Balochi · Saraiki · Brahui · Shina and more','Languages of Pakistan'),
   NO('<b>White in the flag</b>: minorities. <b>11 August</b>: National Minorities Day. <b>Katas Raj</b> (Chakwal) and <b>Kartarpur</b> (Narowal) are famous places of worship in Punjab.'),
   BK(['respect','tolerance','faith','minority','equal','culture','language','disagree politely','include','kind']),
   DR('Draw children of many backgrounds holding hands.',80))]);

 /* ---- Topic 10: Saving and banks ---- */
 mo(28,'Why Save?',
  CN(['money-bag','calendar','bicycle'],'<b>Saving</b> means keeping some money now to use <b>later</b>. We save for something we want, like a bicycle, or for an <b>emergency</b>. Good rule: <b>save some first</b>, then spend. A <b>need</b> is something we must have (food, clothes, school books). A <b>want</b> is nice to have (toys, sweets).','Why save?'),
  CP('B. Need or want? Circle.',[['bread','bread',0],['video-game','a video game',1],['books','school books',0],['candy','sweets',1],['t-shirt','a school shirt',0],['kite','a new kite',1]],NW),
  WP('C. Solve.',['Sana saves Rs 20 every week. In 6 weeks she has Rs {{120}}.']));
 mo(29,'Bank Words',
  CN(['bank','credit-card','locked'],'A <b>bank</b> keeps people\'s money <b>safe</b>. You open an <b>account</b> and <b>deposit</b> (put in) money. Later you <b>withdraw</b> (take out) money at the counter or from an <b>ATM</b> with a card. Keep your card\'s <b>PIN</b> a secret. Pakistan\'s main bank is the <b>State Bank of Pakistan</b>. It makes our notes and coins and was opened by Quaid-e-Azam on <b>1 July 1948</b>.','What banks do'),
  BK(['ATM','PIN','State Bank of Pakistan','cheque','balance']),
  F('B. Use the words in the box.',['A machine that gives out cash is an {{ATM}}.','The secret number for a bank card is a {{PIN}}.','The {{State Bank of Pakistan}} makes our notes and coins.','A written note telling a bank to pay someone is a {{cheque}}.','The money left in your account is your {{balance}}.'],1)
  );
 mo(30,'Savings Plan',
  CN(['spiral-calendar','money-bag','check-mark-button'],'A <b>savings plan</b> has three steps. <b>1. Goal</b>: what do I want and how much does it cost? <b>2. Amount</b>: how much can I save each week? <b>3. Time</b>: how many weeks will it take? Example: a book costs Rs 300. I save Rs 50 a week. 300 ÷ 50 = <b>6 weeks</b>.','Make a plan'),
  WP('B. Work out how long it takes.',['A bat costs Rs 400. Save Rs 100 a week. It takes {{4}} weeks.','Colours cost Rs 240. Save Rs 40 a week. It takes {{6}} weeks.','A bag costs Rs 900. Save Rs 150 a week. It takes {{6}} weeks.']),
  F('C. Week 1: Rs 50. Week 2: Rs 100. Add Rs 50 each week.',['Week 3: Rs {{150}}','Week 4: Rs {{200}}','Week 5: Rs {{250}}','Week 6: Rs {{300}}'],2)
  );
 addPages(S,'Saving and banks',[
  pg('Saving Warm-up ★','Start here if this topic is new. Count some coins and notes together.','Say what saving is and know Pakistani notes and coins.',
   CN(['coin','money-bag','bank'],'<b>Saving</b> means keeping money for <b>later</b>. We can save in a money box or in a <b>bank</b>. Pakistani coins: Rs 1, 2, 5 and 10. Notes: Rs 10, 20, 50, 100, 500, 1000 and 5000.','Saving'),
   CP('A. Need or want? Circle.',[['potable-water','clean water',0],['candy','a lollipop',1],['house','a home',0],['teddy-bear','a new teddy',1],['bread','food',0],['balloon','a balloon',1]],NW),
   BK(['save','bank','spend','coins']),
   F('B. Use the words in the box.',['When I keep money for later, I {{save}}.','A {{bank}} keeps money safe.','When I buy something, I {{spend}} money.','Rs 1, 2, 5 and 10 are {{coins}}.'],1)),
  pg('Saving Challenge ★★★','Read each question on your own first. A grown-up can help.','Plan savings and explain how banks help.',
   CH('A. True or false? Circle.',[['The State Bank of Pakistan makes our notes and coins.',0],['You should tell your friends your PIN.',1],['Withdraw means put money in.',1],['Saving a little each week adds up.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "I save Rs 30 a week, so in 5 weeks I have Rs 150."',0],['Hira says: "A want is something I must have to live."',1]],YN),
   WP('C. Solve.',['Zain has Rs 500. He spends Rs 175 on a book. He has Rs {{325}} left.','Sana wants a Rs 1000 watch. She has Rs 400 and saves Rs 100 a week. It takes {{6}} weeks.','A bank account has Rs 2000. Rs 750 is withdrawn. The balance is Rs {{1250}}.']),
   WR('D. You get Rs 1000 as Eidi. How much will you save, spend and share?',['Save Rs ____ · Spend Rs ____ · Share Rs ____'])),
  pg('Topic Test: Saving and Banks (1)','A grown-up reads the instructions and marks the test out of 20.','Check saving, needs and wants, and bank words.',
   SC(20,10,16),
   CH('1. Need or want? Circle. (6 marks)',[['medicine',0],['a toy car',1],['school uniform',0],['chips',1],['clean water',0],['a new phone game',1]],NW),
   MA('2. Match the word to its meaning. (5 marks)',['deposit','withdraw','account','ATM','PIN'],['put money in','take money out','your record at the bank','machine that gives cash','secret card number'])),
  pg('Topic Test: Saving and Banks (2)','Add up your marks from both pages.','Check savings plans and money problems.',
   CH('3. True or false? Circle. (3 marks)',[['Banks keep money safe.',0],['The State Bank of Pakistan opened in 1948.',0],['It is wise to spend all your money at once.',1]],TF),
   WP('4. Solve. (4 marks)',['Save Rs 25 a week. In 4 weeks you have Rs {{100}}.','A game costs Rs 600. Save Rs 100 a week. It takes {{6}} weeks.','You have Rs 350 and spend Rs 120. You have Rs {{230}} left.','Ali saves Rs 80. Hira saves Rs 65. Together they save Rs {{145}}.']),
   WR('5. Write your own savings plan. (2 marks)',['I want ____________ that costs Rs ______. I will save Rs ______ a week for ______ weeks.']),
   HOW),
  pg('Word Mat: Saving and Banks','Keep this mat on the table. Read the words together.','Know the key words and facts about saving and banks.',
   CN(['coin','money-bag'],'Coins: Rs 1 · 2 · 5 · 10 &nbsp; Notes: Rs 10 · 20 · 50 · 100 · 500 · 1000 · 5000','Pakistani money'),
   CN(['bank','credit-card','locked'],'<b>deposit</b>: put in · <b>withdraw</b>: take out · <b>balance</b>: money left · <b>ATM</b>: cash machine · <b>PIN</b>: secret number, never share it','At the bank'),
   CN(['spiral-calendar','check-mark-button'],'1. Goal and price · 2. Save each week · 3. Price ÷ weekly saving = number of weeks','Savings plan'),
   NO('<b>Need</b>: must have (food, water, home, school). <b>Want</b>: nice to have (toys, sweets). <b>State Bank of Pakistan</b>: opened 1 July 1948, makes our money. Save first, then spend.'),
   BK(['save','spend','need','want','bank','account','deposit','withdraw','balance','budget']),
   DR('Draw your savings goal and a money box.',80))]);

 /* ---- Topic 11: Provinces and their capitals ---- */
 mo(31,"Pakistan's Provinces",
  F('B. Complete the fact file.',['Sindh: capital {{Karachi}}, language Sindhi','Khyber Pakhtunkhwa: capital Peshawar, language {{Pashto}}','Balochistan: capital {{Quetta}}, language Balochi'],1),
  CN(['classical-building','busts-in-silhouette'],'Each province has its own <b>Provincial Assembly</b>, which makes laws for that province, and a <b>Chief Minister</b>, who leads the provincial government. The <b>federal</b> government in <b>Islamabad</b> looks after the whole country.','How provinces are run'),
  F('C. Fill in the blanks.',['Each province has a Provincial {{Assembly}}.','The provincial government is led by the Chief {{Minister}}.'],1));
 mo(32,'Match the Capital',
  MA('B. Match the place to its capital.',['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','Gilgit-Baltistan','Azad Jammu and Kashmir'],['Lahore','Karachi','Peshawar','Quetta','Gilgit','Muzaffarabad']),
  CH('C. Capital or not? Circle.',[['Karachi is the capital of Sindh.',0],['Multan is the capital of Punjab.',1],['Quetta is the capital of Balochistan.',0]],TF));
 mo(33,'Find It on the Map',
  CH('B. Use the map. Circle the answer.',[['Which is further north?',['Gilgit-Baltistan','Karachi'],0],['Which is by the sea?',['Gwadar','Islamabad'],0]]));
 mo(34,'Punjab',
  CN(['water-wave','sheaf-of-rice','classical-building'],'The five rivers of Punjab are the <b>Jhelum</b>, <b>Chenab</b>, <b>Ravi</b>, <b>Sutlej</b> and <b>Beas</b>. Lahore stands on the Ravi. Other big cities are <b>Faisalabad</b>, <b>Rawalpindi</b>, <b>Multan</b> and <b>Gujranwala</b>. Punjab is called the <b>food basket</b> of Pakistan. Favourite foods include <b>saag</b> with <b>makki ki roti</b> and <b>lassi</b>.','More about Punjab'),
  CH('B. True or false? Circle.',[['Lahore stands on the Ravi river.',0],['Punjab grows a lot of wheat.',0],['Multan is in Punjab.',0],['Punjab has no rivers.',1]],TF));
 mo(35,'Sindh',
  CN(['desert','sheaf-of-rice','t-shirt'],'Other cities in Sindh are <b>Hyderabad</b>, <b>Sukkur</b> and <b>Larkana</b>. The <b>Thar</b> desert is in the south east. Many people speak <b>Sindhi</b>. Sindhis are known for the <b>ajrak</b> (a block-printed shawl) and the <b>Sindhi topi</b>. The great poet <b>Shah Abdul Latif Bhittai</b> lived in Sindh.','More about Sindh'),
  CH('B. True or false? Circle.',[['Hyderabad is a city in Sindh.',0],['The ajrak is a famous Sindhi shawl.',0],['The Thar desert is in Gilgit-Baltistan.',1],['Mohenjo-daro is a modern city.',1]],TF));
 mo(36,'Khyber Pakhtunkhwa',
  CN(['mountain','water-wave','meat-on-bone'],'Other cities in KP are <b>Abbottabad</b>, <b>Mardan</b> and <b>Mingora</b> in Swat. The <b>Tarbela Dam</b> on the Indus is in this province. Peshawar is famous for the <b>Qissa Khwani Bazaar</b>, <b>chapli kebab</b> and green tea called <b>qahwa</b>.','More about KP'),
  BK(['Tarbela','Abbottabad','chapli kebab','Khyber Pass']),
  F('B. Use the words in the box.',['The {{Tarbela}} Dam is in Khyber Pakhtunkhwa.','{{Abbottabad}} is a hill city in KP.','A famous Peshawar food is {{chapli kebab}}.','The {{Khyber Pass}} links Pakistan and Afghanistan.'],1));
 mo(37,'Balochistan',
  CN(['camel','gem-stone','fire'],'Balochistan covers almost <b>half</b> the land of Pakistan. Natural gas was found at <b>Sui</b> in Balochistan in <b>1952</b>. <b>Ziarat</b> has old juniper forests and the Quaid-e-Azam Residency. Quetta is called the <b>fruit garden</b> of Pakistan for its apples, grapes and dates. People speak <b>Balochi</b>, <b>Brahui</b> and <b>Pashto</b>. <b>Sajji</b> is a famous food.','More about Balochistan'),
  F('B. Fill in the blanks.',['Natural gas was found at {{Sui}} in 1952.','{{Ziarat}} has juniper forests.','Quetta is called the fruit {{garden}} of Pakistan.'],1));
 mo(38,'Who Am I?',
  CN(['world-map','thinking-face'],'Read each clue carefully. Think about the <b>capital</b>, the <b>place</b> (north, south, east or west), the <b>famous places</b> and the <b>language</b>.','Clue detective'),
  F('B. Who am I? Write the place.',['I am the capital of the whole country. {{Islamabad}}','I have K2, the second highest mountain in the world. {{Gilgit-Baltistan}}','My capital is Muzaffarabad. {{Azad Jammu and Kashmir}}','I am the biggest city in Pakistan. {{Karachi}}','I have the port of Gwadar. {{Balochistan}}','I have the Lahore Fort. {{Punjab}}'],1),
  WR('C. Write your own Who Am I? clue for a city.',[L]));
 mo(39,'Travel Maths',
  CN(['bus','train','straight-ruler'],'To find the <b>total distance</b>, add the parts of the journey. A <b>return trip</b> means there and back, so double it. To find the <b>difference</b>, take away the shorter from the longer.','Travel maths tips'),
  WP('B. Solve.',['Lahore to Multan is about 340 km. Multan to Karachi is about 880 km. Lahore to Karachi through Multan is about {{1220}} km.','A coach goes 60 km each hour. In 5 hours it goes {{300}} km.','A train ticket costs Rs 1,500. A family of 4 pays Rs {{6000}}.']));
 mo(40,'My Province',
  CN(['house','round-pushpin','red-heart'],'Every province is different, but all of us are <b>Pakistanis</b>. Each province gives something special to the country: Punjab its <b>wheat</b>, Sindh its <b>port</b>, Khyber Pakhtunkhwa its <b>dams</b> and <b>valleys</b>, Balochistan its <b>gas</b> and <b>minerals</b>.','Together we are Pakistan'),
  WP('B. Solve.',['Our province has 3 places I want to visit. My friend\'s has 4. That is {{7}} places in all.']));
 addPages(S,'Provinces and their capitals',[
  pg('Provinces Warm-up ★','Start here if this topic is new. Look at a map of Pakistan together.','Name the four provinces and their capitals.',
   CN(['world-map','round-pushpin'],'Pakistan has <b>four provinces</b>. Each has a <b>capital</b> city. <b>Punjab</b>: Lahore · <b>Sindh</b>: Karachi · <b>Khyber Pakhtunkhwa</b>: Peshawar · <b>Balochistan</b>: Quetta. The capital of Pakistan is <b>Islamabad</b>.','Provinces'),
   BK(['Lahore','Karachi','Peshawar','Quetta']),
   F('A. Use the words in the box.',['The capital of Punjab is {{Lahore}}.','The capital of Sindh is {{Karachi}}.','The capital of KP is {{Peshawar}}.','The capital of Balochistan is {{Quetta}}.'],1),
   CP('B. Which province? Circle.',[['ship','Karachi port',1],['sheaf-of-rice','five rivers and wheat',0],['mountain','the Khyber Pass',2],['gem-stone','Gwadar port and gas',3]],PR)),
  pg('Provinces Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about provinces, capitals and the map.',
   CH('A. True or false? Circle.',[['Karachi was Pakistan\'s first capital.',0],['Balochistan has the most people.',1],['Punjab has the most people.',0],['Gilgit-Baltistan is in the south.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "Peshawar is the capital of Pakistan."',1],['Sana says: "Quetta is in the west of Pakistan."',0],['Bilal says: "Gwadar and Karachi are both on the coast."',0]],YN),
   SO('C. Sort the cities into provinces.',PR,['Multan','Hyderabad','Mardan','Gwadar','Faisalabad','Sukkur','Abbottabad','Ziarat'],[0,1,2,3,0,1,2,3]),
   WP('D. Solve.',['Islamabad to Peshawar is about 190 km and Peshawar to Quetta is about 820 km. Islamabad to Quetta through Peshawar is about {{1010}} km.'])),
  pg('Topic Test: Provinces (1)','A grown-up reads the instructions and marks the test out of 20.','Check provinces and capitals.',
   SC(20,10,16),
   MA('1. Match the place to its capital. (6 marks)',['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','Gilgit-Baltistan','Pakistan'],['Lahore','Karachi','Peshawar','Quetta','Gilgit','Islamabad']),
   CH('2. Which province? Circle. (5 marks)',[['Mohenjo-daro',['Sindh','Punjab'],0],['Swat valley',['Khyber Pakhtunkhwa','Balochistan'],0],['Ziarat',['Balochistan','Sindh'],0],['Badshahi Mosque',['Punjab','Khyber Pakhtunkhwa'],0],['Thar desert',['Sindh','Punjab'],0]])),
  pg('Topic Test: Provinces (2)','Add up your marks from both pages.','Check facts about each province and travel maths.',
   BK(['north','five','biggest','Gwadar','Muzaffarabad']),
   F('3. Use the words in the box. (5 marks)',['Punjab means land of {{five}} rivers.','Balochistan is the {{biggest}} province by land.','{{Gwadar}} is a port in Balochistan.','Gilgit-Baltistan is in the far {{north}}.','The capital of Azad Jammu and Kashmir is {{Muzaffarabad}}.'],1),
   WP('4. Solve. (2 marks)',['Lahore to Islamabad is about 380 km. A return trip is about {{760}} km.','A bus leaves Karachi at 8 am and takes 3 hours to reach Hyderabad. It arrives at {{11}} am.']),
   WR('5. Write two facts about your own province. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Provinces and Capitals','Keep this mat on the table. Read the words together.','Know the provinces, capitals and key facts.',
   CN(['world-map','round-pushpin'],'<b>Punjab</b> · Lahore: five rivers, wheat, Lahore Fort<br><b>Sindh</b> · Karachi: Indus, port, Mohenjo-daro, ajrak<br><b>Khyber Pakhtunkhwa</b> · Peshawar: Khyber Pass, Swat, Tarbela Dam<br><b>Balochistan</b> · Quetta: biggest by land, Gwadar, Sui gas','Provinces at a glance'),
   NO('<b>Islamabad</b>: capital of Pakistan · <b>Gilgit-Baltistan</b>: Gilgit (K2 is here) · <b>Azad Jammu and Kashmir</b>: Muzaffarabad. <b>Karachi</b> was the first capital. Each province has a <b>Provincial Assembly</b> and a <b>Chief Minister</b>.'),
   {t:'map',rows:['round-pushpin:Peshawar|round-pushpin:Islamabad|snow-capped-mountain:Gilgit','round-pushpin:Quetta|sheaf-of-rice:Punjab|round-pushpin:Lahore','ship:Gwadar|round-pushpin:Karachi|desert:Thar']},
   BK(['province','capital','federal','Provincial Assembly','Chief Minister','north','south','east','west','border']))]);

 /* ---- Topic 12: Our constitution ---- */
 mo(41,'What Is a Constitution?',
  CN(['scroll','books','balance-scale'],'Pakistan\'s constitution has <b>280 articles</b> (rules) in many parts. It says Pakistan is a <b>federation</b>: the country is made up of provinces that work together. It names <b>Islamabad</b> as the capital and <b>Urdu</b> as the national language. It is the <b>highest law</b>: no other law may go against it.','More about the constitution'),
  CH('B. Circle the right answer.',[['The rules in the constitution are called ...',['articles','chapters of a story'],0],['The national language is ...',['Urdu','English'],0],['The highest law of Pakistan is ...',['the constitution','a school rule'],0]])
  );
 mo(42,'Class Rules and Country Rules',
  CN(['school','classical-building','memo'],'Class rules help a class run <b>fairly</b> and <b>safely</b>. The constitution does the same for the whole <b>country</b>. Both say what people <b>may</b> do, what they <b>must</b> do, and what happens when there is a <b>disagreement</b>. Both work best when everyone <b>agrees</b> to them.','Rules everywhere'),
  CH('B. Is this rule fair? Circle yes or no.',[['Everyone takes turns on the swings.',0],['Only tall children can use the library.',1],['Everyone is equal before the law.',0],['Only some children may speak in class.',1]],YN)
  );
 mo(43,"Pakistan's Constitutions",
  CY('B. Put the story in order.',[['triangular-flag','1947: Pakistan is born'],['page-with-curl','1956: first constitution'],['scroll','1962: second constitution'],['classical-building','1973: today\'s constitution']]),
  WP('C. Solve.',['From 1962 to 1973 was {{11}} years.']));
 mo(44,'Who Does What?',
  CN(['classical-building','office-building','balance-scale'],'The government has <b>three branches</b>. The <b>legislature</b> (Parliament) <b>makes</b> laws. The <b>executive</b> (Prime Minister and ministers) <b>runs</b> the country using those laws. The <b>judiciary</b> (the courts) <b>checks</b> that laws are fair and followed.','Three branches'),
  SO('B. Which branch?',['makes laws','runs the country','courts'],['Parliament','the Prime Minister','a judge'],[0,1,2]));
 mo(45,'Our Parliament',
  CN(['ballot-box-with-ballot','busts-in-silhouette'],'The <b>National Assembly</b> has <b>336</b> seats. The <b>Senate</b> has <b>96</b>; senators serve <b>6 years</b>. A new law must be passed by <b>both houses</b> and then signed by the <b>President</b>.','How Parliament works'),
  CH('B. True or false? Circle.',[['The National Assembly has 336 seats.',0],['Senators serve for 6 years.',0],['A law needs only one person to agree.',1]],TF));
 mo(46,'Our Rights',
  CN(['school','balance-scale'],'<b>Article 25-A</b> of the constitution says the state must give <b>free and compulsory education</b> to every child aged <b>5 to 16</b>. Article 25 says all citizens are <b>equal</b>. These are called <b>fundamental rights</b>: the most basic rights, which no law may take away.','Fundamental rights'),
  CH('B. Which right is it? Circle.',[['Sana goes to school free of cost.',['education','vote'],0],['Ali writes a polite letter to the newspaper.',['speech','property'],0],['Ammi votes in the election.',['vote','movement'],0]]));
 mo(47,'Our Duties',
  MA('B. Match the right to the duty that goes with it.',['the right to education','the right to vote','freedom of speech','the right to use public parks'],['go to school and learn','vote carefully when you are 18','speak politely and truthfully','keep the park clean']),
  WR('C. Write one duty you can do now as a child.',[L]));
 mo(48,'Changing the Constitution',
  CN(['memo','raised-hand'],'Pakistan\'s constitution has been changed by many amendments. The <b>18th Amendment</b> in <b>2010</b> gave the provinces more powers and added the right to education (Article 25-A). Amendments must be agreed by two thirds of each house, so a change only happens when <b>most</b> members agree.','Amendments'),
  CH('B. True or false? Circle.',[['An amendment is a change to the constitution.',0],['The 18th Amendment gave provinces more powers.',0],['Half of the members are enough to change the constitution.',1]],TF));
 mo(49,'Constitution Maths',
  CN(['spiral-calendar','straight-ruler'],'To find how many <b>years</b> between two dates, take the earlier year from the later year. Example: 2026 − 1973 = <b>53</b>.','Counting years'),
  WP('B. Solve.',['The National Assembly has 336 seats and the Senate has 96. Together they have {{432}} seats.','Senators serve 6 years. Two terms is {{12}} years.','The 18th Amendment was in 2010. That was {{37}} years after 1973.']),
  F('C. Two thirds. Fill in.',['Two thirds of 9 = {{6}}','Two thirds of 12 = {{8}}','Two thirds of 60 = {{40}}'],3));
 mo(50,'Our Class Constitution',
  CH('B. Would this be a good class rule? Circle yes or no.',[['Everyone gets a turn to speak.',0],['Only the monitor can choose games.',1],['We look after class books.',0]],YN),
  WP('C. Solve.',['A class of 24 votes on a rule. Two thirds is {{16}}.']));
 addPages(S,'Our constitution',[
  pg('Constitution Warm-up ★','Start here if this topic is new. Talk about the rules in your home and class.','Say what a constitution is and name some rights.',
   CN(['scroll','balance-scale'],'A <b>constitution</b> is the <b>big rule book</b> of a country. Pakistan\'s constitution is from <b>1973</b>. It gives us <b>rights</b> and asks us to do our <b>duties</b>.','Constitution'),
   CP('A. Is it a right we have? Circle yes or no.',[['school','to go to school',0],['speech-balloon','to share our views politely',0],['wastebasket','to throw litter anywhere',1],['balance-scale','to be treated equally',0],['person-walking','to travel in Pakistan',0],['crying-face','to hurt others',1]],YN),
   BK(['1973','rights','duties','laws']),
   F('B. Use the words in the box.',['Our constitution is from {{1973}}.','The constitution gives us {{rights}}.','Citizens also have {{duties}}.','Parliament makes {{laws}}.'],1)),
  pg('Constitution Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about the constitution, rights and duties.',
   CH('A. True or false? Circle.',[['The President makes all the laws by himself.',1],['Courts check that laws are fair.',0],['Today\'s constitution came into force on 14 August 1973.',0],['A law can go against the constitution.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "Rights come with duties."',0],['Hira says: "Children aged 5 to 16 have the right to free school."',0],['Daniyal says: "I can vote when I am 12."',1]],YN),
   WP('C. Solve.',['A class of 21 votes on a new rule. Two thirds is {{14}}. 15 children agree, so the rule {{passes}}.','The Senate has 96 seats and the National Assembly has 336. The National Assembly has {{240}} more seats.']),
   WR('D. Why is it good that one group cannot make, run and judge the laws all by itself?',[L,L])),
  pg('Topic Test: Our Constitution (1)','A grown-up reads the instructions and marks the test out of 20.','Check what the constitution is and how government works.',
   SC(20,10,16),
   BK(['1973','amendment','Parliament','Islamabad','280']),
   F('1. Use the words in the box. (5 marks)',['Today\'s constitution was passed in {{1973}}.','A change to the constitution is an {{amendment}}.','{{Parliament}} makes laws.','Parliament meets in {{Islamabad}}.','The constitution has {{280}} articles.'],1),
   MA('2. Match. (5 marks)',['National Assembly','Senate','Prime Minister','Supreme Court','Election Commission'],['336 seats, chosen by voters','96 seats, same for each province','leads the government','the highest court','runs fair elections'])),
  pg('Topic Test: Our Constitution (2)','Add up your marks from both pages.','Check rights, duties and amendments.',
   SO('3. Right or duty? (6 marks)',['right','duty'],['free education','obey the law','freedom of speech','respect others\' rights','to vote at 18','keep public places clean'],[0,1,0,1,0,1]),
   WP('4. Solve. (2 marks)',['In 2026 the constitution is {{53}} years old.','Two thirds of 30 is {{20}}.']),
   WR('5. Write one right and the duty that goes with it. (2 marks)',['Right: ________________________________','Duty: _________________________________']),
   HOW),
  pg('Word Mat: Our Constitution','Keep this mat on the table. Read the words together.','Know the key words and facts about our constitution.',
   CN(['scroll','spiral-calendar'],'1956 first · 1962 second · <b>1973</b> today\'s: passed 10 April, in force 14 August · 280 articles · changed by <b>amendments</b> (two thirds of each house)','Our constitutions'),
   CN(['classical-building','office-building','balance-scale'],'<b>legislature</b>: Parliament makes laws (National Assembly 336, Senate 96) · <b>executive</b>: Prime Minister and ministers run the country · <b>judiciary</b>: courts check the laws · <b>President</b>: head of state','Who does what'),
   CN(['school','ballot-box-with-ballot','speech-balloon'],'education (5 to 16, Article 25-A) · equality · speech · vote at 18 · property · movement','Rights'),
   NO('<b>Duties</b>: be loyal to Pakistan, obey the law, respect others\' rights, look after public places, vote when you are 18.'),
   BK(['constitution','article','amendment','Parliament','National Assembly','Senate','right','duty','federation','citizen']),
   DR('Draw yourself doing a duty of a good citizen.',70))]);
});

/* D92: Grade 3 Social Studies topics 13 to 15. Old pages p51 to p80 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const PP=['public','private'],HH=['helps','harms'],SN=['safe','not safe'],RS=['respectful','not respectful'];

 /* ---- Topic 13: Taxes and public services ---- */
 mo(51,'What Are Public Services?',
  MA('B. Match the public service to what it does.',['police','fire brigade','rubbish collection','public library'],['keep people safe from crime','put out fires','keep streets clean','lend books for free']));
 mo(52,'What Are Taxes?',
  CN(['coin','classical-building','school'],'One family alone cannot build a <b>road</b>, a <b>hospital</b> or a <b>motorway</b>. When <b>millions</b> of people each pay a little tax, the money adds up and the government can build things for <b>everyone</b>. Paying tax honestly is a <b>duty</b> of every citizen who earns money.','Why do we pay taxes?'),
  CH('B. True or false? Circle.',[['Tax money helps pay for roads and schools.',0],['Paying tax is a duty of citizens who earn money.',0],['One family can pay for a whole hospital by itself.',1],['Tax money is only for the people who pay the most.',1]],TF));
 mo(53,'Where Does Tax Money Go?',
  CN(['office-building','classical-building','house'],'Tax money is spent at three levels. <b>Federal</b>: the army and motorways. <b>Provincial</b>: many schools and hospitals. <b>Local</b>: streets, drains, parks and rubbish collection.','Three levels'),
  WP('B. Solve.',['A town spends Rs 500 on a park and Rs 300 on streetlights. That is Rs {{800}} in all.','A city has Rs 1000 for repairs. It spends Rs 650. Rs {{350}} is left.']));
 mo(54,'Kinds of Tax',
  CH('B. Which kind of tax? Circle.',[['Abbu pays tax from his salary.',['income tax','property tax'],0],['Tax is added to the price of a new fridge.',['sales tax','income tax'],0],['Nani pays tax on her house.',['property tax','sales tax'],0],['A shopkeeper adds tax to a phone bill.',['sales tax','property tax'],0],['A doctor pays tax on what she earns.',['income tax','sales tax'],0]]));
 mo(55,'Public or Private?',
  CN(['hospital','money-bag','receipt'],'<b>Public</b> services are already paid for by <b>taxes</b>. At a <b>private</b> service we pay the owner <b>directly</b>, like school fees.','Who pays?'),
  CH('B. Public or private? Circle.',[['The motorway',0],['A family-owned bakery',1],['A government school',0],['A private hospital',1]],PP));
 mo(56,'Emergency Helpers',
  CN(['telephone','ambulance','police-car'],'Learn these numbers. <b>15</b>: Police. <b>1122</b>: Rescue (ambulance and fire). <b>16</b>: Fire brigade. <b>115</b>: Edhi ambulance. Rescue 1122 started in <b>Lahore</b> in <b>2004</b>.','Emergency numbers'),
  MA('B. Match the number to the service.',['15','1122','16','115'],['Police','Rescue (ambulance and fire)','Fire brigade','Edhi ambulance']));
 mo(57,'Looking After Public Things',
  CN(['national-park','bus','books'],'Public things like <b>parks</b>, <b>buses</b>, <b>libraries</b>, <b>benches</b> and <b>taps</b> belong to <b>all of us</b>. Fixing broken things uses tax money that could build new schools.','Ours to look after'),
  SO('B. Sort the actions.',HH,['turning off a dripping public tap','scratching names on a bench','picking up litter in the park','pulling up flowers in a park'],[0,1,0,1]));
 mo(58,'Who Decides?',
  CN(['spiral-calendar','classical-building','memo'],'Pakistan\'s money year starts on <b>1 July</b>. Each <b>June</b>, the <b>Finance Minister</b> presents the <b>federal budget</b> in the <b>National Assembly</b>. Members talk about it and then <b>vote</b>. Each province makes its own budget in its <b>Provincial Assembly</b> too.','How the budget is made'),
  CH('B. True or false? Circle.',[['The federal budget is presented in June.',0],['The money year starts on 1 January.',1],['Provinces make their own budgets too.',0]],TF));
 mo(59,'Tax Maths',
  CN(['receipt','coin'],'<b>Adding tax</b>: price + tax = what you pay. Example: a book costs Rs 200 and the tax is Rs 20. You pay 200 + 20 = <b>Rs 220</b>. <b>Sharing money</b>: divide the total by the number of places. Rs 600 for 3 schools = 600 ÷ 3 = <b>Rs 200</b> each.','Tax maths tips'),
  F('B. Add the tax. Find what you pay.',['Rs 100 + tax Rs 10 = Rs {{110}}','Rs 250 + tax Rs 25 = Rs {{275}}','Rs 400 + tax Rs 40 = Rs {{440}}','Rs 1000 + tax Rs 100 = Rs {{1100}}'],2),
  WP('C. Solve.',['A town has Rs 1200 to share between 4 parks. Each park gets Rs {{300}}.']));
 mo(60,'If I Spent the Taxes',
  CN(['balance-scale','thinking-face'],'A good budget thinks about what people <b>need most</b>. Ask: Is it <b>safe</b>? Does it help <b>many people</b>? Does it help people who have <b>the least</b>? Will it <b>last</b> a long time?','Good budget questions'),
  CH('B. Which should come first? Circle.',[['a broken bridge or a new fountain',['the bridge','the fountain'],0],['clean water or a statue',['clean water','a statue'],0]]));
 addPages(S,'Taxes and public services',[
  pg('Taxes Warm-up ★','Start here if this topic is new. Walk around your street and spot public services.','Say what public services and taxes are.',
   CN(['classical-building','coin','school'],'<b>Public services</b> are things the government gives to <b>everyone</b>, like roads, government schools, hospitals, the police and parks. People pay <b>taxes</b> to the government, and that money pays for public services.','Public services and taxes'),
   CP('A. Is it a public service? Circle yes or no.',[['school','a government school',0],['police-car','the police',0],['pizza','a pizza shop',1],['national-park','a public park',0],['fire-engine','the fire brigade',0],['shopping-bags','a toy shop',1]],YN),
   BK(['taxes','roads','police','everyone']),
   F('B. Use the words in the box.',['People pay {{taxes}} to the government.','Tax money builds {{roads}}.','The {{police}} keep us safe.','Public services are for {{everyone}}.'],1)),
  pg('Taxes Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about taxes, budgets and public services.',
   CH('A. True or false? Circle.',[['Public services are free because nobody pays for them.',1],['Sales tax is added to the price of things we buy.',0],['If people break public things, less money is left for new schools.',0],['The federal budget is voted on in the National Assembly.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "Rescue 1122 is a private company you must pay first."',1],['Sana says: "Taxes pay for government hospitals."',0],['Bilal says: "A private school is paid for only by taxes."',1]],YN),
   WP('C. Solve.',['A Rs 300 bag has Rs 30 tax added. You pay Rs {{330}}.','5 streetlights cost Rs 400 each. Total: Rs {{2000}}.']),
   WR('D. Why is it unfair if some people do not pay their taxes?',[L])),
  pg('Topic Test: Taxes and Public Services (1)','A grown-up reads the instructions and marks the test out of 20.','Check public services and taxes.',
   SC(20,10,16),
   CH('1. Public or private? Circle. (5 marks)',[['a government hospital',0],['a family shop',1],['the motorway police',0],['a private tuition centre',1],['a public library',0]],PP),
   BK(['tax','budget','FBR','1122','services']),
   F('2. Use the words in the box. (5 marks)',['Money paid to the government is a {{tax}}.','A plan for spending money is a {{budget}}.','The {{FBR}} collects many taxes in Pakistan.','Call {{1122}} for an ambulance.','Tax money pays for public {{services}}.'],1)),
  pg('Topic Test: Taxes and Public Services (2)','Add up your marks from both pages.','Check kinds of tax, caring for public things and tax maths.',
   MA('3. Match. (4 marks)',['income tax','sales tax','property tax','15'],['paid from money people earn','added to things we buy','paid on houses and land','call the police']),
   CH('4. Helps or harms? Circle. (3 marks)',[['writing on bus seats',1],['putting rubbish in the bin',0],['breaking a park swing',1]],HH),
   WP('5. Solve. (2 marks)',['Rs 500 + Rs 50 tax = Rs {{550}}.','Rs 900 shared by 3 schools: each gets Rs {{300}}.']),
   WR('6. Write one public service and why it is important. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Taxes and Public Services','Keep this mat on the table. Read the words together.','Know the key words and facts about taxes.',
   CN(['classical-building','school','hospital'],'<b>public service</b>: given by the government for everyone, paid with taxes · <b>private service</b>: run by people or companies, paid directly','Public and private'),
   CN(['coin','receipt'],'<b>income tax</b>: from money earned · <b>sales tax</b>: added to things we buy · <b>property tax</b>: on houses and land · <b>FBR</b>: Federal Board of Revenue','Kinds of tax'),
   CN(['telephone','ambulance'],'<b>15</b> Police · <b>1122</b> Rescue · <b>16</b> Fire brigade · <b>115</b> Edhi ambulance','Emergency numbers'),
   NO('<b>Budget</b>: a plan for spending. The federal budget is presented in <b>June</b> in the National Assembly; the money year starts on <b>1 July</b>. Public things belong to all of us, so we look after them.'),
   BK(['tax','public','private','service','budget','income','sales tax','property','citizen','duty']),
   DR('Draw three things tax money pays for.',70))]);

 /* ---- Topic 14: Volunteering ---- */
 mo(61,'What Is Volunteering?',
  CP('B. Is it volunteering? Circle yes or no.',[['seedling','planting trees in a park for free',0],['dog','helping at an animal shelter',0],['money-bag','a shopkeeper selling things',1],['open-book','reading to little children',0],['package','packing food boxes for flood families',0],['bus','a bus driver doing a paid job',1]],YN));
 mo(62,'Ways to Volunteer',
  CN(['school','house','national-park'],'We can volunteer in many places. At <b>school</b>, at <b>home</b> and in the <b>community</b>.','Where can I help?'),
  SO('B. Sort the ways to help.',['at school','at home','in the community'],['help a younger child read','carry Nani\'s bags','join a park clean-up','tidy the class library','water the plants for a busy neighbour','collect clothes for a camp'],[0,1,2,0,1,2]));
 mo(63,'Abdul Sattar Edhi',
  CN(['spiral-calendar','ambulance','red-heart'],'Abdul Sattar Edhi was born in <b>1928</b> and died in <b>2016</b>. He started his first small <b>dispensary</b> in Karachi in <b>1951</b>. His wife, <b>Bilquis Edhi</b>, worked with him and looked after many children.','Edhi facts'),
  CH('B. True or false? Circle.',[['Edhi lived a very rich, fancy life.',1],['Bilquis Edhi worked with her husband.',0]],TF));
 mo(64,'Why Volunteer?',
  SO('B. Who does it help?',['helps others','helps the volunteer'],['a family gets food','I learn a new skill','the park is clean','I make new friends','a child learns to read','I feel happy and proud'],[0,1,0,1,0,1]));
 mo(65,'Skills to Share',
  CN(['artist-palette','open-book','soccer-ball'],'Everyone has a <b>skill</b> to share. A skill is something you are <b>good at</b> or <b>enjoy</b>. When we match our skills to what other people <b>need</b>, our help works best. Even being a good <b>listener</b> is a skill.','Everyone has a skill'),
  FP('B. Which skill helps? Fill in.',[['artist-palette','Making a clean-up poster needs {{drawing}}.'],['open-book','Reading to a little child needs {{reading}}.'],['soccer-ball','Coaching younger children needs {{sport}}.'],['ear','Cheering up a sad friend needs {{listening}}.']],2));
 mo(66,'Helping in an Emergency',
  NO('Flood camps need <b>water</b>, <b>food</b>, <b>blankets</b>, <b>clothes</b> and <b>soap</b>. Give through school or a trusted group like the <b>Pakistan Red Crescent</b>.'),
  CP('B. Useful to give after a flood? Circle yes or no.',[['potable-water','clean drinking water',0],['soap','soap',0],['video-game','a video game',1],['t-shirt','clean clothes',0]],YN));
 mo(67,'Safe Helping',
  CN(['busts-in-silhouette','gloves','telephone'],'Rules for <b>safe helping</b>: Always help <b>with a grown-up</b> you know. Wear <b>gloves</b>. Keep away from <b>sharp</b> things, <b>water</b>, <b>fire</b> and <b>traffic</b>.','Safe helping rules'),
  SO('B. Sort.',SN,['helping a teacher tidy books','climbing a tree to save a kite','collecting toys with Ammi','swimming out to help someone'],[0,1,0,1]));
 mo(68,'Plan a Project',
  MA('B. Match the project to the need.',['a book drive','a clean-up day','a water bowl corner','a winter clothes box'],['children with no books','a park full of litter','birds in hot summer','families who feel cold']));
 mo(69,'Volunteer Maths',
  CN(['package','straight-ruler'],'Use <b>×</b> when many people give the <b>same</b> amount. Use <b>÷</b> to <b>share</b> things equally. Use <b>+</b> to find a <b>total</b>.','Which sum?'),
  WP('B. Solve.',['A class has 25 children. Each brings 2 tins of food. That is {{50}} tins.','60 water bottles are shared by 6 families. Each family gets {{10}}.','On Monday 35 books were given and on Tuesday 48. That is {{83}} books.']));
 mo(70,'My Volunteer Plan',
  CN(['memo','check-mark-button'],'A good plan answers five questions: <b>What</b> is the need? <b>How</b> will I help? <b>Who</b> will help me? <b>When</b> will I do it? How will I stay <b>safe</b>?','Plan checklist'),
  CH('B. Is this a good plan? Circle yes or no.',[['Collect old books with my teacher on Friday.',0],['Go alone at night to give food to strangers.',1]],YN));
 addPages(S,'Volunteering',[
  pg('Volunteering Warm-up ★','Start here if this topic is new. Talk about a time someone helped you.','Say what a volunteer is and find small ways to help.',
   CN(['handshake','red-heart'],'A <b>volunteer</b> helps others <b>without being paid</b>. Children can help in <b>small</b> ways, with a <b>grown-up</b>: sharing, tidying, planting and being kind.','Volunteer'),
   CP('A. Is it helping? Circle yes or no.',[['seedling','planting a tree',0],['wastebasket','picking up litter',0],['crying-face','pushing in the line',1],['open-book','reading to a little child',0],['dog','giving water to a cat',0],['pouting-face','not sharing',1]],YN),
   BK(['help','free','grown-up','kind']),
   F('B. Use the words in the box.',['A volunteer likes to {{help}}.','Volunteers work for {{free}}.','I help with a {{grown-up}}.','Helping is {{kind}}.'],1)),
  pg('Volunteering Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about volunteering, safety and planning.',
   CH('A. True or false? Circle.',[['A volunteer is someone who is paid to help.',1],['Edhi started his work in Karachi.',0],['Volunteering only helps the people who get help.',1],['International Volunteer Day is on 5 December.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "I will go into the flood water to help."',1],['Hira says: "I can collect clean clothes at school."',0],['Zain says: "Only adults can volunteer, never children."',1]],YN),
   WP('C. Solve.',['30 children each plant 3 trees. That is {{90}} trees.','A camp needs 200 blankets. 145 are given. {{55}} more are needed.','Sana volunteers 3 hours each week for 6 weeks: {{18}} hours.']),
   WR('D. Your school wants to help a flood camp. Plan it in two lines.',[L,L])),
  pg('Topic Test: Volunteering (1)','A grown-up reads the instructions and marks the test out of 20.','Check what volunteering is and ways to help.',
   SC(20,10,16),
   CH('1. Is it volunteering? Circle yes or no. (5 marks)',[['cleaning a beach for free',0],['a doctor\'s paid job',1],['reading to children in a library',0],['selling sweets for money',1],['packing food boxes for families',0]],YN),
   BK(['Edhi','115','1951','free','Karachi','5 December']),
   F('2. Use the words in the box. (6 marks)',['Volunteers help for {{free}}.','The Edhi Foundation was started by Abdul Sattar {{Edhi}}.','He started his work in {{Karachi}}.','His first dispensary opened in {{1951}}.','The Edhi ambulance number is {{115}}.','International Volunteer Day is on {{5 December}}.'],1)),
  pg('Topic Test: Volunteering (2)','Add up your marks from both pages.','Check safe helping, skills and volunteer maths.',
   CH('3. Safe or not safe? Circle. (3 marks)',[['picking up glass with bare hands',1],['wearing gloves for litter',0],['trying to put out a fire alone',1]],SN),
   MA('4. Match the skill to the help. (3 marks)',['drawing','reading','sport'],['make a poster','read to children','coach young players']),
   WP('5. Solve. (2 marks)',['8 children bring 4 books each: {{32}} books.','40 food packs for 5 families: {{8}} each.']),
   WR('6. Write one way you could volunteer. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Volunteering','Keep this mat on the table. Read the words together.','Know the key words and facts about volunteering.',
   CN(['handshake','red-heart'],'<b>volunteer</b>: someone who chooses to help without being paid · <b>community</b>: the people and places around us · <b>donate</b>: give things to help','Big words'),
   CN(['ambulance','spiral-calendar'],'<b>Abdul Sattar Edhi</b> (1928 to 2016): Edhi Foundation, Karachi, 1951 · ambulance <b>115</b> · <b>Bilquis Edhi</b> worked with him · <b>5 December</b>: International Volunteer Day','People and dates'),
   CN(['gloves','busts-in-silhouette','warning'],'Help with a grown-up · wear gloves · never touch sharp things · keep away from water, fire and traffic · tell a grown-up','Safe helping'),
   NO('<b>Project steps</b>: find a need, think of an idea, make a team, choose a day, say thank you.'),
   BK(['volunteer','help','donate','community','skill','team','project','safe','kind','share']),
   DR('Draw a volunteer project for your school.',70))]);

 /* ---- Topic 15: Global citizens ---- */
 mo(71,'What Is a Global Citizen?',
  CP('B. Is it what a global citizen does? Circle yes or no.',[['potable-water','saving water',0],['speech-balloon','learning a new language',0],['thumbs-down','laughing at other countries',1],['recycling-symbol','recycling',0],['wastebasket','throwing plastic in the river',1],['books','reading about other countries',0]],YN));
 mo(72,'A Connected World',
  CN(['ship','airplane','globe-with-meridians'],'Countries are <b>connected</b>. <b>Ships</b> and <b>planes</b> carry goods around the world. Pakistan <b>exports</b> (sends out) and <b>imports</b> (brings in) goods.','Linked by trade'),
  SO('B. Export or import?',['Pakistan sends out (export)','Pakistan brings in (import)'],['basmati rice','oil from abroad','footballs from Sialkot','machines from abroad'],[0,1,0,1]));
 mo(73,'The United Nations',
  CN(['dove','globe-with-meridians'],'The UN <b>headquarters</b> is in <b>New York</b>. <b>UN Day</b> is on <b>24 October</b>. Its flag has <b>olive branches</b> for peace.','More about the UN'),
  CH('B. True or false? Circle.',[['UN Day is on 24 October.',0],['The UN headquarters is in Karachi.',1],['Olive branches stand for peace.',0]],TF));
 mo(74,'Rights of the Child',
  CP('B. Is it a child\'s right? Circle yes or no.',[['school','to go to school',0],['soccer-ball','to play',0],['hospital','to get medical care',0],['construction','to work in a factory',1]],YN),
  NO('Pakistan agreed to the UN list of children\'s rights in <b>1990</b>.'));
 mo(75,'The Global Goals',
  CN(['globe-with-meridians','check-mark-button'],'Some of the 17 goals: <b>Goal 1</b> no poverty · <b>Goal 2</b> zero hunger · <b>Goal 3</b> good health · <b>Goal 4</b> quality education · <b>Goal 6</b> clean water · <b>Goal 13</b> climate action · <b>Goal 14</b> life below water · <b>Goal 15</b> life on land.','Goal numbers'),
  CH('B. Which goal? Circle.',[['Every child goes to school.',['quality education','life on land'],0],['Nobody goes to bed hungry.',['zero hunger','clean energy'],0],['Fish live in clean seas.',['life below water','good health'],0]]));
 mo(76,'Hello, World!',
  CN(['speech-balloon','globe-with-meridians'],'In Pakistan we say <b>Assalam-o-Alaikum</b>. People all over the world have their own ways to say <b>hello</b> and <b>thank you</b>. Learning a few words in a friend\'s language is a kind way to show <b>respect</b>.','Hello and thank you'),
  MA('B. Match "thank you" to its language.',['Shukriya','Gracias','Merci','Xie xie','Arigato','Asante'],['Urdu','Spanish','French','Chinese','Japanese','Swahili']));
 mo(77,'Respecting Cultures',
  CN(['busts-in-silhouette','red-heart'],'Every country has its own <b>culture</b>: food, clothes, festivals, music and language. Cultures are <b>different</b>, not better or worse.','Different, not better or worse'),
  CH('B. What would you do? Circle.',[['A new girl from Turkey joins your class.',['say merhaba and show her around','stare at her'],0]]));
 mo(78,'Small Actions, Big Change',
  CH('B. Circle the small action that helps.',[['Too much plastic in the sea',['use a cloth bag','buy more plastic bags'],0],['Water is running out',['turn off the tap','leave the tap on'],0]]));
 mo(79,'World Maths',
  CN(['globe-with-meridians','straight-ruler'],'There are about <b>8 billion</b> people in the world and <b>7</b> continents. Pakistan is in <b>Asia</b>, the biggest continent. Read big numbers carefully and check your answer makes sense.','World facts'),
  F('C. Fill in.',['7 continents − 1 = {{6}} continents','17 goals + 3 = {{20}}'],2));
 mo(80,'My Global Citizen Pledge',
  CN(['raised-hand','globe-with-meridians'],'A <b>pledge</b> is a promise. A good pledge is <b>small</b> enough to do every day and is something <b>you</b> can do.','Make a pledge'),
  CH('B. Is it a good pledge? Circle yes or no.',[['I will turn off the lights when I leave a room.',0],['I will stop all wars by myself tomorrow.',1]],YN));
 addPages(S,'Global citizens',[
  pg('Global Citizens Warm-up ★','Start here if this topic is new. Look at a globe or a world map together.','Say what a global citizen is and show care for the world.',
   CN(['globe-with-meridians','handshake'],'We live in <b>Pakistan</b>, and Pakistan is part of the <b>world</b>. A <b>global citizen</b> cares about <b>people</b> everywhere and about our <b>planet</b>.','Global citizen'),
   CP('A. Good for the world? Circle yes or no.',[['potable-water','saving water',0],['recycling-symbol','recycling',0],['wastebasket','littering',1],['handshake','being friendly',0],['seedling','planting a tree',0],['thumbs-down','being unkind',1]],YN),
   BK(['world','planet','respect','share']),
   F('B. Use the words in the box.',['Pakistan is part of the {{world}}.','We look after our {{planet}}.','We {{respect}} other cultures.','We {{share}} what we have.'],1),
   DR('C. Draw the Earth with a smile.',60)),
  pg('Global Citizens Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about the UN, the Global Goals and cultures.',
   CH('A. True or false? Circle.',[['The UN was started in 1945.',0],['There are 71 Global Goals.',1],['Pakistan joined the UN in 1947.',0],['One culture is better than all the others.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Bonjour is Spanish for hello."',1],['Sana says: "UNICEF helps children."',0],['Omar says: "What I do in Pakistan cannot affect anyone else."',1]],YN),
   WP('C. Solve.',['There are 193 UN members. 51 started it. {{142}} joined later.','The goals run from 2015 to 2030: {{15}} years.','From 2015 to 2026 is {{11}} years.']),
   WR('D. Choose one Global Goal. Write how your class could help.',[L,L])),
  pg('Topic Test: Global Citizens (1)','A grown-up reads the instructions and marks the test out of 20.','Check global citizens and the UN.',
   SC(20,10,16),
   CH('1. Respectful or not? Circle. (4 marks)',[['learning a greeting in a new language',0],['laughing at an accent',1],['trying food from another country',0],['saying all people from a country are the same',1]],RS),
   BK(['1945','193','UNICEF','New York','1989','17']),
   F('2. Use the words in the box. (6 marks)',['The UN was started in {{1945}}.','The UN has {{193}} member countries.','The UN headquarters is in {{New York}}.','{{UNICEF}} helps children around the world.','The UN list of children\'s rights was agreed in {{1989}}.','There are {{17}} Global Goals.'],1)),
  pg('Topic Test: Global Citizens (2)','Add up your marks from both pages.','Check greetings, goals and world maths.',
   MA('3. Match the greeting to the language. (4 marks)',['Hola','Bonjour','Merhaba','Konnichiwa'],['Spanish','French','Turkish','Japanese']),
   CH('4. Which Global Goal? Circle. (2 marks)',[['Planting trees and saving energy',['climate action','zero hunger'],0],['Every child learns to read',['quality education','life below water'],0]]),
   WP('5. Solve. (2 marks)',['120 books shared by 4 schools: {{30}} each.','A class of 25 each saves 2 litres: {{50}} litres.']),
   WR('6. Write your pledge as a global citizen. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Global Citizens','Keep this mat on the table. Read the words together.','Know the key words and facts about global citizens.',
   CN(['globe-with-meridians','handshake'],'<b>global citizen</b>: cares about people and the planet everywhere · <b>culture</b>: a people\'s food, clothes, festivals and language · <b>export</b>: send out · <b>import</b>: bring in','Big words'),
   CN(['dove','spiral-calendar'],'<b>UN</b>: started 1945, 193 members, headquarters New York, UN Day 24 October · Pakistan joined 1947 · <b>UNICEF</b> helps children · children\'s rights 1989 · <b>17 Global Goals</b> (2015 to 2030)','The United Nations'),
   CN(['speech-balloon'],'Hola (Spanish) · Bonjour (French) · Ni hao (Chinese) · Merhaba (Turkish) · Jambo (Swahili) · Konnichiwa (Japanese)','Hello, world'),
   BK(['global','citizen','culture','respect','United Nations','peace','rights','goal','export','import']),
   DR('Draw children from three countries.',70))]);
});

/* D97: Grade 3 History topics 1 to 4. Old pages p1 to p12 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const LN=['long ago','today'];

 /* ---- Topic 1: Mesopotamia ---- */
 mo(1,'Land Between Two Rivers',
  CN(['water-wave','sheaf-of-rice','classical-building'],'Every spring the <b>Tigris</b> and <b>Euphrates</b> flooded and left rich, wet soil behind. Farmers dug <b>canals</b> to carry river water to their fields of <b>barley</b>, <b>wheat</b> and <b>date palms</b>. With plenty of food, villages grew into the first <b>cities</b>, such as <b>Ur</b>, <b>Uruk</b> and later <b>Babylon</b>.','Rivers made it rich'),
  CH('B. True or false? Circle.',[['Mesopotamia was between two rivers.',0],['Farmers dug canals to water their fields.',0],['Mesopotamia is in today\'s Pakistan.',1]],TF),
  WR('C. Why did the first cities grow up beside rivers? Give two reasons.',[L,L]));
 mo(2,'Great Inventions',
  CN(['scroll','pen','wheel'],'About <b>5,000 years ago</b>, people in Mesopotamia pressed a cut <b>reed</b> into wet <b>clay</b> to make wedge-shaped marks. This writing is called <b>cuneiform</b>. At first they used it to count sheep and grain. They also used the <b>wheel</b> on carts and for making pots, and they counted in <b>60s</b>. That is why an hour has 60 minutes!','First writing and the wheel'),
  FP('B. Fill in.',[['wheel','The {{wheel}} helped carts carry heavy loads.'],['alarm-clock','An hour has {{60}} minutes, an idea from Mesopotamia.']],2)
  ,F('C. Fill in.',['Cuneiform was pressed into wet {{clay}} with a cut {{reed}}.'],1));
 mo(3,'Then and Now',
  CN(['classical-building','scroll','balance-scale'],'A <b>ziggurat</b> was a tall temple tower built in <b>steps</b>, like a giant staircase of mud bricks. King <b>Hammurabi</b> of Babylon wrote down one of the first sets of <b>laws</b> and carved them on a tall stone, so everyone knew the rules.','Ziggurats and laws'),
  SO('B. Sort. Long ago in Mesopotamia or today?',LN,['clay tablet','tablet computer','reed pen','ballpoint pen'],[0,1,0,1]));
 addPages(S,'Mesopotamia',[
  pg('Mesopotamia Warm-up ★','Start here if this topic is new. Find Iraq on a map, west of Pakistan.','Say where Mesopotamia was and name one thing it gave us.',
   CN(['water-wave','classical-building','wheel'],'<b>Mesopotamia</b> means "land between the rivers". It was between the <b>Tigris</b> and <b>Euphrates</b> rivers, in today\'s <b>Iraq</b>. People there built some of the first <b>cities</b> and used the <b>wheel</b>.','Mesopotamia'),
   CP('A. Did people in Mesopotamia have it? Circle yes or no.',[['wheel','carts with wheels',0],['scroll','clay tablets',0],['mobile-phone','mobile phones',1],['sheaf-of-rice','barley farms',0],['airplane','aeroplanes',1],['brick','mud bricks',0]],YN),
   BK(['rivers','Iraq','wheel']),
   F('B. Use the words in the box.',['Mesopotamia means land between the {{rivers}}.','Today this land is in {{Iraq}}.','Carts moved on the {{wheel}}.'],1),
   DR('C. Draw the two rivers with a city between them.',40)),
  pg('Mesopotamia Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why Mesopotamian inventions still matter.',
   CH('A. True or false? Circle.',[['Cuneiform was first used to count goods.',0],['A ziggurat was a kind of boat.',1],['Hammurabi wrote down laws.',0],['Mesopotamia and the Indus Valley lived at about the same time.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Cuneiform was written with a pencil on paper."',1],['Hina says: "Counting in 60s gave us 60 minutes in an hour."',0],['Omar says: "Canals carried river water to the fields."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Tigris','Euphrates','Thames'],2],['',['Ur','Uruk','Karachi'],2],['',['reed','clay','laptop'],2]]),
   WR('D. Which invention from Mesopotamia do you think was most useful? Explain why.',[L,L])),
  pg('Topic Test: Mesopotamia (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Mesopotamia.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Mesopotamia was between the Tigris and Euphrates.',0],['Mesopotamians wrote on clay tablets.',0],['They travelled in cars.',1],['A ziggurat was a temple tower built in steps.',0],['Mesopotamia is in today\'s China.',1]],TF),
   BK(['cuneiform','wheel','canals','Babylon','Iraq']),
   F('2. Use the words in the box. (5 marks)',['Wedge-shaped writing is called {{cuneiform}}.','The {{wheel}} helped carts and potters.','Farmers dug {{canals}} to water their crops.','Hammurabi was a king of {{Babylon}}.','Mesopotamia is in today\'s {{Iraq}}.'],1)),
  pg('Topic Test: Mesopotamia (2)','Add up your marks from both pages.','Check Mesopotamian inventions and life.',
   MA('3. Match. (4 marks)',['reed','ziggurat','clay tablet','Hammurabi'],['used to press marks','a stepped temple tower','something to write on','wrote down laws']),
   CH('4. Mesopotamia or today? Circle. (3 marks)',[['mud-brick ziggurat',0],['electric fan',1],['reed pen',0]],['Mesopotamia','today']),
   WP('5. Solve. (2 marks)',['There are 60 minutes in 1 hour. In 2 hours there are {{120}} minutes.','A ziggurat had 7 steps. A child climbed 4. {{3}} steps were left.']),
   WR('6. Write one way the wheel helps your family today. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Mesopotamia','Keep this mat on the table. Read the words together.','Know the key words and facts about Mesopotamia.',
   CN(['water-wave','sheaf-of-rice','classical-building'],'<b>Tigris</b> and <b>Euphrates</b>: its two rivers · today\'s <b>Iraq</b> · cities: <b>Ur</b>, <b>Uruk</b>, <b>Babylon</b>','Where and when'),
   CN(['scroll','wheel','balance-scale'],'<b>cuneiform</b>: wedge-shaped writing · <b>clay tablet</b>: what they wrote on · <b>wheel</b>: for carts and pots · <b>laws</b> of Hammurabi','Gifts from Mesopotamia'),
   CY('From river to city',[['water-wave','river floods'],['sheaf-of-rice','farmers grow food'],['houses','villages grow'],['classical-building','first cities']]),
   BK(['Mesopotamia','Tigris','Euphrates','cuneiform','clay tablet','reed','wheel','ziggurat','canal','laws']),
   DR('Write your name in wedge marks, like cuneiform.',70))]);

 /* ---- Topic 2: Ancient China ---- */
 mo(4,'Gifts from China',
  CN(['roll-of-paper','kite','compass'],'About <b>2,000 years ago</b>, people in China made <b>paper</b> from tree bark, old rags and plants mashed with water and dried flat. Chinese inventors also gave us the magnetic <b>compass</b>, <b>printing</b> with carved wooden blocks, fine pots called <b>porcelain</b>, and <b>fireworks</b>.','Chinese inventions'),
  FP('B. Fill in.',[['roll-of-paper','{{Paper}} was made from bark and rags.'],['compass','A {{compass}} points north.'],['teacup-without-handle','Fine pots are called {{porcelain}}.'],['fireworks','{{Fireworks}} were first made in China.']],2),
  WR('C. Which Chinese invention do you use most? How?',[L]));
 mo(5,'China Facts',
  CN(['water-wave','crown','shield'],'Ancient China grew up beside the <b>Yellow River</b> and the <b>Yangtze</b>. It was ruled by <b>emperors</b>. The first emperor joined old walls together to make the <b>Great Wall</b>, which kept out raiders. It runs for thousands of kilometres. He was buried with an army of thousands of <b>clay soldiers</b>, found by farmers digging a well in <b>1974</b>.','Rivers, emperors and walls'),
  MA('B. Match.',['Yellow River','emperor','Great Wall','clay soldiers'],['a great river of China','a ruler of China','built to keep out raiders','made for the first emperor']),
  WP('C. Solve.',['4 rows of 10 clay soldiers make {{40}} soldiers.']));
 mo(6,'The Silk Road',
  CN(['camel','snow-capped-mountain','t-shirt'],'Silk is made from the <b>cocoons</b> of <b>silkworms</b>, which eat <b>mulberry</b> leaves. Traders took silk west on <b>camels</b> across deserts and over high <b>mountain passes</b>. Today the <b>Karakoram Highway</b> crosses into China at the <b>Khunjerab Pass</b>, near an old Silk Road route.','Silk and the Silk Road'),
  CH('B. Circle.',[['Silk comes from',['silkworms','sheep'],0],['Traders crossed deserts on',['camels','trains'],0],['The Khunjerab Pass is on the border with',['China','Iran'],0]]));
 addPages(S,'Ancient China',[
  pg('Ancient China Warm-up ★','Start here if this topic is new. Find China on a map, next to Pakistan.','Say where China is and name two Chinese inventions.',
   CN(['kite','roll-of-paper','compass'],'<b>China</b> is our neighbour to the north-east. Long ago, people in China invented <b>paper</b>, <b>kites</b> and the <b>compass</b>. They made soft cloth called <b>silk</b>.','Ancient China'),
   CP('A. Was it first made in China? Circle yes or no.',[['roll-of-paper','paper',0],['kite','kites',0],['compass','the compass',0],['automobile','the car',1],['t-shirt','silk',0],['television','the television',1]],YN),
   BK(['paper','silk','kites','wall']),
   F('B. Use the words in the box.',['We write on {{paper}}.','Silkworms help make {{silk}}.','Children fly {{kites}} in spring.','The Great {{Wall}} is very long.'],1),
   DR('C. Draw and colour a kite.',40)),
  pg('Ancient China Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how China\'s inventions spread to other lands.',
   CH('A. True or false? Circle.',[['Paper was made from bark and rags.',0],['Silkworms eat mango leaves.',1],['The Great Wall was built to keep out raiders.',0],['The clay soldiers were found by farmers.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "The Silk Road was one straight motorway."',1],['Bilal says: "Ideas and inventions travelled on the Silk Road too."',0],['Zara says: "China was ruled by pharaohs."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['paper','compass','aeroplane'],2],['',['Yellow River','Yangtze','Nile'],2],['',['silk','tea','petrol'],2]]),
   WR('D. Traders took paper along the Silk Road. How did paper change the way people shared ideas?',[L,L])),
  pg('Topic Test: Ancient China (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Ancient China.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Paper was invented in China.',0],['Silk is made from cotton.',1],['A compass shows which way is north.',0],['China is next to Pakistan.',0],['The Great Wall is only 1 kilometre long.',1]],TF),
   BK(['emperors','Silk Road','silkworms','porcelain','Yellow River']),
   F('2. Use the words in the box. (5 marks)',['China was ruled by {{emperors}}.','Silk comes from {{silkworms}}.','Traders used the {{Silk Road}}.','Fine Chinese pots are called {{porcelain}}.','The {{Yellow River}} is a great river of China.'],1)),
  pg('Topic Test: Ancient China (2)','Add up your marks from both pages.','Check Chinese inventions and the Silk Road.',
   MA('3. Match. (4 marks)',['compass','kite','paper','camel'],['shows north','flies in the wind','for writing on','carried goods across deserts']),
   SO('4. Sort. From China or not? (3 marks)',['from China','not from China'],['porcelain','cuneiform','printing blocks'],[0,1,0]),
   WP('5. Solve. (2 marks)',['5 camels each carried 4 rolls of silk: {{20}} rolls.','12 kites were made and 7 sold: {{5}} left.']),
   WR('6. Name one Chinese invention you used this week. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Ancient China','Keep this mat on the table. Read the words together.','Know the key words and facts about Ancient China.',
   CN(['water-wave','crown','shield'],'<b>Yellow River</b> and <b>Yangtze</b>: its great rivers · ruled by <b>emperors</b> · the <b>Great Wall</b> kept out raiders · <b>clay soldiers</b> found in 1974','Ancient China'),
   CN(['roll-of-paper','compass','kite'],'<b>paper</b> · <b>compass</b> · <b>kites</b> · <b>printing</b> · <b>porcelain</b> · <b>fireworks</b> · <b>silk</b>','Gifts from China'),
   CN(['camel','snow-capped-mountain','t-shirt'],'the <b>Silk Road</b>: trade routes from China to the west · crossed deserts and mountains · the <b>Khunjerab Pass</b> links Pakistan and China','The Silk Road'),
   BK(['China','emperor','Great Wall','silk','silkworm','paper','compass','porcelain','Silk Road','trader']),
   DR('Draw a camel carrying goods on the Silk Road.',70))]);

 /* ---- Topic 3: Gandhara ---- */
 mo(7,'The Land of Gandhara',
  CN(['rock','classical-building','books'],'Gandhara lasted for about a thousand years. Its early capital was <b>Pushkalavati</b>, near today\'s <b>Charsadda</b>. Later, under the <b>Kushan</b> king <b>Kanishka</b>, <b>Purushapura</b> (today\'s Peshawar) became a great city. Artists carved figures from grey <b>schist</b> stone and shaped others from <b>stucco</b>, a kind of plaster.','Cities and kings'),
  CH('B. True or false? Circle.',[['Purushapura is the old name of Peshawar.',0],['Kanishka was a Kushan king.',0],['Gandhara artists worked in grey stone.',0],['Gandhara was in the south of Pakistan.',1]],TF));
 mo(8,'Gandhara Places',
  CN(['world-map','classical-building','mountain'],'Gandhara sat where trade routes met. Traders from China, Central Asia, Persia and Greece passed through. <b>Taxila</b> and <b>Takht-i-Bahi</b> are now <b>World Heritage Sites</b>. In <b>Swat</b> you can still see old <b>stupas</b> (dome-shaped buildings) and rock carvings.','Where roads met'),
  FP('B. Fill in.',[['classical-building','{{Taxila}} was a famous place of learning.'],['mountain','{{Swat}} is a green valley with old ruins.'],['water-wave','The {{Indus}} River flows past Gandhara lands.'],['rock','Many carvings are made of grey {{stone}}.']],2));
 mo(9,'A Museum Visit',
  CN(['framed-picture','magnifying-glass-tilted-left','coin'],'In a <b>museum</b> we see <b>artefacts</b>: things made by people long ago. At the <b>Taxila Museum</b> you can see stone carvings, <b>coins</b>, jewellery, pots and tools dug up nearby. Label cards tell you what each object is, where it was found and how old it is.','What is in a museum?'),
  CH('B. Good museum manners. Circle.',[['Touch the carvings.',['do','don\'t'],1],['Read the label cards.',['do','don\'t'],0],['Run and shout in the halls.',['do','don\'t'],1]]),
  MA('C. Match the artefact to what it tells us.',['coin','pot','carving'],['how people paid for things','how they cooked and stored food','what their art looked like']));
 addPages(S,'Gandhara',[
  pg('Gandhara Warm-up ★','Start here if this topic is new. Find Peshawar and Taxila on a map.','Say where Gandhara was and what it was famous for.',
   CN(['mountain','rock','books'],'<b>Gandhara</b> was an old kingdom in the <b>north-west</b> of Pakistan, around <b>Peshawar</b>, <b>Taxila</b> and <b>Swat</b>. It was famous for stone <b>carvings</b> and for learning.','Gandhara'),
   CP('A. Is it linked to Gandhara? Circle yes or no.',[['rock','stone carvings',0],['books','Taxila\'s teachers',0],['coin','old coins',0],['rocket','rockets',1],['classical-building','old ruins',0],['video-game','video games',1]],YN),
   BK(['Peshawar','Taxila','carvings','Swat']),
   F('B. Use the words in the box.',['{{Peshawar}} is a big city in Gandhara lands.','{{Taxila}} was a place of learning.','Artists made stone {{carvings}}.','{{Swat}} is a green valley.'],1),
   DR('C. Draw a stone carving you might see in a museum.',40)),
  pg('Gandhara Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why Gandhara is part of our heritage.',
   CH('A. True or false? Circle.',[['Taxila is a World Heritage Site.',0],['Stucco is a kind of plaster.',0],['Gandhara was far from any trade routes.',1],['Pushkalavati was near Charsadda.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "We can climb on old carvings for photos."',1],['Hina says: "Coins help us learn about old kings."',0],['Omar says: "Gandhara art was made of plastic."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Taxila','Peshawar','Quetta'],2],['',['schist','stucco','steel'],2],['',['Kanishka','Hammurabi','Kushan'],1]]),
   WR('D. How can children help look after old places like Taxila? Write two ideas.',[L,L])),
  pg('Topic Test: Gandhara (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Gandhara.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Gandhara was in north-west Pakistan.',0],['Taxila was a centre of learning.',0],['Gandhara is in Africa.',1],['Takht-i-Bahi is a World Heritage Site.',0],['Gandhara artists made carvings of stone.',0]],TF),
   BK(['Kanishka','Purushapura','museum','artefacts','Swat']),
   F('2. Use the words in the box. (5 marks)',['{{Kanishka}} was a great Kushan king.','The old name of Peshawar is {{Purushapura}}.','Old things are kept safe in a {{museum}}.','Things made long ago are called {{artefacts}}.','{{Swat}} has stupas and rock carvings.'],1)),
  pg('Topic Test: Gandhara (2)','Add up your marks from both pages.','Check Gandhara places and art.',
   MA('3. Match. (4 marks)',['Taxila','schist','stupa','Peshawar'],['old city of learning','grey stone for carving','a dome-shaped building','a big city in Khyber Pakhtunkhwa']),
   CH('4. Gandhara times or today? Circle. (3 marks)',[['stone carving',0],['smartphone',1],['old coin with a king',0]],['Gandhara times','today']),
   WP('5. Solve. (2 marks)',['A student walked 8 days to Taxila and 8 days back. He walked {{16}} days.','A shelf had 15 coins. 6 were gold. {{9}} were not gold.']),
   WR('6. Write one thing you would like to see in the Taxila Museum. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Gandhara','Keep this mat on the table. Read the words together.','Know the key words and facts about Gandhara.',
   CN(['mountain','world-map','water-wave'],'north-west Pakistan: <b>Peshawar</b>, <b>Taxila</b>, <b>Swat</b>, <b>Charsadda</b> · where trade routes met · lasted about a thousand years','Where'),
   CN(['rock','paintbrush','coin'],'<b>schist</b>: grey stone for carving · <b>stucco</b>: a kind of plaster · <b>stupa</b>: a dome-shaped building · <b>artefact</b>: a thing made long ago','Gandhara art'),
   NO('<b>Taxila</b>: one of the oldest places of learning, with teachers of maths, medicine and languages · <b>Kanishka</b>: Kushan king who ruled from <b>Purushapura</b> (Peshawar) · <b>Taxila</b> and <b>Takht-i-Bahi</b> are World Heritage Sites'),
   BK(['Gandhara','Taxila','Peshawar','Swat','Kanishka','carving','schist','stupa','museum','artefact']),
   DR('Draw a label card for a museum object.',120))]);

 /* ---- Topic 4: Allama Iqbal ---- */
 mo(10,'Life of Iqbal',
  CN(['books','graduation-cap','fountain-pen'],'Iqbal\'s first great teacher was <b>Mir Hasan</b> in Sialkot. He went on to study at <b>Government College Lahore</b>, then in <b>Cambridge</b> in England and <b>Munich</b> in Germany. He became a lawyer, a teacher and a famous <b>poet</b>. He died in Lahore on <b>21 April 1938</b>, nine years before Pakistan was made.','Iqbal\'s life'),
  WP('B. Solve.',['Iqbal spoke at Allahabad in 1930. Pakistan was made in 1947, {{17}} years later.']));
 mo(11,'Iqbal\'s Dream',
  CN(['thought-balloon','speaking-head','envelope'],'In <b>1930</b>, at <b>Allahabad</b>, Iqbal said the Muslims of north-west India should have their own homeland. In <b>1936 and 1937</b> he wrote <b>letters</b> to <b>Quaid-e-Azam</b> asking him to lead the Muslims. That is why Iqbal is called the <b>Thinker of Pakistan</b> (Mufakkir-e-Pakistan) and the <b>Poet of the East</b>.','A dream of a homeland'),
  MA('B. Match.',['1877','1930','1938','9 November'],['Iqbal was born','the Allahabad speech','Iqbal died','Iqbal Day']),
  WR('C. Why do we call Iqbal the Thinker of Pakistan?',[L,L]));
 mo(12,'The Falcon',
  CN(['eagle','snow-capped-mountain','chipmunk'],'Iqbal also wrote poems for <b>children</b>. In "<b>Ek Pahar aur Gilehri</b>", a proud mountain laughs at a tiny squirrel, but the squirrel says it can climb trees and crack nuts, which the mountain cannot do. Everyone has their own worth! In "<b>Hamdardi</b>", a <b>firefly</b> lights the way home for a lost nightingale.','Iqbal\'s poems for children'),
  CH('B. Circle.',[['The shaheen never',['gives up','flies'],0],['In the poem, the squirrel can',['crack nuts','carry forests'],0],['The firefly helps the nightingale find',['its home','food'],0],['Iqbal wrote in Urdu and',['Persian','Chinese'],0]]),
  WR('C. Write one way you can be like a shaheen at school.',[L]));
 addPages(S,'Allama Iqbal',[
  pg('Allama Iqbal Warm-up ★','Start here if this topic is new. Find Sialkot and Lahore on a map.','Say who Allama Iqbal was and why we remember him.',
   CN(['fountain-pen','books','eagle'],'<b>Allama Muhammad Iqbal</b> is the <b>national poet</b> of Pakistan. He was born in <b>Sialkot</b> in <b>1877</b>. He dreamed of a homeland for Muslims. We remember him on <b>Iqbal Day</b>, <b>9 November</b>.','Allama Iqbal'),
   CP('A. Is it true about Iqbal? Circle yes or no.',[['fountain-pen','He was a poet.',0],['books','He loved reading.',0],['soccer-ball','He was a football star.',1],['eagle','He wrote about the shaheen.',0],['rocket','He flew to the Moon.',1],['house','He was born in Sialkot.',0]],YN),
   BK(['poet','Sialkot','shaheen']),
   F('B. Use the words in the box.',['Iqbal is our national {{poet}}.','He was born in {{Sialkot}}.','He wrote about a falcon called the {{shaheen}}.'],1),
   DR('C. Draw a shaheen flying high over mountains.',40)),
  pg('Allama Iqbal Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain Iqbal\'s ideas and his part in making Pakistan.',
   CH('A. True or false? Circle.',[['Iqbal died before Pakistan was made.',0],['Iqbal studied in England and Germany.',0],['The Allahabad speech was in 1947.',1],['Iqbal wrote letters to the Quaid.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "Iqbal was the first Prime Minister."',1],['Bilal says: "Iqbal wrote in Urdu and Persian."',0],['Zara says: "Iqbal Day is on 14 August."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Sialkot','Lahore','Munich','Beijing'],3],['',['poet','thinker','lawyer','pilot'],3],['',['shaheen','squirrel','firefly','car'],3]]),
   WR('D. The squirrel says everyone has their own worth. What is something you are good at?',[L,L])),
  pg('Topic Test: Allama Iqbal (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Allama Iqbal.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Iqbal was born in Sialkot.',0],['Iqbal is the national poet of Pakistan.',0],['Iqbal wrote only in English.',1],['Iqbal\'s tomb is near the Badshahi Mosque.',0],['Iqbal Day is on 25 December.',1]],TF),
   BK(['1877','Mir Hasan','Allahabad','Quaid-e-Azam','1938']),
   F('2. Use the words in the box. (5 marks)',['Iqbal was born in {{1877}}.','His first great teacher was {{Mir Hasan}}.','He gave a famous speech at {{Allahabad}} in 1930.','He wrote letters to {{Quaid-e-Azam}}.','He died in {{1938}}.'],1)),
  pg('Topic Test: Allama Iqbal (2)','Add up your marks from both pages.','Check Iqbal\'s ideas and poems.',
   MA('3. Match. (4 marks)',['shaheen','Hamdardi','Mufakkir-e-Pakistan','Sialkot'],['a brave falcon','a poem about a firefly','Thinker of Pakistan','where Iqbal was born']),
   SO('4. Sort. Before or after 1930? (3 marks)',['before 1930','after 1930'],['his birth','letters to the Quaid','studies in Germany'],[0,1,0]),
   WP('5. Solve. (2 marks)',['From 1877 to 1947 is {{70}} years.','3 poems a week for 4 weeks is {{12}} poems.']),
   WR('6. Write one thing you learnt about Iqbal. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Allama Iqbal','Keep this mat on the table. Read the words together.','Know the key words and facts about Allama Iqbal.',
   CN(['house','graduation-cap','speaking-head'],'born <b>9 November 1877</b>, <b>Sialkot</b> · studied in <b>Lahore</b>, <b>Cambridge</b> and <b>Munich</b> · <b>Allahabad</b> speech, 1930 · died <b>21 April 1938</b>, Lahore','Iqbal\'s life'),
   CN(['eagle','fountain-pen','thought-balloon'],'<b>national poet</b> · <b>Poet of the East</b> · <b>Thinker of Pakistan</b> · wrote in <b>Urdu</b> and <b>Persian</b> · the <b>shaheen</b>: be brave and never give up','Iqbal\'s ideas'),
   CY('Iqbal\'s life',[['baby','1877 born'],['fountain-pen','poet'],['speaking-head','1930 speech'],['envelope','letters to the Quaid']]),
   BK(['Iqbal','poet','thinker','Sialkot','Lahore','Allahabad','shaheen','homeland','Iqbal Day','Mazar-e-Iqbal']),
   DR('Draw Mazar-e-Iqbal or a shaheen.',70))]);
});

/* D98: Grade 3 History topics 5 to 8. Old pages p13 to p24 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 5: The Pakistan Movement ---- */
 mo(13,'Key Events',
  CN(['handshake','speaking-head','crescent-moon'],'In <b>1906</b> Muslim leaders met in <b>Dhaka</b> and formed the <b>All-India Muslim League</b>. In <b>1930</b> <b>Allama Iqbal</b> spoke of a separate Muslim state at <b>Allahabad</b>. In <b>1940</b> the League passed the <b>Pakistan Resolution</b> in Lahore. On <b>14 August 1947</b> Pakistan came into being.','From 1906 to 1947'),
  WP('B. Solve.',['From 1906 to 1947 is {{41}} years.','From the Allahabad address in 1930 to 1947 is {{17}} years.','From 1940 to 1947 is {{7}} years.']));
 mo(14,'23 March 1940',
  CN(['speaking-head','scroll','classical-building'],'The meeting was held at <b>Minto Park</b>, now called <b>Iqbal Park</b>. The Quaid-e-Azam spoke to a huge crowd. <b>A. K. Fazlul Haq</b> from Bengal presented the resolution. Later the tall <b>Minar-e-Pakistan</b> was built at that spot. It was finished in <b>1968</b>.','The Pakistan Resolution'),
  CH('B. True or false? Circle.',[['The Pakistan Resolution was passed in Lahore.',0],['Pakistan Day is on 14 August.',1],['Minar-e-Pakistan stands in Iqbal Park.',0],['The resolution asked for a separate homeland.',0]],TF));
 mo(15,'Leaders of the Movement',
  CN(['man','woman','fountain-pen'],'<b>Quaid-e-Azam Muhammad Ali Jinnah</b> led the Muslim League. <b>Allama Iqbal</b> shared the dream in his poems and speeches. <b>Liaquat Ali Khan</b> was the Quaid\'s right hand. <b>Fatima Jinnah</b> stood beside her brother. Many ordinary <b>men, women and students</b> worked hard too.','Teamwork made Pakistan'),
  MA('B. Match the leader to the fact.',['Quaid-e-Azam','Allama Iqbal','Liaquat Ali Khan','Fatima Jinnah'],['first Governor-General','national poet','first Prime Minister','Madar-e-Millat']));
 addPages(S,'The Pakistan Movement',[
  pg('The Pakistan Movement Warm-up ★','Start here if this topic is new. Look at a picture of Minar-e-Pakistan.','Say what the Pakistan Movement was and name one leader.',
   CN(['crescent-moon','handshake','star'],'Long ago, Muslims in the subcontinent wanted a <b>homeland</b> of their own. Many people worked together for years. Their leader was the <b>Quaid-e-Azam</b>. Pakistan was made on <b>14 August 1947</b>.','The Pakistan Movement'),
   CP('A. Is it true? Circle yes or no.',[['man','The Quaid-e-Azam was our leader.',0],['fountain-pen','Iqbal was a poet.',0],['airplane','Pakistan was made in 2020.',1],['handshake','People worked together.',0],['crescent-moon','Our flag has a crescent.',0],['rocket','The leaders lived on the Moon.',1]],YN),
   BK(['Quaid-e-Azam','1947','Lahore']),
   F('B. Use the words in the box.',['Pakistan was made in {{1947}}.','Our great leader was the {{Quaid-e-Azam}}.','Minar-e-Pakistan is in {{Lahore}}.'],1),
   DR('C. Draw and colour the flag of Pakistan.',40)),
  pg('The Pakistan Movement Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how the Pakistan Movement grew step by step.',
   CH('A. True or false? Circle.',[['The Muslim League was formed in Dhaka.',0],['Iqbal gave the Allahabad address in 1947.',1],['Fazlul Haq presented the Pakistan Resolution.',0],['Liaquat Ali Khan was the first Prime Minister.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Pakistan Day is on 23 March."',0],['Hina says: "The Pakistan Resolution was passed in Karachi."',1],['Omar says: "The Quaid was the first Governor-General."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['1906','1930','1940','1990'],3],['',['Quaid-e-Azam','Iqbal','Liaquat Ali Khan','Julius Caesar'],3],['',['Lahore','Dhaka','Allahabad','Rome'],3]]),
   WR('D. The leaders never gave up. Why does that matter when work is hard?',[L])),
  pg('Topic Test: The Pakistan Movement (1)','A grown-up reads the instructions and marks the test out of 20.','Check key events of the Pakistan Movement.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The Muslim League was formed in 1906.',0],['The Pakistan Resolution was passed in 1940.',0],['Pakistan was made on 25 December.',1],['Minar-e-Pakistan is in Lahore.',0],['Iqbal was the first Prime Minister.',1]],TF),
   BK(['Dhaka','Allahabad','Minto Park','14 August','Quaid-e-Azam']),
   F('2. Use the words in the box. (5 marks)',['The Muslim League was formed in {{Dhaka}}.','Iqbal spoke of a Muslim state at {{Allahabad}}.','The 1940 meeting was held at {{Minto Park}}.','Pakistan came into being on {{14 August}} 1947.','The {{Quaid-e-Azam}} led the Muslim League.'],1)),
  pg('Topic Test: The Pakistan Movement (2)','Add up your marks from both pages.','Check the leaders and dates of the Pakistan Movement.',
   MA('3. Match. (4 marks)',['1906','1930','1940','1947'],['Muslim League formed','Allahabad address','Pakistan Resolution','Pakistan made']),
   CH('4. Who was it? Circle. (3 marks)',[['The first Prime Minister',['Liaquat Ali Khan','Allama Iqbal'],0],['The national poet',['Allama Iqbal','Fazlul Haq'],0],['Madar-e-Millat',['Fatima Jinnah','Benazir Bhutto'],0]]),
   WP('5. Solve. (2 marks)',['From 1940 to 1947 is {{7}} years.','From 1906 to 1930 is {{24}} years.']),
   WR('6. Write one reason we celebrate 14 August. (1 mark)',[L]),
   HOW),
  pg('Word Mat: The Pakistan Movement','Keep this mat on the table. Read the words together.','Know the key words and dates of the Pakistan Movement.',
   CN(['calendar','scroll','crescent-moon'],'<b>1906</b> Muslim League, Dhaka · <b>1930</b> Allahabad address · <b>23 March 1940</b> Pakistan Resolution, Lahore · <b>14 August 1947</b> Pakistan','Key dates'),
   CN(['man','fountain-pen','woman'],'<b>Quaid-e-Azam</b>: leader, first Governor-General · <b>Iqbal</b>: national poet · <b>Liaquat Ali Khan</b>: first Prime Minister · <b>Fatima Jinnah</b>: Madar-e-Millat','Key people'),
   CY('Steps to Pakistan',[['handshake','1906 League'],['speaking-head','1930 speech'],['scroll','1940 Resolution'],['crescent-moon','1947 Pakistan']]),
   BK(['homeland','Muslim League','resolution','Pakistan Day','Independence Day','Minar-e-Pakistan','leader','Governor-General','Unity','Discipline']))]);

 /* ---- Topic 6: Mehrgarh ---- */
 mo(16,'The First Farmers',
  CN(['sheaf-of-rice','goat','brick'],'Mehrgarh is near the <b>Bolan Pass</b> in Balochistan. People lived there about <b>9,000 years ago</b>, long before the Indus Valley cities. Archaeologists began digging there in <b>1974</b>. They found grains of <b>barley</b>, bones of <b>goats</b>, <b>sheep</b> and <b>cattle</b>, and rooms made of <b>mud bricks</b>.','Digging up the past'),
  CH('B. True or false? Circle.',[['Mehrgarh is in Balochistan.',0],['Mehrgarh is newer than Mohenjo-daro.',1],['Their houses were made of glass.',1]],TF),
  WR('C. How do we know about people who lived so long ago?',[L]));
 mo(17,'Hunters to Farmers',
  CN(['deer','footprints','house'],'Before farming, people <b>hunted</b> animals and <b>gathered</b> fruit and seeds. They moved often to find food. When people learnt to <b>plant seeds</b> and keep <b>tame animals</b>, they could stay in one place. They built <b>villages</b> and stored grain for later.','Why farming changed life'),
  CP('B. Hunter or farmer? Circle.',[['deer','chases deer',0],['sheaf-of-rice','grows barley',1],['goat','keeps goats',1],['footprints','moves from place to place',0]],['hunter','farmer']),
  WR('C. Would you rather be a hunter or a farmer? Why?',[L]));
 mo(18,'Timeline',
  CN(['hourglass-done','brick','classical-building'],'<b>Mehrgarh</b> farmers lived about <b>9,000 years ago</b>. The <b>Indus Valley</b> city of <b>Mohenjo-daro</b> was built about <b>4,500 years ago</b>. <b>Pakistan</b> was made in <b>1947</b>. A timeline shows the oldest things first.','A long, long time'),
  SO('B. Sort. Very long ago or in the last 100 years?',['very long ago','last 100 years'],['Mehrgarh village','Mohenjo-daro','Pakistan made','Karakoram Highway'],[0,0,1,1]),
  WP('C. Solve.',['Mehrgarh began about 9,000 years ago. Mohenjo-daro was about 4,500 years ago. The gap is about {{4,500}} years.','They stored 5 jars of barley each month. In 3 months they stored {{15}} jars.']));
 addPages(S,'Mehrgarh',[
  pg('Mehrgarh Warm-up ★','Start here if this topic is new. Find Balochistan on a map of Pakistan.','Say where Mehrgarh is and how people lived there.',
   CN(['sheaf-of-rice','goat','house'],'<b>Mehrgarh</b> is a very old village in <b>Balochistan</b>. People there were some of the first <b>farmers</b>. They grew <b>wheat</b> and <b>barley</b>, kept <b>goats</b> and lived in <b>mud-brick</b> houses.','Mehrgarh'),
   CP('A. Did people at Mehrgarh have it? Circle yes or no.',[['sheaf-of-rice','barley',0],['goat','goats',0],['television','television',1],['brick','mud bricks',0],['automobile','cars',1],['ewe','sheep',0]],YN),
   BK(['Balochistan','farmers','goats']),
   F('B. Use the words in the box.',['Mehrgarh is in {{Balochistan}}.','The people were early {{farmers}}.','They kept {{goats}} and sheep.'],1),
   DR('C. Draw a mud-brick house with a goat outside.',40)),
  pg('Mehrgarh Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why Mehrgarh is important in our history.',
   CH('A. True or false? Circle.',[['Mehrgarh is older than Mohenjo-daro.',0],['Mehrgarh is near the Bolan Pass.',0],['Farmers had to move every day.',1],['Digging at Mehrgarh began in 1974.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "People at Mehrgarh hunted with guns."',1],['Bilal says: "Farming let people stay in one place."',0],['Zara says: "Mehrgarh is in Sindh."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['barley','wheat','plastic'],2],['',['goat','sheep','tiger'],2],['',['mud brick','clay pot','mobile phone'],2]]),
   WP('D. Solve.',['A farmer planted 4 rows with 9 seeds in each row. That is {{36}} seeds.']),
   WR('E. Why did farming help villages grow bigger?',[L])),
  pg('Topic Test: Mehrgarh (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Mehrgarh.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Mehrgarh is in Balochistan.',0],['People at Mehrgarh grew barley.',0],['Mehrgarh is about 100 years old.',1],['They lived in mud-brick houses.',0],['They kept lions as pets.',1]],TF),
   BK(['Bolan Pass','barley','mud bricks','archaeologists','goats']),
   F('2. Use the words in the box. (5 marks)',['Mehrgarh is near the {{Bolan Pass}}.','A crop grown there was {{barley}}.','Houses were made of {{mud bricks}}.','{{Archaeologists}} dig to find old things.','Farmers kept {{goats}} and sheep.'],1)),
  pg('Topic Test: Mehrgarh (2)','Add up your marks from both pages.','Check how life changed with farming.',
   MA('3. Match. (4 marks)',['hunter','farmer','archaeologist','timeline'],['chases wild animals','grows crops','digs up old things','shows events in order']),
   SO('4. Sort. Hunter or farmer? (3 marks)',['hunter','farmer'],['moves to find food','stores grain','plants seeds'],[0,1,1]),
   WP('5. Solve. (2 marks)',['3 houses with 4 people in each house is {{12}} people.','8 goats and 7 sheep make {{15}} animals.']),
   WR('6. Write one thing that farmers at Mehrgarh grew or kept. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Mehrgarh','Keep this mat on the table. Read the words together.','Know the key words and facts about Mehrgarh.',
   CN(['mountain','hourglass-done','pick'],'near the <b>Bolan Pass</b>, <b>Balochistan</b> · about <b>9,000 years ago</b> · older than <b>Mohenjo-daro</b> · digging began in <b>1974</b>','Where and when'),
   CN(['sheaf-of-rice','goat','brick'],'crops: <b>wheat</b>, <b>barley</b> · animals: <b>goats</b>, <b>sheep</b>, <b>cattle</b> · homes: <b>mud bricks</b> · <b>beads</b> of shell and stone','Life at Mehrgarh'),
   CY('From hunters to a village',[['deer','hunting'],['seedling','planting seeds'],['goat','keeping animals'],['house','building a village']]),
   BK(['Mehrgarh','Balochistan','Bolan Pass','farmer','hunter','barley','wheat','mud brick','archaeologist','village']),
   DR('Draw the Mehrgarh village.',65))]);

 /* ---- Topic 7: Ancient Rome ---- */
 mo(19,'Roman Facts',
  CN(['classical-building','stadium','shield'],'<b>Rome</b> is a city in <b>Italy</b> on the <b>River Tiber</b>. About <b>2,000 years ago</b> it ruled a huge empire around the <b>Mediterranean Sea</b>. Rome was ruled by <b>emperors</b>, such as <b>Augustus</b>. Roman soldiers carried big <b>shields</b>. The <b>Colosseum</b> could hold about <b>50,000</b> people.','The Roman Empire'),
  CH('B. True or false? Circle.',[['Rome is in Italy.',0],['Romans spoke Urdu.',1],['Rome was ruled by emperors.',0],['The Colosseum was a big arena.',0]],TF),
  WP('C. Solve.',['A road was 100 km long. Romans built 25 km more. Now it is {{125}} km long.']));
 mo(20,'Rome Today',
  CN(['spiral-calendar','writing-hand','bridge-at-night'],'Romans counted with letters: <b>I</b> = 1, <b>V</b> = 5, <b>X</b> = 10, <b>L</b> = 50, <b>C</b> = 100. Many English words come from <b>Latin</b>, like <b>aqua</b> (water). The months <b>July</b> and <b>August</b> are named after <b>Julius Caesar</b> and <b>Augustus</b>.','Roman ideas we still use'),
  F('B. Write the number.',['III = {{3}}','VI = {{6}}','IX = {{9}}','XII = {{12}}','XX = {{20}}','XV = {{15}}'],3),
  CH('C. Circle the Roman number.',[['7',['VII','XI'],0],['11',['XI','IX'],0],['4',['IV','VI'],0]]),
  WR('D. Where can you see Roman numbers today? Name one place.',[L]));
 mo(21,'Design an Arch',
  CN(['bridge-at-night','brick','potable-water'],'An <b>arch</b> is a curved shape made of stones. The middle stone at the top is the <b>keystone</b>. It locks the others in place, so the arch is very strong. Romans used arches for <b>bridges</b>, gates and <b>aqueducts</b>.','Strong Roman arches'),
  F('B. Fill in.',['The top stone of an arch is the {{keystone}}.','Aqueducts carried {{water}} to cities.'],1),
  WP('C. Solve.',['An aqueduct had 3 rows of 8 arches. That is {{24}} arches.']));
 addPages(S,'Ancient Rome',[
  pg('Ancient Rome Warm-up ★','Start here if this topic is new. Find Italy on a world map.','Say where Rome is and name two Roman ideas.',
   CN(['classical-building','stadium','bridge-at-night'],'<b>Rome</b> is a city in <b>Italy</b>. Long ago the Romans built <b>roads</b>, <b>bridges</b> and a giant arena called the <b>Colosseum</b>. They spoke <b>Latin</b>.','Ancient Rome'),
   CP('A. Did the Romans have it? Circle yes or no.',[['bridge-at-night','stone bridges',0],['stadium','a big arena',0],['laptop','laptops',1],['shield','shields',0],['airplane','aeroplanes',1],['horse','horses',0]],YN),
   BK(['Italy','roads','Latin']),
   F('B. Use the words in the box.',['Rome is in {{Italy}}.','Romans built long, straight {{roads}}.','Romans spoke {{Latin}}.'],1),
   DR('C. Draw a Roman soldier with a shield.',40)),
  pg('Ancient Rome Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how Roman ideas are still used today.',
   CH('A. True or false? Circle.',[['X is 10 in Roman numbers.',0],['August is named after Augustus.',0],['The keystone is at the bottom of an arch.',1],['Aqueducts carried water.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "IV is six."',1],['Hina says: "Many English words come from Latin."',0],['Omar says: "Rome is in Egypt."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['I','V','X','7'],3],['',['Colosseum','aqueduct','arch','Minar-e-Pakistan'],3],['',['Augustus','Julius Caesar','Akbar'],2]]),
   F('D. Work it out. Write the number.',['XI + V = {{16}}','X − III = {{7}}','XX + X = {{30}}'],3),
   WR('E. Which Roman idea is the most useful today? Why?',[L])),
  pg('Topic Test: Ancient Rome (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Ancient Rome.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Rome is on the River Tiber.',0],['Romans built aqueducts.',0],['Romans had mobile phones.',1],['The Colosseum was a huge arena.',0],['Romans spoke Chinese.',1]],TF),
   BK(['Italy','emperors','keystone','Latin','July']),
   F('2. Use the words in the box. (5 marks)',['Rome is a city in {{Italy}}.','Rome was ruled by {{emperors}}.','The {{keystone}} holds an arch together.','The Romans spoke {{Latin}}.','The month {{July}} is named after Julius Caesar.'],1)),
  pg('Topic Test: Ancient Rome (2)','Add up your marks from both pages.','Check Roman numbers and Roman ideas.',
   MA('3. Match. (4 marks)',['aqueduct','Colosseum','arch','road'],['carried water','a big arena','a strong curved shape','long and straight']),
   F('4. Write the number. (3 marks)',['V = {{5}}','VIII = {{8}}','X = {{10}}'],3),
   WP('5. Solve. (2 marks)',['A soldier walked 20 km a day for 3 days. He walked {{60}} km.','XII children and V more make {{17}} children.']),
   WR('6. Write one Roman idea we still use today. (1 mark)',[L,L]),
   HOW),
  pg('Word Mat: Ancient Rome','Keep this mat on the table. Read the words together.','Know the key words and facts about Ancient Rome.',
   CN(['classical-building','water-wave','crown'],'<b>Rome</b>, <b>Italy</b>, on the <b>River Tiber</b> · about <b>2,000 years ago</b> · ruled by <b>emperors</b> · around the <b>Mediterranean Sea</b>','Where and when'),
   CN(['stadium','bridge-at-night','writing-hand'],'<b>Colosseum</b>: arena · <b>aqueduct</b>: water bridge · <b>arch</b> and <b>keystone</b> · <b>Latin</b> · Roman numbers: <b>I</b> 1, <b>V</b> 5, <b>X</b> 10, <b>L</b> 50, <b>C</b> 100','Roman ideas'),
   CY('How water reached Rome',[['mountain','hills'],['potable-water','aqueduct'],['bridge-at-night','arches'],['classical-building','city fountains']]),
   BK(['Rome','Italy','emperor','Latin','Colosseum','aqueduct','arch','keystone','road','Roman numerals']),
   DR('Write your age in Roman numbers.',40))]);

 /* ---- Topic 8: The Silk Road ---- */
 mo(22,'Trade Routes',
  CN(['camel','desert','snow-capped-mountain'],'The Silk Road began about <b>2,000 years ago</b>. Traders travelled in long lines of camels called <b>caravans</b>. They crossed hot <b>deserts</b> and high <b>mountains</b>. At night they rested at inns called <b>caravanserais</b>. Few traders went all the way. Goods were passed from city to city, like <b>Samarkand</b> and <b>Kashgar</b>.','Life on the road'),
  CH('B. True or false? Circle.',[['A caravan is a line of camels and traders.',0],['Traders rested at caravanserais.',0],['Every trader went from China to Europe.',1]],TF),
  WR('C. Why did traders travel together in caravans?',[L]));
 mo(23,'What Travelled?',
  CN(['t-shirt','teacup-without-handle','horse'],'From <b>China</b> came <b>silk</b>, <b>tea</b>, <b>paper</b> and fine pots called <b>porcelain</b>. From the west came <b>glass</b>, <b>gold</b>, <b>wool</b> and strong <b>horses</b>. <b>Spices</b> such as pepper came from South Asia. <b>Ideas</b>, stories and new ways of making things travelled too.','Goods and ideas'),
  CP('B. Did it come from China? Circle yes or no.',[['t-shirt','silk',0],['teacup-without-handle','porcelain cups',0],['horse','strong horses',1],['gem-stone','glass beads',1]],YN),
  WP('C. Solve.',['A caravan had 5 rows of 6 camels. That is {{30}} camels.']));
 mo(24,"Trader's Diary",
  CN(['camel','snow-capped-mountain','motorway'],'Some Silk Road routes passed through <b>Gandhara</b> and <b>Taxila</b> in today\'s Pakistan. Today the <b>Karakoram Highway</b> joins Pakistan and China at the <b>Khunjerab Pass</b>, one of the highest border crossings in the world. Trucks now carry goods where camels once walked.','The Silk Road and Pakistan'),
  SO('B. Sort. Silk Road long ago or today?',['long ago','today'],['camel caravan','truck','caravanserai','highway hotel'],[0,1,0,1]),
  WP('C. Solve.',['A caravan walked 30 km a day. In 5 days it walked {{150}} km.','A truck carries 40 boxes. 3 trucks carry {{120}} boxes.']));
 addPages(S,'The Silk Road',[
  pg('The Silk Road Warm-up ★','Start here if this topic is new. Find China and Pakistan on a map.','Say what the Silk Road was and name two things traders carried.',
   CN(['camel','t-shirt','world-map'],'The <b>Silk Road</b> was a set of long trade routes. It joined <b>China</b> to lands far to the west. Traders rode <b>camels</b> and carried <b>silk</b>, <b>spices</b> and <b>paper</b>.','The Silk Road'),
   CP('A. Did it travel on the Silk Road? Circle yes or no.',[['t-shirt','silk',0],['hot-pepper','spices',0],['mobile-phone','mobile phones',1],['roll-of-paper','paper',0],['television','televisions',1],['teapot','tea',0]],YN),
   BK(['China','camels','silk']),
   F('B. Use the words in the box.',['The Silk Road started in {{China}}.','Traders rode {{camels}}.','Soft cloth from silkworms is {{silk}}.'],1),
   DR('C. Draw a camel carrying bags of silk.',40)),
  pg('The Silk Road Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how the Silk Road joined people and ideas.',
   CH('A. True or false? Circle.',[['The Silk Road was one single road.',1],['Paper travelled west on the Silk Road.',0],['Horses came to China from the west.',0],['The Karakoram Highway is near an old route.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "Traders drove trucks on the old Silk Road."',1],['Bilal says: "Ideas travelled as well as goods."',0],['Zara says: "Caravanserais were inns for traders."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['silk','tea','porcelain','petrol'],3],['',['Samarkand','Kashgar','Taxila','London'],3],['',['camel','horse','donkey','aeroplane'],3]]),
   WR('D. How is trade today different from the Silk Road?',[L])),
  pg('Topic Test: The Silk Road (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about the Silk Road.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Silk came from China.',0],['Traders used camels.',0],['The Silk Road was built last year.',1],['Spices travelled on the Silk Road.',0],['Traders flew in aeroplanes.',1]],TF),
   BK(['caravan','caravanserai','porcelain','Khunjerab','ideas']),
   F('2. Use the words in the box. (5 marks)',['A line of camels and traders is a {{caravan}}.','Traders rested at a {{caravanserai}}.','Fine Chinese pots are called {{porcelain}}.','The {{Khunjerab}} Pass joins Pakistan and China.','Stories and {{ideas}} travelled too.'],1)),
  pg('Topic Test: The Silk Road (2)','Add up your marks from both pages.','Check goods, places and journeys on the Silk Road.',
   MA('3. Match. (4 marks)',['silk','horses','Taxila','Karakoram Highway'],['soft cloth from China','came from the west','an old city in Pakistan','a road to China today']),
   SO('4. Sort. Long ago or today? (3 marks)',['long ago','today'],['camel caravan','container truck','caravanserai'],[0,1,0]),
   WP('5. Solve. (2 marks)',['4 camels each carry 5 bags. That is {{20}} bags.','A trader had 50 coins and spent 20. He had {{30}} coins left.']),
   WR('6. Write one thing that travelled on the Silk Road. (1 mark)',[L]),
   HOW),
  pg('Word Mat: The Silk Road','Keep this mat on the table. Read the words together.','Know the key words and facts about the Silk Road.',
   CN(['world-map','camel','snow-capped-mountain'],'began about <b>2,000 years ago</b> · from <b>China</b> to lands in the west · <b>deserts</b> and <b>mountains</b> · <b>Gandhara</b>, <b>Taxila</b> · today the <b>Karakoram Highway</b>','Where and when'),
   CN(['t-shirt','teacup-without-handle','hot-pepper'],'east to west: <b>silk</b>, <b>tea</b>, <b>paper</b>, <b>porcelain</b> · west to east: <b>horses</b>, <b>glass</b>, <b>gold</b>, <b>wool</b> · <b>spices</b> and <b>ideas</b>','What travelled'),
   CY('A trader\'s journey',[['camel','load camels'],['desert','cross deserts'],['snow-capped-mountain','climb passes'],['handshake','trade goods']]),
   BK(['Silk Road','trade','trader','caravan','caravanserai','silk','spices','porcelain','Karakoram','Khunjerab']),
   DR('Draw your own Silk Road journey.',45))]);
});

/* ---- Depth batch D99: Grade 3 History topics 9 to 12 ---- */
DEPTH.push(({addPages})=>{const S='g3-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 9: Muslim scientists ---- */
 mo(25,'Who Did What?',
  CN(['books','globe-showing-europe-africa','scroll'],"About 1,200 years ago, <b>Baghdad</b> was a great city of learning. Its library, the <b>House of Wisdom</b>, gathered books from Greece, Persia and India. Scholars <b>translated</b> them into Arabic, tested the ideas and added new ones.","The golden age of learning"),
  BK(['Al-Khwarizmi','Ibn Sina','Ibn al-Haytham','Al-Biruni']),
  FP('B. Who am I? Write the name.',[['abacus','My book gave us the word algebra. {{Al-Khwarizmi}}'],['pill','I wrote the Canon of Medicine. {{Ibn Sina}}'],['eye','I showed that light goes into our eyes. {{Ibn al-Haytham}}'],['globe-with-meridians','I measured the Earth in Punjab. {{Al-Biruni}}']],2));
 mo(26,'Al-Biruni in Pakistan',
  CN(['snow-capped-mountain','triangular-ruler','globe-with-meridians'],"Al-Biruni was born in <b>973</b> in Central Asia. He came to our land with Sultan <b>Mahmud of Ghazni</b> and learnt <b>Sanskrit</b>. At <b>Nandana Fort</b> in the Salt Range, he measured the <b>height</b> of a hill. From the top he measured how far down the <b>horizon</b> dipped. Then with clever <b>maths</b> he worked out the size of the Earth.","How he did it"),
  BK(['height','top','horizon','maths']),
  F('B. His method, step by step. Use the words in the box.',['First, measure the {{height}} of the hill.','Next, climb to the {{top}}.','Then measure the angle down to the {{horizon}}.','Last, use {{maths}} to work out the size of the Earth.'],1));
 mo(27,'Be a Scientist',
  CN(['eye','light-bulb','candle'],"Long ago many people thought our eyes sent out rays to see things. <b>Ibn al-Haytham</b>, born in <b>Basra</b> about 1,000 years ago, did not just believe it. He <b>tested</b> it. In a dark room with a tiny hole in the wall, light from outside made an <b>upside-down picture</b> on the opposite wall. He showed that we see because <b>light goes into our eyes</b>. Testing ideas like this is called the <b>scientific method</b>.","Ibn al-Haytham tested ideas"),
  BK(['question','guess','test','record','found']),
  CY('B. The steps of a scientist. Fill in the missing words.',[['red-question-mark','Ask a {{question}}'],['thought-balloon','Make a {{guess}}'],['test-tube','Do a fair {{test}}'],['eyes','Watch and {{record}}'],['check-mark-button','Say what you {{found}}']]));
 addPages(S,'Muslim scientists',[
  pg('Muslim Scientists Warm-up ★','Start here if this topic is new. Talk about what a scientist does.','Name one Muslim scientist and say what he found out.',
   CN(['scientist','books','light-bulb'],'Long ago, Muslim scientists asked questions about <b>numbers</b>, the <b>body</b>, <b>light</b> and the <b>Earth</b>. They read many books and did careful tests. Their ideas still help us today.','Scientists of long ago'),
   CP('A. Is it true? Circle yes or no.',[['scientist','Scientists ask questions.',0],['test-tube','Scientists test their ideas.',0],['books','They read many books.',0],['sleeping-face','Scientists never think.',1],['eye','Ibn al-Haytham studied light.',0],['pizza','Ibn Sina wrote about pizza.',1]],YN),
   BK(['algebra','medicine','Earth']),
   F('B. Use the words in the box.',['Al-Khwarizmi gave us {{algebra}}.','Ibn Sina wrote about {{medicine}}.','Al-Biruni measured the {{Earth}}.'],1),
   DR('C. Draw a scientist doing a test.',40)),
  pg('Muslim Scientists Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how Muslim scientists tested and shared ideas.',
   CH('A. True or false? Circle.',[['Al-Biruni measured the Earth at Nandana Fort.',0],['Ibn al-Haytham said our eyes send out rays.',1],['The House of Wisdom was a big library.',0],['Al-Biruni wrote Kitab al-Hind about India.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Ibn Sina wrote the Canon of Medicine."',0],['Hina says: "Al-Khwarizmi studied light and eyes."',1],['Omar says: "A scientist tests an idea before believing it."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Ibn Sina','Al-Biruni','Ibn al-Haytham','Babur'],3],['',['Baghdad','Cordoba','Bukhara','Islamabad'],3],['',['question','guess','test','nap'],3]]),
   WR('D. Why is it better to test an idea than just believe it?',[L])),
  pg('Topic Test: Muslim Scientists (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Muslim scientists.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Al-Khwarizmi worked in Baghdad.',0],['Ibn Sina was a doctor.',0],['Al-Biruni measured the Earth in Punjab.',0],['Ibn al-Haytham studied sound only.',1],['The House of Wisdom was a hospital.',1]],TF),
   BK(['algebra','Canon','light','Nandana','Sanskrit']),
   F('2. Use the words in the box. (5 marks)',['Al-Khwarizmi\'s book gave us the word {{algebra}}.','Ibn Sina wrote the {{Canon}} of Medicine.','Ibn al-Haytham showed that {{light}} goes into our eyes.','Al-Biruni measured the Earth at {{Nandana}} Fort.','Al-Biruni learnt {{Sanskrit}} to read Indian books.'],1)),
  pg('Topic Test: Muslim Scientists (2)','Add up your marks from both pages.','Check the scientists, their work and the scientific method.',
   MA('3. Match. (4 marks)',['Al-Khwarizmi','Ibn Sina','Ibn al-Haytham','Al-Biruni'],['numbers and algebra','medicine','light and eyes','size of the Earth']),
   CH('4. Which step comes first? Circle. (3 marks)',[['',['ask a question','say what you found'],0],['',['make a guess','do a test'],0],['',['do a test','ask a question'],1]]),
   WP('5. Solve. (2 marks)',['Al-Biruni was born in 973 and Ibn Sina in 980: {{7}} years apart.','A scientist tests 4 plants for 5 days: {{20}} checks.']),
   WR('6. Write one question you would like to test. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Muslim Scientists','Keep this mat on the table. Read the words together.','Know the key words and people of this topic.',
   CN(['abacus','pill','eye','globe-with-meridians'],'<b>Al-Khwarizmi</b>: algebra, Baghdad · <b>Ibn Sina</b>: Canon of Medicine · <b>Ibn al-Haytham</b>: light and the eye, born in Basra · <b>Al-Biruni</b> (born 973): measured the Earth at Nandana Fort, wrote Kitab al-Hind','Key people'),
   CN(['books','classical-building'],'<b>House of Wisdom</b>: a great library in Baghdad · <b>translate</b>: change words into another language · <b>experiment</b>: a fair test of an idea','Key ideas'),
   CY('The scientific method',[['red-question-mark','question'],['thought-balloon','guess'],['test-tube','test'],['eyes','record'],['check-mark-button','result']]),
   NO('<b>Remember</b>: Ibn al-Haytham taught that we should check what we read, not just believe it. Ask, test and share!'),
   BK(['scientist','experiment','algebra','medicine','light','measure','horizon','translate','library','question']))]);

 /* ---- Topic 10: Independence in 1947 ---- */
 mo(28,'1947',
  CN(['spiral-calendar','scroll','crescent-moon'],"On <b>3 June 1947</b> the British announced a plan to divide British India. Pakistan came into being on <b>14 August 1947</b>. At first Pakistan had two parts, <b>West Pakistan</b> and <b>East Pakistan</b>, about 1,600 km apart. <b>Liaquat Ali Khan</b> became the first Prime Minister. The new country had to set up offices, a bank and an army almost from nothing.","A new country"),
  MA('B. Match.',['3 June 1947','14 August 1947','Liaquat Ali Khan','Karachi'],['the plan was announced','Pakistan came into being','first Prime Minister','first capital']));
 mo(29,'Then and Now',
  CN(['triangular-flag','crescent-moon','star'],"Our flag was chosen on <b>11 August 1947</b>. The <b>dark green</b> part stands for the Muslim majority and the <b>white</b> stripe for minorities. The <b>crescent</b> stands for progress and the <b>star</b> for light and knowledge. Our national anthem, written by <b>Hafeez Jalandhari</b>, was approved in <b>1954</b>.","Signs of a new nation"),
  CP('B. Circle 1947 or now.',[['ship','Karachi is the capital.',0],['classical-building','Islamabad is the capital.',1],['locomotive','Families crowd onto trains to reach new homes.',0],['mobile-phone','News comes on mobile phones.',1],['radio','People hear the news on the radio.',0],['motorway','Motorways join big cities.',1]],['1947','now']));
 mo(30,'Ask an Elder',
  CN(['old-woman','speech-balloon','memo'],"History is not only in books. When a grandparent tells you what they saw, that is called <b>oral history</b>. Their story is a <b>primary source</b>: it comes from someone who was there. Old photos, letters and tickets are primary sources too. Ask kindly, listen well and write down what you hear.","Oral history"),
  CH('B. Is it a good interview question? Circle yes or no.',[['What games did you play as a child?',0],['What was your school like?',0],['What do you remember about 14 August?',0],['Can I have your phone now?',1]],YN),
  CH('C. Is it a primary source? Circle yes or no.',[['an old train ticket',0],['a cartoon made last year',1],['a letter written in 1947',0]],YN));
 addPages(S,'Independence in 1947',[
  pg('Independence in 1947 Warm-up ★','Start here if this topic is new. Look at the flag of Pakistan together.','Say when Pakistan was made and how we celebrate it.',
   CN(['crescent-moon','triangular-flag','party-popper'],'Pakistan was made on <b>14 August 1947</b>. Our leader was the <b>Quaid-e-Azam</b>. Every year on 14 August we raise the <b>flag</b>, sing the <b>national anthem</b> and celebrate <b>Independence Day</b>.','Our Independence Day'),
   CP('A. Is it true? Circle yes or no.',[['triangular-flag','Our flag is green and white.',0],['crescent-moon','Our flag has a crescent.',0],['snowman','Independence Day is in December.',1],['man','The Quaid-e-Azam was our leader.',0],['locomotive','Many families moved by train in 1947.',0],['rocket','In 1947 people flew in rockets.',1]],YN),
   BK(['14 August','green','Karachi']),
   F('B. Use the words in the box.',['Independence Day is on {{14 August}}.','Our flag is dark {{green}} and white.','The first capital was {{Karachi}}.'],1),
   DR('C. Draw how your family celebrates 14 August.',40)),
  pg('Independence in 1947 Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why 1947 was a time of hope and hardship.',
   CH('A. True or false? Circle.',[['The 3 June Plan came before independence.',0],['Liaquat Ali Khan was the first Governor-General.',1],['Pakistan once had an East and a West part.',0],['The star on our flag stands for light and knowledge.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Islamabad was our first capital."',1],['Hina says: "Hafeez Jalandhari wrote our national anthem."',0],['Omar says: "The flag was chosen on 11 August 1947."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['crescent','star','white stripe','tiger'],3],['',['letter','old photo','ticket','video game'],3]]),
   WR('D. Why was 1947 a time of both hope and hardship?',[L])),
  pg('Topic Test: Independence in 1947 (1)','A grown-up reads the instructions and marks the test out of 20.','Check key facts about 1947.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Pakistan was made on 14 August 1947.',0],['Karachi was the first capital.',0],['The Quaid-e-Azam was the first Governor-General.',0],['Our flag is red and blue.',1],['Nobody moved home in 1947.',1]],TF),
   BK(['Liaquat Ali Khan','3 June','minorities','Hafeez Jalandhari','primary source']),
   F('2. Use the words in the box. (5 marks)',['The plan to divide British India came on {{3 June}} 1947.','The first Prime Minister was {{Liaquat Ali Khan}}.','The white stripe stands for {{minorities}}.','{{Hafeez Jalandhari}} wrote the national anthem.','A letter from 1947 is a {{primary source}}.'],1)),
  pg('Topic Test: Independence in 1947 (2)','Add up your marks from both pages.','Check the flag, dates and oral history.',
   MA('3. Match the part of the flag. (4 marks)',['dark green','white','crescent','star'],['Muslim majority','minorities','progress','light and knowledge']),
   CH('4. Circle 1947 or now. (3 marks)',[['Islamabad is the capital.',1],['Karachi is the capital.',0],['News on mobile phones.',1]],['1947','now']),
   WP('5. Solve. (2 marks)',['Pakistan was made in 1947. It turned 75 in {{2022}}.','From 1947 to 2026 is {{79}} years.']),
   WR('6. Write one question to ask an elder about the past. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Independence in 1947','Keep this mat on the table. Read the words together.','Know the key words and dates of 1947.',
   CN(['spiral-calendar','scroll','crescent-moon'],'<b>3 June 1947</b>: the plan · <b>11 August 1947</b>: flag chosen · <b>14 August 1947</b>: Pakistan · <b>1954</b>: national anthem approved','Key dates'),
   CN(['man','triangular-flag','classical-building'],'<b>Quaid-e-Azam</b>: first Governor-General · <b>Liaquat Ali Khan</b>: first Prime Minister · <b>Karachi</b>: first capital · <b>Islamabad</b>: capital today','Key people and places'),
   CY('Our flag',[['green-square','green: Muslim majority'],['white-circle','white: minorities'],['crescent-moon','crescent: progress'],['star','star: light and knowledge']]),
   BK(['independence','freedom','capital','migrate','refugee','flag','anthem','oral history','primary source','celebrate']))]);

 /* ---- Topic 11: The Mughal empire ---- */
 mo(31,'Who Were the Mughals?',
  CN(['horse','crown','scroll'],"Babur came from <b>Fergana</b> in Central Asia (now in Uzbekistan). He was related to the great conquerors <b>Timur</b> and <b>Genghis Khan</b>. At the First Battle of <b>Panipat</b> in 1526 he defeated <b>Ibrahim Lodi</b>, the Sultan of Delhi. Babur wrote the story of his own life, the <b>Baburnama</b>, and he loved gardens.","Babur"),
  WP('B. Solve.',['Babur won at Panipat in 1526 and died in 1530. He ruled for {{4}} years.','The Battle of Panipat was {{500}} years before 2026.']));
 mo(32,'The Great Mughals',
  CN(['crown','castle','deer'],"<b>Humayun</b> lost his throne to <b>Sher Shah Suri</b> in 1540 and won it back in 1555. Sher Shah built <b>Rohtas Fort</b> near Jhelum and made a silver coin called the <b>rupiya</b>; our rupee gets its name from it. <b>Jahangir</b> built the <b>Hiran Minar</b> in Sheikhupura in memory of his pet antelope.","More about the emperors"),
  MA('B. Match the emperor to the fact.',['Humayun','Akbar','Jahangir','Shah Jahan'],['lost and won back his throne','became emperor at 13','built Hiran Minar','built the Taj Mahal']));
 mo(33,'Akbar the Great',
  CN(['books','musical-notes','classical-building'],"Akbar could not read well, but he loved books and had them <b>read aloud</b> to him. His library had thousands of books. His court had nine famous people called the <b>Nine Jewels</b>, such as <b>Abul Fazl</b>, who wrote the Akbarnama, <b>Birbal</b>, famous for his wit, and the singer <b>Tansen</b>. Akbar also built a new city, <b>Fatehpur Sikri</b>.","Akbar's court"),
  CH('B. True or false? Circle.',[['Akbar loved having books read to him.',0],['Tansen was a famous singer.',0],['Abul Fazl wrote the Akbarnama.',0],['Akbar built Islamabad.',1]],TF));
 mo(34,'Mughal Buildings in Pakistan',
  CN(['mosque','castle','classical-building'],"For more than 300 years the <b>Badshahi Mosque</b> was the biggest mosque in the world. The <b>Wazir Khan Mosque</b> in Lahore is famous for its colourful tiles. The <b>Shah Jahan Mosque</b> in Thatta has 93 domes.","Famous buildings"),
  BK(['Lahore','Thatta','Sheikhupura']),
  FP('B. Write the city.',[['mosque','Badshahi Mosque: {{Lahore}}'],['mosque','Shah Jahan Mosque: {{Thatta}}'],['deer','Hiran Minar: {{Sheikhupura}}'],['mosque','Wazir Khan Mosque: {{Lahore}}']],2));
 mo(35,'Mughal Gardens',
  CN(['droplet','national-park','sunflower'],"The Persian words <b>char bagh</b> mean \"four gardens\". The <b>Shalimar Gardens</b> in Lahore were built for <b>Shah Jahan</b> in 1641 and 1642. They have <b>three terraces</b>, one above the other, and about <b>410 fountains</b>. A canal brought the water. The gardens cooled the air on hot summer days.","Shalimar Gardens"),
  WP('B. Solve.',['A garden has 4 parts. Each part has 6 trees. There are {{24}} trees.','A pool has 3 rows of 9 fountains. There are {{27}} fountains.']));
 mo(36,'Arts and Crafts',
  CN(['artist-palette','paintbrush','gem-stone'],"Mughal painters made tiny pictures called <b>miniatures</b>, with brushes of just a few squirrel hairs. Colours came from <b>stones, plants and minerals</b>. <b>Calligraphers</b> wrote beautiful letters. Builders set coloured stones into white marble; this is called <b>pietra dura</b>. Tile makers made bright glazed <b>kashi</b> tiles.","Mughal arts"),
  MA('B. Match the craft to what it is.',['miniature','calligraphy','pietra dura','kashi tiles'],['a tiny detailed painting','beautiful handwriting','coloured stones set in marble','bright glazed tiles']));
 mo(37,'Life at Court',
  CN(['classical-building','crown','bell'],"In the <b>Diwan-e-Aam</b> (Hall of Public Audience) the emperor listened to ordinary people. In the <b>Diwan-e-Khas</b> he met important guests. Each morning he showed himself at a window called the <b>jharokha</b>. Jahangir wrote that he hung a <b>Chain of Justice</b> with bells that anyone could ring to ask for help.","At the emperor's court"),
  MA('B. Match.',['Diwan-e-Aam','Diwan-e-Khas','jharokha','Chain of Justice'],['hall for ordinary people','hall for important guests','window where the emperor appeared','bells anyone could ring']));
 mo(38,'Mughal Timeline Maths',
  NO("Akbar ruled from 1556 to 1605. Jahangir ruled from 1605 to 1627. Shah Jahan ruled from 1628 to 1658. Aurangzeb ruled from 1658 to 1707."),
  WP('B. Solve.',['Akbar ruled for {{49}} years.','Jahangir ruled for {{22}} years.','Shah Jahan ruled for {{30}} years.','Aurangzeb ruled for {{49}} years.','Who ruled longer, Shah Jahan or Jahangir? {{Shah Jahan}}']));
 mo(39,'The End of the Empire',
  NO("<b>Bahadur Shah Zafar</b> was also a poet who wrote in Urdu. After 1857 the British sent him far away to <b>Rangoon</b> (now Yangon in Myanmar), where he died in 1862."));
 mo(40,'Be a Historian',
  CN(['crown','mosque','artist-palette'],"The Mughals ruled from <b>1526</b> to <b>1857</b>. Persian at their court mixed with local languages and helped <b>Urdu</b> grow.","Why the Mughals matter"),
  CH('B. Odd one out. Circle the one that is different.',[['',['Babur','Akbar','Aurangzeb','Iqbal'],3],['',['Badshahi Mosque','Shalimar Gardens','Lahore Fort','Faisal Mosque'],3]]));
 addPages(S,'The Mughal empire',[
  pg('The Mughal Empire Warm-up ★','Start here if this topic is new. Look at a picture of the Badshahi Mosque.','Say who the Mughals were and name one Mughal building.',
   CN(['crown','mosque','national-park'],'The <b>Mughals</b> were kings called <b>emperors</b>. They ruled our land for more than 300 years. They built beautiful <b>mosques</b>, <b>forts</b> and <b>gardens</b>. Many of them are in <b>Lahore</b>.','The Mughals'),
   CP('A. Is it true? Circle yes or no.',[['crown','The Mughals were emperors.',0],['mosque','They built the Badshahi Mosque.',0],['national-park','Mughal gardens had fountains.',0],['airplane','Babur came by aeroplane.',1],['elephant','Mughals rode elephants in parades.',0],['robot','Robots painted Mughal pictures.',1]],YN),
   BK(['Babur','Lahore','Shalimar']),
   F('B. Use the words in the box.',['The first Mughal emperor was {{Babur}}.','The Badshahi Mosque is in {{Lahore}}.','The {{Shalimar}} Gardens have many fountains.'],1),
   DR('C. Draw a Mughal dome or a fountain.',40)),
  pg('The Mughal Empire Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain what the Mughals did and put the emperors in order.',
   CH('A. True or false? Circle.',[['Babur defeated Ibrahim Lodi at Panipat.',0],['Akbar became emperor when he was 30.',1],['Sher Shah Suri built Rohtas Fort.',0],['Bahadur Shah Zafar was the last Mughal emperor.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "The Taj Mahal is in Lahore."',1],['Hina says: "Jahangir built Hiran Minar for his pet antelope."',0],['Omar says: "Aurangzeb came after Shah Jahan."',0]],YN),
   CH('C. Who came first? Circle. (Think about the order.)',[['',['Akbar','Jahangir'],0],['',['Aurangzeb','Humayun'],1],['',['Shah Jahan','Babur'],1]]),
   WR('D. Which Mughal building would you like to visit, and why?',[L,L])),
  pg('Topic Test: The Mughal Empire (1)','A grown-up reads the instructions and marks the test out of 20.','Check key facts about the Mughal empire.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Babur won at Panipat in 1526.',0],['Akbar became emperor at 13.',0],['Shah Jahan built the Shalimar Gardens.',0],['The Mughals spoke Chinese at court.',1],['Aurangzeb was the first Mughal emperor.',1]],TF),
   BK(['Badshahi','char bagh','miniature','Diwan-e-Aam','Rangoon']),
   F('2. Use the words in the box. (5 marks)',['Aurangzeb built the {{Badshahi}} Mosque.','A garden in four parts is a {{char bagh}}.','A tiny, detailed painting is a {{miniature}}.','Ordinary people met the emperor in the {{Diwan-e-Aam}}.','Bahadur Shah Zafar was sent to {{Rangoon}}.'],1)),
  pg('Topic Test: The Mughal Empire (2)','Add up your marks from both pages.','Check the emperors, buildings and arts.',
   MA('3. Match the emperor to the building. (4 marks)',['Akbar','Jahangir','Shah Jahan','Aurangzeb'],['rebuilt Lahore Fort','Hiran Minar','Shalimar Gardens','Badshahi Mosque']),
   CH('4. Mughal or modern? Circle. (3 marks)',[['a miniature painting',0],['a video game',1],['a jharokha window',0]],['Mughal','modern']),
   WP('5. Solve. (2 marks)',['Jahangir ruled from 1605 to 1627: {{22}} years.','3 rows of 8 fountains: {{24}} fountains.']),
   WR('6. Write one thing the Mughals left for us. (1 mark)',[L]),
   HOW),
  pg('Word Mat: The Mughal Empire','Keep this mat on the table. Read the words together.','Know the key words, people and places of the Mughal empire.',
   CN(['crown'],'<b>Babur</b> 1526 · <b>Humayun</b> · <b>Akbar</b> 1556 to 1605 · <b>Jahangir</b> 1605 to 1627 · <b>Shah Jahan</b> 1628 to 1658 · <b>Aurangzeb</b> 1658 to 1707 · last emperor <b>Bahadur Shah Zafar</b>','The emperors'),
   CN(['mosque','castle','national-park'],'<b>Badshahi Mosque</b>, <b>Lahore Fort</b>, <b>Shalimar Gardens</b>, <b>Wazir Khan Mosque</b>, <b>Tomb of Jahangir</b> (all in or near Lahore) · <b>Shah Jahan Mosque</b>, Thatta · <b>Hiran Minar</b>, Sheikhupura','Mughal places in Pakistan'),
   CY('Mughal arts',[['artist-palette','miniature'],['writing-hand','calligraphy'],['gem-stone','pietra dura'],['national-park','char bagh']]),
   NO('<b>Timeline</b>: 1526 Panipat · 1556 Akbar · 1641 Shalimar Gardens · 1673 Badshahi Mosque · 1857 end of the empire'),
   BK(['emperor','empire','court','noble','Persian','miniature','calligraphy','fountain','terrace','dome']))]);

 /* ---- Topic 12: Sir Syed Ahmad Khan ---- */
 mo(41,'Who Was Sir Syed?',
  CN(['old-woman','books','balance-scale'],"Sir Syed's mother, <b>Aziz-un-Nisa</b>, taught him to be honest, kind and hard-working. In <b>1838</b> he began work in the courts of the East India Company and later became a <b>judge</b>. In <b>1847</b> he wrote <b>Asar-us-Sanadid</b>, a book about the old buildings of Delhi.","Growing up"),
  WP('B. Solve.',['He began work in 1838. He was {{21}} years old.','He wrote Asar-us-Sanadid in 1847, when he was {{30}}.']));
 mo(42,"Sir Syed's Timeline",
  MA('B. Match the year to the event.',['1869','1870','1877','1888'],['visits England','starts Tahzib-ul-Akhlaq','the school becomes a college','is given the title Sir']));
 mo(43,'After 1857',
  CN(['scroll','handshake','fountain-pen'],"In <b>1857</b> Sir Syed was a judge at <b>Bijnor</b>, and during the fighting he helped save lives. In <b>1859</b> he wrote <b>Asbab-e-Baghawat-e-Hind</b> (The Causes of the Indian Revolt). He said the war happened partly because the rulers did not understand the people, and the people had no voice in the government.","A brave book"),
  CH('B. True or false? Circle.',[['Sir Syed wrote a book about the causes of the war.',0],['He thought rulers and people should understand each other.',0],['He said Muslims should stop learning.',1]],TF));
 mo(44,'Aligarh College',
  CN(['school','calendar','cricket-game'],"The school opened on <b>24 May 1875</b>. In <b>1877</b> it became the <b>Muhammadan Anglo-Oriental College</b>. Students lived in hostels, played <b>sports</b> such as cricket and took part in <b>debates</b>. Sir Syed asked many people to give money to help build it.","College life"),
  WP('B. Solve.',['The school opened in 1875 and became a college in 1877, {{2}} years later.','40 people each give 5 rupees. That is {{200}} rupees.']));
 mo(45,'Books for Everyone',
  CN(['books','globe-showing-europe-africa','newspaper'],"Sir Syed went to England in <b>1869</b> and stayed for more than a year. He visited <b>Cambridge</b> and <b>Oxford</b> universities and dreamt of a college like them for the Muslims of India. He also stood up for the <b>Urdu</b> language and wrote in a simple, clear style so that more people could read.","Learning from the world"),
  CH('B. Circle.',[['The Scientific Society translated books into',['Urdu','French'],0],['In England he visited',['Cambridge and Oxford','Paris and Rome'],0]]));
 mo(46,'The Aligarh Movement',
  CN(['busts-in-silhouette','graduation-cap'],"Famous Aligarh students include <b>Liaquat Ali Khan</b>, Pakistan's first Prime Minister, and <b>Maulana Muhammad Ali Jauhar</b>. In <b>1886</b> Sir Syed started the <b>Muhammadan Educational Conference</b>, which met every year to plan more schools.","Aligarh students"));
 mo(47,'Match the Facts',
  BK(['1817','Aziz-un-Nisa','1875','1920']),
  F('B. Use the words in the box.',['Sir Syed was born in {{1817}}.','His mother was {{Aziz-un-Nisa}}.','He opened his school in {{1875}}.','It became a university in {{1920}}.'],1),
  CH('C. True or false? Circle.',[['Sir Syed started a magazine.',0],['He opened his school in Lahore.',1],['Liaquat Ali Khan studied at Aligarh.',0]],TF));
 mo(48,'Then and Now',
  CN(['school','laptop'],"In Sir Syed's time very few children went to school, and even fewer learnt <b>science</b> or <b>English</b>. Books cost a lot and lessons were by lamp light. Today there are schools, colleges and universities all over Pakistan, such as the <b>Sir Syed University of Engineering and Technology</b> in Karachi.","School then and now"),
  WR('B. Write one way your school is different from a school in 1875.',[L,L]));
 mo(49,'Timeline Maths',
  WP('B. Solve.',['Sir Syed visited England in 1869. He was {{52}} years old.','He was given the title Sir in 1888, {{71}} years after he was born.','He died in 1898. Pakistan was made {{49}} years later.','The university began in 1920. In 2026 it is {{106}} years old.']),
  CH('C. Before or after 1857? Circle.',[['Sir Syed is born',0],['The Aligarh school opens',1],['He writes Asar-us-Sanadid',0],['Tahzib-ul-Akhlaq begins',1]],['before','after']));
 mo(50,'Be a Historian',
  CN(['old-man','school','graduation-cap'],"Sir Syed lived from <b>1817</b> to <b>1898</b>. He believed that <b>education</b> would lift up the Muslims of South Asia. His college and the students it trained helped lead to <b>Pakistan</b>.","Why Sir Syed matters"),
  CH('B. Odd one out. Circle the one that is different.',[['',['Aligarh','Delhi','Bijnor','Paris'],3],['',['Tahzib-ul-Akhlaq','Asar-us-Sanadid','Asbab-e-Baghawat-e-Hind','Bang-e-Dra'],3]]));
 addPages(S,'Sir Syed Ahmad Khan',[
  pg('Sir Syed Ahmad Khan Warm-up ★','Start here if this topic is new. Find Delhi and Aligarh on a map.','Say who Sir Syed was and why he is important.',
   CN(['old-man','school','books'],'<b>Sir Syed Ahmad Khan</b> was born in <b>Delhi</b> in <b>1817</b>. He loved learning. He opened a school at <b>Aligarh</b> so that Muslim children could learn science and English. He is remembered as a great <b>teacher</b> and leader.','Sir Syed'),
   CP('A. Is it true? Circle yes or no.',[['old-man','Sir Syed was born in Delhi.',0],['school','He opened a school at Aligarh.',0],['books','He thought learning was important.',0],['video-game','He made video games.',1],['newspaper','He started a magazine.',0],['rocket','He flew to the Moon.',1]],YN),
   BK(['Delhi','Aligarh','English']),
   F('B. Use the words in the box.',['Sir Syed was born in {{Delhi}}.','He opened a school at {{Aligarh}}.','Students learnt science and {{English}}.'],1),
   DR('C. Draw a school building with students.',40)),
  pg('Sir Syed Ahmad Khan Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how Sir Syed\'s work helped the Muslims of South Asia.',
   CH('A. True or false? Circle.',[['Sir Syed wrote Asbab-e-Baghawat-e-Hind in 1859.',0],['The Scientific Society translated books into English.',1],['The school became a college in 1877.',0],['Sir Syed lived to see Pakistan made.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Sir Syed\'s magazine was Tahzib-ul-Akhlaq."',0],['Hina says: "Aligarh became a university in 1875."',1],['Omar says: "Sir Syed visited England in 1869."',0]],YN),
   CH('C. Which came first? Circle.',[['',['Scientific Society','Aligarh school'],0],['',['title Sir','visit to England'],1],['',['Asbab-e-Baghawat-e-Hind','Educational Conference'],0]]),
   WR('D. Sir Syed said education was the key to a better future. Do you agree? Why?',[L,L])),
  pg('Topic Test: Sir Syed Ahmad Khan (1)','A grown-up reads the instructions and marks the test out of 20.','Check key facts about Sir Syed.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Sir Syed was born in 1817.',0],['He opened his school at Aligarh.',0],['He started the Scientific Society.',0],['He died in 1947.',1],['He thought only games were important.',1]],TF),
   BK(['Bijnor','Tahzib-ul-Akhlaq','1875','Liaquat Ali Khan','1920']),
   F('2. Use the words in the box. (5 marks)',['In 1857 Sir Syed was a judge at {{Bijnor}}.','His magazine was {{Tahzib-ul-Akhlaq}}.','The school at Aligarh opened in {{1875}}.','It became a university in {{1920}}.','{{Liaquat Ali Khan}} studied at Aligarh.'],1)),
  pg('Topic Test: Sir Syed Ahmad Khan (2)','Add up your marks from both pages.','Check Sir Syed\'s books, dates and ideas.',
   MA('3. Match. (4 marks)',['Asar-us-Sanadid','Asbab-e-Baghawat-e-Hind','Scientific Society','Aziz-un-Nisa'],['book about buildings of Delhi','book about the causes of 1857','translated books into Urdu','Sir Syed\'s mother']),
   CH('4. Before or after 1857? Circle. (3 marks)',[['Sir Syed is born',0],['The Aligarh school opens',1],['He visits England',1]],['before','after']),
   WP('5. Solve. (2 marks)',['He lived from 1817 to 1898: {{81}} years.','From 1875 to 1877 is {{2}} years.']),
   WR('6. Write one reason Sir Syed is important. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Sir Syed Ahmad Khan','Keep this mat on the table. Read the words together.','Know the key words and dates of Sir Syed\'s life.',
   CN(['spiral-calendar'],'<b>1817</b> born in Delhi · <b>1857</b> War of Independence · <b>1859</b> Asbab-e-Baghawat-e-Hind · <b>1864</b> Scientific Society · <b>1869</b> England · <b>1875</b> Aligarh school · <b>1877</b> college · <b>1886</b> Educational Conference · <b>1898</b> died · <b>1920</b> university','Key dates'),
   CN(['books','newspaper','school'],'<b>Asar-us-Sanadid</b>: old buildings of Delhi · <b>Tahzib-ul-Akhlaq</b>: his magazine · <b>Muhammadan Anglo-Oriental College</b>: Aligarh · <b>Aligarh Movement</b>: his students spreading his ideas','Books and work'),
   CY('Sir Syed\'s life',[['old-woman','learns from his mother'],['balance-scale','works as a judge'],['books','writes and translates'],['school','opens Aligarh']]),
   BK(['education','translate','society','magazine','college','university','movement','judge','revolt','modern']))]);
});

/* ---- Depth batch D100: Grade 3 History topics 13 to 15 ---- */
DEPTH.push(({addPages})=>{const S='g3-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 13: Fatima Jinnah ---- */
 mo(51,'Who Was Fatima Jinnah?',
  CN(['house','busts-in-silhouette','books'],"Fatima was one of seven children. Her father, <b>Jinnahbhai Poonja</b>, was a merchant in <b>Karachi</b>. Her eldest brother, Muhammad Ali Jinnah, was about <b>17 years</b> older than her. After their father died, her brother made sure she went to <b>school</b>.","Her family"),
  CH('B. Circle the answer.',[['Her father was a',['merchant','pilot'],0],['Her eldest brother was',['Muhammad Ali Jinnah','Allama Iqbal'],0]]));
 mo(52,'Her Timeline',
  WP('B. Solve.',['She opened her clinic in 1923. Pakistan was made {{24}} years later.']));
 mo(53,'A Dentist',
  CN(['tooth','toothbrush','graduation-cap'],"A <b>dentist</b> is a doctor who looks after our <b>teeth</b> and gums. Fatima Jinnah finished her studies in <b>1922</b>. She was one of the first Muslim women in South Asia to become a dentist. In those days many girls left school very young, so her choice was <b>brave</b>.","What a dentist does"));
 mo(54,'Beside the Quaid',
  CN(['house','speech-balloon','airplane'],"The Quaid worked very long hours. Fatima Jinnah made sure he <b>ate well</b> and <b>rested</b>. She listened to his plans and gave honest <b>advice</b>. She sat beside him at many big meetings of the <b>Muslim League</b>. Later she wrote a book about him called <b>My Brother</b>.","Twenty years together"),
  CH('B. True or false? Circle.',[['She closed her clinic to help her brother.',0],['She never travelled with the Quaid.',1]],TF));
 mo(55,'Women in the Pakistan Movement',
  CN(['woman','megaphone','woman-with-headscarf'],"Before 1947, many Muslim women rarely took part in politics. Fatima Jinnah showed them they could <b>help</b>. Women collected money, sewed <b>flags</b>, made posters, cared for the sick and spoke at meetings. When refugees arrived in 1947, women ran <b>camps</b>, gave out food and looked after children.","Women helped too"));
 mo(56,'Madar-e-Millat',
  CN(['ballot-box-with-ballot','woman','busts-in-silhouette'],"In <b>1965</b> Fatima Jinnah stood for <b>President</b> against <b>Ayub Khan</b>. She was over <b>70</b> years old, but she travelled all over the country. Huge crowds came to hear her. She did not win, but she showed that a woman could stand for the highest job in the land. She died in Karachi on <b>9 July 1967</b>.","The 1965 election"));
 mo(57,'Places Named After Her',
  CN(['classical-building','framed-picture','house'],"Fatima Jinnah lived her last years in <b>Mohatta Palace</b> in Karachi, which people then called <b>Qasr-e-Fatima</b>. Today it is a <b>museum</b>. Schools, colleges, hospitals, roads and parks across Pakistan carry her name, so that children will remember her.","Remembering her"),
  WR('B. If you could name something after a hero, what would it be?',[L]));
 mo(58,'Match the Facts',
  CN(['woman','tooth','triangular-flag'],"<b>1893</b> born · <b>1923</b> dental clinic · <b>1929</b> joins her brother · <b>1947</b> Pakistan · <b>1965</b> stands for President · <b>1967</b> dies in Karachi","Quick facts"),
  CH('B. Odd one out. Circle the one that is different.',[['',['Karachi','Bombay','Calcutta','London Zoo'],3],['',['dentist','sister','leader','astronaut'],3],['',['1893','1923','1947','2020'],3]]));
 mo(59,'Timeline Maths',
  CN(['spiral-calendar','straight-ruler'],"To find how long ago something happened, take the <b>old year</b> away from <b>this year</b>. To find someone's age in a year, take away the year they were <b>born</b>.","Working with years"),
  WP('B. Solve.',['She died in 1967. That was {{59}} years before 2026.','The Quaid died in 1948. She lived {{19}} more years.']));
 mo(60,'Be a Historian',
  CN(['magnifying-glass-tilted-left','scroll','camera'],"Historians learn about Fatima Jinnah from <b>photos</b>, her <b>speeches</b>, <b>letters</b>, newspapers and her book <b>My Brother</b>. These are sources. A source from the time is called a <b>primary source</b>.","How we know"),
  CH('B. Is it a primary source? Circle yes or no.',[['a photo of her with the Quaid in 1947',0],['a cartoon drawn last week',1]],YN));
 addPages(S,'Fatima Jinnah',[
  pg('Fatima Jinnah Warm-up ★','Start here if this topic is new. Look at a picture of Fatima Jinnah together.','Say who Fatima Jinnah was and why we remember her.',
   CN(['woman','man','triangular-flag'],'<b>Fatima Jinnah</b> was the sister of the <b>Quaid-e-Azam</b>. She was a <b>dentist</b>. She helped her brother make <b>Pakistan</b>. We call her <b>Madar-e-Millat</b>, the Mother of the Nation.','Fatima Jinnah'),
   CP('A. Is it true? Circle yes or no.',[['woman','Fatima Jinnah was the Quaid\'s sister.',0],['tooth','She was a dentist.',0],['triangular-flag','She helped make Pakistan.',0],['rocket','She flew to the Moon.',1],['house','She was born in Karachi.',0],['crown','She was a queen.',1]],YN),
   BK(['sister','dentist','Mother']),
   F('B. Use the words in the box.',['She was the Quaid\'s {{sister}}.','Her job was {{dentist}}.','Madar-e-Millat means {{Mother}} of the Nation.'],1),
   DR('C. Draw Fatima Jinnah helping people.',40)),
  pg('Fatima Jinnah Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how Fatima Jinnah helped Pakistan and why she was a role model.',
   CH('A. True or false? Circle.',[['She studied dentistry in Calcutta.',0],['She won the 1965 election.',1],['She wrote a book called My Brother.',0],['She closed her clinic in 1929.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Fatima Jinnah was the Quaid\'s daughter."',1],['Hina says: "She helped refugees in 1947."',0],['Omar says: "She was born after Pakistan was made."',1]],YN),
   CH('C. Which came first? Circle.',[['',['she becomes a dentist','she joins her brother'],0],['',['the 1965 election','Pakistan is created'],1],['',['she studies in Calcutta','she opens her clinic'],0]]),
   WR('D. Why was it brave for a girl to study dentistry 100 years ago?',[L])),
  pg('Topic Test: Fatima Jinnah (1)','A grown-up reads the instructions and marks the test out of 20.','Check key facts about Fatima Jinnah.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Fatima Jinnah was born in Karachi.',0],['She was a dentist.',0],['She was the Quaid\'s wife.',1],['She helped women join the Pakistan Movement.',0],['She died in 1947.',1]],TF),
   BK(['1893','Bombay','1929','Madar-e-Millat','1965']),
   F('2. Use the words in the box. (5 marks)',['She was born in {{1893}}.','She opened her dental clinic in {{Bombay}}.','She went to live with her brother in {{1929}}.','She stood for President in {{1965}}.','People call her {{Madar-e-Millat}}.'],1)),
  pg('Topic Test: Fatima Jinnah (2)','Add up your marks from both pages.','Check Fatima Jinnah\'s life, dates and work.',
   MA('3. Match. (4 marks)',['Calcutta','Mohatta Palace','My Brother','Madar-e-Millat'],['where she studied','her home in later life','a book she wrote','Mother of the Nation']),
   CH('4. Before or after 1947? Circle. (3 marks)',[['she opens her clinic',0],['she stands for President',1],['she joins her brother',0]],['before','after']),
   WP('5. Solve. (2 marks)',['She lived from 1893 to 1967: {{74}} years.','From 1923 to 1929 is {{6}} years.']),
   WR('6. Write one reason Fatima Jinnah is a role model. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Fatima Jinnah','Keep this mat on the table. Read the words together.','Know the key words and dates of Fatima Jinnah\'s life.',
   CN(['spiral-calendar'],'<b>1893</b> born in Karachi · <b>1922</b> finishes dentistry in Calcutta · <b>1923</b> clinic in Bombay · <b>1929</b> joins the Quaid · <b>1947</b> Pakistan · <b>1965</b> stands for President · <b>1967</b> dies in Karachi','Key dates'),
   CN(['woman','tooth','megaphone'],'<b>dentist</b>: a doctor for teeth · <b>Madar-e-Millat</b>: Mother of the Nation · <b>refugee</b>: someone who has to leave home to stay safe · <b>election</b>: when people vote to choose a leader','Key words'),
   CY('Fatima Jinnah\'s life',[['books','studies'],['tooth','dentist'],['handshake','helps the Quaid'],['triangular-flag','Pakistan'],['ballot-box-with-ballot','election']]),
   BK(['sister','dentist','clinic','refugees','women','advice','election','President','museum','role model']))]);

 /* ---- Topic 14: Ancient Persia ---- */
 mo(61,'Where Was Ancient Persia?',
  CN(['world-map','compass','desert'],"Persia was a land of high <b>plateaus</b>, dry <b>deserts</b> and tall <b>mountains</b>. It is next to <b>Balochistan</b>. The Persian kings ruled people of many lands: Egyptians, Greeks, Babylonians and the people of <b>Gandhara</b> and the <b>Indus</b>. They spoke many languages and wore many kinds of clothes.","A land of many peoples"),
  CH('B. Circle the answer.',[['Which Pakistani province is next to Iran?',['Balochistan','Gilgit-Baltistan'],0],['The empire ruled',['many peoples','one village'],0]]));
 mo(62,'Cyrus the Great',
  CN(['crown','scroll','classical-building'],"In <b>539 BCE</b> Cyrus took the great city of <b>Babylon</b>. The <b>Cyrus Cylinder</b>, a clay object covered in cuneiform writing, was found at Babylon in <b>1879</b>. Today it is in the <b>British Museum</b> in London. Cyrus's simple stone tomb still stands at <b>Pasargadae</b> in Iran.","Cyrus and Babylon"),
  WR('B. Cyrus let people keep their own customs. Why is that fair?',[L]));
 mo(63,'Darius and Persepolis',
  CN(['mountain','writing-hand','scroll'],"High on a cliff at <b>Behistun</b>, Darius carved a story of his rule in <b>three languages</b>: Old Persian, Elamite and Babylonian. Long after, scholars compared the three and learnt to <b>read cuneiform</b>. At Persepolis, the great hall had <b>72 columns</b>, some about <b>20 metres</b> tall.","Darius's carvings"),
  WP('B. Solve.',['A hall has 6 rows of 12 columns. That is {{72}} columns.']));
 mo(64,'Running a Big Empire',
  CN(['coin','balance-scale','eye'],"Darius had about <b>20 satrapies</b>. Each paid <b>taxes</b> in silver, gold or goods such as horses and cloth. The land of <b>Hindush</b>, along the Indus, paid in <b>gold dust</b>. Darius also used standard <b>weights</b> so trade was fair everywhere.","Taxes and fair trade"),
  WP('B. Solve.',['20 satrapies each send 5 horses. That is {{100}} horses.']));
 mo(65,'The Royal Road',
  CN(['envelope','post-office','person-running'],"A Greek writer called <b>Herodotus</b> said that nothing stopped the Persian riders: not <b>snow</b>, not <b>rain</b>, not <b>heat</b> and not <b>darkness</b>. The Royal Road ran from <b>Susa</b> in Persia to <b>Sardis</b> in today's Turkey. Walking it took about <b>90 days</b>. The riders did it in about <b>7</b>.","Faster than walking"));
 mo(66,'Clever Persian Ideas',
  CN(['droplet','desert','national-park'],"A <b>qanat</b> is a tunnel that carries water from under the hills to fields and towns, without pumps. In Balochistan the same kind of tunnel is called a <b>karez</b>, and some are still used today. The Persian word for a walled garden gave English the word <b>paradise</b>.","Water in the desert"),
  CH('B. True or false? Circle.',[['Qanats bring water to dry land.',0],['Polo is played on bicycles.',1]],TF));
 mo(67,'Persia and Our Land',
  CN(['sailboat','water-wave','world-map'],"Darius wanted to know about the River Indus. He sent a sailor called <b>Skylax</b>, who sailed <b>down the Indus</b> to the sea and then all the way to Egypt. Gandhara and the Indus lands were two of the empire's <b>satrapies</b>. Soldiers from our land marched in the Persian army.","Skylax on the Indus"));
 mo(68,'The End of the Empire',
  CN(['horse','fire','water-wave'],"<b>Alexander the Great</b> came from <b>Macedonia</b>, near Greece. He beat the last Persian king, <b>Darius III</b>, and Persepolis burned in <b>330 BCE</b>. Then Alexander marched east. In <b>326 BCE</b> he reached <b>Taxila</b> and fought King <b>Porus</b> by the River <b>Jhelum</b>.","Alexander marches east"));
 mo(69,'Timeline Maths',
  CN(['straight-ruler','spiral-calendar'],"On a BCE number line, the <b>bigger</b> number is the <b>older</b> date. 550 BCE is older than 330 BCE. To count from a BCE year to a CE year, <b>add</b> the two numbers. From 500 BCE to 500 CE is about <b>1,000</b> years.","BCE number line"),
  WP('B. Solve.',['Cyrus took Babylon in 539 BCE and Persepolis burned in 330 BCE: {{209}} years apart.']));
 mo(70,'Be a Historian',
  CN(['magnifying-glass-tilted-left','classical-building','coin'],"We know about Ancient Persia from <b>ruins</b> like Persepolis, <b>carvings</b> like Behistun, <b>coins</b>, clay tablets and the books of <b>Greek writers</b>. Historians compare many sources to find out what really happened.","Sources about Persia"),
  CH('B. Is it a source about Ancient Persia? Circle yes or no.',[['a gold daric coin',0],['the ruins of Persepolis',0],['a cartoon film made last year',1]],YN));
 addPages(S,'Ancient Persia',[
  pg('Ancient Persia Warm-up ★','Start here if this topic is new. Find Iran next to Pakistan on a map.','Say where Ancient Persia was and name one king.',
   CN(['crown','world-map','horse'],'Long ago, <b>kings</b> ruled a huge land called <b>Persia</b>. Today it is called <b>Iran</b>, and it is next to Pakistan. Two famous kings were <b>Cyrus</b> and <b>Darius</b>. Riders on fast <b>horses</b> carried their messages.','Ancient Persia'),
   CP('A. Is it true? Circle yes or no.',[['crown','Persia had kings.',0],['world-map','Persia is next to Pakistan.',0],['horse','Riders carried messages on horses.',0],['mobile-phone','Persian kings used phones.',1],['classical-building','Persepolis was a palace city.',0],['snowman','Persia was at the North Pole.',1]],YN),
   BK(['Iran','Cyrus','horses']),
   F('B. Use the words in the box.',['Persia is now called {{Iran}}.','A famous king was {{Cyrus}}.','Riders rode fast {{horses}}.'],1),
   DR('C. Draw a rider on a horse carrying a message.',40)),
  pg('Ancient Persia Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how the Persians ran such a huge empire.',
   CH('A. True or false? Circle.',[['Darius split the empire into satrapies.',0],['The Royal Road was about 27 km long.',1],['Cyrus let people keep their customs.',0],['Alexander conquered Persia in 330 BCE.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "550 BCE is older than 330 BCE."',0],['Hina says: "Cyrus built Persepolis."',1],['Omar says: "A karez is like a qanat."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Cyrus','Darius','Darius III','Babur'],3],['',['satrap','daric','qanat','laptop'],3],['',['Persepolis','Pasargadae','Susa','Lahore'],3]]),
   WR('D. Why do you think the Royal Road helped the king rule a big empire?',[L,L])),
  pg('Topic Test: Ancient Persia (1)','A grown-up reads the instructions and marks the test out of 20.','Check key facts about Ancient Persia.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Ancient Persia was in today\'s Iran.',0],['Darius built Persepolis.',0],['A daric was a silver spoon.',1],['The Royal Road had rest stations.',0],['Persia was a tiny village.',1]],TF),
   BK(['Cyrus','satrapies','qanats','Indus','330 BCE']),
   F('2. Use the words in the box. (5 marks)',['{{Cyrus}} the Great built the empire.','Darius split it into {{satrapies}}.','Tunnels called {{qanats}} carried water.','The empire reached the River {{Indus}}.','Alexander conquered Persia in {{330 BCE}}.'],1)),
  pg('Topic Test: Ancient Persia (2)','Add up your marks from both pages.','Check the kings, ideas and dates of Ancient Persia.',
   MA('3. Match. (4 marks)',['satrap','daric','Royal Road','Behistun'],['a governor','a gold coin','a long road with stations','a carving in three languages']),
   CH('4. Which is older? Circle. (3 marks)',[['',['550 BCE','522 BCE'],0],['',['330 BCE','518 BCE'],1],['',['539 BCE','326 BCE'],0]]),
   WP('5. Solve. (2 marks)',['From 550 BCE to 330 BCE is {{220}} years.','2,700 km at 300 km a day takes {{9}} days.']),
   WR('6. Write one Urdu word that comes from Persian. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Ancient Persia','Keep this mat on the table. Read the words together.','Know the key words, people and dates of Ancient Persia.',
   CN(['spiral-calendar'],'<b>550 BCE</b> Cyrus builds the empire · <b>539 BCE</b> Cyrus takes Babylon · <b>522 BCE</b> Darius becomes king · <b>518 BCE</b> Persepolis begun · <b>330 BCE</b> Alexander conquers Persia · <b>326 BCE</b> Alexander at Taxila','Key dates'),
   CN(['crown','coin','droplet'],'<b>satrapy</b>: a province · <b>satrap</b>: a governor · <b>daric</b>: a gold coin · <b>qanat</b> or <b>karez</b>: a water tunnel · <b>BCE</b>: before the Common Era','Key words'),
   CY('Ancient Persia',[['crown','Cyrus'],['classical-building','Darius'],['horse','Royal Road'],['fire','Alexander']]),
   NO('<b>Remember</b>: on a BCE timeline the bigger number is the older date. 550 BCE came before 330 BCE.'),
   BK(['empire','king','Persepolis','satrapy','daric','qanat','Royal Road','Behistun','Persian','BCE']))]);

 /* ---- Topic 15: Explorers and maps ---- */
 mo(71,'Who Are Explorers?',
  CN(['snow-capped-mountain','footprints','triangular-flag'],"Explorers are still at work today. In <b>1977</b> <b>Ashraf Aman</b> became the first Pakistani to climb <b>K2</b>. In <b>2000</b> <b>Nazir Sabir</b> became the first Pakistani on top of <b>Mount Everest</b>, and in <b>2013</b> <b>Samina Baig</b> became the first Pakistani woman to do it. Scientists also explore deep oceans and space.","Explorers from Pakistan"));
 mo(72,'Ibn Battuta',
  CN(['camel','water-wave','mosque'],"He first set off for <b>Hajj</b>, then kept going, about <b>120,000 km</b> in all. On his way to Delhi he crossed the <b>Indus</b> in <b>Sindh</b> and visited <b>Multan</b>. When he came home, a writer called <b>Ibn Juzayy</b> wrote down his story.","His long journey"));
 mo(73,"Al-Idrisi's Map",
  CN(['scroll','globe-with-meridians','coin'],"Al-Idrisi worked for about <b>15 years</b> on his book of maps. It split the world into <b>seventy</b> parts. He also made a large round map of the world from <b>silver</b>. Because <b>south</b> was at the top, his map looks upside down to us today.","His great book"),
  WP('B. Solve.',['Al-Idrisi made his map in 1154. In 2026 that was {{872}} years ago.']));
 mo(74,'Famous Explorers',
  CN(['ship','sailboat','globe-showing-americas'],"<b>Zheng He</b> made <b>7</b> voyages from China between 1405 and 1433, as far as <b>East Africa</b>. <b>Vasco da Gama</b> was guided across the Indian Ocean by a local <b>pilot</b> from East Africa. A ship from <b>Magellan</b>'s fleet was the first to sail <b>all the way round the world</b>, from 1519 to 1522.","More great journeys"),
  WP('B. Solve.',['Magellan\'s fleet sailed from 1519 to 1522: {{3}} years.','Zheng He sailed from 1405 to 1433: {{28}} years.']));
 mo(75,'Tools for the Journey',
  CP('B. Old tool or new tool? Circle.',[['compass','compass',0],['satellite','GPS satellite',1],['hourglass-done','hourglass',0],['mobile-phone','map app',1],['sailboat','sails',0],['airplane','aeroplane',1]],['old','new']));
 mo(76,'Old Maps and New Maps',
  BK(['title','key','compass rose','scale']),
  F('B. Use the words in the box.',['The {{title}} tells you what the map shows.','The {{key}} explains the symbols.','The {{compass rose}} shows north.','The {{scale}} shows distances.'],1));
 mo(77,'The Spice Routes',
  CN(['hot-pepper','ship','money-bag'],"Spices were used to <b>flavour</b> food and to make <b>medicines</b>. In Europe, a bag of pepper could cost as much as <b>gold</b>! Arab and Indian traders used the <b>monsoon</b> winds to sail: one way in summer and back in winter. Ports like <b>Debal</b>, near today's Karachi, were busy with trade.","Why spices mattered"));
 mo(79,'Timeline Maths',
  WP('B. Solve.',['Columbus crossed the Atlantic in 1492. Vasco da Gama reached India in 1498, {{6}} years later.','Ibn Battuta was born in 1304 and set off in 1325, aged {{21}}.','Samina Baig climbed Everest in 2013, {{13}} years before 2026.']));
 mo(80,'Be an Explorer',
  CP('B. Would you pack it? Circle yes or no.',[['potable-water','water bottle',0],['compass','compass',0],['television','television',1],['world-map','map',0],['couch-and-lamp','sofa',1],['notebook','notebook',0]],YN));
 addPages(S,'Explorers and maps',[
  pg('Explorers and Maps Warm-up ★','Start here if this topic is new. Look at a map together.','Say what an explorer does and name one tool.',
   CN(['compass','world-map','sailboat'],'An <b>explorer</b> travels to learn about new places. Explorers use a <b>map</b> and a <b>compass</b>. Long ago they went by <b>ship</b>, <b>camel</b> or <b>horse</b>.','Explorers'),
   CP('A. Is it true? Circle yes or no.',[['compass','A compass shows north.',0],['world-map','A map shows the way.',0],['camel','Explorers rode camels.',0],['unicorn','Explorers rode unicorns.',1],['sailboat','Some explorers sailed ships.',0],['television','Explorers took a TV.',1]],YN),
   BK(['map','compass','ship']),
   F('B. Use the words in the box.',['A {{map}} shows the way.','A {{compass}} shows north.','Sailors went by {{ship}}.'],1),
   DR('C. Draw an explorer with a map.',40)),
  pg('Explorers and Maps Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how explorers and maps changed what people knew about the world.',
   CH('A. True or false? Circle.',[['Ibn Battuta travelled for about 29 years.',0],['Al-Idrisi put north at the top of his map.',1],['Vasco da Gama reached India in 1498.',0],['Zheng He was a Chinese admiral.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Explorers found empty lands with no people."',1],['Hina says: "A map key explains the symbols."',0],['Omar says: "Marco Polo came from Morocco."',1]],YN),
   CH('C. Which came first? Circle.',[['',["Al-Idrisi's map","Ibn Battuta's journey"],0],['',['Vasco da Gama reaches India','Marco Polo sets off'],1],['',['Columbus crosses the Atlantic','Samina Baig climbs Everest'],0]]),
   WR('D. Why do you think local guides were so important to explorers?',[L])),
  pg('Topic Test: Explorers and Maps (1)','A grown-up reads the instructions and marks the test out of 20.','Check key facts about explorers and maps.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Ibn Battuta came from Morocco.',0],['A compass needle points north.',0],['Al-Idrisi made his map in 1954.',1],['Old maps were made from satellite photos.',1],['Marco Polo went to China.',0]],TF),
   BK(['Rihla','1154','spices','stars','Everest']),
   F('2. Use the words in the box. (5 marks)',['Ibn Battuta\'s book is the {{Rihla}}.','Al-Idrisi made his map in {{1154}}.','Europeans wanted {{spices}} from India.','Sailors used the {{stars}} at night.','Samina Baig climbed {{Everest}}.'],1)),
  pg('Topic Test: Explorers and Maps (2)','Add up your marks from both pages.','Check explorers, tools and map skills.',
   MA('3. Match. (4 marks)',['Zheng He','Vasco da Gama','key','scale'],['Chinese treasure ships','sailed round Africa to India','explains map symbols','shows distances on a map']),
   CH('4. Which came first? Circle. (3 marks)',[['',['1154','1325'],0],['',['1498','1405'],1],['',['1271','1492'],0]]),
   WP('5. Solve. (2 marks)',['From 1325 to 1354 is {{29}} years.','From 1271 to 1295 is {{24}} years.']),
   WR('6. Name one tool an explorer used. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Explorers and Maps','Keep this mat on the table. Read the words together.','Know the key words, people and dates of this topic.',
   CN(['spiral-calendar'],'<b>1154</b> Al-Idrisi\'s map · <b>1271</b> Marco Polo sets off · <b>1325</b> Ibn Battuta sets off · <b>1405</b> Zheng He\'s first voyage · <b>1492</b> Columbus · <b>1498</b> Vasco da Gama in India · <b>2013</b> Samina Baig on Everest','Key dates'),
   CN(['compass','world-map','round-pushpin'],'<b>explorer</b>: someone who travels to learn about places · <b>compass rose</b>: shows N, S, E, W · <b>key</b>: explains symbols · <b>scale</b>: shows distance · <b>route</b>: the way you travel','Key words'),
   CY('Tools for finding the way',[['glowing-star','stars'],['compass','compass'],['world-map','map'],['satellite','GPS']]),
   NO('<b>Remember</b>: most places explorers reached already had people living there. Local guides and sailors showed them the way.'),
   BK(['explorer','journey','route','compass','map','key','scale','voyage','spices','monsoon']))]);
});

/* D105: Grade 3 Geography topics 1 to 4. Old pages p1 to p12 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 1: Landforms and water ---- */
 mo(1,'Landforms',
  CN(['snow-capped-mountain','tractor','desert'],'A <b>landform</b> is a natural shape of the land. Pakistan has them all: high <b>mountains</b> in the north, the high, flat <b>Potohar Plateau</b>, the wide <b>Indus Plain</b> in Punjab and Sindh, the <b>Thar</b> and <b>Cholistan</b> deserts, and <b>Astola</b>, an island in the Arabian Sea.','Landforms of our country'),
  CH('B. True or false? Circle.',[['A plateau is high land with a flat top.',0],['A valley is very high land.',1],['An island has water all around it.',0],['A desert gets a lot of rain.',1]],TF)
  );
 mo(2,'Water Bodies',
  CN(['water-wave','ice','droplet'],'A <b>water body</b> is any area of water. <b>Oceans</b> and <b>seas</b> are salty. <b>Rivers</b>, most <b>lakes</b> and <b>glaciers</b> hold fresh water. Pakistan has long glaciers such as <b>Baltoro</b> in the Karakoram. <b>Manchar Lake</b> in Sindh is our largest freshwater lake, and <b>Keenjhar Lake</b> gives Karachi water to drink.','Salty water and fresh water'),
  SO('B. Sort. Salty or fresh?',['salty water','fresh water'],['Arabian Sea','Indus River','Indian Ocean','Manchar Lake','glacier ice','sea waves'],[0,1,0,1,1,0]));
 mo(3,'Landforms of Pakistan',
  CN(['mountain','sheaf-of-rice','camel'],'The north is full of mountains: <b>K2</b> (8,611 m) is the second highest mountain in the world. The <b>Balochistan Plateau</b> is high and dry. The <b>Indus Plain</b> has rich soil for farming. The <b>Thar</b> desert is in Sindh, and <b>Cholistan</b> and <b>Thal</b> are deserts in Punjab.','North to south'),
  CH('B. More practice. Circle.',[['Cholistan is in',['Punjab','Gilgit-Baltistan'],0],['Rich soil for crops is found in the',['Indus Plain','desert'],0],['The Balochistan Plateau is',['high and dry','low and wet'],0],['Nanga Parbat is a',['mountain','lake'],0]]),
  WR('C. Name one landform in the south of Pakistan.',[L]));
 addPages(S,'Landforms and water',[
  pg('Landforms Warm-up ★','Start here if this topic is new. Look at a picture of each landform.','Name the main landforms and water bodies.',
   CN(['mountain','desert','water-wave'],'A <b>mountain</b> is very high land. A <b>plain</b> is wide, flat land. A <b>desert</b> is dry and sandy. A <b>river</b> is fresh water that flows to the sea.','Land and water'),
   CP('A. Is it a landform? Circle yes or no.',[['mountain','mountain',0],['desert','desert',0],['automobile','car',1],['palm-tree','island',0],['house','house',1],['snow-capped-mountain','valley',0]],YN),
   BK(['mountain','river','desert','sea']),
   F('B. Use the words in the box.',['K2 is a high {{mountain}}.','The Indus is a long {{river}}.','Thar is a hot {{desert}}.','Karachi is next to the Arabian {{Sea}}.'],1),
   DR('C. Draw a mountain with a river flowing down to the sea.',40)),
  pg('Landforms Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how landforms and water bodies are different.',
   CH('A. True or false? Circle.',[['K2 is the second highest mountain in the world.',0],['A glacier is a river of ice.',0],['Lakes are always salty.',1],['A plateau is high, flat land.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "A canal is made by nature."',1],['Hina says: "Thar is a desert in Sindh."',0],['Omar says: "Valleys are higher than the mountains around them."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Thar','Cholistan','Manchar'],2],['',['river','lake','plateau'],2],['',['K2','Nanga Parbat','Keenjhar'],2]]),
   WR('D. A drop of water melts from a glacier. Write the landforms it passes on its way to the sea.',[L,L])),
  pg('Topic Test: Landforms and Water (1)','A grown-up reads the instructions and marks the test out of 20.','Check landforms and water bodies.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['A plain is wide, flat land.',0],['An island has water all around it.',0],['The sea is fresh water.',1],['Potohar is a plateau.',0],['A desert gets lots of rain.',1]],TF),
   BK(['glacier','valley','Manchar','canal','plateau']),
   F('2. Use the words in the box. (5 marks)',['A {{glacier}} is a slow river of ice.','Low land between mountains is a {{valley}}.','{{Manchar}} is our largest freshwater lake.','A {{canal}} is a waterway made by people.','High, flat land is a {{plateau}}.'],1)),
  pg('Topic Test: Landforms and Water (2)','Add up your marks from both pages.','Check landforms of Pakistan.',
   MA('3. Match. (4 marks)',['K2','Thar','Astola','Indus Plain'],['a mountain','a desert','an island','flat farmland']),
   SO('4. Sort. Salty or fresh? (3 marks)',['salty','fresh'],['Arabian Sea','Saiful Muluk Lake','Indian Ocean'],[0,1,0]),
   WP('5. Solve. (2 marks)',['K2 is 8,611 m high. Nanga Parbat is 8,126 m. K2 is {{485}} m higher.','A climber goes up 500 m a day. In 4 days he climbs {{2,000}} m.']),
   WR('6. Name one landform near your home. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Landforms and Water','Keep this mat on the table. Read the words together.','Know the key words for landforms and water.',
   CN(['snow-capped-mountain','tractor','desert'],'<b>mountain</b>: very high land · <b>valley</b>: low land between hills · <b>plain</b>: wide, flat land · <b>plateau</b>: high, flat land · <b>desert</b>: dry land · <b>island</b>: land with water all around','Landforms'),
   CN(['water-wave','ice','droplet'],'<b>ocean</b> and <b>sea</b>: salty · <b>river</b>, <b>lake</b>, <b>glacier</b>: fresh · <b>canal</b>: made by people','Water bodies'),
   NO('In Pakistan: <b>K2</b> (mountain) · <b>Potohar</b> (plateau) · <b>Indus Plain</b> · <b>Thar</b>, <b>Cholistan</b> (deserts) · <b>Astola</b> (island) · <b>Manchar</b>, <b>Saiful Muluk</b> (lakes) · <b>Baltoro</b> (glacier)'),
   BK(['landform','mountain','valley','plain','plateau','desert','island','glacier','lake','canal']),
   DR('Draw an island with a mountain, a river and a lake.',140))]);

 /* ---- Topic 2: Weather and climate ---- */
 mo(4,'Weather Words',
  CN(['thermometer','umbrella-with-rain-drops','wind-face'],'Weather watchers use tools. A <b>thermometer</b> measures how hot or cold it is, in degrees Celsius (<b>°C</b>). A <b>rain gauge</b> collects rain to measure how much fell. A <b>wind vane</b> shows which way the wind blows. Weather can change from hour to hour.','Measuring the weather'),
  MA('B. Match the tool to what it measures.',['thermometer','rain gauge','wind vane'],['temperature','rainfall','wind direction']),
  FP('C. What is the weather? Fill in.',[['fog','We cannot see far, it is {{foggy}}.'],['cloud-with-snow','Snowflakes fall when it is {{snowy}}.']],2));
 mo(5,'Seasons in Pakistan',
  CN(['snowflake','blossom','sun','cloud-with-rain','fallen-leaf'],'Pakistan has <b>winter</b> (December to February), <b>spring</b> (March and April), a long hot <b>summer</b> (May to September) and <b>autumn</b> (October and November). The <b>monsoon</b> brings heavy rain in <b>July, August and September</b>. <b>Jacobabad</b> in Sindh is one of the hottest cities in the world.','Our seasons'),
  MA('B. Match the season to its months.',['winter','spring','monsoon','autumn'],['December to February','March and April','July to September','October and November']));
 mo(6,'Weather Diary',
  CN(['thermometer','sun','cold-face'],'<b>Weather</b> is what the air is like today. <b>Climate</b> is the usual weather of a place over many years. Karachi has a <b>warm</b> climate by the sea. Skardu has a <b>cold</b> climate in the mountains. Water freezes at <b>0 °C</b>.','Weather or climate?'),
  WP('B. Solve.',['Monday was 28 °C. Tuesday was 33 °C. Tuesday was {{5}} degrees warmer.','Skardu was -4 °C at night and 6 °C at noon. It warmed up by {{10}} degrees.']),
  CH('C. Weather or climate? Circle.',[['It is raining in Lahore right now.',0],['Karachi is warm for most of the year.',1]],['weather','climate']));
 addPages(S,'Weather and climate',[
  pg('Weather Warm-up ★','Start here if this topic is new. Look out of the window first.','Name kinds of weather and the seasons.',
   CN(['sun','cloud','cloud-with-rain','wind-face'],'<b>Weather</b> is what the sky and air are like today. It can be <b>sunny</b>, <b>cloudy</b>, <b>rainy</b> or <b>windy</b>. A <b>thermometer</b> tells us how hot or cold it is.','Weather'),
   CP('A. Is it a kind of weather? Circle yes or no.',[['sun','sunny',0],['cloud-with-rain','rainy',0],['pizza','pizza',1],['fog','foggy',0],['bicycle','bicycle',1],['wind-face','windy',0]],YN),
   BK(['umbrella','coat','hat','thermometer']),
   F('B. Use the words in the box.',['On a rainy day I take an {{umbrella}}.','On a cold day I wear a warm {{coat}}.','On a sunny day I wear a {{hat}}.','A {{thermometer}} tells us the temperature.'],1),
   DR('C. Draw today\'s weather.',35)),
  pg('Weather Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain the difference between weather and climate.',
   CH('A. True or false? Circle.',[['Climate is the weather of one day.',1],['A rain gauge measures rainfall.',0],['Water freezes at 0 °C.',0],['The monsoon brings heavy rain in summer.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "A wind vane tells us the temperature."',1],['Hina says: "Skardu is colder than Karachi in winter."',0],['Zara says: "Fog is common in Punjab in summer."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['thermometer','rain gauge','frying pan'],2],['',['sunny','rainy','Tuesday'],2]]),
   WR('D. Bilal is going from Karachi to Skardu in January. What should he pack? Explain why.',[L,L])),
  pg('Topic Test: Weather and Climate (1)','A grown-up reads the instructions and marks the test out of 20.','Check weather words and tools.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Weather can change in one day.',0],['A thermometer measures rain.',1],['Snow falls in the northern mountains.',0],['The hottest months are December and January.',1],['Climate is the usual weather over many years.',0]],TF),
   BK(['monsoon','thermometer','autumn','rain gauge','foggy']),
   F('2. Use the words in the box. (5 marks)',['A {{thermometer}} measures temperature.','A {{rain gauge}} measures rainfall.','The {{monsoon}} brings heavy rain.','Leaves fall in {{autumn}}.','When it is hard to see far, it is {{foggy}}.'],1)),
  pg('Topic Test: Weather and Climate (2)','Add up your marks from both pages.','Check seasons, weather and climate.',
   MA('3. Match. (4 marks)',['winter','summer','spring','wind vane'],['cold, with fog in Punjab','hot, with long days','flowers bloom','shows wind direction']),
   CH('4. Weather or climate? Circle. (3 marks)',[['It is cloudy today.',0],['Murree is cool most of the year.',1],['It rained last night.',0]],['weather','climate']),
   WP('5. Solve. (2 marks)',['It was 31 °C at noon and 24 °C at night. It cooled by {{7}} degrees.','It rained 6 days in June and 15 in July. That is {{21}} rainy days.']),
   WR('6. Write today\'s weather in one sentence. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Weather and Climate','Keep this mat on the table. Read the words together.','Know the key words for weather and climate.',
   CN(['sun','cloud-with-rain','fog','cloud-with-snow'],'<b>sunny</b> · <b>cloudy</b> · <b>rainy</b> · <b>windy</b> · <b>foggy</b> · <b>snowy</b> · <b>weather</b>: today · <b>climate</b>: the usual pattern over many years','Weather words'),
   CN(['thermometer','umbrella-with-rain-drops','wind-face'],'<b>thermometer</b>: temperature in °C · <b>rain gauge</b>: rainfall · <b>wind vane</b>: wind direction','Weather tools'),
   CY('Seasons in Pakistan',[['snowflake','winter Dec to Feb'],['blossom','spring Mar, Apr'],['sun','summer May to Sep'],['fallen-leaf','autumn Oct, Nov']],1),
   BK(['weather','climate','temperature','season','monsoon','thermometer','rain gauge','wind vane','forecast','fog']),
   DR('Draw a weather symbol for each day of the weekend.',70))]);

 /* ---- Topic 3: Pakistan and its neighbours ---- */
 mo(7,'Our Neighbours',
  CN(['world-map','compass','crescent-moon'],'Pakistan is in <b>South Asia</b>. It shares borders with four countries: <b>China</b>, <b>India</b>, <b>Iran</b> and <b>Afghanistan</b>. In the south, its <b>coast</b> on the <b>Arabian Sea</b> is over 1,000 km long. Our shortest border is with China, high in the mountains.','Where is Pakistan?'),
  MA('B. Match the country to its capital.',['China','India','Iran','Afghanistan'],['Beijing','New Delhi','Tehran','Kabul']),
  CH('C. Circle.',[['Pakistan is in',['South Asia','Africa'],0],['Our shortest border is with',['China','India'],0]]));
 mo(8,'Neighbour Facts',
  CN(['motorway','mountain','station'],'People and goods cross borders at <b>border crossings</b>. The <b>Karakoram Highway</b> reaches China at the <b>Khunjerab Pass</b>. <b>Torkham</b>, through the <b>Khyber Pass</b>, leads to Afghanistan. <b>Wagah</b>, near Lahore, leads to India. <b>Taftan</b>, in Balochistan, leads to Iran.','Crossing points'),
  MA('B. Match the crossing to the country.',['Khunjerab Pass','Torkham','Wagah','Taftan'],['China','Afghanistan','India','Iran']),
  CH('C. True or false? Circle.',[['Wagah is near Karachi.',1],['Taftan is in Balochistan.',0]],TF));
 mo(9,'Map Work',
  NO('On your map, write N at the top. Mark Islamabad with a star, and show the Arabian Sea in the south.'),
  F('Write the direction from Pakistan.',['China: {{north-east}}','India: {{east}}','Iran: {{west}}','Afghanistan: {{north-west}}'],2),
  CH('Circle.',[['The sea to the south of Pakistan is the',['Arabian Sea','Red Sea'],0],['The capital, Islamabad, is in the',['north','south'],0]]));
 addPages(S,'Pakistan and its neighbours',[
  pg('Neighbours Warm-up ★','Start here if this topic is new. Find Pakistan on a world map.','Name Pakistan\'s four neighbours.',
   CN(['world-map','handshake'],'A <b>neighbour</b> country is one that shares a <b>border</b> with us. Pakistan has four neighbours: <b>China</b>, <b>India</b>, <b>Iran</b> and <b>Afghanistan</b>. The <b>Arabian Sea</b> is to the south.','Our neighbours'),
   {t:"map",rows:["snow-capped-mountain:Afghanistan|mountain:Karakoram|classical-building:China","camel:Iran|crescent-moon:Pakistan|elephant:India","ship:Arabian Sea|water-wave:Arabian Sea|desert:India"]},
   CH('A. Use the picture map. Circle.',[['China is to the',['north-east','south-west'],0],['Iran is to the',['west','east'],0],['India is to the',['east','west'],0],['The Arabian Sea is to the',['south','north'],0]])),
  pg('Neighbours Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how neighbours are linked to Pakistan.',
   CH('A. True or false? Circle.',[['Kabul is the capital of Afghanistan.',0],['Pakistan shares a border with Nepal.',1],['The Karakoram Highway links Pakistan and China.',0],['Tehran is the capital of Iran.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "Wagah is on the border with Iran."',1],['Bilal says: "The Arabian Sea is part of the Indian Ocean."',0],['Zara says: "China is to the south of Pakistan."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Beijing','Kabul','Lahore'],2],['',['Torkham','Wagah','Murree'],2],['',['China','Iran','Egypt'],2]]),
   NO('<b>Did you know?</b> A thin strip of Afghanistan, the <b>Wakhan Corridor</b>, lies between Pakistan and Tajikistan, so they do not share a border.'),
   WR('D. Why is it good to be friends with our neighbours? Give two reasons.',[L,L])),
  pg('Topic Test: Pakistan and its Neighbours (1)','A grown-up reads the instructions and marks the test out of 20.','Check Pakistan\'s neighbours and directions.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['China is north-east of Pakistan.',0],['India is west of Pakistan.',1],['Pakistan has four neighbour countries.',0],['The Arabian Sea is north of Pakistan.',1],['Pakistan is in South Asia.',0]],TF),
   BK(['Kabul','Beijing','New Delhi','Tehran','Islamabad']),
   F('2. Use the words in the box. (5 marks)',['The capital of Pakistan is {{Islamabad}}.','The capital of China is {{Beijing}}.','The capital of Iran is {{Tehran}}.','The capital of Afghanistan is {{Kabul}}.','The capital of India is {{New Delhi}}.'],1)),
  pg('Topic Test: Pakistan and its Neighbours (2)','Add up your marks from both pages.','Check border crossings and links.',
   MA('3. Match. (4 marks)',['Khunjerab Pass','Torkham','Wagah','Taftan'],['to China','to Afghanistan','to India','to Iran']),
   SO('4. Sort. Neighbour or not? (3 marks)',['neighbour','not a neighbour'],['Iran','Japan','Afghanistan'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A truck drove 120 km, then 150 km: {{270}} km.','4 buses each carried 30 people: {{120}} people.']),
   WR('6. Which neighbour would you like to visit? (1 mark)',[L]),
   HOW),
  pg('Word Mat: Pakistan and its Neighbours','Keep this mat on the table. Read the words together.','Know the key words and facts about our neighbours.',
   CN(['compass','world-map'],'<b>China</b>: north-east · <b>India</b>: east · <b>Iran</b>: west · <b>Afghanistan</b>: north-west · <b>Arabian Sea</b>: south','Directions'),
   CN(['classical-building','round-pushpin'],'<b>Islamabad</b> (Pakistan) · <b>Beijing</b> (China) · <b>New Delhi</b> (India) · <b>Tehran</b> (Iran) · <b>Kabul</b> (Afghanistan)','Capitals'),
   NO('Crossings: <b>Khunjerab Pass</b> to China · <b>Torkham</b> to Afghanistan · <b>Wagah</b> to India · <b>Taftan</b> to Iran'),
   BK(['neighbour','border','capital','South Asia','coast','highway','pass','crossing','north-east','north-west']),
   DR('Draw Pakistan and label its four neighbours.',160))]);

 /* ---- Topic 4: Rivers of Pakistan ---- */
 mo(10,'The Indus River',
  CN(['water-wave','dolphin','high-voltage'],'The Indus is about <b>3,180 km</b> long. The rare <b>Indus river dolphin</b>, our national mammal, lives in it. It is almost blind and finds food by sound. Near the sea the Indus splits into many small channels called a <b>delta</b>. <b>Tarbela Dam</b> stores its water and makes <b>electricity</b>.','The mighty Indus'),
  FP('B. Fill in.',[['dolphin','The Indus river {{dolphin}} is almost blind.'],['high-voltage','Tarbela Dam makes {{electricity}}.'],['snow-capped-mountain','The Indus starts in the mountains of {{Tibet}}.'],['water-wave','Near the sea the river forms a {{delta}}.']],2));
 mo(11,'Rivers of Punjab',
  CN(['water-wave','link','sheaf-of-rice'],'A small river that joins a bigger river is a <b>tributary</b>. The <b>Jhelum</b> and <b>Ravi</b> join the <b>Chenab</b>, and the Chenab joins the <b>Sutlej</b>. Together they flow into the <b>Indus</b>. The <b>Kabul River</b> joins the Indus at <b>Attock</b>. Their water feeds canals that water the farms of Punjab.','Tributaries'),
  CH('B. Circle.',[['A river that joins a bigger river is a',['tributary','delta'],0],['The Kabul River joins the Indus at',['Attock','Karachi'],0],['Mangla Dam is on the',['Jhelum','Ravi'],0],['Punjab means land of five',['waters','mountains'],0]]),
  WR('C. Which river is closest to your city?',[L]));
 mo(12,'Why Rivers Matter',
  CN(['potable-water','tractor','high-voltage','fish'],'Rivers give us water to <b>drink</b>, water for <b>farms</b>, <b>electricity</b> from dams and <b>fish</b> to eat. Rubbish, waste from factories and dirty drains <b>pollute</b> rivers and harm the people and animals that need them.','Rivers help us'),
  SO('B. Sort. Helps the river or harms it?',['helps','harms'],['planting trees on the banks','factory waste in the water','picking up litter','plastic bags in the river'],[0,1,0,1]));
 addPages(S,'Rivers of Pakistan',[
  pg('Rivers Warm-up ★','Start here if this topic is new. Trace the Indus on a map with your finger.','Name the Indus and say how rivers help us.',
   CN(['water-wave','snow-capped-mountain','ship'],'A <b>river</b> is fresh water flowing to the sea. The <b>Indus</b> is Pakistan\'s longest river. It starts in the <b>mountains</b> and flows south to the <b>Arabian Sea</b>.','The Indus'),
   CP('A. Do rivers help with this? Circle yes or no.',[['potable-water','drinking water',0],['sheaf-of-rice','growing crops',0],['fish','fishing',0],['video-game','video games',1],['high-voltage','electricity',0],['pizza','making pizza boxes',1]],YN),
   BK(['Indus','sea','farms','dam']),
   F('B. Use the words in the box.',['The {{Indus}} is our longest river.','It flows into the Arabian {{Sea}}.','River water helps {{farms}} grow crops.','A {{dam}} stores river water.'],1),
   DR('C. Draw a river flowing from the mountains to the sea.',35)),
  pg('Rivers Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how Pakistan\'s rivers join and why they matter.',
   CH('A. True or false? Circle.',[['The Indus river dolphin is our national mammal.',0],['A delta forms where a river starts.',1],['Lahore is on the river Ravi.',0],['The Kabul River joins the Indus at Attock.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Rivers flow uphill to the mountains."',1],['Hina says: "Tarbela Dam is on the Indus."',0],['Omar says: "Throwing rubbish in a river is fine."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Jhelum','Chenab','Ravi','Thar'],3],['',['Tarbela','Mangla','Warsak','Murree'],3],['',['tributary','delta','canal','desert'],3]]),
   WR('D. Write a short message asking people to keep rivers clean.',[L,L])),
  pg('Topic Test: Rivers of Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about the Indus and Punjab rivers.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The Indus is the longest river in Pakistan.',0],['The Indus flows into the Arabian Sea.',0],['Mangla Dam is on the Indus.',1],['Rivers give us fresh water.',0],['Punjab means land of five deserts.',1]],TF),
   BK(['Tibet','Tarbela','tributary','Ravi','delta']),
   F('2. Use the words in the box. (5 marks)',['The Indus starts in {{Tibet}}.','{{Tarbela}} Dam is on the Indus.','A river that joins a bigger one is a {{tributary}}.','Lahore is on the {{Ravi}}.','Many small channels near the sea make a {{delta}}.'],1)),
  pg('Topic Test: Rivers of Pakistan (2)','Add up your marks from both pages.','Check why rivers matter.',
   MA('3. Match. (4 marks)',['Jhelum','dam','canal','dolphin'],['has Mangla Dam on it','stores water and makes electricity','carries water to fields','lives in the Indus']),
   SO('4. Sort. Helps or harms the river? (3 marks)',['helps','harms'],['planting trees','dumping rubbish','saving water'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A boat travels 15 km a day. In 6 days it goes {{90}} km.','40 dolphins were counted. 8 more were found. Now there are {{48}}.']),
   WR('6. Write one way you can save water at home. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Rivers of Pakistan','Keep this mat on the table. Read the words together.','Know the key words and facts about our rivers.',
   CN(['snow-capped-mountain','water-wave','ship'],'<b>Indus</b>: about 3,180 km, from <b>Tibet</b> to the <b>Arabian Sea</b> · <b>delta</b> near the sea · <b>Indus river dolphin</b>','The Indus'),
   CN(['link','high-voltage','sheaf-of-rice'],'Punjab rivers: <b>Jhelum</b>, <b>Chenab</b>, <b>Ravi</b>, <b>Sutlej</b>, <b>Beas</b> · <b>Kabul River</b> joins at Attock · dams: <b>Tarbela</b> (Indus), <b>Mangla</b> (Jhelum)','Tributaries and dams'),
   CY('A river\'s journey',[['snow-capped-mountain','glacier melts'],['water-wave','river flows'],['link','tributaries join'],['sheaf-of-rice','waters farms'],['ship','reaches the sea']]),
   BK(['river','source','tributary','delta','dam','canal','electricity','pollution','Indus','dolphin']),
   DR('Draw the Indus with one dam and one city.',70))]);
});

/* D106: Grade 3 Geography topics 5 to 8. Old pages p13 to p24 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const GRID={t:"map",rows:["3|hospital:hospital|water-wave:lake|tractor:farm","2|houses:houses|deciduous-tree:park|convenience-store:shop","1|school:school|bus-stop:bus stop|mosque:mosque","&nbsp;|A|B|C"]};

 /* ---- Topic 5: Crops and resources ---- */
 mo(13,'Crops of Pakistan',
  CN(['sheaf-of-rice','ear-of-corn','tractor'],'Pakistan has two crop seasons. <b>Rabi</b> crops are sown in autumn and grow through the cool winter, such as <b>wheat</b>, <b>gram</b> and <b>mustard</b>. <b>Kharif</b> crops are sown in spring and grow in the hot, wet summer, such as <b>rice</b>, <b>cotton</b>, <b>maize</b> and <b>sugarcane</b>. Wheat is our main food crop and cotton is our main crop for cloth.','Two crop seasons'),
  CH('B. Rabi or Kharif? Circle.',[['wheat',0],['cotton',1],['rice',1],['mustard',0]],['Rabi','Kharif']));
 mo(14,'Where Is It Found?',
  CN(['fire','rock','gem-stone','oil-drum'],'<b>Natural resources</b> are useful things we get from nature. Natural gas was found at <b>Sui</b> in Balochistan in 1952. The <b>Khewra Salt Mine</b> in Punjab is one of the biggest salt mines in the world. <b>Thar</b> in Sindh has huge stores of <b>coal</b>. Oil comes from wells in the <b>Potohar Plateau</b>. Copper and gold are found in <b>Chagai</b>, Balochistan, and emeralds in <b>Swat</b>.','Treasures under the ground'),
  CH('B. Circle the right place.',[['Coal',['Thar','Murree'],0],['Natural gas',['Sui','Hunza'],0],['Emeralds',['Swat','Karachi'],0],['Oil',['Potohar','Thar desert'],0]]));
 mo(15,'Uses of Resources',
  CN(['t-shirt','bread','high-voltage','fuel-pump'],'We turn resources into things we use every day. <b>Cotton</b> becomes thread and cloth in factories in Faisalabad. <b>Wheat</b> is ground into flour for roti. <b>Oil</b> becomes petrol for cars. <b>Coal</b>, <b>gas</b> and <b>water</b> make <b>electricity</b>. <b>Marble</b> and <b>stone</b> are used to build houses.','From nature to home'),
  MA('B. Match the resource to what we make.',['cotton','wheat','oil','marble'],['shirts and bedsheets','flour for roti','petrol for cars','floors and buildings']));
 addPages(S,'Crops and resources',[
  pg('Crops Warm-up ★','Start here if this topic is new. Look in the kitchen for food made from crops.','Name crops and resources we use every day.',
   CN(['sheaf-of-rice','mango','potato'],'A <b>crop</b> is a plant that farmers grow for food or to make things. <b>Wheat</b> gives us roti. <b>Rice</b> gives us biryani. <b>Cotton</b> gives us cloth. A <b>resource</b> is anything useful from nature, like water, gas and salt.','Crops and resources'),
   CP('A. Is it a crop? Circle yes or no.',[['sheaf-of-rice','rice',0],['automobile','car',1],['mango','mango',0],['television','television',1]],YN),
   BK(['roti','cloth','sugar','cooking']),
   F('B. Use the words in the box.',['Wheat is made into {{roti}}.','Cotton is made into {{cloth}}.','Sugarcane is made into {{sugar}}.','We use gas for {{cooking}}.'],1),
   DR('C. Draw a farmer in a field of wheat.',35)),
  pg('Crops Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain where crops and resources come from and how we use them.',
   CH('A. True or false? Circle.',[['Wheat is a Rabi crop.',0],['Cotton grows in the cold winter.',1],['Natural gas was found at Sui.',0],['Coal is a crop.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Salt comes from Khewra in Punjab."',0],['Hina says: "Rice is sown in winter."',1],['Omar says: "Oil is used to make petrol."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['wheat','rice','coal'],2],['',['gas','oil','mango'],2],['',['Sui','Khewra','Mars'],2]]),
   WR('D. Gas and coal will run out one day. Write two ways we can save them.',[L,L])),
  pg('Topic Test: Crops and Resources (1)','A grown-up reads the instructions and marks the test out of 20.','Check crops and their seasons.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Rabi crops grow in winter.',0],['Rice is a Kharif crop.',0],['Mangoes grow well in Multan.',0],['Cotton is used to make bread.',1],['Kinnow oranges grow around Sargodha.',0]],TF),
   BK(['wheat','cotton','Kharif','Rabi','sugarcane']),
   F('2. Use the words in the box. (5 marks)',['Our main food crop is {{wheat}}.','Cloth is made from {{cotton}}.','Summer crops are called {{Kharif}} crops.','Winter crops are called {{Rabi}} crops.','Sugar comes from {{sugarcane}}.'],1)),
  pg('Topic Test: Crops and Resources (2)','Add up your marks from both pages.','Check natural resources and their uses.',
   MA('3. Match. (4 marks)',['Sui','Khewra','Thar','Swat'],['natural gas','salt','coal','emeralds']),
   SO('4. Sort. Crop or resource from the ground? (3 marks)',['crop','from the ground'],['gram','coal','maize'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A farmer has 8 sacks of wheat. He sells 3. He has {{5}} sacks left.','One bale holds 20 kg of cotton. 4 bales hold {{80}} kg.']),
   WR('6. Name one thing in your home made from a crop. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Crops and Resources','Keep this mat on the table. Read the words together.','Know the key words for crops and resources.',
   CN(['snowflake','sheaf-of-rice'],'<b>Rabi</b> (winter): wheat, gram, mustard · <b>Kharif</b> (summer): rice, cotton, maize, sugarcane · fruit: mangoes (Multan), kinnow (Sargodha), apples (Balochistan)','Crops'),
   CN(['fire','rock','gem-stone'],'<b>gas</b>: Sui · <b>salt</b>: Khewra · <b>coal</b>: Thar · <b>oil</b>: Potohar · <b>copper, gold</b>: Chagai · <b>emeralds</b>: Swat','Resources'),
   CY('Cotton to clothes',[['seedling','cotton plant'],['tractor','picked'],['factory','spun into thread'],['t-shirt','cloth and clothes']]),
   BK(['crop','harvest','Rabi','Kharif','resource','mine','natural gas','coal','salt','factory']),
   DR('Draw one crop and one resource. Label them.',60))]);

 /* ---- Topic 6: Mountain ranges ---- */
 mo(16,'Three Great Ranges',
  CN(['snow-capped-mountain','mountain','compass'],'Three great mountain ranges meet in the north of Pakistan. The <b>Karakoram</b> has <b>K2</b> (8,611 m), the second highest mountain in the world. The <b>Himalayas</b> have <b>Nanga Parbat</b> (8,126 m). The <b>Hindu Kush</b> has <b>Tirich Mir</b> (7,708 m) in Chitral. Lower ranges, the <b>Sulaiman</b> and <b>Kirthar</b>, run down the west.','Where the giants meet'),
  CH('B. Circle.',[['K2 is in the',['Karakoram','Kirthar'],0],['Tirich Mir is in',['Chitral','Karachi'],0],['The highest of these three is',['K2','Tirich Mir'],0],['The Kirthar Range is in the',['west','north'],0]]),
  F('C. Order the mountains from highest to lowest.',['1st: {{K2}}','2nd: {{Nanga Parbat}}','3rd: {{Tirich Mir}}'],3));
 mo(17,'Mountain Facts',
  CN(['ice','thermometer','water-wave'],'The higher you climb, the <b>colder</b> it gets and the thinner the air. That is why mountain tops have snow all year. Pakistan has some of the longest <b>glaciers</b> outside the poles, such as <b>Siachen</b>, <b>Biafo</b> and <b>Baltoro</b>. In summer they melt and feed the <b>Indus</b> and its rivers. Pakistan has five of the world\'s fourteen mountains over 8,000 m.','Snow, ice and rivers'),
  BK(['colder','glacier','Indus','8,000']),
  F('B. Use the words in the box.',['High up, the air is {{colder}}.','Baltoro is a long {{glacier}}.','Melting ice feeds the {{Indus}}.','Five of our peaks are over {{8,000}} m.'],1),
  CH('C. Circle.',[['A glacier is made of',['ice','sand'],0],['At the top of K2 it is',['freezing','hot'],0]]));
 mo(18,'Mountain Life',
  CN(['house','goat','cherries','snow-capped-mountain'],'Life in the mountains is different. Farmers cut <b>terraces</b>, flat steps in the hillside, to grow crops. People dry <b>apricots</b> and <b>cherries</b> in Hunza. Houses of <b>stone</b> and <b>wood</b> have thick walls to keep warm. Families keep <b>goats</b> and <b>yaks</b>, and <b>tourists</b> come to see the peaks.','Living high up'),
  CH('B. True or false? Circle.',[['Terraces are flat steps for farming.',0],['Mountain houses have thin walls.',1],['Yaks can live in cold places.',0],['Snow can block mountain roads in winter.',0]],TF),
  CN(['leopard','deer'],'Mountain animals have thick fur. The <b>snow leopard</b> hunts on rocky slopes. The <b>markhor</b>, our national animal, is a wild goat with long twisted horns.','Mountain animals'));
 addPages(S,'Mountain ranges',[
  pg('Mountains Warm-up ★','Start here if this topic is new. Find the north of Pakistan on a map.','Name Pakistan\'s mountain ranges and highest peak.',
   CN(['snow-capped-mountain','mountain'],'A <b>mountain range</b> is a long line of mountains. The north of Pakistan has three ranges: the <b>Karakoram</b>, the <b>Himalayas</b> and the <b>Hindu Kush</b>. <b>K2</b> is our highest mountain. It is covered in snow.','Mountains of the north'),
   CP('A. Would you see it on a high mountain? Circle yes or no.',[['snowflake','snow',0],['ice','ice',0],['palm-tree','palm trees',1],['goat','goats',0],['beach-with-umbrella','a beach',1],['cold-face','cold wind',0]],YN),
   BK(['K2','snow','cold','glacier']),
   F('B. Use the words in the box.',['Our highest mountain is {{K2}}.','Mountain tops are covered in {{snow}}.','It is very {{cold}} at the top.','A river of ice is a {{glacier}}.'],1),
   DR('C. Draw a mountain with snow on top.',35)),
  pg('Mountains Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how mountains affect weather, rivers and people.',
   CH('A. True or false? Circle.',[['Nanga Parbat is in the Himalayas.',0],['It gets warmer as you climb higher.',1],['Glaciers feed our rivers.',0],['Tirich Mir is in the Hindu Kush.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "K2 is the highest mountain in the world."',1],['Hina says: "Farmers use terraces on steep hills."',0],['Omar says: "The Karakoram Highway goes to China."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Karakoram','Himalayas','Thar'],2],['',['K2','Nanga Parbat','Clifton'],2],['',['Siachen','Baltoro','Sui'],2]]),
   WR('D. Why do many rivers start in the mountains? Explain.',[L,L])),
  pg('Topic Test: Mountain Ranges (1)','A grown-up reads the instructions and marks the test out of 20.','Check mountain ranges and peaks.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['K2 is in the Karakoram.',0],['Nanga Parbat is in the Hindu Kush.',1],['Pakistan has five peaks over 8,000 m.',0],['Mountain tops are warm.',1],['The Kirthar Range is in the west.',0]],TF),
   BK(['K2','Tirich Mir','glacier','terraces','markhor']),
   F('2. Use the words in the box. (5 marks)',['The second highest mountain in the world is {{K2}}.','{{Tirich Mir}} is the highest peak in the Hindu Kush.','Siachen is a long {{glacier}}.','Farmers grow crops on {{terraces}}.','Our national animal, the {{markhor}}, lives in the mountains.'],1)),
  pg('Topic Test: Mountain Ranges (2)','Add up your marks from both pages.','Check mountain facts and mountain life.',
   MA('3. Match. (4 marks)',['K2','Nanga Parbat','Tirich Mir','Khunjerab Pass'],['Karakoram','Himalayas','Hindu Kush','road to China']),
   CH('4. Circle. (3 marks)',[['Mountain houses are made of',['stone and wood','glass and steel'],0],['Hunza is famous for',['apricots','camels'],0],['Glaciers melt most in',['summer','winter'],0]]),
   WP('5. Solve. (2 marks)',['A climber is at 6,000 m. The top is at 8,000 m. He has {{2,000}} m to go.','A glacier moves 2 m a day. In 10 days it moves {{20}} m.']),
   WR('6. Name one animal that lives in the mountains. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Mountain Ranges','Keep this mat on the table. Read the words together.','Know the key words and facts about mountains.',
   CN(['snow-capped-mountain','mountain'],'<b>Karakoram</b>: K2 (8,611 m) · <b>Himalayas</b>: Nanga Parbat (8,126 m) · <b>Hindu Kush</b>: Tirich Mir (7,708 m) · western ranges: <b>Sulaiman</b>, <b>Kirthar</b>','Ranges and peaks'),
   CN(['ice','goat','house'],'<b>range</b>: a line of mountains · <b>peak</b>: the top · <b>glacier</b>: a river of ice · <b>pass</b>: a way through mountains · <b>terrace</b>: flat steps for farming','Key words'),
   NO('Glaciers: <b>Siachen</b>, <b>Biafo</b>, <b>Baltoro</b> · Animals: <b>markhor</b>, <b>snow leopard</b>, <b>yak</b> · Road: <b>Karakoram Highway</b> to China'),
   BK(['range','peak','glacier','pass','valley','terrace','K2','Karakoram','Himalayas','Hindu Kush']),
   DR('Draw three mountains and label K2, Nanga Parbat and Tirich Mir.',125))]);

 /* ---- Topic 7: Deserts and coasts ---- */
 mo(19,'Deserts of Pakistan',
  CN(['desert','camel','cactus','peacock'],'A <b>desert</b> gets very little rain. Pakistan has four big deserts: <b>Thar</b> in Sindh, <b>Cholistan</b> and <b>Thal</b> in Punjab, and <b>Kharan</b> in Balochistan. Days are very hot and nights can be cold. People keep <b>camels</b>, goats and cows, and get water from deep <b>wells</b>. Peacocks live in the Thar, and <b>Derawar Fort</b> stands in Cholistan.','Hot, dry lands'),
  CH('B. True or false? Circle.',[['Deserts get lots of rain.',1],['Camels can walk far without water.',0],['Thar is in Sindh.',0],['Desert nights can be cold.',0]],TF),
  FP('C. Fill in.',[['camel','The {{camel}} is the ship of the desert.'],['peacock','Many {{peacocks}} live in the Thar.']],2));
 mo(20,'The Coast',
  CN(['water-wave','ship','fish','turtle'],'Pakistan\'s <b>coast</b> on the Arabian Sea is about <b>1,000 km</b> long, from Sindh to Balochistan. Ships come to the ports of <b>Karachi</b>, <b>Port Qasim</b> and <b>Gwadar</b>. <b>Mangrove</b> forests grow in the salty water of the Indus delta and protect the coast from storms. <b>Green turtles</b> lay their eggs on Karachi\'s beaches.','Our coastline'),
  CH('B. Circle.',[['Mangroves grow in',['salty water','sand dunes'],0],['A port is a place for',['ships','planes'],0]]),
  MA('C. Match.',['Clifton','Gwadar','Indus delta','Astola'],['a beach in Karachi','a port in Balochistan','mangrove forests','an island']));
 mo(21,'Desert or Coast?',
  CN(['desert','beach-with-umbrella'],'A <b>desert</b> is dry, with sand, rocks and very little rain. The <b>coast</b> is where the land meets the sea. It has waves, beaches and a damp, salty wind. People in the desert raise animals. Many people on the coast work as <b>fishermen</b> or at the <b>ports</b>.','Two very different places'),
  SO('B. Sort. Desert or coast?',['desert','coast'],['sand dunes','fishing boats','camels','mangroves','deep wells','crabs'],[0,1,0,1,0,1]));
 addPages(S,'Deserts and coasts',[
  pg('Deserts and Coasts Warm-up ★','Start here if this topic is new. Look at pictures of a desert and a beach.','Say what deserts and coasts are like.',
   CN(['desert','water-wave'],'A <b>desert</b> is a dry, sandy place with very little rain. The <b>coast</b> is where the land meets the <b>sea</b>. Pakistan has deserts like the <b>Thar</b>, and a coast on the <b>Arabian Sea</b>.','Desert and coast'),
   CP('A. Desert or coast? Circle.',[['camel','camel',0],['fish','fish',1],['cactus','cactus',0],['sailboat','boat',1],['desert','sand dunes',0],['spiral-shell','shell',1]],['desert','coast']),
   BK(['dry','sea','camel','fish']),
   F('B. Use the words in the box.',['A desert is hot and {{dry}}.','The coast is next to the {{sea}}.','A {{camel}} can live in the desert.','Fishermen catch {{fish}}.'],1),
   DR('C. Draw a beach with a boat.',35)),
  pg('Deserts and Coasts Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how people live in deserts and on the coast.',
   CH('A. True or false? Circle.',[['Kharan is a desert in Balochistan.',0],['Mangroves protect the coast.',0],['Gwadar is in the Thar.',1],['Pakistan\'s coast is about 1,000 km long.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Deserts are hot at night too."',1],['Hina says: "Karachi is a big port."',0],['Omar says: "Cholistan is in Sindh."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Thar','Thal','Gwadar'],2],['',['crab','fish','camel'],2],['',['Karachi','Gwadar','Bahawalpur'],2]]),
   WR('D. Water is hard to find in the Thar. Write two ways people can save water there.',[L,L])),
  pg('Topic Test: Deserts and Coasts (1)','A grown-up reads the instructions and marks the test out of 20.','Check Pakistan\'s deserts.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Thar is in Sindh.',0],['Deserts get a lot of rain.',1],['Cholistan is in Punjab.',0],['Camels are useful in the desert.',0],['Kharan is in Punjab.',1]],TF),
   BK(['Thal','wells','camel','Derawar','cactus']),
   F('2. Use the words in the box. (5 marks)',['{{Thal}} is a desert in Punjab.','In the desert people get water from {{wells}}.','The {{camel}} is called the ship of the desert.','{{Derawar}} Fort is in Cholistan.','A {{cactus}} stores water in its stem.'],1)),
  pg('Topic Test: Deserts and Coasts (2)','Add up your marks from both pages.','Check Pakistan\'s coast.',
   MA('3. Match. (4 marks)',['Karachi','Gwadar','mangroves','green turtles'],['our biggest port','a port in Balochistan','trees in salty water','lay eggs on beaches']),
   SO('4. Sort. Desert or coast? (3 marks)',['desert','coast'],['sand dunes','fishing boats','camels'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A camel walks 30 km a day. In 3 days it walks {{90}} km.','A boat caught 25 fish in the morning and 15 later. It caught {{40}} fish.']),
   WR('6. Name one job people do on the coast. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Deserts and Coasts','Keep this mat on the table. Read the words together.','Know the key words for deserts and coasts.',
   CN(['desert','camel'],'<b>Thar</b> (Sindh) · <b>Cholistan</b>, <b>Thal</b> (Punjab) · <b>Kharan</b> (Balochistan) · hot days, cold nights · camels, wells, peacocks','Deserts'),
   CN(['water-wave','ship'],'about <b>1,000 km</b> on the Arabian Sea · ports: <b>Karachi</b>, <b>Port Qasim</b>, <b>Gwadar</b> · <b>mangroves</b> in the Indus delta · <b>Astola</b> island','Coast'),
   NO('<b>desert</b>: dry land · <b>dune</b>: a hill of sand · <b>well</b>: a deep hole for water · <b>coast</b>: where land meets sea · <b>port</b>: a place for ships · <b>delta</b>: river mouth with many channels'),
   BK(['desert','dune','well','camel','coast','port','beach','mangrove','fishing','delta']),
   DR('Draw a desert on one side and the coast on the other.',190))]);

 /* ---- Topic 8: Map skills ---- */
 mo(22,'Grid References',
  GRID,
  F('B. Read along for the letter, then up for the number.',['What is at C3? {{farm}}','Where is the bus stop? {{B1}}'],2));
 mo(23,'Compass Points',
  CN(['compass','sunrise','sunset'],'A <b>compass</b> needle always points <b>north</b>. The four main points are north, east, south and west: remember "<b>N</b>ever <b>E</b>at <b>S</b>oggy <b>W</b>affles". Between them are north-east, south-east, south-west and north-west. The sun <b>rises in the east</b> and <b>sets in the west</b>.','Eight points'),
  CH('B. Circle.',[['The sun rises in the',['east','west'],0],['Opposite north is',['south','east'],0],['Opposite north-east is',['south-west','north-west'],0],['A compass needle points',['north','south'],0]]));
 mo(24,'Scale',
  CN(['straight-ruler','world-map'],'A map is much smaller than the real land. The <b>scale</b> tells us how far 1 cm on the map is in real life. If <b>1 cm = 10 km</b>, then 4 cm on the map is 40 km on the ground. Measure with a <b>ruler</b>, then multiply.','Using a scale'),
  WP('B. Now use this scale: 1 cm = 5 km.',['2 cm on the map = {{10}} km','6 cm on the map = {{30}} km','A road is 20 km long. On the map it is {{4}} cm.']),
  CH('C. Scale: 1 cm = 10 km. Circle the longer trip.',[['',['3 cm','50 km'],1],['',['7 cm','60 km'],0],['',['2 cm','15 km'],0]]));
 addPages(S,'Map skills',[
  pg('Map Skills Warm-up ★','Start here if this topic is new. Look at a map of your city with a grown-up.','Use a simple grid and the four compass points.',
   CN(['compass','world-map'],'A <b>map</b> shows a place from above. <b>North</b> is at the top.','Maps'),
   GRID,
   CH('A. Use the grid map. Circle.',[['The lake is',['north of the park','south of the park'],0],['The school is in',['A1','C3'],0]])),
  pg('Map Skills Challenge ★★★','Read each question on your own first. A grown-up can help.','Use grids, eight compass points and scale together.',
   GRID,
   CH('A. Use the grid map. True or false? Circle.',[['The farm is north-east of the park.',0],['The school is north-west of the park.',1],['The hospital is at A3.',0]],TF),
   WR('B. Write directions from the houses to the lake. Use compass words.',[L])),
  pg('Topic Test: Map Skills (1)','A grown-up reads the instructions and marks the test out of 20.','Check grid references and compass points.',
   SC(20,10,16),
   GRID,
   F('1. Use the grid map. Write the place or the grid reference. (6 marks)',['A3: {{hospital}}','C2: {{shop}}','C1: {{mosque}}','B2: {{park}}','lake: {{B3}}','houses: {{A2}}'],3),
   CH('2. Opposites. Circle. (2 marks)',[['Opposite east is',['west','north'],0],['Opposite south-west is',['north-east','south-east'],0]])),
  pg('Topic Test: Map Skills (2)','Add up your marks from both pages.','Check compass points, scale, keys and symbols.',
   F('3. Fill in the compass words. (5 marks)',['A compass points {{north}}.','The sun rises in the {{east}}.','The sun sets in the {{west}}.','South and east: {{south-east}}','North and west: {{north-west}}'],2),
   MA('4. Match. (4 marks)',['key','scale','grid','compass rose'],['explains the symbols','shows real distance','squares with letters and numbers','shows directions']),
   WP('5. Scale 1 cm = 10 km. Solve. (2 marks)',['6 cm on the map = {{60}} km','A 90 km road is {{9}} cm on the map.']),
   WR('6. Draw or describe a map symbol for a hospital. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Map Skills','Keep this mat on the table. Read the words together.','Know the key words for using maps.',
   {t:"map",rows:["NW|N|NE","W|compass:centre|E","SW|S|SE"]},
   CN(['world-map','round-pushpin','straight-ruler'],'<b>grid reference</b>: letter along, then number up (B2) · <b>scale</b>: 1 cm on the map = a real distance · <b>key</b>: explains the symbols · <b>compass rose</b>: shows directions','Map words'),
   NO('Remember the order: <b>N</b>ever <b>E</b>at <b>S</b>oggy <b>W</b>affles. The sun rises in the <b>east</b> and sets in the <b>west</b>.'),
   BK(['map','grid','reference','compass','north','south','east','west','scale','key','symbol']),
   DR('Draw a map of your room with a key.',60))]);
});

/* D107: Grade 3 Geography topics 9 to 12. Old pages p25 to p50 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const WC=['weather','climate'];

 /* ---- Topic 9: Cities and population ---- */
 mo(25,'Biggest Cities',
  CN(['cityscape','ship','classical-building'],'<b>Karachi</b> is Pakistan\'s biggest city, with about 20 million people, and our busiest <b>port</b>. <b>Lahore</b>, the capital of Punjab, is the second biggest and is called the city of gardens. <b>Faisalabad</b> is famous for <b>textile</b> mills. <b>Islamabad</b> is our <b>capital city</b>. It was planned and built in the 1960s next to <b>Rawalpindi</b>. <b>Peshawar</b> is one of the oldest cities in South Asia.','Pakistan\'s big cities'),
  CH('B. Circle.',[['The biggest city is',['Karachi','Quetta'],0],['The capital city is',['Islamabad','Lahore'],0],['Big ships come to',['Karachi','Faisalabad'],0],['The twin city of Islamabad is',['Rawalpindi','Multan'],0]]));
 mo(26,'City Life',
  CN(['office-building','house','sheaf-of-rice'],'Villages, where fewer people live and many work on farms, are <b>rural</b> places. Towns and cities are <b>urban</b> places. Many people <b>move</b> from villages to cities to find <b>jobs</b>, better <b>schools</b> and <b>hospitals</b>. Moving to live in a new place is called <b>migration</b>. As more people arrive, cities grow bigger and busier.','Rural and urban'),
  CH('B. More true or false. Circle.',[['A village is an urban place.',1],['Migration means moving to live in a new place.',0],['Cities have more people than villages.',0]],TF),
  SO('C. Sort. A good thing or a problem in a big city?',['good thing','problem'],['big hospitals','traffic jams','factory jobs','smog'],[0,1,0,1]));
 mo(27,'My City',
  CN(['round-pushpin','world-map'],'Every town and city has <b>landmarks</b>: famous places that people know, like a fort, a park, a mosque, a market or a tall tower. A <b>fact file</b> gives the name of a place, its province, its landmarks and what it is known for.','Write about your place'),
  WR('B. Answer about the place where you live.',['My city, town or village is called __________________.','It is in the province of __________________.','A famous landmark is __________________.','Many people there work in __________________.','One thing I would change is __________________.']),
  DR('C. Draw a landmark in your city or town and label it.',55));
 addPages(S,'Cities and population',[
  pg('Cities Warm-up ★','Start here if this topic is new. Talk about the city or town nearest to you.','Name Pakistan\'s big cities and say what a city is.',
   CN(['cityscape','house'],'A <b>city</b> is a big place where very many people live and work. A <b>village</b> is a small place with fields and fewer people. <b>Karachi</b> is our biggest city. <b>Islamabad</b> is our capital city.','City or village?'),
   CP('A. Would you see it in a big city? Circle yes or no.',[['bus','buses',0],['office-building','tall buildings',0],['sheaf-of-rice','big wheat fields',1],['hospital','big hospitals',0],['tractor','tractors ploughing',1],['automobile','lots of cars',0]],YN),
   BK(['Karachi','Islamabad','village','city']),
   F('B. Use the words in the box.',['Our biggest city is {{Karachi}}.','Our capital city is {{Islamabad}}.','A small place with fields is a {{village}}.','A big place with very many people is a {{city}}.'],1),
   DR('C. Draw a busy city street.',35)),
  pg('Cities Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why cities grow and compare rural and urban life.',
   CH('A. True or false? Circle.',[['Karachi is the capital of Pakistan.',1],['Islamabad was planned and built in the 1960s.',0],['Faisalabad is famous for textiles.',0],['Rural places have the most people.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Lahore is the capital of Punjab."',0],['Hina says: "Quetta is a port on the sea."',1],['Omar says: "People move to cities to find jobs."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Karachi','Lahore','Sahara'],2],['',['urban','city','village'],2],['',['traffic','smog','fresh air'],2]]),
   WR('D. Karachi grew because of its port. Explain how a port brings people and jobs.',[L,L])),
  pg('Topic Test: Cities and Population (1)','A grown-up reads the instructions and marks the test out of 20.','Check Pakistan\'s big cities.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Karachi is our biggest city.',0],['Islamabad is the capital of Pakistan.',0],['Lahore is the capital of Sindh.',1],['A village is a rural place.',0],['Cities never have traffic jams.',1]],TF),
   BK(['port','textiles','migration','Rawalpindi','gardens']),
   F('2. Use the words in the box. (5 marks)',['Ships load and unload at a {{port}}.','Faisalabad is famous for {{textiles}}.','Moving to live in a new place is {{migration}}.','Islamabad\'s twin city is {{Rawalpindi}}.','Lahore is called the city of {{gardens}}.'],1)),
  pg('Topic Test: Cities and Population (2)','Add up your marks from both pages.','Check rural and urban places and why cities grow.',
   MA('3. Match the city to its province. (4 marks)',['Lahore','Karachi','Peshawar','Quetta'],['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan']),
   SO('4. Sort. Rural or urban? (3 marks)',['rural','urban'],['wheat fields','tall flats','small village'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A bus carries 40 people. 3 buses carry {{120}} people.','A village has 500 people. 200 move to the city. {{300}} people are left.']),
   WR('6. Give one reason people move to cities. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Cities and Population','Keep this mat on the table. Read the words together.','Know the key words for cities and population.',
   CN(['cityscape','ship'],'<b>Karachi</b>: biggest city and port · <b>Lahore</b>: capital of Punjab, city of gardens · <b>Islamabad</b>: capital of Pakistan · <b>Faisalabad</b>: textiles · <b>Peshawar</b>: old city near the Khyber Pass · <b>Quetta</b>: capital of Balochistan','Big cities'),
   CN(['house','office-building'],'<b>rural</b>: villages and farms, fewer people · <b>urban</b>: towns and cities, many people · <b>migration</b>: moving to live in a new place · <b>population</b>: the number of people who live in a place','Key ideas'),
   CY('Why cities grow',[['house','village'],['bus','people move'],['factory','new jobs'],['cityscape','city grows']]),
   BK(['city','town','village','population','rural','urban','migration','port','capital','landmark']),
   DR('Draw a city and a village side by side.',60))]);

 /* ---- Topic 10: Floods and earthquakes ---- */
 mo(28,'Natural Disasters',
  CN(['water-wave','cloud-with-rain','derelict-house'],'A <b>natural disaster</b> is a dangerous event caused by nature. <b>Floods</b> happen when heavy <b>monsoon</b> rain in summer makes rivers overflow. In 2022 floods covered about a third of Pakistan. An <b>earthquake</b> happens when rocks deep under the ground move and the ground shakes. On 8 October 2005 a strong earthquake hit northern Pakistan and Kashmir. <b>Droughts</b>, <b>landslides</b> and <b>cyclones</b> are natural disasters too.','When nature is dangerous'),
  CH('B. Circle.',[['Floods often come after',['monsoon rain','a cold night'],0],['In an earthquake the ground',['shakes','turns to ice'],0],['A long time with no rain is a',['drought','flood'],0],['A cyclone is a strong storm from the',['sea','desert'],0]]));
 mo(29,'Stay Safe',
  CN(['house','backpack','telephone'],'In an <b>earthquake</b>: <b>drop</b> to the floor, take <b>cover</b> under a strong table and <b>hold on</b>. Stay away from windows. When the shaking stops, walk out calmly. Never use a lift. In a <b>flood</b>: move to <b>high ground</b>, keep away from moving water and switch off the electricity. Call <b>1122</b> for rescue.','Stay calm, stay safe'),
  CH('B. Flood safety. Circle safe or not safe.',[['move up to high ground',0],['play in flood water',1],['keep away from electric wires',0],['walk across a fast river',1],['listen to the radio for news',0]],['safe','not safe']),
  F('C. Fill in.',['The rescue number is {{1122}}.','In an earthquake: drop, cover and {{hold on}}.'],1));
 mo(30,'Helping After a Flood',
  CN(['handshake','tent','droplet'],'After a flood, families may lose their homes, crops and animals. They need <b>clean water</b>, <b>food</b>, <b>tents</b>, <b>medicine</b> and dry <b>clothes</b>. Rescue workers, soldiers and volunteers help them. The <b>NDMA</b> (National Disaster Management Authority) plans help across Pakistan. Children can help too, by giving and by sharing.','Helping hands'),
  CP('B. Would it help a flood family? Circle yes or no.',[['potable-water','clean drinking water',0],['tent','a tent',0],['video-game','a video game',1],['pill','medicine',0],['t-shirt','dry clothes',0],['balloon','balloons',1]],YN),
  DR('C. Draw a poster asking people to help flood families.',30));
 addPages(S,'Floods and earthquakes',[
  pg('Disasters Warm-up ★','Start here if this topic is new. Talk about what to do in an emergency.','Say what floods and earthquakes are and how to stay safe.',
   CN(['water-wave','derelict-house'],'A <b>flood</b> is when water covers land that is usually dry. An <b>earthquake</b> is when the ground shakes. These are <b>natural disasters</b>. We stay safe by staying calm and listening to grown-ups.','Floods and earthquakes'),
   CP('A. Flood or earthquake? Circle.',[['cloud-with-rain','too much rain',0],['derelict-house','the ground shakes',1],['water-wave','rivers overflow',0],['brick','walls crack and fall',1]],['flood','earthquake']),
   BK(['shakes','water','1122','table']),
   F('B. Use the words in the box.',['In an earthquake the ground {{shakes}}.','In a flood, {{water}} covers the land.','Hide under a strong {{table}}.','Call {{1122}} for rescue.'],1),
   DR('C. Draw yourself doing drop, cover and hold on.',35)),
  pg('Disasters Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain causes of disasters and the best ways to stay safe.',
   CH('A. True or false? Circle.',[['Monsoon rain can cause floods.',0],['You should use the lift in an earthquake.',1],['A drought is a time with too much rain.',1],['Cyclones come from the sea.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Stand next to the window in an earthquake."',1],['Hina says: "Move to high ground in a flood."',0],['Omar says: "The 2005 earthquake hit northern Pakistan."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['flood','earthquake','rainbow'],2],['',['tent','medicine','toy car'],2],['',['drop','cover','run'],2]]),
   WR('D. Tree roots hold soil on hills. Explain why planting trees can help stop landslides.',[L,L])),
  pg('Topic Test: Floods and Earthquakes (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of natural disaster.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['An earthquake makes the ground shake.',0],['Floods often happen in the monsoon.',0],['Flood water is safe to drink.',1],['Drop, cover and hold on is earthquake safety.',0],['A drought means too much rain.',1]],TF),
   BK(['monsoon','high ground','1122','landslide','tents']),
   F('2. Use the words in the box. (5 marks)',['Heavy summer rain is the {{monsoon}}.','In a flood, move to {{high ground}}.','The rescue number is {{1122}}.','Rocks and mud sliding down a hill is a {{landslide}}.','Families who lose their homes need {{tents}}.'],1)),
  pg('Topic Test: Floods and Earthquakes (2)','Add up your marks from both pages.','Check safety rules and helping others.',
   MA('3. Match. (4 marks)',['flood','earthquake','drought','cyclone'],['water covers the land','the ground shakes','no rain for months','a strong storm from the sea']),
   SO('4. Sort. Safe or not safe? (3 marks)',['safe','not safe'],['hide under a table','play in flood water','keep away from wires'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A camp has 12 tents. 5 more come. Now it has {{17}} tents.','A truck brings 50 bottles. 18 are given out. {{32}} are left.']),
   WR('6. Write one thing that goes in a family emergency bag. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Floods and Earthquakes','Keep this mat on the table. Read the words together.','Know the key words for natural disasters.',
   CN(['water-wave','cloud-with-rain'],'<b>flood</b>: water covers dry land · <b>monsoon</b>: heavy summer rain · <b>drought</b>: no rain for a long time · <b>cyclone</b>: strong storm from the sea · <b>landslide</b>: mud and rocks slide down a hill · <b>earthquake</b>: the ground shakes','Kinds of disaster'),
   CN(['telephone','backpack'],'<b>Earthquake</b>: drop, cover, hold on, then walk out calmly · <b>Flood</b>: go to high ground, stay away from water and wires · <b>Rescue</b>: call 1122','Stay safe'),
   CY('A flood',[['cloud-with-rain','heavy rain'],['water-wave','river overflows'],['tent','people move to safety'],['house','homes are rebuilt']]),
   BK(['disaster','flood','earthquake','monsoon','drought','rescue','relief','shelter','volunteer','NDMA']),
   DR('Draw what you would put in a family emergency bag.',45))]);

 /* ---- Topic 11: Climate zones of the world ---- */
 mo(31,'Weather and Climate',
  CH('B. Weather or climate? Circle.',[['Snow is falling in Skardu right now.',0],['Jacobabad is very hot every summer.',1],['There was a storm last night.',0],['Antarctica is icy all year.',1]].map(x=>[x[0],WC,x[1]])),
  BK(['weather','climate','thermometer','rain gauge']),
  F('C. Use the words in the box.',['Today is sunny and hot. This is the {{weather}}.','Murree is usually cool in summer. This is its {{climate}}.','We measure temperature with a {{thermometer}}.','We measure rain with a {{rain gauge}}.'],1));
 mo(32,'The Equator and the Poles',
  CN(['globe-showing-americas','sun'],'The Equator passes through countries such as <b>Brazil</b>, <b>Kenya</b> and <b>Indonesia</b>. Pakistan is <b>north</b> of the Equator, about a third of the way to the North Pole, so we have hot summers and cool winters.','Where is Pakistan?'),
  CH('B. Circle.',[['The Equator is',['a painted line','an imaginary line'],1],['Pakistan is',['north of the Equator','south of the Equator'],0],['Antarctica is at the',['South Pole','North Pole'],0],['Kenya is',['on the Equator','at the North Pole'],0]]));
 mo(33,'Five Climate Zones',
  MA('B. Match the zone to a place.',['tropical','desert','temperate','polar','mountain'],['Amazon rainforest','Sahara','United Kingdom','Antarctica','Karakoram']));
 mo(34,'Rainforests',
  CP('B. Does it live in a rainforest? Circle yes or no.',[['parrot','parrot',0],['monkey','monkey',0],['polar-bear','polar bear',1],['frog','tree frog',0],['camel','camel',1],['penguin','penguin',1]],YN));
 mo(35,'Deserts',
  CH('B. True or false? Circle.',[['All deserts are hot all the time.',1],['The Thar desert is in Sindh.',0],['The Kharan desert is in Balochistan.',0]],TF),
  BK(['Sahara','oasis','dunes','hump']),
  F('C. Use the words in the box.',['The biggest hot desert is the {{Sahara}}.','A green place with water in a desert is an {{oasis}}.','Hills of sand are called {{dunes}}.','A camel stores fat in its {{hump}}.'],1));
 mo(36,'Polar Lands',
  CH('B. True or false? Circle.',[['Penguins live in the Arctic.',1],['Antarctica is at the South Pole.',0],['Polar bears have thick fur.',0],['In polar summer the Sun can shine all night.',0]],TF),
  WR('C. Write two ways polar animals keep warm.',[L,L]));
 mo(37,'Climates of Pakistan',
  BK(['Jacobabad','Skardu']),
  F('B. Use the words in the box.',['A town that can pass 50°C in summer is {{Jacobabad}}.','A cold mountain town in the north is {{Skardu}}.'],1));
 mo(38,'Living in Each Climate',
  CN(['hut','snow-capped-mountain','fish'],'Homes, clothes and food change with the climate. In the hot <b>Thar</b>, people build round mud huts called <b>chaunras</b> with straw roofs to stay cool. In cold <b>Gilgit-Baltistan</b>, houses have thick stone walls and people wear woollen caps and shawls. Near the <b>coast</b>, many people catch and eat fish.','Climate and daily life'),
  CH('B. Circle.',[['In a hot desert, wear',['loose cotton clothes','a thick coat'],0],['In a polar land, wear',['a fur-lined coat','sandals'],0],['A chaunra is a',['round mud hut','fishing boat'],0],['In the rainforest, you need',['an umbrella','a sledge'],0]]));
 mo(39,'Climate Graph',
  WP('B. Use the same table.',['The coldest city in January is {{Skardu}}.','Lahore in June is {{21}} degrees warmer than in January.','Karachi goes up by {{12}} degrees from January to June.','In January, Quetta is {{6}} degrees warmer than Skardu.']),
  CH('C. True or false? Circle.',[['Every city is warmer in June than in January.',0],['Skardu is warmer than Karachi in January.',1]],TF));
 mo(40,'My Climate Fact File',
  CN(['palm-tree','desert','penguin'],'<b>tropical</b>: Amazon, parrots, rain every day · <b>desert</b>: Sahara, Thar, camels · <b>temperate</b>: United Kingdom, four seasons · <b>polar</b>: Antarctica, penguins · <b>mountain</b>: Karakoram, snow leopards','Fact file ideas'),
  WR('B. Two more facts I found:',[L,L]));
 addPages(S,'Climate zones of the world',[
  pg('Climate Warm-up ★','Start here if this topic is new. Look at a globe together.','Tell hot places from cold places and say what climate means.',
   CN(['globe-showing-asia-australia','sun','snowflake'],'<b>Weather</b> is what it is like outside today. <b>Climate</b> is what the weather is usually like in a place. Places near the <b>Equator</b>, the middle of the Earth, are hot. Places near the <b>poles</b> are icy cold.','Hot and cold places'),
   CP('A. Hot place or cold place? Circle.',[['camel','camel',0],['penguin','penguin',1],['palm-tree','palm tree',0],['polar-bear','polar bear',1]],['hot','cold']),
   BK(['hot','cold','Equator','weather']),
   F('B. Use the words in the box.',['Near the Equator it is {{hot}}.','At the poles it is {{cold}}.','The middle line of the Earth is the {{Equator}}.','Rain today is the {{weather}}.'],1),
   DR('C. Draw a hot place and a cold place.',35)),
  pg('Climate Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why climates differ and how they shape life.',
   CH('A. True or false? Circle.',[['Climate is the usual weather over many years.',0],['The poles get strong, straight sunlight.',1],['The Sahara is in Africa.',0],['Pakistan has only one kind of climate.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Penguins live at the North Pole."',1],['Hina says: "Skardu is colder than Karachi in winter."',0],['Omar says: "It rains almost every day in a rainforest."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Sahara','Thar','Amazon'],2],['',['camel','cactus','penguin'],2],['',['Equator','North Pole','South Pole'],0]]),
   WR('D. Why is it hotter near the Equator than at the poles? Explain.',[L,L])),
  pg('Topic Test: Climate Zones (1)','A grown-up reads the instructions and marks the test out of 20.','Check weather, climate and climate zones.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Weather changes from day to day.',0],['Climate is the weather for just one hour.',1],['It is hot near the Equator.',0],['Penguins live in the Arctic.',1],['The Thar is a desert.',0]],TF),
   BK(['tropical','polar','temperate','Equator','Jacobabad']),
   F('2. Use the words in the box. (5 marks)',['Hot and wet all year is a {{tropical}} climate.','Icy cold all year is a {{polar}} climate.','Warm summers and cool winters is a {{temperate}} climate.','The line around the middle of the Earth is the {{Equator}}.','{{Jacobabad}} is one of the hottest places in Pakistan.'],1)),
  pg('Topic Test: Climate Zones (2)','Add up your marks from both pages.','Check life in each climate and reading temperatures.',
   MA('3. Match the animal to its home. (4 marks)',['camel','polar bear','parrot','markhor'],['desert','Arctic','rainforest','mountains']),
   SO('4. Sort. Weather or climate? (3 marks)',WC,['cloudy today','cold winters every year','rain this morning'],[0,1,0]),
   WP('5. Solve. (2 marks)',['Lahore is 34°C and Skardu is 21°C. Lahore is {{13}} degrees warmer.','It is 2°C at night and 15°C at noon. It rose {{13}} degrees.']),
   WR('6. Which climate would you like to visit? Why? (1 mark)',[L]),
   HOW),
  pg('Word Mat: Climate Zones','Keep this mat on the table. Read the words together.','Know the key words for climate zones.',
   CN(['palm-tree','desert','deciduous-tree','penguin','snow-capped-mountain'],'<b>tropical</b>: hot and wet (Amazon) · <b>desert</b>: very dry (Sahara, Thar) · <b>temperate</b>: warm summers, cool winters (United Kingdom) · <b>polar</b>: icy (Arctic, Antarctica) · <b>mountain</b>: colder higher up (Karakoram)','Five climate zones'),
   CN(['thermometer','globe-showing-asia-australia'],'<b>weather</b>: the air today · <b>climate</b>: the usual weather over many years · <b>Equator</b>: hot middle line of the Earth · <b>poles</b>: the coldest places','Key ideas'),
   CY('From the Equator to a pole',[['palm-tree','hot'],['deciduous-tree','mild'],['snowflake','cold'],['penguin','icy']]),
   BK(['weather','climate','Equator','pole','tropical','desert','temperate','polar','monsoon','temperature']),
   DR('Draw an animal from each of two climate zones.',60))]);

 /* ---- Topic 12: Natural resources of Pakistan ---- */
 mo(41,'Gifts from Nature',
  BK(['soil','sunlight','water','minerals']),
  F('C. Use the words in the box.',['Plants grow in {{soil}}.','Solar panels use {{sunlight}}.','Rivers and rain give us {{water}}.','Salt, copper and marble are {{minerals}}.'],1));
 mo(42,'Renewable or Not?',
  CN(['wind-face','sun','high-voltage'],'Pakistan is using more <b>renewable energy</b>. Wind farms at <b>Jhimpir</b> in Sindh turn wind into electricity. The <b>Quaid-e-Azam Solar Park</b> near Bahawalpur turns sunlight into electricity. Renewable energy does not run out and makes less smoke.','Clean energy'),
  CH('B. True or false? Circle.',[['Coal will run out one day.',0],['The wind will run out soon.',1],['Oil is renewable.',1]],TF));
 mo(43,'Water: Rivers and Dams',
  CN(['snow-capped-mountain','water-wave','sheaf-of-rice'],'Melting <b>glaciers</b> and <b>monsoon</b> rain fill our rivers. Pakistan has one of the biggest <b>canal</b> systems in the world, and most of the water goes to farms. Water is renewable, but we must not waste it or make it dirty.','Where our water goes'),
  CH('B. Circle.',[['Mangla Dam is on the',['Jhelum','Ravi'],0],['Most canal water is used for',['farms','swimming pools'],0],['Rivers are filled by',['melting ice and rain','sand'],0]]));
 mo(44,'Under the Ground',
  MA('B. Match the resource to its use.',['coal','natural gas','copper','limestone'],['making electricity','cooking stoves','electric wires','making cement']),
  CH('C. True or false? Circle.',[['Sui is in Balochistan.',0],['Thar coal is in Punjab.',1],['Reko Diq has gold and copper.',0]],TF));
 mo(45,'The Khewra Salt Mine',
  BK(['Salt Range','pink','train','Jhelum']),
  F('B. Use the words in the box.',['Khewra is in the {{Salt Range}}.','Its rock salt is {{pink}}.','Visitors ride a small {{train}} inside.','Khewra is in {{Jhelum}} District of Punjab.'],1),
  CH('C. Circle.',[['Rock salt is used for',['cooking','building cars'],0],['Salt is a',['mineral','crop'],0]]));
 mo(46,'Forests',
  BK(['deodar','Mangroves','Changa Manga','Ziarat']),
  F('B. Use the words in the box.',['Our national tree is the {{deodar}}.','{{Mangroves}} grow in salty water near the coast.','{{Changa Manga}} is a forest planted by people.','Very old juniper trees grow at {{Ziarat}} in Balochistan.'],1),
  );
 mo(47,'Resource Map',
  CH('B. Use the map. Circle.',[['Which is in the north?',['Forests','Reko Diq'],0],['Which is in the middle?',['Khewra salt','Fishing ports'],0],['Where is Thar coal?',['south-east','north-west'],0]]));
 mo(48,'Using Resources Wisely',
  CP('B. More. Circle saves or wastes.',[['shower','a short shower',0],['television','TV on with nobody watching',1],['bus','going by bus with friends',0],['wastebasket','throwing away paper used on one side',1]],['saves','wastes']),
  WR('C. Write two ways your family can save water or electricity.',[L,L]));
 mo(49,'Resource Maths',
  WP('B. More to solve.',['Mangla Dam was finished in 1967 and Tarbela in 1976. That is {{9}} years apart.','A mango tree gives 4 crates of fruit a year. 5 trees give {{20}} crates.','A solar panel makes 2 units of electricity a day. In 30 days it makes {{60}} units.','A family saves 20 litres of water a day. In 5 days it saves {{100}} litres.']),
  CH('C. Circle the bigger amount.',[['',['3 litres','30 litres'],1],['',['1 week of water','1 day of water'],0]]));
 mo(50,'Resource Fact File',
  CN(['rock','fire','droplet','evergreen-tree'],'<b>salt</b>: Khewra · <b>gas</b>: Sui · <b>coal</b>: Thar · <b>gold and copper</b>: Reko Diq · <b>water</b>: Indus, Tarbela, Mangla · <b>forests</b>: the north, Changa Manga, mangroves · <b>wind</b>: Jhimpir · <b>sunlight</b>: Bahawalpur','Fact file ideas'),
  WR('B. Two more facts I found:',[L,L]));
 addPages(S,'Natural resources of Pakistan',[
  pg('Resources Warm-up ★','Start here if this topic is new. Find things at home that come from nature.','Name natural resources and say how we use them.',
   CN(['droplet','sun','deciduous-tree','rock'],'A <b>natural resource</b> is something useful that comes from nature. <b>Water</b>, <b>sunlight</b>, <b>trees</b>, <b>soil</b>, <b>salt</b> and <b>gas</b> are natural resources. We must use them carefully.','Gifts from nature'),
   CP('A. From nature? Circle yes or no.',[['droplet','water',0],['television','television',1],['evergreen-tree','trees',0],['automobile','car',1]],YN),
   BK(['salt','gas','wood','water']),
   F('B. Use the words in the box.',['We drink {{water}}.','We cook on {{gas}}.','Tables are made of {{wood}}.','We put {{salt}} in food.'],1),
   DR('C. Draw one natural resource and how we use it.',35)),
  pg('Resources Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain renewable and non-renewable resources and how to save them.',
   CH('A. True or false? Circle.',[['Natural gas will never run out.',1],['Wind and sunlight are renewable.',0],['Tarbela Dam makes electricity.',0],['Khewra is a coal mine.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Mangla Dam is on the Jhelum."',0],['Hina says: "Coal grows back like trees."',1],['Omar says: "Mangroves grow near the coast."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['coal','oil','wind'],2],['',['Sui','Thar','Sahara'],2],['',['salt','copper','plastic'],2]]),
   WR('D. Gas and oil will run out one day. Explain why solar and wind power are good for Pakistan.',[L,L])),
  pg('Topic Test: Natural Resources (1)','A grown-up reads the instructions and marks the test out of 20.','Check natural resources and where they are found.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Coal is non-renewable.',0],['Sunlight will run out soon.',1],['Khewra is a salt mine.',0],['Tarbela Dam is on the Indus.',0],['Forests make the air dirty.',1]],TF),
   BK(['Sui','Thar','Reko Diq','Mangla','deodar']),
   F('2. Use the words in the box. (5 marks)',['Natural gas was found at {{Sui}}.','Coal is dug at {{Thar}}.','Gold and copper are at {{Reko Diq}}.','{{Mangla}} Dam is on the Jhelum.','Our national tree is the {{deodar}}.'],1)),
  pg('Topic Test: Natural Resources (2)','Add up your marks from both pages.','Check uses of resources and how to save them.',
   MA('3. Match. (4 marks)',['dam','canal','wind farm','forest'],['stores river water','carries water to farms','turns wind into electricity','gives wood and clean air']),
   SO('4. Sort. Renewable or non-renewable? (3 marks)',['renewable','non-renewable'],['wind','oil','trees'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A tap drips 2 litres an hour. In 6 hours it wastes {{12}} litres.','One class plants 9 trees and another plants 7. They plant {{16}} trees.']),
   WR('6. Write one way to save electricity. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Natural Resources','Keep this mat on the table. Read the words together.','Know the key words for natural resources.',
   CN(['sun','wind-face','droplet','deciduous-tree'],'<b>Renewable</b> (will not run out): sunlight, wind, water, trees we replant · <b>Non-renewable</b> (will run out): coal, oil, gas, metals','Two kinds'),
   CN(['rock','fire','pick','gem-stone'],'<b>salt</b>: Khewra · <b>gas</b>: Sui · <b>coal</b>: Thar · <b>gold, copper</b>: Reko Diq · <b>dams</b>: Tarbela (Indus), Mangla (Jhelum) · <b>forests</b>: the north, mangroves on the coast','Where in Pakistan'),
   CY('From mountain to farm',[['snow-capped-mountain','glacier melts'],['water-wave','river flows'],['droplet','dam stores water'],['sheaf-of-rice','canal waters crops']]),
   BK(['resource','renewable','non-renewable','mineral','dam','canal','mine','forest','solar','recycle']),
   DR('Draw a dam and a canal carrying water to a farm.',60))]);
});

/* D108: Grade 3 Geography topics 13 to 15. Old pages p51 to p80 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g3-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const VTC=['village','town','city'];
 const AQ=['good','fair','unhealthy'];
 const RRR=['reduce','reuse','recycle'];

 /* ---- Topic 13: Population and cities ---- */
 mo(51,'What Is Population?',
  CN(['clipboard','house'],"In a <b>census</b>, workers visit every home and write down how many people live there. Pakistan's 2023 census was its first <b>digital census</b>, done on tablets. Census numbers help plan <b>schools</b>, <b>hospitals</b> and <b>roads</b>.","How a census works"),
  CH('B. Circle.',[['A census counts',['people','cars'],0],['Census numbers help us plan',['schools and hospitals','birthday parties'],0],['The 2023 census was done on',['tablets','postcards'],0]]));
 mo(52,'Village, Town or City?',
  CH('B. Village, town or city? Circle.',[['Millions of people, an airport and a metro bus',VTC,2],['Fields, a well and a few hundred people',VTC,0],['Universities, factories and tall towers',VTC,2]]),
  WR('C. Write one thing you would find in a village.',[L]));
 mo(53,"Pakistan's Biggest Cities",
  MA('B. Match the city to what it is known for.',['Karachi','Lahore','Faisalabad','Sialkot','Multan'],['the biggest port','the Badshahi Mosque and gardens','cloth factories','footballs and sports goods','mangoes and old shrines']));
 mo(54,'City Map',
  CH('B. Use the map. Circle.',[['Which city is in the middle of the map?',['Multan','Gwadar'],0],['Which city is west of Islamabad?',['Peshawar','Lahore'],0],['Which city is on the coast in the south-west?',['Gwadar','Faisalabad'],0],['Lahore is ___ of Islamabad.',['east','west'],0]]));
 mo(55,'Why Do Cities Grow?',
  BK(['port','migration','jobs','railway']),
  F('B. Use the words in the box.',['Karachi grew around its busy {{port}}.','Moving to live in a new place is {{migration}}.','Many people move to cities to find {{jobs}}.','Some towns grew up along the {{railway}} line.'],1));
 mo(56,'City Life',
  CN(['bus','vertical-traffic-light','factory'],"Cities give people <b>jobs</b>, <b>colleges</b>, <b>hospitals</b> and places to have fun. But crowds bring <b>traffic jams</b>, smoky air, noise and rubbish. Lahore, Islamabad, Multan and Karachi now have <b>metro buses</b> that carry many people at once.","Good things and problems"),
  SO('B. Sort. A good thing or a problem?',['good thing','problem'],['a big library','noisy horns','a clean park','blocked drains'],[0,1,0,1]));
 mo(57,'Busy and Empty Places',
  CN(['desert','houses'],"<b>Balochistan</b> is Pakistan's biggest province by land, but it has the fewest people of the four provinces, because much of it is dry mountains and desert. <b>Punjab</b> is smaller but has the most people, because it has flat, rich farmland and many rivers.","Big land, few people"),
  CH('B. True or false? Circle.',[['Punjab has the most people.',0],['Balochistan has the most people.',1]],TF));
 mo(58,'Solving City Problems',
  CN(['bus','deciduous-tree','recycling-symbol'],"City planners and the people who live in a city work together to solve problems. <b>Metro buses</b> carry many people, so fewer cars are on the road. <b>Parks and trees</b> clean the air and keep streets cool. <b>Bins and recycling</b> keep streets clean. <b>Fixing leaks</b> saves water for everyone.","Better cities"),
  CP('B. Does it make a city better? Circle yes or no.',[['bus','taking the metro bus',0],['fire','burning rubbish',1],['deciduous-tree','planting trees',0],],YN));
 mo(59,'Population Maths',
  WP('B. More to solve.',['A class has 32 children. 4 classes have {{128}} children.','A town had 5000 people. 1500 more came. Now it has {{6500}} people.','A building has 10 floors with 4 flats on each. It has {{40}} flats.']),
  CH('C. Circle the bigger number.',[['',['24000','42000'],1],['',['9500','5900'],0]]));
 mo(60,'My City or Village',
  CN(['round-pushpin','world-map'],'Think like a geographer. Is your place <b>rural</b> or <b>urban</b>? Is it on flat land, near a river, in the hills or by the sea? What jobs do people do there?','Look around you'),
  WR('B. My place in numbers.',['People in my home: ______','Schools near my home: ______','Minutes it takes me to get to school: ______']));
 addPages(S,'Population and cities',[
  pg('Population Warm-up ★','Start here if this topic is new. Count the people in your home together.','Say what population means and tell a village from a city.',
   CN(['busts-in-silhouette','houses'],'<b>Population</b> means how many people live in a place. A <b>village</b> has a small population. A <b>city</b> has a very big population. Pakistan has more than 240 million people.','How many people?'),
   CP('A. Village or city? Circle.',[['tractor','tractors in fields',0],['office-building','tall office towers',1],['water-buffalo','buffaloes by a pond',0],['bus','metro buses',1],['hut','a few small houses',0],['stadium','a big cricket stadium',1]],['village','city']),
   BK(['population','census','city','village']),
   F('B. Use the words in the box.',['The number of people in a place is its {{population}}.','Counting all the people in a country is a {{census}}.','A small place with fields is a {{village}}.','A very big, busy place is a {{city}}.'],1),
   DR('C. Draw the people who live in your home.',35)),
  pg('Population Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why people live where they do and how cities change.',
   CH('A. True or false? Circle.',[['A census counts the people in a country.',0],['Balochistan has more people than Punjab.',1],['Most people live on flat land near water.',0],['Cities never grow.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Faisalabad is famous for cloth factories."',0],['Hina says: "A village is an urban place."',1],['Omar says: "Many people move to cities to find jobs."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Karachi','Lahore','Thar'],2],['',['village','farm','metro bus'],2],['',['census','count','holiday'],2]]),
   WR('E. Few people live in the high mountains. Explain why.',[L,L])),
  pg('Topic Test: Population and Cities (1)','A grown-up reads the instructions and marks the test out of 20.','Check population, census and big cities.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Population is the number of people in a place.',0],['Karachi is Pakistan\'s biggest city.',0],['A census counts the trees in a country.',1],['Islamabad is the capital city.',0],['Deserts are always crowded.',1]],TF),
   BK(['census','rural','urban','migration','Sialkot']),
   F('2. Use the words in the box. (5 marks)',['Counting all the people is a {{census}}.','Villages and farms are {{rural}} places.','Towns and cities are {{urban}} places.','Moving from a village to a city is {{migration}}.','{{Sialkot}} makes footballs and sports goods.'],1)),
  pg('Topic Test: Population and Cities (2)','Add up your marks from both pages.','Check why cities grow and how to solve city problems.',
   MA('3. Match the problem to a way to help. (4 marks)',['traffic jams','dirty air','too much rubbish','wasted water'],['metro buses','planting trees','bins and recycling','fixing leaks']),
   SO('4. Sort. A good thing or a problem in a city? (3 marks)',['good thing','problem'],['big hospitals','smoky air','many colleges'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A street has 9 houses with 6 people in each. {{54}} people live there.','A town had 2000 people. 500 moved away. Now it has {{1500}} people.']),
   WR('6. Give one reason why Punjab has many people. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Population and Cities','Keep this mat on the table. Read the words together.','Know the key words for population and cities.',
   CN(['busts-in-silhouette','clipboard'],'<b>population</b>: how many people live in a place · <b>census</b>: counting all the people (Pakistan, 2023: more than 240 million) · <b>crowded</b>: many people close together · <b>empty</b>: very few people','Counting people'),
   CN(['cityscape','house'],'<b>rural</b>: villages and farms · <b>urban</b>: towns and cities · <b>migration</b>: moving to live in a new place · <b>Karachi</b>: biggest city and port · <b>Faisalabad</b>: cloth · <b>Sialkot</b>: sports goods · <b>Multan</b>: mangoes','Places'),
   CY('Village to city',[['hut','village'],['convenience-store','town'],['cityscape','city']]),
   BK(['population','census','village','town','city','rural','urban','migration','crowded','metro bus']),
   DR('Draw a crowded place and an empty place.',60))]);

 /* ---- Topic 14: Pollution and the environment ---- */
 mo(61,'What Is Pollution?',
  CN(['fire','factory','automobile'],'A little pollution comes from nature, such as <b>dust storms</b> and smoke from <b>forest fires</b>. Most pollution comes from people: <b>cars</b>, <b>factories</b>, burning rubbish and <b>litter</b>. Because people cause it, people can also stop it.','Where does pollution come from?'),
  CP('B. Is it pollution? Circle yes or no.',[['factory','smoke from a chimney',0],['deciduous-tree','a tall green tree',1],['wastebasket','litter in the street',0],['loudspeaker','loud horns all day',0]],YN));
 mo(62,'Kinds of Pollution',
  CN(['fog','water-wave','wastebasket','loudspeaker'],'<b>Air</b>: smoke from brick kilns and old buses · <b>Water</b>: factory waste in the River Ravi and the sea near Karachi · <b>Land</b>: plastic bags in fields and by roads · <b>Noise</b>: pressure horns, generators and loudspeakers. Loudness is measured in <b>decibels</b>.','Pollution in Pakistan'),
  MA('B. Match the kind of pollution to a way to stop it.',['air','water','land','noise'],['walk, cycle or share a ride','keep rubbish out of rivers','put litter in a bin','use the horn only when needed']));
 mo(63,'Smog in Our Cities',
  CP('B. Good idea on a smog day? Circle yes or no.',[['face-with-medical-mask','wear a mask outside',0],['person-running','run a race outside',1],['window','keep the windows shut',0],['fire','burn leaves in the garden',1]],YN),
  WR('C. Write one way to make less smog.',[L]));
 mo(64,'Air Quality',
  CH('B. Good, fair or unhealthy? Circle.',[['AQI 20',AQ,0],['AQI 75',AQ,1],['AQI 190',AQ,2]]),
  WP('C. Solve.',['The AQI was 180 in the morning and 120 at night. It went down by {{60}}.']));
 mo(65,'Who Is Harmed?',
  CN(['dolphin','fish','water-wave'],'Pollution travels. Plastic in a canal flows on to the sea, where fish swallow tiny bits of it. The <b>Indus river dolphin</b>, which lives mostly in Pakistan, is harmed by dirty water.','Pollution travels'),
  SO('B. Sort. Who is harmed?',['people','animals','plants'],['coughing in smog','a turtle eats a bag','dusty leaves','fish in dirty water','no sleep in the noise','crops in dirty water'],[0,1,2,1,0,2]));
 mo(66,'Reduce, Reuse, Recycle',
  CH('B. Reduce, reuse or recycle? Circle.',[['Turn an old tyre into a swing.',RRR,1],['Print on both sides of the paper.',RRR,0],['Melt old glass bottles to make new ones.',RRR,2],['Switch off lights you are not using.',RRR,0]]),
  WR('C. Write one thing you can reuse at home and how.',[L]));
 mo(67,'Helps or Harms?',
  CN(['bicycle','deciduous-tree','shopping-bags'],'Small actions add up. In 2019 <b>Islamabad</b> banned plastic shopping bags. Pakistan has also planted millions of trees to clean the air.','Small actions, big change'),
  SO('B. Sort. Helps or harms?',['helps','harms'],['switching off a fan','dumping rubbish in a drain','taking a cloth bag','leaving a tap running'],[0,1,0,1]));
 mo(69,'Pollution Maths',
  WP('B. More to solve.',['A school recycles 25 kg of paper each month. In 4 months it recycles {{100}} kg.','Class 3 collects 120 cans and Class 4 collects 95. Together they collect {{215}} cans.','A street had 60 pieces of litter. Children picked up 45. {{15}} pieces are left.']),
  CH('C. Circle the cleaner air.',[['',['AQI 40','AQI 140'],0],['',['AQI 260','AQI 90'],1]]));
 mo(70,'My Clean Earth Pledge',
  CN(['globe-showing-asia-australia','seedling'],'<b>World Environment Day</b> is on <b>5 June</b> every year. In 2021 Pakistan was the world host of World Environment Day. <b>Earth Day</b> is on <b>22 April</b>. On these days people plant trees, clean up parks and learn about nature.','Days for our Earth'),
  CH('B. Circle.',[['World Environment Day is on',['5 June','25 December'],0],['In 2021 the host country was',['Pakistan','Japan'],0],['Earth Day is on',['22 April','1 January'],0]]));
 addPages(S,'Pollution and the environment',[
  pg('Pollution Warm-up ★','Start here if this topic is new. Look for litter on a walk together.','Say what pollution is and name its kinds.',
   CN(['factory','water-wave','wastebasket','loudspeaker'],'<b>Pollution</b> makes our air, water and land dirty. Smoke makes <b>air pollution</b>. Rubbish in rivers makes <b>water pollution</b>. Litter makes <b>land pollution</b>. Very loud sound is <b>noise pollution</b>.','Four kinds'),
   CP('A. Air, water or land? Circle.',[['factory','smoke from a chimney',0],['fish','plastic in a river',1],['wastebasket','litter in a park',2],['automobile','smoke from a car',0]],['air','water','land']),
   BK(['bin','tree','clean','smoke']),
   F('B. Use the words in the box.',['Put litter in a {{bin}}.','Plant a {{tree}} for cleaner air.','Keep our rivers {{clean}}.','Cars and factories make {{smoke}}.'],1),
   DR('C. Draw a clean park.',35)),
  pg('Pollution Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain the causes of pollution and the best ways to reduce it.',
   CH('A. True or false? Circle.',[['Smog is worst in winter.',0],['A higher AQI means cleaner air.',1],['Reducing comes before recycling.',0],['Noise cannot be pollution.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Burning crop waste adds to smog."',0],['Hina says: "Plastic in a canal stays in the canal for ever."',1],['Omar says: "Reuse means using things again."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['smoke','dust','fresh air'],2],['',['reduce','reuse','litter'],2],['',['horns','generators','birdsong'],2]]),
   WR('D. Reducing is better than recycling. Explain why.',[L,L])),
  pg('Topic Test: Pollution (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of pollution and smog.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Pollution makes the environment dirty or unsafe.',0],['Smog is smoke mixed with fog.',0],['An AQI of 30 is very unhealthy.',1],['Pollution only harms people.',1],['Most pollution is caused by people.',0]],TF),
   BK(['smog','decibels','recycle','AQI','environment']),
   F('2. Use the words in the box. (5 marks)',['Air, water, land, plants and animals make the {{environment}}.','Winter smoke and fog together are {{smog}}.','Loudness is measured in {{decibels}}.','We measure how clean the air is with the {{AQI}}.','To turn old things into new things is to {{recycle}}.'],1)),
  pg('Topic Test: Pollution (2)','Add up your marks from both pages.','Check how pollution harms living things and how to stop it.',
   MA('3. Match the kind to an example. (4 marks)',['air','water','land','noise'],['smoke from brick kilns','oil in the sea','litter in a field','pressure horns']),
   SO('4. Sort. Helps or harms? (3 marks)',['helps','harms'],['planting a tree','burning rubbish','taking a cloth bag'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A family uses 4 plastic bags a day. In 7 days that is {{28}} bags.','The AQI was 250. It fell by 100. Now it is {{150}}.']),
   WR('6. Write one way to keep a river clean. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Pollution','Keep this mat on the table. Read the words together.','Know the key words for pollution and the environment.',
   CN(['fog','water-wave','wastebasket','loudspeaker'],'<b>air pollution</b>: smoke and dust · <b>water pollution</b>: rubbish and chemicals in water · <b>land pollution</b>: litter and waste · <b>noise pollution</b>: too much loud sound · <b>smog</b>: smoke and fog in winter','Kinds of pollution'),
   CN(['recycling-symbol','face-with-medical-mask'],'<b>reduce</b>: use less · <b>reuse</b>: use again · <b>recycle</b>: make old things into new · <b>AQI</b>: 0 to 50 good, 51 to 100 fair, 101 to 200 unhealthy, over 200 very unhealthy','Key ideas'),
   CY('Where plastic goes',[['shopping-bags','bag dropped'],['water-wave','canal and river'],['fish','sea animals harmed'],['recycling-symbol','better: recycle it']]),
   BK(['environment','pollution','smog','litter','decibel','reduce','reuse','recycle','AQI','pledge']),
   DR('Draw a poster: Keep Pakistan clean!',60))]);

 /* ---- Topic 15: Reading atlases ---- */
 mo(71,'What Is an Atlas?',
  CN(['open-book','world-map'],'The mapmaker <b>Gerardus Mercator</b> named a book of maps an <b>atlas</b> more than 400 years ago. Atlases also show <b>weather</b>, <b>crops</b> and <b>population</b>.','A book of maps'),
  BK(['atlas','contents','index','key']),
  F('B. Use the words in the box.',['A book of maps is an {{atlas}}.','The {{index}} is an A to Z list at the back.','The {{key}} explains the symbols on a map.'],1));
 mo(72,'Parts of an Atlas Map',
  CH('B. Which part would you use? Circle.',[['To find the page for Lahore',['index','scale'],0],['To find how far apart two towns are',['scale','title'],0],['To find which way is north',['compass rose','key'],0],['To know what a blue line means',['key','index'],0],['To know what the map is about',['title','grid'],0]]),
  DR('C. Draw a key with three map symbols: a mosque, a river and a road.',45));
 mo(74,'Continents and Oceans',
  CH('B. True or false? Circle.',[['Asia is the biggest continent.',0],['Australia is the smallest continent.',0],['The Arabian Sea is part of the Indian Ocean.',0],['Antarctica is at the North Pole.',1]],TF));
 mo(75,'Lines on the Globe',
  CN(['globe-showing-asia-australia','compass'],'Pakistan is north of the equator, in the <b>Northern Hemisphere</b>. It is also east of the <b>Prime Meridian</b>, the line through <b>Greenwich</b> in London.','Where is Pakistan on the globe?'),
  CH('B. True or false? Circle.',[['Pakistan is north of the equator.',0],['The Prime Meridian goes through Greenwich.',0]],TF));
 mo(76,'Grid References',
  F('B. More.',['The mosque is in square {{B1}}.','The post office is in square {{C3}}.'],1));
 mo(77,'Physical or Political?',
  CH('B. On a physical map, which colour shows it? Circle.',[['the sea',['blue','brown'],0],['high mountains',['brown','green'],0],['low, flat plains',['green','blue'],0]]),
  WR('C. Which map would you use to find the border with China? Why?',[L,L]));
 mo(78,'Using the Scale',
  NO('On a city map the scale is 1 cm = 2 km.'),
  WP('B. Use 1 cm = 2 km.',['The school is 4 cm from the park on the map. That is {{8}} km.','The station is 7 cm from the mosque. That is {{14}} km.','Two shops are 10 km apart. On the map they are {{5}} cm apart.']));
 mo(79,'Using the Index',
  PA('Index\nGilgit ........ page 12, square D1\nHyderabad ........ page 19, square C6\nMultan ........ page 16, square C4\nSialkot ........ page 15, square F2'),
  F('B. Use the second index.',['Multan is on page {{16}}.','Gilgit is in square {{D1}}.','Sialkot is in square {{F2}}.'],1));
 mo(80,'My Atlas Quest',
  CY('How to find a place in an atlas',[['bookmark-tabs','look in the index'],['open-book','turn to the page'],['world-map','find the grid square'],['magnifying-glass-tilted-left','spot the place']]),
  WR('B. Find more in the atlas.',['The country north-east of Pakistan is ____________________.']));
 addPages(S,'Reading atlases',[
  pg('Atlas Warm-up ★','Start here if this topic is new. Open an atlas or a map app together.','Say what an atlas is and find north on a map.',
   CN(['world-map','compass'],'An <b>atlas</b> is a book of <b>maps</b>. A map shows a place from above. The <b>compass rose</b> shows <b>north</b>, south, east and west. The <b>key</b> tells us what the symbols mean.','Maps and atlases'),
   CP('A. Would you find it in an atlas? Circle yes or no.',[['world-map','a map of the world',0],['red-apple','a recipe for apple pie',1],['globe-showing-asia-australia','a map of Asia',0],['soccer-ball','football rules',1]],YN),
   BK(['north','key','atlas','map']),
   F('B. Use the words in the box.',['A book of maps is an {{atlas}}.','A drawing of a place from above is a {{map}}.','The {{key}} explains the symbols.','The top of most maps is {{north}}.'],1),
   DR('C. Draw a compass rose and label N, S, E and W.',35)),
  pg('Atlas Challenge ★★★','Read each question on your own first. A grown-up can help.','Use scale, grid references and the index together.',
   CH('A. True or false? Circle.',[['Grid references give the letter first, then the number.',0],['A political map shows mountains in brown.',1],['The index is at the back of an atlas.',0],['North-west is between north and east.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Pakistan is in Asia."',0],['Hina says: "The equator is a real painted line."',1],['Omar says: "A key explains the symbols."',0]],YN),
   WP('C. The scale is 1 cm = 50 km. Solve.',['Two towns are 5 cm apart on the map. They are {{250}} km apart.','A road is 400 km long. On the map it is {{8}} cm long.']),
   WR('D. Why do atlases have an index? Explain.',[L,L])),
  pg('Topic Test: Reading Atlases (1)','A grown-up reads the instructions and marks the test out of 20.','Check the parts of an atlas and a map.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['An atlas is a book of maps.',0],['There are 7 continents.',0],['The Pacific is the smallest ocean.',1],['Pakistan is north of the equator.',0],['A scale shows which way is north.',1]],TF),
   BK(['index','compass rose','scale','equator','political']),
   F('2. Use the words in the box. (5 marks)',['An A to Z list of places is the {{index}}.','North, south, east and west are on the {{compass rose}}.','Real distances are shown by the {{scale}}.','The line around the middle of the Earth is the {{equator}}.','A map of borders and cities is a {{political}} map.'],1)),
  pg('Topic Test: Reading Atlases (2)','Add up your marks from both pages.','Check compass points, scale and grid references.',
   MA('3. Match. (4 marks)',['NE','SW','NW','SE'],['north-east','south-west','north-west','south-east']),
   SO('4. Sort. Physical or political map? (3 marks)',['physical','political'],['mountains and rivers','borders of provinces','deserts and seas'],[0,1,0]),
   WP('5. The scale is 1 cm = 10 km. Solve. (2 marks)',['3 cm on the map is {{30}} km.','70 km is {{7}} cm on the map.']),
   WR('6. Write the grid reference of a square: letter, then number. (1 mark)',['Square: ______']),
   HOW),
  pg('Word Mat: Reading Atlases','Keep this mat on the table. Read the words together.','Know the key words for atlases and maps.',
   CN(['world-map','open-book'],'<b>atlas</b>: a book of maps · <b>title</b>: what the map shows · <b>key</b>: what the symbols mean · <b>scale</b>: real distances · <b>compass rose</b>: directions · <b>grid</b>: squares with letters and numbers · <b>index</b>: A to Z list at the back','Parts of an atlas'),
   CN(['compass','globe-with-meridians'],'<b>N, NE, E, SE, S, SW, W, NW</b>: eight compass points · <b>equator</b>: middle line of the Earth · <b>latitude</b>: lines across · <b>longitude</b>: lines from pole to pole · <b>physical map</b>: land and water · <b>political map</b>: borders and cities','Key ideas'),
   CY('Find a place',[['bookmark-tabs','index'],['open-book','page'],['world-map','grid square'],['round-pushpin','found it']]),
   BK(['atlas','map','key','scale','index','grid','compass rose','equator','continent','hemisphere']),
   DR('Draw a treasure map with a key and a compass rose.',60))]);
});

/* D117: Grade 3 ICT topics 1 to 4 (Hardware and software; Typing and documents; The internet; Making slides).
   Old pages p1 to p12 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now and one thing to practise.',['I can ______________________________.','I will practise ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const HS=['hardware','software'],GN=['good','not good'];

 /* ---- Topic 1: Hardware and software ---- */
 mo(1,'Hardware or Software?',
  CN(['keyboard','desktop-computer','gear'],'<b>Hardware</b> is every part of a computer we can <b>touch</b>: the screen, keyboard, mouse and the parts inside the case. <b>Software</b> is the <b>programs</b>: sets of instructions that tell the hardware what to do. Hardware without software cannot do any work.','Two parts of a computer'),
  CP('B. Hardware or software? Circle.',[['printer','a printer',0],['artist-palette','a drawing app',1],['computer-mouse','a mouse',0],['globe-with-meridians','a web browser',1]],HS));
 mo(2,'What Is It?',
  CN(['brain','gear','desktop-computer'],'Inside the computer is the <b>CPU</b> (processor). It follows the instructions, so it is called the <b>brain</b> of the computer. <b>Memory</b> holds what the computer is working on right now. The <b>operating system</b> is the main software that runs the computer and lets us open other programs.','Inside a computer'),
  CH('B. Circle the right answer.',[['The brain of the computer is the',['CPU','monitor'],0],['Windows is an example of',['an operating system','a printer'],0],['A phone often runs',['Android','a scanner'],0]]),
  MA('C. Match. Write the letter in the box.',['CPU','memory','operating system'],['follows the instructions','holds the work in use now','runs the whole computer']));
 mo(3,'Computer Jobs',
  CN(['memo','film-projector','artist-palette'],'Each <b>program</b> is made for a job. A <b>word processor</b> is for writing, a <b>presentation program</b> is for slides, a <b>spreadsheet</b> is for tables of numbers, and a <b>web browser</b> is for visiting websites.','The right program for the job'),
  BK(['word processor','spreadsheet','web browser','paint program','presentation program']),
  F('B. Which program would you use? Use the box.',['Saad wants to type a story about his holiday. {{word processor}}','Zara wants to add up the marks of her class in a table. {{spreadsheet}}','Omar wants to find facts about Mount K2. {{web browser}}','Hira wants to show her project to the class on a big screen. {{presentation program}}','Bilal wants to draw a poster of a parrot. {{paint program}}']));
 addPages(S,'Hardware and software',[
  pg('Hardware and Software Warm-up ★','Start here if this topic is new. Touch the parts of a real computer together.','Tell hardware from software.',
   CN(['keyboard','artist-palette'],'<b>Hardware</b>: parts we can <b>touch</b>. <b>Software</b>: programs that tell the computer what to do. We <b>see</b> software on the screen but we cannot touch it.','Touch it or not?'),
   FP('A. Name the hardware. Use the box.',[['keyboard','a {{keyboard}}'],['computer-mouse','a {{mouse}}'],['printer','a {{printer}}'],['desktop-computer','a {{monitor}}']],2),
   BK(['keyboard','mouse','printer','monitor']),
   CP('B. Hardware or software? Circle.',[['speaker-high-volume','speakers',0],['video-game','a game app',1],['headphone','headphones',0],['memo','a writing program',1]],HS)),
  pg('Hardware and Software Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about hardware, software and the operating system.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "A web browser is hardware because it is on the screen."',1],['Sana says: "The CPU follows the instructions in a program."',0],['Omar says: "A computer can work with no operating system."',1],['Hira says: "A tablet is hardware and its apps are software."',0]],YN),
   CH('B. Odd one out. Circle the one that is different.',[['',['keyboard','spreadsheet','mouse'],1],['',['web browser','paint program','printer'],2]]),
   WR('C. A touchscreen tablet has no keyboard or mouse. How do we give it instructions?',[L,L]),
   WR('D. A printer is switched on but nothing prints. Is the problem with hardware or software? Give one idea for each.',['Hardware idea: ______________________________','Software idea: ______________________________'])),
  pg('Topic Test: Hardware and Software (1)','A grown-up reads the instructions and marks the test out of 25.','Check hardware and software.',
   SC(25,13,20),
   SO('1. Hardware or software? Sort. (8 marks)',['hardware','software'],['monitor','spreadsheet','scanner','game app','CPU','web browser','microphone','operating system'],[0,1,0,1,0,1,0,1]),
   MA('2. Match the word to its meaning. (4 marks)',['hardware','software','CPU','operating system'],['parts we can touch','programs with instructions','the brain of the computer','main software that runs it all']),
   WR('3. Explain why a computer needs software. Give two reasons. (4 marks)',[L,L])),
  pg('Topic Test: Hardware and Software (2)','Add up your marks from both pages.','Check programs and their jobs.',
   BK(['word processor','spreadsheet','web browser','presentation program']),
   F('4. Which program? Use the box. (4 marks)',['To write a letter: {{word processor}}','To make a table of numbers: {{spreadsheet}}','To visit a website: {{web browser}}','To make slides for a talk: {{presentation program}}']),
   CH('5. True or false? Circle. (4 marks)',[['Android is an operating system.',0],['Memory holds the work the computer is using now.',0],['A mouse is software.',1],['An app is a program.',0]],TF),
   WP('6. Work it out. (1 mark)',['A school buys 3 boxes of 5 keyboards. That is {{15}} keyboards.']),
   HOW),
  pg('Word Mat: Hardware and Software','Keep this mat next to the computer. Read the words together.','Know words for hardware, software and programs.',
   CN(['keyboard','computer-mouse','printer'],'<b>hardware</b>: parts we can touch · monitor · keyboard · mouse · printer · speakers · CPU · memory','Hardware'),
   CN(['gear','memo','globe-with-meridians'],'<b>software</b>: programs with instructions · operating system · app · word processor · spreadsheet · web browser','Software'),
   CY('How it works',[['writing-hand','you give an instruction'],['gear','software tells the hardware'],['brain','the CPU does it'],['desktop-computer','you see the result']]),
   BK(['hardware','software','program','app','CPU','memory','operating system','word processor','spreadsheet','web browser','presentation','device']))]);

 /* ---- Topic 2: Typing and documents ---- */
 mo(4,'Word Processor Words',
  CN(['memo','writing-hand','keyboard'],'A <b>word processor</b> lets us type, change and <b>format</b> text. Formatting changes how words look: <b>bold</b>, <i>italic</i>, <u>underline</u>, the <b>font</b>, the <b>size</b> and the <b>colour</b>. We <b>select</b> (highlight) the words first, then choose the format.','Formatting text'),
  CH('B. Which button? Circle.',[['To make a heading stand out',['bold','undo'],0],['To make letters bigger',['font size','italic'],0],['To fix a mistake I just made',['undo','underline'],0]]),
  F('C. Number the steps to make a word bold: 1 to 3.',['Click the B button. {{3}}','Find the word. {{1}}','Select the word with the mouse. {{2}}']));
 mo(5,'Keyboard Shortcuts',
  CN(['keyboard','sparkles'],'A <b>shortcut</b> is a quick way to give an instruction. Hold down <b>Ctrl</b> and press one letter. To move text: <b>cut</b> it (Ctrl + X), then <b>paste</b> it in the new place. To copy text: <b>copy</b> it (Ctrl + C), then <b>paste</b> it.','Shortcuts save time'),
  MA('B. Match the shortcut to its job. Write the letter.',['Ctrl + X','Ctrl + B','Ctrl + A','Ctrl + P'],['cuts','makes text bold','selects all','prints']),
  F('C. Number the steps to move a sentence: 1 to 4.',['Click where the sentence should go. {{3}}','Select the sentence. {{1}}','Press Ctrl + V. {{4}}','Press Ctrl + X. {{2}}']));
 mo(6,'Home Row',
  CN(['keyboard','hand-with-fingers-splayed'],'Good typists keep their fingers on the <b>home row</b> and do not look at the keys. The small <b>bumps</b> on F and J help us find the home row without looking. Our <b>thumbs</b> rest on the <b>space bar</b>.','Touch typing'),
  MA('B. Match the key to its job. Write the letter.',['Shift','Backspace','Enter','Caps Lock','Space bar'],['makes one capital letter','deletes the letter to the left','starts a new line','turns all capitals on or off','puts a gap between words']),
  CH('C. True or false? Circle.',[['We should sit up straight when we type.',0],['Good typists look at every key.',1],['Both thumbs rest on the space bar.',0]],TF));
 addPages(S,'Typing and documents',[
  pg('Typing Warm-up ★','Start here if this topic is new. Find each key on a real keyboard.','Know the main keys and simple formatting.',
   CN(['keyboard','memo'],'We type on the <b>keyboard</b>. The <b>space bar</b> makes a gap, <b>Enter</b> starts a new line and <b>Backspace</b> rubs out a mistake.','Main keys'),
   BK(['space bar','Enter','Backspace','Shift']),
   F('A. Which key? Use the box.',['To make a gap between words: {{space bar}}','To start a new line: {{Enter}}','To rub out the last letter: {{Backspace}}','To type a capital letter: {{Shift}}']),
   CH('B. Circle.',[['B makes text',['bold','small'],0],['I makes text',['italic','red'],0],['U makes text',['underlined','bigger'],0]]),
   F('C. Fill in the home row keys.',['Left hand: {{A}} {{S}} {{D}} {{F}}','Right hand: {{J}} {{K}} {{L}} {{;}}'],1),
   DR('D. Draw your hands on the home row. Label F and J.',70)),
  pg('Typing Challenge ★★★','Read each question on your own first. A grown-up can help.','Edit text with shortcuts and reason about formatting.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "Ctrl + V copies text."',1],['Zara says: "Ctrl + Z undoes my last action."',0],['Saad says: "I must select text before I make it bold."',0],['Sana says: "Cut leaves the text in both places."',1]],YN),
   WR('B. Fix the capital letters and full stops. Write the sentences again.',['my name is hira i live in lahore','______________________________________________','we went to the beach on sunday','______________________________________________']),
   CH('C. Which is easier to read? Circle.',[['A title in',['size 28 bold','size 8 italic'],0],['A story in',['one clear font','five different fonts'],0]]),
   WR('D. Write the steps to copy a picture from one page to another.',[L]),
   WP('E. Work it out.',['Bilal types 12 words in a minute. In 5 minutes he types {{60}} words.'])),
  pg('Topic Test: Typing and Documents (1)','A grown-up reads the instructions and marks the test out of 25.','Check keys and shortcuts.',
   SC(25,13,20),
   MA('1. Match the shortcut to its job. (6 marks)',['Ctrl + C','Ctrl + V','Ctrl + X','Ctrl + S','Ctrl + Z','Ctrl + B'],['copies','pastes','cuts','saves','undoes','makes text bold']),
   MA('2. Match the key to its job. (4 marks)',['Shift','Enter','Backspace','Space bar'],['types a capital letter','starts a new line','deletes to the left','makes a gap']),
   F('3. Fill in. (2 marks)',['The bump keys are {{F}} and {{J}}.'],1),
   WR('4. Write one tip for good typing and say why it helps. (3 marks)',[L,L])),
  pg('Topic Test: Typing and Documents (2)','Add up your marks from both pages.','Check formatting and good typing habits.',
   BK(['bold','italic','underline','font','select']),
   F('5. Use the words in the box. (5 marks)',['First I {{select}} the words I want to change.','{{bold}} makes letters thick.','{{italic}} makes letters slant.','{{underline}} draws a line under words.','The {{font}} is the style of the letters.']),
   CH('6. True or false? Circle. (3 marks)',[['Good typists look at every key.',1],['Our thumbs rest on the space bar.',0],['Caps Lock makes only one capital letter.',1]],TF),
   WP('7. Work it out. (2 marks)',['A story has 3 pages with 40 words on each. It has {{120}} words.','Hira typed 50 words and deleted 9. {{41}} words are left.']),
   HOW),
  pg('Word Mat: Typing and Documents','Keep this mat next to the keyboard. Read the words together.','Know words for typing, shortcuts and formatting.',
   CN(['keyboard','hand-with-fingers-splayed'],'<b>home row</b>: A S D F · J K L ; · bumps on <b>F</b> and <b>J</b> · thumbs on the <b>space bar</b>','Touch typing'),
   CN(['sparkles','keyboard'],'<b>Ctrl + C</b> copy · <b>Ctrl + X</b> cut · <b>Ctrl + V</b> paste · <b>Ctrl + Z</b> undo · <b>Ctrl + S</b> save · <b>Ctrl + A</b> select all · <b>Ctrl + P</b> print','Shortcuts'),
   CN(['memo','artist-palette'],'<b>bold</b> · <i>italic</i> · <u>underline</u> · <b>font</b> · <b>size</b> · <b>colour</b> · <b>align</b>: left, centre, right','Formatting'),
   CY('Move text',[['writing-hand','select'],['keyboard','Ctrl + X'],['computer-mouse','click the new place'],['check-mark-button','Ctrl + V']]),
   BK(['word processor','document','type','select','format','bold','italic','underline','font','cut','copy','paste','undo','Shift','Enter','Backspace']))]);

 /* ---- Topic 3: The internet ---- */
 mo(7,'Internet Words',
  CN(['globe-with-meridians','link','magnifying-glass-tilted-left'],'The <b>internet</b> joins millions of computers around the world. We use a <b>web browser</b> to visit <b>websites</b>. Each website has an <b>address</b>, like www.example.pk. A <b>search engine</b> helps us find websites when we type <b>key words</b>.','Using the internet'),
  CH('B. Circle the best key words to search for each question.',[['How tall is K2?',['K2 height','I want to know things'],0],['What do pandas eat?',['panda food','animals'],0],['When does the Lahore zoo open?',['Lahore zoo opening times','zoo'],0]]),
  F('C. Fill in.',['To visit a website we open a {{web browser}}.','A message sent over the internet is an {{email}}.','Clicking a {{link}} takes us to another page.'],1));
 mo(8,'Strong Passwords',
  CN(['locked-with-key','key','shield'],'A <b>password</b> keeps our accounts safe. A <b>strong</b> password is long and mixes <b>capital letters</b>, <b>small letters</b>, <b>numbers</b> and <b>symbols</b>. It is not our name or birthday. We keep it secret and only share it with our parents.','Strong passwords'),
  CH('B. Strong or weak? Circle.',[['sana2017',['strong','weak'],1],['Red!Kite48Sun',['strong','weak'],0],['abcdef',['strong','weak'],1],['Green7Parrot#',['strong','weak'],0]]),
  WR('C. Make up a strong password for a pretend game. Do not use your real one.',[L]));
 mo(9,'Being Kind Online',
  CN(['speech-balloon','handshake','check-mark-button'],'Behind every screen is a <b>real person</b>. We write messages that are <b>kind</b>, and we think before we post. Not everything online is true, so we <b>check</b> facts on a trusted site or with a grown-up. Copying someone else\'s work and saying it is ours is not fair.','Good digital citizens'),
  CH('B. Kind or unkind? Circle.',[['Writing "Well done!" on a friend\'s picture',['kind','unkind'],0],['Sharing a funny photo of a friend without asking',['kind','unkind'],1],['Leaving someone out of a group chat on purpose',['kind','unkind'],1],['Telling a grown-up when someone is being bullied',['kind','unkind'],0]]),
  WR('C. Someone posts an unkind comment about your friend. What should you do?',[L,L]));
 addPages(S,'The internet',[
  pg('Internet Warm-up ★','Start here if this topic is new. Open a children\'s learning website with a grown-up.','Know simple internet words and safe habits.',
   CN(['globe-with-meridians','desktop-computer'],'The <b>internet</b> links computers all over the world. We use a <b>web browser</b> to look at <b>websites</b>.','The internet'),
   BK(['website','browser','search','password']),
   F('A. Use the words in the box.',['We open a {{browser}} to go online.','A {{website}} has pages we can read.','We {{search}} to find information.','A {{password}} keeps our account safe.']),
   CH('B. Safe or not safe? Circle.',[['Using a site my teacher gave me',['safe','not safe'],0],['Telling a stranger my password',['safe','not safe'],1],['Asking a grown-up before I download',['safe','not safe'],0]]),
   DR('D. Draw a website you would like to make. Give it a title.',100)),
  pg('Internet Challenge ★★★','Read each question on your own first. A grown-up can help.','Search well, judge websites and make safe choices.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Saad says: "If it is on the internet, it must be true."',1],['Hira says: "I can check a fact on two trusted sites."',0],['Bilal says: "Hira123 is a strong password."',1],['Zara says: "I should ask before I use someone else\'s picture."',0]],YN),
   WR('B. Write good key words to search for each question.',['What is the capital of Turkey? ______________________','How many legs does a spider have? ______________________','Which is the longest river in Pakistan? ______________________']),
   CH('C. A website says "Eat sweets every meal to grow tall!" Is this a trusted fact?',[['',['yes','no, check it with a grown-up'],1]]),
   WR('D. Explain the difference between the internet and a website.',[L,L]),
   WP('E. Work it out.',['A search finds 8 pages. Omar reads 3 in the morning and 4 after lunch. {{1}} page is left.'])),
  pg('Topic Test: The Internet (1)','A grown-up reads the instructions and marks the test out of 25.','Check internet words.',
   SC(25,13,20),
   MA('1. Match the word to its meaning. (6 marks)',['internet','web browser','website','search engine','link','email'],['computers joined all over the world','a program to visit websites','pages about one thing','helps us find websites','takes us to another page','a message sent online']),
   CH('2. Strong or weak password? Circle. (5 marks)',[['omar',['strong','weak'],1],['Blue9Mango!',['strong','weak'],0],['123456',['strong','weak'],1],['Moon#Star52',['strong','weak'],0],['RAIN',['strong','weak'],1]]),
   WR('3. Write two rules for using the internet well. (4 marks)',[L,L])),
  pg('Topic Test: The Internet (2)','Add up your marks from both pages.','Check searching and being kind online.',
   CH('4. Circle the better key words. (3 marks)',[['What do camels eat?',['camel food','tell me about animals please'],0],['How hot is the Sun?',['Sun temperature','sky'],0],['Where is Mohenjo-daro?',['Mohenjo-daro location','old places'],0]]),
   CH('5. True or false? Circle. (5 marks)',[['Everything online is true.',1],['We should be kind in messages.',0],['A strong password mixes letters, numbers and symbols.',0],['We can copy any work and say it is ours.',1],['If something online upsets us, we tell a grown-up.',0]],TF),
   WP('6. Work it out. (2 marks)',['Sana sends 4 emails a day for 5 days. She sends {{20}} emails.','A page has 15 links. Zara clicks 6. {{9}} links are left.']),
   HOW),
  pg('Word Mat: The Internet','Keep this mat next to the screen. Read the words together.','Know internet words and safe, kind habits.',
   CN(['globe-with-meridians','link'],'<b>internet</b> · <b>web browser</b> · <b>website</b> · <b>web page</b> · <b>web address</b> · <b>link</b> · <b>search engine</b> · <b>key words</b> · <b>email</b>','Internet words'),
   CN(['locked-with-key','key'],'Long · capital and small letters · numbers · symbols like ! # $ · not your name · keep it secret','A strong password'),
   CY('Search well',[['memo','think of key words'],['magnifying-glass-tilted-left','search'],['eyes','read the results'],['check-mark-button','check on a trusted site']]),
   CN(['speech-balloon','handshake','raised-hand'],'Be kind · think before you post · ask before you share a photo · tell a grown-up if something is wrong','Good digital citizen')
   )]);

 /* ---- Topic 4: Making slides ---- */
 mo(10,'Slide Words',
  CN(['film-projector','framed-picture','sparkles'],'A <b>presentation</b> is a set of <b>slides</b> we show to an audience. Each slide can have a <b>title</b>, <b>text</b> and <b>images</b>. A <b>transition</b> is how one slide changes to the next. An <b>animation</b> makes one thing on a slide move. The <b>slide show</b> button shows the slides full screen.','Presentations'),
  F('B. Fill in.',['The people who watch a presentation are the {{audience}}.','A picture on a slide is an {{image}}.','Making one word fly in is an {{animation}}.','Slide 1 usually shows the {{title}} and our name.'],1),
  CH('C. Transition or animation? Circle.',[['The whole slide fades into the next slide.',['transition','animation'],0],['Only the picture of a bird flies in.',['transition','animation'],1]]));
 mo(11,'Good Slides',
  CN(['film-projector','eyes','thumbs-up'],'A good slide is <b>easy to read</b> from the back of the room. Use <b>big text</b>, <b>short points</b> instead of long sentences, a picture that <b>matches</b>, and colours that are easy to see together, like dark text on a light background.','Making good slides'),
  CP('B. Good or not good? Circle.',[['eyes','yellow text on a white background',1],['framed-picture','a picture of a lion on a slide about lions',0],['memo','short points with bullets',0],['sparkles','an animation on every word',1]],GN),
  WR('C. This slide has too many words. Write it as three short points.',['"Pakistan has many beautiful places like the mountains in the north where K2 is and the deserts in Sindh and the sea in Karachi."','1. __________________ 2. __________________ 3. __________________']));
 mo(12,'Plan Slides',
  CN(['memo','film-projector','check-mark-button'],'Plan before you make slides. Choose a <b>topic</b>, decide one <b>idea</b> for each slide, then add a <b>title slide</b> at the start and a <b>thank you</b> or questions slide at the end. Practise what you will say.','Plan first'),
  WR('B. Plan a presentation about your favourite animal.',['Title slide: ______________________','Slide 2 (what it looks like): ______________________','Slide 3 (where it lives): ______________________','Last slide: ______________________']),
  F('C. Number the steps to make a presentation: 1 to 5.',['Practise and give the slide show. {{5}}','Choose a topic. {{1}}','Add pictures and check spelling. {{4}}','Plan one idea for each slide. {{2}}','Type a title and short points on each slide. {{3}}']));
 addPages(S,'Making slides',[
  pg('Slides Warm-up ★','Start here if this topic is new. Look at a short slide show together.','Know slide words and what makes a slide clear.',
   CN(['film-projector','framed-picture'],'A <b>slide</b> is one page of a <b>presentation</b>. It has a <b>title</b>, a few words and a <b>picture</b>.','Slides'),
   BK(['slide','title','picture','audience']),
   F('A. Use the words in the box.',['One page of a presentation is a {{slide}}.','The heading of a slide is the {{title}}.','An image is a {{picture}}.','The people watching are the {{audience}}.']),
   CH('B. Good or not good? Circle.',[['big, clear text',GN,0],['tiny text',GN,1],['a matching picture',GN,0]]),
   DR('C. Draw a slide about your school. Add a title and one picture.',120)),
  pg('Slides Challenge ★★★','Read each question on your own first. A grown-up can help.','Judge and improve slides.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "A transition moves one picture on a slide."',1],['Sana says: "One idea per slide is easier to follow."',0],['Bilal says: "Ten fonts on a slide look neat."',1],['Hira says: "I should check my spelling before I present."',0]],YN),
   WR('B. Zara\'s slide has light yellow text on a white background and no title. Write two ways to make it better.',[L,L]),
   WR('C. Put these slides in a sensible order: Thank you, What camels eat, Camels (title), Where camels live.',['1. __________ 2. __________ 3. __________ 4. __________']),
   WP('D. Work it out.',['A talk has 6 slides. Saad talks for 2 minutes on each slide. The talk lasts {{12}} minutes.','Each slide has 3 points. 5 slides have {{15}} points.'])),
  pg('Topic Test: Making Slides (1)','A grown-up reads the instructions and marks the test out of 24.','Check slide words.',
   SC(24,12,19),
   MA('1. Match the word to its meaning. (6 marks)',['presentation','slide','title','transition','animation','audience'],['a set of slides for a talk','one page of a presentation','the heading','how one slide changes to the next','makes one thing move','the people watching']),
   CH('2. Good or not good? Circle. (4 marks)',[['dark text on a light background',0],['a long paragraph on every slide',1],['a picture that matches the topic',0],['spinning animations on every word',1]],GN),
   WR('3. Write a title and two short points for a slide about the moon. (3 marks)',['Title: ______________________','• ______________________','• ______________________'])),
  pg('Topic Test: Making Slides (2)','Add up your marks from both pages.','Check planning and giving a presentation.',
   F('4. Number the steps: 1 to 4. (4 marks)',['Give the slide show. {{4}}','Choose a topic. {{1}}','Make the slides. {{3}}','Plan one idea for each slide. {{2}}']),
   CH('5. True or false? Circle. (5 marks)',[['A transition changes one slide to the next.',0],['We should look at the audience when we talk.',0],['Short points are better than long sentences.',0],['The first slide is the title slide.',0],['We should read every word from the screen.',1]],TF),
   WP('6. Work it out. (2 marks)',['A presentation has 8 slides. 3 have pictures. {{5}} slides have no picture.','Hira practises her talk 2 times a day for 4 days. She practises {{8}} times.']),
   HOW),
  pg('Word Mat: Making Slides','Keep this mat next to the computer. Read the words together.','Know slide words and the steps to plan a talk.',
   CN(['film-projector','framed-picture','sparkles'],'<b>presentation</b> · <b>slide</b> · <b>title</b> · <b>text</b> · <b>image</b> · <b>layout</b> · <b>transition</b>: slide changes · <b>animation</b>: one thing moves · <b>slide show</b> · <b>audience</b>','Slide words'),
   CN(['thumbs-up','eyes'],'big text · short points · one idea per slide · matching pictures · dark text on a light background · check spelling','A good slide'),
   CY('Plan a talk',[['light-bulb','choose a topic'],['memo','plan one idea per slide'],['desktop-computer','make the slides'],['speech-balloon','practise and present']]),
   BK(['presentation','slide','title','image','layout','transition','animation','slide show','audience','bullet point','plan','practise'])
   )]);
});

/* D118: Grade 3 ICT topics 5 to 8 (Spreadsheets; Loops; Debugging; Kindness online).
   Old pages p13 to p24 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now and one thing to practise.',['I can ______________________________.','I will practise ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const TBL=rows=>NO('<table style="border-collapse:collapse;margin:2px auto">'+rows.map((r,i)=>'<tr>'+r.split('|').map((c,j)=>`<td style="border:1.5px solid #555;padding:2px 12px;text-align:center;${i===0||j===0?'background:#E8F3EC;font-weight:700':''}">${c}</td>`).join('')+'</tr>').join('')+'</table>');
 const KU=['kind','unkind'];

 /* ---- Topic 5: Spreadsheets ---- */
 const FRUIT=TBL([' |A|B|C','1|Fruit|Monday|Tuesday','2|Apples|6|4','3|Bananas|9|7','4|Mangoes|5|8']);
 mo(13,'Spreadsheet Words',
  CN(['laptop','bar-chart','abacus'],'A <b>spreadsheet</b> is a computer table made of boxes called <b>cells</b>. <b>Rows</b> go across and are named with <b>numbers</b>. <b>Columns</b> go down and are named with <b>letters</b>. Each cell has an <b>address</b>: its column letter, then its row number, like <b>B3</b>.','Rows, columns and cells'),
  CH('B. Circle the right answer.',[['Rows are named with',['numbers','letters'],0],['Columns are named with',['numbers','letters'],1],['The cell in column C, row 2 is',['C2','2C'],0],['A spreadsheet can add up numbers',['by itself','only on paper'],0]]),
  F('C. Fill in.',['The box where a row and a column meet is a {{cell}}.','Column D, row 5 is cell {{D5}}.','Row 1 at the top often holds the {{headings}}.'],1));
 mo(14,'Read the Table',
  CN(['clipboard','bar-chart'],'This spreadsheet shows how many fruits a shop sold. Find the column letter first, then go down to the row number.','Reading cells'),
  FRUIT,
  F('B. Use the spreadsheet.',['B2 = {{6}}','C4 = {{8}}','B3 = {{9}}','The word Mangoes is in cell {{A4}}.','Apples sold on both days: {{10}}','More bananas were sold on {{Monday}}.'],2));
 mo(15,'My Table',
  CN(['memo','laptop'],'Plan a table on paper first. Put the <b>headings</b> in row 1, then one thing in each row. A spreadsheet can then add the numbers for us.','Plan a table'),
  WR('B. Ask 3 family members how many glasses of water they drank today. Fill the table.',['A1 Name | B1 Glasses','A2 ________ | B2 ______','A3 ________ | B3 ______','A4 ________ | B4 ______']),
  WR('C. Use your table.',['The total number of glasses is ______.','The person who drank the most is ______.']));
 addPages(S,'Spreadsheets',[
  pg('Spreadsheets Warm-up ★','Start here if this topic is new. Draw a small grid on paper together first.','Know rows, columns and cells.',
   CN(['laptop','clipboard'],'A <b>spreadsheet</b> is a table on the computer. <b>Rows</b> go <b>across</b> (1, 2, 3). <b>Columns</b> go <b>down</b> (A, B, C). One box is a <b>cell</b>.','A computer table'),
   BK(['row','column','cell','spreadsheet']),
   F('A. Use the words in the box.',['A {{row}} goes across.','A {{column}} goes down.','One box is a {{cell}}.','A table on a computer is a {{spreadsheet}}.']),
   TBL([' |A|B','1|Pet|How many','2|cats|3','3|dogs|2']),
   F('B. Use the little table.',['Cats: {{3}}','Dogs: {{2}}','Cats and dogs together: {{5}}','The word Pet is in cell {{A1}}.'],2),
   CH('C. Circle.',[['B3 means column B, row',['3','2'],0],['A2 holds the word',['cats','dogs'],0]])),
  pg('Spreadsheets Challenge ★★★','Read each question on your own first. A grown-up can help.','Read cell addresses and reason about totals.',
   TBL([' |A|B|C|D','1|Name|Week 1|Week 2|Total','2|Saad|30|50|?','3|Hira|40|25|?','4|Omar|35|35|?']),
   F('A. The table shows pocket money saved in rupees. Fill in.',['D2 = {{80}}','D3 = {{65}}','D4 = {{70}}','The most was saved by {{Saad}}.'],2),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zara says: "Cell 3B is in column B."',1],['Bilal says: "If I change B2 to 60, the total can change by itself."',0],['Sana says: "Columns are named 1, 2, 3."',1]],YN),
   WR('C. Hira saved Rs 10 more in Week 2. Which cell changes and what is its new number?',[L]),
   WP('D. Work it out.',['Each week 3 children save Rs 20 each. In 2 weeks they save Rs {{120}} altogether.'])),
  pg('Topic Test: Spreadsheets (1)','A grown-up reads the instructions and marks the test out of 22.','Check spreadsheet words and cell addresses.',
   SC(22,11,18),
   MA('1. Match the word to its meaning. (4 marks)',['row','column','cell','total'],['goes across','goes down','one box','all added together']),
   TBL([' |A|B|C','1|Colour|Boys|Girls','2|red|4|6','3|blue|7|3','4|green|2|5']),
   F('2. The table shows favourite colours. Fill in. (6 marks)',['B3 = {{7}}','C4 = {{5}}','The word blue is in cell {{A3}}.','Red altogether: {{10}}','Most boys chose {{blue}}.','Girls altogether: {{14}}'],2)),
  pg('Topic Test: Spreadsheets (2)','Add up your marks from both pages.','Check reading and planning tables.',
   CH('3. True or false? Circle. (5 marks)',[['Rows go across.',0],['Columns are named with numbers.',1],['A spreadsheet can add up numbers for us.',0],['C1 is in row 1.',0],['Every cell has the same address.',1]],TF),
   WR('4. Plan a table to count the books each child in your family reads in a week. Write the headings for row 1. (3 marks)',['A1 __________ B1 __________']),
   WP('5. Work it out. (4 marks)',['A row has 6 cells. 4 rows have {{24}} cells.','B2 is 15 and B3 is 9. Their total is {{24}}.']),
   HOW),
  pg('Word Mat: Spreadsheets','Keep this mat next to the computer. Read the words together.','Know spreadsheet words.',
   CN(['laptop','bar-chart'],'<b>spreadsheet</b>: a computer table · <b>row</b>: goes across, named 1, 2, 3 · <b>column</b>: goes down, named A, B, C · <b>cell</b>: one box · <b>cell address</b>: letter then number, like B2','Spreadsheet words'),
   TBL([' |A|B|C','1|A1|B1|C1','2|A2|B2|C2','3|A3|B3|C3']),
   CY('Find a cell',[['eyes','find the column letter'],['down-arrow','go down the column'],['right-arrow','stop at the row number'],['check-mark-button','read the cell']]),
   BK(['spreadsheet','row','column','cell','address','heading','data','table','total','add up']))]);

 /* ---- Topic 6: Loops ---- */
 mo(16,'Repeat It',
  CN(['repeat-button','robot','footprints'],'A <b>loop</b> tells the computer to <b>repeat</b> some instructions. Instead of writing "step, step, step, step" we write <b>repeat 4 times: step</b>. Loops make code <b>shorter</b> and easier to read and fix.','Loops'),
  WR('B. Write each one as a loop.',['hop, hop, hop, hop, hop → repeat ______ times: ______','clap, clap, clap → repeat ______ times: ______','turn right, turn right, turn right, turn right → repeat ______ times: ______']),
  CH('C. Circle the loop that draws a square.',[['',['repeat 4 times: move 5, turn right','repeat 3 times: move 5, turn right'],0]]));
 mo(17,'Find the Loop',
  CN(['musical-note','repeat-button'],'Loops are all around us. A song chorus is sung again and again. A daily routine repeats every morning. We look for the part that <b>repeats</b> and count <b>how many times</b>.','Spot the pattern'),
  CH('B. Which one has a loop? Circle.',[['jump, sit, run',['loop','no loop'],1],['wave, wave, wave, wave',['loop','no loop'],0],['skip, clap, skip, clap, skip, clap',['loop','no loop'],0]]),
  F('C. Count the repeats.',['skip, clap, skip, clap, skip, clap → repeat {{3}} times: skip, clap','step, step, step, step, step, step → repeat {{6}} times: step','brush up, brush down, brush up, brush down → repeat {{2}} times: brush up, brush down']),
  WR('D. Write one loop you see in your day.',[L]));
 mo(18,'Write a Loop',
  CN(['robot','repeat-button','star'],'To write a loop we decide <b>what</b> to repeat and <b>how many times</b>. Instructions <b>inside</b> the loop repeat. Instructions <b>after</b> the loop happen once at the end.','Writing loops'),
  F('B. A robot starts at 0 and moves 2 squares each time. Fill in.',['repeat 3 times: move 2 → it is at square {{6}}','repeat 5 times: move 2 → it is at square {{10}}','repeat {{4}} times: move 2 → it is at square 8']),
  WR('C. Write a loop for a robot to collect 5 apples in a row, one step apart.',['repeat ______ times:','   ______________________','   ______________________']),
  DR('D. Draw the shape this loop makes: repeat 3 times: move 6, turn.',90));
 addPages(S,'Loops',[
  pg('Loops Warm-up ★','Start here if this topic is new. Clap and stamp the loops out loud.','Know that a loop repeats.',
   CN(['repeat-button','clapping-hands'],'A <b>loop</b> repeats. "Clap, clap, clap" is the same as <b>repeat 3 times: clap</b>.','Repeat it'),
   BK(['loop','repeat','times']),
   F('A. Use the words in the box.',['A {{loop}} does the same thing again.','We {{repeat}} the steps.','We say how many {{times}}.']),
   F('B. How many times?',['clap, clap → repeat {{2}} times','jump, jump, jump, jump → repeat {{4}} times','nod, nod, nod → repeat {{3}} times','tap, tap, tap, tap, tap → repeat {{5}} times'],2),
   CH('C. Loop or no loop? Circle.',[['hop, hop, hop',['loop','no loop'],0],['eat, sleep, read',['loop','no loop'],1]]),
   DR('D. Draw 4 stars in a row. Say "repeat 4 times: draw a star".',70)),
  pg('Loops Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about loops and nested repeats.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "repeat 3 times: move 5, turn right draws a square."',1],['Zara says: "repeat 2 times: clap 3 times makes 6 claps."',0],['Bilal says: "A loop makes code longer."',1],['Sana says: "To draw a triangle I repeat 3 times."',0]],YN),
   F('B. Work out the answer.',['repeat 4 times: add 3 coins → {{12}} coins','repeat 3 times: jump 2 times → {{6}} jumps','repeat 5 times: move 10 → {{50}} steps'],1),
   WR('C. Make this shorter with a loop: move, pick, move, pick, move, pick, move, pick, go home.',['repeat ______ times: ______________________','then ______________________']),
   WR('D. Why is a loop better than writing the same step 100 times?',[L,L])),
  pg('Topic Test: Loops (1)','A grown-up reads the instructions and marks the test out of 26.','Check what a loop is.',
   SC(26,13,21),
   F('1. Write each one as a loop. (6 marks)',['wave, wave, wave → repeat {{3}} times: {{wave}}','spin, spin, spin, spin → repeat {{4}} times: {{spin}}','hop, clap, hop, clap → repeat {{2}} times: {{hop, clap}}']),
   CH('2. Loop or no loop? Circle. (4 marks)',[['kick, kick, kick',['loop','no loop'],0],['wake, wash, eat',['loop','no loop'],1],['bounce, bounce, bounce, bounce',['loop','no loop'],0],['sit, stand',['loop','no loop'],1]]),
   WR('3. What does a loop do? Give one example. (3 marks)',[L,L]),
   F('4. How many altogether? (3 marks)',['repeat 3 times: clap 2 times → {{6}} claps','repeat 2 times: jump 4 times → {{8}} jumps','repeat 5 times: stamp 1 time → {{5}} stamps'],1)),
  pg('Topic Test: Loops (2)','Add up your marks from both pages.','Check writing and reading loops.',
   CH('5. Which loop draws the shape? Circle. (2 marks)',[['a square',['repeat 4 times: move, turn','repeat 6 times: move, turn'],0],['a triangle',['repeat 3 times: move, turn','repeat 5 times: move, turn'],0]]),
   F('6. A robot starts at 0. Where does it stop? (4 marks)',['repeat 4 times: move 2 → {{8}}','repeat 3 times: move 5 → {{15}}','repeat 6 times: move 1 → {{6}}','repeat 2 times: move 10 → {{20}}'],2),
   WP('7. Work it out. (2 marks)',['A song chorus is sung 3 times. It has 4 lines. That is {{12}} lines.']),
   WR('8. Write a loop to plant 6 seeds in a row, one step apart. (2 marks)',['repeat ______ times: ______________________']),
   HOW),
  pg('Word Mat: Loops','Keep this mat next to the computer. Read the words together.','Know loop words and how a loop works.',
   CN(['repeat-button','robot'],'<b>loop</b>: repeats instructions · <b>repeat</b> · <b>times</b>: how many · <b>inside the loop</b>: the steps that repeat · <b>after the loop</b>: happens once','Loop words'),
   CN(['footprints','star'],'step, step, step, step → <b>repeat 4 times: step</b> · square → <b>repeat 4 times: move, turn</b> · triangle → <b>repeat 3 times: move, turn</b>','Examples'),
   CY('A loop',[['memo','choose the steps'],['input-numbers','choose how many times'],['repeat-button','repeat'],['check-mark-button','stop and go on']],1),
   BK(['loop','repeat','times','instruction','algorithm','code','sequence','pattern','robot','shorter']))]);

 /* ---- Topic 7: Debugging ---- */
 mo(19,'What Is a Bug?',
  CN(['bug','magnifying-glass-tilted-left','check-mark-button'],'A <b>bug</b> is a mistake in code or instructions. It might be a step in the <b>wrong order</b>, a <b>missing</b> step, or a <b>wrong number</b> or direction. <b>Debugging</b> means finding and fixing bugs. We <b>test</b> the code, find where it goes wrong, fix it and test again.','Bugs and debugging'),
  CH('B. What kind of bug is it? Circle.',[['"turn left" was typed instead of "turn right"',['wrong direction','missing step'],0],['The instructions forget to open the door before walking out',['wrong order','missing step'],1]]),
  F('C. Number the debugging steps: 1 to 4.',['Fix the mistake. {{3}}','Run the code to test it. {{1}}','Test it again. {{4}}','Find where it goes wrong. {{2}}']));
 mo(20,'Find the Bug',
  CN(['robot','lady-beetle'],'Read each step slowly, one at a time, and act it out. The bug is the first step where things go wrong.','Check step by step'),
  NO('Brushing teeth: 1. Put toothpaste on the brush. 2. Rinse your mouth. 3. Brush your teeth. 4. Put the brush away.'),
  CH('B. Which step is in the wrong place?',[['',['step 2','step 4'],0]]),
  NO('Robot to the apple: the apple is 3 squares forward. Code: move forward 3, move forward 2, pick up apple.'),
  CH('C. Which step is the bug?',[['',['move forward 2','pick up apple'],0]]),
  WR('D. Write the fixed robot code.',[L]));
 mo(21,'Fix It',
  CN(['light-bulb','check-mark-button'],'When we fix a bug we change only the step that is wrong, then <b>test again</b> to check it works. Making mistakes is normal: good programmers debug all the time.','Fix and test again'),
  WR('B. Fix the bug in each set of steps. Write the fixed step.',['Plant a seed: dig a hole, water it, put in the seed, cover it. → ____________________','Make tea: boil water, pour into cup, drink, add tea bag. → ____________________','Draw a square: repeat 3 times: move 4, turn right. → ____________________']),
  CH('C. Is the bug fixed? Circle yes or no.',[['Code: move 2, turn left. It should turn right. Fixed code: move 2, turn right.',0],['Code: repeat 5 times: clap. It should clap 4 times. Fixed code: repeat 6 times: clap.',1]],YN));
 addPages(S,'Debugging',[
  pg('Debugging Warm-up ★','Start here if this topic is new. Act out the steps and spot the silly mistake.','Know what a bug is and how to fix it.',
   CN(['bug','magnifying-glass-tilted-left'],'A <b>bug</b> is a mistake in instructions. <b>Debugging</b> is finding and fixing it.','Find the bug'),
   BK(['bug','debug','test','fix']),
   F('A. Use the words in the box.',['A mistake in code is a {{bug}}.','To find and fix mistakes is to {{debug}}.','We {{test}} code by running it.','Then we {{fix}} the mistake.']),
   CH('B. Find the step in the wrong place. Circle it.',[['Get dressed: 1. shoes 2. socks',['1. shoes','2. socks'],0],['Eat a banana: 1. eat it 2. peel it',['1. eat it','2. peel it'],0],['Wash hands: 1. dry 2. wash',['1. dry','2. wash'],0]]),
   DR('C. Draw a little robot with a bug on it. Draw a magnifying glass to find it.',90)),
  pg('Debugging Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and explain bugs in code.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Hira says: "Once I fix a bug I never need to test again."',1],['Saad says: "I should check one step at a time."',0],['Zara says: "A bug can be a missing step."',0],['Omar says: "Good programmers never make bugs."',1]],YN),
   NO('A robot should go 2 squares up and 3 squares right to reach a star. Code: move up 2, move left 3, pick up star.'),
   WR('B. What is the bug? Write the fixed code.',[L,L]),
   NO('Code for 9 claps: repeat 3 times: clap 2 times.'),
   F('C. Fill in.',['This code makes {{6}} claps. To make 9 claps, change 2 to {{3}}.'],1),
   WR('D. Explain why we test our code again after fixing it.',[L]),
   WP('E. Work it out.',['Hira tests her game 3 times a day for 4 days. She tests it {{12}} times.'])),
  pg('Topic Test: Debugging (1)','A grown-up reads the instructions and marks the test out of 24.','Check bug words and finding bugs.',
   SC(24,12,19),
   MA('1. Match the word to its meaning. (4 marks)',['bug','debugging','test','fix'],['a mistake in code','finding and fixing mistakes','run the code to check it','change the wrong step']),
   CH('2. What kind of bug? Circle. (4 marks)',[['turn left instead of turn right',['wrong direction','missing step'],0],['forgot to pick up the bag',['wrong order','missing step'],1],['eat before cooking',['wrong order','wrong number'],0],['move 5 instead of move 3',['wrong number','wrong order'],0]]),
   F('3. Number the debugging steps: 1 to 4. (4 marks)',['Test again. {{4}}','Find the bug. {{2}}','Run the code. {{1}}','Fix it. {{3}}'])),
  pg('Topic Test: Debugging (2)','Add up your marks from both pages.','Check fixing bugs.',
   NO('Make a sandwich: 1. Take two slices of bread. 2. Close the sandwich. 3. Spread the jam. 4. Eat it.'),
   CH('4. Which step is the bug? Circle. (2 marks)',[['',['step 2','step 4'],0]]),
   WR('5. Write the sandwich steps in the right order. (4 marks)',['1. ______________ 2. ______________','3. ______________ 4. ______________']),
   CH('6. True or false? Circle. (4 marks)',[['Bugs are normal.',0],['We fix every step, even the right ones.',1],['We test again after fixing.',0],['A bug can be a wrong number.',0]],TF),
   WP('7. Work it out. (2 marks)',['A game had 10 bugs. Saad fixed 7. {{3}} bugs are left.']),
   HOW),
  pg('Word Mat: Debugging','Keep this mat next to the computer. Read the words together.','Know debugging words and steps.',
   CN(['bug','lady-beetle'],'<b>bug</b>: a mistake in code · <b>debugging</b>: finding and fixing bugs · <b>test</b>: run it to check · <b>fix</b>: change the wrong step','Debugging words'),
   CN(['magnifying-glass-tilted-left','memo'],'<b>wrong order</b>: steps mixed up · <b>missing step</b>: a step left out · <b>wrong number</b>: too many or too few · <b>wrong direction</b>: left instead of right','Kinds of bugs'),
   CN(['light-bulb','thumbs-up'],'Read one step at a time · act the steps out · change only the wrong step · test again · do not give up: every programmer finds bugs','Debugging tips'),
   CY('Debug it',[['robot','run the code'],['magnifying-glass-tilted-left','find the bug'],['light-bulb','fix it'],['check-mark-button','test again']],1),
   BK(['bug','debug','test','fix','code','step','order','missing','check','try again']))]);

 /* ---- Topic 8: Kindness online ---- */
 mo(22,'Kind or Unkind?',
  CN(['speech-balloon','red-heart','handshake'],'Online we cannot see faces, so words can hurt more than we think. <b>Cyberbullying</b> is being unkind to someone again and again online: mean messages, leaving people out on purpose, or sharing photos to upset them. A <b>kind</b> message makes someone feel good.','Kind words online'),
  CH('B. Kind or unkind? Circle.',[['Sending a funny sticker to cheer up a friend',KU,0],['Laughing at someone\'s spelling in a group chat',KU,1],['Saying "Sorry, I was wrong" in a message',KU,0],['Making a fake page about a classmate',KU,1]]),
  WR('C. Change this unkind message into a kind one: "Your drawing is ugly."',[L]));
 mo(23,'What to Do',
  CN(['stop-sign','raised-hand','shield'],'If someone is unkind online: <b>stop</b> and do not reply angrily, <b>save</b> the message (a grown-up can help take a screenshot), <b>tell</b> a trusted grown-up, then <b>block</b> or <b>report</b> the person. If we see someone else being bullied, we tell a grown-up and are kind to them.','Stop, save, tell, block'),
  CH('B. Good choice or not? Circle.',[['Sending an angry reply',['good choice','not good'],1],['Showing the message to Mum or a teacher',['good choice','not good'],0],['Keeping it a secret',['good choice','not good'],1],['Sending a kind message to the friend who was hurt',['good choice','not good'],0]]),
  WR('C. Write the names of two trusted grown-ups you can tell.',['1. ______________________ 2. ______________________']));
 mo(24,'Kind Message',
  CN(['smiling-face-with-smiling-eyes','speech-balloon','thumbs-up'],'Before we send a message we <b>THINK</b>: is it <b>T</b>rue, <b>H</b>elpful, <b>I</b>nspiring, <b>N</b>ecessary and <b>K</b>ind? If not, we do not send it.','THINK before you post'),
  WR('B. Write a kind reply to each message.',['"I came last in the race today." → ______________________','"I made my first cake!" → ______________________','"Nobody wants to play with me." → ______________________']),
  CH('C. THINK. Should you send it? Circle.',[['"Well done on your poem!"',['send','do not send'],0],['A secret about your friend',['send','do not send'],1],['"Can I help you with the homework?"',['send','do not send'],0]]),
  DR('D. Design a "Be kind online" badge.',90));
 addPages(S,'Kindness online',[
  pg('Kindness Online Warm-up ★','Start here if this topic is new. Talk about how kind and unkind words feel.','Know kind words and who to tell.',
   CN(['red-heart','speech-balloon'],'We use <b>kind</b> words online, just like at school. If a message makes us sad, we <b>tell a grown-up</b>.','Be kind online'),
   FP('A. How does it feel? Use the box.',[['smiling-face-with-smiling-eyes','a kind message: {{happy}}'],['crying-face','an unkind message: {{sad}}']],2),
   BK(['happy','sad','tell','kind']),
   F('B. Fill in.',['If someone is unkind, I {{tell}} a grown-up.','I write {{kind}} messages.']),
   CH('C. Kind or unkind? Circle.',[['"Thank you!"',KU,0],['"Go away."',KU,1],['"Happy birthday!"',KU,0],['"You can\'t play."',KU,1]]),
   DR('D. Draw a grown-up you would tell.',80)),
  pg('Kindness Online Challenge ★★★','Read each question on your own first. A grown-up can help.','Make good choices about kindness online.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "If it is a joke, it is fine even if it hurts."',1],['Sana says: "I should ask before I post a photo of a friend."',0],['Omar says: "If I see bullying, I should tell a grown-up."',0],['Zara says: "Angry replies stop bullies."',1]],YN),
   WR('B. Someone in a game chat keeps calling Saad names. Write three things Saad should do.',['1. ______________________','2. ______________________','3. ______________________']),
   WR('C. What does THINK stand for?',['T ________ H ________ I ________ N ________ K ________']),
   WR('D. Why can words online hurt more than we think?',[L,L])),
  pg('Topic Test: Kindness Online (1)','A grown-up reads the instructions and marks the test out of 24.','Check kind and unkind messages.',
   SC(24,12,19),
   CH('1. Kind or unkind? Circle. (6 marks)',[['"Great goal today!"',KU,0],['Sharing a photo to make fun of someone',KU,1],['"Do you want to join our team?"',KU,0],['Leaving someone out of a chat on purpose',KU,1],['"I like your idea."',KU,0],['Sending mean messages again and again',KU,1]]),
   F('2. Fill in. (2 marks)',['Being unkind to someone again and again online is {{cyberbullying}}.'],1),
   WR('3. Change these unkind messages into kind ones. (4 marks)',['"You are so slow." → ______________________','"Your idea is silly." → ______________________']),
   CH('4. Who is a trusted grown-up to tell? Circle. (2 marks)',[['',['a teacher','a stranger in a game'],0],['',['someone online I never met','Mum or Dad'],1]])),
  pg('Topic Test: Kindness Online (2)','Add up your marks from both pages.','Check what to do about unkind messages.',
   F('5. Number what to do: 1 to 4. (4 marks)',['Block or report the person. {{4}}','Stop: do not reply angrily. {{1}}','Tell a trusted grown-up. {{3}}','Save the message. {{2}}']),
   CH('6. True or false? Circle. (5 marks)',[['We should keep unkind messages a secret.',1],['Behind every screen is a real person.',0],['We THINK before we post.',0],['We can be kind to someone who was bullied.',0],['An angry reply is the best answer.',1]],TF),
   WR('7. Write one kind message to a friend. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Kindness Online','Keep this mat next to the screen. Read the words together.','Know words for kindness and staying safe online.',
   CN(['red-heart','handshake'],'<b>kind</b> · <b>respect</b> · <b>cyberbullying</b>: being unkind again and again online · <b>trusted grown-up</b> · <b>block</b> · <b>report</b>','Kindness words'),
   CN(['speech-balloon','thumbs-up'],'Is it <b>T</b>rue? <b>H</b>elpful? <b>I</b>nspiring? <b>N</b>ecessary? <b>K</b>ind? If not, do not send it.','THINK before you post'),
   CN(['smiling-face-with-smiling-eyes','thumbs-up'],'"Well done!" · "Can I help?" · "Thank you." · "Do you want to join in?" · "Sorry, I was wrong." · "I like your idea."','Kind things to say'),
   CY('If someone is unkind',[['stop-sign','stop'],['memo','save'],['raised-hand','tell'],['shield','block or report']]),
   BK(['kind','unkind','respect','message','post','cyberbullying','block','report','trusted grown-up','THINK']))]);
});

/* D119: Grade 3 ICT topics 9 to 12 (Digital footprint; Robots and AI; Spreadsheets: totals; Making a poster).
   Old pages p25 to p50 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now and one thing to practise.',['I can ______________________________.','I will practise ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const TBL=rows=>NO('<table style="border-collapse:collapse;margin:2px auto">'+rows.map((r,i)=>'<tr>'+r.split('|').map((c,j)=>`<td style="border:1.5px solid #555;padding:2px 12px;text-align:center;${i===0||j===0?'background:#E8F3EC;font-weight:700':''}">${c}</td>`).join('')+'</tr>').join('')+'</table>');
 const PO=['private','OK to share'];

 /* ---- Topic 9: Digital footprint ---- */
 mo(25,'What Is It?',
  CN(['footprints','globe-with-meridians','laptop'],'A <b>digital footprint</b> is the trail we leave when we use the internet. Every post, photo, comment, search and game chat can be saved. Other people may see it, copy it or share it, even after we delete it.','Digital footprints'),
  CH('B. Does it leave a digital footprint? Circle yes or no.',[['posting a photo',0],['reading a paper book',1],['sending a message in an online game',0],['drawing with crayons on paper',1]],YN),
  F('C. Fill in.',['A digital footprint is made when we go {{online}}.','A deleted post may still be {{saved}} by someone else.'],1));
 mo(26,'Post or Not?',
  CN(['locked','shield'],'<b>Private</b> information tells strangers who we are or where to find us: full name, home address, phone number, school name, birthday and passwords. We keep it private. With a grown-up\'s OK we can share things like our drawings, kind comments and ideas.','Private or OK to share?'),
  CH('B. Circle private or OK to share.',[['my password',0],['my favourite colour',1],['my home address',0],['a drawing of my cat',1]],PO),
  WR('C. Ali wants to post a photo of himself in his school uniform, outside his house. Why is this not safe?',[L]));
 mo(27,'Think First',
  CY('Before you post',[['stop-sign','stop'],['thinking-face','think: is it kind, true and safe?'],['raised-hand','ask a grown-up'],['check-mark-button','then decide']]),
  CH('B. The grandparent test: would you be happy for your grandparents, your teacher and the whole school to see it? Circle yes or no.',[['a photo of your science project',0],['a rude joke about a classmate',1],['a video of your friend crying',1],['a picture you painted',0]],YN));
 addPages(S,'Digital footprint',[
  pg('Digital Footprint Warm-up ★','Start here if this topic is new. Read the big idea together.','Know what a digital footprint is.',
   CN(['footprints','laptop'],'When we walk on sand we leave <b>footprints</b>. When we use the internet we leave a <b>digital footprint</b>. It is everything we post, send or search online.','Footprints online'),
   BK(['footprint','online','private','grown-up']),
   F('A. Use the words in the box.',['We leave a {{footprint}} when we walk on sand.','A digital footprint is made {{online}}.','My address is {{private}}.','I ask a {{grown-up}} before I post.'],1),
   CH('B. Circle post or don\'t post.',[['a kind comment',0],['my phone number',1],['a picture of a flower I drew',0]],['post','don\'t post']),
   FP('C. Fill in.',[['locked','Keep passwords {{secret}}.'],['thinking-face','{{Think}} before you post.'],['raised-hand','{{Ask}} a grown-up first.'],['red-heart','Be {{kind}} online.']],2)),
  pg('Digital Footprint Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about what we share online.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Hamza says: "If I delete a post, nobody can ever see it again."',1],['Mahnoor says: "A friend can take a screenshot of my message."',0],['Usman says: "My password is fine to share with my best friend."',1],['Iqra says: "Kind posts make a good digital footprint."',0]],YN),
   WR('B. Sana posted: "Going to Murree with my family for a week! Our house will be empty." Write two reasons why this post is not safe.',[L,L]),
   WP('C. Work it out.',['Sara posted 3 photos a day for 5 days. She posted {{15}} photos.','A photo is sent to 4 friends. Each friend sends it to 4 more people. That is {{16}} more people.','Bilal made 12 comments. 9 were kind. {{3}} were not kind.']),
   WR('D. Write a better post Sana could share after the trip.',[L])),
  pg('Topic Test: Digital Footprint (1)','A grown-up reads the instructions and marks the test out of 22.','Check digital footprint words and private information.',
   SC(22,11,18),
   MA('1. Match the word to its meaning. (5 marks)',['digital footprint','private','post','screenshot','permission'],['the trail we leave online','kept secret, not shared','to put something online','a saved picture of a screen','saying yes']),
   CH('2. Circle private or OK to share. (7 marks)',[['a kind comment on a friend\'s drawing',1],['my full name and address',0],['a picture I painted',1],['my password',0],['my favourite animal',1],['my school name and class',0],['my phone number',0]],PO)),
  pg('Topic Test: Digital Footprint (2)','Add up your marks from both pages.','Check thinking before posting.',
   CH('3. True or false? Circle. (5 marks)',[['Things online can stay there for a long time.',0],['Others can copy and share what we post.',0],['It is safe to post where we live.',1],['We should ask a grown-up before posting a photo.',0],['A deleted post can never be found.',1]],TF),
   F('4. Number the steps before posting: 1 to 4. (4 marks)',['Ask a grown-up. {{3}}','Stop. {{1}}','Then decide. {{4}}','Think: is it kind, true and safe? {{2}}']),
   WR('5. Write one thing that is safe to post. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Digital Footprint','Keep this mat next to the screen. Read the words together.','Know digital footprint words.',
   CN(['footprints','globe-with-meridians'],'<b>digital footprint</b>: the trail we leave online · <b>post</b>: put something online · <b>private</b>: kept secret · <b>screenshot</b>: a saved picture of a screen · <b>permission</b>: saying yes','Footprint words'),
   CN(['locked','shield'],'full name · home address · phone number · school name · birthday · passwords','Keep these private'),
   CN(['thumbs-up','red-heart'],'kind comments · your own drawings · ideas and projects · photos a grown-up says are OK','OK to share (ask first)'),
   CY('Before you post',[['stop-sign','stop'],['thinking-face','think'],['raised-hand','ask'],['check-mark-button','decide']]),
   BK(['online','post','share','private','password','forever','screenshot','permission','grown-up','think']))]);

 /* ---- Topic 10: Robots and AI ---- */
 mo(28,'Robots Around Us',
  CN(['robot','mechanical-arm','gear'],'A <b>robot</b> is a machine that can <b>sense</b>, <b>think</b> and <b>act</b>. <b>Sensors</b>, like a camera or a touch sensor, help it notice things. A <b>program</b> written by people tells it what to do. <b>Motors</b> help it move.','What is a robot?'),
  CH('B. Circle robot or not a robot.',[['a robot vacuum that turns when it bumps a wall',0],['a wooden chair',1],['a robot arm that paints cars',0],['a pencil',1],['a self-driving car',0]],['robot','not a robot']));
 mo(29,'Smart Machines',
  CN(['brain','robot','laptop'],'<b>AI</b> means <b>artificial intelligence</b>. AI is a computer program that learns from lots of <b>examples</b>. After seeing thousands of cat photos, it can learn to spot a cat. AI can be quick and helpful, but it can make <b>mistakes</b>, so people must check its answers.','What is AI?'),
  CH('B. Does it use AI? Circle yes or no.',[['a phone that unlocks when it sees your face',0],['a map app that finds the fastest road',0],['a light switch',1],['a voice assistant that answers questions',0]],YN),
  BK(['examples','mistakes','people']),
  F('C. Fill in.',['AI learns from lots of {{examples}}.','AI can make {{mistakes}}.','{{people}} design robots and check AI answers.'],1));
 mo(30,'Design a Robot',
  CN(['robot','gear','light-bulb'],'Engineers plan a robot by asking: What <b>job</b> will it do? Which <b>sensors</b> does it need? How will it <b>move</b>? How will it keep people <b>safe</b>?','Plan like an engineer'),
  CH('B. Circle the best part for each job.',[['to see a wall',['camera','speaker'],0],['to hear a voice',['microphone','wheel'],0],['to feel a bump',['touch sensor','light'],0],['to move across the floor',['wheels','screen'],0]]));
 addPages(S,'Robots and AI',[
  pg('Robots and AI Warm-up ★','Start here if this topic is new. Talk about robots you have seen.','Know what robots do.',
   CN(['robot','house'],'A <b>robot</b> is a machine that does a job. People <b>build</b> it and write a <b>program</b> to tell it what to do.','Robots'),
   FP('A. Fill in what each robot does.',[['broom','A robot vacuum {{cleans}} floors.'],['automobile','A factory robot arm {{builds}} cars.'],['rocket','A Mars rover {{explores}} space.'],['speaking-head','A voice assistant {{answers}} questions.']],2),
   BK(['cleans','builds','explores','answers']),
   CH('B. Circle true or false.',[['People make robots.',0],['A robot can think on its own with no program.',1],['Some robots have wheels.',0],['A chair is a robot.',1]],TF),
   DR('Draw a robot you have seen',120)),
  pg('Robots and AI Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about robots and AI.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Saad says: "AI is always right."',1],['Ayeza says: "AI learns from lots of examples."',0],['Taha says: "Robots need a program from people."',0],['Rida says: "A robot can feel sad like us."',1]],YN),
   WR('B. A robot is trained with photos of red apples only. Then it sees a green apple. What might go wrong? Why?',[L,L]),
   WP('C. Work it out.',['A robot arm builds 6 cars an hour. In 4 hours it builds {{24}} cars.','A robot vacuum cleans 3 rooms a day. In a week it cleans {{21}} rooms.','An AI looked at 50 photos and got 4 wrong. It got {{46}} right.']),
   WR('D. Name one job a robot can do and one job only a person should do.',['Robot: ______________ Person: ______________'])),
  pg('Topic Test: Robots and AI (1)','A grown-up reads the instructions and marks the test out of 23.','Check robot and AI words.',
   SC(23,12,19),
   MA('1. Match the robot to its job. (5 marks)',['robot vacuum','Mars rover','factory robot arm','voice assistant','delivery drone'],['cleans floors','explores space','builds cars','answers questions','flies parcels to homes']),
   CH('2. Circle robot or not a robot. (6 marks)',[['a self-driving car',0],['a spoon',1],['a robot that packs boxes',0],['a teddy bear',1],['a drone that follows a program',0],['a toy robot that follows a line',0]],['robot','not a robot']),
   WR('3. Name one sensor a robot could have. (1 mark)',[L])),
  pg('Topic Test: Robots and AI (2)','Add up your marks from both pages.','Check what AI can and cannot do.',
   BK(['sensor','program','examples','check']),
   F('4. Fill in. (4 marks)',['A camera is a kind of {{sensor}}.','A {{program}} tells a robot what to do.','AI learns from {{examples}}.','People must {{check}} AI answers.'],1),
   CH('5. True or false? Circle. (5 marks)',[['AI can make mistakes.',0],['Robots design themselves.',1],['A microphone helps a robot hear.',0],['A face unlock on a phone can use AI.',0],['Robots never need people.',1]],TF),
   WR('6. Write one way a robot could help at school. (2 marks)',[L]),
   HOW),
  pg('Word Mat: Robots and AI','Keep this mat next to the computer. Read the words together.','Know words about robots and AI.',
   CN(['robot','gear'],'<b>robot</b>: a machine that senses, thinks and acts · <b>sensor</b>: helps a robot notice things · <b>motor</b>: makes it move · <b>program</b>: instructions from people','Robot words'),
   CN(['brain','laptop'],'<b>AI</b>: artificial intelligence, a program that learns from <b>examples</b> · it can be quick and helpful · it can make <b>mistakes</b> · people <b>check</b> its answers','AI words'),
   CN(['light-bulb','raised-hand'],'Robots are good at jobs that are boring, dirty, heavy or dangerous. People are good at caring, being kind, making choices and checking.','Robots and people'),
   CY('How a robot works',[['eye','sense'],['brain','think'],['mechanical-arm','act']],1),
   BK(['robot','sensor','camera','motor','program','engineer','AI','examples','mistake','check']))]);

 /* ---- Topic 11: Spreadsheets: totals ---- */
 const MARKS=TBL([' |A|B|C|D','1|Name|Maths|English|Urdu','2|Usman|8|7|9','3|Fatima|9|6|8']);
 mo(31,'Cells, Rows and Columns',
  MARKS,
  F('B. Look at the spreadsheet. Fill in.',['B3 = {{9}}','D2 = {{9}}','C3 = {{6}}','The word English is in cell {{C1}}.','Usman\'s Urdu mark is in cell {{D2}}.','Fatima\'s two marks in Maths and English add up to {{15}}.'],2));
 mo(32,'Cell Addresses',
  TBL([' |A|B|C','1|Fruit|Monday|Tuesday','2|Apples|5|7','3|Bananas|8|6','4|Mangoes|4|9']),
  F('B. Use the grid. Fill in.',['B4 = {{4}}','The cell with Apples is {{A2}}.','Bananas on Tuesday: {{6}}','Mangoes on both days: {{13}}'],2),
  CH('C. Circle the right answer.',[['A cell address names',['the column first','the row first'],0],['The cell to the right of B2 is',['C2','B3'],0],['The cell below B2 is',['B3','C2'],0],['The cell above C3 is',['C2','B3'],0]]));
 mo(33,'Formulas',
  CH('B. Formula or just text? Circle.',[['=B2+B3',0],['B2+B3',1],['=SUM(A1:A4)',0]],['formula','just text']),
  WP('C. Work it out.',['A1 is 20 and A2 is 15. =A1-A2 shows {{5}}.','D1 is 30 and D2 is 5. =D1/D2 shows {{6}}.']));
 mo(34,'The SUM Function',
  F('B. C1 = 3, C2 = 7, C3 = 10, C4 = 6, C5 = 4',['=SUM(C1:C2) shows {{10}}','=SUM(C1:C5) shows {{30}}','=SUM(C2:C4) shows {{23}}','=SUM(C3:C5) shows {{20}}'],2),
  F('C. Write the SUM formula.',['Add A1 to A8: {{=SUM(A1:A8)}}','Add D2 to D6: {{=SUM(D2:D6)}}'],1),
  CH('D. How many cells does each range add?',[['=SUM(B1:B4)',['4','2'],0],['=SUM(A2:A6)',['5','6'],0],['=SUM(C3:C10)',['8','7'],0]]));
 mo(35,'Pocket Money Tracker',
  TBL([' |A|B','1|Week|Saved (Rs)','2|Week 1|50','3|Week 2|30','4|Week 3|70','5|Week 4|40','6|Total|=SUM(B2:B5)']),
  F('B. Use the spreadsheet.',['=B4-B3 shows {{40}}','=B2+B5 shows {{90}}','The least was saved in Week {{2}}.','Weeks 1 and 2 together: Rs {{80}}'],2),
  WR('C. Write a formula to add Week 3 and Week 4.',['Formula: ______________ It shows: ______']));
 mo(36,'Fix the Formula',
  CN(['magnifying-glass-tilted-left','laptop'],'Common mistakes: forgetting the <b>=</b> sign, using <b>x</b> instead of <b>*</b> to multiply, using <b>÷</b> instead of <b>/</b> to divide, and using a dash instead of a <b>colon</b> in a range.','Formula mistakes'),
  F('B. Fix each formula.',['SUM(A1:A5) → {{=SUM(A1:A5)}}','=A1 x A2 → {{=A1*A2}}','=SUM(B1-B6) → {{=SUM(B1:B6)}}','=C1÷2 → {{=C1/2}}'],2),
  CH('C. Circle the right answer.',[['A cell shows the words A1+A2. What is missing?',['the = sign','a picture'],0],['Which sign means multiply?',['*','x'],0],['Which sign means divide?',['/','÷'],0]]));
 mo(37,'Tools of a Spreadsheet',
  CH('B. Which tool would you use? Circle.',[['to put names in ABC order',['Sort A to Z','Bold'],0],['to make a bar graph',['Chart','Undo'],0],['to add up a column quickly',['AutoSum','Bold'],0],['to copy a formula to the cells below',['fill handle','Sort A to Z'],0],['to make the headings stand out',['Bold','Chart'],0]]),
  BK(['AutoSum','fill handle','Undo','Chart']),
  F('C. Fill in.',['Σ is the {{AutoSum}} button.','Dragging the {{fill handle}} copies a formula down.','{{Undo}} takes back the last change.','The {{Chart}} button turns numbers into a graph.'],1));
 mo(38,'Class Survey',
  TBL([' |A|B|C|D','1|Sport|Boys|Girls|Total','2|Cricket|9|6|?','3|Football|5|4|?','4|Badminton|2|7|?']),
  WP('B. Work it out.',['{{3}} more boys than girls chose Cricket.','{{5}} more girls than boys chose Badminton.','The formula in D3 is {{=B3+C3}}.']),
  CH('C. True or false? Circle.',[['More girls than boys took part.',0],['=SUM(B2:B4) adds up all the girls.',1]],TF));
 mo(39,'Plan Your Spreadsheet',
  TBL([' |A|B','1|Day|Minutes read','2|Monday|&nbsp;','3|Tuesday|&nbsp;','4|Wednesday|&nbsp;','5|Total|&nbsp;']),
  WR('B. Write your reading minutes for 3 days. Then write the formula for B5.',['Monday ______ Tuesday ______ Wednesday ______','Formula in B5: ______________ Total: ______']),
  F('C. Fill in.',['Headings go in row {{1}}.','Every formula starts with {{=}}.'],2));
 mo(40,'My Spending Sheet',
  CN(['money-bag','laptop'],'A <b>budget</b> is a plan for money. A spreadsheet can add up the prices for us. If one price changes, the total changes by itself.','Budgets'),
  WP('Picnic list: juice Rs 120, chips Rs 80, sandwiches Rs 250, fruit Rs 150.',['=SUM(B2:B5) shows Rs {{600}}.','With Rs 700, Rs {{100}} is left.','If juice goes up to Rs 150, the new total is Rs {{630}}.']));
 addPages(S,'Spreadsheets: totals',[
  pg('Spreadsheet Totals Warm-up ★','Start here if this topic is new. Draw a small grid together first.','Read cells and add totals.',
   CN(['laptop','input-numbers'],'A <b>formula</b> starts with <b>=</b>. It does a sum for us. =A1+A2 adds the numbers in cells A1 and A2.','Formulas add for us'),
   TBL([' |A|B','1|Toy|How many','2|balls|4','3|cars|3','4|dolls|2']),
   F('A. Use the little table.',['B2 = {{4}}','B3 = {{3}}','Balls and cars: {{7}}','All the toys: {{9}}','The word cars is in cell {{A3}}.','The number 2 is in cell {{B4}}.'],2),
   CH('B. Circle.',[['A formula starts with',['=','?'],0],['=B2+B3 shows',['7','6'],0],['Columns are named with',['letters','numbers'],0]]),
   BK(['=','total','cell']),
   F('C. Fill in.',['One box is a {{cell}}.','All the numbers added is the {{total}}.'],2)),
  pg('Spreadsheet Totals Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about formulas and totals.',
   TBL([' |A|B|C|D','1|Child|Mon|Tue|Total','2|Hira|15|20|?','3|Ahmed|25|10|?','4|Zoya|30|30|?']),
   F('A. Reading minutes. Fill in.',['D2 = {{35}}','D3 = {{35}}','D4 = {{60}}','=SUM(B2:B4) = {{70}}'],2),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar typed SUM(B2:B4) with no = sign and got a total.',1],['Aleena says: "=SUM(C2:C4) adds the Tuesday minutes."',0],['Faraz says: "Hira and Ahmed read the same total."',0]],YN),
   WR('C. Ahmed reads 15 more minutes on Tuesday. Which cells change? What do they show now?',[L]),
   WP('D. Work it out.',['Each child wants 100 minutes in total. Zoya needs {{40}} more minutes.','=SUM(B2:C4) adds 6 cells. It shows {{130}}.'])),
  pg('Topic Test: Spreadsheet Totals (1)','A grown-up reads the instructions and marks the test out of 25.','Check reading cells and formulas.',
   SC(25,13,21),
   TBL([' |A|B|C','1|Item|Price (Rs)|How many','2|pencil|20|3','3|eraser|15|2','4|ruler|40|1']),
   F('1. Use the spreadsheet. (9 marks)',['B2 = {{20}}','C3 = {{2}}','C4 = {{1}}','The word ruler is in cell {{A4}}.','=B2*C2 shows {{60}}','=B3*C3 shows {{30}}','=B4*C4 shows {{40}}','=SUM(B2:B4) shows {{75}}','=SUM(C2:C4) shows {{6}}'],2),
   F('2. A1 = 12, A2 = 8, A3 = 5, A4 = 3. (6 marks)',['=A1+A2 shows {{20}}','=A1-A3 shows {{7}}','=A3*A4 shows {{15}}','=A2-A4 shows {{5}}','=A1/A4 shows {{4}}','=SUM(A1:A4) shows {{28}}'],2)),
  pg('Topic Test: Spreadsheet Totals (2)','Add up your marks from both pages.','Check fixing formulas and using totals.',
   CH('3. Circle the correct formula. (4 marks)',[['Add B1 and B2',['=B1+B2','B1+B2'],0],['Total of C1 to C5',['=SUM(C1:C5)','=SUM(C1-C5)'],0],['Multiply D1 by 4',['=D1x4','=D1*4'],1],['Divide E1 by 2',['=E1/2','=E1÷2'],0]]),
   WP('4. Work it out. (4 marks)',['Saved Rs 40, Rs 25 and Rs 35. =SUM shows Rs {{100}}.','Rs 25 changes to Rs 45. The total is now Rs {{120}}.','A column has 7 numbers from A2 to A8. The range is {{A2:A8}}.','=SUM(A1:A3) where each cell is 9 shows {{27}}.']),
   WR('5. Write the formula to add B2 to B10. (2 marks)',['Formula: ______________________']),
   HOW),
  pg('Word Mat: Spreadsheet Totals','Keep this mat next to the computer. Read the words together.','Know words for spreadsheet totals.',
   CN(['laptop','input-numbers'],'<b>formula</b>: starts with = and does a sum · <b>+</b> add · <b>-</b> take away · <b>*</b> multiply · <b>/</b> divide · <b>=SUM(B2:B5)</b>: adds B2 to B5 · <b>:</b> means to','Formula words'),
   CN(['gear','bar-chart'],'<b>AutoSum (Σ)</b>: adds a column quickly · <b>fill handle</b>: copies a formula down · <b>Sort</b>: puts in order · <b>Chart</b>: makes a graph','Useful tools'),
   TBL([' |A|B','1|Item|Price (Rs)','2|bread|120','3|milk|200','4|Total|=SUM(B2:B3)']),
   CY('Make a total',[['keyboard','type headings'],['input-numbers','type numbers'],['laptop','type =SUM(...)'],['check-mark-button','check the total']]),
   BK(['cell','row','column','formula','=','SUM','range','total','AutoSum','fill handle']))]);

 /* ---- Topic 12: Making a poster ---- */
 mo(41,'What Makes a Good Poster?',
  CH('B. Good poster or poor poster? Circle.',[['big title, one clear picture, date and place',0],['ten colours and tiny writing everywhere',1],['a short slogan people remember',0],['no title at all',1]],['good','poor']),
  WR('C. Think of a poster you have seen at school, in a shop or by a road. What did it want you to do?',[L,L]));
 mo(42,'Purpose and Audience',
  CH('B. Who is the audience? Circle.',[['a poster about brushing teeth for Nursery',['young children','grown-ups'],0],['a poster for the parents\' meeting',['parents','babies'],0],['a poster for the Grade 3 spelling bee',['Grade 3 children','shopkeepers'],0]]),
  WR('C. Write the purpose and the audience.',['Wash your hands, for Grade 1. Purpose: __________ Audience: __________','Book fair on Monday. Purpose: __________ Audience: __________']));
 mo(43,'Parts of a Poster',
  CN(['birthday-cake','spiral-calendar'],'<b>BAKE SALE!</b> · Yummy cakes for a good cause · Friday, 10 am, School Hall · Rs 50 a slice','Example poster'),
  F('B. Look at the example poster. Fill in.',['The title is {{Bake Sale}}.','The place is the {{School Hall}}.','The time is {{10 am}}.','One slice costs Rs {{50}}.'],2),
  WR('C. Copy the slogan from the example poster.',[L]));
 mo(44,'Fonts and Sizes',
  CH('B. Circle the size that fits.',[['the title',['size 60','size 12'],0],['the date and place',['size 24','size 6'],0],['a small note at the bottom',['size 18','size 90'],0]]),
  BK(['big','bold','one or two','plain']),
  F('C. Fill in.',['Make the title {{big}} and {{bold}}.','Use only {{one or two}} fonts.','{{plain}} letters are the easiest to read.'],1));
 mo(45,'Colour and Contrast',
  CH('B. Which pair has better contrast? Circle.',[['',['black on white','grey on white'],0],['',['yellow on dark blue','yellow on white'],0],['',['red on pink','dark green on cream'],1]]),
  WR('C. Choose colours with good contrast for a poster.',['Background: ______________ Words: ______________']));
 mo(46,'Computer Tools',
  CH('B. Which tool? Circle.',[['You typed the wrong word. Take it back.',['Undo','Shapes'],0],['Put the title in the middle.',['Align centre','Insert picture'],0],['Add an arrow pointing to the date.',['Shapes','Font size'],0],['Add a photo you took.',['Insert picture','Undo'],0]]),
  BK(['Save','Print']),
  F('C. Fill in.',['{{Save}} your poster often so you do not lose it.','Press {{Print}} to make a paper copy.'],1));
 mo(47,'Using Pictures Safely',
  CH('B. OK or not OK? Circle.',[['using a photo you took yourself',0],['copying a cartoon character from a website',1],['drawing your own picture',0],['adding a photo of a classmate without asking',1]],['OK','not OK']),
  BK(['made','permission']),
  F('C. Fill in.',['A picture belongs to the person who {{made}} it.','Ask for {{permission}} before using a photo of another person.'],1));
 mo(48,'Steps to a Poster',
  CH('B. True or false? Circle.',[['We make a sketch before using the computer.',0],['We print first and check the spelling later.',1],['Checking the date and place is important.',0],['A friend can look at it and tell us what to fix.',0]],TF),
  WR('C. Write one thing to check before you print.',[L]));
 mo(49,'Poster Maths',
  WP('B. Work it out.',['A poster has 2 rows of pictures with 3 in each row. It has {{6}} pictures.','Colour printing costs Rs 25 a page. 4 posters cost Rs {{100}}.','The school needs 30 posters. 18 are ready. {{12}} more are needed.']),
  CH('C. Will it fit across an A4 page (about 21 cm wide)? Circle.',[['a title 15 cm wide',['yes','no'],0],['a picture 25 cm wide',['yes','no'],1],['a title of 8 letters, each 3 cm wide',['yes','no'],1]]));
 mo(50,'Plan My Poster',
  CN(['check-mark-button','memo'],'Big title? · One clear picture? · Date, time and place? · Short slogan? · Easy-to-read colours? · Some empty space? · Spelling checked?','Poster checklist'),
  WR('B. Show your poster to someone for 5 seconds. What did they remember?',[L]));
 addPages(S,'Making a poster',[
  pg('Making a Poster Warm-up ★','Start here if this topic is new. Look at a poster together first.','Know the main parts of a poster.',
   CN(['framed-picture','memo'],'A <b>poster</b> shares one message. It has a big <b>title</b>, a clear <b>picture</b> and a few important <b>words</b>.','Posters'),
   BK(['title','picture','date','colours']),
   FP('A. Fill in.',[['memo','A big {{title}} at the top'],['framed-picture','A clear {{picture}}'],['spiral-calendar','The {{date}} and place'],['artist-palette','{{colours}} that are easy to read']],2),
   CH('B. Circle the better one.',[['A title',['Clean Our Park!','a title with 30 words'],0],['Words',['big and clear','tiny and curly'],0],['Colours',['black on yellow','yellow on white'],0]]),
   DR('Draw a tiny poster: a title and a picture',130)),
  pg('Making a Poster Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about poster design.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Hassan says: "More words make a better poster."',1],['Noor says: "Light grey on white is hard to read."',0],['Ali says: "Any picture online is free to use."',1],['Maira says: "A poster for little children needs big pictures."',0]],YN),
   WR('B. Rayan\'s poster says: "the school sports day is going to be held on the playground next week so please come along and bring water". Rewrite it as a short title and slogan.',['Title: ______________________','Slogan: ______________________']),
   WP('C. Work it out.',['4 classes each make 5 posters. That is {{20}} posters.','Printing costs Rs 15 a page. Rs 90 prints {{6}} posters.']),
   WR('D. Which is better for a road safety poster, red words on green or white words on dark blue? Why?',[L])),
  pg('Topic Test: Making a Poster (1)','A grown-up reads the instructions and marks the test out of 22.','Check the parts of a poster and contrast.',
   SC(22,11,18),
   MA('1. Match the word to its meaning. (6 marks)',['title','picture','details','slogan','empty space','contrast'],['says what the poster is about','shows the message','date, time and place','a short line people remember','stops it looking crowded','how different two colours are']),
   CH('2. Easy or hard to read? Circle. (6 marks)',[['red on pink',1],['black on yellow',0],['pale yellow on white',1],['white on dark green',0],['light grey on white',1],['dark blue on cream',0]],['easy to read','hard to read'])),
  pg('Topic Test: Making a Poster (2)','Add up your marks from both pages.','Check tools, steps and planning.',
   CH('3. True or false? Circle. (4 marks)',[['A title should be big and bold.',0],['We should use seven different fonts.',1],['Undo takes back the last change.',0],['We can use any photo of a classmate without asking.',1]],TF),
   WP('4. Work it out. (3 marks)',['6 posters cost Rs 20 each. Total: Rs {{120}}.','A page is 21 cm wide with 2 cm margins on each side. {{17}} cm is left.','25 posters needed, 9 made. {{16}} more to make.']),
   WR('5. Plan a poster for Clean Water Day. (3 marks)',['Title: ______________________','Slogan: ______________________','Picture: ______________________']),
   HOW),
  pg('Word Mat: Making a Poster','Keep this mat next to the computer. Read the words together.','Know words for making a poster.',
   CN(['framed-picture','artist-palette'],'<b>purpose</b>: why we make it · <b>audience</b>: who reads it · <b>title</b> · <b>picture</b> · <b>details</b>: date, time, place · <b>slogan</b>: a short line to remember · <b>contrast</b>: how different two colours are','Poster words'),
   CN(['laptop','computer-mouse'],'<b>text box</b> · <b>insert picture</b> · <b>shapes</b> · <b>font size</b> · <b>align centre</b> · <b>undo</b> · <b>save</b> · <b>print</b>','Computer tools'),
   CN(['check-mark-button','memo'],'Big title? · One clear picture? · Date, time and place? · Short slogan? · Easy-to-read colours? · Some empty space? · Spelling checked?','Poster checklist'),
   CY('Steps to a poster',[['thinking-face','plan'],['pencil','sketch'],['laptop','make'],['magnifying-glass-tilted-left','check'],['printer','print']]),
   BK(['purpose','audience','title','slogan','details','font','contrast','text box','sketch','print']))]);
});

/* D120: Grade 3 ICT topics 13 to 15 (Coding with loops and conditions; Online research and checking sources; Cyberbullying and kindness).
   Old pages topped up (g3-computer p51 to p80); new Warm-up, Challenge, Topic Test and Word Mat pages appended at the end. */
DEPTH.push(({addPages})=>{const S='g3-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now and one thing to practise.',['I can ______________________________.','I will practise ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const TBL=rows=>NO('<table style="border-collapse:collapse;margin:2px auto">'+rows.map((r,i)=>'<tr>'+r.split('|').map((c,j)=>`<td style="border:1.5px solid #555;padding:2px 12px;text-align:center;${i===0||j===0?'background:#E8F3EC;font-weight:700':''}">${c}</td>`).join('')+'</tr>').join('')+'</table>');
 const LC=['loop','condition'];

 /* ---- Topic 13: Coding with loops and conditions ---- */
 mo(51,'Algorithms and Sequences',
  F('B. Put the steps for making a cup of tea in order. Write 1 to 5.',['Pour the tea into a cup. {{4}}','Boil the water. {{1}}','Add milk and drink it. {{5}}','Put the tea leaves in the pot. {{2}}','Pour the hot water into the pot. {{3}}'],1),
  WR('C. Write an algorithm with 4 clear steps for washing your hands.',['1. ______________________________','2. ______________________________','3. ______________________________','4. ______________________________']));
 mo(52,'What Is a Loop?',
  WR('B. Write each one as a loop.',['turn, turn, turn, turn = ______________________','hop, hop, hop, hop, hop, hop = ______________________','clap, stamp, clap, stamp, clap, stamp = repeat ____ times: ______________']),
  CH('C. A repeat loop or a forever loop? Circle.',[['A fan that spins until you switch it off',1],['Knock on the door 3 times',0],['A clock that keeps ticking',1],['Jump 10 times',0]],['repeat loop','forever loop']));
 mo(53,'Loops in Real Life',
  CN(['repeat-button','spiral-calendar','mantelpiece-clock'],'Loops are all around us. The days of the week repeat every 7 days. A clock hand goes round and round. A song chorus is sung again and again. Spotting repeats helps us write shorter code.','Repeats everywhere'),
  WP('B. Work it out.',['A bird flaps its wings 5 times a second. In 4 seconds it flaps {{20}} times.','A chorus has 4 lines and is sung 3 times. That is {{12}} lines.','Ali skips 10 times, then does it 6 times over. That is {{60}} skips.']));
 mo(54,'Draw with Loops',
  CN(['triangular-ruler','repeat-button'],'The turns in a whole shape always add up to <b>360 degrees</b>. So each turn = 360 ÷ the number of sides. Square: 360 ÷ 4 = 90. Triangle: 360 ÷ 3 = 120.','The turn rule'),
  CH('B. Which shape does the code draw? Circle.',[['repeat 4 times: move 10, turn 90',['square','triangle'],0],['repeat 3 times: move 10, turn 120',['hexagon','triangle'],1],['repeat 6 times: move 10, turn 60',['hexagon','square'],0],['repeat 8 times: move 10, turn 45',['pentagon','octagon'],1]]),
  DR('Draw the path: repeat 4 times: move 2 squares, turn right',110));
 mo(55,'What Is a Condition?',
  CH('B. Is it a condition? Circle yes or no.',[['If it is sunny, then wear a cap.',0],['Move 10 steps.',1],['If the cat touches the ball, then say Got it!',0],['Repeat 4 times: jump.',1]],YN),
  WR('C. Finish each condition.',['If I am thirsty, then ______________________________','If the bus is late, then ______________, else ______________']));
 mo(56,'If Then Else',
  CN(['vertical-traffic-light','right-arrow'],'<b>if</b> asks a yes or no question. <b>then</b> says what to do when the answer is yes. <b>else</b> says what to do when the answer is no. Only one of them happens each time.','if ... then ... else'),
  F('B. Write then or else.',['If it is raining, {{then}} take an umbrella, {{else}} wear a cap.','If the answer is right, {{then}} add a point, {{else}} try again.'],1),
  CH('C. Code: if score > 10, then say You win!, else say Keep going. What does the sprite say?',[['score = 12',['You win!','Keep going'],0],['score = 7',['You win!','Keep going'],1],['score = 10',['You win!','Keep going'],1]]));
 mo(57,'Loops or Conditions?',
  CN(['repeat-button','thinking-face'],'A <b>loop</b> does the same thing again and again. Look for the words <b>repeat</b>, <b>forever</b> and <b>until</b>. A <b>condition</b> makes a choice. Look for the words <b>if</b>, <b>then</b> and <b>else</b>.','How to tell'),
  SO('B. Sort these too.',LC,['forever: move 5','if the door is locked, then knock','repeat 3 times: clap','if it is 1 pm, then eat lunch'],[0,1,0,1]));
 mo(58,'Run the Code',
  NO('Code 2: lives = 3. Repeat 3 times: take away 1 from lives. If lives = 0, then say Game over, else say Play on.'),
  TBL(['Loop turn|lives','start|3','after 1|2','after 2|______','after 3|______']),
  F('B. Trace code 2.',['The loop runs {{3}} times.','After the loop, lives = {{0}}.','The sprite says {{Game over}}.','If the loop ran 2 times, the sprite would say {{Play on}}.'],1));
 mo(59,'Debug It!',
  F('B. Fix the bug.',['Triangle: repeat 4 times: turn 120. It should be repeat {{3}} times.'],1),
  CY('C. Debugging steps',[['eyes','run it and watch'],['magnifying-glass-tilted-left','find where it goes wrong'],['hammer','fix one thing'],['repeat-button','test again']]));
 mo(60,'Design a Game',
  CN(['joystick','light-bulb'],'Good games have a <b>goal</b>, a <b>loop</b> that keeps the game running, <b>conditions</b> that check for points or crashes, and a <b>score</b> or a timer.','Parts of a game'),
  CH('B. Loop or condition? Circle.',[['forever: move the mouse',0],['if touching the mouse, then add 1 to score',1]],LC));
 addPages(S,'Coding with loops and conditions',[
  pg('Loops and Conditions Warm-up ★','Start here if this topic is new. Act out the code together.','Know what loops and conditions do.',
   CN(['repeat-button','vertical-traffic-light'],'A <b>loop</b> repeats steps: <b>repeat 3 times: clap</b>. A <b>condition</b> makes a choice: <b>if</b> the light is red, <b>then</b> stop.','Two big ideas'),
   BK(['repeat','if','then','order']),
   F('A. Use the words in the box.',['An algorithm is steps in the right {{order}}.','A loop says {{repeat}} 3 times.','A condition starts with {{if}}.','If it is cold, {{then}} wear a jumper.'],1),
   FP('B. How many times? Fill in.',[['clapping-hands','clap, clap, clap = repeat {{3}} times'],['running-shoe','step, step, step, step = repeat {{4}} times'],['bell','ring, ring = repeat {{2}} times'],['frog','hop, hop, hop, hop, hop = repeat {{5}} times']],2),
   CH('C. Circle the action.',[['If the light is red, then',['stop','go'],0],['If it is raining, then take an',['umbrella','ice cream'],0],['If you are tired, then',['rest','run'],0]])),
  pg('Loops and Conditions Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about loops and conditions.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Faris says: "repeat 4 times: move 10, turn 90 draws a triangle."',1],['Hiba says: "A forever loop never stops by itself."',0],['Danish says: "With if, then, else, both actions happen."',1],['Laiba says: "A loop makes code shorter."',0]],YN),
   NO('Code: coins = 0. Repeat 4 times: add 3 to coins. If coins > 10, then say Rich!, else say Collect more.'),
   F('B. Trace the code.',['After the loop, coins = {{12}}.','The sprite says {{Rich!}}','If it repeated 3 times, coins = {{9}} and the sprite says {{Collect more}}.'],1),
   WP('C. Work it out.',['A pentagon has 5 sides. Each turn is 360 ÷ 5 = {{72}} degrees.','A loop runs 6 times and moves 15 steps each time. The sprite moves {{90}} steps.']),
   WR('D. Write code for a sprite that walks forever and turns around if it touches the edge.',[L])),
  pg('Topic Test: Loops and Conditions (1)','A grown-up reads the instructions and marks the test out of 24.','Check loop and condition words.',
   SC(24,12,20),
   MA('1. Match the word to its meaning. (6 marks)',['algorithm','sequence','loop','forever','condition','bug'],['clear steps to do a job','steps in the right order','repeats instructions','repeats and never stops','a yes or no question that makes a choice','a mistake in code']),
   SO('2. Sort: loop or condition? (6 marks)',LC,['repeat 5 times: jump','if it is hot, then drink water','forever: spin','if the score is 3, then say Well done','repeat until the bell rings','if touching the wall, then turn'],[0,1,0,1,0,1])),
  pg('Topic Test: Loops and Conditions (2)','Add up your marks from both pages.','Check tracing, shapes and debugging.',
   CH('3. True or false? Circle. (4 marks)',[['A square needs repeat 4 times.',0],['A triangle turns 90 degrees each time.',1],['else happens when the answer is no.',0],['Debugging means adding more bugs.',1]],TF),
   F('4. Code: stars = 10. Repeat 2 times: take away 4 from stars. If stars < 5, then say Low, else say Lots. Trace it. (4 marks)',['The loop runs {{2}} times.','After turn 1, stars = {{6}}.','After the loop, stars = {{2}}.','The sprite says {{Low}}.'],1),
   WR('5. (a) Fix the bug: "Hexagon: repeat 5 times: move 10, turn 60." (b) Write one condition for a game. (2 marks each)',['(a) '+L,'(b) '+L]),
   HOW),
  pg('Word Mat: Loops and Conditions','Keep this mat next to the computer. Read the words together.','Know words for loops and conditions.',
   CN(['robot','memo'],'<b>algorithm</b>: clear steps to do a job · <b>sequence</b>: steps in order · <b>loop</b>: repeats steps · <b>forever</b>: never stops · <b>condition</b>: a yes or no question · <b>bug</b>: a mistake · <b>debug</b>: find and fix','Coding words'),
   CN(['repeat-button','triangular-ruler'],'Square: repeat 4, turn 90 · Triangle: repeat 3, turn 120 · Pentagon: repeat 5, turn 72 · Hexagon: repeat 6, turn 60 · turn = 360 ÷ sides','Shapes with loops'),
   CN(['vertical-traffic-light','thinking-face'],'<b>if</b> the question is true, <b>then</b> do this, <b>else</b> do that. Example: if touching the wall, then turn around, else keep walking.','if ... then ... else'),
   CY('Debugging steps',[['eyes','run'],['magnifying-glass-tilted-left','find'],['hammer','fix'],['repeat-button','test']]),
   BK(['algorithm','sequence','repeat','forever','until','if','then','else','sprite','debug']))]);

 /* ---- Topic 14: Online research and checking sources ---- */
 mo(61,'What Is Research?',
  CH('B. Circle the best place to find out.',[['how old dinosaur bones are',['a museum website','a game chat'],0],['what a word means',['a dictionary','a weather app'],0]]),
  BK(['information','search engine','books']),
  F('C. Use the words in the box.',['Research means looking for {{information}}.','A {{search engine}} finds web pages for us.','We can also do research in {{books}}.'],1));
 mo(62,'Keywords',
  WR('B. Write the keywords for each question.',['How fast can a cheetah run? ______________________','What do camels eat? ______________________','How many players are in a cricket team? ______________________']),
  CH('C. Which search will find better results? Circle.',[['To find the height of Minar-e-Pakistan',['Minar-e-Pakistan height','tall tower'],0],['To find what owls eat',['birds','owls food'],1],['To find the weather in Lahore today',['weather Lahore today','weather'],0]]));
 mo(63,'Reading Search Results',
  NO('<b>Search: Indus river dolphin food</b><br>① <u>Buy Dolphin Toys Now!</u> <b>Sponsored</b>. Soft toys for kids, half price.<br>② <u>Indus River Dolphin: a wildlife charity</u>. The Indus river dolphin is almost blind. It eats fish and prawns.<br>③ <u>Ocean dolphin facts</u>. Fun facts about dolphins in the sea.'),
  CH('B. Look at the results above. Circle.',[['Which result is an ad?',['①','②'],0],['Which result best answers the question?',['②','③'],0],['Result ③ is about',['ocean dolphins','Indus dolphins'],0],['What does the Indus river dolphin eat?',['fish and prawns','soft toys'],0]]));
 mo(64,'Can I Trust It?',
  BK(['Who','When','sell','two']),
  F('B. Fill in the questions a good researcher asks.',['{{Who}} wrote it?','{{When}} was it written?','Is it trying to {{sell}} me something?','Can I find the same fact on {{two}} other good websites?'],1));
 mo(65,'Fact Check',
  CN(['magnifying-glass-tilted-left','books','check-mark-button'],'A <b>fact</b> can be checked and proved true. An <b>opinion</b> is what someone thinks or feels. "Islamabad is the capital of Pakistan" is a fact. "Islamabad is the best city" is an opinion.','Fact or opinion?'),
  CH('B. Circle fact or opinion.',[['Mangoes grow on trees.',0],['Mangoes are the tastiest fruit.',1],['A week has seven days.',0],['Cricket is the most fun sport.',1],['The Sun is a star.',0]],['fact','opinion']));
 mo(66,'Real or Fake?',
  CH('B. Circle check it or seems OK.',[['NEWS!!! Cats can now fly, say scientists!',0],['A weather website says rain in Lahore tomorrow.',1],['You won a free phone! Click now!',0],['A museum website says dinosaurs lived long ago.',1]],['check it','seems OK']),
  WR('C. Ahmed sees a video of a car flying over Karachi. Write two things he should do.',[L,L]));
 mo(67,'Your Own Words',
  NO('Original: "Honeybees collect nectar from flowers. They carry it back to the hive and turn it into honey."'),
  WR('B. Write it in your own words.',[L,L]),
  WR('C. Write a source you could use for a project on bees.',['Book or website: ______________________________']));
 mo(68,'Research Steps',
  F('B. Number the steps of a research project. Write 1 to 5.',['Make short notes. {{4}}','Write your question. {{1}}','Check the source. {{3}}','Type good keywords. {{2}}','Write it in your own words. {{5}}'],1));
 mo(69,'Safe Searching',
  CN(['shield','raised-hand'],'Search with a <b>grown-up</b> nearby. Use a <b>child-safe</b> search engine. Never type your <b>name, address or school</b>. Do not click <b>pop-ups</b> or download things without asking. If something upsets you, close it and tell a grown-up.','Safe search rules'),
  CH('B. Safe or not safe? Circle.',[['Searching with a grown-up in the room',0],['Clicking a pop-up that says you won',1],['Typing your home address into a website',1],['Closing a scary page and telling a grown-up',0],['Downloading a game without asking',1]],['safe','not safe']));
 mo(70,'My Research Project',
  CN(['memo','check-mark-button'],'A good project has a clear <b>question</b>, facts from at least <b>two</b> trusted <b>sources</b>, notes in your <b>own words</b>, a picture and a list of sources.','Project checklist'),
  WR('B. Think about your project.',['The most helpful source was ______________ because ______________','One new fact I learned: ______________________________']));
 addPages(S,'Online research and checking sources',[
  pg('Online Research Warm-up ★','Start here if this topic is new. Search together with a grown-up.','Know the first steps of online research.',
   CN(['magnifying-glass-tilted-left','laptop'],'<b>Research</b> means finding out. A <b>search engine</b> finds web pages. We type <b>keywords</b>: the important words in our question.','Finding out'),
   BK(['keywords','search','grown-up','check']),
   F('A. Use the words in the box.',['We {{search}} to find out new things.','The important words are {{keywords}}.','Search with a {{grown-up}} nearby.','{{check}} facts on two websites.'],1),
   CH('B. Circle the keywords.',[['What do rabbits eat?',['rabbits food','what do'],0],['How tall is a giraffe?',['how is a','giraffe height'],1],['Where do penguins live?',['penguins home','where do'],0]]),
   FP('C. Fill in.',[['books','Books are good {{sources}}.'],['newspaper','A news website has {{news}}.'],['money-bag','An advert wants to {{sell}} things.'],['shield','Never type your {{address}}.']],2)),
  pg('Online Research Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about sources and facts.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Rehan says: "The first result is always the best."',1],['Anum says: "Ads can be at the top of the results."',0],['Junaid says: "If one website says it, it must be true."',1],['Sobia says: "I should list my sources."',0]],YN),
   WR('B. Website A says the Indus is about 3,180 km long. Website B says about 3,200 km. Website C says 30 km. Which one is wrong? How can you tell?',[L,L]),
   WP('C. Work it out.',['Sana read 3 websites for each of 4 questions. She read {{12}} websites.','A search found 20 results. 4 were ads. {{16}} were not ads.','Each website took 5 minutes to read. 12 websites took {{60}} minutes.']),
   WR('D. Turn this question into keywords: "How many teeth does a crocodile have?"',[L])),
  pg('Topic Test: Online Research (1)','A grown-up reads the instructions and marks the test out of 24.','Check research words and trusted sources.',
   SC(24,12,20),
   MA('1. Match the word to its meaning. (6 marks)',['research','search engine','keywords','snippet','source','advert'],['looking for information','a website that finds web pages','the important words in a question','a short summary in the results','where we found a fact','a paid result marked Sponsored']),
   CH('2. Trust it or check it carefully? Circle. (6 marks)',[['a museum website',0],['a comment with no name',1],['an online encyclopedia for children',0],['a pop-up that says you won a prize',1],['a well-known news service',0],['a page full of spelling mistakes and no author',1]],['trust','check carefully'])),
  pg('Topic Test: Online Research (2)','Add up your marks from both pages.','Check facts, steps and keywords.',
   CH('3. Fact or opinion? Circle. (4 marks)',[['Water boils at 100 degrees Celsius.',0],['Blue is the best colour.',1],['K2 is in Pakistan.',0],['Maths is boring.',1]],['fact','opinion']),
   F('4. Number the research steps 1 to 5. (5 marks)',['Check the source. {{3}}','Write your question. {{1}}','Write it in your own words. {{5}}','Type keywords. {{2}}','Make notes. {{4}}'],1),
   WR('5. Write the keywords. (3 marks)',['How long do elephants live? ______________','What is the capital of Japan? ______________','How hot is the Sun? ______________']),
   HOW),
  pg('Word Mat: Online Research','Keep this mat next to the computer. Read the words together.','Know words for online research.',
   CN(['magnifying-glass-tilted-left','laptop'],'<b>research</b>: looking for information · <b>search engine</b>: finds web pages · <b>keywords</b>: important words · <b>result</b> · <b>snippet</b>: short summary · <b>link</b> · <b>advert</b> or <b>sponsored</b>: someone paid for it','Search words'),
   CN(['bust-in-silhouette','spiral-calendar','books'],'Who wrote it? · When was it written? · Is it selling something? · Do two other good sources agree?','Can I trust it?'),
   CN(['check-mark-button','thinking-face'],'<b>fact</b>: can be checked and proved · <b>opinion</b>: what someone thinks · <b>fake</b>: made up to trick people · <b>source</b>: where a fact came from · <b>own words</b>: not copied','Checking words'),
   CY('Research steps',[['red-question-mark','question'],['keyboard','keywords'],['magnifying-glass-tilted-left','check'],['memo','notes'],['writing-hand','own words']]),
   BK(['research','search','keywords','result','link','advert','source','fact','opinion','fake']))]);

 /* ---- Topic 15: Cyberbullying and kindness ---- */
 mo(71,'What Is Cyberbullying?',
  CH('B. Is it cyberbullying? Circle yes or no.',[['Someone sends mean messages to a child every day.',0],['A friend says sorry for a mistake.',1],['A group posts lies about a classmate.',0],['Two friends play a game and one wins.',1]],YN),
  F('C. Fill in.',['Cyberbullying happens {{online}}.','Bullying is unkind on purpose, again and {{again}}.'],1));
 mo(72,'Kind or Unkind?',
  CN(['thumbs-up','red-heart'],'<b>Kind</b> online actions help people feel happy and safe: saying well done, welcoming new players, asking before sharing photos and saying sorry. <b>Unkind</b> actions hurt: name-calling, leaving people out, sharing secrets and spreading lies.','Kind and unkind'),
  WR('B. Turn the unkind message into a kind one.',['Unkind: "Your drawing is rubbish." Kind: ______________________','Unkind: "You can\'t play with us." Kind: ______________________']));
 mo(73,'How Does It Feel?',
  BK(['sad','scared','lonely','happy']),
  FP('B. Name the feeling.',[['crying-face','Mean messages can make you feel {{sad}}.'],['fearful-face','A threat can make you feel {{scared}}.'],['pensive-face','Being left out can make you feel {{lonely}}.'],['smiling-face-with-smiling-eyes','A kind message makes you feel {{happy}}.']],2));
 mo(74,'Stop, Block, Tell',
  CH('B. Circle the right thing to do.',[['You get a mean message.',['do not reply','send a mean one back'],0],['The mean messages keep coming.',['give them your address','block the sender'],1],['You feel upset.',['tell a trusted grown-up','keep it a secret'],0]]));
 mo(75,'Be an Upstander',
  CH('B. Bystander or upstander? Circle.',[['Mina reads a mean comment and scrolls on.',0],['Bilal tells a teacher about a mean group chat.',1],['Zara sends a kind message to the child who was teased.',1],['Omar laughs at the photo and says nothing.',0]],['bystander','upstander']));
 mo(76,'THINK Before You Post',
  CH('B. Use THINK. Should you post it? Circle yes or no.',[['"Well done on your science project!"',0],['"Look at this silly photo of Sara, ha ha."',1],['"Our class trip is on Friday. Bring a hat."',0],['"Nobody likes you."',1]],YN),
  WR('C. Write a post that passes all five THINK questions.',[L]));
 mo(77,'Kind Words Online',
  CN(['speech-balloon','red-heart'],'please · thank you · well done · welcome · sorry · get well soon · great idea · can I help?','Kind words to use often'),
  WR('B. Write a kind reply.',['Your friend: "I lost the match today." You: ______________________','A new player: "Hi, I\'m new here." You: ______________________','Your cousin: "I got a gold star!" You: ______________________']));
 mo(78,'What Would You Do?',
  WR('B. Someone makes a fake account with your friend\'s name and posts silly things. What should you do?',[L,L]),
  BK(['tell','block']),
  F('C. Fill in.',['If I am bullied online, I {{tell}} a trusted grown-up.','I can {{block}} someone who is unkind.'],1));
 mo(79,'Kindness Maths',
  WP('B. More problems.',['A kindness chart has 4 rows with 6 stars in each row. That is {{24}} stars.','Amna made 18 thank-you cards. She gave 9 at school. She gave {{9}} at home.','6 groups each write 5 kind notes. That is {{30}} notes.']));
 mo(80,'My Kindness Pledge',
  CN(['handshake','red-heart'],'A <b>pledge</b> is a promise. Keep your pledge next to the computer and read it before you go online.','A promise'),
  CH('B. Does it belong in a kindness pledge? Circle yes or no.',[['I will think before I post.',0],['I will share my password.',1],['I will stand up for others.',0],['I will tell a grown-up if I see bullying.',0]],YN));
 addPages(S,'Cyberbullying and kindness',[
  pg('Cyberbullying and Kindness Warm-up ★','Start here if this topic is new. Talk about kind and unkind words.','Know what to do about unkind messages.',
   CN(['mobile-phone','red-heart'],'<b>Cyberbullying</b> is being unkind to someone online, on purpose, again and again. If it happens: <b>stop</b>, <b>block</b> and <b>tell</b> a grown-up.','Be kind online'),
   BK(['kind','block','tell','sorry']),
   F('A. Use the words in the box.',['Be {{kind}} online.','{{block}} someone who is mean.','{{tell}} a grown-up you trust.','Say {{sorry}} if you upset someone.'],1),
   CH('B. Circle kind or unkind.',[['"Great goal!"',0],['"You are so slow."',1],['"Go away, loser."',1]],['kind','unkind']),
   FP('C. Fill in.',[['stop-sign','{{Stop}}: do not reply.'],['prohibited','{{Block}} the bully.'],['speaking-head','{{Tell}} a grown-up.'],['red-heart','Be an {{upstander}}.']],2)),
  pg('Cyberbullying and Kindness Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about kind and safe choices online.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Kamran says: "It is only a joke if everyone laughs, even the person it is about."',0],['Saima says: "I should send a mean reply to a bully."',1],['Fahad says: "Liking a mean post helps the bully."',0],['Noor says: "Words online cannot hurt."',1]],YN),
   WR('B. In a group chat, 3 children keep posting jokes about Hamid\'s glasses. Hamid stops replying. What could an upstander do? Write two ideas.',[L,L]),
   WP('C. Work it out.',['A mean post was shared by 5 children. Each showed it to 4 more. That is {{20}} more children.','A class of 30 signed a pledge. 6 were away and signed later. {{24}} signed on the first day.']),
   WR('D. Why should you save mean messages before blocking?',[L])),
  pg('Topic Test: Cyberbullying and Kindness (1)','A grown-up reads the instructions and marks the test out of 24.','Check cyberbullying words and kind actions.',
   SC(24,12,20),
   MA('1. Match the word to its meaning. (6 marks)',['cyberbullying','bystander','upstander','block','pledge','trusted adult'],['being unkind online again and again','sees bullying and does nothing','does something kind to help','stop someone sending you messages','a promise','a grown-up who helps you']),
   CH('2. Kind or unkind? Circle. (6 marks)',[['welcoming a new player',0],['calling someone names',1],['sharing a photo without asking',1],['saying sorry',0],['leaving someone out on purpose',1],['cheering up a sad friend',0]],['kind','unkind'])),
  pg('Topic Test: Cyberbullying and Kindness (2)','Add up your marks from both pages.','Check what to do and THINK.',
   CH('3. True or false? Circle. (4 marks)',[['We should reply to bullies with mean words.',1],['We should tell a trusted grown-up.',0],['There is a real person behind every screen.',0],['Cyberbullying only happens at school.',1]],TF),
   BK(['True','Helpful','Inspiring','Necessary','Kind']),
   F('4. What does THINK stand for? (5 marks)',['T: {{True}}','H: {{Helpful}}','I: {{Inspiring}}','N: {{Necessary}}','K: {{Kind}}'],1),
   WR('5. Write the 3 steps if someone is mean to you online. (3 marks)',['1. ______________ 2. ______________ 3. ______________']),
   HOW),
  pg('Word Mat: Cyberbullying and Kindness','Keep this mat next to the computer. Read the words together.','Know words for staying kind and safe online.',
   CN(['mobile-phone','pensive-face'],'<b>cyberbullying</b>: unkind online, again and again · <b>bystander</b>: sees it, does nothing · <b>upstander</b>: does something kind to help · <b>block</b>: stop messages · <b>report</b>: tell the website · <b>pledge</b>: a promise','Words to know'),
   CN(['thinking-face','check-mark-button'],'Is it <b>T</b>rue? <b>H</b>elpful? <b>I</b>nspiring? <b>N</b>ecessary? <b>K</b>ind? If not, do not post it.','THINK before you post'),
   CN(['red-heart','thumbs-up'],'well done · welcome · thank you · sorry · get well soon · great idea · can I help?','Kind words'),
   CY('If someone is mean online',[['stop-sign','stop'],['camera-with-flash','save'],['prohibited','block'],['speaking-head','tell']]),
   BK(['kind','unkind','online','bully','upstander','block','save','tell','THINK','pledge']))]);
});

/* D129: Grade 3 AI topics 1 to 4 (How AI sees, hears and talks; Good prompts and checking answers; AI, fairness and being responsible; How chatbots work).
   Old pages p1 to p40 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g3-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now and one thing to practise.',['I can ______________________________.','I will practise ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const SNS=['camera','microphone','other sensor'],CF=['check it','fine as it is'],FU=['fair','unfair'],RN=['responsible','not responsible'];

 /* ---- Topic 1: How AI sees, hears and talks ---- */
 mo(1,'Sensing the World',
  CH('B. Which sensor does the machine use? Circle.',[['a phone that unlocks when it sees your face',0],['a speaker that wakes when you say its name',1],['an air conditioner that switches on when the room is hot',2]],SNS),
  WR('C. Name one machine at home that senses something. What does it sense?',[L]));
 mo(2,'Seeing With AI',
  CN(['framed-picture','magnifying-glass-tilted-left'],'To a computer, a photo is a grid of numbers, one for each <b>pixel</b>. AI was trained on many labelled photos, so it learned the <b>patterns</b> that go with a cat (pointy ears, whiskers) or a stop sign (red, eight sides).','How AI sees'),
  CH('B. True or false? Circle.',[['AI sees a photo as numbers.',0],['AI understands a photo the way you do.',1],['A blurry photo is harder for AI to read.',0],['AI learned patterns from labelled photos.',0]],TF),
  WR('C. Write one pattern AI could use to spot a cricket ball.',[L]));
 mo(3,'Hearing and Talking',
  CN(['microphone','speech-balloon','loudspeaker'],'A voice helper works in four steps. The <b>microphone</b> records sound. <b>Speech recognition</b> turns the sound into words. The AI works out an <b>answer</b>. A computer voice says it through the <b>speaker</b>.','From sound to answer'),
  CY('B. How a voice helper answers',[['microphone','records sound'],['memo','turns it into words'],['brain','works out an answer'],['loudspeaker','speaks the answer']]));
 mo(4,'Real or Made by AI?',
  CH('B. Real or maybe AI-made? Circle.',[['a photo of your class on sports day, taken by your teacher',0],['a video of a goat flying a plane',1],['a picture of a man with six fingers on one hand',1],['a shop sign where the letters are jumbled nonsense',1]],['real','maybe AI-made']),
  WR('C. A friend sends you a video of a lion in a Lahore bazaar. What will you do?',[L,L]));
 mo(5,'Design a Helper',
  CY('B. Plan your helper',[['thinking-face','problem'],['camera','sensors (input)'],['brain','what it works out'],['loudspeaker','output']]),
  WR('C. What problem does your helper solve? Who will use it?',[L]),
  WR('D. How will you keep it safe and fair?',[L]));
 mo(6,'Pixels Up Close',
  CN(['framed-picture','input-numbers'],'Each pixel has a number for its colour. A photo 100 pixels wide and 100 pixels tall has 100 × 100 = <b>10,000</b> pixels. More pixels show more detail, so the picture looks <b>sharp</b>. Few pixels look <b>blocky</b>.','Counting pixels'),
  WP('B. Count the pixels.',['A tiny picture is 4 pixels wide and 3 pixels tall. It has {{12}} pixels.','A picture is 10 pixels wide and 10 pixels tall. It has {{100}} pixels.','A grid has 8 rows of 5 pixels. That is {{40}} pixels.','A picture has 60 pixels. 25 are blue. {{35}} are not blue.']),
  WR('C. Why do you think phone cameras have millions of pixels?',[L]));
 mo(7,'Pixel Art',
  CN(['artist-palette','input-numbers'],'Computers store pixel art as <b>codes</b>. Code: 0 = white, 1 = black. The row <b>0 1 1 0</b> means white, black, black, white. Read each row from left to right.','Colour by code'),
  F('B. Read the code. Write the colours (W = white, B = black).',['1 0 1 0 → {{B W B W}}','0 0 1 1 → {{W W B B}}','1 1 1 0 → {{B B B W}}'],1),
  WR('C. Write the code for one row of your pixel picture.',[L]));
 mo(8,'Speech to Text',
  CN(['microphone','memo'],'<b>Speech to text</b> turns spoken words into written words. It helps people type without a keyboard, makes subtitles for videos, and helps people who cannot hear well read what is said.','Speech to text'),
  CH('B. AI typed what Hamza said. Did it get it right? Circle.',[['Hamza: "Please bring two pens." AI: "Please bring to pens."',1],['Hamza: "It is hot today." AI: "It is hot today."',0],['Hamza: "I ate an apple." AI: "I eight an apple."',1],['Hamza: "Our class went to the zoo." AI: "Our class went to the zoo."',0]],['right','wrong']),
  WR('C. Fix the AI mistakes above.',['to → ______________','eight → ______________']));
 mo(9,'Sensors Everywhere',
  CN(['automobile','mobile-phone','house'],'Sensors are all around us. A phone screen senses <b>touch</b>. A street light senses <b>dark</b>. A car senses <b>distance</b>. A smart watch senses <b>steps</b>. The sensor gives the <b>input</b> and the machine decides what to do.','Sensors all around'),
  CP('B. What does the sensor notice? Circle.',[['mobile-phone','the screen knows where you tap',0],['light-bulb','a garden light turns on at night',1],['automobile','a car beeps when it is close to a wall',2],['thermometer','a fridge keeps food cold',3]],['touch','light','distance','heat']));
 mo(10,'Think Like a Scientist',
  CN(['scientist','magnifying-glass-tilted-left'],'Scientists <b>test</b> ideas. Question: does a voice helper understand better in a quiet room? Plan: ask the same 10 questions in a quiet room and a noisy room. Count how many it gets right. Make it a <b>fair test</b>: only change one thing.','A fair test'),
  NO('Results: quiet room 9 out of 10 right, noisy room 5 out of 10 right.'),
  WP('B. Use the results.',['In the quiet room it got {{1}} wrong.','In the noisy room it got {{5}} wrong.','It got {{4}} more right in the quiet room.']));
 addPages(S,'How AI sees, hears and talks',[
  pg('Seeing and Hearing Warm-up ★','Start here if this topic is new. Find sensors at home together.','Know that machines use sensors to see and hear.',
   CN(['camera','microphone','robot'],'Machines use <b>sensors</b>. A <b>camera</b> helps AI see. A <b>microphone</b> helps AI hear. A <b>speaker</b> lets AI talk.','Sensors'),
   FP('A. Fill in.',[['camera','A {{camera}} helps AI see.'],['microphone','A {{microphone}} helps AI hear.'],['loudspeaker','A {{speaker}} lets AI talk.'],['framed-picture','A photo is made of {{pixels}}.']],2),
   BK(['see','hear','check']),
   F('B. Use the words in the box.',['A camera lets AI {{see}}.','A microphone lets AI {{hear}}.','If a video looks strange, {{check}} it.'],1),
   DR('C. Draw a machine with a camera.',90)),
  pg('Seeing and Hearing Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about pixels, sensors and AI-made pictures.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Ayan says: "AI sees a photo the same way I do."',1],['Mehr says: "A photo 10 pixels wide and 5 tall has 50 pixels."',0],['Daniyal says: "If a video looks real, it must be real."',1],['Rida says: "A noisy room can make a voice helper get words wrong."',0],['Usman says: "A car parking sensor uses a microphone."',1]],YN),
   WP('B. Work it out.',['A picture is 20 pixels wide and 10 pixels tall. It has {{200}} pixels.','A voice helper got 18 out of 20 questions right. It got {{2}} wrong.','A camera takes 30 photos every second. In 4 seconds it takes {{120}} photos.']),
   WR('C. Plan a fair test: does a face unlock work as well in the dark? What will you keep the same?',[L,L])),
  pg('Topic Test: Seeing and Hearing (1)','A grown-up reads the instructions and marks the test out of 24.','Check sensors, pixels and voice helpers.',
   SC(24,12,20),
   MA('1. Match. Write the letter in the box. (5 marks)',['camera','microphone','speaker','pixel','sensor'],['lets AI see','lets AI hear','lets AI talk back','a tiny square of colour','a part that notices the world']),
   BK(SNS),
   F('2. Which sensor does it use? Write it. (4 marks)',['face unlock: {{camera}}','voice helper: {{microphone}}','parking beeper: {{other sensor}}','night light: {{other sensor}}'],2),
   WP('3. Solve. (3 marks)',['A picture is 6 pixels wide and 4 tall. It has {{24}} pixels.','A picture is 10 by 10 pixels. It has {{100}} pixels.','20 photos were checked. 7 were AI-made. {{13}} were real.'])),
  pg('Topic Test: Seeing and Hearing (2)','Add up your marks from both pages.','Check how voice helpers work and AI-made pictures.',
   F('4. Number the steps of a voice helper 1 to 4. (4 marks)',['It speaks the answer. {{4}}','The microphone records you. {{1}}','It works out an answer. {{3}}','It turns sound into words. {{2}}'],1),
   CH('5. True or false? Circle. (4 marks)',[['AI sees a photo as numbers.',0],['AI-made videos are always easy to spot.',1],['Noise can confuse a voice helper.',0],['More pixels show more detail.',0]],TF),
   WR('6. You see a strange video of a cow flying. Write two things you will do. (4 marks)',[L,L]),
   HOW),
  pg('Word Mat: How AI Sees, Hears and Talks','Keep this mat on your desk. Read the words together.','Know the words for how AI senses the world.',
   CN(['camera','microphone','loudspeaker'],'<b>sensor</b>: a part that notices the world · <b>camera</b>: input for seeing · <b>microphone</b>: input for hearing · <b>speaker</b>: output for talking · <b>input</b>: what goes in · <b>output</b>: what comes out','Words'),
   CN(['framed-picture','input-numbers'],'A <b>pixel</b> is a tiny square of one colour. 10 pixels wide × 10 pixels tall = 100 pixels. More pixels, more detail.','Pixels'),
   CY('How a voice helper answers',[['microphone','record'],['memo','words'],['brain','answer'],['loudspeaker','speak']]),
   CN(['warning','magnifying-glass-tilted-left'],'strange hands · jumbled writing · things that could not happen. Check before you share.','AI-made clues'),
   BK(['sensor','camera','microphone','speaker','pixel','pattern','input','output','speech to text','AI-made']))]);

 /* ---- Topic 2: Good prompts and checking answers ---- */
 mo(11,'What Is a Prompt?',
  CH('B. Is it a prompt? Circle yes or no.',[['"Explain how rain forms, for a Grade 3 child."',0],['Switching the computer off',1],['"Give me 3 facts about the Indus River."',0],['"Make a 5-question quiz on planets."',0]],YN),
  WR('C. Write a prompt to learn about camels. Say who it is for and how long.',[L,L]));
 mo(12,'Better Prompts',
  CH('B. Circle the better prompt.',[['',['Food.','List 5 healthy lunch ideas for a school tiffin.'],1],['',['Explain what a volcano is in 4 short sentences.','Volcano.'],0],['',['Write a poem.','Write an 8-line poem about the monsoon for children.'],1]]),
  WR('C. Make this prompt better: "Tell me about space." What did you add?',[L,L]));
 mo(13,'Fact or Made Up?',
  CN(['robot','red-exclamation-mark'],'AI can sometimes make up facts that <b>sound true</b> but are wrong. Facts (dates, numbers, names, places) must be <b>checked</b>. Ideas (stories, games, poems) are fine as they are, because they are not meant to be facts.','Check facts, enjoy ideas'),
  CH('B. Check it or fine as it is? Circle.',[['AI says K2 is the tallest mountain in Pakistan.',0],['AI gives you a name for your pet goldfish.',1],['AI says how many bones a person has.',0],['AI writes a funny rhyme about a cat.',1]],CF),
  WR('C. Write one fact you would check, and where.',[L]));
 mo(14,'How to Check',
  CN(['books','woman-teacher','magnifying-glass-tilted-left'],'Use <b>two</b> trusted sources. If the AI answer and a textbook say the same thing, it is more likely to be true. If they are different, trust the textbook and ask a teacher.','Check with two sources'),
  CH('B. AI said these. Right or wrong? Circle.',[['Water boils at 100 degrees Celsius.',0],['The Sun is a planet.',1],['A spider has 8 legs.',0],['Karachi is the capital of Pakistan.',1],['Plants need sunlight to make food.',0]],['right','wrong']),
  WR('C. Fix the wrong facts above.',[L,L]));
 mo(15,'Improve the Prompt',
  CN(['writing-hand','sparkles'],'To improve a prompt, add: <b>what</b> you want (a list, a story, a quiz), <b>who</b> it is for, the <b>topic</b>, and <b>how long</b>. Example: "Make a quiz." becomes "Make a 5-question quiz on the water cycle for Grade 3, with answers."','How to improve'),
  CH('B. What is missing from the prompt? Circle.',[['"Write a story for a 9-year-old."',['topic','who it is for'],0],['"Make 10 questions about fractions."',['who it is for','what you want'],0],['"Something about Lahore, 5 lines."',['what you want','how long'],0],['"A poem about the moon."',['who it is for','topic'],0]]),
  WR('C. Improve this prompt: "Help me with maths."',[L,L]));
 mo(16,'Parts of a Good Prompt',
  CN(['speech-balloon','puzzle-piece'],'Look at this prompt: "<b>Write</b> a <b>6-line</b> poem about <b>the monsoon</b> for <b>Grade 3 children</b>." What: a poem. How long: 6 lines. Topic: the monsoon. Who: Grade 3 children.','Spot the parts'),
  NO('Prompt: "Make a quiz with 5 questions about the planets for my class of 8-year-olds."'),
  F('B. Find the parts in the prompt above.',['What: {{a quiz}}','How long: {{5 questions}}','Topic: {{the planets}}','Who: {{8-year-olds}}'],2),
  WR('C. Write your own prompt with all four parts.',[L,L]));
 mo(17,'Fix the Prompt',
  CN(['hammer','speech-balloon'],'When a prompt is missing a part, the AI has to <b>guess</b>. "Write a poem." could be about anything, any length, for anyone. Adding parts stops the guessing.','Stop the guessing'),
  CH('B. What is missing? Circle.',[['"Explain fractions."',['who it is for','topic'],0],['"Make a list for Grade 3."',['topic','who it is for'],0],['"Tell me about tigers."',['how long','topic'],0]]),
  WR('C. Fix each prompt.',['"Write a poem." → ____________________________________','"Explain it." → ______________________________________','"Draw a picture." → __________________________________']));

 mo(18,'Follow-up Questions',
  CN(['speech-balloon','repeat-button'],'A chat can go on. If the answer is too hard, ask it to be <b>simpler</b>. If you want to see it in action, ask for an <b>example</b>. If you are curious, ask <b>why</b> or ask for <b>more</b>.','Keep asking'),
  CH('B. Which follow-up would you use? Circle.',[['The answer used hard words.',['Say it in simpler words.','Tell me more.'],0],['You do not see how it works in real life.',['Give me an example.','Make it shorter.'],0],['The answer was too long.',['Make it shorter.','Give me an example.'],0],['You want to know the reason.',['Tell me why.','Use simpler words.'],0]]));

 mo(19,'Sources',
  CN(['books','newspaper','mobile-phone'],'A <b>source</b> is where information comes from. Trusted sources are written by people who know the topic and check their work: <b>textbooks</b>, <b>encyclopedias</b>, <b>teachers</b>, and official websites. A forwarded message or a random comment may not be true.','What is a source?'),
  CH('B. Trusted or not sure? Circle.',[['a dictionary',0],['a post that says "share this or bad luck"',1],['the Pakistan weather office website',0],['a video by someone you do not know saying the Moon is made of cheese',1]],['trusted','not sure']));

 mo(20,'Prompt Challenge',
  CN(['trophy','speech-balloon'],'Challenge: each prompt must have <b>what</b>, <b>who</b>, <b>topic</b> and <b>how long</b>. Then plan how you will <b>check</b> the answer.','The rules'),
  CH('B. Score these prompts. How many of the 4 parts do they have? Circle.',[['"Write a story."',['1','4'],0],['"Write a 10-line story about a lost kite for 8-year-olds."',['2','4'],1],['"Make a list of fruits for children."',['3','4'],0]]),
  WR('C. Rewrite the first prompt above so it has all 4 parts.',[L,L]),
  WR('D. How will you check the answer to "A quiz on planets"?',[L]));

 addPages(S,'Good prompts and checking answers',[
  pg('Prompts Warm-up ★','Start here if this topic is new. Try asking clear questions together.','Know what a prompt is and why we check answers.',
   CN(['speech-balloon','check-mark-button'],'A <b>prompt</b> is what you ask AI. A <b>clear</b> prompt gets a better answer. Always <b>check</b> facts in a book.','Prompts'),
   CH('A. Circle the clearer prompt.',[['',['Cats.','Tell me 3 facts about cats.'],1],['',['Write a short poem about rain.','Poem.'],0],['',['Maths.','Give me 5 easy adding sums.'],1]]),
   BK(['prompt','clear','check','book']),
   F('B. Use the words in the box.',['What we ask AI is a {{prompt}}.','Good prompts are {{clear}}.','We {{check}} facts.','We can check in a {{book}}.'],2),
   WR('C. Write a clear prompt about your favourite animal.',[L])),
  pg('Prompts Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about prompts, facts and sources.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Saad says: "If AI says it, it must be true."',1],['Hania says: "A prompt should say who the answer is for."',0],['Zoya says: "A forwarded message is always a trusted source."',1],['Farhan says: "I check a fact in two places."',0],['Mahnoor says: "Story ideas from AI need checking like facts."',1]],YN),
   NO('AI answer: "Pakistan has 5 provinces. The longest river is the Indus. Islamabad is the capital."'),
   WR('B. Which part of the answer is wrong? How would you check it?',[L,L]),
   WP('C. Work it out.',['A quiz prompt asks for 6 questions with 4 choices each. That is {{24}} choices.','Ali checked 12 AI facts. 3 were wrong. {{9}} were right.'])),
  pg('Topic Test: Prompts (1)','A grown-up reads the instructions and marks the test out of 24.','Check prompt parts and clear prompts.',
   SC(24,12,20),
   MA('1. Match the part to the example. (4 marks)',['what','who','topic','how long'],['a quiz','for Grade 3','the water cycle','5 questions']),
   CH('2. Vague or clear? Circle. (4 marks)',[['"Birds."',0],['"Tell me how birds build nests in 5 sentences."',1],['"Make 6 times-table questions for Grade 3."',1],['"Space stuff."',0]],['vague','clear']),
   CH('3. Check it or fine as it is? Circle. (4 marks)',[['the height of K2',0],['a funny poem',1],['the number of provinces',0],['a game idea for break time',1]],CF)),
  pg('Topic Test: Prompts (2)','Add up your marks from both pages.','Check sources and follow-up questions.',
   CH('4. Trusted or not sure? Circle. (4 marks)',[['your science textbook',0],['a random comment under a video',1],['an encyclopedia',0],['a message saying "forward this to 10 people"',1]],['trusted','not sure']),
   BK(['simpler','example','why','check']),
   F('5. Use the words in the box. (4 marks)',['Ask for {{simpler}} words if it is hard.','Ask for an {{example}} to see it in real life.','Ask {{why}} to know the reason.','Always {{check}} facts.'],1),
   WR('6. Improve this prompt: "Tell me about animals." (4 marks)',[L,L]),
   HOW),
  pg('Word Mat: Good Prompts','Keep this mat next to the computer. Read the words together.','Know the words for prompts and checking.',
   CN(['speech-balloon','writing-hand'],'<b>prompt</b>: what you ask or tell AI · <b>clear</b>: easy to understand · <b>follow-up</b>: the next question · <b>source</b>: where information comes from · <b>fact</b>: something true you can check','Words'),
   CN(['puzzle-piece','check-mark-button'],'<b>what</b>: a list, story or quiz · <b>who</b>: for Grade 3 · <b>topic</b>: the water cycle · <b>how long</b>: 5 sentences','Four parts of a good prompt'),
   CY('Check an answer',[['open-book','read it'],['books','look it up'],['balance-scale','compare'],['woman-teacher','ask a teacher']]),
   CN(['repeat-button','speech-balloon'],'Say it in simpler words. · Give me an example. · Tell me why. · Tell me more.','Follow-up questions'),
   BK(['prompt','clear','details','topic','follow-up','fact','check','source','trusted','compare']))]);

 /* ---- Topic 3: AI, fairness and being responsible ---- */
 mo(21,'Fair for Everyone',
  CH('B. Fair or unfair? Circle.',[['A face unlock that works for people of all skin colours',0],['A spelling helper that only knows British spellings and marks American ones wrong',1],['A map app that only shows roads in big cities',1],['A reading app that speaks Urdu and English',0]],FU),
  WR('C. How could we make the unfair ones fair?',[L,L]));
 mo(22,'Fair or Unfair?',
  CN(['balance-scale','busts-in-silhouette'],'AI is <b>unfair</b> when it works well for some people but badly for others. This often happens when the <b>training data</b> left some people out. The fix is to add <b>more varied data</b> and to <b>test</b> with all kinds of people.','Why AI can be unfair'),
  CH('B. Why is it unfair? Circle.',[['A voice helper was trained only on men\'s voices. It cannot understand women.',['data left people out','the screen was too small'],0],['A photo app was tested only on grown-ups. It misses children.',['not tested with everyone','battery was low'],0]]),
  WR('C. A school robot only understands children who speak fast. How would you fix it?',[L]));
 mo(23,'Privacy',
  CN(['locked-with-key','shield'],'<b>Private</b> information can be used to find you or get into your accounts: your full name with your address, your phone number, your passwords, your school and class, and photos of you in uniform. Never type these into an AI or a game chat.','Keep it private'),
  CH('B. Keep private or OK to share? Circle.',[['your phone number',0],['your favourite colour',1],['your school name and class',0]],['keep private','OK to share']),
  WR('C. A game chat asks, "Which street do you live on?" What will you do?',[L,L]));
 mo(24,'AI Helping Pakistan',
  CP('B. Who does this AI help? Circle.',[['sheaf-of-rice','finds sick wheat plants from a leaf photo',0],['x-ray','helps check X-rays',1],['umbrella-with-rain-drops','warns when heavy rain is coming',2]],['farmers','doctors','families near rivers']),
  WR('C. Write one more way AI could help people in Pakistan.',[L,L]));
 mo(25,'Be a Responsible User',
  CN(['check-mark-button','handshake'],'A responsible user: uses AI with a <b>grown-up</b>, keeps private things <b>private</b>, <b>checks</b> facts, does their <b>own work</b>, and is <b>kind</b> online.','Responsible user'),
  CH('B. Responsible or not responsible? Circle.',[['Asking AI to explain a hard word, then writing in your own words',0],['Making a fake photo of a friend to tease them',1],['Telling a grown-up when AI says something strange',0]],RN));
 mo(26,'Strong Passwords',
  CN(['locked-with-key','key'],'A <b>strong</b> password is long (12 or more characters) and mixes <b>capital letters</b>, <b>small letters</b>, <b>numbers</b> and <b>symbols</b>. It does not use your name or birthday. A good trick: join three random words, like Kite!Mango7River.','Strong passwords'),
  CH('B. Strong or weak? Circle.',[['ali2017',1],['Tiger!Cloud9Spoon',0],['qwerty',1],['Rain#Lamp52Goat',0],['abcdef',1]],['strong','weak']),
  WR('C. Why is your name or birthday a weak password?',[L]));
 mo(27,'Be Kind Online',
  CN(['red-heart','speech-balloon'],'Before you post, <b>THINK</b>: is it <b>T</b>rue? <b>H</b>elpful? <b>I</b>nspiring? <b>N</b>ecessary? <b>K</b>ind? Remember there is a real person behind every screen.','THINK before you post'),
  CH('B. Kind or unkind? Circle.',[['"Well done on your project!"',0],['Sharing a funny photo of a friend without asking',1],['"Can I help you with that game level?"',0],['Leaving someone out of a group chat on purpose',1]],['kind','unkind']),
  WR('C. Write a kind message to a friend who lost a match.',[L,L]));
 mo(28,'AI and Jobs',
  CN(['construction-worker','robot','health-worker'],'AI and people make a good <b>team</b>. AI is fast at sorting, counting and spotting patterns. People are good at <b>caring</b>, <b>creating</b>, <b>deciding</b> what is right, and understanding feelings.','A good team'),
  CH('B. Better for AI or for people? Circle.',[['sorting 10,000 photos by colour',0],['comforting a sad friend',1],['checking spelling in a long story',0],['deciding if a rule is fair',1],['inventing a new game for your class',1]],['AI','people']),
  WR('C. Write a job you would like. How could AI help you in it?',[L]));
 mo(29,'Fair Robot Design',
  CN(['robot','busts-in-silhouette','check-mark-button'],'A fair robot works for <b>everyone</b>: people who speak different languages, people of different ages, people who use a wheelchair, and people who cannot see or hear well. Designers <b>test</b> with all of them.','Design for everyone'),
  CH('B. Fair design or not? Circle.',[['A robot with buttons high up that a child in a wheelchair cannot reach',1],['A robot that can speak and also show words on a screen',0],['A robot that understands Urdu and English',0]],['fair','not fair']));

 mo(30,'Responsible Choices',
  CN(['thinking-face','balance-scale'],'Before you use AI, ask: Is it <b>safe</b>? Is it <b>honest</b>? Is it <b>kind</b>? Could it <b>hurt</b> anyone? If you are not sure, ask a grown-up.','Ask yourself'),
  WR('B. Nida used AI to write her whole story and put her name on it. What should she have done?',[L,L]),
  WR('C. Write one responsible choice you made online this week.',[L]));
 addPages(S,'AI, fairness and being responsible',[
  pg('Fairness Warm-up ★','Start here if this topic is new. Talk about fair and unfair together.','Know what fair, private and responsible mean.',
   CN(['balance-scale','locked-with-key','red-heart'],'<b>Fair</b>: works for everyone. <b>Private</b>: keep it to yourself. <b>Responsible</b>: make safe, honest and kind choices.','Big words'),
   CH('A. Fair or unfair? Circle.',[['A game everyone can play',0],['A helper that only understands boys',1],['An app in Urdu and English',0]],FU),
   CH('B. Keep private or OK to share? Circle.',[['your password',0],['your favourite fruit',1],['your home address',0]],['keep private','OK to share']),
   BK(['kind','check','grown-up']),
   F('C. Use the words in the box.',['Be {{kind}} online.','{{check}} facts before sharing.','Ask a {{grown-up}} when unsure.'],1),
   DR('D. Draw a robot that helps everyone.',80)),
  pg('Fairness Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about fairness, privacy and responsibility.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bushra says: "An AI that works for most people is fair enough."',1],['Taha says: "Testing with all kinds of people makes AI fairer."',0],['Sana says: "My birthday is a good password."',1],['Hassan says: "People should decide how AI is used."',0]],YN),
   WR('B. A homework helper marks every answer written in Urdu as wrong. Why might this happen? How would you fix it?',[L,L,L]),
   WP('C. Work it out.',['A face app was tested on 100 people. It failed for 25 of them. It worked for {{75}}.','Training data had 80 photos of grown-ups and 20 of children. There were {{60}} more photos of grown-ups.'])),
  pg('Topic Test: Fairness (1)','A grown-up reads the instructions and marks the test out of 24.','Check fairness and privacy.',
   SC(24,12,20),
   CH('1. Fair or unfair? Circle. (4 marks)',[['a voice helper that understands many accents',0],['a photo app that misses children',1],['a map that only shows big cities',1],['a reader that speaks for people who cannot see',0]],FU),
   CH('2. Keep private or OK to share? Circle. (4 marks)',[['phone number',0],['favourite book',1],['password',0],['favourite sport',1]],['keep private','OK to share']),
   CH('3. Strong or weak password? Circle. (4 marks)',[['12345',0],['Sun!Brick8Kite',1],['password',0],['Lamp#Tree42Owl',1]],['weak','strong'])),
  pg('Topic Test: Fairness (2)','Add up your marks from both pages.','Check responsible choices and AI and jobs.',
   CH('4. Responsible or not responsible? Circle. (4 marks)',[['checking a fact before sharing',0],['sharing a friend\'s photo without asking',1],['doing your own homework after practising with AI',0],['telling AI your address',1]],RN),
   CH('5. Better for AI or for people? Circle. (4 marks)',[['counting cars in 1,000 photos',0],['caring for a sick grandparent',1],['finding spelling mistakes',0],['deciding what is fair',1]],['AI','people']),
   WR('6. Why can AI be unfair? How can we fix it? (4 marks)',[L,L]),
   HOW),
  pg('Word Mat: AI, Fairness and Being Responsible','Keep this mat on your desk. Read the words together.','Know the words for using AI fairly and responsibly.',
   CN(['balance-scale','busts-in-silhouette'],'<b>fair</b>: works well for everyone · <b>unfair</b>: works for some, not others · <b>data</b>: examples AI learns from · <b>test</b>: check with all kinds of people','Fairness words'),
   CN(['locked-with-key','shield'],'Keep private: full name with address, phone number, passwords, school and class, photos in uniform.','Privacy'),
   CN(['key'],'Long (12 or more) · capitals and small letters · numbers · symbols · no names or birthdays · e.g. Kite!Mango7River','Strong passwords'),
   CN(['red-heart'],'Is it True? Helpful? Inspiring? Necessary? Kind?','THINK'),
   BK(['fair','unfair','data','test','private','password','responsible','kind','honest','team']))]);

 /* ---- Topic 4: How chatbots work ---- */
 mo(31,'What Is a Chatbot?',
  CH('B. True or false? Circle.',[['A chatbot predicts words one after another.',0],['A chatbot has feelings like a person.',1]],TF),
  WR('C. In your own words, how does a chatbot write an answer?',[L]));
 mo(32,'Guess the Next Word',
  CN(['thinking-face','speech-balloon'],'You just guessed the next word, like a chatbot does! A chatbot has seen <b>so much</b> text that it knows which word usually comes next. It picks a likely word, adds it, then guesses again.','You are a chatbot'),
  F('B. Guess the next word.',['Twinkle, twinkle, little {{star}}.','One, two, three, {{four}}.','The cat sat on the {{mat}}.'],1),
  WR('C. Why is it easy to guess the next word in these sentences?',[L]));
 mo(33,'Chatbot or Person?',
  CN(['robot','person'],'A chatbot is <b>fast</b> and has read a <b>lot</b> of text. A person has <b>feelings</b>, <b>memories</b> and real <b>experiences</b>, and knows what is happening around them right now.','Different strengths'),
  WR('B. Write one thing only a person can do.',[L]),
  WR('C. Write one thing a chatbot can do faster than you.',[L]));
 mo(34,'How a Chat Works',
  CN(['books','brain','speech-balloon'],'Before you ever chat, the chatbot was <b>trained</b> on a huge amount of text. When you type a prompt, it uses the <b>patterns</b> it learned to predict an answer. It does not look in a big book of answers.','Before and during a chat'),
  CH('B. True or false? Circle.',[['The chatbot was trained before you chatted.',0],['It looks up every answer in one big book.',1],['You should check its answer.',0]],TF),
  WR('C. Why should you read the answer carefully?',[L]));
 mo(35,'Chatbot Words',
  BK(['chatbot','prompt','predict','training','made-up answer']),
  F('B. Use the words in the box.',['Sara typed a {{prompt}} into the chatbot.','The {{chatbot}} replied in two seconds.','Learning from lots of text is called {{training}}.','A chatbot can {{predict}} the next word.','A wrong fact said as true is a {{made-up answer}}.'],1),
  WR('C. Use the word "prompt" in your own sentence.',[L]));
 mo(36,'True or False?',
  CN(['check-mark-button','cross-mark'],'Chatbots are useful, but they <b>can be wrong</b>, they <b>do not have feelings</b>, and they do not always know <b>today\'s news</b>. Use them with a grown-up and check what they say.','Remember'),
  WR('B. Choose one false sentence above. Rewrite it to make it true.',[L,L]),
  WR('C. Write your own true sentence about chatbots.',[L]));
 mo(37,'Chatbot Maths',
  WP('B. More problems.',['A chatbot answered 9 questions every minute. In 6 minutes it answered {{54}} questions.','A class asked 30 questions. 6 answers needed fixing. {{24}} were fine.','A prompt had 15 words. The answer had 4 times as many. The answer had {{60}} words.']),
  WR('C. Write your own chatbot word problem.',[L]));
 mo(38,'Spot the Mistake',
  NO('Zain: Tell me about the Moon. Chatbot: The Moon goes around the Earth. It makes its own light. People have walked on the Moon.'),
  CH('B. Right or wrong? Circle.',[['The Moon goes around the Earth.',0],['The Moon makes its own light.',1],['People have walked on the Moon.',0]],['right','wrong']),
  WR('C. Fix the wrong fact.',[L]));
 mo(39,'Chat Safely',
  CN(['shield','locked-with-key'],'Chat safely: use a chatbot with a <b>grown-up</b> nearby, never share <b>private</b> information, <b>check</b> facts, do your <b>own work</b>, and tell a grown-up if anything feels strange or upsetting.','Safe chatting'),
  WR('B. A chatbot asks, "What is your full name and school?" What will you do?',[L,L]),
  WR('C. Write one chat safety rule for your class.',[L]));
 mo(40,'My Chatbot Questions',
  CN(['red-question-mark','speech-balloon'],'Good chatbot questions are <b>clear</b>, have a <b>topic</b>, say <b>who</b> they are for, and are <b>safe</b> (no private information). Plan how you will <b>check</b> the answers.','Planning questions'),
  CH('B. Is it a good chatbot question? Circle yes or no.',[['"Explain in 4 sentences why leaves fall, for Grade 3."',0],['"My address is 12 Mall Road. Is it near a park?"',1],['"Stuff."',1]],YN),
  WR('C. Which question above would you ask? Why?',[L]));
 addPages(S,'How chatbots work',[
  pg('Chatbots Warm-up ★','Start here if this topic is new. Play "guess the next word" together.','Know what a chatbot is and how it answers.',
   CN(['robot','speech-balloon'],'A <b>chatbot</b> is an AI you can type or talk to. It guesses the <b>next word</b>, again and again, to make an answer.','Chatbots'),
   F('A. Guess the next word.',['Good {{night}}.','Thank {{you}}.','Red, yellow, {{green}}.','Bread and {{butter}}.'],2),
   CH('B. True or false? Circle.',[['A chatbot is a person.',1],['A chatbot can be wrong.',0],['A chatbot learned from text.',0]],TF),
   BK(['type','check','private']),
   F('C. Use the words in the box.',['You {{type}} a question.','You {{check}} the answer.','Keep your address {{private}}.'],1),
   DR('D. Draw a chatbot on a screen.',80)),
  pg('Chatbots Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about how chatbots predict and why they make mistakes.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Ahmed says: "A chatbot thinks and feels like me."',1],['Iqra says: "A chatbot predicts words from patterns."',0],['Junaid says: "A chatbot always knows today\'s news."',1],['Hira says: "A chatbot can sound sure and still be wrong."',0]],YN),
   NO('Chatbot: "A week has 7 days. A year has 12 months. A day has 20 hours."'),
   WR('B. Find the mistake and fix it.',[L]),
   WR('C. Why might a chatbot make up a fact?',[L,L]),
   WP('D. Work it out.',['A chatbot writes 8 words a second. A 96-word answer takes {{12}} seconds.','Out of 40 answers, 1 in every 10 had a mistake. That is {{4}} answers with mistakes.'])),
  pg('Topic Test: Chatbots (1)','A grown-up reads the instructions and marks the test out of 24.','Check chatbot words and how chatbots work.',
   SC(24,12,20),
   MA('1. Match. Write the letter in the box. (4 marks)',['chatbot','prompt','training','predict'],['an AI you type or talk to','what you ask it','learning from lots of text','guess what comes next']),
   CH('2. True or false? Circle. (4 marks)',[['A chatbot learned from text people wrote.',0],['A chatbot has feelings.',1],['A chatbot can make up facts.',0],['A chatbot never needs checking.',1]],TF),
   CH('3. Chatbot, person or both? Circle. (4 marks)',[['remember your first day at school',1],['write a list in seconds',0],['answer a question',2],['feel happy',1]],['chatbot','person','both'])),
  pg('Topic Test: Chatbots (2)','Add up your marks from both pages.','Check safe chatting and spotting mistakes.',
   CH('4. Safe or not safe? Circle. (4 marks)',[['chatting with a grown-up nearby',0],['sharing your phone number',1],['checking a fact in a book',0],['handing in its answer as your own',1]],['safe','not safe']),
   NO('Chatbot: "Pakistan has 4 provinces. Its capital is Karachi."'),
   WR('5. Which fact is wrong? Write the right fact. (4 marks)',[L,L]),
   WP('6. Solve. (4 marks)',['A chatbot answered 7 questions a minute for 5 minutes. That is {{35}} answers.','20 answers were checked. 3 were wrong. {{17}} were right.']),
   HOW),
  pg('Word Mat: How Chatbots Work','Keep this mat next to the computer. Read the words together.','Know the words for how chatbots work.',
   CN(['robot','speech-balloon'],'<b>chatbot</b>: an AI you type or talk to · <b>prompt</b>: what you ask · <b>training</b>: learning from lots of text · <b>predict</b>: guess what comes next · <b>made-up answer</b>: a wrong fact said as true','Words'),
   CY('How a chat works',[['books','trained on text'],['writing-hand','you type'],['speech-balloon','it predicts'],['thinking-face','you check']]),
   CN(['robot','person'],'Chatbot: fast, read lots of text · Person: feelings, memories, knows today','Chatbot or person'),
   CN(['shield'],'grown-up nearby · keep private things private · check facts · do your own work','Chat safely'),
   BK(['chatbot','prompt','training','predict','pattern','next word','made-up','check','safe','person']))]);
});
