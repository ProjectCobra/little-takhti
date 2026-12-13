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

