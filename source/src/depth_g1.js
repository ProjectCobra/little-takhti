/* ===== Content depth (Sumbul, Nov 2026) =====
   Every page well filled (fill-report.md target 0.75+), and every topic gets a challenge page,
   a 2-page topic test and a word mat. Runs at the end of data.js (see DEPTH there):
   more(sid,title,...blocks) tops up an existing page; addPages(sid,topic,[pg(...)]) appends new pages
   to that topic's pack. Each topic: core pages (filled), a Warm-up ★ page, a Challenge ★★★ page, a 2-page topic test and a word mat.
   Pilot: Grade 1 Maths, Numbers to 20. */

DEPTH.push(({more,addPages})=>{const S='maths',T='Numbers to 20';
 more(S,'Count and Write',
  F('A. Write the number that is one more.',['8 + 1 = {{9}}','12 + 1 = {{13}}','15 + 1 = {{16}}','19 + 1 = {{20}}','10 + 1 = {{11}}','16 + 1 = {{17}}'],3),
  F('B. Write the number in words.',['9 = {{nine}}','12 = {{twelve}}','15 = {{fifteen}}','18 = {{eighteen}}','20 = {{twenty}}','11 = {{eleven}}'],2));
 more(S,'Missing Numbers',
  BX('E. Count in fives and tens.',['5|{{10}}|15|{{20}}','0|10|{{20}}']),
  F('F. Write the numerals.',['fourteen = {{14}}','nineteen = {{19}}','sixteen = {{16}}','thirteen = {{13}}','seventeen = {{17}}','eleven = {{11}}'],3));
 more(S,'Before, After, Between',
  BX('D. Write the number in between.',['7|{{8}}|9','12|{{13}}|14','15|{{16}}|17']));
 more(S,'Tens and Ones',
  F('Write the number.',['1 ten and 4 ones = {{14}}','1 ten and 9 ones = {{19}}','2 tens and 0 ones = {{20}}','1 ten and 0 ones = {{10}}'],2));
 addPages(S,T,[
  pg('Numbers to 20 Warm-up ★','Start here if numbers to 20 are new. Count, fill in and circle.','Count and write numbers to 20 with support.',
   CT('A. Count and write.',[[5,'star'],[8,'circle'],[10,'heart'],[12,'square']]),
   BX('B. Fill in the missing numbers.',['1|2|{{3}}|4|{{5}}|6|7|{{8}}|9|10','11|12|{{13}}|14|15|{{16}}|17|18|{{19}}|20']),
   CH('C. Circle the bigger number.',[['3 or 8',['3','8'],1],['12 or 10',['12','10'],0],['15 or 20',['15','20'],1],['9 or 6',['9','6'],0]])),
  pg('Numbers to 20 Challenge ★★★','Think carefully. Show your thinking.','Reason about numbers to 20: ordering, number names, odd and even, and missing numbers.',
   F('A. True or false? Write T or F.',['15 is bigger than 13. {{T}}','The number after 19 is 21. {{F}}','Twelve is written 12. {{T}}','8 comes between 7 and 9. {{T}}','18 is less than 16. {{F}}','10 is between 9 and 11. {{T}}'],2),
   F('B. Fill in the missing numbers.',['{{14}}, 15, 16, {{17}}, 18','20, {{19}}, 18, {{17}}, 16','2, 4, {{6}}, 8, {{10}}','5, 10, {{15}}, {{20}}'],2),
   CH('C. Odd or even? Circle the answer.',[['6',0],['11',1],['14',0],['19',1],['20',0],['7',1]],['even','odd']),
   F('D. Think it through.',['I am more than 15 and less than 17. What number am I? {{16}}','I am one less than 20. What number am I? {{19}}'])),
  pg('Topic Test: Numbers to 20 (1)','Answer every question. Ask a grown-up to mark it out of 22.','Check counting, reading and writing numbers to 20.',
   NO('Score: ______ / 22 &nbsp; ★ 0 to 11 keep practising &nbsp; ★★ 12 to 17 good work &nbsp; ★★★ 18 to 22 super!'),
   CT('1. Count and write. (4 marks)',[[13,'star'],[17,'circle'],[8,'heart'],[20,'square']]),
   F('2. Write the missing numbers. (4 marks)',['16, {{17}}, 18','{{9}}, 10, 11','4, 5, {{6}}','{{19}}, 20'],2),
   F('3. Write the number names. (4 marks)',['14 = {{fourteen}}','20 = {{twenty}}','11 = {{eleven}}','17 = {{seventeen}}'],2)),
  pg('Topic Test: Numbers to 20 (2)','Answer every question. Add up your marks from both pages.','Check ordering and comparing numbers to 20.',
   CH('4. Circle the bigger number. (3 marks)',[['12 or 21',['12','21'],1],['18 or 15',['18','15'],0],['9 or 19',['9','19'],1]]),
   F('5. Before, after and between. (3 marks)',['Just before 12 is {{11}}.','Just after 17 is {{18}}.','Between 14 and 16 is {{15}}.']),
   F('6. Order from smallest to biggest. (2 marks)',['16, 4, 11 → {{4, 11, 16}}','20, 13, 18 → {{13, 18, 20}}']),
   F('7. Word problems. (2 marks)',['There are 10 children in the bus. 5 more get on. How many children are in the bus now? {{15}}','Hamza has 18 stickers. Zara has 13. Who has more? {{Hamza}}']),
   WR('How did I do? Write one thing you can do now.',['I can ______________________________.'])),
  pg('Word Mat: Numbers to 20','Keep this mat on the table while you work. Read the words together.','Know the number words and maths words for numbers to 20.',
   NO('<b>Numbers and number names</b><br>0 zero · 1 one · 2 two · 3 three · 4 four · 5 five · 6 six · 7 seven · 8 eight · 9 nine · 10 ten<br>11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen · 16 sixteen · 17 seventeen · 18 eighteen · 19 nineteen · 20 twenty'),
   {t:'numline'},
   NO('<b>Maths words</b><br><b>before</b>: the number just behind · <b>after</b>: the number just ahead · <b>between</b>: the number in the middle<br><b>more than</b> / <b>bigger</b> · <b>less than</b> / <b>smaller</b> · <b>order</b>: put in a line from smallest to biggest<br><b>odd</b>: 1, 3, 5, 7, 9 · <b>even</b>: 2, 4, 6, 8, 10 · <b>count on</b>: go forwards · <b>count back</b>: go backwards'),
   BK(['count','number','before','after','between','more','less','order','odd','even']),
   DR('Draw 15 dots in groups of 5.',170))]);
});

/* ===== P3a: Grade 1 December test prep (26 Nov 2026) =====
   New 10-page topics for the gaps in the LGS December syllabus (references/lgs-grade1-december-2026.md),
   each with a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. Original exercises.
   Added here (after term2_g1.js and ai.js) so existing topic numbers do not move. */
addPlus("maths",{g1:[
 TP("Times table of 3","",[
  pg("Groups of 3","Read the big idea. Then count the groups.","Know that the 3 times table counts equal groups of 3.",
   CN(["cookie","cookie","cookie"],"A group of 3 is three things together. When we have equal groups of 3, we can count in threes: 3, 6, 9, 12. The 3 times table helps us count groups of 3 quickly.","Groups of 3"),
   F("",["1 group of 3 = {{3}}","2 groups of 3 = {{6}}","3 groups of 3 = {{9}}","4 groups of 3 = {{12}}","5 groups of 3 = {{15}}","6 groups of 3 = {{18}}"],2),
   F("Count the dots in threes.",["●●● ●●● = {{6}}","●●● ●●● ●●● = {{9}}","●●● ●●● ●●● ●●● = {{12}}"],1)),
  pg("Count in Threes","Fill in the missing numbers.","Count forwards and backwards in steps of 3 to 30.",
   BX("A. Count in threes.",["3|6|{{9}}|12|{{15}}|18|{{21}}|24|{{27}}|30"]),
   F("B. Fill in the missing numbers.",["3, 6, 9, {{12}}, {{15}}","12, 15, {{18}}, {{21}}, 24","21, {{24}}, 27, {{30}}","30, 27, {{24}}, {{21}}, 18","15, 12, {{9}}, {{6}}, 3","6, {{9}}, {{12}}, 15, {{18}}"],2),
   NO("Tip: each jump adds 3. Count on three fingers: 3 … 4, 5, 6.")),
  pg("Add Threes","Add the threes. Then write the times fact.","Link adding equal groups of 3 to multiplication.",
   NO("3 + 3 + 3 = 9 is the same as 3 groups of 3, or 3 × 3 = 9."),
   F("",["3 + 3 = {{6}}, so 2 × 3 = {{6}}","3 + 3 + 3 = {{9}}, so 3 × 3 = {{9}}","3 + 3 + 3 + 3 = {{12}}, so 4 × 3 = {{12}}","3 + 3 + 3 + 3 + 3 = {{15}}, so 5 × 3 = {{15}}","3 + 3 + 3 + 3 + 3 + 3 = {{18}}, so 6 × 3 = {{18}}"],1),
   F("Write each one as an adding sum.",["2 × 3 = {{3 + 3}}","4 × 3 = {{3 + 3 + 3 + 3}}"],1)),
  pg("The 3 Times Table","Complete the table. Then say it aloud.","Recall the 3 times table to 10 × 3.",
   F("A. Fill in the 3 times table.",["1 × 3 = {{3}}","2 × 3 = {{6}}","3 × 3 = {{9}}","4 × 3 = {{12}}","5 × 3 = {{15}}","6 × 3 = {{18}}","7 × 3 = {{21}}","8 × 3 = {{24}}","9 × 3 = {{27}}","10 × 3 = {{30}}"],2),
   F("B. Mixed up! Answer quickly.",["5 × 3 = {{15}}","2 × 3 = {{6}}","9 × 3 = {{27}}","4 × 3 = {{12}}","7 × 3 = {{21}}","10 × 3 = {{30}}"],3)),
  pg("Picture Threes","Look at each picture. Fill in the number.","Use the 3 times table with real things.",
   FP("",[["cherries","Each bunch has 3 cherries. 4 bunches have {{12}} cherries."],["auto-rickshaw","A rickshaw has 3 wheels. 2 rickshaws have {{6}} wheels."],["star","Each card has 3 stars. 5 cards have {{15}} stars."],["red-apple","Each bag has 3 apples. 3 bags have {{9}} apples."],["triangular-flag","A flag has 3 corners. 6 flags have {{18}} corners."],["triangular-ruler","A triangle has 3 sides. 7 triangles have {{21}} sides."]],2)),
  pg("Missing Numbers","Find the missing number.","Find a missing number in a 3 times table fact.",
   F("A. Fill in the box.",["3 × {{2}} = 6","3 × {{5}} = 15","{{4}} × 3 = 12","{{8}} × 3 = 24","3 × {{10}} = 30","{{6}} × 3 = 18","3 × {{9}} = 27","{{7}} × 3 = 21"],2),
   F("B. How many threes make…",["9? {{3}} threes","12? {{4}} threes","21? {{7}} threes","30? {{10}} threes"],2)),
  pg("Threes Word Problems","Read and solve. Use the 3 times table.","Solve word problems with groups of 3.",
   WP("",["A packet has 3 biscuits. Ali buys 4 packets. He has {{12}} biscuits.","Each child gets 3 balloons. There are 5 children. They get {{15}} balloons in all.","A stool has 3 legs. There are 6 stools. There are {{18}} legs.","Sara puts 3 flowers in each vase. She has 3 vases. She uses {{9}} flowers.","Hamza reads 3 pages a day. In 7 days he reads {{21}} pages.","There are 24 sweets. Ammi gives 3 to each child. {{8}} children get sweets."])),
  pg("In the 3 Times Table?","Circle yes or no. Then colour the answers.","Recognise numbers in the 3 times table.",
   CH("Is this number in the 3 times table?",[["9",0],["14",1],["15",0],["20",1],["21",0],["25",1],["27",0],["30",0]],YN),
   F("Write the 3 times table numbers between 10 and 30.",["{{12}}, {{15}}, {{18}}, {{21}}, {{24}}, {{27}}"],1)),
  pg("Twos and Threes","Solve. Then circle the bigger answer.","Use the 2 and 3 times tables together.",
   F("A. Solve.",["4 × 2 = {{8}}","4 × 3 = {{12}}","6 × 2 = {{12}}","6 × 3 = {{18}}","10 × 2 = {{20}}","10 × 3 = {{30}}"],2),
   CH("B. Which is bigger?",[["5 × 2 or 5 × 3",["5 × 2","5 × 3"],1],["3 × 3 or 4 × 2",["3 × 3","4 × 2"],0],["2 × 2 or 1 × 3",["2 × 2","1 × 3"],0],["6 × 2 or 3 × 3",["6 × 2","3 × 3"],0]])),
  pg("Exit Ticket","Show what you can do.","Check the 3 times table.",
   F("",["3 × 3 = {{9}}","6 × 3 = {{18}}","8 × 3 = {{24}}","Count in threes: 15, {{18}}, {{21}}","3 × {{4}} = 12","10 × 3 = {{30}}"],2),
   WP("",["A shelf holds 3 books. 5 shelves hold {{15}} books."]),
   WR("",["Draw or write 4 groups of 3: ______________________________","The 3 times table fact I find hardest is ______________."]))],
  "The 3 times table counts equal groups of 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30. Children link adding threes (3 + 3 + 3) to multiplying (3 × 3), find missing numbers and solve simple word problems.",
  ["Count in threes as you climb stairs: step, step, clap!","Make groups of 3 with buttons or chickpeas and count them in threes.","Say the 3 times table while bouncing a ball."],
  ["Count the legs on three-legged stools or the wheels on rickshaws in threes.","Share 12 or 15 biscuits into bags of 3 and count the bags."],
  "Children often count in ones to find each answer. Help them count on in threes from a fact they know: if 5 × 3 is 15, then 6 × 3 is 15 and 3 more.",
  ["The Rickshaw Rank","At the rickshaw stand, Bilal counted the wheels. Each rickshaw had 3 wheels: 3, 6, 9, 12. 'Four rickshaws, twelve wheels!' he said. Ask: How many wheels would five rickshaws have?"]),

 TP("Number names to 50","",[
  pg("The Tens","Read the big idea. Then write the tens in words.","Read and write the tens to 50 in words.",
   CN(["input-numbers"],"The tens are ten, twenty, thirty, forty and fifty. Every number from 21 to 49 is a ten word and a ones word joined with a short line, called a hyphen: twenty-one, thirty-five, forty-eight.","The tens"),
   F("",["10 = {{ten}}","20 = {{twenty}}","30 = {{thirty}}","40 = {{forty}}","50 = {{fifty}}"],2),
   NO("Careful: forty has no u. We write forty, not fourty.")),
  pg("Twenty-one to Twenty-nine","Write each number in words.","Write the number names from 21 to 29.",
   BK(["one","two","three","four","five","six","seven","eight","nine"]),
   F("",["21 = twenty-{{one}}","22 = twenty-{{two}}","23 = twenty-{{three}}","24 = twenty-{{four}}","25 = twenty-{{five}}","26 = twenty-{{six}}","27 = twenty-{{seven}}","28 = twenty-{{eight}}","29 = twenty-{{nine}}"],3),
   F("Now write the whole name.",["24 = {{twenty-four}}","27 = {{twenty-seven}}","29 = {{twenty-nine}}"],1)),
  pg("Thirty-one to Thirty-nine","Write each number in words.","Write the number names from 31 to 39.",
   F("",["31 = {{thirty-one}}","32 = {{thirty-two}}","33 = {{thirty-three}}","34 = {{thirty-four}}","35 = {{thirty-five}}","36 = {{thirty-six}}","37 = {{thirty-seven}}","38 = {{thirty-eight}}","39 = {{thirty-nine}}"],2),
   CH("Circle the right name.",[["30",["thirty","thirteen"],0],["13",["thirty","thirteen"],1],["33",["thirty-three","three-thirty"],0]])),
  pg("Forty-one to Fifty","Write each number in words.","Write the number names from 41 to 50.",
   F("",["41 = {{forty-one}}","42 = {{forty-two}}","43 = {{forty-three}}","44 = {{forty-four}}","45 = {{forty-five}}","46 = {{forty-six}}","47 = {{forty-seven}}","48 = {{forty-eight}}","49 = {{forty-nine}}","50 = {{fifty}}"],2),
   CH("Circle the right name.",[["40",["forty","fourteen"],0],["14",["forty","fourteen"],1]])),
  pg("Words to Numbers","Read the words. Write the number.","Read number names to 50 and write the numeral.",
   F("",["twenty-three = {{23}}","thirty-eight = {{38}}","forty-one = {{41}}","twenty-nine = {{29}}","fifty = {{50}}","thirty = {{30}}","forty-six = {{46}}","thirty-four = {{34}}","twenty-two = {{22}}","forty-nine = {{49}}"],2),
   F("Which number comes next? Write it in words.",["thirty-four, thirty-five, {{thirty-six}}","forty-eight, forty-nine, {{fifty}}"],1)),
  pg("Match the Names","Match each number to its name.","Match numerals and number names to 50.",
   MA("Write the letter in the box.",["25","42","37","50","19","33"],["twenty-five","forty-two","thirty-seven","fifty","nineteen","thirty-three"]),
   F("Write in words.",["44 = {{forty-four}}","26 = {{twenty-six}}"],1)),
  pg("Spot the Spelling","Circle the right spelling.","Spell number names to 50 correctly.",
   CH("",[["40",["fourty","forty"],1],["12",["twelve","twelfe"],0],["15",["fiveteen","fifteen"],1],["20",["twenty","twenteen"],0],["50",["fivety","fifty"],1],["8",["eight","eigth"],0],["30",["thirty","threety"],0],["9",["nine","nain"],0]]),
   NO("Tricky ones: forty (no u), fifteen and fifty (fif, not five), twelve and twenty (tw).")),
  pg("Tens and Ones in Words","Write the number. Then write its name.","Use tens and ones to build number names.",
   F("",["2 tens and 4 ones = {{24}} = {{twenty-four}}","3 tens and 7 ones = {{37}} = {{thirty-seven}}","4 tens and 2 ones = {{42}} = {{forty-two}}","1 ten and 6 ones = {{16}} = {{sixteen}}","5 tens and 0 ones = {{50}} = {{fifty}}","3 tens and 1 one = {{31}} = {{thirty-one}}"],1)),
  pg("Number Name Stories","Read each story. Write the answer as a number and in words.","Use number names in word problems.",
   WP("",["Zain has twenty marbles. He gets five more. He has {{25}} ({{twenty-five}}) marbles.","There are thirty-two children in the class. Two are away. {{30}} ({{thirty}}) children are in school.","A box has forty pencils. Miss Hina adds eight more. Now there are {{48}} ({{forty-eight}}) pencils.","Hira is on page thirty-nine. The next page is {{40}} ({{forty}})."])),
  pg("Exit Ticket","Show what you can do.","Check reading and writing number names to 50.",
   F("",["35 = {{thirty-five}}","48 = {{forty-eight}}","twenty-one = {{21}}","fifty = {{50}}","40 = {{forty}}","thirty-three = {{33}}"],2),
   WR("",["Write your age in words: ______________________","Write the number of children in your class in words: ______________________","Write any number between 40 and 50 in words: ______________________"]))],
  "Number names from 0 to 50. The tens are twenty, thirty, forty and fifty, and the numbers in between join a ten and a ones word with a hyphen: thirty-seven. Watch the tricky spellings: forty, fifteen, fifty, twelve, twenty.",
  ["Say a number and ask your child to write it in words, then check together.","Write number names on cards and match them to number cards.","Read prices or page numbers aloud in words."],
  ["Write the date in words on the fridge each morning.","Play bingo with number names from 20 to 50."],
  "Many children write fourty because of four. Point out that forty drops the u, and practise it on its own.",
  ["The Cheque for Dada","Dada asked Hamza to help write a birthday card with money for his cousin. 'Write forty-five rupees in words,' said Dada. Hamza wrote 'fourty-five'. Dada smiled and crossed out the u. Ask: How do we spell 40 in words?"]),

 TP("Making 10 and fact families","",[
  pg("Make 10","Read the big idea. Then fill in the bonds to 10.","Recall number bonds to 10.",
   CN(["hand-with-fingers-splayed","hand-with-fingers-splayed"],"Ten is a very useful number. Two numbers that add up to 10 are a bond to 10, like 6 and 4. Hold up 10 fingers, fold some down, and you can see a bond to 10.","Bonds to 10"),
   F("",["6 + {{4}} = 10","3 + {{7}} = 10","8 + {{2}} = 10","5 + {{5}} = 10","1 + {{9}} = 10","{{10}} + 0 = 10","7 + {{3}} = 10","{{6}} + 4 = 10","2 + {{8}} = 10"],3)),
  pg("Dots to 10","Add the two groups. Then write how many more make 10.","See bonds to 10 with dots.",
   {t:"picsum",h:"A. Add the dots.",items:[[7,3,"circle"],[4,6,"circle"],[9,1,"star"],[5,5,"star"]]},
   F("B. How many more make 10?",["8 → {{2}}","3 → {{7}}","6 → {{4}}","1 → {{9}}","5 → {{5}}","9 → {{1}}"],3)),
  pg("Add by Making 10","Read the steps. Then add by making 10.","Add two numbers by making 10 first.",
   NO("8 + 5: 8 needs 2 to make 10. Split 5 into 2 and 3. 8 + 2 = 10, then 10 + 3 = 13. So 8 + 5 = 13."),
   F("",["9 + 4 = 10 + {{3}} = {{13}}","8 + 6 = 10 + {{4}} = {{14}}","7 + 5 = 10 + {{2}} = {{12}}","9 + 7 = 10 + {{6}} = {{16}}","8 + 3 = 10 + {{1}} = {{11}}","6 + 5 = 10 + {{1}} = {{11}}","9 + 9 = 10 + {{8}} = {{18}}","7 + 6 = 10 + {{3}} = {{13}}"],2)),
  pg("Make 10 to Add","Add. Make 10 first in your head.","Use making 10 to add within 20.",
   F("A. Add.",["9 + 2 = {{11}}","8 + 4 = {{12}}","7 + 7 = {{14}}","9 + 6 = {{15}}","8 + 8 = {{16}}","7 + 4 = {{11}}","9 + 8 = {{17}}","6 + 6 = {{12}}","8 + 9 = {{17}}"],3),
   F("B. Fill in the missing number.",["9 + {{3}} = 12","8 + {{7}} = 15","7 + {{6}} = 13","{{9}} + 5 = 14"],2)),
  pg("Take Away From 10","Subtract from 10.","Subtract from 10 using bonds to 10.",
   NO("If 6 + 4 = 10, then 10 − 4 = 6 and 10 − 6 = 4."),
   F("",["10 − 4 = {{6}}","10 − 7 = {{3}}","10 − 1 = {{9}}","10 − 5 = {{5}}","10 − 8 = {{2}}","10 − 3 = {{7}}","10 − 10 = {{0}}","10 − 6 = {{4}}","10 − 9 = {{1}}"],3),
   F("And from 20!",["20 − 4 = {{16}}","20 − 8 = {{12}}","20 − 10 = {{10}}"],3)),
  pg("Fact Families","Read the big idea. Then complete the family.","Know that three numbers make a family of four facts.",
   CN(["house"],"A fact family is three numbers that work together, like 3, 7 and 10. They make two adding facts and two taking away facts: 3 + 7 = 10, 7 + 3 = 10, 10 − 3 = 7, 10 − 7 = 3.","Fact families"),
   F("Family: 4, 6, 10",["4 + 6 = {{10}}","6 + 4 = {{10}}","10 − 4 = {{6}}","10 − 6 = {{4}}"],2),
   F("Family: 2, 8, 10",["2 + 8 = {{10}}","8 + {{2}} = 10","10 − {{2}} = 8","10 − 8 = {{2}}"],2)),
  pg("Bigger Fact Families","Write the four facts for each family.","Write fact families with numbers to 20.",
   F("Family: 8, 5, 13",["8 + 5 = {{13}}","5 + 8 = {{13}}","13 − 8 = {{5}}","13 − 5 = {{8}}"],2),
   F("Family: 9, 6, 15",["9 + 6 = {{15}}","6 + 9 = {{15}}","15 − 9 = {{6}}","15 − 6 = {{9}}"],2),
   CH("Which fact is NOT in the family 7, 4, 11?",[["",["7 + 4 = 11","11 − 7 = 4","7 − 4 = 11"],2],["Which number is missing? 12, 5, ___",["7","17","10"],0]])),
  pg("Count On and Count Back","Count on to add. Count back to take away.","Add by counting on and subtract by counting back within 20.",
   NO("Count on: start at the bigger number and count up. Count back: start at the first number and count down."),
   F("",["Start at 9. Count on 3. → {{12}}","Start at 14. Count on 4. → {{18}}","Start at 11. Count back 2. → {{9}}","Start at 17. Count back 5. → {{12}}","Start at 6. Count on 7. → {{13}}","Start at 20. Count back 3. → {{17}}"],2),
   {t:"numline"}),
  pg("Picture Problems","Look at each picture. Read and solve.","Solve picture problems within 20.",
   FP("",[["red-apple","There are 8 apples on a plate. Ammi adds 5 more. There are {{13}} apples."],["balloon","Zara has 10 balloons. 3 fly away. She has {{7}} balloons left."],["duck","7 ducks swim in a pond. 6 more come. There are {{13}} ducks."],["cookie","Ali bakes 15 cookies. He eats 6. {{9}} cookies are left."],["fish","9 fish are in one tank and 9 in another. There are {{18}} fish."],["pencil","Hira has 12 pencils. She gives 2 away. She has {{10}} pencils."]],2)),
  pg("Exit Ticket","Show what you can do.","Check making 10, fact families and counting on and back.",
   F("",["7 + {{3}} = 10","9 + 5 = {{14}}","10 − 6 = {{4}}","8 + 7 = {{15}}","Start at 16. Count back 4. → {{12}}","Family 6, 8, 14: 14 − 6 = {{8}}"],2),
   WR("",["Write a fact family for 5, 7 and 12: ______________________________","______________________________"]))],
  "Bonds to 10 (like 6 and 4) help children add bigger numbers: 8 + 5 becomes 8 + 2 + 3 = 13. A fact family is three numbers that make two adding and two taking away facts. Children also count on and back within 20 and solve picture problems.",
  ["Play 'make 10' with fingers: show 7 and ask how many more.","Use 10 chickpeas in an egg box to show bonds to 10.","Write three numbers (5, 8, 13) and ask for all four facts."],
  ["Use playing cards: find pairs that make 10.","Count on and back along the stairs or a hopscotch grid."],
  "Children may say 7 − 4 = 11 belongs to the family 7, 4, 11. Remind them the biggest number always comes first in a take away fact.",
  ["The Ten-Seat Van","The school van had 10 seats. 7 children got on at the first stop. 'How many seats are left?' asked the driver. 'Three!' said Rayan, showing 3 fingers. Ask: If 5 got on first, how many seats would be left?"])
]});

addPlus("english",{g2:[
 TP("Names and initials","",[
  pg("Names Need Capitals","Read the big idea. Then circle right or wrong.","Know that names of people begin with a capital letter.",
   CN(["identification-card","girl","boy"],"Everyone has a name. A person's name always begins with a capital letter, like Sara Khan or Ali Raza. Both the first name and the family name start with a capital.","Names"),
   CH("Is the name written correctly?",[["Sara Khan",0],["ali raza",1],["Zain ahmed",1],["Hira Malik",0],["Miss Hina",0],["omar Farooq",1]],["right","wrong"])),
  pg("Write the Name Correctly","Write each name with capital letters.","Write people's names with capital letters.",
   F("",["sara khan → {{Sara Khan}}","ali raza → {{Ali Raza}}","hamza ali → {{Hamza Ali}}","zara ahmed → {{Zara Ahmed}}","bilal shah → {{Bilal Shah}}","maryam butt → {{Maryam Butt}}"],2),
   WR("Write the names of two people in your family.",["1. ______________________","2. ______________________"])),
  pg("What Is an Initial?","Read the big idea. Then write the initials.","Know that an initial is the first letter of a name, written as a capital with a full stop.",
   CN(["writing-hand"],"An initial is the first letter of a name. We write it as a capital letter with a full stop after it. The initials of Sara Khan are S. K.","Initials"),
   F("",["Sara Khan → {{S. K.}}","Ali Raza → {{A. R.}}","Hira Malik → {{H. M.}}","Bilal Shah → {{B. S.}}","Zain Ahmed → {{Z. A.}}","Noor Fatima → {{N. F.}}"],2)),
  pg("Initials With a Name","Write the name with an initial.","Use an initial in front of a family name.",
   NO("Sometimes we write the first name as an initial: Ali Raza can be A. Raza."),
   F("",["Ali Raza → {{A.}} Raza","Sara Khan → {{S.}} Khan","Hamza Iqbal → {{H.}} Iqbal","Maryam Butt → {{M.}} Butt","Usman Tariq → {{U.}} Tariq"],2),
   CH("Circle the initials written correctly.",[["",["s. k.","S. K.","S K"],1],["",["A. R.","a r","A r."],0],["",["h.M","H. M.","hm."],1]])),
  pg("Who Is It?","Match the initials to the name.","Read initials and match them to names.",
   MA("Write the letter in the box.",["R. A.","F. B.","T. S.","N. H.","I. Q.","Y. M."],["Rayan Ali","Fatima Bibi","Taha Saeed","Nimra Hassan","Iqra Qureshi","Yusuf Mirza"]),
   WR("Write the initials of three people you know.",["Name: ______________________ Initials: ______","Name: ______________________ Initials: ______","Name: ______________________ Initials: ______"])),
  pg("Names of Places","Write the name of each place with a capital letter.","Know that names of places begin with a capital letter.",
   NO("Names of cities, countries, rivers and mountains begin with a capital letter: Lahore, Pakistan, Indus."),
   F("",["lahore → {{Lahore}}","karachi → {{Karachi}}","pakistan → {{Pakistan}}","murree → {{Murree}}","islamabad → {{Islamabad}}","quetta → {{Quetta}}"],2),
   CH("Circle the word that needs a capital.",[["we live in multan.",["we","live","multan"],2],["the river ravi is long.",["river","ravi","long"],1]])),
  pg("Days, Months and Pets","Circle the word that needs a capital letter.","Use capitals for days, months and pets' names.",
   NO("Days of the week, months of the year and pets' names all begin with a capital letter: Monday, December, Fluffy."),
   CH("",[["my cat is called snowy.",["cat","called","snowy"],2],["school starts on monday.",["school","monday","starts"],1],["it is cold in december.",["cold","december","it"],1],["the dog tiger barks.",["dog","tiger","barks"],1],["we play on friday.",["play","friday","we"],1]]),
   F("Write correctly.",["sunday → {{Sunday}}","january → {{January}}"],2)),
  pg("Fix the Sentence","Write each sentence again with the right capital letters.","Correct capital letters in sentences.",
   F("",["my name is ali. → {{My name is Ali.}}","sara lives in lahore. → {{Sara lives in Lahore.}}","i go to school on monday. → {{I go to school on Monday.}}","our teacher is miss hina. → {{Our teacher is Miss Hina.}}"],1),
   NO("Remember: start every sentence with a capital, and the word I is always a capital.")),
  pg("Statement or Question?","Circle statement or question. Then add . or ?","Tell statements from questions.",
   NO("A statement tells us something and ends with a full stop (.). A question asks something and ends with a question mark (?)."),
   CH("",[["What is your name",1],["My name is Hamza",0],["Where do you live",1],["I live in Karachi",0],["How old are you",1],["Sara has a red bag",0]],["statement","question"]),
   F("Add . or ?",["Is Ali your brother{{?}}","Ali is my brother{{.}}","Who is your teacher{{?}}"],1)),
  pg("All About Me","Fill in the form. Use capital letters.","Write your own name, initials and details with capitals.",
   WR("",["My first name: ______________________","My family name: ______________________","My initials: ________","The city I live in: ______________________","My school: ______________________","My best friend's name: ______________________"]),
   WR("Write a question to ask your friend.",["______________________________________?"]))],
  "Names of people, places, days, months and pets begin with a capital letter. An initial is the first letter of a name, written as a capital with a full stop: Sara Khan is S. K. Children also tell statements (.) from questions (?).",
  ["Write each family member's name and initials on a card.","Look at a cereal box or newspaper and spot capital letters for names.","Ask your child a question, then ask them to tell you a statement."],
  ["Make name labels with initials for school books.","Write a short list of friends' names and cities with capitals."],
  "Children often forget the full stop after an initial, or write a small letter. Show them how it looks on a name label or a signature.",
  ["The Mixed-up Labels","Miss Hina's class put labels on their lunch boxes. But two said only A. K.! One was Ali Khan and one was Aliya Kazmi. 'We need our full names too,' said Aliya. Ask: What are the initials of Aliya Kazmi?"]),

 TP("Ending sound t","",[
  pg("Listen for t","Read the big idea. Then fill in the last letter.","Hear and write the ending sound t.",
   CN(["cat","speech-balloon"],"Some words end with the sound t. Say cat: c-a-t. The last sound is t. Put your tongue behind your top teeth and let a little puff of air out: t, t, t.","Ending t"),
   F("",["ca_ → {{t}} (cat)","ha_ → {{t}} (hat)","ne_ → {{t}} (net)","po_ → {{t}} (pot)","hu_ → {{t}} (hut)","si_ → {{t}} (sit)"],2),
   NO("Say each word slowly. Tap the table on the last sound.")),
  pg("Ends With t","Fill in the missing t word.","Read and write words ending in t.",
   BK(["cat","hat","net","pot","nut","sit"]),
   F("",["The {{cat}} drinks milk.","Put on your sun {{hat}}.","The fish is in the {{net}}.","Ammi cooks rice in a {{pot}}.","The squirrel eats a {{nut}}.","Please {{sit}} on the chair."]),
   F("Change the first letter.",["cat → h{{at}}","pot → d{{ot}}","net → w{{et}}"],3)),
  pg("The -at Family","Make -at words. Then use them.","Read and write words in the -at family.",
   F("A. Add a letter to make a word.",["b + at = {{bat}}","m + at = {{mat}}","r + at = {{rat}}","s + at = {{sat}}","f + at = {{fat}}","p + at = {{pat}}"],3),
   BK(["bat","mat","rat","sat"]),
   F("B. Fill in an -at word.",["Wipe your feet on the {{mat}}.","Ali hit the ball with a {{bat}}.","The {{rat}} ran away.","Sara {{sat}} on the bench."])),
  pg("-et, -it, -ot, -ut","Write the word. Then sort it.","Read and write t words with different vowels.",
   F("",["w + et = {{wet}}","p + et = {{pet}}","b + it = {{bit}}","h + it = {{hit}}","h + ot = {{hot}}","d + ot = {{dot}}","c + ut = {{cut}}","h + ut = {{hut}}","g + et = {{get}}"],3),
   SO("Sort the words.",["-et","-it","-ot","-ut"],["wet","sit","pot","nut","pet","bit","hot","cut"],[0,1,2,3,0,1,2,3])),
  pg("t or d?","Say the word. Circle the ending sound.","Tell t and d apart at the end of a word.",
   CH("",[["cat",0],["bed",1],["hot",0],["red",1],["hut",0],["mud",1],["net",0],["sad",1],["pot",0],["kid",1]],["t","d"]),
   NO("t is a quick, quiet puff of air. d is the same place but uses your voice. Hold your throat: d buzzes, t does not.")),
  pg("t, d, m or n?","Say the word. Circle the ending sound.","Hear the endings t, d, m and n.",
   CH("",[["sun",3],["drum",2],["bat",0],["bed",1],["jam",2],["pen",3],["hat",0],["red",1],["ten",3],["gum",2]],["t","d","m","n"])),
  pg("Picture Words","Look at each picture. Write the word.","Write picture words that end in t.",
   BK(["cat","bat","hut","goat","carrot","basket","rabbit","robot"]),
   FP("",[["cat","a {{cat}}"],["bat","a {{bat}}"],["hut","a {{hut}}"],["goat","a {{goat}}"],["carrot","a {{carrot}}"],["basket","a {{basket}}"],["rabbit","a {{rabbit}}"],["robot","a {{robot}}"]],2)),
  pg("Sort the Endings","Write each word in the right box.","Sort words by their ending sound.",
   SO("",["ends in t","ends in d","ends in n"],["cat","bed","pen","hut","mud","sun","net","red","van","pot","lid","bin"],[0,1,2,0,1,2,0,1,2,0,1,2]),
   WR("Write one more word for each ending.",["ends in t: __________","ends in d: __________","ends in n: __________"])),
  pg("The Hot Hut","Read the story. Answer the questions.","Find t words in a short story.",
   PA("Pat the cat sat in a little hut. It was hot! Pat got up and ran out. She saw a big pot of water by a net. Pat put her feet in the pot. 'That is better,' she said. Then she sat on a mat in the shade."),
   F("",["The cat is called {{Pat}}.","Pat sat in a {{hut}}.","It was {{hot}}.","She put her feet in a {{pot}}.","At the end she sat on a {{mat}}."],1),
   WR("Write three t words from the story.",["________  ________  ________"])),
  pg("Write Your Own","Write t words and a sentence.","Spell and use words ending in t.",
   WR("",["Two -at words: __________  __________","Two -ot words: __________  __________","Two -ut or -it words: __________  __________"]),
   WR("Write a sentence with two t words.",["______________________________________","______________________________________"]),
   DR("Draw a cat in a hat.",150))],
  "Many short words end in the sound t: cat, net, sit, pot, hut. Children hear and write the ending t, make word families (-at, -et, -it, -ot, -ut) and tell t apart from d, m and n.",
  ["Say a word and ask: what sound do you hear at the end?","Make -at words with letter cards: c-at, h-at, m-at.","Play 'I spy something that ends in t'."],
  ["Hunt for t words in a picture book.","Write a silly sentence with lots of t words: The fat cat sat on a hot pot."],
  "t and d sound very alike at the end. Ask your child to hold a hand to their throat: d buzzes, t does not.",
  ["The Cat in the Hat Shop","Kit the cat went into a hat shop. She tried a red hat, a wet hat and a hat with a nut on top. At last she found a hat that fit. Ask: Which words end in t?"])
]});

/* Grade 1 Urdu: do-chashmi he and heavy words (December syllabus) */
G1_URDU.push(
 TP("دو چشمی ھ اور بھاری الفاظ","Do-chashmi he and heavy words",[
  pg("دو چشمی ھ|Do-chashmi he","پڑھیں۔ پھر حرف جوڑ کر لکھیں۔","Know that ھ joins a letter to make a heavy sound.",
   CN(["elephant","drum"],"دو چشمی ھ جب کسی حرف کے ساتھ ملتی ہے تو اس کی آواز بھاری ہو جاتی ہے، جیسے ب اور ھ مل کر بھ بنتے ہیں۔ ہاتھی اور ڈھول بھاری آواز والے الفاظ ہیں۔","دو چشمی ھ"),
   F("",["ب + ھ = {{بھ}}","پ + ھ = {{پھ}}","ت + ھ = {{تھ}}","ٹ + ھ = {{ٹھ}}","ج + ھ = {{جھ}}","چ + ھ = {{چھ}}","د + ھ = {{دھ}}","ک + ھ = {{کھ}}","گ + ھ = {{گھ}}"],3,1)),
  pg("ھ اور ا|Joining with alif","جوڑ کر لکھیں اور پڑھیں۔","Join heavy letters with ا.",
   F("",["بھ + ا = {{بھا}}","پھ + ا = {{پھا}}","تھ + ا = {{تھا}}","ٹھ + ا = {{ٹھا}}","جھ + ا = {{جھا}}","چھ + ا = {{چھا}}"],2,1),
   BK(["بھالو","تھالی","جھاڑو","چھاتا"]),
   F("لفظ مکمل کریں۔",["{{بھا}}لو","{{تھا}}لی","{{جھا}}ڑو","{{چھا}}تا"],2,1)),
  pg("ھ اور و|Joining with vao","جوڑ کر لکھیں اور پڑھیں۔","Join heavy letters with و.",
   F("",["بھ + و = {{بھو}}","پھ + و = {{پھو}}","تھ + و = {{تھو}}","ٹھ + و = {{ٹھو}}","جھ + و = {{جھو}}","چھ + و = {{چھو}}"],2,1),
   BK(["پھول","جھولا","چھوٹا","تھوڑا"]),
   F("لفظ مکمل کریں۔",["{{پھو}}ل","{{جھو}}لا","{{چھو}}ٹا","{{تھو}}ڑا"],2,1)),
  pg("ھ اور ی|Joining with choti ye","جوڑ کر لکھیں اور پڑھیں۔","Join heavy letters with ی.",
   F("",["بھ + ی = {{بھی}}","پھ + ی = {{پھی}}","تھ + ی = {{تھی}}","ٹھ + ی = {{ٹھی}}","جھ + ی = {{جھی}}","چھ + ی = {{چھی}}"],2,1),
   BK(["ہاتھی","گوبھی","تھی","بھی"]),
   F("لفظ مکمل کریں۔",["ہا{{تھی}}","گو{{بھی}}","میں بھی آؤں گا، تم {{بھی}} آؤ۔","وہ کل گھر پر {{تھی}}۔"],2,1)),
  pg("ھ اور ے|Joining with bari ye","جوڑ کر لکھیں اور پڑھیں۔","Join heavy letters with ے.",
   F("",["بھ + ے = {{بھے}}","پھ + ے = {{پھے}}","تھ + ے = {{تھے}}","ٹھ + ے = {{ٹھے}}","جھ + ے = {{جھے}}","چھ + ے = {{چھے}}"],2,1),
   BK(["مجھے","اچھے","تھے","بیٹھے"]),
   F("خالی جگہ پُر کریں۔",["{{مجھے}} آم پسند ہیں۔","یہ {{اچھے}} بچے ہیں۔","ہم کل باغ میں {{تھے}}۔","سب بچے کرسیوں پر {{بیٹھے}} ہیں۔"],1,1)),
  pg("توڑ اور جوڑ|Break and join","لفظ کو توڑ کر لکھیں۔ پھر جوڑیں۔","Break heavy syllables apart and join them again.",
   F("توڑ کر لکھیں۔",["بھا = {{ب + ھ + ا}}","پھو = {{پ + ھ + و}}","تھی = {{ت + ھ + ی}}","چھے = {{چ + ھ + ے}}","جھو = {{ج + ھ + و}}","ٹھا = {{ٹ + ھ + ا}}"],2,1),
   F("جوڑ کر لکھیں۔",["چ + ھ + و = {{چھو}}","ب + ھ + ی = {{بھی}}","ج + ھ + ا = {{جھا}}","پ + ھ + ے = {{پھے}}","ت + ھ + و = {{تھو}}","ٹ + ھ + ی = {{ٹھی}}"],2,1)),
  pg("تصویر دیکھ کر نام لکھیں|Name the picture","تصویر دیکھیں اور اس کا نام لکھیں۔","Write the names of pictures with heavy sounds.",
   BK(["جھاگ","ڈھول","ہاتھی","ہاتھ","بھالو","گھوڑا","گھر","مچھلی"]),
   FP("",[["bubbles","{{جھاگ}}"],["drum","{{ڈھول}}"],["elephant","{{ہاتھی}}"],["hand-with-fingers-splayed","{{ہاتھ}}"],["bear","{{بھالو}}"],["horse","{{گھوڑا}}"],["house","{{گھر}}"],["fish","{{مچھلی}}"]],2)),
  pg("بھاری لفظ پہچانیں|Find the heavy words","کیا اس لفظ میں بھاری آواز ہے؟ ہاں یا نہیں پر دائرہ لگائیں۔","Recognise words with heavy sounds.",
   CH("",[["گھر",0],["کتاب",1],["پھول",0],["قلم",1],["دودھ",0],["بکری",1],["چھتری",0],["انار",1],["کھیرا",0],["مور",1]],["ہاں","نہیں"]),
   NO("بھاری آواز والے حروف: بھ، پھ، تھ، ٹھ، جھ، چھ، دھ، ڈھ، کھ، گھ۔ جن لفظوں میں یہ ہوں، ان میں رنگ بھریں۔")),
  pg("گنتی ایک تا پانچ|Counting one to five","گنیں اور گنتی لفظوں میں لکھیں۔","Read and write Urdu counting from one to five.",
   BK(["ایک","دو","تین","چار","پانچ"]),
   F("",["۱ (1) = {{ایک}}","۲ (2) = {{دو}}","۳ (3) = {{تین}}","۴ (4) = {{چار}}","۵ (5) = {{پانچ}}"],1,1),
   CT("گنیں اور لکھیں۔",[[3,"star"],[5,"circle"],[2,"heart"],[4,"square"]])),
  pg("کتنے ہیں؟|How many?","تصویر دیکھیں۔ گنتی لفظوں میں لکھیں۔","Use Urdu counting words with heavy words.",
   FP("",[["elephant","{{دو}} ہاتھی (2)"],["drum","{{تین}} ڈھول (3)"],["blossom","{{پانچ}} پھول (5)"],["fish","{{چار}} مچھلیاں (4)"],["bear","{{ایک}} بھالو (1)"],["horse","{{تین}} گھوڑے (3)"]],2),
   WR("ایک جملہ لکھیں جس میں کوئی بھاری لفظ ہو۔",["____________________________________"]))],
  "Do-chashmi he (ھ) joins a letter to make a heavy (aspirated) sound: ب + ھ = بھ. Children join the heavy letters with ا، و، ی، ے (بھا، بھو، بھی، بھے), break them apart, name pictures such as ہاتھی، ڈھول، جھاگ، بھالو and count from ایک to پانچ in Urdu.",
  ["Say بھ and ب with a hand in front of the mouth: the heavy one gives a puff of air.","Point at things at home with heavy names: گھر، گھڑی، دودھ، کھڑکی.","Count to five in Urdu on fingers every day."],
  ["Make cards with بھ، پھ، تھ and ا، و، ی، ے and join them.","Draw five pictures with heavy names and label them together."],
  "Children often write ہ instead of ھ. Show them the two eyes of do-chashmi he (ھ) and say: heavy sounds use the two-eyed he.",
  ["ہاتھی کا ڈھول","ایک ہاتھی کے پاس ایک بڑا ڈھول تھا۔ وہ صبح صبح ڈھول بجاتا: ڈھم، ڈھم! بھالو اور گھوڑا ناچنے لگتے۔ سوال: ڈھول کس کے پاس تھا؟"])
);

/* P3a depth pages: Warm-up ★, Challenge ★★★, Topic Test (2 pages) and Word Mat for each new topic */
DEPTH.push(({addPages})=>{
 const band=(n)=>{const a=Math.round(n/2),b=Math.round(n*0.8);return `Score: ______ / ${n} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${n} super!`};
 /* Maths: Times table of 3 */
 addPages('maths','Times table of 3',[
  pg('Threes Warm-up ★','Start here if the 3 times table is new. Count the shapes in threes.','Count groups of 3 with support.',
   {t:'picsum',h:'A. Two groups of 3. Add them.',items:[[3,3,'circle'],[3,3,'star']]},
   BX('B. Count in threes. Fill in the gaps.',['3|{{6}}|9|{{12}}|15','15|{{18}}|21|{{24}}|27|{{30}}']),
   F('C. Add the threes.',['3 + 3 = {{6}}','3 + 3 + 3 = {{9}}','6 + 3 = {{9}}','9 + 3 = {{12}}','12 + 3 = {{15}}','15 + 3 = {{18}}'],3),
   CH('D. Circle the number you say when you count in threes.',[['',['5','6','7'],1],['',['10','11','12'],2],['',['13','14','15'],2]])),
  pg('Threes Challenge ★★★','Think carefully. Show your thinking.','Reason with the 3 times table: true or false, spot the mistake and puzzles.',
   CH('A. True or false?',[['5 × 3 = 15',0],['3 × 3 = 6',1],['24 is in the 3 times table.',0],['20 is in the 3 times table.',1],['4 × 3 is the same as 3 + 3 + 3 + 3.',0],['7 × 3 = 24',1]],TF),
   F('B. Spot the mistake. Write the right answer.',['Ali says 6 × 3 = 16. It should be {{18}}.','Sara counts 3, 6, 9, 11, 14. After 9 comes {{12}}.','Zain says 9 × 3 = 26. It should be {{27}}.'],1),
   F('C. Puzzles.',['I am in the 3 times table. I am between 20 and 23. I am {{21}}.','I am 3 more than 4 × 3. I am {{15}}.','Three friends share 27 sweets equally. Each gets {{9}}.'],1)),
  pg('Topic Test: Times table of 3 (1)','Answer every question. Ask a grown-up to mark it out of 26.','Check counting in threes and the 3 times table.',
   NO(band(26)),
   BX('1. Count in threes. (4 marks)',['3|6|{{9}}|{{12}}|15|{{18}}|21|{{24}}']),
   F('2. Answer the times facts. (8 marks)',['2 × 3 = {{6}}','5 × 3 = {{15}}','10 × 3 = {{30}}','4 × 3 = {{12}}','7 × 3 = {{21}}','3 × 3 = {{9}}','9 × 3 = {{27}}','6 × 3 = {{18}}'],4),
   F('3. Write as a times fact. (2 marks)',['3 + 3 + 3 + 3 + 3 = {{5}} × 3','3 + 3 = {{2}} × 3'],2),
   CH('4. Is it in the 3 times table? (4 marks)',[['15',0],['10',1],['24',0],['26',1]],YN)),
  pg('Topic Test: Times table of 3 (2)','Answer every question. Add up your marks from both pages.','Check missing numbers and word problems with threes.',
   F('5. Find the missing number. (4 marks)',['3 × {{4}} = 12','{{8}} × 3 = 24','3 × {{6}} = 18','{{10}} × 3 = 30'],2),
   WP('6. Word problems. (4 marks)',['A tricycle has 3 wheels. 4 tricycles have {{12}} wheels.','Ammi buys 3 mangoes for each child. She has 5 children. She buys {{15}} mangoes.','There are 18 pencils in packs of 3. There are {{6}} packs.','Hira jumps 3 steps at a time. After 7 jumps she is on step {{21}}.']),
   WR('How did I do? Write one 3 times table fact you know by heart.',['I know that ______________________.'])),
  pg('Word Mat: Times table of 3','Keep this mat on the table while you work. Read the facts together.','Know the 3 times table and the words for multiplying.',
   NO('<b>The 3 times table</b><br>1 × 3 = 3 · 2 × 3 = 6 · 3 × 3 = 9 · 4 × 3 = 12 · 5 × 3 = 15<br>6 × 3 = 18 · 7 × 3 = 21 · 8 × 3 = 24 · 9 × 3 = 27 · 10 × 3 = 30'),
   NO('<b>Count in threes</b>: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30'),
   NO('<b>Maths words</b><br><b>group</b>: things put together · <b>equal groups</b>: groups with the same number in each<br><b>times</b> (×): lots of, groups of · <b>multiply</b>: find the total of equal groups<br><b>repeated addition</b>: 3 + 3 + 3 is the same as 3 × 3 · <b>times table</b>: a list of times facts'),
   BK(['group','equal','times','multiply','threes','total','table','lots of']),
   DR('Draw 4 groups of 3 stars.',170))]);
 /* Maths: Number names to 50 */
 addPages('maths','Number names to 50',[
  pg('Number Names Warm-up ★','Start here if number names are new. Read, copy and match.','Read and write number names to 20 with support.',
   NO('0 zero · 1 one · 2 two · 3 three · 4 four · 5 five · 6 six · 7 seven · 8 eight · 9 nine · 10 ten<br>11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen · 16 sixteen · 17 seventeen · 18 eighteen · 19 nineteen · 20 twenty'),
   F('A. Copy the number name.',['6 = {{six}}','9 = {{nine}}','11 = {{eleven}}','15 = {{fifteen}}','18 = {{eighteen}}','20 = {{twenty}}'],2),
   MA('B. Match.',['3','8','12','17'],['three','eight','twelve','seventeen'])),
  pg('Number Names Challenge ★★★','Think carefully. Show your thinking.','Reason about number names to 50.',
   CH('A. True or false?',[['forty is spelt fourty.',1],['thirty-six is 36.',0],['fifty comes after forty-nine.',0],['twenty-two is bigger than thirty.',1],['fifteen is 50.',1]],TF),
   F('B. Spot the mistake. Write it correctly.',['47 = fourty-seven → {{forty-seven}}','25 = twenty five → {{twenty-five}}','15 = fiveteen → {{fifteen}}'],1),
   F('C. Puzzles. Write the answer in words.',['I am 10 more than thirty-two. {{forty-two}}','I am one less than fifty. {{forty-nine}}','I have 3 tens and 3 ones. {{thirty-three}}'],1)),
  pg('Topic Test: Number names to 50 (1)','Answer every question. Ask a grown-up to mark it out of 20.','Check writing number names to 50.',
   NO(band(20)),
   F('1. Write in words. (8 marks)',['20 = {{twenty}}','30 = {{thirty}}','40 = {{forty}}','50 = {{fifty}}','23 = {{twenty-three}}','37 = {{thirty-seven}}','44 = {{forty-four}}','19 = {{nineteen}}'],2),
   F('2. Write the number. (4 marks)',['thirty-one = {{31}}','forty-eight = {{48}}','twenty-six = {{26}}','fourteen = {{14}}'],2)),
  pg('Topic Test: Number names to 50 (2)','Answer every question. Add up your marks from both pages.','Check spelling and using number names.',
   CH('3. Circle the right spelling. (4 marks)',[['40',['forty','fourty'],0],['15',['fiveteen','fifteen'],1],['12',['twelve','twelf'],0],['50',['fifty','fivety'],0]]),
   F('4. Tens and ones. Write the name. (2 marks)',['4 tens and 5 ones = {{forty-five}}','2 tens and 8 ones = {{twenty-eight}}'],1),
   WP('5. Word problems. Write the answer in words. (2 marks)',['There are thirty children. Ten more come. Now there are {{forty}} children.','A book has forty-nine pages. The next page would be {{fifty}}.']),
   WR('How did I do? Write the number name you find hardest.',['The hardest one for me is ______________________.'])),
  pg('Word Mat: Number names to 50','Keep this mat on the table while you work. Read the words together.','Know the number names to 50.',
   NO('<b>The tens</b>: 10 ten · 20 twenty · 30 thirty · 40 forty · 50 fifty'),
   NO('<b>Building a name</b>: ten word + hyphen + ones word<br>21 twenty-one · 26 twenty-six · 34 thirty-four · 39 thirty-nine · 42 forty-two · 47 forty-seven'),
   NO('<b>11 to 19</b>: eleven · twelve · thirteen · fourteen · fifteen · sixteen · seventeen · eighteen · nineteen'),
   NO('<b>Tricky spellings</b>: forty (no u) · fifteen · fifty (fif, not five) · twelve · twenty · eight · eighteen'),
   BK(['twenty','thirty','forty','fifty','hyphen','tens','ones','number name']),
   DR('Write your favourite number from 20 to 50 in words and draw it as tens and ones.',150))]);
 /* Maths: Making 10 and fact families */
 addPages('maths','Making 10 and fact families',[
  pg('Make 10 Warm-up ★','Start here if bonds to 10 are new. Use your fingers.','Find bonds to 10 with support.',
   {t:'picsum',h:'A. Add the dots.',items:[[5,5,'circle'],[6,4,'star'],[8,2,'heart']]},
   F('B. Use your fingers. How many more make 10?',['9 + {{1}} = 10','7 + {{3}} = 10','5 + {{5}} = 10','4 + {{6}} = 10','2 + {{8}} = 10','0 + {{10}} = 10'],3),
   F('C. Take away from 10.',['10 − 1 = {{9}}','10 − 2 = {{8}}','10 − 5 = {{5}}'],3)),
  pg('Make 10 Challenge ★★★','Think carefully. Show your thinking.','Reason with bonds to 10, making 10 and fact families.',
   CH('A. True or false?',[['7 + 3 = 10',0],['8 + 5 = 12',1],['10 − 4 = 6',0],['9 + 6 = 10 + 5',0],['5, 9, 14 is a fact family.',0],['6 + 7 = 14',1]],TF),
   F('B. Spot the mistake. Write the right answer.',['Hamza says 9 + 7 = 15. It is {{16}}.','Zara says 13 − 5 = 9. It is {{8}}.','Ali says 8 + 4 = 10 + 3. It is 10 + {{2}}.'],1),
   F('C. Puzzles.',['Two numbers make 10. One is 4 more than the other. They are {{3}} and {{7}}.','I am a fact family with 6 and 11. My third number is {{5}}.','8 + ? = 6 + 9. The missing number is {{7}}.'],1)),
  pg('Topic Test: Making 10 and fact families (1)','Answer every question. Ask a grown-up to mark it out of 26.','Check bonds to 10 and adding by making 10.',
   NO(band(26)),
   F('1. Bonds to 10. (6 marks)',['4 + {{6}} = 10','9 + {{1}} = 10','{{3}} + 7 = 10','10 − 2 = {{8}}','10 − 5 = {{5}}','10 − 7 = {{3}}'],3),
   F('2. Add by making 10. (6 marks)',['9 + 3 = {{12}}','8 + 5 = {{13}}','7 + 6 = {{13}}','9 + 8 = {{17}}','8 + 7 = {{15}}','6 + 5 = {{11}}'],3),
   CH('3. Do they make 10? (4 marks)',[['3 and 7',0],['4 and 5',1],['8 and 2',0],['6 and 3',1]],YN)),
  pg('Topic Test: Making 10 and fact families (2)','Answer every question. Add up your marks from both pages.','Check fact families, counting on and back, and picture problems.',
   F('4. Complete the fact family 7, 5, 12. (4 marks)',['7 + 5 = {{12}}','5 + 7 = {{12}}','12 − 7 = {{5}}','12 − 5 = {{7}}'],2),
   F('5. Count on and count back. (2 marks)',['Start at 13. Count on 4. → {{17}}','Start at 15. Count back 6. → {{9}}'],1),
   WP('6. Picture problems. (4 marks)',['There are 9 birds on a wire. 4 more land. There are {{13}} birds.','Sana has 10 bangles. She gives 6 to her sister. She has {{4}} left.','8 red cars and 8 blue cars. There are {{16}} cars.','14 children are in the park. 5 go home. {{9}} are still in the park.']),
   WR('How did I do? Write one bond to 10 you know.',['______ + ______ = 10'])),
  pg('Word Mat: Making 10 and fact families','Keep this mat on the table while you work. Read the facts together.','Know bonds to 10, fact families and the words for adding and taking away.',
   NO('<b>Bonds to 10</b>: 0 + 10 · 1 + 9 · 2 + 8 · 3 + 7 · 4 + 6 · 5 + 5 · 6 + 4 · 7 + 3 · 8 + 2 · 9 + 1 · 10 + 0'),
   NO('<b>Make 10 to add</b>: 9 + 5 → 9 + 1 + 4 → 10 + 4 = 14 &nbsp; · &nbsp; 8 + 6 → 8 + 2 + 4 → 10 + 4 = 14'),
   NO('<b>A fact family</b> (3, 7, 10): 3 + 7 = 10 · 7 + 3 = 10 · 10 − 3 = 7 · 10 − 7 = 3'),
   {t:'numline'},
   NO('<b>Maths words</b>: <b>add</b>, plus, altogether, total · <b>take away</b>, minus, left · <b>count on</b>: go up the number line · <b>count back</b>: go down the number line · <b>bond</b>: two numbers that make a whole'),
   BK(['bond','make 10','add','take away','fact family','count on','count back','total']))]);
 /* English: Names and initials */
 addPages('g1-english','Names and initials',[
  pg('Names Warm-up ★','Start here if capital letters for names are new. Trace and copy.','Write names with a capital letter, with support.',
   NO('A name starts with a capital letter: <b>A</b>li, <b>S</b>ara, <b>H</b>amza, <b>L</b>ahore.'),
   F('A. Write the first letter as a capital.',['ali → {{A}}li','sara → {{S}}ara','zain → {{Z}}ain','hira → {{H}}ira','bilal → {{B}}ilal','noor → {{N}}oor'],3),
   CH('B. Circle the name written correctly.',[['',['ali','Ali'],1],['',['Sara','sara'],0],['',['lahore','Lahore'],1],['',['Monday','monday'],0]]),
   F('C. What is the first letter of each name?',['Hamza → {{H}}','Maryam → {{M}}','Usman → {{U}}'],3)),
  pg('Names Challenge ★★★','Think carefully. Find and fix the mistakes.','Use capitals, initials and end marks correctly.',
   CH('A. True or false?',[['The initials of Zara Ali are Z. A.',0],['Days of the week start with a small letter.',1],['Karachi needs a capital K.',0],['A question ends with a full stop.',1],['The word I is always a capital.',0]],TF),
   F('B. Find all the mistakes. Write each sentence correctly.',['my friend hira lives in multan. → {{My friend Hira lives in Multan.}}','we go to murree in june. → {{We go to Murree in June.}}','does ali have a cat called snowy → {{Does Ali have a cat called Snowy?}}'],1),
   F('C. Whose initials?',['F. A. could be Fatima {{Ali}} (choose: Ali, Raza).','My initials are T. M. My first name starts with {{T}}.'],1)),
  pg('Topic Test: Names and initials (1)','Answer every question. Ask a grown-up to mark it out of 20.','Check capital letters for names and initials.',
   NO(band(20)),
   F('1. Write each name correctly. (4 marks)',['hamza khan → {{Hamza Khan}}','sana tariq → {{Sana Tariq}}','peshawar → {{Peshawar}}','friday → {{Friday}}'],2),
   F('2. Write the initials. (4 marks)',['Sara Malik → {{S. M.}}','Omar Shah → {{O. S.}}','Ayan Butt → {{A. B.}}','Rida Javed → {{R. J.}}'],2),
   CH('3. Circle the word that needs a capital. (4 marks)',[['my dog rocky is brown.',['dog','rocky','brown'],1],['we visit quetta.',['visit','quetta','we'],1],['school is shut on sunday.',['school','shut','sunday'],2],['the boy is called adam.',['boy','called','adam'],2]])),
  pg('Topic Test: Names and initials (2)','Answer every question. Add up your marks from both pages.','Check statements, questions and writing sentences with names.',
   CH('4. Statement or question? (4 marks)',[['Where is my bag',1],['Ali has a kite',0],['Can you swim',1],['It is hot today',0]],['statement','question']),
   F('5. Write the sentence again correctly. (4 marks)',['sara is my sister. → {{Sara is my sister.}}','who is miss hina → {{Who is Miss Hina?}}'],1),
   WR('How did I do? Write your full name and your initials.',['My name is ______________________. My initials are ________.'])),
  pg('Word Mat: Names and initials','Keep this mat on the table while you work. Read the words together.','Know when to use capital letters, initials, full stops and question marks.',
   NO('<b>Capital letters for</b><br>names of people: Sara Khan · places: Lahore, Pakistan, Indus · days: Monday, Friday<br>months: June, December · pets: Snowy, Rocky · the word I · the start of every sentence'),
   NO('<b>Initials</b>: the first letter of each name, a capital and a full stop. Ali Raza → A. R. or A. Raza'),
   NO('<b>Days</b>: Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday'),
   NO('<b>End marks</b>: a statement tells (.) My name is Ali. · a question asks (?) What is your name?'),
   BK(['name','capital','initial','full stop','question mark','statement','question','place']),
   DR('Write your initials in big, bubbly capital letters and decorate them.',150))]);
 /* English: Ending sound t */
 addPages('g1-english','Ending sound t',[
  pg('Ending t Warm-up ★','Start here if ending sounds are new. Say, trace and write.','Hear and write the ending t with support.',
   NO('Say each word. The last sound is t: ca<b>t</b>, ha<b>t</b>, po<b>t</b>, nu<b>t</b>.'),
   FP('A. Look at the picture. Write the last letter.',[['cat','ca{{t}}'],['bat','ba{{t}}'],['hut','hu{{t}}'],['goat','goa{{t}}']],2),
   CH('B. Does it end in t? Circle yes or no.',[['hat',0],['sun',1],['net',0],['bed',1],['sit',0],['jam',1]],YN)),
  pg('Ending t Challenge ★★★','Think carefully. Find and fix the mistakes.','Use and spell t words in harder tasks.',
   CH('A. True or false?',[['cat ends in t.',0],['bed ends in t.',1],['hot and pot rhyme.',0],['carrot ends in t.',0],['drum ends in t.',1]],TF),
   F('B. Spot the mistake. Write the word correctly.',['The cad sat on the mat. → {{cat}}','I hid my han in the box. → {{hat}}','The nud fell from the tree. → {{nut}}'],1),
   F('C. Change one letter to make a t word.',['bed → be{{t}}','pan → pa{{t}}','hum → hu{{t}}','lid → li{{t}}'],2),
   F('D. Riddles. I end in t.',['I say meow. I am a {{cat}}.','You cook rice in me. I am a {{pot}}.'],1)),
  pg('Topic Test: Ending sound t (1)','Answer every question. Ask a grown-up to mark it out of 20.','Check hearing and writing the ending t.',
   NO(band(20)),
   FP('1. Look at the picture. Write the last letter. (4 marks)',[['cat','ca{{t}}'],['bed','be{{d}}'],['sun','su{{n}}'],['hut','hu{{t}}']],2),
   F('2. Make a word. (4 marks)',['c + at = {{cat}}','h + ot = {{hot}}','s + it = {{sit}}','n + ut = {{nut}}'],2),
   CH('3. Circle the ending sound. (4 marks)',[['pot',0],['red',1],['pen',2],['bat',0]],['t','d','n'])),
  pg('Topic Test: Ending sound t (2)','Answer every question. Add up your marks from both pages.','Check reading and spelling t words.',
   BK(['hat','pot','net','hut']),
   F('4. Fill in the t word. (4 marks)',['Wear a {{hat}} in the sun.','The fish is in the {{net}}.','Ammi cooks in a big {{pot}}.','The farmer lives in a {{hut}}.']),
   SO('5. Sort. (4 marks)',['ends in t','not t'],['mat','mud','bit','ten'],[0,1,0,1]),
   WR('How did I do? Write two t words you can spell.',['__________  __________'])),
  pg('Word Mat: Ending sound t','Keep this mat on the table while you work. Read the words together.','Know words that end in t and how t differs from d, m and n.',
   NO('<b>-at</b>: cat · hat · mat · bat · rat · sat &nbsp; <b>-et</b>: net · wet · pet · get<br><b>-it</b>: sit · bit · hit · kit &nbsp; <b>-ot</b>: pot · hot · dot · not &nbsp; <b>-ut</b>: nut · hut · cut · but'),
   NO('<b>Longer t words</b>: carrot · basket · rabbit · robot · goat · coat · parrot · elephant'),
   NO('<b>Listen to the end</b>: t (cat) · d (bed) · m (drum) · n (sun). Hold your throat: d buzzes, t does not.'),
   BK(['cat','hat','net','sit','pot','nut','hut','goat']),
   DR('Draw three things that end in t and label them.',170))]);
 /* Urdu: do-chashmi he and heavy words */
 addPages('g1-urdu','دو چشمی ھ اور بھاری الفاظ',[
  pg('آسان مشق ★|Warm-up ★','آہستہ آہستہ پڑھیں اور لکھیں۔','Join ھ with letters, with support.',
   NO('ب + ھ = بھ &nbsp; · &nbsp; پ + ھ = پھ &nbsp; · &nbsp; ت + ھ = تھ &nbsp; · &nbsp; ج + ھ = جھ &nbsp; · &nbsp; چ + ھ = چھ &nbsp; · &nbsp; گ + ھ = گھ'),
   F('الف۔ جوڑ کر لکھیں۔',['ب + ھ = {{بھ}}','ج + ھ = {{جھ}}','گ + ھ = {{گھ}}','پ + ھ = {{پھ}}'],2,1),
   FP('ب۔ تصویر دیکھیں۔ لفظ مکمل کریں۔',[['house','{{گھ}}ر'],['blossom','{{پھ}}ول'],['bear','{{بھ}}الو'],['elephant','ہا{{تھ}}ی']],2),
   F('ج۔ گنتی لکھیں۔',['۱ = {{ایک}}','۲ = {{دو}}','۳ = {{تین}}'],3,1)),
  pg('مشکل مشق ★★★|Challenge ★★★','غور سے سوچیں اور غلطی ٹھیک کریں۔','Find mistakes and reason about heavy words.',
   CH('الف۔ صحیح یا غلط؟',[['ب اور ھ مل کر بھ بنتے ہیں۔',0],['ہاتھی میں بھاری آواز ہے۔',0],['کتاب میں بھاری آواز ہے۔',1],['پانچ کے بعد چار آتا ہے۔',1],['چھ + و = چھو',0]],['صحیح','غلط']),
   F('ب۔ غلطی ٹھیک کر کے لکھیں۔',['ہاتہی → {{ہاتھی}}','گہر → {{گھر}}','پہول → {{پھول}}','ڈہول → {{ڈھول}}'],2,1),
   F('ج۔ ھ ہٹا کر نیا لفظ بنائیں۔',['پھل → {{پل}}','دھن → {{دن}}'],2,1)),
  pg('امتحان: دو چشمی ھ (۱)|Topic Test (1)','سب سوال کریں۔ کل نمبر ۲۰۔','Check joining and breaking heavy letters.',
   NO('نمبر: ______ / ۲۰ &nbsp; ★ ۰ تا ۹ مزید مشق کریں &nbsp; ★★ ۱۰ تا ۱۵ شاباش &nbsp; ★★★ ۱۶ تا ۲۰ بہت خوب!'),
   F('۱۔ جوڑ کر لکھیں۔ (۴ نمبر)',['بھ + ا = {{بھا}}','پھ + و = {{پھو}}','تھ + ی = {{تھی}}','چھ + ے = {{چھے}}'],2,1),
   F('۲۔ توڑ کر لکھیں۔ (۴ نمبر)',['جھا = {{ج + ھ + ا}}','ٹھو = {{ٹ + ھ + و}}','بھی = {{ب + ھ + ی}}','تھے = {{ت + ھ + ے}}'],2,1),
   F('۳۔ گنتی لفظوں میں لکھیں۔ (۴ نمبر)',['۲ = {{دو}}','۴ = {{چار}}','۵ = {{پانچ}}','۳ = {{تین}}'],2,1)),
  pg('امتحان: دو چشمی ھ (۲)|Topic Test (2)','سب سوال کریں۔ دونوں صفحوں کے نمبر جمع کریں۔','Check naming pictures and finding heavy words.',
   BK(['ہاتھی','ڈھول','جھاگ','بھالو']),
   FP('۴۔ تصویر دیکھ کر نام لکھیں۔ (۴ نمبر)',[['elephant','{{ہاتھی}}'],['drum','{{ڈھول}}'],['bubbles','{{جھاگ}}'],['bear','{{بھالو}}']],2),
   CH('۵۔ بھاری آواز والے لفظ پر دائرہ لگائیں۔ (۴ نمبر)',[['',['گھوڑا','بکری'],0],['',['مور','دودھ'],1],['',['چھتری','قلم'],0],['',['انار','کھیرا'],1]]),
   WR('میں نے کیسا کیا؟ ایک بھاری لفظ لکھیں جو آپ کو آتا ہے۔',['مجھے یہ لفظ آتا ہے: ______________'])),
  pg('الفاظ کی تختی|Word Mat','کام کرتے وقت یہ تختی سامنے رکھیں۔ مل کر پڑھیں۔','Know the heavy letters, their joins and Urdu counting to five.',
   NO('<b>بھاری حروف</b>: بھ · پھ · تھ · ٹھ · جھ · چھ · دھ · ڈھ · کھ · گھ'),
   NO('<b>ا کے ساتھ</b>: بھا · پھا · تھا · ٹھا · جھا · چھا &nbsp; <b>و کے ساتھ</b>: بھو · پھو · تھو · ٹھو · جھو · چھو<br><b>ی کے ساتھ</b>: بھی · پھی · تھی · ٹھی · جھی · چھی &nbsp; <b>ے کے ساتھ</b>: بھے · پھے · تھے · ٹھے · جھے · چھے'),
   NO('<b>بھاری الفاظ</b>: ہاتھی · ہاتھ · ڈھول · جھاگ · بھالو · گوبھی · گھر · گھوڑا · پھول · دودھ · چھتری · مچھلی'),
   NO('<b>گنتی</b>: ۱ ایک · ۲ دو · ۳ تین · ۴ چار · ۵ پانچ'),
   BK(['دو چشمی ھ','بھاری','جوڑ','توڑ','ہاتھی','ڈھول']),
   DR('ایک بھاری لفظ کی تصویر بنائیں اور نام لکھیں۔',150))]);
});

/* P3a top-ups: fill each new page to 0.75 or more */
DEPTH.push(()=>{
 const M=(sid,T,title,...b)=>{const p=PAGES[sid].find(x=>x.topic===T&&x.title===title);if(p)p.blocks.push(...b);else console.warn('depth: no page',sid,T,title)};
 let S='maths',T='Times table of 3';
 M(S,T,'Groups of 3',CT('Count the shapes. Write how many.',[[6,'star'],[9,'circle'],[12,'heart'],[3,'square']]),
  WP('',['There are 2 groups of 3 birds. There are {{6}} birds.','There are 4 groups of 3 cars. There are {{12}} cars.']));
 M(S,T,'Count in Threes',CH('C. Which number comes next?',[['3, 6, 9, ___',['10','12','11'],1],['18, 21, 24, ___',['25','26','27'],2],['30, 27, 24, ___',['21','22','23'],0],['9, 12, 15, ___',['16','18','17'],1]]),
  WP('D. Count in threes to solve.',['Hamza puts 3 stickers on each page. After 5 pages he has used {{15}} stickers.','A frog jumps 3 steps each time. After 4 jumps it is on step {{12}}.','Count back in threes from 30. The fourth number you say is {{21}}.']));
 M(S,T,'Add Threes',CH('Circle the times fact that matches.',[['3 + 3 + 3',['3 × 3','2 × 3','4 × 3'],0],['3 + 3 + 3 + 3 + 3 + 3 + 3',['6 × 3','7 × 3','8 × 3'],1],['3 + 3 + 3 + 3',['4 × 3','5 × 3','3 × 4 + 3'],0]]),
  WP('',['Sara makes 3 groups of 3 beads. She adds 3 + 3 + 3 = {{9}} beads.','Ali has 5 boxes with 3 pens in each. 5 × 3 = {{15}} pens.','There are 8 groups of 3 children. 8 × 3 = {{24}} children.']));
 M(S,T,'The 3 Times Table',BX('C. Count back in threes.',['30|27|{{24}}|21|{{18}}|15|{{12}}|9|{{6}}|3']),
  WP('D. Use the table to solve.',['How many legs do 4 three-legged stools have? {{12}}','Each pack has 3 juice boxes. How many juice boxes are in 9 packs? {{27}}','Ammi buys 3 eggs a day. How many eggs does she buy in 6 days? {{18}}']));
 M(S,T,'Picture Threes',WP('Now try these without pictures.',['A clover leaf has 3 parts. 3 clover leaves have {{9}} parts.','Each child has 3 crayons. 8 children have {{24}} crayons.','Each vase has 3 roses. 10 vases have {{30}} roses.','Each plate has 3 samosas. 9 plates have {{27}} samosas.']),
  F('Write the times fact.',['4 bunches of 3 cherries: {{4}} × 3 = {{12}}','6 cards of 3 stars: {{6}} × 3 = {{18}}'],1));
 M(S,T,'Missing Numbers',CH('C. Circle the missing number.',[['3 × ___ = 9',['2','3','4'],1],['___ × 3 = 27',['8','9','7'],1],['3 × ___ = 21',['7','6','8'],0],['___ × 3 = 15',['4','5','6'],1],['3 × ___ = 24',['7','9','8'],2],['___ × 3 = 6',['2','3','1'],0]]),
  WP('D. Find the missing number.',['Some bags have 3 oranges each. There are 12 oranges. There are {{4}} bags.','Each car has 3 children in the back. There are 18 children. There are {{6}} cars.']));
 M(S,T,'Threes Word Problems',WP('More problems.',['A shop has 3 fans on each shelf. There are 8 shelves. There are {{24}} fans.','Zara has 30 beads. She makes bracelets with 3 beads each. She makes {{10}} bracelets.','Bilal walks 3 rounds of the park each day. In 4 days he walks {{12}} rounds.']));
 M(S,T,'In the 3 Times Table?',SO('Sort the numbers.',['in the 3 times table','not in the 3 times table'],['6','10','12','16','18','22','24','28'],[0,1,0,1,0,1,0,1]));
 M(S,T,'Twos and Threes',WP('C. Twos or threes?',['Bicycles have 2 wheels. 5 bicycles have {{10}} wheels.','Rickshaws have 3 wheels. 5 rickshaws have {{15}} wheels.']),
  F('D. Count in twos and in threes.',['Twos: 2, 4, 6, {{8}}, {{10}}, {{12}}','Threes: 3, 6, 9, {{12}}, {{15}}, {{18}}','Which numbers are in both lists? {{6}} and {{12}}'],1));
 M(S,T,'Exit Ticket',CH('True or false?',[['4 × 3 = 12',0],['8 × 3 = 21',1],['27 is in the 3 times table.',0],['3 + 3 + 3 = 3 × 3',0]],TF),
  WP('',['There are 7 tricycles. Each has 3 wheels. There are {{21}} wheels.','24 children stand in rows of 3. There are {{8}} rows.']));
 M(S,T,'Threes Warm-up ★',F('E. Join the dots in order: 3, 6, 9 … Write the missing numbers.',['3, 6, {{9}}, 12, {{15}}','21, {{24}}, 27, {{30}}'],1));
 M(S,T,'Threes Challenge ★★★',CH('D. Is 31 in the 3 times table?',[['31',1]],YN),WR('Why?',['______________________________________']));
 M(S,T,'Topic Test: Times table of 3 (1)',DR('Working space: draw groups to help you.',120));
 M(S,T,'Topic Test: Times table of 3 (2)',DR('Working space',150));
 M(S,T,'Word Mat: Times table of 3',NO('<b>Patterns</b>: the 3 times table goes odd, even, odd, even: 3, 6, 9, 12, 15 … &nbsp; 10 × 3 = 30 is the same as 3 tens.'));

 T='Number names to 50';
 M(S,T,'The Tens',F('Write the tens in order.',['ten, {{twenty}}, thirty, {{forty}}, fifty','fifty, {{forty}}, thirty, {{twenty}}, ten'],1),
  CH('Circle the right number.',[['thirty',['13','30','33'],1],['fifty',['15','50','55'],1],['twenty',['12','20','22'],1],['forty',['14','40','44'],1]]),
  WP('',['Ali has two tens. He has {{twenty}} (write in words).','Sara has five tens. She has {{fifty}} (write in words).']));
 M(S,T,'Twenty-one to Twenty-nine',CH('Circle the right name.',[['25',['twenty-five','fifty-two'],0],['28',['twenty-eight','eighty-two'],0],['23',['thirty-two','twenty-three'],1],['21',['twenty-one','twelve'],0]]),
  WR('Write the numbers 21 to 25 in words.',['______________________________________','______________________________________']));
 M(S,T,'Thirty-one to Thirty-nine',F('Write the number.',['thirty-two = {{32}}','thirty-seven = {{37}}','thirty-nine = {{39}}','thirty-one = {{31}}'],2),
  WP('',['There are thirty-five chairs in the hall. Write the number: {{35}}','Dada is thirty-eight years younger than his father. Write 38 in words: {{thirty-eight}}']));
 M(S,T,'Forty-one to Fifty',F('Write the number.',['forty-three = {{43}}','forty-seven = {{47}}','forty-five = {{45}}','forty-nine = {{49}}'],2),
  WP('',['A bus has forty-four seats. Write the number: {{44}}','There are 46 mangoes in a crate. Write the number in words: {{forty-six}}']),
  NO('Remember: forty-one to forty-nine all start with forty, with no u.'));
 M(S,T,'Words to Numbers',CH('Circle the bigger number.',[['thirty-one or thirteen',['thirty-one','thirteen'],0],['forty-two or twenty-four',['forty-two','twenty-four'],0],['nineteen or ninety',['nineteen','ninety'],1],['fifty or fifteen',['fifty','fifteen'],0]]),
  F('Order these from smallest to biggest. Write the numbers.',['forty, fourteen, twenty-four → {{14}}, {{24}}, {{40}}','thirty-five, fifty-three, twenty-nine → {{29}}, {{35}}, {{53}}'],1));
 M(S,T,'Match the Names',MA('Match again.',['48','21','36','40'],['forty-eight','twenty-one','thirty-six','forty']),
  F('Write in words.',['39 = {{thirty-nine}}','45 = {{forty-five}}'],1));
 M(S,T,'Spot the Spelling',F('Write the right spelling.',['fourty → {{forty}}','fiveteen → {{fifteen}}','twelf → {{twelve}}','thirtean → {{thirteen}}'],2),
  WR('Write these tricky words three times each.',['forty: ____________  ____________  ____________','fifty: ____________  ____________  ____________']));
 M(S,T,'Tens and Ones in Words',CH('Circle the right tens and ones.',[['forty-three',['4 tens 3 ones','3 tens 4 ones'],0],['thirty-four',['4 tens 3 ones','3 tens 4 ones'],1],['twenty-nine',['2 tens 9 ones','9 tens 2 ones'],0],['fifty',['5 tens 0 ones','0 tens 5 ones'],0]]),
  F('Fill in the tens and ones.',['forty-six = {{4}} tens and {{6}} ones','twenty-one = {{2}} tens and {{1}} one','thirty-eight = {{3}} tens and {{8}} ones','fifty = {{5}} tens and {{0}} ones'],1));
 M(S,T,'Number Name Stories',WP('More stories.',['Sana counts forty-one birds. Then one more comes. Now there are {{42}} ({{forty-two}}) birds.','A box holds twenty-five eggs. Another box holds twenty-five eggs. Together they hold {{50}} ({{fifty}}) eggs.','There are thirty-six cars. Six drive away. {{30}} ({{thirty}}) cars are left.']));
 M(S,T,'Exit Ticket',CH('Circle the right spelling.',[['40',['fourty','forty'],1],['50',['fifty','fivety'],0],['15',['fifteen','fiveteen'],0]]),
  F('Write the number before and after in words.',['___ 30 ___ → {{twenty-nine}}, {{thirty-one}}','___ 45 ___ → {{forty-four}}, {{forty-six}}'],1));
 M(S,T,'Number Names Warm-up ★',F('C. Write the number.',['ten = {{10}}','fourteen = {{14}}','nineteen = {{19}}','seven = {{7}}'],2));
 M(S,T,'Number Names Challenge ★★★',F('D. Write the number names in order, smallest first.',['forty, fourteen, four → {{four, fourteen, forty}}','thirty-two, twenty-three, thirteen → {{thirteen, twenty-three, thirty-two}}'],1));
 M(S,T,'Topic Test: Number names to 50 (1)',WR('Practice space: write any three numbers from 21 to 50 in words.',['______________________________________','______________________________________','______________________________________']),DR('Working space',120));
 M(S,T,'Word Mat: Number names to 50',NO('<b>Counting in tens</b>: ten · twenty · thirty · forty · fifty. Read 30 + 7 as thirty-seven.'));

 T='Making 10 and fact families';
 M(S,T,'Make 10',CH('Do they make 10? Circle yes or no.',[['4 and 6',0],['3 and 8',1],['5 and 5',0],['2 and 7',1],['9 and 1',0],['6 and 3',1]],YN),
  WP('',['Ali has 7 marbles. How many more does he need to have 10? {{3}}','There are 10 seats. 4 are full. {{6}} seats are empty.']));
 M(S,T,'Dots to 10',{t:'picsum',h:'C. Add the dots.',items:[[2,8,'heart'],[6,4,'square']]},
  F('D. Find all the bonds to 10.',['0 + {{10}}','1 + {{9}}','2 + {{8}}','3 + {{7}}','4 + {{6}}','5 + {{5}}'],3),
  WP('',['A ten frame has 10 boxes. 8 have counters. {{2}} are empty.']));
 M(S,T,'Add by Making 10',WP('Solve by making 10.',['Hamza has 9 cards. He gets 5 more. He has {{14}} cards.','There are 8 girls and 7 boys. There are {{15}} children.','A hen lays 6 eggs on Monday and 7 on Tuesday. She lays {{13}} eggs.','Sara reads 9 pages and then 6 more. She reads {{15}} pages.']),
  NO('Make 10 first: which number needs only a little more to reach 10? Start with that one.'));
 M(S,T,'Make 10 to Add',CH('C. Circle the right answer.',[['9 + 5',['13','14','15'],1],['8 + 6',['14','13','12'],0],['7 + 8',['16','14','15'],2],['6 + 7',['13','12','14'],0],['9 + 9',['17','18','19'],1]]),
  WP('D. Word problems.',['There are 8 red balloons and 5 blue balloons. There are {{13}} balloons.','Zain scores 7 goals and Bilal scores 6. Together they score {{13}} goals.','Ammi buys 9 apples and 4 pears. She buys {{13}} fruits.']));
 M(S,T,'Take Away From 10',WP('Solve.',['There are 10 birds on a tree. 3 fly away. {{7}} birds are left.','Hira has 10 sweets. She eats 4. She has {{6}} left.','There are 20 children. 5 go home. {{15}} are left.','A box has 10 crayons. 8 are used up. {{2}} are left.']),
  CH('Circle the bond that helps.',[['10 − 6 = ?',['6 + 4 = 10','5 + 5 = 10'],0],['10 − 3 = ?',['3 + 7 = 10','2 + 8 = 10'],0]]));
 M(S,T,'Fact Families',F('Family: 5, 5, 10',['5 + 5 = {{10}}','10 − 5 = {{5}}'],2),
  WP('Use the family to solve.',['There are 10 children. 3 are boys. {{7}} are girls.','There are 7 girls and 3 boys. There are {{10}} children.']),
  WR('Draw a fact family house for 1, 9 and 10. Write the four facts.',['______________  ______________','______________  ______________']));
 M(S,T,'Bigger Fact Families',F('Family: 7, 4, 11',['7 + 4 = {{11}}','4 + 7 = {{11}}','11 − 7 = {{4}}','11 − 4 = {{7}}'],2),
  WP('Use a fact family.',['There are 14 cakes. 6 are chocolate. {{8}} are not chocolate.','8 + 6 = 14, so 14 − 8 = {{6}}.']));
 M(S,T,'Count On and Count Back',WP('Solve by counting on or back.',['Bilal is on step 12. He climbs 5 more. He is on step {{17}}.','The bus has 15 people. 4 get off. {{11}} people are on the bus.','Sara has 8 stickers. She gets 6 more. She has {{14}} stickers.','There are 19 fish. 7 swim away. {{12}} are left.']),
  F('Count back from 20 in ones.',['20, 19, {{18}}, {{17}}, 16, {{15}}, 14, {{13}}'],1));
 M(S,T,'Picture Problems',WP('Make your own: read and solve.',['A garden has 9 roses and 8 tulips. There are {{17}} flowers.','There are 16 cars in a car park. 9 drive away. {{7}} cars are left.']),
  DR('Draw a picture for: 6 + 5 = 11',170));
 M(S,T,'Exit Ticket',CH('True or false?',[['4 + 6 = 10',0],['9 + 4 = 14',1],['10 − 3 = 7',0],['13 − 5 = 8',0]],TF),
  WP('',['There are 9 boys and 6 girls. There are {{15}} children.','There are 12 pears. 7 are eaten. {{5}} are left.']),
  DR('Show how you made 10 for 8 + 5.',150));
 M(S,T,'Make 10 Warm-up ★',F('D. Count on.',['5, 6, 7, {{8}}, {{9}}, {{10}}','10, 11, 12, {{13}}, {{14}}'],1),
  CH('E. Circle the pair that makes 10.',[['',['3 and 7','3 and 6'],0],['',['8 and 1','8 and 2'],1],['',['5 and 5','5 and 4'],0]]),
  DR('Draw 10 dots: 6 red and 4 blue.',80));
 M(S,T,'Topic Test: Making 10 and fact families (1)',DR('Working space: draw dots or a number line.',130));
 M(S,T,'Word Mat: Making 10 and fact families',NO('<b>Doubles</b>: 5 + 5 = 10 · 6 + 6 = 12 · 7 + 7 = 14 · 8 + 8 = 16 · 9 + 9 = 18 · 10 + 10 = 20'),DR('Draw a ten frame and show 7 + 3.',140));

 S='g1-english';T='Names and initials';
 M(S,T,'Names Need Capitals',F('Write the name with a capital letter.',['noor → {{Noor}}','usman → {{Usman}}','fatima → {{Fatima}}','adam → {{Adam}}'],2),
  WP('',['My teacher is called miss hina. Write her name correctly: {{Miss Hina}}','My cousin is called taha ali. Write his name correctly: {{Taha Ali}}']));
 M(S,T,'Write the Name Correctly',CH('Circle the name written correctly.',[['',['Ayan Malik','ayan Malik','Ayan malik'],0],['',['rida javed','Rida Javed','Rida javed'],1],['',['Mr ahmed','mr Ahmed','Mr Ahmed'],2],['',['Dr Saima','dr saima','Dr saima'],0]]),
  F('Write these names correctly.',['mr hassan → {{Mr Hassan}}','dr sana → {{Dr Sana}}','uncle bilal → {{Uncle Bilal}}','aunty sara → {{Aunty Sara}}'],2));
 M(S,T,'What Is an Initial?',CH('Circle the right initials.',[['Hamza Iqbal',['H. I.','h. i.','H I'],0],['Maryam Butt',['M B','M. B.','m. b.'],1],['Ali Raza',['A. R.','A. r.','a. R.'],0]]),
  F('Whose initials? Write the name.',['S. K. → Sara {{Khan}}','A. R. → Ali {{Raza}}'],2));
 M(S,T,'Initials With a Name',F('Write the full initials.',['Ayan Malik → {{A. M.}}','Sana Tariq → {{S. T.}}','Omar Shah → {{O. S.}}','Rida Javed → {{R. J.}}'],2),
  WP('',['A letter is for Mr Imran Ali. On the envelope it says Mr I. {{Ali}}.']));
 M(S,T,'Who Is It?',CH('Circle the name that matches the initials.',[['Z. A.',['Zain Ahmed','Ali Zain'],0],['M. K.',['Kamran Malik','Mariam Khan'],1],['H. S.',['Hassan Shah','Sana Hassan'],0]]));
 M(S,T,'Names of Places',F('Write the names of these places with capitals.',['the river indus → the River {{Indus}}','the city of peshawar → the city of {{Peshawar}}'],1),
  WR('Write the name of your city and your country.',['My city: ______________________','My country: ______________________']));
 M(S,T,'Days, Months and Pets',F('Write these correctly.',['tuesday → {{Tuesday}}','march → {{March}}','my parrot mithu → my parrot {{Mithu}}','december → {{December}}'],2),
  WR('Write the name of a pet you would like and the day you would buy it.',['My pet: ______________________ Day: ______________']));
 M(S,T,'Fix the Sentence',CH('Circle the sentence with the right capitals.',[['',['we visited karachi in june.','We visited Karachi in June.'],1],['',['My dog is called Rocky.','my dog is called rocky.'],0],['',['ali and i play on sunday.','Ali and I play on Sunday.'],1]]),
  F('Fix these too.',['zara lives in quetta. → {{Zara lives in Quetta.}}','my birthday is in may. → {{My birthday is in May.}}'],1));
 M(S,T,'Statement or Question?',WR('Turn each statement into a question.',['Ali is your brother. → Is ______________________?','It is raining. → Is ______________________?']));
 M(S,T,'All About Me',DR('Draw yourself and write your initials on your T-shirt.',190));
 M(S,T,'Names Warm-up ★',WR('D. Copy the names neatly.',['Ali   Sara   Lahore','Monday   Pakistan']));
 M(S,T,'Names Challenge ★★★',CH('D. Statement or question?',[['Is Lahore a big city',1],['Murree is cold in winter',0],['Who lives in Quetta',1]],['statement','question']));
 M(S,T,'Topic Test: Names and initials (1)',WR('Practice space: write your full name and your initials.',['______________________________________']));
 M(S,T,'Topic Test: Names and initials (2)',F('Practice (no marks): add . or ?',['Where is Hamza{{?}}','Hamza is at home{{.}}'],1),DR('Write a name label for your school bag, with your initials.',150));
 M(S,T,'Word Mat: Names and initials',NO('<b>Months</b>: January · February · March · April · May · June · July · August · September · October · November · December'));

 T='Ending sound t';
 M(S,T,'Listen for t',CH('Does it end in t? Circle yes or no.',[['bat',0],['bed',1],['nut',0],['pen',1],['kit',0],['jam',1]],YN),
  WR('Say and write two words that end in t.',['__________   __________']));
 M(S,T,'Ends With t',CH('Circle the t word.',[['',['cat','cap','can'],0],['',['pen','pet','peg'],1],['',['hut','hug','hum'],0],['',['dog','dot','don'],1]]),
  WR('Write a sentence with the word hat.',['______________________________________']));
 M(S,T,'The -at Family',CH('Circle the -at word.',[['',['rat','rag'],0],['',['map','mat'],1],['',['fat','fan'],0],['',['pan','pat'],1]]),
  WR('Write two -at words of your own.',['__________   __________']));
 M(S,T,'-et, -it, -ot, -ut',F('Fill in the word.',['The rain made me {{wet}}.','The soup is very {{hot}}.','Ammi will {{cut}} the cake.','Please {{sit}} down.'],1),
  BK(['wet','hot','cut','sit']));
 M(S,T,'t or d?',F('Write t or d.',['ca_ (a pet that says meow) → {{t}}','be_ (you sleep in it) → {{d}}','ho_ (like the sun) → {{t}}','re_ (a colour) → {{d}}'],1));
 M(S,T,'t, d, m or n?',F('Write the last letter.',['pe_ (you write with it) → {{n}}','ha_ (you wear it) → {{t}}','dru_ (you bang it) → {{m}}','be_ (you sleep in it) → {{d}}'],1),
  NO('Look and listen: t is a puff, d buzzes, m closes your lips, n hums in your nose.'));
 M(S,T,'Picture Words',WR('Choose two picture words. Write a sentence for each.',['______________________________________','______________________________________']));
 M(S,T,'Sort the Endings',CH('Circle the word that ends in t.',[['',['mud','mat','man'],1],['',['pot','pod','pom'],0],['',['ten','ted','tet'],2]]));
 M(S,T,'The Hot Hut',CH('True or false?',[['Pat is a dog.',1],['The hut was hot.',0],['Pat put her feet in a pot.',0]],TF));
 M(S,T,'Write Your Own',CH('Circle the word that rhymes.',[['cat',['hat','cap'],0],['pot',['pop','dot'],1],['net',['wet','web'],0]]));
 M(S,T,'Ending t Warm-up ★',F('C. Copy the t words.',['cat → {{cat}}','hot → {{hot}}','sit → {{sit}}'],3),WR('D. Write one t word.',['__________']));
 M(S,T,'Topic Test: Ending sound t (1)',WR('Practice space: write three t words.',['__________   __________   __________']));
 M(S,T,'Topic Test: Ending sound t (2)',DR('Draw a t word and write it.',150));
 M(S,T,'Word Mat: Ending sound t',NO('<b>t or d?</b> cat / cad · bet / bed · hit / hid · not / nod'));

 S='g1-urdu';T='دو چشمی ھ اور بھاری الفاظ';
 M(S,T,'دو چشمی ھ',CH('صحیح جوڑ پر دائرہ لگائیں۔',[['ب + ھ',['بھ','بہ'],0],['ک + ھ',['کہ','کھ'],1],['گ + ھ',['گھ','گہ'],0],['چ + ھ',['چہ','چھ'],1]]));
 M(S,T,'ھ اور ا',CH('صحیح لفظ پر دائرہ لگائیں۔',[['',['بھالو','بالو'],0],['',['جاڑو','جھاڑو'],1],['',['چھاتا','چاتا'],0]]),
  WR('بھا، تھا، جھا، چھا والا ایک ایک لفظ لکھیں۔',['____________________________________']));
 M(S,T,'ھ اور و',CH('صحیح لفظ پر دائرہ لگائیں۔',[['',['پول','پھول'],1],['',['جھولا','جولا'],0],['',['چھوٹا','چوٹا'],0]]),
  WR('پھول اور جھولا خوش خط لکھیں۔',['____________________________________']));
 M(S,T,'ھ اور ی',CH('صحیح لفظ پر دائرہ لگائیں۔',[['',['ہاتی','ہاتھی'],1],['',['گوبھی','گوبی'],0],['',['ساتھی','ساتی'],0]]),
  WR('ہاتھی اور گوبھی خوش خط لکھیں۔',['____________________________________']));
 M(S,T,'ھ اور ے',WR('مجھے اور اچھے خوش خط لکھیں۔',['____________________________________']));
 M(S,T,'توڑ اور جوڑ',WR('اپنی پسند کا ایک بھاری لفظ لکھیں اور اسے توڑ کر لکھیں۔',['____________ = ____________________']));
 M(S,T,'تصویر دیکھ کر نام لکھیں',CH('صحیح مطلب چنیں۔',[['ہاتھی',['بڑا جانور، لمبی سونڈ','چھوٹا پرندہ'],0],['ڈھول',['بجانے کی چیز','کھانے کی چیز'],0]]));
 M(S,T,'کتنے ہیں؟',F('گنتی مکمل کریں۔',['ایک، دو، {{تین}}، چار، {{پانچ}}','پانچ، {{چار}}، تین، {{دو}}، ایک'],1,1));
 M(S,T,'آسان مشق ★',WR('د۔ بھ اور گھ خوش خط لکھیں۔',['____________________________________']));
 M(S,T,'مشکل مشق ★★★',WR('د۔ دو بھاری لفظوں سے ایک جملہ بنائیں۔',['____________________________________']));
 M(S,T,'امتحان: دو چشمی ھ (۱)',WR('مشق کی جگہ: کوئی تین بھاری لفظ لکھیں۔',['____________   ____________   ____________']));
 M(S,T,'الفاظ کی تختی',NO('<b>یاد رکھیں</b>: بھاری آواز کے لیے دو چشمی ھ لکھیں (ہاتھی)، ہ نہیں (ہاتہی)۔'));
});
DEPTH.push(()=>{
 const M=(sid,T,title,...b)=>{const p=PAGES[sid].find(x=>x.topic===T&&x.title===title);if(p)p.blocks.push(...b);else console.warn('depth: no page',sid,T,title)};
 let S='g1-english',T='Names and initials';
 M(S,T,'What Is an Initial?',CH('Is the initial written correctly?',[['S. K.',0],['a. r.',1],['H M',1],['N. F.',0]],['right','wrong']));
 M(S,T,'Initials With a Name',CH('Circle the right way to write it.',[['Sara Khan',['S. Khan','s. Khan','S Khan'],0],['Bilal Shah',['B. shah','B. Shah','b. Shah'],1],['Noor Ali',['N. Ali','N Ali','n. ali'],0]]),
  WR('Write your name with your first initial, like A. Raza.',['______________________']));
 M(S,T,'Names of Places',CH('Place or not a place?',[['Lahore',0],['table',1],['Pakistan',0],['pencil',1]],['place','not a place']));
 M(S,T,'Days, Months and Pets',CH('Circle the day.',[['',['Monday','monkey','money'],0],['',['frog','Friday','fruit'],1]]));
 M(S,T,'Statement or Question?',F('Add . or ?',['Can you see the moon{{?}}','The moon is round{{.}}'],1));
 M(S,T,'All About Me',CH('Circle the words that need capitals in a form.',[['',['my name','Lahore','school bag'],1],['',['Monday','pencil','lunch'],0]]));
 M(S,T,'Names Warm-up ★',F('E. Write the first letter as a capital.',['pakistan → {{P}}akistan','friday → {{F}}riday'],2));
 M(S,T,'Topic Test: Names and initials (1)',DR('Working space',90));
 T='Ending sound t';
 M(S,T,'-et, -it, -ot, -ut',WR('Write one word for each: -et, -it, -ot, -ut.',['______  ______  ______  ______']));
 M(S,T,'Picture Words',CH('Circle the right spelling.',[['',['carot','carrot'],1],['',['rabbit','rabit'],0],['',['basket','baskit'],0]]));
 M(S,T,'The Hot Hut',DR('Draw Pat the cat in her hut.',120));
 M(S,T,'Write Your Own',F('Finish the rhyme with a t word.',['The cat sat on the {{mat}}.','The pot is very {{hot}}.'],1));
 M(S,T,'Word Mat: Ending sound t',NO('<b>Rhymes</b>: cat, hat, mat · pot, hot, dot · net, wet, pet · nut, hut, cut'),DR('Write a silly sentence with three t words.',110));
 S='maths';T='Number names to 50';
 M(S,T,'Exit Ticket',WP('',['There are forty children and two teachers on a trip. There are {{42}} people.']),DR('Write a number from 30 to 50 in words and draw it as tens and ones.',120));
 M(S,T,'Number Names Warm-up ★',WR('D. Copy: twenty, thirty, forty, fifty.',['______________________________________']));
 M(S,T,'Topic Test: Number names to 50 (2)',DR('Working space',100));
 T='Making 10 and fact families';
 M(S,T,'Topic Test: Making 10 and fact families (1)',NO('Tip: for 8 + 4, think 8 + 2 = 10, then 10 + 2 = 12.'));
 M(S,T,'Topic Test: Making 10 and fact families (2)',DR('Working space',80));
 S='g1-urdu';T='دو چشمی ھ اور بھاری الفاظ';
 M(S,T,'توڑ اور جوڑ',CH('صحیح جوڑ پر دائرہ لگائیں۔',[['پ + ھ + و',['پھو','پو'],0],['ج + ھ + ی',['جی','جھی'],1],['ت + ھ + ا',['تھا','تا'],0]]));
 M(S,T,'گنتی ایک تا پانچ',CH('صحیح گنتی پر دائرہ لگائیں۔',[['۳',['تین','چار'],0],['۵',['دو','پانچ'],1]]));
 M(S,T,'کتنے ہیں؟',CH('کون سا زیادہ ہے؟',[['',['تین','پانچ'],1],['',['چار','دو'],0]]));
});

/* P3: Grade 1 Term 2 Practice Papers, matched to the LGS December syllabus (references/lgs-grade1-december-2026.md).
   10 pages each (P3, then P3b), marks on every question, score and star bands on page 1. Original questions only. */
DEPTH.push(({addPaper})=>{
 const SC=n=>NO(`Score: ______ / ${n}<br>★ 0 to ${Math.floor(n/2)-1} keep practising &nbsp; ★★ ${Math.floor(n/2)} to ${Math.round(n*0.78)-1} good work &nbsp; ★★★ ${Math.round(n*0.78)} to ${n} super!`);
 const UD=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
 const SCU=n=>NO(`نمبر: ______ / ${UD(n)}<br>★ ۰ سے ${UD(Math.floor(n/2)-1)}: اور مشق کریں &nbsp; ★★ ${UD(Math.floor(n/2))} سے ${UD(Math.round(n*0.78)-1)}: اچھا کام &nbsp; ★★★ ${UD(Math.round(n*0.78))} سے ${UD(n)}: شاباش!`);
 const HOW=['How did I do? Write one thing you can do now.',['I can ______________________________.']];
 const ASK='Answer every question. A grown-up can read the questions aloud. Mark it out of ';
 /* P3b: pages 5 to 10 of each Grade 1 paper (10 pages in all, Sumbul 26 Nov 2026) */
 const EXTRA={};
 EXTRA['maths']=[
  pg('Maths Practice Paper (5)','Numbers to 20. Count on, count back and compare.','Practise counting, comparing and ordering to 20.',
   BX('22. Count on and count back. Fill in the missing numbers. (6 marks)',['8|9|{{10}}|11|{{12}}|13','19|{{18}}|17|16|{{15}}|14','{{11}}|12|13|{{14}}|15|16']),
   F('23. One more and one less. (6 marks)',['One more than 13 is {{14}}.','One less than 13 is {{12}}.','One more than 19 is {{20}}.','One less than 10 is {{9}}.','One more than 16 is {{17}}.','One less than 18 is {{17}}.'],3),
   CH('24. Circle the bigger number. (4 marks)',[['12 or 21',['12','21'],1],['17 or 7',['17','7'],0],['14 or 16',['14','16'],1],['20 or 19',['20','19'],0]]),
   F('25. Order from smallest to biggest. (2 marks)',['13, 8, 20, 11 → {{8, 11, 13, 20}}','17, 14, 19, 10 → {{10, 14, 17, 19}}'],2),
   CH('26. True or false? Circle. (2 marks)',[['17 > 13',0],['9 > 12',1]],TF)),
  pg('Maths Practice Paper (6)','Add and take away within 20. Show your thinking.','Practise adding and taking away within 20.',
   CN(['red-apple','red-apple','red-apple'],'A fact family uses three numbers to make four facts: 5 + 9 = 14, 9 + 5 = 14, 14 - 5 = 9 and 14 - 9 = 5.','Fact families'),
   F('27. Add by counting on. (4 marks)',['14 + 2 = {{16}}','11 + 5 = {{16}}','16 + 3 = {{19}}','12 + 7 = {{19}}'],4),
   F('28. Add by making 10. (4 marks)',['8 + 3 = {{11}}','9 + 6 = {{15}}','7 + 6 = {{13}}','8 + 8 = {{16}}'],4),
   F('29. Take away by counting back. (4 marks)',['18 - 4 = {{14}}','16 - 5 = {{11}}','13 - 2 = {{11}}','20 - 3 = {{17}}'],4),
   F('30. Take away from 10. (4 marks)',['10 - 2 = {{8}}','10 - 5 = {{5}}','10 - 8 = {{2}}','10 - 10 = {{0}}'],4),
   F('31. Complete the fact family for 5, 9 and 14. (4 marks)',['5 + 9 = {{14}}','9 + 5 = {{14}}','14 - 5 = {{9}}','14 - 9 = {{5}}'],4),
   WP('32. Picture problems. (4 marks)',['There are 7 red cars and 6 blue cars. There are {{13}} cars.','There are 15 eggs. 6 break. {{9}} eggs are left.','A tree has 8 apples. 5 more grow. Now it has {{13}} apples.','There are 12 kites in the sky. 4 come down. {{8}} kites are still up.'])),
  pg('Maths Practice Paper (7)','Numbers to 100. Think about tens and ones.','Practise tens and ones, counting in tens and number patterns.',
   F('33. Tens and ones. (4 marks)',['3 tens and 8 ones = {{38}}','9 tens and 1 one = {{91}}','57 = {{5}} tens and 7 ones','60 = 6 tens and {{0}} ones'],2),
   BX('34. Count in ones and tens. (6 marks)',['52|53|{{54}}|55|{{56}}|57','17|27|{{37}}|47|{{57}}','90|80|{{70}}|60|{{50}}']),
   F('35. Continue the pattern. (6 marks)',['10, 20, 30, {{40}}, {{50}}','3, 6, 9, {{12}}, {{15}}','20, 18, 16, {{14}}, {{12}}'],1),
   CH('36. Circle the bigger number. (4 marks)',[['58 or 85',['58','85'],1],['70 or 69',['70','69'],0],['43 or 34',['43','34'],0],['99 or 100',['99','100'],1]]),
   F('37. Order from biggest to smallest. (2 marks)',['36, 63, 30, 60 → {{63, 60, 36, 30}}','81, 18, 88, 11 → {{88, 81, 18, 11}}'],1)),
  pg('Maths Practice Paper (8)','Number names to 50. Spell each word carefully.','Practise reading and writing number names to 50.',
   MA('38. Match the number to its name. Write the letter in the box. (5 marks)',['12','23','37','40','50'],['twelve','twenty-three','thirty-seven','forty','fifty']),
   F('39. Write the number in words. (4 marks)',['11 = {{eleven}}','20 = {{twenty}}','33 = {{thirty-three}}','48 = {{forty-eight}}'],2),
   F('40. Write the number. (4 marks)',['fourteen = {{14}}','twenty-nine = {{29}}','thirty = {{30}}','forty-five = {{45}}'],2),
   CH('41. Circle the right spelling. (4 marks)',[['13',['thirteen','thirtyteen'],0],['40',['fourty','forty'],1],['15',['fiveteen','fifteen'],1],['21',['twenty-one','twoty-one'],0]]),
   F('42. Write the next number in words. (3 marks)',['nineteen, {{twenty}}','thirty-nine, {{forty}}','forty-nine, {{fifty}}'],3)),
  pg('Maths Practice Paper (9)','Times tables of 2 and 3. Times means groups of.','Practise the 2 and 3 times tables.',
   CN(['hand-with-fingers-splayed','bicycle'],'4 × 2 means 4 groups of 2. Count in twos: 2, 4, 6, 8. So 4 × 2 = 8.','Groups of'),
   F('43. Times table of 2. (6 marks)',['2 × 2 = {{4}}','7 × 2 = {{14}}','10 × 2 = {{20}}','1 × 2 = {{2}}','6 × 2 = {{12}}','8 × 2 = {{16}}'],3),
   F('44. Times table of 3. (6 marks)',['3 × 3 = {{9}}','5 × 3 = {{15}}','2 × 3 = {{6}}','7 × 3 = {{21}}','9 × 3 = {{27}}','8 × 3 = {{24}}'],3),
   BX('45. Count in twos and threes. (4 marks)',['2|4|{{6}}|8|{{10}}|12','15|18|{{21}}|24|{{27}}']),
   WP('46. Word problems. (4 marks)',['A tricycle has 3 wheels. 4 tricycles have {{12}} wheels.','6 children each have 2 shoes. There are {{12}} shoes.','There are 5 packets with 3 biscuits in each. There are {{15}} biscuits.','10 pairs of socks make {{20}} socks.'])),
  pg('Maths Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about numbers to 100, adding, taking away and times tables.',
   CH('47. True or false? Circle. (4 marks)',[['15 comes just after 14.',0],['9 + 6 = 16',1],['3 × 3 = 9',0],['72 has 2 tens and 7 ones.',1]],TF),
   WP('48. Think and solve. (4 marks)',['I am 1 less than 50. What am I? {{49}}','I have 6 tens and 4 ones. What am I? {{64}}','Zain has 14 marbles. Omar has 9. Zain has {{5}} more marbles.','Sana says 8 + 7 = 14. She is wrong. The right answer is {{15}}.']),
   CH('49. Spot the mistake. Circle the wrong one. (2 marks)',[['',['2 × 5 = 10','3 × 5 = 18'],1],['',['36 = 3 tens and 6 ones','63 = 3 tens and 6 ones'],1]]),
   WR(...HOW))];

 EXTRA['g1-english']=[
  pg('English Practice Paper (5)','Read the story two times, then answer.','Practise reading a new story and answering questions.',
   PA('The Red Kite\nBilal has a red kite with a long tail. On Sunday, he goes to the park with his grandfather. The wind is strong. Bilal runs and the kite goes up, up, up!\nSuddenly the kite gets stuck in a tree. Grandfather takes a long stick and gently pulls it down. "Thank you, Dada!" says Bilal. They fly the kite again until the sun goes down.'),
   CH('15. Circle the right answer. (4 marks)',[['What colour is the kite?',['green','red'],1],['Who goes to the park with Bilal?',['his grandfather','his sister'],0],['Where does the kite get stuck?',['on a roof','in a tree'],1],['What does Grandfather use?',['a long stick','a ladder'],0]]),
   CH('16. True or false? Circle. (3 marks)',[['The wind is strong.',0],['Bilal goes to the park on Monday.',1],['They go home before they fly the kite again.',1]],TF),
   F('17. Fill in a word from the story. (3 marks)',['The kite has a long {{tail}}.','Bilal calls his grandfather {{Dada}}.','They fly the kite until the {{sun}} goes down.'],1)),
  pg('English Practice Paper (6)','Does it tell or does it ask?','Practise statements and questions.',
   CH('18. Statement or question? Circle. (4 marks)',[['The cat is on the mat',0],['Is it raining',1],['How old are you',1],['We have a red car',0]],['statement','question']),
   F('19. Add a full stop (.) or a question mark (?). (8 marks)',['Where do you live{{?}}','I have two sisters{{.}}','Can I go out to play{{?}}','The milk is cold{{.}}','Who is your teacher{{?}}','Birds can fly{{.}}','What is in the box{{?}}','My shoes are new{{.}}'],2),
   F('20. Turn the statement into a question. (3 marks)',['The bag is heavy. → {{Is the bag heavy?}}','You can swim. → {{Can you swim?}}','She is happy. → {{Is she happy?}}'],1),
   WR('21. Write one question you would like to ask your friend. (2 marks)',['______________________________________________________'])),
  pg('English Practice Paper (7)','Capital letters for the start of a sentence, for I, and for names.','Practise capital letters, names and initials.',
   CN(['input-latin-letters','writing-hand'],'Use a capital letter at the start of a sentence, for the word I, and for names of people, places, days and months. Initials are the first letters of a name, like A. K.','Capital letters'),
   CH('22. Circle the word that should start with a capital letter. (4 marks)',[['',['lahore','city'],0],['',['day','sunday'],1],['',['ahmed','boy'],0],['',['country','china'],1]]),
   F('23. Write the initials. (4 marks)',['Zainab Hussain → {{Z. H.}}','Faris Ahmed → {{F. A.}}','Mariam Iqbal → {{M. I.}}','Rayan Sheikh → {{R. S.}}'],2),
   F('24. Write each sentence again with capital letters. (4 marks)',['i live in lahore. → {{I live in Lahore.}}','my friend is bilal. → {{My friend is Bilal.}}','we play on saturday. → {{We play on Saturday.}}','december is cold. → {{December is cold.}}'],1),
   WR('25. Write your full name and your initials. (2 marks)',['My name: ______________________   My initials: ________'])),
  pg('English Practice Paper (8)','A verb is a doing word.','Practise finding and using verbs.',
   CH('26. Circle the verb. (4 marks)',[['The baby cries.',['baby','cries'],1],['Hamza drinks water.',['drinks','water'],0],['We sing a song.',['sing','song'],0],['The horse gallops fast.',['horse','gallops'],1]]),
   BK(['jumps','cooks','writes','drinks','sleeps','climbs']),
   FP('27. Look at the picture. Fill in the verb. (6 marks)',[['frog','A frog {{jumps}}.'],['cooking','Ammi {{cooks}} rice.'],['writing-hand','Ali {{writes}} a letter.'],['glass-of-milk','The baby {{drinks}} milk.'],['sleeping-face','The boy {{sleeps}} at night.'],['cat','The cat {{climbs}} the tree.']],3),
   CH('28. Verb or not a verb? Circle. (2 marks)',[['hop',0],['table',1]],['verb','not a verb']),
   WR('29. Write a sentence with the verb "run". (2 marks)',['______________________________________________________'])),
  pg('English Practice Paper (9)','Say the word slowly. Listen for the last sound.','Practise ending sounds m, d, n and t.',
   BK(['m','d','n','t']),
   FP('30. Write the last sound. (8 marks)',[['ant','an{{t}}'],['carrot','carro{{t}}'],['full-moon','moo{{n}}'],['chicken','chicke{{n}}'],['broom','broo{{m}}'],['worm','wor{{m}}'],['bird','bir{{d}}'],['cloud','clou{{d}}']],4),
   CH('31. Circle the word with the right ending. (4 marks)',[['ends in t',['cap','cat','can'],1],['ends in m',['jam','jar','jab'],0],['ends in d',['bus','bug','bud'],2],['ends in n',['pig','pin','pit'],1]]),
   F('32. Write the last sound: m, d, n or t. (8 marks)',['mud → {{d}}','hum → {{m}}','net → {{t}}','fan → {{n}}','hot → {{t}}','arm → {{m}}','kid → {{d}}','tin → {{n}}'],4)),
  pg('English Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Practise creative writing and check what you know.',
   CN(['dog','soccer-ball','deciduous-tree'],'Look at the pictures. A boy and his dog play with a ball under a big tree.','Picture prompt'),
   WR('33. Write three sentences about the picture prompt. Use capital letters and full stops. (6 marks)',['______________________________________________________','______________________________________________________','______________________________________________________']),
   CH('34. True or false? Circle. (3 marks)',[['A question ends with a question mark.',0],['Names start with a small letter.',1],['The word "pen" ends with the sound t.',1]],TF),
   CH('35. Spot the mistake. Circle the wrong one. (2 marks)',[['',['Where is my hat?','where is my hat?'],1],['',['I like mangoes.','i like mangoes.'],1]]),
   WR(...HOW))];

 EXTRA['g1-urdu']=[
  pg('امتحانی پرچہ (۵)|Practice paper 5','توڑ جوڑ کی اور مشق کریں۔','Practise breaking and joining more heavy sounds.',
   F('۱۱۔ توڑ کر لکھیں۔ (۶ نمبر)',['تھا = {{ت + ھ + ا}}','ٹھی = {{ٹ + ھ + ی}}','پھو = {{پ + ھ + و}}','بھے = {{ب + ھ + ے}}','جھی = {{ج + ھ + ی}}','چھا = {{چ + ھ + ا}}'],2,1),
   F('۱۲۔ جوڑ کر لکھیں۔ (۶ نمبر)',['ب + ھ + ی = {{بھی}}','ت + ھ + ے = {{تھے}}','ٹ + ھ + ے = {{ٹھے}}','چ + ھ + ی = {{چھی}}','ج + ھ + و = {{جھو}}','پ + ھ + ا = {{پھا}}'],2,1),
   CH('۱۳۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۴ نمبر)',[['ب + ھ + ا = بھا',0],['ت + ھ + و = تھی',1],['چ + ھ + ے = چھے',0],['ج + ھ + ا = جھو',1]],['صحیح','غلط'])),
  pg('امتحانی پرچہ (۶)|Practice paper 6','ھ والی آواز کے بعد ا، و، ی یا ے لگائیں۔','Practise joining ھ sounds with ا و ی ے.',
   CN(['open-book','writing-hand'],'دو چشمی ھ والی آواز کے بعد ا، و، ی یا ے لگا کر نئی آواز بنتی ہے: بھ + ا = بھا ، بھ + و = بھو ، بھ + ی = بھی ، بھ + ے = بھے','ھ کے ساتھ ا، و، ی، ے'),
   F('۱۴۔ جوڑ کر لکھیں۔ (۸ نمبر)',['پھ + ا = {{پھا}}','پھ + و = {{پھو}}','پھ + ی = {{پھی}}','پھ + ے = {{پھے}}','ٹھ + ا = {{ٹھا}}','ٹھ + و = {{ٹھو}}','ٹھ + ی = {{ٹھی}}','ٹھ + ے = {{ٹھے}}'],2,1),
   MA('۱۵۔ ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)',['تھ + و','پھ + ی','چھ + ا','بھ + ے'],['تھو','پھی','چھا','بھے'])),
  pg('امتحانی پرچہ (۷)|Practice paper 7','تصویر دیکھیں اور بھاری لفظ لکھیں۔','Practise writing more heavy words from pictures.',
   BK(['گھر','دودھ','مچھلی','بھیڑ','چھتری','ہتھوڑا']),
   FP('۱۶۔ تصویر دیکھ کر بھاری لفظ لکھیں۔ (۶ نمبر)',[['house','{{گھر}}'],['glass-of-milk','{{دودھ}}'],['fish','{{مچھلی}}'],['ewe','{{بھیڑ}}'],['umbrella-with-rain-drops','{{چھتری}}'],['hammer','{{ہتھوڑا}}']],3),
   CH('۱۷۔ بھاری لفظ پر دائرہ لگائیں۔ (۴ نمبر)',[['',['کھیل','کیل'],0],['',['باغ','بھاگ'],1],['',['پھل','پل'],0],['',['سات','ساتھ'],1]]),
   F('۱۸۔ اوپر کے لفظوں سے جملہ پورا کریں۔ (۳ نمبر)',['ہم {{گھر}} میں رہتے ہیں۔','بلی {{دودھ}} پیتی ہے۔','{{مچھلی}} پانی میں تیرتی ہے۔'],2,1)),
  pg('امتحانی پرچہ (۸)|Practice paper 8','تصویر دیکھیں اور اس کا نام لکھیں۔','Practise naming pictures with heavy words.',
   BK(['ہاتھی','ڈھول','بھالو','ہاتھ','جھاگ']),
   FP('۱۹۔ تصویر دیکھ کر نام لکھیں۔ (۵ نمبر)',[['elephant','{{ہاتھی}}'],['drum','{{ڈھول}}'],['bear','{{بھالو}}'],['raised-hand','{{ہاتھ}}'],['bubbles','{{جھاگ}}']],3),
   F('۲۰۔ اوپر کے لفظوں سے جملہ پورا کریں۔ (۴ نمبر)',['چڑیا گھر میں بڑا {{ہاتھی}} ہے۔','شادی میں {{ڈھول}} بجتا ہے۔','{{بھالو}} کو شہد پسند ہے۔','صابن سے {{جھاگ}} بنتا ہے۔'],1,1),
   WR('۲۱۔ دو بھاری لفظ لکھیں جو آپ کے گھر میں ہیں۔ (۲ نمبر)',['۱۔ ______________   ۲۔ ______________'])),
  pg('امتحانی پرچہ (۹)|Practice paper 9','گنتی ایک سے پانچ تک۔','Practise counting from one to five in Urdu.',
   F('۲۲۔ گن کر لفظوں میں لکھیں۔ (۵ نمبر)',['ہاتھ کی انگلیاں = {{پانچ}}','گائے کی ٹانگیں = {{چار}}','تکون کے کونے = {{تین}}','میری آنکھیں = {{دو}}','میری ناک = {{ایک}}'],2,1),
   MA('۲۳۔ ملائیں۔ خانے میں حرف لکھیں۔ (۵ نمبر)',['۱','۲','۳','۴','۵'],['ایک','دو','تین','چار','پانچ']),
   CH('۲۴۔ کون سا زیادہ ہے؟ دائرہ لگائیں۔ (۴ نمبر)',[['',['دو','چار'],1],['',['پانچ','تین'],0],['',['ایک','تین'],1],['',['چار','پانچ'],1]])),
  pg('امتحانی پرچہ (۱۰)|Practice paper 10','سوچ کر جواب دیں۔ دسوں صفحوں کے نمبر جمع کریں۔','Think carefully and check what you know.',
   CH('۲۵۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۳ نمبر)',[['ہاتھی بھاری لفظ ہے۔',0],['ب + ھ + ا = بھی',1],['کتاب میں دو چشمی ھ ہے۔',1]],['صحیح','غلط']),
   CH('۲۶۔ غلطی ڈھونڈیں۔ غلط پر دائرہ لگائیں۔ (۳ نمبر)',[['',['چ + ھ + و = چھو','چ + ھ + و = چھا'],1],['',['ایک، دو، تین','ایک، تین، دو'],1],['',['گھوڑا','گوڑا'],1]]),
   WR('۲۷۔ ایک بھاری لفظ سے جملہ بنائیں۔ (۲ نمبر)',['____________________________________']),
   WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']))];

 EXTRA['science']=[
  pg('Science Practice Paper (5)','Living things grow, need food and water, and make young ones.','Practise living and non-living things.',
   CN(['seedling','dog','rock'],'Living things grow, breathe, need food and water, and make young ones.','Living or non-living?'),
   CP('13. Living or non-living? Circle. (6 marks)',[['deciduous-tree','a tree',0],['teddy-bear','a teddy bear',1],['horse','a horse',0],['soccer-ball','a ball',1],['mushroom','a mushroom',0],['scissors','scissors',1]],['living','non-living']),
   CH('14. Circle the right answer. (3 marks)',[['Living things need ...',['food and water','batteries'],0],['Which one is non-living?',['a bird','a spoon'],1],['Living things ...',['never change','grow'],1]]),
   CH('15. True or false? Circle. (2 marks)',[['A car moves, so it is living.',1],['A seed is a living thing.',0]],TF)),
  pg('Science Practice Paper (6)','Animals are put into groups.','Practise animal groups.',
   BK(['mammal','bird','fish','reptile','amphibian','insect']),
   FP('16. Write the group. (6 marks)',[['dog','dog: {{mammal}}'],['penguin','penguin: {{bird}}'],['fish','fish: {{fish}}'],['turtle','turtle: {{reptile}}'],['frog','frog: {{amphibian}}'],['butterfly','butterfly: {{insect}}']],3),
   CH('17. Circle the right answer. (4 marks)',[['Birds have ...',['fur','feathers'],1],['Fish breathe with ...',['gills','lungs'],0],['Insects have ... legs.',['four','six'],1],['Mammal babies drink their mother\'s ...',['milk','juice'],0]]),
   F('18. Circle the odd one out. Write it. (3 marks)',['cat, cow, eagle, goat → {{eagle}}','snake, lizard, crocodile, frog → {{frog}}','ant, bee, sparrow, butterfly → {{sparrow}}'],1)),
  pg('Science Practice Paper (7)','Each part of a plant has a job.','Practise the parts of a plant and their jobs.',
   MA('19. Match the part to its job. Write the letter in the box. (5 marks)',['roots','stem','leaves','flower','fruit'],['take in water from the soil','holds the plant up','make food using sunlight','makes seeds','keeps the seeds safe']),
   CP('20. Which part do we eat? Circle. (4 marks)',[['roasted-sweet-potato','sweet potato',0],['leafy-green','lettuce',1],['grapes','grapes',2],['peanuts','peanuts',3]],['root','leaf','fruit','seed']),
   F('21. Fill in. (3 marks)',['Plants make food in their {{leaves}}.','The {{roots}} hold the plant in the soil.','Seeds are often inside the {{fruit}}.'],1),
   DR('22. Draw a plant. Label the roots, stem, leaf and flower. (4 marks)',120)),
  pg('Science Practice Paper (8)','A seed needs water, air and warmth to grow. A plant needs sunlight too.','Practise how plants grow.',
   BK(['water','sunlight','air','space']),
   F('23. What does a plant need? Fill in. (4 marks)',['Plants drink {{water}} through their roots.','Plants use {{sunlight}} to make food.','Plants need {{air}} all around them.','Plants need {{space}} to grow big.'],1),
   F('24. Number the steps 1, 2, 3 and 4. (4 marks)',['The seed grows roots. {{2}}','Plant a seed in the soil. {{1}}','A flower opens. {{4}}','A shoot comes up with leaves. {{3}}'],2),
   WP('25. Plant problems. (3 marks)',['On Monday the plant was 3 cm tall. On Friday it was 8 cm tall. It grew {{5}} cm.','Hira planted 10 seeds. 7 grew. {{3}} seeds did not grow.','A plant has 4 leaves. It grows 2 more. Now it has {{6}} leaves.']),
   CH('26. Two plants: one is watered, one is not. Circle. (2 marks)',[['Which plant grows well?',['the watered plant','the dry plant'],0],['Which plant wilts?',['the watered plant','the dry plant'],1]])),
  pg('Science Practice Paper (9)','Young animals grow into adults.','Practise how animals grow and change.',
   CN(['egg','hatching-chick','chicken'],'Some animals hatch from eggs. Others are born live.','Animals grow'),
   BK(['egg','hatches','hen']),
   CY('27. The life cycle of a hen. Fill in. (3 marks)',[['egg','an {{egg}}'],['hatching-chick','the chick {{hatches}}'],['chicken','it grows into a {{hen}}']],true),
   MA('28. Match the animal to its young one. Write the letter in the box. (4 marks)',['sheep','goat','horse','frog'],['lamb','kid','foal','tadpole']),
   CP('29. Hatched from an egg or born live? Circle. (4 marks)',[['dog','puppy',1],['duck','duckling',0],['crocodile','baby crocodile',0],['cow','calf',1]],['hatched from an egg','born live'])),
  pg('Science Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about living things, plants and how animals grow.',
   CH('30. True or false? Circle. (5 marks)',[['A tree is a living thing.',0],['A spider is an insect.',1],['Roots take in water.',0],['A frog is a mammal.',1],['A kitten grows into a cat.',0]],TF),
   CH('31. Spot the mistake. Circle the wrong one. (3 marks)',[['',['A fish has gills.','A fish has feathers.'],1],['',['Roots make flowers.','Leaves make food.'],0],['',['A calf grows into a cow.','A calf grows into a horse.'],1]]),
   WR('32. A plant is kept in a dark cupboard. Why does it turn yellow? (2 marks)',['______________________________________________________']),
   WR(...HOW))];

 EXTRA['social']=[
  pg('Social Studies Practice Paper (5)','Places in our neighbourhood help us.','Practise places in the neighbourhood.',
   BK(['hospital','mosque','school','shop','post office','bakery']),
   FP('13. Name the place. (6 marks)',[['hospital','{{hospital}}'],['mosque','{{mosque}}'],['school','{{school}}'],['convenience-store','{{shop}}'],['post-office','{{post office}}'],['bread','{{bakery}}']],2),
   CH('14. Where do we go? Circle. (4 marks)',[['To say prayers, we go to the ...',['mosque','bakery'],0],['To get medicine, we go to the ...',['park','pharmacy'],1],['To catch a bus, we go to the ...',['bus stop','library'],0],['To buy fruit, we go to the ...',['post office','market'],1]]),
   CH('15. True or false? Circle. (2 marks)',[['A neighbourhood is the area around our home.',0],['A hospital is a place to play cricket.',1]],TF)),
  pg('Social Studies Practice Paper (6)','Many people work to help our neighbourhood.','Practise community helpers and good neighbours.',
   MA('16. Match the helper to the job. Write the letter in the box. (5 marks)',['baker','tailor','farmer','teacher','shopkeeper'],['bakes bread','sews clothes','grows food','helps us learn','sells things']),
   CH('17. What does each helper use? Circle. (4 marks)',[['A firefighter uses a ...',['hose','spoon'],0],['A doctor uses a ...',['hammer','stethoscope'],1],['A postman carries ...',['letters','bricks'],0],['A farmer drives a ...',['rocket','tractor'],1]]),
   BK(['street','neighbours','help']),
   F('18. Fill in. (3 marks)',['People who live near us are our {{neighbours}}.','Good neighbours {{help}} each other.','We keep our {{street}} clean.'],1),
   WR('19. Write one way you can be a good neighbour. (2 marks)',['______________________________________________________'])),
  pg('Social Studies Practice Paper (7)','Our school has many helpers and rules.','Practise people, places and rules at school.',
   CN(['school','teacher'],'Our school has many people who help us: the principal, teachers, the guard, the cleaner and the gardener.','Our school'),
   MA('20. Match the person to the job. Write the letter in the box. (4 marks)',['principal','teacher','guard','gardener'],['runs the school','teaches the class','keeps the gate safe','looks after the plants']),
   CH('21. Good or not good? Circle. (4 marks)',[['waiting for my turn',0],['pushing in the line',1],['saying thank you',0],['writing on desks',1]],['good','not good']),
   F('22. Fill in. (3 marks)',['We borrow books from the {{library}}.','We buy lunch in the {{canteen}}.','We learn lessons in the {{classroom}}.'],1),
   WR('23. Write one rule we follow at school. (2 marks)',['______________________________________________________'])),
  pg('Social Studies Practice Paper (8)','Look at the map carefully. North is at the top.','Practise reading a new map with directions.',
   {t:"map",rows:["mosque:Mosque|deciduous-tree:Trees|school:School","convenience-store:Shop|house:Home|national-park:Park","hospital:Hospital|bus-stop:Bus stop|bread:Bakery"]},
   CH('24. Use the map. Circle. (6 marks)',[['What is north of Home?',['Trees','Bus stop'],0],['What is south of Home?',['Trees','Bus stop'],1],['What is east of Home?',['Park','Shop'],0],['What is west of Home?',['Park','Shop'],1],['What is in the top left corner?',['Mosque','Bakery'],0],['What is in the bottom right corner?',['Hospital','Bakery'],1]]),
   F('25. Fill in north, south, east or west. (2 marks)',['The School is {{east}} of the Trees.','The Hospital is {{south}} of the Shop.'],1)),
  pg('Social Studies Practice Paper (9)','A compass shows four directions.','Practise directions and map symbols.',
   F('26. Fill in. (4 marks)',['N stands for {{north}}.','S stands for {{south}}.','E stands for {{east}}.','W stands for {{west}}.'],2),
   CH('27. Circle the right answer. (6 marks)',[['The sun rises in the ...',['east','west'],0],['The sun sets in the ...',['north','west'],1],['The opposite of north is ...',['south','east'],0],['The opposite of east is ...',['north','west'],1],['On a map, go up to go ...',['north','south'],0],['On a map, go down to go ...',['east','south'],1]]),
   CH('28. True or false? Circle. (3 marks)',[['A map shows a place from the side.',1],['A key tells us what the symbols mean.',0],['A map of our school can show the classrooms.',0]],TF),
   DR('29. Draw a map symbol for a tree, a house and a road. (3 marks)',100)),
  pg('Social Studies Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about neighbourhoods, school and maps.',
   CH('30. True or false? Circle. (5 marks)',[['A baker bakes bread.',0],['The principal runs the school.',0],['We should throw litter on the road.',1],['South is at the top of most maps.',1],['A compass helps us find directions.',0]],TF),
   CH('31. Spot the mistake. Circle the wrong one. (3 marks)',[['',['A doctor works in a hospital.','A doctor works in a bakery.'],1],['',['We read books in the library.','We swim in the library.'],1],['',['N stands for north.','N stands for night.'],1]]),
   WR('32. Write how you get from your classroom to the school gate. (2 marks)',['______________________________________________________','______________________________________________________']),
   WR(...HOW))];

 EXTRA['g1-computer']=[
  pg('ICT Practice Paper (5)','Know your keyboard. Sit well when you type.','Practise keyboard keys and typing my name.',
   BK(['Space bar','Shift','Backspace','Enter']),
   F('13. Fill in. (4 marks)',['The longest key is the {{Space bar}}.','To make a capital letter, hold {{Shift}}.','To delete a mistake, press {{Backspace}}.','To start a new line, press {{Enter}}.'],1),
   CH('14. Letter key or number key? Circle. (3 marks)',[['A',0],['7',1],['M',0]],['letter key','number key']),
   CH('15. True or false? Circle. (3 marks)',[['Sit with your back straight.',0],['Put your nose very close to the screen.',1],['Rest your eyes after some time.',0]],TF),
   WR('16. Write your name the way you would type it, with a capital letter at the start. (2 marks)',['______________________________________________________'])),
  pg('ICT Practice Paper (6)','Touch moves, apps and caring for a tablet.','Practise using and caring for a tablet.',
   MA('17. Match the touch move. Write the letter in the box. (4 marks)',['tap','swipe','pinch out','press and hold'],['touch once quickly','slide your finger across','make the picture bigger','keep your finger down']),
   CH('18. Which app do I open? Circle. (4 marks)',[['To listen to a song, open the ...',['music app','camera app'],0],['To see the time, open the ...',['drawing app','clock app'],1],['To make a video, open the ...',['camera app','calculator app'],0],['To paint a picture, open the ...',['music app','drawing app'],1]]),
   CP('19. Good or not good for the tablet? Circle. (4 marks)',[['battery','charging it when the battery is low',0],['droplet','spilling water on it',1],['hand-with-fingers-splayed','holding it with two hands',0],['sun','leaving it in the hot sun',1]],['good','not good'])),
  pg('ICT Practice Paper (7)','Input goes in. Output comes out.','Practise input and output devices.',
   CN(['keyboard','desktop-computer','printer'],'Input devices put information into a computer: keyboard, mouse, microphone, camera. Output devices bring it out: screen, speaker, printer, headphones.','Input and output'),
   CP('20. In or out? Circle. (6 marks)',[['keyboard','keyboard',0],['computer-mouse','mouse',0],['desktop-computer','screen',1],['headphone','headphones',1],['microphone','microphone',0],['printer','printer',1]],['in (input)','out (output)']),
   F('21. Fill in. (3 marks)',['We hear sounds from a {{speaker}}.','We record our voice with a {{microphone}}.','We see pictures on the {{screen}}.'],1),
   CH('22. Circle. (2 marks)',[['The sound is too loud. I turn the volume ...',['up','down'],1],['I cannot hear the video. I turn the volume ...',['up','down'],0]])),
  pg('ICT Practice Paper (8)','Stay safe online. Ask a grown-up.','Practise staying safe online.',
   CN(['locked','raised-hand'],'Some things are private. We keep them safe. If something online worries us, we stop and tell a trusted grown-up.','Safe online'),
   CH('23. What should I do? Circle. (4 marks)',[['A game asks me to buy something.',['buy it','ask a grown-up'],1],['A stranger wants to chat with me.',['tell a grown-up','chat with them'],0],['A video makes me feel scared.',['keep watching','stop and tell a grown-up'],1],['A message says "Click here for free toys!"',['do not click, ask a grown-up','click it'],0]]),
   CH('24. Private or OK to share? Circle. (4 marks)',[['my password',0],['my favourite food',1],['my phone number',0],['my favourite cartoon',1]],['private','OK to share']),
   WR('25. Write two trusted grown-ups you can ask for help. (2 marks)',['1. ____________________   2. ____________________'])),
  pg('ICT Practice Paper (9)','Follow the arrows, one square for each arrow.','Practise coding with arrows and finding bugs.',
   {t:"map",rows:["robot:Start|rock:Rock|star:Star","leaf-fluttering-in-wind:Grass|leaf-fluttering-in-wind:Grass|red-apple:Apple","battery:Battery|house:Home|key:Key"]},
   CH('26. The robot starts at Start. Where does it stop? Circle. (4 marks)',[['→ →',['Star','Rock'],0],['↓ ↓',['Home','Battery'],1],['↓ → →',['Apple','Key'],0],['↓ ↓ → →',['Key','Home'],0]]),
   F('27. Write the code. (2 marks)',['Start to Rock: {{→}}','Start to Battery: {{↓ ↓}}'],2),
   F('28. Find the bug. The code to reach Star should be → →, but it is → ↓. (2 marks)',['The bug is {{↓}}. It should be {{→}}.'],1)),
  pg('ICT Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about keyboards, tablets, devices, safety and coding.',
   CH('29. True or false? Circle. (5 marks)',[['A printer is an output device.',0],['Backspace makes a gap.',1],['Swipe means slide your finger.',0],['I can share my password with anyone.',1],['A robot follows arrows in order.',0]],TF),
   CH('30. Spot the mistake. Circle the wrong one. (3 marks)',[['',['A microphone is an input.','A microphone is an output.'],1],['',['Hold Shift for a capital letter.','Hold Enter for a capital letter.'],1],['',['Eat over the tablet.','Keep food away from the tablet.'],0]]),
   WR('31. Write one rule for using a computer safely. (2 marks)',['______________________________________________________']),
   WR(...HOW))];

 EXTRA['g1-ai']=[
  pg('AI Practice Paper (5)','AI looks for clues in many pictures.','Practise spotting clues and patterns.',
   CN(['magnifying-glass-tilted-left','cat'],'AI learns to spot things by looking at many pictures and finding clues, like ears, wings or wheels.','Spotting patterns'),
   CP('13. Wheels or no wheels? Circle. (4 marks)',[['bicycle','bicycle',0],['deciduous-tree','tree',1],['automobile','car',0],['horse','horse',1]],['wheels','no wheels']),
   BX('14. What comes next? (3 marks)',['star|moon|star|moon|{{star}}','big|small|small|big|small|{{small}}','2|4|6|8|{{10}}']),
   BK(['elephant','giraffe','parrot']),
   F('15. Use the clues. Which animal is it? (3 marks)',['It has a trunk and big ears: {{elephant}}','It has a very long neck: {{giraffe}}','It has feathers and can talk: {{parrot}}'],1)),
  pg('AI Practice Paper (6)','Robots need clear steps in the right order.','Practise clear instructions.',
   F('16. Brushing teeth. Write 1, 2, 3 or 4 to put the steps in order. (4 marks)',['Brush up and down. {{3}}','Put toothpaste on the brush. {{2}}','Rinse your mouth. {{4}}','Pick up your toothbrush. {{1}}'],1),
   CH('17. Clear or not clear? Circle. (6 marks)',[['Pick up the red ball.',0],['Get that.',1],['Walk 2 steps forward.',0],['Go over there.',1],['Close the door.',0],['Do some stuff.',1]],['clear','not clear']),
   WR('18. Write three clear steps to wash your hands. (3 marks)',['1. ______________________________________','2. ______________________________________','3. ______________________________________'])),
  pg('AI Practice Paper (7)','Try, check and fix. Mistakes help us learn.','Practise learning from mistakes.',
   CH('19. What is the best thing to do? Circle. (4 marks)',[['I got a sum wrong.',['try again and check','throw the book'],0],['My tower fell down.',['give up','build it again, wider'],1],['The robot went the wrong way.',['fix the code','shout at the robot'],0],['AI named a dog "cat".',['show it more dog pictures','never use it'],0]]),
   WP('20. Mistake maths. (3 marks)',['The AI sorted 10 pictures. It got 3 wrong. It got {{7}} right.','After more practice it got 9 right. That is {{2}} more than 7.','A robot fell 4 times, then walked on its next try. It tried {{5}} times in all.']),
   CH('21. True or false? Circle. (3 marks)',[['Only robots make mistakes.',1],['We can learn from a mistake.',0],['Checking our work helps us find mistakes.',0]],TF)),
  pg('AI Practice Paper (8)','AI can help people look after animals.','Practise how AI helps animals.',
   CN(['camera','elephant','bird'],'AI cameras can count animals in a forest. Apps can name birds from their songs. Rangers and vets still look after the animals.','AI helps animals'),
   CH('22. Circle the right answer. (4 marks)',[['An app can name a bird from its ...',['song','shadow'],0],['A camera in the forest can count ...',['stars','elephants'],1],['A smart collar shows where a ... is.',['cow','tree'],0],['Who looks after a sick animal?',['an app','a vet'],1]]),
   WP('23. Animal maths. (3 marks)',['A camera counted 6 deer in the morning and 5 at night. It counted {{11}} deer.','An app heard 8 bird songs. It named 6. It could not name {{2}}.','2 forests each have 5 cameras. There are {{10}} cameras.']),
   CH('24. True or false? Circle. (3 marks)',[['AI can help count animals.',0],['AI feeds the animals by itself.',1],['People and AI can work together to help animals.',0]],TF)),
  pg('AI Practice Paper (9)','My AI rules keep me safe.','Practise rules for using AI.',
   CH('25. Private or OK to share? Circle. (4 marks)',[['my school name',0],['my favourite colour',1],['a photo of my home',0],['my favourite fruit',1]],['private','OK to share']),
   CH('26. What do I do? Circle. (4 marks)',[['I want to try a new AI app.',['ask a grown-up first','try it alone'],0],['AI tells me something strange.',['believe it','check with a grown-up'],1],['AI asks for my address.',['do not tell it','type it in'],0],['I have used a screen for a long time.',['keep going','take a break'],1]]),
   BK(['grown-up','password','tell']),
   F('27. Fill in my AI rules. (3 marks)',['Always ask a {{grown-up}} before using AI.','Never share my {{password}}.','If AI says something unkind, I {{tell}} a grown-up.'],1)),
  pg('AI Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Think about patterns, instructions, mistakes, animals and AI rules.',
   CH('28. True or false? Circle. (5 marks)',[['AI looks for clues in pictures.',0],['A robot can guess what we mean.',1],['Mistakes help us learn.',0],['AI is always right.',1],['A grown-up should help me use AI.',0]],TF),
   CH('29. Spot the mistake. Circle the wrong one. (3 marks)',[['',['Give clear steps.','Give messy steps.'],1],['',['Share my password.','Keep my password private.'],0],['',['A vet looks after sick animals.','An app looks after sick animals.'],1]]),
   WR('30. Write one way AI can help people. (2 marks)',['______________________________________________________']),
   WR(...HOW))];

 addPaper('maths',[
  pg('Maths Practice Paper (1)',ASK+'193.','Practise counting, comparing and number names for the December test.',
   SC(193),
   BX('1. Count on and count back. Fill in the missing numbers. (6 marks)',['13|14|{{15}}|16|{{17}}|18','20|19|{{18}}|17|{{16}}|15','{{9}}|10|11|{{12}}|13|14']),
   F('2. Write >, < or =. (4 marks)',['14 {{>}} 11','9 {{<}} 16','18 {{=}} 18','12 {{<}} 20'],4),
   MA('3. Match the number to its name. Write the letter in the box. (4 marks)',['17','39','44','31'],['seventeen','thirty-nine','forty-four','thirty-one']),
   F('4. Write the number in words. (3 marks)',['15 = {{fifteen}}','28 = {{twenty-eight}}','46 = {{forty-six}}'],3),
   F('5. Write the number. (3 marks)',['nineteen = {{19}}','thirty-five = {{35}}','forty-two = {{42}}'],3)),
  pg('Maths Practice Paper (2)','Add and take away within 20. Use counting on, counting back and making 10.','Practise adding, taking away and fact families within 20.',
   F('6. Order from smallest to biggest. (2 marks)',['15, 9, 19, 12 → {{9, 12, 15, 19}}','18, 20, 11, 14 → {{11, 14, 18, 20}}'],1),
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'Making 10: for 8 + 5, take 2 from the 5 to make 10. Then 10 + 3 = 13.','Make 10 first'),
   F('7. Add by counting on. (4 marks)',['12 + 3 = {{15}}','15 + 4 = {{19}}','11 + 6 = {{17}}','13 + 5 = {{18}}'],4),
   F('8. Add by making 10. (4 marks)',['9 + 4 = {{13}}','8 + 6 = {{14}}','7 + 5 = {{12}}','9 + 8 = {{17}}'],4),
   F('9. Take away by counting back. (4 marks)',['17 - 3 = {{14}}','19 - 5 = {{14}}','15 - 4 = {{11}}','20 - 6 = {{14}}'],4),
   F('10. Take away from 10. (3 marks)',['10 - 4 = {{6}}','10 - 7 = {{3}}','10 - 9 = {{1}}'],3),
   F('11. Complete the fact family for 6, 8 and 14. (4 marks)',['6 + 8 = {{14}}','8 + 6 = {{14}}','14 - 6 = {{8}}','14 - 8 = {{6}}'],4)),
  pg('Maths Practice Paper (3)','Numbers to 100. Think about tens and ones.','Practise tens and ones, number patterns, comparing and ordering to 100.',
   F('12. Tens and ones. (4 marks)',['5 tens and 3 ones = {{53}}','7 tens and 0 ones = {{70}}','86 = {{8}} tens and 6 ones','49 = 4 tens and {{9}} ones'],2),
   BX('13. Count in ones and tens. (4 marks)',['34|35|{{36}}|37|{{38}}|39','45|55|{{65}}|75|{{85}}']),
   F('14. Continue the pattern. (4 marks)',['2, 4, 6, {{8}}, {{10}}','5, 10, 15, {{20}}, {{25}}'],2),
   WP('15. Compare by taking away. (3 marks)',['Ali has 18 marbles. Sara has 12. Ali has {{6}} more marbles than Sara.','A red ribbon is 15 cm long. A blue ribbon is 9 cm long. The red ribbon is {{6}} cm longer.','Class A has 30 children. Class B has 27. Class B has {{3}} fewer children.']),
   F('16. Order from biggest to smallest. (2 marks)',['64, 46, 82, 28 → {{82, 64, 46, 28}}','57, 75, 70, 50 → {{75, 70, 57, 50}}'],1),
   F('17. Write the smaller number. (3 marks)',['67 or 76 → {{67}}','90 or 89 → {{89}}','41 or 14 → {{14}}'],3)),
  pg('Maths Practice Paper (4)','Times tables and picture problems. Keep going: this paper has ten pages.','Practise the 2 and 3 times tables and picture problems.',
   F('18. Times tables of 2 and 3. (6 marks)',['3 × 2 = {{6}}','5 × 2 = {{10}}','9 × 2 = {{18}}','4 × 3 = {{12}}','6 × 3 = {{18}}','10 × 3 = {{30}}'],3),
   BX('19. Count in threes. (3 marks)',['3|6|{{9}}|12|{{15}}|18|{{21}}']),
   FP('20. Look and write the answer. (3 marks)',[['bicycle','4 bikes, 2 wheels each: {{8}} wheels'],['hand-with-fingers-splayed','2 hands, 5 fingers each: {{10}} fingers'],['honeybee','3 groups of 3 bees: {{9}} bees']],3),
   WP('21. Picture problems. (4 marks)',['There are 5 bicycles. Each has 2 wheels. There are {{10}} wheels.','3 children each have 3 balloons. They have {{9}} balloons in all.','Hira has 9 stickers. She gets 6 more. Now she has {{15}} stickers.','There were 16 birds on a tree. 7 flew away. {{9}} birds are left.']))].concat(EXTRA['maths']));

 addPaper('g1-english',[
  pg('English Practice Paper (1)',ASK+'140.','Practise reading a story and answering questions.',
   SC(140),
   PA('The Lost Lunch Box\nSana goes to school on a big yellow bus. She has a new blue lunch box. In class, she reads a book and paints a duck.\nAt lunch time, her lunch box is not in her bag! Sana looks under her desk. She looks in the art room. At last, she finds it next to the paint pots. "Silly me!" she says, and she eats her lunch with a big smile.'),
   CH('1. Circle the right answer. (4 marks)',[['How does Sana go to school?',['by car','by bus'],1],['What colour is the lunch box?',['blue','red'],0],['What does Sana paint?',['a dog','a duck'],1],['Where does she find the lunch box?',['next to the paint pots','under her desk'],0]]),
   CH('2. True or false? Circle. (3 marks)',[['The bus is yellow.',0],['Sana reads a book in class.',0],['Sana is sad at the end.',1]],TF)),

  pg('English Practice Paper (2)','A statement tells. A question asks.','Practise statements, questions and capital letters.',
   CN(['speech-balloon','red-question-mark'],'A statement tells us something and ends with a full stop (.). A question asks something and ends with a question mark (?).','Statements and questions'),
   CH('3. Statement or question? Circle. (4 marks)',[['Where is my pencil',1],['The sun is hot',0],['Can you swim',1],['I like mangoes',0]],['statement','question']),
   F('4. Add a full stop (.) or a question mark (?). (4 marks)',['What is your name{{?}}','My cat is black{{.}}','Do you like rice{{?}}','We go to school by bus{{.}}'],2),
   F('5. Turn the statement into a question. (2 marks)',['It is cold. → {{Is it cold?}}','Ali is tall. → {{Is Ali tall?}}'],2),
   F('6. Write each sentence again with capital letters. (4 marks)',['my book is red. → {{My book is red.}}','i can run fast. → {{I can run fast.}}','we live in karachi. → {{We live in Karachi.}}','the shop opens on monday. → {{The shop opens on Monday.}}'],1)),
  pg('English Practice Paper (3)','Names start with a capital letter. A verb is a doing word.','Practise names, initials and verbs.',
   F('7. Write the initials. (4 marks)',['Sana Malik → {{S. M.}}','Umar Farooq → {{U. F.}}','Ayaan Raza → {{A. R.}}','Hiba Qureshi → {{H. Q.}}'],2),
   CH('8. Circle the word that should start with a capital letter. (3 marks)',[['',['river','ravi'],1],['',['zara','girl'],0],['',['month','june'],1]]),
   F('9. Write these names correctly. (3 marks)',['ali → {{Ali}}','pakistan → {{Pakistan}}','friday → {{Friday}}'],3),
   CH('10. Circle the verb. (4 marks)',[['The dog runs.',['dog','runs'],1],['Sara reads a book.',['reads','book'],0],['Birds fly high.',['Birds','fly'],1],['I eat an apple.',['eat','apple'],0]]),
   BK(['swims','barks','sings','kicks']),
   F('11. Fill in the verb. (4 marks)',['A fish {{swims}} in the pond.','The dog {{barks}} at night.','The bird {{sings}} in the tree.','Bilal {{kicks}} the ball.'],2)),
  pg('English Practice Paper (4)','Listen for the last sound. Keep going: this paper has ten pages.','Practise ending sounds m, d, n and t, and creative writing.',
   BK(['m','d','n','t']),
   FP('12. Write the last sound. (6 marks)',[['bed','be{{d}}'],['drum','dru{{m}}'],['pen','pe{{n}}'],['cat','ca{{t}}'],['bread','brea{{d}}'],['sun','su{{n}}']],3),
   CH('13. Circle the word with the right ending. (3 marks)',[['ends in m',['had','ham','hat'],1],['ends in n',['tent','ted','ten'],2],['ends in d',['red','ram','rat'],0]]),
   CN(['kite','sun','national-park'],'Look at the pictures. A child is flying a kite in the park on a sunny day.','Picture prompt'),
   WR('14. Write three sentences about the picture prompt. Use capital letters and full stops. (6 marks)',['______________________________________________________','______________________________________________________','______________________________________________________']))].concat(EXTRA['g1-english']));

 addPaper('g1-urdu',[
  pg('امتحانی پرچہ (۱)|Practice paper 1','ہر سوال کریں۔ بڑے سوال پڑھ کر سنا سکتے ہیں۔ ۱۲۳ میں سے نمبر دیں۔','Practise breaking and joining heavy sounds for the December test.',
   SCU(123),
   CN(['open-book','writing-hand'],'بھاری آواز کے لیے حرف کے ساتھ دو چشمی ھ لگاتے ہیں: ب + ھ = بھ ، چ + ھ = چھ ، ت + ھ = تھ','دو چشمی ھ'),
   F('۱۔ توڑ کر لکھیں۔ (۶ نمبر)',['بھا = {{ب + ھ + ا}}','چھو = {{چ + ھ + و}}','تھی = {{ت + ھ + ی}}','جھے = {{ج + ھ + ے}}','پھا = {{پ + ھ + ا}}','ٹھو = {{ٹ + ھ + و}}'],2,1),
   F('۲۔ جوڑ کر لکھیں۔ (۶ نمبر)',['پ + ھ + ی = {{پھی}}','ٹ + ھ + ا = {{ٹھا}}','ب + ھ + و = {{بھو}}','چ + ھ + ے = {{چھے}}','ج + ھ + ا = {{جھا}}','ت + ھ + و = {{تھو}}'],2,1)),
  pg('امتحانی پرچہ (۲)|Practice paper 2','ھ کو ا، و، ی اور ے سے ملائیں۔','Practise joining ھ with ا و ی ے.',
   MA('۳۔ ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)',['بھ + ا','چھ + و','تھ + ی','جھ + ے'],['بھا','چھو','تھی','جھے']),
   CH('۴۔ صحیح جوڑ پر دائرہ لگائیں۔ (۴ نمبر)',[['ک + ھ + ا',['کھا','کہا'],0],['گ + ھ + ی',['گہی','گھی'],1],['د + ھ + و',['دھو','دہو'],0],['پ + ھ + ے',['پہے','پھے'],1]]),
   CH('۵۔ بھاری لفظ پر دائرہ لگائیں۔ (۳ نمبر)',[['',['گھر','گر'],0],['',['کتا','کھانا'],1],['',['دودھ','دود'],0]])),
  pg('امتحانی پرچہ (۳)|Practice paper 3','تصویر دیکھیں اور بھاری لفظ لکھیں۔','Practise writing heavy words from pictures.',
   BK(['ہاتھی','ڈھول','بھالو','ہاتھ','جھاگ','گھوڑا','گھڑی','پھول']),
   FP('۶۔ تصویر دیکھ کر نام لکھیں۔ (۸ نمبر)',[['elephant','{{ہاتھی}}'],['drum','{{ڈھول}}'],['bear','{{بھالو}}'],['raised-hand','{{ہاتھ}}'],['bubbles','{{جھاگ}}'],['horse','{{گھوڑا}}'],['alarm-clock','{{گھڑی}}'],['tulip','{{پھول}}']],3),
   CH('۷۔ بھاری لفظ ہے یا نہیں؟ بھاری لفظ میں رنگ بھریں۔ (۴ نمبر)',[['مچھلی',0],['کتاب',1],['بھائی',0],['قلم',1]],['بھاری','بھاری نہیں'])),
  pg('امتحانی پرچہ (۴)|Practice paper 4','گنتی ایک سے پانچ تک۔ آگے چلیں: اس پرچے کے دس صفحے ہیں۔','Practise counting from one to five in Urdu.',
   F('۸۔ گنتی لفظوں میں لکھیں۔ (۵ نمبر)',['۱ = {{ایک}}','۲ = {{دو}}','۳ = {{تین}}','۴ = {{چار}}','۵ = {{پانچ}}'],5,1),
   F('۹۔ خالی جگہ پر گنتی لکھیں۔ (۷ نمبر)',['ایک، {{دو}}، تین، {{چار}}، پانچ','پانچ، {{چار}}، تین، {{دو}}، ایک','{{ایک}}، دو، {{تین}}، چار، {{پانچ}}'],1,1),
   WR('۱۰۔ دو بھاری لفظوں سے ایک جملہ بنائیں۔ (۲ نمبر)',['____________________________________']))].concat(EXTRA['g1-urdu']));

 addPaper('science',[
  pg('Science Practice Paper (1)',ASK+'117.','Practise groups of living things for the December test.',
   SC(117),
   CN(['cow','eagle','fish','snake','frog','ant'],'Plants and animals are living things. Animal groups: mammals, birds, fish, reptiles, amphibians, insects.','Groups of living things'),
   CP('1. Living or non-living? Circle. (4 marks)',[['cat','a cat',0],['rock','a rock',1],['sunflower','a sunflower',0],['pencil','a pencil',1]],['living','non-living']),
   MA('2. Match the animal to its group. Write the letter in the box. (6 marks)',['cow','parrot','shark','lizard','frog','bee'],['mammal','bird','fish','reptile','amphibian','insect'])),

  pg('Science Practice Paper (2)','Name the parts of a plant.','Practise the parts of a plant.',
   CN(['potted-plant','sunflower'],'A plant has roots, a stem, leaves and flowers. Many also make fruit and seeds.','Parts of a plant'),
   BK(['roots','stem','leaves','flower','seeds']),
   F('3. Fill in the part. (5 marks)',['The {{roots}} take in water from the soil.','The {{stem}} holds the plant up.','The {{leaves}} make food using sunlight.','The {{flower}} makes seeds.','New plants grow from {{seeds}}.'],1),
   CP('4. Which part do we eat? Circle. (4 marks)',[['carrot','carrot',0],['leafy-green','spinach',1],['broccoli','broccoli',2],['red-apple','apple',3]],['root','leaf','flower','fruit']),
   CH('5. True or false? Circle. (2 marks)',[['The stem carries water up the plant.',0],['Roots grow up in the air.',1]],TF)),
  pg('Science Practice Paper (3)','How does a seed grow?','Practise how plants grow and what they need.',
   BK(['seed','shoot','leaves','flower']),
   CY('6. How a plant grows. Fill in the missing words. (4 marks)',[['droplet','Plant the {{seed}} and water it'],['seedling','A tiny {{shoot}} comes up'],['potted-plant','It grows more {{leaves}}'],['sunflower','It grows a {{flower}}']]),
   CP('7. Does a plant need it to grow? Circle. (4 marks)',[['droplet','water',0],['sun','sunlight',0],['candy','sweets',1],['television','a TV',1]],['needs','does not need']),
   CH('8. Circle the right answer. (2 marks)',[['A plant kept in a dark cupboard will ...',['grow well','turn yellow and weak'],1],['A plant with no water will ...',['wilt','grow faster'],0]])),

  pg('Science Practice Paper (4)','Animals grow and change. Keep going: this paper has ten pages.','Practise how animals grow.',
   BK(['egg','caterpillar','pupa']),
   CY('9. The life cycle of a butterfly. Fill in. (3 marks)',[['egg','{{egg}}'],['bug','{{caterpillar}}'],['leaf-fluttering-in-wind','{{pupa}}'],['butterfly','butterfly']],true),
   MA('10. Match the animal to its young one. Write the letter in the box. (4 marks)',['cat','dog','hen','cow'],['kitten','puppy','chick','calf']),
   CH('11. True or false? Circle. (3 marks)',[['A chick hatches from an egg.',0],['A tadpole grows into a frog.',0],['A baby always looks just like its parent.',1]],TF),
   WR('12. Write one way you have changed since you were a baby. (2 marks)',['______________________________________________________']))].concat(EXTRA['science']));

 addPaper('social',[
  pg('Social Studies Practice Paper (1)',ASK+'115.','Practise our neighbourhood for the December test.',
   SC(115),
   CN(['house','school','hospital','convenience-store','national-park','mosque'],'A neighbourhood is the area around our home, with places we use.','Neighbourhood'),
   CH('1. Where do we go? Circle. (4 marks)',[['To buy bread, we go to the ...',['bakery','hospital'],0],['When we are ill, we go to the ...',['park','hospital'],1],['To post a letter, we go to the ...',['post office','school'],0],['To play on the swings, we go to the ...',['shop','park'],1]]),
   MA('2. Match the helper to the job. Write the letter in the box. (4 marks)',['doctor','postman','firefighter','police officer'],['looks after sick people','brings letters','puts out fires','keeps us safe on the roads']),
   CH('3. True or false? Circle. (2 marks)',[['Good neighbours help each other.',0],['We should throw litter in the street.',1]],TF)),
  pg('Social Studies Practice Paper (2)','Think about your school: the people, the places and the rules.','Practise learning about school.',
   CH('4. Who is it? Circle. (4 marks)',[['Who teaches us?',['teacher','driver'],0],['Who looks after the school gate?',['cook','guard'],1],['Who is in charge of the school?',['principal','gardener'],0],['Who keeps the school clean?',['pilot','cleaner'],1]]),
   MA('5. Match the place to what we do there. Write the letter in the box. (4 marks)',['library','playground','classroom','canteen'],['read books','play games','learn lessons','buy food']),
   CP('6. Good or not good? Circle. (4 marks)',[['person-running','running in the corridor',1],['raised-hand','putting up my hand to speak',0],['litter-in-bin-sign','putting litter in the bin',0],['pouting-face','shouting in class',1]],['good','not good']),
   WR('7. Write two things you like about your school. (2 marks)',['1. __________________   2. __________________'])),
  pg('Social Studies Practice Paper (3)','Look at the map carefully. North is at the top.','Practise reading a map with directions.',
   CN(['world-map','compass'],'A map is a drawing of a place seen from above. A key tells us what the symbols mean. N, S, E and W stand for north, south, east and west.','Maps'),
   {t:"map",rows:["bread:Bakery|mosque:Mosque|national-park:Park","school:School|house:My house|hospital:Hospital","convenience-store:Shop|fire-engine:Fire station|post-office:Post office"]},
   CH('8. Use the map. Circle. (5 marks)',[['What is north of My house?',['Mosque','Shop'],0],['What is south of My house?',['Bakery','Fire station'],1],['What is east of My house?',['Hospital','School'],0],['What is west of My house?',['Park','School'],1],['What is in the top right corner?',['Park','Shop'],0]])),

  pg('Social Studies Practice Paper (4)','Think about maps, then draw your own. Keep going: this paper has ten pages.','Practise maps and our neighbourhood.',
   BK(['above','key','north']),
   F('9. Fill in. (3 marks)',['A map shows a place from {{above}}.','The {{key}} tells us what the symbols mean.','N stands for {{north}}.'],1),
   CH('10. True or false? Circle. (4 marks)',[['A map can show roads and buildings.',0],['North is at the top of most maps.',0],['A map key tells us the time.',1],['A compass helps us find directions.',0]],TF),
   DR('11. Draw a map of your classroom. Add a key with three symbols. (4 marks)',130),
   WR('12. Write the names of two places near your home. (2 marks)',['1. ____________________   2. ____________________']))].concat(EXTRA['social']));

 addPaper('g1-computer',[
  pg('ICT Practice Paper (1)',ASK+'105.','Practise the keyboard and typing my name.',
   SC(105),
   MA('1. Match the key to its job. Write the letter in the box. (4 marks)',['Shift','Space bar','Backspace','Enter'],['makes a capital letter','makes a gap','deletes a letter','starts a new line']),
   CY('2. Steps to type my name. Fill in. (3 marks)',[['keyboard','Hold {{Shift}} and press the first letter'],['input-latin-letters','Type the other {{letters}}'],['keyboard','Press the {{Space bar}}'],['desktop-computer','Type your surname']]),
   CH('3. Sit well at the computer. Circle. (3 marks)',[['Sit with your back ...',['straight','bent'],0],['Keep your eyes ... from the screen.',['very close','an arm away'],1],['Put your feet ...',['flat on the floor','up on the chair'],0]])),
  pg('ICT Practice Paper (2)','Think about using a tablet and its apps.','Practise touch moves, apps and caring for a tablet.',
   CN(['mobile-phone','hand-with-fingers-splayed'],'We use a tablet by touching the screen. An app is a program on the tablet, like the camera or a drawing app.','Tablets'),
   CH('4. Which touch move is it? Circle. (4 marks)',[['Touch the screen once, quickly.',['swipe','tap'],1],['Slide your finger across the screen.',['swipe','tap'],0],['Move two fingers apart to make it bigger.',['tap','pinch out'],1],['Keep your finger down on an icon.',['press and hold','swipe'],0]]),
   CH('5. Which app do I open? Circle. (3 marks)',[['To take a photo, open the ...',['camera app','calculator app'],0],['To draw a picture, open the ...',['music app','drawing app'],1],['To do sums, open the ...',['calculator app','camera app'],0]]),
   CH('6. True or false? Circle. (4 marks)',[['Charge the tablet when the battery is low.',0],['Eat and drink over the tablet.',1],['Hold the tablet with two hands.',0],['Wash the tablet in water.',1]],TF)),
  pg('ICT Practice Paper (3)','Pictures and sounds go in and come out of a computer. Stay safe online.','Practise input and output devices and asking a grown-up online.',
   CP('7. In or out? Circle. (4 marks)',[['microphone','microphone',0],['speaker-high-volume','speaker',1],['camera','camera',0],['printer','printer',1]],['in (input)','out (output)']),
   MA('8. Match the device to its job. Write the letter in the box. (3 marks)',['headphones','microphone','printer'],['to hear sounds','to record my voice','to print a picture on paper']),
   CH('9. What should I do? Circle. (4 marks)',[['A pop-up says I won a prize.',['click it','ask a grown-up'],1],['Someone online asks for my address.',['tell them','stop and ask a grown-up'],1],['I see something that scares me.',['tell a grown-up','keep it secret'],0],['A game asks for my password.',['ask a grown-up','type it in'],0]]),
   CH('10. Private or OK to share? Circle. (2 marks)',[['my home address',0],['my favourite colour',1]],['private','OK to share'])),
  pg('ICT Practice Paper (4)','Follow the arrows. Keep going: this paper has ten pages.','Practise coding with arrows and finding bugs.',
   {t:"map",rows:["robot:Start|leaf-fluttering-in-wind:Grass|red-apple:Apple","leaf-fluttering-in-wind:Grass|rock:Rock|leaf-fluttering-in-wind:Grass","house:Home|leaf-fluttering-in-wind:Grass|battery:Battery"]},
   CH('11. The robot starts at Start. Where does it stop? Circle. (6 marks)',[['→ →',['Apple','Rock'],0],['↓ ↓',['Battery','Home'],1],['→ ↓',['Rock','Grass'],0],['→ → ↓ ↓',['Home','Battery'],1],['↓',['Grass','Rock'],0],['→ ↓ ↓',['Battery','Grass'],1]]),
   F('12. Find the bug. The code to go from Start to Home should be ↓ ↓, but it is ↓ →. (2 marks)',['The bug is {{→}}. It should be {{↓}}.'],1))].concat(EXTRA['g1-computer']));

 addPaper('g1-ai',[
  pg('AI Practice Paper (1)',ASK+'110.','Practise how AI spots patterns in pictures.',
   SC(110),
   CH('1. Which clue helps? Circle. (3 marks)',[['A bird has ...',['four legs','wings'],1],['A cat has ...',['whiskers','feathers'],0],['A fish has ...',['fur','fins'],1]]),
   BX('2. What comes next? (4 marks)',['circle|square|circle|square|{{circle}}','red|red|blue|red|red|{{blue}}','1|2|3|1|2|{{3}}','A|B|B|A|B|{{B}}']),
   CP('3. Wings or no wings? Circle. (4 marks)',[['eagle','eagle',0],['dog','dog',1],['butterfly','butterfly',0],['fish','fish',1]],['wings','no wings'])),
  pg('AI Practice Paper (2)','Robots need clear instructions, one step at a time.','Practise giving clear instructions in order.',
   CN(['robot','right-arrow'],'A robot cannot guess. It needs clear instructions in the right order.','Instructions'),
   CH('4. Clear or not clear? Circle. (4 marks)',[['Go forward 3 steps.',0],['Go somewhere.',1],['Turn right, then stop.',0],['Do the thing.',1]],['clear','not clear']),
   F('5. Making a sandwich. Write 1, 2, 3 or 4 to put the steps in order. (4 marks)',['Put jam on the bread. {{2}}','Take two slices of bread. {{1}}','Eat the sandwich. {{4}}','Put the second slice on top. {{3}}'],2),
   CH('6. Circle the right answer. (3 marks)',[['A robot needs ... instructions.',['silly','clear'],1],['If an instruction is wrong, the robot ...',['still follows it','fixes it by itself'],0],['Robots follow steps ...',['in any mix','in order'],1]])),
  pg('AI Practice Paper (3)','Mistakes help us learn. AI can help animals too.','Practise learning from mistakes and how AI helps animals.',
   BK(['Try','Check','Fix']),
   CY('7. Try, check, fix. Fill in. (3 marks)',[['thinking-face','{{Try}} it'],['magnifying-glass-tilted-left','{{Check}} it'],['check-mark-button','{{Fix}} it']]),
   CH('8. True or false? Circle. (4 marks)',[['AI can make mistakes.',0],['Mistakes help us learn.',0],['People can help AI fix its mistakes.',0],['AI is always right.',1]],TF),
   CH('9. How does AI help animals? Circle. (4 marks)',[['A camera in the forest can count ...',['animals','clouds'],0],['A smart collar can show where a ... is.',['rock','cow'],1],['An app can listen to ... and name them.',['bird songs','cars'],0],['Who still looks after animals?',['only robots','people'],1]])),
  pg('AI Practice Paper (4)','Rules keep us safe when we use AI. Keep going: this paper has ten pages.','Practise my AI rules.',
   CH('10. Private or OK to share? Circle. (6 marks)',[['my full name and address',0],['my favourite animal',1],['my password',0],['the colour I like',1],['my school name',0],['a funny joke',1]],['private','OK to share']),
   CH('11. What do I do? Circle. (4 marks)',[['AI gives an answer that looks wrong.',['believe it','check with a grown-up'],1],['I want to use an AI app.',['ask a grown-up first','use it alone'],0],['AI says something unkind.',['say it to a friend','tell a grown-up'],1],['I have played on the tablet for a long time.',['take a break','play all night'],0]]),
   WR('12. Write three rules for using AI safely. (3 marks)',['1. ______________________________________','2. ______________________________________','3. ______________________________________']))].concat(EXTRA['g1-ai']));
});

/* D9: Grade 1 Maths topics 1 to 4 (topic 1 was the pilot: two small top-ups only; Number bonds, Addition, Subtraction).
   Same method as the KG D batches: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PSUM=(h,items)=>({t:'picsum',h,items});
 const PSUB=(h,items)=>({t:'picsub',h,items});
 const BOND=items=>({t:'bond',items});

 /* ---- Topic 1 top-ups (pilot pages just under 0.75) ---- */
 mo(11,'Tens and Ones',
  WP('D. Word problem.',['Ammi has 1 box of 10 eggs and 7 more eggs. She has {{17}} eggs.']));
 const wu=PAGES[S].find(p=>p.title==='Numbers to 20 Warm-up ★');
 if(wu)wu.blocks.push(F('D. One more.',['One more than 6 is {{7}}.','One more than 11 is {{12}}.','One more than 15 is {{16}}.','One more than 19 is {{20}}.'],2));

 /* ---- Topic 2: Number bonds ---- */
 mo(4,'Number Bonds to 10',
  F('Find all the ways to make 10.',['0 + {{10}} = 10','1 + {{9}} = 10','2 + {{8}} = 10','3 + {{7}} = 10','4 + {{6}} = 10','5 + {{5}} = 10'],3),
  WP('Word problems.',['There are 10 sweets. 6 are red and the rest are green. {{4}} sweets are green.','Hamza has 10 marbles. He has 3 in one hand. He has {{7}} in the other hand.']));
 mo(5,'Number Bonds to 20',
  NO('Tip: use a bond to 10 to help. 3 + 7 = 10, so 13 + 7 = 20.'),
  F('Use the bond to 10.',['4 + 6 = 10, so 14 + {{6}} = 20','2 + 8 = 10, so 12 + {{8}} = 20','5 + 5 = 10, so 15 + {{5}} = 20','9 + 1 = 10, so 19 + {{1}} = 20'],2),
  WP('Word problems.',['A book has 20 pages. Sara has read 16 pages. She has {{4}} pages left to read.','There are 20 children. 11 are girls. {{9}} are boys.']));
 mo(12,'Number Bond Practice',
  F('Find two ways to make each number.',['6 = 1 + {{5}} = 2 + {{4}}','8 = 6 + {{2}} = 3 + {{5}}','9 = 7 + {{2}} = 4 + {{5}}','7 = 5 + {{2}} = 1 + {{6}}'],2),
  CH('Circle the pair that makes 8.',[['',['5 and 3','4 and 3'],0],['',['6 and 1','6 and 2'],1]]),
  WP('Word problem.',['Zara has 9 bangles. 4 are on her left arm. {{5}} are on her right arm.']));
 mo(13,'How Many More to Make 10?',
  FP('How many more to make 10?',[['egg','7 eggs. {{3}} more make 10.'],['red-apple','2 apples. {{8}} more make 10.'],['balloon','5 balloons. {{5}} more make 10.'],['pencil','9 pencils. {{1}} more makes 10.']]),
  WP('More word problems.',['A box holds 10 crayons. There are 4 in it. {{6}} more crayons fill the box.']));
 addPages(S,'Number bonds',[
  pg('Number Bonds Warm-up ★','Start here if number bonds are new. Use your fingers to help.','Find number bonds to 5 and to 10 with support.',
   CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'A number bond shows two parts that make a whole. Hold up 10 fingers. Fold down 3. You can see 7 standing up: 3 and 7 make 10.','Two parts make a whole'),
   BOND([[5,2,3,2],[5,4,1,2],[5,5,0,2],[10,6,4,2],[10,8,2,2],[10,1,9,2]]),
   PSUM('Count both groups. How many in all?',[[4,1,'star'],[3,2,'circle'],[6,4,'heart']]),
   F('Make 5.',['1 + {{4}} = 5','2 + {{3}} = 5','0 + {{5}} = 5','4 + {{1}} = 5'],2)),
  pg('Number Bonds Challenge ★★★','Think carefully. Show your thinking.','Reason with number bonds to 10 and 20.',
   F('A. True or false? Write T or F.',['6 + 4 = 10 {{T}}','7 + 2 = 10 {{F}}','12 + 8 = 20 {{T}}','15 + 4 = 20 {{F}}','10 + 10 = 20 {{T}}','9 + 1 = 10 {{T}}'],2),
   F('B. Spot the mistake. Write the right answer.',['Raza says 3 + 6 = 10. The right sum is 3 + {{7}} = 10.','Hira says 14 + 4 = 20. The right sum is 14 + {{6}} = 20.'],1),
   F('C. Missing numbers.',['{{7}} + 3 = 6 + {{4}}','8 + 2 = {{5}} + 5','11 + {{9}} = 20','{{0}} + 20 = 20'],2),
   F('D. Puzzles.',['I am a number. If you add me to 7, you get 10. I am {{3}}.','Two numbers that are the same make 10. Each one is {{5}}.','A whole is 20. One part is 13. The other part is {{7}}.']),
   WP('E. Think it through.',['Ammi bakes 20 biscuits. 10 go in a tin and 6 go on a plate. {{4}} biscuits are left.'])),
  pg('Topic Test: Number bonds (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check number bonds to 10.',
   SC(34,17,27),
   NO('1. Write the missing part in each bond. (6 marks)'),
   BOND([[10,7,3,2],[10,4,6,1],[10,5,5,2],[10,9,1,1],[8,6,2,2],[9,3,6,1]]),
   F('2. Make 10. (6 marks)',['8 + {{2}} = 10','{{6}} + 4 = 10','1 + {{9}} = 10','{{3}} + 7 = 10','5 + {{5}} = 10','{{10}} + 0 = 10'],3),
   CH('3. Circle the pair that makes 10. (3 marks)',[['',['6 and 4','6 and 3'],0],['',['8 and 1','8 and 2'],1],['',['7 and 3','5 and 4'],0]])),
  pg('Topic Test: Number bonds (2)','Answer every question. Add up your marks from both pages.','Check number bonds to 20 and word problems.',
   F('4. Make 20. (6 marks)',['12 + {{8}} = 20','{{5}} + 15 = 20','17 + {{3}} = 20','{{11}} + 9 = 20','10 + {{10}} = 20','{{2}} + 18 = 20'],3),
   F('5. How many more to make 10? (6 marks)',['6 → {{4}}','8 → {{2}}','1 → {{9}}','3 → {{7}}','5 → {{5}}','9 → {{1}}'],3),
   WP('6. Word problems. (3 marks)',['There are 10 birds. 4 fly away. {{6}} birds stay.','Bilal has 20 rupees. He spends 12 rupees. He has {{8}} rupees left.','A team needs 10 players. 7 are here. {{3}} more players must come.']),
   F('7. True or false? Write T or F. (4 marks)',['2 + 8 = 10 {{T}}','13 + 6 = 20 {{F}}','5 + 4 = 10 {{F}}','16 + 4 = 20 {{T}}'],2),
   HOW),
  pg('Word Mat: Number bonds','Keep this mat on the table while you work. Read the bonds aloud.','Know the bonds to 10 and to 20 and the words for them.',
   NO('<b>Bonds to 10</b><br><span style="font-size:20px">0 + 10 &nbsp; 1 + 9 &nbsp; 2 + 8 &nbsp; 3 + 7 &nbsp; 4 + 6 &nbsp; 5 + 5</span>'),
   NO('<b>Bonds to 20</b><br><span style="font-size:20px">10 + 10 &nbsp; 11 + 9 &nbsp; 12 + 8 &nbsp; 13 + 7 &nbsp; 14 + 6 &nbsp; 15 + 5 &nbsp; 16 + 4 &nbsp; 17 + 3 &nbsp; 18 + 2 &nbsp; 19 + 1 &nbsp; 20 + 0</span>'),
   BOND([[10,6,4,-1],[20,13,7,-1]]),
   NO('<b>Maths words</b><br><b>whole</b>: the total · <b>part</b>: one of the numbers that make the whole<br><b>number bond</b>: two parts that make a whole · <b>make 10</b> · <b>how many more?</b><br>Tip: if you know 3 + 7 = 10, you also know 7 + 3 = 10 and 13 + 7 = 20.'),
   {t:'numline'},
   BK(['whole','part','bond','make','more','total','pair','add']),
   DR('Draw 10 dots in two colours. Write the bond.',110))]);

 /* ---- Topic 3: Addition ---- */
 mo(6,'Adding Within 10',
  PSUM('C. Count and add.',[[2,6,'square'],[5,3,'circle']]),
  FP('D. Add the pictures.',[['mango','3 mangoes and 4 mangoes make {{7}}.'],['balloon','5 balloons and 2 balloons make {{7}}.'],['egg','6 eggs and 3 eggs make {{9}}.'],['kite','4 kites and 4 kites make {{8}}.']]));
 mo(7,'Adding Within 20',
  F('C. Count on from the bigger number.',['3 + 12 = {{15}}','2 + 16 = {{18}}','4 + 13 = {{17}}','5 + 11 = {{16}}','1 + 18 = {{19}}','6 + 10 = {{16}}'],3),
  WP('D. More word problems.',['A class has 11 girls and 8 boys. There are {{19}} children.','Hira picks 7 roses and 6 tulips. She has {{13}} flowers.']));
 mo(14,'Doubles',
  FP('C. Double the pictures.',[['lady-beetle','A ladybird has 3 spots on each wing. It has {{6}} spots.'],['hand-with-fingers-splayed','Two hands have 5 fingers each. That is {{10}} fingers.'],['spider','A spider has 4 legs on each side. It has {{8}} legs.'],['game-die','Two dice both show 6. That makes {{12}}.']]),
  F('D. Near doubles. Use the double to help.',['5 + 5 = 10, so 5 + 6 = {{11}}','4 + 4 = 8, so 4 + 5 = {{9}}','7 + 7 = 14, so 7 + 8 = {{15}}','6 + 6 = 12, so 6 + 7 = {{13}}'],2));
 mo(15,'Adding Three Numbers',
  NO('Tip: look for two numbers that make 10 first. 7 + 5 + 3: 7 + 3 = 10, then 10 + 5 = 15.'),
  F('C. Find the 10 first.',['6 + 3 + 4 = {{13}}','2 + 9 + 8 = {{19}}','5 + 5 + 7 = {{17}}','1 + 6 + 9 = {{16}}','8 + 4 + 2 = {{14}}','3 + 7 + 7 = {{17}}'],2),
  WP('D. Word problem.',['In the garden there are 4 hens, 6 ducks and 3 goats. There are {{13}} animals.','Bilal reads 5 pages, then 5 pages, then 8 pages. He reads {{18}} pages.']));
 addPages(S,'Addition',[
  pg('Addition Warm-up ★','Start here if adding is new. Count all the pictures.','Add two small groups with a total up to 10.',
   PSUM('A. Count and add.',[[2,1,'star'],[3,3,'heart'],[4,2,'circle'],[5,1,'square']]),
   FP('B. Add.',[['red-apple','2 apples and 2 apples make {{4}}.'],['duck','3 ducks and 1 duck make {{4}}.']]),
   F('C. Solve.',['1 + 2 = {{3}}','3 + 2 = {{5}}','4 + 1 = {{5}}','2 + 4 = {{6}}','5 + 3 = {{8}}','6 + 1 = {{7}}'],3),
   WP('D. A grown-up reads. Write the answer.',['Ali has 3 kites. He gets 2 more. He has {{5}} kites.','There are 4 cats and 4 dogs. There are {{8}} pets.']),
   NO('Tip: put the bigger number in your head and count on with your fingers.')),
  pg('Addition Challenge ★★★','Think carefully. Show your thinking.','Reason about adding within 20.',
   F('A. True or false? Write T or F.',['8 + 5 = 13 {{T}}','6 + 6 = 13 {{F}}','9 + 7 = 7 + 9 {{T}}','10 + 9 = 18 {{F}}','4 + 4 + 4 = 12 {{T}}','12 + 0 = 12 {{T}}'],2),
   F('B. Spot the mistake. Write the right answer.',['Zain says 7 + 8 = 14. It is {{15}}.','Hira says 9 + 9 = 19. It is {{18}}.'],1),
   F('C. Missing numbers.',['8 + {{6}} = 14','{{9}} + 5 = 14','7 + {{7}} = 14','{{11}} + 3 = 14','5 + 5 + {{4}} = 14','6 + {{2}} + 6 = 14'],2),
   F('D. Puzzles.',['I am double 8. I am {{16}}.','I am 3 more than 15. I am {{18}}.','Write two different sums that make 12: {{6 + 6}} and {{8 + 4}}.']),
   WP('E. Think it through.',['Sara has 7 shells. Ali has 5 more than Sara. Ali has {{12}} shells.'])),
  pg('Topic Test: Addition (1)','Answer every question. Ask a grown-up to mark it out of 39.','Check adding within 10 and 20.',
   SC(39,20,31),
   PSUM('1. Count and add. (3 marks)',[[4,3,'star'],[5,5,'circle'],[6,2,'heart']]),
   F('2. Solve. (9 marks)',['5 + 4 = {{9}}','3 + 6 = {{9}}','7 + 2 = {{9}}','10 + 6 = {{16}}','8 + 7 = {{15}}','12 + 5 = {{17}}','9 + 4 = {{13}}','14 + 3 = {{17}}','11 + 9 = {{20}}'],3),
   F('3. Count on from the bigger number. (6 marks)',['2 + 9 = {{11}}','3 + 14 = {{17}}','1 + 15 = {{16}}','4 + 12 = {{16}}','2 + 17 = {{19}}','5 + 13 = {{18}}'],3),
   CH('4. Circle the right answer. (3 marks)',[['7 + 6 =',['13','12'],0],['9 + 8 =',['16','17'],1],['5 + 9 =',['14','15'],0]])),
  pg('Topic Test: Addition (2)','Answer every question. Add up your marks from both pages.','Check doubles, adding three numbers and word problems.',
   F('5. Doubles. (4 marks)',['3 + 3 = {{6}}','6 + 6 = {{12}}','Double 8 is {{16}}.','Double 10 is {{20}}.'],2),
   F('6. Add three numbers. (4 marks)',['3 + 4 + 2 = {{9}}','5 + 5 + 6 = {{16}}','8 + 1 + 2 = {{11}}','4 + 6 + 7 = {{17}}'],2),
   WP('7. Word problems. (6 marks: 2 each)',['There are 9 cars in a car park. 6 more come. There are {{15}} cars.','Ammi buys 8 oranges and 8 bananas. She buys {{16}} fruits.','Zara has 5 red, 4 yellow and 5 green crayons. She has {{14}} crayons.']),
   F('8. Missing numbers. (4 marks)',['6 + {{7}} = 13','{{8}} + 8 = 16','9 + {{9}} = 18','{{10}} + 5 = 15'],2),
   HOW),
  pg('Word Mat: Addition','Keep this mat on the table while you work. Read the words together.','Know the words and ways to add within 20.',
   NO('<b>Adding words</b><br><b>add</b> · <b>plus</b> (+) · <b>altogether</b> · <b>in all</b> · <b>total</b> · <b>sum</b> · <b>more</b> · <b>equals</b> (=)'),
   CN(['red-apple','red-apple'],'Adding puts groups together. 4 apples and 3 apples make 7 apples: 4 + 3 = 7. You can add in any order: 3 + 4 = 7 too.','Putting together'),
   {t:'numline'},
   NO('<b>Ways to add</b><br>1. Count on from the bigger number: 9 + 3 → 9 … 10, 11, 12.<br>2. Use doubles: 6 + 6 = 12, so 6 + 7 = 13.<br>3. Make 10 first: 8 + 5 = 8 + 2 + 3 = 13.<br><b>Doubles:</b> 1+1=2 · 2+2=4 · 3+3=6 · 4+4=8 · 5+5=10 · 6+6=12 · 7+7=14 · 8+8=16 · 9+9=18 · 10+10=20'),
   BK(['add','plus','total','sum','altogether','double','count on','equals']),
   DR('Draw a picture for 6 + 5. Write the answer.',110))]);

 /* ---- Topic 4: Subtraction ---- */
 mo(8,'Taking Away Within 10',
  PSUB('C. Cross out and write.',[[8,2,'square'],[5,3,'circle']]),
  FP('D. Take away.',[['cookie','8 biscuits. Ali eats 3. {{5}} are left.'],['balloon','6 balloons. 2 pop. {{4}} are left.'],['bird','9 birds. 4 fly away. {{5}} are left.'],['fish','7 fish. 7 swim away. {{0}} are left.']]));
 mo(9,'Subtracting Within 20',
  F('C. Take away 10.',['17 − 10 = {{7}}','14 − 10 = {{4}}','20 − 10 = {{10}}','19 − 10 = {{9}}','12 − 10 = {{2}}','15 − 10 = {{5}}'],3),
  CH('D. Circle the right answer.',[['16 − 7 =',['9','8'],0],['13 − 5 =',['7','8'],1],['20 − 4 =',['16','14'],0],['11 − 3 =',['9','8'],1]]),
  WP('E. Word problem.',['There are 18 eggs. 9 break. {{9}} eggs are not broken.']));
 mo(16,'Missing Numbers in Subtraction',
  NO('Tip: adding and taking away are a family. 6 + 4 = 10, so 10 − 4 = 6 and 10 − 6 = 4.'),
  F('C. Write the fact family.',['5 + 3 = 8, 3 + 5 = 8, 8 − 3 = {{5}}, 8 − 5 = {{3}}','9 + 6 = 15, 6 + 9 = 15, 15 − 6 = {{9}}, 15 − 9 = {{6}}'],1),
  WP('D. Word problems.',['Zain had some kites. He gave away 3. He has 7 left. He had {{10}} kites.','There were 12 mangoes. Some were eaten. 5 are left. {{7}} were eaten.']));
 mo(17,'Counting Back',
  BX('C. Count back. Fill in.',['20|19|{{18}}|17|{{16}}|15|{{14}}','13|{{12}}|11|{{10}}|9|{{8}}|7']),
  F('D. Count back to subtract.',['15 − 3 = {{12}}','18 − 5 = {{13}}','10 − 4 = {{6}}','13 − 7 = {{6}}'],2),
  WP('E. Word problem.',['Sara has 17 rupees. A pencil costs 5 rupees. After buying it she has {{12}} rupees.']));
 addPages(S,'Subtraction',[
  pg('Subtraction Warm-up ★','Start here if taking away is new. Cross out the pictures.','Take away from a small group and count what is left.',
   PSUB('A. Cross out and write.',[[4,1,'star'],[5,2,'heart'],[6,3,'circle'],[3,3,'square']]),
   FP('B. Take away.',[['red-apple','5 apples. Eat 1. {{4}} are left.'],['duck','4 ducks. 2 swim away. {{2}} are left.']]),
   F('C. Solve.',['3 − 1 = {{2}}','5 − 2 = {{3}}','4 − 4 = {{0}}','6 − 1 = {{5}}','7 − 2 = {{5}}','5 − 0 = {{5}}'],3),
   WP('D. A grown-up reads. Write the answer.',['There are 6 birds. 2 fly away. {{4}} birds are left.','Sara has 5 sweets. She eats 3. She has {{2}} sweets left.']),
   NO('Tip: start at the big number and count back on your fingers.')),
  pg('Subtraction Challenge ★★★','Think carefully. Show your thinking.','Reason about subtracting within 20.',
   F('A. True or false? Write T or F.',['14 − 6 = 8 {{T}}','10 − 3 = 6 {{F}}','9 − 0 = 9 {{T}}','12 − 12 = 1 {{F}}','20 − 5 = 15 {{T}}','16 − 8 = 8 {{T}}'],2),
   F('B. Spot the mistake. Write the right answer.',['Bilal says 15 − 7 = 9. It is {{8}}.','Hira says 13 − 4 = 8. It is {{9}}.'],1),
   F('C. Missing numbers.',['{{17}} − 8 = 9','14 − {{5}} = 9','{{20}} − 11 = 9','12 − {{3}} = 9'],2),
   F('D. Puzzles.',['I am 6 less than 15. I am {{9}}.','Take me away from 18 and you get 10. I am {{8}}.','Write two different take aways that give 5: {{10 − 5}} and {{12 − 7}}.']),
   WP('E. Think it through.',['Ali has 16 marbles. He gives 4 to Sara and 5 to Zain. He has {{7}} marbles left.'])),
  pg('Topic Test: Subtraction (1)','Answer every question. Ask a grown-up to mark it out of 38.','Check taking away within 10 and 20.',
   SC(38,19,30),
   PSUB('1. Cross out and write. (3 marks)',[[9,5,'star'],[7,4,'circle'],[10,8,'heart']]),
   F('2. Solve. (9 marks)',['8 − 3 = {{5}}','10 − 6 = {{4}}','7 − 7 = {{0}}','15 − 5 = {{10}}','18 − 9 = {{9}}','14 − 6 = {{8}}','20 − 7 = {{13}}','16 − 4 = {{12}}','13 − 8 = {{5}}'],3),
   F('3. Take away 10. (6 marks)',['16 − 10 = {{6}}','13 − 10 = {{3}}','18 − 10 = {{8}}','11 − 10 = {{1}}','20 − 10 = {{10}}','19 − 10 = {{9}}'],3),
   CH('4. Circle the right answer. (3 marks)',[['12 − 5 =',['7','8'],0],['17 − 9 =',['9','8'],1],['14 − 7 =',['7','6'],0]])),
  pg('Topic Test: Subtraction (2)','Answer every question. Add up your marks from both pages.','Check missing numbers, counting back and word problems.',
   F('5. Missing numbers. (4 marks)',['12 − {{4}} = 8','{{15}} − 5 = 10','19 − {{9}} = 10','{{9}} − 3 = 6'],2),
   F('6. Fact family. Use 7 + 5 = 12. (3 marks)',['5 + 7 = {{12}}','12 − 5 = {{7}}','12 − 7 = {{5}}'],3),
   WP('7. Word problems. (6 marks: 2 each)',['There are 15 children in the park. 6 go home. {{9}} children are still there.','Ammi made 20 samosas. We ate 12. {{8}} samosas are left.','Hamza had 11 balloons. 3 popped. He has {{8}} balloons.']),
   F('8. True or false? Write T or F. (4 marks)',['10 − 4 = 6 {{T}}','15 − 8 = 6 {{F}}','20 − 9 = 11 {{T}}','13 − 5 = 9 {{F}}'],2),
   HOW),
  pg('Word Mat: Subtraction','Keep this mat on the table while you work. Read the words together.','Know the words and ways to subtract within 20.',
   NO('<b>Take away words</b><br><b>take away</b> · <b>minus</b> (−) · <b>subtract</b> · <b>left</b> · <b>fewer</b> · <b>less</b> · <b>difference</b> · <b>how many more?</b>'),
   CN(['cookie','cookie'],'Taking away means some go and we count what is left. 7 biscuits, eat 3, 4 are left: 7 − 3 = 4.','Taking away'),
   {t:'numline'},
   NO('<b>Ways to subtract</b><br>1. Cross out pictures and count what is left.<br>2. Count back on a number line: 12 − 3 → 11, 10, 9.<br>3. Use a fact family: 9 + 6 = 15, so 15 − 6 = 9 and 15 − 9 = 6.<br>4. Take away 10: 17 − 10 = 7.'),
   BK(['take away','minus','subtract','left','fewer','count back','difference','equals']),
   DR('Draw 12 circles. Cross out 5. Write the sum.',110))]);
});

/* D10: Grade 1 Maths topics 5 to 8 (2 times table, Shapes and lines, Money, Time).
   Same method as D9: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const GRP=(h,items)=>({t:'groups',h,items});
 const OE=['odd','even'];

 /* ---- Topic 5: 2 times table ---- */
 mo(10,'The 2 Times Table',
  F('C. Add the twos. Then write the times fact.',['2 + 2 + 2 = {{6}}, so 3 × 2 = {{6}}','2 + 2 + 2 + 2 + 2 = {{10}}, so 5 × 2 = {{10}}','2 + 2 = {{4}}, so 2 × 2 = {{4}}','2 + 2 + 2 + 2 + 2 + 2 = {{12}}, so 6 × 2 = {{12}}'],1),
  FP('D. Count the pairs.',[['socks','3 pairs of socks: 3 × 2 = {{6}} socks'],['running-shoe','7 pairs of shoes: 7 × 2 = {{14}} shoes'],['gloves','4 pairs of gloves: 4 × 2 = {{8}} gloves'],['eye','5 children have {{10}} eyes.']]));
 mo(18,'Counting in Twos',
  NO('Numbers we say when we count in twos are <b>even</b>: 2, 4, 6, 8, 10 … The numbers in between are <b>odd</b>: 1, 3, 5, 7, 9 …'),
  CH('D. Odd or even? Circle.',[['6',1],['9',0],['14',1],['17',0]],OE));
 mo(19,'Twos Word Problems',
  FP('More twos.',[['duck','Each duck has 2 legs. 7 ducks have {{14}} legs.'],['cherries','Each stalk has 2 cherries. 9 stalks have {{18}} cherries.'],['ear','Each child has 2 ears. 4 children have {{8}} ears.'],['socks','A pack has 2 socks. 6 packs have {{12}} socks.']]),
  WP('Sharing in twos.',['Sara shares 10 sweets equally between 2 friends. Each friend gets {{5}}.','16 children stand in pairs. There are {{8}} pairs.']));
 addPages(S,'2 times table',[
  pg('2 Times Table Warm-up ★','Start here if the 2 times table is new. Count in twos on your fingers.','Make groups of 2 and count in twos to 10.',
   CN(['socks','socks'],'Some things come in twos. A pair of socks is 2 socks. Two pairs is 2, 4: 4 socks.','Pairs'),
   GRP('A. How many groups of 2? How many in all?',[1,2,3,4]),
   BX('B. Count in twos.',['2|{{4}}|6|{{8}}|10','10|{{8}}|6|{{4}}|2']),
   F('C. Solve.',['1 × 2 = {{2}}','2 × 2 = {{4}}','3 × 2 = {{6}}','4 × 2 = {{8}}','5 × 2 = {{10}}','0 × 2 = {{0}}'],3),
   WP('D. A grown-up reads. Write the answer.',['Ali has 2 hands. Sara has 2 hands. There are {{4}} hands.','3 birds each have 2 wings. There are {{6}} wings.'])),
  pg('2 Times Table Challenge ★★★','Think carefully. Show your thinking.','Reason with the 2 times table, odd and even, and halves.',
   F('A. True or false? Write T or F.',['6 × 2 = 12 {{T}}','7 × 2 = 15 {{F}}','2 × 9 = 9 × 2 {{T}}','13 is even {{F}}','10 × 2 = 20 {{T}}','Every number in the 2 times table is even {{T}}'],2),
   F('B. Spot the mistake. Write the right answer.',['Zain says 8 × 2 = 18. It is {{16}}.','Hira says 9 × 2 = 19. It is {{18}}.'],1),
   F('C. Missing numbers.',['{{7}} × 2 = 14','{{5}} × 2 = 10','{{9}} × 2 = 18','2 × {{6}} = 12','{{3}} × 2 = 6','2 × {{10}} = 20'],3),
   F('D. Puzzles.',['I am an even number between 15 and 18. I am {{16}}.','Half of me is 7. I am {{14}}.','10 × 2 = 20, so 11 × 2 = {{22}}.']),
   WP('E. Think it through.',['Bilal has 6 pairs of socks. He loses 1 sock. He has {{11}} socks left.','A boat holds 2 children. 14 children want a ride. They need {{7}} boats.'])),
  pg('Topic Test: 2 times table (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check groups of 2 and the 2 times table.',
   SC(32,16,26),
   GRP('1. How many groups? How many in all? (6 marks)',[2,5,8]),
   F('2. Solve. (8 marks)',['3 × 2 = {{6}}','6 × 2 = {{12}}','1 × 2 = {{2}}','9 × 2 = {{18}}','5 × 2 = {{10}}','8 × 2 = {{16}}','10 × 2 = {{20}}','4 × 2 = {{8}}'],4),
   BX('3. Count in twos. (4 marks)',['2|4|{{6}}|8|{{10}}|12','20|18|{{16}}|14|{{12}}|10']),
   NO('Tip: count in twos on your fingers to check each answer.<br>Remember: 3 × 2 means 3 groups of 2, which is 2 + 2 + 2 = 6.')),
  pg('Topic Test: 2 times table (2)','Answer every question. Add up your marks from both pages.','Check odd and even, doubles and twos word problems.',
   CH('4. Odd or even? Circle. (4 marks)',[['8',1],['15',0],['12',1],['3',0]],OE),
   F('5. Double it. (4 marks)',['Double 4 = {{8}}','Double 7 = {{14}}','Double 9 = {{18}}','Double 5 = {{10}}'],2),
   WP('6. Word problems. (6 marks: 2 each)',['A bicycle has 2 wheels. 6 bicycles have {{12}} wheels.','A plate holds 2 parathas. 7 plates hold {{14}} parathas.','Hamza shares 18 marbles equally between 2 boxes. Each box has {{9}} marbles.']),
   HOW),
  pg('Word Mat: 2 times table','Keep this mat on the table while you work. Say the table aloud.','Know the 2 times table, odd and even, and the words for groups.',
   NO('<b>The 2 times table</b><br><span style="font-size:19px">1 × 2 = 2 &nbsp; 2 × 2 = 4 &nbsp; 3 × 2 = 6 &nbsp; 4 × 2 = 8 &nbsp; 5 × 2 = 10<br>6 × 2 = 12 &nbsp; 7 × 2 = 14 &nbsp; 8 × 2 = 16 &nbsp; 9 × 2 = 18 &nbsp; 10 × 2 = 20</span>'),
   CN(['running-shoe','running-shoe'],'Times (×) means groups of. 3 × 2 is 3 groups of 2. It is the same as 2 + 2 + 2 = 6. Doubling a number is the same as times 2.','Groups of 2'),
   NO('<b>Even</b>: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 (they end in 0, 2, 4, 6 or 8)<br><b>Odd</b>: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 (they end in 1, 3, 5, 7 or 9)'),
   NO('<b>Maths words</b><br><b>pair</b>: a group of 2 · <b>groups of</b> · <b>times</b> (×) · <b>double</b>: two lots of the same · <b>half</b>: share into 2 equal parts · <b>equal</b>: the same'),
   {t:'numline'},
   BK(['pair','group','times','double','half','even','odd','equal']),
   DR('Draw 6 pairs of shoes. Write the times fact.',110))]);

 /* ---- Topic 6: Shapes and lines ---- */
 mo(20,'Flat Shapes',
  CN(['red-square','blue-circle','yellow-square'],'A flat shape (2-D shape) is like a drawing on paper. It has sides and corners. Sides are lines. A corner is where two sides meet.','Flat shapes'),
  F('B. More flat shapes.',['pentagon: {{5}} sides, {{5}} corners','hexagon: {{6}} sides, {{6}} corners','oval: {{0}} corners','square: all {{4}} sides are the same length'],1),
  CH('C. Circle the shape.',[['I have 3 sides.',['triangle','square'],0],['I have no corners.',['circle','rectangle'],0],['I have 6 sides.',['pentagon','hexagon'],1],['I have 4 sides. Two are long and two are short.',['square','rectangle'],1]]));
 mo(21,'Solid Shapes',
  CN(['soccer-ball','game-die','soft-ice-cream'],'Solid shapes (3-D shapes) are not flat. You can hold them. They have faces (flat or curved surfaces), edges and corners. A ball is a sphere and a dice is a cube.','Solid shapes'),
  F('B. Fill in.',['A cube has {{6}} faces.','A sphere has {{0}} corners.','A cylinder has {{2}} flat faces.','A cone has {{1}} flat face.'],2),
  FP('C. Name the solid shape.',[['package','A box is a {{cuboid}}.'],['soccer-ball','A football is a {{sphere}}.'],['game-die','A dice is a {{cube}}.'],['battery','A battery is a {{cylinder}}.']]));
 mo(22,'Straight or Curved?',
  CH('B. Straight sides, curved or both? Circle.',[['square',0],['circle',1],['semicircle (half a circle)',2],['a slice of pizza',2]],['straight','curved','both']),
  F('C. Count the lines.',['A triangle has {{3}} straight sides.','A rectangle has {{4}} straight sides.','A hexagon has {{6}} straight sides.','A circle has {{0}} straight sides.'],2));
 addPages(S,'Shapes and lines',[
  pg('Shapes and Lines Warm-up ★','Start here if shapes are new. Trace with your finger first.','Name circles, squares, triangles and rectangles.',
   TS('A. Trace the shapes. Say their names.',['circle','square','tri']),
   CT('B. Count the shapes.',[[3,'tri'],[5,'circle'],[2,'square'],[4,'star']]),
   CH('C. Circle the name.',[['a shape with 3 sides',['triangle','circle'],0],['a round shape',['square','circle'],1],['a shape with 4 equal sides',['square','triangle'],0]]),
   F('D. Fill in.',['A triangle has {{3}} sides.','A square has {{4}} corners.'],2),
   DR('E. Draw a house with a square and a triangle.',110)),
  pg('Shapes and Lines Challenge ★★★','Think carefully. Show your thinking.','Reason about sides, corners, faces and shape patterns.',
   CH('A. True or false? Circle.',[['A square is a kind of rectangle.',0],['A circle has 1 corner.',1],['A cube has 6 faces.',0],['A cone can roll.',0],['A triangle can have 4 sides.',1]],TF),
   F('B. Riddles.',['I have 5 sides and 5 corners. I am a {{pentagon}}.','I am a solid shape. All my 6 faces are squares. I am a {{cube}}.','I roll. I have 2 flat faces. I am a {{cylinder}}.']),
   F('C. Count all the sides.',['2 triangles: {{6}} sides','1 square and 1 triangle: {{7}} sides','3 rectangles: {{12}} sides','1 hexagon and 1 pentagon: {{11}} sides'],2),
   PT('D. What comes next? Draw it.',[[['circle','square','circle','square','circle'],'square'],[['tri','tri','circle','tri','tri'],'circle'],[['star','square','square','star','square'],'square']])),
  pg('Topic Test: Shapes and lines (1)','Answer every question. Ask a grown-up to mark it out of 30.','Check flat shapes, sides and corners.',
   SC(30,15,24),
   F('1. Sides and corners. (8 marks)',['triangle: {{3}} sides, {{3}} corners','square: {{4}} sides, {{4}} corners','pentagon: {{5}} sides, {{5}} corners','circle: {{0}} sides, {{0}} corners'],1),
   CT('2. Count the shapes. (3 marks)',[[6,'tri'],[4,'circle'],[7,'square']]),
   CH('3. Circle the shape. (4 marks)',[['6 sides',['hexagon','pentagon'],0],['round, no corners',['circle','square'],0],['4 sides, 2 long and 2 short',['square','rectangle'],1],['3 corners',['triangle','rectangle'],0]])),
  pg('Topic Test: Shapes and lines (2)','Answer every question. Add up your marks from both pages.','Check solid shapes and straight and curved lines.',
   F('4. Name the solid shape. (4 marks)',['a football: {{sphere}}','a dice: {{cube}}','a tin: {{cylinder}}','an ice cream cone: {{cone}}'],2),
   F('5. Faces. (3 marks)',['A cube has {{6}} faces.','A cylinder has {{2}} flat faces.','A cone has {{1}} flat face.'],1),
   CH('6. Straight, curved or both? Circle. (4 marks)',[['triangle',0],['circle',1],['semicircle',2],['rectangle',0]],['straight','curved','both']),
   WP('7. Word problems. (4 marks: 2 each)',['Sara draws 4 triangles. She draws {{12}} sides.','A box is a cuboid. It has {{6}} faces. Bilal paints 2 of them. {{4}} faces are not painted.']),
   HOW),
  pg('Word Mat: Shapes and lines','Keep this mat on the table while you work. Point and say each shape.','Know the names of flat and solid shapes and their sides, corners and faces.',
   NO('<b>Flat shapes (2-D)</b><br>circle: 0 sides, 0 corners · triangle: 3 sides, 3 corners · square: 4 equal sides, 4 corners<br>rectangle: 4 sides (2 long, 2 short), 4 corners · pentagon: 5 sides · hexagon: 6 sides · oval: 0 corners'),
   TS('',['circle','square','tri','star']),
   CN(['soccer-ball','game-die','package','battery','soft-ice-cream'],'Solid shapes (3-D): sphere (a ball), cube (a dice), cuboid (a box), cylinder (a tin), cone (an ice cream cone). A cube and a cuboid have 6 faces, 12 edges and 8 corners.','Solid shapes'),
   NO('<b>Maths words</b><br><b>side</b>: a straight line of a flat shape · <b>corner</b>: where two sides meet · <b>face</b>: a surface of a solid shape<br><b>edge</b>: where two faces meet · <b>straight</b>: does not bend · <b>curved</b>: bends · <b>roll</b> · <b>stack</b>'))]);

 /* ---- Topic 7: Money ---- */
 mo(23,'Pakistani Coins and Notes',
  CN(['coin','money-bag'],'In Pakistan we use rupees (Rs). Coins: Rs 1, Rs 2, Rs 5 and Rs 10. Notes: Rs 10, Rs 20, Rs 50, Rs 100, Rs 500, Rs 1000 and Rs 5000.','Pakistani money'),
  CH('B. Coin or note? Circle.',[['Rs 2',0],['Rs 100',1],['Rs 5',0],['Rs 500',1]],['coin','note']),
  CH('C. Circle the one worth more.',[['',['Rs 20','Rs 50'],1],['',['Rs 100','Rs 10'],0],['',['Rs 5','Rs 2'],0],['',['Rs 500','Rs 1000'],1]]));
 mo(24,'Add the Money',
  FP('B. How much altogether?',[['candy','a sweet Rs 5 and a lollipop Rs 10: Rs {{15}}'],['balloon','a balloon Rs 20 and a sweet Rs 5: Rs {{25}}'],['pencil','two pencils at Rs 10 each: Rs {{20}}'],['red-apple','an apple Rs 30 and a banana Rs 20: Rs {{50}}']]),
  F('C. Make the amount.',['Rs 15 = Rs 10 + Rs {{5}}','Rs 30 = Rs 20 + Rs {{10}}','Rs 60 = Rs 50 + Rs {{10}}','Rs 7 = Rs 5 + Rs {{2}}','Rs 70 = Rs 50 + Rs {{20}}','Rs 12 = Rs 10 + Rs {{2}}'],2),
  WP('D. Word problems.',['Ammi has a Rs 50 note and a Rs 20 note. She has Rs {{70}}.','Ali has three Rs 5 coins. He has Rs {{15}}.','Sara saves Rs 10 on Monday and Rs 10 on Tuesday. She has Rs {{20}}.']),
  DR('E. Draw coins to make Rs 18.',75));
 mo(25,'At the Shop',
  NO('<b>Shop prices</b>: pencil Rs 10 · eraser Rs 5 · sharpener Rs 15 · juice Rs 20 · notebook Rs 50'),
  F('B. Use the prices. How much?',['a pencil and an eraser: Rs {{15}}','a juice and a pencil: Rs {{30}}','two erasers: Rs {{10}}','a notebook and a juice: Rs {{70}}'],2),
  F('C. Find the change.',['You pay Rs 20 for a sharpener. Change: Rs {{5}}','You pay Rs 20 for a pencil. Change: Rs {{10}}','You pay Rs 50 for a juice. Change: Rs {{30}}','You pay Rs 100 for a notebook. Change: Rs {{50}}'],1),
  WP('D. Word problems.',['Hamza has Rs 25. He buys a juice. He has Rs {{5}} left.','Zara buys 3 erasers. She pays Rs {{15}}.']));
 addPages(S,'Money',[
  pg('Money Warm-up ★','Start here if money is new. Look at real coins with a grown-up.','Know Pakistani coins and add two small amounts.',
   FP('A. Write the value.',[['coin','This coin says 1. It is Rs {{1}}.'],['coin','This coin says 2. It is Rs {{2}}.'],['coin','This coin says 5. It is Rs {{5}}.'],['coin','This coin says 10. It is Rs {{10}}.']]),
   CH('B. Circle the one worth more.',[['',['Rs 1','Rs 5'],1],['',['Rs 10','Rs 2'],0],['',['Rs 2','Rs 5'],1]]),
   F('C. Add the coins.',['Rs 1 + Rs 1 = Rs {{2}}','Rs 2 + Rs 2 = Rs {{4}}','Rs 5 + Rs 1 = Rs {{6}}','Rs 5 + Rs 5 = Rs {{10}}','Rs 2 + Rs 1 = Rs {{3}}','Rs 10 + Rs 1 = Rs {{11}}'],3),
   WP('D. A grown-up reads. Write the answer.',['A sweet costs Rs 5. Ali has Rs 5. Can he buy it? {{yes}}','Sara has a Rs 2 coin and a Rs 2 coin. She has Rs {{4}}.']),
   DR('E. Draw a money box with 4 coins inside.',65)),
  pg('Money Challenge ★★★','Think carefully. Show your thinking.','Make amounts in different ways, find change and spot mistakes.',
   CH('A. True or false? Circle.',[['Two Rs 50 notes make Rs 100.',0],['Rs 20 + Rs 5 = Rs 30',1],['Five Rs 2 coins make Rs 10.',0],['Rs 500 is less than Rs 100.',1]],TF),
   F('B. Three ways to make Rs 20.',['Rs 10 + Rs {{10}}','Rs 5 + Rs 5 + Rs {{10}}','Rs 10 + Rs 5 + Rs 2 + Rs 2 + Rs {{1}}'],1),
   F('C. Spot the mistake. Write the right answer.',['Ali says Rs 50 + Rs 20 = Rs 80. It is Rs {{70}}.','Hira pays Rs 20 for a Rs 15 toy and says her change is Rs 10. It is Rs {{5}}.'],1),
   WP('D. Word problems.',['Bilal has Rs 50. He buys a book for Rs 30 and a pencil for Rs 10. He has Rs {{10}} left.','Two friends share Rs 40 equally. Each gets Rs {{20}}.','A juice costs Rs 20. Zain buys 3. He pays Rs {{60}}.'])),
  pg('Topic Test: Money (1)','Answer every question. Ask a grown-up to mark it out of 30.','Check knowing coins and notes and adding money.',
   SC(30,15,24),
   CH('1. Coin or note? Circle. (4 marks)',[['Rs 1',0],['Rs 50',1],['Rs 5',0],['Rs 1000',1]],['coin','note']),
   CH('2. Circle the one worth more. (3 marks)',[['',['Rs 10','Rs 20'],1],['',['Rs 100','Rs 50'],0],['',['Rs 2','Rs 5'],1]]),
   F('3. How much altogether? (6 marks)',['Rs 5 + Rs 5 = Rs {{10}}','Rs 10 + Rs 2 = Rs {{12}}','Rs 20 + Rs 10 = Rs {{30}}','Rs 50 + Rs 20 = Rs {{70}}','Rs 10 + Rs 5 + Rs 1 = Rs {{16}}','Rs 20 + Rs 20 + Rs 5 = Rs {{45}}'],2),
   NO('Tip: start with the biggest coin or note, then count on.')),
  pg('Topic Test: Money (2)','Answer every question. Add up your marks from both pages.','Check shopping, change and money word problems.',
   NO('<b>Prices</b>: sweet Rs 5 · pencil Rs 10 · juice Rs 20 · ball Rs 50'),
   F('4. How much? (4 marks)',['a sweet and a pencil: Rs {{15}}','a juice and a ball: Rs {{70}}','two pencils: Rs {{20}}','a ball and a sweet: Rs {{55}}'],2),
   F('5. Find the change. (4 marks)',['Pay Rs 10 for a sweet. Change: Rs {{5}}','Pay Rs 50 for a juice. Change: Rs {{30}}','Pay Rs 20 for a pencil. Change: Rs {{10}}','Pay Rs 100 for a ball. Change: Rs {{50}}'],2),
   WP('6. Word problems. (6 marks: 2 each)',['Hamza has a Rs 20 note and a Rs 5 coin. He has Rs {{25}}.','Sara has Rs 30. She buys a juice. She has Rs {{10}} left.','Ali buys 4 sweets. He pays Rs {{20}}.']),
   F('7. Make Rs 15 in two ways. (3 marks)',['Rs 10 + Rs {{5}}','Rs 5 + Rs 5 + Rs {{5}}','Rs 10 + Rs 2 + Rs 2 + Rs {{1}}'],1),
   HOW),
  pg('Word Mat: Money','Keep this mat on the table. Point and say each amount.','Know Pakistani coins and notes and the words for money.',
   NO('<b>Coins</b>: <span style="font-size:20px">Rs 1 &nbsp; Rs 2 &nbsp; Rs 5 &nbsp; Rs 10</span><br><b>Notes</b>: <span style="font-size:20px">Rs 10 &nbsp; Rs 20 &nbsp; Rs 50 &nbsp; Rs 100 &nbsp; Rs 500 &nbsp; Rs 1000 &nbsp; Rs 5000</span>'),
   CN(['coin','money-bag','shopping-bags'],'We use coins and notes to buy things. Rs means rupees. To find the total, add the prices. To find the change, take the price away from the money you pay.','Money'),
   NO('<b>Ways to make Rs 50</b><br><span style="font-size:19px">one Rs 50 note &nbsp; Rs 20 + Rs 20 + Rs 10 &nbsp; five Rs 10 notes &nbsp; Rs 20 + Rs 10 + Rs 10 + Rs 5 + Rs 5</span>'),
   NO('<b>Maths words</b><br><b>coin</b>: round metal money · <b>note</b>: paper money · <b>rupee</b> (Rs): money in Pakistan · <b>price</b> or <b>cost</b>: how much it is<br><b>total</b>: all the money added · <b>pay</b>: give money · <b>change</b>: money we get back · <b>spend</b> · <b>save</b>'),
   BK(['coin','note','rupee','price','total','pay','change','save']),
   DR('Draw your own shop with 4 things and their prices.',110))]);

 /* ---- Topic 8: Time ---- */
 mo(26,"O'Clock",
  CN(['alarm-clock'],"A clock has a short hand and a long hand. The short hand shows the hour. At o'clock the long hand points straight up to 12.","Reading a clock"),
  F('B. One hour later.',["3 o'clock → {{4}} o'clock","7 o'clock → {{8}} o'clock","11 o'clock → {{12}} o'clock","12 o'clock → {{1}} o'clock"],2),
  WP('C. Word problem.',["School starts at 8 o'clock. It ends 5 hours later, at {{1}} o'clock."]));
 mo(27,'Half Past',
  CN(['mantelpiece-clock'],'Half past means half an hour (30 minutes) after the hour. The long hand points down to 6. The short hand is halfway between two numbers.','Half past'),
  F('B. Fill in.',['At half past 4 the long hand points to {{6}}.','At half past 9 the short hand is between {{9}} and {{10}}.','Half an hour is {{30}} minutes.','Half past 2 comes after {{2}} o\'clock.'],1));
 mo(28,'My Day',
  CY('B. Put the day in order.',[['sunrise','wake up'],['school','go to school'],['bowl-with-spoon','eat lunch'],['crescent-moon','go to sleep']]),
  F('C. Days and weeks.',['There are {{7}} days in a week.','After Friday comes {{Saturday}}.','Before Monday comes {{Sunday}}.','There are {{12}} months in a year.','There are {{24}} hours in a day.','There are {{60}} minutes in an hour.'],2),
  CH('D. Which takes longer? Circle.',[['',['brushing teeth','a night of sleep'],1],['',['a school day','eating a biscuit'],0],['',['clapping once','reading a book'],1]]));
 addPages(S,'Time',[
  pg('Time Warm-up ★','Start here if telling the time is new. Use a real clock with a grown-up.',"Read o'clock times and say the parts of the day.",
   CN(['alarm-clock'],"The short hand shows the hour. When the long hand points to 12, it is o'clock.","O'clock"),
   CL('A. What time is it?',[[2,0],[5,0],[9,0]]),
   CH('B. Morning, afternoon or night? Circle.',[['eat breakfast',0],['see the stars',2],['come home from school',1]],['morning','afternoon','night']),
   BX('C. Fill in the days.',['Monday|{{Tuesday}}|Wednesday|{{Thursday}}','Friday|{{Saturday}}|{{Sunday}}']),
   F('D. Fill in.',["At 6 o'clock the short hand points to {{6}}."],1)),
  pg('Time Challenge ★★★','Think carefully. Show your thinking.','Work out times later and earlier, and use quarter past.',
   CH('A. True or false? Circle.',[["At half past 3 the long hand points to 6.",0],['There are 60 minutes in an hour.',0],['A week has 5 days.',1],["At 7 o'clock the short hand points to 12.",1]],TF),
   NO('<b>Quarter past</b>: 15 minutes after the hour. The long hand points to 3.'),
   CL('B. What time is it?',[[4,30],[8,15],[11,30]]),
   F('C. Work it out.',["One hour after half past 6 is half past {{7}}.","2 hours before 1 o'clock is {{11}} o'clock."],1),
   WP('D. Think it through.',["Sara's lesson starts at half past 9 and lasts half an hour. It ends at {{10}} o'clock."])),
  pg("Topic Test: Time (1)","Answer every question. Ask a grown-up to mark it out of 28.","Check o'clock and half past.",
   SC(28,14,23),
   CL("1. What time is it? (6 marks)",[[3,0],[10,0],[6,30],[1,30],[12,0],[7,30]]),
   F('2. Fill in. (4 marks)',["At o'clock the long hand points to {{12}}.","At half past the long hand points to {{6}}.","At 8 o'clock the short hand points to {{8}}.","Half an hour is {{30}} minutes."],1)),
  pg("Topic Test: Time (2)","Answer every question. Add up your marks from both pages.","Check days, units of time and time word problems.",
   F('3. One hour later. (4 marks)',["2 o'clock → {{3}} o'clock","9 o'clock → {{10}} o'clock","12 o'clock → {{1}} o'clock","half past 4 → half past {{5}}"],4),
   F('4. Fill in. (6 marks)',['{{7}} days = 1 week','{{60}} minutes = 1 hour','{{24}} hours = 1 day','{{12}} months = 1 year','after Wednesday: {{Thursday}}','before Saturday: {{Friday}}'],3),
   CH('5. Which takes longer? Circle. (2 marks)',[['',['eating lunch','a week'],1],['',['a day','a minute'],0]]),
   WP('6. Word problems. (6 marks: 2 each)',["Ali goes to bed at 8 o'clock. Hira goes 1 hour later, at {{9}} o'clock.","Football starts at 3 o'clock and lasts half an hour. It ends at half past {{3}}.","Today is Friday. Tomorrow is {{Saturday}}."]),
   HOW),
  pg('Word Mat: Time','Keep this mat on the table while you work. Read the words together.',"Know o'clock and half past, and the words for time.",
   CL('',[[3,0],[3,30],[9,0]]),
   NO("<b>Reading the clock</b><br>The <b>short hand</b> shows the hour. The <b>long hand</b> shows the minutes.<br><b>o'clock</b>: long hand on 12 · <b>half past</b>: long hand on 6 · <b>quarter past</b>: long hand on 3"),
   NO('<b>Days of the week</b>: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday<br><b>Units</b>: 60 minutes = 1 hour · 24 hours = 1 day · 7 days = 1 week · 12 months = 1 year'),
   NO('<b>Maths words</b><br><b>hour</b> · <b>minute</b> · <b>half an hour</b> · <b>morning</b> · <b>afternoon</b> · <b>evening</b> · <b>night</b> · <b>earlier</b> · <b>later</b> · <b>before</b> · <b>after</b>'),
   BK(['hour','minute',"o'clock",'half past','day','week','month','year']),
   DR('Draw a clock showing the time you wake up.',110))]);
});

/* D11: Grade 1 Maths topics 9 to 12 (Measuring, Number names to 20, Comparing numbers, Adding and taking away stories).
   Same method as D9 and D10: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const MA=(h,left,right)=>({t:'match',h,left,right});
 const CM=(h,items)=>({t:'cmp',h,items});
 const LS=['longer','shorter'], HL=['heavier','lighter'], ML=['more','less'], AT=['add','take away'];

 /* ---- Topic 9: Measuring ---- */
 mo(29,'Longer or Shorter?',
  CN(['straight-ruler','pencil'],'We measure to find how long, how tall or how heavy something is. Put the ends together to compare. The one that goes further is longer. The other one is shorter.','Longer and shorter'),
  CP('B. Longer or shorter? Circle.',[['snake','A snake is ___ than a worm.',0],['pencil','A pencil is ___ than a ruler.',1],['bus','A bus is ___ than a car.',0],['ant','An ant is ___ than a dog.',1]],LS),
  WP('C. Think it through.',['Ali\'s ribbon is 8 cubes long. Sara\'s is 5 cubes long. {{Ali\'s}} ribbon is longer.','A red pencil is 6 clips long. A blue pencil is 9 clips long. The blue pencil is {{3}} clips longer.']));
 mo(30,'Measure with Hands',
  NO('A <b>hand span</b> is from the tip of your thumb to the tip of your little finger, with your hand stretched wide. Big hands and small hands give different answers, so we also use cubes, clips and rulers.'),
  WR('B. Measure with hand spans. Write the number.',['My door is about ______ hand spans wide.','A chair is about ______ hand spans tall.','My school bag is about ______ hand spans long.']),
  FP('C. How many cubes long?',[['pencil','The pencil is 7 cubes long. It is {{7}} cubes.'],['crayon','The crayon is 4 cubes long. It is {{4}} cubes.'],['spoon','The spoon is 5 cubes long. It is {{5}} cubes.'],['straight-ruler','The ruler is 10 cubes long. It is {{10}} cubes.']]),
  F('D. Longer by how much?',['A ribbon is 9 cubes. A string is 6 cubes. The ribbon is {{3}} cubes longer.','A stick is 12 clips. A pen is 7 clips. The stick is {{5}} clips longer.'],1));
 mo(31,'Holds More',
  CN(['bucket','teacup-without-handle'],'Capacity is how much a container holds. A bucket holds more water than a cup. A full container cannot hold any more. An empty one holds nothing.','Holds more, holds less'),
  CP('B. Holds more or holds less? Circle.',[['bathtub','A bath tub holds ___ than a bucket.',0],['spoon','A spoon holds ___ than a cup.',1],['glass-of-milk','A glass holds ___ than a bucket.',1],['bucket','A bucket holds ___ than a spoon.',0]],ML),
  F('C. Fill in.',['A jug fills {{4}} cups. 4 cups of water fill 1 jug.','A bucket fills 10 cups. 2 buckets fill {{20}} cups.','A full cup holds more than a {{half full}} cup.'],1));
 addPages(S,'Measuring',[
  pg('Measuring Warm-up ★','Start here if measuring is new. Use real things from home.','Say which is longer, taller, heavier and holds more.',
   CN(['giraffe','cat'],'The giraffe is taller. The cat is shorter.','Tall and short'),
   CH('A. Circle the longer one.',[['',['a train','a car'],0],['',['a crayon','a broom'],1],['',['a rope','a button'],0]]),
   CH('B. Circle the heavier one.',[['',['a ball','a bus'],1],['',['a cow','a hen'],0],['',['a book','a leaf'],0]]),
   CH('C. Circle the one that holds more.',[['',['a cup','a bucket'],1],['',['a bath tub','a spoon'],0]]),
   FP('D. Count the cubes.',[['pencil','The pencil is {{3}} cubes long.'],['crayon','The crayon is {{2}} cubes long.']]),
   DR('E. Draw something taller than you.',58)),
  pg('Measuring Challenge ★★★','Think carefully. Show your thinking.','Compare and order lengths, weights and amounts, and spot mistakes.',
   CH('A. True or false? Circle.',[['A feather is heavier than a brick.',1],['A bucket holds more than a cup.',0],['A bus is longer than a pencil.',0],['Hand spans always give the same answer for everyone.',1],['An empty glass holds no water.',0]],TF),
   F('B. Order from shortest to longest.',['pencil 7 cm, crayon 4 cm, ruler 15 cm: {{crayon}}, {{pencil}}, {{ruler}}','rope 9 m, string 2 m, ribbon 5 m: {{string}}, {{ribbon}}, {{rope}}'],1),
   F('C. Spot the mistake. Write the right word.',['Hira says a mouse is heavier than a cat. It is {{lighter}}.','Bilal says a spoon holds more than a jug. It holds {{less}}.'],1),
   WP('D. Think it through.',['Ali is taller than Sara. Sara is taller than Zain. The shortest is {{Zain}}.','A box is heavier than a bag. The bag is heavier than a ball. The heaviest is the {{box}}.','A jug fills 5 cups. 2 jugs fill {{10}} cups.'])),
  pg('Topic Test: Measuring (1)','Answer every question. Ask a grown-up to mark it out of 24.','Check longer, shorter, taller and measuring with cubes.',
   SC(24,12,20),
   CP('1. Longer or shorter? Circle. (4 marks)',[['snake','A snake is ___ than an ant.',0],['crayon','A crayon is ___ than a broom.',1],['bus','A bus is ___ than a bike.',0],['spoon','A spoon is ___ than a table.',1]],LS),
   CH('2. Circle the taller one. (3 marks)',[['',['a tree','a flower'],0],['',['a cat','a giraffe'],1],['',['a house','a chair'],0]]),
   FP('3. How many cubes long? (4 marks)',[['pencil','{{6}} cubes (the pencil is 6 cubes long)'],['straight-ruler','{{9}} cubes (the ruler is 9 cubes long)'],['crayon','{{3}} cubes (the crayon is 3 cubes long)'],['spoon','{{5}} cubes (the spoon is 5 cubes long)']])),
  pg('Topic Test: Measuring (2)','Answer every question. Add up your marks from both pages.','Check heavier, lighter, capacity and measuring word problems.',
   CP('4. Heavier or lighter? Circle. (4 marks)',[['elephant','An elephant is ___ than a mouse.',0],['feather','A feather is ___ than a rock.',1],['watermelon','A watermelon is ___ than a cherry.',0],['balloon','A balloon is ___ than a school bag.',1]],HL),
   CH('5. Circle the one that holds more. (3 marks)',[['',['a bucket','a cup'],0],['',['a spoon','a glass'],1],['',['a bath tub','a bottle'],0]]),
   WP('6. Word problems. (6 marks: 2 each)',['A red ribbon is 8 cubes. A green ribbon is 5 cubes. The red ribbon is {{3}} cubes longer.','A jug fills 3 glasses. 2 jugs fill {{6}} glasses.','Sara is taller than Ali. Ali is taller than Hira. The tallest is {{Sara}}.']),
   HOW),
  pg('Word Mat: Measuring','Keep this mat on the table while you work. Read the words together.','Know the words for length, height, weight and capacity.',
   CN(['straight-ruler','giraffe','balance-scale','bucket'],'Length: how long. Height: how tall. Weight: how heavy. Capacity: how much a container holds. We can measure with cubes, clips, hand spans or a ruler.','Ways to measure'),
   NO('<b>Length</b>: long · longer · longest · short · shorter · shortest<br><b>Height</b>: tall · taller · tallest<br><b>Weight</b>: heavy · heavier · heaviest · light · lighter · lightest<br><b>Capacity</b>: full · half full · empty · holds more · holds less'),
   NO('<b>Tips</b><br>1. Line up the ends when you compare lengths.<br>2. On a balance scale, the heavier side goes down.<br>3. Use the same unit (all cubes or all clips) when you measure and compare.'),
   BK(['long','short','tall','heavy','light','full','empty','measure']),
   DR('Draw a full glass, a half full glass and an empty glass.',135))]);

 /* ---- Topic 10: Number names to 20 ---- */
 mo(32,'Number Names 0 to 10',
  FP('B. Count and write the number name.',[['star','3 stars: {{three}}'],['red-apple','6 apples: {{six}}'],['balloon','9 balloons: {{nine}}'],['kite','4 kites: {{four}}']]),
  F('C. Write the number.',['one = {{1}}','two = {{2}}','six = {{6}}','nine = {{9}}','four = {{4}}','ten = {{10}}'],3),
  CT('D. Count. Write the number, then say its name.',[[5,'star'],[7,'circle'],[2,'square'],[8,'tri']]));
 mo(33,'Number Names 11 to 20',
  NO('Most teen names end in <b>teen</b>: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen. Eleven and twelve are special. Twenty means two tens.'),
  F('B. Write the number name.',['14 = {{fourteen}}','16 = {{sixteen}}','17 = {{seventeen}}','19 = {{nineteen}}'],2),
  F('C. Write the number.',['eleven = {{11}}','sixteen = {{16}}','thirteen = {{13}}','twenty = {{20}}','eighteen = {{18}}','fifteen = {{15}}'],3),
  BX('D. Fill in the missing number names.',['eleven|{{twelve}}|thirteen|{{fourteen}}','fifteen|{{sixteen}}|seventeen|{{eighteen}}']),
  DR('E. Draw fifteen dots.',80));
 mo(34,'Words to Numbers',
  F('B. Write the number.',['two = {{2}}','eight = {{8}}','eleven = {{11}}','sixteen = {{16}}','twenty = {{20}}','zero = {{0}}','fifteen = {{15}}','thirteen = {{13}}'],4),
  FP('C. Read the words. Write the number.',[['cherries','eighteen cherries: {{18}}'],['star','seven stars: {{7}}'],['duck','twelve ducks: {{12}}'],['fish','five fish: {{5}}']]),
  WP('D. Read and write the number.',['Ali has fourteen marbles. He has {{14}} marbles.','There are nineteen children in the class. There are {{19}} children.','Sara reads ten pages. She reads {{10}} pages.']));
 mo(35,'Match Them',
  MA('B. Match the number to its name. Write the letter in the box.',['3','8','12','15','19'],['three','eight','twelve','fifteen','nineteen']),
  MA('C. Match the name to the number. Write the letter in the box.',['seven','ten','fourteen','seventeen','eighteen'],['7','10','14','17','18']));
 mo(36,'Spot the Spelling',
  CH('B. Circle the right spelling.',[['3',['three','thre'],0],['11',['elevan','eleven'],1],['13',['thirteen','thirdteen'],0],['19',['nineteen','nintene'],0],['20',['twenty','twentey'],0]]),
  F('C. Fix the spelling. Write it correctly.',['sevan: {{seven}}','fore: {{four}}','eigthteen: {{eighteen}}','twelf: {{twelve}}','fivteen: {{fifteen}}','won: {{one}}'],2),
  WR('D. Write these number names neatly.',['5: ____________  6: ____________  10: ____________','16: ____________  17: ____________  20: ____________']));
 mo(37,'Teen Numbers',
  F('B. Ten and some more.',['Eleven is 10 and {{1}}.','Twelve is 10 and {{2}}.','Eighteen is 10 and {{8}}.','Fourteen is 10 and {{4}}.','10 and 7 is {{seventeen}}.','10 and 3 is {{thirteen}}.'],2),
  CT('C. Count. Write the number. Is it a teen number?',[[13,'circle'],[16,'star']]),
  WP('D. Think it through.',['A box holds 10 eggs. There are 6 more eggs outside the box. There are {{sixteen}} eggs.','Hira has 10 stickers and gets 5 more. She has {{fifteen}} stickers.']),
  NO('<b>Remember</b>: thirteen and thirty sound alike. Thirteen is 13 (ten and three). Listen for <b>teen</b> at the end.'));
 mo(38,'Count and Write',
  FP('B. Count and write the number name.',[['duck','7 ducks: {{seven}}'],['fish','15 fish: {{fifteen}}'],['balloon','11 balloons: {{eleven}}'],['cherries','18 cherries: {{eighteen}}']]),
  CT('C. Count the shapes. Write the number.',[[9,'star'],[14,'circle'],[6,'tri'],[12,'square']]),
  WR('D. Write the number names for your answers in C.',['________________  ________________  ________________  ________________']));
 mo(39,'Before, After, Between',
  F('B. Write the number name.',['After two comes {{three}}.','Before eight comes {{seven}}.','After fourteen comes {{fifteen}}.','Before seventeen comes {{sixteen}}.','Between four and six is {{five}}.','Between eighteen and twenty is {{nineteen}}.'],2),
  BX('C. Fill in the missing numbers.',['8|{{9}}|10|{{11}}|12','15|{{16}}|17|{{18}}|{{19}}|20']),
  F('D. Write the number and its name.',['one more than 9: {{10}}, {{ten}}','one less than 13: {{12}}, {{twelve}}'],1),
  {t:'numline'});
 mo(40,'Number Name Problems',
  WP('B. More problems. Write the answer as a word.',['There are six ducks. Three more come. Now there are {{nine}} ducks.','Zain has twelve stickers. He gives away two. He has {{ten}} left.','A spider has {{eight}} legs.','Sara has two hands. She has {{ten}} fingers.']),
  WP('C. Write the answer as a number.',['Ammi buys fifteen eggs. She uses five. {{10}} eggs are left.','There are eleven boys and two girls. There are {{13}} children.']),
  DR('D. Draw a picture for: four cats and three dogs. How many animals?',70));
 mo(41,'Write Them All',
  BX('B. Fill in the number names.',['one|{{two}}|three|{{four}}|five','{{six}}|seven|{{eight}}|nine|{{ten}}']),
  F('C. Write the number name.',['11: {{eleven}}','12: {{twelve}}','13: {{thirteen}}','14: {{fourteen}}','15: {{fifteen}}','16: {{sixteen}}','17: {{seventeen}}','18: {{eighteen}}'],4),
  WR('D. Write these numbers as words.',['20: ____________  19: ____________  0: ____________']),
  DR('E. Draw your favourite number and write its name.',90));
 addPages(S,'Number names to 20',[
  pg('Number Names Warm-up ★','Start here if number names are new. Say each word aloud with a grown-up.','Read and write number names from zero to ten.',
   BK(['one','two','three','four','five','six','seven','eight','nine','ten']),
   CT('A. Count. Write the number.',[[3,'star'],[5,'circle'],[2,'square'],[4,'tri']]),
   MA('B. Match the number to its name.',['1','2','3','4','5'],['one','two','three','four','five']),
   F('C. Write the number name.',['6 = {{six}}','7 = {{seven}}','8 = {{eight}}','10 = {{ten}}'],2),
   DR('D. Draw five stars. Write the word five.',100)),
  pg('Number Names Challenge ★★★','Think carefully. Show your thinking.','Use number names to solve puzzles and spot mistakes.',
   CH('A. True or false? Circle.',[['Fourteen is 10 and 4.',0],['Twenty comes before nineteen.',1],['Eleven is a teen number with "teen" at the end.',1],['Twelve is more than ten.',0],['Sixteen is spelled sixteen.',0]],TF),
   F('B. Riddles. Write the number name.',['I am 10 and 9. I am {{nineteen}}.','I come just after twelve. I am {{thirteen}}.','I am the number of days in a week. I am {{seven}}.','Double five is {{ten}}.']),
   F('C. Spot the mistake. Write it right.',['Ali writes 15 as fiveteen. It is {{fifteen}}.','Hira says thirteen is 30. It is {{13}}.'],1),
   WP('D. Think it through.',['I have ten fingers and ten toes. That is {{twenty}} in all.','Sara has eight sweets. Ali has three more than Sara. Ali has {{eleven}}.'])),
  pg('Topic Test: Number names to 20 (1)','Answer every question. Ask a grown-up to mark it out of 39.','Check reading and writing number names.',
   SC(39,20,31),
   F('1. Write the number name. (8 marks)',['4 = {{four}}','9 = {{nine}}','11 = {{eleven}}','12 = {{twelve}}','15 = {{fifteen}}','17 = {{seventeen}}','19 = {{nineteen}}','20 = {{twenty}}'],2),
   F('2. Write the number. (6 marks)',['three = {{3}}','eight = {{8}}','fourteen = {{14}}','sixteen = {{16}}','thirteen = {{13}}','ten = {{10}}'],3),
   MA('3. Match the number to its name. (5 marks)',['2','7','13','16','18'],['two','seven','thirteen','sixteen','eighteen']),
   F('4. Write the number name. (4 marks)',['5 stars: {{five}}','9 ducks: {{nine}}','12 balloons: {{twelve}}','20 fish: {{twenty}}'],2)),
  pg('Topic Test: Number names to 20 (2)','Answer every question. Add up your marks from both pages.','Check spelling, order and number name problems.',
   CH('5. Circle the right spelling. (4 marks)',[['8',['eight','eigth'],0],['12',['twelf','twelve'],1],['15',['fifteen','fiveteen'],0],['18',['eightteen','eighteen'],1]]),
   F('6. Before, after, between. (4 marks)',['After six: {{seven}}','Before eleven: {{ten}}','Between fifteen and seventeen: {{sixteen}}','After nineteen: {{twenty}}'],2),
   WP('7. Word problems. Write the answer as a word. (8 marks: 2 each)',['Ali has five pens. He gets four more. He has {{nine}} pens.','There are twelve birds. Two fly away. {{ten}} are left.','A box holds 10 eggs. There are 4 more outside. There are {{fourteen}} eggs.','Hira is six. Next year she will be {{seven}}.']),
   HOW),
  pg('Word Mat: Number names to 20','Keep this mat on the table while you work. Point and read each word.','Know the number names from zero to twenty.',
   NO('<span style="font-size:19px">0 zero &nbsp; 1 one &nbsp; 2 two &nbsp; 3 three &nbsp; 4 four &nbsp; 5 five &nbsp; 6 six<br>7 seven &nbsp; 8 eight &nbsp; 9 nine &nbsp; 10 ten &nbsp; 11 eleven &nbsp; 12 twelve &nbsp; 13 thirteen<br>14 fourteen &nbsp; 15 fifteen &nbsp; 16 sixteen &nbsp; 17 seventeen &nbsp; 18 eighteen &nbsp; 19 nineteen &nbsp; 20 twenty</span>'),
   CN(['star','star'],'Teen numbers are ten and some more. Fourteen is 10 and 4. Watch the tricky ones: fifteen (not fiveteen), twelve (not twelf), eight has "gh".','Teen numbers'),
   {t:'numline'},
   NO('<b>Words</b>: <b>number</b> · <b>name</b> · <b>before</b> · <b>after</b> · <b>between</b> · <b>teen</b> · <b>spell</b> · <b>count</b>'),
   BK(['zero','eleven','twelve','thirteen','fifteen','eighteen','twenty','teen']),
   DR('Write your age as a number and as a word.',110))]);

 /* ---- Topic 11: Comparing numbers ---- */
 mo(42,'More or Less?',
  CM('B. Circle the group with more.',[[5,3,'star'],[2,6,'circle'],[7,4,'square']]),
  WP('C. Think it through.',['Ali has 9 cars. Sara has 6 cars. {{Ali}} has more cars.']));
 mo(43,'The Hungry Crocodile',
  CN(['crocodile'],'The crocodile is hungry. It opens its mouth to the bigger number. > means greater than. < means less than. = means equal to.','Greater and less'),
  F('B. Write > or <.',['16 {{>}} 6','8 {{<}} 18','13 {{<}} 15','20 {{>}} 10','11 {{<}} 19','17 {{>}} 7'],3),
  WR('C. Read it aloud. Write it in words.',['9 > 4: nine is ______________________ four.','3 < 8: three is ______________________ eight.']),
  DR('D. Draw a hungry crocodile eating the bigger number: 12 or 21?',100));
 mo(44,'Equal To',
  NO('<b>Equal</b> means the same. = means equal to. 5 = 5. Two groups are equal when they have the same number of things. 3 + 2 = 5 too, because both sides are the same.'),
  CM('B. Circle the group with more. If they are equal, circle both.',[[4,4,'circle'],[6,3,'star'],[5,5,'square'],[2,7,'tri']]),
  F('C. Write >, < or =.',['8 {{=}} 8','12 {{>}} 9','14 {{<}} 20','3 + 3 {{=}} 6','11 {{<}} 13','18 {{>}} 16'],3),
  WP('D. Equal or not equal?',['Ali has 6 sweets. Sara has 6 sweets. They have {{equal}} sweets.']));
 mo(45,'Which Is Bigger?',
  CH('B. Which is bigger? Circle.',[['15 or 12',0],['8 or 18',1],['17 or 7',0],['10 or 16',1],['19 or 11',0]],['first','second']),
  F('C. Write the bigger number.',['9 and 13: {{13}}','20 and 14: {{20}}','6 and 16: {{16}}','12 and 11: {{12}}'],2),
  {t:'numline'},
  F('D. Write the smaller number.',['18 and 15: {{15}}','4 and 14: {{4}}'],2));
 mo(46,'Count and Compare',
  CM('B. Count both groups. Circle the group with more.',[[6,9,'star'],[8,5,'circle'],[3,4,'square']]),
  WP('C. Count and compare.',['A tree has 7 birds. Another tree has 4 birds. The first tree has {{3}} more birds.','There are 5 cats and 8 dogs. There are {{3}} fewer cats.']));
 mo(47,'Order the Numbers',
  F('B. Order from smallest to biggest.',['9, 4, 6: {{4}}, {{6}}, {{9}}','13, 18, 11: {{11}}, {{13}}, {{18}}','20, 10, 15: {{10}}, {{15}}, {{20}}','7, 17, 12: {{7}}, {{12}}, {{17}}'],1),
  F('C. Order from biggest to smallest.',['5, 8, 3: {{8}}, {{5}}, {{3}}','14, 19, 16: {{19}}, {{16}}, {{14}}','2, 12, 20: {{20}}, {{12}}, {{2}}'],1),
  WP('D. Line up by height.',['Ali is 7, Sara is 5 and Zain is 9 cubes tall. From shortest to tallest: {{Sara}}, {{Ali}}, {{Zain}}.']));
 mo(48,'Biggest and Smallest',
  CH('B. Circle the biggest.',[['',['15','5','11'],0],['',['9','19','10'],1],['',['13','3','16'],2],['',['18','8','12'],0]]),
  CH('C. Circle the smallest.',[['',['14','4','10'],1],['',['7','17','11'],0],['',['20','12','15'],1],['',['16','19','6'],2]]),
  WP('D. Think it through.',['Hira scored 8, Ali scored 13 and Sara scored 10. The highest score was {{13}}.']));
 mo(49,'One More, One Less',
  BX('B. One less, the number, one more.',['{{4}}|5|{{6}}','{{10}}|11|{{12}}','{{16}}|17|{{18}}','{{18}}|19|{{20}}']),
  F('C. Fill in.',['One less than 14 is {{13}}.','One more than 7 is {{8}}.','One less than 11 is {{10}}.','One more than 19 is {{20}}.'],2),
  WP('D. Word problems.',['Sara has 12 beads. She finds one more. She has {{13}} beads.','Ali is 7. His brother is one year younger. His brother is {{6}}.']));
 mo(50,'Compare Word Problems',
  WP('B. More word problems.',['Ali has 15 stickers. Hira has 11. {{Ali}} has more.','A red bag has 7 books. A blue bag has 12 books. The {{blue}} bag has more.','Zain ran 9 laps. Bilal ran 6. Zain ran {{3}} more laps.','There are 10 cups and 10 plates. There are {{equal}} cups and plates.']),
  FP('C. How many more?',[['red-apple','8 apples and 5 apples: {{3}} more'],['kite','12 kites and 10 kites: {{2}} more']]),
  DR('D. Draw 7 stars and 4 stars. How many more stars in the first group?',55));
 mo(51,'Make It True',
  NO('There can be more than one right answer. Any number bigger than 7 makes ____ > 7 true: 8, 9, 10 and more.'),
  WR('B. Write a number to make it true.',['____ > 15','____ < 10','18 < ____','9 = ____']),
  WR('D. Write two numbers to make it true.',['____ > ____']),
  F('C. Write >, < or =.',['10 {{>}} 9','7 {{<}} 17','4 + 1 {{=}} 5','16 {{>}} 13'],2));
 addPages(S,'Comparing numbers',[
  pg('Comparing Numbers Warm-up ★','Start here if comparing is new. Count each group with your finger.','Find the group with more and the group with less.',
   CN(['red-apple','red-apple','red-apple','banana'],'3 apples and 1 banana. 3 is more than 1. 1 is less than 3.','More and less'),
   CM('A. Circle the group with more.',[[4,2,'star'],[1,5,'circle'],[3,6,'square']]),
   CH('B. Circle the bigger number.',[['',['3','7'],1],['',['9','2'],0],['',['5','8'],1],['',['10','6'],0]]),
   DR('C. Draw 2 balls and 5 balls. Circle the group with more.',100)),
  pg('Comparing Numbers Challenge ★★★','Think carefully. Show your thinking.','Compare, order and reason about numbers to 20.',
   CH('A. True or false? Circle.',[['17 > 13',0],['9 > 19',1],['12 = 12',0],['20 < 2',1],['5 + 5 = 10',0]],TF),
   F('B. Spot the mistake. Write the right sign.',['Ali wrote 15 < 11. It should be 15 {{>}} 11.','Sara wrote 8 > 18. It should be 8 {{<}} 18.','Zain wrote 6 + 3 < 9. It should be 6 + 3 {{=}} 9.'],1),
   F('C. Puzzles.',['I am bigger than 14 and smaller than 16. I am {{15}}.','I am one less than 20. I am {{19}}.','I am an even number between 11 and 13. I am {{12}}.']),
   WP('D. Think it through.',['Hira has 8 beads. Ali has 3 more than Hira. Ali has {{11}} beads.','Bilal has 14 marbles. Zain has 10. Bilal must give {{2}} marbles to Zain to make them equal.'])),
  pg('Topic Test: Comparing numbers (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check more, less and the signs >, < and =.',
   SC(32,16,26),
   CM('1. Circle the group with more. (3 marks)',[[6,4,'star'],[3,7,'circle'],[8,5,'square']]),
   CH('2. More or less? Circle. (4 marks)',[['Is 12 more or less than 9?',0],['Is 6 more or less than 16?',1],['Is 20 more or less than 18?',0],['Is 11 more or less than 14?',1]],ML),
   F('3. Write >, < or =. (8 marks)',['7 {{>}} 3','10 {{<}} 15','13 {{=}} 13','19 {{>}} 9','4 {{<}} 14','17 {{>}} 12','8 {{=}} 8','11 {{<}} 20'],4)),
  pg('Topic Test: Comparing numbers (2)','Answer every question. Add up your marks from both pages.','Check ordering, one more and one less, and compare problems.',
   F('4. Order from smallest to biggest. (6 marks)',['8, 3, 5: {{3}}, {{5}}, {{8}}','16, 12, 19: {{12}}, {{16}}, {{19}}'],1),
   F('5. One more and one less. (4 marks)',['One more than 13: {{14}}','One less than 10: {{9}}','One more than 19: {{20}}','One less than 16: {{15}}'],2),
   WP('6. Word problems. (4 marks: 2 each)',['Ali has 9 cars. Sara has 13. {{Sara}} has more cars.','There are 12 boys and 8 girls. There are {{4}} more boys.']),
   CH('7. Circle the biggest. (3 marks)',[['',['14','18','11'],1],['',['9','19','10'],1],['',['20','2','12'],0]]),
   HOW),
  pg('Word Mat: Comparing numbers','Keep this mat on the table while you work. Read the words together.','Know the signs and words for comparing numbers.',
   CN(['crocodile'],'The crocodile eats the bigger number. 9 > 4: nine is greater than four. 4 < 9: four is less than nine. 6 = 6: six is equal to six.','The crocodile'),
   NO('<span style="font-size:24px"><b>&gt;</b> greater than &nbsp;&nbsp; <b>&lt;</b> less than &nbsp;&nbsp; <b>=</b> equal to</span>'),
   {t:'numline'},
   NO('<b>Tips</b><br>1. On a number line, numbers get bigger as you go right.<br>2. One more: count on 1. One less: count back 1.<br>3. To order, find the smallest first.'),
   NO('<b>Maths words</b>: <b>more</b> · <b>less</b> · <b>fewer</b> · <b>greater</b> · <b>equal</b> · <b>same</b> · <b>biggest</b> · <b>smallest</b> · <b>order</b> · <b>compare</b>'),
   BK(['more','less','fewer','greater','equal','biggest','smallest','order']),
   DR('Draw 5 stars and 8 stars. Write > or < between the numbers.',90))]);

 /* ---- Topic 12: Adding and taking away stories ---- */
 mo(52,'Story Sums',
  FP('B. Read the story. Write the answer.',[['duck','4 ducks swim. 3 more ducks come. There are {{7}} ducks.'],['balloon','Ali has 6 balloons. He gets 2 more. He has {{8}} balloons.'],['fish','5 fish and 5 more fish make {{10}} fish.'],['cherries','Sara picks 9 cherries and then 3 more. She has {{12}} cherries.']]),
  WP('C. Write the number sentence, then the answer.',['There are 7 boys and 6 girls. 7 + 6 = {{13}} children.','Zain has 8 books. He buys 4 more. 8 + 4 = {{12}} books.']),
  NO('<b>Add words</b>: more · altogether · in all · total · and · both · plus'));
 mo(53,'Take Away Stories',
  FP('B. Read the story. Write the answer.',[['balloon','There are 9 balloons. 4 pop. {{5}} balloons are left.'],['cookie','Ammi baked 12 cookies. We ate 5. {{7}} cookies are left.'],['bird','11 birds sit on a wall. 3 fly away. {{8}} birds are left.'],['red-apple','Hira had 7 apples. She gave 2 away. She has {{5}} apples.']]),
  WP('C. Write the number sentence, then the answer.',['Ali had 15 marbles. He lost 6. 15 − 6 = {{9}} marbles.','There were 10 cakes. 4 were sold. 10 − 4 = {{6}} cakes.']),
  NO('<b>Take away words</b>: left · fewer · gave away · ate · flew away · popped · lost · minus'));
 mo(54,'Add or Take Away?',
  CH('B. Add or take away? Circle.',[['8 children play. 3 go home.',1],['Ali has 5 pens and Sara has 4 pens. How many in all?',0],['12 cookies on a plate. We eat 5.',1],['7 red cars and 6 blue cars.',0]],AT),
  WP('C. Now solve the stories in B.',['8 − 3 = {{5}} children','5 + 4 = {{9}} pens','12 − 5 = {{7}} cookies','7 + 6 = {{13}} cars']),
  NO('<b>Tip</b>: if the story gets bigger, add. If the story gets smaller, take away.'));
 mo(55,'Number Line Hops',
  {t:'numline'},
  F('B. Hop on the number line.',['Start at 8, hop forward 5: {{13}}','Start at 15, hop back 6: {{9}}','Start at 11, hop forward 7: {{18}}','Start at 20, hop back 9: {{11}}','Start at 6, hop forward 6: {{12}}','Start at 14, hop back 4: {{10}}'],2),
  WP('C. Hop stories.',['A frog sits on 4. It hops forward 3 and then 3 more. It lands on {{10}}.','A rabbit is on 17. It hops back 5. It lands on {{12}}.']),
  NO('<b>Remember</b>: start on the first number. Then count the hops, not the numbers.'));
 mo(56,'Fact Families',
  CN(['star','star','star','circle','circle'],'Three numbers can make a fact family: 3, 2 and 5. Two add sums and two take away sums: 3 + 2 = 5, 2 + 3 = 5, 5 − 2 = 3, 5 − 3 = 2.','Fact family'),
  F('B. Finish the fact family for 4, 6 and 10.',['4 + 6 = {{10}}','6 + 4 = {{10}}','10 − 6 = {{4}}','10 − 4 = {{6}}'],2),
  F('C. Finish the fact family for 5, 7 and 12.',['5 + 7 = {{12}}','7 + 5 = {{12}}','12 − 7 = {{5}}','12 − 5 = {{7}}'],2),
  WR('D. Write a fact family for 3, 8 and 11.',['_____ + _____ = _____    _____ + _____ = _____','_____ − _____ = _____    _____ − _____ = _____']));
 mo(57,'Missing Numbers',
  NO('<b>Tip</b>: for 4 + ? = 7, count on from 4 to 7. You count 3, so the missing number is 3.'),
  F('B. Find the missing number.',['7 + {{5}} = 12','{{8}} + 6 = 14','15 − {{5}} = 10','{{13}} − 3 = 10','9 + {{9}} = 18','11 − {{4}} = 7','{{10}} + 10 = 20','16 − {{8}} = 8'],2),
  WP('C. Missing number stories.',['Ali has 6 pencils. He gets some more. Now he has 10. He got {{4}} pencils.','There were some birds. 5 flew away. 7 are left. There were {{12}} birds.']),
  BX('D. Fill the missing numbers to make 10.',['1 + {{9}}|2 + {{8}}|3 + {{7}}|4 + {{6}}|5 + {{5}}']));
 mo(58,'Shop Stories',
  NO('<b>Shop prices</b>: toffee Rs 2 · pencil Rs 5 · eraser Rs 3 · juice Rs 10 · biscuit Rs 4'),
  F('B. Use the prices. How much?',['a pencil and a juice: Rs {{15}}','two toffees: Rs {{4}}','an eraser and a biscuit: Rs {{7}}','a juice and a biscuit: Rs {{14}}'],2),
  F('C. Find the money left.',['Ali has Rs 10. He buys a pencil. He has Rs {{5}} left.','Sara has Rs 12. She buys a juice. She has Rs {{2}} left.','Zain has Rs 8. He buys a biscuit. He has Rs {{4}} left.'],1),
  WP('D. Think it through.',['Hira buys 3 erasers. She pays Rs {{9}}.']));
 mo(59,'Healthy Plate Maths',
  FP('B. Healthy food stories.',[['carrot','Ammi cut 6 carrot sticks and 5 cucumber sticks. That is {{11}} sticks.'],['banana','There were 10 bananas. We ate 4. {{6}} are left.'],['grapes','I had 15 grapes. I gave 5 to my brother. I have {{10}} grapes.'],['tangerine','Dad bought 8 oranges and 4 more. He bought {{12}} oranges.']]),
  WP('C. Write the number sentence, then the answer.',['A plate has 7 apple slices. Ali eats 3. 7 − 3 = {{4}} slices left.','Sara drinks 2 glasses of milk in the morning and 1 at night. 2 + 1 = {{3}} glasses.']),
  DR('D. Draw a healthy plate with 4 fruits and 3 vegetables. How many foods?',100));
 mo(60,'Write a Story Sum',
  NO('<b>A good story sum</b> has: who (Ali, a cat), what (sweets, birds), the numbers, and a question. Example: Ali has 4 sweets. He gets 3 more. How many sweets does he have now? 4 + 3 = 7.'),
  WR('B. Write a story for each sum.',['5 + 5 = 10: ________________________________','12 − 4 = 8: ________________________________','9 + 3 = 12: ________________________________']),
  DR('C. Draw your story for 8 − 2.',110));
 mo(61,'Exit Ticket',
  WP('B. Story sums.',['There are 9 cars. 5 more come. There are {{14}} cars.','Ali had 13 sweets. He ate 4. He has {{9}} left.','Sara has 7 red beads and 8 blue beads. She has {{15}} beads.']),
  CH('C. Add or take away? Circle.',[['10 birds. 4 fly away.',1],['6 cats and 6 dogs.',0],['15 cookies. We eat 7.',1]],AT),
  F('D. Missing numbers.',['6 + {{4}} = 10','12 − {{2}} = 10','{{9}} + 3 = 12','{{17}} − 7 = 10'],2),
  WR('E. Tick one. ☐ I can do story sums. ☐ I need more practice.',['The trickiest part was ________________________.']));
 addPages(S,'Adding and taking away stories',[
  pg('Story Sums Warm-up ★','Start here if story sums are new. Use real things to act out each story.','Act out and solve small add and take away stories.',
   CN(['duck','duck','duck','duck'],'3 ducks swim. 1 more comes. Now there are 4 ducks. The story got bigger, so we add: 3 + 1 = 4.','Act it out'),
   {t:'picsum',h:'A. Add the pictures.',items:[[2,3,'star'],[4,1,'circle'],[3,3,'square']]},
   {t:'picsub',h:'B. Cross out and take away.',items:[[5,2,'star'],[6,3,'circle'],[4,1,'square']]},
   WP('C. A grown-up reads. Write the answer.',['2 cats and 2 more cats make {{4}} cats.','5 sweets. Ali eats 1. {{4}} sweets are left.'])),
  pg('Story Sums Challenge ★★★','Think carefully. Show your thinking.','Solve two-step stories, find missing numbers and spot mistakes.',
   CH('A. True or false? Circle.',[['"Left" in a story usually means take away.',0],['7 + 5 = 13',1],['15 − 5 = 10',0],['If 4 + 6 = 10, then 10 − 6 = 4.',0]],TF),
   F('B. Spot the mistake. Write the right answer.',['Ali says 8 birds and 5 more birds make 12. It is {{13}}.','Hira says 14 sweets take away 6 is 9. It is {{8}}.'],1),
   WP('C. Two-step stories.',['There were 10 children. 4 went home. Then 3 more came. Now there are {{9}} children.','Sara had 6 stickers. She got 6 more. Then she gave 5 away. She has {{7}} stickers.','A bus had 12 people. 5 got off and 2 got on. Now there are {{9}} people.']),
   F('D. Make it true. Write the missing number.',['8 + {{7}} = 10 + 5','12 − {{2}} = 5 + 5'],1)),
  pg('Topic Test: Adding and taking away stories (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check add stories, take away stories and choosing add or take away.',
   SC(34,17,27),
   WP('1. Add stories. (6 marks: 2 each)',['5 birds sit on a tree. 4 more come. There are {{9}} birds.','Ali has 8 cars. He gets 6 more. He has {{14}} cars.','There are 7 boys and 7 girls. There are {{14}} children.']),
   WP('2. Take away stories. (6 marks: 2 each)',['There were 11 kites. 3 flew away. {{8}} are left.','Sara had 15 sweets. She ate 5. She has {{10}} left.','12 eggs. 4 broke. {{8}} eggs are not broken.']),
   CH('3. Add or take away? Circle. (4 marks)',[['6 cakes. We eat 2.',1],['3 red balls and 5 blue balls.',0],['9 balloons. 4 pop.',1],['8 ducks. 2 more come.',0]],AT)),
  pg('Topic Test: Adding and taking away stories (2)','Answer every question. Add up your marks from both pages.','Check number line hops, fact families and missing numbers.',
   F('4. Number line hops. (4 marks)',['Start at 6, hop forward 5: {{11}}','Start at 14, hop back 4: {{10}}','Start at 9, hop forward 8: {{17}}','Start at 18, hop back 9: {{9}}'],2),
   F('5. Finish the fact family for 6, 8 and 14. (4 marks)',['6 + 8 = {{14}}','8 + 6 = {{14}}','14 − 8 = {{6}}','14 − 6 = {{8}}'],2),
   F('6. Missing numbers. (4 marks)',['5 + {{6}} = 11','{{7}} + 3 = 10','13 − {{3}} = 10','{{16}} − 8 = 8'],2),
   WP('7. Shop story. (2 marks)',['A pencil costs Rs 5 and a juice costs Rs 10. Ali has Rs 20. After buying both he has Rs {{5}} left.']),
   F('8. Solve. (4 marks)',['9 + 6 = {{15}}','14 − 7 = {{7}}','8 + 8 = {{16}}','20 − 10 = {{10}}'],2),
   HOW),
  pg('Word Mat: Adding and taking away stories','Keep this mat on the table while you work. Read the words together.','Know the words that tell us to add or take away.',
   CN(['balloon','balloon','balloon'],'A story sum tells a little story with numbers. Read it, decide add or take away, write the number sentence and answer the question.','Story sums'),
   NO('<b>Add words</b> (+): more · altogether · in all · total · and · both · plus · join<br><b>Take away words</b> (−): left · fewer · gave away · ate · flew away · popped · lost · minus'),
   {t:'numline'},
   NO('<b>Fact family</b>: 4, 5 and 9 → 4 + 5 = 9 · 5 + 4 = 9 · 9 − 5 = 4 · 9 − 4 = 5<br><b>Number line</b>: add = hop forward · take away = hop back'),
   BK(['add','take away','altogether','left','total','fewer','plus','minus']),
   DR('Draw a story for 7 + 3.',100))]);
});

/* D12: Grade 1 Maths topics 13 and 14 (Place value: tens and ones, Ordering numbers to 100).
   Same method as D9 to D11: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const MA=(h,left,right)=>({t:'match',h,left,right});
 const BS=['bigger','smaller'];
 const SQ=(()=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:15px">';for(let r=0;r<10;r++){s+='<tr>';for(let c=1;c<=10;c++){const n=r*10+c;s+=`<td style="border:1px solid #9aa;width:34px;height:24px;text-align:center${c===10?';font-weight:700;background:#FFF3D1':''}">${n}</td>`}s+='</tr>'}return NO(s+'</table>')})();

 /* ---- Topic 13: Place value: tens and ones ---- */
 mo(62,'Tens and Ones',
  F('B. How many tens and ones?',['65 = {{6}} tens and {{5}} ones','29 = {{2}} tens and {{9}} ones','40 = {{4}} tens and {{0}} ones','13 = {{1}} ten and {{3}} ones','88 = {{8}} tens and {{8}} ones','71 = {{7}} tens and {{1}} one'],2),
  WP('C. Think it through.',['Ali ties his straws in bundles of 10. He makes 4 bundles and has 2 straws left. He has {{42}} straws.','Sara has 3 bundles of 10 sticks. She has {{30}} sticks.']),
  NO('<b>Remember</b>: the digit on the left is the <b>tens</b>. The digit on the right is the <b>ones</b>. In 35, there are 3 tens and 5 ones.'),
  DR('D. Draw 2 bundles of ten and 4 loose sticks. Write the number.',80));
 mo(63,'Bundles and Loose Ones',
  CN(['pencil','pencil','pencil','pencil'],'A bundle has 10 things tied together. Count the bundles in tens: 10, 20, 30. Then count on the loose ones: 31, 32. Three bundles and 2 loose ones make 32.','Count bundles, then loose ones'),
  FP('B. Count the tens, then the ones. Write the number.',[['egg','3 trays of 10 eggs and 8 eggs: {{38}}'],['candy','5 packs of 10 sweets and 4 sweets: {{54}}'],['balloon','7 bags of 10 balloons and 0 balloons: {{70}}'],['crayon','2 boxes of 10 crayons and 9 crayons: {{29}}']],2),
  DR('C. Draw 4 bundles of 10 and 3 loose pencils. Write the number.',80));
 mo(64,'Make the Number',
  CN(['input-numbers'],'To make a number, write the tens digit first and the ones digit next. 6 tens and 3 ones is 63. If there are no ones, write 0 in the ones place: 4 tens and 0 ones is 40.','Tens first, then ones'),
  F('B. Write the number.',['2 tens and 8 ones = {{28}}','6 tens and 4 ones = {{64}}','7 tens and 7 ones = {{77}}','3 tens and 0 ones = {{30}}','9 tens and 3 ones = {{93}}','5 tens and 1 one = {{51}}','1 ten and 2 ones = {{12}}','8 tens and 6 ones = {{86}}'],2),
  WP('C. Think it through.',['Hira has 5 packs of 10 beads and 7 more beads. She has {{57}} beads.','Zain has 9 boxes of 10 pencils. He has {{90}} pencils.','Bilal makes a number with 4 ones and 3 tens. His number is {{34}}.']));
 mo(65,'What Is the Digit Worth?',
  F('B. Write what the digit is worth.',['In 46, the 4 is worth {{40}}.','In 46, the 6 is worth {{6}}.','In 83, the 8 is worth {{80}}.','In 83, the 3 is worth {{3}}.','In 29, the 2 is worth {{20}}.','In 91, the 9 is worth {{90}}.'],2),
  F('C. Which digit is in the tens place?',['72: {{7}}','18: {{1}}','95: {{9}}','40: {{4}}'],4),
  WP('D. Think it through.',['My number has 5 in the tens place and 2 in the ones place. My number is {{52}}.','In 77, the two 7s are worth {{70}} and {{7}}.']));
 mo(66,'Split the Number',
  CN(['coin','coin','coin'],'We can split a number into its tens and its ones. 47 is 40 and 7, so 47 = 40 + 7. Putting them back together makes the number again: 40 + 7 = 47.','Split into tens and ones'),
  F('B. Split the number.',['34 = {{30}} + {{4}}','62 = {{60}} + {{2}}','18 = {{10}} + {{8}}','76 = {{70}} + {{6}}','53 = {{50}} + {{3}}','99 = {{90}} + {{9}}'],2),
  F('C. Put it back together.',['30 + 6 = {{36}}','70 + 2 = {{72}}','50 + 9 = {{59}}','20 + 0 = {{20}}','80 + 4 = {{84}}','10 + 5 = {{15}}'],3),
  WP('D. Think it through.',['Ammi has Rs 40 in notes and Rs 6 in coins. She has Rs {{46}}.','A shop has 58 apples. That is {{50}} apples and {{8}} more.']));
 mo(67,'Compare with Tens',
  F('B. Write > or <.',['53 {{>}} 35','47 {{<}} 74','88 {{>}} 80','26 {{<}} 29','61 {{>}} 16','90 {{>}} 9'],3),
  F('C. Tens first! Fill in.',['45 has {{4}} tens. 54 has {{5}} tens. So {{54}} is bigger.','31 and 37 both have 3 tens. 37 has more ones, so {{37}} is bigger.'],1),
  WP('D. Think it through.',['Ali has 42 stickers. Sara has 24 stickers. {{Ali}} has more.','A red box has 68 beads. A blue box has 86 beads. The {{blue}} box has more.','Hira scored 55 and Zain scored 58. {{Zain}} scored more.']));
 mo(68,'Ten More, Ten Less',
  F('B. Fill in.',['Ten more than 47 is {{57}}.','Ten less than 47 is {{37}}.','Ten more than 63 is {{73}}.','Ten less than 30 is {{20}}.','Ten more than 85 is {{95}}.','Ten less than 19 is {{9}}.'],2),
  F('C. Count on in tens.',['6, 16, 26, {{36}}, {{46}}','13, 23, {{33}}, {{43}}, 53','71, 61, 51, {{41}}, {{31}}'],1),
  WP('D. Think it through.',['Zain has 34 marbles. He gets a bag of 10 more. He has {{44}} marbles.','Sara has Rs 56. She spends Rs 10. She has Rs {{46}} left.']));
 mo(69,'Tens and Ones Stories',
  FP('B. Read the story. Write the number.',[['egg','Nani buys 6 trays of 10 eggs. She has {{60}} eggs.'],['coin','Ali has 4 piles of 10 coins and 5 coins. He has {{45}} coins.'],['books','A shelf holds 10 books. There are 3 full shelves and 2 more books. There are {{32}} books.'],['crayon','Sara has 7 boxes of 10 crayons. She has {{70}} crayons.']],2),
  F('C. Make a number story true.',['There are {{2}} bags of 10 apples and 5 apples. That makes 25 apples.','There are 9 packs of 10 cards and {{0}} loose cards. That makes 90 cards.'],1));
 mo(70,'Sort the Numbers',
  SO('B. Sort: is the number bigger or smaller than 50?',['Smaller than 50','Bigger than 50'],['27','63','49','81','15','56'],[0,1,0,1,0,1]),
  F('C. Write the tens digit and the ones digit.',['74: tens {{7}}, ones {{4}}','40: tens {{4}}, ones {{0}}','58: tens {{5}}, ones {{8}}','19: tens {{1}}, ones {{9}}'],2),
  WR('D. Write three numbers with 3 tens.',['______   ______   ______']));
 mo(71,'Exit Ticket',
  F('B. Split and put together.',['84 = {{80}} + {{4}}','30 + 9 = {{39}}','Ten less than 52 is {{42}}.','In 16, the 1 is worth {{10}}.'],2),
  WP('C. Think it through.',['Ammi has 2 packs of 10 biscuits and 6 more. She has {{26}} biscuits.','Ali has 70 stickers. He gets 10 more. He has {{80}} stickers.']),
  NO('<b>Remember</b>: tens first, then ones. 6 tens and 2 ones is 62, not 26.'),
  WR('D. Tick one. ☐ I can show tens and ones. ☐ I need more practice.',['The trickiest part was ________________________.']));
 addPages(S,'Place value: tens and ones',[
  pg('Tens and Ones Warm-up ★','Start here if tens and ones are new. Use real sticks or straws.','Make bundles of ten and count tens and ones to 50.',
   CN(['pencil','pencil'],'Ten pencils make one bundle of ten. One bundle and 3 loose pencils is 13. Two bundles and 3 loose pencils is 23.','One ten'),
   BX('A. Count in tens.',['10|{{20}}|30|{{40}}|50']),
   FP('B. Count the tens and ones. Write the number.',[['pencil','1 bundle of 10 and 4 pencils: {{14}}'],['crayon','2 boxes of 10 and 1 crayon: {{21}}'],['coin','3 piles of 10 and 0 coins: {{30}}'],['egg','4 trays of 10 and 2 eggs: {{42}}']],2),
   F('C. How many tens and ones?',['15 = {{1}} ten and {{5}} ones','24 = {{2}} tens and {{4}} ones','31 = {{3}} tens and {{1}} one','40 = {{4}} tens and {{0}} ones'],2),
   DR('D. Draw 1 bundle of 10 and 6 loose sticks. Write the number.',100)),
  pg('Tens and Ones Challenge ★★★','Think carefully. Show your thinking.','Reason about place value: spot mistakes, solve puzzles and make numbers.',
   CH('A. True or false? Circle.',[['In 64, the 6 is worth 60.',0],['5 tens and 2 ones is 25.',1],['80 has 8 tens and 0 ones.',0],['Ten more than 39 is 40.',1],['73 is bigger than 37.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 4 tens and 7 ones is 74. It is {{47}}.','Sara says ten less than 50 is 49. It is {{40}}.','Zain says 90 + 6 is 69. It is {{96}}.'],1),
   F('C. Puzzles.',['I have 7 tens and 2 ones. I am {{72}}.','My tens digit is 3. My ones digit is one more. I am {{34}}.','I am between 40 and 50. My ones digit is 9. I am {{49}}.','Both my digits are 5. I am {{55}}.']),
   WP('D. Think it through.',['Use the digits 2 and 8. The biggest number you can make is {{82}}. The smallest is {{28}}.','Hira has 3 bundles of 10 and 14 loose sticks. That is {{44}} sticks.'])),
  pg('Topic Test: Place value (1)','Answer every question. Ask a grown-up to mark it out of 38.','Check making numbers, tens and ones, and the value of digits.',
   SC(38,19,31),
   F('1. Write the number. (4 marks)',['3 tens and 5 ones = {{35}}','7 tens and 1 one = {{71}}','2 tens and 0 ones = {{20}}','9 tens and 9 ones = {{99}}'],2),
   F('2. How many tens and ones? (8 marks: 1 for each box)',['48 = {{4}} tens and {{8}} ones','63 = {{6}} tens and {{3}} ones','17 = {{1}} ten and {{7}} ones','50 = {{5}} tens and {{0}} ones'],2),
   FP('3. Count the tens and ones. Write the number. (4 marks)',[['egg','5 trays of 10 eggs and 3 eggs: {{53}}'],['pencil','2 bundles of 10 pencils and 8 pencils: {{28}}'],['coin','8 piles of 10 coins: {{80}}'],['candy','6 packs of 10 sweets and 6 sweets: {{66}}']],2),
   CH('4. Circle the right value. (4 marks)',[['In 85, the 8 is worth',['8','80'],1],['In 42, the 2 is worth',['2','20'],0],['In 19, the 1 is worth',['1','10'],1],['In 70, the 7 is worth',['7','70'],1]])),
  pg('Topic Test: Place value (2)','Answer every question. Add up your marks from both pages.','Check splitting, comparing, ten more and ten less, and stories.',
   F('5. Split the number. (4 marks)',['56 = {{50}} + 6','73 = 70 + {{3}}','28 = {{20}} + 8','94 = 90 + {{4}}'],2),
   F('6. Write > or <. (4 marks)',['62 {{>}} 26','39 {{<}} 93','45 {{<}} 48','71 {{>}} 17'],2),
   F('7. Ten more and ten less. (4 marks)',['Ten more than 36 is {{46}}.','Ten less than 36 is {{26}}.','Ten more than 90 is {{100}}.','Ten less than 14 is {{4}}.'],2),
   WP('8. Word problems. (6 marks: 2 each)',['Ammi buys 4 trays of 10 eggs and 6 more eggs. She has {{46}} eggs.','Ali has 25 marbles. He gets a bag of 10. He has {{35}} marbles.','Sara has 61 beads. Zain has 16 beads. {{Sara}} has more beads.']),
   HOW),
  pg('Word Mat: Place value','Keep this mat on the table while you work. Read the words together.','Know the words for tens, ones and place value.',
   CN(['pencil','pencil','pencil','pencil'],'A 2-digit number has a tens digit and a ones digit. In 34, the 3 is in the tens place and is worth 30. The 4 is in the ones place and is worth 4. So 34 = 30 + 4.','Tens and ones'),
   NO('<span style="font-size:22px"><b>34</b> &nbsp;=&nbsp; <b>3</b> tens and <b>4</b> ones &nbsp;=&nbsp; 30 + 4</span><br><span style="font-size:18px">10 ones = 1 ten &nbsp;·&nbsp; 10, 20, 30, 40, 50, 60, 70, 80, 90, 100</span>'),
   NO('<b>Tips</b><br>1. Read the tens digit first: 52 is fifty-two.<br>2. No ones? Write 0 in the ones place: 6 tens is 60.<br>3. Ten more or ten less changes only the tens digit.<br>4. To compare, look at the tens first.'),
   NO('<b>Maths words</b>: <b>tens</b> · <b>ones</b> · <b>digit</b> · <b>bundle</b> · <b>place</b> · <b>value</b> · <b>worth</b> · <b>split</b> · <b>ten more</b> · <b>ten less</b>'),
   BK(['tens','ones','digit','bundle','value','worth','split','place']),
   DR('Draw bundles and loose sticks to show your age or your favourite number.',110))]);

 /* ---- Topic 14: Ordering numbers to 100 ---- */
 mo(72,'Numbers in Order',
  F('B. Count back. Fill in.',['45, 44, {{43}}, 42, {{41}}','70, {{69}}, 68, {{67}}, 66','100, 99, {{98}}, {{97}}, 96'],1),
  WP('C. Think it through.',['Ali counts 58, 59, 60. The next number he says is {{61}}.','Sara counts back 22, 21, 20. The next number she says is {{19}}.']),
  WR('D. Write the numbers from 41 to 50.',['______________________________________________']));
 mo(73,'Before, After, Between',
  F('B. Write the number between.',['36, {{37}}, 38','49, {{50}}, 51','70, {{71}}, 72','98, {{99}}, 100'],4),
  F('C. Fill in.',['Just before 30 is {{29}}.','Just after 79 is {{80}}.','Just before 61 is {{60}}.','Just after 45 is {{46}}.'],2),
  WP('D. Think it through.',['Zain lives at number 43. His friend lives just after him, at number {{44}}.','The page before page 70 is page {{69}}.']),
  DR('E. Draw a number train: write 5 numbers in a row, starting at 85.',70));
 mo(74,'Number Line Jumps',
  CN(['frog'],'A number line shows numbers in order. Jumping right makes numbers bigger. Jumping left makes them smaller. Jump 1 at a time, or jump 10 to move faster.','Jump along the line'),
  F('B. Jump on the number line.',['Start at 40, jump forward 3: {{43}}','Start at 56, jump back 2: {{54}}','Start at 29, jump forward 1: {{30}}','Start at 80, jump back 1: {{79}}','Start at 20, jump forward 10: {{30}}','Start at 75, jump back 10: {{65}}'],2),
  WP('C. Think it through.',['A frog sits on 47. It jumps forward 2. It lands on {{49}}.','A rabbit sits on 63. It jumps back 10. It lands on {{53}}.']),
  DR('D. Draw a number line from 50 to 60.',60));
 mo(75,'Smallest to Biggest',
  F('B. Order from smallest to biggest.',['34, 43, 30 → {{30}}, {{34}}, {{43}}','81, 18, 88 → {{18}}, {{81}}, {{88}}','62, 26, 60 → {{26}}, {{60}}, {{62}}','15, 51, 55 → {{15}}, {{51}}, {{55}}'],1),
  F('C. Order four numbers, smallest first.',['47, 74, 7, 70 → {{7}}, {{47}}, {{70}}, {{74}}','99, 19, 91, 9 → {{9}}, {{19}}, {{91}}, {{99}}'],1),
  WP('D. Think it through.',['Hira is 8, her sister is 12 and Nani is 65. From youngest to oldest: {{8}}, {{12}}, {{65}}.','Three buses are numbers 52, 25 and 55. The smallest number is {{25}}.']));
 mo(76,'Biggest to Smallest',
  NO('Find the biggest number first. Look at the tens: the most tens is the biggest. If the tens are the same, the one with more ones is bigger.'),
  F('B. Order from biggest to smallest.',['33, 53, 35 → {{53}}, {{35}}, {{33}}','80, 8, 18 → {{80}}, {{18}}, {{8}}','67, 76, 66 → {{76}}, {{67}}, {{66}}','21, 12, 22 → {{22}}, {{21}}, {{12}}','49, 94, 90 → {{94}}, {{90}}, {{49}}','58, 85, 55 → {{85}}, {{58}}, {{55}}'],1),
  WP('C. Think it through.',['In a game, Ali scored 48, Sara scored 84 and Zain scored 44. First place was {{Sara}}.','Three trees are 15, 51 and 50 steps away. The furthest is {{51}} steps.']));
 mo(77,'Circle the Number',
  CH('B. Circle the biggest.',[['',['57','75','55'],1],['',['89','98','90'],1],['',['46','64','60'],1],['',['100','10','99'],0]]),
  CH('C. Circle the number between.',[['between 60 and 70',['59','66','71'],1],['between 25 and 35',['30','20','40'],0],['between 90 and 100',['89','101','95'],2]]),
  WP('D. Think it through.',['I am between 80 and 90. My ones digit is 5. I am {{85}}.']));
 mo(78,'Count in Tens and Twos',
  CN(['candy','candy'],'Counting in twos means skipping a number each time: 2, 4, 6, 8. Counting in tens makes the tens digit go up by one each time: 10, 20, 30. We can also count in fives: 5, 10, 15, 20.','Counting in steps'),
  F('B. Count in twos.',['20, 22, 24, {{26}}, {{28}}, {{30}}','46, 48, {{50}}, {{52}}, 54','90, 92, 94, {{96}}, {{98}}, {{100}}'],1),
  F('C. Count in tens.',['7, 17, 27, {{37}}, {{47}}','40, 50, {{60}}, {{70}}, 80','92, 82, 72, {{62}}, {{52}}'],1),
  F('D. Count in fives.',['5, 10, 15, {{20}}, {{25}}, {{30}}','50, 55, {{60}}, {{65}}, 70'],1));
 mo(79,'Numbers Around Us',
  FP('B. Look and fill in.',[['calendar','Today is the 14th. Tomorrow is the {{15th}}.'],['bus','Bus 29 has gone. The next bus is number {{30}}.'],['books','I am on page 99. The next page is {{100}}.'],['house','Our house is number 72. The house before is number {{71}}.']],2),
  F('C. Write the number you see.',['A clock shows the hours up to {{12}}.','A week has {{7}} days.','A year has {{12}} months.'],1),
  WR('D. Find 3 numbers at home. Write them, smallest first.',['______   ______   ______']));
 mo(80,'Order Stories',
  WP('B. More stories.',['Hira has 38 stickers, Ali has 83 and Zain has 33. {{Ali}} has the most.','The red team scored 56, the blue team scored 65 and the green team scored 60. The {{red}} team scored the least.','A book has 100 pages. Sara is on page 49. The next page is {{50}}.','In a race, Bilal came 1st, Zain came 2nd and Ali came 3rd. {{Zain}} came just after Bilal.']),
  F('C. Put the children in order, smallest number first.',['Ali 27, Sara 72, Zain 22 → {{Zain}}, {{Ali}}, {{Sara}}'],1),
  DR('D. Draw three towers with 3, 7 and 5 cubes. Write the numbers smallest first.',90));
 mo(81,'Exit Ticket',
  F('B. Order the numbers.',['Biggest first: 37, 73, 70 → {{73}}, {{70}}, {{37}}','Count in twos: 40, 42, {{44}}, {{46}}'],1),
  CH('C. Circle the biggest.',[['',['91','19','99'],2],['',['64','46','60'],0]]),
  WP('D. Think it through.',['Hamza is on step 29. He goes up one step. He is on step {{30}}.']),
  WR('E. Tick one. ☐ I can order numbers to 100. ☐ I need more practice.',['The trickiest part was ________________________.']));
 addPages(S,'Ordering numbers to 100',[
  pg('Ordering Numbers Warm-up ★','Start here if numbers to 100 are new. Use the number square on the Word Mat.','Count and order numbers to 50 with support.',
   CN(['input-numbers'],'Numbers come in order. 21, 22, 23: each number is 1 more than the one before. The number after 29 is 30.','One more each time'),
   BX('A. Fill in the missing numbers.',['11|12|{{13}}|14|{{15}}','26|{{27}}|28|{{29}}|30','{{40}}|41|42|{{43}}|44']),
   F('B. Just after.',['After 17 comes {{18}}.','After 24 comes {{25}}.','After 39 comes {{40}}.','After 45 comes {{46}}.'],2),
   CH('C. Circle the bigger number.',[['',['14','41'],1],['',['30','20'],0],['',['25','35'],1],['',['48','28'],0]]),
   DR('D. Write the numbers from 30 to 40.',90)),
  pg('Ordering Numbers Challenge ★★★','Think carefully. Show your thinking.','Order numbers to 100, solve puzzles and spot mistakes.',
   CH('A. True or false? Circle.',[['The number after 79 is 80.',0],['18 is bigger than 81.',1],['Between 49 and 51 is 50.',0],['Counting in tens: 30, 40, 60.',1],['100 is the biggest number here: 99, 100, 90.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali counts 67, 68, 69, 60. The last number should be {{70}}.','Sara puts 9, 52, 25 in order, smallest first. It should be 9, {{25}}, {{52}}.','Zain counts in twos: 34, 36, 37. The last number should be {{38}}.'],1),
   F('C. Puzzles.',['I am just before 60. I am {{59}}.','I am between 70 and 80. My digits are the same. I am {{77}}.','I am the smallest 2-digit number. I am {{10}}.','I am the biggest 2-digit number. I am {{99}}.']),
   WP('D. Think it through.',['Use the digits 4, 1 and 7. Make the biggest 2-digit number: {{74}}. Make the smallest: {{14}}.'])),
  pg('Topic Test: Ordering numbers (1)','Answer every question. Ask a grown-up to mark it out of 38.','Check counting on and back, before, after and between.',
   SC(38,19,31),
   F('1. Fill in the missing numbers. (8 marks)',['46, 47, {{48}}, 49, {{50}}','83, {{84}}, 85, {{86}}, 87','62, 61, {{60}}, {{59}}, 58','{{97}}, 98, 99, {{100}}'],1),
   F('2. Before, after and between. (6 marks)',['Just before 50 is {{49}}.','Just after 50 is {{51}}.','Between 38 and 40 is {{39}}.','Just before 71 is {{70}}.','Just after 99 is {{100}}.','Between 64 and 66 is {{65}}.'],2),
   CH('3. Circle the biggest or smallest. (4 marks)',[['The biggest',['42','24','44'],2],['The smallest',['70','17','71'],1],['The biggest',['89','98','80'],1],['The smallest',['36','63','30'],2]])),
  pg('Topic Test: Ordering numbers (2)','Answer every question. Add up your marks from both pages.','Check ordering, counting in steps and order stories.',
   F('4. Order from smallest to biggest. (6 marks: 2 each)',['54, 45, 50 → {{45}}, {{50}}, {{54}}','19, 91, 9 → {{9}}, {{19}}, {{91}}','77, 70, 7 → {{7}}, {{70}}, {{77}}'],1),
   F('5. Order from biggest to smallest. (4 marks: 2 each)',['36, 63, 33 → {{63}}, {{36}}, {{33}}','82, 28, 80 → {{82}}, {{80}}, {{28}}'],1),
   F('6. Count in tens and twos. (4 marks)',['20, 30, 40, {{50}}, {{60}}','12, 14, 16, {{18}}, {{20}}'],1),
   WP('7. Word problems. (6 marks: 2 each)',['Sara has 47 beads and Ali has 74 beads. {{Ali}} has more.','Hira is on page 59. The next page is {{60}}.','Three scores are 25, 52 and 22. The top score is {{52}}.']),
   HOW),
  pg('Word Mat: Ordering numbers to 100','Keep this mat on the table while you work. Use the number square to count, find and order numbers.','Know the number square and the words for ordering numbers.',
   SQ,
   NO('<b>Tips</b><br>1. Across the square, each number is 1 more. Down the square, each number is 10 more.<br>2. To order numbers, look at the tens first, then the ones.<br>3. After a number ending in 9, the tens go up: 49, 50.'),
   NO('<b>Maths words</b>: <b>before</b> · <b>after</b> · <b>between</b> · <b>order</b> · <b>smallest</b> · <b>biggest</b> · <b>count on</b> · <b>count back</b> · <b>in twos</b> · <b>in tens</b>'),
   BK(['before','after','between','order','smallest','biggest','count on','count back']),
   DR('Write the numbers in your house, phone or street, smallest first.',70))]);
});

/* D29: Grade 1 English topics 1 to 4 (Nouns and verbs; Adjectives; Sentences and punctuation; Pronouns, is/am/are and past tense).
   Same method as the KG English batches (D25 to D28), at Grade 1 English level (one level up). */
DEPTH.push(({addPages})=>{const S='g1-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const NV=['noun','verb'];

 /* ---- Topic 1: Nouns and verbs ---- */
 mo(1,'Naming Words',
  FP('B. Look at the picture. Write the noun.',[['woman-teacher','a {{teacher}}'],['school','a {{school}}'],['kite','a {{kite}}'],['farmer','a {{farmer}}'],['house','a {{house}}'],['pencil','a {{pencil}}']],3),
  CH('C. Circle the noun in each sentence.',[['The parrot sings.',['parrot','sings'],0],['We play in the park.',['play','park'],1],['My bag is heavy.',['bag','heavy'],0],['Ammi bakes a cake.',['bakes','cake'],1]]));
 mo(2,'Action Words',
  FP('B. Look at the picture. Write the action word.',[['person-running','He {{runs}}.'],['cook','She {{cooks}}.'],['writing-hand','I {{write}}.'],['sleeping-face','The baby {{sleeps}}.'],['bird','Birds {{fly}}.'],['person-walking','We {{walk}}.']],3),
  BK(['swims','eats','reads','climbs']),
  F('C. Fill in with a verb from the box.',['The fish {{swims}} in the pond.','The monkey {{climbs}} the tree.','Dada {{reads}} the newspaper.','The goat {{eats}} grass.'],2),
  CH('D. Circle the action word.',[['',['clap','cup'],0],['',['sofa','sing'],1],['',['kick','kite'],0]]));
 mo(3,'Noun or Verb?',
  SO('B. Sort the words into nouns and verbs.',['noun','verb'],['mango','clap','door','drink','tree','kick'],[0,1,0,1,0,1]),
  CH('C. Read the sentence. Is the word in bold a noun or a verb? Circle.',[['The <b>dog</b> barks.',0],['The dog <b>barks</b>.',1],['Sara <b>paints</b> a flower.',1]],NV));
 addPages(S,'Nouns and verbs',[
  pg('Nouns and Verbs Warm-up ★','Start here if nouns and verbs are new. Point to things in the room and act out verbs.','Find naming words and action words with pictures.',
   CN(['cat','person-running'],'A noun is a naming word: cat, school, Ali. A verb is an action word: run, eat, jump.','Nouns and verbs'),
   FP('A. Look at the picture. Write the noun.',[['cat','a {{cat}}'],['bus','a {{bus}}'],['red-apple','an {{apple}}'],['soccer-ball','a {{ball}}']],2),
   FP('B. Look at the picture. Write the verb.',[['person-running','to {{run}}'],['sleeping-face','to {{sleep}}'],['writing-hand','to {{write}}'],['person-walking','to {{walk}}']],2),
   CH('C. Circle the action word.',[['',['jump','cup'],0],['',['bed','eat'],1],['',['sing','pen'],0],['',['hat','swim'],1]])),
  pg('Nouns and Verbs Challenge ★★★','Read each question on your own first. A grown-up can help.','Find nouns and verbs in sentences and spot mistakes.',
   CH('A. True or false? Circle.',[['"school" is a noun.',0],['"jump" is a noun.',1],['"Lahore" is a noun.',0],['"eat" is a verb.',0],['"happy" is a verb.',1]],TF),
   CH('B. Which word is not a noun? Circle it.',[['',['teacher','park','runs'],2],['',['kite','sings','chair'],1],['',['swim','river','boat'],0]]),
   F('C. Find the noun and the verb.',['The baby cries. noun: {{baby}} verb: {{cries}}','Birds sing. noun: {{Birds}} verb: {{sing}}','The horse gallops. noun: {{horse}} verb: {{gallops}}'],1),
   CH('D. Spot the mistake. Does the sentence make sense? Circle yes or no.',[['The cat chair on the mat.',1],['The cat sits on the mat.',0]],YN)),
  pg('Topic Test: Nouns and Verbs (1)','A grown-up reads the instructions and marks the test out of 20.','Check sorting nouns and finding verbs.',
   SC(20,10,16),
   SO('1. Sort the nouns. (6 marks)',['Person','Place','Thing'],['doctor','school','cup','baker','mosque','spoon'],[0,1,2,0,1,2]),
   CH('2. Circle the verb in each sentence. (4 marks)',[['The girl skips.',['girl','skips'],1],['Cows eat grass.',['eat','grass'],0],['Abbu drives the car.',['drives','car'],0],['The frog jumps.',['frog','jumps'],1]]),
   DR('Draw a person doing an action. Write the verb under it.',125)),
  pg('Topic Test: Nouns and Verbs (2)','Add up your marks from both pages.','Check telling nouns and verbs apart and using them.',
   CH('3. Noun or verb? Circle. (4 marks)',[['pencil',0],['clap',1],['garden',0],['drink',1]],NV),
   BK(['barks','flies','grows','rings']),
   F('4. Fill in with a verb from the box. (4 marks)',['The kite {{flies}} high.','The dog {{barks}} at night.','The bell {{rings}} at break.','The plant {{grows}} in the sun.'],1),
   WR('5. Write a sentence. Use the noun "ball" and a verb. (2 marks)',['______________________________________']),
   DR('Draw your sentence.',70),
   HOW),
  pg('Word Mat: Nouns and Verbs','Keep this mat on the table. Read the words and act out the verbs.','Know what nouns and verbs are, with examples.',
   CN(['woman-teacher','school','pencil'],'A noun names a person, a place or a thing.<br>person: teacher, baker, Ali · place: school, park, Lahore · thing: pencil, kite, cup','Nouns'),
   CN(['person-running','fish','writing-hand'],'A verb is an action word. It tells what someone does.<br>run · swim · write · eat · sleep · jump · read · sing','Verbs'),
   NO('<b>In a sentence</b><br><span style="font-size:20px">The <b>dog</b> (noun) <b>barks</b> (verb). · <b>Birds</b> (noun) <b>fly</b> (verb).</span><br>Ask: who or what? That is the noun. What do they do? That is the verb.'),
   BK(['noun','verb','person','place','thing','action']),
   DR('Draw your favourite thing. Write the noun and one verb for it.',150))]);

 /* ---- Topic 2: Adjectives ---- */
 mo(4,'Describing Words',
  PC('B. Look at the picture. Circle the best describing word.',['sun','snowflake','elephant','ant'],[['The sun is ___.',['hot','cold'],0],['Snow is ___.',['cold','hot'],0],['An elephant is ___.',['huge','tiny'],0],['An ant is ___.',['tiny','huge'],0]]),
  F('C. Write a colour adjective.',['a {{yellow}} banana','a {{green}} leaf','a {{red}} tomato','a {{white}} cloud','a {{black}} crow','a {{blue}} sky'],2));
 mo(5,'Add an Adjective',
  SO('B. Sort the adjectives.',['size','colour','feeling'],['big','red','happy','small','blue','sad','tall','pink','angry'],[0,1,2,0,1,2,0,1,2]),
  CH('C. Circle the adjective that fits best.',[['A lemon tastes ___.',['sour','loud'],0],['A rabbit has ___ fur.',['soft','sharp'],0],['The night sky is ___.',['dark','sweet'],0]]));
 mo(6,'Describe It',
  CN(['red-apple','sun','teddy-bear'],'Adjectives tell us more about a noun: its size, colour, shape, taste or feel. A <b>shiny red</b> apple. A <b>hot</b> sun. A <b>soft</b> teddy.','Describing words'),
  FP('B. Look at the picture. Write an adjective.',[['lemon','a {{sour}} lemon'],['snowman','a {{cold}} snowman'],['giraffe','a {{tall}} giraffe'],['feather','a {{light}} feather']],2),
  WR('C. Write a sentence about your bag. Use two adjectives.',['______________________________________']),
  DR('D. Draw a monster. Write three adjectives about it.',90));
 addPages(S,'Adjectives',[
  pg('Adjectives Warm-up ★','Start here if adjectives are new. Hold a toy and ask "what is it like?"','Find and use simple describing words.',
   CN(['soccer-ball','elephant'],'An adjective is a describing word. It tells us what something is like: big, small, red, soft.','Adjectives'),
   PC('A. Look at the picture. Circle the describing word.',['elephant','mouse','sun','snowflake'],[['',['big','small'],0],['',['big','small'],1],['',['hot','cold'],0],['',['hot','cold'],1]]),
   CH('B. Circle the adjective.',[['a fat cat',['fat','cat'],0],['a red bus',['bus','red'],1],['a long snake',['long','snake'],0],['a sad boy',['boy','sad'],1]]),
   F('C. Write big or small.',['A lion is {{big}}.','An ant is {{small}}.','A whale is {{big}}.'],1)),
  pg('Adjectives Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose interesting adjectives and spot the odd one out.',
   CH('A. Which word is not an adjective? Circle it.',[['',['soft','jump','pink'],1],['',['tall','sweet','table'],2],['',['kite','cold','happy'],0]]),
   F('B. Write the opposite adjective.',['hot → {{cold}}','big → {{small}}','happy → {{sad}}','long → {{short}}','heavy → {{light}}','fast → {{slow}}'],3),
   CH('C. Circle the better word to make the sentence more interesting.',[['It was a ___ day.',['nice','sunny'],1],['The mango was ___.',['good','juicy'],1],['The lion gave a ___ roar.',['loud','nice'],0]]),
   F('D. Add two adjectives.',['a {{big}}, {{red}} ball','a {{tiny}}, {{brown}} mouse'],1),
   WR('E. Describe the moon in one sentence.',['______________________________________'])),
  pg('Topic Test: Adjectives (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding and sorting adjectives.',
   SC(20,10,16),
   CH('1. Circle the adjective. (6 marks)',[['a green frog',['green','frog'],0],['a loud drum',['drum','loud'],1],['a sweet cake',['sweet','cake'],0],['a cold drink',['drink','cold'],1],['a tall man',['tall','man'],0],['a busy road',['road','busy'],1]]),
   SO('2. Sort the adjectives. (4 marks)',['colour','size'],['blue','huge','orange','tiny'],[0,1,0,1]),
   DR('Draw a tall tree and a tiny ant.',100)),
  pg('Topic Test: Adjectives (2)','Add up your marks from both pages.','Check using adjectives in sentences.',
   BK(['soft','sour','bright','heavy']),
   F('3. Fill in with an adjective from the box. (4 marks)',['The pillow is {{soft}}.','The lemon is {{sour}}.','The box of books is {{heavy}}.','The sun is {{bright}}.'],1),
   F('4. Write the opposite. (4 marks)',['tall → {{short}}','fast → {{slow}}','old → {{new}}','wet → {{dry}}'],2),
   WR('5. Write a sentence about a cat. Use two adjectives. (2 marks)',['______________________________________']),
   DR('Draw your cat.',110),
   HOW),
  pg('Word Mat: Adjectives','Keep this mat on the table. Use these words to make your writing more interesting.','Know adjectives for size, colour, feeling, taste and touch.',
   CN(['elephant','mouse'],'big · small · huge · tiny · tall · short · long · fat · thin','Size'),
   CN(['artist-palette','rainbow'],'red · blue · green · yellow · orange · pink · purple · brown · black · white','Colour'),
   CN(['smiling-face','crying-face'],'happy · sad · angry · scared · excited · tired · proud','Feelings'),
   CN(['lemon','teddy-bear'],'taste: sweet · sour · salty · spicy &nbsp; touch: soft · hard · rough · smooth · sticky','Taste and touch'),
   NO('<b>Better words</b>: instead of <i>nice</i> try lovely, bright, juicy, cosy · instead of <i>big</i> try huge, giant, enormous<br><b>Opposites</b>: hot and cold · big and small · happy and sad · fast and slow · heavy and light'))]);

 /* ---- Topic 3: Sentences and punctuation ---- */
 mo(7,'Capitals and Full Stops',
  CN(['pencil','open-book'],'A sentence starts with a <b>capital letter</b> and ends with a <b>full stop</b>. Names of people, places and days start with a capital too: Ali, Karachi, Monday.','Sentence rules'),
  F('B. Write each sentence correctly.',['sara likes rice → {{Sara likes rice.}}','it is hot today → {{It is hot today.}}','we went to karachi → {{We went to Karachi.}}'],1),
  CH('C. Is the sentence written correctly? Circle yes or no.',[['The sun is hot.',0],['my dog is brown.',1],['I live in Lahore.',0],['We play on sunday.',1],['Ali has a kite',1]],YN));
 mo(8,'Asking or Telling?',
  CH('B. More sentences. Choose a full stop or a question mark.',[['How old are you',1],['My shoes are new',0],['Who is at the door',1],['Dada reads the paper',0]],['.','?']),
  BK(['What','Where','Who','When']),
  F('C. Begin each question with a word from the box.',['{{Where}} is my pencil?','{{Who}} is your teacher?','{{What}} is your name?','{{When}} is your birthday?'],1));
 mo(9,'Build a Sentence',
  F('B. More words to put in order.',['the / sleeps / cat → {{The cat sleeps.}}','school / to / go / we → {{We go to school.}}','is / my / red / bag → {{My bag is red.}}'],1),
  CH('C. Is it a sentence? Circle yes or no.',[['The bird sings.',0],['under the table',1],['I like apples.',0],['a big red',1]],YN),
  WR('D. Write a sentence about the picture.',['______________________________________']),
  DR('A family eating dinner',70));
 addPages(S,'Sentences and punctuation',[
  pg('Sentences Warm-up ★','Start here if sentences are new. Read each one aloud with a grown-up.','Use a capital letter and a full stop in a sentence.',
   CN(['pencil','red-circle'],'A sentence starts with a capital letter and ends with a full stop.<br><span style="font-size:20px"><b>T</b>he cat is black<b>.</b></span>','A sentence'),
   F('A. Write the capital letter.',['{{T}}he sun is hot.','{{M}}y bag is red.','{{W}}e like mangoes.','{{I}} can run.'],2),
   CH('B. Does it need a full stop or a question mark? Circle.',[['I am six',0],['Can you hop',1],['The bus is big',0]],['.','?']),
   TR('C. Trace the sentence.',['I can read.'],2),
   WR('D. Copy the sentence. Start with a capital letter and end with a full stop.',['The dog is big. ______________________________'])),
  pg('Sentences Challenge ★★★','Read each question on your own first. A grown-up can help.','Fix mistakes in sentences and use question words.',
   F('A. Find two mistakes in each sentence. Write it correctly.',['ali lives in quetta → {{Ali lives in Quetta.}}','where is my hat. → {{Where is my hat?}}','we play on friday → {{We play on Friday.}}'],1),
   CH('B. True or false? Circle.',[['Every sentence starts with a capital letter.',0],['A question ends with a full stop.',1],['Names of cities need a capital letter.',0],['"run fast the" is a sentence.',1]],TF),
   F('C. Put the words in order. Add the right mark at the end.',['you / are / how → {{How are you?}}','is / where / Ammi → {{Where is Ammi?}}','rain / it / will → {{It will rain.}}'],1),
   WR('D. Write a question you could ask your teacher.',['______________________________________?']),
   CH('E. Is it a sentence? Circle yes or no.',[['The moon is bright.',0],['on the big',1],['Birds can fly.',0]],YN)),
  pg('Topic Test: Sentences (1)','A grown-up reads the instructions and marks the test out of 20.','Check capital letters, full stops and question marks.',
   SC(20,10,16),
   F('1. Write each sentence correctly. (6 marks)',['my name is zain → {{My name is Zain.}}','the bird is in the nest → {{The bird is in the nest.}}','we went to islamabad → {{We went to Islamabad.}}'],1),
   CH('2. Full stop or question mark? Circle. (4 marks)',[['What time is it',1],['I like milk',0],['Is it raining',1],['The door is open',0]],['.','?']),
   DR('Draw a bird in its nest. Write a sentence about it with a capital letter and a full stop.',170)),
  pg('Topic Test: Sentences (2)','Add up your marks from both pages.','Check putting words in order and writing sentences.',
   F('3. Put the words in order. (4 marks)',['blue / is / sky / the → {{The sky is blue.}}','can / I / swim → {{I can swim.}}'],1),
   CH('4. Is it a sentence? Circle yes or no. (4 marks)',[['The baby is asleep.',0],['in the box',1],['We play cricket.',0],['a tall tree',1]],YN),
   WR('5. Write one asking sentence. (2 marks)',['______________________________________?']),
   DR('Draw something you see from your window.',150),
   HOW),
  pg('Word Mat: Sentences','Keep this mat on the table. Check every sentence you write.','Know the rules for writing a sentence.',
   CN(['pencil','check-mark-button'],'1. Start with a capital letter.<br>2. Leave finger spaces between words.<br>3. End with a full stop . or a question mark ?<br>4. Check it makes sense.','My sentence checklist'),
   CN(['red-question-mark','speech-balloon'],'Questions ask something and end with ? <br>Question words: <b>What · Where · Who · When · Why · How</b>','Asking sentences'),
   NO('<b>Telling</b>: The bus is late<b>.</b> &nbsp; <b>Asking</b>: Is the bus late<b>?</b><br><b>Capitals</b> for: the first word · I · names of people (Ali) · places (Lahore) · days (Monday) · months (May)'),
   BK(['capital letter','full stop','question mark','sentence','telling','asking']),
   WR('Write two sentences about yourself. Tick the checklist.',['______________________________________','______________________________________']))]);

 /* ---- Topic 4: Pronouns, is/am/are and past tense ---- */
 mo(10,'Am, Is, Are',
  CH('B. Choose the pronoun. Circle.',[['Ali is tall. ___ is tall.',['He','She'],0],['Sara can sing. ___ can sing.',['He','She'],1],['The ball is red. ___ is red.',['It','They'],0],['Ali and I play. ___ play.',['We','They'],0],['The birds fly. ___ fly.',['It','They'],1]]),
  F('C. Write am, is or are.',['The mangoes {{are}} sweet.','I {{am}} hungry.','My mother {{is}} a doctor.','You {{are}} my friend.'],2));
 mo(11,'Yesterday',
  CH('B. Which sentence is about yesterday? Circle.',[['',['I play cricket.','I played cricket.'],1],['',['She jumped high.','She jumps high.'],0],['',['We walk home.','We walked home.'],1]]),
  F('C. Write the past.',['help → {{helped}}','open → {{opened}}','kick → {{kicked}}','look → {{looked}}','wash → {{washed}}','call → {{called}}'],3),
  WR('D. Write two things you did yesterday. Use -ed words.',['Yesterday I ______________________________.','Yesterday I ______________________________.']));
 mo(12,'And, But, Because',
  CN(['link','thinking-face'],'<b>and</b> adds more · <b>but</b> shows something different · <b>because</b> gives a reason.','Joining words'),
  CH('B. More sentences. Circle the joining word.',[['I am hungry ___ I did not eat lunch.',['because','and'],0],['The sun is hot ___ bright.',['and','but'],0],['I can read ___ I cannot write in Urdu yet.',['but','because'],0]]),
  F('C. Finish the sentence.',['I wear a coat because {{it is cold}}.','I like mangoes and {{bananas}}.','I wanted to swim but {{the pool was closed}}.'],1));
 addPages(S,'Pronouns, is/am/are and past tense',[
  pg('Pronouns and Past Tense Warm-up ★','Start here if this is new. Read the box first with a grown-up.','Use I, he, she, it and am, is, are, and add -ed.',
   NO('<span style="font-size:22px"><b>I</b> am · <b>he</b> is · <b>she</b> is · <b>it</b> is · <b>we</b> are · <b>you</b> are · <b>they</b> are</span>'),
   PC('A. Look at the picture. Circle he, she or it.',['boy','girl','cat','man'],[['',['he','she','it'],0],['',['he','she','it'],1],['',['he','she','it'],2],['',['he','she','it'],0]]),
   F('B. Write am, is or are.',['I {{am}} happy.','She {{is}} kind.','We {{are}} ready.'],1),
   F('C. Add -ed.',['jump → {{jumped}}','play → {{played}}','cook → {{cooked}}'],3),
   DR('Draw yourself. Write: I am ________.',110)),
  pg('Pronouns and Past Tense Challenge ★★★','Read each question on your own first. A grown-up can help.','Fix verb mistakes and use tricky past tense words.',
   CH('A. Spot the mistake. Is the sentence right? Circle yes or no.',[['They is in the park.',1],['I am seven.',0],['She are my sister.',1],['We are friends.',0]],YN),
   CN(['thinking-face'],'Some verbs do not use -ed. go → <b>went</b> · eat → <b>ate</b> · see → <b>saw</b> · run → <b>ran</b> · sit → <b>sat</b>','Tricky past words'),
   F('B. Write the past.',['Today I go. Yesterday I {{went}}.','Today I eat. Yesterday I {{ate}}.','Today I see. Yesterday I {{saw}}.','Today I run. Yesterday I {{ran}}.'],1),
   F('C. Change the words in bold to a pronoun.',['<b>Sara and Ali</b> are at school. {{They}} are at school.','<b>The kite</b> is high. {{It}} is high.','<b>My brother</b> is ten. {{He}} is ten.'],1),
   CH('D. Circle the best joining word.',[['I stayed home ___ I was ill.',['because','and'],0],['It is small ___ it is strong.',['but','because'],0]])),
  pg('Topic Test: Pronouns and Past Tense (1)','A grown-up reads the instructions and marks the test out of 20.','Check pronouns and am, is and are.',
   SC(20,10,16),
   F('1. Write am, is or are. (6 marks)',['I {{am}} in Grade 1.','The cat {{is}} asleep.','They {{are}} at home.','He {{is}} my uncle.','We {{are}} late.','You {{are}} tall.'],2),
   CH('2. Choose the pronoun. (4 marks)',[['Nani is kind. ___ is kind.',['He','She'],1],['Dada is old. ___ is old.',['He','She'],0],['The car is fast. ___ is fast.',['It','They'],0],['The boys run. ___ run.',['It','They'],1]]),
   DR('Draw your family. Write he, she or they next to them.',170)),
  pg('Topic Test: Pronouns and Past Tense (2)','Add up your marks from both pages.','Check past tense and joining words.',
   F('3. Write the past. (4 marks)',['walk → {{walked}}','clean → {{cleaned}}','paint → {{painted}}','jump → {{jumped}}'],2),
   CH('4. Circle and, but or because. (4 marks)',[['I like milk ___ biscuits.',['and','but'],0],['I ran fast ___ I missed the bus.',['but','because'],0],['She smiled ___ she was happy.',['because','but'],0],['We sang ___ danced.',['and','because'],0]]),
   WR('5. Write what you did yesterday. Use a past word. (2 marks)',['Yesterday I ______________________________.']),
   DR('Draw what you did yesterday.',150),
   HOW),
  pg('Word Mat: Pronouns and Past Tense','Keep this mat on the table. Check your verbs when you write.','Know pronouns, am, is and are, past words and joining words.',
   CN(['boy','girl','cat'],'Pronouns take the place of a noun: <b>I · you · he · she · it · we · they</b><br>Ali → he · Sara → she · the ball → it · Ali and Sara → they','Pronouns'),
   NO('<span style="font-size:20px"><b>I am</b> · <b>he is · she is · it is</b> · <b>we are · you are · they are</b></span>'),
   CN(['calendar','hourglass-done'],'Add <b>-ed</b> for yesterday: play → played · walk → walked · jump → jumped<br>Tricky ones: go → went · eat → ate · see → saw · run → ran · sit → sat','Past tense'),
   CN(['link'],'<b>and</b> adds more · <b>but</b> shows something different · <b>because</b> gives a reason','Joining words'),
   BK(['I','he','she','it','we','they','am','is','are']),
   DR('Draw a friend. Write a sentence that starts with He or She.',100))]);
});

/* D30: Grade 1 English topics 5 to 8 (Blends and long vowels; Poems about the world; Reading for meaning; My day and speech bubbles).
   Same method as D29. Poems quoted are public domain (Stevenson, Rossetti) or written for this site. */
DEPTH.push(({addPages})=>{const S='g1-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const FO=['Fact','Opinion'];

 /* ---- Topic 5: Blends and long vowels ---- */
 mo(13,'Blends',
  CN(['frog','star','spoon'],'A blend is two consonants side by side. Say both sounds quickly: f + r = <b>fr</b> (frog), s + t = <b>st</b> (star), s + p = <b>sp</b> (spoon).','Blends'),
  FP('B. Look at the picture. Write the blend.',[['frog','{{fr}}og'],['drum','{{dr}}um'],['grapes','{{gr}}apes'],['snake','{{sn}}ake'],['swan','{{sw}}an'],['alarm-clock','{{cl}}ock']],3),
  CH('C. Circle the word that starts with a blend.',[['',['frog','fog'],0],['',['top','stop'],1],['',['plan','pan'],0],['',['sell','smell'],1]]));
 mo(14,'Long Vowel Teams',
  CN(['locomotive','deciduous-tree','sailboat'],'Two vowels make one long sound: <b>ai</b> says a (rain), <b>ee</b> says e (tree), <b>oa</b> says o (boat).','Vowel teams'),
  FP('B. Look at the picture. Write ai, ee or oa.',[['snail','sn{{ai}}l'],['ewe','sh{{ee}}p'],['goat','g{{oa}}t'],['cloud-with-rain','r{{ai}}n'],['honeybee','b{{ee}}'],['soap','s{{oa}}p']],3),
  CH('C. Circle the word that is spelt correctly.',[['',['trane','train'],1],['',['tree','trea'],0],['',['bote','boat'],1]]));
 mo(15,'Y at the End',
  CN(['sun','baby'],'In a short word, <b>y</b> at the end says i: sky, fly. In a longer word it says ee: baby, happy.','Two sounds of y'),
  FP('B. Look at the picture. Write the word. Each word ends in y.',[['baby','a {{baby}}'],['fly','a {{fly}}'],['candy','some {{candy}}']],3),
  NO('<b>Say them aloud</b>: my (i) · sunny (ee) · shy (i) · pony (ee) · try (i) · windy (ee)'));
 addPages(S,'Blends and long vowels',[
  pg('Blends and Vowel Teams Warm-up ★','Start here if blends are new. Say each sound, then say them fast.','Read simple blends and ai, ee, oa words with pictures.',
   CN(['triangular-flag','star'],'Two sounds blend together: f-l → <b>fl</b>ag, s-t → <b>st</b>ar.','Blending'),
   FP('A. Look at the picture. Write the first two letters.',[['triangular-flag','{{fl}}ag'],['star','{{st}}ar'],['frog','{{fr}}og'],['drum','{{dr}}um']],2),
   CN(['snail','honeybee','goat'],'ai says a in sn<b>ai</b>l · ee says e in b<b>ee</b> · oa says o in g<b>oa</b>t','Vowel teams'),
   PC('B. Look at the picture. Circle the right word.',['locomotive','deciduous-tree','sailboat','ewe'],[['',['train','tran'],0],['',['tre','tree'],1],['',['boat','bot'],0],['',['shep','sheep'],1]]),
   TR('C. Trace the words.',['rain  tree  boat'],2)),
  pg('Blends and Vowel Teams Challenge ★★★','Read each question on your own first. A grown-up can help.','Spot spelling mistakes and tricky words.',
   CH('A. True or false? Circle.',[['"stop" starts with a blend.',0],['In "seed", ee says e.',0],['In "sky", y says ee.',1],['"boat" and "coat" rhyme.',0],['"snail" has the oa sound.',1]],TF),
   F('B. Spot the mistake. Write the word correctly.',['I saw a grean frog. → {{green}}','The trane was late. → {{train}}','The goat is in the bote. → {{boat}}','The bebee is happy. → {{baby}}'],2),
   CH('C. Which word does not belong? Circle it.',[['',['rain','paint','feet'],2],['',['coat','road','seen'],2],['',['fly','dry','happy'],2]]),
   F('D. Change one letter to make a new word.',['boat → c{{oat}}','rain → p{{ain}}','feet → m{{eet}}','fly → {{s}}ly'],2),
   CN(['bread'],'Some words do not follow the rule. In <b>bread</b> and <b>head</b>, ea says e as in bed. Learn these as tricky words.','Tricky words')),
  pg('Topic Test: Blends and Vowel Teams (1)','A grown-up reads the instructions and marks the test out of 20.','Check blends and the vowel teams ai, ee, oa.',
   SC(20,10,16),
   FP('1. Look at the picture. Write the blend. (6 marks)',[['crown','{{cr}}own'],['snake','{{sn}}ake'],['grapes','{{gr}}apes'],['alarm-clock','{{cl}}ock'],['spider','{{sp}}ider'],['swan','{{sw}}an']],3),
   SO('2. Sort the words. (6 marks)',['ai','ee','oa'],['tail','week','toast','wait','sleep','road'],[0,1,2,0,1,2]),
   DR('Draw a goat in a boat.',110)),
  pg('Topic Test: Blends and Vowel Teams (2)','Add up your marks from both pages.','Check the two sounds of y and using the words.',
   CH('3. Does y say i or ee? Circle. (4 marks)',[['cry',0],['puppy',1],['my',0],['funny',1]],['i','ee']),
   F('4. Fill in the word. (2 marks)',['A {{bee}} can sting.','I wear a {{coat}} in winter.'],1),
   WR('5. Write a sentence with a word that has ee. (2 marks)',['______________________________________']),
   DR('Draw your sentence.',155),
   HOW),
  pg('Word Mat: Blends and Vowel Teams','Keep this mat on the table. Read the words and say the sounds.','Know common blends, ai, ee, oa and the two sounds of y.',
   CN(['frog','star','alarm-clock'],'<b>bl</b> blue · <b>cl</b> clock · <b>fl</b> flag · <b>pl</b> plug · <b>sl</b> sled<br><b>br</b> bread · <b>cr</b> crown · <b>dr</b> drum · <b>fr</b> frog · <b>gr</b> grapes · <b>tr</b> tree<br><b>sn</b> snake · <b>sp</b> spoon · <b>st</b> star · <b>sw</b> swan','Blends'),
   CN(['snail','honeybee','goat'],'<b>ai</b>: rain · train · snail · paint · tail<br><b>ee</b>: tree · bee · sheep · green · feet<br><b>oa</b>: boat · goat · soap · road · coat','Vowel teams'),
   CN(['sun','baby'],'y says i: sky · fly · my · cry · dry<br>y says ee: baby · happy · puppy · candy · sunny','Two sounds of y'),
   NO('<b>Remember</b>: when two vowels go walking, the first one does the talking. Tricky words: bread · head'),
   BK(['blend','vowel team','ai','ee','oa','long sound']),
   WR('Write three words with a vowel team.',['__________   __________   __________']))]);

 /* ---- Topic 6: Poems about the world ---- */
 mo(16,'My Shadow',
  CN(['sun','person-walking'],'A shadow is made when something blocks the light. In the morning and evening your shadow is long. At midday it is short.','Shadows'),
  CH('B. True or false? Circle.',[['The shadow is like the child from heels to head.',0],['The shadow jumps into bed before the child.',0],['We need light to make a shadow.',0]],TF),
  F('C. Find the rhyming word in the poem.',['me rhymes with {{see}}','head rhymes with {{bed}}'],2));
 mo(17,'What Is Pink?',
  MA('B. Match the colour to the thing in the poem.',['pink','red','blue'],['a rose','a poppy','the sky']),
  CH('C. Circle the word that rhymes.',[['pink',['brink','rose'],0],['red',['bed','blue'],0],['blue',['through','sky'],0]]));
 mo(18,'Write a Colour Poem',
  CN(['leafy-green','snowflake'],'Here is a colour poem:<br><i>What is green? The grass is green,<br>The softest bed I have ever seen.<br>What is white? The snow is white,<br>It falls so softly in the night.</i>','A poem to copy the idea from'),
  CH('B. Circle the word that rhymes.',[['green',['seen','grass'],0],['white',['night','snow'],0],['yellow',['mellow','sun'],0],['red',['bed','rose'],0]]),
  F('C. Write a rhyming word.',['cat → {{hat}}','sun → {{fun}}','tree → {{bee}}','sky → {{fly}}','night → {{light}}','boat → {{coat}}'],3));
 addPages(S,'Poems about the world',[
  pg('Poems Warm-up ★','Start here if poems are new. Read the poem aloud and clap the beat.','Read a short poem and find words that rhyme.',
   CN(['musical-note','speech-balloon'],'A poem often has lines that <b>rhyme</b>. Rhyming words end with the same sound: cat, hat, mat.','Rhyme'),
   PA('The Sun\nThe sun is up, the sky is blue,\nThe birds are singing, "How are you?"\nThe sun goes down, the moon is bright,\nIt is time to say, "Good night!"\n\n(written for Little Takhti)'),
   CH('A. Answer about the poem.',[['What colour is the sky?',['blue','red'],0],['Who is singing?',['the birds','the cats'],0],['What is bright at night?',['the moon','the sun'],0]]),
   F('B. Find the rhyming word.',['blue rhymes with {{you}}','bright rhymes with {{night}}'],2),
   PC('C. Look at the picture. Circle the word that rhymes.',['cat','sun'],[['cat',['hat','dog'],0],['sun',['bun','moon'],0]])),
  pg('Poems Challenge ★★★','Read each question on your own first. A grown-up can help.','Find rhymes, describing words and the beat in a poem.',
   PA('Rain\nPitter patter on the roof,\nRain is falling, here is proof:\nPuddles shining in the street,\nSplashing under muddy feet.\n\n(written for Little Takhti)'),
   CH('A. True or false? Circle.',[['The rain falls on the roof.',0],['The puddles are in the street.',0],['The feet are clean.',1],['"roof" rhymes with "proof".',0]],TF),
   F('B. Find the rhyming pairs.',['street rhymes with {{feet}}','roof rhymes with {{proof}}'],2),
   F('C. Finish the lines so they rhyme.',['The cat sat on a {{mat}},','She wore a funny {{hat}}.'],1),
   WR('D. Write a line about the wind.',['______________________________________'])),
  pg('Topic Test: Poems (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a poem and answering questions.',
   SC(20,10,16),
   PA('Snow\nWhite snow, soft snow,\nFalling from the sky,\nOn the hills and on the trees,\nSnowflakes floating by.\n\n(written for Little Takhti)'),
   CH('1. Answer about the poem. (4 marks)',[['What colour is the snow?',['white','grey'],0],['Where does it fall from?',['the sky','the trees'],0],['Is the snow hard or soft?',['soft','hard'],0],['Which word rhymes with sky?',['by','trees'],0]]),
   F('2. Write a rhyming word. (6 marks)',['bed → {{red}}','pink → {{drink}}','blue → {{shoe}}','light → {{kite}}','fun → {{run}}','tree → {{see}}'],3),
   DR('Draw the snowy hills.',100)),
  pg('Topic Test: Poems (2)','Add up your marks from both pages.','Check rhyming pairs and writing a poem line.',
   CH('3. Do the words rhyme? Circle yes or no. (4 marks)',[['pink and drink',0],['red and blue',1],['sky and fly',0],['sun and moon',1]],YN),
   MA('4. Match the colour to the thing. (4 marks)',['yellow','green','white','red'],['a banana','grass','milk','a tomato']),
   WR('5. Finish the poem line. (2 marks)',['What is yellow? ______________________']),
   DR('Draw your line.',90),
   HOW),
  pg('Word Mat: Poems','Keep this mat on the table. Use it when you read or write a poem.','Know poem words, rhyming families and colour words.',
   CN(['open-book','musical-notes'],'A <b>poem</b> is written in <b>lines</b>. Some lines <b>rhyme</b>. A poem has a <b>beat</b> we can clap. The <b>poet</b> is the person who wrote it.','Poem words'),
   CN(['cat','sun','star'],'-at: cat · hat · mat · bat<br>-un: sun · fun · run · bun<br>-ar: star · car · jar · far<br>-ight: night · light · bright · kite (sounds the same)<br>-ee: tree · bee · see · me','Rhyming families'),
   CN(['rose','leafy-green','snowflake'],'pink rose · red poppy · blue sky · green grass · white snow · yellow sun · orange orange','Colour words'),
   NO('<b>Poems we read</b>: My Shadow (Robert Louis Stevenson) · What Is Pink? (Christina Rossetti)<br><b>Read a poem well</b>: read slowly, clap the beat, make your voice go up and down.'),
   BK(['poem','line','rhyme','beat','poet','verse']))]);

 /* ---- Topic 7: Reading for meaning ---- */
 mo(19,"Eid at Nani's House",
  CH('B. True or false? Circle.',[['Zara wore a new red kurta.',1],['Nani made sheer khurma.',0],['The cousins played football.',1]],TF),
  F('C. Find a word in the passage that means:',['money given to children at Eid → {{Eidi}}','an open space in a house → {{courtyard}}','people in your family who are your age, like an aunt\'s children → {{cousins}}'],1));
 mo(20,'Fact or Opinion?',
  CN(['check-mark-button','thinking-face'],'A <b>fact</b> can be checked. It is true for everyone: <i>A cat has four legs.</i><br>An <b>opinion</b> is what someone thinks or feels: <i>Cats are the best pets.</i> Words like best, nicest and fun often show an opinion.','Fact or opinion'),
  CH('B. More sentences. Fact or opinion? Circle.',[['Karachi is next to the sea.',0],['Mangoes are the tastiest fruit.',1],['A spider has eight legs.',0],['Rainy days are lovely.',1]],FO),
  WR('C. Write one fact and one opinion about your school.',['Fact: ______________________________','Opinion: ______________________________']));
 mo(21,'What Happens Next?',
  PA('Ayan put his ice cream on the bench. He ran to see a puppy. The sun was very hot. When he came back, he saw a pink puddle on the bench.'),
  CH('B. What happened to the ice cream?',[['',['It melted.','It grew bigger.','It flew away.'],0]]));
 addPages(S,'Reading for meaning',[
  pg('Reading Warm-up ★','Start here if reading questions are new. Read the story with a grown-up first.','Read a short story and find answers in it.',
   CN(['magnifying-glass-tilted-left','open-book'],'Read the question. Look back in the story to find the answer. Underline it.','Find the answer'),
   PA('The Red Ball\nSami has a red ball. He kicks it in the garden. The ball goes over the wall! His friend Ali throws it back. "Thank you!" says Sami.'),
   CH('A. Answer about the story.',[['What colour is the ball?',['red','blue'],0],['Where does Sami kick it?',['in the garden','in the kitchen'],0],['Who throws it back?',['Ali','Sami'],0]]),
   F('B. Fill in from the story.',['Sami has a {{red}} ball.','The ball goes over the {{wall}}.','Sami says, "{{Thank you}}!"'],1),
   DR('C. Draw the ball going over the wall.',110)),
  pg('Reading Challenge ★★★','Read the story on your own. Answer in full sentences.','Answer why questions, find facts and opinions and predict.',
   PA('The School Garden\nClass 1 has a small garden behind the school. Every Monday, the children water the plants. In winter they planted carrots and peas. Hiba thinks the peas look like tiny green beads. One morning, the children saw that birds had eaten some peas. Miss Rubina had an idea. "Let us make a scarecrow," she said.'),
   F('A. Answer in full sentences.',['When do the children water the plants? {{They water the plants every Monday.}}','What did they plant in winter? {{They planted carrots and peas.}}','What ate some peas? {{Birds ate some peas.}}'],1),
   CH('B. Fact or opinion? Circle.',[['The garden is behind the school.',0],['Peas look like tiny green beads.',1],['They planted carrots.',0]],FO),
   WR('C. Why do you think Miss Rubina wants a scarecrow?',['______________________________________']),
   WR('D. What will happen next?',['______________________________________'])),
  pg('Topic Test: Reading (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a passage and answering questions.',
   SC(20,10,16),
   PA('The Rainy Day\nOn Saturday it rained all day. Omar could not go out to play. He was bored. His sister Maha had an idea. They built a tent with sheets and chairs in the living room. Ammi gave them hot pakoras. Omar said, "This is the best rainy day!"'),
   F('1. Answer in full sentences. (6 marks)',['When did it rain? {{It rained on Saturday.}}','What did they build? {{They built a tent.}}','What did Ammi give them? {{Ammi gave them hot pakoras.}}'],1),
   CH('2. True or false? Circle. (4 marks)',[['Omar went out to play.',1],['Maha had an idea.',0],['The tent was in the garden.',1],['Omar was happy at the end.',0]],TF),
   DR('Draw the tent in the living room.',90)),
  pg('Topic Test: Reading (2)','Add up your marks from both pages.','Check facts, opinions and predictions.',
   CH('3. Fact or opinion? Circle. (4 marks)',[['A week has seven days.',0],['Pakoras are yummy.',1],['Rain is water.',0],['Saturday is the best day.',1]],FO),
   CH('4. What will happen next? Circle. (4 marks)',[['Dark clouds fill the sky.',['It may rain.','It will be sunny.'],0],['Ali forgets to close the gate.',['The goat may get out.','The goat will read a book.'],0],['The kettle is on the stove.',['The water will get hot.','The water will freeze.'],0],['It is very late at night.',['We will go to bed.','We will go to school.'],0]]),
   WR('5. Write one opinion about rainy days. (2 marks)',['______________________________________']),
   HOW),
  pg('Word Mat: Reading for Meaning','Keep this mat on the table when you read.','Know question words and how to answer, facts and opinions, and predicting.',
   CN(['red-question-mark','magnifying-glass-tilted-left'],'<b>Who?</b> a person · <b>What?</b> a thing · <b>Where?</b> a place · <b>When?</b> a time · <b>Why?</b> a reason · <b>How?</b> the way','Question words'),
   CN(['writing-hand'],'Use the question words in your answer.<br>Where does Nani live? → <b>Nani lives</b> in Lahore.','Answer in a full sentence'),
   CN(['check-mark-button','thinking-face'],'<b>Fact</b>: true for everyone, it can be checked. &nbsp; <b>Opinion</b>: what someone thinks. Clue words: best · nicest · fun · lovely · yummy','Fact or opinion'),
   CN(['crystal-ball'],'Use clues in the story and what you know. Dark clouds → it may rain. Say: I think ___ because ___.','Predict'),
   BK(['passage','question','answer','fact','opinion','predict','clue']),
   WR('Write one fact about your home.',['______________________________________']))]);

 /* ---- Topic 8: My day and speech bubbles ---- */
 mo(22,'Order Words',
  CY('B. How a seed grows. Write First, Then, Next or Finally.',[['seedling','{{First}}, plant a seed.'],['droplet','{{Then}}, water it.'],['potted-plant','{{Next}}, it grows leaves.'],['sunflower','{{Finally}}, a flower opens.']]),
  F('C. Put the steps in order. Write 1, 2, 3 and 4.',['{{3}} Put on your shoes.','{{1}} Wake up.','{{4}} Go to school.','{{2}} Brush your teeth.'],2),
  WR('D. Write the steps for washing your hands.',['First, ______________________________.','Finally, ______________________________.']));
 mo(23,'My Morning',
  CY('A. A morning. Fill in the words.',[['alarm-clock','I {{wake}} up.'],['toothbrush','I {{brush}} my teeth.'],['bowl-with-spoon','I eat {{breakfast}}.'],['bus','I go to {{school}}.']]),
  CH('B. Morning or night? Circle.',[['I eat breakfast.',0],['I put on my pyjamas.',1],['The sun comes up.',0],['I go to bed.',1]],['morning','night']));
 mo(24,'Speech Bubbles',
  CN(['speech-balloon','speaking-head'],'A <b>speech bubble</b> shows the words someone says. In a story we can use speech marks: Ali said, <b>"</b>Hello!<b>"</b>','Speech bubbles'),
  F('B. More people. What do they say?',['A friend shares a sweet. You say, "{{Thank you!}}"','You meet your teacher in the morning. You say, "{{Good morning!}}"','A friend is sad. You say, "{{Are you okay?}}"','It is your friend\'s birthday. You say, "{{Happy birthday!}}"'],1),
  CH('C. Which words are said? Circle.',[['Sana said, "I like kites."',['I like kites.','Sana said'],0],['"Come here!" called Abbu.',['called Abbu','Come here!'],1]]),
  DR('D. Draw two friends meeting. Write what they say in speech bubbles.',110));
 addPages(S,'My day and speech bubbles',[
  pg('My Day Warm-up ★','Start here if order words are new. Act out the steps first.','Use first, then and next, and write what people say.',
   CN(['sunrise','sunset'],'Order words tell us what comes first and what comes after: <b>First · Then · Next · Finally</b>','Order words'),
   CY('A. Getting ready. Fill in the words.',[['shower','First, I {{wash}}.'],['t-shirt','Then, I get {{dressed}}.'],['bread','Next, I eat {{breakfast}}.']]),
   CH('B. What do you say? Circle.',[['You get a gift.',['Thank you!','Go away!'],0],['You bump into someone.',['Sorry!','Yummy!'],0],['You go to bed.',['Good night!','Good morning!'],0]]),
   TR('C. Trace.',['First  Then','Next  Finally'],1)),
  pg('My Day Challenge ★★★','Read each question on your own first. A grown-up can help.','Order a recount and use speech marks correctly.',
   F('A. Put the sentences in order. Write 1 to 5.',['{{4}} Next, we ate lunch at the zoo.','{{1}} On Sunday, we went to the zoo.','{{5}} Finally, we went home tired and happy.','{{2}} First, we saw the lions.','{{3}} Then, we fed the ducks.'],1),
   CH('B. True or false? Circle.',[['"Finally" goes at the end.',0],['"First" goes in the middle.',1],['Speech marks go around the words someone says.',0]],TF),
   F('C. Write the spoken words.',['Hira said, "{{Look at the rainbow!}}" (She saw a rainbow.)','Dada said, "{{Be careful!}}" (He saw the road was busy.)'],1),
   WR('D. Write about your Sunday. Use three order words.',['______________________________________','______________________________________','______________________________________'])),
  pg('Topic Test: My Day (1)','A grown-up reads the instructions and marks the test out of 20.','Check order words and writing steps.',
   SC(20,10,16),
   BK(['First','Then','Next','Finally']),
   F('1. Making a sandwich. Write the order words. (4 marks)',['{{First}}, take two slices of bread.','{{Then}}, spread some butter.','{{Next}}, add cheese.','{{Finally}}, put the bread on top.'],1),
   F('2. Put the steps in order. Write 1 to 4. (4 marks)',['{{2}} Fill the bottle with water.','{{4}} Drink the water.','{{1}} Get a bottle.','{{3}} Put the lid on.'],2),
   WR('3. Write two things you do after school. Use order words. (2 marks)',['First, ______________________________.','Then, ______________________________.']),
   DR('Draw what you do after school.',90)),
  pg('Topic Test: My Day (2)','Add up your marks from both pages.','Check what people say in speech bubbles.',
   F('4. What do they say? (4 marks)',['You get a present. "{{Thank you!}}"','You step on a foot. "{{Sorry!}}"','You meet a friend. "{{Hello!}}"','A guest leaves. "{{Goodbye!}}"'],1),
   CH('5. Circle the words that are said. (4 marks)',[['Ammi said, "Lunch is ready."',['Lunch is ready.','Ammi said'],0],['"I can swim," said Ali.',['said Ali','I can swim,'],1],['Sara asked, "Where is my bag?"',['Where is my bag?','Sara asked'],0],['"Run!" shouted Bilal.',['shouted Bilal','Run!'],1]]),
   WR('6. Write what your teacher says in the morning. (2 marks)',['My teacher says, "______________________________"']),
   DR('Draw your teacher with a speech bubble.',90),
   HOW),
  pg('Word Mat: My Day and Speech Bubbles','Keep this mat on the table. Use these words when you write about your day.','Know order words, time words and how to show speech.',
   CN(['sunrise','sun','sunset'],'<b>First · Then · Next · After that · Finally</b><br>Put a comma after the order word: First, I wake up.','Order words'),
   CN(['alarm-clock','calendar'],'morning · afternoon · evening · night · today · yesterday · on Sunday','Time words'),
   CN(['toothbrush','bowl-with-spoon','backpack'],'wake up · brush my teeth · wash · get dressed · eat breakfast · go to school · do homework · go to bed','My day'),
   CN(['speech-balloon','speaking-head'],'A speech bubble holds the words someone says. In a sentence: Ali said, "Hello!"<br>Kind words: Please · Thank you · Sorry · Excuse me · Good morning','Speech'),
   BK(['first','then','next','finally','said','asked']))]);
});

/* D31: Grade 1 English topics 9 to 12 (Synonyms and compound words; Writing a letter; What is happening? (is + -ing); Alphabetical order).
   Same method as D29 and D30. Names used are general names, not from class worksheets. */
DEPTH.push(({addPages})=>{const S='g1-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const AIA=['am','is','are'], IA=['is','are'];

 /* ---- Topic 9: Synonyms and compound words ---- */
 mo(25,'Same Meaning',
  CH('B. Circle the word that means the same.',[['small',['tiny','tall'],0],['angry',['kind','cross'],1],['begin',['start','stop'],0],['shut',['open','close'],1]]),
  BK(['scared','tired','gift','chilly']),
  F('C. Write a synonym from the box for the word in brackets.',['The cat was (afraid) {{scared}} of the dog.','After the race I was (sleepy) {{tired}}.','Nani gave me a (present) {{gift}}.','The wind is (cold) {{chilly}} today.'],1));
 mo(26,'Compound Words',
  FP('B. Look at the picture. Join the two words.',[['snowman','snow + man = {{snowman}}'],['butterfly','butter + fly = {{butterfly}}'],['sunglasses','sun + glasses = {{sunglasses}}'],['watermelon','water + melon = {{watermelon}}']],2),
  MA('C. Match the two parts to make a compound word.',['pan','star','foot','cup','rain'],['cake','fish','print','board','coat']),
  CH('D. Is it a compound word? Circle yes or no.',[['bedroom',0],['table',1],['sunshine',0],['garden',1]],YN));
 mo(27,'Better Words',
  CH('B. Choose a better word. Circle.',[['a good boy',['helpful','muddy'],0],['a good cake',['sharp','tasty'],1],['a big elephant',['wet','huge'],1],['a big house',['enormous','sleepy'],0],['a good book',['exciting','hungry'],0]]),
  BK(['shouted','whispered','asked','laughed']),
  F('C. Use a better word for "said".',['"Where is my bag?" {{asked}} Hira.','"Fire!" {{shouted}} the man.','"Shh, the baby is asleep," {{whispered}} Ammi.','"That is so funny!" {{laughed}} Zain.'],1),
  WR('D. Make the sentence better. Change the word nice.',['The flower is nice. → The flower is ______________.','We had a nice day. → We had a ______________ day.']));
 addPages(S,'Synonyms and compound words',[
  pg('Synonyms and Compound Words Warm-up ★','Start here if these words are new. Say the words aloud with a grown-up.','Match words that mean the same and join two words into one.',
   CN(['thumbs-up','smiling-face'],'Synonyms mean the same: <b>big</b> and <b>large</b>, <b>happy</b> and <b>glad</b>.','Same meaning'),
   MA('A. Match the words that mean the same.',['big','glad','small','fast'],['large','happy','little','quick']),
   CN(['sunflower'],'Two small words join to make one <b>compound word</b>: sun + flower = sunflower.','Compound words'),
   FP('B. Look at the picture. Join the two words.',[['rainbow','rain + bow = {{rainbow}}'],['snowman','snow + man = {{snowman}}'],['soccer-ball','foot + ball = {{football}}'],['butterfly','butter + fly = {{butterfly}}']],2),
   TR('C. Trace.',['sunflower  rainbow'],2)),
  pg('Synonyms and Compound Words Challenge ★★★','Read each question on your own first. A grown-up can help.','Spot synonyms, odd ones out and build compound words.',
   CH('A. True or false? Circle.',[['"tiny" and "small" are synonyms.',0],['"hot" and "cold" are synonyms.',1],['"bedroom" is a compound word.',0],['"happy" is a compound word.',1],['"shout" and "yell" mean the same.',0]],TF),
   CH('B. Which word does not belong? Circle it.',[['',['big','huge','tiny'],2],['',['quick','slow','fast'],1],['',['glad','happy','sad'],2]]),
   BK(['coat','print','room','set']),
   F('C. Use a word from the box to make a compound word.',['sun{{set}}','rain{{coat}}','foot{{print}}','bed{{room}}'],2),
   WR('D. Write a sentence with a synonym for "happy".',['______________________________________'])),
  pg('Topic Test: Synonyms and Compound Words (1)','A grown-up reads the instructions and marks the test out of 20.','Check synonyms and compound words.',
   SC(20,10,16),
   MA('1. Match the synonyms. (5 marks)',['big','shut','begin','cold','sad'],['large','close','start','chilly','unhappy']),
   FP('2. Look at the picture. Write the compound word. (6 marks)',[['lady-beetle','lady + bird = {{ladybird}}'],['fireworks','fire + works = {{fireworks}}'],['snowflake','snow + flake = {{snowflake}}'],['newspaper','news + paper = {{newspaper}}'],['toothbrush','tooth + brush = {{toothbrush}}'],['bathtub','bath + tub = {{bathtub}}']],2),
   CH('3. Circle the better word. (2 marks)',[['a nice cake',['tasty','loud'],0],['a big whale',['thin','huge'],1]])),
  pg('Topic Test: Synonyms and Compound Words (2)','Add up your marks from both pages.','Check using better words in sentences.',
   CH('4. Is it a compound word? Circle yes or no. (4 marks)',[['classroom',0],['pencil',1],['sunshine',0],['window',1]],YN),
   F('5. Write a synonym. (2 marks)',['quick → {{fast}}','little → {{small}}'],2),
   WR('6. Write a sentence with a compound word. (1 mark)',['______________________________________']),
   DR('Draw your sentence.',190),
   HOW),
  pg('Word Mat: Synonyms and Compound Words','Keep this mat on the table. Use it when you write.','Know common synonyms, compound words and better words.',
   CN(['thumbs-up','smiling-face'],'big · large · huge<br>small · little · tiny<br>happy · glad · cheerful<br>sad · unhappy<br>fast · quick<br>said · shouted · whispered · asked','Synonyms'),
   CN(['sunflower','rainbow','snowman'],'sunflower · rainbow · snowman · football · bedroom · classroom · toothbrush · butterfly · sunglasses · watermelon · ladybird · notebook','Compound words'),
   CN(['sparkles'],'Instead of <b>nice</b>: lovely · kind · tasty · sunny<br>Instead of <b>good</b>: great · helpful · exciting<br>Instead of <b>big</b>: huge · enormous · tall','Better words'),
   NO('<b>Remember</b>: a synonym means the same. A compound word is two words joined together with no space.'),
   BK(['synonym','compound word','same meaning','join','better word']),
   WR('Write two synonyms for "big".',['__________   __________']))]);

 /* ---- Topic 10: Writing a letter ---- */
 mo(28,'Parts of a Letter',
  PA('House 12, Garden Town, Lahore\n5 December 2026\n\nDear Nani,\nThank you for the storybook. I read it every night. My favourite part is when the little fox finds his way home. Please come and visit us soon.\n\nLove from,\nSara'),
  CH('B. Answer about the letter.',[['Who wrote the letter?',['Sara','Nani'],0],['Who is it for?',['Ammi','Nani'],1],['What is the greeting?',['Dear Nani,','Love from,'],0],['What did Nani send?',['a toy','a storybook'],1]]),
  NO('<b>Parts</b>: address and date · greeting · message · ending and name'));
 mo(29,'Fill the Letter',
  NO('Put a comma after the greeting (Dear Dadi<b>,</b>) and after the ending (Love from<b>,</b>).'),
  BK(['party','cake','games','Thank','friend']),
  F('B. Fill in this thank you letter.',['Dear Hamza,','{{Thank}} you for inviting me to your birthday {{party}}.','The chocolate {{cake}} was yummy.','I liked the {{games}} best.','Your {{friend}},','Omar'],1),
  CH('C. Is the comma in the right place? Circle yes or no.',[['Dear Nani,',0],['Dear, Nani',1],['Love from,',0],['Your, friend',1]],YN));
 mo(30,'My Letter',
  CN(['memo','post-office'],'Plan before you write. Who is it for? Why are you writing? What will you tell them? Then write the name and address on the envelope and post it.','Plan your letter'),
  WR('B. Plan your next letter.',['Who is my letter for? ______________________','Why am I writing? ______________________','Two things I will say: ______________________']),
  NO('<b>Check your letter</b>: ☐ the date &nbsp; ☐ Dear ______, &nbsp; ☐ capital letters and full stops &nbsp; ☐ an ending &nbsp; ☐ my name'),
  DR('C. Draw the envelope. Write the name and address on it.',95));
 addPages(S,'Writing a letter',[
  pg('Writing a Letter Warm-up ★','Start here if letters are new. Read the letter with a grown-up.','Read a short letter and fill in the greeting and ending.',
   CN(['envelope','writing-hand'],'We write a letter to share news, say thank you or invite someone. Start with <b>Dear</b> and end with <b>Love from</b> or <b>Your friend</b>.','Letters'),
   PA('Dear Dada,\nThank you for the kite. It is red and blue. I fly it in the park.\nLove from,\nZain'),
   CH('A. Answer about the letter.',[['Who is the letter to?',['Dada','Zain'],0],['What did Dada give?',['a ball','a kite'],1],['Where does Zain fly it?',['in the park','at school'],0]]),
   BK(['Dear','Love']),
   F('B. Fill in.',['{{Dear}} Nani,','I miss you.','{{Love}} from, Hira'],1)),
  pg('Writing a Letter Challenge ★★★','Read each question on your own first. A grown-up can help.','Fix a letter and write an invitation.',
   PA('dear ali\nthank you for the book. i like the pictures.\nyour friend\nomar'),
   F('A. This letter has no capital letters or commas. Write it correctly.',['{{Dear Ali,}}','{{Thank you for the book. I like the pictures.}}','{{Your friend,}}','{{Omar}}'],1),
   CH('B. True or false? Circle.',[['The greeting goes at the end.',1],['We put a comma after Dear Nani.',0],['The date goes at the top.',0],['We write our name at the end.',0]],TF),
   WR('C. Write an invitation to your birthday party. Say when and where.',['Dear ______________,','______________________________________','From ______________'])),
  pg('Topic Test: Writing a Letter (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a letter and finding its parts.',
   SC(20,10,16),
   PA('12 Canal Road, Faisalabad\n10 December 2026\n\nDear Phuppo,\nWe had a sports day at school. I ran in the sack race and came second! Abbu clapped very loudly. I wish you were there.\n\nLove from,\nBilal'),
   CH('1. Answer about the letter. (4 marks)',[['Who wrote the letter?',['Bilal','Phuppo'],0],['What race did Bilal run?',['the spoon race','the sack race'],1],['Where did he come?',['second','first'],0],['Who clapped loudly?',['Ammi','Abbu'],1]]),
   F('2. Find the parts of the letter. (4 marks)',['The date: {{10 December 2026}}','The greeting: {{Dear Phuppo,}}','The ending: {{Love from,}}','The name: {{Bilal}}'],1)),
  pg('Topic Test: Writing a Letter (2)','Add up your marks from both pages.','Check the order of a letter, commas and writing a letter.',
   F('3. Put the parts in order. Write 1 to 4. (4 marks)',['{{3}} I hope you can come.','{{1}} Dear Sana,','{{4}} Your friend, Hira','{{2}} Please come to my party on Sunday.'],1),
   CH('4. Is the comma in the right place? Circle yes or no. (4 marks)',[['Dear Ahmed,',0],['Love, from',1],['Your friend,',0],['Dear, Mamu',1]],YN),
   WR('5. Write a short letter to say thank you. (4 marks)',['Dear ______________,','______________________________________','______________________________________','From ______________']),
   HOW),
  pg('Word Mat: Writing a Letter','Keep this mat on the table when you write a letter.','Know the parts of a letter, greetings, endings and why we write.',
   CN(['envelope','writing-hand'],'<b>1</b> address and date (top) · <b>2</b> greeting: Dear Nani, · <b>3</b> message · <b>4</b> ending: Love from, · <b>5</b> your name','Parts of a letter'),
   CN(['red-heart','handshake'],'Family: Love from, · With love,<br>Friends: Your friend, · See you soon,<br>Teacher: From, · Thank you,','Endings'),
   CN(['wrapped-gift','party-popper','newspaper'],'say <b>thank you</b> · <b>invite</b> someone · share <b>news</b> · say <b>sorry</b> · ask how someone is','Why we write letters'),
   NO('<b>Remember</b>: a comma after the greeting and the ending · capital letters for names and places · full stops in the message'),
   BK(['letter','address','date','greeting','message','ending','envelope']),
   WR('Write a greeting for a letter to your friend.',['______________________']))]);

 /* ---- Topic 11: What is happening? (is + -ing) ---- */
 mo(31,'Is it Happening Now?',
  CN(['person-running','mantelpiece-clock'],'Happening <b>now</b>: am, is or are + <b>-ing</b>. The boy <b>is reading</b>.','Happening now'),
  FP('B. Look at the picture. What is happening?',[['person-running','He is {{running}}.'],['sleeping-face','She is {{sleeping}}.'],['writing-hand','I am {{writing}}.'],['cook','He is {{cooking}}.']],2),
  CH('C. Is it happening now? Circle yes or no.',[['The cat is drinking milk.',0],['The cat drank milk.',1]],YN));
 mo(32,'Is or Are?',
  CN(['cat','paw-prints'],'One person or thing → <b>is</b>: The cat is sleeping.<br>More than one → <b>are</b>: The cats are sleeping.','Is or are?'),
  CH('B. More sentences. Circle is or are.',[['The ducks ___ swimming.',1],['Dadi ___ knitting.',0],['My friends ___ laughing.',1],['The sun ___ shining.',0],['The boys ___ running.',1]],IA),
  F('C. Write is or are.',['The girls {{are}} skipping.','The phone {{is}} ringing.','Ali and Zain {{are}} playing cricket.','The baby {{is}} crying.'],2));
 mo(33,'Add -ing',
  FP('B. Look at the picture. Add -ing.',[['open-book','read → {{reading}}'],['microphone','sing → {{singing}}'],['cup-with-straw','drink → {{drinking}}'],['soccer-ball','kick → {{kicking}}'],['broom','sweep → {{sweeping}}'],['paintbrush','paint → {{painting}}']],3),
  CH('C. Circle the word that is spelt correctly.',[['',['playing','playeing'],0],['',['eatting','eating'],1],['',['reading','readding'],0],['',['jumpping','jumping'],1]]),
  WR('D. Write two -ing words for things you do at school.',['______________   ______________']));
 mo(34,'Am, Is or Are?',
  CN(['raised-hand','busts-in-silhouette'],'<b>I</b> → am &nbsp; · &nbsp; <b>he, she, it</b> or one name → is &nbsp; · &nbsp; <b>we, you, they</b> or two names → are','Am, is or are'),
  CH('B. Circle am, is or are.',[['They ___ dancing.',2],['I ___ drawing a cat.',0],['He ___ riding a bike.',1],['It ___ snowing.',1]],AIA),
  F('C. Change the sentence. Use the new word.',['I am singing. → She {{is}} singing.','He is eating. → They {{are}} eating.','We are running. → I {{am}} running.'],1));
 mo(35,'What Are They Doing?',
  FP('B. More pictures. What are they doing?',[['person-walking','The man is {{walking}}.'],['crying-face','The baby is {{crying}}.'],['clapping-hands','We are {{clapping}}.'],['waving-hand','He is {{waving}}.'],['artist','She is {{painting}}.'],['open-book','I am {{reading}}.']],3),
  PC('C. Look at the picture. Circle the right sentence.',['dog','bird','frog'],[['',['The dog is barking.','The dog is flying.'],0],['',['The bird is swimming.','The bird is singing.'],1],['',['The frog is jumping.','The frog is reading.'],0]]));
 mo(36,'Drop the e',
  FP('B. Look at the picture. Drop the e and add -ing.',[['bicycle','ride → {{riding}}'],['birthday-cake','bake → {{baking}}'],['smiling-face','smile → {{smiling}}'],['ice-skate','skate → {{skating}}'],['camera','take → {{taking}}'],['handshake','shake → {{shaking}}']],3),
  F('C. Finish the sentence. Use the -ing word.',['(come) My cousins are {{coming}} today.','(hide) The cat is {{hiding}} under the bed.','(make) Ammi is {{making}} tea.','(dance) The girls are {{dancing}}.'],1),
  CH('D. Circle the right spelling.',[['',['rideing','riding'],1],['',['making','makeing'],0]]));
 mo(37,'Double It',
  FP('B. Look at the picture. Double the last letter and add -ing.',[['scissors','cut → {{cutting}}'],['clapping-hands','clap → {{clapping}}'],['stop-sign','stop → {{stopping}}'],['trophy','win → {{winning}}'],['hugging-face','hug → {{hugging}}'],['pick','dig → {{digging}}']],3),
  SO('C. Sort the words. Do you double the last letter?',['double it','just add -ing'],['sit','read','get','play','put','sing'],[0,1,0,1,0,1]),
  F('D. Finish the sentence.',['(swim) The fish are {{swimming}}.'],1));
 mo(38,'Picture Story',
  CH('B. True or false? Circle.',[['Dadi is knitting a blue scarf.',1],['Abbu is washing the car.',0],['Ammi is making parathas.',0],['The cat is playing.',1]],TF),
  WR('C. Write about your family on a Sunday. Use is + -ing.',['______________ is ______________.','______________ is ______________.']),
  DR('D. Draw your family on a Sunday.',110));
 mo(39,'Fix It',
  CN(['check-mark-button','cross-mark'],'Do not forget the helper word! She running ✗ → She <b>is</b> running ✓. Use <b>is</b> for one and <b>are</b> for more than one.','Check it'),
  F('B. Fix the mistake. Write the sentence correctly.',['He is sing. → {{He is singing.}}','We is playing. → {{We are playing.}}','The cats is sleeping. → {{The cats are sleeping.}}','I are reading. → {{I am reading.}}'],1),
  CH('C. Circle the sentence that is correct.',[['',['The girls are dancing.','The girls is dancing.'],0],['',['I am makeing tea.','I am making tea.'],1],['',['It is raining.','It are raining.'],0]]));
 mo(40,'My Family Now',
  CN(['house','busts-in-silhouette'],'Look around your home right now. What is each person doing? Write <b>is</b> or <b>are</b> + an <b>-ing</b> word.','Right now'),
  WR('B. Write about your friends at playtime.',['My friend ______________ is ______________.','My friends are ______________.','We are ______________.']),
  DR('C. Draw your family right now. Label what each person is doing.',130));
 addPages(S,'What is happening? (is + -ing)',[
  pg('Happening Now Warm-up ★','Start here if is + -ing is new. Act out each word first.','Say what is happening now with is, are and -ing.',
   CN(['person-running'],'<b>is</b> + an <b>-ing</b> word tells what is happening now: He <b>is running</b>.','Happening now'),
   FP('A. Look at the picture. Write the -ing word.',[['person-walking','He is {{walking}}.'],['sleeping-face','She is {{sleeping}}.'],['bird','The bird is {{flying}}.'],['fish','The fish is {{swimming}}.']],2),
   CH('B. Circle is or are.',[['The cat ___ eating.',0],['The boys ___ playing.',1],['Ammi ___ cooking.',0],['The ducks ___ swimming.',1]],IA),
   TR('C. Trace.',['is jumping','are singing'],1)),
  pg('Happening Now Challenge ★★★','Read each question on your own first. A grown-up can help.','Spot mistakes and sort -ing spellings.',
   CH('A. True or false? Circle.',[['"I is reading" is correct.',1],['run + ing = running',0],['make + ing = makeing',1],['We use are for more than one.',0],['"The birds are singing" is correct.',0]],TF),
   F('B. Spot the mistake. Write the sentence correctly.',['They is jumping. → {{They are jumping.}}','He is swiming. → {{He is swimming.}}','I am rideing. → {{I am riding.}}'],1),
   SO('C. Sort the -ing words.',['just add -ing','drop the e','double the letter'],['reading','smiling','sitting','eating','baking','hopping'],[0,1,2,0,1,2]),
   WR('D. Write three sentences about a busy park. Use is and are.',['______________________________________','______________________________________','______________________________________'])),
  pg('Topic Test: Happening Now (1)','A grown-up reads the instructions and marks the test out of 20.','Check is + -ing with pictures and am, is or are.',
   SC(20,10,16),
   FP('1. Look at the picture. What is happening? (6 marks)',[['person-running','He is {{running}}.'],['cook','She is {{cooking}}.'],['crying-face','The baby is {{crying}}.'],['clapping-hands','We are {{clapping}}.'],['writing-hand','I am {{writing}}.'],['waving-hand','He is {{waving}}.']],3),
   CH('2. Circle am, is or are. (4 marks)',[['I ___ drawing.',0],['They ___ singing.',2],['She ___ reading.',1],['We ___ dancing.',2]],AIA),
   DR('Draw someone who is jumping.',90)),
  pg('Topic Test: Happening Now (2)','Add up your marks from both pages.','Check -ing spellings and writing sentences.',
   F('3. Add -ing. (6 marks)',['play → {{playing}}','ride → {{riding}}','swim → {{swimming}}','eat → {{eating}}','bake → {{baking}}','sit → {{sitting}}'],3),
   CH('4. Circle the correct sentence. (2 marks)',[['',['She is singing.','She singing.'],0],['',['The dogs is barking.','The dogs are barking.'],1]]),
   WR('5. Write what you are doing now. (2 marks)',['I am ______________________________.']),
   DR('Draw yourself doing it.',195),
   HOW),
  pg('Word Mat: Happening Now','Keep this mat on the table. Use it when you write about now.','Know am, is, are + -ing and the three -ing spelling rules.',
   CN(['person-running','mantelpiece-clock'],'am / is / are + verb + <b>-ing</b> = happening now<br>I <b>am</b> reading. · She <b>is</b> reading. · They <b>are</b> reading.','Happening now'),
   CN(['raised-hand','busts-in-silhouette'],'I → am · he, she, it → is · we, you, they → are','Am, is or are'),
   CN(['writing-hand'],'Just add -ing: read → reading · play → playing · eat → eating<br>Drop the e: make → making · ride → riding · smile → smiling<br>Double the last letter: run → running · sit → sitting · swim → swimming','Spelling -ing'),
   CN(['open-book','soccer-ball','microphone'],'walking · talking · jumping · singing · cooking · sleeping · writing · dancing · clapping · shopping','-ing words'),
   BK(['am','is','are','-ing','now','verb']),
   WR('Write three -ing words of your own.',['______________   ______________   ______________']))]);

 /* ---- Topic 12: Alphabetical order ---- */
 mo(41,'The Alphabet',
  TR('B. Trace the alphabet.',['a b c d e f g h i j k l m','n o p q r s t u v w x y z'],1),
  F('C. Write the capital letter.',['a → {{A}}','g → {{G}}','m → {{M}}','r → {{R}}','b → {{B}}','q → {{Q}}'],3),
  NO('<b>Vowels</b>: a e i o u &nbsp; The other 21 letters are <b>consonants</b>.'));
 mo(42,'Letter Detective',
  F('B. More clues.',['The letter after d is {{e}}.','The letter before t is {{s}}.','The letter between p and r is {{q}}.','The second letter is {{b}}.','The letter after y is {{z}}.','The letter before b is {{a}}.'],2),
  CH('C. Which letter comes first in the alphabet? Circle.',[['',['k','f'],1],['',['b','w'],0],['',['t','r'],1],['',['h','m'],0]]));
 mo(43,'Before, After, Between',
  CN(['input-latin-letters','left-arrow','right-arrow'],'<b>Before</b> means just in front: _ c → b. <b>After</b> means the next letter: c _ → d. <b>Between</b> means in the middle: b _ d → c.','Before, after, between'),
  F('B. Write the letter before.',['_ d → {{c}}','_ k → {{j}}','_ o → {{n}}','_ u → {{t}}','_ h → {{g}}','_ z → {{y}}'],2),
  F('C. Write the letter after.',['f _ → {{g}}','l _ → {{m}}','s _ → {{t}}','w _ → {{x}}','a _ → {{b}}','p _ → {{q}}'],2),
  F('D. Write the letter between.',['a _ c → {{b}}','h _ j → {{i}}','m _ o → {{n}}','t _ v → {{u}}'],2));
 mo(44,'Jumbled Letters',
  F('B. Put the letters in ABC order.',['h g i → {{g h i}}','k j l → {{j k l}}','q p r → {{p q r}}','w u v → {{u v w}}','c e d → {{c d e}}','b d a c → {{a b c d}}'],2),
  CH('C. Are these letters in ABC order? Circle yes or no.',[['a b c',0],['d f e',1],['l m n',0],['s r t',1]],YN),
  F('D. Write the next three letters.',['a b c → {{d e f}}','m n o → {{p q r}}','t u v → {{w x y}}'],1));
 mo(45,'First Letters',
  CN(['abc','magnifying-glass-tilted-left'],'To put words in ABC order, look at the <b>first letter</b> of each word. The word whose first letter comes first in the alphabet goes first: <b>a</b>nt, <b>b</b>ee, <b>c</b>at.','Look at the first letter'),
  CH('B. Circle the word that comes first in ABC order.',[['',['mango','grapes'],1],['',['kite','lamp'],0],['',['van','bus'],1],['',['ink','jug'],0]]),
  F('C. Write the first letter of each word.',['parrot → {{p}}','tiger → {{t}}','umbrella → {{u}}','window → {{w}}'],2));
 mo(46,'Order the Words',
  F('Set C',['sun {{2}}','rat {{1}}','tap {{3}}']),
  F('Set D',['pen {{2}}','nut {{1}}','van {{4}}','rug {{3}}']),
  F('E. Write these words in ABC order.',['hen, cat, owl, fox → {{cat, fox, hen, owl}}'],1));
 mo(47,'Flower Shop',
  CN(['red-apple','banana','mango'],'Shops, libraries and dictionaries put things in ABC order so we can find them fast.','Why ABC order?'),
  BK(['mango','apple','plum','banana','kiwi']),
  F('B. Fruit shop. Put the fruit in ABC order.',['1st: {{apple}}','2nd: {{banana}}','3rd: {{kiwi}}','4th: {{mango}}','5th: {{plum}}']),
  F('C. Toy shop. Number the toys 1 to 4 in ABC order.',['teddy {{3}}','ball {{1}}','kite {{2}}','yo-yo {{4}}'],2));
 mo(48,'Class List',
  CN(['clipboard','busts-in-silhouette'],'A teacher keeps the class list in ABC order. Names always start with a capital letter.','Class lists'),
  NO('More names: Usman, Farah, Danish, Kiran, Imran'),
  F('B. Write the names in ABC order.',['1. {{Danish}}','2. {{Farah}}','3. {{Imran}}','4. {{Kiran}}','5. {{Usman}}']),
  WR('C. Write four friends\' names in ABC order.',['1. ______________   2. ______________','3. ______________   4. ______________']));
 mo(49,'Missing Letters',
  F('B. Fill in the missing letters.',['a b {{c}} d {{e}} f','g {{h}} i j {{k}}','l m {{n}} o {{p}}','q {{r}} s {{t}} u','v w {{x}} y {{z}}'],1),
  F('C. Capital letters. Fill in the missing letters.',['A {{B}} C {{D}} E','F G {{H}} I {{J}}','K {{L}} M N {{O}}','P Q {{R}} S {{T}}','U {{V}} W {{X}} Y Z'],1),
  CH('D. Which letter is missing? Circle.',[['j k _ m',['l','n'],0],['r _ t',['u','s'],1],['_ b c',['a','d'],0]]));
 mo(50,'My ABC Words',
  WR('B. Keep going.',['m: ________  n: ________  o: ________','p: ________  q: ________  r: ________','s: ________  t: ________  u: ________','v: ________  w: ________  x: ________','y: ________  z: ________']),
  FP('C. Look at the picture. Write the first letter.',[['red-apple','{{a}}pple'],['umbrella-with-rain-drops','{{u}}mbrella'],['kite','{{k}}ite'],['owl','{{o}}wl'],['violin','{{v}}iolin'],['jeans','{{j}}eans']],3));
 addPages(S,'Alphabetical order',[
  pg('ABC Order Warm-up ★','Start here if ABC order is new. Sing the alphabet song first.','Find missing letters and put two words in ABC order.',
   CN(['abc'],'The alphabet goes a b c d e ... x y z. Sing the ABC song to help you remember the order.','The alphabet'),
   F('A. Fill in the missing letter.',['a {{b}} c','d e {{f}}','{{g}} h i','l {{m}} n','r s {{t}}','x {{y}} z'],3),
   CH('B. Which word comes first in ABC order? Circle.',[['',['ant','bat'],0],['',['egg','dog'],1],['',['cat','fan'],0],['',['sun','moon'],1]]),
   TR('C. Trace.',['a b c d e f g'],2),
   F('D. Write the letter that comes next.',['a → {{b}}','c → {{d}}','p → {{q}}'],3)),
  pg('ABC Order Challenge ★★★','Read each question on your own first. A grown-up can help.','Order words that start with the same letter and spot mistakes.',
   CH('A. True or false? Circle.',[['There are 26 letters in the alphabet.',0],['m comes after n.',1],['"apple" comes before "ant" in ABC order.',1],['The last letter is z.',0],['"cat" comes before "dog".',0]],TF),
   CN(['magnifying-glass-tilted-left'],'If two words start with the same letter, look at the <b>second letter</b>: b<b>a</b>t comes before b<b>e</b>d because a comes before e.','Same first letter'),
   F('B. Same first letter. Number the words 1 to 3.',['bed {{2}}','bat {{1}}','bus {{3}}','sun {{3}}','sad {{1}}','sit {{2}}'],3),
   F('C. Spot the mistake. Write the list in ABC order.',['dog, cat, egg → {{cat, dog, egg}}','pen, map, owl → {{map, owl, pen}}'],1),
   WR('D. Write the names of three animals in ABC order.',['______________   ______________   ______________'])),
  pg('Topic Test: ABC Order (1)','A grown-up reads the instructions and marks the test out of 20.','Check the alphabet, letters before and after, and first letters.',
   SC(20,10,16),
   F('1. Fill in the missing letters. (6 marks)',['a b {{c}} d','h {{i}} j k','{{o}} p q','s t {{u}}','v {{w}} x','{{l}} m n'],3),
   F('2. Write the letter before and after. (4 marks)',['_ e _ → {{d}} e {{f}}','_ r _ → {{q}} r {{s}}'],1),
   CH('3. Circle the word that comes first in ABC order. (4 marks)',[['',['tiger','lion'],1],['',['hat','kite'],0],['',['rose','pink'],1],['',['drum','fan'],0]]),
   DR('Draw something that starts with the letter a.',130)),
  pg('Topic Test: ABC Order (2)','Add up your marks from both pages.','Check putting words in ABC order.',
   NO('<b>Tip</b>: look at the first letter of each word. If two words start with the same letter, look at the second letter.'),
   F('4. Number the words 1 to 4 in ABC order. (4 marks)',['jam {{2}}','fig {{1}}','pea {{4}}','nut {{3}}'],2),
   F('5. Write the words in ABC order. (2 marks)',['cow, ant, bee → {{ant, bee, cow}}','sun, moon, kite → {{kite, moon, sun}}'],1),
   DR('Draw the three animals from question 5 in ABC order.',200),
   WR('Bonus (no marks): write your name and a friend\'s name in ABC order.',['______________   ______________']),
   HOW),
  pg('Word Mat: ABC Order','Keep this mat on the table. Use it to put words in order.','Know the alphabet and how to put words in ABC order.',
   CN(['input-latin-letters'],'a b c d e f g h i j k l m<br>n o p q r s t u v w x y z<br>A B C D E F G H I J K L M<br>N O P Q R S T U V W X Y Z','The alphabet'),
   CN(['abc','magnifying-glass-tilted-left'],'1. Look at the first letter of each word.<br>2. Find which comes first in the alphabet.<br>3. Same first letter? Look at the second letter: bat, bed, bus.','How to put words in ABC order'),
   CN(['open-book','books','clipboard'],'dictionaries · class lists · library shelves · word lists · contact lists on a phone','Where we use ABC order'),
   NO('<b>Vowels</b>: a e i o u · <b>Consonants</b>: all the other letters · <b>Before</b>: just in front · <b>After</b>: next · <b>Between</b>: in the middle'),
   BK(['alphabet','letter','first','last','before','after','between','ABC order']),
   WR('Write your name and your best friend\'s name in ABC order.',['______________   ______________']))]);
});

/* D32: Grade 1 English topics 13 to 16 (Capital letters, full stops and question marks; Ending sounds d, m and n; Tanka poems; Writing a story).
   Same method as D29 to D31. Tanka lines are written for the site and their beats were counted by hand. Names are general names. */
DEPTH.push(({addPages})=>{const S='g1-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const PC=(h,img,items)=>({t:'choice',h,img,items});
 const DS=['.','?'], TA=['telling','asking'], YNT=['yes','not yet'];

 /* ---- Topic 13: Capital letters, full stops and question marks ---- */
 mo(51,'Sentence Rules',
  CH('B. Circle the right mark for the end.',[['The dog is brown',0],['Can you hop',1],['Where is Abbu',1],['I have a red kite',0]],DS),
  F('C. Write the sentence correctly.',['the bus is late → {{The bus is late.}}','is it hot today → {{Is it hot today?}}'],1),
  NO('<b>Remember</b>: a capital letter at the start · spaces between words · a full stop or a question mark at the end'));
 mo(52,'Capital Starts',
  CN(['input-latin-letters'],'The first word of every sentence starts with a capital letter: <b>T</b>he cat sat. Small t, capital <b>T</b>.','Capital starts'),
  F('B. Write the capital letter.',['a → {{A}}','t → {{T}}','m → {{M}}','w → {{W}}','s → {{S}}','i → {{I}}'],3),
  CH('C. Does the sentence start with a capital letter? Circle yes or no.',[['The kite is high.',0],['my ball is red.',1],['we like rice.',1],['Birds can sing.',0]],YN),
  F('D. Write each sentence with a capital letter at the start.',['the milk is cold. → {{The milk is cold.}}','it is a sunny day. → {{It is a sunny day.}}'],1));
 mo(53,'Full Stop or Question Mark?',
  CN(['red-question-mark'],'A <b>telling</b> sentence tells us something and ends with a full stop (.). An <b>asking</b> sentence asks something and ends with a question mark (?).','Full stop or question mark'),
  F('B. Write . or ? at the end.',['Is the shop open{{?}}','The cat is asleep{{.}}','What time is it{{?}}','We have a new car{{.}}','Can you see the moon{{?}}','I like apples{{.}}'],2),
  WR('C. Write one asking sentence about a cat.',['______________________________________']));
 mo(54,'Names Need Capitals',
  CN(['busts-in-silhouette','house'],'Names of people, places, days and months start with a capital letter: <b>A</b>li lives in <b>K</b>arachi. School starts on <b>M</b>onday.','Names need capitals'),
  F('B. More names. Write them with a capital letter.',['karachi → {{Karachi}}','friday → {{Friday}}','omar → {{Omar}}','june → {{June}}','quetta → {{Quetta}}','hamza → {{Hamza}}'],3),
  CH('C. Is the name written correctly? Circle yes or no.',[['Islamabad',0],['sunday',1],['Bilal',0],['peshawar',1]],YN),
  F('D. Fix the names. Write the sentence again.',['my friend sana lives in multan. → {{My friend Sana lives in Multan.}}'],1));
 mo(55,'I Is Always Big',
  CN(['raised-hand'],'When we talk about ourselves we write <b>I</b>. It is always a capital letter, even in the middle of a sentence.','Capital I'),
  CH('B. Is I written correctly? Circle yes or no.',[['Can I have a pen?',0],['Today i went to school.',1],['Zain and I play cricket.',0],['i like mangoes.',1]],YN),
  F('C. Fix the sentence. Write it again.',['i am six. → {{I am six.}}','may i go out? → {{May I go out?}}'],1),
  WR('D. Write two sentences about you. Start with I.',['______________________________________','______________________________________']));
 mo(56,'Asking Sentences',
  CN(['red-question-mark','thinking-face'],'Questions often start with <b>What, Where, Who, When, Why</b> or <b>How</b>. They end with a question mark.','Question words'),
  CH('B. Circle the best question word.',[['___ is the sun hot?',['Why','Who'],0],['___ is in the box?',['When','What'],1],['___ do you live?',['Where','Who'],0],['___ many legs does a spider have?',['Where','How'],1]]),
  WR('C. Write a question to ask your teacher.',['______________________________________?']));
 mo(57,'About the Rabbit',
  CN(['rabbit','carrot'],'A rabbit has soft fur, long ears and a short fluffy tail. It eats grass and carrots. Wild rabbits live in burrows under the ground.','Rabbits'),
  CH('B. True or false? Circle.',[['A rabbit has long ears.',0],['A wild rabbit lives in a nest in a tree.',1],['A rabbit eats grass.',0],['A rabbit has a long tail.',1]],TF),
  F('C. Write each sentence correctly.',['the rabbit eats grass → {{The rabbit eats grass.}}','can a rabbit hop → {{Can a rabbit hop?}}','my rabbit is called snowy → {{My rabbit is called Snowy.}}'],1),
  WR('D. Write a question to ask about rabbits.',['______________________________________']));
 mo(58,'Fix the Sentences',
  NO('<b>Check</b>: ☐ a capital letter at the start &nbsp; ☐ capitals for names and I &nbsp; ☐ . or ? at the end'),
  CH('B. Circle the correct sentence.',[['',['where is ammi?','Where is Ammi?'],1],['',['I like to paint.','i like to paint'],0],['',['hira has a cat.','Hira has a cat.'],1],['',['Can you swim?','Can you swim.'],0]]),
  F('C. Each sentence has two mistakes. Write it correctly.',['the bird can fly → {{The bird can fly.}}','is ali at home. → {{Is Ali at home?}}','we went to lahore → {{We went to Lahore.}}','i have a pet fish → {{I have a pet fish.}}'],1));
 mo(59,'Telling or Asking?',
  CN(['speech-balloon','red-question-mark'],'Telling: The bus is here. Asking: Is the bus here? Move the words around to change a telling sentence into an asking sentence.','Telling or asking'),
  F('B. Change the telling sentence into an asking sentence.',['The cat is black. → {{Is the cat black?}}','It is cold. → {{Is it cold?}}','You can run. → {{Can you run?}}'],1),
  CH('C. More sentences. Circle telling or asking.',[['Where do you live?',1],['I live in Lahore.',0],['How old is Nana?',1],['Nana is seventy.',0]],TA));
 mo(60,'Write Your Own',
  CN(['writing-hand'],'Telling: I have a red bag. Asking: Do you have a pen? Use a capital letter at the start and . or ? at the end.','Examples'),
  BK(['What','Where','Can','Do','Is']),
  WR('B. Write two more questions. Start each one with a word from the box.',['______________________________________?','______________________________________?']),
  NO('<b>Check your sentences</b>: ☐ capital letter &nbsp; ☐ . or ? &nbsp; ☐ capital I and names &nbsp; ☐ spaces between words'),
  DR('C. Draw a picture for one of your sentences.',120));
 addPages(S,'Capital letters, full stops and question marks',[
  pg('Capitals and Full Stops Warm-up ★','Start here if sentence rules are new. Read each sentence aloud with a grown-up.','Spot capital letters, full stops and question marks.',
   CN(['writing-hand'],'Start with a <b>capital letter</b>. End with a <b>full stop</b> (.) or a <b>question mark</b> (?).','Sentence rules'),
   F('A. Write the capital letter.',['c → {{C}}','d → {{D}}','h → {{H}}','b → {{B}}','r → {{R}}','p → {{P}}'],3),
   CH('B. Circle the right mark.',[['I can hop',0],['Can you hop',1],['The sky is blue',0],['Is the sky blue',1]],DS),
   TR('C. Trace.',['The cat is big.','Is the cat big?'],1),
   F('D. Write I.',['{{I}} can jump.','Can {{I}} go?'],2)),
  pg('Capitals and Full Stops Challenge ★★★','Read each question on your own first. A grown-up can help.','Find every mistake and write correct sentences.',
   CH('A. True or false? Circle.',[['Every sentence starts with a capital letter.',0],['A question ends with a full stop.',1],['We write I as a small letter.',1],['Names of cities need a capital letter.',0],['"Where is my hat?" is an asking sentence.',0]],TF),
   PA('my friend omar lives in quetta. he has a dog called max. do you have a pet'),
   F('B. Write the passage correctly. There are 7 mistakes.',['{{My friend Omar lives in Quetta.}}','{{He has a dog called Max.}}','{{Do you have a pet?}}'],1),
   WR('C. Answer the question "Do you have a pet?" in a full sentence.',['______________________________________']),
   WR('D. Write two questions you would ask a new friend.',['______________________________________?','______________________________________?'])),
  pg('Topic Test: Capitals and Full Stops (1)','A grown-up reads the instructions and marks the test out of 20.','Check full stops, question marks and capitals for names.',
   SC(20,10,16),
   CH('1. Circle . or ? (4 marks)',[['What is your name',1],['My name is Sara',0],['Where is the park',1],['The park is big',0]],DS),
   F('2. Write the names with a capital letter. (4 marks)',['ahmed → {{Ahmed}}','lahore → {{Lahore}}','tuesday → {{Tuesday}}','pakistan → {{Pakistan}}'],2),
   CH('3. Circle telling or asking. (2 marks)',[['Can a fish swim?',1],['A fish can swim.',0]],TA),
   DR('Draw a fish swimming.',100)),
  pg('Topic Test: Capitals and Full Stops (2)','Add up your marks from both pages.','Check writing correct sentences and questions.',
   F('4. Write each sentence correctly. (2 marks each, 6 marks)',['the sun is hot → {{The sun is hot.}}','is it time for lunch → {{Is it time for lunch?}}','i live in karachi → {{I live in Karachi.}}'],1),
   BK(['Who','Where','What']),
   F('5. Write a question word. (3 marks)',['{{Where}} is my shoe?','{{Who}} is at the door?','{{What}} is in the bag?'],1),
   WR('6. Write one asking sentence of your own. (1 mark)',['______________________________________']),
   DR('Draw your sentence.',150),
   HOW),
  pg('Word Mat: Capitals and Full Stops','Keep this mat on the table. Use it every time you write.','Know the sentence rules, when to use capitals and asking words.',
   CN(['writing-hand'],'1. Start with a capital letter.<br>2. Leave spaces between words.<br>3. End a telling sentence with a full stop (.).<br>4. End an asking sentence with a question mark (?).','Sentence rules'),
   CN(['busts-in-silhouette','house','calendar'],'people: Ali, Sara, Nani · places: Lahore, Pakistan · days: Monday, Friday · months: June, December · and always <b>I</b>','Capital letters for'),
   CN(['red-question-mark','thinking-face'],'What? · Where? · Who? · When? · Why? · How? · Can? · Is? · Do?','Asking words'),
   NO('Telling: The bus is red<b>.</b> &nbsp; Asking: Is the bus red<b>?</b>'),
   BK(['capital letter','full stop','question mark','telling','asking','name','sentence']),
   WR('Write one telling and one asking sentence.',['______________________________________','______________________________________']))]);

 /* ---- Topic 14: Ending sounds d, m and n ---- */
 mo(61,'Listen to the End',
  FP('B. Look at the picture. Write the last letter.',[['bed','be{{d}}'],['drum','dru{{m}}'],['sun','su{{n}}'],['bread','brea{{d}}'],['pen','pe{{n}}'],['broom','broo{{m}}']],3),
  CH('C. Which sound do you hear at the end? Circle.',[['hand',['d','n'],0],['ham',['n','m'],1],['bin',['m','n'],1],['lid',['d','m'],0]]),
  NO('Say the word slowly. Stretch the last sound: be-<b>d</b>, dru-<b>m</b>, su-<b>n</b>.'));
 mo(62,'Ends With d',
  FP('B. Look at the picture. Finish the d word.',[['bed','b e {{d}}'],['bird','b i r {{d}}'],['bread','b r e a {{d}}'],['hand-with-fingers-splayed','h a n {{d}}']],2),
  CH('C. Does the word end in d? Circle yes or no.',[['lid',0],['cup',1],['road',0],['pig',1]],YN));
 mo(63,'Ends With m',
  FP('B. Look at the picture. Finish the m word.',[['drum','d r u {{m}}'],['broom','b r o o {{m}}'],['gem-stone','g e {{m}}'],['soft-ice-cream','ice c r e a {{m}}']],2),
  CH('C. Does the word end in m? Circle yes or no.',[['ham',0],['hat',1],['swim',0],['bed',1]],YN));
 mo(64,'Ends With n',
  FP('B. Look at the picture. Finish the n word.',[['pen','p e {{n}}'],['spoon','s p o o {{n}}'],['crescent-moon','m o o {{n}}'],['chicken','h e {{n}}']],2),
  CH('C. Does the word end in n? Circle yes or no.',[['fan',0],['fat',1],['ten',0],['tap',1]],YN));
 mo(65,'m or n?',
  NO('<b>Tip</b>: for <b>m</b> your lips close: mmm. For <b>n</b> your lips stay open and your tongue goes up: nnn.'),
  FP('B. Look at the picture. Write m or n.',[['drum','dru{{m}}'],['sun','su{{n}}'],['spoon','spoo{{n}}'],['broom','broo{{m}}']],2),
  F('C. Write m or n to finish the word.',['ja{{m}} on toast','a te{{n}} rupee note','swi{{m}} in the sea','the gree{{n}} grass'],2));
 mo(66,'d or m?',
  FP('B. Look at the picture. Write d or m.',[['bed','be{{d}}'],['drum','dru{{m}}'],['bird','bir{{d}}'],['broom','broo{{m}}']],2),
  F('C. Write d or m to finish the word.',['The roa{{d}} is long.','My ar{{m}} is strong.','Close the li{{d}}.','We sat in the roo{{m}}.'],2),
  CH('D. Make a word. Circle d or m.',[['I ha_ a cat.',['d','m'],0],['Give it to hi_.',['d','m'],1]]));
 mo(67,'Sort the Words',
  SO('B. Sort more words.',['ends in d','ends in m','ends in n'],['kid','room','pin','sad','arm','tin','road','swim','green'],[0,1,2,0,1,2,0,1,2]),
  FP('C. Look at the picture. Write the word.',[['hand-with-fingers-splayed','han{{d}}'],['sun','su{{n}}'],['broom','broo{{m}}'],['bird','bir{{d}}']],2),
  WR('D. Write one more word for each box.',['d: ____________   m: ____________   n: ____________']));
 mo(68,'Change the End',
  CN(['repeat-button'],'Change the last letter and you get a new word: pa<b>d</b> → pa<b>n</b>, hi<b>d</b> → hi<b>m</b>, ra<b>m</b> → ra<b>n</b>.','Change the end'),
  F('B. Change the last letter. Make a new word.',['ma_ (ends in d): {{mad}}','ma_ (ends in n): {{man}}','ha_ (ends in m): {{ham}}','ha_ (ends in d): {{had}}','pa_ (ends in d): {{pad}}','pa_ (ends in n): {{pan}}'],2),
  CH('C. Is it a real word? Circle yes or no.',[['gum',0],['gud',1],['red',0],['rem',1],['fan',0],['fam',1]],YN));
 mo(69,'Picture Words',
  FP('B. More pictures. Write the whole word.',[['drum','{{drum}}'],['bed','{{bed}}'],['pen','{{pen}}'],['bird','{{bird}}'],['broom','{{broom}}'],['spoon','{{spoon}}']],3),
  PC('C. Look at the picture. Circle the right word.',['sun','drum','bed'],[['',['sun','sum'],0],['',['drun','drum'],1],['',['bed','ben'],0]]),
  WR('D. Write a sentence with two words from this page.',['______________________________________']));
 mo(70,'Write Your Own',
  CN(['speech-balloon'],'d words: bed, red, mud, sad, hand<br>m words: jam, drum, arm, swim, room<br>n words: sun, pen, hen, ten, fan','Ideas'),
  WR('B. Write a silly sentence with a d word, an m word and an n word.',['______________________________________']),
  DR('C. Draw your silly sentence.',70),
  CH('D. Circle the word that ends in m.',[['',['jam','jet'],0],['',['sun','swim'],1],['',['arm','ant'],0]]));
 addPages(S,'Ending sounds d, m and n',[
  pg('Ending Sounds Warm-up ★','Start here if ending sounds are new. Say each word slowly with a grown-up.','Hear and write d, m and n at the end of words.',
   CN(['speech-balloon'],'Listen for the <b>last</b> sound in a word: be<b>d</b> · dru<b>m</b> · su<b>n</b>','Ending sounds'),
   FP('A. Look at the picture. Write the last letter.',[['bed','be{{d}}'],['sun','su{{n}}'],['drum','dru{{m}}'],['pen','pe{{n}}']],2),
   CH('B. Which sound is at the end? Circle.',[['mud',['d','n'],0],['jam',['d','m'],1],['ten',['m','n'],1],['red',['d','m'],0]]),
   BK(['bed','sun','jam']),
   F('C. Fill in.',['The {{sun}} is hot.','I sleep in my {{bed}}.','I like {{jam}}.'],1)),
  pg('Ending Sounds Challenge ★★★','Read each question on your own first. A grown-up can help.','Spot ending sounds, odd ones out and solve riddles.',
   CH('A. True or false? Circle.',[['"drum" ends in m.',0],['"moon" ends in m.',1],['"bread" ends in d.',0],['"swim" ends in n.',1],['"green" ends in n.',0]],TF),
   CH('B. Which word does not belong? Circle it.',[['',['bed','mud','sun'],2],['',['jam','arm','pen'],2],['',['ten','fan','kid'],2]]),
   F('C. Riddles. Write a word that ends in d, m or n.',['You sleep in it. {{bed}}','You bang it. {{drum}}','It shines in the day. {{sun}}','You write with it. {{pen}}','It is the colour of a tomato. {{red}}','You spread it on bread. {{jam}}'],2),
   WR('D. Write a sentence with three words that end in d, m or n.',['______________________________________'])),
  pg('Topic Test: Ending Sounds (1)','A grown-up reads the instructions and marks the test out of 20.','Check hearing and writing ending sounds.',
   SC(20,10,16),
   FP('1. Look at the picture. Write the last letter. (6 marks)',[['bed','be{{d}}'],['drum','dru{{m}}'],['sun','su{{n}}'],['bird','bir{{d}}'],['broom','broo{{m}}'],['spoon','spoo{{n}}']],3),
   CH('2. Circle the ending sound. (4 marks)',[['ham',0],['fan',1],['gum',0],['run',1]],['m','n']),
   DR('Draw something that ends in n.',110)),
  pg('Topic Test: Ending Sounds (2)','Add up your marks from both pages.','Check sorting and spelling d, m and n words.',
   SO('3. Sort the words. (6 marks)',['ends in d','ends in m','ends in n'],['red','swim','hen','mud','arm','bun'],[0,1,2,0,1,2]),
   BK(['bed','jam','ten']),
   F('4. Fill in the word. (3 marks)',['I have {{ten}} toes.','Go to {{bed}} at night.','{{Jam}} is sweet.'],1),
   WR('5. Write a word that ends in m. (1 mark)',['______________']),
   DR('Draw your m word.',150),
   HOW),
  pg('Word Mat: Ending Sounds d, m and n','Keep this mat on the table. Use it when you spell.','Know words that end in d, m and n.',
   CN(['bed','bird','bread'],'bed · red · mud · sad · dad · kid · lid · hand · bird · bread · road','Ends in d'),
   CN(['drum','broom'],'jam · drum · arm · gum · swim · ham · room · broom · cream','Ends in m'),
   CN(['sun','pen','spoon'],'sun · pen · hen · ten · fan · bun · pan · van · moon · spoon · green','Ends in n'),
   NO('<b>m or n?</b> For m your lips close: mmm. For n your lips stay open: nnn.'),
   BK(['beginning sound','ending sound','last letter','listen','stretch']),
   CH('Circle the ending sound.',[['bread',0],['gum',1],['moon',2]],['d','m','n']),
   WR('Write your own word for each ending.',['d: ____________   m: ____________   n: ____________']))]);

 /* ---- Topic 15: Tanka poems ---- */
 mo(71,'What Is a Tanka?',
  CN(['blossom','fallen-leaf','snowflake'],'Tanka poems describe nature and feelings. They do not need to rhyme. Each line has a set number of beats (syllables).','About tanka'),
  CH('B. True or false? Circle.',[['A tanka has 5 lines.',0],['A tanka must rhyme.',1],['Tanka poems are often about nature.',0],['A tanka is a long story.',1]],TF),
  CH('C. Which is a good topic for a tanka? Circle.',[['',['falling snow','a shopping list'],0],['',['times tables','a summer garden'],1],['',['the full moon','a bus ticket'],0]]));
 mo(72,'Clap the Syllables',
  CN(['clapping-hands'],'Say the word and clap each beat: <b>cat</b> (1) · <b>mon-key</b> (2) · <b>el-e-phant</b> (3)','Clap the beats'),
  FP('B. Look at the picture. Clap and write the number of beats.',[['sun','sun: {{1}}'],['rabbit','rab-bit: {{2}}'],['butterfly','but-ter-fly: {{3}}'],['tulip','tu-lip: {{2}}'],['kite','kite: {{1}}'],['elephant','el-e-phant: {{3}}']],3),
  SO('C. Sort the words by beats.',['1 beat','2 beats','3 beats'],['moon','flower','banana','tree','snowman','umbrella'],[0,1,2,0,1,2]));
 mo(73,'The Tanka Pattern',
  CN(['scroll'],'5 · 7 · 5 · 7 · 7<br>That is 31 beats in all.','The tanka pattern'),
  F('B. Clap each line of this tanka. Write the number of beats.',['The wind blows softly. {{5}}','Green leaves dance up in the trees. {{7}}','Birds sing a sweet song. {{5}}','The sky is blue and shining. {{7}}','I sit on the grass and smile. {{7}}'],1),
  CH('C. Does this line have 5 beats? Circle yes or no.',[['Rain falls on the roof.',0],['The moon is bright.',1],['Cold wind in the night.',0]],YN));
 mo(74,'A Flower Tanka',
  CH('B. True or false? Circle.',[['The petals face the moon.',1],['Bees come to the garden.',0],['The poem has 5 lines.',0],['The flowers are all blue.',1]],TF),
  F('C. Write the four colour words from the poem.',['{{red}}, {{yellow}}, {{pink}} and {{purple}}'],1),
  WR('D. What would you see in a garden? Write two things.',['______________   ______________']));
 mo(75,'A Winter Tanka',
  CH('B. True or false? Circle.',[['The snow is hard and heavy.',1],['The snow makes my hands cold.',0],['The children build a snowman.',0],['The children are sad.',1]],TF),
  F('C. Find a word in the poem.',['not hard: {{soft}}','not hot: {{cold}}','the colour of snow: {{white}}'],1),
  WR('D. What do you like to do in winter?',['______________________________________']));
 mo(76,'Season Words',
  CN(['snowflake','sun','fallen-leaf','blossom'],'Winter: cold, fog, shawls, hot soup<br>Summer: hot sun, mangoes, fans<br>Autumn: falling leaves, cool wind<br>Spring: flowers, blossom, green leaves','Seasons in Pakistan'),
  FP('B. Look at the picture. Write the season.',[['snowman','{{winter}}'],['mango','{{summer}}'],['fallen-leaf','{{autumn}}'],['blossom','{{spring}}']],2),
  WR('C. Which season do you like best? Why?',['______________________________________']));
 mo(77,'Describing Words',
  CN(['sparkles'],'Describing words help us see, hear and feel a poem: <b>soft</b> snow, <b>crunchy</b> leaves, <b>golden</b> sun.','Describing words'),
  CH('B. Circle the describing word that fits best.',[['___ snow',['fluffy','loud'],0],['the ___ sun',['sleepy','golden'],1],['___ rain',['pitter-patter','spicy'],0],['a ___ wind',['sweet','chilly'],1]]),
  WR('C. Write a describing word for each.',['the ______________ moon','______________ flowers','a ______________ river']));
 mo(78,'Finish the Tanka',
  NO('<b>Ideas</b>: puddles on the road · frogs jump and play · the air smells fresh · I splash in my boots'),
  WR('B. Finish this moon tanka.',['The moon shines at night. (5 beats)','Stars twinkle all around it. (7 beats)','________________________ (5 beats)','________________________ (7 beats)','________________________ (7 beats)']),
  CH('C. Which line has 5 beats? Circle.',[['',['Frogs jump in the pond.','Frogs jump.'],0],['',['Wet boots.','I splash in puddles.'],1]]));
 mo(79,'My Tanka',
  CN(['memo','clapping-hands'],'1. Choose a season or a thing in nature.<br>2. List words for what you see, hear and feel.<br>3. Write five lines.<br>4. Clap each line: 5, 7, 5, 7, 7.','How to write a tanka'),
  WR('B. Plan your tanka first.',['I see: ______________________','I hear: ______________________','I feel: ______________________']),
  NO('<b>Check</b>: ☐ 5 lines &nbsp; ☐ 5, 7, 5, 7, 7 beats &nbsp; ☐ describing words &nbsp; ☐ a title'));
 {const p=PAGES[S][79];if(p&&p.title==='Draw Your Poem')p.blocks.forEach(b=>{if(b.t==='draw')b.boxes[0][1]=255});}
 mo(80,'Draw Your Poem',
  NO('Read your tanka aloud to someone at home. Ask them what they can see in their mind.'),
  WR('B. Copy your best line here in your neatest handwriting.',['______________________________________']),
  CH('C. Check your poem. Circle yes or not yet.',[['My poem has 5 lines.',0],['I counted the beats.',0],['I used describing words.',0],['My picture matches my poem.',0]],YNT));
 addPages(S,'Tanka poems',[
  pg('Tanka Warm-up ★','Start here if tanka poems are new. Clap the words with a grown-up.','Clap beats and know the tanka facts.',
   CN(['clapping-hands'],'A tanka has 5 lines. Clap the beats in each word: sun (1), gar-den (2).','Tanka'),
   FP('A. Clap and write the beats.',[['cat','cat: {{1}}'],['rabbit','rab-bit: {{2}}'],['sun','sun: {{1}}'],['butterfly','but-ter-fly: {{3}}']],2),
   F('B. Fill in.',['A tanka has {{5}} lines.','Tanka poems came from {{Japan}}.'],1),
   SO('C. Sort the words.',['1 beat','2 beats'],['rain','snowman','leaf','flower'],[0,1,0,1]),
   TR('D. Trace the tanka pattern.',['5  7  5  7  7'],2)),
  pg('Tanka Challenge ★★★','Read each question on your own first. A grown-up can help.','Count beats, choose lines and write a tanka.',
   CH('A. True or false? Circle.',[['A tanka has 31 beats in all.',0],['Line 2 of a tanka has 5 beats.',1],['"butterfly" has 3 beats.',0],['A tanka has 3 lines.',1]],TF),
   F('B. Count the beats.',['Sunlight on the lake. {{5}}','Ducks glide slowly through the reeds. {{7}}'],1),
   CH('C. Which line fits as line 1 (5 beats)? Circle.',[['',['Snow falls on the hills.','Snow falls.'],0],['',['Leaves.','Red leaves fall and spin.'],1]]),
   WR('D. Write a tanka about the sea or the sky.',['(5) ______________________________','(7) ______________________________','(5) ______________________________','(7) ______________________________','(7) ______________________________'])),
  pg('Topic Test: Tanka Poems (1)','A grown-up reads the instructions and marks the test out of 20.','Check tanka facts and counting beats.',
   SC(20,10,16),
   FP('1. Clap and write the beats. (6 marks)',[['kite','kite: {{1}}'],['tulip','tu-lip: {{2}}'],['elephant','el-e-phant: {{3}}'],['snowman','snow-man: {{2}}'],['banana','ba-na-na: {{3}}'],['fish','fish: {{1}}']],3),
   PA('Sunrise in Lahore.\nBirds wake up and start to sing.\nThe sky turns golden.\nA cool breeze blows through the trees.\nA new day is here at last.'),
   CH('2. Answer about the tanka. (4 marks)',[['Which city is in the poem?',['Lahore','Karachi'],0],['What do the birds do?',['sleep','sing'],1],['What colour does the sky turn?',['golden','grey'],0],['What blows through the trees?',['rain','a breeze'],1]])),
  pg('Topic Test: Tanka Poems (2)','Add up your marks from both pages.','Check reading a tanka, describing words and season words.',
   F('3. Fill in. (4 marks)',['A tanka has {{5}} lines.','It came from {{Japan}}.','Line 1 has {{5}} beats.','Line 5 has {{7}} beats.'],1),
   F('4. Find the describing word in the tanka on page 1. (2 marks)',['the sky turns {{golden}}','a {{cool}} breeze'],1),
   CH('5. Is it a winter word? Circle yes or no. (3 marks)',[['fog',0],['mangoes',1],['shawl',0]],YN),
   WR('6. Write one line about the moon. (1 mark)',['______________________________________']),
   DR('Draw the moon.',100),
   HOW),
  pg('Word Mat: Tanka Poems','Keep this mat on the table when you write a poem.','Know the tanka pattern, season words and describing words.',
   CN(['scroll','clapping-hands'],'5 lines · 5, 7, 5, 7, 7 beats · 31 beats in all · often about nature · no need to rhyme','A tanka'),
   CN(['snowflake','sun','fallen-leaf','blossom'],'Winter: fog, frost, shawl, soft snow<br>Summer: hot sun, mangoes, fans<br>Autumn: crunchy leaves, cool wind<br>Spring: blossom, buds, green grass','Season words'),
   CN(['sparkles'],'soft · bright · golden · gentle · chilly · crunchy · sparkling · fluffy · fresh · sweet','Describing words'),
   NO('<b>Clap it</b>: sun (1) · gar-den (2) · but-ter-fly (3) · wa-ter-mel-on (4)'),
   BK(['tanka','line','beat','syllable','nature','season','describe']),
   WR('Write one 5-beat line about rain.',['______________________________________']))]);

 /* ---- Topic 16: Writing a story ---- */
 mo(81,'Every Story Has Three Parts',
  CY('B. Read the story strip.',[['house','Beginning: Sara and her cat live in a little house.'],['cat','Middle: One day the cat is lost.'],['smiling-face','End: Sara finds the cat in the garden.']]),
  CH('C. Which part of the story is it? Circle.',[['The cat is lost.',1],['Sara finds the cat.',2],['Sara and her cat live in a house.',0]],['beginning','middle','end']));
 mo(82,'Story Starters',
  CN(['open-book','sparkles'],'A good start tells us <b>when</b>: One day · Once upon a time · Last summer · Early one morning · Long ago','Story starters'),
  CH('B. Circle a good way to end a story.',[['',['In the end, everyone was happy.','Once upon a time,'],0],['',['One day,','At last, they went home.'],1],['',['From that day on, they were friends.','First,'],0]]),
  WR('C. Use a story starter. Write the first sentence of a story.',['Once upon a time, ______________________________','Early one morning, ______________________________','Last summer, ______________________________']));
 mo(83,'Who, Where, What',
  CN(['bust-in-silhouette','house','red-question-mark'],'<b>Characters</b>: who is in the story. <b>Setting</b>: where and when it happens. <b>Problem</b>: what goes wrong.','Story words'),
  PA('Last winter, Bilal and his sister went to the hills. They built a big snowman. Then the wind blew its hat away! They ran after it and found it in the snow. They laughed all the way home.'),
  CH('B. Answer about the story.',[['Who went to the hills?',['Bilal and his sister','Bilal and Abbu'],0],['When was it?',['last summer','last winter'],1],['What was the problem?',['the hat blew away','the snowman fell'],0]]));
 mo(84,'Order the Story',
  CN(['input-numbers'],'Stories happen in order. Look for clue words: <b>first, next, then, after that, at last</b>.','Story order'),
  CY('B. Read the picture story in order.',[['seedling','First, I planted a seed.'],['droplet','Next, I watered it every day.'],['sunflower','At last, a tall sunflower grew.']]),
  F('C. Number the sentences 1 to 4.',['At last, the roti was ready to eat. {{4}}','First, Ammi got flour and water. {{1}}','Then she cooked it on the hot tawa. {{3}}','Next, she mixed the dough. {{2}}'],1));
 mo(85,'Joining Words',
  CN(['link'],'Join two ideas with <b>and</b>, <b>but</b>, <b>so</b> or <b>because</b>: I was hungry <b>so</b> I ate a mango.','More joining words'),
  BK(['and','but','so','because']),
  F('B. Join the ideas with a word from the box.',['I ran fast {{but}} I did not win.','It was raining {{so}} we stayed inside.','I like cats {{and}} dogs.','She was sad {{because}} her toy broke.'],1),
  CH('C. Circle the time word that fits.',[['___, put on your socks. Then put on your shoes.',['First','Finally'],0],['We ate lunch. ___, we had a rest.',['First','After that'],1]]));
 mo(86,'Feelings in Stories',
  CN(['smiling-face','crying-face','pensive-face'],'Characters have feelings: happy, sad, scared, cross, excited, proud. Feelings make a story fun to read.','Feelings'),
  BK(['happy','sad','cross','sleepy','proud','scared']),
  FP('B. Look at the face. Write the feeling.',[['smiling-face','{{happy}}'],['crying-face','{{sad}}'],['pouting-face','{{cross}}'],['sleeping-face','{{sleepy}}']],2),
  F('C. Finish the sentence with a feeling word.',['Zain won a prize. He felt {{proud}}.','The thunder was loud. Hira felt {{scared}}.'],1),
  WR('D. Write about a time you felt excited.',['I felt excited when ______________________________']));
 mo(87,'Using the Senses',
  CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'see · hear · smell · taste · touch. Sense words help the reader feel they are in the story.','Five senses'),
  MA('B. Match the sense to the sentence.',['see','hear','smell','taste','touch'],['a bright rainbow','a loud drum','hot pakoras frying','a sour lemon','soft fur']),
  WR('C. At the beach. Write a sentence for two senses.',['I see ______________________________','I hear ______________________________']));
 mo(88,'Plan Your Story',
  CN(['memo'],'A plan helps you remember your ideas. Write words, not long sentences. You can draw too.','Planning'),
  NO('<b>Ideas</b>: a lost puppy · a trip to the zoo · a magic pencil · a rainy day · a surprise party'),
  WR('B. Plan the three parts.',['Beginning (who, where): ______________________','Middle (the problem): ______________________','End (how it is fixed): ______________________']),
  WR('C. Words I will use.',['feeling word: __________  sense word: __________  joining word: __________']),
  DR('D. Draw your main character.',60));
 mo(89,'Write Your Story',
  NO('<b>Remember</b>: a story starter · who and where · a problem · how it ends · joining words · feelings'),
  BK(['One day','First','Then','But','So','At last','In the end']),
  WR('Keep writing your story here.',['____________________________________________','____________________________________________','____________________________________________','____________________________________________','____________________________________________']));
 mo(90,'Check and Draw',
  CH('More checks. Did I...',[['use a feeling word?',0],['use a sense word?',0],['give my story a title?',0]],YNT),
  WR('Ask a grown-up to read your story. Write one thing they liked.',['______________________________________']));
 addPages(S,'Writing a story',[
  pg('Story Warm-up ★','Start here if story writing is new. Tell the story aloud first.','Know the beginning, middle and end of a story.',
   CN(['open-book'],'A story has a <b>beginning</b>, a <b>middle</b> and an <b>end</b>.','Story parts'),
   CY('A. Read the story strip.',[['nest-with-eggs','First, there was an egg in the nest.'],['hatching-chick','Then the egg cracked open.'],['bird','At last, the baby bird learned to fly.']]),
   CH('B. Which part is it? Circle.',[['The baby bird learned to fly.',2],['There was an egg in the nest.',0],['The egg cracked open.',1]],['beginning','middle','end']),
   BK(['First','Then','At last']),
   F('C. Fill in.',['{{First}}, I woke up.','{{Then}} I had breakfast.','{{At last}}, I went to school.'],1)),
  pg('Story Challenge ★★★','Read each question on your own first. A grown-up can help.','Find story parts and write a new ending.',
   PA('One sunny day, Omar took his new red ball to the park. He kicked it high into the air. Oh no! It landed in the pond. A kind old man used a long stick to pull it out. Omar said thank you and went home smiling.'),
   CH('A. Answer about the story.',[['Who is the main character?',['Omar','the old man'],0],['What was the problem?',['the ball fell in the pond','Omar was hungry'],0],['How was it fixed?',['a duck pushed it','a man used a stick'],1],['How did Omar feel at the end?',['happy','scared'],0]]),
   F('B. Find in the story.',['the story starter: {{One sunny day}}','the setting: the {{park}}','a colour word: {{red}}'],1),
   WR('C. Write a new ending. What if the ball floated away?',['______________________________________','______________________________________'])),
  pg('Topic Test: Writing a Story (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a story and finding its parts.',
   SC(20,10,16),
   PA('Early one morning, Sana and her brother went to the zoo. They saw a tall giraffe and a big elephant. Then Sana dropped her ice cream! Her brother shared his with her. At last, they went home tired but happy.'),
   CH('1. Answer about the story. (4 marks)',[['Where did they go?',['the zoo','the beach'],0],['Which animal was tall?',['the elephant','the giraffe'],1],['What was the problem?',['Sana dropped her ice cream','the zoo was closed'],0],['How did they feel at the end?',['cross','tired but happy'],1]]),
   F('2. Find in the story. (4 marks)',['starter: {{Early one morning}}','characters: {{Sana}} and her brother','setting: the {{zoo}}','ending words: {{At last}}'],2),
   CH('3. Circle the feeling. (2 marks)',[['Sana dropped her ice cream.',1],['Her brother shared his ice cream.',0]],['happy','sad'])),
  pg('Topic Test: Writing a Story (2)','Add up your marks from both pages.','Check story order, joining words and writing a beginning.',
   F('4. Number the sentences 1 to 4. (4 marks)',['Then it started to rain. {{2}}','We ran home and got wet. {{3}}','One day we went for a picnic. {{1}}','At last we had hot tea by the fire. {{4}}'],1),
   BK(['and','but','because']),
   F('5. Fill in a joining word. (3 marks)',['I like rice {{and}} daal.','I was tired {{but}} I kept walking.','He smiled {{because}} he won.'],1),
   WR('6. Write a beginning for a story about a lost kitten. (3 marks)',['______________________________________','______________________________________']),
   DR('Draw the kitten.',120),
   HOW),
  pg('Word Mat: Writing a Story','Keep this mat on the table when you write a story.','Know story parts, story words, feelings and senses.',
   CN(['open-book'],'<b>Beginning</b>: who and where · <b>Middle</b>: the problem · <b>End</b>: how it is fixed','Story parts'),
   CN(['sparkles'],'Starters: Once upon a time · One day · Early one morning · Last summer<br>Middle: Then · Next · Suddenly · Oh no!<br>Endings: At last · In the end · From that day on','Story words'),
   CN(['smiling-face','crying-face','pouting-face'],'happy · sad · scared · cross · excited · proud · surprised · tired','Feeling words'),
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'I see · I hear · I smell · I taste · I feel','Senses'),
   BK(['character','setting','problem','beginning','middle','end','title']),
   WR('Write a story starter of your own.',['______________________________________']))]);
});

/* D49: Grade 1 Urdu topics 1 to 4 (حروف اور جوڑ توڑ، دو حرفی الفاظ، تین اور چار حرفی الفاظ، اعراب: زبر، زیر، پیش).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],ZZP=['زبر','زیر','پیش'],DTC=['دو','تین','چار'];
 const NAMES=(h,imgs,items)=>({t:'choice',h,img:imgs,items:items.map(([o,a])=>['',o,a])});

 /* ---- Topic 1: حروف اور جوڑ توڑ ---- */
 mo(1,'حروفِ تہجی',
  BX('پہلے اور بعد والا حرف لکھیں۔',['{{ب}}|پ|{{ت}}','{{خ}}|د|{{ڈ}}','{{ع}}|غ|{{ف}}','{{م}}|ن|{{و}}']),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['camel','{{ا}}ونٹ'],['butterfly','{{ت}}تلی'],['goat','{{ب}}کری'],['key','{{چ}}ابی'],['horse','{{گ}}ھوڑا'],['chair','{{ک}}رسی']],3));
 mo(2,'حروف جوڑیں',
  FP('تصویر دیکھیں۔ حروف جوڑ کر لفظ لکھیں۔',[['cat','ب + ل + ی = {{بلی}}'],['dog','ک + ت + ا = {{کتا}}'],['kite','پ + ت + ن + گ = {{پتنگ}}'],['crescent-moon','چ + ا + ن + د = {{چاند}}'],['camel','ا + و + ن + ٹ = {{اونٹ}}'],['fish','م + چ + ھ + ل + ی = {{مچھلی}}']],3),
  CH('کون سا جوڑ صحیح ہے؟',[['ک + ر + س + ی',['کرسی','کسری'],0],['ت + ت + ل + ی',['تلتی','تتلی'],1],['گ + ا + ج + ر',['گاجر','جاگر'],0],['ا + ن + ڈ + ا',['ڈانا','انڈا'],1]]));
 mo(3,'لفظ توڑیں',
  FP('تصویر دیکھیں۔ لفظ توڑ کر حروف لکھیں۔',[['lion','شیر = {{ش + ی + ر}}'],['books','کتاب = {{ک + ت + ا + ب}}'],['house','گھر = {{گ + ھ + ر}}'],['sun','سورج = {{س + و + ر + ج}}'],['banana','کیلا = {{ک + ی + ل + ا}}'],['grapes','انگور = {{ا + ن + گ + و + ر}}']],2),
  F('رہ جانے والا حرف لکھیں۔',['چاند = چ + ا + {{ن}} + د','تتلی = ت + {{ت}} + ل + ی','کھڑکی = ک + ھ + {{ڑ}} + ک + ی','ٹماٹر = ٹ + م + {{ا}} + ٹ + ر'],2,1),
  NO('<b>یاد رکھیں</b><br>حروف جڑیں تو چھوٹے ہو جاتے ہیں: ب + ل + ی = بلی۔ یہ حروف آگے نہیں جڑتے: ا د ڈ ذ ر ڑ ز ژ و'));
 addPages(S,'حروف اور جوڑ توڑ',[
  pg('آسان مشق ★: حروف اور جوڑ توڑ|Letters and Joining Warm-up ★','بڑے کے ساتھ حروف بولیں، پھر جوڑ کر لفظ بولیں۔','Write missing letters and join letters into easy words, with help.',
   CN(['mango','duck','kite'],'ا سے آم، ب سے بطخ، پ سے پتنگ۔ حروف جوڑیں تو لفظ بنتا ہے۔','حرف سے لفظ'),
   BX('الف۔ خالی خانوں میں حروف لکھیں۔',['ا|{{ب}}|پ|{{ت}}|ٹ','ج|چ|{{ح}}|خ|{{د}}']),
   TR('ب۔ لفظوں پر لکھیں۔',['آم','گھر'],4),
   FP('ج۔ تصویر دیکھیں۔ حروف جوڑیں۔',[['red-apple','س + ی + ب = {{سیب}}'],['house','گ + ھ + ر = {{گھر}}'],['ear','ک + ا + ن = {{کان}}']],3)),
  pg('مشکل مشق ★★★: حروف اور جوڑ توڑ|Letters and Joining Challenge ★★★','غور سے سوچیں۔ حروف کی ترتیب اور جوڑ یاد کریں۔','Find missing letters, check facts about joining and unjumble words.',
   CH('الف۔ درمیان میں کون سا حرف آئے گا؟',[['ط ___ ع',['ظ','ض'],0],['ہ ___ ء',['ی','ھ'],1],['ڈ ___ ر',['ذ','د'],0],['ص ___ ط',['ظ','ض'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['بلی میں تین حروف ہیں۔',0],['گھر کا پہلا حرف ھ ہے۔',1],['کتاب کا آخری حرف ب ہے۔',0],['ر آگے والے حرف سے جڑتا ہے۔',1]],SG),
   F('ج۔ حروف کی ترتیب ٹھیک کر کے لفظ لکھیں۔',['ب ا ک ت = {{کتاب}}','ی ل ب = {{بلی}}','د ن ا چ = {{چاند}}','ر ج س و = {{سورج}}'],2,1)),
  pg('جانچ: حروف اور جوڑ توڑ (۱)|Topic Test: Letters and Joining (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check the alphabet in order and joining letters into words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   BX('۱۔ خالی خانوں میں حروف لکھیں۔ (۶ نمبر)',['ا|{{ب}}|پ|{{ت}}|ٹ|ث','ج|{{چ}}|ح|خ|{{د}}|ڈ','س|ش|{{ص}}|ض|{{ط}}|ظ']),
   FP('۲۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',[['cat','ب + ل + ی = {{بلی}}'],['crescent-moon','چ + ا + ن + د = {{چاند}}'],['goat','ب + ک + ر + ی = {{بکری}}'],['chair','ک + ر + س + ی = {{کرسی}}']],2),
   NO('<b>یاد رکھیں</b><br>اردو دائیں سے بائیں پڑھی اور لکھی جاتی ہے۔ حروف جڑیں تو چھوٹے ہو جاتے ہیں: ب + ل + ی = بلی۔'),
   NO('<b>مشورہ</b><br>خانوں میں لکھنے سے پہلے پوری قطار آہستہ آہستہ بولیں۔')),
  pg('جانچ: حروف اور جوڑ توڑ (۲)|Topic Test: Letters and Joining (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check breaking words and finding first letters.',
   F('۳۔ لفظ توڑیں۔ (۴ نمبر)',['قلم = {{ق + ل + م}}','سیب = {{س + ی + ب}}','کتا = {{ک + ت + ا}}','میز = {{م + ی + ز}}'],2,1),
   {t:'choice',h:'۴۔ تصویر کا نام بولیں۔ پہلے حرف پر دائرہ لگائیں۔ (۴ نمبر)',img:['carrot','sun','elephant','rabbit'],items:[['گاجر',['گ','ک'],0],['سورج',['ش','س'],1],['ہاتھی',['ہ','ح'],0],['خرگوش',['ح','خ'],1]]},
   CH('۵۔ کون سا حرف پہلے آتا ہے؟ (۲ نمبر)',[['',['ن','م'],1],['',['ک','گ'],0]]),
   HOW),
  pg('الفاظ کی تختی: حروف اور جوڑ توڑ|Word Mat: Letters and Joining','یہ تختی سامنے رکھیں۔ حروف ترتیب سے بولیں اور لفظ جوڑیں۔','Know the Urdu alphabet in order and how letters join into words.',
   NO('<span style="font-size:26px">ا ب پ ت ٹ ث ج چ ح خ<br>د ڈ ذ ر ڑ ز ژ س ش ص<br>ض ط ظ ع غ ف ق ک گ ل<br>م ن و ہ ھ ء ی ے</span>'),
   CN(['cat','crescent-moon','goat'],'ب + ل + ی = بلی، چ + ا + ن + د = چاند، ب + ک + ر + ی = بکری۔','جوڑیں'),
   CN(['lion','house','books'],'شیر = ش + ی + ر، گھر = گ + ھ + ر، کتاب = ک + ت + ا + ب۔','توڑیں'),
   NO('<b>یہ حروف آگے نہیں جڑتے</b><br><span style="font-size:24px">ا د ڈ ذ ر ڑ ز ژ و</span>'),
   BK(['حرف','لفظ','جوڑیں','توڑیں','پہلا','آخری','ترتیب']))]);

 /* ---- Topic 2: دو حرفی الفاظ ---- */
 mo(4,'دو حرفی الفاظ پڑھیں',
  FP('تصویر دیکھیں۔ دو حرفی لفظ لکھیں۔',[['mango','{{آم}}'],['bus','{{بس}}'],['red-heart','{{دل}}'],['rose','{{گل}}'],['potable-water','{{نل}}'],['fire','{{آگ}}']],3),
  CH('صحیح لفظ چنیں۔',[['___ میٹھا پھل ہے۔',['آم','نل'],0],['___ سے پانی آتا ہے۔',['گل','نل'],1],['___ گرم ہوتی ہے۔',['اب','آگ'],1]]));
 mo(5,'دو حروف جوڑیں',
  FP('تصویر دیکھیں۔ حروف جوڑ کر لکھیں۔',[['feather','پ + ر = {{پر}}'],['bridge-at-night','پ + ل = {{پل}}'],['cup-with-straw','ک + پ = {{کپ}}'],['bathtub','ٹ + ب = {{ٹب}}']],2),
  F('اور جوڑیں۔',['ت + م = {{تم}}','ج + ب = {{جب}}','ک + ل = {{کل}}','ا + ب = {{اب}}','ر + س = {{رس}}','م + ت = {{مت}}'],3,1),
  CH('کون سا جوڑ صحیح ہے؟',[['ک + ب',['کب','بک'],0],['ر + س',['سر','رس'],1],['ج + و',['جو','وج'],0]]));
 mo(6,'و اور ی والے لفظ',
  BK(['و','ی']),
  F('و یا ی لکھ کر لفظ پورا کریں۔',['د{{و}}','ک{{ی}}','ت{{و}}','ہ{{ی}}','س{{و}}','پ{{ی}}'],3,1),
  CH('جملے کے لیے صحیح لفظ چنیں۔',[['میرے ___ ہاتھ ہیں۔',['دو','جو'],0],['بچے نے دودھ ___ لیا۔',['کی','پی'],1],['رات کو ہم ___ جاتے ہیں۔',['سو','تو'],0]]));
 addPages(S,'دو حرفی الفاظ',[
  pg('آسان مشق ★: دو حرفی الفاظ|Two Letter Words Warm-up ★','بڑے کے ساتھ حروف بولیں، پھر ملا کر لفظ بولیں۔','Join two letters to read easy picture words, with help.',
   CN(['mango','bus'],'دو حروف جوڑیں تو لفظ بنتا ہے: آ + م = آم، ب + س = بس۔','دو حروف، ایک لفظ'),
   FP('الف۔ تصویر دیکھیں۔ حروف جوڑیں۔',[['red-heart','د + ل = {{دل}}'],['rose','گ + ل = {{گل}}'],['potable-water','ن + ل = {{نل}}']],3),
   TR('ب۔ لفظوں پر لکھیں۔',['دل','نل'],4),
   MA('ج۔ لفظ کو معنی سے ملائیں۔',['بس','آگ','پر'],['ایک گاڑی','گرم ہوتی ہے','پرندے کا ہوتا ہے'])),
  pg('مشکل مشق ★★★: دو حرفی الفاظ|Two Letter Words Challenge ★★★','غور سے سوچیں۔ ایک حرف بدلیں تو لفظ بدل جاتا ہے۔','Change one letter, spot words that are not two letter words and use them in sentences.',
   CH('الف۔ ایک حرف بدلیں۔ نیا لفظ کون سا بنا؟',[['نل کا ن بدل کر پ',['پل','نپ'],0],['دو کا د بدل کر ج',['دج','جو'],1],['سب کا س بدل کر ک',['کب','سک'],0],['تم کا ت بدل کر ہ',['تہ','ہم'],1]]),
   BK(['جب','سب','کل','اب']),
   F('ب۔ ڈبے سے لفظ چن کر جملہ پورا کریں۔',['{{کل}} اتوار تھا۔','{{سب}} بچے کھیل رہے ہیں۔','{{اب}} سونے کا وقت ہے۔','{{جب}} بارش ہوئی تو ہم اندر آ گئے۔'],1)),
  pg('جانچ: دو حرفی الفاظ (۱)|Topic Test: Two Letter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check joining and breaking two letter words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   FP('۱۔ تصویر دیکھیں۔ حروف جوڑ کر لکھیں۔ (۶ نمبر)',[['mango','آ + م = {{آم}}'],['fire','آ + گ = {{آگ}}'],['feather','پ + ر = {{پر}}'],['potable-water','ن + ل = {{نل}}'],['cup-with-straw','ک + پ = {{کپ}}'],['bridge-at-night','پ + ل = {{پل}}']],3),
   F('۲۔ لفظ توڑیں۔ (۶ نمبر)',['دل = {{د + ل}}','ہم = {{ہ + م}}','بس = {{ب + س}}','کب = {{ک + ب}}','تو = {{ت + و}}','پی = {{پ + ی}}'],2,1),
   NO('<b>یاد رکھیں</b><br>پہلے ہر حرف کی آواز بولیں، پھر جلدی سے ملا کر پورا لفظ بولیں۔')),
  pg('جانچ: دو حرفی الفاظ (۲)|Topic Test: Two Letter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check reading two letter words with pictures and in sentences.',
   NAMES('۳۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['bus','rose','bathtub','red-heart'],[[['بس','سب'],0],[['پل','گل'],1],[['ٹب','تب'],0],[['کل','دل'],1]]),
   CH('۴۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['میرے ___ کان ہیں۔',['دو','جو'],0],['___ بچے میدان میں ہیں۔',['جب','سب'],1],['امی نے چائے کا ___ دیا۔',['کپ','کب'],0],['دریا پر ___ ہے۔',['نل','پل'],1]]),
   HOW),
  pg('الفاظ کی تختی: دو حرفی الفاظ|Word Mat: Two Letter Words','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور اس کے حروف بولیں۔','Know many two letter Urdu words and how to blend them.',
   CN(['mango','fire','red-heart','rose'],'آم، آگ، دل، گل۔','دو حرفی الفاظ'),
   CN(['bus','potable-water','bridge-at-night','feather'],'بس، نل، پل، پر۔','اور الفاظ'),
   NO('<span style="font-size:26px">دو · جو · تو · سو · کی · ہی · پی<br>ہم · تم · سب · جب · کب · اب · کل · مت · رس</span>'),
   NO('<b>کیسے جوڑیں؟</b><br>پہلا حرف بولیں، پھر دوسرا، پھر جلدی سے ملا کر: ب ... س ... بس!'),
   CN(['cup-with-straw','bathtub'],'کپ، ٹب۔','اور الفاظ'),
   BK(['دو حرفی','حرف','لفظ','جوڑیں','توڑیں','جملہ']))]);

 /* ---- Topic 3: تین اور چار حرفی الفاظ ---- */
 mo(7,'حروف جوڑیں',
  FP('تصویر دیکھیں۔ حروف جوڑ کر لفظ لکھیں۔',[['lion','ش + ی + ر = {{شیر}}'],['ear','ک + ا + ن = {{کان}}'],['crown','ت + ا + ج = {{تاج}}'],['carrot','گ + ا + ج + ر = {{گاجر}}'],['butterfly','ت + ت + ل + ی = {{تتلی}}'],['flatbread','ر + و + ٹ + ی = {{روٹی}}']],3),
  CH('کون سا جوڑ صحیح ہے؟',[['ن + ا + ک',['ناک','کان'],0],['م + و + ر',['روم','مور'],1],['ک + ر + س + ی',['کرسی','کسری'],0],['چ + ا + ب + ی',['باچی','چابی'],1]]));
 mo(8,'کتنے حروف؟',
  SO('لفظوں کو صحیح خانے میں لکھیں۔',['تین حرفی','چار حرفی'],['تاج','چاند','کان','روٹی','مور','تتلی'],[0,1,0,1,0,1]));
 mo(9,'صحیح لفظ چنیں',
  BK(['بکری','کرسی','انڈا','گاجر']),
  FP('تصویر دیکھیں۔ جملہ مکمل کریں۔',[['goat','{{بکری}} گھاس کھاتی ہے۔'],['chair','میں {{کرسی}} پر بیٹھا۔'],['egg','مرغی نے {{انڈا}} دیا۔'],['carrot','{{گاجر}} سے حلوہ بنتا ہے۔']],2),
  CH('اور چنیں۔',[['___ پیلا پھل ہے۔',['کرسی','کیلا'],1],['___ سے تالا کھلتا ہے۔',['چابی','بکری'],0]]));
 addPages(S,'تین اور چار حرفی الفاظ',[
  pg('آسان مشق ★: تین اور چار حرفی الفاظ|Three and Four Letter Words Warm-up ★','بڑے کے ساتھ ہر حرف بولیں، پھر ملا کر لفظ بولیں۔','Join three and four letters to read easy picture words, with help.',
   CN(['red-apple','crescent-moon'],'تین حروف: س + ی + ب = سیب۔ چار حروف: چ + ا + ن + د = چاند۔','تین یا چار حروف'),
   FP('الف۔ تصویر دیکھیں۔ حروف جوڑیں۔',[['red-apple','س + ی + ب = {{سیب}}'],['dog','ک + ت + ا = {{کتا}}'],['crescent-moon','چ + ا + ن + د = {{چاند}}']],3),
   TR('ب۔ لفظوں پر لکھیں۔',['سیب','چاند'],3),
   MA('ج۔ ملائیں۔',['چاند','سیب','کتا'],['رات کو نکلتا ہے','ایک پھل','بھونکتا ہے'])),
  pg('مشکل مشق ★★★: تین اور چار حرفی الفاظ|Three and Four Letter Words Challenge ★★★','غور سے سوچیں۔ حرف بدلیں، ترتیب ٹھیک کریں اور گنیں۔','Change one letter, spot the odd word out, unjumble letters and count letters.',
   CH('الف۔ ایک حرف بدلیں۔ نیا لفظ کون سا بنا؟',[['کان کا ک بدل کر ن',['نان','کان'],0],['شیر کا ش بدل کر ت',['شیت','تیر'],1],['میز کا م بدل کر ت',['تیز','میت'],0],['مور کا م بدل کر ش',['مشر','شور'],1]]),
   CH('ب۔ کون سا لفظ باقی سے الگ ہے؟',[['',['کتا','کیلا','بلی'],1],['',['سیب','کرسی','کیلا'],1],['',['کان','ناک','میز'],2]]),
   F('ج۔ حروف کی ترتیب ٹھیک کر کے لفظ لکھیں۔',['ر ی ش = {{شیر}}','ی ل ب = {{بلی}}','ڈ ا ن ا = {{انڈا}}','ر ج ا گ = {{گاجر}}'],2,1)),
  pg('جانچ: تین اور چار حرفی الفاظ (۱)|Topic Test: Three and Four Letter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check joining and breaking three and four letter words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   FP('۱۔ حروف جوڑ کر لکھیں۔ (۶ نمبر)',[['lion','ش + ی + ر = {{شیر}}'],['nose','ن + ا + ک = {{ناک}}'],['ox','ب + ی + ل = {{بیل}}'],['goat','ب + ک + ر + ی = {{بکری}}'],['banana','ک + ی + ل + ا = {{کیلا}}'],['key','چ + ا + ب + ی = {{چابی}}']],3),
   F('۲۔ لفظ توڑیں۔ (۶ نمبر)',['قلم = {{ق + ل + م}}','دال = {{د + ا + ل}}','میز = {{م + ی + ز}}','کرسی = {{ک + ر + س + ی}}','تتلی = {{ت + ت + ل + ی}}','روٹی = {{ر + و + ٹ + ی}}'],2,1),
   NO('<b>یاد رکھیں</b><br>ھ بھی ایک حرف ہے۔ گھر میں تین حروف ہیں: گ + ھ + ر')),
  pg('جانچ: تین اور چار حرفی الفاظ (۲)|Topic Test: Three and Four Letter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check counting letters and using words in sentences.',
   CH('۳۔ کتنے حروف ہیں؟ (۴ نمبر)',[['شیر',1],['چاند',2],['دل',0],['کتاب',2]],DTC),
   BK(['قلم','چاند','کرسی','شیر']),
   F('۴۔ جملہ مکمل کریں۔ (۴ نمبر)',['میں {{قلم}} سے لکھتا ہوں۔','رات کو {{چاند}} نکلتا ہے۔','دادا جان {{کرسی}} پر بیٹھے ہیں۔','{{شیر}} جنگل کا بادشاہ ہے۔'],1),
   HOW),
  pg('الفاظ کی تختی: تین اور چار حرفی الفاظ|Word Mat: Three and Four Letter Words','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور اس کے حروف گنیں۔','Know many three and four letter Urdu words and how to count their letters.',
   CN(['red-apple','lion','ear','crown'],'سیب، شیر، کان، تاج۔','تین حرفی الفاظ'),
   CN(['crescent-moon','goat','chair','carrot'],'چاند، بکری، کرسی، گاجر۔','چار حرفی الفاظ'),
   NO('<span style="font-size:26px"><b>تین</b>: قلم · میز · کتا · بلی · گھر · مور · دال · بیل<br><b>چار</b>: کتاب · کیلا · روٹی · تتلی · انڈا · چابی · جہاز</span>'),
   NO('<b>حروف کیسے گنیں؟</b><br>ہر حرف پر ایک تالی بجائیں: ک (تالی) ت (تالی) ا (تالی) ب (تالی) = کتاب، چار حروف۔'),
   NO('<b>یاد رکھیں</b><br>ھ بھی ایک حرف ہے: گھر = گ + ھ + ر، تین حروف۔'),
   BK(['تین','چار','حروف','گنیں','جوڑیں','توڑیں']))]);

 /* ---- Topic 4: اعراب: زبر، زیر، پیش ---- */
 mo(10,'اعراب پہچانیں',
  CH('اعراب پر دائرہ لگائیں۔',[['جَب',0],['کِس',1],['سُن',2]],ZZP),
  {t:'circ',h:'پیش والے لفظوں پر دائرہ لگائیں۔',items:['گُل','دِل','تُم','بَس','پُل','مِل','دُم','سَب'],correct:['گُل','تُم','پُل','دُم']});
 mo(11,'کون سا اعراب؟',
  F('اعراب کے ساتھ جوڑیں اور پڑھیں۔',['کَ + ب = {{کَب}}','دِ + ن = {{دِن}}','پُ + ل = {{پُل}}','سَ + ب = {{سَب}}','گِ + ن = {{گِن}}','چُ + پ = {{چُپ}}'],3,1),
  FP('تصویر دیکھیں۔ لفظ اعراب کے ساتھ لکھیں۔',[['bus','{{بَس}}'],['red-heart','{{دِل}}'],['rose','{{گُل}}']],3));
 mo(12,'لمبی آوازیں',
  FP('تصویر دیکھیں۔ ا، و یا ی لکھیں۔',[['ear','ک{{ا}}ن'],['nose','ن{{ا}}ک'],['lion','ش{{ی}}ر'],['ox','ب{{ی}}ل'],['flatbread','ر{{و}}ٹی'],['key','چ{{ا}}بی']],3),
  CH('لمبی آواز کے لیے کون سا حرف ہے؟',[['مور',['ا','و','ی'],1],['تیر',['ا','و','ی'],2],['دال',['ا','و','ی'],0],['بیل',['ا','و','ی'],2]]));
 addPages(S,'اعراب: زبر، زیر، پیش',[
  pg('آسان مشق ★: زبر، زیر، پیش|Zabar, Zer, Pesh Warm-up ★','بڑے کے ساتھ آواز بولیں: دَ، دِ، دُ۔ پھر لکھیں۔','Hear, name and trace the three short vowel marks, with help.',
   NO('<span style="font-size:24px"><b>زبر</b> حرف کے اوپر: دَ &nbsp; <b>زیر</b> حرف کے نیچے: دِ &nbsp; <b>پیش</b> اوپر چھوٹی واؤ: دُ</span>'),
   TR('الف۔ حروف پر لکھیں اور آواز بولیں۔',['دَ','دُ'],5),
   CH('ب۔ کون سا اعراب ہے؟ دائرہ لگائیں۔',[['کَ',0],['کِ',1],['کُ',2]],ZZP),
   MA('ج۔ ملائیں۔',['زبر','زیر','پیش'],['اوپر چھوٹی لکیر','نیچے چھوٹی لکیر','اوپر چھوٹی واؤ'])),
  pg('مشکل مشق ★★★: زبر، زیر، پیش|Zabar, Zer, Pesh Challenge ★★★','غور سے پڑھیں۔ اعراب بدلیں تو آواز اور مطلب بدل جاتے ہیں۔','Spot the odd vowel mark, choose the right word, hear long sounds and add marks.',
   CH('الف۔ کس لفظ کا اعراب الگ ہے؟',[['',['کَب','سَب','دِن'],2],['',['پُل','کِس','چُپ'],1],['',['گِن','مِل','تُم'],2]]),
   CH('ب۔ صحیح لفظ چنیں۔',[['آج کون سا ___ ہے؟',['دِن','دُن'],0],['بلی کی ___ ہلتی ہے۔',['دَم','دُم'],1],['ہم سب ___ کر کھیلتے ہیں۔',['مِل','مَل'],0],['دریا پر ___ ہے۔',['پَل','پُل'],1]]),
   F('ج۔ اعراب لگا کر لکھیں۔',['کب (زبر) = {{کَب}}','دن (زیر) = {{دِن}}','پل (پیش) = {{پُل}}','سن (پیش) = {{سُن}}'],2,1)),
  pg('جانچ: زبر، زیر، پیش (۱)|Topic Test: Zabar, Zer, Pesh (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check naming the vowel marks and reading words with them.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   CH('۱۔ اعراب پہچانیں۔ دائرہ لگائیں۔ (۶ نمبر)',[['کَب',0],['دِن',1],['پُل',2],['سَب',0],['چُپ',2],['مِل',1]],ZZP),
   F('۲۔ جوڑیں اور پڑھیں۔ (۴ نمبر)',['جَ + ب = {{جَب}}','گِ + ن = {{گِن}}','دُ + م = {{دُم}}','اَ + ب = {{اَب}}'],2,1),
   NO('<b>یاد رکھیں</b><br>زبر اور پیش حرف کے اوپر لگتے ہیں، زیر حرف کے نیچے۔')),
  pg('جانچ: زبر، زیر، پیش (۲)|Topic Test: Zabar, Zer, Pesh (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check choosing words with the right marks and writing long sounds.',
   NAMES('۳۔ تصویر کا صحیح لفظ چنیں۔ (۴ نمبر)',['bridge-at-night','bus','rose','red-heart'],[[['پُل','پَل'],0],[['بُس','بَس'],1],[['گُل','گِل'],0],[['دُل','دِل'],1]]),
   BK(['ا','و','ی']),
   F('۴۔ لمبی آواز کا حرف لکھیں۔ (۴ نمبر)',['ک{{ا}}ن','م{{و}}ر','ت{{ی}}ر','ر{{و}}ٹی'],2,1),
   HOW),
  pg('الفاظ کی تختی: زبر، زیر، پیش|Word Mat: Zabar, Zer, Pesh','یہ تختی سامنے رکھیں۔ ہر لفظ اعراب کے ساتھ پڑھیں۔','Know the short vowel marks, words that use them and the long sounds ا و ی.',
   NO('<span style="font-size:26px"><b>زبر</b>: بَس · کَب · سَب · جَب · اَب<br><b>زیر</b>: دِل · دِن · مِل · گِن · کِس<br><b>پیش</b>: گُل · پُل · تُم · دُم · سُن · چُپ</span>'),
   CN(['bus','red-heart','rose'],'بَس میں زبر، دِل میں زیر، گُل میں پیش۔','تین اعراب'),
   NO('<b>لمبی آوازیں</b><br>زبر سے ا: بَ ... با &nbsp; پیش سے و: بُ ... بو &nbsp; زیر سے ی: بِ ... بی'),
   NO('<b>ہاتھ کا کھیل</b><br>زبر پر ہاتھ اوپر، زیر پر ہاتھ نیچے، پیش پر ہاتھ آگے۔'),
   BK(['زبر','زیر','پیش','اعراب','لمبی آواز']))]);
});

/* D50: Grade 1 Urdu topics 5 to 8 (مد، تشدید اور ہمزہ؛ ی، ے اور و کی آوازیں؛ میں اور میرا گھر؛ میرا اسکول اور اچھی باتیں).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],MTH=['مد','تشدید','ہمزہ'],WS=['دودھ جیسی','مور جیسی','اور جیسی'],GB=['اچھی بات','بری بات'];

 /* ---- Topic 5: مد، تشدید اور ہمزہ ---- */
 mo(13,'مد',
  FP('تصویر دیکھیں۔ آ لکھ کر لفظ پورا کریں۔',[['mango','{{آ}}م'],['fire','{{آ}}گ'],['eye','{{آ}}نکھ'],['potato','{{آ}}لو'],['mirror','{{آ}}ئینہ'],['man','{{آ}}دمی']],3),
  CH('کون سا لفظ صحیح لکھا ہے؟',[['',['آسمان','اسمان'],0],['',['انکھ','آنکھ'],1],['',['آدمی','ادمی'],0]]));
 mo(14,'تشدید',
  FP('تصویر دیکھیں۔ تشدید والا لفظ لکھیں۔',[['cat','{{بلّی}}'],['dog','{{کتّا}}'],['leaf-fluttering-in-wind','{{پتّا}}']],3),
  NO('<b>یاد رکھیں</b><br>تشدید والا حرف دو بار بولیں: بل + لی = بلّی، کت + تا = کتّا'));
 mo(15,'ہمزہ',
  NO('ہمزہ ء دو آوازوں کو ملاتا ہے: گا + ئے = گائے، چا + ئے = چائے'),
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['cow','{{گائے}}'],['hot-beverage','{{چائے}}'],['mirror','{{آئینہ}}']],3),
  CH('اور چنیں: کس لفظ میں ہمزہ ہے؟',[['',['جائے','جاتا'],0],['',['کھانا','کھائے'],1]]));
 addPages(S,'مد، تشدید اور ہمزہ',[
  pg('آسان مشق ★: مد، تشدید اور ہمزہ|Madd, Shadd and Hamza Warm-up ★','بڑے کے ساتھ لفظ بولیں اور نشان دیکھیں۔','Spot madd, shadd and hamza in easy picture words, with help.',
   CN(['mango','cat','cow'],'آم میں مد ہے، بلّی میں تشدید ہے، گائے میں ہمزہ ہے۔','تین نشان'),
   TR('الف۔ لفظوں پر لکھیں۔',['آم','بلّی'],4),
   FP('ب۔ تصویر دیکھیں۔ آ لکھیں۔',[['mango','{{آ}}م'],['fire','{{آ}}گ'],['eye','{{آ}}نکھ']],3),
   MA('ج۔ ملائیں۔',['مد','تشدید','ہمزہ'],['آ','ـّ','ء'])),
  pg('مشکل مشق ★★★: مد، تشدید اور ہمزہ|Madd, Shadd and Hamza Challenge ★★★','غور سے دیکھیں۔ ہر لفظ میں کون سا نشان ہے؟','Name the mark in each word, check facts and add the missing marks.',
   CH('الف۔ کون سا نشان ہے؟',[['آسمان',0],['ابّو',1],['چائے',2],['سوئی',2]],MTH),
   CH('ب۔ صحیح یا غلط؟',[['آم میں مد ہے۔',0],['بلّی میں ہمزہ ہے۔',1],['تشدید سے حرف کی آواز دو بار آتی ہے۔',0],['گائے میں تشدید ہے۔',1]],SG),
   F('ج۔ نشان لگا کر لفظ دوبارہ لکھیں۔',['اگ (مد) = {{آگ}}','بلی (تشدید) = {{بلّی}}','ابو (تشدید) = {{ابّو}}','انکھ (مد) = {{آنکھ}}'],2,1)),
  pg('جانچ: مد، تشدید اور ہمزہ (۱)|Topic Test: Madd, Shadd and Hamza (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check words with madd and spotting shadd.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   FP('۱۔ تصویر دیکھیں۔ آ لکھ کر لفظ پورا کریں۔ (۶ نمبر)',[['mango','{{آ}}م'],['fire','{{آ}}گ'],['eye','{{آ}}نکھ'],['potato','{{آ}}لو'],['mirror','{{آ}}ئینہ'],['man','{{آ}}دمی']],3),
   CH('۲۔ کیا لفظ میں تشدید ہے؟ (۶ نمبر)',[['کتّا',0],['میز',1],['پتّا',0],['گھر',1],['ابّو',0],['چاند',1]],['تشدید ہے','تشدید نہیں']),
   ),
  pg('جانچ: مد، تشدید اور ہمزہ (۲)|Topic Test: Madd, Shadd and Hamza (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check spotting hamza and using the words in sentences.',
   CH('۳۔ کس لفظ میں ہمزہ ہے؟ (۴ نمبر)',[['',['گائے','گاجر'],0],['',['چابی','چائے'],1],['',['سوئی','سورج'],0],['',['کرسی','کوئی'],1]]),
   BK(['آم','بلّی','چائے','آگ']),
   F('۴۔ جملہ مکمل کریں۔ (۴ نمبر)',['{{آم}} میٹھا پھل ہے۔','{{بلّی}} دودھ پیتی ہے۔','امی نے {{چائے}} بنائی۔','{{آگ}} گرم ہوتی ہے۔'],1),
   HOW),
  pg('الفاظ کی تختی: مد، تشدید اور ہمزہ|Word Mat: Madd, Shadd and Hamza','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور نشان پر انگلی رکھیں۔','Know words with madd, shadd and hamza and how each mark sounds.',
   NO('<span style="font-size:26px"><b>مد</b>: آم · آگ · آنکھ · آلو · آسمان · آئینہ<br><b>تشدید</b>: امّی · ابّو · بلّی · کتّا · پتّا · گدّا<br><b>ہمزہ</b>: گائے · چائے · سوئی · کوئی · آئیے</span>'),
   CN(['mango','potato','eye'],'آم، آلو، آنکھ۔ آ پر مد لگتی ہے تو آواز لمبی ہو جاتی ہے۔','مد'),
   CN(['cat','dog','leaf-fluttering-in-wind'],'بلّی، کتّا، پتّا۔ تشدید سے حرف دو بار بولا جاتا ہے: بل + لی۔','تشدید'),
   CN(['cow','hot-beverage'],'گائے، چائے۔ ہمزہ دو آوازوں کو جوڑتا ہے: گا + ئے۔','ہمزہ'),
   BK(['مد','تشدید','ہمزہ','لمبی آواز','دو بار']))]);

 /* ---- Topic 6: ی، ے اور و کی آوازیں ---- */
 mo(16,'چھوٹی یے اور بڑی یے',
  FP('تصویر دیکھیں۔ ی یا ے لکھیں۔',[['cat','بل{{ی}}'],['cow','گائ{{ے}}'],['chair','کرس{{ی}}'],['fish','مچھل{{ی}}'],['key','چاب{{ی}}'],['butterfly','تتل{{ی}}']],3),
  CH('آخر میں کون سی یے آئے گی؟',[['بچ__ (بہت سے)',['ی','ے'],1],['روٹ__',['ی','ے'],0],['کیل__ (بہت سے)',['ی','ے'],1]]));
 mo(17,'درمیان میں ی',
  FP('تصویر دیکھیں۔ ی لکھ کر لفظ پورا کریں۔',[['lion','ش{{ی}}ر'],['red-apple','س{{ی}}ب'],['banana','ک{{ی}}لا'],['ox','ب{{ی}}ل'],['deciduous-tree','پ{{ی}}ڑ'],['cheese-wedge','پن{{ی}}ر']],3),
  CH('کس لفظ میں ی درمیان میں ہے؟',[['',['میز','بلی'],0],['',['کرسی','تیر'],1],['',['شیر','چابی'],0],['',['مچھلی','سیب'],1]]));
 mo(18,'و کی آوازیں',
  FP('تصویر دیکھیں۔ و لکھ کر لفظ پورا کریں۔',[['flatbread','ر{{و}}ٹی'],['parrot','ط{{و}}طا'],['glass-of-milk','د{{و}}دھ'],['potato','آل{{و}}'],['sun','س{{و}}رج'],['horse','گھ{{و}}ڑا']],3),
  CH('اور سنیں۔ و کی آواز کس جیسی ہے؟',[['سورج',0],['بوتل',1]],WS));
 addPages(S,'ی، ے اور و کی آوازیں',[
  pg('آسان مشق ★: ی، ے اور و|Yay and Wao Warm-up ★','بڑے کے ساتھ آواز بولیں: ای، اے، او۔ پھر لکھیں۔','Hear and write choti yay, bari yay and wao in easy words, with help.',
   CN(['cat','cow'],'بلی کے آخر میں چھوٹی یے (ی)، گائے کے آخر میں بڑی یے (ے)۔','ی اور ے'),
   TR('الف۔ حروف پر لکھیں۔',['ی','ے'],5),
   FP('ب۔ ی یا ے لکھیں۔',[['cat','بل{{ی}}'],['cow','گائ{{ے}}'],['chair','کرس{{ی}}']],3),
   MA('ج۔ ملائیں۔',['شیر','سیب','میز'],['جنگل کا بادشاہ','ایک پھل','اس پر کتاب رکھتے ہیں'])),
  pg('مشکل مشق ★★★: ی، ے اور و|Yay and Wao Challenge ★★★','غور سے سنیں اور سوچیں۔','Choose the right yay, sort the three sounds of wao and check facts.',
   CH('الف۔ آخر میں کون سی یے آئے گی؟',[['مچھل__',['ی','ے'],0],['کیل__ (بہت سے)',['ی','ے'],1],['چاب__',['ی','ے'],0]]),
   CH('ب۔ و کی آواز کس جیسی ہے؟',[['سورج',0],['بوتل',1],['موسم',2],['نوکر',2]],WS),
   CH('ج۔ صحیح یا غلط؟',[['بڑی یے لکیر پر بیٹھ کر باہر کو مڑتی ہے۔',0],['بلی کے آخر میں بڑی یے ہے۔',1]],SG)),
  pg('جانچ: ی، ے اور و (۱)|Topic Test: Yay and Wao (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check sorting choti and bari yay and joining words with yay in the middle.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   SO('۱۔ لفظوں کو صحیح خانے میں لکھیں۔ (۶ نمبر)',['ی (چھوٹی یے)','ے (بڑی یے)'],['چابی','چائے','تتلی','کیلے','کرسی','بچے'],[0,1,0,1,0,1]),
   F('۲۔ حروف جوڑ کر لکھیں۔ (۶ نمبر)',['ش + ی + ر = {{شیر}}','س + ی + ب = {{سیب}}','م + ی + ز = {{میز}}','ب + ی + ل = {{بیل}}','ت + ی + ر = {{تیر}}','ک + ی + ل + ا = {{کیلا}}'],2,1),
   NO('<b>یاد رکھیں</b><br>ی کی آواز "ای" اور ے کی آواز "اے" ہے۔')),
  pg('جانچ: ی، ے اور و (۲)|Topic Test: Yay and Wao (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check the sounds of wao and writing wao in picture words.',
   CH('۳۔ و کی آواز کس جیسی ہے؟ (۴ نمبر)',[['پھول',0],['روٹی',1],['اور',2],['دودھ',0]],WS),
   FP('۴۔ تصویر دیکھیں۔ و لکھیں۔ (۴ نمبر)',[['flatbread','ر{{و}}ٹی'],['parrot','ط{{و}}طا'],['glass-of-milk','د{{و}}دھ'],['horse','گھ{{و}}ڑا']],2),
   HOW),
  pg('الفاظ کی تختی: ی، ے اور و|Word Mat: Yay and Wao','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور آواز سنیں۔','Know words with choti yay, bari yay, yay in the middle and the three sounds of wao.',
   NO('<span style="font-size:26px"><b>ی</b>: بلی · کرسی · چابی · تتلی · مچھلی<br><b>ے</b>: گائے · چائے · کیلے · بچے · پتے<br><b>درمیان میں ی</b>: شیر · سیب · میز · تیر · کیلا</span>'),
   CN(['cat','key','fish'],'بلی، چابی، مچھلی۔ آخر میں چھوٹی یے: آواز "ای"۔','چھوٹی یے'),
   CN(['cow','hot-beverage'],'گائے، چائے۔ آخر میں بڑی یے: آواز "اے"۔','بڑی یے'),
   NO('<b>و کی تین آوازیں</b><br><span style="font-size:24px">دودھ جیسی: پھول · سورج &nbsp; مور جیسی: روٹی · شور &nbsp; اور جیسی: موسم · نوکر</span>'),
   BK(['چھوٹی یے','بڑی یے','درمیان','آخر','آواز']))]);

 /* ---- Topic 7: میں اور میرا گھر ---- */
 mo(19,'میرا نام علی ہے',
  CH('صحیح جواب چنیں۔',[['علی کس کے ساتھ رہتا ہے؟',['امی، ابو اور بہن','دادا اور دادی'],0],['علی کا گھر کیسا ہے؟',['بڑا اور گندا','چھوٹا مگر صاف'],1]]),
  CH('صحیح یا غلط؟',[['علی آٹھ سال کا ہے۔',1],['علی کی ایک بہن ہے۔',0]],SG),
  WR('اپنے گھر والوں کے نام لکھیں۔',['میرے گھر میں ____________ ، ____________ اور ____________ رہتے ہیں۔']));
 mo(20,'گھر کے حصے',
  BK(['دروازہ','کھڑکی','بستر','کرسی','آئینہ','میز']),
  FP('تصویر دیکھیں۔ نام لکھیں۔',[['door','{{دروازہ}}'],['window','{{کھڑکی}}'],['bed','{{بستر}}'],['chair','{{کرسی}}'],['mirror','{{آئینہ}}']],3),
  CH('ہم یہ کام کہاں کرتے ہیں؟',[['کھانا پکاتے ہیں',['باورچی خانہ','صحن'],0],['سوتے ہیں',['غسل خانہ','سونے کا کمرہ'],1],['شام کو کھیلتے ہیں',['غسل خانہ','صحن'],1]]));
 mo(21,'اپنے بارے میں',
  WR('اپنے گھر والوں کے بارے میں لکھیں۔',['میرے ابو کا نام ____________ ہے۔','میری امی کا نام ____________ ہے۔','مجھے ____________ کھانا پسند ہے۔','میرا پسندیدہ رنگ ____________ ہے۔']),
  {t:'draw',boxes:[['اپنی اور اپنے گھر کی تصویر بنائیں۔',200]]});
 addPages(S,'میں اور میرا گھر',[
  pg('آسان مشق ★: میں اور میرا گھر|Me and My Home Warm-up ★','بڑے کے ساتھ گھر کی چیزوں کے نام بولیں۔','Trace home words, match things to what they do and write about yourself, with help.',
   CN(['house','bed','door'],'گھر میں کمرے، دروازے اور کھڑکیاں ہوتی ہیں۔','میرا گھر'),
   TR('الف۔ لفظوں پر لکھیں۔',['گھر','امی'],3),
   MA('ب۔ ملائیں۔',['دروازہ','کھڑکی','بستر'],['اس سے گھر میں آتے ہیں','اس سے روشنی آتی ہے','اس پر سوتے ہیں']),
   WR('ج۔ لکھیں۔',['میرا نام ____________ ہے۔'])),
  pg('مشکل مشق ★★★: میں اور میرا گھر|Me and My Home Challenge ★★★','کہانی خود پڑھیں اور سوچ کر جواب دیں۔','Read a new passage, answer questions and write about a job you do at home.',
   PA('حسن کا گھر دو منزلہ ہے۔ نیچے باورچی خانہ اور بیٹھک ہے۔ اوپر دو کمرے ہیں۔ چھت پر حسن کے دادا نے پودے لگائے ہیں۔ شام کو حسن پودوں کو پانی دیتا ہے۔'),
   CH('الف۔ صحیح جواب چنیں۔',[['حسن کا گھر کتنی منزلہ ہے؟',['ایک','دو'],1],['باورچی خانہ کہاں ہے؟',['نیچے','اوپر'],0],['پودے کس نے لگائے؟',['دادا نے','حسن نے'],0]]),
   CH('ب۔ صحیح یا غلط؟',[['اوپر تین کمرے ہیں۔',1],['حسن شام کو پودوں کو پانی دیتا ہے۔',0],['نیچے بیٹھک ہے۔',0]],SG),
   WR('ج۔ آپ گھر میں کون سا کام کرتے ہیں؟ ایک جملہ لکھیں۔',['____________________________________'])),
  pg('جانچ: میں اور میرا گھر (۱)|Topic Test: Me and My Home (1)','بچہ خود پڑھے۔ بڑے ۱۹ میں سے نمبر دیں۔','Check reading a passage about a home and answering questions.',
   SC('۱۹','۸','۹','۱۴','۱۵','۱۹'),
   PA('میرا نام حمزہ ہے۔ میں چھ سال کا ہوں۔ میرے گھر میں تین کمرے اور ایک چھوٹا صحن ہے۔ صحن میں نیم کا درخت ہے۔ صبح ابو دفتر جاتے ہیں اور امی ناشتہ بناتی ہیں۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['حمزہ کتنے سال کا ہے؟',['چھ','سات'],0],['گھر میں کتنے کمرے ہیں؟',['دو','تین'],1],['صحن میں کون سا درخت ہے؟',['نیم','آم'],0],['ناشتہ کون بناتا ہے؟',['ابو','امی'],1]]),
   CH('۲۔ صحیح یا غلط؟ (۴ نمبر)',[['گھر میں ایک صحن ہے۔',0],['ابو صبح اسکول جاتے ہیں۔',1],['امی ناشتہ بناتی ہیں۔',0],['صحن بہت بڑا ہے۔',1]],SG)),
  pg('جانچ: میں اور میرا گھر (۲)|Topic Test: Me and My Home (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check naming rooms and things at home and writing about your home.',
   MA('۳۔ کمرے کو کام سے ملائیں۔ (۴ نمبر)',['باورچی خانہ','غسل خانہ','سونے کا کمرہ','صحن'],['کھانا پکانا','نہانا','سونا','کھیلنا']),
   BK(['دروازہ','کھڑکی','بستر']),
   FP('۴۔ تصویر دیکھیں۔ نام لکھیں۔ (۳ نمبر)',[['door','{{دروازہ}}'],['window','{{کھڑکی}}'],['bed','{{بستر}}']],3),
   WR('۵۔ اپنے گھر کے بارے میں دو جملے لکھیں۔ (۴ نمبر)',['____________________________________','____________________________________']),
   HOW),
  pg('الفاظ کی تختی: میں اور میرا گھر|Word Mat: Me and My Home','یہ تختی سامنے رکھیں۔ الفاظ پڑھیں اور اپنے گھر کے بارے میں بولیں۔','Know words for family, rooms and things at home, and sentence starters about yourself.',
   CN(['house','door','window'],'گھر، دروازہ، کھڑکی۔','میرا گھر'),
   NO('<span style="font-size:24px"><b>گھر والے</b>: امی · ابو · بہن · بھائی · دادا · دادی<br><b>کمرے</b>: باورچی خانہ · سونے کا کمرہ · غسل خانہ · بیٹھک · صحن · چھت<br><b>چیزیں</b>: بستر · کرسی · میز · آئینہ · دروازہ · کھڑکی</span>'),
   CN(['bed','chair','mirror'],'بستر پر سوتے ہیں، کرسی پر بیٹھتے ہیں، آئینے میں دیکھتے ہیں۔','گھر کی چیزیں'),
   NO('<b>جملے ایسے شروع کریں</b><br>میرا نام ... ہے۔ &nbsp; میں ... سال کا / کی ہوں۔ &nbsp; میرے گھر میں ... ہے۔'),
   BK(['گھر','کمرہ','صحن','گھر والے','میرا','میری']))]);

 /* ---- Topic 8: میرا اسکول اور اچھی باتیں ---- */
 mo(22,'میرا اسکول',
  CH('صحیح یا غلط؟',[['اسکول میں ایک بڑا میدان ہے۔',0],['ہم شام کو اسمبلی کرتے ہیں۔',1],['استانی پیار سے پڑھاتی ہیں۔',0]],SG),
  WR('اپنے اسکول کے بارے میں لکھیں۔',['میرے اسکول کا نام ____________ ہے۔','مجھے اسکول میں ____________ اچھا لگتا ہے۔']));
 mo(23,'اسکول کی چیزیں',
  BK(['کتاب','پنسل','بستہ','قینچی','کاپی','فٹا']),
  FP('تصویر دیکھیں۔ نام لکھیں۔',[['books','{{کتاب}}'],['pencil','{{پنسل}}'],['backpack','{{بستہ}}'],['scissors','{{قینچی}}'],['notebook','{{کاپی}}'],['straight-ruler','{{فٹا}}']],3),
  CH('ہم اس سے کیا کرتے ہیں؟',[['پنسل',['لکھتے ہیں','کھاتے ہیں'],0],['قینچی',['پڑھتے ہیں','کاٹتے ہیں'],1]]));
 mo(24,'اچھی باتیں',
  CH('اور بتائیں: اچھی بات یا بری بات؟',[['دانت صاف کرنا',0],['دوسروں کو دھکا دینا',1],['کھانے سے پہلے ہاتھ دھونا',0],['چیزیں ادھر ادھر پھینکنا',1]],GB));
 addPages(S,'میرا اسکول اور اچھی باتیں',[
  pg('آسان مشق ★: میرا اسکول|My School Warm-up ★','بڑے کے ساتھ اسکول کی چیزوں کے نام بولیں۔','Trace school words, match things to their use and pick good habits, with help.',
   CN(['school','woman-teacher','books'],'اسکول میں ہم پڑھتے، لکھتے اور کھیلتے ہیں۔','میرا اسکول'),
   TR('الف۔ لفظوں پر لکھیں۔',['کتاب','قلم'],4),
   MA('ب۔ ملائیں۔',['کتاب','پنسل','بستہ'],['پڑھتے ہیں','لکھتے ہیں','کتابیں رکھتے ہیں']),
   CH('ج۔ اچھی بات یا بری بات؟',[['سلام کرنا',0],['کچرا پھینکنا',1]],GB)),
  pg('مشکل مشق ★★★: میرا اسکول|My School Challenge ★★★','کہانی خود پڑھیں اور سوچ کر جواب دیں۔','Read a new passage, say why, and choose what a good friend would do.',
   PA('آج حسن کے اسکول میں کھیلوں کا دن تھا۔ سب بچے سفید کپڑے پہن کر میدان میں آئے۔ حسن دوڑ میں دوسرے نمبر پر آیا۔ اس کا دوست گر گیا تو حسن نے اسے اٹھایا۔ استانی نے کہا: شاباش حسن!'),
   CH('الف۔ صحیح جواب چنیں۔',[['آج اسکول میں کیا تھا؟',['کھیلوں کا دن','چھٹی'],0],['حسن دوڑ میں کون سے نمبر پر آیا؟',['پہلے','دوسرے'],1],['استانی نے شاباش کیوں دی؟',['حسن نے دوست کو اٹھایا','حسن سب سے پہلے آیا'],0]]),
   CH('ب۔ کیا کرنا چاہیے؟',[['دوست کی پنسل ٹوٹ گئی۔',['اپنی پنسل دیں','ہنسیں'],0],['کلاس میں کچرا پڑا ہے۔',['چھوڑ دیں','کوڑے دان میں ڈالیں'],1]]),
   WR('ج۔ آپ اچھے دوست کیسے بنتے ہیں؟ ایک جملہ لکھیں۔',['____________________________________'])),
  pg('جانچ: میرا اسکول (۱)|Topic Test: My School (1)','بچہ خود پڑھے۔ بڑے ۱۹ میں سے نمبر دیں۔','Check reading a passage about school and answering questions.',
   SC('۱۹','۸','۹','۱۴','۱۵','۱۹'),
   PA('میرا اسکول میرے گھر کے قریب ہے۔ میں صبح سات بجے وین میں اسکول جاتا ہوں۔ ہماری کلاس میں پچیس بچے ہیں۔ آدھی چھٹی میں ہم لنچ کھاتے ہیں اور جھولے لیتے ہیں۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['اسکول کہاں ہے؟',['گھر کے قریب','شہر سے دور'],0],['بچہ اسکول کیسے جاتا ہے؟',['سائیکل پر','وین میں'],1],['کلاس میں کتنے بچے ہیں؟',['پچیس','پندرہ'],0],['آدھی چھٹی میں بچے کیا کرتے ہیں؟',['سوتے ہیں','لنچ کھاتے اور جھولے لیتے ہیں'],1]]),
   CH('۲۔ صحیح یا غلط؟ (۴ نمبر)',[['بچہ صبح سات بجے اسکول جاتا ہے۔',0],['کلاس میں دس بچے ہیں۔',1],['اسکول میں جھولے ہیں۔',0],['اسکول گھر سے بہت دور ہے۔',1]],SG)),
  pg('جانچ: میرا اسکول (۲)|Topic Test: My School (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check naming school things, telling good habits and writing about school.',
   FP('۳۔ تصویر دیکھیں۔ نام لکھیں۔ (۳ نمبر)',[['books','{{کتاب}}'],['pencil','{{پنسل}}'],['backpack','{{بستہ}}']],3),
   CH('۴۔ اچھی بات یا بری بات؟ (۴ نمبر)',[['استاد کی بات سننا',0],['جھوٹ بولنا',1],['کتاب سنبھال کر رکھنا',0],['دوست کو تنگ کرنا',1]],GB),
   WR('۵۔ اپنے اسکول کے بارے میں دو جملے لکھیں۔ (۴ نمبر)',['____________________________________','____________________________________']),
   HOW),
  pg('الفاظ کی تختی: میرا اسکول اور اچھی باتیں|Word Mat: My School and Good Habits','یہ تختی سامنے رکھیں۔ الفاظ پڑھیں اور اچھی باتیں یاد کریں۔','Know words for school, school things and good habits.',
   CN(['books','pencil','backpack','scissors'],'کتاب، پنسل، بستہ، قینچی۔','اسکول کی چیزیں'),
   NO('<span style="font-size:24px"><b>اسکول</b>: کلاس · میدان · استانی · استاد · اسمبلی · آدھی چھٹی<br><b>چیزیں</b>: کتاب · کاپی · قلم · پنسل · فٹا · بستہ · تختہ سیاہ</span>'),
   CN(['waving-hand','soap','toothbrush'],'سلام کرنا، ہاتھ دھونا، دانت صاف کرنا۔','اچھی باتیں'),
   NO('<b>اچھے بچے</b><br>وقت پر اسکول جاتے ہیں، سچ بولتے ہیں، استاد کی بات مانتے ہیں اور کچرا کوڑے دان میں ڈالتے ہیں۔'),
   BK(['اسکول','استانی','میدان','اچھی بات','بری بات','دوست']))]);
});

/* D51: Grade 1 Urdu topics 9 to 12 (کہانی: شیر آیا شیر آیا؛ سبزیاں، پھل اور بارش؛ سردی کے الفاظ؛ ہفتے کے دن).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],VF=['سبزی','پھل'],WS=['سردی','گرمی'],KL=['گزرا ہوا کل','آنے والا کل'];

 /* ---- Topic 9: کہانی: شیر آیا شیر آیا ---- */
 mo(25,'کہانی پڑھیں',
  CH('صحیح جواب چنیں۔',[['لڑکا کیا چراتا تھا؟',['بکریاں','گائیں'],0],['لڑکے نے پہلی بار شور کیوں مچایا؟',['مذاق میں','ڈر کر'],0],['گاؤں والے پہلی بار کیوں دوڑ کر آئے؟',['لڑکے کی مدد کرنے','کھیلنے'],0],]),
  BK(['شیر','بکری','لڑکا']),
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['lion','{{شیر}}'],['goat','{{بکری}}'],['boy','{{لڑکا}}']],3));
 mo(26,'ترتیب',
  NO('<b>یاد رکھیں</b><br>ہر کہانی کے تین حصے ہوتے ہیں: شروع، درمیان اور آخر۔'),
  CH('یہ بات کہانی کے کس حصے میں ہے؟',[['لڑکا بکریاں چراتا تھا۔',0],['گاؤں والے دوڑ کر آئے مگر شیر نہیں تھا۔',1],['سچ مچ شیر آ گیا اور کوئی نہیں آیا۔',2]],['شروع','درمیان','آخر']),
  );
 mo(27,'سبق',
  CN(['boy','lion'],'لڑکے نے مذاق میں جھوٹ بولا تھا۔ اس لیے جب سچ مچ شیر آیا تو کسی نے اس کی بات کا یقین نہیں کیا۔','جھوٹ کا نقصان'),
  CH('صحیح یا غلط؟',[['جھوٹ بولنے سے لوگ ہماری بات کا یقین نہیں کرتے۔',0],['مذاق میں جھوٹ بولنا ٹھیک ہے۔',1],['سچ بولنے والے پر سب بھروسا کرتے ہیں۔',0],['گاؤں والے پہلی بار بھی نہیں آئے تھے۔',1]],SG),
  );
 addPages(S,'کہانی: شیر آیا شیر آیا',[
  pg('آسان مشق ★: شیر آیا شیر آیا|The Boy Who Cried Lion Warm-up ★','بڑے کے ساتھ کہانی دوبارہ سنیں اور لفظ بولیں۔','Trace and write story words and match them, with help.',
   CN(['boy','goat','lion'],'ایک لڑکا بکریاں چراتا تھا۔ اس نے مذاق میں جھوٹ بولا: شیر آیا! شیر آیا!','کہانی'),
   TR('الف۔ لفظ پر لکھیں۔',['شیر'],4),
   BK(['شیر','بکری','لڑکا']),
   FP('ب۔ تصویر دیکھیں۔ لفظ لکھیں۔',[['lion','{{شیر}}'],['goat','{{بکری}}'],['boy','{{لڑکا}}']],3),
   MA('ج۔ ملائیں۔',['شیر','بکری','لڑکا'],['جنگل کا جانور','گھاس کھاتی ہے','بکریاں چراتا تھا'])),
  pg('مشکل مشق ★★★: شیر آیا شیر آیا|The Boy Who Cried Lion Challenge ★★★','نئی کہانی خود پڑھیں اور سوچ کر جواب دیں۔','Read a new story about telling the truth, answer and give your own idea.',
   PA('بلال نے اسکول کا کام نہیں کیا۔ استانی نے پوچھا تو اس نے کہا: میری کاپی گم ہو گئی۔ اگلے دن کاپی اس کے بستے سے نکل آئی۔ بلال کو شرم آئی۔ اس نے استانی کو سچ بتایا اور معافی مانگی۔ استانی نے کہا: سچ بتانا بہادری ہے۔'),
   CH('الف۔ صحیح جواب چنیں۔',[['بلال نے کیا کام نہیں کیا؟',['اسکول کا کام','گھر کی صفائی'],0],['کاپی کہاں سے نکلی؟',['بستے سے','میز کے نیچے سے'],0],['آخر میں بلال نے کیا کیا؟',['سچ بتایا اور معافی مانگی','پھر جھوٹ بولا'],0]]),
   CH('ب۔ صحیح یا غلط؟',[['بلال کی کاپی سچ مچ گم ہو گئی تھی۔',1],['استانی نے کہا کہ سچ بتانا بہادری ہے۔',0],['بلال اور چرواہا لڑکا دونوں نے جھوٹ بولا۔',0]],SG),
   WR('ج۔ اگر چرواہا لڑکا سچ بولتا تو کیا ہوتا؟ ایک جملہ لکھیں۔',['____________________________________'])),
  pg('جانچ: شیر آیا شیر آیا (۱)|Topic Test: The Boy Who Cried Lion (1)','بچہ خود پڑھے۔ بڑے ۲۰ میں سے نمبر دیں۔','Check remembering what happens in the story.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['لڑکا کیا کرتا تھا؟',['بکریاں چراتا تھا','اسکول جاتا تھا'],0],['لڑکا کیا چلایا؟',['شیر آیا!','بارش آئی!'],0],['پہلی بار گاؤں والوں کو کیا ملا؟',['کوئی شیر نہیں','ایک بڑا شیر'],0],['آخر میں مدد کو کون آیا؟',['سب گاؤں والے','کوئی نہیں'],1]]),
   CH('۲۔ صحیح یا غلط؟ (۴ نمبر)',[['لڑکے نے سچ مچ شیر دیکھ کر پہلی بار شور مچایا۔',1],['گاؤں والے پہلی بار دوڑ کر آئے۔',0],['دوسری بار کسی نے لڑکے کا یقین نہیں کیا۔',0],['اس کہانی کا سبق ہے کہ سچ بولو۔',0]],SG)),
  pg('جانچ: شیر آیا شیر آیا (۲)|Topic Test: The Boy Who Cried Lion (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check the order of the story, story words and writing the lesson.',
   F('۳۔ ترتیب سے نمبر لکھیں۔ (۴ نمبر)',['{{۲}} لڑکے نے مذاق میں شور مچایا۔','{{۴}} کوئی مدد کو نہیں آیا۔','{{۱}} لڑکا بکریاں چراتا تھا۔','{{۳}} سچ مچ شیر آ گیا۔'],1,1),
   MA('۴۔ لفظ کو معنی سے ملائیں۔ (۴ نمبر)',['چرواہا','گاؤں','مذاق','مدد'],['جانور چرانے والا','چھوٹی بستی','ہنسی کی بات','کسی کا کام کر دینا']),
   WR('۵۔ اس کہانی کا سبق ایک جملے میں لکھیں۔ (۴ نمبر)',['____________________________________']),
   HOW),
  pg('الفاظ کی تختی: شیر آیا شیر آیا|Word Mat: The Boy Who Cried Lion','یہ تختی سامنے رکھیں۔ الفاظ پڑھیں اور کہانی اپنے لفظوں میں سنائیں۔','Know the story words, the three parts of a story and its lesson.',
   CN(['boy','goat','lion'],'لڑکا، بکری، شیر۔','کہانی کے کردار'),
   NO('<span style="font-size:26px"><b>الفاظ</b>: چرواہا · بکریاں · گاؤں · شیر · مذاق · شور · مدد · سچ · جھوٹ · سچ مچ</span>'),
   NO('<b>کہانی کے حصے</b><br>شروع: لڑکا بکریاں چراتا تھا۔ &nbsp; درمیان: اس نے مذاق میں شور مچایا۔ &nbsp; آخر: سچ مچ شیر آیا اور کوئی نہیں آیا۔'),
   NO('<b>سبق</b><br>ہمیشہ سچ بولیں۔ جھوٹ بولنے والے کی بات کا کوئی یقین نہیں کرتا۔'),
   NO('<b>جملوں میں</b><br>چرواہا بکریاں چراتا ہے۔ &nbsp; گاؤں ایک چھوٹی بستی ہے۔ &nbsp; سچ بولنا اچھی بات ہے۔'),
   NO('<b>بات کریں</b><br>لڑکے نے شور کیوں مچایا؟ گاؤں والے دوسری بار کیوں نہیں آئے؟ آپ نے کب سچ بولا؟'),
   BK(['سچ','جھوٹ','شروع','درمیان','آخر','سبق']))]);

 /* ---- Topic 10: سبزیاں، پھل اور بارش ---- */
 mo(28,'سبزی یا پھل؟',
  BK(['گاجر','ٹماٹر','انگور']),
  FP('تصویر دیکھیں۔ نام لکھیں۔',[['carrot','{{گاجر}}'],['tomato','{{ٹماٹر}}'],['grapes','{{انگور}}']],3),
  CH('یہ سبزی ہے یا پھل؟',[['پالک',0],['تربوز',1]],VF));
 mo(29,'رنگ ملائیں',
  BK(['نارنجی','پیلا','سبز','جامنی','لال']),
  FP('تصویر دیکھیں۔ رنگ لکھیں۔',[['carrot','گاجر {{نارنجی}} ہے۔'],['banana','کیلا {{پیلا}} ہے۔'],['leafy-green','پالک {{سبز}} ہے۔'],['eggplant','بینگن {{جامنی}} ہے۔']],2),
  CH('صحیح رنگ چنیں۔',[['ٹماٹر کس رنگ کا ہوتا ہے؟',['لال','نیلا'],0],['لیموں کس رنگ کا ہوتا ہے؟',['پیلا','کالا'],0]]));
 mo(30,'بارش',
  CN(['cloud-with-rain','umbrella-with-rain-drops'],'بادلوں سے پانی کے قطرے گرتے ہیں تو بارش ہوتی ہے۔ بارش میں ہم چھتری لے کر باہر جاتے ہیں۔','بارش'),
  BK(['بادل','چھتری','کشتی']),
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['cloud-with-rain','{{بادل}}'],['umbrella-with-rain-drops','{{چھتری}}'],['sailboat','{{کشتی}}']],3));
 addPages(S,'سبزیاں، پھل اور بارش',[
  pg('آسان مشق ★: سبزیاں، پھل اور بارش|Vegetables, Fruit and Rain Warm-up ★','بڑے کے ساتھ ہر چیز کا نام بولیں۔','Trace and name easy vegetables and fruits and match their colours, with help.',
   CN(['carrot','red-apple'],'گاجر سبزی ہے۔ سیب پھل ہے۔','سبزی اور پھل'),
   TR('الف۔ لفظ پر لکھیں۔',['آم'],4),
   BK(['کیلا','گاجر','سیب']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['banana','{{کیلا}}'],['carrot','{{گاجر}}'],['red-apple','{{سیب}}']],3),
   MA('ج۔ رنگ سے ملائیں۔',['کیلا','سیب','پالک'],['پیلا','لال','سبز'])),
  pg('مشکل مشق ★★★: سبزیاں، پھل اور بارش|Vegetables, Fruit and Rain Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, check facts and read a new passage.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['آلو','گاجر','آم'],2],['',['کیلا','انگور','بھنڈی'],2]]),
   CH('ب۔ صحیح یا غلط؟',[['لیموں کھٹا ہوتا ہے۔',0],['بارش بادلوں سے ہوتی ہے۔',0],['بینگن پیلا ہوتا ہے۔',1],['بارش سے پودوں کو پانی ملتا ہے۔',0]],SG),
   PA('ہمارے صحن میں امرود کا ایک درخت ہے۔ ساون میں خوب بارش ہوئی۔ درخت پر بہت سے امرود لگے۔ دادی نے امرود توڑ کر سب کو دیے۔'),
   CH('ج۔ صحیح جواب چنیں۔',[['صحن میں کس کا درخت ہے؟',['امرود کا','آم کا'],0],['امرود کس نے توڑے؟',['دادی نے','ابو نے'],0]])),
  pg('جانچ: سبزیاں، پھل اور بارش (۱)|Topic Test: Vegetables, Fruit and Rain (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check sorting and naming vegetables and fruits.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   SO('۱۔ لفظوں کو صحیح خانے میں لکھیں۔ (۶ نمبر)',VF,['مٹر','کیلا','پالک','انگور','گاجر','آم'],[0,1,0,1,0,1]),
   BK(['ٹماٹر','آلو','سیب','تربوز','بینگن','لیموں']),
   FP('۲۔ تصویر دیکھیں۔ نام لکھیں۔ (۶ نمبر)',[['tomato','{{ٹماٹر}}'],['potato','{{آلو}}'],['red-apple','{{سیب}}'],['watermelon','{{تربوز}}'],['eggplant','{{بینگن}}'],['lemon','{{لیموں}}']],3)),
  pg('جانچ: سبزیاں، پھل اور بارش (۲)|Topic Test: Vegetables, Fruit and Rain (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check colours and reading about rain.',
   MA('۳۔ رنگ سے ملائیں۔ (۴ نمبر)',['کیلا','پالک','بینگن','گاجر'],['پیلا','سبز','جامنی','نارنجی']),
   PA('صبح سے بادل گرج رہے تھے۔ دوپہر کو تیز بارش ہوئی۔ زینب نے چھتری لی اور برآمدے میں کھڑی ہو گئی۔ بارش کے بعد آسمان پر قوس قزح نکلی۔'),
   CH('۴۔ صحیح جواب چنیں۔ (۴ نمبر)',[['بارش کب ہوئی؟',['دوپہر کو','رات کو'],0],['زینب نے کیا لیا؟',['چھتری','کشتی'],0],['زینب کہاں کھڑی ہوئی؟',['برآمدے میں','چھت پر'],0],['بارش کے بعد آسمان پر کیا نکلا؟',['قوس قزح','چاند'],0]]),
   HOW),
  pg('الفاظ کی تختی: سبزیاں، پھل اور بارش|Word Mat: Vegetables, Fruit and Rain','یہ تختی سامنے رکھیں۔ ہر نام پڑھیں اور تصویر پر انگلی رکھیں۔','Know the names of vegetables, fruits, colours and rain words.',
   CN(['carrot','potato','tomato','eggplant'],'گاجر، آلو، ٹماٹر، بینگن۔','سبزیاں'),
   CN(['banana','red-apple','grapes','watermelon'],'کیلا، سیب، انگور، تربوز۔','پھل'),
   NO('<span style="font-size:24px"><b>سبزیاں</b>: آلو · گاجر · ٹماٹر · پالک · بینگن · بھنڈی · مٹر<br><b>پھل</b>: آم · سیب · کیلا · انگور · تربوز · امرود · مالٹا<br><b>رنگ</b>: لال · پیلا · سبز · جامنی · نارنجی</span>'),
   CN(['cloud-with-rain','umbrella-with-rain-drops','rainbow'],'بادل، چھتری، قوس قزح۔ بارش کے بعد موسم ٹھنڈا ہو جاتا ہے۔','بارش'),
   BK(['سبزی','پھل','رنگ','بارش','بادل','چھتری']))]);

 /* ---- Topic 11: سردی کے الفاظ ---- */
 mo(31,'سردی آ گئی',
  CH('اور بتائیں: صحیح یا غلط؟',[['دسمبر اور جنوری میں سردی ہوتی ہے۔',0],['سردیوں میں ہم آئس کریم زیادہ کھاتے ہیں۔',1]],SG),
  BK(['برف','دھند','آگ']),
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['snowflake','{{برف}}'],['fog','{{دھند}}'],['fire','{{آگ}}']],3));
 mo(32,'گرم کپڑے',
  MA('کپڑے کو جگہ سے ملائیں۔',['مفلر','دستانے','موزے','ٹوپی'],['گلے میں','ہاتھوں میں','پاؤں میں','سر پر']),
  CH('سردی میں کیا پہنیں؟',[['',['سویٹر','بنیان'],0],['',['چپل','جوتے اور موزے'],1],['',['کوٹ','نیکر'],0]]));
 mo(33,'معنی ملائیں',
  BK(['برف','دھند','دھوپ','ٹھنڈ']),
  F('خالی جگہ پُر کریں۔',['سردیوں میں {{دھوپ}} اچھی لگتی ہے۔','پہاڑوں پر {{برف}} پڑتی ہے۔','{{دھند}} میں دور کی چیزیں نظر نہیں آتیں۔','باہر بہت {{ٹھنڈ}} ہے، سویٹر پہن لو۔'],1,1),
  FP('تصویر دیکھیں۔ لفظ لکھیں۔',[['snowflake','{{برف}}'],['fog','{{دھند}}'],['sun','{{دھوپ}}']],3));
 mo(34,'سردیوں کی صبح',
  CH('صحیح یا غلط؟',[['صبح ہر طرف دھوپ ہوتی ہے۔',1],['ہم سویٹر اور ٹوپی پہن کر اسکول جاتے ہیں۔',0],['شام کو سب آگ کے پاس بیٹھتے ہیں۔',0]],SG),
  F('کہانی سے ڈھونڈ کر لکھیں۔',['ایک مہینے کا نام: {{دسمبر}}','پہننے کی دو چیزیں: {{سویٹر}} اور {{ٹوپی}}','کھانے کی ایک چیز: {{مونگ پھلی}}'],1,1));
 mo(35,'سردی یا گرمی؟',
  CP('تصویر دیکھیں۔ سردی یا گرمی پر دائرہ لگائیں۔',[['snowflake','برف',0],['soft-ice-cream','آئس کریم',1],['scarf','مفلر',0],['watermelon','تربوز',1]],WS),
  CH('یہ کس موسم میں ہوتا ہے؟',[['ہم گاجر کا حلوہ کھاتے ہیں۔',0],['ہم پنکھا چلاتے ہیں۔',1]],WS));
 mo(36,'جملے پورے کریں',
  BK(['آگ','ٹھنڈا','سویٹر']),
  F('اور جملے پورے کریں۔',['ہم {{آگ}} کے پاس بیٹھ کر ہاتھ گرم کرتے ہیں۔','سردی میں نل کا پانی بہت {{ٹھنڈا}} ہوتا ہے۔','امی نے مجھے نیا {{سویٹر}} دیا۔'],1,1),
  WR('سردی کے دو لفظوں سے اپنے جملے بنائیں۔',['____________________________________','____________________________________']));
 mo(37,'الٹ الفاظ',
  MA('ہر لفظ کو اس کے الٹ سے ملائیں۔',['گیلا','اندر','موٹا','جلدی','اوپر'],['سوکھا','باہر','پتلا','دیر','نیچے']),
  BK(['چھوٹے','ٹھنڈی','اندھیرا']),
  F('الٹ لفظ لکھیں۔',['گرمیوں میں دن لمبے ہوتے ہیں، سردیوں میں دن {{چھوٹے}} ہوتے ہیں۔','چائے گرم ہے، برف {{ٹھنڈی}} ہے۔','دن میں روشنی ہوتی ہے، رات کو {{اندھیرا}} ہوتا ہے۔'],1,1));
 mo(38,'برف والے شہر',
  BK(['پہاڑی','برف','آدمی']),
  F('خالی جگہ پُر کریں۔',['مری اور ناران {{پہاڑی}} شہر ہیں۔','سردیوں میں وہاں {{برف}} پڑتی ہے۔','بچے برف کا {{آدمی}} بناتے ہیں۔'],1,1),
  CH('برف کیسی ہوتی ہے؟',[['',['ٹھنڈی اور سفید','گرم اور کالی'],0]]));
 mo(39,'ایک اور دو',
  F('اور لکھیں۔',['ایک انڈا، دو {{انڈے}}','ایک رضائی، دو {{رضائیاں}}','ایک کوٹ، دو {{کوٹ}}','ایک کہانی، دو {{کہانیاں}}'],2,1),
  CH('ایک یا بہت سے؟',[['ٹوپی',0],['ٹوپیاں',1],['انڈا',0],['انڈے',1],['رضائی',0],['رضائیاں',1]],['ایک','بہت سے']));
 mo(40,'میری سردی',
  WR('سردی کی تین چیزوں کے نام لکھیں۔',['۱۔ __________ &nbsp; ۲۔ __________ &nbsp; ۳۔ __________']),
  CH('صحیح یا غلط؟',[['سردی میں گرم کپڑے پہننے چاہئیں۔',0],['سردی میں ننگے پاؤں باہر کھیلنا اچھا ہے۔',1]],SG));
 addPages(S,'سردی کے الفاظ',[
  pg('آسان مشق ★: سردی کے الفاظ|Winter Words Warm-up ★','بڑے کے ساتھ سردی کی چیزوں کے نام بولیں۔','Trace and name easy winter words and sort winter and summer things, with help.',
   CN(['snowflake','scarf'],'سردی میں موسم ٹھنڈا ہوتا ہے۔ ہم مفلر اور دستانے پہنتے ہیں۔','سردی'),
   TR('الف۔ لفظ پر لکھیں۔',['برف'],4),
   BK(['مفلر','دستانے','موزے']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['scarf','{{مفلر}}'],['gloves','{{دستانے}}'],['socks','{{موزے}}']],3),
   CH('ج۔ سردی یا گرمی؟',[['رضائی',0],['پنکھا',1],['سویٹر',0]],WS)),
  pg('مشکل مشق ★★★: سردی کے الفاظ|Winter Words Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, check facts, write plurals and opposites.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['سویٹر','کوٹ','نیکر'],2],['',['رضائی','کمبل','پنکھا'],2],['',['دسمبر','جنوری','جون'],2]]),
   CH('ب۔ صحیح یا غلط؟',[['دھند میں گاڑی آہستہ چلانی چاہیے۔',0],['برف دھوپ میں پگھل جاتی ہے۔',0],['کراچی میں سردیوں میں بہت برف پڑتی ہے۔',1]],SG),
   F('ج۔ لکھیں۔',['ایک دستانہ، تین {{دستانے}}','ایک ٹوپی، چار {{ٹوپیاں}}','ٹھنڈا کا الٹ {{گرم}}','سردی کا الٹ {{گرمی}}'],2,1),
   WR('د۔ سردیوں میں آپ کو کیا اچھا لگتا ہے؟ کیوں؟',['____________________________________'])),
  pg('جانچ: سردی کے الفاظ (۱)|Topic Test: Winter Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check naming winter clothes and knowing winter words.',
   SC('۲۲','۱۰','۱۱','۱۶','۱۷','۲۲'),
   BK(['مفلر','کوٹ','دستانے','موزے','چائے','مونگ پھلی']),
   FP('۱۔ تصویر دیکھیں۔ نام لکھیں۔ (۶ نمبر)',[['scarf','{{مفلر}}'],['coat','{{کوٹ}}'],['gloves','{{دستانے}}'],['socks','{{موزے}}'],['hot-beverage','{{چائے}}'],['peanuts','{{مونگ پھلی}}']],3),
   MA('۲۔ لفظ کو معنی سے ملائیں۔ (۴ نمبر)',['برف','دھند','ٹھنڈ','دھوپ'],['snow','fog','cold','sunshine'])),
  pg('جانچ: سردی کے الفاظ (۲)|Topic Test: Winter Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check sorting winter and summer things, plurals and opposites.',
   SO('۳۔ لفظوں کو صحیح خانے میں لکھیں۔ (۶ نمبر)',WS,['کمبل','تربوز','مفلر','پنکھا','رضائی','آئس کریم'],[0,1,0,1,0,1]),
   F('۴۔ لکھیں۔ (۶ نمبر)',['ایک موزہ، دو {{موزے}}','ایک ٹوپی، دو {{ٹوپیاں}}','ایک انڈا، دو {{انڈے}}','ٹھنڈا کا الٹ {{گرم}}','دن کا الٹ {{رات}}','سردی کا الٹ {{گرمی}}'],2,1),
   HOW),
  pg('الفاظ کی تختی: سردی کے الفاظ|Word Mat: Winter Words','یہ تختی سامنے رکھیں۔ ہر لفظ پڑھیں اور جملے میں بولیں۔','Know winter clothes, weather words, plurals and opposites.',
   CN(['scarf','coat','gloves','socks'],'مفلر، کوٹ، دستانے، موزے۔','گرم کپڑے'),
   NO('<span style="font-size:24px"><b>موسم</b>: سردی · ٹھنڈ · برف · دھند · دھوپ<br><b>چیزیں</b>: رضائی · کمبل · سویٹر · ٹوپی · آگ · چائے · مونگ پھلی · گاجر کا حلوہ</span>'),
   CN(['snowman-without-snow','mountain'],'مری اور ناران میں سردیوں میں برف پڑتی ہے۔','برف'),
   NO('<b>ایک اور بہت سے</b>: دستانہ، دستانے · موزہ، موزے · ٹوپی، ٹوپیاں · کمبل، کمبل<br><b>الٹ</b>: سردی، گرمی · ٹھنڈا، گرم · دن، رات'),
   BK(['سردی','گرم کپڑے','برف','دھند','الٹ','جمع']))]);

 /* ---- Topic 12: ہفتے کے دن ---- */
 mo(41,'سات دن',
  TR('دن کے نام پر لکھیں۔',['منگل'],3),
  CH('کیا یہ دن کا نام ہے؟',[['جمعہ',0],['دسمبر',1],['سردی',1]],['ہاں','نہیں']));
 mo(42,'دنوں کی ترتیب',
  F('اگلے دو دن لکھیں۔',['بدھ، جمعرات، {{جمعہ}}، {{ہفتہ}}','ہفتہ، اتوار، {{پیر}}، {{منگل}}','جمعرات، جمعہ، {{ہفتہ}}، {{اتوار}}'],1,1),
  NO('<b>یاد رکھیں</b><br>اتوار کے بعد پھر سے پیر آتا ہے۔ دن ایک گول چکر کی طرح چلتے ہیں۔'),
  WR('ساتوں دن ترتیب سے لکھیں۔ پیر سے شروع کریں۔',['____________________________________','____________________________________']));
 mo(43,'دن ملائیں',
  F('انگریزی نام دیکھ کر اردو نام لکھیں۔',['Friday = {{جمعہ}}','Sunday = {{اتوار}}','Tuesday = {{منگل}}','Thursday = {{جمعرات}}'],2,1),
  CH('صحیح یا غلط؟',[['Monday کو اردو میں پیر کہتے ہیں۔',0],['Saturday کو اردو میں بدھ کہتے ہیں۔',1]],SG));
 mo(44,'پہلے اور بعد',
  CH('صحیح دن چنیں۔',[['بدھ کے بعد',['جمعرات','منگل'],0],['اتوار کے بعد',['پیر','ہفتہ'],0],['منگل سے پہلے',['پیر','بدھ'],0],['جمعہ کے بعد',['ہفتہ','جمعرات'],0]]),
  F('بیچ کا دن لکھیں۔',['جمعرات اور ہفتہ کے بیچ میں {{جمعہ}} ہے۔','اتوار اور منگل کے بیچ میں {{پیر}} ہے۔','بدھ اور جمعہ کے بیچ میں {{جمعرات}} ہے۔'],1,1));
 mo(45,'حمزہ کا ہفتہ',
  CH('صحیح یا غلط؟',[['حمزہ اتوار کو اسکول جاتا ہے۔',1],['حمزہ پانچ دن اسکول جاتا ہے۔',0],['ہفتے کو حمزہ دادی کے گھر جاتا ہے۔',0]],SG),
  WR('آپ اتوار کو کیا کرتے ہیں؟',['اتوار کو میں ____________________ ۔']));
 mo(46,'دن یا مہینہ؟',
  NO('<b>یاد رکھیں</b><br>ایک ہفتے میں سات دن ہوتے ہیں۔ ایک سال میں بارہ مہینے ہوتے ہیں۔'),
  CH('صحیح یا غلط؟',[['جنوری ایک مہینہ ہے۔',0],['منگل ایک مہینہ ہے۔',1],['ایک سال میں بارہ مہینے ہوتے ہیں۔',0],['اگست ایک دن کا نام ہے۔',1]],SG));
 mo(47,'صبح سے رات تک',
  MA('کام کو وقت سے ملائیں۔',['ناشتہ کرنا','دھوپ تیز ہونا','سورج ڈوبنا','سونا'],['صبح','دوپہر','شام','رات']),
  CH('صحیح یا غلط؟',[['رات کو سورج نکلتا ہے۔',1],['صبح ہم ناشتہ کرتے ہیں۔',0],['شام کے بعد رات آتی ہے۔',0]],SG));
 mo(48,'آج اور کل',
  F('اور لکھیں۔',['آج بدھ ہے۔ آنے والا کل {{جمعرات}} ہوگا۔','آج ہفتہ ہے۔ گزرا ہوا کل {{جمعہ}} تھا۔','آج منگل ہے۔ گزرا ہوا کل {{پیر}} تھا۔'],1,1),
  CH('یہاں کل کا کون سا مطلب ہے؟',[['کل میں نے پارک میں کھیلا۔',0],['کل ہم نانی کے گھر جائیں گے۔',1],['کل بارش ہوئی تھی۔',0],['کل اسکول میں ٹیسٹ ہوگا۔',1]],KL));
 mo(49,'گنتی کریں',
  WP('پڑھیں اور جواب لکھیں۔',['سارہ پیر، بدھ اور جمعہ کو کہانی پڑھتی ہے۔ وہ ہفتے میں {{تین}} دن کہانی پڑھتی ہے۔','احمد ہفتے میں تین دن تیرنے جاتا ہے۔ باقی {{چار}} دن وہ نہیں جاتا۔','ہفتہ اور اتوار کو چھٹی ہے۔ ہفتے میں {{دو}} دن چھٹی ہے۔']),
  CH('کتنے دن؟',[['پیر سے بدھ تک',['تین','دو'],0],['جمعہ سے اتوار تک',['تین','چار'],0]]));
 mo(50,'میرا پسندیدہ دن',
  WR('ہر دن کا ایک کام لکھیں۔',['پیر: ______________ &nbsp; منگل: ______________','بدھ: ______________ &nbsp; جمعرات: ______________','جمعہ: ______________ &nbsp; ہفتہ: ______________','اتوار: ______________']));
 addPages(S,'ہفتے کے دن',[
  pg('آسان مشق ★: ہفتے کے دن|Days of the Week Warm-up ★','بڑے کے ساتھ دنوں کے نام ترتیب سے بولیں۔','Trace day names, fill the missing day and match Urdu and English names, with help.',
   CN(['spiral-calendar','calendar'],'ہفتے میں سات دن ہوتے ہیں: پیر، منگل، بدھ، جمعرات، جمعہ، ہفتہ، اتوار۔','سات دن'),
   TR('الف۔ لفظ پر لکھیں۔',['جمعہ'],4),
   BK(['منگل','ہفتہ']),
   F('ب۔ خالی جگہ میں دن لکھیں۔',['پیر، {{منگل}}، بدھ','جمعہ، {{ہفتہ}}، اتوار'],1,1),
   MA('ج۔ ملائیں۔',['پیر','جمعہ','اتوار'],['Monday','Friday','Sunday'])),
  pg('مشکل مشق ★★★: ہفتے کے دن|Days of the Week Challenge ★★★','غور سے پڑھیں اور گن کر جواب دیں۔','Count days forward and back, check facts and solve day problems.',
   CH('الف۔ صحیح دن چنیں۔',[['آج منگل ہے۔ دو دن بعد کون سا دن ہوگا؟',['جمعرات','بدھ'],0],['آج ہفتہ ہے۔ دو دن پہلے کون سا دن تھا؟',['جمعرات','جمعہ'],0],['آج جمعہ ہے۔ تین دن بعد کون سا دن ہوگا؟',['پیر','اتوار'],0]]),
   CH('ب۔ صحیح یا غلط؟',[['ہفتہ ایک دن کا نام بھی ہے اور سات دنوں کو بھی ہفتہ کہتے ہیں۔',0],['بدھ، جمعرات کے بعد آتا ہے۔',1],['دو ہفتوں میں چودہ دن ہوتے ہیں۔',0]],SG),
   WP('ج۔ پڑھیں اور جواب لکھیں۔',['سارہ ہر پیر اور جمعرات کو تیرنے جاتی ہے۔ دو ہفتوں میں وہ {{چار}} بار تیرنے جائے گی۔','آج بدھ ہے۔ علی کی سالگرہ سات دن بعد ہے۔ سالگرہ {{بدھ}} کو ہوگی۔'])),
  pg('جانچ: ہفتے کے دن (۱)|Topic Test: Days of the Week (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check the order of days and the day before and after.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   BK(['منگل','جمعرات','ہفتہ','پیر','بدھ','اتوار']),
   F('۱۔ خالی جگہ میں دن لکھیں۔ (۶ نمبر)',['پیر، {{منگل}}، بدھ','بدھ، {{جمعرات}}، جمعہ','جمعہ، {{ہفتہ}}، اتوار','اتوار، {{پیر}}، منگل','منگل، {{بدھ}}، جمعرات','ہفتہ، {{اتوار}}، پیر'],2,1),
   CH('۲۔ صحیح دن چنیں۔ (۴ نمبر)',[['جمعہ سے پہلے',['جمعرات','ہفتہ'],0],['پیر کے بعد',['اتوار','منگل'],1],['ہفتہ کے بعد',['اتوار','جمعہ'],0],['بدھ سے پہلے',['جمعرات','منگل'],1]])),
  pg('جانچ: ہفتے کے دن (۲)|Topic Test: Days of the Week (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check Urdu and English day names, the two meanings of کل and day facts.',
   MA('۳۔ ملائیں۔ (۴ نمبر)',['بدھ','ہفتہ','منگل','جمعرات'],['Wednesday','Saturday','Tuesday','Thursday']),
   CH('۴۔ یہاں کل کا کون سا مطلب ہے؟ (۴ نمبر)',[['کل میں نے کیک کھایا۔',0],['کل ہم چڑیا گھر جائیں گے۔',1],['کل ابو دفتر نہیں گئے تھے۔',0],['کل چھٹی ہوگی۔',1]],KL),
   F('۵۔ لکھیں۔ (۲ نمبر)',['ہفتے میں {{سات}} دن ہیں۔','اتوار کے بعد {{پیر}} ہے۔'],2,1),
   HOW),
  pg('الفاظ کی تختی: ہفتے کے دن|Word Mat: Days of the Week','یہ تختی سامنے رکھیں۔ دن ترتیب سے پڑھیں۔','Know the seven days in order with English names, parts of the day and the two meanings of کل.',
   NO('<span style="font-size:24px">پیر (Monday) · منگل (Tuesday) · بدھ (Wednesday) · جمعرات (Thursday)<br>جمعہ (Friday) · ہفتہ (Saturday) · اتوار (Sunday)</span>'),
   CN(['sunrise','sun','sunset','crescent-moon'],'صبح، دوپہر، شام، رات۔','دن کے حصے'),
   NO('<b>کل کے دو مطلب</b><br>گزرا ہوا کل: کل بارش ہوئی تھی۔ &nbsp; آنے والا کل: کل بارش ہوگی۔'),
   NO('<b>یاد رکھیں</b><br>ایک ہفتے میں سات دن۔ دو ہفتوں میں چودہ دن۔ ایک سال میں بارہ مہینے۔'),
   NO('<b>روز پوچھیں</b><br>آج کون سا دن ہے؟ &nbsp; گزرا ہوا کل کون سا دن تھا؟ &nbsp; آنے والا کل کون سا دن ہوگا؟'),
   BK(['ہفتہ','دن','آج','کل','پہلے','بعد']))]);
});

/* D52: Grade 1 Urdu topics 13 and 14 (الٹ الفاظ؛ واحد اور جمع).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'],WJ=['واحد','جمع'];

 /* ---- Topic 13: الٹ الفاظ ---- */
 mo(51,'الٹ کیا ہے؟',
  BK(['رات','نیچے','اداس']),
  FP('تصویر دیکھیں۔ الٹ لفظ لکھیں۔',[['sun','دن کا الٹ {{رات}}'],['up-arrow','اوپر کا الٹ {{نیچے}}'],['smiling-face','خوش کا الٹ {{اداس}}']],3));
 mo(52,'جوڑے ملائیں',
  MA('اور ملائیں۔',['کھلا','گیلا','ہلکا','آنا','صبح'],['بند','سوکھا','بھاری','جانا','شام']),
  BK(['دور','کڑوا','جھوٹ']),
  F('جوڑی پوری کریں۔',['نزدیک، {{دور}}','میٹھا، {{کڑوا}}','سچ، {{جھوٹ}}'],3,1));
 mo(53,'تصویر دیکھیں',
  BK(['تیز','گرم','ٹھنڈی']),
  FP('اور تصویریں دیکھیں۔',[['rabbit','خرگوش {{تیز}} بھاگتا ہے۔'],['fire','آگ {{گرم}} ہے۔'],['ice','برف {{ٹھنڈی}} ہے۔']],3),
  CH('بڑا جانور یا چھوٹا جانور؟',[['اونٹ',0],['چیونٹی',1]],['بڑا جانور','چھوٹا جانور']));
 mo(54,'گرم یا ٹھنڈا؟',
  CH('یہ گرم ہے یا ٹھنڈا؟',[['ابلتا ہوا پانی',0],['فریج کا پانی',1],['قلفی',1]],['گرم','ٹھنڈا']),
  BK(['سردی','ٹھنڈا']),
  F('الٹ لکھیں۔',['گرمی کا الٹ {{سردی}}','گرم کا الٹ {{ٹھنڈا}}'],2,1));
 mo(55,'الٹ چنیں',
  CH('اور الٹ چنیں۔',[['اونچا',['نیچا','موٹا'],0],['گیلا',['گندا','سوکھا'],1],['آگے',['پیچھے','اوپر'],0],['بھاری',['بڑا','ہلکا'],1],['کھلا',['بند','نیا'],0]]));
 mo(56,'جملے پورے کریں',
  BK(['باہر','پرانا','شام','کڑوا']),
  F('اور جملے پورے کریں۔',['بلی اندر ہے، کتا {{باہر}} ہے۔','میرا بستہ نیا ہے، بھائی کا بستہ {{پرانا}} ہے۔','صبح ہم اسکول جاتے ہیں، {{شام}} کو کھیلتے ہیں۔','آم میٹھا ہے، کریلا {{کڑوا}} ہے۔'],1,1),
  WR('اوپر اور نیچے سے ایک جملہ بنائیں۔',['____________________________________']));
 mo(57,'کچھوا اور خرگوش',
  CH('صحیح یا غلط؟',[['کچھوا دوڑ میں سو گیا۔',1],['خرگوش تیز بھاگتا تھا۔',0]],SG),
  BK(['آہستہ','پیچھے','جاگنا','ہارنا']),
  F('کہانی کے لفظوں کا الٹ لکھیں۔',['تیز کا الٹ {{آہستہ}}','آگے کا الٹ {{پیچھے}}','سونا کا الٹ {{جاگنا}}','جیتنا کا الٹ {{ہارنا}}'],2,1));
 mo(58,'الٹ لکھیں',
  BK(['رات','رونا','جھوٹ','دور','خالی','پیچھے']),
  F('اور لکھیں۔',['دن کا الٹ {{رات}}','ہنسنا کا الٹ {{رونا}}','سچ کا الٹ {{جھوٹ}}','نزدیک کا الٹ {{دور}}','بھرا کا الٹ {{خالی}}','آگے کا الٹ {{پیچھے}}'],2,1),
  BK(['ہنسنا','نیچے','جوان']),
  FP('تصویر دیکھیں۔ الٹ لکھیں۔',[['crying-face','رونا کا الٹ {{ہنسنا}}'],['up-arrow','اوپر کا الٹ {{نیچے}}'],['old-man','بوڑھا کا الٹ {{جوان}}']],3));
 mo(59,'جوڑی پہچانیں',
  CH('اور بتائیں: کیا یہ الٹ جوڑی ہے؟',[['گیلا، سوکھا',0],['لمبا، اونچا',1],['کھلا، بند',0],['میٹھا، کڑوا',0],['تیز، گرم',1]],HN));
 mo(60,'میرے الٹ الفاظ',
  CN(['sunrise','sunset'],'صبح سورج نکلتا ہے۔ شام کو سورج ڈوبتا ہے۔ صبح اور شام الٹ ہیں۔','صبح اور شام'),
  WR('صبح اور شام آپ کیا کرتے ہیں؟',['صبح میں ____________________ ۔','شام کو میں ____________________ ۔']));
 addPages(S,'الٹ الفاظ',[
  pg('آسان مشق ★: الٹ الفاظ|Opposites Warm-up ★','بڑے کے ساتھ ہر لفظ اور اس کا الٹ بولیں۔','Trace an easy word and write and match simple opposites, with help.',
   CN(['elephant','mouse'],'ہاتھی بڑا ہے۔ چوہا چھوٹا ہے۔ بڑا اور چھوٹا الٹ ہیں۔','الٹ'),
   TR('الف۔ لفظ پر لکھیں۔',['بڑا'],4),
   BK(['رات','ٹھنڈا','نیچے']),
   FP('ب۔ تصویر دیکھیں۔ الٹ لکھیں۔',[['sun','دن، {{رات}}'],['fire','گرم، {{ٹھنڈا}}'],['up-arrow','اوپر، {{نیچے}}']],3),
   MA('ج۔ ملائیں۔',['بڑا','خوش','اندر'],['چھوٹا','اداس','باہر'])),
  pg('مشکل مشق ★★★: الٹ الفاظ|Opposites Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, check facts and use harder opposites in sentences.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['اندر','باہر','لمبا'],2],['',['صاف','گیلا','سوکھا'],0],['',['سچ','میٹھا','جھوٹ'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['ہلکا کا الٹ بھاری ہے۔',0],['شروع کا الٹ ختم ہے۔',0],['نزدیک کا الٹ پاس ہے۔',1]],SG),
   BK(['ہلکا','بند','ختم']),
   F('ج۔ جملے میں الٹ لفظ لکھیں۔',['تھیلا بھاری ہے، غبارہ {{ہلکا}} ہے۔','دروازہ کھلا ہے، کھڑکی {{بند}} ہے۔','سبق صبح شروع ہوا اور دوپہر کو {{ختم}} ہوا۔'],1,1)),
  pg('جانچ: الٹ الفاظ (۱)|Topic Test: Opposites (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check matching and choosing opposites.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   MA('۱۔ الٹ سے ملائیں۔ (۶ نمبر)',['دن','گرم','اوپر','نیا','خوش','بھرا'],['رات','ٹھنڈا','نیچے','پرانا','اداس','خالی']),
   CH('۲۔ صحیح الٹ چنیں۔ (۴ نمبر)',[['اندر',['باہر','اوپر'],0],['صاف',['نیا','گندا'],1],['تیز',['آہستہ','بڑا'],0],['سچ',['اچھا','جھوٹ'],1]])),
  pg('جانچ: الٹ الفاظ (۲)|Topic Test: Opposites (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check using opposites in sentences and spotting opposite pairs.',
   BK(['چھوٹا','ٹھنڈی','پیچھے','کڑوا']),
   F('۳۔ جملے پورے کریں۔ (۴ نمبر)',['ہاتھی بڑا ہے، چوہا {{چھوٹا}} ہے۔','چائے گرم ہے، قلفی {{ٹھنڈی}} ہے۔','علی آگے کھڑا ہے، حسن {{پیچھے}} کھڑا ہے۔','آم میٹھا ہے، کریلا {{کڑوا}} ہے۔'],1,1),
   CH('۴۔ کیا یہ الٹ جوڑی ہے؟ (۴ نمبر)',[['گیلا، سوکھا',0],['بڑا، لمبا',1],['ہنسنا، رونا',0],['صاف، نیا',1]],HN),
   HOW),
  pg('الفاظ کی تختی: الٹ الفاظ|Word Mat: Opposites','یہ تختی سامنے رکھیں۔ ہر جوڑی پڑھیں اور ہاتھ سے کر کے دکھائیں۔','Know common Urdu opposite pairs and use them in sentences.',
   CN(['elephant','mouse'],'بڑا، چھوٹا۔ ہاتھی بڑا ہے، چوہا چھوٹا ہے۔','الٹ یا متضاد'),
   NO('<span style="font-size:24px">دن، رات · گرم، ٹھنڈا · اوپر، نیچے · اندر، باہر · آگے، پیچھے<br>نیا، پرانا · صاف، گندا · خوش، اداس · بھرا، خالی · نزدیک، دور<br>میٹھا، کڑوا · تیز، آہستہ · کھلا، بند · گیلا، سوکھا · ہلکا، بھاری · سچ، جھوٹ</span>'),
   CN(['fire','ice'],'آگ گرم ہے۔ برف ٹھنڈی ہے۔','گرم اور ٹھنڈا'),
   NO('<b>جملوں میں</b><br>بلی اندر ہے، کتا باہر ہے۔ &nbsp; گلاس بھرا ہے، جگ خالی ہے۔ &nbsp; کچھوا آہستہ چلتا ہے، خرگوش تیز بھاگتا ہے۔'),
   NO('<b>یاد رکھیں</b><br>کچھ لفظ چیز کے ساتھ بدلتے ہیں: پانی ٹھنڈا ہے، برف ٹھنڈی ہے۔'),
   BK(['الٹ','متضاد','جوڑی','بڑا','چھوٹا']))]);

 /* ---- Topic 14: واحد اور جمع ---- */
 mo(61,'ایک یا بہت سے؟',
  CP('تصویر دیکھیں۔ واحد یا جمع پر دائرہ لگائیں۔',[['books','کتابیں',1],['cat','بلی',0],['red-apple','سیب',0],['houses','بہت سے گھر',1]],WJ));
 mo(62,'تصویر دیکھیں',
  BK(['گھوڑے','بکریاں','تتلیاں']),
  FP('اور لکھیں۔',[['horse','ایک گھوڑا، چار {{گھوڑے}}'],['goat','ایک بکری، دو {{بکریاں}}'],['butterfly','ایک تتلی، تین {{تتلیاں}}']],3),
  NO('<b>یاد رکھیں</b><br>گھوڑا سے گھوڑے، بکری سے بکریاں، تتلی سے تتلیاں۔'));
 mo(63,'ا اور ہ والے الفاظ',
  BK(['جوتے','غبارے','تارے']),
  FP('تصویر دیکھیں۔ جمع لکھیں۔',[['running-shoe','ایک جوتا، دو {{جوتے}}'],['balloon','ایک غبارہ، تین {{غبارے}}'],['star','ایک تارا، بہت سے {{تارے}}']],3),
  CH('صحیح جمع چنیں۔',[['کیلا',['کیلیں','کیلے'],1],['دروازہ',['دروازے','دروازیں'],0]]));
 mo(64,'ی والے الفاظ',
  BK(['روٹیاں','ٹوپیاں','کاپیاں']),
  FP('تصویر دیکھیں۔ جمع لکھیں۔',[['flatbread','ایک روٹی، تین {{روٹیاں}}'],['billed-cap','ایک ٹوپی، دو {{ٹوپیاں}}'],['notebook','ایک کاپی، چار {{کاپیاں}}']],3),
  CH('صحیح جمع چنیں۔',[['بلی',['بلیاں','بلیں'],0],['کہانی',['کہانیے','کہانیاں'],1],['تتلی',['تتلیاں','تتلیں'],0],['ندی',['ندیں','ندیاں'],1]]));
 mo(65,'یں والی جمع',
  BK(['آنکھیں','بطخیں','سڑکیں']),
  FP('تصویر دیکھیں۔ جمع لکھیں۔',[['eye','ایک آنکھ، دو {{آنکھیں}}'],['duck','ایک بطخ، تین {{بطخیں}}'],['motorway','ایک سڑک، دو {{سڑکیں}}']],3),
  CH('صحیح جمع چنیں۔',[['دیوار',['دیواریں','دیوارے'],0],['بہن',['بہنے','بہنیں'],1]]));
 mo(66,'ایک جیسے الفاظ',
  BK(['آم','ہاتھ','پہاڑ']),
  FP('تصویر دیکھیں۔ لکھیں۔',[['mango','ایک آم، تین {{آم}}'],['hand-with-fingers-splayed','ایک ہاتھ، دو {{ہاتھ}}'],['mountain','ایک پہاڑ، بہت سے {{پہاڑ}}']],3),
  CH('جمع میں لفظ بدلتا ہے یا نہیں؟',[['پھول',1],['لڑکا',0],['ہاتھی',1]],['بدلتا ہے','نہیں بدلتا']));
 mo(67,'واحد یا جمع؟',
  SO('اور لکھیں۔',WJ,['تتلیاں','بستہ','آنکھ','کیلے','چڑیاں','میز'],[1,0,0,1,1,0]),
  CH('واحد یا جمع؟',[['انڈے',1],['ٹوپی',0]],WJ));
 mo(68,'صحیح لفظ چنیں',
  CH('اور چنیں۔',[['باغ میں بہت سے ___ ہیں۔',['درخت','درختیں'],0],['چھت پر چار ___ ہیں۔',['بلی','بلیاں'],1]]),
  BK(['لڑکے','گاڑیاں']),
  F('جمع لکھیں۔',['ایک لڑکا کھیل رہا ہے۔ تین {{لڑکے}} کھیل رہے ہیں۔','ایک گاڑی کھڑی ہے۔ دو {{گاڑیاں}} کھڑی ہیں۔'],1,1));
 mo(69,'باغ کی سیر',
  CH('صحیح یا غلط؟',[['باغ میں بہت سے درخت تھے۔',0],['حمزہ نے تین پھول دیکھے۔',1]],SG),
  BK(['درخت','چڑیاں','بطخیں','پھول']),
  F('کہانی سے جمع ڈھونڈ کر لکھیں۔',['درخت کی جمع: {{درخت}}','چڑیا کی جمع: {{چڑیاں}}','بطخ کی جمع: {{بطخیں}}','پھول کی جمع: {{پھول}}'],2,1));
 mo(70,'میری چیزیں',
  CN(['backpack','pencil','books'],'میرے بستے میں ایک کاپی، دو پنسلیں اور تین کتابیں ہیں۔','میرا بستہ'),
  CH('صحیح یا غلط؟',[['ایک پنسل واحد ہے۔',0],['دو پنسلیں واحد ہے۔',1]],SG));
 addPages(S,'واحد اور جمع',[
  pg('آسان مشق ★: واحد اور جمع|Singular and Plural Warm-up ★','بڑے کے ساتھ چیزیں گنیں اور ایک اور بہت سے بولیں۔','Trace a plural word, write easy plurals and match, with help.',
   CN(['banana','books'],'ایک کیلا واحد ہے۔ بہت سے کیلے جمع ہیں۔','واحد اور جمع'),
   TR('الف۔ لفظ پر لکھیں۔',['کیلے'],4),
   BK(['انڈے','بلیاں','کتابیں']),
   FP('ب۔ تصویر دیکھیں۔ جمع لکھیں۔',[['egg','ایک انڈا، دو {{انڈے}}'],['cat','ایک بلی، دو {{بلیاں}}'],['books','ایک کتاب، دو {{کتابیں}}']],3),
   MA('ج۔ واحد کو جمع سے ملائیں۔',['لڑکا','کرسی','میز'],['لڑکے','کرسیاں','میزیں'])),
  pg('مشکل مشق ★★★: واحد اور جمع|Singular and Plural Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, check plural facts and change whole sentences to plural.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['کیلے','انڈے','کتاب'],2],['',['لڑکی','گاڑیاں','کرسی'],1],['',['بستے','گھوڑا','کمرے'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['ہاتھی کی جمع ہاتھیاں ہے۔',1],['آنکھ کی جمع آنکھیں ہے۔',0],['درخت کی جمع درخت ہی ہے۔',0]],SG),
   BK(['بکریاں','لڑکے','ہیں']),
   F('ج۔ جملے کو جمع میں لکھیں۔',['ایک بکری گھاس کھا رہی ہے۔ دو {{بکریاں}} گھاس کھا رہی {{ہیں}}۔','ایک لڑکا دوڑ رہا ہے۔ چار {{لڑکے}} دوڑ رہے {{ہیں}}۔'],1,1)),
  pg('جانچ: واحد اور جمع (۱)|Topic Test: Singular and Plural (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check writing plurals from pictures and sorting singular and plural words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   BK(['کیلے','گھوڑے','مچھلیاں','تتلیاں','کتابیں','آنکھیں']),
   FP('۱۔ تصویر دیکھیں۔ جمع لکھیں۔ (۶ نمبر)',[['banana','کیلا: {{کیلے}}'],['horse','گھوڑا: {{گھوڑے}}'],['fish','مچھلی: {{مچھلیاں}}'],['butterfly','تتلی: {{تتلیاں}}'],['books','کتاب: {{کتابیں}}'],['eye','آنکھ: {{آنکھیں}}']],3),
   SO('۲۔ لفظوں کو صحیح خانے میں لکھیں۔ (۴ نمبر)',WJ,['کمرہ','گاڑیاں','بطخ','انڈے'],[0,1,0,1])),
  pg('جانچ: واحد اور جمع (۲)|Topic Test: Singular and Plural (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check choosing the right word in a sentence and writing plurals.',
   CH('۳۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['میرے پاس دو ___ ہیں۔',['گڑیا','گڑیاں'],1],['میز پر ایک ___ ہے۔',['کتاب','کتابیں'],0],['آسمان پر بہت سے ___ ہیں۔',['تارا','تارے'],1],['باغ میں تین ___ ہیں۔',['درخت','درختیں'],0]]),
   F('۴۔ جمع لکھیں۔ (۴ نمبر)',['لڑکی: {{لڑکیاں}}','بستہ: {{بستے}}','میز: {{میزیں}}','پھول: {{پھول}}'],2,1),
   WR('۵۔ ایک جملہ لکھیں جس میں جمع کا لفظ ہو۔ (۲ نمبر)',['____________________________________']),
   HOW),
  pg('الفاظ کی تختی: واحد اور جمع|Word Mat: Singular and Plural','یہ تختی سامنے رکھیں۔ ہر لفظ کی جمع پڑھیں۔','Know the four ways Urdu words make their plural, with examples.',
   CN(['banana','books'],'ایک کیلا، بہت سے کیلے۔ ایک کتاب، بہت سی کتابیں۔','واحد اور جمع'),
   NO('<span style="font-size:24px"><b>ا یا ہ سے ے</b>: لڑکا، لڑکے · انڈا، انڈے · کمرہ، کمرے · بستہ، بستے<br><b>ی سے یاں</b>: لڑکی، لڑکیاں · کرسی، کرسیاں · بلی، بلیاں · چڑیا، چڑیاں<br><b>یں لگائیں</b>: کتاب، کتابیں · میز، میزیں · آنکھ، آنکھیں · بطخ، بطخیں</span>'),
   CN(['tulip','house','deciduous-tree'],'پھول، گھر، درخت: جمع میں بھی یہی رہتے ہیں۔','ایک جیسے الفاظ'),
   NO('<b>جملوں میں</b><br>ایک لڑکا کھیل رہا ہے۔ تین لڑکے کھیل رہے ہیں۔ &nbsp; ایک چڑیا اڑ رہی ہے۔ بہت سی چڑیاں اڑ رہی ہیں۔'),
   NO('<b>بات کریں</b><br>اپنے گھر میں چیزیں گنیں اور بولیں: ایک کرسی، چار کرسیاں۔'),
   BK(['واحد','جمع','ایک','بہت سے']))]);
});

/* D61: Grade 1 Science topics 1 to 4 (Energy; Heat; Light; Sound).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SRC=['food','electricity','sunlight','fuel'],HC=['hot','cold'],LS=['loud','soft'],SD=['shiny','dull'];

 /* ---- Topic 1: Energy ---- */
 mo(1,'We Need Energy',
  CN(['sun','bowl-with-spoon','electric-plug'],'Energy makes things move, grow, light up, get hot and make sounds. We get energy from food, the sun, electricity and fuel like petrol.','What is energy?'),
  WR('C. Write two things you did today that needed energy.',['1. ____________________   2. ____________________']));
 mo(2,'Energy From Food',
  CH('C. True or false? Circle.',[['We feel tired and weak if we do not eat.',0],['Sweets are the best food to eat all day.',1],['Breakfast gives us energy for school.',0],['Animals need food for energy too.',0]],TF));
 mo(11,'Energy at Home',
  CN(['electric-plug','battery'],'Many things at home use electricity. Some get it from a plug in the wall. Some get it from a battery.','Electricity'),
  CH('B. Safe or not safe? Circle.',[['Touching a switch with wet hands.',1],['Pushing a pencil into a socket.',1],['Switching off the TV when you finish.',0]],['safe','not safe']));
 mo(12,'Saving Energy',
  BK(['off','window','walk','sun']),
  FP('B. Look at the picture. Use the words in the box.',[['light-bulb','Switch {{off}} the light.'],['window','Open the {{window}} for light.'],['person-walking','We {{walk}} to the shop.'],['sun','Dry clothes in the {{sun}}.']],2),
  DR('C. Draw one way you save energy at home.',60));
 addPages(S,'Energy',[
  pg('Energy Warm-up ★','Start here if energy is new. Talk about things at home that move or light up.','Find things that use energy and where energy comes from.',
   CN(['person-running','light-bulb','automobile'],'We need energy to run and play. A bulb needs energy to light up. A car needs energy to move.','Energy'),
   CP('A. Does it use energy? Circle yes or no.',[['person-running','a child running',0],['rock','a rock',1],['light-bulb','a bulb shining',0],['teddy-bear','a teddy on a bed',1]],YN),
   BK(['food','sun','plug']),
   F('B. Use the words in the box.',['We get energy from {{food}}.','Plants get energy from the {{sun}}.','A TV gets electricity from a {{plug}}.'],1),
   CH('C. Circle the food that gives energy.',[['',['roti','stone'],0],['',['paper','banana'],1],['',['rice','sand'],0]])),
  pg('Energy Challenge ★★★','Read each question on your own first. A grown-up can help.','Sort energy sources, spot the odd one out and explain saving energy.',
   CH('A. True or false? Circle.',[['A fan needs electricity to turn.',0],['A kite needs a battery to fly.',1],['Plants make their food using sunlight.',0],['A car gets energy from fuel.',0],['A book on a shelf is using energy.',1]],TF),
   CH('B. Which one does not use electricity? Circle it.',[['',['fan','fridge','kite'],2],['',['bicycle','TV','iron'],0],['',['lamp','ball','computer'],1]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "I leave the light on to save energy."',1],['Hina says: "I eat breakfast so I have energy to learn."',0],['Omar says: "A torch gets energy from its battery."',0]],YN),
   WR('D. Why should we switch off the fan when we leave a room?',['______________________________________','______________________________________'])),
  pg('Topic Test: Energy (1)','A grown-up reads the instructions and marks the test out of 20.','Check what uses energy and where energy comes from.',
   SC(20,10,16),
   CP('1. Does it use energy? Circle yes or no. (6 marks)',[['person-walking','a girl walking',0],['rock','a rock',1],['television','a TV that is on',0],['soccer-ball','a ball on the grass',1],['bus','a moving bus',0],['bed','an empty bed',1]],YN),
   CP('2. Where does it get its energy? Circle. (4 marks)',[['cow','a cow',0],['laptop','a laptop',1],['potted-plant','a plant',2],['airplane','an aeroplane',3]],SRC)),
  pg('Topic Test: Energy (2)','Add up your marks from both pages.','Check saving energy and energy words.',
   CH('3. Does it save energy or waste energy? Circle. (6 marks)',[['Switching off the light when you leave.',0],['Leaving the fan on in an empty room.',1],['Keeping the fridge door open.',1],['Drying clothes in the sun.',0],['Leaving the TV on when nobody watches.',1],['Walking to a shop near home.',0]],['save','waste']),
   BK(['food','electricity','battery','sun']),
   F('4. Use the words in the box. (4 marks)',['We get energy from {{food}}.','A fan uses {{electricity}}.','A torch gets energy from a {{battery}}.','Plants get energy from the {{sun}}.'],1),
   HOW),
  pg('Word Mat: Energy','Keep this mat on the table. Read the words together.','Know the key words and facts about energy.',
   CN(['bowl-with-spoon','person-running'],'<b>food</b>: gives people and animals energy to move, grow and keep warm','Energy from food'),
   CN(['sun','sunflower'],'<b>sun</b>: gives light and heat. Plants use sunlight to make food.','Energy from the sun'),
   CN(['electric-plug','battery'],'<b>electricity</b>: makes a fan, TV, fridge and lights work. It comes from a plug or a battery.','Electricity'),
   CN(['automobile','oil-drum'],'<b>fuel</b>: petrol and gas give energy to cars, buses and stoves.','Fuel'),
   NO('<b>Save energy</b>: switch off lights and fans · close the fridge door · use sunlight in the day · walk to places near home<br><b>Stay safe</b>: never touch switches with wet hands · never push things into a socket'),
   BK(['energy','food','sun','electricity','battery','fuel','save','waste']))]);

 /* ---- Topic 2: Heat ---- */
 mo(3,'Hot or Cold?',
  CN(['thermometer','fire','snowflake'],'Heat makes things hot. Things with little heat feel cold. A thermometer tells us how hot or cold something is.','Hot and cold'),
  CP('B. Do we wear it in winter or summer? Circle.',[['scarf','a scarf',0],['sunglasses','sunglasses',1],['gloves','gloves',0],['t-shirt','a T-shirt',1]],['winter','summer']));
 mo(4,'Sources of Heat',
  CN(['sun','fire','cooking'],'A source of heat gives out heat. The sun is our biggest source of heat. Fire, stoves, heaters and irons give heat too.','Sources of heat'),
  CH('C. True or false? Circle.',[['Rubbing our hands together makes heat.',0],['The moon gives us heat.',1]],TF));
 mo(5,'Heat Changes Things',
  BK(['warm','water','ice']),
  CY('C. What happens to an ice cube in the sun? Use the words in the box.',[['ice','a hard {{ice}} cube'],['sun','the sun makes it {{warm}}'],['droplet','it melts into {{water}}']]),
  WR('D. What happens to roti dough on a hot tawa?',['______________________________________']));
 addPages(S,'Heat',[
  pg('Heat Warm-up ★','Start here if heat is new. Feel a warm cup and a cold glass with a grown-up.','Tell hot things from cold things and name sources of heat.',
   CN(['sun','ice'],'The sun is hot. Ice is cold. Heat makes things warm.','Hot and cold'),
   CP('A. Hot or cold? Circle.',[['sun','the sun',0],['ice','ice',1],['hot-beverage','tea',0],['snowflake','snow',1]],HC),
   CH('B. Circle the one that gives heat.',[['',['fire','ice'],0],['',['fridge','stove'],1],['',['sun','moon'],0],['',['spoon','heater'],1]]),
   BK(['hot','cold']),
   F('C. Write hot or cold.',['Fire is {{hot}}.','Ice cream is {{cold}}.','Soup is {{hot}}.','Snow is {{cold}}.'],2)),
  pg('Heat Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how heat changes things and stay safe with heat.',
   CH('A. True or false? Circle.',[['Butter melts in a hot pan.',0],['Water turns into ice in the freezer.',0],['A heater keeps a room cold.',1],['Wet clothes dry faster in the sun.',0],['Chocolate gets harder in the hot sun.',1]],TF),
   CH('B. Which one is not a source of heat? Circle it.',[['',['sun','stove','ice'],2],['',['iron','fridge','fire'],1],['',['heater','candle','mirror'],2]]),
   CH('C. Can it change back? Circle yes or no.',[['Ice melts into water. Can the water turn back into ice?',0],['Dough is cooked into roti. Can the roti turn back into dough?',1]],YN),
   WR('D. Why should we never touch a hot iron?',['______________________________________','______________________________________'])),
  pg('Topic Test: Heat (1)','A grown-up reads the instructions and marks the test out of 20.','Check hot and cold things and sources of heat.',
   SC(20,10,16),
   CP('1. Hot or cold? Circle. (6 marks)',[['hot-beverage','tea',0],['soft-ice-cream','ice cream',1],['fire','a fire',0],['snowman','a snowman',1],['pot-of-food','a pot of soup',0],['ice','ice',1]],HC),
   CH('2. Circle the source of heat. (4 marks)',[['',['sun','moon'],0],['',['ice','heater'],1],['',['stove','table'],0],['',['book','iron'],1]])),
  pg('Topic Test: Heat (2)','Add up your marks from both pages.','Check how heat changes things and heat words.',
   CH('3. True or false? Circle. (6 marks)',[['Ice melts when it gets warm.',0],['Butter gets hard in the hot sun.',1],['Heat cooks our food.',0],['Wet clothes dry in the sun.',0],['It is safe to touch a hot iron.',1],['A thermometer tells us how hot it is.',0]],TF),
   BK(['melts','warm','thermometer','stove']),
   F('4. Use the words in the box. (4 marks)',['Ice {{melts}} in the sun.','In winter we wear {{warm}} clothes.','A {{thermometer}} tells us how hot it is.','Ammi cooks food on the {{stove}}.'],1),
   HOW),
  pg('Word Mat: Heat','Keep this mat on the table. Read the words together.','Know the key words and facts about heat.',
   CN(['fire','hot-beverage'],'<b>hot</b>: has a lot of heat · fire, tea, soup, the sun at noon','Hot'),
   CN(['ice','snowman'],'<b>cold</b>: has little heat · ice, snow, ice cream, cold water','Cold'),
   CN(['sun','cooking','candle'],'<b>sources of heat</b>: the sun · fire · stove · heater · iron · candle','Sources of heat'),
   CN(['ice','droplet','thermometer'],'<b>melt</b>: heat turns ice into water and makes butter soft<br><b>thermometer</b>: tells us how hot or cold something is','Heat changes things'),
   NO('<b>Stay safe</b>: do not touch the stove, iron or heater · ask a grown-up to carry hot tea · stay away from fire'),
   BK(['heat','hot','cold','warm','melt','source','thermometer']))]);

 /* ---- Topic 3: Light ---- */
 mo(6,'Sources of Light',
  CP('B. Does it give its own light? Circle yes or no.',[['sun','the sun',0],['mirror','a mirror',1],['flashlight','a torch',0],['full-moon','the moon',1]],YN),
  NO('<b>Did you know?</b> The moon has no light of its own. It shines because light from the sun bounces off it.'));
 mo(7,'Light and Shadow',
  CN(['sun','person-walking'],'Light travels in straight lines. When something blocks the light, a dark shadow forms on the other side.','Shadows'),
  CH('C. Circle the answer.',[['A shadow forms when light is ...',['blocked','switched on'],0],['The sun is in front of you. Where is your shadow?',['in front of you','behind you'],1]]));
 mo(13,'Day and Night',
  BK(['rises','noon','sets','night']),
  CY('B. Use the words in the box.',[['sunrise','The sun {{rises}} in the morning.'],['sun','It is high in the sky at {{noon}}.'],['sunset','The sun {{sets}} in the evening.'],['crescent-moon','At {{night}} we see the moon.']]));
 mo(14,'Shiny or Dull?',
  CN(['mirror','coin','wood'],'Shiny things bounce back a lot of light, so they look bright. Dull things do not shine.','Shiny and dull'),
  CP('B. Shiny or dull? Circle.',[['mirror','a mirror',0],['rock','a rock',1],['coin','a new coin',0],['wood','a log',1]],SD));
 addPages(S,'Light',[
  pg('Light Warm-up ★','Start here if light is new. Switch a lamp on and off with a grown-up.','Name sources of light and know we need light to see.',
   CN(['sun','light-bulb'],'We need light to see. The sun gives light in the day. A bulb gives light at night.','Light'),
   CP('A. Does it give light? Circle yes or no.',[['sun','the sun',0],['rock','a rock',1],['flashlight','a torch',0],['pencil','a pencil',1]],YN),
   BK(['see','sun','dark']),
   F('B. Use the words in the box.',['We need light to {{see}}.','The {{sun}} lights up the day.','At night it is {{dark}}.'],1),
   CH('C. Circle the shiny one.',[['',['mirror','stone'],0],['',['cloth','coin'],1]])),
  pg('Light Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain shadows, day and night and sources of light.',
   CH('A. True or false? Circle.',[['The moon makes its own light.',1],['Stars are sources of light.',0],['A shadow is always the same colour as the thing.',1],['We can see colours better in bright light.',0],['It is night on the side of the earth away from the sun.',0]],TF),
   CH('B. Which one is not a source of light? Circle it.',[['',['sun','torch','mirror'],2],['',['moon','candle','bulb'],0],['',['star','spoon','lightning'],1]]),
   CH('C. Think about shadows. Circle.',[['In the morning, shadows are ...',['long','very short'],0],['At noon, when the sun is high, shadows are ...',['long','short'],1]]),
   WR('D. Why do we feel scared to walk in a very dark room?',['______________________________________','______________________________________'])),
  pg('Topic Test: Light (1)','A grown-up reads the instructions and marks the test out of 20.','Check sources of light.',
   SC(20,10,16),
   CP('1. Does it give its own light? Circle yes or no. (6 marks)',[['sun','the sun',0],['full-moon','the moon',1],['flashlight','a torch',0],['mirror','a mirror',1],['candle','a candle',0],['glowing-star','a star',0]],YN),
   SO('2. Sort the sources of light. (4 marks)',['Natural','Made by people'],['the sun','a bulb','lightning','a torch'],[0,1,0,1])),
  pg('Topic Test: Light (2)','Add up your marks from both pages.','Check shadows, day and night and shiny things.',
   CH('3. Circle the answer. (4 marks)',[['We need ___ to see.',['light','sound'],0],['A shadow forms when light is ___.',['blocked','bright'],0],['The moon ___ light from the sun.',['makes','bounces back'],1],['At night, our side of the earth faces ___.',['the sun','away from the sun'],1]]),
   CP('4. Shiny or dull? Circle. (4 marks)',[['mirror','a mirror',0],['rock','a rock',1],['coin','a new coin',0],['wood','a log',1]],SD),
   WR('5. Write two ways light helps us. (2 marks)',['1. ____________________________________','2. ____________________________________']),
   HOW),
  pg('Word Mat: Light','Keep this mat on the table. Read the words together.','Know the key words and facts about light.',
   CN(['sun','glowing-star','cloud-with-lightning'],'the sun · stars · lightning · fireflies<br>They give out their own light.','Natural light'),
   CN(['light-bulb','flashlight','candle'],'bulb · torch · candle · lamp<br>People make these to light up the dark.','Made by people'),
   CN(['sun','person-walking'],'<b>shadow</b>: a dark shape made when something blocks the light','Shadows'),
   CN(['sunrise','crescent-moon'],'<b>day</b>: our side of the earth faces the sun · <b>night</b>: our side faces away from the sun','Day and night'),
   NO('<b>shiny</b>: mirror, new coin, steel spoon, foil · <b>dull</b>: wood, cloth, stone, paper<br>The moon has no light of its own. Never look straight at the sun.'),
   BK(['light','source','shadow','block','shiny','dull','day','night']),
   DR('Draw a torch shining on a ball. Draw the shadow.',90))]);

 /* ---- Topic 4: Sound ---- */
 mo(8,'Loud or Soft?',
  CP('B. Loud or soft? Circle.',[['drum','a drum',0],['megaphone','a megaphone',0],['cat','a cat purring',1],['ambulance','an ambulance siren',0],['sleeping-face','a baby sleeping',1],['leaf-fluttering-in-wind','a leaf falling',1]],LS));
 mo(9,'Sounds Around Us',
  CN(['ear','bell','guitar'],'Sounds are made when things vibrate (shake very fast). The sound travels through the air to our ears.','How we hear'),
  CH('C. True or false? Circle.',[['We hear with our eyes.',1],['A guitar string shakes when we pluck it.',0],['A sound gets softer as we walk away from it.',0]],TF));
 mo(10,'Science Review',
  CP('C. What does it mainly give us? Circle.',[['bell','a bell',2],['flashlight','a torch',0],['hot-beverage','hot tea',1],['trumpet','a trumpet',2]],['light','heat','sound']));
 addPages(S,'Sound',[
  pg('Sound Warm-up ★','Start here if sound is new. Close your eyes and listen to sounds in the room.','Hear and name loud and soft sounds.',
   CN(['ear','drum'],'We hear sounds with our ears. Some sounds are loud. Some sounds are soft.','Sound'),
   CP('A. Loud or soft? Circle.',[['drum','a drum',0],['cat','a cat purring',1],['ambulance','a siren',0],['leaf-fluttering-in-wind','leaves moving',1]],LS),
   MA('B. Match the animal to its sound. Write the letter in the box.',['cow','dog','duck','lion'],['moo','woof','quack','roar']),
   BK(['ears','loud']),
   F('C. Use the words in the box.',['We hear with our {{ears}}.','Thunder is {{loud}}.'],1)),
  pg('Sound Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how sounds are made and heard.',
   CH('A. True or false? Circle.',[['Sound is made when things vibrate.',0],['A whisper is louder than a shout.',1],['We can hear a sound from far away, but it is softer.',0],['A drum makes sound when we hit it.',0],['Sounds can tell us about danger.',0]],TF),
   CH('B. Which sound is the odd one out? Circle it.',[['',['thunder','drum','whisper'],2],['',['purr','siren','tick-tock'],1],['',['moo','woof','doorbell'],2]]),
   CH('C. Which sound warns us? Circle.',[['',['a fire alarm','a song'],0],['',['a car horn','a bird singing'],0]]),
   WR('D. Why do we cover our ears near very loud sounds?',['______________________________________','______________________________________'])),
  pg('Topic Test: Sound (1)','A grown-up reads the instructions and marks the test out of 20.','Check loud and soft sounds and animal sounds.',
   SC(20,10,16),
   CP('1. Loud or soft? Circle. (6 marks)',[['drum','a drum',0],['cat','a cat purring',1],['ambulance','a siren',0],['leaf-fluttering-in-wind','a leaf falling',1],['megaphone','a megaphone',0],['sleeping-face','a baby sleeping',1]],LS),
   MA('2. Match the animal to its sound. Write the letter in the box. (4 marks)',['sheep','lion','horse','duck'],['baa','roar','neigh','quack'])),
  pg('Topic Test: Sound (2)','Add up your marks from both pages.','Check how sounds are made and sound words.',
   CH('3. True or false? Circle. (6 marks)',[['We hear with our ears.',0],['Sound is made when things vibrate.',0],['A whisper is a loud sound.',1],['A sound gets louder as we walk away.',1],['Very loud sounds can hurt our ears.',0],['A drum vibrates when we hit it.',0]],TF),
   BK(['ears','vibrate','loud','soft']),
   F('4. Use the words in the box. (4 marks)',['We hear sounds with our {{ears}}.','Things {{vibrate}} to make sound.','Thunder is very {{loud}}.','A whisper is {{soft}}.'],1),
   HOW),
  pg('Word Mat: Sound','Keep this mat on the table. Read the words together.','Know the key words and facts about sound.',
   CN(['ear'],'<b>ears</b>: we hear sounds with our ears','Hearing'),
   CN(['guitar','drum'],'<b>vibrate</b>: shake very fast. Things vibrate to make sound.','How sound is made'),
   CN(['ambulance','megaphone','cloud-with-lightning'],'<b>loud</b>: thunder · siren · drum · shout · car horn','Loud'),
   CN(['cat','leaf-fluttering-in-wind'],'<b>soft</b>: whisper · purr · ticking clock · leaves moving','Soft'),
   NO('<b>Animal sounds</b>: cow moo · dog woof · cat meow · duck quack · sheep baa · lion roar · horse neigh · crow caw<br>A sound gets softer as you move away from it. Cover your ears near very loud sounds.'),
   BK(['sound','hear','ears','vibrate','loud','soft']))]);
});

/* D62: Grade 1 Science topics 5 to 8 (My body and senses; Healthy food; Materials around us; Plants around us).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HT=['healthy','treat'],PA=['plant','animal'],HS=['hard','soft'],FS=['floats','sinks'],SNS=['safe','not safe'];

 /* ---- Topic 5: My body and senses ---- */
 mo(15,'Body Parts',
  CN(['bone','brain','lungs','red-heart'],'Inside our body, bones hold us up, the brain helps us think, the lungs help us breathe and the heart pumps blood.','Inside my body'),
  BK(['head','neck','arms','legs']),
  F('B. Use the words in the box.',['My {{head}} is on top of my body.','My {{neck}} joins my head to my body.','I hug my mother with my {{arms}}.','I run and jump with my {{legs}}.'],1),
  CH('C. True or false? Circle.',[['We have three ears.',1],['Our bones help to hold us up.',0]],TF));
 mo(16,'Five Senses',
  CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'We have five senses: sight, hearing, smell, taste and touch. We use our eyes, ears, nose, tongue and skin.','Our five senses'),
  MA('B. Match the sense to the body part. Write the letter in the box.',['sight','hearing','smell','taste','touch'],['eyes','ears','nose','tongue','skin']),
  CH('C. Which sense tells you? Circle.',[['The milk smells bad.',['smell','hearing'],0],['The doorbell is ringing.',['hearing','taste'],0]]));
 mo(17,'Look After Your Body',
  CN(['toothbrush','soap','sleeping-face','potable-water'],'Brush your teeth twice a day. Wash with soap. Drink clean water. Sleep early. Play and move every day.','Keep my body healthy'),
  BK(['teeth','water']),
  FP('B. Look at the picture. Use the words in the box.',[['toothbrush','I brush my {{teeth}}.'],['potable-water','I drink clean {{water}}.']],2),
  CH('C. Look after your senses. Safe or not safe? Circle.',[['Looking straight at the sun.',1],['Reading in good light.',0]],SNS));
 addPages(S,'My body and senses',[
  pg('My Body Warm-up ★','Start here if this topic is new. Point to each part of your body as you read.','Name body parts and the five senses.',
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'I see with my eyes. I hear with my ears. I smell with my nose. I taste with my tongue. I touch with my hands and skin.','My senses'),
   CP('A. What do we use it for? Circle.',[['eye','eyes',0],['ear','ears',1],['nose','nose',2],['tongue','tongue',3]],['see','hear','smell','taste']),
   BK(['eyes','ears','nose']),
   F('B. Use the words in the box.',['I see a bird with my {{eyes}}.','I hear music with my {{ears}}.','I smell a flower with my {{nose}}.'],1),
   CH('C. How many? Circle.',[['eyes',['2','3'],0],['noses',['1','2'],0],['fingers on one hand',['4','5'],1]])),
  pg('My Body Challenge ★★★','Read each question on your own first. A grown-up can help.','Use the senses to solve problems and explain healthy habits.',
   CH('A. True or false? Circle.',[['We use two senses to eat a mango: taste and smell.',0],['We hear with our nose.',1],['Our skin helps us feel hot and cold.',0],['The heart helps us breathe.',1],['Sleep helps our body grow and rest.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['eyes','ears','shoes'],2],['',['taste','smell','walk'],2],['',['brush teeth','eat sweets all day','wash hands'],1]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Zara says: "I taste food with my tongue."',0],['Ali says: "I can hear a rainbow."',1],['Sana says: "I wash my hands before I eat."',0]],YN),
   WR('D. You cannot see in the dark. Which other senses help you find your bed? Write two.',['1. ____________________   2. ____________________'])),
  pg('Topic Test: My Body (1)','A grown-up reads the instructions and marks the test out of 20.','Check body parts and the five senses.',
   SC(20,10,16),
   MA('1. Match the body part to what it does. Write the letter in the box. (6 marks)',['eyes','ears','nose','tongue','legs','teeth'],['see','hear','smell','taste','walk','chew']),
   CH('2. Which sense? Circle. (4 marks)',[['hearing the azan',['hearing','sight'],0],['tasting a sweet ladoo',['taste','touch'],0],['seeing the moon',['sight','smell'],0],['feeling a soft pillow',['touch','hearing'],0]])),
  pg('Topic Test: My Body (2)','Add up your marks from both pages.','Check healthy habits and body words.',
   CH('3. Good habit or bad habit? Circle. (6 marks)',[['Brushing teeth twice a day.',0],['Sleeping very late.',1],['Washing hands with soap.',0],['Eating sweets all day.',1],['Playing outside.',0],['Drinking dirty water.',1]],['good','bad']),
   BK(['brain','heart','lungs','bones']),
   F('4. Use the words in the box. (4 marks)',['My {{brain}} helps me think.','My {{heart}} pumps blood.','My {{lungs}} help me breathe.','My {{bones}} hold me up.'],1),
   HOW),
  pg('Word Mat: My Body and Senses','Keep this mat on the table. Read the words together.','Know the key words and facts about the body and senses.',
   CN(['eye','ear'],'<b>sight</b>: eyes &nbsp; · &nbsp; <b>hearing</b>: ears','Senses (1)'),
   CN(['nose','tongue','hand-with-fingers-splayed'],'<b>smell</b>: nose · <b>taste</b>: tongue · <b>touch</b>: skin','Senses (2)'),
   CN(['bone','brain','lungs','red-heart'],'<b>bones</b> hold us up · <b>brain</b> helps us think · <b>lungs</b> help us breathe · <b>heart</b> pumps blood','Inside my body'),
   CN(['toothbrush','soap','sleeping-face'],'brush teeth twice a day · wash with soap · sleep early · drink clean water · play every day','Healthy habits'),
   NO('<b>Outside parts</b>: head · neck · shoulders · arms · elbows · hands · fingers · knees · legs · feet · toes<br><b>Stay safe</b>: never look straight at the sun · keep loud sounds low · nothing goes in your ears or nose'),
   BK(['senses','sight','hearing','smell','taste','touch','body','healthy']))]);

 /* ---- Topic 6: Healthy food ---- */
 mo(18,'Healthy or Not?',
  CN(['red-apple','glass-of-milk','candy'],'Healthy food helps us grow strong and gives us energy. Sweets, chips and fizzy drinks are treats. We have treats only a little, now and then.','Healthy food and treats'),
  CP('B. Healthy or treat? Circle.',[['carrot','a carrot',0],['doughnut','a doughnut',1],['broccoli','broccoli',0],['lollipop','a lollipop',1],['banana','a banana',0]],HT));
 mo(19,'Food Groups',
  CN(['red-apple','carrot','flatbread','egg','glass-of-milk'],'Fruit and vegetables keep us well. Roti and rice give us energy. Eggs, meat and daal help us grow. Milk makes our bones and teeth strong.','Food groups'),
  CP('B. Fruit, vegetable or grain? Circle.',[['grapes','grapes',0],['eggplant','an aubergine',1],['cooked-rice','rice',2]],['fruit','vegetable','grain']),
  BK(['energy','bones']),
  F('C. Use the words in the box.',['Roti and rice give us {{energy}}.','Milk makes our {{bones}} strong.'],1));
 mo(20,'Where Does It Come From?',
  CN(['cow','chicken','ear-of-corn'],'Some food comes from animals: milk, eggs, meat, fish and honey. Some food comes from plants: fruit, vegetables, rice, wheat and daal.','Food from plants and animals'),
  MA('B. Match the food to where it comes from. Write the letter in the box.',['milk','eggs','honey'],['cow','hen','bees']),
  CP('C. Plant or animal? Circle.',[['carrot','a carrot',0],['cheese-wedge','cheese',1]],PA));
 addPages(S,'Healthy food',[
  pg('Healthy Food Warm-up ★','Start here if this topic is new. Look in the kitchen with a grown-up and name the foods.','Tell healthy food from treats.',
   CN(['banana','carrot','candy'],'Fruit and vegetables are healthy. Sweets are treats. Eat lots of healthy food and only a few treats.','Healthy food'),
   CP('A. Healthy or treat? Circle.',[['red-apple','an apple',0],['lollipop','a lollipop',1],['carrot','a carrot',0],['chocolate-bar','chocolate',1]],HT),
   BK(['fruit','milk','water']),
   F('B. Use the words in the box.',['A banana is a {{fruit}}.','A cow gives us {{milk}}.','When I am thirsty I drink {{water}}.'],1),
   CH('C. Circle the healthy one.',[['',['guava','sweets'],0],['',['chips','daal'],1],['',['milk','fizzy drink'],0]])),
  pg('Healthy Food Challenge ★★★','Read each question on your own first. A grown-up can help.','Sort foods into groups and plan a healthy meal.',
   CH('A. True or false? Circle.',[['Rice and roti give us energy.',0],['Honey comes from cows.',1],['Milk helps make our teeth strong.',0],['We should eat sweets for every meal.',1],['Eggs come from hens.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['mango','banana','potato'],2],['',['spinach','peas','apple'],2],['',['milk','cheese','rice'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Hamza says: "A potato is a fruit."',1],['Maryam says: "Daal comes from a plant."',0],['Ahmed says: "Fizzy drinks are good for our teeth."',1]],YN),
   WR('D. Plan a healthy dinner. Write one food from each group.',['Grain: ____________   Vegetable: ____________','Fruit: ____________   Milk or egg: ____________'])),
  pg('Topic Test: Healthy Food (1)','A grown-up reads the instructions and marks the test out of 20.','Check healthy food, treats and food groups.',
   SC(20,10,16),
   CP('1. Healthy or treat? Circle. (6 marks)',[['broccoli','broccoli',0],['doughnut','a doughnut',1],['banana','a banana',0],['candy','sweets',1],['glass-of-milk','milk',0],['pizza','pizza every day',1]],HT),
   SO('2. Sort the food. (4 marks)',['Fruit','Vegetable'],['grapes','carrot','mango','spinach'],[0,1,0,1])),
  pg('Topic Test: Healthy Food (2)','Add up your marks from both pages.','Check where food comes from and food words.',
   CP('3. Plant or animal? Circle. (6 marks)',[['egg','an egg',1],['cooked-rice','rice',0],['glass-of-milk','milk',1],['tomato','a tomato',0],['fish','fish',1],['ear-of-corn','corn',0]],PA),
   BK(['energy','strong','hens','bees']),
   F('4. Use the words in the box. (4 marks)',['Roti gives us {{energy}}.','Milk makes our bones {{strong}}.','Eggs come from {{hens}}.','Honey comes from {{bees}}.'],1),
   HOW),
  pg('Word Mat: Healthy Food','Keep this mat on the table. Read the words together.','Know the key words and facts about healthy food.',
   CN(['red-apple','grapes','carrot','broccoli'],'<b>fruit and vegetables</b>: keep us well · apple, guava, banana, carrot, spinach, peas','Fruit and vegetables'),
   CN(['flatbread','cooked-rice','bread'],'<b>grains</b>: give us energy · roti, rice, bread, maize','Grains'),
   CN(['egg','fish','glass-of-milk'],'<b>eggs, meat, fish, daal</b>: help us grow · <b>milk, yoghurt, cheese</b>: make bones and teeth strong','Grow and be strong'),
   CN(['candy','doughnut','cup-with-straw'],'<b>treats</b>: sweets, chips, cake, fizzy drinks · only a little, now and then','Treats'),
   NO('<b>From animals</b>: milk (cow, buffalo, goat) · eggs (hen) · honey (bees) · meat · fish<br><b>From plants</b>: fruit · vegetables · rice · wheat · daal<br>Drink clean water every day. Wash fruit before you eat it.'),
   BK(['healthy','treat','fruit','vegetable','grain','energy','plant','animal']))]);

 /* ---- Topic 7: Materials around us ---- */
 mo(21,'What Is It Made Of?',
  CN(['wood','rock','t-shirt','key'],'Wood, metal, glass, plastic, cloth and paper are materials.','Materials'),
  CP('B. What is it made of? Circle.',[['pencil','a pencil',0],['key','a key',1],['window','a window pane',2]],['wood','metal','glass']),
  SO('C. Sort the things.',['Paper','Cloth'],['book','shirt','newspaper','socks'],[0,1,0,1]));
 mo(22,'Hard or Soft?',
  CN(['rock','sponge'],'Hard things do not change shape when we press them. Soft things squash when we press them.','Hard and soft'),
  CP('B. Hard or soft? Circle.',[['teddy-bear','a teddy',1],['hammer','a hammer',0],['scarf','a wool scarf',1],['key','a key',0],['feather','a feather',1],['spoon','a spoon',0]],HS));
 mo(23,'Floats or Sinks?',
  CN(['sailboat','rock','water-wave'],'Things that float stay on top of the water. Things that sink go down to the bottom. Wood, cork and many plastic things float. Stones and most metal things sink.','Float and sink'),
  CP('B. Floats or sinks? Circle.',[['feather','a feather',0],['spoon','a metal spoon',1],['red-apple','an apple',0],['rock','a rock',1],['wood','a log',0]],FS));
 addPages(S,'Materials around us',[
  pg('Materials Warm-up ★','Start here if this topic is new. Touch a spoon, a book and a cushion with a grown-up.','Name common materials and say what things are made of.',
   CN(['wood','spoon','window'],'A table is made of wood. A spoon is made of metal. A window is made of glass.','Materials'),
   CP('A. What is it made of? Circle.',[['chair','a wooden chair',0],['spoon','a spoon',1],['wood','a log',0],['key','a key',1]],['wood','metal']),
   BK(['hard','soft']),
   F('B. Write hard or soft.',['A rock is {{hard}}.','A pillow is {{soft}}.','A brick is {{hard}}.','Cotton is {{soft}}.'],2),
   CH('C. Circle the one that floats.',[['',['leaf','stone'],0],['',['key','cork'],1],['',['plastic duck','coin'],0]])),
  pg('Materials Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose the best material and explain why.',
   CH('A. True or false? Circle.',[['Glass is good for windows because we can see through it.',0],['Paper is a good material for an umbrella.',1],['Metal is strong and hard.',0],['A wool jumper keeps us warm.',0],['A stone floats on water.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['spoon','key','pillow'],2],['',['book','newspaper','coin'],2],['',['cork','leaf','stone'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Usman says: "My shirt is made of cloth."',0],['Fatima says: "A paper boat will stay dry for ever."',1],['Haris says: "A metal spoon sinks in water."',0]],YN),
   WR('D. Why are shoes not made of glass?',['______________________________________','______________________________________'])),
  pg('Topic Test: Materials (1)','A grown-up reads the instructions and marks the test out of 20.','Check what things are made of.',
   SC(20,10,16),
   MA('1. Match the thing to its material. Write the letter in the box. (6 marks)',['a table','a window','a spoon','a T-shirt','a book','a wall'],['wood','glass','metal','cloth','paper','brick']),
   CP('2. Hard or soft? Circle. (4 marks)',[['rock','a rock',0],['teddy-bear','a teddy',1],['hammer','a hammer',0],['sponge','a sponge',1]],HS)),
  pg('Topic Test: Materials (2)','Add up your marks from both pages.','Check float and sink and material words.',
   CP('3. Floats or sinks? Circle. (6 marks)',[['leaf-fluttering-in-wind','a leaf',0],['coin','a coin',1],['wood','a log',0],['key','a key',1],['feather','a feather',0],['rock','a stone',1]],FS),
   BK(['glass','cloth','metal','wood']),
   F('4. Use the words in the box. (4 marks)',['A mirror is made of {{glass}}.','My socks are made of {{cloth}}.','A key is made of {{metal}}.','A pencil is made of {{wood}}.'],1),
   HOW),
  pg('Word Mat: Materials','Keep this mat on the table. Read the words together.','Know the key words and facts about materials.',
   CN(['wood','pencil','chair'],'<b>wood</b>: table · chair · door · pencil','Wood'),
   CN(['key','spoon','coin'],'<b>metal</b>: key · spoon · coin · pot · bolt','Metal'),
   CN(['window','mirror','glasses'],'<b>glass</b>: window · mirror · glasses · we can see through clear glass','Glass'),
   CN(['t-shirt','books','brick'],'<b>cloth</b>: shirt, socks · <b>paper</b>: book, newspaper · <b>stone and brick</b>: walls, houses','Cloth, paper and stone'),
   NO('<b>hard</b>: does not squash · rock, brick, key · <b>soft</b>: squashes · pillow, sponge, cotton<br><b>floats</b>: stays on top of water · wood, cork, leaf · <b>sinks</b>: goes to the bottom · stone, key, coin'),
   BK(['material','wood','metal','glass','plastic','cloth','paper','hard','soft','float','sink']))]);

 /* ---- Topic 8: Plants around us ---- */
 mo(24,'Parts of a Plant',
  CN(['potted-plant','sunflower'],'A plant has roots, a stem, leaves and flowers. Each part has a job.','Parts of a plant'),
  BK(['roots','stem','leaves','flower']),
  F('B. Use the words in the box.',['The {{roots}} are under the soil.','The {{stem}} carries water up the plant.','The green {{leaves}} make food for the plant.','The {{flower}} makes seeds.'],1),
  CH('C. True or false? Circle.',[['Roots grow under the ground.',0],['Most leaves are green.',0],['The stem holds the plant up.',0],['Flowers grow under the soil.',1]],TF));
 mo(25,'What Plants Need',
  CN(['sun','droplet','potted-plant'],'Plants need water, sunlight and air to grow. Most plants also need soil and space.','What plants need'),
  CH('B. Will the plant grow well? Circle yes or no.',[['A plant kept in a dark cupboard.',1],['A plant by a sunny window, watered every few days.',0],['A plant with no water for weeks.',1],['A plant in the garden with sun and rain.',0]],YN),
  WR('C. What happens to a plant with no water? Write.',['______________________________________','______________________________________']));
 mo(26,'Grow a Seed',
  BK(['soil','seed','water','sunny']),
  CY('B. How to grow a seed. Use the words in the box.',[['potted-plant','Fill a cup with {{soil}}.'],['seedling','Push a {{seed}} into the soil.'],['droplet','Give it a little {{water}}.'],['sun','Put it in a {{sunny}} place.']]),
  WR('C. What did you see? Write one line for each week.',['Week 1: ______________   Week 2: ______________']));
 addPages(S,'Plants around us',[
  pg('Plants Warm-up ★','Start here if this topic is new. Look at a plant at home or school with a grown-up.','Name the parts of a plant and what plants need.',
   CN(['potted-plant','sun','droplet'],'A plant has roots, a stem, leaves and flowers. A plant needs water and sunlight to grow.','Plants'),
   CH('A. Does a plant need it? Circle yes or no.',[['water',0],['sunlight',0],['toys',1],['air',0]],YN),
   BK(['roots','leaves','flower']),
   F('B. Use the words in the box.',['The {{roots}} are in the soil.','The {{leaves}} are green.','The {{flower}} is pretty.'],1),
   CP('C. Is it a plant? Circle yes or no.',[['tulip','a tulip',0],['cat','a cat',1],['deciduous-tree','a tree',0],['rock','a rock',1]],YN)),
  pg('Plants Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain what each part does and what plants need.',
   CH('A. True or false? Circle.',[['Leaves use sunlight to make food for the plant.',0],['Roots take in water from the soil.',0],['A plant can grow well in a dark box.',1],['Seeds can grow into new plants.',0]],TF),
   CH('B. Which part does the job? Circle.',[['takes water from the soil',['roots','flower'],0],['makes seeds',['flower','stem'],0],['makes food',['leaves','roots'],0],['holds the plant up',['stem','seed'],0]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Plants need sweets to grow."',1],['Hina says: "A seed needs water to start growing."',0],['Omar says: "Roots grow up into the sky."',1]],YN),
   WR('D. Two pots have the same seed. Pot A is in the sun. Pot B is in a cupboard. Which grows better? Why?',['______________________________________','______________________________________'])),
  pg('Topic Test: Plants (1)','A grown-up reads the instructions and marks the test out of 20.','Check the parts of a plant.',
   SC(20,10,16),
   MA('1. Match the part to its job. Write the letter in the box. (4 marks)',['roots','stem','leaves','flower'],['take in water','holds the plant up','make food','makes seeds']),
   CH('2. True or false? Circle. (6 marks)',[['Roots are under the soil.',0],['Most leaves are green.',0],['Flowers grow under the ground.',1],['A seed can grow into a plant.',0],['The stem makes seeds.',1],['A tree is a plant.',0]],TF)),
  pg('Topic Test: Plants (2)','Add up your marks from both pages.','Check what plants need and plant words.',
   CH('3. Does a plant need it? Circle yes or no. (6 marks)',[['water',0],['sunlight',0],['a pencil',1],['air',0],['a toy car',1],['space to grow',0]],YN),
   BK(['soil','seed','sun','water']),
   F('4. Use the words in the box. (4 marks)',['Roots grow in the {{soil}}.','A {{seed}} grows into a new plant.','Plants need light from the {{sun}}.','I give my plant {{water}}.'],1),
   HOW),
  pg('Word Mat: Plants','Keep this mat on the table. Read the words together.','Know the key words and facts about plants.',
   CN(['potted-plant'],'<b>roots</b>: under the soil, take in water · <b>stem</b>: holds the plant up, carries water','Roots and stem'),
   CN(['herb','sunflower'],'<b>leaves</b>: green, make food using sunlight · <b>flower</b>: makes seeds','Leaves and flowers'),
   CN(['sun','droplet','wind-face'],'Plants need <b>water</b>, <b>sunlight</b> and <b>air</b>. Most need <b>soil</b> and <b>space</b> too.','What plants need'),
   CN(['seedling','potted-plant','deciduous-tree'],'seed → seedling → young plant → big plant','A seed grows'),
   NO('<b>Plants around us</b>: tree · grass · rose · tulip · sunflower · cactus · mint · spinach<br>Water plants a little, not too much. Do not pull up plants in the park.'),
   BK(['plant','roots','stem','leaves','flower','seed','soil','sunlight','water']))]);
});

/* D63: Grade 1 Science topics 9 to 12 (How animals grow; Animals with and without a backbone; Animal groups; Parts of a plant).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const BN=['backbone','no backbone'],VI=['vertebrate','invertebrate'],HB=['hatches','is born'],GR=['mammal','bird','fish','reptile','amphibian'];

 /* ---- Topic 9: How animals grow ---- */
 mo(28,'How People Grow',
  CH('True or false? Circle.',[['A new baby can walk and talk.',1],['Children grow taller as they get older.',0],['Every grown-up was once a baby.',0],['An adolescent is younger than a baby.',1]],TF));
 mo(29,'Turtle and Grasshopper',
  CH('Circle.',[['How many stages does a grasshopper have?',['3','4'],0]]));
 mo(32,'Butterfly Life Cycle',
  CH('True or false? Circle.',[['A caterpillar eats lots of leaves and grows fast.',0],['A caterpillar looks just like a butterfly.',1],['A pupa does not eat. It is changing inside.',0],['A butterfly lays its eggs on leaves.',0]],TF));
 mo(34,'Animal Babies',
  CH('Circle the name of the baby.',[['A baby sheep is a ___',['lamb','puppy'],0],['A baby goat is a ___',['kid','chick'],0],['A baby duck is a ___',['duckling','kitten'],0]]));
 mo(36,'Life Cycle Review',
  CH('True or false? Circle.',[['A tadpole grows into a frog.',0],['A chick grows into a hen.',0],['A caterpillar grows into a grasshopper.',1],['A hatchling grows into a sea turtle.',0]],TF));
 addPages(S,'How animals grow',[
  pg('Animals Grow Warm-up ★','Start here if this topic is new. Look at baby photos with a grown-up and talk about how you have grown.','Name baby animals and the stages of a hen.',
   CN(['egg','hatching-chick','chicken'],'A hen lays an egg. A chick hatches out of the egg. The chick grows into a hen. This is a life cycle.','A life cycle'),
   BK(['chick','calf','kitten','puppy']),
   FP('A. Name the baby. Use the words in the box.',[['chicken','A baby hen is a {{chick}}.'],['cow','A baby cow is a {{calf}}.'],['cat','A baby cat is a {{kitten}}.'],['dog','A baby dog is a {{puppy}}.']],2),
   CP('B. Hatches from an egg or born alive? Circle.',[['chicken','a hen',0],['cow','a cow',1],['turtle','a turtle',0],['dog','a dog',1]],HB)),
  pg('Animals Grow Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare life cycles and explain how young animals change.',
   CH('A. True or false? Circle.',[['A grasshopper nymph looks like a small adult with no wings.',0],['A butterfly has three stages in its life cycle.',1],['A tadpole lives in water.',0],['People hatch from eggs.',1],['The cycle starts again when the adult has young.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['caterpillar','tadpole','kitten'],2],['',['egg','larva','calf','pupa'],2],['',['hen','turtle','cow'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "A caterpillar turns into a butterfly inside a pupa."',0],['Iqra says: "A chick grows into a cow."',1],['Taha says: "A baby frog is called a tadpole."',0]],YN),
   WR('D. A tadpole and a kitten are both babies. Write one way they are different.',['______________________________________','______________________________________'])),
  pg('Topic Test: Animals Grow (1)','A grown-up reads the instructions and marks the test out of 20.','Check baby animals and the butterfly life cycle.',
   SC(20,10,16),
   MA('1. Match the baby to its parent. Write the letter in the box. (5 marks)',['chick','tadpole','caterpillar','calf','kitten'],['hen','frog','butterfly','cow','cat']),
   BK(['egg','larva','pupa']),
   F('2. The butterfly life cycle. Use the words in the box. (3 marks)',['It starts as an {{egg}} on a leaf.','A caterpillar is also called a {{larva}}.','The caterpillar changes inside a {{pupa}}.'],1),
   CH('3. Which comes first? Circle. (2 marks)',[['',['egg','chick'],0],['',['nymph','grasshopper'],0]])),
  pg('Topic Test: Animals Grow (2)','Add up your marks from both pages.','Check hatching, being born and the stages of a person.',
   CP('4. Hatches from an egg or born alive? Circle. (4 marks)',[['turtle','a turtle',0],['cat','a cat',1],['snake','a snake',0],['goat','a goat',1]],HB),
   BK(['baby','child','adult','elderly']),
   F('5. Put the stages of a person in order. Use the words in the box. (4 marks)',['1st: {{baby}}','2nd: {{child}}','3rd: {{adult}}','4th: {{elderly}}'],2),
   WR('6. Name one animal that hatches from an egg and one that is born alive. (2 marks)',['Hatches: ________________   Born alive: ________________']),
   DR('Draw the life cycle of a hen: egg, chick, hen. (no marks)',110),
   HOW),
  pg('Word Mat: How Animals Grow','Keep this mat on the table. Read the words together.','Know the key words and facts about life cycles.',
   CN(['egg','hatching-chick','chicken','frog'],'<b>hen</b>: egg → chick → hen &nbsp; · &nbsp; <b>frog</b>: egg → tadpole → frog','Hen and frog'),
   CN(['egg','bug','leaf-fluttering-in-wind','butterfly'],'<b>butterfly</b>: egg → larva (caterpillar) → pupa → butterfly','Butterfly'),
   CN(['cricket','turtle'],'<b>grasshopper</b>: egg → nymph → adult · <b>sea turtle</b>: egg → hatchling → juvenile → adult','Grasshopper and turtle'),
   CN(['baby','child','person','older-person'],'baby → child → adolescent → adult → elderly','People'),
   NO('<b>Baby animals</b>: chick (hen) · calf (cow) · kitten (cat) · puppy (dog) · lamb (sheep) · kid (goat) · tadpole (frog) · caterpillar (butterfly)<br><b>Hatch from eggs</b>: hen, turtle, snake, frog · <b>Born alive</b>: cow, cat, dog, people'),
   BK(['life cycle','stage','egg','hatch','larva','pupa','nymph','metamorphosis']))]);

 /* ---- Topic 10: Animals with and without a backbone ---- */
 mo(37,'What Is a Backbone?',
  CH('True or false? Circle.',[['Our backbone is one big bone.',1],['The backbone runs down the middle of the back.',0],['The backbone helps us bend and twist.',0]],TF),
  CP('Does it have a backbone? Circle yes or no.',[['person','a person',0],['cat','a cat',0],['worm','a worm',1],['fish','a fish',0]],YN));
 mo(38,'Two Big Groups',
  BK(['vertebrates','invertebrates']),
  F('Use the words in the box.',['A cow has a backbone. Cows are {{vertebrates}}.','An ant has no backbone. Ants are {{invertebrates}}.','Birds and fish are {{vertebrates}}.'],1),
  CP('Circle the group.',[['shark','a shark',0],['octopus','an octopus',1],['horse','a horse',0],['lady-beetle','a ladybird',1]],VI));
 mo(39,'Backbone or No Backbone?',
  CN(['snake','worm'],'A snake and a worm are both long and thin. But a snake has a backbone inside and a worm does not!','Look closely'),
  CH('Circle the animal with a backbone.',[['',['worm','duck'],1],['',['snail','goat'],1],['',['parrot','ant'],0],['',['spider','turtle'],1]]));
 mo(40,'Sort the Animals',
  SO('Sort these animals too.',VI,['horse','jellyfish','eagle','spider','crocodile','snail','shark','butterfly'],[0,1,0,1,0,1,0,1]),
  WR('Write one more animal for each group.',['Vertebrate: ________________   Invertebrate: ________________']));
 mo(41,'Soft Bodies and Shells',
  CN(['worm','snail','octopus'],'Invertebrates have no bones inside. Some have a soft body, like worms, slugs and octopuses. Some have a hard shell or hard covering outside to keep them safe, like snails, crabs and beetles.','Soft or hard outside'),
  SO('Sort the animals.',['soft body','hard shell or covering'],['worm','snail','octopus','crab','slug','beetle'],[0,1,0,1,0,1]),
  CH('True or false? Circle.',[['A snail shell is a backbone.',1],['A crab has a hard covering.',0]],TF));
 mo(42,'True or False?',
  CH('More true or false. Circle.',[['A snake has a backbone.',0],['A spider has six legs.',1],['A butterfly is an invertebrate.',0],['People are vertebrates.',0],['A snail has a backbone inside its shell.',1],['A frog is a vertebrate.',0]],TF),
  CH('Spot the mistake. Is the child right? Circle yes or no.',[['Saad says: "A whale has a backbone."',0],['Noor says: "A worm is a vertebrate."',1]],YN));
 mo(43,'Feel Your Backbone',
  CN(['bone','person'],'Your backbone is made of more than 30 small bones, one on top of the other, like a pile of coins. Together they let you bend, twist and stand tall.','Many small bones'),
  CH('Does it use your backbone? Circle yes or no.',[['touching your toes',0],['turning to look behind you',0],['blinking your eyes',1],['sitting up straight',0]],YN));
 mo(44,'Know, Want, Learned',
  CP('Backbone or no backbone? Circle.',[['giraffe','a giraffe',0],['mosquito','a mosquito',1],['penguin','a penguin',0],['worm','an earthworm',1],['crocodile','a crocodile',0],['octopus','an octopus',1]],BN),
  CH('True or false? Circle.',[['A lion is a vertebrate.',0],['A bee has a backbone.',1],['A jellyfish has no bones.',0],['A parrot is an invertebrate.',1]],TF));
 mo(45,'Match the Animal',
  CH('Who am I? Circle.',[['I have eight legs and I spin webs.',['spider','snake'],0],['I have a hard shell and a backbone.',['tortoise','snail'],0],['I live in the sea and have eight arms.',['octopus','fish'],0],['I have feathers and a backbone.',['eagle','bee'],0]]),
  CP('Circle the group.',[['eagle','an eagle',0],['spider','a spider',1],['turtle','a turtle',0],['octopus','an octopus',1]],VI));
 mo(46,'Show What You Know',
  CH('True or false? Circle.',[['A cat has a backbone.',0],['An ant is a vertebrate.',1],['A snail has a soft body inside its shell.',0],['A fish is an invertebrate.',1]],TF),
  SO('Sort the animals.',VI,['goat','bee','owl','worm','lizard','spider'],[0,1,0,1,0,1]));
 addPages(S,'Animals with and without a backbone',[
  pg('Backbone Warm-up ★','Start here if this topic is new. Feel the bumps down your back with a grown-up.','Tell animals with a backbone from animals without one.',
   CN(['person','fish','worm'],'Run your hand down your back. The bumpy line is your backbone. People and fish have a backbone. A worm has no backbone.','My backbone'),
   CP('A. Does it have a backbone? Circle yes or no.',[['dog','a dog',0],['worm','a worm',1],['bird','a bird',0],['snail','a snail',1]],YN),
   BK(['backbone','soft','shell']),
   F('B. Use the words in the box.',['A cat has a {{backbone}}.','A worm has a {{soft}} body.','A snail has a hard {{shell}}.'],1),
   CH('C. Circle the animal with a backbone.',[['',['cow','ant'],0],['',['spider','fish'],1],['',['frog','snail'],0]])),
  pg('Backbone Challenge ★★★','Read each question on your own first. A grown-up can help.','Sort tricky animals and explain your thinking.',
   CH('A. True or false? Circle.',[['A snake is a vertebrate.',0],['A snail shell is its backbone.',1],['An octopus is an invertebrate.',0],['All invertebrates have soft bodies.',1],['A spider has eight legs.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['lion','eagle','worm'],2],['',['ant','bee','fish'],2],['',['octopus','snail','penguin'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "A turtle has a backbone and a shell."',0],['Iqra says: "A butterfly is a vertebrate."',1],['Taha says: "Most animals in the world have no backbone."',0]],YN),
   WR('D. A jellyfish has no bones. Can it stand up straight like you? Why?',['______________________________________','______________________________________'])),
  pg('Topic Test: Backbones (1)','A grown-up reads the instructions and marks the test out of 20.','Check which animals have a backbone.',
   SC(20,10,16),
   CP('1. Backbone or no backbone? Circle. (8 marks)',[['cow','a cow',0],['spider','a spider',1],['fish','a fish',0],['snail','a snail',1],['bird','a bird',0],['ant','an ant',1],['snake','a snake',0],['worm','a worm',1]],BN),
   BK(['vertebrates','invertebrates']),
   F('2. Use the words in the box. (2 marks)',['Animals with a backbone are {{vertebrates}}.','Animals with no backbone are {{invertebrates}}.'],1)),
  pg('Topic Test: Backbones (2)','Add up your marks from both pages.','Check backbone facts and examples.',
   CH('3. True or false? Circle. (4 marks)',[['A frog is a vertebrate.',0],['A worm can stand up straight.',1],['A bee has a backbone.',1],['People are vertebrates.',0]],TF),
   SO('4. Sort the animals. (4 marks)',VI,['parrot','spider','goat','snail'],[0,1,0,1]),
   WR('5. Name one more vertebrate and one more invertebrate. (2 marks)',['Vertebrate: ______________   Invertebrate: ______________']),
   DR('Draw an animal with a backbone and one without. (no marks)',110),
   HOW),
  pg('Word Mat: Backbones','Keep this mat on the table. Read the words together.','Know the key words and facts about vertebrates and invertebrates.',
   CN(['person','cat','fish'],'<b>backbone</b>: a row of small bones down the middle of the back. It helps us stand, bend and twist.','Backbone'),
   CN(['cow','bird','fish','snake','frog'],'<b>vertebrates</b> have a backbone: mammals, birds, fish, reptiles, amphibians','Vertebrates'),
   CN(['worm','snail','spider','ant','octopus'],'<b>invertebrates</b> have no backbone: worms, snails, insects, spiders, octopus, jellyfish','Invertebrates'),
   CN(['bone'],'Your backbone has more than 30 small bones. They let you bend, twist and stand tall.','Fun fact'),
   NO('<b>Soft body</b>: worm · slug · octopus · jellyfish<br><b>Hard shell or covering</b>: snail · crab · beetle<br>A snail shell is <b>not</b> a backbone. It is outside the soft body.'),
   BK(['backbone','bones','vertebrate','invertebrate','soft','shell','bend']))]);

 /* ---- Topic 11: Animal groups ---- */
 mo(47,'Groups of Animals',
  CH('True or false? Circle.',[['A cow is a mammal.',0],['A parrot is a fish.',1],['A frog is an amphibian.',0],['A snake is a reptile.',0]],TF),
  WR('Write one animal for each group.',['Mammal: __________   Bird: __________   Fish: __________','Reptile: __________   Amphibian: __________']));
 mo(48,'Mammals',
  CN(['cow','bat','spouting-whale'],'Mammals have hair or fur and feed their babies milk. Most are born alive. People are mammals too! A bat can fly and a whale lives in the sea, but both are mammals.','All about mammals'),
  CP('Is it a mammal? Circle yes or no.',[['goat','a goat',0],['parrot','a parrot',1],['horse','a horse',0],['fish','a fish',1],['rabbit','a rabbit',0],['lizard','a lizard',1]],YN));
 mo(49,'Birds',
  CN(['eagle','penguin','nest-with-eggs'],'All birds have feathers, two legs, two wings and a beak. Birds lay eggs with hard shells, often in a nest. Most birds can fly, but penguins and ostriches cannot.','All about birds'),
  CP('Is it a bird? Circle yes or no.',[['owl','an owl',0],['bat','a bat',1],['duck','a duck',0],['butterfly','a butterfly',1],['peacock','a peacock',0],['honeybee','a bee',1]],YN));
 mo(50,'Fish',
  CN(['fish','shark','water-wave'],'Fish live in water all their lives. They breathe with gills, swim with fins and most have scales. Most fish lay eggs. A whale is not a fish: it is a mammal.','All about fish'),
  CH('True or false? Circle.',[['Fish breathe air with lungs like us.',1],['A shark is a fish.',0],['A whale is a fish.',1],['Fish use fins to swim.',0],['Fish have a backbone.',0]],TF));
 mo(51,'Reptiles',
  CN(['snake','crocodile','turtle','lizard'],'Reptiles have dry skin covered in scales. They breathe air with lungs. Most lay eggs on land. Snakes, lizards, crocodiles, turtles and tortoises are reptiles.','All about reptiles'),
  CP('Is it a reptile? Circle yes or no.',[['lizard','a lizard',0],['frog','a frog',1],['crocodile','a crocodile',0],['cat','a cat',1],['snake','a snake',0],['duck','a duck',1]],YN));
 mo(52,'Amphibians',
  CN(['frog','droplet'],'Amphibians start life in water as tadpoles. Most grown-up amphibians can live on land, but they stay near water. Their skin is smooth and moist, not scaly. Frogs and toads are amphibians.','All about amphibians'),
  CH('True or false? Circle.',[['A frog has dry, scaly skin.',1],['A tadpole lives in water.',0],['Frogs lay their eggs in water.',0],['A snake is an amphibian.',1],['A toad is an amphibian.',0]],TF));
 mo(53,'Insects',
  CP('Is it an insect? Circle yes or no.',[['ant','an ant',0],['spider','a spider',1],['butterfly','a butterfly',0],['worm','a worm',1],['lady-beetle','a ladybird',0],['snail','a snail',1]],YN));
 mo(54,'Which Group?',
  NO('<b>Tricky ones!</b> A bat flies, but it is a mammal. A penguin cannot fly, but it is a bird. A whale swims, but it is a mammal.'),
  CH('Circle the group.',[['a shark',['fish','mammal'],0],['a bat',['bird','mammal'],1],['a penguin',['bird','fish'],0],['a turtle',['reptile','amphibian'],0]]));
 mo(55,'Animal Groups Quiz',
  CH('More questions. Circle the right answer.',[['Which animal has six legs?',['ant','spider','snake'],0],['Which mammal can fly?',['bat','owl','bee'],0],['Which animal lays its eggs in water?',['frog','cow','parrot'],0],['Which animal has fins?',['shark','lizard','duck'],0],['Which animal has fur?',['rabbit','crocodile','fish'],0]]),
  CH('True or false? Circle.',[['A penguin is a bird.',0],['A crocodile is a mammal.',1],['A bee is an insect.',0],['A tadpole grows into a frog.',0]],TF));
 mo(56,'My Favourite Animal',
  CN(['cat','bird','fish','snake','frog','ant'],'<b>fur</b> → mammal · <b>feathers</b> → bird · <b>fins and gills</b> → fish · <b>dry scales</b> → reptile · <b>smooth moist skin</b> → amphibian · <b>six legs</b> → insect','Clues to help you'),
  WR('Fact file',['Where does it live? ______________________________','What does it eat? ______________________________','Does it hatch from an egg or is it born alive? ______________','Does it have fur, feathers, scales or smooth skin? ______________']));
 addPages(S,'Animal groups',[
  pg('Animal Groups Warm-up ★','Start here if this topic is new. Look at animal pictures with a grown-up and name what covers their bodies.','Sort animals by fur, feathers and fins.',
   CN(['cat','bird','fish'],'A cat has fur. A bird has feathers. A fish has fins and scales. We can sort animals by how they look.','Sorting animals'),
   CP('A. Fur, feathers or fins? Circle.',[['dog','a dog',0],['parrot','a parrot',1],['fish','a fish',2],['rabbit','a rabbit',0],['duck','a duck',1],['shark','a shark',2]],['fur','feathers','fins']),
   BK(['milk','eggs','water']),
   F('B. Use the words in the box.',['A cow gives her calf {{milk}}.','A hen lays {{eggs}}.','A fish lives in {{water}}.'],1)),
  pg('Animal Groups Challenge ★★★','Read each question on your own first. A grown-up can help.','Sort tricky animals into groups and give reasons.',
   CH('A. True or false? Circle.',[['A bat is a bird because it can fly.',1],['A whale is a mammal.',0],['A penguin is a bird.',0],['A frog has dry, scaly skin.',1],['A spider is an insect.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['cow','goat','parrot'],2],['',['snake','lizard','frog'],2],['',['ant','bee','spider'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Hamid says: "A crocodile is a reptile."',0],['Noor says: "A shark is a mammal."',1],['Saad says: "A frog starts life as a tadpole."',0]],YN),
   WR('D. I have fur and I feed my babies milk, but I can fly. What am I? Which group am I in?',['I am a ______________. I am a ______________.'])),
  pg('Topic Test: Animal Groups (1)','A grown-up reads the instructions and marks the test out of 20.','Check the animal groups and their clues.',
   SC(20,10,16),
   MA('1. Match the group to its clue. Write the letter in the box. (5 marks)',['mammals','birds','fish','reptiles','amphibians'],['fur and milk','feathers and a beak','gills and fins','dry scaly skin','tadpoles in water']),
   CP('2. Which group? Circle. (5 marks)',[['cow','a cow',0],['owl','an owl',1],['shark','a shark',2],['lizard','a lizard',3],['frog','a frog',4]],GR)),
  pg('Topic Test: Animal Groups (2)','Add up your marks from both pages.','Check insects and animal group facts.',
   CP('3. Is it an insect? Circle yes or no. (4 marks)',[['ant','an ant',0],['spider','a spider',1],['honeybee','a bee',0],['worm','a worm',1]],YN),
   CH('4. True or false? Circle. (4 marks)',[['Birds lay eggs.',0],['Fish breathe with gills.',0],['A whale is a fish.',1],['Insects have six legs.',0]],TF),
   BK(['fur','feathers']),
   F('5. Use the words in the box. (2 marks)',['A rabbit has soft {{fur}}.','A peacock has bright {{feathers}}.'],1),
   HOW),
  pg('Word Mat: Animal Groups','Keep this mat on the table. Read the words together.','Know the key words and facts about animal groups.',
   CN(['cow','cat','bat'],'<b>mammals</b>: fur or hair · babies drink milk · most born alive · cow, cat, bat, whale, people','Mammals'),
   CN(['bird','penguin','owl'],'<b>birds</b>: feathers · beak · two wings · lay eggs · parrot, owl, penguin','Birds'),
   CN(['fish','shark','snake','lizard'],'<b>fish</b>: live in water · gills · fins · scales · <b>reptiles</b>: dry scaly skin · snake, lizard, crocodile, turtle','Fish and reptiles'),
   CN(['frog','ant','honeybee'],'<b>amphibians</b>: smooth moist skin · start as tadpoles · frog, toad · <b>insects</b>: six legs · three body parts · ant, bee','Amphibians and insects'),
   NO('<b>Tricky ones</b>: a bat flies but is a mammal · a whale swims but is a mammal · a penguin cannot fly but is a bird · a spider has eight legs, so it is not an insect'),
   BK(['mammal','bird','fish','reptile','amphibian','insect','fur','feathers','scales','gills']))]);

 /* ---- Topic 12: Parts of a plant ---- */
 mo(57,'Parts of a Plant',
  CH('True or false? Circle.',[['The roots are under the soil.',0],['Most leaves are green.',0],['The flower takes in water from the soil.',1],['Seeds are found inside fruit.',0]],TF),
  CY('From seed to plant',[['peanuts','seed'],['seedling','seedling'],['potted-plant','young plant'],['sunflower','plant with a flower']]));
 mo(58,'Roots',
  CN(['carrot','deciduous-tree'],'Roots grow down into the soil. They take in water and hold the plant firmly, so the wind cannot blow it over. Some roots store food, like carrots and radishes.','What roots do'),
  CH('True or false? Circle.',[['Roots grow up towards the sky.',1],['Roots hold the plant in the soil.',0],['A carrot is a root we eat.',0]],TF),
  CP('Do we eat the root? Circle yes or no.',[['carrot','a carrot',0],['red-apple','an apple',1],['roasted-sweet-potato','a sweet potato',0],['banana','a banana',1]],YN));
 mo(59,'Stem',
  CN(['sunflower','deciduous-tree'],'The stem holds up the leaves and flowers so they get sunlight. It carries water from the roots to the leaves, like a straw. A tree has a hard, woody stem called a trunk.','What the stem does'),
  CH('True or false? Circle.',[['A tree trunk is a stem.',0],['The stem carries water up the plant.',0],['A stem makes food from soil.',1],['A sunflower has a tall, strong stem.',0]],TF),
  WR('Try it with a grown-up! Put a white flower in a glass of water with food colour. What happens after a day?',['______________________________________','______________________________________']));
 mo(60,'Leaves',
  CN(['herb','sun','leafy-green'],'Leaves catch sunlight. They use sunlight, air and water to make food for the plant. Leaves come in many shapes and sizes, but most are green.','What leaves do'),
  CP('Do we eat the leaves? Circle yes or no.',[['leafy-green','spinach (palak)',0],['herb','mint',0],['carrot','a carrot',1],['grapes','grapes',1]],YN),
  CH('True or false? Circle.',[['Leaves make food for the plant.',0],['Leaves need sunlight.',0],['All leaves are the same shape.',1]],TF));
 mo(61,'Flowers, Fruit and Seeds',
  CN(['blossom','honeybee','cherries'],'A flower makes seeds. Bees carry pollen from flower to flower. Then the flower grows into a fruit with seeds inside. A seed can grow into a new plant.','Flower, fruit, seed'),
  CY('From flower to new plant',[['blossom','flower'],['red-apple','fruit with seeds'],['seedling','seedling'],['deciduous-tree','new tree']],1),
  CH('True or false? Circle.',[['A mango has one big seed.',0],['Seeds can grow into new plants.',0],['Bees help flowers make seeds.',0],['A banana grows under the soil.',1]],TF));
 mo(62,'Which Part Does This?',
  MA('Match the part to its job. Write the letter in the box.',['roots','stem','leaves','flower','seed'],['take in water','holds the plant up','make food','makes seeds','grows into a new plant']),
  CP('Which part is it? Circle.',[['carrot','a carrot',0],['deciduous-tree','a tree trunk',1],['leafy-green','a spinach leaf',2],['tulip','a tulip',3]],['root','stem','leaf','flower']));
 mo(63,'Parts We Eat',
  CP('Which part do we eat? Circle.',[['tomato','a tomato',2],['peanuts','peanuts',3],['leafy-green','lettuce',1],['cucumber','a cucumber',2]],['root','leaf','fruit','seed']),
  NO('<b>Fun fact:</b> a potato grows under the ground, but it is a stem, not a root!'));
 mo(64,'What Plants Need',
  CP('Does a plant need it? Circle yes or no.',[['sun','sunlight',0],['droplet','water',0],['wind-face','air',0],['candy','sweets',1],['television','a TV',1]],YN),
  CH('True or false? Circle.',[['Too much water can harm a plant.',0],['Plants grow well in the dark for ever.',1],['Roots take in water from the soil.',0]],TF),
  WR('You forgot to water your plant for two weeks. What will it look like?',['______________________________________']));
 mo(65,'Grow and Watch',
  BK(['root','shoot','leaves']),
  CY('How a bean seed grows. Use the words in the box.',[['peanuts','seed'],['seedling','a tiny {{root}} grows down'],['seedling','a {{shoot}} grows up'],['potted-plant','green {{leaves}} open']]));
 mo(66,'Draw and Label',
  CH('Which part is it? Circle.',[['It is under the soil.',['roots','flower'],0],['It is green and flat.',['leaves','stem'],0],['It has seeds inside.',['fruit','root'],0]]),
  WR('Write one job for two parts.',['Roots: ______________________________','Leaves: ______________________________']),
  NO('Did you label: roots ☐ &nbsp; stem ☐ &nbsp; leaves ☐ &nbsp; flower ☐ &nbsp; fruit ☐'));
 addPages(S,'Parts of a plant',[
  pg('Plant Parts Warm-up ★','Start here if this topic is new. Look at a plant with a grown-up and point to each part.','Name the main parts of a plant.',
   CN(['sunflower'],'A plant has roots, a stem, leaves and a flower. Many plants grow fruit with seeds inside.','Plant parts'),
   BK(['roots','stem','leaves','flower']),
   F('A. Use the words in the box.',['The {{roots}} are under the ground.','The {{stem}} is tall and holds the plant up.','The {{leaves}} are green.','The {{flower}} is bright and colourful.'],1),
   CP('B. Which part do we eat? Circle.',[['carrot','a carrot',0],['leafy-green','spinach',1],['mango','a mango',2]],['root','leaf','fruit']),
   CH('C. Where is it? Circle.',[['roots',['under the soil','in the sky'],0],['leaves',['on the stem','under the soil'],0],['seeds',['inside fruit','inside roots'],0]])),
  pg('Plant Parts Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain what each part does and sort the parts we eat.',
   CH('A. True or false? Circle.',[['Roots take in water from the soil.',0],['Leaves make food using sunlight.',0],['A potato is a root.',1],['A tree trunk is a stem.',0],['Flowers make seeds.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['carrot','sweet potato','mango'],2],['',['spinach','mint','peas'],2],['',['roots','stem','soil'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Hamid says: "Plants eat soil for food."',1],['Noor says: "Bees help flowers make seeds."',0],['Saad says: "A tomato is a fruit."',0]],YN),
   WR('D. A strong wind is blowing. Which part stops the plant blowing away? How?',['______________________________________','______________________________________'])),
  pg('Topic Test: Parts of a Plant (1)','A grown-up reads the instructions and marks the test out of 20.','Check plant parts and their jobs.',
   SC(20,10,16),
   MA('1. Match the part to its job. Write the letter in the box. (5 marks)',['roots','stem','leaves','flower','seed'],['take in water','holds the plant up','make food','makes seeds','grows into a new plant']),
   CH('2. True or false? Circle. (3 marks)',[['Most leaves are green.',0],['The stem makes seeds.',1],['A tree trunk is a stem.',0]],TF),
   BK(['seedling','flower']),
   CY('3. From seed to plant. Use the words in the box. (2 marks)',[['peanuts','seed'],['seedling','{{seedling}}'],['potted-plant','young plant'],['sunflower','plant with a {{flower}}']])),
  pg('Topic Test: Parts of a Plant (2)','Add up your marks from both pages.','Check the parts we eat and what plants need.',
   CP('4. Which part do we eat? Circle. (6 marks)',[['carrot','a carrot',0],['leafy-green','spinach',1],['mango','a mango',2],['peanuts','peanuts',3],['tomato','a tomato',2],['roasted-sweet-potato','a sweet potato',0]],['root','leaf','fruit','seed']),
   BK(['sunlight','water','air','soil']),
   F('5. What does a plant need? Use the words in the box. (4 marks)',['Leaves need {{sunlight}} to make food.','Roots take in {{water}}.','Leaves take in {{air}}.','Roots grow in the {{soil}}.'],1),
   HOW),
  pg('Word Mat: Parts of a Plant','Keep this mat on the table. Read the words together.','Know the key words and facts about plant parts.',
   CN(['carrot','deciduous-tree'],'<b>roots</b>: under the soil · take in water · hold the plant firm · <b>stem</b>: holds the plant up · carries water · a tree stem is a <b>trunk</b>','Roots and stem'),
   CN(['herb','sun'],'<b>leaves</b>: usually green · make food using sunlight, air and water','Leaves'),
   CN(['blossom','red-apple','seedling'],'<b>flower</b> → <b>fruit</b> with <b>seeds</b> → new plant · bees help flowers make seeds','Flowers, fruit and seeds'),
   CY('A seed grows',[['peanuts','seed'],['seedling','seedling'],['potted-plant','young plant'],['sunflower','grown plant']]),
   NO('<b>Parts we eat</b><br>root: carrot, sweet potato, radish · stem: potato, sugar cane · leaf: spinach, mint, cabbage<br>flower: cauliflower · fruit: mango, tomato, apple · seed: peas, peanuts, daal'),
   BK(['roots','stem','trunk','leaves','flower','fruit','seed','sunlight']))]);
});

/* D64: Grade 1 Science topics 13 to 14 (What plants need to grow; Healthy habits and germs).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const GW=['grows well','will not grow well'],HN=['healthy','not healthy'],SS=['spreads germs','stops germs'];

 /* ---- Topic 13: What plants need to grow ---- */
 mo(67,'What Do Plants Need?',
  CP('Does a plant need it? Circle yes or no.',[['droplet','water',0],['sun','sunlight',0],['wind-face','air',0],['candy','sweets',1],['teddy-bear','a toy',1],['potted-plant','soil',0]],YN),
  );
 mo(68,'Name What They Need',
  CN(['seedling','potted-plant'],'Plants also need <b>space</b>. If seeds are too close together, the plants fight for water and light and grow small.','Room to grow'),
  CH('Circle the right word.',[['A plant gets light from the ___',['sun','moon'],0],['Roots take in ___ from the soil.',['water','milk'],0],['Leaves take in ___',['air','sand'],0],['Plants need room, called ___',['space','soap'],0]]),
  WR('Write the four things a plant needs.',['1. __________  2. __________  3. __________  4. __________']));
 mo(69,'Will It Grow Well?',
  CH('True or false? Circle.',[['A plant with no water will wilt.',0],['A plant in the dark grows pale and thin.',0],['Ten seeds in one tiny cup will all grow big.',1],['A seed needs water to start growing.',0]],TF),
  WR('A plant is drooping and its leaves are soft. What does it need? What would you do?',['______________________________________','______________________________________']));
 mo(70,'From Seed to Plant',
  CH('Which comes first? Circle.',[['',['seed','flower'],0],['',['shoot','seed'],1],['',['leaves','seedling'],1],['',['tall plant','shoot'],1]]),
  CH('True or false? Circle.',[['A seed needs water to start growing.',0],['The shoot grows down into the soil.',1],['A plant grows a flower, then seeds.',0]],TF));
 mo(71,'The Two Pots',
  CN(['potted-plant','window'],'In a fair test we change only <b>one</b> thing. Hira gave both pots the same water and the same soil. She changed only the light. So she knew the light made the difference.','A fair test'),
  CH('True or false? Circle.',[['Both pots got the same water.',0],['Pot B had more light than Pot A.',1],['Hira changed only one thing.',0]],TF),
  WR('What would happen if Hira moved Pot B to the window?',['______________________________________']));
 mo(72,'Parts That Help',
  CN(['sunflower','droplet','sun'],'<b>Roots</b> drink water from the soil. The <b>stem</b> carries the water up, like a straw. The <b>leaves</b> use sunlight to make food. The <b>flower</b> makes seeds.','Each part has a job'),
  CP('Which part is it? Circle.',[['carrot','under the soil, drinks water',0],['deciduous-tree','a tree trunk that holds it up',1],['leafy-green','green, catches sunlight',2],['tulip','bright, makes seeds',3]],['root','stem','leaf','flower']),
  CH('True or false? Circle.',[['Leaves make seeds.',1],['The stem is like a straw.',0]],TF));
 mo(73,'Too Much or Just Right?',
  CN(['cactus','sheaf-of-rice'],'Different plants need different amounts of water. A cactus lives in the hot desert and needs only a little water. Rice grows in fields full of water.','A little or a lot'),
  CP('Does it need a lot or a little water? Circle.',[['cactus','a cactus',1],['sheaf-of-rice','rice',0],['potted-plant','a pot plant',1]],['a lot','a little']),
  WR('How can you tell if a plant needs water?',['______________________________________']));
 mo(74,'Plant Maths',
  WP('More plant sums.',['Iqra planted 6 seeds. 4 grew into seedlings. {{2}} did not grow.','A tulip had 3 flowers on Monday. On Tuesday 2 more opened. Now it has {{5}} flowers.','There are 10 pots in 2 rows. Each row has {{5}} pots.','A plant was 12 cm tall. A week later it was 15 cm. It grew {{3}} cm.']),
  WR('Measure a plant at home with a ruler. How tall is it?',['My plant is ______ cm tall.']));
 mo(75,'Needs or Not?',
  SO('Sort these too.',['plants need','plants do not need'],['space','music','soil','a hat','light','a bed'],[0,1,0,1,0,1]),
  CH('True or false? Circle.',[['Plants need sunlight.',0],['Plants need a television.',1],['Plants need water.',0],['Plants need sweets to grow.',1]],TF),
  );
 mo(76,'My Plant Diary',
  CH('Tick what your plant has. Circle yes or no.',[['My plant gets sunlight.',0],['I water it when the soil is dry.',0],['It has space to grow.',0]],YN),
  WR('After two weeks:',['My plant is ______ cm tall. It has ______ leaves.','I see ______________________________.']));
 addPages(S,'What plants need to grow',[
  pg('Plant Needs Warm-up ★','Start here if this topic is new. Look at a pot plant with a grown-up and talk about what it needs.','Name the four things a plant needs.',
   CN(['droplet','sun','wind-face','potted-plant'],'A plant needs <b>water</b>, <b>sunlight</b>, <b>air</b> and <b>space</b> to grow. Most plants grow in soil.','What a plant needs'),
   BK(['water','sun','air','soil']),
   FP('A. Look and write. Use the words in the box.',[['droplet','{{water}}'],['sun','{{sun}}'],['wind-face','{{air}}'],['potted-plant','{{soil}}']],2),
   CP('B. Will it grow well? Circle.',[['potted-plant','a plant by the window',0],['wilted-flower','a plant with no water',1],['seedling','a seed in damp soil',0],['wilted-flower','a plant in a dark box',1]],GW)),
  pg('Plant Needs Challenge ★★★','Read each question on your own first. A grown-up can help.','Predict and explain what happens when a plant misses what it needs.',
   CH('A. True or false? Circle.',[['A plant in the dark grows pale and thin.',0],['Plants eat soil for food.',1],['Too much water can harm the roots.',0],['A cactus needs lots of water.',1],['Seeds planted too close grow small.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['water','light','sweets'],2],['',['air','space','music'],2],['',['roots','stem','soap'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "Leaves use sunlight to make food."',0],['Iqra says: "A plant needs no air."',1],['Saad says: "Rice grows in wet fields."',0]],YN),
   WR('D. Hamid put one seed in a dry pot and one in a damp pot, both in the sun. Which will grow? Why?',['______________________________________'])),
  pg('Topic Test: Plant Needs (1)','A grown-up reads the instructions and marks the test out of 20.','Check what plants need to grow.',
   SC(20,10,16),
   CP('1. Does a plant need it? Circle yes or no. (6 marks)',[['droplet','water',0],['sun','sunlight',0],['candy','sweets',1],['wind-face','air',0],['teddy-bear','a toy',1],['potted-plant','soil',0]],YN),
   BK(['water','shoot','leaves','flower']),
   CY('2. From seed to plant. Use the words in the box. (4 marks)',[['droplet','plant a seed and give it {{water}}'],['seedling','a small {{shoot}} grows'],['potted-plant','more {{leaves}} grow'],['sunflower','the plant grows a {{flower}}']])),
  pg('Topic Test: Plant Needs (2)','Add up your marks from both pages.','Check plant parts and fair tests.',
   MA('3. Match the part to its job. Write the letter in the box. (4 marks)',['roots','stem','leaves','flower'],['take in water','carries water up','make food from sunlight','makes seeds']),
   CP('4. Will it grow well? Circle. (4 marks)',[['potted-plant','watered, in the sun',0],['wilted-flower','in a dark cupboard',1],['wilted-flower','no water for weeks',1],['seedling','damp soil, near a window',0]],GW),
   WR('5. Write two things a plant needs. (2 marks)',['1. ________________   2. ________________']),
   DR('Draw a healthy plant and label what it needs. (no marks)',100),
   HOW),
  pg('Word Mat: What Plants Need','Keep this mat on the table. Read the words together.','Know the key words and facts about what plants need.',
   CN(['droplet','sun','wind-face','potted-plant'],'Plants need <b>water</b>, <b>sunlight</b>, <b>air</b> and <b>space</b>. Most grow in <b>soil</b>.','Plant needs'),
   CN(['wilted-flower'],'No water → the plant <b>wilts</b> (droops). No light → it grows <b>pale</b> and thin. Too much water → the roots can rot.','When plants miss out'),
   CN(['cactus','sheaf-of-rice'],'A cactus needs only a little water. Rice needs a lot. Water a plant when the soil feels dry.','A little or a lot'),
   CY('A seed grows',[['droplet','seed and water'],['seedling','shoot'],['potted-plant','leaves'],['sunflower','flower']]),
   NO('<b>Fair test</b>: change only one thing, like light, and keep the rest the same.<br><b>Jobs</b>: roots take in water · stem carries it · leaves make food · flower makes seeds'),
   BK(['water','sunlight','air','space','soil','wilt','pale','shoot','fair test']))]);

 /* ---- Topic 14: Healthy habits and germs ---- */
 mo(77,'What Are Germs?',
  CN(['microbe','hand-with-fingers-splayed','sneezing-face'],'Germs hide on dirty hands, in sneezes and coughs, on dirty dishes and in rubbish. They can get into our body through our mouth, nose and eyes.','Where germs hide'),
  CP('Could there be germs here? Circle yes or no.',[['hand-with-fingers-splayed','hands after playing in mud',0],['sneezing-face','a sneeze',0],['wastebasket','the rubbish bin',0],['soap','clean hands after soap',1]],YN));
 mo(78,'Good Habits',
  CH('Circle the healthy choice.',[['Before bed',['brush teeth','eat sweets'],0],['A sneeze is coming',['use a tissue','sneeze on a friend'],0],['You are thirsty',['drink water','drink fizzy drink'],0],['After school',['play outside','sit inside all day'],0]]),
  CH('True or false? Circle.',[['Cutting our nails keeps germs out.',0],['We should brush our teeth once a month.',1],['Sleep helps our body rest.',0]],TF));
 mo(79,'Washing My Hands',
  CH('Which comes first? Circle.',[['',['wet your hands','dry your hands'],0],['',['rinse','put on soap'],1],['',['rub for 20 seconds','wet your hands'],1]]),
  CH('True or false? Circle.',[['Rub between your fingers too.',0],['A quick splash of water is enough.',1],['Dry your hands on a clean towel.',0]],TF));
 mo(80,'Healthy or Not?',
  SO('Sort the habits.',HN,['cutting nails','biting nails','eating fruit','staying up very late','washing hands','sharing a used cup'],[0,1,0,1,0,1]),
  WR('Write one habit you want to stop and one you want to start.',['Stop: ____________________  Start: ____________________']));
 mo(81,'When Do We Wash?',
  CN(['soap','fork-and-knife-with-plate','toilet'],'Wash your hands <b>before</b> you eat or touch food. Wash them <b>after</b> the toilet, after playing, after touching a pet, after sneezing and after touching rubbish.','Before and after'),
  CH('More. Circle yes or no.',[['After touching rubbish',0],['After blowing your nose',0],['Before helping Ammi cook',0],['After reading a book quietly',1]],YN),
  WR('Write one more time to wash your hands.',['______________________________________']));
 mo(82,'The Glitter Test',
  CH('True or false? Circle.',[['Germs can spread from hand to hand.',0],['Germs can stay on a pencil.',0],['Water alone takes off all the glitter.',1],['Soap helps take germs off.',0]],TF),
  WR('What does the glitter test teach us?',['______________________________________','______________________________________']));
 mo(83,'Why Do We Do It?',
  CH('Who am I? Circle.',[['I lift germs and dirt off your hands.',['soap','sand'],0],['I catch your sneeze.',['tissue','plate'],0],['I keep your teeth clean.',['toothbrush','hairbrush'],0],['I give your body rest.',['sleep','sweets'],0]]),
  CH('True or false? Circle.',[['Brushing stops holes in our teeth.',0],['Covering a sneeze stops germs spreading.',0],['Drinking water is bad for us.',1]],TF),
  NO('<b>No tissue?</b> Cough or sneeze into your elbow, not your hands. Then wash your hands.'));
 mo(84,'Healthy Sums',
  WP('More healthy sums.',['Ali washed his hands 3 times in the morning and 4 times in the afternoon. That is {{7}} times.','There were 10 tissues in a box. Noor used 3. {{7}} are left.','Saad ate 2 apples and 3 bananas this week. He ate {{5}} fruits.','A class has 5 sinks. 2 children wash at each sink. {{10}} children wash at once.']),
  CH('Which is more? Circle.',[['',['8 hours of sleep','5 hours of sleep'],0],['',['2 glasses of water','6 glasses of water'],1]]));
 mo(85,'Spread or Stop?',
  SO('Sort these too.',SS,['coughing into your elbow','coughing on a friend','washing fruit','eating with dirty hands','using your own cup','touching your eyes with dirty hands'],[1,0,1,0,1,0]),
  CH('Spot the mistake. Is the child right? Circle yes or no.',[['Hamid says: "I wash my hands only when they look dirty."',1],['Iqra says: "I use a tissue and throw it in the bin."',0],['Taha says: "Sharing a used spoon is fine."',1]],YN));
 mo(86,'My Healthy Week',
  CH('This week, did you...? Circle yes or no.',[['brush your teeth two times a day',0],['wash your hands before every meal',0],['drink water every day',0],['sleep early on school nights',0]],YN),
  WR('Ask a grown-up:',['What is your best healthy habit? ______________________']));
 addPages(S,'Healthy habits and germs',[
  pg('Germs Warm-up ★','Start here if this topic is new. Wash your hands together with soap and count to 20.','Know what germs are and simple ways to stop them.',
   CN(['microbe','soap','toothbrush'],'Germs are tiny living things. They are too small to see. Some can make us ill. Soap, water and good habits keep germs away.','Germs'),
   BK(['soap','teeth','tissue','water']),
   FP('A. Look and write. Use the words in the box.',[['soap','Wash with {{soap}}.'],['toothbrush','Brush your {{teeth}}.'],['roll-of-paper','Sneeze into a {{tissue}}.'],['potable-water','Drink clean {{water}}.']],2),
   CP('B. Healthy or not healthy? Circle.',[['soap','washing hands',0],['candy','sweets all day',1],['bed','sleeping early',0],['sneezing-face','sneezing on a friend',1]],HN)),
  pg('Germs Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how germs spread and how habits stop them.',
   CH('A. True or false? Circle.',[['Germs can spread when we share a used cup.',0],['Hands that look clean have no germs.',1],['Soap works better than water alone.',0],['Germs are big enough to see.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['soap','tissue','sweets'],2],['',['brush teeth','wash hands','bite nails'],2],['',['sneeze','cough','sleep'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "I rub soap between my fingers."',0],['Noor says: "I wash my hands after eating, not before."',1],['Saad says: "I keep my nails short and clean."',0]],YN),
   WR('D. Your friend has a cold. Write two things you can both do so the germs do not spread.',['1. ____________________________________','2. ____________________________________'])),
  pg('Topic Test: Germs (1)','A grown-up reads the instructions and marks the test out of 20.','Check germs and handwashing.',
   SC(20,10,16),
   BK(['wet','soap','rub','rinse','dry']),
   CY('1. Wash your hands. Use the words in the box. (5 marks)',[['droplet','{{wet}} your hands'],['soap','put on {{soap}}'],['bubbles','{{rub}} for 20 seconds'],['shower','{{rinse}} with water'],['roll-of-paper','{{dry}} with a clean towel']]),
   CH('2. True or false? Circle. (5 marks)',[['Germs are too small to see.',0],['Some germs can make us ill.',0],['We wash our hands only once a week.',1],['We wash our hands after the toilet.',0],['Germs cannot spread by a sneeze.',1]],TF)),
  pg('Topic Test: Germs (2)','Add up your marks from both pages.','Check healthy habits and why they help.',
   MA('3. Match the habit to why it helps. Write the letter in the box. (4 marks)',['brushing teeth','sleeping well','covering a sneeze','washing hands'],['keeps teeth clean','gives our body rest','stops germs flying','takes germs off hands']),
   SO('4. Sort. (4 marks)',SS,['using a tissue','sharing a used spoon','washing with soap','sneezing on a friend'],[1,0,1,0]),
   WR('5. Write two times we must wash our hands. (2 marks)',['1. ________________   2. ________________']),
   DR('Draw yourself washing your hands. (no marks)',100),
   HOW),
  pg('Word Mat: Healthy Habits and Germs','Keep this mat on the table. Read the words together.','Know the key words and facts about germs and healthy habits.',
   CN(['microbe'],'<b>germs</b>: tiny living things, too small to see. Some make us ill. They spread by hands, sneezes, coughs and shared cups.','Germs'),
   CY('Wash your hands',[['droplet','wet'],['soap','soap'],['bubbles','rub 20 seconds'],['shower','rinse'],['roll-of-paper','dry']]),
   CN(['toothbrush','bed','potable-water','person-running'],'Brush teeth two times a day · sleep early · drink clean water · play outside','Healthy habits'),
   NO('<b>Wash before</b>: eating, cooking · <b>Wash after</b>: toilet, playing, pets, sneezing, rubbish<br><b>No tissue?</b> Cough or sneeze into your elbow.'),
   BK(['germs','soap','rinse','tissue','sneeze','cough','elbow','habit','healthy']))]);
 /* D62 test pages just under target */
 mo(119,'Topic Test: My Body (1)',DR('Draw your face and label two sense organs. (no marks)',90));
 mo(134,'Topic Test: Plants (1)',DR('Draw a plant you have seen near your home. (no marks)',90));
});

/* Weekly Classroom topics (classroom_g1.js), added at the end so no page number moves */
DEPTH.push(({addTopic})=>CLASSROOM_W48.forEach(([sid,t])=>addTopic(sid,t)));

/* D81: Grade 1 Social Studies topics 1 to 4 (Family; Feelings; House rules; My school).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added after the Classroom topics so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const GN=['good','not good'],SN=['safe','not safe'],FEEL=['happy','sad','scared','angry'];

 /* ---- Topic 1: Family ---- */
 mo(1,'My Family',
  CN(['woman','man','girl','baby'],'A family is a group of people who love and look after each other. Families can be big or small.','What is a family?'),
  F('Fill in the blanks about your family.',['My mother is called ____________.','My father is called ____________.'],1));
 mo(2,'Family Words',
  CH('C. Circle the answer.',[['My mother’s mother is my ...',['Nani','Dadi'],0],['My father’s father is my ...',['Nana','Dada'],1],['My mother’s brother is my ...',['Mamoo','Chacha'],0],['My father’s sister is my ...',['Khala','Phuppo'],1]]));
 mo(3,'Big and Small Families',
  CN(['old-man','old-woman','man','woman','boy','girl'],'<b>Joint family</b>: grandparents, parents and children together. <b>Small family</b>: parents and children.','Two kinds of family'),
  CH('D. Joint family or small family? Circle.',[['Ammi, Abbu and two children.',1],['Dada, Dadi, Chacha, Ammi, Abbu and three children.',0]],['joint family','small family']));
 mo(4,'Helping at Home',
  CP('Who is helping? Circle yes or no.',[['broom','sweeping the floor',0],['potted-plant','watering the plants',0],['television','watching TV all day',1],['bed','making my bed',0]],YN),
  DR('Draw yourself helping at home.',60));
 addPages(S,'Family',[
  pg('Family Warm-up ★','Start here if this topic is new. Name the people in your home together.','Name family members and say who lives in our home.',
   CN(['woman','man','girl','boy'],'My family loves me. Ammi, Abbu, brothers and sisters are my family.','My family'),
   MA('A. Match the word to the family member. Write the letter in the box.',['Ammi','Abbu','Bhai','Behan'],['mother','father','brother','sister']),
   CP('B. Is this person old or young? Circle.',[['old-man','Dada',0],['baby','baby brother',1],['old-woman','Nani',0],['child','little sister',1]],['old','young']),
   BK(['love','help','family']),
   F('C. Use the words in the box.',['I {{love}} my family.','I {{help}} Ammi at home.','We are a happy {{family}}.'],1)),
  pg('Family Challenge ★★★','Read each question on your own first. A grown-up can help.','Work out family relations and explain why families help each other.',
   CH('A. True or false? Circle.',[['My father’s brother is my Chacha.',0],['My mother’s sister is my Phuppo.',1],['Every family has the same number of people.',1],['Grandparents are our parents’ parents.',0],['Family members help each other.',0]],TF),
   CH('B. Who is the odd one out? Circle it.',[['',['Dada','Dadi','teacher'],2],['',['Nana','Khala','guard'],2],['',['brother','sister','shopkeeper'],2]]),
   PA('Sara lives with Ammi, Abbu, her two brothers and her Dadi.'),
   F('C. Read and work it out.',['There are {{6}} people in Sara’s family.','Sara has {{2}} brothers.','Sara’s family is a {{joint}} family.'],1),
   WR('D. Why should children help at home?',['______________________________________','______________________________________'])),
  pg('Topic Test: Family (1)','A grown-up reads the instructions and marks the test out of 20.','Check family words and relations.',
   SC(20,10,16),
   MA('1. Match. Write the letter in the box. (6 marks)',['mother','father','brother','sister','grandmother','grandfather'],['Ammi','Abbu','Bhai','Behan','Dadi / Nani','Dada / Nana']),
   CH('2. Circle the answer. (4 marks)',[['My father’s brother is my ...',['Chacha','Mamoo'],0],['My mother’s sister is my ...',['Phuppo','Khala'],1],['My mother’s father is my ...',['Nana','Dada'],0],['My father’s sister is my ...',['Phuppo','Khala'],0]]),
   WR('Write the names of two people in your family. (no marks)',['1. ____________________   2. ____________________'])),
  pg('Topic Test: Family (2)','Add up your marks from both pages.','Check helping at home and kinds of family.',
   CH('3. Good helper or not? Circle. (6 marks)',[['Folding my clothes.',0],['Leaving my plate on the floor.',1],['Watering the plants.',0],['Shouting when Ammi asks for help.',1],['Putting my shoes in the rack.',0],['Throwing toys around the room.',1]],GN),
   BK(['joint','small','love','help']),
   F('4. Use the words in the box. (4 marks)',['A family with grandparents is a {{joint}} family.','Parents and children only make a {{small}} family.','Families {{love}} and look after each other.','I {{help}} by laying the dastarkhwan.'],1),
   HOW),
  pg('Word Mat: Family','Keep this mat on the table. Read the words together.','Know the key family words.',
   CN(['woman','man'],'<b>Ammi</b>: mother · <b>Abbu</b>: father','Parents'),
   CN(['boy','girl','baby'],'<b>Bhai</b>: brother · <b>Behan</b>: sister','Brothers and sisters'),
   CN(['old-man','old-woman'],'<b>Dada, Dadi</b>: father’s parents · <b>Nana, Nani</b>: mother’s parents','Grandparents'),
   NO('<b>Chacha</b>: father’s brother · <b>Phuppo</b>: father’s sister · <b>Mamoo</b>: mother’s brother · <b>Khala</b>: mother’s sister<br><b>joint family</b>: grandparents, parents and children live together · <b>small family</b>: parents and children'),
   NO('<b>How I help</b>: make my bed · fold my clothes · water the plants · lay the dastarkhwan · tidy my toys'),
   BK(['family','parents','grandparents','joint','small','love','help','respect']),
   DR('Draw your family.',90))]);

 /* ---- Topic 2: Feelings ---- */
 mo(5,'How Do They Feel?',
  CN(['smiling-face-with-smiling-eyes','crying-face','fearful-face','pouting-face'],'We can feel happy, sad, scared or angry. All feelings are OK. What we do with them matters.','Feelings'),
  CP('Look at the face. How does the person feel? Circle.',[['fearful-face','',2],['smiling-face-with-smiling-eyes','',0],['pouting-face','',3],['crying-face','',1]],FEEL),
  WR('Write about a time you felt proud.',['______________________________________']));
 mo(6,'Feelings Faces',
  DR('A scared face',110),
  BK(['happy','sad','angry','scared']),
  F('Use the words in the box.',['When I get a gift, I feel {{happy}}.','When my friend moves away, I feel {{sad}}.','When someone breaks my toy on purpose, I feel {{angry}}.','When I see a big dog barking, I feel {{scared}}.'],1));
 mo(7,'What Can I Do?',
  CN(['relieved-face','raised-hand'],'When a big feeling comes: stop, take three deep breaths, and tell a grown-up how you feel.','Calm down'),
  CH('Good choice or not? Circle.',[['I count to ten when I feel angry.',0],['I throw things when I am upset.',1],['I talk to Ammi when I feel scared.',0]],GN));
 addPages(S,'Feelings',[
  pg('Feelings Warm-up ★','Start here if this topic is new. Make each face with your grown-up.','Name four feelings from faces.',
   CN(['smiling-face-with-smiling-eyes','crying-face'],'When I smile, I feel happy. When I cry, I feel sad.','Happy and sad'),
   CP('A. How does the face feel? Circle.',[['smiling-face-with-smiling-eyes','',0],['crying-face','',1],['grinning-face-with-big-eyes','',0],['pensive-face','',1]],['happy','sad']),
   MA('B. Match the feeling to the face. Write the letter in the box.',['I got a new kite.','My balloon popped.','I heard a loud bang.','My brother took my toy.'],['happy','sad','scared','angry']),
   DR('C. Draw your face when you feel happy.',150)),
  pg('Feelings Challenge ★★★','Read each question on your own first. A grown-up can help.','Read feelings in stories and choose kind ways to act.',
   CH('A. True or false? Circle.',[['It is OK to feel angry sometimes.',0],['Hitting helps when we are angry.',1],['Two people can feel different about the same thing.',0],['We should laugh when a friend falls down.',1],['Talking about feelings can help.',0]],TF),
   PA('Ali’s team lost the cricket match. Ali kicked the ball away and shouted. His friend Omar said, "Let us take deep breaths and play again tomorrow."'),
   CH('B. Read and circle.',[['How did Ali feel?',['angry','happy'],0],['Was kicking the ball a good choice?',['yes','no'],1],['What did Omar want them to do?',['breathe and try again','go home and cry'],0]]),
   WR('C. What would you say to a friend who is sad?',['______________________________________'])),
  pg('Topic Test: Feelings (1)','A grown-up reads the instructions and marks the test out of 20.','Check naming feelings.',
   SC(20,10,16),
   {t:'match',faces:true,h:'1. How would you feel? Write the letter of the feeling in the box. (6 marks)',left:['I got a star for my work.','My fish died.','A big spider is on my bed.','Someone pushed me in the line.','We are going to Nani’s house tomorrow!','I finished a hard puzzle by myself.'],right:['happy','sad','scared','angry','excited','proud']},
   CP('2. Look at the face. Circle the feeling. (4 marks)',[['crying-face','',1],['pouting-face','',3],['smiling-face-with-smiling-eyes','',0],['fearful-face','',2]],FEEL)),
  pg('Topic Test: Feelings (2)','Add up your marks from both pages.','Check good ways to deal with feelings.',
   CH('3. Good choice or not? Circle. (6 marks)',[['Taking deep breaths when angry.',0],['Hitting my sister when I am upset.',1],['Telling a grown-up when I am scared.',0],['Saying sorry when I make a mistake.',0],['Laughing at a crying friend.',1],['Asking a lonely child to play.',0]],GN),
   BK(['feelings','calm','sorry','share']),
   F('4. Use the words in the box. (4 marks)',['Happy and sad are {{feelings}}.','Deep breaths help me feel {{calm}}.','I say {{sorry}} when I hurt someone.','I {{share}} my feelings with a grown-up.'],1),
   HOW),
  pg('Word Mat: Feelings','Keep this mat on the table. Read the words together.','Know feeling words and ways to feel calm.',
   CN(['smiling-face-with-smiling-eyes','grinning-face-with-big-eyes'],'<b>happy</b>: feeling good · <b>excited</b>: can’t wait! · <b>proud</b>: I did it!','Good feelings'),
   CN(['crying-face','fearful-face','pouting-face'],'<b>sad</b>: feeling down · <b>scared</b>: feeling afraid · <b>angry</b>: feeling cross','Big feelings'),
   CN(['relieved-face'],'<b>calm</b>: feeling still and peaceful','Calm'),
   NO('<b>When a big feeling comes</b>: stop · take three deep breaths · count to ten · tell a grown-up · draw how you feel<br><b>Be kind</b>: ask a sad friend what is wrong · let a lonely child join your game · say sorry'),
   BK(['feelings','happy','sad','scared','angry','excited','proud','calm']),
   DR('Draw a face that shows how you feel today.',120))]);

 /* ---- Topic 3: House rules ---- */
 mo(8,'House Rules',
  CN(['house','soap','bed'],'Rules tell us what to do. House rules keep us safe, clean and happy, and help everyone get along.','Why we have rules'),
  F('Finish the rules.',['We wash our hands before we {{eat}}.','We put our toys back in the {{box}}.'],1));
 mo(9,'Safe at Home',
  CN(['warning','electric-plug','fire'],'Some things at home can hurt us: fire, hot pans, sockets, sharp knives and medicines. Leave them to grown-ups.','Danger at home'),
  CP('Safe or not safe? Circle.',[['kitchen-knife','playing with a knife',1],['teddy-bear','playing with a teddy',0],['pill','eating pills as sweets',1],['books','reading a book',0]],SN));
 mo(10,'Social Studies Review',
  CH('C. True or false? Circle.',[['A joint family has grandparents living with us.',0],['It is OK to feel sad sometimes.',0],['We should open the door to strangers.',1],['We say salaam to guests.',0]],TF),
  WR('D. Write one house rule you follow every day.',['______________________________________']));
 addPages(S,'House rules',[
  pg('House Rules Warm-up ★','Start here if this topic is new. Talk about the rules in your home.','Know simple house rules.',
   CN(['soap','toothbrush','bed'],'At home we wash our hands, brush our teeth and go to bed on time.','Good habits'),
   CP('A. Is it a good rule? Circle yes or no.',[['soap','Wash hands before eating.',0],['toothbrush','Brush teeth at night.',0],['couch-and-lamp','Jump on the sofa.',1],['wastebasket','Put rubbish in the bin.',0]],YN),
   BK(['salaam','tidy','tap']),
   F('B. Use the words in the box.',['We say {{salaam}} to guests.','We keep our room {{tidy}}.','We turn off the {{tap}}.'],1),
   DR('C. Draw yourself following a house rule.',130)),
  pg('House Rules Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why rules matter and what to do when something is unsafe.',
   CH('A. True or false? Circle.',[['Rules help everyone at home.',0],['Matches are toys.',1],['We should take medicine only from a grown-up.',0],['It is fine to play with a hot iron.',1],['We call 1122 for Rescue in an emergency.',0]],TF),
   CH('B. Which rule keeps us safe? Circle it.',[['',['hold the stair railing','run down the stairs'],0],['',['touch the switch with wet hands','dry your hands first'],1],['',['open the door to anyone','ask a grown-up first'],1]]),
   WR('C. Why do we put toys away after playing?',['______________________________________','______________________________________'])),
  pg('Topic Test: House Rules (1)','A grown-up reads the instructions and marks the test out of 20.','Check good house rules.',
   SC(20,10,16),
   CH('1. Good rule or not? Circle. (6 marks)',[['Wash your hands before eating.',0],['Leave the tap running.',1],['Go to bed on time.',0],['Shout at guests.',1],['Switch off the fan when you leave.',0],['Put things back in their place.',0]],GN),
   CP('2. Safe or not safe? Circle. (4 marks)',[['fire','playing with fire',1],['books','reading in bed',0],['electric-plug','putting a pin in a socket',1],['soap','washing with soap',0]],SN),
   WR('Write one rule you follow at bedtime. (no marks)',['______________________________________'])),
  pg('Topic Test: House Rules (2)','Add up your marks from both pages.','Check emergency numbers and safety words.',
   MA('3. Match. Write the letter in the box. (4 marks)',['Police','Rescue','fire','a stranger at the door'],['15','1122','tell a grown-up fast','do not open it']),
   CH('4. True or false? Circle. (2 marks)',[['Medicine is safe to eat like sweets.',1],['We hold the railing on the stairs.',0]],TF),
   BK(['rules','safe','tidy','time']),
   F('5. Use the words in the box. (4 marks)',['{{Rules}} help us live together.','Rules keep us {{safe}}.','I keep my room {{tidy}}.','I go to bed on {{time}}.'],1),
   HOW),
  pg('Word Mat: House Rules','Keep this mat on the table. Read the words together.','Know house rules and safety at home.',
   CN(['soap','toothbrush'],'wash hands before eating · brush teeth · go to bed on time','Clean and healthy'),
   CN(['wastebasket','teddy-bear'],'put toys away · rubbish in the bin · keep my room tidy','Tidy'),
   CN(['waving-hand','handshake'],'say salaam to guests · speak softly · share and take turns','Good manners'),
   CN(['warning','fire','electric-plug'],'do not touch fire, hot pans, sockets, knives or medicines · never open the door to a stranger','Stay safe'),
   NO('<b>In an emergency</b>, ask a grown-up to call: Police <b>15</b> · Rescue <b>1122</b>'),
   BK(['rule','safe','danger','tidy','manners','emergency']),
   DR('Draw one rule from your home.',110))]);

 /* ---- Topic 4: My school ---- */
 mo(11,'People at School',
  CH('Who do you go to? Circle.',[['I want to borrow a book.',['librarian','guard'],0],['I do not understand my work.',['teacher','cleaner'],0],['Someone is at the gate.',['guard','librarian'],0],['Water spilled on the floor.',['cleaner','principal'],0]]),
  BK(['teacher','principal','guard']),
  F('Use the words in the box.',['The {{principal}} is the head of the school.','The {{guard}} keeps the gate safe.','My {{teacher}} helps me read and write.'],1),
  WR('Write the name of one person who helps you at school.',['______________________________________']));
 mo(12,'School Rules',
  CP('Good or not good? Circle.',[['raised-hand','putting up my hand',0],['wastebasket','putting litter in the bin',0],['person-running','running in the corridor',1],['books','tearing library books',1]],GN),
  BK(['line','hand','bin','time']),
  F('Use the words in the box.',['We stand in a straight {{line}}.','We raise our {{hand}} to speak.','We put rubbish in the {{bin}}.','We come to school on {{time}}.'],1));
 mo(13,'All About My School',
  CH('Circle the answer.',[['Where do we read books?',['library','canteen'],0],['Where do we play?',['playground','office'],0],['Where does the principal sit?',['office','gate'],0],['Where do we buy snacks?',['canteen','classroom'],0]]),
  F('Finish the sentences.',['My favourite place at school is the ____________.','At break I like to ____________.'],1));
 addPages(S,'My school',[
  pg('My School Warm-up ★','Start here if this topic is new. Talk about your school day.','Name people and things at school.',
   CN(['school','woman-teacher'],'I go to school to learn. My teacher helps me learn.','My school'),
   CP('A. Do we use it at school? Circle yes or no.',[['books','books',0],['pencil','a pencil',0],['bed','a bed',1],['backpack','a school bag',0]],YN),
   MA('B. Match. Write the letter in the box.',['teacher','guard','cleaner'],['teaches us','keeps the gate safe','keeps the school clean']),
   BK(['learn','play','read']),
   F('C. Use the words in the box.',['We {{learn}} in the classroom.','We {{play}} in the playground.','We {{read}} in the library.'],1)),
  pg('My School Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain school rules and match jobs to people.',
   CH('A. True or false? Circle.',[['The principal is the head of the school.',0],['The librarian cooks food in the canteen.',1],['We should run in the corridor.',1],['We listen when the teacher speaks.',0],['Sharing crayons is kind.',0]],TF),
   CH('B. Who is the odd one out? Circle it.',[['',['teacher','principal','pilot'],2],['',['library','classroom','airport'],2],['',['pencil','eraser','pillow'],2]]),
   CH('C. What should you do? Circle.',[['You find a pencil that is not yours.',['give it to the teacher','keep it'],0],['A new child has no one to play with.',['ask them to play','walk away'],0]]),
   WR('D. Why do we raise our hand to speak in class?',['______________________________________','______________________________________'])),
  pg('Topic Test: My School (1)','A grown-up reads the instructions and marks the test out of 20.','Check people at school and their jobs.',
   SC(20,10,16),
   MA('1. Match the person to the job. Write the letter in the box. (5 marks)',['teacher','principal','guard','cleaner','librarian'],['teaches us','runs the school','keeps the gate safe','keeps the school clean','looks after the books']),
   CH('2. Where do we do it? Circle. (5 marks)',[['read books',['library','canteen'],0],['play games',['playground','office'],0],['buy snacks',['canteen','library'],0],['learn with the teacher',['classroom','gate'],0],['meet the principal',['office','playground'],0]]),
   WR('Write the name of your school. (no marks)',['______________________________________'])),
  pg('Topic Test: My School (2)','Add up your marks from both pages.','Check school rules.',
   CH('3. Good or not good? Circle. (6 marks)',[['Raising my hand to speak.',0],['Throwing litter on the floor.',1],['Sharing crayons.',0],['Pushing in the line.',1],['Coming to school on time.',0],['Shouting in the library.',1]],GN),
   BK(['learn','rules','share','time']),
   F('4. Use the words in the box. (4 marks)',['We go to school to {{learn}}.','School {{rules}} keep us safe.','We {{share}} our things with friends.','We come to school on {{time}}.'],1),
   HOW),
  pg('Word Mat: My School','Keep this mat on the table. Read the words together.','Know people, places and rules at school.',
   CN(['woman-teacher','police-officer','broom'],'<b>teacher</b>: teaches us · <b>principal</b>: runs the school · <b>guard</b>: keeps the gate safe · <b>cleaner</b>: keeps the school clean · <b>librarian</b>: looks after the books','People'),
   CN(['school','books','playground-slide'],'<b>classroom</b>: we learn · <b>library</b>: we read · <b>playground</b>: we play · <b>canteen</b>: we buy snacks · <b>office</b>: the principal sits','Places'),
   CN(['raised-hand','wastebasket'],'raise your hand · walk, do not run · litter in the bin · be on time · share and take turns · listen to the teacher','Rules'),
   NO('<b>Good manners at school</b>: say salaam to the teacher · say please and thank you · wait for your turn · help a friend who is new'),
   BK(['school','teacher','principal','library','playground','rules','share','learn']),
   DR('Draw your school.',110))]);
});

/* D82: Grade 1 Social Studies topics 5 to 8 (Community helpers; Pakistan, my country; Road safety; Maps and directions).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SN=['safe','not safe'],DIR=['North','South','East','West'];
 const TOWN={t:'map',rows:['bread:Bakery|mosque:Mosque|national-park:Park','school:School|house:My house|hospital:Hospital','convenience-store:Shop|fire-engine:Fire station|crocodile:Zoo']};

 /* ---- Topic 5: Community helpers ---- */
 mo(14,'Who Helps Us?',
  CN(['health-worker','police-officer','firefighter','farmer'],'Community helpers are people whose work helps everyone around us. Every job is important.','Helpers'),
  FP('Who is it? Use the words in the box.',[['health-worker','I make sick people well. I am a {{doctor}}.'],['firefighter','I put out fires. I am a {{firefighter}}.'],['farmer','I grow wheat and rice. I am a {{farmer}}.'],['cook','I cook food for people. I am a {{cook}}.']],2),
  BK(['doctor','firefighter','farmer','cook']),
  WR('Which helper would you like to be? Why?',['I would like to be a ______________ because ______________.']));
 mo(15,'Where Do They Work?',
  CN(['hospital','school','post-office','fire-engine'],'Helpers work in different places: a hospital, a school, a post office, a fire station, a farm or a shop.','Places of work'),
  CP('Where does this helper work? Circle.',[['health-worker','doctor',0],['farmer','farmer',1],['woman-teacher','teacher',2],['firefighter','firefighter',3]],['hospital','farm','school','fire station']));
 mo(16,'Thank You, Helpers',
  CN(['clapping-hands','red-heart'],'We say thank you to helpers. We are polite to sweepers, guards, drivers and shopkeepers too.','Respect every helper'),
  CH('Kind or not kind? Circle.',[['Saying thank you to the postman.',0],['Making fun of the sweeper.',1],['Giving water to a worker on a hot day.',0],['Throwing litter after the street is swept.',1]],['kind','not kind']),
  DR('Draw a helper you saw this week.',120));
 addPages(S,'Community helpers',[
  pg('Community Helpers Warm-up ★','Start here if this topic is new. Talk about helpers you see every day.','Name helpers and say what they do.',
   CN(['health-worker','police-officer'],'A doctor helps us when we are ill. A police officer keeps us safe.','Two helpers'),
   CP('A. Who is it? Circle.',[['health-worker','',0],['police-officer','',1],['farmer','',2],['firefighter','',3]],['doctor','police officer','farmer','firefighter']),
   MA('B. Match the helper to the job. Write the letter in the box.',['doctor','farmer','teacher'],['makes sick people well','grows food','teaches children']),
   DR('C. Draw a helper.',90)),
  pg('Community Helpers Challenge ★★★','Read each question on your own first. A grown-up can help.','Work out which helper is needed and explain why every job matters.',
   CH('A. True or false? Circle.',[['A pilot flies an aeroplane.',0],['A farmer puts out fires.',1],['We call 1122 for Rescue.',0],['Only some jobs are important.',1],['A sweeper keeps our streets clean.',0]],TF),
   CH('B. Who is the odd one out? Circle it.',[['',['doctor','nurse','pilot'],2],['',['baker','farmer','firefighter'],2],['',['hospital','fire station','swing'],2]]),
   CH('C. Who do we need? Circle.',[['The kitchen is on fire.',['firefighter','baker'],0],['My tooth hurts.',['dentist','pilot'],0],['A letter must go to Nani.',['postman','farmer'],0],['The car will not start.',['mechanic','teacher'],0]]),
   WR('D. What would happen if there were no farmers?',['______________________________________','______________________________________'])),
  pg('Topic Test: Community Helpers (1)','A grown-up reads the instructions and marks the test out of 20.','Check helpers and their jobs.',
   SC(20,10,16),
   MA('1. Match the helper to the job. Write the letter in the box. (6 marks)',['doctor','farmer','firefighter','postman','baker','police officer'],['treats sick people','grows our food','puts out fires','brings letters','bakes bread','keeps us safe']),
   CH('2. Where do they work? Circle. (4 marks)',[['teacher',['school','farm'],0],['doctor',['hospital','bakery'],0],['pilot',['aeroplane','shop'],0],['farmer',['field','office'],0]]),
   WR('Write the name of one helper near your home. (no marks)',['______________________________________'])),
  pg('Topic Test: Community Helpers (2)','Add up your marks from both pages.','Check emergency numbers and respect for helpers.',
   MA('3. Who do you call? Write the letter in the box. (3 marks)',['Police','Rescue','Fire brigade'],['15','1122','16']),
   CH('4. Kind or not kind? Circle. (3 marks)',[['Saying thank you to the guard.',0],['Laughing at the sweeper.',1],['Waiting politely at the shop.',0]],['kind','not kind']),
   BK(['helpers','respect','tools','uniform']),
   F('5. Use the words in the box. (4 marks)',['People who help us are called {{helpers}}.','We show {{respect}} to every helper.','A doctor and a farmer use different {{tools}}.','A police officer wears a {{uniform}}.'],1),
   HOW),
  pg('Word Mat: Community Helpers','Keep this mat on the table. Read the words together.','Know helpers, their places and emergency numbers.',
   CN(['health-worker','woman-teacher','farmer'],'<b>doctor</b>: makes us well · <b>teacher</b>: teaches us · <b>farmer</b>: grows our food','Helpers'),
   CN(['police-officer','firefighter','pilot'],'<b>police officer</b>: keeps us safe · <b>firefighter</b>: puts out fires · <b>pilot</b>: flies a plane','More helpers'),
   CN(['hospital','post-office','fire-engine'],'hospital · school · post office · fire station · farm · bakery · shop','Places of work'),
   NO('<b>In an emergency</b>, ask a grown-up to call: Police <b>15</b> · Rescue <b>1122</b> · Fire brigade <b>16</b>'),
   BK(['helper','doctor','teacher','farmer','postman','baker','sweeper','thank you']),
   DR('Draw your favourite helper at work.',110))]);

 /* ---- Topic 6: Pakistan, my country ---- */
 mo(17,'National Symbols',
  CN(['goat','bird','blossom','evergreen-tree','mango'],'Every country has special things called <b>national symbols</b>. Pakistan’s are the markhor, the chukar, jasmine, the deodar tree and the mango.','Our national symbols'),
  BK(['markhor','chukar','jasmine','deodar','mango']),
  F('Use the words in the box.',['Our national fruit is the {{mango}}.','Our national bird is the {{chukar}}.','Our national animal is the {{markhor}}.','Our national flower is {{jasmine}}.','Our national tree is the {{deodar}}.'],1));
 mo(18,'Special Days',
  CN(['triangular-flag','fireworks','party-popper'],'On <b>Independence Day</b>, 14 August, we put up flags and lights. Pakistan was made on 14 August 1947.','Independence Day'),
  CH('Circle the answer.',[['Which day is Pakistan’s birthday?',['14 August','25 December'],0],['Whose birthday is 25 December?',['Quaid-e-Azam','Allama Iqbal'],0],['Whose birthday is 9 November?',['Allama Iqbal','Quaid-e-Azam'],0],['Which day is Pakistan Day?',['23 March','14 August'],0]]),
  WR('How does your family celebrate 14 August?',['______________________________________']));
 mo(19,'Our Leaders',
  CN(['old-man','scroll'],'<b>Quaid-e-Azam Muhammad Ali Jinnah</b> is the founder of Pakistan. <b>Allama Iqbal</b> is our national poet. He dreamed of a free country for Muslims.','Our leaders'),
  MA('Match. Write the letter in the box.',['Quaid-e-Azam','Allama Iqbal','Islamabad','Urdu'],['founder of Pakistan','national poet','capital city','national language']),
  CH('True or false? Circle.',[['Quaid-e-Azam was born in Karachi.',0],['Allama Iqbal was born in Sialkot.',0],['Lahore is the capital of Pakistan.',1]],TF));
 addPages(S,'Pakistan, my country',[
  pg('Pakistan Warm-up ★','Start here if this topic is new. Look at the flag together.','Know our country, flag and capital.',
   CN(['crescent-moon','star','triangular-flag'],'I live in <b>Pakistan</b>. Our flag is green and white with a crescent moon and a star.','My country'),
   CH('A. Circle the answer.',[['My country is ...',['Pakistan','China'],0],['Our flag is ...',['green and white','red and blue'],0],['On our flag there is a ...',['crescent and star','sun'],0]]),
   BK(['Pakistan','Islamabad','Urdu']),
   F('B. Use the words in the box.',['My country is {{Pakistan}}.','Our capital city is {{Islamabad}}.','Our national language is {{Urdu}}.'],1),
   DR('C. Colour or draw the flag of Pakistan.',140)),
  pg('Pakistan Challenge ★★★','Read each question on your own first. A grown-up can help.','Remember facts about Pakistan and explain what the flag means.',
   CH('A. True or false? Circle.',[['Pakistan was made in 1947.',0],['The national bird is the parrot.',1],['Allama Iqbal is our national poet.',0],['Karachi is the capital of Pakistan.',1],['Urdu is our national language.',0]],TF),
   CH('B. Which is the odd one out? Circle it.',[['',['markhor','chukar','lion'],2],['',['14 August','23 March','1 January'],2],['',['mango','jasmine','pizza'],2]]),
   NO('On our flag, the <b>green</b> part stands for Muslims and the <b>white</b> part stands for people of other religions living in Pakistan.'),
   CH('C. Read and circle.',[['What does the white part stand for?',['other religions','snow'],0],['What colour is the bigger part?',['green','white'],0]]),
   WR('D. Write one thing you love about Pakistan.',['______________________________________'])),
  pg('Topic Test: Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check national symbols.',
   SC(20,10,16),
   MA('1. Match the symbol. Write the letter in the box. (5 marks)',['national animal','national bird','national flower','national tree','national fruit'],['markhor','chukar','jasmine','deodar','mango']),
   CH('2. Circle the answer. (5 marks)',[['Capital of Pakistan',['Islamabad','Lahore'],0],['National language',['Urdu','English'],0],['Colours of our flag',['green and white','red and white'],0],['Founder of Pakistan',['Quaid-e-Azam','Allama Iqbal'],0],['National poet',['Allama Iqbal','Quaid-e-Azam'],0]]),
   WR('Write the name of the city you live in. (no marks)',['______________________________________'])),
  pg('Topic Test: Pakistan (2)','Add up your marks from both pages.','Check national days.',
   MA('3. Match the day to the date. Write the letter in the box. (4 marks)',['Independence Day','Pakistan Day','Quaid-e-Azam Day','Iqbal Day'],['14 August','23 March','25 December','9 November']),
   CH('4. True or false? Circle. (2 marks)',[['Pakistan was made in 1947.',0],['Quaid-e-Azam was born in Sialkot.',1]],TF),
   BK(['flag','crescent','proud','Pakistan']),
   F('5. Use the words in the box. (4 marks)',['We put up the {{flag}} on 14 August.','Our flag has a {{crescent}} and a star.','I am {{proud}} of my country.','I live in {{Pakistan}}.'],1),
   HOW),
  pg('Word Mat: Pakistan, My Country','Keep this mat on the table. Read the words together.','Know Pakistan’s symbols, days and leaders.',
   CN(['goat','bird','blossom','evergreen-tree','mango'],'<b>markhor</b>: national animal · <b>chukar</b>: national bird · <b>jasmine</b>: national flower · <b>deodar</b>: national tree · <b>mango</b>: national fruit','National symbols'),
   CN(['triangular-flag','crescent-moon','star'],'green and white flag with a crescent moon and a star · capital <b>Islamabad</b> · language <b>Urdu</b>','Our country'),
   NO('<b>Special days</b>: Pakistan Day <b>23 March</b> · Independence Day <b>14 August</b> · Iqbal Day <b>9 November</b> · Quaid-e-Azam Day <b>25 December</b>'),
   NO('<b>Leaders</b>: Quaid-e-Azam Muhammad Ali Jinnah, founder of Pakistan, born in Karachi · Allama Iqbal, national poet, born in Sialkot'),
   BK(['Pakistan','flag','capital','founder','poet','symbol','independence','proud']),
   DR('Draw something that makes you think of Pakistan.',110))]);

 /* ---- Topic 7: Road safety ---- */
 mo(20,'Traffic Lights',
  CN(['vertical-traffic-light'],'<b>Red</b> means stop. <b>Yellow</b> means get ready. <b>Green</b> means go. Cars and people both follow traffic lights.','Traffic lights'),
  CH('What should the car do? Circle.',[['The light is red.',['stop','go'],0],['The light is green.',['go','stop'],0],['The light is yellow.',['get ready','go fast'],0]]),
  BK(['red','yellow','green']),
  F('Use the words in the box.',['Stop at a {{red}} light.','Get ready at a {{yellow}} light.','Go at a {{green}} light.'],1),
  DR('Colour the traffic light: red at the top, yellow in the middle, green at the bottom.',90));
 mo(21,'Safe or Not Safe?',
  CP('Safe or not safe? Circle.',[['motorcycle','riding a motorbike with no helmet',1],['automobile','sitting with a seatbelt on',0],['bus','putting hands out of the bus window',1],['person-walking','walking on the footpath',0]],SN),
  CN(['bus-stop','bus'],'Wait at the bus stop. Get on and off only when the bus has stopped.','At the bus stop'),
  WR('Write one road rule your family follows.',['______________________________________']));
 mo(22,'Stop, Look, Listen',
  CN(['stop-sign','eyes','ear'],'Before we cross: <b>stop</b> at the edge, <b>look</b> right, left and right again, <b>listen</b> for cars, then cross straight over when it is safe.','How to cross'),
  CY('The safe way to cross. Say each step.',[['stop-sign','Stop at the edge'],['eyes','Look right, left, right'],['ear','Listen for cars'],['person-walking','Cross with a grown-up']]));
 addPages(S,'Road safety',[
  pg('Road Safety Warm-up ★','Start here if this topic is new. Talk about the roads near your home.','Know traffic light colours and hold a grown-up’s hand.',
   CN(['vertical-traffic-light','person-walking'],'On the road, I hold a grown-up’s hand. I look at the traffic light.','Safe on the road'),
   MA('A. Match the colour to what it means. Write the letter in the box.',['red','yellow','green'],['stop','get ready','go']),
   CP('B. Safe or not safe? Circle.',[['person-walking','walking with Abbu',0],['person-running','running across the road',1],['soccer-ball','playing ball on the road',1],['automobile','wearing a seatbelt',0]],SN),
   BK(['hand','stop']),
   F('C. Use the words in the box.',['I hold a grown-up’s {{hand}}.','Red means {{stop}}.'],1),
   DR('D. Draw a traffic light.',90)),
  pg('Road Safety Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain road rules and choose the safe thing to do.',
   CH('A. True or false? Circle.',[['We look right, then left, then right again.',0],['It is safe to cross between parked cars.',1],['A helmet keeps our head safe on a motorbike.',0],['We can play cricket on a busy road.',1],['A zebra crossing is a safe place to cross.',0]],TF),
   PA('Hamza and his sister were going to school. The bus stopped. Hamza ran out and across the road to see his friend. A car honked loudly!'),
   CH('B. Read and circle.',[['Was Hamza safe?',['yes','no'],1],['What should he have done?',['wait and cross with a grown-up','run faster'],0],['Where should he cross?',['zebra crossing','behind the bus'],0]]),
   WR('C. Why should children sit in the back seat of a car?',['______________________________________','______________________________________'])),
  pg('Topic Test: Road Safety (1)','A grown-up reads the instructions and marks the test out of 20.','Check traffic lights and safe crossing.',
   SC(20,10,16),
   MA('1. Match. Write the letter in the box. (3 marks)',['red','yellow','green'],['stop','get ready','go']),
   CH('2. Safe or not safe? Circle. (6 marks)',[['Crossing at the zebra crossing.',0],['Running across the road.',1],['Wearing a seatbelt.',0],['Playing on the road.',1],['Holding a grown-up’s hand.',0],['Putting my head out of the car window.',1]],SN),
   BK(['Stop','Look','Listen']),
   F('3. Put the rule in order. Use the words in the box. (3 marks)',['First {{Stop}} at the edge.','Then {{Look}} right and left.','Then {{Listen}} for cars.'],1)),
  pg('Topic Test: Road Safety (2)','Add up your marks from both pages.','Check road safety words.',
   CH('4. Circle the answer. (4 marks)',[['We walk on the ...',['footpath','road'],0],['On a motorbike we wear a ...',['helmet','cap'],0],['In a car we wear a ...',['seatbelt','scarf'],0],['We wait for the bus at the ...',['bus stop','crossing'],0]]),
   BK(['zebra','warden','safe','bridge']),
   F('5. Use the words in the box. (4 marks)',['A {{zebra}} crossing has black and white stripes.','A traffic {{warden}} helps cars and people move safely.','We cross when it is {{safe}}.','An overhead {{bridge}} goes over a busy road.'],1),
   DR('Draw yourself wearing a seatbelt in the car. (no marks)',110),
   HOW),
  pg('Word Mat: Road Safety','Keep this mat on the table. Read the words together.','Know road safety rules and words.',
   CN(['vertical-traffic-light'],'<b>red</b>: stop · <b>yellow</b>: get ready · <b>green</b>: go','Traffic lights'),
   CN(['stop-sign','eyes','ear'],'<b>Stop</b> at the edge · <b>Look</b> right, left, right · <b>Listen</b> for cars · cross with a grown-up','Stop, look, listen'),
   CN(['automobile','motorcycle','bus'],'seatbelt in the car · helmet on a motorbike · hands inside the bus · wait for the bus to stop','Riding safely'),
   NO('<b>Safe places to cross</b>: zebra crossing · overhead bridge · where a traffic warden helps<br><b>Never</b>: play on the road · cross between parked cars · run across'),
   BK(['traffic','zebra crossing','footpath','seatbelt','helmet','warden','safe','danger']),
   DR('Draw yourself crossing the road safely.',100))]);

 /* ---- Topic 8: Maps and directions ---- */
 mo(23,'What Is a Map?',
  CP('Is it a map? Circle yes or no.',[['world-map','a map of the world',0],['teddy-bear','a teddy bear',1],['compass','a compass',1],['round-pushpin','a pin showing a place on a map',1]],YN),
  WR('Name two things a map can help you find.',['1. ____________________   2. ____________________']));
 mo(24,'The Four Directions',
  CH('Circle the answer.',[['Which direction is at the top of most maps?',DIR,0],['Which direction is on the left?',DIR,3],['Where does the Sun rise?',DIR,2]]),
  DR('Draw a compass rose with N, S, E and W.',80));
 mo(26,'Map Key',
  MA('Match the symbol to the place. Write the letter in the box.',['a cross','a tree','a book','a slide'],['hospital','park','library','playground']));
 mo(28,'Opposite Directions',
  CH('Circle the opposite.',[['North',DIR,1],['East',DIR,3]]));
 mo(29,'Places in Our Town',
  CH('Where would you go? Circle.',[['I want to post a letter.',['post office','zoo'],0],['I want to see animals.',['zoo','bank'],0]]));
 mo(30,'My Classroom Map',
  CH('True or false? Circle.',[['The bookshelf is in the north.',0],['The bin is west of the door.',1]],TF));
 mo(32,'Maps Review',
  BK(['map','key','compass']),
  F('Use the words in the box.',['A {{map}} shows a place from above.','The map {{key}} tells us what symbols mean.','A {{compass}} shows directions.'],1));
 addPages(S,'Maps and directions',[
  pg('Maps Warm-up ★','Start here if this topic is new. Point to each direction in your room.','Know that a map shows a place from above and name North, South, East and West.',
   CN(['world-map','bird'],'A map is a picture of a place seen from above, like a bird sees it.','A map'),
   CN(['compass'],'<b>N</b> North (top) · <b>S</b> South (bottom) · <b>E</b> East (right) · <b>W</b> West (left)','Four directions'),
   BK(['North','South','East','West']),
   F('A. Use the words in the box.',['At the top of the map is {{North}}.','At the bottom is {{South}}.','On the right is {{East}}.','On the left is {{West}}.'],1),
   FP('B. Look at the Sun.',[['sunrise','The Sun rises in the {{East}}.'],['sunset','The Sun sets in the {{West}}.']],2),
   DR('C. Draw a map of your table from above.',110)),
  pg('Maps Challenge ★★★','Use the town map. North is at the top. Think carefully.','Solve two-step direction problems and spot mistakes.',
   TOWN,
   {...WP('A. Work it out.',['Start at the park. Walk 1 block west, then 1 block south. Where are you? {{My house}}','Start at the shop. Walk 2 blocks east. Where are you? The {{Zoo}}.','Start at the bakery. Walk 2 blocks south. Where are you? The {{Shop}}.']),nq:1},
   CH('B. Spot the mistake. True or false? Circle.',[['The mosque is south of my house.',1],['The hospital is east of my house.',0],['The zoo is west of the shop.',1]],TF)),
  pg('Topic Test: Maps (1)','A grown-up reads the instructions and marks the test out of 20.','Check directions and map words.',
   SC(20,10,16),
   BK(['North','South','East','West']),
   F('1. Use the words in the box. (4 marks)',['The top of a map is {{North}}.','The opposite of North is {{South}}.','The Sun rises in the {{East}}.','The left of a map is {{West}}.'],2),
   MA('2. Match. Write the letter in the box. (4 marks)',['map','compass','map key','symbol'],['a drawing from above','shows directions','explains the symbols','a small picture']),
   CH('3. True or false? Circle. (2 marks)',[['A map shows a place from above.',0],['East is opposite to North.',1]],TF),
   CH('4. Circle the answer. (4 marks)',[['The opposite of East',DIR,3],['The opposite of South',DIR,0],['Where does the Sun set?',DIR,3],['Which side of a map is East?',['left','right'],1]])),
  pg('Topic Test: Maps (2)','Use the town map. North is at the top. Add up your marks from both pages.','Find places on a map using directions.',
   TOWN,
   {...F('5. Write the place. (6 marks)',['North of my house: the {{Mosque}}.','South of my house: the {{Fire station}}.','East of my house: the {{Hospital}}.','West of my house: the {{School}}.','East of the bakery: the {{Mosque}}.','West of the fire station: the {{Shop}}.'],2),nq:1},
   HOW),
  pg('Word Mat: Maps and Directions','Keep this mat on the table. Read the words together.','Know map words and the four directions.',
   CN(['world-map','round-pushpin'],'<b>map</b>: a drawing of a place from above · <b>symbol</b>: a small picture for a place · <b>map key</b>: tells us what each symbol means','Map words'),
   CN(['compass'],'<b>North</b> top · <b>South</b> bottom · <b>East</b> right · <b>West</b> left','Directions'),
   CN(['sunrise','sunset'],'The Sun rises in the <b>East</b> and sets in the <b>West</b>.','The Sun helps us'),
   NO('<b>Opposites</b>: North and South · East and West<br><b>Map key ideas</b>: a tree for a park · a book for a library · a slide for a playground · a cross for a hospital'),
   BK(['map','compass','key','symbol','North','South','East','West']),
   DR('Draw a map of your street with a map key.',110))]);
});

/* D83: Grade 1 Social Studies topics 9 to 12 (Learning at school; Days, weeks and the calendar; Our neighbourhood; Transport then and now).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SN=['safe','not safe'],GB=['good choice','bad choice'];
 const DAYS='Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday';
 const CAL=h=>({t:'boxes',h,rows:['Sun|Mon|Tue|Wed|Thu|Fri|Sat','1|2|3|4|5|6|7','8|9|10|11|12|13|14','15|16|17|18|19|20|21','22|23|24|25|26|27|28','29|30']});
 const NMAP={t:'map',rows:['post-office:Post office|school:School|national-park:Park','convenience-store:Shop|house:My house|mosque:Mosque','hospital:Clinic|bread:Bakery|station:Station']};

 /* ---- Topic 9: Learning at school ---- */
 mo(33,'My School',
  CP('What do we do at school? Circle yes or no.',[['books','read books',0],['pencil','write and draw',0],['bed','sleep all day',1],['soccer-ball','play with friends at break',0],['television','watch TV in class all day',1]],YN),
  WR('What did you learn at school today?',['Today I learnt ______________________________.']));
 mo(34,'People at School',
  CN(['woman-teacher','books','health-worker','broom'],'Many people work at school. Each one has a job that helps us learn and stay safe.','School helpers'),
  CH('Who do you go to? Circle.',[['I fell and hurt my knee.',['nurse','librarian'],0],['I want a new storybook.',['librarian','guard'],0],['I do not understand my sum.',['teacher','cleaner'],0],['Water has spilt on the floor.',['cleaner','principal'],0],['A stranger is at the gate.',['guard','librarian'],0]]),
  WR('Write the name of one person who helps at your school.',['______________________________________']));
 mo(35,'Our Principal',
  CN(['office-building','clipboard'],'The <b>principal</b> is the head of the school. The principal looks after teachers, children and the whole building.','The head of the school'),
  CH('True or false? Circle.',[['The principal is the head of the school.',0],['The principal wants children to be safe.',0],['The principal never talks to the teachers.',1],['We greet the principal politely.',0]],TF),
  WR('If I were the principal, I would ...',['______________________________________','______________________________________']),
  DR('Draw your principal’s office.',60));
 mo(36,'Places in School',
  FP('Look at the picture. Name the place.',[['books','We borrow books in the {{library}}.'],['playground-slide','We slide in the {{playground}}.'],['artist-palette','We paint in the {{art room}}.'],['sandwich','We buy a snack in the {{canteen}}.']],2),
  CH('Where should you go? Circle.',[['It is lunch break and you are hungry.',['canteen','library'],0],['You want to read quietly.',['library','playground'],0],['It is time for maths.',['classroom','canteen'],0]]),
  WR('My favourite place in school is ...',['______________________________________']));
 mo(37,'School Rules',
  CN(['raised-hand','handshake','litter-in-bin-sign'],'Rules help everyone learn, play fairly and stay safe. When we follow rules, school is a happy place.','Why we have rules'),
  CH('Which rule keeps us safe? Circle.',[['Walk in the corridor.',['safe','unsafe'],0],['Push in the line.',['safe','unsafe'],1],['Hold the rail on the stairs.',['safe','unsafe'],0],['Climb on the desks.',['safe','unsafe'],1]]),
  WR('Write one more good school rule.',['______________________________________']));
 mo(38,'KG and Grade 1',
  CN(['baby-chick','hatching-chick'],'We grow every year. In Grade 1 we read more, write more and do harder sums than in KG.','Growing up'),
  CH('True or false? Circle.',[['In Grade 1 we can read more words than in KG.',0],['We are smaller now than in KG.',1],['In Grade 1 we write in notebooks.',0],['We still play and make friends in Grade 1.',0]],TF),
  WR('Write two new things you can do in Grade 1.',['1. ______________________________________','2. ______________________________________']));
 mo(39,'We Learn Everywhere',
  MA('What can we learn here? Write the letter in the box.',['park','kitchen','market','museum','mosque'],['names of birds and trees','measuring flour and water','counting money','things from long ago','to be quiet and polite']),
  FP('Who teaches us at home? Fill in.',[['old-woman','{{Dadi}} tells me stories.'],['man','{{Abbu}} helps me count.']],2),
  WR('Write one thing you learnt at home.',['______________________________________']),
  DR('Draw a place where you learnt something new.',55));
 mo(40,'Main Ideas',
  CH('True or false? Circle.',[['We learn only at school.',1],['The guard keeps the gate safe.',0],['Rules make school unfair.',1],['Teachers help us learn.',0],['A library has books.',0]],TF),
  WR('Write the most important thing you learnt in this topic.',['______________________________________','______________________________________']));
 mo(41,'My Day at School',
  CY('A school day. Say each step.',[['backpack','Pack my bag'],['school','Assembly'],['books','Lessons'],['sandwich','Lunch break'],['house','Home time']]),
  CH('Morning or afternoon? Circle.',[['We line up for assembly.',['morning','afternoon'],0],['We go home after school.',['morning','afternoon'],1],['We have our first lesson.',['morning','afternoon'],0]]),
  WR('What is the best part of your school day?',['______________________________________']),
  DR('Draw yourself at lunch break.',120));
 mo(42,'I Love My School',
  BK(['friends','teacher','books','playground']),
  F('Use the words in the box.',['I play with my {{friends}}.','My {{teacher}} is kind.','I read {{books}} in the library.','I run in the {{playground}}.'],2),
  WR('Write a thank-you note to someone at school.',['Dear ______________, thank you for ______________________.']),
  CH('What do you like at school? Circle yes or no.',[['reading stories',0],['art and colouring',0],['playing at break',0]],YN));
 addPages(S,'Learning at school',[
  pg('School Warm-up ★','Start here if this topic is new. Talk about your school together.','Name things and people at school.',
   CN(['school','woman-teacher','books'],'At school I learn, I play and I make friends. My teacher helps me.','My school'),
   CP('A. What do we find at school? Circle yes or no.',[['books','books',0],['pencil','pencils',0],['bathtub','a bathtub',1],['woman-teacher','a teacher',0]],YN),
   MA('B. Match. Write the letter in the box.',['teacher','guard','librarian'],['teaches us','keeps the gate safe','looks after books']),
   BK(['learn','play']),
   F('C. Use the words in the box.',['At school we {{learn}}.','At break we {{play}}.'],1),
   DR('D. Draw your classroom.',70)),
  pg('School Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain school rules and solve school problems.',
   CH('A. True or false? Circle.',[['The principal is the head of the school.',0],['We can only learn from books.',1],['Rules help us stay safe.',0],['The canteen is for reading.',1],['A nurse helps when we feel ill.',0]],TF),
   CH('B. Which is the odd one out? Circle it.',[['',['library','classroom','kitchen at home'],2],['',['teacher','guard','pilot'],2],['',['line up','share','push'],2]]),
   PA('Zara saw a new girl sitting alone in the playground. Zara went and said, "Hello! Do you want to play with us?" The new girl smiled.'),
   CH('C. Read and circle.',[['Who was alone?',['a new girl','Zara'],0],['Was Zara kind?',['yes','no'],0],['What can you do for a new child?',['play with them','laugh at them'],0]])),
  pg('Topic Test: Learning at School (1)','A grown-up reads the instructions and marks the test out of 20.','Check school helpers and places.',
   SC(20,10,16),
   MA('1. Match the helper to the job. Write the letter in the box. (5 marks)',['principal','teacher','librarian','nurse','guard'],['head of the school','teaches the class','looks after books','helps when we are hurt','keeps the gate safe']),
   CH('2. Where do we go? Circle. (4 marks)',[['to borrow a book',['library','canteen'],0],['to buy a snack',['canteen','office'],0],['to run and play',['playground','library'],0],['to have lessons',['classroom','canteen'],0]]),
   WR('Write the name of your school. (no marks)',['______________________________________'])),
  pg('Topic Test: Learning at School (2)','Add up your marks from both pages.','Check school rules and learning everywhere.',
   CH('3. Good choice or bad choice? Circle. (4 marks)',[['Raise your hand to speak.',0],['Run on the stairs.',1],['Share with a friend.',0],['Throw litter on the floor.',1]],GB),
   CH('4. Can we learn here? Circle yes or no. (3 marks)',[['at home',0],['at the market',0],['at the park',0]],YN),
   BK(['learn','rules','friends','safe']),
   F('5. Use the words in the box. (4 marks)',['We go to school to {{learn}}.','Schools have {{rules}}.','We make {{friends}} at school.','The guard keeps us {{safe}}.'],1),
   HOW),
  pg('Word Mat: Learning at School','Keep this mat on the table. Read the words together.','Know school words, helpers and places.',
   CN(['woman-teacher','health-worker','books'],'<b>principal</b>: head of the school · <b>teacher</b>: teaches us · <b>librarian</b>: looks after books · <b>nurse</b>: helps when we are hurt · <b>guard</b>: keeps the gate safe · <b>cleaner</b>: keeps school clean','People at school'),
   CN(['school','playground-slide','sandwich'],'classroom · library · playground · canteen · art room · office','Places at school'),
   NO('<b>Good school rules</b>: raise your hand · walk, do not run · share · line up quietly · put litter in the bin'),
   NO('<b>We learn everywhere</b>: at school · at home · at the park · at the market · at a museum'),
   BK(['school','learn','rules','friends','principal','library','playground','share']),
   DR('Draw your favourite place at school.',110))]);

 /* ---- Topic 10: Days, weeks and the calendar ---- */
 mo(43,'Days of the Week',
  {t:'boxes',h:'Write the missing days in order.',rows:['Monday|{{Tuesday}}|Wednesday|{{Thursday}}','Friday|{{Saturday}}|{{Sunday}}']},
  CH('Circle the answer.',[['Which day comes after Sunday?',['Monday','Saturday'],0],['Which day comes before Saturday?',['Friday','Sunday'],0],['How many days are in a week?',['7','5'],0]]),
  WR('My favourite day is ...',['My favourite day is ____________ because ____________.']));
 mo(44,'Before and After',
  CN(['left-arrow','right-arrow'],'The day <b>before</b> comes first. The day <b>after</b> comes next. Tuesday is before Wednesday. Thursday is after Wednesday.','Before and after'),
  {t:'boxes',h:'Write the day before and the day after.',rows:['{{Monday}}|Tuesday|{{Wednesday}}','{{Thursday}}|Friday|{{Saturday}}','{{Saturday}}|Sunday|{{Monday}}','{{Tuesday}}|Wednesday|{{Thursday}}']},
  F('Which day is between?',['Monday, {{Tuesday}}, Wednesday','Friday, {{Saturday}}, Sunday','Wednesday, {{Thursday}}, Friday'],1));
 mo(45,'Weekday or Weekend?',
  CN(['school','house'],'<b>Weekdays</b> are Monday to Friday. Most children go to school on weekdays. <b>Weekend</b> days are Saturday and Sunday.','Weekdays and weekend'),
  F('Fill in the numbers.',['There are {{5}} weekdays.','There are {{2}} weekend days.','5 + 2 = {{7}} days in a week.'],1),
  WR('What do you do at the weekend?',['On Saturday I ______________________.','On Sunday I ______________________.']),
  DR('Draw something you like to do at the weekend.',65));
 mo(46,'Months of the Year',
  {t:'boxes',h:'Write the missing months.',rows:['January|{{February}}|March|{{April}}','May|{{June}}|July|{{August}}','{{September}}|October|{{November}}|December']},
  CH('Circle the answer.',[['The first month of the year is ...',['January','December'],0],['The last month of the year is ...',['December','June'],0],['Which month comes after March?',['April','May'],0],['Which month comes before August?',['July','September'],0]]),
  WR('My birthday is in ...',['______________________________________']));
 mo(47,'Reading a Calendar',
  CAL('Look at this month.'),
  F('Use the calendar to answer.',['The 3rd is a {{Tuesday}}.','The 10th is a {{Tuesday}}.','The last day of the month is the {{30th}}.','The 30th is a {{Monday}}.','The first Friday is the {{6th}}.'],2));
 mo(48,'How Many?',
  CN(['spiral-calendar','calendar'],'7 days make <b>one week</b>. 12 months make <b>one year</b>. Most months have 30 or 31 days.','Time words'),
  F('Fill in the numbers.',['Days in two weeks: {{14}}','Weekdays in two weeks: {{10}}','Months in half a year: {{6}}','Days in January: {{31}}'],1),
  CH('Circle the longer time.',[['',['1 day','1 week'],1],['',['1 month','1 week'],0],['',['1 year','1 month'],0],['',['2 days','1 week'],1]]),
  WR('How old are you? How many years is that?',['I am ______ years old.']));
 mo(49,'Yesterday, Today, Tomorrow',
  CY('Today is Wednesday.',[['left-arrow','yesterday: Tuesday'],['spiral-calendar','today: Wednesday'],['right-arrow','tomorrow: Thursday']]),
  F('Fill in the day.',['If today is Friday, yesterday was {{Thursday}}.','If today is Friday, tomorrow is {{Saturday}}.','If today is Sunday, tomorrow is {{Monday}}.','If today is Monday, yesterday was {{Sunday}}.'],1),
  WR('Write about yesterday and tomorrow.',['Yesterday I ______________________.','Tomorrow I will ______________________.']));
 mo(50,'My Week',
  WR('Write some more days.',['Tuesday: ________________________','Thursday: ________________________','Saturday: ________________________']),
  CH('Every day or once a week? Circle.',[['I brush my teeth.',['every day','once a week'],0],['I sleep at night.',['every day','once a week'],0],['Friday is the last school day of the week.',['every day','once a week'],1]]),
  DR('Draw the best day of your week.',130));
 mo(51,'Calendar Word Problems',
  WP('Solve these too.',['Today is Wednesday. In 2 days it will be {{Friday}}.','Nani comes in 3 days. Today is Saturday. She comes on {{Tuesday}}.','Hamza reads a book every day for one week. He reads on {{7}} days.']),
  WR('Make up your own calendar problem.',['______________________________________','______________________________________']));
 mo(52,'Special Days',
  CN(['triangular-flag','birthday-cake','party-popper'],'A calendar helps us remember special days, like national days, birthdays and holidays.','Special days'),
  MA('Match. Write the letter in the box.',['Pakistan Day','Independence Day','Quaid-e-Azam Day'],['23 March','14 August','25 December']),
  CH('Circle the month.',[['Which month comes first in the year?',['March','August'],0],['Which month is the last of the year?',['December','August'],0]]),
  DR('Draw how you celebrate your birthday.',120));
 addPages(S,'Days, weeks and the calendar',[
  pg('Calendar Warm-up ★','Start here if this topic is new. Say the days of the week together.','Say the days of the week and know there are 7.',
   CN(['spiral-calendar'],'A week has <b>7 days</b>: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.','Days of the week'),
   {t:'boxes',h:'A. Copy the days in order.',rows:['Monday|{{Tuesday}}|{{Wednesday}}','{{Thursday}}|{{Friday}}','{{Saturday}}|{{Sunday}}']},
   CH('B. Weekday or weekend? Circle.',[['Monday',0],['Sunday',1],['Thursday',0],['Saturday',1]],['weekday','weekend']),
   BK(['7','today']),
   F('C. Use the words in the box.',['A week has {{7}} days.','The day happening now is {{today}}.'],1),
   DR('D. Draw what you do on Sunday.',50)),
  pg('Calendar Challenge ★★★','Read each question on your own first. A grown-up can help.','Solve calendar puzzles and spot mistakes.',
   CH('A. True or false? Circle.',[['There are 12 months in a year.',0],['Saturday comes after Sunday.',1],['December is the first month.',1]],TF),
   CAL('B. Look at this month.'),
   {...WP('C. Work it out.',['Sara’s party is on the 18th. It is a {{Wednesday}}.','Today is the 8th. In one week it will be the {{15th}}.','How many Saturdays are in this month? {{4}}']),nq:1}),
  pg('Topic Test: Calendar (1)','A grown-up reads the instructions and marks the test out of 20.','Check days and months in order.',
   SC(20,10,16),
   {t:'boxes',h:'1. Write the missing days. (4 marks)',rows:['Monday|{{Tuesday}}|Wednesday|{{Thursday}}','Friday|{{Saturday}}|{{Sunday}}']},
   {t:'boxes',h:'2. Write the missing months. (4 marks)',rows:['January|{{February}}|March','April|{{May}}|June','{{July}}|August|September','October|November|{{December}}']},
   CH('3. Weekday or weekend? Circle. (2 marks)',[['Saturday',1],['Tuesday',0]],['weekday','weekend']),
   WR('Write today’s day. (no marks)',['Today is ______________________.'])),
  pg('Topic Test: Calendar (2)','Add up your marks from both pages.','Check time words and calendar facts.',
   F('4. Fill in the numbers. (4 marks)',['Days in a week: {{7}}','Months in a year: {{12}}','Weekdays: {{5}}','Weekend days: {{2}}'],2),
   F('5. Fill in the day. (3 marks)',['If today is Monday, tomorrow is {{Tuesday}}.','If today is Monday, yesterday was {{Sunday}}.','The day after Thursday is {{Friday}}.'],1),
   MA('6. Match the special day to its month. Write the letter in the box. (3 marks)',['Independence Day','Pakistan Day','Quaid-e-Azam Day'],['August','March','December']),
   DR('Draw your favourite day of the week. (no marks)',110),
   HOW),
  pg('Word Mat: Days, Weeks and the Calendar','Keep this mat on the table. Read the words together.','Know the days, the months and time words.',
   CN(['spiral-calendar'],DAYS.split('|').join(' · '),'7 days in a week'),
   NO('<b>12 months in a year</b>: January · February · March · April · May · June · July · August · September · October · November · December'),
   CN(['left-arrow','calendar','right-arrow'],'<b>yesterday</b>: the day before today · <b>today</b>: now · <b>tomorrow</b>: the day after today','Time words'),
   NO('<b>Weekdays</b>: Monday to Friday · <b>Weekend</b>: Saturday and Sunday<br><b>Special days</b>: Pakistan Day 23 March · Independence Day 14 August · Quaid-e-Azam Day 25 December'),
   BK(['day','week','month','year','calendar','date','weekday','weekend']),
   DR('Draw a special day on your calendar.',110))]);

 /* ---- Topic 11: Our neighbourhood ---- */
 mo(53,'What Is a Neighbourhood?',
  FP('What is near your home? Name the place.',[['mosque','We pray at the {{mosque}}.'],['bread','We buy bread at the {{bakery}}.'],['hospital','The doctor works at the {{clinic}}.'],['national-park','We play at the {{park}}.']],2),
  WR('Who is your neighbour?',['My neighbour is ______________________.']));
 mo(54,'Places Near Home',
  CH('Where do you go? Circle.',[['I want to post a card to Nani.',['post office','park'],0],['I want to catch a train.',['station','shop'],0],['I need medicine.',['clinic','school'],0],['I want to buy eggs.',['shop','post office'],0]]),
  WR('Write two places near your home.',['1. ________________   2. ________________']));
 mo(55,'Neighbourhood Helpers',
  CN(['police-officer','health-worker','firefighter','broom'],'Many helpers work in our neighbourhood. They keep us safe, healthy and clean.','Helpers near home'),
  FP('Who am I? Use the words in the box.',[['police-officer','I keep the streets safe. I am a {{police officer}}.'],['envelope','I bring the letters. I am a {{postman}}.'],['broom','I keep the streets clean. I am a {{sweeper}}.'],['convenience-store','I sell milk and eggs. I am a {{shopkeeper}}.']],2),
  BK(['police officer','postman','sweeper','shopkeeper']));
 mo(56,'Who Helps?',
  CH('Who do you need? Circle.',[['A letter must go to Lahore.',['postman','doctor'],0],['The street is dirty.',['sweeper','pilot'],0],['A tap is leaking.',['plumber','baker'],0],['I want bread.',['baker','guard'],0]]),
  NO('In an emergency, a grown-up calls: Police <b>15</b> · Rescue <b>1122</b> · Fire brigade <b>16</b>'),
  WR('Which helper do you see most often near home?',['______________________________________']),
  DR('Draw a helper in your neighbourhood.',120));
 mo(57,'Read a Map',
  F('Look at the map. Write the place.',['The place north of my house is the {{School}}.','The place in the top left corner is the {{Post office}}.'],1));
 mo(58,'Where Is It?',
  NMAP,
  F('Use the map. Write the place.',['North of the mosque is the {{Park}}.','South of the mosque is the {{Station}}.','West of the school is the {{Post office}}.','North of the clinic is the {{Shop}}.'],2));
 mo(59,'Safe on the Street',
  CN(['vertical-traffic-light','person-walking'],'On the street we walk on the footpath, hold a grown-up’s hand and cross only when it is safe.','Street safety'),
  CH('True or false? Circle.',[['We cross at the zebra crossing.',0],['We go with a stranger who offers sweets.',1],['We stay with our grown-up in the market.',0],['We play on the road.',1]],TF),
  WR('If you get lost in the market, what should you do?',['______________________________________']),
  DR('Draw yourself crossing the road safely.',80));
 mo(60,'Good Neighbours',
  CN(['handshake','red-heart'],'Good neighbours are kind and helpful. They say salaam, share and keep the street clean.','Good neighbours'),
  PA('Old Uncle Karim next door was ill. Bilal and his Ammi took him soup. Bilal also watered Uncle Karim’s plants for a week.'),
  CH('Read and circle.',[['Who was ill?',['Uncle Karim','Bilal'],0],['What did they take him?',['soup','a ball'],0],['Was Bilal a good neighbour?',['yes','no'],0]]),
  WR('How can you help your neighbour?',['______________________________________']));
 mo(61,'Neighbourhood Sums',
  WP('Solve these too.',['The baker makes 10 naans. He sells 6. {{4}} naans are left.','3 children and 4 children play in the park. {{7}} children play in all.','The postman brings 2 letters each day. In 3 days he brings {{6}} letters.']),
  WR('Make up your own neighbourhood sum.',['______________________________________']));
 mo(62,'My Neighbourhood',
  CH('Is it in your neighbourhood? Circle yes or no.',[['a mosque',0],['a park',0],['a bakery',0],['a hospital',0],['a school',0],['a post office',0]],YN));
 addPages(S,'Our neighbourhood',[
  pg('Neighbourhood Warm-up ★','Start here if this topic is new. Name the places you pass on the way home.','Name places and people near home.',
   CN(['houses','convenience-store','national-park'],'A neighbourhood is the area around my home. It has houses, shops and a park. My neighbours live near me.','My neighbourhood'),
   CP('A. Is it in a neighbourhood? Circle yes or no.',[['house','houses',0],['convenience-store','a shop',0],['rocket','a rocket',1],['national-park','a park',0]],YN),
   MA('B. Match. Write the letter in the box.',['shop','park','mosque'],['we buy things','we play','we pray']),
   BK(['neighbours','street']),
   F('C. Use the words in the box.',['People who live near us are our {{neighbours}}.','I live on a {{street}}.'],1),
   DR('D. Draw your house.',70)),
  pg('Neighbourhood Challenge ★★★','Use the map. North is at the top. Think carefully.','Use a map and solve neighbourhood problems.',
   NMAP,
   {...WP('A. Work it out.',['Start at my house. Walk 1 block north, then 1 block east. You are at the {{Park}}.','Start at the clinic. Walk 2 blocks east. You are at the {{Station}}.','Start at the post office. Walk 1 block south. You are at the {{Shop}}.']),nq:1},
   CH('B. Spot the mistake. True or false? Circle.',[['The mosque is west of my house.',1],['The bakery is south of my house.',0],['The station is north of the park.',1]],TF)),
  pg('Topic Test: Neighbourhood (1)','A grown-up reads the instructions and marks the test out of 20.','Check places and helpers in a neighbourhood.',
   SC(20,10,16),
   MA('1. Match the place to what we do there. Write the letter in the box. (5 marks)',['clinic','post office','bakery','park','station'],['see a doctor','send a letter','buy bread','play','catch a train']),
   MA('2. Match the helper to the job. Write the letter in the box. (4 marks)',['police officer','sweeper','postman','shopkeeper'],['keeps us safe','cleans the street','brings letters','sells things']),
   CH('3. Circle the answer. (3 marks)',[['Number for Rescue',['1122','16'],0],['Number for Police',['15','1122'],0],['Number for Fire brigade',['16','15'],0]])),
  pg('Topic Test: Neighbourhood (2)','Use the map. North is at the top. Add up your marks from both pages.','Use a map and know how to be a good neighbour.',
   NMAP,
   F('4. Write the place. (4 marks)',['North of my house: the {{School}}.','South of my house: the {{Bakery}}.','East of my house: the {{Mosque}}.','West of my house: the {{Shop}}.'],2),
   CH('5. Kind or unkind? Circle. (4 marks)',[['Saying salaam to a neighbour.',0],['Throwing litter in the street.',1],['Sharing food on Eid.',0],['Shouting late at night.',1]],['kind','unkind']),
   HOW),
  pg('Word Mat: Our Neighbourhood','Keep this mat on the table. Read the words together.','Know neighbourhood places, helpers and map words.',
   CN(['house','convenience-store','mosque','hospital'],'home · shop · bakery · mosque · clinic · school · park · post office · station','Places'),
   CN(['police-officer','broom','envelope'],'<b>police officer</b>: keeps us safe · <b>sweeper</b>: cleans the street · <b>postman</b>: brings letters · <b>shopkeeper</b>: sells things','Helpers'),
   CN(['compass'],'<b>North</b> top · <b>South</b> bottom · <b>East</b> right · <b>West</b> left','Map words'),
   NO('<b>Good neighbours</b>: say salaam · share · help · keep the street clean · stay quiet at night<br><b>Emergency</b>: Police 15 · Rescue 1122 · Fire brigade 16'),
   BK(['neighbour','neighbourhood','street','map','helper','shop','park','kind']),
   DR('Draw a map of your street.',110))]);

 /* ---- Topic 12: Transport then and now ---- */
 mo(63,'What Is Transport?',
  FP('Name the transport.',[['camel','long ago: {{camel}}'],['ox','long ago: {{ox cart}}'],['bus','now: {{bus}}'],['airplane','now: {{aeroplane}}']],2),
  WR('How did you travel last time you went out?',['I went by ______________________.']));
 mo(64,'Name the Transport',
  F('How many wheels? Fill in.',['A bicycle has {{2}} wheels.','A rickshaw has {{3}} wheels.','A car has {{4}} wheels.','A motorbike has {{2}} wheels.'],2),
  CH('Which is the odd one out? Circle it.',[['',['bus','car','ship'],2],['',['boat','ship','train'],2],['',['aeroplane','bicycle','rickshaw'],0],['',['camel','horse','tractor'],2]]),
  WR('Write the name of a transport you would like to ride.',['______________________________________']));
 mo(65,'Then or Now?',
  CN(['horse','automobile'],'Long ago people travelled on animals and in carts. It was slow. Now we have cars, trains and aeroplanes. They are much faster.','Then and now'),
  CH('True or false? Circle.',[['Long ago people rode horses to the bazaar.',0],['Long ago people flew in aeroplanes to school.',1],['Today many people use buses.',0]],TF),
  DR('Draw transport long ago and transport now.',150));
 mo(66,'Land, Water or Air?',
  CN(['bus','ship','airplane'],'Some transport goes on <b>land</b>, like buses and trains. Some goes on <b>water</b>, like boats and ships. Some flies in the <b>air</b>, like aeroplanes.','Where does it go?'),
  CP('Circle land, water or air.',[['locomotive','train',0],['canoe','canoe',1],['airplane','aeroplane',2],['taxi','taxi',0],['sailboat','sailboat',1]],['land','water','air']),
  WR('Which kind of transport would you take to cross the sea?',['______________________________________']));
 mo(67,'Which Is Faster?',
  CN(['person-walking','bicycle','automobile','airplane'],'Walking is slow. A bicycle is faster. A car is faster still. An aeroplane is the fastest of these.','Slow to fast'),
  CH('Circle the slower one.',[['',['ox cart','car'],0],['',['aeroplane','bus'],1],['',['bicycle','walking'],1],['',['train','camel'],1]]),
  {t:'boxes',h:'Write them from slowest to fastest: car, walking, aeroplane, bicycle.',rows:['{{walking}}|{{bicycle}}|{{car}}|{{aeroplane}}']},
  WR('Why do people use aeroplanes to go far?',['______________________________________']));
 mo(68,'Trains in Pakistan',
  CN(['locomotive','train'],'Old trains used <b>steam</b> from burning coal. Most trains in Pakistan today use <b>diesel</b>. Trains carry people and goods like wheat and cotton.','Trains then and now'),
  BK(['Karachi','steam','goods','station']),
  F('Use the words in the box.',['The first train in our land started from {{Karachi}}.','Old trains used {{steam}}.','Trains also carry {{goods}}.','We wait for the train at the {{station}}.'],1));
 mo(69,'Who Uses It?',
  CP('Who uses it? Circle.',[['fire-engine','fire engine',0],['ambulance','ambulance',1],['police-car','police car',2],['tractor','tractor',3]],['firefighters','sick people','police','farmers']),
  WR('Which special vehicle have you seen? Where?',['______________________________________']));
 mo(70,'Travel Safely',
  CH('True or false? Circle.',[['We sit still in a moving rickshaw.',0],['We stand near the edge of the railway platform.',1],['We wear a helmet on a motorbike.',0],['We get off the bus before it stops.',1]],TF),
  WR('Write one safety rule for the bus.',['______________________________________']),
  DR('Draw yourself wearing a seat belt.',120));
 mo(71,'Transport Sums',
  WP('Solve these too.',['A car has 4 wheels. 2 cars have {{8}} wheels.','A train has 6 coaches. 2 more are added. Now it has {{8}} coaches.','There are 8 boats on the lake. 3 sail away. {{5}} boats are left.','A van carries 5 children. 2 vans carry {{10}} children.','A plane flies 2 hours to Karachi and 2 hours back. That is {{4}} hours.']),
  WR('Make up your own transport sum.',['______________________________________']));
 mo(72,'My Way to School',
  CH('Circle yes or no.',[['I come to school by car.',0],['I come to school by van or bus.',0],['I walk to school.',0],['I come by rickshaw.',0],['I wear a seat belt.',0],['I hold a grown-up’s hand to cross.',0]],YN));
 addPages(S,'Transport then and now',[
  pg('Transport Warm-up ★','Start here if this topic is new. Name transport you see on the road.','Name kinds of transport.',
   CN(['bus','automobile','bicycle'],'Transport takes people and things from one place to another.','Transport'),
   FP('A. Name it. Use the words in the box.',[['bus','{{bus}}'],['automobile','{{car}}'],['bicycle','{{bicycle}}'],['airplane','{{aeroplane}}']],2),
   BK(['bus','car','bicycle','aeroplane']),
   CP('B. Does it fly? Circle yes or no.',[['airplane','',0],['bus','',1],['ship','',1]],YN),
   DR('C. Draw your favourite transport.',100)),
  pg('Transport Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare transport and explain choices.',
   CH('A. True or false? Circle.',[['An aeroplane travels in the air.',0],['A ship travels on land.',1],['A camel was used long ago.',0],['A bicycle is faster than an aeroplane.',1],['A tractor helps farmers.',0]],TF),
   CH('B. Which is best? Circle.',[['To cross a river',['boat','bicycle'],0],['To go to another country far away',['aeroplane','rickshaw'],0],['To carry a sick person quickly',['ambulance','ox cart'],0],['To go to the shop next door',['walking','aeroplane'],0]]),
   SO('C. Sort them.',['land','water','air'],['train','ship','aeroplane','camel','boat','hot air balloon'],[0,1,2,0,1,2]),
   WR('D. Why is a bus better than many cars for the planet?',['______________________________________'])),
  pg('Topic Test: Transport (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of transport.',
   SC(20,10,16),
   SO('1. Land, water or air? Write each one. (6 marks)',['land','water','air'],['bus','boat','aeroplane','rickshaw','ship','hot air balloon'],[0,1,2,0,1,2]),
   CH('2. Then or now? Circle. (4 marks)',[['ox cart',['long ago','now'],0],['aeroplane',['long ago','now'],1],['camel caravan',['long ago','now'],0],['electric car',['long ago','now'],1]]),
   WR('How do you come to school? (no marks)',['______________________________________']),
   DR('Draw your school transport. (no marks)',100)),
  pg('Topic Test: Transport (2)','Add up your marks from both pages.','Check special vehicles and travelling safely.',
   MA('3. Match. Write the letter in the box. (4 marks)',['fire engine','ambulance','tractor','school bus'],['firefighters','sick people','farmers','children']),
   CH('4. Safe or not safe? Circle. (3 marks)',[['Wearing a seat belt.',0],['Hands out of the window.',1],['Standing in a moving rickshaw.',1]],SN),
   BK(['transport','steam','wheels']),
   F('5. Use the words in the box. (3 marks)',['A car has four {{wheels}}.','Old trains used {{steam}}.','Moving people from place to place is {{transport}}.'],1),
   HOW),
  pg('Word Mat: Transport Then and Now','Keep this mat on the table. Read the words together.','Know kinds of transport, then and now.',
   CN(['camel','horse','ox'],'camel · horse · tonga · ox cart · sailing boat','Long ago'),
   CN(['automobile','bus','locomotive','airplane'],'car · bus · rickshaw · train · ship · aeroplane','Now'),
   CN(['taxi','ship','airplane'],'<b>land</b>: bus, car, train · <b>water</b>: boat, ship · <b>air</b>: aeroplane, hot air balloon','Where it goes'),
   NO('<b>Special vehicles</b>: fire engine · ambulance · police car · tractor · school bus<br><b>Travel safely</b>: seat belt · helmet · hands inside · wait for the bus to stop'),
   BK(['transport','travel','wheels','land','water','air','then','now']),
   DR('Draw a vehicle of the future.',130))]);
});

/* D84: Grade 1 Social Studies topics 13 and 14 (Festivals and celebrations; Saving water and electricity).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const SN=['safe','not safe'],SW=['save','waste'],FN=['family day','national day'];

 /* ---- Topic 13: Festivals and celebrations ---- */
 mo(73,'Special Days',
  CP('What do we do on special days? Circle yes or no.',[['dress','wear nice clothes',0],['houses','visit family and friends',0],['balloon','decorate the house',0],['cross-mark','fight with our cousins',1]],YN),
  CH('Family day or national day? Circle.',[['my birthday',0],['Independence Day',1]],FN));
 mo(74,'Our National Days',
  CN(['triangular-flag','spiral-calendar'],'National days are special days for the whole country. On these days we remember the people and events that made Pakistan.','National days'),
  BK(['August','March','December','November']),
  F('Use the words in the box.',['Independence Day is in {{August}}.','Pakistan Day is in {{March}}.','Quaid-e-Azam’s birthday is in {{December}}.','Iqbal Day is in {{November}}.'],2),
  CH('True or false? Circle.',[['The Quaid-e-Azam is the founder of Pakistan.',0],['National days are only for one family.',1]],TF));
 mo(75,'Independence Day',
  CH('True or false? Circle.',[['Pakistan was born on 14 August 1947.',0],['Our flag is green and white.',0],['On Independence Day we put up flags.',0],['Independence Day is in winter.',1]],TF),
  WR('How does your family celebrate 14 August?',['We ______________________________.','We ______________________________.']),
  DR('Draw your street on Independence Day.',80));
 mo(76,'Party Things',
  CH('Which is the odd one out? Circle it.',[['',['balloons','cake','pencil'],2],['',['presents','card','bucket'],2],['',['kite','flags','toothbrush'],2]]),
  WR('What do you need for a birthday party? Write three things.',['1. ____________   2. ____________   3. ____________']),
  DR('Draw a party table.',110));
 mo(77,'Birthday or Independence Day?',
  CN(['birthday-cake','triangular-flag'],'A <b>birthday</b> is a family day for one person. <b>Independence Day</b> is a national day for the whole country.','Two kinds of special days'),
  CH('Birthday or Independence Day? Circle.',[['Everyone in Pakistan celebrates it.',['birthday','Independence Day'],1],['It is on a different day for each person.',['birthday','Independence Day'],0],['We wear green and white.',['birthday','Independence Day'],1],['We blow out candles.',['birthday','Independence Day'],0]]),
  WR('When is your birthday?',['My birthday is on ______________________.']));
 mo(78,'Eid at Home',
  FP('Fill in the missing word. Use the words in the box.',[['dress','We wear {{new}} clothes.'],['old-woman','We visit {{Nani}} and Nana.'],['pot-of-food','We {{share}} food.'],['wrapped-gift','Children get {{Eidi}}.']],2),
  BK(['new','Nani','share','Eidi']),
  WR('What do you like best about Eid?',['______________________________________']),
  DR('Draw your family on Eid.',50));
 mo(79,'Celebration Sums',
  WP('Solve these too.',['There are 5 guests. 4 more come. Now there are {{9}} guests.','A cake has 10 slices. 6 are eaten. {{4}} slices are left.','Sara has 3 cards and gets 3 more. She has {{6}} cards.']),
  WR('Make up your own party sum.',['______________________________________','______________________________________']));
 mo(80,'Celebrate Safely',
  CN(['fire','sparkler'],'Special days are fun, but we must stay safe. We keep away from fire, fly kites only in open safe places, and stay with a grown-up in crowds.','Safe and happy'),
  CH('True or false? Circle.',[['We stay with a grown-up in a big crowd.',0],['We fly kites near electric wires.',1],['We keep away from candles and fire.',0],['We eat too many sweets at once.',1]],TF),
  WR('Write one safety rule for a party.',['______________________________________']));
 mo(81,'Getting Ready for a Party',
  CH('Which comes first? Circle.',[['',['send the invitations','cut the cake'],0],['',['blow up balloons','say goodbye to guests'],0],['',['buy a present','give the present'],0]]),
  WR('Write an invitation to your party.',['Dear ______________,','Please come to my party on ______________.','From ______________']),
  DR('Draw your party decorations.',40));
 mo(82,'My Favourite Celebration',
  CH('On my favourite day ... Circle yes or no.',[['I see my cousins.',0],['I wear new clothes.',0],['I eat special food.',0],['I give a present.',0]],YN),
  WR('Who do you celebrate with?',['______________________________________']));
 addPages(S,'Festivals and celebrations',[
  pg('Celebrations Warm-up ★','Start here if this topic is new. Talk about a special day your family enjoys.','Name special days and things we do on them.',
   CN(['party-popper','birthday-cake','triangular-flag'],'Special days make us happy. We celebrate them with family, friends and our country.','Special days'),
   CP('A. Do we use it on a special day? Circle yes or no.',[['balloon','balloons',0],['birthday-cake','a cake',0],['broom','a broom',1],['wrapped-gift','a present',0]],YN),
   MA('B. Match. Write the letter in the box.',['birthday','Independence Day','Eid'],['cake and candles','green and white flags','Eidi and new clothes']),
   BK(['flag','cake']),
   F('C. Use the words in the box.',['On 14 August I wave a {{flag}}.','On my birthday I cut a {{cake}}.'],1),
   DR('D. Draw a balloon and a present.',70)),
  pg('Celebrations Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about special days and dates.',
   CH('A. Spot the mistake. True or false? Circle.',[['Pakistan Day is on 14 August.',1],['Iqbal Day is on 9 November.',0],['Quaid-e-Azam’s birthday is in March.',1],['Independence Day is in August.',0],['A birthday is a national day.',1]],TF),
   {t:'boxes',h:'B. Put the national days in order through the year.',rows:['{{Pakistan Day}}|{{Independence Day}}|{{Iqbal Day}}|{{Quaid-e-Azam’s birthday}}']},
   {...WP('C. Work it out.',['Today is 10 August. Independence Day is in {{4}} days.','Today is 20 December. Quaid-e-Azam’s birthday is in {{5}} days.','Iqbal Day is in November. The next national day is in {{December}}.']),nq:1},
   WR('D. Why do we celebrate national days?',['______________________________________','______________________________________'])),
  pg('Topic Test: Celebrations (1)','A grown-up reads the instructions and marks the test out of 20.','Check national days and their dates.',
   SC(20,10,16),
   MA('1. Match the day to its date. Write the letter in the box. (4 marks)',['Independence Day','Pakistan Day','Iqbal Day','Quaid-e-Azam’s birthday'],['14 August','23 March','9 November','25 December']),
   CH('2. Family day or national day? Circle. (4 marks)',[['a birthday',0],['Pakistan Day',1],['a wedding',0],['Independence Day',1]],FN),
   CH('3. Circle the answer. (2 marks)',[['The colours of our flag are ...',['green and white','red and yellow'],0],['On Eid children get ...',['Eidi','homework'],0]]),
   WR('Write your favourite special day. (no marks)',['______________________________________'])),
  pg('Topic Test: Celebrations (2)','Add up your marks from both pages.','Check party words and celebrating safely.',
   BK(['balloons','presents','invite','thank']),
   F('4. Use the words in the box. (4 marks)',['We blow up {{balloons}}.','We open {{presents}}.','We {{invite}} our friends to the party.','We {{thank}} the guests for coming.'],1),
   CH('5. Safe or not safe? Circle. (4 marks)',[['Flying a kite in an open park.',0],['Lighting firecrackers alone.',1],['Holding a grown-up’s hand in a crowd.',0],['Playing near candles.',1]],SN),
   WP('6. Solve. (2 marks)',['Ammi makes 8 laddoos and 2 more. She has {{10}} laddoos.','There are 7 balloons. 3 pop. {{4}} balloons are left.']),
   HOW),
  pg('Word Mat: Festivals and Celebrations','Keep this mat on the table. Read the words together.','Know special days, dates and party words.',
   CN(['triangular-flag','spiral-calendar'],'Pakistan Day <b>23 March</b> · Independence Day <b>14 August</b> · Iqbal Day <b>9 November</b> · Quaid-e-Azam’s birthday <b>25 December</b>','National days'),
   CN(['birthday-cake','crescent-moon','wrapped-gift'],'birthday · Eid · wedding · visiting family · new clothes · Eidi','Family days'),
   CN(['balloon','envelope','fireworks','kite'],'balloons · cake · presents · card · fireworks · kite · flags','Party things'),
   NO('<b>Celebrate safely</b>: stay with a grown-up in crowds · keep away from fire · fly kites in open places, never near wires or on roofs with no wall'),
   BK(['festival','celebrate','national','flag','invite','share','thank','present']),
   DR('Draw a card for a special day.',110))]);

 /* ---- Topic 14: Saving water and electricity ---- */
 mo(83,'Precious Things',
  CN(['cloud-with-rain','water-wave','droplet'],'Our water comes from rain, rivers and wells under the ground. Some of our electricity is made by water at big dams, like Tarbela and Mangla.','Where they come from'),
  CH('Water or electricity? Circle.',[['It comes from rain and rivers.',['water','electricity'],0],['It makes the light bulb glow.',['water','electricity'],1],['Plants need it to grow.',['water','electricity'],0],['It charges a phone.',['water','electricity'],1]]));
 mo(84,'Uses of Water',
  CH('Do we use water for it? Circle yes or no.',[['washing hands',0],['reading a book',1],['cooking rice',0],['watering plants',0],['watching TV',1]],YN),
  WR('Write two ways you used water today.',['1. ______________________________','2. ______________________________']),
  DR('Draw one way you use water.',25));
 mo(85,'Uses of Electricity',
  CP('Does it need electricity? Circle yes or no.',[['television','television',0],['kite','kite',1],['laptop','computer',0],['bicycle','bicycle',1],['light-bulb','light bulb',0]],YN),
  CN(['electric-plug','high-voltage'],'Electricity is useful but it can hurt us. Never touch a switch with wet hands. Never put fingers in a socket.','Be safe with electricity'),
  WR('Write two things at home that use electricity.',['1. ______________________________','2. ______________________________']));
 mo(86,'Save or Waste?',
  CH('Save or waste? Circle.',[['Using a cup to rinse after brushing.',0],['Leaving the fridge door open.',1],['Turning off the fan when you go out.',0],['Playing with the hose pipe.',1],['Closing the tap tightly.',0]],SW),
  WR('Write one way you saved water or electricity today.',['______________________________________']),
  DR('Draw someone saving water.',90));
 mo(87,'Water or Electricity?',
  CN(['droplet','high-voltage'],'Some things at home use <b>water</b>, like taps and showers. Some use <b>electricity</b>, like lights, fans and fridges. A washing machine uses both!','Which does it use?'),
  CH('Water, electricity or both? Circle.',[['a tap',['water','electricity','both'],0],['a television',['water','electricity','both'],1],['a washing machine',['water','electricity','both'],2],['a light bulb',['water','electricity','both'],1],['a watering can',['water','electricity','both'],0]]),
  DR('Draw something that uses electricity.',80));
 mo(88,'Hira\'s Saving Family',
  WR('What does your family do to save?',['In my family we ______________________________.']),
  DR('Draw your family saving water or electricity.',158));
 mo(89,'The Better Way',
  CH('More ways. Circle the better way.',[['Watering plants',['in the evening','at noon in the hot sun'],0],['Leaving a room',['switch off the light','leave the light on'],0],['Washing hands',['turn off the tap while you soap','let the tap run'],0],['A cold day',['close the door and wear a sweater','turn the heater up high with the door open'],0]]),
  DR('Draw a dripping tap and a grown-up fixing it.',90));
 mo(90,'Saving Sums',
  WP('Solve these too.',['There are 4 rooms. Each has 2 lights. There are {{8}} lights.','We had 10 buckets of water. We used 3. {{7}} buckets are left.','Ali saves 2 glasses of water each day. In 5 days he saves {{10}} glasses.']),
  WR('Make up your own saving sum.',['______________________________________']));
 mo(91,'Brushing the Saving Way',
  CH('True or false? Circle.',[['We leave the tap running while we brush.',1],['We use a cup of water to rinse.',0],['A running tap wastes lots of water.',0]],TF),
  WR('Write the steps for washing your hands the saving way.',['1. ______________________________','2. ______________________________','3. ______________________________']));
 mo(92,'My Saving Promise',
  CH('I promise to ... Circle yes or no.',[['switch off lights I am not using.',0],['turn off the tap tightly.',0],['use a bucket, not a pipe.',0],['tell a grown-up about a drip.',0]],YN),
  WR('Who will you tell about saving?',['I will tell ______________ to ______________________.']));
 addPages(S,'Saving water and electricity',[
  pg('Saving Warm-up ★','Start here if this topic is new. Find a tap and a light switch at home.','Know that we must not waste water and electricity.',
   CN(['potable-water','light-bulb'],'We need water and electricity every day. We must not waste them.','Do not waste'),
   CP('A. Save or waste? Circle.',[['light-bulb','light off in an empty room',0],['shower','shower running for a long time',1],['toothbrush','tap off while brushing',0]],SW),
   CP('B. Water or electricity? Circle.',[['bathtub','bath',0],['television','TV',1],['potted-plant','plants',0],['laptop','computer',1]],['water','electricity']),
   BK(['off','tap']),
   F('C. Use the words in the box.',['Switch the light {{off}}.','Close the {{tap}}.'],1),
   DR('D. Draw a tap with no drips.',48)),
  pg('Saving Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain ways to save and solve saving problems.',
   CH('A. Spot the mistake. True or false? Circle.',[['Water will never run out.',1],['A dripping tap wastes water.',0],['We can touch switches with wet hands.',1],['Some electricity is made at dams.',0]],TF),
   CH('B. Which uses less water? Circle.',[['',['a bucket to wash the car','a running pipe'],0],['',['a cup to rinse','a running tap'],0]]),
   {...WP('C. Work it out.',['A tap drips 2 cups each hour. In 3 hours it drips {{6}} cups.','Brushing with a running tap uses 10 glasses. With a cup it uses 2. We save {{8}} glasses.']),nq:1},
   WR('D. Why should we water plants in the evening?',['______________________________________'])),
  pg('Topic Test: Saving (1)','A grown-up reads the instructions and marks the test out of 20.','Check uses of water and electricity.',
   SC(20,10,16),
   SO('1. Water or electricity? Write each one. (6 marks)',['uses water','uses electricity'],['tap','light','shower','fridge','watering can','phone charger'],[0,1,0,1,0,1]),
   CH('2. Circle the answer. (4 marks)',[['Where does water come from?',['rain and rivers','the TV'],0],['What makes a fan go round?',['electricity','water'],0],['What do plants need?',['water','a light bulb'],0],['Is water precious?',['yes','no'],0]]),
   DR('Draw a raindrop and a river. (no marks)',85)),
  pg('Topic Test: Saving (2)','Add up your marks from both pages.','Check ways to save and stay safe.',
   CH('3. Save or waste? Circle. (4 marks)',[['Fixing a dripping tap.',0],['Leaving the TV on in an empty room.',1],['Using a cup when you brush.',0],['Washing the car with a running pipe.',1]],SW),
   CH('4. Safe or not safe? Circle. (2 marks)',[['Touching a switch with wet hands.',1],['Asking a grown-up to plug things in.',0]],SN),
   BK(['off','drip','cup','bucket']),
   F('5. Use the words in the box. (4 marks)',['Switch the fan {{off}} when you leave.','Tell a grown-up about a {{drip}}.','Rinse with a {{cup}} of water.','Wash the car with a {{bucket}}.'],1),
   DR('Draw yourself switching off a light. (no marks)',60),
   HOW),
  pg('Word Mat: Saving Water and Electricity','Keep this mat on the table. Read the words together.','Know water and electricity words and ways to save.',
   CN(['droplet','cloud-with-rain','water-wave'],'drink · cook · wash · bath · clean · water plants<br>Water comes from rain, rivers and under the ground.','Water'),
   CN(['light-bulb','television','laptop','mobile-phone'],'lights · fans · fridge · TV · computer · phone charger','Electricity'),
   NO('<b>Ways to save</b>: close taps tightly · use a cup to rinse · use a bucket, not a pipe · fix drips · switch off lights and fans · open curtains on sunny days'),
   NO('<b>Be safe</b>: never touch a switch with wet hands · never put fingers in a socket'),
   BK(['water','electricity','save','waste','tap','switch','drip','precious']),
   DR('Draw a “Switch me off!” sign.',150))]);
});

/* D109: Grade 1 ICT topics 1 to 4 (Parts of a computer; Mouse and keyboard; Using computers; Switching on and off).
   Old pages p1 to p12 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const DD=['do',"don't"],GB=['good habit','bad habit'];

 /* ---- Topic 1: Parts of a computer ---- */
 mo(1,'Name the Parts',
  CN(['desktop-computer','keyboard','computer-mouse'],'A computer has parts that work together. The <b>monitor</b> shows us things, the <b>keyboard</b> and <b>mouse</b> tell the computer what to do, and the <b>system unit</b> does the thinking.','Parts work together'),
  BK(['monitor','keyboard','mouse','speakers']),
  FP('B. Name the part. Use the words in the box.',[['desktop-computer','This is a {{monitor}}.'],['keyboard','This is a {{keyboard}}.'],['computer-mouse','This is a {{mouse}}.'],['speaker-high-volume','Sound comes from the {{speakers}}.']],2));
 mo(2,'Is It a Computer?',
  CN(['mobile-phone','laptop','television'],'Many machines have a small computer inside. A computer follows instructions, keeps our work and shows things on a screen.','Hidden computers'),
  CP('B. Does it have a computer inside? Circle yes or no.',[['laptop','a laptop',0],['pencil','a pencil',1],['mobile-phone','a mobile phone',0],['teddy-bear','a teddy bear',1]],YN),
  WR('C. Write one machine at home or school with a computer inside.',[L]));
 mo(3,'Computer Words',
  MA('B. Match the word to its meaning. Write the letter in the box.',['screen','click','type','power button'],['the part we look at','press the mouse button','press keys to make letters','switches the computer on']),
  CH('C. True or false? Circle.',[['The mouse shows pictures.',1],['We type on the keyboard.',0],['Speakers let us hear sounds.',0]],TF),
  DR('D. Draw a computer screen with your favourite picture on it.',110));
 addPages(S,'Parts of a computer',[
  pg('Computer Parts Warm-up ★','Start here if this topic is new. Point to a real computer as you read.','Name the main parts of a computer.',
   CN(['desktop-computer','keyboard','computer-mouse'],'A computer has a <b>monitor</b>, a <b>keyboard</b> and a <b>mouse</b>.','Three main parts'),
   CP('A. Is it a part of a computer? Circle yes or no.',[['keyboard','a keyboard',0],['banana','a banana',1],['computer-mouse','a mouse',0],['spoon','a spoon',1]],YN),
   MA('B. Match. Write the letter in the box.',['monitor','keyboard','mouse'],['we look at it','we type on it','we click it']),
   BK(['see','type','click']),
   F('C. Use the words in the box.',['I {{see}} pictures on the monitor.','I {{type}} on the keyboard.','I {{click}} the mouse.'],1),
   DR('D. Draw a mouse.',45)),
  pg('Computer Parts Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about computer parts and their jobs.',
   CH('A. Spot the mistake. True or false? Circle.',[['We type with the mouse.',1],['The system unit is the brain of the computer.',0],['A laptop has the keyboard and screen joined together.',0],['Speakers show pictures.',1],['A tablet has a computer inside.',0]],TF),
   CH('B. Odd one out. Circle it.',[['',['monitor','keyboard','pillow'],2],['',['mouse','speakers','spoon'],2],['',['laptop','tablet','kite'],2]]),
   WR('C. Hamza switched his speakers off. Can he still hear the song? Why?',[L]),
   WP('D. Work it out.',['A computer room has 5 computers. Each has 1 mouse. There are {{5}} mice.','There are 4 monitors. 2 more come. Now there are {{6}} monitors.'])),
  pg('Topic Test: Parts of a Computer (1)','A grown-up reads the instructions and marks the test out of 20.','Check the names and jobs of computer parts.',
   SC(20,10,16),
   MA('1. Match the part to its job. Write the letter in the box. (5 marks)',['monitor','keyboard','mouse','system unit','speakers'],['shows pictures and words','has keys for typing','points and clicks','the brain of the computer','let us hear sounds']),
   CP('2. Does it have a computer inside? Circle yes or no. (5 marks)',[['laptop','a laptop',0],['chair','a chair',1],['mobile-phone','a mobile phone',0],['crayon','a crayon',1],['television','a smart TV',0]],YN),
   WR('Write the part you like best. (no marks)',[L])),
  pg('Topic Test: Parts of a Computer (2)','Add up your marks from both pages.','Check computer words.',
   BK(['screen','keys','speakers','click']),
   F('3. Use the words in the box. (4 marks)',['We see pictures on the {{screen}}.','A keyboard has many {{keys}}.','We hear sounds from the {{speakers}}.','We {{click}} with the mouse.'],1),
   CH('4. True or false? Circle. (4 marks)',[['A mouse has keys for typing.',1],['A monitor shows pictures.',0],['A laptop is a computer.',0],['A pencil has a computer inside.',1]],TF),
   CH('5. Circle the answer. (2 marks)',[['The brain of the computer is the ...',['system unit','mouse'],0],['To hear a song we need ...',['speakers','a keyboard'],0]]),
   HOW),
  pg('Word Mat: Parts of a Computer','Keep this mat next to the computer. Read the words together.','Know the parts of a computer and their jobs.',
   CN(['desktop-computer'],'<b>monitor</b>: shows pictures and words · <b>system unit</b>: the brain of the computer','Seeing and thinking'),
   CN(['keyboard','computer-mouse'],'<b>keyboard</b>: keys for typing · <b>mouse</b>: points and clicks','Telling the computer what to do'),
   CN(['speaker-high-volume','headphone'],'<b>speakers</b> and <b>headphones</b>: let us hear sounds','Hearing'),
   CN(['laptop','mobile-phone','television'],'laptop · tablet · mobile phone · smart TV · ATM','Machines with a computer inside'),
   BK(['computer','monitor','screen','keyboard','keys','mouse','click','speakers','system unit','power button']),
   DR('Draw and label a laptop.',120))]);

 /* ---- Topic 2: Mouse and keyboard ---- */
 mo(4,'Mouse Actions',
  CN(['computer-mouse','hand-with-fingers-splayed'],'Hold the mouse gently. Rest your pointing finger on the <b>left button</b>. When you move the mouse on the table, the <b>pointer</b> moves on the screen.','Holding the mouse'),
  CH('B. Which action? Circle.',[['To open a folder we ...',['double click','drag'],0],['To move a picture across the screen we ...',['drag','scroll'],0],['To read more of a long page we ...',['scroll','double click'],0],['To choose a colour we ...',['click','drag'],0]]),
  WR('C. Write the action.',['Press the button twice quickly: ______________','Hold the button down and move: ______________']));
 mo(5,'Special Keys',
  CN(['keyboard'],'The <b>space bar</b> is the longest key. <b>Enter</b> takes us to a new line. <b>Backspace</b> rubs out the letter before the cursor. <b>Shift</b> helps us type a capital letter.','Special keys'),
  MA('B. Match the key to its job. Write the letter in the box.',['space bar','enter','backspace','shift'],['makes a gap between words','starts a new line','deletes a letter','makes a capital letter']),
  BK(['backspace','shift','space bar']),
  F('C. Which key? Use the words in the box.',['I typed "catt". I press {{backspace}} to fix it.','I want a capital A. I hold {{shift}}.','I need a gap between "my" and "cat". I press the {{space bar}}.'],1));
 mo(6,'Sit Right',
  CN(['chair','desktop-computer'],'Sit up straight with your back against the chair. Keep your feet flat. Keep the screen about an arm\'s length away. Look away and rest your eyes often.','Sit right at the computer'),
  CH('B. Circle the right way.',[['My feet are ...',['flat on the floor','up on the desk'],0],['The screen is ...',["an arm's length away",'touching my nose'],0],['My drink is ...',['away from the computer','next to the keyboard'],0]]),
  WR('C. Write two rules for sitting at the computer.',['1. ______________________________','2. ______________________________']));
 addPages(S,'Mouse and keyboard',[
  pg('Mouse and Keyboard Warm-up ★','Start here if this topic is new. Let your child hold a real mouse.','Know how to click and find simple keys.',
   CN(['computer-mouse','keyboard'],'We <b>click</b> the mouse. We <b>type</b> on the keyboard.','Click and type'),
   CP('A. Click or type? Circle.',[['computer-mouse','the mouse',0],['keyboard','the keyboard',1]],['click','type']),
   CH('B. How many times do we press? Circle.',[['click',['once','twice'],0],['double click',['once','twice'],1]]),
   MA('C. Match. Write the letter in the box.',['space bar','enter'],['the longest key','takes us to a new line']),
   WR('D. Find these letters on a keyboard. Tick each one: A  B  C  M  S',['I found ______ letters.']),
   DR('E. Draw the space bar.',70)),
  pg('Mouse and Keyboard Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about mouse actions and special keys.',
   CH('A. Spot the mistake. True or false? Circle.',[['Backspace makes a capital letter.',1],['We drag to move a picture.',0],['The space bar is the longest key.',0],['We double click by pressing once.',1],['Enter starts a new line.',0]],TF),
   F('B. Which key fixes it?',['"mycat" needs a gap: press the {{space bar}}.','"dogg" has one letter too many: press {{backspace}}.','"ali" needs a capital A: hold {{shift}}.']),
   WR('C. Zara typed her name in small letters: "zara". What should she do to fix it?',[L,L]),
   WP('D. Work it out.',['Saad clicks 3 times, then 4 times. He clicks {{7}} times.','A double click is 2 clicks. 3 double clicks are {{6}} clicks.','The word "sun" has {{3}} letters, so we press {{3}} letter keys.'])),
  pg('Topic Test: Mouse and Keyboard (1)','A grown-up reads the instructions and marks the test out of 20.','Check mouse actions.',
   SC(20,10,16),
   MA('1. Match the action to its meaning. Write the letter in the box. (4 marks)',['click','double click','drag','scroll'],['press the button once','press twice quickly','hold and move','move up and down the page']),
   CH('2. Which action? Circle. (4 marks)',[['Open a folder',['double click','scroll'],0],['Move a picture',['drag','click'],0],['Read further down a page',['scroll','drag'],0],['Choose a colour',['click','scroll'],0]]),
   CH('3. Circle the answer. (2 marks)',[['When we move the mouse, the ... moves.',['pointer','monitor'],0],['We press the left button with our ...',['pointing finger','thumb'],0]]),
   WR('Write the mouse action you find easiest. (no marks)',[L])),
  pg('Topic Test: Mouse and Keyboard (2)','Add up your marks from both pages.','Check special keys and sitting right.',
   MA('4. Match the key to its job. Write the letter in the box. (4 marks)',['space bar','enter','backspace','shift'],['makes a gap','new line','deletes a letter','capital letter']),
   CH('5. Good or not good? Circle. (4 marks)',[['Sitting up straight',0],['Eating crisps over the keyboard',1],['Feet flat on the floor',0],['Face very close to the screen',1]],['good','not good']),
   CH('6. Circle the answer. (2 marks)',[['The longest key is the ...',['space bar','enter key'],0],['Before using the computer we wash and dry our ...',['hands','shoes'],0]]),
   HOW),
  pg('Word Mat: Mouse and Keyboard','Keep this mat next to the computer. Read the words together.','Know mouse actions, special keys and how to sit.',
   CN(['computer-mouse'],'<b>click</b>: press once · <b>double click</b>: press twice quickly · <b>drag</b>: hold and move · <b>scroll</b>: move up and down','Mouse actions'),
   CN(['keyboard'],'<b>space bar</b>: a gap · <b>enter</b>: a new line · <b>backspace</b>: delete a letter · <b>shift</b>: a capital letter','Special keys'),
   CN(['chair','eye'],'sit up straight · feet flat · screen an arm\'s length away · rest your eyes · clean, dry hands','Sit right'),
   BK(['mouse','pointer','click','double click','drag','scroll','keyboard','key','space bar','enter','backspace','shift']),
   DR('Draw a keyboard and colour the space bar.',130))]);

 /* ---- Topic 3: Using computers ---- */
 mo(7,'What Can We Do?',
  CN(['laptop','artist-palette','books'],'We use computers to <b>draw</b>, <b>write</b>, <b>learn</b>, <b>play</b>, <b>talk</b> to family far away and <b>find</b> information.','Computers help us'),
  CP('B. Can a computer help with this? Circle yes or no.',[['artist-palette','drawing a picture',0],['sandwich','eating lunch',1],['old-woman','talking to Nani far away',0],['bed','sleeping',1],['books','reading a story',0]],YN),
  WR('C. Write one thing you like to do on a computer.',[L]));
 mo(8,'Screen Time',
  CN(['stopwatch','soccer-ball','books'],'Screens are fun, but our eyes and bodies need a rest. Take breaks, play outside, read books and sleep with no screens in bed.','Healthy screen habits'),
  CH('B. Good habit or bad habit? Circle.',[['Turning off the tablet when the timer rings',0],['Watching a screen while eating dinner',1],['Playing outside after school',0],['Sitting very close to the TV',1],["Asking before using Ammi's phone",0]],GB),
  WR('C. Write two things you can do instead of screen time.',['1. ______________________________','2. ______________________________']));
 mo(9,'Draw a Computer',
  BK(['monitor','keyboard','mouse','speakers','system unit']),
  WR('Label your drawing. Write the parts you drew.',['1. ______________   2. ______________','3. ______________   4. ______________']),
  CH('Check your drawing. Did you draw it? Circle yes or no.',[['a monitor',0],['a keyboard',0],['a mouse',0],['speakers',0]],YN));
 addPages(S,'Using computers',[
  pg('Using Computers Warm-up ★','Start here if this topic is new. Talk about what you use a computer or phone for.','Know some things we do on computers.',
   CN(['laptop','artist-palette','musical-note'],'On a computer we can <b>draw</b>, <b>write</b>, <b>watch</b> and <b>listen</b>.','We can'),
   CP('A. Can we do it on a computer? Circle yes or no.',[['artist-palette','draw',0],['musical-note','listen to a song',0],['bathtub','take a bath',1],['red-apple','eat an apple',1]],YN),
   MA('B. Match. Write the letter in the box.',['draw','write','talk to Nani'],['a paint program','a typing program','a video call']),
   CH('C. Good habit? Circle yes or no.',[['taking a break from the screen',0],['playing outside',0]],YN),
   DR('D. Draw something you made on a computer.',110)),
  pg('Using Computers Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose the right program and plan healthy screen time.',
   CH('A. Which is the best tool? Circle.',[['Adding 245 and 389',['a calculator','a paint program'],0],['Making a birthday card',['a paint program','a calculator'],0],['Seeing Dada in another city',['a video call','a typing program'],0],['Writing a letter',['a typing program','a video'],0]]),
   CH('B. Spot the mistake. True or false? Circle.',[['Computers can help us learn.',0],['We should use screens all night.',1],['A video call lets us see and hear someone far away.',0],['We need a grown-up\'s yes before using a computer.',0]],TF),
   WP('C. Work it out.',['Omar may use the tablet for 30 minutes. He has used 10 minutes. He has {{20}} minutes left.','Hiba uses the computer for 15 minutes in the morning and 15 in the evening. That is {{30}} minutes.']),
   WR('D. Why is playing outside good for us? Write one reason.',[L,L])),
  pg('Topic Test: Using Computers (1)','A grown-up reads the instructions and marks the test out of 20.','Check what we can do with computers.',
   SC(20,10,16),
   MA('1. Match the job to the program. Write the letter in the box. (5 marks)',['draw a picture','write a story','watch a lesson','talk to Nani far away','do sums'],['a paint program','a typing program','a video','a video call','a calculator']),
   CP('2. Can a computer help with this? Circle yes or no. (5 marks)',[['books','reading a story',0],['bed','sleeping',1],['musical-note','listening to a nasheed',0],['fork-and-knife-with-plate','eating dinner',1],['globe-showing-asia-australia','finding out about the world',0]],YN),
   WR('What do you use a computer for? (no marks)',[L])),
  pg('Topic Test: Using Computers (2)','Add up your marks from both pages.','Check healthy screen habits.',
   CH('3. Good habit or bad habit? Circle. (4 marks)',[['Taking breaks from the screen',0],['Using a tablet in bed at night',1],['Playing outside',0],['Shouting when screen time ends',1]],GB),
   BK(['break','grown-up','eyes','outside']),
   F('4. Use the words in the box. (4 marks)',['I ask a {{grown-up}} before I use a computer.','I take a {{break}} from the screen.','Resting helps my {{eyes}}.','I play {{outside}} every day.'],1),
   CH('5. Circle the answer. (2 marks)',[['A video call lets us ...',['see and talk to people far away','cook food'],0],['We draw pictures in a ...',['paint program','calculator'],0]]),
   HOW),
  pg('Word Mat: Using Computers','Keep this mat next to the computer. Read the words together.','Know uses of computers and healthy screen habits.',
   CN(['artist-palette','memo','books'],'<b>draw</b> in a paint program · <b>write</b> in a typing program · <b>learn</b> from a lesson video','Learning and making'),
   CN(['laptop','old-woman'],'<b>video call</b>: see and talk to family far away','Talking'),
   CN(['stopwatch','soccer-ball','bed'],'ask first · use a timer · take breaks · play outside · no screens in bed','Healthy screen time'),
   BK(['computer','program','draw','type','video call','calculator','screen time','break','timer','grown-up']),
   DR('Draw your screen time rules poster.',140))]);

 /* ---- Topic 4: Switching on and off ---- */
 mo(10,'Steps to Start',
  CN(['electric-plug','desktop-computer'],'To start a computer, check the plug is switched on, press the <b>power button</b> once, then wait. The computer <b>starts up</b> and shows the <b>desktop</b>.','Starting up'),
  BK(['plug','power','Wait','desktop']),
  CY('B. Fill in the steps to start a computer.',[['electric-plug','Switch on the {{plug}}'],['desktop-computer','Press the {{power}} button'],['hourglass-done','{{Wait}} for it to start'],['laptop','The {{desktop}} appears']]),
  CH('C. Circle.',[['How many times do we press the power button?',['once','ten times'],0],['While the computer starts, we ...',['wait patiently','press more keys'],0]]));
 mo(11,'Steps to Shut Down',
  CN(['memo','desktop-computer'],'Before we switch off, we <b>save</b> our work so we do not lose it. Then we close our programs and click <b>Shut down</b>. We never just pull out the plug.','Shutting down'),
  BK(['Save','Close','Start','Shut down']),
  CY('B. Fill in the steps to shut down.',[['memo','{{Save}} your work'],['cross-mark','{{Close}} the programs'],['desktop-computer','Click the {{Start}} button'],['electric-plug','Click {{Shut down}}']]),
  CH('C. Why do we save our work first? Circle.',[['',['so we do not lose it','so the computer gets hot'],0]]));
 mo(12,"Do and Don't",
  CP("B. More rules. Do or don't? Circle.",[['raised-hand','ask a grown-up before switching on',0],['droplet','touch the plug with wet hands',1],['hourglass-done','wait for the computer to shut down',0],['electric-plug','pull out the plug while it is on',1],['memo','save your work first',0]],DD),
  WR('C. Make a sign for the computer desk. Write two rules.',['1. ______________________________','2. ______________________________']),
  DR('D. Draw your sign.',100));
 addPages(S,'Switching on and off',[
  pg('On and Off Warm-up ★','Start here if this topic is new. Find the power button on a computer at home.','Know the power button and waiting for the computer.',
   CN(['desktop-computer','hourglass-done'],'We press the <b>power button</b> once. Then we <b>wait</b> for the computer to start.','On and wait'),
   CH('A. Circle the right one.',[['To switch on we press the ...',['power button','space bar'],0],['Then we ...',['wait','press it again and again'],0]]),
   CP("B. Do or don't? Circle.",[['raised-hand','ask a grown-up first',0],['droplet','use wet hands',1],['hourglass-done','wait patiently',0]],DD),
   BK(['on','off']),
   F('C. Use the words in the box.',['We switch the computer {{on}} to use it.','We switch it {{off}} when we finish.'],1),
   DR('D. Draw a computer that is switched on.',100)),
  pg('On and Off Challenge ★★★','Read each question on your own first. A grown-up can help.','Put steps in order and explain why each one matters.',
   {t:'boxes',h:'A. Put the shut down steps in order. Write them in the boxes.',rows:['{{Save your work}}|{{Close the programs}}|{{Click Start}}|{{Click Shut down}}']},
   CH('B. Spot the mistake. True or false? Circle.',[['We pull out the plug to switch off.',1],['We save our work before we shut down.',0],['We press the power button many times to make it faster.',1],['A computer needs time to start.',0]],TF),
   WR('C. Danish shut down without saving his story. What happened? What should he do next time?',[L,L]),
   WP('D. Work it out.',['The computer takes 2 minutes to start. Rida switched it on at 4:00. It is ready at {{4:02}}.','There are 6 computers in the lab. 4 are switched off. {{2}} are still on.'])),
  pg('Topic Test: Switching On and Off (1)','A grown-up reads the instructions and marks the test out of 20.','Check the steps to start and shut down.',
   SC(20,10,16),
   F('1. Number the steps to start: 1 to 3. (3 marks)',['Wait for the desktop to appear. {{3}}','Check the plug is switched on. {{1}}','Press the power button. {{2}}']),
   F('2. Number the steps to shut down: 1 to 4. (4 marks)',['Click Shut down. {{4}}','Save your work. {{1}}','Click the Start button. {{3}}','Close the programs. {{2}}']),
   CH('3. Circle the answer. (3 marks)',[['We press the power button ...',['once','many times'],0],['Before shutting down we ...',['save our work','pull the plug'],0],['After pressing the button we ...',['wait','bang the keys'],0]]),
   WR('Which step do you find easiest? (no marks)',[L])),
  pg('Topic Test: Switching On and Off (2)','Add up your marks from both pages.','Check safe rules for using a computer.',
   CP("4. Do or don't? Circle. (5 marks)",[['raised-hand','ask a grown-up first',0],['droplet','touch a plug with wet hands',1],['memo','save your work',0],['electric-plug','pull the plug to switch off',1],['hourglass-done','wait for it to shut down',0]],DD),
   BK(['power button','desktop','save','Shut down','wait']),
   F('5. Use the words in the box. (5 marks)',['We switch on with the {{power button}}.','After it starts we see the {{desktop}}.','We {{save}} our work so we do not lose it.','We click {{Shut down}} to switch off.','A computer needs time, so we {{wait}}.'],1),
   HOW),
  pg('Word Mat: Switching On and Off','Keep this mat next to the computer. Read the words together.','Know the steps to start and shut down safely.',
   CY('Starting up',[['electric-plug','plug on'],['desktop-computer','power button once'],['hourglass-done','wait'],['laptop','desktop']]),
   CY('Shutting down',[['memo','save'],['cross-mark','close programs'],['desktop-computer','Start'],['electric-plug','Shut down']]),
   NO("<b>Be safe</b>: ask a grown-up first · dry hands only · never pull the plug to switch off · don't press buttons again and again"),
   BK(['power button','plug','start up','desktop','save','close','Start button','shut down','wait']),
   DR('Draw the power button sign and colour it.',130))]);
});

/* D110: Grade 1 ICT topics 5 to 8 (Drawing on the computer; Letters on the keyboard; Caring for computers; Devices around us).
   Old pages p13 to p24 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const DD=['do',"don't"],GC=['good care','bad care'],DG=['digital','not digital'],CS=['capital','small'];

 /* ---- Topic 5: Drawing on the computer ---- */
 mo(13,'Paint Tools',
  CN(['artist-palette','paintbrush','pencil'],'A <b>paint program</b> lets us draw on the computer. We pick a <b>tool</b>, pick a <b>colour</b> from the palette, then draw with the mouse.','Drawing on a computer'),
  BK(['pencil','brush','eraser','fill bucket']),
  F('B. Which tool? Use the words in the box.',['I want to colour the whole sky blue. I use the {{fill bucket}}.','I drew a line in the wrong place. I use the {{eraser}}.','I want thin whiskers on my cat. I use the {{pencil}}.','I want thick green grass. I use the {{brush}}.'],1),
  CH('C. True or false? Circle.',[['We choose a colour from the palette.',0],['The eraser adds colour.',1],['Undo takes back the last step.',0]],TF));
 mo(14,'Shapes',
  CN(['red-circle','blue-square','star'],'The <b>shape tool</b> draws neat shapes. Click the shape you want, then <b>drag</b> the mouse on the page. Let go when it is the right size.','The shape tool'),
  BK(['circle','square','star','triangle']),
  FP('B. Name the shape. Use the words in the box.',[['red-circle','a {{circle}}'],['blue-square','a {{square}}'],['star','a {{star}}'],['triangular-ruler','a {{triangle}}']],2),
  WP('C. Count the shapes.',['Zain drew 3 circles and 2 squares. He drew {{5}} shapes.','Mina drew 4 stars. She rubbed out 1. Now there are {{3}} stars.']));
 mo(15,'Plan a Picture',
  BK(['Plan','shapes','colour','Save']),
  CY('A. Steps to make a computer picture. Use the words in the box.',[['memo','{{Plan}} it on paper'],['blue-square','Draw the {{shapes}}'],['bucket','Fill in the {{colour}}'],['framed-picture','{{Save}} it with your name']]),
  WR('B. Which tools will you use for your picture? Write two.',['______________________________']));
 addPages(S,'Drawing on the computer',[
  pg('Drawing Warm-up ★','Start here if this topic is new. Open a paint program together if you can.','Know some paint tools.',
   CN(['artist-palette','paintbrush'],'In a paint program we draw with a <b>pencil</b> or <b>brush</b> and pick colours from the <b>palette</b>.','We can draw'),
   CP('A. Is it a paint tool? Circle yes or no.',[['pencil','a pencil',0],['paintbrush','a brush',0],['bucket','a fill bucket',0],['sandwich','a sandwich',1]],YN),
   MA('B. Match. Write the letter in the box.',['brush','eraser','palette'],['paints lines','rubs out','has colours']),
   BK(['draw','colour']),
   F('C. Use the words in the box.',['I {{draw}} with the pencil tool.','I pick a {{colour}} from the palette.'],1),
   DR('D. Draw a sun with a circle.',60)),
  pg('Drawing Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose the best tool and reason about drawing steps.',
   CH('A. Spot the mistake. True or false? Circle.',[['The fill bucket colours a whole closed space.',0],['The eraser draws thick lines.',1],['We drag the mouse to make a shape bigger.',0],['We must save a picture or we may lose it.',0],['The palette is where we type letters.',1]],TF),
   CH('B. Which tool is best? Circle.',[['a neat round sun',['shape tool','eraser'],0],['colour the sea blue in one click',['fill bucket','pencil'],0],['rub out an extra leg on a cat',['eraser','brush'],0]]),
   WR('C. Rehan used the fill bucket, but the whole page went red, not just the ball. Why? (Hint: was the circle closed?)',[L,L]),
   WP('D. Work it out.',['A flower has 5 petals. Two flowers have {{10}} petals.','Nida drew 6 stars and used undo 2 times. Now there are {{4}} stars.'])),
  pg('Topic Test: Drawing on the Computer (1)','A grown-up reads the instructions and marks the test out of 20.','Check paint tools.',
   SC(20,10,16),
   MA('1. Match the tool to its job. Write the letter in the box. (5 marks)',['pencil','brush','eraser','fill bucket','shape tool'],['thin lines','thick lines','rubs out','colours a whole space','draws neat shapes']),
   CP('2. Is it a shape we can draw with the shape tool? Circle yes or no. (5 marks)',[['red-circle','circle',0],['blue-square','square',0],['star','star',0],['cookie','cookie',1],['spoon','spoon',1]],YN),
   WR('Write the tool you like best. (no marks)',[L])),
  pg('Topic Test: Drawing on the Computer (2)','Add up your marks from both pages.','Check the steps to make and save a picture.',
   F('3. Number the steps: 1 to 4. (4 marks)',['Fill in the colours. {{3}}','Plan the picture on paper. {{1}}','Save it with your name. {{4}}','Draw the shapes. {{2}}']),
   BK(['palette','undo','drag','save']),
   F('4. Use the words in the box. (4 marks)',['We pick colours from the {{palette}}.','To take back a mistake we click {{undo}}.','To make a shape bigger we {{drag}} the mouse.','We {{save}} our picture so we can open it later.'],1),
   CH('5. True or false? Circle. (2 marks)',[['The eraser adds colour.',1],['We draw with the mouse.',0]],TF),
   HOW),
  pg('Word Mat: Drawing on the Computer','Keep this mat next to the computer. Read the words together.','Know paint tools and drawing steps.',
   CN(['pencil','paintbrush','bucket'],'<b>pencil</b>: thin lines · <b>brush</b>: thick lines · <b>fill bucket</b>: colours a whole space · <b>eraser</b>: rubs out','Paint tools'),
   CN(['red-circle','blue-square','star'],'<b>shape tool</b>: click a shape, drag, let go · <b>undo</b>: takes back the last step','Shapes and mistakes'),
   CY('Making a picture',[['memo','plan'],['blue-square','draw'],['artist-palette','colour'],['framed-picture','save']]),
   BK(['paint program','tool','palette','colour','pencil','brush','eraser','fill bucket','shape','undo','save']),
   DR('Draw a picture using three shapes.',120))]);

 /* ---- Topic 6: Letters on the keyboard ---- */
 mo(16,'Find the Letters',
  CN(['keyboard','input-latin-letters'],'A keyboard has <b>26 letter keys</b>. They are not in ABC order. The top row starts <b>Q W E R T Y</b>. The keys show capital letters, but they type small letters.','Letter keys'),
  F('B. Look at a keyboard. Fill in the missing letters.',['Top row: Q W {{E}} R T Y U I O {{P}}','Middle row: A S D {{F}} G H J K {{L}}','Bottom row: Z X C {{V}} B N {{M}}']),
  CH('C. Which row is the letter in? Circle.',[['A',['top','middle','bottom'],1],['M',['top','middle','bottom'],2],['T',['top','middle','bottom'],0],['K',['top','middle','bottom'],1]]),
  WP('D. Count.',['The top row has {{10}} letter keys.','The bottom row has {{7}} letter keys.']));
 mo(17,'Type My Name',
  CN(['identification-card','keyboard'],'To type your name: hold <b>shift</b> and press the first letter for a capital. Then find each small letter in turn. Look at the screen after each key.','Typing my name'),
  WR('B. Write the letters of your name, one in each gap. Find each one on a keyboard.',['___  ___  ___  ___  ___  ___  ___  ___','My name has ______ letters.']),
  F('C. Which keys do we press? Write the missing letters.',['To type "sun" we press s, {{u}}, n.','To type "cat" we press c, {{a}}, {{t}}.','To type "Ali" we hold shift and press {{a}}, then l, i.']),
  WR('D. Type these names on a computer. Then write them here.',['Ammi or Abbu: ______________________','A friend: ______________________']),
  DR('E. Draw a name card for your desk.',90));
 mo(18,'Capital Letters',
  CN(['keyboard','input-latin-letters'],'Hold the <b>shift</b> key down and press a letter to make a <b>capital letter</b>. Names and the first word of a sentence start with a capital.','Capitals with shift'),
  CH('B. Capital or small? Circle.',[['A',0],['b',1],['M',0],['t',1],['R',0]],CS),
  F('C. Write the capital letter.',['a → {{A}}','s → {{S}}','k → {{K}}','z → {{Z}}'],2),
  CH('D. Does it need a capital letter? Circle yes or no.',[['the first letter of my name',0],['the first letter of Pakistan',0],['the middle letter of the word cat',1]],YN));
 addPages(S,'Letters on the keyboard',[
  pg('Keyboard Letters Warm-up ★','Start here if this topic is new. Sit at a keyboard together.','Find letters on a keyboard.',
   CN(['keyboard'],'The <b>letter keys</b> are in three rows. The <b>space bar</b> is under them.','Letter keys'),
   CH('A. Is it a letter key? Circle yes or no.',[['B',0],['space bar',1],['S',0],['enter',1]],YN),
   WR('B. Find these letters on a keyboard. Tick each one you find: A  M  S  T  P',['I found ______ letters.']),
   BK(['shift','letters']),
   F('C. Use the words in the box.',['A keyboard has many {{letters}}.','For a capital letter I hold {{shift}}.'],1),
   DR('D. Draw a key with the first letter of your name.',90)),
  pg('Keyboard Letters Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about letter keys and capitals.',
   CH('A. Spot the mistake. True or false? Circle.',[['The letter keys are in ABC order.',1],['There are 26 letter keys.',0],['Q is in the top row.',0],['Shift makes a small letter.',1],['Z is in the bottom row.',0]],TF),
   F('B. Fix the typing. Write it the right way.',['"karachi" should be {{Karachi}}.','"sara" should be {{Sara}}.','"lahore" should be {{Lahore}}.']),
   WR('C. Imran typed "IMRAN" with every letter a capital. Which key did he keep holding? How can he fix it?',[L,L]),
   WP('D. Work it out.',['"Bilal" has {{5}} letters, so we press {{5}} letter keys.','"Dua" needs shift {{1}} time.','"red" and "sun" have {{6}} letters in all.'])),
  pg('Topic Test: Letters on the Keyboard (1)','A grown-up reads the instructions and marks the test out of 20.','Check letter rows.',
   SC(20,10,16),
   F('1. Fill in the missing letters. (6 marks)',['Q W E {{R}} T {{Y}}','A {{S}} D F G {{H}}','Z X {{C}} V B {{N}}']),
   CH('2. Which row is the letter in? Circle. (4 marks)',[['P',['top','middle','bottom'],0],['G',['top','middle','bottom'],1],['B',['top','middle','bottom'],2],['W',['top','middle','bottom'],0]]),
   WR('Which letter was easiest to find? (no marks)',[L])),
  pg('Topic Test: Letters on the Keyboard (2)','Add up your marks from both pages.','Check capitals and the shift key.',
   CH('3. Capital or small? Circle. (4 marks)',[['D',0],['e',1],['h',1],['N',0]],CS),
   F('4. Write the capital letter. (4 marks)',['m → {{M}}','f → {{F}}','j → {{J}}','u → {{U}}'],2),
   CH('5. Circle the answer. (2 marks)',[['To make a capital letter we hold ...',['shift','enter'],0],['A keyboard has ... letter keys.',['26','10'],0]]),
   HOW),
  pg('Word Mat: Letters on the Keyboard','Keep this mat next to the computer. Read the words together.','Know the letter rows and capitals.',
   NO('<b>Top row</b>: Q W E R T Y U I O P<br><b>Middle row</b>: A S D F G H J K L<br><b>Bottom row</b>: Z X C V B N M'),
   CN(['keyboard','input-latin-letters'],'Hold <b>shift</b> + a letter = a <b>capital letter</b>. Names and the first word of a sentence start with a capital.','Capitals'),
   CN(['identification-card'],'shift + first letter · then small letters · check the screen','Typing my name'),
   BK(['keyboard','key','letter','row','capital','small','shift','space bar','type','name']),
   DR('Draw three keys with the letters of a short word.',120))]);

 /* ---- Topic 7: Caring for computers ---- */
 mo(19,'Good Care',
  CN(['soap','laptop'],'Computers cost a lot and can break easily. Wash and dry your hands, keep food and drinks away, type gently and put a cover on to keep the dust off.','Look after computers'),
  CP('B. Good care or bad care? Circle.',[['cup-with-straw','juice next to the keyboard',1],['soap','washing hands first',0],['sandwich','eating over the laptop',1],['hand-with-fingers-splayed','gentle typing',0],['hammer','banging the keys',1]],GC),
  WR('C. Write one way you look after a computer.',[L]));
 mo(20,'Why?',
  CN(['droplet','cookie','sponge'],'Water and juice can stop a computer working. Crumbs get stuck under the keys. Dust makes it dirty. A soft dry cloth cleans the screen.','Why we take care'),
  MA('B. Match the problem to what we do. Write the letter in the box.',['crumbs in the keys','a dusty screen','a spilled drink','a heavy laptop'],['no eating at the computer','wipe with a soft dry cloth','tell a grown-up at once','carry it with two hands']),
  CH('C. Circle the answer.',[['We clean the screen with a ...',['soft dry cloth','wet sponge'],0],['If a drink spills we ...',['tell a grown-up','hide it'],0],['We carry a laptop with ...',['two hands','one finger'],0]]));
 mo(21,'Computer Rules',
  CN(['desktop-computer','check-mark-button'],'Rules keep us and the computers safe: <b>ask first, clean hands, no food or drinks, gentle hands, switch off properly</b>.','Computer room rules'),
  BK(['ask','hands','food','gentle','cover']),
  F('B. Use the words in the box.',['I {{ask}} a grown-up first.','I wash my {{hands}}.','No {{food}} near the computer.','I am {{gentle}} with the keys.','I put the {{cover}} on at the end.'],1),
  CP("C. Do or don't? Circle.",[['raised-hand','ask before you start',0],['pizza','eat pizza at the keyboard',1],['broom','keep the room tidy',0]],DD),
  DR('D. Draw a sign for the computer room.',55));
 addPages(S,'Caring for computers',[
  pg('Computer Care Warm-up ★','Start here if this topic is new. Look at a computer or tablet at home together.','Know simple ways to care for a computer.',
   CN(['soap','laptop'],'<b>Clean hands</b>. <b>No food or drinks</b>. <b>Gentle hands</b>.','Three care rules'),
   CP('A. Good care or bad care? Circle.',[['soap','clean hands',0],['cup-with-straw','a drink by the keyboard',1],['hand-with-fingers-splayed','soft taps on the keys',0]],GC),
   MA('B. Match. Write the letter in the box.',['soap','soft cloth','cover'],['washes hands','cleans the screen','keeps dust off']),
   BK(['clean','away']),
   F('C. Use the words in the box.',['My hands are {{clean}}.','Drinks stay {{away}} from the computer.'],1),
   DR('D. Draw clean hands.',100)),
  pg('Computer Care Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why care rules matter.',
   CH('A. Spot the mistake. True or false? Circle.',[['Crumbs can get stuck under the keys.',0],['We clean the screen with a wet sponge.',1],['A cover keeps dust off.',0],['If something spills we tell a grown-up.',0]],TF),
   CH('B. What should they do? Circle.',[['Taha\'s hands are sticky from a mango.',['wash and dry them','use the computer anyway'],0],['The laptop is on the edge of the table.',['push it to the middle','leave it there'],0],['The screen is dusty.',['wipe with a soft dry cloth','pour water on it'],0]]),
   WR('C. Why should we not carry a laptop with one hand? Write a reason.',[L]),
   WP('D. Work it out.',['The lab has 8 computers. 2 need a new mouse. {{6}} are fine.','We clean 3 keyboards on Monday and 4 on Tuesday. That is {{7}} keyboards.'])),
  pg('Topic Test: Caring for Computers (1)','A grown-up reads the instructions and marks the test out of 20.','Check good and bad care.',
   SC(20,10,16),
   CP('1. Good care or bad care? Circle. (6 marks)',[['soap','washing hands first',0],['cup-with-straw','juice by the keyboard',1],['hammer','banging the keys',1],['sponge','wiping with a soft dry cloth',0],['cookie','eating biscuits at the computer',1],['laptop','carrying it with two hands',0]],GC),
   CH('2. Circle the answer. (4 marks)',[['Crumbs can get stuck under the ...',['keys','chair'],0],['A cover keeps off the ...',['dust','light'],0],['Water can make a computer ...',['stop working','go faster'],0],['If it spills we tell a ...',['grown-up','friend only'],0]]),
   WR('Write your best care rule. (no marks)',[L])),
  pg('Topic Test: Caring for Computers (2)','Add up your marks from both pages.','Check why we care for computers.',
   MA('3. Match the problem to what we do. Write the letter in the box. (4 marks)',['sticky hands','a dusty screen','a spilled drink','a heavy laptop'],['wash and dry them','wipe with a soft dry cloth','tell a grown-up','carry with two hands']),
   BK(['gentle','food','cover','ask']),
   F('4. Use the words in the box. (4 marks)',['We {{ask}} before we use a computer.','No {{food}} or drinks near it.','We type with {{gentle}} hands.','We put a {{cover}} on at the end.'],1),
   CH('5. True or false? Circle. (2 marks)',[['Computers can break easily.',0],['Dust is good for a computer.',1]],TF),
   HOW),
  pg('Word Mat: Caring for Computers','Keep this mat next to the computer. Read the words together.','Know how and why we care for computers.',
   CN(['soap','hand-with-fingers-splayed'],'clean, dry hands · gentle typing · two hands to carry','Kind hands'),
   CN(['cup-with-straw','cookie','prohibited'],'no food or drinks: crumbs stick in keys, water can break it','Keep away'),
   CN(['sponge','broom'],'soft dry cloth for the screen · a cover for the dust · a tidy room','Keep it clean'),
   BK(['care','clean','gentle','dust','cover','crumbs','spill','cloth','rules','grown-up']),
   DR('Draw a “Clean hands only” sign.',120))]);

 /* ---- Topic 8: Devices around us ---- */
 mo(22,'Which Device?',
  CN(['mobile-phone','laptop','television','printer'],'A <b>device</b> is a machine that helps us do a job. <b>Digital devices</b> have a computer inside.','Devices'),
  BK(['phone','printer','TV','camera']),
  FP('B. Name the device. Use the words in the box.',[['mobile-phone','a mobile {{phone}}'],['printer','a {{printer}}'],['television','a {{TV}}'],['camera','a {{camera}}']],2),
  CH('C. Which device would you use? Circle.',[['to take a photo',['camera','printer'],0],['to call Nana',['mobile phone','TV'],0],['to print a picture',['printer','radio'],0]]));
 mo(23,'Digital or Not?',
  CN(['laptop','pencil'],'<b>Digital</b> devices need electricity or a battery and have a computer inside. A pencil or a book is <b>not digital</b>.','Digital or not digital'),
  CP('B. Digital or not digital? Circle.',[['mobile-phone','a mobile phone',0],['teddy-bear','a teddy bear',1],['television','a smart TV',0],['kite','a kite',1],['camera','a digital camera',0],['spoon','a spoon',1]],DG));
 mo(24,'My Favourite Device',
  WP('Count the devices.',['A family has 2 phones, 1 TV and 1 laptop. They have {{4}} devices.','There are 5 tablets in class. 3 are charging. {{2}} are not charging.']),
  SO('Sort the things.',DG,['tablet','crayon','printer','ball'],[0,1,0,1]));
 addPages(S,'Devices around us',[
  pg('Devices Warm-up ★','Start here if this topic is new. Point to devices at home as you read.','Name some digital devices.',
   CN(['mobile-phone','television','laptop'],'A <b>phone</b>, a <b>TV</b> and a <b>laptop</b> are digital devices.','Devices at home'),
   CP('A. Is it a digital device? Circle yes or no.',[['mobile-phone','a phone',0],['red-apple','an apple',1],['laptop','a laptop',0],['teddy-bear','a teddy bear',1]],YN),
   MA('B. Match. Write the letter in the box.',['phone','TV','camera'],['make a call','watch a cartoon','take a photo']),
   BK(['screen','battery']),
   F('C. Use the words in the box.',['A tablet has a {{screen}}.','A phone needs a {{battery}}.'],1),
   DR('D. Draw a device in your home.',80)),
  pg('Devices Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about digital devices and their jobs.',
   CH('A. Spot the mistake. True or false? Circle.',[['A printer puts our work on paper.',0],['A book is a digital device.',1],['A smart TV has a computer inside.',0],['A kite needs a battery.',1],['A camera can take photos.',0]],TF),
   CH('B. Odd one out. Circle it.',[['',['phone','tablet','pencil'],2],['',['laptop','ball','printer'],1],['',['TV','camera','spoon'],2]]),
   WR('C. The tablet will not switch on. What might be wrong? What can you do?',[L,L]),
   WP('D. Work it out.',['A printer prints 2 pages for each child. 4 children need {{8}} pages.','Our house has 3 phones and 2 TVs. That is {{5}} devices.'])),
  pg('Topic Test: Devices Around Us (1)','A grown-up reads the instructions and marks the test out of 20.','Check device names and jobs.',
   SC(20,10,16),
   MA('1. Match the device to its job. Write the letter in the box. (5 marks)',['mobile phone','printer','camera','TV','laptop'],['make calls','print on paper','take photos','watch programmes','type and learn']),
   CP('2. Digital or not digital? Circle. (5 marks)',[['television','a smart TV',0],['pencil','a pencil',1],['camera','a camera',0],['books','a book',1],['laptop','a laptop',0]],DG),
   WR('Which device do you use most? (no marks)',[L])),
  pg('Topic Test: Devices Around Us (2)','Add up your marks from both pages.','Check digital devices.',
   SO('3. Sort the things. (6 marks)',DG,['tablet','crayon','printer','chair','phone','ball'],[0,1,0,1,0,1]),
   BK(['device','battery']),
   F('4. Use the words in the box. (2 marks)',['A machine that helps us do a job is a {{device}}.','A phone needs its {{battery}} charged.'],1),
   CH('5. Circle the answer. (2 marks)',[['To take a photo we use a ...',['camera','printer'],0],['Digital devices have a ... inside.',['computer','teddy'],0]]),
   HOW),
  pg('Word Mat: Devices Around Us','Keep this mat on the table. Read the words together.','Know digital devices and their jobs.',
   CN(['mobile-phone','laptop','television'],'<b>phone</b>: calls and messages · <b>laptop</b>: type and learn · <b>TV</b>: watch programmes','Devices and jobs'),
   CN(['printer','camera','battery'],'<b>printer</b>: puts work on paper · <b>camera</b>: takes photos · a <b>battery</b> gives power','More devices'),
   CN(['pencil','books','teddy-bear'],'pencil · book · ball · chair · teddy bear: no computer inside','Not digital'),
   BK(['device','digital','screen','battery','charge','phone','tablet','printer','camera','laptop']),
   DR('Draw your favourite device and label it.',120))]);
});

/* D111: Grade 1 ICT topics 9 to 12 (Instructions in order; Safe internet; Typing my name; Simple apps on a tablet).
   Old pages p25 to p50 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const DD=['do',"don't"],PS=['keep private','OK to share'],CL=['clear','not clear'],GN=['good','not good'],CS=['capital','small'],AP=['app','not an app'];
 const GRID={t:"map",rows:["red-apple:Apple|star:Star|house:Home","rock:Rock|leaf-fluttering-in-wind:Grass|key:Key","robot:Start|leaf-fluttering-in-wind:Grass|battery:Battery"]};

 /* small top-ups for D110 pages that came out just under 0.75 */
 mo(118,'Topic Test: Letters on the Keyboard (1)',DR('Draw the key you press to make a gap between words. (no marks)',105));
 mo(119,'Topic Test: Letters on the Keyboard (2)',WR('Write a word you can type with letters from the top row only. (no marks)',[L]),WR('Which row has the letter of your name? (no marks)',[L]));
 mo(120,'Word Mat: Letters on the Keyboard',CN(['keyboard'],'<b>space bar</b>: a gap · <b>enter</b>: a new line · <b>backspace</b>: rubs out','Helpful keys'));
 mo(125,'Word Mat: Caring for Computers',CN(['electric-plug','raised-hand'],'only a grown-up plugs in and unplugs · switch off properly at the end','Stay safe'));
 mo(130,'Word Mat: Devices Around Us',NO('<b>Digital</b>: needs power and has a computer inside. <b>Not digital</b>: works without power.'));

 /* ---- Topic 9: Instructions in order ---- */
 mo(25,'Right Order',
  CN(['memo','robot','right-arrow'],'<b>Instructions</b> are steps that tell us how to do a job. We follow them <b>in order</b>: first, next, then, last. A computer follows instructions in order too.','Steps in order'),
  F('B. Washing hands. Number the steps: 1 to 4.',['Dry your hands on a towel. {{4}}','Turn on the tap. {{1}}','Rub your hands with soap. {{2}}','Rinse off the soap. {{3}}']),
  CH('C. True or false? Circle.',[['The order of steps matters.',0],['We can dry our hands before we wash them.',1],['First, next, then and last are order words.',0]],TF),
  WR('D. What do you do first when you wake up?',['First I ______________________________.']));
 mo(26,'Robot Moves',
  GRID,
  F('B. Use the grid. The robot starts at Start each time. One move goes one square. Where does it end?',['up, up → {{Apple}}','right, right → {{Battery}}','up, up, right, right → {{Home}}','up, right, right → {{Key}}'],2));
 mo(27,'Give Instructions',
  CN(['memo','check-mark-button'],'Good instructions are <b>short</b>, <b>clear</b> and <b>in order</b>. No step is missing. Start each step with a doing word: <b>take</b>, <b>put</b>, <b>cut</b>, <b>pour</b>.','Good instructions'),
  CH('B. Clear or not clear? Circle.',[['Put two slices of bread on a plate.',0],['Do the bread thing.',1],['Make it nice.',1]],CL),
  WP('C. Work it out.',['A recipe has 5 steps. Amna has done 3. She has {{2}} steps left.']),
  CH('D. True or false? Circle.',[['A missing step can make a job go wrong.',0],['Steps can go in any order.',1]],TF));
 addPages(S,'Instructions in order',[
  pg('Instructions Warm-up ★','Start here if this topic is new. Act out each step together.','Put a few steps in order.',
   CN(['memo','right-arrow'],'<b>First</b>, <b>next</b>, <b>last</b>. Steps go in order.','Order words'),
   F('A. Putting on shoes. Number the steps: 1 to 3.',['Tie the laces. {{3}}','Put on socks. {{1}}','Put on shoes. {{2}}']),
   MA('B. Match. Write the letter in the box.',['up-arrow move','down-arrow move','right-arrow move'],['go up','go down','go right']),
   BK(['first','last']),
   F('C. Use the words in the box.',['We open the door {{first}}, then walk in.','We switch off the light {{last}} at night.'],1),
   DR('D. Draw the first thing you do in the morning.',80)),
  pg('Instructions Challenge ★★★','Read each question on your own first. A grown-up can help.','Find missing or wrong steps.',
   WR('A. Spot the mistake: a step is missing. Write it. Making juice: 1. Cut the orange. 2. ______________. 3. Drink the juice.',[L]),
   GRID,
   F('B. Use the grid. Start at Start each time.',['From Start, up, up, right ends at the {{Star}}.','To go from Start to the Battery we move right {{2}} times.','The robot needs 4 moves to get Home. It has done 1. {{3}} moves are left.'])),
  pg('Topic Test: Instructions in Order (1)','A grown-up reads the instructions and marks the test out of 20.','Check putting steps in order.',
   SC(20,10,16),
   F('1. Brushing teeth. Number the steps: 1 to 4. (4 marks)',['Rinse your mouth. {{4}}','Pick up your toothbrush. {{1}}','Brush your teeth. {{3}}','Put on toothpaste. {{2}}']),
   CH('2. Clear or not clear? Circle. (4 marks)',[['Walk 3 steps forward.',0],['Go over there.',1],['Turn right, then stop.',0],['Do something fun.',1]],CL),
   CH('3. Circle the order word. (2 marks)',[['',['first','blue'],0],['',['cat','last'],1]]),
   BK(['order','exactly','missing']),
   F('4. Use the words in the box. (3 marks)',['Computers follow steps in {{order}}.','A robot does {{exactly}} what we say.','If a step is {{missing}}, the job goes wrong.'],1)),
  pg('Topic Test: Instructions in Order (2)','Add up your marks from both pages.','Check following moves on a grid.',
   GRID,
   F('5. Start at Start each time. Where does the robot end? (4 marks)',['up, up → {{Apple}}','right, right → {{Battery}}','up, right, right → {{Key}}','up, up, right, right → {{Home}}'],2),
   CH('6. True or false? Circle. (3 marks)',[['A robot can guess what we mean.',1],['Instructions are steps.',0],['Order matters.',0]],TF),
   HOW),
  pg('Word Mat: Instructions in Order','Keep this mat on the table. Read the words together.','Know words for steps and order.',
   CN(['memo','right-arrow'],'<b>instructions</b>: steps that tell us how to do a job · <b>order</b>: first, next, then, last','Steps'),
   CN(['robot','check-mark-button'],'A computer or robot does <b>exactly</b> what we say. Steps must be <b>clear</b>, <b>in order</b> and with <b>nothing missing</b>.','Computers follow steps'),
   CY('Move words',[['up-arrow','up'],['down-arrow','down'],['left-arrow','left'],['right-arrow','right']]),
   BK(['instructions','step','order','first','next','then','last','clear','missing','robot','move']),
   DR('Draw arrows to show a path from your bed to the door.',110))]);

 /* ---- Topic 10: Safe internet ---- */
 mo(28,'Ask First',
  CN(['raised-hand','woman','laptop'],'The <b>internet</b> joins computers all over the world. It has games, videos and stories. We go online only with a <b>grown-up</b> nearby, and we <b>ask first</b>.','Going online'),
  CP("B. Do or don't? Circle.",[['raised-hand','ask before you open a new game',0],['warning','click a pop-up that says "free toy"',1],['woman','use the tablet where Ammi can see',0],['locked','share a password with a friend',1],['speech-balloon','tell a grown-up about a scary video',0]],DD),
  BK(['ask','tell','grown-up']),
  F('C. Use the words in the box.',['I {{ask}} before I go online.','I go online with a {{grown-up}} nearby.','If something is scary, I {{tell}} someone I trust.'],1));
 mo(29,'Private Things',
  CN(['locked-with-key','house','mobile-phone'],'<b>Private</b> things belong only to you and your family. Never share your <b>address</b>, <b>phone number</b>, <b>password</b> or <b>school name</b> online.','Keep it private'),
  CP('B. Keep private or OK to share? Circle.',[['house','my home address',0],['red-heart','my favourite fruit',1],['locked-with-key','my password',0],['school','my school name',0],['cat','my pet cat is fluffy',1]],PS));
 mo(30,'Safe Rules',
  CN(['shield','laptop','raised-hand'],'Safe rules: <b>ask first</b>, <b>keep private things private</b>, <b>do not talk to strangers online</b>, <b>tell a grown-up</b> if something feels wrong, and <b>do not click pop-ups</b>.','Internet safety rules'),
  BK(['ask','private','strangers','tell','pop-ups']),
  F('B. Use the words in the box.',['I {{ask}} a grown-up first.','I keep my address {{private}}.','I do not chat with {{strangers}}.','I {{tell}} Ammi or Abbu if I feel upset.','I do not click {{pop-ups}}.'],1),
  CH('C. What should Saad do? Circle.',[['A game asks for his phone number.',['say no and tell a grown-up','type it in'],0],['He sees a scary picture.',['tell a grown-up','keep it a secret'],0]]),
  DR('D. Draw a poster for one rule.',85));
 addPages(S,'Safe internet',[
  pg('Safe Internet Warm-up ★','Start here if this topic is new. Talk about where the family uses the internet.','Know two simple rules for going online.',
   CN(['raised-hand','woman'],'<b>Ask first</b>. <b>Tell a grown-up</b>.','Two big rules'),
   CP("A. Do or don't? Circle.",[['raised-hand','ask before going online',0],['warning','click a pop-up',1],['speech-balloon','tell Ammi about a scary video',0]],DD),
   MA('B. Match. Write the letter in the box.',['password','address','grown-up'],['a secret word','where I live','helps me online']),
   BK(['ask','private']),
   F('C. Use the words in the box.',['I {{ask}} first.','My address is {{private}}.'],1),
   DR('D. Draw a grown-up who helps you online.',90)),
  pg('Safe Internet Challenge ★★★','Read each question on your own first. A grown-up can help.','Decide what to do online and why.',
   CH('A. Spot the mistake. True or false? Circle.',[['Everyone online is a friend.',1],['A password is kept secret.',0],['A pop-up prize is always real.',1],['We tell a grown-up if we feel upset.',0]],TF),
   CH('B. What is the safe thing to do? Circle.',[['A message says "What is your school?"',['do not answer and tell a grown-up','answer it'],0],['A video starts to feel scary.',['stop and tell a grown-up','watch to the end'],0],['A game wants you to buy coins.',['ask a grown-up','tap buy'],0]]),
   WR('C. Why should we not share our address online? Write a reason.',[L,L]),
   WP('D. Work it out.',['Mina may use the tablet for 20 minutes. She has used 15. She has {{5}} minutes left.'])),
  pg('Topic Test: Safe Internet (1)','A grown-up reads the instructions and marks the test out of 20.','Check private things.',
   SC(20,10,16),
   CP('1. Keep private or OK to share? Circle. (6 marks)',[['house','my home address',0],['red-apple','my favourite fruit',1],['locked-with-key','my password',0],['mobile-phone','my phone number',0],['dog','I like dogs',1],['school','my school name',0]],PS),
   CH('2. Circle the answer. (4 marks)',[['Before going online we ...',['ask a grown-up','hide'],0],['A stranger is someone we ...',['do not know','know well'],0],['If we feel upset we ...',['tell a grown-up','keep quiet'],0],['A pop-up with a prize we ...',['do not click','click'],0]]),
   WR('Who do you ask before going online? (no marks)',[L])),
  pg('Topic Test: Safe Internet (2)','Add up your marks from both pages.','Check safe rules.',
   CP("3. Do or don't? Circle. (4 marks)",[['raised-hand','ask first',0],['warning','click a pop-up',1],['speech-balloon','tell about a scary video',0],['locked','share my password',1]],DD),
   BK(['ask','private','tell','strangers']),
   F('4. Use the words in the box. (4 marks)',['I {{ask}} before I go online.','I keep my address {{private}}.','I do not chat with {{strangers}}.','I {{tell}} a grown-up if something is wrong.'],1),
   CH('5. True or false? Circle. (2 marks)',[['The internet joins computers.',0],['We go online with no grown-up nearby.',1]],TF),
   HOW),
  pg('Word Mat: Safe Internet','Keep this mat next to the computer. Read the words together.','Know words and rules for staying safe online.',
   CN(['globe-with-meridians','laptop'],'<b>internet</b>: joins computers all over the world · <b>online</b>: using the internet','Words'),
   CN(['locked-with-key','house'],'<b>private</b>: address, phone number, password, school name. Keep them secret.','Private things'),
   CN(['raised-hand','prohibited','speech-balloon'],'ask first · no strangers · no pop-ups · tell a grown-up','Safe rules'),
   BK(['internet','online','private','password','address','stranger','pop-up','ask','tell','grown-up','safe']),
   DR('Draw yourself using a tablet with a grown-up nearby.',145))]);

 /* ---- Topic 11: Typing my name ---- */
 mo(31,'The Keyboard',
  BK(['letter','number','space bar','screen']),
  F('B. Use the words in the box.',['A keyboard has {{letter}} keys and {{number}} keys.','The long key at the bottom is the {{space bar}}.','When I type, the letters show on the {{screen}}.'],1),
  FP('C. Is it used to type? Write yes or no.',[['keyboard','a keyboard: {{yes}}'],['computer-mouse','a mouse: {{no}}'],['laptop','a laptop keyboard: {{yes}}'],['printer','a printer: {{no}}']],2));
 mo(32,'Special Keys',
  CN(['keyboard'],'Special keys do jobs. <b>Space bar</b> makes a gap. <b>Enter</b> starts a new line. <b>Backspace</b> rubs out. <b>Shift</b> makes one capital letter.','Special keys'),
  CH('B. Which key? Circle.',[['to rub out a wrong letter',['Backspace','Enter'],0],['to make a gap',['Space bar','Shift'],0],['to start a new line',['Enter','Backspace'],0]]),
  WP('C. Work it out.',['Asad typed "cat dog". He pressed the space bar {{1}} time.','"I am six" has {{2}} gaps, so we press the space bar {{2}} times.']),
  DR('D. Draw the space bar.',40));
 mo(33,'Letter Rows',
  CN(['keyboard','input-latin-letters'],'There are <b>3 rows</b> of letter keys. The <b>top row</b> has 10 letters, the <b>middle row</b> has 9 and the <b>bottom row</b> has 7. That makes 26.','Three rows'),
  CH('B. Which row is the letter in? Circle.',[['S',['top','middle','bottom'],1],['U',['top','middle','bottom'],0],['N',['top','middle','bottom'],2],['H',['top','middle','bottom'],1],['O',['top','middle','bottom'],0]]),
  F('C. Fill in the missing letters.',['Top row: Q {{W}} E R {{T}} Y U {{I}} O P','Bottom row: Z X C {{V}} B {{N}} M']),
  WP('D. Count.',['10 top letters and 9 middle letters make {{19}} letters.']));
 mo(34,'Which Key?',
  CN(['keyboard','writing-hand'],'Before you press, think: do I need a <b>letter</b>, a <b>gap</b>, a <b>capital</b>, a <b>new line</b> or to <b>rub out</b>?','Think, then press'),
  MA('B. Match the job to the key. Write the letter in the box.',['a capital letter','a gap','rub out','a new line'],['Shift','Space bar','Backspace','Enter']),
  CH('C. Circle the key.',[['I typed "dogg".',['Backspace','Space bar'],0],['I want all big letters: ABC.',['Caps Lock','Enter'],0]]),
  WR('D. Which key do you use the most? Why?',[L]));
 mo(35,'Steps to Type My Name',
  CN(['identification-card','keyboard'],'Look at each letter of your name. Find the key. Press it once. Look at the screen. Fix mistakes with <b>Backspace</b>.','Typing my name'),
  F('B. Number the steps: 1 to 4.',['Press the next letters. {{3}}','Hold Shift and press the first letter. {{2}}','Look at the screen and check. {{4}}','Find the first letter on the keyboard. {{1}}']));
 mo(36,'Capital or Small?',
  CN(['input-latin-letters','keyboard'],'<b>Capital</b> letters are big: A B C. <b>Small</b> letters are little: a b c. Names start with a capital: <b>Lahore</b>, <b>Ali</b>.','Capital and small'),
  F('B. Write the small letter.',['A → {{a}}','G → {{g}}','R → {{r}}','E → {{e}}'],2),
  F('C. Write the name with a capital letter.',['hina → {{Hina}}','omar → {{Omar}}','quetta → {{Quetta}}']));
 mo(37,'Sit Well',
  CN(['person','desktop-computer'],'Sit <b>up straight</b>, feet <b>flat</b> on the floor, screen <b>an arm away</b>. Use <b>gentle</b> fingers. Rest your eyes and take a <b>break</b>.','Sitting well'),
  BK(['straight','floor','break','gentle']),
  F('B. Use the words in the box.',['I sit up {{straight}}.','My feet are on the {{floor}}.','I press keys with {{gentle}} fingers.','I take a {{break}} and look far away.'],1),
  DR('C. Draw yourself sitting well at a computer.',110));
 mo(38,'Fix It',
  CN(['keyboard','writing-hand'],'<b>Backspace</b> rubs out the letter <b>before</b> the line that blinks. Press it once for each wrong letter, then type the right one.','Fixing mistakes'),
  F('B. Write the name the right way.',['Ziyaa → {{Ziya}}','Ahmd → {{Ahmad}}','faiza → {{Faiza}}']),
  CH('C. Circle the answer.',[['To fix "catt" we press Backspace ...',['1 time','3 times'],0],['After a mistake we look at the ...',['screen','mouse'],0]]));
 mo(39,'Count the Keys',
  CN(['keyboard','input-numbers'],'Each letter in a name is one key press. A capital needs <b>Shift</b> too. A gap needs the <b>space bar</b>.','Counting key presses'),
  F('B. How many letter keys?',['OMAR: {{4}} letter keys','HIRA: {{4}} letter keys','YUSUF: {{5}} letter keys','AMNA: {{4}} letter keys'],2),
  WP('C. Work it out.',['"Ali" and "Sara" have {{7}} letters in all.','"Saleem" has 6 letters and "Ali" has 3. "Saleem" has {{3}} more.','To type "Sana Khan" we press the space bar {{1}} time.','"Danish" has {{6}} letters. We hold Shift for {{1}} of them.']));
 mo(40,'My Name',
  CN(['identification-card','star'],'Your name is special. On a computer, type it with a <b>capital</b> first letter, check each letter, and use <b>Backspace</b> to fix mistakes.','My name'),
  WR('B. Write the names of two people in your family.',['______________________','______________________']),
  CH('C. True or false? Circle.',[['My name starts with a capital letter.',0],['I check the screen after I type.',0]],TF));
 addPages(S,'Typing my name',[
  pg('Typing Warm-up ★','Start here if this topic is new. Sit at a keyboard together.','Find keys and type a short word.',
   CN(['keyboard','laptop'],'We press <b>keys</b> to type. The letters show on the <b>screen</b>.','Typing'),
   CH('A. Is it a key on a keyboard? Circle yes or no.',[['the space bar',0],['the mouse',1],['the letter A',0],['the screen',1]],YN),
   MA('B. Match. Write the letter in the box.',['Space bar','Backspace','Shift'],['makes a gap','rubs out','makes a capital']),
   BK(['capital','screen']),
   F('C. Use the words in the box.',['My name starts with a {{capital}} letter.','I look at the {{screen}} when I type.'],1),
   DR('D. Draw the first letter of your name on a key.',80)),
  pg('Typing Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and fix typing mistakes.',
   CH('A. Spot the mistake. True or false? Circle.',[['Backspace makes a capital letter.',1],['Enter starts a new line.',0],['Caps Lock makes all letters capitals.',0],['The letters on a keyboard are in ABC order.',1]],TF),
   F('B. Fix the typing. Write it the right way.',['"imran" → {{Imran}}','"Saraa" → {{Sara}}','"KaRachi" → {{Karachi}}']),
   WR('C. Nida typed "nidaaa khan". Write two things she must fix.',[L,L]),
   WP('D. Work it out.',['"Hamid Ali" needs Shift {{2}} times and the space bar {{1}} time.','Yasir typed 7 letters. 2 were wrong. {{5}} were right.'])),
  pg('Topic Test: Typing My Name (1)','A grown-up reads the instructions and marks the test out of 20.','Check special keys and letter rows.',
   SC(20,10,16),
   MA('1. Match the key to its job. Write the letter in the box. (5 marks)',['Space bar','Enter','Backspace','Shift','Caps Lock'],['makes a gap','new line','rubs out','one capital','all capitals']),
   CH('2. Which row is the letter in? Circle. (3 marks)',[['R',['top','middle','bottom'],0],['J',['top','middle','bottom'],1],['C',['top','middle','bottom'],2]]),
   F('3. How many letter keys? (2 marks)',['ZARA: {{4}}','FATIMA: {{6}}'],2),
   WR('Type your name on a computer. Did you use Shift? (no marks)',[L])),
  pg('Topic Test: Typing My Name (2)','Add up your marks from both pages.','Check capitals and fixing mistakes.',
   F('4. Write the name with a capital letter. (4 marks)',['ahmed → {{Ahmed}}','lahore → {{Lahore}}','karachi → {{Karachi}}','pakistan → {{Pakistan}}'],2),
   CH('5. Capital or small? Circle. (3 marks)',[['T',0],['g',1],['P',0]],CS),
   CH('6. Circle the answer. (3 marks)',[['To fix "dogg" we press ...',['Backspace','Enter'],0],['We sit up ...',['straight','upside down'],0],['A gap between two names needs the ...',['space bar','mouse'],0]]),
   WR('Type "I can type." on a computer. Which keys did you use? (no marks)',[L,L]),
   HOW),
  pg('Word Mat: Typing My Name','Keep this mat next to the computer. Read the words together.','Know special keys and how to type a name.',
   NO('<b>Top row</b>: Q W E R T Y U I O P<br><b>Middle row</b>: A S D F G H J K L<br><b>Bottom row</b>: Z X C V B N M'),
   CN(['keyboard'],'<b>Space bar</b>: gap · <b>Enter</b>: new line · <b>Backspace</b>: rub out · <b>Shift</b>: one capital · <b>Caps Lock</b>: all capitals','Special keys'),
   CY('Typing my name',[['keyboard','find the key'],['input-latin-letters','Shift for a capital'],['desktop-computer','check the screen'],['check-mark-button','fix with Backspace']]),
   BK(['type','key','keyboard','capital','small','Shift','Space bar','Enter','Backspace','screen']),
   DR('Write your name in big letters and decorate it.',100))]);

 /* ---- Topic 12: Simple apps on a tablet ---- */
 mo(41,'What Is a Tablet?',
  BK(['touch screen','icon','app','battery']),
  F('B. Use the words in the box.',['A tablet has a {{touch screen}}.','A small picture on the screen is an {{icon}}.','A program that does one job is an {{app}}.','A tablet runs on a {{battery}}.'],1),
  CP('C. Does it have a touch screen? Circle yes or no.',[['mobile-phone','a phone',0],['books','a book',1],['laptop','a tablet',0]],YN));
 mo(42,'Touch Moves',
  CN(['hand-with-fingers-splayed','mobile-phone'],'On a tablet our <b>finger</b> does the work of a mouse. <b>Tap</b> to open, <b>swipe</b> to move, <b>pinch</b> to make small, <b>spread</b> two fingers to make big.','Touch moves'),
  CH('B. Which move? Circle.',[['to open an app',['tap','pinch'],0],['to see the next page of a story',['swipe','press and hold'],0],['to make a photo bigger',['spread two fingers','double tap a key'],0]]),
  WP('C. Work it out.',['Uzma swiped 3 photos, then 2 more. She saw {{5}} new photos.']));
 mo(43,'Which App?',
  CN(['mobile-phone','artist-palette','camera'],'Each <b>app</b> has its own <b>icon</b> and does one job. A camera icon takes photos. A paint icon lets us draw.','Apps and icons'),
  CH('B. Which app? Circle.',[['to see what day it is',['calendar','music'],0],['to wake up on time',['clock','camera'],0],['to read a story',['books','clock'],0]]),
  WR('C. Which app would you use to paint a kite?',[L]));
 mo(44,'Which Move?',
  CN(['hand-with-fingers-splayed'],'<b>tap</b>: touch once · <b>double tap</b>: touch twice · <b>swipe</b>: slide · <b>pinch</b>: two fingers together · <b>press and hold</b>: keep your finger down','Moves to remember'),
  BK(['tap','swipe','pinch','press and hold']),
  F('B. Use the words in the box.',['To open the camera, I {{tap}} its icon.','To see the next picture, I {{swipe}}.','To make the map smaller, I {{pinch}}.','To move an icon, I {{press and hold}} it.'],1),
  CH('C. True or false? Circle.',[['We swipe to open an app.',1],['A pinch uses two fingers.',0]],TF));
 mo(45,'Open a Drawing App',
  CN(['artist-palette','house'],'To <b>open</b> an app, tap its icon. To <b>close</b> it, press or swipe to go <b>Home</b>. Ask a grown-up before you open a new app.','Open and close'),
  CH('B. Circle the answer.',[['To open an app we ...',['tap the icon','shake the tablet'],0],['To close it we go ...',['Home','to bed'],0],['Before a new app we ...',['ask a grown-up','download it'],0]]),
  DR('C. Draw what you would paint in the app.',110));
 mo(46,'The Battery',
  FP('B. Look at the battery. Write full or low.',[['battery','{{full}}: ready to use'],['low-battery','{{low}}: needs charging']],2),
  BK(['charger','grown-up','low']),
  F('C. Use the words in the box.',['When the battery is {{low}}, the tablet needs charging.','A {{grown-up}} plugs it in.','We use the {{charger}} to fill the battery.'],1),
  WP('D. Work it out.',['The battery had 8 bars. 3 are used up. {{5}} bars are left.']));
 mo(47,'Care for the Tablet',
  CN(['mobile-phone','soap','raised-hand'],'Hold the tablet with <b>two hands</b>. Use <b>clean, dry</b> fingers. Keep it away from <b>drinks</b>. Put it in a safe place, never on the floor.','Tablet care'),
  MA('B. Match the problem to what we do. Write the letter in the box.',['sticky fingers','a drink nearby','a dusty screen'],['wash and dry hands','move the drink away','wipe with a soft dry cloth']),
  WR('C. Write one rule for your tablet.',[L]));
 mo(48,'App or Not?',
  CN(['mobile-phone','camera'],'An <b>app</b> is a program on a tablet or phone. A real camera is a thing we hold. A camera <b>app</b> is on the screen.','App or thing?'),
  CP('B. App or not an app? Circle.',[['spiral-calendar','the Calendar icon on a tablet',0],['chair','a chair',1],['musical-note','the Music icon',0],['spoon','a spoon',1]],AP),
  WR('C. Write the name of an app you know.',[L]));
 mo(49,'Tablet Sums',
  WP('More sums.',['A tablet has 4 rows of 4 apps. That is {{16}} apps.','Sara has 9 photos. She takes 3 more. She has {{12}} photos.']),
  CH('Circle the answer.',[['10 minutes of reading and 5 minutes of games is ...',['15 minutes','5 minutes'],0],['A battery has 6 bars. All 6 get used. Now it has ...',['0 bars','12 bars'],0]]));
 mo(50,'My Tablet Screen',
  CN(['mobile-phone','star'],'A <b>home screen</b> shows app icons in rows. We can choose which apps are on it with a grown-up.','Home screen'),
  WR('More about my apps.',['An app that helps me learn is ______________.','I use it for ______ minutes.']),
  CH('Circle the answer.',[['Who helps me choose apps?',['a grown-up','a pop-up'],0],['Icons on the home screen are in ...',['rows','circles only'],0]]));
 addPages(S,'Simple apps on a tablet',[
  pg('Tablet Warm-up ★','Start here if this topic is new. Look at a tablet or phone together.','Know icons, apps and a tap.',
   CN(['mobile-phone','hand-with-fingers-splayed'],'A <b>tablet</b> has a touch screen. <b>Tap</b> an <b>icon</b> to open an app.','Tap to open'),
   CP('A. Is it an app icon? Circle yes or no.',[['camera','camera icon',0],['musical-note','music icon',0],['sandwich','a real sandwich',1]],YN),
   MA('B. Match. Write the letter in the box.',['camera app','music app','clock app'],['takes photos','plays songs','tells the time']),
   BK(['tap','icon']),
   F('C. Use the words in the box.',['A small picture is an {{icon}}.','I {{tap}} to open an app.'],1),
   DR('D. Draw an icon for your favourite app.',90)),
  pg('Tablet Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about apps, moves and the battery.',
   CH('A. Spot the mistake. True or false? Circle.',[['We need a mouse for a tablet.',1],['A pinch makes a picture smaller.',0],['We can download any app without asking.',1],['A low battery icon means charge it.',0]],TF),
   CH('B. Odd one out. Circle it.',[['',['tap','swipe','spoon'],2],['',['Camera','Calendar','chair'],2],['',['icon','app','banana'],2]]),
   WR('C. The tablet screen is black and will not wake up. What might be wrong? What can you do?',[L,L]),
   WP('D. Work it out.',['Two rows of 5 icons make {{10}} icons.','Imran used the tablet for 10 minutes on Monday and 15 on Tuesday. That is {{25}} minutes.'])),
  pg('Topic Test: Simple Apps on a Tablet (1)','A grown-up reads the instructions and marks the test out of 20.','Check touch moves and apps.',
   SC(20,10,16),
   MA('1. Match the move to what you do. Write the letter in the box. (5 marks)',['tap','double tap','swipe','pinch','press and hold'],['touch once','touch twice','slide your finger','two fingers together','keep your finger down']),
   FP('2. Write the app. (3 marks)',[['camera','{{camera}}: takes photos'],['musical-note','{{music}}: plays songs'],['alarm-clock','{{clock}}: sets an alarm']],3),
   CH('3. True or false? Circle. (2 marks)',[['A tablet has a touch screen.',0],['An icon is a real thing we hold.',1]],TF),
   WR('Which app do you like best? (no marks)',[L])),
  pg('Topic Test: Simple Apps on a Tablet (2)','Add up your marks from both pages.','Check using and caring for a tablet.',
   CP('4. Good or not good? Circle. (4 marks)',[['raised-hand','hold it with two hands',0],['cup-with-straw','use it next to juice',1],['soap','clean, dry fingers',0],['warning','download apps without asking',1]],GN),
   BK(['icon','Home','charger','swipe']),
   F('5. Use the words in the box. (4 marks)',['I tap an {{icon}} to open an app.','I go {{Home}} to close it.','I {{swipe}} to see the next photo.','A grown-up uses the {{charger}} when the battery is low.'],1),
   CP('6. App or not an app? Circle. (2 marks)',[['spiral-calendar','Calendar icon',0],['chair','a chair',1]],AP),
   HOW),
  pg('Word Mat: Simple Apps on a Tablet','Keep this mat next to the tablet. Read the words together.','Know tablet words and touch moves.',
   CN(['mobile-phone','camera','artist-palette'],'<b>tablet</b>: a flat computer with a touch screen · <b>icon</b>: a small picture · <b>app</b>: a program that does one job','Tablet words'),
   CN(['hand-with-fingers-splayed'],'<b>tap</b> · <b>double tap</b> · <b>swipe</b> · <b>pinch</b> · <b>press and hold</b>','Touch moves'),
   CN(['battery','low-battery','house'],'full or low battery · a grown-up charges it · <b>Home</b> closes an app','Battery and Home'),
   BK(['tablet','touch screen','icon','app','tap','swipe','pinch','battery','charger','Home']),
   DR('Draw a home screen with four app icons.',140))]);
});

/* D112: Grade 1 ICT topics 13 to 15 (Pictures and sounds on a computer; Asking a grown-up online; Coding with arrows).
   Old pages p51 to p80 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const IO=['puts in','gives out'],LQ=['loud','quiet'],SN=['safe','not safe'],AF=['ask first','carry on'],SA=['safe','ask first'],PS=['keep private','OK to share'],SH=['see','hear'];
 const GRID={t:"map",rows:["house:Home|deciduous-tree:Tree|star:Star","red-apple:Apple|rock:Rock|cat:Cat","robot:Start|blossom:Flower|soccer-ball:Ball"]};

 /* ---- Topic 13: Pictures and sounds on a computer ---- */
 mo(51,'Seeing and Hearing',
  FP('B. Do we see it or hear it? Write see or hear.',[['television','We {{see}} a cartoon.'],['musical-note','We {{hear}} a song.'],['framed-picture','We {{see}} a photo.'],['bell','We {{hear}} a bell.']],2),
  CH('C. Which part does the job? Circle.',[['shows pictures',['screen','speakers'],0],['plays sounds',['speakers','mouse'],0]]));
 mo(52,'Name the Device',
  MA('B. Match the device to its job. Write the letter in the box.',['camera','microphone','headphones','printer'],['takes photos','records my voice','let me listen quietly','puts a picture on paper']),
  CH('C. True or false? Circle.',[['Speakers let everyone in the room hear.',0],['Headphones are for taking photos.',1],['A printer uses paper.',0]],TF));
 mo(53,'In or Out?',
  CH('B. Does it put in or give out? Circle.',[['a mouse',0],['headphones',1],['a camera',0],['a printer',1],['a microphone',0]],IO));
 mo(54,'Loud and Quiet',
  CP('B. Loud or quiet? Circle.',[['drum','a big drum',0],['cat','a cat purring',1],['lion','a lion roaring',0],['leaf-fluttering-in-wind','leaves in the wind',1]],LQ),
  WP('C. Work it out.',['The volume is at 4. Hamza turns it up by 2. Now it is at {{6}}.','The volume is at 10. Iqra turns it down to 7. She turned it down by {{3}}.']));
 mo(55,'Take a Photo',
  CN(['camera','raised-hand','eye'],'Hold the tablet <b>still</b> with two hands. Keep your finger off the lens. <b>Ask</b> before you take a photo of a person, and ask before you share it.','Good photos'),
  F('B. Number the steps: 1 to 4.',['Tap the round button. {{3}}','Open the camera app. {{1}}','Look at your photo. {{4}}','Point the camera at the flower. {{2}}']));
 mo(56,'Which Device?',
  BK(['microphone','printer','headphones','camera']),
  FP('B. Write the device from the box.',[['microphone','I sing into a {{microphone}}.'],['printer','I print my card on the {{printer}}.'],['headphone','I listen quietly with {{headphones}}.'],['camera','I take a photo with a {{camera}}.']],2),
  CH('C. Which device do you need? Circle.',[['Make a birthday card on paper.',['printer','speakers'],0],['Talk to Nani on a video call.',['camera and microphone','printer'],0]]),
  WR('D. Which device would you use to record a story?',[L]));
 mo(57,'Look After Your Ears',
  BK(['low','break','off','own']),
  F('B. Use the words in the box.',['I keep the volume {{low}}.','After a while I take a {{break}}.','If it hurts, I take the headphones {{off}}.','I use my {{own}} headphones.'],1),
  CH('C. True or false? Circle.',[['Very loud music in headphones is good for our ears.',1],['Starting with the volume low is safe.',0],['We can tell a grown-up if a sound hurts.',0]],TF));
 mo(58,'Drawing App Tools',
  CN(['artist-palette','paintbrush','pencil'],'A drawing app has <b>tools</b>. Tap a tool, then draw on the screen with your finger. Pick a <b>colour</b> first. If you make a mistake, use <b>undo</b>.','Drawing on a computer'),
  CH('B. Which tool? Circle.',[['I want to colour in a big circle.',['fill','pencil'],0],['I drew a line by mistake.',['undo','brush'],0],['I want thin lines for whiskers.',['pencil','fill'],0],['I want a thick red line.',['brush','eraser'],0]]));
 mo(59,'Picture and Sound Sums',
  WP('More sums.',['Hamza prints 5 pictures and 5 more. He prints {{10}} pictures.','A song is 3 minutes long. Iqra plays it 2 times. That is {{6}} minutes.','The tablet has 12 photos. Noor deletes 4. {{8}} photos are left.']),
  CH('Circle the answer.',[['2 photos on Monday and 3 on Tuesday make ...',['5 photos','6 photos'],0],['The volume goes from 9 down to 5. It went down by ...',['4','14'],0]]),
  F('Count on.',['Photos: 2, 4, 6, {{8}}, {{10}}','Volume: 10, 9, 8, {{7}}, {{6}}'],1));
 mo(60,'My Computer Picture',
  CN(['artist-palette','speaker-high-volume'],'A computer project can have a <b>picture</b> and a <b>sound</b>. Plan first: what will you draw, which tool, and which sound?','Plan it'),
  WR('My plan.',['My picture is of ______________.','I would print it: yes / no']),
  CH('Circle the answer.',[['To record the sound I use a ...',['microphone','printer'],0]]));
 addPages(S,'Pictures and sounds on a computer',[
  pg('Pictures and Sounds Warm-up ★','Start here if this topic is new. Look at a computer or tablet together.','Know the screen, speakers and camera.',
   CN(['desktop-computer','speaker-high-volume'],'We <b>see</b> pictures on the <b>screen</b>. We <b>hear</b> sounds from the <b>speakers</b>.','See and hear'),
   FP('A. See or hear? Write it.',[['framed-picture','a photo: {{see}}'],['musical-note','a song: {{hear}}'],['television','a cartoon: {{see}}'],['bell','a ring: {{hear}}']],2),
   MA('B. Match. Write the letter in the box.',['camera','speakers','microphone'],['takes photos','play sounds','records my voice']),
   BK(['screen','loud']),
   F('C. Use the words in the box.',['I see pictures on the {{screen}}.','A drum is {{loud}}.'],1),
   DR('D. Draw a speaker playing music.',80)),
  pg('Pictures and Sounds Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about devices, volume and drawing tools.',
   CH('A. Spot the mistake. True or false? Circle.',[['A printer puts sound into a computer.',1],['A microphone puts my voice in.',0],['Mute makes a sound louder.',1],['Undo takes back the last step.',0]],TF),
   CH('B. Odd one out. Circle it.',[['',['speakers','headphones','camera'],2],['',['pencil','brush','printer'],2],['',['keyboard','mouse','screen'],2]]),
   WR('C. Sana cannot hear the video. Write two things she can check.',[L,L]),
   WP('D. Work it out.',['The volume was 3. Ali turned it up 4 times by 1. Now it is {{7}}.','Iqra took 9 photos. 3 were blurry. {{6}} were clear.'])),
  pg('Topic Test: Pictures and Sounds (1)','A grown-up reads the instructions and marks the test out of 20.','Check devices for pictures and sounds.',
   SC(20,10,16),
   MA('1. Match the device to its job. Write the letter in the box. (5 marks)',['camera','microphone','speakers','printer','headphones'],['takes photos','records a voice','play sounds aloud','puts pictures on paper','let me listen quietly']),
   CH('2. Does it put in or give out? Circle. (4 marks)',[['a keyboard',0],['a screen',1],['a camera',0],['a printer',1]],IO),
   CH('3. Loud or quiet? Circle. (1 mark)',[['a whisper',1]],LQ),
   WR('Which device do you like best? (no marks)',[L])),
  pg('Topic Test: Pictures and Sounds (2)','Add up your marks from both pages.','Check volume, safe ears and drawing tools.',
   BK(['up','down','mute','low']),
   F('4. Use the words in the box. (4 marks)',['Too quiet? Turn it {{up}}.','Too loud? Turn it {{down}}.','No sound at all? Press {{mute}}.','In headphones keep the volume {{low}}.'],1),
   MA('5. Match the tool to its job. Write the letter in the box. (4 marks)',['pencil','brush','fill','undo'],['thin lines','thick lines','colours a whole shape','takes back a step']),
   CP('6. Safe or not safe? Circle. (2 marks)',[['headphone','very loud music for an hour',1],['raised-hand','taking a break from headphones',0]],SN),
   HOW),
  pg('Word Mat: Pictures and Sounds','Keep this mat next to the computer. Read the words together.','Know words for pictures, sounds and devices.',
   CN(['microphone','camera','keyboard'],'<b>puts in</b>: microphone · camera · keyboard · mouse','Input devices'),
   CN(['speaker-high-volume','headphone','printer'],'<b>gives out</b>: speakers · headphones · screen · printer','Output devices'),
   CN(['speaker-low-volume','speaker-high-volume','muted-speaker'],'<b>volume</b>: how loud · turn up · turn down · <b>mute</b>: sound off','Volume'),
   CY('Drawing app tools',[['pencil','pencil: thin'],['paintbrush','brush: thick'],['artist-palette','fill: colour a shape'],['left-arrow','undo: go back']]),
   BK(['screen','speakers','headphones','microphone','camera','printer','volume','mute','photo','record']),
   DR('Draw a computer with speakers and a microphone. Label them.',95))]);

 /* ---- Topic 14: Asking a grown-up online ---- */
 mo(61,'Ask First',
  CP('B. Ask first or carry on? Circle.',[['video-game','a new game you have never played',0],['artist-palette','the drawing app you always use',1],['wrapped-gift',"a pop-up: 'You won!'",0],['credit-card','a button that says Buy',0]],AF),
  WR('C. Who is your trusted grown-up at home?',[L]));
 mo(62,'Stop, Think, Ask',
  CN(['stop-sign','thinking-face','raised-hand'],'When something online is new or strange, take your hands off the screen. <b>Stop</b>. <b>Think</b>: is this OK? Then <b>ask</b> a grown-up.','Three steps'),
  CH('B. Which step comes next? Circle.',[['First I ...',['stop','ask'],0],['After I stop, I ...',['think','click'],0],['After I think, I ...',['ask a grown-up','tap the button'],0]]));
 mo(63,'Ask or Carry On?',
  CN(['raised-hand','thumbs-up'],'We can <b>carry on</b> with things a grown-up has already said yes to. We <b>ask first</b> for anything <b>new</b>, anything that wants <b>money</b>, and any <b>message</b> from someone we do not know.','When to ask'),
  CP('B. Ask first or carry on? Circle.',[['video-game','the game Abbu put on for you',1],['mobile-phone','a new app you want to get',0],['speech-balloon','a message from a stranger',0],['books','the reading app you use every day',1]],AF));
 mo(64,'Who Can Help?',
  CN(['woman','man','woman-teacher'],'A <b>trusted grown-up</b> is someone we know well who keeps us safe, like Ammi, Abbu, Nani, Khala or our teacher. A person we only meet online is <b>not</b> a trusted grown-up.','Trusted grown-ups'),
  CH('B. Can this person help me online? Circle yes or no.',[['my teacher at school',0],['someone in a game chat I do not know',1],['Nani at home',0],['a pop-up that says it is a helper',1]],YN),
  WR('C. Write the name of a trusted grown-up.',[L]));
 mo(65,'Private Things',
  CP('B. Keep private or OK to share? Circle.',[['house','my home address',0],['red-apple','I like apples',1],['key','my password',0],['mobile-phone','my phone number',0]],PS),
  F('C. Finish the rule.',['I never share my {{password}} online.','I keep my {{address}} private.'],1));
 mo(66,'Pop-ups and Prizes',
  CN(['warning','wrapped-gift','raised-hand'],'A <b>pop-up</b> is a box that jumps onto the screen. Some pop-ups say we won a prize or that something is broken. They are often <b>tricks</b>. Do not click. Ask a grown-up to close it.','Pop-ups'),
  CH('B. True or false? Circle.',[['A pop-up prize is always real.',1],['We ask a grown-up to close a pop-up.',0],['Some pop-ups want our money.',0],['We click a pop-up to see what happens.',1]],TF),
  WP('C. Work it out.',['4 pop-ups came. Abbu closed 3. {{1}} is left to close.']));
 mo(67,'What Should I Do?',
  CN(['raised-hand','speech-balloon','thumbs-up'],'If something online feels <b>scary</b>, <b>strange</b> or <b>wrong</b>, we do not keep it a secret. We <b>tell</b> a grown-up. We will not be in trouble for telling.','Always tell'),
  CH('B. What should you do? Circle.',[['A game says "Tell me where you live."',['do not answer, tell a grown-up','type your address'],0],['You tapped Buy by mistake.',['tell a grown-up straight away','hide the tablet'],0],['A video shows something scary.',['close it and tell','watch it again'],0],['A friend says "Share your password."',['say no','share it'],0]]));
 mo(68,'Good Words to Say',
  CN(['speech-balloon','raised-hand'],'Polite words help grown-ups help us: <b>please</b>, <b>thank you</b>, <b>excuse me</b>, <b>can you help me?</b>','Polite words'),
  F('B. Fill in the polite word.',['{{Please}} can you look at this?','{{Thank}} you, Ammi.','{{Excuse}} me, Abbu, I need help.'],1),
  CH('C. Kind or unkind words online? Circle.',[['Well done!',0],['You are silly.',1],['Can I help?',0]],['kind','unkind']));
 mo(69,'Screen Time Sums',
  WP('More sums.',['Hamza reads for 5 minutes, then 5, then 5. That is {{15}} minutes.','Iqra may play for 20 minutes. She has played 12. She has {{8}} minutes left.','Ali asked Ammi 2 times on Monday and 4 times on Tuesday. He asked {{6}} times.']),
  CH('Circle the answer.',[['10 minutes and 10 minutes make ...',['20 minutes','12 minutes'],0],['5 pop-ups, all closed by a grown-up. Clicked by me: ...',['0','5'],0]]));
 mo(70,'My Ask Card',
  CN(['raised-hand','stop-sign','thinking-face'],'Keep your card near the screen. When you are not sure: <b>stop</b>, <b>think</b>, <b>ask</b>.','My card'),
  CH('Circle the answer.',[['My Ask Card helps me remember to ...',['ask a grown-up','click quickly'],0],['A trusted grown-up is someone I ...',['know well','met in a game'],0]]));
 addPages(S,'Asking a grown-up online',[
  pg('Asking Online Warm-up ★','Start here if this topic is new. Talk about who helps at home.','Know who to ask and when.',
   CN(['raised-hand','woman'],'Something <b>new</b> or <b>strange</b> online? <b>Ask</b> a grown-up.','Ask first'),
   CP('A. Ask first or carry on? Circle.',[['wrapped-gift','a pop-up prize',0],['artist-palette','my usual drawing app',1],['credit-card','a Buy button',0]],AF),
   MA('B. Match. Write the letter in the box.',['stop','think','ask'],['hands off the screen','is this OK?','a grown-up']),
   BK(['ask','tell']),
   F('C. Use the words in the box.',['I {{ask}} before I download.','I {{tell}} if I feel scared.'],1),
   DR('D. Draw a grown-up you can ask.',90)),
  pg('Asking Online Challenge ★★★','Read each question on your own first. A grown-up can help.','Decide what to do online and explain why.',
   CH('A. Spot the mistake. True or false? Circle.',[['A pop-up prize is a gift we must click.',1],['It is OK to tell a grown-up about a mistake.',0],['Anyone in a game chat is a trusted grown-up.',1],['We ask before we pay for anything.',0]],TF),
   CH('B. Odd one out. Circle the one that does NOT need asking first.',[['',['a new app','a Buy button','the app Ammi set up for me'],2],['',['a stranger says hi','a scary video','a song Abbu chose'],2]]),
   WR('C. A game says "Type your school name to win". What should you do? Why?',[L,L]),
   WP('D. Work it out.',['Saad has 30 minutes of screen time. He uses 10 for reading and 10 for a game. He has {{10}} minutes left.'])),
  pg('Topic Test: Asking a Grown-up Online (1)','A grown-up reads the instructions and marks the test out of 20.','Check when to ask and who to ask.',
   SC(20,10,16),
   CP('1. Ask first or carry on? Circle. (4 marks)',[['mobile-phone','getting a new app',0],['books','my usual reading app',1],['speech-balloon','a message from a stranger',0],['credit-card','buying game coins',0]],AF),
   CH('2. Can this person help me online? Circle yes or no. (3 marks)',[['Ammi',0],['a stranger in a game',1],['my teacher',0]],YN),
   F('3. Number the steps: 1 to 3. (3 marks)',['Think: is this OK? {{2}}','Ask a grown-up. {{3}}','Stop. {{1}}']),
   WR('Who is on your Ask Card? (no marks)',[L])),
  pg('Topic Test: Asking a Grown-up Online (2)','Add up your marks from both pages.','Check private things, pop-ups and telling.',
   CP('4. Keep private or OK to share? Circle. (4 marks)',[['house','my address',0],['red-heart','my favourite colour',1],['key','my password',0],['mobile-phone','my phone number',0]],PS),
   BK(['pop-up','tell','please','trick']),
   F('5. Use the words in the box. (4 marks)',['A box that jumps onto the screen is a {{pop-up}}.','A free prize is often a {{trick}}.','If I feel scared, I {{tell}} a grown-up.','I say {{please}} when I ask for help.'],1),
   CH('6. True or false? Circle. (2 marks)',[['I will be in trouble for telling.',1],['A trusted grown-up keeps me safe.',0]],TF),
   HOW),
  pg('Word Mat: Asking a Grown-up Online','Keep this mat next to the screen. Read the words together.','Know words and steps for asking online.',
   CY('When I am not sure',[['stop-sign','stop'],['thinking-face','think'],['raised-hand','ask'],['thumbs-up','carry on safely']]),
   CN(['woman','man','woman-teacher'],'<b>trusted grown-up</b>: Ammi, Abbu, Nani, my teacher · <b>stranger</b>: someone I do not know','Who to ask'),
   CN(['warning','wrapped-gift','credit-card'],'<b>pop-up</b>: a box that jumps onto the screen · <b>download</b>: getting a new app · <b>buy</b>: costs money. Ask first!','Ask about these'),
   CN(['locked','key','house'],'address · phone number · password · school name','Keep private'),
   BK(['ask','tell','stop','think','trusted','stranger','pop-up','download','private','please','thank you']),
   DR('Draw your Ask Card.',90))]);

 /* ---- Topic 15: Coding with arrows ---- */
 mo(71,'What Is Code?',
  BK(['code','robot','arrow','order']),
  F('B. Use the words in the box.',['A list of instructions is called {{code}}.','A {{robot}} follows the code.','An {{arrow}} shows which way to move.','The steps must be in the right {{order}}.'],1),
  WR('C. Write arrow words to get from your bed to the door.',[L]));
 mo(72,'Arrow Words',
  CN(['up-arrow','down-arrow','left-arrow','right-arrow'],'Four arrows tell a robot where to go: <b>up</b>, <b>down</b>, <b>left</b> and <b>right</b>. Each arrow is <b>one step</b>.','Four arrows'),
  F('B. Write the opposite.',['up and {{down}}','left and {{right}}','down and {{up}}','right and {{left}}'],2),
  MA('C. Match. Write the letter in the box.',['up-arrow','down-arrow','left-arrow','right-arrow'].map(a=>a.replace('-arrow','')+' arrow'),['go one step up','go one step down','go one step left','go one step right']));
 mo(73,'Robot on the Grid',
  F('More moves. Start at the robot each time. Where does it stop?',['up, up, right → {{Tree}}','right, right, up, up → {{Star}}'],1));
 mo(74,'Write the Code',
  F('B. Write the missing arrow word. Start at the robot.',['Start to Rock: up, {{right}}','Start to Cat: right, right, {{up}}','Start to Tree: up, up, {{right}}'],1),
  CH('C. Circle the code that works.',[['to the Ball',['right, right','up, up'],0],['to the Rock',['up, right','right, right'],0]]),
  WP('D. Count the arrows.',['The code to Star is up, up, right, right. It has {{4}} arrows.']));
 mo(75,'Step by Step',
  CN(['memo','robot'],'A <b>program</b> is code in order. The robot does the <b>first</b> step, then the <b>next</b>, all the way to the <b>last</b>. If we swap two steps, the robot can end up somewhere else.','A program'),
  F('B. Follow the program on the Robot on the Grid page. Start at the robot. Where does it stop?',['right, up → {{Rock}}','up, up, right, right → {{Star}}','right, up, up → {{Tree}}'],1),
  CH('C. True or false? Circle.',[['The robot can skip a step.',1],['The robot starts with the first step.',0],['Order matters in code.',0]],TF));
 mo(76,'Find the Bug',
  F('B. Fix the bug. Use the grid on the Robot on the Grid page. Start at the robot.',['To reach the Apple, Bilal wrote: right. Fix: {{up}}','To reach the Star, Noor wrote: up, up, right. Add one more: {{right}}'],1),
  WR('C. What do good coders do when the robot goes the wrong way?',[L]),
  CH('D. True or false? Circle.',[['A bug is a mistake in code.',0],['We test code to find bugs.',0]],TF));
 mo(77,'Say It Shorter',
  F('B. Write the long code.',['repeat up 2 times = up, {{up}}','repeat right 3 times = right, {{right}}, {{right}}'],1),
  CH('C. Which code is shorter? Circle.',[['',['repeat down 4 times','down, down, down, down'],0],['',['right, right, right, right, right','repeat right 5 times'],1]]));
 mo(78,'Code Words',
  CN(['robot','bug','repeat-button'],'<b>code</b>: instructions · <b>bug</b>: a mistake · <b>debug</b>: fix the mistake · <b>repeat</b>: do it again','Coding words'),
  BK(['code','bug','debug','repeat','arrow']),
  F('B. Use the words in the box.',['The robot follows the {{code}}.','The robot went the wrong way. There is a {{bug}}.','We {{debug}} to fix it.','We {{repeat}} a step to make code shorter.','An {{arrow}} shows the way.'],1));
 mo(79,'Robot Sums',
  WP('More sums.',['The robot moves up 2 and down 2. It moves {{4}} steps and ends where it {{started}}.','Iqra writes 3 arrows and Hamza writes 5. They write {{8}} arrows.','The grid has 3 rows of 3 squares. It has {{9}} squares.']),
  CH('Circle the answer.',[['repeat right 3 times, then repeat up 2 times. Steps: ...',['5','6'],0],['A code has 6 arrows. 2 are bugs. Good arrows: ...',['4','8'],0]]));
 mo(80,'My Robot Game',
  CN(['robot','star','memo'],'Plan your game: draw the grid, put the robot on <b>Start</b>, put a <b>prize</b> on another square, then write the code and test it with a finger.','Make a game'),
  CH('Circle the answer.',[['After I write my code I ...',['test it','throw it away'],0],['If my robot goes the wrong way, I ...',['debug','give up'],0]]));
 addPages(S,'Coding with arrows',[
  pg('Coding Warm-up ★','Start here if this topic is new. Play robot in the room first.','Know the four arrows and one step.',
   CN(['robot','up-arrow'],'<b>Code</b> tells a robot what to do. One arrow is <b>one step</b>.','Code'),
   FP('A. Write the arrow word.',[['up-arrow','{{up}}'],['down-arrow','{{down}}'],['left-arrow','{{left}}'],['right-arrow','{{right}}']],2),
   MA('B. Match. Write the letter in the box.',['code','bug','robot'],['a list of instructions','a mistake','follows the code']),
   BK(['one','exactly']),
   F('C. Use the words in the box.',['Each arrow moves {{one}} step.','A robot does {{exactly}} what the code says.'],1),
   DR('D. Draw a robot.',85)),
  pg('Coding Challenge ★★★','Read each question on your own first. A grown-up can help.','Write, fix and shorten code.',
   GRID,
   F('A. Start at the robot. Write the shortest code.',['to the Cat: right, right, {{up}}','to the Star: up, up, {{right}}, {{right}}'],1),
   WR('B. Hira wants the robot at the Home. She wrote: up, right, up. Where does it stop? Fix the code.',['It stops at the ______________.','Fixed code: ______________________'])),
  pg('Topic Test: Coding with Arrows (1)','A grown-up reads the instructions and marks the test out of 20.','Check arrow words and following code.',
   SC(20,10,16),
   FP('1. Write the arrow word. (4 marks)',[['up-arrow','{{up}}'],['down-arrow','{{down}}'],['left-arrow','{{left}}'],['right-arrow','{{right}}']],2),
   GRID,
   F('2. Start at the robot each time. Where does it stop? (4 marks)',['right → {{Flower}}','up, up → {{Home}}','right, right, up → {{Cat}}','up, right → {{Rock}}'],2)),
  pg('Topic Test: Coding with Arrows (2)','Add up your marks from both pages.','Check bugs, repeat and coding words.',
   CH('3. True or false? Circle. (2 marks)',[['A robot can guess what we mean.',1],['Code is a list of instructions.',0]],TF),
   F('4. Write it shorter: how many times? (3 marks)',['right, right = repeat right {{2}}','up, up, up = repeat up {{3}}','left, left, left, left = repeat left {{4}}'],2),
   MA('5. Match. Write the letter in the box. (4 marks)',['code','bug','debug','repeat'],['instructions','a mistake','fix a mistake','do it again']),
   CH('6. Is there a bug? Use the test grid. Circle. (3 marks)',[['To the Apple: up',1],['To the Ball: right, up',0],['To the Home: up, up',1]],YN),
   HOW),
  pg('Word Mat: Coding with Arrows','Keep this mat on the table. Read the words together.','Know coding words and the four arrows.',
   CY('Four arrows',[['up-arrow','up'],['down-arrow','down'],['left-arrow','left'],['right-arrow','right']]),
   CN(['robot','memo'],'<b>code</b>: a list of instructions · <b>program</b>: code in order · a robot does <b>exactly</b> what the code says','Code'),
   CN(['bug','magnifying-glass-tilted-left','repeat-button'],'<b>bug</b>: a mistake · <b>debug</b>: find and fix it · <b>repeat</b>: do a step again','Bugs and repeat'),
   BK(['code','program','robot','arrow','up','down','left','right','step','bug','debug','repeat']),
   DR('Draw a 3 by 3 grid. Draw a path with arrows.',110))]);
});

/* D121: Grade 1 AI topics 1 to 4 (What is AI?; Machines learn from patterns; Asking AI safely; Smart helpers at home).
   Old pages p1 to p40 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const AI=['AI','not AI'],PM=['people','machine'],PO=['private','OK to share'],RW=['right','wrong'];

 /* ---- Topic 1: What is AI? ---- */
 mo(1,'Smart Machines',
  CP('B. Can it learn and help like AI? Circle yes or no.',[['mobile-phone','a phone that knows your voice',0],['crayon','a crayon',1],['robot','a robot that sorts toys',0],['spoon','a spoon',1]],YN),
  WR('C. Write one job AI can help with.',[L]));
 mo(2,'AI or Not AI?',
  CN(['brain','laptop'],'AI tools can <b>listen</b>, <b>look</b> or <b>learn</b>, and then help. A pencil or a chair cannot do any of these things.','How to spot AI'),
  CP('B. Look at the picture. Circle AI or not AI.',[['speaker-high-volume','a speaker that answers questions',0],['soccer-ball','a football',1],['television','a TV that suggests cartoons',0],['kite','a kite',1]],AI),
  WR('C. Write one thing at home that is not AI.',[L]));
 mo(3,'Alive or Not Alive?',
  CN(['cat','robot'],'Living things <b>eat</b>, <b>breathe</b>, <b>grow</b> and have babies. A cat is alive. AI and robots are <b>not alive</b>. They need electricity, not food.','Living or not'),
  SO('B. Sort. Write each word in the right box.',['alive','not alive'],['cat','robot','tree','phone','bird','computer'],[0,1,0,1,0,1]),
  WR('C. Does a robot need food? Write yes or no and why.',[L]));
 mo(4,'Where Do We See AI?',
  FP('B. Fill in where we see AI.',[['world-map','A map app shows the {{way}}.'],['camera','A photo app finds {{faces}}.'],['speaker-high-volume','A speaker plays a {{song}}.'],['television','A TV suggests {{cartoons}}.']],2),
  BK(['way','faces','song','cartoons']),
  CH('C. Circle the AI helper.',[['To find the road to Nano\'s house',['a map app','a ruler'],0],['To hear a song when you ask',['a smart speaker','a drum'],0]]));
 mo(5,'Draw a Helpful Robot',
  CN(['robot','broom','cooked-rice'],'A helpful robot could carry heavy bags, water the plants or tidy the toys. Robots do jobs. People still give love and care.','Robot ideas'),
  CH('B. Is it a good job for a robot? Circle yes or no.',[['carry heavy shopping bags',0],['water the plants',0],['give Dadi a hug',1],['sort the toys into boxes',0]],YN));
 mo(6,'Who Makes AI?',
  CY('B. How people make AI',[['thinking-face','plan it'],['laptop','build it'],['books','teach it with examples'],['magnifying-glass-tilted-left','test it'],['hammer','fix mistakes']]),
  CH('C. True or false? Circle.',[['AI grows on trees.',1],['People test AI to see if it works.',0],['AI makes itself all alone.',1],['People fix AI when it makes mistakes.',0]],TF));
 mo(7,'Human or Machine?',
  CN(['hugging-face','robot'],'<b>People</b> can feel, love, care and choose what is kind. <b>AI</b> can work very fast and never gets tired, but it has no feelings.','People and AI'),
  CH('B. Circle who can do it: people, AI or both.',[['say sorry and mean it',0],['count 1000 photos in a second',1],['draw a picture',2],['feel proud',0]],['people','AI','both']),
  WR('C. Write one thing only people can do.',[L]));
 mo(8,'AI at Home',
  CP('B. Which room do we find it in? Circle.',[['television','a smart TV',0],['alarm-clock','a phone alarm',1],['cooked-rice','a rice cooker timer',2]],['living room','bedroom','kitchen']),
  WR('C. Write one AI helper in your home and the room it is in.',['Helper: ______________ Room: ______________']),
  DR('D. Draw your favourite room with one AI helper in it.',120));
 mo(9,'AI Words',
  MA('B. Match the word to its meaning. Write the letter in the box.',['AI','robot','program','learn'],['a smart computer program','a machine that moves and does jobs','instructions for a computer','get better from examples']),
  CH('C. Circle the right word.',[['A machine that can move is a ...',['robot','pencil'],0],['AI learns from ...',['examples','sleep'],0],['AI is made by ...',['people','plants'],0]]));
 mo(10,'What Did You Learn?',
  CH('B. True or false? Circle.',[['AI is a living thing.',1],['AI can help find a road.',0],['AI can make mistakes.',0],['AI has feelings.',1],['People made AI.',0]],TF),
  WR('C. Finish the sentences.',['AI stands for ______________________________.','One AI helper I know is ______________________.']),
  DR('D. Draw one thing that uses AI.',90));
 addPages(S,'What is AI?',[
  pg('What Is AI? Warm-up ★','Start here if this topic is new. Read the big idea together.','Know that AI is a smart computer program.',
   CN(['robot','mobile-phone'],'<b>AI</b> is a smart computer program. People make it. It can <b>learn</b> and <b>help</b>.','AI'),
   CP('A. Does it use AI? Circle yes or no.',[['mobile-phone','a smart phone',0],['banana','a banana',1],['robot','a robot',0],['chair','a chair',1]],YN),
   BK(['people','help','learn']),
   F('B. Use the words in the box.',['AI is made by {{people}}.','AI can {{learn}}.','AI can {{help}} us.'],1),
   CH('C. Is AI alive? Circle.',[['AI is ...',['alive','not alive'],1]]),
   DR('D. Draw a robot.',110)),
  pg('What Is AI? Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about what AI is and is not.',
   CH('A. Spot the mistake. True or false? Circle.',[['AI is a person inside the phone.',1],['AI learns from lots of examples.',0],['A wooden chair has AI.',1],['AI can make mistakes.',0],['AI needs electricity to work.',0]],TF),
   CH('B. Odd one out. Circle the one with no AI.',[['',['map app','voice helper','pillow'],2],['',['photo app','rubber','smart speaker'],1],['',['ball','smart TV','robot'],0]]),
   WR('C. Sara says, "My phone is sad when I switch it off." Is she right? Why?',[L,L]),
   WP('D. Work it out.',['A robot tidies 4 toys, then 3 more. It tidies {{7}} toys.','A robot has 2 arms. 3 robots have {{6}} arms.'])),
  pg('Topic Test: What Is AI? (1)','A grown-up reads the instructions and marks the test out of 20.','Check what AI is.',
   SC(20,10,16),
   MA('1. Match. Write the letter in the box. (4 marks)',['AI','robot','map app','people'],['a smart computer program','a machine that moves and does jobs','finds the way to a place','make and test AI']),
   CP('2. AI or not AI? Circle. (6 marks)',[['mobile-phone','a phone that knows your voice',0],['pencil','a pencil',1],['speaker-high-volume','a smart speaker',0],['teddy-bear','a teddy bear',1],['camera','a photo app that finds faces',0],['soccer-ball','a football',1]],AI),
   WR('Write the AI helper you like best. (no marks)',[L])),
  pg('Topic Test: What Is AI? (2)','Add up your marks from both pages.','Check AI words and facts.',
   BK(['people','learn','mistakes','alive']),
   F('3. Use the words in the box. (4 marks)',['AI is made by {{people}}.','AI can {{learn}} from examples.','AI can make {{mistakes}}.','AI is not {{alive}}.'],1),
   CH('4. True or false? Circle. (4 marks)',[['AI has feelings.',1],['A map app uses AI.',0],['AI needs food.',1],['People test AI.',0]],TF),
   CH('5. Who can do it? Circle. (2 marks)',[['love their family',['people','AI'],0],['sort 1000 photos in a second',['people','AI'],1]]),
   HOW),
  pg('Word Mat: What Is AI?','Keep this mat on your desk. Read the words together.','Know the words for what AI is.',
   CN(['brain','laptop'],'<b>AI</b>: artificial intelligence, a smart computer program · <b>program</b>: instructions for a computer · <b>learn</b>: get better from examples','What AI is'),
   CN(['robot'],'<b>robot</b>: a machine that moves and does jobs · AI is <b>not alive</b> · AI has <b>no feelings</b> · AI can make <b>mistakes</b>','Remember'),
   CN(['mobile-phone','world-map','speaker-high-volume','camera'],'voice helper · map app · photo app · smart speaker · smart TV · translator','AI we see'),
   CY('How people make AI',[['thinking-face','plan'],['laptop','build'],['books','teach'],['magnifying-glass-tilted-left','test']]),
   BK(['AI','robot','program','learn','help','people','examples','smart','mistake','not alive']))]);

 /* ---- Topic 2: Machines learn from patterns ---- */
 mo(11,'What Is a Pattern?',
  CH('B. What comes next? Circle.',[['cat, dog, cat, dog, ...',['cat','cow'],0],['1, 1, 2, 1, 1, 2, ...',['1','3'],0],['big, small, big, small, ...',['big','tall'],0]]),
  DR('C. Draw a pattern with two colours.',80),
  WR('D. Make a sound pattern. Write it, then clap it.',[L]));
 mo(12,'Learning From Examples',
  NO('More examples. Things that are hot: sun, fire, a cup of tea. Things that are cold: ice, snow, ice lolly.'),
  SO('B. Is it hot or cold? Write each word in the right box.',['hot','cold'],['oven','snowman','heater','fridge','tandoor','ice cubes'],[0,1,0,1,0,1]),
  WR('C. Give one more example of a fruit and one more example of a toy.',['fruit: ______________ toy: ______________']));
 mo(13,'Teach the Robot',
  CN(['robot','books'],'We teach a robot with <b>examples</b>. More examples help it learn. If all the examples look the same, the robot may make a mistake with something new.','Teaching with examples'),
  CH('B. Robo learns that all birds can fly. Is Robo right about these? Circle yes or no.',[['a sparrow can fly',0],['a penguin can fly',1],['a crow can fly',0]],YN),
  WR('C. What should we show Robo so it learns better?',[L]),
  DR('D. Draw two different birds to show Robo.',90));
 mo(14,'Guess What Comes Next',
  F('B. Write what comes next.',['January, February, {{March}}','10, 20, 30, {{40}}','breakfast, lunch, {{dinner}}','small, medium, {{large}}'],2),
  CH('C. What comes next? Circle.',[['Saturday, Sunday, ...',['Monday','Friday'],0],['one, two, three, ...',['four','ten'],0],['baby, child, ...',['grown-up','baby'],0]]),
  WP('D. Use the pattern.',['Every day the bus comes at 7 o\'clock. Tomorrow it will come at {{7}} o\'clock.','The class has PE every Monday. Next Monday they will have {{PE}}.']));
 mo(15,'My Pattern',
  CN(['star','red-heart','star','red-heart'],'A pattern has a part that repeats. In star, heart, star, heart, the part <b>star, heart</b> repeats.','The part that repeats'),
  F('B. Write the part that repeats.',['red, blue, red, blue: {{red, blue}}','clap, clap, jump, clap, clap, jump: {{clap, clap, jump}}','1, 2, 3, 1, 2, 3: {{1, 2, 3}}'],1),
  CH('C. How many things are in the part that repeats? Circle.',[['cat, dog, cat, dog',['2','3'],0],['sun, moon, star, sun, moon, star',['2','3'],1],['A, B, A, B',['2','4'],0]]));
 mo(16,'Shape Patterns',
  CN(['red-circle','blue-square','red-circle','blue-square'],'Shape patterns can change <b>shape</b>, <b>colour</b> or <b>size</b>. Say the pattern out loud to find what comes next.','Shapes repeat'),
  CH('B. What comes next? Circle.',[['circle, triangle, circle, triangle, ...',['circle','square'],0],['red, red, blue, red, red, blue, ...',['red','blue'],0],['square, square, star, square, square, ...',['star','square'],0]]),
  F('C. Write what comes next.',['triangle, star, triangle, star, {{triangle}}','big circle, small circle, big circle, {{small circle}}'],1),
  DR('D. Draw a shape pattern: circle, square, circle, square, ...',90));
 mo(17,'Odd One Out',
  CN(['magnifying-glass-tilted-left','thinking-face'],'To find the <b>odd one out</b>, find the rule that fits most of the things. The one that does not fit the rule is the odd one out. AI does this to spot things that look wrong.','Find the rule'),
  CH('B. Circle the odd one out.',[['',['apple','banana','car','mango'],2],['',['1','3','5','car'],3],['',['bus','train','plane','dog'],3],['',['red','blue','green','tiger'],3],['',['hat','socks','shoes','spoon'],3]]),
  WR('C. Pick one row. Why is it the odd one out?',[L,L]));
 mo(18,'Sort by a Rule',
  SO('B. Sort by colour.',['red','yellow'],['tomato','banana','strawberry','sun','cherry','lemon'],[0,1,0,1,0,1]),
  CN(['robot','check-mark-button'],'A <b>rule</b> tells us how to sort. Robots and AI sort things using rules they learned from examples: by colour, by size or by shape.','Sorting rules'),
  WR('C. Write your own rule for sorting your toys.',['My rule: ______________________________']));
 mo(19,'Weather Patterns',
  CN(['sun','cloud-with-rain','snowflake'],'Weather has patterns too. Summer in Pakistan is hot. Winter is cold. In the monsoon it rains a lot. Weather apps use patterns to guess tomorrow\'s weather.','Weather patterns'),
  CH('B. Use the pattern. Circle your guess.',[['It is July, in the monsoon. It will probably ...',['rain','snow'],0],['It is June in Lahore. It will probably be ...',['hot','freezing'],0],['It is January. We will wear a ...',['warm jumper','swimsuit'],0]]),
  F('C. Fill in.',['A weather app uses {{patterns}} to guess.','Its guess can be {{wrong}}.'],1));
 mo(20,'Pattern Puzzle',
  WP('B. More puzzles.',['A bead string goes red, red, blue, red, red, blue. The 7th bead is {{red}}.','A clock rings at 1, 2, 3 o\'clock. Next it rings at {{4}} o\'clock.','Robo sees 6 cars. Each has 4 wheels. Robo learns cars have {{4}} wheels.']),
  CH('C. Is it a pattern? Circle yes or no.',[['day, night, day, night',0],['cat, 7, tree, blue',1],['2, 4, 6, 8',0]],YN),
  DR('D. Draw the next 3 beads: ● ○ ● ○ ● ...',70));
 addPages(S,'Machines learn from patterns',[
  pg('Patterns Warm-up ★','Start here if this topic is new. Say each pattern out loud.','Find and continue simple patterns.',
   CN(['red-apple','banana','red-apple','banana'],'A <b>pattern</b> repeats again and again. apple, banana, apple, banana ...','Pattern'),
   CH('A. What comes next? Circle.',[['red, blue, red, blue, ...',['red','green'],0],['1, 2, 1, 2, ...',['1','5'],0],['sun, moon, sun, moon, ...',['sun','star'],0],['clap, stamp, clap, stamp, ...',['clap','jump'],0]]),
   BK(['pattern','repeats','next']),
   F('B. Use the words in the box.',['A {{pattern}} {{repeats}}.','We can guess what comes {{next}}.'],1),
   DR('C. Draw the next two: ★ ● ★ ● ...',90)),
  pg('Patterns Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about patterns and learning.',
   CH('A. Spot the mistake. True or false? Circle.',[['red, blue, red, blue, red: next is blue.',0],['2, 4, 6, 8: next is 9.',1],['One example is enough to teach a robot.',1],['A guess from a pattern is always right.',1]],TF),
   WR('B. Robo saw only brown dogs. Then it saw a white dog and said, "Not a dog!" Why did Robo make a mistake? How can we help?',[L]),
   WP('C. Work it out.',['A pattern goes 5, 10, 15, 20. Next is {{25}}.','A beads pattern is red, blue, blue. In 2 repeats there are {{4}} blue beads.','A tower adds 2 blocks each day: 2, 4, 6. On day 4 it has {{8}} blocks.']),
   CH('D. Odd one out. Circle.',[['',['circle','square','triangle','banana'],3],['',['2','4','6','7'],3]])),
  pg('Topic Test: Patterns (1)','A grown-up reads the instructions and marks the test out of 20.','Check patterns.',
   SC(20,10,16),
   CH('1. What comes next? Circle. (5 marks)',[['red, yellow, red, yellow, ...',['red','green'],0],['3, 6, 9, 12, ...',['15','13'],0],['big, small, big, small, ...',['big','long'],0],['A, B, C, D, ...',['E','A'],0],['morning, afternoon, evening, ...',['night','lunch'],0]]),
   SO('2. Sort by the rule. (6 marks)',['can fly','cannot fly'],['crow','cow','plane','car','butterfly','fish'],[0,1,0,1,0,1]),
   WR('Write a pattern you can see in your room. (no marks)',[L])),
  pg('Topic Test: Patterns (2)','Add up your marks from both pages.','Check learning from examples.',
   BK(['examples','pattern','guess','wrong']),
   F('3. Use the words in the box. (4 marks)',['AI learns from many {{examples}}.','It finds a {{pattern}}.','Then it makes a {{guess}}.','Its guess can be {{wrong}}.'],1),
   CH('4. Odd one out. Circle. (3 marks)',[['',['cat','dog','cow','chair'],3],['',['1','2','3','A'],3],['',['mango','apple','bus','banana'],2]]),
   CH('5. Which helps Robo learn better? Circle. (2 marks)',[['to learn cats',['10 cats of one colour','10 cats of many colours'],1],['to learn apples',['1 apple','lots of apples'],1]]),
   HOW),
  pg('Word Mat: Patterns','Keep this mat on your desk. Read the words together.','Know words about patterns and learning.',
   CN(['red-circle','blue-square','red-circle','blue-square'],'<b>pattern</b>: something that repeats · <b>repeat</b>: happen again · <b>next</b>: what comes after','Patterns'),
   CN(['robot','books'],'<b>example</b>: one thing that shows what we mean · <b>rule</b>: how we sort · <b>guess</b>: what we think will happen','Learning'),
   CN(['sun','cloud-with-rain','snowflake'],'number patterns: 2, 4, 6, 8 · 5, 10, 15, 20 · day patterns: day, night, day, night · weather: summer, monsoon, winter','Patterns all around'),
   CY('How AI learns',[['books','see many examples'],['magnifying-glass-tilted-left','find the pattern'],['thinking-face','make a guess']]),
   BK(['pattern','repeat','next','example','rule','sort','guess','learn','odd one out','wrong']))]);

 /* ---- Topic 3: Asking AI safely ---- */
 mo(21,'Safe With a Grown-up',
  CY('B. Using AI safely',[['woman-with-headscarf','ask a grown-up first'],['speech-balloon','ask a kind question'],['books','check the answer'],['raised-hand','tell if something is wrong']]),
  WR('C. Write the name of a grown-up who can help you use AI.',[L]));
 mo(22,'Private or OK to Share?',
  CN(['locked','key'],'<b>Private</b> means only for you and your family. Keep your full name, address, school, phone number and photos private. Never tell them to AI or a stranger online.','Keep it private'),
  CP('B. Private or OK to share? Circle.',[['house','my home address',0],['red-apple','my favourite fruit',1],['camera','a photo of my face',0],['cat','that I like cats',1]],PO),
  WR('C. A game asks, "Where do you live?" What do you do?',[L]));
 mo(23,'AI Can Be Wrong',
  CN(['robot','books'],'AI can sound very sure and still be <b>wrong</b>. So we always <b>check</b> with a grown-up or a good book.','Check it'),
  CH('B. More answers. Circle right or wrong.',[['AI says: A spider has 8 legs.',0],['AI says: Ice is hot.',1],['AI says: 3 + 1 = 4.',0],['AI says: Birds have 4 legs.',1]],RW),
  WR('C. Fix one wrong answer.',['The AI said ______________. The right answer is ______________.','I checked in ______________.']));
 mo(24,'Kind Words',
  CH('B. Kind or unkind? Circle.',[['Please tell me about elephants.',0],['You are stupid!',1],['Thank you for the help.',0],['Tell me a rude joke.',1]],['kind','unkind']),
  F('C. Write please or thank you.',['{{Please}} tell me about camels.','{{Thank you}} for the story.'],1),
  WR('D. Write a kind question to ask about animals. Use please.',[L]),
  CN(['red-heart','speech-balloon'],'Kind words online are just like kind words at home. We are kind to people and polite to machines too.','Be kind'));
 mo(25,'My Safety Promise',
  CN(['shield','check-mark-button'],'A promise is something you say you will always do. Keep your safety promise every time you use a phone, tablet or computer.','Keep your promise'),
  CH('B. Does it keep the promise? Circle yes or no.',[['Ali uses AI with Ammi in the room.',0],['Zoya tells a game her phone number.',1],['Omar checks an answer in a book.',0]],YN),
  DR('C. Draw yourself keeping one safety rule.',90));
 mo(26,'Who Can Help?',
  CN(['woman-with-headscarf','woman-teacher'],'Trusted grown-ups are people who keep you safe: Ammi, Abbu, Dadi, Nano, your teacher. Tell them if something online feels wrong or scary.','Trusted grown-ups'),
  F('B. Fill in.',['At home I can tell {{Ammi}} or {{Abbu}}.','At school I can tell my {{teacher}}.'],1),
  BK(['Ammi','Abbu','teacher']),
  CH('C. Tell a grown-up or keep it secret? Circle.',[['A message says, "Do not tell your parents."',0],['A video makes you feel scared.',0]],['tell a grown-up','keep it secret']),
  WR('D. Write the names of two trusted grown-ups.',['1. ______________ 2. ______________']));
 mo(27,'Good Questions',
  CN(['thinking-face','red-question-mark'],'A good question is <b>clear</b>, <b>kind</b> and does not share <b>private</b> things. "How do fish breathe?" is a good question.','Good questions'),
  CH('B. Circle the good question.',[['',['What do pandas eat?','What is my friend\'s address?'],0],['',['Why is the sky blue?','Tell me a mean word.'],0]]),
  WR('C. Write your own good question about the moon.',[L]));
 mo(28,'Screen Time',
  CH('B. Healthy or not healthy? Circle.',[['Playing outside after a cartoon',0],['Watching a screen all day',1],['Switching screens off at bedtime',0],['Using a tablet while eating',1]],['healthy','not healthy']),
  WP('C. Work it out.',['Bilal watches 20 minutes of cartoons, then plays outside. His screen time is {{20}} minutes.','Hina reads for 10 minutes and plays for 30 minutes. That is {{40}} minutes with no screen.']),
  WR('D. Write one thing you like to do with no screen.',[L]));
 mo(29,'Think, Check, Ask',
  CN(['thinking-face','books','woman-with-headscarf'],'<b>Think</b>: does this answer make sense? <b>Check</b>: look in a book or ask a grown-up. <b>Ask</b>: if you are still not sure, ask your teacher.','Think, check, ask'),
  CY('B. Say the steps',[['thinking-face','think'],['books','check'],['woman-with-headscarf','ask']]),
  CH('C. AI says, "Cows can fly." What do you do first? Circle.',[['',['think: does it make sense?','believe it'],0],['Then you ...',['check in a book','tell all your friends'],0]]),
  WR('D. Write one thing you would check in a book.',[L]));
 mo(30,'Safety Poster',
  CN(['shield','locked','woman-with-headscarf'],'Use AI with a grown-up · keep private things private · check answers · be kind · tell if something feels wrong','Rules for your poster'),
  CH('B. Circle the rule you will put on your poster.',[['',['Use AI with a grown-up','Keep it private','Check the answer'],0]]),
  WR('C. Write your rule in your own words.',[L,L]));
 addPages(S,'Asking AI safely',[
  pg('AI Safety Warm-up ★','Start here if this topic is new. Read the rules together.','Know two simple safety rules.',
   CN(['woman-with-headscarf','locked'],'Use AI with a <b>grown-up</b>. Keep your <b>name</b> and <b>address</b> private.','Two rules'),
   CH('A. Safe or not safe? Circle.',[['Using a tablet with Ammi',0],['Telling a game your address',1],['Asking a grown-up for help',0],['Sharing a photo of your face',1]],['safe','not safe']),
   BK(['grown-up','private','check']),
   F('B. Use the words in the box.',['Use AI with a {{grown-up}}.','My address is {{private}}.','{{check}} the answer in a book.'],1),
   DR('C. Draw a trusted grown-up.',110)),
  pg('AI Safety Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about safe and kind use of AI.',
   CH('A. Spot the mistake. True or false? Circle.',[['If AI sounds sure, it must be right.',1],['My school name is private.',0],['It is OK to keep a scary message secret.',1],['Kind words matter online too.',0],['Screens off before sleep is healthy.',0]],TF),
   WR('B. A game says, "Tell me your phone number to win a prize!" What should you do? Why?',[L,L]),
   WR('C. AI says, "The sun goes round the earth at night." How can you check?',[L]),
   WP('D. Work it out.',['Saad has 30 minutes of screen time. He uses 10. He has {{20}} minutes left.','4 children each made 1 safety poster. There are {{4}} posters.'])),
  pg('Topic Test: AI Safety (1)','A grown-up reads the instructions and marks the test out of 20.','Check AI safety rules.',
   SC(20,10,16),
   CH('1. Private or OK to share? Circle. (6 marks)',[['my home address',0],['my favourite colour',1],['my phone number',0],['that I like kites',1],['my full name',0],['a photo of my face',0]],PO),
   CH('2. Safe or not safe? Circle. (4 marks)',[['Using AI with a grown-up',0],['Clicking a message from a stranger',1],['Telling a grown-up about a scary video',0],['Typing my school name in a game',1]],['safe','not safe']),
   WR('Write one rule you always keep. (no marks)',[L])),
  pg('Topic Test: AI Safety (2)','Add up your marks from both pages.','Check checking answers and kind words.',
   CH('3. Right or wrong? Circle. (4 marks)',[['AI says: Fish live in water.',0],['AI says: A cat has 6 legs.',1],['AI says: 5 + 5 = 10.',0],['AI says: Snow is hot.',1]],RW),
   BK(['think','check','ask']),
   F('4. Put the steps in order. (3 marks)',['First {{think}}.','Then {{check}}.','Then {{ask}} a teacher.'],1),
   CH('5. Kind or unkind? Circle. (3 marks)',[['Please help me with my homework.',0],['Thank you!',0],['You are silly!',1]],['kind','unkind']),
   HOW),
  pg('Word Mat: AI Safety','Keep this mat next to the tablet or computer. Read the rules together.','Know safety words for using AI.',
   CN(['locked','key'],'<b>private</b>: only for you and your family · full name · address · school · phone number · photos','Keep private'),
   CN(['woman-with-headscarf','woman-teacher'],'<b>trusted grown-up</b>: Ammi, Abbu, Dadi, Nano, your teacher','Who can help'),
   CN(['thinking-face','books'],'<b>think</b> · <b>check</b> · <b>ask</b> · AI can be <b>wrong</b>','Check answers'),
   CN(['red-heart','sun'],'say please and thank you · take a break · play outside · screens off before sleep','Kind and healthy'),
   CY('Think, check, ask',[['thinking-face','think'],['books','check'],['woman-teacher','ask']]),
   BK(['safe','private','grown-up','check','wrong','kind','please','thank you','break','tell']))]);

 /* ---- Topic 4: Smart helpers at home ---- */
 mo(31,'Smart Helpers',
  FP('B. What does the smart helper do? Fill in.',[['alarm-clock','An alarm {{wakes}} us up.'],['speaker-high-volume','A speaker plays {{songs}}.'],['world-map','A map app shows the {{way}}.'],['light-bulb','A smart light turns {{on}}.']],2),
  BK(['wakes','songs','way','on']));
 mo(32,'Which One Is Smart?',
  CN(['speaker-high-volume','mobile-phone'],'A smart helper can <b>listen</b> (with a microphone), <b>look</b> (with a camera) or <b>learn</b> what we like.','Smart means'),
  CH('B. How does it know? Circle.',[['A speaker hears you with a ...',['microphone','spoon'],0],['A phone sees your face with a ...',['camera','pencil'],0]]));
 mo(33,'What Can It Do?',
  CN(['alarm-clock','cooked-rice','light-bulb'],'Smart helpers do <b>small jobs</b>: ring an alarm, set a timer, play a song, turn on a light. They save time, but they cannot do everything.','Small jobs'),
  BK(['timer','alarm','song','light']),
  F('B. Use the words in the box.',['Ammi sets a {{timer}} for the rice.','The {{alarm}} wakes me for school.','The speaker plays my favourite {{song}}.','Say "lights on" and the {{light}} turns on.'],1),
  WR('C. Write one job you wish a smart helper could do.',[L]));
 mo(34,'Name the Helper',
  CH('B. Circle the helper we need.',[['to wake up on time',['alarm clock','teddy bear'],0],['to find the way to the park',['map app','kite'],0],['to watch a cartoon',['smart TV','chair'],0]]),
  BK(['alarm','speaker','map','TV']),
  FP('C. Use the words in the box.',[['alarm-clock','phone {{alarm}}'],['speaker-high-volume','smart {{speaker}}'],['world-map','{{map}} app'],['television','smart {{TV}}']],2));
 mo(35,'Asking a Speaker',
  CH('B. Is it a clear question for a speaker? Circle yes or no.',[['Play a song about the moon.',0],['Umm ... that thing ...',1],['Set a timer for 5 minutes.',0],['What is the weather today?',0]],YN),
  WR('C. Write a clear question to ask a smart speaker.',[L]));
 mo(36,'Helper Problems',
  WP('B. More problems.',['The timer is set for 5 minutes. Then 5 more. That is {{10}} minutes.','There are 3 smart lights. 1 is off. {{2}} are on.']),
  CH('C. Circle the answer.',[['The speaker did not hear. You should ...',['speak clearly','shout'],0],['The map shows a wrong road. You should ...',['ask a grown-up','cry'],0]]));
 mo(37,'Helper or Person?',
  CN(['robot','hugging-face'],'Smart helpers do jobs. <b>People</b> give love, hugs, care and kindness. A machine can never take the place of family.','Helpers and people'),
  CH('B. Circle who should do it.',[['tell you a bedtime story with a cuddle',['smart helper','a person'],1],['tell you the time',['smart helper','a person'],0],['help a friend who fell down',['smart helper','a person'],1]]),
  WR('C. Write one thing only a person can do for you.',[L]),
  DR('D. Draw someone in your family helping you.',70));
 mo(38,'Helper Rules',
  CN(['shield','woman-with-headscarf'],'Use smart helpers with a grown-up nearby. Speak kindly. Keep private things private. Turn them off when you are done.','Helper rules'),
  SO('B. Sort the actions.',['good','not good'],['speak clearly','shout at it','turn it off after use','tell it your address','ask a grown-up','play with wires'],[0,1,0,1,0,1]),
  WR('C. Write one helper rule for your home.',[L]));
 mo(39,'Helper Words',
  MA('B. Match the part to its job. Write the letter in the box.',['microphone','camera','speaker','electricity'],['hears','sees','talks','makes it work']),
  CP('C. Hear or see? Circle.',[['microphone','a microphone',0],['camera','a camera',1]],['hear','see']));
 mo(40,'My Dream Helper',
  CH('B. What does your helper use? Circle yes or no.',[['a microphone to hear',0],['a camera to see',0],['electricity to work',0]],YN),
  CN(['robot','light-bulb'],'Ideas: a helper that waters the plants, reads stories aloud, finds lost socks or reminds you to drink water.','Helper ideas'),
  WR('C. Write one rule for your helper.',[L]));
 addPages(S,'Smart helpers at home',[
  pg('Smart Helpers Warm-up ★','Start here if this topic is new. Find a smart helper at home together.','Know some smart helpers at home.',
   CN(['speaker-high-volume','alarm-clock','television'],'A <b>smart helper</b> is a machine with AI inside. It does <b>small jobs</b> for us.','Smart helpers'),
   CP('A. Is it a smart helper? Circle yes or no.',[['speaker-high-volume','a smart speaker',0],['broom','a broom',1],['alarm-clock','a phone alarm',0],['teddy-bear','a teddy bear',1]],YN),
   MA('B. Match. Write the letter in the box.',['alarm','speaker','smart TV'],['wakes me up','plays songs','shows cartoons']),
   BK(['machine','jobs']),
   F('C. Use the words in the box.',['A smart helper is a {{machine}}.','It does small {{jobs}}.'],1),
   DR('D. Draw a smart speaker.',50)),
  pg('Smart Helpers Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about what smart helpers can and cannot do.',
   CH('A. Spot the mistake. True or false? Circle.',[['A smart speaker is a little person.',1],['A smart helper needs electricity.',0],['A microphone helps a speaker hear.',0],['A smart TV can love you.',1],['We can turn smart helpers off.',0]],TF),
   CH('B. Helper or person? Circle.',[['set an alarm for 6 o\'clock',['smart helper','person'],0],['look after a sick friend',['smart helper','person'],1],['say sorry and mean it',['smart helper','person'],1]]),
   WR('C. Danish says, "Our speaker is my best friend." What would you tell him?',[L,L]),
   WP('D. Work it out.',['A timer is set for 10 minutes. 4 minutes have gone. {{6}} minutes are left.','The speaker plays 2 songs every morning. In 3 mornings it plays {{6}} songs.'])),
  pg('Topic Test: Smart Helpers (1)','A grown-up reads the instructions and marks the test out of 20.','Check smart helpers and their jobs.',
   SC(20,10,16),
   MA('1. Match the helper to its job. Write the letter in the box. (5 marks)',['smart speaker','phone alarm','smart TV','map app','smart light'],['plays a song','wakes you up','shows cartoons','shows the way','turns on when you ask']),
   CP('2. Smart helper or not smart? Circle. (5 marks)',[['speaker-high-volume','a smart speaker',0],['pencil','a pencil',1],['mobile-phone','a smart phone',0],['chair','a chair',1],['television','a smart TV',0]],['smart helper','not smart']),
   WR('Write the smart helper you use most. (no marks)',[L])),
  pg('Topic Test: Smart Helpers (2)','Add up your marks from both pages.','Check helper parts and rules.',
   BK(['microphone','camera','speaker','electricity']),
   F('3. Use the words in the box. (4 marks)',['A {{microphone}} hears.','A {{camera}} sees.','A {{speaker}} talks.','Smart helpers need {{electricity}}.'],1),
   CH('4. Good rule? Circle yes or no. (4 marks)',[['Use helpers with a grown-up nearby.',0],['Shout at the speaker.',1],['Tell it your address.',1],['Turn it off after use.',0]],YN),
   CH('5. Who should do it? Circle. (2 marks)',[['give Dadi a hug',['smart helper','a person'],1],['set a timer',['smart helper','a person'],0]]),
   HOW),
  pg('Word Mat: Smart Helpers','Keep this mat on your desk. Read the words together.','Know words about smart helpers.',
   CN(['speaker-high-volume','alarm-clock','television','light-bulb'],'smart speaker · phone alarm · smart TV · smart light · map app · timer','Smart helpers'),
   CN(['microphone','camera'],'<b>microphone</b>: hears · <b>camera</b>: sees · <b>speaker</b>: talks · <b>electricity</b>: makes it work','Parts'),
   CY('Asking a speaker',[['waving-hand','wake word'],['speech-balloon','ask'],['speaker-high-volume','listen'],['thinking-face','check']]),
   CN(['shield','woman-with-headscarf'],'grown-up nearby · speak kindly · keep it private · turn it off · a machine, not a person','Helper rules'),
   BK(['smart','helper','machine','timer','alarm','microphone','camera','speaker','wake word','electricity']))]);
});

/* D122: Grade 1 AI topics 5 to 8 (Robots around us; Sorting like a computer; Good questions; Real or pretend?).
   Old pages p41 to p80 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const RP=['real','pretend'],STA=['sense','think','act'];

 /* ---- Topic 5: Robots around us ---- */
 mo(41,'What Is a Robot?',
  CP('B. Is it a robot? Circle yes or no.',[['mechanical-arm','a machine arm that builds cars',0],['teddy-bear','a teddy bear',1],['robot','a robot that carries trays',0],['bicycle','a bicycle',1]],YN),
  WR('C. Write one job a robot can do.',[L]));
 mo(42,'Robot or Not?',
  CN(['robot','gear'],'A robot can <b>sense</b>, <b>think</b> and <b>move</b> by itself to do a job. A bicycle moves only when we pedal, so it is not a robot.','How to tell'),
  CH('B. Does it move by itself to do a job? Circle yes or no.',[['a toy car you push',1],['a robot floor cleaner',0],['a swing',1]],YN),
  WR('C. Write one thing that is not a robot.',[L]));
 mo(43,'Robot Jobs',
  CN(['factory','tractor','hospital','rocket'],'Robots work in <b>factories</b>, on <b>farms</b>, in <b>hospitals</b>, in <b>homes</b> and even in <b>space</b>. They do jobs that are heavy, dirty, boring or far away.','Where robots work'),
  CP('B. Where does this robot work? Circle.',[['tractor','a robot that picks fruit',0],['factory','a robot that builds cars',1],['rocket','a rover on Mars',2]],['farm','factory','space']),
  WR('C. Write a job you would give a robot at school.',[L]),
  DR('D. Draw a robot doing its job.',55));
 mo(44,'Sense, Think, Act',
  CH('B. Is it sense, think or act? Circle.',[['The robot hears a clap.',0],['The robot decides to stop.',1],['The robot rolls forward.',2],['The robot sees a ball.',0]],STA),
  WR('C. A robot sees a cup on the floor. What could it do next?',[L]));
 mo(45,'Robot Parts',
  MA('B. Match the part to its job. Write the letter in the box.',['camera','microphone','wheels','battery'],['helps it see','helps it hear','help it move','gives it power']),
  CN(['battery','electric-plug'],'A robot needs a <b>battery</b> or electricity to work. When the battery is low, the robot stops until it is charged.','Power'),
  CH('C. True or false? Circle.',[['A robot eats food for energy.',1],['A battery gives a robot power.',0]],TF));
 mo(46,'Robot or Person?',
  CH('B. More jobs. Circle.',[['Checking 1000 bottles in a factory',0],['Comforting a crying baby',1]],['good for a robot','better for a person']),
  WR('C. Write one job you think a person should always do.',[L]));
 mo(47,'Robot Maths',
  WP('B. More robot problems.',['3 robots each carry 2 boxes. They carry {{6}} boxes.','A robot battery has 10 bars. It uses 4. {{6}} bars are left.','A robot sorts 7 red balls and 3 blue balls. It sorts {{10}} balls.']),
  CH('C. Circle the answer.',[['5 robots. 2 go away. How many are left?',['3','7'],0],['2 robots. 2 more come. How many now?',['4','2'],0]]),
  DR('D. Draw 3 robots with 2 wheels each. How many wheels in all? ______',80));
 mo(48,'Can a Robot?',
  CN(['robot','red-heart'],'A robot can <b>lift</b>, <b>carry</b>, <b>sweep</b> and <b>count</b>. A robot cannot <b>feel</b>, <b>love</b>, <b>eat</b> or <b>grow</b>. It is a machine, not a living thing.','Robots can and cannot'),
  CH('B. Can a robot do it? Circle yes or no.',[['paint a car',0],['feel happy on Eid',1],['carry medicine',0],['grow taller',1],['count boxes',0],['get hungry',1]],YN),
  WR('C. Write one thing a robot cannot do.',[L]));
 mo(49,'Robots Need People',
  CY('B. How people look after robots',[['thinking-face','plan it'],['hammer','build it'],['memo','give instructions'],['battery','charge it'],['screwdriver','fix it']]),
  CH('C. Who does it? Circle.',[['builds the robot',['people','the robot'],0],['charges the battery',['people','the robot'],0],['follows the instructions',['people','the robot'],1]]),
  );
 mo(50,'Design a Robot',
  CN(['robot','light-bulb'],'Ideas: a robot that waters plants, carries school bags, sorts recycling or finds lost toys. Think: what will it sense? What will it do?','Robot ideas'),
  CH('B. Check your robot. Circle yes or no.',[['It has a camera to see.',0],['It has wheels or legs to move.',0]],YN),
  WR('C. Write one safety rule for your robot.',[L]));
 addPages(S,'Robots around us',[
  pg('Robots Warm-up ★','Start here if this topic is new. Read the big idea together.','Know that a robot is a machine that moves to do a job.',
   CN(['robot','gear'],'A <b>robot</b> is a <b>machine</b>. It can <b>move</b> to do a job. People build it.','Robot'),
   CP('A. Is it a robot? Circle yes or no.',[['robot','a robot',0],['banana','a banana',1],['mechanical-arm','a robot arm',0],['teddy-bear','a teddy bear',1]],YN),
   BK(['machine','move','people']),
   F('B. Use the words in the box.',['A robot is a {{machine}}.','A robot can {{move}}.','Robots are built by {{people}}.'],1),
   CH('C. Is a robot alive? Circle.',[['A robot is ...',['alive','not alive'],1]]),
   DR('D. Draw a robot with wheels.',110)),
  pg('Robots Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about what robots can and cannot do.',
   CH('A. Spot the mistake. True or false? Circle.',[['All robots look like people.',1],['A robot follows instructions.',0],['A robot gets tired and sleepy.',1],['A robot needs power to work.',0],['A camera helps a robot see.',0]],TF),
   CH('B. Sense, think or act? Circle.',[['The robot hears "stop".',STA,0],['It decides to stop.',STA,1],['Its wheels stop.',STA,2]]),
   WR('C. Ayaan says, "My robot is sad because I switched it off." Is he right? Why?',[L,L]),
   WP('D. Work it out.',['A robot has 4 wheels. 3 robots have {{12}} wheels.','A robot picks 10 mangoes. 4 fall. {{6}} are left.'])),
  pg('Topic Test: Robots (1)','A grown-up reads the instructions and marks the test out of 20.','Check robots and their jobs.',
   SC(20,10,16),
   MA('1. Match the robot to its job. Write the letter in the box. (5 marks)',['factory robot','farm robot','space rover','floor robot','hospital robot'],['builds cars','picks fruit','explores Mars','cleans the floor','carries medicine']),
   CP('2. Robot or not a robot? Circle. (5 marks)',[['robot','a robot that carries trays',0],['kite','a kite',1],['mechanical-arm','a robot arm',0],['pencil','a pencil',1],['rocket','a Mars rover',0]],['robot','not a robot']),
   WR('Write the robot you would like to have. (no marks)',[L])),
  pg('Topic Test: Robots (2)','Add up your marks from both pages.','Check robot parts and steps.',
   BK(['see','hear','move','power']),
   F('3. Use the words in the box. (4 marks)',['A camera helps a robot {{see}}.','A microphone helps a robot {{hear}}.','Wheels help a robot {{move}}.','A battery gives a robot {{power}}.'],1),
   CH('4. Sense, think or act? Circle. (3 marks)',[['sees a wall',STA,0],['decides to turn',STA,1],['turns left',STA,2]]),
   CH('5. Can a robot do it? Circle yes or no. (3 marks)',[['lift heavy boxes',0],['love its family',1],['eat lunch',1]],YN),
   HOW),
  pg('Word Mat: Robots','Keep this mat on your desk. Read the words together.','Know the words for robots.',
   CN(['robot','gear'],'<b>robot</b>: a machine that senses, thinks and moves to do a job · <b>machine</b>: a thing people make to do work','Robots'),
   CN(['camera','microphone','battery','mechanical-arm'],'<b>camera</b>: sees · <b>microphone</b>: hears · <b>wheels</b>: move · <b>arm</b>: picks up · <b>battery</b>: power','Robot parts'),
   CY('Sense, think, act',[['eye','sense'],['thinking-face','think'],['right-arrow','act']]),
   CN(['factory','tractor','hospital','rocket'],'factory · farm · hospital · home · space · robots are <b>not alive</b>','Where robots work'),
   BK(['robot','machine','sense','think','act','camera','wheels','battery','instructions','job']))]);

 /* ---- Topic 6: Sorting like a computer ---- */
 mo(51,'What Is Sorting?',
  CP('B. Sort by shape. Circle round or not round.',[['soccer-ball','ball',0],['open-book','book',1],['coin','coin',0],['window','window',1]],['round','not round']),
  WR('C. Write one rule for sorting your clothes.',['My rule: ______________________________']));
 mo(52,'Fruit or Toy?',
  CN(['grapes','teddy-bear'],'A <b>group</b> is things that belong together. All fruits go in one group. All toys go in another group.','Groups'),
  SO('B. Write each word in the right box.',['fruit','toy'],['mango','kite','orange','doll','guava','ball'],[0,1,0,1,0,1]),
  WR('C. Write one more fruit and one more toy.',['fruit: ______________ toy: ______________']));
 mo(53,'Sort by Colour',
  CN(['red-circle','yellow-circle','green-circle','blue-circle'],'One rule for sorting is <b>colour</b>. Look at each thing and ask: what colour is it? Then put it with things of the same colour.','Sorting by colour'),
  CP('B. Red or green? Circle.',[['tomato','tomato',0],['cucumber','cucumber',1],['cherries','cherries',0],['broccoli','broccoli',1]],['red','green']),
  BK(['green','yellow','red','blue']),
  F('C. Fill in the colour.',['Grass is {{green}}.','A lemon is {{yellow}}.','A ripe tomato is {{red}}.','A clear sky is {{blue}}.'],2));
 mo(54,'Sort by Legs',
  CN(['rooster','cow','spider'],'We can sort animals by their <b>legs</b>. A hen has 2 legs. A cow has 4 legs. A spider has 8 legs. A fish has no legs.','Counting legs'),
  CP('B. How many legs? Circle.',[['duck','duck',0],['dog','dog',1],['spider','spider',2],['goat','goat',1]],['2','4','8']),
  WP('C. Work it out.',['2 hens have {{4}} legs.','2 cows have {{8}} legs.']));
 mo(55,'Is It Round?',
  CH('B. A new sorting question: Can it fly? Circle yes or no.',[['a parrot',0],['a cow',1],['an aeroplane',0],['a car',1]],YN),
  WR('C. Write your own yes or no sorting question.',['Is it ______________________?']));
 mo(56,'Summer or Winter?',
  CN(['sun','snowflake'],'<b>Summer</b> in Pakistan is hot: light clothes, mangoes. <b>Winter</b> is cold: jumpers, hot tea.','Seasons'),
  SO('B. Write each word in the right box.',['summer','winter'],['fan','jumper','mango','quilt','swimming','soup'],[0,1,0,1,0,1]),
  WR('C. Which season do you like best? Why?',[L]));
 mo(57,'Odd One Out',
  CN(['magnifying-glass-tilted-left','thinking-face'],'To find the odd one out, find the <b>rule</b> that fits most things. The one that breaks the rule is the odd one out.','Find the rule'),
  CH('B. More rows. Circle the odd one out.',[['',['duck','parrot','cow','crow'],2],['',['2','apple','4','6'],1],['',['shirt','socks','cap','spoon'],3],['',['bus','banana','car','train'],1]]),
  WR('C. Pick one row. Write the rule.',['The rule is ______________________. The odd one out is ______________.']),
  DR('D. Draw 3 fruits and 1 toy. Circle the odd one out.',80));
 mo(58,'Sorting Steps',
  CH('B. A machine asks, "Is it red?" Where does each thing go? Circle.',[['a red ball',['yes box','no box'],0],['a green leaf',['yes box','no box'],1],['a red car',['yes box','no box'],0],['a yellow sun',['yes box','no box'],1]]),
  WR('C. Write the sorting question you would use for your socks.',[L]));
 mo(59,'Photo App Problems',
  CN(['camera','mobile-phone'],'A photo app looks at each photo and finds a pattern: a face, a cat, the sea. Then it puts the same kind of photos in one <b>group</b>. It can make mistakes, so we check.','How a photo app sorts'),
  CH('B. True or false? Circle.',[['A photo app sorts photos into groups.',0],['A photo app is never wrong.',1],['We can check the groups ourselves.',0]],TF));
 mo(60,'My Sorting Rule',
  CH('B. Which rule did each child use? Circle.',[['Ali put red cars in one box and blue cars in another.',['colour','size'],0],['Hina put big balls in one box and small balls in another.',['colour','size'],1],['Omar put all the round things in one box.',['shape','colour'],0]]));
 addPages(S,'Sorting like a computer',[
  pg('Sorting Warm-up ★','Start here if this topic is new. Sort some real things together first.','Put things into two groups.',
   CN(['red-apple','soccer-ball'],'<b>Sorting</b> means putting things into <b>groups</b>. Fruits go together. Toys go together.','Sorting'),
   CP('A. Fruit or toy? Circle.',[['banana','banana',0],['kite','kite',1],['grapes','grapes',0],['teddy-bear','teddy',1]],['fruit','toy']),
   BK(['groups','rule','same']),
   F('B. Use the words in the box.',['Sorting makes {{groups}}.','A {{rule}} tells us how to sort.','Things in a group are the {{same}} in some way.'],1),
   DR('C. Draw 2 red things and 2 yellow things.',100)),
  pg('Sorting Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about sorting rules.',
   CH('A. Spot the mistake. True or false? Circle.',[['A duck goes in the 4 legs group.',1],['Computers sort very fast.',0],['One thing can fit two rules.',0],['A photo app never makes mistakes.',1]],TF),
   CH('B. Odd one out. Circle.',[['',['goat','cow','hen','dog'],2],['',['ball','coin','book','orange'],2],['',['scarf','sunglasses','gloves','jumper'],1]]),
   WR('C. A tomato is red and round. Can it go in the red group and in the round group? Why?',[L]),
   WP('D. Work it out.',['12 socks are sorted into pairs. There are {{6}} pairs.','A machine sorts 3 apples every minute. In 2 minutes it sorts {{6}} apples.'])),
  pg('Topic Test: Sorting (1)','A grown-up reads the instructions and marks the test out of 20.','Check sorting into groups.',
   SC(20,10,16),
   SO('1. Sort by legs. (6 marks)',['2 legs','4 legs'],['parrot','goat','duck','lion','crow','horse'],[0,1,0,1,0,1]),
   CP('2. Summer or winter? Circle. (4 marks)',[['soft-ice-cream','ice cream',0],['scarf','scarf',1],['watermelon','watermelon',0],['gloves','gloves',1]],['summer','winter']),
   WR('Write one thing you sorted at home this week. (no marks)',[L])),
  pg('Topic Test: Sorting (2)','Add up your marks from both pages.','Check sorting rules.',
   BK(['groups','rule','fast','check']),
   F('3. Use the words in the box. (4 marks)',['Sorting puts things into {{groups}}.','We sort using a {{rule}}.','Computers sort very {{fast}}.','We {{check}} the groups at the end.'],1),
   CH('4. Odd one out. Circle. (3 marks)',[['',['red','blue','Monday','green'],2],['',['circle','square','triangle','kite'],3],['',['mango','cat','apple','banana'],1]]),
   CH('5. Is it round? Circle yes or no. (3 marks)',[['a coin',0],['a book',1],['a ball',0]],YN),
   HOW),
  pg('Word Mat: Sorting','Keep this mat on your desk. Read the words together.','Know the words for sorting.',
   CN(['basket','package'],'<b>sort</b>: put into groups · <b>group</b>: things that belong together · <b>rule</b>: how we sort','Sorting'),
   CN(['red-circle','blue-square','yellow-circle'],'sort by <b>colour</b> · <b>shape</b> · <b>size</b> · <b>legs</b> · <b>season</b>','Sorting rules'),
   CY('How a computer sorts',[['basket','look'],['thinking-face','ask'],['package','put in a box'],['check-mark-button','check']]),
   CN(['camera','mobile-phone'],'A photo app sorts photos into groups. It can make <b>mistakes</b>, so we check.','AI sorting'),
   BK(['sort','group','rule','colour','shape','size','same','different','odd one out','check']))]);

 /* ---- Topic 7: Good questions ---- */
 mo(61,'What Is a Good Question?',
  CH('B. Circle the good question.',[['',['What do bees eat?','Bees thing?'],0],['',['Tell!','Where does rain come from?'],1]]),
  WR('C. Write a good question about the sun.',[L]));
 mo(62,'Question Words',
  CN(['red-question-mark','speech-balloon'],'<b>Who</b> asks about a person. <b>What</b> asks about a thing. <b>Where</b> asks about a place. <b>When</b> asks about a time. <b>Why</b> asks for a reason. <b>How</b> asks about the way.','Question words'),
  CH('B. Which question word? Circle.',[['to ask about a place',['Where','Who'],0],['to ask about a person',['When','Who'],1],['to ask about a time',['When','What'],0],['to ask for a reason',['Where','Why'],1]]),
  WR('C. Write a question that starts with Why.',['Why ______________________________?']));
 mo(63,'Clear or Not Clear?',
  CN(['thinking-face','check-mark-button'],'A <b>clear</b> question has a question word and says exactly what you want to know. "Cat?" is not clear. "What do cats eat?" is clear.','Clear questions'),
  BK(['eat','shine','from']),
  F('B. Make it clear. Use the words in the box.',['Dog? What do dogs {{eat}}?','Sun? Why does the sun {{shine}}?','Rain? Where does rain come {{from}}?'],1),
  WR('C. Make this question clear: "Bird?"',[L]));
 mo(64,'The Better Question',
  CN(['speech-balloon','thumbs-up'],'A better question has more <b>detail</b>. "How tall is a giraffe?" is better than "Giraffe?" because it says what you want to know.','Add a detail'),
  CH('B. More pairs. Circle the better question.',[['',['Fish?','How do fish breathe?'],1],['',['What do pandas eat?','Panda food?'],0],['',['Penguin place?','Where do penguins live?'],1]]),
  WR('C. Make it better. Change "Elephant?" into a clear question.',[L]),
  DR('D. Draw the animal you asked about.',50));
 mo(65,'Picture Questions',
  CN(['eyes','red-question-mark'],'Look carefully at a picture. Ask <b>who</b> is in it, <b>what</b> is happening, <b>where</b> it is and <b>why</b>.','Asking about pictures'),
  CP('B. Which question word fits? Circle.',[['camel','___ do camels eat?',0],['owl','___ do owls go to sleep?',1],['rainbow','___ colours are in a rainbow?',0]],['What','When']),
  WR('C. Look at a picture in a book. Write one question about it.',[L]));
 mo(66,'Kind or Not Kind?',
  CN(['red-heart','speech-balloon'],'Kind questions use <b>please</b>, <b>thank you</b> and a calm voice. We are polite to people, and we use good manners with machines too.','Kind words'),
  F('B. Write please or thank you.',['{{Please}} can you tell me a story?','{{Thank you}} for helping me.','Can you say it again, {{please}}?'],1),
  WR('C. Change it to a kind question: "Tell me now!"',[L]));
 mo(67,'Think, Ask, Listen, Check',
  CH('B. What comes next? Circle.',[['After you ask, you ...',['listen','shout'],0],['After you listen, you ...',['check','forget'],0],['Before you ask, you ...',['think','sleep'],0]]),
  WR('C. Where can you check an answer? Write two places.',['1. ______________ 2. ______________']));
 mo(68,'Question or Telling?',
  F('B. Write ? or . at the end.',['Where is the cat{{?}}','The cat is on the bed{{.}}','Can you swim{{?}}','I can swim{{.}}'],2),
  WR('C. Change it into a question: "The sky is blue."',['Is ______________________________?']));
 mo(69,'Question Puzzles',
  WP('B. More puzzles.',['Hina wants to know why it is dark at night. Her question starts with {{Why}}.','Omar asks 4 questions at school and 4 at home. He asks {{8}} questions.','A class asks 10 questions. 7 are clear. {{3}} are not clear.']),
  CH('C. Which question word? Circle.',[['to know who baked the cake',['Who','Where'],0],['to know how a plane flies',['When','How'],1]]));
 mo(70,'My Questions',
  CN(['thinking-face','books'],'Ideas: animals, space, plants, weather, the body, how machines work. Start with who, what, where, when, why or how.','Question ideas'),
  CH('B. Check your questions. Circle yes or no.',[['Did I start with a question word?',0],['Did I end with a question mark?',0],['Did I ask kindly?',0]],YN));
 addPages(S,'Good questions',[
  pg('Questions Warm-up ★','Start here if this topic is new. Take turns asking questions.','Know that a question asks something and ends with ?',
   CN(['thinking-face','red-question-mark'],'A <b>question</b> asks something. It ends with a <b>question mark</b> (?).','Questions'),
   CH('A. Is it a question? Circle yes or no.',[['What is your name?',0],['I like cake.',1],['Where is my bag?',0],['The cat is black.',1]],YN),
   BK(['What','Where','Who']),
   F('B. Use the words in the box.',['{{What}} is your name?','{{Where}} is my bag?','{{Who}} is your teacher?'],1),
   DR('C. Draw something you want to ask about.',110)),
  pg('Questions Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about clear, kind questions.',
   CH('A. Spot the mistake. True or false? Circle.',[['"Stuff?" is a clear question.',1],['A question ends with a question mark.',0],['We say please to be kind.',0],['If AI answers, we never need to check.',1],['"Why" asks for a reason.',0]],TF),
   WR('B. Make these questions clear.',['"Moon?" ______________________________','"Dogs?" ______________________________']),
   CH('C. Which question word? Circle.',[['to find out the time of the match',['When','Who'],0],['to find out why leaves fall',['Where','Why'],1],['to find out who wrote a book',['Who','How'],0]]),
   WP('D. Work it out.',['A class asks 3 questions each day. In 5 days they ask {{15}} questions.','Mina has 9 questions. She finds 6 answers. {{3}} are still to find.'])),
  pg('Topic Test: Good Questions (1)','A grown-up reads the instructions and marks the test out of 20.','Check question words and clear questions.',
   SC(20,10,16),
   BK(['Where','What','When','Who','Why']),
   F('1. Write the question word. (5 marks)',['{{Where}} do fish live?','{{What}} do rabbits eat?','{{When}} do you wake up?','{{Who}} cooks dinner?','{{Why}} do we sleep?'],1),
   CH('2. Clear or not clear? Circle. (5 marks)',[['Cat?',1],['How many legs does a cow have?',0],['Thing?',1],['Where is Lahore?',0],['What colour is a parrot?',0]],['clear','not clear']),
   WR('Write a question you want to ask your teacher. (no marks)',[L])),
  pg('Topic Test: Good Questions (2)','Add up your marks from both pages.','Check kind questions and question marks.',
   CH('3. Kind or not kind? Circle. (4 marks)',[['Please tell me about stars.',0],['Answer me now, silly!',1],['Thank you for helping.',0],['You are useless.',1]],['kind','not kind']),
   F('4. Write ? or . at the end. (4 marks)',['Can you read{{?}}','I can read{{.}}','Where is Dadi{{?}}','Dadi is at home{{.}}'],2),
   CH('5. Which comes first? Circle. (2 marks)',[['think or ask',['think','ask'],0],['listen or check',['listen','check'],0]]),
   HOW),
  pg('Word Mat: Good Questions','Keep this mat on your desk. Read the words together.','Know the words for asking good questions.',
   CN(['red-question-mark','speech-balloon'],'<b>Who</b>: a person · <b>What</b>: a thing · <b>Where</b>: a place · <b>When</b>: a time · <b>Why</b>: a reason · <b>How</b>: the way','Question words'),
   CN(['thinking-face','check-mark-button'],'A good question is <b>clear</b> and <b>kind</b>. It ends with a <b>question mark</b> (?).','Good questions'),
   CY('Think, ask, listen, check',[['thinking-face','think'],['speech-balloon','ask'],['ear','listen'],['open-book','check']]),
   CN(['red-heart','waving-hand'],'please · thank you · excuse me · a calm voice','Kind words'),
   BK(['question','clear','kind','who','what','where','when','why','how','question mark']))]);

 /* ---- Topic 8: Real or pretend? ---- */
 mo(71,'Real or Pretend?',
  CP('B. Real or pretend? Circle.',[['dragon','a dragon',1],['dog','a dog',0],['unicorn','a unicorn',1],['cow','a cow',0]],RP),
  WR('C. Write the name of one pretend animal from a story.',[L]));
 mo(72,'Real or Pretend Animal?',
  CN(['elephant','dragon'],'A <b>real</b> animal lives in our world, on a farm, in a zoo or in the wild. A <b>pretend</b> animal lives only in stories.','Real or pretend animals'),
  SO('B. Write each animal in the right box.',RP,['camel','dragon','parrot','unicorn','lion','talking teddy'],[0,1,0,1,0,1]),
  WR('C. Where can you see a real animal?',[L]));
 mo(73,'Could It Happen?',
  CN(['thinking-face','sun'],'Ask: <b>could this happen in our world?</b> A boy riding a bicycle could happen. A fish driving a bus is pretend.','Could it happen?'),
  CH('B. More. Circle.',[['A dog barks at a cat.',0],['A mango tree grows ice cream.',1],['A girl flies like a bird with no plane.',1],['Snow falls on the mountains.',0]],['could happen','pretend']),
  WR('C. Write one thing that could happen and one that is pretend.',['could happen: ______________________','pretend: ______________________']));
 mo(74,'Pretend Pictures',
  CN(['raised-hand','thinking-face'],'Pretend pictures are fun in stories. But if a picture says it is <b>real</b> or <b>news</b>, we stop, think and ask a grown-up.','Stop and think'),
  CH('B. Real photo or pretend picture? Circle.',[['a photo of your class trip',RP,0],['a picture of a horse with wings',RP,1],['a picture of a car driving under the sea',RP,1]]),
  WR('C. What would you do if you saw a picture of a flying elephant?',[L]));
 mo(75,'Spot the Clue',
  CN(['magnifying-glass-tilted-left','eyes'],'Clues that a picture is pretend: too many <b>legs</b> or <b>eyes</b>, things that are the wrong <b>size</b>, animals doing people jobs, or things that <b>cannot happen</b>.','Clues'),
  CH('B. More. Is it a clue? Circle yes or no.',[['A horse has wings.',0],['A boy has two hands.',1],['A cup is as big as a house.',0],['A cow eats grass.',1]],YN),
  WR('C. Write one clue you look for.',[L]),
  DR('D. Draw a pretend picture with one silly clue.',45));
 mo(76,'Stop, Think, Ask',
  CH('B. What should you do? Circle.',[['You see a video of a talking cat.',['stop and think','believe it'],0],['You are not sure if it is real.',['ask a grown-up','tell everyone'],0],['A grown-up says it is pretend.',['enjoy it as pretend','share it as true'],0]]),
  WR('C. Write the four steps.',['1. ____________ 2. ____________ 3. ____________ 4. ____________']));
 mo(77,'Fact or Pretend?',
  CN(['open-book','unicorn'],'A <b>fact</b> is true. We can check it in a book or with a grown-up. A <b>pretend</b> sentence comes from a story or our imagination.','Fact or pretend'),
  CH('B. More. Circle fact or pretend.',[['Water is wet.',0],['The moon is made of cheese.',1],['Birds have feathers.',0],['My shoes can talk.',1]],['fact','pretend']),
  WR('C. Write one fact about animals.',[L]));
 mo(78,'Real and Pretend Maths',
  WP('B. More problems.',['A real cow has {{4}} legs.','A pretend monster has 3 heads. 2 monsters have {{6}} heads.','A real bird has 2 wings. 3 birds have {{6}} wings.']),
  CH('C. Real or pretend? Circle.',[['a cat with 2 eyes',RP,0],['a cat with 3 eyes',RP,1],['a spider with 8 legs',RP,0]]));
 mo(79,'Match the Pretend Creature',
  CN(['dragon','unicorn','alien'],'Pretend creatures come from <b>stories</b>, <b>cartoons</b> and our <b>imagination</b>. They are fun to read about and draw, but we will never meet one in real life.','Pretend creatures'),
  CH('B. True or false? Circle.',[['Unicorns live in our zoo.',1],['Dragons are in stories.',0],['A real horse has no horn.',0],['We can draw pretend creatures.',0]],TF),
  WR('C. Make up a pretend creature.',['Name: ______________ It can ______________.']),
  DR('D. Draw your pretend creature.',80));
 mo(80,'Draw Real and Pretend',
  CN(['horse','unicorn'],'Tip: a real animal looks the way it does in our world. To make it pretend, add something it cannot have, like a horn, wings or a crown.','Drawing tip'),
  WR('B. How is your pretend animal different from a real one?',[L]));
 addPages(S,'Real or pretend?',[
  pg('Real or Pretend Warm-up ★','Start here if this topic is new. Look at a storybook together.','Know the difference between real and pretend animals.',
   CN(['horse','unicorn'],'A horse is <b>real</b>. A unicorn is <b>pretend</b>. Pretend things come from stories.','Real and pretend'),
   CP('A. Real or pretend? Circle.',[['cat','cat',0],['dragon','dragon',1],['cow','cow',0],['unicorn','unicorn',1]],RP),
   BK(['real','pretend','stories']),
   F('B. Use the words in the box.',['A dog is {{real}}.','A dragon is {{pretend}}.','Pretend animals live in {{stories}}.'],1),
   DR('C. Draw a real animal.',110)),
  pg('Real or Pretend Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about real and pretend pictures.',
   CH('A. Spot the mistake. True or false? Circle.',[['If a picture looks real, it must be real.',1],['AI can make pretend pictures.',0],['A real spider has 8 legs.',0],['Pretend stories are always bad.',1],['We can ask a grown-up if we are not sure.',0]],TF),
   WR('B. Hamza sees a video of a dog driving a car. Is it real? How can he tell?',[L,L]),
   CH('C. Find the clue. Circle the pretend part.',[['A girl walks her dog. The dog has 2 tails.',['the girl','the 2 tails'],1],['A boy eats a mango as big as a bus.',['the boy','the big mango'],1]]),
   WP('D. Work it out.',['A pretend dragon has 4 legs and 2 wings. That is {{6}} in all.','A real hen has 2 legs. 4 hens have {{8}} legs.'])),
  pg('Topic Test: Real or Pretend (1)','A grown-up reads the instructions and marks the test out of 20.','Check real and pretend.',
   SC(20,10,16),
   CP('1. Real or pretend? Circle. (6 marks)',[['elephant','elephant',0],['dragon','dragon',1],['penguin','penguin',0],['alien','alien',1],['horse','horse',0],['unicorn','unicorn',1]],RP),
   CH('2. Could it happen? Circle. (4 marks)',[['A cat sleeps on a chair.',0],['A car swims like a fish.',1],['It is hot in June.',0],['A tree walks to school.',1]],['could happen','pretend']),
   WR('Write your favourite pretend creature. (no marks)',[L])),
  pg('Topic Test: Real or Pretend (2)','Add up your marks from both pages.','Check the steps and facts.',
   BK(['Stop','Think','Ask','Check']),
   F('3. Fill in the steps. (4 marks)',['{{Stop}} before you believe it.','{{Think}}: could this happen?','{{Ask}} a grown-up.','{{Check}} in a book.'],1),
   SO('4. Fact or pretend? (4 marks)',['fact','pretend'],['Fish swim.','My pillow sings.','Ice is cold.','A cow can fly.'],[0,1,0,1]),
   CH('5. Is it a clue that a picture is pretend? Circle yes or no. (2 marks)',[['A dog has 6 legs.',0],['A dog has 4 legs.',1]],YN),
   HOW),
  pg('Word Mat: Real or Pretend','Keep this mat on your desk. Read the words together.','Know the words for real and pretend.',
   CN(['horse','unicorn'],'<b>real</b>: in our world · <b>pretend</b>: from stories and imagination · <b>fact</b>: something true we can check','Real or pretend'),
   CN(['magnifying-glass-tilted-left','eyes'],'too many legs or eyes · the wrong size · animals doing people jobs · things that cannot happen','Clues it is pretend'),
   CY('Stop, think, ask, check',[['raised-hand','stop'],['thinking-face','think'],['speech-balloon','ask'],['open-book','check']]),
   CN(['dragon','alien'],'unicorn · dragon · alien · talking teddy · flying carpet','Pretend in stories'),
   BK(['real','pretend','fact','story','imagine','clue','picture','check','grown-up','sure']))]);
 /* small top-ups for pages that came out just under 0.75 */
 mo(60,'My Sorting Rule',CN(['basket','package'],'A good sorting rule is <b>clear</b>: everyone can tell which box a thing goes in. "Is it red?" is a clear rule.','A clear rule'));
 mo(61,'What Is a Good Question?',WR('D. Write a good question about birds.',[L]));
 mo(67,'Think, Ask, Listen, Check',DR('D. Draw yourself listening to an answer.',50));
 mo(68,'Question or Telling?',CH('D. Question or telling? Circle.',[['Is it hot today?',0],['It is hot today.',1],['Do you like rice?',0]],['question','telling']));
 mo(70,'My Questions',WR('C. Which question will you ask first? Who will you ask?',[L]));
 mo(76,'Stop, Think, Ask',DR('D. Draw a stop sign to remind you to stop and think.',50));
 mo(80,'Draw Real and Pretend',WR('C. Give your pretend animal a name.',['Name: ______________________']));
});

/* D123: Grade 1 AI topics 9 to 12 (Voices and speakers; Kind and fair; Pictures and patterns; Instructions for robots).
   Old pages p81 to p120 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const HT=['hear','talk'],LQ=['loud','quiet'],KU=['kind','unkind'],FN=['fair','not fair'],CL=['clear','not clear'];

 /* ---- Topic 9: Voices and speakers ---- */
 mo(81,'Machines That Hear and Talk',
  CP('B. Can it hear you? Circle yes or no.',[['mobile-phone','a phone with a voice helper',0],['chair','a chair',1],['laptop','a laptop with a microphone',0],['teddy-bear','a soft teddy',1]],YN),
  WR('C. Write one machine at home that can talk.',[L]));
 mo(82,'Hear or Talk?',
  CN(['microphone','speaker-high-volume'],'A <b>microphone</b> takes sound <b>in</b>. A <b>speaker</b> sends sound <b>out</b>. Many phones and laptops have both.','In and out'),
  CH('B. Does it take sound in or send sound out? Circle.',[['a microphone',0],['a speaker',1],['your ears',0],['your mouth',1]],['in','out']),
  WR('C. Find a microphone or a speaker at home. Where is it?',[L]));
 mo(83,'How a Voice Helper Works',
  CN(['speech-balloon','desktop-computer'],'A voice helper turns your <b>sounds</b> into <b>words</b>. Then it looks for an <b>answer</b>. It can only answer things it has learned.','Inside a voice helper'),
  CH('B. True or false? Circle.',[['The speaker hears you.',1],['The microphone hears you.',0],['AI turns sounds into words.',0],['A voice helper knows every answer.',1]],TF),
  WR('C. Write a question you could ask a voice helper.',[L]));
 mo(84,'Speak Clearly',
  CN(['speech-balloon','turtle'],'To help a machine understand you: speak <b>slowly</b>, say <b>every word</b>, use your <b>normal voice</b> and make the room <b>quiet</b>.','Speaking tips'),
  CP('B. Is it a good place to talk to a voice helper? Circle yes or no.',[['drum','next to a loud drum',1],['house','in a quiet room',0],['fire-engine','next to a fire engine',1],['open-book','in a quiet reading corner',0]],YN),
  BK(['slowly','every','quiet']),
  F('C. Use the words in the box.',['Speak {{slowly}}.','Say {{every}} word.','Make the room {{quiet}}.'],1));
 mo(85,'Loud or Quiet?',
  CN(['speaker-high-volume','speaker-low-volume'],'<b>Volume</b> means how loud a sound is. Turn the volume <b>up</b> to make it louder and <b>down</b> to make it quieter. Very loud sounds can hurt our ears.','Volume'),
  CH('B. Up or down? Circle.',[['Dada is sleeping.',1],['You cannot hear the story.',0],['The baby cries at the noise.',1]],['turn it up','turn it down']),
  WR('C. Write one loud sound and one quiet sound you heard today.',['loud: ______________ quiet: ______________']));
 mo(86,'Volume Maths',
  WP('B. More problems.',['The volume is on 10. Sana turns it down 3. Now it is on {{7}}.','The volume is on 2. It goes up 2, then up 2 again. Now it is on {{6}}.','A speaker plays 5 songs in the morning and 4 at night. It plays {{9}} songs.']),
  CH('C. Circle the answer.',[['Volume 6, down 1. What is it now?',['5','7'],0],['Volume 4, up 4. What is it now?',['8','0'],0]]),
  DR('D. Draw a volume bar with 5 bars. Colour 3 of them.',60));
 mo(87,'Oops, Wrong Word!',
  CN(['ear','thinking-face'],'Some words sound alike: <b>cat</b> and <b>hat</b>, <b>bee</b> and <b>tea</b>. A voice helper can mix them up. If it gets it wrong, say it again slowly.','Words that sound alike'),
  CH('B. Which word could the machine mix up? Circle.',[['cat',['hat','dog'],0],['bee',['tea','cow'],0],['ball',['wall','sun'],0],['fish',['dish','tree'],0]]),
  WR('C. Write two words that sound alike.',['______________ and ______________']));
 mo(88,'Machines That Talk',
  CN(['mobile-phone','speaker-high-volume'],'Talking machines help us every day. A map app tells drivers where to turn. A lift says the floor. A reading app reads stories to us.','Talking machines help'),
  CP('B. Can it talk? Circle yes or no.',[['mobile-phone','a phone with a map app',0],['pencil','a pencil',1],['radio','a radio',0],['chair','a chair',1]],YN),
  WR('C. Which talking machine helps your family most?',[L]));
 mo(89,'Voice Manners',
  CN(['red-heart','shield'],'Use voice helpers <b>politely</b> and <b>safely</b>. Ask a grown-up first. Never tell a machine your address, phone number or password.','Kind and safe'),
  SO('B. Write each one in the right box.',['OK to say','keep private'],['Play a song.','my home address','What is a cloud?','my phone number','Tell me a joke.','my password'],[0,1,0,1,0,1]),
  WR('C. Write one polite thing to say to a voice helper.',[L]));
 mo(90,'My Talking Machine',
  CN(['light-bulb','robot'],'Ideas: a plant pot that says "water me", a talking bus stop, a reading buddy, a talking clock for Dadi.','Ideas'),
  CH('B. Check your machine. Circle yes or no.',[['It has a microphone to hear.',0],['It has a speaker to talk.',0],['It keeps private things safe.',0]],YN));
 addPages(S,'Voices and speakers',[
  pg('Voices Warm-up ★','Start here if this topic is new. Find a speaker at home together.','Know that a microphone hears and a speaker talks.',
   CN(['microphone','speaker-high-volume'],'A <b>microphone</b> hears. A <b>speaker</b> talks. Some machines have both.','Hear and talk'),
   CP('A. Hear or talk? Circle.',[['microphone','microphone',0],['speaker-high-volume','speaker',1],['ear','ear',0],['speech-balloon','speech bubble',1]],HT),
   BK(['loud','quiet','clearly']),
   F('B. Use the words in the box.',['A drum is {{loud}}.','A whisper is {{quiet}}.','Speak {{clearly}} to a machine.'],1),
   DR('C. Draw a machine that talks.',110)),
  pg('Voices Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about how voice helpers hear and answer.',
   CH('A. Spot the mistake. True or false? Circle.',[['A speaker has a real mouth.',1],['A voice helper can mishear words.',0],['Shouting helps a machine understand.',1],['A microphone takes sound in.',0],['We can tell a voice helper our password.',1]],TF),
   CH('B. Which words could a voice helper mix up? Circle.',[['',['coat and boat','coat and tree'],0],['',['sun and moon','mouse and house'],1]]),
   WR('C. Bilal asked for a train song. The speaker played rain sounds. What should he do?',[L,L]),
   WP('D. Work it out.',['The volume is on 9. It goes down 2, then down 2 again. Now it is on {{5}}.','A voice helper answers 3 questions for each of 3 children. It answers {{9}} questions.'])),
  pg('Topic Test: Voices (1)','A grown-up reads the instructions and marks the test out of 20.','Check talking machines and sounds.',
   SC(20,10,16),
   MA('1. Match. Write the letter in the box. (5 marks)',['microphone','speaker','map app','talking lift','reading app'],['hears your voice','lets a machine talk','says "turn left"','says the floor number','reads a story aloud']),
   CP('2. Loud or quiet? Circle. (5 marks)',[['drum','drum',0],['speaker-low-volume','whisper',1],['fire-engine','fire engine',0],['muted-speaker','speaker on mute',1],['cloud-with-lightning','thunder',0]],LQ),
   WR('Write the talking machine you like best. (no marks)',[L])),
  pg('Topic Test: Voices (2)','Add up your marks from both pages.','Check the steps and voice manners.',
   BK(['speak','hears','words','answers']),
   F('3. Fill in the steps. (4 marks)',['You {{speak}}.','The microphone {{hears}} you.','AI turns sounds into {{words}}.','The speaker {{answers}}.'],1),
   CH('4. Does it help the machine understand? Circle. (3 marks)',[['speak slowly',0],['shout',1],['turn off the TV',0]],['helps','does not help']),
   CH('5. Is it OK to say to a voice helper? Circle yes or no. (3 marks)',[['Tell me a story.',0],['my home address',1],['What is a rainbow?',0]],YN),
   HOW),
  pg('Word Mat: Voices and Speakers','Keep this mat on your desk. Read the words together.','Know the words for machines that hear and talk.',
   CN(['microphone','speaker-high-volume','ear'],'<b>microphone</b>: takes sound in · <b>speaker</b>: sends sound out · <b>voice helper</b>: a machine that hears and answers','Voice machines'),
   CN(['speaker-high-volume','speaker-low-volume','muted-speaker'],'<b>volume</b>: how loud · turn it <b>up</b> · turn it <b>down</b> · <b>mute</b>: no sound','Volume'),
   CY('How a voice helper works',[['speech-balloon','you speak'],['microphone','it hears'],['desktop-computer','it finds words'],['speaker-high-volume','it answers']]),
   CN(['red-heart','shield'],'speak clearly · say please and thank you · ask a grown-up · keep private things private','Voice manners'),
   BK(['microphone','speaker','voice','hear','talk','loud','quiet','volume','clearly','private']))]);

 /* ---- Topic 10: Kind and fair ---- */
 mo(91,'Kind and Fair',
  CP('B. Fair or not fair? Circle.',[['soccer-ball','everyone plays football',0],['crying-face','one child is never picked',1],['handshake','we take turns to bat',0],['birthday-cake','one child eats all the cake',1]],FN),
  WR('C. Write one way to be fair at school.',[L]));
 mo(92,'Kind or Unkind?',
  CN(['red-heart','smiling-face'],'Kind acts make others feel <b>happy</b> and <b>safe</b>. Unkind acts make others feel sad. We can be kind at home, at school and on screens.','Kind acts'),
  CH('B. Kind or unkind? Circle.',[['sharing your colours',0],['pushing in the line',1],['saying sorry',0],['breaking a friend\'s toy on purpose',1]],KU),
  WR('C. Write one kind thing you did this week.',[L]));
 mo(93,'Fair Shares',
  CN(['balance-scale','cookie'],'A <b>fair share</b> means everyone gets the <b>same</b>. To share fairly, give one each, again and again, until none are left.','Fair shares'),
  WP('B. More fair shares.',['12 grapes are shared by 2 children. Each gets {{6}}.','9 marbles are shared by 3 children. Each gets {{3}}.','4 children share 8 stickers. Each gets {{2}}.']),
  CH('C. Is it a fair share? Circle yes or no.',[['Ali has 3 sweets. Sana has 3 sweets.',0],['Ali has 5 sweets. Sana has 1 sweet.',1]],YN));
 mo(94,'A Robot That Was Not Fair',
  CN(['robot','child','older-person'],'AI learns from examples. If it learns from only <b>some</b> people, it may not work for <b>others</b>. Fair AI learns from young and old, boys and girls, and many languages.','Fair AI'),
  CH('B. Will Robo be fair? Circle yes or no.',[['Robo learns from children and grown-ups.',0],['Robo learns only from grown-ups.',1],['Robo learns Urdu and English voices.',0]],YN),
  WR('C. How can we make Robo fair?',[L]));
 mo(95,'For Everyone',
  CN(['child','older-person','ear'],'Good apps have big buttons for older people, read-aloud for children who cannot read yet, and words on screen for people who cannot hear well.','Apps for everyone'),
  CH('B. Who does it help? Circle.',[['big letters on the screen',['people who cannot see well','nobody'],0],['words on the screen in a video',['people who cannot hear well','nobody'],0],['an app in Urdu and English',['more people','fewer people'],0]]),
  WR('C. Write one way an app can help Dadi or Nana.',[L]));
 mo(96,'Kind Words',
  CN(['speech-balloon','red-heart'],'Kind words help everywhere: in class, at home and in messages. Before you send a message, ask: <b>Is it kind?</b> <b>Is it true?</b> Would I say it face to face?','Think before you send'),
  BK(['Thank you','Sorry','Well done']),
  F('B. Use the words in the box.',['{{Thank you}} for sharing.','{{Sorry}}, I bumped you.','{{Well done}} on your drawing!'],1),
  WR('C. Change it to kind words: "Your hat is ugly."',[L]));
 mo(97,'Taking Turns',
  CN(['hourglass-done','handshake'],'Taking turns is fair. A <b>timer</b> helps everyone get the same time. When your turn ends, pass it on with a smile.','Turns'),
  WP('B. Work it out.',['3 children have 5 minutes each. That is {{15}} minutes.','Sana has had 2 turns. Bilal has had 2 turns. Hina has had 1. {{Hina}} goes next.']),
  WR('C. What can you do while you wait for your turn?',[L]));
 mo(98,'Fair or Not Fair?',
  CN(['balance-scale','thinking-face'],'To check if something is fair, ask: Does <b>everyone</b> get a turn? Does everyone get a <b>chance</b>? Is anyone <b>left out</b>?','Is it fair?'),
  CP('B. Fair or not fair? Circle.',[['soccer-ball','Only boys may play football.',1],['open-book','Everyone can borrow a library book.',0],['laptop','Each child gets 10 minutes on the computer.',0],['crown','Only the tallest child can win a prize.',1]],FN),
  WR('C. Make it fair: "Only tall children may go on the slide."',[L]));
 mo(99,'What Would You Do?',
  CN(['thinking-face','red-heart'],'When you are not sure what to do, think: How would <b>I</b> feel? What would a <b>kind</b> person do? Tell a grown-up if someone is hurt or upset.','Think first'),
  CH('B. Circle the kind choice.',[['A friend drops her books.',['Help pick them up','Walk away'],0],['Your friend wins a game on the tablet.',['Say well done','Grab the tablet'],0],['Someone is left out of a game.',['Ask them to join','Leave them out'],0]]),
  WR('C. Write what you would do if a friend was sad.',[L]));
 mo(100,'My Kindness Promise',
  CN(['red-heart','star'],'Small kind acts count: hold the door, share a crayon, say "you can go first", help clean up, smile at someone new.','Kind ideas'),
  CH('B. Did you keep your promise today? Circle yes or no.',[['I took turns.',0],['I used kind words.',0]],YN));
 addPages(S,'Kind and fair',[
  pg('Kind and Fair Warm-up ★','Start here if this topic is new. Share something fairly together first.','Know what kind and fair mean.',
   CN(['handshake','red-heart'],'<b>Kind</b> means caring how others feel. <b>Fair</b> means everyone gets a turn.','Kind and fair'),
   CP('A. Kind or unkind? Circle.',[['handshake','helping',0],['crying-face','laughing at someone',1],['waving-hand','saying hello',0],['thumbs-up','saying well done',0]],KU),
   BK(['turn','share','kind']),
   F('B. Use the words in the box.',['Everyone gets a {{turn}}.','We {{share}} the toys.','Use {{kind}} words.'],1),
   DR('C. Draw yourself sharing with a friend.',110)),
  pg('Kind and Fair Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about fairness for people and for AI.',
   CH('A. Spot the mistake. True or false? Circle.',[['Fair means everyone gets a chance.',0],['AI that learns only from grown-ups is fair to children.',1],['Kind words matter on screens too.',0],['A fair share means one person gets more.',1],['A timer can help us take turns.',0]],TF),
   CH('B. Is it fair? Circle.',[['10 sweets: Ali 5, Sana 5',FN,0],['8 sweets: Ali 6, Sana 2',FN,1],['A quiz app only in English for children who read Urdu',FN,1]]),
   WR('C. A game lets only one child ever be the leader. Is that fair? How can we change it?',[L,L]),
   WP('D. Work it out.',['15 stickers are shared by 3 children. Each gets {{5}}.','4 children have a 2 minute turn each. That is {{8}} minutes.'])),
  pg('Topic Test: Kind and Fair (1)','A grown-up reads the instructions and marks the test out of 20.','Check kind acts and fair shares.',
   SC(20,10,16),
   CP('1. Kind or unkind? Circle. (5 marks)',[['handshake','helping a friend up',0],['speech-balloon','sending a mean message',1],['waving-hand','saying hello to a new child',0],['crying-face','laughing at a friend',1],['thumbs-up','sharing your snack',0]],KU),
   WP('2. Fair shares. (5 marks)',['6 apples, 2 children. Each gets {{3}}.','10 crayons, 2 children. Each gets {{5}}.','9 sweets, 3 children. Each gets {{3}}.','4 balls, 4 children. Each gets {{1}}.','12 minutes, 2 children. Each gets {{6}} minutes.'])),
  pg('Topic Test: Kind and Fair (2)','Add up your marks from both pages.','Check kind words and fair choices.',
   SO('3. Kind words or unkind words? (4 marks)',['kind','unkind'],['Thank you','Go away!','Well done!','You are silly.'],[0,1,0,1]),
   CH('4. Fair or not fair? Circle. (4 marks)',[['Every child gets a turn.',0],['A robot only helps girls.',1],['An app reads in many voices.',0],['Only one child may use the tablet.',1]],FN),
   CH('5. Circle the kind choice. (2 marks)',[['A new child sits alone.',['Ask them to play','Do not look at them'],0],['Your turn on the tablet ends.',['Pass it on','Keep it'],0]]),
   HOW),
  pg('Word Mat: Kind and Fair','Keep this mat on your desk. Read the words together.','Know the words for kind and fair.',
   CN(['red-heart','smiling-face'],'<b>kind</b>: caring how others feel · <b>unkind</b>: making others sad · <b>polite</b>: please, thank you, sorry','Kind'),
   CN(['balance-scale','handshake'],'<b>fair</b>: everyone gets a turn and a chance · <b>share</b>: everyone gets the same · <b>left out</b>: not given a chance','Fair'),
   CY('Taking turns',[['child','my turn'],['hourglass-done','timer rings'],['handshake','pass it on'],['smiling-face','your turn']]),
   CN(['robot','child','older-person'],'Fair AI learns from <b>everyone</b>: young and old, boys and girls, many languages.','Fair AI'),
   BK(['kind','fair','share','turn','timer','polite','sorry','thank you','left out','everyone']))]);

 /* ---- Topic 11: Pictures and patterns ---- */
 mo(101,'How AI Knows Pictures',
  CH('B. True or false? Circle.',[['AI looks at shapes and colours.',0],['AI learns from just one picture.',1],['Stripes are a pattern.',0]],TF),
  WR('C. Write one clue that helps you know a dog.',[L]));
 mo(102,'Spot the Clues',
  CN(['magnifying-glass-tilted-left','eye'],'A <b>clue</b> is a small part that helps us know what something is. Ears, tails, wings, stripes and spots are clues.','Clues'),
  CP('B. Circle the clue that helps most.',[['giraffe','giraffe',0],['rabbit','rabbit',1],['bird','bird',2]],['long neck','long ears','wings']),
  WR('C. Write two clues for a cow.',[L]));
 mo(103,'Which Animal?',
  CN(['magnifying-glass-tilted-left','thinking-face'],'Read <b>all</b> the clues before you choose. One clue can fit many animals. Two or three clues together tell us the answer.','Use all the clues'),
  CH('B. More riddles. Circle.',[['It has a mane and it roars.',['lion','horse'],0],['It has a shell and moves slowly.',['snail','ant'],0],['It hops and has long ears.',['rabbit','cow'],0],['It is black and white and swims in icy seas.',['penguin','parrot'],0]]),
  WR('C. Write a riddle about a cat. Use two clues.',[L,L]));
 mo(104,'What Comes Next?',
  CN(['star','crescent-moon'],'A <b>pattern</b> repeats again and again. Find the part that repeats. Then you can tell what comes next.','Repeating patterns'),
  CH('B. What comes next? Circle.',[['1, 2, 1, 2, 1, ...',['2','3'],0],['circle, square, circle, square, ...',['circle','triangle'],0],['up, down, up, down, ...',['up','left'],0]]),
  WR('C. Make your own pattern with two colours.',[L]));
 mo(105,'Shapes in Pictures',
  CN(['red-circle','yellow-square'],'A <b>circle</b> is round with no corners. A <b>triangle</b> has 3 sides and 3 corners. A <b>square</b> has 4 equal sides and 4 corners.','Shapes'),
  BK(['3','4','0']),
  F('B. How many corners? Use the numbers in the box.',['A triangle has {{3}} corners.','A square has {{4}} corners.','A circle has {{0}} corners.'],1),
  WR('C. Write one round thing in your kitchen.',[L]));
 mo(106,'Teach the Computer',
  CN(['framed-picture','robot'],'To teach a computer well, show it <b>many</b> pictures that are <b>different</b>: big and small, many colours, near and far. Then it can spot new ones.','Teaching tip'),
  CH('B. Which helps the computer learn better? Circle.',[['',['10 photos of one red apple','photos of red, green and yellow apples'],1],['',['cats sleeping, running and eating','one cat sleeping'],0]]),
  WR('C. What photos would you show to teach a computer about dogs?',[L,L]));
 mo(107,'Picture Maths',
  WP('B. More picture maths.',['A photo has 4 birds. 2 fly away. {{2}} are left.','The app found 5 red cars and 5 blue cars. That is {{10}} cars.','Each photo shows 3 ducks. 2 photos show {{6}} ducks.']),
  CH('C. Circle the answer.',[['3 cat photos and 3 dog photos',['6','9'],0],['8 photos. 2 are blurry. How many are clear?',['6','10'],0]]),
  DR('D. Draw 2 photos with 2 stars in each. How many stars? ______',60));
 mo(108,'Animal Patterns',
  CN(['leopard','tiger'],'Patterns help animals <b>hide</b>. Stripes and spots make it hard to see a tiger in tall grass or a leopard in a tree. AI can learn these patterns too.','Patterns help animals'),
  CP('B. Stripes or spots? Circle.',[['tiger','tiger',0],['leopard','leopard',1],['lady-beetle','ladybird',1]],['stripes','spots']),
  WR('C. Write about a pattern you can see on your clothes.',[L]));
 mo(109,'Wings or No Wings?',
  CN(['bird','butterfly'],'<b>Wings</b> are a clue. Birds, butterflies and bees have wings. Some things with wings are not animals, like an aeroplane.','Wings are a clue'),
  CP('B. Wings or no wings? Circle.',[['honeybee','bee',0],['dog','dog',1],['parrot','parrot',0],['snail','snail',1]],['wings','no wings']),
  SO('C. Sort by legs.',['2 legs','4 legs'],['hen','goat','duck','horse'],[0,1,0,1]));
 mo(110,'My Picture Pattern',
  CN(['light-bulb','framed-picture'],'Ideas: sun, moon, sun, moon · apple, apple, banana · big ball, small ball · red, blue, green.','Pattern ideas'),
  CH('B. Check your pattern. Circle yes or no.',[['My pattern repeats.',0],['Someone guessed what comes next.',0]],YN),
  WR('C. Write your pattern in words.',[L,L]));
 addPages(S,'Pictures and patterns',[
  pg('Patterns Warm-up ★','Start here if this topic is new. Make a pattern with spoons and forks first.','Know shapes and simple patterns.',
   CN(['sun','cloud'],'A <b>pattern</b> repeats: sun, cloud, sun, cloud. AI looks for patterns in pictures.','Patterns'),
   CP('A. Which shape is it? Circle.',[['soccer-ball','ball',0],['yellow-square','tile',1],['coin','coin',0],['window','window',1]],['circle','square']),
   BK(['sun','star','big']),
   F('B. What comes next? Use the words in the box.',['sun, cloud, sun, cloud, {{sun}}','star, moon, star, moon, {{star}}','big, small, big, small, {{big}}'],1),
   DR('C. Draw a cat. Show its whiskers.',110)),
  pg('Patterns Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about clues and patterns.',
   CH('A. Spot the mistake. True or false? Circle.',[['AI needs many different pictures to learn.',0],['A zebra has spots.',1],['A pattern repeats.',0],['AI that saw only yellow mangoes knows green ones.',1],['A triangle has 3 corners.',0]],TF),
   CH('B. What comes next? Circle.',[['1, 2, 3, 1, 2, 3, 1, ...',['2','3'],0],['red, red, blue, red, red, ...',['blue','red'],0]]),
   WR('C. Robo calls a zebra a horse. What clue should Robo learn?',[L,L]),
   WP('D. Work it out.',['Each ladybird has 7 dots. 2 ladybirds have {{14}} dots.','A pattern goes star, moon. 3 stars and 3 moons make {{6}} pictures.'])),
  pg('Topic Test: Pictures and Patterns (1)','A grown-up reads the instructions and marks the test out of 20.','Check clues and animal patterns.',
   SC(20,10,16),
   MA('1. Match the animal to its pattern. (5 marks)',['zebra','leopard','tiger','ladybird','giraffe'],['black and white stripes','dark spots','orange with black stripes','red with black dots','brown patches']),
   CH('2. Read the clue. Circle the animal. (5 marks)',[['It has a long trunk.',['elephant','lion'],0],['It has fins and swims.',['fish','cat'],0],['It has a hard shell.',['turtle','dog'],0],['It has whiskers and says meow.',['cat','cow'],0],['It has feathers and a beak.',['parrot','goat'],0]]),
   WR('Write your favourite animal pattern. (no marks)',[L])),
  pg('Topic Test: Pictures and Patterns (2)','Add up your marks from both pages.','Check patterns, shapes and how AI learns.',
   BK(['circle','star','banana','green']),
   F('3. What comes next? (4 marks)',['circle, square, circle, square, {{circle}}','star, moon, star, moon, {{star}}','apple, banana, apple, banana, apple, {{banana}}','red, green, red, green, red, {{green}}'],1),
   SO('4. Wings or no wings? (4 marks)',['wings','no wings'],['bee','cow','bird','fish'],[0,1,0,1]),
   CH('5. True or false? Circle. (2 marks)',[['AI finds patterns in pictures.',0],['One photo is enough for AI to learn.',1]],TF),
   HOW),
  pg('Word Mat: Pictures and Patterns','Keep this mat on your desk. Read the words together.','Know the words for pictures and patterns.',
   CN(['framed-picture','eye'],'<b>pattern</b>: something that repeats · <b>clue</b>: a small part that helps us know · <b>shape</b>: circle, triangle, square','Pictures and patterns'),
   CN(['tiger','leopard','lady-beetle','giraffe'],'zebra: stripes · tiger: stripes · leopard: spots · ladybird: dots · giraffe: patches','Animal patterns'),
   CY('How AI learns pictures',[['framed-picture','see many pictures'],['magnifying-glass-tilted-left','find clues'],['robot','make a guess'],['check-mark-button','check']]),
   CN(['soccer-ball','pizza','window'],'circle: no corners · triangle: 3 corners · square: 4 corners','Shapes'),
   BK(['pattern','clue','shape','circle','triangle','square','stripes','spots','repeat','picture']))]);

 /* ---- Topic 12: Instructions for robots ---- */
 mo(111,'Robots Need Instructions',
  CH('B. True or false? Circle.',[['A robot can guess what we want.',1],['Steps must be in order.',0],['A wrong step gives a wrong result.',0]],TF),
  WR('C. Write one instruction you could give a robot.',[L]));
 mo(112,'Arrow Words',
  CN(['up-arrow','right-arrow'],'Arrows are short <b>instructions</b>. Each arrow means <b>one step</b> that way. Two arrows the same way mean two steps.','Arrows are instructions'),
  CH('B. Which way? Circle.',[['to go to the top',['up','down'],0],['to go to the left side',['left','right'],0],['to go to the bottom',['up','down'],1]]),
  WP('C. Count the steps.',['right, right, down: {{3}} steps','up, up, up, left: {{4}} steps']));
 mo(113,'Help Robo Get There',
  WR('Write the steps from Start to the battery.',['______________________________']));
 mo(114,'Steps in Order',
  CN(['memo','check-mark-button'],'<b>Order</b> matters. If the robot puts the toy in before it opens the box, it will not work. Use <b>first</b>, <b>next</b>, <b>then</b>, <b>last</b>.','Order matters'),
  BK(['First','Next','Then','Last']),
  F('B. Brushing teeth. Use the words in the box.',['{{First}}, wet the brush.','{{Next}}, put on toothpaste.','{{Then}}, brush your teeth.','{{Last}}, rinse your mouth.'],1),
  WR('C. Write the steps for washing your hands.',['1. ______________ 2. ______________ 3. ______________']));
 mo(115,'Clear or Not Clear?',
  CN(['thinking-face','check-mark-button'],'A <b>clear</b> instruction says <b>what</b> to do and <b>how much</b>: "Move forward 2 steps." "Go somewhere" is not clear.','Clear instructions'),
  BK(['3','left','red']),
  F('B. Make it clear. Use the words in the box.',['Move forward {{3}} steps.','Turn {{left}}.','Pick up the {{red}} cup.'],1),
  WR('C. Make it clear: "Go over there."',[L]));
 mo(116,'Silly Robot',
  CN(['robot','bread'],'A robot does not fill gaps. Every small step must be written: open, pick up, put down, close.','No missing steps'),
  CH('B. Which step is missing? Circle.',[['Put on shoes. ___ Walk outside.',['Open the door','Eat lunch'],0],['Get a cup. ___ Drink the milk.',['Pour the milk','Sing a song'],0]]),
  WR('C. Write the missing step: "Get paper. ______. Show your drawing."',[L]),
  DR('D. Draw the robot doing the missing step.',50));
 mo(117,'Robot Maths',
  WP('B. More robot maths.',['Robo moves 4 steps up and 4 steps down. It moves {{8}} steps.','Robo has 10 blocks. It stacks 6. {{4}} are left.','Repeat 2 steps 3 times. That is {{6}} steps.']),
  CH('C. Circle the answer.',[['2 steps, then 5 steps',['7','3'],0],['9 steps forward, then 3 back. How far from the start?',['6','12'],0]]),
  DR('D. Draw Robo moving 3 steps right on a line.',60));
 mo(118,'Instruction Words',
  CN(['memo','robot'],'<b>forward</b>: go ahead · <b>back</b>: go behind · <b>turn</b>: face a new way · <b>stop</b>: stand still · <b>repeat</b>: do it again','Robot words'),
  CH('B. Which word? Circle.',[['to do it again',['repeat','stop'],0],['to stand still',['forward','stop'],1],['to go ahead',['forward','back'],0]]),
  WR('C. Write an instruction with the word "repeat".',[L]));
 mo(119,'Be the Robot',
  CY('B. One game round',[['child','give a step'],['robot','robot moves'],['eyes','check'],['thinking-face','fix if wrong']]),
  WR('C. Write the steps you gave your robot.',[L,L]));
 mo(120,'My Robot Steps',
  CN(['light-bulb','robot'],'Ideas: from your bed to the door · from the gate to the class · a robot that brings a book · a robot that waters a plant.','Path ideas'),
  CH('B. Check your steps. Circle yes or no.',[['Each step is clear.',0],['The steps are in order.',0],['No step is missing.',0]],YN),
  WR('C. Which step was the hardest to write?',[L]));
 addPages(S,'Instructions for robots',[
  pg('Instructions Warm-up ★','Start here if this topic is new. Play "Be the robot" first.','Know that a robot follows steps.',
   CN(['robot','memo'],'A robot follows <b>instructions</b>, one <b>step</b> at a time.','Instructions'),
   BK(['up','down','left','right']),
   FP('A. Look at the arrow. Write where it points.',[['up-arrow','{{up}}'],['down-arrow','{{down}}'],['left-arrow','{{left}}'],['right-arrow','{{right}}']],2),
   CH('B. Is it a clear step? Circle yes or no.',[['Move 2 steps forward.',0],['Do stuff.',1],['Turn right.',0]],YN),
   DR('C. Draw a robot and an arrow to show where it goes.',90)),
  pg('Instructions Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and fix mistakes in robot steps.',
   CH('A. Spot the mistake. True or false? Circle.',[['A robot can guess a missing step.',1],['Steps must be in the right order.',0],['"Turn left" is a clear step.',0],['"Be clever" is a clear step.',1],['We fix the steps when the robot goes wrong.',0]],TF),
   CH('B. Find the bug. Which step is wrong? Circle.',[['The door is 2 steps ahead. Steps: forward, forward, back.',['the first step','the last step'],1],['Make tea: boil water, drink the tea, pour the water.',['drink the tea is too early','boil water is wrong'],0]]),
   WR('C. Robo walked into the wall. How would you fix the steps?',[L,L]),
   WP('D. Work it out.',['Repeat "forward 2" 4 times. Robo moves {{8}} steps.','Robo needs 10 steps. It has done 7. It needs {{3}} more.'])),
  pg('Topic Test: Instructions (1)','A grown-up reads the instructions and marks the test out of 20.','Check arrows and robot words.',
   SC(20,10,16),
   CH('1. Which way does it point? Circle. (4 marks)',[['↑',['up','down'],0],['→',['left','right'],1],['↓',['up','down'],1],['←',['left','right'],0]]),
   MA('2. Match the word to what the robot does. (5 marks)',['forward','stop','turn','repeat','pick up'],['goes ahead','stands still','faces a new way','does it again','lifts something']),
   CH('3. Clear or not clear? Circle. (3 marks)',[['Move forward 2 steps.',0],['Go somewhere.',1],['Pick up the blue ball.',0]],CL)),
  pg('Topic Test: Instructions (2)','Add up your marks from both pages.','Check order and how robots follow steps.',
   BK(['First','Next','Then','Last']),
   F('4. Put the steps in order. (4 marks)',['{{First}}, open the box.','{{Next}}, pick up the toy.','{{Then}}, put the toy in.','{{Last}}, close the box.'],1),
   CH('5. True or false? Circle. (4 marks)',[['A robot follows steps exactly.',0],['A robot fills in missing steps.',1],['Order does not matter.',1],['If a step is wrong, we fix it.',0]],TF),
   WR('Write one instruction for a robot in your home. (no marks)',[L]),
   DR('Draw your robot. (no marks)',45),
   HOW),
  pg('Word Mat: Instructions for Robots','Keep this mat on your desk. Read the words together.','Know the words for robot instructions.',
   CN(['robot','memo'],'<b>instruction</b>: tells a robot what to do · <b>step</b>: one small part · <b>order</b>: which step comes first','Instructions'),
   CN(['up-arrow','down-arrow','left-arrow','right-arrow'],'up · down · left · right · forward · back · turn · stop · repeat','Robot words'),
   CY('Plan, test, fix',[['memo','write steps'],['robot','robot tries'],['eyes','watch'],['hammer','fix']]),
   CN(['check-mark-button','thinking-face'],'Good steps are <b>clear</b>, in <b>order</b>, with <b>no missing</b> steps.','Good steps'),
   BK(['instruction','step','order','first','next','last','forward','turn','stop','repeat']))]);
 mo(194,'Topic Test: Good Questions (2)',WR('Write one question you will ask at home today. (no marks)',[L]),CH('Is it a question? Circle yes or no. (no marks)',[['Can birds sing?',0],['Birds can sing.',1]],YN));
});

/* D124: Grade 1 AI topics 13 to 15 (Learning from mistakes; AI and animals; My AI rules).
   Old pages p121 to p150 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g1-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const RW=['right','wrong'],HU=['helpful','not helpful'],KN=['kind','not kind'],PS=['keep private','OK to share'],LS=['land','water'];

 /* ---- Topic 13: Learning from mistakes ---- */
 mo(121,'Mistakes Help Us Learn',
  CH('B. True or false? Circle.',[['Only AI makes mistakes.',1],['A mistake can help us learn.',0],['AI gets better after many tries.',0]],TF),
  WR('C. Write one thing you got better at by trying again.',[L]));
 mo(122,'Right or Wrong?',
  CN(['robot','check-mark-button','cross-mark'],'Robo looks at a picture and makes a <b>guess</b>. We tell Robo if it is <b>right</b> or <b>wrong</b>. This is how Robo learns.','Robo guesses'),
  CP('B. More guesses. Circle right or wrong.',[['elephant','Robo says: elephant',0],['carrot','Robo says: banana',1],['rabbit','Robo says: rabbit',0],['owl','Robo says: duck',1]],RW),
  WR('C. Robo said "cat" for a picture of a dog. What should you tell Robo?',[L]));
 mo(123,"Fix Robo's Guess",
  CN(['magnifying-glass-tilted-left','robot'],'When Robo is wrong, we do not get cross. We show the <b>right</b> answer and point to a <b>clue</b>, like the long trunk of an elephant.','Show a clue'),
  CH('B. Which clue helps Robo? Circle.',[['a dog',['it barks','it is red'],0],['a duck',['it quacks','it has wheels'],0],['the moon',['it shines at night','it barks'],0]]),
  WR('C. Draw a picture in your mind. Write a clue for a cow.',[L]));
 mo(124,'Try, Check, Fix',
  CN(['writing-hand','magnifying-glass-tilted-left','hammer'],'When we do a sum, a drawing or a puzzle, we <b>try</b> it, then we <b>check</b> it. If there is a mistake, we <b>fix</b> it and <b>try again</b>.','Try, check, fix'),
  CH('B. Which step is it? Circle.',[['Sana looks at her sum again.',['try','check'],1],['Bilal rubs out the wrong letter and writes it again.',['fix','try'],0],['Hina does the puzzle for the first time.',['try','fix'],0]]),
  WR('C. Check these sums. Fix the wrong one.',['2 + 2 = 4 &nbsp; 3 + 1 = 5 &nbsp; 5 + 0 = 5','The wrong one is ______. The right answer is ______.']),
  DR('D. Draw yourself fixing a mistake.',60));
 mo(125,'Good Ways to Feel',
  CN(['relieved-face','smiling-face'],'It is OK to feel cross or sad after a mistake. Take a deep <b>breath</b>, say "<b>I can try again</b>", and ask for <b>help</b> if you need it.','When I make a mistake'),
  CP('B. Helpful or not helpful? Circle.',[['relieved-face','take a deep breath',0],['pouting-face','throw your pencil',1],['raised-hand','ask for help',0],['crying-face','give up and cry all day',1]],HU),
  WR('C. Write what you can say to a friend who makes a mistake.',[L]),
  DR('D. Draw a happy face after trying again.',50));
 mo(126,'Robo Learns',
  CN(['robot','repeat-button','chart-increasing'],'AI does not learn in one go. It sees <b>many</b> examples. Each time someone tells it right or wrong, it gets a little <b>better</b>.','Little by little'),
  CY('B. How Robo learns',[['robot','Robo guesses'],['speech-balloon','we say right or wrong'],['eyes','Robo looks again'],['check-mark-button','Robo gets better']]),
  WR('C. What clue could help Robo tell a cow from a horse?',[L]));
 mo(127,'Mistake Maths',
  CN(['abacus','check-mark-button'],'In maths we can <b>check</b> an answer. To check 7 take away 3 is 4, add it back: 4 add 3 is 7. It is right!','Check your sums'),
  WP('B. More problems.',['Robo got 6 right and 2 wrong. It guessed {{8}} pictures.']),
  CH('C. Is the answer right or wrong? Circle.',[['5 + 3 = 8',0],['9 - 4 = 6',1]],RW));
 mo(128,'Helpful Words',
  CN(['speech-balloon','red-heart'],'Helpful words make us <b>brave</b> to try again. Say them to yourself and to your friends: "<b>Not yet!</b>" "<b>Let\'s fix it.</b>" "<b>Good try!</b>"','Helpful words'),
  BK(['yet','try','fix']),
  F('B. Use the words in the box.',['I cannot do it {{yet}}.','Good {{try}}!','Let\'s {{fix}} it together.'],1),
  WR('C. Change it to helpful words: "I am bad at reading."',[L]),
  DR('D. Draw a friend saying helpful words.',50));
 mo(129,'Checking Matters',
  CH('B. Where can we check an answer? Circle yes or no.',[['in a book',0],['ask a teacher',0],['ask a stranger online',1],['ask Ammi or Abbu',0]],YN),
  WR('C. A speaker says a cat has six legs. What do you do?',[L]));
 mo(130,'My Mistake Story',
  CN(['light-bulb','writing-hand'],'Ideas: a fallen tower, a wrong spelling, a sum, a spilt glass of milk, a missed ball, a lost game.','Story ideas'),
  CH('B. Check your story. Circle yes or no.',[['I said what the mistake was.',0],['I said how I fixed it.',0],['I said what I learned.',0]],YN));
 addPages(S,'Learning from mistakes',[
  pg('Mistakes Warm-up ★','Start here if this topic is new. Talk about a mistake you made and fixed.','Know that we try, check and fix.',
   CN(['writing-hand','magnifying-glass-tilted-left','hammer'],'<b>Try</b> it. <b>Check</b> it. <b>Fix</b> it.','Three steps'),
   CP('A. Is Robo right or wrong? Circle.',[['cat','Robo says: cat',0],['fish','Robo says: bird',1],['bus','Robo says: bus',0],['tomato','Robo says: banana',1]],RW),
   BK(['try','fix','learn']),
   F('B. Use the words in the box.',['Mistakes help us {{learn}}.','I can {{try}} again.','Let\'s {{fix}} it.'],1),
   DR('C. Draw something you tried again.',100)),
  pg('Mistakes Challenge ★★★','Read each question on your own first. A grown-up can help.','Think about how people and AI learn from mistakes.',
   CH('A. Spot the mistake. True or false? Circle.',[['AI never makes mistakes.',1],['We can check an answer in a book.',0],['Giving up helps us learn.',1],['AI learns from many examples.',0],['A mistake means you are bad at it.',1]],TF),
   CH('B. Robo called every brown animal a "dog". Which picture would help Robo most? Circle.',[['',['a brown horse labelled "horse"','another brown dog'],0],['',['a grey cat labelled "cat"','a brown bear labelled "bear"'],1]]),
   WR('C. Robo said a red ball is an apple. Give Robo a clue to fix it.',[L]),
   WP('D. Work it out.',['Robo guessed 10 pictures. 3 were wrong. {{7}} were right.','On Monday Robo got 4 right. Each day after it got 2 more. On Wednesday it got {{8}} right.'])),
  pg('Topic Test: Mistakes (1)','A grown-up reads the instructions and marks the test out of 20.','Check right and wrong guesses.',
   SC(20,10,16),
   CP('1. Is Robo right or wrong? Circle. (5 marks)',[['dog','Robo says: dog',0],['red-apple','Robo says: ball',1],['duck','Robo says: duck',0],['frog','Robo says: fish',1],['elephant','Robo says: elephant',0]],RW),
   BK(['dog','apple','frog']),
   F('2. Fix the wrong guesses. Use the words in the box. (3 marks)',['Not a cat. It is a {{dog}}.','Not a ball. It is an {{apple}}.','Not a fish. It is a {{frog}}.'],1),
   CH('3. True or false? Circle. (2 marks)',[['Everyone makes mistakes.',0],['Robo is always right.',1]],TF)),
  pg('Topic Test: Mistakes (2)','Add up your marks from both pages.','Check the steps and helpful words.',
   BK(['Try','Check','Fix','again']),
   F('4. Fill in the steps. (4 marks)',['{{Try}} it.','{{Check}} it.','{{Fix}} the mistake.','Try {{again}}.'],1),
   CH('5. Helpful or not helpful? Circle. (4 marks)',[['I give up.',1],['Let\'s fix it.',0],['Good try!',0],['You are silly.',1]],HU),
   WP('6. Solve. (2 marks)',['Robo got 5 right and 3 wrong. It guessed {{8}} pictures.','Sana tried 6 times. The last try worked. {{5}} tries did not work.']),
   HOW),
  pg('Word Mat: Learning from Mistakes','Keep this mat on your desk. Read the words together.','Know the words for learning from mistakes.',
   CN(['cross-mark','check-mark-button'],'<b>mistake</b>: something that went wrong · <b>right</b>: correct · <b>wrong</b>: not correct · <b>guess</b>: an answer when you are not sure','Words'),
   CY('Try, check, fix',[['writing-hand','try'],['magnifying-glass-tilted-left','check'],['hammer','fix'],['repeat-button','try again']]),
   CN(['robot','chart-increasing'],'AI <b>guesses</b>. People say right or wrong. After many tries, AI gets <b>better</b>.','How AI learns'),
   CN(['speech-balloon','red-heart'],'"Not yet!" · "Good try!" · "Let\'s fix it." · "Mistakes help me learn."','Helpful words'),
   BK(['mistake','right','wrong','guess','try','check','fix','again','learn','better']))]);

 /* ---- Topic 14: AI and animals ---- */
 mo(131,'AI Helps Animals',
  CH('B. True or false? Circle.',[['A forest camera can take photos at night.',0],['AI can say which animal is in a photo.',0],['AI feeds the animals.',1]],TF),
  WR('C. Write one animal you would like AI to help.',[L]));
 mo(132,'Name the Animal',
  CN(['camera','robot'],'An AI that names animals has seen <b>thousands</b> of photos. It looks for clues: <b>spots</b>, <b>stripes</b>, <b>trunks</b>, <b>wings</b> and <b>shells</b>.','Clues in photos'),
  CH('B. Which clue helps? Circle.',[['elephant',['a long trunk','a shell'],0],['turtle',['a hard shell','stripes'],0],['leopard',['spots','feathers'],0],['owl',['big eyes and feathers','a trunk'],0]]),
  WR('C. Write a clue for a giraffe.',[L]));
 mo(133,'Where Does It Live?',
  CN(['mountain','water-wave'],'Animals live in different places. Snow leopards and markhor goats live high in the <b>mountains</b> of Pakistan. Whales, turtles and dolphins live in the <b>sea</b>.','Homes'),
  CP('B. Land or water? Circle.',[['camel','camel',0],['dolphin','dolphin',1],['crab','crab',1],['deer','deer',0]],LS),
  WR('C. Write one animal that lives near your home.',[L]));
 mo(134,'How the Camera Helps',
  CN(['camera-with-flash','crescent-moon'],'A forest camera does not need a person. It waits on a tree all day and all night. When something <b>moves</b>, it goes <b>click</b>. Many animals only come out at <b>night</b>.','A camera on a tree'),
  CH('B. Circle the answer.',[['When does the camera take a photo?',['when something moves','every Friday'],0],['Who looks at the photos first?',['AI','the animal'],0],['Why count animals?',['to keep them safe','to scare them'],0]]),
  WR('C. Where would you put a camera to see birds?',[L]));
 mo(135,'Listening to Birds',
  CN(['bird','musical-notes','mobile-phone'],'A crow says <b>caw</b>. An owl says <b>hoo</b>. A rooster says <b>cock-a-doodle-doo</b>. A bird app learns songs like these and tells us which bird is singing.','Bird sounds'),
  CH('B. Which bird makes the sound? Circle.',[['cock-a-doodle-doo',['rooster','owl'],0],['hoo hoo',['crow','owl'],1],['quack',['duck','parrot'],0]]),
  WR('C. Listen outside. Write a bird sound you hear.',[L]));
 mo(136,'Smart Collars',
  CN(['cow','farmer','mobile-phone'],'A smart collar on a cow counts its <b>steps</b> and how much it <b>eats</b>. If the cow is not well, the farmer\'s phone gets a message. Then the farmer calls the <b>vet</b>.','Smart collars'),
  CH('B. True or false? Circle.',[['A smart collar can count steps.',0],['The collar makes the cow better.',1],['The farmer calls the vet.',0]],TF),
  WR('C. Which animal would you give a smart collar? Why?',[L]));
 mo(137,'Animal Maths',
  CN(['paw-prints','abacus'],'People count animals to see if there are <b>more</b> or <b>fewer</b> than last year. If there are fewer, they work hard to keep them safe.','Counting animals'),
  WP('B. More problems.',['Last year there were 5 turtles. This year there are 8. There are {{3}} more.','The camera saw 2 owls each night for 3 nights. It saw {{6}} owls.']),
  CH('C. More or fewer? Circle.',[['Last year 6 deer, this year 9 deer',['more','fewer'],0],['Last year 7 birds, this year 4 birds',['more','fewer'],1]]));
 mo(138,'Kind to Animals',
  CN(['dog','red-heart','potable-water'],'Animals feel pain and fear like us. Be <b>gentle</b> with pets, give them <b>water</b> and <b>food</b>, and watch wild animals from <b>far away</b>.','Be kind'),
  CP('B. Kind or not kind? Circle.',[['potable-water','put water out for birds',0],['rock','throw a stone at a cat',1],['bone','give a dog its food',0]],KN),
  WR('C. Write one kind thing you can do for an animal this week.',[L]));
 mo(139,'People Still Care',
  CH('B. Who does it? Circle.',[['gives medicine to a sick dog',['a vet','a camera'],0],['takes photos at night',['a camera','a pet cat'],0],['plays with the pet and loves it',['the family','a smart collar'],0]]),
  WR('C. Write one way you care for an animal.',[L,L]));
 mo(140,'My Animal Helper',
  CN(['light-bulb','robot'],'Ideas: a water bowl that fills itself, a camera for a bird nest, a collar that finds a lost cat, a robot that cleans the fish tank.','Ideas'),
  CH('B. Check your helper. Circle yes or no.',[['It is kind to the animal.',0],['A person still cares for the animal.',0],['I gave it a name.',0]],YN),
  WR('C. Who would use your helper?',[L]));
 addPages(S,'AI and animals',[
  pg('Animals Warm-up ★','Start here if this topic is new. Look at birds or pets together.','Name animals and know AI can help them.',
   CN(['camera','leopard'],'A camera takes a <b>photo</b>. AI says <b>which</b> animal it is.','AI helps animals'),
   BK(['cat','cow','owl','fish']),
   FP('A. Name the animal, like an AI would.',[['cat','a {{cat}}'],['cow','a {{cow}}'],['owl','an {{owl}}'],['fish','a {{fish}}']],2),
   CP('B. Kind or not kind? Circle.',[['potable-water','give water',0],['rock','throw stones',1]],KN),
   DR('C. Draw your favourite animal.',90)),
  pg('Animals Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about how AI helps animals.',
   CH('A. Spot the mistake. True or false? Circle.',[['A forest camera needs a person to press it.',1],['A bird app can be wrong.',0],['AI looks after sick animals by itself.',1],['Counting animals helps keep them safe.',0],['Whales live in the mountains.',1]],TF),
   CH('B. Circle the answer.',[['The app heard "hoo hoo" at night. Which bird?',['an owl','a duck'],0],['A camera saw a big cat with stripes. Which animal?',['a tiger','a leopard'],0]]),
   WR('C. The camera saw no animals for a week. Write one reason why.',[L,L]),
   WP('D. Work it out.',['A camera saw 3 deer on Monday, 4 on Tuesday and 3 on Wednesday. It saw {{10}} deer.','There were 10 fish. 4 swam away. Then 2 came back. Now there are {{8}} fish.'])),
  pg('Topic Test: Animals (1)','A grown-up reads the instructions and marks the test out of 20.','Check animal names and homes.',
   SC(20,10,16),
   BK(['elephant','turtle','owl','leopard','bee']),
   FP('1. Name the animal. (5 marks)',[['elephant','an {{elephant}}'],['turtle','a {{turtle}}'],['owl','an {{owl}}'],['leopard','a {{leopard}}'],['honeybee','a {{bee}}']],3),
   CP('2. Land or water? Circle. (5 marks)',[['whale','whale',1],['goat','goat',0],['octopus','octopus',1],['camel','camel',0],['dolphin','dolphin',1]],LS)),
  pg('Topic Test: Animals (2)','Add up your marks from both pages.','Check animal helpers and kindness.',
   MA('3. Match. Write the letter in the box. (4 marks)',['forest camera','bird song app','smart cow collar','vet'],['takes photos at night','names a singing bird','tells the farmer a cow is unwell','makes sick animals better']),
   CH('4. Kind or not kind? Circle. (4 marks)',[['pull a cat\'s tail',1],['put out grain for birds',0],['watch wild animals from far away',0],['shout to scare a dog',1]],KN),
   WP('5. Solve. (2 marks)',['The camera saw 5 foxes and 2 deer. It saw {{7}} animals.','9 birds sat on a wall. 3 flew away. {{6}} birds are left.']),
   HOW),
  pg('Word Mat: AI and Animals','Keep this mat on your desk. Read the words together.','Know the words for AI and animals.',
   CN(['camera','mobile-phone','cow'],'<b>forest camera</b>: takes photos of animals · <b>bird app</b>: names birds by their song · <b>smart collar</b>: tells a farmer if a cow is unwell','Animal helpers'),
   CY('How the camera helps',[['leopard','animal walks'],['camera','click'],['robot','AI names it'],['clipboard','people count']]),
   CN(['mountain','water-wave'],'<b>mountains</b>: snow leopard, markhor goat, eagle · <b>sea</b>: whale, turtle, dolphin, octopus','Where animals live'),
   CN(['health-worker','red-heart'],'A <b>vet</b> makes sick animals better. Be <b>gentle</b> and <b>kind</b>.','People still care'),
   BK(['animal','camera','photo','count','safe','vet','kind','wild','pet','collar']))]);

 /* ---- Topic 15: My AI rules ---- */
 mo(141,'Rules Keep Us Safe',
  CH('B. True or false? Circle.',[['We ask a grown-up first.',0],['We tell apps where we live.',1],['We take breaks from screens.',0]],TF),
  WR('C. Write one rule your family has for screens.',[L]));
 mo(142,'Rule Pictures',
  CN(['stop-sign','check-mark-button'],'Pictures can show rules quickly. A <b>stop sign</b> means stop. A <b>lock</b> means keep it private. A <b>heart</b> means be kind.','Picture rules'),
  CP('B. Is it a good rule? Circle yes or no.',[['raised-hand','Ask before you use an app.',0],['unlocked','Tell everyone your password.',1],['hourglass-done','Stop when the timer rings.',0]],YN),
  DR('C. Draw a picture for the rule "Take a break".',60));
 mo(143,'Follow the Rule?',
  CN(['raised-hand','woman'],'If you are not sure, <b>stop</b> and <b>ask</b> a grown-up. It is always OK to ask.','Not sure? Ask!'),
  CH('B. What should you do? Circle.',[['A game asks for your address.',['ask a grown-up','type it in'],0],['An app shows something scary.',['tell a grown-up','keep watching'],0],['The timer rings.',['stop','play more'],0]]),
  WR('C. Write who you can ask at home.',[L]));
 mo(144,'What I Do',
  CN(['mobile-phone','woman','check-mark-button'],'Using an app <b>together</b> with a grown-up is safer and more fun. You can talk about what you see.','Together is better'),
  CH('B. Which step comes first? Circle.',[['',['Ask a grown-up','Use the app'],0],['',['Check the answer','Stop when time is up'],0]]),
  WR('C. Write an app you use with a grown-up.',[L]),
  DR('D. Draw you and a grown-up using an app together.',35));
 mo(145,'Private or OK to Share?',
  CN(['locked','key'],'<b>Private</b> things are only for you and your family: your <b>address</b>, <b>phone number</b>, <b>password</b> and <b>school name</b>. Do not tell them to apps or strangers.','Private'),
  CP('B. Keep private or OK to share? Circle.',[['house','my address',0],['red-heart','my favourite colour',1],['key','my password',0],['cat','my favourite animal',1]],PS),
  WR('C. Write one thing about you that is OK to share.',[L]));
 mo(146,'Robo Gets It Wrong',
  CN(['robot','open-book'],'Speakers and apps can make mistakes. If an answer seems <b>strange</b>, check it in a <b>book</b> or ask a <b>grown-up</b>.','Check it'),
  CH('B. Right or wrong? Circle.',[['The speaker says a cow says "moo".',0],['The speaker says fish can fly.',1],['The speaker says the sun is cold.',1]],RW),
  WR('C. Where can Bilal check an answer?',[L]));
 mo(147,'Rule Maths',
  CN(['hourglass-done','stopwatch'],'A <b>timer</b> helps us stop on time. When it rings, we take a break: run, read, draw or help at home.','Screen time'),
  WP('B. More problems.',['Hina has 30 minutes. She uses 20. {{10}} minutes are left.','Ali takes a break every 10 minutes. In 30 minutes he takes {{3}} breaks.']),
  CH('C. Circle the answer.',[['10 minutes and 10 minutes',['20','10'],0]]));
 mo(148,'Good Words for Machines',
  CN(['speech-balloon','red-heart'],'Good manners are for everyone. Say <b>please</b> and <b>thank you</b> to people and to machines. It helps us practise being kind.','Good manners'),
  BK(['please','Thank you','sorry']),
  F('B. Use the words in the box.',['Play a song, {{please}}.','{{Thank you}} for the story.','I am {{sorry}}, I did not hear you.'],1),
  CP('C. Kind or not kind? Circle.',[['smiling-face','Thank you, speaker.',0],['pouting-face','Stupid machine!',1],['speech-balloon','Tell me a story, please.',0]],KN));
 mo(149,'Rule Words',
  CN(['memo','check-mark-button'],'<b>rule</b>: what we agree to do · <b>safe</b>: not in danger · <b>private</b>: only for me and my family · <b>break</b>: time away from the screen','Rule words'),
  BK(['rule','safe','break']),
  F('B. Use the words in the box.',['A {{rule}} tells us what to do.','Rules keep us {{safe}}.','I take a {{break}} from the screen.'],1),
  WR('C. Write a rule for your class.',[L]));
 mo(150,'My AI Rules Poster',
  CN(['light-bulb','memo'],'Rule ideas: Ask first. Keep it private. Check answers. Be kind. Stop when time is up.','Ideas'),
  CH('B. Check your poster. Circle yes or no.',[['I wrote three rules.',0],['I drew a picture.',0],['I signed my name.',0]],YN),
  WR('C. Where will you put your poster?',[L]));
 addPages(S,'My AI rules',[
  pg('Rules Warm-up ★','Start here if this topic is new. Read the rules together.','Know simple rules for apps and machines.',
   CN(['raised-hand','locked','hourglass-done'],'<b>Ask</b> first. Keep it <b>private</b>. <b>Stop</b> when time is up.','Three rules'),
   CP('A. Good rule? Circle yes or no.',[['raised-hand','Ask Ammi first.',0],['bed','Use the tablet in bed all night.',1],['hourglass-done','Stop when the timer rings.',0],['house','Tell an app your address.',1]],YN),
   BK(['ask','stop','kind']),
   F('B. Use the words in the box.',['I {{ask}} a grown-up.','I {{stop}} when time is up.','I am {{kind}}.'],1),
   DR('C. Draw yourself following a rule.',90)),
  pg('Rules Challenge ★★★','Read each question on your own first. A grown-up can help.','Use AI rules to make good choices.',
   CH('A. Spot the mistake. True or false? Circle.',[['A speaker is always right.',1],['A password is OK to share with friends.',1],['We can check answers in a book.',0],['It is OK to ask a grown-up.',0],['Rude words are fine for machines.',1]],TF),
   CH('B. Which rule did they forget? Circle.',[['Zain told a game his phone number.',['keep it private','take a break'],0],['Sara played for 2 hours.',['stop when time is up','be kind'],0]]),
   WR('C. A chatbot asks Hamid for his school name. What should he do?',[L,L]),
   WP('D. Work it out.',['Mina has 25 minutes of screen time. She used 10 and then 10 more. {{5}} minutes are left.','The poster has 3 rules. Each rule has 2 pictures. There are {{6}} pictures.'])),
  pg('Topic Test: AI Rules (1)','A grown-up reads the instructions and marks the test out of 20.','Check rules and private things.',
   SC(20,10,16),
   BK(['ask','private','stop','check','kind']),
   FP('1. Fill in the rule. (5 marks)',[['raised-hand','I {{ask}} first.'],['locked','I keep it {{private}}.'],['hourglass-done','I {{stop}} on time.'],['magnifying-glass-tilted-left','I {{check}} answers.'],['red-heart','I am {{kind}}.']],3),
   CP('2. Keep private or OK to share? Circle. (5 marks)',[['house','my address',0],['sun','my favourite weather',1],['key','my password',0],['telephone','my phone number',0],['soccer-ball','my favourite game',1]],PS)),
  pg('Topic Test: AI Rules (2)','Add up your marks from both pages.','Check safe choices and polite words.',
   CH('3. Yes or no? Circle. (4 marks)',[['Ask before using the tablet.',0],['Say rude words to a speaker.',1],['Check a strange answer.',0],['Keep playing when the timer rings.',1]],YN),
   BK(['Ask','Use','Check','Stop']),
   F('4. Fill in the steps. (4 marks)',['{{Ask}} a grown-up.','{{Use}} the app together.','{{Check}} the answer.','{{Stop}} when time is up.'],1),
   WP('5. Solve. (2 marks)',['Sana can play 20 minutes. She played 12. {{8}} minutes are left.','Ali learned 2 rules on Monday and 3 on Tuesday. He learned {{5}} rules.']),
   HOW),
  pg('Word Mat: My AI Rules','Keep this mat on your desk. Read the words together.','Know the words for safe and kind use of AI.',
   CN(['raised-hand','locked','magnifying-glass-tilted-left','hourglass-done','red-heart'],'<b>Ask</b> a grown-up · keep it <b>private</b> · <b>check</b> answers · <b>stop</b> on time · be <b>kind</b>','My five rules'),
   CY('Using an app',[['raised-hand','ask'],['mobile-phone','use together'],['magnifying-glass-tilted-left','check'],['hourglass-done','stop']]),
   CN(['locked','key'],'<b>Keep private</b>: address, phone number, password, school name · <b>OK to share</b>: favourite colour, food, animal','Private'),
   CN(['speech-balloon','smiling-face'],'please · thank you · sorry · excuse me','Polite words'),
   BK(['rule','safe','private','ask','check','stop','break','polite','grown-up','timer']))]);
});

/* D133: Grade 1 English Warm-up (english) topics 1 to 4 (Alphabet; Vocabulary; -ing verbs; A, an, plurals and pronouns).
   Old pages p1 to p15 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end of the subject (after the writing pages) so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const MA=(h,left,right)=>({t:'match',h,left,right});
 const L='______________________________________________';
 const OM=['one','many'];

 /* ---- Topic 1: Alphabet ---- */
 mo(1,'Missing Letters',
  BX('C. More small letters.',['{{v}}|w|{{x}}|y|{{z}}']),
  F('D. What comes next?',['a b {{c}}','f g {{h}}','m n {{o}}','r s {{t}}','w x {{y}}','J K {{L}}'],3),
  F('E. What comes in the middle?',['d {{e}} f','k {{l}} m','p {{q}} r','t {{u}} v','B {{C}} D','G {{H}} I'],3));
 mo(2,'Capital and Small',
  F('C. Write the capital letter.',['k → {{K}}','s → {{S}}','p → {{P}}','w → {{W}}','j → {{J}}','u → {{U}}'],3),
  CH('D. Circle the word that starts with a capital letter.',[['ali / Ali',['ali','Ali'],1],['Sara / sara',['Sara','sara'],0],['lahore / Lahore',['lahore','Lahore'],1]]));
 mo(3,'Beginning Sounds',
  FP('C. Look at the picture. Write the first letter.',[['cat','{{c}}at'],['dog','{{d}}og'],['fish','{{f}}ish'],['pig','{{p}}ig'],['sun','{{s}}un'],['egg','{{e}}gg']],3),
  CH('D. Which word starts with the same sound? Circle.',[['bat',['bus','cup'],0],['moon',['nut','mat'],1],['ten',['top','pen'],0]]));
 mo(4,'Vowel Hunt',
  F('C. Change the vowel. Make a new word.',['hat → h{{o}}t','pin → p{{e}}n','bug → b{{a}}g','cup → c{{a}}p'],2),
  F('D. How many vowels? Count and write.',['apple: {{2}}','egg: {{1}}','banana: {{3}}','umbrella: {{3}}','insect: {{2}}','orange: {{3}}'],3));
 /* ---- Topic 2: Vocabulary ---- */
 mo(5,'My Classroom',
  FP('B. Name the thing.',[['pencil','a {{pencil}}'],['books','{{books}}'],['chair','a {{chair}}'],['backpack','a {{bag}}'],['scissors','{{scissors}}'],['straight-ruler','a {{ruler}}']],3),
  WR('C. Write two more things you can see in your classroom.',[L]));
 mo(6,'Opposites',
  CH('C. Circle the opposite.',[['clean',['dirty','new'],0],['left',['right','up'],0],['near',['far','tall'],0]]),
  F('D. Finish the sentence with an opposite.',['An elephant is big. An ant is {{small}}.','Ice is cold. Tea is {{hot}}.']));
 mo(7,'Sort the Words',
  SO('B. Sort these words too.',['Body','Clothes','Food'],['hand','shirt','roti','nose','cap','rice','foot','socks','egg'],[0,1,2,0,1,2,0,1,2]),
  CH('C. Circle the odd one out.',[['cat, cow, red, goat',['red','goat'],0],['mango, apple, chair, banana',['chair','apple'],0],['blue, pink, green, dog',['dog','pink'],0],['pen, book, bag, lion',['lion','bag'],0]]),
  );
 mo(10,'Read and Answer',
  CH('D. True or false? Circle.',[['Zara is eating a mango.',1],['Moti is a dog.',0],['The sun is shining.',0],['Bilal is flying a kite.',1]],TF),
  );
 /* ---- Topic 3: -ing verbs ---- */
 mo(8,'Adding -ing',
  FP('C. Look at the picture. Write the -ing word.',[['person-walking','She is {{walking}}.'],['sleeping-face','He is {{sleeping}}.'],['cook','Ammi is {{cooking}}.'],['open-book','I am {{reading}}.']],2),
  F('D. Take off -ing. Write the action word.',['jumping → {{jump}}','eating → {{eat}}','singing → {{sing}}','drawing → {{draw}}'],2));
 mo(9,'Choose the -ing Word',
  CH('C. Circle the right word.',[['The cow is ______ grass.',['eating','eat'],0],['I am ______ my teeth.',['brush','brushing'],1],['Hina is ______ a song.',['singing','sing'],0]]),
  CP('D. What is happening in the picture? Circle.',[['sleeping-face','The baby is sleeping.',0],['cook','Ammi is jumping.',1],['open-book','Dada is reading.',0]],['right','wrong']),
  );
 mo(11,'Using -ing Words',
  BK(['flying','drawing','fishing','helping']),
  F('B. Use the words in the box.',['The kite is {{flying}} high.','Abbu is {{fishing}} in the river.','I am {{helping}} Ammi.','Sara is {{drawing}} a flower.'],1),
  FP('C. Write the -ing word.',[['bird','The bird is {{singing}}.'],['dog','The dog is {{barking}}.'],['duck','The duck is {{quacking}}.'],['fish','The fish is {{swimming}}.']],2));
 mo(12,'What Are They Doing?',
  CH('C. What are they doing? Circle.',[['In the kitchen, Ammi is ______.',['cooking','sleeping'],0],['In bed, the baby is ______.',['sleeping','shopping'],0],['In the park, we are ______.',['playing','cooking'],0]]),
  DR('D. Draw yourself doing something.',70));
 /* ---- Topic 4: A, an, plurals and pronouns ---- */
 mo(13,'A or An?',
  FP('B. Write a or an.',[['ant','{{an}} ant'],['elephant','{{an}} elephant'],['onion','{{an}} onion'],['octopus','{{an}} octopus'],['dog','{{a}} dog'],['bus','{{a}} bus']],3),
  SO('C. Sort the words.',['a','an'],['cat','eagle','pen','orange','fish','igloo'],[0,1,0,1,0,1]),
  F('D. Fill in a or an.',['I ate {{an}} egg.','Ali has {{a}} kite.'],2));
 mo(14,'One and Many',
  CN(['dog'],'One dog. Two <b>dogs</b>. Add <b>s</b> to show more than one.','Add s'),
  FP('B. Look and write.',[['dog','two {{dogs}}'],['duck','three {{ducks}}'],['egg','four {{eggs}}'],['pencil','two {{pencils}}'],['frog','five {{frogs}}'],['star','six {{stars}}']],3),
  CH('C. One or many? Circle.',[['cars',1],['pen',0],['books',1],['cup',0],['trees',1],['hat',0]],OM),
  );
 mo(15,'He, She, It, They',
  FP('B. Write he, she, it or they.',[['boy','{{He}} is a boy.'],['girl','{{She}} is a girl.'],['cat','{{It}} is a cat.'],['busts-in-silhouette','{{They}} are friends.']],2),
  BK(['He','She','It','They']),
  F('C. Use the words in the box.',['Abbu is tall. {{He}} is strong.','The ball is red. {{It}} is round.','Hina and Zain are friends. {{They}} play together.','Ammi is kind. {{She}} cooks rice.'],1),
  WR('D. Write about your friend. Use he or she.',[L]));

 /* ---- new pages: Topic 1 Alphabet ---- */
 addPages(S,'Alphabet',[
  pg('Alphabet Warm-up ★','Start here if this topic is new. Say each letter with a grown-up.','Say and write letters in order.',
   CN(['abc','input-latin-letters'],'There are <b>26</b> letters in the alphabet. They go in order: <b>a b c d e</b> ... <b>x y z</b>.','The alphabet'),
   BX('A. Trace and fill in.',['a|b|{{c}}|d|e|{{f}}|g','h|{{i}}|j|k|{{l}}|m|n','o|p|{{q}}|r|s|{{t}}|u','v|{{w}}|x|y|{{z}}']),
   FP('B. Write the first letter.',[['red-apple','{{a}}pple'],['bus','{{b}}us'],['cat','{{c}}at'],['dog','{{d}}og'],['egg','{{e}}gg'],['fish','{{f}}ish']],3),
   MA('C. Match capital and small.',['A','B','C'],['a','b','c'])),
  pg('Alphabet Challenge ★★★','Read each question on your own first. A grown-up can help.','Use alphabetical order and letter sounds.',
   CH('A. True or false? Circle.',[['There are 26 letters.',0],['b comes after c.',1],['a, e, i, o, u are vowels.',0],['z is the first letter.',1]],TF),
   F('B. Put the letters in order.',['c a b → {{a b c}}','f d e → {{d e f}}','m o n → {{m n o}}','z x y → {{x y z}}'],2),
   F('C. Put the words in ABC order.',['dog, apple, cat → {{apple, cat, dog}}','sun, ball, mango → {{ball, mango, sun}}'],1),
   CH('D. Spot the mistake. Circle the wrong one.',[['a b c e',['c','e'],1],['p q s t',['s','q'],0]]),
   WR('E. Write your name. Circle the capital letter.',[L])),
  pg('Topic Test: Alphabet (1)','A grown-up reads the instructions and marks the test out of 20.','Check letter order and capital and small letters.',
   SC(28,14,22),
   BX('1. Fill in the missing letters. (6 marks)',['a|{{b}}|c|{{d}}|e|f','m|n|{{o}}|p|{{q}}|r','u|v|{{w}}|x|y|{{z}}']),
   F('2. Write the small letter. (4 marks)',['G → {{g}}','R → {{r}}','H → {{h}}','N → {{n}}'],2),
   F('3. What comes next? (4 marks)',['b c {{d}}','h i {{j}}','s t {{u}}','D E {{F}}'],2),
   F('4. Put the words in ABC order. (2 marks)',['pen, cat, bag → {{bag, cat, pen}}','sun, egg, mat → {{egg, mat, sun}}'],1)),
  pg('Topic Test: Alphabet (2)','Add up your marks from both pages.','Check first sounds and vowels.',
   FP('5. Write the first letter. (4 marks)',[['sun','{{s}}un'],['pig','{{p}}ig'],['bus','{{b}}us'],['kite','{{k}}ite']],2),
   F('6. Fill in the missing vowel. (4 marks)',['c{{u}}p','b{{e}}d','d{{o}}ll','p{{i}}n'],2),
   CH('7. Circle the vowel. (2 marks)',[['b   a   t',['b','a','t'],1],['m   u   d',['m','u','d'],1]]),
   CH('8. Circle the name with a capital letter. (2 marks)',[['zain / Zain',['zain','Zain'],1],['Karachi / karachi',['Karachi','karachi'],0]]),
   HOW),
  pg('Word Mat: Alphabet','Keep this mat on your desk. Read the letters together.','Know the alphabet, capital and small letters and vowels.',
   CN(['abc'],'A a · B b · C c · D d · E e · F f · G g · H h · I i · J j · K k · L l · M m · N n · O o · P p · Q q · R r · S s · T t · U u · V v · W w · X x · Y y · Z z','Capital and small'),
   CN(['red-apple','egg','umbrella'],'The vowels are <b>a e i o u</b>. Every word has a vowel: c<b>a</b>t, p<b>e</b>n, p<b>i</b>g, d<b>o</b>g, s<b>u</b>n.','Vowels'),
   CN(['writing-hand'],'Use a capital letter for the start of a <b>name</b> (Ali, Lahore) and the start of a <b>sentence</b>.','Capital letters'),
   CN(['red-apple','bus','cat','dog','egg','fish'],'<b>a</b> apple · <b>b</b> bus · <b>c</b> cat · <b>d</b> dog · <b>e</b> egg · <b>f</b> fish','Letter sounds'),
   CN(['abc'],'For <b>ABC order</b>, look at the first letter: <b>a</b>pple, <b>b</b>all, <b>c</b>at, <b>d</b>og.','ABC order'),
   BK(['letter','capital','small','vowel','sound','order','first','last'])),
 ]);
 /* ---- Topic 2: Vocabulary ---- */
 addPages(S,'Vocabulary',[
  pg('Vocabulary Warm-up ★','Start here if this topic is new. Name each picture with a grown-up.','Name everyday things.',
   CN(['books','chair','pencil'],'<b>Naming words</b> tell us the names of things: book, chair, pencil, mango, cat.','Naming words'),
   FP('A. Name the picture.',[['pencil','{{pencil}}'],['chair','{{chair}}'],['books','{{books}}'],['mango','{{mango}}'],['cat','{{cat}}'],['sun','{{sun}}']],3),
   MA('B. Match the opposites.',['big','hot','up','day'],['small','cold','down','night']),
   SO('C. Fruit or animal?',['Fruit','Animal'],['banana','goat','apple','cow'],[0,1,0,1])),
  pg('Vocabulary Challenge ★★★','Read each question on your own first. A grown-up can help.','Use new words and opposites in sentences.',
   CH('A. Circle the odd one out.',[['desk, chair, board, tiger',['tiger','desk'],0],['red, blue, cup, green',['cup','blue'],0],['goat, cow, mango, hen',['mango','hen'],0]]),
   F('B. Write the opposite to finish the sentence.',['The glass is full. The cup is {{empty}}.','The door is open. The window is {{shut}}.','Dada is old. The baby is {{young}}.'],1),
   CH('C. True or false? Circle.',[['A clock tells the time.',0],['We write with an eraser.',1],['A mango is a fruit.',0]],TF),
   WR('D. Write a sentence with the word "board".',[L]),
   WP('E. Work it out.',['There are 4 chairs and 3 desks. There are {{7}} things.'])),
  pg('Topic Test: Vocabulary (1)','A grown-up reads the instructions and marks the test out of 20.','Check naming words and opposites.',
   SC(25,13,20),
   FP('1. Name the picture. (4 marks)',[['backpack','{{bag}}'],['scissors','{{scissors}}'],['straight-ruler','{{ruler}}'],['books','{{books}}']],2),
   MA('2. Match the opposites. (6 marks)',['fast','wet','in','happy','tall','open'],['slow','dry','out','sad','short','shut']),
   CH('3. Circle the odd one out. (3 marks)',[['pen, book, cow, bag',['cow','bag'],0],['red, blue, mango, pink',['mango','pink'],0],['goat, hen, desk, cat',['desk','cat'],0]])),
  pg('Topic Test: Vocabulary (2)','Add up your marks from both pages.','Check sorting and reading words in sentences.',
   SO('4. Sort the words. (6 marks)',['Colour','Animal'],['red','cat','blue','goat','green','parrot'],[0,1,0,1,0,1]),
   BK(['clock','desk','eraser','board']),
   F('5. Use the words in the box. (4 marks)',['I rub out with an {{eraser}}.','The {{clock}} tells the time.','My copy is on my {{desk}}.','Miss writes on the {{board}}.'],1),
   WR('6. Write a sentence with the word "book". (2 marks)',[L]),
   HOW),
  pg('Word Mat: Vocabulary','Keep this mat on your desk. Read the words together.','Know classroom words, opposites and groups.',
   CN(['chair','pencil','books','backpack','straight-ruler','scissors'],'chair · desk · board · bag · pencil · eraser · book · clock · ruler · scissors','My classroom'),
   CN(['sun','crescent-moon'],'big / small · hot / cold · up / down · happy / sad · day / night · fast / slow · open / shut · old / new','Opposites'),
   CN(['mango','cat','red-circle'],'<b>Fruit</b>: mango, apple, banana · <b>Animals</b>: cat, cow, goat · <b>Colours</b>: red, blue, green','Word groups'),
   CN(['house','school','national-park'],'<b>At home</b>: bed, door, window, cup · <b>At school</b>: board, desk, bell · <b>In the park</b>: tree, swing, slide, grass','Words around us'),
   CN(['magnifying-glass-tilted-left'],'<b>Odd one out</b>: find the group, then find the word that does not fit. cat, cow, <b>red</b>, goat: red is a colour.','Odd one out'),
   BK(['naming word','opposite','group','sort','odd one out'])),
 ]);
 /* ---- Topic 3: -ing verbs ---- */
 addPages(S,'-ing verbs',[
  pg('-ing Verbs Warm-up ★','Start here if this topic is new. Act out each word with a grown-up.','Add -ing to action words.',
   CN(['person-running','person-walking'],'<b>Action words</b> tell us what someone does: jump, eat, read. Add <b>-ing</b> to show it is happening now: jump + ing = jumping.','Doing words'),
   F('A. Add -ing.',['eat → {{eating}}','read → {{reading}}','play → {{playing}}','sing → {{singing}}','jump → {{jumping}}','cook → {{cooking}}'],2),
   FP('B. What is happening? Write the -ing word.',[['sleeping-face','{{sleeping}}'],['cook','{{cooking}}'],['open-book','{{reading}}'],['person-walking','{{walking}}']],2),
   DR('C. Draw someone eating.',100)),
  pg('-ing Verbs Challenge ★★★','Read each question on your own first. A grown-up can help.','Use -ing words correctly in sentences.',
   CH('A. Spot the mistake. Circle right or wrong.',[['The bird is sing.',1],['We are playing.',0],['Ali is read a book.',1],['The cat is sleeping.',0]],['right','wrong']),
   F('B. Fix the sentence. Write the -ing word.',['The dog is {{eating}} bones. (eat)','I am {{drawing}} a tree. (draw)','They are {{kicking}} the ball. (kick)'],1),
   CH('C. Where are they? Circle.',[['Sara is reading books.',['library','pool'],0],['Abbu is buying fruit.',['bazaar','bed'],0]]),
   WR('D. Write two sentences about what your family is doing now.',[L,L]),
   WP('E. Work it out.',['3 children are playing and 2 children are reading. {{5}} children are busy.'])),
  pg('Topic Test: -ing Verbs (1)','A grown-up reads the instructions and marks the test out of 20.','Check adding -ing.',
   SC(28,14,22),
   F('1. Add -ing. (6 marks)',['walk → {{walking}}','drink → {{drinking}}','sleep → {{sleeping}}','wash → {{washing}}','kick → {{kicking}}','draw → {{drawing}}'],2),
   CH('2. Circle the right word. (4 marks)',[['The baby is ______.',['crying','cry'],0],['We are ______ tea.',['drink','drinking'],1],['Ali is ______ a story.',['reading','read'],0],['The cows are ______.',['eat','eating'],1]]),
   FP('3. What is happening? Write the -ing word. (4 marks)',[['sleeping-face','{{sleeping}}'],['cook','{{cooking}}'],['open-book','{{reading}}'],['person-walking','{{walking}}']],2),
   F('4. Take off -ing. Write the action word. (4 marks)',['playing → {{play}}','singing → {{sing}}','eating → {{eat}}','jumping → {{jump}}'],2)),
  pg('Topic Test: -ing Verbs (2)','Add up your marks from both pages.','Check -ing words in sentences.',
   BK(['cooking','sleeping','swimming','playing']),
   F('5. Use the words in the box. (4 marks)',['The fish is {{swimming}}.','Ammi is {{cooking}} dal.','We are {{playing}} cricket.','The cat is {{sleeping}}.'],1),
   MA('6. Match. (4 marks)',['reading','cooking','shopping','swimming'],['in the library','in the kitchen','in the bazaar','in the pool']),
   WR('7. What are you doing now? (2 marks)',['I am ______________________________.']),
   HOW),
  pg('Word Mat: -ing Verbs','Keep this mat on your desk. Read the words together.','Know action words and -ing words.',
   CN(['person-running'],'play → playing · jump → jumping · eat → eating · read → reading · sing → singing · cook → cooking · walk → walking · sleep → sleeping','Add -ing'),
   CN(['cook','open-book','sleeping-face'],'Use <b>is</b> or <b>are</b> with an -ing word: Ammi <b>is</b> cooking. We <b>are</b> reading.','Is and are'),
   CN(['house','school'],'kitchen: cooking · park: playing · pool: swimming · library: reading · bed: sleeping','Where?'),
   CY('My morning',[['sunrise','waking up'],['toothbrush','brushing'],['bowl-with-spoon','eating'],['school','walking to school']]),
   BK(['action word','-ing','is','are','now'])),
 ]);
 /* ---- Topic 4: A, an, plurals and pronouns ---- */
 addPages(S,'A, an, plurals and pronouns',[
  pg('A, An and Plurals Warm-up ★','Start here if this topic is new. Say each word with a grown-up.','Use a and an, and add s for more than one.',
   CN(['red-apple','cat'],'Say <b>an</b> before a, e, i, o, u: <b>an</b> apple. Say <b>a</b> before other letters: <b>a</b> cat.','A or an'),
   FP('A. Write a or an.',[['egg','{{an}} egg'],['cat','{{a}} cat'],['owl','{{an}} owl'],['kite','{{a}} kite']],2),
   FP('B. Add s.',[['dog','two {{dogs}}'],['star','three {{stars}}'],['duck','two {{ducks}}'],['frog','four {{frogs}}']],2),
   CH('C. Circle he or she.',[['Ali',['he','she'],0],['Sara',['he','she'],1],['Dada',['he','she'],0],['Ammi',['he','she'],1]])),
  pg('A, An and Plurals Challenge ★★★','Read each question on your own first. A grown-up can help.','Use a, an, plurals and pronouns in sentences.',
   CH('A. Spot the mistake. Circle right or wrong.',[['an umbrella',0],['a orange',1],['two cat',1],['They are happy.',0],['The dog is hungry. She wants food.',1]],['right','wrong']),
   F('B. Fix it. Write it the right way.',['a egg → {{an egg}}','three book → {{three books}}','an kite → {{a kite}}'],1),
   F('C. Write he, she, it or they.',['Bilal and Zain are brothers. {{They}} play cricket.','The kite is high. {{It}} is red.','Nani is at home. {{She}} is reading.'],1),
   WP('D. Solve.',['Hina has 3 apples. She eats 1. She has 2 {{apples}} left.','There is 1 owl and 1 more owl. There are 2 {{owls}}.'])),
  pg('Topic Test: A, An and Plurals (1)','A grown-up reads the instructions and marks the test out of 20.','Check a, an and plurals.',
   SC(28,14,22),
   F('1. Write a or an. (6 marks)',['{{an}} ant','{{a}} pen','{{an}} egg','{{a}} goat','{{an}} umbrella','{{a}} bag'],3),
   FP('2. Write the word for many. (4 marks)',[['cat','two {{cats}}'],['egg','three {{eggs}}'],['pencil','four {{pencils}}'],['bird','five {{birds}}']],2),
   SO('3. Sort the words. (6 marks)',['a','an'],['ball','owl','fan','egg','van','ink'],[0,1,0,1,0,1])),
  pg('Topic Test: A, An and Plurals (2)','Add up your marks from both pages.','Check he, she, it and they.',
   CH('4. Circle the right word. (5 marks)',[['Omar is my cousin. ___ is seven.',['He','She'],0],['Ammi is in the kitchen. ___ is cooking.',['It','She'],1],['The ball is big. ___ is blue.',['It','They'],0],['Sana and Ali are here. ___ are playing.',['They','He'],0],['The hen is white. ___ lays eggs.',['It','They'],0]]),
   CH('5. One or many? Circle. (5 marks)',[['kites',1],['book',0],['trees',1],['cups',1],['hat',0]],OM),
   F('6. Write it or they. (2 marks)',['The sun is hot. {{It}} is bright.','The boys are tired. {{They}} are sleeping.'],1),
   HOW),
  pg('Word Mat: A, An, Plurals and Pronouns','Keep this mat on your desk. Read the words together.','Know a, an, plurals and pronouns.',
   CN(['red-apple','egg','owl','umbrella'],'<b>an</b> apple · <b>an</b> egg · <b>an</b> ink pot · <b>an</b> owl · <b>an</b> umbrella · <b>a</b> cat · <b>a</b> ball · <b>a</b> kite','A or an'),
   CN(['dog'],'one dog → two dog<b>s</b> · one book → three book<b>s</b> · one tree → five tree<b>s</b>','Add s for many'),
   CN(['boy','girl','cat','busts-in-silhouette'],'<b>he</b>: a boy or man · <b>she</b>: a girl or woman · <b>it</b>: a thing or animal · <b>they</b>: more than one','Pronouns'),
   CN(['busts-in-silhouette','girl'],'Use <b>is</b> with he, she and it: She <b>is</b> happy. Use <b>are</b> with they: They <b>are</b> happy.','Is and are'),
   CN(['egg','dog'],'I have <b>an</b> egg. I see two dog<b>s</b>. <b>They</b> are running.','Put it together'),
   BK(['a','an','one','many','he','she','it','they'])),
 ]);
});

/* D134: Grade 1 English Warm-up (english) topics 5 to 8 (Word families and digraphs; Rhyming poems; Read and answer; Sentences about me).
   Old pages p16 to p27 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end of the subject so no page number moves. All stories, poems and exercises original (except the old pages' poems). */
DEPTH.push(({addPages})=>{const S='english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const MA=(h,left,right)=>({t:'match',h,left,right});
 const L='______________________________________________';
 const YS=['yes','no'],RW=['right','wrong'];

 /* ---- Topic 5: Word families and digraphs ---- */
 mo(16,'Word Families',
  FP('B. Look at the picture. Finish the word.',[['cat','c{{at}}'],['bat','b{{at}}'],['pen','p{{en}}'],['pig','p{{ig}}'],['chicken','h{{en}}'],['dog','d{{og}}']],3),
  F('C. Put the letter and the family together.',['h + at = {{hat}}','t + en = {{ten}}','b + ig = {{big}}','r + at = {{rat}}','m + en = {{men}}','d + ig = {{dig}}'],3),
  CH('D. Circle the word that is not in the family.',[['cat, hat, pen, mat',['pen','hat'],0],['hen, ten, big, men',['big','ten'],0],['pig, wig, dig, sat',['sat','wig'],0]]));
 mo(17,'sh, ch, th',
  FP('B. Look at the picture. Finish the word.',[['ship','{{sh}}ip'],['fish','fi{{sh}}'],['chicken','{{ch}}icken'],['chair','{{ch}}air'],['cheese-wedge','{{ch}}eese'],['thumbs-up','{{th}}umb']],3),
  F('C. Fill in sh, ch or th.',['{{sh}}op','{{ch}}ips','ba{{th}}'],3),
  SO('D. Sort the words.',['sh','ch','th'],['shell','chop','three','wish','rich','teeth'],[0,1,2,0,1,2]));
 mo(18,'ck, ll, ss, ff',
  FP('B. Look at the picture. Finish the word.',[['duck','du{{ck}}'],['socks','so{{ck}}s'],['bell','be{{ll}}'],['rock','ro{{ck}}'],['dress','dre{{ss}}'],['soccer-ball','ba{{ll}}']],3),
  SO('C. Sort the words by their ending.',['ck','ll','ss','ff'],['back','hill','kiss','off','neck','doll','mess','cliff'],[0,1,2,3,0,1,2,3]));
 /* ---- Topic 6: Rhyming poems ---- */
 mo(19,'Rain',
  F('B. Finish the lines of the poem.',['It falls on field and {{tree}},','And on the ships at {{sea}}.'],1),
  MA('C. Match the words that rhyme.',['tree','rain','cloud','wet'],['sea','train','loud','net']));
 mo(20,'Two Little Dicky Birds',
  CH('B. Circle the right answer.',[['What do the birds sit on?',['a wall','a tree'],0],['How many birds are there?',['two','three'],0],['What do the birds do first?',['fly away','eat'],0]]),
  WR('C. Give the birds new names. Write a new line.',['One named ____________, one named ____________.']));
 mo(21,'Rhyming Pairs',
  CH('B. Circle the word that rhymes.',[['cat',['hat','cup'],0],['sun',['bus','fun'],1],['star',['car','sit'],0],['dog',['log','dig'],0]]),
  F('C. Finish the rhyme.',['Look at the frog. It sits on a {{log}}.','The star is far. Let us go in the {{car}}.'],1));
 /* ---- Topic 7: Read and answer ---- */
 mo(22,"Ali's Kite",
  CH('B. True or false? Circle.',[['Ali has a red kite.',1],['Ali goes with Abbu.',0],['The wind is strong.',0],['Ali is sad.',1]],TF),
  CH('C. Circle the right answer.',[['Where does Ali go?',['to the park','to school'],0],['Where does the kite fly?',['up high','in the water'],0]]),
  DR('D. Draw Ali and his kite.',60),
  WR('E. What would you like to do in the park?',[L]));
 mo(23,'The Thirsty Crow',
  F('B. Answer in one word.',['What was the bird? A {{crow}}.','What did the crow find? A {{jug}}.','What did he drop in the jug? {{stones}}','What came up? The {{water}}.'],2),
  CY('C. The story in order',[['bird','The crow is thirsty.'],['amphora','He finds a jug.'],['rock','He drops in stones.'],['droplet','He drinks the water.']]));
 mo(24,'First, Next, Last',
  PA('Bilal wakes up. He washes his face. He eats his breakfast. Then he goes to school.'),
  F('C. Number the sentences 1 to 4.',['He eats his breakfast. {{3}}','Bilal wakes up. {{1}}','He goes to school. {{4}}','He washes his face. {{2}}'],2),
  BK(['First','Next','Then','Last']),
  F('D. Making tea. Use the words in the box.',['{{First}}, boil the water.','{{Next}}, add the tea leaves.','{{Then}}, add the milk.','{{Last}}, pour it in a cup.'],1));
 /* ---- Topic 8: Sentences about me ---- */
 mo(25,'Fix the Sentence',
  CN(['writing-hand'],'A sentence starts with a <b>capital letter</b> and ends with a <b>full stop</b>. Leave a <b>finger space</b> between words.','A good sentence'),
  F('B. Fix the sentence.',['the cat is fat → {{The cat is fat.}}','ali has a kite → {{Ali has a kite.}}','i can run fast → {{I can run fast.}}'],1),
  CH('C. Circle the right sentence.',[['',['my dog is big.','My dog is big.'],1],['',['We play in the park.','we play in the park'],0],['',['Sara likes milk.','sara likes milk'],0]]),
  F('D. Put the words in order.',['is / sun / The / hot. → {{The sun is hot.}}','like / I / mangoes. → {{I like mangoes.}}'],1));
 mo(26,'All About Me',
  DR('B. Draw yourself.',80),
  WR('C. Write about your family and friends.',['There are ______ people in my family.','My best friend is ____________________.']),
  WR('D. What can you do? Write two sentences.',['I can ____________________________.','I can ____________________________.']),
  WR('E. My favourite things.',['My favourite colour is ____________.','My favourite game is ____________.']));
 mo(27,'Picture Story',
  CY('B. Our picnic',[['house','We leave home.'],['national-park','We reach the park.'],['sandwich','We eat sandwiches.'],['soccer-ball','We play ball.']]),
  CH('C. Circle the right word.',[['We sat on a ______.',['mat','cat'],0],['We ate ______.',['sandwiches','shoes'],0],['Then we played with a ______.',['ball','bed'],0]]),
  DR('D. Draw the best part of the picnic.',45));

 /* ---- new pages: Topic 5 ---- */
 addPages(S,'Word families and digraphs',[
  pg('Word Families Warm-up ★','Start here if this topic is new. Say each word with a grown-up.','Read word families and two-letter sounds.',
   CN(['cat','bat','ship'],'Words in a <b>family</b> end the same way: c<b>at</b>, b<b>at</b>, m<b>at</b>. Some sounds use <b>two letters</b>: <b>sh</b> in ship, <b>ch</b> in chair, <b>th</b> in thumb.','Families and two-letter sounds'),
   F('A. Add at.',['c + at = {{cat}}','b + at = {{bat}}','m + at = {{mat}}','s + at = {{sat}}'],2),
   FP('B. Finish the word with sh, ch or th.',[['ship','{{sh}}ip'],['chair','{{ch}}air'],['thumbs-up','{{th}}umb'],['fish','fi{{sh}}']],2),
   MA('C. Match the words in the same family.',['pen','pig','cat'],['ten','wig','hat'])),
  pg('Word Families Challenge ★★★','Read each question on your own first. A grown-up can help.','Use word families and spelling rules.',
   CH('A. True or false? Circle.',[['ship starts with sh.',0],['duck ends with ll.',1],['hen and ten are in the same family.',0],['chin starts with th.',1]],TF),
   F('B. Spot the mistake. Write the word the right way.',['shel → {{shell}}','duk → {{duck}}','bel → {{bell}}','cuf → {{cuff}}'],2),
   CH('C. Which word does not belong? Circle.',[['ship, shop, chip, shell',['chip','shop'],0],['thin, this, then, shin',['shin','this'],0]]),
   WP('D. Work it out.',['Sara writes 3 -at words and 4 -en words. She writes {{7}} words in all.']),
   WR('E. Write a silly sentence with two -at words.',[L])),
  pg('Topic Test: Word Families (1)','A grown-up reads the instructions and marks the test out of 30.','Check word families and sh, ch, th.',
   SC(30,15,24),
   FP('1. Finish the word with sh, ch or th. (6 marks)',[['ship','{{sh}}ip'],['chair','{{ch}}air'],['thumbs-up','{{th}}umb'],['fish','fi{{sh}}'],['chicken','{{ch}}icken'],['tooth','too{{th}}']],3),
   SO('2. Sort the words into families. (6 marks)',['-at','-en','-ig'],['fat','hen','big','hat','men','fig'],[0,1,2,0,1,2]),
   CH('3. Circle the sound you hear at the start or end. (4 marks)',[['chop',['ch','sh'],0],['shed',['sh','th'],0],['moth',['th','ch'],0],['rich',['ch','sh'],0]])),
  pg('Topic Test: Word Families (2)','Add up your marks from both pages.','Check ck, ll, ss and ff.',
   BK(['ck','ll','ss','ff']),
   F('4. Finish the word. (6 marks)',['du{{ck}}','do{{ll}}','dre{{ss}}','pu{{ff}}','ro{{ck}}','be{{ll}}'],3),
   CH('5. Circle the right spelling. (2 marks)',[['',['sok','sock'],1],['',['hill','hil'],0]]),
   WR('6. Write two -en words. (2 marks)',[L]),
   CH('7. Circle the word in the -ig family. (2 marks)',[['',['wig','wag'],0],['',['dog','dig'],1]]),
   F('8. Fill in sh or ch. (2 marks)',['{{sh}}ell','{{ch}}in'],2),
   HOW),
  pg('Word Mat: Word Families','Keep this mat on your desk. Read the words together.','Know word families and two-letter sounds.',
   CN(['cat','bat','pig'],'<b>-at</b>: cat, bat, hat, mat, rat, sat · <b>-en</b>: hen, pen, ten, men · <b>-ig</b>: pig, wig, dig, big','Word families'),
   CN(['ship','chair','thumbs-up'],'<b>sh</b>: ship, shop, fish, dish · <b>ch</b>: chair, chin, lunch · <b>th</b>: thumb, this, bath, moth','Two letters, one sound'),
   CN(['duck','bell','dress'],'<b>ck</b>: duck, sock, rock · <b>ll</b>: bell, doll, hill · <b>ss</b>: dress, grass, kiss · <b>ff</b>: puff, cuff, off','Double endings'),
   CN(['light-bulb'],'After a short vowel, the k sound at the end is spelt <b>ck</b>: du<b>ck</b>, so<b>ck</b>, ro<b>ck</b>.','Spelling tip'),
   CN(['pen','chicken'],'Change the first letter to make a new word in the family: <b>p</b>en, <b>h</b>en, <b>t</b>en, <b>m</b>en.','Make new words'),
   BK(['family','sound','sh','ch','th','ck','ll','ss','ff'])),
 ]);
 /* ---- Topic 6: Rhyming poems ---- */
 addPages(S,'Rhyming poems',[
  pg('Rhyming Warm-up ★','Start here if this topic is new. Say the words with a grown-up.','Hear words that rhyme.',
   CN(['cat','sun'],'Words that <b>rhyme</b> sound the same at the end: c<b>at</b> and h<b>at</b>, s<b>un</b> and f<b>un</b>.','Rhyming words'),
   CH('A. Do they rhyme? Circle yes or no.',[['cat, hat',0],['sun, fun',0],['dog, cup',1],['bell, well',0],['pen, box',1]],YS),
   MA('B. Match the rhymes.',['star','boat','rain','ball'],['car','coat','train','wall']),
   F('C. Finish the rhyme.',['A cat in a {{hat}}.','A bug on a {{rug}}.','A fox in a {{box}}.'],1)),
  pg('Rhyming Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and write rhymes.',
   CH('A. True or false? Circle.',[['moon and spoon rhyme.',0],['bird and book rhyme.',1],['A poem can have rhyming words.',0]],TF),
   CH('B. Circle the odd one out.',[['play, day, say, sun',['sun','day'],0],['bee, tree, see, cow',['cow','see'],0],['light, kite, night, cup',['cup','kite'],0]]),
   F('C. Write a rhyming word to finish each line.',['I like to play / On a sunny {{day}}.','The little red hen / Has chicks, one to {{ten}}.'],1),
   WR('D. Write two lines of your own poem. Make them rhyme.',[L,L]),
   MA('E. Match the rhyming pairs.',['night','cake','hop'],['light','lake','top'])),
  pg('Topic Test: Rhyming Poems (1)','A grown-up reads the instructions and marks the test out of 21.','Check rhyming words.',
   SC(21,11,17),
   MA('1. Match the words that rhyme. (6 marks)',['hot','bed','fish','king','frog','cake'],['pot','red','dish','ring','log','lake']),
   CH('2. Do they rhyme? Circle yes or no. (4 marks)',[['pen, ten',0],['cat, cup',1],['tree, bee',0],['bus, car',1]],YS),
   CH('3. Circle the odd one out. (3 marks)',[['map, cap, tap, dog',['dog','cap'],0],['sing, ring, king, bed',['bed','ring'],0],['coat, boat, goat, fish',['fish','goat'],0]])),
  pg('Topic Test: Rhyming Poems (2)','Add up your marks from both pages.','Read a poem and answer questions.',
   PA('Little star, up so high,\nShining bright up in the sky.\nWhen the night is dark and long,\nI will sing a sleepy song.'),
   CH('4. Circle the right answer. (3 marks)',[['Where is the star?',['up high','in the sea'],0],['Which word rhymes with high?',['sky','song'],0],['Which word rhymes with long?',['song','dark'],0]]),
   F('5. Finish the lines. (2 marks)',['Shining {{bright}} up in the sky.','I will sing a sleepy {{song}}.'],1),
   MA('6. Match the rhymes. (3 marks)',['sky','dark','song'],['fly','park','long']),
   HOW),
  pg('Word Mat: Rhyming Poems','Keep this mat on your desk. Read the words together.','Know rhyming words and how to say a poem.',
   CN(['musical-note'],'Rhyming words sound the same at the end: c<b>at</b>, h<b>at</b> · s<b>un</b>, f<b>un</b> · st<b>ar</b>, c<b>ar</b> · b<b>ell</b>, w<b>ell</b>','Rhyme'),
   CN(['scroll'],'A <b>poem</b> is written in <b>lines</b>. Many poems have rhyming words at the end of the lines.','Poems'),
   CN(['star','sun','honeybee','soccer-ball'],'star, car, far · sun, fun, run · tree, bee, sea · wall, ball, tall · rain, train, main','Rhyme bank'),
   CN(['clapping-hands'],'Clap the <b>beat</b> as you read: Two lit-tle dick-y birds. Say the poem with actions and a happy voice.','Say it aloud'),
   CN(['speech-balloon'],'Make your own rhyme: keep the end and change the first sound. <b>b</b>ug, <b>r</b>ug, <b>m</b>ug, <b>h</b>ug.','Make a rhyme'),
   BK(['poem','line','rhyme','beat','title','poet'])),
 ]);
 /* ---- Topic 7: Read and answer ---- */
 addPages(S,'Read and answer',[
  pg('Read and Answer Warm-up ★','Start here if this topic is new. Read the story with a grown-up.','Find answers in a short story.',
   CN(['open-book','magnifying-glass-tilted-left'],'Read the story. Find the answer <b>in the story</b>. <b>Who</b> asks about a person. <b>Where</b> asks about a place. <b>When</b> asks about a time.','Question words'),
   PA('Hina has a cat. The cat is white. It sleeps on her bed.'),
   F('A. Answer in one word.',['Who has a cat? {{Hina}}','What colour is the cat? {{white}}','Where does it sleep? On the {{bed}}.'],1),
   MA('B. Match the question word.',['Who','Where','When'],['a person','a place','a time']),
   DR('C. Draw Hina and her cat.',70)),
  pg('Read and Answer Challenge ★★★','Read each question on your own first. A grown-up can help.','Answer and explain questions about a story.',
   PA('Zain and his sister went to the bazaar on Saturday. They bought six oranges and two mangoes. On the way home, Zain dropped one orange. A little boy picked it up and gave it back. Zain said, "Thank you!"'),
   CH('A. True or false? Circle.',[['They went to the bazaar on Sunday.',1],['They bought two mangoes.',0],['Zain dropped a mango.',1],['The little boy was helpful.',0]],TF),
   WP('B. Work it out.',['They bought 6 oranges and 2 mangoes. That is {{8}} fruits in all.']),
   F('C. Number in order.',['Zain drops an orange. {{2}}','They buy fruit. {{1}}','Zain says thank you. {{3}}'],1),
   WR('D. Why did Zain say thank you?',[L])),
  pg('Topic Test: Read and Answer (1)','A grown-up reads the instructions and marks the test out of 21.','Read a story and answer questions.',
   SC(21,11,17),
   PA('Omar has a red bicycle. Every morning he rides to the shop with Dada. They buy bread and milk. Omar likes the ride.'),
   F('1. Answer in one word. (4 marks)',['What colour is the bicycle? {{red}}','Who goes with Omar? {{Dada}}','What do they buy? Bread and {{milk}}.','When do they ride? Every {{morning}}.'],1),
   CH('2. True or false? Circle. (4 marks)',[['Omar has a blue bicycle.',1],['They go to the shop.',0],['They buy eggs.',1],['Omar likes the ride.',0]],TF),
   CH('3. Circle the question word. (2 marks)',[['______ is the shop? (a place)',['Where','Who'],0],['______ rides the bicycle? (a person)',['Who','When'],0]])),
  pg('Topic Test: Read and Answer (2)','Add up your marks from both pages.','Put a story in order.',
   PA('A little ant was looking for food. It found a grain of rice. The rice was heavy. Three ants came to help. Together they carried it home.'),
   CH('4. Circle the right answer. (3 marks)',[['What did the ant find?',['rice','bread'],0],['How many ants came to help?',['three','two'],0],['Where did they take the rice?',['home','to school'],0]]),
   F('5. Number in order. (3 marks)',['The ants carry it home. {{3}}','The ant finds rice. {{1}}','Three ants come to help. {{2}}'],1),
   WR('6. What does this story teach us? (2 marks)',[L]),
   MA('7. Match the question to its answer. (3 marks)',['Who found the rice?','What was heavy?','How many ants helped?'],['a little ant','the rice','three']),
   HOW),
  pg('Word Mat: Read and Answer','Keep this mat on your desk. Read the words together.','Know question words and story order.',
   CN(['busts-in-silhouette','house','alarm-clock'],'<b>Who</b>: a person · <b>What</b>: a thing · <b>Where</b>: a place · <b>When</b>: a time · <b>How many</b>: a number','Question words'),
   CN(['magnifying-glass-tilted-left'],'Read the question. Look back in the story. Find the answer and <b>underline</b> it.','Look back'),
   CN(['right-arrow'],'<b>First</b> → <b>Next</b> → <b>Then</b> → <b>Last</b>. Retell a story in order.','Story order'),
   CY('Tell a story in order',[['bird','The crow is thirsty.'],['amphora','He finds a jug.'],['rock','He drops in stones.'],['droplet','He drinks.']]),
   BK(['story','who','what','where','when','first','next','last','true','false'])),
 ]);
 /* ---- Topic 8: Sentences about me ---- */
 addPages(S,'Sentences about me',[
  pg('Sentences Warm-up ★','Start here if this topic is new. Say each sentence with a grown-up.','Begin with a capital letter and end with a full stop.',
   CN(['writing-hand'],'A sentence starts with a <b>capital letter</b>, has <b>finger spaces</b> and ends with a <b>full stop</b>: <b>I</b> am happy<b>.</b>','Sentence rules'),
   F('A. Write the capital letter.',['{{I}} am happy.','{{M}}y name is Ali.','{{W}}e like cake.','{{T}}he sun is hot.'],2),
   CH('B. Is it a sentence? Circle yes or no.',[['I like milk.',0],['big red',1],['We can run.',0],['the dog',1]],YS),
   WR('C. Finish the sentences.',['My name is ________________________.','I like ________________________.']),
   DR('D. Draw yourself. Write your name under it.',80)),
  pg('Sentences Challenge ★★★','Read each question on your own first. A grown-up can help.','Find and fix mistakes in sentences.',
   CH('A. Spot the mistake. Circle right or wrong.',[['i like rice.',1],['We live in Lahore.',0],['my cat is black',1],['Ali and I play.',0]],RW),
   F('B. Fix it.',['sara is my sister → {{Sara is my sister.}}','we go to school → {{We go to school.}}'],1),
   F('C. Put the words in order.',['ball. / a / have / I → {{I have a ball.}}','is / Abbu / tall. → {{Abbu is tall.}}'],1),
   WR('D. Write three sentences about your best day.',[L,L,L]),
   F('E. Fill in the missing capital letters.',['{{L}}ahore is a big city.','{{B}}ilal and {{I}} are friends.'],1)),
  pg('Topic Test: Sentences (1)','A grown-up reads the instructions and marks the test out of 32.','Check capital letters and full stops.',
   SC(32,16,26),
   F('1. Fix the sentence. (6 marks, 2 each)',['i am seven → {{I am seven.}}','my bag is blue → {{My bag is blue.}}','we live in multan → {{We live in Multan.}}'],1),
   CH('2. Circle the right sentence. (4 marks)',[['',['the sky is blue.','The sky is blue.'],1],['',['I can swim.','i can swim'],0],['',['Hina has a cat.','hina has a cat.'],0],['',['we eat rice.','We eat rice.'],1]]),
   F('3. Write the capital letter. (4 marks)',['{{K}}arachi','{{S}}ara','{{I}} am six.','{{M}}onday'],2),
   CH('4. Is it a sentence? Circle yes or no. (4 marks)',[['The cat is fat.',0],['a red',1],['We like tea.',0],['my big',1]],YS)),
  pg('Topic Test: Sentences (2)','Add up your marks from both pages.','Write sentences about me.',
   F('5. Put the words in order. (4 marks, 2 each)',['red. / is / kite / The → {{The kite is red.}}','like / I / school. → {{I like school.}}'],1),
   WR('6. Write three sentences about you. (6 marks)',[L,L,L]),
   CH('7. Spot the mistake. Circle right or wrong. (4 marks)',[['We are happy.',0],['i like dogs.',1],['Sara is my friend',1],['Ali can swim.',0]],RW),
   DR('Draw yourself doing something you like.',90),
   HOW),
  pg('Word Mat: Sentences About Me','Keep this mat on your desk. Read the words together.','Know how to write a good sentence.',
   CN(['writing-hand'],'<b>Capital letter</b> at the start · <b>finger spaces</b> between words · <b>full stop</b> at the end. Names start with a capital: Sara, Lahore.','Sentence rules'),
   CN(['busts-in-silhouette'],'My name is ... · I am ... years old. · I live in ... · I like ... · I can ...','Sentence starters'),
   CN(['right-arrow'],'<b>First</b>, <b>Next</b>, <b>Then</b> and <b>Last</b> put sentences in order.','Order words'),
   CN(['red-heart','thumbs-up','thumbs-down'],'I like ... · I love ... · I do not like ...','Feelings words'),
   CN(['link'],'Join two ideas with <b>and</b>: I like tea <b>and</b> cake. I can run <b>and</b> jump.','Joining word'),
   BK(['sentence','capital letter','full stop','finger space','name','I','and'])),
 ]);
});

/* D135: Grade 1 Urdu Warm-up (urdu) topics 1 to 4 (چھوٹی اشکال، شرارتی نو، مصوّتے، بصری الفاظ).
   Old pages p1 to p12 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end of the subject so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SC20=()=>SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰');
 const SG=['صحیح','غلط'],ZZP=['زبر','زیر','پیش'],HN=['ہاں','نہیں'],HH=['ہے','ہیں'];
 const L='________________________________';

 /* ---- Topic 1: چھوٹی اشکال ---- */
 mo(1,'حروف کی چھوٹی اشکال',
  CH('ب۔ ہر حرف کی صحیح چھوٹی شکل پر دائرہ لگائیں۔',[['پ',['پـ','تـ'],0],['چ',['جـ','چـ'],1],['ش',['شـ','سـ'],0],['گ',['کـ','گـ'],1]]),
  FP('ج۔ تصویر دیکھیں۔ پہلا حرف لکھیں۔ یہ حرف لفظ میں چھوٹی شکل میں جڑا ہے۔',[['butterfly','{{ت}}تلی'],['kite','{{پ}}تنگ'],['lion','{{ش}}یر']],3));
 mo(2,'حروف جوڑ کر لفظ بنائیں',
  FP('ب۔ تصویر دیکھیں۔ حروف جوڑ کر لفظ لکھیں۔',[['chicken','م + ر + غ + ی = {{مرغی}}'],['carrot','گ + ا + ج + ر = {{گاجر}}'],['ship','ج + ہ + ا + ز = {{جہاز}}'],['tomato','ٹ + م + ا + ٹ + ر = {{ٹماٹر}}']],2),
  CH('ج۔ کون سا جوڑ صحیح ہے؟',[['ج + ہ + ا + ز',['جہاز','زاہج'],0],['م + ر + غ + ی',['غرمی','مرغی'],1],['ب + ط + خ',['بطخ','طبخ'],0]]));
 mo(3,'لفظ توڑ کر لکھیں',
  FP('ب۔ تصویر دیکھیں۔ لفظ توڑ کر حروف لکھیں۔',[['mango','آم = {{آ + م}}'],['egg','انڈا = {{ا + ن + ڈ + ا}}'],['duck','بطخ = {{ب + ط + خ}}'],['horse','گھوڑا = {{گ + ھ + و + ڑ + ا}}']],2),
  F('ج۔ رہ جانے والا حرف لکھیں۔',['چمچ = چ + {{م}} + چ','مکان = م + ک + {{ا}} + ن','کھیر = ک + ھ + {{ی}} + ر','گاجر = گ + ا + {{ج}} + ر'],2,1));

 /* ---- Topic 2: شرارتی نو ---- */
 mo(4,'شرارتی نو',
  CH('ج۔ کیا یہ حرف اپنے بعد والے حرف سے جڑتا ہے؟',[['ر',1],['ب',0],['و',1],['م',0]],HN));
 mo(5,'شرارتی نو والے لفظ',
  FP('ج۔ تصویر دیکھیں۔ شرارتی حرف لکھ کر لفظ پورا کریں۔',[['peacock','م{{و}}ر'],['grapes','انگو{{ر}}'],['cloud','با{{د}}ل'],['house','گھ{{ر}}'],['flatbread','{{ر}}وٹی'],['mango','{{آ}}م']],3));
 mo(11,'لفظوں میں شرارتی حروف',
  CH('ج۔ کس لفظ میں کوئی شرارتی حرف نہیں؟ دائرہ لگائیں۔',[['',['کتاب','قلم','دودھ'],1],['',['مچھلی','بادل','گھر'],0]]));

 /* ---- Topic 3: مصوّتے ---- */
 mo(6,'زبر، زیر، پیش',
  F('ب۔ اعراب لگا کر لکھیں۔',['ک + زبر = {{کَ}}','ک + زیر = {{کِ}}','ک + پیش = {{کُ}}'],3,1),
  MA('ج۔ ملائیں۔',['زبر','زیر','پیش'],['حرف کے نیچے چھوٹی لکیر','حرف کے اوپر چھوٹی واؤ','حرف کے اوپر چھوٹی لکیر']));
 mo(7,'اعراب کے مطابق لفظ',
  CH('ب۔ پہلے حرف پر کون سا اعراب ہے؟',[['گُڑیا',2],['چِڑیا',1],['دَروازہ',0]],ZZP),
  FP('ج۔ تصویر دیکھیں۔ اعراب کے ساتھ لفظ لکھیں۔',[['red-heart','{{دِل}}'],['bridge-at-night','{{پُل}}'],['bus','{{بَس}}']],3));
 mo(8,'لمبی آوازیں: ا، و، ی',
  FP('ج۔ تصویر دیکھیں۔ ا، و یا ی لکھیں۔',[['ear','ک{{ا}}ن'],['peacock','م{{و}}ر'],['lion','ش{{ی}}ر']],3),
  SO('د۔ لمبی آواز کے حساب سے لفظ لکھیں۔',['ا','و','ی'],['دال','مور','تیر','کان','پھول','میز'],[0,1,2,0,1,2]));

 /* ---- Topic 4: بصری الفاظ ---- */
 mo(9,'بصری الفاظ',
  CH('ب۔ صحیح لفظ چنیں۔',[['ہم پارک ___ کھیلتے ہیں۔',['میں','ہے'],0],['یہ گاڑی ابو ___ ہے۔',['کی','اور'],0],['آج چھٹی ___ ہے۔',['نہیں','میں'],0]]),
  WR('ج۔ "اور" سے ایک جملہ لکھیں۔',[L]));
 mo(10,'صحیح لفظ چنیں',
  BK(['کا','کی','کے']),
  F('ب۔ ڈبے سے لفظ چن کر لکھیں۔',['یہ علی {{کا}} بستہ ہے۔','یہ سارہ {{کی}} گڑیا ہے۔','یہ احمد {{کے}} جوتے ہیں۔'],2));
 mo(12,'مزید بصری الفاظ',
  CH('ب۔ ہے یا ہیں؟ دائرہ لگائیں۔',[['یہ میرا قلم ___۔',0],['یہ میرے قلم ___۔',1],['بلی سو رہی ___۔',0],['بچے کھیل رہے ___۔',1]],HH));

 /* ---- new pages: Topic 1 ---- */
 addPages(S,'چھوٹی اشکال',[
  pg('آسان مشق ★: چھوٹی اشکال|Short Forms Warm-up ★','بڑے کے ساتھ حروف بولیں، پھر جوڑ کر لفظ بولیں۔','Write easy short forms and join letters into words, with help.',
   CN(['cat','pen'],'حرف آگے والے حرف سے جڑے تو چھوٹا ہو جاتا ہے: ب ← بـ۔ ب + ل + ی = بلی۔','چھوٹی شکل'),
   F('الف۔ چھوٹی شکل لکھیں۔',['ب ← {{بـ}}','پ ← {{پـ}}','م ← {{مـ}}','ک ← {{کـ}}'],2,1),
   TR('ب۔ لفظوں پر لکھیں۔',['بلی','قلم'],4),
   FP('ج۔ تصویر دیکھیں۔ حروف جوڑیں۔',[['cat','ب + ل + ی = {{بلی}}'],['pen','ق + ل + م = {{قلم}}'],['honey-pot','ش + ہ + د = {{شہد}}']],3)),
  pg('مشکل مشق ★★★: چھوٹی اشکال|Short Forms Challenge ★★★','غور سے سوچیں۔ نقطے اور حروف کی ترتیب دیکھیں۔','Check facts about short forms, unjumble letters and count letters.',
   CH('الف۔ صحیح یا غلط؟',[['ب کی چھوٹی شکل بـ ہے۔',0],['چھوٹی شکل میں نقطے ختم ہو جاتے ہیں۔',1],['ن کی چھوٹی شکل نـ ہے۔',0],['پـ پر دو نقطے ہوتے ہیں۔',1]],SG),
   F('ب۔ حروف کی ترتیب ٹھیک کر کے لفظ لکھیں۔',['ق ب س = {{سبق}}','م ل ق = {{قلم}}','د ہ ش = {{شہد}}','ی ل ت ت = {{تتلی}}'],2,1),
   CH('ج۔ لفظ میں کتنے حروف ہیں؟',[['مکان',1],['سبق',0],['مچھلی',2],['شہد',0]],['تین','چار','پانچ'])),
  pg('جانچ: چھوٹی اشکال (۱)|Topic Test: Short Forms (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check short forms and joining letters into words.',
   SC20(),
   F('۱۔ چھوٹی شکل لکھیں۔ (۶ نمبر)',['ت ← {{تـ}}','ج ← {{جـ}}','س ← {{سـ}}','ف ← {{فـ}}','ل ← {{لـ}}','ع ← {{عـ}}'],3,1),
   FP('۲۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',[['kite','پ + ت + ن + گ = {{پتنگ}}'],['butterfly','ت + ت + ل + ی = {{تتلی}}'],['fish','م + چ + ھ + ل + ی = {{مچھلی}}'],['books','ک + ت + ا + ب = {{کتاب}}']],2),
   NO('<b>یاد رکھیں</b><br>اردو دائیں سے بائیں لکھی جاتی ہے۔ جڑنے والا حرف چھوٹا ہو جاتا ہے اور اس کے نقطے وہی رہتے ہیں۔'),
   NO('<b>مشورہ</b><br>لکھنے سے پہلے ہر حرف آہستہ آہستہ بولیں۔')),
  pg('جانچ: چھوٹی اشکال (۲)|Topic Test: Short Forms (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check breaking words into letters and choosing the right join.',
   F('۳۔ لفظ توڑیں۔ (۶ نمبر)',['سبق = {{س + ب + ق}}','بلی = {{ب + ل + ی}}','شہد = {{ش + ہ + د}}','مکان = {{م + ک + ا + ن}}','چمچ = {{چ + م + چ}}','نلکا = {{ن + ل + ک + ا}}'],2,1),
   CH('۴۔ کون سا جوڑ صحیح ہے؟ (۴ نمبر)',[['ق + ل + م',['قلم','ملق'],0],['ب + ک + ر + ی',['کبری','بکری'],1],['س + ی + ب',['سیب','بسی'],0],['چ + ڑ + ی + ا',['ڑچیا','چڑیا'],1]]),
   NO('<b>یاد رکھیں</b><br>لفظ توڑتے وقت ھ کو بھی الگ حرف لکھیں: مچھلی = م + چ + ھ + ل + ی'),
   HOW),
  pg('الفاظ کی تختی: چھوٹی اشکال|Word Mat: Short Forms','یہ تختی سامنے رکھیں۔ ہر حرف اور اس کی چھوٹی شکل بولیں۔','Know the short forms of letters and how they join into words.',
   NO('<span style="font-size:24px">ب بـ · پ پـ · ت تـ · ج جـ · چ چـ · س سـ<br>ش شـ · ک کـ · گ گـ · ل لـ · م مـ · ن نـ<br>ہ ہـ · ی یـ · ع عـ · ف فـ · ق قـ · خ خـ</span>'),
   CN(['cat','pen','honey-pot'],'بلی = ب + ل + ی، قلم = ق + ل + م، شہد = ش + ہ + د۔','جوڑیں'),
   CN(['goat','fish'],'بکری = ب + ک + ر + ی، مچھلی = م + چ + ھ + ل + ی۔','توڑیں'),
   NO('<b>یاد رکھیں</b><br>چھوٹی شکل میں بھی نقطے اتنے ہی رہتے ہیں: پ کے تین نقطے، پـ کے بھی تین۔'),
   BK(['حرف','چھوٹی شکل','پوری شکل','جوڑیں','توڑیں','لفظ']))]);

 /* ---- Topic 2: شرارتی نو ---- */
 addPages(S,'شرارتی نو',[
  pg('آسان مشق ★: شرارتی نو|Naughty Nine Warm-up ★','بڑے کے ساتھ نو حروف بولیں اور گنیں۔','Name and trace the nine letters that never join forward, with help.',
   CN(['door','house'],'یہ نو حروف اپنے بعد والے حرف سے نہیں جڑتے: ا د ڈ ذ ر ڑ ز ژ و۔ انہیں شرارتی نو کہتے ہیں۔','شرارتی نو'),
   TR('الف۔ حروف پر لکھیں۔',['ا د ڈ ذ ر','ڑ ز ژ و'],2),
   CH('ب۔ شرارتی حرف پر دائرہ لگائیں۔',[['',['ر','ب'],0],['',['م','د'],1],['',['و','ک'],0],['',['س','ز'],1]])),
  pg('مشکل مشق ★★★: شرارتی نو|Naughty Nine Challenge ★★★','غور سے سوچیں۔ ہر لفظ کے حروف الگ الگ دیکھیں۔','Check facts, count non-joining letters and find words without them.',
   CH('الف۔ صحیح یا غلط؟',[['ل شرارتی حرف ہے۔',1],['ژ شرارتی حرف ہے۔',0],['شرارتی حرف اپنے سے پہلے والے حرف سے جڑ سکتا ہے۔',0],['دروازہ میں صرف ایک شرارتی حرف ہے۔',1]],SG),
   F('ب۔ گنیں: کتنے شرارتی حروف ہیں؟',['بادل = {{۲}}','زرد = {{۳}}','مور = {{۲}}','کتاب = {{۱}}'],2,1),
   CH('ج۔ کس لفظ میں کوئی شرارتی حرف نہیں؟',[['',['مچھلی','دودھ','انار'],0],['',['رات','قلم','گاڑی'],1],['',['سبق','آم','ڈبہ'],0]])),
  pg('جانچ: شرارتی نو (۱)|Topic Test: Naughty Nine (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check finding the naughty nine and joining words that have them.',
   SC20(),
   {t:'circ',h:'۱۔ شرارتی حروف پر دائرہ لگائیں۔ (۶ نمبر)',items:['ب','ر','ک','و','ل','د','م','ز','ف','ڑ','س','ذ'],correct:['ر','و','د','ز','ڑ','ذ']},
   FP('۲۔ تصویر دیکھیں۔ حروف جوڑ کر لفظ لکھیں۔ (۴ نمبر)',[['cloud','ب + ا + د + ل = {{بادل}}'],['grapes','ا + ن + گ + و + ر = {{انگور}}'],['door','د + ر + و + ا + ز + ہ = {{دروازہ}}'],['flatbread','ر + و + ٹ + ی = {{روٹی}}']],2),
   NO('<b>یاد رکھیں</b><br>شرارتی حرف کے بعد والا حرف الگ سے شروع ہوتا ہے: د + ا + ل = دال')),
  pg('جانچ: شرارتی نو (۲)|Topic Test: Naughty Nine (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check writing the non-joining letters found in words.',
   F('۳۔ ہر لفظ کے شرارتی حروف لکھیں۔ (۶ نمبر)',['مور ← {{و، ر}}','ڈاک ← {{ڈ، ا}}','دال ← {{د، ا}}'],1,1),
   CH('۴۔ کیا یہ حرف اپنے بعد والے حرف سے جڑتا ہے؟ (۴ نمبر)',[['ز',1],['ک',0],['ڈ',1],['ن',0]],HN),
   NO('<b>یاد رکھیں</b><br>شرارتی نو: ا د ڈ ذ ر ڑ ز ژ و'),
   HOW),
  pg('الفاظ کی تختی: شرارتی نو|Word Mat: Naughty Nine','یہ تختی سامنے رکھیں۔ نو حروف بولیں اور لفظوں میں ڈھونڈیں۔','Know the nine non-joining letters and words that use them.',
   NO('<b>شرارتی نو</b><br><span style="font-size:30px">ا &nbsp; د &nbsp; ڈ &nbsp; ذ &nbsp; ر &nbsp; ڑ &nbsp; ز &nbsp; ژ &nbsp; و</span>'),
   CN(['cloud','grapes','door'],'بادل، انگور، دروازہ: ان لفظوں میں شرارتی حروف ہیں۔','مثالیں'),
   NO('<b>کیسے پہچانیں؟</b><br>شرارتی حرف کے بعد اگلا حرف نئی جگہ سے شروع ہوتا ہے: د + ا + ل = دال'),
   CN(['house','peacock'],'گھر میں ر، مور میں و اور ر۔','اور مثالیں'),
   NO('<b>کھیل</b><br>اخبار میں شرارتی حروف ڈھونڈیں، دائرہ لگائیں اور گنیں۔'),
   BK(['شرارتی نو','جڑتا ہے','نہیں جڑتا','آگے','پیچھے','حرف']))]);

 /* ---- Topic 3: مصوّتے ---- */
 addPages(S,'مصوّتے',[
  pg('آسان مشق ★: مصوّتے|Vowel Sounds Warm-up ★','بڑے کے ساتھ آواز بولیں: بَ، بِ، بُ۔ پھر لکھیں۔','Hear, name and trace zabar, zer and pesh, and make long sounds, with help.',
   NO('<span style="font-size:24px"><b>زبر</b>: بَ &nbsp; <b>زیر</b>: بِ &nbsp; <b>پیش</b>: بُ</span>'),
   TR('الف۔ لکھیں اور بولیں۔',['بَ بِ بُ','مَ مِ مُ'],3),
   CH('ب۔ کون سا اعراب ہے؟ دائرہ لگائیں۔',[['سَ',0],['سِ',1],['سُ',2],['کَ',0]],ZZP),
   F('ج۔ ملا کر لکھیں۔',['ب + ا = {{با}}','ب + و = {{بو}}','ب + ی = {{بی}}'],3,1)),
  pg('مشکل مشق ★★★: مصوّتے|Vowel Sounds Challenge ★★★','غور سے پڑھیں۔ اعراب بدلیں تو لفظ بدل جاتا ہے۔','Check facts about vowel marks, choose words and sort long sounds.',
   CH('الف۔ صحیح یا غلط؟',[['زیر کی جگہ حرف کے نیچے ہے۔',0],['پیش کی جگہ حرف کے نیچے ہے۔',1],['دِل میں زیر ہے۔',0],['ب کے ساتھ ا ملائیں تو با بنتا ہے۔',0]],SG),
   CH('ب۔ صحیح لفظ چنیں۔',[['___ ہم پارک گئے تھے۔',['کَل','کُل'],0],['پھول کو ___ بھی کہتے ہیں۔',['گُل','گِل'],0],['میرے ___ پر ٹوپی ہے۔',['سَر','سُر'],0]]),
   F('ج۔ اعراب لگا کر لکھیں۔',['سب (زبر) = {{سَب}}','مل (زیر) = {{مِل}}','گل (پیش) = {{گُل}}','دن (زیر) = {{دِن}}'],2,1)),
  pg('جانچ: مصوّتے (۱)|Topic Test: Vowel Sounds (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check naming vowel marks and blending long sounds.',
   SC20(),
   CH('۱۔ اعراب پہچانیں۔ دائرہ لگائیں۔ (۶ نمبر)',[['بَس',0],['مِل',1],['گُل',2],['کَل',0],['دِن',1],['سُن',2]],ZZP),
   F('۲۔ ملا کر لکھیں۔ (۴ نمبر)',['ک + ا = {{کا}}','ک + و = {{کو}}','ک + ی = {{کی}}','م + ا = {{ما}}'],2,1),
   NO('<b>یاد رکھیں</b><br>زبر اور پیش حرف کے اوپر لگتے ہیں، زیر حرف کے نیچے۔ ا، و، ی سے آواز لمبی ہو جاتی ہے۔')),
  pg('جانچ: مصوّتے (۲)|Topic Test: Vowel Sounds (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check long sounds in picture words and sorting words by vowel mark.',
   FP('۳۔ تصویر دیکھیں۔ ا، و یا ی لکھیں۔ (۶ نمبر)',[['ear','ک{{ا}}ن'],['peacock','م{{و}}ر'],['lion','ش{{ی}}ر'],['nose','ن{{ا}}ک'],['ox','ب{{ی}}ل'],['sun','س{{و}}رج']],3),
   SO('۴۔ پہلے حرف کا اعراب دیکھ کر لفظ لکھیں۔ (۴ نمبر)',ZZP,['بَکری','مِرچ','گُڑیا','قَلَم'],[0,1,2,0]),
   NO('<b>مشورہ</b><br>لفظ آہستہ بولیں اور سنیں کہ آواز کہاں لمبی ہوتی ہے۔'),
   HOW),
  pg('الفاظ کی تختی: مصوّتے|Word Mat: Vowel Sounds','یہ تختی سامنے رکھیں۔ ہر لفظ اعراب کے ساتھ پڑھیں۔','Know zabar, zer and pesh and the long sounds ا، و، ی.',
   NO('<span style="font-size:24px"><b>زبر</b>: بَس · کَل · سَب · بَکری<br><b>زیر</b>: دِل · دِن · مِل · کِتاب<br><b>پیش</b>: گُل · پُل · سُن · مُرغی</span>'),
   CN(['bus','red-heart','rose'],'بَس میں زبر، دِل میں زیر، گُل میں پیش۔','تین اعراب'),
   NO('<b>لمبی آوازیں</b><br>ب + ا = با &nbsp; ب + و = بو &nbsp; ب + ی = بی'),
   CN(['ear','peacock','lion'],'کان میں ا، مور میں و، شیر میں ی۔','لمبی آواز والے لفظ'),
   BK(['زبر','زیر','پیش','اعراب','آواز','مصوّتے']))]);

 /* ---- Topic 4: بصری الفاظ ---- */
 addPages(S,'بصری الفاظ',[
  pg('آسان مشق ★: بصری الفاظ|Sight Words Warm-up ★','بڑے کے ساتھ ہر لفظ پڑھیں۔ دیکھتے ہی پہچاننے کی کوشش کریں۔','Read, trace and use easy sight words, with help.',
   CN(['eyes','open-book'],'کچھ لفظ ہم بار بار پڑھتے ہیں۔ انہیں دیکھتے ہی پہچانیں: ہے، ہیں، میں، اور، کی، کا، یہ، وہ۔','بصری الفاظ'),
   TR('الف۔ لفظوں پر لکھیں۔',['یہ وہ','ہے اور'],3),
   CH('ب۔ بڑے لفظ بولیں۔ اس لفظ پر دائرہ لگائیں۔',[['"اور"',['اور','ہے'],0],['"میں"',['کی','میں'],1],['"وہ"',['وہ','یہ'],0]]),
   DR('ج۔ اپنی پسندیدہ چیز بنائیں اور لکھیں: یہ میرا ______ ہے۔',70)),
  pg('مشکل مشق ★★★: بصری الفاظ|Sight Words Challenge ★★★','غور سے پڑھیں۔ جملے کی غلطی تلاش کریں۔','Spot mistakes with sight words and build sentences.',
   CH('الف۔ صحیح یا غلط؟',[['"یہ میرے جوتے ہیں۔" ٹھیک جملہ ہے۔',0],['"یہ میرا گڑیا ہے۔" ٹھیک جملہ ہے۔',1],['"وہ" دور والی چیز کے لیے آتا ہے۔',0],['"یہ" دور والی چیز کے لیے آتا ہے۔',1]],SG),
   F('ب۔ غلطی ٹھیک کر کے جملہ لکھیں۔',['یہ علی کی بستہ ہے۔ ← {{یہ علی کا بستہ ہے۔}}','بچے کھیل رہا ہے۔ ← {{بچے کھیل رہے ہیں۔}}'],1),
   F('ج۔ لفظوں کو ترتیب دے کر جملہ بنائیں۔',['ہے / یہ / قلم / میرا ← {{یہ میرا قلم ہے۔}}','دوست / اور / علی / ہیں / سارہ ← {{علی اور سارہ دوست ہیں۔}}'],1),
   WR('د۔ "نہیں" سے ایک جملہ لکھیں۔',[L])),
  pg('جانچ: بصری الفاظ (۱)|Topic Test: Sight Words (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check using sight words in sentences.',
   SC20(),
   BK(['ہے','ہیں','اور','میں','کی','وہ']),
   F('۱۔ ڈبے سے لفظ چن کر جملہ پورا کریں۔ (۶ نمبر)',['بلی کمرے {{میں}} ہے۔','امی {{اور}} ابو بازار گئے۔','یہ زینب {{کی}} گڑیا ہے۔','{{وہ}} اونچا درخت ہے۔','آج موسم اچھا {{ہے}}۔','پھول بہت پیارے {{ہیں}}۔'],2),
   CH('۲۔ ہے یا ہیں؟ دائرہ لگائیں۔ (۴ نمبر)',[['یہ میرا بستہ ___۔',0],['یہ میرے دوست ___۔',1],['چاند چمک رہا ___۔',0],['بچے سو رہے ___۔',1]],HH)),
  pg('جانچ: بصری الفاظ (۲)|Topic Test: Sight Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check کا، کی، کے and choosing correct sentences.',
   BK(['کا','کی','کے']),
   F('۳۔ کا، کی یا کے لکھیں۔ (۶ نمبر)',['یہ احمد {{کا}} قلم ہے۔','یہ امی {{کی}} کتاب ہے۔','یہ دادا {{کے}} جوتے ہیں۔','یہ گائے {{کا}} بچھڑا ہے۔','یہ علی {{کی}} ٹوپی ہے۔','یہ سارہ {{کے}} کھلونے ہیں۔'],2),
   CH('۴۔ صحیح جملہ چنیں۔ (۴ نمبر)',[['',['یہ میرا گھر ہے۔','یہ میری گھر ہے۔'],0],['',['وہ دونوں بھائی ہے۔','وہ دونوں بھائی ہیں۔'],1],['',['میں سکول جاتا ہوں۔','میں سکول جاتا ہے۔'],0],['',['یہ نہیں میری کتاب ہے۔','یہ میری کتاب نہیں ہے۔'],1]]),
   HOW),
  pg('الفاظ کی تختی: بصری الفاظ|Word Mat: Sight Words','یہ تختی سامنے رکھیں۔ ہر لفظ دیکھتے ہی پڑھیں۔','Know common Urdu sight words and how to use them.',
   NO('<span style="font-size:28px">ہے · ہیں · میں · اور · کی · کا · کے<br>یہ · وہ · نہیں · میرا · میری · میرے</span>'),
   CN(['house','school'],'یہ میرا گھر ہے۔ وہ میرا سکول ہے۔ پاس کے لیے یہ، دور کے لیے وہ۔','یہ اور وہ'),
   NO('<b>کا، کی، کے</b><br>علی کا قلم · علی کی کتاب · علی کے جوتے'),
   NO('<b>ہے یا ہیں؟</b><br>ایک: بچہ کھیل رہا ہے۔ &nbsp; بہت: بچے کھیل رہے ہیں۔'),
   NO('<b>نہیں</b><br>یہ میری کتاب نہیں ہے۔ آج بارش نہیں ہو رہی۔'),
   BK(['بصری الفاظ','جملہ','ہے','ہیں','کا','کی','کے']))]);
});

/* D136: Grade 1 Urdu Warm-up (urdu) topics 5 to 8 (واحد اور جمع، نظم: بچے کی دعا، کہانی پڑھیں، جملے بنائیں).
   Old pages p13 to p24 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end of the subject so no page number moves. Poem lines only the four already on p16 (Allama Iqbal). All exercises original. */
DEPTH.push(({addPages})=>{const S='urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']);
 const SC20=()=>NO('نمبر: ______ / ۲۰ &nbsp; ★ ۰ سے ۹: اور مشق کریں &nbsp; ★★ ۱۰ سے ۱۵: اچھا کام &nbsp; ★★★ ۱۶ سے ۲۰: شاباش!');
 const SG=['صحیح','غلط'],WJ=['واحد','جمع'];
 const L='________________________________';
 const POEM='لب پہ آتی ہے دعا بن کے تمنا میری\nزندگی شمع کی صورت ہو خدایا میری\n\nدور دنیا کا مرے دم سے اندھیرا ہو جائے\nہر جگہ میرے چمکنے سے اجالا ہو جائے\n\n(علامہ محمد اقبال)';

 /* ---- Topic 5: واحد اور جمع ---- */
 mo(13,'جمع لکھیں',
  CN(['books','cat'],'ایک چیز ہو تو واحد، ایک سے زیادہ ہوں تو جمع۔ ا والے لفظ ے بن جاتے ہیں: لڑکا ← لڑکے۔ ی والے لفظوں میں اں لگتا ہے: بلی ← بلیاں۔','واحد اور جمع'),
  FP('ب۔ تصویر دیکھیں۔ جمع لکھیں۔',[['banana','کیلا ← {{کیلے}}'],['egg','انڈا ← {{انڈے}}'],['fish','مچھلی ← {{مچھلیاں}}'],['kite','پتنگ ← {{پتنگیں}}'],['billed-cap','ٹوپی ← {{ٹوپیاں}}'],['horse','گھوڑا ← {{گھوڑے}}']],3),
  F('ج۔ واحد لکھیں۔',['گاڑیاں ← {{گاڑی}}','جوتے ← {{جوتا}}','راتیں ← {{رات}}','لڑکیاں ← {{لڑکی}}'],2,1));
 mo(14,'ایک یا بہت؟',
  F('ب۔ گن کر لکھیں۔',['ایک کیلا، دو {{کیلے}}','ایک روٹی، تین {{روٹیاں}}','ایک کتاب، چار {{کتابیں}}'],3,1),
  SO('ج۔ جمع کیسے بنی؟ لفظ صحیح خانے میں لکھیں۔',['ے','یاں','یں'],['لڑکے','بلیاں','میزیں','کمرے','گاڑیاں','کتابیں'],[0,1,2,0,1,2]));
 mo(15,'جملہ مکمل کریں',
  CH('ب۔ صحیح لفظ چنیں۔',[['باغ میں بہت سے ___ ہیں۔',['پھول','پھولیں'],0],['امی نے چار ___ پکائیں۔',['روٹیاں','روٹی'],0],['یہ میرا ___ ہے۔',['کمرہ','کمرے'],0]]),
  BK(['جوتے','گڑیاں','لڑکا']),
  F('ج۔ ڈبے سے لفظ چن کر جملہ پورا کریں۔',['میرے نئے {{جوتے}} کالے ہیں۔','ایک {{لڑکا}} کرکٹ کھیل رہا ہے۔','زینب کے پاس دو {{گڑیاں}} ہیں۔'],1));

 /* ---- Topic 6: نظم: بچے کی دعا ---- */
 mo(16,'نظم پڑھیں',
  F('ب۔ نظم دیکھ کر خالی جگہ پُر کریں۔',['لب پہ آتی ہے {{دعا}} بن کے تمنا میری','زندگی {{شمع}} کی صورت ہو خدایا میری','ہر جگہ میرے چمکنے سے {{اجالا}} ہو جائے'],1));
 mo(17,'مشکل الفاظ',
  BK(['شمع','اجالا','تمنا']),
  F('ب۔ ڈبے سے لفظ چن کر جملہ پورا کریں۔',['بجلی گئی تو امی نے {{شمع}} جلائی۔','صبح سورج نکلا تو {{اجالا}} ہو گیا۔','میری {{تمنا}} ہے کہ میں ڈاکٹر بنوں۔'],1),
  CH('ج۔ صحیح معنی چنیں۔',[['لب',['ہونٹ','آنکھ'],0],['اجالا',['روشنی','بارش'],0],['شمع',['موم بتی','پتنگ'],0]]));
 mo(18,'متضاد',
  FP('ب۔ تصویر دیکھیں۔ متضاد لکھیں۔',[['full-moon','رات ← {{دن}}'],['elephant','بڑا ← {{چھوٹا}}'],['smiling-face','خوش ← {{اداس}}'],['up-arrow','اوپر ← {{نیچے}}']],2),
  MA('ج۔ متضاد ملائیں۔',['اچھا','آنا','گرم','نیا'],['ٹھنڈا','پرانا','برا','جانا']));

 /* ---- Topic 7: کہانی پڑھیں ---- */
 mo(19,'پیاسا کوا',
  CY('ب۔ کہانی کی ترتیب دیکھیں۔ خالی جگہ پُر کریں۔',[['bird','کوا {{پیاسا}} تھا'],['amphora','اسے ایک {{گھڑا}} ملا'],['rock','اس نے {{کنکر}} ڈالے'],['droplet','پانی {{اوپر}} آ گیا']]),
  CH('ج۔ صحیح جواب چنیں۔',[['گھڑے میں پانی کتنا تھا؟',['تھوڑا سا','بہت زیادہ'],0],['پانی پی کر کوے نے کیا کیا؟',['اڑ گیا','سو گیا'],0]]));
 mo(20,'صحیح یا غلط',
  CH('ب۔ صحیح یا غلط؟',[['پانی اوپر آ گیا۔',0],['کوے نے گھڑے میں پتے ڈالے۔',1],['کوا ہوشیار تھا۔',0]],SG),
  F('ج۔ جواب لکھیں۔',['پانی اوپر کیسے آیا؟ {{کنکر ڈالنے سے}}','کوا پانی پی کر کہاں گیا؟ {{اڑ گیا}}'],1),
  WR('د۔ اس کہانی سے ہمیں کیا سبق ملتا ہے؟',[L]));
 mo(21,'ترتیب',
  PA('حامد نے گملے میں ایک بیج بویا۔ اس نے روز پانی دیا۔ کچھ دن بعد ننھا پودا نکلا۔ پھر اس پر ایک پیلا پھول کھلا۔'),
  CY('ب۔ حامد کا پودا۔ ترتیب سے خالی جگہ پُر کریں۔',[['seedling','حامد نے {{بیج}} بویا'],['droplet','روز {{پانی}} دیا'],['potted-plant','ننھا {{پودا}} نکلا'],['sunflower','پیلا {{پھول}} کھلا']]),
  F('ج۔ ترتیب سے نمبر دیں۔',['پیلا پھول کھلا۔ {{۴}}','حامد نے بیج بویا۔ {{۱}}','ننھا پودا نکلا۔ {{۳}}','حامد نے روز پانی دیا۔ {{۲}}'],2,1));

 /* ---- Topic 8: جملے بنائیں ---- */
 mo(22,'لفظ جوڑیں',
  CN(['open-book','writing-hand'],'جملہ کئی لفظوں سے مل کر بنتا ہے۔ کام والا لفظ آخر میں آتا ہے اور جملے کے آخر میں ۔ لگتا ہے: میں پانی پیتا ہوں۔','جملہ'),
  F('ب۔ لفظ جوڑ کر جملہ لکھیں۔',['بلی / دودھ / پیتی ہے ← {{بلی دودھ پیتی ہے۔}}','آسمان / نیلا / ہے ← {{آسمان نیلا ہے۔}}','ہم / پارک / جاتے ہیں ← {{ہم پارک جاتے ہیں۔}}'],1),
  CH('ج۔ صحیح جملہ چنیں۔',[['',['میں سکول جاتا ہوں۔','سکول میں ہوں جاتا۔'],0],['',['ہے یہ گھر میرا۔','یہ میرا گھر ہے۔'],1]]));
 mo(23,'خالی جگہ',
  FP('ب۔ تصویر دیکھیں۔ جملہ پورا کریں۔',[['cat','بلی {{دودھ}} پیتی ہے۔'],['bird','چڑیا {{اڑتی}} ہے۔'],['sun','{{سورج}} چمکتا ہے۔'],['cow','گائے {{گھاس}} کھاتی ہے۔']],2),
  CH('ج۔ صحیح لفظ چنیں۔',[['مچھلی پانی میں ___ ہے۔',['تیرتی','اڑتی'],0],['ہم کان سے ___ ہیں۔',['سنتے','دیکھتے'],0]]));
 mo(24,'اپنا جملہ',
  WR('ب۔ ہر لفظ سے ایک جملہ لکھیں۔',['سکول: ______________________','پھول: ______________________','پانی: ______________________']),
  FP('ج۔ تصویر دیکھیں۔ ایک جملہ لکھیں۔',[['kite','{{پتنگ اڑ رہی ہے۔}}'],['soccer-ball','{{یہ گیند ہے۔}}']],1),
  DR('د۔ اپنے گھر کی تصویر بنائیں اور ایک جملہ لکھیں۔',90));

 /* ---- new pages: Topic 5 ---- */
 addPages(S,'واحد اور جمع',[
  pg('آسان مشق ★: واحد اور جمع|One and Many Warm-up ★','بڑے کے ساتھ چیزیں گنیں اور بولیں: ایک یا بہت۔','Say and write easy plurals, with help.',
   CN(['books','cat'],'ایک چیز = واحد۔ بہت سی چیزیں = جمع۔ کتاب ← کتابیں، بلی ← بلیاں۔','واحد اور جمع'),
   FP('الف۔ تصویر دیکھیں۔ جمع لکھیں۔',[['banana','کیلا ← {{کیلے}}'],['egg','انڈا ← {{انڈے}}'],['cat','بلی ← {{بلیاں}}'],['books','کتاب ← {{کتابیں}}']],2),
   CH('ب۔ ایک یا بہت؟ دائرہ لگائیں۔',[['کیلے',1],['بلی',0],['انڈے',1],['کتاب',0]],WJ)),
  pg('مشکل مشق ★★★: واحد اور جمع|One and Many Challenge ★★★','غور سے سوچیں۔ لفظ کا آخری حرف دیکھیں۔','Check facts, fix plural mistakes and sort plurals by ending.',
   CH('الف۔ صحیح یا غلط؟',[['گھوڑا کی جمع گھوڑے ہے۔',0],['پھول کی جمع پھولیں ہے۔',1],['ٹوپی کی جمع ٹوپیاں ہے۔',0],['میز کی جمع میزے ہے۔',1]],SG),
   F('ب۔ غلطی ٹھیک کر کے جملہ لکھیں۔',['میرے پاس دو کتاب ہیں۔ ← {{میرے پاس دو کتابیں ہیں۔}}','باغ میں بہت سی چڑیا ہیں۔ ← {{باغ میں بہت سی چڑیاں ہیں۔}}'],1),
   SO('ج۔ جمع کیسے بنی؟ لفظ صحیح خانے میں لکھیں۔',['ے','یاں','یں'],['گھوڑے','گاڑیاں','راتیں','جوتے','روٹیاں','آنکھیں'],[0,1,2,0,1,2])),
  pg('جانچ: واحد اور جمع (۱)|Topic Test: One and Many (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check writing plurals and telling one from many.',
   SC20(),
   F('۱۔ جمع لکھیں۔ (۶ نمبر)',['لڑکی ← {{لڑکیاں}}','جوتا ← {{جوتے}}','بات ← {{باتیں}}','گڑیا ← {{گڑیاں}}','کمرہ ← {{کمرے}}','گیند ← {{گیندیں}}'],2,1),
   CH('۲۔ واحد یا جمع؟ دائرہ لگائیں۔ (۴ نمبر)',[['مچھلیاں',1],['پنکھا',0],['آنکھیں',1],['ٹوپی',0]],WJ),
   NO('<b>یاد رکھیں</b><br>ا ← ے (لڑکا، لڑکے) &nbsp; ی ← یاں (بلی، بلیاں) &nbsp; اور کئی لفظوں میں یں لگتا ہے (کتاب، کتابیں)۔')),
  pg('جانچ: واحد اور جمع (۲)|Topic Test: One and Many (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check writing singulars and using plurals in sentences.',
   F('۳۔ واحد لکھیں۔ (۶ نمبر)',['کتابیں ← {{کتاب}}','لڑکے ← {{لڑکا}}','بلیاں ← {{بلی}}','انڈے ← {{انڈا}}','راتیں ← {{رات}}','روٹیاں ← {{روٹی}}'],2,1),
   CH('۴۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['میز پر تین ___ ہیں۔',['کتابیں','کتاب'],0],['یہ ایک ___ ہے۔',['گھوڑے','گھوڑا'],1],['آسمان پر بہت سے ___ ہیں۔',['تارے','تارا'],0],['میرے پاس ایک ___ ہے۔',['گڑیاں','گڑیا'],1]]),
   NO('<b>یاد رکھیں</b><br>کچھ لفظ جمع میں نہیں بدلتے: ایک پھول، دو پھول۔ ایک درخت، بہت سے درخت۔'),
   HOW),
  pg('الفاظ کی تختی: واحد اور جمع|Word Mat: One and Many','یہ تختی سامنے رکھیں۔ ہر لفظ کی جمع بولیں۔','Know how Urdu words change from one to many.',
   NO('<span style="font-size:22px"><b>ا ← ے</b>: لڑکا لڑکے · کیلا کیلے · انڈا انڈے · کمرہ کمرے<br><b>ی ← یاں</b>: بلی بلیاں · لڑکی لڑکیاں · روٹی روٹیاں · چڑیا چڑیاں<br><b>یں</b>: کتاب کتابیں · میز میزیں · رات راتیں · گیند گیندیں</span>'),
   CN(['banana','egg','fish'],'ایک کیلا، دو کیلے۔ ایک انڈا، تین انڈے۔ ایک مچھلی، بہت سی مچھلیاں۔','گن کر بولیں'),
   NO('<b>جو نہیں بدلتے</b><br>پھول · درخت · گھر · قلم · سیب · آم'),
   CN(['cat','books'],'یہ بلی ہے۔ یہ بلیاں ہیں۔ ایک کے ساتھ ہے، بہت کے ساتھ ہیں۔','ہے اور ہیں'),
   BK(['واحد','جمع','ایک','بہت','ہے','ہیں']))]);

 /* ---- Topic 6: نظم ---- */
 addPages(S,'نظم: بچے کی دعا',[
  pg('آسان مشق ★: نظم|Poem Warm-up ★','بڑے کے ساتھ نظم پڑھیں۔ ہر سطر دو بار دہرائیں۔','Read the poem with help and learn three key words.',
   PA(POEM),
   FP('الف۔ تصویر دیکھیں۔ ڈبے سے لفظ لکھیں۔',[['candle','{{شمع}}'],['mouth','{{لب}}'],['sun','{{اجالا}}']],3),
   BK(['شمع','لب','اجالا']),
   CH('ب۔ صحیح جواب چنیں۔',[['شمع کیا دیتی ہے؟',['روشنی','پانی'],0]])),
  pg('مشکل مشق ★★★: نظم|Poem Challenge ★★★','نظم غور سے پڑھیں۔ پھر سوچ کر جواب دیں۔','Check facts, complete lines and think about the poem\'s message.',
   PA(POEM),
   CH('الف۔ صحیح یا غلط؟',[['بچہ شمع کی طرح روشنی دینا چاہتا ہے۔',0],['بچہ دنیا میں اندھیرا چاہتا ہے۔',1],['اجالا کا مطلب روشنی ہے۔',0],['یہ نظم اسماعیل میرٹھی نے لکھی۔',1]],SG),
   F('ب۔ سطر پوری کریں۔',['زندگی شمع کی صورت ہو {{خدایا}} میری','دور دنیا کا مرے دم سے {{اندھیرا}} ہو جائے'],1)),
  pg('جانچ: نظم (۱)|Topic Test: Poem (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading and understanding the poem.',
   SC20(),
   PA(POEM),
   F('۱۔ خالی جگہ پُر کریں۔ (۴ نمبر)',['لب پہ آتی ہے {{دعا}} بن کے {{تمنا}} میری','ہر جگہ میرے {{چمکنے}} سے {{اجالا}} ہو جائے'],1),
   CH('۲۔ صحیح جواب چنیں۔ (۳ نمبر)',[['شاعر کون ہیں؟',['علامہ اقبال','حفیظ جالندھری'],0],['زندگی کس کی طرح ہو؟',['شمع کی','پھول کی'],0],['کس کا اندھیرا دور ہو؟',['دنیا کا','گھر کا'],0]])),
  pg('جانچ: نظم (۲)|Topic Test: Poem (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check word meanings and opposites from the poem.',
   MA('۳۔ لفظ کو معنی سے ملائیں۔ (۴ نمبر)',['لب','تمنا','شمع','اجالا'],['روشنی','ہونٹ','موم بتی','خواہش']),
   F('۴۔ متضاد لکھیں۔ (۶ نمبر)',['اندھیرا ← {{اجالا}}','دور ← {{نزدیک}}','دن ← {{رات}}','اوپر ← {{نیچے}}','خوش ← {{اداس}}','بڑا ← {{چھوٹا}}'],3,1),
   CH('۵۔ صحیح جواب چنیں۔ (۳ نمبر)',[['لب پر کیا آتی ہے؟',['دعا','بات'],0],['کیا دور ہو جائے؟',['اندھیرا','اجالا'],0],['ہر جگہ کیا ہو جائے؟',['اجالا','اندھیرا'],0]]),
   HOW),
  pg('الفاظ کی تختی: نظم|Word Mat: Poem','یہ تختی سامنے رکھیں۔ نظم پڑھیں اور ہر لفظ کا مطلب بولیں۔','Know the poem\'s lines, word meanings and opposites.',
   PA(POEM),
   NO('<span style="font-size:22px"><b>لب</b> = ہونٹ · <b>تمنا</b> = خواہش · <b>شمع</b> = موم بتی · <b>اجالا</b> = روشنی</span>'),
   CN(['candle','sun'],'شمع اندھیرے میں روشنی دیتی ہے۔ اندھیرا کا متضاد اجالا ہے۔','شمع کی طرح'),
   NO('<b>متضاد</b><br>اندھیرا ← اجالا · دور ← نزدیک · دن ← رات · خوش ← اداس'),
   BK(['نظم','شاعر','شعر','سطر','معنی','متضاد']))]);

 /* ---- Topic 7: کہانی پڑھیں ---- */
 addPages(S,'کہانی پڑھیں',[
  pg('آسان مشق ★: کہانی|Story Warm-up ★','بڑے کے ساتھ کہانی پڑھیں۔ ہر جملے پر انگلی رکھیں۔','Read a very short story with help and answer simple questions.',
   PA('ایک بلی تھی۔ وہ بھوکی تھی۔ امی نے اسے دودھ دیا۔ بلی نے دودھ پیا اور سو گئی۔'),
   FP('الف۔ تصویر دیکھیں۔ جواب لکھیں۔',[['cat','کہانی میں کون تھی؟ {{بلی}}'],['glass-of-milk','بلی نے کیا پیا؟ {{دودھ}}'],['sleeping-face','پھر بلی نے کیا کیا؟ {{سو گئی}}']],1),
   CY('ب۔ کہانی کی ترتیب۔ خالی جگہ پُر کریں۔',[['cat','بلی {{بھوکی}} تھی'],['glass-of-milk','امی نے {{دودھ}} دیا'],['sleeping-face','بلی {{سو}} گئی']])),
  pg('مشکل مشق ★★★: کہانی|Story Challenge ★★★','کہانی غور سے پڑھیں۔ جواب کہانی سے ڈھونڈیں۔','Read a longer story, check facts, answer why questions and find the lesson.',
   PA('ایک ننھی بطخ تالاب کے کنارے رہتی تھی۔ ایک دن وہ تتلی کے پیچھے دور چلی گئی اور راستہ بھول گئی۔ وہ رونے لگی۔ ایک مرغی نے اسے دیکھا اور تالاب تک پہنچا دیا۔ بطخ نے مرغی کا شکریہ ادا کیا اور کہا: "اب میں امی کو بتائے بغیر دور نہیں جاؤں گی۔"'),
   CH('الف۔ صحیح یا غلط؟',[['بطخ تالاب کے کنارے رہتی تھی۔',0],['بطخ مرغی کے پیچھے گئی۔',1],['مرغی نے بطخ کی مدد کی۔',0],['بطخ نے شکریہ ادا نہیں کیا۔',1]],SG),
   F('ب۔ جواب لکھیں۔',['بطخ راستہ کیوں بھولی؟ {{وہ تتلی کے پیچھے دور چلی گئی۔}}','بطخ کو گھر کس نے پہنچایا؟ {{مرغی نے}}'],1),
   WR('ج۔ اس کہانی کا سبق ایک جملے میں لکھیں۔',[L])),
  pg('جانچ: کہانی (۱)|Topic Test: Story (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading a new story and answering questions.',
   SC20(),
   PA('احمد اور ابو چھت پر گئے۔ ابو نے لال پتنگ اڑائی۔ ہوا تیز تھی اور پتنگ بہت اونچی گئی۔ اچانک ڈور ٹوٹ گئی اور پتنگ ایک درخت پر اٹک گئی۔ احمد اداس ہو گیا۔ ابو نے اسے نئی پتنگ دلا دی اور احمد خوش ہو گیا۔'),
   F('۱۔ جواب لکھیں۔ (۶ نمبر)',['ابو نے کس رنگ کی پتنگ اڑائی؟ {{لال}}','ہوا کیسی تھی؟ {{تیز}}','پتنگ کہاں اٹکی؟ {{درخت پر}}'],1),
   CH('۲۔ صحیح یا غلط؟ (۴ نمبر)',[['احمد اور ابو پارک گئے۔',1],['ڈور ٹوٹ گئی۔',0],['احمد اداس ہو گیا۔',0],['ابو نے کچھ نہیں دلایا۔',1]],SG)),
  pg('جانچ: کہانی (۲)|Topic Test: Story (2)','دونوں صفحوں کے نمبر جمع کریں۔ کہانی پچھلے صفحے پر ہے۔','Check ordering story events and writing about the story.',
   F('۳۔ ترتیب سے نمبر دیں۔ (۴ نمبر)',['پتنگ درخت پر اٹک گئی۔ {{۳}}','احمد اور ابو چھت پر گئے۔ {{۱}}','ابو نے نئی پتنگ دلائی۔ {{۴}}','ابو نے لال پتنگ اڑائی۔ {{۲}}'],1,1),
   CH('۴۔ صحیح جواب چنیں۔ (۲ نمبر)',[['پتنگ کس چیز سے بندھی تھی؟',['ڈور','رسی'],0],['آخر میں احمد کیسا تھا؟',['خوش','اداس'],0]]),
   WR('۵۔ احمد اداس کیوں ہوا؟ کہانی کا ایک اچھا نام بھی لکھیں۔ (۴ نمبر)',['احمد اداس ہوا کیونکہ ____________________','کہانی کا نام: ____________________']),
   HOW),
  pg('الفاظ کی تختی: کہانی|Word Mat: Reading a Story','یہ تختی سامنے رکھیں۔ کہانی پڑھ کر یہ سوال پوچھیں۔','Know the question words and the parts of a story.',
   NO('<span style="font-size:22px"><b>کون؟</b> کہانی میں کون ہے؟ · <b>کیا؟</b> کیا ہوا؟<br><b>کہاں؟</b> کس جگہ؟ · <b>کب؟</b> کس وقت؟<br><b>کیوں؟</b> کس وجہ سے؟ · <b>کیسے؟</b> کس طرح؟</span>'),
   CN(['bird','amphora','rock'],'شروع: کوا پیاسا تھا۔ درمیان: اس نے کنکر ڈالے۔ آخر: اس نے پانی پیا۔','کہانی کے تین حصے'),
   NO('<b>ترتیب کے لفظ</b><br>پہلے · پھر · اس کے بعد · آخر میں'),
   NO('<b>سبق</b><br>ہر کہانی کچھ سکھاتی ہے: پیاسا کوا سکھاتا ہے کہ عقل سے کام لو۔'),
   BK(['کہانی','سوال','جواب','ترتیب','سبق','کون','کیا','کہاں']))]);

 /* ---- Topic 8: جملے بنائیں ---- */
 addPages(S,'جملے بنائیں',[
  pg('آسان مشق ★: جملے|Sentences Warm-up ★','بڑے کے ساتھ جملہ پہلے بولیں، پھر لکھیں۔','Join two or three words into short sentences, with help.',
   CN(['writing-hand','open-book'],'لفظ ملا کر جملہ بنتا ہے۔ جملے کے آخر میں ۔ لگائیں: یہ گھر ہے۔','جملہ'),
   FP('الف۔ تصویر دیکھیں۔ جملہ پورا کریں۔',[['house','یہ {{گھر}} ہے۔'],['dog','یہ {{کتا}} ہے۔'],['red-apple','یہ {{سیب}} ہے۔'],['deciduous-tree','یہ {{درخت}} ہے۔']],2),
   F('ب۔ لفظ جوڑ کر جملہ لکھیں۔',['یہ / قلم / ہے ← {{یہ قلم ہے۔}}','وہ / چاند / ہے ← {{وہ چاند ہے۔}}'],1),
   TR('ج۔ جملے پر لکھیں۔',['یہ میرا گھر ہے۔'],2)),
  pg('مشکل مشق ★★★: جملے|Sentences Challenge ★★★','غور سے پڑھیں۔ لفظوں کی جگہ اور ۔ دیکھیں۔','Check sentences, fix word order and build longer sentences.',
   CH('الف۔ کیا یہ جملہ ٹھیک ہے؟',[['بچے پارک میں کھیلتے ہیں۔',0],['پیتی ہے بلی دودھ۔',1],['آج بارش ہو رہی ہے۔',0],['میں کتاب پڑھتی ہوں',1]],['ٹھیک','غلط']),
   F('ب۔ جملہ ٹھیک کر کے لکھیں۔',['کھاتا ہے آم علی۔ ← {{علی آم کھاتا ہے۔}}','سورج ہے چمکتا۔ ← {{سورج چمکتا ہے۔}}'],1),
   F('ج۔ لفظ جوڑ کر لمبا جملہ بنائیں۔',['امی / بازار / سے / سبزی / لائیں ← {{امی بازار سے سبزی لائیں۔}}','میں / اور / بھائی / کرکٹ / کھیلتے ہیں ← {{میں اور بھائی کرکٹ کھیلتے ہیں۔}}'],1),
   WR('د۔ "اور" سے ایک جملہ لکھیں۔',[L])),
  pg('جانچ: جملے (۱)|Topic Test: Sentences (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check ordering words into sentences and filling gaps.',
   SC20(),
   F('۱۔ لفظ جوڑ کر جملہ لکھیں۔ (۶ نمبر)',['گائے / دودھ / دیتی ہے ← {{گائے دودھ دیتی ہے۔}}','ہم / سکول / جاتے ہیں ← {{ہم سکول جاتے ہیں۔}}','پھول / پیارا / ہے ← {{پھول پیارا ہے۔}}'],1),
   BK(['پانی','دانہ','کتاب','گیند']),
   F('۲۔ ڈبے سے لفظ چن کر جملہ پورا کریں۔ (۴ نمبر)',['چڑیا {{دانہ}} چگتی ہے۔','میں {{کتاب}} پڑھتا ہوں۔','بچہ {{گیند}} سے کھیلتا ہے۔','مچھلی {{پانی}} میں رہتی ہے۔'],1)),
  pg('جانچ: جملے (۲)|Topic Test: Sentences (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check choosing correct sentences and writing your own.',
   CH('۳۔ صحیح جملہ چنیں۔ (۴ نمبر)',[['',['یہ میری کتاب ہے۔','کتاب ہے یہ میری۔'],0],['',['چمکتا چاند ہے۔','چاند چمکتا ہے۔'],1],['',['ہم کھانا کھاتے ہیں۔','کھاتے ہم کھانا ہیں۔'],0],['',['بستہ میرا ہے نیا۔','میرا بستہ نیا ہے۔'],1]]),
   WR('۴۔ ہر لفظ سے ایک جملہ لکھیں۔ (۶ نمبر)',['بارش: ______________________','دوست: ______________________','پھول: ______________________']),
   NO('یاد رکھیں: جملے کے آخر میں ۔ لگائیں۔'),
   HOW),
  pg('الفاظ کی تختی: جملے|Word Mat: Sentences','یہ تختی سامنے رکھیں۔ ان لفظوں سے جملے بنائیں۔','Know sentence starters, joining words and how a sentence ends.',
   NO('<span style="font-size:22px"><b>جملہ شروع کریں</b>: یہ · وہ · میں · ہم · میرا · میری</span>'),
   CN(['cat','glass-of-milk'],'بلی دودھ پیتی ہے۔ پہلے کون، پھر کیا، آخر میں کام۔','جملے کی ترتیب'),
   NO('<b>جوڑنے والے لفظ</b><br>اور · پھر · لیکن'),
   NO('<b>جملے کا آخر</b><br>جملہ ہمیشہ ۔ پر ختم ہوتا ہے: آج موسم اچھا ہے۔'),
   CN(['house','school'],'یہ میرا گھر ہے۔ وہ میرا سکول ہے۔','مثالیں'),
   BK(['جملہ','لفظ','ترتیب','۔','اور','پھر']))]);
});

/* D137: Grade 1 Islamiat (g1-islamiat) topics 1 to 4 (Kalima and Bismillah; Pillars of Islam; Good manners; Allah's beautiful names).
   Facts only from the Single National Curriculum Class 1 Islamiat (FDE Class 1 instructional guide): Allah is One and the Creator of everything,
   His creations, being grateful and asking only Allah for help, prophets sent to guide people (first Hazrat Adam (AS), last Hazrat Muhammad (PBUH)),
   the Prophet's birth in Makkah and his parents, the mosque, the azan and Hazrat Bilal (RA), Namaz as a basic pillar, the five prayers, purity for prayer,
   salam as a Sunnah, respecting elders, obeying parents, kindness to younger children, Sadiq and Amin. No new Arabic, Quran verses, Hadith or duas.
   Left out (not found in the SNC Class 1 book outline): new material on Bismillah (p2), Ramadan (p6) and Allah's names (p10); those pages are not topped up. */
DEPTH.push(({addPages})=>{const S='g1-islamiat';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you know now.',['I know ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const GN=['good habit','bad habit'],GR=['grateful','not grateful'];
 const PRAY=(h)=>CY(h,[['sunrise','{{Fajr}}: before sunrise'],['sun','{{Zuhr}}: after midday'],['sun-behind-cloud','{{Asr}}: afternoon'],['sunset','{{Maghrib}}: after sunset'],['crescent-moon','{{Isha}}: at night']]);

 /* ---- Topic 1: Kalima and Bismillah ---- */
 mo(1,'Kalima Tayyiba',
  BK(['One','Creator','Messenger','last']),
  F('Use the words in the box.',['Allah is {{One}}.','Allah is the {{Creator}} of everything.','Hazrat Muhammad (PBUH) is the {{Messenger}} of Allah.','Hazrat Muhammad (PBUH) is the {{last}} prophet.'],1),
  CH('True or false? Circle.',[['Allah made the sun, the moon and the stars.',0],['There are many gods.',1],['There is no prophet after Hazrat Muhammad (PBUH).',0]],TF));
 mo(3,"Allah's Gifts",
  BK(['sun','moon','star','bird','cow','fish']),
  FP('Allah made all of these. Write the name. Use the words in the box.',[['sun','the {{sun}}'],['crescent-moon','the {{moon}}'],['star','a {{star}}'],['bird','a {{bird}}'],['cow','a {{cow}}'],['fish','a {{fish}}']],3),
  WR('Write one more thing Allah made.',['Allah made ______________________________.']));

 /* ---- Topic 2: Pillars of Islam ---- */
 mo(4,'Five Pillars',
  CN(['mosque','sunrise'],'<b>Salah (Namaz)</b> is a basic pillar of Islam. Muslims pray five times every day. Before Salah we make sure we are clean and have done wudu.','Salah'),
  CH('Circle the answer.',[['How many times a day do Muslims pray?',['five','two'],0],['Before Salah our body and clothes must be ...',['clean','dirty'],0],['Where do Muslims pray together?',['in the mosque','in the market'],0],['Salah is a ... of Islam.',['pillar','game'],0]]),
  CH('At the mosque. Good or not good? Circle.',[['Going to the mosque clean, with wudu',0],['Shouting in the mosque',1],['Sitting quietly in the mosque',0]],['good','not good']));
 mo(5,'Five Prayers',
  PRAY('Write the prayers in order, from morning to night.'),
  BK(['Fajr','Zuhr','Asr','Maghrib','Isha']),
  CN(['loudspeaker','mosque'],'The <b>azan</b> is the call to prayer. When we hear it, we stop, listen quietly and repeat its words. Hazrat Bilal (RA) gave the azan from the roof of the Kaaba.','The azan'));

 /* ---- Topic 3: Good manners ---- */
 mo(7,'Greetings',
  CN(['waving-hand','house'],'Saying <b>Assalam o Alaikum</b> is a Sunnah of the Holy Prophet (PBUH). We say it when we meet people, and when we come into or go out of our home.','Salam'),
  CH('Circle the answer.',[['You come home from school. What do you say?',['Assalam o Alaikum','nothing'],0],['Someone says Assalam o Alaikum to you. You say ...',['Wa Alaikum Assalam','Go away'],0],['Saying salam is a ...',['Sunnah','game'],0],['Who should we greet?',['everyone we meet','only our friends'],0]]),
  WR('Who did you say salam to today?',['Today I said salam to ______________________________.']));
 mo(8,'Good or Not Good?',
  CN(['old-man','old-woman','baby'],'Good manners: we <b>respect</b> our elders, we <b>obey</b> our parents and we are <b>kind</b> to younger children.','Good manners'),
  CP('Good habit or bad habit? Circle.',[['old-man','helping Dada walk',0],['baby','playing gently with a baby',0],['wastebasket','throwing litter on the floor',1],['thumbs-down','not listening to Ammi',1]],GN));
 mo(9,'My Good Deed',
  CN(['star','red-heart'],'The Holy Prophet (PBUH) was called <b>Sadiq</b> (truthful) and <b>Amin</b> (trustworthy). We follow his good manners.','Our best example'),
  CH('What is the good thing to do? Circle.',[['Your little brother is crying.',['help him','laugh at him'],0],['Abbu asks you to tidy your toys.',['do it straight away','say no'],0],['Nani is talking to you.',['listen to her','walk away'],0],['You find your friend’s pencil.',['give it back','keep it'],0]]),
  CH('Sadiq or Amin? Circle the word that means ...',[['truthful',['Sadiq','Amin'],0],['trustworthy',['Sadiq','Amin'],1]]),
  DR('Draw yourself doing a good deed.',150));

 /* ---- Topic 4: Allah's beautiful names (blessings and thanks) ---- */
 mo(11,'Allah Gives Us',
  CN(['sun','droplet','red-apple','house'],'Allah gives us everything we have: sunlight, water, food, our family and our home. These are His <b>blessings</b>.','Allah’s blessings'),
  BK(['sunlight','water','food','home']),
  FP('Write the blessing. Use the words in the box.',[['sun','{{sunlight}}'],['droplet','{{water}}'],['red-apple','{{food}}'],['house','a {{home}}']],2),
  WR('Write one blessing you are thankful for today.',['I thank Allah for ______________________________.']));
 mo(12,'Thank You, Allah',
  CN(['smiling-face-with-smiling-eyes','red-heart'],'We are <b>grateful</b> to Allah for His blessings. When things are hard, we ask only Allah for help.','Being grateful'),
  CH('Grateful or not grateful? Circle.',[['Eating my food and not wasting it',0],['Thanking Allah for my family',0],['Throwing away good food',1],['Complaining about everything',1]],GR));

 /* ---- new pages: Topic 1 ---- */
 addPages(S,'Kalima and Bismillah',[
  pg('Allah the Creator Warm-up ★','Start here if this topic is new. Look at the pictures and talk about who made them.','Know that Allah is One and made everything.',
   CN(['sun','crescent-moon','bird','fish'],'<b>Allah is One.</b> Allah made the sun, the moon, the stars, the animals, the birds and people too.','Allah the Creator'),
   CP('A. Who made it? Circle.',[['sun','the sun',0],['crescent-moon','the moon',0],['bird','a bird',0],['star','a star',0]],['Allah','people']),
   F('B. Fill in.',['Allah is {{One}}.','Allah made {{everything}}.'],1),
   BK(['One','everything']),
   DR('C. Draw one thing Allah made.',120)),
  pg('Allah the Creator Challenge ★★★','Read each question on your own first. A grown-up can help.','Remember facts about Allah, the prophets and the Holy Prophet (PBUH).',
   CH('A. True or false? Circle.',[['Allah made people.',0],['Allah sent prophets to guide people.',0],['The first prophet was Hazrat Adam (AS).',0],['The last prophet was Hazrat Adam (AS).',1],['The Holy Prophet (PBUH) was born in Makkah.',0]],TF),
   CH('B. Which is the odd one out? Circle it.',[['Made by Allah',['the moon','a bird','a toy car'],2],['Made by Allah',['a river','a pencil','a tree'],1]]),
   MA('C. Match. Write the letter in the box.',['the first prophet','the last prophet','the Holy Prophet’s father','the Holy Prophet’s mother'],['Hazrat Adam (AS)','Hazrat Muhammad (PBUH)','Hazrat Abdullah','Hazrat Aminah']),
   WR('D. Why do we thank Allah? Write one reason.',['We thank Allah because ______________________________.'])),
  pg('Topic Test: Allah the Creator (1)','A grown-up reads the instructions and marks the test out of 20.','Check what the Kalima teaches and what Allah made.',
   SC(20,10,16),
   CH('1. Circle the answer. (5 marks)',[['How many gods are there?',['only one, Allah','many'],0],['Who made the sun and the moon?',['Allah','people'],0],['Who is the Messenger of Allah?',['Hazrat Muhammad (PBUH)','a king'],0],['Who sent the prophets?',['Allah','people'],0],['The Kalima Tayyiba is our basic ...',['belief','game'],0]]),
   FP('2. Allah made these. Write the name. (5 marks)',[['sun','the {{sun}}'],['crescent-moon','the {{moon}}'],['bird','a {{bird}}'],['cow','a {{cow}}'],['fish','a {{fish}}']],3),
   BK(['sun','moon','bird','cow','fish'])),
  pg('Topic Test: Allah the Creator (2)','Add up your marks from both pages.','Check facts about the prophets and the Holy Prophet (PBUH).',
   MA('3. Match. Write the letter in the box. (4 marks)',['first prophet','last prophet','born in','his mother'],['Hazrat Adam (AS)','Hazrat Muhammad (PBUH)','Makkah','Hazrat Aminah']),
   CH('4. True or false? Circle. (4 marks)',[['Allah is One.',0],['People made the stars.',1],['There is a prophet after Hazrat Muhammad (PBUH).',1],['When things are hard, we ask Allah for help.',0]],TF),
   BK(['Creator','grateful']),
   F('5. Use the words in the box. (2 marks)',['Allah is the {{Creator}} of everything.','We are {{grateful}} to Allah.'],1),
   HOW),
  pg('Word Mat: Allah the Creator','Keep this mat on the table. Read the words together.','Know the key words about Allah, the Kalima and the prophets.',
   CN(['sun','crescent-moon','star'],'<b>Allah is One.</b> He is the <b>Creator</b> of everything: the sun, the moon, the stars and the whole world.','Allah'),
   CN(['bird','cow','fish','evergreen-tree'],'Allah made the birds, the animals, the fish, the trees and people.','Allah’s creation'),
   NO('<b>Kalima Tayyiba</b>: the basic belief of every Muslim. Allah is One and Hazrat Muhammad (PBUH) is His Messenger.'),
   NO('<b>Prophets</b>: Allah sent prophets to guide people. The first was <b>Hazrat Adam (AS)</b>. The last is <b>Hazrat Muhammad (PBUH)</b>, born in <b>Makkah</b>. His father was Hazrat Abdullah and his mother was Hazrat Aminah.'),
   BK(['Allah','One','Creator','Kalima','prophet','Messenger','Makkah','grateful']),
   DR('Draw something Allah made.',100))]);

 /* ---- new pages: Topic 2 ---- */
 addPages(S,'Pillars of Islam',[
  pg('Salah Warm-up ★','Start here if this topic is new. Say the prayer names together.','Name the five daily prayers and know that we pray when we are clean.',
   CN(['mosque','droplet'],'Muslims pray <b>five</b> times a day. Before we pray we make sure we are clean and do wudu.','Salah'),
   PRAY('A. Trace or write the prayer names in order.'),
   BK(['Fajr','Zuhr','Asr','Maghrib','Isha']),
   CH('B. Circle the answer.',[['How many prayers in a day?',['five','ten'],0],['Before we pray we are ...',['clean','muddy'],0]])),
  pg('Salah Challenge ★★★','Read each question on your own first. A grown-up can help.','Work out prayer times and good manners at the mosque.',
   CH('A. Which prayer is it? Circle.',[['The sun has just set.',['Maghrib','Fajr'],0],['It is before sunrise.',['Fajr','Isha'],0],['It is dark night.',['Isha','Zuhr'],0],['It is just after midday.',['Zuhr','Maghrib'],0],['It is the afternoon.',['Asr','Fajr'],0]]),
   CH('B. True or false? Circle.',[['Salah is a basic pillar of Islam.',0],['We can pray with dirty clothes.',1],['The azan is the call to prayer.',0],['We talk loudly when the azan is called.',1]],TF),
   CH('C. Which prayer comes next? Circle.',[['Fajr, Zuhr, ...',['Asr','Isha'],0],['Asr, Maghrib, ...',['Isha','Fajr'],0]]),
   WR('D. Write two ways to behave well in the mosque.',['1. ______________________________','2. ______________________________'])),
  pg('Topic Test: Salah (1)','A grown-up reads the instructions and marks the test out of 20.','Check the five prayers and their times.',
   SC(20,10,16),
   MA('1. Match the prayer to its time. Write the letter in the box. (5 marks)',['Fajr','Zuhr','Asr','Maghrib','Isha'],['before sunrise','after midday','in the afternoon','just after sunset','at night']),
   CH('2. Circle the answer. (5 marks)',[['How many times a day do Muslims pray?',['five','three'],0],['Salah is a ... of Islam.',['pillar','story'],0],['Before Salah we must be ...',['clean','sleepy'],0],['Muslims pray together in the ...',['mosque','park'],0],['The call to prayer is the ...',['azan','bell'],0]]),
   WR('Which prayer do you pray with your family? (no marks)',['______________________________________'])),
  pg('Topic Test: Salah (2)','Add up your marks from both pages.','Check the azan and manners at the mosque.',
   CH('3. Good or not good at the mosque? Circle. (4 marks)',[['Sitting quietly',0],['Running about',1],['Keeping it clean',0],['Shouting',1]],['good','not good']),
   CH('4. True or false? Circle. (4 marks)',[['Hazrat Bilal (RA) gave the azan.',0],['We listen quietly to the azan.',0],['Isha is the morning prayer.',1],['We go to the mosque with wudu.',0]],TF),
   BK(['clean','five']),
   F('5. Use the words in the box. (2 marks)',['Muslims pray {{five}} times a day.','We keep the mosque {{clean}}.'],1),
   HOW),
  pg('Word Mat: Salah','Keep this mat on the table. Read the words together.','Know the five prayers, the azan and the mosque.',
   PRAY('The five daily prayers'),
   CN(['mosque','droplet'],'<b>Salah</b> is a basic pillar of Islam. We pray when our body and clothes are clean, after <b>wudu</b>.','Salah'),
   CN(['loudspeaker','mosque'],'The <b>azan</b> is the call to prayer. Hazrat Bilal (RA) gave the azan from the roof of the Kaaba.','Azan'),
   NO('<b>At the mosque</b>: go clean and with wudu · sit quietly · keep it clean · respect every place of worship'),
   BK(['Salah','pillar','Fajr','Zuhr','Asr','Maghrib','Isha','azan','wudu','mosque']))]);

 /* ---- new pages: Topic 3 ---- */
 addPages(S,'Good manners',[
  pg('Good Manners Warm-up ★','Start here if this topic is new. Practise saying salam to each other.','Greet people with salam and choose good habits.',
   CN(['waving-hand','smiling-face'],'We say <b>Assalam o Alaikum</b> when we meet someone. They answer <b>Wa Alaikum Assalam</b>.','Salam'),
   CP('A. Good habit or bad habit? Circle.',[['waving-hand','saying salam',0],['old-man','helping Dada',0],['thumbs-down','being rude',1],['wastebasket','dropping litter',1]],GN),
   F('B. Fill in.',['When I meet my teacher I say {{Assalam o Alaikum}}.'],1),
   DR('C. Draw yourself saying salam to a friend.',110),
   WR('D. Who will you say salam to tomorrow?',['I will say salam to ______________________________.'])),
  pg('Good Manners Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose the polite thing to do and explain why manners matter.',
   CH('A. True or false? Circle.',[['Saying salam is a Sunnah.',0],['We greet only people we know well.',1],['We say salam when we enter our home.',0],['We are kind to younger children.',0],['We can be rude to elders.',1]],TF),
   CH('B. What should you do? Circle.',[['Dadi needs her glasses.',['bring them to her','ignore her'],0],['Your baby cousin drops a toy.',['pick it up for her','take it'],0],['Ammi calls you for dinner.',['come at once','keep playing'],0]]),
   CH('C. Which is the odd one out? Circle it.',[['',['helping','sharing','pushing'],2],['',['shouting','respecting','obeying'],0]]),
   WR('D. Why was the Holy Prophet (PBUH) called Sadiq?',['Because he ______________________________.'])),
  pg('Topic Test: Good Manners (1)','A grown-up reads the instructions and marks the test out of 20.','Check salam and good habits.',
   SC(20,10,16),
   CH('1. Circle the answer. (5 marks)',[['When we meet someone we say ...',['Assalam o Alaikum','Goodbye'],0],['We answer salam with ...',['Wa Alaikum Assalam','Thank you'],0],['Saying salam is a ...',['Sunnah','game'],0],['We say salam when we ... our home.',['enter','paint'],0],['We say salam to ...',['everyone','no one'],0]]),
   CH('2. Good habit or bad habit? Circle. (5 marks)',[['respecting elders',0],['obeying parents',0],['hurting a little child',1],['telling the truth',0],['grabbing toys',1]],GN),
   WR('Write one good habit you have. (no marks)',['______________________________________'])),
  pg('Topic Test: Good Manners (2)','Add up your marks from both pages.','Check Sadiq, Amin and kind choices.',
   MA('3. Match. Write the letter in the box. (2 marks)',['Sadiq','Amin'],['truthful','trustworthy']),
   CH('4. What is the good thing to do? Circle. (4 marks)',[['Nana is speaking.',['listen','talk over him'],0],['Your sister is sad.',['be kind','laugh'],0],['Abbu asks for help.',['help him','hide'],0],['You find money at school.',['give it to the teacher','keep it'],0]]),
   BK(['respect','obey','kind','salam']),
   F('5. Use the words in the box. (4 marks)',['We {{respect}} our elders.','We {{obey}} our parents.','We are {{kind}} to younger children.','We say {{salam}} when we meet.'],1),
   HOW),
  pg('Word Mat: Good Manners','Keep this mat on the table. Read the words together.','Know the words for good manners and salam.',
   CN(['waving-hand','house'],'<b>Assalam o Alaikum</b> · answer: <b>Wa Alaikum Assalam</b>. Saying salam is a Sunnah. Say it when you meet people and when you go into or out of your home.','Salam'),
   CN(['old-man','old-woman','baby'],'<b>Respect</b> elders · <b>obey</b> parents · be <b>kind</b> to younger children','Good manners'),
   CN(['star','red-heart'],'The Holy Prophet (PBUH) was <b>Sadiq</b> (truthful) and <b>Amin</b> (trustworthy).','Our best example'),
   NO('<b>Good habits</b>: telling the truth · sharing · helping · listening<br><b>Bad habits</b>: lying · pushing · being rude · dropping litter'),
   BK(['salam','Sunnah','respect','obey','kind','Sadiq','Amin','good habit']),
   DR('Draw yourself helping someone at home.',90))]);

 /* ---- new pages: Topic 4 ---- */
 addPages(S,'Allah\'s beautiful names',[
  pg('Allah’s Blessings Warm-up ★','Start here if this topic is new. Name the blessings around you.','Name some of Allah’s blessings.',
   CN(['sun','droplet','red-apple'],'Allah gives us sunlight, water and food. These are His <b>blessings</b>.','Blessings'),
   FP('A. Write the blessing.',[['sun','{{sunlight}}'],['droplet','{{water}}'],['red-apple','{{food}}']],3),
   BK(['sunlight','water','food']),
   CP('B. Who gives us these blessings? Circle.',[['house','a home',0],['red-heart','a family',0]],['Allah','a shop']),
   DR('C. Draw a blessing you love.',110),
   CH('D. True or false? Circle.',[['Water is a blessing.',0],['We should waste food.',1]],TF)),
  pg('Allah’s Blessings Challenge ★★★','Read each question on your own first. A grown-up can help.','Show ways of being grateful and asking Allah for help.',
   CH('A. True or false? Circle.',[['Water is a blessing from Allah.',0],['Wasting food is a good habit.',1],['We ask only Allah for help when things are hard.',0],['Our family is a blessing.',0],['Allah made the rain and the rivers.',0]],TF),
   CH('B. Grateful or not grateful? Circle.',[['Sharing my lunch with a friend',0],['Leaving the tap running',1],['Taking care of my toys',0],['Saying “I never get anything”',1],['Saying thank you for my food',0]],GR),
   WR('C. You lost your favourite pencil. What can you do?',['I can ______________________________.']),
   WR('D. Write three blessings you have.',['1. __________ 2. __________ 3. __________'])),
  pg('Topic Test: Allah’s Blessings (1)','A grown-up reads the instructions and marks the test out of 20.','Check naming Allah’s blessings.',
   SC(20,10,16),
   FP('1. Write the blessing. (4 marks)',[['sun','{{sunlight}}'],['droplet','{{water}}'],['red-apple','{{food}}'],['house','a {{home}}']],2),
   BK(['sunlight','water','food','home']),
   CH('2. Circle the answer. (6 marks)',[['Who gives us all blessings?',['Allah','people'],0],['Who do we ask for help when things are hard?',['only Allah','no one'],0],['We should ... food.',['not waste','throw away'],0],['Our parents are a ...',['blessing','problem'],0],['Water is a ...',['blessing','toy'],0],['Allah made ...',['everything','nothing'],0]])),
  pg('Topic Test: Allah’s Blessings (2)','Add up your marks from both pages.','Check being grateful.',
   CH('3. Grateful or not grateful? Circle. (4 marks)',[['Eating all my food',0],['Wasting water',1],['Thanking Allah for my family',0],['Breaking my toys on purpose',1]],GR),
   CH('4. True or false? Circle. (4 marks)',[['Sunlight is a blessing from Allah.',0],['We should complain all the time.',1],['Allah made the rain.',0],['We are grateful to Allah.',0]],TF),
   BK(['grateful','blessings']),
   F('5. Use the words in the box. (2 marks)',['Allah gives us many {{blessings}}.','We are {{grateful}} to Allah.'],1),
   HOW),
  pg('Word Mat: Allah’s Blessings','Keep this mat on the table. Read the words together.','Know words about Allah’s blessings and being grateful.',
   CN(['sun','droplet','red-apple','house'],'<b>sunlight</b> · <b>water</b> · <b>food</b> · a <b>home</b> · a <b>family</b>: all are blessings from Allah.','Blessings'),
   CN(['smiling-face-with-smiling-eyes','red-heart'],'We are <b>grateful</b>: we thank Allah, we do not waste and we take care of what we have.','Being grateful'),
   NO('<b>When things are hard</b>, we ask only Allah for help.'),
   NO('<b>Ways to be grateful</b>: eat without wasting · turn off the tap · look after toys · share with others'),
   BK(['blessing','grateful','thank','Allah','share','waste']),
   DR('Draw one blessing you are thankful for.',165))]);
});

/* D138: Grade 1 Islamiat (g1-islamiat) topics 5 to 8 (Cleanliness; Respecting parents; Truthfulness; The mosque).
   Religious facts only from the Single National Curriculum Class 1 Islamiat (FDE Class 1 instructional guide): we must be clean (body and clothes)
   and do wudu before Salah; go to the mosque clean and with wudu, keep it clean, sit quietly, respect every place of worship; the mosque is the place
   of prayer; the azan is the call to prayer, we listen and repeat its words, Hazrat Bilal (RA); obeying Ammi and Abbu, respecting elders, loving
   younger children, telling the truth, keeping promises, sharing; salam when entering the home; the Holy Prophet (PBUH) was Sadiq and Amin.
   Everyday habits (washing hands, brushing teeth, tidying) are given as good habits, not as religious rulings. No Arabic text, Quran verses, Hadith or duas.
   Not used (not in the outline): steps of wudu in detail, imam, minaret, Jumu'ah. */
DEPTH.push(({addPages})=>{const S='g1-islamiat';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you know now.',['I know ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const CL=['clean','not clean'],RS=['respectful','not respectful'],TR=['truthful','not truthful'],GD=['good','not good'];

 /* ---- Topic 5: Cleanliness ---- */
 mo(13,'Clean Habits',
  CN(['soap','toothbrush','shower'],'Keeping clean keeps us healthy. Before <b>Salah</b> our body and clothes must be clean, and we do <b>wudu</b>.','Keeping clean'),
  BK(['soap','teeth','bath','clothes','bin','nails']),
  FP('Write the missing word. Use the words in the box.',[['soap','I wash my hands with {{soap}}.'],['toothbrush','I brush my {{teeth}}.'],['bathtub','I take a {{bath}}.'],['t-shirt','I wear clean {{clothes}}.'],['wastebasket','I put litter in the {{bin}}.'],['scissors','A grown-up cuts my {{nails}}.']],2));
 mo(14,'Keep It Clean',
  CP('Clean or not clean? Circle.',[['broom','sweeping the floor',0],['litter-in-bin-sign','using the dustbin',0],['wastebasket','dropping wrappers on the road',1],['potable-water','leaving the tap running',1]],CL),
  CH('Circle the answer.',[['Where does litter go?',['in the bin','on the floor'],0],['Before Salah our clothes must be ...',['clean','muddy'],0],['After playing, my toys go ...',['back in the box','all over the floor'],0],['Before we pray we do ...',['wudu','a dance'],0]]),
  WR('Write one way you keep your school clean.',['I keep my school clean by ______________________________.']));
 mo(15,'My Clean Routine',
  CY('Fill in my clean day.',[['sunrise','Morning: I {{brush}} my teeth.'],['soap','Before lunch: I {{wash}} my hands.'],['broom','After play: I {{tidy}} my toys.'],['bathtub','Evening: I have a {{bath}}.'],['crescent-moon','Night: I brush my teeth {{again}}.']]),
  BK(['brush','wash','tidy','bath','again']),
  CH('True or false? Circle.',[['We need a clean body and clean clothes for Salah.',0],['Dirty hands are fine for eating.',1],['We do wudu before Salah.',0]],TF));

 /* ---- Topic 6: Respecting parents ---- */
 mo(16,'Respect at Home',
  CN(['woman-with-headscarf','man','old-man','baby'],'We <b>obey</b> Ammi and Abbu. We <b>respect</b> our elders. We <b>love</b> younger children.','Good manners at home'),
  CP('Respectful or not respectful? Circle.',[['old-woman','talking softly to Nani',0],['teapot','bringing tea for Dada',0],['speaking-head','talking back to Abbu',1],['baby','playing kindly with a baby',0]],RS),
  BK(['obey','respect','love']),
  F('Use the words in the box.',['We {{obey}} our parents.','We {{respect}} our elders.','We {{love}} younger children.'],1));
 mo(17,'Ways to Help',
  FP('How can you help at home? Write the word.',[['broom','I help to {{sweep}}.'],['fork-and-knife-with-plate','I lay the {{table}}.'],['potted-plant','I water the {{plants}}.'],['teddy-bear','I tidy my {{toys}}.'],['shopping-bags','I carry the {{bags}}.'],['socks','I fold my {{socks}}.']],2),
  BK(['sweep','table','plants','toys','bags','socks']),
  CH('What should you do? Circle.',[['Ammi says, “Time for bed.”',['go to bed','say no'],0],['Abbu is carrying heavy bags.',['help him','keep watching TV'],0],['Dada calls your name.',['answer politely','ignore him'],0],['Your little brother wants to play.',['share your toys','push him away'],0]]));
 mo(18,'A Card for Parents',
  CH('Circle the kind words for your card.',[['Thank you, Ammi',0],['Go away',1],['I love you, Abbu',0],['You are the best',0]],['kind','not kind']),
  WR('Write two things your parents do for you.',['1. ______________________________','2. ______________________________']),
  WR('Write a promise to your parents.',['I promise to ______________________________.']));

 /* ---- Topic 7: Truthfulness ---- */
 mo(19,'True or Not?',
  CN(['star','red-heart'],'The Holy Prophet (PBUH) always told the truth. People called him <b>Sadiq</b> (truthful) and <b>Amin</b> (trustworthy).','Sadiq and Amin'),
  CP('Truthful or not truthful? Circle.',[['speech-balloon','telling the teacher what really happened',0],['red-apple','saying “I ate it” when I did',0],['thinking-face','saying “I did my homework” when I did not',1],['gem-stone','handing in a ring I found',0]],TR),
  F('Fill in.',['People called the Holy Prophet (PBUH) {{Sadiq}}, the truthful.','People called him {{Amin}}, the trustworthy.'],1),
  BK(['Sadiq','Amin']));
 mo(20,'Honest Choices',
  CH('What should you do? Circle.',[['You spilled the juice.',['say “I did it”','blame the cat'],0],['Your friend asks to borrow a book.',['give it back on time','lose it'],0],['You promised to help Ammi.',['keep your promise','forget it'],0],['The teacher asks who drew on the desk. It was you.',['tell the truth','stay quiet'],0]]),
  CH('True or false? Circle.',[['Telling the truth is a good habit.',0],['We keep our promises.',0],['It is fine to lie if no one sees.',1],['Sadiq means truthful.',0]],TF),
  WR('Write about a time you told the truth.',['I told the truth when ______________________________.']),
  DR('Draw yourself telling the truth.',80));
 mo(21,'My Promise',
  CN(['handshake','check-mark-button'],'A <b>promise</b> is when we say we will do something. Good Muslims <b>keep</b> their promises and tell the truth.','Keeping promises'),
  CH('Kept or broken? Circle.',[['I said I would tidy my room and I did.',0],['I said I would share and then I did not.',1],['I promised to return the pencil and I did.',0],['I promised to come home on time and I was late.',1]],['kept','broken']),
  BK(['truth','promise','Amin']),
  F('Use the words in the box.',['I always tell the {{truth}}.','I keep my {{promise}}.','A trustworthy person is {{Amin}}.'],1),
  WR('Write one more promise.',['I promise to ______________________________.']));

 /* ---- Topic 8: The mosque ---- */
 mo(22,'At the Mosque',
  CN(['mosque','droplet'],'The <b>mosque</b> is the place where Muslims pray together. We go to the mosque clean and with <b>wudu</b>. We keep it clean and sit quietly.','The mosque'),
  CH('Circle the answer.',[['The mosque is a place to ...',['pray','play cricket'],0],['We go to the mosque with ...',['wudu','muddy feet'],0],['In the mosque we sit ...',['quietly','noisily'],0],['We keep the mosque ...',['clean','messy'],0]]),
  CP('Good or not good in the mosque? Circle.',[['shushing-face','keeping quiet',0],['wastebasket','leaving wrappers on the floor',1],['person-running','running about',1],['droplet','coming with wudu',0]],GD));
 mo(23,'Mosque Words',
  CN(['loudspeaker','mosque'],'The <b>azan</b> is the call to prayer. When we hear it, we stop, listen quietly and repeat its words. Hazrat Bilal (RA) gave the azan.','The azan'),
  BK(['mosque','azan','wudu','pray','clean']),
  F('Use the words in the box.',['Muslims {{pray}} together in the {{mosque}}.','The {{azan}} is the call to prayer.','We do {{wudu}} before Salah.','We keep the mosque {{clean}}.'],1),
  CH('True or false? Circle.',[['We talk loudly when the azan is called.',1],['Hazrat Bilal (RA) gave the azan.',0],['We respect every place of worship.',0]],TF));
 mo(24,'Our Mosque',
  WR('Write about a mosque you know.',['The mosque is near ______________________________.','I go there with ______________________________.']),
  CH('Before you go to the mosque. Yes or no? Circle.',[['I am clean.',0],['I have done wudu.',0],['I bring a ball to play.',1]],YN),
  NO('<b>Remember</b>: the mosque is a place of prayer. Go clean and with wudu, sit quietly and keep it clean.'));

 /* ---- new pages: Topic 5 ---- */
 addPages(S,'Cleanliness',[
  pg('Keeping Clean Warm-up ★','Start here if this topic is new. Act out washing your hands together.','Name everyday clean habits and know we are clean for Salah.',
   CN(['soap','toothbrush','t-shirt'],'We wash our hands, brush our teeth and wear clean clothes. Before <b>Salah</b> we are clean and do <b>wudu</b>.','Keeping clean'),
   CP('A. Clean or not clean? Circle.',[['soap','washing hands',0],['toothbrush','brushing teeth',0],['wastebasket','litter on the floor',1],['t-shirt','muddy shirt',1]],CL),
   BK(['soap','teeth']),
   F('B. Use the words in the box.',['I wash my hands with {{soap}}.','I brush my {{teeth}}.'],1),
   DR('C. Draw something you use to keep clean.',140)),
  pg('Keeping Clean Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why we keep clean and choose clean habits.',
   CH('A. True or false? Circle.',[['Our body and clothes must be clean for Salah.',0],['We do wudu before Salah.',0],['It is fine to eat with dirty hands.',1],['We go to the mosque clean.',0],['Litter belongs on the road.',1]],TF),
   CH('B. Which is the odd one out? Circle it.',[['Clean habits',['brushing teeth','washing hands','throwing litter'],2],['Things that help us keep clean',['soap','mud','toothbrush'],1]]),
   CH('C. What should you do? Circle.',[['You come in from playing football.',['wash your hands','eat straight away'],0],['There is a wrapper on the classroom floor.',['put it in the bin','kick it'],0],['It is time for Salah and your shirt is muddy.',['change into clean clothes','pray in it anyway'],0]]),
   WR('D. Why should we keep clean? Write one reason.',['We keep clean because ______________________________.'])),
  pg('Topic Test: Cleanliness (1)','A grown-up reads the instructions and marks the test out of 20.','Check clean habits.',
   SC(20,10,16),
   FP('1. Write the missing word. (5 marks)',[['soap','wash with {{soap}}'],['toothbrush','brush my {{teeth}}'],['bathtub','take a {{bath}}'],['wastebasket','litter in the {{bin}}'],['broom','{{sweep}} the floor']],2),
   BK(['soap','teeth','bath','bin','sweep']),
   CP('2. Clean or not clean? Circle. (5 marks)',[['soap','washing hands before eating',0],['potable-water','leaving the tap running',1],['t-shirt','wearing clean clothes',0],['wastebasket','dropping litter',1],['broom','tidying my room',0]],CL)),
  pg('Topic Test: Cleanliness (2)','Add up your marks from both pages.','Check being clean for Salah.',
   CH('3. Circle the answer. (4 marks)',[['Before Salah our body must be ...',['clean','dirty'],0],['Before Salah we do ...',['wudu','homework'],0],['We wash hands after using the ...',['toilet','swing'],0],['We go to the mosque ...',['clean','muddy'],0]]),
   CH('4. True or false? Circle. (4 marks)',[['Keeping clean keeps us healthy.',0],['We brush our teeth once a week.',1],['We put litter in the bin.',0],['Clean clothes are needed for Salah.',0]],TF),
   BK(['clean','wudu']),
   F('5. Use the words in the box. (2 marks)',['We keep our body {{clean}}.','We do {{wudu}} before Salah.'],1),
   HOW),
  pg('Word Mat: Cleanliness','Keep this mat on the table. Read the words together.','Know the words for keeping clean.',
   CN(['soap','toothbrush','bathtub'],'<b>wash</b> hands with soap · <b>brush</b> teeth morning and night · have a <b>bath</b>','My body'),
   CN(['t-shirt','socks'],'Wear <b>clean clothes</b>. Our body and clothes must be clean for <b>Salah</b>, and we do <b>wudu</b>.','Clean for Salah'),
   CN(['broom','litter-in-bin-sign'],'<b>sweep</b> · <b>tidy</b> · put litter in the <b>bin</b> · keep the mosque, school and home clean','Clean places'),
   BK(['clean','soap','wash','brush','bath','wudu','tidy','bin']),
   DR('Draw your clean routine.',150))]);

 /* ---- new pages: Topic 6 ---- */
 addPages(S,'Respecting parents',[
  pg('Respecting Parents Warm-up ★','Start here if this topic is new. Talk about who looks after you.','Say how we obey parents, respect elders and love little ones.',
   CN(['woman-with-headscarf','man'],'Ammi and Abbu look after us. We <b>obey</b> them and <b>help</b> them.','Our parents'),
   CP('A. Respectful or not respectful? Circle.',[['waving-hand','saying salam to Dada',0],['speaking-head','shouting at Ammi',1],['broom','helping Abbu',0],['thumbs-down','not listening',1]],RS),
   BK(['obey','help']),
   F('B. Use the words in the box.',['I {{obey}} Ammi and Abbu.','I {{help}} at home.'],1),
   DR('C. Draw your family.',140)),
  pg('Respecting Parents Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose respectful actions and explain them.',
   CH('A. True or false? Circle.',[['We obey our parents.',0],['We can be rude to elders.',1],['We love younger children.',0],['We say salam when we come home.',0],['Sharing is a bad habit.',1]],TF),
   CH('B. What is the best thing to do? Circle.',[['Ammi is tired after cooking.',['help clear the plates','ask for more snacks'],0],['Nana cannot reach his stick.',['pass it to him','laugh'],0],['Your baby cousin wants your crayon.',['share one','grab it back'],0],['Abbu says to switch off the TV.',['switch it off','turn it up'],0]]),
   CH('C. Which is the odd one out? Circle it.',[['',['obeying','helping','shouting'],2],['',['being rude','respecting','sharing'],0]]),
   WR('D. Your parents look after you. How can you thank them?',['I can ______________________________.'])),
  pg('Topic Test: Respecting Parents (1)','A grown-up reads the instructions and marks the test out of 20.','Check respectful actions at home.',
   SC(20,10,16),
   CP('1. Respectful or not respectful? Circle. (5 marks)',[['teapot','bringing water for Dadi',0],['speaking-head','talking back',1],['old-man','helping Nana walk',0],['baby','being kind to a baby',0],['thumbs-down','ignoring Ammi',1]],RS),
   CH('2. Circle the answer. (5 marks)',[['We ... our parents.',['obey','shout at'],0],['We ... our elders.',['respect','push'],0],['We ... younger children.',['love','tease'],0],['When we come home we say ...',['salam','nothing'],0],['We ... our toys with others.',['share','hide'],0]])),
  pg('Topic Test: Respecting Parents (2)','Add up your marks from both pages.','Check helping and kind words.',
   FP('3. How can you help? Write the word. (4 marks)',[['broom','{{sweep}} the floor'],['potted-plant','water the {{plants}}'],['teddy-bear','tidy my {{toys}}'],['fork-and-knife-with-plate','lay the {{table}}']],2),
   BK(['sweep','plants','toys','table']),
   CH('4. Kind words or unkind words? Circle. (4 marks)',[['Thank you, Ammi.',0],['I won’t do it.',1],['May I help you, Abbu?',0],['Leave me alone, Dadi.',1]],['kind','unkind']),
   BK(['obey','respect']),
   F('5. Use the words in the box. (2 marks)',['We {{obey}} Ammi and Abbu.','We {{respect}} our elders.'],1),
   HOW),
  pg('Word Mat: Respecting Parents','Keep this mat on the table. Read the words together.','Know the words for good manners at home.',
   CN(['woman-with-headscarf','man'],'<b>obey</b> Ammi and Abbu · <b>help</b> at home · say <b>thank you</b>','Parents'),
   CN(['old-man','old-woman'],'<b>respect</b> elders · talk softly · listen when they speak','Elders'),
   CN(['baby','teddy-bear'],'<b>love</b> younger children · <b>share</b> toys · be gentle','Little ones'),
   NO('<b>Coming home</b>: say salam when you go into and out of your home.'),
   BK(['obey','respect','love','help','share','salam','thank you','kind']),
   DR('Draw a way you help at home.',180))]);

 /* ---- new pages: Topic 7 ---- */
 addPages(S,'Truthfulness',[
  pg('Telling the Truth Warm-up ★','Start here if this topic is new. Talk about what telling the truth means.','Know that we tell the truth like the Holy Prophet (PBUH).',
   CN(['star','speech-balloon'],'Telling the <b>truth</b> means saying what really happened. The Holy Prophet (PBUH) always told the truth.','The truth'),
   CH('A. Truthful or not truthful? Circle.',[['I broke it, I am sorry.',0],['It was not me! (but it was)',1],['I found this, it is yours.',0],['I did my homework. (but I did not)',1]],TR),
   BK(['truth','Sadiq']),
   F('B. Use the words in the box.',['I tell the {{truth}}.','The Holy Prophet (PBUH) was called {{Sadiq}}.'],1),
   DR('C. Draw yourself telling the truth.',130)),
  pg('Telling the Truth Challenge ★★★','Read each question on your own first. A grown-up can help.','Make honest choices and explain Sadiq and Amin.',
   CH('A. True or false? Circle.',[['Sadiq means truthful.',0],['Amin means trustworthy.',0],['A small lie is fine.',1],['We keep our promises.',0]],TF),
   CH('B. What should you do? Circle.',[['Your sister is blamed for something you did.',['say “It was me”','stay quiet'],0],['A friend gives you a toy to keep safe.',['look after it','give it away'],0],['You get a sum wrong.',['tell the truth','rub out the teacher’s tick'],0]]),
   MA('C. Match. Write the letter in the box.',['Sadiq','Amin','promise','truth'],['truthful','trustworthy','I say I will and I do','what really happened']),
   WR('D. Why do people trust a truthful person?',['Because ______________________________.'])),
  pg('Topic Test: Truthfulness (1)','A grown-up reads the instructions and marks the test out of 20.','Check telling the truth.',
   SC(20,10,16),
   CH('1. Truthful or not truthful? Circle. (5 marks)',[['Saying sorry when I break something',0],['Blaming my friend',1],['Giving back extra money',0],['Saying I tidied when I did not',1],['Telling Abbu what really happened',0]],TR),
   CH('2. Circle the answer. (5 marks)',[['The Holy Prophet (PBUH) was called Sadiq. Sadiq means ...',['truthful','strong'],0],['Amin means ...',['trustworthy','fast'],0],['A promise should be ...',['kept','broken'],0],['If I find something, I ...',['give it back','keep it'],0],['Telling the truth is a ...',['good habit','bad habit'],0]]),
   WR('Write one true sentence about yourself. (no marks)',['______________________________________'])),
  pg('Topic Test: Truthfulness (2)','Add up your marks from both pages.','Check keeping promises.',
   CH('3. Kept or broken? Circle. (4 marks)',[['I said I would help and I did.',0],['I said I would share and I did not.',1],['I promised to be on time and I was.',0],['I promised to return a book and I lost it.',1]],['kept','broken']),
   MA('4. Match. Write the letter in the box. (4 marks)',['Sadiq','Amin','truth','promise'],['truthful','trustworthy','what really happened','I say I will and I do']),
   BK(['truth','promises']),
   F('5. Use the words in the box. (2 marks)',['I always tell the {{truth}}.','I keep my {{promises}}.'],1),
   HOW),
  pg('Word Mat: Truthfulness','Keep this mat on the table. Read the words together.','Know the words about telling the truth.',
   CN(['star','red-heart'],'The Holy Prophet (PBUH) was <b>Sadiq</b> (truthful) and <b>Amin</b> (trustworthy).','Our best example'),
   CN(['speech-balloon','check-mark-button'],'<b>truth</b>: what really happened · <b>honest</b>: I do not lie or cheat','Telling the truth'),
   CN(['handshake'],'A <b>promise</b>: I say I will do something, and I do it.','Promises'),
   NO('<b>Honest choices</b>: say sorry · give back what I find · do not blame others · keep my promises'),
   BK(['truth','truthful','honest','Sadiq','Amin','trustworthy','promise','sorry']),
   DR('Draw yourself keeping a promise.',110))]);

 /* ---- new pages: Topic 8 ---- */
 addPages(S,'The mosque',[
  pg('The Mosque Warm-up ★','Start here if this topic is new. Look at a picture of a mosque together.','Know that the mosque is where Muslims pray.',
   CN(['mosque'],'The <b>mosque</b> is where Muslims pray together. We go there clean and with wudu.','The mosque'),
   CP('A. Good or not good in the mosque? Circle.',[['shushing-face','sitting quietly',0],['person-running','running',1],['droplet','coming with wudu',0],['megaphone','shouting',1]],GD),
   BK(['pray','quietly']),
   F('B. Use the words in the box.',['In the mosque we {{pray}}.','We sit {{quietly}}.'],1),
   DR('C. Draw a mosque.',140)),
  pg('The Mosque Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain good manners in the mosque and the azan.',
   CH('A. True or false? Circle.',[['The mosque is a place of prayer.',0],['We can drop litter in the mosque.',1],['We go to the mosque with wudu.',0],['We respect every place of worship.',0],['We play loud games in the mosque.',1]],TF),
   CH('B. What should you do? Circle.',[['You hear the azan while playing.',['stop and listen','play louder'],0],['You see a wrapper on the mosque floor.',['pick it up','leave it'],0],['Your friend is talking loudly in the mosque.',['ask him to be quiet','join in'],0]]),
   CH('C. Which is the odd one out? Circle it.',[['In the mosque',['praying','sitting quietly','shouting'],2],['Before going to the mosque',['wudu','clean clothes','muddy shoes'],2]]),
   WR('D. Why do we sit quietly in the mosque?',['So that ______________________________.'])),
  pg('Topic Test: The Mosque (1)','A grown-up reads the instructions and marks the test out of 20.','Check manners in the mosque.',
   SC(20,10,16),
   CP('1. Good or not good in the mosque? Circle. (5 marks)',[['shushing-face','keeping quiet',0],['person-running','running',1],['droplet','coming with wudu',0],['wastebasket','dropping litter',1],['broom','keeping it clean',0]],GD),
   CH('2. Circle the answer. (5 marks)',[['Muslims pray together in the ...',['mosque','market'],0],['We go to the mosque ...',['clean','muddy'],0],['The call to prayer is the ...',['azan','bell'],0],['When we hear the azan we ...',['listen quietly','shout'],0],['Who gave the azan?',['Hazrat Bilal (RA)','a shopkeeper'],0]])),
  pg('Topic Test: The Mosque (2)','Add up your marks from both pages.','Check words about the mosque and the azan.',
   CH('3. True or false? Circle. (4 marks)',[['We keep the mosque clean.',0],['We talk loudly in the mosque.',1],['We respect every place of worship.',0],['The azan is a song for playing.',1]],TF),
   BK(['mosque','azan','wudu','quietly']),
   F('4. Use the words in the box. (4 marks)',['We pray in the {{mosque}}.','The {{azan}} is the call to prayer.','We do {{wudu}} before Salah.','We sit {{quietly}}.'],1),
   CH('5. Circle the answer. (2 marks)',[['We go to the mosque to ...',['pray','play'],0],['We keep the mosque ...',['clean','dirty'],0]]),
   HOW),
  pg('Word Mat: The Mosque','Keep this mat on the table. Read the words together.','Know the words for the mosque and the azan.',
   CN(['mosque'],'The <b>mosque</b> is the place where Muslims <b>pray</b> together.','Mosque'),
   CN(['loudspeaker'],'The <b>azan</b> is the call to prayer. We listen quietly and repeat its words. Hazrat <b>Bilal</b> (RA) gave the azan.','Azan'),
   NO('<b>Mosque manners</b>: go clean and with <b>wudu</b> · sit <b>quietly</b> · keep it <b>clean</b> · respect every place of worship'),
   BK(['mosque','pray','azan','wudu','clean','quietly','respect','Salah']),
   DR('Draw a mosque you know.',205))]);
});

/* D139: Grade 1 Islamiat (g1-islamiat) topics 9 to 10 (Ramadan and Eid; Kindness to animals).
   Religious facts only from the Single National Curriculum Class 1 Islamiat (FDE Class 1 instructional guide): Allah is the Creator of everything
   (animals and plants too) and we thank Him for His blessings; we love animals; the Holy Prophet (PBUH) was kind to animals; good habits and bad habits;
   kindness to younger children, respect for elders, sharing. Watering plants, feeding pets and sharing food are given as good habits, not as rulings.
   No Arabic text, Quran verses, Hadith or duas, and no Seerah stories told in detail.
   Left out (not in the SNC Class 1 outline, needs Sumbul's book): Ramadan, fasting, sehri, iftar, Taraweeh and Eid, so p25 Ramadan Words and p27 My Eid
   are not topped up, and the new Topic 9 pages are on good deeds and sharing. */
DEPTH.push(({addPages})=>{const S='g1-islamiat';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you know now.',['I know ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const GD=['good deed','not a good deed'],KU=['kind','unkind'],CC=['caring','not caring'];

 /* ---- Topic 9: Ramadan and Eid (good deeds part only) ---- */
 mo(26,'Good Deeds',
  CN(['red-heart','handshake','wrapped-gift'],'A <b>good deed</b> is a kind thing we do. We <b>share</b>, we <b>help</b> and we are kind to everyone. Good deeds make Allah happy.','Good deeds'),
  CP('Good deed or not a good deed? Circle.',[['fork-and-knife-with-plate','sharing my lunch',0],['old-man','helping Nana carry a bag',0],['pouting-face','being angry with my sister',1],['crying-face','making a friend cry',1]],GD),
  BK(['share','kind','thank']),
  F('Use the words in the box.',['I {{share}} my food.','I am {{kind}} to my friends.','I {{thank}} Allah for my food.'],1));

 /* ---- Topic 10: Kindness to animals ---- */
 mo(28,'Kind or Unkind?',
  CN(['cat','dog','bird'],'Allah made all the animals. We <b>love</b> animals and are <b>kind</b> to them. The Holy Prophet (PBUH) was kind to animals too.','Kind to animals'),
  CP('Kind or unkind? Circle.',[['bird','putting out water for birds',0],['dog','feeding a hungry puppy',0],['cat','chasing a cat to scare it',1],['hatching-chick','picking up chicks roughly',1]],KU),
  BK(['love','water','food','gentle']),
  F('Use the words in the box.',['We {{love}} animals.','Birds need {{water}} on hot days.','We are {{gentle}} with pets.'],1));
 mo(29,'Caring for Plants',
  CN(['seedling','potted-plant','deciduous-tree'],'Allah made the plants. Plants need <b>water</b>, <b>sunlight</b> and <b>care</b>. Trees give us shade, fruit and fresh air.','Caring for plants'),
  CP('Caring or not caring? Circle.',[['potted-plant','watering the plants',0],['rose','picking every flower',1],['deciduous-tree','planting a tree',0],['leaf-fluttering-in-wind','pulling off leaves',1]],CC),
  CH('Circle the answer.',[['Trees give us ...',['shade and fruit','litter'],0],['Who made the plants?',['Allah','my friend'],0],['On a hot day a plant needs ...',['water','a toy'],0]]));
 mo(30,'Bird Water Pot',
  CY('How to make a bird water pot.',[['bowl-with-spoon','Find a {{bowl}}.'],['potable-water','Fill it with {{water}}.'],['house','Put it on the {{roof}}.'],['sun','Check it every {{day}}.']]),
  BK(['bowl','water','roof','day']),
  CH('True or false? Circle.',[['Birds get thirsty in summer.',0],['We throw stones at birds.',1],['Allah made the birds.',0],['We keep the water clean.',0]],TF),
  DR('Draw birds drinking from your water pot.',80));

 /* ---- new pages: Topic 9 ---- */
 addPages(S,'Ramadan and Eid',[
  pg('Good Deeds Warm-up ★','Start here if this topic is new. Talk about one kind thing each person did today.','Name simple good deeds.',
   CN(['red-heart','handshake'],'A <b>good deed</b> is a kind thing we do. Sharing and helping are good deeds.','Good deeds'),
   CP('A. Good deed or not a good deed? Circle.',[['cookie','sharing a cookie',0],['broom','helping to sweep',0],['thumbs-down','pushing a friend',1],['speaking-head','shouting at Dadi',1]],GD),
   BK(['share','help']),
   F('B. Use the words in the box.',['I {{share}} my toys.','I {{help}} at home.'],1),
   DR('C. Draw yourself doing a good deed.',140)),
  pg('Good Deeds Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose good deeds and explain good and bad habits.',
   CH('A. Good habit or bad habit? Circle.',[['sharing food with a friend',0],['saying thank you',0],['grabbing the biggest piece',1],['wasting food',1],['helping a younger child',0]],['good habit','bad habit']),
   CH('B. What should you do? Circle.',[['Your friend forgot her lunch.',['share yours','laugh at her'],0],['Dada is carrying a heavy tray.',['help him','keep playing'],0],['Your baby brother drops his toy.',['pick it up for him','hide it'],0]]),
   CH('C. Which is the odd one out? Circle it.',[['Good deeds',['sharing','helping','teasing'],2],['Saying thank you to Allah for ...',['food','water','litter'],2]]),
   WR('D. Why do we share with others?',['We share because ______________________________.'])),
  pg('Topic Test: Good Deeds (1)','A grown-up reads the instructions and marks the test out of 20.','Check good deeds and good habits.',
   SC(20,10,16),
   CP('1. Good deed or not a good deed? Circle. (5 marks)',[['fork-and-knife-with-plate','sharing my lunch',0],['old-woman','helping Nani',0],['pouting-face','being rude',1],['wastebasket','throwing food away',1],['baby','being kind to a baby',0]],GD),
   CH('2. Circle the answer. (5 marks)',[['When I have food, I ...',['share it','hide it'],0],['When Ammi is busy, I ...',['help her','make a mess'],0],['We thank ... for our food.',['Allah','the table'],0],['To younger children we are ...',['kind','rude'],0],['To elders we show ...',['respect','anger'],0]])),
  pg('Topic Test: Good Deeds (2)','Add up your marks from both pages.','Check sharing and helping.',
   CH('3. Good habit or bad habit? Circle. (4 marks)',[['saying thank you',0],['wasting water',1],['sharing toys',0],['fighting over sweets',1]],['good habit','bad habit']),
   BK(['share','help','kind','thank']),
   F('4. Use the words in the box. (4 marks)',['I {{share}} my food.','I {{help}} my parents.','I am {{kind}} to everyone.','I {{thank}} Allah for my blessings.'],1),
   CH('5. True or false? Circle. (2 marks)',[['Helping others is a good deed.',0],['Wasting food is a good habit.',1]],TF),
   HOW),
  pg('Word Mat: Good Deeds','Keep this mat on the table. Read the words together.','Know words for good deeds.',
   CN(['fork-and-knife-with-plate','cookie'],'<b>share</b> food and toys · do not <b>waste</b> food','Sharing'),
   CN(['broom','old-man','baby'],'<b>help</b> at home · <b>respect</b> elders · be <b>kind</b> to younger children','Helping'),
   CN(['red-heart','sparkles'],'Food, water and family are blessings from <b>Allah</b>. We say <b>thank you</b> to Allah.','Saying thank you'),
   NO('<b>Good habits</b>: share · help · say thank you · be kind. <b>Bad habits</b>: grab · waste · be rude.'),
   BK(['good deed','share','help','kind','respect','thank you','blessing','waste']),
   DR('Draw a good deed you will do tomorrow.',150))]);

 /* ---- new pages: Topic 10 ---- */
 addPages(S,'Kindness to animals',[
  pg('Kind to Animals Warm-up ★','Start here if this topic is new. Name the animals in the pictures together.','Know that we love animals and are kind to them.',
   CN(['cat','bird','goat'],'Allah made the animals. We <b>love</b> them and are <b>kind</b> to them.','Our animal friends'),
   CP('A. Kind or unkind? Circle.',[['bird','giving water to a bird',0],['dog','feeding a dog',0],['cat','pulling a cat’s tail',1],['rabbit','shouting at a rabbit',1]],KU),
   BK(['kind','water']),
   F('B. Use the words in the box.',['I am {{kind}} to animals.','I give {{water}} to the birds.'],1),
   DR('C. Draw an animal you love.',140)),
  pg('Kind to Animals Challenge ★★★','Read each question on your own first. A grown-up can help.','Make kind choices for animals and plants and explain them.',
   CH('A. True or false? Circle.',[['Allah made all the animals.',0],['The Holy Prophet (PBUH) was kind to animals.',0],['It is fun to throw stones at birds.',1],['Plants need water to grow.',0],['We can break branches for fun.',1]],TF),
   CH('B. What should you do? Circle.',[['A kitten is crying in the hot sun.',['move it to the shade','leave it'],0],['Your friend pulls a puppy’s ears.',['ask him to stop','laugh'],0],['The garden plants are dry.',['water them','pick the flowers'],0]]),
   CH('C. Which is the odd one out? Circle it.',[['Kind to animals',['feeding','giving water','teasing'],2],['Things a plant needs',['water','sunlight','stones'],2]]),
   WR('D. Why should we be kind to animals?',['Because ______________________________.'])),
  pg('Topic Test: Kindness to Animals (1)','A grown-up reads the instructions and marks the test out of 20.','Check kind and unkind actions.',
   SC(20,10,16),
   CP('1. Kind or unkind? Circle. (5 marks)',[['bird','water for birds',0],['dog','feeding a puppy',0],['cat','chasing a cat',1],['chicken','kicking a hen',1],['goat','giving grass to a goat',0]],KU),
   FP('2. What does each one need? Write the word. (5 marks)',[['bird','birds need {{water}}'],['dog','a dog needs {{food}}'],['potted-plant','a plant needs {{water}}'],['sun','plants need {{sunlight}}'],['cat','a cat needs {{care}}']],2),
   BK(['water','food','sunlight','care'])),
  pg('Topic Test: Kindness to Animals (2)','Add up your marks from both pages.','Check caring for animals and plants.',
   CH('3. Circle the answer. (4 marks)',[['Who made the animals?',['Allah','people'],0],['The Holy Prophet (PBUH) was ... to animals.',['kind','unkind'],0],['On a hot day birds need ...',['water','stones'],0],['We should ... a tree.',['plant','break'],0]]),
   CP('4. Caring or not caring? Circle. (4 marks)',[['potted-plant','watering plants',0],['rose','picking every flower',1],['deciduous-tree','planting a tree',0],['leaf-fluttering-in-wind','pulling off leaves',1]],CC),
   BK(['love','gentle']),
   F('5. Use the words in the box. (2 marks)',['We {{love}} animals.','We are {{gentle}} with pets.'],1),
   HOW),
  pg('Word Mat: Kindness to Animals','Keep this mat on the table. Read the words together.','Know words about caring for animals and plants.',
   CN(['cat','dog','bird','goat'],'Allah made the animals. We <b>love</b> them. The Holy Prophet (PBUH) was <b>kind</b> to animals.','Animals'),
   CN(['bowl-with-spoon','potable-water'],'Give <b>food</b> and <b>water</b> · be <b>gentle</b> · never hurt or tease','Kind to animals'),
   CN(['seedling','potted-plant','deciduous-tree'],'Plants need <b>water</b>, <b>sunlight</b> and <b>care</b>. <b>Plant</b> trees and do not break branches.','Caring for plants'),
   BK(['kind','love','gentle','food','water','sunlight','plant','care']),
   DR('Draw yourself caring for an animal or a plant.',175))]);
});

/* December tests revision topics (Classroom revision packs, 4 and 5 Dec 2026): appended last so no page number moves */
DEPTH.push(({addTopic})=>CLASSROOM_DEC_REV.forEach(([sid,t])=>addTopic(sid,t)));
