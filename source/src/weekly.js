/* Weekly topics after the content depth programme (term plan "Weekly topics: Week 18" batches).
   data.js runs WEEKLY after POSTERS, so each new topic and its depth pages sit at the very end of their subject
   and no existing page number (5-a-day, fun pack, posters) moves.
   WEEKLY.push(({addTopic,addPages})=>{ addTopic(sid,TP(...)); addPages(sid,topic,[pg(...)]) }) */
const WEEKLY=[];

/* ===================== Nursery, Week 18 (topic 16) ===================== */
WEEKLY.push(({addTopic,addPages})=>{
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HOW=WR('How did I do? Write or say one thing you can do now.',['I can ______________________________.']);
 const IN=['i','n','r','k'],AT=['add','take away'],NN=['needs it','does not need it'];

 /* ---------- English: Sounds i, n, r, k ---------- */
 const E='nursery-english';
 addTopic(E,TP("Sounds i, n, r, k","",[
  pg("The Sound i","Listen to the big idea. Then circle yes if you hear i.","Hear the short i sound in words.",
   CN(["lady-beetle","pig","fish"],"The letter i says /i/ as in insect, ink and in. We hear it in the middle of pig and fish too.","Letter i"),
   CP("Do you hear i? Circle yes or no.",[["pig","pig",0],["fish","fish",0],["sun","sun",1],["wastebasket","bin",0],["cat","cat",1],["safety-pin","pin",0]],YN),
   CH("Does it start with i? Circle.",[["insect",0],["ink",0],["apple",1],["in",0]],YN)),
  pg("Write i and I","Trace the letters. Say /i/ each time.","Trace small i and capital I.",TR("",["i","I"],6),
   {t:"circ",h:"Circle every i.",items:["i","l","i","j","i","t","i","l","i","j"],correct:["i"]},
   F("Write i to finish the word.",["p{{i}}g","f{{i}}sh","b{{i}}n","p{{i}}n","s{{i}}t","{{i}}nk"],3)),
  pg("The Sound n","Listen to the big idea. Then write n to finish each word.","Hear and write the n sound.",
   CN(["nest-with-eggs","nose"],"The letter n says /n/ as in nest and nose. Your tongue touches the top of your mouth and the sound comes out of your nose.","Letter n"),
   FP("",[["nest-with-eggs","{{n}}est"],["nose","{{n}}ose"],["notebook","{{n}}otebook"],["nut-and-bolt","{{n}}ut"],["necktie","{{n}}ecktie"],["full-moon","{{n}}ight sky"]],2),
   CH("Does it start with n? Circle.",[["net",0],["hat",1],["nine",0],["bed",1]],YN)),
  pg("Write n and N","Trace the letters. Say /n/ each time.","Trace small n and capital N.",TR("",["n","N"],6),
   {t:"circ",h:"Circle every n.",items:["n","m","n","h","n","u","n","m","n","r"],correct:["n"]},
   F("Write n to finish the word.",["{{n}}et","{{n}}ut","su{{n}}","pe{{n}}","{{n}}ap","te{{n}}"],3)),
  pg("The Sound r","Listen to the big idea. Then write r to finish each word.","Hear and write the r sound.",
   CN(["rabbit","rocket"],"The letter r says /r/ as in rabbit and rocket. Growl like a little tiger: rrrr!","Letter r"),
   FP("",[["rabbit","{{r}}abbit"],["rocket","{{r}}ocket"],["rose","{{r}}ose"],["rainbow","{{r}}ainbow"],["robot","{{r}}obot"],["radio","{{r}}adio"]],2),
   CH("Does it start with r? Circle.",[["red",0],["sun",1],["run",0],["map",1]],YN)),
  pg("Write r and R","Trace the letters. Say /r/ each time.","Trace small r and capital R.",TR("",["r","R"],6),
   {t:"circ",h:"Circle every r.",items:["r","n","r","v","r","n","r","h","r","v"],correct:["r"]},
   F("Write r to finish the word.",["{{r}}ed","{{r}}at","{{r}}un","{{r}}ug","{{r}}ip","{{r}}ag"],3)),
  pg("The Sound k","Listen to the big idea. Then write k to finish each word.","Hear and write the k sound.",
   CN(["kite","key"],"The letter k says /k/ as in kite and key. It is the same sound as c in cat. Make it at the back of your mouth.","Letter k"),
   FP("",[["kite","{{k}}ite"],["key","{{k}}ey"],["kangaroo","{{k}}angaroo"],["keyboard","{{k}}eyboard"],["crown","{{k}}ing"],["kitchen-knife","{{k}}itchen"]],2),
   CH("Does it start with k? Circle.",[["kid",0],["dog",1],["kit",0],["pot",1]],YN)),
  pg("Write k and K","Trace the letters. Say /k/ each time.","Trace small k and capital K.",TR("",["k","K"],6),
   {t:"circ",h:"Circle every k.",items:["k","h","k","l","k","x","k","h","k","t"],correct:["k"]},
   F("Write k to finish the word.",["{{k}}ite","{{k}}ey","{{k}}id","{{k}}it","{{k}}ing","{{k}}ick"],3)),
  pg("Which Sound?","Say the picture name. Circle its first sound.","Tell apart the sounds i, n, r and k.",
   CP("",[["rabbit","rabbit",2],["nose","nose",1],["kite","kite",3],["lady-beetle","insect",0],["nest-with-eggs","nest",1],["rocket","rocket",2],["key","key",3],["kangaroo","kangaroo",3]],IN),
   SO("Write each word in the right box.",["starts with n","starts with r"],["nut","rat","net","red","nap","run"],[0,1,0,1,0,1])),
  pg("Sound Hunt","Draw something that starts with r and something that starts with k. Then trace the words.","Find and draw things that start with r and k.",
   DR("r: rabbit, rose, robot ...",150),DR("k: kite, key, king ...",150),TR("",["ink","nut","run","kit"],3))],
  "Sounds i, n, r and k: children hear each sound at the start (and i in the middle) of words, trace small and capital letters, and spot which first sound a picture has.",
  ["Say the sound, not the letter name: /r/ not 'ar'.","Hunt for things at home that start with n, r or k.","Trace the letter in the air, then on paper."],
  ["Fly a paper kite and say: k, k, kite!","Play I spy: I spy something that starts with /r/."],
  "r and n look alike. Show that r is a short stick with a little arm, and n has a full bridge.",
  ["Kiki's Kite","Kiki the kangaroo had a red kite. 'Run, run!' said Rabbit. Kiki ran and the kite flew up into the sky, over the nest and over the rainbow. Ask: What colour was Kiki's kite?"]));
 addPages(E,"Sounds i, n, r, k",[
  pg("Sounds Warm-up ★","Start here if these sounds are new. Say each word with a grown-up.","Hear and trace i, n, r and k with help.",
   CN(["lady-beetle","nest-with-eggs","rabbit","kite"],"i insect · n nest · r rabbit · k kite","Look and say"),
   TR("A. Trace.",["i","n","r","k"],6),
   FP("B. Trace the first letter.",[["nose","{{n}}ose"],["rose","{{r}}ose"],["key","{{k}}ey"],["robot","{{r}}obot"]],2)),
  pg("Sounds Challenge ★★★","A grown-up reads each question. Think carefully.","Hear first and middle sounds and spot the odd one out.",
   CH("A. Which one does not start with the same sound? Circle it.",[["",["rabbit","rose","kite"],2],["",["nest","key","nose"],1],["",["kite","king","nut"],2],["",["robot","radio","nose"],2]]),
   CH("B. What am I? Circle.",[["I fly high on a string.",["kite","key"],0],["I open a door.",["key","nest"],0],["Birds lay eggs in me.",["nest","rocket"],0],["I hop and have long ears.",["rabbit","robot"],0]]),
   CH("C. Is the sound in the middle? Circle yes or no.",[["Do you hear i in pig?",0],["Do you hear i in cat?",1],["Do you hear i in fish?",0],["Do you hear i in dog?",1]],YN),
   F("D. Write the missing sound.",["{{r}}un","pi{{n}}","{{k}}it","s{{i}}t"],4)),
  pg("Topic Test: Sounds i, n, r, k (1)","A grown-up reads each question and marks the test out of 20.","Check the sounds i, n, r and k.",
   SC(20,10,16),
   CP("1. Circle the first sound. (4 marks)",[["rabbit","rabbit",2],["kite","kite",3],["nose","nose",1],["key","key",3]],IN),
   F("2. Write the first sound. (2 marks)",["{{r}}ocket","{{n}}est"],2),
   TR("3. Trace. (4 marks)",["i n","r k"],3)),
  pg("Topic Test: Sounds i, n, r, k (2)","Add up your marks from both pages.","Write first sounds and hear i in words.",
   FP("4. Write the first letter. (4 marks)",[["robot","{{r}}obot"],["kangaroo","{{k}}angaroo"],["notebook","{{n}}otebook"],["rainbow","{{r}}ainbow"]],2),
   CH("5. Do you hear i? Circle. (4 marks)",[["pig",0],["sun",1],["fish",0],["bed",1]],YN),
   DR("6. Draw something that starts with k. (2 marks)",120),
   HOW),
  pg("Word Mat: Sounds i, n, r, k","Keep this mat on the table. Point to each picture and say the sound.","Know the sounds i, n, r, k and words that start with them.",
   CN(["lady-beetle","pig","fish"],"i · insect · pig · fish","i says /i/"),
   CN(["nest-with-eggs","nose","notebook"],"n · nest · nose · notebook","n says /n/"),
   CN(["rabbit","rocket","rose"],"r · rabbit · rocket · rose","r says /r/"),
   CN(["kite","key","kangaroo"],"k · kite · key · kangaroo","k says /k/"),
   BK(["in","ink","nest","nose","net","run","red","rabbit","kite","key"]))]);

 /* ---------- Maths: Taking away with pictures ---------- */
 const M='nursery-maths';
 addTopic(M,TP("Taking away with pictures","",[
  pg("Take Away","Listen to the big idea. Cross out the ones that go away. Count how many are left.","Know that take away means some go away.",
   CN(["red-apple","red-apple","red-apple"],"Take away means some go away. There are 3 apples. Ali eats 1. Now 2 apples are left. 3 take away 1 is 2.","Take away"),
   {t:"picsub",h:"",items:[[3,1,'circle'],[4,1,'star'],[5,2,'heart'],[4,2,'square']]}),
  pg("Cross and Count","Cross out the last ones. Count what is left. Write the answer.","Take away by crossing out pictures.",
   {t:"picsub",h:"",items:[[5,1,'star'],[3,2,'heart'],[6,2,'circle'],[4,3,'square'],[5,3,'tri'],[6,1,'star']]}),
  pg("How Many Left?","Look and listen. Write how many are left.","Find how many are left after some go away.",
   FP("",[["balloon","5 balloons. 1 pops. {{4}} are left."],["duck","4 ducks. 2 swim away. {{2}} are left."],["cookie","3 cookies. I eat 1. {{2}} are left."],["bird","6 birds. 3 fly away. {{3}} are left."],["fish","5 fish. 2 swim off. {{3}} are left."],["red-apple","4 apples. 1 falls. {{3}} are left."]],2)),
  pg("Take Away Stories","Listen to each story. Use your fingers. Write the answer.","Solve take away stories to 6.",
   CN(["hand-with-fingers-splayed"],"Show the first number on your fingers. Fold down the ones that go away. Count the fingers still up.","Use your fingers"),
   WP("",["Sara has 5 crayons. She gives 1 to Ali. Now she has {{4}} crayons.","There are 4 cars. 2 drive away. {{2}} cars are left.","6 frogs sit on a log. 1 jumps in the pond. {{5}} frogs are left.","Dada has 3 oranges. He eats 1. He has {{2}} oranges.","5 kites fly. 3 come down. {{2}} kites still fly."])),
  pg("Counting Back","Listen to the big idea. Start on the first number and hop back.","Count back to take away.",
   CN(["rabbit"],"To take away, count back. Start at 5. Hop back 2: 4, 3. So 5 take away 2 is 3.","Hop back"),
   {t:"numline"},
   F("",["Start at 4. Hop back 1. You land on {{3}}.","Start at 6. Hop back 2. You land on {{4}}.","Start at 5. Hop back 3. You land on {{2}}.","Start at 3. Hop back 1. You land on {{2}}."],1)),
  pg("Finger Take Away","Show the number on your fingers. Fold some down. Write how many are up.","Take away with fingers.",
   F("",["5 fingers, fold 1. {{4}} are up.","5 fingers, fold 2. {{3}} are up.","4 fingers, fold 1. {{3}} are up.","3 fingers, fold 2. {{1}} is up.","6 fingers, fold 3. {{3}} are up.","2 fingers, fold 1. {{1}} is up."],2),
   CH("Circle the right answer.",[["4 take away 2",["2","3"],0],["5 take away 1",["4","6"],0],["3 take away 3",["0","3"],0],["6 take away 2",["5","4"],1]])),
  pg("None Left","Listen to the big idea. Then cross out and write the answer.","Know that taking all away leaves zero.",
   CN(["cookie","cookie"],"If we take away all of them, none are left. None is zero, 0. 2 cookies, eat 2, 0 left!","Zero left"),
   {t:"picsub",h:"",items:[[2,2,'circle'],[3,3,'heart'],[4,0,'star'],[3,1,'square']]},
   F("",["3 take away 3 is {{0}}.","5 take away 0 is {{5}}."],1)),
  pg("Add or Take Away?","Listen to each story. Circle add or take away. Then write the answer.","Tell adding stories from take away stories.",
   CH("",[["3 birds sit. 1 more comes.",AT,0],["4 balls. 1 rolls away.",AT,1],["2 cats. 2 more come.",AT,0],["5 eggs. 2 break.",AT,1]]),
   WP("",["3 birds sit. 1 more comes. Now there are {{4}} birds.","4 balls. 1 rolls away. {{3}} balls are left.","2 cats and 2 more cats make {{4}} cats.","5 eggs. 2 break. {{3}} eggs are left."])),
  pg("Write the Sum","Look at the pictures in your head. Write the answer.","Write take away sums to 6.",
   F("",["3 − 1 = {{2}}","4 − 2 = {{2}}","5 − 1 = {{4}}","6 − 2 = {{4}}","4 − 1 = {{3}}","5 − 3 = {{2}}","2 − 2 = {{0}}","6 − 3 = {{3}}"],2),
   {t:"picsub",h:"Cross out and check.",items:[[6,4,'heart'],[5,4,'circle']]}),
  pg("Snack Time","Draw 5 biscuits on the plate. Cross out 2 that you eat. Write how many are left.","Make your own take away picture.",
   DR("5 biscuits on a plate",450),WR("",["I ate 2. ______ are left.","5 − 2 = ______"]))],
  "Taking away with pictures: some things go away and we count what is left. Children cross out pictures, fold down fingers, hop back on a number line and solve short take away stories up to 6, including taking all away to leave zero.",
  ["Use real things: 5 grapes, eat 2, count what is left.","Say the story first, then do it, then say the answer.","Fold fingers down as things go away."],
  ["Take away stories at snack time: 4 biscuits, eat 1. How many left?","Line up toys, hide some under a cloth and ask how many are left."],
  "Children sometimes count all the pictures again, including the crossed-out ones. Remind them to count only the ones still there.",
  ["Five Little Biscuits","Ammi put 5 biscuits on a plate. Bilal ate 1. Munna the cat sniffed 1 and it fell on the floor! Bilal counted: 'One, two, three. 3 biscuits left!' Ask: How many biscuits did Ammi put on the plate?"]));
 addPages(M,"Taking away with pictures",[
  pg("Take Away Warm-up ★","Start here if take away is new. Use real buttons or beans first.","Take away from small groups with help.",
   CN(["red-apple","red-apple"],"2 apples. Eat 1. 1 is left.","Look and say"),
   {t:"picsub",h:"A. Cross out 1. Count what is left.",items:[[2,1,'circle'],[3,1,'star'],[4,1,'heart']]},
   F("B. Use your fingers.",["2 fingers, fold 1. {{1}} is up.","3 fingers, fold 1. {{2}} are up."],1),
   DR("C. Draw 3 balls. Cross out 1.",120)),
  pg("Take Away Challenge ★★★","A grown-up reads each question. Think carefully.","Solve take away puzzles, spot mistakes and find missing numbers.",
   CH("A. True or false? Circle.",[["4 take away 1 is 3.",0],["5 take away 2 is 4.",1],["3 take away 3 is 0.",0],["6 take away 1 is 7.",1]],TF),
   F("B. How many went away?",["5 birds. Some fly away. 3 are left. {{2}} flew away.","4 sweets. I eat some. 1 is left. I ate {{3}}.","6 balloons. Some pop. 4 are left. {{2}} popped."],1),
   CH("C. Which is more? Circle.",[["5 − 1 or 5 − 3",["5 − 1","5 − 3"],0],["4 − 2 or 4 − 0",["4 − 2","4 − 0"],1]]),
   WP("D. Think and write.",["Ali had 6 marbles. He lost 2, then found 1. Now he has {{5}} marbles."])),
  pg("Topic Test: Taking Away (1)","A grown-up reads each question and marks the test out of 20.","Check taking away with pictures.",
   SC(20,10,16),
   {t:"picsub",h:"1. Cross out and write. (6 marks)",items:[[4,1,'star'],[5,2,'circle'],[3,2,'heart'],[6,3,'square'],[5,1,'tri'],[2,2,'star']]},
   {t:"numline"},
   F("2. Hop back on the number line. (2 marks)",["Start at 5. Hop back 1. {{4}}","Start at 6. Hop back 3. {{3}}"],1)),
  pg("Topic Test: Taking Away (2)","Add up your marks from both pages.","Check take away stories and sums.",
   WP("3. Listen and write. (4 marks)",["4 ducks. 1 swims away. {{3}} are left.","5 cakes. We eat 2. {{3}} are left.","3 hats. 3 blow away. {{0}} are left.","6 cars. 1 drives off. {{5}} are left."]),
   F("4. Write the answer. (4 marks)",["3 − 2 = {{1}}","5 − 3 = {{2}}","4 − 4 = {{0}}","6 − 1 = {{5}}"],2),
   CH("5. Add or take away? Circle. (4 marks)",[["2 birds. 1 more comes.",AT,0],["4 eggs. 1 breaks.",AT,1],["3 kites. 2 fly off.",AT,1],["1 cat. 2 more come.",AT,0]]),
   HOW),
  pg("Word Mat: Taking Away","Keep this mat on the table. Say the words and show them with fingers.","Know take away words and how to take away.",
   CN(["red-apple","red-apple","red-apple"],"3 apples. Eat 1. 2 are left. 3 − 1 = 2","Take away"),
   {t:"picsub",h:"Cross out to take away.",items:[[5,2,'star']]},
   {t:"numline"},
   NO("<b>Hop back</b> on the number line: start at 6, hop back 2, land on 4."),
   NO("<b>None left</b>: take away all of them and 0 are left."),
   BK(["take away","left","cross out","fewer","count back","none","zero","minus","how many","fingers"]))]);

 /* ---------- General Knowledge: Plants around us ---------- */
 const G='nursery-gk';
 addTopic(G,TP("Plants around us","",[
  pg("Plants Are Living","Listen to the big idea. Then circle yes or no.","Know that plants are living things that grow.",
   CN(["potted-plant","deciduous-tree","sunflower"],"Plants are living things. They grow bigger, they need water and sun, and they make new seeds. Trees, grass and flowers are all plants.","Plants"),
   CP("Is it a plant? Circle yes or no.",[["deciduous-tree","a tree",0],["rock","a rock",1],["sunflower","a sunflower",0],["cactus","a cactus",0],["teddy-bear","a teddy",1],["herb","grass",0]],YN),
   CH("Circle yes or no.",[["Plants grow.",0],["Plants need water.",0],["A chair is a plant.",1]],YN)),
  pg("Parts of a Plant","Listen to the big idea. Then write the words from the box.","Name the parts of a plant.",
   CN(["sunflower","seedling"],"A plant has parts. The roots hold it in the soil and drink water. The stem holds it up. The leaves are green. The flower is the pretty part.","Plant parts"),
   BK(["roots","stem","leaves","flower"]),
   F("",["The {{roots}} are under the soil.","The {{stem}} holds the plant up.","The {{leaves}} are green.","The {{flower}} can be red, yellow or pink."],1)),
  pg("What Plants Need","Listen to the big idea. Then circle needs it or does not need it.","Know what plants need to grow.",
   CN(["droplet","sun","seedling"],"Plants need water, sunlight, air and soil to grow. A plant in a dark cupboard with no water will droop and die.","Plants need"),
   CP("",[["droplet","water",0],["sun","sunlight",0],["candy","sweets",1],["television","TV",1],["wind-face","air",0],["rock","soil",0]],NN)),
  pg("Trees","Listen to the big idea. Then write the word from the box.","Know some trees and what they give us.",
   CN(["deciduous-tree","palm-tree","evergreen-tree"],"Trees are big plants with a strong woody trunk. A mango tree gives us mangoes, a palm tree gives us dates and coconuts, and all trees give us shade.","Trees"),
   BK(["mango","palm","shade","trunk"]),
   F("",["Mangoes grow on a {{mango}} tree.","Dates grow on a {{palm}} tree.","A tree has a strong {{trunk}}.","We sit in the {{shade}} of a tree."],1)),
  pg("Flowers","Look at each flower. Write its name from the box. Then colour the flowers.","Name some flowers.",
   BK(["rose","sunflower","tulip","hibiscus"]),
   FP("",[["rose","a red {{rose}}"],["sunflower","a big yellow {{sunflower}}"],["tulip","a pink {{tulip}}"],["hibiscus","a red {{hibiscus}}"]],2),
   CH("Circle yes or no.",[["Flowers smell nice.",0],["Bees visit flowers.",0],["Flowers grow on rocks in the sky.",1]],YN)),
  pg("From Seed to Plant","Listen to the big idea. Then fill in the words in order.","Know that a plant grows from a seed.",
   CN(["beans","seedling"],"A plant grows from a seed. Put a seed in soil and water it. A tiny shoot comes up. It grows into a plant, and the plant grows flowers.","Seeds grow"),
   BK(["seed","shoot","plant","flower"]),
   CY("",[["beans","a {{seed}}"],["seedling","a little {{shoot}}"],["potted-plant","a {{plant}}"],["sunflower","a {{flower}}"]])),
  pg("Food from Plants","Look at each picture. Circle fruit or vegetable.","Know that much of our food comes from plants.",
   CN(["mango","carrot","ear-of-corn"],"Lots of our food comes from plants. Fruits like mangoes and bananas grow on plants. Vegetables like carrots and potatoes grow too. Rice and wheat for roti are plants!","Food from plants"),
   CP("",[["mango","mango",0],["carrot","carrot",1],["banana","banana",0],["potato","potato",1],["red-apple","apple",0],["onion","onion",1]],["fruit","vegetable"])),
  pg("Plants Help Us","Listen to the big idea. Then draw a line.","Know that plants give us food, wood, shade and clean air.",
   CN(["wood","t-shirt","deciduous-tree"],"Plants help us in many ways. They give us food to eat, wood for tables and doors, cotton for our clothes, shade on a hot day and clean air to breathe.","Plants help"),
   MA("Draw a line.",["wood","cotton","tree","mango"],["food","shade","clothes","a table"]),
   CH("Circle yes or no.",[["Plants give us clean air.",0],["Cotton clothes come from a plant.",0]],YN)),
  pg("Caring for Plants","Circle yes for a good thing to do. Then listen and count.","Know how to look after plants.",
   CH("",[["Water the plants.",0],["Pull the flowers off.",1],["Put the plant in the sun.",0],["Step on the little plants.",1],["Plant a seed and water it.",0]],YN),
   WP("Listen and count.",["There are 3 pots. Abbu brings 1 more. Now there are {{4}} pots.","A tree has 5 mangoes. 2 fall down. {{3}} mangoes are left.","Sara plants 2 seeds and Ali plants 2 seeds. They plant {{4}} seeds."])),
  pg("My Plant","Draw a plant with roots, a stem, leaves and a flower. Then finish the sentence.","Draw and label a plant.",
   DR("My plant",410),BK(["roots","stem","leaves","flower"]),WR("",["My plant needs water and ______________."]))],
  "Plants around us: plants are living things that grow; they have roots, a stem, leaves and flowers; they need water, sunlight, air and soil; they grow from seeds; and they give us food, wood, cotton, shade and clean air.",
  ["Go on a plant walk and name trees, grass and flowers.","Touch a leaf, a stem and a flower together.","Water a pot plant together every day."],
  ["Grow a bean in a wet tissue in a glass and watch the roots come out.","Sort fruit and vegetables in the kitchen basket."],
  "Children may think plants are not alive because they do not move. Show how a plant grows taller and turns to the light.",
  ["The Little Bean","Hira put a bean in a cup of soil and gave it water. She put it by the sunny window. Every morning she looked. On day four, a tiny green shoot popped up! 'Hello, little plant!' said Hira. Ask: Where did Hira put her cup?"]));
 addPages(G,"Plants around us",[
  pg("Plants Warm-up ★","Start here if plants are new. Go outside and look at a real plant first.","Name plants and plant parts with help.",
   CN(["deciduous-tree","sunflower","herb"],"tree · flower · grass","Look and say"),
   FP("A. Say the word. Trace the first letter.",[["deciduous-tree","{{t}}ree"],["sunflower","{{f}}lower"],["seedling","{{p}}lant"],["leaf-fluttering-in-wind","{{l}}eaf"]],2),
   MA("B. Draw a line.",["water","sun","seed"],["droplet","sunshine","a tiny plant"]),
   DR("C. Draw a green leaf.",120)),
  pg("Plants Challenge ★★★","A grown-up reads each question. Think carefully.","Use what you know about plants to solve puzzles.",
   CH("A. Which one is not a plant? Circle it.",[["",["tree","grass","rock"],2],["",["rose","cat","tulip"],1],["",["mango tree","palm tree","car"],2]]),
   CH("B. What am I? Circle.",[["I am under the soil. I drink water.",["roots","flower"],0],["I hold the plant up.",["stem","leaf"],0],["I am pretty and bees visit me.",["flower","root"],0],["Plants need me. I shine in the sky.",["sun","moon"],0]]),
   CH("C. True or false? Circle.",[["A plant grows from a seed.",0],["Plants grow best in a dark cupboard.",1],["Carrots grow on trees.",1],["Trees give us shade.",0]],TF),
   F("D. Put in order: seed, flower, shoot.",["first a {{seed}}, then a {{shoot}}, then a {{flower}}"],1)),
  pg("Topic Test: Plants (1)","A grown-up reads each question and marks the test out of 20.","Check plants and what they need.",
   SC(20,10,16),
   CP("1. Is it a plant? Circle. (4 marks)",[["sunflower","sunflower",0],["rock","rock",1],["deciduous-tree","tree",0],["teddy-bear","teddy",1]],YN),
   CP("2. Does a plant need it? Circle. (4 marks)",[["droplet","water",0],["sun","sunlight",0],["candy","sweets",1],["television","TV",1]],NN),
   BK(["roots","stem","leaves","flower"]),
   F("3. Write. (2 marks)",["The {{roots}} drink water.","The {{leaves}} are green."],1)),
  pg("Topic Test: Plants (2)","Add up your marks from both pages.","Check seeds, food from plants and caring for plants.",
   CP("4. Fruit or vegetable? Circle. (4 marks)",[["mango","mango",0],["carrot","carrot",1],["banana","banana",0],["potato","potato",1]],["fruit","vegetable"]),
   CH("5. Good or not good? Circle. (4 marks)",[["Water the plant.",["good","not good"],0],["Pull off the leaves.",["good","not good"],1],["Put it in the sun.",["good","not good"],0],["Step on it.",["good","not good"],1]]),
   DR("6. Draw a seed growing into a plant. (2 marks)",120),
   HOW),
  pg("Word Mat: Plants Around Us","Keep this mat on the table. Point to each picture and say the word.","Know plant words, plant parts and what plants need.",
   CN(["deciduous-tree","sunflower","herb","cactus"],"tree · flower · grass · cactus","Plants"),
   CN(["seedling"],"roots under the soil · stem holds it up · green leaves · pretty flower","Plant parts"),
   CN(["droplet","sun","wind-face"],"water · sunlight · air · soil","Plants need"),
   CN(["beans","seedling","potted-plant","sunflower"],"seed · shoot · plant · flower","A plant grows"),
   BK(["plant","seed","root","stem","leaf","flower","tree","water","sun","grow"]))]);

 /* ---------- Urdu: تین حرفی الفاظ ---------- */
 const U='nursery-urdu';
 addTopic(U,TP("تین حرفی الفاظ","Three letter words",[
  pg("تین حرف، ایک لفظ|Three letters, one word","سنیں اور دیکھیں۔ پھر حروف جوڑ کر لفظ لکھیں۔","Join three letters to make a word.",
   CN(["dog-face"],"ک + ت + ا = کتا۔ تین حرف مل کر ایک لفظ بناتے ہیں۔","تین حرف"),
   BK(["کتا","بلی","مور","شیر"]),
   F("",["ک + ت + ا = {{کتا}}","ب + ل + ی = {{بلی}}","م + و + ر = {{مور}}","ش + ی + ر = {{شیر}}"],1,1)),
  pg("جانور|Animals","تصویر دیکھیں۔ ڈبے سے لفظ لکھیں۔","Name animals with three letter words.",
   BK(["کتا","بلی","مور","شیر","بطخ","ہرن"]),
   FP("",[["dog-face","{{کتا}}"],["cat","{{بلی}}"],["peacock","{{مور}}"],["lion","{{شیر}}"],["duck","{{بطخ}}"],["deer","{{ہرن}}"]],2)),
  pg("لکھیں|Trace","لفظوں پر لکھیں۔ ہر لفظ بولیں۔","Trace three letter animal words.",TR("",["کتا","بلی","مور","شیر"],3),
   CH("صحیح جواب پر دائرہ لگائیں۔",[["کون بھونکتا ہے؟",["کتا","مور"],0],["کون میاؤں کرتی ہے؟",["بلی","بطخ"],0],["کون ناچتا ہے؟",["مور","شیر"],0]])),
  pg("چیزیں|Things","تصویر دیکھیں۔ ڈبے سے لفظ لکھیں۔","Name things with three letter words.",
   BK(["سیب","شہد","قلم","برف","کار","ریل"]),
   FP("",[["red-apple","{{سیب}}"],["honey-pot","{{شہد}}"],["pen","{{قلم}}"],["snowflake","{{برف}}"],["automobile","{{کار}}"],["train","{{ریل}}"]],2)),
  pg("میرا چہرہ|My face","سنیں اور دیکھیں۔ پھر لفظ لکھیں اور ان پر لکھیں۔","Name face words with three letters.",
   CN(["nose","ear","mouth"],"ناک سے ہم سونگھتے ہیں۔ کان سے ہم سنتے ہیں۔ منہ سے ہم کھاتے اور بولتے ہیں۔","چہرہ"),
   FP("",[["nose","{{ناک}}"],["ear","{{کان}}"],["mouth","{{منہ}}"]],3),
   TR("",["ناک","کان","منہ"],4)),
  pg("حرف الگ کریں|Break the word","لفظ کے تینوں حرف الگ الگ لکھیں۔","Break a word into its three letters.",
   CN(["automobile"],"کار = ک + ا + ر۔ ہر لفظ کو توڑ کر اس کے حرف سنیں۔","حرف الگ"),
   F("",["کار = ک + {{ا}} + ر","سیب = س + ی + {{ب}}","قلم = {{ق}} + ل + م","ناک = ن + {{ا}} + ک","برف = ب + {{ر}} + ف","ریل = ر + ی + {{ل}}"],1,1)),
  pg("صحیح لفظ|Right word","تصویر دیکھیں۔ صحیح لفظ پر دائرہ لگائیں۔","Choose the right word for a picture.",
   {t:"choice",h:"",img:["lion","duck","red-apple","ear","ox","owl"],items:[["",["شیر","مور"],0],["",["بلی","بطخ"],1],["",["سیب","قلم"],0],["",["ناک","کان"],1],["",["بیل","ریل"],0],["",["کتا","الو"],1]]},
   CH("کون سا لفظ جانور ہے؟ دائرہ لگائیں۔",[["",["ہرن","قلم"],0],["",["کار","بیل"],1],["",["الو","سیب"],0],["",["برف","مور"],1]])),
  pg("ملائیں|Match","اردو لفظ کو انگریزی سے ملائیں۔","Match three letter Urdu words to English.",
   MA("لکیر کھینچیں۔",["کتا","سیب","کار","کان","مور"],["apple","ear","dog","peacock","car"]),
   MA("لکیر کھینچیں۔",["شیر","قلم","برف","ناک"],["pen","nose","lion","snow"])),
  pg("گنتی|Count","سنیں اور جواب لکھیں۔","Count in short stories with three letter words.",
   WP("",["باغ میں ۲ مور ہیں۔ ۱ اور آیا۔ اب {{۳}} مور ہیں۔","پلیٹ میں ۴ سیب ہیں۔ علی نے ۱ کھایا۔ اب {{۳}} سیب ہیں۔","سڑک پر ۳ کاریں ہیں۔ ۲ اور آئیں۔ اب {{۵}} کاریں ہیں۔","تالاب میں ۵ بطخیں ہیں۔ ۲ چلی گئیں۔ اب {{۳}} بطخیں ہیں۔"]),
   CH("دائرہ لگائیں۔",[["کتنے کان؟",["۲","۳"],0],["کتنی ناک؟",["۱","۲"],0]])),
  pg("میری تصویر|My picture","اپنا پسندیدہ جانور بنائیں۔ پھر لفظوں پر لکھیں۔","Draw a favourite animal and trace words.",DR("میرا پسندیدہ جانور",290),TR("",["کتا","بلی","شیر"],3))],
  "Three letter Urdu words with pictures: children join three letters into a word (ک + ت + ا = کتا), read and write animal words (کتا، بلی، مور، شیر، بطخ، ہرن), things (سیب، شہد، قلم، برف، کار، ریل) and face words (ناک، کان، منہ), and break words back into letters.",
  ["Say each letter sound, then blend: ک، ت، ا … کتا!","Point to real things at home and say their Urdu names.","Clap once for each letter in a word."],
  ["Make word cards for کتا، بلی and سیب and stick them on pictures.","Play: I say a word, you tell me its first letter."],
  "Some letters change shape when joined, so a word may not look like its letters side by side. Show the letters joined and apart.",
  ["مور کا ناچ","بارش ہوئی تو باغ میں مور ناچنے لگا۔ کتا، بلی اور بطخ اسے دیکھنے آئے۔ سب نے تالیاں بجائیں۔ مور بہت خوش ہوا۔ سوال: بارش میں کون ناچا؟"]));
 addPages(U,"تین حرفی الفاظ",[
  pg("آسان مشق ★: تین حرفی الفاظ|Three Letter Words Warm-up ★","یہاں سے شروع کریں اگر یہ لفظ نئے ہیں۔ بڑوں کے ساتھ بولیں۔","Read and trace three letter words with help.",
   CN(["dog-face","cat","red-apple"],"کتا · بلی · سیب","دیکھیں اور بولیں"),
   TR("الف۔ لکھیں۔",["کتا","سیب"],4),
   MA("ب۔ لکیر کھینچیں۔",["کتا","بلی","سیب"],["apple","dog","cat"]),
   DR("ج۔ ایک سیب بنائیں۔",120)),
  pg("مشکل مشق ★★★: تین حرفی الفاظ|Three Letter Words Challenge ★★★","بڑے سوال پڑھ کر سنائیں۔ غور سے سوچیں۔","Join and break words and spot the odd one out.",
   CH("الف۔ کون سا لفظ الگ ہے؟ دائرہ لگائیں۔",[["",["کتا","بلی","کار"],2],["",["ناک","کان","ریل"],2],["",["سیب","شہد","شیر"],2]]),
   CH("ب۔ میں کون ہوں؟ دائرہ لگائیں۔",[["میں جنگل کا بادشاہ ہوں۔",["شیر","بطخ"],0],["میں بارش میں ناچتا ہوں۔",["مور","کتا"],0],["میں پٹری پر چلتی ہوں۔",["ریل","کار"],0],["مکھیاں مجھے بناتی ہیں۔",["شہد","برف"],0]]),
   F("ج۔ حرف جوڑ کر لفظ لکھیں۔",["ہ + ر + ن = {{ہرن}}","ب + ط + خ = {{بطخ}}","ب + ی + ل = {{بیل}}"],1,1)),
  pg("جانچ: تین حرفی الفاظ (۱)|Topic Test: Three Letter Words (1)","بڑے ہر سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔","Check three letter animal and thing words.",
   SC(20,10,16),
   BK(["کتا","بلی","شیر","سیب","کار","قلم"]),
   FP("۱۔ لفظ لکھیں۔ (۶ نمبر)",[["dog-face","{{کتا}}"],["cat","{{بلی}}"],["lion","{{شیر}}"],["red-apple","{{سیب}}"],["automobile","{{کار}}"],["pen","{{قلم}}"]],2),
   F("۲۔ حرف جوڑیں۔ (۳ نمبر)",["م + و + ر = {{مور}}","ن + ا + ک = {{ناک}}","ق + ل + م = {{قلم}}"],1,1)),
  pg("جانچ: تین حرفی الفاظ (۲)|Topic Test: Three Letter Words (2)","دونوں صفحوں کے نمبر جمع کریں۔","Check breaking words, matching and reading.",
   F("۳۔ حرف الگ لکھیں۔ (۴ نمبر)",["سیب = س + {{ی}} + ب","کان = ک + {{ا}} + ن","برف = {{ب}} + ر + ف","ریل = ر + ی + {{ل}}"],2,1),
   MA("۴۔ لکیر کھینچیں۔ (۳ نمبر)",["شیر","کان","برف"],["ear","snow","lion"]),
   CH("۵۔ دائرہ لگائیں۔ (۴ نمبر)",[["کون بھونکتا ہے؟",["کتا","مور"],0],["ہم کس سے سنتے ہیں؟",["کان","ناک"],0],["کون پانی میں تیرتی ہے؟",["بطخ","بلی"],0],["ہم کس سے لکھتے ہیں؟",["قلم","سیب"],0]]),
   WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔'])),
  pg("الفاظ کی تختی: تین حرفی الفاظ|Word Mat: Three Letter Words","یہ چٹائی میز پر رکھیں۔ ہر تصویر پر انگلی رکھ کر لفظ بولیں۔","Know three letter Urdu words.",
   CN(["dog-face","cat","peacock","lion","duck","deer"],"کتا · بلی · مور · شیر · بطخ · ہرن","جانور"),
   CN(["red-apple","honey-pot","pen","snowflake","automobile","train"],"سیب · شہد · قلم · برف · کار · ریل","چیزیں"),
   CN(["nose","ear","mouth"],"ناک · کان · منہ","چہرہ"),
   NO("<b>ک + ت + ا = کتا</b> &nbsp; تین حرف مل کر ایک لفظ بناتے ہیں۔"),
   BK(["کتا","بلی","مور","شیر","سیب","قلم","کار","ناک","کان","منہ"]))]);
 /* ---------- top-ups after the fill check (pages to 0.75 or more) ---------- */
 const mo=(sid,title,...b)=>{const p=PAGES[sid].findLast(x=>x.title===title);if(p)p.blocks=p.blocks.concat(b);else console.warn('weekly: no page',sid,title)};
 mo(E,'Write i and I',CH('Do you hear i? Circle.',[['big',0],['bag',1],['lip',0],['hot',1]],YN));
 mo(E,'The Sound n',CH('Does it end with n? Circle.',[['sun',0],['hat',1]],YN));
 mo(E,'Write n and N',CH('Does it start with n? Circle.',[['nap',0],['cap',1],['nut',0],['hut',1]],YN));
 mo(E,'The Sound r',CH('Circle the word that starts with r.',[['',['rug','mug'],0],['',['hat','rat'],1]]));
 mo(E,'Write r and R',CH('Does it start with r? Circle.',[['rug',0],['bug',1],['rip',0],['lip',1]],YN));
 mo(E,'The Sound k',CH('Circle the word that starts with k.',[['',['kid','lid'],0],['',['pit','kit'],1]]));
 mo(E,'Write k and K',CH('Does it start with k? Circle.',[['kick',0],['sick',1],['king',0],['ring',1]],YN));
 mo(E,'Word Mat: Sounds i, n, r, k',NO('<b>Look alike</b>: r has a little arm, n has a full bridge, i has a dot on top and k kicks out its legs.'),DR('Draw something that starts with n.',110));

 mo(M,'Take Away',F('Write.',['3 take away 1 is {{2}}.','4 take away 2 is {{2}}.','5 take away 2 is {{3}}.'],1),WP('',['Ali has 4 sweets. He eats 1. He has {{3}} sweets left.','There are 5 ducks. 2 swim away. {{3}} ducks are left.']));
 mo(M,'Cross and Count',CN(['balloon','balloon','balloon','balloon'],'Cross out the ones that go away, starting from the end. Then count only the ones that are left.','How to cross out'),
  F('Write.',['5 take away 1 = {{4}}','6 take away 2 = {{4}}','4 take away 3 = {{1}}'],3),
  CH('Circle the right answer.',[['3 take away 2',['1','2'],0],['6 take away 3',['3','4'],0]]));
 mo(M,'How Many Left?',CH('Circle how many are left.',[['4 cats. 1 runs off.',['3','5'],0],['3 cars. 2 drive away.',['1','2'],0],['6 bees. 2 fly off.',['4','8'],0],['5 hats. 5 blow away.',['0','5'],0]]),
  WP('',['There are 6 eggs. Ammi uses 2. {{4}} eggs are left.','3 frogs sit on a log. 1 jumps off. {{2}} frogs are left.']));
 mo(M,'Take Away Stories',CH('Circle the right answer.',[['5 kites. 2 come down.',['3','7'],0],['4 eggs. 4 break.',['0','4'],0],['6 sweets. I eat 1.',['5','7'],0]]));
 mo(M,'Counting Back',{t:'picsub',h:'Cross out and check.',items:[[4,1,'star'],[6,2,'circle'],[5,3,'heart']]},F('',['Start at 2. Hop back 2. You land on {{0}}.'],1));
 mo(M,'Finger Take Away',CN(['hand-with-fingers-splayed','hand-with-fingers-splayed'],'Your fingers help you take away. Hold up 5. Fold down 2. Count the fingers still up: 1, 2, 3.','Fingers help'),
  {t:'picsub',h:'Cross out and write.',items:[[5,2,'star'],[4,1,'heart'],[6,4,'circle']]});
 mo(M,'None Left',CH('True or false? Circle.',[['4 take away 4 is 0.',0],['2 take away 2 is 2.',1],['6 take away 0 is 6.',0]],TF),WP('',['Sara has 3 balloons. All 3 fly away. She has {{0}} balloons.','There are 5 cakes. Nobody eats any. {{5}} cakes are left.']));
 mo(M,'Add or Take Away?',CN(['bird','bird'],'More come: we add and get more. Some go away: we take away and get fewer.','Add or take away?'),
  CH('More or fewer? Circle.',[['3 birds. 2 fly away.',['more','fewer'],1],['2 dogs. 1 more comes.',['more','fewer'],0]]));
 mo(M,'Write the Sum',CN(['red-apple','red-apple','red-apple','red-apple'],'4 − 1 = 3 means 4 take away 1 leaves 3. The sign − means take away.','The take away sign'),
  {t:'picsub',h:'',items:[[3,2,'star'],[4,3,'square']]},F('Write.',['5 − 5 = {{0}}','6 − 1 = {{5}}','3 − 0 = {{3}}'],3));
 mo(M,'Snack Time',{t:'picsub',h:'Now try this one.',items:[[6,2,'circle']]});
 mo(M,'Take Away Warm-up ★',{t:'picsub',h:'D. Cross out 2. Count what is left.',items:[[3,2,'star'],[4,2,'circle']]});
 mo(M,'Take Away Challenge ★★★',F('E. Write the missing number.',['5 − {{2}} = 3','4 − {{4}} = 0','6 − {{1}} = 5'],3));
 mo(M,'Word Mat: Taking Away',CN(['hand-with-fingers-splayed'],'Hold up 5 fingers. Fold down 2. 3 are up. 5 − 2 = 3','Fingers'),DR('Draw your own take away picture.',120));

 mo(G,'Parts of a Plant',MA('Draw a line.',['roots','stem','leaves','flower'],['hold the plant up','are green','drink water','is the pretty part']),DR('Draw a plant. Point to each part.',130));
 mo(G,'What Plants Need',CH('Circle yes or no.',[['A plant needs water.',0],['A plant needs sweets.',1],['A plant needs sunlight.',0],['A plant grows well in a dark cupboard.',1]],YN));
 mo(G,'Trees',CH('What grows on it? Circle.',[['a mango tree',['mangoes','carrots'],0],['a palm tree',['dates','potatoes'],0],['an apple tree',['apples','onions'],0]]),DR('Draw a big tree with a trunk and leaves.',130));
 mo(G,'Flowers',CN(['honeybee','butterfly','blossom'],'Bees and butterflies visit flowers to drink sweet nectar. Flowers then make seeds for new plants.','Flowers and bees'),DR('Draw your favourite flower.',110));
 mo(G,'From Seed to Plant',CH('Circle yes or no.',[['A seed needs water to grow.',0],['A seed grows with no water at all.',1],['A shoot is a baby plant.',0]],YN),
  WP('Listen and count.',['Ali plants 3 seeds. 2 grow into shoots. {{1}} seed does not grow.','4 shoots grow. 1 more shoot comes up. Now there are {{5}} shoots.']));
 mo(G,'Food from Plants',CH('Does it come from a plant? Circle.',[['a banana',0],['an egg',1],['rice',0],['milk',1]],YN));
 mo(G,'Plants Help Us',BK(['food','wood','cotton','air']),F('',['A table is made of {{wood}}.','My shirt is made of {{cotton}}.','Plants give us clean {{air}}.'],1));
 mo(G,'Caring for Plants',CN(['potted-plant','droplet','sun'],'To care for a plant, give it water, put it in the sun and never pull its leaves.','Plant care'),DR('Draw yourself watering a plant.',110));
 mo(G,'My Plant',CH('Circle yes or no.',[['My plant has roots.',0],['My plant needs water.',0]],YN));
 mo(G,'Word Mat: Plants Around Us',NO('<b>Plants help us</b>: food · wood · cotton · shade · clean air'),DR('Draw a plant you can see from your window.',110));

 mo(U,'تین حرف، ایک لفظ',CH('دائرہ لگائیں۔',[['کتا میں کتنے حرف ہیں؟',['۲','۳'],1],['مور میں کتنے حرف ہیں؟',['۳','۴'],0]]));
 mo(U,'جانور',CH('صحیح جواب پر دائرہ لگائیں۔',[['کون دہاڑتا ہے؟',['شیر','بطخ'],0],['کون پانی میں تیرتی ہے؟',['بطخ','شیر'],0],['کون تیز دوڑتا ہے؟',['ہرن','بطخ'],0],['کون ناچتا ہے؟',['مور','بلی'],0]]));
 mo(U,'چیزیں',CH('دائرہ لگائیں۔',[['ہم کس سے لکھتے ہیں؟',['قلم','برف'],0],['کون سا پھل ہے؟',['سیب','کار'],0],['کون پٹری پر چلتی ہے؟',['ریل','قلم'],0],['کون سی چیز ٹھنڈی ہے؟',['برف','شہد'],0]]));
 mo(U,'میرا چہرہ',CH('دائرہ لگائیں۔',[['ہم کس سے سنتے ہیں؟',['کان','ناک'],0],['ہم کس سے سونگھتے ہیں؟',['ناک','منہ'],0]]));
 mo(U,'حرف الگ کریں',F('اب جوڑیں۔',['ش + ہ + د = {{شہد}}','ک + ا + ن = {{کان}}','م + ن + ہ = {{منہ}}'],1,1));
 mo(U,'ملائیں',TR('لکھیں۔',['الو','بیل'],3));
 mo(U,'گنتی',WP('',['درخت پر ۳ الو ہیں۔ ۱ اڑ گیا۔ اب {{۲}} الو ہیں۔','میز پر ۲ قلم ہیں۔ ۲ اور رکھے۔ اب {{۴}} قلم ہیں۔']));
 mo(U,'الفاظ کی تختی: تین حرفی الفاظ',DR('اپنا پسندیدہ لفظ لکھیں اور اس کی تصویر بنائیں۔',110));
});


/* ===================== KG, Week 18 (topic 16) ===================== */
WEEKLY.push(({addTopic,addPages})=>{
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const RB=['br','cr','dr','tr'],HL=['heavy','light'],HL2=['heavier','lighter'],FE=['full','half full','empty'],LWA=['land','water','air'];

 /* ---------- English: Blends br, cr, dr, tr ---------- */
 const E='kg-english';
 addTopic(E,TP("Blends br, cr, dr, tr","",[
  pg("What Is an r Blend?","Read the big idea. Then circle the blend each word starts with.","Hear the blends br, cr, dr and tr at the start of words.",
   CN(["bread","crab","drum","train"],"An r blend is a sound and r said together quickly. b and r make br as in bread. c and r make cr as in crab. d and r make dr as in drum. t and r make tr as in train. We can still hear both sounds.","r blends"),
   CP("",[["bread","bread",0],["crab","crab",1],["drum","drum",2],["train","train",3],["crown","crown",1],["dress","dress",2],["brick","brick",0],["tractor","tractor",3]],RB),
   CH("Do you hear an r blend at the start? Circle yes or no.",[["bring",0],["bag",1],["trip",0],["tap",1]],YN)),
  pg("Words with br","Say b and r together fast: br, br, br. Write br to finish each word.","Read and write br words.",
   CN(["bread","brick","broom"],"br says /br/ as in bread, brick and broom. Your lips start the b, then your tongue makes the r.","br"),
   FP("",[["bread","{{br}}ead"],["brick","{{br}}ick"],["broom","{{br}}oom"],["brown-circle","{{br}}own"]],2),
   F("Write br. Read the word.",["{{br}}ing","{{br}}ush","{{br}}ave","{{br}}eak"],4),
   CH("Circle the br word.",[["",["brick","trick"],0],["",["crush","brush"],1],["",["bring","ring"],0]])),
  pg("Words with cr","Say c and r together fast: cr, cr, cr. Write cr to finish each word.","Read and write cr words.",
   CN(["crab","crown","crayon"],"cr says /cr/ as in crab, crown and crayon. The c is a hard /k/ sound at the back of your mouth.","cr"),
   FP("",[["crab","{{cr}}ab"],["crown","{{cr}}own"],["crayon","{{cr}}ayon"],["crocodile","{{cr}}ocodile"]],2),
   F("Write cr. Read the word.",["{{cr}}y","{{cr}}op","{{cr}}ack","{{cr}}ib"],4),
   CH("Circle the cr word.",[["",["crab","grab"],0],["",["clown","crown"],1],["",["cry","dry"],0]])),
  pg("Words with dr","Say d and r together fast: dr, dr, dr. Write dr to finish each word.","Read and write dr words.",
   CN(["drum","dress","dragon"],"dr says /dr/ as in drum, dress and dragon. Tap your tongue for d, then growl the r.","dr"),
   FP("",[["drum","{{dr}}um"],["dress","{{dr}}ess"],["dragon","{{dr}}agon"],["droplet","{{dr}}op"]],2),
   F("Write dr. Read the word.",["{{dr}}ip","{{dr}}aw","{{dr}}ink","{{dr}}y"],4),
   CH("Circle the dr word.",[["",["drum","rum"],0],["",["trip","drip"],1],["",["dress","press"],0]])),
  pg("Words with tr","Say t and r together fast: tr, tr, tr. Write tr to finish each word.","Read and write tr words.",
   CN(["train","deciduous-tree","tractor"],"tr says /tr/ as in train, tree and tractor. Tap your tongue for t, then say r.","tr"),
   FP("",[["train","{{tr}}ain"],["deciduous-tree","{{tr}}ee"],["tractor","{{tr}}actor"],["trophy","{{tr}}ophy"],["delivery-truck","{{tr}}uck"],["droplet","{{dr}}op"]],2),
   F("Write tr. Read the word.",["{{tr}}ip","{{tr}}ap","{{tr}}y","{{tr}}ick"],4)),
  pg("Build the Words","Join the blend and the ending. Write the word. Read it aloud.","Blend sounds to read new words.",
   F("",["cr + ab = {{crab}}","dr + um = {{drum}}","tr + ip = {{trip}}","br + ick = {{brick}}","dr + ip = {{drip}}","tr + ap = {{trap}}","cr + op = {{crop}}","dr + op = {{drop}}"],2),
   CH("Which blend makes a real word? Circle.",[["___ain (a long vehicle on rails)",["tr","cr"],0],["___ead (we eat it)",["dr","br"],1],["___own (a king wears it)",["cr","tr"],0],["___ess (a girl may wear it)",["br","dr"],1]])),
  pg("Sort the Blends","Read each word. Write it under br, cr, dr or tr.","Sort words by their blend.",
   SO("",["br","cr","dr","tr"],["bread","crab","drum","train","brick","crown","dress","tree","brush","cry","drop","trip"],[0,1,2,3,0,1,2,3,0,1,2,3]),
   CH("Which word does not belong? Circle it.",[["",["bread","brick","crab"],2],["",["drum","train","dress"],1],["",["tree","crown","trip"],1]])),
  pg("Choose the Word","Circle the word that finishes the sentence.","Use r blend words in sentences.",
   CH("",[["The king has a gold ___.",["crown","clown"],0],["I ___ a picture.",["draw","straw"],0],["The ___ goes on the track.",["train","rain"],0],["Ammi makes ___ for breakfast.",["bread","bead"],0],["The ___ walks sideways on the sand.",["crab","cab"],0],["Bang the ___!",["drum","drop"],0],["A bird sits in the ___.",["tree","free"],0]]),
   F("Write the missing blend.",["The baby can {{cr}}y.","A {{tr}}actor is on the farm.","I {{dr}}ink milk."],1)),
  pg("Read and Answer","Read the story. Circle yes or no. Then answer.","Read a short text with r blend words.",
   PA("Bilal went on a trip by train. He took his drum and a box of crayons. Out of the window he saw a brown tractor and a big green tree. At the beach, a little crab ran into a drop of water. Bilal drew the crab with his red crayon."),
   CH("",[["Bilal went by bus.",1],["He took his drum.",0],["The tractor was brown.",0],["He saw a crocodile at the beach.",1],["He drew the crab.",0]],YN),
   F("Find a word in the story that starts with:",["tr: {{train}}","cr: {{crab}}","dr: {{drum}}","br: {{brown}}"],2)),
  pg("My Blend Sentences","Write a sentence with a br, cr, dr or tr word. Draw a picture of one sentence.","Write sentences using r blend words.",
   BK(["train","crab","drum","bread","tree","crown","dress","brick"]),
   WR("",["I can see a ______________________.","I like to eat ______________________.","The ______________ is big."]),
   DR("My picture",200))],
  "An r blend is a consonant and r said together quickly, where we can still hear both sounds: br as in bread, cr as in crab, dr as in drum and tr as in train.",
  ["Say the two sounds slowly, then faster until they blend.","Growl the r a little so it is not lost: d-rrr-um.","Point out br, cr, dr and tr words on signs and packets."],
  ["Make an r blend word wall on the fridge.","Play I spy with blends: I spy a tr... tree!"],
  "Some children drop the r and say 'tain' for train or 'dum' for drum. Stretch the r sound to help.",
  ["The Brave Little Crab","A little crab lived under a brown rock. One day a big wave came. 'I am brave!' said the crab, and he ran to a tree by the beach. A boy with a drum played tap, tap, tap. The crab danced and danced. Ask: Where did the crab live?"]));
 addPages(E,"Blends br, cr, dr, tr",[
  pg("r Blends Warm-up ★","Start here if blends are new. Say each word with a grown-up.","Hear and write br, cr, dr and tr with help.",
   CN(["bread","crab","drum","train"],"br bread · cr crab · dr drum · tr train","Look and say"),
   TR("A. Trace.",["br","cr","dr","tr"],5),
   FP("B. Write the blend.",[["bread","{{br}}ead"],["crab","{{cr}}ab"],["drum","{{dr}}um"],["train","{{tr}}ain"]],2)),
  pg("r Blends Challenge ★★★","Read each question carefully. Think hard.","Use r blends to solve word puzzles.",
   CH("A. Which word is spelt right? Circle.",[["",["tran","train"],1],["",["crab","carb"],0],["",["drum","dum"],0],["",["bred","bread"],1]]),
   CH("B. What am I? Circle.",[["I am long and run on a track.",["train","tree"],0],["A king wears me on his head.",["crown","crayon"],0],["You bang me to make music.",["drum","dress"],0],["I have big claws and walk sideways.",["crab","brick"],0]]),
   CH("C. True or false? Circle.",[["tree starts with tr.",0],["dress starts with br.",1],["crayon starts with cr.",0],["brick starts with dr.",1]],TF),
   F("D. Change the blend to make a new word.",["trip → dr: {{drip}}","crop → dr: {{drop}}","brick → tr: {{trick}}"],1)),
  pg("Topic Test: Blends br, cr, dr, tr (1)","Do your best. A grown-up marks the test out of 24.","Check the r blends br, cr, dr and tr.",
   SC(24,12,19),
   CP("1. Circle the blend. (6 marks)",[["bread","bread",0],["crown","crown",1],["drum","drum",2],["train","train",3],["crab","crab",1],["dress","dress",2]],RB),
   FP("2. Write the blend. (4 marks)",[["brick","{{br}}ick"],["tractor","{{tr}}actor"],["crayon","{{cr}}ayon"],["dragon","{{dr}}agon"]],2)),
  pg("Topic Test: Blends br, cr, dr, tr (2)","Add up your marks from both pages.","Read and use r blend words.",
   F("3. Build the word. (4 marks)",["dr + ip = {{drip}}","tr + ap = {{trap}}","cr + op = {{crop}}","br + ush = {{brush}}"],2),
   CH("4. Circle the word that fits. (4 marks)",[["The king has a ___.",["crown","drum"],0],["The ___ is on the track.",["train","crab"],0],["I eat ___ and butter.",["bread","dress"],0],["I ___ a picture.",["draw","trap"],0]]),
   WR("5. Write a sentence with an r blend word. (2 marks)",["______________________________________."]),
   SO("6. Write each word in the right box. (4 marks)",["br","cr","dr","tr"],["brush","cry","drip","trap"],[0,1,2,3]),
   HOW),
  pg("Word Mat: Blends br, cr, dr, tr","Keep this mat on the table. Read each word and point to the picture.","Know the r blends and words that start with them.",
   CN(["bread","brick","broom"],"br · bread · brick · broom · brown · brush","br"),
   CN(["crab","crown","crayon"],"cr · crab · crown · crayon · crocodile · cry","cr"),
   CN(["drum","dress","dragon"],"dr · drum · dress · dragon · drop · draw","dr"),
   CN(["train","deciduous-tree","tractor"],"tr · train · tree · tractor · trophy · trip","tr"),
   NO("<b>Blend</b>: say both sounds quickly together. You can still hear the r."),
   BK(["bread","brush","crab","crown","drum","dress","train","tree","trip","drop"]))]);

 /* ---------- Maths: Heavy and light, full and empty ---------- */
 const M='kg-maths';
 addTopic(M,TP("Heavy and light, full and empty","",[
  pg("Heavy or Light?","Read the big idea. Then circle heavy or light.","Know the words heavy and light.",
   CN(["elephant","feather"],"Some things are hard to lift. They are heavy. Some things are easy to lift. They are light. An elephant is heavy. A feather is light.","Heavy and light"),
   CP("",[["elephant","an elephant",0],["feather","a feather",1],["rock","a big rock",0],["balloon","a balloon",1],["watermelon","a watermelon",0],["pencil","a pencil",1],["bathtub","a bathtub",0],["leaf-fluttering-in-wind","a leaf",1]],HL),
   CH("Circle yes or no.",[["A feather is easy to lift.",0],["An elephant is light.",1],["A school bag full of books is heavy.",0]],YN)),
  pg("The Balance","Read the big idea. Then circle the side of the balance that goes down.","Use a balance to find the heavier thing.",
   CN(["balance-scale"],"A balance helps us compare weights. The heavier side goes down. The lighter side goes up. If both sides are level, they weigh the same.","Balance"),
   CH("Which side goes down? Circle.",[["a watermelon and a grape",["watermelon","grape"],0],["a book and a feather",["book","feather"],0],["a balloon and a rock",["balloon","rock"],1],["a pencil and a chair",["pencil","chair"],1],["a teddy and a brick",["teddy","brick"],1]]),
   CH("Up or down? Circle.",[["The heavier side goes ...",["up","down"],1],["The lighter side goes ...",["up","down"],0]])),
  pg("Heavier or Lighter?","Read each sentence. Circle heavier or lighter.","Compare two things by weight.",
   CH("",[["An apple is ... than a watermelon.",HL2,1],["A brick is ... than a feather.",HL2,0],["A cow is ... than a cat.",HL2,0],["A pencil is ... than a school bag.",HL2,1],["A balloon is ... than a ball of clay.",HL2,1],["A car is ... than a bicycle.",HL2,0]]),
   CP("Circle the heavier one.",[["elephant","elephant or ant?",0],["books","books or a feather?",0],["balloon","balloon or rock?",1],["watermelon","grape or watermelon?",1]],["first","second"])),
  pg("Heaviest and Lightest","Read and circle.","Order three things by weight.",
   CN(["elephant","dog","mouse"],"The elephant is the heaviest. The mouse is the lightest. The dog is in the middle.","Heaviest and lightest"),
   CH("",[["Heaviest: cat, cow, chick",["cat","cow","chick"],1],["Lightest: book, feather, chair",["book","feather","chair"],1],["Heaviest: apple, pencil, watermelon",["apple","pencil","watermelon"],2],["Lightest: car, bicycle, balloon",["car","bicycle","balloon"],2],["Heaviest: brick, leaf, sock",["brick","leaf","sock"],0]]),
   F("Put in order, lightest first.",["feather, apple, brick: {{feather}}, {{apple}}, {{brick}}"],1)),
  pg("Weighing with Cubes","Read the big idea. Write how many cubes balance each thing.","Measure weight in cubes.",
   CN(["balance-scale"],"We can put cubes on one side of a balance until it is level. Then we count the cubes. More cubes means heavier.","Cubes"),
   FP("",[["red-apple","The apple balances {{5}} cubes."],["banana","The banana balances {{4}} cubes."],["books","The book balances {{9}} cubes."],["pencil","The pencil balances {{1}} cube."]],2),
   CH("Circle.",[["Apple 5 cubes, banana 4 cubes. Heavier:",["apple","banana"],0],["Book 9 cubes, pencil 1 cube. Lighter:",["book","pencil"],1]]),
   WP("",["The book is 9 cubes. The apple is 5 cubes. The book is {{4}} cubes heavier."])),
  pg("Full, Half Full, Empty","Read the big idea. Then circle full, half full or empty.","Know full, half full and empty.",
   CN(["glass-of-milk","cup-with-straw"],"A glass is full when it holds all it can. It is half full when it is filled to the middle. It is empty when there is nothing in it.","Full and empty"),
   CH("",[["The glass has milk to the top.",FE,0],["The jug has water to the middle.",FE,1],["The bottle has no water.",FE,2],["The bucket has sand to the top.",FE,0],["Ali drank all his juice.",FE,2],["The cup is filled to the middle.",FE,1]]),
   DR("Draw a full glass, a half full glass and an empty glass.",120)),
  pg("Holds More, Holds Less","Read the big idea. Circle the one that holds more.","Compare how much things hold.",
   CN(["bucket","teacup-without-handle"],"A bucket holds more water than a cup. A cup holds less water than a bucket. Big containers usually hold more.","Holds more"),
   CH("Which holds more? Circle.",[["a bucket or a cup",["bucket","cup"],0],["a spoon or a bowl",["spoon","bowl"],1],["a bathtub or a glass",["bathtub","glass"],0],["a teapot or a teacup",["teapot","teacup"],0],["a bottle cap or a jug",["bottle cap","jug"],1]]),
   CH("Which holds less? Circle.",[["a bathtub or a bucket",["bathtub","bucket"],1],["a glass or a spoon",["glass","spoon"],1]])),
  pg("Filling with Cups","Read how many cups of water fill each thing. Write the answer.","Measure how much a container holds in cups.",
   FP("",[["teapot","The teapot holds {{4}} cups."],["bucket","The bucket holds {{10}} cups."],["glass-of-milk","The glass holds {{1}} cup."],["bowl-with-spoon","The bowl holds {{2}} cups."]],2),
   CH("Circle.",[["The bucket holds more than the teapot.",0],["The glass holds more than the bowl.",1]],TF),
   WP("",["The teapot holds 4 cups. The bowl holds 2 cups. Together they hold {{6}} cups.","The bucket holds 10 cups. Hira pours in 3 cups. She needs {{7}} more cups to fill it."])),
  pg("Measuring Stories","Read and solve. Use cubes or draw to help.","Solve number stories about weight and capacity.",
   WP("",["A ball balances 3 cubes. A toy car balances 5 cubes. The car is {{2}} cubes heavier.","Sara's bag is 6 cubes. Ali's bag is 4 cubes. Together they are {{10}} cubes.","A jug holds 5 cups. Ammi fills 2 jugs. That is {{10}} cups.","A glass holds 1 cup. Ali drinks 3 glasses. He drinks {{3}} cups.","The pot holds 8 cups. It has 5 cups now. It needs {{3}} more cups."]),
   CH("Circle.",[["Which word means hard to lift?",["heavy","light"],0],["Which word means nothing inside?",["full","empty"],1]])),
  pg("My Heavy and Light Hunt","Find things at home. Hold them. Write and draw.","Compare real things by weight and capacity.",
   WR("",["Something heavy at home: ______________________.","Something light at home: ______________________.","Something that holds a lot of water: ______________.","Something that holds a little water: ______________."]),
   DR("Draw a heavy thing and a light thing on a balance.",200))],
  "Comparing weight and capacity: heavy and light, heavier and lighter, using a balance (the heavier side goes down), weighing with cubes, full, half full and empty, and holding more or less.",
  ["Let your child hold two things, one in each hand, and say which is heavier.","Use a coat hanger with two bags as a home balance.","Fill cups at bath time: which holds more?"],
  ["Weigh fruit with a toy balance or a kitchen scale.","Count how many cups of water fill a jug, then a bowl."],
  "Children often think big things are always heavy. Show a big balloon and a small stone: the small stone is heavier.",
  ["The Big Light Balloon","Omar had a big red balloon and a tiny stone. 'The balloon is bigger, so it is heavier!' he said. Baji put them on a balance. Down went the stone! Up went the balloon! 'Big is not always heavy,' smiled Baji. Ask: Which side of the balance went down?"]));
 addPages(M,"Heavy and light, full and empty",[
  pg("Heavy and Light Warm-up ★","Start here if these words are new. Lift real things first.","Say heavy, light, full and empty with help.",
   CN(["elephant","feather"],"elephant: heavy · feather: light","Look and say"),
   CP("A. Circle heavy or light.",[["rock","rock",0],["feather","feather",1],["watermelon","watermelon",0],["balloon","balloon",1]],HL),
   CP("B. Full or empty? Circle.",[["glass-of-milk","milk to the top",0],["teacup-without-handle","no tea in it",2]],FE)),
  pg("Heavy and Light Challenge ★★★","Read each question carefully. Think hard.","Reason about weight and capacity.",
   CH("A. True or false? Circle.",[["Big things are always heavy.",1],["The heavier side of a balance goes down.",0],["A bucket holds more than a cup.",0],["An empty glass has water in it.",1]],TF),
   CH("B. Spot the mistake. Circle the wrong sentence.",[["",["A brick is heavier than a feather.","A balloon is heavier than a rock."],1],["",["A spoon holds less than a bowl.","A cup holds more than a bathtub."],1]]),
   WP("C. Think and solve.",["An apple balances 5 cubes. Two apples balance {{10}} cubes.","A ball is heavier than a cup. A cup is heavier than a feather. The lightest is the {{feather}}."]),
   CH("D. A balance is level. What does it mean?",[["",["both sides weigh the same","one side is heavier"],0]])),
  pg("Topic Test: Heavy and Light (1)","Do your best. A grown-up marks the test out of 20.","Check heavy, light and the balance.",
   SC(20,10,16),
   CP("1. Heavy or light? Circle. (4 marks)",[["elephant","elephant",0],["feather","feather",1],["rock","rock",0],["pencil","pencil",1]],HL),
   CH("2. Which side goes down? Circle. (3 marks)",[["a book and a feather",["book","feather"],0],["a balloon and a brick",["balloon","brick"],1],["a cat and a cow",["cat","cow"],1]]),
   CH("3. Heaviest? Circle. (3 marks)",[["mouse, dog, elephant",["mouse","dog","elephant"],2],["leaf, apple, chair",["leaf","apple","chair"],2],["car, bicycle, ball",["car","bicycle","ball"],0]])),
  pg("Topic Test: Heavy and Light (2)","Add up your marks from both pages.","Check full, empty, holding more and measuring stories.",
   CH("4. Full, half full or empty? Circle. (3 marks)",[["Water to the top.",FE,0],["Nothing inside.",FE,2],["Water to the middle.",FE,1]]),
   CH("5. Which holds more? Circle. (3 marks)",[["a bucket or a cup",["bucket","cup"],0],["a spoon or a bowl",["spoon","bowl"],1],["a glass or a bathtub",["glass","bathtub"],1]]),
   WP("6. Solve. (4 marks)",["A pear is 4 cubes. A mango is 6 cubes. The mango is {{2}} cubes heavier.","A jug holds 5 cups. A bowl holds 2 cups. Together they hold {{7}} cups.","The pot holds 6 cups. It has 4 cups. It needs {{2}} more.","A bag is 3 cubes. Two bags are {{6}} cubes."]),
   HOW),
  pg("Word Mat: Heavy and Light, Full and Empty","Keep this mat on the table. Say each word and point to the picture.","Know the words for weight and capacity.",
   CN(["elephant","feather"],"heavy: hard to lift · light: easy to lift","Weight"),
   CN(["balance-scale"],"The heavier side goes down. The lighter side goes up. Level means the same weight.","Balance"),
   CN(["glass-of-milk","teacup-without-handle"],"full: to the top · half full: to the middle · empty: nothing inside","Full and empty"),
   CN(["bucket","spoon"],"A bucket holds more. A spoon holds less.","Holds more, holds less"),
   BK(["heavy","light","heavier","lighter","heaviest","lightest","balance","full","half full","empty"]))]);

 /* ---------- General Knowledge: Ways we travel ---------- */
 const G='kg-gk';
 addTopic(G,TP("Ways we travel","",[
  pg("What Is Transport?","Read the big idea. Then circle yes or no.","Know that transport takes people and things from place to place.",
   CN(["bus","train","airplane","ship"],"Transport is how we go from one place to another. We travel by bus, car, rickshaw, train, ship and aeroplane. Trucks and trains also carry things like food and letters.","Transport"),
   CP("Is it transport? Circle yes or no.",[["bus","a bus",0],["teddy-bear","a teddy",1],["bicycle","a bicycle",0],["chair","a chair",1],["auto-rickshaw","a rickshaw",0],["ship","a ship",0]],YN),
   CH("Circle yes or no.",[["We can go to school by bus.",0],["A train carries people and things.",0],["A pencil is a kind of transport.",1]],YN)),
  pg("On Land","Read the big idea. Then write the name from the box.","Name transport that moves on land.",
   CN(["automobile","motorcycle","train"],"Some transport moves on land. Cars, buses, rickshaws, motorbikes and bicycles go on roads. Trains go on railway tracks.","On land"),
   BK(["car","bus","rickshaw","motorbike","bicycle","train"]),
   FP("",[["automobile","a {{car}}"],["bus","a {{bus}}"],["auto-rickshaw","a {{rickshaw}}"],["motorcycle","a {{motorbike}}"],["bicycle","a {{bicycle}}"],["train","a {{train}}"]],2),
   CH("Circle.",[["Which has two wheels?",["bicycle","bus"],0],["Which goes on a railway track?",["train","car"],0],["Which has three wheels?",["rickshaw","bicycle"],0]])),
  pg("On Water","Read the big idea. Then write the name from the box.","Name transport that moves on water.",
   CN(["ship","sailboat","canoe"],"Some transport moves on water. A big ship carries many people and goods across the sea. A sailboat uses the wind. A small boat is pushed with oars.","On water"),
   BK(["ship","sailboat","boat"]),
   FP("",[["ship","a big {{ship}}"],["sailboat","a {{sailboat}}"],["canoe","a small {{boat}}"]],3),
   CH("Circle yes or no.",[["A ship can cross the sea.",0],["A sailboat uses the wind.",0],["A boat can go on a road.",1],["Ships carry goods to other countries.",0]],YN)),
  pg("In the Air","Read the big idea. Then write the name from the box.","Name transport that moves in the air.",
   CN(["airplane","helicopter","rocket"],"Some transport moves in the air. An aeroplane flies people to faraway places. A helicopter can go straight up and down. A rocket goes up into space.","In the air"),
   BK(["aeroplane","helicopter","rocket"]),
   FP("",[["airplane","an {{aeroplane}}"],["helicopter","a {{helicopter}}"],["rocket","a {{rocket}}"]],2),
   CH("Circle.",[["Which flies to space?",["rocket","bus"],0],["Which can go straight up?",["helicopter","ship"],0],["Where does an aeroplane land?",["airport","station"],0],["Where does a train stop?",["station","airport"],0]])),
  pg("Land, Water or Air?","Look at each picture. Circle land, water or air.","Sort transport by where it moves.",
   CP("",[["automobile","car",0],["ship","ship",1],["airplane","aeroplane",2],["train","train",0],["sailboat","sailboat",1],["helicopter","helicopter",2],["auto-rickshaw","rickshaw",0],["canoe","boat",1]],LWA),
   SO("Write each word in the right box.",["land","water","air"],["bus","ship","rocket","bicycle","boat","aeroplane"],[0,1,2,0,1,2])),
  pg("Who Drives It?","Read the big idea. Then draw a line.","Know the people who drive transport.",
   CN(["pilot","man-medium","ship"],"A driver drives a car, bus or rickshaw. A pilot flies an aeroplane. A captain is in charge of a ship. They keep us safe on our journey.","Drivers"),
   MA("Draw a line.",["pilot","driver","captain","train driver"],["ship","train","aeroplane","bus"]),
   F("Write the word.",["A {{pilot}} flies an aeroplane.","A {{driver}} drives a bus.","A {{captain}} sails a ship."],1),
   BK(["pilot","driver","captain"])),
  pg("Animals That Carry Us","Read the big idea. Then circle yes or no.","Know that some animals carry people and things.",
   CN(["camel","horse","ox"],"Long ago, and still in some villages, animals carry people and things. A camel walks across the hot desert. A horse can pull a cart. An ox pulls a cart in the fields.","Animal transport"),
   CP("Does it carry people or things? Circle.",[["camel","camel",0],["horse","horse",0],["ox","ox",0],["cat","cat",1],["fish","fish",1],["ant","ant",1]],YN),
   CH("Circle.",[["Which animal walks in the desert?",["camel","fish"],0],["Which animal pulls a cart in the fields?",["ox","cat"],0]])),
  pg("Safe on the Road","Read the big idea. Then circle the right answer.","Know traffic lights and road safety rules.",
   CN(["vertical-traffic-light","person-walking"],"Traffic lights keep us safe. Red means stop. Yellow means get ready. Green means go. Cross the road at a zebra crossing, hold a grown-up's hand and look both ways.","Road safety"),
   CH("",[["Red light means ...",["stop","go"],0],["Green light means ...",["go","stop"],0],["Yellow light means ...",["get ready","run"],0],["Before crossing, look ...",["both ways","at the sky"],0]]),
   CH("Safe or not safe? Circle.",[["Wear a seat belt in the car.",["safe","not safe"],0],["Play on the road.",["safe","not safe"],1],["Hold a grown-up's hand.",["safe","not safe"],0],["Lean out of the bus window.",["safe","not safe"],1]])),
  pg("Helping Vehicles","Read the big idea. Then write the name from the box.","Know the vehicles that help in an emergency.",
   CN(["ambulance","fire-engine","police-car"],"Some vehicles help us when there is trouble. An ambulance takes sick people to hospital. A fire engine brings water to put out fires. A police car helps keep us safe. Move out of their way when you hear the siren!","Helping vehicles"),
   BK(["ambulance","fire engine","police car"]),
   FP("",[["ambulance","an {{ambulance}}"],["fire-engine","a {{fire engine}}"],["police-car","a {{police car}}"]],2),
   CH("Circle.",[["Which takes sick people to hospital?",["ambulance","taxi"],0],["Which puts out fires?",["fire engine","bus"],0],["What should cars do when they hear a siren?",["move aside","go faster"],0]])),
  pg("My Journey","Draw how you come to school. Then finish the sentences.","Describe your own way of travelling.",
   DR("How I come to school",230),
   WR("",["I come to school by ______________________.","I would like to go on a ______________________.","It moves on land / water / air: ______________."]))],
  "Ways we travel: transport moves people and goods on land (car, bus, rickshaw, bicycle, train), on water (ship, sailboat, boat) and in the air (aeroplane, helicopter, rocket); drivers, pilots and captains; animals that carry us; traffic lights and road safety; and helping vehicles like the ambulance and fire engine.",
  ["Name the transport you see on the way to school.","Talk about red, yellow and green at every traffic light.","Always hold hands and look both ways before crossing."],
  ["Sort toy vehicles into land, water and air.","Make a traffic light from paper and play stop and go."],
  "Children may think a boat or ship can go anywhere. Talk about where each vehicle moves: roads, rails, water or sky.",
  ["Zara's Big Trip","Zara went to visit Nani. First she rode in a rickshaw to the station. Then she took a long train ride past fields and villages. From the window she saw a camel and an aeroplane high in the sky! At the station, Nani was waiting with a big hug. Ask: How did Zara get to the station?"]));
 addPages(G,"Ways we travel",[
  pg("Transport Warm-up ★","Start here if transport is new. Look at toy cars or pictures first.","Name transport with help.",
   CN(["automobile","ship","airplane"],"car · ship · aeroplane","Look and say"),
   FP("A. Say the word. Write the first letter.",[["bus","{{b}}us"],["train","{{t}}rain"],["ship","{{s}}hip"],["automobile","{{c}}ar"]],2),
   MA("B. Draw a line.",["car","ship","aeroplane"],["air","land","water"]),
   DR("C. Draw a bus.",120)),
  pg("Transport Challenge ★★★","Read each question carefully. Think hard.","Reason about transport and road safety.",
   CH("A. Which one does not belong? Circle it.",[["",["car","bus","ship"],2],["",["aeroplane","helicopter","train"],2],["",["camel","horse","rocket"],2]]),
   CH("B. What am I? Circle.",[["I fly people far away. I land at the airport.",["aeroplane","train"],0],["I have three wheels and carry a few people.",["rickshaw","ship"],0],["I bring water to put out fires.",["fire engine","ambulance"],0],["I walk across the desert.",["camel","boat"],0]]),
   CH("C. True or false? Circle.",[["A train runs on a railway track.",0],["Red means go.",1],["A pilot sails a ship.",1],["A ship can carry cars and food.",0]],TF),
   WP("D. Think and count.",["A car has 4 wheels. Two cars have {{8}} wheels.","A bicycle has 2 wheels. A rickshaw has 3 wheels. Together they have {{5}} wheels."])),
  pg("Topic Test: Ways We Travel (1)","Do your best. A grown-up marks the test out of 20.","Check land, water and air transport.",
   SC(20,10,16),
   CP("1. Land, water or air? Circle. (6 marks)",[["bus","bus",0],["ship","ship",1],["airplane","aeroplane",2],["bicycle","bicycle",0],["helicopter","helicopter",2],["sailboat","sailboat",1]],LWA),
   BK(["pilot","driver","captain"]),
   F("2. Write. (3 marks)",["A {{pilot}} flies an aeroplane.","A {{driver}} drives a car.","A {{captain}} sails a ship."],1)),
  pg("Topic Test: Ways We Travel (2)","Add up your marks from both pages.","Check road safety and helping vehicles.",
   CH("3. Traffic lights. Circle. (3 marks)",[["Red means ...",["stop","go"],0],["Green means ...",["go","stop"],0],["Yellow means ...",["get ready","run"],0]]),
   CH("4. Safe or not safe? Circle. (4 marks)",[["Wear a seat belt.",["safe","not safe"],0],["Play on the road.",["safe","not safe"],1],["Cross at a zebra crossing.",["safe","not safe"],0],["Lean out of the window.",["safe","not safe"],1]]),
   MA("5. Draw a line. (3 marks)",["ambulance","fire engine","camel"],["puts out fires","walks in the desert","takes sick people to hospital"]),
   WR("6. How do you come to school? (1 mark)",["I come by ______________________."]),
   HOW),
  pg("Word Mat: Ways We Travel","Keep this mat on the table. Point to each picture and say the word.","Know transport words and road safety.",
   CN(["automobile","bus","auto-rickshaw","bicycle","train"],"car · bus · rickshaw · bicycle · train","On land"),
   CN(["ship","sailboat","canoe"],"ship · sailboat · boat","On water"),
   CN(["airplane","helicopter","rocket"],"aeroplane · helicopter · rocket","In the air"),
   CN(["vertical-traffic-light"],"red: stop · yellow: get ready · green: go","Traffic lights"),
   CN(["ambulance","fire-engine","police-car"],"ambulance · fire engine · police car","Helping vehicles"),
   BK(["transport","land","water","air","driver","pilot","captain","station","airport","seat belt"]))]);

 /* ---------- Urdu: گنتی ایک سے دس ---------- */
 const U='kg-urdu';
 const NUMS=['ایک','دو','تین','چار','پانچ','چھ','سات','آٹھ','نو','دس'];
 addTopic(U,TP("گنتی: ایک سے دس","Counting one to ten",[
  pg("ایک سے پانچ|One to five","سنیں اور دیکھیں۔ پھر ڈبے سے گنتی کا لفظ لکھیں۔","Read and write number words one to five.",
   CN(["red-apple","red-apple","red-apple"],"۱ ایک · ۲ دو · ۳ تین · ۴ چار · ۵ پانچ۔ ہم چیزیں گن کر گنتی کے لفظ بولتے ہیں۔ یہاں تین سیب ہیں۔","گنتی"),
   BK(NUMS.slice(0,5)),
   F("",["۱ = {{ایک}}","۲ = {{دو}}","۳ = {{تین}}","۴ = {{چار}}","۵ = {{پانچ}}"],1,1),
   CH("دائرہ لگائیں۔",[["ہمارے ایک ہاتھ میں کتنی انگلیاں ہیں؟",["پانچ","تین"],0],["ہماری کتنی آنکھیں ہیں؟",["دو","چار"],0],["ہماری کتنی ناک ہے؟",["ایک","دو"],0]])),
  pg("چھ سے دس|Six to ten","سنیں اور دیکھیں۔ پھر ڈبے سے گنتی کا لفظ لکھیں۔","Read and write number words six to ten.",
   CN(["hand-with-fingers-splayed","hand-with-fingers-splayed"],"۶ چھ · ۷ سات · ۸ آٹھ · ۹ نو · ۱۰ دس۔ دونوں ہاتھوں میں دس انگلیاں ہیں۔","چھ سے دس"),
   BK(NUMS.slice(5)),
   F("",["۶ = {{چھ}}","۷ = {{سات}}","۸ = {{آٹھ}}","۹ = {{نو}}","۱۰ = {{دس}}"],1,1),
   CH("دائرہ لگائیں۔",[["دونوں ہاتھوں میں کتنی انگلیاں ہیں؟",["دس","چھ"],0],["ہفتے میں کتنے دن ہیں؟",["سات","نو"],0],["مکڑی کی کتنی ٹانگیں ہیں؟",["آٹھ","دو"],0]])),
  pg("لکھیں: ایک سے پانچ|Trace one to five","لفظوں پر لکھیں۔ ہر لفظ بولیں۔","Trace number words one to five.",
   TR("",["ایک","دو","تین","چار","پانچ"],2),
   MA("لکیر کھینچیں۔",["ایک","دو","تین","چار"],["۳","۱","۴","۲"])),
  pg("لکھیں: چھ سے دس|Trace six to ten","لفظوں پر لکھیں۔ ہر لفظ بولیں۔","Trace number words six to ten.",
   TR("",["چھ","سات","آٹھ","نو","دس"],2),
   MA("لکیر کھینچیں۔",["چھ","سات","آٹھ","نو"],["۹","۶","۷","۸"])),
  pg("گنیں اور لکھیں|Count and write","تصویر میں چیزیں گنیں۔ گنتی کا لفظ لکھیں۔","Count pictures and write the number word.",
   CN(["star","star","star","star"],"ستارے گنیں: ایک، دو، تین، چار۔ یہاں چار ستارے ہیں۔","گنیں"),
   FP("",[["red-apple","۲ سیب: {{دو}} سیب"],["banana","۵ کیلے: {{پانچ}} کیلے"],["cookie","۳ بسکٹ: {{تین}} بسکٹ"],["egg","۶ انڈے: {{چھ}} انڈے"],["kite","۸ پتنگیں: {{آٹھ}} پتنگیں"],["star","۱۰ ستارے: {{دس}} ستارے"]],2)),
  pg("پہلے اور بعد|Before and after","سوچیں اور لکھیں۔","Find the number word before and after.",
   CN(["input-numbers"],"تین سے پہلے دو آتا ہے۔ تین کے بعد چار آتا ہے۔","پہلے اور بعد"),
   F("",["چار کے بعد {{پانچ}}","چھ کے بعد {{سات}}","نو کے بعد {{دس}}","ایک کے بعد {{دو}}","تین سے پہلے {{دو}}","آٹھ سے پہلے {{سات}}","دس سے پہلے {{نو}}","چھ سے پہلے {{پانچ}}"],2,1)),
  pg("درست ترتیب|In order","خالی جگہ میں گنتی کا لفظ لکھیں۔","Put number words in order.",
   F("",["ایک، دو، {{تین}}، چار","چار، {{پانچ}}، چھ، سات","سات، آٹھ، {{نو}}، دس","{{ایک}}، دو، تین","پانچ، چھ، {{سات}}، آٹھ","دس، نو، {{آٹھ}}، سات"],1,1),
   CH("بڑا کون؟ دائرہ لگائیں۔",[["",["سات","چار"],0],["",["دو","نو"],1],["",["دس","چھ"],0],["",["تین","پانچ"],1]])),
  pg("جمع کی کہانیاں|Adding stories","سنیں اور گنتی کا لفظ لکھیں۔","Solve short adding stories with number words.",
   WP("",["باغ میں دو مور ہیں۔ ایک اور آیا۔ اب {{تین}} مور ہیں۔","علی کے پاس تین قلم ہیں۔ دو اور ملے۔ اب {{پانچ}} قلم ہیں۔","تالاب میں چار بطخیں ہیں۔ دو اور آئیں۔ اب {{چھ}} بطخیں ہیں۔","پلیٹ میں پانچ سیب ہیں۔ پانچ اور رکھے۔ اب {{دس}} سیب ہیں۔","درخت پر سات چڑیاں ہیں۔ ایک اور آئی۔ اب {{آٹھ}} چڑیاں ہیں۔"]),
   CH("دائرہ لگائیں۔",[["دو اور دو",["چار","تین"],0],["پانچ اور ایک",["چھ","سات"],0]])),
  pg("کم کرنے کی کہانیاں|Taking away stories","سنیں اور گنتی کا لفظ لکھیں۔","Solve short take away stories with number words.",
   WP("",["پانچ بسکٹ تھے۔ سارہ نے ایک کھایا۔ اب {{چار}} بسکٹ ہیں۔","چھ پتنگیں اڑ رہی تھیں۔ دو کٹ گئیں۔ اب {{چار}} پتنگیں ہیں۔","دس انڈے تھے۔ امی نے تین استعمال کیے۔ اب {{سات}} انڈے ہیں۔","آٹھ غبارے تھے۔ ایک پھٹ گیا۔ اب {{سات}} غبارے ہیں۔"]),
   CH("دائرہ لگائیں۔",[["تین میں سے ایک گیا",["دو","چار"],0],["دس میں سے پانچ گئے",["پانچ","چھ"],0]]),
   DR("پانچ گیندیں بنائیں۔ دو کاٹ دیں۔",110)),
  pg("میری گنتی|My counting","اپنی پسند کی چیزیں بنائیں اور گنتی لکھیں۔","Draw and count your own things.",
   DR("چھ پھول بنائیں",160),
   WR("",["میرے گھر میں ______ لوگ ہیں۔","میری کلاس میں ______ کھڑکیاں ہیں۔","مجھے ______ تک گنتی آتی ہے۔"]))],
  "Counting in Urdu from one to ten: children read and write the number words ایک، دو، تین، چار، پانچ، چھ، سات، آٹھ، نو، دس, match them to Urdu digits ۱ to ۱۰, count pictures, find the number before and after, put words in order and solve short adding and take away stories in Urdu.",
  ["Count stairs, spoons and shoes in Urdu every day.","Say the digit and the word together: ۳، تین.","Count backwards from دس at bedtime."],
  ["Make number word cards ایک to دس and put them in order.","Play: I hold up fingers, you say the Urdu word."],
  "چھ and چار both start with چ, and سات and آٹھ sound alike to some children. Say each word slowly and point to the digit.",
  ["دس چڑیاں","صبح صبح ایک چڑیا درخت پر آئی۔ پھر دو اور آئیں۔ پھر تین اور۔ پھر چار اور! زینب نے گنا: ایک، دو، تین … دس! دس چڑیاں مل کر چوں چوں گانے لگیں۔ سوال: درخت پر کل کتنی چڑیاں آئیں؟"]));
 addPages(U,"گنتی: ایک سے دس",[
  pg("آسان مشق ★: گنتی|Counting Warm-up ★","یہاں سے شروع کریں اگر گنتی نئی ہے۔ بڑوں کے ساتھ انگلیوں پر گنیں۔","Say and trace number words one to five with help.",
   CN(["hand-with-fingers-splayed"],"ایک · دو · تین · چار · پانچ","دیکھیں اور بولیں"),
   TR("الف۔ لکھیں۔",["ایک","دو","تین"],3),
   MA("ب۔ لکیر کھینچیں۔",["ایک","دو","تین"],["۲","۳","۱"])),
  pg("مشکل مشق ★★★: گنتی|Counting Challenge ★★★","سوال غور سے پڑھیں اور سوچیں۔","Reason with number words to ten.",
   CH("الف۔ صحیح یا غلط؟ دائرہ لگائیں۔",[["سات کے بعد آٹھ آتا ہے۔",["صحیح","غلط"],0],["پانچ، چار سے چھوٹا ہے۔",["صحیح","غلط"],1],["دو اور تین مل کر پانچ ہوتے ہیں۔",["صحیح","غلط"],0],["نو سے پہلے دس آتا ہے۔",["صحیح","غلط"],1]]),
   CH("ب۔ غلطی پکڑیں۔ کون سی ترتیب غلط ہے؟",[["",["ایک، دو، تین","چار، چھ، پانچ"],1],["",["سات، آٹھ، نو","نو، سات، دس"],1]]),
   WP("ج۔ سوچیں اور لکھیں۔",["میں چار کے بعد اور چھ سے پہلے آتا ہوں۔ میں {{پانچ}} ہوں۔","میں سب سے بڑا ہوں: ایک سے دس تک۔ میں {{دس}} ہوں۔","علی کے پاس دو ہاتھ ہیں۔ ہر ہاتھ میں پانچ انگلیاں۔ کل {{دس}} انگلیاں۔"])),
  pg("جانچ: گنتی (۱)|Topic Test: Counting (1)","پوری کوشش کریں۔ بڑے ۲۲ میں سے نمبر دیں۔","Check number words one to ten.",
   SC(22,11,18),
   BK(NUMS),
   F("۱۔ گنتی کا لفظ لکھیں۔ (۶ نمبر)",["۲ = {{دو}}","۴ = {{چار}}","۵ = {{پانچ}}","۷ = {{سات}}","۹ = {{نو}}","۱۰ = {{دس}}"],2,1),
   MA("۲۔ لکیر کھینچیں۔ (۴ نمبر)",["تین","چھ","آٹھ","ایک"],["۸","۱","۳","۶"]),
   CH("۳۔ دائرہ لگائیں۔ (۲ نمبر)",[["ہماری کتنی آنکھیں ہیں؟",["دو","چار"],0],["دونوں ہاتھوں میں کتنی انگلیاں ہیں؟",["دس","آٹھ"],0]])),
  pg("جانچ: گنتی (۲)|Topic Test: Counting (2)","دونوں صفحوں کے نمبر جمع کریں۔","Check order, before and after, and number stories.",
   F("۴۔ خالی جگہ پُر کریں۔ (۴ نمبر)",["ایک، دو، {{تین}}","پانچ، {{چھ}}، سات","آٹھ، {{نو}}، دس","نو کے بعد {{دس}}"],2,1),
   WP("۵۔ سنیں اور لکھیں۔ (۴ نمبر)",["دو مور اور دو مور: {{چار}} مور","تین سیب اور ایک سیب: {{چار}} سیب","پانچ بسکٹ میں سے ایک کھایا: {{چار}} بسکٹ","چھ پتنگوں میں سے دو کٹیں: {{چار}} پتنگیں"]),
   CH("۶۔ بڑا کون؟ دائرہ لگائیں۔ (۲ نمبر)",[["",["سات","تین"],0],["",["دو","دس"],1]]),
   WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔'])),
  pg("الفاظ کی تختی: گنتی|Word Mat: Counting","یہ چٹائی میز پر رکھیں۔ ہر عدد پر انگلی رکھ کر لفظ بولیں۔","Know Urdu number words one to ten.",
   CN(["hand-with-fingers-splayed"],"۱ ایک · ۲ دو · ۳ تین · ۴ چار · ۵ پانچ","ایک سے پانچ"),
   CN(["hand-with-fingers-splayed","hand-with-fingers-splayed"],"۶ چھ · ۷ سات · ۸ آٹھ · ۹ نو · ۱۰ دس","چھ سے دس"),
   NO("<b>پہلے اور بعد</b>: تین سے پہلے دو، تین کے بعد چار۔"),
   NO("<b>جمع</b>: دو اور تین = پانچ &nbsp; <b>کم</b>: پانچ میں سے ایک گیا = چار"),
   BK(NUMS))]);
});

/* KG Week 18: top-ups after the fill check (pages to 0.75 or more) */
WEEKLY.push(()=>{
 const mo=(sid,title,...b)=>{const p=PAGES[sid].findLast(x=>x.title===title);if(p)p.blocks=p.blocks.concat(b);else console.warn('weekly: no page',sid,title)};
 const E='kg-english',M='kg-maths',G='kg-gk',U='kg-urdu',FE=['full','half full','empty'],LWA=['land','water','air'];
 mo(E,'Words with br',CH('Does it start with br? Circle yes or no.',[['brick',0],['rick',1],['bring',0],['ring',1]],YN));
 mo(E,'Words with cr',CH('Does it start with cr? Circle yes or no.',[['crab',0],['cab',1],['crib',0],['rib',1]],YN));
 mo(E,'Words with dr',CH('Does it start with dr? Circle yes or no.',[['drip',0],['rip',1],['dress',0],['less',1]],YN));
 mo(E,'Words with tr',CH('Circle the tr word.',[['',['trip','drip'],0],['',['cap','trap'],1],['',['tree','free'],0],['',['brick','trick'],1]]));
 mo(E,'Build the Words',CN(['train'],'To read a blend word, say the blend, then the ending, then push them together: tr ... ain ... train!','How to blend'),
  F('Now build these.',['br + ush = {{brush}}','dr + ess = {{dress}}','tr + ee = {{tree}}','br + ing = {{bring}}','cr + y = {{cry}}','tr + ick = {{trick}}'],3),
  DR('Draw one word you built.',110));
 mo(E,'Sort the Blends',CN(['crown','drum'],'Look at the first two letters of each word. They tell you the blend: crown starts with cr, drum starts with dr.','Look at the start'),
  F('Write the blend.',['{{br}}own','{{cr}}ayon','{{dr}}agon','{{tr}}ophy','{{br}}oom','{{cr}}ocodile'],3));
 mo(E,'Choose the Word',FP('Write the word for the picture.',[['crown','a gold {{crown}}'],['tractor','a red {{tractor}}'],['broom','a long {{broom}}'],['dress','a pink {{dress}}']],2));
 mo(E,'Read and Answer',CH('Circle the answer.',[['How did Bilal travel?',['by train','by bus'],0],['What colour was the tractor?',['brown','blue'],0],['What did Bilal draw?',['the crab','the tree'],0]]),
  DR('Draw the crab at the beach.',80));
 mo(E,'My Blend Sentences',CH('Circle the blend.',[['dress',['dr','tr'],0],['brick',['br','cr'],0],['tree',['tr','dr'],0]]));
 mo(E,'My Blend Sentences',F('Write the blend.',['{{tr}}ain','{{dr}}um','{{cr}}ab','{{br}}ead'],4));
 mo(E,'Word Mat: Blends br, cr, dr, tr',DR('Draw your favourite r blend word.',110));

 mo(M,'The Balance',CH('Level or not level? Circle.',[['a book and the same book',['level','not level'],0],['a rock and a feather',['level','not level'],1],['an apple and a melon',['level','not level'],1],['2 cubes and 2 cubes',['level','not level'],0]]));
 mo(M,'Heavier or Lighter?',CH('Circle yes or no.',[['A brick is heavier than a pencil.',0],['A leaf is heavier than a chair.',1]],YN),
  WP('',['A melon balances 8 cubes. An apple balances 5 cubes. The melon is {{3}} cubes heavier.']));
 mo(M,'Heaviest and Lightest',CH('Lightest? Circle.',[['rock, feather, book',['rock','feather','book'],1],['cow, hen, horse',['cow','hen','horse'],1],['bag, pencil, chair',['bag','pencil','chair'],1]]),
  F('Put in order, heaviest first.',['ant, dog, elephant: {{elephant}}, {{dog}}, {{ant}}','pencil, brick, book: {{brick}}, {{book}}, {{pencil}}'],1));
 mo(M,'Weighing with Cubes',FP('',[['cookie','The biscuit balances {{2}} cubes.'],['teddy-bear','The teddy balances {{7}} cubes.']],2),
  CH('Circle.',[['Which is heaviest: apple 5, book 9, biscuit 2?',['apple','book','biscuit'],1]]));
 mo(M,'Full, Half Full, Empty',CP('Look and circle.',[['glass-of-milk','a glass of milk to the top',0],['bucket','a bucket with no water',2],['teapot','a teapot filled to the middle',1],['bathtub','a bath full of water',0]],FE));
 mo(M,'Holds More, Holds Less',CH('True or false? Circle.',[['A bathtub holds more than a cup.',0],['A spoon holds more than a bucket.',1]],TF),
  WP('',['A bucket holds 10 cups. A jug holds 4 cups. The bucket holds {{6}} more cups.']));
 mo(M,'Filling with Cups',CH('Which holds the most? Circle.',[['glass 1 cup, bowl 2 cups, teapot 4 cups',['glass','bowl','teapot'],2],['jug 5 cups, bucket 10 cups, cup 1 cup',['jug','bucket','cup'],1]]),
  F('Write.',['The teapot holds {{4}} cups.','The glass holds {{1}} cup.','The bucket holds {{10}} cups.'],1));
 mo(M,'Measuring Stories',CH('Circle.',[['Which word means filled to the top?',['full','empty'],0],['Which goes down on a balance?',['the heavier side','the lighter side'],0],['Which holds more?',['a bucket','a spoon'],0]]),
  WP('',['A glass holds 1 cup. Ammi fills 4 glasses. She uses {{4}} cups.']));
 mo(M,'My Heavy and Light Hunt',CH('Which is heavier? Circle.',[['your shoe or your sock',['shoe','sock'],0],['a spoon or a pot',['spoon','pot'],1],['a pillow or a book bag',['pillow','book bag'],1],['a pencil or a chair',['pencil','chair'],1]]));
 mo(M,'My Heavy and Light Hunt',CH('Circle yes or no.',[['A full bucket is heavier than an empty bucket.',0],['An empty glass has milk in it.',1]],YN));
 mo(M,'Heavy and Light Warm-up ★',CH('C. Circle yes or no.',[['An elephant is heavy.',0],['A feather is heavy.',1],['A full glass has milk in it.',0]],YN));
 mo(M,'Word Mat: Heavy and Light, Full and Empty',NO('<b>Heaviest</b>: weighs the most. <b>Lightest</b>: weighs the least. Elephant, dog, mouse: heaviest to lightest.'),DR('Draw something full and something empty.',110));

 mo(G,'On Water',WP('Read and count.',['A boat has 3 people. 2 more get in. Now there are {{5}} people.','There are 4 ships in the port. 1 sails away. {{3}} ships are left.']),DR('Draw a boat on the water.',80));
 mo(G,'In the Air',CH('Circle yes or no.',[['A helicopter flies.',0],['A rocket goes on the road.',1]],YN));
 mo(G,'Who Drives It?',CH('Circle.',[['Who flies a helicopter?',['pilot','captain'],0],['Who drives a rickshaw?',['driver','pilot'],0],['Who is in charge of a ship?',['captain','driver'],0]]));
 mo(G,'Safe on the Road',DR('Draw a traffic light. Colour red, yellow and green.',120));
 mo(G,'Helping Vehicles',CH('Circle yes or no.',[['A fire engine carries water.',0],['We play near an ambulance.',1]],YN));
 mo(G,'My Journey',CP('Land, water or air? Circle.',[['bus','bus',0],['airplane','aeroplane',2],['ship','ship',1],['bicycle','bicycle',0]],LWA),
  CH('Circle the safe thing to do.',[['',['wear a seat belt','stand on the seat'],0]]));

 mo(U,'گنیں اور لکھیں',CH('کتنے؟ دائرہ لگائیں۔',[['ہماری کتنی آنکھیں ہیں؟',['دو','تین'],0],['بلی کی کتنی ٹانگیں ہیں؟',['چار','چھ'],0],['ہمارے کتنے کان ہیں؟',['دو','پانچ'],0],['ہمارا کتنا منہ ہے؟',['ایک','دو'],0]]));
 mo(U,'پہلے اور بعد',F('درمیان میں کیا آتا ہے؟',['دو اور چار کے درمیان {{تین}}','پانچ اور سات کے درمیان {{چھ}}','آٹھ اور دس کے درمیان {{نو}}','ایک اور تین کے درمیان {{دو}}'],2,1),
  CH('دائرہ لگائیں۔',[['سات کے بعد',['آٹھ','چھ'],0],['پانچ سے پہلے',['چار','چھ'],0],['دو کے بعد',['تین','ایک'],0]]));
 mo(U,'جمع کی کہانیاں',F('لکھیں۔',['دو اور دو = {{چار}}','تین اور تین = {{چھ}}','چار اور ایک = {{پانچ}}','پانچ اور تین = {{آٹھ}}'],2,1));
 mo(U,'کم کرنے کی کہانیاں',CH('دائرہ لگائیں۔',[['چار میں سے دو گئے',['دو','تین'],0]]));
 mo(U,'میری گنتی',CH('دائرہ لگائیں۔',[['ہفتے میں کتنے دن ہیں؟',['سات','دس'],0],['ایک ہاتھ میں کتنی انگلیاں ہیں؟',['پانچ','آٹھ'],0],['سب سے بڑا عدد کون سا ہے؟',['دس','نو'],0]]));
 mo(U,'میری گنتی',F('لکھیں۔',['۵ = {{پانچ}}','۸ = {{آٹھ}}'],2,1));
 mo(U,'الفاظ کی تختی: گنتی',CN(['red-apple','red-apple','red-apple','red-apple','red-apple'],'یہاں پانچ سیب ہیں: ایک، دو، تین، چار، پانچ۔','گنیں'),DR('اپنی پسند کا عدد لکھیں اور اتنی چیزیں بنائیں۔',110));
});

/* ===================== Grade 1 ICT, Week 18 (topic 16) =====================
   Grade 1 English, Maths, Science, Social Studies and Urdu already reach Week 18 (Classroom and revision topics were appended),
   so W18c only needs Grade 1 ICT. */
WEEKLY.push(({addTopic,addPages})=>{
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const L='______________________________________________';
 const S='g1-computer',T='Saving and finding my work';
 addTopic(S,TP(T,"",[
  pg("What Is a File?","Read the big idea. Then circle true or false.","Know that each piece of work on a computer is a file with a name.",
   CN(["page-with-curl","framed-picture","memo"],"Everything we make on a computer is kept as a <b>file</b>. A drawing is a file. A story is a file. A photo is a file. Each file has a <b>name</b>, so we can find it again.","Files"),
   CH("",[["A drawing on the computer is a file.",0],["Every file has a name.",0],["A file is a kind of fruit.",1],["A photo can be a file.",0]],TF),
   BK(["drawing","story","photo","song"]),
   FP("What kind of file is it? Use the words in the box.",[["artist-palette","a {{drawing}}"],["memo","a {{story}}"],["camera","a {{photo}}"],["musical-note","a {{song}}"]],2)),
  pg("Folders Keep Files Tidy","Read the big idea. Then sort the files.","Know that a folder holds files of the same kind.",
   CN(["file-folder","backpack"],"A <b>folder</b> holds files, like a school bag holds books. We keep files of the same kind together in one folder. Then our work is tidy and easy to find.","Folders"),
   SO("Write each file in the right folder.",["Drawings","Stories"],["cat drawing","my holiday story","rainbow drawing","the lost kite story","flower drawing","a story about Eid"],[0,1,0,1,0,1]),
   CH("True or false? Circle.",[["A folder can hold many files.",0],["A folder keeps work tidy.",0],["A folder can only hold one file.",1]],TF)),
  pg("Saving My Work","Read the big idea. Then fill in the steps.","Know the steps to save work on a computer.",
   CN(["floppy-disk","desktop-computer"],"When we <b>save</b>, the computer keeps our work, so it is still there next time. Click <b>Save</b>, type a good name, choose a folder and click OK. Save often, so no work is lost.","Save"),
   BK(["drawing","Save","name","folder"]),
   CY("",[["artist-palette","Make my {{drawing}}"],["floppy-disk","Click {{Save}}"],["keyboard","Type a {{name}}"],["file-folder","Choose a {{folder}}"],["check-mark-button","Click OK"]]),
   CH("Circle yes or no.",[["The power goes off before we save. Can the work be lost?",0],["Should we save our work often?",0],["Can we find work again if we never saved it?",1]],YN)),
  pg("Good File Names","Read the big idea. Then choose the better name.","Choose a file name that tells us what is inside.",
   CN(["label","memo"],"A good file name tells us what is inside. <b>cat drawing</b> is a good name. <b>xyzq</b> is not, because nobody can tell what it is.","Good names"),
   CH("Which name is better? Circle.",[["a picture of a house",["house drawing","aaa"],0],["a story about a dog",["zzz","dog story"],1],["a photo of Grandma",["Grandma photo","pic pic pic"],0],["a song about rain",["rain song","qwerty"],0]]),
   WR("Write a good name for each file.",["a drawing of the sun: ______________________","a story about my cat: ______________________","a photo of my school: ______________________"])),
  pg("Opening My Work","Read the big idea. Then fill in the steps.","Find a folder and open a saved file.",
   CN(["open-file-folder","computer-mouse"],"To open saved work, find its folder and open it. Then <b>double click</b> the file. Double click means press the mouse button two times, quickly.","Open"),
   BK(["folder","Open","click","back"]),
   CY("",[["desktop-computer","Find the {{folder}}"],["open-file-folder","{{Open}} the folder"],["computer-mouse","Double {{click}} the file"],["framed-picture","My work is {{back}}!"]]),
   CH("True or false? Circle.",[["Double click means press two times quickly.",0],["We open a file with the printer.",1],["A file is kept inside a folder.",0]],TF)),
  pg("Oops! Undo and Delete","Read the big idea. Then circle yes or no.","Know what undo and delete do, and ask before deleting.",
   CN(["counterclockwise-arrows-button","wastebasket"],"<b>Undo</b> takes back the last thing we did. <b>Delete</b> removes a file and sends it to the <b>bin</b>. Always ask a grown-up before you delete, because the work may be gone for good.","Undo and delete"),
   CH("",[["I made a wrong line in my drawing. Can undo take it back?",0],["Should I delete my brother's files to make space?",1],["Should I ask a grown-up before I delete a file?",0],["Does undo send a file to the bin?",1]],YN),
   BK(["undo","delete","bin"]),
   F("Use the words in the box.",["To take back my last step, I use {{undo}}.","To remove a file, I {{delete}} it.","A deleted file goes to the {{bin}}."],1)),
  pg("Where Does It Go?","Write each file in the right folder.","Sort files into folders by kind.",
   SO("",["Drawings","Photos","Songs"],["tree drawing","photo of my school","birthday song","sun drawing","photo of my cat","rain song","star drawing","photo at the park","ABC song"],[0,1,2,0,1,2,0,1,2]),
   CH("Which folder? Circle.",[["a photo of the sea",["Photos","Songs"],0],["a drawing of a car",["Drawings","Songs"],0],["a song about stars",["Photos","Songs"],1],["a drawing of a kite",["Drawings","Photos"],0]])),
  pg("File Words","Match each word to what it means.","Know the words we use for saving and finding work.",
   MA("Write the letter in the box.",["file","folder","save","open","delete","undo"],["holds many files","keep work for next time","one piece of work with a name","remove a file","take back the last step","look at saved work again"]),
   BK(["file","folder","save","open"]),
   F("Use the words in the box.",["My story is a {{file}}.","I keep my drawings in a {{folder}}.","I {{save}} my work before I switch off.","I {{open}} my story to read it again."],1)),
  pg("Folder Sums","Read and solve.","Use maths with files and folders.",
   WP("",["Zain has 3 drawings and 2 stories. He has {{5}} files.","Hira saved 4 photos. She deleted 1. She has {{3}} photos left.","The Drawings folder has 6 files. Omar adds 2 more. Now it has {{8}} files.","There are 10 files. 5 are songs. {{5}} files are not songs."]),
   CH("Circle the answer.",[["2 folders with 3 files in each. How many files?",["6","5"],0],["7 files, then 2 go to the bin. How many are left?",["5","9"],0]])),
  pg("My Folders","Plan your own folders. Draw them and write the names.","Plan folders and file names for your own work.",
   CN(["file-folder","file-folder","page-with-curl"],"Think about the work you make: drawings, stories, photos or songs. Give each folder a name, then put the right files inside.","Plan your folders"),
   DR("Draw two folders. Write a name on each. Draw one file inside each folder.",200),
   WR("",["My folders are called __________ and __________.","I will save my __________ in the __________ folder."]))],
  "Saving and finding my work: every drawing, story, photo or song on a computer is a file with a name. Children learn that folders keep files tidy, follow the steps to save and open work, choose good file names, use undo, and ask a grown-up before deleting anything.",
  ["Make something together on a computer or tablet and save it with a good name.","Close it, then find the folder and open it again.","Talk about why we ask before deleting."],
  ["Sort paper drawings into labelled paper folders, like computer folders.","Play: I say a file, you say which folder it goes in."],
  "Children often think work stays on the screen by itself. Show what happens when an app is closed without saving (on something unimportant).",
  ["Bilal's Lost Rocket","Bilal drew a big red rocket on the computer. 'Dinner!' called Ammi, and he ran off. When he came back, the computer had switched off and the rocket was gone. The next day Bilal drew a new rocket, clicked Save and named it 'red rocket'. Now he can open it any time. Ask: What did Bilal forget to do the first time?"]));
 addPages(S,T,[
  pg("Files Warm-up ★","Start here if this topic is new. Look at a computer or tablet with a grown-up.","Know the words file, folder and save.",
   CN(["page-with-curl","file-folder","floppy-disk"],"A <b>file</b> is one piece of work. A <b>folder</b> holds files. <b>Save</b> keeps work for next time.","Look and say"),
   FP("A. Write the word.",[["page-with-curl","a {{file}}"],["file-folder","a {{folder}}"],["floppy-disk","{{save}}"],["wastebasket","the {{bin}}"]],2),
   MA("B. Match. Write the letter in the box.",["file","folder","save"],["holds files","one piece of work","keep work for next time"]),
   CH("C. Circle yes or no.",[["Is a drawing on the computer a file?",0],["Should we save our work?",0],["Is a folder a kind of food?",1]],YN),
   DR("D. Draw a folder with your name on it.",90)),
  pg("Files Challenge ★★★","Read each question on your own first. A grown-up can help.","Reason about saving, naming and finding files.",
   CH("A. True or false? Circle.",[["If we close a drawing without saving, it may be lost.",0],["Two folders can have different names.",0],["Undo can bring back work we never saved.",1],["A good file name tells what is inside.",0]],TF),
   CH("B. Spot the mistake. Which one is wrong? Circle it.",[["",["a photo in the Photos folder","a song in the Drawings folder"],1],["",["ask before deleting","delete a friend's work"],1]]),
   WP("C. Think and solve.",["Sara has 3 folders. Each folder has 2 files. She has {{6}} files.","Ali saved 8 drawings and deleted 3. Then he made 1 new drawing. He has {{6}} drawings."]),
   WR("D. Hira wants to find her story about Eid next week. What should she do now?",[L])),
  pg("Topic Test: Saving and Finding My Work (1)","A grown-up reads the instructions and marks the test out of 20.","Check file words and saving.",
   SC(20,10,16),
   FP("1. Write the word. (4 marks)",[["page-with-curl","a {{file}}"],["file-folder","a {{folder}}"],["floppy-disk","{{save}}"],["wastebasket","the {{bin}}"]],2),
   CH("2. True or false? Circle. (3 marks)",[["Every file has a name.",0],["A folder can hold many files.",0],["We never need to save.",1]],TF),
   CH("3. Which name is better? Circle. (3 marks)",[["a drawing of a tree",["tree drawing","xxx"],0],["a story about a cat",["abc","cat story"],1],["a photo of the beach",["beach photo","123123"],0]])),
  pg("Topic Test: Saving and Finding My Work (2)","Add up your marks from both pages.","Check opening, undo, delete and sorting files.",
   BK(["folder","click","Save","name"]),
   F("4. Fill in the steps. Use the words in the box. (4 marks)",["To save: click {{Save}}, then type a {{name}}.","To open: find the {{folder}}, then double {{click}} the file."],1),
   SO("5. Write each file in the right folder. (4 marks)",["Drawings","Photos"],["moon drawing","photo of my family","flower drawing","photo of the zoo"],[0,1,0,1]),
   CH("6. Circle yes or no. (2 marks)",[["Does undo take back the last step?",0],["Should I delete files without asking?",1]],YN),
   HOW),
  pg("Word Mat: Saving and Finding My Work","Keep this mat on the table. Read the words together.","Know the words for files, folders and saving.",
   CN(["page-with-curl","framed-picture","musical-note"],"<b>file</b>: one piece of work with a name, like a drawing, story, photo or song","Files"),
   CN(["file-folder","open-file-folder"],"<b>folder</b>: holds files of the same kind and keeps work tidy","Folders"),
   CY("To save",[["floppy-disk","click Save"],["keyboard","type a name"],["file-folder","choose a folder"],["check-mark-button","click OK"]]),
   CN(["counterclockwise-arrows-button","wastebasket"],"<b>undo</b>: take back the last step · <b>delete</b>: remove a file to the bin · ask a grown-up first","Undo and delete"),
   BK(["file","folder","save","open","name","double click","undo","delete","bin","tidy"]))]);
});

/* Grade 1 ICT Week 18: top-ups after the fill check (pages to 0.75 or more) */
WEEKLY.push(()=>{
 const mo=(sid,title,...b)=>{const p=PAGES[sid].findLast(x=>x.title===title);if(p)p.blocks=p.blocks.concat(b);else console.warn('weekly: no page',sid,title)};
 const S='g1-computer';
 mo(S,'What Is a File?',WR('Write the name of one file you would like to make.',['______________________________']));
 mo(S,'Folders Keep Files Tidy',WR('Name a folder for your photos.',['______________________________']));
 mo(S,'Good File Names',CH('Good name or not a good name? Circle.',[['moon drawing',['good','not good'],0],['jjjjjj',['good','not good'],1],['my school story',['good','not good'],0],['111',['good','not good'],1]]));
 mo(S,'Oops! Undo and Delete',CY('Before I delete',[['page-with-curl','Is it my file?'],['person','Ask a grown-up'],['wastebasket','Then delete']]));
 mo(S,'Where Does It Go?',CN(['file-folder','artist-palette','camera','musical-note'],'Look at what is inside the file. A picture we drew goes in <b>Drawings</b>, a picture from a camera goes in <b>Photos</b> and music goes in <b>Songs</b>.','How to sort'),
  WR('Make a new folder for your stories. What will you call it?',['______________________________']));
 mo(S,'File Words',CH('Circle the right word.',[['To keep my work for next time, I ...',['save','delete'],0],['To take back my last step, I use ...',['undo','open'],0],['To see my saved story again, I ...',['open','delete'],0]]));
 mo(S,'Folder Sums',CN(['file-folder','page-with-curl'],'Count the files in each folder, then add or take away. Adding files makes more. Deleting files makes fewer.','Counting files'),
  F('Fill in the number.',['3 files + 3 files = {{6}} files','9 files - 4 files = {{5}} files','A folder with 5 files and 5 more: {{10}} files'],1),
  CH('Circle the answer.',[['Which folder has more files: 4 files or 7 files?',['4 files','7 files'],1]]));
 mo(S,'My Folders',CH('Circle yes or no.',[['Should every folder have a name?',0],['Can I put a song in my Drawings folder to keep it tidy?',1],['Should I save my work before I switch off?',0]],YN));
});
