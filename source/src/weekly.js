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
   MA("Draw a line.",["wood","cotton","tree","mango"],["a table","clothes","shade","food"]),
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
   MA("لکیر کھینچیں۔",["کتا","سیب","کار","کان","مور"],["dog","apple","car","ear","peacock"]),
   MA("لکیر کھینچیں۔",["شیر","قلم","برف","ناک"],["lion","pen","snow","nose"])),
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
   MA("ب۔ لکیر کھینچیں۔",["کتا","بلی","سیب"],["dog","cat","apple"]),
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
   MA("۴۔ لکیر کھینچیں۔ (۳ نمبر)",["شیر","کان","برف"],["lion","ear","snow"]),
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

 mo(G,'Parts of a Plant',MA('Draw a line.',['roots','stem','leaves','flower'],['drink water','hold the plant up','are green','is the pretty part']),DR('Draw a plant. Point to each part.',130));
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
   MA("Draw a line.",["pilot","driver","captain","train driver"],["aeroplane","bus","ship","train"]),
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
   MA("B. Draw a line.",["car","ship","aeroplane"],["land","water","air"]),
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
   MA("5. Draw a line. (3 marks)",["ambulance","fire engine","camel"],["takes sick people to hospital","puts out fires","walks in the desert"]),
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
   MA("لکیر کھینچیں۔",["ایک","دو","تین","چار"],["۱","۲","۳","۴"])),
  pg("لکھیں: چھ سے دس|Trace six to ten","لفظوں پر لکھیں۔ ہر لفظ بولیں۔","Trace number words six to ten.",
   TR("",["چھ","سات","آٹھ","نو","دس"],2),
   MA("لکیر کھینچیں۔",["چھ","سات","آٹھ","نو"],["۶","۷","۸","۹"])),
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
   MA("ب۔ لکیر کھینچیں۔",["ایک","دو","تین"],["۱","۲","۳"])),
  pg("مشکل مشق ★★★: گنتی|Counting Challenge ★★★","سوال غور سے پڑھیں اور سوچیں۔","Reason with number words to ten.",
   CH("الف۔ صحیح یا غلط؟ دائرہ لگائیں۔",[["سات کے بعد آٹھ آتا ہے۔",["صحیح","غلط"],0],["پانچ، چار سے چھوٹا ہے۔",["صحیح","غلط"],1],["دو اور تین مل کر پانچ ہوتے ہیں۔",["صحیح","غلط"],0],["نو سے پہلے دس آتا ہے۔",["صحیح","غلط"],1]]),
   CH("ب۔ غلطی پکڑیں۔ کون سی ترتیب غلط ہے؟",[["",["ایک، دو، تین","چار، چھ، پانچ"],1],["",["سات، آٹھ، نو","نو، سات، دس"],1]]),
   WP("ج۔ سوچیں اور لکھیں۔",["میں چار کے بعد اور چھ سے پہلے آتا ہوں۔ میں {{پانچ}} ہوں۔","میں سب سے بڑا ہوں: ایک سے دس تک۔ میں {{دس}} ہوں۔","علی کے پاس دو ہاتھ ہیں۔ ہر ہاتھ میں پانچ انگلیاں۔ کل {{دس}} انگلیاں۔"])),
  pg("جانچ: گنتی (۱)|Topic Test: Counting (1)","پوری کوشش کریں۔ بڑے ۲۲ میں سے نمبر دیں۔","Check number words one to ten.",
   SC(22,11,18),
   BK(NUMS),
   F("۱۔ گنتی کا لفظ لکھیں۔ (۶ نمبر)",["۲ = {{دو}}","۴ = {{چار}}","۵ = {{پانچ}}","۷ = {{سات}}","۹ = {{نو}}","۱۰ = {{دس}}"],2,1),
   MA("۲۔ لکیر کھینچیں۔ (۴ نمبر)",["تین","چھ","آٹھ","ایک"],["۳","۶","۸","۱"]),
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
   MA("Write the letter in the box.",["file","folder","save","open","delete","undo"],["one piece of work with a name","holds many files","keep work for next time","look at saved work again","remove a file","take back the last step"]),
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
   MA("B. Match. Write the letter in the box.",["file","folder","save"],["one piece of work","holds files","keep work for next time"]),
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

/* ===================== Grade 2, Week 18 (topic 16): English, Maths, Science, Urdu ===================== */
WEEKLY.push(({addTopic,addPages})=>{
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const L='______________________________________________';

 /* ---------- English: Conjunctions (joining words) ---------- */
 const E='g2-english',ET='Conjunctions: joining words';
 const CJ=['and','but','or','so','because','when','if','before','after'];
 addTopic(E,TP(ET,"",[
  pg("What Is a Conjunction?","Read the big idea. Then circle the conjunction in each sentence.","Know that a conjunction joins words or parts of a sentence.",
   CN(["link","puzzle-piece"],"A <b>conjunction</b> is a joining word. It joins two words or two parts of a sentence, like a link in a chain. <b>and</b>, <b>but</b>, <b>or</b>, <b>so</b> and <b>because</b> are conjunctions. I like tea <b>and</b> biscuits. It was cold, <b>so</b> I wore a coat.","Conjunctions"),
   CH("",[["Ali has a bat and a ball.",["Ali","and","ball"],1],["I wanted to play, but it was raining.",["but","play","raining"],0],["Do you want milk or juice?",["want","milk","or"],2],["We ran because the bus was coming.",["ran","because","bus"],1],["Hira was tired, so she went to bed.",["tired","went","so"],2],["Zain washed his hands before he ate.",["before","washed","hands"],0]]),
   F("Write and or but.",["I have a cat {{and}} a dog.","The tea was hot, {{but}} I drank it.","Sara sings {{and}} dances.","The bag is small, {{but}} it is heavy."],2)),
  pg("And, But, Or","Read the big idea. Then choose a conjunction from the box.","Use and, but and or correctly.",
   CN(["link"],"<b>and</b> adds more: rice <b>and</b> daal. <b>but</b> shows something different or surprising: small <b>but</b> strong. <b>or</b> gives a choice: red <b>or</b> blue?","Three joining words"),
   BK(["and","but","or"]),
   F("",["Would you like a mango {{or}} a banana?","Bilal is short, {{but}} he jumps very high.","We bought eggs {{and}} bread.","Shall we play cricket {{or}} football?","The sun was out, {{but}} it was still cold.","Omar brushed his teeth {{and}} went to bed.","You can walk {{or}} take the bus.","The box was big, {{but}} it was light."],1)),
  pg("Because and So","Read the big idea. Then match each start to its ending.","Use because to give a reason and so to give a result.",
   CN(["umbrella-with-rain-drops","cloud-with-rain"],"<b>because</b> tells us <b>why</b>: I took my umbrella <b>because</b> it was raining. <b>so</b> tells us <b>what happened next</b>: It was raining, <b>so</b> I took my umbrella. The same idea can be joined both ways.","Why and what next"),
   MA("Write the letter in the box.",["I drank some water because","The shop was closed, so","We wore coats because","Ali was hungry, so","The baby cried because"],["I was thirsty.","we went home.","it was cold.","he ate a sandwich.","she was sleepy."]),
   F("Write because or so.",["I wore a hat {{because}} the sun was hot.","It got dark, {{so}} we switched on the light.","Hira smiled {{because}} she won the race.","The road was wet, {{so}} we walked slowly."],1)),
  pg("When, If, Before, After","Read the big idea. Then finish each sentence with a word from the box.","Use conjunctions that tell when or on what condition.",
   CN(["alarm-clock","sunrise"],"Some conjunctions tell us <b>when</b> something happens: <b>when</b>, <b>before</b>, <b>after</b>. <b>if</b> tells us what must happen first: You will get wet <b>if</b> you go out in the rain.","Time and if"),
   BK(["when","if","before","after"]),
   F("",["Wash your hands {{before}} you eat.","We can play outside {{after}} we finish our homework.","Call me {{when}} you get home.","You will feel better {{if}} you rest.","The birds sing {{when}} the sun comes up.","Put on your shoes {{before}} you go out."],1),
   CH("Which word fits? Circle.",[["Plants grow tall ... they get water and sunlight.",["if","but"],0],["We had lunch ... we came back from the park.",["after","or"],0],["Look both ways ... you cross the road.",["before","so"],0]])),
  pg("Join Two Sentences","Read the example. Then join each pair of sentences.","Join two short sentences into one with a conjunction.",
   CN(["link","pencil"],"Two short sentences can become one longer sentence. Take away the full stop, add a conjunction, and start the second part with a small letter.<br><b>It was late. We went home.</b> → It was late, <b>so</b> we went home.","Joining sentences"),
   WR("Join with and.",["I like reading. I like drawing. → "+L,"Sara picked flowers. She put them in a vase. → "+L]),
   WR("Join with but.",["The puppy is small. It is very brave. → "+L,"I looked for my pen. I could not find it. → "+L]),
   WR("Join with because.",["We stayed inside. It was very windy. → "+L,"Omar was happy. He got a new kite. → "+L])),
  pg("Match the Halves","Match each start to the best ending. Then circle the conjunction in each.","Choose an ending that makes sense with the conjunction.",
   MA("Write the letter in the box.",["Zain wanted to fly his kite, but","Hira fed the cat and","I will help you if","We went to the beach when","Bilal ate quickly because"],["there was no wind.","gave it some milk.","you ask me.","the weather was warm.","he was late for school."]),
   CH("Does the sentence make sense? Circle.",[["I was cold, so I put on a sweater.",["makes sense","silly"],0],["The ice cream melted because it was very cold.",["makes sense","silly"],1],["I was thirsty, so I drank some water.",["makes sense","silly"],0],["The fish swam fast, but it was in water.",["makes sense","silly"],1]])),
  pg("Picture Sentences","Look at each picture. Finish the sentence with a conjunction.","Use conjunctions in sentences about pictures.",
   BK(["and","but","or","so","because","when"]),
   FP("",[["umbrella-with-rain-drops","Take an umbrella {{because}} it may rain."],["sun","It was sunny, {{so}} we went to the park."],["snowman","We built a snowman {{when}} it snowed."],["teacup-without-handle","Would you like tea {{or}} milk?"],["elephant","An elephant is big {{and}} strong."],["snail","The snail is slow, {{but}} it keeps going."]],2)),
  pg("Choose the Best Conjunction","Read each sentence. Circle the conjunction that makes the best sense.","Pick the conjunction that fits the meaning.",
   CH("",[["I can't go out ... I have a cold.",["because","or"],0],["Do you want to draw ... paint?",["or","so"],0],["The cake smelled good, ... it tasted bad.",["but","and"],0],["Ahmed missed the bus, ... he walked to school.",["so","or"],0],["Brush your teeth ... you go to bed.",["before","but"],0],["We will go to the zoo ... it does not rain.",["if","or"],0],["The lion roared ... everyone jumped.",["and","or"],0],["Sara read a book ... she finished her homework.",["after","but"],0]])),
  pg("Conjunctions in a Story","Read the story. Then answer the questions.","Find conjunctions in a story and understand what they show.",
   PA("<b>The Lost Kite</b><br>Bilal and his sister Hira took their new kite to the park. The wind was strong, so the kite flew very high. Bilal held the string tightly, but a big gust pulled it out of his hand. The kite floated away and got stuck in a tree. Hira wanted to climb the tree, but Bilal said it was not safe. They asked the park keeper because he had a long ladder. He climbed up carefully and brought the kite down. The children thanked him and went home happily when the sun began to set."),
   F("",["The kite flew high {{because}} the wind was strong.","Bilal held the string tightly, {{but}} a gust pulled it away.","They asked the park keeper {{because}} he had a long ladder.","They went home {{when}} the sun began to set."],1),
   CH("Circle.",[["Why did Bilal not climb the tree?",["it was not safe","it was too small"],0],["Which conjunction gives a reason?",["because","and"],0]])),
  pg("Write Your Own","Finish each sentence in your own words. Then draw a picture for one of them.","Write sentences that use conjunctions.",
   WR("",["I like winter because ______________________________.","I wanted to play outside, but ______________________________.","It started to rain, so ______________________________.","When I get home from school, ______________________________.","I will be happy if ______________________________.","After I eat dinner, ______________________________."]),
   DR("Draw a picture for one of your sentences.",120))],
  "Conjunctions are joining words. Children use and, but, or, so and because to join ideas, and when, if, before and after to say when or on what condition something happens. They join two short sentences into one and check that the joined sentence makes sense.",
  ["Say a short sentence and ask your child to add because ... to give a reason.","Read a story together and hunt for joining words.","Play: I start a sentence with but or so and your child finishes it."],
  ["Write and, but, so, because on cards. Pick one and make up a sentence about your day.","Join two family sentences: Abbu came home. We had dinner. → When Abbu came home, we had dinner."],
  "Children often start every sentence with And or join too many ideas in a row with and, and, and. Show them how to use a full stop or a different conjunction.",
  ["The Rainy Picnic","Sara and Omar wanted a picnic, but dark clouds filled the sky. 'We can stay at home or have the picnic inside,' said Ammi. So they spread a mat on the floor and ate sandwiches and mangoes. When the rain stopped, they ran outside because a rainbow was shining. Ask: What did they do when the rain stopped?"]));
 addPages(E,ET,[
  pg("Conjunctions Warm-up ★","Start here if joining words are new. Read each sentence aloud with a grown-up.","Use and, but and because with help.",
   CN(["link"],"<b>and</b> adds more · <b>but</b> shows something different · <b>because</b> gives a reason","Joining words"),
   CH("A. Circle the joining word.",[["I like apples and pears.",["like","and"],1],["It is sunny but cold.",["but","cold"],0],["I smiled because I was happy.",["because","smiled"],0],["The dog barked and ran.",["dog","and"],1]]),
   BK(["and","but","because"]),
   F("B. Finish each sentence with a word from the box.",["I have a pen {{and}} a pencil.","I was sad {{because}} my toy broke.","The bag is old, {{but}} it is still strong.","Hira {{and}} Sara are friends."],1),
   MA("C. Match each start to its ending.",["I am wearing a coat because","We have rice and","The water is cold, but"],["it is cold.","daal for lunch.","I will swim."])),
  pg("Conjunctions Challenge ★★★","Read each question carefully. Think about the meaning.","Reason about conjunctions, spot mistakes and write longer sentences.",
   CH("A. True or false? Circle.",[["because tells us why something happened.",0],["or gives a choice.",0],["so tells us the reason.",1],["but can show a surprise.",0]],TF),
   F("B. Spot the mistake. Write the correct conjunction.",["I took a coat so it was cold. → {{because}}","I like cats because I do not like dogs. → {{but}}","Do you want rice and roti? (a choice) → {{or}}","It was late, because we went to bed. → {{so}}"],1),
   WR("C. Turn each sentence round. Use so instead of because.",["We stayed in because it was raining. → "+L,"Ali was tired because he ran a long way. → "+L]),
   WR("D. Write one sentence that uses two conjunctions.",[L,L])),
  pg("Topic Test: Conjunctions (1)","Answer every question. Ask a grown-up to mark the test out of 28.","Check finding and choosing conjunctions.",
   SC(28,14,22),
   CH("1. Circle the conjunction. (4 marks)",[["Sara reads and writes.",["reads","and"],1],["It was hot, so we swam.",["so","swam"],0],["Tea or milk?",["Tea","or"],1],["I laughed because it was funny.",["because","funny"],0]]),
   BK(["and","but","or","so","because"]),
   F("2. Fill in a word from the box. (4 marks)",["I was tired, {{so}} I had a nap.","The house is old, {{but}} it is lovely.","I washed my hands {{because}} they were dirty.","Bilal {{and}} Zain played cricket."],1),
   CH("3. Circle the best word. (4 marks)",[["We will win ... we try hard.",["if","or"],0],["I read a book ... I went to bed.",["before","or"],0],["The bell rang ... we went inside.",["and","or"],0],["She was cold ... she had no coat.",["because","or"],0]])),
  pg("Topic Test: Conjunctions (2)","Answer every question. Add up your marks from both pages.","Check joining sentences and writing with conjunctions.",
   MA("4. Match the halves. (4 marks)",["The road was busy, so","I can't play now because","Plants die if","We clapped when"],["we crossed carefully.","I am doing my homework.","they get no water.","the show ended."]),
   WR("5. Join the two sentences. Use the word in brackets. (6 marks: 2 each)",["The baby was hungry. She cried. (so) → "+L,"I wanted a mango. There were none left. (but) → "+L,"We went inside. It was raining. (because) → "+L]),
   WR("6. Finish the sentences. (6 marks: 2 each)",["I love my school because ______________________.","It was very windy, so ______________________.","When it gets dark, ______________________."]),
   HOW),
  pg("Word Mat: Conjunctions","Keep this mat on the table while you write. Choose a joining word from here.","Know the common conjunctions and what each one shows.",
   CN(["link","puzzle-piece"],"A <b>conjunction</b> is a joining word. It joins words or two parts of a sentence.","What is a conjunction?"),
   NO('<table style="border-collapse:collapse;margin:0 auto;font-size:15px"><tr><th style="border:1px solid #9aa;padding:4px 10px;background:#FFF3D1">Word</th><th style="border:1px solid #9aa;padding:4px 10px;background:#FFF3D1">It shows</th><th style="border:1px solid #9aa;padding:4px 10px;background:#FFF3D1">Example</th></tr>'+[['and','more','rice and daal'],['but','something different','small but strong'],['or','a choice','tea or milk?'],['so','what happened next','It rained, so we stayed in.'],['because','why','I smiled because I won.'],['when','a time','Call me when you are ready.'],['if','what must happen first','You will win if you try.'],['before / after','order in time','Wash before you eat.']].map(r=>'<tr>'+r.map((c,i)=>`<td style="border:1px solid #9aa;padding:4px 10px${i?'':';font-weight:700'}">${c}</td>`).join('')+'</tr>').join('')+'</table>'),
   NO("<b>Joining two sentences</b>: It was late. We went home. → It was late, <b>so</b> we went home."),
   BK(CJ))]);

 /* ---------- Maths: Tally charts and bar graphs ---------- */
 const M='g2-maths',MT='Tally charts and bar graphs';
 const TL=n=>{let s='';for(let i=0;i<Math.floor(n/5);i++)s+='<span style="display:inline-block;font-weight:800;letter-spacing:2px;padding:0 3px;margin-right:6px;background:linear-gradient(to top right,transparent 45%,#123B28 45%,#123B28 57%,transparent 57%)">||||</span>';if(n%5)s+='<b style="letter-spacing:2px">'+'|'.repeat(n%5)+'</b>';return s};
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const PGT=(cap,rows)=>NO(`<b>${cap}</b><table style="border-collapse:collapse;margin:6px auto 0;font-size:16px">${rows.map(([l,ic,n])=>`<tr><td style="border:1px solid #9aa;padding:3px 10px;font-weight:700;text-align:left">${l}</td><td style="border:1px solid #9aa;padding:2px 8px;min-width:300px;text-align:left">${Array(n).fill(`<img src="img/${ic}.svg" alt="" style="width:26px;height:26px;vertical-align:middle;margin:1px 2px">`).join('')}</td></tr>`).join('')}</table>`);
 const BG=(cap,rows,max,step)=>{const W=480,H=176,Lf=40,T=10,B=28,ph=H-T-B,sw=(W-Lf-10)/rows.length;let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin:4px auto;font-family:Lexend,sans-serif">`;
  for(let v=0;v<=max;v+=step){const y=T+ph*(1-v/max);s+=`<line x1="${Lf}" y1="${y}" x2="${W-10}" y2="${y}" stroke="#cfd8d3" stroke-width="1"/><text x="${Lf-6}" y="${y+4}" font-size="12" text-anchor="end" fill="#123B28">${v}</text>`}
  rows.forEach(([l,v],i)=>{const x=Lf+sw*i+sw*0.2,w=sw*0.6,h=ph*v/max;s+=`<rect x="${x}" y="${T+ph-h}" width="${w}" height="${h}" fill="#1F7A4C" rx="2"/><text x="${x+w/2}" y="${H-10}" font-size="13" text-anchor="middle" fill="#123B28">${l}</text>`});
  s+=`<line x1="${Lf}" y1="${T}" x2="${Lf}" y2="${T+ph}" stroke="#123B28" stroke-width="2"/><line x1="${Lf}" y1="${T+ph}" x2="${W-10}" y2="${T+ph}" stroke="#123B28" stroke-width="2"/></svg>`;return NO(`<b>${cap}</b>${s}`)};
 /* empty grid to draw a bar graph on: labels along the bottom, scale up the side */
 const GRID=(cap,labels,max,step)=>{const W=480,H=200,Lf=40,T=10,B=28,ph=H-T-B,sw=(W-Lf-10)/labels.length;let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block;margin:4px auto;font-family:Lexend,sans-serif">`;
  for(let v=0;v<=max;v+=step){const y=T+ph*(1-v/max);s+=`<line x1="${Lf}" y1="${y}" x2="${W-10}" y2="${y}" stroke="#9fb3a8" stroke-width="1"/><text x="${Lf-6}" y="${y+4}" font-size="12" text-anchor="end" fill="#123B28">${v}</text>`}
  labels.forEach((l,i)=>{s+=`<text x="${Lf+sw*i+sw/2}" y="${H-10}" font-size="13" text-anchor="middle" fill="#123B28">${l}</text>`});
  s+=`<line x1="${Lf}" y1="${T}" x2="${Lf}" y2="${T+ph}" stroke="#123B28" stroke-width="2"/><line x1="${Lf}" y1="${T+ph}" x2="${W-10}" y2="${T+ph}" stroke="#123B28" stroke-width="2"/></svg>`;return NO(`<b>${cap}</b>${s}`)};
 addTopic(M,TP(MT,"",[
  pg("Collecting Data","Read the big idea. Then use the tally chart to answer.","Know that we collect data by asking a question and keeping a tally.",
   CN(["clipboard","pencil"],"<b>Data</b> is information we collect. First we ask a question, like <b>What is your favourite fruit?</b> Then we keep a <b>tally</b>: one line for each answer, with every fifth line going across. Last, we count each row to find the <b>total</b>.","Collecting data"),
   TB([['Mango',TL(9),'9'],['Banana',TL(6),'6'],['Apple',TL(4),'4'],['Grapes',TL(7),'7']],['Favourite fruit','Tally','Total']),
   F("",["{{9}} children chose mango.","{{7}} children chose grapes.","The favourite fruit is {{mango}}.","The least favourite fruit is {{apple}}.","{{3}} more children chose mango than banana.","{{26}} children were asked altogether."],2),
   CH("Circle the best question for a survey about pets.",[["",["What pet do you have?","Is the sky blue?"],0]])),
  pg("Tally Marks to 30","Count the tally marks. Then draw tally marks for each number.","Read and draw tally marks in groups of five.",
   CN(["clipboard"],"Count tally marks in fives first: 5, 10, 15 ... Then add the single lines. "+TL(13)+" is 5, 10, then 11, 12, 13.","Counting in fives"),
   F("A. How many?",[TL(8)+" = {{8}}",TL(12)+" = {{12}}",TL(15)+" = {{15}}",TL(19)+" = {{19}}",TL(21)+" = {{21}}",TL(26)+" = {{26}}"],2),
   WR("B. Draw tally marks.",["7: ______________________     14: ______________________","18: ______________________     23: ______________________","30: ______________________     11: ______________________"])),
  pg("Make a Tally Chart","Read the list of answers. Make a tally chart and find the totals.","Turn a list of answers into a tally chart.",
   NO("<b>How did you come to school today?</b> Answers from Class 2:<br>bus, car, walk, bus, van, walk, bus, car, bus, walk, van, bus, car, walk, bus, bus, van, walk, car, bus"),
   TB([['Bus','',''],['Car','',''],['Walk','',''],['Van','','']],['Way to school','Tally','Total']),
   F("Use your tally chart.",["{{8}} children came by bus.","{{4}} children came by car.","{{5}} children walked.","{{3}} children came by van.","The most popular way is by {{bus}}.","{{20}} children answered."],2),
   CH("Circle.",[["Which two ways have a total of 9?",["car and walk","bus and van"],0]])),
  pg("Reading a Bar Graph","Read the big idea. Then answer from the bar graph.","Read a bar graph where each line on the scale is 1.",
   CN(["bar-chart"],"A <b>bar graph</b> shows data with bars. The taller the bar, the more there are. Read the number at the top of each bar from the <b>scale</b> up the side.","Bar graphs"),
   BG("Favourite colours in Class 2",[['Red',6],['Blue',8],['Green',3],['Yellow',5],['Pink',4]],9,1),
   F("",["{{8}} children like blue.","{{3}} children like green.","The most popular colour is {{blue}}.","The least popular colour is {{green}}.","{{2}} more children like red than pink.","{{26}} children voted."],2)),
  pg("Bar Graphs in 2s","Read the big idea. Then answer from the bar graph.","Read a bar graph with a scale that goes up in 2s.",
   CN(["bar-chart","straight-ruler"],"Look at the scale before you read a bar graph. On this graph the numbers go up in <b>2s</b>: 0, 2, 4, 6. A bar that ends halfway between 6 and 8 shows <b>7</b>.","Check the scale"),
   BG("Kites sold at a shop",[['Mon',6],['Tue',10],['Wed',4],['Thu',12],['Fri',8]],14,2),
   F("",["On Monday {{6}} kites were sold.","On Thursday {{12}} kites were sold.","The best day was {{Thursday}}.","{{6}} more kites were sold on Tuesday than Wednesday.","{{40}} kites were sold in five days.","On {{Monday}} and {{Wednesday}} together, 10 kites were sold."],2)),
  pg("Bar Graphs in 5s","Answer from the bar graph. Check the scale first.","Read a bar graph with a scale that goes up in 5s.",
   BG("Books borrowed from the school library",[['Grade 1',15],['Grade 2',25],['Grade 3',20],['Grade 4',35],['Grade 5',30]],40,5),
   F("",["Grade 2 borrowed {{25}} books.","Grade 4 borrowed {{35}} books.","{{Grade 1}} borrowed the fewest books.","Grade 4 borrowed {{20}} more books than Grade 1.","Grade 2 and Grade 3 borrowed {{45}} books together.","{{125}} books were borrowed altogether."],2),
   CH("True or false? Circle.",[["Grade 5 borrowed more books than Grade 2.",0],["Grade 3 borrowed 25 books.",1],["The tallest bar shows the most books.",0]],TF)),
  pg("How Many More?","Answer from the bar graph. Then solve the word problems.","Compare bars to find how many more or fewer, and totals.",
   CN(["bar-chart","thinking-face"],"To find <b>how many more</b>, take the smaller number from the bigger number. To find the <b>total</b>, add all the bars.","Comparing bars"),
   BG("Birds seen in the garden",[['Crows',12],['Sparrows',18],['Parrots',6],['Pigeons',10]],20,2),
   WP("",["How many more sparrows than parrots were seen? {{12}}","How many fewer pigeons than sparrows? {{8}}","How many crows and pigeons altogether? {{22}}","How many birds were seen in all? {{46}}"]),
   CH("Circle.",[["Which bird was seen twice as often as parrots?",["crows","pigeons"],0]])),
  pg("Draw a Bar Graph","Use the tally chart to draw a bar graph on the grid. Then answer.","Draw a bar graph from a tally chart.",
   TB([['Cricket',TL(10),'10'],['Football',TL(6),'6'],['Hockey',TL(4),'4'],['Badminton',TL(8),'8']],['Favourite sport','Tally','Total']),
   GRID("Favourite sports. Colour a bar for each sport.",['Cricket','Football','Hockey','Badminton'],12,2),
   F("",["The tallest bar is {{cricket}}.","Hockey's bar stops at {{4}}.","{{28}} children voted.","{{4}} more children like cricket than football."],2)),
  pg("Pictograph or Bar Graph?","The pictograph and the bar graph show the same data. Answer the questions.","Compare a pictograph with a key of 2 and a bar graph.",
   PGT("Mangoes picked. Key: each picture = 2 mangoes.",[['Hira','mango',4],['Omar','mango',6],['Sara','mango',3],['Zain','mango',5]]),
   BG("Mangoes picked",[['Hira',8],['Omar',12],['Sara',6],['Zain',10]],14,2),
   F("",["Hira picked {{8}} mangoes.","Sara picked {{6}} mangoes.","Omar picked {{6}} more than Sara.","They picked {{36}} mangoes altogether."],2),
   CH("Circle.",[["In the pictograph, half a picture would mean",["1 mango","2 mangoes"],0],["Which graph uses a scale?",["the bar graph","the pictograph"],0]])),
  pg("Data Word Problems","Read each problem. Show your working.","Solve problems using tally charts and bar graphs.",
   WP("",["A tally chart shows 14 boys and 13 girls. {{27}} children were asked.","In a vote, cats got 9 votes and dogs got 15 votes. Dogs got {{6}} more votes.","A bar for Monday shows 20 and a bar for Tuesday shows 35. Together they show {{55}}.","Each picture stands for 2 children. A row has 7 pictures. That is {{14}} children."]),
   WP("",["A class asked 30 children. 12 said football and 9 said cricket. The rest said hockey. {{9}} said hockey.","A shop sold 18 red kites and twice as many blue kites. It sold {{36}} blue kites."]),
   WR("Write your own survey question for your family.",[L]))],
  "Tally charts and bar graphs: children collect data with tally marks, make a tally chart from a list, read bar graphs with scales in 1s, 2s and 5s, compare bars to find how many more or fewer, find totals, draw their own bar graph and compare a pictograph with a bar graph.",
  ["Do a family survey together: favourite fruit, colour or game. Keep a tally.","Count tally marks in fives: 5, 10, 15, then the single lines.","Always read the scale on a bar graph before reading the bars."],
  ["Count cars by colour from a window for five minutes and make a tally chart.","Draw a bar graph of the shoes in your house: school shoes, sandals, slippers."],
  "Children often read a bar graph as if every line were 1. Ask: what does each line on the scale stand for?",
  ["The Class Vote","Class 2 wanted to choose a class pet. Miss Amna made a tally chart on the board: fish got 9 votes, rabbit got 12 and parrot got 7. Then Bilal drew a bar graph with a scale going up in 2s. The rabbit bar was the tallest, so the class chose a rabbit called Snowy. Ask: How many children voted?"]));
 addPages(M,MT,[
  pg("Tally and Bar Graph Warm-up ★","Start here if tally charts are new. Count with a grown-up.","Count tally marks and read a simple bar graph.",
   CN(["clipboard"],"Each tally line stands for 1. The fifth line goes across: "+TL(5)+" = 5.","Tally marks"),
   F("A. How many?",[TL(3)+" = {{3}}",TL(5)+" = {{5}}",TL(7)+" = {{7}}",TL(10)+" = {{10}}"],2),
   BG("B. Pets in our street",[['Cats',4],['Dogs',2],['Fish',5],['Birds',3]],6,1),
   F("",["There are {{4}} cats.","There are {{5}} fish.","The tallest bar is {{fish}}.","There are {{2}} dogs."],2),
   CH("C. Circle.",[["The tallest bar shows the",["most","fewest"],0],["One tally line stands for",["1","5"],0]])),
  pg("Tally and Bar Graph Challenge ★★★","Think carefully. Show your thinking.","Reason about scales, spot mistakes and solve data puzzles.",
   BG("A. Visitors to a museum",[['Mon',25],['Tue',40],['Wed',15],['Thu',35],['Fri',45]],50,5),
   F("",["{{160}} people visited in five days.","{{30}} more people came on Friday than Wednesday.","Two days together made 75: {{Tuesday}} and {{Thursday}}.","If Saturday had double Wednesday, it had {{30}} visitors."],2),
   F("B. Spot the mistake. Write it right.",["Ali says "+TL(17)+" is 15. It is {{17}}.","Sara says a bar halfway between 20 and 30 (scale in 10s) shows 22. It shows {{25}}."],1),
   CH("C. True or false? Circle.",[["Every bar graph scale goes up in 1s.",1],["A tally chart and a bar graph can show the same data.",0],["To find how many more, we add.",1]],TF),
   WP("D. Puzzle.",["30 children voted for 3 games. Cricket got 14. Football got 4 more than hide and seek. Hide and seek got {{6}} votes."])),
  pg("Topic Test: Tally Charts and Bar Graphs (1)","Answer every question. Ask a grown-up to mark the test out of 24.","Check tally marks and reading a bar graph.",
   SC(24,12,19),
   F("1. How many? (4 marks)",[TL(9)+" = {{9}}",TL(13)+" = {{13}}",TL(20)+" = {{20}}",TL(24)+" = {{24}}"],2),
   WR("2. Draw tally marks. (2 marks)",["12: ______________________     16: ______________________"]),
   BG("3. Juice sold at the tuck shop",[['Mango',14],['Orange',8],['Apple',10],['Guava',6]],16,2),
   F("(6 marks)",["{{14}} mango juices were sold.","{{6}} guava juices were sold.","The most sold was {{mango}}.","{{2}} more apple than orange.","{{8}} fewer guava than mango.","{{38}} juices were sold in all."],2)),
  pg("Topic Test: Tally Charts and Bar Graphs (2)","Answer every question. Add up your marks from both pages.","Check making a tally chart, scales in 5s and word problems.",
   NO("<b>4. Make a tally chart from these answers.</b> (4 marks)<br>Favourite season: winter, summer, spring, winter, winter, autumn, summer, winter, spring, winter, summer, winter"),
   TB([['Winter','',''],['Summer','',''],['Spring','',''],['Autumn','','']],['Season','Tally','Total']),
   WP("5. Word problems. (8 marks: 2 each)",["A bar graph scale goes up in 5s. A bar stops halfway between 20 and 30, so it shows {{25}}.","A tally chart shows 11 red cars and 9 blue cars. There are {{20}} cars.","Each picture = 2 books. 6 pictures show {{12}} books.","Tea got 17 votes and milk got 25. Milk got {{8}} more."]),
   HOW),
  pg("Word Mat: Tally Charts and Bar Graphs","Keep this mat on the table. Read the words together.","Know tally marks, bar graphs, scales and data words.",
   CN(["clipboard","bar-chart"],"Ask a question → keep a tally → count the totals → draw a bar graph → answer questions.","Data steps"),
   TB([['1',TL(1)],['3',TL(3)],['5',TL(5)],['8',TL(8)],['10',TL(10)],['15',TL(15)],['20',TL(20)]],['Number','Tally']),
   BG("Example: scale in 2s",[['A',4],['B',7],['C',10]],12,2),
   NO("Bar A = 4, bar B = 7 (halfway between 6 and 8), bar C = 10. C has 6 more than A. Total = 21."),
   BK(['data','survey','tally','total','bar graph','scale','most','fewest','how many more','altogether']))]);

 /* ---------- Science: Electricity around us ---------- */
 const S='g2-science',ST='Electricity around us';
 addTopic(S,TP(ST,"",[
  pg("What Is Electricity?","Read the big idea. Then circle true or false.","Know that electricity is a kind of energy that makes many things work.",
   CN(["high-voltage","light-bulb","television"],"<b>Electricity</b> is a kind of energy. It makes lights shine, fans turn, fridges keep food cold and phones work. Electricity cannot be seen, but we can see what it does. It can be very <b>dangerous</b>, so we must be careful.","Electricity"),
   CH("",[["Electricity makes a bulb light up.",0],["We can see electricity in the wires.",1],["A television needs electricity to work.",0],["A book needs electricity.",1],["Electricity can be dangerous.",0]],TF),
   FP("Does it need electricity? Write yes or no.",[["light-bulb","light bulb: {{yes}}"],["kite","kite: {{no}}"],["laptop","laptop: {{yes}}"],["bicycle","bicycle: {{no}}"],["mobile-phone","phone: {{yes}}"],["candle","candle: {{no}}"]],2)),
  pg("Mains or Battery?","Read the big idea. Then sort the things.","Know that electricity comes from the mains or from batteries.",
   CN(["electric-plug","battery"],"Some things use <b>mains electricity</b>. They have a plug that goes into a socket in the wall. The electricity comes along wires from a power station. Other things use <b>batteries</b>. A battery stores a small amount of electricity, so the thing can be carried around.","Two kinds"),
   SO("Write each thing in the right box.",["Mains (plug)","Battery"],["fridge","torch","washing machine","TV remote","oven","toy car","air conditioner","wall clock"],[0,1,0,1,0,1,0,1]),
   CH("Circle.",[["Why does a torch use batteries?",["so we can carry it","so it can cook"],0],["Where does mains electricity come from?",["a power station","the sky"],0],["Which is safer for a small toy?",["a battery","the mains"],0]])),
  pg("What Electricity Does","Read the big idea. Then sort the things by what electricity makes them do.","Know that electricity can make light, heat, sound and movement.",
   CN(["light-bulb","fire","loudspeaker","gear"],"Electricity can make <b>light</b> (a lamp), <b>heat</b> (an iron or a heater), <b>sound</b> (a radio or a doorbell) and <b>movement</b> (a fan or a washing machine). Some things do more than one: a TV makes light and sound.","Light, heat, sound, movement"),
   SO("",["Light","Heat","Sound","Movement"],["lamp","heater","radio","fan","torch","iron","doorbell","mixer"],[0,1,2,3,0,1,2,3]),
   CP("What does it mainly make? Circle.",[["flashlight","torch",0],["radio","radio",2],["television","TV screen",0],["alarm-clock","alarm clock bell",2]],["light","heat","sound","movement"])),
  pg("Parts of a Circuit","Read the big idea. Then label the parts.","Name the parts of a simple circuit: battery, wires and bulb.",
   CN(["battery","link","light-bulb"],"A <b>circuit</b> is a path that electricity flows around. A simple circuit has a <b>battery</b>, <b>wires</b> and a <b>bulb</b>. The electricity flows from the battery, along a wire, through the bulb and back to the battery. The circuit must be a complete loop.","A simple circuit"),
   BK(["battery","wires","bulb","switch","loop"]),
   F("",["The {{battery}} pushes electricity around the circuit.","The {{wires}} carry electricity from one part to the next.","The {{bulb}} lights up when electricity flows through it.","A {{switch}} opens and closes the circuit.","A circuit must be a complete {{loop}}."],1),
   CY("How the bulb lights",[["battery","battery"],["link","wire"],["light-bulb","bulb"],["link","wire"],["battery","back to the battery"]],1)),
  pg("Will the Bulb Light?","Read each circuit. Circle yes if the bulb will light.","Know that a bulb lights only in a complete circuit with a battery.",
   CN(["light-bulb","battery"],"A bulb lights only if there is a <b>battery</b> and the wires make a <b>complete loop</b> with no gaps. If a wire is loose or broken, or the switch is off, the circuit is <b>open</b> and the bulb stays off.","Complete or not?"),
   CH("",[["A battery, a bulb and two wires joined in a full loop.",0],["A bulb and two wires, but no battery.",1],["A full loop, but one wire has come loose.",1],["A full loop with a switch that is on.",0],["A full loop with a switch that is off.",1],["A battery and a bulb with one wire missing.",1]],YN),
   DR("Draw a simple circuit with a battery, two wires and a bulb that lights.",160)),
  pg("Conductors and Insulators","Read the big idea. Then sort the objects.","Know that metals let electricity through and plastic, wood and rubber do not.",
   CN(["nut-and-bolt","spoon","wood"],"A <b>conductor</b> lets electricity flow through it. Most metals are good conductors, like copper, iron and steel. An <b>insulator</b> does not let electricity through. Plastic, rubber, wood, glass and cloth are insulators. Wires are made of metal inside and covered with plastic to keep us safe.","Conductor or insulator?"),
   SO("",["Conductor","Insulator"],["steel spoon","plastic ruler","iron nail","rubber band","copper wire","wooden stick","metal key","cloth"],[0,1,0,1,0,1,0,1]),
   CH("Circle.",[["Why are wires covered in plastic?",["to keep us safe","to make them heavy"],0],["Which would light the bulb if put in the gap?",["a metal key","an eraser"],0]])),
  pg("Staying Safe with Electricity","Read the big idea. Then circle safe or not safe.","Know the rules for staying safe near electricity.",
   CN(["warning","electric-plug","kite"],"Mains electricity is strong enough to hurt or kill. <b>Never</b> put fingers or objects into a socket. Keep water away from plugs and switches. Never touch wires that are broken. Never fly kites or climb near power lines. Ask a grown-up to plug things in.","Be safe"),
   CH("",[["Touching a switch with wet hands",["safe","not safe"],1],["Asking a grown-up to plug in the TV",["safe","not safe"],0],["Flying a kite near electric wires",["safe","not safe"],1],["Pushing a pencil into a socket",["safe","not safe"],1],["Using a battery torch in the dark",["safe","not safe"],0],["Telling a grown-up about a broken wire",["safe","not safe"],0]]),
   WR("Write one safety rule for your home.",[L])),
  pg("Saving Electricity","Read the big idea. Then circle yes or no.","Know simple ways to save electricity and why it matters.",
   CN(["light-bulb","sun","recycling-symbol"],"Making electricity costs money and often burns fuel, which makes the air dirty. When we <b>save electricity</b>, we save money and help the Earth. Switch off lights and fans when you leave a room, use daylight, and close the fridge door quickly.","Save it"),
   CH("Is this a good way to save electricity?",[["Switching off the fan when you leave the room",0],["Keeping the fridge door open",1],["Opening curtains to use daylight",0],["Leaving the TV on when no one is watching",1],["Unplugging the phone charger when it is full",0]],YN),
   BK(["off","daylight","close","money"]),
   F("",["Switch the lights {{off}} when you leave.","Use {{daylight}} in the day.","{{close}} the fridge door quickly.","Saving electricity saves {{money}}."],2)),
  pg("Electricity Sums","Read and solve.","Use maths with electricity facts.",
   WP("",["A torch needs 2 batteries. Ammi has 3 torches. She needs {{6}} batteries.","There are 8 lights in the house. 5 are switched off. {{3}} lights are on.","A toy car needs 4 batteries. A pack has 12 batteries. It is enough for {{3}} toy cars.","Bilal switched off 2 fans and 4 lights. He switched off {{6}} things.","A bulb is on for 5 hours a day. In 2 days it is on for {{10}} hours."]),
   CH("Circle the answer.",[["Each room has 2 lights. How many lights in 4 rooms?",["8","6"],0],["10 batteries, 4 used. How many left?",["6","14"],0]])),
  pg("My Electricity Hunt","Look around your home with a grown-up. Fill in the table. Then draw.","Find things at home that use electricity and say what they do.",
   TB([['','',''],['','',''],['','',''],['','','']],['Thing I found','Mains or battery?','Light, heat, sound or movement?']),
   WR("",["The thing I use most is ______________________.","One way my family can save electricity is ______________________."]),
   DR("Draw a safety poster: Keep water away from electricity!",170))],
  "Electricity around us: children learn that electricity is energy that makes things work, sort mains and battery things, see that electricity makes light, heat, sound and movement, name the parts of a simple circuit, learn which materials are conductors and insulators, and learn the safety rules and ways to save electricity.",
  ["Walk round the house and name things that use electricity.","Look at a torch: show where the batteries go.","Talk about the safety rules: no wet hands, no fingers in sockets, no kites near wires."],
  ["Switch off lights in empty rooms together and keep a tally for a week.","Test with a torch: open the battery cover and see how the batteries line up."],
  "Never let children test mains sockets or wires. Circuits at this age use only small batteries, with a grown-up watching.",
  ["The Dark Room","One evening the lights went out in Hira's house. 'Load shedding!' said Abbu. Hira found the battery torch, but it would not work. Bilal opened it: one battery was the wrong way round. He turned it and the torch shone brightly. Then Hira switched off all the fans, so they would not all start at once when the electricity came back. Ask: Why did the torch not work at first?"]));
 addPages(S,ST,[
  pg("Electricity Warm-up ★","Start here if this topic is new. Look at things in your home with a grown-up.","Know things that use electricity and one safety rule.",
   CN(["light-bulb","electric-plug","battery"],"Electricity makes things work. Some things use a <b>plug</b>, some use a <b>battery</b>.","Look and say"),
   FP("A. Plug or battery? Write.",[["television","TV: {{plug}}"],["flashlight","torch: {{battery}}"],["desktop-computer","computer: {{plug}}"],["alarm-clock","small clock: {{battery}}"]],2),
   CH("B. Does it need electricity? Circle yes or no.",[["a fan",0],["a ball",1],["a fridge",0],["a book",1]],YN),
   CH("C. Safe or not safe? Circle.",[["Wet hands on a switch",["safe","not safe"],1],["Asking a grown-up for help",["safe","not safe"],0]])),
  pg("Electricity Challenge ★★★","Read each question carefully and explain your thinking.","Reason about circuits, materials and safety.",
   CH("A. True or false? Circle.",[["A circuit with a gap will not light the bulb.",0],["Plastic is a good conductor.",1],["A switch opens and closes a circuit.",0],["Batteries are as strong as mains electricity.",1]],TF),
   F("B. Spot the mistake. Write the right word.",["Ali says a wooden spoon will light the bulb in a circuit. It needs a {{metal}} spoon.","Sara says wires are covered in metal to keep us safe. They are covered in {{plastic}}."],1),
   WR("C. Bilal made a circuit with a battery, a bulb and two wires, but the bulb did not light. Write two things that could be wrong.",["1. "+L,"2. "+L]),
   WP("D. Think and solve.",["A house uses 3 lights for 4 hours each evening. That is {{12}} light hours. If one light is switched off, it is {{8}} light hours."])),
  pg("Topic Test: Electricity (1)","Answer every question. Ask a grown-up to mark the test out of 24.","Check what electricity does, mains and battery, and circuits.",
   SC(24,12,19),
   SO("1. Sort. (4 marks)",["Mains","Battery"],["fridge","torch","oven","TV remote"],[0,1,0,1]),
   SO("2. What does electricity make it do? (4 marks)",["Light","Heat","Sound","Movement"],["lamp","heater","doorbell","fan"],[0,1,2,3]),
   BK(["battery","wires","bulb","loop"]),
   F("3. Fill in. (4 marks)",["The {{battery}} pushes the electricity.","The {{wires}} carry the electricity.","The {{bulb}} lights up.","A circuit must be a complete {{loop}}."],1)),
  pg("Topic Test: Electricity (2)","Answer every question. Add up your marks from both pages.","Check conductors, insulators, safety and saving electricity.",
   SO("4. Conductor or insulator? (4 marks)",["Conductor","Insulator"],["iron nail","rubber","copper wire","wood"],[0,1,0,1]),
   CH("5. Safe or not safe? (4 marks)",[["Flying a kite near power lines",["safe","not safe"],1],["Keeping drinks away from the computer",["safe","not safe"],0],["Touching a broken wire",["safe","not safe"],1],["Telling a grown-up about a sparking plug",["safe","not safe"],0]]),
   WR("6. Write two ways to save electricity. (4 marks)",["1. "+L,"2. "+L]),
   HOW),
  pg("Word Mat: Electricity","Keep this mat on the table. Read the words together.","Know the key words and facts about electricity.",
   CN(["high-voltage","electric-plug","battery"],"<b>Electricity</b> is energy. <b>Mains</b> electricity comes from a power station through wires to a socket. A <b>battery</b> stores a little electricity.","Where it comes from"),
   CY("A simple circuit",[["battery","battery"],["link","wire"],["light-bulb","bulb"],["link","wire"]],1),
   CN(["nut-and-bolt","wood"],"<b>Conductors</b> let electricity through: metals like copper and iron. <b>Insulators</b> do not: plastic, rubber, wood, glass, cloth.","Materials"),
   CN(["warning","prohibited"],"No fingers or objects in sockets · no wet hands · no kites near power lines · tell a grown-up about broken wires","Safety rules"),
   BK(['electricity','mains','battery','circuit','bulb','switch','conductor','insulator','socket','energy']))]);

 /* ---------- Urdu: اسم (nouns) ---------- */
 const U='g2-urdu',UT='اسم';
 const USC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const UHOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔']);
 const UL='______________________________________';
 addTopic(U,TP(UT,"Nouns",[
  pg("اسم کیا ہے؟|What is a noun?","بڑا خیال پڑھیں۔ پھر ہر جملے میں اسم پر دائرہ لگائیں۔","Know that a noun is the name of a person, place, animal or thing.",
   CN(["boy","school","cat","pencil"],"کسی شخص، جگہ، جانور یا چیز کے نام کو <b>اسم</b> کہتے ہیں۔ جیسے: علی، سکول، بلی، پنسل۔","اسم"),
   CH("",[["علی کھیلتا ہے۔",["علی","کھیلتا"],0],["بلی دودھ پیتی ہے۔",["پیتی","بلی"],1],["سارہ سکول جاتی ہے۔",["جاتی","سکول"],1],["پنسل میز پر ہے۔",["پنسل","ہے"],0],["گھوڑا تیز دوڑتا ہے۔",["تیز","گھوڑا"],1],["امی کھانا پکاتی ہیں۔",["امی","پکاتی"],0]])),
  pg("تصویر اور اسم|Picture nouns","تصویر دیکھیں اور خانے سے اس کا نام لکھیں۔","Write the noun for each picture.",
   BK(["سیب","کرسی","ہاتھی","کتاب","درخت","گھر","پتنگ","مچھلی"]),
   FP("",[["red-apple","یہ {{سیب}} ہے۔"],["chair","یہ {{کرسی}} ہے۔"],["elephant","یہ {{ہاتھی}} ہے۔"],["open-book","یہ {{کتاب}} ہے۔"],["deciduous-tree","یہ {{درخت}} ہے۔"],["house","یہ {{گھر}} ہے۔"],["kite","یہ {{پتنگ}} ہے۔"],["fish","یہ {{مچھلی}} ہے۔"]],2)),
  pg("شخص، جگہ، جانور، چیز|Person, place, animal, thing","بڑا خیال پڑھیں۔ پھر ہر اسم کو صحیح خانے میں لکھیں۔","Sort nouns into people, places, animals and things.",
   CN(["teacher","mosque","lion","scissors"],"اسم چار طرح کے نام ہو سکتے ہیں: <b>شخص</b> (استاد، ڈاکٹر)، <b>جگہ</b> (بازار، مسجد)، <b>جانور</b> (شیر، طوطا) اور <b>چیز</b> (قینچی، گھڑی)۔","چار طرح کے نام"),
   SO("",["شخص","جگہ","جانور","چیز"],["ڈاکٹر","بازار","طوطا","گھڑی","کسان","باغ","بکری","قلم"],[0,1,2,3,0,1,2,3]),
   CH("کون سا اسم جگہ کا نام ہے؟ دائرہ لگائیں۔",[["",["ہسپتال","گائے","بستہ"],0],["",["چمچ","پارک","چڑیا"],1]])),
  pg("جانور اور ان کے گھر|Animals and their homes","جانور کو اس کے گھر سے ملائیں۔","Match animal nouns to the nouns for their homes.",
   MA("خانے میں حرف لکھیں۔",["شیر","گھوڑا","چڑیا","مچھلی","گائے"],["کچھار","اصطبل","گھونسلا","پانی","باڑا"]),
   FP("تصویر دیکھیں اور جانور کا نام لکھیں۔",[["lion","{{شیر}}"],["horse","{{گھوڑا}}"],["bird","{{چڑیا}}"],["cow","{{گائے}}"]],2),
   F("خالی جگہ پُر کریں۔",["چڑیا {{گھونسلے}} میں رہتی ہے۔","مچھلی {{پانی}} میں رہتی ہے۔"],1,1)),
  pg("خاص نام اور عام نام|Special and common names","بڑا خیال پڑھیں۔ پھر لفظوں کو صحیح خانے میں لکھیں۔","Tell special names (proper nouns) from common names.",
   CN(["cityscape","boy"],"<b>شہر</b> ہر شہر کے لیے بولا جاتا ہے، یہ <b>عام نام</b> ہے۔ <b>لاہور</b> ایک خاص شہر کا نام ہے، یہ <b>خاص نام</b> ہے۔ اسی طرح <b>لڑکا</b> عام نام ہے اور <b>علی</b> خاص نام ہے۔","خاص اور عام"),
   SO("",["خاص نام","عام نام"],["کراچی","شہر","حمزہ","لڑکا","راوی","دریا","پاکستان","ملک"],[0,1,0,1,0,1,0,1]),
   MA("خاص نام کو اس کے عام نام سے ملائیں۔",["کراچی","راوی","زینب","پاکستان"],["شہر","دریا","لڑکی","ملک"])),
  pg("اسم یا فعل؟|Noun or verb?","لفظوں کو صحیح خانے میں لکھیں۔ پھر جملے میں اسم اور فعل لکھیں۔","Tell nouns and verbs apart.",
   NO("اسم کسی کا <b>نام</b> ہے: گیند۔ فعل کسی <b>کام</b> کو بتاتا ہے: پھینکنا۔"),
   SO("",["اسم","فعل"],["پانی","پینا","کتاب","پڑھنا","پتنگ","اڑانا","روٹی","کھانا پکانا"],[0,1,0,1,0,1,0,1]),
   F("ہر جملے کا اسم اور فعل لکھیں۔",["بچہ ہنستا ہے۔ اسم: {{بچہ}} فعل: {{ہنستا}}","مرغا بانگ دیتا ہے۔ اسم: {{مرغا}} فعل: {{بانگ دیتا}}","چڑیا اڑتی ہے۔ اسم: {{چڑیا}} فعل: {{اڑتی}}"],1,1)),
  pg("جملے میں اسم|Nouns in sentences","خانے سے صحیح اسم چن کر جملہ پورا کریں۔","Complete sentences with the right noun.",
   BK(["بستہ","ڈاکٹر","بارش","دودھ","چھتری","بازار","استاد","کھیت"]),
   F("",["میرا {{بستہ}} نیا ہے۔","{{ڈاکٹر}} بیماروں کا علاج کرتا ہے۔","{{بارش}} میں ہم {{چھتری}} لے کر جاتے ہیں۔","گائے ہمیں {{دودھ}} دیتی ہے۔","امی سبزی لینے {{بازار}} گئیں۔","{{استاد}} ہمیں پڑھاتے ہیں۔","کسان {{کھیت}} میں کام کرتا ہے۔"],1,1)),
  pg("گنتی کے سوال|Number stories","پڑھیں اور جواب لکھیں۔ پھر ہر سوال کا ایک اسم لکھیں۔","Read Urdu number stories and find the nouns.",
   WP("",["باغ میں ۵ آم کے درخت اور ۳ امرود کے درخت ہیں۔ کل {{۸}} درخت ہیں۔","حنا کے پاس ۱۰ پنسلیں تھیں۔ اس نے ۴ پنسلیں بھائی کو دیں۔ اب اس کے پاس {{۶}} پنسلیں ہیں۔","ایک ڈبے میں ۶ انڈے ہیں۔ دو ڈبوں میں {{۱۲}} انڈے ہوں گے۔","تالاب میں ۹ بطخیں تھیں۔ ۲ اور آ گئیں۔ اب {{۱۱}} بطخیں ہیں۔","کلاس میں ۱۲ لڑکے اور ۱۰ لڑکیاں ہیں۔ کل {{۲۲}} بچے ہیں۔"]),
   WR("ان سوالوں سے تین اسم لکھیں۔",["۱۔ __________ &nbsp; ۲۔ __________ &nbsp; ۳۔ __________"])),
  pg("کہانی میں اسم|Nouns in a story","کہانی پڑھیں۔ پھر سوالوں کے جواب دیں۔","Find nouns in a short story.",
   PA("<b>بازار کی سیر</b><br>اتوار کو عمر اپنے ابو کے ساتھ بازار گیا۔ بازار میں بہت رونق تھی۔ ایک دکان پر رنگ برنگے کھلونے تھے۔ دوسری دکان پر آم، کیلے اور سیب رکھے تھے۔ ابو نے سبزی والے سے آلو اور ٹماٹر خریدے۔ عمر نے اپنی بہن کے لیے ایک غبارہ لیا۔ گھر آ کر امی نے مزے دار کھانا پکایا۔"),
   F("",["عمر اپنے {{ابو}} کے ساتھ بازار گیا۔","ایک دکان پر رنگ برنگے {{کھلونے}} تھے۔","ابو نے آلو اور {{ٹماٹر}} خریدے۔","عمر نے بہن کے لیے ایک {{غبارہ}} لیا۔"],1,1),
   SO("کہانی کے ان اسموں کو خانوں میں لکھیں۔",["شخص","جگہ","چیز"],["عمر","بازار","غبارہ","امی","دکان","آلو"],[0,1,2,0,1,2])),
  pg("میرے جملے|My sentences","ہر اسم سے ایک جملہ بنائیں۔ پھر تصویر بنائیں۔","Write sentences using nouns.",
   WR("",["سکول: ______________________________۔","کتاب: ______________________________۔","بلی: ______________________________۔","پاکستان: ______________________________۔","امی: ______________________________۔"]),
   WR("اپنے کمرے کی چار چیزوں کے نام لکھیں۔",["۱۔ __________ &nbsp; ۲۔ __________ &nbsp; ۳۔ __________ &nbsp; ۴۔ __________"]),
   DR("اپنی پسندیدہ جگہ کی تصویر بنائیں اور اس کا نام لکھیں۔",90))],
  "Nouns (اسم) in Urdu: the names of people, places, animals and things, like علی، سکول، بلی، پنسل. Children find nouns in sentences, sort them, tell special names (لاہور، علی) from common names (شہر، لڑکا), and tell nouns from verbs.",
  ["Point to things at home and ask: اس کا نام کیا ہے؟","Read a short Urdu story and underline the nouns.","Play: I say شہر, you say a city name like کراچی."],
  ["Make four boxes: شخص، جگہ، جانور، چیز. Write family words in each.","Go on a noun walk outside and say the Urdu name of everything you see."],
  "Some words can be a noun or a verb, like کھانا (food, to eat). Read the whole sentence to decide.",
  ["نام کا کھیل","بارش کی وجہ سے زینب اور حمزہ گھر میں تھے۔ دادی نے کہا: آؤ نام کا کھیل کھیلیں۔ میں ایک حرف بولوں گی، تم اس سے ایک شخص، ایک جگہ، ایک جانور اور ایک چیز کا نام بتاؤ۔ دادی نے کہا: ب۔ حمزہ بولا: بھائی، بازار، بکری، بستہ! سب نے تالیاں بجائیں۔ سوال: حمزہ نے کون سی جگہ کا نام لیا؟"]));
 addPages(U,UT,[
  pg("آسان مشق ★: اسم|Nouns Warm-up ★","یہاں سے شروع کریں اگر اسم نیا ہے۔ بڑوں کے ساتھ تصویروں کے نام بولیں۔","Name pictures and find nouns with help.",
   CN(["girl","house","dog","soccer-ball"],"لڑکی · گھر · کتا · گیند: یہ سب <b>نام</b> ہیں، یعنی <b>اسم</b>۔","دیکھیں اور بولیں"),
   BK(["کتا","گھر","گیند","لڑکی"]),
   FP("الف۔ تصویر کا نام لکھیں۔",[["dog","{{کتا}}"],["house","{{گھر}}"],["soccer-ball","{{گیند}}"],["girl","{{لڑکی}}"]],2),
   CH("ب۔ اسم پر دائرہ لگائیں۔",[["",["بلی","ہنسنا"],0],["",["کھیلنا","پھول"],1],["",["قلم","سونا"],0]])),
  pg("مشکل مشق ★★★: اسم|Nouns Challenge ★★★","غور سے پڑھیں اور سوچ کر جواب دیں۔","Reason about nouns, special names and spot mistakes.",
   CH("الف۔ صحیح یا غلط؟ دائرہ لگائیں۔",[["لاہور خاص نام ہے۔",["صحیح","غلط"],0],["دوڑنا ایک اسم ہے۔",["صحیح","غلط"],1],["دریا عام نام ہے۔",["صحیح","غلط"],0],["طوطا ایک جانور کا نام ہے۔",["صحیح","غلط"],0]]),
   CH("ب۔ غلطی پکڑیں۔ کون سا لفظ باقیوں جیسا نہیں؟",[["",["شیر","بکری","مسجد","طوطا"],2],["",["کراچی","پشاور","کوئٹہ","شہر"],3]]),
   F("ج۔ ہر عام نام کے لیے ایک خاص نام لکھیں۔",["شہر: {{لاہور}}","دریا: {{راوی}}","ملک: {{پاکستان}}"],1,1)),
  pg("جانچ: اسم (۱)|Topic Test: Nouns (1)","بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔","Check finding nouns and naming pictures.",
   USC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   CH("۱۔ اسم پر دائرہ لگائیں۔ (۴ نمبر)",[["کتا بھونکتا ہے۔",["کتا","بھونکتا"],0],["سارہ لکھتی ہے۔",["لکھتی","سارہ"],1],["گاڑی چلتی ہے۔",["گاڑی","چلتی"],0],["پھول کھلتا ہے۔",["کھلتا","پھول"],1]]),
   BK(["سیب","ہاتھی","کرسی","پتنگ"]),
   FP("۲۔ تصویر کا نام لکھیں۔ (۴ نمبر)",[["red-apple","{{سیب}}"],["elephant","{{ہاتھی}}"],["chair","{{کرسی}}"],["kite","{{پتنگ}}"]],2)),
  pg("جانچ: اسم (۲)|Topic Test: Nouns (2)","دونوں صفحوں کے نمبر جمع کریں۔","Check special and common names, nouns and verbs, and sentences.",
   SO("۳۔ خاص نام یا عام نام؟ (۴ نمبر)",["خاص نام","عام نام"],["اسلام آباد","شہر","احمد","لڑکا"],[0,1,0,1]),
   SO("۴۔ اسم یا فعل؟ (۴ نمبر)",["اسم","فعل"],["روٹی","سونا","بستہ","لکھنا"],[0,1,0,1]),
   UHOW),
  pg("الفاظ کی تختی: اسم|Word Mat: Nouns","یہ تختی سامنے رکھیں۔ جملے لکھتے وقت یہاں سے اسم چنیں۔","Know what a noun is and words for people, places, animals and things.",
   CN(["boy","school","cat","pencil"],"کسی شخص، جگہ، جانور یا چیز کے نام کو <b>اسم</b> کہتے ہیں۔","اسم"),
   NO('<table style="border-collapse:collapse;margin:0 auto;font-size:18px" dir="rtl"><tr>'+['شخص','جگہ','جانور','چیز'].map(h=>`<th style="border:1px solid #9aa;padding:4px 12px;background:#FFF3D1">${h}</th>`).join('')+'</tr>'+[['امی','سکول','بلی','کتاب'],['استاد','بازار','گھوڑا','قلم'],['ڈاکٹر','مسجد','طوطا','کرسی'],['کسان','باغ','شیر','گھڑی']].map(r=>'<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:4px 12px;text-align:center">${c}</td>`).join('')+'</tr>').join('')+'</table>'),
   NO("<b>خاص نام</b>: لاہور، راوی، علی &nbsp; · &nbsp; <b>عام نام</b>: شہر، دریا، لڑکا"),
   NO("<b>اسم</b> نام ہے: گیند &nbsp; · &nbsp; <b>فعل</b> کام ہے: پھینکنا"),
   BK(["اسم","شخص","جگہ","جانور","چیز","خاص نام","عام نام"]))]);
});

/* Grade 2 Week 18: top-ups after the fill check (pages to 0.75 or more) */
WEEKLY.push(()=>{
 const mo=(sid,title,...b)=>{const p=PAGES[sid].findLast(x=>x.title===title);if(p)p.blocks=p.blocks.concat(b);else console.warn('weekly: no page',sid,title)};
 const E='g2-english',M='g2-maths',S='g2-science',U='g2-urdu',L='______________________________________________';
 const TL=n=>{let s='';for(let i=0;i<Math.floor(n/5);i++)s+='<span style="display:inline-block;font-weight:800;letter-spacing:2px;padding:0 3px;margin-right:6px;background:linear-gradient(to top right,transparent 45%,#123B28 45%,#123B28 57%,transparent 57%)">||||</span>';if(n%5)s+='<b style="letter-spacing:2px">'+'|'.repeat(n%5)+'</b>';return s};
 mo(E,'What Is a Conjunction?',CH('Is it a conjunction? Circle yes or no.',[['because',0],['garden',1],['but',0]],YN));
 mo(E,'And, But, Or',CH('Circle the best word.',[['Is the cat black ... white?',['or','so'],0],['I like rice ... I like roti too.',['and','but'],0],['He was ill, ... he went to school.',['but','or'],0],['Shall we draw ... read?',['or','because'],0]]));
 mo(E,'Join Two Sentences',WR('Join with so.',['The tea was hot. I waited. → '+L,'It was dark. Ammi switched on the lamp. → '+L]));
 mo(E,'Match the Halves',BK(['and','but','so','because']),F('Finish each sentence with a word from the box.',['The baby laughed {{because}} the puppy licked her.','We were late, {{so}} we ran.','Zain has a red kite {{and}} a blue kite.','The test was hard, {{but}} Sara did well.'],1));
 mo(E,'Picture Sentences',CN(['link'],'Before you choose, ask: Am I adding more (<b>and</b>)? Showing something different (<b>but</b>)? Giving a choice (<b>or</b>)? Giving a reason (<b>because</b>)? Saying what happened next (<b>so</b>)?','Choosing a conjunction'),
  F('Write a conjunction.',['The giraffe is tall {{and}} its neck is long.','I can swim, {{but}} I cannot dive.','Close the window {{because}} it is cold.','The bell rang, {{so}} we lined up.','Is it Monday {{or}} Tuesday?','We had a picnic {{when}} the sun came out.'],1));
 mo(E,'Choose the Best Conjunction',WR('Write a sentence with each conjunction.',['because: '+L,'or: '+L,'after: '+L,'if: '+L]),
  CH('True or false? Circle.',[['after tells us about time.',0],['or tells us why.',1],['if tells us what must happen first.',0]],TF));
 mo(E,'Conjunctions in a Story',WR('Write one more sentence for the story. Use so.',[L]));
 mo(E,'Write Your Own',CH('Circle the sentence that makes sense.',[['',['I was hungry, so I ate a mango.','I was hungry, so I went to sleep in a tree.'],0],['',['The road was wet because it rained.','The road was wet because it was sunny.'],0],['',['Do you want tea or milk?','Do you want tea but milk?'],0]]));
 mo(E,'Topic Test: Conjunctions (2)',NO('<b>Joining words</b>: and · but · or · so · because · when · if · before · after'));
 mo(E,'Word Mat: Conjunctions',NO('<b>Sentence starters</b>: <b>When</b> I get home, ... &nbsp; <b>If</b> it rains, ... &nbsp; <b>Before</b> I sleep, ... &nbsp; <b>After</b> school, ... &nbsp; <b>Because</b> it was cold, ...'),
  CN(['puzzle-piece','puzzle-piece'],'Two short sentences + one joining word = one longer sentence.','Remember'));

 mo(M,'Tally Marks to 30',NO('<table style="border-collapse:collapse;margin:0 auto;font-size:16px"><tr><th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">Fruit at the stall</th><th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">Tally</th></tr>'+[['Oranges',TL(22)],['Bananas',TL(16)],['Guavas',TL(9)]].map(r=>`<tr><td style="border:1px solid #9aa;padding:3px 10px">${r[0]}</td><td style="border:1px solid #9aa;padding:3px 10px">${r[1]}</td></tr>`).join('')+'</table>'),
  F('C. Use the tally chart.',['There are {{22}} oranges.','There are {{16}} bananas.','There are {{13}} more oranges than guavas.','There are {{47}} fruits altogether.'],2));
 mo(M,'Make a Tally Chart',CH('True or false? Circle.',[['More children came by car than walked.',1],['Bus and van together make 11.',0]],TF),
  WR('Write a question you could ask your class.',[L]));
 mo(M,'Reading a Bar Graph',CH('True or false? Circle.',[['Yellow got 5 votes.',0],['Pink got more votes than red.',1],['Blue and green together got 11 votes.',0]],TF));
 mo(M,'Bar Graphs in 2s',CH('Circle.',[['Which day sold 2 fewer kites than Friday?',['Monday','Tuesday'],0],['How many more kites on Thursday than Monday?',['6','8'],0]]));
 mo(M,'Bar Graphs in 5s',WP('',['Grade 3 wants to borrow 10 more books next week. Then it will borrow {{30}} books.']));
 mo(M,'Draw a Bar Graph',CH('True or false? Circle.',[['The football bar should stop at 6.',0],['Badminton got fewer votes than hockey.',1],['Cricket and hockey together got 14 votes.',0]],TF));

 mo(S,'Will the Bulb Light?',F('Fill in.',['A bulb needs a {{battery}} and a complete loop.','If there is a gap, the circuit is {{open}}.'],1));
 mo(S,'Staying Safe with Electricity',BK(['socket','water','power lines']),
  F('Use the words in the box.',['Never put fingers into a {{socket}}.','Keep {{water}} away from plugs and switches.','Fly kites far away from {{power lines}}.'],1));
 mo(S,'Electricity Sums',CN(['battery','light-bulb'],'Find the numbers, decide whether to add, take away, multiply or share, then write the answer with its unit.','Solving'),
  F('Fill in.',['2 torches × 2 batteries = {{4}} batteries','6 lights on, 2 switched off = {{4}} lights on','3 fans + 3 lights = {{6}} things'],1));
 mo(S,'My Electricity Hunt',CH('Circle yes or no.',[['Did you find something that makes light?',0],['Did you find something that uses a battery?',0],['Is it safe to touch a plug with wet hands?',1],['Can you switch something off to save electricity?',0]],YN),
  CY('Before I use something electric',[['raised-hand','Dry hands'],['electric-plug','Grown-up plugs in'],['light-bulb','Use it'],['check-mark-button','Switch off after']]));
 mo(S,'Topic Test: Electricity (2)',NO('<b>Remember</b>: circuit · battery · bulb · wires · conductor · insulator · switch off · stay safe'));

 mo(U,'اسم کیا ہے؟',CH('کیا یہ اسم ہے؟ دائرہ لگائیں۔',[['کتاب',['ہاں','نہیں'],0],['دوڑنا',['ہاں','نہیں'],1]]));
 mo(U,'تصویر اور اسم',CH('صحیح نام پر دائرہ لگائیں۔',[['جو ہمیں دودھ دیتی ہے',['گائے','کرسی'],0],['جس پر ہم بیٹھتے ہیں',['کرسی','مچھلی'],0],['جو پانی میں تیرتی ہے',['مچھلی','پتنگ'],0],['جو ہوا میں اڑتی ہے',['پتنگ','سیب'],0]]));
 mo(U,'شخص، جگہ، جانور، چیز',F('ہر خانے کے لیے ایک اور نام لکھیں۔',['شخص: {{درزی}}','جانور: {{اونٹ}}'],2,1));
 mo(U,'جملے میں اسم',CH('اسم پر دائرہ لگائیں۔',[['استاد ہمیں پڑھاتے ہیں۔',['استاد','پڑھاتے'],0],['کسان کھیت میں ہے۔',['ہے','کھیت'],1],['بارش ہو رہی ہے۔',['بارش','رہی'],0]]));
 mo(U,'گنتی کے سوال',CH('ان میں سے جانور کا نام کون سا ہے؟',[['',['بطخ','انڈا','ڈبا'],0],['',['پنسل','درخت','گائے'],2],['',['لڑکا','طوطا','کلاس'],1]]));
 mo(U,'میرے جملے',CH('دائرہ لگائیں۔',[['پاکستان کیا ہے؟',['خاص نام','عام نام'],0],['کتاب کیا ہے؟',['خاص نام','عام نام'],1]]));
});

/* ===================== Grade 2, Week 18 (topic 16): History, Geography, Social Studies, ICT ===================== */
WEEKLY.push(({addTopic,addPages})=>{
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const L='______________________________________________';

 /* ---------- History: The story of writing ---------- */
 const H='g2-history',HT='The story of writing';
 addTopic(H,TP(HT,"",[
  pg("Before Writing","Read the big idea. Then circle true or false.","Know that long ago people told stories aloud and drew pictures on rocks.",
   CN(["speaking-head","rock","artist-palette"],"Long, long ago there was <b>no writing</b>. People told stories <b>aloud</b> and remembered them. They also painted and carved <b>pictures</b> on cave walls and rocks. In the north of Pakistan, near <b>Chilas</b>, there are thousands of very old rock carvings of animals and people.","Long ago"),
   CH("",[["Long ago, people told stories aloud.",0],["People have always had books.",1],["Old rock carvings can be seen near Chilas.",0],["Cave pictures were drawn with pens on paper.",1]],TF),
   BK(["aloud","carved","rocks","remember"]),
   F("Use the words in the box.",["People told stories {{aloud}}.","They had to {{remember}} every story.","Pictures were {{carved}} on {{rocks}}."],1),
   WR("Why do you think people drew animals on rocks?",[L])),
  pg("Seals of the Indus Valley","Read the big idea. Then answer.","Know that Indus Valley people made seals with signs that nobody can read yet.",
   CN(["rock","cow","elephant"],"About 4500 years ago, the people of the <b>Indus Valley</b> (Harappa and Mohenjo-daro) made small square <b>seals</b> from soft stone. A seal had an animal on it, such as a bull, an elephant or a tiger, and a row of <b>signs</b>. The signs are a kind of writing, but <b>nobody can read them yet</b>.","Indus seals"),
   CH("Circle the right answer.",[["Indus seals were made of",["soft stone","plastic"],0],["A seal showed an animal and",["a row of signs","a photo"],0],["Can we read the Indus signs today?",["not yet","yes, easily"],0],["Harappa and Mohenjo-daro are in",["Pakistan","Egypt"],0]]),
   FP("Which animal is on the seal? Write it.",[["cow","a {{bull}}"],["elephant","an {{elephant}}"],["tiger","a {{tiger}}"]],3),
   DR("Design your own seal. Draw an animal and three signs.",120)),
  pg("Picture Writing in Egypt","Read the big idea. Then fill in.","Know that Egyptians wrote with picture signs called hieroglyphs.",
   CN(["scroll","eye","bird"],"In Ancient <b>Egypt</b>, people wrote with little pictures called <b>hieroglyphs</b>. Some pictures stood for things and some stood for sounds. A <b>scribe</b> was a person whose job was writing. Scribes wrote on <b>papyrus</b>, a paper made from a river plant.","Hieroglyphs"),
   BK(["hieroglyphs","scribe","papyrus","Nile"]),
   F("Use the words in the box.",["Egyptian picture writing is called {{hieroglyphs}}.","A {{scribe}} wrote for a living.","Egyptians wrote on {{papyrus}}.","The papyrus plant grew by the River {{Nile}}."],1),
   CH("True or false? Circle.",[["Hieroglyphs were made of little pictures.",0],["Scribes wrote on computers.",1],["Papyrus was made from a plant.",0]],TF)),
  pg("Writing on Clay","Read the big idea. Then circle.","Know that the people of Mesopotamia pressed wedge marks into clay.",
   CN(["brick","pencil","classical-building"],"About <b>5000 years ago</b>, in <b>Mesopotamia</b> (where Iraq is today), people pressed a pointed reed into wet <b>clay</b>. The marks looked like little wedges. This writing is called <b>cuneiform</b>. Dry clay tablets lasted for thousands of years. People used them to count grain and animals.","Clay tablets"),
   CH("Circle the right answer.",[["Cuneiform was pressed into",["wet clay","glass"],0],["The marks were made with",["a reed","a crayon"],0],["Mesopotamia is where",["Iraq is today","China is today"],0]]),
   BK(["clay","reed","dry"]),
   CY("How to make a clay tablet",[["brick","Shape wet {{clay}}"],["pencil","Press with a {{reed}}"],["sun","Let it {{dry}}"]]),
   WR("Why did clay writing last so long?",["______________________________________________"])),
  pg("Letters for Sounds","Read the big idea. Then sort.","Know that an alphabet uses letters for sounds, and that scripts go left to right or right to left.",
   CN(["abc","input-latin-letters","open-book"],"Later, people made an <b>alphabet</b>. In an alphabet, each <b>letter</b> stands for a <b>sound</b>, so we need far fewer signs than picture writing. English has <b>26 letters</b> and is written from <b>left to right</b>. Urdu is written from <b>right to left</b>, and many of its letters join together.","The alphabet"),
   SO("Write each word under the right script.",["English letters","Urdu letters"],["cat","کتاب","sun","قلم","book","پانی"],[0,1,0,1,0,1]),
   CH("Circle.",[["English is written from",["left to right","right to left"],0],["Urdu is written from",["right to left","left to right"],0],["How many letters are in the English alphabet?",["26","100"],0]]),
   F("Fill in.",["In an alphabet, each letter stands for a {{sound}}.","The first letter of the English alphabet is {{a}}."],1)),
  pg("The Gift of Paper","Read the big idea. Then answer.","Know that paper was invented in China and what people wrote on before paper.",
   CN(["page-facing-up","deciduous-tree","scroll"],"<b>Paper</b> was first made in <b>China</b>, about <b>2000 years ago</b>. It was made from tree bark, plants and old cloth, mashed with water, spread thin and dried. Before paper, people wrote on clay, papyrus, palm leaves and animal skins. Paper was light, cheap and easy to carry.","Paper"),
   MA("Match each place to what people wrote on.",["Mesopotamia","Egypt","China","South Asia"],["clay tablets","papyrus","paper","palm leaves"]),
   CH("True or false? Circle.",[["Paper was first made in China.",0],["Paper is heavier than clay tablets.",1],["Old cloth was used to make paper.",0],["Paper was invented last week.",1]],TF),
   CY("Making paper long ago",[["deciduous-tree","Collect {{bark}}"],["potable-water","Mash with {{water}}"],["straight-ruler","Spread it {{thin}}"],["sun","Let it {{dry}}"]])),
  pg("Books by Hand, Books by Press","Read the big idea. Then fill in.","Know that books were copied by hand until the printing press made it quick.",
   CN(["fountain-pen","books","printer"],"Long ago, every book was <b>copied by hand</b>. One book could take months. Beautiful handwriting is called <b>calligraphy</b>. In China, people printed pages with carved wooden blocks. About <b>1450</b>, <b>Johannes Gutenberg</b> in Germany made a <b>printing press</b> with metal letters that could be moved around. Now many copies of a book could be made quickly.","Printing"),
   BK(["calligraphy","printing press","hand","quickly"]),
   F("Use the words in the box.",["Long ago, books were copied by {{hand}}.","Beautiful handwriting is called {{calligraphy}}.","Gutenberg made a {{printing press}}.","The press made books {{quickly}}."],1),
   CH("Circle yes or no.",[["Did copying a book by hand take a long time?",0],["Did Gutenberg live in Pakistan?",1],["Did printing help more people get books?",0]],YN)),
  pg("Writing Today","Read the big idea. Then sort.","Compare ways of writing long ago and today.",
   CN(["pencil","keyboard","mobile-phone"],"Today we write with <b>pencils</b> and <b>pens</b>, and we type on <b>computers</b>, tablets and <b>phones</b>. We can send a message across the world in a second. But we still use the same alphabets that people made long ago.","Writing now"),
   SO("Long ago or today? Write each one in the right box.",["Long ago","Today"],["clay tablet","email","papyrus","mobile phone message","hand-copied book","laptop"],[0,1,0,1,0,1]),
   CH("Which is quicker? Circle.",[["",["sending an email","carrying a clay tablet"],0],["",["printing a book","copying it by hand"],0]]),
   WR("Write one way you write each day.",[L])),
  pg("Timeline of Writing","Put the events in order. Write 1 to 6.","Order the main steps in the story of writing.",
   NO("<b>Clue:</b> the oldest event comes first. Pictures on rocks came before any writing. Computers came last."),
   F("Write 1, 2, 3, 4, 5 or 6 in each box.",["{{4}} Paper is made in China.","{{1}} Pictures are carved on rocks.","{{6}} People type on computers.","{{2}} Wedge marks are pressed into clay.","{{5}} Gutenberg makes a printing press.","{{3}} The alphabet uses letters for sounds."],1),
   CH("Which came first? Circle.",[["",["clay tablets","printing press"],0],["",["paper","computers"],0],["",["rock pictures","alphabet"],0]]),
   CY("The story of writing",[["rock","pictures"],["brick","clay"],["abc","letters"],["page-facing-up","paper"],["printer","printing"],["laptop","typing"]])),
  pg("Be a Scribe","Make your own picture script. Then use it.","Make picture signs and use them to write a message.",
   CN(["scroll","fountain-pen","star"],"Early writers drew a <b>sign</b> for each word. Make your own signs. Keep them simple so others can read them.","Your own script"),
   F("Draw a simple sign for each word in the box next to it.",["sun: ____________","water: ____________","home: ____________","friend: ____________"],2),
   DR("Use your signs to write a message: I go home in the sun.",130),
   WR("Was your sign writing quick or slow? Why?",[L]))],
  "The story of writing: long ago people told stories aloud and carved pictures on rocks. Indus Valley people made seals with signs we still cannot read, Egyptians wrote hieroglyphs on papyrus, and people in Mesopotamia pressed wedge marks into clay. Then came the alphabet, paper from China, Gutenberg's printing press and, today, computers and phones.",
  ["Look at Urdu and English writing together and show that one goes right to left and the other left to right.","Make a clay or dough tablet and press marks into it with a pencil.","Talk about how a message reached a relative long ago and how it reaches them today."],
  ["Visit a museum (such as Lahore Museum) and look for old seals and handwritten books.","Try writing a word in beautiful handwriting, like calligraphy."],
  "Children may think the Indus signs have been read. They have not: nobody can read them yet.",
  ["The Lost Message","Hamza found an old clay pot in his grandmother's garden with strange marks on it. 'Is it writing?' he asked. Nani smiled. 'Long ago, people wrote by pressing marks into clay. Some old writing we can still read, and some, like the Indus signs, nobody can read yet.' Hamza drew his own signs on paper and gave them to Nani. 'Now you need to work out my secret script!' he laughed. Ask: Why can clay writing last for thousands of years?"]));
 addPages(H,HT,[
  pg("Writing Warm-up ★","Start here if this topic is new. Read the words with a grown-up.","Know the main ways people wrote long ago.",
   CN(["rock","brick","scroll","page-facing-up"],"People first drew on <b>rocks</b>. Then they wrote on <b>clay</b>, on <b>papyrus</b> and later on <b>paper</b>.","Look and say"),
   FP("A. What did they write on? Write the word.",[["rock","{{rocks}}"],["brick","{{clay}}"],["scroll","{{papyrus}}"],["page-facing-up","{{paper}}"]],2),
   CH("B. Circle yes or no.",[["Did people always have books?",1],["Was paper first made in China?",0],["Is Urdu written from right to left?",0]],YN),
   MA("C. Match. Write the letter in the box.",["scribe","alphabet","seal"],["a person who wrote for a living","letters for sounds","a stone with an animal and signs"]),
   DR("D. Draw a picture on a rock, like people long ago.",70)),
  pg("Writing Challenge ★★★","Read each question on your own first. A grown-up can help.","Reason about how writing changed over time.",
   CH("A. True or false? Circle.",[["Clay tablets could last thousands of years.",0],["Gutenberg made paper in China.",1],["An alphabet needs fewer signs than picture writing.",0],["We can read the Indus signs today.",1]],TF),
   CH("B. Spot the mistake. Which one is wrong? Circle it.",[["",["Egyptians wrote on papyrus","Egyptians wrote on laptops"],1],["",["cuneiform was pressed into clay","cuneiform was typed on a phone"],1]]),
   WP("C. Think and solve.",["A scribe copies 2 pages a day. A book has 10 pages. It takes {{5}} days.","Paper was made about 2000 years ago and the printing press about 1450. Which came first? {{paper}}"]),
   WR("D. Why did the printing press help more children learn to read?",[L,L])),
  pg("Topic Test: The Story of Writing (1)","A grown-up reads the instructions and marks the test out of 20.","Check facts about early writing.",
   SC(20,10,16),
   BK(["hieroglyphs","clay","seals","rocks"]),
   F("1. Use the words in the box. (4 marks)",["Long ago, pictures were carved on {{rocks}}.","Indus people made {{seals}} with signs.","Egyptian picture writing is called {{hieroglyphs}}.","Cuneiform was pressed into {{clay}}."],1),
   CH("2. True or false? Circle. (4 marks)",[["Paper was first made in China.",0],["Nobody can read the Indus signs yet.",0],["Urdu is written from left to right.",1],["A scribe wrote for a living.",0]],TF),
   MA("3. Match. (2 marks)",["Egypt","Mesopotamia"],["papyrus","clay tablets"])),
  pg("Topic Test: The Story of Writing (2)","Add up your marks from both pages.","Check the alphabet, paper, printing and the timeline.",
   CH("4. Circle the right answer. (4 marks)",[["Who made a printing press about 1450?",["Gutenberg","a scribe in Egypt"],0],["English has how many letters?",["26","50"],0],["Before printing, books were copied",["by hand","by computer"],0],["Beautiful handwriting is called",["calligraphy","cuneiform"],0]]),
   F("5. Put in order. Write 1 to 4. (4 marks)",["{{3}} paper","{{1}} rock pictures","{{4}} computers","{{2}} clay tablets"],2),
   WR("6. Write one way writing today is different from long ago. (2 marks)",[L]),
   HOW),
  pg("Word Mat: The Story of Writing","Keep this mat on the table. Read the words together.","Know the key words for the story of writing.",
   CN(["rock","cow","scroll"],"<b>rock carvings</b>: pictures cut into rock · <b>seal</b>: Indus stone with signs · <b>hieroglyphs</b>: Egyptian picture writing","Long ago"),
   CN(["brick","abc"],"<b>cuneiform</b>: wedge marks pressed into clay in Mesopotamia · <b>alphabet</b>: letters that stand for sounds","Early writing"),
   CY("Timeline",[["rock","rock pictures"],["brick","clay tablets"],["page-facing-up","paper (China)"],["printer","printing press (1450)"],["laptop","computers"]]),
   CN(["fountain-pen","books"],"<b>scribe</b>: wrote for a living · <b>calligraphy</b>: beautiful handwriting · <b>printing press</b>: prints many copies","People and tools"),
   BK(["scribe","seal","clay","papyrus","paper","alphabet","calligraphy","printing","script","timeline"]))]);

 /* ---------- Geography: Deserts of Pakistan ---------- */
 const G='g2-geography',GT='Deserts of Pakistan';
 addTopic(G,TP(GT,"",[
  pg("What Is a Desert?","Read the big idea. Then circle true or false.","Know that a desert is a place that gets very little rain.",
   CN(["desert","sun","camel"],"A <b>desert</b> is a place that gets <b>very little rain</b>. Many deserts are hot and sandy, but some are cold. Few plants grow there, so the land looks dry and bare. Wind blows the sand into hills called <b>sand dunes</b>.","Deserts"),
   CH("",[["A desert gets very little rain.",0],["All deserts are hot.",1],["Wind blows sand into dunes.",0],["Deserts have thick green forests.",1]],TF),
   BK(["rain","dunes","dry","wind"]),
   F("Use the words in the box.",["A desert gets very little {{rain}}.","The land in a desert is {{dry}}.","Sand hills are called {{dunes}}.","The {{wind}} moves the sand."],1),
   WR("Write two words that describe a desert.",["__________________ and __________________"])),
  pg("Where Are Our Deserts?","Look at the rough map. Then answer.","Name the deserts of Pakistan and say where they are.",
   CN(["world-map","desert"],"The <b>Thar</b> is in Sindh, in the south-east. <b>Cholistan</b> and <b>Thal</b> are in Punjab. <b>Kharan</b> is in Balochistan, in the west. <b>Katpana</b>, near Skardu in the far north, is a <b>cold desert</b>.","Our deserts"),
   {t:"map",rows:["|desert:Thal|snow-capped-mountain:Katpana","desert:Kharan||desert:Cholistan","||desert:Thar"]},
   CH("Circle the right answer.",[["The Thar desert is in",["Sindh","Gilgit-Baltistan"],0],["Cholistan is in",["Punjab","Balochistan"],0],["Kharan is in",["Balochistan","Sindh"],0],["The cold desert near Skardu is",["Katpana","Thar"],0]])),
  pg("Hot Days, Cold Nights","Read the big idea. Then fill in.","Know that hot deserts are hot in the day and cold at night.",
   CN(["hot-face","sun","crescent-moon","cold-face"],"In a hot desert the sun shines strongly in the <b>day</b>, and the sand gets very hot. There are few clouds to hold the heat in, so at <b>night</b> it can get cold. People wear loose clothes and cover their heads in the day, and use warm blankets at night.","Day and night"),
   BK(["hot","cold","clouds","head"]),
   F("Use the words in the box.",["In the day, desert sand is very {{hot}}.","At night, the desert can be {{cold}}.","There are few {{clouds}} in the sky.","People cover their {{head}} from the sun."],1),
   CP("Day or night in the desert? Circle.",[["sun","sand too hot to walk on",["day","night"],0],["crescent-moon","wrap up in a blanket",["day","night"],1],["hot-face","need a sun hat",["day","night"],0]])),
  pg("The Thar Desert","Read about the Thar. Then answer.","Learn facts about the Thar desert in Sindh.",
   PA("The <b>Thar desert</b> is in the south-east of Sindh, and it carries on into India. Tharparkar is a district in the Thar. The Thar has sand dunes, thorny bushes and small trees. Most of its rain comes in the <b>monsoon</b>, in summer. After the rain, the desert turns <b>green</b> for a while. Many <b>peacocks</b> live in the Thar, and people keep goats, sheep, cows and camels."),
   CH("Circle the right answer.",[["The Thar is in the south-east of",["Sindh","Punjab"],0],["Most rain comes in the",["monsoon","winter"],0],["After rain, the desert turns",["green","white"],0],["Which bird is famous in the Thar?",["peacock","penguin"],0]]),
   FP("Which animals do people keep in the Thar? Write.",[["goat","{{goats}}"],["ewe","{{sheep}}"],["cow","{{cows}}"],["camel","{{camels}}"]],2)),
  pg("Cholistan and Thal","Read the big idea. Then circle.","Learn facts about the Cholistan and Thal deserts in Punjab.",
   CN(["castle","desert","potable-water"],"<b>Cholistan</b> is near <b>Bahawalpur</b> in Punjab. The big <b>Derawar Fort</b> stands in Cholistan, and a famous car race, the Cholistan Jeep Rally, is held there. Rain water is kept in ponds called <b>tobas</b>. The <b>Thal</b> desert lies between the Indus and Jhelum rivers. Today canals bring water, and farmers grow crops such as gram in parts of the Thal.","Deserts in Punjab"),
   CH("Circle the right answer.",[["Cholistan is near",["Bahawalpur","Quetta"],0],["The big fort in Cholistan is",["Derawar Fort","Lahore Fort"],0],["A rain water pond in Cholistan is a",["toba","glacier"],0],["The Thal lies between the Indus and the",["Jhelum","Nile"],0]]),
   BK(["fort","toba","canals","Bahawalpur"]),
   F("Use the words in the box.",["Cholistan is near {{Bahawalpur}}.","Derawar is a big {{fort}}.","A {{toba}} holds rain water.","{{canals}} bring water to the Thal."],1)),
  pg("Desert Animals","Read the big idea. Then sort.","Know how desert animals live with heat and little water.",
   CN(["camel","lizard","snake"],"Desert animals have clever ways to live with little water. A <b>camel</b> stores <b>fat</b> in its hump, not water, and can go many days without drinking. It has wide feet for soft sand and long eyelashes to keep sand out. Lizards, snakes and desert foxes hide in burrows in the hot day and come out when it is cool.","Desert animals"),
   CH("True or false? Circle.",[["A camel's hump is full of water.",1],["Camels have wide feet for sand.",0],["Long eyelashes keep sand out of a camel's eyes.",0],["Lizards hide from the midday heat.",0]],TF),
   SO("Desert animal or not? Write each one in the right box.",["Lives in the desert","Does not"],["camel","penguin","lizard","whale","peacock in the Thar","polar bear"],[0,1,0,1,0,1])),
  pg("Living in the Desert","Read the big idea. Then fill in.","Know how people live and work in the desert.",
   CN(["hut","potable-water","camel"],"In the Thar, many families live in round <b>huts</b> with mud walls and roofs of dry grass. The huts stay cool inside. Water is carried from <b>wells</b> and ponds, often in pots on the head. People keep animals, farm after the rain, and make beautiful <b>embroidery</b> and quilts. Camel carts carry people and goods across the sand.","Desert homes"),
   BK(["huts","wells","embroidery","camel carts"]),
   F("Use the words in the box.",["Many Thar families live in round {{huts}}.","Water comes from {{wells}} and ponds.","People make beautiful {{embroidery}}.","{{camel carts}} carry goods across the sand."],1),
   CH("Circle yes or no.",[["Is water easy to find in a desert?",1],["Do mud huts stay cool inside?",0],["Do some people farm after the rain?",0]],YN)),
  pg("An Oasis","Read the big idea. Then draw.","Know that an oasis is a green place with water in a desert.",
   CN(["palm-tree","potable-water","desert"],"An <b>oasis</b> is a green place in a desert where there is <b>water</b> from under the ground. Palm trees grow there, and people and animals come to drink. Travellers long ago rested at an oasis on their journey.","Oasis"),
   CH("Circle the right answer.",[["An oasis has",["water","snow"],0],["Which tree grows at an oasis?",["palm tree","pine tree"],0],["Travellers stopped at an oasis to",["rest and drink","buy a phone"],0]]),
   DR("Draw an oasis with water, two palm trees and a camel.",150),
   WR("Why would a traveller be happy to see an oasis?",[L])),
  pg("Deserts of the World","Read the big idea. Then match.","Name some big deserts of the world.",
   CN(["globe-showing-europe-africa","desert","snow-capped-mountain"],"The <b>Sahara</b> in Africa is the biggest <b>hot</b> desert in the world. The <b>Gobi</b> in Asia is a <b>cold</b> desert. The <b>Arabian</b> desert covers much of Saudi Arabia. Even <b>Antarctica</b> counts as a desert, because very little snow or rain falls there.","World deserts"),
   MA("Match each desert to its place.",["Sahara","Gobi","Thar","Arabian"],["Africa","China and Mongolia","Pakistan and India","Saudi Arabia"]),
   CH("True or false? Circle.",[["The Sahara is a hot desert.",0],["The Gobi is a cold desert.",0],["Antarctica gets lots of rain.",1]],TF)),
  pg("Desert Sums","Read and solve.","Use maths with desert facts.",
   WP("",["A camel walks 8 km in the morning and 7 km in the afternoon. It walks {{15}} km.","A toba has 20 buckets of water. Families use 6. {{14}} buckets are left.","A camel cart carries 3 sacks on each trip. In 4 trips it carries {{12}} sacks.","The sand is 45 degrees in the day and 15 degrees at night. That is {{30}} degrees cooler."]),
   CH("Circle the answer.",[["A camel drinks on Monday, then again 7 days later. On which day?",["Monday","Friday"],0],["5 peacocks and 4 more come. How many?",["9","1"],0]]))],
  "Deserts of Pakistan: a desert gets very little rain. Pakistan's deserts are the Thar (Sindh), Cholistan and Thal (Punjab), Kharan (Balochistan) and the cold Katpana desert near Skardu. Children learn about hot days and cold nights, sand dunes, how camels and other animals cope, how people live in round huts and collect water, oases, and big deserts of the world.",
  ["Find the deserts of Pakistan on a map together.","Put a bowl of sand in the sun and feel it in the morning, at midday and at night.","Talk about how much water your family uses and how it would feel to carry it from a well."],
  ["Look at Sindhi embroidery or a ralli quilt and talk about the colours.","Make a sand dune in a tray and blow on it with a straw to see the wind move sand."],
  "Many children think a camel's hump stores water. It stores fat, which the camel uses for energy.",
  ["Noor and the Toba","Noor lived in Cholistan. Every morning she walked with her mother to the toba, the big pond that filled with rain. One summer the rain was late and the toba got smaller and smaller. 'We must use every drop carefully,' said her mother. Then dark clouds came, and rain poured down. The children danced, the goats drank, and the toba was full again. Ask: Why is rain so important in a desert?"]));
 addPages(G,GT,[
  pg("Deserts Warm-up ★","Start here if this topic is new. Look at the pictures with a grown-up.","Know the words desert, sand, dune and camel.",
   CN(["desert","sun","camel"],"A <b>desert</b> is dry, with very little <b>rain</b>. It has <b>sand</b> and <b>dunes</b>. <b>Camels</b> live there.","Look and say"),
   FP("A. Write the word.",[["desert","a {{desert}}"],["camel","a {{camel}}"],["sun","the {{sun}}"],["palm-tree","a {{palm}} tree"]],2),
   CH("B. Circle yes or no.",[["Does a desert get lots of rain?",1],["Is the Thar desert in Pakistan?",0],["Do camels live in deserts?",0]],YN),
   MA("C. Match. Write the letter in the box.",["dune","oasis","toba"],["a hill of sand","a green place with water","a rain water pond"]),
   DR("D. Draw a camel on a sand dune.",70)),
  pg("Deserts Challenge ★★★","Read each question on your own first. A grown-up can help.","Reason about deserts, animals and people.",
   CH("A. True or false? Circle.",[["A desert can be cold.",0],["A camel stores water in its hump.",1],["Deserts can be cold at night.",0],["Antarctica counts as a desert.",0]],TF),
   CH("B. Spot the mistake. Which one is wrong? Circle it.",[["",["The Thar is in Sindh","The Thar is in Gilgit-Baltistan"],1],["",["Derawar Fort is in Cholistan","Derawar Fort is in Karachi"],1]]),
   WP("C. Think and solve.",["A family needs 6 pots of water a day. For 5 days they need {{30}} pots.","A camel walks 12 km a day. In 3 days it walks {{36}} km."]),
   WR("D. Why do desert huts have thick mud walls?",[L,L])),
  pg("Topic Test: Deserts of Pakistan (1)","A grown-up reads the instructions and marks the test out of 20.","Check facts about deserts and where they are.",
   SC(20,10,16),
   BK(["rain","Thar","Cholistan","Kharan"]),
   F("1. Use the words in the box. (4 marks)",["A desert gets very little {{rain}}.","The {{Thar}} desert is in Sindh.","{{Cholistan}} is near Bahawalpur.","{{Kharan}} is in Balochistan."],1),
   CH("2. True or false? Circle. (4 marks)",[["Katpana near Skardu is a cold desert.",0],["Deserts are hot day and night.",1],["Wind makes sand dunes.",0],["The Thar turns green after rain.",0]],TF),
   CH("3. Circle the right answer. (2 marks)",[["Which bird is famous in the Thar?",["peacock","penguin"],0],["The biggest hot desert in the world is the",["Sahara","Gobi"],0]])),
  pg("Topic Test: Deserts of Pakistan (2)","Add up your marks from both pages.","Check desert animals, people and oases.",
   MA("4. Match. (4 marks)",["camel","oasis","toba","dune"],["stores fat in its hump","green place with water","rain water pond","hill of sand"]),
   CH("5. Circle yes or no. (4 marks)",[["Do lizards hide from the midday heat?",0],["Do Thar huts have mud walls?",0],["Is water easy to find in a desert?",1],["Is Derawar Fort in Cholistan?",0]],YN),
   WR("6. Write one way people in the desert get water. (2 marks)",[L]),
   HOW),
  pg("Word Mat: Deserts of Pakistan","Keep this mat on the table. Read the words together.","Know the key words for deserts.",
   CN(["desert","sun","crescent-moon"],"<b>desert</b>: a place with very little rain · <b>dune</b>: a hill of sand made by wind · hot in the day, cold at night","Deserts"),
   CN(["world-map","desert","snow-capped-mountain"],"<b>Thar</b> (Sindh) · <b>Cholistan</b> and <b>Thal</b> (Punjab) · <b>Kharan</b> (Balochistan) · <b>Katpana</b> (cold desert near Skardu)","Our deserts"),
   CN(["camel","lizard","peacock"],"<b>camel</b>: fat in the hump, wide feet, long eyelashes · lizards and snakes hide in burrows · peacocks live in the Thar","Animals"),
   CN(["hut","potable-water","palm-tree"],"<b>hut</b>: round home with mud walls · <b>toba</b>: rain water pond · <b>well</b>: water from under the ground · <b>oasis</b>: green place with water","People and water"),
   BK(["desert","dune","oasis","toba","well","camel","Thar","Cholistan","Thal","Kharan"]))]);

 /* ---------- Social Studies: Languages, dress and food of Pakistan ---------- */
 const S='g2-social',ST='Languages, dress and food of Pakistan';
 addTopic(S,TP(ST,"",[
  pg("What Is Culture?","Read the big idea. Then circle true or false.","Know that culture is the way a group of people live.",
   CN(["speech-balloon","dress","curry-rice","musical-note"],"<b>Culture</b> is the way a group of people live. It includes the <b>language</b> they speak, the <b>clothes</b> they wear, the <b>food</b> they eat, their music, games and festivals. Pakistan has many cultures, and together they make one country.","Culture"),
   CH("",[["Food is part of culture.",0],["Everyone in Pakistan has the same culture.",1],["Music and games are part of culture.",0],["Language is part of culture.",0]],TF),
   BK(["language","clothes","food","music"]),
   F("Use the words in the box.",["Culture includes the {{language}} we speak and the {{clothes}} we wear.","It includes the {{food}} we eat and the {{music}} we enjoy."],1),
   WR("Write one thing from your family's culture.",[L])),
  pg("Our Languages","Read the big idea. Then match.","Know that Urdu is our national language and name languages spoken in each province.",
   CN(["speaking-head","speech-balloon","books"],"<b>Urdu</b> is the <b>national language</b> of Pakistan, so people from every part of the country can talk to each other. <b>English</b> is used in offices and schools. People also speak many other languages at home: <b>Punjabi</b> and <b>Saraiki</b> in Punjab, <b>Sindhi</b> in Sindh, <b>Pashto</b> and Hindko in Khyber Pakhtunkhwa, <b>Balochi</b> and Brahui in Balochistan, and <b>Shina</b> and <b>Balti</b> in Gilgit-Baltistan.","Languages"),
   MA("Match each language to where many people speak it.",["Sindhi","Pashto","Balochi","Punjabi","Balti"],["Sindh","Khyber Pakhtunkhwa","Balochistan","Punjab","Gilgit-Baltistan"]),
   CH("Circle the right answer.",[["The national language of Pakistan is",["Urdu","French"],0],["Which language is used in offices and schools too?",["English","Chinese"],0]])),
  pg("Speaking Many Languages","Read the big idea. Then answer.","Know that many Pakistanis speak more than one language.",
   CN(["speech-balloon","speech-balloon","handshake"],"Many children in Pakistan speak <b>two or three languages</b>: a home language, Urdu and English. Knowing more than one language helps us make friends, read more books and understand other people.","More than one language"),
   CH("Circle yes or no.",[["Can a child speak Sindhi at home and Urdu at school?",0],["Is it bad to speak more than one language?",1],["Does a shared language help people understand each other?",0]],YN),
   WR("Write the languages you speak or are learning.",["At home I speak ______________________.","At school I learn ______________________."]),
   WP("Count the languages.",["Ali speaks Pashto, Urdu and English. He speaks {{3}} languages.","Sana speaks Saraiki and Urdu. She is learning English. She will speak {{3}} languages."])),
  pg("Our National Dress","Read the big idea. Then fill in.","Know that shalwar kameez is the national dress of Pakistan.",
   CN(["dress","t-shirt","scarf"],"The <b>shalwar kameez</b> is the <b>national dress</b> of Pakistan. Men, women and children wear it all over the country. A <b>shalwar</b> is loose trousers, and a <b>kameez</b> is a long shirt. Many women and girls also wear a <b>dupatta</b>, a long scarf. On cold days people wrap up in a <b>shawl</b>.","National dress"),
   BK(["shalwar","kameez","dupatta","shawl"]),
   F("Use the words in the box.",["A {{shalwar}} is loose trousers.","A {{kameez}} is a long shirt.","A {{dupatta}} is a long scarf.","In winter we wrap up in a {{shawl}}."],1),
   CH("True or false? Circle.",[["Shalwar kameez is our national dress.",0],["Only children wear shalwar kameez.",1],["A dupatta is a kind of shoe.",1]],TF)),
  pg("Dress Around Pakistan","Read the big idea. Then match.","Name special clothes from different parts of Pakistan.",
   CN(["billed-cap","scarf","thong-sandal"],"Each region has special things to wear. In <b>Sindh</b>, people wear the <b>Sindhi topi</b> (a round cap with tiny mirrors) and the <b>ajrak</b> (a shawl printed in deep red and blue). In <b>Khyber Pakhtunkhwa</b>, many men wear <b>Peshawari chappals</b>. In the north, men wear the <b>pakol</b>, a soft wool cap. <b>Balochi</b> dresses have bright embroidery, and <b>khussa</b> shoes are made in Punjab.","Special clothes"),
   MA("Match each item to its region.",["ajrak","Peshawari chappal","pakol","khussa"],["Sindh","Khyber Pakhtunkhwa","the north","Punjab"]),
   CH("Circle the right answer.",[["The ajrak is printed in",["deep red and blue","black and white"],0],["A Sindhi topi has",["tiny mirrors","feathers"],0],["Balochi dresses have bright",["embroidery","buttons only"],0]])),
  pg("Food Around Pakistan","Read the big idea. Then match.","Name well-known foods from different parts of Pakistan.",
   CN(["curry-rice","flatbread","meat-on-bone","stuffed-flatbread"],"Every region has favourite foods. In <b>Punjab</b>, people love <b>saag</b> with <b>makai ki roti</b> (corn bread) and a glass of lassi. <b>Sindhi biryani</b> is a spicy rice dish. <b>Chapli kabab</b> comes from Peshawar. <b>Sajji</b> is roasted meat from Balochistan. In Gilgit-Baltistan, families make <b>chapshuro</b>, a bread filled with meat.","Favourite foods"),
   MA("Match each food to its region.",["saag and makai ki roti","Sindhi biryani","chapli kabab","sajji","chapshuro"],["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan","Gilgit-Baltistan"]),
   FP("Write the food.",[["curry-rice","Sindhi {{biryani}}"],["meat-on-bone","{{sajji}}"],["stuffed-flatbread","{{chapshuro}}"]],3)),
  pg("Crafts and Art","Read the big idea. Then answer.","Know some famous crafts of Pakistan.",
   CN(["artist-palette","delivery-truck","teapot"],"Pakistan is famous for its crafts. <b>Multan</b> is known for <b>blue pottery</b> and tiles. Women in Sindh sew bright patchwork quilts called <b>rallis</b>. Pakistani <b>truck art</b> covers trucks and buses with colourful flowers, birds and patterns. People all over the world love it.","Crafts"),
   CH("Circle the right answer.",[["Multan is known for",["blue pottery","snow"],0],["A ralli is a",["patchwork quilt","kind of bread"],0],["Truck art has",["bright colours and patterns","no colour"],0]]),
   DR("Design truck art for this box. Use flowers, birds and patterns.",150)),
  pg("Games and Music","Read the big idea. Then fill in.","Know some traditional games and festivals of Pakistan.",
   CN(["horse","musical-notes","drum"],"Children all over Pakistan play <b>kabaddi</b>, <b>gilli danda</b> and <b>kite flying</b>. In Gilgit-Baltistan, people play <b>polo</b> on horses, and the <b>Shandur Polo Festival</b> is held on one of the highest polo grounds in the world. In Punjab, people dance the lively <b>bhangra</b> to the beat of the <b>dhol</b> drum.","Games and music"),
   BK(["kabaddi","polo","dhol","kite"]),
   F("Use the words in the box.",["Players ride horses in {{polo}}.","{{kabaddi}} is a team game where players tag and hold.","The {{dhol}} is a big drum.","We fly a {{kite}} on a windy day."],1),
   CH("True or false? Circle.",[["Shandur is famous for polo.",0],["Bhangra is a quiet game played in water.",1]],TF)),
  pg("Many Cultures, One Pakistan","Read the big idea. Then answer.","Know that we respect and enjoy each other's cultures.",
   CN(["handshake","triangular-flag","red-heart"],"Pakistan has many languages, clothes, foods and crafts. We may be different in some ways, but we are all <b>Pakistanis</b>. We <b>respect</b> each other's cultures, learn from each other and share our food and festivals.","Unity"),
   CH("What should you do? Circle.",[["A new classmate speaks Pashto at home.",["learn a word from her","laugh at her"],0],["Your friend brings Sindhi biryani.",["try a little and say thank you","say his food is bad"],0],["Someone wears an ajrak to school.",["ask about it kindly","make fun of it"],0]]),
   WR("Write one thing you would like to learn about another culture in Pakistan.",[L,L])),
  pg("Culture Fair","Plan a stall for a class culture fair.","Plan a culture stall with a region's language, dress, food and craft.",
   CN(["party-popper","triangular-flag"],"At a <b>culture fair</b>, each group shows one region: its language, clothes, food and crafts.","Plan your stall"),
   WR("Choose a region and fill in.",["My region: ______________________","A language spoken there: ______________________","Special clothes: ______________________","A favourite food: ______________________","A craft or game: ______________________"]),
   DR("Draw your stall.",120))],
  "Languages, dress and food of Pakistan: culture is the way people live. Urdu is our national language and English is used in offices and schools, while families also speak Punjabi, Saraiki, Sindhi, Pashto, Balochi, Brahui, Shina, Balti and more. Children learn about shalwar kameez and regional clothes such as the ajrak, Sindhi topi, pakol and Peshawari chappals, foods such as saag, biryani, chapli kabab, sajji and chapshuro, crafts, games and music, and respect for every culture.",
  ["Talk about the languages spoken by grandparents and relatives.","Cook or eat a dish from another region and find it on a map.","Look at clothes at home and name them: shalwar, kameez, dupatta, shawl."],
  ["Learn to say thank you in another Pakistani language from a relative or neighbour.","Look at truck art on the road and spot flowers, birds and patterns."],
  "Children may think one region's food or dress belongs to the whole country only. Show that many regions have their own, and all are Pakistani.",
  ["The Culture Fair","Class 2 held a culture fair. Bilal's group wore ajraks and Sindhi topis and served biryani. Mahnoor's group showed a ralli quilt and blue Multani tiles. Usman brought a pakol and told everyone about the Shandur Polo Festival. At the end, everyone shared food. 'We are all different,' said the teacher, 'but we are all Pakistan.' Ask: What would your group show at the fair?"]));
 addPages(S,ST,[
  pg("Culture Warm-up ★","Start here if this topic is new. Look and talk with a grown-up.","Know that language, dress and food are part of culture.",
   CN(["speech-balloon","dress","curry-rice"],"<b>Culture</b> is how people live: the <b>language</b> we speak, the <b>clothes</b> we wear and the <b>food</b> we eat.","Look and say"),
   FP("A. Write the word.",[["speech-balloon","{{language}}"],["dress","{{clothes}}"],["curry-rice","{{food}}"],["musical-note","{{music}}"]],2),
   CH("B. Circle yes or no.",[["Is Urdu the national language of Pakistan?",0],["Is shalwar kameez our national dress?",0],["Does everyone in Pakistan eat only one food?",1]],YN),
   MA("C. Match. Write the letter in the box.",["Sindhi","Pashto","Punjabi"],["Sindh","Khyber Pakhtunkhwa","Punjab"]),
   DR("D. Draw yourself in your favourite clothes.",70)),
  pg("Culture Challenge ★★★","Read each question on your own first. A grown-up can help.","Reason about the cultures of Pakistan.",
   CH("A. True or false? Circle.",[["English is used in offices and schools in Pakistan.",0],["The ajrak comes from Balochistan.",1],["Chapli kabab comes from Peshawar.",0],["People in Pakistan speak only one language.",1]],TF),
   CH("B. Odd one out. Circle the one that is not a food.",[["",["sajji","biryani","pakol"],2],["",["chapshuro","khussa","saag"],1]]),
   WP("C. Think and solve.",["A class has 30 children. 12 speak Punjabi at home and 9 speak Pashto. The rest speak Sindhi. {{9}} speak Sindhi.","A ralli has 6 rows of 5 patches. It has {{30}} patches."]),
   WR("D. Why is it useful for Pakistan to have one national language?",[L,L])),
  pg("Topic Test: Languages, Dress and Food (1)","A grown-up reads the instructions and marks the test out of 20.","Check languages and dress.",
   SC(20,10,16),
   BK(["Urdu","culture","shalwar kameez","ajrak"]),
   F("1. Use the words in the box. (4 marks)",["The way people live is their {{culture}}.","Our national language is {{Urdu}}.","Our national dress is the {{shalwar kameez}}.","The {{ajrak}} is printed in deep red and blue."],1),
   MA("2. Match the language to the region. (4 marks)",["Balochi","Sindhi","Pashto","Shina"],["Balochistan","Sindh","Khyber Pakhtunkhwa","Gilgit-Baltistan"]),
   CH("3. True or false? Circle. (2 marks)",[["A pakol is a soft wool cap.",0],["A dupatta is a kind of shoe.",1]],TF)),
  pg("Topic Test: Languages, Dress and Food (2)","Add up your marks from both pages.","Check food, crafts and respect.",
   MA("4. Match the food to the region. (4 marks)",["sajji","Sindhi biryani","saag and makai ki roti","chapli kabab"],["Balochistan","Sindh","Punjab","Khyber Pakhtunkhwa"]),
   CH("5. Circle the right answer. (4 marks)",[["Multan is known for",["blue pottery","sand dunes"],0],["The Shandur festival is for",["polo","swimming"],0],["The dhol is a",["drum","cap"],0],["A ralli is a",["quilt","cake"],0]]),
   WR("6. A new friend speaks a different language. Write one kind thing you can do. (2 marks)",[L]),
   HOW),
  pg("Word Mat: Languages, Dress and Food","Keep this mat on the table. Read the words together.","Know the key words for the cultures of Pakistan.",
   CN(["speaking-head","speech-balloon"],"<b>Urdu</b>: national language · English in offices and schools · <b>Punjabi, Saraiki</b> (Punjab) · <b>Sindhi</b> (Sindh) · <b>Pashto, Hindko</b> (KP) · <b>Balochi, Brahui</b> (Balochistan) · <b>Shina, Balti</b> (Gilgit-Baltistan)","Languages"),
   CN(["dress","scarf","billed-cap"],"<b>shalwar kameez</b>: national dress · <b>dupatta</b>: long scarf · <b>ajrak</b> and <b>Sindhi topi</b> (Sindh) · <b>Peshawari chappal</b> (KP) · <b>pakol</b> (north) · <b>khussa</b> (Punjab)","Dress"),
   CN(["curry-rice","meat-on-bone","stuffed-flatbread"],"<b>saag and makai ki roti</b> (Punjab) · <b>Sindhi biryani</b> (Sindh) · <b>chapli kabab</b> (KP) · <b>sajji</b> (Balochistan) · <b>chapshuro</b> (Gilgit-Baltistan)","Food"),
   CN(["artist-palette","horse","drum"],"<b>blue pottery</b> (Multan) · <b>ralli</b> quilts · <b>truck art</b> · <b>kabaddi</b> · <b>polo</b> at Shandur · <b>bhangra</b> and the <b>dhol</b>","Crafts, games and music"),
   BK(["culture","language","national","dress","ajrak","pakol","biryani","sajji","ralli","respect"]))]);

 /* ---------- ICT: Making text look good ---------- */
 const C='g2-computer',CT='Making text look good';
 addTopic(C,TP(CT,"",[
  pg("What Is a Word Processor?","Read the big idea. Then circle true or false.","Know that a word processor is an app for typing and changing writing.",
   CN(["laptop","keyboard","memo"],"A <b>word processor</b> is an app for typing, changing and printing writing. Microsoft Word and Google Docs are word processors. We can fix mistakes easily, change how the words look, save our work and print it.","Word processors"),
   CH("",[["A word processor is for typing and changing writing.",0],["Google Docs is a word processor.",0],["A word processor is a kind of printer.",1],["We can fix mistakes easily on a word processor.",0]],TF),
   BK(["type","fix","save","print"]),
   F("Use the words in the box.",["On a word processor we can {{type}} a story,","{{fix}} our mistakes,","{{save}} our work","and {{print}} it on paper."],2),
   WR("Write one thing you would like to type on a word processor.",[L])),
  pg("Keys for Typing","Read the big idea. Then match.","Know what the Enter, Backspace, Shift and space keys do.",
   CN(["keyboard","input-latin-letters"],"The <b>space bar</b> puts a space between words. <b>Shift</b> makes a capital letter. <b>Enter</b> starts a new line. <b>Backspace</b> deletes the letter just before the cursor. The <b>cursor</b> is the blinking line that shows where the next letter will go.","Useful keys"),
   MA("Match each key to its job.",["space bar","Shift","Enter","Backspace"],["puts a space between words","makes a capital letter","starts a new line","deletes the letter before the cursor"]),
   CH("Which key? Circle.",[["To start a new line",["Enter","Shift"],0],["To type a capital A",["Shift","Backspace"],0],["To delete a wrong letter",["Backspace","space bar"],0],["To put a gap between two words",["space bar","Enter"],0]])),
  pg("Select It First","Read the big idea. Then fill in the steps.","Know that we select text before we change it.",
   CN(["computer-mouse","memo"],"Before we change how words look, we must <b>select</b> them. To select, hold the mouse button down and <b>drag</b> across the words. They become <b>highlighted</b>. To select one word quickly, <b>double click</b> on it.","Selecting"),
   BK(["drag","highlighted","double click","change"]),
   CY("",[["computer-mouse","Hold the button and {{drag}}"],["memo","The words are {{highlighted}}"],["check-mark-button","Now {{change}} them"]]),
   F("Use the words in the box.",["To select one word quickly, {{double click}} on it."],1),
   CH("Circle yes or no.",[["Do we select words before making them bold?",0],["Does selected text look highlighted?",0],["Can we select by switching off the computer?",1]],YN)),
  pg("Bold, Italic and Underline","Read the big idea. Then match.","Use bold, italic and underline to change how words look.",
   CN(["memo","straight-ruler"],"<b>Bold</b> makes words thick and dark: <b>like this</b>. <i>Italic</i> makes words slope: <i>like this</i>. <u>Underline</u> puts a line under words: <u>like this</u>. The buttons are <b>B</b>, <i>I</i> and <u>U</u>. Shortcuts: Ctrl + B, Ctrl + I and Ctrl + U.","B, I and U"),
   MA("Match each button to what it does.",["B","I","U"],["makes words thick and dark","makes words slope","puts a line under words"]),
   CH("How does the word look? Circle.",[["<b>Lahore</b>",["bold","italic"],0],["<i>Karachi</i>",["italic","underline"],0],["<u>Quetta</u>",["underline","bold"],0],["<b>Multan</b>",["bold","underline"],0]]),
   F("Which shortcut? Fill in the letter.",["Bold: Ctrl + {{B}}","Italic: Ctrl + {{I}}","Underline: Ctrl + {{U}}"],2)),
  pg("Fonts and Sizes","Read the big idea. Then circle.","Change the font and font size of text.",
   CN(["input-latin-letters","abc"],"A <b>font</b> is a style of letters. Some fonts look like handwriting and some look like print. The <b>font size</b> is a number. A <b>bigger number</b> makes <span style='font-size:22px'>bigger letters</span>, and a smaller number makes <span style='font-size:12px'>smaller letters</span>. Titles are usually bigger than the rest.","Fonts"),
   CH("Circle the right answer.",[["Which size makes bigger letters?",["36","12"],0],["Which size makes smaller letters?",["10","48"],0],["A style of letters is called a",["font","folder"],0],["A title is usually",["bigger","smaller"],0]]),
   NO("<span style='font-size:13px'>small</span> &nbsp; <span style='font-size:18px'>medium</span> &nbsp; <span style='font-size:26px'>big</span> &nbsp; <span style='font-size:34px'>BIGGEST</span>"),
   WP("Think about sizes.",["Hira's title is size 24. She makes it 12 bigger. Now it is size {{36}}.","The text is size 14. The title is twice as big. The title is size {{28}}."])),
  pg("Colour and Lining Up","Read the big idea. Then answer.","Change text colour and align text left, centre or right.",
   CN(["artist-palette","left-arrow","right-arrow"],"We can change the <b>colour</b> of words with the <b>font colour</b> button. We can also <b>align</b> text: line it up on the <b>left</b>, in the <b>centre</b> or on the <b>right</b>. Titles look good in the centre. Use dark colours on a light page so words are easy to read.","Colour and align"),
   NO("<div style='text-align:left'>This line is on the <b>left</b>.</div><div style='text-align:center'>This line is in the <b>centre</b>.</div><div style='text-align:right'>This line is on the <b>right</b>.</div>"),
   CH("Circle the best choice.",[["Where does a title look best?",["centre","bottom corner"],0],["Which is easier to read on white paper?",["dark blue words","pale yellow words"],0],["The button that changes word colour is",["font colour","Save"],0]]),
   BK(["left","centre","right","colour"]),
   F("Use the words in the box.",["Text can be lined up on the {{left}}, in the {{centre}} or on the {{right}}.","We can change the {{colour}} of words."],1)),
  pg("Spell Check","Read the big idea. Then fix the words.","Use spell check to find and fix spelling mistakes.",
   CN(["magnifying-glass-tilted-left","memo","check-mark-button"],"A word processor checks our spelling. A word with a <b>red wavy line</b> under it may be spelt wrong. <b>Right click</b> the word to see some spellings, then click the right one. Always read your work too, because the computer can miss mistakes.","Spell check"),
   F("These words had red wavy lines. Write them correctly.",["skool: {{school}}","freind: {{friend}}","becos: {{because}}","wen: {{when}}","pensil: {{pencil}}","Pakistn: {{Pakistan}}"],2),
   CH("True or false? Circle.",[["A red wavy line may show a spelling mistake.",0],["The computer never misses a mistake.",1],["We should read our work as well.",0]],TF)),
  pg("Make an Invitation","Plan how to make an invitation look good.","Choose formatting to make a clear invitation.",
   CN(["party-popper","memo"],"An invitation needs a <b>big, bold title</b> in the centre. Then write <b>who</b>, <b>what</b>, <b>when</b> and <b>where</b>. Use one or two colours and a clear font.","Invitation"),
   NO("<div style='text-align:center;font-size:24px'><b>Sports Day!</b></div><div style='text-align:center'>Come and watch Class 2 race.</div><div style='text-align:center'><i>Friday, 9 am, on the school field</i></div>"),
   CH("Look at the invitation above. Circle.",[["The title is",["bold and big","small and pale"],0],["The title is lined up",["in the centre","on the right"],0],["The time and place are in",["italic","underline"],0]]),
   WR("Write the words for your own invitation.",["Title: ______________________","When: ______________________","Where: ______________________"])),
  pg("Too Much or Just Right?","Look and decide. Then explain.","Choose formatting that keeps writing easy to read.",
   CN(["eye","check-mark-button","cross-mark"],"Good formatting makes writing <b>easy to read</b>. Too many colours, fonts and sizes make a page messy. Use <b>bold</b> for the most important words only.","Keep it clear"),
   CH("Which is easier to read? Circle A or B.",[["A: <span style='color:#123B28'>My Cat</span> &nbsp; B: <span style='color:#d33'>M</span><span style='color:#2a2'>y</span> <span style='color:#33d'>C</span><span style='color:#c0c'>a</span><span style='color:#e80'>t</span>",["A","B"],0],["A: <b><i><u>every word bold, italic and underlined</u></i></b> &nbsp; B: only the <b>title</b> is bold",["A","B"],1]]),
   SO("Good idea or not a good idea?",["Good idea","Not a good idea"],["a big title in the centre","ten colours in one line","bold for the key word","tiny size 6 words","one clear font","every word underlined"],[0,1,0,1,0,1]),
   WR("Why is too much bold not helpful?",[L])),
  pg("My Poster Plan","Plan a poster you could type.","Plan text, sizes and formatting for a poster.",
   CN(["memo","artist-palette","printer"],"Choose a topic, such as <b>Save Water</b> or <b>My Pet</b>. Plan your title, a few lines of text, the sizes and the colours. Then type it, save it and print it with a grown-up.","Plan it"),
   WR("Fill in your plan.",["Title: ______________________ (size ____, bold, centre)","Line 1: ______________________","Line 2: ______________________","Colour I will use: ______________________"]),
   DR("Draw how your poster will look.",130))],
  "Making text look good: a word processor is an app for typing, changing, saving and printing writing. Children learn the space bar, Shift, Enter and Backspace keys, how to select text, how to use bold, italic and underline (Ctrl + B, I, U), fonts and font sizes, colours, aligning left, centre and right, spell check, and how to keep a page clear and easy to read.",
  ["Open a word processor together and type your child's name. Make it bold, bigger and centred.","Type a sentence with a mistake and look for the red wavy line.","Make a simple birthday invitation together."],
  ["Look at a book cover or poster and talk about which words are bigger or bold, and why.","Play: I say a format (bold, italic, underline), you write the word that way on paper."],
  "Children often try to make text bold before selecting it. Remind them: select first, then change.",
  ["Sara's Messy Poster","Sara typed a poster for the school bake sale. She used eight colours, five fonts and made every word bold. 'I can't read it!' laughed her brother. Sara tried again. She made the title big, bold and centred, used one font and two colours, and put the time and place in italic. Everyone could read it, and the bake sale was a great success. Ask: What did Sara change to make her poster clear?"]));
 addPages(C,CT,[
  pg("Text Warm-up ★","Start here if this topic is new. Look at a keyboard with a grown-up.","Know the words bold, italic, underline and font size.",
   CN(["keyboard","memo"],"<b>Bold</b> is thick and dark. <i>Italic</i> slopes. <u>Underline</u> has a line under it. A <b>bigger font size</b> makes bigger letters.","Look and say"),
   FP("A. Write the key or tool.",[["keyboard","the {{space}} bar"],["computer-mouse","the {{mouse}}"],["printer","the {{printer}}"],["memo","a {{word}} processor"]],2),
   MA("B. Match. Write the letter in the box.",["B","I","U"],["bold","italic","underline"]),
   CH("C. Circle yes or no.",[["Do we select words before changing them?",0],["Does Enter start a new line?",0],["Does Backspace print the page?",1]],YN),
   DR("D. Write your name on paper three ways: big, small and underlined.",70)),
  pg("Text Challenge ★★★","Read each question on your own first. A grown-up can help.","Reason about formatting and editing text.",
   CH("A. True or false? Circle.",[["Size 40 is bigger than size 20.",0],["Ctrl + U makes words italic.",1],["Spell check can miss mistakes.",0],["Ten colours in one line make it easier to read.",1]],TF),
   CH("B. Find the mistake. Circle the right answer.",[["Ali: 1 type the title, 2 click B, 3 select the title. Which step is in the wrong place?",["3 select the title","1 type the title"],0],["Hira presses Backspace to start a new line. Which key should she press?",["Enter","Shift"],0]]),
   WP("C. Think and solve.",["Zain typed 24 words. He deleted 5 and typed 9 more. He has {{28}} words.","A poster has 3 lines. Each line has 6 words. It has {{18}} words."]),
   WR("D. Why should a title be bigger than the rest of the writing?",[L,L])),
  pg("Topic Test: Making Text Look Good (1)","A grown-up reads the instructions and marks the test out of 20.","Check keys, selecting and B, I, U.",
   SC(20,10,16),
   MA("1. Match the key to its job. (4 marks)",["Shift","Enter","Backspace","space bar"],["capital letter","new line","delete a letter","gap between words"]),
   CH("2. How does the word look? Circle. (3 marks)",[["<b>Peshawar</b>",["bold","italic"],0],["<i>Hunza</i>",["italic","bold"],0],["<u>Swat</u>",["underline","italic"],0]]),
   BK(["select","drag","double click"]),
   F("3. Use the words in the box. (3 marks)",["Before we change words, we {{select}} them.","We hold the mouse button and {{drag}}.","To pick one word, we {{double click}} it."],1)),
  pg("Topic Test: Making Text Look Good (2)","Add up your marks from both pages.","Check fonts, colour, align and spell check.",
   CH("4. Circle the right answer. (4 marks)",[["Which size gives bigger letters?",["30","10"],0],["A style of letters is a",["font","file"],0],["A title looks best in the",["centre","corner"],0],["A spelling mistake may have a",["red wavy line","green tick"],0]]),
   F("5. Write these words correctly. (4 marks)",["skool: {{school}}","freind: {{friend}}","pensil: {{pencil}}","becos: {{because}}"],2),
   WR("6. Write one way to make a poster easy to read. (2 marks)",[L]),
   HOW),
  pg("Word Mat: Making Text Look Good","Keep this mat on the table. Read the words together.","Know the key words for formatting text.",
   CN(["laptop","memo"],"<b>word processor</b>: app for typing and changing writing · <b>cursor</b>: blinking line where letters go · <b>select</b>: drag or double click to highlight","Words"),
   CN(["keyboard"],"<b>space bar</b>: gap · <b>Shift</b>: capital letter · <b>Enter</b>: new line · <b>Backspace</b>: delete the letter before the cursor","Keys"),
   NO("<b>Bold</b> (Ctrl + B) &nbsp; · &nbsp; <i>Italic</i> (Ctrl + I) &nbsp; · &nbsp; <u>Underline</u> (Ctrl + U) &nbsp; · &nbsp; <span style='font-size:13px'>size 12</span> <span style='font-size:22px'>size 24</span>"),
   CN(["artist-palette","magnifying-glass-tilted-left"],"<b>font</b>: style of letters · <b>font size</b>: bigger number, bigger letters · <b>font colour</b> · <b>align</b>: left, centre, right · <b>spell check</b>: red wavy line","Tools"),
   BK(["bold","italic","underline","font","size","colour","align","centre","select","spell check"]))]);
});

/* Grade 2 Week 18 (History, Geography, Social Studies, ICT): top-ups after the fill check (pages to 0.75 or more) */
WEEKLY.push(()=>{
 const mo=(sid,title,...b)=>{const p=PAGES[sid].findLast(x=>x.title===title);if(p)p.blocks=p.blocks.concat(b);else console.warn('weekly: no page',sid,title)};
 const H='g2-history',G='g2-geography',S='g2-social',C='g2-computer',L='______________________________________________';
 mo(H,'Be a Scribe',CH('Circle the right answer.',[['Picture signs are slower to write than',['letters','clay'],0],['An alphabet uses letters for',['sounds','animals'],0],['A person who wrote for a living was a',['scribe','farmer'],0]]),
  WR('Give your script a name.',['My script is called ______________________.']));
 mo(H,'Topic Test: The Story of Writing (2)',CH('7. Bonus ★ (no marks). True or false? Circle.',[['Paper came before the printing press.',0],['Hieroglyphs were pressed into clay.',1],['Today we can type on phones.',0]],TF));
 mo(G,'An Oasis',CH('True or false? Circle.',[['An oasis has water from under the ground.',0],['Nothing grows at an oasis.',1]],TF));
 mo(G,'Deserts of the World',CN(['camel','snow-capped-mountain'],'A desert does not have to be hot. What makes a desert is <b>very little rain or snow</b>.','Remember'));
 mo(G,'Desert Sums',WP('More sums.',['A toba holds 50 buckets. After rain it has 50. Families use 10 a day. After 2 days {{30}} buckets are left.','4 camels each carry 5 water pots. They carry {{20}} pots.']));
 mo(G,'Topic Test: Deserts of Pakistan (2)',CH('7. Bonus ★ (no marks). Circle the right answer.',[['Which animal has long eyelashes to keep out sand?',['camel','fish'],0],['A ralli quilt is made in',['Sindh','Antarctica'],0]]));
 mo(S,'Crafts and Art',CH('True or false? Circle.',[['Truck art is only grey.',1],['Rallis are made of bright patches.',0]],TF));
 mo(S,'Games and Music',MA('Match.',['polo','bhangra','kabaddi'],['a game on horses','a lively dance','a team game of tagging']));
 mo(S,'Many Cultures, One Pakistan',CH('True or false? Circle.',[['We can share food from other regions.',0],['Being different means we cannot be friends.',1],['All of us are Pakistanis.',0]],TF));
 mo(S,'Culture Fair',CH('Which region? Circle.',[['ajrak and Sindhi topi',['Sindh','Punjab'],0],['sajji',['Balochistan','Sindh'],0],['Shandur polo',['Gilgit-Baltistan','Sindh'],0]]));
 mo(S,'Topic Test: Languages, Dress and Food (2)',CH('7. Bonus ★ (no marks). True or false? Circle.',[['Shalwar kameez is our national dress.',0],['Chapshuro is a cap.',1]],TF));
 mo(C,'Spell Check',CH('Circle the right spelling.',[['',['water','watar'],0],['',['teecher','teacher'],1],['',['happy','hapy'],0]]),
  WR('Type or write this sentence with no mistakes: I liek my skool.',[L]));
 mo(C,'Make an Invitation',BK(['who','what','when','where']),F('Use the words in the box.',['{{who}} is invited','{{what}} is happening','{{when}} it is','{{where}} it is'],2));
 mo(C,'My Poster Plan',CH('Circle yes or no.',[['Should my title be big and bold?',0],['Should I use ten different fonts?',1],['Should I check my spelling before printing?',0]],YN));
 mo(C,'Topic Test: Making Text Look Good (2)',MA('7. Bonus ★ (no marks). Match.',['Ctrl + B','Ctrl + I','Ctrl + U'],['bold','italic','underline']));
 mo(C,'Word Mat: Making Text Look Good',CY('To make a word bold',[['computer-mouse','select it'],['memo','click B'],['check-mark-button','done']]));
});

/* ===================== Grade 3, Week 18 (topic 16): English, Maths, Science, Urdu ===================== */
WEEKLY.push(({addTopic,addPages})=>{
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HOW=WR('How did I do? Write one thing you can do now and one thing to practise.',['I can ______________________________.','I will practise ______________________________.']);
 const L='______________________________________________';
 const TBL=(head,rows,fs)=>NO('<table style="border-collapse:collapse;margin:0 auto;font-size:'+(fs||15)+'px">'+(head?'<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:4px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>':'')+rows.map(r=>'<tr>'+r.map((c,i)=>`<td style="border:1px solid #9aa;padding:4px 10px;text-align:center${i?'':';font-weight:700'}">${c}</td>`).join('')+'</tr>').join('')+'</table>');

 /* ---------- English: Prefixes and suffixes ---------- */
 const E='g3-english',ET='Prefixes and suffixes';
 addTopic(E,TP(ET,"",[
  pg("Root Words, Prefixes and Suffixes","Read the big idea. Then split each word into its parts.","Know that a prefix goes before a root word and a suffix goes after it.",
   CN(["puzzle-piece","link"],"A <b>root word</b> is a word on its own, like <b>help</b>. A <b>prefix</b> is a group of letters added to the <b>start</b> of a root word: <b>un</b>help<b>ful</b>. A <b>suffix</b> is a group of letters added to the <b>end</b>. Prefixes and suffixes change the meaning of a word or the job it does in a sentence.","Building words"),
   TBL(['Prefix','Root word','Suffix','New word'],[['un','kind','','unkind'],['','care','ful','careful'],['re','play','ed','replayed'],['dis','agree','ment','disagreement']]),
   F("Write the root word.",["unhappy → {{happy}}","painter → {{paint}}","rebuild → {{build}}","helpless → {{help}}","kindness → {{kind}}","disobey → {{obey}}","quickly → {{quick}}","preview → {{view}}"],2),
   CH("Is the coloured part a prefix or a suffix? Circle.",[["<b>mis</b>spell",["prefix","suffix"],0],["dark<b>ness</b>",["prefix","suffix"],1],["<b>sub</b>way",["prefix","suffix"],0],["enjoy<b>ment</b>",["prefix","suffix"],1]])),
  pg("Prefixes un-, dis- and mis-","Read the big idea. Then add the right prefix.","Use un-, dis- and mis- to change the meaning of words.",
   CN(["thumbs-down","cross-mark"],"<b>un-</b> and <b>dis-</b> mean <b>not</b> or the opposite: <b>un</b>lock, <b>dis</b>like. <b>mis-</b> means <b>wrongly</b> or <b>badly</b>: to <b>mis</b>spell is to spell wrongly. The spelling of the root word does not change: dis + satisfied = dissatisfied.","Not, opposite, wrongly"),
   BK(["un","dis","mis"]),
   F("Add a prefix from the box.",["{{un}}tidy","{{dis}}appear","{{mis}}behave","{{un}}fair","{{dis}}honest","{{mis}}understand","{{un}}lucky","{{dis}}connect","{{mis}}place","{{un}}able"],2),
   F("Write the word that means...",["not kind: {{unkind}}","to read wrongly: {{misread}}","the opposite of agree: {{disagree}}","not safe: {{unsafe}}"],2)),
  pg("Prefixes re-, pre-, sub- and super-","Read the big idea. Then match each word to its meaning.","Use re-, pre-, sub- and super- and know what they mean.",
   CN(["counterclockwise-arrows-button","down-arrow","up-arrow"],"<b>re-</b> means <b>again</b> or back: <b>re</b>write. <b>pre-</b> means <b>before</b>: <b>pre</b>heat. <b>sub-</b> means <b>under</b> or below: <b>sub</b>marine. <b>super-</b> means <b>above</b> or more than: <b>super</b>market, <b>super</b>star.","Again, before, under, above"),
   MA("Write the letter in the box.",["refill","prepay","subway","superhuman","replay","preview"],["fill again","pay before","a path under the ground","more than human","play again","see before"]),
   BK(["re","pre","sub","super"]),
   F("Add a prefix from the box.",["We had to {{re}}do the test.","The {{sub}}marine dived under the sea.","Ammi {{pre}}heated the oven before baking.","The {{super}}market sells everything.","Please {{re}}tell the story in your own words.","A {{sub}}heading sits under the main title."],1)),
  pg("Prefixes in-, im-, il- and ir-","Read the big idea. Then write the opposite of each word.","Use in-, im-, il- and ir- to mean not.",
   CN(["prohibited"],"These prefixes all mean <b>not</b>. Use <b>im-</b> before words that start with <b>m</b> or <b>p</b>: <b>im</b>possible. Use <b>il-</b> before <b>l</b>: <b>il</b>legal. Use <b>ir-</b> before <b>r</b>: <b>ir</b>regular. Use <b>in-</b> for most other words: <b>in</b>correct.","Four ways to say not"),
   F("Write the opposite.",["correct → {{incorrect}}","possible → {{impossible}}","legal → {{illegal}}","regular → {{irregular}}","patient → {{impatient}}","visible → {{invisible}}","logical → {{illogical}}","responsible → {{irresponsible}}","polite → {{impolite}}","complete → {{incomplete}}"],2),
   CH("Circle the correct spelling.",[["",["imperfect","inperfect"],0],["",["ilregular","irregular"],1],["",["illegible","inlegible"],0],["",["inactive","imactive"],0]])),
  pg("Suffixes -ful and -less","Read the big idea. Then add -ful or -less.","Use -ful and -less to make adjectives.",
   CN(["red-heart","prohibited"],"<b>-ful</b> means <b>full of</b>: care<b>ful</b>, hope<b>ful</b>. <b>-less</b> means <b>without</b>: care<b>less</b>, hope<b>less</b>. The suffix -ful has only <b>one l</b>. If the root ends in a consonant and <b>y</b>, change y to i: beauty → beaut<b>i</b>ful.","Full of and without"),
   F("Add -ful or -less to make the sentence make sense.",["The kitten was so play{{ful}}.","A tree with no leaves is leaf{{less}}.","Thank you for being so help{{ful}}.","The night was cloud{{less}} and full of stars.","Be care{{ful}} with the hot tea.","The broken toy was use{{less}}.","The garden was full of beauti{{ful}} roses.","The brave soldier was fear{{less}}."],1),
   SO("Sort the words.",["full of","without"],["joyful","homeless","colourful","painless","thankful","harmless"],[0,1,0,1,0,1])),
  pg("Suffixes -ness and -ment","Read the big idea. Then make each word into a noun.","Use -ness and -ment to turn words into nouns.",
   CN(["smiling-face-with-smiling-eyes","package"],"<b>-ness</b> turns an adjective into a noun: kind → kind<b>ness</b>, dark → dark<b>ness</b>. <b>-ment</b> turns a verb into a noun: enjoy → enjoy<b>ment</b>, pay → pay<b>ment</b>. If the root ends in consonant + y, change y to i: happy → happ<b>i</b>ness.","Making nouns"),
   F("Add -ness or -ment.",["sad → {{sadness}}","move → {{movement}}","good → {{goodness}}","agree → {{agreement}}","ill → {{illness}}","develop → {{development}}","happy → {{happiness}}","govern → {{government}}","lazy → {{laziness}}","amaze → {{amazement}}"],2),
   BK(["kindness","darkness","payment","excitement"]),
   F("Use a word from the box.",["Thank you for your {{kindness}}.","The torch helped us see in the {{darkness}}.","The children shouted with {{excitement}}.","The shopkeeper took the {{payment}}."],1)),
  pg("Suffixes -er, -est and -ly","Read the big idea. Then add the suffix.","Add -er, -est and -ly with the right spelling.",
   CN(["1st-place-medal","person-running"],"<b>-er</b> and <b>-est</b> compare: tall, tall<b>er</b>, tall<b>est</b>. <b>-er</b> can also mean a person who does something: teach<b>er</b>. <b>-ly</b> often makes an adverb that tells how: quick → quick<b>ly</b>.","Compare and how"),
   TBL(['Word','+ er','+ est'],[['fast','faster','fastest'],['big','bigger','biggest'],['happy','happier','happiest'],['nice','nicer','nicest']]),
   F("Add -er and -est.",["small: {{smaller}}, {{smallest}}","hot: {{hotter}}, {{hottest}}","easy: {{easier}}, {{easiest}}","wide: {{wider}}, {{widest}}"],2),
   F("Add -ly to make an adverb.",["slow → {{slowly}}","soft → {{softly}}","angry → {{angrily}}","careful → {{carefully}}","brave → {{bravely}}","happy → {{happily}}"],3)),
  pg("Spelling Rules for Suffixes","Read the three rules. Then add each suffix.","Use the three main spelling rules for adding suffixes.",
   TBL(['Rule','Example'],[['1. Root ends in e and the suffix starts with a vowel: <b>drop the e</b>','hope + ing = hoping'],['2. Short word ending in one vowel and one consonant: <b>double the last letter</b>','run + ing = running'],['3. Root ends in consonant + y: <b>change y to i</b> (not before -ing)','cry + ed = cried, but crying']],14),
   F("Add the suffix. Use the rules.",["make + ing = {{making}}","stop + ed = {{stopped}}","carry + ed = {{carried}}","swim + er = {{swimmer}}","smile + ing = {{smiling}}","funny + est = {{funniest}}","hop + ing = {{hopping}}","try + ing = {{trying}}","bake + er = {{baker}}","plenty + ful = {{plentiful}}"],2),
   CH("Which rule did you use? Circle.",[["shine → shining",["drop the e","double"],0],["sit → sitting",["double","change y to i"],0],["copy → copied",["change y to i","drop the e"],0]])),
  pg("Word Families","Read the big idea. Then build words from each root.","Build a family of words from one root word.",
   CN(["house","houses"],"A <b>word family</b> is a group of words built from the same root. From <b>help</b> we get help<b>ful</b>, help<b>less</b>, help<b>er</b>, <b>un</b>help<b>ful</b>. Knowing the root helps you work out the meaning of a new word.","One root, many words"),
   F("Build words from the root.",["kind: {{unkind}}, {{kindness}}, {{kindly}}","use: {{useful}}, {{useless}}, {{reuse}}","agree: {{disagree}}, {{agreement}}","play: {{player}}, {{playful}}, {{replay}}","appear: {{disappear}}, {{reappear}}","cover: {{discover}}, {{uncover}}, {{recover}}"],1),
   CH("Which word is NOT in the family? Circle.",[["",["joyful","enjoy","jolly","joyless"],2],["",["happily","unhappy","happen","happiness"],2],["",["painful","painless","paint","painkiller"],2]]),
   WR("Choose a root word of your own. Write three words in its family.",[L])),
  pg("Prefixes and Suffixes in a Story","Read the story. Then answer the questions.","Find prefixes and suffixes in a story and use them in your own writing.",
   PA("<b>The Careless Painter</b><br>Faraz was a cheerful painter, but he was often careless. One morning he repainted Mrs Malik's gate. He was so hopeful of finishing quickly that he forgot to close his paint tin. A playful cat jumped onto the wall and knocked it over! Blue paint spread across the path. Faraz was unhappy, but he did not give up. He carefully cleaned the path until the paint had disappeared. Mrs Malik thanked him for his kindness and gave him a cold drink. From that day Faraz was the most careful painter in the street."),
   F("",["Faraz was cheer{{ful}} but often care{{less}}.","He {{re}}painted the gate.","A play{{ful}} cat knocked over the tin.","He cleaned the path until the paint had {{dis}}appeared.","Mrs Malik thanked him for his kind{{ness}}."],1),
   WR("Find and write two words with a prefix and two with a suffix from the story.",["Prefix: __________ __________ &nbsp; Suffix: __________ __________"]),
   WR("Write two sentences of your own. Use a word with a prefix and a word with a suffix.",[L,L]))],
  "Prefixes and suffixes: children split words into prefix, root word and suffix, use the prefixes un-, dis-, mis-, re-, pre-, sub-, super-, in-, im-, il- and ir-, and the suffixes -ful, -less, -ness, -ment, -er, -est and -ly. They learn three spelling rules for suffixes (drop the e, double the last letter, change y to i) and build word families from one root.",
  ["Pick a root word like kind or happy and see how many words you can build together.","When you meet a long word, cover the prefix and suffix and read the root first.","Check -ful: it always has one l at the end of a word."],
  ["Word hunt: find words with un-, re- or -ful on food packets and signs.","Play prefix ping-pong: say a root word and your child says it with un- or dis-."],
  "Children often write -full with two l's, or forget to change y to i (happyness). Point out the rule each time.",
  ["The Superhero Who Misspelled","Zara wrote a story about a superhero who was fearless and helpful. When she reread it, she found she had misspelled three words! She was not hopeless about it. She rewrote them carefully, and her teacher said the story was wonderful. Ask: Which words in this story have a prefix?"]));
 addPages(E,ET,[
  pg("Prefixes and Suffixes Warm-up ★","Start here if prefixes and suffixes are new. Work with a grown-up.","Add un- and -ful to simple root words.",
   CN(["puzzle-piece"],"<b>un</b> + happy = <b>unhappy</b> (not happy) &nbsp; · &nbsp; help + <b>ful</b> = <b>helpful</b> (full of help)","Two easy ones"),
   F("A. Add un- to make the opposite.",["{{un}}kind","{{un}}lock","{{un}}well","{{un}}tidy","{{un}}fair","{{un}}safe"],2),
   F("B. Add -ful.",["care → {{careful}}","help → {{helpful}}","thank → {{thankful}}","play → {{playful}}"],2),
   CH("C. Circle the root word.",[["unhappy",["un","happy"],1],["helpful",["help","ful"],0],["kindness",["kind","ness"],0],["redo",["re","do"],1]]),
   MA("D. Match each word to its meaning.",["unkind","careful","redo"],["not kind","full of care","do again"])),
  pg("Prefixes and Suffixes Challenge ★★★","Think carefully. Explain your answers.","Reason about word parts, spot spelling mistakes and build new words.",
   CH("A. True or false? Circle.",[["The prefix re- means again.",0],["The suffix -less means full of.",1],["We write impossible, not inpossible.",0],["happy + ness = happyness.",1]],TF),
   F("B. Spot the mistake. Write each word correctly.",["Be carefull! → {{careful}}","She was very hopefull. → {{hopeful}}","He stoped the car. → {{stopped}}","The baby was cryed. → {{cried}}"],2),
   F("C. Use a prefix AND a suffix with each root.",["help → {{unhelpful}}","agree → {{disagreement}}","kind → {{unkindness}}"],1),
   WR("D. Explain why we write illegal and not inlegal.",[L]),
   WR("E. Invent a new word with a prefix and say what it means.",[L])),
  pg("Topic Test: Prefixes and Suffixes (1)","Answer every question. Ask a grown-up to mark the test out of 30.","Check prefixes, suffixes and root words.",
   SC(30,15,24),
   F("1. Write the root word. (4 marks)",["disagree → {{agree}}","sadness → {{sad}}","replayed → {{play}}","careless → {{care}}"],2),
   BK(["un","dis","re","mis","im","pre"]),
   F("2. Add a prefix from the box. (6 marks)",["{{un}}happy","{{dis}}like","{{re}}build","{{mis}}spell","{{im}}possible","{{pre}}view"],3),
   F("3. Add -ful or -less. (4 marks)",["The sky had no clouds. It was cloud{{less}}.","Thank you, you are very help{{ful}}.","A dog with no home is home{{less}}.","The garden was full of colour. It was colour{{ful}}."],1)),
  pg("Topic Test: Prefixes and Suffixes (2)","Answer every question. Add up your marks from both pages.","Check spelling rules, nouns made with suffixes and word families.",
   F("4. Add the suffix. Use the spelling rules. (6 marks)",["hope + ing = {{hoping}}","run + er = {{runner}}","happy + ly = {{happily}}","big + est = {{biggest}}","try + ed = {{tried}}","move + ment = {{movement}}"],2),
   F("5. Turn each word into a noun with -ness or -ment. (4 marks)",["kind → {{kindness}}","enjoy → {{enjoyment}}","dark → {{darkness}}","pay → {{payment}}"],2),
   WR("6. Write a sentence using a word with a prefix and a word with a suffix. (2 marks)",[L]),
   WR("7. Write three words in the family of play. (3 marks)",[L]),
   HOW),
  pg("Word Mat: Prefixes and Suffixes","Keep this mat on the table while you read and write.","Know common prefixes, suffixes, their meanings and the spelling rules.",
   CN(["puzzle-piece","link"],"<b>prefix</b> + <b>root word</b> + <b>suffix</b> → <b>un</b> + <b>help</b> + <b>ful</b> = unhelpful","Word parts"),
   TBL(['Prefix','Means','Example'],[['un-, dis-','not, opposite','unkind, dislike'],['in-, im-, il-, ir-','not','incorrect, impossible, illegal, irregular'],['mis-','wrongly','misspell'],['re-','again, back','rewrite'],['pre-','before','preheat'],['sub-','under','submarine'],['super-','above, more','superstar']],14),
   TBL(['Suffix','Means','Example'],[['-ful','full of','careful'],['-less','without','careless'],['-ness, -ment','makes a noun','kindness, enjoyment'],['-er, -est','compares','taller, tallest'],['-ly','how (adverb)','quickly']],14),
   NO("<b>Spelling rules</b>: hope → hoping (drop the e) · run → running (double) · cry → cried (y to i) · -ful has one l"))]);

 /* ---------- Maths: Decimals: tenths and hundredths ---------- */
 const M='g3-maths',MT='Decimals: tenths and hundredths';
 const BAR=(n,c,w)=>{c=c||10;w=w||24;let s=`<svg width="${c*w+2}" height="${w+2}" style="vertical-align:middle">`;for(let i=0;i<c;i++)s+=`<rect x="${1+i*w}" y="1" width="${w}" height="${w}" fill="${i<n?'#1F7A4C':'#fff'}" stroke="#123B28" stroke-width="1.2"/>`;return s+'</svg>'};
 const HSQ=(n,w)=>{w=w||10;let s=`<svg width="${10*w+2}" height="${10*w+2}" style="vertical-align:middle">`;for(let c=0;c<10;c++)for(let r=0;r<10;r++){const i=c*10+r;s+=`<rect x="${1+c*w}" y="${1+r*w}" width="${w}" height="${w}" fill="${i<n?'#1F7A4C':'#fff'}" stroke="#123B28" stroke-width="0.8"/>`}return s+'</svg>'};
 const NL=(a,b,lab,marks)=>{const W=520,Lf=20,R=20,y=44,n=Math.round((b-a)*10),dx=(W-Lf-R)/n;let s=`<svg viewBox="0 0 ${W} 74" width="${W}" height="74" style="display:block;margin:4px auto;font-family:Lexend,sans-serif"><line x1="${Lf}" y1="${y}" x2="${W-R}" y2="${y}" stroke="#123B28" stroke-width="2"/>`;
  for(let i=0;i<=n;i++){const x=Lf+i*dx,v=+(a+i/10).toFixed(1),big=Math.abs(v-Math.round(v))<1e-9;s+=`<line x1="${x}" y1="${y-(big?10:6)}" x2="${x}" y2="${y+(big?10:6)}" stroke="#123B28" stroke-width="${big?2:1.2}"/>`;if(big||lab)s+=`<text x="${x}" y="${y+26}" font-size="12" text-anchor="middle" fill="#123B28">${v}</text>`}
  (marks||[]).forEach(([v,t])=>{const x=Lf+(v-a)*10*dx;s+=`<text x="${x}" y="${y-24}" font-size="14" font-weight="700" text-anchor="middle" fill="#1F7A4C">${t}</text><path d="M${x} ${y-12} l-5 -7 h10z" fill="#1F7A4C"/>`});return NO(s+'</svg>')};
 addTopic(M,TP(MT,"",[
  pg("Tenths","Read the big idea. Then write each shaded part as a fraction and a decimal.","Know that one tenth is one whole split into 10 equal parts, written 0.1.",
   CN(["chocolate-bar","straight-ruler"],"Split one whole into <b>10 equal parts</b>. Each part is <b>one tenth</b>. We write it as a fraction, <b>1/10</b>, or as a <b>decimal</b>, <b>0.1</b>. The dot is the <b>decimal point</b>. It separates the whole ones from the parts. 3 tenths = 3/10 = 0.3. 10 tenths make 1 whole.","Tenths"),
   F("",[BAR(3)+" &nbsp; {{3}}/10 = {{0.3}}",BAR(7)+" &nbsp; {{7}}/10 = {{0.7}}",BAR(1)+" &nbsp; {{1}}/10 = {{0.1}}",BAR(5)+" &nbsp; {{5}}/10 = {{0.5}}",BAR(9)+" &nbsp; {{9}}/10 = {{0.9}}",BAR(10)+" &nbsp; {{10}}/10 = {{1}}"],1),
   F("Write as a decimal.",["4/10 = {{0.4}}","6/10 = {{0.6}}","2/10 = {{0.2}}","8 tenths = {{0.8}}","1 whole and 3 tenths = {{1.3}}","2 wholes and 5 tenths = {{2.5}}"],3)),
  pg("Tenths on a Number Line","Read the big idea. Then write the number at each arrow.","Place and read tenths on a number line and count in tenths.",
   CN(["straight-ruler"],"Between 0 and 1 there are <b>10 equal jumps</b>. Each jump is <b>0.1</b>. After 0.9 comes <b>1</b>, not 0.10. Between 1 and 2 we count 1.1, 1.2, 1.3 ... 1.9, 2.","Counting in tenths"),
   NL(0,1,true,[[0.3,'A'],[0.6,'B'],[0.8,'C']]),
   F("",["A = {{0.3}}","B = {{0.6}}","C = {{0.8}}"],3),
   NL(1,3,false,[[1.4,'D'],[1.9,'E'],[2.2,'F'],[2.7,'G']]),
   F("",["D = {{1.4}}","E = {{1.9}}","F = {{2.2}}","G = {{2.7}}"],4),
   F("Continue the count.",["0.1, 0.2, 0.3, {{0.4}}, {{0.5}}","0.6, 0.7, 0.8, {{0.9}}, {{1}}","2.4, 2.5, 2.6, {{2.7}}, {{2.8}}","1.0, 0.9, 0.8, {{0.7}}, {{0.6}}"],2)),
  pg("Hundredths","Read the big idea. Then write the shaded part of each hundred square.","Know that one hundredth is one whole split into 100 equal parts, written 0.01.",
   CN(["input-numbers"],"Split one whole into <b>100 equal parts</b>. Each part is <b>one hundredth</b>: 1/100 = <b>0.01</b>. A whole column of 10 small squares is <b>one tenth</b> (0.1). So 0.27 is 2 columns and 7 more squares: 2 tenths and 7 hundredths.","Hundredths"),
   F("",[HSQ(27)+" &nbsp; {{27}}/100 = {{0.27}}",HSQ(50)+" &nbsp; {{50}}/100 = {{0.5}}",HSQ(6)+" &nbsp; {{6}}/100 = {{0.06}}",HSQ(83)+" &nbsp; {{83}}/100 = {{0.83}}",HSQ(40)+" &nbsp; {{40}}/100 = {{0.4}}",HSQ(99)+" &nbsp; {{99}}/100 = {{0.99}}"],2),
   F("Write as a decimal.",["35/100 = {{0.35}}","9/100 = {{0.09}}","70/100 = {{0.7}}","12 hundredths = {{0.12}}"],2)),
  pg("Place Value with Decimals","Read the place value chart. Then answer the questions.","Know the value of ones, tenths and hundredths digits.",
   CN(["input-numbers","straight-ruler"],"Digits after the decimal point are worth less than one. The first place after the point is <b>tenths</b>. The second place is <b>hundredths</b>. In <b>3.47</b> the 3 is 3 ones, the 4 is 4 tenths (0.4) and the 7 is 7 hundredths (0.07).","Places after the point"),
   TBL(['Number','Tens','Ones','.','Tenths','Hundredths'],[['3.47','','3','.','4','7'],['25.6','2','5','.','6',''],['0.08','','0','.','0','8'],['14.39','1','4','.','3','9']],15),
   F("Fill in.",["5.26 = {{5}} ones, {{2}} tenths and {{6}} hundredths","8.4 = {{8}} ones and {{4}} tenths","0.71 = {{7}} tenths and {{1}} hundredth"],1),
   F("What is the value of the underlined digit?",["4.<u>6</u>2 → {{0.6}}","7.3<u>9</u> → {{0.09}}","<u>2</u>8.5 → {{20}}","0.<u>4</u>4 → {{0.4}}","6.1<u>5</u> → {{0.05}}","<u>9</u>.07 → {{9}}"],3),
   F("Write the number.",["4 + 0.3 + 0.05 = {{4.35}}","2 ones, 8 tenths, 1 hundredth = {{2.81}}","10 + 6 + 0.9 = {{16.9}}","7 tenths and 3 hundredths = {{0.73}}"],2)),
  pg("Fractions and Decimals","Read the big idea. Then match each fraction to its decimal.","Know the decimals for halves, quarters, tenths and hundredths.",
   CN(["pie","chocolate-bar"],"Some fractions are worth learning by heart: <b>1/2 = 0.5</b> (5 tenths), <b>1/4 = 0.25</b> (25 hundredths) and <b>3/4 = 0.75</b>. Any number of tenths or hundredths can be written straight away: 7/10 = 0.7 and 7/100 = 0.07.","Fraction facts"),
   F("",[HSQ(25)+" 1/4 = {{0.25}}",HSQ(50)+" 1/2 = {{0.5}}",HSQ(75)+" 3/4 = {{0.75}}"],3),
   MA("Write the letter in the box.",["1/2","1/4","3/4","3/10","3/100"],["0.5","0.25","0.75","0.3","0.03"]),
   F("Write as a fraction.",["0.9 = {{9}}/10","0.13 = {{13}}/100","0.5 = 1/{{2}}","0.25 = 1/{{4}}","0.07 = {{7}}/100","0.75 = {{3}}/4"],3),
   CH("True or false? Circle.",[["0.4 is the same as 4/100.",1]],TF)),
  pg("Comparing and Ordering Decimals","Read the big idea. Then compare and order the decimals.","Compare and order numbers with one or two decimal places.",
   CN(["balance-scale"],"Compare decimals like whole numbers, <b>place by place from the left</b>. First compare the ones, then the tenths, then the hundredths. 0.6 and 0.45: the tenths are 6 and 4, so <b>0.6 &gt; 0.45</b>. Tip: write 0.6 as 0.60 so both have two places.","Biggest place first"),
   F("Write &lt;, &gt; or =.",["0.7 {{>}} 0.4","0.3 {{<}} 0.31","1.5 {{>}} 1.05","0.8 {{=}} 0.80","2.09 {{<}} 2.9","0.62 {{>}} 0.26","3.4 {{<}} 4.3","0.5 {{=}} 0.50"],4),
   F("Order from smallest to largest.",["0.6, 0.2, 0.9, 0.4 → {{0.2}}, {{0.4}}, {{0.6}}, {{0.9}}","1.3, 0.8, 1.03, 1.1 → {{0.8}}, {{1.03}}, {{1.1}}, {{1.3}}","0.45, 0.5, 0.05, 0.54 → {{0.05}}, {{0.45}}, {{0.5}}, {{0.54}}"],1),
   CH("Circle the largest.",[["",["0.19","0.9","0.091"],1],["",["2.5","2.45","2.05"],0],["",["0.7","0.67","0.07"],0]])),
  pg("Dividing by 10 and 100","Read the big idea. Then divide.","Divide one- and two-digit numbers by 10 and 100.",
   CN(["right-arrow"],"When we <b>divide by 10</b>, every digit moves <b>one place to the right</b> and gets 10 times smaller: 7 ÷ 10 = 0.7, 34 ÷ 10 = 3.4. When we <b>divide by 100</b>, every digit moves <b>two places</b> to the right: 7 ÷ 100 = 0.07, 34 ÷ 100 = 0.34.","Digits move right"),
   TBL(['Number','÷ 10','÷ 100'],[['5','0.5','0.05'],['20','2','0.2'],['36','3.6','0.36'],['80','8','0.8']],15),
   F("Divide by 10.",["8 ÷ 10 = {{0.8}}","3 ÷ 10 = {{0.3}}","45 ÷ 10 = {{4.5}}","61 ÷ 10 = {{6.1}}","70 ÷ 10 = {{7}}","19 ÷ 10 = {{1.9}}"],3),
   F("Divide by 100.",["4 ÷ 100 = {{0.04}}","9 ÷ 100 = {{0.09}}","25 ÷ 100 = {{0.25}}","68 ÷ 100 = {{0.68}}","50 ÷ 100 = {{0.5}}","13 ÷ 100 = {{0.13}}"],3),
   F("Find the missing number.",["{{6}} ÷ 10 = 0.6","{{52}} ÷ 100 = 0.52","27 ÷ {{10}} = 2.7","3 ÷ {{100}} = 0.03"],2)),
  pg("Rounding Decimals","Read the big idea. Then round each number to the nearest whole number.","Round a number with one decimal place to the nearest whole number.",
   CN(["straight-ruler","thinking-face"],"To round to the nearest whole number, look at the <b>tenths</b> digit. If it is <b>4 or less</b>, round down: 3.4 → 3. If it is <b>5 or more</b>, round up: 3.5 → 4, 3.8 → 4. On a number line, find which whole number is closer.","Look at the tenths"),
   NL(3,5,false,[[3.2,'A'],[3.7,'B'],[4.5,'C'],[4.1,'D']]),
   F("",["A = 3.2 rounds to {{3}}","B = 3.7 rounds to {{4}}","C = 4.5 rounds to {{5}}","D = 4.1 rounds to {{4}}"],2),
   F("Round to the nearest whole number.",["2.6 → {{3}}","5.3 → {{5}}","8.5 → {{9}}","1.9 → {{2}}","6.4 → {{6}}","9.7 → {{10}}","12.2 → {{12}}","0.8 → {{1}}"],4),
   WP("",["A ribbon is 4.6 m long. To the nearest metre it is {{5}} m.","A baby weighs 3.4 kg. To the nearest kilogram she weighs {{3}} kg."])),
  pg("Decimals in Measures","Read the big idea. Then change between units.","Use decimals to write lengths, masses and amounts.",
   CN(["straight-ruler","balance-scale"],"Decimals are used for measures. <b>1 m = 100 cm</b>, so 1 cm = 0.01 m and 1.25 m = 1 m 25 cm = 125 cm. <b>1 cm = 10 mm</b>, so 4.5 cm = 45 mm. Half a kilogram is <b>0.5 kg</b> = 500 g. Half a litre is <b>0.5 L</b> = 500 ml.","Measures"),
   F("Change to centimetres.",["1.5 m = {{150}} cm","2.75 m = {{275}} cm","0.6 m = {{60}} cm","3.08 m = {{308}} cm"],2),
   F("Change to metres.",["120 cm = {{1.2}} m","245 cm = {{2.45}} m","90 cm = {{0.9}} m","305 cm = {{3.05}} m"],2),
   F("Change to millimetres.",["2.5 cm = {{25}} mm","6.1 cm = {{61}} mm","0.8 cm = {{8}} mm","10.3 cm = {{103}} mm"],2),
   CH("Circle the longer length.",[["",["1.4 m","104 cm"],0],["",["0.5 m","55 cm"],1],["",["3.2 cm","30 mm"],0]])),
  pg("Decimal Word Problems","Read each problem. Show your working.","Solve problems with tenths and hundredths.",
   WP("",["Hira ran 0.4 km in the morning and 0.5 km in the evening. She ran {{0.9}} km altogether.","A jug has 1.5 litres of juice. Omar pours out 0.5 litres. {{1}} litre is left.","A pencil is 12.4 cm long. Zain sharpens it and it becomes 11.9 cm. It is {{0.5}} cm shorter.","A plank is 30 m long. It is cut into 10 equal pieces. Each piece is {{3}} m long.","A 7 m rope is cut into 10 equal parts. Each part is {{0.7}} m long.","Ali's jump was 1.35 m. Sara's jump was 1.53 m. {{Sara}} jumped further.","A bag of rice weighs 2.5 kg. To the nearest kg that is about {{3}} kg.","Bilal shaded 0.3 of a grid and Amna shaded 0.45. {{Amna}} shaded more."]),
   WR("Write your own decimal word problem for a friend.",[L,L]))],
  "Decimals: tenths and hundredths. Children learn that a tenth is one whole split into 10 equal parts (0.1) and a hundredth is one split into 100 parts (0.01). They read and place decimals on number lines, use a place value chart, match fractions to decimals (1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75), compare and order decimals, divide by 10 and 100, round to the nearest whole number and use decimals in measures.",
  ["Look at a ruler together: count in tenths of a centimetre (millimetres).","Read decimals aloud as 'three point four', not 'three point forty'.","Compare decimals place by place from the left, like whole numbers."],
  ["Measure family members in metres and centimetres and write the height as a decimal: 1.32 m.","Find decimals on a petrol pump, a weighing scale or a thermometer."],
  "Children often think 0.45 is bigger than 0.6 because 45 is bigger than 6. Write 0.6 as 0.60 to show it is 60 hundredths.",
  ["The Running Race","On sports day Sara ran 100 m in 18.4 seconds. Her friend Hamza ran it in 18.9 seconds. 'I won by five tenths of a second!' said Sara. Their teacher wrote the times on the board and rounded them: 18 seconds and 19 seconds. Ask: Who was faster, and by how much?"]));
 addPages(M,MT,[
  pg("Decimals Warm-up ★","Start here if decimals are new. Count the parts with a grown-up.","Read tenths from pictures and count in tenths.",
   CN(["chocolate-bar"],"A bar of 10 pieces. Each piece is <b>one tenth</b> = <b>0.1</b>. "+BAR(4)+" 4 pieces shaded = <b>0.4</b>.","Tenths"),
   F("A. How many tenths are shaded? Write the decimal.",[BAR(2)+" {{0.2}}",BAR(6)+" {{0.6}}",BAR(8)+" {{0.8}}",BAR(5)+" {{0.5}}"],2),
   F("B. Count on in tenths.",["0.1, 0.2, {{0.3}}, {{0.4}}","0.5, 0.6, {{0.7}}, {{0.8}}"],2),
   CH("C. Circle the bigger number.",[["",["0.3","0.7"],1],["",["0.9","0.1"],0],["",["0.5","0.4"],0],["",["0.2","0.6"],1]]),
   F("D. Write as a decimal.",["3/10 = {{0.3}}","9/10 = {{0.9}}","1/2 = {{0.5}}"],3)),
  pg("Decimals Challenge ★★★","Think carefully. Explain your reasoning.","Reason about decimals, spot mistakes and solve puzzles.",
   CH("A. True or false? Circle.",[["0.45 is bigger than 0.6.",1],["0.7 = 0.70",0],["36 ÷ 100 = 3.6",1],["1/4 = 0.25",0]],TF),
   F("B. Spot the mistake. Write the right answer.",["Ali says 0.9 + 0.1 = 0.10. It is {{1}}.","Sara says 5 ÷ 100 = 0.5. It is {{0.05}}.","Omar says 3.08 is 3 ones and 8 tenths. It is 3 ones and 8 {{hundredths}}."],1),
   F("C. Puzzles.",["I am between 2 and 3. My tenths digit is 4 and my hundredths digit is double that. I am {{2.48}}.","I round to 6. My tenths digit is 3 more than my ones digit. I am {{5.8}}."],1),
   WR("D. Explain which is bigger, 0.5 or 0.49, and how you know.",[L,L]),
   F("E. Order from largest to smallest.",["0.8, 0.08, 0.88, 0.18 → {{0.88}}, {{0.8}}, {{0.18}}, {{0.08}}"],1)),
  pg("Topic Test: Decimals (1)","Answer every question. Ask a grown-up to mark the test out of 30.","Check tenths, hundredths and place value.",
   SC(30,15,24),
   F("1. Write the shaded part as a decimal. (4 marks)",[BAR(7)+" {{0.7}}",BAR(3)+" {{0.3}}",HSQ(45,8)+" {{0.45}}",HSQ(9,8)+" {{0.09}}"],2),
   NL(0,1,true,[[0.2,'A'],[0.5,'B'],[0.9,'C']]),
   F("2. Write the number at each arrow. (3 marks)",["A = {{0.2}}","B = {{0.5}}","C = {{0.9}}"],3),
   F("3. Fill in. (4 marks)",["6.38 = 6 ones, {{3}} tenths, {{8}} hundredths","The value of 7 in 2.57 is {{0.07}}","5 + 0.4 + 0.02 = {{5.42}}"],1),
   F("4. Write as a decimal. (4 marks)",["1/2 = {{0.5}}","3/4 = {{0.75}}","9/100 = {{0.09}}","6/10 = {{0.6}}"],4)),
  pg("Topic Test: Decimals (2)","Answer every question. Add up your marks from both pages.","Check comparing, dividing by 10 and 100, rounding and problems.",
   F("5. Write &lt;, &gt; or =. (4 marks)",["0.4 {{<}} 0.6","0.9 {{>}} 0.19","2.5 {{=}} 2.50","1.07 {{<}} 1.7"],4),
   F("6. Divide. (4 marks)",["9 ÷ 10 = {{0.9}}","56 ÷ 10 = {{5.6}}","3 ÷ 100 = {{0.03}}","47 ÷ 100 = {{0.47}}"],4),
   F("7. Round to the nearest whole number. (3 marks)",["4.3 → {{4}}","7.5 → {{8}}","9.8 → {{10}}"],3),
   WP("8. Word problems. (4 marks: 2 each)",["A rope is 2.45 m long. That is {{245}} cm.","Zara drank 0.3 L of milk and 0.4 L of water. She drank {{0.7}} L."]),
   HOW),
  pg("Word Mat: Decimals","Keep this mat on the table. Use it to check your work.","Know tenths, hundredths, place value and key fraction and decimal facts.",
   CN(["input-numbers"],"<b>1 whole = 10 tenths = 100 hundredths</b>. The <b>decimal point</b> separates ones from parts of one.","Decimals"),
   TBL(['Tens','Ones','.','Tenths','Hundredths'],[['1','4','.','3','9']],16),
   NO("<b>14.39</b> = 10 + 4 + 0.3 + 0.09 &nbsp; · &nbsp; "+BAR(3)+" = 0.3 &nbsp; "+HSQ(39,7)+" = 0.39"),
   TBL(['Fraction','Decimal'],[['1/10','0.1'],['1/100','0.01'],['1/2','0.5'],['1/4','0.25'],['3/4','0.75']],15),
   NL(0,1,true,[]),
   NO("<b>÷ 10</b>: digits move 1 place right (34 → 3.4) · <b>÷ 100</b>: 2 places right (34 → 0.34) · <b>Rounding</b>: tenths 5 or more, round up"))]);

 /* ---------- Science: Grouping living things ---------- */
 const S='g3-science',ST='Grouping living things';
 const VG=['mammal','bird','fish','reptile','amphibian'];
 const KEY=(rows)=>NO('<table style="border-collapse:collapse;margin:0 auto;font-size:14px">'+rows.map(([n,q,y,no])=>`<tr><td style="border:1px solid #9aa;padding:4px 8px;font-weight:700;background:#FFF3D1">${n}</td><td style="border:1px solid #9aa;padding:4px 8px;text-align:left">${q}</td><td style="border:1px solid #9aa;padding:4px 8px">Yes → ${y}</td><td style="border:1px solid #9aa;padding:4px 8px">No → ${no}</td></tr>`).join('')+'</table>');
 addTopic(S,TP(ST,"",[
  pg("Why Do We Group Living Things?","Read the big idea. Then sort the living things.","Know that scientists sort living things into groups by what they have in common.",
   CN(["magnifying-glass-tilted-right","scientist"],"There are millions of kinds of living things. To study them, scientists <b>classify</b> them: they put living things that are alike into the same <b>group</b>. The two biggest groups we see around us are <b>plants</b> and <b>animals</b>. Plants make their own food using sunlight. Animals must eat other living things.","Classifying"),
   SO("Plant or animal?",["plant","animal"],["rose","sparrow","wheat","goat","cactus","butterfly","mango tree","earthworm"],[0,1,0,1,0,1,0,1]),
   CH("True or false? Circle.",[["All living things grow and need food or energy.",0],["A mushroom is an animal.",1],["Plants make their own food using sunlight.",0]],TF),
   F("Fill in.",["Putting living things into groups is called {{classifying}}.","Living things in the same group are {{alike}} in some way."],1)),
  pg("Vertebrates and Invertebrates","Read the big idea. Then sort the animals.","Sort animals into vertebrates (with a backbone) and invertebrates (without).",
   CN(["bone","snail"],"Animals can be split into two big groups. <b>Vertebrates</b> have a <b>backbone</b> inside their body, like us. <b>Invertebrates</b> have <b>no backbone</b>. Some invertebrates have a hard shell or a hard outer skin to protect them, like a snail or a beetle. Most animals on Earth are invertebrates.","With or without a backbone"),
   SO("",["vertebrate","invertebrate"],["cat","ant","eagle","spider","shark","earthworm","frog","snail","lizard","octopus"],[0,1,0,1,0,1,0,1,0,1]),
   CP("Does it have a backbone? Circle.",[["horse","horse",0],["lady-beetle","ladybird",1],["crocodile","crocodile",0],["butterfly","butterfly",1]],YN)),
  pg("Mammals and Birds","Read the big idea. Then answer the questions.","Know the main features of mammals and birds.",
   CN(["cow","eagle"],"<b>Mammals</b> have <b>hair or fur</b>, breathe air with lungs and most give birth to live babies. Mother mammals feed their babies on <b>milk</b>. Whales and bats are mammals too. <b>Birds</b> have <b>feathers</b>, a <b>beak</b> and two wings. They lay eggs with hard shells. Not all birds can fly: penguins and ostriches cannot.","Mammals and birds"),
   SO("Mammal or bird?",["mammal","bird"],["goat","parrot","whale","penguin","bat","peacock","camel","owl"],[0,1,0,1,0,1,0,1]),
   F("Fill in.",["Mammals have {{hair}} or fur.","Mother mammals feed their babies on {{milk}}.","A bat is a {{mammal}}, not a bird."],1),
   CH("Circle the odd one out.",[["",["cow","dog","sparrow","lion"],2],["",["crow","bat","pigeon","eagle"],1]])),
  pg("Fish, Reptiles and Amphibians","Read the big idea. Then match each group to its features.","Know the main features of fish, reptiles and amphibians.",
   CN(["fish","lizard","frog"],"<b>Fish</b> live in water, breathe with <b>gills</b>, have scales and fins. <b>Reptiles</b> have <b>dry, scaly skin</b> and lay eggs on land, like snakes, lizards, turtles and crocodiles. <b>Amphibians</b> have <b>smooth, moist skin</b>. They start life in water with gills (a tadpole) and most adults live on land and breathe with lungs, like frogs and toads.","Three more groups"),
   MA("Write the letter in the box.",["fish","reptile","amphibian","mammal","bird"],["gills, scales and fins","dry scaly skin, eggs on land","moist skin, starts life in water","hair or fur, feeds babies milk","feathers, beak and wings"]),
   SO("Which group?",["fish","reptile","amphibian"],["shark","snake","frog","tuna","turtle","toad","crocodile","goldfish"],[0,1,2,0,1,2,1,0])),
  pg("Invertebrates","Read the big idea. Then answer the questions.","Know some groups of invertebrates: insects, spiders, worms and snails.",
   CN(["ant","spider","worm"],"<b>Insects</b> have <b>6 legs</b> and <b>3 body parts</b> (head, thorax, abdomen). Many have wings, like bees and butterflies. <b>Spiders</b> have <b>8 legs</b> and <b>2 body parts</b>, and no wings, so a spider is not an insect. <b>Worms</b> have long soft bodies and no legs. <b>Snails</b> have a soft body and a hard shell.","Animals without backbones"),
   SO("Sort the invertebrates.",["insect","spider","worm","snail"],["ant","tarantula","earthworm","garden snail","bee","house spider","grasshopper","mosquito"],[0,1,2,3,0,1,0,0]),
   F("Fill in.",["An insect has {{6}} legs.","A spider has {{8}} legs.","An insect has {{3}} body parts.","A spider has {{2}} body parts.","A {{snail}} carries its shell on its back."],1)),
  pg("Grouping Plants","Read the big idea. Then sort the plants.","Sort plants into flowering and non-flowering plants.",
   CN(["sunflower","evergreen-tree"],"Plants can be grouped too. <b>Flowering plants</b> grow flowers, which make <b>seeds</b>, often inside fruits: roses, mango trees, wheat and grass. <b>Non-flowering plants</b> never grow flowers. <b>Ferns</b> and <b>mosses</b> grow from tiny <b>spores</b>. <b>Pine trees</b> make seeds inside <b>cones</b>.","Flowers or not"),
   SO("",["flowering","non-flowering"],["rose","fern","sunflower","moss","mango tree","pine tree","wheat","jasmine"],[0,1,0,1,0,1,0,0]),
   F("Fill in.",["Flowers make {{seeds}}.","Ferns and mosses grow from {{spores}}.","A pine tree makes its seeds in {{cones}}."],1),
   CH("Circle.",[["The national flower of Pakistan is jasmine. It is",["flowering","non-flowering"],0]])),
  pg("Using a Key","Read the key. Use it to name each animal.","Use a yes or no key to identify living things.",
   CN(["magnifying-glass-tilted-left","key"],"A <b>classification key</b> is a set of <b>yes or no questions</b>. Start at question 1. Answer it, then follow the arrow to the next question, until you reach a name. Good key questions are about things you can <b>see</b>, like legs, wings or a shell.","Keys"),
   KEY([['1','Does it have legs?','go to 2','go to 4'],['2','Does it have more than 6 legs?','spider','go to 3'],['3','Does it have wings?','butterfly','ant'],['4','Does it have a shell?','snail','earthworm']]),
   F("Use the key. Name each animal.",["I have 6 legs and no wings. I am an {{ant}}.","I have no legs and a shell. I am a {{snail}}.","I have 8 legs. I am a {{spider}}.","I have no legs and no shell. I am an {{earthworm}}.","I have 6 legs and wings. I am a {{butterfly}}."],1),
   CH("Which is a good key question? Circle.",[["",["Does it have wings?","Is it pretty?"],0],["",["Is it my favourite?","Does it have fur?"],1]])),
  pg("Make Your Own Key","Read the animals. Finish the key so it names every animal.","Write yes or no questions to make a classification key.",
   CN(["eagle","penguin","fish","cat"],"Our four animals: the <b>eagle</b> has feathers and can fly. The <b>penguin</b> has feathers but cannot fly. The <b>fish</b> has scales and lives in water. The <b>cat</b> has fur and lives on land. Read the key below and see how each question splits the animals into two smaller groups.","Example key"),
   KEY([['1','Does it have feathers?','go to 2','go to 3'],['2','Can it fly?','eagle','penguin'],['3','Does it live in water?','fish','cat']]),
   WR("Now make a key for these four: frog, snake, cow, sparrow. Write question 1 and the next questions.",["1. ____________________________? Yes → ______ No → ______","2. ____________________________? Yes → ______ No → ______","3. ____________________________? Yes → ______ No → ______"]),
   CH("Circle yes or no.",[["Should every question have only yes or no answers?",0],["Should the key end with a name for every animal?",0],["Is 'Is it big?' a good question?",1]],YN)),
  pg("Animals of Pakistan","Read about each animal. Write its group.","Classify animals found in Pakistan.",
   NO("<b>Markhor</b>: our national animal, a wild goat with spiral horns and a hairy coat · <b>Chukar</b>: our national bird, a partridge with feathers and a red beak · <b>Indus river dolphin</b>: a nearly blind dolphin that breathes air and feeds its calf milk · <b>Mugger</b>: a crocodile with scaly skin in Sindh's lakes · <b>Mahseer</b>: a big river fish with gills and scales · <b>Indus valley toad</b>: lays eggs in water, has moist skin"),
   F("Write mammal, bird, fish, reptile or amphibian.",["markhor: {{mammal}}","chukar: {{bird}}","Indus river dolphin: {{mammal}}","mugger crocodile: {{reptile}}","mahseer: {{fish}}","Indus valley toad: {{amphibian}}","snow leopard: {{mammal}}","cobra: {{reptile}}"],2),
   CH("Circle.",[["The Indus river dolphin breathes with",["lungs","gills"],0],["The markhor has a backbone. It is a",["vertebrate","invertebrate"],0],["Why is the dolphin not a fish?",["it breathes air and feeds its calf milk","it lives in water"],0]])),
  pg("Minibeast Hunt","Read about Class 3's hunt. Answer the questions. Then plan your own hunt.","Record and classify invertebrates found in a habitat.",
   NO("Class 3 looked under stones and leaves in the school garden and kept a tally:"),
   TBL(['Minibeast','Legs','Number found'],[['ant','6','14'],['woodlouse','14','9'],['earthworm','0','6'],['spider','8','4'],['snail','0','3'],['beetle','6','5']],15),
   F("",["They found {{41}} minibeasts altogether.","The most common minibeast was the {{ant}}.","{{2}} kinds of insect were found: ant and {{beetle}}.","{{9}} minibeasts had no legs."],1),
   CH("True or false? Circle.",[["A woodlouse is an insect.",1],["All the minibeasts are invertebrates.",0]],TF),
   WR("Plan your hunt. Where will you look and how will you keep the minibeasts safe?",[L,L]))],
  "Grouping living things: children learn why scientists classify living things, sort plants from animals, vertebrates from invertebrates, and learn the five vertebrate groups (mammals, birds, fish, reptiles, amphibians) and some invertebrate groups (insects, spiders, worms, snails). They group plants into flowering and non-flowering, use and write yes or no classification keys and classify animals of Pakistan.",
  ["Name an animal and ask: Does it have a backbone? Which group is it in?","Count the legs on minibeasts in the garden: 6 legs means insect, 8 means spider.","Make up yes or no questions about animals at the zoo or in a book."],
  ["Sort toy animals or picture cards into the five vertebrate groups.","Go on a minibeast hunt under stones and leaves, then put every creature back gently."],
  "Children often think whales and dolphins are fish and spiders are insects. Ask: How does it breathe? How many legs does it have?",
  ["The Mystery Visitor","One morning a strange creature sat on Hamza's window sill. 'Is it an insect?' asked his sister. Hamza counted: eight legs and two body parts. 'No, it's a spider!' he said. Abbu smiled. 'Good scientists look carefully before they name something.' Ask: How did Hamza know it was not an insect?"]));
 addPages(S,ST,[
  pg("Grouping Living Things Warm-up ★","Start here if grouping is new. Talk about each picture with a grown-up.","Sort animals by simple features.",
   CN(["cow","eagle","fish"],"Fur → <b>mammal</b> · Feathers → <b>bird</b> · Gills and fins → <b>fish</b>","Look for clues"),
   CP("A. Does it have feathers? Circle.",[["parrot","parrot",0],["dog","dog",1],["duck","duck",0],["cat","cat",1]],YN),
   SO("B. Sort the animals.",["fur","feathers","scales and fins"],["goat","hen","fish","rabbit","crow","shark"],[0,1,2,0,1,2]),
   F("C. Count the legs.",["An ant has {{6}} legs.","A spider has {{8}} legs.","A cow has {{4}} legs."],1),
   CH("D. Circle.",[["We have a backbone. We are",["vertebrates","invertebrates"],0]])),
  pg("Grouping Living Things Challenge ★★★","Think like a scientist. Explain your answers.","Reason about classification, spot mistakes and use keys.",
   CH("A. True or false? Circle.",[["A bat is a bird because it flies.",1],["A penguin is a bird even though it cannot fly.",0],["A spider is an insect.",1],["A frog starts life breathing with gills.",0]],TF),
   F("B. Spot the mistake. Write the right group.",["A whale is a fish. → {{mammal}}","A snake is an amphibian. → {{reptile}}","A fern is a flowering plant. → {{non-flowering}}"],1),
   WR("C. A dolphin and a shark both live in the sea and have fins. Explain why they are in different groups.",[L,L]),
   WR("D. Write a key question that splits a bee from a spider.",[L]),
   CH("E. Which animal am I? I have scales, I breathe air and I lay eggs on land.",[["",["crocodile","tuna","frog"],0]])),
  pg("Topic Test: Grouping Living Things (1)","Answer every question. Ask a grown-up to mark the test out of 30.","Check vertebrates, invertebrates and the vertebrate groups.",
   SC(30,15,24),
   SO("1. Vertebrate or invertebrate? (6 marks)",["vertebrate","invertebrate"],["lion","beetle","pigeon","earthworm","shark","snail"],[0,1,0,1,0,1]),
   MA("2. Match each group to its feature. (5 marks)",["mammal","bird","fish","reptile","amphibian"],["fur and milk for babies","feathers and a beak","gills and fins","dry scaly skin","moist skin, starts life in water"]),
   F("3. Write the group. (4 marks)",["eagle: {{bird}}","frog: {{amphibian}}","goat: {{mammal}}","turtle: {{reptile}}"],2)),
  pg("Topic Test: Grouping Living Things (2)","Answer every question. Add up your marks from both pages.","Check invertebrates, plants and keys.",
   F("4. Fill in. (4 marks)",["An insect has {{6}} legs and {{3}} body parts.","A spider has {{8}} legs and {{2}} body parts."],1),
   SO("5. Flowering or non-flowering? (4 marks)",["flowering","non-flowering"],["rose","moss","wheat","fern"],[0,1,0,1]),
   KEY([['1','Does it have fur?','go to 2','sparrow'],['2','Does it live in water?','dolphin','camel']]),
   F("6. Use the key. (3 marks)",["I have fur and live in water. I am a {{dolphin}}.","I have no fur. I am a {{sparrow}}.","I have fur and live on land. I am a {{camel}}."],1),
   WR("7. Give two reasons why a whale is a mammal. (4 marks)",[L]),
   HOW),
  pg("Word Mat: Grouping Living Things","Keep this mat on the table. Use it to check groups.","Know the vertebrate and invertebrate groups and key words.",
   CN(["bone","magnifying-glass-tilted-right"],"<b>Vertebrates</b> have a backbone. <b>Invertebrates</b> do not.","Two big groups"),
   TBL(['Group','Body covering','How it breathes','Babies','Examples'],[['mammal','hair or fur','lungs','live young, fed on milk','goat, whale, bat'],['bird','feathers','lungs','eggs with hard shells','chukar, penguin'],['fish','scales','gills','eggs in water','mahseer, shark'],['reptile','dry scales','lungs','eggs on land','cobra, mugger'],['amphibian','moist skin','gills, then lungs','eggs in water','frog, toad']],13),
   TBL(['Invertebrate','Legs','Body parts'],[['insect','6','3'],['spider','8','2'],['worm','0','long, soft'],['snail','0','soft, with a shell']],14),
   NO("<b>Plants</b>: flowering (rose, wheat, mango) · non-flowering (fern, moss, pine)"),
   BK(['classify','group','vertebrate','invertebrate','mammal','bird','fish','reptile','amphibian','insect','key']))]);

 /* ---------- Urdu: مذکر اور مؤنث (masculine and feminine) ---------- */
 const U='g3-urdu',UT='مذکر اور مؤنث';
 const USC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const UHOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔']);
 const UL='______________________________________';
 const MF=['مذکر','مؤنث'];
 const UT2=(head,rows)=>NO('<table style="border-collapse:collapse;margin:0 auto;font-size:18px" dir="rtl"><tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:4px 12px;background:#FFF3D1">${h}</th>`).join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:4px 12px;text-align:center">${c}</td>`).join('')+'</tr>').join('')+'</table>');
 addTopic(U,TP(UT,"Masculine and feminine",[
  pg("مذکر اور مؤنث کیا ہیں؟|What are masculine and feminine?","بڑا خیال پڑھیں۔ پھر ہر تصویر کے لیے مذکر یا مؤنث لکھیں۔","Know that every Urdu noun is masculine (مذکر) or feminine (مؤنث).",
   CN(["boy","girl","lion"],"جو اسم <b>نر</b> کے لیے بولا جائے اسے <b>مذکر</b> کہتے ہیں، جیسے: لڑکا، شیر، باپ۔ جو اسم <b>مادہ</b> کے لیے بولا جائے اسے <b>مؤنث</b> کہتے ہیں، جیسے: لڑکی، شیرنی، ماں۔ اردو میں چیزوں کے نام بھی مذکر یا مؤنث ہوتے ہیں، جیسے: بستہ مذکر ہے اور کتاب مؤنث ہے۔","مذکر اور مؤنث"),
   FP("ہر تصویر کے لیے مذکر یا مؤنث لکھیں۔",[["boy","لڑکا: {{مذکر}}"],["girl","لڑکی: {{مؤنث}}"],["rooster","مرغا: {{مذکر}}"],["chicken","مرغی: {{مؤنث}}"]],2),
   SO("لفظوں کو صحیح خانے میں لکھیں۔",MF,["بیٹا","بیٹی","بھائی","بہن","چچا","چچی"],[0,1,0,1,0,1])),
  pg("رشتوں کے جوڑے|Family pairs","مذکر کو اس کے مؤنث سے ملائیں۔ پھر خالی جگہ پُر کریں۔","Know the masculine and feminine forms of family words.",
   MA("خانے میں حرف لکھیں۔",["باپ","بھائی","بیٹا","دادا","نانا","چچا","ماموں","خالو"],["ماں","بہن","بیٹی","دادی","نانی","چچی","ممانی","خالہ"]),
   F("مؤنث لکھیں۔",["لڑکا: {{لڑکی}}","بادشاہ: {{ملکہ}}","استاد: {{استانی}}","دولہا: {{دلہن}}","پوتا: {{پوتی}}","بھتیجا: {{بھتیجی}}"],2,1),
   F("مذکر لکھیں۔",["عورت: {{مرد}}","ماں: {{باپ}}","بہن: {{بھائی}}","نانی: {{نانا}}"],2,1)),
  pg("جانوروں کے جوڑے|Animal pairs","تصویر دیکھیں۔ ہر جانور کا مؤنث لکھیں۔","Know the feminine forms of animal names.",
   BK(["شیرنی","گھوڑی","بکری","مورنی","اونٹنی","ہتھنی","بندریا","گائے"]),
   FP("",[["lion","شیر: {{شیرنی}}"],["horse","گھوڑا: {{گھوڑی}}"],["goat","بکرا: {{بکری}}"],["peacock","مور: {{مورنی}}"],["camel","اونٹ: {{اونٹنی}}"],["elephant","ہاتھی: {{ہتھنی}}"],["monkey","بندر: {{بندریا}}"],["ox","بیل: {{گائے}}"]],2),
   CH("صحیح جوڑے پر دائرہ لگائیں۔",[["",["مرغا ← مرغی","مرغا ← مرغن"],0],["",["کتا ← کتی","کتا ← کتیا"],1],["",["چوہا ← چوہیا","چوہا ← چوہنی"],0]])),
  pg("مؤنث بنانے کے طریقے|Ways to make the feminine","بڑا خیال پڑھیں۔ پھر ہر لفظ کا مؤنث لکھیں۔","Use the common patterns for making feminine nouns.",
   CN(["puzzle-piece"],"مذکر سے مؤنث بنانے کے کچھ طریقے: <b>۱۔</b> آخر کا <b>ا</b> ہٹا کر <b>ی</b> لگائیں: لڑکا ← لڑکی۔ <b>۲۔</b> آخر میں <b>نی</b> لگائیں: شیر ← شیرنی۔ <b>۳۔</b> آخر کی <b>ی</b> کو <b>ن</b> بنائیں: مالی ← مالن۔ <b>۴۔</b> کچھ جوڑوں میں <b>بالکل الگ لفظ</b> ہوتا ہے: باپ ← ماں، بیل ← گائے۔","چار طریقے"),
   UT2(['طریقہ','مذکر','مؤنث'],[['ا ← ی','نانا','نانی'],['نی لگائیں','مور','مورنی'],['ی ← ن','دھوبی','دھوبن'],['الگ لفظ','بادشاہ','ملکہ']]),
   F("مؤنث لکھیں۔",["بیٹا: {{بیٹی}}","گدھا: {{گدھی}}","اونٹ: {{اونٹنی}}","پڑوسی: {{پڑوسن}}","مالی: {{مالن}}","بکرا: {{بکری}}","مور: {{مورنی}}","بھائی: {{بہن}}"],2,1)),
  pg("چیزوں کے نام|Things are masculine or feminine too","بڑا خیال پڑھیں۔ پھر چیزوں کو صحیح خانے میں لکھیں۔","Tell whether the names of things are masculine or feminine.",
   CN(["chair","school","open-book"],"چیزیں نر یا مادہ نہیں ہوتیں، لیکن اردو میں ان کے نام بھی مذکر یا مؤنث بولے جاتے ہیں۔ پہچاننے کا آسان طریقہ: لفظ سے پہلے <b>اچھا</b> یا <b>اچھی</b> لگا کر بولیں۔ <b>اچھا بستہ</b> ٹھیک لگتا ہے، اس لیے بستہ مذکر ہے۔ <b>اچھی کتاب</b> ٹھیک لگتا ہے، اس لیے کتاب مؤنث ہے۔","پہچان کا طریقہ"),
   SO("",MF,["بستہ","کتاب","پنکھا","کرسی","دروازہ","میز","پانی","چائے"],[0,1,0,1,0,1,0,1]),
   CH("اچھا یا اچھی؟ دائرہ لگائیں۔",[["______ گاڑی",["اچھا","اچھی"],1],["______ جوتا",["اچھا","اچھی"],0]])),
  pg("فعل بھی بدلتا ہے|The verb changes too","بڑا خیال پڑھیں۔ پھر خانے سے صحیح لفظ چن کر جملہ پورا کریں۔","Make the verb agree with a masculine or feminine noun.",
   CN(["boy","girl"],"جملے میں فعل بھی مذکر یا مؤنث کے ساتھ بدلتا ہے۔ <b>لڑکا</b> کھیل<b>تا</b> ہے۔ <b>لڑکی</b> کھیل<b>تی</b> ہے۔ گزرے ہوئے وقت میں: علی بازار <b>گیا</b>۔ سارہ بازار <b>گئی</b>۔","تا یا تی"),
   BK(["کھیلتا","کھیلتی","پڑھتا","پڑھتی","گیا","گئی"]),
   F("",["احمد کرکٹ {{کھیلتا}} ہے۔","زینب بیڈمنٹن {{کھیلتی}} ہے۔","بھائی اخبار {{پڑھتا}} ہے۔","بہن کہانی {{پڑھتی}} ہے۔","عمر کل سکول {{گیا}}۔","مریم کل باغ میں {{گئی}}۔"],1,1),
   CH("صحیح جملے پر دائرہ لگائیں۔",[["",["گائے گھاس کھاتی ہے۔","گائے گھاس کھاتا ہے۔"],0]])),
  pg("صفت بھی بدلتی ہے|Describing words change too","بڑا خیال پڑھیں۔ پھر صحیح صفت لکھیں۔","Make describing words agree with masculine and feminine nouns.",
   CN(["red-apple","cherries"],"جو صفت <b>ا</b> پر ختم ہو وہ مؤنث کے ساتھ <b>ی</b> بن جاتی ہے: <b>بڑا</b> گھر، <b>بڑی</b> سڑک۔ <b>نیا</b> بستہ، <b>نئی</b> کتاب۔ کچھ صفتیں نہیں بدلتیں: <b>لال</b> سیب، <b>لال</b> گاڑی۔","ا یا ی"),
   UT2(['مذکر کے ساتھ','مؤنث کے ساتھ'],[['اچھا لڑکا','اچھی لڑکی'],['کالا گھوڑا','کالی گھوڑی'],['میٹھا آم','میٹھی کھیر'],['چھوٹا بھائی','چھوٹی بہن']]),
   F("صحیح صفت لکھیں۔",["(نیا) ایک {{نئی}} کتاب","(بڑا) ایک {{بڑا}} درخت","(ٹھنڈا) {{ٹھنڈا}} پانی","(ٹھنڈا) {{ٹھنڈی}} ہوا","(پیارا) {{پیاری}} بلی","(لمبا) {{لمبا}} سانپ","(موٹا) {{موٹی}} رسی","(گرم) {{گرم}} چائے"],2,1)),
  pg("جملے بدلیں|Change the sentences","ہر جملے کو مؤنث میں بدلیں۔ اسم، فعل اور صفت سب بدلیں۔","Change whole sentences from masculine to feminine.",
   NO("مثال: <b>چھوٹا لڑکا گانا گاتا ہے۔</b> ← <b>چھوٹی لڑکی گانا گاتی ہے۔</b>"),
   F("",["لڑکا ہنستا ہے۔ ← {{لڑکی}} ہنستی ہے۔","شیر دھاڑتا ہے۔ ← {{شیرنی}} دھاڑتی ہے۔","بھائی سو رہا ہے۔ ← بہن سو {{رہی}} ہے۔","گھوڑا تیز دوڑتا ہے۔ ← {{گھوڑی}} تیز {{دوڑتی}} ہے۔","نانا باغ میں گئے۔ ← {{نانی}} باغ میں گئیں۔"],1,1),
   WR("یہ جملے مؤنث میں بدل کر لکھیں۔",["بکرا گھاس کھاتا ہے۔ ← "+UL,"میرا بیٹا اچھا لکھتا ہے۔ ← "+UL,"مور ناچ رہا تھا۔ ← "+UL])),
  pg("کہانی میں مذکر مؤنث|Masculine and feminine in a story","کہانی پڑھیں۔ پھر سوالوں کے جواب دیں۔","Find masculine and feminine words in a story.",
   PA("<b>گاؤں کا میلہ</b><br>گرمیوں کی چھٹیوں میں حمزہ اپنی بہن کے ساتھ نانا اور نانی کے گاؤں گیا۔ گاؤں میں میلہ لگا تھا۔ ایک طرف ایک بڑا اونٹ سجا ہوا کھڑا تھا اور اس کے پاس ایک چھوٹی اونٹنی تھی۔ میلے میں مرغے بانگ دے رہے تھے اور ایک خوبصورت مورنی ناچ رہی تھی۔ نانی نے دونوں بچوں کو میٹھی جلیبیاں دلائیں اور نانا نے حمزہ کو ایک نیا لٹو لے کر دیا۔ شام کو سب ہنستے کھیلتے گھر واپس آئے۔"),
   F("",["حمزہ اپنی {{بہن}} کے ساتھ گاؤں گیا۔","بڑے اونٹ کے پاس ایک چھوٹی {{اونٹنی}} تھی۔","ایک خوبصورت {{مورنی}} ناچ رہی تھی۔","نانا نے حمزہ کو ایک {{نیا}} لٹو لے کر دیا۔"],1,1),
   SO("کہانی کے ان لفظوں کو صحیح خانے میں لکھیں۔",MF,["نانا","نانی","اونٹ","اونٹنی","لٹو","جلیبی"],[0,1,0,1,0,1])),
  pg("میری مشق|My practice","سوچ کر لکھیں۔ پھر تصویر بنائیں۔","Write pairs and sentences using masculine and feminine words.",
   WR("پانچ جوڑے لکھیں: ایک مذکر اور اس کا مؤنث۔",["۱۔ __________ ← __________ &nbsp; ۲۔ __________ ← __________","۳۔ __________ ← __________ &nbsp; ۴۔ __________ ← __________","۵۔ __________ ← __________"]),
   WR("ہر لفظ سے ایک جملہ بنائیں۔",["شیرنی: "+UL+"۔","گھڑی: "+UL+"۔","دروازہ: "+UL+"۔","استانی: "+UL+"۔"]),
   DR("کسی جانور کا جوڑا بنائیں اور دونوں کے نام لکھیں، جیسے مور اور مورنی۔",60))],
  "Masculine and feminine (مذکر اور مؤنث) in Urdu: every noun is masculine or feminine, including the names of things (بستہ is masculine, کتاب is feminine). Children learn family and animal pairs, the common ways of making the feminine (لڑکا ← لڑکی، شیر ← شیرنی، مالی ← مالن), and that verbs and describing words change too: لڑکا کھیلتا ہے، لڑکی کھیلتی ہے، نیا بستہ، نئی کتاب.",
  ["Say a word and ask your child for its pair: مور؟ مورنی!","For things, try اچھا or اچھی in front of the word and hear which sounds right.","When your child writes, check that the verb matches: لڑکی جاتی ہے, not جاتا ہے."],
  ["Make pair cards (شیر / شیرنی، بیٹا / بیٹی) and play snap or memory.","Go round the house and say each thing with اچھا or اچھی: اچھی کرسی، اچھا پنکھا."],
  "Children often use the masculine verb with feminine things (گاڑی چلتا ہے). Read the sentence aloud together and listen for تا and تی.",
  ["نئی دوست","سکول میں ایک نئی لڑکی آئی۔ اس کا نام ہانیہ تھا۔ وہ تھوڑی شرمیلی تھی۔ عمر نے اسے اپنی رنگین پنسل دی اور کہا: ہمارے ساتھ کھیلو! ہانیہ مسکرائی اور سب کے ساتھ کھیلنے لگی۔ استانی نے کہا: شاباش عمر، تم بہت اچھے دوست ہو۔ سوال: کہانی میں دو مؤنث لفظ تلاش کریں۔"]));
 addPages(U,UT,[
  pg("آسان مشق ★: مذکر اور مؤنث|Masculine and Feminine Warm-up ★","یہاں سے شروع کریں اگر یہ نیا ہے۔ بڑوں کے ساتھ تصویریں دیکھ کر بولیں۔","Name simple masculine and feminine pairs with help.",
   CN(["boy","girl"],"لڑکا <b>مذکر</b> ہے · لڑکی <b>مؤنث</b> ہے","دیکھیں اور بولیں"),
   CP("الف۔ مذکر یا مؤنث؟ دائرہ لگائیں۔",[["man","آدمی",0],["woman","عورت",1]],MF),
   BK(["لڑکی","بہن","بکری","ماں"]),
   F("ب۔ جوڑا پورا کریں۔",["لڑکا ← {{لڑکی}}","بھائی ← {{بہن}}","بکرا ← {{بکری}}","باپ ← {{ماں}}"],2,1),
   MA("ج۔ ملائیں۔",["دادا","گھوڑا","شیر"],["دادی","گھوڑی","شیرنی"])),
  pg("مشکل مشق ★★★: مذکر اور مؤنث|Masculine and Feminine Challenge ★★★","غور سے پڑھیں اور سوچ کر جواب دیں۔","Reason about gender in nouns, verbs and describing words and spot mistakes.",
   CH("الف۔ صحیح یا غلط؟ دائرہ لگائیں۔",[["کتاب مؤنث ہے۔",["صحیح","غلط"],0],["بیل کا مؤنث بیلنی ہے۔",["صحیح","غلط"],1],["لال رنگ کی صفت مؤنث کے ساتھ نہیں بدلتی۔",["صحیح","غلط"],0]]),
   F("ب۔ غلطی ٹھیک کریں۔ صحیح جملہ لکھیں۔",["گاڑی تیز چلتا ہے۔ ← گاڑی تیز {{چلتی}} ہے۔","میری بہن سکول گیا۔ ← میری بہن سکول {{گئی}}۔","یہ میرا نئی کتاب ہے۔ ← یہ میری {{نئی}} کتاب ہے۔"],1,1),
   CH("ج۔ کون سا لفظ باقیوں جیسا نہیں؟",[["",["گھڑی","کرسی","پنکھا","میز"],2]]),
   WR("د۔ اپنے الفاظ میں بتائیں کہ ہم کیسے پہچانتے ہیں کہ کرسی مؤنث ہے۔",[UL,UL])),
  pg("جانچ: مذکر اور مؤنث (۱)|Topic Test: Masculine and Feminine (1)","ہر سوال حل کریں۔ بڑوں سے ۲۸ میں سے نمبر لگوائیں۔","Check pairs and ways of making the feminine.",
   USC('۲۸','۱۳','۱۴','۲۱','۲۲','۲۸'),
   SO("۱۔ مذکر یا مؤنث؟ (۶ نمبر)",MF,["بیٹا","نانی","مور","بکری","استاد","ماں"],[0,1,0,1,0,1]),
   F("۲۔ مؤنث لکھیں۔ (۶ نمبر)",["شیر: {{شیرنی}}","گھوڑا: {{گھوڑی}}","ہاتھی: {{ہتھنی}}","مالی: {{مالن}}","چچا: {{چچی}}","بادشاہ: {{ملکہ}}"],3,1),
   MA("۳۔ ملائیں۔ (۴ نمبر)",["بیل","باپ","بھائی","اونٹ"],["گائے","ماں","بہن","اونٹنی"])),
  pg("جانچ: مذکر اور مؤنث (۲)|Topic Test: Masculine and Feminine (2)","ہر سوال حل کریں۔ دونوں صفحوں کے نمبر جمع کریں۔","Check things, verbs, describing words and changing sentences.",
   SO("۴۔ یہ چیزیں مذکر ہیں یا مؤنث؟ (۴ نمبر)",MF,["بستہ","کرسی","جوتا","گھڑی"],[0,1,0,1]),
   F("۵۔ صحیح لفظ لکھیں۔ (۴ نمبر)",["سارہ گانا {{گاتی}} ہے۔ (گاتا / گاتی)","مرغا بانگ {{دیتا}} ہے۔ (دیتا / دیتی)","ایک {{نئی}} گاڑی (نیا / نئی)","ایک {{بڑا}} گھر (بڑا / بڑی)"],2,1),
   WR("۶۔ جملے مؤنث میں بدلیں۔ (۴ نمبر: ہر جملے کے ۲)",["لڑکا دوڑتا ہے۔ ← "+UL,"میرا چھوٹا بھائی سو رہا ہے۔ ← "+UL]),
   UHOW),
  pg("الفاظ کی تختی: مذکر اور مؤنث|Word Mat: Masculine and Feminine","یہ تختی سامنے رکھیں۔ لکھتے وقت اس سے مدد لیں۔","Know common masculine and feminine pairs and how verbs and adjectives change.",
   CN(["boy","girl"],"<b>مذکر</b>: لڑکا، شیر، بستہ &nbsp; · &nbsp; <b>مؤنث</b>: لڑکی، شیرنی، کتاب","مذکر اور مؤنث"),
   UT2(['مذکر','مؤنث','مذکر','مؤنث'],[['باپ','ماں','شیر','شیرنی'],['بھائی','بہن','گھوڑا','گھوڑی'],['دادا','دادی','مور','مورنی'],['چچا','چچی','بیل','گائے'],['ماموں','ممانی','ہاتھی','ہتھنی'],['استاد','استانی','بندر','بندریا']]),
   NO("<b>طریقے</b>: ا ← ی (لڑکا ← لڑکی) · نی لگائیں (اونٹ ← اونٹنی) · ی ← ن (مالی ← مالن) · الگ لفظ (بیل ← گائے)"),
   NO("<b>چیزیں</b>: مذکر: بستہ، پنکھا، دروازہ، پانی · مؤنث: کتاب، کرسی، میز، چائے"),
   NO("<b>فعل اور صفت</b>: لڑکا کھیل<b>تا</b> ہے، لڑکی کھیل<b>تی</b> ہے · <b>نیا</b> بستہ، <b>نئی</b> کتاب · <b>اچھا</b> یا <b>اچھی</b> لگا کر پہچانیں"))]);
});

/* Grade 3 Week 18 (English, Maths, Science, Urdu): top-ups after the fill check (pages to 0.75 or more) */
WEEKLY.push(()=>{
 const mo=(sid,title,...b)=>{const p=PAGES[sid].findLast(x=>x.title===title);if(p)p.blocks=p.blocks.concat(b);else console.warn('weekly: no page',sid,title)};
 const E='g3-english',M='g3-maths',S='g3-science',U='g3-urdu',L='______________________________________________';
 mo(E,'Prefixes in-, im-, il- and ir-',WR('Write a sentence using one of your new words.',[L]));
 mo(E,'Suffixes -er, -est and -ly',CH('Circle the right word.',[['Sara is the ... runner in our class.',['fastest','fastly'],0],['The baby slept ...',['peaceful','peacefully'],1],['A person who bakes bread is a',['baker','bakest'],0]]));
 mo(E,'Spelling Rules for Suffixes',WR('Write a sentence with a word where you doubled the last letter.',[L]));
 mo(E,'Topic Test: Prefixes and Suffixes (1)',CH('Bonus ★ (no marks). Circle the word with a prefix.',[['',['unlock','locker'],0],['',['careful','disagree'],1],['',['submarine','marine'],0]]));
 mo(E,'Topic Test: Prefixes and Suffixes (2)',CH('Bonus ★ (no marks). True or false? Circle.',[['-ful is spelled with one l.',0],['mis- means again.',1],['dis- can mean not.',0]],TF));
 mo(M,'Tenths',CH('Circle the bigger number.',[['',['0.4','0.6'],1],['',['0.9','0.3'],0],['',['1.2','0.8'],0]]));
 mo(M,'Tenths on a Number Line',WP('',['A path is 1 km long. Hira has walked 0.7 km. She has {{0.3}} km left.','Omar counts on 3 tenths from 1.8. He lands on {{2.1}}.']));
 mo(M,'Hundredths',CH('True or false? Circle.',[['0.1 is the same as 10 hundredths.',0],['0.09 is bigger than 0.1.',1],['100 hundredths make 1 whole.',0]],TF));
 mo(M,'Rounding Decimals',CH('Circle the numbers that round to 7.',[['',['6.5','6.4'],0],['',['7.6','7.3'],1]]));
 mo(M,'Decimals Warm-up ★',F('E. How many tenths?',['0.4 = {{4}} tenths','0.8 = {{8}} tenths'],2));
 mo(M,'Topic Test: Decimals (2)',CH('Bonus ★ (no marks). True or false? Circle.',[['0.7 is bigger than 0.65.',0],['5 ÷ 100 = 0.5',1],['3/4 = 0.75',0]],TF));
 mo(S,'Animals of Pakistan',F('Fill in.',['The markhor, chukar and mahseer are all {{vertebrates}}.','The {{chukar}} is the national bird of Pakistan.'],1),
  CH('Which group has the most animals in the list above?',[['',['mammals','fish'],0]]));
 mo(U,'جملے بدلیں',CH('صحیح جملے پر دائرہ لگائیں۔',[['',['بکری گھاس کھاتی ہے۔','بکری گھاس کھاتا ہے۔'],0],['',['نانی کہانی سناتی ہیں۔','نانی کہانی سناتے ہیں۔'],0]]));
 mo(U,'میری مشق',CH('دائرہ لگائیں۔',[['مورنی',['مذکر','مؤنث'],1]]));
});
