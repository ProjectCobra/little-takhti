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
