/* Fun practice packs (term plan Q2): one Maths pack per grade, <sid>-fun.
   Colour by number mosaics, cut and stick sorting, number tracing strips and challenge cards.
   data.js runs FUNP after DAILY, so these pages sit at the very end of their subject and no page number moves. */

/* small seeded random numbers, so every build makes the same sheets */
const FRNG=seed=>{let s=seed>>>0||1;return ()=>(s=(s*1103515245+12345)>>>0)/4294967296};
/* MOS(h, picture, legend, gen, seed): picture is rows of letters, legend maps a letter to [answer, colour],
   gen(answer, rnd) gives a question whose answer is that number. */
const MOS=(h,pic,legend,gen,seed)=>{const rnd=FRNG(seed||7),used={};
 const cells=pic.join('').split('').map(ch=>{const [a,c]=legend[ch];let q,n=0;do{q=gen(a,rnd);n++}while(used[q]>=2&&n<12);used[q]=(used[q]||0)+1;return [q,c]});
 const seen=new Set(),lg=[];pic.join('').split('').forEach(ch=>{if(!seen.has(ch)){seen.add(ch);lg.push(legend[ch])}});
 return {t:'mosaic',h,cols:pic[0].length,cells,legend:lg,size:54}};
const RI=(rnd,a,b)=>a+Math.floor(rnd()*(b-a+1));
/* question makers */
const QADD=(n,rnd)=>{const a=RI(rnd,Math.max(1,n-12),Math.min(12,n-1));return `${a} + ${n-a}`};
const QSUB=(n,rnd)=>{const a=RI(rnd,n+1,Math.min(20,n+10));return `${a} − ${a-n}`};
const QPV=(n,rnd)=>{const t=Math.floor(n/10)*10,o=n%10,k=RI(rnd,0,3);
 if(o===0)return [`${n/10} tens`,`${n-10} + 10`,`${n+10} − 10`,`${n-20} + 20`][k];
 return [`${t} + ${o}`,`${o} + ${t}`,`${n-10} + 10`,`${n+10} − 10`][k]};
const QX={6:['2 × 3','3 × 2','3 + 3','1 × 6'],9:['3 × 3','9 × 1','1 × 9','6 + 3'],10:['2 × 5','5 × 2','5 + 5','10 × 1'],12:['2 × 6','6 × 2','3 × 4','4 × 3','6 + 6'],
 15:['3 × 5','5 × 3','10 + 5','5 + 10'],18:['2 × 9','9 × 2','3 × 6','6 × 3','9 + 9'],20:['2 × 10','10 × 2','10 + 10','5 × 4']};
const QTAB=(n,rnd)=>QX[n][RI(rnd,0,QX[n].length-1)];

FUNP.push(({addFun})=>{
 const MOSN="Work out each question. Then colour the square in the colour that matches the answer. A picture will appear!";
 addFun("maths",[
  pg("Colour by number: A happy house","Add the two numbers in each square, then colour it by the key.","Add within 20 and use the answer to colour a picture.",
   NO(MOSN),
   MOS("Adding within 20",["bbbbrrbbbb","bbbrrrrbbb","bbrrrrrrbb","brrrrrrrrb","bbyyyyyybb","bbybyybybb","bbyyyyyybb","bbyynnyybb","ggyynnyygg","gggggggggg"],
    {b:[10,'blue'],r:[13,'red'],y:[15,'yellow'],n:[8,'brown'],g:[20,'green']},QADD,11),
   NO("<b>What did you find?</b> It is a ______________________. &nbsp; Squares coloured: ______ / 100")),
  pg("Colour by number: Under the sea","Take away in each square, then colour it by the key.","Subtract within 20 and use the answer to colour a picture.",
   NO(MOSN),
   MOS("Taking away within 20",["bbbbbbbbbb","bbbbooobbb","obboooooob","ooooooopob","ooooooooob","obboooooob","bbbbooobbb","bgbbbbbbgb","bgbbbgbbgb","ygyyygyygy"],
    {b:[7,'blue'],o:[9,'orange'],p:[4,'purple'],g:[6,'green'],y:[11,'yellow']},QSUB,23),
   NO("<b>What did you find?</b> A ______________________ swimming in the sea. &nbsp; Squares coloured: ______ / 100")),
  pg("Mosaic: The apple tree","Tens and ones: work out each number, then colour by the key.","Use tens and ones, ten more and ten less, to colour a mosaic.",
   NO("Every square hides a number. 30 + 4 is 3 tens and 4 ones, so it is 34. Colour each square to match its number."),
   MOS("Tens and ones mosaic",["bbbbggbbbb","bbbggggbbb","bbggrgggbb","bggggggrgb","bgrggggggb","bbggggrgbb","bbbbnnbbbb","bbbbnnbbbb","bbbnnnnbbb","gggggggggg"],
    {b:[43,'light blue'],g:[27,'green'],r:[50,'red'],n:[36,'brown']},QPV,37),
   NO("<b>Count it:</b> How many red apples? ______ &nbsp; How many brown squares? ______")),
  pg("Mosaic: Sail away","Times tables of 2 and 3: work out each square, then colour by the key.","Use the 2 and 3 times tables and doubles to colour a mosaic.",
   NO("× means <b>groups of</b>. 2 × 3 is 2 groups of 3, so it is 6. Colour each square to match its answer."),
   MOS("Times tables mosaic",["lllllllloo","llllyllloo","llllyyllll","llllyyylll","llllyyyyll","llllnlllll","lrrrrrrrrl","llrrrrrrll","bbbbbbbbbb","bbbbbbbbbb"],
    {l:[12,'light blue'],o:[18,'orange'],y:[20,'yellow'],n:[10,'brown'],r:[15,'red'],b:[6,'blue']},QTAB,41),
   NO("<b>Look again:</b> Which answer did you colour the most? ______ &nbsp; Write a times fact for 12: ____ × ____ = 12")),
  pg("Cut and stick: Odd or even?","Cut out the number cards. Sort them and stick each one in the right column.","Sort numbers into odd and even, and sums that make 10 or 20.",
   NO("<b>Even</b> numbers end in 0, 2, 4, 6 or 8: you can pair them all up. <b>Odd</b> numbers end in 1, 3, 5, 7 or 9: one is always left over."),
   SO("1. Odd or even?",["Odd","Even"],["7","12","25","30","41","16","9","28","33","44","19","50"],[0,1,0,1,0,1,0,1,0,1,0,1]),
   SO("2. Does it make 10 or 20?",["Makes 10","Makes 20"],["4 + 6","15 + 5","7 + 3","12 + 8","9 + 1","10 + 10","2 + 8","11 + 9","5 + 5","14 + 6"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Cut and stick: Tables and big numbers","Cut out the cards. Sort them and stick each one in the right column.","Sort numbers by times table and by size (more or less than 50).",
   SO("1. Which times table is it in?",["2 times table","3 times table"],["4","9","10","15","8","21","14","27","16","3","20"],[0,1,0,1,0,1,0,1,0,1,0]),
   NO("Tip: say the times table out loud. 2, 4, 6, 8, 10 ... and 3, 6, 9, 12, 15 ... Every card here is in only one of the two tables."),
   SO("2. Less than 50 or more than 50?",["Less than 50","More than 50"],["38","72","49","51","15","90","27","66","45","83"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Number tracing strips: 11 to 20","Trace the grey numbers. Start at the dark one and copy it neatly.","Write the numbers 11 to 20 neatly.",
   TR("Trace each number",["11","12","13","14","15","16"],6),
   BX("Write the missing numbers on the strip",["11|12|{{13}}|14|{{15}}|16|{{17}}|18|{{19}}|20"])),
  pg("Number tracing strips: words and counting","Trace the number words, then fill in the counting strips.","Write number words and count in 2s, 5s and 10s.",
   TR("Trace the number words",["nineteen","twenty","thirty","forty","fifty"],3),
   BX("Count in 2s, 5s and 10s",["2|4|6|{{8}}|10|{{12}}|14|{{16}}|18|{{20}}","5|10|{{15}}|20|{{25}}|30|{{35}}|40|{{45}}|50","10|20|{{30}}|40|{{50}}|60|{{70}}|80|{{90}}|100"])),
  pg("Challenge cards ★★★: Number riddles","Cut out the cards or do them on the sheet. Read each riddle and write the number.","Solve number riddles using place value, odd and even, and adding.",
   F("Who am I?",["I am between 30 and 40. My ones digit is 5. I am {{35}}.","I am 10 more than 46. I am {{56}}.","I am an even number between 11 and 13. I am {{12}}.","I have 7 tens and no ones. I am {{70}}.",
    "Double me and you get 16. I am {{8}}.","I am 1 less than 100. I am {{99}}.","Add me to 6 and you get 15. I am {{9}}.","I am in the 3 times table and I am between 25 and 29. I am {{27}}.",
    "I am the sum of 8 and 7. I am {{15}}.","I am 10 less than 63. I am {{53}}.","Take 4 away from me and you get 12. I am {{16}}.","I am half of 20. I am {{10}}.",
    "I am an odd number between 47 and 50. I am {{49}}.","I have 2 tens and 9 ones. I am {{29}}.","I come just after 79. I am {{80}}.","3 groups of 3 make me. I am {{9}}."],2),
   NO("<b>Make your own:</b> Write a riddle for a friend. &nbsp; I am ____________________________________. I am ______.")),
  pg("Challenge cards ★★★: Think it through","Read each card. Think, then answer. Explain to a grown-up how you know.","Reason about numbers: true or false, spot the mistake and missing numbers.",
   CH("1. True or false? Circle.",[["7 + 8 = 8 + 7",0],["20 − 5 = 16",1],["3 × 4 = 12",0],["45 is more than 54",1],["Half of 14 is 7",0]],TF),
   F("2. Spot the mistake. Write the right answer.",["Ali says 9 + 6 = 14. It is {{15}}.","Sara says 3 tens and 6 ones is 63. It is {{36}}.","Bilal says 2 × 7 = 16. It is {{14}}."],1),
   BX("3. The middle box is the total of the two outside numbers. Fill in the blank.",["12|{{20}}|8","{{9}}|15|6","10|{{17}}|7"]),
   NO("<b>My fun pack stars</b>: colour a star for each page you finished. ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆"))
 ]);
});

/* Grade 2 question makers: 2-digit adding and taking away, tables of 2, 3, 4, 5 and 10, sharing */
const QADD2=(n,rnd)=>{const a=RI(rnd,11,n-11);return `${a} + ${n-a}`};
const QSUB2=(n,rnd)=>{const a=RI(rnd,n+11,Math.min(99,n+50));return `${a} − ${a-n}`};
const QTAB2=(n,rnd)=>{const f=[];[2,3,4,5,10].forEach(a=>{if(n%a===0&&n/a<=10){f.push(`${a} × ${n/a}`,`${n/a} × ${a}`)}});const u=[...new Set(f)];return u[RI(rnd,0,u.length-1)]};
const QDIV=(n,rnd)=>{const d=[2,3,4,5,10][RI(rnd,0,4)];return `${n*d} ÷ ${d}`};

FUNP.push(({addFun})=>{
 const MOSN="Work out each question. Then colour the square in the colour that matches the answer. A picture will appear!";
 addFun("g2-maths",[
  pg("Colour by number: Blast off!","Add the two numbers in each square, then colour it by the key.","Add two 2-digit numbers and use the answer to colour a picture.",
   NO(MOSN),
   MOS("Adding 2-digit numbers",["bbbbrrbbbb","bbbggggbbb","bbbgllgbbb","bbbgllgbbb","bbbggggbbb","bbbggggbbb","bbrggggrbb","brrggggrrb","bbbyyyybbb","bbbbyybbbb"],
    {b:[64,'blue'],r:[45,'red'],g:[81,'grey'],l:[37,'light blue'],y:[92,'yellow']},QADD2,13),
   NO("<b>What did you find?</b> It is a ______________________. &nbsp; Squares coloured: ______ / 100")),
  pg("Colour by number: In the garden","Take away in each square, then colour it by the key.","Subtract 2-digit numbers and use the answer to colour a picture.",
   NO(MOSN),
   MOS("Taking away 2-digit numbers",["lllnllnlll","llllnnllll","pppunnuppp","ppuunnuupp","pppunnuppp","lppunnuppl","llpunnupll","lllpnnplll","llllllllll","gggggggggg"],
    {l:[26,'light blue'],n:[15,'brown'],p:[34,'pink'],u:[48,'purple'],g:[52,'green']},QSUB2,29),
   NO("<b>What did you find?</b> A ______________________ resting in the sun. &nbsp; Squares coloured: ______ / 100")),
  pg("Mosaic: Basant kite","Times tables of 2, 3, 4, 5 and 10: work out each square, then colour by the key.","Use the 2, 3, 4, 5 and 10 times tables to colour a mosaic.",
   NO("× means <b>groups of</b>. 4 × 6 is 4 groups of 6, so it is 24. 6 × 4 gives the same answer. Colour each square to match its answer."),
   MOS("Times tables mosaic",["llllryllll","lllrryylll","llrrryyyll","lrrrryyyyl","lggggooool","llgggoooll","lllggoolll","llllgollll","lllllnllll","llllllnlll"],
    {l:[40,'light blue'],r:[12,'red'],y:[18,'yellow'],g:[20,'green'],o:[24,'orange'],n:[30,'brown']},QTAB2,43),
   NO("<b>Look again:</b> Write two times facts for 24: ____ × ____ = 24 &nbsp; and &nbsp; ____ × ____ = 24")),
  pg("Mosaic: Ice cream treat","Sharing: work out each division, then colour by the key.","Divide by 2, 3, 4, 5 and 10 to colour a mosaic.",
   NO("÷ means <b>share equally</b>. 20 ÷ 4 means share 20 into 4 equal groups: each group gets 5. Use your times tables to help: 4 × 5 = 20."),
   MOS("Division mosaic",["lllpppplll","llpprpppll","lpppppprpl","pppppppppp","looooooool","llooooooll","llooooooll","llloooolll","lllloollll","lllloollll"],
    {l:[9,'light blue'],p:[6,'pink'],r:[4,'red'],o:[7,'orange']},QDIV,53),
   NO("<b>Count it:</b> How many red sprinkles? ______ &nbsp; Write a division fact with the answer 7: ______ ÷ ______ = 7")),
  pg("Cut and stick: Tables and big numbers","Cut out the number cards. Sort them and stick each one in the right column.","Sort numbers by times table and compare 3-digit numbers with 500.",
   NO("Count in 4s: 4, 8, 12, 16, 20 ... Count in 5s: 5, 10, 15, 20, 25 ... No card here is in both tables."),
   SO("1. Is it in the 4 times table or the 5 times table?",["4 times table","5 times table"],["8","15","24","35","12","45","32","25","16","50","28","5"],[0,1,0,1,0,1,0,1,0,1,0,1]),
   SO("2. Less than 500 or more than 500?",["Less than 500","More than 500"],["385","612","499","501","250","908","147","730","455","566"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Cut and stick: Bonds and odd or even","Cut out the cards and stick each one in the right column. For odd or even, look only at the ones digit.","Sort sums that make 50 or 100, and sort 3-digit numbers into odd and even.",
   SO("1. Does it make 50 or 100?",["Makes 50","Makes 100"],["60 + 40","25 + 25","30 + 20","75 + 25","45 + 5","55 + 45","10 + 40","80 + 20","35 + 15","90 + 10"],[1,0,0,1,0,1,0,1,0,1]),
   SO("2. Odd or even?",["Odd","Even"],["347","520","118","999","206","433","785","642","150","271","804","169"],[0,1,1,0,1,0,0,1,1,0,1,0])),
  pg("Number tracing strips: 3-digit numbers","Trace the grey numbers. Start at the dark one and copy it neatly.","Write 3-digit numbers neatly and count in 100s, 50s and 10s.",
   TR("Trace each number",["125","250","375","500","750"],6),
   BX("Fill in the counting strips",["100|200|{{300}}|400|{{500}}|600|{{700}}|800|{{900}}|1000","50|100|{{150}}|200|{{250}}|300|{{350}}|400|{{450}}|500","460|450|{{440}}|430|{{420}}|410|{{400}}|390|{{380}}|370"])),
  pg("Number tracing strips: words and tables","Trace the number words, then fill in the counting strips.","Write number words and count in 3s, 4s and 5s.",
   TR("Trace the number words",["hundred","thousand","seventy","ninety","forty"],3),
   BX("Count in 3s, 4s and 5s",["3|6|{{9}}|12|{{15}}|18|{{21}}|24|{{27}}|30","4|8|{{12}}|16|{{20}}|24|{{28}}|32|{{36}}|40","105|110|{{115}}|120|{{125}}|130|{{135}}|140|{{145}}|150"])),
  pg("Challenge cards ★★★: Number riddles","Cut out the cards or do them on the sheet. Read each riddle and write the number.","Solve number riddles using place value, times tables, sharing and adding.",
   F("Who am I?",["I have 3 hundreds, 4 tens and 7 ones. I am {{347}}.","I am 100 more than 256. I am {{356}}.","I am 10 less than 500. I am {{490}}.","I have 6 hundreds, 5 tens and 0 ones. I am {{650}}.",
    "Double me and you get 50. I am {{25}}.","I am 4 groups of 6. I am {{24}}.","Share me equally between 5 and each gets 7. I am {{35}}.","I am 1 more than 999. I am {{1000}}.",
    "Add me to 45 and you get 100. I am {{55}}.","I am half of 90. I am {{45}}.","I am the sum of 38 and 27. I am {{65}}.","Take 19 away from me and you get 40. I am {{59}}.",
    "I am in the 4 times table and I am between 29 and 33. I am {{32}}.","I am a quarter of 20. I am {{5}}.","I come just before 700. I am {{699}}.","I have 8 hundreds and no tens or ones. I am {{800}}."],2),
   NO("<b>Make your own:</b> Write a riddle for a friend. &nbsp; I am ____________________________________. I am ______.")),
  pg("Challenge cards ★★★: Think it through","Read each card. Think, then answer. Explain to a grown-up how you know.","Reason about numbers: true or false, spot the mistake and missing numbers.",
   CH("1. True or false? Circle.",[["4 × 6 = 6 × 4",0],["35 ÷ 5 = 6",1],["300 + 40 + 5 = 345",0],["605 is more than 650",1],["A quarter of 12 is 3",0]],TF),
   F("2. Spot the mistake. Write the right answer.",["Hamza says 47 + 36 = 73. It is {{83}}.","Mina says 6 hundreds and 8 ones is 68. It is {{608}}.","Zain says 52 − 27 = 35. It is {{25}}.","Hiba says 3 × 8 = 21. It is {{24}}."],1),
   BX("3. The middle box is the total of the two outside numbers. Fill in the blank.",["35|{{80}}|45","{{26}}|70|44","120|{{350}}|230"]),
   NO("<b>My fun pack stars</b>: colour a star for each page you finished. ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆"))
 ]);
});

/* Grade 3 question makers: mixed tables 2 to 10, division facts, adding and taking away tens across hundreds, fractions of amounts */
const QTAB3=(n,rnd)=>{const f=[];for(let a=2;a<=10;a++){if(n%a===0&&n/a>=2&&n/a<=10)f.push(`${a} × ${n/a}`)}return f[RI(rnd,0,f.length-1)]};
const QDIV3=(n,rnd)=>{const d=RI(rnd,2,10);return `${n*d} ÷ ${d}`};
const QTEN=(n,rnd)=>{const k=RI(rnd,2,9)*10;return rnd()<.5?`${n-k} + ${k}`:`${n+k} − ${k}`};
const QFR=(n,rnd)=>{const d=RI(rnd,2,5);return `1/${d} of ${n*d}`};

FUNP.push(({addFun})=>{
 const MOSN="Work out each question. Then colour the square in the colour that matches the answer. A picture will appear!";
 const M3=(...a)=>({...MOS(...a),size:64,w:76});
 addFun("g3-maths",[
  pg("Colour by number: Mountain morning","Mixed times tables: work out each square, then colour it by the key.","Use the times tables up to 10 × 10 to colour a picture.",
   NO("Work out each question, then colour the square to match the answer. Tip: 4&nbsp;×&nbsp;6 and 6&nbsp;×&nbsp;4 give the same answer."),
   M3("Times tables mosaic",["lllllllyyl","lllglllyyl","llggglllll","lgggggllgl","gggggggggg","gggggggggg","eeeeeeeeee","eeoeeeeoee","eeeeeoeeee","bbbbbbbbbb"],
    {l:[24,'light blue'],y:[72,'yellow'],g:[36,'grey'],e:[18,'green'],o:[63,'orange'],b:[40,'blue']},QTAB3,17),
   NO("<b>What did you find?</b> It is a ______________________. &nbsp; Write all the times facts you used for 36: ______________________")),
  pg("Colour by number: Butterfly garden","Division facts: work out each square, then colour it by the key.","Divide using the times tables up to 10 to colour a picture.",
   NO("Work out each question, then colour the square to match the answer. Use a times fact: 7 × 8 = 56, so 56 ÷ 8 = 7."),
   M3("Division mosaic",["llnllllnll","lllnllnlll","ppppnnpppp","poppnnppop","ppppnnpppp","lpppnnpppl","llyynnyyll","lyyynnyyyl","llyyllyyll","llllllllll"],
    {l:[9,'light blue'],n:[3,'brown'],p:[7,'purple'],o:[4,'orange'],y:[8,'yellow']},QDIV3,31),
   NO("<b>Count it:</b> How many orange spots? ______ &nbsp; Write a division fact with the answer 8: ______ ÷ ______ = 8")),
  pg("Mosaic: Flower pot","Add or take away tens: work out each square, then colour by the key.","Add and subtract multiples of 10, crossing the hundreds, to colour a mosaic.",
   NO("Count on or back in tens. 470 + 50: make 500 first, then 20 more is <b>520</b>. 610&nbsp;−&nbsp;40: back to 600 first, then 30 less is <b>570</b>."),
   M3("Tens across hundreds",["llllrrllll","lllryyrlll","lllryyrlll","llllrrllll","lllllgllll","llgglgllll","lllllgglll","llnnnnnnll","lllnnnnlll","eeeeeeeeee"],
    {l:[350,'light blue'],r:[420,'red'],y:[500,'yellow'],g:[280,'green'],n:[610,'brown'],e:[730,'grey']},QTEN,47),
   NO("<b>Look again:</b> Which number did you colour the most? ______ &nbsp; Make 500 in two ways: ______ + ______ &nbsp; ______ − ______")),
  pg("Mosaic: Watermelon slice","Fractions of amounts: work out each square, then colour by the key.","Find a half, a third, a quarter and a fifth of an amount to colour a mosaic.",
   NO("To find a fraction of an amount, divide by the bottom number. 1/4 of 20 means share 20 into 4 equal groups: 20 ÷ 4 = 5."),
   M3("Fractions mosaic",["llllllllll","gggggggggg","grrnrrnrrg","lgrrrrrrgl","lgrnrrnrgl","llgrrrrgll","llgrnrrgll","lllgrrglll","llllggllll","llllllllll"],
    {l:[8,'light blue'],g:[6,'green'],r:[9,'red'],n:[4,'brown']},QFR,59),
   NO("<b>Count it:</b> How many seeds? ______ &nbsp; How many green squares make the skin? ______")),
  pg("Cut and stick: Multiples and rounding","Cut out the number cards. Sort them and stick each one in the right column.","Sort multiples of 6 and 7, and round 3-digit numbers to the nearest 100.",
   NO("Count in 6s: 6, 12, 18, 24 ... Count in 7s: 7, 14, 21, 28 ... No card here is in both tables. To round to the nearest 100, look at the tens digit: 5 or more rounds up."),
   SO("1. Is it a multiple of 6 or of 7?",["Multiple of 6","Multiple of 7"],["12","14","18","21","24","28","30","35","36","49","54","56"],[0,1,0,1,0,1,0,1,0,1,0,1]),
   SO("2. Does it round to 300 or 400?",["Rounds to 300","Rounds to 400"],["340","361","285","350","312","399","251","375","349","449"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Cut and stick: Fractions and Roman numerals","Cut out the cards and stick each one in the right column.","Sort fractions equal to a half or a quarter, and Roman numerals below or above 20.",
   NO("Equal to <b>1/2</b>: the top number is half the bottom number. Equal to <b>1/4</b>: the top number is a quarter of the bottom number. I = 1, V = 5, X = 10."),
   SO("1. Is it the same as 1/2 or 1/4?",["Same as 1/2","Same as 1/4"],["2/4","3/12","4/8","2/8","5/10","4/16","6/12","5/20","10/20","25/100"],[0,1,0,1,0,1,0,1,0,1]),
   SO("2. Less than 20 or 20 and more?",["Less than 20","20 and more"],["XIV","XXIII","IX","XXX","XVIII","XL","VII","XXVI","XIX","XXI"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Number tracing strips: 4-digit numbers","Trace the grey numbers. Start at the dark one and copy it neatly.","Write 4-digit numbers neatly and count in 1000s, 25s and 100s.",
   TR("Trace each number",["1000","2500","4321","7050","9999"],6),
   BX("Fill in the counting strips",["1000|2000|{{3000}}|4000|{{5000}}|6000|{{7000}}|8000|{{9000}}|10000","25|50|{{75}}|100|{{125}}|150|{{175}}|200|{{225}}|250","1300|1200|{{1100}}|1000|{{900}}|800|{{700}}|600|{{500}}|400"])),
  pg("Number tracing strips: Roman numerals and tables","Trace the Roman numerals, then fill in the counting strips.","Write Roman numerals and count in 6s, 7s and 9s.",
   TR("Trace the Roman numerals",["VI","IX","XII","XIX","XXIV"],4),
   BX("Count in 6s, 7s and 9s",["6|12|{{18}}|24|{{30}}|36|{{42}}|48|{{54}}|60","7|14|{{21}}|28|{{35}}|42|{{49}}|56|{{63}}|70","9|18|{{27}}|36|{{45}}|54|{{63}}|72|{{81}}|90"])),
  pg("Challenge cards ★★★: Number riddles","Cut out the cards or do them on the sheet. Read each riddle and write the number.","Solve number riddles using place value, tables, fractions, area and Roman numerals.",
   F("Who am I?",["I have 4 thousands, 2 hundreds, 0 tens and 6 ones. I am {{4206}}.","I am 1000 more than 3450. I am {{4450}}.","I am 100 less than 2030. I am {{1930}}.","I am 7 groups of 8. I am {{56}}.",
    "Share me equally between 9 and each gets 6. I am {{54}}.","I am a quarter of 36. I am {{9}}.","Double me and you get 150. I am {{75}}.","I am XIV in Roman numerals. I am {{14}}.",
    "I am 345 rounded to the nearest 10. I am {{350}}.","Add me to 275 and you get 500. I am {{225}}.","I am 23 × 3. I am {{69}}.","Take 48 away from me and you get 152. I am {{200}}.",
    "I am a rectangle 6 cm long and 4 cm wide. My area is {{24}} square cm.","I am 84 shared equally between 4. I am {{21}}.","I come just before 5000. I am {{4999}}.","I am a square with sides of 5 cm. My perimeter is {{20}} cm."],2),
   NO("<b>Make your own:</b> Write a riddle for a friend. &nbsp; I am ____________________________________. I am ______.")),
  pg("Challenge cards ★★★: Think it through","Read each card. Think, then answer. Explain to a grown-up how you know.","Reason about numbers: true or false, spot the mistake and missing numbers.",
   CH("1. True or false? Circle.",[["6 × 7 = 7 × 6",0],["72 ÷ 8 = 8",1],["2 quarters is the same as 1 half",0],["4050 is more than 4500",1],["XL means 40",0]],TF),
   F("2. Spot the mistake. Write the right answer.",["Ahmed says 36 × 2 = 62. It is {{72}}.","Noor says 4 thousands and 7 ones is 47. It is {{4007}}.","Usman says 500 − 136 = 474. It is {{364}}.","Fiza says a 3 cm by 2 cm rectangle has a perimeter of 6 cm. It is {{10}} cm."],1),
   BX("3. The middle box is the total of the two outside numbers. Fill in the blank.",["250|{{600}}|350","{{475}}|1000|525","1200|{{2000}}|800"]),
   NO("<b>My fun pack stars</b>: colour a star for each page you finished. ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆"))
 ]);
});

/* KG question makers: adding and taking away within 10, tens and ones to 50, doubles and halves */
const QADDK=(n,rnd)=>{const a=RI(rnd,1,n-1);return `${a} + ${n-a}`};
const QSUBK=(n,rnd)=>{const a=RI(rnd,n+1,10);return `${a} − ${a-n}`};
const QPVK=(n,rnd)=>{const t=Math.floor(n/10)*10,o=n%10,k=RI(rnd,0,3);
 if(o===0)return [`${t-10} + 10`,`10 + ${t-10}`,`${n-1} + 1`,`${n/10} tens`][k];
 return [`${t} + ${o}`,`${o} + ${t}`,`${n-1} + 1`,`${n+1} − 1`][k]};
const QDHK=(n,rnd)=>{const f=[`½ of ${2*n}`];if(n%2===0)f.push(`${n/2} + ${n/2}`);return f[RI(rnd,0,f.length-1)]};
const MOSK=(...a)=>({...MOS(...a),size:66});

FUNP.push(({addFun})=>{
 const MOSN="A grown-up can read the key. Work out each square, then colour it in the colour that matches the answer. A picture will appear!";
 addFun("kg-maths",[
  pg("Colour by number: A big flower","Add the two numbers in each square, then colour it by the key.","Add within 10 and use the answer to colour a picture.",
   NO(MOSN+" Use your fingers or draw dots to help you add."),
   MOSK("Adding within 10",["bbbrrbbb","bbrrrrbb","brryyrrb","brryyrrb","bbrrrrbb","bbbggbbb","bggggggb","nnnnnnnn"],
    {b:[5,'light blue'],r:[7,'red'],y:[9,'yellow'],g:[6,'green'],n:[10,'brown']},QADDK,13),
   NO("<b>What did you find?</b> A ______________________. &nbsp; How many yellow squares? ______")),
  pg("Colour by number: Little fish","Take away in each square, then colour it by the key.","Take away within 10 and use the answer to colour a picture.",
   NO(MOSN+" Start with the big number and count back."),
   MOSK("Taking away within 10",["bbbbbbbb","bbooobbo","bopoooob","boooooob","bbooobbo","gbbbbbbg","gbbgbbgg","yyyyyyyy"],
    {b:[4,'blue'],o:[6,'orange'],p:[2,'purple'],g:[3,'green'],y:[5,'yellow']},QSUBK,29),
   NO("<b>What did you find?</b> A ______________________. &nbsp; How many orange squares? ______")),
  pg("Mosaic: Beep beep, red car","Tens and ones: work out each number, then colour by the key.","Use tens and ones to 50 to colour a mosaic.",
   NO("Every square hides a number. 20 + 4 is 2 tens and 4 ones, so it is 24. 49 + 1 is one more than 49, so it is 50."),
   MOSK("Tens and ones mosaic",["llllllll","llllllll","llrrrrll","lrryyrrl","rrrrrrrr","rrrrrrrr","lnnllnnl","kkkkkkkk"],
    {l:[24,'light blue'],r:[41,'red'],y:[35,'yellow'],n:[18,'brown'],k:[50,'grey']},QPVK,43),
   NO("<b>Count it:</b> How many red squares? ______ &nbsp; How many wheels? ______")),
  pg("Mosaic: The sunny tree","Doubles and halves: work out each square, then colour by the key.","Use doubles and halves to colour a mosaic.",
   NO("A <b>double</b> is the same number twice: 3 + 3 = 6. <b>½</b> means half: share into 2 equal groups. ½ of 8 is 4."),
   MOSK("Doubles and halves mosaic",["lllllyyl","llgglyyl","lgggglll","ggggggll","lgggglll","lllnllll","lllnllll","gggggggg"],
    {l:[4,'light blue'],y:[5,'yellow'],g:[3,'green'],n:[1,'brown']},QDHK,53),
   NO("<b>Look again:</b> What is up in the sky? ______________ &nbsp; Draw 6 dots and share them into 2 equal groups.")),
  pg("Cut and stick: Number sort","Cut out the cards. Sort them and stick each one in the right column.","Sort sums that make 5 or 10, and numbers less or more than 20.",
   NO("Two numbers that make 10 are <b>friends of 10</b>: 6 + 4, 7 + 3, 8 + 2. Count on with your fingers to check."),
   SO("1. Does it make 5 or 10?",["Makes 5","Makes 10"],["3 + 2","6 + 4","4 + 1","7 + 3","2 + 3","5 + 5","1 + 4","8 + 2","0 + 5","9 + 1"],[0,1,0,1,0,1,0,1,0,1]),
   SO("2. Less than 20 or more than 20?",["Less than 20","More than 20"],["12","35","19","21","8","44","15","30","17","26"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Cut and stick: Money and time","Cut out the cards. Sort them and stick each one in the right column.","Sort coins and notes, and things we do in the morning or at night.",
   NO("Pakistan has coins of 1, 2, 5 and 10 rupees. Notes are paper money: 10, 20, 50, 100 rupees and more."),
   SO("1. Coin or note?",["Coin","Note"],["Rs 1","Rs 20","Rs 2","Rs 50","Rs 5","Rs 100","Rs 500","Rs 1000"],[0,1,0,1,0,1,1,1]),
   SO("2. Morning or night?",["Morning","Night"],["eat breakfast","see the moon","go to school","go to bed","the sun comes up","put on pyjamas","say good morning","say good night"],[0,1,0,1,0,1,0,1])),
  pg("Number tracing strips: 21 to 50","Trace the grey numbers. Start at the dark one and copy it neatly.","Write the numbers 21 to 50 neatly.",
   TR("Trace each number",["21","25","30","38","44"],6),
   BX("Write the missing numbers on the strip",["21|22|{{23}}|24|{{25}}|26|{{27}}|28|{{29}}|30","31|{{32}}|33|{{34}}|35|{{36}}|37|{{38}}|39|{{40}}","41|42|{{43}}|44|{{45}}|46|{{47}}|48|{{49}}|50"])),
  pg("Number tracing strips: words and counting","Trace the number words, then fill in the counting strips.","Write number words and count in 2s, 5s and 10s.",
   TR("Trace the number words",["one","two","three","four","five"],4),
   BX("Count in 2s, 5s and 10s",["2|4|{{6}}|8|{{10}}|12|{{14}}|16|{{18}}|20","5|10|{{15}}|20|{{25}}|30|{{35}}|40|{{45}}|50","10|20|{{30}}|40|{{50}}"])),
  pg("Challenge cards ★★★: Number riddles","A grown-up reads each riddle. Think, then write the number.","Solve number riddles using numbers to 50, adding and halves.",
   F("Who am I?",["I come just after 9. I am {{10}}.","I am 1 more than 24. I am {{25}}.","I am 1 less than 40. I am {{39}}.","I have 3 tens and 2 ones. I am {{32}}.",
    "Double me and you get 8. I am {{4}}.","I am half of 10. I am {{5}}.","Add me to 3 and you get 7. I am {{4}}.","Take 2 away from me and you get 6. I am {{8}}.",
    "I am between 19 and 21. I am {{20}}.","I make 10 with 6. I am {{4}}.","I come just before 50. I am {{49}}.","I have 4 tens and 0 ones. I am {{40}}."],2),
   {t:'pics',h:'Count and circle how many.',items:[[7,'star',[6,7,8]],[9,'heart',[8,9,10]],[5,'circle',[4,5,6]]]},
   NO("<b>Make your own:</b> Say a riddle to a grown-up. &nbsp; I am ______________________. I am ______.")),
  pg("Challenge cards ★★★: Think it through","Read each card. Think, then answer. Tell a grown-up how you know.","Reason about numbers: true or false, spot the mistake and part, part, whole.",
   CH("1. True or false? Circle.",[["3 + 4 = 4 + 3",0],["9 − 5 = 3",1],["Half of 6 is 3",0],["28 is more than 32",1],["5 + 5 = 10",0]],TF),
   F("2. Spot the mistake. Write the right answer.",["Ali says 6 + 3 = 8. It is {{9}}.","Sara says 2 tens and 7 ones is 72. It is {{27}}.","Bilal says one less than 30 is 31. It is {{29}}."],1),
   BX("3. The middle box is the whole. The outside boxes are the parts. Fill in the blank.",["4|{{7}}|3","{{2}}|8|6","5|{{10}}|5"]),
   NO("<b>My fun pack stars</b>: colour a star for each page you finished. ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆"))
 ]);
});

/* Nursery question makers: numbers 1 to 10 as numerals, dots to count, adding with 0 to 6 */
const QNUM=n=>String(n);
const QDOT=n=>'●'.repeat(n);
const QADDN=(n,rnd)=>{const a=RI(rnd,0,n);return `${a} + ${n-a}`};
const MOSN6=(h,pic,legend,gen,seed,fs)=>({...MOS(h,pic,legend,gen,seed),size:84,fs:fs||1.5});
const PC=(n,w)=>`<img src="img/${n}.svg" alt="" style="height:34px;width:34px;vertical-align:middle;margin-right:4px">${w}`;

FUNP.push(({addFun})=>{
 const MOSN="A grown-up reads the key. Look at the number in each square, then colour it in the colour that matches. A picture will appear!";
 addFun("nursery-maths",[
  pg("Colour by number: A red apple","Find the number in each square, then colour it by the key.","Know the numbers 1 to 4 and use them to colour a picture.",
   NO(MOSN+" Say each number out loud as you colour."),
   MOSN6("Numbers 1 to 4",["bbbnbb","bbbngb","brrrrb","brrrrb","brrrrb","bbrrbb"],
    {b:[1,'light blue'],r:[2,'red'],n:[3,'brown'],g:[4,'green']},QNUM,61),
   NO("<b>What did you find?</b> An ______________. &nbsp; How many green squares? ______")),
  pg("Colour by number: My little house","Count the dots in each square, then colour it by the key.","Count up to 5 dots and use the number to colour a picture.",
   NO("Touch each dot with your finger and count: 1, 2, 3. The last number you say is how many. Then find that number in the key."),
   MOSN6("Count the dots",["bbrrbb","brrrrb","rrrrrr","byyyyb","bynnyb","gynnyg"],
    {b:[1,'light blue'],r:[2,'red'],y:[3,'yellow'],n:[4,'brown'],g:[5,'green']},QDOT,67,1.2),
   NO("<b>What did you find?</b> A ______________. &nbsp; What colour is the roof? ______________")),
  pg("Mosaic: Sail away","Add the two numbers in each square, then colour it by the key.","Add small numbers to 6 and use the answer to colour a mosaic.",
   NO("<b>+</b> means put together. 2 + 1: hold up 2 fingers, then 1 more. Count them all: 3. Adding 0 means adding nothing, so 4 + 0 is still 4."),
   MOSN6("Adding to 6",["llwlll","llwwll","llwwwl","llnlll","nnnnnn","bbbbbb"],
    {l:[6,'light blue'],w:[5,'red'],n:[4,'brown'],b:[3,'blue']},QADDN,71),
   NO("<b>What did you find?</b> A ______________ on the sea. &nbsp; How many red squares? ______")),
  pg("Mosaic: The pink tree","Find the number in each square, then colour it by the key.","Know the numbers 6 to 10 and use them to colour a mosaic.",
   NO("These are big numbers! 6, 7, 8, 9, 10. A grown-up can point to each number on the key and say it with you."),
   MOSN6("Numbers 6 to 10",["lllyyl","lppyyl","pppppl","lpppll","llnlll","gggggg"],
    {l:[6,'light blue'],y:[7,'yellow'],p:[8,'pink'],n:[9,'brown'],g:[10,'green']},QNUM,73),
   NO("<b>Count it:</b> How many yellow squares? ______ &nbsp; How many brown squares? ______")),
  pg("Cut and stick: Big or small?","Cut out the cards. Sort them and stick each one in the right column.","Sort things by size, and numbers up to 5 or more than 5.",
   NO("A grown-up reads each card. Think: is it <b>big</b> like an elephant, or <b>small</b> like an ant?"),
   SO("1. Big or small?",["Big","Small"],[PC('elephant','elephant'),PC('ant','ant'),PC('bus','bus'),PC('mouse','mouse'),PC('spouting-whale','whale'),PC('lady-beetle','ladybird'),PC('house','house'),PC('cherries','cherries')],[0,1,0,1,0,1,0,1]),
   SO("2. Up to 5, or more than 5?",["1 to 5","6 to 10"],["3","8","1","7","5","10","2","6","4","9"],[0,1,0,1,0,1,0,1,0,1])),
  pg("Cut and stick: Round or corners?","Cut out the cards. Sort them and stick each one in the right column.","Sort shapes around us, and things that are heavy or light.",
   NO("A <b>circle</b> is round and has no corners. A <b>square</b> and a <b>triangle</b> have corners. Run your finger round each picture to feel it."),
   SO("1. Round, or has corners?",["Round","Has corners"],[PC('coin','coin'),PC('window','window'),PC('full-moon','full moon'),PC('triangular-flag','flag'),PC('cookie','biscuit'),PC('framed-picture','picture frame'),PC('soccer-ball','ball'),PC('pizza','pizza slice')],[0,1,0,1,0,1,0,1]),
   SO("2. Heavy or light?",["Heavy","Light"],[PC('cow','cow'),PC('feather','feather'),PC('rock','big rock'),PC('balloon','balloon'),PC('tractor','tractor'),PC('leaf-fluttering-in-wind','leaf')],[0,1,0,1,0,1])),
  pg("Number tracing strips: 1 to 5","Trace the grey numbers. Start at the dark one and go slowly.","Write the numbers 1 to 5 neatly.",
   TR("Trace each number",["1","2","3","4","5"],6),
   BX("Write the missing numbers on the strip",["1|2|{{3}}|4|{{5}}|6|{{7}}|8|{{9}}|10"])),
  pg("Number tracing strips: 6 to 10 and counting","Trace the grey numbers, then fill in the counting strips.","Write the numbers 6 to 10 neatly, and count forwards and back.",
   TR("Trace each number",["6","7","8","9","10"],6),
   BX("Count on and count back",["11|12|{{13}}|14|{{15}}|16|{{17}}|18|{{19}}|20","10|9|{{8}}|7|{{6}}|5|{{4}}|3|{{2}}|1"])),
  pg("Challenge cards ★★★: Number riddles","A grown-up reads each riddle. Think, then write or say the number.","Solve number riddles with numbers to 10 and one more or one less.",
   F("Who am I?",["I come just after 4. I am {{5}}.","I come just before 3. I am {{2}}.","I am one more than 6. I am {{7}}.","I am one less than 10. I am {{9}}.",
    "I come between 7 and 9. I am {{8}}.","I am the number of fingers on one hand. I am {{5}}.","I am how many sides a triangle has. I am {{3}}.","I am how many sides a square has. I am {{4}}.",
    "1 + 1 makes me. I am {{2}}.","3 + 3 makes me. I am {{6}}."],2),
   PI("Count and circle how many.",[[6,'star',[5,6,7]],[9,'heart',[8,9,10]],[4,'circle',[3,4,5]],[7,'square',[6,7,8]]]),
   NO("<b>Make your own:</b> Say a riddle to a grown-up. &nbsp; I come just after ______. I am ______.")),
  pg("Challenge cards ★★★: Think it through","Read each card. Think, then answer. Tell a grown-up how you know.","Reason about numbers, groups and patterns: true or false, more and what comes next.",
   CH("1. True or false? Circle.",[["5 is more than 3",0],["2 + 1 = 4",1],["A circle has no corners",0],["9 comes after 10",1],["4 + 0 = 4",0]],TF),
   CM("2. Circle the group with more.",[[5,3,'star'],[4,7,'heart']]),
   PT("3. What comes next? Draw it in the box.",[[['circle','square','circle','square','circle'],'square'],[['star','star','heart','star','star'],'heart'],[['tri','circle','tri','circle','tri'],'circle']]),
   NO("<b>My fun pack stars</b>: colour a star for each page you finished. ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆"))
 ]);
});
