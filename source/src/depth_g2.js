/* Content depth for this grade: DEPTH.push(({more,addPages})=>{...}). See depth_g1.js and CLAUDE.md "Content depth". */

/* P4: Grade 2 Term 2 Practice Papers. 4 pages each, marks on every question, score and star bands on page 1.
   They cover each subject's five term 2 topics (topics 11 to 15). Original questions only. */
DEPTH.push(({addPaper})=>{
 const SC=n=>NO(`Score: ______ / ${n}<br>★ 0 to ${Math.floor(n/2)-1} keep practising &nbsp; ★★ ${Math.floor(n/2)} to ${Math.round(n*0.78)-1} good work &nbsp; ★★★ ${Math.round(n*0.78)} to ${n} super!`);
 const UD=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
 const SCU=n=>NO(`نمبر: ______ / ${UD(n)}<br>★ ۰ سے ${UD(Math.floor(n/2)-1)}: اور مشق کریں &nbsp; ★★ ${UD(Math.floor(n/2))} سے ${UD(Math.round(n*0.78)-1)}: اچھا کام &nbsp; ★★★ ${UD(Math.round(n*0.78))} سے ${UD(n)}: شاباش!`);
 const HOW=['How did I do?',['I can ____________________. I will practise ____________________.']];
 const ASK='Answer every question. Show your working where you can. Mark it out of ';
 const EXTRA={};
EXTRA['g2-ai']=[
 pg('AI Practice Paper (5)','AI can help in a clinic, but people care for patients.','Practise how AI helps doctors and why health data is private.',
  CP('13. Who does it best? Circle. (4 marks)',[['x-ray','checks hundreds of X-rays for spots',0],['health-worker','holds a scared child\'s hand',1],['alarm-clock','beeps at medicine time',0],['stethoscope','listens to your heartbeat and talks to you',1]],['AI helper','doctor or nurse']),
  CH('14. Private or OK to share? Circle. (3 marks)',[['my X-ray picture',0],['my medicine list',0],['my favourite healthy food',1]],['private','OK to share']),
  WP('15. Clinic maths. (3 marks)',['The AI checked 40 X-rays in the morning and 35 after lunch. It checked {{75}} X-rays.','12 patients came. 5 have gone home. {{7}} patients are still waiting.','A reminder beeps 3 times a day. In 4 days it beeps {{12}} times.'])),
 pg('AI Practice Paper (6)','AI gives farmers useful information.','Practise how sensors, cameras and apps help on the farm.',
  CN(['farmer','tractor','satellite'],'Sensors in the soil measure water. Cameras spot sick plants. Apps predict the weather. The farmer still makes the decisions.','Smart farming'),
  CH('16. What should the farmer do? Circle. (4 marks)',[['The soil sensor says the soil is very dry.',['water the crop','do nothing'],0],['The weather app says heavy rain tomorrow.',['water the field today','wait and save water'],1],['The camera spots spots on 3 leaves.',['check those plants','burn the field'],0],['The app is not sure if a plant is sick.',['trust it anyway','look with your own eyes'],1]]),
  F('17. Read the soil sensor. Water when the number is under 20. (4 marks)',['Field A: 35 → water? {{no}}','Field B: 12 → water? {{yes}}','Field C: 19 → water? {{yes}}','Field D: 20 → water? {{no}}'],2),
   CH('18. Good idea or not? Circle. (3 marks)',[['A camera spots a sick plant early.',0],['The farmer never checks the crops himself.',1],['A drone sprays water only where the soil is dry.',0]],['good idea','not a good idea'])),
 pg('AI Practice Paper (7)','A model learns from labelled examples.','Practise training data and testing a model.',
  BK(['Collect','labels','Train','Test']),
  CY('19. Steps to train a model. Fill in. (4 marks)',[['camera','{{Collect}} examples'],['label','Add {{labels}}'],['robot','{{Train}} the model'],['check-mark-button','{{Test}} it with new examples']]),
  CH('20. Good training data or not? Circle. (3 marks)',[['1000 cat and dog photos, each with the right label',0],['only 3 photos of cats',1],['dog photos labelled cat',1]],['good','not good']),
  F('21. Be the model. Rule: fruits are yes, toys are no. Write yes or no. (4 marks)',['banana: {{yes}}','teddy bear: {{no}}','mango: {{yes}}','kite: {{no}}'],2)),
 pg('AI Practice Paper (8)','A model can make mistakes. We test it and fix it.','Practise reading test results and improving a model.',
  WP('22. Test results. (4 marks)',['A model was tested on 10 bird photos. It got 7 right. It got {{3}} wrong.','It was tested on 12 cat photos and got 2 wrong. It got {{10}} right.','After more training it got 9 of 10 right. That is {{2}} more than 7.','It got 15 right and 5 wrong. It looked at {{20}} photos.']),
  CH('23. The model calls every white animal a cat. Why? Circle. (2 marks)',[['Its training photos were all of ...',['white cats','many colours of cats'],0],['To fix it we should add ...',['more white cats','cats of many colours'],1]]),
  CH('24. True or false? Circle. (3 marks)',[['A model can learn from mistakes if we add more examples.',0],['We test a model with the same photos it learned from.',1],['Labels tell the model what each example is.',0]],TF),
  WR('25. Name two things you could teach a model to sort. (2 marks)',['1. ____________________   2. ____________________'])),
 pg('AI Practice Paper (9)','Fair AI works for everyone. Designers make helpers useful, safe and kind.','Practise fairness and the design steps.',
  CN(['balance-scale','light-bulb'],'Fair means everyone gets the same chance. People must check that AI works for every child, every family and every place.','Fair and kind AI'),
  CH('26. Who is missing? Circle the fix. (3 marks)',[['A voice helper only learned from grown-ups.',['add children\'s voices','add more grown-ups'],0],['A face app only learned from people with short hair.',['add people with long hair','remove it from shops'],0],['A map app only knows big cities.',['add villages too','only use it in cities'],0]]),
  BK(['problem','ideas','model','try']),
  CY('27. The design steps. Fill in. (4 marks)',[['red-question-mark','Find a {{problem}}'],['pencil','Draw {{ideas}}'],['robot','Make a {{model}}'],['thumbs-up','People {{try}} it']])),
 pg('AI Practice Paper (10)','Think carefully. Add up your marks from all ten pages.','Reason about AI in clinics, farms, training, fairness and design.',
  CH('28. True or false? Circle. (5 marks)',[['AI can help doctors look at X-rays.',0],['A soil sensor can predict the weather.',1],['A model needs labelled examples to learn.',0],['AI is always fair.',1],['A designer starts with a problem.',0]],TF),
  F('29. Spot the mistake. Write the right word. (3 marks)',['The AI decides the medicine, not the doctor. → right person: {{doctor}}','A camera measures water in the soil. → right tool: {{sensor}}','We test a model with photos it has seen. → it should be photos it has {{never}} seen'],1),
  WR('30. Ali wants an AI helper for his plants. Write two things it should do. (2 marks)',['1. ______________________________________________','2. ______________________________________________']),
  WR(...HOW))
];
EXTRA['g2-computer']=[
 pg('ICT Practice Paper (5)','Think about the keyboard and how we type.','Practise keys, rows and good typing.',
  CH('14. Which row is it on? Circle. (4 marks)',[['Q W E R T Y',['top row','home row'],0],['A S D F',['home row','bottom row'],0],['Z X C V',['top row','bottom row'],1],['J K L',['bottom row','home row'],1]]),
  F('15. Fill in. (4 marks)',['To type a capital A, hold {{Shift}} and press A.','To make a gap between words, press the {{Space bar}}.','To delete a wrong letter, press {{Backspace}}.','To start a new line, press {{Enter}}.'],1),
  F('16. Fix the typing. Write it correctly. (3 marks)',['i like mangoes → {{I like mangoes}}','my cat isblack → {{My cat is black}}','we go to schol → {{We go to school}}'],1),
  CH('17. True or false? Circle. (3 marks)',[['We should look at the screen as we type.',0],['Both thumbs rest on the Space bar.',0],['We should type with one finger only.',1]],TF)),
 pg('ICT Practice Paper (6)','Typing quickly and well takes practice.','Practise typing habits and typing maths.',
  WP('18. Typing sums. (4 marks)',['Sara types 12 words in one minute. In 3 minutes she types {{36}} words.','Ali typed 25 words and then 15 more. He typed {{40}} words.','A page needs 50 words. Bilal has typed 32. He needs {{18}} more.','Hina makes 6 mistakes and fixes 4. {{2}} mistakes are left.']),
  CH('19. Good habit or not? Circle. (4 marks)',[['taking a short break after typing for a long time',0],['sitting with your back straight',0],['eating crisps over the keyboard',1],['banging the keys hard',1]],['good habit','not good']),
  MA('20. Match the key to its picture or job. Write the letter in the box. (3 marks)',['Caps Lock','Tab','arrow keys'],['types all capital letters','jumps the cursor along a space','move the cursor up, down, left and right'])),
 pg('ICT Practice Paper (7)','A presentation is a group of slides.','Practise planning and making slides.',
  CN(['film-projector','framed-picture'],'A good slide has a clear title, a few words and one picture that matches. We present slides in order and speak clearly.','Good slides'),
  F('21. Number the slides in order for a talk on "My Pet Cat". (4 marks)',['What my cat eats {{3}}','Title: My Pet Cat {{1}}','Thank you! {{4}}','Meet my cat {{2}}'],2),
  CH('22. Which button would you use? Circle. (3 marks)',[['to add a new slide',['New Slide','Delete'],0],['to put a photo on a slide',['Insert Picture','Print'],0],['to start the slide show',['Save','Present'],1]]),
  CH('23. Presenting well. Circle. (3 marks)',[['When you present, you should ...',['speak clearly','whisper'],0],['Look at ...',['the floor','your audience'],1],['Read every word from the slide?',['no, just the main points','yes, all of it'],0]]),
   CH('24. True or false? Circle. (2 marks)',[['A presentation is a group of slides.',0],['Every slide should be full of tiny words.',1]],TF)),
 pg('ICT Practice Paper (8)','Code blocks run in order, from top to bottom.','Practise sequences, loops and debugging.',
  {t:"map",rows:["robot:Start|rock:Rock|leaf-fluttering-in-wind:Grass","leaf-fluttering-in-wind:Grass|leaf-fluttering-in-wind:Grass|star:Star","red-apple:Apple|battery:Battery|house:Home"]},
  CH('25. The robot starts at Start. Where does it stop? Circle. (4 marks)',[['↓ ↓',['Apple','Grass'],0],['↓ → →',['Star','Home'],0],['↓ ↓ → →',['Battery','Home'],1],['→',['Rock','Grass'],0]]),
  F('26. Write the code. Use arrows. (2 marks)',['Start to Battery: {{↓ ↓ →}}','Start to Star: {{↓ → →}}'],1),
  F('27. Repeat blocks. (2 marks)',['repeat 2 times: → is the same as {{→ →}}','↓ ↓ ↓ is the same as repeat {{3}} times: ↓'],1)),
 pg('ICT Practice Paper (9)','Keep your passwords and private details safe.','Practise strong passwords and privacy.',
  CN(['locked-with-key','shield'],'A strong password is long and mixes letters, numbers and symbols. Never share it with friends. Only you and your parents should know it.','Passwords'),
  CH('28. Who can know your password? Circle. (3 marks)',[['my parents',0],['my best friend',1],['a stranger online',1]],['yes','no']),
  CH('29. Stronger password? Circle. (3 marks)',[['',['cat','Purple!Cat29Moon'],1],['',['Rain#Tree8Kite','1111'],0],['',['ali2019','Lion$Run47Sky'],1]]),
  CH('30. Safe or not safe? Circle. (4 marks)',[['A pop-up asks for your password to win a prize.',1],['You log out after using a shared computer.',0],['You write your password on the classroom board.',1],['You tell a grown-up about a strange message.',0]],['safe','not safe'])),
 pg('ICT Practice Paper (10)','Use the tablet camera kindly and safely. Add up your marks from all ten pages.','Practise using a tablet camera safely.',
  BK(['photo','video','gallery','lens']),
  F('31. Fill in. (4 marks)',['A still picture is a {{photo}}.','A moving picture is a {{video}}.','Photos are saved in the {{gallery}}.','Keep the camera {{lens}} clean.'],1),
  CH('32. OK or not OK? Circle. (4 marks)',[['Taking a photo of a flower in the garden',0],['Taking a photo of a friend without asking',1],['Sharing a photo that shows your school name',1],['Asking a grown-up before posting a photo',0]],['OK','not OK']),
  WR('33. Write two of your own photo rules. (2 marks)',['1. ______________________________________','2. ______________________________________']),
  WR(...HOW))];
EXTRA['g2-english']=[
 pg('English Practice Paper (5)','Read the story carefully. Then answer the questions.','Practise reading a second story and finding adverbs and similes.',
  PA('The Kite Festival\nOn a windy Sunday, Bilal and his grandfather went up to the roof with a bright red kite. Dada Jan tied the string carefully. "Hold it tightly," he said. Bilal ran across the roof and the kite rose quickly into the sky. It danced like a bird above the houses. Soon the sky was full of kites, as colourful as a rainbow. In the evening the wind dropped and the kite floated gently down. "Kite flying is the best game ever!" said Bilal.'),
  CH('15. Circle the right answer. (4 marks)',[['When did they fly the kite?',['on Sunday','on Monday'],0],['What colour was the kite?',['green','red'],1],['Who tied the string?',['Dada Jan','Bilal'],0],['Why did the kite come down?',['the string broke','the wind dropped'],1]]),
  F('16. Find it in the story. (4 marks)',['How Dada Jan tied the string: {{carefully}}','How the kite rose: {{quickly}}','The kite danced like a {{bird}}.','The sky was as colourful as a {{rainbow}}.'],1)),
 pg('English Practice Paper (6)','Adverbs tell us how, when, where or how often.','Practise using and sorting adverbs.',
  BK(['loudly','gently','yesterday','upstairs','often','neatly']),
  F('17. Fill in an adverb from the box. (6 marks)',['The baby slept, so we spoke {{gently}}.','The lion roared {{loudly}}.','We went to the zoo {{yesterday}}.','My bedroom is {{upstairs}}.','I {{often}} read before bed.','Write your name {{neatly}}.'],1),
  F('18. Change the word into an adverb. (4 marks)',['angry → {{angrily}}','brave → {{bravely}}','noisy → {{noisily}}','soft → {{softly}}'],2),
  CH('19. Circle the best adverb. (4 marks)',[['The tortoise moved ...',['slowly','quickly'],0],['The cheetah ran ...',['slowly','fast'],1],['Please sit ... in the library.',['quietly','noisily'],0],['The sun ... sets in the west.',['never','always'],1]])),
 pg('English Practice Paper (7)','A simile compares two things using like or as.','Practise finding and writing similes.',
  CH('20. Circle the simile. (4 marks)',[['',['The snow was as white as milk.','The snow was white.'],0],['',['The road was long.','The road was as long as a snake.'],1],['',['He swims like a fish.','He swims every day.'],0],['',['Her hands were cold.','Her hands were as cold as ice.'],1]]),
  MA('21. Match to make a simile. Write the letter in the box. (4 marks)',['as quiet as','as light as','as hard as','as sweet as'],['a mouse','a feather','a rock','honey']),
  F('22. Finish with your own word. (3 marks)',['as hot as {{the sun}}','as fast as {{a cheetah}}','as round as {{a ball}}'],1)),
 pg('English Practice Paper (8)','A fact can be checked. An opinion is what someone thinks or feels.','Practise telling facts from opinions.',
  CN(['books','thinking-face'],'Opinion words: best, worst, beautiful, boring, I think, I feel. A fact can be checked in a book or by measuring.','Fact or opinion?'),
  CH('23. Fact or opinion? Circle. (6 marks)',[['Karachi is by the sea.',0],['Cats are better than dogs.',1],['Water freezes at 0 °C.',0],['Maths is the most fun subject.',1],['A spider has eight legs.',0],['Rainy days are boring.',1]],['fact','opinion']),
  CH('24. Circle the opinion word. (3 marks)',[['This is the best cake.',['best','cake'],0],['I think the film was long.',['film','I think'],1],['The garden looks beautiful.',['beautiful','garden'],0]]),
  F('25. Change the opinion into a fact. (2 marks)',['Lahore is the nicest city. → {{Lahore is a city in Pakistan.}}','Mangoes are yummy. → {{Mangoes grow on trees.}}'],1)),
 pg('English Practice Paper (9)','A book review tells others about a book and what you think of it.','Practise reading and writing a book review.',
  PA('Book Review: The Brave Little Boat\nAuthor: N. Ahmed\nThis story is about a small boat that helps fishermen in a storm. My favourite part is when the boat finds its way home by the lighthouse. The pictures are bright and the words are easy to read. I think younger children would love it too.\nRating: ★★★★☆'),
  CH('26. Circle the right answer. (4 marks)',[['What is the title?',['The Brave Little Boat','The Lighthouse'],0],['Who is the author?',['the fishermen','N. Ahmed'],1],['How many stars did it get?',['four','five'],0],['Which part is an opinion?',['The boat helps fishermen.','The pictures are bright.'],1]]),
  F('27. Fill in. (3 marks)',['The story is about a small {{boat}}.','The boat finds its way home by the {{lighthouse}}.','The reviewer thinks {{younger children}} would love it.'],1)),
 pg('English Practice Paper (10)','Poems use rhyme, rhythm and describing words. Add up your marks from all ten pages.','Practise reading a winter poem and writing your own lines.',
  PA('Winter Night\nThe moon is round, the stars are bright,\nThe fog rolls in on a winter night.\nWe sit by the fire, warm and tight,\nAnd sip hot chai till the morning light.'),
  CH('28. Circle the right answer. (3 marks)',[['Which word rhymes with night?',['bright','moon'],0],['Where do they sit?',['in the garden','by the fire'],1],['What do they drink?',['hot chai','cold milk'],0]]),
  F('29. Write a word that rhymes. (4 marks)',['cold → {{gold}}','snow → {{blow}}','rain → {{train}}','coat → {{boat}}'],2),
  WR('30. Write two lines about winter that rhyme. (2 marks)',['______________________________________________________','______________________________________________________']),
  WR(...HOW))];
EXTRA['g2-geography']=[
  pg('Geography Practice Paper (5)','Read the weather map. North is at the top.','Practise reading a weather map with directions.',
   {t:"map",rows:["cloud-with-snow:Chitral|cloud-with-snow:Gilgit|snowflake:Skardu","sun-behind-cloud:Peshawar|cloud-with-rain:Islamabad|fog:Lahore","sun:Quetta|sun:Multan|sun-behind-cloud:Bahawalpur"]},
   CH('14. Use the map. Circle. (5 marks)',[['What is the weather in Lahore?',['foggy','sunny'],0],['Which town is north of Islamabad?',['Gilgit','Multan'],0],['Which town is west of Islamabad?',['Lahore','Peshawar'],1],['Is it rainy in Islamabad?',['yes','no'],0],['Which row is snowy?',['the top row','the bottom row'],0]]),
   WR('15. Which town would you visit today? Why? (2 marks)',['______________________________________________________'])),
  pg('Geography Practice Paper (6)','Our high mountains in the north.','Practise mountains of Pakistan.',
   BK(['K2','8,611','Nanga Parbat','glaciers']),
   F('16. Fill in. (4 marks)',['The highest mountain in Pakistan is {{K2}}.','K2 is {{8,611}} metres high.','{{Nanga Parbat}} is another very high mountain.','Big rivers of ice in the mountains are called {{glaciers}}.'],1),
   CP('17. Does it live in the high mountains? Circle. (4 marks)',[['leopard','snow leopard',0],['goat','markhor',0],['camel','camel',1],['crocodile','crocodile',1]],['yes','no']),
   WP('18. Mountain maths. (3 marks)',['A climber goes up 300 m each day. In 3 days she goes up {{900}} m.','A road has 25 bends. A car has passed 17. {{8}} bends are left.','A jeep carries 4 people. 5 jeeps carry {{20}} people.'])),
  pg('Geography Practice Paper (7)','Rivers flow from the mountains to the sea.','Practise rivers and lakes.',
   BK(['glacier','plains','Arabian Sea']),
   CY('19. A river\'s journey. Fill in. (3 marks)',[['snow-capped-mountain','Snow and a {{glacier}} melt'],['water-wave','The river runs down to the {{plains}}'],['ship','It reaches the {{Arabian Sea}}']]),
   MA('20. Match the lake or dam to where it is. Write the letter in the box. (4 marks)',['Lake Saiful Muluk','Keenjhar Lake','Tarbela Dam','Mangla Dam'],['Kaghan Valley','Sindh, near Thatta','on the Indus River','on the Jhelum River']),
   CH('21. True or false? Circle. (3 marks)',[['Dams store water for farms.',0],['We should throw rubbish in rivers.',1],['The Indus starts in the mountains.',0]],TF)),
  pg('Geography Practice Paper (8)','Pakistan is a farming country.','Practise farming in Pakistan.',
   CP('22. Name the crop or fruit. Circle. (4 marks)',[['sheaf-of-rice','crop 1',0],['ear-of-corn','crop 2',1],['mango','fruit 1',2],['tangerine','fruit 2',3]],['rice','maize','mango','orange']),
   BK(['sow','harvest','mill','roti']),
   CY('23. From seed to roti. Fill in. (4 marks)',[['seedling','Farmers {{sow}} wheat seeds'],['tractor','They {{harvest}} the wheat in spring'],['gear','The {{mill}} grinds it into flour'],['flatbread','We make {{roti}}']]),
   CH('24. Circle the right answer. (2 marks)',[['Most farms are in Punjab and ...',['Sindh','Gilgit'],0],['Farms need water from ...',['rivers and canals','the sea'],0]])),
  pg('Geography Practice Paper (9)','Winter is different around the world.','Practise winter around the world.',
   MA('25. Match the place to its December weather. Write the letter in the box. (4 marks)',['Skardu','Karachi','Sydney, Australia','the Arctic'],['snowy and very cold','mild and sunny','hot summer days','ice and snow all winter, little daylight']),
   CH('26. Circle the right answer. (4 marks)',[['When it is winter in Pakistan, it is summer in ...',['Australia','China'],0],['Animals that sleep through winter ...',['migrate','hibernate'],1],['The Equator is ...',['around the middle of the Earth','at the North Pole'],0],['The Earth is ...',['tilted','flat'],0]]),
   CP('27. Is it for a snowy winter day? Circle. (4 marks)',[['scarf','scarf',0],['shorts','shorts',1],['gloves','gloves',0],['sunglasses','beach sunglasses',1]],['yes','no'])),
  pg('Geography Practice Paper (10)','Think about all five topics. Add up your marks from all ten pages.','Mixed geography reasoning.',
   CH('28. Spot the mistake. Right or wrong? Circle. (4 marks)',[['K2 is in the Karakoram.',0],['The Indus ends in a desert.',1],['Wheat is a rabi crop.',0],['In December it is summer in Pakistan.',1]],['right','wrong']),
   CH('29. Which is the odd one out? Circle. (3 marks)',[['',['K2','Indus','Jhelum'],0],['',['wheat','Tarbela','rice'],1],['',['sunny','rainy','markhor'],2]]),
   CH('30. True or false? Circle. (2 marks)',[['A lake has land all around it.',0],['Rice is sown in winter.',1]],TF),
   WR('31. Draw or write: what would you see on a trip from the mountains to the sea? Write two things. (2 marks)',['1. ____________________   2. ____________________']),
   WR(...HOW))];
EXTRA['g2-history']=[
  pg('History Practice Paper (5)','More about Harappa, a city of the Indus Valley.','Practise life in Harappa.',
   CN(['brick','scroll'],'Harappans built neat streets in straight lines. They used baked bricks of the same size, stored grain and used stone weights when they traded.','Life in Harappa'),
   CH('13. Circle the right answer. (4 marks)',[['Harappan streets were ...',['straight','round and round'],0],['Harappan bricks were ...',['all different sizes','the same size'],1],['Traders weighed goods with ...',['stone weights','phones'],0],['Mohenjo-daro is near ...',['Larkana in Sindh','Gilgit'],0]]),
   MA('14. Match. Write the letter in the box. (3 marks)',['seal','drain','granary'],['a small stamp with an animal picture','a channel that carries dirty water away','a store for grain']),
   CH('15. True or false? Circle. (3 marks)',[['Harappa had covered drains.',0],['Harappans used plastic bags.',1],['Harappa is about 4500 years old.',0]],TF)),
  pg('History Practice Paper (6)','Gandhara: art and learning long ago.','Practise Gandhara.',
   CH('16. Circle the right answer. (4 marks)',[['Takht-i-Bahi is an old site in ...',['Mardan','Karachi'],0],['The Swat Valley is in the ...',['south','north'],1],['Gandhara faces look ...',['calm','angry'],0],['Gandhara clothes are carved with soft, wavy ...',['folds','wheels'],0]]),
   WP('17. History sums. (3 marks)',['A museum has 48 statues. It gets 12 more. Now it has {{60}} statues.','A class of 30 children visits Taxila. 18 are girls. {{12}} are boys.','A ticket costs Rs 20. 4 tickets cost Rs {{80}}.']),
   CH('18. Old site or new building? Circle. (4 marks)',[['Takht-i-Bahi',0],['a new shopping mall',1],['the old ruins at Taxila',0],['a new motorway bridge',1]],['old site','new building'])),
  pg('History Practice Paper (7)','Scholars of the Islamic golden age loved to learn.','Practise the golden age scholars.',
   CN(['books','telescope'],'About 1200 years ago scholars in Baghdad, Cairo and Cordoba studied maths, medicine, light and the stars. In Baghdad there was a big library called the House of Wisdom.','A golden age of learning'),
   CH('19. Which subject? Circle. (4 marks)',[['Counting and sums',['maths','medicine'],0],['Making sick people well',['stars','medicine'],1],['Looking at planets at night',['stars','cooking'],0],['Mirrors and seeing',['farming','light'],1]]),
   CH('20. True or false? Circle. (3 marks)',[['Scholars learned from books and from each other.',0],['The word algorithm comes from the name Al-Khwarizmi.',0],['Scholars long ago did not ask questions.',1]],TF),
   WR('21. Write one question you would ask a scholar. (2 marks)',['______________________________________________________'])),
  pg('History Practice Paper (8)','Allama Iqbal, the poet who dreamed of Pakistan.','Practise Allama Iqbal.',
   CH('22. Circle the right answer. (4 marks)',[['Iqbal is called the Poet of the ...',['West','East'],1],['Iqbal Day is on ...',['9 November','14 August'],0],['Iqbal\'s tomb is in ...',['Lahore','Quetta'],0],['In his poems the shaheen stands for ...',['brave young people','lazy people'],0]]),
   WP('23. History sums. (3 marks)',['Iqbal was born in 1877. That was {{23}} years before 1900.','A school reads 3 Iqbal poems a week for 4 weeks. That is {{12}} poems.','Iqbal wrote in Urdu and Persian. That is {{2}} languages.']),
   CN(['eagle','fountain-pen'],'Iqbal asked young people to work hard, learn and be brave, like the shaheen that flies high.','Iqbal\'s message'),
   WR('24. How can you be like the shaheen? Write one sentence. (2 marks)',['______________________________________________________'])),
  pg('History Practice Paper (9)','Sources are clues about the past.','Practise sources, artefacts and timelines.',
   CP('25. What kind of source is it? Circle. (4 marks)',[['amphora','an old clay pot',0],['scroll','an old letter',1],['coin','an old coin',0],['newspaper','an old newspaper',1]],['object','writing']),
   MA('26. Match. Write the letter in the box. (3 marks)',['museum','artefact','memory'],['a building where old things are kept safe','an object made by people long ago','what an older person remembers']),
   CH('27. Which tells us more about the past? Circle. (3 marks)',[['',['a 100-year-old photo','a photo taken today'],0],['',['Dadi\'s memories of her school','a new toy'],0],['',['a new pencil','an old stone tool'],1]])),
  pg('History Practice Paper (10)','Think about all five topics. Add up your marks from all ten pages.','Mixed history reasoning.',
   CH('28. Spot the mistake. Is it right or wrong? Circle. (4 marks)',[['Harappa was built beside the Ravi River.',0],['Ibn Sina was a famous pilot.',1],['Iqbal was born in Sialkot.',0],['Gandhara was famous last year.',1]],['right','wrong']),
   F('29. Number from 1 (oldest) to 4 (newest). (4 marks)',['Pakistan is made. {{4}}','Gandhara art is made. {{2}}','Harappa is built. {{1}}','Scholars meet at the House of Wisdom. {{3}}'],1),
   CH('30. Circle the right answer. (2 marks)',[['The National Poet of Pakistan is ...',['Allama Iqbal','Ibn Sina'],0],['Archaeologists study ...',['the weather','old objects'],1]]),
   WR('31. Which topic did you like best? Write two reasons. (2 marks)',['______________________________________________________','______________________________________________________']),
   WR(...HOW))];
EXTRA['g2-maths']=[
 pg('Maths Practice Paper (5)','More place value to 1000.','Practise hundreds, tens and ones, and comparing numbers.',
  F('20. Write the number in expanded form. (4 marks)',['426 = {{400}} + {{20}} + 6','709 = 700 + {{9}}','851 = {{800}} + 50 + 1'],1),
  F('21. Write the number in words. (3 marks)',['215 = {{two hundred and fifteen}}','340 = {{three hundred and forty}}','608 = {{six hundred and eight}}'],1),
  F('22. Write the number. (3 marks)',['four hundred and seventy-two = {{472}}','nine hundred and five = {{905}}','one hundred and sixty = {{160}}'],1),
  WP('23. Rupee problems. (3 marks)',['Sana has 3 Rs 100 notes, 4 Rs 10 notes and 5 Rs 1 coins. She has Rs {{345}}.','Rs 520 is {{5}} Rs 100 notes and 2 Rs 10 notes.','A bag costs Rs 680. That is 6 Rs 100 notes and {{8}} Rs 10 notes.'])),
 pg('Maths Practice Paper (6)','Add and take away with carrying and borrowing.','Practise adding and subtracting 2-digit and 3-digit numbers.',
  F('24. Add. (4 marks)',['39 + 46 = {{85}}','57 + 28 = {{85}}','274 + 19 = {{293}}','365 + 128 = {{493}}'],2),
  F('25. Take away. (4 marks)',['70 − 34 = {{36}}','92 − 57 = {{35}}','245 − 36 = {{209}}','483 − 155 = {{328}}'],2),
  F('26. Find the missing number. (3 marks)',['45 + {{25}} = 70','{{60}} − 18 = 42','100 − {{37}} = 63'],3),
  WP('27. Word problems. (4 marks)',['A bus has 48 people. 17 get off. {{31}} people are left.','Hira read 125 pages last week and 68 pages this week. She read {{193}} pages.','A shop had 300 eggs. It sold 145. {{155}} eggs are left.','Bilal has 56 stamps. Ali has 29 more than Bilal. Ali has {{85}} stamps.'])),
 pg('Maths Practice Paper (7)','Multiply by 3 and 4. Use equal groups and doubling.','Practise the 3 and 4 times tables.',
  CN(['dog','bicycle'],'To multiply by 4, double and double again: 7 × 4 → 14 → 28. Groups of 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30.','Times tables'),
  BX('28. Count in 3s and 4s. (6 marks)',['3|6|{{9}}|12|{{15}}|18|{{21}}','4|8|{{12}}|16|{{20}}|24|{{28}}']),
  F('29. Double, then double again. (3 marks)',['5 × 4: 10 → {{20}}','8 × 4: 16 → {{32}}','9 × 4: 18 → {{36}}'],3),
  F('30. Turn it around. (4 marks)',['3 × 7 = 21, so 7 × 3 = {{21}}','4 × 9 = 36, so 9 × 4 = {{36}}','2 × 3 = {{6}}','12 × 3 = {{36}}'],2),
  CH('31. Circle the right answer. (2 marks)',[['4 groups of 3 is ...',['7','12'],1],['Which is in the 4 times table?',['32','30'],0]]),
   WP('32. Word problems. (2 marks)',['There are 6 tables with 4 chairs at each. There are {{24}} chairs.','9 children each have 3 pencils. They have {{27}} pencils.'])),
 pg('Maths Practice Paper (8)','Shopping in 3s and 4s, and halves, thirds and quarters.','Practise multiplication word problems and fractions.',
  WP('33. Word problems. (4 marks)',['Samosas cost Rs 4 each. 6 samosas cost Rs {{24}}.','A box holds 3 cakes. 9 boxes hold {{27}} cakes.','A table has 4 legs. 8 tables have {{32}} legs.','12 children sit in groups of 4. There are {{3}} groups.']),
  F('34. Write the fraction: one half, one third or one quarter. (3 marks)',['2 equal parts, 1 shaded: {{one half}}','4 equal parts, 1 shaded: {{one quarter}}','3 equal parts, 1 shaded: {{one third}}'],1),
  F('35. Fractions of amounts. (4 marks)',['half of 30 = {{15}}','a quarter of 20 = {{5}}','a third of 21 = {{7}}','a quarter of 40 = {{10}}'],2),
  CH('36. Is it a fair half? Circle. (2 marks)',[['A roti cut into 2 equal parts.',0],['A cake cut into 1 big piece and 1 small piece.',1]],['fair','not fair'])),
 pg('Maths Practice Paper (9)','Read and write the time to 5 minutes.','Practise time to 5 minutes and time problems.',
  MA('37. Match the time. Write the letter in the box. (4 marks)',['6:25','8:40','1:15','4:55'],['twenty-five past six','twenty to nine','quarter past one','five to five']),
  F('38. What time will it be? (3 marks)',['10 minutes after 3:20 is {{3:30}}','20 minutes after 5:45 is {{6:05}}','15 minutes before 7:10 is {{6:55}}'],1),
  WP('39. Time problems. (3 marks)',['Break starts at 10:30 and lasts 20 minutes. It ends at {{10:50}}.','Ali walks to school from 7:35 to 7:50. He walks for {{15}} minutes.','A film starts at 5:05 and ends at 5:55. It lasts {{50}} minutes.']),
  F('40. Fill in. (4 marks)',['There are {{60}} minutes in one hour.','Half an hour is {{30}} minutes.','A quarter of an hour is {{15}} minutes.','From one number to the next the minute hand moves {{5}} minutes.'],1)),
 pg('Maths Practice Paper (10)','Think hard and check your work. Add up your marks from all ten pages.','Reason about numbers, spot mistakes and solve puzzles.',
  CH('41. True or false? Circle. (4 marks)',[['In 572 the 7 is worth 70.',0],['6 × 4 = 28',1],['A quarter of 16 is 4.',0],['Twenty to six is 6:40.',1]],TF),
  F('42. Spot the mistake and write the right answer. (3 marks)',['58 + 27 = 75. Right answer: {{85}}','64 − 38 = 34. Right answer: {{26}}','8 × 3 = 21. Right answer: {{24}}'],1),
  F('43. Number puzzles. (3 marks)',['I am a 3-digit number with 4 hundreds, 0 tens and 9 ones. I am {{409}}.','I am in the 3 and the 4 times tables and less than 20. I am {{12}}.','The biggest 3-digit number you can make with 5, 2 and 8 is {{852}}.'],1),
  WR('44. Explain: Sara says half of 14 is 8. Is she right? Explain. (2 marks)',['______________________________________________________']),
  WR(...HOW))
];
EXTRA['g2-science']=[
 pg('Science Practice Paper (5)','Our senses help us learn about the world and keep us safe.','Practise the five senses and how they keep us safe.',
  CP('15. Which sense do you use most? Circle. (4 marks)',[['musical-note','hearing a song',1],['rose','smelling a rose',2],['eye','seeing a rainbow',0],['ice','feeling cold ice',3]],['sight','hearing','smell','touch']),
  CH('16. Sweet, sour, salty or bitter? Circle. (4 marks)',[['a lemon',1],['a candy',0],['salted peanuts',2],['black coffee',3]],['sweet','sour','salty','bitter']),
  MA('17. Match the animal to its strong sense. Write the letter in the box. (3 marks)',['owl','dog','snake'],['sees well at night','smells things far away','flicks its tongue to pick up smells'])),
 pg('Science Practice Paper (6)','Read a thermometer. Think about heat moving.','Practise temperature, heat and keeping warm.',
  CN(['thermometer','snowflake','fire'],'A thermometer measures temperature in degrees Celsius (°C). A bigger number means hotter. Heat moves from hot things to cold things.','Temperature'),
  WP('18. Temperature sums. (3 marks)',['It was 12 °C in the morning and 20 °C at noon. It got {{8}} degrees warmer.','Chai is 80 °C. It cools by 30 degrees. Now it is {{50}} °C.','Lahore is 35 °C and Murree is 20 °C. Lahore is {{15}} degrees hotter.']),
  CH('19. Hot or cold? Circle. (4 marks)',[['an ice cube',1],['a fire',0],['a snowman',1],['hot chai',0]],['hot','cold']),
  CH('20. True or false? Circle. (2 marks)',[['A wool scarf keeps our heat in.',0],['Ice melts faster in a freezer.',1]],TF)),
 pg('Science Practice Paper (7)','Test which things a magnet attracts.','Practise magnetic and non-magnetic materials and poles.',
  CP('21. Magnetic or not? Circle. (4 marks)',[['key','an iron key',0],['pencil','a wooden pencil',1],['coin','a steel coin',0],['glass-of-milk','a glass',1]],['magnetic','not magnetic']),
  CH('22. Push or pull? Circle. (4 marks)',[['N pole near S pole',['push apart','pull together'],1],['S pole near S pole',['push apart','pull together'],0],['N pole near N pole',['push apart','pull together'],0],['S pole near N pole',['push apart','pull together'],1]]),
  WR('23. A magnet can pull a paperclip through paper. Write one more thing a magnet can work through. (1 mark)',['______________________________________________________']),
   CH('24. Circle the right answer. (3 marks)',[['A magnet is strongest at its ...',['poles','middle'],0],['Magnets attract things made of ...',['plastic','iron'],1],['A compass needle is a small ...',['magnet','battery'],0]])),
 pg('Science Practice Paper (8)','Sound is made by vibrations.','Practise how sound is made, pitch and loudness.',
  CN(['drum','guitar','ear'],'When something vibrates, it makes a sound. The sound travels through the air to our ears. Fast vibrations make high sounds. Slow vibrations make low sounds.','Sound'),
  CP('25. How do you make the sound? Circle. (4 marks)',[['drum','drum',0],['guitar','guitar',1],['trumpet','trumpet',2],['bell','bell',3]],['hit','pluck','blow','shake']),
  CH('26. High or low sound? Circle. (4 marks)',[['a small bird tweeting',0],['a big lion roaring',1],['a whistle',0],['an elephant rumbling',1]],['high','low']),
  CH('27. Loud or soft? Circle. (3 marks)',[['a whisper',1],['fireworks',0],['a cat purring',1]],['loud','soft'])),
 pg('Science Practice Paper (9)','Weather changes day by day. Seasons come round each year.','Practise weather, seasons and dressing for the weather.',
  BK(['summer','autumn','winter','spring']),
  F('28. Fill in the season in Pakistan. (4 marks)',['Leaves fall from the trees in {{autumn}}.','It is very hot in {{summer}}.','We wear jumpers and caps in {{winter}}.','Flowers bloom in {{spring}}.'],1),
  CP('29. What should you wear? Circle the weather. (4 marks)',[['coat','a coat',1],['sunglasses','sunglasses',0],['umbrella-with-rain-drops','an umbrella',2],['scarf','a scarf',1]],['sunny day','cold day','rainy day']),
  MA('30. Match the tool to what it measures. Write the letter in the box. (3 marks)',['thermometer','rain gauge','wind sock'],['how hot or cold it is','how much rain fell','which way the wind blows']),
  CH('31. Circle the right answer. (2 marks)',[['The monsoon brings ...',['heavy rain','snow in Karachi'],0],['Weather can change ...',['only once a year','from day to day'],1]])),
 pg('Science Practice Paper (10)','Think like a scientist. Add up your marks from all ten pages.','Reason about senses, heat, magnets, sound and weather.',
  CH('32. True or false? Circle. (5 marks)',[['We taste with our tongue.',0],['Water freezes at 100 °C.',1],['A magnet attracts plastic.',1],['An echo is a sound that bounces back.',0],['Spring comes after winter.',0]],TF),
  F('33. Spot the mistake. Write the right word. (3 marks)',['We hear with our eyes. → {{ears}}','Ice melts when it gets cold. → {{warm}}','A drum makes sound when it stops moving. → {{vibrates}}'],1),
  WR('34. Explain why we wear wool in winter. (2 marks)',['______________________________________________________','______________________________________________________']),
  WR('35. Plan a test: how would you find out which things a magnet attracts? (2 marks)',['______________________________________________________','______________________________________________________']),
  WR(...HOW))
];
EXTRA['g2-social']=[
  pg('Social Studies Practice Paper (5)','The local government looks after our town.','Practise local government and services.',
   MA('13. Match the service to what it does. Write the letter in the box. (4 marks)',['water supply','rubbish collection','street lights','parks'],['brings clean water to homes','takes rubbish away','light up roads at night','give us places to play']),
   WP('14. Town sums. (3 marks)',['A town has 20 street lights. 6 are broken. {{14}} work.','A park has 4 rows of 4 trees. It has {{16}} trees.','A rubbish truck visits 3 streets each day. In 5 days it visits {{15}} streets.']),
   CH('15. Good for our town or not? Circle. (3 marks)',[['putting litter in the bin',0],['writing on park walls',1],['saving water',0]],['good','not good']),
   WR('16. If you were mayor, what would you fix first? (2 marks)',['______________________________________________________'])),
  pg('Social Studies Practice Paper (6)','Money, saving and spending wisely.','Practise money and saving.',
   WP('17. Money problems. (4 marks)',['A pencil costs Rs 15. A rubber costs Rs 10. Together they cost Rs {{25}}.','Ali has three Rs 10 notes. He has Rs {{30}}.','A book costs Rs 120. Sana has saved Rs 70. She needs Rs {{50}} more.','Bilal saves Rs 5 a day for 7 days. He saves Rs {{35}}.']),
   CH('18. Save or spend? Circle the wiser choice. (3 marks)',[['You want a bicycle next month.',['save','spend it all on sweets'],0],['You need a new school bag.',['spend','do nothing'],0],['You get Eidi money.',['save some','lose it'],0]]),
   CP('19. Need or want? Circle. (4 marks)',[['house','a home',0],['lollipop','a lollipop',1],['t-shirt','school clothes',0],['joystick','a game controller',1]],['need','want'])),
  pg('Social Studies Practice Paper (7)','Shops and markets help us get goods and services.','Practise markets and shops.',
   BK(['farm','market','shop']),
   CY('20. From farm to shop. Fill in. (3 marks)',[['farmer','Tomatoes grow on a {{farm}}'],['package','A truck takes them to the {{market}}'],['convenience-store','We buy them at a {{shop}}']]),
   WP('21. Shopping list. (3 marks)',['Eggs cost Rs 30 for 6. 12 eggs cost Rs {{60}}.','Milk Rs 45 and bread Rs 35 cost Rs {{80}} together.','Umar pays Rs 100 for things costing Rs 80. His change is Rs {{20}}.']),
   CH('22. True or false? Circle. (3 marks)',[['Honest shopkeepers give the right change.',0],['A receipt shows what we paid.',0],['We should take things without paying.',1]],TF)),
  pg('Social Studies Practice Paper (8)','Animals need kindness and care.','Practise caring for animals.',
   CP('23. Pet or wild animal? Circle. (4 marks)',[['cat','cat',0],['lion','lion',1],['parrot','pet parrot',0],['crocodile','crocodile',1]],['pet','wild']),
   MA('24. Match the animal to its food. Write the letter in the box. (4 marks)',['cow','rabbit','cat','bird'],['grass','carrots','fish','seeds']),
   CH('25. Safe or not safe? Circle. (3 marks)',[['Ask the owner before you touch a dog.',0],['Pull a stray dog\'s tail.',1],['Wash your hands after touching a pet.',0]],['safe','not safe']),
   WR('26. Write two ways to help a stray cat in winter. (2 marks)',['1. ____________________   2. ____________________'])),
  pg('Social Studies Practice Paper (9)','Good neighbours help and respect each other.','Practise being a good neighbour.',
   CH('27. Good neighbour or not? Circle. (4 marks)',[['sharing food on Eid',0],['playing loud music at midnight',1],['helping carry heavy bags',0],['throwing rubbish in front of their gate',1]],['good','not good']),
   BK(['China','India','Iran','Afghanistan']),
   F('28. Pakistan\'s four neighbour countries. Fill in. (4 marks)',['{{China}}, {{India}}, {{Iran}} and {{Afghanistan}}'],1),
   CH('29. What should you do? Circle. (3 marks)',[['Your neighbour is ill.',['ask how you can help','laugh'],0],['Your ball breaks their window.',['run away','say sorry and tell a grown-up'],1],['A new family moves in.',['say hello','ignore them'],0]]),
   WR('30. Write one kind thing you can do for a neighbour. (2 marks)',['______________________________________________________'])),
  pg('Social Studies Practice Paper (10)','Think about all five topics. Add up your marks from all ten pages.','Mixed social studies reasoning.',
   CH('31. Spot the mistake. Right or wrong? Circle. (4 marks)',[['A mayor leads a big city.',0],['A want is something we must have to live.',1],['A haircut is a service.',0],['Pets do not need water.',1]],['right','wrong']),
   CH('32. Which is the odd one out? Circle. (4 marks)',[['',['tiger','bakery','chemist'],0],['',['coin','tree','note'],1],['',['China','Iran','Lahore'],2],['',['parrot','sofa','goat'],1]]),
   WR('33. Write how you can help your town, an animal and a neighbour. (3 marks)',['Town: ______________________________________________','Animal: ____________________________________________','Neighbour: _________________________________________']),
   WR(...HOW))];
EXTRA['g2-urdu']=[
 pg('امتحانی پرچہ (۵)|Practice paper 5','کہانی پڑھیں اور سوالوں کے جواب دیں۔','Practise reading a second story and answering questions.',
  PA('بلال کا پودا\nبلال نے گملے میں ایک بیج بویا۔ وہ ہر صبح اسے پانی دیتا تھا۔ ایک دن ننھا سا پودا نکل آیا۔ بلال خوشی سے اچھلنے لگا۔ کچھ دنوں بعد پودے پر ایک پیلا پھول کھلا۔ ابو نے کہا: "محنت کا پھل میٹھا ہوتا ہے۔"'),
  CH('۱۲۔ صحیح جواب پر دائرہ لگائیں۔ (۴ نمبر)',[['بلال نے بیج کہاں بویا؟',['گملے میں','کھیت میں'],0],['وہ پودے کو کب پانی دیتا تھا؟',['ہر شام','ہر صبح'],1],['پھول کس رنگ کا تھا؟',['پیلا','لال'],0],['ابو نے کیا کہا؟',['جلدی کرو','محنت کا پھل میٹھا ہوتا ہے'],1]]),
  CH('۱۳۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۲ نمبر)',[['بلال نے گملے میں بیج بویا۔',0],['پودا ایک دن میں بڑا ہو گیا۔',1]],['صحیح','غلط'])),
 pg('امتحانی پرچہ (۶)|Practice paper 6','کہانی "بلال کا پودا" کے بارے میں سوال۔','Practise story order and words from the story.',
  F('۱۴۔ کہانی کی ترتیب: ۱ سے ۴ تک نمبر لکھیں۔ (۴ نمبر)',['پودے پر پھول کھلا۔ {{۳}}','بلال نے بیج بویا۔ {{۱}}','ابو نے شاباش دی۔ {{۴}}','ننھا پودا نکل آیا۔ {{۲}}'],1,1),
  CH('۱۵۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۳ نمبر)',[['بلال پودے کو پانی دیتا تھا۔',0],['پھول نیلا تھا۔',1],['بلال خوش ہوا۔',0]],['صحیح','غلط']),
  F('۱۶۔ کہانی سے فعل ڈھونڈ کر لکھیں۔ (۳ نمبر)',['بلال نے بیج {{بویا}}۔','وہ پودے کو پانی {{دیتا}} تھا۔','پودے پر پھول {{کھلا}}۔'],1,1)),
 pg('امتحانی پرچہ (۷)|Practice paper 7','فعل کام کا نام ہے۔','Practise more verbs (fel).',
  CH('۱۷۔ فعل پر دائرہ لگائیں۔ (۴ نمبر)',[['سارہ خط لکھتی ہے۔',['لکھتی','خط'],0],['گھوڑا تیز دوڑتا ہے۔',['گھوڑا','دوڑتا'],1],['ہم پانی پیتے ہیں۔',['پیتے','پانی'],0],['ابو اخبار پڑھتے ہیں۔',['اخبار','پڑھتے'],1]]),
  BK(['اڑتا','گاتی','بہتا','چمکتا']),
  F('۱۸۔ خالی جگہ میں صحیح فعل لکھیں۔ (۴ نمبر)',['سورج {{چمکتا}} ہے۔','دریا {{بہتا}} ہے۔','کوئل {{گاتی}} ہے۔','جہاز {{اڑتا}} ہے۔'],2,1),
   CH('۱۹۔ کون سا لفظ فعل ہے؟ دائرہ لگائیں۔ (۳ نمبر)',[['',['کھیلنا','کتاب'],0],['',['میز','لکھنا'],1],['',['دوڑنا','قلم'],0]])),
 pg('امتحانی پرچہ (۸)|Practice paper 8','صفت کسی اسم کی خوبی یا خامی بتاتی ہے۔','Practise more describing words (sifat).',
  CH('۲۰۔ صفت پر دائرہ لگائیں۔ (۴ نمبر)',[['نیلا آسمان',['نیلا','آسمان'],0],['نرم کمبل',['کمبل','نرم'],1],['اونچا پہاڑ',['اونچا','پہاڑ'],0],['ٹھنڈی ہوا',['ہوا','ٹھنڈی'],1]]),
  MA('۲۱۔ الٹ صفت ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)',['لمبا','صاف','نیا','بھاری'],['چھوٹا','گندا','پرانا','ہلکا']),
   BK(['میٹھا','لمبا']),
   F('۲۲۔ صفت لکھ کر جملہ پورا کریں۔ (۲ نمبر)',['آم {{میٹھا}} ہے۔','زرافہ {{لمبا}} ہے۔'],1,1)),
 pg('امتحانی پرچہ (۹)|Practice paper 9','سردی کی نظم پڑھیں۔','Practise a winter poem and rhyming words.',
  PA('سردی آئی\nسردی آئی، سردی آئی\nساتھ میں لائی گرم رضائی\nدھند نے سارا شہر چھپایا\nامی نے گاجر کا حلوہ بنایا'),
  CH('۲۳۔ صحیح جواب پر دائرہ لگائیں۔ (۳ نمبر)',[['سردی اپنے ساتھ کیا لائی؟',['گرم رضائی','آم'],0],['شہر کس نے چھپایا؟',['بارش نے','دھند نے'],1],['امی نے کیا بنایا؟',['گاجر کا حلوہ','کھیر'],0]]),
  F('۲۴۔ نظم سے ہم قافیہ لفظ لکھیں۔ (۲ نمبر)',['آئی : {{رضائی}}','چھپایا : {{بنایا}}'],2,1),
   CH('۲۵۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۲ نمبر)',[['یہ نظم سردی کے بارے میں ہے۔',0],['اس نظم میں آم کا ذکر ہے۔',1]],['صحیح','غلط'])),
 pg('امتحانی پرچہ (۱۰)|Practice paper 10','پیراگراف لکھیں۔ دسوں صفحوں کے نمبر جمع کریں۔','Practise writing a short paragraph.',
  BK(['پہلے','پھر','آخر میں']),
  F('۲۶۔ جوڑنے والے لفظ لکھیں۔ (۳ نمبر)',['{{پہلے}} میں نے منہ دھویا۔','{{پھر}} میں نے ناشتہ کیا۔','{{آخر میں}} میں سکول گیا۔'],1,1),
  WR('۲۷۔ "میرا پسندیدہ کھیل" پر چار جملے لکھیں۔ (۴ نمبر)',['______________________________________________','______________________________________________','______________________________________________','______________________________________________']),
  WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________ آتا ہے۔']))];

 addPaper('g2-maths',[
  pg('Maths Practice Paper (1)',ASK+'150.','Practise place value to 1000 for the term 2 test.',
   SC(150),
   F('1. Write the number. (4 marks)',['3 hundreds, 4 tens and 7 ones = {{347}}','6 hundreds, 0 tens and 2 ones = {{602}}','500 + 80 + 1 = {{581}}','900 + 9 = {{909}}'],2),
   F('2. What is the 5 worth? (4 marks)',['452 → {{50}}','538 → {{500}}','795 → {{5}}','250 → {{50}}'],4),
   F('3. Write >, < or =. (4 marks)',['345 {{<}} 354','812 {{>}} 128','600 {{=}} 600','479 {{<}} 497'],4),
   F('4. Order from smallest to biggest. (2 marks)',['305, 530, 350, 503 → {{305, 350, 503, 530}}','199, 910, 901, 190 → {{190, 199, 901, 910}}'],1),
   BX('5. Continue the pattern. (4 marks)',['120|130|{{140}}|150|{{160}}','700|600|{{500}}|400|{{300}}'])),
  pg('Maths Practice Paper (2)','Add and take away. Remember to carry and to borrow.','Practise adding and subtracting with regrouping.',
   F('6. 10 more, 10 less, 100 more, 100 less. (4 marks)',['100 more than 245 = {{345}}','10 less than 803 = {{793}}','10 more than 395 = {{405}}','100 less than 612 = {{512}}'],2),
   F('7. Add. (4 marks)',['27 + 15 = {{42}}','48 + 36 = {{84}}','156 + 27 = {{183}}','238 + 145 = {{383}}'],2),
   F('8. Take away. (4 marks)',['42 − 17 = {{25}}','63 − 28 = {{35}}','81 − 46 = {{35}}','352 − 128 = {{224}}'],2),
   WP('9. Word problems. (3 marks)',['A shop had 145 mangoes. It sold 38. There are {{107}} mangoes left.','Ayan has Rs 75. His Nani gives him Rs 48. Now he has Rs {{123}}.','A school has 236 girls and 218 boys. There are {{454}} children.']),
   CH('10. Right or wrong? Circle. (2 marks)',[['36 + 27 = 53',1],['50 − 23 = 27',0]],['right','wrong'])),
  pg('Maths Practice Paper (3)','Multiply by 3 and 4. Find fractions of shapes and amounts.','Practise the 3 and 4 times tables and fractions.',
   F('11. Multiply. (6 marks)',['3 × 3 = {{9}}','5 × 3 = {{15}}','8 × 3 = {{24}}','4 × 4 = {{16}}','6 × 4 = {{24}}','10 × 4 = {{40}}'],3),
   F('12. Find the missing number. (3 marks)',['{{5}} × 4 = 20','3 × {{9}} = 27','{{7}} × 4 = 28'],3),
   WP('13. Word problems. (3 marks)',['A dog has 4 legs. 4 dogs have {{16}} legs.','Pencils come in packs of 3. 7 packs have {{21}} pencils.','A tricycle has 3 wheels. 6 tricycles have {{18}} wheels.']),
   CN(['pizza','pie'],'A fraction is an equal part of a whole. Half: share into 2 equal parts. A third: 3 equal parts. A quarter: 4 equal parts.','Fractions'),
   F('14. Fractions of amounts. (4 marks)',['half of 18 = {{9}}','a quarter of 12 = {{3}}','a third of 15 = {{5}}','half of 50 = {{25}}'],4),
   CH('15. Circle the right answer. (3 marks)',[['A pizza is cut into 4 equal parts. Each part is ...',['a half','a quarter'],1],['A cake is cut into 3 equal parts. Each part is ...',['a third','a quarter'],0],['Two halves make ...',['one quarter','one whole'],1]])),
  pg('Maths Practice Paper (4)','Tell the time to 5 minutes. Keep going: this paper has ten pages.','Practise telling the time to 5 minutes and how long things take.',
   F('16. Write the time in words. (4 marks)',['3:20 = {{twenty past three}}','7:45 = {{quarter to eight}}','9:05 = {{five past nine}}','11:30 = {{half past eleven}}'],2),
   F('17. Write the time with numbers. (3 marks)',['ten past four = {{4:10}}','twenty-five to six = {{5:35}}','quarter past two = {{2:15}}'],3),
   WP('18. How long? (3 marks)',['A lesson starts at 9:10 and ends at 9:40. It lasts {{30}} minutes.','The bus leaves at 2:15 and arrives at 2:50. The trip takes {{35}} minutes.','A cake goes in the oven at 4:05 and bakes for 25 minutes. It comes out at {{4:30}}.']),
   CH('19. Circle the right answer. (2 marks)',[['The minute hand points to 9. It is ...',['quarter past','quarter to'],1],['One hour has ...',['60 minutes','100 minutes'],0]])),].concat(EXTRA['g2-maths']));

 addPaper('g2-english',[
  pg('English Practice Paper (1)',ASK+'109.','Practise reading a story and answering questions.',
   SC(109),
   PA('A Snowy Day in Murree\nLast December, Zain and his family drove to Murree. At the top, snow lay everywhere, as white as milk. Zain ran outside happily and built a snowman with his little sister. Their fingers were as cold as ice, so Ammi gave them hot chai. That night Zain wrote in his diary: "Murree is the most beautiful place in the world!"'),
   CH('1. Circle the right answer. (4 marks)',[['When did the family go to Murree?',['last December','last June'],0],['How did they travel?',['by train','by car'],1],['What did Zain build?',['a snowman','a sandcastle'],0],['What did Ammi give them?',['cold juice','hot chai'],1]]),
   F('2. Find it in the story. (3 marks)',['The adverb that tells how Zain ran: {{happily}}','The snow was as white as {{milk}}.','Their fingers were as cold as {{ice}}.'],1),
   CH('3. Fact or opinion? Circle. (2 marks)',[['Murree is in the hills.',0],['Murree is the most beautiful place in the world.',1]],['fact','opinion'])),
  pg('English Practice Paper (2)','An adverb tells us more about a verb: how, when, where or how often.','Practise adverbs.',
   CH('4. Circle the adverb. (4 marks)',[['The turtle walked slowly.',['turtle','slowly'],1],['Hina sang sweetly.',['sweetly','Hina'],0],['We will go tomorrow.',['go','tomorrow'],1],['The children played outside.',['outside','children'],0]]),
   F('5. Make the adverb. (4 marks)',['slow → {{slowly}}','happy → {{happily}}','careful → {{carefully}}','easy → {{easily}}'],2),
   CH('6. What does the adverb tell us? Circle. (4 marks)',[['We will play outside.',2],['The baby slept peacefully.',0],['Dada Jan came yesterday.',1],['Put the books here.',2]],['how','when','where']),
   BK(['always','never','sometimes']),
   F('7. Fill in an adverb of how often. (3 marks)',['The sun {{always}} rises in the east.','A fish can {{never}} climb a tree.','It {{sometimes}} rains in winter.'],1)),
  pg('English Practice Paper (3)','A simile compares two things using like or as. A fact can be checked. An opinion is what someone thinks.','Practise similes, facts and opinions.',
   BK(['bee','lion','snail','giraffe']),
   F('8. Finish the simile. (4 marks)',['as busy as a {{bee}}','as brave as a {{lion}}','as slow as a {{snail}}','as tall as a {{giraffe}}'],2),
   CH('9. Simile or not? Circle. (3 marks)',[['Her smile was like sunshine.',0],['The cat sat on the mat.',1],['He ran as fast as the wind.',0]],['simile','not a simile']),
   CH('10. Fact or opinion? Circle. (4 marks)',[['Lahore is a city in Pakistan.',0],['Mangoes are the best fruit.',1],['A week has seven days.',0],['Winter is more fun than summer.',1]],['fact','opinion']),
   WR('11. Write one fact and one opinion about mangoes. (2 marks)',['Fact: ______________________________________________','Opinion: ___________________________________________'])),
  pg('English Practice Paper (4)','Think about book reviews and poems. Keep going: this paper has ten pages.','Practise book reviews, rhyme and writing a winter poem.',
   MA('12. Match the part of a book review to what it tells. Write the letter in the box. (4 marks)',['title','author','star rating','opinion'],['the name of the book','the person who wrote it','how many stars out of five','what you think of the book']),
   CH('13. Circle the word that rhymes. (4 marks)',[['snow',['go','sun'],0],['cold',['cat','gold'],1],['night',['bright','day'],0],['tree',['leaf','free'],1]]),
   WR('14. Write an acrostic poem for SNOW. Start each line with the letter. (4 marks)',['S ____________________________________________','N ____________________________________________','O ____________________________________________','W ____________________________________________'])),].concat(EXTRA['g2-english']));

 addPaper('g2-urdu',[
  pg('امتحانی پرچہ (۱)|Practice paper 1','ہر سوال کریں۔ ۸۷ میں سے نمبر دیں۔','Practise reading a story and answering questions for the term 2 test.',
   SCU(87),
   PA('ننھی چڑیا\nسردیوں کی ایک صبح بہت ٹھنڈ تھی۔ ایک ننھی چڑیا درخت پر بیٹھی کانپ رہی تھی۔ سارہ نے کھڑکی سے اسے دیکھا۔ وہ جلدی سے باہر گئی اور ایک پرانے ڈبے میں نرم کپڑا رکھ دیا۔ پھر اس نے پیالے میں دانہ ڈالا۔ چڑیا اڑ کر ڈبے میں آ گئی اور دانہ کھانے لگی۔ سارہ بہت خوش ہوئی۔'),
   CH('۱۔ صحیح جواب پر دائرہ لگائیں۔ (۳ نمبر)',[['چڑیا کہاں بیٹھی تھی؟',['درخت پر','چھت پر'],0],['موسم کیسا تھا؟',['گرم','ٹھنڈا'],1],['سارہ نے ڈبے میں کیا رکھا؟',['نرم کپڑا','کتاب'],0]]),
   CH('۲۔ صحیح یا غلط؟ دائرہ لگائیں۔ (۲ نمبر)',[['چڑیا سردی سے کانپ رہی تھی۔',0],['سارہ نے چڑیا کو بھگا دیا۔',1]],['صحیح','غلط'])),
  pg('امتحانی پرچہ (۲)|Practice paper 2','فعل کام کا نام ہے۔','Practise verbs (fel).',
   CH('۳۔ فعل پر دائرہ لگائیں۔ (۴ نمبر)',[['احمد کھانا کھاتا ہے۔',['احمد','کھاتا'],1],['بچے پارک میں کھیلتے ہیں۔',['کھیلتے','پارک'],0],['چڑیا اڑتی ہے۔',['چڑیا','اڑتی'],1],['امی کھانا پکاتی ہیں۔',['پکاتی','امی'],0]]),
   BK(['بھونکتا','تیرتی','پڑھتا','سوتی']),
   F('۴۔ خالی جگہ میں صحیح فعل لکھیں۔ (۴ نمبر)',['کتا رات کو {{بھونکتا}} ہے۔','مچھلی پانی میں {{تیرتی}} ہے۔','علی کتاب {{پڑھتا}} ہے۔','بلی دھوپ میں {{سوتی}} ہے۔'],2,1),
   MA('۵۔ الٹے فعل ملائیں۔ خانے میں حرف لکھیں۔ (۴ نمبر)',['آنا','ہنسنا','اٹھنا','کھولنا'],['جانا','رونا','بیٹھنا','بند کرنا'])),
  pg('امتحانی پرچہ (۳)|Practice paper 3','صفت کسی چیز کی خوبی یا خامی بتاتی ہے۔','Practise describing words (sifat).',
   CH('۶۔ صفت پر دائرہ لگائیں۔ (۴ نمبر)',[['لال سیب',['لال','سیب'],0],['میٹھا آم',['آم','میٹھا'],1],['بڑا ہاتھی',['بڑا','ہاتھی'],0],['ٹھنڈا پانی',['پانی','ٹھنڈا'],1]]),
   F('۷۔ الٹ صفت لکھیں۔ (۴ نمبر)',['بڑا : {{چھوٹا}}','گرم : {{ٹھنڈا}}','موٹا : {{پتلا}}','اچھا : {{برا}}'],2,1),
   BK(['کھٹا','بڑا','گرم']),
   FP('۸۔ تصویر دیکھ کر صفت لکھیں۔ (۳ نمبر)',[['lemon','{{کھٹا}} لیموں'],['elephant','{{بڑا}} ہاتھی'],['sun','{{گرم}} سورج']],3)),
  pg('امتحانی پرچہ (۴)|Practice paper 4','پیراگراف اور نظم۔ پرچہ دس صفحوں کا ہے۔','Practise paragraphs, rhyming words and writing.',
   CH('۹۔ کون سا جملہ الگ ہے؟ دائرہ لگائیں۔ (۲ نمبر)',[['سردیوں کا دن:',['ہم گرم کپڑے پہنتے ہیں۔','ہم سمندر میں تیرتے ہیں۔'],1],['میرا سکول:',['میری بلی سفید ہے۔','میرا سکول بڑا ہے۔'],0]]),
   CH('۱۰۔ ہم قافیہ لفظ پر دائرہ لگائیں۔ (۳ نمبر)',[['رات',['بات','دن'],0],['ہوا',['پانی','دوا'],1],['برف',['ٹھنڈ','حرف'],1]]),
   WR('۱۱۔ "سردیوں کا دن" پر تین جملے لکھیں۔ (۳ نمبر)',['______________________________________________','______________________________________________','______________________________________________'])),].concat(EXTRA['g2-urdu']));

 addPaper('g2-science',[
  pg('Science Practice Paper (1)',ASK+'113.','Practise our senses for the term 2 test.',
   SC(113),
   MA('1. Match the sense organ to its sense. Write the letter in the box. (5 marks)',['eyes','ears','nose','tongue','skin'],['sight','hearing','smell','taste','touch']),
   CH('2. Which sense do you use? Circle. (4 marks)',[['to read a book',['sight','hearing'],0],['to hear the school bell',['touch','hearing'],1],['to feel soft wool',['touch','taste'],0],['to know a lemon is sour',['smell','taste'],1]]),
   CH('3. True or false? Circle. (2 marks)',[['Our senses help keep us safe.',0],['It is safe to look straight at the Sun.',1]],TF)),
  pg('Science Practice Paper (2)','Think about hot and cold, melting and freezing.','Practise temperature, melting and freezing.',
   BK(['0','100','37','thermometer']),
   F('4. Fill in. (4 marks)',['Water freezes into ice at {{0}} °C.','Water boils at {{100}} °C.','A healthy body is about {{37}} °C.','We measure temperature with a {{thermometer}}.'],1),
   CH('5. Melts or freezes? Circle. (3 marks)',[['ice cream left in the sun',0],['water put in the freezer',1],['butter in a hot pan',0]],['melts','freezes']),
   CH('6. Circle the right answer. (2 marks)',[['Which is hotter?',['25 °C','15 °C'],0],['Which is colder?',['40 °C','10 °C'],1]]),
   CH('7. True or false? Circle. (3 marks)',[['Heat moves from hot things to cold things.',0],['A wool jumper keeps our heat in.',0],['A metal spoon in hot chai stays cold.',1]],TF)),
  pg('Science Practice Paper (3)','Magnets pull some things and not others.','Practise magnets and poles.',
   CN(['magnet','paperclip'],'A magnet attracts things made of iron or steel. Every magnet has a north pole (N) and a south pole (S). Different poles attract. Same poles repel.','Magnets'),
   CP('8. Will the magnet attract it? Circle. (4 marks)',[['paperclip','a steel paperclip',0],['wood','a wooden block',1],['nut-and-bolt','an iron bolt',0],['page-with-curl','a sheet of paper',1]],['yes','no']),
   CH('9. Attract or repel? Circle. (3 marks)',[['N and S',0],['N and N',1],['S and S',1]],['attract','repel']),
   F('10. Fill in. (2 marks)',['The two ends of a magnet are called {{poles}}.','A magnet attracts things made of iron or {{steel}}.'],1),
   WR('11. Write two places where magnets are used. (2 marks)',['1. ____________________   2. ____________________'])),
  pg('Science Practice Paper (4)','Sound, weather and seasons. Keep going: this paper has ten pages.','Practise sound, weather and seasons.',
   CH('12. Circle the right answer. (4 marks)',[['Sound is made when something ...',['vibrates','melts'],0],['A small bird makes a ... sound.',['high','low'],0],['A sound that bounces back is an ...',['magnet','echo'],1],['A whisper is ...',['loud','soft'],1]]),
   CH('13. Which season is it in Pakistan? Circle. (4 marks)',[['Cold, foggy mornings in December',['winter','summer'],0],['Heavy rain in late summer',['spring','monsoon'],1],['Flowers bloom and the weather is pleasant',['spring','winter'],0],['Very hot days in June',['autumn','summer'],1]]),
   BK(['sunny','rainy','snowy']),
   FP('14. Write the weather. (3 marks)',[['sun','{{sunny}}'],['cloud-with-rain','{{rainy}}'],['cloud-with-snow','{{snowy}}']],3)),].concat(EXTRA['g2-science']));

 addPaper('g2-history',[
  pg('History Practice Paper (1)',ASK+'100.','Practise the Harappan city for the term 2 test.',
   SC(100),
   CN(['brick','classical-building'],'Harappa was a great city of the Indus Valley. It was built about 4500 years ago beside the Ravi River, in Punjab, Pakistan.','Harappa'),
   CH('1. Circle the right answer. (4 marks)',[['Harappa was built beside the ...',['Ravi River','Arabian Sea'],0],['It was built about ... years ago.',['45','4500'],1],['Harappan houses were made of ...',['bricks','glass'],0],['Along the streets there were covered ...',['motorways','drains'],1]]),
   CH('2. True or false? Circle. (3 marks)',[['Harappans made small seals with animal pictures.',0],['Harappa is in Punjab.',0],['People in Harappa drove cars.',1]],TF),
   BK(['Mohenjo-daro','away']),
   F('3. Fill in. (2 marks)',['Another great Indus city, in Sindh, is {{Mohenjo-daro}}.','The drains carried dirty water {{away}} from the city.'],1)),
  pg('History Practice Paper (2)','Gandhara was a kingdom in our land about 2000 years ago.','Practise Gandhara and its art.',
   CN(['framed-picture','rock'],'Gandhara was around Peshawar, Taxila and the Swat Valley. Its artists carved calm faces and soft, wavy clothes in grey stone.','Gandhara'),
   CH('4. Circle the right answer. (4 marks)',[['Gandhara was around ...',['Peshawar','Karachi'],0],['It was most famous about ... years ago.',['20','2000'],1],['A great place of learning was ...',['Taxila','Quetta'],0],['Artists carved figures from ...',['plastic','grey stone'],1]]),
   BK(['Greece','Persia','India']),
   F('5. Gandhara art mixed ideas from three lands. Fill in. (3 marks)',['{{Greece}}, {{Persia}} and {{India}}'],1),
   CH('6. Long ago or today? Circle. (4 marks)',[['clay oil lamps',0],['mobile phones',1],['stone carvings in Taxila',0],['electric lights',1]],['long ago','today'])),
  pg('History Practice Paper (3)','Great scholars and a great poet.','Practise Islamic golden age scholars and Allama Iqbal.',
   MA('7. Match the scholar to what he is famous for. Write the letter in the box. (4 marks)',['Al-Khwarizmi','Ibn Sina','Ibn al-Haytham','Al-Biruni'],['a maths master','a great doctor','studied light and how we see','visited our land and wrote about it']),
   CN(['fountain-pen','eagle'],'Allama Muhammad Iqbal was a great poet and thinker. He dreamed of a free homeland for the Muslims of the subcontinent.','Allama Iqbal'),
   BK(['Sialkot','November','Poet','shaheen']),
   F('8. Fill in. (4 marks)',['Iqbal was born in {{Sialkot}}.','He was born on 9 {{November}} 1877.','He is the National {{Poet}} of Pakistan.','He wrote about the {{shaheen}}, an eagle that flies high.'],1),
   CH('9. Circle the right answer. (2 marks)',[['Iqbal dreamed of ...',['a free homeland for Muslims','a new airport'],0],['Iqbal wrote poems in Urdu and ...',['Chinese','Persian'],1]])),
  pg('History Practice Paper (4)','How do we learn about the past? Keep going: this paper has ten pages.','Practise sources, artefacts and timelines.',
   CN(['amphora','coin','magnifying-glass-tilted-left'],'We use clues called sources to learn about the past. An artefact is an object made and used by people long ago. Archaeologists dig up and study artefacts.','Clues from the past'),
   CH('10. Which is an artefact from long ago? Circle. (3 marks)',[['',['an old clay pot','a new phone'],0],['',['a plastic bottle','an old coin'],1],['',['a stone tool','a new pencil'],0]]),
   F('11. Number them 1, 2, 3, oldest first. (3 marks)',['Allama Iqbal is born. {{3}}','Harappa is built. {{1}}','Gandhara art is made. {{2}}'],1),
   MA('12. Match the word to its meaning. Write the letter in the box. (3 marks)',['archaeologist','timeline','source'],['a person who digs up and studies old things','shows events in the order they happened','a clue about the past'])),].concat(EXTRA['g2-history']));

 addPaper('g2-geography',[
  pg('Geography Practice Paper (1)',ASK+'102.','Practise weather maps for the term 2 test.',
   SC(102),
   BK(['sunny','rainy','snowy','foggy']),
   FP('1. Write what each weather symbol means. (4 marks)',[['sun','{{sunny}}'],['cloud-with-rain','{{rainy}}'],['cloud-with-snow','{{snowy}}'],['fog','{{foggy}}']],2),
   CH('2. Read the weather map: Karachi 24 °C, Skardu −5 °C, Lahore 18 °C, Quetta 8 °C. Circle. (3 marks)',[['Which city is colder?',['Karachi','Skardu'],1],['Which city may have snow?',['Skardu','Karachi'],0],['How much warmer is Lahore than Quetta?',['10 °C','26 °C'],0]]),
   CH('3. True or false? Circle. (2 marks)',[['A weather map uses symbols.',0],['The weather is the same every day.',1]],TF)),
  pg('Geography Practice Paper (2)','Pakistan has some of the highest mountains in the world.','Practise the mountains of Pakistan.',
   CN(['snow-capped-mountain','goat'],'Most of our high mountains are in the north. The snow leopard and the markhor, our national animal, live there.','Mountains of Pakistan'),
   CH('4. Circle the right answer. (4 marks)',[['K2 is the ... highest mountain in the world.',['second','tenth'],0],['K2 is in the ... range.',['Kirthar','Karakoram'],1],['Our national animal is the ...',['markhor','camel'],0],['The snow leopard lives in ...',['deserts','high mountains'],1]]),
   BK(['Karakoram','Himalayas','Hindu Kush']),
   F('5. Three great ranges meet in the north. Fill in. (3 marks)',['the {{Karakoram}}, the {{Himalayas}} and the {{Hindu Kush}}'],1),
   MA('6. Match the part of a mountain. Write the letter in the box. (3 marks)',['peak','slope','foot'],['the top of the mountain','the side of the mountain','the bottom of the mountain'])),
  pg('Geography Practice Paper (3)','Rivers, lakes and farms.','Practise rivers, lakes and farming in Pakistan.',
   CH('7. Circle the right answer. (4 marks)',[['The longest river in Pakistan is the ...',['Indus','Ravi'],0],['The Indus ends in the ...',['Arabian Sea','Lake Saiful Muluk'],0],['Punjab means the land of five ...',['mountains','rivers'],1],['A lake has ... all around it.',['sea','land'],1]]),
   CN(['ear-of-corn','sheaf-of-rice','tractor'],'Rabi crops are sown in winter and cut in spring, like wheat. Kharif crops are sown in summer and cut in autumn, like rice and cotton.','Farming'),
   CH('8. Rabi or kharif? Circle. (3 marks)',[['wheat',0],['rice',1],['cotton',1]],['rabi (winter)','kharif (summer)']),
   BK(['dams','Sindh','roti']),
   F('9. Fill in. (3 marks)',['Tarbela and Mangla are big {{dams}}.','Most farms are in Punjab and {{Sindh}}.','Wheat is ground into flour to make {{roti}}.'],1)),
  pg('Geography Practice Paper (4)','Winter is not the same everywhere. Keep going: this paper has ten pages.','Practise winter around the world.',
   CH('10. Circle the right answer. (4 marks)',[['In December it is winter in ...',['Pakistan','Australia'],0],['In December it is summer in ...',['Pakistan','Australia'],1],['The line around the middle of the Earth is the ...',['Equator','North Pole'],0],['Near the Equator it is ...',['snowy all year','warm all year'],1]]),
   CH('11. Circle the right answer. (2 marks)',[['Polar bears live in the ...',['Sahara','Arctic'],1],['Some birds fly to warmer places in winter. This is called ...',['migration','hibernation'],0]]),
   CH('12. Cold or warm in December? Circle. (3 marks)',[['Skardu, Pakistan',0],['Sydney, Australia',1],['Moscow, Russia',0]],['cold','warm']),
   WR('13. Write a postcard from a snowy place. Write three sentences. (3 marks)',['______________________________________________________','______________________________________________________','______________________________________________________'])),].concat(EXTRA['g2-geography']));

 addPaper('g2-social',[
  pg('Social Studies Practice Paper (1)',ASK+'109.','Practise our local government for the term 2 test.',
   SC(109),
   CN(['classical-building','ballot-box-with-ballot'],'Pakistan has three levels of government: national, provincial and local. The local government looks after our town and the services we use.','Local government'),
   CH('1. Circle the right answer. (3 marks)',[['Pakistan has ... levels of government.',['three','ten'],0],['A big city is led by a ...',['king','mayor'],1],['People ... to choose councillors.',['vote','shout'],0]]),
   CH('2. Who should fix it? Circle. (4 marks)',[['A broken street light',['the local council','the baker'],0],['Rubbish is not collected',['the postman','the local council'],1],['A big hole in the road',['the local council','a teacher'],0],['The park swings are broken',['a shopkeeper','the local council'],1]]),
   CH('3. True or false? Circle. (2 marks)',[['Taxes help pay for clean streets and parks.',0],['It is fine to damage a public park.',1]],TF)),
  pg('Social Studies Practice Paper (2)','Money, needs, wants and saving.','Practise money and saving.',
   CP('4. Need or want? Circle. (4 marks)',[['bread','bread',0],['video-game','a video game',1],['potable-water','clean water',0],['teddy-bear','a teddy bear',1]],['need','want']),
   WP('5. Money problems. (4 marks)',['Sara pays Rs 50, Rs 20 and Rs 10. She pays Rs {{80}}.','Bilal saves Rs 10 every week for 6 weeks. He saves Rs {{60}}.','A toy costs Rs 150. Hira has Rs 90. She needs Rs {{60}} more.','Juice costs Rs 65. Umar pays with Rs 100. His change is Rs {{35}}.']),
   BK(['bank','deposit','withdraw']),
   F('6. Fill in. (3 marks)',['A {{bank}} keeps our money safe.','When we put money in, we {{deposit}} it.','When we take money out, we {{withdraw}} it.'],1)),
  pg('Social Studies Practice Paper (3)','Markets, shops and honest shopping.','Practise markets and shops.',
   CN(['shopping-bags','convenience-store'],'A market is a place where people buy and sell. Goods are things we buy and take home. Services are jobs people do for us.','Markets'),
   CP('7. Goods or a service? Circle. (4 marks)',[['banana','bananas',0],['mechanic','fixing a car',1],['running-shoe','shoes',0],['scissors','a haircut',1]],['goods','service']),
   MA('8. Match the word to its meaning. Write the letter in the box. (3 marks)',['buyer','seller','receipt'],['the person who buys','the person who sells','a paper that shows what we paid']),
   CH('9. What should you do? Circle. (2 marks)',[['The shopkeeper gives you too much change.',['keep it','give it back'],1],['You drop and break a cup in a shop.',['tell the shopkeeper','walk away'],0]])),
  pg('Social Studies Practice Paper (4)','Caring for animals and being a good neighbour. Keep going: this paper has ten pages.','Practise caring for animals and being a good neighbour.',
   BK(['food','water','shelter','care']),
   F('10. All animals need four things. Fill in. (4 marks)',['{{food}}, clean {{water}}, {{shelter}} and {{care}}'],1),
   CH('11. Kind or unkind? Circle. (4 marks)',[['giving a stray cat some water',0],['pulling a dog\'s tail',1],['throwing stones at birds',1],['filling a bird feeder in winter',0]],['kind','unkind']),
   CH('12. Circle the right answer. (3 marks)',[['Which country is a neighbour of Pakistan?',['China','Japan'],0],['Which country is a neighbour of Pakistan?',['Egypt','Iran'],1],['Good neighbours ...',['help each other','play loud music late at night'],0]])),].concat(EXTRA['g2-social']));

 addPaper('g2-computer',[
  pg('ICT Practice Paper (1)',ASK+'106.','Practise typing and the keyboard for the term 2 test.',
   SC(106),
   CN(['keyboard','hand-with-fingers-splayed'],'The home row is the middle row of letter keys. The left fingers rest on A S D F. The right fingers rest on J K L and the next key. F and J have small bumps.','The home row'),
   F('1. Fill in. (4 marks)',['The left fingers rest on A S D {{F}}.','The right fingers rest on {{J}} K L.','The small bumps are on F and {{J}}.','The middle row of letters is the {{home}} row.'],2),
   MA('2. Match the key to its job. Write the letter in the box. (4 marks)',['Shift','Space bar','Backspace','Enter'],['makes a capital letter','makes a gap between words','deletes the letter before the cursor','starts a new line']),
   CH('3. Sit well, type well. Circle. (2 marks)',[['Keep your back ...',['straight','bent'],0],['Look at the ... as you type.',['keys all the time','screen'],1]])),
  pg('ICT Practice Paper (2)','Slides show ideas with words and pictures.','Practise making simple slides.',
   MA('4. Match. Write the letter in the box. (3 marks)',['title','picture','presentation'],['the big words at the top of a slide','shows the idea','a group of slides']),
   CH('5. Good slide or not? Circle. (4 marks)',[['a big, clear title',0],['tiny words that fill the whole slide',1],['one picture that matches the idea',0],['ten different colours of text',1]],['good','not good']),
   F('6. Number the steps 1, 2, 3 to make a slide. (3 marks)',['Add a picture. {{3}}','Open a new slide. {{1}}','Type the title. {{2}}'],1),
   WR('7. Plan a slide about your favourite animal. Write a title and two facts. (3 marks)',['Title: ________________________________________','Fact 1: _______________________________________','Fact 2: _______________________________________'])),
  pg('ICT Practice Paper (3)','Follow the arrows in order, one square for each arrow.','Practise sequences and finding bugs.',
   {t:"map",rows:["robot:Start|leaf-fluttering-in-wind:Grass|rock:Rock|red-apple:Apple","leaf-fluttering-in-wind:Grass|battery:Battery|leaf-fluttering-in-wind:Grass|leaf-fluttering-in-wind:Grass","house:Home|leaf-fluttering-in-wind:Grass|star:Star|key:Key"]},
   CH('8. The robot starts at Start. Where does it stop? Circle. (4 marks)',[['→ → →',['Apple','Rock'],0],['↓ ↓',['Battery','Home'],1],['→ ↓',['Battery','Grass'],0],['→ → ↓ ↓',['Key','Star'],1]]),
   F('9. Find the bug. The code to reach Battery should be → ↓. (2 marks)',['With → → the robot stops on {{Rock}}. Change the second arrow to {{↓}}.'],1),
   F('10. Repeat blocks. (2 marks)',['repeat 3 times: move 1 square. The robot moves {{3}} squares.','repeat 4 times: clap. The robot claps {{4}} times.'],1)),
  pg('ICT Practice Paper (4)','Passwords and cameras. Keep going: this paper has ten pages.','Practise passwords, privacy and using a camera safely.',
   CH('11. Strong or weak password? Circle. (4 marks)',[['1234',1],['Green!Tiger58Rain',0],['ali',1],['Sky7!Mango#River',0]],['strong','weak']),
   CH('12. Private or OK to share? Circle. (3 marks)',[['my home address',0],['my password',0],['my favourite fruit',1]],['private','OK to share']),
   CH('13. Circle the right answer. (3 marks)',[['Before you take a photo of someone ...',['just take it','ask them first'],1],['Photos are saved in the ...',['gallery','keyboard'],0],['Before you share a photo online ...',['post it at once','ask a grown-up'],1]])),].concat(EXTRA['g2-computer']));

 addPaper('g2-ai',[
  pg('AI Practice Paper (1)',ASK+'97.','Practise AI in the doctor\'s clinic for the term 2 test.',
   SC(97),
   CN(['health-worker','stethoscope','x-ray'],'AI can help doctors with X-rays, medicine reminders and records. The doctor always checks and decides.','AI in the clinic'),
   CH('1. Who does it? Circle. (4 marks)',[['Look at many X-rays quickly',0],['Decide which medicine a patient needs',1],['Remind a patient about medicine times',0],['Comfort a scared child',1]],['AI can help','a person does it']),
   CH('2. True or false? Circle. (2 marks)',[['Health records are private.',0],['AI always decides by itself, with no doctor.',1]],TF),
   BK(['X-rays','records','checks']),
   F('3. Fill in. (3 marks)',['AI can look at {{X-rays}} quickly.','AI can keep {{records}} tidy.','The doctor always {{checks}} and decides.'],1)),
  pg('AI Practice Paper (2)','AI can help farmers grow our food.','Practise AI on the farm.',
   MA('4. Match the helper to its job. Write the letter in the box. (4 marks)',['soil sensor','camera','weather app','farmer'],['measures water in the soil','spots sick plants','predicts rain','makes the decisions']),
   CH('5. Good idea or not? Circle. (3 marks)',[['Water the crops when the sensor says the soil is dry.',0],['Spray every plant every day, even healthy ones.',1],['Check the weather app before cutting the wheat.',0]],['good idea','not a good idea']),
   WP('6. Farm maths. (3 marks)',['The soil sensor read 30 in the morning and 20 at night. It went down by {{10}}.','A field has 4 rows of 5 plants. There are {{20}} plants.','The camera found 3 sick plants in one field and 4 in another. That is {{7}} sick plants.'])),
  pg('AI Practice Paper (3)','A model learns from examples.','Practise how we train a model.',
   CN(['robot','label','books'],'A model is the part of AI that learns. We train it with many labelled examples. Then we test it with new examples it has never seen.','Training a model'),
   F('7. Number the steps 1 to 4. (4 marks)',['Test it with new examples. {{3}}','Collect many examples. {{1}}','Add labels, like cat or dog. {{2}}','Add more examples if it makes mistakes. {{4}}'],1),
   CH('8. Circle the right answer. (3 marks)',[['A model learns from ...',['examples','magic'],0],['To test a model we use examples it ...',['has seen before','has never seen'],1],['If the model makes mistakes, we ...',['add more examples','give up'],0]]),
   WP('9. Test results. (2 marks)',['A model looked at 10 pictures and got 8 right. It got {{2}} wrong.','A model looked at 20 pictures and got 5 wrong. It got {{15}} right.'])),
  pg('AI Practice Paper (4)','Fair AI and designing a helper. Keep going: this paper has ten pages.','Practise fairness and designing an AI helper.',
   CH('10. Fair or unfair? Circle. (3 marks)',[['A face app learned only from grown-ups, so it does not work for children.',1],['Everyone gets a turn on the swing.',0],['A voice helper understands both Urdu and English speakers.',0]],['fair','unfair']),
   BK(['problem','ideas','model','try']),
   F('11. The design steps. Fill in. (4 marks)',['A designer starts with a {{problem}}.','They draw {{ideas}} and choose the best one.','They make a {{model}}.','People {{try}} it and say what to make better.'],1),
   WR('12. Plan an AI helper. (2 marks)',['My AI helper would help ______________ by ______________.'])),].concat(EXTRA['g2-ai']));
});

/* D13: Grade 2 Maths topics 1 to 4 (Numbers to 1000, Adding and subtracting, Multiplying by 2, 5 and 10, Money and shopping).
   Same method as depth_g1.js D9 to D12: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='g2-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const AS=['add','subtract'];
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};

 /* ---- Topic 1: Numbers to 1000 ---- */
 mo(1,'Hundreds, Tens and Ones',
  CN(['abacus'],'A 3-digit number has hundreds, tens and ones. In 472 the 4 is worth 400, the 7 is worth 70 and the 2 is worth 2. 10 ones make 1 ten and 10 tens make 1 hundred.','Hundreds, tens and ones'),
  F('C. What is the 6 worth?',['In 364, the 6 is worth {{60}}.','In 628, the 6 is worth {{600}}.','In 596, the 6 is worth {{6}}.','In 869, the 6 is worth {{60}}.'],2),
  F('D. Split into hundreds, tens and ones.',['538 = {{500}} + {{30}} + {{8}}','204 = {{200}} + {{0}} + {{4}}','971 = {{900}} + {{70}} + {{1}}','650 = {{600}} + {{50}} + {{0}}'],2),
  WP('E. Think it through.',['A shop has 3 boxes of 100 pencils, 6 packs of 10 pencils and 4 loose pencils. It has {{364}} pencils.']));
 mo(2,'Number Words',
  F('C. Write the number.',['three hundred and twenty-seven = {{327}}','five hundred and six = {{506}}','eight hundred and ninety = {{890}}','one thousand = {{1000}}','seven hundred and seventy-one = {{771}}','two hundred and fourteen = {{214}}'],2),
  BX('D. Count in tens, then in fifties.',['340|350|{{360}}|370|{{380}}|{{390}}|400','450|500|{{550}}|600|{{650}}|{{700}}|750']),
  F('E. Spot the mistake. Write it right.',['Ali writes four hundred and nine as 490. It is {{409}}.','Hira writes 615 as six hundred and fifty. It is {{six hundred and fifteen}}.'],1));
 mo(3,'Compare and Order',
  F('C. Write >, < or =.',['356 {{<}} 365','802 {{>}} 799','640 {{=}} 600 + 40','517 {{>}} 471','299 {{<}} 300','905 {{<}} 950'],3),
  F('D. Order from greatest to smallest.',['627, 762, 276 → {{762, 627, 276}}','409, 490, 449 → {{490, 449, 409}}'],1),
  WP('E. Think it through.',['Lahore Museum had 845 visitors on Saturday and 854 on Sunday. More came on {{Sunday}}.','The smallest 3-digit number is {{100}}. The greatest is {{999}}.']));
 addPages(S,'Numbers to 1000',[
  pg('Numbers to 1000 Warm-up ★','Start here if 3-digit numbers are new. Use bundles of sticks if you can.','Count in hundreds and read hundreds, tens and ones.',
   CN(['coin'],'100 is ten tens. 200 is two hundreds. In 235 there are 2 hundreds, 3 tens and 5 ones.','Hundreds'),
   BX('A. Count in hundreds.',['100|{{200}}|300|{{400}}|500|{{600}}|700|{{800}}|900|{{1000}}']),
   F('B. How many hundreds, tens and ones?',['123 = {{1}} hundred, {{2}} tens, {{3}} ones','241 = {{2}} hundreds, {{4}} tens, {{1}} one','315 = {{3}} hundreds, {{1}} ten, {{5}} ones','402 = {{4}} hundreds, {{0}} tens, {{2}} ones'],1),
   F('C. Write the number.',['2 hundreds, 1 ten, 3 ones = {{213}}','1 hundred, 5 tens, 0 ones = {{150}}','3 hundreds, 3 tens, 3 ones = {{333}}','5 hundreds, 0 tens, 4 ones = {{504}}'],2),
   CH('D. Circle the greater number.',[['',['120','210'],1],['',['305','350'],1],['',['499','500'],1],['',['601','106'],0]])),
  pg('Numbers to 1000 Challenge ★★★','Think carefully. Show your thinking.','Reason about 3-digit numbers: spot mistakes, solve puzzles and make numbers.',
   CH('A. True or false? Circle.',[['In 583, the 8 is worth 80.',0],['Six hundred and four is 640.',1],['10 tens make 100.',0],['The greatest 3-digit number is 999.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 7 hundreds and 9 ones is 79. It is {{709}}.','Sara orders 430, 403, 340 smallest first as 403, 340, 430. It should be {{340}}, {{403}}, {{430}}.'],1),
   F('C. Puzzles.',['I have 6 hundreds, no tens and 2 ones. I am {{602}}.','I am 10 more than 395. I am {{405}}.','I am between 700 and 800. My tens and ones digits are both 5. I am {{755}}.','I am 1 less than 1000. I am {{999}}.']),
   WP('D. Think it through.',['Use the digits 4, 0 and 7. The greatest 3-digit number is {{740}}. The smallest 3-digit number is {{407}}.','A number has 3 hundreds, 14 tens and 2 ones. It is {{442}}.'])),
  pg('Topic Test: Numbers to 1000 (1)','Answer every question. Ask a grown-up to mark it out of 40.','Check writing numbers, the value of digits and number words.',
   SC(40,20,31),
   F('1. Write the number. (4 marks)',['5 hundreds 3 tens 8 ones = {{538}}','9 hundreds 0 tens 6 ones = {{906}}','2 hundreds 7 tens 0 ones = {{270}}','four hundred and sixty-one = {{461}}'],2),
   F('2. What is the 7 worth? (4 marks)',['742: {{700}}','374: {{70}}','817: {{7}}','970: {{70}}'],4),
   F('3. Split the number. (6 marks: 1 for each box)',['463 = {{400}} + {{60}} + 3','805 = 800 + {{0}} + {{5}}','390 = {{300}} + 90 + {{0}}'],1),
   F('4. Write in words. (2 marks)',['318 = {{three hundred and eighteen}}','750 = {{seven hundred and fifty}}'],1),
   CH('5. Circle the greater number. (4 marks)',[['',['706','670'],0],['',['389','398'],1],['',['1000','999'],0],['',['514','541'],1]])),
  pg('Topic Test: Numbers to 1000 (2)','Answer every question. Add up your marks from both pages.','Check comparing, ordering, counting on and back, and word problems.',
   F('6. Write > or <. (4 marks)',['629 {{>}} 296','451 {{<}} 514','800 {{>}} 799','367 {{<}} 376'],2),
   F('7. Order from smallest to greatest. (4 marks: 2 each)',['532, 235, 352 → {{235, 352, 532}}','918, 981, 189 → {{189, 918, 981}}'],1),
   F('8. Count on or back. (6 marks)',['450, 460, 470, {{480}}, {{490}}','300, 400, 500, {{600}}, {{700}}','825, 824, 823, {{822}}, {{821}}'],1),
   WP('9. Word problems. (6 marks: 2 each)',['A stall has 4 crates of 100 oranges and 25 more oranges. It has {{425}} oranges.','Ali\'s book has 286 pages and Sara\'s has 268 pages. {{Ali}} has the longer book.','Using the digits 2, 9 and 5, the smallest number you can make is {{259}}.']),
   HOW),
  pg('Word Mat: Numbers to 1000','Keep this mat on the table while you work. Read the words together.','Know the words for hundreds, tens, ones and comparing.',
   CN(['abacus'],'A 3-digit number has hundreds, tens and ones. In 472 the 4 is in the hundreds place and is worth 400, the 7 is worth 70 and the 2 is worth 2. So 472 = 400 + 70 + 2.','Place value'),
   TB([['<b style="font-size:24px">4</b>','<b style="font-size:24px">7</b>','<b style="font-size:24px">2</b>'],['400','70','2']],['hundreds','tens','ones']),
   NO('<span style="font-size:18px">10 ones = 1 ten &nbsp;·&nbsp; 10 tens = 1 hundred &nbsp;·&nbsp; 10 hundreds = 1000</span><br>100 one hundred · 200 two hundred · 300 three hundred · 400 four hundred · 500 five hundred · 600 six hundred · 700 seven hundred · 800 eight hundred · 900 nine hundred · 1000 one thousand'),
   NO('<b>Tips</b><br>1. Say "and" after the hundreds: 306 is three hundred and six.<br>2. A zero holds a place: 506 has no tens.<br>3. To compare, look at the hundreds first, then the tens, then the ones.<br>4. &gt; means greater than. &lt; means less than.'),
   NO('<b>Maths words</b>: <b>hundreds</b> · <b>tens</b> · <b>ones</b> · <b>digit</b> · <b>place value</b> · <b>worth</b> · <b>greater than</b> · <b>less than</b> · <b>order</b> · <b>thousand</b>'),
   BK(['hundreds','tens','ones','digit','worth','greater','less','thousand']))]);

 /* ---- Topic 2: Adding and subtracting ---- */
 mo(4,'Add with Regrouping',
  CN(['abacus'],'Line up the digits: ones under ones, tens under tens. Add the ones first. If they make 10 or more, write the ones and carry 1 ten to the tens column. Then add the tens, then the hundreds.','Column adding'),
  F('C. Add.',['256 + 137 = {{393}}','348 + 225 = {{573}}','167 + 254 = {{421}}','485 + 316 = {{801}}','93 + 68 = {{161}}','629 + 171 = {{800}}'],2),
  F('D. Find the missing digit.',['4{{5}} + 27 = 72','36 + 1{{8}} = 54','{{6}}3 + 29 = 92','125 + 2{{4}}6 = 371'],2),
  WP('E. Think it through.',['A farmer picks 268 mangoes on Monday and 345 on Tuesday. He picks {{613}} mangoes.','A train has 156 people. 79 more get on. Now there are {{235}} people.']));
 mo(5,'Subtract with Regrouping',
  CN(['abacus'],'Start with the ones. If the top digit is smaller, take 1 ten from the tens column and change it into 10 ones. Then subtract. Do the same with the hundreds when the tens are too small.','Regrouping'),
  F('C. Subtract.',['84 − 57 = {{27}}','63 − 29 = {{34}}','325 − 148 = {{177}}','612 − 375 = {{237}}','400 − 164 = {{236}}','851 − 492 = {{359}}'],2),
  F('D. Check by adding.',['72 − 45 = {{27}}, so {{27}} + 45 = 72','530 − 280 = {{250}}, so {{250}} + 280 = 530'],1),
  WP('E. Think it through.',['A library had 520 books. 185 were lent out. {{335}} books are still on the shelves.','There were 94 children in the hall. 38 went out to play. {{56}} children are still in the hall.']));
 mo(6,'Word Problems',
  NO('<b>Add or subtract?</b> Words like <b>in all</b>, <b>altogether</b>, <b>total</b> and <b>more get on</b> often mean add. Words like <b>left</b>, <b>fewer</b>, <b>how many more</b> and <b>difference</b> often mean subtract.'),
  WP('B. More problems.',['A school has 375 chairs. It buys 148 more. It now has {{523}} chairs.','There are 640 sheep on a hill. 285 go down to the river. {{355}} sheep are still on the hill.','Ali has 236 stickers and Sara has 318. Sara has {{82}} more stickers than Ali.']),
  CH('C. Add or subtract? Circle.',[['Hamza had 90 marbles and lost 35. How many are left?',1],['A bus has 42 people. 18 more get on. How many now?',0]],AS));
 addPages(S,'Adding and subtracting',[
  pg('Adding and Subtracting Warm-up ★','Start here if column sums are new. No carrying or regrouping on this page.','Add and subtract 2-digit and 3-digit numbers without regrouping.',
   CN(['abacus'],'Add the ones first, then the tens. 34 + 25: 4 + 5 = 9 ones and 3 + 2 = 5 tens. The answer is 59.','Ones first'),
   F('A. Add.',['23 + 14 = {{37}}','45 + 32 = {{77}}','61 + 28 = {{89}}','130 + 240 = {{370}}','52 + 36 = {{88}}','215 + 103 = {{318}}'],2),
   F('B. Subtract.',['58 − 23 = {{35}}','79 − 45 = {{34}}','96 − 54 = {{42}}','480 − 260 = {{220}}','67 − 17 = {{50}}','365 − 142 = {{223}}'],2),
   F('C. Make 10 and 100.',['7 + {{3}} = 10','70 + {{30}} = 100','4 + {{6}} = 10','40 + {{60}} = 100'],2),
   WP('D. Think it through.',['Ali has 42 marbles. He gets 15 more. He has {{57}} marbles.','There are 68 birds on a wall. 25 fly away. {{43}} birds are left.'])),
  pg('Adding and Subtracting Challenge ★★★','Think carefully. Show your thinking.','Reason about adding and subtracting: missing digits, puzzles and two-step problems.',
   CH('A. True or false? Circle.',[['47 + 38 = 85',0],['60 − 24 = 44',1],['125 + 175 = 300',0],['500 − 1 = 499',0],['83 − 47 = 46',1]],TF),
   F('B. Find the missing digits.',['5{{7}} + 26 = 83','{{4}}8 + 35 = 83','92 − 3{{6}} = 56','7{{1}} − 28 = 43'],2),
   F('C. Puzzles.',['Add 45 to me and you get 100. I am {{55}}.','Take 128 from me and you get 300. I am {{428}}.','Two numbers add up to 50. One is 18. The other is {{32}}.','The difference between 400 and 275 is {{125}}.']),
   WP('D. Think it through.',['Hamza scored 158 runs in two matches. He scored 79 in the first match. He scored {{79}} in the second.','A box held 250 sweets. 65 were eaten on Monday and 80 on Tuesday. {{105}} sweets are left.'])),
  pg('Topic Test: Adding and subtracting (1)','Answer every question. Ask a grown-up to mark it out of 40.','Check adding and subtracting with regrouping, checking and spotting mistakes.',
   SC(40,20,31),
   F('1. Add. (6 marks)',['46 + 37 = {{83}}','158 + 26 = {{184}}','273 + 149 = {{422}}','365 + 235 = {{600}}','507 + 186 = {{693}}','88 + 75 = {{163}}'],2),
   F('2. Subtract. (6 marks)',['73 − 48 = {{25}}','90 − 37 = {{53}}','254 − 129 = {{125}}','600 − 245 = {{355}}','431 − 176 = {{255}}','805 − 368 = {{437}}'],2),
   F('3. Missing numbers. (4 marks)',['35 + {{15}} = 50','{{60}} + 40 = 100','100 − {{25}} = 75','{{300}} − 150 = 150'],2),
   F('4. Subtract, then check by adding. (4 marks)',['84 − 39 = {{45}}, check: {{45}} + 39 = 84','420 − 165 = {{255}}, check: {{255}} + 165 = 420'],1),
   F('5. Spot the mistake. Write the right answer. (4 marks: 2 each)',['Ali says 67 + 25 = 82. It is {{92}}.','Zain says 503 − 127 = 424. It is {{376}}.'],1)),
  pg('Topic Test: Adding and subtracting (2)','Answer every question. Add up your marks from both pages.','Check choosing add or subtract, and word problems.',
   CH('6. Add or subtract? Circle. (4 marks)',[['A shop had 90 pens and sold 45.',1],['Zain has 120 cards and gets 60 more.',0],['How many more is 85 than 50?',1],['There are 36 boys and 41 girls. How many children?',0]],AS),
   WP('7. Word problems. (8 marks: 2 each)',['A school has 287 girls and 245 boys. There are {{532}} children.','A shop had 700 eggs and sold 365. {{335}} eggs are left.','Sara read 145 pages and Hira read 190. Hira read {{45}} more pages.','Ammi had Rs 1000. She spent Rs 650. She has Rs {{350}} left.']),
   F('8. Fill in the missing number. (4 marks)',['{{45}} + 55 = 100','250 + {{250}} = 500','1000 − {{400}} = 600','{{90}} − 45 = 45'],2),
   HOW),
  pg('Word Mat: Adding and subtracting','Keep this mat on the table while you work. Read the words together.','Know the column method and the words for adding and subtracting.',
   CN(['abacus'],'Write the numbers in columns: hundreds, tens, ones. Always start with the ones. When adding, carry 1 ten if the ones make 10 or more. When subtracting, regroup 1 ten into 10 ones if the top digit is smaller.','The column method'),
   TB([['','1',''],['','4','7'],['+','3','6'],['','8','3']],['','tens','ones']),
   NO('<b>Example</b>: 47 + 36. Ones: 7 + 6 = 13. Write 3, carry 1 ten. Tens: 4 + 3 + 1 = 8. Answer: 83.<br><b>Example</b>: 52 − 27. Ones: 2 − 7 cannot be done, so 52 becomes 4 tens and 12 ones. 12 − 7 = 5 and 4 − 2 = 2. Answer: 25.'),
   NO('<b>Tips</b><br>1. Line up ones under ones.<br>2. Check a take-away by adding: 25 + 27 = 52.<br>3. Count up to find a difference: from 27 to 52 is 25.<br>4. Read the word problem twice before you choose add or subtract.'),
   NO('<b>Maths words</b>: <b>add</b> · <b>plus</b> · <b>sum</b> · <b>total</b> · <b>altogether</b> · <b>subtract</b> · <b>minus</b> · <b>difference</b> · <b>left</b> · <b>carry</b> · <b>regroup</b> · <b>column</b>'),
   BK(['sum','total','difference','carry','regroup','column','plus','minus']))]);

 /* ---- Topic 3: Multiplying by 2, 5 and 10 ---- */
 mo(7,'Groups Of',
  CN(['egg'],'Multiplying means adding equal groups. 3 groups of 5 is 5 + 5 + 5 = 15. We write it as 3 × 5 = 15. The × sign means "groups of" or "times".','Equal groups'),
  FP('B. Look and fill in.',[['egg','4 boxes of 10 eggs: 4 × 10 = {{40}}'],['running-shoe','6 pairs of shoes: 6 × 2 = {{12}}'],['hand-with-fingers-splayed','5 hands of 5 fingers: 5 × 5 = {{25}}'],['bicycle','8 bicycles with 2 wheels: 8 × 2 = {{16}}']],2),
  F('C. Write as multiplying.',['5 + 5 + 5 + 5 = {{4}} × 5 = {{20}}','2 + 2 + 2 + 2 + 2 + 2 + 2 = {{7}} × 2 = {{14}}','10 + 10 + 10 = {{3}} × 10 = {{30}}'],1),
  DR('D. Draw 3 groups of 5 stars. Write the multiplication.',90));
 mo(8,'Times Tables 2, 5 and 10',
  F('C. Missing numbers.',['{{6}} × 5 = 30','4 × {{2}} = 8','{{9}} × 10 = 90','5 × {{7}} = 35','{{8}} × 2 = 16','10 × {{10}} = 100'],3),
  BX('D. Count in twos and in tens.',['2|4|{{6}}|8|{{10}}|12|{{14}}|16|{{18}}|20','10|20|{{30}}|40|{{50}}|60|{{70}}|80|{{90}}|100']),
  CH('E. Is it in the times table? Circle.',[['Is 35 in the 5 times table?',0],['Is 17 in the 2 times table?',1],['Is 60 in the 10 times table?',0],['Is 42 in the 5 times table?',1]],YN));
 mo(9,'Word Problems',
  WP('B. More problems.',['Each box holds 10 crayons. Hira has 7 boxes. She has {{70}} crayons.','A star has 5 points. 9 stars have {{45}} points.','Socks come in pairs. 6 pairs are {{12}} socks.','One sweet costs Rs 5. Zain buys 8 sweets. He pays Rs {{40}}.']),
  F('C. Turn it around.',['2 × 9 = 9 × {{2}} = {{18}}','5 × 6 = 6 × {{5}} = {{30}}','10 × 4 = 4 × {{10}} = {{40}}'],1),
  WP('D. Two steps.',['Sara buys 3 packs of 10 balloons. 5 balloons pop. She has {{25}} balloons left.']));
 addPages(S,'Multiplying by 2, 5 and 10',[
  pg('Times Tables Warm-up ★','Start here if times tables are new. Count on your fingers.','Count in 2s, 5s and 10s and find totals of equal groups.',
   CN(['hand-with-fingers-splayed'],'Counting in 2s, 5s and 10s helps with times tables. 5, 10, 15, 20: four fives make 20, so 4 × 5 = 20.','Count in steps'),
   BX('A. Count on.',['2|4|{{6}}|8|{{10}}','5|10|{{15}}|20|{{25}}','10|20|{{30}}|40|{{50}}']),
   FP('B. Count the groups.',[['running-shoe','3 pairs of shoes: 2 + 2 + 2 = {{6}}'],['hand-with-fingers-splayed','2 hands: 5 + 5 = {{10}} fingers'],['coin','4 coins of Rs 10: Rs {{40}}'],['eye','5 children have {{10}} eyes.']],2),
   F('C. Times facts.',['1 × 2 = {{2}}','2 × 2 = {{4}}','3 × 5 = {{15}}','2 × 10 = {{20}}','4 × 2 = {{8}}','5 × 10 = {{50}}'],3),
   DR('D. Draw 4 groups of 2 apples. How many apples?',90)),
  pg('Times Tables Challenge ★★★','Think carefully. Show your thinking.','Reason about the 2, 5 and 10 times tables.',
   CH('A. True or false? Circle.',[['7 × 2 = 16',1],['10 × 10 = 100',0],['3 × 5 is the same as 5 × 3.',0],['45 is in the 2 times table.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 8 × 5 = 45. It is {{40}}.','Sara says 9 × 2 = 11. It is {{18}}.','Zain says 6 × 10 = 16. It is {{60}}.'],1),
   F('C. Puzzles.',['I am in the 5 and the 10 times tables. I am between 25 and 35. I am {{30}}.','I am in the 2 times table. I am just before 20. I am {{18}}.','{{4}} × 5 = 2 × 10','3 × 10 = {{6}} × 5']),
   WP('D. Think it through.',['Hira has 5 coins of Rs 10 and 3 coins of Rs 5. She has Rs {{65}}.','A spider has 8 legs. Two spiders have {{16}} legs. Is 16 in the 2 times table? {{yes}}'])),
  pg('Topic Test: Times tables (1)','Answer every question. Ask a grown-up to mark it out of 40.','Check times facts, repeated adding, missing numbers and counting in steps.',
   SC(40,20,31),
   F('1. Times facts. (8 marks)',['4 × 5 = {{20}}','7 × 10 = {{70}}','9 × 2 = {{18}}','6 × 5 = {{30}}','3 × 10 = {{30}}','5 × 2 = {{10}}','8 × 5 = {{40}}','10 × 2 = {{20}}'],4),
   F('2. Write as multiplying. (4 marks: 2 each)',['5 + 5 + 5 = {{3}} × 5 = {{15}}','2 + 2 + 2 + 2 + 2 = {{5}} × 2 = {{10}}'],1),
   F('3. Missing numbers. (4 marks)',['{{7}} × 5 = 35','2 × {{6}} = 12','{{4}} × 10 = 40','5 × {{9}} = 45'],2),
   F('4. Count in steps. (6 marks)',['15, 20, 25, {{30}}, {{35}}','60, 70, 80, {{90}}, {{100}}','8, 10, 12, {{14}}, {{16}}'],1),
   CH('5. Circle the right answer. (4 marks)',[['5 groups of 2 is',['7','10'],1],['3 × 10 is',['13','30'],1],['8 + 8 is the same as',['2 × 8','8 × 8'],0],['6 × 5 is',['30','11'],0]])),
  pg('Topic Test: Times tables (2)','Answer every question. Add up your marks from both pages.','Check times table patterns and word problems.',
   CH('6. Is it in the times table? Circle. (4 marks)',[['Is 25 in the 5 times table?',0],['Is 13 in the 2 times table?',1],['Is 70 in the 10 times table?',0],['Is 52 in the 10 times table?',1]],YN),
   WP('7. Word problems. (10 marks: 2 each)',['There are 6 boxes of 10 pencils. There are {{60}} pencils.','A hand has 5 fingers. 7 hands have {{35}} fingers.','9 children each have 2 shoes. They have {{18}} shoes.','A pen costs Rs 5. 10 pens cost Rs {{50}}.','Sara has 4 packs of 5 stickers. She gives 6 away. She has {{14}} stickers left.']),
   HOW),
  pg('Word Mat: Times tables 2, 5 and 10','Keep this mat on the table while you work. Say the tables out loud.','Know the 2, 5 and 10 times tables and the words for multiplying.',
   TB([1,2,3,4,5,6,7,8,9,10].map(n=>[`${n} × 2 = <b>${n*2}</b>`,`${n} × 5 = <b>${n*5}</b>`,`${n} × 10 = <b>${n*10}</b>`]),['2 times table','5 times table','10 times table']),
   NO('<b>Tips</b><br>1. × means "groups of": 4 × 5 is 4 groups of 5.<br>2. Turn it around: 2 × 7 = 7 × 2.<br>3. 2s end in 0, 2, 4, 6, 8. 5s end in 0 or 5. 10s end in 0.<br>4. The 10 times table is double the 5 times table.'),
   NO('<b>Maths words</b>: <b>times</b> · <b>multiply</b> · <b>groups of</b> · <b>equal groups</b> · <b>repeated adding</b> · <b>pairs</b> · <b>count in steps</b> · <b>even</b> · <b>double</b>'),
   BK(['times','multiply','groups of','equal','pairs','even','double','steps']),
   DR('Draw something that comes in 2s, 5s or 10s. Write a times fact for it.',90))]);

 /* ---- Topic 4: Money and shopping ---- */
 mo(10,'Count the Money',
  CN(['money-bag'],'Our coins are Rs 1, Rs 2, Rs 5 and Rs 10. Notes we use a lot are Rs 10, Rs 20, Rs 50, Rs 100, Rs 500 and Rs 1000. Count the biggest notes first, then count on with the smaller ones.','Pakistani money'),
  F('C. Count on.',['Rs 500 + Rs 100 + Rs 50 + Rs 20 = Rs {{670}}','Rs 100 + Rs 100 + Rs 10 + Rs 5 = Rs {{215}}','Rs 50 + Rs 20 + Rs 20 + Rs 2 = Rs {{92}}','Rs 500 + Rs 500 = Rs {{1000}}'],1),
  F('D. Fill in the missing note or coin.',['Rs 70 = Rs 50 + Rs {{20}}','Rs 150 = Rs 100 + Rs {{50}}','Rs 600 = Rs 500 + Rs {{100}}','Rs 35 = Rs 20 + Rs 10 + Rs {{5}}'],2),
  WP('E. Think it through.',['Ali has 3 notes of Rs 100 and 4 notes of Rs 20. He has Rs {{380}}.','Hira has 6 coins of Rs 5. She has Rs {{30}}.']));
 mo(11,'Change Please',
  CN(['receipt'],'To find change, count up from the price to the money you paid. A toy costs Rs 65 and you pay Rs 100: count up Rs 5 to Rs 70, then Rs 30 to Rs 100. Your change is Rs 35.','Count up for change'),
  F('C. Find the change.',['Price Rs 85, pay Rs 100. Change: Rs {{15}}','Price Rs 240, pay Rs 500. Change: Rs {{260}}','Price Rs 19, pay Rs 50. Change: Rs {{31}}','Price Rs 675, pay Rs 1000. Change: Rs {{325}}'],2),
  F('D. Spot the mistake.',['The price is Rs 60. Ali pays Rs 100 and gets Rs 50 back. He should get Rs {{40}}.'],1),
  WP('E. Think it through.',['Zain buys a ball for Rs 150 and a cap for Rs 220. He pays with Rs 500. His change is Rs {{130}}.']));
 mo(12,'Bazaar Problems',
  NO('<b>Bazaar price list</b><br>apples Rs 300 a kilo &nbsp;·&nbsp; bananas Rs 150 a dozen &nbsp;·&nbsp; milk Rs 200 a litre &nbsp;·&nbsp; bread Rs 140 a loaf &nbsp;·&nbsp; eggs Rs 30 each'),
  WP('B. Use the price list.',['Ammi buys 1 kilo of apples and a loaf of bread. She pays Rs {{440}}.','Abbu buys 2 litres of milk. He pays Rs {{400}}.','Hira buys 10 eggs. She pays Rs {{300}}.']),
  CH('C. Sara has Rs 250. Can she buy it? Circle.',[['a kilo of apples',1],['a loaf of bread and a dozen bananas',1]],YN),
  WR('D. You have Rs 500. Choose things from the price list. Add them up.',['I will buy ____________________ and ____________________.','Total: Rs ______   Change from Rs 500: Rs ______']));
 addPages(S,'Money and shopping',[
  pg('Money Warm-up ★','Start here if money is new. Use real coins and notes if you can.','Know our coins and notes and add small amounts.',
   CN(['coin'],'Rs means rupees. We have coins of Rs 1, 2, 5 and 10, and notes of Rs 10, 20, 50, 100, 500 and 1000.','Our money'),
   F('A. Add.',['Rs 10 + Rs 10 = Rs {{20}}','Rs 20 + Rs 5 = Rs {{25}}','Rs 50 + Rs 50 = Rs {{100}}','Rs 100 + Rs 20 = Rs {{120}}','Rs 5 + Rs 2 + Rs 1 = Rs {{8}}','Rs 100 + Rs 100 + Rs 100 = Rs {{300}}'],2),
   CH('B. Which is more? Circle.',[['',['Rs 50','Rs 20'],0],['',['Rs 100','Rs 500'],1],['',['Rs 1000','Rs 100'],0]]),
   F('C. Find the change.',['Price Rs 7, pay Rs 10. Change: Rs {{3}}','Price Rs 4, pay Rs 10. Change: Rs {{6}}','Price Rs 80, pay Rs 100. Change: Rs {{20}}','Price Rs 50, pay Rs 100. Change: Rs {{50}}'],2),
   WP('D. Think it through.',['A pencil costs Rs 20 and an eraser costs Rs 10. Together they cost Rs {{30}}.'])),
  pg('Money Challenge ★★★','Think carefully. Show your thinking.','Reason about money: missing amounts, puzzles and two-step problems.',
   CH('A. True or false? Circle.',[['Rs 500 + Rs 500 = Rs 1000',0],['Two Rs 50 notes make Rs 150.',1],['The change from Rs 100 for a Rs 45 toy is Rs 55.',0],['Rs 20 + Rs 20 + Rs 20 = Rs 80',1],['Five Rs 2 coins make Rs 10.',0]],TF),
   F('B. Fill in the missing note or coin.',['Rs 100 + Rs {{50}} + Rs 20 = Rs 170','Rs 500 + Rs {{100}} + Rs 5 = Rs 605','Rs {{20}} + Rs 20 + Rs 10 = Rs 50','Rs 50 + Rs 50 + Rs {{10}} = Rs 110'],2),
   F('C. Puzzles.',['Sara has three notes that make Rs 160. They are Rs 100, Rs 50 and Rs {{10}}.','Zain paid Rs 200 and got Rs 35 change. The price was Rs {{165}}.','Two toys cost the same. Together they cost Rs 90. One toy costs Rs {{45}}.']),
   WP('D. Think it through.',['Hira wants a book that costs Rs 350. She has Rs 275. She needs Rs {{75}} more.','A juice costs Rs 60. Bilal buys 2 juices and pays with Rs 500. His change is Rs {{380}}.'])),
  pg('Topic Test: Money and shopping (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check counting money, finding change and comparing amounts.',
   SC(32,16,25),
   F('1. Count the money. (4 marks)',['Rs 500 + Rs 100 + Rs 20 = Rs {{620}}','Rs 50 + Rs 20 + Rs 5 + Rs 2 = Rs {{77}}','Rs 100 + Rs 100 + Rs 50 + Rs 10 = Rs {{260}}','Rs 500 + Rs 500 = Rs {{1000}}'],1),
   F('2. Find the change. (6 marks)',['Price Rs 35, pay Rs 50. Change: Rs {{15}}','Price Rs 72, pay Rs 100. Change: Rs {{28}}','Price Rs 160, pay Rs 200. Change: Rs {{40}}','Price Rs 450, pay Rs 500. Change: Rs {{50}}','Price Rs 315, pay Rs 500. Change: Rs {{185}}','Price Rs 820, pay Rs 1000. Change: Rs {{180}}'],2),
   CH('3. Circle the greater amount. (4 marks)',[['',['Rs 350','Rs 305'],0],['',['Rs 99','Rs 100'],1],['',['two Rs 50 notes','one Rs 500 note'],1],['',['five Rs 20 notes','one Rs 50 note'],0]])),
  pg('Topic Test: Money and shopping (2)','Answer every question. Add up your marks from both pages.','Check missing amounts, shopping problems and spotting mistakes.',
   F('4. Fill in the missing note or coin. (4 marks)',['Rs 100 + Rs {{20}} = Rs 120','Rs {{500}} + Rs 50 = Rs 550','Rs 50 + Rs {{5}} = Rs 55','Rs 10 + Rs 10 + Rs {{2}} = Rs 22'],2),
   WP('5. Word problems. (10 marks: 2 each)',['A cap costs Rs 180 and a ball costs Rs 120. Together they cost Rs {{300}}.','Zain has Rs 400. He buys shoes for Rs 275. He has Rs {{125}} left.','One mango costs Rs 50. Ammi buys 4 mangoes. She pays Rs {{200}}.','Sara pays Rs 500 for a doll that costs Rs 365. Her change is Rs {{135}}.','Ali saves Rs 10 every day for 7 days. He saves Rs {{70}}.']),
   F('6. Spot the mistake. Write it right. (4 marks: 2 each)',['A Rs 55 toy, paid with Rs 100, change given Rs 55. It should be Rs {{45}}.','Rs 200 + Rs 50 + Rs 5 was added up as Rs 205. It should be Rs {{255}}.'],1),
   HOW),
  pg('Word Mat: Money and shopping','Keep this mat on the table while you work. Read the words together.','Know our coins and notes and the words for shopping.',
   CN(['money-bag','coin'],'Rs stands for rupees. Count money from the biggest note to the smallest. To find change, count up from the price to the money you paid, or take the price away from the money you paid.','Money'),
   TB([['Rs 1','Rs 2','Rs 5','Rs 10','',''],['Rs 10','Rs 20','Rs 50','Rs 100','Rs 500','Rs 1000']].map((r,i)=>[i?'<b>notes</b>':'<b>coins</b>'].concat(r))),
   NO('<b>Example</b>: a book costs Rs 65. You pay Rs 100. Count up: Rs 65 → Rs 70 is Rs 5, Rs 70 → Rs 100 is Rs 30. Change = Rs 5 + Rs 30 = Rs 35.'),
   NO('<b>Tips</b><br>1. Write Rs before the number: Rs 250.<br>2. Adding prices is just adding numbers. Line up the digits.<br>3. Check your change: price + change = money paid.<br>4. Make a list and a budget before you go shopping.'),
   NO('<b>Maths words</b>: <b>rupees</b> · <b>coin</b> · <b>note</b> · <b>price</b> · <b>cost</b> · <b>pay</b> · <b>change</b> · <b>total</b> · <b>spend</b> · <b>save</b> · <b>cheaper</b> · <b>more expensive</b>'),
   BK(['price','cost','pay','change','total','spend','save','cheaper']),
   DR('Draw a shop with 4 things and their prices. Work out the cost of two of them.',90))]);
});

/* D14: Grade 2 Maths topics 5 to 8 (Time and calendar, Length, mass and capacity, Shapes and symmetry, Halves and quarters).
   Same method as D13: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat. */
DEPTH.push(({addPages})=>{const S='g2-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};

 /* ---- Topic 5: Time and calendar ---- */
 mo(13,'Quarter Past and To',
  CN(['mantelpiece-clock'],'The long hand shows the minutes and the short hand shows the hour. At quarter past, the long hand points to 3. At half past, it points to 6. At quarter to, it points to 9 and the next hour is coming.','Quarter hours'),
  F('B. Write the time in words.',['3:15 is quarter past {{3}}','7:45 is quarter {{to}} 8','10:30 is {{half}} past 10','5:45 is quarter to {{6}}'],2));
 mo(14,'Minutes and Hours',
  CN(['stopwatch'],'60 seconds make 1 minute. 60 minutes make 1 hour. 24 hours make 1 day. 7 days make 1 week. 12 months make 1 year.','Units of time'),
  F('B. Fill in.',['2 hours = {{120}} minutes','2 weeks = {{14}} days','1 minute = {{60}} seconds','3 days = {{72}} hours','2 years = {{24}} months','half an hour + a quarter of an hour = {{45}} minutes'],2),
  WP('C. How long?',["Hira stayed at her Nani's house for 3 weeks. That is {{21}} days.",'A cake bakes for 1 hour and 15 minutes. That is {{75}} minutes.']));
 mo(15,'Reading a Calendar',
  CN(['spiral-calendar'],'A year has 12 months. April, June, September and November have 30 days. February has 28 days, or 29 in a leap year. All the other months have 31 days.','Months of the year'),
  BX('B. Write the missing months.',['January|{{February}}|March|{{April}}|May|{{June}}','July|{{August}}|September|{{October}}|November|{{December}}']),
  F('C. Fill in.',['There are {{30}} days in June.','There are {{31}} days in August.','Iqbal Day is on 9 {{November}}.'],2));
 addPages(S,'Time and calendar',[
  pg('Time Warm-up ★','Start here if telling the time is new. Use a real clock if you can.',"Read o'clock and half past, and know days and simple time facts.",
   CN(['alarm-clock'],"When the long hand points to 12, it is o'clock. When the long hand points to 6, it is half past. The short hand tells you the hour.",'Reading a clock'),
   CL('A. What time is it?',[[3,0],[6,30],[9,0]]),
   F('B. Fill in.',['1 hour = {{60}} minutes','half an hour = {{30}} minutes','1 week = {{7}} days','1 day = {{24}} hours'],2),
   BX('C. Write the missing days.',['Monday|{{Tuesday}}|Wednesday|{{Thursday}}|Friday|{{Saturday}}|Sunday']),
   CH('D. Circle the right word.',[['We eat breakfast in the',['morning','night'],0],['The day after Sunday is',['Monday','Saturday'],0]])),
  pg('Time Challenge ★★★','Think carefully. Show your thinking.','Reason about time: spot mistakes, work out times later and earlier, and use the calendar.',
   CH('A. True or false? Circle.',[['Quarter to 5 is the same as 4:45.',0],['There are 31 days in April.',1],['Half an hour is 50 minutes.',1],['At quarter past, the long hand points to 3.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 6:45 is quarter past 6. It is quarter to {{7}}.','Sara says 3 hours is 300 minutes. It is {{180}} minutes.'],1),
   F('C. Puzzles.',['It is quarter past 9. In 30 minutes it will be quarter to {{10}}.','It is half past 11. One hour ago it was half past {{10}}.','1 March is a Sunday. 8 March is a {{Sunday}}.','The month after the shortest month is {{March}}.'],1),
   WP('D. Think it through.',['A train leaves at quarter past 10. The journey takes 2 hours. It arrives at quarter past {{12}}.','Bilal reads for 15 minutes every day. In one week he reads for {{105}} minutes.'])),
  pg('Topic Test: Time and calendar (1)','Answer every question. Ask a grown-up to mark it out of 28.','Check reading the clock and time facts.',
   SC(28,14,22),
   CL('1. What time is it? (6 marks)',[[2,15],[7,45],[11,30],[4,0],[9,15],[12,45]]),
   F('2. Fill in. (6 marks)',['1 hour = {{60}} minutes','1 day = {{24}} hours','1 week = {{7}} days','1 year = {{12}} months','a quarter of an hour = {{15}} minutes','1 minute = {{60}} seconds'],2)),
  pg('Topic Test: Time and calendar (2)','Answer every question. Add up your marks from both pages.','Check the months, the calendar and time word problems.',
   BX('4. Write the missing months. (4 marks)',['March|{{April}}|May|{{June}}','September|{{October}}|November|{{December}}']),
   F('5. Fill in. (4 marks)',['There are {{30}} days in September.','There are {{31}} days in January.','Pakistan Day is on 23 {{March}}.','The day after Sunday is {{Monday}}.'],2),
   WP('6. Word problems. (8 marks: 2 each)',["A film starts at 5 o'clock and lasts 2 hours. It ends at {{7}} o'clock.","Ammi put the rice on at half past 1. It cooked for 30 minutes. It was ready at {{2}} o'clock.","Zara's holiday is 2 weeks and 3 days. That is {{17}} days.",'Today is 25 June. In one week it will be {{2}} July.']),
   HOW),
  pg('Word Mat: Time and calendar','Keep this mat on the table while you work. Read the words together.','Know quarter hours, units of time and the months.',
   CN(['mantelpiece-clock','spiral-calendar'],'The short hand shows the hour and the long hand shows the minutes. There are 60 minutes in an hour, so a quarter of an hour is 15 minutes and half an hour is 30 minutes.','Telling the time'),
   TB([["o'clock",'12','3:00'],['quarter past','3','3:15'],['half past','6','3:30'],['quarter to','9','3:45 (quarter to 4)']],['We say','Long hand points to','Example']),
   TB([['60 seconds','1 minute'],['60 minutes','1 hour'],['24 hours','1 day'],['7 days','1 week'],['12 months','1 year']],['This many','make']),
   NO('<b>Days</b>: Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday<br><b>Months</b>: January (31) · February (28 or 29) · March (31) · April (30) · May (31) · June (30) · July (31) · August (31) · September (30) · October (31) · November (30) · December (31)'),
   NO('<b>Time words</b>: <b>hour</b> · <b>minute</b> · <b>second</b> · <b>quarter past</b> · <b>quarter to</b> · <b>half past</b> · <b>o\'clock</b> · <b>calendar</b> · <b>date</b> · <b>month</b> · <b>week</b> · <b>earlier</b> · <b>later</b>'),
   )]);

 /* ---- Topic 6: Length, mass and capacity ---- */
 mo(16,'Which Unit?',
  CN(['straight-ruler','balance-scale'],'We measure length in centimetres (cm) and metres (m): 100 cm = 1 m. We measure mass in grams (g) and kilograms (kg): 1000 g = 1 kg. We measure capacity in millilitres (ml) and litres (l): 1000 ml = 1 l.','Units of measure'),
  CH('B. Circle the best unit.',[['the mass of an apple',['g','kg'],0],['the length of a cricket pitch',['cm','m'],1]]),
  FP('C. Choose a sensible measure: 15 cm, 2 m, 250 ml or 5 kg.',[['pencil','A pencil is about {{15 cm}} long.'],['door','A door is about {{2 m}} tall.'],['glass-of-milk','A glass holds about {{250 ml}}.'],['watermelon','A big watermelon is about {{5 kg}}.']],2));
 mo(17,'Measure and Compare',
  CN(['straight-ruler'],'To measure with a ruler, put the 0 at one end of the object and read the number at the other end. To compare two measures, make sure they use the same unit first.','Measuring'),
  F('B. Write >, < or =.',['45 cm {{<}} 54 cm','1 m {{=}} 100 cm','3 kg {{>}} 2 kg','500 g {{<}} 1 kg','2 l {{>}} 1500 ml','1000 ml {{=}} 1 l'],3),
  F('C. Change the units.',['2 m = {{200}} cm','300 cm = {{3}} m','4 kg = {{4000}} g','1 l = {{1000}} ml'],2),
  WP('D. Think it through.',['A rope is 50 cm. Another rope is 35 cm. Together they are {{85}} cm.','Hira is 120 cm tall. Her brother is 95 cm tall. Hira is {{25}} cm taller.','A jug holds 1 l. Ammi pours out 400 ml. {{600}} ml is left.']));
 mo(18,'Heavier or Lighter?',
  CN(['balance-scale'],'On a balance scale, the heavier side goes down and the lighter side goes up. If both sides are level, they have the same mass. A big thing is not always heavy: a balloon is big but light.','Balance scales'),
  CH('B. Circle the heavier one.',[['',['900 g','2 kg'],1],['',['a balloon','a mango'],1]]),
  F('C. Add or take away.',['2 kg + 3 kg = {{5}} kg','500 g + 500 g = {{1000}} g = {{1}} kg','8 kg − 5 kg = {{3}} kg','250 g + 250 g = {{500}} g'],2),
  WP('D. Shop problems.',['A bag of rice is 5 kg and a bag of sugar is 2 kg. Together they are {{7}} kg.','Ammi buys 3 bags of flour. Each bag is 10 kg. She buys {{30}} kg.']));
 addPages(S,'Length, mass and capacity',[
  pg('Measuring Warm-up ★','Start here if measuring is new. Use a ruler, a scale and a jug if you can.','Know length, mass and capacity, and compare simple measures.',
   CN(['straight-ruler','bucket'],'Length tells how long or tall something is. Mass tells how heavy it is. Capacity tells how much a container holds.','Three kinds of measuring'),
   CP('A. What are we measuring? Circle.',[['straight-ruler','how long a ruler is',0],['cooked-rice','how heavy a bag of rice is',1],['bucket','how much water a bucket holds',2],['glass-of-milk','how much milk a glass holds',2]],['length','mass','capacity']),
   CH('B. Circle the longer one.',[['',['a pencil','a bus'],1],['',['10 cm','6 cm'],0],['',['1 m','50 cm'],0]]),
   F('C. Add.',['3 cm + 4 cm = {{7}} cm','5 kg + 5 kg = {{10}} kg','2 l + 6 l = {{8}} l','10 m + 20 m = {{30}} m'],2),
   WP('D. Think it through.',['A ribbon is 9 cm. Sara cuts off 4 cm. {{5}} cm is left.','A bottle holds 2 l. Two bottles hold {{4}} l.'])),
  pg('Measuring Challenge ★★★','Think carefully. Show your thinking.','Reason about measures: change units, spot mistakes and solve puzzles.',
   CH('A. True or false? Circle.',[['1 m is the same as 100 cm.',0],['A kilogram of feathers is lighter than a kilogram of rice.',1],['500 ml is half a litre.',0],['The biggest thing is always the heaviest.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 3 m = 30 cm. It is {{300}} cm.','Sara says 2 kg is less than 1500 g. But 2 kg = {{2000}} g, so it is more.'],1),
   F('C. Puzzles.',['Order from shortest to longest: 1 m, 45 cm, 150 cm → {{45 cm, 1 m, 150 cm}}','How many 250 ml cups fill a 1 l jug? {{4}}','half a kilogram = {{500}} g','a quarter of a metre = {{25}} cm'],1),
   WP('D. Think it through.',['A 2 m ribbon is cut into 4 equal pieces. Each piece is {{50}} cm.','A tank holds 20 l. Bilal fills 5 l bottles from it. He can fill {{4}} bottles.'])),
  pg('Topic Test: Length, mass and capacity (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check choosing units, changing units and comparing measures.',
   SC(32,16,25),
   CH('1. Circle the best unit. (6 marks)',[['the height of a tree',['cm','m'],1],['the mass of a pencil',['g','kg'],0],['the water in a spoon',['ml','l'],0],['the length of your thumb',['cm','m'],0],['the mass of a goat',['g','kg'],1],['the petrol in a car',['ml','l'],1]]),
   F('2. Change the units. (6 marks)',['1 m = {{100}} cm','5 m = {{500}} cm','2 kg = {{2000}} g','3 l = {{3000}} ml','200 cm = {{2}} m','1000 g = {{1}} kg'],2),
   F('3. Write >, < or =. (4 marks)',['80 cm {{<}} 1 m','2 kg {{>}} 1500 g','1000 ml {{=}} 1 l','35 cm {{<}} 53 cm'],2)),
  pg('Topic Test: Length, mass and capacity (2)','Answer every question. Add up your marks from both pages.','Check comparing mass, adding measures and word problems.',
   CH('4. Circle the heavier one. (4 marks)',[['',['a cat','an elephant'],1],['',['3 kg','800 g'],0],['',['a pencil','a school bag'],1],['',['600 g','1 kg'],1]]),
   F('5. Work it out. (4 marks)',['45 cm + 30 cm = {{75}} cm','6 kg − 4 kg = {{2}} kg','700 ml + 300 ml = {{1000}} ml','90 m − 25 m = {{65}} m'],2),
   WP('6. Word problems. (8 marks: 2 each)',['A table is 75 cm tall. A chair is 45 cm tall. The table is {{30}} cm taller.','Ammi buys 2 kg of onions and 3 kg of potatoes. She buys {{5}} kg.','A bucket holds 10 l. Zain pours in 6 l. He needs {{4}} l more to fill it.','A jug holds 1 l. Sara fills glasses of 200 ml. She fills {{5}} glasses.']),
   HOW),
  pg('Word Mat: Length, mass and capacity','Keep this mat on the table while you work. Read the words together.','Know the units and tools for measuring.',
   CN(['straight-ruler','balance-scale','bucket'],'Length is how long, mass is how heavy, capacity is how much a container holds. Always write the unit after the number: 25 cm, 3 kg, 2 l.','Measuring'),
   TB([['Length','cm, m','100 cm = 1 m','ruler, measuring tape'],['Mass','g, kg','1000 g = 1 kg','scale, balance'],['Capacity','ml, l','1000 ml = 1 l','jug, bottle, cup']],['Measure','Units','Fact','Tool']),
   NO('<b>Examples</b>: a pencil is about 15 cm · a door is about 2 m · an apple is about 150 g · a bag of flour is 10 kg · a glass holds about 250 ml · a big bottle holds 1.5 l'),
   NO('<b>Tips</b><br>1. Start measuring from the 0 on the ruler.<br>2. Change to the same unit before you compare.<br>3. Heavier goes down on a balance.<br>4. Half a metre = 50 cm, half a kilogram = 500 g, half a litre = 500 ml.'),
   NO('<b>Maths words</b>: <b>length</b> · <b>height</b> · <b>mass</b> · <b>capacity</b> · <b>centimetre</b> · <b>metre</b> · <b>gram</b> · <b>kilogram</b> · <b>millilitre</b> · <b>litre</b> · <b>heavier</b> · <b>lighter</b> · <b>longer</b> · <b>shorter</b>'),
   BK(['length','mass','capacity','metre','kilogram','litre','heavier','longer']),
   DR('Draw something you would measure in metres and something you would measure in kilograms.',60))]);

 /* ---- Topic 7: Shapes and symmetry ---- */
 mo(19,'Faces, Edges, Corners',
  CN(['package','soccer-ball'],'3D shapes are solid. A face is a flat or curved surface. An edge is where two faces meet. A corner is where edges meet. A cube has 6 square faces, 12 edges and 8 corners.','3D shapes'),
  F('B. Fill in.',['A cube has {{12}} edges and {{8}} corners.','A cuboid has {{12}} edges and {{8}} corners.','A cylinder has {{2}} flat faces and {{1}} curved face.','A square-based pyramid has {{5}} faces.'],1),
  FP('C. Name the shape: cube, cuboid, sphere or cylinder.',[['soccer-ball','A football is a {{sphere}}.'],['package','A parcel box is a {{cuboid}}.'],['game-die','A dice is a {{cube}}.'],['birthday-cake','This round cake is a {{cylinder}}.']],2));
 mo(20,'Symmetry',
  CN(['butterfly'],'A shape is symmetrical if a fold line splits it into two halves that match exactly. The fold line is called a line of symmetry. A square has 4 lines of symmetry and a rectangle has 2.','Lines of symmetry'),
  CH('B. Does the letter have a line of symmetry? Circle.',[['A',0],['L',1],['H',0],['G',1],['T',0],['P',1]],YN),
  F('C. How many lines of symmetry?',['a square: {{4}}','a rectangle: {{2}}','a triangle with 3 equal sides: {{3}}','a heart: {{1}}'],2));
 mo(21,'Draw the Other Half',
  CN(['butterfly'],'To draw the other half, look at each part on one side of the line. Draw the same part on the other side, the same distance from the line, like a mirror.','Mirror halves'),
  F('B. Finish the pattern so both sides match.',['● ○ ▲ | {{▲ ○ ●}}','1 2 3 | {{3 2 1}}','A B C | {{C B A}}'],1),
  WP('C. Think it through.',['Hira folds paper and cuts out half a heart. When she opens it, she has {{1}} whole heart.','A square tile has {{4}} lines of symmetry.']));
 addPages(S,'Shapes and symmetry',[
  pg('Shapes Warm-up ★','Start here if shapes are new. Hold real boxes and balls if you can.','Tell flat and solid shapes apart and count sides.',
   CN(['blue-square','soccer-ball'],'Flat shapes like squares, circles and triangles are 2D. Solid shapes like cubes, spheres and cones are 3D. You can hold a 3D shape in your hand.','Flat and solid'),
   F('A. Fill in.',['A triangle has {{3}} sides.','A square has {{4}} sides.','A rectangle has {{4}} sides.','A circle has {{0}} corners.'],2),
   CH('B. Flat or solid? Circle.',[['a square',0],['a football',1],['a circle',0],['a box',1],['a triangle',0]],['flat (2D)','solid (3D)']),
   CH('C. Do both sides match after the fold? Circle.',[['a circle folded in half',0],['a heart folded down the middle',0],['the letter F folded down the middle',1]],YN),
   DR('D. Draw a square. Draw one line of symmetry on it.',70)),
  pg('Shapes Challenge ★★★','Think carefully. Show your thinking.','Reason about 3D shapes and symmetry: riddles, mistakes and counting.',
   CH('A. True or false? Circle.',[['A cube and a cuboid both have 6 faces.',0],['A cylinder has corners.',1],['A circle has lots of lines of symmetry.',0],['The letter S has a line of symmetry.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says a cube has 6 corners. It has {{8}} corners.','Sara says a rectangle has 4 lines of symmetry. It has {{2}}.'],1),
   F('C. Shape riddles.',['I have 6 square faces. I am a {{cube}}.','I have 1 flat face, 1 curved face and 1 corner. I am a {{cone}}.','I have no flat faces and I roll every way. I am a {{sphere}}.','I have 2 circle faces and I can roll. I am a {{cylinder}}.'],1),
   WP('D. Think it through.',['Two cubes have {{12}} square faces altogether.','Three cuboid boxes have {{24}} corners altogether.'])),
  pg('Topic Test: Shapes and symmetry (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check faces, edges and corners and naming 3D shapes.',
   SC(34,17,27),
   F('1. Fill in. (6 marks)',['A cube has {{6}} faces.','A cube has {{8}} corners.','A cuboid has {{12}} edges.','A cylinder has {{2}} flat faces.','A cone has {{1}} curved face.','A sphere has {{0}} corners.'],2),
   F('2. Name the shape. (4 marks)',['I am round like a ball. I am a {{sphere}}.','I look like a tissue box. I am a {{cuboid}}.','I look like a tin of milk. I am a {{cylinder}}.','I look like a dice. I am a {{cube}}.'],1),
   CH('3. Can it roll? Circle. (6 marks)',[['a sphere',0],['a cube',1],['a cylinder',0],['a cone',0],['a cuboid',1],['a square-based pyramid',1]],YN)),
  pg('Topic Test: Shapes and symmetry (2)','Answer every question. Add up your marks from both pages.','Check lines of symmetry, mirror patterns and shape problems.',
   CH('4. Does the letter have a line of symmetry? Circle. (4 marks)',[['M',0],['F',1],['U',0],['J',1]],YN),
   F('5. How many lines of symmetry? (4 marks)',['a square: {{4}}','a rectangle: {{2}}','a triangle with 3 equal sides: {{3}}','the letter A: {{1}}'],2),
   F('6. Finish the pattern so both sides match. (4 marks: 2 each)',['▲ ■ ● | {{● ■ ▲}}','5 6 7 | {{7 6 5}}'],2),
   WP('7. Word problems. (6 marks: 2 each)',['Two cubes have {{16}} corners altogether.','A box is a cuboid. It has {{6}} faces.','Bilal folds a square along every line of symmetry. He makes {{4}} folds.']),
   HOW),
  pg('Word Mat: Shapes and symmetry','Keep this mat on the table while you work. Read the words together.','Know the 3D shapes and the words for symmetry.',
   CN(['package','soccer-ball','butterfly'],'A face is a flat or curved surface, an edge is where two faces meet and a corner is where edges meet. A line of symmetry splits a shape into two halves that match.','Shapes and symmetry'),
   TB([['cube','6','12','8'],['cuboid','6','12','8'],['cylinder','3 (2 flat, 1 curved)','2','0'],['cone','2 (1 flat, 1 curved)','1','1'],['sphere','1 curved','0','0'],['square-based pyramid','5','8','5']],['Shape','Faces','Edges','Corners']),
   NO('<b>Lines of symmetry</b>: square 4 · rectangle 2 · triangle with 3 equal sides 3 · circle very many<br><b>Letters with a line of symmetry</b>: A, H, M, O, T, U, V, W, X, Y'),
   NO('<b>Maths words</b>: <b>face</b> · <b>edge</b> · <b>corner</b> · <b>flat</b> · <b>curved</b> · <b>cube</b> · <b>cuboid</b> · <b>cylinder</b> · <b>cone</b> · <b>sphere</b> · <b>pyramid</b> · <b>symmetry</b> · <b>fold</b> · <b>match</b>'),
   BK(['face','edge','corner','curved','cylinder','sphere','symmetry','fold']),
   DR('Draw a symmetrical butterfly. Draw its line of symmetry.',110))]);

 /* ---- Topic 8: Halves and quarters ---- */
 mo(22,'Halves and Quarters',
  CN(['pizza'],'A half is one of 2 equal parts. We write it ½. A quarter is one of 4 equal parts. We write it ¼. The parts must be equal. Two quarters make one half.','Halves and quarters'),
  FR('B. What fraction is shaded?',[[4,1,'circle'],[2,1,'circle'],[4,3,'rect'],[4,2,'rect']])
);
 mo(23,'Half of a Number',
  CN(['red-apple'],'To find half of a number, share it into 2 equal groups. Half of 12 is 6, because 6 + 6 = 12. Halving is the opposite of doubling.','Halving'),
  F('B. Find half.',['Half of 16 = {{8}}','Half of 30 = {{15}}','Half of 40 = {{20}}','Half of 50 = {{25}}','Half of 100 = {{50}}','Half of 18 = {{9}}'],3),
  FP('C. Share into halves.',[['red-apple','half of 8 apples = {{4}} apples'],['banana','half of 12 bananas = {{6}} bananas'],['mango','half of 10 mangoes = {{5}} mangoes'],['egg','half of 24 eggs = {{12}} eggs']],2),
  WP('D. Think it through.',['Ali has 20 marbles. He gives half to his brother. He gives away {{10}} marbles.','Half of a class of 32 children are girls. There are {{16}} girls.']));
 mo(24,'Quarters',
  CN(['pizza'],'To find a quarter of a number, share it into 4 equal groups. A quarter of 12 is 3, because 3 + 3 + 3 + 3 = 12. You can also halve and halve again: half of 12 is 6, and half of 6 is 3.','Quarters of amounts'),
  F('B. Find a quarter.',['¼ of 8 = {{2}}','¼ of 12 = {{3}}','¼ of 20 = {{5}}','¼ of 16 = {{4}}','¼ of 40 = {{10}}','¼ of 4 = {{1}}'],3),
  FP('C. Share into quarters.',[['cookie','¼ of 8 cookies = {{2}} cookies'],['candy','¼ of 20 sweets = {{5}} sweets'],['balloon','¼ of 12 balloons = {{3}} balloons'],['red-apple','¼ of 16 apples = {{4}} apples']],2),
  WP('D. Think it through.',['A pizza has 8 slices. Zain eats a quarter of it. He eats {{2}} slices.','Ammi has Rs 100. She gives a quarter to Hira. Hira gets Rs {{25}}.']));
 addPages(S,'Halves and quarters',[
  pg('Halves and Quarters Warm-up ★','Start here if fractions are new. Fold paper or cut fruit if you can.','Find halves and quarters of shapes and small numbers.',
   CN(['pizza'],'Cut something into 2 equal parts and each part is a half. Cut it into 4 equal parts and each part is a quarter.','Equal parts'),
   FR('A. What fraction is shaded?',[[2,1,'circle'],[2,1,'rect'],[4,1,'circle'],[4,1,'rect']]),
   F('B. Find half.',['Half of 2 = {{1}}','Half of 4 = {{2}}','Half of 6 = {{3}}','Half of 10 = {{5}}'],2),
   CH('C. Is it cut into halves? Circle.',[['a roti cut into 2 equal pieces',0],['a cake cut into 3 pieces',1],['a sandwich cut into 2 equal triangles',0]],YN),
   DR('D. Draw a circle. Cut it into 4 equal parts. Colour one quarter.',70)),
  pg('Halves and Quarters Challenge ★★★','Think carefully. Show your thinking.','Reason about halves and quarters: mistakes, missing wholes and two-step problems.',
   CH('A. True or false? Circle.',[['Two quarters are the same as one half.',0],['Half of 10 is 2.',1],['A cake cut into 4 pieces of different sizes is cut into quarters.',1],['¼ of 20 is 5.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says half of 30 is 13. It is {{15}}.','Sara says ¼ of 12 is 4. It is {{3}}.'],1),
   F('C. Puzzles.',['Half of a number is 9. The number is {{18}}.','A quarter of a number is 5. The number is {{20}}.','¾ of 8 = {{6}}','½ of 16 = ¼ of {{32}}'],2),
   WP('D. Think it through.',['Hira had 24 stickers. She gave half to Sara and a quarter to Ali. She kept {{6}} stickers.','A ribbon is 40 cm long. Bilal cuts it into quarters. Each piece is {{10}} cm.'])),
  pg('Topic Test: Halves and quarters (1)','Answer every question. Ask a grown-up to mark it out of 34.','Check fractions of shapes and halves and quarters of numbers.',
   SC(34,17,27),
   FR('1. What fraction is shaded? (4 marks)',[[2,1,'circle'],[4,1,'rect'],[4,3,'circle'],[4,2,'rect']]),
   F('2. Find half. (6 marks)',['Half of 10 = {{5}}','Half of 24 = {{12}}','Half of 50 = {{25}}','Half of 36 = {{18}}','Half of 14 = {{7}}','Half of 80 = {{40}}'],3),
   F('3. Find a quarter. (6 marks)',['¼ of 8 = {{2}}','¼ of 16 = {{4}}','¼ of 28 = {{7}}','¼ of 40 = {{10}}','¼ of 12 = {{3}}','¼ of 100 = {{25}}'],3),
   CH('4. Circle the right answer. (2 marks)',[['Half of 60 is',['30','20'],0],['A quarter of 20 is',['10','5'],1]])),
  pg('Topic Test: Halves and quarters (2)','Answer every question. Add up your marks from both pages.','Check equal parts, fraction facts and word problems.',
   CH('5. Are the parts equal? Circle. (4 marks)',[['a chapati cut into 2 same-size pieces',0],['a cake cut into 1 big and 3 small pieces',1],['a square folded into 4 matching parts',0],['a melon cut into 2 pieces, one bigger',1]],YN),
   F('6. Fill in. (4 marks)',['{{2}} halves make a whole.','{{4}} quarters make a whole.','2 quarters make a {{half}}.','If half is 7, the whole is {{14}}.'],2),
   WP('7. Word problems. (8 marks: 2 each)',['There are 18 children. Half go to the park. {{9}} children go.','A bag has 20 oranges. A quarter of them are bad. {{5}} oranges are bad.','Sara has Rs 60. She spends half. She has Rs {{30}} left.','A cake is cut into 4 equal slices. Ali eats 1 slice. He eats a {{quarter}} of the cake.']),
   HOW),
  pg('Word Mat: Halves and quarters','Keep this mat on the table while you work. Read the words together.','Know halves, quarters and the words for fractions.',
   CN(['pizza','red-apple'],'A fraction is an equal part of a whole. To find half, share into 2 equal groups. To find a quarter, share into 4 equal groups, or halve and halve again.','Fractions'),
   TB([['½','one half','1 of 2 equal parts','half of 12 = 6'],['¼','one quarter','1 of 4 equal parts','a quarter of 12 = 3'],['¾','three quarters','3 of 4 equal parts','three quarters of 12 = 9']],['We write','We say','It means','Example']),
   NO('<b>Doubles and halves</b>: double 5 = 10, half of 10 = 5 · double 8 = 16, half of 16 = 8 · double 10 = 20, half of 20 = 10 · double 25 = 50, half of 50 = 25 · double 50 = 100, half of 100 = 50'),
   NO('<b>Tips</b><br>1. The parts must be equal.<br>2. 2 quarters = 1 half. 4 quarters = 1 whole.<br>3. To find a quarter, halve and halve again.<br>4. Check: 4 quarters added together make the whole number.'),
   NO('<b>Maths words</b>: <b>half</b> · <b>halves</b> · <b>quarter</b> · <b>three quarters</b> · <b>whole</b> · <b>equal parts</b> · <b>share</b> · <b>fraction</b> · <b>double</b> · <b>halve</b>'),
   BK(['half','quarter','whole','equal','share','fraction','double','halve']))]);
});

/* D15: Grade 2 Maths topics 9 to 12 (Pictographs, Sharing and division, Place value to 1000, Adding and subtracting with regrouping).
   Same method as D13 and D14: top up old pages by page number (checked by title), then Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat.
   The old Tally Marks page drew a group of five as four plain lines; its tallies are now drawn with the fifth line across (TL). */
DEPTH.push(({addPages})=>{const S='g2-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 /* tally marks: each group of five is four lines with a fifth line across */
 const TL=n=>{let s='';for(let i=0;i<Math.floor(n/5);i++)s+='<span style="display:inline-block;font-weight:800;letter-spacing:2px;padding:0 3px;margin-right:6px;background:linear-gradient(to top right,transparent 45%,#123B28 45%,#123B28 57%,transparent 57%)">||||</span>';if(n%5)s+='<b style="letter-spacing:2px">'+'|'.repeat(n%5)+'</b>';return s};
 /* pictograph: rows of [label, picture, how many pictures] */
 const PGT=(cap,rows)=>NO(`<b>${cap}</b><table style="border-collapse:collapse;margin:6px auto 0;font-size:16px">${rows.map(([l,ic,n])=>`<tr><td style="border:1px solid #9aa;padding:3px 10px;font-weight:700;text-align:left">${l}</td><td style="border:1px solid #9aa;padding:2px 8px;min-width:300px;text-align:left">${Array(n).fill(`<img src="img/${ic}.svg" alt="" style="width:26px;height:26px;vertical-align:middle;margin:1px 2px">`).join('')}</td></tr>`).join('')}</table>`);

 /* ---- Topic 9: Pictographs ---- */
 mo(25,'Read the Pictograph',
  CN(['bar-chart','clipboard'],'A pictograph uses pictures to show information. The key tells us what one picture stands for. Count the pictures in each row, then use the key to find the number.','Pictographs'),
  PGT('B. Favourite fruits in Class 2. Key: each picture = 1 child.',[['Mango','mango',7],['Banana','banana',4],['Apple','red-apple',5],['Grapes','grapes',2]]),
  F('',['{{7}} children like mangoes best.','The favourite fruit is {{mango}}.','{{3}} more children like mangoes than bananas.','{{18}} children voted altogether.'],2));
 {const p=PAGES[S][25];if(p&&p.title==='Tally Marks'&&p.blocks[0].t==='fill')p.blocks[0]=F('',[TL(4)+' = {{4}}',TL(6)+' = {{6}}',TL(10)+' = {{10}}',TL(8)+' = {{8}}'],2)}
 mo(26,'Tally Marks',
  CN(['clipboard','pencil'],'We use tally marks to count quickly. Draw one line for each thing. The fifth line goes across the first four, so each group shows 5. Count the groups in fives, then add the single lines.','Tally marks'),
  F('B. Count the tally marks.',[TL(13)+' = {{13}}',TL(17)+' = {{17}}'],2),
  TB([['Red',TL(9)],['White',TL(12)],['Blue',TL(5)],['Black',TL(7)]],['Cars at the school gate','Tally']),
  F('C. Use the tally chart.',['There were {{9}} red cars.','There were {{12}} white cars.','The most common colour was {{white}}.','There were {{33}} cars in all.'],2),
  WR('D. Draw tally marks for each number.',['9: ______________    11: ______________']));
 mo(27,'Make a Pictograph',
  CN(['clipboard','bar-chart'],'Ask a question, keep a tally of the answers, choose a picture and a key, then draw one picture for each answer in a neat row.','Making a pictograph'),
  TB([['Cricket',TL(8),'8'],['Football',TL(5),'5'],['Kite flying',TL(6),'6'],['Hide and seek',TL(3),'3']],['Favourite game','Tally','Total']),
  WR('B. Draw a ● for each child in the tally chart.',['Cricket: ________________________','Football: ________________________','Kite flying: ________________________','Hide and seek: ________________________']),
  F('C. Answer from your pictograph.',['The most popular game is {{cricket}}.','{{22}} children were asked.'],2));
 addPages(S,'Pictographs',[
  pg('Pictographs Warm-up ★','Start here if pictographs are new. Point to each picture as you count.','Read a simple pictograph and count tally marks.',
   CN(['bar-chart'],'In a pictograph, each picture stands for something. Count the pictures in a row to find how many. The longest row has the most.','Reading a pictograph'),
   PGT('A. Pets at home. Key: each picture = 1 pet.',[['Cats','cat',4],['Parrots','parrot',2],['Fish','fish',6],['Rabbits','rabbit',3]]),
   F('',['There are {{4}} cats.','There are {{6}} fish.','There are {{2}} parrots.','The pet with the most is {{fish}}.'],2),
   F('B. Count the tally marks.',[TL(3)+' = {{3}}',TL(5)+' = {{5}}',TL(7)+' = {{7}}',TL(10)+' = {{10}}'],2),
   CH('C. Circle the right word.',[['The longest row shows the',['most','fewest'],0],['A tally group of five has a line going',['across','under'],0]])),
  pg('Pictographs Challenge ★★★','Think carefully. Show your thinking.','Read pictographs where one picture stands for 2, spot mistakes and solve data puzzles.',
   PGT('A. Books read in one month. Key: each picture = 2 books.',[['Hira','open-book',6],['Bilal','open-book',4],['Sara','open-book',7],['Zain','open-book',3]]),
   F('',['Hira read {{12}} books.','Bilal read {{8}} books.','Sara read {{14}} books.','Zain read {{6}} books.','Sara read {{8}} more books than Zain.','They read {{40}} books altogether.'],2),
   CH('B. True or false? Circle.',[['In this pictograph, 5 pictures stand for 10 books.',0],['Every pictograph has a key of 1.',1],[TL(12)+' shows 12.',0]],TF),
   F('C. Spot the mistake. Write it right.',['Ali says '+TL(11)+' is 9. It is {{11}}.','Sara says 3 pictures in the book chart mean 3 books. They mean {{6}} books.'],1),
   WP('D. Think it through.',['Hira wants to show 10 more books in the chart. She needs to draw {{5}} more pictures.'])),
  pg('Topic Test: Pictographs (1)','Answer every question. Ask a grown-up to mark it out of 28.','Check reading a pictograph and counting and drawing tally marks.',
   SC(28,14,22),
   PGT('1. Favourite colours. Key: each picture = 1 child. (6 marks)',[['Red','red-circle',6],['Blue','blue-circle',8],['Green','green-circle',3],['Yellow','yellow-circle',5]]),
   F('',['{{6}} children like red.','{{8}} children like blue.','{{3}} children like green.','The favourite colour is {{blue}}.','The colour with the fewest votes is {{green}}.','{{22}} children voted.'],2),
   F('2. Count the tally marks. (4 marks)',[TL(7)+' = {{7}}',TL(11)+' = {{11}}',TL(15)+' = {{15}}',TL(4)+' = {{4}}'],2),
   WR('3. Draw tally marks. (4 marks: 2 each)',['8: ______________','13: ______________'])),
  pg('Topic Test: Pictographs (2)','Answer every question. Add up your marks from both pages.','Check pictographs with a key of 2, data facts and word problems.',
   PGT('4. Mangoes picked. Key: each picture = 2 mangoes. (4 marks)',[['Week 1','mango',4],['Week 2','mango',6]]),
   F('',['Week 1: {{8}}','Week 2: {{12}}','Both weeks: {{20}}','Week 2 had {{4}} more'],4),
   CH('5. True or false? Circle. (4 marks)',[['A tally group of five has 4 lines and 1 line across.',0],['The key tells us what one picture stands for.',0],['A short row in a pictograph means the most.',1],['If each picture = 2, then 4 pictures = 6.',1]],TF),
   WP('6. Word problems. (6 marks: 2 each)',['In a vote, tea got 9 votes and milk got 6. Tea got {{3}} more votes.','A tally chart shows 7 boys and 8 girls. {{15}} children were asked.','Each picture = 2 children. A row has 5 pictures. That is {{10}} children.']),
   HOW),
  pg('Word Mat: Pictographs','Keep this mat on the table while you work. Read the words together.','Know tally marks, pictographs and the words for data.',
   CN(['bar-chart','clipboard'],'Data is information we collect. We ask a question, keep a tally, and then show the answers in a pictograph. The key tells us what one picture stands for.','Data'),
   TB([['1',TL(1)],['2',TL(2)],['3',TL(3)],['4',TL(4)],['5',TL(5)],['6',TL(6)],['10',TL(10)],['12',TL(12)]],['Number','Tally']),
   PGT('Example pictograph. Key: each picture = 2 children.',[['Tea','teacup-without-handle',3],['Milk','glass-of-milk',5]]),
   NO('Tea: 3 pictures × 2 = 6 children. Milk: 5 pictures × 2 = 10 children. Milk got 4 more votes.'),
   NO('<b>Data words</b>: <b>data</b> · <b>survey</b> · <b>vote</b> · <b>tally</b> · <b>pictograph</b> · <b>key</b> · <b>row</b> · <b>most</b> · <b>fewest</b> · <b>total</b> · <b>how many more</b>'),
   BK(['tally','pictograph','key','survey','data','most','fewest','total']))]);

 /* ---- Topic 10: Sharing and division ---- */
 mo(28,'Share Equally',
  CN(['cookie','child'],'Division means sharing equally. 12 cookies shared equally between 4 children gives 3 each. We write 12 ÷ 4 = 3. The sign ÷ means divided by.','Sharing equally'),
  FP('B. Share equally. How many each?',[['cookie','12 cookies shared by 4 children: {{3}} each'],['red-apple','15 apples shared by 3 children: {{5}} each'],['candy','18 sweets shared by 2 children: {{9}} each'],['balloon','20 balloons shared by 4 children: {{5}} each']],2),
  F('C. Write it with ÷.',['12 shared by 4 → 12 ÷ 4 = {{3}}','30 shared by 10 → 30 ÷ 10 = {{3}}','14 shared by 2 → 14 ÷ 2 = {{7}}','25 shared by 5 → 25 ÷ 5 = {{5}}'],2),
  WP('D. Think it through.',['Ammi shares 16 rotis between 4 plates. Each plate gets {{4}} rotis.']));
 mo(29,'Groups Of',
  CN(['egg','package'],'We can also divide by making equal groups. How many 5s are in 15? Count in fives: 5, 10, 15. That is 3 groups, so 15 ÷ 5 = 3.','Grouping'),
  F('B. How many groups?',['18 socks in pairs: {{9}} pairs','30 crayons in packs of 10: {{3}} packs','24 eggs in trays of 4: {{6}} trays','21 children in teams of 3: {{7}} teams','40 mangoes in boxes of 5: {{8}} boxes','12 wheels on cars with 4 wheels: {{3}} cars'],2),
  CH('C. Circle the right answer.',[['How many 2s make 14?',['7','12'],0],['How many 10s make 60?',['10','6'],1]]),
  WP('D. Think it through.',['A bus takes 10 children. {{5}} buses are needed for 50 children.','Sara puts 20 flowers into vases of 5. She fills {{4}} vases.']));
 mo(30,'Division Facts',
  CN(['input-numbers'],'Times tables help us divide. 4 × 5 = 20, so 20 ÷ 5 = 4 and 20 ÷ 4 = 5. A multiplication fact and its division facts make a fact family.','Times and divide'),
  F('B. Divide.',['18 ÷ 2 = {{9}}','40 ÷ 5 = {{8}}','70 ÷ 10 = {{7}}','12 ÷ 3 = {{4}}','24 ÷ 4 = {{6}}','45 ÷ 5 = {{9}}','90 ÷ 10 = {{9}}','15 ÷ 3 = {{5}}','20 ÷ 2 = {{10}}'],3),
  F('C. Fact families. Fill in.',['3 × 5 = 15, so 15 ÷ 5 = {{3}} and 15 ÷ 3 = {{5}}','6 × 2 = 12, so 12 ÷ 2 = {{6}} and 12 ÷ 6 = {{2}}','4 × 10 = 40, so 40 ÷ 10 = {{4}} and 40 ÷ 4 = {{10}}'],1),
  WP('D. Think it through.',['There are 32 legs on some chairs. Each chair has 4 legs. There are {{8}} chairs.','A packet has 60 pencils. They are shared by 10 children. Each child gets {{6}}.']));
 addPages(S,'Sharing and division',[
  pg('Division Warm-up ★','Start here if dividing is new. Share real things onto plates if you can.','Share small numbers equally and make equal groups.',
   CN(['cookie','child'],'To share equally, give one to each person, again and again, until none are left. Everyone must get the same.','Fair shares'),
   FP('A. Share equally. How many each?',[['red-apple','6 apples for 2 children: {{3}} each'],['cookie','8 cookies for 2 children: {{4}} each'],['candy','9 sweets for 3 children: {{3}} each'],['balloon','10 balloons for 5 children: {{2}} each']],2),
   F('B. How many groups of 2?',['4 shoes make {{2}} pairs','10 socks make {{5}} pairs','6 gloves make {{3}} pairs','12 shoes make {{6}} pairs'],2),
   CH('C. Is it fair? Circle.',[['Ali gets 3 sweets and Sara gets 3 sweets.',0],['Hira gets 5 grapes and Zain gets 2 grapes.',1],['Each plate has 4 samosas.',0]],YN),
   DR('D. Draw 12 dots shared equally into 3 circles.',80)),
  pg('Division Challenge ★★★','Think carefully. Show your thinking.','Reason about division: remainders, missing numbers, mistakes and two-step problems.',
   CH('A. True or false? Circle.',[['20 ÷ 4 = 5',0],['15 ÷ 5 is the same as 15 ÷ 3.',1],['If 7 × 2 = 14, then 14 ÷ 7 = 2.',0],['30 ÷ 10 = 300',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 18 ÷ 2 = 8. It is {{9}}.','Sara says 40 ÷ 5 = 6. It is {{8}}.'],1),
   F('C. Find the missing number.',['{{20}} ÷ 5 = 4','{{18}} ÷ 3 = 6','35 ÷ {{5}} = 7','24 ÷ {{4}} = 6','{{60}} ÷ 10 = 6','16 ÷ {{2}} = 8'],3),
   WP('D. Think it through.',['13 sweets are shared by 2 children. Each gets {{6}} and {{1}} is left over.','Bilal has 20 stickers. He keeps 4 and shares the rest equally with 4 friends. Each friend gets {{4}}.','A van holds 5 people. {{4}} vans are needed for 18 people.'])),
  pg('Topic Test: Sharing and division (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check sharing, grouping and division facts.',
   SC(32,16,26),
   FP('1. Share equally. (4 marks)',[['cookie','20 cookies for 5 children: {{4}} each'],['red-apple','12 apples for 3 children: {{4}} each'],['candy','16 sweets for 2 children: {{8}} each'],['balloon','30 balloons for 10 children: {{3}} each']],2),
   F('2. Divide. (8 marks)',['10 ÷ 2 = {{5}}','35 ÷ 5 = {{7}}','80 ÷ 10 = {{8}}','9 ÷ 3 = {{3}}','28 ÷ 4 = {{7}}','14 ÷ 2 = {{7}}','50 ÷ 5 = {{10}}','40 ÷ 4 = {{10}}'],4),
   F('3. How many groups? (4 marks)',['20 shoes in pairs: {{10}} pairs','25 pencils in packs of 5: {{5}} packs','100 sweets in bags of 10: {{10}} bags','12 cakes in boxes of 3: {{4}} boxes'],2),
   NO('Tip: check each answer with a times table. 20 ÷ 5 = 4 because 4 × 5 = 20.'),
   DR('Working space',70)),
  pg('Topic Test: Sharing and division (2)','Answer every question. Add up your marks from both pages.','Check fact families and division word problems.',
   F('4. Fact families. (4 marks)',['5 × 4 = 20, so 20 ÷ 4 = {{5}}','3 × 10 = 30, so 30 ÷ 10 = {{3}}','8 × 2 = 16, so 16 ÷ 2 = {{8}}','6 × 5 = 30, so 30 ÷ 5 = {{6}}'],2),
   CH('5. True or false? Circle. (4 marks)',[['Sharing equally means everyone gets the same.',0],['12 ÷ 2 = 5',1],['20 ÷ 10 = 2',0],['A pair is a group of 3.',1]],TF),
   WP('6. Word problems. (8 marks: 2 each)',['24 children sit at 4 tables equally. {{6}} children sit at each table.','Ammi has 18 eggs. She puts 3 in each bowl. She fills {{6}} bowls.','Rs 70 is shared equally by 7 children. Each gets Rs {{10}}.','A flower has 5 petals. There are 45 petals. There are {{9}} flowers.']),
   HOW),
  pg('Word Mat: Sharing and division','Keep this mat on the table while you work. Read the words together.','Know the two ways to divide and the division facts.',
   CN(['cookie','egg'],'Division is sharing equally (12 shared by 3 is 4 each) or making equal groups (12 in groups of 3 makes 4 groups). Both are written 12 ÷ 3 = 4.','Dividing'),
   TB([['÷ 2','2 ÷ 2 = 1','10 ÷ 2 = 5','20 ÷ 2 = 10'],['÷ 3','3 ÷ 3 = 1','15 ÷ 3 = 5','30 ÷ 3 = 10'],['÷ 4','4 ÷ 4 = 1','20 ÷ 4 = 5','40 ÷ 4 = 10'],['÷ 5','5 ÷ 5 = 1','25 ÷ 5 = 5','50 ÷ 5 = 10'],['÷ 10','10 ÷ 10 = 1','50 ÷ 10 = 5','100 ÷ 10 = 10']],['Divide by','1 each','5 each','10 each']),
   NO('<b>Fact family</b>: 3 × 4 = 12 · 4 × 3 = 12 · 12 ÷ 3 = 4 · 12 ÷ 4 = 3'),
   NO('<b>Tips</b><br>1. Use your times tables to divide.<br>2. Check: 12 ÷ 3 = 4 because 4 × 3 = 12.<br>3. If some are left over, they are the remainder.'),
   NO('<b>Maths words</b>: <b>share</b> · <b>equal</b> · <b>group</b> · <b>divide</b> · <b>÷</b> · <b>each</b> · <b>pair</b> · <b>left over</b> · <b>fact family</b> · <b>fair</b>'),
   BK(['share','equal','group','divide','each','pair','left over','fair']))]);

 /* ---- Topic 11: Place value to 1000 ---- */
 mo(31,'Hundreds, Tens and Ones',
  F('B. Write the number.',['3 hundreds, 2 tens, 9 ones = {{329}}','5 hundreds, 0 tens, 6 ones = {{506}}','8 hundreds, 4 tens, 0 ones = {{840}}','1 hundred, 9 tens, 9 ones = {{199}}'],2),
  F('C. Fill in.',['10 ones = {{1}} ten','10 tens = {{1}} hundred','10 hundreds = {{1000}}','In 753 there are {{75}} tens altogether.'],2),
  WP('D. Think it through.',['A shop has 4 boxes of 100 pencils, 3 packs of 10 and 2 loose pencils. It has {{432}} pencils.']));
 mo(32,'Build the Number',
  CN(['abacus'],'Build a number with a flat of 100, a stick of 10 and a cube of 1. 2 flats, 3 sticks and 4 cubes make 234. The order we say the parts in does not change the number.','Building numbers'),
  F('B. Write the number.',['5 ones + 3 hundreds + 2 tens = {{325}}','9 tens + 4 hundreds = {{490}}','8 ones + 6 hundreds = {{608}}','12 tens = {{120}}'],2),
  F('C. Write the number in figures.',['four hundred and sixty-two = {{462}}','seven hundred and nine = {{709}}','three hundred and fifty = {{350}}','nine hundred and ninety-one = {{991}}'],1),
  WP('D. Think it through.',['Hira has 3 flats, 5 sticks and 7 cubes. She adds 1 more stick. Now she has {{367}}.']));
 mo(33,'Expanded Form',
  CN(['input-numbers'],'Expanded form shows what each digit is worth. 627 = 600 + 20 + 7. When a digit is 0, we leave that part out: 308 = 300 + 8.','Expanded form'),
  F('B. Write in expanded form.',['627 = {{600}} + {{20}} + {{7}}','483 = {{400}} + {{80}} + {{3}}','950 = {{900}} + {{50}}','308 = {{300}} + {{8}}'],2),
  F('C. Write the number.',['600 + 40 + 1 = {{641}}','200 + 9 = {{209}}','70 + 800 + 3 = {{873}}','5 + 300 + 60 = {{365}}','900 + 90 + 9 = {{999}}','400 + 30 = {{430}}'],3),
  WP('D. Think it through.',['Abbu pays Rs 400 + Rs 50 + Rs 6. He pays Rs {{456}}.','A number is 600 + 7. It has {{0}} tens.']));
 mo(34,'What Is the Digit Worth?',
  CN(['abacus'],'The same digit can be worth different amounts. In 444 the first 4 is worth 400, the next is worth 40 and the last is worth 4. The place tells us the value.','Value of a digit'),
  F('B. What is the digit in bold worth?',['<b>2</b>47: {{200}}','5<b>8</b>1: {{80}}','93<b>6</b>: {{6}}','<b>7</b>05: {{700}}','3<b>0</b>9: {{0}}','61<b>4</b>: {{4}}'],3),
  F('C. Write the tens digit.',['In 572 the tens digit is {{7}}.','In 806 the tens digit is {{0}}.','In 439 the tens digit is {{3}}.','In 160 the tens digit is {{6}}.'],2),
  WP('D. Think it through.',['Zara writes 527. The 2 in her number is worth {{20}}.','Sami writes 999. Each 9 is worth {{900}}, {{90}} and {{9}}.']));
 mo(35,'Compare Numbers',
  CN(['balance-scale'],'The mouth of < and > opens towards the bigger number. 456 < 465 because they have the same hundreds, but 6 tens is more than 5 tens.','Comparing'),
  F('B. Write <, > or =.',['287 {{<}} 293','610 {{>}} 601','499 {{<}} 500','730 {{=}} 700 + 30'],2),
  CH('C. Circle the bigger number.',[['',['418','481'],1],['',['909','990'],1],['',['356','299'],0],['',['700','699'],0]]));
 mo(36,'In Order',
  CN(['input-numbers'],'To order numbers, compare the hundreds first. If the hundreds are the same, compare the tens, then the ones.','Ordering'),
  F('B. Write from largest to smallest.',['512, 215, 521: {{521, 512, 215}}','880, 808, 888: {{888, 880, 808}}','306, 360, 63: {{360, 306, 63}}'],1),
  F('C. What number comes between?',['299, {{300}}, 301','549, {{550}}, 551','998, {{999}}, 1000','709, {{710}}, 711'],2),
  WP('D. Think it through.',['Three schools have 345, 354 and 435 children. The biggest school has {{435}} children.','Ali, Sara and Hira scored 120, 102 and 210. The smallest score was {{102}}.']));
 mo(37,'More and Less',
  CN(['input-numbers'],'To find 10 more, the tens digit goes up by 1. To find 100 more, the hundreds digit goes up by 1. Take care at 9: 10 more than 395 is 405.','More and less'),
  F('B. Fill in.',['1 more than 399 is {{400}}.','1 less than 600 is {{599}}.','10 more than 492 is {{502}}.','10 less than 305 is {{295}}.','100 less than 150 is {{50}}.','100 more than 815 is {{915}}.'],2),
  F('C. Find the missing number.',['{{356}} is 10 more than 346.','{{720}} is 100 less than 820.','{{489}} is 1 less than 490.','{{1000}} is 100 more than 900.'],2),
  WP('D. Think it through.',['A book costs Rs 450. Next week it will cost Rs 100 more. It will cost Rs {{550}}.','Zain has 238 marbles. He loses 10. He has {{228}} left.']));
 mo(38,'Rupee Notes',
  F('B. How much money?',['2 Rs 100 notes and 5 Rs 10 notes = Rs {{250}}','6 Rs 100 notes and 3 Rs 1 coins = Rs {{603}}','4 Rs 100 notes, 8 Rs 10 notes and 2 Rs 1 coins = Rs {{482}}','10 Rs 100 notes = Rs {{1000}}'],1));
 mo(39,'Number Patterns',
  CN(['input-numbers'],'In a number pattern, find what is added or taken away each time. That is the rule. 300, 400, 500 has the rule add 100.','Patterns'),
  F('B. Count back in 100s.',['900, 800, {{700}}, {{600}}','650, 550, {{450}}, {{350}}','415, 315, {{215}}, {{115}}'],1),
  F('C. What is the rule?',['300, 400, 500: add {{100}}','760, 750, 740: take away {{10}}','105, 205, 305: add {{100}}','50, 100, 150: add {{50}}'],2),
  WP('D. Think it through.',['Sana saves Rs 100 every week. She has Rs 300 now. In 2 weeks she will have Rs {{500}}.']));
 mo(40,'Number Puzzles',
  F('B. Use the digits 4, 7 and 1 once each.',['The biggest number: {{741}}','The smallest number: {{147}}','The number with 7 tens and 1 one: {{471}}','The number with 1 hundred and 4 ones: {{174}}'],2),
  CH('C. True or false? Circle.',[['999 is the biggest 3-digit number.',0],['In 505 both 5s are worth the same.',1],['100 tens make 1000.',0]],TF));
 addPages(S,'Place value to 1000',[
  pg('Place Value Warm-up ★','Start here if 3-digit numbers are new. Use Rs 100, Rs 10 and Rs 1 play money if you can.','Read hundreds, tens and ones and count in hundreds and tens.',
   CN(['coin','abacus'],'In 253 the 2 means 2 hundreds, the 5 means 5 tens and the 3 means 3 ones. We read it as two hundred and fifty-three.','Hundreds, tens and ones'),
   BX('A. Count in hundreds.',['100|{{200}}|300|{{400}}|500|{{600}}|700|{{800}}|900|{{1000}}']),
   F('B. Fill in.',['253 = {{2}} hundreds, {{5}} tens, {{3}} ones','416 = {{4}} hundreds, {{1}} ten, {{6}} ones','730 = {{7}} hundreds, {{3}} tens, {{0}} ones'],1),
   BX('C. Count in tens.',['120|130|{{140}}|150|{{160}}|170|{{180}}']),
   CH('D. Circle the bigger number.',[['',['300','200'],0],['',['150','510'],1],['',['99','100'],1]])),
  pg('Place Value Challenge ★★★','Think carefully. Show your thinking.','Reason about place value: digit puzzles, mistakes and number lines.',
   CH('A. True or false? Circle.',[['In 370 the 7 is worth 70.',0],['506 is bigger than 560.',1],['10 more than 990 is 1000.',0],['300 + 5 is 350.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali writes six hundred and four as 6004. It is {{604}}.','Sara says 10 less than 400 is 300. It is {{390}}.'],1),
   F('C. Digit puzzles.',['I am between 400 and 500. My tens digit is 0 and my ones digit is 9. I am {{409}}.','My digits add up to 6. I have 3 hundreds and no ones. I am {{330}}.','How many 3-digit numbers have the digits 1, 2 and 3 once each? {{6}}','I am 100 more than the smallest 3-digit number. I am {{200}}.'],1),
   WP('D. Think it through.',['A number line goes from 0 to 1000 in hundreds. 450 is halfway between {{400}} and {{500}}.','Ammi has Rs 1000. She gives away 3 Rs 100 notes. She has Rs {{700}} left.'])),
  pg('Topic Test: Place value to 1000 (1)','Answer every question. Ask a grown-up to mark it out of 36.','Check hundreds, tens and ones, digit values, expanded form and comparing.',
   SC(36,18,29),
   F('1. Fill in. (6 marks)',['In 483 the hundreds digit is {{4}}.','In 483 the tens digit is {{8}}.','In 483 the ones digit is {{3}}.','6 hundreds, 2 tens, 5 ones = {{625}}','9 hundreds and 7 ones = {{907}}','two hundred and eighty = {{280}}'],2),
   CH('2. What is the 5 worth? Circle. (4 marks)',[['352',['5','50','500'],1],['520',['5','50','500'],2],['105',['5','50','500'],0],['458',['5','50','500'],1]]),
   F('3. Expanded form. (4 marks)',['746 = {{700}} + 40 + 6','{{319}} = 300 + 10 + 9','208 = 200 + {{8}}','{{560}} = 500 + 60'],2),
   F('4. Write <, > or =. (4 marks)',['634 {{>}} 436','299 {{<}} 302','800 {{=}} 800','571 {{<}} 715'],2)),
  pg('Topic Test: Place value to 1000 (2)','Answer every question. Add up your marks from both pages.','Check ordering, 10 and 100 more or less, patterns and word problems.',
   F('5. Order from smallest to largest. (2 marks)',['453, 345, 534: {{345, 453, 534}}','901, 190, 910: {{190, 901, 910}}'],1),
   F('6. Fill in. (4 marks)',['10 more than 247 is {{257}}.','100 less than 683 is {{583}}.','10 less than 500 is {{490}}.','100 more than 899 is {{999}}.'],2),
   F('7. Find the missing numbers. (4 marks)',['420, 430, {{440}}, {{450}}','700, 600, {{500}}, {{400}}'],1),
   WP('8. Word problems. (8 marks: 2 each)',['Abbu has 5 Rs 100 notes and 2 Rs 10 notes. He has Rs {{520}}.','The biggest number made with 3, 9 and 6 is {{963}}.','A school had 628 children. 10 more joined. Now there are {{638}} children.','A plane has 300 seats. Another has 100 more. It has {{400}} seats.']),
   HOW),
  pg('Word Mat: Place value to 1000','Keep this mat on the table while you work. Read the words together.','Know hundreds, tens and ones and how to compare numbers.',
   CN(['abacus','coin'],'Every digit has a place: hundreds, tens or ones. The place tells us what the digit is worth. 10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1000.','Place value'),
   TB([['365','3','6','5','300 + 60 + 5'],['408','4','0','8','400 + 8'],['720','7','2','0','700 + 20']],['Number','Hundreds','Tens','Ones','Expanded form']),
   NO('<b>Compare</b>: look at the hundreds first, then the tens, then the ones. 456 &lt; 465 · 702 &gt; 699 · 380 = 380<br><b>More and less</b>: 10 more than 395 is 405 · 100 less than 704 is 604'),
   NO('<b>Rupee model</b>: Rs 100 note = 1 hundred · Rs 10 note = 1 ten · Rs 1 coin = 1 one'),
   NO('<b>Maths words</b>: <b>digit</b> · <b>hundreds</b> · <b>tens</b> · <b>ones</b> · <b>place value</b> · <b>expanded form</b> · <b>greater than &gt;</b> · <b>less than &lt;</b> · <b>order</b> · <b>pattern</b>'),
   BK(['digit','hundreds','tens','ones','value','compare','order','pattern']))]);

 /* ---- Topic 12: Adding and subtracting with regrouping ---- */
 mo(41,'Carrying a Ten',
  F('B. Add. Carry when you need to.',['28 + 34 = {{62}}','59 + 23 = {{82}}','46 + 46 = {{92}}','37 + 48 = {{85}}','15 + 66 = {{81}}','29 + 57 = {{86}}'],2),
  WP('C. Think it through.',['Hira has 38 beads. She buys 25 more. She has {{63}} beads.','There are 47 boys and 36 girls in the hall. There are {{83}} children.']),
  F('D. Double it.',['double 38 = {{76}}','double 45 = {{90}}','double 27 = {{54}}','double 49 = {{98}}'],2));
 mo(42,'Carrying a Hundred',
  CN(['abacus'],'185 + 142: the ones make 5 + 2 = 7. The tens make 8 + 4 = 12 tens. Write 2 tens and carry 1 hundred. The hundreds make 1 + 1 + 1 = 3. So 185 + 142 = 327.','Carrying a hundred'),
  F('B. Add.',['274 + 153 = {{427}}','391 + 226 = {{617}}','165 + 172 = {{337}}','482 + 136 = {{618}}','538 + 284 = {{822}}','647 + 176 = {{823}}'],2),
  WP('C. Think it through.',['A shop sold 264 eggs on Monday and 158 on Tuesday. It sold {{422}} eggs.','Ali has 375 stickers. He gets 148 more. He has {{523}} stickers.']));
 mo(43,'Borrowing a Ten',
  F('B. Subtract. Borrow when you need to.',['50 − 23 = {{27}}','83 − 47 = {{36}}','66 − 38 = {{28}}','91 − 65 = {{26}}','74 − 48 = {{26}}','32 − 15 = {{17}}'],2),
  WP('C. Think it through.',['There were 62 birds on a tree. 27 flew away. {{35}} birds were left.','Sara has Rs 80. She spends Rs 45. She has Rs {{35}} left.']));
 mo(44,'Bigger Take-aways',
  CN(['input-numbers'],'523 − 271: the ones give 3 − 1 = 2. We cannot take 7 tens from 2 tens, so change 1 hundred into 10 tens. Now 12 tens − 7 tens = 5 tens, and 4 hundreds − 2 hundreds = 2 hundreds. So 523 − 271 = 252.','Borrowing a hundred'),
  F('B. Subtract.',['436 − 152 = {{284}}','642 − 318 = {{324}}','750 − 283 = {{467}}','813 − 547 = {{266}}','500 − 264 = {{236}}','381 − 195 = {{186}}'],2),
  WP('C. Think it through.',['A train has 450 seats. 286 are taken. {{164}} seats are empty.','Hira\'s book has 312 pages. She has read 145. She has {{167}} pages to go.','A farmer had 600 mangoes. He sold 375. He has {{225}} left.']));
 mo(45,'Regroup or Not?',
  CH('B. More sums. Do you need to regroup?',[['56 + 27',0],['41 + 36',1],['75 − 48',0],['98 − 54',1],['325 + 148',0],['642 − 321',1]],YN),
  F('C. Now work these out.',['56 + 27 = {{83}}','75 − 48 = {{27}}','325 + 148 = {{473}}','642 − 321 = {{321}}'],2));
 mo(46,'Check It',
  CN(['check-mark-button'],'Adding and subtracting are opposites. To check a take-away, add the answer to the number you took away. To check an add, take one number away from the answer.','Checking'),
  F('B. Work out and check.',['73 − 48 = {{25}}. Check: {{25}} + 48 = 73','325 − 167 = {{158}}. Check: 158 + 167 = {{325}}','56 + 29 = {{85}}. Check: 85 − 29 = {{56}}','400 − 236 = {{164}}. Check: 164 + 236 = {{400}}'],1),
  CH('C. Which sum checks it? Circle.',[['92 − 37 = 55',['55 + 37','55 − 37'],0],['48 + 26 = 74',['74 − 26','74 + 26'],0]]));
 mo(47,'Shop and School Problems',
  NO('<b>Price list</b>: school bag Rs 385 · shoes Rs 460 · cap Rs 125 · water bottle Rs 240'),
  WP('B. Use the price list.',['A school bag and a cap cost Rs {{510}}.','The shoes cost Rs {{75}} more than the bag.','Ammi pays for the water bottle with Rs 500. Her change is Rs {{260}}.','A cap and a water bottle cost Rs {{365}}.']));
 mo(48,'Missing Digits',
  CN(['magnifying-glass-tilted-left'],'Work on the ones first. Ask: what digit makes the ones work? Remember any carry or borrow, then check the whole sum.','Finding missing digits'),
  F('B. Write the missing digit.',['5{{6}} + 27 = 83','{{4}}5 + 38 = 83','7{{2}} − 35 = 37','91 − 4{{6}} = 45','2{{6}}4 + 158 = 422','63{{0}} − 275 = 355'],2),
  WP('C. Think it through.',['I add 46 to a number and get 91. The number is {{45}}.','I take 128 away from 400. I get {{272}}.','A number plus 37 makes 70. The number is {{33}}.']),
  NO('Tip: after you find a digit, do the whole sum to check it.'));
 mo(49,'Spot the Mistake',
  CH('B. More answers. Right or wrong? Circle.',[['Bilal says 63 − 28 = 45.',['right','wrong'],1],['Hina says 247 + 186 = 433.',['right','wrong'],0],['Daniyal says 300 − 145 = 255.',['right','wrong'],1],['Maryam says 86 + 47 = 133.',['right','wrong'],0]]),
  WR('Write the right answers for Bilal and Daniyal.',['63 − 28 = ______','300 − 145 = ______']));
 mo(50,'Number Puzzles',
  F('B. Make 100 or 1000.',['36 + {{64}} = 100','{{45}} + 55 = 100','100 − 72 = {{28}}','250 + {{750}} = 1000'],2),
  CH('C. True or false? Circle.',[['A take-away can be checked by adding.',0],['48 + 35 = 73',1]],TF));
 addPages(S,'Adding and subtracting with regrouping',[
  pg('Regrouping Warm-up ★','Start here if carrying and borrowing are new. Use bundles of 10 straws if you can.','Add and subtract 2-digit numbers, regrouping a ten.',
   CN(['abacus','input-numbers'],'10 ones make 1 ten. When the ones add up to 10 or more, swap 10 ones for 1 ten. When you cannot take away the ones, swap 1 ten for 10 ones.','Swapping tens and ones'),
   F('A. Fill in.',['12 ones = {{1}} ten and {{2}} ones','15 ones = {{1}} ten and {{5}} ones','3 tens and 4 ones = 2 tens and {{14}} ones'],1),
   F('B. Add.',['18 + 5 = {{23}}','27 + 6 = {{33}}','34 + 18 = {{52}}','45 + 25 = {{70}}'],2),
   F('C. Subtract.',['22 − 5 = {{17}}','31 − 8 = {{23}}','40 − 16 = {{24}}','53 − 27 = {{26}}'],2),
   WP('D. Think it through.',['Zain has 26 marbles. He wins 7 more. He has {{33}} marbles.'])),
  pg('Regrouping Challenge ★★★','Think carefully. Show your thinking.','Reason about adding and subtracting: digit puzzles, mistakes and two-step problems.',
   CH('A. True or false? Circle.',[['268 + 145 needs carrying in the ones and the tens.',0],['600 − 1 = 599',0],['73 − 28 = 55',1],['The answer to 400 − 199 is 201.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 506 − 128 = 422. It is {{378}}.','Sara says 167 + 258 = 315. It is {{425}}.'],1),
   F('C. Puzzles.',['Two numbers add to 300. One is 175. The other is {{125}}.','The difference between 820 and 560 is {{260}}.','{{438}} − 200 = 238','265 + 265 = {{530}}'],2),
   WP('D. Two-step problems.',['Hira had Rs 500. She bought a book for Rs 175 and a pen for Rs 45. She has Rs {{280}} left.','A bus had 48 people. 19 got off and 26 got on. Now there are {{55}} people.'])),
  pg('Topic Test: Adding and subtracting with regrouping (1)','Answer every question. Ask a grown-up to mark it out of 36.','Check adding and subtracting 2-digit and 3-digit numbers with regrouping.',
   SC(36,18,29),
   F('1. Add. (4 marks)',['38 + 45 = {{83}}','67 + 26 = {{93}}','19 + 49 = {{68}}','55 + 35 = {{90}}'],2),
   F('2. Add. (4 marks)',['247 + 136 = {{383}}','358 + 274 = {{632}}','465 + 192 = {{657}}','189 + 711 = {{900}}'],2),
   F('3. Subtract. (4 marks)',['62 − 37 = {{25}}','80 − 26 = {{54}}','95 − 58 = {{37}}','41 − 19 = {{22}}'],2),
   F('4. Subtract. (4 marks)',['563 − 247 = {{316}}','720 − 385 = {{335}}','800 − 452 = {{348}}','634 − 172 = {{462}}'],2),
   CH('5. Do you need to regroup? Circle. (4 marks)',[['43 + 36',1],['58 + 27',0],['84 − 29',0],['376 − 152',1]],YN)),
  pg('Topic Test: Adding and subtracting with regrouping (2)','Answer every question. Add up your marks from both pages.','Check regrouping choices, missing digits, mistakes and word problems.',
   F('6. Write the missing digit. (4 marks)',['3{{7}} + 25 = 62','8{{1}} − 34 = 47','{{2}}46 + 318 = 564','50{{0}} − 125 = 375'],4),
   CH('7. Right or wrong? Circle. (4 marks)',[['54 − 26 = 32',['right','wrong'],1],['138 + 95 = 233',['right','wrong'],0],['700 − 350 = 450',['right','wrong'],1],['89 + 11 = 100',['right','wrong'],0]]),
   WP('8. Word problems. (8 marks: 2 each)',['A school has 386 boys and 247 girls. It has {{633}} children.','A shop had 500 balloons. It sold 238. {{262}} balloons were left.','Bilal buys a toy for Rs 275 and a ball for Rs 95. He spends Rs {{370}}.','A road is 900 m long. Workers have built 465 m. {{435}} m is still to build.']),
   HOW),
  pg('Word Mat: Adding and subtracting with regrouping','Keep this mat on the table while you work. Read the words together.','Know the steps for carrying and borrowing and how to check.',
   CN(['abacus','check-mark-button'],'Line up the hundreds, tens and ones. Start with the ones. In adding, if a column makes 10 or more, carry 1 to the next column. In subtracting, if the top digit is too small, borrow 1 from the next column.','Column method'),
   TB([['Add','268 + 157','8 + 7 = 15: write 5, carry 1','6 + 5 + 1 = 12: write 2, carry 1','2 + 1 + 1 = 4','425'],['Subtract','432 − 175','12 − 5 = 7 (borrow a ten)','12 − 7 = 5 (borrow a hundred)','3 − 1 = 2','257']],['','Sum','Ones','Tens','Hundreds','Answer']),
   NO('<b>Check it</b>: 432 − 175 = 257, and 257 + 175 = 432 ✓<br><b>Pairs to 100</b>: 10 + 90 · 25 + 75 · 36 + 64 · 45 + 55 · 50 + 50'),
   NO('<b>Maths words</b>: <b>add</b> · <b>sum</b> · <b>total</b> · <b>altogether</b> · <b>subtract</b> · <b>take away</b> · <b>difference</b> · <b>left</b> · <b>carry</b> · <b>borrow</b> · <b>regroup</b> · <b>check</b>'),
   BK(['carry','borrow','regroup','column','sum','difference','total','check']))]);
});

/* ---- D16: Grade 2 Maths topics 13 to 15 ---- */
DEPTH.push(({addPages})=>{const S='g2-maths';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const RW=['right','wrong'];

 /* ---- Topic 13: Multiplying by 3 and 4 ---- */
 mo(51,'Groups of 3',
  FP('B. How many in all?',[['lady-beetle','5 leaves with 3 ladybirds on each: 5 × 3 = {{15}}'],['cookie','4 plates with 3 biscuits on each: 4 × 3 = {{12}}'],['egg','6 nests with 3 eggs in each: 6 × 3 = {{18}}'],['balloon','7 children with 3 balloons each: 7 × 3 = {{21}}']],2),
  F('C. Write it as a multiplication.',['3 + 3 + 3 + 3 = {{4}} × 3 = {{12}}','3 + 3 + 3 + 3 + 3 = {{5}} × 3 = {{15}}','3 + 3 = {{2}} × 3 = {{6}}','3 + 3 + 3 + 3 + 3 + 3 + 3 + 3 = {{8}} × 3 = {{24}}'],2)
  ,WP('D. Think it through.',['A tricycle has 3 wheels. 6 tricycles have {{18}} wheels.']));
 mo(52,'The 3 Times Table',
  CN(['input-numbers','star'],'The 3 times table goes up in threes: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30. Look at the ones digits: 3, 6, 9, 2, 5, 8, 1, 4, 7, 0. Every answer is 3 more than the one before.','The 3s pattern'),
  F('B. Mixed up 3s.',['6 × 3 = {{18}}','9 × 3 = {{27}}','4 × 3 = {{12}}','8 × 3 = {{24}}','3 × 3 = {{9}}','7 × 3 = {{21}}','10 × 3 = {{30}}','5 × 3 = {{15}}','2 × 3 = {{6}}'],3),
  F('C. Find the missing number.',['{{6}} × 3 = 18','{{9}} × 3 = 27','{{4}} × 3 = 12','{{7}} × 3 = 21','{{10}} × 3 = 30','{{8}} × 3 = 24'],3),
  CH('D. Is it in the 3 times table? Circle.',[['15',0],['20',1],['27',0]],YN));
 mo(53,'Count in 3s and 4s',
  CN(['frog','kangaroo'],'A frog jumps 3 each time: 0, 3, 6, 9. A kangaroo jumps 4 each time: 0, 4, 8, 12. Equal jumps are a times table.','Equal jumps'),
  F('B. Where does it land?',['The frog makes 5 jumps of 3. It lands on {{15}}.','The kangaroo makes 6 jumps of 4. It lands on {{24}}.','The frog makes 8 jumps of 3. It lands on {{24}}.','The kangaroo makes 9 jumps of 4. It lands on {{36}}.'],1),
  F('C. Carry on the pattern.',['9, 12, 15, {{18}}, {{21}}, {{24}}','16, 20, 24, {{28}}, {{32}}, {{36}}','27, 24, 21, {{18}}, {{15}}, {{12}}','36, 32, 28, {{24}}, {{20}}, {{16}}'],1));
 mo(54,'Double, Double',
  FP('B. Double, double. Each animal has 4 legs.',[['cow','4 cows: double 4 = 8, double again = {{16}} legs'],['goat','6 goats: double 6 = 12, double again = {{24}} legs'],['horse','8 horses: double 8 = {{16}}, double again = {{32}} legs'],['elephant','10 elephants: double 10 = {{20}}, double again = {{40}} legs']],2),
  F('C. Double, then double again.',['3 × 4: {{6}}, then {{12}}','4 × 4: {{8}}, then {{16}}','6 × 4: {{12}}, then {{24}}','8 × 4: {{16}}, then {{32}}'],2)
  ,F('D. The 4s are double the 2s.',['2 × 5 = 10, so 4 × 5 = {{20}}','2 × 9 = 18, so 4 × 9 = {{36}}','2 × 6 = 12, so 4 × 6 = {{24}}'],1));
 mo(55,'The 4 Times Table',
  CN(['input-numbers','dog'],'The 4 times table goes up in fours: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40. Every answer is an even number, because 4 is even.','The 4s pattern'),
  F('B. Mixed up 4s.',['7 × 4 = {{28}}','3 × 4 = {{12}}','9 × 4 = {{36}}','5 × 4 = {{20}}','8 × 4 = {{32}}','6 × 4 = {{24}}','2 × 4 = {{8}}','10 × 4 = {{40}}','4 × 4 = {{16}}'],3),
  F('C. Find the missing number.',['{{5}} × 4 = 20','{{8}} × 4 = 32','{{3}} × 4 = 12','{{9}} × 4 = 36','{{7}} × 4 = 28','{{6}} × 4 = 24'],3),
  CH('D. Is it in the 4 times table? Circle.',[['18',1],['24',0],['30',1],['36',0]],YN));
 mo(56,'Picture Groups',
  CN(['basket','red-apple'],'An array shows things in equal rows. 3 rows of 4 apples is 4 + 4 + 4 = 12, so 3 × 4 = 12. Turn it round and it is 4 rows of 3, still 12.','Arrays'),
  F('B. Rows of things.',['3 rows of 3 chairs: {{9}} chairs','4 rows of 4 tiles: {{16}} tiles','5 rows of 3 trees: {{15}} trees','6 rows of 4 seats: {{24}} seats'],2),
  WP('C. Think it through.',['A kite has 4 sides. 7 kites have {{28}} sides.','A clover has 3 leaves. 10 clovers have {{30}} leaves.']));
 mo(57,'Turn It Around',
  CN(['repeat-button','basket'],'We can multiply in any order. 3 rows of 5 and 5 rows of 3 both make 15.','Any order'),
  F('B. Write the turn-around fact.',['4 × 8 = 32, so 8 × 4 = {{32}}','3 × 6 = 18, so 6 × 3 = {{18}}','4 × 10 = 40, so 10 × 4 = {{40}}','3 × 2 = 6, so 2 × 3 = {{6}}'],2),
  F('C. Fill in both facts.',['4 × 9 = {{36}} and 9 × 4 = {{36}}','3 × 7 = {{21}} and 7 × 3 = {{21}}','4 × 5 = {{20}} and 5 × 4 = {{20}}'],1),
  CH('D. True or false? Circle.',[['6 × 4 is the same as 4 × 6.',0],['3 × 8 is the same as 8 + 3.',1]],TF));
 mo(58,'Shopping in 3s and 4s',
  CN(['party-popper','balloon'],'At the school fair a ride costs 3 tokens and a game costs 4 tokens. 5 rides cost 5 × 3 = 15 tokens. 5 games cost 5 × 4 = 20 tokens.','The school fair'),
  F('B. How many tokens?',['4 rides: {{12}} tokens','6 games: {{24}} tokens','9 rides: {{27}} tokens','7 games: {{28}} tokens','2 rides and 1 game: {{10}} tokens','1 ride and 2 games: {{11}} tokens'],2),
  WP('C. Think it through.',['Sana has 20 tokens. She plays 4 games. She has {{4}} tokens left.','Bilal has 30 tokens. He can go on {{10}} rides.']));
 mo(59,'Right or Wrong?',
  F('B. Spot the mistake. Write the right answer.',['3 × 7 = 24. It should be {{21}}.','3 × 6 = 16. It should be {{18}}.','3 × 10 = 13. It should be {{30}}.','4 × 6 = 20. It should be {{24}}.'],2),
  CH('C. Circle >, < or =.',[['3 × 4 ___ 2 × 6',['>','<','='],2],['4 × 5 ___ 3 × 5',['>','<','='],0],['3 × 9 ___ 4 × 7',['>','<','='],1],['4 × 3 ___ 3 × 4',['>','<','='],2]]),
  WP('D. Who is right?',['Ali says 4 × 8 = 32. Sara says 4 × 8 = 36. {{Ali}} is right.','Zain says 3 × 8 = 24, so 8 × 3 = 24 too. Is he right? {{yes}}']));
 mo(60,'Make Your Own',
  CN(['memo','pencil'],'A times story has equal groups and a question: 4 boxes with 3 cakes in each. How many cakes? 4 × 3 = 12.','Writing a times story'),
  F('B. Finish each story.',['There are 6 vases with 4 flowers in each. There are {{24}} flowers.','There are 9 packets with 3 pens in each. There are {{27}} pens.'],1),
  F('C. Make it true. Write 3 or 4.',['{{4}} × 6 = 24','8 × {{3}} = 24','{{3}} × 9 = 27','10 × {{4}} = 40'],2),
  WR('D. Write a story for 7 × 3.',['____________________________________________','____________________________________________']));
 const T34=[1,2,3,4,5,6,7,8,9,10].map(i=>[`${i} × 3 = ${i*3}`,`${i} × 4 = ${i*4}`]);
 addPages(S,'Multiplying by 3 and 4',[
  pg('Multiplying Warm-up ★','Start here if the 3 and 4 times tables are new. Use counters if you like.','Count equal groups of 3 and 4.',
   CN(['basket','red-apple'],'Equal groups have the same number in each group. 3 groups of 2 is 2 + 2 + 2 = 6. 2 groups of 4 is 4 + 4 = 8.','Equal groups'),
   FP('A. How many in all?',[['cookie','2 plates of 3 biscuits: {{6}}'],['egg','3 nests of 3 eggs: {{9}}'],['dog','2 dogs, 4 legs each: {{8}} legs'],['automobile','3 cars, 4 wheels each: {{12}} wheels']],2),
   F('B. Count in 3s and 4s.',['3, 6, {{9}}, {{12}}, 15','4, 8, {{12}}, {{16}}, 20'],1),
   F('C. Add the equal groups.',['3 + 3 = {{6}}','4 + 4 = {{8}}','3 + 3 + 3 = {{9}}','4 + 4 + 4 = {{12}}'],2),
   DR('D. Draw 2 groups of 4 stars. How many stars? ____',80)),
  pg('Multiplying Challenge ★★★','Think carefully. Show your thinking.','Reason about the 3 and 4 times tables: missing numbers, mistakes and puzzles.',
   CH('A. True or false? Circle.',[['3 × 8 = 4 × 6',0],['Every answer in the 4 times table is even.',0],['Every answer in the 3 times table is odd.',1],['4 × 7 is double 2 × 7.',0]],TF),
   F('B. Find the missing number.',['3 × {{6}} = 18','{{9}} × 4 = 36','4 × {{8}} = 32','3 × 4 = 2 × {{6}}','4 × 5 = 2 × {{10}}','3 × 6 = 9 × {{2}}'],3),
   F('C. Spot the mistake. Write it right.',['Bilal says 4 × 9 = 32. It is {{36}}.','Hira says 3 × 7 = 27. It is {{21}}.'],1),
   WP('D. Puzzles.',['I am in the 3 times table and the 4 times table. I am less than 20. I am {{12}}.','A stool has 3 legs and a chair has 4 legs. 2 stools and 3 chairs have {{18}} legs.','Zain has 5 packs of 4 cards. He gives away 6 cards. He has {{14}} cards left.'])),
  pg('Topic Test: Multiplying by 3 and 4 (1)','Answer every question. Ask a grown-up to mark it out of 36.','Check the 3 and 4 times tables and counting in 3s and 4s.',
   SC(36,18,29),
   F('1. The 3 times table. (6 marks)',['2 × 3 = {{6}}','5 × 3 = {{15}}','7 × 3 = {{21}}','9 × 3 = {{27}}','4 × 3 = {{12}}','8 × 3 = {{24}}'],3),
   F('2. The 4 times table. (6 marks)',['3 × 4 = {{12}}','6 × 4 = {{24}}','10 × 4 = {{40}}','8 × 4 = {{32}}','5 × 4 = {{20}}','9 × 4 = {{36}}'],3),
   F('3. Count on. (4 marks)',['12, 15, 18, {{21}}, {{24}}','16, 20, 24, {{28}}, {{32}}'],1),
   FP('4. Picture groups. (4 marks)',[['dog','6 dogs have {{24}} legs.'],['cookie','4 plates of 3 biscuits: {{12}}'],['automobile','7 cars have {{28}} wheels.'],['egg','5 nests of 3 eggs: {{15}}']],2)),
  pg('Topic Test: Multiplying by 3 and 4 (2)','Answer every question. Add up your marks from both pages.','Check turn-around facts and word problems.',
   F('5. Turn it around. (4 marks)',['3 × 9 = 27, so 9 × 3 = {{27}}','4 × 6 = 24, so 6 × 4 = {{24}}','8 × 3 = 24, so 3 × 8 = {{24}}','7 × 4 = 28, so 4 × 7 = {{28}}'],2),
   CH('6. Right or wrong? Circle. (4 marks)',[['3 × 6 = 18',RW,0],['4 × 4 = 12',RW,1],['3 × 9 = 27',RW,0],['4 × 9 = 32',RW,1]]),
   WP('7. Word problems. (8 marks: 2 each)',['A tricycle has 3 wheels. 6 tricycles have {{18}} wheels.','Ammi buys 4 packets with 4 juice boxes in each. She has {{16}} juice boxes.','A ride costs 3 tokens. Ali has 4 rides. He uses {{12}} tokens.','A table has 4 legs. 9 tables have {{36}} legs.']),
   HOW),
  pg('Word Mat: Multiplying by 3 and 4','Keep this mat on the table while you work. Read the words together.','Know the 3 and 4 times tables and the words for multiplying.',
   CN(['basket','red-apple'],'Multiplying is adding equal groups. 4 groups of 3 is 3 + 3 + 3 + 3 = 12, written 4 × 3 = 12. We can multiply in any order: 3 × 4 = 12 too.','Multiplying'),
   TB(T34,['3 times table','4 times table']),
   NO('<b>Tips</b><br>1. To multiply by 4, double and double again: 6 × 4 → 12 → 24.<br>2. Swap the numbers if it helps: 3 × 8 = 8 × 3.<br>3. All the 4s answers are even.'),
   NO('<b>Maths words</b>: <b>multiply</b> · <b>×</b> · <b>times</b> · <b>groups of</b> · <b>equal groups</b> · <b>rows</b> · <b>array</b> · <b>double</b> · <b>product</b> · <b>altogether</b>'),
   BK(['multiply','times','groups of','equal','array','double','row','altogether']))]);

 /* ---- Topic 14: Fractions of shapes and amounts ---- */
 mo(61,'Equal Parts',
  FR('B. What fraction is shaded?',[[2,1,'rect'],[4,1,'circle'],[3,1,'rect'],[4,2,'rect']]),
  CH('C. Are the parts equal? Circle.',[['A square cut corner to corner into 2 triangles',0],['A roti torn into 3 pieces of different sizes',1]],YN));
 mo(62,'Name the Fraction',
  F('B. Write the fraction.',['1 out of 4 equal parts = {{1/4}}','3 out of 4 equal parts = {{3/4}}','1 out of 3 equal parts = {{1/3}}','2 out of 3 equal parts = {{2/3}}'],2));
 mo(63,'Halves, Thirds, Quarters',
  CN(['pizza','pie'],'The bottom number tells how many equal parts the whole is cut into. The top number tells how many of those parts we mean. In 3/4 the whole has 4 equal parts and we take 3 of them.','Reading a fraction'),
  FR('B. Name the shaded part.',[[3,1,'circle'],[4,3,'circle'],[3,2,'circle'],[2,1,'rect']]),
  CH('C. Circle the right word.',[['A pizza cut into 4 equal parts. Each part is a',['half','quarter'],1],['A roti cut into 3 equal parts. Each part is a',['third','quarter'],0]]));
 mo(64,'Half of an Amount',
  FP('B. Share into 2 equal groups.',[['red-apple','Half of 12 apples = {{6}}'],['egg','Half of 18 eggs = {{9}}'],['cookie','Half of 24 biscuits = {{12}}'],['balloon','Half of 40 balloons = {{20}}']],2),
  F('C. Half and double.',['Half of 50 = {{25}}','Half of 100 = {{50}}','Double 9 = {{18}}, so half of 18 = {{9}}','Double 15 = {{30}}, so half of 30 = {{15}}'],2),
  WP('D. Think it through.',['There are 26 children in a class. Half are girls. There are {{13}} girls.','Abbu bought 24 bananas. Half were eaten. {{12}} are left.']));
 mo(65,'Quarters and Thirds of Amounts',
  CN(['cookie','child'],'To find a quarter of 12, share 12 into 4 equal groups: 3 in each, so 1/4 of 12 = 3. To find a third of 12, share it into 3 equal groups: 4 in each, so 1/3 of 12 = 4. A quarter is also half of a half.','Thirds and quarters of amounts'),
  F('B. Find a quarter.',['1/4 of 4 = {{1}}','1/4 of 16 = {{4}}','1/4 of 24 = {{6}}','1/4 of 40 = {{10}}','1/4 of 28 = {{7}}','1/4 of 36 = {{9}}'],3),
  F('C. Find a third.',['1/3 of 6 = {{2}}','1/3 of 18 = {{6}}','1/3 of 21 = {{7}}','1/3 of 24 = {{8}}','1/3 of 27 = {{9}}','1/3 of 30 = {{10}}'],3),
  F('D. Half, then half again.',['1/4 of 20: half is {{10}}, half again is {{5}}','1/4 of 32: half is {{16}}, half again is {{8}}'],1));
 mo(66,'Picture Fractions',
  FP('B. More picture fractions.',[['grapes','1/3 of 15 grapes = {{5}}'],['cherries','1/4 of 12 cherries = {{3}}'],['candy','1/2 of 18 sweets = {{9}}'],['pizza','1/4 of 8 pizza slices = {{2}}']],2),
  CP('C. Is half eaten? Circle.',[['pizza','4 slices, 2 eaten',0],['cookie','6 biscuits, 2 eaten',1],['egg','10 eggs, 5 used',0],['banana','9 bananas, 3 eaten',1]],['half','not half']),
  DR('D. Draw 12 dots. Ring one quarter of them. How many are in the ring? ____',50));
 mo(67,'Is It Fair?',
  CN(['balance-scale','pizza'],'A fair share means every person gets the same amount. If 3 children share 12 sweets fairly, each gets 1/3 of 12, which is 4.','Fair shares'),
  F('B. Make it fair. How many each?',['2 children share 14 grapes: {{7}} each','3 children share 18 pencils: {{6}} each','4 children share 20 stickers: {{5}} each','4 children share 16 rotis: {{4}} each'],2),
  WP('C. Fix it.',['Ali has 7 marbles and Omar has 3. To make it fair, Ali gives Omar {{2}} marbles.','Hira has 9 beads and Zara has 5. To make it fair, Hira gives Zara {{2}} beads.']));
 mo(68,'Halves Are the Same',
  CN(['chocolate-bar','pizza'],'Fractions can have different names but be the same size. Cut a chocolate bar into 4 equal pieces and take 2: that is 2/4. Cut the same bar into 2 and take 1: that is 1/2. Both are half the bar.','Same size, different names')
  ,CH('B. True or false? Circle.',[['2/4 is the same as 1/2.',0],['1/4 is bigger than 1/2.',1],['3/3 is one whole.',0],['2/4 of 12 is 6.',0]],TF),
  F('C. Find both.',['1/2 of 20 = {{10}} and 2/4 of 20 = {{10}}','1/2 of 16 = {{8}} and 2/4 of 16 = {{8}}'],1));
 mo(69,'Fraction Stories',
  CN(['memo','pizza'],'To solve a fraction story, find the whole, then share it into the right number of equal parts. Read the question again: does it ask for the part used or the part left?','Solving fraction stories'),
  WP('B. More stories.',['A box has 16 crayons. A quarter are red. {{4}} are red.','There are 15 mangoes. A third are ripe. {{5}} are ripe and {{10}} are not ripe.','Sara had 20 balloons. Half flew away. She has {{10}} left.']));
 mo(70,'Make Your Own Fractions',
  F('B. Make it true.',['Half of {{10}} is 5','A quarter of {{12}} is 3','A third of {{9}} is 3','Half of {{30}} is 15'],2),
  CH('C. Which is more? Circle.',[['1/2 of 10 or 1/4 of 12',['1/2 of 10','1/4 of 12'],0],['1/3 of 9 or 1/2 of 4',['1/3 of 9','1/2 of 4'],0],['1/4 of 40 or 1/3 of 33',['1/4 of 40','1/3 of 33'],1]]),
  WR('D. Write a sharing story with a third.',['____________________________________________','____________________________________________']));
 addPages(S,'Fractions of shapes and amounts',[
  pg('Fractions Warm-up ★','Start here if fractions are new. Fold paper or share real things.','Know halves and quarters of shapes and find half of small amounts.',
   CN(['pizza','cookie'],'A half is one of 2 equal parts. A quarter is one of 4 equal parts. The parts must be the same size.','Halves and quarters'),
   FR('A. Name the shaded part.',[[2,1,'circle'],[4,1,'rect'],[2,1,'rect'],[4,1,'circle']]),
   FP('B. Find half.',[['red-apple','Half of 4 apples = {{2}}'],['egg','Half of 6 eggs = {{3}}'],['cookie','Half of 10 biscuits = {{5}}'],['candy','Half of 8 sweets = {{4}}']],2),
   CH('C. Are the parts equal? Circle.',[['A roti cut into 2 same-size pieces',0],['A cake cut into 1 big piece and 2 small pieces',1],['An orange cut into 4 same-size pieces',0]],YN)),
  pg('Fractions Challenge ★★★','Think carefully. Show your thinking.','Reason about fractions of amounts: compare, find the whole and solve two-step problems.',
   CH('A. True or false? Circle.',[['1/3 of 12 is more than 1/4 of 12.',0],['Half of 30 is 16.',1],['2/4 of a pizza is the same as 1/2 of it.',0],['A quarter of 20 is 4.',1]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 1/4 of 16 is 8. It is {{4}}.','Sara says 1/3 of 18 is 9. It is {{6}}.'],1),
   F('C. Find the whole.',['1/2 of {{18}} = 9','1/4 of {{20}} = 5','1/3 of {{24}} = 8','1/4 of {{36}} = 9'],2),
   WP('D. Puzzles.',['Hamza had 24 marbles. He gave a quarter to his sister. He has {{18}} left.','There are 30 children. A third walk to school and half come by bus. The rest come by car: {{5}} children.','Rida eats 1/4 of a cake and Omar eats 1/4. There are {{2}} quarters left, which is half the cake.'])),
  pg('Topic Test: Fractions (1)','Answer every question. Ask a grown-up to mark it out of 31.','Check naming fractions of shapes and finding fractions of amounts.',
   SC(31,16,25),
   FR('1. Name the shaded fraction. (4 marks)',[[4,3,'circle'],[3,2,'circle'],[4,1,'circle'],[3,1,'rect']]),
   F('2. Fraction words. (3 marks)',['1/2 is one {{half}}','1/3 is one {{third}}','1/4 is one {{quarter}}'],3),
   F('3. Find the fraction of the amount. (6 marks)',['1/2 of 16 = {{8}}','1/2 of 40 = {{20}}','1/4 of 12 = {{3}}','1/4 of 28 = {{7}}','1/3 of 15 = {{5}}','1/3 of 27 = {{9}}'],3),
   CH('4. Are the parts equal? Circle. (3 marks)',[['A pizza cut into 4 same-size slices',0],['A paratha torn into 2 pieces, one big and one small',1],['A square cut into 2 same-size rectangles',0]],YN)),
  pg('Topic Test: Fractions (2)','Answer every question. Add up your marks from both pages.','Check fair shares, equal fractions and fraction word problems.',
   CP('5. Fair share or not? Circle. (4 marks)',[['pizza','2 children, 8 slices: 4 each',0],['cookie','3 children, 9 biscuits: 2, 3 and 4',1],['candy','4 children, 12 sweets: 3 each',0],['red-apple','2 children, 10 apples: 6 and 4',1]],['fair share','not fair']),
   CH('6. True or false? Circle. (3 marks)',[['2/4 is the same as 1/2.',0],['4 quarters make a whole.',0],['1/4 is bigger than 1/3.',1]],TF),
   WP('7. Word problems. (8 marks: 2 each)',['There are 18 children. Half are boys. There are {{9}} boys.','A box has 20 crayons. A quarter are blue. {{5}} are blue.','Sana had Rs 30. She spent a third. She spent Rs {{10}}.','A cake has 4 equal pieces. 3 are eaten. {{1}} quarter is left.']),
   HOW),
  pg('Word Mat: Fractions','Keep this mat on the table while you work. Read the words together.','Know halves, thirds and quarters of shapes and amounts.',
   CN(['pizza','pie'],'A fraction is a part of a whole. The whole is cut into equal parts. The bottom number says how many equal parts; the top number says how many we take.','Fractions'),
   TB([['1/2','one half','1 of 2 equal parts'],['1/3','one third','1 of 3 equal parts'],['2/3','two thirds','2 of 3 equal parts'],['1/4','one quarter','1 of 4 equal parts'],['2/4','two quarters','the same as 1/2'],['3/4','three quarters','3 of 4 equal parts']],['Fraction','We say','It means']),
   NO('<b>Fractions of amounts</b><br>1/2 of 12: share into 2 groups → 6<br>1/3 of 12: share into 3 groups → 4<br>1/4 of 12: share into 4 groups → 3 (or half, then half again)'),
   NO('<b>Maths words</b>: <b>fraction</b> · <b>whole</b> · <b>equal parts</b> · <b>half</b> · <b>halves</b> · <b>third</b> · <b>quarter</b> · <b>share</b> · <b>fair</b> · <b>shaded</b>'),
   BK(['fraction','whole','equal','half','third','quarter','share','fair']))]);

 /* ---- Topic 15: Telling time to 5 minutes ---- */
 mo(71,'Counting in Fives',
  F('B. Count round the clock in fives.',['5, 10, 15, {{20}}, {{25}}, {{30}}','35, 40, {{45}}, {{50}}, {{55}}, {{60}}'],1),
  F('C. How many minutes past?',['Minute hand on 3: {{15}} minutes','Minute hand on 5: {{25}} minutes','Minute hand on 6: {{30}} minutes','Minute hand on 8: {{40}} minutes','Minute hand on 9: {{45}} minutes','Minute hand on 11: {{55}} minutes'],2),
  NO('There are 60 minutes in 1 hour. Half an hour is 30 minutes. A quarter of an hour is 15 minutes.'));
 mo(72,'Read the Clock',
  CL('B. More times to read.',[[4,15],[2,45],[8,30]]),
  NO('Tip: read the short hour hand first, then count the minutes in fives with the long hand.'));
 mo(73,'More Clocks',
  CL('B. Write the time.',[[7,55],[3,40],[9,5]]));
 mo(74,'Past and To',
  F('B. Write it in words.',['5:20 is twenty {{past}} five','9:45 is quarter {{to}} ten','2:05 is five past {{two}}','6:55 is five to {{seven}}','10:30 is half past {{ten}}','12:40 is twenty to {{one}}'],2),
  F('C. Write it in numbers.',['ten past eight = {{8:10}}','twenty-five to six = {{5:35}}','quarter past four = {{4:15}}','ten to eleven = {{10:50}}'],2),
  CH('D. Past or to? Circle.',[['7:25',['past','to'],0],['3:50',['past','to'],1],['11:10',['past','to'],0],['1:35',['past','to'],1]]));
 mo(75,'Match the Times',
  CL('B. Read the clocks.',[[12,15],[5,50],[10,35]]),
  MA('C. Match again. Write the letter in the box.',['2:25','8:40','11:55','4:20'],['twenty-five past two','twenty to nine','five to twelve','twenty past four']));
 mo(76,'My Day',
  F('B. Put the times in order, earliest first.',['7:15, 6:50, 7:05 → {{6:50}}, {{7:05}}, {{7:15}}','3:40, 3:05, 3:25 → {{3:05}}, {{3:25}}, {{3:40}}'],1),
  WR('C. Write the time you do each thing.',['I eat breakfast at ______.','I do my homework at ______.']));
 mo(77,'How Long?',
  F('B. How long?',['From 4:05 to 4:30 is {{25}} minutes.','From 6:20 to 6:55 is {{35}} minutes.','From 10:15 to 10:45 is {{30}} minutes.','From 1:40 to 2:00 is {{20}} minutes.'],2),
  WP('C. Think it through.',['A cake bakes from 3:10 to 3:50. It bakes for {{40}} minutes.','Break starts at 10:30 and lasts 20 minutes. It ends at {{10:50}}.']));
 mo(78,'Before and After',
  CN(['alarm-clock','right-arrow'],'To find a later time, count on in fives round the clock. To find an earlier time, count back. When you go past 12 on the clock, the hour changes: 10 minutes after 3:55 is 4:05.','Later and earlier'),
  F('B. 5 minutes later.',['3:10 → {{3:15}}','6:25 → {{6:30}}','8:45 → {{8:50}}','11:55 → {{12:00}}'],2),
  F('C. 10 minutes earlier.',['4:30 → {{4:20}}','7:15 → {{7:05}}','9:05 → {{8:55}}','2:00 → {{1:50}}'],2),
  F('D. Half an hour later.',['1:00 → {{1:30}}','5:20 → {{5:50}}','6:45 → {{7:15}}','10:40 → {{11:10}}'],2),
  WP('E. Think it through.',['Maryam\'s lesson ends at 11:20. It started 40 minutes earlier, at {{10:40}}.']));
 mo(79,'Time Stories',
  CN(['bus','stopwatch'],'Every time story has a start time, an end time and how long it took. If you know two of them, you can find the third by counting on or back in fives.','Start, end, how long'),
  WP('B. More stories.',['Ali starts homework at 5:15 and works for 35 minutes. He finishes at {{5:50}}.','The school play ends at 11:00. It lasted 45 minutes. It started at {{10:15}}.']));
 mo(80,'Draw the Hands',
  F('B. Where does the minute hand point?',['At 2:10 it points to {{2}}.','At 5:25 it points to {{5}}.','At 8:40 it points to {{8}}.','At 11:55 it points to {{11}}.'],2),
  CH('C. Where is the hour hand? Circle.',[['At 3:30 the hour hand is',['on 3','halfway between 3 and 4'],1],['At 7:00 the hour hand is',['on 7','on 12'],0],['At 9:50 the hour hand is',['near 9','near 10'],1]]));
 addPages(S,'Telling time to 5 minutes',[
  pg('Time Warm-up ★','Start here if telling the time is new. Use a real clock if you can.','Read o\'clock, half past and quarter times and count in fives.',
   CN(['mantelpiece-clock','alarm-clock'],'The short hand shows the hour. The long hand shows the minutes. When the long hand points to 12 it is o\'clock. When it points to 6 it is half past.','Two hands'),
   CL('A. Write the time.',[[3,0],[8,30],[2,15]]),
   F('B. Count in fives.',['5, 10, 15, {{20}}, {{25}}','30, 35, {{40}}, {{45}}, {{50}}'],1),
   CH('C. Circle the right answer.',[['The long hand shows the',['hours','minutes'],1],['There are ___ minutes in an hour.',['60','100'],0],['Half past 4 is',['4:30','4:50'],0]])),
  pg('Time Challenge ★★★','Think carefully. Show your thinking.','Reason about time: hour hand position, mistakes, ordering and two-step problems.',
   CH('A. True or false? Circle.',[['At 6:50 the hour hand is nearly at 7.',0],['Quarter to 3 is 3:45.',1],['45 minutes is three quarters of an hour.',0],['From 2:40 to 3:10 is 30 minutes.',0]],TF),
   F('B. Spot the mistake. Write it right.',['Ali says 8:50 is ten to eight. It is ten to {{nine}}.','Sara says 20 minutes after 4:50 is 4:70. It is {{5:10}}.'],1),
   F('C. Order the times, earliest first.',['quarter past 6, 6:05, twenty to 7 → {{6:05}}, {{6:15}}, {{6:40}}'],1),
   WP('D. Puzzles.',['A film starts at 4:35 and lasts 1 hour and 15 minutes. It ends at {{5:50}}.','Zara left home at 7:20 and got to school 25 minutes later, at {{7:45}}. School starts at 7:50, so she was {{5}} minutes early.','The minute hand points to 9. The hour hand is between 3 and 4. The time is {{3:45}}.'])),
  pg('Topic Test: Time (1)','Answer every question. Ask a grown-up to mark it out of 32.','Check reading clocks to 5 minutes and saying past and to.',
   SC(32,16,26),
   CL('1. Write the time. (6 marks)',[[4,5],[10,20],[7,35],[1,50],[6,15],[12,40]]),
   F('2. How many minutes past? (4 marks)',['Minute hand on 2: {{10}} minutes','Minute hand on 5: {{25}} minutes','Minute hand on 8: {{40}} minutes','Minute hand on 11: {{55}} minutes'],2),
   F('3. Write it in words. (4 marks)',['3:10 is ten {{past}} three','5:45 is quarter {{to}} six','9:35 is twenty-five to {{ten}}','12:20 is twenty past {{twelve}}'],2)),
  pg('Topic Test: Time (2)','Answer every question. Add up your marks from both pages.','Check times before and after, how long, and time word problems.',
   F('4. Later and earlier. (6 marks)',['5 minutes after 2:25 = {{2:30}}','10 minutes after 8:55 = {{9:05}}','30 minutes after 6:10 = {{6:40}}','5 minutes before 4:00 = {{3:55}}','15 minutes before 11:30 = {{11:15}}','20 minutes before 1:10 = {{12:50}}'],2),
   F('5. How long? (4 marks)',['3:00 to 3:25: {{25}} minutes','7:15 to 7:45: {{30}} minutes','9:40 to 10:00: {{20}} minutes','1:05 to 1:50: {{45}} minutes'],2),
   WP('6. Word problems. (8 marks: 2 each)',['Break starts at 10:15 and lasts 20 minutes. It ends at {{10:35}}.','Abbu walked from 6:30 to 7:05. He walked for {{35}} minutes.','The bus comes at 1:45. Huda waits from 1:30. She waits {{15}} minutes.','The cake goes in at 4:20 and bakes for 40 minutes. It is ready at {{5:00}}.']),
   HOW),
  pg('Word Mat: Time','Keep this mat on the table while you work. Read the words together.','Know where the minute hand points and how to say the time.',
   CN(['mantelpiece-clock','stopwatch'],'The short hand is the hour hand. The long hand is the minute hand. From one number to the next is 5 minutes. On the right side of the clock we say past; on the left side we say to.','Telling the time'),
   TB([['12',"o'clock",'6','half past'],['1','5 past','7','25 to'],['2','10 past','8','20 to'],['3','quarter past','9','quarter to'],['4','20 past','10','10 to'],['5','25 past','11','5 to']],['Minute hand on','We say','Minute hand on','We say']),
   NO('<b>Time facts</b>: 60 minutes = 1 hour · 30 minutes = half an hour · 15 minutes = a quarter of an hour · 24 hours = 1 day<br><b>Example</b>: 3:40 is forty minutes past three, or twenty to four.'),
   NO('<b>Time words</b>: <b>hour hand</b> · <b>minute hand</b> · <b>o\'clock</b> · <b>past</b> · <b>to</b> · <b>half past</b> · <b>quarter past</b> · <b>quarter to</b> · <b>minutes</b> · <b>earlier</b> · <b>later</b> · <b>how long</b>'),
   BK(['hour','minute','past','to','quarter','half','earlier','later']))]);
});

/* ---- D33: Grade 2 English topics 1 to 4 (Parts of speech; Prefixes and suffixes; Paragraph writing; Nouns, plurals and tenses).
   Same method as the Grade 1 English batches (D29 to D32), at Grade 2 English level (one level up, so Grade 3 work). ---- */
DEPTH.push(({addPages})=>{const S='g2-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const WC=['noun','verb','adjective'], RW=['right','wrong'];

 /* ---- Topic 1: Parts of speech ---- */
 mo(1,'Noun, Verb or Adjective?',
  CH('B. What is the word in bold? Circle.',[['The <b>brave</b> girl climbed the hill.',2],['The <b>river</b> flows to the sea.',0],['Birds <b>build</b> nests in spring.',1],['We ate <b>spicy</b> pakoras.',2]],WC),
  BK(['gallops','juicy','buzzes','huge']),
  FP('C. Fill in with a word from the box.',[['horse','The horse {{gallops}} across the field.'],['mango','I ate a {{juicy}} mango.'],['honeybee','A bee {{buzzes}} near the roses.'],['elephant','An elephant is a {{huge}} animal.']],2));
 mo(2,'Pronouns',
  TB([['I','me','my'],['you','you','your'],['he','him','his'],['she','her','her'],['it','it','its'],['we','us','our'],['they','them','their']],['before the verb','after the verb','to show who owns it']),
  CH('B. Circle the correct pronoun.',[['Ali and I are friends. ___ play together.',['We','Us'],0],['Please give the book to ___.',['she','her'],1],['Saad asked ___ to help him.',['me','I'],0]]),
  F('C. Fill in with his, her, our or their.',['Sana brushed {{her}} hair.','Bilal fed {{his}} cat.','We cleaned {{our}} classroom.','The boys packed {{their}} bags.'],2));
 mo(3,'Adverbs',
  SO('B. Sort the adverbs.',['how','when','where'],['slowly','yesterday','outside','loudly','soon','upstairs'],[0,1,2,0,1,2]),
  BK(['carefully','loudly','early','everywhere']),
  F('C. Fill in with an adverb from the box.',['The lion roared {{loudly}}.','Carry the eggs {{carefully}}.','We woke up {{early}} on Eid.','Leaves were falling {{everywhere}}.'],1));
 addPages(S,'Parts of speech',[
  pg('Parts of Speech Warm-up ★','Start here if word classes are new. Say each sentence aloud and point to the words.','Find nouns, verbs, adjectives, pronouns and adverbs with support.',
   CN(['cat','person-running','sun'],'<b>noun</b>: a naming word (cat, school) · <b>verb</b>: a doing word (run, eat) · <b>adjective</b>: a describing word (hot, tiny) · <b>pronoun</b>: takes the place of a noun (he, it) · <b>adverb</b>: tells how, when or where (slowly)','Five word classes'),
   FP('A. Look at the picture. Write the noun.',[['bicycle','a {{bicycle}}'],['umbrella-with-rain-drops','an {{umbrella}}'],['camel','a {{camel}}'],['locomotive','a {{train}}']],2),
   CH('B. Circle the verb.',[['The baby cries.',['baby','cries'],1],['Fish swim.',['Fish','swim'],1],['We sing songs.',['sing','songs'],0]]),
   CH('C. Circle the adjective.',[['a cold drink',['cold','drink'],0],['a tall tree',['tree','tall'],1]])),
  pg('Parts of Speech Challenge ★★★','Read each question on your own first. A grown-up can help.','Name word classes in sentences, fix pronoun mistakes and reason about tricky words.',
   CH('A. True or false? Circle.',[['"quickly" is an adverb.',0],['"Karachi" is a verb.',1],['"they" is a pronoun.',0],['"happy" is an adjective.',0],['Every adverb ends in -ly.',1]],TF),
   CH('B. The same word can be a noun or a verb. What is the word in bold? Circle.',[['I <b>play</b> cricket after school.',1],['We watched a <b>play</b> at school.',0],['Birds <b>fly</b> south in winter.',1],['A <b>fly</b> landed on my roti.',0]],['noun','verb']),
   F('C. Name the word class of each word: The happy baby laughed loudly.',['happy: {{adjective}}','baby: {{noun}}','laughed: {{verb}}','loudly: {{adverb}}'],2),
   F('D. Spot the mistake. Write the sentence correctly.',['Me and Ali went to the park. → {{Ali and I went to the park.}}','Her is my sister. → {{She is my sister.}}','The cat licked it paw. → {{The cat licked its paw.}}'],1)),
  pg('Topic Test: Parts of Speech (1)','A grown-up reads the instructions and marks the test out of 20.','Check sorting nouns, verbs and adjectives and using pronouns.',
   SC(20,10,16),
   SO('1. Sort the words. (6 marks)',['noun','verb','adjective'],['mountain','jump','green','doctor','draw','soft'],[0,1,2,0,1,2]),
   CH('2. Circle the correct pronoun. (4 marks)',[['Sara lost ___ shoe.',['her','she'],0],['Zain and I are cousins. ___ live in Multan.',['We','Us'],0],['Please wait for ___.',['we','us'],1],['The boys said ___ were tired.',['they','them'],0]]),
   DR('Draw a fierce lion. Write one adjective and one verb about it.',170)),
  pg('Topic Test: Parts of Speech (2)','Add up your marks from both pages.','Check finding and using adverbs and naming word classes.',
   CH('3. Circle the adverb. (4 marks)',[['The snail moved slowly.',['snail','slowly'],1],['We will go tomorrow.',['tomorrow','go'],0],['Ammi spoke softly.',['softly','Ammi'],0],['The children played outside.',['children','outside'],1]]),
   BK(['neatly','loudly','soon','happily']),
   F('4. Fill in with an adverb from the box. (4 marks)',['The puppy wagged its tail {{happily}}.','Write your name {{neatly}}.','The thunder crashed {{loudly}}.','The bus will come {{soon}}.'],1),
   WR('5. Write a sentence about rain. Use a noun, a verb and an adverb. (2 marks)',[L]),
   DR('Draw your sentence.',100),
   HOW),
  pg('Word Mat: Parts of Speech','Keep this mat on the table. Use it to check the words in your writing.','Know the five main word classes with examples.',
   CN(['woman-teacher','school','pencil'],'A <b>noun</b> names a person, place or thing: teacher, Lahore, pencil.<br>A <b>verb</b> is a doing or being word: run, write, is.','Nouns and verbs'),
   CN(['elephant','rainbow'],'An <b>adjective</b> describes a noun: huge, colourful, sour, brave, tiny.','Adjectives'),
   TB([['I','me','my'],['he','him','his'],['she','her','her'],['it','it','its'],['we','us','our'],['they','them','their']],['before the verb','after the verb','owns it']),
   CN(['turtle','alarm-clock','house'],'An <b>adverb</b> tells about a verb. how: slowly, carefully · when: today, soon · where: outside, here','Adverbs'),
   NO('<b>Colour code</b>: <span style="color:#1f5fbf">nouns blue</span> · <span style="color:#c0392b">verbs red</span> · <span style="color:#1F7A4C">adjectives green</span><br>The <span style="color:#1F7A4C">tiny</span> <span style="color:#1f5fbf">ant</span> <span style="color:#c0392b">carried</span> a crumb slowly.'))]);

 /* ---- Topic 2: Prefixes and suffixes ---- */
 mo(4,'Prefixes un- and re-',
  CN(['locked','unlocked'],'A <b>prefix</b> goes at the start of a word and changes its meaning.<br><b>un-</b> means not, or the opposite: lock, unlock · kind, unkind<br><b>re-</b> means again: fill, refill · write, rewrite','Prefixes'),
  CH('B. Circle the correct word.',[['My shoelace came ___.',['untied','retied'],0],['I spelt it wrong, so I will ___ it.',['unwrite','rewrite'],1],['Please ___ your water bottle.',['unfill','refill'],1],['Hamza was ___ when he lost the race.',['unhappy','rehappy'],0],['On Eid we ___ our gifts.',['unwrap','rewrap'],0]]),
  F('C. Write the meaning.',['unsafe means {{not safe}}','reread means {{read again}}','unfair means {{not fair}}','reuse means {{use again}}','untidy means {{not tidy}}','retell means {{tell again}}'],2));
 mo(5,'Suffixes -ful, -less, -er',
  CN(['farmer','paintbrush'],'A <b>suffix</b> goes at the end of a word.<br><b>-ful</b> means full of: careful · <b>-less</b> means without: careless<br><b>-er</b> can mean a person who does it: farm, farmer · paint, painter','Suffixes'),
  FP('B. Add -er to name the person.',[['farmer','A person who farms is a {{farmer}}.'],['paintbrush','A person who paints is a {{painter}}.'],['microphone','A person who sings is a {{singer}}.'],['soccer-ball','A person who plays is a {{player}}.']],2),
  SO('C. Sort the words.',['-ful (full of)','-less (without)'],['joyful','homeless','thankful','useless','colourful','sleepless'],[0,1,0,1,0,1]));
 mo(6,'Word Meanings',
  CH('B. True or false? Circle.',[['"unkind" means very kind.',1],['"rebuild" means build again.',0],['"fearless" means full of fear.',1],['A "singer" is a person who sings.',0]],TF),
  F('C. Find the base word.',['unhappy → {{happy}}','careless → {{care}}','repaint → {{paint}}','teacher → {{teach}}','thankful → {{thank}}','unlock → {{lock}}'],3),
  F('D. Build a word family.',['help: {{helpful}}, {{helpless}}, {{helper}}','play: {{replay}}, {{player}}, {{playful}}'],1),
  WR('E. Use the word "unhelpful" in a sentence.',[L]));
 addPages(S,'Prefixes and suffixes',[
  pg('Prefixes and Suffixes Warm-up ★','Start here if prefixes and suffixes are new. Cover the prefix with a finger and read the base word.','Add un-, re-, -ful and -less to simple words.',
   CN(['red-circle','blue-circle'],'<b>prefix</b> + base word: <b>un</b>kind · <b>re</b>play<br>base word + <b>suffix</b>: hope<b>ful</b> · hope<b>less</b>','Word parts'),
   F('A. Add un- and write the new word.',['un + well = {{unwell}}','un + pack = {{unpack}}','un + fair = {{unfair}}','un + do = {{undo}}'],2),
   F('B. Add re- and write the new word.',['re + fill = {{refill}}','re + start = {{restart}}','re + use = {{reuse}}','re + read = {{reread}}'],2),
   F('C. Add -ful or -less.',['full of joy: joy{{ful}}','without a home: home{{less}}','full of care: care{{ful}}','without fear: fear{{less}}'],2),
   CH('D. Circle the prefix or suffix.',[['unkind',['un','kind'],0],['helpful',['help','ful'],1],['redo',['re','do'],0]])),
  pg('Prefixes and Suffixes Challenge ★★★','Read each question on your own first. A grown-up can help.','Spot spelling mistakes and use prefixes and suffixes together.',
   F('A. Spot the spelling mistake. Write the word correctly.',['carefull → {{careful}}','hopefull → {{hopeful}}','unnhappy → {{unhappy}}','thankfull → {{thankful}}'],2),
   CH('B. Which word has a prefix and a suffix? Circle.',[['',['unhelpful','helper','unlock'],0],['',['thankful','unthankful','retell'],1]]),
   F('C. Make a word that means:',['not helpful: {{unhelpful}}','paint the wall again: {{repaint}}','tell the story again: {{retell}}','without any colour: {{colourless}}'],1),
   CH('D. True or false? Circle.',[['A "reader" is a person who reads.',0],['"unlucky" means very lucky.',1],['"-ful" is spelt with one l.',0]],TF),
   WR('E. Write a sentence with a word that has the prefix un- and a word that has the suffix -ful.',[L])),
  pg('Topic Test: Prefixes and Suffixes (1)','A grown-up reads the instructions and marks the test out of 20.','Check adding un-, re-, -ful, -less and -er.',
   SC(20,10,16),
   F('1. Add the prefix or suffix. (6 marks)',['un + kind = {{unkind}}','re + paint = {{repaint}}','hope + ful = {{hopeful}}','fear + less = {{fearless}}','teach + er = {{teacher}}','un + lock = {{unlock}}'],2),
   SO('2. Sort the words. (4 marks)',['prefix','suffix'],['undo','thankful','rewrite','painter'],[0,1,0,1]),
   DR('Draw a helpful farmer. Write two words with suffixes about the picture.',170)),
  pg('Topic Test: Prefixes and Suffixes (2)','Add up your marks from both pages.','Check word meanings and using new words in sentences.',
   MA('3. Match the word to its meaning. (4 marks)',['unwell','refill','useless','baker'],['not well','fill again','of no use','a person who bakes']),
   CH('4. Circle the word that fits. (4 marks)',[['The glass is empty. Please ___ it.',['refill','unfill'],0],['Lifting the heavy box was ___.',['painless','painful'],1],['The brave soldier was ___.',['fearless','fearful'],0],['The lid is stuck. Can you ___ it?',['unscrew','rescrew'],0]]),
   WR('5. Write a sentence with the word "careless". (2 marks)',[L]),
   DR('Draw your sentence.',120),
   HOW),
  pg('Word Mat: Prefixes and Suffixes','Keep this mat on the table. Find the base word first, then the prefix or suffix.','Know the meanings of un-, re-, -ful, -less and -er.',
   TB([['un-','not, the opposite','unkind, unlock, untidy, unsafe'],['re-','again','rewrite, refill, replay, rebuild'],['-ful','full of','careful, hopeful, joyful, helpful'],['-less','without','careless, homeless, useless, fearless'],['-er','a person who','teacher, farmer, singer, painter']],['word part','meaning','examples']),
   CN(['locked','unlocked'],'A prefix goes at the <b>start</b>: <b>un</b>lock. A suffix goes at the <b>end</b>: lock<b>er</b>. The base word stays the same.','Where do they go?'),
   NO('<b>Spelling tips</b><br>-ful has only one l: careful, not carefull.<br>Some words drop the e before -er: write, writer · bake, baker.<br>Some double the last letter: run, runner · swim, swimmer.'),
   NO('<b>Word family</b>: help · help<b>ful</b> · help<b>less</b> · help<b>er</b> · <b>un</b>help<b>ful</b>'),
   BK(['prefix','suffix','base word','meaning','opposite','again']),
   WR('Write your own word family for the word kind.',[L]))]);

 /* ---- Topic 3: Paragraph writing ---- */
 mo(7,'Topic Sentences',
  CH('B. Which sentence does not belong? Circle it.',[['A paragraph about the beach',['The sand was warm.','Waves crashed on the shore.','My maths book is blue.'],2],['A paragraph about cats',['Cats have soft fur.','Trains run on tracks.','Cats like to sleep in the sun.'],1]]),
  WR('C. Write a topic sentence for each paragraph.',['My best friend: '+L.slice(0,30),'A rainy day: '+L.slice(0,32),'My favourite food: '+L.slice(0,28)]));
 mo(8,'Key Word Outline',
  NO('<b>Key words</b> are the important words: nouns, verbs and numbers.'),
  PA('The Indus River\nThe Indus is the longest river in Pakistan. It begins high in the mountains of Tibet. It flows south through Pakistan to the plains of Punjab and Sindh. Farmers use its water to grow wheat, rice and cotton. At last it flows into the Arabian Sea.'),
  F('B. Write 3 key words for each sentence about the Indus.',['{{longest, river, Pakistan}}','{{begins, mountains, Tibet}}','{{flows, Punjab, Sindh}}','{{farmers, wheat, cotton}}','{{flows, Arabian Sea}}'],1));
 mo(9,'Write a Paragraph',
  NO('<b>Checklist</b>: ☐ a topic sentence ☐ three supporting sentences ☐ an ending sentence ☐ capital letters and full stops ☐ joining words'),
  WR('B. Plan a paragraph about your school. Write key words only.',['Topic sentence: '+L.slice(0,30),'Detail 1: '+L.slice(0,36),'Detail 2: '+L.slice(0,36),'Detail 3: '+L.slice(0,36),'Ending: '+L.slice(0,38)]),
  WR('C. Now write your paragraph about your school.',[L,L,L]));
 addPages(S,'Paragraph writing',[
  pg('Paragraph Writing Warm-up ★','Start here if paragraphs are new. Read each sentence aloud with a grown-up.','Find the topic sentence and put sentences in order.',
   CN(['memo','check-mark-button'],'A paragraph is about <b>one</b> main idea. The first sentence tells us what the paragraph is about.','One main idea'),
   PA('My Cat\nMy cat Tiger is my best pet. She has soft orange fur. She drinks milk every morning. She sleeps on my bed at night. I love my cat.'),
   CH('A. Read the paragraph. Circle the right answer.',[['What is the main idea?',['my cat','my school'],0],['Which is the topic sentence?',['My cat Tiger is my best pet.','She drinks milk every morning.'],0],['Which is the ending sentence?',['She has soft orange fur.','I love my cat.'],1]]),
   F('B. Number the sentences 1 to 3 to make a paragraph.',['{{2}} We eat sandwiches on the grass.','{{1}} Our class went on a picnic.','{{3}} It was a happy day.'],1),
   WR('C. Write one more sentence for the paragraph about Tiger.',[L])),
  pg('Paragraph Writing Challenge ★★★','Read each question on your own first. A grown-up can help.','Order, check and finish paragraphs.',
   PA('Our Garden\nOur garden is full of life. Bees buzz around the sunflowers. A sparrow has built a nest in the guava tree. My brother plays cricket on Sundays. In the evening, tiny frogs croak near the tap. Our garden is never quiet.'),
   F('A. Answer the questions.',['The topic sentence is: {{Our garden is full of life.}}','The sentence that does not belong is: {{My brother plays cricket on Sundays.}}','The ending sentence is: {{Our garden is never quiet.}}'],1),
   F('B. Put the sentences in order. Write the numbers.',['Then we packed the car. Finally we drove to Nani\'s house. First we woke up early. Order: {{3}}, {{1}}, {{2}}'],1),
   CH('C. True or false? Circle.',[['A paragraph can have many main ideas.',1],['The topic sentence often comes first.',0],['Copying sentences is the same as writing them.',1]],TF),
   WR('D. Write an ending sentence for this paragraph: "Winter in Lahore is cold and foggy. We wear warm jumpers. We eat hot soup and peanuts."',[L,L])),
  pg('Topic Test: Paragraph Writing (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding the main idea, topic sentence and ending sentence.',
   SC(20,10,16),
   PA('The Camel\nThe camel is the ship of the desert. It can go for many days without drinking water. Its wide feet help it walk on soft sand. Long eyelashes keep the sand out of its eyes. The camel is perfect for desert life.'),
   CH('1. Circle the right answer. (6 marks)',[['The main idea is about',['camels','ships'],0],['The topic sentence is',['The camel is the ship of the desert.','Its wide feet help it walk on soft sand.'],0],['How do its feet help?',['They help it swim.','They help it walk on sand.'],1],['What keeps sand out of its eyes?',['long eyelashes','its hump'],0],['The ending sentence is',['The camel is perfect for desert life.','It can go for many days without water.'],0],['How many supporting sentences are there?',['three','five'],0]]),
   F('2. Write 2 key words for each sentence. (4 marks)',['Sentence 2: {{days, water}}','Sentence 3: {{wide feet, sand}}','Sentence 4: {{eyelashes, eyes}}','Sentence 5: {{perfect, desert}}'],2)),
  pg('Topic Test: Paragraph Writing (2)','Add up your marks from both pages.','Check spotting the odd sentence and writing a paragraph.',
   CH('3. Which sentence does not belong? Circle. (4 marks)',[['Mangoes',['Mangoes are sweet.','They grow in summer.','My shoes are black.'],2],['The moon',['The moon shines at night.','Cows give milk.','It changes shape.'],1],['My school',['My school has a library.','We have a big playground.','Sharks live in the sea.'],2],['Rain',['Rain makes plants grow.','I have a pencil box.','Puddles form on the road.'],1]]),
   WR('4. Write a paragraph about your favourite season: a topic sentence, three details, an ending. (6 marks)',[L,L,L]),
   HOW),
  pg('Word Mat: Paragraph Writing','Keep this mat on the table. Check your paragraph with it.','Know the parts of a paragraph and how to plan one.',
   CN(['memo','pencil'],'<b>Topic sentence</b>: tells the main idea.<br><b>Supporting sentences</b>: give details, facts or examples.<br><b>Ending sentence</b>: sums up or gives a feeling.','Parts of a paragraph'),
   NO('<b>Example</b><br><b>Mangoes are the king of fruits.</b> They are sweet and juicy. Pakistan grows many kinds, like Chaunsa and Sindhri. We eat them all summer. <b>I love mango season!</b>'),
   CN(['key','writing-hand'],'1. Read the paragraph. 2. Write 2 or 3 key words for each sentence. 3. Cover the paragraph. 4. Write it again in your own words from the key words.','Key word outline'),
   BK(['First','Next','Also','Because','Then','Finally','In the end']),
   NO('<b>Checklist</b>: one main idea · topic sentence · three supporting sentences · ending sentence · capital letters · full stops · joining words'),
   WR('Write a topic sentence about your home.',[L]))]);

 /* ---- Topic 4: Nouns, plurals and tenses ---- */
 mo(10,'Common or Proper?',
  F('B. Write each proper noun with capital letters.',['lahore → {{Lahore}}','friday → {{Friday}}','ravi river → {{Ravi River}}','mr khan → {{Mr Khan}}','march → {{March}}','pakistan → {{Pakistan}}'],3),
  CH('C. Circle the proper noun.',[['',['country','Pakistan'],1],['',['Monday','day'],0],['',['mountain','K2'],1],['',['Eid','festival'],0]]),
  F('D. Write a proper noun for each common noun.',['a city: {{Karachi}}','a day: {{Sunday}}','a month: {{January}}','a river: {{Chenab}}'],2));
 mo(11,'Tricky Plurals',
  SO('B. Sort the plurals.',['add -s','add -es','y → ies'],['dogs','buses','cities','books','watches','ladies'],[0,1,2,0,1,2]),
  FP('C. Write the plural.',[['ewe','one sheep, ten {{sheep}}'],['fish','one fish, five {{fish}}'],['woman','one woman, two {{women}}'],['person','one person, many {{people}}']],2),
  CH('D. Right or wrong? Circle.',[['two mouses',1],['three wolves',0]],RW));
 mo(12,'Past, Present, Future',
  TB([['play','played','will play'],['go','went','will go'],['eat','ate','will eat'],['write','wrote','will write']],['present','past','future']),
  F('B. Write the verb in the past tense.',['Yesterday I {{walked}} to school. (walk)','Last night we {{ate}} biryani. (eat)','Ammi {{made}} parathas. (make)','The bell {{rang}} at eight. (ring)','We {{saw}} a rainbow. (see)','Sara {{went}} to the market. (go)'],1));
 addPages(S,'Nouns, plurals and tenses',[
  pg('Nouns and Tenses Warm-up ★','Start here if this topic is new. Say each word aloud and listen for the ending.','Use capitals for names, add -s or -es, and tell past from present.',
   CN(['cityscape','calendar'],'A <b>proper noun</b> is a special name and starts with a capital: Karachi, Monday, Ali.<br>A <b>plural</b> means more than one: one cat, two cats.','Nouns'),
   CH('A. Circle the proper noun.',[['',['city','Quetta'],1],['',['Sunday','day'],0],['',['Hina','girl'],0]]),
   FP('B. Write the plural. Add -s or -es.',[['cat','one cat, two {{cats}}'],['bus','one bus, two {{buses}}'],['red-apple','one apple, three {{apples}}'],['package','one box, four {{boxes}}']],2),
   CH('C. Is it the past or the present? Circle.',[['I jumped.',0],['I jump.',1],['She cooked rice.',0],['She cooks rice.',1]],['past','present'])),
  pg('Nouns and Tenses Challenge ★★★','Read each question on your own first. A grown-up can help.','Fix mistakes with capitals, plurals and tenses.',
   F('A. Find the mistakes. Write the sentence correctly.',['we visited lahore in june. → {{We visited Lahore in June.}}','The childs played with the mouses. → {{The children played with the mice.}}','Yesterday I go to the shop. → {{Yesterday I went to the shop.}}'],1),
   CH('B. True or false? Circle.',[['The plural of "half" is "halves".',0],['"sheep" stays the same in the plural.',0],['"will eat" is the past tense.',1]],TF),
   F('C. Change the sentence. Write it in all three tenses.',['Past: Bilal {{flew}} his kite.','Present: Bilal {{flies}} his kite.','Future: Bilal {{will fly}} his kite.'],1),
   CH('D. Odd one out. Circle the word that does not belong.',[['',['Karachi','Monday','river'],2],['',['mice','geese','cats'],2],['',['ran','ate','swim'],2]]),
   WR('E. Write what you did yesterday and what you will do tomorrow.',[L])),
  pg('Topic Test: Nouns and Tenses (1)','A grown-up reads the instructions and marks the test out of 20.','Check common and proper nouns and plurals.',
   SC(20,10,16),
   SO('1. Sort the nouns. (6 marks)',['common noun','proper noun'],['city','Islamabad','month','August','boy','Ahmed'],[0,1,0,1,0,1]),
   F('2. Write the plural. (4 marks)',['one child, many {{children}}','one leaf, many {{leaves}}','one baby, two {{babies}}','one dish, three {{dishes}}'],2),
   DR('Draw some sheep in a field. Write a sentence with a plural in it.',170)),
  pg('Topic Test: Nouns and Tenses (2)','Add up your marks from both pages.','Check past, present and future tense.',
   CH('3. Past, present or future? Circle. (4 marks)',[['We ate mangoes yesterday.',0],['The baby is sleeping.',1],['I will visit Murree next year.',2],['Dada watered the plants.',0]],['past','present','future']),
   F('4. Write the past tense. (4 marks)',['run → {{ran}}','see → {{saw}}','write → {{wrote}}','sing → {{sang}}'],2),
   WR('5. Write a sentence about tomorrow. Use will. (2 marks)',[L]),
   DR('Draw what you will do tomorrow.',150),
   HOW),
  pg('Word Mat: Nouns, Plurals and Tenses','Keep this mat on the table. Check capitals, plurals and verbs in your writing.','Know common and proper nouns, plural rules and the three tenses.',
   CN(['cityscape','girl'],'<b>Common nouns</b>: city, girl, river, month · <b>Proper nouns</b> (capital letter): Karachi, Sana, Indus, May','Common and proper'),
   TB([['add -s','cat → cats','book → books'],['add -es','box → boxes','dish → dishes'],['y → ies','baby → babies','city → cities'],['f → ves','leaf → leaves','wolf → wolves'],['change inside','mouse → mice','foot → feet'],['no change','sheep → sheep','fish → fish']],['rule','example','example']),
   TB([['I walked.','I walk. / I am walking.','I will walk.'],['We went.','We go. / We are going.','We will go.']],['past (yesterday)','present (now)','future (tomorrow)']),
   NO('<b>Tricky past tense</b>: go, went · eat, ate · see, saw · run, ran · make, made · write, wrote · sing, sang · fly, flew'),
   BK(['yesterday','last week','now','today','tomorrow','next year']))]);
});

/* ---- D34: Grade 2 English topics 5 to 8 (Spelling patterns; Classic poems; Main idea and inference; Diary, invitation and instructions).
   Same method as D33. The two classic poems are public domain; the short poems and passages in the new pages are written for the site. ---- */
DEPTH.push(({addPages})=>{const S='g2-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const ED=['t','d','id'];

 /* ---- Topic 5: Spelling patterns ---- */
 mo(13,'Magic E',
  CN(['kite','rose'],'A <b>magic e</b> at the end of a word is silent. It makes the vowel say its name.<br>kit → kit<b>e</b> · hop → hop<b>e</b> · cub → cub<b>e</b> · man → man<b>e</b>','Magic e'),
  FP('B. Look at the picture. Write the magic e word.',[['kite','a {{kite}} in the sky'],['bone','a dog\'s {{bone}}'],['snake','a long {{snake}}']],3),
  CH('C. Circle the correct word.',[['I {{}} you can come to my party.',['hop','hope'],1],['Ali rode his {{}} to school.',['bike','bik'],0],['A baby bear is a {{}}.',['cub','cube'],0],['The horse has a long {{}}.',['man','mane'],1]].map(x=>[x[0].replace('{{}}','___'),x[1],x[2]])),
  F('D. Take away the magic e. Write the new word.',['note → {{not}}','hate → {{hat}}','ride → {{rid}}','tape → {{tap}}','fine → {{fin}}','cute → {{cut}}'],3));
 mo(14,'Silent Letters',
  CN(['kitchen-knife','writing-hand'],'Some letters are <b>silent</b>: we write them but do not say them.<br><b>b</b> after m: thum<b>b</b>, clim<b>b</b> · <b>k</b> before n: <b>k</b>nee, <b>k</b>nife · <b>w</b> before r: <b>w</b>rite, <b>w</b>rap','Silent letters'),
  CH('C. Circle the silent letter.',[['knot',['k','n'],0],['lamb',['m','b'],1],['wren',['w','r'],0]]),
  F('D. Fill in with a silent letter word.',['I cut the bread with a {{knife}}.','I hurt my {{knee}} when I fell.','Please {{knock}} before you come in.','I will {{write}} a letter to Dada.'],1));
 mo(15,'Sounds of -ed',
  CN(['person-running','sun'],'The ending <b>-ed</b> makes a verb past tense. It can sound like <b>t</b> (jumped), <b>d</b> (played) or <b>id</b> (painted).<br>Words ending in t or d say <b>id</b>: wanted, needed.','Three sounds of -ed'),
  TB([['jump → jumped','just add -ed'],['bake → baked','ends in e: add -d'],['hop → hopped','short vowel: double the last letter'],['cry → cried','consonant + y: change y to i, add -ed']],['example','rule']),
  F('B. Add -ed. Use the rules.',['smile → {{smiled}}','stop → {{stopped}}','carry → {{carried}}','clap → {{clapped}}','dance → {{danced}}','try → {{tried}}'],3));
 addPages(S,'Spelling patterns',[
  pg('Spelling Patterns Warm-up ★','Start here if these patterns are new. Say each word slowly and clap it.','Read magic e words, silent letters and -ed words with support.',
   CN(['kite','kitchen-knife'],'<b>magic e</b>: kit → kit<b>e</b> (the i says its name)<br><b>silent letter</b>: <b>k</b>nife (we do not say the k)','Two spelling tricks'),
   FP('A. Add e. Read the new word.',[['kite','kit + e = {{kite}}'],['bone','bon + e = {{bone}}'],['rose','ros + e = {{rose}}'],['snake','snak + e = {{snake}}']],2),
   CH('B. Circle the word with a silent letter.',[['',['knee','net'],0],['',['lamb','lamp'],0],['',['write','rain'],0],['',['comb','come'],0]]),
   F('C. Add -ed.',['jump → {{jumped}}','play → {{played}}','help → {{helped}}','paint → {{painted}}'],2)),
  pg('Spelling Patterns Challenge ★★★','Read each question on your own first. A grown-up can help.','Spot spelling mistakes and explain spelling rules.',
   F('A. Spot the spelling mistake. Write the word correctly.',['I hopped you were well. → {{hoped}}','I stoped at the gate. → {{stopped}}','He nocked on the door. → {{knocked}}','The baby cryed. → {{cried}}'],2),
   CH('B. True or false? Circle.',[['The e in "cake" is silent.',0],['We say the k in "knee".',1],['"wanted" ends with the sound t.',1]],TF),
   CH('C. Odd one out. Circle the word that does not follow the pattern.',[['magic e',['cake','time','cat'],2],['silent k',['knot','kite','knock'],1],['silent b',['thumb','crumb','bus'],2],['-ed says id',['needed','painted','jumped'],2]]),
   CH('D. Why does hop become hopped? Circle.',[['',['short vowel: double the p','we always double it'],0]]),
   WR('E. Write a sentence with a magic e word, a silent letter word and an -ed word.',[L])),
  pg('Topic Test: Spelling Patterns (1)','A grown-up reads the instructions and marks the test out of 20.','Check magic e words and silent letters.',
   SC(20,10,16),
   F('1. Add magic e. Write the new word. (6 marks)',['cap → {{cape}}','pin → {{pine}}','hug → {{huge}}','not → {{note}}','tub → {{tube}}','rid → {{ride}}'],3),
   F('2. Write the missing silent letter. (4 marks)',['thum{{b}}','{{k}}nife','{{w}}rist','clim{{b}}'],4),
   NO('<b>Remember</b>: a magic e makes the vowel say its name. A silent letter is written but not said.'),
   DR('Draw a kite and a snake. Write the two magic e words under them.',300)),
  pg('Topic Test: Spelling Patterns (2)','Add up your marks from both pages.','Check the sounds and spelling of -ed endings.',
   SO('3. Sort the words by the sound of -ed. (6 marks)',['t','d','id'],['kicked','opened','shouted','washed','rained','needed'],[0,1,2,0,1,2]),
   F('4. Add -ed. (2 marks)',['skip → {{skipped}}','hurry → {{hurried}}'],2),
   WR('5. Write a sentence with a silent letter word. (2 marks)',[L]),
   DR('Draw your sentence.',190),
   HOW),
  pg('Word Mat: Spelling Patterns','Keep this mat on the table. Check your spelling with it.','Know magic e, silent letters and the three sounds of -ed.',
   CN(['kite','rose'],'<b>Magic e</b> makes the vowel say its name: cap → cape · pin → pine · hop → hope · cub → cube','Magic e'),
   TB([['b','after m','lamb, comb, thumb, climb, crumb'],['k','before n','knee, knife, knock, knot, know'],['w','before r','write, wrap, wrist, wrong, wren']],['silent letter','where','examples']),
   TB([['t','jumped, walked, helped, washed'],['d','played, rained, opened, cleaned'],['id','painted, wanted, needed, shouted']],['-ed sounds like','examples']),
   NO('<b>Adding -ed</b>: jump → jumped · bake → baked · hop → hopped · cry → cried'),
   BK(['magic e','silent','vowel','consonant','past tense','double']),
   WR('Write three magic e words and three silent letter words.',[L,L]))]);

 /* ---- Topic 6: Classic poems ---- */
 mo(16,'Who Has Seen the Wind?',
  F('B. Find the words in the poem.',['a word that means shaking: {{trembling}}','what the trees bow down: {{their heads}}','a word that rhymes with you: {{through}}'],1));
 mo(17,'Where Go the Boats?',
  CH('B. True or false? Circle.',[['The river is golden.',1],['The sand is golden.',0],['There are trees on one side only.',1]],TF),
  CN(['canoe','beach-with-umbrella'],'Poets use <b>describing words</b> to make a picture in our mind. This is called <b>imagery</b>.<br>"Dark brown is the river" helps us see the colour of the water.','Imagery'));
 mo(18,'Acrostic Poem',
  NO('<b>M</b>elting sweet in the summer sun,<br><b>A</b> yellow treat for everyone,<br><b>N</b>ani cuts it into slices,<br><b>G</b>olden juice runs down my chin,<br><b>O</b>h, I want one more!'),
  CH('B. Read the acrostic above. Circle the answer.',[['What word do the letters spell?',['MANGO','MOON'],0],['When do we eat it?',['in summer','in winter'],0]]),
  WR('C. Write an acrostic poem for SKY.',['S ____________________________________________','K ____________________________________________','Y ____________________________________________']));
 addPages(S,'Classic poems',[
  pg('Classic Poems Warm-up ★','Start here if reading poems is new. Read each poem aloud twice with a grown-up.','Find rhyming words and describing words in short poems.',
   CN(['leaf-fluttering-in-wind','deciduous-tree'],'A <b>poem</b> is written in short lines. Many poems have <b>rhyming words</b> at the end of lines: you, through · I, by.','What is a poem?'),
   PA('The Kite\nMy kite is red, my kite is high,\nIt dances in the windy sky.\nIt dips and twirls, it swoops and sails,\nAnd waves at me with ribbon tails.'),
   CH('A. Circle the right answer.',[['What colour is the kite?',['red','blue'],0],['Where does the kite dance?',['in the sky','in the river'],0],['Which word rhymes with high?',['sky','red'],0],['Which word rhymes with sails?',['tails','kite'],0]]),
   F('B. Find two action words in the poem.',['{{dances}}','{{dips}}'],2),
   WR('C. How does the poem make you feel?',[L])),
  pg('Classic Poems Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain the meaning of poems and write lines of your own.',
   PA('Rain on the Roof\nTap, tap, tap on the old tin roof,\nThe rain is a drummer, and here is the proof.\nThe puddles are mirrors, the street is a stream,\nAnd I watch from my window, warm in a dream.'),
   CH('A. True or false? Circle.',[['The rain is really a drummer.',1],['The rain makes a tapping sound.',0],['The poet is outside in the rain.',1],['The street is full of water.',0]],TF),
   F('B. Answer the questions.',['Why are the puddles called mirrors? {{they shine and show pictures like a mirror}}','Find two pairs of rhyming words: {{roof, proof}} and {{stream, dream}}','Which words make a sound? {{Tap, tap, tap}}'],1),
   WR('C. Write two lines about the wind. Make the last words rhyme.',[L,L])),
  pg('Topic Test: Classic Poems (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a poem for meaning and finding rhymes.',
   SC(20,10,16),
   PA('Who Has Seen the Wind? (Christina Rossetti)\nWho has seen the wind?\nNeither I nor you:\nBut when the leaves hang trembling,\nThe wind is passing through.'),
   CH('1. Circle the right answer. (4 marks)',[['Who wrote the poem?',['Christina Rossetti','Robert Louis Stevenson'],0],['Can the poet see the wind?',['yes','no'],1],['What do the leaves do?',['hang trembling','turn red'],0],['Which word rhymes with you?',['through','wind'],0]]),
   SO('2. Sort the words: does it rhyme with sky or with sand? (6 marks)',['sky','sand'],['high','hand','fly','band','land','my'],[0,1,0,1,1,0])),
  pg('Topic Test: Classic Poems (2)','Add up your marks from both pages.','Check describing words and writing an acrostic poem.',
   F('3. Finish the lines from "Where Go the Boats?" (4 marks)',['Dark {{brown}} is the river,','{{Golden}} is the sand.','It flows along for {{ever}},','With trees on either {{hand}}.'],1),
   WR('4. Write an acrostic poem for TREE. (4 marks)',['T ____________________________________________','R ____________________________________________','E ____________________________________________','E ____________________________________________']),
   WR('5. Write two describing words for the moon. (2 marks)',[L]),
   DR('Draw a picture for your poem.',110),
   HOW),
  pg('Word Mat: Classic Poems','Keep this mat on the table. Use it when you read or write a poem.','Know the words we use to talk about poems.',
   CN(['open-book','writing-hand'],'<b>poem</b>: writing in short lines · <b>line</b>: one row of a poem · <b>verse</b>: a group of lines · <b>poet</b>: the person who writes the poem','Poem words'),
   CN(['leaf-fluttering-in-wind','canoe'],'<b>rhyme</b>: words that end with the same sound: wind, find · sand, hand · I, by<br><b>imagery</b>: words that make a picture in your mind: "Golden is the sand"','Rhyme and imagery'),
   TB([['-and','sand, hand, band, land'],['-y','sky, high, fly, by'],['-ee','tree, see, bee, free'],['-ain','rain, train, again, plain']],['sound','rhyming words']),
   NO('<b>Two classic poets</b>: Christina Rossetti wrote "Who Has Seen the Wind?" · Robert Louis Stevenson wrote "Where Go the Boats?"<br><b>Acrostic</b>: the first letters spell a word from top to bottom.'),
   BK(['poem','poet','line','verse','rhyme','imagery','acrostic']))]);

 /* ---- Topic 7: Main idea and inference ---- */
 mo(19,'The Markhor',
  CH('B. True or false? Circle.',[['The markhor is a wild goat.',0],['Markhors live by the sea.',1],['Their horns twist like corkscrews.',0],['There are lots of markhors left.',1]],TF),
  F('C. What do these words mean?',['national animal: {{the special animal of a country}}','ledges: {{narrow, flat bits of rock}}'],1));
 mo(20,'Inference',
  CN(['detective','magnifying-glass-tilted-left'],'<b>Inference</b> means working out what the writer does not say.<br><b>clue</b> in the text + <b>what I know</b> = <b>inference</b>','Be a reading detective'),
  CH('B. Read. Use the clues.',[['Bilal yawned and his eyes kept closing. How did he feel?',['sleepy','excited','angry'],0],['Dad came home with a cake, balloons and a gift. What was happening?',['a party','a test','a storm'],0],['The plant\'s leaves were dry and brown. What did it need?',['water','music','a book'],0]]),
  WR('C. Read: "Sana stamped her feet and folded her arms." How did Sana feel? Write: I think ... because ...',[L]));
 mo(21,'Road Safety',
  CH('B. True or false? Circle.',[['Aamir crossed the road alone.',1],['They waited for the green man.',0],['The cars were moving slowly.',1]],TF),
  NO('<b>Road safety rules</b>: Stop at the kerb. Look right, look left, and right again. Cross at a zebra crossing. Hold a grown-up\'s hand. Never run across the road.'),
  F('C. Answer the question.',['Why is it safer to cross at a zebra crossing? {{cars stop and wait for people to cross}}'],1));
 addPages(S,'Main idea and inference',[
  pg('Main Idea and Inference Warm-up ★','Start here if this topic is new. Read the passage aloud with a grown-up.','Find what a short passage is mostly about and use easy clues.',
   CN(['memo','detective'],'The <b>main idea</b> is what a passage is mostly about.<br>An <b>inference</b> is a clever guess using clues.','Main idea and clues'),
   PA('The Mango Tree\nThere is a big mango tree in our garden. In summer it has many sweet mangoes. Birds sit in its branches and sing. We play in its cool shade after school.'),
   CH('A. Circle the right answer.',[['What is the passage mostly about?',['the mango tree','the school','the birds'],0],['When does the tree have mangoes?',['in summer','in winter'],0],['Why do they play in its shade?',['it is cool','it is noisy'],0]]),
   CP('B. Look at the clue. How does the child feel?',[['crying-face','Ahmed dropped his ice cream.',1],['trophy','Zara won the race.',0],['yawning-face','It is very late at night.',2]],['happy','sad','sleepy'])),
  pg('Main Idea and Inference Challenge ★★★','Read each question on your own first. A grown-up can help.','Give reasons for inferences and choose the best title.',
   PA('The Lost Kitten\nIt was getting dark. Hiba heard a tiny "mew" from under the car. She lay on the ground and saw two shining eyes. Hiba fetched a saucer of milk and waited quietly. Slowly, a little grey nose came out. Hiba smiled and gently picked it up.'),
   CH('A. Circle the best answer.',[['The best title is',['The Lost Kitten','A New Car','Going to School'],0],['What time of day was it?',['evening','morning'],0],['What kind of girl is Hiba?',['kind and patient','rude and noisy'],0]]),
   F('B. Answer with a clue from the story.',['How do you know the animal was scared? {{it hid under the car and came out slowly}}','Why did Hiba wait quietly? {{so she would not scare the kitten}}'],1),
   CH('C. True or false? Circle.',[['The story says the kitten was hungry.',1],['We can guess the kitten was hungry because it came out for milk.',0]],TF),
   WR('D. What do you think Hiba did next? Write: I think ... because ...',[L])),
  pg('Topic Test: Main Idea and Inference (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding the main idea and details in a passage.',
   SC(20,10,16),
   PA('Snow Leopards\nThe snow leopard lives high in the mountains of northern Pakistan. Its thick grey fur keeps it warm in the cold. Its long, fluffy tail helps it balance on rocks. Snow leopards are shy and hard to see. People are working to keep them safe.'),
   CH('1. Circle the right answer. (6 marks)',[['The passage is mostly about',['snow leopards','mountains'],0],['Where do snow leopards live?',['high in the mountains','in the desert'],0],['What keeps it warm?',['thick fur','a cave fire'],0],['How does the tail help?',['it helps it balance','it helps it swim'],0],['Snow leopards are',['shy','noisy'],0],['People are working to keep them',['safe','hungry'],0]]),
   F('2. Find a word in the passage that means: (4 marks)',['not easy: {{hard}}','soft and full of fur: {{fluffy}}','safe from harm: {{safe}}','very cold places high up: {{mountains}}'],2)),
  pg('Topic Test: Main Idea and Inference (2)','Add up your marks from both pages.','Check using clues to work out feelings and reasons.',
   CH('3. Use the clues. Circle. (4 marks)',[['Usman\'s hands were shaking before his speech. He felt',['nervous','sleepy'],0],['The grass was white and our breath made clouds. It was',['cold','hot'],0],['Everyone clapped and cheered for Amna. She had',['done well','lost her bag'],0],['The baby rubbed her eyes and cried. She was',['tired','excited'],0]]),
   WR('4. Read: "Faisal ran into class, out of breath, and looked at the clock." What happened? Use I think ... because ... (4 marks)',[L,L]),
   WR('5. Write the main idea of the snow leopard passage in one sentence. (2 marks)',[L]),
   DR('Draw a snow leopard on the rocks.',130),
   HOW),
  pg('Word Mat: Main Idea and Inference','Keep this mat on the table. Use it when you answer reading questions.','Know how to find the main idea and make inferences.',
   CN(['memo','check-mark-button'],'<b>Main idea</b>: what the passage is mostly about. Ask: "What is it mostly about?" Say it in one sentence.<br><b>Details</b>: facts that tell more about the main idea.','Main idea'),
   CN(['detective','magnifying-glass-tilted-left'],'<b>Inference</b>: clue + what I know = my answer.<br>Example: "Ali is wearing a coat and gloves." Clue: coat and gloves. I know: we wear them when it is cold. So: it is cold.','Inference'),
   TB([['yawning, eyes closing','sleepy'],['smiling, jumping','happy'],['tears, frowning','sad'],['shaking hands','nervous'],['stamping feet','angry']],['clue','feeling']),
   NO('<b>Answer frames</b>: I think ... because ... · The clue is ... · The passage is mostly about ...'),
   BK(['main idea','detail','clue','infer','because','title','evidence']))]);

 /* ---- Topic 8: Diary, invitation and instructions ---- */
 mo(22,'An Invitation',
  NO('<b>Example</b><br>Dear Ayaan,<br>Please come to my birthday party!<br>Date: Saturday, 12 December · Time: 4 o\'clock · Place: 15 Garden Road, Lahore<br>There will be games and cake. Please let me know if you can come.<br>From Hamza'),
  CH('B. Read the invitation. Circle the answer.',[['What is the party for?',['a birthday','Sports Day'],0],['What day is the party?',['Saturday','Monday'],0],['What time does it start?',['4 o\'clock','9 o\'clock'],0],['Who is it from?',['Hamza','Ayaan'],0]]),
  WR('C. Write an invitation to a family dinner. Fill in each part.',['To: '+L.slice(0,40),'Date and time: '+L.slice(0,32),'Place: '+L.slice(0,38)]));
 mo(23,'How to Make Nimbu Pani',
  CN(['lemon','cup-with-straw'],'Instructions tell us <b>how to do</b> something. They have a list of things we need and numbered steps. Each step starts with a <b>bossy verb</b>: squeeze, add, stir, pour.','Instructions'),
  CH('B. Circle the bossy verb.',[['Pour the water.',['Pour','water'],0],['Stir the jug.',['jug','Stir'],1]]),
  F('C. Brushing your teeth. Number the steps 1 to 4.',['{{3}} Brush every tooth for two minutes.','{{1}} Wet your toothbrush.','{{4}} Rinse your mouth with water.','{{2}} Put a little toothpaste on it.'],1));
 mo(24,'My Diary',
  PA('Dear Diary,\nToday we went to the beach at Clifton. First, we built a big sandcastle. Then, a wave washed it away! I laughed so much. In the evening we ate corn on the cob. I felt tired but very happy.'),
  CH('B. Circle the answer.',[['Where did the writer go?',['the beach','the zoo'],0],['How did the writer feel at the end?',['tired but happy','sad and angry'],0]]),
  F('C. A diary is written in the past tense. Write the past tense.',['go → {{went}}','build → {{built}}','eat → {{ate}}','feel → {{felt}}'],4));
 addPages(S,'Diary, invitation and instructions',[
  pg('Diary, Invitation and Instructions Warm-up ★','Start here if this topic is new. Read each piece of writing aloud with a grown-up.','Know what invitations, instructions and diaries are for.',
   CN(['envelope','memo','notebook'],'An <b>invitation</b> asks someone to come to an event. <b>Instructions</b> tell how to do something. A <b>diary</b> tells about your day.','Three kinds of writing'),
   CP('A. What kind of writing is it? Circle.',[['party-popper','Please come to my party on Friday.',0],['spoon','Stir the milk and add sugar.',1],['notebook','Dear Diary, today I went to the park.',2]],['invitation','instructions','diary']),
   F('B. An invitation tells who, what, when and where. Match.',['Sports Day → {{what}}','9 o\'clock → {{when}}','the school ground → {{where}}','Grade 3 parents → {{who}}'],2),
   CH('C. Circle the bossy verb.',[['Cut the paper.',['Cut','paper'],0],['Fold it in half.',['half','Fold'],1]])),
  pg('Diary, Invitation and Instructions Challenge ★★★','Read each question on your own first. A grown-up can help.','Find missing details, fix instructions and improve a diary entry.',
   NO('<b>Invitation</b>: Dear Fatima, please come to our class play. It is in the school hall. From Grade 3.'),
   F('A. What is missing from this invitation?',['{{the date}}','{{the time}}'],2),
   CY('B. How to plant a seed. Fill in the bossy verbs.',[['potted-plant','{{Fill}} a pot with soil'],['herb','{{Push}} a seed into the soil'],['droplet','{{Water}} it gently'],['sun','{{Put}} it in the sun']]),
   CH('C. True or false? Circle.',[['A diary entry uses "I" and the past tense.',0],['Instructions can be in any order.',1],['An invitation should say when and where.',0]],TF),
   WR('D. Make this diary entry better. Add a feeling: "Today I went to the zoo. I saw a lion."',[L,L])),
  pg('Topic Test: Diary, Invitation and Instructions (1)','A grown-up reads the instructions and marks the test out of 20.','Check the parts of an invitation and putting steps in order.',
   SC(20,10,16),
   NO('Dear Grandparents,<br>Please come to our Grandparents\' Day at school.<br>Date: Thursday, 10 December · Time: 10 o\'clock · Place: Room 12<br>We will sing songs and serve tea.<br>From the children of Grade 3'),
   F('1. Find the details. (5 marks)',['Who is it for? {{Grandparents}}','What is the event? {{Grandparents\' Day}}','When is it? {{Thursday, 10 December at 10 o\'clock}}','Where is it? {{Room 12}}','Who is it from? {{the children of Grade 3}}'],1),
   F('2. Number the steps to make a jam sandwich. (5 marks)',['{{4}} Put the other slice on top.','{{1}} Take two slices of bread.','{{5}} Cut it in half and enjoy.','{{3}} Spread jam on the butter.','{{2}} Spread butter on one slice.'],1)),
  pg('Topic Test: Diary, Invitation and Instructions (2)','Add up your marks from both pages.','Check bossy verbs and writing a diary entry.',
   CH('3. Circle the bossy verb. (4 marks)',[['Mix the flour and water.',['Mix','flour'],0],['Switch off the lights.',['lights','Switch'],1],['Close the door.',['Close','door'],0],['Chop the onion.',['onion','Chop'],1]]),
   WR('4. Write a diary entry about a rainy day. Say what you did and how you felt. (6 marks)',['Dear Diary,',L,L,L]),
   DR('Draw your rainy day.',100),
   HOW),
  pg('Word Mat: Diary, Invitation and Instructions','Keep this mat on the table. Check your writing with it.','Know the features of invitations, instructions and diaries.',
   TB([['invitation','who, what, when, where, from','Please come to ...'],['instructions','things you need, numbered steps, bossy verbs','First, mix ...'],['diary','Dear Diary, I, past tense, feelings','Today I went ...']],['kind of writing','what it has','starts with']),
   CN(['spoon','lemon'],'<b>Bossy verbs</b> start instructions: add · mix · stir · pour · cut · fold · wash · put · press','Bossy verbs'),
   CN(['notebook','smiling-face-with-smiling-eyes'],'<b>Diary words</b>: today · this morning · first · then · later · in the evening · I felt happy, proud, tired, excited','Diary'),
   BK(['First','Next','Then','After that','Finally']),
   NO('<b>Checklist</b>: capital letters · full stops · the right order · all the details'),
   WR('Write one instruction for washing your hands. Start with a bossy verb.',[L]))]);
});

/* ---- D35: Grade 2 English topics 9 to 12 (Punctuation; Story writing; Adverbs; Similes).
   Same method as D33 and D34. All passages, poems and stories are written for the site. ---- */
DEPTH.push(({addPages})=>{const S='g2-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const HWW=['how','when','where'];

 /* ---- Topic 9: Punctuation ---- */
 mo(25,'Commas in Lists',
  NO('<b>Rule</b>: put a comma between the things in a list. Before the last thing, write <b>and</b> with no comma: eggs, milk, bread and jam.'),
  F('B. Add the commas.',['Pakistan has mountains rivers deserts and beaches. → {{Pakistan has mountains, rivers, deserts and beaches.}}','I packed a pencil a ruler a sharpener and a rubber. → {{I packed a pencil, a ruler, a sharpener and a rubber.}}','Monday Tuesday and Wednesday were rainy. → {{Monday, Tuesday and Wednesday were rainy.}}','Hira Saad Omar and Zoya came to tea. → {{Hira, Saad, Omar and Zoya came to tea.}}'],1),
  CH('C. Circle the sentence with the correct commas.',[['Fruit chaat',['We added apples, guavas, bananas and oranges.','We added apples guavas, bananas, and, oranges.'],0],['At the zoo',['We saw lions, tigers and, bears.','We saw lions, tigers and bears.'],1]]));
 mo(26,'Speech Marks',
  CN(['speech-balloon','writing-hand'],'<b>Speech marks</b> " " go around the exact words someone says.<br>The spoken words start with a <b>capital letter</b>. The comma, ? or ! goes <b>inside</b> the closing marks.<br>"It is raining," said Dada.','Speech marks'),
  F('B. Add the speech marks.',['Let\'s go to the park, said Omar. → {{"Let\'s go to the park," said Omar.}}','What time is it? asked Hira. → {{"What time is it?" asked Hira.}}','Ammi said, Wash your hands. → {{Ammi said, "Wash your hands."}}','Watch out! shouted the guard. → {{"Watch out!" shouted the guard.}}'],1),
  WR('C. Write what your friend said to you today. Use speech marks.',[L]));
 mo(27,'Apostrophes',
  NO('<b>Two jobs</b>: an apostrophe shows missing letters (do not → don\'t) or belonging (the bag of Ali → Ali\'s bag).'),
  SO('B. Why is the apostrophe there? Sort.',['short form','belonging'],['can\'t','Hina\'s pen','we\'re','the dog\'s bone'],[0,1,0,1]),
  F('C. Write it with \'s.',['the hat of Bilal → {{Bilal\'s hat}}','the tail of the cat → {{the cat\'s tail}}','the car of my uncle → {{my uncle\'s car}}','the toy of the baby → {{the baby\'s toy}}'],2),
  CH('D. Circle it\'s (it is) or its (belonging).',[['___ very hot today.',['It\'s','Its'],0],['The bird flapped ___ wings.',['it\'s','its'],1],]));
 addPages(S,'Punctuation',[
  pg('Punctuation Warm-up ★','Start here if punctuation is new. Point to each mark and say its name.','Use commas, speech marks and apostrophes with support.',
   CN(['memo','speech-balloon'],'<b>comma</b> , splits a list · <b>speech marks</b> " " hold spoken words · <b>apostrophe</b> \' shows missing letters or belonging','Three marks'),
   F('A. Add one comma to each list.',['red blue and green → {{red, blue and green}}','cats dogs and fish → {{cats, dogs and fish}}','tea milk and juice → {{tea, milk and juice}}'],1),
   CH('B. Circle the sentence with speech marks in the right place.',[['',['"Hello," said Sara.','Hello, "said Sara."'],0],['',['"Sit down," said Miss Amna.','"Sit down, said" Miss Amna.'],0]]),
   F('C. Write the short form.',['is not → {{isn\'t}}','I will → {{I\'ll}}','you are → {{you\'re}}','did not → {{didn\'t}}'],2),
   FP('D. Who owns it? Write with \'s.',[['dog','the bone of the dog: the {{dog\'s}} bone'],['cat','the bowl of the cat: the {{cat\'s}} bowl']],1)),
  pg('Punctuation Challenge ★★★','Read each question on your own first. A grown-up can help.','Fix punctuation mistakes and explain the rules.',
   F('A. Spot the mistake. Write the sentence correctly.',['"Where is my book" asked Saad? → {{"Where is my book?" asked Saad.}}','I cant find Hinas pencil. → {{I can\'t find Hina\'s pencil.}}','We need flour, sugar, eggs, and, butter. → {{We need flour, sugar, eggs and butter.}}','The cat licked it\'s paws. → {{The cat licked its paws.}}'],1),
   CH('B. True or false? Circle.',[['We put a comma before and in a list.',1],['Spoken words start with a capital letter.',0],['"its" with no apostrophe shows belonging.',0],['Speech marks go around every word in the sentence.',1]],TF),
   F('C. Punctuate this little talk.',['can you help me asked Zain → {{"Can you help me?" asked Zain.}}','yes I can said Omar → {{"Yes, I can," said Omar.}}'],1),
   WR('D. Write a sentence that uses a comma, speech marks and an apostrophe.',[L,L])),
  pg('Topic Test: Punctuation (1)','A grown-up reads the instructions and marks the test out of 20.','Check commas in lists and speech marks.',
   SC(20,10,16),
   F('1. Add the commas. (4 marks)',['We grow peas carrots onions and spinach. → {{We grow peas, carrots, onions and spinach.}}','Ali Bilal and Hamza play cricket. → {{Ali, Bilal and Hamza play cricket.}}'],1),
   CH('2. Circle the correct sentence. (4 marks)',[['',['"I am ready," said Dua.','"I am ready, said Dua."'],0],['',['Abbu said, "Close the door."','Abbu said, "close the door".'],0],['',['"Can I play" asked Zoya?','"Can I play?" asked Zoya.'],1],['',['"Run!" shouted Omar.','"Run"! shouted Omar.'],0]]),
   F('3. Add the speech marks. (2 marks)',['Good morning, said the teacher. → {{"Good morning," said the teacher.}}','Is it lunch time? asked Saad. → {{"Is it lunch time?" asked Saad.}}'],1),
   NO('Tip: the comma, ? or ! goes inside the closing speech marks.')),
  pg('Topic Test: Punctuation (2)','Add up your marks from both pages.','Check apostrophes for short forms and belonging.',
   F('4. Write the short form. (4 marks)',['do not → {{don\'t}}','we are → {{we\'re}}','it is → {{it\'s}}','cannot → {{can\'t}}'],2),
   F('5. Write it with \'s. (4 marks)',['the pen of Sara → {{Sara\'s pen}}','the nest of the bird → {{the bird\'s nest}}','the shop of Dada → {{Dada\'s shop}}','the ball of the boy → {{the boy\'s ball}}'],2),
   WR('6. Write a sentence with a list of three foods. (2 marks)',[L]),
   DR('Draw your three foods.',185),
   HOW),
  pg('Word Mat: Punctuation','Keep this mat on the table. Check your punctuation with it.','Know how to use commas, speech marks and apostrophes.',
   TB([[',','comma','splits things in a list','eggs, milk and bread'],['" "','speech marks','go around spoken words','"Hello," said Ali.'],['\'','apostrophe','short forms','don\'t, I\'m, it\'s'],['\'s','apostrophe s','belonging','Sara\'s bag']],['mark','name','job','example']),
   CN(['speech-balloon','pencil'],'<b>Speech rules</b>: 1. Speech marks around the spoken words. 2. Capital letter to start the speech. 3. , ? or ! inside the closing marks.','Speech'),
   TB([['do not','don\'t'],['can not','can\'t'],['I am','I\'m'],['it is','it\'s'],['we are','we\'re'],['they will','they\'ll']],['long form','short form']),
   NO('<b>Tricky pair</b>: <b>it\'s</b> = it is (It\'s cold.) · <b>its</b> = belonging (The cat licked its paw.)'),
   BK(['comma','list','speech marks','apostrophe','short form','belonging','capital letter']))]);

 /* ---- Topic 10: Story writing ---- */
 mo(28,'Beginning, Middle, End',
  PA('The Muddy Football\nOne sunny afternoon, Omar and his sister Dua were playing football in the park. Suddenly, Omar kicked the ball too hard. It flew over the wall and splashed into a muddy pond! Dua found a long stick near the gate. Together they pulled the ball out. In the end, they washed the ball and laughed all the way home.'),
  CH('B. Which part of the story is it? Circle.',[['Omar and Dua were playing in the park.',0],['The ball splashed into a muddy pond.',1],['They washed the ball and laughed all the way home.',2],['Dua found a long stick.',1]],['beginning','middle','end']),
  F('C. Answer the questions.',['Who are the characters? {{Omar and Dua}}','What is the problem? {{the ball fell in a muddy pond}}'],1));
 mo(29,'Plan a Story',
  NO('<b>Story mountain</b>: opening → build-up → <b>problem</b> (the top) → solution → ending'),
  CH('B. Which is a good story problem? Circle.',[['',['A boy eats his lunch.','A boy\'s kite gets stuck in a tall tree.'],1],['',['A girl gets lost in a busy bazaar.','A girl brushes her teeth.'],0],['',['The cat sleeps.','The cat is stuck on the roof in a storm.'],1]]),
  MA('C. Match each character to a good setting.',['a pirate','a camel','a snow leopard','a farmer'],['a ship at sea','the desert','high snowy mountains','a wheat field']));
 mo(30,'Write Your Story',
  CH('B. Which opening is more exciting? Circle.',[['',['There was a boy.','Crash! Something fell from the sky and landed in Bilal\'s garden.'],1],['',['"Help!" cried a tiny voice from inside the old well.','It was a day.'],0]]),
  BK(['One day','Suddenly','Luckily','After that','At last','In the end']),
  NO('<b>Checklist</b>: ☐ a title ☐ a beginning with characters and setting ☐ a problem in the middle ☐ a solution and an ending ☐ time words ☐ capital letters and full stops ☐ some describing words'),
  WR('C. Write the title of your story.',[L]));
 addPages(S,'Story writing',[
  pg('Story Writing Warm-up ★','Start here if story writing is new. Tell the story aloud before you write.','Know the beginning, middle and end of a story.',
   CN(['open-book','sparkles'],'Every story has a <b>beginning</b> (who and where), a <b>middle</b> (a problem) and an <b>end</b> (the problem is fixed).','Three parts'),
   CY('A. Look at the pictures. Fill in the story.',[['kite','A boy flies his {{kite}}.'],['deciduous-tree','It gets stuck in a {{tree}}.'],['man','Abbu gets it {{down}}.']]),
   CH('B. Circle the right answer.',[['Who and where comes in the',['beginning','end'],0],['The problem comes in the',['middle','beginning'],0],['The problem is fixed in the',['end','beginning'],0]]),
   F('C. Number the story 1 to 3.',['{{3}} In the end, Nani found her glasses on her head!','{{1}} Nani wanted to read the newspaper.','{{2}} She could not find her glasses anywhere.'],1)),
  pg('Story Writing Challenge ★★★','Read each question on your own first. A grown-up can help.','Improve story sentences and write a new ending.',
   PA('The Rain Cloud\nZara wanted to go to the mela. Dark clouds filled the sky. "Oh no, it will rain," she said sadly. Then she had an idea. She took her yellow umbrella and her red boots. At the mela, she jumped in every puddle and had the best day ever.'),
   F('A. Answer the questions.',['What did Zara want? {{to go to the mela}}','What was the problem? {{it was going to rain}}','How did she solve it? {{she took her umbrella and boots}}','Find a time word: {{Then}}'],1),
   CH('B. True or false? Circle.',[['Every story needs a problem.',0],['The ending comes before the problem.',1],['"Suddenly" is a good time word.',0]],TF),
   F('C. Make each sentence more exciting. Add a describing word.',['The dog barked. → The {{big, angry}} dog barked.','We saw a house. → We saw a {{spooky, old}} house.'],1),
   WR('D. Write a different ending for The Rain Cloud.',[L,L])),
  pg('Topic Test: Story Writing (1)','A grown-up reads the instructions and marks the test out of 20.','Check the parts of a story.',
   SC(20,10,16),
   PA('The Brave Little Sparrow\nOnce upon a time, a little sparrow lived in a mango tree. One day, a strong wind blew her nest to the ground. The sparrow worked all day, carrying twigs and grass. At last, she built a new nest, stronger than before.'),
   CH('1. Circle the right answer. (6 marks)',[['Who is the main character?',['a sparrow','a crow'],0],['Where does she live?',['in a mango tree','in a cave'],0],['What is the problem?',['the wind broke her nest','she was hungry'],0],['How does she fix it?',['she builds a new nest','she flies away'],0],['Which time word starts the story?',['Once upon a time','At last'],0],['Which time word starts the end?',['At last','One day'],0]]),
   F('2. Write beginning, middle or end. (4 marks)',['lived in a tree: {{beginning}}','wind blew the nest: {{middle}}','carried twigs: {{middle}}','a new nest: {{end}}'],2)),
  pg('Topic Test: Story Writing (2)','Add up your marks from both pages.','Check planning and writing a short story.',
   WR('3. Plan a story. (4 marks)',['Characters: '+L.slice(0,34),'Setting: '+L.slice(0,37),'Problem: '+L.slice(0,37),'Solution: '+L.slice(0,36)]),
   WR('4. Write the beginning of your story. Use a time word. (4 marks)',[L,L]),
   WR('5. Write the ending of your story. (2 marks)',[L]),
   DR('Draw your main character.',140),
   HOW),
  pg('Word Mat: Story Writing','Keep this mat on the table. Use it to plan and check your story.','Know the parts of a story and words that help it flow.',
   CN(['mountain','open-book'],'<b>Story mountain</b>: opening → build-up → <b>problem</b> → solution → ending','Story mountain'),
   TB([['beginning','characters and setting','Once upon a time, in a small village ...'],['middle','the problem','Suddenly, the bridge broke!'],['end','the solution and a feeling','In the end, everyone was happy.']],['part','what it has','example']),
   CN(['writing-hand','sparkles'],'<b>Characters</b>: who is in the story · <b>Setting</b>: where and when · <b>Problem</b>: what goes wrong · <b>Solution</b>: how it is fixed','Story words'),
   BK(['Once upon a time','One day','Suddenly','Then','Luckily','After that','At last','In the end']),
   NO('<b>Make it better</b>: add describing words (a <b>tiny, shy</b> kitten) · add speech ("Help!" she cried.) · say how characters feel'),
   WR('Write an exciting first sentence for a story.',[L]))]);

 /* ---- Topic 11: Adverbs ---- */
 mo(31,'What Is an Adverb?',
  F('B. Write the adverb in each sentence.',['The old man walked slowly. {{slowly}}','We will play cricket today. {{today}}','The children waited outside. {{outside}}','Hamza always eats breakfast. {{always}}'],2),
  WR('C. Write a sentence about a rabbit. Use an adverb.',[L]));
 mo(32,'Adding -ly',
  CH('B. Adjective or adverb? Circle.',[['a quick run',0],['run quickly',1],['a loud bang',0],['shout loudly',1],['a careful driver',0],['drive carefully',1]],['adjective','adverb']),
  F('C. Change the word in brackets into an adverb.',['The baby slept {{peacefully}}. (peaceful)','Omar answered {{correctly}}. (correct)','The bell rang {{loudly}}. (loud)','Hina shared her sweets {{kindly}}. (kind)','The soldier marched {{proudly}}. (proud)','Speak {{clearly}} on stage. (clear)'],2));
 mo(33,'Spelling Rules',
  NO('<b>Another rule</b>: if a word ends in <b>-le</b>, change the e to y: gentle → gently · simple → simply · terrible → terribly'),
  F('B. Write the adverbs.',['gentle: {{gently}}','simple: {{simply}}','lazy: {{lazily}}','noisy: {{noisily}}'],2),
  CH('C. Circle the correct spelling.',[['',['happyly','happily'],1],['',['gently','gentlely'],0],['',['luckily','luckyly'],0]]));
 mo(34,'Adverbs of When',
  CH('B. Circle the adverb that tells when.',[['We went to Murree last year.',['last year','Murree'],0],['I will call you tonight.',['call','tonight'],1],['The shop opens early.',['early','shop'],0],['She finished her work first.',['work','first'],1]]),
  WR('C. Write two sentences. Use yesterday and tomorrow.',['Yesterday I '+L.slice(0,34),'Tomorrow I '+L.slice(0,34)]));
 mo(35,'How, When or Where?',
  SO('B. Sort the adverbs.',HWW,['bravely','tonight','upstairs','neatly','soon','nearby','gently','yesterday','everywhere'],[0,1,2,0,1,2,0,1,2]),
  F('C. Add an adverb that tells what is asked.',['The cat slept ({{where}}) {{under the bed}}.','We will go to the park ({{when}}) {{tomorrow}}.','Saad wrote his name ({{how}}) {{neatly}}.'],1));
 mo(36,'How Often?',
  TB([['never','0 times'],['sometimes','a few times'],['often','many times'],['usually','most times'],['always','every time']],['adverb','how often']),
  CH('B. Circle the adverb that makes sense.',[['Ice is ___ cold.',['always','never'],0],['Cows ___ fly.',['always','never'],1],['In summer it is ___ hot in Lahore.',['usually','never'],0]]));
 mo(37,'Picture Sentences',
  FP('B. Look at the picture. Write an adverb.',[['turtle','The turtle crawls {{slowly}}.'],['rabbit','The rabbit hops {{quickly}}.'],['lion','The lion roars {{loudly}}.'],['owl','The owl hoots {{softly}}.']],2),
  WR('C. Write a sentence about the sun. Use an adverb.',[L]));
 mo(38,'Match the Adverb',
  CH('B. Circle the best adverb.',[['The fire alarm rang ___.',['loudly','softly'],0],['The baby slept ___.',['noisily','peacefully'],1],['Carry the hot tea ___.',['carefully','carelessly'],0],['The cheetah ran ___.',['slowly','fast'],1],['The sun shone ___.',['brightly','sadly'],0]]),
  MA('C. Match the opposites.',['quickly','loudly','happily','early'],['slowly','quietly','sadly','late']));
 mo(39,'Adverb Hunt',
  CH('B. True or false? Circle.',[['Sana walked noisily to the garden.',1],['The bird chirped softly.',0],['Sana told Dadi about the bird.',0],['They watched the bird the next day.',1]],TF),
  WR('C. Add one more sentence to the story. Use an adverb.',[L]));
 mo(40,'My Adverb Sentences',
  BK(['gently','loudly','early','outside','never','bravely','sleepily']),
  F('B. Make each sentence better with an adverb from the box.',['The firefighter climbed the ladder {{bravely}}.','Dada stroked the kitten {{gently}}.','The boys played cricket {{outside}}.','I woke up {{early}} on Eid.'],1));
 addPages(S,'Adverbs',[
  pg('Adverbs Warm-up ★','Start here if adverbs are new. Act out each sentence.','Find adverbs and add -ly with support.',
   CN(['snail','person-running'],'An <b>adverb</b> tells us <b>how</b> something happens. Many adverbs end in <b>-ly</b>.<br>The snail moves slow<b>ly</b>. The boy runs quick<b>ly</b>.','How?'),
   F('A. Add -ly.',['slow → {{slowly}}','soft → {{softly}}','sad → {{sadly}}','neat → {{neatly}}'],2),
   CH('B. Circle the adverb.',[['The dog barked loudly.',['dog','loudly'],1],['Ali writes neatly.',['neatly','Ali'],0],['The bird sang sweetly.',['bird','sweetly'],1]]),
   CP('C. Look at the picture. Circle the adverb.',[['snail','The snail moves ___.',0],['rabbit','The rabbit hops ___.',1],['speaker-high-volume','The radio plays ___.',2]],['slowly','quickly','loudly'])),
  pg('Adverbs Challenge ★★★','Read each question on your own first. A grown-up can help.','Use tricky adverbs and fix adverb mistakes.',
   CH('A. True or false? Circle.',[['"fast" is an adverb in "He runs fast."',0],['"friendly" is an adverb.',1],['"happily" is spelt with a y.',1],['"often" tells how often.',0]],TF),
   F('B. Spot the mistake. Write the sentence correctly.',['She sang beautiful. → {{She sang beautifully.}}','He ran quick to the bus. → {{He ran quickly to the bus.}}','The baby smiled happyly. → {{The baby smiled happily.}}'],1),
   F('C. Change the adjective into an adverb and finish the sentence.',['angry: The man shouted {{angrily}}.','easy: Omar won the race {{easily}}.','gentle: Hold the baby {{gently}}.'],1),
   WR('D. Write a sentence with two adverbs: one for how and one for when.',[L,L])),
  pg('Topic Test: Adverbs (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding adverbs and making them with -ly.',
   SC(20,10,16),
   CH('1. Circle the adverb. (4 marks)',[['The wind blew wildly.',['wind','wildly'],1],['We will meet tomorrow.',['tomorrow','meet'],0],['The cat hid upstairs.',['cat','upstairs'],1],['Dadi often tells stories.',['often','stories'],0]]),
   F('2. Write the adverb. (6 marks)',['quick → {{quickly}}','happy → {{happily}}','brave → {{bravely}}','easy → {{easily}}','gentle → {{gently}}','quiet → {{quietly}}'],3),
   DR('Draw a turtle and a rabbit in a race. Write an adverb for each.',215)),
  pg('Topic Test: Adverbs (2)','Add up your marks from both pages.','Check sorting adverbs and using them in sentences.',
   SO('3. Sort the adverbs. (6 marks)',HWW,['carefully','today','here','loudly','later','outside'],[0,1,2,0,1,2]),
   BK(['always','never']),
   F('4. Fill in always or never. (2 marks)',['A fish can {{never}} ride a bicycle.','The sun {{always}} sets in the west.'],1),
   WR('5. Write a sentence with an adverb that tells how. (2 marks)',[L]),
   DR('Draw your sentence.',110),
   HOW),
  pg('Word Mat: Adverbs','Keep this mat on the table. Use adverbs to make your writing better.','Know adverbs of how, when, where and how often.',
   CN(['turtle','rabbit'],'An <b>adverb</b> tells us more about a <b>verb</b>. The turtle walks <b>slowly</b>. The rabbit hops <b>quickly</b>.','Adverbs'),
   TB([['how','slowly, quickly, loudly, gently, bravely'],['when','today, tomorrow, yesterday, soon, later, early'],['where','here, there, outside, upstairs, everywhere'],['how often','always, usually, often, sometimes, never']],['question','adverbs']),
   TB([['slow → slowly','just add -ly'],['happy → happily','y → i, add -ly'],['gentle → gently','-le → -ly']],['example','rule']),
   NO('<b>Careful</b>: some adverbs do not end in -ly: fast, well, soon, often. Some -ly words are adjectives: friendly, lovely.'),
   BK(['adverb','verb','how','when','where','how often','-ly']),
   WR('Write a sentence with an adverb that tells where.',[L]))]);

 /* ---- Topic 12: Similes ---- */
 mo(41,'What Is a Simile?',
  F('B. Write the two things that are compared.',['The baby is as light as a feather. {{baby}} and {{feather}}','Her eyes shine like stars. {{eyes}} and {{stars}}'],1),
  WR('C. Finish the simile: My cat is as soft as',[L]),
  F('D. Finish the similes.',['as bright as the {{sun}}','as quiet as a {{mouse}}'],2));
 mo(42,'As ... As',
  BK(['honey','rock','night','glass','fire','tree']),
  F('B. Finish each simile with a word from the box.',['as sweet as {{honey}}','as hard as a {{rock}}','as dark as {{night}}','as clear as {{glass}}','as hot as {{fire}}','as tall as a {{tree}}'],2),
  CH('C. Circle the best ending.',[['as slow as a',['snail','rocket'],0],['as cold as',['ice','toast'],0],['as busy as a',['bee','sleeping cat'],0]]),
  WR('D. Write your own simile with as ... as.',[L]));
 mo(43,'Picture Similes',
  FP('B. Look at the picture. Finish the simile.',[['rocket','as fast as a {{rocket}}'],['fire','as hot as {{fire}}'],['mountain','as tall as a {{mountain}}'],['mouse','as quiet as a {{mouse}}']],2),
  WR('C. Pick one picture. Write a sentence with its simile.',[L]));
 mo(44,'Like a ...',
  BK(['a rocket','a lion','a statue','a bird','thunder']),
  F('B. Finish each simile with like and a word from the box.',['The boy stood still like {{a statue}}.','Hina sings like {{a bird}}.','The drums boomed like {{thunder}}.','He roared like {{a lion}}.','The plane shot up like {{a rocket}}.'],1),
  CH('C. Is it a simile? Circle.',[['I like chocolate.',1],['She swims like a fish.',0],['We like our teacher.',1]],['simile','not a simile']));
 mo(45,'Like or As?',
  F('B. Write like or as.',['The pond was {{as}} flat as a mirror.','He climbed {{like}} a monkey.','The soup was {{as}} hot as fire.','She danced {{like}} a butterfly.','The road was {{as}} long as a river.'],1),
  WR('C. Write one simile with like and one with as.',[L,L]));
 mo(46,'Two Things Compared',
  CH('B. What does the simile mean? Circle.',[['Ali is as brave as a lion.',['Ali is very brave.','Ali is a lion.'],0],['The room was as cold as ice.',['The room was very cold.','The room was made of ice.'],0],['She ran like the wind.',['She ran very fast.','She was windy.'],0]]),
  F('C. Write the two things that are compared.',['The clouds were like cotton. {{clouds}} and {{cotton}}','The kitten was as soft as silk. {{kitten}} and {{silk}}'],1),
  WR('D. Write your own simile about the moon.',[L]));
 mo(47,'A Winter Poem',
  CH('B. Circle the right answer.',[['What is the fog compared to?',['a grey blanket','a sponge'],0],['What is as wet as a sponge?',['the grass','the chai'],0],['How does the chai make the poet feel?',['warm and loved','cold'],0]]),
  WR('C. Write your own simile about winter.',[L]),
  DR('D. Draw the winter morning.',130));
 mo(48,'Sort the Similes',
  SO('B. Is it a simile? Sort.',['simile','not a simile'],['as white as snow','I like kites','runs like a cheetah','the sky is blue','as cool as ice','she is tall'],[0,1,0,1,0,1]),
  F('C. Finish the similes.',['as sweet as {{honey}}','as tall as a {{tower}}','roared like a {{tiger}}'],3));
 mo(49,'Make It Your Own',
  CH('B. Which simile is more interesting? Circle.',[['',['as cold as ice','as cold as a fridge full of ice cream'],1],['',['as fast as a cheetah chasing its lunch','as fast as fast'],0]]),
  WR('C. Write three new similes about your family.',[L,L,L]));
 mo(50,'My Simile Poem',
  NO('<b>Example: Summer</b><br>The sun is like a hot yellow ball.<br>The road is as hot as a tawa.<br>The mango is as sweet as honey.<br>I feel as lazy as a sleepy cat.'),
  BK(['like','as ... as','bright','hot','cold','soft','loud']),
  NO('<b>Check</b>: ☐ a title ☐ at least two similes ☐ capital letters at the start of each line'));
 addPages(S,'Similes',[
  pg('Similes Warm-up ★','Start here if similes are new. Say each simile aloud and act it out.','Finish well-known similes with support.',
   CN(['lion','feather'],'A <b>simile</b> says something is <b>like</b> something else, or <b>as</b> something <b>as</b> something else.<br>as brave as a lion · as light as a feather','Similes'),
   FP('A. Look at the picture. Finish the simile.',[['lion','as brave as a {{lion}}'],['feather','as light as a {{feather}}'],['snail','as slow as a {{snail}}'],['honeybee','as busy as a {{bee}}']],2),
   CH('B. Circle the word that makes a simile.',[['She sings ___ a bird.',['like','is'],0],['He is as tall ___ a tree.',['as','and'],0]]),
   CH('C. Simile or not? Circle.',[['as cold as ice',0],['a cold drink',1],['swims like a fish',0]],['simile','not a simile'])),
  pg('Similes Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain similes and write original ones.',
   CH('A. True or false? Circle.',[['Every sentence with "like" is a simile.',1],['A simile compares two things.',0],['"as quiet as a mouse" means very noisy.',1],['Similes help us picture what we read.',0]],TF),
   F('B. Explain what each simile means.',['The classroom was like a zoo. → {{The classroom was very noisy.}}','His hands were as cold as ice. → {{His hands were very cold.}}','She is as busy as a bee. → {{She is working very hard.}}'],1),
   F('C. Odd one out. Write the one that is not a simile.',['as soft as silk · like a rocket · I like rice → {{I like rice}}','as tall as a tower · the tree is tall · roars like thunder → {{the tree is tall}}'],1),
   WR('D. Write a simile for a thunderstorm that nobody has used before.',[L,L])),
  pg('Topic Test: Similes (1)','A grown-up reads the instructions and marks the test out of 20.','Check finding and finishing similes.',
   SC(20,10,16),
   CH('1. Simile or not? Circle. (4 marks)',[['as bright as the sun',0],['I like my school.',1],['He eats like a hungry bear.',0],['The bag is heavy.',1]],['simile','not a simile']),
   F('2. Finish the simile. (6 marks)',['as cold as {{ice}}','as quiet as a {{mouse}}','as sweet as {{honey}}','as busy as a {{bee}}','as white as {{snow}}','as brave as a {{lion}}'],3),
   DR('Draw something as tall as a tree. Write the simile under it.',170)),
  pg('Topic Test: Similes (2)','Add up your marks from both pages.','Check like and as, and writing similes.',
   CH('3. Circle like or as. (4 marks)',[['She swims ___ a fish.',['like','as'],0],['The road is as long ___ a snake.',['like','as'],1],['He shouted ___ thunder.',['like','as'],0],['The bread was as hard ___ a rock.',['like','as'],1]]),
   F('4. Write the two things compared. (4 marks)',['The moon is like a silver coin. {{moon}} and {{coin}}','The grass was as green as a parrot. {{grass}} and {{parrot}}'],1),
   WR('5. Write your own simile about the rain. (2 marks)',[L]),
   DR('Draw your simile.',140),
   HOW),
  pg('Word Mat: Similes','Keep this mat on the table. Use similes to make your writing come alive.','Know what similes are and lots of examples.',
   CN(['lion','snail'],'A <b>simile</b> compares two things using <b>like</b> or <b>as ... as</b>.<br>Bilal is as brave as a lion. The bus was as slow as a snail.','Similes'),
   TB([['as brave as a lion','as busy as a bee'],['as light as a feather','as quiet as a mouse'],['as cold as ice','as sweet as honey'],['as white as snow','as bright as the sun'],['as slow as a snail','as hard as a rock']],['as ... as','as ... as']),
   TB([['sings like a bird','runs like the wind'],['shines like stars','sleeps like a log'],['roars like thunder','swims like a fish']],['like','like']),
   NO('<b>Careful</b>: "I like rice" is <b>not</b> a simile. A simile must compare two things.'),
   BK(['simile','compare','like','as ... as','picture','describe']),
   WR('Write your own simile about your best friend.',[L]))]);
});

/* ---- D36: Grade 2 English topics 13 to 15 (Fact and opinion; Book review; Poems about winter).
   Same method as D33 to D35. All passages, poems and reviews are written for the site. ---- */
DEPTH.push(({addPages})=>{const S='g2-english';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const TB=(rows,head)=>{let s='<table style="border-collapse:collapse;margin:0 auto;font-size:16px">';if(head)s+='<tr>'+head.map(h=>`<th style="border:1px solid #9aa;padding:3px 10px;background:#FFF3D1">${h}</th>`).join('')+'</tr>';rows.forEach(r=>{s+='<tr>'+r.map(c=>`<td style="border:1px solid #9aa;padding:3px 10px;text-align:center">${c}</td>`).join('')+'</tr>'});return NO(s+'</table>')};
 const L='______________________________________________';
 const FO=['fact','opinion'];
 const FL=t=>t+L.slice(0,46-t.length);

 /* ---- Topic 13: Fact and opinion ---- */
 mo(51,'What Is a Fact?',
  F('B. Finish each sentence to make a fact.',['A triangle has {{three}} sides.','The capital of Pakistan is {{Islamabad}}.','A year has {{twelve}} months.','Ice is {{cold}}.'],2),
  WR('C. Write one fact and one opinion about your school.',[FL('Fact: '),FL('Opinion: ')]));
 mo(52,'Can You Check It?',
  CH('B. How could you check it? Circle.',[['A cat has whiskers.',['look at a cat','guess'],0],['K2 is in Pakistan.',['look at a map','ask who likes it'],0],['The table is one metre long.',['measure it','smell it'],0]]),
  SO('C. Can you check it? Sort.',['can check','cannot check'],['A spider has eight legs.','Spiders are scary.','Lahore is in Punjab.','Lahore is the nicest city.','A bus has wheels.','Buses are boring.'],[0,1,0,1,0,1]));
 mo(53,'Opinion Words',
  F('B. Write the opinion word in each sentence.',['This is the best park in town. {{best}}','I feel the book was too long. {{feel}}','Dadi makes the yummiest halwa. {{yummiest}}','Cricket is an exciting game. {{exciting}}'],2),
  CH('C. Fact or opinion? Circle.',[['Chess is played on a board.',0],['Chess is the hardest game.',1],['The book has 40 pages.',0],['The book is boring.',1]],FO));
 mo(54,'Picture Facts',
  FP('B. Look at the picture. Finish the fact.',[['giraffe','A giraffe has a long {{neck}}.'],['elephant','An elephant has a long {{trunk}}.'],['fish','A fish lives in {{water}}.'],['owl','Most owls hunt at {{night}}.']],2),
  WR('C. Look at the spider. Write one fact and one opinion.',[FL('Fact: '),FL('Opinion: ')]));
 mo(55,'Sort Them',
  SO('B. Sort these too.',FO,['Snow is cold.','Snow is fun.','A bee makes honey.','Honey is yummy.','Islamabad is the capital.','Islamabad is the prettiest city.'],[0,1,0,1,0,1]),
  WR('D. Write one fact and one opinion about mangoes.',[FL('Fact: '),FL('Opinion: ')]));
 mo(56,'Fact or Opinion About Animals',
  F('B. Write F for fact or O for opinion.',['A camel can live in the desert. {{F}}','Parrots are the best birds. {{O}}','A cow has four legs. {{F}}','Snakes are horrible. {{O}}','A bat can fly. {{F}}','Kittens are the cutest babies. {{O}}'],2),
  WR('C. Write a fact and an opinion about your favourite animal.',[FL('Fact: '),FL('Opinion: ')]));
 mo(57,'A Trip to the Zoo',
  CH('B. Circle the right answer.',[['When did the zoo open?',['in 1872','last Sunday'],0],['What was the best part for the writer?',['the lions','the hippo'],0],['Can we check "A giraffe can be taller than a bus"?',['yes, it is a fact','no, it is an opinion'],0]]),
  F('C. Find in the text.',['one opinion word: {{best}}','three animals: {{lions}}, {{giraffes}}, {{hippo}}'],1),
  WR('D. Write your own opinion about zoos.',[L]));
 mo(58,'Change It',
  CN(['magnifying-glass-tilted-left','thinking-face'],'To change an opinion into a fact, take out the feeling words (best, lovely, boring) and write something you can check.<br>Opinion: Mangoes are the best fruit. Fact: Mangoes grow on trees.','How to change it'),
  CH('B. Which fact goes with the opinion? Circle.',[['Opinion: Cricket is the best game.',['Cricket is played with a bat and ball.','Cricket is fun.'],0],['Opinion: Elephants are amazing.',['Elephants are great.','Elephants are the biggest land animals.'],1],['Opinion: Murree is lovely.',['Murree is in the hills.','Murree is beautiful.'],0],['Opinion: Kites are pretty.',['Kites fly in the wind.','Kites are nice.'],0]]));
 mo(59,'Fact Sums',
  WP('B. More fact sums.',['A triangle has 3 sides. 4 triangles have {{12}} sides.','A hand has 5 fingers. 2 hands have {{10}} fingers.','A year has 12 months. Half a year is {{6}} months.','A bird has 2 wings. 6 birds have {{12}} wings.']),
  CH('C. Fact or opinion? Circle.',[['A day has 24 hours.',0],['Sums are fun.',1],['10 is more than 8.',0],['Maths is easy.',1]],FO));
 mo(60,'Facts and My Opinion',
  WR('More about your animal.',[FL('It eats: ')]),
  SO('Camel facts and opinions. Sort.',FO,['A camel has a hump.','Camels are funny.','Camels can go many days without water.','Camel rides are the best.'],[0,1,0,1]));
 addPages(S,'Fact and opinion',[
  pg('Fact and Opinion Warm-up ★','Start here if fact and opinion is new. Ask: can I check it?','Tell a fact from an opinion with support.',
   CN(['magnifying-glass-tilted-left','thinking-face'],'A <b>fact</b> is true for everyone. You can check it.<br>An <b>opinion</b> is what one person thinks. Other people may not agree.','Fact or opinion'),
   CP('A. Look at the picture. Fact or opinion? Circle.',[['sun','The sun is hot.',0],['banana','Bananas are yummy.',1],['cow','A cow gives us milk.',0],['cat','Cats are the best pets.',1]],FO),
   CH('B. Circle the fact.',[['',['A ball is round.','Balls are fun.'],0],['',['Grass is green.','Grass is pretty.'],0],['',['Red is the best colour.','A ripe tomato is red.'],1]]),
   BK(['best','I think','lovely','yummy']),
   F('C. Finish the opinion with a word from the box.',['Chips are {{yummy}}.','{{I think}} it will be sunny.','The garden is {{lovely}}.','Ammi makes the {{best}} pakoras.'],2)),
  pg('Fact and Opinion Challenge ★★★','Read each question on your own first. A grown-up can help.','Find facts and opinions in a text and explain the difference.',
   PA('Our Trip to Hunza\nHunza is a valley in the north of Pakistan. It has tall mountains all around it. We went there in summer, and it was the most beautiful place I have ever seen. Cherries and apricots grow in Hunza. My brother thinks the apricots are the tastiest fruit in the world. The Karakoram Highway goes through Hunza.'),
   F('A. Find in the text.',['a fact: {{Hunza is a valley in the north of Pakistan.}}','another fact: {{Cherries and apricots grow in Hunza.}}','an opinion: {{It was the most beautiful place I have ever seen.}}','another opinion: {{The apricots are the tastiest fruit in the world.}}'],1),
   CH('B. True or false? Circle.',[['A fact can be checked.',0],['If lots of people agree, an opinion becomes a fact.',1],['"I think" usually shows an opinion.',0],['A fact can have a number in it.',0]],TF),
   F('C. Spot the mistake. Ali sorted these. Write F or O correctly.',['"Lahore has many parks." Ali wrote O. → {{F}}','"Parks are the best places to play." Ali wrote F. → {{O}}'],1)),
  pg('Topic Test: Fact and Opinion (1)','A grown-up reads the instructions and marks the test out of 20.','Check telling facts from opinions.',
   SC(20,10,16),
   CH('1. Fact or opinion? Circle. (6 marks)',[['Karachi is a big city.',0],['Karachi is the best city.',1],['A spider has eight legs.',0],['Spiders are creepy.',1],['Winter comes after autumn.',0],['Winter is the nicest season.',1]],FO),
   F('2. Write the opinion word. (4 marks)',['This is the tastiest biryani. {{tastiest}}','I think it will snow. {{think}}','The film was boring. {{boring}}','What a beautiful kite! {{beautiful}}'],2),
   NO('Tip: ask yourself, can I check it? If yes, it is a fact.'),
   DR('Draw an animal. Write one fact about it.',120)),
  pg('Topic Test: Fact and Opinion (2)','Add up your marks from both pages.','Check sorting and writing facts and opinions.',
   SO('3. Sort. (6 marks)',FO,['A bee has six legs.','Bees are scary.','Milk comes from cows.','Milk is delicious.','A week has seven days.','Weekends are the best.'],[0,1,0,1,0,1]),
   WR('4. Write one fact about the moon. (2 marks)',[L]),
   WR('5. Write your opinion about homework. (2 marks)',[FL('I think ')]),
   DR('Draw something you have an opinion about. Write your opinion under it.',125),
   HOW),
  pg('Word Mat: Fact and Opinion','Keep this mat on the table. Use it when you read and write.','Know what facts and opinions are and how to check them.',
   TB([['fact','true for everyone, can be checked','A week has seven days.'],['opinion','what someone thinks or feels','Sunday is the best day.']],['word','meaning','example']),
   CN(['magnifying-glass-tilted-left','books'],'<b>Check a fact</b>: look in a book · look at a map · count or measure · ask an expert','How to check'),
   TB([['best','worst'],['lovely','horrible'],['boring','exciting'],['I think','I feel'],['tastiest','prettiest']],['opinion words','opinion words']),
   NO('<b>Careful</b>: an opinion does not become a fact because lots of people agree with it.'),
   BK(['fact','opinion','check','prove','agree','true']),
   WR('Write one fact and one opinion about Pakistan.',[FL('Fact: '),FL('Opinion: ')]))]);

 /* ---- Topic 14: Book review ---- */
 mo(61,'What Is a Book Review?',
  MA('B. Match each part of a review to what it tells.',['title','author','my opinion','star rating'],['the name of the book','who wrote it','what I think of it','how much I liked it']),
  WR('C. Write the title of a book you have read.',[L]));
 mo(62,'Parts of a Book',
  CN(['open-book','pencil'],'<b>Front cover</b>: title, author and a picture · <b>Back cover</b>: the blurb · <b>Inside</b>: the contents page and the story','Find your way round a book'),
  CH('B. Where would you look? Circle.',[['to find the title',['front cover','last page'],0],['to read what the book is about',['blurb','page 50'],0],['to find which page a chapter starts on',['contents page','cover picture'],0],['to start reading the story',['page 1','back cover'],0]]),
  WR('C. Look at a book at home. Write its title and author.',[FL('Title: '),FL('Author: ')]));
 mo(63,'Read a Story',
  CH('B. True or false? Circle.',[['The kite was red.',1],['Omar is Zara\'s little brother.',0],['They found the kite on a roof.',1],['The gardener lent them a ladder.',0]],TF),
  WR('C. Which part of the story did you like best? Why?',[L,L]));
 mo(64,'Characters and Setting',
  NO('<b>Characters</b> are the people or animals in a story. The <b>setting</b> is where and when it happens.'),
  SO('B. Character or setting? Sort.',['character','setting'],['Zara','a park','the gardener','a roof','Omar','a windy morning'],[0,1,0,1,0,1]),
  F('C. Describe Zara with two words.',['Zara is {{brave}} and {{kind}}.'],1));
 mo(65,'Review Words',
  CH('B. Circle the word that fits best.',[['The story made me cry. It was',['sad','funny'],0],['I could not stop reading. It was',['exciting','boring'],0],['The jokes were great. It was',['funny','scary'],0],['There was a dark, dark cave. It was',['scary','silly'],0]]),
  WR('C. Write a sentence about a book you like. Use a review word.',[L]));
 mo(66,'Fact or Opinion?',
  NO('A good review has <b>facts</b> about the book (title, author, setting) and <b>opinions</b> (what you liked).'),
  F('B. Write F for fact or O for opinion.',['The story has a kite in it. {{F}}','The ending is wonderful. {{O}}','Zara has a brother. {{F}}','The story is too short. {{O}}'],2),
  WR('C. Write one fact and one opinion about The Lost Kite.',[FL('Fact: '),FL('Opinion: ')]),
  CH('D. Circle the opinion.',[['',['The book has 12 pages.','The pictures are amazing.'],1]]));
 mo(67,'Star Ratings',
  CN(['star','open-book'],'A star rating shows how much you liked a book. More stars means you liked it more.<br>★★★★★ I loved it · ★ I did not like it','Star ratings'),
  CH('B. Which rating matches? Circle.',[['"The best book I have read this year!"',['5 stars','1 star'],0],['"It was okay. Some parts were slow."',['2 stars','5 stars'],0],['"I did not want to finish it."',['1 star','4 stars'],0]]),
  WP('C. Star sums.',['Hira gave 4 stars and Saad gave 5. That is {{9}} stars.','Three children each gave 3 stars. That is {{9}} stars.']),
  WR('D. Rate your favourite book. Colour the stars and say why.',['☆ ☆ ☆ ☆ ☆ because ________________________________']));
 mo(68,'Spoiler Alert',
  CH('B. Spoiler or not? Circle.',[['The story is about a lost puppy.',0],['In the end the puppy comes home.',1],['Read it to find out who wins!',0],['The king was the thief all along.',1]],['not a spoiler','spoiler']),
  WR('C. Write a sentence that makes people want to read The Lost Kite. No spoilers!',[L]),
  NO('<b>Good review starters</b>: You will love ... · Find out what happens when ... · Read it to see if ...'));
 mo(69,'Library Sums',
  WP('B. More library sums.',['The library has 25 storybooks and 15 poem books. That is {{40}} books.','Omar borrows 3 books each week. In 4 weeks he borrows {{12}} books.','A book has 48 pages. Zoya reads 8 pages a day. She finishes in {{6}} days.','20 books are shared between 5 tables. Each table gets {{4}} books.']),
  CH('C. Circle the right answer.',[['Half of 30 pages is',['15 pages','10 pages'],0],['10 more than 35 books is',['45 books','25 books'],0]]));
 mo(70,'My Book Review',
  NO('<b>Checklist</b>: ☐ title and author ☐ what it is about (no spoilers!) ☐ favourite part ☐ a review word ☐ star rating'),
  BK(['funny','exciting','scary','magical','sad','clever']),
  WR('Who would you tell to read it? Why?',[L,L]));
 addPages(S,'Book review',[
  pg('Book Review Warm-up ★','Start here if book reviews are new. Talk about a book you know first.','Know the parts of a book review with support.',
   CN(['open-book','star'],'A <b>book review</b> tells other people about a book: the <b>title</b>, the <b>author</b>, what it is about and <b>what you think</b>.','Book reviews'),
   FP('A. Finish the sentence.',[['open-book','The name of the book is the {{title}}.'],['writing-hand','The {{author}} writes the words.'],['star','5 {{stars}} means I loved it.'],['thinking-face','"It was funny" is my {{opinion}}.']],2),
   CH('B. Circle yes or no.',[['A review tells the title.',0],['A review tells the whole ending.',1],['A review says what you liked.',0]],YN),
   MA('C. Match.',['funny','scary','sad'],['makes you laugh','makes you jump','makes you cry'])),
  pg('Book Review Challenge ★★★','Read each question on your own first. A grown-up can help.','Read a review closely and improve review sentences.',
   PA('Review: The Clever Crow (a Little Takhti review)\nTitle: The Clever Crow. Author: Little Takhti. This story is about a thirsty crow on a hot day. I think it is the cleverest animal story I have read. The pictures are bright and the words are easy to read. I did not like the very short ending. I give it 4 stars.'),
   F('A. Answer the questions.',['Title: {{The Clever Crow}}','How many stars? {{4}}','One thing the reviewer liked: {{the bright pictures}}','One thing the reviewer did not like: {{the short ending}}'],1),
   CH('B. True or false? Circle.',[['A review should tell the ending.',1],['A review can say what you did not like.',0],['A star rating is an opinion.',0],['The author is the person who draws the pictures.',1]],TF),
   F('C. Spot the mistake. This review gives away the ending. Write it again.',['"In the end the crow drinks the water." → {{Read it to find out how the crow gets a drink!}}'],1),
   WR('D. Why did the reviewer give 4 stars and not 5?',[L])),
  pg('Topic Test: Book Review (1)','A grown-up reads the instructions and marks the test out of 20.','Check the parts of a book and a story.',
   SC(20,10,16),
   F('1. Parts of a book. (4 marks)',['name of a book: {{title}}','who writes it: {{author}}','who draws the pictures: {{illustrator}}','text on the back: {{blurb}}'],2),
   PA('Ali and the Mango Tree\nAli wanted a mango from the tall tree in Nana\'s garden. He jumped, but he could not reach. A stick was too short. At last, Nana lifted him onto his shoulders, and Ali picked the biggest mango of all.'),
   CH('2. Circle the right answer. (6 marks)',[['Who is the main character?',['Ali','Nana'],0],['Where is the story set?',['Nana\'s garden','a school'],0],['What is the problem?',['Ali cannot reach the mango','the mango is bad'],0],['What did Ali try first?',['jumping','a ladder'],0],['How is it solved?',['Nana lifts him up','Ali climbs'],0],['Which sentence is a spoiler?',['Nana lifts Ali up at the end.','Ali wants a mango.'],0]])),
  pg('Topic Test: Book Review (2)','Add up your marks from both pages.','Check facts, opinions and writing a review.',
   CH('3. Fact or opinion? Circle. (4 marks)',[['The story is set in a garden.',0],['It is a lovely story.',1],['Ali picks a mango.',0],['Everyone should read it.',1]],FO),
   WR('4. Write a review of Ali and the Mango Tree. (6 marks)',[FL('Title: '),FL('It is about: '),FL('My favourite part: '),FL('My opinion: '),'Stars: ☆ ☆ ☆ ☆ ☆']),
   DR('Draw a cover for the story.',120),
   HOW),
  pg('Word Mat: Book Review','Keep this mat on the table. Use it when you write a review.','Know book words, review words and star ratings.',
   TB([['title','the name of the book'],['author','the person who writes it'],['illustrator','the person who draws the pictures'],['blurb','the text on the back cover'],['character','a person or animal in the story'],['setting','where and when it happens']],['word','meaning']),
   CN(['star','sparkles'],'★★★★★ loved it · ★★★★ very good · ★★★ good · ★★ okay · ★ did not like it','Star ratings'),
   NO('<b>A good review</b>: 1. title and author 2. what it is about 3. favourite part 4. your opinion 5. stars. No spoilers!'),
   BK(['funny','exciting','scary','magical','sad','clever','gripping','gentle']),
   WR('Write a sentence about a book you would give 5 stars.',[L]))]);

 /* ---- Topic 15: Poems about winter ---- */
 mo(71,'What Makes a Poem?',
  F('B. Finish the sentences.',['A group of lines in a poem is a {{verse}}.','Words that end with the same sound {{rhyme}}.','A poem is written in short {{lines}}.'],1),
  MA('C. Match the rhyming words.',['snow','cold','night','rain'],['glow','old','bright','train']));
 mo(72,'Read a Winter Poem',
  CH('B. Circle the right answer.',[['What does the fog hide?',['the road','the moon'],0],['What does the kettle do?',['it sings','it barks'],0],['Which word rhymes with nose?',['toes','feet'],0]]),
  WR('C. Which line do you like best? Copy it.',[L]));
 mo(73,'Rhyming Pairs',
  CN(['snowflake','musical-note'],'Words <b>rhyme</b> when they end with the same sound: snow, glow, blow. Poets often put rhyming words at the ends of lines.','Rhyme'),
  SO('B. Sort the words into rhyming families.',['snow','cold','night'],['glow','gold','light','blow','told','tight'],[0,1,2,0,1,2]),
  CH('C. Circle the word that rhymes.',[['frost',['lost','fog'],0],['shawl',['wall','shoe'],0],['tea',['me','cup'],0],['coat',['boat','hat'],0]]));
 mo(74,'Winter Senses',
  CH('B. Which sense? Circle.',[['the smell of wood smoke',['smell','hear'],0],['the crunch of dry leaves',['hear','taste'],0]]),
  WR('C. What can you hear on a winter night?',[FL('I can hear ')]));
 mo(75,'Winter Describing Words',
  BK(['frosty','misty','chilly','cosy','snowy','woolly']),
  F('B. Use a word from the box.',['a {{woolly}} jumper','a {{misty}} morning','a {{cosy}} quilt','{{snowy}} mountains','a {{chilly}} wind','a {{frosty}} window'],2),
  FP('C. Look at the picture. Write a describing word.',[['snowman','a {{cold}} snowman'],['fire','a {{warm}} fire'],['fog','a {{thick}} fog'],['scarf','a {{soft}} scarf']],2),
  WR('D. Write a sentence about winter with two describing words.',[L]));
 mo(76,'Similes in Poems',
  CH('B. Simile or not? Circle.',[['The ice was as smooth as glass.',0],['I like winter.',1],['The wind howled like a wolf.',0]],['simile','not a simile']),
  WR('C. Finish the simile: The fog was like',[L]));
 mo(77,'Rhythm and Beats',
  CN(['drum','musical-note'],'<b>Rhythm</b> is the beat of a poem. Clap the beats as you read:<br><b>snow</b>-man = 2 beats · <b>win</b>-ter <b>morn</b>-ing = 4 beats','Rhythm'),
  F('B. Clap and count the beats.',['frost: {{1}}','pea-nuts: {{2}}','blan-ket: {{2}}','po-ta-to: {{3}}','um-brel-la: {{3}}','snow-flake: {{2}}'],3),
  CH('C. Which line has 4 beats? Circle.',[['',['Cold wind blows.','Snow on the hill.'],1],['',['Soft warm shawl.','Hot tea for me.'],1],['',['Fog in the lane.','Long cold winter night.'],0]]),
  WR('D. Write a line about snow with 4 beats.',[L]));
 mo(78,'An Acrostic Poem',
  NO('In an <b>acrostic poem</b>, the first letters of the lines spell a word.'),
  WR('B. Write an acrostic poem for SNOW.',[FL('S '),FL('N '),FL('O '),FL('W ')]));
 mo(79,'Poem Sums',
  WP('B. More poem sums.',['A poem has 4 verses with 3 lines each. It has {{12}} lines.','Sara read 9 poems. Ali read 6 more than Sara. Ali read {{15}} poems.','There are 24 children. Half said a poem aloud. {{12}} children said a poem.','A poem has 16 lines in 4 equal verses. Each verse has {{4}} lines.']),
  CH('C. Circle the right answer.',[['3 verses of 5 lines is',['15 lines','8 lines'],0],['20 lines take away 8 lines is',['12 lines','28 lines'],0]]));
 mo(80,'My Winter Poem',
  NO('<b>Plan</b>: pick a title · use your senses · add a simile · try a rhyme at the end of two lines'),
  BK(['fog','frost','shawl','chai','quilt','snow','icy','cosy']),
  WR('Title of my poem:',[L]),
  WR('A simile for my poem:',[L]));
 addPages(S,'Poems about winter',[
  pg('Winter Poems Warm-up ★','Start here if poems are new. Read each line aloud and clap the beats.','Find rhyming words and winter words with support.',
   CN(['snowflake','open-book'],'A <b>poem</b> has short <b>lines</b>. Words at the ends of lines often <b>rhyme</b>: snow, glow.','Poems'),
   FP('A. Look at the picture. Write a rhyming word.',[['snowflake','snow rhymes with {{go}}'],['hot-beverage','cup rhymes with {{up}}'],['cat','cat rhymes with {{hat}}'],['sun','sun rhymes with {{fun}}']],2),
   CH('B. Circle the word that rhymes.',[['cold',['old','hot'],0],['fog',['dog','mist'],0],['hat',['cap','mat'],1]]),
   MA('C. Match the winter words.',['snowman','scarf','chai'],['made of snow','keeps your neck warm','a hot drink'])),
  pg('Winter Poems Challenge ★★★','Read each question on your own first. A grown-up can help.','Find rhyme and similes in a poem and add your own lines.',
   PA('Night Frost (a Little Takhti poem)\nThe moon is out, the sky is clear,\nThe frost creeps in, the cold is near.\nIt paints the grass with silver lace,\nAnd leaves a sparkle in its place.\nBy morning every leaf is white,\nLike sugar sprinkled in the night.'),
   F('A. Answer the questions.',['Two rhyming words: {{clear}} and {{near}}','The simile: {{Like sugar sprinkled in the night}}','The colour of the frosty grass: {{silver}}','How many lines does the poem have? {{6}}'],1),
   CH('B. True or false? Circle.',[['Every poem must rhyme.',1],['In an acrostic poem, the first letters spell a word.',0],['A simile uses like or as.',0]],TF),
   WR('C. Write two more lines for the poem. Make them rhyme.',[L,L])),
  pg('Topic Test: Winter Poems (1)','A grown-up reads the instructions and marks the test out of 20.','Check reading a poem, rhyme and beats.',
   SC(20,10,16),
   PA('Snow Day (a Little Takhti poem)\nThe snow came down while we were asleep,\nIn the garden it lay soft and deep.\nWe built a snowman, round and fat,\nAnd gave him Dada\'s woolly hat.'),
   CH('1. Circle the right answer. (4 marks)',[['When did the snow come?',['while they slept','at lunch'],0],['How was the snow?',['soft and deep','hard and thin'],0],['What did they build?',['a snowman','a house'],0],['Whose hat did they use?',['Dada\'s','Ammi\'s'],0]]),
   F('2. Write a rhyming word. (4 marks)',['asleep rhymes with {{deep}}','fat rhymes with {{hat}}','snow rhymes with {{glow}}','cold rhymes with {{old}}'],2),
   F('3. Count the beats. (2 marks)',['snow-man: {{2}}','win-ter-time: {{3}}'],2)),
  pg('Topic Test: Winter Poems (2)','Add up your marks from both pages.','Check similes, describing words and writing a poem.',
   CH('4. Simile or not? Circle. (4 marks)',[['as white as milk',0],['a white cat',1],['cold like ice',0],['I like snow.',1]],['simile','not a simile']),
   F('5. Write a winter describing word. (2 marks)',['a {{cosy}} quilt','an {{icy}} wind'],2),
   WR('6. Write a two-line winter poem. Make the lines rhyme. (4 marks)',[L,L]),
   DR('Draw a picture for your poem.',140),
   HOW),
  pg('Word Mat: Winter Poems','Keep this mat on the table. Use it when you read and write poems.','Know poem words, rhymes and winter words.',
   TB([['line','one row of a poem'],['verse','a group of lines'],['rhyme','words that end with the same sound'],['rhythm','the beat of a poem'],['simile','compares using like or as'],['acrostic','the first letters spell a word']],['word','meaning']),
   CN(['snowflake','snowman'],'fog, frost, snow, shawl, quilt, chai, peanuts, mittens, icy, chilly, misty, cosy','Winter words'),
   TB([['snow','glow, blow, go'],['cold','old, gold, told'],['night','bright, light, white'],['frost','lost, cost']],['word','rhymes']),
   NO('<b>Use your senses</b>: I see ... · I hear ... · I smell ... · I taste ... · I feel ...'),
   BK(['poem','poet','line','verse','rhyme','rhythm','simile']),
   WR('Write a winter simile.',[L]))]);
});

/* D53: Grade 2 Urdu topics 1 to 4 (واحد جمع؛ مذکر مؤنث؛ متضاد الفاظ؛ فہمِ عبارت).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises and passages written for the site. */
DEPTH.push(({addPages})=>{const S='g2-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'],WJ=['واحد','جمع'],MM=['مذکر','مؤنث'];
 const L='____________________________________________';

 /* ---- Topic 1: واحد جمع ---- */
 mo(1,'جمع بنائیں',
  NO('<b>یاد رکھیں</b><br>ا یا ہ والے لفظ: ے لگتی ہے (لڑکا، لڑکے · کمرہ، کمرے)<br>ی والے لفظ: یاں لگتا ہے (بکری، بکریاں)<br>باقی بہت سے لفظ: یں لگتا ہے (کتاب، کتابیں)<br>کچھ لفظ نہیں بدلتے (پھول، گھر)'),
  BK(['گھوڑے','تتلیاں','جوتے','آنکھیں','غبارے','کرسیاں']),
  FP('تصویر دیکھیں۔ جمع لکھیں۔',[['horse','ایک گھوڑا، دو {{گھوڑے}}'],['butterfly','ایک تتلی، تین {{تتلیاں}}'],['running-shoe','ایک جوتا، دو {{جوتے}}'],['eye','ایک آنکھ، دو {{آنکھیں}}'],['balloon','ایک غبارہ، پانچ {{غبارے}}'],['chair','ایک کرسی، چار {{کرسیاں}}']],3));
 mo(2,'واحد بنائیں',
  BK(['کتاب','بطخ','انڈا','تارا','بکری','روٹی']),
  FP('تصویر دیکھیں۔ واحد لکھیں۔',[['books','کتابیں: ایک {{کتاب}}'],['duck','بطخیں: ایک {{بطخ}}'],['egg','انڈے: ایک {{انڈا}}'],['star','تارے: ایک {{تارا}}'],['goat','بکریاں: ایک {{بکری}}'],['flatbread','روٹیاں: ایک {{روٹی}}']],3),
  MA('جمع کو واحد سے ملائیں۔',['چڑیاں','کمرے','میزیں','ٹوپیاں','پنکھے'],['چڑیا','کمرہ','میز','ٹوپی','پنکھا']));
 mo(3,'صحیح لفظ چنیں',
  CP('تصویر دیکھیں۔ واحد یا جمع پر دائرہ لگائیں۔',[['books','کتابیں',1],['cat','بلی',0],['houses','گھر',1],['red-apple','سیب',0]],WJ),
  F('جمع لکھیں۔',['انڈا ← {{انڈے}}','کرسی ← {{کرسیاں}}'],2,1));
 addPages(S,'واحد جمع',[
  pg('آسان مشق ★: واحد جمع|Singular and Plural Warm-up ★','بڑے کے ساتھ چیزیں گنیں اور ایک اور بہت سے بولیں۔','Trace a plural word, write easy plurals and match, with help.',
   CN(['banana','books'],'ایک کیلا <b>واحد</b> ہے۔ بہت سے کیلے <b>جمع</b> ہیں۔ واحد کا مطلب ایک، جمع کا مطلب ایک سے زیادہ۔','واحد اور جمع'),
   TR('الف۔ لفظ پر لکھیں۔',['کتابیں'],4),
   BK(['انڈے','بلیاں','کیلے']),
   FP('ب۔ تصویر دیکھیں۔ جمع لکھیں۔',[['egg','ایک انڈا، دو {{انڈے}}'],['cat','ایک بلی، دو {{بلیاں}}'],['banana','ایک کیلا، دو {{کیلے}}']],3),
   MA('ج۔ واحد کو جمع سے ملائیں۔',['لڑکا','کرسی','کتاب'],['لڑکے','کرسیاں','کتابیں'])),
  pg('مشکل مشق ★★★: واحد جمع|Singular and Plural Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, spot mistakes and change whole sentences to plural.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['کیلے','انڈے','کتاب'],2],['',['لڑکی','گاڑیاں','کرسی'],1],['',['بستے','گھوڑا','کمرے'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['ہاتھی کی جمع ہاتھیاں ہے۔',1],['دیوار کی جمع دیواریں ہے۔',0],],SG),
   F('ج۔ غلطی ڈھونڈیں۔ جملہ صحیح کر کے لکھیں۔',['میرے پاس تین کتاب ہیں۔ {{میرے پاس تین کتابیں ہیں۔}}','باغ میں دو لڑکا کھیل رہے ہیں۔ {{باغ میں دو لڑکے کھیل رہے ہیں۔}}'],1,1),
   F('د۔ پورا جملہ جمع میں لکھیں۔',['ایک بکری گھاس کھا رہی ہے۔ چار {{بکریاں گھاس کھا رہی ہیں۔}}','ایک بچہ سو رہا ہے۔ دو {{بچے سو رہے ہیں۔}}'],1,1)),
  pg('جانچ: واحد جمع (۱)|Topic Test: Singular and Plural (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check writing plurals from pictures and sorting singular and plural words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   BK(['کیلے','گھوڑے','مچھلیاں','تتلیاں','کتابیں','آنکھیں']),
   FP('۱۔ تصویر دیکھیں۔ جمع لکھیں۔ (۶ نمبر)',[['banana','کیلا: {{کیلے}}'],['horse','گھوڑا: {{گھوڑے}}'],['fish','مچھلی: {{مچھلیاں}}'],['butterfly','تتلی: {{تتلیاں}}'],['books','کتاب: {{کتابیں}}'],['eye','آنکھ: {{آنکھیں}}']],3),
   SO('۲۔ لفظوں کو صحیح خانے میں لکھیں۔ (۴ نمبر)',WJ,['کمرہ','گاڑیاں','بطخ','انڈے'],[0,1,0,1])),
  pg('جانچ: واحد جمع (۲)|Topic Test: Singular and Plural (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check writing singulars, choosing the right word and writing a sentence.',
   F('۳۔ واحد لکھیں۔ (۴ نمبر)',['لڑکیاں: {{لڑکی}}','بستے: {{بستہ}}','میزیں: {{میز}}','پنکھے: {{پنکھا}}'],2,1),
   CH('۴۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['میرے پاس دو ___ ہیں۔',['گڑیا','گڑیاں'],1],['میز پر ایک ___ ہے۔',['کتاب','کتابیں'],0],['آسمان پر بہت سے ___ ہیں۔',['تارا','تارے'],1],['باغ میں تین ___ ہیں۔',['درخت','درختیں'],0]]),
   WR('۵۔ دو جملے لکھیں۔ ہر جملے میں جمع کا ایک لفظ ہو۔ (۲ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: واحد جمع|Word Mat: Singular and Plural','یہ تختی سامنے رکھیں۔ ہر لفظ کی جمع پڑھیں۔','Know the ways Urdu words make their plural, with examples.',
   CN(['banana','books'],'ایک کیلا، بہت سے کیلے۔ ایک کتاب، بہت سی کتابیں۔','واحد اور جمع'),
   NO('<span style="font-size:22px"><b>ا یا ہ سے ے</b>: لڑکا، لڑکے · انڈا، انڈے · کمرہ، کمرے · بستہ، بستے · پنکھا، پنکھے<br><b>ی سے یاں</b>: لڑکی، لڑکیاں · کرسی، کرسیاں · بکری، بکریاں · روٹی، روٹیاں<br><b>یا سے یاں</b>: چڑیا، چڑیاں · گڑیا، گڑیاں<br><b>یں لگائیں</b>: کتاب، کتابیں · میز، میزیں · آنکھ، آنکھیں · بطخ، بطخیں</span>'),
   CN(['tulip','house','deciduous-tree'],'پھول، گھر، درخت، قلم: جمع میں بھی یہی رہتے ہیں۔','نہ بدلنے والے الفاظ'),
   NO('<b>جملوں میں</b><br>ایک لڑکا کھیل رہا ہے۔ تین لڑکے کھیل رہے ہیں۔<br>ایک چڑیا اڑ رہی ہے۔ بہت سی چڑیاں اڑ رہی ہیں۔<br>جمع کے ساتھ "ہیں" آتا ہے، واحد کے ساتھ "ہے"۔'),
   BK(['واحد','جمع','ایک','بہت سے','ہے','ہیں']))]);

 /* ---- Topic 2: مذکر مؤنث ---- */
 mo(4,'مؤنث لکھیں',
  NO('<b>یاد رکھیں</b><br>مذکر: لڑکوں اور نر جانوروں کے لفظ۔ مؤنث: لڑکیوں اور مادہ جانوروں کے لفظ۔<br>بہت سے لفظوں میں ا کی جگہ ی آتی ہے (لڑکا، لڑکی)۔ کچھ میں نی لگتی ہے (شیر، شیرنی)۔'),
  BK(['لڑکی','دادی','شیرنی','گھوڑی','اونٹنی','بکری']),
  FP('تصویر دیکھیں۔ مؤنث لکھیں۔',[['boy','لڑکا: {{لڑکی}}'],['old-man','دادا: {{دادی}}'],['lion','شیر: {{شیرنی}}'],['horse','گھوڑا: {{گھوڑی}}'],['camel','اونٹ: {{اونٹنی}}'],['goat','بکرا: {{بکری}}']],3),
  F('جملہ پورا کریں۔',['مرغا صبح بانگ دیتا ہے۔ {{مرغی}} انڈا دیتی ہے۔','نانا اخبار پڑھ رہے ہیں۔ {{نانی}} چائے پی رہی ہیں۔'],1,1));
 mo(5,'مذکر لکھیں',
  BK(['لڑکا','نانا','ابو','بیل','مرغا','استاد']),
  FP('تصویر دیکھیں۔ مذکر لکھیں۔',[['girl','لڑکی: {{لڑکا}}'],['old-woman','نانی: {{نانا}}'],['woman','امی: {{ابو}}'],['cow','گائے: {{بیل}}'],['chicken','مرغی: {{مرغا}}'],['woman-teacher','استانی: {{استاد}}']],3),
  MA('مؤنث کو مذکر سے ملائیں۔',['ملکہ','خالہ','بہن','شہزادی','ممانی'],['بادشاہ','خالو','بھائی','شہزادہ','ماموں']));
 mo(6,'ترتیب دیں',
  CP('تصویر دیکھیں۔ مذکر یا مؤنث؟',[['boy','لڑکا',0],['girl','لڑکی',1],['old-woman','دادی',1],['lion','شیر',0],['cow','گائے',1],['ox','بیل',0]],MM));
 addPages(S,'مذکر مؤنث',[
  pg('آسان مشق ★: مذکر مؤنث|Masculine and Feminine Warm-up ★','بڑے کے ساتھ گھر کے لوگوں کے نام لیں اور بتائیں: مذکر یا مؤنث؟','Trace a word, write easy feminine forms and match pairs, with help.',
   CN(['boy','girl'],'لڑکا <b>مذکر</b> ہے۔ لڑکی <b>مؤنث</b> ہے۔ لڑکا میں ا ہے، لڑکی میں ی ہے۔','مذکر اور مؤنث'),
   TR('الف۔ لفظ پر لکھیں۔',['لڑکی'],4),
   BK(['دادی','مرغی','بیٹی']),
   FP('ب۔ مؤنث لکھیں۔',[['old-man','دادا، {{دادی}}'],['chicken','مرغا، {{مرغی}}'],['girl','بیٹا، {{بیٹی}}']],3),
   MA('ج۔ جوڑی ملائیں۔',['ابو','بھائی','شیر'],['امی','بہن','شیرنی'])),
  pg('مشکل مشق ★★★: مذکر مؤنث|Masculine and Feminine Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, check facts and change sentences from masculine to feminine.',
   CH('الف۔ کون سا لفظ الگ ہے؟',[['',['لڑکا','بیٹا','نانی'],2],['',['امی','خالہ','چچا'],2],['',['مرغی','گھوڑا','شیرنی'],1],['',['بادشاہ','ملکہ','شہزادی'],0]]),
   CH('ب۔ صحیح یا غلط؟',[['بیل کا مؤنث گائے ہے۔',0],['بادشاہ کا مؤنث ملکہ ہے۔',0],['ماموں کا مؤنث خالہ ہے۔',1]],SG),
   F('ج۔ جملے کو مؤنث میں لکھیں۔',['لڑکا اسکول جاتا ہے۔ {{لڑکی اسکول جاتی ہے۔}}','بھائی کتاب پڑھ رہا ہے۔ {{بہن کتاب پڑھ رہی ہے۔}}','گھوڑا گھاس کھاتا ہے۔ {{گھوڑی گھاس کھاتی ہے۔}}'],1,1)),
  pg('جانچ: مذکر مؤنث (۱)|Topic Test: Masculine and Feminine (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check writing feminine forms from pictures and sorting words.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   BK(['لڑکی','دادی','شیرنی','گھوڑی','بکری','مرغی']),
   FP('۱۔ تصویر دیکھیں۔ مؤنث لکھیں۔ (۶ نمبر)',[['boy','لڑکا: {{لڑکی}}'],['old-man','دادا: {{دادی}}'],['lion','شیر: {{شیرنی}}'],['horse','گھوڑا: {{گھوڑی}}'],['goat','بکرا: {{بکری}}'],['chicken','مرغا: {{مرغی}}']],3),
   SO('۲۔ لفظوں کو صحیح خانے میں لکھیں۔ (۴ نمبر)',MM,['چچا','خالہ','بیٹا','بہن'],[0,1,0,1])),
  pg('جانچ: مذکر مؤنث (۲)|Topic Test: Masculine and Feminine (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check writing masculine forms, choosing the right verb and writing sentences.',
   F('۳۔ مذکر لکھیں۔ (۴ نمبر)',['ملکہ: {{بادشاہ}}','ماں: {{باپ}}','استانی: {{استاد}}','گائے: {{بیل}}'],2,1),
   CH('۴۔ صحیح لفظ چنیں۔ (۴ نمبر)',[['بہن کھانا ___ ہے۔',['کھاتا','کھاتی'],1],['لڑکا دوڑ ___ ہے۔',['رہا','رہی'],0],['گائے دودھ ___ ہے۔',['دیتا','دیتی'],1],['شیر جنگل کا بادشاہ ___ ۔',['ہے','ہیں'],0]]),
   WR('۵۔ ایک جملہ مذکر لفظ سے اور ایک مؤنث لفظ سے لکھیں۔ (۲ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: مذکر مؤنث|Word Mat: Masculine and Feminine','یہ تختی سامنے رکھیں۔ ہر جوڑی پڑھیں۔','Know common Urdu masculine and feminine pairs and the patterns they follow.',
   CN(['boy','girl'],'لڑکا مذکر ہے، لڑکی مؤنث ہے۔','مذکر اور مؤنث'),
   NO('<span style="font-size:22px"><b>ا سے ی</b>: لڑکا، لڑکی · بیٹا، بیٹی · دادا، دادی · نانا، نانی · مرغا، مرغی · گھوڑا، گھوڑی<br><b>نی لگائیں</b>: شیر، شیرنی · اونٹ، اونٹنی · مور، مورنی · ہرن، ہرنی<br><b>الگ الگ لفظ</b>: ابو، امی · باپ، ماں · بھائی، بہن · بیل، گائے · بادشاہ، ملکہ · ماموں، ممانی</span>'),
   CN(['lion','cow'],'شیر دھاڑتا ہے۔ گائے دودھ دیتی ہے۔','جملوں میں'),
   NO('<b>یاد رکھیں</b><br>مذکر کے ساتھ: جاتا ہے، کھاتا ہے، رہا ہے۔<br>مؤنث کے ساتھ: جاتی ہے، کھاتی ہے، رہی ہے۔'),
   BK(['مذکر','مؤنث','نر','مادہ','جوڑی']))]);

 /* ---- Topic 3: متضاد الفاظ ---- */
 mo(7,'الٹ لکھیں',
  BK(['ٹھنڈا','پتلا','بھاری','نرم','تیز','ہار']),
  FP('تصویر دیکھیں۔ متضاد لکھیں۔',[['fire','گرم: {{ٹھنڈا}}'],['elephant','موٹا: {{پتلا}}'],['feather','ہلکا: {{بھاری}}'],['rock','سخت: {{نرم}}'],['turtle','آہستہ: {{تیز}}'],['trophy','جیت: {{ہار}}']],3),
  BK(['غریب','گندا','مشکل','بزدل']),
  F('اور لکھیں۔',['امیر ← {{غریب}}','صاف ← {{گندا}}','آسان ← {{مشکل}}','بہادر ← {{بزدل}}'],2,1));
 mo(8,'جوڑ ملائیں',
  MA('کام کے الفاظ کے متضاد ملائیں۔',['آنا','لینا','سونا','ہنسنا'],['جانا','دینا','جاگنا','رونا']),
  CH('کیا یہ متضاد جوڑی ہے؟',[['امیر، غریب',0],['لمبا، اونچا',1]],HN));
 mo(9,'جملہ مکمل کریں',
  CN(['turtle','rabbit'],'کچھوا آہستہ چلتا ہے۔ خرگوش تیز دوڑتا ہے۔ آہستہ اور تیز ایک دوسرے کے <b>متضاد</b> ہیں۔','متضاد کیا ہے؟'),
  BK(['آہستہ','خالی','شام','مشکل']),
  F('اور جملے مکمل کریں۔',['خرگوش تیز دوڑتا ہے اور کچھوا {{آہستہ}} چلتا ہے۔','گلاس پانی سے بھرا ہے اور جگ {{خالی}} ہے۔','صبح سورج نکلتا ہے اور {{شام}} کو ڈوب جاتا ہے۔','پہلا سوال آسان تھا اور دوسرا {{مشکل}} تھا۔']));
 addPages(S,'متضاد الفاظ',[
  pg('آسان مشق ★: متضاد الفاظ|Opposites Warm-up ★','بڑے کے ساتھ ہر لفظ اور اس کا متضاد بولیں اور کر کے دکھائیں۔','Trace a word, write and match simple opposites, with help.',
   CN(['elephant','mouse'],'ہاتھی بڑا ہے۔ چوہا چھوٹا ہے۔ بڑا اور چھوٹا <b>متضاد</b> ہیں۔','متضاد الفاظ'),
   TR('الف۔ لفظ پر لکھیں۔',['متضاد'],4),
   BK(['رات','ٹھنڈا','نیچے']),
   FP('ب۔ تصویر دیکھیں۔ متضاد لکھیں۔',[['sun','دن، {{رات}}'],['fire','گرم، {{ٹھنڈا}}'],['up-arrow','اوپر، {{نیچے}}']],3),
   MA('ج۔ ملائیں۔',['خوش','اندر','نیا'],['اداس','باہر','پرانا'])),
  pg('مشکل مشق ★★★: متضاد الفاظ|Opposites Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find the odd one out, check facts, fix mistakes and use harder opposites.',
   CH('الف۔ کون سا لفظ الگ ہے؟ (دو الفاظ متضاد ہیں)',[['',['امیر','غریب','لمبا'],2],['',['صاف','گیلا','سوکھا'],0],['',['سچ','میٹھا','جھوٹ'],1]]),
   CH('ب۔ صحیح یا غلط؟',[['دوست کا متضاد دشمن ہے۔',0],['نزدیک کا متضاد پاس ہے۔',1],['شروع کا متضاد ختم ہے۔',0]],SG),
   BK(['ہلکا','بند','ختم']),
   F('ج۔ جملے میں متضاد لفظ لکھیں۔',['تھیلا بھاری ہے، غبارہ {{ہلکا}} ہے۔','دروازہ کھلا ہے، کھڑکی {{بند}} ہے۔','سبق صبح شروع ہوا اور دوپہر کو {{ختم}} ہوا۔'],1,1)),
  pg('جانچ: متضاد الفاظ (۱)|Topic Test: Opposites (1)','بڑے سوال پڑھ کر سنائیں اور ۱۷ میں سے نمبر دیں۔','Check matching and writing opposites.',
   SC('۱۷','۷','۸','۱۲','۱۳','۱۷'),
   MA('۱۔ متضاد سے ملائیں۔ (۶ نمبر)',['دن','گرم','امیر','نیا','آسان','بھرا'],['رات','ٹھنڈا','غریب','پرانا','مشکل','خالی']),
   BK(['پتلا','بھاری','نرم','ہار']),
   FP('۲۔ تصویر دیکھیں۔ متضاد لکھیں۔ (۴ نمبر)',[['elephant','موٹا: {{پتلا}}'],['feather','ہلکا: {{بھاری}}'],['rock','سخت: {{نرم}}'],['trophy','جیت: {{ہار}}']],2)),
  pg('جانچ: متضاد الفاظ (۲)|Topic Test: Opposites (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check using opposites in sentences and spotting opposite pairs.',
   BK(['چھوٹا','ٹھنڈی','کڑوا']),
   F('۳۔ جملے مکمل کریں۔ (۳ نمبر)',['ہاتھی بڑا ہے اور چوہا {{چھوٹا}} ہے۔','چائے گرم ہے اور قلفی {{ٹھنڈی}} ہے۔','آم میٹھا ہے اور کریلا {{کڑوا}} ہے۔'],1,1),
   CH('۴۔ کیا یہ متضاد جوڑی ہے؟ (۴ نمبر)',[['آنا، جانا',0],['بڑا، لمبا',1],['ہنسنا، رونا',0],['صاف، نیا',1]],HN),
   HOW),
  pg('الفاظ کی تختی: متضاد الفاظ|Word Mat: Opposites','یہ تختی سامنے رکھیں۔ ہر جوڑی پڑھیں اور جملے میں بولیں۔','Know common Urdu opposite pairs and use them in sentences.',
   CN(['turtle','rabbit'],'کچھوا آہستہ چلتا ہے، خرگوش تیز دوڑتا ہے۔','متضاد الفاظ'),
   NO('<span style="font-size:22px">دن، رات · گرم، ٹھنڈا · اوپر، نیچے · اندر، باہر · آگے، پیچھے<br>نیا، پرانا · صاف، گندا · امیر، غریب · آسان، مشکل · موٹا، پتلا<br>ہلکا، بھاری · سخت، نرم · بہادر، بزدل · دوست، دشمن · جیت، ہار<br>آنا، جانا · لینا، دینا · سونا، جاگنا · ہنسنا، رونا · اٹھنا، بیٹھنا</span>'),
   CN(['fire','ice'],'آگ گرم ہے۔ برف ٹھنڈی ہے۔','گرم اور ٹھنڈا'),
   NO('<b>جملوں میں</b><br>گلاس بھرا ہے اور جگ خالی ہے۔ &nbsp; پہلا سوال آسان تھا اور دوسرا مشکل تھا۔'),
   BK(['متضاد','الٹ','جوڑی']))]);

 /* ---- Topic 4: فہمِ عبارت ---- */
 mo(10,'عید کا دن',
  F('اور سوالوں کے جواب مکمل جملے میں لکھیں۔',['زینب نے کس کو سلام کیا؟ {{زینب نے امی ابو کو سلام کیا۔}}','سب کس کے گھر گئے؟ {{سب نانی کے گھر گئے۔}}'],1,1),
  MA('عبارت کے لفظ کو اس کے معنی سے ملائیں۔',['عیدی','شیر خرما','مزے دار'],['عید پر ملنے والے پیسے','دودھ اور سویوں کا میٹھا','اچھے ذائقے والا']),
  NO('<b>طریقہ</b>: سوال کے الفاظ سے جواب شروع کریں۔<br>سوال: نانی نے کیا بنایا تھا؟ جواب: نانی نے شیر خرما بنایا تھا۔'));
 mo(11,'صحیح یا غلط',
  CH('اور بتائیں: صحیح یا غلط؟',[['زینب نے امی ابو کو سلام کیا۔',0],['امی نے عیدی دی۔',1],['شیر خرما مزے دار تھا۔',0],['یہ کہانی عید کے دن کی ہے۔',0]],SG),
  CY('کہانی کی ترتیب لکھیں۔',[['dress','زینب نے نئے {{کپڑے}} پہنے۔'],['wrapped-gift','ابو نے {{عیدی}} دی۔'],['house','سب {{نانی}} کے گھر گئے۔']]));
 mo(12,'آپ کی عید',
  CN(['dress','wrapped-gift','crescent-moon'],'عید پر ہم نئے کپڑے پہنتے ہیں، سب سے ملتے ہیں، عیدی لیتے ہیں اور مزے دار کھانے کھاتے ہیں۔','عید کا دن'),
  BK(['نئے کپڑے','عیدی','مہمان','سویاں','چوڑیاں','مہندی']),
  WR('ان سوالوں کے جواب لکھیں۔',['عید پر آپ نے کیا پہنا؟ ______________________________','آپ کس کے گھر گئے؟ ______________________________']),
  DR('اپنی عید کی تصویر بنائیں۔',110));
 addPages(S,'فہمِ عبارت',[
  pg('آسان مشق ★: فہمِ عبارت|Reading Warm-up ★','بڑے عبارت پڑھ کر سنائیں۔ بچہ ہر جملے کے بعد انگلی رکھے۔','Read a short passage with help and answer simple questions.',
   CN(['open-book','magnifying-glass-tilted-left'],'پہلے سوال پڑھیں۔ پھر عبارت پڑھیں۔ جواب کے نیچے لکیر لگائیں۔','عبارت کیسے پڑھیں؟'),
   PA('احمد کی ایک بلی ہے۔ اس کا نام مانو ہے۔ مانو سفید ہے۔ وہ دودھ پیتی ہے اور دھوپ میں سوتی ہے۔'),
   CH('الف۔ صحیح جواب چنیں۔',[['بلی کا نام کیا ہے؟',['مانو','موتی'],0],['مانو کا رنگ کیسا ہے؟',['کالا','سفید'],1],['مانو کیا پیتی ہے؟',['دودھ','چائے'],0],['مانو کہاں سوتی ہے؟',['دھوپ میں','پانی میں'],0]]),
   BK(['بلی','سفید']),
   F('ب۔ جملہ پورا کریں۔',['احمد کی ایک {{بلی}} ہے۔','مانو {{سفید}} ہے۔'],1,1)),
  pg('مشکل مشق ★★★: فہمِ عبارت|Reading Challenge ★★★','عبارت خود پڑھیں۔ سوچ کر جواب دیں۔','Answer questions in full sentences, find clues and explain reasons.',
   PA('اتوار کو ہم چڑیا گھر گئے۔ صبح بہت ٹھنڈ تھی، اس لیے امی نے سب کو سویٹر پہنائے۔ وہاں ہم نے لمبی گردن والا زرافہ دیکھا۔ بندر ایک شاخ سے دوسری شاخ پر کود رہے تھے۔ دوپہر کو ہم نے درخت کے نیچے بیٹھ کر کھانا کھایا۔ شام کو ہم تھک کر گھر واپس آئے۔'),
   F('الف۔ مکمل جملے میں جواب لکھیں۔',['ہم چڑیا گھر کب گئے؟ {{ہم اتوار کو چڑیا گھر گئے۔}}','امی نے سویٹر کیوں پہنائے؟ {{کیونکہ صبح بہت ٹھنڈ تھی۔}}','بندر کیا کر رہے تھے؟ {{بندر ایک شاخ سے دوسری شاخ پر کود رہے تھے۔}}'],1,1),
   CH('ب۔ سوچ کر بتائیں: صحیح یا غلط؟',[['یہ سیر سردیوں میں ہوئی۔',0],['ہم نے رات کو کھانا درخت کے نیچے کھایا۔',1],['سیر کے بعد سب تھکے ہوئے تھے۔',0]],SG),
   WR('ج۔ آپ چڑیا گھر جائیں تو کون سا جانور دیکھنا چاہیں گے؟ کیوں؟',[L])),
  pg('جانچ: فہمِ عبارت (۱)|Topic Test: Reading for Meaning (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading a passage and choosing and writing answers.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   PA('سارہ کی دادی کا گھر گاؤں میں ہے۔ گرمیوں کی چھٹیوں میں سارہ وہاں گئی۔ دادی کے گھر کے پاس آم کا ایک بڑا باغ تھا۔ سارہ نے بکری کو گھاس کھلائی اور مرغیوں کو دانہ ڈالا۔ شام کو دادی نے اسے کہانی سنائی۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['دادی کا گھر کہاں ہے؟',['شہر میں','گاؤں میں'],1],['سارہ کب گئی؟',['گرمیوں کی چھٹیوں میں','عید پر'],0],['گھر کے پاس کس کا باغ تھا؟',['آم کا','سیب کا'],0],['دادی نے شام کو کیا کیا؟',['کہانی سنائی','کھانا پکایا'],0]]),
   F('۲۔ مکمل جملے میں جواب لکھیں۔ (۴ نمبر)',['سارہ نے بکری کو کیا کھلایا؟ {{سارہ نے بکری کو گھاس کھلائی۔}}','سارہ نے مرغیوں کو کیا ڈالا؟ {{سارہ نے مرغیوں کو دانہ ڈالا۔}}'],1,1)),
  pg('جانچ: فہمِ عبارت (۲)|Topic Test: Reading for Meaning (2)','دونوں صفحوں کے نمبر جمع کریں۔ عبارت پچھلے صفحے پر ہے۔','Check true or false, word meanings and writing about the passage.',
   CH('۳۔ صحیح یا غلط؟ (۴ نمبر)',[['سارہ اپنی نانی کے گھر گئی۔',1],['باغ بڑا تھا۔',0],['سارہ نے مرغیوں کو دانہ ڈالا۔',0],['دادی نے صبح کہانی سنائی۔',1]],SG),
   MA('۴۔ لفظ کو معنی سے ملائیں۔ (۳ نمبر)',['گاؤں','باغ','دانہ'],['چھوٹی بستی','بہت سے درختوں کی جگہ','پرندوں کا کھانا']),
   WR('۵۔ آپ چھٹیوں میں کہاں جانا چاہتے ہیں اور کیوں؟ (۳ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: فہمِ عبارت|Word Mat: Reading for Meaning','یہ تختی سامنے رکھیں۔ عبارت پڑھتے وقت اس سے مدد لیں۔','Know question words and the steps for answering in full sentences.',
   CN(['open-book','pencil'],'۱۔ سوال پڑھیں۔ ۲۔ عبارت پڑھیں۔ ۳۔ جواب کے نیچے لکیر لگائیں۔ ۴۔ سوال کے الفاظ سے مکمل جملہ لکھیں۔','جواب لکھنے کے چار قدم'),
   NO('<span style="font-size:22px"><b>سوالیہ الفاظ</b><br>کون؟ (شخص یا جانور) · کیا؟ (چیز یا کام) · کب؟ (وقت)<br>کہاں؟ (جگہ) · کیوں؟ (وجہ) · کیسے؟ (طریقہ) · کتنے؟ (گنتی)</span>'),
   NO('<b>مثال</b><br>سوال: سارہ کب گئی؟<br>جواب: سارہ گرمیوں کی چھٹیوں میں گئی۔'),
   NO('<b>یاد رکھیں</b><br>"کیوں" کا جواب اکثر "کیونکہ" سے شروع ہوتا ہے۔<br>ہر جملے کے آخر میں ختمہ (۔) لگائیں۔'),
   BK(['عبارت','سوال','جواب','مکمل جملہ','کون','کیا','کب','کہاں','کیوں']))]);
});

/* D54: Grade 2 Urdu topics 5 to 8 (نظم: ایک گائے اور بکری؛ جملے اور کہانی؛ ہم آواز الفاظ؛ حروفِ تہجی کی ترتیب).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Poem lines are from Allama Iqbal's "Aik Gaye aur Bakri" (Bang-e-Dra); all exercises, rhymes and stories written for the site. */
DEPTH.push(({addPages})=>{const S='g2-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'];
 const L='____________________________________________';
 const ABC='ا ب پ ت ٹ ث ج چ ح خ د ڈ ذ ر ڑ ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ہ ء ی ے';

 /* ---- Topic 5: نظم: ایک گائے اور بکری ---- */
 mo(13,'نظم پڑھیں',
  PA('تھے اناروں کے بے شمار درخت\nاور پیپل کے سایہ دار درخت\n\nٹھنڈی ٹھنڈی ہوائیں آتی تھیں\nطائروں کی صدائیں آتی تھیں'));
 mo(14,'معنی',
  MA('اور الفاظ کو معنی سے ملائیں۔',['طائر','صدا','بے شمار','سایہ دار'],['پرندہ','آواز','بہت زیادہ','چھاؤں والا']),
  BK(['چراگاہ','ندی','پرندے']),
  F('جملہ پورا کریں۔',['گائے {{چراگاہ}} میں گھاس چر رہی ہے۔','{{ندی}} کا پانی صاف ہے۔','درخت پر {{پرندے}} گا رہے ہیں۔'],1,1));
 mo(15,'ہم قافیہ',
  NO('<b>قافیہ</b>: شعر کے دونوں مصرعوں کے آخر میں ملتی آواز والے الفاظ۔ کہیں اور زمیں، بیاں اور رواں۔'),
  BK(['رات','شام','گل','چور']),
  F('ہم قافیہ لفظ لکھیں۔',['بات: {{رات}}','آم: {{شام}}','دل: {{گل}}','مور: {{چور}}'],2,1));
 addPages(S,'نظم: ایک گائے اور بکری',[
  pg('آسان مشق ★: ایک گائے اور بکری|Poem Warm-up ★','بڑے نظم کے پہلے دو شعر پڑھ کر سنائیں۔ بچہ ساتھ دہرائے۔','Name the animals and things in the poem, trace a word and match easy rhymes.',
   CN(['cow','goat'],'یہ نظم <b>علامہ محمد اقبال</b> نے لکھی ہے۔ اس میں ایک گائے اور ایک بکری آپس میں باتیں کرتی ہیں۔','نظم کی کہانی'),
   TR('الف۔ لفظ پر لکھیں۔',['بکری'],4),
   BK(['گائے','بکری','درخت','ندی','پرندہ','گھاس']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['cow','یہ {{گائے}} ہے۔'],['goat','یہ {{بکری}} ہے۔'],['deciduous-tree','یہ {{درخت}} ہے۔'],['water-wave','یہ {{ندی}} ہے۔'],['bird','یہ {{پرندہ}} ہے۔'],['herb','یہ {{گھاس}} ہے۔']],3)),
  pg('مشکل مشق ★★★: ایک گائے اور بکری|Poem Challenge ★★★','کہانی خود پڑھیں۔ سوچ کر جواب دیں۔','Understand the story and lesson of the poem, explain reasons and give an opinion.',
   PA('نظم میں ایک بکری چرتے چرتے ندی کے پاس آتی ہے اور ایک گائے کو دیکھتی ہے۔ گائے شکایت کرتی ہے کہ آدمی اس کا دودھ لیتا ہے مگر اس کا خیال نہیں رکھتا۔ بکری کہتی ہے کہ آدمی ہمیں ہری گھاس، پانی اور رہنے کی جگہ دیتا ہے، اس لیے ہمیں شکر گزار ہونا چاہیے۔ گائے بکری کی بات سن کر شرمندہ ہوتی ہے۔ آخر میں اقبال لکھتے ہیں:\n\nیوں تو چھوٹی ہے ذات بکری کی\nدل کو لگتی ہے بات بکری کی'),
   CH('الف۔ صحیح یا غلط؟',[['گائے آدمی سے خوش تھی۔',1],['بکری نے شکر کرنے کی بات کی۔',0]],SG),
   F('ب۔ جواب لکھیں۔',['بکری کے خیال میں آدمی ہمیں کیا دیتا ہے؟ {{گھاس، پانی اور جگہ}}','"دل کو لگتی ہے بات بکری کی" کا کیا مطلب ہے؟ {{بات اچھی ہے۔}}'],1,1),
   WR('ج۔ آپ کس کے شکر گزار ہیں؟ کیوں؟',[L])),
  pg('جانچ: ایک گائے اور بکری (۱)|Topic Test: A Cow and a Goat (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check reading the poem, answering questions and knowing word meanings.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   PA('اک چراگہ ہری بھری تھی کہیں\nتھی سراپا بہار جس کی زمیں\nکیا سماں اس بہار کا ہو بیاں\nہر طرف صاف ندیاں تھیں رواں'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['چراگاہ کیسی تھی؟',['ہری بھری','سوکھی'],0],['ہر طرف کیا رواں تھیں؟',['ندیاں','ہوائیں'],0],['ندیوں کا پانی کیسا تھا؟',['صاف','گندا'],0],['یہ نظم کس نے لکھی؟',['علامہ اقبال','اسماعیل میرٹھی'],0]]),
   MA('۲۔ لفظ کو معنی سے ملائیں۔ (۴ نمبر)',['چراگاہ','ندی','طائر','صدا'],['گھاس کا میدان','چھوٹا دریا','پرندہ','آواز'])),
  pg('جانچ: ایک گائے اور بکری (۲)|Topic Test: A Cow and a Goat (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check rhymes, opposites, the story of the poem and its lesson.',
   F('۳۔ ہم قافیہ لفظ لکھیں۔ (۴ نمبر)',['کہیں: {{زمیں}}','بیاں: {{رواں}}','رات: {{بات}}','آم: {{شام}}'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۳ نمبر)',[['چراگاہ میں پیپل کے درخت تھے۔',0],['ہوائیں گرم تھیں۔',1],['بکری نے شکر کرنے کا سبق دیا۔',0]],SG),
   F('۵۔ متضاد لکھیں۔ (۲ نمبر)',['ٹھنڈی ہوا ← {{گرم}} ہوا','ہری بھری زمین ← {{سوکھی}} زمین'],2,1),
   WR('۶۔ اس نظم سے ہمیں کیا سبق ملتا ہے؟ (۳ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: ایک گائے اور بکری|Word Mat: A Cow and a Goat','یہ تختی سامنے رکھیں۔ نظم پڑھتے وقت مشکل الفاظ کے معنی دیکھیں۔','Know the poet, new words, rhymes and the lesson of the poem.',
   CN(['cow','goat','deciduous-tree'],'شاعر: علامہ محمد اقبال۔ ایک ہری بھری چراگاہ میں گائے اور بکری کی باتیں۔','ایک گائے اور بکری'),
   NO('<span style="font-size:22px"><b>مشکل الفاظ</b><br>چراگاہ: گھاس کا میدان · سراپا: پوری طرح · بہار: پھولوں کا موسم<br>سماں: منظر · بیاں: بیان کرنا · ندی: چھوٹا دریا · رواں: بہتا ہوا<br>بے شمار: بہت زیادہ · سایہ دار: چھاؤں والا · طائر: پرندہ · صدا: آواز</span>'),
   NO('<b>ہم قافیہ</b>: کہیں، زمیں · بیاں، رواں<br><b>سبق</b>: جو ہمیں کچھ دیتا ہے، ہمیں اس کا شکر گزار ہونا چاہیے۔ شکایت کے بجائے شکر کریں۔'),
   CN(['water-wave','bird'],'صاف ندیاں بہتی تھیں اور پرندے گاتے تھے۔','چراگاہ کا منظر'),
   BK(['نظم','شاعر','شعر','مصرع','قافیہ','سبق']))]);

 /* ---- Topic 6: جملے اور کہانی ---- */
 mo(16,'جملے بنائیں',
  BK(['دودھ','گیند','اڑ','کتاب','گھاس','پانی']),
  FP('تصویر دیکھیں۔ جملہ پورا کریں۔',[['cat','بلی {{دودھ}} پی رہی ہے۔'],['soccer-ball','لڑکا {{گیند}} سے کھیل رہا ہے۔'],['bird','چڑیا {{اڑ}} رہی ہے۔'],['open-book','سارہ {{کتاب}} پڑھ رہی ہے۔'],['goat','بکری {{گھاس}} کھا رہی ہے۔'],['fish','مچھلی {{پانی}} میں رہتی ہے۔']],3),
  CH('کیا یہ پورا جملہ ہے؟',[['میں روز اسکول جاتا ہوں۔',0],['لال گیند',1]],HN));
 mo(17,'ترتیب دیں',
  NO('<b>طریقہ</b>: پہلے کرنے والا (کون؟)، پھر کیا یا کہاں، آخر میں کام۔ مثال: علی / کھانا / کھاتا ہے۔'),
  F('اور جملے ترتیب دیں۔',['پی / دودھ / رہی ہے / بلی ← {{بلی دودھ پی رہی ہے۔}}','ہیں / پھول / میں / باغ ← {{باغ میں پھول ہیں۔}}','پڑھتی / سارہ / کتاب / ہے ← {{سارہ کتاب پڑھتی ہے۔}}','آسمان / ہے / نیلا ← {{آسمان نیلا ہے۔}}'],1,1),
  F('کہانی کے جملوں کو ترتیب سے نمبر دیں۔',['علی نے بستہ اٹھایا اور اسکول گیا۔ {{۳}}','علی صبح سویرے اٹھا۔ {{۱}}','اس نے منہ ہاتھ دھو کر ناشتا کیا۔ {{۲}}'],1,1));
 mo(18,'تصویری کہانی',
  NO('<b>کہانی کے تین حصے</b>: شروع، درمیان اور آخر۔ پہلے، پھر، آخر میں سے جملے جوڑیں۔'),
  CY('تصویریں دیکھیں۔ خالی جگہ پُر کریں۔',[['soccer-ball','پہلے دوست پارک میں {{گیند}} سے کھیلے۔'],['cloud-with-rain','پھر {{بارش}} شروع ہو گئی۔'],['house','آخر میں سب دوڑ کر {{گھر}} گئے۔']]));
 addPages(S,'جملے اور کہانی',[
  pg('آسان مشق ★: جملے اور کہانی|Sentences Warm-up ★','بڑے کے ساتھ تصویر دیکھ کر ایک جملہ بولیں، پھر لکھیں۔','Trace a sentence, complete picture sentences and order three words, with help.',
   CN(['cat','glass-of-milk'],'بلی دودھ پیتی ہے۔ یہ ایک <b>جملہ</b> ہے۔ اس سے پوری بات سمجھ آتی ہے۔','جملہ'),
   TR('الف۔ جملے پر لکھیں۔',['جملہ'],4),
   BK(['کھاتا','سوتا','پیتی']),
   FP('ب۔ تصویر دیکھیں۔ جملہ پورا کریں۔',[['dog','کتا ہڈی {{کھاتا}} ہے۔'],['bed','بچہ بستر پر {{سوتا}} ہے۔'],['cow','گائے پانی {{پیتی}} ہے۔']],3),
   F('ج۔ ترتیب دے کر جملہ لکھیں۔',['ہے / گھر / یہ ← {{یہ گھر ہے۔}}','ہے / لال / سیب ← {{سیب لال ہے۔}}'],2,1)),
  pg('مشکل مشق ★★★: جملے اور کہانی|Sentences Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Fix mistakes in sentences, join sentences and finish a story.',
   F('الف۔ غلطی ڈھونڈیں۔ جملہ صحیح کر کے لکھیں۔',['لڑکی اسکول جاتا ہے۔ {{لڑکی اسکول جاتی ہے۔}}','بچے باغ میں کھیل رہا ہے۔ {{بچے باغ میں کھیل رہے ہیں۔}}','میں کل بازار جاؤں گا تھا۔ {{میں کل بازار جاؤں گا۔}}'],1,1),
   BK(['اور','لیکن','کیونکہ']),
   F('ب۔ دو جملے جوڑیں۔',['میں نے کھانا کھایا۔ میں نے پانی پیا۔ میں نے کھانا کھایا {{اور}} پانی پیا۔','بارش ہو رہی تھی۔ ہم باہر نہیں گئے۔ ہم باہر نہیں گئے {{کیونکہ}} بارش ہو رہی تھی۔','میں دوڑا۔ بس نکل گئی۔ میں دوڑا {{لیکن}} بس نکل گئی۔'],1,1),
   PA('حامد کی پتنگ درخت میں پھنس گئی۔ وہ بہت اداس ہوا۔ اس کا دوست زید آیا۔'),
   WR('ج۔ کہانی کا آخر لکھیں۔ زید نے کیا کیا؟',[L,L])),
  pg('جانچ: جملے اور کہانی (۱)|Topic Test: Sentences and Stories (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check completing sentences from pictures and putting words in order.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   BK(['دودھ','اڑ','گھاس','پانی']),
   FP('۱۔ تصویر دیکھیں۔ جملہ پورا کریں۔ (۴ نمبر)',[['cat','بلی {{دودھ}} پیتی ہے۔'],['bird','چڑیا {{اڑ}} رہی ہے۔'],['cow','گائے {{گھاس}} کھاتی ہے۔'],['fish','مچھلی {{پانی}} میں تیرتی ہے۔']],2),
   F('۲۔ ترتیب دے کر جملہ لکھیں۔ (۴ نمبر، ہر جملے کے ۲)',['کھیلتے / ہم / ہیں / کرکٹ ← {{ہم کرکٹ کھیلتے ہیں۔}}','ہے / بہت / بڑا / ہاتھی ← {{ہاتھی بہت بڑا ہے۔}}'],1,1),
   CH('۳۔ کیا یہ پورا جملہ ہے؟ (۲ نمبر)',[['آج موسم اچھا ہے۔',0],['نیلا آسمان',1]],HN)),
  pg('جانچ: جملے اور کہانی (۲)|Topic Test: Sentences and Stories (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check spotting whole sentences, story order and writing a short story.',
   CH('۴۔ کیا یہ پورا جملہ ہے؟ (۲ نمبر)',[['ابو دفتر گئے۔',0],['میری بلی کا',1]],HN),
   F('۵۔ کہانی کے جملوں کو ترتیب سے نمبر دیں۔ (۳ نمبر)',['پودا بڑا ہو گیا اور اس پر پھول آئے۔ {{۳}}','سارہ نے گملے میں بیج بویا۔ {{۱}}','وہ روز پودے کو پانی دیتی تھی۔ {{۲}}'],1,1),
   WR('۶۔ "میرا اتوار" پر تین جملے لکھیں۔ پہلے، پھر اور آخر میں استعمال کریں۔ (۳ نمبر)',[L,L,L]),
   HOW),
  pg('الفاظ کی تختی: جملے اور کہانی|Word Mat: Sentences and Stories','یہ تختی سامنے رکھیں۔ جملہ یا کہانی لکھتے وقت اس سے مدد لیں۔','Know what makes a sentence, the parts of a story and joining words.',
   CN(['writing-hand','open-book'],'جملہ پوری بات بتاتا ہے اور اس کے آخر میں ختمہ (۔) آتا ہے۔ بہت سے جملے مل کر کہانی بناتے ہیں۔','جملہ اور کہانی'),
   NO('<span style="font-size:22px"><b>جملے کی ترتیب</b>: کون؟ + کیا یا کہاں؟ + کام<br>علی + سیب + کھاتا ہے۔ &nbsp; سارہ + اسکول + جاتی ہے۔<br><b>علامتیں</b>: ختمہ (۔) · سوالیہ نشان (؟) · سکتہ (،)</span>'),
   NO('<b>کہانی کے حصے</b><br>شروع: کون؟ کہاں؟ کب؟ &nbsp; درمیان: کیا ہوا؟ &nbsp; آخر: کیسے ختم ہوئی؟ سبق کیا ہے؟'),
   NO('<b>جوڑنے والے الفاظ</b>: اور · لیکن · کیونکہ · پھر · پہلے · آخر میں · ایک دن · اچانک'),
   BK(['جملہ','کہانی','ترتیب','شروع','درمیان','آخر']))]);

 /* ---- Topic 7: ہم آواز الفاظ ---- */
 mo(19,'ہم آواز ملائیں',
  NO('<b>ہم آواز الفاظ</b> وہ الفاظ ہیں جن کی آخری آواز ایک جیسی ہو۔ جیسے: رات، بات، سات · آم، شام، کام۔'),
  BK(['شام','لال','چائے','نانی','ریل','گلاب']),
  FP('تصویر دیکھیں۔ ہم آواز لفظ لکھیں۔',[['mango','آم: {{شام}}'],['red-circle','بال: {{لال}}'],['cow','گائے: {{چائے}}'],['droplet','پانی: {{نانی}}'],['locomotive','کھیل: {{ریل}}'],['books','کتاب: {{گلاب}}']],3));
 mo(20,'ہم آواز لکھیں',
  SO('ہم آواز الفاظ کو صحیح خانے میں لکھیں۔',['ات: رات','ام: آم','ال: بال'],['بات','کام','سال','سات','نام','جال'],[0,1,2,0,1,2]),
  BK(['سر','جوتا','تیز','کھانا']),
  F('اور ہم آواز لفظ لکھیں۔',['گھر ← {{سر}}','طوطا ← {{جوتا}}','میز ← {{تیز}}','دانہ ← {{کھانا}}'],2,1));
 mo(21,'نظم بنائیں',
  CN(['crescent-moon','star'],'رات ہوئی تو چاند آیا<br>تاروں کو بھی ساتھ لایا<br>(آیا اور لایا ہم آواز ہیں)','ہم آواز الفاظ سے نظم'),
  BK(['کام','ہم','کلی']),
  F('مصرع پورا کریں۔',['شام ہوئی تو کھایا آم / پھر ہم نے کیا اپنا {{کام}}','بارش آئی چھم چھم چھم / بھیگ گئے سب کے سب {{ہم}}','بلی بیٹھی گلی میں / چھپ گئی پھول کی {{کلی}} میں'],1,1),
  WR('اب "نانی" اور "کہانی" سے دو مصرعے لکھیں۔',['__________________ نانی / __________________ کہانی']));
 addPages(S,'ہم آواز الفاظ',[
  pg('آسان مشق ★: ہم آواز الفاظ|Rhyming Words Warm-up ★','بڑے دو لفظ بولیں۔ ہم آواز ہوں تو بچہ تالی بجائے۔','Hear rhymes, trace a word and match easy rhyming pairs, with help.',
   CN(['cow','teacup-without-handle'],'گائے اور چائے کی آخری آواز ایک جیسی ہے۔ یہ <b>ہم آواز</b> ہیں۔','ہم آواز'),
   TR('الف۔ لفظ پر لکھیں۔',['رات بات'],3),
   BK(['بات','شام','چور']),
   FP('ب۔ تصویر دیکھیں۔ ہم آواز لفظ لکھیں۔',[['crescent-moon','رات، {{بات}}'],['mango','آم، {{شام}}'],['bird','مور، {{چور}}']],3),
   MA('ج۔ ہم آواز ملائیں۔',['دل','پانی','بال'],['گل','نانی','لال'])),
  pg('مشکل مشق ★★★: ہم آواز الفاظ|Rhyming Words Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Find odd ones out, check rhymes and write a short rhyme of your own.',
   CH('الف۔ کون سا لفظ ہم آواز نہیں؟',[['',['کھانا','گانا','گھوڑا'],2],['',['روٹی','موٹی','بلی'],2],['',['جال','گال','میز'],2],['',['ریل','تیل','گاڑی'],2]]),
   CH('ب۔ کیا یہ ہم آواز ہیں؟',[['کتاب، جواب',0],['سورج، چاند',1]],HN),
   F('ج۔ نظم میں غلط لفظ ڈھونڈیں اور ہم آواز لفظ لکھیں۔',['چڑیا بولی چوں چوں چوں / دانہ دو، میں بھوکی تھی ← آخری لفظ کی جگہ {{ہوں}}'],1,1),
   WR('د۔ اپنی دو مصرعوں کی نظم لکھیں۔ آخر میں ہم آواز الفاظ ہوں۔',[L,L])),
  pg('جانچ: ہم آواز الفاظ (۱)|Topic Test: Rhyming Words (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check matching rhymes and writing rhymes for pictures.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   MA('۱۔ ہم آواز ملائیں۔ (۶ نمبر)',['رات','آم','دل','مور','پانی','میز'],['بات','شام','گل','چور','نانی','تیز']),
   BK(['چائے','لال','ریل','گلاب']),
   FP('۲۔ تصویر دیکھیں۔ ہم آواز لفظ لکھیں۔ (۴ نمبر)',[['cow','گائے: {{چائے}}'],['red-circle','بال: {{لال}}'],['locomotive','تیل: {{ریل}}'],['books','کتاب: {{گلاب}}']],2)),
  pg('جانچ: ہم آواز الفاظ (۲)|Topic Test: Rhyming Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check finishing rhyming lines, odd ones out and writing a rhyme.',
   BK(['آیا','کام']),
   F('۳۔ مصرع پورا کریں۔ (۲ نمبر)',['رات ہوئی تو چاند آیا / تاروں کو بھی ساتھ {{لایا}}','شام ہوئی تو کھایا آم / پھر ہم نے کیا اپنا {{کام}}'],1,1),
   CH('۴۔ کون سا لفظ ہم آواز نہیں؟ (۳ نمبر)',[['',['سر','گھر','آم'],2],['',['چوٹی','روٹی','بکری'],2],['',['ساڑی','گاڑی','کتا'],2]]),
   WR('۵۔ "سال" کا ایک ہم آواز لفظ لکھیں۔ (۱ نمبر)',['______________']),
   HOW),
  pg('الفاظ کی تختی: ہم آواز الفاظ|Word Mat: Rhyming Words','یہ تختی سامنے رکھیں۔ نظم بناتے وقت یہاں سے ہم آواز الفاظ چنیں۔','Know families of Urdu rhyming words to use in rhymes.',
   CN(['mango','sunset'],'آم اور شام کی آخری آواز ایک جیسی ہے۔','ہم آواز الفاظ'),
   NO('<span style="font-size:22px"><b>ات</b>: رات، بات، سات · <b>ام</b>: آم، شام، کام، نام<br><b>ال</b>: بال، لال، سال، جال، گال · <b>ور</b>: مور، چور، شور، زور<br><b>انی</b>: پانی، نانی، رانی، کہانی · <b>انا</b>: کھانا، گانا، نانا، دانہ<br><b>یل</b>: ریل، تیل، کھیل، بیل · <b>وٹی</b>: روٹی، چوٹی، موٹی، چھوٹی<br><b>اب</b>: کتاب، گلاب، جواب · <b>ائے</b>: گائے، چائے</span>'),
   NO('<b>یاد رکھیں</b><br>نظم کے مصرعوں کے آخر میں ہم آواز الفاظ آتے ہیں۔ انہیں <b>قافیہ</b> کہتے ہیں۔'),
   BK(['ہم آواز','قافیہ','نظم','مصرع']))]);

 /* ---- Topic 8: حروفِ تہجی کی ترتیب ---- */
 mo(22,'ترتیب دیں',
  NO('<b>اردو حروفِ تہجی</b><br><span style="font-size:24px">'+ABC+'</span>'),
  F('خالی جگہ میں اگلا حرف لکھیں۔',['ا، ب، {{پ}}، ت','ج، {{چ}}، ح، خ','د، ڈ، {{ذ}}، ر','س، {{ش}}، ص، ض','ک، {{گ}}، ل، م','م، ن، {{و}}، ہ'],3,1),
  F('اور لفظوں کو ترتیب سے لکھیں۔',['گائے، انار، بلی ← {{انار، بلی، گائے}}','مور، چڑیا، طوطا ← {{چڑیا، طوطا، مور}}','روٹی، پانی، دودھ ← {{پانی، دودھ، روٹی}}','ہاتھی، شیر، ٹوپی ← {{ٹوپی، شیر، ہاتھی}}'],1,1));
 mo(23,'پہلا حرف',
  CH('اور بتائیں: کون سا لفظ پہلے آئے گا؟',[['',['سیب','جوتا'],1],['',['کرسی','پنکھا'],1]]),
  BK(['ب','گ','م','ک','ط','ہ']),
  FP('تصویر دیکھیں۔ پہلا حرف لکھیں۔',[['cat','بلی: {{ب}}'],['cow','گائے: {{گ}}'],['fish','مچھلی: {{م}}'],['books','کتاب: {{ک}}'],['parrot','طوطا: {{ط}}'],['elephant','ہاتھی: {{ہ}}']],3));
 mo(24,'لغت',
  CN(['open-book','magnifying-glass-tilted-left'],'<b>لغت</b> میں الفاظ حروفِ تہجی کی ترتیب سے لکھے ہوتے ہیں۔ لفظ کا پہلا حرف دیکھیں اور اسی حرف کے حصے میں تلاش کریں۔','لغت کیسے دیکھیں؟'),
  MA('لفظ کو معنی سے ملائیں۔',['چمن','سفر','دریا','آسمان'],['باغ','ایک جگہ سے دوسری جگہ جانا','بڑی ندی','اوپر نیلا پھیلاؤ']),
  CH('لغت میں کون سا لفظ پہلے ملے گا؟',[['',['دوست','باغ'],1],['',['قلم','تتلی'],1]]));
 addPages(S,'حروفِ تہجی کی ترتیب',[
  pg('آسان مشق ★: حروفِ تہجی کی ترتیب|Alphabetical Order Warm-up ★','بڑے کے ساتھ حروفِ تہجی گا کر پڑھیں اور ہر حرف پر انگلی رکھیں۔','Say the alphabet, trace letters, fill missing letters and order two words, with help.',
   NO('<span style="font-size:24px">'+ABC+'</span>'),
   TR('الف۔ حروف پر لکھیں۔',['ترتیب'],4),
   F('ب۔ بیچ کا حرف لکھیں۔',['ا، {{ب}}، پ','ت، {{ٹ}}، ث','ج، {{چ}}، ح','د، {{ڈ}}، ذ','س، {{ش}}، ص','ک، {{گ}}، ل'],3,1),
   CH('ج۔ کون سا لفظ پہلے آئے گا؟',[['',['انار','سیب'],0],['',['بلی','مچھلی'],0],['',['ہاتھی','کتا'],1]])),
  pg('مشکل مشق ★★★: حروفِ تہجی کی ترتیب|Alphabetical Order Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Order four words, use the second letter, and spot mistakes in alphabetical lists.',
   F('الف۔ چار لفظوں کو ترتیب سے لکھیں۔',['کتاب، جوتا، نل، سیب ← {{جوتا، سیب، کتاب، نل}}','یاد، دن، الو، شہر ← {{الو، دن، شہر، یاد}}'],1,1),
   NO('<b>جب پہلا حرف ایک جیسا ہو</b> تو دوسرا حرف دیکھیں۔ بال (ب، ا) پہلے آئے گا، بکری (ب، ک) بعد میں۔'),
   F('ب۔ دوسرا حرف دیکھ کر ترتیب دیں۔',['بکری، بال، بستہ ← {{بال، بستہ، بکری}}','مور، مچھلی، ماں ← {{ماں، مچھلی، مور}}'],1,1),
   CH('ج۔ کیا یہ فہرست ترتیب سے ہے؟',[['آم، بطخ، چاند',0],['دودھ، انڈا، روٹی',1],['پھول، گھر، کیلا',1],['ٹوپی، جال، سورج',0]],HN)),
  pg('جانچ: حروفِ تہجی کی ترتیب (۱)|Topic Test: Alphabetical Order (1)','بڑے سوال پڑھ کر سنائیں اور ۲۰ میں سے نمبر دیں۔','Check knowing the order of letters and choosing which word comes first.',
   SC('۲۰','۹','۱۰','۱۵','۱۶','۲۰'),
   F('۱۔ خالی جگہ میں حرف لکھیں۔ (۴ نمبر)',['ب، {{پ}}، ت','ح، {{خ}}، د','ر، {{ڑ}}، ز','ل، {{م}}، ن'],2,1),
   CH('۲۔ کون سا لفظ پہلے آئے گا؟ (۶ نمبر)',[['',['انار','بکری'],0],['',['مچھلی','گائے'],1],['',['تتلی','دروازہ'],0],['',['شیر','روٹی'],1],['',['کیلا','چاند'],1],['',['پانی','ہاتھی'],0]])),
  pg('جانچ: حروفِ تہجی کی ترتیب (۲)|Topic Test: Alphabetical Order (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check ordering words and using a dictionary.',
   F('۳۔ لفظوں کو ترتیب سے لکھیں۔ (۶ نمبر، ہر سوال کے ۲)',['سیب، آم، کیلا ← {{آم، سیب، کیلا}}','دودھ، بلی، چاند ← {{بلی، چاند، دودھ}}','نمک، جگ، طوطا ← {{جگ، طوطا، نمک}}'],1,1),
   CH('۴۔ لغت میں کون سا لفظ پہلے ملے گا؟ (۲ نمبر)',[['',['گلاب','پھول'],1],['',['سورج','زمین'],1]]),
   F('۵۔ پھلوں کے نام ترتیب سے لکھیں۔ (۲ نمبر)',['مالٹا، کیلا، انار ← {{انار، کیلا، مالٹا}}'],1,1),
   NO('<b>یاد رکھیں</b>: پہلا حرف ایک جیسا ہو تو دوسرا حرف دیکھیں۔'),
   HOW),
  pg('الفاظ کی تختی: حروفِ تہجی کی ترتیب|Word Mat: Alphabetical Order','یہ تختی سامنے رکھیں۔ الفاظ ترتیب دیتے وقت حروف دیکھیں۔','Know the Urdu alphabet in order and how to use it to order words and find them in a dictionary.',
   NO('<b>اردو حروفِ تہجی</b><br><span style="font-size:26px">'+ABC+'</span>'),
   CN(['open-book','magnifying-glass-tilted-left'],'لغت میں الفاظ حروفِ تہجی کی ترتیب سے ہوتے ہیں۔ پہلا حرف ایک جیسا ہو تو دوسرا حرف دیکھیں۔','لغت'),
   NO('<span style="font-size:22px"><b>مثالیں</b><br>انار، بلی، گائے · پانی، دودھ، روٹی · چڑیا، طوطا، مور<br>بال، بستہ، بکری (دوسرا حرف: ا، س، ک)</span>'),
   NO('<b>یاد رکھیں</b><br>ب کے بعد پ، ت کے بعد ٹ، د کے بعد ڈ، ر کے بعد ڑ، ک کے بعد گ آتا ہے۔'),
   BK(['حروفِ تہجی','ترتیب','پہلا حرف','دوسرا حرف','لغت','معنی']))]);
});

/* D55: Grade 2 Urdu topics 9 to 12 (دعوت نامہ؛ کہانی: لالچی کتا؛ فعل؛ صفت کے الفاظ).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises, invitations and stories written for the site. */
DEPTH.push(({addPages})=>{const S='g2-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'];
 const L='____________________________________________';
 const CARD='پیاری سارہ،\nالسلام علیکم!\nمیری سالگرہ اتوار، ۱۳ دسمبر کو ہے۔ آپ شام چار بجے میرے گھر، مکان نمبر ۱۵، گلی نمبر ۲، ماڈل ٹاؤن تشریف لائیں۔ ہم مل کر کیک کاٹیں گے اور کھیلیں گے۔\nآپ کا انتظار رہے گا۔\nآپ کی سہیلی\nزینب';

 /* ---- Topic 9: دعوت نامہ ---- */
 mo(25,'حصے',
  NO('<b>دعوت نامہ</b> وہ کارڈ ہے جس سے ہم کسی کو اپنی خوشی میں بلاتے ہیں۔ اس میں لکھیں: <b>کس کو</b>، <b>کیوں</b>، <b>کب</b> اور <b>کہاں</b>۔'),
  PA(CARD),
  CH('دعوت نامہ پڑھیں اور صحیح جواب چنیں۔',[['یہ دعوت نامہ کس کو بھیجا گیا؟',['سارہ','زینب'],0],['دعوت کس خوشی میں ہے؟',['سالگرہ','عید'],0]]));
 mo(26,'مکمل کریں',
  BK(['عید','ہفتہ','دوپہر','نانی','کھانا','آپ کا']),
  F('یہ عید کا دعوت نامہ مکمل کریں۔',['پیارے چچا جان،','{{عید}} کے دن ہم سب مل کر کھانا کھائیں گے۔','دن: {{ہفتہ}} &nbsp; وقت: {{دوپہر}} ایک بجے','جگہ: {{نانی}} جان کا گھر','ہم سب ساتھ {{کھانا}} کھائیں گے۔','{{آپ کا}} بھتیجا، حمزہ'],1,1));
 mo(27,'اپنا دعوت نامہ',
  NO('<b>جانچ کی فہرست</b>: ☐ کس کو (پیارے ...) &nbsp; ☐ کیوں (کون سی خوشی) &nbsp; ☐ کب (دن، تاریخ، وقت) &nbsp; ☐ کہاں (پتا) &nbsp; ☐ آپ کا نام'),
  CH('اپنا دعوت نامہ دیکھیں۔ کیا آپ نے یہ لکھا؟',[['دن اور وقت',0],['جگہ کا پتا',0],['آخر میں اپنا نام',0]],HN),
  DR('اپنے دعوت نامے کا کارڈ بنائیں اور سجائیں',130));
 addPages(S,'دعوت نامہ',[
  pg('آسان مشق ★: دعوت نامہ|Invitation Warm-up ★','بڑے دعوت نامہ پڑھ کر سنائیں۔ بچہ کس کو، کب اور کہاں ڈھونڈے۔','Read a short invitation, trace a word and find who, when and where, with help.',
   CN(['envelope','party-popper'],'دعوت نامہ کسی کو خوشی میں بلانے کے لیے لکھتے ہیں۔','دعوت نامہ'),
   TR('الف۔ لفظ پر لکھیں۔',['دعوت'],4),
   PA('پیارے علی،\nمیری سالگرہ جمعہ کو ہے۔ شام پانچ بجے میرے گھر آنا۔\nتمہارا دوست، احمد'),
   CH('ب۔ صحیح جواب چنیں۔',[['کس کو بلایا؟',['علی','احمد'],0],['دعوت کیوں ہے؟',['سالگرہ','شادی'],0],['کس دن؟',['جمعہ','پیر'],0],['کہاں؟',['احمد کا گھر','اسکول'],0]])),
  pg('مشکل مشق ★★★: دعوت نامہ|Invitation Challenge ★★★','غور سے پڑھیں۔ غلطیاں ڈھونڈیں اور پورا دعوت نامہ لکھیں۔','Spot what is missing or wrong in invitations and write a complete one.',
   PA('پیارے دوستو،\nہماری کلاس کا کھیلوں کا دن ہے۔ سب ضرور آئیں۔\nآپ کی استانی'),
   CH('الف۔ اس دعوت نامے میں کیا ہے اور کیا نہیں؟',[['کس کو بلایا ہے؟',0],['کیوں بلایا ہے؟',0],['دن اور وقت',1],['جگہ',1]],['لکھا ہے','نہیں لکھا']),
   F('ب۔ غلطی ڈھونڈیں۔ صحیح لکھیں۔',['دعوت پیر کے دن رات کو دس بجے ہے۔ بچوں کی دعوت کے لیے بہتر وقت: {{شام چار بجے}}','"پیارا دادی جان" کی جگہ لکھیں: {{پیاری دادی جان}}'],1,1),
   WR('ج۔ اپنے اسکول کے کھیلوں کے دن کا پورا دعوت نامہ امی ابو کے لیے لکھیں۔',[L,L])),
  pg('جانچ: دعوت نامہ (۱)|Topic Test: Invitation (1)','بڑے سوال پڑھ کر سنائیں اور ۱۸ میں سے نمبر دیں۔','Check reading an invitation and knowing its parts.',
   SC('۱۸','۸','۹','۱۳','۱۴','۱۸'),
   PA('پیاری خالہ جان، ہمارے نئے گھر میں منگل کو شام سات بجے کھانا ہے۔ پتا: مکان نمبر ۸، گلشن کالونی۔ آپ ضرور تشریف لائیں۔ آپ کی بھانجی، حنا'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['دعوت نامہ کس نے لکھا؟',['حنا','خالہ جان'],0],['دعوت کس لیے ہے؟',['نئے گھر کا کھانا','سالگرہ'],0],['کس دن؟',['منگل','اتوار'],0],['کتنے بجے؟',['سات بجے','دو بجے'],0]]),
   MA('۲۔ دعوت نامے کے حصے ملائیں۔ (۴ نمبر)',['کس کو','کیوں','کب','کہاں'],['پیاری خالہ جان','نئے گھر کا کھانا','منگل، شام سات بجے','مکان نمبر ۸، گلشن کالونی'])),
  pg('جانچ: دعوت نامہ (۲)|Topic Test: Invitation (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check completing an invitation and writing one.',
   BK(['پیارے','عید','بجے','ضرور']),
   F('۳۔ دعوت نامہ مکمل کریں۔ (۴ نمبر)',['{{پیارے}} ماموں جان،','{{عید}} کے دن ہمارے گھر کھانا ہے۔','وقت: دوپہر ایک {{بجے}}','آپ {{ضرور}} آئیے گا۔'],2,1),
   CH('۴۔ صحیح یا غلط؟ (۲ نمبر)',[['دعوت نامے میں جگہ لکھنا ضروری ہے۔',0],['دعوت نامے میں وقت لکھنے کی ضرورت نہیں۔',1]],SG),
   WR('۵۔ اپنے دوست کو پکنک کا دعوت نامہ لکھیں۔ کس کو، کیوں، کب اور کہاں لکھیں۔ (۴ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: دعوت نامہ|Word Mat: Invitation','یہ تختی سامنے رکھیں۔ دعوت نامہ لکھتے وقت اس سے مدد لیں۔','Know the parts of an invitation and useful words and phrases.',
   CN(['envelope','birthday-cake','party-popper'],'دعوت نامے کے چار حصے: کس کو، کیوں، کب اور کہاں۔ آخر میں اپنا نام۔','دعوت نامہ'),
   NO('<span style="font-size:22px"><b>شروع کیسے کریں</b>: پیارے دوست · پیاری سہیلی · پیارے چچا جان · پیاری دادی جان<br><b>بیچ میں</b>: آپ کو دعوت دی جاتی ہے · آپ ضرور تشریف لائیں<br><b>آخر میں</b>: آپ کا انتظار رہے گا · آپ کا دوست · آپ کی بیٹی</span>'),
   NO('<b>کب؟</b> دن، تاریخ اور وقت: اتوار، ۱۳ دسمبر، شام چار بجے<br><b>کہاں؟</b> پورا پتا: مکان نمبر، گلی، علاقہ'),
   NO('<b>خوشی کے موقعے</b>: سالگرہ · عید · شادی · نیا گھر · پکنک · کھیلوں کا دن · اسکول کا جلسہ'),
   NO('<b>مثال</b>: پیاری سارہ، میری سالگرہ اتوار، ۱۳ دسمبر کو شام چار بجے میرے گھر پر ہے۔ آپ ضرور آئیں۔ آپ کی سہیلی، زینب'),
   BK(['دعوت','دعوت نامہ','مہمان','تشریف','انتظار','پتا']))]);

 /* ---- Topic 10: کہانی: لالچی کتا ---- */
 mo(28,'کہانی پڑھیں',
  BK(['ہڈی','پل','عکس','پانی']),
  F('جملہ پورا کریں۔',['کتے کو ایک {{ہڈی}} ملی۔','وہ {{پل}} پر سے گزر رہا تھا۔','اسے پانی میں اپنا {{عکس}} نظر آیا۔','ہڈی {{پانی}} میں گر گئی۔'],1,1));
 mo(29,'سبق',
  NO('<b>سبق</b> وہ اچھی بات ہے جو ہم کہانی سے سیکھتے ہیں۔ <b>لالچ بری بلا ہے</b> کا مطلب ہے کہ زیادہ کی خواہش میں ہم اپنی چیز بھی کھو دیتے ہیں۔'),
  CH('صحیح یا غلط؟',[['کتا اپنی ہڈی سے خوش تھا۔',1],['پانی میں دوسرا کتا نہیں، کتے کا اپنا عکس تھا۔',0],['کتے نے لالچ کیا اور ہڈی کھو دی۔',0],['ہمیں جو ملے اس پر شکر کرنا چاہیے۔',0]],SG),
  WR('آپ کتے کی جگہ ہوتے تو کیا کرتے؟',[L]));
 mo(30,'ترتیب',
  CY('تصویریں دیکھیں۔ خالی جگہ پُر کریں۔',[['bone','کتے کو ایک {{ہڈی}} ملی۔'],['bridge-at-night','وہ {{پل}} پر سے گزرا۔'],['water-wave','اسے پانی میں اپنا {{عکس}} نظر آیا۔'],['dog','اس نے بھونکنے کے لیے {{منہ}} کھولا۔']]),
  WR('کہانی اپنے الفاظ میں دو جملوں میں لکھیں۔',[L,L]));
 addPages(S,'کہانی: لالچی کتا',[
  pg('آسان مشق ★: لالچی کتا|Greedy Dog Warm-up ★','بڑے کہانی پڑھ کر سنائیں۔ بچہ تصویریں دیکھ کر جواب دے۔','Listen to the story, trace a word, name the pictures and answer easy questions.',
   CN(['dog','bone'],'ایک کتے کو ہڈی ملی۔ پانی میں اپنا عکس دیکھ کر اس نے دوسری ہڈی بھی لینی چاہی اور اپنی ہڈی کھو دی۔','لالچی کتا'),
   TR('الف۔ لفظ پر لکھیں۔',['لالچ'],4),
   BK(['کتا','ہڈی','پل']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['dog','{{کتا}}'],['bone','{{ہڈی}}'],['bridge-at-night','{{پل}}']],3),
   CH('ج۔ ہاں یا نہیں؟',[['کیا کتے کو ہڈی ملی؟',0],['کیا پانی میں سچ مچ دوسرا کتا تھا؟',1],['کیا آخر میں کتے کے پاس ہڈی تھی؟',1]],HN)),
  pg('مشکل مشق ★★★: لالچی کتا|Greedy Dog Challenge ★★★','کہانی خود پڑھیں۔ سوچ کر جواب دیں۔','Explain why things happened, find a new ending and write about the lesson.',
   F('الف۔ کیوں؟ جواب لکھیں۔',['کتے کو دوسرا کتا کیوں نظر آیا؟ {{پانی میں اس کا اپنا عکس تھا۔}}','ہڈی پانی میں کیوں گری؟ {{کتے نے بھونکنے کے لیے منہ کھولا۔}}'],1,1),
   CH('ب۔ کون سا سبق اس کہانی کا نہیں؟',[['',['لالچ بری بلا ہے۔','جو ملے اس پر خوش رہو۔','پل پر کبھی نہ چلو۔'],2]]),
   F('ج۔ الٹ لکھیں۔',['لالچی ← {{قناعت پسند}}','خوش ← {{اداس}}','بڑی ہڈی ← {{چھوٹی}} ہڈی'],1,1),
   WR('د۔ اگر کتا لالچ نہ کرتا تو کہانی کا آخر کیا ہوتا؟ نیا آخر لکھیں۔',[L,L])),
  pg('جانچ: لالچی کتا (۱)|Topic Test: The Greedy Dog (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check understanding of the story and its new words.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   PA('ایک کتے کو ہڈی ملی۔ وہ پل پر سے گزر رہا تھا کہ اسے پانی میں اپنا عکس نظر آیا۔ اس نے سوچا کہ دوسرے کتے کے پاس بڑی ہڈی ہے۔ اس نے بھونکنے کے لیے منہ کھولا تو اس کی ہڈی پانی میں گر گئی۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['کتا کہاں سے گزر رہا تھا؟',['پل','بازار'],0],['کتے نے پانی میں کیا دیکھا؟',['اپنا عکس','مچھلی'],0],['کتے نے کیوں منہ کھولا؟',['بھونکنے کے لیے','کھانے کے لیے'],0],['ہڈی کہاں گری؟',['پانی میں','زمین پر'],0]]),
   MA('۲۔ الفاظ کو معنی سے ملائیں۔ (۴ نمبر)',['عکس','لالچ','پل','سبق'],['پانی میں نظر آنے والی شکل','زیادہ لینے کی خواہش','ندی کے اوپر کا راستہ','کہانی کی اچھی بات'])),
  pg('جانچ: لالچی کتا (۲)|Topic Test: The Greedy Dog (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check story order, the lesson and writing about it.',
   F('۳۔ واقعات کو ترتیب سے نمبر دیں۔ (۴ نمبر)',['ہڈی پانی میں گر گئی۔ {{۳}}','کتے کو ہڈی ملی۔ {{۱}}','کتا خالی منہ گھر گیا۔ {{۴}}','کتے نے پانی میں عکس دیکھا۔ {{۲}}'],1,1),
   CH('۴۔ صحیح یا غلط؟ (۳ نمبر)',[['کتے کے پاس روٹی تھی۔',1],['پانی میں کتے کا عکس تھا۔',0],['کتے نے لالچ کیا۔',0]],SG),
   WR('۵۔ اس کہانی کا سبق لکھیں۔ (۱ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: لالچی کتا|Word Mat: The Greedy Dog','یہ تختی سامنے رکھیں۔ کہانی سناتے وقت اس سے مدد لیں۔','Know the story, its new words, its order and its lesson.',
   CN(['dog','bone','water-wave'],'لالچی کتا پانی میں اپنا عکس دیکھ کر دوسری ہڈی لینا چاہتا ہے اور اپنی ہڈی بھی کھو دیتا ہے۔','کہانی: لالچی کتا'),
   NO('<span style="font-size:22px"><b>نئے الفاظ</b><br>عکس: پانی یا آئینے میں نظر آنے والی شکل · پل: ندی کے اوپر کا راستہ<br>لالچ: زیادہ لینے کی خواہش · لالچی: لالچ کرنے والا · بھونکنا: کتے کا بولنا<br>قناعت: جو ملے اس پر خوش رہنا · سبق: کہانی سے سیکھی اچھی بات</span>'),
   NO('<b>کہانی کی ترتیب</b>: ۱۔ ہڈی ملی &nbsp; ۲۔ پل پر عکس دیکھا &nbsp; ۳۔ بھونکا تو ہڈی گری &nbsp; ۴۔ خالی منہ گھر گیا'),
   NO('<b>سبق</b>: لالچ بری بلا ہے۔ جو ملے اس پر خوش رہیں اور شکر کریں۔'),
   BK(['کہانی','کردار','عکس','لالچ','قناعت','سبق']))]);

 /* ---- Topic 11: فعل ---- */
 mo(31,'فعل کیا ہے؟',
  BK(['تیرتی','گاتی','پکاتی','دیتا','چلاتے','بہتا']),
  F('جملے میں فعل ڈھونڈیں اور لکھیں۔',['مچھلی پانی میں تیرتی ہے۔ فعل: {{تیرتی}}','چڑیا گاتی ہے۔ فعل: {{گاتی}}','امی کھانا پکاتی ہیں۔ فعل: {{پکاتی}}','مرغا بانگ دیتا ہے۔ فعل: {{دیتا}}','بچے سائیکل چلاتے ہیں۔ فعل: {{چلاتے}}','دریا بہتا ہے۔ فعل: {{بہتا}}'],2,1),
  NO('<b>پہچان</b>: پوچھیں "کیا کرتا ہے؟" یا "کیا ہوتا ہے؟" جواب فعل ہوگا۔'));
 mo(32,'تصویر اور فعل',
  BK(['پکا','نہا','تیر','چل']),
  FP('اور تصویریں دیکھیں۔ فعل لکھیں۔',[['cooking','امی کھانا {{پکا}} رہی ہیں۔'],['bathtub','منا {{نہا}} رہا ہے۔'],['fish','مچھلی {{تیر}} رہی ہے۔'],['person-walking','دادا جان {{چل}} رہے ہیں۔']],2));
 mo(33,'اسم یا فعل؟',
  CH('جملے میں رنگ دار لفظ اسم ہے یا فعل؟',[['<b>بلی</b> دودھ پیتی ہے۔',0],['بچہ <b>ہنستا</b> ہے۔',1],['ابو <b>اخبار</b> پڑھتے ہیں۔',0],['چڑیا <b>اڑتی</b> ہے۔',1]],['اسم','فعل']));
 mo(34,'کون کیا کرتا ہے؟',
  BK(['بھونکتا','میاؤں کرتی','دیتی','گاتی','چلاتا','پڑھاتی']),
  FP('تصویر دیکھیں۔ صحیح فعل لکھیں۔',[['dog','کتا {{بھونکتا}} ہے۔'],['cat','بلی {{میاؤں کرتی}} ہے۔'],['cow','گائے دودھ {{دیتی}} ہے۔'],['bird','کوئل {{گاتی}} ہے۔'],['tractor','کسان ٹریکٹر {{چلاتا}} ہے۔'],['woman-teacher','استانی {{پڑھاتی}} ہے۔']],2));
 mo(35,'الٹے فعل',
  BK(['اترنا','بیچنا','ہارنا','بھولنا']),
  F('اور الٹ لکھیں۔',['چڑھنا × {{اترنا}}','خریدنا × {{بیچنا}}','جیتنا × {{ہارنا}}','یاد رکھنا × {{بھولنا}}'],2,1),
  CH('جملے کے لیے الٹا فعل چنیں۔',[['صبح میں جاگتا ہوں۔ رات کو میں ___ ہوں۔',['سوتا','کھاتا'],0],['دروازہ کھولو۔ پھر اسے ___ کرو۔',['بند','صاف'],0]]));
 mo(36,'لڑکا یا لڑکی؟',
  F('فعل کی صحیح شکل لکھیں۔',['علی کتاب (پڑھنا) {{پڑھتا}} ہے۔','زینب کتاب (پڑھنا) {{پڑھتی}} ہے۔','بچے کتاب (پڑھنا) {{پڑھتے}} ہیں۔','مرغی دانہ (چگنا) {{چگتی}} ہے۔'],1,1),
  NO('<b>یاد رکھیں</b>: ایک لڑکا: ـتا ہے &nbsp; ایک لڑکی: ـتی ہے &nbsp; بہت سے: ـتے ہیں'));
 mo(37,'صبح کے کام',
  BK(['کرو','پڑھو','پہنو','سو']),
  F('رات کے کام۔ صحیح فعل لکھیں۔',['کپڑے بدلو اور رات کا لباس {{پہنو}}۔','اسکول کا کام پورا {{کرو}}۔','کہانی کی کتاب {{پڑھو}}۔','جلدی {{سو}} جاؤ۔'],1,1));
 mo(38,'گنتی کے سوال',
  WP('اور سوال حل کریں۔',['بلال نے ۵ گول کیے اور حامد نے ۴ گول کیے۔ دونوں نے کل {{۹}} گول کیے۔','تالاب میں ۸ بطخیں تیر رہی تھیں۔ ۳ باہر نکل گئیں۔ اب {{۵}} بطخیں تیر رہی ہیں۔','امی نے ۱۰ روٹیاں پکائیں۔ ہم نے ۷ کھا لیں۔ {{۳}} روٹیاں بچیں۔','سارہ روز ۲ صفحے لکھتی ہے۔ ۵ دن میں وہ {{۱۰}} صفحے لکھے گی۔']),
  CN(['person-running','stopwatch'],'زید ۱۰ منٹ دوڑا، پھر ۵ منٹ چلا۔ اس نے کل ۱۵ منٹ ورزش کی۔ <b>دوڑا</b> اور <b>چلا</b> فعل ہیں۔','فعل اور گنتی'));
 mo(39,'کہانی میں فعل',
  PA('عمر صبح جلدی اٹھا۔ اس نے دانت صاف کیے اور ناشتا کیا۔ پھر وہ اسکول گیا۔ وہاں اس نے دوستوں کے ساتھ کرکٹ کھیلی۔'),
  F('اس کہانی کے فعل لکھیں۔',['عمر صبح جلدی {{اٹھا}}۔','اس نے ناشتا {{کیا}}۔','وہ اسکول {{گیا}}۔','اس نے کرکٹ {{کھیلی}}۔'],2,1),
  WR('ثنا کی کہانی میں سے دو فعل اور ڈھونڈ کر لکھیں۔',['______________ &nbsp; ______________']));
 mo(40,'میرے جملے',
  BK(['کھیلنا','پینا','دوڑنا']),
  WR('خانے کا ہر فعل لگا کر ایک جملہ لکھیں۔',[L,L,L]));
 addPages(S,'فعل',[
  pg('آسان مشق ★: فعل|Verbs Warm-up ★','بڑے کام کر کے دکھائیں۔ بچہ بتائے کہ آپ کیا کر رہے ہیں۔','Act out verbs, trace a verb, name actions from pictures and circle the verb.',
   CN(['person-running','sleeping-face'],'کام بتانے والے لفظ کو <b>فعل</b> کہتے ہیں۔ دوڑنا، سونا، کھانا فعل ہیں۔','فعل'),
   TR('الف۔ لفظ پر لکھیں۔',['دوڑنا'],4),
   BK(['دوڑ','سو','کھا']),
   FP('ب۔ تصویر دیکھیں۔ فعل لکھیں۔',[['person-running','بچہ {{دوڑ}} رہا ہے۔'],['sleeping-face','منا {{سو}} رہا ہے۔'],['red-apple','علی سیب {{کھا}} رہا ہے۔']],3),
   CH('ج۔ فعل پر دائرہ لگائیں۔',[['بلی سوتی ہے۔',['بلی','سوتی'],1],['بچہ ہنستا ہے۔',['ہنستا','بچہ'],0],['گائے چرتی ہے۔',['گائے','چرتی'],1]])),
  pg('مشکل مشق ★★★: فعل|Verbs Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Fix verb mistakes, find the odd one out and change sentences from one to many.',
   F('الف۔ غلطی ڈھونڈیں۔ جملہ صحیح کر کے لکھیں۔',['سارہ گانا گاتا ہے۔ {{سارہ گانا گاتی ہے۔}}','بچے پارک میں دوڑتا ہے۔ {{بچے پارک میں دوڑتے ہیں۔}}','گھوڑا تیز دوڑتی ہے۔ {{گھوڑا تیز دوڑتا ہے۔}}'],1,1),
   CH('ب۔ کون سا لفظ فعل نہیں؟',[['',['لکھنا','پڑھنا','کتاب'],2],['',['کرسی','بیٹھنا','اٹھنا'],0],['',['ہنسنا','خوش','رونا'],1]]),
   F('ج۔ ایک سے بہت سے بنائیں۔',['لڑکا کھیلتا ہے۔ لڑکے {{کھیلتے}} ہیں۔','چڑیا اڑتی ہے۔ چڑیاں {{اڑتی}} ہیں۔'],1,1),
   WR('د۔ "کھانا" اسم بھی ہے اور فعل بھی۔ دونوں طرح ایک ایک جملہ لکھیں۔',[L,L])),
  pg('جانچ: فعل (۱)|Topic Test: Verbs (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check finding verbs and verbs from pictures.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   CH('۱۔ فعل پر دائرہ لگائیں۔ (۴ نمبر)',[['احمد پانی پیتا ہے۔',['پیتا','احمد'],0],['چڑیا اڑتی ہے۔',['چڑیا','اڑتی'],1],['امی پکاتی ہیں۔',['پکاتی','امی'],0],['بچے ہنستے ہیں۔',['بچے','ہنستے'],1]]),
   BK(['دوڑ','پڑھ','لکھ','تیر']),
   FP('۲۔ تصویر دیکھیں۔ فعل لکھیں۔ (۴ نمبر)',[['person-running','بچہ {{دوڑ}} رہا ہے۔'],['open-book','علی {{پڑھ}} رہا ہے۔'],['writing-hand','زینب {{لکھ}} رہی ہے۔'],['fish','مچھلی {{تیر}} رہی ہے۔']],2)),
  pg('جانچ: فعل (۲)|Topic Test: Verbs (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check opposite verbs, verb endings and writing with verbs.',
   BK(['جانا','بیٹھنا','جاگنا']),
   F('۳۔ الٹ لکھیں۔ (۳ نمبر)',['آنا × {{جانا}}','اٹھنا × {{بیٹھنا}}','سونا × {{جاگنا}}'],3,1),
   CH('۴۔ صحیح فعل چنیں۔ (۳ نمبر)',[['لڑکی پانی ___ ہے۔',['پیتا','پیتی'],1],['احمد اسکول ___ ہے۔',['جاتا','جاتی'],0],['بچے پارک میں ___ ہیں۔',['کھیلتے','کھیلتی'],0]]),
   WR('۵۔ دو جملے لکھیں: ایک میں "کھیلنا" اور ایک میں "پڑھنا" کا فعل۔ (۲ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: فعل|Word Mat: Verbs','یہ تختی سامنے رکھیں۔ جملے لکھتے وقت یہاں سے فعل چنیں۔','Know what a verb is, common verbs, verb endings and opposite verbs.',
   CN(['person-running','writing-hand','sleeping-face'],'جس لفظ سے کسی کام کا کرنا یا ہونا معلوم ہو، اسے <b>فعل</b> کہتے ہیں۔','فعل'),
   NO('<span style="font-size:22px"><b>روز کے فعل</b><br>اٹھنا · نہانا · کھانا · پینا · پڑھنا · لکھنا · کھیلنا · دوڑنا<br>چلنا · بیٹھنا · سونا · ہنسنا · رونا · دیکھنا · سننا · بولنا</span>'),
   NO('<b>ایک لڑکا</b>: کھیلتا ہے &nbsp; <b>ایک لڑکی</b>: کھیلتی ہے &nbsp; <b>بہت سے</b>: کھیلتے ہیں'),
   NO('<b>الٹے فعل</b>: آنا × جانا · ہنسنا × رونا · اٹھنا × بیٹھنا · سونا × جاگنا · لینا × دینا · چڑھنا × اترنا'),
   NO('<b>مثالیں</b>: علی صبح جلدی <b>اٹھتا</b> ہے۔ سارہ کہانی <b>پڑھتی</b> ہے۔ بچے پارک میں <b>کھیلتے</b> ہیں۔ پرندے آسمان میں <b>اڑتے</b> ہیں۔'),
   BK(['فعل','کام','اسم','جملہ','الٹ']))]);

 /* ---- Topic 12: صفت کے الفاظ ---- */
 mo(41,'صفت کیا ہے؟',
  NO('<b>پہچان</b>: اسم سے پہلے پوچھیں "کیسا؟ کیسی؟ کیسے؟" جواب صفت ہوگا۔ کیسا سیب؟ لال سیب۔'),
  BK(['اونچا','تیز','نرم','پیاری']),
  F('جملے میں صفت لکھیں۔',['پہاڑ {{اونچا}} ہے۔','گھوڑا {{تیز}} دوڑتا ہے۔','روئی {{نرم}} ہے۔','گڑیا {{پیاری}} ہے۔'],2,1));
 mo(42,'رنگوں کی صفت',
  BK(['نارنجی','ہری','کالا','گلابی']),
  FP('اور تصویریں دیکھیں۔ رنگ لکھیں۔',[['tangerine','{{نارنجی}} مالٹا'],['cucumber','{{ہری}} ککڑی'],['black-circle','{{کالا}} دائرہ'],['rose','{{گلابی}} پھول']],2));
 mo(43,'الٹ صفت',
  BK(['چھوٹا','آہستہ','کڑوا','سخت','بھاری','اداس']),
  F('اور الٹ لکھیں۔',['لمبا × {{چھوٹا}}','تیز × {{آہستہ}}','میٹھا × {{کڑوا}}','نرم × {{سخت}}','ہلکا × {{بھاری}}','خوش × {{اداس}}'],2,1),
  CH('جملے کے لیے الٹی صفت چنیں۔',[['ہاتھی بڑا ہے۔ چوہا ___ ہے۔',['چھوٹا','موٹا'],0],['دن روشن ہے۔ رات ___ ہے۔',['اندھیری','لمبی'],0],['چائے گرم ہے۔ برف ___ ہے۔',['ٹھنڈی','سفید'],0]]));
 mo(44,'اسم یا صفت؟',
  CH('رنگ دار لفظ اسم ہے یا صفت؟',[['<b>میٹھا</b> آم',1],['ٹھنڈا <b>پانی</b>',0],['<b>نیلا</b> آسمان',1],['صاف <b>کمرہ</b>',0]],['اسم','صفت']));
 mo(45,'مزہ اور چھونا',
  BK(['کھٹا','نمکین','میٹھی','گرم','گیلا','کڑوی']),
  FP('تصویر دیکھیں۔ مزہ یا چھونے کی صفت لکھیں۔',[['lemon','لیموں {{کھٹا}} ہے۔'],['potato','آلو کے چپس {{نمکین}} ہیں۔'],['candy','ٹافی {{میٹھی}} ہے۔'],['hot-beverage','چائے {{گرم}} ہے۔'],['sponge','اسپنج {{گیلا}} ہے۔'],['pill','دوا {{کڑوی}} ہے۔']],2));
 mo(46,'لڑکا یا لڑکی؟',
  F('صفت کی صحیح شکل لکھیں۔',['(اچھا) {{اچھی}} کتاب','(لمبا) {{لمبی}} سڑک','(چھوٹا) {{چھوٹے}} بچے','(کالا) {{کالا}} گھوڑا'],2,1),
  NO('<b>یاد رکھیں</b>: اچھا لڑکا · اچھی لڑکی · اچھے بچے۔ مگر کچھ صفتیں نہیں بدلتیں: نرم تکیہ، نرم روٹی، نرم کمبل۔'));
 mo(47,'تصویر اور جملہ',
  WR('ہاتھی اور سورج کے بارے میں دو دو صفتیں لگا کر جملہ لکھیں۔',['ہاتھی: ________________________________','سورج: ________________________________']),
  CH('اچھی صفت چنیں۔',[['چیتا ___ دوڑتا ہے۔',['تیز','میٹھا'],0],['کچھوا ___ چلتا ہے۔',['آہستہ','لال'],0]]));
 mo(48,'باغ کی سیر',
  SO('کہانی میں سے صفتیں اور اسم الگ کریں۔',['صفت','اسم'],['بڑا','باغ','اونچے','درخت','ننھی','چڑیا'],[0,1,0,1,0,1]));
 mo(49,'گنتی کے سوال',
  NO('<b>طریقہ</b>: سوال دو بار پڑھیں۔ صفت (لال، نئی، بڑے) بتاتی ہے کہ کون سی چیزیں گننی ہیں۔'),
  WP('اور سوال حل کریں۔',['ڈبے میں ۶ بڑے انڈے اور ۴ چھوٹے انڈے ہیں۔ کل {{۱۰}} انڈے ہیں۔','باغ میں ۹ اونچے درخت تھے۔ ۲ کاٹ دیے گئے۔ اب {{۷}} اونچے درخت ہیں۔','حنا کے پاس ۳ نیلے اور ۳ لال غبارے ہیں۔ اس کے پاس کل {{۶}} غبارے ہیں۔','ہر لال پھول کی ۵ پتیاں ہیں۔ ۲ لال پھولوں کی کل {{۱۰}} پتیاں ہیں۔']),
  CN(['balloon','red-apple'],'لال سیب، نیلے غبارے، بڑے انڈے: پہلا لفظ <b>صفت</b> ہے۔ یہ بتاتا ہے کہ چیز کیسی ہے۔','صفت اور گنتی'));
 mo(50,'میرے جملے',
  BK(['خوبصورت','ٹھنڈا','میٹھا']),
  WR('خانے کی ہر صفت لگا کر ایک جملہ لکھیں۔',[L,L,L]));
 addPages(S,'صفت کے الفاظ',[
  pg('آسان مشق ★: صفت کے الفاظ|Describing Words Warm-up ★','بڑے کوئی چیز دکھائیں اور پوچھیں: یہ کیسی ہے؟','Trace an adjective, name colours and sizes from pictures and circle the adjective.',
   CN(['red-apple','elephant'],'لال سیب، بڑا ہاتھی۔ <b>لال</b> اور <b>بڑا</b> صفت ہیں۔ یہ بتاتی ہیں کہ چیز کیسی ہے۔','صفت'),
   TR('الف۔ لفظ پر لکھیں۔',['صفت'],4),
   BK(['لال','پیلا','بڑا']),
   FP('ب۔ تصویر دیکھیں۔ صفت لکھیں۔',[['red-apple','{{لال}} سیب'],['banana','{{پیلا}} کیلا'],['elephant','{{بڑا}} ہاتھی']],3),
   CH('ج۔ صفت پر دائرہ لگائیں۔',[['میٹھا آم',['آم','میٹھا'],1],['نیلی گیند',['نیلی','گیند'],0],['ٹھنڈا پانی',['پانی','ٹھنڈا'],1]])),
  pg('مشکل مشق ★★★: صفت کے الفاظ|Describing Words Challenge ★★★','غور سے پڑھیں اور سوچ کر جواب دیں۔','Fix adjective mistakes, find odd ones out and describe with several adjectives.',
   F('الف۔ غلطی ڈھونڈیں۔ صحیح لکھیں۔',['کالا بلی ← {{کالی بلی}}','بڑی گھوڑا ← {{بڑا گھوڑا}}','اچھا بچے ← {{اچھے بچے}}'],3,1),
   CH('ب۔ کون سا لفظ صفت نہیں؟',[['',['لمبا','موٹا','میز'],2],['',['دوڑنا','نرم','گرم'],0],['',['پیارا','گلاب','نیا'],1]]),
   CH('ج۔ پہیلی بوجھیں۔ میں پیلا، لمبا اور میٹھا ہوں۔ میں کون ہوں؟',[['',['کیلا','لیموں','سیب'],0]]),
   WR('د۔ اپنی پہیلی لکھیں۔ تین صفتیں لگائیں۔',[L]),
   WR('ہ۔ اپنے بہترین دوست کے بارے میں دو جملے لکھیں۔ ہر جملے میں دو صفتیں ہوں۔',[L,L])),
  pg('جانچ: صفت کے الفاظ (۱)|Topic Test: Describing Words (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check finding adjectives and colour words.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   CH('۱۔ صفت پر دائرہ لگائیں۔ (۴ نمبر)',[['نیا بستہ',['نیا','بستہ'],0],['اونچا پہاڑ',['پہاڑ','اونچا'],1],['گرم چائے',['گرم','چائے'],0],['صاف کمرہ',['کمرہ','صاف'],1]]),
   BK(['پیلا','سبز','سفید','لال']),
   FP('۲۔ تصویر دیکھیں۔ رنگ لکھیں۔ (۴ نمبر)',[['banana','{{پیلا}} کیلا'],['leafy-green','{{سبز}} پتا'],['snowman','{{سفید}} برف'],['red-apple','{{لال}} سیب']],2)),
  pg('جانچ: صفت کے الفاظ (۲)|Topic Test: Describing Words (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check sorting nouns and adjectives, matching endings and writing with adjectives.',
   SO('۳۔ اسم یا صفت؟ صحیح خانے میں لکھیں۔ (۴ نمبر)',['اسم','صفت'],['گلاب','خوبصورت','روٹی','نرم'],[0,1,0,1]),
   CH('۴۔ صحیح صفت چنیں۔ (۲ نمبر)',[['___ گڑیا',['پیاری','پیارا'],0],['___ بچے',['اچھے','اچھا'],0]]),
   WR('۵۔ اپنی پسندیدہ چیز کے بارے میں دو جملے لکھیں۔ صفتیں لگائیں۔ (۲ نمبر)',[L,L]),
   HOW),
  pg('الفاظ کی تختی: صفت کے الفاظ|Word Mat: Describing Words','یہ تختی سامنے رکھیں۔ جملے لکھتے وقت یہاں سے صفتیں چنیں۔','Know what an adjective is, colour, size, taste and touch words and opposites.',
   CN(['red-apple','elephant','soft-ice-cream'],'جو لفظ کسی اسم کی خوبی یا خامی بتائے، اسے <b>صفت</b> کہتے ہیں۔ پوچھیں: کیسا؟ کیسی؟ کیسے؟','صفت'),
   NO('<span style="font-size:22px"><b>رنگ</b>: لال · پیلا · نیلا · سبز · سفید · کالا · گلابی · نارنجی<br><b>ناپ</b>: بڑا · چھوٹا · لمبا · اونچا · موٹا · پتلا<br><b>مزہ</b>: میٹھا · کھٹا · نمکین · کڑوا &nbsp; <b>چھونا</b>: نرم · سخت · گرم · ٹھنڈا · گیلا</span>'),
   NO('<b>بدلنے والی صفت</b>: اچھا لڑکا · اچھی لڑکی · اچھے بچے &nbsp; <b>نہ بدلنے والی</b>: نرم، سخت، خوبصورت'),
   NO('<b>الٹ صفتیں</b>: بڑا × چھوٹا · نیا × پرانا · گرم × ٹھنڈا · صاف × گندا · میٹھا × کڑوا · ہلکا × بھاری'),
   NO('<b>مثالیں</b>: ہمارے باغ میں <b>اونچے</b> درخت اور <b>رنگ برنگے</b> پھول ہیں۔ <b>ننھی</b> چڑیا <b>میٹھی</b> آواز میں گاتی ہے۔'),
   BK(['صفت','اسم','رنگ','مزہ','الٹ']))]);
});

/* D56: Grade 2 Urdu topics 13 to 15 (مختصر پیراگراف لکھنا؛ سردی کی نظم؛ کہانی اور سوالات).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises, paragraphs, poem lines and stories written for the site. */
DEPTH.push(({addPages})=>{const S='g2-urdu';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('میں نے کیسا کیا؟ ایک بات لکھیں جو اب مجھے آتی ہے۔',['مجھے ______________________ آتا ہے۔']);
 const SC=(tot,a,b,t,u,v)=>NO(`نمبر: ______ / ${tot} &nbsp; ★ ۰ سے ${a}: اور مشق کریں &nbsp; ★★ ${b} سے ${t}: اچھا کام &nbsp; ★★★ ${u} سے ${v}: شاباش!`);
 const SG=['صحیح','غلط'],HN=['ہاں','نہیں'];
 const L='____________________________________________';
 const POEM='سردی کی صبح\nصبح سویرے دھند جو چھائی\nسڑک پہ کچھ بھی دے نہ دکھائی\nپتوں پر شبنم کے دانے\nچڑیاں گائیں میٹھے گانے\nہاتھ ہیں ٹھنڈے، ناک ہے لال\nگرم دستانے، اونی شال';

 /* ---- Topic 13: مختصر پیراگراف لکھنا ---- */
 mo(51,'پیراگراف کیا ہے؟',
  PA('میرا طوطا\nمیرے پاس ایک ہرا طوطا ہے۔ اس کی چونچ لال ہے۔ وہ مرچ اور امرود شوق سے کھاتا ہے۔ مجھے اپنا طوطا بہت پیارا ہے۔'),
  CH('پیراگراف پڑھیں اور صحیح جواب چنیں۔',[['یہ پیراگراف کس بارے میں ہے؟',['طوطے کے بارے میں','اسکول کے بارے میں'],0],['طوطا کیا شوق سے کھاتا ہے؟',['مرچ اور امرود','روٹی'],0]]));
 mo(52,'پہلا جملہ',
  BK(['میری امی','ہمارا پارک','میرا پسندیدہ پھل','میری سائیکل']),
  F('ان پیراگرافوں کا پہلا جملہ مکمل کریں۔',['{{میری امی}} بہت محنتی ہیں۔ (امی کے بارے میں)','{{ہمارا پارک}} بہت ہرا بھرا ہے۔ (پارک کے بارے میں)','{{میرا پسندیدہ پھل}} آم ہے۔ (پھل کے بارے میں)','{{میری سائیکل}} نیلی اور نئی ہے۔ (سائیکل کے بارے میں)'],1,1));
 mo(53,'کون سا جملہ الگ ہے؟',
  PA('ہمارا باغ\nہمارے گھر میں ایک چھوٹا سا باغ ہے۔ اس میں گلاب اور گیندے کے پھول ہیں۔ ابو روز شام کو پودوں کو پانی دیتے ہیں۔ میری خالہ کراچی میں رہتی ہیں۔ صبح باغ میں چڑیاں چہچہاتی ہیں۔'),
  F('اس پیراگراف میں ایک جملہ باغ کے بارے میں نہیں۔ وہ جملہ لکھیں۔',['الگ جملہ: {{میری خالہ کراچی میں رہتی ہیں۔}}'],1,1),
  CH('اور گروہ۔ الگ جملہ چنیں۔',[['میری بلی سفید ہے۔ / وہ دودھ پیتی ہے۔ / آج جمعہ ہے۔',['آج جمعہ ہے۔','وہ دودھ پیتی ہے۔'],0]]));
 mo(54,'جوڑنے والے الفاظ',
  F('اور جملے۔ صحیح جوڑنے والا لفظ لکھیں۔',['علی {{اور}} احمد دوست ہیں۔','میں تھک گیا تھا {{کیونکہ}} میں بہت دوڑا تھا۔','آسمان پر بادل تھے {{لیکن}} بارش نہیں ہوئی۔','ہم پارک گئے {{پھر}} آئس کریم کھائی۔'],1,1),
  CH('صحیح لفظ چنیں۔',[['کتاب پرانی تھی ___ صاف تھی۔',['لیکن','کیونکہ'],0]]));
 mo(55,'جملے ترتیب دیں',
  NO('<b>ترتیب کے الفاظ</b>: پہلے · پھر · اس کے بعد · آخر میں۔ یہ الفاظ بتاتے ہیں کہ کون سا کام کب ہوا۔'),
  F('چائے بنانے کا پیراگراف۔ ۱ سے ۴ تک ترتیب دیں۔',['پھر پانی میں پتی ڈالی۔ {{۲}}','پہلے امی نے پانی ابالا۔ {{۱}}','آخر میں سب نے مل کر چائے پی۔ {{۴}}','اس کے بعد دودھ اور چینی ملائی۔ {{۳}}'],1,1),
  WR('اب صبح کا پیراگراف ترتیب سے پورا لکھیں۔',[L]));
 mo(56,'تصویر دیکھ کر لکھیں',
  BK(['ہوا','بارش','کھیلتے','پڑھتی']),
  FP('اور تصویریں۔ جملہ مکمل کریں۔',[['kite','پتنگ {{ہوا}} میں اڑتی ہے۔'],['cloud-with-rain','آسمان سے {{بارش}} ہو رہی ہے۔'],['soccer-ball','بچے فٹ بال {{کھیلتے}} ہیں۔'],['open-book','باجی کتاب {{پڑھتی}} ہے۔']],2));
 mo(57,'میری گڑیا',
  F('پیراگراف کے حصے لکھیں۔',['پہلا جملہ: {{میرے پاس ایک خوبصورت گڑیا ہے۔}}','آخری جملہ: {{گُل میری سب سے پیاری کھلونا ہے۔}}'],1,1),
  WR('اپنے پسندیدہ کھلونے کے بارے میں ایک جملہ لکھیں۔',[L]));
 mo(58,'سردیوں کا دن',
  BK(['بارش','چھتری','کیچڑ','پکوڑے','قوس قزح']),
  F('اب بارش کے دن کا پیراگراف مکمل کریں۔',['آج صبح سے {{بارش}} ہو رہی ہے۔','میں {{چھتری}} لے کر باہر گیا۔','گلی میں {{کیچڑ}} ہو گیا تھا۔','امی نے گرم گرم {{پکوڑے}} بنائے۔','شام کو آسمان پر {{قوس قزح}} نکلی۔'],1,1));
 mo(59,'گنتی کے سوال',
  WP('اور سوال حل کریں۔',['استانی نے ۴ پیراگراف لکھوائے۔ ہر پیراگراف میں ۵ جملے تھے۔ کل {{۲۰}} جملے۔','حمزہ نے ۹ جملے لکھے۔ ۲ جملے الگ تھے، اس نے کاٹ دیے۔ {{۷}} جملے بچے۔','کاپی میں ۱۲ صفحے خالی تھے۔ زینب نے ۵ صفحوں پر لکھا۔ {{۷}} صفحے خالی ہیں۔','ایک جملے میں ۶ الفاظ ہیں۔ دو جملوں میں {{۱۲}} الفاظ ہیں۔']),
  CN(['memo','pencil'],'سارہ نے ۳ جملے لکھے، پھر ۲ اور لکھے۔ اس کے پیراگراف میں ۵ جملے ہیں۔ ہر جملے کے آخر میں ختمہ (۔) لگا۔','جملے گنیں'));
 mo(60,'میرا پیراگراف',
  NO('<b>جانچ کی فہرست</b>: ☐ پہلا جملہ بتاتا ہے کہ کس بارے میں ہے &nbsp; ☐ سب جملے ایک ہی بات پر ہیں &nbsp; ☐ جوڑنے والے الفاظ &nbsp; ☐ ہر جملے کے آخر میں (۔)'),
  CH('اپنا پیراگراف دیکھیں۔ کیا آپ نے یہ کیا؟',[['چار یا پانچ جملے لکھے',0],['کوئی الگ جملہ نہیں',0]],HN));
 addPages(S,'مختصر پیراگراف لکھنا',[
  pg('آسان مشق ★: پیراگراف|Paragraph Warm-up ★','بڑے پیراگراف پڑھ کر سنائیں۔ بچہ جملے گنے اور خالی جگہ پُر کرے۔','Read a tiny paragraph, count its sentences and complete easy sentences.',
   CN(['memo','pencil'],'ایک بات کے بارے میں چند جملے مل کر <b>پیراگراف</b> بناتے ہیں۔','پیراگراف'),
   TR('الف۔ لفظ پر لکھیں۔',['جملہ'],4),
   PA('میرا کتا\nمیرا کتا بھورا ہے۔ اس کا نام موتی ہے۔ وہ گیند سے کھیلتا ہے۔'),
   CH('ب۔ صحیح جواب چنیں۔',[['پیراگراف کس بارے میں ہے؟',['کتے کے','بلی کے'],0],['کتنے جملے ہیں؟',['تین','دس'],0]]),
   BK(['بھورا','گیند']),
   F('ج۔ خالی جگہ پُر کریں۔',['میرا کتا {{بھورا}} ہے۔','وہ {{گیند}} سے کھیلتا ہے۔'],2,1)),
  pg('مشکل مشق ★★★: پیراگراف|Paragraph Challenge ★★★','غور سے پڑھیں۔ غلطیاں ٹھیک کریں اور اپنا پیراگراف لکھیں۔','Fix a paragraph, join sentences and plan and write a paragraph.',
   PA('میرا اسکول بہت بڑا ہے اس میں ایک لائبریری ہے۔ مجھے سموسے پسند ہیں۔ ہمارے اسکول کا میدان سبز ہے'),
   CH('الف۔ اس پیراگراف میں کیا غلطی ہے؟',[['ایک جملہ اسکول کے بارے میں نہیں۔',0],['پہلے جملے کے بیچ میں ختمہ (۔) نہیں۔',0],['آخری جملے کے آخر میں ختمہ نہیں۔',0],['پیراگراف میں کوئی جملہ نہیں۔',1]],SG),
   F('ب۔ دو جملے ایک بنائیں۔',['مجھے آم پسند ہیں۔ مجھے کیلے پسند ہیں۔ ← مجھے آم {{اور}} کیلے پسند ہیں۔','میں نے چھتری لی۔ بارش ہو رہی تھی۔ ← میں نے چھتری لی {{کیونکہ}} بارش ہو رہی تھی۔'],1,1),
   WR('ج۔ "سردیوں کی چھٹیاں" پر پانچ جملوں کا پیراگراف لکھیں۔ اور، لیکن یا پھر ضرور لکھیں۔',[L,L,L])),
  pg('جانچ: پیراگراف (۱)|Topic Test: Paragraphs (1)','بڑے سوال پڑھ کر سنائیں اور ۱۴ میں سے نمبر دیں۔','Check knowing what a paragraph is, first sentences and odd sentences.',
   SC('۱۴','۶','۷','۱۰','۱۱','۱۴'),
   PA('ہمارا گاؤں\nہمارا گاؤں دریا کے کنارے ہے۔ وہاں ہرے بھرے کھیت ہیں۔ کسان گندم اگاتے ہیں۔ شام کو بچے کھیتوں میں کھیلتے ہیں۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['پیراگراف کس بارے میں ہے؟',['گاؤں','شہر'],0],['گاؤں کہاں ہے؟',['دریا کے کنارے','پہاڑ پر'],0],['کسان کیا اگاتے ہیں؟',['گندم','چائے'],0],['کتنے جملے ہیں؟',['چار','آٹھ'],0]]),
   CH('۲۔ الگ جملہ چنیں۔ (۲ نمبر)',[['چاند رات کو چمکتا ہے۔ / تارے بھی چمکتے ہیں۔ / میں نے روٹی کھائی۔',['میں نے روٹی کھائی۔','تارے بھی چمکتے ہیں۔'],0],['میری نانی کہانیاں سناتی ہیں۔ / مچھلی تیرتی ہے۔ / وہ مجھے پیار کرتی ہیں۔',['مچھلی تیرتی ہے۔','وہ مجھے پیار کرتی ہیں۔'],0]])),
  pg('جانچ: پیراگراف (۲)|Topic Test: Paragraphs (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check joining words, putting sentences in order and writing a paragraph.',
   BK(['اور','لیکن','کیونکہ']),
   F('۳۔ جوڑنے والا لفظ لکھیں۔ (۳ نمبر)',['میں نے دودھ {{اور}} بسکٹ لیے۔','دھوپ تھی {{لیکن}} ہوا ٹھنڈی تھی۔','میں سو گیا {{کیونکہ}} میں تھکا ہوا تھا۔'],1,1),
   F('۴۔ ۱ سے ۳ تک ترتیب دیں۔ (۳ نمبر)',['پھر بیج بوئے۔ {{۲}}','پہلے مٹی کھودی۔ {{۱}}','آخر میں پانی دیا۔ {{۳}}'],1,1),
   WR('۵۔ "میرا پسندیدہ کھیل" پر دو جملے لکھیں۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: پیراگراف|Word Mat: Paragraphs','یہ تختی سامنے رکھیں۔ پیراگراف لکھتے وقت اس سے مدد لیں۔','Know the parts of a paragraph, joining and order words, and how to check your work.',
   CN(['memo','pencil','open-book'],'پیراگراف ایک ہی بات کے بارے میں چند جملے ہیں۔ پہلا جملہ بتاتا ہے کہ بات کس کے بارے میں ہے۔','پیراگراف'),
   NO('<span style="font-size:22px"><b>حصے</b>: پہلا جملہ · بیچ کے جملے · آخری جملہ<br><b>جوڑنے والے الفاظ</b>: اور · لیکن · کیونکہ · پھر<br><b>ترتیب کے الفاظ</b>: پہلے · پھر · اس کے بعد · آخر میں</span>'),
   NO('<b>یاد رکھیں</b>: ہر جملے کے آخر میں ختمہ (۔) لگائیں۔ جو جملہ بات سے الگ ہو، اسے کاٹ دیں۔'),
   NO('<b>شروع کے جملے</b>: میرا نام ... ہے۔ · مجھے ... بہت پسند ہے۔ · ہمارے گھر میں ... ہے۔ · آج کا دن ... تھا۔'),
   NO('<b>مثال</b>: مجھے سردی کا موسم پسند ہے۔ اس میں ہم گرم کپڑے پہنتے ہیں۔ امی گاجر کا حلوہ بناتی ہیں۔ دوپہر کو ہم دھوپ میں کھیلتے ہیں۔'),
   BK(['پیراگراف','جملہ','ختمہ','ترتیب','موضوع']))]);

 /* ---- Topic 14: سردی کی نظم ---- */
 mo(62,'مشکل الفاظ',
  BK(['دھند','شبنم','اونی','دستانے','شوق سے']),
  F('نئے الفاظ جملوں میں لکھیں۔',['صبح اتنی {{دھند}} تھی کہ کچھ نظر نہیں آیا۔','گھاس پر {{شبنم}} چمک رہی تھی۔','دادی نے مجھے {{اونی}} ٹوپی دی۔','سردی میں ہم ہاتھوں میں {{دستانے}} پہنتے ہیں۔','بچوں نے کہانی {{شوق سے}} سنی۔'],1,1));
 mo(63,'ہم قافیہ الفاظ',
  CH('کون سا لفظ ہم قافیہ ہے؟',[['رات',['بات','دن'],0],['گاڑی',['ساڑی','بس'],0],['مور',['شور','بلی'],0],['پانی',['کہانی','دودھ'],0]]));
 mo(64,'نظم پوری کریں',
  BK(['سویرے','سڑک','چڑیاں','لال','شال']),
  F('اور سطریں پوری کریں۔',['صبح {{سویرے}} دھند جو چھائی','{{سڑک}} پہ کچھ بھی دے نہ دکھائی','{{چڑیاں}} گائیں میٹھے گانے','ہاتھ ہیں ٹھنڈے، ناک ہے {{لال}}','گرم دستانے، اونی {{شال}}'],1,1));
 mo(65,'سوال جواب',
  WR('پورے جملے میں جواب لکھیں۔',['پتوں پر کیا تھا؟ '+L,'بچوں نے دوپہر کو کیا کیا؟ '+L,'آپ کو سردی کی کون سی چیز پسند ہے؟ '+L]),
  CH('صحیح یا غلط؟',[['نظم گرمی کے بارے میں ہے۔',1],['بچوں نے شال اوڑھی اور دستانے پہنے۔',0]],SG));
 mo(66,'سردی کی چیزیں',
  CP('یہ چیز سردی کی ہے یا گرمی کی؟',[['gloves','دستانے',0],['soft-ice-cream','قلفی اور آئس کریم',1],['scarf','مفلر',0],['watermelon','تربوز',1]],['سردی','گرمی']));
 mo(67,'گرمی یا سردی؟',
  SO('اور الفاظ۔ صحیح خانے میں لکھیں۔',['سردی','گرمی'],['کینو','تربوز','مونگ پھلی','قلفی','انگیٹھی','پسینہ','سویٹر','لو'],[0,1,0,1,0,1,0,1]));
 mo(68,'نظم کا مطلب',
  CH('اور سطریں۔ مطلب چنیں۔',[['پتوں پر شبنم کے دانے',['پتوں پر پانی کی ننھی بوندیں تھیں','پتوں پر دانے پڑے تھے'],0],['چڑیاں گائیں میٹھے گانے',['چڑیاں پیاری آواز میں بول رہی تھیں','چڑیاں رو رہی تھیں'],0]]),
  WR('نظم کی کون سی سطر آپ کو سب سے اچھی لگی؟',[L]));
 mo(69,'گنتی کے سوال',
  WP('اور سوال حل کریں۔',['دادی نے ۳ مفلر اور ۴ ٹوپیاں بنائیں۔ کل {{۷}} چیزیں بنیں۔','ابو ۱۰ کینو لائے۔ ہم نے ۶ کھا لیے۔ {{۴}} کینو بچے۔','ہر بچے نے ۲ موزے پہنے۔ ۵ بچوں نے {{۱۰}} موزے پہنے۔','نظم میں ۵ جوڑے ہم قافیہ ہیں۔ ہر جوڑے میں ۲ لفظ۔ کل {{۱۰}} لفظ۔']),
  CN(['peanuts','hot-beverage'],'امی نے ۱۲ مونگ پھلیاں ۳ بچوں میں برابر بانٹیں۔ ہر بچے کو ۴ ملیں۔ سردی کی شام کا مزہ!','بانٹنا'));
 mo(70,'میری نظم',
  BK(['رضائی','چائے','آگ','دھوپ']),
  F('سطریں پوری کریں۔',['رات کو اوڑھی گرم {{رضائی}}','صبح کو پی لی گرم {{چائے}}'],1,1),
  CH('ہم قافیہ لفظ چنیں۔',[['رضائی',['مٹھائی','کمبل'],0]]));
 addPages(S,'سردی کی نظم',[
  pg('آسان مشق ★: سردی کی نظم|Winter Poem Warm-up ★','بڑے نظم کی پہلی چار سطریں پڑھ کر سنائیں۔ بچہ ساتھ دہرائے۔','Say four lines of the poem, trace a word, name winter things and find rhymes.',
   CN(['snowflake','gloves'],'سردی میں ٹھنڈ ہوتی ہے۔ ہم گرم کپڑے پہنتے ہیں۔ <b>نظم</b> میں سطروں کی آخری آواز ملتی ہے۔','سردی'),
   TR('الف۔ لفظ پر لکھیں۔',['سردی'],4),
   BK(['دستانے','موزے','مفلر']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['gloves','{{دستانے}}'],['socks','{{موزے}}'],['scarf','{{مفلر}}']],3),
   CH('ج۔ ہم قافیہ لفظ چنیں۔',[['لال',['شال','ٹوپی'],0],['دانے',['گانے','پتے'],0],['چھائی',['دکھائی','سردی'],0]])),
  pg('مشکل مشق ★★★: سردی کی نظم|Winter Poem Challenge ★★★','نظم خود پڑھیں۔ سوچ کر جواب دیں اور اپنی سطریں لکھیں۔','Explain lines, fix a wrong rhyme and write new rhyming lines.',
   PA(POEM),
   F('الف۔ کیوں؟ جواب لکھیں۔',['ناک لال کیوں تھی؟ {{سردی کی وجہ سے}}','سڑک پر کچھ نظر کیوں نہیں آ رہا تھا؟ {{دھند کی وجہ سے}}'],1,1),
   CH('ب۔ کون سا لفظ ہم قافیہ نہیں؟',[['',['شال','لال','ٹوپی'],2],['',['گانے','دانے','پھول'],2]]),
   WR('ج۔ گرمی کی دوپہر پر دو ہم قافیہ سطریں لکھیں۔',[L,L])),
  pg('جانچ: سردی کی نظم (۱)|Topic Test: Winter Poem (1)','بڑے سوال پڑھ کر سنائیں اور ۱۵ میں سے نمبر دیں۔','Check understanding of the poem and its new words.',
   SC('۱۵','۶','۷','۱۱','۱۲','۱۵'),
   PA(POEM.replace('سردی کی صبح\n','')),
   CH('۱۔ صحیح جواب چنیں۔ (۳ نمبر)',[['صبح کیا چھائی تھی؟',['دھند','دھوپ'],0],['پتوں پر کیا تھا؟',['شبنم','برف'],0],['چڑیاں کیا کر رہی تھیں؟',['گا رہی تھیں','سو رہی تھیں'],0]]),
   MA('۲۔ الفاظ کو معنی سے ملائیں۔ (۳ نمبر)',['شبنم','اونی','دھند'],['پتوں پر پانی کی بوندیں','اون سے بنا ہوا','کہرا'])),
  pg('جانچ: سردی کی نظم (۲)|Topic Test: Winter Poem (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check rhyming words, winter and summer words and writing a line.',
   F('۳۔ ہم قافیہ لفظ لکھیں۔ (۳ نمبر)',['لال: {{شال}}','دانے: {{گانے}}','بنایا: {{کھایا}}'],3,1),
   SO('۴۔ سردی یا گرمی؟ (۴ نمبر)',['سردی','گرمی'],['لحاف','لسی','کینو','پنکھا'],[0,1,0,1]),
   WR('۵۔ سردی کے بارے میں ایک سطر لکھیں۔ (۱ نمبر)',[L]),
   CH('۶۔ صحیح یا غلط؟ (۱ نمبر)',[['ہم قافیہ لفظوں کی آخری آواز ایک جیسی ہوتی ہے۔',0]],SG),
   HOW),
  pg('الفاظ کی تختی: سردی کی نظم|Word Mat: Winter Poem','یہ تختی سامنے رکھیں۔ نظم پڑھتے اور لکھتے وقت اس سے مدد لیں۔','Know the poem\'s new words, rhyming pairs and winter words.',
   CN(['snowflake','fog','hot-beverage'],'سردی کی صبح میں دھند چھاتی ہے، پتوں پر شبنم ہوتی ہے اور ہم گرم کپڑے پہنتے ہیں۔','سردی کی نظم'),
   NO('<span style="font-size:22px"><b>نئے الفاظ</b><br>دھند: کہرا، جس میں کچھ نظر نہ آئے · شبنم: صبح پتوں پر پانی کی بوندیں<br>اونی: اون سے بنا · سویرے: صبح جلدی · شوق سے: خوشی اور چاہت سے</span>'),
   NO('<b>ہم قافیہ جوڑے</b>: چھائی / دکھائی · دانے / گانے · لال / شال · آئی / لگائی · بنایا / کھایا'),
   NO('<b>سردی کی چیزیں</b>: دستانے · موزے · مفلر · کوٹ · شال · رضائی · لحاف · مونگ پھلی · کینو · گاجر کا حلوہ · چائے'),
   NO('<b>یاد رکھیں</b>: ہم قافیہ لفظوں کی آخری آواز ایک جیسی ہوتی ہے۔'),
   BK(['نظم','سطر','ہم قافیہ','شاعر','موسم']))]);

 /* ---- Topic 15: کہانی اور سوالات ---- */
 mo(71,'کہانی پڑھیں',
  CH('اور جملے۔ درست یا غلط؟',[['حمزہ سائیکل پر اسکول جاتا ہے۔',1],['بستے میں ہوم ورک کی کاپی تھی۔',0],['اب حمزہ اترنے سے پہلے چیزیں دیکھتا ہے۔',0]],['درست','غلط']));
 mo(72,'مشکل الفاظ',
  BK(['پریشان','چھٹی','جلدی','فکر','ہمیشہ']),
  F('یہ الفاظ جملوں میں لکھیں۔',['دو بجے اسکول کی {{چھٹی}} ہوتی ہے۔','کھلونا ٹوٹا تو منا {{پریشان}} ہو گیا۔','دیر ہو رہی تھی، اس لیے ہم {{جلدی}} چلے۔','امی نے کہا: {{فکر}} نہ کرو، سب ٹھیک ہو جائے گا۔','میں {{ہمیشہ}} سچ بولتا ہوں۔'],1,1));
 mo(73,'سوال جواب',
  WR('پورے جملے میں جواب لکھیں۔',['حمزہ کس جماعت میں پڑھتا ہے؟ '+L,'حمزہ پریشان کیوں ہوا؟ '+L,'حمزہ نے چچا کریم سے کیا کہا؟ '+L]),
  CH('کس نے کہا؟',[['"فکر نہ کرو، ہم وین والے چچا کو فون کرتے ہیں۔"',['امی','حمزہ'],0],['"شکریہ چچا جان!"',['حمزہ','امی'],0]]));
 mo(74,'کہانی کی ترتیب',
  BK(['اترا','یاد','فون','بستہ']),
  CY('تصویریں دیکھیں۔ خالی جگہ پُر کریں۔',[['bus','حمزہ جلدی میں وین سے {{اترا}}۔'],['house','گھر پہنچ کر اسے بستہ {{یاد}} آیا۔'],['mobile-phone','امی نے چچا کو {{فون}} کیا۔'],['backpack','چچا کریم {{بستہ}} لے آئے۔']]));
 mo(75,'کہانی کے کردار',
  MA('کردار کو اس کے کام سے ملائیں۔',['حمزہ','امی','چچا کریم'],['بستہ وین میں بھول گیا','وین والے چچا کو فون کیا','شام کو بستہ گھر لے آئے']),
  WR('آپ کو کون سا کردار سب سے اچھا لگا؟ کیوں؟',[L,L]));
 mo(76,'الٹے الفاظ',
  BK(['دیر','اداس','بھول','چڑھا']),
  F('جملے میں الٹ لفظ لکھیں۔',['حمزہ جلدی میں اترا۔ اگلے دن وہ {{دیر}} سے اٹھا۔','بستہ ملا تو وہ خوش ہوا۔ بستہ گم ہوا تو وہ {{اداس}} تھا۔','اسے بستہ یاد آیا۔ وہ بستہ {{بھول}} گیا تھا۔','وہ وین سے اترا۔ صبح وہ وین میں {{چڑھا}} تھا۔'],1,1));
 mo(77,'احساسات',
  BK(['خوش','اداس','پریشان','حیران']),
  F('احساس کا لفظ لکھیں۔',['سالگرہ کا تحفہ ملا تو مریم {{خوش}} ہوئی۔','دوست شہر چھوڑ گیا تو علی {{اداس}} ہوا۔','چابی نہیں مل رہی تھی، ابو {{پریشان}} تھے۔','اچانک برف گرنے لگی تو سب {{حیران}} رہ گئے۔'],1,1),
  WR('آپ کب بہت خوش ہوئے تھے؟ ایک جملہ لکھیں۔',[L]));
 mo(78,'اچھی عادتیں',
  CH('آپ کیا کریں گے؟',[['کلاس سے جاتے وقت',['اپنی چیزیں دیکھ کر بستے میں رکھیں گے','سب کچھ میز پر چھوڑ دیں گے'],0],['کسی کی گم شدہ چیز ملے تو',['استاد کو دے دیں گے','اپنے پاس رکھ لیں گے'],0],['کوئی مدد کرے تو',['شکریہ کہیں گے','چپ رہیں گے'],0]]),
  WR('اپنی ایک اچھی عادت لکھیں۔',[L]));
 mo(79,'گنتی کے سوال',
  WP('اور سوال حل کریں۔',['چچا کریم کی وین میں صبح ۹ بچے بیٹھے، پھر ۵ اور بیٹھ گئے۔ کل {{۱۴}} بچے۔','حمزہ کے بستے میں ۱۰ پنسلیں تھیں۔ ۳ ٹوٹ گئیں۔ {{۷}} ٹھیک ہیں۔','وین روز ۲ چکر لگاتی ہے۔ ۵ دن میں {{۱۰}} چکر۔','گم شدہ چیزوں کے ڈبے میں ۶ بوتلیں اور ۴ ٹوپیاں ہیں۔ کل {{۱۰}} چیزیں۔']),
  CN(['bus','alarm-clock'],'وین صبح ۷ بجے آتی ہے اور ۸ بجے اسکول پہنچتی ہے۔ سفر ایک گھنٹے کا ہے۔ حمزہ ۲ بجے چھٹی کے بعد گھر آتا ہے۔','وقت اور گنتی'));
 mo(80,'سبق اور تصویر',
  CH('اس کہانی کا سبق کیا ہے؟',[['',['اپنی چیزوں کا خیال رکھیں','وین میں نہ بیٹھیں','ہوم ورک نہ کریں'],0],['',['مدد کرنے والے کا شکریہ ادا کریں','کسی سے بات نہ کریں','ہمیشہ جلدی کریں'],0]]),
  NO('<b>سبق</b> وہ اچھی بات ہے جو کہانی ہمیں سکھاتی ہے۔ حمزہ نے سیکھا کہ اترنے سے پہلے اپنی چیزیں دیکھ لینی چاہییں۔'));
 addPages(S,'کہانی اور سوالات',[
  pg('آسان مشق ★: کہانی اور سوالات|Story Warm-up ★','بڑے کہانی پڑھ کر سنائیں۔ بچہ تصویریں دیکھ کر جواب دے۔','Listen to a short story, trace a word, name the pictures and answer easy questions.',
   CN(['boy','backpack'],'حمزہ اپنا بستہ وین میں بھول گیا۔ چچا کریم بستہ واپس لے آئے۔','گم شدہ بستہ'),
   TR('الف۔ لفظ پر لکھیں۔',['بستہ'],4),
   BK(['وین','بستہ','کتابیں']),
   FP('ب۔ تصویر دیکھیں۔ نام لکھیں۔',[['bus','{{وین}}'],['backpack','{{بستہ}}'],['books','{{کتابیں}}']],3),
   CH('ج۔ ہاں یا نہیں؟',[['کیا حمزہ بستہ بھول گیا؟',0],['کیا بستہ لال تھا؟',1],['کیا چچا کریم بستہ لائے؟',0]],HN)),
  pg('مشکل مشق ★★★: کہانی اور سوالات|Story Challenge ★★★','نئی کہانی خود پڑھیں۔ سوچ کر جواب دیں۔','Read a new story, explain why, find the lesson and write a new ending.',
   PA('چھتری کہاں گئی؟\nبارش کے دن مریم اپنی پیلی چھتری اسکول لے گئی۔ چھٹی کے وقت بارش رک گئی اور وہ چھتری کلاس میں بھول گئی۔ اگلے دن استانی صاحبہ نے پوچھا: "یہ پیلی چھتری کس کی ہے؟" مریم نے ہاتھ اٹھایا اور شکریہ کہا۔'),
   F('الف۔ کیوں؟ جواب لکھیں۔',['مریم چھتری کیوں بھول گئی؟ {{کیونکہ بارش رک گئی تھی۔}}','مریم نے ہاتھ کیوں اٹھایا؟ {{کیونکہ چھتری اس کی تھی۔}}'],1,1),
   CH('ب۔ حمزہ اور مریم کی کہانیوں میں کیا ایک جیسا ہے؟',[['',['دونوں اپنی چیز بھول گئے','دونوں نے بارش میں کھیلا'],0],['',['دونوں کی چیز واپس مل گئی','دونوں کی چیز ٹوٹ گئی'],0]]),
   WR('ج۔ اگر استانی صاحبہ چھتری نہ دیکھتیں تو کیا ہوتا؟ نیا آخر لکھیں۔',[L])),
  pg('جانچ: کہانی اور سوالات (۱)|Topic Test: Story and Questions (1)','بڑے سوال پڑھ کر سنائیں اور ۱۶ میں سے نمبر دیں۔','Check reading a story, answering questions and word meanings.',
   SC('۱۶','۷','۸','۱۲','۱۳','۱۶'),
   PA('نئی دوست\nرابعہ کی کلاس میں ایک نئی لڑکی آئی۔ اس کا نام ثنا تھا۔ ثنا بہت خاموش تھی۔ وقفے میں رابعہ نے اسے اپنے ساتھ کھیلنے بلایا۔ دونوں نے مل کر رسی کودی۔ ثنا مسکرانے لگی۔ اب دونوں پکی دوست ہیں۔'),
   CH('۱۔ صحیح جواب چنیں۔ (۴ نمبر)',[['نئی لڑکی کا نام کیا تھا؟',['ثنا','رابعہ'],0],['ثنا کیسی تھی؟',['خاموش','شرارتی'],0],['دونوں نے کیا کھیلا؟',['رسی کودنا','کرکٹ'],0],['کھیل کے بعد ثنا نے کیا کیا؟',['مسکرانے لگی','رونے لگی'],0]]),
   MA('۲۔ الفاظ کو معنی سے ملائیں۔ (۴ نمبر)',['خاموش','وقفہ','پکی دوست','مسکرانا'],['چپ چاپ','کھیل اور کھانے کا وقت','بہت گہری دوست','ہلکا سا ہنسنا'])),
  pg('جانچ: کہانی اور سوالات (۲)|Topic Test: Story and Questions (2)','دونوں صفحوں کے نمبر جمع کریں۔','Check story order, feelings and the lesson of the story.',
   F('۳۔ واقعات کو ترتیب سے نمبر دیں۔ (۴ نمبر)',['دونوں نے رسی کودی۔ {{۳}}','کلاس میں نئی لڑکی آئی۔ {{۱}}','اب دونوں پکی دوست ہیں۔ {{۴}}','رابعہ نے ثنا کو کھیلنے بلایا۔ {{۲}}'],1,1),
   CH('۴۔ ثنا کیسا محسوس کر رہی تھی؟ (۲ نمبر)',[['پہلے دن، جب کوئی دوست نہیں تھا',['اکیلی','خوش'],0],['رسی کودنے کے بعد',['خوش','اداس'],0]]),
   WR('۵۔ اس کہانی کا سبق لکھیں۔ (۲ نمبر)',[L]),
   HOW),
  pg('الفاظ کی تختی: کہانی اور سوالات|Word Mat: Story and Questions','یہ تختی سامنے رکھیں۔ کہانی پڑھتے اور جواب لکھتے وقت اس سے مدد لیں۔','Know question words, story parts, feeling words and how to answer in full sentences.',
   CN(['open-book','thinking-face','backpack'],'کہانی پڑھ کر ہم سوال پوچھتے ہیں: کون؟ کیا؟ کہاں؟ کب؟ کیوں؟ جواب پورے جملے میں لکھتے ہیں۔','کہانی اور سوالات'),
   NO('<span style="font-size:22px"><b>سوال کے الفاظ</b>: کون؟ (کردار) · کیا؟ (کام یا چیز) · کہاں؟ (جگہ) · کب؟ (وقت) · کیوں؟ (وجہ) · کیسے؟ (طریقہ)<br><b>کہانی کے حصے</b>: شروع · مسئلہ · حل · آخر · سبق</span>'),
   NO('<b>احساسات</b>: خوش · اداس · پریشان · حیران · شرمندہ · ڈرا ہوا · مطمئن'),
   NO('<b>پورا جملہ</b>: سوال: حمزہ اسکول کیسے جاتا ہے؟ &nbsp; جواب: حمزہ <b>وین میں</b> اسکول جاتا ہے۔'),
   NO('<b>نئے الفاظ</b>: پریشان · چھٹی · جلدی · فکر · ہمیشہ · شکریہ'),
   BK(['کہانی','کردار','سوال','جواب','سبق','احساس']))]);
});

/* D65: Grade 2 Science topics 1 to 4 (Living and non-living; Plants; Animal habitats; Food and teeth).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const LN=['living','non-living'],FG=['energy','body-building','protective'],HB=['land','water','both'];

 /* ---- Topic 1: Living and non-living ---- */
 mo(1,'Living or Non-living?',
  CN(['seedling','dog','rock'],'Living things <b>grow</b>, <b>breathe</b>, <b>eat</b>, <b>move</b>, <b>feel</b> and <b>have young</b>. Non-living things cannot do all of these.','How can we tell?'),
  CP('B. Living or non-living? Circle.',[['deciduous-tree','a tree',0],['robot','a robot',1],['butterfly','a butterfly',0],['teddy-bear','a teddy',1],['mushroom','a mushroom',0],['bicycle','a bicycle',1]],LN));
 mo(2,'Signs of Life',
  CN(['baby','hatching-chick','seedling'],'All living things have young ones. A baby grows into a child, a chick hatches from an egg and a seed grows into a new plant.','Living things have young'),
  BK(['grow','breathe','young','feel','food']),
  F('B. Use the words in the box.',['A puppy will {{grow}} into a dog.','Fish {{breathe}} with their gills.','A hen has {{young}} ones called chicks.','We {{feel}} hot and cold with our skin.','A goat eats grass for {{food}}.'],1));
 mo(3,'What Living Things Need',
  CP('B. What does it need most here? Circle.',[['fish','a fish',1],['potted-plant','a plant',0],['bird','a bird in winter',2]],['sunlight','water to live in','shelter']),
  CH('C. True or false? Circle.',[['Plants need sunlight to make food.',0],['A rock needs water to grow.',1],['People need air to breathe.',0],['Animals need shelter to keep safe.',0]],TF));
 addPages(S,'Living and non-living',[
  pg('Living and Non-living Warm-up ★','Start here if this topic is new. Go round the room and point to living and non-living things.','Tell living things from non-living things.',
   CN(['cat','chair'],'A cat is <b>living</b>. It eats, breathes and grows. A chair is <b>non-living</b>. It does not eat, breathe or grow.','Living or non-living'),
   CP('A. Living or non-living? Circle.',[['dog','a dog',0],['rock','a rock',1],['tulip','a flower',0],['pencil','a pencil',1],['fish','a fish',0],['soccer-ball','a ball',1]],LN),
   BK(['eat','grow','breathe']),
   F('B. Use the words in the box.',['Living things {{eat}} food.','Living things {{grow}} bigger.','Living things {{breathe}} air.'],1)),
  pg('Living and Non-living Challenge ★★★','Read each question on your own first. A grown-up can help.','Use all the signs of life to decide tricky cases.',
   CH('A. True or false? Circle.',[['Fire grows, so it is living.',1],['A seed is living even though it looks still.',0],['A dead leaf was once living.',0],['Clouds move, so they are living.',1],['Plants breathe through their leaves.',0]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['goat','tree','robot'],2],['',['stone','worm','rose'],0],['',['sun','frog','ant'],0]]),
   SO('C. Sort them. Was it once living, or never living?',['Was once living','Never living'],['wooden table','glass','paper','plastic toy','cotton shirt','stone'],[0,1,0,1,0,1]),
   WR('D. Hamza says a toy robot is alive because it walks and talks. Is he right? Why?',['______________________________________'])),
  pg('Topic Test: Living and Non-living (1)','A grown-up reads the instructions and marks the test out of 20.','Check sorting living and non-living things.',
   SC(20,10,16),
   CP('1. Living or non-living? Circle. (6 marks)',[['horse','a horse',0],['automobile','a car',1],['sunflower','a sunflower',0],['chair','a chair',1],['ant','an ant',0],['mobile-phone','a phone',1]],LN),
   CH('2. Circle the sign of life. (4 marks)',[['',['grows','shines'],0],['',['is hard','breathes'],1],['',['has young','is round'],0],['',['is heavy','needs food'],1]])),
  pg('Topic Test: Living and Non-living (2)','Add up your marks from both pages.','Check what living things do and need.',
   CH('3. True or false? Circle. (6 marks)',[['All living things grow.',0],['A rock needs food.',1],['Plants are living things.',0],['A kite is living because it flies.',1],['Animals have young ones.',0],['Living things need water.',0]],TF),
   BK(['air','water','food','shelter']),
   F('4. Use the words in the box. (4 marks)',['We breathe {{air}}.','A fish lives in {{water}}.','A cow eats grass for {{food}}.','A nest gives a bird {{shelter}}.'],1),
   HOW),
  pg('Word Mat: Living and Non-living','Keep this mat on the table. Read the words together.','Know the key words and facts about living things.',
   CN(['dog','deciduous-tree','person'],'<b>living</b>: people, animals and plants. They grow, breathe, eat, move, feel and have young.','Living'),
   CN(['rock','chair','automobile'],'<b>non-living</b>: rocks, water, chairs, cars, toys. They cannot do all the signs of life.','Non-living'),
   CN(['bowl-with-spoon','droplet','wind-face','house'],'Living things need <b>food</b>, <b>water</b>, <b>air</b> and <b>shelter</b>. Plants also need <b>sunlight</b>.','What living things need'),
   NO('<b>Signs of life</b>: move · breathe · feel · grow · have young · need food · get rid of waste<br><b>Tricky ones</b>: a car moves but does not grow · fire grows but does not breathe or have young · a seed is living'),
   BK(['living','non-living','grow','breathe','young','food','shelter']),
   DR('Draw one living thing and one non-living thing you saw today.',80))]);

 /* ---- Topic 2: Plants ---- */
 mo(4,'Parts and Jobs',
  CN(['tulip','seedling'],'The <b>roots</b> hold the plant in the soil. The <b>stem</b> holds the plant up. The <b>leaves</b> make food. The <b>flower</b> makes seeds.','Parts of a plant'),
  BK(['carrot','spinach','potato','peas']),
  FP('B. Which part do we eat? Use the words in the box.',[['carrot','root: {{carrot}}'],['leafy-green','leaf: {{spinach}}'],['potato','stem: {{potato}}'],['beans','seed: {{peas}}']],2),
  CH('C. Circle the right part.',[['It is often green and flat.',['leaf','root'],0],['It grows under the ground.',['root','flower'],0]]));
 mo(5,'How a Plant Grows',
  BK(['seed','seedling','flowering','seeds']),
  CY('A plant\'s life cycle. Use the words in the box.',[['beans','{{seed}}'],['seedling','{{seedling}}'],['potted-plant','young plant'],['tulip','{{flowering}} plant'],['red-apple','fruit with {{seeds}}']],1),
  CN(['droplet','sun','seedling'],'A seed needs <b>water</b>, <b>air</b> and <b>warmth</b> to start growing. This is called <b>germination</b>. The first root grows down and the shoot grows up.','Germination'));
 mo(6,'Plant Experiment',
  PA('Ali put two plants on a sunny window. He watered Plant 1 every day. He did not water Plant 2.'),
  CH('B. Answer about Ali\'s test.',[['After a week, which plant drooped?',['Plant 1','Plant 2'],1],['What did Ali change?',['the water','the sunlight'],0],['What did Ali keep the same?',['the sunny window','the water'],0]]),
  WR('C. Plan your own test. Does a plant need light? What will you change?',['I will change ______________________________.','I will keep ______________________ the same.']));
 addPages(S,'Plants',[
  pg('Plants Warm-up ★','Start here if plants are new. Look at a real plant and touch each part.','Name the parts of a plant and what a plant needs.',
   CN(['potted-plant'],'A plant has <b>roots</b>, a <b>stem</b>, <b>leaves</b> and <b>flowers</b>.','Parts of a plant'),
   BK(['roots','stem','leaves','flower']),
   F('A. Use the words in the box.',['The {{roots}} are under the soil.','The {{stem}} holds the plant up.','The {{leaves}} are green.','The {{flower}} is bright and pretty.'],1),
   CP('B. Does a plant need it? Circle yes or no.',[['droplet','water',0],['sun','sunlight',0],['candy','sweets',1],['wind-face','air',0]],YN),
   CH('C. Circle the right one.',[['A seed grows into a ...',['plant','stone'],0],['Plants grow in ...',['soil','plastic'],0]])),
  pg('Plants Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain plant parts, growth and fair tests.',
   CH('A. True or false? Circle.',[['Plants eat soil for food.',1],['Leaves make food using sunlight.',0],['A potato is a stem that grows under the ground.',0],['Roots take in water from the soil.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "The stem carries water to the leaves."',0],['Umar says: "A seed needs light to start growing."',1],['Aiza says: "Fruits keep the seeds safe."',0]],YN),
   CY('C. Put the life cycle in order. Write 1 to 4.',[['tulip','{{3}} flowering plant'],['beans','{{1}} seed'],['red-apple','{{4}} fruit with seeds'],['seedling','{{2}} seedling']]),
   WR('D. A plant in a dark cupboard turned yellow. Why?',['______________________________________'])),
  pg('Topic Test: Plants (1)','A grown-up reads the instructions and marks the test out of 20.','Check plant parts and their jobs.',
   SC(20,10,16),
   MA('1. Match each part to its job. Write the letter in the box. (5 marks)',['root','stem','leaf','flower','fruit'],['takes in water','holds the plant up','makes food','makes seeds','keeps seeds safe']),
   CP('2. Which part do we eat? Circle. (5 marks)',[['carrot','a carrot',0],['leafy-green','spinach',1],['red-apple','an apple',2],['broccoli','broccoli',3],['beans','beans',4]],['root','leaf','fruit','flower','seed'])),
  pg('Topic Test: Plants (2)','Add up your marks from both pages.','Check how plants grow and what they need.',
   CH('3. True or false? Circle. (6 marks)',[['A seed grows into a seedling.',0],['Plants need sunlight to make food.',0],['The root grows up into the air.',1],['A plant with no water will droop.',0],['Flowers make seeds.',0],['Plants do not need air.',1]],TF),
   BK(['germination','sunlight','water','seeds']),
   F('4. Use the words in the box. (4 marks)',['When a seed starts to grow it is called {{germination}}.','Leaves need {{sunlight}} to make food.','Roots take in {{water}}.','A fruit has {{seeds}} inside.'],1),
   HOW),
  pg('Word Mat: Plants','Keep this mat on the table. Read the words together.','Know the key words and facts about plants.',
   CN(['potted-plant'],'<b>roots</b>: hold the plant, take in water · <b>stem</b>: holds it up, carries water · <b>leaves</b>: make food · <b>flower</b>: makes seeds','Plant parts'),
   CN(['beans','seedling','tulip','red-apple'],'seed → seedling → young plant → flowering plant → fruit with seeds → seed','Life cycle'),
   CN(['sun','droplet','wind-face'],'Plants need <b>sunlight</b>, <b>water</b>, <b>air</b>, <b>soil</b> and <b>space</b> to grow well.','What plants need'),
   NO('<b>Parts we eat</b>: roots: carrot, radish · stems: potato, sugarcane · leaves: spinach, lettuce · flowers: cauliflower, broccoli · fruits: mango, apple · seeds: peas, rice<br><b>Fair test</b>: change one thing, keep everything else the same'),
   BK(['root','stem','leaf','flower','fruit','seed','germination','seedling']),
   DR('Draw a plant. Label the roots, stem, leaves and flower.',80))]);

 /* ---- Topic 3: Animal habitats ---- */
 mo(7,'Where Do They Live?',
  CN(['desert','water-wave','evergreen-tree','snow-capped-mountain'],'A <b>habitat</b> is the place where an animal lives. It gives the animal food, water and shelter.','What is a habitat?'),
  CP('B. Where does it live? Circle.',[['penguin','a penguin',2],['lion','a lion',0],['octopus','an octopus',1],['cactus','a cactus',3]],['grassland','sea','icy land','desert']));
 mo(8,'Water or Land?',
  CP('B. Land, water or both? Circle.',[['frog','a frog',2],['dog','a dog',0],['shark','a shark',1],['duck','a duck',2],['elephant','an elephant',0],['crocodile','a crocodile',2]],HB),
  CH('C. True or false? Circle.',[['A whale lives in the sea.',0],['A camel lives in a pond.',1],['A frog can live on land and in water.',0]],TF));
 mo(9,'Made for Their Home',
  CN(['camel','polar-bear','fish'],'Animals have body parts that help them live in their habitat. A camel has wide feet for sand. A polar bear has thick fur for the cold. A fish has gills and fins for water.','Made to fit'),
  MA('B. Match the body part to how it helps. Write the letter in the box.',['long eyelashes on a camel','sharp claws on an eagle','fins on a fish','white fur on a polar bear'],['keep out sand','catch food','help it swim','hide in the snow']),
  WR('C. Choose an animal. Write one body part that helps it live in its home.',['______________________________________','______________________________________']));
 addPages(S,'Animal habitats',[
  pg('Animal Habitats Warm-up ★','Start here if habitats are new. Talk about where animals at the zoo first came from.','Match animals to simple habitats.',
   CN(['fish','camel','owl'],'A fish lives in <b>water</b>. A camel lives in the <b>desert</b>. An owl lives in a <b>forest</b>.','Animal homes'),
   CP('A. Land or water? Circle.',[['fish','a fish',1],['lion','a lion',0],['spouting-whale','a whale',1],['goat','a goat',0],['shark','a shark',1],['horse','a horse',0]],['land','water']),
   BK(['desert','sea','pond','forest']),
   F('B. Use the words in the box.',['A camel lives in the {{desert}}.','A whale lives in the {{sea}}.','A frog lives near a {{pond}}.','A tiger lives in a {{forest}}.'],1)),
  pg('Animal Habitats Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how animals suit their habitats.',
   CH('A. True or false? Circle.',[['A polar bear would be happy in the desert.',1],['A duck\'s webbed feet help it swim.',0],['A fish breathes air with lungs.',1],['A cactus stores water in its thick stem.',0],['An eagle has sharp eyes to spot food far away.',0]],TF),
   CH('B. Which animal does not belong in this habitat? Circle it.',[['Sea:',['shark','octopus','camel'],2],['Desert:',['lizard','penguin','camel'],1],['Icy land:',['polar bear','penguin','parrot'],2]]),
   CH('C. What would happen? Circle.',[['A fish is taken out of water.',['it cannot breathe','it walks away'],0],['A pond dries up in summer.',['frogs lose their home','frogs grow bigger'],0]]),
   WR('D. Why do people need to keep forests and rivers clean?',['______________________________________','______________________________________'])),
  pg('Topic Test: Animal Habitats (1)','A grown-up reads the instructions and marks the test out of 20.','Check matching animals to habitats.',
   SC(20,10,16),
   CP('1. Where does it live? Circle. (6 marks)',[['camel','a camel',0],['spouting-whale','a whale',1],['polar-bear','a polar bear',2],['owl','an owl',3],['penguin','a penguin',2],['shark','a shark',1]],['desert','sea','icy land','forest']),
   SO('2. Sort the animals. (4 marks)',['Land','Water'],['goat','octopus','lion','fish'],[0,1,0,1])),
  pg('Topic Test: Animal Habitats (2)','Add up your marks from both pages.','Check how animals suit their homes.',
   CH('3. Circle the answer. (6 marks)',[['A fish breathes with',['gills','lungs'],0],['A polar bear has thick',['fur','scales'],0],['A camel has wide feet to walk on',['sand','ice'],0],['A duck has webbed feet to',['swim','dig'],0],['An eagle catches food with its',['claws','tail'],0],['A frog can live',['on land and in water','only in the sea'],0]]),
   BK(['habitat','shelter','gills','desert']),
   F('4. Use the words in the box. (4 marks)',['The place where an animal lives is its {{habitat}}.','A cave gives a bear {{shelter}}.','Fish breathe with {{gills}}.','The Thar is a hot {{desert}} in Pakistan.'],1),
   HOW),
  pg('Word Mat: Animal Habitats','Keep this mat on the table. Read the words together.','Know the key words and facts about habitats.',
   CN(['desert','camel','lizard'],'<b>desert</b>: hot and dry · camel, lizard, snake, cactus','Desert'),
   CN(['water-wave','spouting-whale','octopus'],'<b>sea</b>: salty water · whale, shark, octopus, fish','Sea'),
   CN(['evergreen-tree','owl','parrot'],'<b>forest</b>: many trees · owl, parrot, tiger, monkey','Forest'),
   CN(['snowflake','polar-bear','penguin'],'<b>icy land</b>: very cold · polar bear, penguin, seal','Icy land'),
   NO('<b>pond</b>: frog, duck, fish · <b>grassland</b>: lion, zebra, deer<br><b>Made to fit</b>: gills and fins for swimming · thick fur for cold · wide feet for sand · webbed feet for water · sharp claws to catch food'),
   BK(['habitat','desert','sea','forest','pond','shelter','gills','fur']),
   DR('Draw an animal in its habitat.',80))]);

 /* ---- Topic 4: Food and teeth ---- */
 mo(10,'Food Groups',
  CP('B. Which food group? Circle.',[['flatbread','roti',0],['glass-of-milk','milk',1],['red-apple','an apple',2],['potato','a potato',0],['fish','fish',1],['broccoli','broccoli',2]],FG));
 mo(11,'Our Teeth',
  CN(['tooth','toothbrush'],'Children have <b>20 milk teeth</b>. They fall out and <b>adult teeth</b> grow in their place. Adults have <b>32 teeth</b>.','Milk teeth and adult teeth'),
  CP('B. Good or bad for teeth? Circle.',[['toothbrush','brushing twice a day',0],['lollipop','sweets all day',1],['carrot','crunchy vegetables',0],['cup-with-straw','fizzy drinks',1]],['good','bad']),
  CH('C. True or false? Circle.',[['Molars are at the back of the mouth.',0],['Canines are flat teeth for grinding.',1],['We should visit a dentist.',0]],TF));
 mo(12,'A Balanced Meal',
  CN(['cooked-rice','pot-of-food','green-salad'],'A <b>balanced meal</b> has food from all three groups, like rice or roti, daal or chicken, and salad or fruit. Drink plenty of water too.','A balanced meal'),
  CH('B. What is missing from this meal? Circle.',[['rice and chicken',['protective food','energy food'],0],['egg and salad',['energy food','body-building food'],0],['roti and potato',['body-building and protective food','energy food'],0]]),
  DR('C. Draw a balanced lunchbox. Label each food.',120));
 addPages(S,'Food and teeth',[
  pg('Food and Teeth Warm-up ★','Start here if this topic is new. Name the foods on your plate at dinner.','Choose healthy food and look after teeth.',
   CN(['red-apple','toothbrush'],'Healthy food helps us grow. We brush our teeth to keep them clean and strong.','Food and teeth'),
   CP('A. Healthy or not healthy? Circle.',[['banana','a banana',0],['lollipop','a lollipop',1],['carrot','a carrot',0],['doughnut','a doughnut',1],['egg','an egg',0],['candy','sweets',1]],['healthy','not healthy']),
   BK(['twice','teeth','water']),
   F('B. Use the words in the box.',['Brush your teeth {{twice}} a day.','Sweets can hurt our {{teeth}}.','Drink plenty of {{water}}.'],1)),
  pg('Food and Teeth Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain food groups and tooth care.',
   CH('A. True or false? Circle.',[['Rice and roti are body-building foods.',1],['Eggs and daal help us grow.',0],['Fruit and vegetables protect us from illness.',0],['Incisors are for cutting food.',0],['It is fine to skip brushing at night.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['rice','roti','egg'],2],['',['spinach','fish','orange'],1],['',['incisor','molar','tongue'],2]]),
   CH('C. Spot the mistake. Is the child right? Circle yes or no.',[['Rida says: "A meal of only chips is balanced."',1],['Zain says: "Molars grind our food."',0],['Noor says: "Milk teeth fall out and adult teeth grow."',0]],YN),
   WR('D. Plan a balanced breakfast. Name one food from each group.',['______________________________________','______________________________________'])),
  pg('Topic Test: Food and Teeth (1)','A grown-up reads the instructions and marks the test out of 24.','Check the three food groups.',
   SC(24,12,19),
   SO('1. Sort the foods. (6 marks)',['Energy','Body-building','Protective'],['rice','eggs','mango','roti','daal','spinach'],[0,1,2,0,1,2]),
   CP('2. Healthy or not healthy? Circle. (6 marks)',[['green-salad','salad',0],['lollipop','a lollipop',1],['glass-of-milk','milk',0],['doughnut','a doughnut',1],['banana','a banana',0],['candy','sweets',1]],['healthy','not healthy'])),
  pg('Topic Test: Food and Teeth (2)','Add up your marks from both pages.','Check teeth and a balanced meal.',
   MA('3. Match the tooth to its job. Write the letter in the box. (3 marks)',['incisors','canines','molars'],['cutting','tearing','grinding']),
   CH('4. True or false? Circle. (3 marks)',[['Children have 20 milk teeth.',0],['Sugar is good for our teeth.',1],['A balanced meal has food from all groups.',0]],TF),
   BK(['twice','dentist','balanced','water']),
   F('5. Use the words in the box. (4 marks)',['Brush your teeth {{twice}} a day.','A {{dentist}} checks our teeth.','A {{balanced}} meal keeps us healthy.','Drink {{water}} instead of fizzy drinks.'],1),
   WR('6. Write two things you do to keep your teeth healthy. (2 marks)',['1. ________________  2. ________________']),
   HOW),
  pg('Word Mat: Food and Teeth','Keep this mat on the table. Read the words together.','Know the key words and facts about food and teeth.',
   CN(['cooked-rice','flatbread','potato'],'<b>energy foods</b>: rice, roti, bread, potato, butter','Energy'),
   CN(['egg','fish','glass-of-milk'],'<b>body-building foods</b>: eggs, fish, meat, milk, daal, beans','Body-building'),
   CN(['red-apple','carrot','leafy-green'],'<b>protective foods</b>: fruits and vegetables','Protective'),
   CN(['tooth','toothbrush'],'<b>incisors</b>: cut · <b>canines</b>: tear · <b>molars</b>: grind<br>20 milk teeth · 32 adult teeth','Our teeth'),
   NO('<b>Healthy teeth</b>: brush twice a day · eat fewer sweets · drink water, not fizzy drinks · visit the dentist<br><b>Balanced meal</b>: food from all three groups and a glass of water'),
   BK(['energy','body-building','protective','balanced','incisor','canine','molar','dentist']))]);
});

/* D66: Grade 2 Science topics 5 to 8 (Water; Earth and sky; Materials; Push and pull) */
DEPTH.push(({addPages})=>{const S='g2-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const NM=['natural','man-made'],PP=['push','pull'],SW=['saving','wasting'];

 /* ---- Topic 5: Water ---- */
 mo(13,'Uses of Water',
  CN(['potable-water','shower','tractor'],'We use water every day: to <b>drink</b>, to <b>cook</b>, to <b>wash</b> and to <b>grow crops</b>. Factories and power stations use water too.','Water is precious'),
  FP('B. How is water used here? Write the word.',[['potable-water','{{drinking}}'],['cooking','{{cooking}}'],['shower','{{bathing}}'],['tractor','{{farming}}']],2),
  WP('C. Solve.',['Ali drinks 6 glasses of water a day. In 2 days he drinks {{12}} glasses.']));
 mo(14,'The Water Cycle',
  BK(['evaporation','condensation','rain','collection']),
  CY('B. The water cycle. Use the words in the box.',[['sun','{{evaporation}}: water heats and rises'],['cloud','{{condensation}}: vapour cools into clouds'],['cloud-with-rain','{{rain}}: drops fall'],['water-wave','{{collection}}: water flows to the sea']],1),
  CH('C. True or false? Circle.',[['Clouds are made of tiny drops of water.',0],['Water vapour can be seen like smoke.',1],['Rain fills rivers, lakes and dams.',0]],TF));
 mo(15,'Save Water',
  CN(['droplet','potable-water'],'Only a little of the Earth\'s water is fresh water we can drink. Pakistan needs to save water, so every drop counts.','Why save water?'),
  CP('B. Saving or wasting? Circle.',[['shower','a short shower',0],['bathtub','a full bath every day',1],['bucket','washing the car with a bucket',0],['droplet','a dripping tap',1]],SW),
  WR('C. Write two ways your family can save water.',['1. __________________________________','2. __________________________________']));
 addPages(S,'Water',[
  pg('Water Warm-up ★','Start here if this topic is new. Turn on a tap together and talk about where the water goes.','Name uses of water and simple ways to save it.',
   CN(['droplet','potable-water'],'We need water to <b>drink</b>, <b>cook</b> and <b>wash</b>. Plants and animals need water too.','We need water'),
   BK(['drink','wash','cook','plants']),
   FP('A. Use the words in the box.',[['potable-water','we {{drink}} it'],['soap','we {{wash}} with it'],['cooking','we {{cook}} with it'],['potted-plant','{{plants}} need it']],2),
   CP('B. Saving or wasting water? Circle.',[['toothbrush','tap off while brushing',0],['droplet','tap left running',1],['bucket','using a bucket',0],['shower','a very long shower',1]],SW),
   CH('C. Circle the right one.',[['Rain falls from',['clouds','trees'],0],['We should',['save water','waste water'],0]])),
  pg('Water Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain the water cycle and how to save water.',
   CH('A. True or false? Circle.',[['The sun makes water evaporate from seas.',0],['Water vapour cools and turns into clouds.',0],['The same water is used again and again in the water cycle.',0],['Sea water is fine to drink.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Clouds are made of smoke."',1],['Hira says: "Puddles dry up because the sun warms the water."',0]],YN),
   CY('C. Put the water cycle in order. Write 1 to 4.',[['cloud-with-rain','{{3}} rain falls'],['sun','{{1}} the sun warms the sea'],['water-wave','{{4}} water flows back to the sea'],['cloud','{{2}} clouds form']],1),
   WR('D. Wet clothes dry faster on a sunny day. Why?',['______________________________________'])),
  pg('Topic Test: Water (1)','A grown-up reads the instructions and marks the test out of 20.','Check uses of water and saving water.',
   SC(20,10,16),
   FP('1. How is water used? Write the word. (4 marks)',[['potable-water','{{drinking}}'],['cooking','{{cooking}}'],['shower','{{bathing}}'],['tractor','{{farming}}']],2),
   CP('2. Saving or wasting? Circle. (6 marks)',[['toothbrush','tap off while brushing',0],['droplet','a leaking tap',1],['bucket','washing the car with a bucket',0],['shower','a long shower',1],['potted-plant','watering plants in the evening',0],['bathtub','overfilling the bath',1]],SW)),
  pg('Topic Test: Water (2)','Add up your marks from both pages.','Check the water cycle.',
   BK(['evaporation','condensation','rain','collection']),
   F('3. Use the words in the box. (4 marks)',['The sun heats water and it rises. This is {{evaporation}}.','Water vapour cools and makes clouds. This is {{condensation}}.','Heavy clouds give {{rain}}.','Water flows back into seas. This is {{collection}}.'],1),
   CH('4. True or false? Circle. (6 marks)',[['Clouds are tiny drops of water.',0],['Water vapour is a gas.',0],['We can drink sea water.',1],['Rain fills rivers and dams.',0],['Ice is frozen water.',0],['Saving water does not matter.',1]],TF),
   HOW),
  pg('Word Mat: Water','Keep this mat on the table. Read the words together.','Know the key words and facts about water.',
   CN(['potable-water','cooking','shower','tractor'],'<b>uses</b>: drinking · cooking · washing · bathing · farming · factories','Uses of water'),
   CN(['sun','cloud','cloud-with-rain','water-wave'],'<b>evaporation</b> → <b>condensation</b> → <b>rain</b> → <b>collection</b> → and round again','The water cycle'),
   CN(['ice','droplet','cloud'],'Water can be <b>solid</b> (ice), <b>liquid</b> (water) or <b>gas</b> (water vapour).','Three forms'),
   NO('<b>Save water</b>: turn off the tap while brushing · fix leaks · use a bucket, not a hose · take short showers · reuse water for plants'),
   BK(['water vapour','evaporation','condensation','rain','collection','fresh water','leak','save']),
   DR('Draw the water cycle with arrows.',80))]);

 /* ---- Topic 6: Earth and sky ---- */
 mo(16,'Day and Night',
  CN(['globe-showing-asia-australia','sun'],'The Earth <b>spins</b> like a top. The side facing the Sun has <b>day</b>. The side facing away has <b>night</b>. One full spin takes <b>24 hours</b>.','Why we have day and night'),
  CP('B. Day or night? Circle.',[['sunrise','sunrise',0],['owl','an owl hunting',1],['glowing-star','stars shining',1],['school','going to school',0]],['day','night']),
  CH('C. Circle the answer.',[['The Sun rises in the',['east','west'],0],['One spin of the Earth takes',['24 hours','one week'],0]]));
 mo(17,'Sun, Moon and Earth',
  CN(['sun','globe-showing-asia-australia','full-moon'],'The <b>Sun</b> is a star. It is huge and very hot. The <b>Earth</b> goes round the Sun in one <b>year</b>. The <b>Moon</b> goes round the Earth in about one <b>month</b>.','Our place in space'),
  MA('B. Match. Write the letter in the box.',['the Sun','the Earth','the Moon','stars'],['a star','our planet','goes round the Earth','far away suns']),
  CH('C. True or false? Circle.',[['The Moon makes its own light.',1],['The Earth is round like a ball.',0],['We should never look straight at the Sun.',0]],TF));
 mo(18,'Shapes of the Moon',
  BK(['new moon','crescent','half moon','full moon']),
  FP('B. Name the shape of the Moon. Use the words in the box.',[['new-moon','{{new moon}}'],['waxing-crescent-moon','{{crescent}}'],['first-quarter-moon','{{half moon}}'],['full-moon','{{full moon}}']],2),
  CH('C. Circle the answer.',[['The Moon shines because',['sunlight falls on it','it is on fire'],0],['A full moon looks like a',['circle','thin line'],0]]));
 addPages(S,'Earth and sky',[
  pg('Earth and Sky Warm-up ★','Start here if this topic is new. Look at the sky in the day and at night together.','Name things in the day and night sky.',
   CN(['sun','crescent-moon','star'],'In the day we see the <b>Sun</b>. At night we see the <b>Moon</b> and the <b>stars</b>.','Day and night sky'),
   CP('A. Day or night? Circle.',[['sun','the Sun shines',0],['crescent-moon','the Moon glows',1],['glowing-star','stars twinkle',1],['sunrise','the sky gets light',0]],['day','night']),
   BK(['Sun','Moon','Earth','stars']),
   F('B. Use the words in the box.',['The {{Sun}} gives us light.','We live on the {{Earth}}.','The {{Moon}} goes round the Earth.','We see {{stars}} at night.'],1)),
  pg('Earth and Sky Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain day and night and the Moon\'s shapes.',
   CH('A. True or false? Circle.',[['The Sun moves round the Earth to make day and night.',1],['The Earth spins once every 24 hours.',0],['The Moon changes shape because we see different parts lit by the Sun.',0],['The Sun is the nearest star to Earth.',0],['When it is day in Pakistan, it is day everywhere.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['Sun','Moon','star'],1],['',['crescent','full moon','rainbow'],2],['',['Earth','Moon','cloud'],2]]),
   CY('C. Put the Moon shapes in order, from new to full. Write 1 to 4.',[['full-moon','{{4}}'],['new-moon','{{1}}'],['first-quarter-moon','{{3}}'],['waxing-crescent-moon','{{2}}']]),
   WR('D. Sana shines a torch on a ball in a dark room. What do the torch and the ball stand for?',['The torch is the ______________. The ball is the ______________.'])),
  pg('Topic Test: Earth and Sky (1)','A grown-up reads the instructions and marks the test out of 20.','Check the Sun, Moon and Earth.',
   SC(20,10,16),
   MA('1. Match. Write the letter in the box. (4 marks)',['the Sun','the Earth','the Moon','a year'],['a star','our planet','goes round the Earth','time for Earth to go round the Sun']),
   CP('2. Day or night? Circle. (6 marks)',[['sunrise','sunrise',0],['owl','owls hunt',1],['glowing-star','stars twinkle',1],['school','children at school',0],['crescent-moon','the Moon glows',1],['sun','the Sun is high',0]],['day','night'])),
  pg('Topic Test: Earth and Sky (2)','Add up your marks from both pages.','Check day and night and Moon shapes.',
   BK(['new moon','crescent','half moon','full moon']),
   FP('3. Name the Moon shape. (4 marks)',[['new-moon','{{new moon}}'],['waxing-crescent-moon','{{crescent}}'],['first-quarter-moon','{{half moon}}'],['full-moon','{{full moon}}']],2),
   CH('4. True or false? Circle. (6 marks)',[['The Earth spins.',0],['The Sun rises in the west.',1],['The Moon makes its own light.',1],['The Earth is round.',0],['One spin of the Earth takes 24 hours.',0],['Never look straight at the Sun.',0]],TF),
   DR('Draw the Moon as you saw it last night. (no marks)',80),
   HOW),
  pg('Word Mat: Earth and Sky','Keep this mat on the table. Read the words together.','Know the key words and facts about the Earth and sky.',
   CN(['sun'],'<b>Sun</b>: a star · huge and hot · gives light and heat','Sun'),
   CN(['globe-showing-asia-australia'],'<b>Earth</b>: our planet · spins once in 24 hours · goes round the Sun in one year','Earth'),
   CN(['full-moon'],'<b>Moon</b>: goes round the Earth in about a month · shines with sunlight','Moon'),
   CN(['new-moon','waxing-crescent-moon','first-quarter-moon','waxing-gibbous-moon','full-moon'],'new moon → crescent → half moon → gibbous → full moon','Moon shapes'),
   NO('<b>Day</b>: our side faces the Sun · <b>Night</b>: our side faces away<br>The Sun rises in the <b>east</b> and sets in the <b>west</b>. Never look straight at the Sun.'),
   BK(['spin','orbit','planet','star','crescent','full moon','sunrise','sunset']))]);

 /* ---- Topic 7: Materials ---- */
 mo(19,'Natural or Man-made?',
  CN(['wood','rock','window'],'<b>Natural</b> materials come from nature: wood, stone, wool, cotton. <b>Man-made</b> materials are made by people: plastic, glass, paper.','Where materials come from'),
  CP('B. What is it made of? Circle.',[['chair','a chair',0],['window','a window',1],['spoon','a spoon',2],['t-shirt','a T-shirt',3]],['wood','glass','metal','cotton']));
 mo(20,'Properties',
  CN(['window','sponge','magnet'],'A <b>property</b> tells us what a material is like: hard or soft, rough or smooth, see-through or not, stretchy, bendy, waterproof, strong.','What is a property?'),
  CH('B. Circle the material that fits.',[['It is see-through.',['glass','wood'],0],['It soaks up water.',['sponge','plastic'],0],['It bends and stretches.',['rubber','stone'],0],['It is hard and strong.',['metal','paper'],0],['It is soft and warm.',['wool','glass'],0]]),
  CH('C. True or false? Circle.',[['All metals are see-through.',1],['A brick is hard.',0],['Paper tears easily.',0]],TF));
 mo(21,'Right Material',
  BK(['hard','waterproof','see-through','soft','strong','bendy']),
  F('B. Use the words in the box.',['A bridge is steel because steel is {{strong}}.','A house is brick because brick is {{hard}}.','A raincoat must be {{waterproof}}.','Window glass is {{see-through}}.','A pillow is {{soft}}.','A plastic straw is {{bendy}}.'],1),
  CP('C. Good choice or silly choice? Circle.',[['umbrella-with-rain-drops','a paper umbrella',1],['scissors','metal scissors',0],['window','a wooden window',1],['socks','wool socks',0]],['good','silly']),
  WR('D. Why is a frying pan made of metal and not plastic?',['______________________________________']));
 addPages(S,'Materials',[
  pg('Materials Warm-up ★','Start here if materials are new. Touch things in the kitchen and say what they are made of.','Name common materials.',
   CN(['wood','rock','spoon','window'],'Things are made of <b>materials</b> like wood, stone, metal, glass, plastic and cloth.','What is it made of?'),
   CP('A. What is it made of? Circle.',[['chair','a chair',0],['spoon','a spoon',1],['window','a window',2],['brick','a brick',3]],['wood','metal','glass','clay']),
   BK(['soft','hard','see-through']),
   F('B. Use the words in the box.',['A rock is {{hard}}.','A teddy is {{soft}}.','Glass is {{see-through}}.'],1),
   CH('C. Natural or man-made? Circle.',[['wood',0],['plastic',1],['stone',0]],NM)),
  pg('Materials Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why we choose materials for a job.',
   CH('A. True or false? Circle.',[['Glass is made from sand.',0],['Paper is made from wood.',0],['A chocolate teapot would work well.',1],['Wool comes from sheep.',0],['Metal is a good material for a pillow.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['wood','cotton','plastic'],2],['',['glass','water','brick'],1],['',['spoon','fork','pillow'],2]]),
   SO('C. Sort them. Waterproof or not waterproof?',['Waterproof','Not waterproof'],['plastic','paper','rubber','cotton','glass','tissue'],[0,1,0,1,0,1]),
   WR('D. Design a lunchbox. Which material will you use? Why?',['I will use ______________ because it is ______________.'])),
  pg('Topic Test: Materials (1)','A grown-up reads the instructions and marks the test out of 20.','Check natural and man-made materials.',
   SC(20,10,16),
   CH('1. Natural or man-made? Circle. (6 marks)',[['wood',0],['plastic',1],['wool',0],['glass',1],['stone',0],['paper',1]],NM),
   CP('2. What is it made of? Circle. (4 marks)',[['chair','a chair',0],['window','a window',1],['spoon','a spoon',2],['t-shirt','a T-shirt',3]],['wood','glass','metal','cotton']),
   DR('Draw something made of wood. (no marks)',50)),
  pg('Topic Test: Materials (2)','Add up your marks from both pages.','Check properties of materials.',
   MA('3. Match the material to its property. (4 marks)',['glass','rubber','sponge','metal'],['see-through','stretchy','soaks up water','strong and shiny']),
   BK(['waterproof','soft','strong','hard']),
   F('4. Use the words in the box. (4 marks)',['A raincoat is plastic because it is {{waterproof}}.','A pillow is cotton because it is {{soft}}.','A bridge is steel because it is {{strong}}.','A wall is brick because it is {{hard}}.'],1),
   WR('5. Name one thing made of wood and one made of plastic. (2 marks)',['wood: ________________  plastic: ________________']),
   HOW),
  pg('Word Mat: Materials','Keep this mat on the table. Read the words together.','Know the key words and facts about materials.',
   CN(['wood','rock','ewe','t-shirt'],'<b>natural</b>: wood, stone, wool, cotton, clay','Natural'),
   CN(['window','roll-of-paper','spoon'],'<b>man-made</b>: plastic, glass, paper, steel, nylon','Man-made'),
   CN(['window','sponge','umbrella-with-rain-drops'],'<b>see-through</b>: glass · <b>soaks water</b>: sponge, cloth · <b>waterproof</b>: plastic, rubber','Properties'),
   NO('<b>hard</b> / soft · <b>rough</b> / smooth · <b>stretchy</b> · <b>bendy</b> · <b>strong</b> · <b>shiny</b><br><b>Right material for the job</b>: windows of glass, raincoats of plastic, pans of metal, houses of brick'),
   BK(['material','natural','man-made','property','waterproof','see-through','flexible','strong']),
   DR('Draw something in your room. Write what it is made of.',80))]);

 /* ---- Topic 8: Push and pull ---- */
 mo(22,'Push or Pull?',
  CN(['shopping-cart','door','kite'],'A <b>force</b> is a push or a pull. We push a trolley away from us. We pull a kite string towards us.','Forces'),
  CP('B. Push or pull? Circle.',[['shopping-cart','a trolley',0],['soccer-ball','kicking a ball',0],['kite','flying a kite',1],['bucket','lifting a bucket from a well',1],['playground-slide','a friend down a slide',0],['door','opening a fridge',1]],PP),
  WR('C. Write one push and one pull you did today.',['push: ______________  pull: ______________']));
 mo(23,'Forces Change Things',
  CH('B. What did the force change? Circle.',[['A goalkeeper stops the ball.',['speed','shape'],0],['You squash a ball of clay.',['shape','direction'],0],['A batsman hits the ball to the side.',['direction','shape'],0],['You push a toy car harder.',['speed','shape'],0]]),
  CN(['cricket-game','soccer-ball'],'A force can make something <b>start</b> moving, <b>speed up</b>, <b>slow down</b>, <b>stop</b>, <b>change direction</b> or <b>change shape</b>.','What forces do'),
  CH('C. True or false? Circle.',[['A bigger push makes a ball go further.',0],['Things can move on their own with no force.',1],['Squeezing a sponge changes its shape.',0]],TF));
 mo(24,'Rough or Smooth',
  CN(['ice-skate','running-shoe'],'<b>Friction</b> is a force that slows things down. Rough surfaces have more friction. Smooth surfaces have less, so things slide further.','Friction'),
  CH('B. Where will a toy car go further? Circle.',[['',['ice','sand'],0],['',['carpet','wooden floor'],1],['',['marble floor','gravel'],0]]),
  CH('C. Is friction helping here? Circle yes or no.',[['Shoes with grip stop us slipping.',0],['Brakes slow a bicycle.',0],['A slide is smooth so we go fast.',1]],YN),
  WP('D. Solve.',['A car rolls 9 tiles on the smooth floor and 4 tiles on the mat. It went {{5}} tiles further on the floor.','Zara pushes a box 3 metres, then 3 more. It moves {{6}} metres.']));
 addPages(S,'Push and pull',[
  pg('Push and Pull Warm-up ★','Start here if forces are new. Push and pull a chair together and talk about it.','Tell a push from a pull.',
   CN(['shopping-cart','kite'],'A <b>push</b> moves things away from us. A <b>pull</b> moves things towards us.','Push and pull'),
   CP('A. Push or pull? Circle.',[['shopping-cart','a trolley',0],['kite','a kite string',1],['soccer-ball','kicking a ball',0],['door','opening a drawer',1]],PP),
   BK(['push','pull','move']),
   F('B. Use the words in the box.',['We {{push}} a swing.','We {{pull}} a rope in tug of war.','Forces make things {{move}}.'],1),
   CH('C. Circle the right one.',[['A ball goes faster with a',['hard kick','soft kick'],0],['We can change the shape of',['clay','a rock'],0]])),
  pg('Push and Pull Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain what forces do and how friction works.',
   CH('A. True or false? Circle.',[['Friction slows moving things down.',0],['A ball rolls further on grass than on a smooth floor.',1],['Opening a zip is a pull.',0],['Magnets can push and pull.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ayan says: "Ice is slippery because it has lots of friction."',1],['Mina says: "Kicking a ball changes its speed."',0],['Saad says: "A tyre has bumps to give grip."',0]],YN),
   SO('C. Sort them. More friction or less friction?',['More friction','Less friction'],['carpet','ice','sandpaper','glass','grass','polished floor'],[0,1,0,1,0,1]),
   WR('D. Plan a fair test: on which floor does a toy car roll furthest? What will you keep the same?',['I will keep ______________________ the same.'])),
  pg('Topic Test: Push and Pull (1)','A grown-up reads the instructions and marks the test out of 20.','Check pushes and pulls.',
   SC(20,10,16),
   CP('1. Push or pull? Circle. (6 marks)',[['shopping-cart','a trolley',0],['kite','a kite string',1],['soccer-ball','kicking a ball',0],['door','opening a drawer',1],['playground-slide','a friend on a swing',0],['bucket','a bucket from a well',1]],PP),
   BK(['force','faster','stop','shape']),
   F('2. Use the words in the box. (4 marks)',['A push or a pull is a {{force}}.','A harder kick makes the ball go {{faster}}.','Brakes help a bicycle {{stop}}.','Squeezing dough changes its {{shape}}.'],1)),
  pg('Topic Test: Push and Pull (2)','Add up your marks from both pages.','Check what forces do and friction.',
   CH('3. What did the force change? Circle. (4 marks)',[['A goalkeeper catches the ball.',['speed','shape'],0],['You squash clay.',['shape','direction'],0],['A bat hits the ball to the side.',['direction','shape'],0],['You push a cart harder.',['speed','shape'],0]]),
   CH('4. True or false? Circle. (6 marks)',[['Friction slows things down.',0],['Ice has lots of friction.',1],['Rough surfaces have more friction.',0],['A force can change the shape of things.',0],['Things move on their own with no force.',1],['Shoes with grip help us not slip.',0]],TF),
   DR('Draw yourself pushing or pulling something. (no marks)',80),
   HOW),
  pg('Word Mat: Push and Pull','Keep this mat on the table. Read the words together.','Know the key words and facts about forces.',
   CN(['shopping-cart','soccer-ball'],'<b>push</b>: moves a thing away from you · trolley, swing, kick','Push'),
   CN(['kite','door'],'<b>pull</b>: moves a thing towards you · kite string, drawer, tug of war','Pull'),
   CN(['cricket-game','soccer-ball'],'Forces make things <b>start</b>, <b>speed up</b>, <b>slow down</b>, <b>stop</b>, <b>change direction</b> and <b>change shape</b>.','What forces do'),
   CN(['ice-skate','running-shoe'],'<b>friction</b> slows things down · rough: more friction · smooth: less friction','Friction'),
   NO('<b>Rough</b>: carpet, grass, sandpaper, gravel · <b>Smooth</b>: ice, glass, polished floor, slide'),
   BK(['force','push','pull','speed','direction','shape','friction','grip']),
   DR('Draw yourself pushing or pulling something.',80))]);
});

/* D67: Grade 2 Science topics 9 to 12 (Light and shadows; What animals eat; Our senses; Hot and cold).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const LS=['light source','not a light source'],HCO=['herbivore','carnivore','omnivore'],HC=['hot','cold'],SAFE=['safe','not safe'];

 /* ---- Topic 9: Light and shadows ---- */
 mo(25,'Light Sources',
  CN(['sun','flashlight','candle','light-bulb'],'A <b>light source</b> makes its own light: the Sun, a torch, a candle, a lamp, a fire. The <b>Moon</b> and a <b>mirror</b> are not light sources. They only bounce back light that falls on them.','Light sources'),
  CP('B. Light source or not? Circle.',[['sun','the Sun',0],['full-moon','the Moon',1],['fire','a campfire',0],['mirror','a mirror',1],['light-bulb','a bulb that is on',0],['spoon','a shiny spoon',1]],LS));
 mo(26,'Shadows',
  CN(['flashlight','hand-with-fingers-splayed'],'Light travels in <b>straight lines</b>. When something blocks the light, a dark shape forms behind it. This dark shape is a <b>shadow</b>. Things we cannot see through are <b>opaque</b> and make dark shadows.','How a shadow forms'),
  CP('B. Will it make a dark shadow? Circle.',[['open-book','a book',0],['window','clear glass',1],['cup-with-straw','a clear plastic cup',1],['brick','a brick',0]],YN),
  CH('C. Circle the answer.',[['If the torch comes closer, the shadow gets',['bigger','smaller'],0],['A shadow shows the',['outline','colours'],0],['On a cloudy day shadows are',['faint','very dark'],0]]));
 mo(27,'Shadow Fun',
  CN(['sunrise','sun','sunset'],'In the <b>morning</b> and <b>evening</b> the Sun is low, so shadows are <b>long</b>. At <b>noon</b> the Sun is high, so shadows are <b>short</b>.','Shadows in the day'),
  CY('B. Write long or short for each shadow.',[['sunrise','morning: {{long}}'],['sun','noon: {{short}}'],['sunset','evening: {{long}}']]),
  CH('C. True or false? Circle.',[['Your shadow follows you on a sunny day.',0],['You have a shadow in a dark room with no light.',1],['A shadow is on the side away from the light.',0]],TF));
 addPages(S,'Light and shadows',[
  pg('Light and Shadows Warm-up ★','Start here if this topic is new. Switch a torch on and off together in a dim room.','Name light sources and say what a shadow is.',
   CN(['sun','light-bulb','candle'],'Light comes from the <b>Sun</b>, <b>lamps</b> and <b>candles</b>. When we block light, we make a <b>shadow</b>.','Light and shadow'),
   CP('A. Does it give light? Circle.',[['sun','the Sun',0],['candle','a candle',0],['chair','a chair',1],['flashlight','a torch',0],['open-book','a book',1],['light-bulb','a lamp',0]],YN),
   BK(['light','shadow','dark']),
   F('B. Use the words in the box.',['A lamp gives {{light}}.','At night it is {{dark}}.','My hand blocks light and makes a {{shadow}}.'],1)),
  pg('Light and Shadows Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain light sources and how shadows change.',
   CH('A. True or false? Circle.',[['The Moon is a light source.',1],['A mirror reflects light.',0],['Shadows are shortest at noon.',0],['Clear glass makes a very dark shadow.',1],['Light travels in straight lines.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "My shadow is long at noon."',1],['Hira says: "The Moon shines because the Sun lights it."',0],['Omar says: "A shadow is the same colour as the thing."',1]],YN),
   SO('C. Sort them. Makes a dark shadow or lets light through?',['Dark shadow','Lets light through'],['wood','clear glass','metal','clear water','brick','clear plastic'],[0,1,0,1,0,1]),
   WR('D. Bilal moves his toy closer to the torch. What happens to the shadow? Why?',['______________________________________'])),
  pg('Topic Test: Light and Shadows (1)','A grown-up reads the instructions and marks the test out of 20.','Check light sources.',
   SC(20,10,16),
   CP('1. Light source or not? Circle. (6 marks)',[['sun','the Sun',0],['full-moon','the Moon',1],['candle','a candle',0],['mirror','a mirror',1],['fire','a fire',0],['spoon','a shiny spoon',1]],LS),
   BK(['see','light','Sun','reflects']),
   F('2. Use the words in the box. (4 marks)',['We need light to {{see}}.','A torch gives {{light}}.','Our biggest light source is the {{Sun}}.','A mirror {{reflects}} light.'],1)),
  pg('Topic Test: Light and Shadows (2)','Add up your marks from both pages.','Check how shadows form and change.',
   CP('3. Will it make a dark shadow? Circle. (4 marks)',[['open-book','a book',0],['window','clear glass',1],['brick','a brick',0],['cup-with-straw','a clear cup',1]],YN),
   CH('4. True or false? Circle. (6 marks)',[['A shadow forms when light is blocked.',0],['Shadows are long in the morning.',0],['Shadows are long at noon.',1],['A shadow is on the side away from the light.',0],['Light can bend round a brick.',1],['A closer torch makes a bigger shadow.',0]],TF),
   DR('Draw a tree and its shadow in the evening. (no marks)',90),
   HOW),
  pg('Word Mat: Light and Shadows','Keep this mat on the table. Read the words together.','Know the key words and facts about light and shadows.',
   CN(['sun','fire','candle','light-bulb','flashlight'],'<b>light sources</b> make their own light: Sun · fire · candle · lamp · torch','Light sources'),
   CN(['full-moon','mirror'],'<b>not light sources</b>: the Moon and mirrors only <b>reflect</b> light','Reflect'),
   CN(['flashlight','hand-with-fingers-splayed'],'Light travels in <b>straight lines</b>. An <b>opaque</b> object blocks light and makes a <b>shadow</b>.','Shadows'),
   CN(['sunrise','sun','sunset'],'morning: long shadow · noon: short shadow · evening: long shadow','Shadows in the day'),
   NO('<b>Opaque</b>: wood, metal, brick, card · <b>See-through</b>: clear glass, clear water, clear plastic<br>Never look straight at the Sun.'),
   BK(['light','dark','source','reflect','shadow','opaque','see-through','straight']))]);

 /* ---- Topic 10: What animals eat ---- */
 mo(28,'Plant or Meat Eaters',
  CN(['cow','lion','bear'],'A <b>herbivore</b> eats only plants. A <b>carnivore</b> eats only meat. An <b>omnivore</b> eats plants and meat.','Who eats what?'),
  CP('B. Herbivore, carnivore or omnivore? Circle.',[['rabbit','a rabbit',0],['eagle','an eagle',1],['chicken','a hen',2],['elephant','an elephant',0]],HCO),
  BK(['plants','meat','both']),
  F('C. Use the words in the box.',['A goat is a herbivore. It eats {{plants}}.','A leopard is a carnivore. It eats {{meat}}.','A bear is an omnivore. It eats {{both}}.'],1));
 mo(29,'Food Chains',
  CN(['leafy-green','rabbit','fox'],'A <b>food chain</b> shows who eats what. The arrow means <b>is eaten by</b>. Every food chain starts with a <b>plant</b>, because plants make their own food using sunlight.','Food chains'),
  CY('B. Finish the food chain. Use: rabbit, grass, fox.',[['leafy-green','{{grass}}'],['rabbit','{{rabbit}}'],['fox','{{fox}}']]),
  CY('C. Finish the food chain. Use: leaf, frog, insect.',[['leaf-fluttering-in-wind','{{leaf}}'],['bug','{{insect}}'],['frog','{{frog}}']]));
 mo(30,'Teeth Tell',
  CN(['lion','cow','tooth'],'Meat eaters have <b>sharp, pointed teeth</b> to bite and tear meat. Plant eaters have <b>flat teeth</b> to grind grass and leaves. Omnivores, like us, have <b>both</b>.','Teeth tell us what an animal eats'),
  CP('B. What teeth does it have? Circle.',[['lion','a lion',0],['cow','a cow',1],['horse','a horse',1],['bear','a bear',2]],['sharp','flat','both']),
  BK(['tear','grind','both']),
  F('C. Use the words in the box.',['Sharp teeth help a tiger {{tear}} meat.','Flat teeth help a cow {{grind}} grass.','We have sharp and flat teeth, so we have {{both}}.'],1));
 addPages(S,'What animals eat',[
  pg('What Animals Eat Warm-up ★','Start here if this topic is new. Talk about what a cat, a goat and a hen eat.','Say what some animals eat.',
   CN(['goat','lion','chicken'],'Some animals eat <b>plants</b>. Some eat <b>meat</b>. Some eat <b>both</b>.','Animal food'),
   CP('A. Plants or meat? Circle.',[['cow','a cow eats',0],['lion','a lion eats',1],['rabbit','a rabbit eats',0],['eagle','an eagle eats',1]],['plants','meat']),
   BK(['grass','meat','seeds']),
   F('B. Use the words in the box.',['A goat eats {{grass}}.','A lion eats {{meat}}.','A sparrow eats {{seeds}}.'],1),
   CH('C. Circle the right one.',[['A cow has',['flat teeth','sharp teeth'],0],['A lion has',['sharp teeth','flat teeth'],0]])),
  pg('What Animals Eat Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain food chains and how teeth match food.',
   CH('A. True or false? Circle.',[['A herbivore eats only plants.',0],['A carnivore eats grass.',1],['Plants make their own food using sunlight.',0],['An omnivore eats plants and meat.',0],['A food chain can start with a lion.',1]],TF),
   CH('B. Which one is the odd one out? Circle it.',[['',['cow','goat','lion'],2],['',['leopard','eagle','rabbit'],2],['',['grass','leaf','fox'],2]]),
   CY('C. Put the food chain in order. Write 1 to 3.',[['snake','{{3}} snake'],['leafy-green','{{1}} plant'],['mouse','{{2}} mouse']]),
   WR('D. Sana finds a skull with sharp pointed teeth. What did the animal eat? How do you know?',['______________________________________','______________________________________'])),
  pg('Topic Test: What Animals Eat (1)','A grown-up reads the instructions and marks the test out of 20.','Check herbivores, carnivores and omnivores.',
   SC(20,10,16),
   CP('1. Herbivore, carnivore or omnivore? Circle. (6 marks)',[['cow','a cow',0],['lion','a lion',1],['bear','a bear',2],['rabbit','a rabbit',0],['eagle','an eagle',1],['chicken','a hen',2]],HCO),
   MA('2. Match. Write the letter in the box. (4 marks)',['herbivore','carnivore','omnivore','food chain'],['eats only plants','eats only meat','eats plants and meat','shows who eats what'])),
  pg('Topic Test: What Animals Eat (2)','Add up your marks from both pages.','Check food chains and teeth.',
   CY('3. Finish the food chain. Use: grass, goat, leopard. (3 marks)',[['leafy-green','{{grass}}'],['goat','{{goat}}'],['leopard','{{leopard}}']]),
   CH('4. True or false? Circle. (5 marks)',[['Every food chain starts with a plant.',0],['A lion has flat teeth.',1],['A cow grinds grass with flat teeth.',0],['People have sharp and flat teeth.',0],['A rabbit is a carnivore.',1]],TF),
   BK(['sharp','flat']),
   F('5. Use the words in the box. (2 marks)',['Meat eaters have {{sharp}} teeth.','Plant eaters have {{flat}} teeth.'],1),
   HOW),
  pg('Word Mat: What Animals Eat','Keep this mat on the table. Read the words together.','Know the key words and facts about what animals eat.',
   CN(['cow','goat','rabbit','elephant'],'<b>herbivore</b>: eats only plants · flat teeth','Plant eaters'),
   CN(['lion','leopard','eagle','shark'],'<b>carnivore</b>: eats only meat · sharp pointed teeth','Meat eaters'),
   CN(['bear','chicken','person'],'<b>omnivore</b>: eats plants and meat · sharp and flat teeth','Both'),
   CN(['leafy-green','rabbit','fox'],'<b>food chain</b>: grass → rabbit → fox · the arrow means <b>is eaten by</b> · every chain starts with a plant','Food chains'),
   NO('<b>Plants make their own food</b> from sunlight, air and water. Animals cannot, so they eat plants or other animals.'),
   BK(['herbivore','carnivore','omnivore','food chain','prey','predator','sharp','flat']))]);

 /* ---- Topic 11: Our senses ---- */
 mo(31,'Our Five Senses',
  MA('B. Match the sense to the body part. Write the letter.',['sight','hearing','smell','taste','touch'],['eyes','ears','nose','tongue','skin']));
 mo(32,'Sense Organs',
  CN(['brain','eye','ear'],'Each <b>sense organ</b> picks up something different. Eyes pick up light. Ears pick up sound. The nose picks up smells. The tongue picks up tastes. Skin picks up touch, heat and cold.','Sense organs'),
  CH('B. Which body part do we use? Circle.',[['to read a book',['eyes','nose'],0],['to hear the azan',['ears','tongue'],0],['to smell a rose',['nose','skin'],0],['to feel a cat\'s fur',['skin','ears'],0]]));
 mo(33,'Which Sense?',
  CP('B. Which sense do you use most? Circle.',[['musical-note','music on the radio',1],['rainbow','a rainbow',0],['rose','a rose',2],['lemon','lemon juice',3],['teddy-bear','a soft teddy',4],['bell','the school bell',1]],['see','hear','smell','taste','touch']));
 mo(34,'Tastes',
  CP('B. Sweet, sour or salty? Circle.',[['candy','a sweet',0],['lemon','a lemon',1],['peanuts','salted peanuts',2],['chocolate-bar','chocolate',0],['cookie','a biscuit',0],['bowl-with-spoon','plain yogurt',1]],['sweet','sour','salty']),
  F('C. Fill in the taste.',['Honey is {{sweet}}.','Imli is {{sour}}.','Crisps are {{salty}}.'],1));
 mo(35,'Touch and Feel',
  CN(['hand-with-fingers-splayed','feather','rock'],'Our <b>skin</b> tells us if things are soft or hard, rough or smooth, hot or cold, wet or dry. Our fingertips feel the most.','Touch'),
  CP('B. Soft or hard? Circle.',[['teddy-bear','a teddy',0],['rock','a rock',1],['feather','a feather',0],['spoon','a spoon',1],['sponge','a sponge',0],['brick','a brick',1]],['soft','hard']));
 mo(36,'Senses Keep Us Safe',
  CN(['warning','ear','nose'],'Our senses <b>warn us</b> of danger. We hear a car horn, see a red light, smell smoke, taste bad food and feel something too hot.','Senses keep us safe'),
  CP('B. Which sense warns you? Circle.',[['ambulance','an ambulance siren',1],['vertical-traffic-light','a red traffic light',0],['fire','smoke from a fire',2],['cooking','a hot pan',3]],['see','hear','smell','feel']),
  WR('C. You hear the fire alarm at school. What should you do?',['______________________________________']));
 mo(37,'Animal Senses',
  MA('B. Which sense is very strong? Match.',['an owl','a dog','an eagle','a bat'],['sees well at night','smells from far away','sees a mouse from high up','hears tiny sounds in the dark']),
  BK(['whiskers','ears','nose']),
  F('C. Use the words in the box.',['A cat feels its way in the dark with its {{whiskers}}.','A rabbit turns its long {{ears}} to hear.','A dog sniffs with its wet {{nose}}.'],1));
 mo(38,'The Mystery Box',
  CN(['scientist','magnifying-glass-tilted-left'],'Scientists use their senses to <b>observe</b>. In a test we make a <b>guess</b> first, then check, then write what we found.','Observe, guess, check'),
  CH('B. Which sense is the test about? Circle.',[['Guess the fruit by smelling it.',['smell','sight'],0],['Shake a box and guess what is inside.',['hearing','taste'],0],['Feel a thing in a bag and name it.',['touch','smell'],0]]),
  WR('C. Do the mystery box test. Write what you felt and your guess.',['I felt something ________________. My guess: ________________.','It was really ________________.']));
 mo(39,'Sense Sums',
  WP('More sums.',['A cat has 2 ears. 4 cats have {{8}} ears.','Sana smelled 6 flowers. 2 were roses. {{4}} were not roses.','5 children each have 1 nose. There are {{5}} noses.','Bilal tasted 3 sweet and 4 sour sweets. He tasted {{7}} sweets.']),
  CN(['eye','ear'],'We have <b>2</b> eyes, <b>2</b> ears, <b>1</b> nose and <b>1</b> tongue.','Count the sense organs'));
 mo(40,'My Senses',
  CH('A. Which senses do you use? Circle the main one.',[['to watch a cricket match',['sight','taste'],0],['to enjoy a song',['hearing','smell'],0],['to check if milk has gone bad',['smell','hearing'],0]]),
  F('B. Finish with a sense word.',['I {{see}} the stars at night.','I {{hear}} birds in the morning.'],1));
 addPages(S,'Our senses',[
  pg('Our Senses Warm-up ★','Start here if this topic is new. Point to each body part and say the sense together.','Name the five senses and the body parts.',
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'We <b>see</b> with our eyes, <b>hear</b> with our ears, <b>smell</b> with our nose, <b>taste</b> with our tongue and <b>feel</b> with our skin.','Five senses'),
   BK(['see','hear','smell','taste','feel']),
   FP('A. Use the words in the box.',[['eye','I {{see}}'],['ear','I {{hear}}'],['nose','I {{smell}}'],['tongue','I {{taste}}'],['hand-with-fingers-splayed','I {{feel}}']],2),
   CH('B. Circle the right one.',[['We have',['five senses','two senses'],0],['A bell is for',['hearing','tasting'],0]])),
  pg('Our Senses Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how senses work together and keep us safe.',
   CH('A. True or false? Circle.',[['Our senses send messages to the brain.',0],['We only feel with our hands.',1],['Food tastes less when our nose is blocked.',0],['An owl sees well at night.',0],['Spicy is one of the four main tastes.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "I use my tongue to smell."',1],['Hira says: "I use three senses to eat a mango."',0],['Zain says: "Hearing a horn keeps me safe."',0]],YN),
   SO('C. Sort them. Which sense?',['hearing','smell'],['a drum','perfume','thunder','a rose','a whistle','smoke'],[0,1,0,1,0,1]),
   WR('D. Plan a test to find which fruit your family can guess by smell only.',['I will ______________________________.'])),
  pg('Topic Test: Our Senses (1)','A grown-up reads the instructions and marks the test out of 20.','Check the five senses and sense organs.',
   SC(20,10,16),
   MA('1. Match the sense to the body part. (5 marks)',['sight','hearing','smell','taste','touch'],['eyes','ears','nose','tongue','skin']),
   CP('2. Which sense do you use most? Circle. (5 marks)',[['rainbow','a rainbow',0],['bell','a bell',1],['rose','a rose',2],['lemon','a lemon',3],['teddy-bear','a soft teddy',4]],['see','hear','smell','taste','touch'])),
  pg('Topic Test: Our Senses (2)','Add up your marks from both pages.','Check tastes, touch and safety.',
   CP('3. Sweet, sour or salty? Circle. (4 marks)',[['candy','a sweet',0],['lemon','a lemon',1],['peanuts','salted peanuts',2],['chocolate-bar','chocolate',0]],['sweet','sour','salty']),
   CH('4. Which sense warns you? Circle. (3 marks)',[['smoke in the kitchen',['smell','taste'],0],['a car horn',['hearing','touch'],0],['a red light',['sight','smell'],0]]),
   CH('5. True or false? Circle. (3 marks)',[['A dog has a strong sense of smell.',0],['We hear with our eyes.',1],['Skin can feel hot and cold.',0]],TF),
   DR('Draw something you love to smell. (no marks)',80),
   HOW),
  pg('Word Mat: Our Senses','Keep this mat on the table. Read the words together.','Know the key words and facts about the senses.',
   CN(['eye','ear','nose','tongue','hand-with-fingers-splayed'],'sight: eyes · hearing: ears · smell: nose · taste: tongue · touch: skin','The five senses'),
   CN(['candy','lemon','peanuts'],'<b>tastes</b>: sweet · sour · salty · bitter','Tastes'),
   CN(['feather','rock'],'<b>touch</b>: soft · hard · rough · smooth · hot · cold · wet · dry','Touch words'),
   CN(['owl','dog','bat'],'owl: sight at night · dog: smell · bat: hearing','Animal senses'),
   NO('Our senses send messages to the <b>brain</b>. They help us learn and keep us <b>safe</b>: we smell smoke, hear horns, see red lights and feel heat.'),
   BK(['sense','organ','sight','hearing','smell','taste','touch','brain']),
   DR('Draw your face and label the sense organs.',80))]);

 /* ---- Topic 12: Hot and cold ---- */
 mo(41,'Hot or Cold?',
  CP('B. Hot or cold? Circle.',[['sun','the Sun',0],['ice','an ice cube',1],['fire','a fire',0],['snowman','a snowman',1],['hot-beverage','hot chai',0],['snowflake','snow',1]],HC));
 mo(42,'Sort Hot and Cold',
  CN(['fire','hot-beverage','soft-ice-cream'],'<b>Hot</b> things have lots of heat. <b>Warm</b> things have some heat. <b>Cold</b> things have little heat.','Hot, warm and cold'),
  SO('B. Sort them. Warm or cold?',['warm','cold'],['a cosy blanket','a cold drink','bath water','frozen peas','a sunny wall','a snowball'],[0,1,0,1,0,1]));
 mo(43,'Picture Check',
  FP('B. Is it hot or cold? Write the word.',[['fire','{{hot}}'],['ice','{{cold}}'],['sun','{{hot}}'],['snowflake','{{cold}}']],2),
  CH('C. Which is colder? Circle.',[['',['ice cream','chai'],0],['',['snow','sand in summer'],0],['',['a fridge','a stove'],0]]));
 mo(44,'Reading a Thermometer',
  CH('B. Which temperature is hotter? Circle.',[['',['30 °C','10 °C'],0],['',['5 °C','25 °C'],1],['',['100 °C','50 °C'],0]]),
  CH('C. Which is the best temperature for each? Circle.',[['a hot summer day',['40 °C','5 °C'],0],['a cold winter night',['2 °C','35 °C'],0],['ice in the freezer',['below 0 °C','50 °C'],0]]),
  WP('D. Solve.',['It was 12 °C. It got 6 degrees warmer. Now it is {{18}} °C.']));
 mo(45,'Melting and Freezing',
  CP('B. Melting or freezing? Circle.',[['soft-ice-cream','ice cream in the sun',0],['ice','water in the freezer',1],['snowman','a snowman on a sunny day',0],['droplet','a puddle on a frosty night',1]],['melting','freezing']));
 mo(46,'Heat Moves',
  CP('B. Will it get warmer or cooler? Circle.',[['hot-beverage','hot chai left on a table',1],['glass-of-milk','cold milk left in the sun',0],['spoon','a metal spoon in hot soup',0],['ice','an ice cube in your hand',0]],['warmer','cooler']),
  BK(['hot','cold','metal','cools']),
  F('C. Use the words in the box.',['Heat moves from {{hot}} things to {{cold}} things.','A {{metal}} spoon gets hot fast.','A hot roti left out {{cools}} down.'],1));
 mo(47,'Keeping Warm',
  CP('B. Winter or summer clothes? Circle.',[['coat','a coat',0],['shorts','shorts',1],['gloves','gloves',0],['t-shirt','a T-shirt',1]],['winter','summer']),
  CN(['hot-beverage','soft-ice-cream'],'A <b>flask</b> keeps hot chai hot and cold water cold. It stops heat moving in or out.','Keeping heat in'));
 mo(48,'Safe with Heat',
  CN(['fire','warning','cooking'],'Stay safe near heat: keep away from fire and the stove, never touch a hot iron, let hot food cool first, and call a grown-up if you see smoke.','Heat safety rules'),
  CH('B. Safe or not safe? Circle.',[['Playing with matches.',1],['Blowing on hot soup before eating.',0],['Using a pot holder.',0],['Touching a hot iron.',1]],SAFE),
  WR('C. Write one heat safety rule for your kitchen.',['______________________________________']));
 mo(49,'Temperature Sums',
  WP('More sums.',['At 6 am it was 9 °C. At noon it was 21 °C. It got {{12}} degrees warmer.','Karachi is 30 °C. Quetta is 10 °C. Karachi is {{20}} degrees warmer.','Tea was 80 °C. It cooled by 20 degrees. Now it is {{60}} °C.','8 ice cubes were in a glass. 5 melted. {{3}} are left.']),
  CN(['thermometer','sun'],'To find how much warmer, <b>take away</b> the smaller number from the bigger number.','Comparing temperatures'));
 mo(50,'Ice Cube Race',
  CN(['ice','stopwatch'],'In a <b>fair test</b> we change only one thing. Here we change the place (sun or shade). We keep the same: the size of the ice cube and the kind of dish.','Fair test'),
  CH('B. What did we keep the same? Circle yes or no.',[['Same size ice cube.',0],['Same kind of dish.',0],['Same place.',1]],YN));
 addPages(S,'Hot and cold',[
  pg('Hot and Cold Warm-up ★','Start here if this topic is new. Touch a cold glass and a warm cup together and talk.','Say if things are hot or cold.',
   CN(['sun','ice'],'The <b>Sun</b> is hot. <b>Ice</b> is cold. A <b>thermometer</b> tells us how hot or cold.','Hot and cold'),
   CP('A. Hot or cold? Circle.',[['fire','a fire',0],['ice','ice',1],['hot-beverage','hot chai',0],['soft-ice-cream','ice cream',1],['sun','the Sun',0],['snowman','a snowman',1]],HC),
   BK(['coat','melts','hot']),
   F('B. Use the words in the box.',['Ice {{melts}} in the sun.','In winter I wear a {{coat}}.','Do not touch a {{hot}} pan.'],1)),
  pg('Hot and Cold Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain temperature, melting and how heat moves.',
   CH('A. True or false? Circle.',[['Water freezes at 0 °C.',0],['Heat moves from cold things to hot things.',1],['20 °C is warmer than 12 °C.',0],['A coat makes heat.',1],['A metal spoon in hot soup gets hot.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "My coat keeps my own heat in."',0],['Sana says: "Ice melts faster in the fridge."',1],['Bilal says: "Water boils at 100 °C."',0]],YN),
   WP('C. Solve.',['Murree is 4 °C and Lahore is 19 °C. Lahore is {{15}} degrees warmer.','It drops 3 degrees each hour for 3 hours. It drops {{9}} degrees.']),
   WR('D. Ali wraps one ice cube in wool and leaves one bare. Which melts first? Why?',['______________________________________','______________________________________'])),
  pg('Topic Test: Hot and Cold (1)','A grown-up reads the instructions and marks the test out of 20.','Check hot, cold and temperature.',
   SC(20,10,16),
   CP('1. Hot or cold? Circle. (6 marks)',[['fire','a fire',0],['ice','ice',1],['sun','the Sun',0],['snowflake','snow',1],['hot-beverage','hot chai',0],['soft-ice-cream','ice cream',1]],HC),
   BK(['0','100','37','thermometer']),
   F('2. Use the words in the box. (4 marks)',['We measure temperature with a {{thermometer}}.','Water freezes at {{0}} °C.','Water boils at {{100}} °C.','A healthy body is about {{37}} °C.'],1)),
  pg('Topic Test: Hot and Cold (2)','Add up your marks from both pages.','Check melting, heat moving and safety.',
   CP('3. Melting or freezing? Circle. (4 marks)',[['soft-ice-cream','ice cream in the sun',0],['ice','water in the freezer',1],['snowman','a snowman on a sunny day',0],['droplet','a puddle on a frosty night',1]],['melting','freezing']),
   CH('4. Safe or not safe? Circle. (4 marks)',[['Using oven gloves.',0],['Touching a flame.',1],['Letting hot chai cool.',0],['Playing near the stove.',1]],SAFE),
   WP('5. Solve. (2 marks)',['It was 10 °C. It got 8 degrees warmer. Now it is {{18}} °C.','Ali had 9 ice cubes. 4 melted. {{5}} are left.']),
   HOW),
  pg('Word Mat: Hot and Cold','Keep this mat on the table. Read the words together.','Know the key words and facts about hot and cold.',
   CN(['thermometer'],'A <b>thermometer</b> measures <b>temperature</b> in degrees Celsius (°C).','Temperature'),
   CN(['ice','droplet'],'ice <b>melts</b> into water when warmed · water <b>freezes</b> into ice when very cold','Melting and freezing'),
   CN(['hot-beverage','spoon'],'Heat moves from <b>hot</b> things to <b>cold</b> things.','Heat moves'),
   NO('<b>0 °C</b> water freezes · <b>37 °C</b> healthy body · <b>100 °C</b> water boils<br><b>Keep warm</b>: coat, scarf, gloves, woolly socks · <b>Stay safe</b>: oven gloves, keep away from fire and the stove'),
   BK(['hot','warm','cold','temperature','degrees','melt','freeze','heat']),
   DR('Draw something hot and something cold.',80))]);
});

/* D68: Grade 2 Science topics 13 to 15 (Magnets; Sound around us; Weather and seasons).
   Old pages topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-science';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const AR=['attract','repel'],LSO=['loud','soft'],HL=['high','low'],SW=['summer','winter'];

 /* ---- Topic 13: Magnets ---- */
 mo(51,'What Is a Magnet?',
  CP('B. Will the magnet pull it? Circle yes or no.',[['paperclip','a steel paper clip',0],['open-book','a book',1],['key','an iron key',0],['cup-with-straw','a plastic cup',1],['safety-pin','a safety pin',0],['teddy-bear','a cloth teddy',1]],YN));
 mo(52,'Will It Stick?',
  CN(['magnet','nut-and-bolt'],'Only some <b>metals</b> stick to a magnet: <b>iron</b>, <b>steel</b> and <b>nickel</b>. Many metals do not stick, like <b>gold</b>, <b>silver</b>, <b>copper</b> and <b>aluminium</b>. So not every metal is magnetic!','Not all metals'),
  CH('B. Will it stick to a magnet? Circle yes or no.',[['an iron nail',0],['a gold ring',1],['an aluminium drink can',1],['an iron gate',0],['a copper wire',1]],YN));
 mo(53,'Magnetic or Not?',
  CN(['linked-paperclips','magnet'],'<b>Magnetic</b> things are pulled by a magnet. <b>Non-magnetic</b> things are not pulled. Wood, plastic, paper, glass, cloth and rubber are never magnetic.','Magnetic or non-magnetic'),
  CP('B. Magnetic or not magnetic? Circle.',[['key','an iron key',0],['pencil','a wooden pencil',1],['scissors','steel scissors',0],['soccer-ball','a rubber ball',1],['nut-and-bolt','a steel bolt',0],['crayon','a wax crayon',1]],['magnetic','not magnetic']));
 mo(54,'North and South Poles',
  CN(['compass','snow-capped-mountain'],'The <b>Earth</b> is like a giant magnet. A <b>compass</b> needle is a tiny magnet. It always turns to point <b>north</b>, so travellers use it to find their way.','The compass'),
  CH('B. True or false? Circle.',[['Every magnet has two poles.',0],['A magnet has only one pole.',1],['A compass needle points north.',0],['The pull is weakest at the poles.',1],['Sailors use a compass to find their way.',0]],TF));
 mo(55,'Push or Pull?',
  CP('B. Attract or repel? Circle.',[['magnet','N and S',0],['magnet','N and N',1],['magnet','S and S',1],['magnet','S and N',0]],AR),
  BK(['attract','repel','push','pull']),
  F('C. Use the words in the box.',['Opposite poles {{attract}}.','Same poles {{repel}}.','Repel means to {{push}} apart.','Attract means to {{pull}} together.'],1));
 mo(56,'Through Things',
  CN(['magnet','paperclip','droplet'],'A magnet can pull <b>through</b> paper, thin card, cloth, plastic and even <b>water</b>. The thicker the thing in between, the <b>weaker</b> the pull.','Magnets work through things'),
  CP('B. Can the magnet pull the clip through it? Circle yes or no.',[['memo','one sheet of paper',0],['cup-with-straw','a thin plastic cup',0],['droplet','a glass of water',0],['books','a pile of thick books',1]],YN),
  WR('C. A paper clip is in a jar of water. How can you get it out with dry hands?',['______________________________________']));
 mo(57,'Magnets at Work',
  CH('B. Which job does a magnet do? Circle.',[['A fridge door',['stays shut','gets cold'],0],['A compass',['points north','tells the time'],0],['A crane magnet',['lifts scrap iron','lifts wood'],0]]),
  WR('C. Write one way your family uses a magnet at home.',['______________________________________']));
 mo(58,'Test It',
  CN(['magnet','linked-paperclips'],'<b>Which magnet is strongest?</b> Hang paper clips in a chain from each magnet. The magnet that holds the <b>most clips</b> is the strongest. Use the same kind of clips each time to keep the test <b>fair</b>.','A fair magnet test'));
 mo(59,'Magnet Maths',
  CN(['linked-paperclips','magnet'],'To compare two magnets, <b>take away</b> the smaller number of clips from the bigger number.','Comparing magnets'),
  WP('More sums.',['Magnet A held 9 clips. Magnet B held 14 clips. Magnet B held {{5}} more.','Sana had 20 pins. A magnet picked up 12. {{8}} pins were left.','A ring magnet held 7 clips. Two ring magnets held double. They held {{14}} clips.']));
 mo(60,'Magnet Fishing Game',
  CY('B. Number the steps to make the game. Write 1 to 4.',[['scissors','{{1}} Cut out paper fish'],['paperclip','{{2}} Put a clip on each fish'],['magnet','{{3}} Tie a magnet to a string'],['fishing-pole','{{4}} Go fishing!']]));
 addPages(S,'Magnets',[
  pg('Magnets Warm-up ★','Start here if this topic is new. Try a fridge magnet on a few things at home together.','Say what a magnet does.',
   CN(['magnet','paperclip'],'A <b>magnet</b> pulls some things made of <b>metal</b>. It pulls a paper clip. It does not pull paper or wood.','Magnets'),
   CP('A. Does the magnet pull it? Circle yes or no.',[['paperclip','a paper clip',0],['pencil','a pencil',1],['key','a key',0],['open-book','a book',1],['nut-and-bolt','a bolt',0],['teddy-bear','a teddy',1]],YN),
   BK(['magnet','pull','metal']),
   F('B. Use the words in the box.',['A {{magnet}} sticks on the fridge.','Magnets {{pull}} paper clips.','A key is made of {{metal}}.'],1)),
  pg('Magnets Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain magnetic materials, poles and magnet strength.',
   CH('A. True or false? Circle.',[['All metals stick to magnets.',1],['A magnet can pull through paper.',0],['Two north poles pull together.',1],['A compass needle is a tiny magnet.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Every coin will stick to a magnet."',1],['Hira says: "N and S poles attract."',0],['Omar says: "A thick book makes the pull weaker."',0]],YN),
   SO('C. Sort them. Magnetic or not magnetic?',['magnetic','not magnetic'],['iron nail','silver ring','steel pin','aluminium foil','iron gate','copper wire'],[0,1,0,1,0,1]),
   WR('D. Two magnets push apart. Which poles are facing?',['______________________________________'])),
  pg('Topic Test: Magnets (1)','A grown-up reads the instructions and marks the test out of 20.','Check magnetic and non-magnetic things.',
   SC(20,10,16),
   CP('1. Will the magnet pull it? Circle yes or no. (6 marks)',[['paperclip','a steel clip',0],['pencil','a wooden pencil',1],['key','an iron key',0],['cup-with-straw','a plastic cup',1],['safety-pin','a safety pin',0],['soccer-ball','a rubber ball',1]],YN),
   BK(['iron','attract','poles','compass']),
   F('2. Use the words in the box. (4 marks)',['A magnet pulls things made of {{iron}} and steel.','Pull together means {{attract}}.','The ends of a magnet are its {{poles}}.','A {{compass}} points north.'],1)),
  pg('Topic Test: Magnets (2)','Add up your marks from both pages.','Check poles, pulling through things and uses.',
   CH('3. Attract or repel? Circle. (4 marks)',[['N and S',AR,0],['N and N',AR,1],['S and S',AR,1],['S and N',AR,0]]),
   CH('4. True or false? Circle. (4 marks)',[['A magnet can pull through paper.',0],['Gold is magnetic.',1],['A thicker book makes the pull weaker.',0],['Wood is magnetic.',1]],TF),
   WP('5. Solve. (2 marks)',['Magnet A held 6 clips. Magnet B held 10. Magnet B held {{4}} more.','There were 15 pins. A magnet picked up 9. {{6}} were left.']),
   HOW),
  pg('Word Mat: Magnets','Keep this mat on the table. Read the words together.','Know the key words and facts about magnets.',
   CN(['magnet','paperclip','key','safety-pin'],'<b>magnetic</b>: iron · steel · nickel','Magnets pull'),
   CN(['pencil','cup-with-straw','open-book'],'<b>not magnetic</b>: wood · plastic · paper · glass · cloth · gold · silver · copper · aluminium','Magnets do not pull'),
   CN(['magnet'],'N and S <b>attract</b> (pull together) · N and N or S and S <b>repel</b> (push apart)','Poles'),
   CN(['compass','construction','memo'],'compass · fridge door · speakers · crane · fridge notes','Magnets at work'),
   NO('A magnet pulls <b>through</b> paper, card, plastic and water. The pull is <b>strongest at the poles</b>. The Earth is a giant magnet.'),
   BK(['magnet','magnetic','attract','repel','pole','north','south','compass']))]);

 /* ---- Topic 14: Sound around us ---- */
 mo(61,'What Is Sound?',
  CN(['guitar','ear'],'Sound travels from the thing that <b>vibrates</b>, through the <b>air</b>, into our <b>ears</b>. Our ears send a message to the <b>brain</b>, and we hear!','How we hear'),
  CY('B. Put the steps in order. Write 1 to 3.',[['drum','{{1}} The drum vibrates'],['dashing-away','{{2}} The air shakes'],['ear','{{3}} We hear it']]));
 mo(62,'Feel the Vibration',
  CN(['drum','cooked-rice'],'Put a few grains of <b>rice</b> on a drum. Tap the drum. The rice <b>jumps</b>! The drum skin vibrates and makes the rice move.','See the vibration'),
  CP('B. What vibrates? Circle.',[['guitar','a guitar',0],['drum','a drum',1],['trumpet','a trumpet',2],['bell','a bell',3]],['strings','skin','air','metal']),
  CH('C. Circle the right one.',[['When the vibration stops, the sound',['stops','gets louder'],0],['A loud sound has',['big vibrations','tiny vibrations'],0]]));
 mo(63,'Sounds Around Us',
  CN(['house','automobile','bird'],'Sounds are everywhere. <b>Natural sounds</b> come from nature, like birds, rain and wind. <b>Man-made sounds</b> come from things people make, like cars, bells and phones.','Natural and man-made'),
  SO('B. Sort the sounds.',['natural','man-made'],['rain','car horn','bird song','school bell','thunder','mobile phone'],[0,1,0,1,0,1]));
 mo(64,'Loud or Soft?',
  CN(['speaker-high-volume','mute'],'Sound gets <b>softer</b> the further we are from it. A drum sounds loud near us and soft from far away. Very loud sounds can <b>hurt our ears</b>.','Near and far'),
  BK(['loud','soft','whisper']),
  F('B. Use the words in the box.',['A lion roar is {{loud}}.','A kitten mews in a {{soft}} voice.','In the library we {{whisper}}.'],1));
 mo(65,'High or Low?',
  CN(['guitar','violin'],'On a guitar, a <b>short</b>, <b>thin</b> or <b>tight</b> string makes a <b>high</b> sound. A <b>long</b>, <b>thick</b> or <b>loose</b> string makes a <b>low</b> sound.','Strings and pitch'),
  CP('B. High or low sound? Circle.',[['bird','a little bird',0],['lion','a lion',1],['mouse','a mouse',0],['cow','a cow mooing',1]],HL));
 mo(66,'Musical Instruments',
  CN(['guitar','drum','trumpet'],'We play instruments in three main ways: we <b>hit</b> them (drum, tabla), we <b>blow</b> into them (flute, trumpet), or we <b>pluck or rub</b> their strings (guitar, sitar, violin).','Ways to play'),
  CP('B. How do we play it? Circle.',[['drum','a drum',0],['trumpet','a trumpet',1],['guitar','a guitar',2],['long-drum','a dhol',0],['saxophone','a saxophone',1],['violin','a violin',2]],['hit','blow','strings']));
 mo(67,'Sound Travels',
  CN(['telephone','cup-with-straw'],'Sound travels <b>fastest</b> through solids, slower through water and <b>slowest</b> through air. That is why a string telephone works so well.','Fast and slow'),
  CH('B. Circle the right one.',[['A knock on a door travels through',['wood','nothing'],0],['In space there is',['no sound','loud sound'],0],['Fish can hear sounds in',['water','space'],0]]),
  WR('C. Why can we hear the azan from far away?',['______________________________________']));
 mo(68,'Echoes and Ears',
  CN(['ear','headphone'],'Look after your ears: keep the volume low on headphones, cover your ears near very loud noise, and never put anything inside your ear.','Caring for our ears'),
  CH('B. Good for your ears or not? Circle.',[['Keeping headphones low.',0],['Shouting into a friend\'s ear.',1],['Covering ears near fireworks.',0],['Putting a pencil in your ear.',1]],['good','not good']));
 mo(69,'Sound Sums',
  WP('More sums.',['A tabla set has 2 drums. 7 sets have {{14}} drums.','A band has 3 drums, 2 flutes and 4 guitars. That is {{9}} instruments.','The bell rang 8 times. Then it rang 6 more times. It rang {{14}} times.','A class of 24 children sang. 9 were boys. {{15}} were girls.']),
  CN(['bell','musical-note'],'Read the question twice. Look for <b>more</b> or <b>altogether</b> (add) and <b>left</b> or <b>how many more</b> (take away).','Sum helper'));
 mo(70,'Make a String Telephone',
  CH('B. True or false? Circle.',[['A tight string carries sound well.',0],['A loose string works better.',1],['The sound travels along the string.',0]],TF));
 addPages(S,'Sound around us',[
  pg('Sound Warm-up ★','Start here if this topic is new. Clap, hum and tap together and listen.','Name sounds and say how we hear them.',
   CN(['ear','bell','drum'],'We <b>hear</b> sounds with our <b>ears</b>. Sounds can be <b>loud</b> or <b>soft</b>.','Sound'),
   CP('A. Loud or soft? Circle.',[['cloud-with-lightning','thunder',0],['cat','a purring cat',1],['fire-engine','a siren',0],['leaf-fluttering-in-wind','falling leaves',1],['drum','a big drum',0],['mouse','a mouse',1]],LSO),
   BK(['ears','ring','loud']),
   F('B. Use the words in the box.',['I hear with my {{ears}}.','Bells {{ring}}.','A drum is {{loud}}.'],1),
   CH('C. Circle the right one.',[['A dog',['barks','moos'],0],['A clock',['ticks','roars'],0]])),
  pg('Sound Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain vibrations, pitch and how sound travels.',
   CH('A. True or false? Circle.',[['All sounds are made by vibrations.',0],['Sound can travel through space.',1],['A short string makes a higher sound.',0],['Sound gets louder as you walk away.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "A big drum makes a high sound."',1],['Sana says: "Sound travels through a wall."',0],['Bilal says: "An echo is a sound that bounces back."',0]],YN),
   SO('C. Sort them. High or low sound?',['high','low'],['whistle','big drum','bird tweet','thunder','baby crying','lion roar'],[0,1,0,1,0,1]),
   WR('D. Your little sister cannot hear the TV. Write one safe way to help.',['______________________________________'])),
  pg('Topic Test: Sound (1)','A grown-up reads the instructions and marks the test out of 20.','Check how sounds are made and heard.',
   SC(20,10,16),
   CP('1. Loud or soft? Circle. (6 marks)',[['cloud-with-lightning','thunder',0],['cat','a purring cat',1],['fire-engine','a siren',0],['mouse','a mouse',1],['drum','a big drum',0],['leaf-fluttering-in-wind','leaves in a breeze',1]],LSO),
   BK(['vibrates','ears','echo','pitch']),
   F('2. Use the words in the box. (4 marks)',['Sound is made when something {{vibrates}}.','We hear with our {{ears}}.','A sound that bounces back is an {{echo}}.','How high or low a sound is: {{pitch}}.'],1)),
  pg('Topic Test: Sound (2)','Add up your marks from both pages.','Check pitch, instruments and how sound travels.',
   CP('3. High or low? Circle. (4 marks)',[['bird','a little bird',0],['elephant','an elephant',1],['mouse','a mouse',0],['lion','a lion',1]],HL),
   MA('4. Match the instrument to how we play it. (3 marks)',['drum','trumpet','guitar'],['hit it','blow into it','pluck the strings']),
   CH('5. True or false? Circle. (3 marks)',[['Sound travels through water.',0],['There is sound in space.',1],['Loud music can hurt our ears.',0]],TF),
   DR('Draw something that makes a sound. (no marks)',70),
   HOW),
  pg('Word Mat: Sound Around Us','Keep this mat on the table. Read the words together.','Know the key words and facts about sound.',
   CN(['drum','dashing-away','ear'],'thing <b>vibrates</b> → air shakes → <b>ear</b> → brain','How we hear'),
   CN(['speaker-high-volume','mute'],'<b>loud</b> · <b>soft</b> · sound gets softer further away','Loudness'),
   CN(['bird','elephant'],'<b>pitch</b>: high (fast vibrations) · low (slow vibrations)','Pitch'),
   CN(['drum','trumpet','guitar'],'hit · blow · pluck or rub strings','Instruments'),
   NO('Sound travels through <b>solids</b>, <b>water</b> and <b>air</b>, but not through space. An <b>echo</b> is sound that bounces back. Keep headphones low and cover your ears near loud noise.'),
   BK(['sound','vibrate','loud','soft','pitch','echo','instrument','ear']),
   DR('Draw an instrument and show how you play it.',60))]);

 /* ---- Topic 15: Weather and seasons ---- */
 mo(71,'What Is Weather?',
  CN(['cloud','droplet','wind-face'],'<b>Clouds</b> are made of tiny drops of water. When the drops join and get heavy, they fall as <b>rain</b>. <b>Wind</b> is moving air.','Clouds, rain and wind'),
  CP('B. What is the weather? Circle.',[['sun','a bright hot sky',0],['cloud-with-rain','dark clouds and drops',1],['wind-face','kites flying high',2],['cloud-with-snow','cold white flakes',3]],['sunny','rainy','windy','snowy']));
 mo(72,'Weather Words',
  CN(['rainbow','sun','cloud-with-rain'],'A <b>rainbow</b> can appear when the Sun shines while it is raining. Stand with the Sun behind you to see it.','Rainbows'),
  CH('B. Circle the right weather word.',[['We fly kites when it is',['windy','foggy'],0],['We need an umbrella when it is',['rainy','sunny'],0],['Cars drive slowly when it is',['foggy','sunny'],0],['We can see a rainbow after',['rain','snow'],0]]));
 mo(73,'Four Seasons',
  CH('B. True or false? Circle.',[['The seasons come in the same order every year.',0],['Leaves fall in spring.',1],['The monsoon brings heavy rain in Pakistan.',0]],TF));
 mo(74,'Which Season?',
  CN(['mango','scarf','umbrella'],'In <b>summer</b> we eat mangoes and drink cold water. In <b>winter</b> we wear jumpers and eat oranges.','Things for each season'),
  CP('B. Summer or winter? Circle.',[['sunglasses','sunglasses',0],['gloves','gloves',1],['watermelon','watermelon',0],['coat','a warm coat',1]],SW),
  WR('C. Which season do you like best? Why?',['______________________________________']));
 mo(75,'Measuring Weather',
  CN(['thermometer','wind-face'],'Weather scientists are called <b>meteorologists</b>. They measure the weather and make a <b>forecast</b> for tomorrow.','Weather forecast'),
  BK(['thermometer','gauge','vane']),
  FP('B. Which tool? Write the name.',[['thermometer','a {{thermometer}} shows the temperature'],['droplet','a rain {{gauge}} catches the rain'],['wind-face','a wind {{vane}} shows where the wind blows']],1));
 mo(76,'Hot or Cold?',
  CH('B. Which is colder? Circle.',[['',['10 °C','25 °C'],0],['',['-2 °C','5 °C'],0],['',['30 °C','18 °C'],1]]),
  CN(['thermometer','snowflake'],'The bigger the number, the <b>hotter</b> it is. Below 0 °C water turns to ice, so it is <b>freezing</b>.','Reading temperatures'),
  WP('C. Solve.',['It was 16 °C. It got 5 degrees colder. Now it is {{11}} °C.','Multan is 40 °C. Murree is 22 °C. Multan is {{18}} degrees hotter.']));
 mo(77,'Dress for the Weather',
  CP('B. Which weather? Circle.',[['umbrella','an umbrella',1],['sunglasses','sunglasses',0],['scarf','a scarf',2],['billed-cap','a cap',0],['gloves','gloves',2],['coat','a raincoat',1]],['sunny','rainy','cold']),
  WR('C. You are going to Murree in January. What will you pack?',['______________________________________','______________________________________']));
 mo(78,'Weather Chart',
  CN(['calendar','bar-chart'],'A <b>weather chart</b> shows the weather for many days. We read across to find the day, then look at the picture and the temperature.','Reading a chart'),
  CH('B. True or false? Circle.',[['Tuesday was warmer than Monday.',1],['Thursday was foggy.',0],['Every day was sunny.',1]],TF),
  WR('C. Write a weather report for Monday.',['On Monday it was ______________________.']));
 mo(79,'Weather Sums',
  WP('More sums.',['May had 31 days. It rained on 4 days. It was dry on {{27}} days.','A shop sold 9 umbrellas on Monday and 7 on Tuesday. It sold {{16}} umbrellas.','In the morning it was 25 °C. By night it dropped 9 degrees. It was {{16}} °C.']),
  CN(['umbrella','calendar'],'A week has <b>7</b> days. A year has <b>12</b> months and <b>4</b> seasons.','Time facts for weather'));
 mo(80,'My Weather Diary',
  CH('B. Look back at your diary. Circle.',[['Was any day rainy?',YN,0],['Did the weather change?',YN,0]]),
  NO('Weather can change fast. Look at the sky in the morning and again after school, and write both.'),
  WR('C. Which day was best for playing outside? Why?',['______________________________________','______________________________________']));
 addPages(S,'Weather and seasons',[
  pg('Weather Warm-up ★','Start here if this topic is new. Look out of the window together and talk about the sky.','Name kinds of weather and seasons.',
   CN(['sun','cloud-with-rain','wind-face'],'<b>Weather</b> is what it is like outside: sunny, rainy, windy or cold.','Weather'),
   FP('A. Write the weather word.',[['sun','{{sunny}}'],['cloud-with-rain','{{rainy}}'],['wind-face','{{windy}}'],['snowflake','{{snowy}}']],2),
   BK(['summer','winter','umbrella']),
   F('B. Use the words in the box.',['It is hot in {{summer}}.','It is cold in {{winter}}.','When it rains I take an {{umbrella}}.'],1),
   CH('C. Circle the right one.',[['A thermometer tells us',['how hot it is','what time it is'],0],['When it is windy we can fly',['a kite','a fish'],0]])),
  pg('Weather Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain weather, seasons and weather tools.',
   CH('A. True or false? Circle.',[['Clouds are made of tiny drops of water.',0],['Wind is moving air.',0],['It snows in Karachi every winter.',1],['A rain gauge measures wind.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "18 °C is warmer than 28 °C."',1],['Hira says: "The monsoon brings heavy rain."',0],['Omar says: "I should stand under a tree in a thunderstorm."',1]],YN),
   SO('C. Sort them. Which season?',['summer','winter'],['mangoes','woollen socks','swimming','foggy mornings'],[0,1,0,1]),
   WR('D. Weather changes our plans. What would you do on a very rainy Saturday?',['______________________________________'])),
  pg('Topic Test: Weather and Seasons (1)','A grown-up reads the instructions and marks the test out of 20.','Check weather words and seasons.',
   SC(20,10,16),
   FP('1. Write the weather word. (4 marks)',[['sun','{{sunny}}'],['cloud-with-rain','{{rainy}}'],['wind-face','{{windy}}'],['fog','{{foggy}}']],2),
   CP('2. Summer or winter? Circle. (6 marks)',[['mango','mangoes',0],['scarf','a scarf',1],['soft-ice-cream','ice cream in the heat',0],['gloves','gloves',1],['sunglasses','sunglasses',0],['coat','a warm coat',1]],SW)),
  pg('Topic Test: Weather and Seasons (2)','Add up your marks from both pages.','Check weather tools, temperature and charts.',
   MA('3. Match the tool to what it measures. (3 marks)',['thermometer','rain gauge','wind vane'],['how hot or cold','how much rain','which way the wind blows']),
   CH('4. Which is warmer? Circle. (3 marks)',[['',['12 °C','30 °C'],1],['',['0 °C','8 °C'],1],['',['25 °C','15 °C'],0]]),
   CH('5. True or false? Circle. (2 marks)',[['Spring comes after winter.',0],['Weather never changes.',1]],TF),
   WP('6. Solve. (2 marks)',['It was 14 °C. It got 6 degrees warmer. Now it is {{20}} °C.','It rained on 3 days in a week. It was dry on {{4}} days.']),
   HOW),
  pg('Word Mat: Weather and Seasons','Keep this mat on the table. Read the words together.','Know the key words and facts about weather and seasons.',
   CN(['sun','cloud-with-rain','wind-face','fog','cloud-with-lightning','snowflake'],'sunny · rainy · windy · foggy · stormy · snowy','Weather words'),
   CN(['blossom','sun','fallen-leaf','snowflake'],'spring → summer → autumn → winter · <b>monsoon</b>: heavy rain in late summer','Seasons in Pakistan'),
   CN(['thermometer','umbrella','wind-face'],'thermometer: temperature (°C) · rain gauge: rain (mm) · wind vane: wind direction','Weather tools'),
   NO('<b>Clouds</b> are tiny water drops. <b>Wind</b> is moving air. A <b>rainbow</b> needs sun and rain. A <b>forecast</b> tells us tomorrow\'s weather.<br>In a thunderstorm stay indoors and away from tall trees.'),
   BK(['weather','season','temperature','forecast','monsoon','cloud','wind','rainbow']),
   DR('Draw the weather today.',60))]);
});

/* D85: Grade 2 Social Studies topics 1 to 4. Old pages p1 to p12 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const VC=['village','city'],RR=['right','responsibility'],NW=['need','want'],GN=['good','not good'];

 /* ---- Topic 1: Villages and cities ---- */
 mo(1,'Village or City?',
  CN(['hut','tractor','cityscape','office-building'],'A <b>village</b> is a small place with fields, farms and not many people. A <b>city</b> is a big place with many people, tall buildings, shops and busy roads. A <b>town</b> is in between: bigger than a village, smaller than a city.','Village, town and city'),
  CH('B. True or false? Circle.',[['More people in Pakistan live in villages than in cities.',0],['Karachi is the biggest city in Pakistan.',0],['A village has more traffic than a city.',1],['A town is bigger than a village.',0]],TF));
 mo(2,'Jobs in Villages and Cities',
  CN(['farmer','factory','handshake'],'Villages and cities <b>need each other</b>. Farmers in villages grow wheat, rice, fruit and vegetables and keep cows and buffaloes for milk. Factories and shops in cities make and sell clothes, medicines, tools and machines.','Villages and cities need each other'),
  WP('B. Solve.',['A farmer sends 12 sacks of wheat to the city on Monday and 9 sacks on Tuesday. He sends {{21}} sacks.','A milkman takes 30 litres of milk to the city. He sells 24 litres. {{6}} litres are left.','A bus to the city has 40 seats. 28 are full. {{12}} seats are empty.']));
 mo(3,'Where I Live',
  CN(['houses','round-pushpin'],'Our <b>address</b> tells people where we live: house number, street, area, city or village, and province.','My address'),
  CH('B. Which province is the city in? Circle.',[['Lahore',['Punjab','Sindh'],0],['Karachi',['Sindh','Balochistan'],0],['Peshawar',['Khyber Pakhtunkhwa','Punjab'],0],['Quetta',['Punjab','Balochistan'],1]]),
  DR('C. Draw your street or village. Show your home.',170));
 addPages(S,'Villages and cities',[
  pg('Villages and Cities Warm-up ★','Start here if this topic is new. Look at pictures of a village and a city together.','Say how a village and a city are different.',
   CN(['hut','cityscape'],'A <b>village</b> is small and quiet, with fields and farms. A <b>city</b> is big and busy, with tall buildings and lots of cars.','Village and city'),
   CP('A. Village or city? Circle.',[['tractor','a tractor',0],['office-building','a tall building',1],['cow','cows in a field',0],['automobile','lots of cars',1],['hut','a mud house',0],['shopping-bags','big shops',1]],VC),
   BK(['village','city','farmer','fields']),
   F('B. Use the words in the box.',['A {{farmer}} grows wheat.','Cows and goats live in a {{village}}.','A {{city}} has tall buildings.','Wheat grows in {{fields}}.'],1)),
  pg('Villages and Cities Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how villages and cities are different and need each other.',
   CH('A. True or false? Circle.',[['Islamabad is the capital of Pakistan.',0],['All the food in a city is grown in the city.',1],['A town is smaller than a village.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Cities do not need villages."',1],['Hira says: "Our wheat flour comes from farms."',0],['Omar says: "Cities have more traffic and smoke than villages."',0]],YN),
   SO('C. Sort them. Village or city?',VC,['tube well','metro bus','wheat fields','airport','dera of a farmer','shopping mall'],[0,1,0,1,0,1]),
   WR('D. Would you like to live in a village or a city? Why?',['______________________________________'])),
  pg('Topic Test: Villages and Cities (1)','A grown-up reads the instructions and marks the test out of 20.','Check village and city life.',
   SC(20,10,16),
   CP('1. Village or city? Circle. (6 marks)',[['tractor','a tractor',0],['office-building','office blocks',1],['water-buffalo','buffaloes',0],['bus','a metro bus',1],['sheaf-of-rice','rice fields',0],['shopping-cart','a supermarket',1]],VC),
   BK(['village','city','town','farmer']),
   F('2. Use the words in the box. (4 marks)',['A small place with farms is a {{village}}.','A very big, busy place is a {{city}}.','A place bigger than a village but smaller than a city is a {{town}}.','A {{farmer}} grows our food.'],1)),
  pg('Topic Test: Villages and Cities (2)','Add up your marks from both pages.','Check jobs, cities of Pakistan and how places help each other.',
   SO('3. Sort the jobs. (4 marks)',['Mostly village','Mostly city'],['shepherd','office worker','rice grower','airline pilot'],[0,1,0,1]),
   MA('4. Match the city to its province. (3 marks)',['Lahore','Karachi','Peshawar'],['Punjab','Sindh','Khyber Pakhtunkhwa']),
   CH('5. True or false? Circle. (3 marks)',[['Karachi is the biggest city in Pakistan.',0],['Villages send wheat and milk to cities.',0],['A village has more tall buildings than a city.',1]],TF),
   DR('Draw one thing you would see in a village. (no marks)',70),
   HOW),
  pg('Word Mat: Villages and Cities','Keep this mat on the table. Read the words together.','Know the key words and facts about villages and cities.',
   CN(['hut','tractor','water-buffalo','sheaf-of-rice'],'fields · farms · tube well · mud houses · tractors · cows and buffaloes · fresh air · quiet','Village'),
   CN(['cityscape','office-building','bus','factory'],'tall buildings · offices · factories · hospitals · universities · busy roads · traffic · noise','City'),
   CN(['farmer','handshake','factory'],'Villages send <b>wheat, rice, milk, fruit and vegetables</b> to cities. Cities send <b>clothes, medicines, tools and machines</b> to villages.','We need each other'),
   NO('<b>Big cities of Pakistan</b>: Karachi (biggest) · Lahore · Islamabad (the capital) · Faisalabad · Rawalpindi · Peshawar · Quetta · Multan'),
   BK(['village','town','city','farmer','factory','address','province','capital']),
   DR('Draw a village on one side and a city on the other.',110))]);

 /* ---- Topic 2: Rights and responsibilities ---- */
 mo(4,'Rights',
  CN(['child','school','shield'],'A <b>right</b> is something every child should have, so they can grow up safe, healthy and happy. Every child has the right to a <b>name</b>, <b>food</b>, <b>clean water</b>, a <b>home</b>, <b>school</b>, <b>play</b> and to be <b>safe</b>. In Pakistan the law says children aged 5 to 16 should get free schooling.','Children\'s rights'),
  CP('B. Which right does the picture show? Circle.',[['books','reading in class',0],['soccer-ball','playing in the park',1],['stethoscope','seeing a doctor when ill',2]],['school','play','health']),
  WR('C. Which right matters most to you? Why?',['______________________________________','______________________________________']));
 mo(5,'Responsibilities',
  CN(['broom','raised-hand'],'A <b>responsibility</b> is something we <b>should do</b>. Rights and responsibilities go together. If I have the right to a clean park, my responsibility is to put my rubbish in the bin.','Rights and responsibilities'),
  CH('B. Right or responsibility? Circle.',[['to go to school',0],['to do my homework',1],['to be safe',0],['to look after my books',1],['to have clean water',0],['to save water',1]],RR));
 mo(6,'Good Citizens',
  CP('A. Is this a good citizen? Circle.',[['litter-in-bin-sign','putting litter in the bin',0],['vertical-traffic-light','crossing on a red light',1],['potable-water','turning off the tap',0],['old-woman','helping an old lady',0],['paintbrush','writing on walls',1],['handshake','being kind to everyone',0]],GN),
  CH('B. Circle the right one.',[['A good citizen ... the law.',['obeys','breaks'],0],['When we see litter, we',['pick it up','kick it'],0],['We should ... people of all faiths.',['respect','laugh at'],0],['A good citizen ... public property.',['looks after','breaks'],0]]));
 addPages(S,'Rights and responsibilities',[
  pg('Rights and Responsibilities Warm-up ★','Start here if this topic is new. Talk about what children need and what they can do to help.','Say one right and one responsibility.',
   CN(['child','red-heart'],'A <b>right</b> is something every child should <b>have</b>. A <b>responsibility</b> is something we should <b>do</b>.','Rights and responsibilities'),
   CP('A. Is it a right every child should have? Circle yes or no.',[['school','to go to school',0],['potable-water','clean water',0],['soccer-ball','time to play',0],['house','a safe home',0],['crying-face','to be hurt',1],['flatbread','food to eat',0]],YN),
   BK(['school','bin','tap']),
   F('B. Use the words in the box.',['I have the right to go to {{school}}.','I put litter in the {{bin}}.','I turn off the {{tap}}.'],1)),
  pg('Rights and Responsibilities Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how rights and responsibilities go together.',
   CH('A. True or false? Circle.',[['Every child has the right to be safe.',0],['Only some children have the right to go to school.',1],['Rights and responsibilities go together.',0],['Good citizens follow the law.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "Playing is not a right."',1],['Sana says: "If I have a clean park, I must keep it clean."',0],['Bilal says: "Saving water is a responsibility."',0]],YN),
   MA('C. Match the right to the responsibility that goes with it.',['to go to school','to have clean water','to use the park','to be safe on the road'],['do my homework and listen','do not waste water','put rubbish in the bin','follow traffic rules']),
   WR('D. A boy is breaking the swings in the park. What would a good citizen do?',['______________________________________','______________________________________'])),
  pg('Topic Test: Rights and Responsibilities (1)','A grown-up reads the instructions and marks the test out of 20.','Check rights and responsibilities.',
   SC(20,10,16),
   CH('1. Right or responsibility? Circle. (6 marks)',[['to go to school',0],['to tidy my room',1],['to have food',0],['to save water',1],['to be safe',0],['to look after my books',1]],RR),
   BK(['right','responsibility','citizen','law']),
   F('2. Use the words in the box. (4 marks)',['Something every child should have is a {{right}}.','Something we should do is a {{responsibility}}.','A person who belongs to a country is a {{citizen}}.','A rule for the whole country is a {{law}}.'],1)),
  pg('Topic Test: Rights and Responsibilities (2)','Add up your marks from both pages.','Check being a good citizen.',
   CP('3. Is this a good citizen? Circle. (4 marks)',[['litter-in-bin-sign','using the bin',0],['paintbrush','writing on walls',1],['potable-water','turning off the tap',0],['vertical-traffic-light','crossing on red',1]],GN),
   MA('4. Match the place to the responsibility. (3 marks)',['at home','at school','on the road'],['help with chores','listen to the teacher','follow traffic rules']),
   CH('5. True or false? Circle. (3 marks)',[['Every child has the right to play.',0],['It is fine to waste water.',1],['Good citizens help others.',0]],TF),
   WR('Write one way you were a good citizen this week. (no marks)',['______________________________________']),
   HOW),
  pg('Word Mat: Rights and Responsibilities','Keep this mat on the table. Read the words together.','Know the key words about rights and responsibilities.',
   CN(['school','soccer-ball','stethoscope','house','shield'],'a name · food · clean water · a home · school · play · health care · to be safe · to be loved','Rights: what every child should have'),
   CN(['broom','books','potable-water','litter-in-bin-sign'],'help at home · do homework · look after books · save water · use the bin · follow rules','Responsibilities: what we should do'),
   CN(['handshake','triangular-flag'],'A <b>good citizen</b> follows rules and laws, helps others, respects people of all faiths and looks after the country.','Good citizens'),
   NO('Rights and responsibilities <b>go together</b>: the right to a clean park → my responsibility to keep it clean.'),
   BK(['right','responsibility','citizen','law','rule','respect','safe','fair']),
   DR('Draw yourself being a good citizen.',110))]);

 /* ---- Topic 3: Festivals of Pakistan ---- */
 mo(7,'Which Festival?',
  CN(['crescent-moon','triangular-flag','blossom'],'Pakistan has <b>religious festivals</b>, like the two Eids, Christmas, Holi and Diwali, and <b>national days</b>, like Pakistan Day on 23 March and Independence Day on 14 August. People of many faiths live in Pakistan.','Two kinds of festivals'),
  SO('B. Religious festival or national day?',['religious festival','national day'],['Eid-ul-Fitr','Independence Day','Christmas','Pakistan Day','Holi','Quaid-e-Azam Day'],[0,1,0,1,0,1]));
 mo(8,'Festival Facts',
  CN(['spiral-calendar','crescent-moon'],'The <b>Eids</b> follow the <b>Islamic calendar</b>, which goes by the moon. So Eid comes about 10 or 11 days earlier every year. National days come on the <b>same date</b> every year.','Festival dates'),
  WP('B. Solve.',['Ali got Rs 100 Eidi from Nana and Rs 50 from Chachu. He got Rs {{150}}.','Ammi made 24 bowls of sheer khurma. Guests ate 18 bowls. {{6}} bowls were left.','Independence Day is 2 weeks away. That is {{14}} days.']));
 mo(9,'My Favourite Festival',
  MA('B. Match the festival to its special thing.',['Eid-ul-Fitr','Eid-ul-Adha','Christmas','Diwali','Independence Day'],['sheer khurma and Eidi','sharing meat with the poor','a decorated tree and cake','small oil lamps called diyas','green and white flags']),
  WR('C. Write one way to make a festival happy for others.',['______________________________________']),
  CH('D. Circle the right one.',[['On festivals we',['share with others','keep everything'],0],['We wish our neighbours on',['their festivals','no days'],0]]));
 addPages(S,'Festivals of Pakistan',[
  pg('Festivals Warm-up ★','Start here if this topic is new. Talk about the festivals your family celebrates.','Name some festivals of Pakistan.',
   CN(['crescent-moon','triangular-flag','sparkles'],'A <b>festival</b> is a happy day that people celebrate together. We wear new clothes, eat special food and visit family.','Festivals'),
   CP('A. Which festival? Circle.',[['wrapped-gift','Eidi money',0],['goat','a goat for sacrifice',1],['triangular-flag','green and white flags',2]],['Eid-ul-Fitr','Eid-ul-Adha','Independence Day']),
   BK(['Eid','flags','clothes','share']),
   F('B. Use the words in the box.',['On {{Eid}} children get Eidi.','We put up {{flags}} on 14 August.','We wear new {{clothes}} on festivals.','We {{share}} food with neighbours.'],1)),
  pg('Festivals Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain festival dates and why we respect all festivals.',
   CH('A. True or false? Circle.',[['Eid-ul-Adha comes after Eid-ul-Fitr in the same year.',0],['25 December is also the birthday of Quaid-e-Azam.',0],['Pakistan Day is on 14 August.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Eid is on the same date every year."',1],['Hira says: "We should wish our neighbours on their festivals."',0],['Omar says: "Only Muslims live in Pakistan."',1]],YN),
   SO('C. Sort them. Religious festival or national day?',['religious festival','national day'],['Diwali','Defence Day','Eid-ul-Adha','Iqbal Day','Easter','Kashmir Day'],[0,1,0,1,0,1]),
   WR('D. Why is it good to learn about festivals of other faiths?',['______________________________________'])),
  pg('Topic Test: Festivals of Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check the main festivals of Pakistan.',
   SC(20,10,16),
   MA('1. Match the festival to what people do. (5 marks)',['Eid-ul-Fitr','Eid-ul-Adha','Christmas','Holi','Independence Day'],['celebrate after Ramadan','sacrifice an animal','decorate a tree','throw colours','put up flags']),
   BK(['Ramadan','moon','spring','lights','Eidi']),
   F('2. Use the words in the box. (5 marks)',['Eid-ul-Fitr comes after the month of {{Ramadan}}.','Eid dates follow the {{moon}}.','Jashn-e-Baharaan welcomes {{spring}}.','Diwali is the festival of {{lights}}.','Money given on Eid is {{Eidi}}.'],1)),
  pg('Topic Test: Festivals of Pakistan (2)','Add up your marks from both pages.','Check national days and festival facts.',
   SO('3. Religious festival or national day? (4 marks)',['religious festival','national day'],['Christmas','Pakistan Day','Eid-ul-Fitr','Independence Day'],[0,1,0,1]),
   CH('4. Circle the right date. (3 marks)',[['Independence Day',['14 August','23 March'],0],['Pakistan Day',['25 December','23 March'],1],['Quaid-e-Azam Day',['25 December','14 August'],0]]),
   WP('5. Solve. (3 marks)',['Sara got Rs 50, Rs 100 and Rs 20 as Eidi. She got Rs {{170}}.','A street had 30 flags. 12 more were put up. Now there are {{42}} flags.','There were 20 diyas. 5 went out. {{15}} were still lit.']),
   HOW),
  pg('Word Mat: Festivals of Pakistan','Keep this mat on the table. Read the words together.','Know the key words and dates of festivals in Pakistan.',
   CN(['crescent-moon','wrapped-gift','bowl-with-spoon','goat'],'<b>Eid-ul-Fitr</b>: after Ramadan · Eid prayer · Eidi · sheer khurma<br><b>Eid-ul-Adha</b>: sacrifice of an animal · meat shared with family, friends and the poor','Muslim festivals'),
   CN(['candle','artist-palette','wrapped-gift'],'<b>Christmas</b> (Christians, 25 December) · <b>Easter</b> (Christians, spring) · <b>Holi</b> (Hindus, colours) · <b>Diwali</b> (Hindus, lights) · <b>Baisakhi</b> (Sikhs, harvest)','Festivals of other faiths'),
   CN(['triangular-flag','spiral-calendar'],'5 February Kashmir Day · 23 March Pakistan Day · 14 August Independence Day · 6 September Defence Day · 9 November Iqbal Day · 25 December Quaid-e-Azam Day','National days'),
   NO('Eid dates follow the <b>moon</b>, so they move about 10 or 11 days earlier each year. On every festival we <b>share</b>, <b>respect</b> each other and wish our neighbours.'),
   BK(['festival','celebrate','Eid','Eidi','national day','faith','respect','share']),
   DR('Draw your family on a festival.',90))]);

 /* ---- Topic 4: Needs and wants ---- */
 mo(10,'Need or Want?',
  CN(['bread','potable-water','video-game','candy'],'A <b>need</b> is something we must have to live and stay healthy. A <b>want</b> is something nice to have, but we can live without it.','Needs and wants'),
  CH('B. True or false? Circle.',[['Wants are things we must have to live.',1],['Clean water is a need.',0],['We should take care of needs first.',0],['A family can buy every want.',1],['Medicine when we are ill is a need.',0]],TF));
 mo(11,'Basic Needs',
  CN(['bread','potable-water','t-shirt','house'],'The four <b>basic needs</b> are <b>food</b>, <b>water</b>, <b>clothes</b> and <b>shelter</b> (a home). Children also need <b>love</b>, <b>care</b>, <b>health care</b> and <b>school</b>.','Basic needs'),
  CP('B. Which basic need is it? Circle.',[['flatbread','roti',0],['potable-water','a glass of water',1],['coat','a jacket',2],['house','a house',3],['banana','a banana',0],['hut','a hut',3]],['food','water','clothes','shelter']));
 mo(12,'Saving Money',
  CN(['money-bag','coin','bank'],'To <b>save</b> is to keep some money for later instead of spending it all now. We can keep savings in a money box or in a <b>bank</b>. Saving helps us buy a big want or help in an emergency.','Saving'),
  NO('Pakistan\'s money is the <b>rupee</b> (Rs). Coins: Rs 1, Rs 2, Rs 5, Rs 10. Notes: Rs 10, 20, 50, 100, 500, 1000, 5000.'),
  WP('B. Saving sums.',['Hira saves Rs 10 every day. In 7 days she saves Rs {{70}}.','A cricket bat costs Rs 500. Saad has saved Rs 350. He needs Rs {{150}} more.','Zara had Rs 200. She spent Rs 80 and saved the rest. She saved Rs {{120}}.']));
 addPages(S,'Needs and wants',[
  pg('Needs and Wants Warm-up ★','Start here if this topic is new. Look in the kitchen together and talk about what we need.','Say if something is a need or a want.',
   CN(['bread','teddy-bear'],'A <b>need</b> is something we must have, like food. A <b>want</b> is something nice to have, like a toy.','Needs and wants'),
   CP('A. Need or want? Circle.',[['bread','bread',0],['balloon','a balloon',1],['potable-water','water',0],['candy','sweets',1],['house','a home',0],['kite','a kite',1]],NW),
   BK(['food','water','home']),
   F('B. Use the words in the box.',['We eat {{food}}.','We drink {{water}}.','We live in a {{home}}.'],1)),
  pg('Needs and Wants Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain needs, wants and wise choices with money.',
   CH('A. True or false? Circle.',[['Shelter means a home.',0],['A mobile phone is a basic need.',1],['A want can be bought later if we save.',0],['Money grows on trees.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "Sweets are a need."',1],['Sana says: "A warm coat in winter is a need."',0],['Bilal says: "Saving a little each week helps."',0]],YN),
   WP('C. Think it through.',['Ayan has Rs 300. Shoes for school cost Rs 250 and a toy costs Rs 200. He should buy the {{shoes}}.','He then has Rs {{50}} left to save.','If he saves Rs 50 every week, in 3 more weeks he will have Rs {{200}} for the toy.']),
   WR('D. A need for one person can be a want for another. Give an example.',['______________________________________'])),
  pg('Topic Test: Needs and Wants (1)','A grown-up reads the instructions and marks the test out of 20.','Check needs and wants.',
   SC(20,10,16),
   CP('1. Need or want? Circle. (6 marks)',[['flatbread','roti',0],['video-game','a video game',1],['potable-water','clean water',0],['lollipop','a lollipop',1],['coat','a warm coat',0],['balloon','a balloon',1]],NW),
   BK(['food','water','clothes','shelter']),
   F('2. Name the basic need. (4 marks)',['We eat {{food}} to grow.','We drink {{water}} to live.','We wear {{clothes}} to keep warm.','A home gives us {{shelter}}.'],1)),
  pg('Topic Test: Needs and Wants (2)','Add up your marks from both pages.','Check money and saving.',
   WP('3. Solve. (4 marks)',['Ali saves Rs 20 a week. In 5 weeks he saves Rs {{100}}.','A book costs Rs 150. Hira has Rs 90. She needs Rs {{60}} more.','Sana had Rs 50. She spent Rs 15. She has Rs {{35}} left.','Two Rs 10 coins and one Rs 50 note make Rs {{70}}.']),
   CH('4. Save or spend? Circle the wiser choice. (3 marks)',[['You need a new school shirt.',['buy it','buy a toy instead'],0],['You want a bicycle next month.',['save','spend it all now'],0],['You have money left after buying lunch.',['save it','throw it away'],0]]),
   CH('5. True or false? Circle. (3 marks)',[['Needs come before wants.',0],['A bank keeps money safe.',0],['Toys are a basic need.',1]],TF),
   HOW),
  pg('Word Mat: Needs and Wants','Keep this mat on the table. Read the words together.','Know the key words about needs, wants and saving.',
   CN(['bread','potable-water','t-shirt','house'],'<b>food · water · clothes · shelter</b> (a home)<br>Children also need love, care, health care and school.','Needs: we must have them'),
   CN(['video-game','teddy-bear','candy','balloon'],'toys · games · sweets · a new bike · a party','Wants: nice to have'),
   CN(['coin','money-bag','bank'],'Our money is the <b>rupee</b> (Rs). Coins: Rs 1, 2, 5, 10. Notes: Rs 10, 20, 50, 100, 500, 1000, 5000.','Money'),
   NO('<b>Wise choices</b>: needs first, wants later · save a little each week · keep money in a money box or a bank · think before you buy.'),
   BK(['need','want','basic needs','shelter','save','spend','rupee','bank']),
   DR('Draw something you are saving for.',90))]);
});

/* D86: Grade 2 Social Studies topics 5 to 8. Old pages p13 to p24 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const LWA=['land','water','air'],TN=['long ago','now'],CD=['clean','dirty'],SW=['speaking','writing'];

 /* ---- Topic 5: Transport ---- */
 mo(13,'Land, Water, Air',
  CN(['bus','ship','airplane'],'<b>Transport</b> is how we move people and goods from one place to another. We travel on <b>land</b> by road and rail, on <b>water</b> by boat and ship, and in the <b>air</b> by aeroplane and helicopter.','Three kinds of transport'),
  CP('B. Land, water or air? Circle.',[['auto-rickshaw','a rickshaw',0],['canoe','a canoe',1],['rocket','a rocket',2],['motorcycle','a motorbike',0],['sailboat','a sailing boat',1],['locomotive','a train',0]],LWA));
 mo(14,'Then and Now',
  CN(['horse','camel','automobile','airplane'],'Long ago people <b>walked</b> or rode <b>horses</b>, <b>camels</b> and <b>donkeys</b>. They used bullock carts and the <b>tanga</b> (horse cart). Long journeys took many days. Today cars, buses, trains and aeroplanes make long journeys take only hours.','Transport long ago and today'),
  CH('B. Which came first? Circle.',[['To travel by road:',['tanga','car'],0],['To cross the sea:',['sailing boat','ship with an engine'],0],['To go up in the sky:',['aeroplane','hot-air balloon'],1],['To go around a city:',['metro bus','bullock cart'],1]]),
  WR('C. Ask a grown-up how they went to school. Write it.',['They went to school by ______________________.','It took ______________ minutes.']));
 mo(15,'Pakistani Transport',
  CN(['locomotive','motorway','ship'],'Pakistan has <b>motorways</b> (the M-2 joins Lahore and Islamabad), <b>Pakistan Railways</b> trains, big <b>seaports</b> at Karachi and Gwadar, and airports in big cities. The <b>Karakoram Highway</b> goes over high mountains to China.','Transport in Pakistan'),
  MA('B. Match.',['Orange Line','Karachi Port','Karakoram Highway','PIA'],['metro train in Lahore','ships on the Arabian Sea','road to China','aeroplanes']),
  CH('C. True or false? Circle.',[['Trains run on railway tracks.',0],['Ships can sail into Lahore from the sea.',1],['A motorway is a big, fast road.',0]],TF));
 addPages(S,'Transport',[
  pg('Transport Warm-up ★','Start here if this topic is new. Name the vehicles you see outside together.','Say if transport goes on land, on water or in the air.',
   CN(['bus','sailboat','airplane'],'We go on <b>land</b> in a bus or car. We go on <b>water</b> in a boat. We go in the <b>air</b> in an aeroplane.','Land, water, air'),
   CP('A. Land, water or air? Circle.',[['bus','a bus',0],['sailboat','a boat',1],['airplane','an aeroplane',2],['bicycle','a bicycle',0],['ship','a ship',1],['train','a train',0]],LWA),
   BK(['road','water','sky','track']),
   F('B. Use the words in the box.',['A car goes on the {{road}}.','A boat goes on the {{water}}.','An aeroplane flies in the {{sky}}.','A train runs on a {{track}}.'],1)),
  pg('Transport Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how transport has changed and choose the best transport.',
   CH('A. True or false? Circle.',[['A tanga is pulled by a horse.',0],['Walking and cycling make no smoke.',0],['Aeroplanes travel on railway tracks.',1],['Gwadar is a seaport in Pakistan.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "A ship is land transport."',1],['Hira says: "Long ago journeys took much longer."',0],['Omar says: "A bus can carry more people than a car."',0]],YN),
   SO('C. Sort them. Needs fuel or no fuel?',['needs fuel','no fuel'],['car','bicycle','bus','sailing boat','aeroplane','horse cart'],[0,1,0,1,0,1]),
   WR('D. Which transport is best for a clean city? Why?',['______________________________________','______________________________________'])),
  pg('Topic Test: Transport (1)','A grown-up reads the instructions and marks the test out of 20.','Check kinds of transport.',
   SC(20,10,16),
   CP('1. Land, water or air? Circle. (6 marks)',[['taxi','a taxi',0],['canoe','a canoe',1],['airplane','an aeroplane',2],['locomotive','a train',0],['ship','a ship',1],['auto-rickshaw','a rickshaw',0]],LWA),
   BK(['transport','tanga','motorway','port']),
   F('2. Use the words in the box. (4 marks)',['Moving people and goods is called {{transport}}.','A horse cart is called a {{tanga}}.','A big, fast road is a {{motorway}}.','Ships stop at a {{port}}.'],1)),
  pg('Topic Test: Transport (2)','Add up your marks from both pages.','Check transport then and now, and transport in Pakistan.',
   MA('3. Match the old to the new. (3 marks)',['tanga','sailing boat','walking'],['car','ship with an engine','bicycle']),
   SO('4. Sort them. (4 marks)',['long ago','now'],['camel caravan','metro bus','bullock cart','electric car'],[0,1,0,1]),
   CH('5. True or false? Circle. (3 marks)',[['PIA is our national airline.',0],['The M-2 joins Lahore and Islamabad.',0],['A rocket is water transport.',1]],TF),
   DR('Draw how you come to school. (no marks)',70),
   HOW),
  pg('Word Mat: Transport','Keep this mat on the table. Read the words together.','Know the key words and facts about transport.',
   CN(['bus','automobile','auto-rickshaw','locomotive'],'car · bus · van · rickshaw · motorbike · bicycle · truck · train · tanga','Land transport'),
   CN(['ship','sailboat','canoe'],'boat · ship · ferry · canoe · sailing boat · Karachi Port · Gwadar Port','Water transport'),
   CN(['airplane','rocket'],'aeroplane · helicopter · hot-air balloon · rocket · PIA · airports in big cities','Air transport'),
   NO('<b>Long ago</b>: walking, horses, camels, bullock carts, tangas. <b>Now</b>: cars, buses, trains, aeroplanes, Metro bus, Orange Line, Green Line. <b>Safe travel</b>: seat belt in a car, helmet on a motorbike.'),
   BK(['transport','vehicle','passenger','driver','pilot','motorway','port','station']),
   DR('Draw your favourite kind of transport.',90))]);

 /* ---- Topic 6: Communication ---- */
 mo(16,'Ways to Talk',
  CN(['speech-balloon','envelope','mobile-phone','hand-with-fingers-splayed'],'<b>Communication</b> means sharing messages, ideas and feelings. We can <b>speak</b>, <b>write</b>, <b>draw</b>, use <b>signs</b>, and use machines like phones and computers.','Communication'),
  CP('B. Is the message spoken or written? Circle.',[['envelope','a letter',1],['telephone','a phone call',0],['newspaper','a newspaper',1],['radio','the radio',0],['speaking-head','talking face to face',0],['memo','a note on the fridge',1]],SW));
 mo(17,'Then or Now?',
  CN(['dove','scroll','telephone','laptop'],'Long ago messages were carried by <b>runners</b>, <b>horse riders</b> and <b>pigeons</b>, or sent as <b>telegrams</b>. The <b>telephone</b> came in 1876. Today messages take seconds.','Messages then and now'),
  MA('B. Match the old way to the new way.',['letter by post','telegram','landline phone'],['email','text message','mobile phone']),
  WP('C. Solve.',['Hira sent 6 messages in the morning and 9 in the evening. She sent {{15}} messages.','A postman has 50 letters. He delivers 35. {{15}} are left.','Dada wrote 3 letters every week for 4 weeks. He wrote {{12}} letters.']));
 mo(18,'Write a Message',
  CN(['envelope','post-office'],'A <b>letter</b> has a <b>greeting</b> (Dear ...), the <b>message</b>, and an <b>ending</b> (From ...). On the <b>envelope</b> we write the <b>address</b> and stick a <b>stamp</b>. Pakistan Post takes it to the right house.','Parts of a letter'),
  BK(['envelope','address','stamp']),
  F('B. Use the words in the box.',['We put the letter in an {{envelope}}.','We write the {{address}} on it.','We stick a {{stamp}} on it.'],1),
  CH('C. Kind and safe messages. Circle yes or no.',[['Say thank you in a message.',0],['Send your home address to a stranger online.',1],['Ask a grown-up before using a phone.',0],['Write unkind words about a friend.',1]],YN));
 addPages(S,'Communication',[
  pg('Communication Warm-up ★','Start here if this topic is new. Talk about the ways your family sends messages.','Name ways we send messages.',
   CN(['speech-balloon','mobile-phone','envelope'],'We can <b>talk</b>, <b>phone</b> or <b>write</b> to share a message.','Sending messages'),
   CP('A. Spoken or written? Circle.',[['telephone','a phone call',0],['envelope','a letter',1],['speaking-head','talking',0],['memo','a note',1],['radio','the radio',0],['newspaper','a newspaper',1]],SW),
   BK(['phone','letter','talk','computer']),
   F('B. Use the words in the box.',['We {{talk}} with our mouth.','We call on a {{phone}}.','We post a {{letter}}.','We send an email on a {{computer}}.'],1)),
  pg('Communication Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how communication has changed and how to stay safe.',
   CH('A. True or false? Circle.',[['Pigeons once carried messages.',0],['A letter is faster than a text message.',1],['Sign language uses the hands.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "We should share our password with friends."',1],['Sana says: "A letter needs an address and a stamp."',0],['Bilal says: "Long ago there were mobile phones."',1]],YN),
   SO('C. Sort them.',['long ago','now'],['telegram','video call','pigeon post','email','runner','text message'],[0,1,0,1,0,1]),
   WR('D. Your friend in Quetta is ill. How will you send a get-well message? Why?',['______________________________________','______________________________________'])),
  pg('Topic Test: Communication (1)','A grown-up reads the instructions and marks the test out of 20.','Check ways of communicating.',
   SC(20,10,16),
   CP('1. Spoken or written? Circle. (6 marks)',[['envelope','a letter',1],['telephone','a phone call',0],['newspaper','a newspaper',1],['speaking-head','talking',0],['memo','a note',1],['radio','the radio',0]],SW),
   BK(['message','stamp','telephone','sign language']),
   F('2. Use the words in the box. (4 marks)',['Something we share with others is a {{message}}.','We stick a {{stamp}} on a letter.','Talking with our hands is {{sign language}}.','We call people on a {{telephone}}.'],1)),
  pg('Topic Test: Communication (2)','Add up your marks from both pages.','Check messages then and now, and safe messages.',
   SO('3. Long ago or now? (4 marks)',['long ago','now'],['telegram','email','pigeon post','video call'],[0,1,0,1]),
   MA('4. Match. (3 marks)',['letter','television','mobile phone'],['written on paper and posted','shows news to many people','call or text from anywhere']),
   CH('5. Safe or not safe? Circle. (3 marks)',[['Tell a stranger online where you live.',1],['Ask a grown-up before using a phone.',0],['Send kind messages.',0]],['safe','not safe']),
   WR('Write a two-line message to a friend. (no marks)',['______________________________________']),
   HOW),
  pg('Word Mat: Communication','Keep this mat on the table. Read the words together.','Know the key words about communication.',
   CN(['speaking-head','telephone','mobile-phone','radio'],'talking · phone call · video call · voice note · radio','Spoken messages'),
   CN(['envelope','newspaper','memo','laptop'],'letter · card · note · newspaper · email · text message','Written messages'),
   CN(['dove','scroll','telephone'],'runners · horse riders · pigeons · telegrams → telephone (1876) → mobile phones and the internet','Then and now'),
   NO('<b>A letter</b>: Dear ... · message · From ... · envelope · address · stamp. <b>Safe messages</b>: be kind · never share your address or password · ask a grown-up.'),
   BK(['communication','message','letter','envelope','stamp','address','telephone','internet']),
   DR('Draw yourself sending a message.',90))]);

 /* ---- Topic 7: A clean environment ---- */
 mo(19,'Clean or Dirty?',
  CN(['deciduous-tree','litter-in-bin-sign','wastebasket'],'Our <b>environment</b> is everything around us: air, water, land, plants and animals. A clean environment keeps us <b>healthy</b>. Rubbish brings flies and germs.','Our environment'),
  CP('B. Keeps it clean or makes it dirty? Circle.',[['litter-in-bin-sign','using the bin',0],['factory','black smoke',1],['seedling','planting a tree',0],['recycling-symbol','recycling bottles',0],['fire','burning rubbish',1],['broom','sweeping the street',0]],CD),
  WR('C. Write one thing you do to keep your home clean.',['______________________________________']));
 mo(20,'Pollution',
  CN(['fog','water-wave','loudspeaker','wastebasket'],'<b>Pollution</b> is when air, water or land gets dirty and harmful. In winter, smoke and dust can mix with fog to make <b>smog</b>, which hurts our eyes and lungs.','Pollution'),
  CH('B. Which kind of pollution? Circle.',[['plastic bags in a canal',1],['smoke from a factory',0],['loud music late at night',2],['wrappers in the park',3]],['air','water','noise','land']),
  CH('C. True or false? Circle.',[['Trees help to clean the air.',0],['Smog is good for our lungs.',1],['We should not throw rubbish in rivers.',0]],TF));
 mo(21,'Clean-up Plan',
  CN(['recycling-symbol','package','newspaper'],'The <b>3 Rs</b> help us make less rubbish. <b>Reduce</b>: use less, like taking a cloth bag to the shop. <b>Reuse</b>: use things again, like a jar for pencils. <b>Recycle</b>: old paper, glass and cans are made into new things.','Reduce, Reuse, Recycle'),
  SO('B. Reduce, reuse or recycle?',['reduce','reuse','recycle'],['turn off the tap','use a jar as a pencil pot','old paper to the paper mill','take a cloth bag to the shop','give old clothes to someone','put cans in the recycling bin'],[0,1,2,0,1,2]),
  WP('C. Solve.',['Class 2 picked up 18 wrappers and 14 bottles. They picked up {{32}} things.','The school planted 40 trees. 25 were neem trees. {{15}} were other trees.']));
 addPages(S,'A clean environment',[
  pg('Clean Environment Warm-up ★','Start here if this topic is new. Walk around your home or street and look for clean and dirty places.','Say what keeps a place clean.',
   CN(['litter-in-bin-sign','deciduous-tree'],'Put rubbish in the <b>bin</b>. Plant <b>trees</b>. Keep our home, school and street <b>clean</b>.','Keep it clean'),
   CP('A. Clean or dirty? Circle.',[['litter-in-bin-sign','rubbish in the bin',0],['wastebasket','rubbish on the road',1],['seedling','a new tree',0],['factory','black smoke',1],['broom','a swept floor',0],['fire','burning rubbish',1]],CD),
   BK(['bin','tree','clean','water']),
   F('B. Use the words in the box.',['Put wrappers in the {{bin}}.','Plant a {{tree}}.','Keep the park {{clean}}.','Do not waste {{water}}.'],1)),
  pg('Clean Environment Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain pollution and the 3 Rs.',
   CH('A. True or false? Circle.',[['Smog is smoke and dust mixed with fog.',0],['Burning rubbish keeps the air clean.',1],['Old paper can be recycled.',0],['Loud horns cause noise pollution.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "One wrapper on the road does not matter."',1],['Hira says: "A cloth bag is better than many plastic bags."',0],['Omar says: "Trees give us clean air."',0]],YN),
   MA('C. Match the problem to the fix.',['litter in the park','smoke from old cars','water left running','plastic bags'],['use the bin','walk, cycle or take a bus','turn off the tap','carry a cloth bag']),
   WR('D. Your street is full of rubbish. Write two things your family can do.',['1. ____________________________________','2. ____________________________________'])),
  pg('Topic Test: A Clean Environment (1)','A grown-up reads the instructions and marks the test out of 20.','Check clean and dirty habits and pollution.',
   SC(20,10,16),
   CP('1. Keeps it clean or makes it dirty? Circle. (6 marks)',[['litter-in-bin-sign','using the bin',0],['fire','burning rubbish',1],['seedling','planting a tree',0],['factory','black smoke',1],['recycling-symbol','recycling cans',0],['wastebasket','litter on the road',1]],CD),
   BK(['environment','pollution','smog','recycle']),
   F('2. Use the words in the box. (4 marks)',['Everything around us is our {{environment}}.','Dirty, harmful air, water or land is {{pollution}}.','Smoke and dust mixed with fog is {{smog}}.','To make old things into new things is to {{recycle}}.'],1)),
  pg('Topic Test: A Clean Environment (2)','Add up your marks from both pages.','Check kinds of pollution and the 3 Rs.',
   MA('3. Match the pollution to its cause. (4 marks)',['air pollution','water pollution','noise pollution','land pollution'],['smoke from cars','rubbish in rivers','loud horns','litter on the ground']),
   SO('4. Reduce, reuse or recycle? (3 marks)',['reduce','reuse','recycle'],['use less water','use a jar again','make old cans into new cans'],[0,1,2]),
   CH('5. True or false? Circle. (3 marks)',[['Trees help to clean the air.',0],['Rubbish brings flies and germs.',0],['It is fine to throw plastic in a canal.',1]],TF),
   HOW),
  pg('Word Mat: A Clean Environment','Keep this mat on the table. Read the words together.','Know the key words about keeping our environment clean.',
   CN(['deciduous-tree','droplet','sun'],'air · water · land · plants · animals: everything around us','Environment'),
   CN(['fog','water-wave','loudspeaker','wastebasket'],'<b>air</b>: smoke, smog · <b>water</b>: rubbish in rivers and canals · <b>noise</b>: loud horns, loud music · <b>land</b>: litter on the ground','Kinds of pollution'),
   CN(['recycling-symbol','package','newspaper'],'<b>Reduce</b>: use less · <b>Reuse</b>: use again · <b>Recycle</b>: make old things into new things','The 3 Rs'),
   NO('<b>Good habits</b>: use the bin · plant trees · carry a cloth bag · turn off taps and lights · walk or cycle for short trips · never burn rubbish.'),
   BK(['environment','pollution','smog','litter','reduce','reuse','recycle','healthy']),
   DR('Draw a clean park.',90))]);

 /* ---- Topic 8: Rules and laws ---- */
 mo(22,'Why Rules?',
  CN(['stop-sign','vertical-traffic-light','balance-scale'],'A <b>rule</b> tells us what we should or should not do. Families, schools and games have rules. A <b>law</b> is a rule for the whole country. Rules and laws keep us <b>safe</b> and help everyone be treated <b>fairly</b>.','Rules and laws'),
  CH('B. What could happen without this rule? Circle.',[['No pushing in the line.',['someone may fall','nothing at all'],0],['Stop at a red light.',['an accident','more fun'],0],['Wash your hands before eating.',['germs make us ill','food tastes better'],0]]),
  WR('C. Write one rule in your home and why you have it.',['Rule: ______________________________','Why: ______________________________']));
 mo(23,'Where Is the Rule?',
  CN(['vertical-traffic-light','police-officer'],'<b>Traffic lights</b>: <b>red</b> means stop, <b>yellow</b> means get ready, <b>green</b> means go. Cross the road at a <b>zebra crossing</b>. Wear a <b>seat belt</b> in a car and a <b>helmet</b> on a motorbike.','Road rules'),
  CP('B. Where is the rule? Circle.',[['school','raise your hand to speak',0],['vertical-traffic-light','use the zebra crossing',1],['books','return books on time',2],['backpack','wear your uniform',0],['automobile','wear a seat belt',1],['shushing-face','speak softly',2]],['school','road','library']));
 mo(24,'Class Rules',
  CN(['classical-building','scroll','police-officer'],'In Pakistan, laws are made by <b>Parliament</b> in Islamabad. The <b>Constitution</b> of 1973 is the most important law of Pakistan. The <b>police</b> help people follow the law and <b>judges</b> in courts decide what is fair.','Who makes laws?'),
  CH('B. Who does this? Circle.',[['makes laws for the country',0],['helps keep roads and people safe',1],['decides cases in a court',2]],['Parliament','police','judge']),
  MA('C. Match the rule to the reason.',['wash your hands','wait your turn','keep to the left on the road','do not litter'],['to stop germs','to be fair','to stay safe','to keep places clean']));
 addPages(S,'Rules and laws',[
  pg('Rules and Laws Warm-up ★','Start here if this topic is new. Talk about the rules in your home.','Say why we have rules.',
   CN(['stop-sign','school'],'A <b>rule</b> tells us what to do. Rules keep us <b>safe</b> and help us be <b>fair</b>.','Rules'),
   CP('A. Is it a good rule? Circle yes or no.',[['vertical-traffic-light','stop at a red light',0],['soap','wash your hands',0],['wastebasket','throw litter anywhere',1],['raised-hand','raise your hand to speak',0],['person-running','run on the road',1],['handshake','be kind to others',0]],YN),
   BK(['red','line','bin','turn']),
   F('B. Use the words in the box.',['Stop at a {{red}} light.','Stand in a {{line}}.','Put litter in the {{bin}}.','Wait for your {{turn}}.'],1)),
  pg('Rules and Laws Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why rules and laws matter and who makes them.',
   CH('A. True or false? Circle.',[['Rules are only for children.',1],['A law is a rule for the whole country.',0],['Yellow light means go fast.',1],['Parliament makes laws in Pakistan.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zain says: "If no one is looking, I can break the rule."',1],['Sana says: "Rules help everyone be treated fairly."',0],['Bilal says: "We cross at the zebra crossing."',0]],YN),
   SO('C. Sort the rules. Where do they belong?',['home','school','road'],['make your bed','wear your uniform','wear a helmet','help set the table','raise your hand','stop at a red light'],[0,1,2,0,1,2]),
   WR('D. Your team is playing cricket with no rules. What will happen? What should you do?',['______________________________________','______________________________________'])),
  pg('Topic Test: Rules and Laws (1)','A grown-up reads the instructions and marks the test out of 20.','Check rules in different places.',
   SC(20,10,16),
   CP('1. Where is the rule? Circle. (6 marks)',[['school','line up quietly',0],['vertical-traffic-light','use the zebra crossing',1],['books','keep quiet',2],['backpack','do your homework',0],['automobile','wear a seat belt',1],['open-book','return books on time',2]],['school','road','library']),
   BK(['rule','law','safe','fair']),
   F('2. Use the words in the box. (4 marks)',['Something that tells us what to do is a {{rule}}.','A rule for the whole country is a {{law}}.','Traffic rules keep us {{safe}}.','Taking turns is {{fair}}.'],1)),
  pg('Topic Test: Rules and Laws (2)','Add up your marks from both pages.','Check road rules and who makes laws.',
   CH('3. Circle the right meaning. (3 marks)',[['red light',['stop','go'],0],['green light',['stop','go'],1],['yellow light',['get ready','go fast'],0]]),
   MA('4. Match. (4 marks)',['Parliament','police','judge','Constitution'],['makes laws','helps people follow the law','decides what is fair in a court','the most important law of Pakistan']),
   CH('5. True or false? Circle. (3 marks)',[['Wear a helmet on a motorbike.',0],['Rules are only for school.',1],['Washing hands stops germs.',0]],TF),
   HOW),
  pg('Word Mat: Rules and Laws','Keep this mat on the table. Read the words together.','Know the key words about rules and laws.',
   CN(['house','school','books'],'<b>home</b>: help out, be polite · <b>school</b>: raise your hand, wear your uniform · <b>library</b>: keep quiet, return books on time','Rules in different places'),
   CN(['vertical-traffic-light','stop-sign','automobile','motorcycle'],'red: stop · yellow: get ready · green: go · zebra crossing · seat belt · helmet · keep to the left','Road rules'),
   CN(['classical-building','scroll','police-officer','balance-scale'],'<b>Parliament</b> makes laws · the <b>Constitution</b> (1973) is the most important law · the <b>police</b> help us follow the law · <b>judges</b> decide what is fair','Laws in Pakistan'),
   NO('Rules and laws keep us <b>safe</b>, help us be <b>fair</b> and keep places <b>clean</b>. A good citizen follows them even when no one is looking.'),
   BK(['rule','law','safe','fair','Parliament','Constitution','police','judge']),
   DR('Draw a rule sign for your classroom.',90))]);
});

/* D87: Grade 2 Social Studies topics 9 to 12. Old pages p25 to p50 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const HU=['helpful','unhelpful'],GS=['goods','services'],LF=['local government','my family'],SS=['saving','spending'],NW=['need','want'];

 /* ---- Topic 9: Helping others ---- */
 mo(25,'Ways to Help',
  CN(['handshake','red-heart','wrapped-gift'],'We can <b>help</b> others with our <b>time</b>, our <b>things</b> and our <b>kind words</b>. Helping does not need money. A smile, a share or a hand with a job can make someone\'s day better.','Helping others'),
  CP('B. Helpful or unhelpful? Circle.',[['old-woman','holding the door for Nani',0],['books','sharing a book with a new friend',0],['crying-face','laughing when someone falls',1],['broom','helping to sweep the classroom',0],['wastebasket','dropping litter on the floor',1],['teddy-bear','giving old toys to children in need',0]],HU));
 mo(26,'Abdul Sattar Edhi',
  CN(['ambulance','house','bread'],'Abdul Sattar Edhi was born in <b>1928</b> and died in <b>2016</b>. He lived in <b>Karachi</b>. He started the <b>Edhi Foundation</b>, which runs ambulances all over Pakistan, homes for children with no parents, and food for the poor. You can call an Edhi ambulance on <b>115</b>.','A great helper'),
  CH('B. True or false? Circle.',[['Edhi helped poor people.',0],['Edhi lived a life of fancy cars and big houses.',1],['The Edhi Foundation runs ambulances.',0],['Edhi lived in Karachi.',0],['We can only help others if we are rich.',1]],TF));
 mo(27,'My Helping Plan',
  CN(['house','school','houses'],'We can help <b>at home</b> (set the table, fold clothes), <b>at school</b> (share, tidy up, help a new child) and <b>in our street</b> (greet elders, keep it clean, give to people in need).','Places to help'),
  SO('A. Where can you do it?',['at home','at school','in my street'],['fold the clothes','help a new classmate','carry bags for an elder','water the plants','tidy the book corner','pick up litter outside'],[0,1,2,0,1,2]),
  WP('B. Solve.',['Class 2 collected 25 old books and 18 old toys for a children\'s home. They gave {{43}} things.','Zara helped her mother for 10 minutes every day for 6 days. She helped for {{60}} minutes.','There were 30 food packs. The children gave away 22. {{8}} packs were left.']));
 addPages(S,'Helping others',[
  pg('Helping Others Warm-up ★','Start here if this topic is new. Talk about the ways your family helps others.','Say ways we can help other people.',
   CN(['handshake','red-heart'],'We <b>help</b> when we share, when we are kind and when we do a job for someone.','Helping'),
   CP('A. Helpful or unhelpful? Circle.',[['bread','sharing my lunch',0],['old-man','helping Dada with his bag',0],['pouting-face','pushing in the line',1],['broom','sweeping the floor',0],['thumbs-down','saying unkind words',1],['teddy-bear','sharing my toys',0]],HU),
   BK(['share','kind','help','smile']),
   F('B. Use the words in the box.',['I {{share}} my crayons.','I say {{kind}} words.','I {{help}} my mother cook.','A {{smile}} makes people happy.'],1),
   DR('Draw something you can share.',60)),
  pg('Helping Others Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why helping matters and choose good ways to help.',
   CH('A. True or false? Circle.',[['Helping does not always need money.',0],['Edhi started a big ambulance service.',0],['We should only help our friends.',1],['Giving our time is a way to help.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Only grown-ups can help others."',1],['Hira says: "I can help a new child find the library."',0],['Omar says: "Edhi helped people only in one street."',1]],YN),
   MA('C. Match the problem to the best help.',['a friend has no pencil','a classmate fell down','an old man cannot cross the road','a family lost their home in a flood'],['lend a pencil','help them up and call the teacher','ask a grown-up to help him cross','give food and clothes']),
   WR('D. Your class wants to help a children\'s home. Write a plan with two steps.',['1. ____________________________________','2. ____________________________________'])),
  pg('Topic Test: Helping Others (1)','A grown-up reads the instructions and marks the test out of 20.','Check helpful acts.',
   SC(20,10,16),
   CP('1. Helpful or unhelpful? Circle. (6 marks)',[['handshake','making a new friend feel welcome',0],['crying-face','teasing a child who is sad',1],['wrapped-gift','giving clothes to the needy',0],['broom','cleaning up after a party',0],['wastebasket','throwing rubbish on the road',1],['old-woman','reading to Nani',0]],HU),
   BK(['help','volunteer','kind','share']),
   F('2. Use the words in the box. (4 marks)',['Someone who helps for free is a {{volunteer}}.','To give part of what we have is to {{share}}.','Saying nice things is being {{kind}}.','We {{help}} when we do a job for someone.'],1)),
  pg('Topic Test: Helping Others (2)','Add up your marks from both pages.','Check what you know about Edhi and helping.',
   F('3. Fill in about Edhi. (4 marks)',['Edhi lived in the city of {{Karachi}}.','He started the Edhi {{Foundation}}.','His service has many {{ambulances}}.','He lived a {{simple}} life.'],1),
   SO('4. Where can you help? (3 marks)',['at home','at school','in my street'],['lay the table','help a new child','greet the neighbours'],[0,1,2]),
   CH('5. True or false? Circle. (3 marks)',[['Time and kind words are ways to help.',0],['We should laugh at people who need help.',1],['Helping makes people feel happy.',0]],TF),
   DR('Draw yourself helping at home. (no marks)',60),
   HOW),
  pg('Word Mat: Helping Others','Keep this mat on the table. Read the words together.','Know the key words about helping others.',
   CN(['house','school','houses'],'<b>home</b>: set the table, fold clothes · <b>school</b>: share, tidy up, help a new child · <b>street</b>: greet elders, keep it clean','Places to help'),
   CN(['ambulance','house','bread'],'Abdul Sattar Edhi (1928 to 2016) · Karachi · Edhi Foundation · ambulances · homes for children · food for the poor · call 115','A great helper'),
   CN(['alarm-clock','red-heart','wrapped-gift'],'<b>time</b>: help with a job · <b>things</b>: give clothes, books, toys · <b>words</b>: say thank you, say well done','Ways to help'),
   NO('Helping does not need money. A <b>volunteer</b> helps for free. When many people give a little, a lot gets done.'),
   BK(['help','share','kind','volunteer','needy','give','care','thank you']),
   DR('Draw a helper in your town.',90))]);

 /* ---- Topic 10: Goods and services ---- */
 mo(28,'Goods or Services?',
  CN(['bread','running-shoe','health-worker','mechanic'],'<b>Goods</b> are things we can buy, touch and take home, like bread, shoes and books. <b>Services</b> are jobs people do for us, like a doctor checking us, a teacher teaching us or a mechanic fixing a car.','Goods and services'),
  CP('B. Goods or service? Circle.',[['red-apple','apples',0],['firefighter','putting out a fire',1],['bus','a bus ride to school',1]],GS));
 mo(29,'At the Bazaar',
  CN(['convenience-store','shopping-bags','basket'],'A <b>bazaar</b> is a market street with many shops and stalls. Each shop sells its own kind of goods. Some shops also give a service, like the barber and the tailor.','The bazaar'),
  CP('B. Which shop would you go to? Circle.',[['pill','medicine for a cough',1],['bread','a loaf of bread',0],['notebook','a new copy for school',2],['cookie','biscuits for tea',0],['adhesive-bandage','plasters',1],['pencil','pencils and rubbers',2]],['bakery','pharmacy','bookshop']));
 mo(30,'Buyers and Sellers',
  CN(['shopping-cart','coin','receipt'],'The <b>buyer</b> wants goods. The <b>seller</b> has goods to sell. The buyer pays <b>money</b> and gets the goods. The seller may give back <b>change</b> and a <b>receipt</b>.','Buying and selling'),
  CH('B. Buyer or seller? Circle.',[['Ammi pays for vegetables.',0],['The shopkeeper puts eggs in a bag.',1],['Sara gives Rs 50 for a pen.',0],['The baker counts out the change.',1]],['buyer','seller']),
  WP('C. Solve.',['A pen costs Rs 30. Sara pays Rs 50. Her change is Rs {{20}}.','A seller has 20 kites. He sells 12. He has {{8}} kites left.']));
 addPages(S,'Goods and services',[
  pg('Goods and Services Warm-up ★','Start here if this topic is new. Look at things at home and name the goods.','Tell goods and services apart.',
   CN(['bread','health-worker'],'<b>Goods</b> are <b>things</b> we buy. <b>Services</b> are <b>jobs</b> people do for us.','Things and jobs'),
   CP('A. Goods or service? Circle.',[['bread','bread',0],['teacher','teaching',1],['running-shoe','shoes',0],['health-worker','a check-up',1],['books','books',0],['mechanic','fixing a car',1]],GS),
   BK(['buy','sell','shop','money']),
   F('B. Use the words in the box.',['We {{buy}} things at a shop.','A shopkeeper likes to {{sell}} things.','We pay with {{money}}.','A baker has a bread {{shop}}.'],1),
   DR('Draw something you can buy.',80)),
  pg('Goods and Services Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain goods, services, buyers and sellers.',
   CH('A. True or false? Circle.',[['A haircut is a service.',0],['A football is a service.',1],['A seller can also be a buyer at another shop.',0],['Services cannot be touched and taken home.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "A doctor sells goods."',1],['Sana says: "Sialkot makes footballs that go all over the world."',0],['Zain says: "The buyer gets the money."',1]],YN),
   SO('C. Sort the jobs.',['makes goods','gives a service'],['baker','postman','farmer','nurse','potter','bus driver'],[0,1,0,1,0,1]),
   WP('D. Solve.',['A barber gives 8 haircuts in the morning and 7 in the evening. He gives {{15}} haircuts.'])),
  pg('Topic Test: Goods and Services (1)','A grown-up reads the instructions and marks the test out of 20.','Check goods and services.',
   SC(20,10,16),
   CP('1. Goods or service? Circle. (6 marks)',[['red-apple','apples',0],['firefighter','putting out a fire',1],['t-shirt','a shirt',0],['teacher','teaching',1],['soccer-ball','a football',0],['police-officer','keeping us safe',1]],GS),
   BK(['goods','services','buyer','seller']),
   F('2. Use the words in the box. (4 marks)',['Things we buy are {{goods}}.','Jobs people do for us are {{services}}.','The person who pays is the {{buyer}}.','The person who sells is the {{seller}}.'],1)),
  pg('Topic Test: Goods and Services (2)','Add up your marks from both pages.','Check shops, buying and selling.',
   MA('3. Match the shop to what it sells. (4 marks)',['bakery','pharmacy','bookshop','shoe shop'],['bread and cake','medicine','copies and books','sandals and shoes']),
   WP('4. Solve. (3 marks)',['A book costs Rs 70. Ali pays Rs 100. His change is Rs {{30}}.','2 pencils cost Rs 15 each. Together they cost Rs {{30}}.','A seller has 40 eggs. He sells 25. {{15}} are left.']),
   CH('5. True or false? Circle. (3 marks)',[['A bus ride is a service.',0],['Bread is a service.',1],['A bazaar has many shops.',0]],TF),
   HOW),
  pg('Word Mat: Goods and Services','Keep this mat on the table. Read the words together.','Know the key words about goods and services.',
   CN(['bread','running-shoe','books','red-apple'],'bread · fruit · shoes · clothes · books · toys · footballs from Sialkot','Goods: things we buy'),
   CN(['health-worker','teacher','mechanic','firefighter'],'doctor · nurse · teacher · mechanic · barber · postman · bus driver · firefighter','Services: jobs people do'),
   CN(['shopping-cart','coin','receipt'],'buyer pays money → seller gives goods → change and receipt','Buying and selling'),
   NO('A <b>bazaar</b> has many shops: bakery, pharmacy, bookshop, fruit stall, shoe shop. Every job is valuable, whether it makes goods or gives a service.'),
   BK(['goods','services','buyer','seller','price','change','bazaar','receipt']),
   DR('Draw a shop and what it sells.',90))]);

 /* ---- Topic 11: Our local government ---- */
 mo(31,'Who Looks After Our Town?',
  CN(['classical-building','office-building','houses'],'<b>National</b> government runs the whole country from Islamabad. <b>Provincial</b> government runs a province, like Punjab or Sindh. <b>Local</b> government runs a town, city or village.','Three levels'),
  CH('B. Which level looks after it? Circle.',[['the whole of Pakistan',0],['the province of Sindh',1],['the park in our town',2],['street lights in our village',2]],['national','provincial','local']));
 mo(32,'Local Services',
  CN(['fire-engine','ambulance','potable-water'],'Local services help us every day. Bins are emptied, roads are mended, taps get clean water and street lights come on at night. In an emergency, the <b>fire brigade</b> and ambulances like <b>Rescue 1122</b> come to help.','Services near us'),
  MA('B. Match the problem to the service.',['a fire in a shop','rubbish on the street','a dark street at night','a hole in the road'],['the fire brigade','rubbish collection','street lights','road repair']),
  CH('C. True or false? Circle.',[['Rescue 1122 helps in an emergency.',0],['Parks are only for grown-ups.',1]],TF));
 mo(33,'Our Leaders',
  CH('B. Who is it? Circle.',[['leads a big city',0],['speaks for the people of a small area',1],['chooses leaders by voting',2]],['mayor','councillor','the people']),
  WR('C. If you were a councillor, what would you ask for first?',['I would ask for ______________________________.','because ______________________________.']));
 mo(34,'How Voting Works',
  NO('In Pakistan you must be <b>18 years</b> or older to vote. Each voter shows their <b>ID card</b> and votes in <b>secret</b>. The <b>Election Commission of Pakistan</b> makes sure elections are fair.'),
  CH('B. True or false? Circle.',[['Children of 7 can vote.',1],['Votes are counted after the voting ends.',0],['The person with the most votes wins.',0]],TF));
 mo(35,'Who Should Fix It?',
  CN(['construction-worker','wastebasket','light-bulb'],'Some problems are for <b>our family</b> to fix at home. Problems in <b>shared places</b>, like roads, parks and street lights, are for the <b>local government</b>. We can tell them about it.','Whose job is it?'),
  CP('B. Who should fix it? Circle.',[['construction','a broken road',0],['bed','an unmade bed',1],['playground-slide','a broken park slide',0]],LF));
 mo(36,'Paying for Services',
  CH('B. True or false? Circle.',[['Taxes help pay for roads and parks.',0],['Services are free to make.',1],['Shops and families pay bills and taxes.',0]],TF));
 mo(37,'Helping Our Town',
  CN(['litter-in-bin-sign','seedling','potable-water'],'Good <b>citizens</b> help the local government. They use bins, save water, look after parks and tell the council when something is broken.','Good citizens'),
  CH('B. Good citizen or not? Circle.',[['Drawing on a public wall',1],['Switching off the tap after washing',0],['Picking up a wrapper in the park',0],['Breaking branches off a young tree',1],['Waiting for the bin lorry with the rubbish bag',0]],['good citizen','not good']));
 mo(38,'The Council Meeting',
  CN(['busts-in-silhouette','speech-balloon','ballot-box-with-ballot'],'At a <b>council meeting</b> the councillors listen to people, talk about each problem and <b>vote</b> on what to do first. Money is limited, so they must choose.','Making choices'),
  CH('B. Circle the right answer.',[['Who meets every month?',['the councillors','the children'],0],['Why did the park lights come first?',['children play there in the evening','they were cheap'],0],['What will come next month?',['the water pump','a new school'],0]]));
 mo(39,'A Letter to the Councillor',
  CH('B. Polite or not polite? Circle.',[['Dear Councillor,',0],['Fix it now or else!',1],['Please could you help us?',0],['Thank you for reading my letter.',0],['You never do anything.',1]],['polite','not polite']),
  MA('C. Match the part of the letter.',['Dear Councillor,','The street light is broken.','Please send someone to fix it.','Thank you, Ali'],['greeting','the problem','what you would like','ending']));
 mo(40,'If I Were Mayor',
  CN(['cityscape','trophy','handshake'],'A <b>mayor</b> leads a big city. A good mayor listens to people, plans services, uses money carefully and is fair to everyone.','A good mayor'),
  CH('B. Is this a good idea for a mayor? Circle yes or no.',[['Listen to what people need.',0],['Spend all the money on one party.',1],['Plant more trees.',0],['Help only friends.',1]],YN));
 addPages(S,'Our local government',[
  pg('Local Government Warm-up ★','Start here if this topic is new. Walk down your street and spot bins, lights and roads.','Name local services.',
   CN(['light-bulb','wastebasket','national-park'],'The <b>local government</b> looks after our town. It gives us <b>services</b>: street lights, rubbish collection, roads, parks and clean water.','Local services'),
   FP('A. Name the service.',[['light-bulb','street {{lights}}'],['wastebasket','collecting {{rubbish}}'],['national-park','a public {{park}}'],['potable-water','clean {{water}}'],['construction','mending {{roads}}'],['fire-engine','the {{fire}} brigade']],3),
   BK(['vote','mayor','town','help']),
   F('B. Use the words in the box.',['The local government looks after our {{town}}.','A big city has a {{mayor}}.','Grown-ups {{vote}} to choose leaders.','I can {{help}} by using the bin.'],1)),
  pg('Local Government Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain local government, voting and taxes.',
   CH('A. True or false? Circle.',[['Pakistan has three levels of government.',0],['A mayor runs the whole country.',1],['Taxes pay for services.',0],['Voting is done in secret.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "The Prime Minister fixes every street light."',1],['Hira says: "We can write to a councillor about a problem."',0],['Omar says: "Children vote for the mayor."',1]],YN),
   CY('C. Put the voting steps in order. Fill in.',[['identification-card','Show your {{ID card}}'],['ballot-box-with-ballot','Put your vote in the {{box}}'],['input-numbers','The votes are {{counted}}'],['trophy','The winner is {{announced}}']])),
  pg('Topic Test: Our Local Government (1)','A grown-up reads the instructions and marks the test out of 20.','Check local services and who fixes what.',
   SC(20,10,16),
   CP('1. Who should fix it? Circle. (6 marks)',[['construction','a hole in the road',0],['bed','a messy bed',1],['light-bulb','a broken street light',0],['teddy-bear','a torn toy',1],['wastebasket','rubbish piling up in the street',0],['door','a stuck kitchen cupboard',1]],LF),
   BK(['councillor','mayor','taxes','vote']),
   F('2. Use the words in the box. (4 marks)',['A big city is led by a {{mayor}}.','A {{councillor}} speaks for a small area.','People pay {{taxes}} for services.','Grown-ups {{vote}} to choose leaders.'],1)),
  pg('Topic Test: Our Local Government (2)','Add up your marks from both pages.','Check voting, leaders and good citizens.',
   CH('3. Which level? Circle. (3 marks)',[['the whole of Pakistan',0],['Punjab',1],['our town park',2]],['national','provincial','local']),
   MA('4. Match. (4 marks)',['Rescue 1122','fire brigade','rubbish collection','Election Commission'],['helps in an emergency','puts out fires','empties the bins','makes sure elections are fair']),
   CH('5. True or false? Circle. (3 marks)',[['You must be 18 or older to vote in Pakistan.',0],['Good citizens draw on public walls.',1],['We can tell the council about a problem.',0]],TF),
   HOW),
  pg('Word Mat: Our Local Government','Keep this mat on the table. Read the words together.','Know the key words about local government.',
   CN(['classical-building','office-building','houses'],'<b>national</b>: the whole country · <b>provincial</b>: a province, like Punjab or Sindh · <b>local</b>: a town, city or village','Three levels of government'),
   CN(['light-bulb','wastebasket','potable-water','fire-engine'],'street lights · rubbish collection · clean water · roads · parks · fire brigade · Rescue 1122','Local services'),
   CN(['ballot-box-with-ballot','identification-card','trophy'],'18 or older · ID card · secret vote · votes counted · most votes wins · Election Commission','Voting'),
   NO('<b>Leaders</b>: a <b>mayor</b> leads a big city, <b>councillors</b> speak for a union council. <b>Taxes</b> pay for services. <b>Good citizens</b> use bins, save water and report problems politely.'),
   BK(['government','council','councillor','mayor','vote','taxes','service','citizen']),
   DR('Draw one service in your town.',90))]);

 /* ---- Topic 12: Money and saving ---- */
 mo(41,'Our Money',
  CN(['bank','coin'],'Long ago people <b>swapped</b> things, like wheat for a goat. This is called <b>barter</b>. Money made buying easier. Our notes show <b>Quaid-e-Azam Muhammad Ali Jinnah</b>. 100 paisa make 1 rupee.','Before money'),
  CH('B. Circle the right answer.',[['Our money is called the',['rupee','dollar'],0],['Our notes show',['Quaid-e-Azam','a cricket player'],0],['Swapping things is called',['barter','saving'],0],['Our money comes from the',['State Bank of Pakistan','post office'],0]]));
 mo(42,'Coins and Notes',
  CN(['coin','money-bag'],'Our coins are <b>Rs 1, Rs 2, Rs 5</b> and <b>Rs 10</b>. Our notes go from Rs 10 up to <b>Rs 5000</b>. Bigger numbers buy more.','Coins and notes'),
  CH('B. Which is worth more? Circle.',[['Rs 5 or Rs 50',['Rs 5','Rs 50'],1],['Rs 500 or Rs 100',['Rs 500','Rs 100'],0],['five Rs 1 coins or one Rs 10 coin',['five Rs 1 coins','one Rs 10 coin'],1]]));
 mo(43,'Needs and Wants',
  CP('B. Need or want? Circle.',[['house','a home',0],['video-game','a video game',1],['potable-water','clean water',0],['lollipop','a lollipop',1],['coat','a warm coat in winter',0],['kite','a new kite',1]],NW));
 mo(44,'Saving or Spending?',
  CN(['money-bag','shopping-bags'],'When we <b>save</b>, we keep money for later. When we <b>spend</b>, we use money to buy things. It is good to save some and spend some, and to spend on <b>needs</b> before <b>wants</b>.','Save and spend'),
  CH('B. Saving or spending? Circle.',[['Hira puts Rs 20 in her money box.',0],['Ali buys a comic.',1],['Ammi keeps money in the bank.',0],['Zain pays for a bus ticket.',1]],SS),
  WP('C. Solve.',['Sara saves Rs 10 a day for 7 days. She saves Rs {{70}}.','Bilal had Rs 90 and spent Rs 40. He saved Rs {{50}}.']));
 mo(45,'The Bank',
  CH('B. True or false? Circle.',[['A bank keeps money safe.',0],['To deposit is to take money out.',1],['The State Bank of Pakistan is in Karachi.',0],['Money in a bank can be stolen easily from under a bed.',1]],TF),
  MA('C. Match.',['deposit','withdraw','bank card','cashier'],['put money in','take money out','a card to pay with','the person at the bank counter']));
 mo(46,'My Saving Goal',
  CN(['bullseye','calendar','money-bag'],'A <b>saving goal</b> is something you save up for. Find the <b>price</b>, save the same amount each <b>week</b> and count how many weeks you need.','Saving up'),
  WP('B. How many weeks?',['A book costs Rs 100. Saving Rs 20 a week takes {{5}} weeks.','A ball costs Rs 60. Saving Rs 10 a week takes {{6}} weeks.']),
  WR('C. My goal.',['I want to save for ______________. It costs Rs ______.']));
 mo(47,'Money Problems',
  CN(['coin','receipt'],'To find <b>change</b>, take the price away from the money you pay. To find the <b>total</b>, add the prices together.','Total and change'),
  WP('B. Solve.',['A juice costs Rs 40. Ali pays Rs 50. His change is Rs {{10}}.','A pen is Rs 25 and a copy is Rs 35. Together they cost Rs {{60}}.','Mama has Rs 500. She buys fruit for Rs 230. She has Rs {{270}} left.','4 samosas cost Rs 20 each. They cost Rs {{80}}.']));
 mo(48,'The School Fair',
  CN(['balloon','cup-with-straw','open-book'],'A <b>budget</b> is a plan for spending. Before we buy, we add up the prices and check we have <b>enough</b> money.','A budget'),
  CH('B. Can Zain buy it with Rs 100? Circle yes or no.',[['two storybooks',1],['juice and two samosas',0],['three juices',0],['a storybook and two balloons',0],['a storybook and two juices',1]],YN),
  WR('C. Plan your own Rs 100 at the fair.',['I will buy ______________________ for Rs ______.','I will have Rs ______ left.']));
 mo(49,'Good Money Habits',
  CN(['money-bag','locked','check-mark-button'],'Good habits: <b>save</b> a little each week, keep money in a <b>safe place</b>, check your <b>change</b>, buy <b>needs</b> first, and <b>share</b> with people in need.','Money habits'),
  CP('B. Good habit or not? Circle.',[['money-bag','saving some pocket money',0],['money-with-wings','wasting money on things we do not need',1],['locked','keeping money locked away safely',0],['candy','spending it all on sweets',1],['receipt','checking the change',0],['wrapped-gift','giving some to charity',0]],['good habit','not good']));
 mo(50,'My Money Box',
  CH('A. True or false? Circle.',[['A money box helps us save.',0],['We should open it every day to buy sweets.',1],['Counting our savings shows how much we have.',0]],TF),
  WP('B. Solve.',['Zain puts Rs 10 in his money box every day for 9 days. He has Rs {{90}}.','A money box has Rs 120. Sara adds Rs 30. Now it has Rs {{150}}.']));
 addPages(S,'Money and saving',[
  pg('Money and Saving Warm-up ★','Start here if this topic is new. Look at some real coins and notes together.','Know our money and tell needs from wants.',
   CN(['coin','money-bag'],'Our money is the <b>rupee</b>. We have <b>coins</b> and <b>notes</b>. We use money to buy things and we <b>save</b> some for later.','Our money'),
   CP('A. Need or want? Circle.',[['bread','food',0],['video-game','a video game',1],['potable-water','water',0],['candy','sweets',1],['coat','warm clothes',0],['teddy-bear','a new teddy',1]],NW),
   BK(['rupee','coin','note','save']),
   F('B. Use the words in the box.',['Our money is the {{rupee}}.','Rs 5 is a {{coin}}.','Rs 100 is a {{note}}.','I {{save}} money in my money box.'],1)),
  pg('Money and Saving Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about money, saving and budgets.',
   CH('A. True or false? Circle.',[['More coins always means more money.',1],['One Rs 100 note is worth more than five Rs 10 coins.',0],['A budget is a plan for spending.',0],['Wants are more important than needs.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Rs 50 + Rs 50 = Rs 100."',0],['Hira says: "To withdraw is to put money in the bank."',1]],YN),
   WP('C. Solve.',['A cricket bat costs Rs 300. Zain saves Rs 50 a week. He needs {{6}} weeks.','Sara has Rs 200. She buys a book for Rs 120 and a pen for Rs 30. She has Rs {{50}} left.']),
   WR('D. You get Rs 100 for Eid. How much will you save and how much will you spend? Why?',['______________________________________','______________________________________'])),
  pg('Topic Test: Money and Saving (1)','A grown-up reads the instructions and marks the test out of 20.','Check our money, needs and wants.',
   SC(20,10,16),
   CP('1. Need or want? Circle. (6 marks)',[['house','a home',0],['lollipop','a lollipop',1],['potable-water','clean water',0],['video-game','a video game',1],['bread','bread',0],['kite','a kite',1]],NW),
   BK(['rupee','bank','deposit','withdraw']),
   F('2. Use the words in the box. (4 marks)',['Pakistan\'s money is the {{rupee}}.','A {{bank}} keeps money safe.','To put money in the bank is to {{deposit}} it.','To take it out is to {{withdraw}} it.'],1)),
  pg('Topic Test: Money and Saving (2)','Add up your marks from both pages.','Check money sums, saving and habits.',
   WP('3. Solve. (4 marks)',['Rs 50 + Rs 20 + Rs 10 = Rs {{80}}','A toy costs Rs 70. Ali pays Rs 100. His change is Rs {{30}}.','Hira saves Rs 15 a week for 4 weeks. She saves Rs {{60}}.','A ball costs Rs 90. Sana has Rs 50. She needs Rs {{40}} more.']),
   CH('4. Saving or spending? Circle. (3 marks)',[['putting coins in a money box',0],['buying a comic',1],['keeping money in the bank',0]],SS),
   CH('5. Good habit or not? Circle. (3 marks)',[['Check your change.',['good habit','not good'],0],['Spend everything at once.',['good habit','not good'],1],['Keep money in a safe place.',['good habit','not good'],0]]),
   HOW),
  pg('Word Mat: Money and Saving','Keep this mat on the table. Read the words together.','Know the key words about money and saving.',
   CN(['coin','money-bag'],'coins: Rs 1 · Rs 2 · Rs 5 · Rs 10 &nbsp; notes: Rs 10 · Rs 20 · Rs 50 · Rs 100 · Rs 500 · Rs 1000 · Rs 5000','Pakistani money'),
   CN(['bread','house','video-game','candy'],'<b>needs</b>: food, water, clothes, a home · <b>wants</b>: toys, sweets, games','Needs and wants'),
   CN(['bank','credit-card'],'deposit: put money in · withdraw: take money out · State Bank of Pakistan · bank card','The bank'),
   NO('<b>Saving goal</b>: choose a goal → find the price → save each week → buy it. <b>Total</b>: add the prices. <b>Change</b>: money paid take away the price. <b>Budget</b>: a plan for spending.'),
   BK(['rupee','coin','note','save','spend','budget','change','goal']),
   DR('Draw your money box and your saving goal.',90))]);
});

/* D88: Grade 2 Social Studies topics 13 to 15. Old pages p51 to p80 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-social';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const BS=['buyer','seller'],GS=['goods','service'],GN=['good','not good'],KU=['kind','unkind'],PW=['pet','wild animal'],NW=['need','want'],GB=['good neighbour','not good'];

 /* ---- Topic 13: Markets and shops ---- */
 mo(51,'Buyers and Sellers',
  CH('B. Buyer or seller? Circle.',[['Ammi pays for two kilos of onions.',0],['The fruit seller weighs the mangoes.',1],['Hamza chooses a new pencil box.',0],['The baker puts naan in a bag.',1],['Dadi hands over a Rs 100 note.',0],['The shopkeeper gives back the change.',1]],BS),
  WP('C. Solve.',['A seller has 30 oranges. He sells 18. He has {{12}} left.']));
 mo(52,'Kinds of Markets',
  CN(['convenience-store','shopping-cart','mobile-phone'],'A <b>bazaar</b> has many small shops. A <b>supermarket</b> is one big shop where we push a trolley. A <b>weekly market</b>, like the Sunday or Itwar bazaar, comes on one day only. An <b>online shop</b> brings things to our door.','Many kinds of market'),
  CH('B. True or false? Circle.',[['A weekly market comes every day.',1],['In a supermarket we can push a trolley.',0],['We can order online on a phone.',0]],TF));
 mo(53,'Goods and Services',
  CP('B. Goods or service? Circle.',[['red-apple','a bag of apples',0],['scissors','a haircut at the barber',1],['t-shirt','a new shirt',0],['mechanic','fixing a car',1],['books','a storybook',0],['health-worker','a check-up at the doctor',1]],GS));
 mo(54,'What Do They Sell?',
  MA('B. Match the shopkeeper to what they sell.',['baker','fruit seller','chemist','bookseller'],['bread and rusks','mangoes and bananas','medicine and plasters','copies and storybooks']),
  CH('C. Circle the right shop.',[['Where do we buy eggs?',['general store','tailor'],0],['Where do we get a shirt stitched?',['tailor','chemist'],0]]));
 mo(55,'From Farm to Shop',
  CH('B. True or false? Circle.',[['Farmers grow fruit and vegetables.',0],['Shopkeepers grow all the food they sell.',1],['Trucks carry food from farms to towns.',0],['Food goes from our home to the farm.',1]],TF),
  WP('C. Solve.',['A truck carries 20 boxes of tomatoes. It drops 12 at the market. {{8}} boxes are left.']));
 mo(56,'Famous Bazaars',
  CN(['convenience-store','cityscape','shopping-bags'],'Old bazaars are full of colour and noise. <b>Anarkali</b> in Lahore sells clothes and shoes. <b>Qissa Khwani</b> in Peshawar means "the storytellers\' bazaar". ','Old bazaars'),
  MA('B. Match the bazaar to its city.',['Anarkali Bazaar','Empress Market','Raja Bazaar','Qissa Khwani Bazaar'],['Lahore','Karachi','Rawalpindi','Peshawar']),
  WR('C. Name a bazaar or market near your home. What can you buy there?',['The market is called ______________________.','We can buy ______________________ there.']));
 mo(57,'At the Shop',
  NO('Bill 2: 1 dozen eggs Rs 300, 1 litre milk Rs 220, 1 packet biscuits Rs 50.'),
  WP('B. Read bill 2. Solve.',['Milk and biscuits cost Rs {{270}}.','All three things cost Rs {{570}}.','Abbu pays with Rs 1000. His change is Rs {{430}}.']),
  CH('C. Circle the right answer.',[['A bill tells us',['what we bought and the price','the weather'],0],['Change is the money',['we get back','we lose'],0]]));
 mo(58,'Honest Shopping',
  CN(['balance-scale','receipt','handshake'],'An <b>honest</b> shopkeeper uses a fair scale and asks a fair price. An honest buyer pays for everything and gives back extra change. Honesty makes people <b>trust</b> each other.','Honesty'),
  CH('B. Is this honest? Circle yes or no.',[['Giving back extra change.',0],['Hiding rotten fruit under fresh fruit.',1],['Eating grapes in the shop without paying.',1]],YN),
  WR('C. You get Rs 20 too much change. What will you do? Why?',['I will ______________________________.','because ______________________________.']));
 mo(59,'Shopping Lists',
  NO('Ammi\'s list: flour, rice, milk, eggs, soap, tomatoes.'),
  CP('B. Need or want? Circle.',[['bread','flour for roti',0],['candy','a big bag of sweets',1],['soap','soap',0],['video-game','a video game',1],['glass-of-milk','milk',0],['balloon','a balloon',1]],NW),
  F('C. Read the list. Fill in.',['Ammi will buy {{6}} things.','We make roti from {{flour}}.'],1));
 mo(60,'My Own Shop',
  CN(['label','coin','smiling-face'],'A good shop has clear <b>price tags</b>, fresh goods, a fair scale and a <b>friendly</b> shopkeeper who says thank you.','A good shop'),
  WP('Price my goods.',['I sell 3 toffees for Rs 5 each. That is Rs {{15}}.','I have 10 kites and sell 4. I have {{6}} left.']));
 addPages(S,'Markets and shops',[
  pg('Markets and Shops Warm-up ★','Start here if this topic is new. Take your child to a shop and name what is sold.','Name shops and tell buyers from sellers.',
   CN(['shopping-cart','convenience-store'],'At a <b>market</b>, the <b>seller</b> sells things and the <b>buyer</b> pays money for them.','The market'),
   FP('A. Name the shop.',[['bread','the {{bakery}}'],['mango','the {{fruit}} shop'],['pill','the {{chemist}}'],['pencil','the {{stationery}} shop'],['scissors','the {{tailor}}'],['shopping-cart','the {{supermarket}}']],2),
   BK(['buy','sell','money','shop']),
   F('B. Use the words in the box.',['A buyer pays {{money}}.','A seller likes to {{sell}} things.','We {{buy}} bread at the bakery.','A small {{shop}} is near our home.'],1),
   DR('Draw a shop you have visited.',45)),
  pg('Markets and Shops Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about markets, bills and honesty.',
   CH('A. True or false? Circle.',[['A tailor gives a service.',0],['A supermarket and a bazaar are the same thing.',1],['Food travels from the farm to the shop.',0],['A fair scale helps buyers trust a shop.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Shopkeepers grow all their own vegetables."',1],['Hira says: "Empress Market is in Karachi."',0],['Omar says: "A haircut is goods."',1]],YN),
   CY('C. Put the steps in order. Fill in.',[['memo','Make a shopping {{list}}'],['shopping-cart','Choose the {{goods}}'],['receipt','Pay and check the {{bill}}'],['coin','Count your {{change}}']]),
   WP('D. Solve.',['Ammi has Rs 500. She spends Rs 430. She has Rs {{70}} left.'])),
  pg('Topic Test: Markets and Shops (1)','A grown-up reads the instructions and marks the test out of 20.','Check goods, services, buyers and sellers.',
   SC(20,10,16),
   CP('1. Goods or service? Circle. (6 marks)',[['tomato','tomatoes',0],['scissors','a haircut',1],['running-shoe','shoes',0],['mechanic','fixing a bicycle',1],['bread','bread',0],['teacher','teaching',1]],GS),
   BK(['buyer','seller','bill','change']),
   F('2. Use the words in the box. (4 marks)',['The person who pays is the {{buyer}}.','The person who sells is the {{seller}}.','A {{bill}} shows what we bought.','Money we get back is {{change}}.'],1)),
  pg('Topic Test: Markets and Shops (2)','Add up your marks from both pages.','Check kinds of markets, bazaars and honest shopping.',
   MA('3. Match the bazaar to its city. (3 marks)',['Anarkali Bazaar','Empress Market','Qissa Khwani Bazaar'],['Lahore','Karachi','Peshawar']),
   WP('4. Solve. (3 marks)',['Eggs cost Rs 300 and bread costs Rs 120. Together they cost Rs {{420}}.','Abbu pays Rs 500 for a Rs 420 bill. His change is Rs {{80}}.','A stall has 25 melons. 17 are sold. {{8}} are left.']),
   CH('5. Honest or not? Circle. (4 marks)',[['Giving back extra change.',['honest','not honest'],0],['Using a broken scale on purpose.',['honest','not honest'],1],['Paying for what we take.',['honest','not honest'],0],['Hiding bad fruit under good fruit.',['honest','not honest'],1]]),
   HOW),
  pg('Word Mat: Markets and Shops','Keep this mat on the table. Read the words together.','Know the key words about markets and shops.',
   CN(['convenience-store','shopping-cart','mobile-phone'],'bazaar · supermarket · weekly market · corner shop · online shop','Kinds of market'),
   CN(['bread','pill','pencil','scissors'],'bakery: bread · chemist: medicine · stationery shop: pencils · tailor: stitches clothes · butcher: meat','Shops'),
   CN(['farmer','automobile','convenience-store','house'],'farmer grows it → truck carries it → big market → shop near us → home','From farm to shop'),
   NO('<b>Goods</b> are things we buy. <b>Services</b> are jobs people do for us. Famous bazaars: Anarkali (Lahore), Empress Market (Karachi), Raja Bazaar (Rawalpindi), Qissa Khwani (Peshawar).'),
   BK(['buyer','seller','goods','services','bill','change','price','honest']),
   DR('Draw your own market stall.',90))]);

 /* ---- Topic 14: Caring for animals ---- */
 mo(61,'Animals Need Care',
  CP('B. What does the animal need? Circle.',[['droplet','a bowl of clean water',0],['house','a kennel to sleep in',1],['bone','a bone to eat',0],['bed','a warm bed',1]],['food or water','shelter']),
  WP('C. Solve.',['A dog drinks 2 bowls of water a day. In 5 days it drinks {{10}} bowls.']));
 mo(62,'What Do They Eat?',
  MA('B. Match the animal to its home.',['bird','horse','dog','fish'],['a nest or cage','a stable','a kennel','a tank or pond']),
  CH('C. True or false? Circle.',[['Cows eat grass.',0],['Fish need water to live.',0],['Rabbits eat bones.',1]],TF));
 mo(63,'Kind or Unkind?',
  CN(['red-heart','cat','dog'],'Animals feel <b>pain</b> and <b>fear</b> just like us. Being <b>kind</b> means we feed them, give water, never hurt them and leave them in peace when they rest.','Animals have feelings'),
  CH('B. Is the child kind? Circle yes or no.',[['Bilal fills the birds\' water pot every morning.',0],['Zain throws stones at a stray dog.',1],['Sara keeps her rabbit\'s cage clean.',0],['Ali keeps a bird in a tiny box all day.',1]],YN),
  WR('C. Write one kind thing you can do for an animal.',['I can ______________________________.']));
 mo(64,'Who Helps Animals?',
  MA('B. Match the helper to the job.',['vet','zookeeper','farmer','shelter worker'],['makes sick animals better','feeds animals at the zoo','looks after cows and goats','finds homes for stray animals']),
  CH('C. Circle the right answer.',[['A sick cat should go to the',['vet','baker'],0],['A lost puppy can stay at a',['shelter','bank'],0]]));
 mo(65,'Pet Care Every Day',
  CH('B. Every day or sometimes? Circle.',[['give fresh water',['every day','sometimes'],0],['give food',['every day','sometimes'],0],['visit the vet for a check-up',['every day','sometimes'],1],['give the dog a bath',['every day','sometimes'],1]]),
  WP('C. Solve.',['Hira walks her dog 2 times a day. In 7 days that is {{14}} walks.','A cat eats 3 small meals a day. In 3 days it eats {{9}} meals.']));
 mo(66,'Pets and Wild Animals',
  CN(['cat','lion'],'<b>Pets</b> live with people and need us to care for them. <b>Wild animals</b> live in forests, deserts, rivers and mountains and find their own food. We should never keep a wild animal as a pet.','Pets and wild animals'),
  CP('B. Pet or wild? Circle.',[['dog','dog',0],['tiger','tiger',1],['parrot','parrot',0],['crocodile','crocodile',1]],PW));
 mo(67,'Stay Safe With Animals',
  CP('B. Safe or not safe? Circle.',[['soap','washing hands after stroking a cat',0],['dog','pulling a dog\'s ears',1],['raised-hand','asking before touching a pet',0],['monkey','feeding a wild monkey by hand',1]],['safe','not safe']),
  WR('C. Write one safety rule.',['Always ______________________________.']));
 mo(68,'Animals in Winter',
  CH('B. True or false? Circle.',[['A blanket in a box helps a cat in winter.',0],['Animals do not feel the cold.',1],['Water bowls should be filled with fresh water.',0]],TF),
  WP('C. Solve.',['We put 4 old blankets in each of 3 boxes. That is {{12}} blankets.']));
 mo(69,'Animal Sums',
  NO('At the shelter: 8 dogs, 6 cats, 4 rabbits and 2 parrots.'),
  WP('B. Read the note. Solve.',['There are {{14}} dogs and cats.','There are {{20}} animals in all.','There are {{2}} more dogs than cats.','Each rabbit eats 2 carrots. The rabbits eat {{8}} carrots.']),
  CH('C. Circle the right answer.',[['Which animal has the most?',['dogs','parrots'],0],['Which animal has the fewest?',['parrots','cats'],0]]));
 mo(70,'My Animal Promise',
  CN(['paw-prints','red-heart','handshake'],'A <b>promise</b> is something we say we will always do. Caring for animals means feeding them, giving water, keeping them clean and never hurting them.','My promise'),
  CH('B. Is it a good promise? Circle yes or no.',[['I will fill the water bowl every day.',0],['I will tease the cat when I am bored.',1],['I will be gentle with animals.',0]],YN));
 addPages(S,'Caring for animals',[
  pg('Caring for Animals Warm-up ★','Start here if this topic is new. Watch a pet or a bird together and talk about what it needs.','Name what animals need and be kind to them.',
   CN(['dog','droplet','house'],'Animals need <b>food</b>, <b>water</b>, a <b>home</b> and <b>care</b>.','What animals need'),
   CP('A. Kind or unkind? Circle.',[['droplet','giving water to a bird',0],['rock','throwing stones',1],['bowl-with-spoon','feeding a cat',0],['megaphone','shouting at a dog',1],['sponge','cleaning a cage',0],['cat','pulling a tail',1]],KU),
   BK(['food','water','vet','pet']),
   F('B. Use the words in the box.',['A cat is a {{pet}}.','Animals drink {{water}}.','A sick dog goes to the {{vet}}.','Pets need {{food}} every day.'],1),
   DR('Draw a pet you like.',70)),
  pg('Caring for Animals Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about kind care and safety with animals.',
   CH('A. True or false? Circle.',[['Animals can feel pain and fear.',0],['A lion makes a good pet.',1],['A vet is an animal doctor.',0],['Pets only need food once a week.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "If a dog growls, I run and shout."',1],['Hira says: "I wash my hands after I touch my rabbit."',0],['Omar says: "Wild animals should live in small boxes."',1]],YN),
   MA('C. Match the problem to the best help.',['a bird is thirsty in summer','a kitten is cold in winter','a dog has a hurt paw','a puppy has no home'],['put out a bowl of water','give it a box with a blanket','take it to the vet','ask a shelter to find it a home']),
   WP('D. Solve.',['A shelter had 15 puppies. 9 found homes. {{6}} are still waiting.','A parrot eats 3 chillies a day. In 6 days it eats {{18}} chillies.'])),
  pg('Topic Test: Caring for Animals (1)','A grown-up reads the instructions and marks the test out of 20.','Check kind care and pets and wild animals.',
   SC(20,10,16),
   CP('1. Pet or wild animal? Circle. (6 marks)',[['cat','cat',0],['lion','lion',1],['rabbit','rabbit',0],['crocodile','crocodile',1],['parrot','parrot',0],['leopard','leopard',1]],PW),
   BK(['vet','shelter','zookeeper','water']),
   F('2. Use the words in the box. (4 marks)',['An animal doctor is a {{vet}}.','A {{zookeeper}} looks after zoo animals.','Lost animals can stay at a {{shelter}}.','Animals need clean {{water}}.'],1)),
  pg('Topic Test: Caring for Animals (2)','Add up your marks from both pages.','Check pet care, safety and winter care.',
   CH('3. Kind or unkind? Circle. (4 marks)',[['Filling a bird\'s water pot',0],['Throwing stones at a dog',1],['Cleaning a pet\'s cage',0],['Waking a sleeping cat for fun',1]],KU),
   CY('4. Fill in the pet care steps. (3 marks)',[['bowl-with-spoon','Give fresh {{food}}'],['droplet','Fill the {{water}} bowl'],['dog','Take the dog for a {{walk}}']]),
   CH('5. Circle the safe answer. (3 marks)',[['Before stroking a dog you do not know,',['ask a grown-up','run at it'],0],['After touching a pet,',['wash your hands','lick your fingers'],0],['If a dog growls,',['move away slowly','shout at it'],0]]),
   HOW),
  pg('Word Mat: Caring for Animals','Keep this mat on the table. Read the words together.','Know the key words about caring for animals.',
   CN(['bowl-with-spoon','droplet','house','red-heart'],'food · clean water · shelter · care','What animals need'),
   CN(['dog','cat','rabbit','parrot'],'<b>pets</b>: cat, dog, rabbit, parrot, hamster · <b>wild</b>: lion, tiger, leopard, crocodile, snake','Pets and wild animals'),
   CN(['stethoscope','paw-prints','farmer'],'vet: animal doctor · zookeeper · shelter worker · farmer','Animal helpers'),
   NO('<b>Be safe</b>: ask before touching, be calm and gentle, wash your hands after. <b>In winter</b>: a box with a blanket, food and fresh water.'),
   BK(['pet','wild','vet','shelter','kind','care','feed','gentle']),
   DR('Draw yourself caring for an animal.',120))]);

 /* ---- Topic 15: Being a good neighbour ---- */
 mo(71,'Who Are Neighbours?',
  CP('B. Good neighbour or not? Circle.',[['waving-hand','saying salaam',0],['speaker-high-volume','shouting at night',1],['pot-of-food','sharing food',0],['wastebasket','throwing rubbish at their gate',1]],GB),
  WP('C. Solve.',['There are 6 houses on each side of our street. That is {{12}} houses.']));
 mo(72,'Kind Neighbours',
  CH('B. True or false? Circle.',[['Good neighbours greet each other.',0],['We only help neighbours who give us gifts.',1],['Visiting an old neighbour is kind.',0]],TF));
 mo(73,'Good or Not Good?',
  CN(['houses','shushing-face','broom'],'A good neighbour keeps the street <b>clean</b>, keeps the noise <b>low</b> at night, parks <b>carefully</b> and asks before using things that are not theirs.','Good habits'),
  WR('B. Write one good habit you have as a neighbour.',['I ______________________________.']),
  CH('C. True or false? Circle.',[['Parking in front of a gate is a good habit.',1],['A clean street is good for everyone.',0]],TF));
 mo(74,'Helping Out',
  MA('B. Match the neighbour to the help.',['a sick neighbour','a new family','an old neighbour','a family on holiday'],['send soup','take tea and biscuits','help with shopping','watch the house']));
 mo(75,'Respect and Peace',
  CN(['sleeping-face','baby','shushing-face'],'<b>Respect</b> means caring about how others feel. We keep quiet when people rest, we say <b>sorry</b> when we make a mistake, and we ask <b>politely</b>.','Respect'),
  CH('B. Polite or not polite? Circle.',[['"May I please get my ball?"',0],['"Give it back now!"',1],['"Sorry, I broke your pot."',0],['"Move your car, it is in my way!"',1]],['polite','not polite']),
  WR('C. Your ball broke a neighbour\'s window. What will you say?',['I will say: "______________________________."']));
 mo(76,'A Good Neighbourhood',
  CH('B. True or false? Circle.',[['Neighbours can clean the street together.',0],['Litter makes a street look nice.',1],['Planting trees helps everyone.',0],['A clean street is safer for children.',0]],TF),
  WP('C. Solve.',['8 children picked up 2 bags of litter each. That is {{16}} bags.']));
 mo(77,'Neighbours Help Each Other',
  CN(['candle','flashlight','handshake'],'When something goes wrong, like a power cut, a storm or a flood, good neighbours <b>check</b> on each other, <b>share</b> what they have and <b>call for help</b> if needed.','Helping in hard times'),
  CH('B. Is this a good way to help? Circle yes or no.',[['Lend a torch in a power cut.',0],['Laugh when a neighbour is in trouble.',1],['Call a grown-up when a child is lost.',0],['Check on an old neighbour in a storm.',0]],YN),
  WR('C. How could you help a neighbour in a power cut?',['I could ______________________________.']));
 mo(78,'Neighbours in Our Country',
  CH('B. Circle the right answer.',[['Which country is to the east of Pakistan?',['India','Iran'],0],['Which sea is to the south of Pakistan?',['the Arabian Sea','the Red Sea'],0]]),
  CH('C. True or false? Circle.',[['Pakistan has four neighbour countries.',0],['China is to the south of Pakistan.',1],['Neighbour countries can trade with each other.',0]],TF));
 mo(79,'Neighbour Sums',
  NO('Eid sharing: Ammi made 30 sweets. She sent 6 to each of 4 neighbours.'),
  WP('B. Read the note. Solve.',['Ammi sent {{24}} sweets.','She had {{6}} sweets left.']),
  CH('C. Circle the right answer.',[['3 houses with 4 people each is',['12 people','7 people'],0],['10 kebabs shared by 2 families is',['5 each','8 each'],0]]));
 mo(80,'My Neighbour Plan',
  CN(['houses','red-heart','waving-hand'],'Good neighbours <b>greet</b>, <b>share</b>, <b>help</b>, keep the street <b>clean</b> and keep the <b>peace</b>.','Five neighbour habits'),
  CH('B. Will this make a good neighbour? Circle yes or no.',[['Saying salaam every morning.',0],['Throwing litter over the wall.',1],['Helping an old neighbour with bags.',0],['Shouting when the baby next door is asleep.',1]],YN));
 addPages(S,'Being a good neighbour',[
  pg('Good Neighbour Warm-up ★','Start here if this topic is new. Name the families who live next to you.','Know who neighbours are and name kind actions.',
   CN(['houses','handshake'],'<b>Neighbours</b> live near us. Good neighbours are <b>kind</b> and <b>help</b> each other.','Neighbours'),
   CP('A. Good neighbour or not? Circle.',[['waving-hand','saying salaam',0],['speaker-high-volume','loud music at night',1],['pot-of-food','sharing food',0],['soccer-ball','breaking a window',1],['broom','sweeping the street',0],['package','carrying heavy bags',0]],GB),
   BK(['greet','share','help','kind']),
   F('B. Use the words in the box.',['We {{greet}} neighbours with salaam.','We {{share}} food on Eid.','We {{help}} carry bags.','Good neighbours are {{kind}}.'],1),
   DR('Draw your house and your neighbour\'s house.',70)),
  pg('Good Neighbour Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about respect, helping and neighbour countries.',
   CH('A. True or false? Circle.',[['Being quiet at night is part of being a good neighbour.',0],['Pakistan has four neighbour countries.',0],['Good neighbours only help on Eid.',1],['Saying sorry helps keep the peace.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Iran is to the east of Pakistan."',1],['Hira says: "I knock and ask politely for my ball."',0],['Omar says: "Parking in front of a gate is fine."',1]],YN),
   MA('C. Match the problem to the best help.',['a neighbour is ill','the lights go out','a new family moves in','a neighbour is away'],['send soup and check on them','lend a torch or candles','take a welcome card','water their plants']),
   WR('D. Plan a street clean-up. Write two steps.',['1. ____________________________________','2. ____________________________________'])),
  pg('Topic Test: Being a Good Neighbour (1)','A grown-up reads the instructions and marks the test out of 20.','Check good neighbour habits.',
   SC(20,10,16),
   CP('1. Good neighbour or not? Circle. (6 marks)',[['pot-of-food','sending food on Eid',0],['automobile','parking in front of their gate',1],['old-man','visiting an old neighbour',0],['speaker-high-volume','loud music late at night',1],['potted-plant','watering their plants',0],['wastebasket','dumping rubbish at their door',1]],GB),
   BK(['neighbours','respect','peace','visit']),
   F('2. Use the words in the box. (4 marks)',['People who live near us are {{neighbours}}.','Caring how others feel is {{respect}}.','Good neighbours live in {{peace}}.','We {{visit}} a neighbour who lives alone.'],1)),
  pg('Topic Test: Being a Good Neighbour (2)','Add up your marks from both pages.','Check helping, respect and neighbour countries.',
   MA('3. Match the problem to the help. (3 marks)',['a lost child','heavy shopping','a power cut'],['help find the parents','carry the bags','lend a torch']),
   F('4. Fill in Pakistan\'s neighbours. (4 marks)',['To the north-east is {{China}}.','To the east is {{India}}.','To the west is {{Iran}}.','To the north-west is {{Afghanistan}}.'],1),
   CH('5. Polite or not polite? Circle. (3 marks)',[['"Sorry, I broke your pot."',0],['"Go away!"',1],['"May I please have my ball?"',0]],['polite','not polite']),
   DR('Draw yourself helping a neighbour. (no marks)',50),
   HOW),
  pg('Word Mat: Being a Good Neighbour','Keep this mat on the table. Read the words together.','Know the key words about being a good neighbour.',
   CN(['waving-hand','pot-of-food','package','old-man'],'greet with salaam · share food · help carry bags · visit people who live alone','Kind actions'),
   CN(['shushing-face','broom','automobile'],'keep quiet at night · keep the street clean · park carefully · say sorry','Respect and peace'),
   CN(['world-map','handshake'],'China (north-east) · India (east) · Iran (west) · Afghanistan (north-west) · Arabian Sea (south)','Pakistan\'s neighbours'),
   NO('When neighbours are <b>sick</b>, <b>new</b>, <b>old</b> or <b>away</b>, we help. In a power cut or a storm, we check on each other.'),
   BK(['neighbour','greet','share','help','respect','peace','polite','community']),
   DR('Draw your street with its neighbours.',90))]);
});

/* D93: Grade 2 History topics 1 to 4. Old pages p1 to p12 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const LN=['long ago','today'],PN=['past','present'];

 /* ---- Topic 1: Early people ---- */
 mo(1,'How Early People Lived',
  CN(['rock','fire','deer','hut'],'Long, long ago, before farms and towns, people lived in small groups. They <b>hunted</b> animals and <b>gathered</b> fruit, nuts and roots. They made <b>tools</b> from stone, bone and wood, and lived in <b>caves</b> or in huts made of branches and skins. We call this time the <b>Stone Age</b>.','The Stone Age'),
  FP('B. Fill in.',[['rock','Early tools were made of {{stone}}.'],['fire','{{Fire}} kept them warm and cooked their food.'],['deer','They hunted animals like {{deer}}.'],['hut','Some lived in {{huts}} made of branches.']],2));
 mo(2,'Then and Now',
  CN(['sheaf-of-rice','goat','house'],'Later, people learnt to <b>farm</b>. They planted <b>wheat</b> and <b>barley</b> and kept <b>sheep</b>, <b>goats</b> and <b>cattle</b>. Now they could stay in one place, so they built <b>villages</b>. One of the oldest farming villages in the world is <b>Mehrgarh</b> in <b>Balochistan</b>, Pakistan.','From hunters to farmers'),
  SO('B. Sort. Long ago or today?',LN,['stone axe','tractor','cave','flat with a lift','spear for hunting','supermarket'],[0,1,0,1,0,1]));
 mo(3,'Cave Painting',
  CN(['artist-palette','deer','rock'],'Early people painted <b>animals</b>, <b>hunters</b> and <b>handprints</b> on cave walls. They made paint from coloured <b>earth</b>, <b>charcoal</b> and <b>chalk</b> mixed with water or fat. These paintings are <b>clues</b> that tell us how they lived.','Paintings on rock'),
  CH('B. True or false? Circle.',[['Early people bought paint from a shop.',1],['Cave paintings often show animals.',0]],TF));
 addPages(S,'Early people',[
  pg('Early People Warm-up ★','Start here if this topic is new. Imagine a day with no shops, lights or cars.','Say how early people found food and kept safe.',
   CN(['rock','fire','hut'],'<b>Early people</b> lived long, long ago. They had no shops and no electricity. They <b>hunted</b> for food, made <b>stone tools</b> and sat round a <b>fire</b> to keep warm.','Early people'),
   CP('A. Did early people have it? Circle yes or no.',[['rock','a stone tool',0],['fire','a campfire',0],['mobile-phone','a mobile phone',1],['hut','a hut of branches',0],['television','a television',1],['bone','a bone needle',0]],YN),
   BK(['caves','stone','fire','hunted']),
   F('B. Use the words in the box.',['Some early people lived in {{caves}}.','Their tools were made of {{stone}}.','They cooked food on a {{fire}}.','They {{hunted}} animals for meat.'],1),
   DR('C. Draw an early family by their fire.',40)),
  pg('Early People Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how life changed when people began to farm.',
   CH('A. True or false? Circle.',[['Hunters stayed in one place all year.',1],['Farming let people build villages.',0],['Mehrgarh is in Balochistan.',0],['The first tools were made of metal.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Early people kept warm with heaters."',1],['Hina says: "Cave paintings help us learn about the past."',0],['Omar says: "Hunters followed animals from place to place."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['spear','stone axe','tractor'],2],['',['cave','hut','skyscraper'],2],['',['wheat','barley','pizza'],2]]),
   WR('D. Why was fire so important to early people? Write two reasons.',[L,L])),
  pg('Topic Test: Early People (1)','A grown-up reads the instructions and marks the test out of 20.','Check how early people lived.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Early people hunted and gathered food.',0],['Early people watched television.',1],['They made tools from stone and bone.',0],['Fire helped them cook and keep warm.',0],['They bought food from supermarkets.',1]],TF),
   BK(['farm','villages','Mehrgarh','charcoal','Stone Age']),
   F('2. Use the words in the box. (5 marks)',['The time of stone tools is called the {{Stone Age}}.','Later, people learnt to {{farm}}.','Farmers built {{villages}}.','{{Mehrgarh}} is an old farming village in Balochistan.','Cave painters drew with {{charcoal}}.'],1)),
  pg('Topic Test: Early People (2)','Add up your marks from both pages.','Check then and now, and early farming.',
   MA('3. Match long ago to today. (4 marks)',['cave','stone tool','walking','oil lamp'],['house','knife','car','electric bulb']),
   SO('4. Hunting or farming? (3 marks)',['hunting','farming'],['chasing deer','planting wheat','keeping goats'],[0,1,1]),
   WP('5. Solve. (2 marks)',['A hunter made 4 stone tools each day for 3 days. He made {{12}} tools.','A group had 15 people. 6 went hunting. {{9}} stayed at the cave.']),
   WR('6. Write one way your life is different from an early child\'s life. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Early People','Keep this mat on the table. Read the words together.','Know the key words and facts about early people.',
   CN(['rock','deer','fire'],'<b>Stone Age</b>: the long time when tools were made of stone · <b>hunter</b>: catches animals for food · <b>gatherer</b>: collects fruit, nuts and roots','Hunters and gatherers'),
   CN(['sheaf-of-rice','goat','house'],'<b>farming</b>: growing crops and keeping animals · <b>village</b>: a small group of homes · <b>Mehrgarh</b>: an old farming village in Balochistan','Farmers'),
   CY('First people to farmers',[['deer','hunting and gathering'],['fire','using fire'],['sheaf-of-rice','farming'],['house','living in villages']]),
   BK(['Stone Age','hunt','gather','tool','cave','fire','farm','village','cave painting','charcoal']),
   DR('Draw a stone tool and say what it was for.',70))]);

 /* ---- Topic 2: The Indus Valley ---- */
 mo(4,'Mohenjo-daro',
  CN(['brick','water-wave','house'],'Mohenjo-daro was built about <b>4,500 years ago</b>. Its streets were laid out in a <b>grid</b>, like the squares on a chessboard. Houses had <b>wells</b>, <b>bathrooms</b> and flat roofs. The <b>Great Bath</b> was a big pool made of tightly fitted bricks so that it did not leak.','A planned city'),
  CH('B. True or false? Circle.',[['Mohenjo-daro is about 4,500 years old.',0],['Its streets were straight.',0],['The Great Bath was made of wood.',1],['People still live in Mohenjo-daro today.',1]],TF));
 mo(5,'Indus Valley Facts',
  CN(['ear-of-corn','t-shirt','ox'],'Indus farmers grew <b>wheat</b>, <b>barley</b> and <b>cotton</b>. They were among the first people in the world to make <b>cloth</b> from cotton. They used <b>ox carts</b> and <b>boats</b>, and traded beads and cloth with faraway lands.','Farmers and traders'),
  MA('B. Match.',['Mohenjo-daro','Harappa','the Indus River','cotton'],['a city in Sindh','a city in Punjab','gave water for the farms','made into cloth']),
  WR('C. Why did the Indus people build their cities near a river?',[L]));
 mo(6,'Design a Seal',
  CN(['rock','ox','magnifying-glass-tilted-left'],'Indus <b>seals</b> were small squares of carved <b>stone</b>. Many show an animal, such as a <b>bull</b>, an <b>elephant</b>, a <b>tiger</b> or a one-horned animal, with a few <b>signs</b> above it. Nobody can read the Indus writing yet! Traders may have pressed seals into soft clay to mark their goods.','Indus seals'),
  CH('B. Circle.',[['Seals were made of',['stone','plastic'],0],['Can we read Indus writing today?',['yes','not yet'],1]]));
 addPages(S,'The Indus Valley',[
  pg('Indus Valley Warm-up ★','Start here if this topic is new. Find the Indus River on a map of Pakistan.','Say who the Indus people were and where they lived.',
   CN(['water-wave','brick','house'],'Long ago, people built big <b>cities</b> beside the <b>Indus River</b>, in what is now <b>Pakistan</b>. Two famous cities are <b>Mohenjo-daro</b> and <b>Harappa</b>. Their houses were made of <b>bricks</b>.','The Indus Valley'),
   CP('A. Did the Indus people have it? Circle yes or no.',[['brick','brick houses',0],['teddy-bear','clay toys',0],['automobile','cars',1],['ox','ox carts',0],['laptop','laptops',1],['ear-of-corn','wheat farms',0]],YN),
   BK(['Indus','bricks','Sindh','toys']),
   F('B. Use the words in the box.',['The cities were near the {{Indus}} River.','Houses were made of {{bricks}}.','Mohenjo-daro is in {{Sindh}}.','Children played with clay {{toys}}.'],1),
   DR('C. Draw a brick house from Mohenjo-daro.',40)),
  pg('Indus Valley Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain what made the Indus cities special.',
   CH('A. True or false? Circle.',[['Harappa is in Punjab.',0],['The Indus people grew cotton.',0],['We can read Indus writing easily.',1],['The streets were planned in a grid.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "The Indus cities had covered drains."',0],['Bilal says: "Mohenjo-daro was built last century."',1],['Zara says: "The river gave water to the farms."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Mohenjo-daro','Harappa','Islamabad'],2],['',['wheat','cotton','plastic'],2],['',['seal','clay toy','mobile phone'],2]]),
   WR('D. The Indus cities had covered drains. Why were drains good for the people?',[L,L])),
  pg('Topic Test: The Indus Valley (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about the Indus Valley.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Mohenjo-daro is in Sindh.',0],['The Indus people had aeroplanes.',1],['Their houses were made of bricks.',0],['The Great Bath was a big pool.',0],['The Indus cities were built last year.',1]],TF),
   BK(['Indus','Harappa','cotton','seals','grid']),
   F('2. Use the words in the box. (5 marks)',['The cities were beside the {{Indus}} River.','{{Harappa}} is an Indus city in Punjab.','Farmers grew {{cotton}} to make cloth.','Small stone {{seals}} had animals on them.','The streets were planned in a {{grid}}.'],1)),
  pg('Topic Test: The Indus Valley (2)','Add up your marks from both pages.','Check Indus words and Indus life.',
   MA('3. Match. (4 marks)',['Great Bath','seal','drain','ox cart'],['a big brick pool','a carved stone with an animal','carries dirty water away','pulled by animals']),
   CH('4. Indus times or today? Circle. (3 marks)',[['clay whistle',0],['electric train',1],['ox cart',0]],['Indus times','today']),
   WP('5. Solve. (2 marks)',['A street had 9 houses on each side. There were {{18}} houses.','A trader had 20 beads. He sold 8. He had {{12}} left.']),
   WR('6. Write one thing you would like to see at Mohenjo-daro. (1 mark)',[L]),
   HOW),
  pg('Word Mat: The Indus Valley','Keep this mat on the table. Read the words together.','Know the key words and facts about the Indus Valley.',
   CN(['water-wave','brick','house'],'<b>Mohenjo-daro</b>: Indus city in Sindh · <b>Harappa</b>: Indus city in Punjab · built about <b>4,500 years ago</b>','Indus cities'),
   CN(['ear-of-corn','t-shirt','ox'],'farmers grew <b>wheat</b>, <b>barley</b> and <b>cotton</b> · travelled by <b>ox cart</b> and <b>boat</b> · traded <b>beads</b> and <b>cloth</b>','Indus life'),
   NO('<b>Great Bath</b>: a big brick pool · <b>grid</b>: straight streets that cross · <b>drain</b>: a channel for dirty water · <b>seal</b>: a carved stone square with an animal and signs'),
   BK(['Indus','Mohenjo-daro','Harappa','brick','drain','Great Bath','seal','cotton','trade','ruins']),
   NO('Mohenjo-daro was found in the <b>1920s</b>. Today its <b>ruins</b> are a World Heritage Site near <b>Larkana</b> in Sindh, and visitors can walk along its old streets.'),
   DR('Draw an Indus seal with your own animal.',110))]);

 /* ---- Topic 3: Ancient Egypt ---- */
 mo(7,'Life by the Nile',
  CN(['water-wave','sheaf-of-rice','desert'],'Most of Egypt is <b>desert</b>. Every year the Nile <b>flooded</b> and left rich black <b>mud</b> on its banks. When the water went down, farmers planted <b>wheat</b> and <b>barley</b> in the mud. Without the Nile there would have been no food, so Egypt is called the <b>"gift of the Nile"</b>.','Gift of the Nile'),
  CY('B. The farming year by the Nile. Fill in.',[['water-wave','The river {{floods}}'],['seedling','Farmers {{plant}} seeds in the mud'],['sheaf-of-rice','They {{harvest}} the crops']],true));
 mo(8,'Egypt Words',
  CN(['crown','desert','camel'],'The <b>Great Pyramid</b> at <b>Giza</b> was built about <b>4,500 years ago</b> for a pharaoh called <b>Khufu</b>. For thousands of years it was the tallest building in the world. The <b>Sphinx</b> nearby has the body of a <b>lion</b> and the head of a <b>person</b>.','The pyramids of Giza'),
  CH('B. True or false? Circle.',[['The Great Pyramid is at Giza.',0],['Pyramids were tombs for pharaohs.',0],['The Sphinx has the body of a lion.',0],['The pyramids were built last year.',1]],TF));
 mo(9,'Picture Writing',
  CN(['scroll','eye','bird'],'Hieroglyphs were made of hundreds of little <b>pictures</b>. Some stood for <b>sounds</b> and some for <b>words</b>. <b>Scribes</b> wrote on <b>papyrus</b> with reed pens. For a long time nobody could read them. Then the <b>Rosetta Stone</b>, with the same message in three scripts, helped people read hieroglyphs again in <b>1822</b>.','Reading hieroglyphs'),
  CH('B. Circle.',[['Egyptians wrote on',['papyrus','computers'],0],['A person who wrote for a living was a',['scribe','pharaoh'],0],['The stone that helped us read hieroglyphs is the',['Rosetta Stone','Great Bath'],0]]));
 addPages(S,'Ancient Egypt',[
  pg('Ancient Egypt Warm-up ★','Start here if this topic is new. Find Egypt and the Nile on a world map.','Say where Ancient Egypt was and name its kings.',
   CN(['water-wave','crown','desert'],'<b>Ancient Egypt</b> grew along the <b>Nile</b> River in <b>Africa</b>. Its kings were called <b>pharaohs</b>. They built huge stone <b>pyramids</b>.','Ancient Egypt'),
   CP('A. Is it part of Ancient Egypt? Circle yes or no.',[['crown','a pharaoh',0],['water-wave','the Nile River',0],['camel','camels in the desert',0],['television','a television',1],['scroll','papyrus paper',0],['video-game','a video game',1]],YN),
   BK(['Nile','pharaoh','pyramids','desert']),
   F('B. Use the words in the box.',['Egypt grew along the {{Nile}}.','A king of Egypt was a {{pharaoh}}.','The {{pyramids}} are made of stone.','Most of Egypt is hot, dry {{desert}}.'],1),
   DR('C. Draw a pyramid in the desert.',40)),
  pg('Ancient Egypt Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare Egypt with the Indus Valley and explain the Nile\'s role.',
   CH('A. True or false? Circle.',[['The Nile flooded every year.',0],['Egypt is in Asia.',1],['The Rosetta Stone helped people read hieroglyphs.',0],['Mohenjo-daro and the Great Pyramid are both about 4,500 years old.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ahmed says: "Pharaohs were the kings of Egypt."',0],['Maryam says: "Hieroglyphs are written with English letters."',1]],YN),
   SO('C. Indus Valley or Ancient Egypt?',['Indus Valley','Ancient Egypt'],['pyramids','Mohenjo-daro','pharaoh','the Great Bath','hieroglyphs','stone seals'],[1,0,1,0,1,0]),
   WR('D. The Indus and the Nile were both rivers. How did both rivers help people?',[L])),
  pg('Topic Test: Ancient Egypt (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Ancient Egypt.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Egypt grew along the Nile.',0],['Pharaohs were kings.',0],['The pyramids are made of plastic.',1],['Hieroglyphs were picture writing.',0],['Egypt has no desert.',1]],TF),
   BK(['Giza','papyrus','Sphinx','flooded','scribe']),
   F('2. Use the words in the box. (5 marks)',['The Great Pyramid is at {{Giza}}.','Egyptians wrote on {{papyrus}}.','The {{Sphinx}} has the body of a lion.','Every year the Nile {{flooded}}.','A {{scribe}} wrote for a living.'],1)),
  pg('Topic Test: Ancient Egypt (2)','Add up your marks from both pages.','Check Egypt words and the farming year.',
   MA('3. Match. (4 marks)',['pyramid','pharaoh','papyrus','mummy'],['a huge stone tomb','a king of Egypt','paper made from reeds','a body kept safe for a long time']),
   CY('4. The farming year. Fill in. (3 marks)',[['water-wave','The Nile {{floods}}'],['seedling','Farmers {{plant}}'],['sheaf-of-rice','Farmers {{harvest}}']],true),
   WP('5. Solve. (2 marks)',['A scribe wrote 5 lines each day for 4 days. He wrote {{20}} lines.','There were 30 workers. 12 went home. {{18}} were left.']),
   WR('6. Write one thing you learnt about Ancient Egypt. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Ancient Egypt','Keep this mat on the table. Read the words together.','Know the key words and facts about Ancient Egypt.',
   CN(['water-wave','sheaf-of-rice','desert'],'<b>Nile</b>: a very long river in Africa · it <b>flooded</b> every year and left rich mud · farmers grew <b>wheat</b> and <b>barley</b>','The Nile'),
   CN(['crown','camel','scroll'],'<b>pharaoh</b>: a king · <b>pyramid</b>: a stone tomb · <b>Sphinx</b>: lion body, human head · <b>hieroglyphs</b>: picture writing · <b>papyrus</b>: paper from reeds · <b>scribe</b>: a writer','Egypt words'),
   NO('The <b>Great Pyramid</b> at <b>Giza</b> is about <b>4,500 years</b> old. The <b>Rosetta Stone</b> helped people read hieroglyphs in <b>1822</b>.'),
   BK(['Egypt','Nile','pharaoh','pyramid','Sphinx','mummy','hieroglyphs','papyrus','scribe','tomb']),
   DR('Write your name in your own picture writing.',130))]);

 /* ---- Topic 4: Then and now ---- */
 mo(10,'Past or Present?',
  CN(['hourglass-done','spiral-calendar','house'],'The <b>past</b> is everything that has already happened. The <b>present</b> is now. <b>History</b> is the story of the past. Many things change over time: how we <b>travel</b>, how we <b>talk</b> to each other and how we <b>light</b> our homes.','Past and present'),
  CP('B. Past or present? Circle.',[['candle','reading by candlelight',0],['laptop','doing homework on a laptop',1],['horse','riding a tonga to the market',0],['mobile-phone','sending a voice note',1]],PN));
 mo(11,'Timeline',
  CN(['spiral-calendar','right-arrow','hourglass-done'],'A <b>timeline</b> shows events in the <b>order</b> they happened, from the oldest to the newest. A <b>decade</b> is <b>10 years</b>. A <b>century</b> is <b>100 years</b>.','Timelines'),
  F('B. Put these events in order. 1 is the oldest.',['Pakistan became a country (1947) {{2}}','Mohenjo-daro was built (about 4,500 years ago) {{1}}','you were born {{4}}','the first mobile phones (about 50 years ago) {{3}}'],1),
  WP('C. Solve.',['Hamza was born in 2018. In 2026 he is {{8}} years old.','Pakistan became a country in 1947. In 2047 it will be {{100}} years old.','3 decades is {{30}} years.']));
 mo(12,'Ask an Elder',
  CN(['old-woman','framed-picture','scroll','amphora'],'We learn about the past from <b>sources</b>. Sources are clues such as <b>old photos</b>, <b>objects</b>, <b>letters</b>, <b>buildings</b> and the <b>stories</b> elders tell us. A story told by someone who was there is called <b>oral history</b>.','Clues from the past'),
  CP('B. Is it a clue about the past? Circle yes or no.',[['framed-picture','Dada\'s old photo',0],['scroll','an old letter',0],['old-woman','Nani\'s story about her school',0],['unicorn','a made-up cartoon',1]],YN),
  DR('C. Draw something your elder used when they were young.',110));
 addPages(S,'Then and now',[
  pg('Then and Now Warm-up ★','Start here if this topic is new. Look at an old family photo together.','Say what past and present mean.',
   CN(['hourglass-done','old-man','child'],'The <b>past</b> is long ago. The <b>present</b> is now. Our grandparents can tell us what life was like in the past.','Past and present'),
   CP('A. Past or present? Circle.',[['candle','oil lamps and candles',0],['light-bulb','electric lights',1],['horse','a horse cart',0],['automobile','a car',1],['envelope','a letter by post',0],['laptop','a video call',1]],PN),
   BK(['past','present','elders','photos']),
   F('B. Use the words in the box.',['Long ago is the {{past}}.','Now is the {{present}}.','Old {{photos}} show us the past.','Our {{elders}} can tell us stories.'],1),
   DR('C. Draw yourself now and as a baby.',40)),
  pg('Then and Now Challenge ★★★','Read each question on your own first. A grown-up can help.','Use timelines and sources to reason about the past.',
   CH('A. True or false? Circle.',[['A decade is 10 years.',0],['A century is 50 years.',1],['On a timeline the oldest event comes first.',0],['An old photo is a source.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Areeba says: "Long ago means only the time of the dinosaurs."',1],['Usman says: "My grandmother\'s story is a source about the past."',0],['Fatima says: "1947 comes after 2000 on a timeline."',1]],YN),
   WP('C. Solve.',['Nana was born in 1960. In 1970 he was {{10}} years old.','A tree is 2 decades old. It is {{20}} years old.']),
   WR('D. What will be different when you are a grandparent?',[L])),
  pg('Topic Test: Then and Now (1)','A grown-up reads the instructions and marks the test out of 20.','Check past, present and timelines.',
   SC(20,10,16),
   CP('1. Past or present? Circle. (5 marks)',[['candle','candles for light',0],['mobile-phone','mobile phones',1],['horse','horse carts on every road',0],['laptop','laptops',1],['envelope','letters sent by pigeon',0]],PN),
   BK(['timeline','decade','century','history','source']),
   F('2. Use the words in the box. (5 marks)',['A {{decade}} is 10 years.','A {{century}} is 100 years.','A {{timeline}} shows events in order.','{{History}} is the story of the past.','An old photo is a {{source}}.'],1)),
  pg('Topic Test: Then and Now (2)','Add up your marks from both pages.','Check timelines and sources.',
   MA('3. Match then to now. (4 marks)',['oil lamp','letter by post','tonga','well'],['electric bulb','text message','car','tap']),
   F('4. Put the life events in order, 1 to 3. (3 marks)',['going to school {{2}}','being born {{1}}','starting a job {{3}}'],3),
   WP('5. Solve. (2 marks)',['Zain was born in 2019. In 2026 he is {{7}} years old.','2 centuries is {{200}} years.']),
   WR('6. Write one question you would ask an elder about the past. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Then and Now','Keep this mat on the table. Read the words together.','Know the key words about time and history.',
   CN(['hourglass-done','spiral-calendar'],'<b>past</b>: what has already happened · <b>present</b>: now · <b>future</b>: what has not happened yet · <b>history</b>: the story of the past','Time words'),
   CN(['spiral-calendar','right-arrow'],'<b>timeline</b>: events in order, oldest first · <b>decade</b>: 10 years · <b>century</b>: 100 years','Timelines'),
   CN(['framed-picture','scroll','old-woman','amphora'],'old <b>photos</b> · <b>letters</b> · <b>objects</b> · <b>buildings</b> · <b>oral history</b> (stories from elders)','Sources'),
   BK(['past','present','future','history','timeline','decade','century','source','elder','change']),
   NO('Ways to learn about the past: <b>look</b> at old things, <b>ask</b> elders, <b>visit</b> a museum such as the Lahore Museum, and <b>read</b> history books.'),
   DR('Draw a timeline of your life with three pictures.',90))]);
});

/* D94: Grade 2 History topics 5 to 8. Old pages p13 to p24 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const GT=['Ancient Greece','today'];

 /* ---- Topic 5: Quaid-e-Azam ---- */
 mo(13,'Life of the Quaid',
  CN(['house','books','balance-scale'],'Muhammad Ali Jinnah was born on <b>25 December 1876</b> in <b>Karachi</b>. The house where he was born, <b>Wazir Mansion</b>, is a museum today. At 16 he sailed to <b>England</b> to study <b>law</b> in <b>London</b>. He became a lawyer when he was only <b>19</b>. He loved reading and always dressed neatly.','Early life'),
  CH('B. True or false? Circle.',[['The Quaid was born in Lahore.',1],['He studied law in London.',0],['His birthday is on 25 December.',0],['Wazir Mansion is a museum today.',0]],TF),
  WR('C. Write one thing you would ask the Quaid if you could meet him.',[L]));
 mo(14,'Unity, Faith, Discipline',
  CN(['handshake','red-heart','check-mark-button'],'The Quaid gave Pakistan a <b>motto</b>: <b>Unity, Faith, Discipline</b>. In Urdu we say <b>Ittehad, Yaqeen-e-Muhkam, Nazm-o-Zabt</b>. <b>Unity</b> means we stand together. <b>Faith</b> means we believe in ourselves and our goal. <b>Discipline</b> means we follow rules and work hard.','Our motto'),
  SO('B. Which part of the motto is it? Sort.',['Unity','Faith','Discipline'],['the class cleans the room together','doing homework on time','"I believe I can learn to swim."','standing in a straight line','helping a new friend join the game','trying again after a mistake'],[0,2,1,2,0,1]),
  WR('C. How can you show discipline at school? Write one way.',[L]));
 mo(15,'Order the Events',
  CN(['spiral-calendar','triangular-flag','scroll'],'The Quaid joined the <b>All-India Muslim League</b> in <b>1913</b> and became its leader. On <b>23 March 1940</b>, in <b>Lahore</b>, the Muslim League asked for a separate homeland. On <b>14 August 1947</b>, <b>Pakistan</b> was born and the Quaid became its first <b>Governor-General</b>. He passed away on <b>11 September 1948</b>.','The road to Pakistan'),
  MA('B. Match the date to the event.',['25 December 1876','23 March 1940','14 August 1947','11 September 1948'],['the Quaid was born','the Lahore Resolution','Pakistan was born','the Quaid passed away']),
  WP('C. Solve.',['The Lahore Resolution was in 1940. Pakistan was made in 1947. That is {{7}} years later.']));
 addPages(S,'Quaid-e-Azam',[
  pg('Quaid-e-Azam Warm-up ★','Start here if this topic is new. Look at a picture of the Quaid on a banknote.','Say who the Quaid was and what he did for Pakistan.',
   CN(['triangular-flag','books','house'],'<b>Quaid-e-Azam</b> means <b>"Great Leader"</b>. His name was <b>Muhammad Ali Jinnah</b>. He led the Muslims of the subcontinent and Pakistan was made in <b>1947</b>. We call him the <b>founder of Pakistan</b>.','Our Great Leader'),
   CP('A. Is it true about the Quaid? Circle yes or no.',[['house','He was born in Karachi.',0],['books','He loved reading.',0],['balance-scale','He was a lawyer.',0],['airplane','He was a pilot.',1],['triangular-flag','He led the way to Pakistan.',0],['cricket-game','He was a cricket captain.',1]],YN),
   BK(['Karachi','lawyer','Pakistan','25 December']),
   F('B. Use the words in the box.',['The Quaid was born in {{Karachi}}.','His birthday is on {{25 December}}.','He worked as a {{lawyer}}.','He is the founder of {{Pakistan}}.'],1)),
  pg('Quaid-e-Azam Challenge ★★★','Read each question on your own first. A grown-up can help.','Order the Quaid\'s life and explain his motto.',
   CH('A. True or false? Circle.',[['The Quaid became a lawyer at a young age.',0],['Pakistan was made in 1940.',1],['The Lahore Resolution was passed in Lahore.',0],['The Quaid was Pakistan\'s first Governor-General.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Hira says: "Quaid-e-Azam means Great Leader."',0],['Danish says: "The Mazar-e-Quaid is in Islamabad."',1],['Saad says: "Discipline means doing whatever you like."',1]],YN),
   F('C. Number the events 1 to 4.',['He joined the Muslim League. {{2}}','He sailed to England to study. {{1}}','Pakistan was born. {{4}}','The Lahore Resolution was passed. {{3}}'],1),
   WR('D. Which word of the motto does your class need most? Why?',[L,L])),
  pg('Topic Test: Quaid-e-Azam (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about the Quaid\'s life.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The Quaid was born in Karachi.',0],['He studied law in England.',0],['He was a famous singer.',1],['Pakistan was made on 14 August 1947.',0],['The Mazar-e-Quaid is in Lahore.',1]],TF),
   BK(['1876','Governor-General','Muslim League','motto','Wazir Mansion']),
   F('2. Use the words in the box. (5 marks)',['The Quaid was born in {{1876}}.','He was born in {{Wazir Mansion}}.','He became the leader of the {{Muslim League}}.','He was Pakistan\'s first {{Governor-General}}.','Unity, Faith, Discipline is our {{motto}}.'],1)),
  pg('Topic Test: Quaid-e-Azam (2)','Add up your marks from both pages.','Check dates and the motto.',
   MA('3. Match the year to the event. (4 marks)',['1876','1940','1947','1948'],['the Quaid was born','Lahore Resolution','Pakistan was born','the Quaid passed away']),
   SO('4. Unity, Faith or Discipline? (3 marks)',['Unity','Faith','Discipline'],['working as a team','coming to school on time','believing you can do it'],[0,2,1]),
   WP('5. Solve. (2 marks)',['He went to London at 16. He was a lawyer at 19. That is {{3}} years.','25 December is {{11}} days after 14 December.']),
   WR('6. Write one way you can be like the Quaid. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Quaid-e-Azam','Keep this mat on the table. Read the words together.','Know the key words and dates about the Quaid.',
   CN(['house','books','balance-scale'],'born <b>25 December 1876</b> in <b>Karachi</b> (Wazir Mansion) · studied law in <b>London</b> · became a <b>lawyer</b> at 19','Early life'),
   CN(['triangular-flag','scroll','spiral-calendar'],'<b>1913</b> joined the Muslim League · <b>23 March 1940</b> Lahore Resolution · <b>14 August 1947</b> Pakistan born · <b>11 September 1948</b> passed away','The road to Pakistan'),
   NO('Our motto: <b>Unity</b> (stand together) · <b>Faith</b> (believe in our goal) · <b>Discipline</b> (follow rules, work hard). The Quaid rests at the <b>Mazar-e-Quaid</b> in Karachi.'),
   BK(['Quaid-e-Azam','founder','lawyer','Muslim League','resolution','Governor-General','motto','unity','faith','discipline']),
   DR('Draw the Mazar-e-Quaid or your favourite thing about Pakistan.',90))]);

 /* ---- Topic 6: Ancient Greece ---- */
 mo(16,'Greek Facts',
  CN(['classical-building','scroll','shield'],'About <b>2,500 years ago</b>, Greece was made up of many <b>city-states</b>. <b>Athens</b> and <b>Sparta</b> were the most famous. Athens loved <b>learning</b>, <b>art</b> and <b>plays</b>. Sparta trained strong <b>soldiers</b>.','Cities of Greece'),
  CH('B. True or false? Circle.',[['Athens and Sparta were Greek cities.',0],['Greek temples had tall columns.',0],['Sparta was famous for its soldiers.',0],['The Greeks watched plays on television.',1]],TF));
 mo(17,'Then and Now',
  CN(['ballot-box-with-ballot','input-latin-letters','person-running'],'Many things we use today began in Ancient Greece. <b>Democracy</b> is a Greek word that means <b>"rule by the people"</b>. In Athens, citizens <b>voted</b> to decide things. The word <b>alphabet</b> comes from the first two Greek letters, <b>alpha</b> and <b>beta</b>. The <b>marathon</b> race is named after a Greek place called <b>Marathon</b>.','Gifts from Greece'),
  SO('B. Ancient Greece or today? Sort.',GT,['chariot races','cricket on TV','olive-leaf crowns','plays in stone theatres','films in cinemas','video calls'],[0,1,0,0,1,1]),
  WR('C. Write one Greek idea we still use today.',[L]));
 mo(18,'My Olympic Event',
  CN(['sports-medal','person-running','trophy'],'The first <b>Olympic Games</b> were held at <b>Olympia</b> in Greece about <b>2,800 years ago</b>. The Games came every <b>4 years</b>. Athletes ran races, <b>wrestled</b>, threw the <b>discus</b> and the <b>javelin</b>, and raced <b>chariots</b>. Winners got a crown of <b>olive leaves</b>. The modern Olympics began in <b>Athens</b> in <b>1896</b>.','The first Olympics'),
  WP('B. Solve.',['The Olympics come every 4 years. In 12 years there are {{3}} Games.','A runner ran 5 laps each day for 4 days. She ran {{20}} laps.','The modern Olympics began in 1896. In 1996 they were {{100}} years old.']));
 addPages(S,'Ancient Greece',[
  pg('Ancient Greece Warm-up ★','Start here if this topic is new. Find Greece on a map of Europe.','Say what the Ancient Greeks built and enjoyed.',
   CN(['classical-building','sports-medal','globe-showing-europe-africa'],'<b>Ancient Greece</b> was in <b>Europe</b>, long, long ago. The Greeks built <b>temples</b> with tall <b>columns</b>, watched <b>plays</b> and started the <b>Olympic Games</b>.','Ancient Greece'),
   CP('A. Did the Ancient Greeks have it? Circle yes or no.',[['classical-building','temples',0],['person-running','running races',0],['mobile-phone','mobile phones',1],['sailboat','sailing ships',0],['airplane','aeroplanes',1],['scroll','scrolls to write on',0]],YN),
   BK(['Greece','columns','Olympic','plays']),
   F('B. Use the words in the box.',['{{Greece}} is a country in Europe.','Greek temples had tall {{columns}}.','The Greeks started the {{Olympic}} Games.','People watched {{plays}} in open theatres.'],1),
   DR('C. Draw a Greek temple with columns.',40)),
  pg('Ancient Greece Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain ideas from Ancient Greece that we still use.',
   CH('A. True or false? Circle.',[['The Olympic Games came every 4 years.',0],['Democracy means "rule by one king".',1],['Olympic winners in old Greece got gold medals.',1],['The modern Olympics began in Athens.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ayaan says: "The word alphabet comes from alpha and beta."',0],['Noor says: "In Athens, even small children voted."',1],['Taha says: "Sparta trained strong soldiers."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Athens','Sparta','Karachi'],2],['',['discus','javelin','video game'],2],['',['temple','theatre','shopping mall'],2]]),
   WR('D. Your class votes for a class monitor. Why is voting a fair way to choose?',[L,L])),
  pg('Topic Test: Ancient Greece (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Ancient Greece.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Athens was a Greek city.',0],['The Greeks built temples with columns.',0],['The first Olympics were held in Pakistan.',1],['Greek plays were shown on TV.',1],['Democracy is a Greek word.',0]],TF),
   BK(['Olympia','olive','Sparta','alphabet','marathon']),
   F('2. Use the words in the box. (5 marks)',['The first Olympic Games were at {{Olympia}}.','Winners got a crown of {{olive}} leaves.','{{Sparta}} trained strong soldiers.','The word {{alphabet}} comes from alpha and beta.','The {{marathon}} race is named after a Greek place.'],1)),
  pg('Topic Test: Ancient Greece (2)','Add up your marks from both pages.','Check Greek words and then and now.',
   MA('3. Match. (4 marks)',['democracy','theatre','column','discus'],['rule by the people','a place to watch plays','a tall stone post that holds up a roof','a heavy disc thrown in a sport']),
   SO('4. Ancient Greece or today? (3 marks)',GT,['chariot race','car race','olive crown'],[0,1,0]),
   WP('5. Solve. (2 marks)',['The Games came every 4 years. In 20 years there were {{5}} Games.','A theatre had 10 rows with 8 people in each row. It held {{80}} people.']),
   WR('6. Write one thing you learnt about Ancient Greece. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Ancient Greece','Keep this mat on the table. Read the words together.','Know the key words and facts about Ancient Greece.',
   CN(['classical-building','shield','scroll'],'<b>city-state</b>: a city with its own rulers · <b>Athens</b>: learning, art and plays · <b>Sparta</b>: strong soldiers · <b>temple</b> with <b>columns</b>','Greek cities'),
   CN(['sports-medal','person-running','trophy'],'first Games at <b>Olympia</b>, about 2,800 years ago · every <b>4 years</b> · running, wrestling, <b>discus</b>, <b>javelin</b>, chariots · an <b>olive</b> crown for winners','The Olympics'),
   NO('<b>democracy</b>: rule by the people · <b>alphabet</b>: from alpha and beta · <b>marathon</b>: a long race. About 2,300 years ago, <b>Alexander the Great</b>, a king from Macedonia next to Greece, led his army as far as the <b>Jhelum River</b> in Punjab.'),
   BK(['Greece','Athens','Sparta','temple','column','Olympics','democracy','vote','theatre','alphabet']),
   DR('Draw yourself winning an olive crown.',90))]);

 /* ---- Topic 7: The Mughals ---- */
 mo(19,'Mughal Buildings',
  CN(['mosque','castle','fountain'],'The Mughals ruled much of South Asia for over <b>300 years</b>. In <b>Lahore</b> they left us the <b>Lahore Fort</b>, the <b>Badshahi Mosque</b>, the <b>Shalimar Gardens</b> and the <b>Wazir Khan Mosque</b>, famous for its bright <b>tile work</b>. They built with red <b>sandstone</b>, white <b>marble</b> and bricks.','Mughal buildings in Pakistan'),
  CH('B. Circle.',[['The Badshahi Mosque was built by',['Aurangzeb','Babur'],0],['The Shalimar Gardens were built by',['Shah Jahan','Akbar'],0],['Lahore Fort is in',['Lahore','Karachi'],0],['The Wazir Khan Mosque is famous for its',['tiles','glass walls'],0]]),
  WR('C. Which Mughal building would you like to visit? Why?',[L]));
 mo(20,'Mughal Facts',
  CN(['crown','spiral-calendar','right-arrow'],'<b>Babur</b> started the Mughal Empire in <b>1526</b>. After him came his son <b>Humayun</b>, then <b>Akbar</b>, <b>Jahangir</b>, <b>Shah Jahan</b> and <b>Aurangzeb</b>. These six are called the <b>Great Mughals</b>. The court spoke <b>Persian</b>, and <b>Urdu</b> grew from the languages people spoke in those times.','The Great Mughals'),
  F('B. Put the emperors in order, 1 to 6.',['Shah Jahan {{5}}','Babur {{1}}','Akbar {{3}}','Aurangzeb {{6}}','Humayun {{2}}','Jahangir {{4}}'],2),
  MA('C. Match.',['Babur','Jahangir','Shah Jahan'],['the first Mughal emperor','built Hiran Minar for his pet antelope','built the Taj Mahal']));
 mo(21,'Design a Garden',
  CN(['fountain','deciduous-tree','water-wave'],'Mughal gardens were often split into <b>four parts</b> by <b>water channels</b>. This is called a <b>char bagh</b> (four gardens). They had <b>fountains</b>, <b>fruit trees</b> and <b>flowers</b>. The <b>Shalimar Gardens</b> in Lahore, built by Shah Jahan, have more than <b>400 fountains</b>.','Mughal gardens'),
  CH('B. True or false? Circle.',[['Mughal gardens had fountains.',0],['Char bagh means four gardens.',0],['The Shalimar Gardens are in Peshawar.',1]],TF),
  WP('C. Solve.',['A garden had 4 parts with 5 trees in each part. It had {{20}} trees.']));
 addPages(S,'The Mughals',[
  pg('Mughals Warm-up ★','Start here if this topic is new. Look at photos of Lahore Fort together.','Say who the Mughals were and name one thing they built.',
   CN(['crown','mosque','fountain'],'The <b>Mughals</b> were <b>emperors</b> who ruled long ago. They built big <b>forts</b>, <b>mosques</b> and <b>gardens</b>. Many are in <b>Lahore</b>, and we can visit them today.','The Mughals'),
   CP('A. Did the Mughals build it? Circle yes or no.',[['castle','Lahore Fort',0],['mosque','Badshahi Mosque',0],['fountain','Shalimar Gardens',0],['mosque','Faisal Mosque',1],['motorway','the Motorway',1],['mosque','Wazir Khan Mosque',0]],YN),
   BK(['emperor','Lahore','gardens','Babur']),
   F('B. Use the words in the box.',['A Mughal king was called an {{emperor}}.','The first Mughal emperor was {{Babur}}.','Lahore Fort is in {{Lahore}}.','The Mughals loved {{gardens}} with fountains.'],1),
   DR('C. Draw a fountain in a Mughal garden.',40)),
  pg('Mughals Challenge ★★★','Read each question on your own first. A grown-up can help.','Order the emperors and link them to their buildings.',
   CH('A. True or false? Circle.',[['Babur was the last Mughal emperor.',1],['The Faisal Mosque was built by the Mughals.',1],['Hiran Minar is near Sheikhupura.',0],['The Mughal court spoke Persian.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Rida says: "Shah Jahan built the Taj Mahal and the Shalimar Gardens."',0],['Hamid says: "Akbar came before Babur."',1],['Asad says: "Lahore Fort is a Mughal building."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Babur','Akbar','Quaid-e-Azam'],2],['',['Lahore Fort','Badshahi Mosque','Minar-e-Pakistan'],2]]),
   WR('D. Lahore is hot in summer. Why do you think Mughal gardens had water and shady trees?',[L,L])),
  pg('Topic Test: The Mughals (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about the Mughals.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The Mughals were emperors.',0],['Babur started the Mughal Empire.',0],['The Badshahi Mosque is in Lahore.',0],['The Mughals built the Faisal Mosque.',1],['Mughal gardens had no water.',1]],TF),
   BK(['1526','Aurangzeb','Shah Jahan','Persian','fountains']),
   F('2. Use the words in the box. (5 marks)',['Babur started the empire in {{1526}}.','{{Aurangzeb}} built the Badshahi Mosque.','{{Shah Jahan}} built the Shalimar Gardens.','The Mughal court spoke {{Persian}}.','Mughal gardens had many {{fountains}}.'],1)),
  pg('Topic Test: The Mughals (2)','Add up your marks from both pages.','Check Mughal buildings and the order of emperors.',
   MA('3. Match. (4 marks)',['Lahore Fort','Hiran Minar','Taj Mahal','Wazir Khan Mosque'],['a big fort in Lahore','a tower for a pet antelope','a white marble tomb in Agra','a mosque with bright tiles']),
   F('4. Put the emperors in order, 1 to 3. (3 marks)',['Aurangzeb {{3}}','Babur {{1}}','Akbar {{2}}'],3),
   WP('5. Solve. (2 marks)',['The empire began in 1526. 100 years later it was the year {{1626}}.','A wall had 6 rows of 5 tiles. It had {{30}} tiles.']),
   WR('6. Write one thing the Mughals left for us in Pakistan. (1 mark)',[L]),
   HOW),
  pg('Word Mat: The Mughals','Keep this mat on the table. Read the words together.','Know the key words and facts about the Mughals.',
   CN(['crown','spiral-calendar'],'<b>Babur</b> (began 1526) · <b>Humayun</b> · <b>Akbar</b> · <b>Jahangir</b> · <b>Shah Jahan</b> · <b>Aurangzeb</b>','The six Great Mughals'),
   CN(['castle','mosque','fountain'],'<b>Lahore Fort</b> · <b>Badshahi Mosque</b> (Aurangzeb) · <b>Shalimar Gardens</b> (Shah Jahan) · <b>Wazir Khan Mosque</b> · <b>Hiran Minar</b>, Sheikhupura (Jahangir) · <b>Shah Jahan Mosque</b>, Thatta','Mughal places in Pakistan'),
   NO('<b>emperor</b>: a ruler of many lands · <b>char bagh</b>: a garden in four parts · <b>marble</b>: smooth white stone · <b>Persian</b>: the language of the Mughal court. The <b>Taj Mahal</b> in Agra was built by Shah Jahan.'),
   BK(['Mughal','emperor','empire','fort','mosque','garden','fountain','tiles','marble','Persian']),
   DR('Draw a tile pattern like the Wazir Khan Mosque.',90))]);

 /* ---- Topic 8: Inventions ---- */
 mo(22,'Old and New',
  CN(['wheel','roll-of-paper','light-bulb','mobile-phone'],'An <b>invention</b> is something new that a person makes to solve a problem. The person is an <b>inventor</b>. The <b>wheel</b> was invented about <b>5,500 years ago</b>. <b>Paper</b> was first made in <b>China</b> about <b>2,000 years ago</b>. The <b>light bulb</b> came about <b>150 years ago</b>, and the <b>mobile phone</b> about <b>50 years ago</b>.','Inventions through time'),
  F('B. Order these from oldest to newest, 1 to 4.',['the aeroplane {{3}}','paper {{1}}','the computer {{4}}','the printing press {{2}}'],2),
  CP('C. Very old or new? Circle.',[['wheel','the wheel',0],['laptop','a laptop',1],['candle','a candle',0],['mobile-phone','a mobile phone',1]],['very old','new']));
 mo(23,'What Did It Change?',
  CN(['telephone','airplane','printer'],'Inventions change how we live. The <b>telephone</b> (<b>Alexander Graham Bell</b>, 1876) let people talk far away. The <b>aeroplane</b> (the <b>Wright brothers</b>, 1903) let people fly. The <b>printing press</b> made books quick to copy, so many more people could read.','Inventors and inventions'),
  BK(['faster','pictures','songs','radio']),
  FP('B. Use the words in the box.',[['bicycle','A bicycle gets us to school {{faster}} than walking.'],['camera','A camera keeps {{pictures}} of special days.'],['radio','A radio brings us news and {{songs}}.'],['television','Before TV, families listened to the {{radio}}.']],2));
 mo(24,'Invent Something',
  CN(['gear','light-bulb','thinking-face'],'Inventors find a <b>problem</b>, think of an <b>idea</b>, make a <b>model</b>, <b>test</b> it and make it <b>better</b>. About <b>800 years ago</b>, the engineer <b>Al-Jazari</b> made clever water clocks.','Think like an inventor'),
  CY('B. How inventors work. Fill in.',[['thinking-face','find a {{problem}}'],['light-bulb','think of an {{idea}}'],['hammer','make a {{model}}'],['check-mark-button','{{test}} it']]));
 addPages(S,'Inventions',[
  pg('Inventions Warm-up ★','Start here if this topic is new. Find three inventions in your kitchen.','Say what an invention is and name some.',
   CN(['wheel','light-bulb','telephone'],'An <b>invention</b> is a new thing someone makes to help people. The <b>wheel</b>, the <b>light bulb</b> and the <b>telephone</b> are all inventions. The person who makes it is an <b>inventor</b>.','Inventions'),
   CP('A. Was it made by people? Circle yes or no.',[['wheel','a wheel',0],['bicycle','a bicycle',0],['sun','the sun',1],['light-bulb','a light bulb',0],['deciduous-tree','a tree',1],['telephone','a telephone',0]],YN),
   BK(['wheel','light bulb','inventor','telephone']),
   F('B. Use the words in the box.',['A {{light bulb}} helps us see at night.','A {{telephone}} lets us talk far away.','The {{wheel}} helps carts move.','An {{inventor}} makes new things.'],1),
   DR('C. Draw one invention in your home.',40)),
  pg('Inventions Challenge ★★★','Read each question on your own first. A grown-up can help.','Order inventions in time and think like an inventor.',
   CH('A. True or false? Circle.',[['Paper was first made in China.',0],['The wheel is newer than the mobile phone.',1],['Alexander Graham Bell invented the telephone.',0],['The Wright brothers flew the first aeroplane in 1903.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Inventors never make mistakes."',1],['Sana says: "Every invention solves a problem."',0]],YN),
   CH('C. Odd one out. Circle the one that is not an invention.',[['',['wheel','light bulb','rainbow'],2],['',['telephone','radio','mango'],2]]),
   WP('D. Solve.',['The telephone was invented in 1876. In 2026 it is {{150}} years old.','The first aeroplane flew in 1903. That was {{27}} years after 1876.']),
   WR('E. Name a problem at home. What could you invent to solve it?',[L,L])),
  pg('Topic Test: Inventions (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about inventions.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The wheel is a very old invention.',0],['The mobile phone is older than the wheel.',1],['An inventor makes new things.',0],['Paper was first made in China.',0],['The light bulb was invented last year.',1]],TF),
   BK(['inventor','Bell','Wright','printing press','Al-Jazari']),
   F('2. Use the words in the box. (5 marks)',['A person who makes a new thing is an {{inventor}}.','Alexander Graham {{Bell}} invented the telephone.','The {{Wright}} brothers flew the first aeroplane.','The {{printing press}} made books quick to copy.','{{Al-Jazari}} made clever water clocks.'],1)),
  pg('Topic Test: Inventions (2)','Add up your marks from both pages.','Check what inventions do and when they came.',
   MA('3. Match. (4 marks)',['wheel','light bulb','telephone','aeroplane'],['moves heavy things','lights up the night','lets us talk far away','lets us fly']),
   F('4. Order from oldest to newest, 1 to 3. (3 marks)',['the light bulb {{2}}','the laptop {{3}}','paper {{1}}'],3),
   WP('5. Solve. (2 marks)',['The mobile phone is about 50 years old. In 10 more years it will be about {{60}}.','A car has 4 wheels. 5 cars have {{20}} wheels.']),
   WR('6. Which invention could you not live without? (1 mark)',[L]),
   HOW),
  pg('Word Mat: Inventions','Keep this mat on the table. Read the words together.','Know the key words and dates about inventions.',
   CN(['wheel','roll-of-paper','printer'],'<b>wheel</b>: about 5,500 years ago · <b>paper</b>: China, about 2,000 years ago · <b>printing press</b>: about 600 years ago','Very old inventions'),
   CN(['telephone','light-bulb','airplane','mobile-phone'],'<b>telephone</b>: Bell, 1876 · <b>light bulb</b>: about 150 years ago · <b>aeroplane</b>: Wright brothers, 1903 · <b>mobile phone</b>: about 50 years ago','Newer inventions'),
   CY('How inventors work',[['thinking-face','problem'],['light-bulb','idea'],['hammer','model'],['check-mark-button','test']]),
   BK(['invention','inventor','problem','idea','model','test','wheel','telephone','engineer','Al-Jazari']),
   DR('Draw and label your own invention.',80))]);
});

/* D95: Grade 2 History topics 9 to 12. Old pages p25 to p50 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const LT=['long ago','today'];

 /* ---- Topic 9: Pakistani heroes ---- */
 mo(25,'Who Is It?',
  CN(['ambulance','sports-medal','laptop','snow-capped-mountain'],'A <b>hero</b> is a person who does something brave, kind or great that helps others or makes us proud. <b>Abdul Sattar Edhi</b> built one of the biggest volunteer <b>ambulance</b> services in the world. <b>Arfa Karim</b> from Faisalabad passed a hard computer exam at just <b>9 years old</b>. <b>Samina Baig</b> from Hunza was the first Pakistani woman to climb <b>Mount Everest</b>, in <b>2013</b>.','Our heroes'),
  CH('B. Circle the right hero.',[['climbed Mount Everest',['Samina Baig','Jahangir Khan'],0],['started a big ambulance service',['Abdul Sattar Edhi','Arfa Karim'],0],['was called Madar-e-Millat',['Fatima Jinnah','Samina Baig'],0]]));
 mo(26,'Heroes Help',
  CN(['health-worker','firefighter','woman-teacher','police-officer'],'Not every hero is famous. <b>Everyday heroes</b> help us all the time. <b>Doctors</b> and <b>nurses</b> care for the sick. <b>Firefighters</b> and <b>Rescue 1122</b> help in emergencies. <b>Teachers</b> help us learn. Heroes are <b>kind</b>, <b>brave</b>, <b>honest</b> and they <b>work hard</b>.','Everyday heroes'),
  CP('B. Is this person being a hero? Circle yes or no.',[['firefighter','puts out a fire',0],['health-worker','cares for a sick child',0],['wastebasket','throws litter on the road',1],['handshake','helps a lost child find his mother',0],['pouting-face','laughs at a boy who fell',1],['woman-teacher','teaches children to read',0]],YN));
 mo(27,'My Hero',
  CN(['star','red-heart','thumbs-up'],'Your hero can be a famous person or someone you know, like a grandparent, a teacher or a neighbour. Think about what they <b>do</b>, what they are <b>like</b> and how they <b>help</b> others.','Choosing a hero'),
  BK(['kind','brave','honest','helpful','hard-working','patient']),
  WR('B. Use words from the box to describe your hero.',['My hero is ______________ and ______________.','One thing my hero does is ______________________.','I want to be like my hero because ______________.']),
  DR('C. Draw your hero.',150));
 addPages(S,'Pakistani heroes',[
  pg('Pakistani Heroes Warm-up ★','Start here if this topic is new. Talk about someone who helped you.','Say what a hero is and name one Pakistani hero.',
   CN(['star','ambulance','sports-medal'],'A <b>hero</b> helps others or does something great. <b>Edhi</b> helped the poor and the sick. <b>Arshad Nadeem</b> won a gold medal for Pakistan. Our <b>teachers</b> and <b>doctors</b> are heroes too.','What is a hero?'),
   CP('A. Is it a hero thing to do? Circle yes or no.',[['ambulance','drive a sick person to hospital',0],['handshake','help a friend',0],['pouting-face','be rude to others',1],['sports-medal','win a medal for Pakistan',0],['broom','clean up the park',0],['wastebasket','throw litter',1]],YN),
   BK(['hero','Edhi','medal','teacher']),
   F('B. Use the words in the box.',['A {{hero}} helps other people.','{{Edhi}} started an ambulance service.','Arshad Nadeem won a gold {{medal}}.','A {{teacher}} helps us learn.'],1),
   DR('C. Draw an everyday hero in your town.',40)),
  pg('Pakistani Heroes Challenge ★★★','Read each question on your own first. A grown-up can help.','Link heroes to what they did and explain what makes a hero.',
   CH('A. True or false? Circle.',[['Jahangir Khan was a squash champion.',0],['Samina Baig climbed Mount Everest.',0],['Fatima Jinnah was the Quaid\'s sister.',0],['Arshad Nadeem won his gold medal in cricket.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Only famous people can be heroes."',1],['Zoya says: "Edhi helped people who were poor or sick."',0],['Omer says: "A hero is someone who is always the strongest."',1]],YN),
   CH('C. Odd one out. Circle the one that is not a hero quality.',[['',['kind','brave','rude'],2],['',['honest','lazy','helpful'],1]]),
   WR('D. Who is a hero in your family? What do they do?',[L,L])),
  pg('Topic Test: Pakistani Heroes (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Pakistani heroes.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Abdul Sattar Edhi helped the poor.',0],['Arfa Karim loved computers.',0],['Samina Baig was a famous singer.',1],['Fatima Jinnah worked with the Quaid.',0],['Heroes are only people on TV.',1]],TF),
   BK(['squash','Everest','javelin','ambulances','Madar-e-Millat']),
   F('2. Use the words in the box. (5 marks)',['Jahangir Khan was a {{squash}} champion.','Samina Baig climbed Mount {{Everest}}.','Arshad Nadeem won gold in {{javelin}}.','Edhi\'s helpers drove {{ambulances}}.','Fatima Jinnah is called {{Madar-e-Millat}}.'],1)),
  pg('Topic Test: Pakistani Heroes (2)','Add up your marks from both pages.','Check heroes and their qualities.',
   MA('3. Match the hero to what they did. (4 marks)',['Edhi','Arfa Karim','Samina Baig','Arshad Nadeem'],['helped sick and poor people','passed a computer exam at 9','climbed Mount Everest','won Olympic gold in 2024']),
   SO('4. Hero quality or not? (3 marks)',['hero quality','not a hero quality'],['brave','unkind','honest'],[0,1,0]),
   WP('5. Solve. (2 marks)',['3 nurses help 4 children each. They help {{12}} children.','A rescue team has 8 people. 5 more join. Now it has {{13}} people.']),
   WR('6. Write one way you can help someone this week. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Pakistani Heroes','Keep this mat on the table. Read the words together.','Know the key words and heroes.',
   CN(['ambulance','balance-scale','laptop'],'<b>Abdul Sattar Edhi</b>: ambulances and care for the poor · <b>Fatima Jinnah</b>: the Quaid\'s sister, Madar-e-Millat · <b>Arfa Karim</b>: young computer expert from Faisalabad','Heroes who helped'),
   CN(['sports-medal','snow-capped-mountain','trophy'],'<b>Jahangir Khan</b>: squash, 555 wins in a row · <b>Samina Baig</b>: Mount Everest, 2013 · <b>Arshad Nadeem</b>: Olympic gold in javelin, 2024','Heroes who made us proud'),
   NO('<b>Everyday heroes</b>: doctors, nurses, firefighters, Rescue 1122, police officers, teachers, parents. Heroes are <b>kind</b>, <b>brave</b>, <b>honest</b> and <b>hard-working</b>.'),
   BK(['hero','brave','kind','honest','champion','volunteer','rescue','medal','proud','help']),
   DR('Draw yourself as a hero helping someone.',110))]);

 /* ---- Topic 10: Old places ---- */
 mo(28,'Famous Old Places',
  CN(['classical-building','castle','brick'],'Pakistan has <b>6 World Heritage Sites</b>, special places that the whole world helps to protect: <b>Mohenjo-daro</b> in Sindh, <b>Taxila</b> near Islamabad, <b>Takht-i-Bahi</b> near Mardan, <b>Lahore Fort and the Shalimar Gardens</b>, the old graves of <b>Makli</b> near Thatta and <b>Rohtas Fort</b> near Jhelum.','World Heritage Sites'),
  CH('B. True or false? Circle.',[['Mohenjo-daro is in Sindh.',0],['Rohtas Fort is near Jhelum.',0],['Taxila is near Karachi.',1],['Lahore Fort is a World Heritage Site.',0]],TF),
  CH('C. Circle the province.',[['Mohenjo-daro',['Sindh','Punjab'],0],['Takht-i-Bahi',['Khyber Pakhtunkhwa','Balochistan'],0]]));
 mo(29,'Museums',
  CN(['classical-building','framed-picture','magnifying-glass-tilted-left'],'A <b>museum</b> keeps old and special things safe so everyone can see them. These things are called <b>artefacts</b>. The <b>Lahore Museum</b> on the Mall is more than <b>150 years old</b>. Other big museums are the <b>National Museum</b> in Karachi, the <b>Peshawar Museum</b> and the <b>Taxila Museum</b>.','Museums'),
  CP('B. Good museum manners? Circle yes or no.',[['eyes','look carefully',0],['speaking-head','shout and run',1],['memo','write what you learn',0],['raised-hand','touch the glass cases',1]],YN),
  WR('C. What would you like to see in a museum?',[L]));
 mo(30,'Time Capsule',
  CN(['package','spiral-calendar','page-with-curl'],'A <b>time capsule</b> is a box of things from today, closed up and opened many years later. People in the future can learn how we live now, just like old things teach us about the past. You could add a <b>photo</b>, a <b>letter</b>, a <b>drawing</b> or a <b>coin</b>.','Time capsules'),
  SO('B. Would it last in a time capsule for 20 years? Sort.',['yes, it would last','no, it would rot'],['a photo','a banana','a coin','a sandwich','a letter','a flower'],[0,1,0,1,0,1]),
  WR('D. Write a short note to a child who opens your capsule.',[L]));
 addPages(S,'Old places',[
  pg('Old Places Warm-up ★','Start here if this topic is new. Look at a photo of an old fort together.','Say what an old place is and name one in Pakistan.',
   CN(['castle','classical-building','brick'],'<b>Old places</b> were built long, long ago. Forts, old cities and old mosques teach us how people lived. We can visit them and must <b>take care</b> of them.','Old places'),
   CP('A. Is it an old place? Circle yes or no.',[['castle','Lahore Fort',0],['brick','Mohenjo-daro',0],['convenience-store','a new shop',1],['castle','Rohtas Fort',0],['office-building','a new office',1],['classical-building','Taxila',0]],YN),
   BK(['fort','museum','old','care']),
   F('B. Use the words in the box.',['Rohtas is a big {{fort}}.','A {{museum}} keeps old things safe.','Mohenjo-daro is very {{old}}.','We must take {{care}} of old places.'],1),
   DR('C. Draw an old fort with walls.',40)),
  pg('Old Places Challenge ★★★','Read each question on your own first. A grown-up can help.','Locate old places and explain why we protect them.',
   CH('A. True or false? Circle.',[['Pakistan has 6 World Heritage Sites.',0],['A time capsule is opened the next day.',1],['The Lahore Museum is on the Mall.',0],['Makli is near Thatta.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Hamza says: "It is fine to write my name on old walls."',1],['Iqra says: "Museums keep artefacts safe."',0],['Faraz says: "Rohtas Fort is in Balochistan."',1]],YN),
   F('C. Order from oldest to newest, 1 to 3.',['Rohtas Fort (about 500 years ago) {{2}}','Mohenjo-daro (about 4500 years ago) {{1}}','Minar-e-Pakistan (about 60 years ago) {{3}}'],1),
   WR('D. Why should we not take stones from old places?',[L,L])),
  pg('Topic Test: Old Places (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about old places.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Mohenjo-daro is in Sindh.',0],['Museums throw old things away.',1],['Taxila is near Islamabad.',0],['We should scratch old walls.',1],['Lahore Fort is in Lahore.',0]],TF),
   BK(['museum','artefact','Rohtas','time capsule','heritage']),
   F('2. Use the words in the box. (5 marks)',['A {{museum}} keeps old things safe.','An old object is an {{artefact}}.','{{Rohtas}} Fort is near Jhelum.','A {{time capsule}} is opened years later.','Old places are our {{heritage}}.'],1)),
  pg('Topic Test: Old Places (2)','Add up your marks from both pages.','Check places and how we care for them.',
   MA('3. Match the place to where it is. (4 marks)',['Mohenjo-daro','Takht-i-Bahi','Makli','Rohtas Fort'],['Sindh, near Larkana','near Mardan','near Thatta','near Jhelum']),
   SO('4. Good or not good at an old place? (3 marks)',['good','not good'],['take photos','climb on the walls','put rubbish in the bin'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A fort has 3 sides with 4 gates on each: {{12}} gates. 2 are shut, so {{10}} are open.']),
   WR('6. Name one old place you would like to visit. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Old Places','Keep this mat on the table. Read the words together.','Know the key words and old places.',
   CN(['brick','classical-building','castle'],'<b>Mohenjo-daro</b> (Sindh) · <b>Taxila</b> (near Islamabad) · <b>Takht-i-Bahi</b> (near Mardan) · <b>Lahore Fort</b> and <b>Shalimar Gardens</b> · <b>Makli</b> (Thatta) · <b>Rohtas Fort</b> (Jhelum)','Our 6 World Heritage Sites'),
   CN(['framed-picture','magnifying-glass-tilted-left','package'],'<b>Lahore Museum</b> · <b>National Museum</b>, Karachi · <b>Peshawar Museum</b> · <b>Taxila Museum</b>. A <b>time capsule</b> keeps today\'s things for the future.','Museums and capsules'),
   NO('<b>heritage</b>: old things and places passed down to us · <b>artefact</b>: an old object made by people · <b>ruins</b>: what is left of old buildings · <b>fort</b>: a strong building with thick walls'),
   BK(['old','fort','museum','artefact','heritage','ruins','protect','visit','guide','time capsule']),
   DR('Draw your favourite old place.',90))]);

 /* ---- Topic 11: The Harappan city ---- */
 mo(31,'A City by the River',
  CN(['world-map','water-wave','sheaf-of-rice'],'Harappa is near <b>Sahiwal</b> in Punjab. Cities need <b>water</b>, so people built them next to rivers. The river gave water for drinking, for <b>farms</b> and for <b>boats</b> that carried goods. Mud from river floods made the land good for growing <b>wheat</b> and <b>barley</b>.','Why by a river?'),
  CP('B. Did the river help with it? Circle yes or no.',[['potable-water','water to drink',0],['sheaf-of-rice','water for crops',0],['mobile-phone','phone calls',1]],YN));
 mo(32,'Built with Bricks',
  CN(['brick','straight-ruler','house'],'Harappan bricks were <b>baked</b> hard in a <b>kiln</b> (a big hot oven). Each brick was twice as wide as it was thick and twice as long as it was wide. Houses had rooms around an open <b>courtyard</b>. The doors opened onto side lanes, not the main street.','Harappan houses'),
  CH('B. True or false? Circle.',[['Bricks were baked in a kiln.',0],['Houses had a courtyard.',0],['Harappan houses were made of glass.',1]],TF));
 mo(33,'Clean Drains',
  CN(['bathtub','droplet','brick'],'Many Harappan homes had a <b>bathroom</b> with a floor of bricks. Water ran from the bathroom into the <b>street drain</b>. The drains were covered with <b>bricks</b> that could be lifted, so workers could <b>clean</b> them. Very few places in the world had drains like these so long ago.','Bathrooms and drains'),
  F('B. Fill in.',['Water ran from the bathroom to the street {{drain}}.','The drains were covered with {{bricks}}.','Workers lifted the covers to {{clean}} the drains.'],1),
  WR('C. How do we keep our streets clean today?',[L]));
 mo(34,'Seals and Signs',
  CN(['label','ox','elephant'],'Harappan seals were about the size of a <b>stamp</b>. Many show a <b>bull</b>, an <b>elephant</b>, a <b>tiger</b> or a <b>rhino</b>. Pressed into soft <b>clay</b>, a seal left its picture behind, like a stamp. Experts have found about <b>400</b> different Harappan signs.','More about seals'),
  WP('B. Solve.',['A trader pressed his seal on 6 bundles each day for 3 days. That is {{18}} bundles.','There are 4 seals in each box. 5 boxes hold {{20}} seals.']));
 mo(35,'Life in Harappa',
  CN(['farmer','amphora','gem-stone'],'People in Harappa had many <b>jobs</b>. <b>Farmers</b> grew wheat, barley and <b>cotton</b>. <b>Potters</b> made pots on a wheel. <b>Bead makers</b> drilled tiny beads from stones. <b>Traders</b> took goods by ox cart and boat, even to faraway lands. Children played with <b>clay carts</b>, <b>whistles</b> and <b>marbles</b>.','Jobs in Harappa'),
  MA('B. Match the worker to the job.',['farmer','potter','bead maker','trader'],['grew wheat and cotton','made clay pots','made tiny stone beads','sold goods far away']));
 mo(36,'Then and Now',
  CN(['balance-scale','ox','light-bulb'],'Some Harappan ideas are like ours today. They used <b>stone weights</b> on a <b>balance</b> to weigh goods, like a shopkeeper\'s scale. Their <b>ox carts</b> look like carts still used in villages. But they had no <b>electricity</b>, no <b>engines</b> and no <b>plastic</b>.','Same and different'),
  SO('B. Harappa long ago or today? Sort.',LT,['clay oil lamp','electric fan','ox cart','motorbike','stone weights','computer'],[0,1,0,1,0,1]));
 mo(37,'How We Found It',
  CN(['construction-worker','magnifying-glass-tilted-left','brick'],'An <b>archaeologist</b> digs very slowly with small tools and brushes. Each thing found is <b>photographed</b>, <b>measured</b> and <b>written down</b>. The city lay under <b>mounds</b> of earth. Today Harappa has its own <b>museum</b> next to the ruins.','How archaeologists work'),
  WR('B. What tools would you take to a dig? Write two.',[L]));
 mo(38,'Harappa Sums',
  CN(['abacus','brick','balance-scale'],'Harappan traders were good at <b>maths</b>. Their stone weights went up in steps: <b>1, 2, 4, 8, 16</b>. Each weight was double the one before.','Counting in Harappa'),
  WP('B. Solve.',['Double 8 is {{16}}.','A potter made 10 pots a day. In 5 days he made {{50}} pots.','A street had 9 houses on one side and 9 on the other. It had {{18}} houses.']),
  F('C. Continue the doubling pattern.',['1, 2, 4, {{8}}, {{16}}'],1));
 mo(39,'Facts Quiz',
  CN(['brick','water-wave','label'],'Harappa was built about <b>4500 years ago</b> near the <b>Ravi River</b>. It had baked <b>bricks</b>, straight streets, covered <b>drains</b> and <b>seals</b>. People grew <b>cotton</b> and traded far away.','Quick facts'),
  CH('B. Circle the right answer.',[['Harappa is in',['Punjab','Balochistan'],0],['Harappan bricks were',['baked','plastic'],0],['Seals showed',['animals','cars'],0],['Harappa is near',['Sahiwal','Quetta'],0]]));
 mo(40,'A Day in Harappa',
  CN(['sunrise','farmer','sunset'],'A Harappan day might start at <b>sunrise</b> with water from the <b>well</b>. Grown-ups went to the <b>farms</b>, <b>workshops</b> or <b>market</b>. At <b>sunset</b>, families ate bread and lentils by the light of a <b>clay lamp</b>.','A day long ago'),
  CY('B. Order the day.',[['sunrise','get water from the {{well}}'],['farmer','work on the {{farm}}'],['candle','eat by a clay {{lamp}}']]));
 addPages(S,'The Harappan city',[
  pg('Harappan City Warm-up ★','Start here if this topic is new. Find Sahiwal on a map of Punjab.','Say what Harappa was and what it had.',
   CN(['brick','house','water-wave'],'<b>Harappa</b> was a big city long, long ago. People made houses with <b>bricks</b>. They built the city near a <b>river</b>. It is in <b>Pakistan</b>.','Harappa'),
   CP('A. Did Harappa have it? Circle yes or no.',[['brick','bricks',0],['ox','ox carts',0],['television','TV',1],['amphora','clay pots',0],['automobile','cars',1],['teddy-bear','clay toys',0]],YN),
   BK(['bricks','river','drains','seals']),
   F('B. Use the words in the box.',['Houses were made of {{bricks}}.','The city was near a {{river}}.','Dirty water went into {{drains}}.','Traders used {{seals}} on goods.'],1),
   DR('C. Draw a Harappan house.',40)),
  pg('Harappan City Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how Harappa worked and compare it with today.',
   CH('A. True or false? Circle.',[['Harappa was built about 4500 years ago.',0],['Railway builders once took bricks from Harappa.',0],['Harappan weights went 1, 2, 3, 4, 5.',1],['People in Harappa grew cotton.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Talha says: "Harappa and Mohenjo-daro are the same city."',1],['Mahnoor says: "Harappan drains had lids you could lift."',0],['Yusuf says: "We can read the Harappan signs easily."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['seal','bead','laptop'],2],['',['wheat','barley','pizza'],2]]),
   WR('D. Why were covered drains a clever idea?',[L,L])),
  pg('Topic Test: The Harappan City (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Harappa.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Harappa is in Pakistan.',0],['Harappan bricks were baked.',0],['Harappa had covered drains.',0],['Harappan children played video games.',1],['Harappa was built near the sea.',1]],TF),
   BK(['Ravi','kiln','seals','cotton','archaeologist']),
   F('2. Use the words in the box. (5 marks)',['Harappa was built near the {{Ravi}} River.','Bricks were baked in a {{kiln}}.','Traders used {{seals}} to mark goods.','Farmers grew wheat and {{cotton}}.','An {{archaeologist}} digs up old things.'],1)),
  pg('Topic Test: The Harappan City (2)','Add up your marks from both pages.','Check Harappan life and compare it with today.',
   MA('3. Match. (4 marks)',['potter','bead maker','farmer','trader'],['made clay pots','drilled tiny beads','grew barley','took goods to sell']),
   SO('4. Harappa or today? (3 marks)',['Harappa','today'],['clay lamp','electric light','ox cart'],[0,1,0]),
   WP('5. Solve. (2 marks)',['Double 4 is {{8}}.','A cart carried 7 jars on each of 2 trips. That is {{14}} jars.']),
   WR('6. Write one thing you would like to see at Harappa. (1 mark)',[L]),
   HOW),
  pg('Word Mat: The Harappan City','Keep this mat on the table. Read the words together.','Know the key words and facts about Harappa.',
   CN(['world-map','water-wave','spiral-calendar'],'near <b>Sahiwal</b>, Punjab · by the <b>Ravi River</b> · about <b>4500 years ago</b> · dug up in the <b>1920s</b>','Where and when'),
   CN(['brick','droplet','label','balance-scale'],'baked <b>bricks</b> · straight <b>streets</b> · covered <b>drains</b> · <b>wells</b> · <b>seals</b> with animals · stone <b>weights</b> 1, 2, 4, 8, 16','What Harappa had'),
   NO('<b>kiln</b>: a hot oven for baking bricks and pots · <b>seal</b>: a small stone stamp · <b>courtyard</b>: an open space in a house · <b>archaeologist</b>: a person who digs up the past'),
   BK(['Harappa','Indus','brick','kiln','drain','well','seal','trader','potter','archaeologist']),
   DR('Draw a Harappan seal with an animal on it.',110))]);

 /* ---- Topic 12: Ancient India and Gandhara art ---- */
 mo(41,'The Land of Gandhara',
  CN(['world-map','mountain','water-wave'],'Gandhara lay in a green land of <b>valleys</b> and <b>rivers</b>, with high <b>mountains</b> around it. The old name of Peshawar was <b>Purushapura</b>. A famous king, <b>Kanishka</b>, ruled from there. People in Gandhara wrote in a script called <b>Kharosthi</b>, which was written from <b>right to left</b>, like Urdu.','Gandhara long ago'),
  CH('B. Circle the right answer.',[['The old name of Peshawar',['Purushapura','Harappa'],0],['A famous king of Gandhara',['Kanishka','Babur'],0],['Kharosthi was written',['right to left','top to bottom'],0]]));
 mo(42,'A Long Timeline',
  CN(['spiral-calendar','right-arrow','hourglass-done'],'A <b>timeline</b> shows events in the order they happened. The <b>oldest</b> is on the left and the <b>newest</b> on the right. Harappa came first, about <b>4500</b> years ago. Gandhara came about <b>2000</b> years ago. The Mughals came about <b>500</b> years ago, and Pakistan in <b>1947</b>.','Reading a timeline'),
  WP('B. Solve.',['Harappa was 4500 years ago. Gandhara was 2000 years ago. That is {{2500}} years apart.','Pakistan was made in 1947. In 2027 it will be {{80}} years old.']));
 mo(43,'Visitors from Far Away',
  CN(['camel','sailboat','coin'],'The <b>Silk Road</b> was a long line of trade routes linking <b>China</b> to <b>Persia</b> and lands further west. Traders crossed mountains and deserts on <b>camels</b> and horses. Old <b>coins</b> found in Gandhara have <b>Greek</b> writing on one side and local <b>Kharosthi</b> writing on the other.','The Silk Road'),
  MA('B. Match.',['Silk Road','camel','coin'],['a trade route from China','an animal that crossed deserts','money with writing on it']));
 mo(44,'Gandhara Art',
  CN(['artist','hammer','framed-picture'],'Gandhara artists used a grey stone called <b>schist</b>, and <b>stucco</b>, a kind of plaster. They carved <b>panels</b> that told stories with many small figures. They also made <b>jewellery</b>, coins and pots. Many of these works are in our <b>museums</b> today.','How they made art'),
  CP('B. Did Gandhara artists use it? Circle yes or no.',[['rock','grey stone',0],['hammer','small hammers and chisels',0],['laptop','a laptop',1]],YN));
 mo(45,'Learning at Taxila',
  CN(['books','scroll','teacher'],'Taxila was one of the oldest places of learning in the world. A famous scholar of grammar called <b>Panini</b> lived in Gandhara long ago and wrote rules for a language. Students learned from <b>scrolls</b> and by <b>remembering</b>. There were no printed books.','Scholars of Taxila'),
  CH('B. True or false? Circle.',[['Taxila was a place of learning.',0],['Panini wrote rules about grammar.',0]],TF));
 mo(46,'Places to Visit Today',
  CN(['classical-building','mountain','framed-picture'],'At <b>Taxila</b> you can see the ruins of old cities, like <b>Sirkap</b>, with streets laid out in straight lines. <b>Takht-i-Bahi</b> sits on top of a hill near <b>Mardan</b>. The <b>Swat Valley</b> has old carvings on rocks. Taxila and Takht-i-Bahi are <b>World Heritage Sites</b>.','Gandhara today'),
  CH('B. Circle.',[['Takht-i-Bahi is near',['Mardan','Multan'],0],['Sirkap is at',['Taxila','Karachi'],0],['Old rock carvings are in',['Swat','Thar'],0]]),
  WR('C. Which place would you visit first? Why?',[L]));
 mo(47,'Long Ago or Today?',
  CN(['candle','light-bulb','scroll'],'Long ago in Gandhara, people lit <b>oil lamps</b>, wrote on <b>birch bark</b> and <b>palm leaves</b>, and travelled by <b>horse</b>, camel or on foot. Today we have <b>electric lights</b>, <b>paper</b> and <b>computers</b>, <b>cars</b> and <b>aeroplanes</b>.','Then and now'),
  MA('B. Match the long ago thing to what we use today.',['oil lamp','scroll','horse','clay pot'],['electric light','book','car','steel pan']));
 mo(48,'Caring for Old Places',
  CN(['shield','classical-building','litter-in-bin-sign'],'Old places are our <b>heritage</b>. Once they break, they cannot be made again. Guards, <b>archaeologists</b> and <b>museums</b> look after them. We can help by <b>looking</b> but not touching, keeping places <b>clean</b> and telling others why they matter.','Protecting heritage'),
  SO('B. Helps or harms an old place? Sort.',['helps','harms'],['keep it clean','write on walls','follow the guide','climb on carvings','take only photos','take stones home'],[0,1,0,1,0,1]));
 mo(49,'History Sums',
  CN(['coin','abacus','spiral-calendar'],'We can use <b>maths</b> to understand history. We <b>add</b> and <b>take away</b> years to find how long ago something was. We can <b>count</b> coins, carvings and visitors at a museum.','Maths in history'),
  WP('B. Solve.',['A box has 10 old coins. A museum has 6 boxes. It has {{60}} coins.','Alexander came about 2300 years ago. Gandhara art was about 2000 years ago. That is {{300}} years apart.']));
 mo(50,'Little Archaeologist',
  CN(['magnifying-glass-tilted-left','construction-worker','memo'],'An <b>archaeologist</b> digs slowly with a small <b>trowel</b> and a soft <b>brush</b>. Every find is <b>photographed</b>, <b>measured</b> and <b>labelled</b>. Things found deep down are usually <b>older</b> than things near the top.','How to dig'),
  F('B. Fill in the steps.',['1. {{dig}} slowly','2. {{brush}} off the soil','3. take a {{photo}}','4. {{label}} the find'],2));
 addPages(S,'Ancient India and Gandhara art',[
  pg('Gandhara Warm-up ★','Start here if this topic is new. Find Peshawar, Taxila and Swat on a map.','Say where Gandhara was and what its artists made.',
   CN(['classical-building','artist','world-map'],'<b>Gandhara</b> was a land long ago around <b>Peshawar</b>, <b>Taxila</b> and <b>Swat</b>. Its artists carved beautiful figures from <b>stone</b>. We can see them in <b>museums</b> today.','Gandhara'),
   CP('A. Is it from Gandhara long ago? Circle yes or no.',[['rock','stone carvings',0],['coin','old coins',0],['mobile-phone','mobile phones',1],['scroll','scrolls',0],['airplane','aeroplanes',1],['amphora','clay pots',0]],YN),
   BK(['Taxila','stone','museum','Peshawar']),
   F('B. Use the words in the box.',['Gandhara was around {{Peshawar}}.','{{Taxila}} was a place of learning.','Artists carved figures from {{stone}}.','We see old carvings in a {{museum}}.'],1),
   DR('C. Draw an old coin.',40)),
  pg('Gandhara Challenge ★★★','Read each question on your own first. A grown-up can help.','Place Gandhara on a timeline and explain its art and trade.',
   CH('A. True or false? Circle.',[['Gandhara came before Harappa.',1],['Kharosthi was written from right to left.',0],['The Silk Road linked China to Persia.',0],['Gandhara art mixed ideas from many lands.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Rayan says: "Purushapura is the old name of Peshawar."',0],['Anaya says: "Gandhara is in Australia."',1],['Sameer says: "Things found deep down are usually older."',0]],YN),
   F('C. Order from oldest to newest, 1 to 4.',['Gandhara {{2}}','Pakistan {{4}}','Harappa {{1}}','the Mughals {{3}}'],2),
   WR('D. Traders brought new ideas as well as goods. What new idea could a visitor bring to your town?',[L,L])),
  pg('Topic Test: Gandhara (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Gandhara.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Gandhara was near Peshawar.',0],['Taxila was a place of learning.',0],['Gandhara artists used plastic.',1],['Alexander came from Greece.',0],['The Silk Road was a river.',1]],TF),
   BK(['Kanishka','schist','Silk Road','Kharosthi','Takht-i-Bahi']),
   F('2. Use the words in the box. (5 marks)',['{{Kanishka}} was a famous king.','Artists carved grey {{schist}} stone.','Traders came along the {{Silk Road}}.','{{Kharosthi}} was written right to left.','{{Takht-i-Bahi}} is near Mardan.'],1)),
  pg('Topic Test: Gandhara (2)','Add up your marks from both pages.','Check places, timelines and caring for heritage.',
   MA('3. Match. (4 marks)',['Taxila','Swat','Peshawar Museum','Purushapura'],['old city near Islamabad','valley with rock carvings','museum with carvings','old name of Peshawar']),
   SO('4. Helps or harms an old place? (3 marks)',['helps','harms'],['keep it clean','scratch the stone','listen to the guide'],[0,1,0]),
   WP('5. Solve. (2 marks)',['3 rooms with 20 carvings each: {{60}} carvings. 10 more come: {{70}} carvings.']),
   WR('6. Write one thing you learnt about Gandhara. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Gandhara','Keep this mat on the table. Read the words together.','Know the key words and facts about Gandhara.',
   CN(['world-map','classical-building','mountain'],'around <b>Peshawar</b> (Purushapura), <b>Taxila</b> and <b>Swat</b> · famous about <b>2000 years ago</b> · <b>Takht-i-Bahi</b> near Mardan · King <b>Kanishka</b>','Where and when'),
   CN(['artist','coin','camel'],'carvings in grey <b>schist</b> and <b>stucco</b> · calm faces, <b>wavy folds</b> · coins with <b>Greek</b> and <b>Kharosthi</b> writing · traders on the <b>Silk Road</b>','Art and trade'),
   CY('Our long timeline',[['brick','Harappa'],['classical-building','Gandhara'],['crown','Mughals'],['triangular-flag','Pakistan']]),
   BK(['Gandhara','Taxila','carving','schist','Silk Road','trader','scholar','ruins','heritage','archaeologist']),
   DR('Draw a carving with a wavy robe.',80))]);
});

/* D96: Grade 2 History topics 13 to 15. Old pages p51 to p80 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-history';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const LT=['long ago','today'];

 /* ---- Topic 13: Islamic golden age scholars ---- */
 mo(51,'A Golden Age of Learning',
  CN(['books','scroll','globe-showing-europe-africa'],'Scholars in the <b>House of Wisdom</b> translated old books from <b>Greek</b>, <b>Persian</b> and <b>Sanskrit</b> into <b>Arabic</b> so good ideas were not lost. In <b>Fez</b>, a woman called <b>Fatima al-Fihri</b> started a place of learning in the year <b>859</b>. It is still open today.','Books and learning'),
  CH('B. Circle the right answer.',[['The House of Wisdom was in',['Baghdad','Lahore'],0],['Scholars translated books into',['Arabic','English'],0],['Paper making first came from',['China','Australia'],0],['Fatima al-Fihri started a place of learning in',['Fez','Karachi'],0]]));
 mo(52,'Meet the Scholars',
  CN(['scientist','telescope','globe-showing-asia-australia'],'Scholars came from many lands. <b>Al-Khwarizmi</b> came from Khwarazm in Central Asia. <b>Ibn Sina</b> was born near <b>Bukhara</b>. <b>Ibn al-Haytham</b> was born in <b>Basra</b> and worked in <b>Cairo</b>. <b>Mariam al-Ijliya</b> of <b>Aleppo</b> made <b>astrolabes</b>, clever tools that used the stars to find the time.','Scholars from many lands'),
  BK(['Al-Khwarizmi','Ibn Sina','Ibn al-Haytham','Al-Jazari','Mariam al-Ijliya']),
  F('B. Who am I? Use the box.',['I wrote about algebra. I am {{Al-Khwarizmi}}.','I wrote a big book on medicine. I am {{Ibn Sina}}.','I tested light in a dark room. I am {{Ibn al-Haytham}}.','I built machines that used water. I am {{Al-Jazari}}.','I made astrolabes in Aleppo. I am {{Mariam al-Ijliya}}.'],1));
 mo(53,'Al-Khwarizmi, Maths Master',
  CN(['input-numbers','abacus','memo'],'The digits <b>0 to 9</b> first came from <b>India</b>, and Al-Khwarizmi\'s book helped them spread. With <b>place value</b>, the place of a digit gives its value. Zero holds an empty place, so <b>105</b> and <b>15</b> are different numbers.','Numbers we use today'),
  CH('B. True or false? Circle.',[['We still use the digits 0 to 9.',0],['Zero helps show an empty place.',0],['105 and 15 are the same number.',1],['An algorithm is a set of steps.',0]],TF));
 mo(54,'Ibn Sina, the Doctor',
  CN(['books','stethoscope','health-worker'],'Ibn Sina was born near <b>Bukhara</b>. He was helping sick people while still a <b>teenager</b>. His big book, <b>The Canon of Medicine</b>, was used to teach doctors in many lands for about <b>600 years</b>. He said good <b>food</b>, <b>rest</b>, <b>exercise</b> and fresh <b>air</b> help keep us well.','More about Ibn Sina'),
  CH('B. Healthy or not? Circle.',[['wash your hands',0],['eat only sweets',1],['play outside',0]],['healthy','not healthy']));
 mo(55,'Ibn al-Haytham and Light',
  CN(['candle','eye','camera'],'Ibn al-Haytham made a <b>dark room</b> with a tiny hole in one wall. Light from outside came through the hole and made an <b>upside-down picture</b> on the opposite wall. A <b>camera</b> works in the same way. He wrote the <b>Book of Optics</b> and said: test your ideas, do not just believe them.','The dark room'),
  BK(['light','hole','upside-down','test','eyes']),
  F('B. Use the words in the box.',['We see when {{light}} goes into our {{eyes}}.','His dark room had a tiny {{hole}}.','The picture on the wall was {{upside-down}}.','A scientist should {{test}} ideas.'],1));
 mo(56,'Al-Biruni Visits Our Land',
  CN(['mountain','triangular-ruler','world-map'],'Al-Biruni was born in <b>Khwarazm</b> in Central Asia. At <b>Nandana</b> he measured the <b>height</b> of the hill, then looked at the <b>horizon</b>, where the sky seems to meet the land. With <b>maths</b> he worked out the size of the Earth, and his answer was very <b>close</b> to the one we know today.','How he did it'),
  CH('B. Circle the right answer.',[['Nandana Fort is near',['Jhelum','Karachi'],0],['Al-Biruni measured the size of',['the Earth','the sea'],0],['Nandana is in the',['Salt Range','Thar Desert'],0]]));
 mo(57,'Old Ideas, New Things',
  CN(['gear','alarm-clock','elephant'],'<b>Al-Jazari</b> lived about <b>800 years ago</b>. He wrote a book of <b>clever machines</b>. His famous <b>elephant clock</b> used water to keep time, and every half hour something moved and made a sound.','Al-Jazari\'s machines'),
  MA('B. Match the scholar to the idea.',['Al-Khwarizmi','Ibn al-Haytham','Al-Jazari'],['steps that computers follow','how light makes pictures','machines that work with water']));
 mo(58,'How Scholars Learned',
  CN(['books','speech-balloon','test-tube'],'Scholars <b>read</b> old books and <b>wrote</b> new ones. They <b>asked</b> questions and <b>talked</b> with other scholars. They did <b>experiments</b> and <b>wrote down</b> what happened. They copied books <b>by hand</b>, because there were no printers.','Good learning habits'),
  SO('B. Good learning habit or not? Sort.',['good habit','not a good habit'],['ask questions','copy a friend\'s answers','read every day','give up quickly'],[0,1,0,1]));
 mo(59,'History Sums',
  CN(['abacus','books','spiral-calendar'],'Scholars loved <b>maths</b>. We can use maths too, to work out how many <b>years ago</b> something happened, or how many <b>books</b> a library holds. Read each problem carefully and show your working.','Maths with history'),
  WP('B. Solve.',['A copier wrote 6 pages a day for 5 days. He wrote {{30}} pages.','A shelf held 20 scrolls. 8 were taken to read. {{12}} were left.','4 scholars each had 5 students. That is {{20}} students.']),
  F('C. Continue the doubling pattern.',['2, 4, 8, {{16}}, {{32}}'],1));
 mo(60,'My Big Question',
  CN(['thinking-face','red-question-mark','magnifying-glass-tilted-left'],'Every scholar began with a <b>question</b>: How do we see? How big is the Earth? A good question makes you want to <b>find out</b>. Good questions often start with <b>why</b>, <b>how</b>, <b>what</b> or <b>where</b>.','Asking big questions'),
  CH('B. Which is a good question to investigate? Circle.',[['',['Why does ice melt?','Ice.'],0],['',['I like plants.','How do plants drink?'],1]]));
 addPages(S,'Islamic golden age scholars',[
  pg('Golden Age Warm-up ★','Start here if this topic is new. Look at pictures of old books and tools together.','Say what a scholar is and name one.',
   CN(['books','scientist','telescope'],'A <b>scholar</b> is a person who learns a lot and shares it. Long ago, scholars in cities like <b>Baghdad</b> studied <b>maths</b>, <b>medicine</b> and the <b>stars</b>.','Scholars'),
   CP('A. Did these scholars study it? Circle yes or no.',[['input-numbers','numbers',0],['stethoscope','medicine',0],['video-game','video games',1],['star','stars',0],['eye','light and seeing',0],['television','television',1]],YN),
   BK(['scholar','books','doctor','maths']),
   F('B. Use the words in the box.',['A {{scholar}} loves to learn.','Scholars read many {{books}}.','Ibn Sina was a {{doctor}}.','Al-Khwarizmi was good at {{maths}}.'],1),
   DR('C. Draw a scholar reading a book.',40)),
  pg('Golden Age Challenge ★★★','Read each question on your own first. A grown-up can help.','Link scholars to their work and explain why testing ideas matters.',
   CH('A. True or false? Circle.',[['Al-Biruni measured the Earth at Nandana.',0],['Al-Khwarizmi invented the mobile phone.',1],['Ibn al-Haytham tested his ideas.',0],['The House of Wisdom was in Baghdad.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Ibn Sina was a famous doctor."',0],['Hira says: "Scholars printed their books on printers."',1],['Saad says: "Al-Jazari built a clock that used water."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['algebra','algorithm','football'],2],['',['Ibn Sina','Al-Biruni','Mount Everest'],2]]),
   WR('D. Ibn al-Haytham said: test your ideas. Why is testing better than guessing?',[L,L])),
  pg('Topic Test: Golden Age Scholars (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about the scholars.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Al-Khwarizmi wrote about algebra.',0],['Ibn Sina was a famous doctor.',0],['Ibn al-Haytham studied only sound.',1],['Al-Biruni came to the land that is now Pakistan.',0],['Scholars never read books.',1]],TF),
   BK(['Baghdad','algorithm','Canon','camera','Nandana']),
   F('2. Use the words in the box. (5 marks)',['The House of Wisdom was in {{Baghdad}}.','A set of steps is an {{algorithm}}.','Ibn Sina wrote The {{Canon}} of Medicine.','The dark room helped lead to the {{camera}}.','Al-Biruni measured the Earth at {{Nandana}}.'],1)),
  pg('Topic Test: Golden Age Scholars (2)','Add up your marks from both pages.','Check scholars, their work and good learning habits.',
   MA('3. Match the scholar to the work. (4 marks)',['Al-Khwarizmi','Ibn Sina','Ibn al-Haytham','Al-Jazari'],['algebra','medicine','light','machines']),
   SO('4. Good learning habit or not? (3 marks)',['good habit','not a good habit'],['ask questions','give up','test ideas'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A library has 5 shelves of 10 books: {{50}} books. 20 more books come: {{70}} books.']),
   WR('6. Write one thing a scholar found out. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Golden Age Scholars','Keep this mat on the table. Read the words together.','Know the key words and scholars.',
   CN(['books','classical-building','globe-showing-europe-africa'],'about <b>800 to 1200 years ago</b> · <b>Baghdad</b>, <b>Cairo</b>, <b>Cordoba</b>, <b>Fez</b> · the <b>House of Wisdom</b> · books <b>translated</b> into Arabic','Where and when'),
   CN(['input-numbers','stethoscope','eye','gear'],'<b>Al-Khwarizmi</b>: algebra and algorithms · <b>Ibn Sina</b>: medicine · <b>Ibn al-Haytham</b>: light and seeing · <b>Al-Biruni</b>: the size of the Earth · <b>Al-Jazari</b>: machines','The scholars'),
   NO('<b>scholar</b>: a person who learns a lot · <b>experiment</b>: a test to check an idea · <b>translate</b>: change words into another language · <b>algorithm</b>: a set of steps'),
   BK(['scholar','library','translate','algebra','algorithm','medicine','light','experiment','machine','astrolabe']),
   DR('Draw a scholar\'s tool: a book, an astrolabe or a dark room.',150))]);

 /* ---- Topic 14: Allama Iqbal's dream ---- */
 mo(61,'Who Was Allama Iqbal?',
  CN(['old-man','house','school'],'Iqbal\'s father was <b>Sheikh Noor Muhammad</b> and his mother was <b>Imam Bibi</b>. In Sialkot, his teacher <b>Mir Hasan</b> saw that the boy was very clever and helped him love <b>poetry</b> and <b>languages</b>. The word <b>Allama</b> means a very learned person.','Young Iqbal'),
  F('B. Fill in.',['Iqbal\'s teacher in Sialkot was {{Mir Hasan}}.','His father was {{Sheikh Noor Muhammad}}.','Allama means a very {{learned}} person.'],1));
 mo(62,'His Life Story',
  CN(['spiral-calendar','graduation-cap','fountain-pen'],'<b>1877</b> born in Sialkot · <b>1905</b> went to study in Europe · <b>1908</b> came home to work as a lawyer and teacher · <b>1924</b> his Urdu book <b>Bang-e-Dra</b> came out · <b>1930</b> Allahabad speech · <b>1938</b> died in Lahore','Iqbal\'s timeline'),
  CH('B. True or false? Circle.',[['Iqbal studied in Europe.',0],['Bang-e-Dra is a book of his poems.',0],['Iqbal was born after Pakistan was made.',1]],TF),
  WP('C. Solve.',['Iqbal went to Europe in 1905 and came home in 1908. He was away {{3}} years.','Bang-e-Dra came out in 1924. In 2024 it was {{100}} years old.']));
 mo(63,'Iqbal Facts',
  CN(['books','eagle','fountain-pen'],'Iqbal wrote many books of poems. <b>Bang-e-Dra</b> (The Sound of the Caravan Bell) was his first book of <b>Urdu</b> poems. <b>Asrar-e-Khudi</b> was in <b>Persian</b>. He wrote about <b>khudi</b>, which means believing in yourself and having self-respect. Iqbal was also a <b>lawyer</b>, a <b>teacher</b> and a <b>thinker</b>.','His books and ideas'),
  MA('B. Match.',['Sialkot','Lahore','9 November','shaheen'],['his birthplace','his tomb','Iqbal Day','the eagle in his poems']));
 mo(64,'The Dream',
  CN(['envelope','handshake','triangular-flag'],'After 1930, Iqbal wrote <b>letters</b> to Quaid-e-Azam. The two great men worked for the same dream: Iqbal gave the <b>idea</b>, and the Quaid led the <b>work</b> that made Pakistan.','Two great men'),
  SO('B. Iqbal or the Quaid? Sort.',['Allama Iqbal','Quaid-e-Azam'],['National Poet','first Governor-General','born in Sialkot','born in Karachi'],[0,1,0,1]));
 mo(65,'Poet of the East',
  CN(['bird','candle','mountain'],'Iqbal also wrote poems for <b>children</b>. In <b>Hamdardi</b>, a sad nightingale cannot find its way home at night, and a little <b>firefly</b> lights the way. In another poem, a little <b>squirrel</b> tells a proud <b>mountain</b> that everyone has a special job of their own. His poems teach us to be <b>kind</b> and to <b>help</b> others.','Poems for children'),
  CH('B. Circle the right answer.',[['In Hamdardi, who helps the nightingale?',['a firefly','a lion'],0],['The squirrel talks to a',['mountain','river'],0],['These poems teach us to be',['kind','rude'],0]]));
 mo(66,'Places in His Life',
  CN(['world-map','school','classical-building'],'In <b>Sialkot</b> Iqbal went to the Scotch Mission School and Murray College. In <b>Lahore</b> he studied and later taught at <b>Government College</b>. In England he studied at <b>Cambridge</b> and became a lawyer in <b>London</b>. In Germany he earned a <b>doctorate</b> in <b>Munich</b>. He knew Urdu, Punjabi, Persian, Arabic, English and German.','A traveller and learner'),
  SO('B. In Pakistan or not? Sort.',['in Pakistan','not in Pakistan'],['Sialkot','Lahore','Cambridge','Munich'],[0,0,1,1]));
 mo(67,'Iqbal\'s Message',
  CN(['eagle','books','sunrise'],'Iqbal wanted children to be like the <b>shaheen</b>: brave, hard-working and aiming high. He believed in <b>khudi</b>, knowing your own worth and doing your best. He wanted young people to <b>learn</b>, to be <b>honest</b> and to <b>work together</b> to make their country strong.','Be a shaheen'),
  SO('B. Would Iqbal like it? Sort.',['he would like it','he would not'],['try again after a mistake','tell lies','help a classmate','waste time'],[0,1,0,1]));
 mo(68,'Remembering Iqbal',
  CN(['classical-building','airplane','school'],'<b>Mazar-e-Iqbal</b> is next to the <b>Badshahi Mosque</b> in Lahore, and guards stand on duty there. Many places carry his name: <b>Allama Iqbal International Airport</b> in Lahore, <b>Allama Iqbal Open University</b> in Islamabad and <b>Iqbal Park</b> around Minar-e-Pakistan. On <b>Iqbal Day</b>, 9 November, many schools read his poems.','His name lives on'),
  MA('B. Match.',['Mazar-e-Iqbal','Allama Iqbal International Airport','Allama Iqbal Open University','Iqbal Park'],['his tomb in Lahore','an airport in Lahore','a university in Islamabad','a park around Minar-e-Pakistan']),
  WR('C. How does your school remember Iqbal Day?',[L]));
 mo(69,'History Sums',
  CN(['abacus','spiral-calendar','books'],'Iqbal\'s dates: born <b>1877</b>, Allahabad speech <b>1930</b>, died <b>1938</b>, Pakistan made <b>1947</b>. To find the years between two dates, <b>take away</b> the smaller year from the bigger year.','Working with dates'),
  WP('B. Solve.',['A poem has 4 verses with 2 lines each. It has {{8}} lines.','In 2027 it will be {{150}} years since Iqbal was born.','From the speech in 1930 to Pakistan in 1947 is {{17}} years.']));
 mo(70,'My Dream',
  CN(['thought-balloon','eagle','triangular-flag'],'A <b>dream</b> is a big hope for the future. Iqbal\'s dream came true because many people <b>worked hard</b> together. Your dream can be for your <b>family</b>, your <b>school</b>, your <b>town</b> or your <b>country</b>. Small steps every day help a dream come true.','Dreams and steps'),
  CH('B. Is it a good step towards a dream? Circle yes or no.',[['Practise a little every day.',0],['Give up after one try.',1],['Ask for help when it is hard.',0]],YN));
 addPages(S,'Allama Iqbal\'s dream',[
  pg('Allama Iqbal Warm-up ★','Start here if this topic is new. Find Sialkot and Lahore on a map.','Say who Allama Iqbal was and why we remember him.',
   CN(['fountain-pen','eagle','books'],'<b>Allama Iqbal</b> was a great <b>poet</b>. He was born in <b>Sialkot</b>. He dreamed of a homeland for Muslims, which became <b>Pakistan</b>. We call him our <b>National Poet</b>.','Allama Iqbal'),
   CP('A. Is it true about Iqbal? Circle yes or no.',[['fountain-pen','he wrote poems',0],['eagle','he wrote about the shaheen',0],['soccer-ball','he was a footballer',1],['books','he loved to read',0],['rocket','he flew to the moon',1],['spiral-calendar','Iqbal Day is 9 November',0]],YN),
   BK(['poet','Sialkot','dream','Lahore']),
   F('B. Use the words in the box.',['Iqbal was a great {{poet}}.','He was born in {{Sialkot}}.','He had a {{dream}} of a homeland.','His tomb is in {{Lahore}}.'],1),
   DR('C. Draw a shaheen flying high.',40)),
  pg('Allama Iqbal Challenge ★★★','Read each question on your own first. A grown-up can help.','Order Iqbal\'s life and explain his ideas.',
   CH('A. True or false? Circle.',[['Iqbal gave his Allahabad speech in 1930.',0],['Iqbal lived to see Pakistan made.',1],['Bang-e-Dra is a book of Urdu poems.',0],['Iqbal studied in Germany.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Nida says: "Iqbal and the Quaid were the same person."',1],['Adeel says: "Iqbal wrote letters to the Quaid."',0],['Mehak says: "Iqbal only wrote in English."',1]],YN),
   F('C. Order from first to last, 1 to 4.',['Allahabad speech {{3}}','born in Sialkot {{1}}','Pakistan made {{4}}','studied in Europe {{2}}'],2),
   WR('D. Iqbal said young people should be like the shaheen. What does that mean?',[L,L,L])),
  pg('Topic Test: Allama Iqbal (1)','A grown-up reads the instructions and marks the test out of 20.','Check facts about Allama Iqbal.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Iqbal was born in Sialkot.',0],['Iqbal Day is on 14 August.',1],['Iqbal is called Shair-e-Mashriq.',0],['Iqbal\'s tomb is in Karachi.',1],['Iqbal wrote poems for children.',0]],TF),
   BK(['1877','Allahabad','Persian','shaheen','Mazar-e-Iqbal']),
   F('2. Use the words in the box. (5 marks)',['Iqbal was born in {{1877}}.','He gave a famous speech in {{Allahabad}}.','He wrote in Urdu and {{Persian}}.','The {{shaheen}} is a brave eagle.','His tomb is called {{Mazar-e-Iqbal}}.'],1)),
  pg('Topic Test: Allama Iqbal (2)','Add up your marks from both pages.','Check places in Iqbal\'s life and his message.',
   MA('3. Match the place. (4 marks)',['Sialkot','Cambridge','Munich','Lahore'],['his birthplace','studied in England','his doctorate','his tomb']),
   SO('4. Would Iqbal like it? (3 marks)',['he would like it','he would not'],['work hard','give up','help others'],[0,1,0]),
   WP('5. Solve. (2 marks)',['Iqbal died 9 years before 1947, in {{1938}}.','2 poems a week for 3 weeks is {{6}} poems.']),
   WR('6. Write one thing Iqbal wanted children to do. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Allama Iqbal','Keep this mat on the table. Read the words together.','Know the key words and facts about Allama Iqbal.',
   CN(['spiral-calendar','house','classical-building'],'born <b>9 November 1877</b>, Sialkot · studied in Lahore, <b>Cambridge</b> and <b>Munich</b> · <b>1930</b> Allahabad speech · died <b>1938</b>, Lahore','His life'),
   CN(['fountain-pen','eagle','books'],'<b>National Poet</b> · <b>Shair-e-Mashriq</b>, Poet of the East · <b>Mufakkir-e-Pakistan</b> · books: <b>Bang-e-Dra</b>, <b>Asrar-e-Khudi</b> · the <b>shaheen</b> and <b>khudi</b>','Names and ideas'),
   NO('<b>poet</b>: a person who writes poems · <b>khudi</b>: believing in yourself · <b>homeland</b>: a country of your own · <b>tomb</b>: a building where a great person is buried'),
   BK(['poet','poem','dream','homeland','speech','shaheen','khudi','lawyer','tomb','Iqbal Day']),
   DR('Draw Mazar-e-Iqbal or a shaheen.',110))]);

 /* ---- Topic 15: How we learn about the past ---- */
 mo(71,'Clues from the Past',
  CN(['detective','footprints','magnifying-glass-tilted-left'],'A <b>historian</b> is like a <b>detective</b>. A detective looks at clues to find out what happened. A historian looks at <b>sources</b> to find out how people lived. One clue is not enough, so historians check many sources and ask: Who made this? When? Why?','Be a history detective'),
  CH('B. Circle the right answer.',[['A person who studies the past is a',['historian','dentist'],0],['Clues about the past are',['sources','recipes'],0],['A good historian checks',['many sources','one guess'],0]]));
 mo(72,'Kinds of Sources',
  CN(['newspaper','world-map','coin'],'There are many more sources: old <b>newspapers</b>, <b>maps</b>, <b>coins</b>, <b>diaries</b>, <b>clothes</b>, <b>toys</b> and <b>songs</b>. Some sources we can <b>hold</b>, some we <b>read</b>, some we <b>look at</b> and some we <b>listen to</b>.','More sources'));
 mo(73,'Artefacts',
  CN(['coin','teddy-bear','pick'],'Each artefact is a clue. A <b>coin</b> tells us people <b>bought and sold</b> things. A <b>toy</b> tells us children <b>played</b>. A <b>tool</b> tells us what <b>work</b> people did. A <b>bead</b> tells us people liked to look <b>nice</b>.','What artefacts tell us'),
  MA('B. Match the artefact to what it tells us.',['a coin','a clay toy','a farm tool','a necklace'],['people traded','children played','people grew food','people wore jewellery']));
 mo(74,'Archaeologists',
  CN(['construction-worker','rock','down-arrow'],'The ground is made of <b>layers</b>, like a stack of chapatis. New layers form on top of old ones over many years. So things found <b>deep down</b> are usually <b>older</b> than things near the <b>top</b>.','Digging through layers'),
  CH('B. True or false? Circle.',[['Deeper things are usually older.',0],['Archaeologists dig fast with big machines.',1]],TF));
 mo(75,'Mohenjo-daro Clues',
  CN(['bathtub','brick','spiral-calendar'],'Mohenjo-daro means <b>Mound of the Dead</b>. It is near <b>Larkana</b> and was dug up in the <b>1920s</b>. Its most famous building is the <b>Great Bath</b>, a big pool made of bricks. The <b>Priest-King</b> figure was found there.','More clues'),
  F('B. Fill in.',['Mohenjo-daro is near {{Larkana}}.','Its big brick pool is the {{Great Bath}}.','It was dug up in the {{1920s}}.'],1));
 mo(76,'Then and Now',
  CN(['candle','light-bulb','telephone'],'Things <b>change</b> over time. Long ago people lit <b>clay lamps</b>; now we use <b>bulbs</b>. They wrote on a <b>takhti</b> with a <b>qalam</b>; now we use notebooks and tablets. A <b>letter</b> took weeks; now a <b>message</b> takes a second. Some things stay the same: families still eat together and children still play.','Change over time'),
  SO('B. Long ago or today? Sort.',LT,['takhti and qalam','tablet','oxcart','aeroplane','clay lamp','electric fan'],[0,1,0,1,0,1]));
 mo(77,'Old or New?',
  CN(['magnifying-glass-tilted-left','scroll','mobile-phone'],'How can we tell if something is <b>old</b>? Look for clues: old things may be <b>faded</b>, <b>rusty</b> or <b>worn</b>. Old photos are often <b>black and white</b>. New things are often <b>shiny</b> and may use <b>plastic</b> or <b>batteries</b>.','Spotting old things'),
  CH('B. Which is older? Circle.',[['',['black and white photo','colour selfie'],0],['',['plastic bottle','clay pot'],1],['',['radio','smartphone'],0],['',['text message','letter by post'],1]]),
  WR('C. Find an old thing at home. What clue shows it is old?',[L]));
 mo(78,'Make a Timeline',
  CN(['hourglass-done','calendar','right-arrow'],'Time words help us: a <b>decade</b> is <b>10 years</b> and a <b>century</b> is <b>100 years</b>. On a timeline, the <b>oldest</b> event goes on the <b>left</b> and the <b>newest</b> on the <b>right</b>. Events close in time sit close together.','Time words'),
  F('B. Fill in.',['10 years is a {{decade}}.','100 years is a {{century}}.','2 decades is {{20}} years.','The oldest event goes on the {{left}}.'],1));
 mo(79,'History Sums',
  CN(['abacus','coin','spiral-calendar'],'Historians use <b>maths</b> to find <b>how long ago</b> something happened: take the old year away from <b>this year</b>. They also <b>count</b> and <b>sort</b> the artefacts they find.','Counting the past'),
  WP('B. Solve.',['A coin is from 1926. In 2026 it is {{100}} years old.','3 boxes hold 10 beads each. That is {{30}} beads.','An archaeologist found 14 pots. 6 were broken. {{8}} were whole.']));
 mo(80,'My Family History',
  CN(['old-woman','old-man','house'],'Grandparents are living <b>sources</b>. Their <b>memories</b> tell us about the past. When you ask them, listen carefully, ask <b>open questions</b> like "What games did you play?" and write down what they say. This is called <b>oral history</b>.','Oral history'),
  CH('B. Is it a good interview question? Circle yes or no.',[['What games did you play?',0],['Why are you so old?',1],['What was your school like?',0]],YN));
 addPages(S,'How we learn about the past',[
  pg('Learning about the Past Warm-up ★','Start here if this topic is new. Look at an old family photo together.','Say what history is and name one clue about the past.',
   CN(['magnifying-glass-tilted-left','amphora','old-woman'],'<b>History</b> is about the <b>past</b>, the things that happened before now. We learn about it from <b>clues</b>: old things, old photos, old buildings and stories from <b>grandparents</b>.','The past'),
   CP('A. Is it a clue about the past? Circle yes or no.',[['amphora','an old pot',0],['framed-picture','an old photo',0],['castle','an old fort',0],['old-woman','Nani\'s story',0],['ice','an ice cube',1],['soft-ice-cream','today\'s ice cream',1]],YN),
   BK(['past','clue','museum','old']),
   F('B. Use the words in the box.',['History is about the {{past}}.','An old coin is a {{clue}}.','We see old things in a {{museum}}.','The fort is very {{old}}.'],1),
   DR('C. Draw an old thing in your home.',40)),
  pg('Learning about the Past Challenge ★★★','Read each question on your own first. A grown-up can help.','Use sources, layers and time words to reason about the past.',
   CH('A. True or false? Circle.',[['Things found deep down are usually older.',0],['A century is 10 years.',1],['A diary can be a source.',0],['Mohenjo-daro is near Larkana.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Fahad says: "One clue tells us everything."',1],['Rida says: "Grandparents\' memories are a source."',0],['Umar says: "Old photos are often black and white."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['coin','pot','tablet computer'],2],['',['diary','letter','football'],2]]),
   WR('D. If you buried one thing for a future historian, what would it be? What would it tell them?',[L,L])),
  pg('Topic Test: Learning about the Past (1)','A grown-up reads the instructions and marks the test out of 20.','Check what sources are and how we use them.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['History is the story of the past.',0],['An artefact is made by people.',0],['Archaeologists dig fast with big machines.',1],['A photo can be a source.',0],['A decade is 100 years.',1]],TF),
   BK(['source','artefact','archaeologist','timeline','decade']),
   F('2. Use the words in the box. (5 marks)',['A clue about the past is a {{source}}.','An old pot is an {{artefact}}.','An {{archaeologist}} digs up the past.','A {{timeline}} shows events in order.','A {{decade}} is 10 years.'],1)),
  pg('Topic Test: Learning about the Past (2)','Add up your marks from both pages.','Check what sources tell us and work with dates.',
   MA('3. Match the source to what it tells us. (4 marks)',['an old coin','a clay toy','a diary','a fort'],['people bought and sold','children played','what a person did each day','how people kept safe']),
   SO('4. Old source or new thing? (3 marks)',['old source','new thing'],['an old map','a new phone','a Mughal coin'],[0,1,0]),
   WP('5. Solve. (2 marks)',['A photo is from 1976. In 2026 it is {{50}} years old.','4 trays have 5 beads each. That is {{20}} beads.']),
   WR('6. Name one source in your home. (1 mark)',[L]),
   HOW),
  pg('Word Mat: Learning about the Past','Keep this mat on the table. Read the words together.','Know the key words for studying the past.',
   CN(['scroll','amphora','framed-picture','old-woman'],'<b>objects</b> · <b>writing</b> · <b>photos</b> · <b>buildings</b> · <b>memories</b> · <b>maps</b> · <b>coins</b> · <b>newspapers</b>','Kinds of sources'),
   CN(['pick','paintbrush','memo','classical-building'],'<b>dig</b> carefully · <b>brush</b> off the soil · <b>record</b> where it was found · <b>study</b> it · show it in a <b>museum</b>. Deeper layers are usually older.','How archaeologists work'),
   NO('<b>source</b>: a clue about the past · <b>artefact</b>: an object made by people · <b>historian</b>: a person who studies the past · <b>decade</b>: 10 years · <b>century</b>: 100 years'),
   BK(['past','history','source','artefact','historian','archaeologist','layer','museum','timeline','century']),
   DR('Draw your own timeline with 3 events.',150))]);
});

/* D101: Grade 2 Geography topics 1 to 4. Old pages p1 to p12 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 1: Maps and directions ---- */
 mo(1,'North, South, East, West',
  CN(['compass','sunrise','sunset'],'A <b>compass</b> shows the four main directions: <b>north</b>, <b>east</b>, <b>south</b> and <b>west</b>. On most maps, north is at the <b>top</b>. The sun rises in the east and sets in the west, so if you face the sunrise, north is on your <b>left</b>.','The compass'),
  CH('B. Circle.',[['On a map, north is at the',['top','bottom'],0],['On a map, south is at the',['top','bottom'],1],['If you face north, south is',['behind you','in front of you'],0],['If you face east, west is',['in front of you','behind you'],1]]),
  F('C. Write the direction.',['N = {{north}}','S = {{south}}','E = {{east}}','W = {{west}}'],4));
 mo(2,'Map Key',
  CN(['world-map','round-pushpin','memo'],'A <b>map</b> is a drawing of a place seen from above. Mapmakers use small pictures called <b>symbols</b> to show roads, rivers, schools and more. The <b>key</b> is a box on the map that tells us what each symbol means.','Symbols and keys'),
  CH('B. Which symbol would you use? Circle.',[['a river',['a wavy blue line','a red cross'],0],['a forest',['a black square','green trees'],1],['a railway',['a line with small cross marks','a yellow circle'],0],['a mosque',['a wavy line','a dome shape'],1]]),
  WR('C. Make up a symbol for a cricket ground. Describe it.',[L]));
 mo(3,'Draw a Map',
  CN(['bird','house','world-map'],'A map shows a place from <b>above</b>, the way a bird sees it when it flies overhead. We call this a <b>bird\'s-eye view</b>. From above, a bed looks like a rectangle and a round table looks like a circle.','Bird\'s-eye view'),
  CH('B. What does it look like from above? Circle.',[['a bed',['a rectangle','a triangle'],0],['a round table',['a star','a circle'],1]]));
 addPages(S,'Maps and directions',[
  pg('Maps and Directions Warm-up ★','Start here if this topic is new. Stand up and point to each direction.','Say the four directions and read a simple map.',
   CN(['compass','world-map'],'There are four main <b>directions</b>: <b>north</b>, <b>south</b>, <b>east</b> and <b>west</b>. On a map, <b>north</b> is at the top and <b>south</b> is at the bottom.','Four directions'),
   {t:"map",rows:["deciduous-tree:Tree|bird:Bird|rock:Rock","cat:Cat|house:My home|dog:Dog","bicycle:Bike|soccer-ball:Ball|sunflower:Flower"]},
   CH('A. Use the map. Circle.',[['The bird is ... of my home.',['north','south'],0],['The ball is ... of my home.',['north','south'],1],['The dog is ... of my home.',['east','west'],0],['The cat is ... of my home.',['east','west'],1]])),
  pg('Maps and Directions Challenge ★★★','Read each question on your own first. A grown-up can help.','Use the eight points of the compass and explain how maps help us.',
   CN(['compass'],'Between the four main directions are four more: <b>north-east</b> (NE), <b>south-east</b> (SE), <b>south-west</b> (SW) and <b>north-west</b> (NW). Together they make the <b>eight points</b> of the compass.','Eight points'),
   CH('A. True or false? Circle.',[['North-east is between north and east.',0],['The opposite of north-west is south-east.',0],['The sun rises in the west.',1],['If you face north, east is on your right.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "If I turn around, north turns around too."',1],['Hina says: "The key tells us what the symbols mean."',0],['Omar says: "The opposite of south-west is north-east."',0]],YN),
   F('C. Write the opposite direction.',['north and {{south}}','east and {{west}}','north-east and {{south-west}}','south-east and {{north-west}}'],2),
   WR('D. Your friend is lost in a big park. Write two ways a map could help.',[L,L])),
  pg('Topic Test: Maps and Directions (1)','A grown-up reads the instructions and marks the test out of 20.','Check directions, keys and symbols.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['On most maps, north is at the top.',0],['The sun sets in the east.',1],['A key tells us what symbols mean.',0],['A map shows a place from above.',0],['The opposite of east is north.',1]],TF),
   BK(['compass','symbol','key','bird\'s-eye','south']),
   F('2. Use the words in the box. (5 marks)',['A {{compass}} shows directions.','The opposite of north is {{south}}.','A small picture on a map is a {{symbol}}.','The {{key}} explains the symbols.','A view from above is a {{bird\'s-eye}} view.'],1)),
  pg('Topic Test: Maps and Directions (2)','Add up your marks from both pages. North is at the top of the map.','Check reading a map and its key.',
   {t:"map",rows:["mosque:Mosque|school:School|hospital:Hospital","national-park:Park|house:My home|convenience-store:Shop","post-office:Post office|bus-stop:Bus stop|bread:Bakery"]},
   F('3. Use the map. Write north, south, east or west. (6 marks)',['The School is {{north}} of my home.','The Bus stop is {{south}} of my home.','The Shop is {{east}} of my home.','The Park is {{west}} of my home.','The Mosque is {{west}} of the School.','The Bakery is {{east}} of the Bus stop.'],2),
   F('4. Which corner is it in? (4 marks)',['Mosque: {{north-west}}','Hospital: {{north-east}}','Post office: {{south-west}}','Bakery: {{south-east}}'],2),
   HOW),
  pg('Word Mat: Maps and Directions','Keep this mat on the table. Read the words together.','Know the key words for maps and directions.',
   CN(['compass','sunrise','sunset'],'<b>N</b> north · <b>E</b> east · <b>S</b> south · <b>W</b> west · the sun rises in the <b>east</b> and sets in the <b>west</b>','Directions'),
   CN(['world-map','round-pushpin','bird'],'<b>map</b>: a drawing of a place from above · <b>symbol</b>: a small picture on a map · <b>key</b>: explains the symbols · <b>bird\'s-eye view</b>: looking down from above','Maps'),
   NO('Eight points, going clockwise: N, NE, E, SE, S, SW, W, NW. Remember N, E, S, W with: <b>Naughty Elephants Squirt Water</b>.'),
   BK(['north','south','east','west','compass','map','key','symbol','direction','bird\'s-eye view']),
   DR('Draw a compass rose with all eight points.',150))]);

 /* ---- Topic 2: Continents and oceans ---- */
 mo(4,'Seven Continents',
  CN(['globe-showing-asia-australia','globe-showing-europe-africa','globe-showing-americas'],'The Earth has seven big pieces of land called <b>continents</b>. From biggest to smallest they are <b>Asia</b>, <b>Africa</b>, <b>North America</b>, <b>South America</b>, <b>Antarctica</b>, <b>Europe</b> and <b>Australia</b>. Pakistan is in <b>Asia</b>.','Continents'),
  MA('B. Match the country to its continent.',['Pakistan','Egypt','Brazil','Canada'],['Asia','Africa','South America','North America']),
  CH('C. True or false? Circle.',[['Australia is the smallest continent.',0],['Antarctica is the hottest continent.',1]],TF));
 mo(5,'Five Oceans',
  CN(['water-wave','spouting-whale','ship'],'An <b>ocean</b> is a huge area of salty water. There are five: the <b>Pacific</b> (the biggest), <b>Atlantic</b>, <b>Indian</b>, <b>Southern</b> and <b>Arctic</b> (the smallest). Water covers about <b>seven</b> out of every ten parts of the Earth.','Oceans'),
  F('B. Fill in.',['The smallest ocean is the {{Arctic}} Ocean.','The Arabian Sea is part of the {{Indian}} Ocean.','The ocean around Antarctica is the {{Southern}} Ocean.'],1));
 mo(6,'Animals Around the World',
  CN(['polar-bear','camel','monkey','parrot'],'Animals live where they find the right <b>food</b> and <b>weather</b>. Thick fur keeps <b>polar bears</b> warm near the icy Arctic. <b>Camels</b> can walk for days across hot deserts. <b>Monkeys</b> and <b>parrots</b> live in warm, wet <b>rainforests</b>.','Animal homes'),
  FP('B. Fill in.',[['giraffe','Giraffes eat leaves from tall trees in {{Africa}}.'],['tiger','Tigers hunt in the forests of {{Asia}}.'],['spouting-whale','Blue whales swim in the {{oceans}}.'],['eagle','The bald eagle lives in North {{America}}.']],2),
  WR('C. Choose one animal. Why does it live where it does?',[L]));
 addPages(S,'Continents and oceans',[
  pg('Continents and Oceans Warm-up ★','Start here if this topic is new. Spin a globe or look at a world map.','Say what a continent and an ocean are.',
   CN(['globe-showing-asia-australia','water-wave'],'Our Earth is shaped like a ball. The big pieces of <b>land</b> are called <b>continents</b>. The big areas of <b>water</b> are called <b>oceans</b>. There are <b>7</b> continents and <b>5</b> oceans.','Land and water'),
   CP('A. Land or water? Circle.',[['mountain','a mountain',0],['water-wave','an ocean',1],['desert','a desert',0],['spouting-whale','where whales swim',1],['national-park','a forest',0],['sailboat','a sea',1]],['land','water']),
   BK(['seven','five','Asia','Pacific']),
   F('B. Use the words in the box.',['There are {{seven}} continents.','There are {{five}} oceans.','Pakistan is in {{Asia}}.','The biggest ocean is the {{Pacific}}.'],1),
   DR('C. Draw the Earth. Colour the land green and the water blue.',35)),
  pg('Continents and Oceans Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare continents and oceans and explain your thinking.',
   CH('A. True or false? Circle.',[['Asia is the biggest continent.',0],['Europe is bigger than Africa.',1],['The Pacific is bigger than the Arctic.',0],['Antarctica is covered in ice.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "Pakistan is a continent."',1],['Bilal says: "The Indian Ocean is south of Pakistan."',0],['Zara says: "Penguins live at the North Pole."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Asia','Africa','Pacific'],2],['',['Atlantic','Europe','Arctic'],1],['',['Pakistan','China','Antarctica'],2]]),
   WP('D. Solve.',['There are 7 continents and 5 oceans. That makes {{12}} in all.','A ship sailed on 2 oceans in May and 3 in June. It sailed on {{5}} oceans.'])),
  pg('Topic Test: Continents and Oceans (1)','A grown-up reads the instructions and marks the test out of 20.','Check the continents and oceans.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['There are seven continents.',0],['Pakistan is in Africa.',1],['The Pacific is the biggest ocean.',0],['Antarctica is very cold.',0],['An ocean is a big piece of land.',1]],TF),
   BK(['Asia','Australia','Arctic','Indian','Africa']),
   F('2. Use the words in the box. (5 marks)',['The biggest continent is {{Asia}}.','The smallest continent is {{Australia}}.','The smallest ocean is the {{Arctic}} Ocean.','The ocean south of Pakistan is the {{Indian}} Ocean.','Lions and giraffes live in {{Africa}}.'],1)),
  pg('Topic Test: Continents and Oceans (2)','Add up your marks from both pages.','Check animals, continents and oceans.',
   MA('3. Match the animal to its home. (4 marks)',['kangaroo','penguin','panda','llama'],['Australia','Antarctica','Asia','South America']),
   SO('4. Continent or ocean? Sort. (4 marks)',['continent','ocean'],['Europe','Atlantic','South America','Southern'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['Sara has been to 2 continents. There are 7. She has {{5}} more to visit.','A whale swam in 3 oceans. There are {{2}} oceans it has not swum in.']),
   WR('Name one continent and one ocean you know well.',[L]),
   HOW),
  pg('Word Mat: Continents and Oceans','Keep this mat on the table. Read the words together.','Know the names of the continents and oceans.',
   CN(['globe-showing-asia-australia','globe-showing-europe-africa','globe-showing-americas'],'<b>7 continents</b>, biggest to smallest: Asia, Africa, North America, South America, Antarctica, Europe, Australia','Continents'),
   CN(['water-wave','spouting-whale','ship'],'<b>5 oceans</b>: Pacific, Atlantic, Indian, Southern, Arctic · the <b>Arabian Sea</b> by Karachi is part of the Indian Ocean','Oceans'),
   NO('<b>globe</b>: a round model of the Earth · <b>world map</b>: a flat picture of the Earth · <b>equator</b>: an imaginary line round the middle of the Earth, where it is hot'),
   BK(['continent','ocean','Asia','Africa','Europe','Antarctica','Pacific','Atlantic','globe','equator']),
   DR('Draw one animal and write the continent it lives on.',170))]);

 /* ---- Topic 3: Provinces of Pakistan ---- */
 mo(7,'Our Provinces',
  CN(['world-map','mountain','water-wave'],'Pakistan has four <b>provinces</b>: <b>Punjab</b>, <b>Sindh</b>, <b>Khyber Pakhtunkhwa</b> and <b>Balochistan</b>. Each has its own capital city. <b>Gilgit-Baltistan</b> in the far north has very high mountains, and <b>Islamabad</b> is the capital of the whole country.','Parts of Pakistan'),
  MA('B. Match the place to its province.',['Multan','Hyderabad','Swat','Gwadar'],['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan']));
 mo(8,'Pakistan Facts',
  CN(['snow-capped-mountain','water-wave','desert'],'Pakistan has many kinds of land. In the <b>north</b> are high, snowy mountains like <b>K2</b>, the second highest mountain in the world. The <b>Indus River</b> flows from the north all the way south to the <b>Arabian Sea</b>. The <b>Thar Desert</b> is in Sindh, and Balochistan has dry hills and a long coast.','The land of Pakistan'),
  FP('B. Fill in.',[['snow-capped-mountain','{{K2}} is the highest mountain in Pakistan.'],['water-wave','The longest river is the {{Indus}}.'],['desert','The {{Thar}} Desert is in Sindh.'],['ship','{{Gwadar}} is a port in Balochistan.']],2),
  CH('C. True or false? Circle.',[['Punjab has the most people.',0],['Balochistan has no coast.',1],['The Indus flows into the Arabian Sea.',0]],TF));
 mo(9,'Map of Pakistan',
  CN(['compass','world-map'],'On a map of Pakistan, <b>Gilgit-Baltistan</b> is in the far <b>north</b> and <b>Khyber Pakhtunkhwa</b> is in the <b>north-west</b>. <b>Punjab</b> is in the <b>east</b>, <b>Balochistan</b> is in the <b>west</b> and <b>Sindh</b> is in the <b>south</b>, next to the sea.','Where is each province?'),
  CH('B. Circle.',[['Sindh is in the',['north','south'],1],['Balochistan is in the',['east','west'],1]]));
 addPages(S,'Provinces of Pakistan',[
  pg('Provinces of Pakistan Warm-up ★','Start here if this topic is new. Look at a map of Pakistan together.','Name the four provinces of Pakistan.',
   CN(['world-map','house'],'Pakistan is our country. It is made of parts called <b>provinces</b>. There are four: <b>Punjab</b>, <b>Sindh</b>, <b>Khyber Pakhtunkhwa</b> and <b>Balochistan</b>.','Our country'),
   BK(['Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan']),
   F('A. Use the words in the box.',['Lahore is in {{Punjab}}.','Karachi is in {{Sindh}}.','Peshawar is in {{Khyber Pakhtunkhwa}}.','Quetta is in {{Balochistan}}.'],1),
   CP('B. Is it in Pakistan? Circle yes or no.',[['snow-capped-mountain','K2',0],['water-wave','the Indus River',0],['kangaroo','wild kangaroos',1],['mosque','Badshahi Mosque',0],['camel','camels in the Thar',0],['penguin','wild penguins',1]],YN)),
  pg('Provinces of Pakistan Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare the provinces and explain your thinking.',
   CH('A. True or false? Circle.',[['Balochistan is the biggest province by area.',0],['Sindh has more people than Punjab.',1],['Gilgit-Baltistan has some of the highest mountains in the world.',0],['Islamabad is in Sindh.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Quetta is the capital of Punjab."',1],['Hina says: "The Indus flows from the mountains to the sea."',0],['Omar says: "Karachi is next to the sea."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Lahore','Multan','Quetta'],2],['',['Punjab','Sindh','Karachi'],2]]),
   WP('D. Solve.',['Pakistan has 4 provinces. Ali has visited 3. He has {{1}} left to visit.','A bus drove 120 km on Monday and 80 km on Tuesday. It drove {{200}} km.'])),
  pg('Topic Test: Provinces of Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check the provinces and their capitals.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Pakistan has four provinces.',0],['Peshawar is the capital of Sindh.',1],['Balochistan has a sea coast.',0],['K2 is in Gilgit-Baltistan.',0],['Punjab is the smallest province.',1]],TF),
   BK(['Lahore','Karachi','Peshawar','Quetta','Islamabad']),
   F('2. Write the capital. Use the words in the box. (5 marks)',['Punjab: {{Lahore}}','Sindh: {{Karachi}}','Khyber Pakhtunkhwa: {{Peshawar}}','Balochistan: {{Quetta}}','Pakistan: {{Islamabad}}'],1)),
  pg('Topic Test: Provinces of Pakistan (2)','Add up your marks from both pages.','Check the land of Pakistan.',
   MA('3. Match. (4 marks)',['K2','Indus','Thar','Gwadar'],['a high mountain','a long river','a desert','a port']),
   SO('4. North or south? Sort. (4 marks)',['north','south'],['Gilgit-Baltistan','Sindh','Swat','Karachi'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['Ali saw 3 forts in Punjab and 4 in Sindh. He saw {{7}} forts.','Sara coloured 2 provinces green and 2 yellow. She coloured {{4}} provinces.']),
   HOW),
  pg('Word Mat: Provinces of Pakistan','Keep this mat on the table. Read the words together.','Know the provinces, capitals and land of Pakistan.',
   CN(['world-map','classical-building'],'<b>Punjab</b>: Lahore · <b>Sindh</b>: Karachi · <b>Khyber Pakhtunkhwa</b>: Peshawar · <b>Balochistan</b>: Quetta · <b>Islamabad</b>: capital of Pakistan','Provinces and capitals'),
   CN(['snow-capped-mountain','water-wave','desert'],'<b>K2</b>: highest mountain in Pakistan · <b>Indus</b>: longest river · <b>Thar</b>: a desert in Sindh · <b>Arabian Sea</b>: the sea to the south','Land and water'),
   NO('Pakistan also has <b>Gilgit-Baltistan</b> (capital Gilgit) and <b>Azad Jammu and Kashmir</b> (capital Muzaffarabad). <b>Balochistan</b> is the biggest province and <b>Punjab</b> has the most people.'),
   BK(['province','capital','Punjab','Sindh','Khyber Pakhtunkhwa','Balochistan','K2','Indus','desert','coast']),
   DR('Draw a mountain, a river and a desert.',145))]);

 /* ---- Topic 4: Cities and landmarks ---- */
 mo(10,'Which City?',
  CN(['mosque','castle','classical-building'],'A <b>landmark</b> is a famous building or place that helps people know where they are. <b>Faisal Mosque</b> sits below the Margalla Hills in Islamabad. <b>Badshahi Mosque</b> and <b>Lahore Fort</b> are in Lahore. <b>Mazar-e-Quaid</b>, where Quaid-e-Azam is buried, is in Karachi.','Landmarks'),
  FP('B. Fill in.',[['mosque','{{Faisal}} Mosque is in Islamabad.'],['castle','Lahore {{Fort}} is next to Badshahi Mosque.'],['classical-building','Mazar-e-{{Quaid}} is in Karachi.'],['triangular-flag','Minar-e-{{Pakistan}} is in Lahore.']],2));
 mo(11,'Capital Cities',
  CN(['classical-building','office-building'],'A <b>capital</b> is the city where the country\'s leaders meet and make decisions. <b>Karachi</b> was Pakistan\'s first capital. In the 1960s the capital moved to the new city of <b>Islamabad</b>. Each province also has its own capital.','What is a capital?'),
  CH('B. Circle.',[['Pakistan\'s first capital was',['Karachi','Quetta'],0],['Today the capital is',['Lahore','Islamabad'],1],['Parliament House is in',['Islamabad','Peshawar'],0]]),
  WR('C. What is the capital of your province?',[L]));
 mo(12,'Port City',
  CN(['ship','anchor','cityscape'],'A <b>port</b> is a place where ships load and unload goods. <b>Karachi</b> is Pakistan\'s biggest city and its busiest port, on the <b>Arabian Sea</b>. <b>Gwadar</b> in Balochistan is a newer port. Ships bring in oil and machines, and carry out rice, cotton cloth and fruit.','Port cities'),
  MA('B. Match the city to what it is known for.',['Sialkot','Faisalabad','Multan','Murree'],['footballs and sports goods','cloth mills','mangoes and old shrines','cool hills and snow'])
  );
 addPages(S,'Cities and landmarks',[
  pg('Cities and Landmarks Warm-up ★','Start here if this topic is new. Talk about a city you have visited.','Say what a city is and name some cities of Pakistan.',
   CN(['cityscape','mosque'],'A <b>city</b> is a big town with lots of people, roads and buildings. Pakistan has many cities. <b>Karachi</b> is the biggest. <b>Islamabad</b> is the capital.','Cities'),
   CP('A. City or village? Circle.',[['office-building','tall office buildings',0],['tractor','fields and tractors',1],['bus','busy buses',0],['hut','a few small homes',1],['motorway','big roads',0],['cow','cows in a field',1]],['city','village']),
   BK(['Karachi','Islamabad','Lahore','sea']),
   F('B. Use the words in the box.',['The biggest city is {{Karachi}}.','The capital is {{Islamabad}}.','Badshahi Mosque is in {{Lahore}}.','Karachi is next to the {{sea}}.'],1),
   DR('C. Draw a famous building in your city.',40)),
  pg('Cities and Landmarks Challenge ★★★','Read each question on your own first. A grown-up can help.','Use facts about cities to reason and solve problems.',
   CH('A. True or false? Circle.',[['Karachi was Pakistan\'s first capital.',0],['Faisal Mosque is in Lahore.',1],['Gwadar is a port in Balochistan.',0],['Sialkot is famous for making footballs.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "Mazar-e-Quaid is in Islamabad."',1],['Bilal says: "Lahore is called the city of gardens."',0],['Zara says: "Quetta is the capital of Balochistan."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Lahore','Multan','Gwadar'],2],['',['Faisal Mosque','Badshahi Mosque','K2'],2]]),
   WP('D. Solve.',['A museum opens at 9 o\'clock and closes at 5 o\'clock. It is open for {{8}} hours.'])),
  pg('Topic Test: Cities and Landmarks (1)','A grown-up reads the instructions and marks the test out of 20.','Check cities, capitals and landmarks.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Islamabad is the capital of Pakistan.',0],['Mazar-e-Quaid is in Karachi.',0],['Karachi is a small village.',1],['Badshahi Mosque is in Lahore.',0],['Quetta is next to the sea.',1]],TF),
   BK(['Peshawar','Quetta','port','landmark','Faisal']),
   F('2. Use the words in the box. (5 marks)',['A famous building or place is a {{landmark}}.','A {{port}} is where ships load goods.','{{Faisal}} Mosque is in Islamabad.','Qissa Khwani Bazaar is in {{Peshawar}}.','{{Quetta}} is the capital of Balochistan.'],1)),
  pg('Topic Test: Cities and Landmarks (2)','Add up your marks from both pages.','Check landmarks and port cities.',
   MA('3. Match the landmark to its city. (4 marks)',['Minar-e-Pakistan','Mazar-e-Quaid','Faisal Mosque','Ziarat Residency'],['Lahore','Karachi','Islamabad','Ziarat']),
   SO('4. Port or not a port? Sort. (4 marks)',['port','not a port'],['Karachi','Islamabad','Gwadar','Quetta'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['A tour bus visited 4 landmarks in Lahore and 3 in Islamabad. It visited {{7}} landmarks.','A ship had 40 boxes. It unloaded 15. {{25}} boxes were left.']),
   HOW),
  pg('Word Mat: Cities and Landmarks','Keep this mat on the table. Read the words together.','Know the key words and famous places of Pakistan\'s cities.',
   CN(['cityscape','ship','anchor'],'<b>city</b>: a big town · <b>capital</b>: where leaders meet · <b>port</b>: where ships load and unload · <b>landmark</b>: a famous place','City words'),
   CN(['mosque','castle','classical-building'],'<b>Islamabad</b>: Faisal Mosque · <b>Lahore</b>: Badshahi Mosque, Lahore Fort, Minar-e-Pakistan · <b>Karachi</b>: Mazar-e-Quaid · <b>Peshawar</b>: Qissa Khwani Bazaar · <b>Ziarat</b>: Ziarat Residency','Landmarks'),
   NO('<b>Sialkot</b>: footballs · <b>Faisalabad</b>: cloth mills · <b>Multan</b>: mangoes · <b>Murree</b>: cool hills · <b>Gwadar</b>: a new port'),
   BK(['city','capital','port','landmark','mosque','fort','museum','bazaar','harbour','monument']),
   DR('Draw a postcard of your favourite landmark.',150))]);
});

/* D102: Grade 2 Geography topics 5 to 8. Old pages p13 to p24 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 5: Seasons in Pakistan ---- */
 mo(13,'Four Seasons',
  CN(['cherry-blossom','sun','cloud-with-rain','fallen-leaf','snowflake'],'Many countries have four seasons: <b>spring</b>, <b>summer</b>, <b>autumn</b> and <b>winter</b>. Pakistan also has a rainy season called the <b>monsoon</b>, in July, August and September. The seasons come round in the same order every year.','The seasons'),
  CH('B. Circle.',[['Flowers bloom in',['spring','autumn'],0],['Leaves fall from the trees in',['spring','autumn'],1],['The coldest months are',['December and January','June and July'],0],['Heavy rain comes in the',['monsoon','winter'],0]]));
 mo(14,'What Do We Wear?',
  CN(['t-shirt','coat','scarf','umbrella'],'We dress for the weather. In <b>summer</b> we wear light cotton clothes and drink lots of water. In <b>winter</b> we wear sweaters, shawls and socks to keep warm. In the <b>monsoon</b> we carry an umbrella.','Dressing for the weather'),
  CP('B. Summer or winter? Circle.',[['scarf','a woolly scarf',1],['sunglasses','sunglasses and a cap',0],['gloves','warm gloves',1],['watermelon','cold watermelon',0],['hot-beverage','a hot drink',1],['thong-sandal','light sandals',0]],['summer','winter']));
 mo(15,'Hot and Cold Places',
  CN(['hot-face','snow-capped-mountain','beach-with-umbrella'],'Weather is not the same all over Pakistan. Places on the flat <b>plains</b>, like <b>Jacobabad</b> in Sindh, get very hot in summer. Places high in the <b>mountains</b>, like <b>Skardu</b> and <b>Gilgit</b>, are cold and get snow in winter. <b>Karachi</b> is by the sea, so its winters are mild.','Different places, different weather'),
  CH('B. Circle.',[['Snow falls in winter in',['Skardu','Karachi'],0],['A very hot place in summer is',['Jacobabad','Murree'],0],['Places high up in the mountains are',['cooler','hotter'],0],['Thick fog covers Punjab in',['winter','summer'],0]]),
  CH('C. True or false? Circle.',[['It is the same weather all over Pakistan.',1],['Murree is cooler than Lahore in summer.',0]],TF));
 addPages(S,'Seasons in Pakistan',[
  pg('Seasons in Pakistan Warm-up ★','Start here if this topic is new. Look out of the window and talk about the weather today.','Name the seasons and say what the weather is like.',
   CN(['sun','snowflake'],'The weather changes through the year. <b>Summer</b> is the hot season. <b>Winter</b> is the cold season. In <b>spring</b> flowers bloom and in <b>autumn</b> leaves fall.','Hot and cold'),
   CP('A. Hot or cold? Circle.',[['sun','a sunny June day',0],['snowman','making a snowman',1],['soft-ice-cream','eating ice cream outside',0],['coat','wearing a thick coat',1],['beach-with-umbrella','a day at the beach',0],['snowflake','snow on the hills',1]],['hot','cold']),
   BK(['summer','winter','spring','umbrella']),
   F('B. Use the words in the box.',['The hot season is {{summer}}.','The cold season is {{winter}}.','Flowers bloom in {{spring}}.','In the rain we use an {{umbrella}}.'],1),
   ),
  pg('Seasons in Pakistan Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain how the seasons and weather change across Pakistan.',
   CH('A. True or false? Circle.',[['In Pakistan, July is a cold month.',1],['The monsoon winds bring rain from the sea.',0],['It snows in Karachi every winter.',1],['Days are longer in summer than in winter.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Mangoes are a winter fruit."',1],['Hina says: "Winter comes after autumn."',0],['Omar says: "It is cooler high up in the mountains."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['sweater','shawl','sunglasses'],2],['',['snow','fog','heatwave'],2],['',['December','January','June'],2]]),
   WP('D. Solve.',['It was 45 degrees in Jacobabad and 25 degrees in Murree. Jacobabad was {{20}} degrees hotter.','It rained on 6 days in July and 9 days in August. It rained on {{15}} days.'])),
  pg('Topic Test: Seasons in Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check the seasons and the weather in each.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Summer is the hottest season.',0],['Leaves fall in spring.',1],['The monsoon brings heavy rain.',0],['Snow falls in the northern mountains.',0],['Winter comes in June.',1]],TF),
   BK(['monsoon','autumn','Jacobabad','fog','spring']),
   F('2. Use the words in the box. (5 marks)',['Flowers bloom in {{spring}}.','Leaves fall in {{autumn}}.','The rainy season is the {{monsoon}}.','{{Jacobabad}} is one of the hottest places.','In winter, thick {{fog}} can cover Punjab.'],1)),
  pg('Topic Test: Seasons in Pakistan (2)','Add up your marks from both pages.','Check months, clothes and weather.',
   MA('3. Match the season to its months. (4 marks)',['summer','monsoon','winter','spring'],['May and June','July to September','December to February','March and April']),
   SO('4. Summer or winter? Sort. (4 marks)',['summer','winter'],['mangoes','shawls','fans on','hot soup'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['Sara wore her sweater for 3 days, then her coat for 4 days. That is {{7}} cold days.','Winter has 3 months: December, January and February. Summer has 2: May and June. Winter is {{1}} month longer.']),
   HOW),
  pg('Word Mat: Seasons in Pakistan','Keep this mat on the table. Read the words together.','Know the seasons, their months and weather words.',
   CN(['cherry-blossom','sun','cloud-with-rain','fallen-leaf','snowflake'],'<b>spring</b>: March, April · <b>summer</b>: May, June · <b>monsoon</b>: July to September · <b>autumn</b>: October, November · <b>winter</b>: December to February','Seasons in Pakistan'),
   CN(['thermometer','fog','cloud-with-lightning'],'<b>hot</b> · <b>cold</b> · <b>mild</b>: not too hot, not too cold · <b>fog</b>: a cloud near the ground · <b>heatwave</b>: many very hot days · <b>thunderstorm</b>: rain with thunder','Weather words'),
   NO('<b>Hot places</b>: Jacobabad, Sibi, Multan · <b>Cold places</b>: Skardu, Gilgit, Quetta, Murree · <b>Mild by the sea</b>: Karachi, Gwadar'),
   BK(['season','summer','winter','spring','autumn','monsoon','weather','fog','snow','umbrella']),
   DR('Draw one tree in each season: spring, summer, autumn, winter.',150))]);

 /* ---- Topic 6: Land and water ---- */
 mo(16,'Land or Water?',
  CN(['mountain','desert','water-wave'],'The Earth has many shapes of land called <b>landforms</b>: mountains, hills, valleys, plains, deserts and islands. It also has many kinds of <b>water</b>: rivers, lakes, seas and oceans. Most of the Earth is covered by water.','Land and water'),
  CH('B. Circle.',[['Sea water is',['salty','not salty'],0],['A river flows',['downhill','uphill'],0],['A hill is',['lower than a mountain','higher than a mountain'],0],['A desert is',['dry','wet'],0]]));
 mo(17,'Match the Meaning',
  CN(['palm-tree','water-wave','tractor'],'An <b>island</b> is land with water all around it. A <b>lake</b> is water with land all around it. A <b>plain</b> is wide, flat land, good for farms. The <b>coast</b> is where the land meets the sea.','More landforms'),
  MA('B. Match the word to its meaning.',['lake','plain','coast','river'],['water with land all around','wide, flat land','where land meets the sea','water flowing to the sea']),
  CH('C. Island or lake? Circle.',[['Land with water all around it.',0],['Water with land all around it.',1]],['island','lake']));
 mo(18,'In Pakistan',
  CN(['snow-capped-mountain','tractor','water-wave'],'Pakistan has every kind of landform. The <b>Karakoram</b> and <b>Himalaya</b> mountains are in the north. The flat <b>Indus plain</b> covers much of Punjab and Sindh. <b>Manchar Lake</b> in Sindh is one of our biggest lakes. <b>Astola</b> is an island off the coast of Balochistan.','Landforms of Pakistan'),
  MA('B. Match the place to its landform.',['Hunza','Cholistan','Manchar','Astola'],['a valley','a desert','a lake','an island']),
  CH('C. True or false? Circle.',[['The Indus plain is flat land.',0],['Pakistan has no sea coast.',1]],TF));
 addPages(S,'Land and water',[
  pg('Land and Water Warm-up ★','Start here if this topic is new. Make a mountain and a lake with sand or playdough.','Say if a place is land or water.',
   CN(['mountain','water-wave'],'Some parts of the Earth are <b>land</b>, like mountains and deserts. Some parts are <b>water</b>, like rivers and the sea. We walk on land. Fish swim in water.','Land or water'),
   CP('A. Land or water? Circle.',[['desert','sand dunes',0],['fish','where fish swim',1],['mountain','a high hill',0],['sailboat','where boats sail',1],['tractor','a farm field',0],['spouting-whale','where whales live',1]],['land','water']),
   BK(['mountain','river','desert','sea']),
   F('B. Use the words in the box.',['A very high hill is a {{mountain}}.','Water that flows is a {{river}}.','Dry, sandy land is a {{desert}}.','Salty water by Karachi is the {{sea}}.'],1),
   ),
  pg('Land and Water Challenge ★★★','Read each question on your own first. A grown-up can help.','Compare landforms and explain your thinking.',
   CH('A. True or false? Circle.',[['A valley is low land between hills.',0],['Lake water always tastes salty.',1],['Rivers flow from high land to low land.',0],['An island has water all around it.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "A desert gets lots of rain."',1],['Bilal says: "Farms are easy to make on flat plains."',0],['Zara says: "A lake is land with water all around."',1]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['river','lake','desert'],2],['',['mountain','hill','sea'],2],['',['K2','Indus','Nanga Parbat'],1]]),
   WP('D. Solve.',['A map shows 4 lakes and 3 rivers. That is {{7}} kinds of water in all.','A boat went 12 km down a river and 8 km back. It went {{20}} km.'])),
  pg('Topic Test: Land and Water (1)','A grown-up reads the instructions and marks the test out of 20.','Check landforms and kinds of water.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['A desert is dry land.',0],['Sea water is salty.',0],['A valley is very high land.',1],['K2 is a river.',1],['A lake has land all around it.',0]],TF),
   BK(['island','plain','valley','coast','mountain']),
   F('2. Use the words in the box. (5 marks)',['Land with water all around is an {{island}}.','Wide, flat land is a {{plain}}.','Low land between hills is a {{valley}}.','Where land meets the sea is the {{coast}}.','Very high land is a {{mountain}}.'],1)),
  pg('Topic Test: Land and Water (2)','Add up your marks from both pages.','Check landforms in Pakistan.',
   MA('3. Match. (4 marks)',['K2','Thar','Indus','Manchar'],['a mountain','a desert','a river','a lake']),
   SO('4. Land or water? Sort. (4 marks)',['land','water'],['plain','sea','valley','lake'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['Ali saw 5 hills and 3 mountains. He saw {{8}} in all.','A desert had 10 camels. 4 walked away. {{6}} camels were left.']),
   WR('Which landform would you like to visit? Write why.',[L]),
   HOW),
  pg('Word Mat: Land and Water','Keep this mat on the table. Read the words together.','Know the words for landforms and water.',
   CN(['snow-capped-mountain','national-park','desert','palm-tree'],'<b>mountain</b>: very high land · <b>hill</b>: lower than a mountain · <b>valley</b>: low land between hills · <b>plain</b>: wide, flat land · <b>desert</b>: dry land · <b>island</b>: land with water all around','Land'),
   CN(['water-wave','canoe','sailboat'],'<b>river</b>: water that flows to the sea · <b>lake</b>: water with land all around · <b>sea</b> and <b>ocean</b>: big areas of salty water · <b>coast</b>: where land meets the sea','Water'),
   NO('<b>In Pakistan</b>: K2 (mountain) · Hunza and Swat (valleys) · Thar and Cholistan (deserts) · Indus (river) · Manchar and Keenjhar (lakes) · Astola (island) · Arabian Sea (sea)'),
   BK(['landform','mountain','hill','valley','plain','desert','island','river','lake','coast']),
   DR('Draw an island in a lake. Label them.',150))]);

 /* ---- Topic 7: Globes and maps ---- */
 mo(19,'Globe Words',
  CN(['globe-with-meridians','globe-showing-asia-australia'],'A <b>globe</b> is a round model of the Earth. It shows land and water in their true shapes. The <b>equator</b> divides the Earth into two halves: the <b>northern</b> half and the <b>southern</b> half. Pakistan is in the <b>northern</b> half.','The globe'),
  CH('B. Circle.',[['A globe is shaped like a',['ball','box'],0],['The equator goes round the',['middle','top'],0],['Pakistan is in the',['northern half','southern half'],0],['The North Pole is very',['cold','hot'],0]]),
  F('C. Write the opposite.',['North Pole and {{South Pole}}','northern half and {{southern half}}'],2));
 mo(20,'Map Symbols',
  CN(['world-map','round-pushpin','memo'],'A <b>map</b> is a flat drawing of a place. Maps use <b>colours</b> as well as symbols: <b>blue</b> for water, <b>green</b> for low land and forests, <b>brown</b> for hills and mountains, and <b>white</b> for snow and ice.','Map colours'),
  CH('B. What colour on a map? Circle.',[['the sea',['blue','brown'],0],['high mountains',['blue','brown'],1],['a forest',['green','white'],0],['ice at the poles',['green','white'],1]]),
  WR('C. Make up a symbol for a school. Describe it.',[L]));
 mo(21,'Hot or Cold?',
  CN(['sun','globe-with-meridians','snowflake'],'Places near the <b>equator</b> get strong sunshine all year, so they are hot. Places near the <b>North Pole</b> and <b>South Pole</b> get weak sunshine, so they are icy cold. Pakistan is between the equator and the North Pole, so it has hot summers and cold winters.','Why hot, why cold?'),
  CP('B. Where does it live? Circle.',[['polar-bear','a polar bear',1],['parrot','a parrot in a rainforest',0],['penguin','an emperor penguin',1],['monkey','a monkey in a rainforest',0]],['near the equator','near a pole']),
  CH('C. True or false? Circle.',[['It is hot all year near the equator.',0],['The South Pole is covered in ice.',0],['Pakistan is on the equator.',1],['Rainforests grow near the poles.',1]],TF));
 addPages(S,'Globes and maps',[
  pg('Globes and Maps Warm-up ★','Start here if this topic is new. Hold a ball and a sheet of paper: which is like a globe and which is like a map?','Say what a globe and a map are.',
   CN(['globe-showing-asia-australia','world-map'],'A <b>globe</b> is round like a ball. A <b>map</b> is flat like a page. Both show the land and the water of the Earth. <b>Blue</b> shows water.','Globe and map'),
   CP('A. Round or flat? Circle.',[['globe-showing-europe-africa','a globe',0],['world-map','a map on the wall',1],['soccer-ball','a football',0],['open-book','a page in a book',1],['basketball','a basketball',0],['framed-picture','a picture',1]],['round','flat']),
   BK(['globe','map','blue','Pakistan']),
   F('B. Use the words in the box.',['A round model of the Earth is a {{globe}}.','A flat drawing of a place is a {{map}}.','Water is coloured {{blue}}.','Find {{Pakistan}} on the globe!'],1),
   DR('C. Draw a globe. Colour the water blue.',40)),
  pg('Globes and Maps Challenge ★★★','Read each question on your own first. A grown-up can help.','Use globe and map ideas to reason and solve problems.',
   CH('A. True or false? Circle.',[['A globe shows the true shapes of the land.',0],['The equator is a real line painted on the ground.',1],['A book of maps is called an atlas.',0],['Pakistan is in the southern half of the Earth.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "The North Pole is near the equator."',1],['Hina says: "A map is easy to fold and carry."',0],['Omar says: "Brown on a map shows hills and mountains."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['globe','ball','map'],2],['',['North Pole','South Pole','equator'],2]]),
   WP('D. Solve. On this map, 1 cm stands for 10 km.',['2 cm on the map is {{20}} km.','5 cm on the map is {{50}} km.']),
   WR('E. Would you take a globe or a map on a trip? Write why.',[L])),
  pg('Topic Test: Globes and Maps (1)','A grown-up reads the instructions and marks the test out of 20.','Check globe and map words.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['A globe is round.',0],['A map is round like a ball.',1],['The equator goes round the middle of the Earth.',0],['The poles are very hot.',1],['Blue on a map shows water.',0]],TF),
   BK(['atlas','equator','globe','key','South']),
   F('2. Use the words in the box. (5 marks)',['A round model of the Earth is a {{globe}}.','The {{equator}} goes round the middle.','The {{South}} Pole is at the bottom of the globe.','A book of maps is an {{atlas}}.','The {{key}} tells us what map symbols mean.'],1)),
  pg('Topic Test: Globes and Maps (2)','Add up your marks from both pages.','Check map colours, hot and cold places.',
   MA('3. Match the colour to what it shows. (4 marks)',['blue','green','brown','white'],['water','forests and low land','hills and mountains','snow and ice']),
   SO('4. Hot or cold? Sort. (4 marks)',['hot','cold'],['near the equator','North Pole','rainforest','South Pole'],[0,1,0,1]),
   WP('5. Solve. 1 cm on the map stands for 10 km. (2 marks)',['3 cm is {{30}} km.','4 cm is {{40}} km.']),
   HOW),
  pg('Word Mat: Globes and Maps','Keep this mat on the table. Read the words together.','Know the key words for globes and maps.',
   CN(['globe-with-meridians','snowflake','sun'],'<b>globe</b>: a round model of the Earth · <b>North Pole</b> and <b>South Pole</b>: the icy top and bottom · <b>equator</b>: an imaginary line round the middle, where it is hot · <b>northern</b> and <b>southern</b> halves','Globe'),
   CN(['world-map','open-book','round-pushpin'],'<b>map</b>: a flat drawing of a place · <b>atlas</b>: a book of maps · <b>key</b>: explains the symbols · <b>blue</b> water · <b>green</b> low land · <b>brown</b> hills · <b>white</b> snow','Maps'),
   NO('Pakistan is in the <b>northern</b> half of the Earth, between the equator and the North Pole. That is why we have hot summers and cold winters.'),
   BK(['globe','map','atlas','equator','North Pole','South Pole','key','symbol','northern','southern']),
   DR('Draw a globe. Mark the equator and the two poles.',150))]);

 /* ---- Topic 8: My neighbourhood map ---- */
 mo(22,'Places Nearby',
  CN(['houses','school','hospital','mosque'],'A <b>neighbourhood</b> is the area around your home. It has homes, shops, a mosque, a school, a park and roads. The people who live near us are our <b>neighbours</b>.','My neighbourhood'),
  BK(['bakery','post office','hospital','library']),
  FP('B. Use the words in the box.',[['bread','I buy bread at the {{bakery}}.'],['envelope','I post a letter at the {{post office}}.'],['face-with-thermometer','When I am very ill, I go to the {{hospital}}.'],['books','I borrow books from the {{library}}.']],2),
  WR('C. Name two places near your home.',[L]));
 mo(23,'Directions',
  CN(['left-arrow','up-arrow','right-arrow'],'To give <b>directions</b> we say <b>go straight</b>, <b>turn left</b> or <b>turn right</b>. Landmarks help: "Turn right at the mosque." A trick: hold up both hands, and your <b>left</b> hand makes an <b>L</b> shape with its thumb and first finger.','Giving directions'),
  CH('B. Circle.',[['To go the way you came, you',['go back','go straight'],0],['"Do not turn" means',['go straight','turn left'],0],['A landmark helps you',['find the way','get lost'],0],['If you face north and turn right, you face',['east','west'],0]]));
 mo(24,'Draw My Area',
  CN(['world-map','compass','memo'],'A good map has a <b>title</b>, a <b>key</b> to explain the symbols and a <b>compass</b> to show north. Draw things the way a bird sees them from above.','A good map'),
  WR('B. Make a key for your map.',['Symbol 1: ____________ means ____________','Symbol 2: ____________ means ____________']));
 addPages(S,'My neighbourhood map',[
  pg('My Neighbourhood Warm-up ★','Start here if this topic is new. Walk around your street and name what you see.','Name places near home and say what we do there.',
   CN(['houses','convenience-store','national-park'],'The places near your home make your <b>neighbourhood</b>. There are homes, shops, parks and roads. A <b>map</b> helps us find our way.','Near my home'),
   CP('A. Where do we play? Circle yes or no.',[['national-park','the park',0],['motorway','a busy road',1],['playground-slide','the playground',0],['railway-track','a railway track',1],['house','our garden',0],['construction','a building site',1]],YN),
   BK(['shop','park','school','mosque']),
   F('B. Use the words in the box.',['We buy food at the {{shop}}.','We play in the {{park}}.','We learn at {{school}}.','We pray at the {{mosque}}.'],1),
   DR('C. Draw your home and one place near it.',40)),
  pg('My Neighbourhood Challenge ★★★','Read each question on your own first. A grown-up can help.','Read a map, follow directions and explain your thinking.',
   CH('A. True or false? Circle.',[['A neighbourhood has homes, shops and roads.',0],['A busy road is a safe place to play.',1],['A map shows a place from above.',0],['If I face south, east is on my left.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "If I face north and turn right, I face east."',0],['Bilal says: "Left and right never change when I turn round."',1],['Zara says: "We cross the road at a zebra crossing."',0]],YN),
   WP('C. Solve.',['It is 200 steps to the shop and 200 steps back. That is {{400}} steps.','Home to school takes 15 minutes. School to the park takes 5 more. That is {{20}} minutes.']),
   WR('D. Write directions from your home to a shop.',[L])),
  pg('Topic Test: My Neighbourhood (1)','A grown-up reads the instructions and marks the test out of 20.','Check places in a neighbourhood and directions.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['A neighbourhood is the area around your home.',0],['We buy stamps at a bakery.',1],['A map helps us find our way.',0],['We play on a busy road.',1],['A key tells us what map symbols mean.',0]],TF),
   BK(['left','right','straight','neighbours','landmark']),
   F('2. Use the words in the box. (5 marks)',['People who live near us are our {{neighbours}}.','If I face north, west is on my {{left}}.','If I face north, east is on my {{right}}.','Go {{straight}} means do not turn.','A famous place that helps us find the way is a {{landmark}}.'],1)),
  pg('Topic Test: My Neighbourhood (2)','Add up your marks from both pages.','Check reading a neighbourhood map.',
   {t:"map",rows:["post-office:Post office|hospital:Hospital|school:School","bread:Bakery|house:My home|mosque:Mosque","national-park:Park|bus-stop:Bus stop|convenience-store:Shop"]},
   F('3. Write north, south, east or west. (6 marks)',['The Hospital is {{north}} of my home.','The Mosque is {{east}} of my home.','The Bakery is {{west}} of my home.','The Bus stop is {{south}} of my home.','The School is {{east}} of the Hospital.','The Park is {{west}} of the Bus stop.'],3),
   F('4. Which corner is it in? (4 marks)',['Post office: {{north-west}}','School: {{north-east}}','Park: {{south-west}}','Shop: {{south-east}}'],2),
   HOW),
  pg('Word Mat: My Neighbourhood','Keep this mat on the table. Read the words together.','Know the words for places near home and for directions.',
   CN(['houses','school','mosque','hospital'],'<b>neighbourhood</b>: the area around your home · <b>neighbour</b>: someone who lives near you · <b>landmark</b>: a place that helps you find the way · <b>route</b>: the way you go','Places'),
   CN(['left-arrow','up-arrow','right-arrow','compass'],'<b>turn left</b> · <b>go straight</b> · <b>turn right</b> · <b>go back</b> · <b>north</b>, <b>south</b>, <b>east</b>, <b>west</b> · <b>near</b> and <b>far</b>','Directions'),
   NO('Stay safe: cross the road at a <b>zebra crossing</b> with a grown-up, look right, look left, then look right again.'),
   BK(['neighbourhood','neighbour','bakery','post office','library','park','left','right','straight','route']),
   DR('Draw your route from home to school. Mark one landmark.',150))]);
});

/* D103: Grade 2 Geography topics 9 to 12. Old pages p25 to p50 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 9: Countries and flags ---- */
 mo(25,'Neighbours',
  CN(['world-map','compass'],'Pakistan shares its <b>borders</b> with four countries: <b>China</b>, <b>India</b>, <b>Afghanistan</b> and <b>Iran</b>. To the south is the <b>Arabian Sea</b>. A border is the line where one country ends and the next one begins.','Our neighbours'),
  CH('B. Circle.',[['The sea to the south of Pakistan is the',['Arabian Sea','Red Sea'],0],['The line between two countries is a',['border','river'],0],['Pakistan has',['four neighbours','ten neighbours'],0],['The Karakoram Highway goes to',['China','Iran'],0]]),
  CH('C. True or false? Circle.',[['Iran is to the west of Pakistan.',0],['India is to the north of Pakistan.',1],['The Khunjerab Pass is on the border with China.',0]],TF));
 mo(26,'Capital Cities',
  CN(['classical-building','round-pushpin'],'A <b>capital</b> city is where the leaders of a country work. <b>Islamabad</b> is the capital of Pakistan. The capital is not always the biggest city: Karachi is bigger than Islamabad.','Capital cities'),
  MA('B. Match the neighbour to its capital.',['Afghanistan','Iran','India','Bangladesh'],['Kabul','Tehran','New Delhi','Dhaka']),
  CH('C. True or false? Circle.',[['Karachi is the capital of Pakistan.',1],['London is the capital of the United Kingdom.',0],['Beijing is in China.',0]],TF));
 mo(27,'Our Flag',
  CN(['triangular-flag','crescent-moon','star'],'Our flag is <b>dark green</b> with a <b>white</b> stripe. The green stands for the Muslims of Pakistan and the white for people of other faiths. The <b>crescent</b> means progress and the <b>star</b> means light and knowledge. It was adopted on 11 August 1947.','Our flag'),
  CH('B. Circle.',[['The white stripe is on the',['left','right'],0],['The star has',['five points','six points'],0],['Our Independence Day is',['14 August','1 January'],0]]));
 addPages(S,'Countries and flags',[
  pg('Countries and Flags Warm-up ★','Start here if this topic is new. Look at a world map together and find Pakistan.','Name our country, its capital and its flag.',
   CN(['world-map','triangular-flag'],'A <b>country</b> is a land with its own people, leaders and flag. <b>Pakistan</b> is our country. Every country has a <b>flag</b> and a <b>capital</b> city.','Countries'),
   CH('A. Circle.',[['Our country is',['Pakistan','Lahore'],0],['Our capital is',['Islamabad','Karachi'],0],['Our flag is green and',['white','red'],0],['Our flag has a crescent and a',['star','sun'],0]]),
   BK(['country','capital','flag','neighbour']),
   F('B. Use the words in the box.',['Pakistan is our {{country}}.','Islamabad is our {{capital}}.','Green and white is our {{flag}}.','China is our {{neighbour}}.'],1),
   DR('C. Draw and colour the flag of Pakistan.',40)),
  pg('Countries and Flags Challenge ★★★','Read each question on your own first. A grown-up can help.','Use what you know about countries, capitals and borders.',
   CH('A. True or false? Circle.',[['Pakistan has five neighbouring countries.',1],['Iran is to the west of Pakistan.',0],['A capital city is always the biggest city.',1],['Afghanistan and Pakistan share a border.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "Karachi is the capital of Pakistan."',1],['Hina says: "Kabul is the capital of Afghanistan."',0],['Omar says: "India is to the east of Pakistan."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['China','Iran','Lahore'],2],['',['Kabul','Tehran','Pakistan'],2],['',['green','white','red'],2]]),
   WP('D. Solve.',['Each flag has 1 star. 6 flags have {{6}} stars.','A class drew 8 flags on Monday and 7 on Tuesday. They drew {{15}} flags.'])),
  pg('Topic Test: Countries and Flags (1)','A grown-up reads the instructions and marks the test out of 20.','Check neighbours, capitals and our flag.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Islamabad is the capital of Pakistan.',0],['China is a neighbour of Pakistan.',0],['Our flag is red and blue.',1],['Tehran is the capital of Iran.',0],['Pakistan has no neighbours.',1]],TF),
   BK(['border','crescent','Beijing','Arabian Sea','white']),
   F('2. Use the words in the box. (5 marks)',['The capital of China is {{Beijing}}.','The line between two countries is a {{border}}.','The sea to the south of Pakistan is the {{Arabian Sea}}.','Our flag has a {{crescent}} and a star.','The stripe on our flag is {{white}}.'],1)),
  pg('Topic Test: Countries and Flags (2)','Add up your marks from both pages.','Check capitals and country names.',
   MA('3. Match the country to its capital. (4 marks)',['Afghanistan','India','Saudi Arabia','Turkey'],['Kabul','New Delhi','Riyadh','Ankara']),
   SO('4. Country or city? Sort. (4 marks)',['country','city'],['Iran','Lahore','China','Tehran'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['A shop sold 12 flags in the morning and 9 in the afternoon. It sold {{21}} flags.','One flag pole is 10 m tall. Another is 6 m tall. The first is {{4}} m taller.']),
   HOW),
  pg('Word Mat: Countries and Flags','Keep this mat on the table. Read the words together.','Know our neighbours, some capitals and our flag.',
   CN(['world-map','compass'],'<b>China</b>: north-east · <b>India</b>: east · <b>Afghanistan</b>: north-west and west · <b>Iran</b>: west · <b>Arabian Sea</b>: south',"Pakistan's neighbours"),
   CN(['classical-building','round-pushpin'],'Pakistan: <b>Islamabad</b> · China: <b>Beijing</b> · India: <b>New Delhi</b> · Afghanistan: <b>Kabul</b> · Iran: <b>Tehran</b> · Saudi Arabia: <b>Riyadh</b> · Turkey: <b>Ankara</b>','Capital cities'),
   NO('<b>Our flag</b>: dark green with a white stripe, a white crescent and a five-pointed star. It was adopted on 11 August 1947.'),
   BK(['country','capital','border','neighbour','flag','crescent','star','map','north','west']),
   DR('Draw the flag of Pakistan and one other flag you know.',150))]);

 /* ---- Topic 10: Natural wonders ---- */
 mo(28,'Wonders of Pakistan',
  CN(['snow-capped-mountain','national-park','water-wave'],'A <b>natural wonder</b> is an amazing place made by nature, not by people. Pakistan has many: high mountains like <b>K2</b>, the <b>Deosai Plains</b>, blue lakes like <b>Saiful Muluk</b> and <b>Attabad</b>, and the rocky <b>Hingol National Park</b> by the sea.','Natural wonders'),
  SO('B. Made by nature or by people? Sort.',['nature','people'],['K2','Badshahi Mosque','Attabad Lake','Minar-e-Pakistan','Deosai Plains','Faisal Mosque'],[0,1,0,1,0,1]));
 mo(29,'Facts',
  CN(['rock','bear','water-wave'],'<b>Deosai</b> is one of the highest plains in the world, home to the Himalayan brown bear. <b>Khewra</b> in the Salt Range has one of the biggest salt mines in the world. <b>Attabad Lake</b> was made in 2010 when a landslide blocked the Hunza River.','Amazing facts'),
  MA('B. Match.',['Khewra','Attabad Lake','Deosai','Hingol'],['a big salt mine','a blue lake made by a landslide','high plains with brown bears','a national park by the sea']),
  CH('C. True or false? Circle.',[['Attabad Lake is older than Pakistan.',1],['Brown bears live on the Deosai Plains.',0],['Salt comes from the Khewra mine.',0]],TF));
 mo(30,'Postcard',
  CN(['envelope','memo'],'A <b>postcard</b> has a picture on one side. On the other side we write a short message. Say where you are, what you can see and how you feel.','Writing a postcard'),
  CH('B. What would you see? Circle.',[['At Deosai',['wild flowers and bears','camels and sand'],0],['At Lake Saiful Muluk',['a blue lake and mountains','tall city buildings'],0]]));
 addPages(S,'Natural wonders',[
  pg('Natural Wonders Warm-up ★','Start here if this topic is new. Look at photos of mountains and lakes together.','Say which places nature made.',
   CN(['snow-capped-mountain','water-wave'],'Nature made many beautiful places: tall <b>mountains</b>, blue <b>lakes</b>, green <b>valleys</b> and sandy <b>deserts</b>. Pakistan has all of these.','Beautiful places'),
   CP('A. Made by nature? Circle yes or no.',[['snow-capped-mountain','a snowy mountain',0],['mosque','a mosque',1],['water-wave','a lake',0],['office-building','an office',1],['desert','a desert',0],['bridge-at-night','a bridge',1]],YN),
   BK(['K2','lake','bears','valley']),
   F('B. Use the words in the box.',['A very tall mountain is {{K2}}.','Saiful Muluk is a blue {{lake}}.','Brown {{bears}} live on Deosai.','Hunza is a green {{valley}}.'],1),
   DR('C. Draw a mountain next to a lake.',40)),
  pg('Natural Wonders Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain facts about natural wonders and how to protect them.',
   CH('A. True or false? Circle.',[['K2 is the highest mountain in the world.',1],['Attabad Lake was made by a landslide.',0],['Deosai is one of the highest plains in the world.',0],['A mosque is a natural wonder.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "It is fine to leave litter at the lake."',1],['Bilal says: "Hingol National Park is near the sea."',0],['Zara says: "Salt is dug out at Khewra."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['K2','Nanga Parbat','Attabad'],2],['',['Saiful Muluk','Attabad','Deosai'],2]]),
   WP('D. Solve.',['A family drove 3 hours to Naran and 1 more hour to the lake. They drove {{4}} hours.','Rangers counted 20 bears one year and 25 the next. That is {{5}} more bears.'])),
  pg('Topic Test: Natural Wonders (1)','A grown-up reads the instructions and marks the test out of 20.','Check the natural wonders of Pakistan.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['K2 is in Pakistan.',0],['Deosai has high plains.',0],['Lake Saiful Muluk is in Karachi.',1],['Nature made the mountains.',0],['Khewra is a lake.',1]],TF),
   BK(['Hunza','Kaghan','Makran','salt','landslide']),
   F('2. Use the words in the box. (5 marks)',['Attabad Lake is in {{Hunza}}.','Lake Saiful Muluk is in the {{Kaghan}} Valley.','Hingol National Park is on the {{Makran}} coast.','Khewra is famous for its {{salt}} mine.','Attabad Lake was made by a {{landslide}}.'],1)),
  pg('Topic Test: Natural Wonders (2)','Add up your marks from both pages.','Check facts about wonders and places.',
   MA('3. Match. (4 marks)',['K2','Deosai','Fairy Meadows','Hingol'],['second highest mountain in the world','high plains with brown bears','green meadow near Nanga Parbat','national park by the sea']),
   SO('4. Made by nature or by people? Sort. (4 marks)',['nature','people'],['Deosai','Minar-e-Pakistan','Attabad Lake','Faisal Mosque'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['A trip takes 2 days there and 2 days back. That is {{4}} days.','A bus has 30 seats. 24 people are on it. {{6}} seats are empty.']),
   HOW),
  pg('Word Mat: Natural Wonders','Keep this mat on the table. Read the words together.','Know the names and facts of our natural wonders.',
   CN(['snow-capped-mountain','national-park'],'<b>K2</b>: the second highest mountain in the world · <b>Nanga Parbat</b>: seen from Fairy Meadows · <b>Deosai</b>: high plains with brown bears · <b>Hunza</b>: a green valley','Mountains and plains'),
   CN(['water-wave','rock'],'<b>Saiful Muluk</b>: a lake in the Kaghan Valley · <b>Attabad</b>: a blue lake made by a landslide in 2010 · <b>Khewra</b>: a giant salt mine · <b>Hingol</b>: a national park on the Makran coast','Lakes and more'),
   NO('Look after nature: take your litter home, stay on the path and do not pick wild flowers.'),
   BK(['wonder','nature','mountain','plateau','lake','valley','glacier','national park','landslide','salt mine']),
   DR('Draw the natural wonder you would most like to visit.',150))]);

 /* ---- Topic 11: Weather maps ---- */
 mo(31,'What Is Weather?',
  CH('B. Circle.',[['Water falling from clouds is',['rain','wind'],0],['Air that moves fast is',['wind','fog'],0],['Ice that falls from clouds is',['snow','sun'],0]]),
  SO('C. Rainy day or sunny day? Sort.',['rainy day','sunny day'],['umbrella','sunglasses','puddles','cap','raincoat','sun cream'],[0,1,0,1,0,1]));
 mo(32,'Weather Symbols',
  CN(['world-map','sun','cloud-with-rain'],'Weather reporters use small pictures called <b>symbols</b> on a weather map. One symbol shows the weather for a whole area. A <b>key</b> tells us what each symbol means.','Weather symbols'),
  MA('B. Match the weather to what we do.',['rainy','snowy','windy','sunny'],['use an umbrella','make a snowman','fly a kite','wear a cap']),
  CH('C. True or false? Circle.',[['A key tells us what the symbols mean.',0],['A sun symbol means it is raining.',1]],TF));
 mo(33,'A Weather Map of Pakistan',
  NO('Remember: on a map <b>north</b> is at the top, <b>south</b> at the bottom, <b>east</b> on the right and <b>west</b> on the left.'));
 mo(34,'Read the Map',
  CH('B. Use the map on page 3. Circle.',[['Gilgit is ___ of Islamabad.',['north','south'],0],['Karachi is ___ of Islamabad.',['north','south'],1],['Lahore is ___ of Islamabad.',['east','west'],0],['Quetta is ___ of Islamabad.',['east','west'],1],['Gwadar is ___ of Karachi.',['east','west'],1]]),
  WP('C. Count on the map.',['{{2}} cities have snow.','{{2}} cities are sunny.','There are {{9}} cities on the map.']));
 mo(35,'Hot or Cold?',
  SO('B. Hot day or cold day? Sort.',['hot','cold'],['38°C','4°C','42°C','0°C','33°C','8°C'],[0,1,0,1,0,1]),
  CH('C. Circle the hotter one.',[['',['18°C','28°C'],1],['',['45°C','15°C'],0],['',['3°C','13°C'],1]]),
  NO('Water turns to ice at <b>0°C</b>. Water boils at <b>100°C</b>.'));
 mo(36,'Temperature Sums',
  CN(['thermometer','sun','snowflake'],'To find how much hotter one place is, take the smaller temperature away from the bigger one. 30°C take away 20°C is <b>10 degrees</b>.','Finding the difference'),
  WP('B. Solve.',['Jacobabad is 46°C. Murree is 26°C. Jacobabad is {{20}} degrees hotter.','At night it was 11°C. In the day it was 8 degrees warmer. In the day it was {{19}}°C.','Gwadar is 25°C. Gilgit is 15 degrees colder. Gilgit is {{10}}°C.']));
 mo(37,'Dress for the Weather',
  CN(['coat','umbrella','billed-cap'],'We choose clothes to suit the weather. Light <b>cotton</b> keeps us cool when it is hot. <b>Wool</b> and layers keep us warm when it is cold. A <b>raincoat</b> keeps us dry.','Clothes for the weather'),
  CP('B. Hot or cold weather? Circle.',[['gloves','gloves',1],['shorts','shorts',0],['scarf','a scarf',1],['sunglasses','sunglasses',0],['socks','woolly socks',1],['thong-sandal','sandals',0]],['hot','cold']));
 mo(38,'The Weather Forecast',
  CN(['satellite','television','sun-behind-cloud'],'A weather <b>forecast</b> tells us what the weather will probably be like in the next few days. Weather experts use satellites, maps and computers to make it. We hear it on TV, the radio or a phone.','The forecast'),
  CH('B. True or false? Use the forecast.',[['Friday is sunny.',0],['Wednesday is the warmest day.',1],['There are two sunny days.',0]],TF));
 mo(39,'Weather in Pakistan',
  CN(['snow-capped-mountain','sun','water-wave'],'Pakistan is a big country, so the weather is different in different places. The <b>north</b> is cold with snow in winter. The <b>plains</b> are very hot in summer. Places by the <b>sea</b>, like Karachi, are not too hot and not too cold.','Weather across Pakistan'),
  MA('B. Match the place to its weather.',['Skardu in January','Jacobabad in June','Lahore on a winter morning','Karachi in December'],['snowy','very hot','foggy','mild and sunny']),
  CH('C. Circle.',[['Monsoon rain comes in',['July and August','December'],0],['A hot, dry summer wind in Punjab is the',['loo','fog'],0]]));
 mo(40,'My Weather Diary',
  CN(['spiral-calendar','thermometer'],'Weather scientists write down the weather every day. A record helps us see patterns, like which month is the rainiest or the hottest.','Keeping a record'),
  WR('B. My weather for a week. Write a word or draw a symbol.',['Monday: ____________ Tuesday: ____________','Wednesday: ____________ Thursday: ____________','Friday: ____________ Saturday: ____________']));
 addPages(S,'Weather maps',[
  pg('Weather Maps Warm-up ★','Start here if this topic is new. Look out of the window and say what the weather is.','Name kinds of weather and their symbols.',
   CN(['sun','cloud-with-rain','snowflake'],'<b>Weather</b> is what it is like outside. It can be <b>sunny</b>, <b>rainy</b>, <b>cloudy</b>, <b>windy</b> or <b>snowy</b>. A <b>symbol</b> is a small picture that shows the weather.','Weather'),
   BK(['sunny','rainy','cloudy','snowy']),
   FP('A. Write the weather word.',[['sun','{{sunny}}'],['cloud-with-rain','{{rainy}}'],['cloud','{{cloudy}}'],['snowflake','{{snowy}}']],2),
   CP('B. Sunny day or rainy day? Circle.',[['sunglasses','sunglasses',0],['umbrella','an umbrella',1],['soft-ice-cream','an ice cream',0],['droplet','puddles',1]],['sunny','rainy']),
   DR('C. Draw the weather today.',40)),
  pg('Weather Maps Challenge ★★★','Read each question on your own first. A grown-up can help.','Read temperatures and weather maps and explain your thinking.',
   CH('A. True or false? Circle.',[['A thermometer measures temperature.',0],['5°C is hotter than 25°C.',1],['On a map, north is at the top.',0],['A forecast tells us about past weather.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "It is colder at 10°C than at 30°C."',0],['Hina says: "Fog makes it easy to see far."',1],['Omar says: "Snow falls when it is very cold."',0]],YN),
   WP('C. Solve.',['In the morning it was 12°C. By afternoon it was 21°C. It got {{9}} degrees warmer.','It rained on 3 days this week and 4 days last week. It rained on {{7}} days.','Skardu is 3°C. Karachi is 24°C. Karachi is {{21}} degrees warmer.']),
   WR('D. Which weather do you like best? Write why.',[L])),
  pg('Topic Test: Weather Maps (1)','A grown-up reads the instructions and marks the test out of 20.','Check weather words, temperature and forecasts.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Sunny, rainy and windy are kinds of weather.',0],['A thermometer measures rain.',1],['A bigger °C number means colder.',1],['North is at the top of a map.',0],['A forecast tells us the weather to come.',0]],TF),
   BK(['thermometer','forecast','symbol','fog','degrees']),
   F('2. Use the words in the box. (5 marks)',['We measure temperature with a {{thermometer}}.','A small weather picture is a {{symbol}}.','We measure temperature in {{degrees}} Celsius.','The {{forecast}} tells us what the weather will be.','Thick {{fog}} makes it hard to see.'],1)),
  pg('Topic Test: Weather Maps (2)','Add up your marks from both pages.','Check reading a weather map.',
   {t:"map",rows:["cloud-with-rain:Peshawar|snowflake:Gilgit|cloud-with-snow:Skardu","sun-behind-cloud:Quetta|cloud-with-rain:Islamabad|fog:Lahore","sun:Gwadar|sun:Karachi|wind-face:Hyderabad"]},
   F('3. Read the map. (6 marks)',['Foggy: {{Lahore}}','Windy: {{Hyderabad}}','Rain: Peshawar and {{Islamabad}}','Gilgit is {{north}} of Islamabad.','Karachi is {{south}} of Islamabad.','Lahore is {{east}} of Islamabad.'],3),
   CH('4. Circle. (2 marks each)',[['Gwadar 26°C, Gilgit 4°C. The difference:',['22 degrees','30 degrees'],0],['Lahore 14°C, then 6 degrees warmer:',['20°C','8°C'],0]]),
   HOW),
  pg('Word Mat: Weather Maps','Keep this mat on the table. Read the words together.','Know weather words and how to read a weather map.',
   CN(['sun','cloud','cloud-with-rain','snowflake','wind-face','fog'],'<b>sunny</b> · <b>cloudy</b> · <b>rainy</b> · <b>snowy</b> · <b>windy</b> · <b>foggy</b> · <b>stormy</b>','Weather words'),
   CN(['thermometer','satellite','television'],'<b>temperature</b>: how hot or cold it is · <b>thermometer</b>: measures temperature · <b>°C</b>: degrees Celsius · <b>forecast</b>: the weather to come · <b>symbol</b>: a small picture on a map · <b>key</b>: what the symbols mean','Weather map words'),
   NO('<b>0°C</b> water freezes · <b>10°C</b> cool · <b>20°C</b> warm · <b>30°C</b> hot · <b>40°C</b> very hot'),
   BK(['weather','symbol','key','temperature','thermometer','degrees','forecast','north','south','fog']),
   DR('Draw a weather map of your city for today.',150))]);

 /* ---- Topic 12: Mountains of Pakistan ---- */
 mo(41,'Our High Mountains',
  CH('B. Circle.',[['K2 is in the',['Karakoram','Hindu Kush'],0],['Tirich Mir is in the',['Hindu Kush','Himalayas'],0],['Nanga Parbat is in the',['Himalayas','Karakoram'],0],['High up a mountain it is',['colder','hotter'],0]]),
  NO('Only fourteen mountains in the world are over 8000 metres tall. <b>Five</b> of them are in Pakistan.'));
 mo(42,'The Tallest Peaks',
  CN(['snow-capped-mountain','triangular-flag'],'<b>K2</b> is 8611 metres tall. Only Mount Everest in Nepal is taller. K2 is very hard to climb, so it is called the <b>Savage Mountain</b>. People first reached its top in 1954.','K2'),
  WP('B. Solve.',['Nanga Parbat is 8126 m. Tirich Mir is 7708 m. The difference is {{418}} m.','Rakaposhi is 7788 m. Tirich Mir is 7708 m. {{Rakaposhi}} is taller.']));
 mo(43,'Parts of a Mountain',
  CN(['snow-capped-mountain','ice','water-wave'],'The <b>peak</b> is the top. The <b>slopes</b> are the sides. The bottom is the <b>foot</b>. Pakistan has some of the longest glaciers outside the poles, like the <b>Siachen</b>, <b>Baltoro</b> and <b>Biafo</b> glaciers.','Mountain words'),
  CH('B. True or false? Circle.',[['The peak is the bottom of a mountain.',1],['A glacier is a river of ice.',0],['It is colder at the peak than at the foot.',0],['A valley is higher than a peak.',1]],TF));
 mo(44,'Mountain Animals',
  MA('B. Match the animal to the clue.',['markhor','snow leopard','yak','Himalayan ibex'],['our national animal with twisty horns','a big spotted cat','a hairy ox that carries loads','a wild goat with long curved horns']),
  NO('Snow leopards have thick fur and a long tail. They wrap the tail round themselves to keep warm.'));
 mo(45,'Water from the Mountains',
  CH('B. True or false? Circle.',[['Melting snow and ice fill our rivers.',0],['Rivers flow up the mountains.',1],['The Indus begins in the mountains.',0],['Farmers use river water for crops.',0]],TF),
  NO('The <b>Tarbela Dam</b> on the Indus stores mountain water for farms and makes electricity.'));
 mo(46,'Life in the Mountains',
  CN(['house','goat','hiking-boot'],'People in mountain villages build strong <b>stone houses</b> to keep warm. They keep goats, sheep and yaks, and grow apricots, apples and potatoes on small flat fields cut into the slopes. In winter, snow can close the roads for weeks.','Mountain life'),
  SO('B. Mountain village or big city? Sort.',['mountain village','big city'],['stone houses','tall buildings','apricot trees','busy traffic','yaks','metro bus'],[0,1,0,1,0,1]));
 mo(47,'Hills Across Pakistan',
  CN(['mountain','rock','national-park'],'Not all our high land is in the north. The <b>Margalla Hills</b> are next to Islamabad. The <b>Salt Range</b> is in Punjab. The <b>Sulaiman</b> and <b>Kirthar</b> ranges run down the west, through Balochistan and Sindh.','Hills and ranges'),
  CH('B. Circle.',[['Hills are',['lower than mountains','higher than mountains'],0],['The Khewra salt mine is in the',['Salt Range','Margalla Hills'],0],['The Kirthar range is near',['Sindh','Gilgit'],0],['People hike in the Margalla Hills near',['Islamabad','Karachi'],0]]));
 mo(48,'Mountains or Plains?',
  CN(['snow-capped-mountain','sheaf-of-rice'],'<b>Mountains</b> are high, steep and cold, and few people live there. <b>Plains</b> are low, wide and flat. Most people in Pakistan live on the plains of the Indus, where there are big cities and farms.','Mountains and plains'),
  CH('B. True or false? Circle.',[['It is easier to build roads on plains.',0],['Most people in Pakistan live in the mountains.',1],['Lahore is on the plains.',0],['Glaciers are found on the plains.',1]],TF));
 mo(49,'Mountain Maths',
  WP('B. More mountain maths.',['K2 is 8611 m. Mount Everest is 8849 m. Everest is {{238}} m taller.','A jeep drives 60 km in the morning and 45 km in the afternoon. It drives {{105}} km.','6 porters each carry 20 kg. They carry {{120}} kg in all.','A camp is at 5000 m. The climbers go up 700 m more. They reach {{5700}} m.']));
 mo(50,'My Mountain Trip',
  CN(['hiking-boot','backpack','coat'],'Check the forecast first. Pack warm clothes, good shoes, water and snacks. Stay with a grown-up and keep to the path.','Be ready'),
  CP('B. Pack it or leave it? Circle.',[['coat','a warm coat',0],['hiking-boot','hiking boots',0],['television','a television',1]],['pack','leave']));
 addPages(S,'Mountains of Pakistan',[
  pg('Mountains Warm-up ★','Start here if this topic is new. Make a mountain from a pile of sand or playdough.','Name the parts of a mountain and our big mountains.',
   CN(['snow-capped-mountain','mountain'],'A <b>mountain</b> is very high land. The top is the <b>peak</b>. Many mountains have <b>snow</b> on top because it is cold high up. Pakistan has very tall mountains in the north.','Mountains'),
   CP('A. Would you find it on a high mountain? Circle yes or no.',[['snowflake','snow',0],['goat','a markhor',0],['palm-tree','palm trees by the sea',1],['ice','ice',0],['camel','camels in the sand',1],['ship','a big ship',1]],YN),
   BK(['peak','snow','K2','north']),
   F('B. Use the words in the box.',['The top of a mountain is the {{peak}}.','High mountains have {{snow}} on top.','The highest mountain in Pakistan is {{K2}}.','Our big mountains are in the {{north}}.'],1),
   DR('C. Draw a mountain with snow on its peak.',40)),
  pg('Mountains Challenge ★★★','Read each question on your own first. A grown-up can help.','Use mountain facts to reason and solve problems.',
   CH('A. True or false? Circle.',[['K2 is the highest mountain in the world.',1],['It gets colder as you climb higher.',0],['Pakistan has five mountains over 8000 m.',0],['Glaciers are rivers of ice.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "The markhor is our national animal."',0],['Bilal says: "Mountain roads never close."',1],['Zara says: "Melting snow helps fill the Indus."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Karakoram','Himalayas','Indus'],2],['',['K2','Nanga Parbat','Lahore'],2],['',['markhor','snow leopard','camel'],2]]),
   WP('D. Solve.',['Rakaposhi is 7788 m. Tirich Mir is 7708 m. Rakaposhi is {{80}} m taller.','A climber goes up 300 m each day. In 4 days she climbs {{1200}} m.'])),
  pg('Topic Test: Mountains of Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check mountain ranges, peaks and words.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Most of our high mountains are in the north.',0],['Nanga Parbat is in the Himalayas.',0],['The markhor lives in the sea.',1],['A glacier is made of ice.',0],['Mountains are flat.',1]],TF),
   BK(['Karakoram','Hindu Kush','slopes','Khunjerab','snow leopard']),
   F('2. Use the words in the box. (5 marks)',['K2 is in the {{Karakoram}} range.','Tirich Mir is in the {{Hindu Kush}}.','The sides of a mountain are its {{slopes}}.','The {{snow leopard}} is a spotted cat of the mountains.','The Karakoram Highway crosses into China at the {{Khunjerab}} Pass.'],1)),
  pg('Topic Test: Mountains of Pakistan (2)','Add up your marks from both pages.','Check peaks, places and mountain life.',
   MA('3. Match. (4 marks)',['K2','Nanga Parbat','Tirich Mir','Margalla Hills'],['8611 m, the highest in Pakistan','in the Himalayas','highest in the Hindu Kush','next to Islamabad']),
   SO('4. Mountains or plains? Sort. (4 marks)',['mountains','plains'],['glaciers','wheat fields','steep slopes','big cities'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['A jeep goes 40 km, then 35 km more. It goes {{75}} km.','5 yaks each carry 2 bags. They carry {{10}} bags.']),
   HOW),
  pg('Word Mat: Mountains of Pakistan','Keep this mat on the table. Read the words together.','Know mountain words, peaks and animals.',
   CN(['snow-capped-mountain','ice','national-park'],'<b>peak</b>: the top · <b>slopes</b>: the sides · <b>foot</b>: the bottom · <b>valley</b>: low land between mountains · <b>glacier</b>: a slow river of ice · <b>range</b>: a long line of mountains','Mountain words'),
   CN(['triangular-flag','goat','leopard'],'<b>K2</b> 8611 m · <b>Nanga Parbat</b> 8126 m · <b>Rakaposhi</b> 7788 m · <b>Tirich Mir</b> 7708 m · animals: <b>markhor</b>, <b>snow leopard</b>, <b>yak</b>, <b>ibex</b>','Peaks and animals'),
   NO('Three ranges meet in the north of Pakistan: the <b>Karakoram</b>, the <b>Himalayas</b> and the <b>Hindu Kush</b>.'),
   BK(['mountain','range','peak','slopes','valley','glacier','K2','markhor','snow leopard','Karakoram']),
   DR('Draw a mountain. Label the peak, slopes, foot and a glacier.',150))]);
});

/* D104: Grade 2 Geography topics 13 to 15. Old pages p51 to p80 topped up; each topic gets a Warm-up, Challenge, 2-page Topic Test and Word Mat at the end. */
DEPTH.push(({addPages})=>{const S='g2-geography';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';

 /* ---- Topic 13: Rivers and lakes ---- */
 mo(51,'Rivers of Pakistan',
  CH('B. Circle.',[['The Ravi flows past',['Lahore','Quetta'],0],['The Indus begins in the',['mountains','sea'],0],['The Kabul River joins the Indus at',['Attock','Gwadar'],0],['Rivers always flow',['downhill','uphill'],0]]),
  NO('The blind <b>Indus river dolphin</b> lives only in the Indus. It finds its food by sound. People are working hard to keep it safe.'));
 mo(52,'Parts of a River',
  CN(['snow-capped-mountain','water-wave','sailboat'],'A river begins high up as melting snow or a spring. In the <b>mountains</b> it is narrow and fast. On the flat <b>plains</b> it grows wide and slow. Near the sea it splits into many small channels and makes a <b>delta</b>.','A river from start to end'),
  CH('B. True or false? Circle.',[['A river is fast in the mountains.',0],['A delta is at the source.',1],['The Kabul River is a tributary of the Indus.',0]],TF));
 mo(53,'Land of Five Rivers',
  CN(['water-wave','world-map'],'The rivers of Punjab join up one by one. Their water meets at a place called <b>Panjnad</b>, which means "five rivers". From there it flows into the <b>Indus</b>, which carries it all the way to the Arabian Sea.','Where the rivers meet'),
  CH('B. True or false? Circle.',[['Punjab means land of five waters.',0],['The Beas flows across Pakistan.',1],['The rivers of Punjab end in the Indus.',0]],TF));
 mo(54,'What Is a Lake?',
  SO('B. Made by nature or by people? Sort.',['made by nature','made by people (behind a dam)'],['Saiful Muluk','Rawal Lake','Manchar Lake','Tarbela Lake','Attabad Lake','Hanna Lake'],[0,1,0,1,0,1]),
  CH('C. Circle.',[['Rawal Lake is near',['Islamabad','Karachi'],0],['Keenjhar Lake gives water to',['Karachi','Gilgit'],0]]));
 mo(55,'River, Lake or Sea?',
  CN(['water-wave','canoe','ship'],'A <b>river</b> is water that flows along a path to the sea. A <b>lake</b> is still water with land all around it. A <b>sea</b> is a huge body of <b>salty</b> water. Rivers and most lakes have <b>fresh</b> water.','Kinds of water'),
  CH('B. Circle.',[['Water that flows to the sea is a',['river','lake'],0],['Salty water is found in the',['sea','river'],0],['Still water with land all around is a',['lake','river'],0],['Pakistan is next to the',['Arabian Sea','Red Sea'],0]]),
  NO('The <b>Arabian Sea</b> is part of the <b>Indian Ocean</b>. Karachi and Gwadar are on its coast.'));
 mo(56,'Rivers Help Us',
  CH('B. True or false? Circle.',[['River water helps crops grow.',0],['Dams make electricity from moving water.',0],['Fish live in rivers.',0],['We should throw rubbish in rivers.',1]],TF));
 mo(57,'Dams on Our Rivers',
  CN(['high-voltage','water-wave','sheaf-of-rice'],'<b>Tarbela Dam</b> on the Indus is one of the biggest dams in the world made of earth and rock. Dams keep water from the rainy season so farms have water later. They also stop some floods and make <b>electricity</b>.','Why we build dams'),
  MA('B. Match the dam to its river.',['Tarbela Dam','Mangla Dam','Warsak Dam'],['the Indus','the Jhelum','the Kabul River']),
  CH('C. Circle.',[['A dam is a big',['wall across a river','boat on a river'],0],['Behind a dam there is a',['lake','desert'],0]]));
 mo(58,'Keep Rivers Clean',
  CN(['fish','recycling-symbol'],'Plastic and dirty water hurt fish, birds and the blind <b>Indus dolphin</b>. People also drink and use river water. If we keep rivers clean, the water stays safe for everyone.','Why keep rivers clean?'),
  SO('B. Helps the river or harms the river? Sort.',['helps','harms'],['picking up litter','dumping plastic','planting trees on the bank','washing cars in the river','using a bin','pouring oil in the water'],[0,1,0,1,0,1]),
  WR('C. Write one rule to keep our rivers clean.',[L]));
 mo(59,'River Maths',
  CN(['canoe','water-wave'],'Read the story carefully. Find the numbers. Decide if you add, take away or multiply. Then check your answer.','Solving word problems'),
  WP('B. More river maths.',['A boat has 20 seats. 13 people get on. {{7}} seats are empty.','A dolphin swam 9 km on Monday and 6 km on Tuesday. It swam {{15}} km.','3 boats each carry 10 sacks of rice. They carry {{30}} sacks.','A lake had 50 ducks. 18 flew away. {{32}} ducks are left.']));
 mo(60,'My River Journey',
  CH('B. True or false? Circle.',[['A river starts at the sea.',1],['Melting snow feeds the Indus.',0],['The river grows wider on the plains.',0],['The Indus ends in the Arabian Sea.',0]],TF),
  NO('The Indus is more than <b>3000 km</b> long. It starts in Tibet, in China, and flows through Gilgit-Baltistan, Khyber Pakhtunkhwa, Punjab and Sindh before it reaches the sea.'));
 addPages(S,'Rivers and lakes',[
  pg('Rivers and Lakes Warm-up ★','Start here if this topic is new. Pour water on a slope of sand and watch it flow.','Tell a river from a lake.',
   CN(['water-wave','canoe'],'A <b>river</b> is water that flows from high land down to the sea. A <b>lake</b> is water with land all around it. The <b>Indus</b> is the biggest river in Pakistan.','Rivers and lakes'),
   CP('A. River or lake? Circle.',[['water-wave','flowing water going to the sea',0],['canoe','still water with land all round',1],['snow-capped-mountain','starts in the mountains',0],['national-park','a calm blue lake in a valley',1]],['river','lake']),
   BK(['Indus','lake','fish','boat']),
   F('B. Use the words in the box.',['The biggest river in Pakistan is the {{Indus}}.','Saiful Muluk is a {{lake}}.','A {{fish}} swims in the river.','We cross a lake in a {{boat}}.'],1),
   DR('C. Draw a river flowing down a mountain.',40)),
  pg('Rivers and Lakes Challenge ★★★','Read each question on your own first. A grown-up can help.','Use river facts to reason and solve problems.',
   CH('A. True or false? Circle.',[['All rivers flow downhill.',0],['The sea has fresh water.',1],['Manchar is the biggest freshwater lake in Pakistan.',0],['Tarbela Dam is on the Ravi.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "The Indus flows into the Arabian Sea."',0],['Hina says: "A tributary is where a river ends."',1],['Omar says: "Dams can make electricity."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Ravi','Chenab','Manchar'],2],['',['Tarbela','Mangla','Lahore'],2],['',['source','mouth','desert'],2]]),
   WP('D. Solve.',['A river is 40 m wide in the mountains and 90 m wide on the plains. It is {{50}} m wider on the plains.','A dam lets out water for 3 hours each morning and 2 hours each evening. That is {{5}} hours a day.'])),
  pg('Topic Test: Rivers and Lakes (1)','A grown-up reads the instructions and marks the test out of 20.','Check river words, lakes and dams.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The Indus is the longest river in Pakistan.',0],['A lake has land all around it.',0],['The Ravi flows past Karachi.',1],['Mangla Dam is on the Jhelum.',0],['Sea water is fresh.',1]],TF),
   BK(['source','delta','tributary','Panjnad','Keenjhar']),
   F('2. Use the words in the box. (5 marks)',['Where a river begins is its {{source}}.','A river that joins a bigger river is a {{tributary}}.','Mud at the mouth of a river makes a {{delta}}.','The rivers of Punjab meet at {{Panjnad}}.','{{Keenjhar}} Lake gives water to Karachi.'],1)),
  pg('Topic Test: Rivers and Lakes (2)','Add up your marks from both pages.','Check lakes, dams and river animals.',
   MA('3. Match. (4 marks)',['Attabad Lake','Saiful Muluk','Tarbela Dam','Indus dolphin'],['made by a landslide in Hunza','a lake in the Kaghan Valley','a huge dam on the Indus','a blind animal of the river']),
   SO('4. River or lake? Sort. (4 marks)',['river','lake'],['Chenab','Manchar','Sutlej','Keenjhar'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['A boat made 6 trips with 5 people each time. It carried {{30}} people.','A fisherman had 25 fish. He sold 17. He has {{8}} fish left.']),
   HOW),
  pg('Word Mat: Rivers and Lakes','Keep this mat on the table. Read the words together.','Know river words and our rivers, lakes and dams.',
   CN(['snow-capped-mountain','water-wave','ship'],'<b>source</b>: where a river begins · <b>tributary</b>: a river that joins a bigger one · <b>bank</b>: the side of a river · <b>mouth</b>: where a river meets the sea · <b>delta</b>: flat, muddy land at the mouth','River words'),
   CN(['canoe','high-voltage'],'Rivers: <b>Indus</b>, <b>Jhelum</b>, <b>Chenab</b>, <b>Ravi</b>, <b>Sutlej</b>, <b>Kabul</b> · Lakes: <b>Saiful Muluk</b>, <b>Manchar</b>, <b>Keenjhar</b>, <b>Attabad</b> · Dams: <b>Tarbela</b>, <b>Mangla</b>, <b>Warsak</b>','Our rivers, lakes and dams'),
   NO('River water is <b>fresh</b>. Sea water is <b>salty</b>. Keep rivers clean: never throw rubbish in the water.'),
   BK(['river','lake','sea','source','tributary','mouth','delta','dam','canal','fresh water']),
   DR('Draw the Indus from the mountains to the sea. Label the source and the mouth.',150))]);

 /* ---- Topic 14: Farming in Pakistan ---- */
 mo(61,'A Farming Country',
  CH('B. Circle.',[['A person who grows crops is a',['farmer','pilot'],0],['Most farms are on the',['flat plains','high mountains'],0]]),
  SO('C. Comes from a farm or a factory? Sort.',['farm','factory'],['wheat','plastic toy','mangoes','car'],[0,1,0,1]));
 mo(62,'Crops We Grow',
  CN(['sheaf-of-rice','mango','t-shirt'],'Some crops are <b>food crops</b>, like wheat, rice and maize. Some are <b>cash crops</b> that farmers sell to factories, like cotton for cloth and sugarcane for sugar. Pakistan is famous for its sweet <b>mangoes</b> and juicy <b>kinnows</b>.','Food and cash crops'),
  MA('B. Match the crop to what we make from it.',['wheat','cotton','sugarcane','rice'],['flour for roti','cloth for shirts','sugar and gur','biryani and kheer']));
 mo(63,'Winter and Summer Crops',
  CH('B. Circle.',[['Wheat is sown in',['winter','summer'],0],['Rice is a',['Kharif crop','Rabi crop'],0],['Wheat is cut in',['spring','winter'],0],['Cotton is sown in',['summer','winter'],0]]),
  NO('<b>Rabi</b> crops: wheat, gram, mustard, barley. <b>Kharif</b> crops: rice, cotton, sugarcane.'),
  CH('C. True or false? Circle.',[['Mustard is a winter crop.',0],['Rice grows in winter.',1]],TF));
 mo(64,'Water for Farms',
  CN(['water-wave','droplet'],'Pakistan has one of the biggest <b>canal</b> systems in the world. Long ago farmers used a <b>Persian wheel</b>, turned by an ox or a camel, to lift water from a well. Today many use a <b>tube well</b> with a pump.','Getting water to the fields'),
  CH('B. True or false? Circle.',[['Canals carry water to fields.',0],['Crops grow well with no water.',1],['A tube well pumps water up from under the ground.',0]],TF));
 mo(65,'From Seed to Roti',
  CN(['seedling','sheaf-of-rice','bread'],'Farmers sow wheat seeds in <b>October and November</b>. The green plants grow all winter. In <b>April</b> the wheat turns golden and is <b>harvested</b>. A mill grinds the grain into <b>flour</b> (atta), and we make roti.','The story of wheat'),
  CH('B. Circle.',[['Wheat turns golden in',['April','December'],0],['Grain is ground into flour at a',['mill','school'],0],['Cutting a ripe crop is called',['harvesting','sowing'],0],['Putting seeds in the soil is',['sowing','grinding'],0]]));
 mo(66,'Farm Animals',
  CN(['water-buffalo','cow','goat'],'Pakistan has famous farm animals. The <b>Nili-Ravi buffalo</b> and the <b>Sahiwal cow</b> give lots of milk. Farmers also keep goats, sheep, hens and camels. Animals give us milk, eggs, meat, wool and leather, and some help with work.','Animals on the farm'),
  CH('B. Circle.',[['A hen gives us',['eggs','wool'],0],['A sheep gives us',['wool','eggs'],0],['A buffalo gives us',['milk','wool'],0],['Bees give us',['honey','milk'],0]]));
 mo(67,'A Farm Map',
  CH('B. Circle.',[['The farmhouse is in the north',['west','east'],0],['The canal is ___ of the mango orchard.',['west','east'],0],['The seedlings are ___ of the tractor.',['east','west'],0]]));
 mo(68,'Farmers Then and Now',
  CN(['ox','tractor'],'Long ago farmers did most work by hand and with animals: oxen pulled the plough and people cut wheat with a <b>sickle</b>. Today many farmers use <b>tractors</b>, <b>combine harvesters</b> and phones to check the weather. Machines make the work faster.','Old and new'),
  SO('B. Old way or new way? Sort.',['old way','new way'],['sickle','combine harvester','Persian wheel','tube well pump','ox plough','drone over the field'],[0,1,0,1,0,1]));
 mo(69,'Farm Sums',
  CN(['farmer','sheaf-of-rice'],'Farmers use maths every day: counting animals, measuring fields, weighing crops and working out money at the market.','Maths on the farm'),
  WP('B. More farm sums.',['A hen lays 1 egg a day. In a week it lays {{7}} eggs.','A farmer had 30 goats. He bought 15 more. He has {{45}} goats.','A field has 4 rows of 9 mango trees. There are {{36}} trees.','A sack holds 50 kg of wheat. 2 sacks hold {{100}} kg.']));
 mo(70,'My Farm',
  CH('B. Circle what your farm needs.',[['To grow crops you need',['water','sand'],0],['To plough a big field fast, use a',['tractor','bicycle'],0],['To keep birds off the crops, use a',['scarecrow','television'],0],['Wheat is a',['Rabi crop','Kharif crop'],0]]),
  NO('A good farm plan: pick <b>Rabi</b> crops for winter and <b>Kharif</b> crops for summer, find <b>water</b>, and choose animals that help.'));
 addPages(S,'Farming in Pakistan',[
  pg('Farming Warm-up ★','Start here if this topic is new. Look at the food on your plate and ask where it came from.','Name crops and farm animals.',
   CN(['farmer','sheaf-of-rice','cow'],'A <b>farmer</b> grows <b>crops</b> like wheat and rice and keeps <b>animals</b> like cows and hens. Our food comes from farms.','The farm'),
   BK(['wheat','mango','cow','tractor']),
   FP('A. Write the word.',[['sheaf-of-rice','{{wheat}}'],['mango','{{mango}}'],['cow','{{cow}}'],['tractor','{{tractor}}']],2),
   CP('B. Crop or animal? Circle.',[['ear-of-corn','maize',0],['goat','a goat',1],['tangerine','a kinnow',0],['chicken','a hen',1]],['crop','animal']),
   DR('C. Draw a farmer in a field.',40)),
  pg('Farming Challenge ★★★','Read each question on your own first. A grown-up can help.','Use farming facts to reason and solve problems.',
   CH('A. True or false? Circle.',[['Wheat is a Kharif crop.',1],['Cotton is used to make cloth.',0],['Canals bring water to farms.',0],['Most farms in Pakistan are in the mountains.',1]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Sara says: "Sugar comes from sugarcane."',0],['Bilal says: "Rice is sown in winter."',1],['Zara says: "Sheep give us wool."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['wheat','rice','buffalo'],2],['',['tractor','plough','mango'],2],['',['cow','goat','cotton'],2]]),
   WP('D. Solve.',['A farmer sold 8 crates of mangoes on Monday and 12 on Tuesday. He sold {{20}} crates.','A field needs 3 bags of seed. 5 fields need {{15}} bags.'])),
  pg('Topic Test: Farming in Pakistan (1)','A grown-up reads the instructions and marks the test out of 20.','Check crops, seasons and farm words.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['Wheat grows in Pakistan.',0],['A Rabi crop is sown in winter.',0],['Cotton is a food crop.',1],['Hens give us eggs.',0],['Farms need no water.',1]],TF),
   BK(['canals','sickle','flour','Kharif','buffalo']),
   F('2. Use the words in the box. (5 marks)',['Long {{canals}} carry water to the fields.','Wheat is ground into {{flour}}.','Rice is a {{Kharif}} crop.','Long ago farmers cut wheat with a {{sickle}}.','The Nili-Ravi {{buffalo}} gives lots of milk.'],1)),
  pg('Topic Test: Farming in Pakistan (2)','Add up your marks from both pages.','Check crops, animals and farm maths.',
   MA('3. Match. (4 marks)',['cotton','sugarcane','sheep','tractor'],['cloth','sugar','wool','ploughs the field']),
   SO('4. Rabi or Kharif? Sort. (4 marks)',['Rabi (winter)','Kharif (summer)'],['wheat','rice','gram','cotton'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['A cow gives 10 litres of milk a day. In 2 days it gives {{20}} litres.','A farmer had 40 kg of rice. He sold 25 kg. {{15}} kg is left.']),
   HOW),
  pg('Word Mat: Farming in Pakistan','Keep this mat on the table. Read the words together.','Know crops, seasons and farm words.',
   CN(['sheaf-of-rice','ear-of-corn','mango'],'Food crops: <b>wheat</b>, <b>rice</b>, <b>maize</b>, <b>gram</b> · Cash crops: <b>cotton</b>, <b>sugarcane</b> · Fruit: <b>mangoes</b>, <b>kinnows</b>, <b>dates</b> · <b>Rabi</b>: sown in winter · <b>Kharif</b>: sown in summer','Crops'),
   CN(['tractor','water-wave','water-buffalo'],'<b>plough</b>: turn the soil · <b>sow</b>: put in seeds · <b>harvest</b>: cut the ripe crop · <b>canal</b>: carries river water · <b>tube well</b>: pumps water up · animals: <b>buffalo</b>, <b>cow</b>, <b>goat</b>, <b>sheep</b>, <b>hen</b>','Farm words'),
   NO('From seed to roti: plough, sow, water, harvest, grind, bake.'),
   BK(['farmer','crop','field','plough','sow','harvest','canal','Rabi','Kharif','flour']),
   DR('Draw a farm with a field, a canal and one animal.',150))]);

 /* ---- Topic 15: Winter around the world ---- */
 mo(71,'Not the Same Everywhere',
  CH('B. Circle.',[['In December, Pakistan has',['winter','summer'],0],['In December, Australia has',['summer','winter'],0],['The line round the middle of the Earth is the',['Equator','Indus'],0],['Near the Equator it is',['warm all year','snowy all year'],0]]),
  NO('Around <b>21 December</b> Pakistan has the shortest day of the year. On the same day Australia has its longest day!'));
 mo(72,'North and South',
  CN(['globe-showing-asia-australia','sun'],'The Equator cuts the Earth into two halves. The top half is the <b>Northern Hemisphere</b>. The bottom half is the <b>Southern Hemisphere</b>. When one half has winter, the other half has summer.','Two hemispheres'),
  SO('B. North or south of the Equator? Sort.',['north','south'],['Pakistan','Australia','China','South Africa','the UK','New Zealand'],[0,1,0,1,0,1]));
 mo(74,'Winter Places',
  CH('B. True or false? Circle.',[['Penguins live in Antarctica.',0],['Polar bears live in Antarctica.',1],['Murree gets snow in winter.',0]],TF));
 mo(75,'December Weather',
  CN(['snowflake','beach-with-umbrella'],'In December, children in <b>Pakistan</b> wear jumpers and shawls. In <b>Australia</b> and <b>South Africa</b> it is summer, so children go to the beach. In <b>Kenya</b>, near the Equator, it is warm as always.','Same month, different weather'),
  MA('B. Match the place to its December weather.',['Skardu','Sydney','Lahore','Kenya'],['snowy and very cold','hot summer days','cold and foggy mornings','warm, near the Equator']),
  CH('C. Circle.',[['In December, Cape Town is',['hot','snowy'],0],['In December, Toronto is',['snowy','hot'],0]]));
 mo(76,'Keeping Warm',
  CN(['scarf','gloves','fire'],'Our bodies lose heat in cold weather. <b>Layers</b> of clothes trap warm air. <b>Wool</b> keeps us warm. Hot food and drinks warm us from inside. In the Arctic, some people once built <b>igloos</b> from blocks of snow.','How we keep warm'),
  CP('B. Helps us keep warm? Circle yes or no.',[['scarf','a woolly scarf',0],['gloves','gloves',0],['soft-ice-cream','an ice cream',1],['teacup-without-handle','hot chai',0]],YN));
 mo(77,'Winter Fun',
  CH('B. Circle.',[['People ski at',['Malam Jabba','Karachi beach'],0],['A snowman is made of',['snow','sand'],0],['Skating is done on',['ice','grass'],0]]));
 mo(78,'Animals in Winter',
  CN(['bear','swan','fox'],'In winter, food is hard to find. Some animals <b>hibernate</b>: they sleep deeply until spring. Some <b>migrate</b>: they travel to warmer places. Every winter, ducks and other birds fly from cold Siberia to lakes in <b>Pakistan</b>. Others grow <b>thick fur</b>.','Animals and the cold'),
  CH('B. True or false? Circle.',[['Hedgehogs hibernate in winter.',0],['Some birds fly to Pakistan for the winter.',0]],TF),
  MA('C. Match.',['hibernate','migrate','thick fur'],['sleep through the winter','travel to a warmer place','keeps an animal warm']));
 mo(79,'Winter Sums',
  CN(['spiral-calendar','snowflake'],'In Pakistan the coldest months are <b>December</b>, <b>January</b> and <b>February</b>. In Australia these are the hottest months!','Winter months'),
  WP('B. More winter sums.',['A shawl costs 500 rupees and a cap costs 200 rupees. Together they cost {{700}} rupees.','8 children made 2 snowmen each. They made {{16}} snowmen.','It was 15 °C at noon and 6 °C at night. It got {{9}} degrees colder.','40 ducks came to the lake. 12 flew on. {{28}} ducks stayed.']));
 mo(80,'Postcard from Winter',
  CN(['envelope','snowflake'],'A good postcard says <b>where</b> you are, what the <b>weather</b> is like, what people <b>do</b> there and how you <b>feel</b>. Use describing words like icy, frosty, snowy and cosy.','Writing about winter'),
  CH('B. Circle the best describing word.',[['The snow was soft and',['white','hot'],0],['The lake was frozen and',['icy','sandy'],0]]));
 addPages(S,'Winter around the world',[
  pg('Winter Warm-up ★','Start here if this topic is new. Talk about what you wear when it is cold.','Say what winter is like.',
   CN(['snowflake','snowman','scarf'],'<b>Winter</b> is the coldest season. Days are short and nights are long. In some places it <b>snows</b>. We wear warm clothes.','Winter'),
   BK(['cold','snow','scarf','short']),
   F('A. Use the words in the box.',['Winter is the {{cold}} season.','In Murree, {{snow}} falls in winter.','I wear a {{scarf}} round my neck.','Winter days are {{short}}.'],1),
   CP('B. Winter or summer? Circle.',[['snowman','a snowman',0],['beach-with-umbrella','the beach',1],['gloves','gloves',0],['soft-ice-cream','ice cream in the sun',1]],['winter','summer']),
   DR('C. Draw yourself dressed for winter.',40)),
  pg('Winter Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain why winter is not the same everywhere.',
   CH('A. True or false? Circle.',[['When Pakistan has winter, Australia has summer.',0],['Penguins and polar bears live together.',1],['Places near the Equator are warm all year.',0],['Some birds migrate to Pakistan in winter.',0]],TF),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Ali says: "It is summer in Australia in December."',0],['Hina says: "Hedgehogs fly south in winter."',1],['Omar says: "Wool keeps us warm."',0]],YN),
   CH('C. Odd one out. Circle the one that is different.',[['',['Canada','Russia','Kenya'],2],['',['scarf','gloves','sandals'],2],['',['penguin','polar bear','camel'],2]]),
   WP('D. Solve.',['Murree was 4 °C. Karachi was 22 °C. Karachi was {{18}} degrees warmer.','A family stayed in Swat for 3 nights and in Murree for 2 nights. That is {{5}} nights.'])),
  pg('Topic Test: Winter around the World (1)','A grown-up reads the instructions and marks the test out of 20.','Check the Equator, seasons and winter words.',
   SC(20,10,16),
   CH('1. True or false? Circle. (5 marks)',[['The Earth is tilted.',0],['December is summer in Pakistan.',1],['Penguins live in Antarctica.',0],['Some animals sleep through winter.',0],['The Equator is a cold place.',1]],TF),
   BK(['Equator','hibernate','migrate','Malam Jabba','igloo']),
   F('2. Use the words in the box. (5 marks)',['The line round the middle of the Earth is the {{Equator}}.','Animals that sleep all winter {{hibernate}}.','Birds that fly to warmer places {{migrate}}.','People ski at {{Malam Jabba}} in Swat.','A house made of snow blocks is an {{igloo}}.'],1)),
  pg('Topic Test: Winter around the World (2)','Add up your marks from both pages.','Check places, animals and winter maths.',
   MA('3. Match. (4 marks)',['the Arctic','Antarctica','Australia','Pakistan'],['polar bears','penguins','summer in December','winter in December']),
   SO('4. North or south of the Equator? Sort. (4 marks)',['north','south'],['Canada','Australia','Russia','South Africa'],[0,1,0,1]),
   WP('5. Solve. (2 marks)',['It snowed 6 cm on Monday and 9 cm on Tuesday. That is {{15}} cm of snow.','A coat costs 900 rupees. A hat costs 300 rupees. The coat costs {{600}} rupees more.']),
   HOW),
  pg('Word Mat: Winter around the World','Keep this mat on the table. Read the words together.','Know winter words, places and animals.',
   CN(['globe-showing-asia-australia','sun'],'<b>Equator</b>: the line round the middle of the Earth · <b>north</b> of it: Pakistan, China, Canada, Russia, the UK · <b>south</b> of it: Australia, South Africa, New Zealand · when the north has winter, the south has summer','The Earth and seasons'),
   CN(['polar-bear','penguin','swan'],'<b>Arctic</b>: polar bears · <b>Antarctica</b>: penguins · <b>hibernate</b>: sleep through winter · <b>migrate</b>: travel to a warmer place · <b>thick fur</b>: keeps animals warm','Winter animals'),
   NO('Keep warm: wear layers, a woolly hat, gloves and socks, and drink something hot. Winter in Pakistan is December, January and February.'),
   BK(['winter','Equator','north','south','snow','frost','fog','hibernate','migrate','igloo']),
   DR('Draw a winter scene from a place in the world you would like to visit.',150))]);
});

/* D113: Grade 2 ICT topics 1 to 4 (Input and output; The desktop; Staying safe online; Files and folders).
   Old pages p1 to p12 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const IO=['input','output'],SN=['safe','not safe'],PS=['keep private','OK to share'],FF=['file','folder'];

 /* ---- Topic 1: Input and output ---- */
 mo(1,'Input or Output?',
  CN(['keyboard','desktop-computer','printer'],'An <b>input</b> device puts information <b>into</b> the computer. The computer works on it: this is <b>processing</b>. An <b>output</b> device gives the answer <b>out</b> to us.','Input, process, output'),
  CP('B. Input or output? Circle.',[['computer-mouse','a mouse',0],['speaker-high-volume','speakers',1],['camera','a webcam',0],['printer','a printer',1]],IO));
 mo(2,'What Does It Do?',
  MA('B. Match the device to its job. Write the letter in the box.',['scanner','webcam','speakers','projector','mouse'],['copies a paper page into the computer','sends a moving picture of you','play sounds aloud','shows the screen big on a wall','moves the pointer on the screen']),
  F('C. Input, process or output? Write it.',['Hira types her name. {{input}}','The computer works out 25 + 17. {{process}}','The answer 42 shows on the screen. {{output}}','Saad speaks into the microphone. {{input}}'],1));
 mo(3,'Storage',
  CN(['file-folder','laptop','cloud'],'<b>Storage</b> keeps our work safe when the computer is switched off. The <b>hard disk</b> is inside the computer. A <b>USB drive</b> and a <b>memory card</b> are small, so we can carry them. The <b>cloud</b> keeps work on the internet.','Where work is kept'),
  BK(['hard disk','USB drive','memory card','cloud']),
  F('B. Use the words in the box.',['The {{hard disk}} is inside the computer.','Saad carries his project to school on a {{USB drive}}.','A camera keeps its photos on a {{memory card}}.','Work saved on the internet is in the {{cloud}}.'],1),
  CH('C. True or false? Circle.',[['Storage keeps work when the computer is off.',0],['A mouse is a storage device.',1],['We can carry a USB drive in a pocket.',0]],TF));
 addPages(S,'Input and output',[
  pg('Input and Output Warm-up ★','Start here if this topic is new. Point to each device on a real computer.','Tell input devices from output devices.',
   CN(['keyboard','desktop-computer'],'<b>Input</b> goes <b>in</b>: we type, click or speak. <b>Output</b> comes <b>out</b>: we see or hear it.','In and out'),
   FP('A. Name the device. Use the box.',[['keyboard','a {{keyboard}}'],['computer-mouse','a {{mouse}}'],['printer','a {{printer}}'],['speaker-high-volume','{{speakers}}']],2),
   BK(['keyboard','mouse','printer','speakers']),
   CP('B. Input or output? Circle.',[['microphone','a microphone',0],['television','a screen',1],['headphone','headphones',1],['keyboard','a keyboard',0]],IO),
   DR('C. Draw a computer. Colour the input devices blue and the output devices red.',90)),
  pg('Input and Output Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about input, processing, output and storage.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "A printer is an input device."',1],['Sana says: "A webcam is an input device."',0],['Omar says: "A USB drive stores work."',0],['Hira says: "Speakers put sound into the computer."',1]],YN),
   CH('B. Odd one out. Circle the one that is different.',[['',['keyboard','mouse','printer'],2],['',['speakers','monitor','microphone'],2],['',['hard disk','USB drive','projector'],2]]),
   WR('C. A phone has a touchscreen. Explain why it is input and output.',[L,L]),
   WR('D. Put these in order: the answer shows, you type a sum, the computer works it out.',['1. ______________ 2. ______________ 3. ______________']),
   WP('E. Work it out.',['A scanner copies 4 pages a minute. 20 pages take {{5}} minutes.'])),
  pg('Topic Test: Input and Output (1)','A grown-up reads the instructions and marks the test out of 20.','Check input and output devices.',
   SC(20,10,16),
   SO('1. Input or output? Sort. (6 marks)',['input','output'],['keyboard','printer','microphone','speakers','scanner','monitor'],[0,1,0,1,0,1]),
   MA('2. Match the device to its job. (4 marks)',['mouse','webcam','projector','headphones'],['moves the pointer','sends your picture','shows the screen on a wall','let one person listen']),
   WR('Which device do you use most? (no marks)',[L])),
  pg('Topic Test: Input and Output (2)','Add up your marks from both pages.','Check processing and storage.',
   BK(['input','process','output','storage']),
   F('3. Use the words in the box. (4 marks)',['Typing on a keyboard is {{input}}.','The computer works on the information. It is the {{process}} step.','A picture on the screen is {{output}}.','A USB drive is {{storage}}.'],1),
   CH('4. True or false? Circle. (4 marks)',[['The hard disk is inside the computer.',0],['A memory card is an output device.',1],['Work in the cloud is kept on the internet.',0],['A touchscreen is only output.',1]],TF),
   WP('5. Work it out. (2 marks)',['A class has 8 computers. 3 need a new mouse. {{5}} have a good mouse.','A USB drive holds 10 files. Saad saves 7. He can save {{3}} more.']),
   HOW),
  pg('Word Mat: Input and Output','Keep this mat next to the computer. Read the words together.','Know words for input, output and storage.',
   CY('How a computer works',[['keyboard','input'],['gear','process'],['desktop-computer','output'],['file-folder','storage']]),
   CN(['keyboard','computer-mouse','microphone'],'<b>input</b>: keyboard · mouse · microphone · scanner · webcam · touchscreen','Input devices'),
   CN(['desktop-computer','printer','speaker-high-volume'],'<b>output</b>: monitor · printer · speakers · headphones · projector · touchscreen','Output devices'),
   CN(['file-folder','cloud'],'<b>storage</b>: hard disk · USB drive · memory card · the cloud','Storage'),
   BK(['input','output','process','storage','device','keyboard','mouse','monitor','printer','scanner','webcam','USB drive']),
   DR('Draw your favourite device and label it input or output.',100))]);

 /* ---- Topic 2: The desktop ---- */
 mo(4,'Desktop Words',
  CN(['desktop-computer','framed-picture','pushpin'],'The <b>desktop</b> is the first screen we see after the computer starts. It has a picture called the <b>wallpaper</b>, <b>icons</b> for programs and folders, and the <b>taskbar</b> with the <b>Start</b> button.','The desktop'),
  BK(['paint','music','folder','bin']),
  FP('B. Each icon opens something. Use the box.',[['artist-palette','the {{paint}} program'],['musical-note','the {{music}} player'],['file-folder','a {{folder}}'],['wastebasket','the recycle {{bin}}']],2));
 mo(5,'Starting and Stopping',
  CN(['electric-plug','desktop-computer','hourglass-done'],'To <b>start</b> a computer we press the <b>power button</b> once and wait. To <b>stop</b> it we <b>shut down</b> from the Start menu. Pulling out the plug can lose our work and harm the computer.','Start and stop safely'),
  F('B. Number the steps for starting a computer: 1 to 4.',['Wait for the desktop to appear. {{3}}','Switch on the plug at the wall. {{1}}','Press the power button. {{2}}','Double-click the icon for your program. {{4}}']),
  CH('C. True or false? Circle.',[['We pull out the plug to switch off every day.',1],['We close our programs before shutting down.',0],['Restart switches the computer off and on again.',0]],TF),
  WR('D. Why should we not pull out the plug to switch off?',[L]));
 mo(6,'Save Your Work',
  CN(['memo','file-folder','check-mark-button'],'We <b>save</b> our work so we can open it again later. Click <b>File</b>, then <b>Save</b>, or press <b>Ctrl + S</b>. Give the file a <b>name</b> and choose a <b>folder</b>.','Saving'),
  F('B. Number the steps for saving a new file: 1 to 4.',['Type a good file name. {{3}}','Click File. {{1}}','Click the Save button. {{4}}','Click Save As and choose a folder. {{2}}']),
  BK(['Ctrl + S','often','name']),
  F('C. Use the words in the box.',['A quick way to save is {{Ctrl + S}}.','We save {{often}} so we do not lose work.','We give each file a clear {{name}}.'],1));
 addPages(S,'The desktop',[
  pg('Desktop Warm-up ★','Start here if this topic is new. Look at a computer desktop together.','Know the desktop, icons and the taskbar.',
   CN(['desktop-computer','pushpin'],'The <b>desktop</b> has <b>icons</b> (small pictures) and a <b>taskbar</b> at the bottom. We <b>double-click</b> an icon to open it.','The desktop'),
   MA('A. Match. Write the letter in the box.',['icon','taskbar','wallpaper'],['a small picture we click','the bar at the bottom','the picture behind the icons']),
   BK(['save','shut down','double-click']),
   F('B. Use the words in the box.',['To open an icon, I {{double-click}} it.','Before I stop, I {{save}} my work.','To switch off, I {{shut down}} from the Start menu.'],1),
   CH('C. True or false? Circle.',[['The taskbar has the Start button.',0],['We pull out the plug to switch off.',1]],TF),
   DR('D. Draw a desktop with three icons and a taskbar.',95)),
  pg('Desktop Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about windows, saving and shutting down.',
   CN(['window','left-arrow'],'Every <b>window</b> has three buttons at the top right: <b>minimise</b> (hides it on the taskbar), <b>maximise</b> (makes it fill the screen) and <b>close</b> (shuts it).','Window buttons'),
   CH('A. Which button? Circle.',[['I want the window to fill the screen.',['maximise','close'],0],['I want to hide it for a moment and come back.',['minimise','close'],0],['I have finished and saved.',['close','maximise'],0]]),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Zara says: "Ctrl + S saves my work."',0],['Bilal says: "Close first, then save."',1],['Sana says: "The recycle bin keeps files I deleted."',0]],YN),
   WR('C. Hira switched off without saving. What happened? What should she do next time?',[L,L]),
   WP('D. Work it out.',['The desktop has 4 rows of icons with 5 icons in each row. There are {{20}} icons.'])),
  pg('Topic Test: The Desktop (1)','A grown-up reads the instructions and marks the test out of 20.','Check desktop words.',
   SC(20,10,16),
   MA('1. Match the word to its meaning. (5 marks)',['icon','taskbar','window','cursor','wallpaper'],['a small picture for a program','the bar along the bottom','a box where a program opens','shows where you point or type','the picture on the desktop']),
   CH('2. Circle. (5 marks)',[['To open an icon we',['double-click it','drag it to the bin'],0],['The Start button is on the',['taskbar','wallpaper'],0],['Files we delete go to the',['recycle bin','printer'],0],['To fill the screen we click',['maximise','minimise'],0],['To shut a window we click',['close','Start'],0]])),
  pg('Topic Test: The Desktop (2)','Add up your marks from both pages.','Check saving and shutting down.',
   F('3. Number the steps to shut down: 1 to 4. (4 marks)',['Click Shut down. {{4}}','Save your work. {{1}}','Click the Start button. {{3}}','Close your programs. {{2}}']),
   CH('4. True or false? Circle. (4 marks)',[['Ctrl + S saves our work.',0],['If we do not save, we may lose our work.',0],['Pulling out the plug is the best way to switch off.',1],['A file needs a clear name.',0]],TF),
   WP('5. Work it out. (2 marks)',['Saad had 9 icons. He deleted 3. He has {{6}} icons.','A computer takes 2 minutes to start. 3 computers start one after another. That takes {{6}} minutes.']),
   HOW),
  pg('Word Mat: The Desktop','Keep this mat next to the computer. Read the words together.','Know desktop words and the steps to save and shut down.',
   CN(['desktop-computer','framed-picture','pushpin'],'<b>icon</b>: a small picture · <b>taskbar</b>: the bar at the bottom · <b>Start</b> button · <b>wallpaper</b>: the desktop picture · <b>cursor</b>: shows where you point','Desktop words'),
   CN(['window'],'<b>minimise</b>: hide on the taskbar · <b>maximise</b>: fill the screen · <b>close</b>: shut the window','Window buttons'),
   CY('Save it',[['memo','File'],['file-folder','Save As'],['label','type a name'],['check-mark-button','Save']]),
   CY('Shut down',[['memo','save'],['window','close programs'],['pushpin','Start'],['electric-plug','Shut down']]),
   BK(['desktop','icon','taskbar','Start','window','cursor','double-click','save','Ctrl + S','shut down','restart','recycle bin']))]);

 /* ---- Topic 3: Staying safe online ---- */
 mo(7,'Safe or Not Safe?',
  CN(['shield','locked','raised-hand'],'Being safe online means we keep private things private, we are kind, and we <b>ask a grown-up</b> before we click, download or talk to someone new.','Safe online'),
  CP('B. Safe or not safe? Circle.',[['speech-balloon','chatting with someone you do not know',1],['video-game','playing a game a grown-up set up',0],['wrapped-gift','clicking "You won a prize!"',1],['books','using the school learning site',0]],SN),
  WR('C. Write one safe rule for using the internet at home.',[L]));
 mo(8,'Private Information',
  CN(['locked-with-key','identification-card','house'],'<b>Private information</b> tells people who you are or where to find you: your full name, address, school, phone number, password and photos of you. Keep it private online.','What is private?'),
  CH('B. Keep private or OK to share? Circle.',[['my school name',0],['my favourite cartoon',1],['a photo of my house',0],['my password',0],['my favourite fruit',1]],PS),
  F('C. Finish the sentence.',['I only share my password with my {{parents}}.','A good password is hard to {{guess}}.'],1));
 mo(9,'If Something Feels Wrong',
  CN(['stop-sign','raised-hand','speech-balloon'],'If something online makes you feel <b>scared</b>, <b>upset</b> or <b>uncomfortable</b>: stop, do not reply, and <b>tell</b> a trusted grown-up. You will not be in trouble.','Stop and tell'),
  CH('B. What should you do? Circle.',[['Someone in a game asks for your address.',['do not reply, tell a grown-up','tell them'],0],['A video shows something scary.',['close it and tell','keep watching'],0],['A message says "Keep this a secret from your parents."',['tell a grown-up','keep the secret'],0],['Someone sends you an unkind message.',['do not reply, tell a grown-up','send an unkind one back'],0]]),
  WR('C. Write the names of two trusted grown-ups.',[L,L]));
 addPages(S,'Staying safe online',[
  pg('Safe Online Warm-up ★','Start here if this topic is new. Talk about your family internet rules.','Know what to keep private and who to tell.',
   CN(['shield','raised-hand'],'Online, we keep private things <b>private</b>. If something feels wrong, we <b>tell</b> a grown-up.','Stay safe'),
   CP('A. Safe or not safe? Circle.',[['key','sharing my password with a friend',1],['raised-hand','asking Ammi before I click',0],['house','typing my address in a game',1],['thumbs-up','telling Abbu about a scary video',0]],SN),
   BK(['private','tell','stranger']),
   F('B. Use the words in the box.',['My password is {{private}}.','Someone I do not know is a {{stranger}}.','If I feel upset, I {{tell}} a grown-up.'],1),
   DR('C. Draw yourself using a computer safely with a grown-up nearby.',95)),
  pg('Safe Online Challenge ★★★','Read each question on your own first. A grown-up can help.','Make safe choices and explain them.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "A friend online is always who they say they are."',1],['Zara says: "I can tell Ammi even if I clicked something by mistake."',0],['Bilal says: "Pop-up prizes are often tricks."',0],['Saad says: "I can meet someone I only know from a game."',1]],YN),
   CH('B. Which is the stronger password? Circle.',[['',['1234','Kite7Moon'],1],['',['RedBus9Sky','sana'],0]]),
   WR('C. A game player asks, "Which school do you go to?" What do you do? Why?',[L,L]),
   WR('D. Make up a family rule for using a tablet.',[L])),
  pg('Topic Test: Staying Safe Online (1)','A grown-up reads the instructions and marks the test out of 20.','Check safe and unsafe choices.',
   SC(20,10,16),
   CH('1. Safe or not safe? Circle. (6 marks)',[['Asking a grown-up before downloading a game',0],['Sending a photo of yourself to a stranger',1],['Using a site your teacher shared',0],['Clicking a link in a message from someone you do not know',1],['Telling a grown-up about an unkind message',0],['Sharing your password with a classmate',1]],SN),
   SO('2. Keep private or OK to share? Sort. (4 marks)',['keep private','OK to share'],['home address','favourite colour','phone number','favourite game'],[0,1,0,1])),
  pg('Topic Test: Staying Safe Online (2)','Add up your marks from both pages.','Check what to do if something feels wrong.',
   BK(['stop','tell','reply','trouble']),
   F('3. Use the words in the box. (4 marks)',['If something feels wrong, I {{stop}}.','I do not {{reply}} to unkind messages.','I {{tell}} a trusted grown-up.','I will not be in {{trouble}} for telling.'],1),
   CH('4. What should you do? Circle. (4 marks)',[['A pop-up says you won a phone.',['close it and tell','click it'],0],['Someone asks for your password.',['say no','tell them'],0],['You see something scary.',['tell a grown-up','keep it secret'],0],['A friend is unkind online.',['tell a grown-up','be unkind back'],0]]),
   WR('5. Write two rules for staying safe online. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Staying Safe Online','Keep this mat next to the screen. Read the words together.','Know safe online words and rules.',
   CY('If something feels wrong',[['stop-sign','stop'],['prohibited','do not reply'],['raised-hand','tell a grown-up'],['thumbs-up','you are not in trouble']]),
   CN(['locked-with-key','house','identification-card'],'full name · home address · school · phone number · password · photos of me','Keep private'),
   CN(['warning','wrapped-gift','link'],'<b>pop-up</b>: a box that jumps onto the screen · <b>link</b>: takes you to another page · <b>download</b>: getting a new app or file. Ask first!','Ask before you click'),
   CN(['woman','man','woman-teacher'],'Ammi · Abbu · Nani · my teacher. A person I only know online is a <b>stranger</b>.','Trusted grown-ups'),
   BK(['online','private','password','stranger','pop-up','link','download','trusted','kind','tell','safe','unsafe']))]);

 /* ---- Topic 4: Files and folders ---- */
 mo(10,'File Words',
  CN(['page-with-curl','file-folder','card-index-dividers'],'A <b>file</b> is one piece of work, like a story or a drawing. A <b>folder</b> holds files together, the way a school bag holds books. A folder can have more folders inside it, called <b>subfolders</b>.','Files and folders'),
  FP('B. File or folder? Write it.',[['memo','my Eid story: {{file}}'],['file-folder','Pictures: {{folder}}'],['framed-picture','cat drawing: {{file}}'],['card-index-dividers','School Work: {{folder}}']],2),
  CH('C. Circle.',[['To change a file name we',['rename it','delete it'],0],['A file we do not need goes in the',['recycle bin','taskbar'],0],['A folder inside a folder is a',['subfolder','window'],0]]));
 mo(11,'Organise',
  CN(['file-folder','card-index-dividers','magnifying-glass-tilted-left'],'Tidy folders help us <b>find</b> our work quickly. Make one folder for each subject, then put each file in the folder it belongs to.','Keep it tidy'),
  SO('B. Which folder? Sort.',['Maths','English','Science'],['times tables','my poem','plant diagram','fractions quiz','spelling list','magnet test'],[0,1,2,0,1,2]),
  WP('C. Work it out.',['Sana has 18 photos. She puts 9 in the Eid folder and the rest in the Trip folder. The Trip folder has {{9}} photos.','A folder has 4 subfolders. Each has 5 files. That is {{20}} files.']));
 mo(12,'Good Names',
  CN(['label','memo','thumbs-up'],'A good file name tells us <b>what is inside</b>. Use your name and the topic, like <b>Hira-plants-poster</b>. Names like <b>abc</b> or <b>new1</b> do not help.','Good file names'),
  CH('B. Circle the better file name.',[['',['Bilal-spelling-test','qwerty'],0],['',['untitled','Zara-moon-drawing'],1],['',['Saad-times-tables','file2'],0]]),
  WR('C. Write a good file name for each one.',['a drawing of a cat: ______________________','a story about the rain: ______________________','your Maths homework: ______________________']),
  CH('D. True or false? Circle.',[['A good name helps us find a file fast.',0],['Every file should be called new.',1]],TF));
 addPages(S,'Files and folders',[
  pg('Files and Folders Warm-up ★','Start here if this topic is new. Open a folder on a computer together.','Tell a file from a folder.',
   CN(['memo','file-folder'],'A <b>file</b> is one piece of work. A <b>folder</b> keeps files together.','File and folder'),
   CP('A. File or folder? Circle.',[['framed-picture','a drawing of a kite',0],['file-folder','My Stories',1],['memo','a letter to Nani',0],['card-index-dividers','Homework',1]],FF),
   BK(['save','folder','name']),
   F('B. Use the words in the box.',['I {{save}} my work so I do not lose it.','I put my drawings in a {{folder}}.','I give my file a good {{name}}.'],1),
   DR('C. Draw a folder with three files inside. Write a name on each file.',95)),
  pg('Files and Folders Challenge ★★★','Read each question on your own first. A grown-up can help.','Organise files and fix bad file names.',
   SO('A. Sort into folders.',['Eid','Holiday','School'],['Eid-mehndi-photo','beach-photo','class-timetable','Eid-card','mountain-photo','spelling-test'],[0,1,2,0,1,2]),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "A folder can hold other folders."',0],['Hira says: "Renaming a file deletes it."',1],['Bilal says: "Deleted files go to the recycle bin first."',0]],YN),
   WR('C. Fix these bad file names. Write better ones.',['abc (a poem about the moon): ______________________','new1 (a picture of a camel): ______________________']),
   WP('D. Work it out.',['A folder has 24 files. Zara moves half of them to a new folder. She moves {{12}} files.'])),
  pg('Topic Test: Files and Folders (1)','A grown-up reads the instructions and marks the test out of 20.','Check file and folder words.',
   SC(20,10,16),
   MA('1. Match the word to its meaning. (5 marks)',['file','folder','save','rename','delete'],['one piece of work','keeps files together','keep your work to open later','change a name','remove a file']),
   SO('2. Which folder? Sort. (6 marks)',['Pictures','Stories'],['sun drawing','Eid story','cat picture','kite story','flower painting','rain story'],[0,1,0,1,0,1])),
  pg('Topic Test: Files and Folders (2)','Add up your marks from both pages.','Check good file names and tidy folders.',
   CH('3. Circle the better file name. (3 marks)',[['',['Saad-plants-poster','xyz'],0],['',['untitled','Sana-Eid-card'],1],['',['Hira-sums-quiz','file5'],0]]),
   CH('4. True or false? Circle. (4 marks)',[['Tidy folders help us find work.',0],['A subfolder is a folder inside a folder.',0],['A file name should tell what is inside.',0],['We should save every file on the desktop.',1]],TF),
   WP('5. Work it out. (2 marks)',['A folder has 3 subfolders with 6 files in each. That is {{18}} files.','Bilal had 15 files. He deleted 4. He has {{11}} files.']),
   HOW),
  pg('Word Mat: Files and Folders','Keep this mat next to the computer. Read the words together.','Know words for files, folders and file names.',
   CN(['memo','file-folder','card-index-dividers'],'<b>file</b>: one piece of work · <b>folder</b>: keeps files together · <b>subfolder</b>: a folder inside a folder','Files and folders'),
   CN(['label','pen','wastebasket'],'<b>save</b>: keep your work · <b>rename</b>: change a name · <b>delete</b>: remove · <b>recycle bin</b>: where deleted files wait','Things we do'),
   NO('A good file name = <b>your name</b> + <b>what it is</b>, like <b>Saad-kite-drawing</b>.'),
   CY('My folders',[['file-folder','School Work'],['card-index-dividers','Maths'],['card-index-dividers','English'],['memo','Saad-sums-quiz']]),
   BK(['file','folder','subfolder','save','Save As','rename','delete','recycle bin','organise','file name']),
   DR('Draw your own folders for school work.',90))]);
});

/* D114: Grade 2 ICT topics 5 to 8 (Paint tools; Algorithms; Searching online; Email).
   Old pages p13 to p24 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const KU=['kind','unkind'],GB=['good search','weak search'];

 /* ---- Topic 5: Paint tools ---- */
 mo(13,'Tool Jobs',
  CN(['artist-palette','paintbrush','pencil'],'A <b>paint program</b> lets us draw on the computer. We pick a <b>tool</b> and a <b>colour</b>, then drag on the white <b>canvas</b>.','Drawing on a computer'),
  BK(['brush','fill','eraser','shapes']),
  FP('B. Which tool? Use the box.',[['paintbrush','paints soft lines: {{brush}}'],['droplet','colours a whole space: {{fill}}'],['sponge','rubs out a mistake: {{eraser}}'],['blue-square','draws a neat square: {{shapes}}']],2),
  CH('C. Circle the tool you need.',[['I want to write "Eid Mubarak" on my card.',['text tool','eraser'],0],['I want the sky all blue at once.',['fill','pencil'],0]]));
 mo(14,'Make a Poster',
  CN(['framed-picture','memo','artist-palette'],'A good poster has a <b>big title</b> we can read from far away, <b>one main picture</b>, and only a few <b>bright colours</b>. Plan it on paper first, then make it on the computer.','A good poster'),
  DR('B. Plan your poster here. Draw a box for the title and a box for the picture.',105),
  CH('C. Good poster or not? Circle yes or no.',[['The title is tiny.',1],['The words are easy to read.',0],['There are twenty pictures.',1],['The colours stand out.',0]],YN),
  WR('D. My poster is about: ______________________. One thing I will check before I print it:',[L]));
 mo(15,'Undo Helps',
  CN(['left-arrow','right-arrow','pencil'],'<b>Undo</b> takes back the last thing we did. We click the <b>back arrow</b> or press <b>Ctrl + Z</b>. We can undo more than once. <b>Redo</b> brings it back if we change our mind.','Undo and redo'),
  BK(['Ctrl + Z','redo','eraser','save']),
  F('B. Use the words in the box.',['A quick way to undo is {{Ctrl + Z}}.','To bring back what I undid, I click {{redo}}.','To rub out a small part, I use the {{eraser}}.','When my picture is finished, I {{save}} it.'],1),
  CH('C. What should Saad do? Circle.',[['The fill went into the whole page by mistake.',['undo','start again'],0],['He wants to keep his picture for tomorrow.',['save it','close it'],0]]),
  WP('D. Work it out.',['Zara made 6 mistakes. She clicked undo 4 times. {{2}} mistakes are still there.']));
 addPages(S,'Paint tools',[
  pg('Paint Tools Warm-up ★','Start here if this topic is new. Open a paint program together.','Know the main paint tools.',
   CN(['paintbrush','artist-palette'],'We pick a <b>tool</b>, then a <b>colour</b>, then draw on the <b>canvas</b>.','Pick, then draw'),
   FP('A. Name the tool. Use the box.',[['pencil','the {{pencil}}'],['paintbrush','the {{brush}}'],['droplet','the {{fill}} bucket'],['sponge','the {{eraser}}']],2),
   BK(['pencil','brush','fill','eraser']),
   CH('B. True or false? Circle.',[['The fill tool colours a whole space.',0],['Undo takes back the last thing we did.',0],['The eraser adds colour.',1]],TF),
   DR('C. Draw a house with a sun. Colour it like you would on the computer.',120)),
  pg('Paint Tools Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose tools and explain mistakes.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Ctrl + Z is undo."',0],['Hira says: "Use the fill tool to write words."',1],['Omar says: "The colour picker copies a colour from the picture."',0],['Sana says: "Undo works only once."',1]],YN),
   WR('B. Sana used fill on a circle with a gap in its line. The whole page went red. Why? How can she fix it?',[L,L]),
   F('C. Number the steps to draw a yellow sun: 1 to 4.',['Click on the canvas and drag. {{3}}','Choose the circle shape. {{1}}','Use fill to colour it in. {{4}}','Pick yellow. {{2}}']),
   WP('D. Work it out.',['A poster has 3 flowers. Each has 5 petals. That is {{15}} petals.','Omar clicked undo 7 times, then redo 2 times. He undid {{5}} steps in the end.'])),
  pg('Topic Test: Paint Tools (1)','A grown-up reads the instructions and marks the test out of 20.','Check paint tools and their jobs.',
   SC(20,10,16),
   MA('1. Match the tool to its job. (6 marks)',['pencil','brush','fill','eraser','text tool','colour picker'],['draws thin lines','paints soft, thick lines','colours a whole space','rubs out','adds words','copies a colour']),
   CH('2. Circle the tool you need. (4 marks)',[['A neat circle',['shapes tool','eraser'],0],['A whole green field',['fill','pencil'],0],['The word "Welcome"',['text tool','brush'],0],['Take back a mistake',['undo','save'],0]]),
   WR('Which tool do you like best? (no marks)',[L])),
  pg('Topic Test: Paint Tools (2)','Add up your marks from both pages.','Check undo, saving and planning a poster.',
   BK(['canvas','undo','Ctrl + Z','title']),
   F('3. Use the words in the box. (4 marks)',['We draw on the white {{canvas}}.','{{undo}} takes back the last step.','A quick key for undo is {{Ctrl + Z}}.','A poster needs a big {{title}}.'],1),
   CH('4. True or false? Circle. (4 marks)',[['We plan a poster on paper first.',0],['A poster should have tiny words.',1],['Redo brings back what we undid.',0],['We should save our picture.',0]],TF),
   WP('5. Work it out. (2 marks)',['A picture has 4 trees and 3 birds. That is {{7}} things.','Hira made 9 stars. She erased 4. {{5}} stars are left.']),
   HOW),
  pg('Word Mat: Paint Tools','Keep this mat next to the computer. Read the words together.','Know paint tool words.',
   CN(['pencil','paintbrush','droplet'],'<b>pencil</b>: thin lines · <b>brush</b>: soft lines · <b>fill</b>: colours a whole space · <b>eraser</b>: rubs out','Drawing tools'),
   CN(['blue-square','input-latin-letters','artist-palette'],'<b>shapes</b>: neat circles, squares, lines · <b>text tool</b>: adds words · <b>colour picker</b>: copies a colour','More tools'),
   CN(['left-arrow','right-arrow'],'<b>undo</b> (Ctrl + Z): take back · <b>redo</b>: bring back','Changed my mind'),
   CY('Make a poster',[['memo','plan'],['blue-square','shapes'],['artist-palette','colours'],['input-latin-letters','title'],['check-mark-button','save']]),
   BK(['paint program','canvas','tool','colour','pencil','brush','fill','eraser','shapes','text','undo','redo']))]);

 /* ---- Topic 6: Algorithms ---- */
 mo(16,'What Is an Algorithm?',
  CN(['clipboard','right-arrow','robot'],'An <b>algorithm</b> is a list of <b>steps</b> to do a job. The steps must be <b>clear</b> and in the right <b>order</b>. People, computers and robots follow algorithms.','Algorithms'),
  CH('B. Is it an algorithm? Circle yes or no.',[['1. Put on socks. 2. Put on shoes. 3. Tie the laces.',0],['A picture of a cat.',1],['1. Open the tap. 2. Wet your hands. 3. Use soap. 4. Rinse.',0]],YN),
  FP('C. Everyday algorithms. What is the job? Use the box.',[['toothbrush','brushing {{teeth}}'],['cooking','making an {{egg}}'],['seedling','planting a {{seed}}'],['envelope','sending a {{letter}}']],2),
  BK(['teeth','egg','seed','letter']));
 mo(17,'Fix the Algorithm',
  CN(['bug','magnifying-glass-tilted-left','check-mark-button'],'A mistake in an algorithm is called a <b>bug</b>. Finding and fixing it is called <b>debugging</b>. ','Bugs'),
  F('B. Number the steps for making a cup of tea: 1 to 5.',['Pour the hot water into the cup. {{3}}','Boil the water. {{1}}','Add milk and stir. {{5}}','Take the tea bag out. {{4}}','Put a tea bag in the cup. {{2}}']),
  CH('C. Find the bug. Which step is wrong? Circle.',[['Brushing teeth: 1. Rinse your mouth. 2. Put toothpaste on the brush. 3. Brush.',['step 1','step 3'],0],['Putting on a jumper: 1. Put your arms in. 2. Pull it over your head. 3. Fly a kite.',['step 1','step 3'],1]]),
  WR('D. Fix it. Write the correct order for "1. Eat the banana. 2. Peel the banana. 3. Put the peel in the bin."',[L]));
 mo(18,'Write an Algorithm',
  CN(['robot','up-arrow','right-arrow'],'A robot only does <b>exactly</b> what we say. So we use clear words like <b>forward 2</b>, <b>turn left</b>, <b>turn right</b> and <b>stop</b>.','Instructions for a robot'),
  WR('B. Write an algorithm for getting ready for school.',['1. ______________________','2. ______________________','3. ______________________']),
  CH('C. Clear or not clear? Circle.',[['Move forward 3 squares.',['clear','not clear'],0],['Go somewhere.',['clear','not clear'],1],['Do the thing.',['clear','not clear'],1]]));
 addPages(S,'Algorithms',[
  pg('Algorithms Warm-up ★','Start here if this topic is new. Act out the steps together.','Know that an algorithm is steps in order.',
   CN(['clipboard','right-arrow'],'An <b>algorithm</b> is <b>steps</b> in the right <b>order</b>.','Steps in order'),
   CY('Washing hands',[['potable-water','wet'],['soap','soap'],['bubbles','rub'],['droplet','rinse'],['roll-of-paper','dry']]),
   F('A. Number the steps: 1 to 3.',['Eat the sandwich. {{3}}','Wash your hands. {{1}}','Make the sandwich. {{2}}']),
   BK(['steps','order','bug']),
   F('B. Use the words in the box.',['An algorithm is a list of {{steps}}.','The steps must be in the right {{order}}.','A mistake in an algorithm is a {{bug}}.'],1),
   DR('C. Draw the first step of getting dressed.',85)),
  pg('Algorithms Challenge ★★★','Read each question on your own first. A grown-up can help.','Debug and write precise algorithms.',
   NO('The robot starts on START facing right. One square at a time.'),
   CH('A. Where does the robot stop? Circle.',[['forward 2, forward 1',['3 squares right','2 squares right'],0],['forward 4, back 1',['3 squares right','5 squares right'],0],['forward 2, turn left, forward 1',['2 right and 1 up','1 right and 2 up'],0]]),
   CH('B. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "A robot guesses what I mean."',1],['Zara says: "Order matters in an algorithm."',0],['Saad says: "Debugging means fixing mistakes."',0]],YN),
   WR('C. Write an algorithm a friend could follow to draw a square on paper.',[L,L,L]),
   WP('D. Work it out.',['A robot needs 3 steps to cross one mat. 4 mats need {{12}} steps.'])),
  pg('Topic Test: Algorithms (1)','A grown-up reads the instructions and marks the test out of 20.','Check what an algorithm is.',
   SC(20,10,16),
   BK(['algorithm','order','bug','debug','robot']),
   F('1. Use the words in the box. (5 marks)',['A list of steps to do a job is an {{algorithm}}.','Steps must be in the right {{order}}.','A mistake is a {{bug}}.','To fix a mistake is to {{debug}}.','A {{robot}} does exactly what we say.'],1),
   F('2. Number the steps for planting a seed: 1 to 5. (5 marks)',['Water it every day. {{5}}','Fill the pot with soil. {{1}}','Cover the seed with soil. {{4}}','Make a hole. {{2}}','Drop the seed in. {{3}}']),
   WR('Which algorithm do you follow every morning? (no marks)',[L])),
  pg('Topic Test: Algorithms (2)','Add up your marks from both pages.','Check debugging and clear instructions.',
   CH('3. Clear or not clear? Circle. (4 marks)',[['Forward 2 squares.',['clear','not clear'],0],['Go a bit.',['clear','not clear'],1],['Turn left.',['clear','not clear'],0],['Do it nicely.',['clear','not clear'],1]]),
   CH('4. Find the bug. Circle the step in the wrong place. (2 marks)',[['1. Put on shoes. 2. Put on socks. 3. Walk out.',['step 1','step 3'],0],['1. Open the book. 2. Read it. 3. Pick a book.',['step 3','step 2'],0]]),
   WR('5. Write 3 steps for brushing your teeth. (3 marks)',['1. ______________________','2. ______________________','3. ______________________']),
   WP('6. Work it out. (1 mark)',['A robot goes forward 5, then back 2. It is {{3}} squares from the start.']),
   HOW),
  pg('Word Mat: Algorithms','Keep this mat on the table. Read the words together.','Know algorithm words.',
   CN(['clipboard','right-arrow'],'<b>algorithm</b>: a list of steps to do a job · <b>step</b>: one thing to do · <b>order</b>: which step comes first, next, last','Algorithms'),
   CN(['bug','magnifying-glass-tilted-left'],'<b>bug</b>: a mistake in the steps · <b>debug</b>: find and fix the mistake','Bugs'),
   CN(['robot','up-arrow','left-arrow'],'<b>forward</b> · <b>back</b> · <b>turn left</b> · <b>turn right</b> · <b>stop</b>','Robot words'),
   CY('First, next, then, last',[['seedling','first'],['right-arrow','next'],['right-arrow','then'],['check-mark-button','last']]),
   BK(['algorithm','step','order','first','next','last','bug','debug','robot','instruction','clear','repeat']))]);

 /* ---- Topic 7: Searching online ---- */
 mo(19,'Search Words',
  CN(['magnifying-glass-tilted-left','laptop','globe-with-meridians'],'A <b>search engine</b> helps us find things on the internet. We type <b>key words</b> into the search box. Good key words are short and say exactly what we want.','Searching'),
  CH('B. Circle the better search words.',[['How tall is a giraffe?',['giraffe height','animals'],0],['Which planet is the biggest?',['biggest planet','space stuff'],0],['How do caterpillars change?',['caterpillar life cycle','green'],0],['What do pandas eat?',['panda food','black and white'],0]]),
  WR('C. Write key words for each question.',['Where do penguins live? ______________________','How many legs does a spider have? ______________________','What is the longest river in Pakistan? ______________________']),
  CH('D. True or false? Circle.',[['Short key words work well.',0],['We should search with a grown-up nearby.',0]],TF));
 mo(20,'Is It True?',
  CN(['thinking-face','books','check-mark-button'],'Not everything online is true. Anyone can put things on the internet. We <b>check</b> facts in a book, on a <b>trusted site</b> or with a grown-up. If two good places say the same thing, it is more likely to be true.','Check it'),
  CH('B. Fact or not likely? Circle.',[['Cows can fly to the moon.',['fact','not likely'],1],['Water freezes when it is very cold.',['fact','not likely'],0],['Eat 100 sweets to grow tall!',['fact','not likely'],1],['The sun is a star.',['fact','not likely'],0]]),
  CH('C. Where is a good place to check? Circle.',[['',['a school library book','a pop-up advert'],0],['',['a random comment','a trusted learning site'],1],['',['my teacher','a stranger in a game'],0]]));
 mo(21,'My Search',
  CN(['magnifying-glass-tilted-left','raised-hand','memo'],'Before you search, <b>ask a grown-up</b>. Read the <b>results</b> slowly. Click only results that look safe. If you see something that worries you, <b>close it and tell</b>.','Search safely'),
  F('B. Number the steps for a search: 1 to 4.',['Read the results. {{3}}','Ask a grown-up. {{1}}','Type key words in the search box. {{2}}','Check the answer in a book. {{4}}']),
  WR('C. Search a second question and write the answer.',['My question: ______________________','Key words I typed: ______________________','Answer: ______________________','Where I checked it: ______________________']),
  CH('D. Circle.',[['A scary picture comes up.',['close it and tell','keep looking'],0]]));
 addPages(S,'Searching online',[
  pg('Searching Warm-up ★','Start here if this topic is new. Search one question together.','Choose simple key words and search safely.',
   CN(['magnifying-glass-tilted-left','laptop'],'We type <b>key words</b> in the <b>search box</b> to find things online.','Searching'),
   CP('A. Good search words or weak? Circle.',[['camel','camel facts',0],['cat','animal stuff please help',1],['sun','sun facts for kids',0],['thinking-face','I want to know a thing',1]],GB),
   BK(['search','grown-up','check']),
   F('B. Use the words in the box.',['I {{search}} with short key words.','I ask a {{grown-up}} before I search.','I {{check}} facts in a book too.'],1),
   DR('C. Draw a search box. Write key words for an animal you like.',85)),
  pg('Searching Challenge ★★★','Read each question on your own first. A grown-up can help.','Choose key words and judge what is true.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "The first result is always true."',1],['Hira says: "I can check a fact in two places."',0],['Saad says: "Adverts are sometimes at the top of results."',0],['Zara says: "Long sentences are the best key words."',1]],YN),
   WR('B. Turn each question into 2 or 3 key words.',['Why do leaves fall in autumn? ______________________','What is the capital city of Pakistan? ______________________']),
   WR('C. A site says "Drinking juice makes you fly." How do you know it is not true? What do you do?',[L,L]),
   WP('D. Work it out.',['A search shows 10 results on a page. 3 pages show {{30}} results.']),
   CH('E. Where is a good place to check? Circle.',[['',['an encyclopedia','a pop-up game'],0],['',['a chat message','my teacher'],1]])),
  pg('Topic Test: Searching Online (1)','A grown-up reads the instructions and marks the test out of 20.','Check key words and search words.',
   SC(20,10,16),
   MA('1. Match the word to its meaning. (5 marks)',['search engine','key words','results','trusted site','advert'],['helps us find things online','short words we type','the list we get back','a site we can believe','tries to sell us something']),
   CH('2. Circle the better key words. (5 marks)',[['',['elephant facts','big grey thing'],0],['',['stuff about rain','rain facts for kids'],1],['',['Lahore weather','is it hot'],0],['',['planets of the solar system','space'],0],['',['ummm help','tiger food'],1]]),
   WR('What would you like to search for? (no marks)',[L])),
  pg('Topic Test: Searching Online (2)','Add up your marks from both pages.','Check true facts and safe searching.',
   CH('3. Fact or not likely? Circle. (4 marks)',[['Plants need water.',['fact','not likely'],0],['Fish can ride bicycles.',['fact','not likely'],1],['The moon goes round the Earth.',['fact','not likely'],0],['Chocolate is a vegetable.',['fact','not likely'],1]]),
   CH('4. True or false? Circle. (4 marks)',[['We ask a grown-up before we search.',0],['Everything online is true.',1],['A book can help us check a fact.',0],['If we see something scary, we close it and tell.',0]],TF),
   WR('5. Write key words to find out what koalas eat. (2 marks)',[L]),
   WR('Write one place where you can check a fact. (no marks)',[L]),
   HOW),
  pg('Word Mat: Searching Online','Keep this mat next to the computer. Read the words together.','Know words for searching safely.',
   CN(['magnifying-glass-tilted-left','globe-with-meridians'],'<b>search engine</b>: finds things online · <b>search box</b>: where we type · <b>key words</b>: short words for what we want · <b>results</b>: the list we get back','Search words'),
   CN(['books','check-mark-button','thinking-face'],'<b>fact</b>: something true · <b>check</b>: look in a book or a trusted site · <b>advert</b>: tries to sell us something','Is it true?'),
   CY('How to search',[['raised-hand','ask'],['keyboard','type key words'],['magnifying-glass-tilted-left','read results'],['books','check']]),
   NO('Good key words: <b>panda food</b> &nbsp; Weak key words: <b>I want to know about the black and white bear thing</b>'),
   BK(['internet','search engine','search box','key words','results','link','fact','check','trusted','advert','safe','tell']))]);

 /* ---- Topic 8: Email ---- */
 mo(22,'Email Parts',
  CN(['envelope','laptop','memo'],'An <b>email</b> is a message we send on a computer or phone. It has an <b>email address</b> (who it goes to), a <b>subject</b> (what it is about), a <b>greeting</b>, the <b>message</b> and a <b>sign-off</b> with our name.','Email'),
  F('B. Label the parts of this email. Use: greeting, subject, sign-off, To.',['{{To}}: nani@family.pk','{{subject}}: Thank you for the book','{{greeting}}: Dear Nani,','I love the book about stars. I read it every night.','{{sign-off}}: Love from Omar'],1),
  CH('C. Circle the better subject line.',[['',['Hi','Party on Saturday'],1],['',['Thank you for the gift','Hello'],0],['',['My science project','stuff'],0]]));
 mo(23,'Kind Emails',
  CN(['red-heart','envelope','smiling-face'],'We write emails <b>kindly</b>, like we talk to someone face to face. We use <b>please</b> and <b>thank you</b>. We do not write in ALL CAPITAL LETTERS, because it looks like shouting.','Be kind in emails'),
  CH('B. Kind or unkind? Circle.',[['Thank you for helping me with my homework.',0],['YOU ARE SO SLOW.',1],['Please can you send me the photos?',0],['Your drawing is silly.',1],['I hope you feel better soon.',0]],KU),
  WR('C. Make this email kind. "Give me my book back now."',[L]),
  CH('D. What should you do? Circle.',[['You get an unkind email.',['tell a grown-up','send an unkind one back'],0]]));
 mo(24,'Write an Email',
  CN(['writing-hand','envelope','check-mark-button'],'Before we press <b>Send</b>, we <b>check</b>: Is the address right? Is the subject clear? Is it kind? Is the spelling right? A grown-up checks too.','Check before you send'),
  F('B. Number the steps to send an email: 1 to 5.',['Write the message. {{4}}','Type the email address. {{2}}','Click New email. {{1}}','Press Send. {{5}}','Write the subject. {{3}}']),
  CH('C. True or false? Circle.',[['Once it is sent, we cannot take an email back.',0],['We share our password in emails.',1]],TF));
 addPages(S,'Email',[
  pg('Email Warm-up ★','Start here if this topic is new. Look at an email with a grown-up.','Know the main parts of an email.',
   CN(['envelope','laptop'],'An <b>email</b> is a message sent on a computer. It has an <b>address</b>, a <b>subject</b> and a <b>message</b>.','Email'),
   MA('A. Match. Write the letter in the box.',['To','Subject','Send'],['who gets the email','what it is about','the button to post it']),
   BK(['kind','subject','Send']),
   F('B. Use the words in the box.',['I write a clear {{subject}}.','My email is {{kind}}.','When it is ready, I press {{Send}}.'],1),
   CH('C. Kind or unkind? Circle.',[['Thank you, Nani!',0],['GO AWAY.',1]],KU),
   DR('D. Draw an envelope and write who you would email.',85)),
  pg('Email Challenge ★★★','Read each question on your own first. A grown-up can help.','Write clear, kind and safe emails.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "All capital letters looks like shouting."',0],['Hira says: "Subject: hi is a clear subject."',1],['Bilal says: "I open every link in every email."',1],['Sana says: "I check the address before I send."',0]],YN),
   WR('B. Write a clear subject line for each email.',['inviting a cousin to your birthday: ______________________','asking your teacher about homework: ______________________']),
   WR('C. An email says "You won a tablet! Send your address." What is wrong? What do you do?',[L,L]),
   WP('D. Work it out.',['Zara emails 3 friends. Each friend replies 2 times. She gets {{6}} replies.']),
   CH('E. Circle the better sign-off.',[['',['Love from Hira','bye.'],0],['',['whatever','Thank you, Saad'],1]])),
  pg('Topic Test: Email (1)','A grown-up reads the instructions and marks the test out of 20.','Check the parts of an email.',
   SC(20,10,16),
   MA('1. Match the part to its job. (5 marks)',['To','Subject','greeting','message','sign-off'],['the email address it goes to','what the email is about','Dear Nani,','what we want to say','Love from Saad']),
   CH('2. Circle the better subject line. (3 marks)',[['',['Football match on Friday','hello'],0],['',['ok','Photos from the trip'],1],['',['Thank you for the card','yes'],0]]),
   CH('3. Kind or unkind? Circle. (2 marks)',[['Please may I borrow your book?',0],['THAT IS WRONG.',1]],KU)),
  pg('Topic Test: Email (2)','Add up your marks from both pages.','Check safe and kind emails.',
   CH('4. True or false? Circle. (4 marks)',[['We check an email before we press Send.',0],['We send our password by email.',1],['Writing in all capitals looks like shouting.',0],['We open links from people we do not know.',1]],TF),
   WR('5. Write a short email to a friend. (4 marks: address, subject, greeting, message)',['To: ______________________','Subject: ______________________','______________________','______________________']),
   WP('6. Work it out. (2 marks)',['Omar got 8 emails. He deleted 3. He has {{5}} emails.','A class sends 2 emails a day for 5 days. That is {{10}} emails.']),
   HOW),
  pg('Word Mat: Email','Keep this mat next to the computer. Read the words together.','Know email words.',
   CN(['envelope','laptop'],'<b>email</b>: a message sent online · <b>email address</b>: where it goes, like name@school.pk · <b>inbox</b>: where emails arrive','Email words'),
   CN(['memo','writing-hand'],'<b>To</b> · <b>Subject</b>: what it is about · <b>greeting</b>: Dear ... · <b>message</b> · <b>sign-off</b>: From ...','Parts of an email'),
   CY('Check before Send',[['envelope','address'],['label','subject'],['red-heart','kind'],['pencil','spelling'],['check-mark-button','Send']]),
   CN(['warning','link'],'Do not open links or files from people you do not know. Tell a grown-up about any unkind or strange email.','Stay safe'),
   BK(['email','address','inbox','subject','greeting','message','sign-off','Send','reply','kind','link','check']))]);
});

/* D115: Grade 2 ICT topics 9 to 12 (Screen time balance; Taking care of devices; Typing practice; Simple slides).
   Old pages p25 to p50 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-computer';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const HN=['healthy','not healthy'],GC=['good care','bad care'],SN=['safe','not safe'],GN=['good','not good'];

 /* ---- Topic 9: Screen time balance ---- */
 mo(25,'Healthy Habits',
  CN(['mobile-phone','television','soccer-ball'],'<b>Screen time</b> is time we spend on phones, tablets, computers and TV. Screens help us learn and have fun, but our bodies also need <b>play</b>, <b>sleep</b>, <b>reading</b> and <b>family time</b>. A good day has a <b>balance</b>.','Screen time balance'),
  CP('B. Healthy habit or not? Circle.',[['bed','Screens off well before bedtime',0],['eye','Looking far away to rest my eyes',0],['fork-and-knife-with-plate','Watching videos at every meal',1],['person-running','Playing outside after school',0],['sleeping-face','Playing games late at night',1]],HN));
 mo(26,'My Day',
  CN(['alarm-clock','books','bed'],'Our day has many parts: school, homework, meals, play, family time and sleep. Screens should be only a <b>small part</b> of the day. We agree on screen time with our grown-ups.','A balanced day'),
  CH('B. Screen or no screen? Circle.',[['flying a kite',['screen','no screen'],1],['a video call with Nani',['screen','no screen'],0],['building with blocks',['screen','no screen'],1],['a cartoon on TV',['screen','no screen'],0]]),
  WP('C. Work it out.',['Sana watched cartoons for 20 minutes and played a game for 10 minutes. That is {{30}} minutes of screen time.','Omar may use the tablet for 30 minutes. He has used 20 minutes. He has {{10}} minutes left.']));
 mo(27,'Fun Without Screens',
  CN(['kite','books','puzzle-piece'],'There are lots of ways to have fun <b>without a screen</b>: reading, drawing, puzzles, board games, helping at home and playing outside.','Screen-free fun'),
  BK(['kite','book','puzzle','football']),
  FP('B. Name the screen-free fun. Use the box.',[['kite','flying a {{kite}}'],['books','reading a {{book}}'],['puzzle-piece','doing a {{puzzle}}'],['soccer-ball','playing {{football}}']],2));
 addPages(S,'Screen time balance',[
  pg('Screen Time Warm-up ★','Start here if this topic is new. Talk about your day together.','Know that screens are one part of a healthy day.',
   CN(['mobile-phone','soccer-ball'],'Screens are fun, but we also need to <b>play</b>, <b>read</b> and <b>sleep</b>.','Balance'),
   FP('A. Is it a screen? Write yes or no.',[['television','a TV: {{yes}}'],['kite','a kite: {{no}}'],['laptop','a laptop: {{yes}}'],['books','a book: {{no}}']],2),
   BK(['play','sleep','break']),
   F('B. Use the words in the box.',['I go outside to {{play}}.','I take a {{break}} from the screen.','I need lots of {{sleep}}.'],1),
   CH('C. Healthy or not? Circle.',[['Reading a book at bedtime.',0],['Watching TV all day.',1],['Riding my bicycle.',0]],HN),
   DR('D. Draw your favourite screen-free game.',75)),
  pg('Screen Time Challenge ★★★','Read each question on your own first. A grown-up can help.','Plan screen time and explain healthy choices.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "Screens just before sleep help me sleep well."',1],['Hira says: "I look far away to rest my eyes."',0],['Saad says: "Learning apps are screen time too."',0],['Zara says: "If I am bored, I must use a screen."',1]],YN),
   WP('B. Work it out.',['Omar has 45 minutes of screen time on Sunday. He uses 15 minutes in the morning. He has {{30}} minutes left.','Sana uses the tablet for 10 minutes a day for 7 days. That is {{70}} minutes.','Saad played outside for 40 minutes and on screens for 25 minutes. He played outside {{15}} minutes longer.']),
   WR('C. Your friend says, "I cannot stop playing my game." Give two kind ideas to help.',[L,L]),
   WR('D. Make a rule for screens at meal times. Say why.',[L])),
  pg('Topic Test: Screen Time (1)','A grown-up reads the instructions and marks the test out of 20.','Check healthy screen habits.',
   SC(20,10,16),
   CP('1. Healthy or not? Circle. (6 marks)',[['person-running','Playing in the park',0],['sleeping-face','A game in bed late at night',1],['books','Reading with Dada',0],['television','TV on all day',1],['hourglass-done','Using a timer for screen time',0],['eye','Resting my eyes',0]],HN),
   CH('2. Screen or no screen? Circle. (4 marks)',[['drawing with crayons',['screen','no screen'],1],['a game on a phone',['screen','no screen'],0],['a video lesson',['screen','no screen'],0],['skipping with a rope',['screen','no screen'],1]]),
   WR('What is your favourite thing to do without a screen? (no marks)',[L])),
  pg('Topic Test: Screen Time (2)','Add up your marks from both pages.','Check planning a balanced day.',
   BK(['balance','timer','break','bedtime']),
   F('3. Use the words in the box. (4 marks)',['A good day has a {{balance}} of things.','A {{timer}} tells me when screen time is over.','I take a {{break}} to stretch.','Screens go off before {{bedtime}}.'],1),
   CH('4. True or false? Circle. (4 marks)',[['Our bodies need play and sleep.',0],['Screen time is only for games.',1],['We agree on screen time with grown-ups.',0],['Meals are a good time for family talk.',0]],TF),
   WP('5. Work it out. (2 marks)',['Hira has 30 minutes of screen time. She used 10 minutes. {{20}} minutes are left.','Bilal read for 10 minutes a day for 5 days. That is {{50}} minutes.']),
   HOW),
  pg('Word Mat: Screen Time','Keep this mat on the table. Read the words together.','Know words about screen time.',
   CN(['mobile-phone','television','laptop'],'<b>screen</b>: phone, tablet, computer or TV · <b>screen time</b>: time we spend on screens · <b>balance</b>: a bit of everything','Screen words'),
   CN(['person-running','books','bed'],'<b>play</b> outside · <b>read</b> a book · <b>sleep</b> well · <b>family time</b> · <b>help</b> at home','A healthy day'),
   CN(['hourglass-done','eye','alarm-clock'],'Set a <b>timer</b> · take a <b>break</b> and stretch · rest your <b>eyes</b> by looking far away · screens off before <b>bedtime</b>','Healthy screen habits'),
   CY('A balanced day',[['school','school'],['fork-and-knife-with-plate','meals'],['soccer-ball','play'],['laptop','a little screen time'],['bed','sleep']]),
   BK(['screen','screen time','balance','timer','break','stretch','eyes','play','read','sleep','bedtime','family']))]);

 /* ---- Topic 10: Taking care of devices ---- */
 mo(28,'Device Care',
  CN(['mobile-phone','laptop','shield'],'Tablets, phones and laptops cost a lot and can break easily. We hold them with <b>two hands</b>, keep them in a <b>cover</b>, keep food and drinks <b>away</b>, and put them on a <b>flat table</b>, not near the edge.','Look after devices'),
  CP('B. Good care or bad care? Circle.',[['cup-with-straw','Drinking juice next to the laptop',1],['raised-hand','Holding the tablet with two hands',0],['shield','Keeping the tablet in a cover',0],['sun','Leaving the phone in hot sun',1],['pencil','Tapping the screen with a pencil',1]],GC));
 mo(29,'Battery Tips',
  CN(['battery','electric-plug','warning'],'A <b>battery</b> stores power. We charge it with the <b>right charger</b>, on a hard, flat place, away from water. If a device or charger gets very <b>hot</b> or smells strange, we <b>stop</b> and <b>tell a grown-up</b>.','Battery safety'),
  CH('B. Safe or not safe? Circle.',[['Charging the tablet on a table.',['safe','not safe'],0],['Pulling the plug out by its wire.',['safe','not safe'],1],['Touching a plug with wet hands.',['safe','not safe'],1],['Telling a grown-up the charger is hot.',['safe','not safe'],0]]),
  WP('C. Work it out.',['The battery showed 60. After a video it showed 40. It went down by {{20}}.']));
 mo(30,'Care Checklist',
  CN(['sponge','check-mark-button','laptop'],'To <b>clean</b> a screen, switch it <b>off</b> first. Then wipe it gently with a soft, <b>dry</b> cloth. Never pour or spray water on a device. Wash your hands before you use it.','Cleaning a screen'),
  F('B. Number the steps to clean a tablet screen: 1 to 4.',['Wipe gently from side to side. {{3}}','Get a soft, dry cloth. {{2}}','Switch the tablet off. {{1}}','Put it back in its cover. {{4}}']),
  CH('C. True or false? Circle.',[['We spray water on the keyboard.',1],['We wash our hands before using a device.',0],['Sticky fingers can make keys stop working.',0]],TF));
 addPages(S,'Taking care of devices',[
  pg('Device Care Warm-up ★','Start here if this topic is new. Look at a tablet or phone together.','Know simple ways to care for devices.',
   CN(['mobile-phone','raised-hand'],'We hold devices with <b>two hands</b> and keep them <b>dry</b> and <b>safe</b>.','Take care'),
   CP('A. Good care or bad care? Circle.',[['raised-hand','Two hands',0],['cup-with-straw','Juice near it',1],['shield','A cover',0],['droplet','Wet hands',1]],GC),
   BK(['hands','cover','dry']),
   F('B. Use the words in the box.',['I hold it with two {{hands}}.','I keep it in a {{cover}}.','I keep it {{dry}}.'],1),
   DR('C. Draw a tablet in a bright cover.',110)),
  pg('Device Care Challenge ★★★','Read each question on your own first. A grown-up can help.','Explain safe care and charging.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Omar says: "Any charger is fine for any tablet."',1],['Hira says: "A hot charger means stop and tell a grown-up."',0],['Bilal says: "I clean the screen with a wet tissue while it is on."',1],['Sana says: "A cover helps if the tablet falls."',0]],YN),
   WR('B. The laptop is on the edge of the bed next to a cup of tea. Write two things that could go wrong.',[L,L]),
   WR('C. Why should we charge a tablet on a table and not on a pillow?',[L]),
   WP('D. Work it out.',['A battery goes down by 10 every hour. It starts at 80. After 3 hours it is at {{50}}.','A family has 2 phones and 1 tablet. Each needs 1 charger. They need {{3}} chargers.'])),
  pg('Topic Test: Device Care (1)','A grown-up reads the instructions and marks the test out of 20.','Check how to care for devices.',
   SC(20,10,16),
   CP('1. Good care or bad care? Circle. (6 marks)',[['shield','Using a cover',0],['cup-with-straw','Drinks next to the keyboard',1],['raised-hand','Holding it with two hands',0],['sun','Leaving it in hot sun',1],['sponge','Wiping with a soft, dry cloth',0],['hammer','Banging the keys hard',1]],GC),
   CH('2. Safe or not safe? Circle. (4 marks)',[['Charging near the sink.',['safe','not safe'],1],['Using the right charger.',['safe','not safe'],0],['Charging on a hard table.',['safe','not safe'],0],['Touching a plug with wet hands.',['safe','not safe'],1]]),
   WR('How do you look after a device at home? (no marks)',[L])),
  pg('Topic Test: Device Care (2)','Add up your marks from both pages.','Check cleaning and battery safety.',
   BK(['battery','charger','off','dry']),
   F('3. Use the words in the box. (4 marks)',['A {{battery}} stores power.','We use the right {{charger}}.','We switch a device {{off}} before cleaning.','We clean it with a {{dry}} cloth.'],1),
   F('4. Number the steps to charge a tablet: 1 to 4. (4 marks)',['Plug the charger into the wall. {{2}}','Ask a grown-up. {{1}}','Unplug it when it is full. {{4}}','Connect the tablet to the charger. {{3}}']),
   WP('5. Work it out. (2 marks)',['The battery showed 90. Now it shows 70. It went down by {{20}}.','A tablet cover costs Rs 500 and a screen guard costs Rs 300. Together they cost Rs {{800}}.']),
   HOW),
  pg('Word Mat: Device Care','Keep this mat next to the computer. Read the words together.','Know words about caring for devices.',
   CN(['mobile-phone','laptop','desktop-computer'],'<b>device</b>: a tablet, phone, laptop or computer · <b>screen</b>: the glass part we look at · <b>cover</b>: a case that protects it','Device words'),
   CN(['battery','low-battery','electric-plug'],'<b>battery</b>: stores power · <b>charger</b>: fills the battery · <b>plug</b>: goes into the wall · <b>low battery</b>: time to charge','Power words'),
   CN(['warning','droplet','sun'],'Keep devices away from <b>water</b>, <b>food</b> and <b>hot sun</b>. If it gets very <b>hot</b>, stop and tell a grown-up.','Stay safe'),
   CY('Clean a screen',[['high-voltage','switch off'],['sponge','soft, dry cloth'],['left-arrow','wipe gently'],['shield','back in cover']]),
   BK(['device','screen','cover','battery','charger','plug','clean','dry','hot','careful','two hands','table']))]);

 /* ---- Topic 11: Typing practice ---- */
 mo(31,'The Home Row',
  F('A. Write the missing home row letters.',['A S {{D}} F','J K {{L}}','{{A}} S D F','J {{K}} L'],2),
  CH('B. Which hand types this key? Circle.',[['F',['left','right'],0],['J',['left','right'],1],['S',['left','right'],0],['L',['left','right'],1],['D',['left','right'],0],['K',['left','right'],1]]));
 mo(32,'Fingers and Keys',
  CN(['keyboard','raised-hand'],'We type with <b>all ten fingers</b>. Each finger has its own keys. The <b>pointing fingers</b> rest on F and J. The <b>thumbs</b> press the space bar.','Ten fingers'),
  CH('B. Which finger? Circle.',[['F',['left pointing finger','right pointing finger'],0],['J',['left pointing finger','right pointing finger'],1],['space bar',['thumb','little finger'],0],['A',['left little finger','right little finger'],0]]));
 mo(33,'Home Row Words',
  NO('Home row letters: <b>a s d f g h j k l</b>'),
  CH('B. Can you type this word with only home row letters? Circle yes or no.',[['sad',0],['dog',1],['glass',0],['cat',1],['flag',0],['hall',0]],YN),
  F('C. Unscramble the home row words.',['d a s → {{sad}}','k s a → {{ask}}','l l a f → {{fall}}','g a l f → {{flag}}'],2),
  WR('D. Write two more words that use only home row letters.',[L]));
 mo(34,'Which Row?',
  CN(['keyboard'],'A keyboard has three rows of letters. The <b>top row</b> starts Q W E R T Y. The <b>home row</b> starts A S D F. The <b>bottom row</b> starts Z X C V.','Three rows'),
  F('B. Finish each row.',['Q W E R T {{Y}}','A S D F {{G}}','Z X C V {{B}}'],1),
  CH('C. Which row is it on? Circle.',[['P',['top','bottom'],0],['M',['top','bottom'],1],['H',['home','top'],0],['N',['home','bottom'],1]]));
 mo(35,'Handy Keys',
  MA('B. Match the key to its job.',['Space bar','Shift','Enter','Backspace','Caps Lock'],['makes a gap between words','makes one capital letter','starts a new line','deletes the letter before','makes ALL capital letters']),
  WP('C. Work it out.',['Saad typed "catt". He presses Backspace {{1}} time to fix it.','Hira typed 5 words in a line. She pressed the space bar between each word. She pressed it {{4}} times.']));
 mo(36,'Fix the Typing',
  NO('Check every sentence: a <b>capital letter</b> at the start, capitals for <b>names</b>, and a <b>full stop</b> or <b>question mark</b> at the end.'),
  CH('C. Right or wrong? Circle.',[['my name is Sana.',['right','wrong'],1],['I live in Pakistan.',['right','wrong'],0],['Where is the cat.',['right','wrong'],1],['Omar has a red kite.',['right','wrong'],0]]));
 mo(37,'Typing Sums',
  WP('More sums.',['Zara types 8 words a minute. In 5 minutes she types {{40}} words.','A line has 10 letters. 3 lines have {{30}} letters.','Bilal typed 50 words on Monday and 35 on Tuesday. That is {{85}} words.','Sana made 12 mistakes on Monday and 7 on Friday. She made {{5}} fewer mistakes.']));
 mo(38,'Sit Well, Type Well',
  CN(['person','eye','hourglass-done'],'Sit with your <b>back straight</b> and your <b>feet flat</b>. Keep your fingers <b>curved</b> over the keys. Sit about an arm away from the screen. Take a short <b>break</b> to stretch.','Sitting well'),
  BK(['straight','flat','away','break']),
  F('B. Use the words in the box.',['Sit with your back {{straight}}.','Keep your feet {{flat}} on the floor.','Sit an arm {{away}} from the screen.','Take a {{break}} to stretch.'],1));
 mo(39,'My Practice Plan',
  CH('True or false? Circle.',[['A little practice every day helps.',0],['Speed matters more than getting it right.',1],['We look at the screen, not our hands.',0],['Typing games can help us practise.',0]],TF));
 mo(40,'Practice Sheet',
  F('Find the typing mistake. Write the word correctly.',['I lkie mangoes. → {{like}}','The dgo barks. → {{dog}}','We paly cricket. → {{play}}','My bag is rde. → {{red}}'],2),
  CH('Which key fixes it? Circle.',[['I typed one letter too many.',['Backspace','Shift'],0],['I forgot a capital at the start.',['Shift','Enter'],0],['I need a gap between two words.',['space bar','Backspace'],0],['I want to start a new line.',['Enter','Caps Lock'],0]]));
 addPages(S,'Typing practice',[
  pg('Typing Warm-up ★','Start here if this topic is new. Find the keys on a real keyboard together.','Find the home row and the space bar.',
   CN(['keyboard','raised-hand'],'Our fingers rest on the <b>home row</b>. Feel the <b>bumps</b> on F and J.','Home row'),
   F('A. Write the missing letters.',['A S D {{F}}','{{J}} K L'],2),
   BK(['space bar','Backspace','Shift']),
   F('B. Use the words in the box.',['I press the {{space bar}} to make a gap.','I press {{Backspace}} to rub out a letter.','I press {{Shift}} for a capital letter.'],1),
   CH('C. Which hand? Circle.',[['A',['left','right'],0],['L',['left','right'],1],['F',['left','right'],0]]),
   DR('D. Draw your two hands on the home row.',100)),
  pg('Typing Challenge ★★★','Read each question on your own first. A grown-up can help.','Use keys correctly and fix typing.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Bilal says: "The bumps are on F and J."',0],['Hira says: "I press Enter to make a capital letter."',1],['Saad says: "Thumbs press the space bar."',0],['Zara says: "Caps Lock makes just one capital."',1]],YN),
   F('B. Fix the typing. Write each sentence correctly.',['we went to karachi → {{We went to Karachi.}}','is it hot today → {{Is it hot today?}}'],1),
   WR('C. Write a sentence of 5 words using only these letters: a s d f g h j k l (and spaces).',[L]),
   WP('D. Work it out.',['Omar typed 6 words a minute last week. This week he types 9. He is {{3}} words faster.','A page has 4 lines of 7 words. That is {{28}} words.','Hira typed 40 words in 5 minutes. That is {{8}} words a minute.'])),
  pg('Topic Test: Typing (1)','A grown-up reads the instructions and marks the test out of 20.','Check keyboard rows and fingers.',
   SC(20,10,16),
   MA('1. Match the key to its job. (5 marks)',['Space bar','Shift','Enter','Backspace','Caps Lock'],['a gap','one capital','a new line','delete the letter before','all capitals']),
   CH('2. Which row is it on? Circle. (5 marks)',[['Q',['top','home'],0],['S',['home','bottom'],0],['Z',['top','bottom'],1],['J',['home','top'],0],['V',['home','bottom'],1]]),
   WR('Which key is your favourite? (no marks)',[L])),
  pg('Topic Test: Typing (2)','Add up your marks from both pages.','Check home row words, sitting well and fixing typing.',
   CH('3. Home row letters only? Circle yes or no. (4 marks)',[['dash',0],['lake',1],['salad',0],['milk',1]],YN),
   CH('4. Good or not good? Circle. (4 marks)',[['Back straight',['good','not good'],0],['Looking at my hands all the time',['good','not good'],1],['Feet flat on the floor',['good','not good'],0],['Typing with one finger',['good','not good'],1]]),
   WP('5. Work it out. (2 marks)',['Sana types 7 words a minute. In 2 minutes she types {{14}} words.','Saad typed 20 words. 3 had mistakes. {{17}} were right.']),
   HOW),
  pg('Word Mat: Typing','Keep this mat next to the computer. Read the words together.','Know typing words.',
   CN(['keyboard'],'<b>top row</b>: Q W E R T Y U I O P · <b>home row</b>: A S D F G H J K L · <b>bottom row</b>: Z X C V B N M','Keyboard rows'),
   CN(['raised-hand'],'Left fingers on <b>A S D F</b> · right fingers on <b>J K L</b> · <b>bumps</b> on F and J · <b>thumbs</b> on the space bar','Fingers'),
   CN(['input-latin-letters','left-arrow','right-arrow'],'<b>Space bar</b>: gap · <b>Shift</b>: one capital · <b>Caps Lock</b>: all capitals · <b>Enter</b>: new line · <b>Backspace</b>: delete','Handy keys'),
   CY('Get ready to type',[['person','sit up straight'],['raised-hand','fingers on home row'],['eye','eyes on screen'],['keyboard','type slowly'],['trophy','get faster']]),
   BK(['keyboard','key','row','home row','bumps','finger','thumb','space bar','Shift','Enter','Backspace','Caps Lock']))]);

 /* ---- Topic 12: Simple slides ---- */
 mo(41,'What Is a Slide?',
  BK(['words','picture','chart','title']),
  FP('B. What can go on a slide? Use the box.',[['input-latin-letters','{{words}}'],['framed-picture','a {{picture}}'],['bar-chart','a {{chart}}'],['memo','a {{title}}']],2),
  WR('C. Name one thing you could make slides about.',[L]));
 mo(42,'Parts of a Slide',
  CN(['memo','framed-picture','input-numbers'],'The <b>title</b> sits at the top. Words go in a <b>text box</b>. A <b>picture</b> shows the idea. The <b>slide number</b> is often in a corner.','Parts of a slide'),
  DR('B. Draw a slide. Label the title, a text box and a picture.',145),
  CH('C. Circle.',[['Where does the title go?',['at the top','at the bottom'],0],['What do we type words in?',['a text box','a picture'],0]]));
 mo(43,'Making a Slide',
  CH('B. True or false? Circle.',[['We should save our slides.',0],['A layout shows where the title and pictures go.',0],['We can only make one slide.',1]],TF),
  WP('C. Work it out.',['Omar adds 2 pictures to each of 4 slides. That is {{8}} pictures.']),
  WR('D. Write a title for a slide about your school.',[L]));
 mo(44,'Good Slide or Not?',
  CN(['eye','memo','artist-palette'],'A good slide is <b>easy to read</b>: big words, a short title, <b>one idea</b>, a clear picture, and dark words on a light background.','Good slides'),
  CH('B. Which is better? Circle.',[['',['Title: My Cat','Title: This is a very long title about my cat and all her kittens'],0],['',['dark blue words on white','light yellow words on white'],0],['',['one big picture','twelve tiny pictures'],0]]));
 mo(45,'Which Button?',
  MA('B. Match the button to its job.',['New slide','Slide show','Undo','Save','font size'],['adds a slide','shows slides on the full screen','takes back a mistake','keeps your work','makes words bigger or smaller']),
  WP('C. Work it out.',['Zara had 4 slides. She clicked New slide 3 times. Now she has {{7}} slides.','Saad made 9 slides. He deleted 2 he did not need. He has {{7}} slides.']));
 mo(46,'Slides in Order',
  CN(['film-projector','right-arrow'],'A slide show goes in <b>order</b>: a <b>title slide</b> first, then the main slides, then an <b>end slide</b> to say thank you.','Order matters'),
  F('B. Number the slides for "How to Make a Paper Boat": 1 to 4.',['Fold the paper in half. {{2}}','Title: How to Make a Paper Boat {{1}}','Thank you for watching! {{4}}','Open the boat and float it. {{3}}'],1),
  CH('C. Which slide comes first? Circle.',[['',['the title slide','the thank-you slide'],0],['',['Slide 1','the end slide'],0]]));
 mo(47,'Plan on Paper',
  BK(['Title','grow','taste','Thank']),
  F('B. A plan for a slide show about mangoes. Use the box.',['Slide 1: {{Title}}: Mangoes','Slide 2: How mangoes {{grow}}','Slide 3: How mangoes {{taste}}','Slide 4: {{Thank}} you!'],1),
  WR('C. Which slide will have a picture? What picture?',[L]));
 mo(48,'Slide Sums',
  WP('More sums.',['A slide show has 3 slides about cats and 4 about dogs. It has {{7}} slides.','Hira presents 5 slides for 3 minutes each. That is {{15}} minutes.','A class makes 24 slides. 4 children make the same number each. Each child makes {{6}} slides.','Sana had 10 slides. She deleted 4 that were not clear. {{6}} slides are left.']));
 mo(49,'Presenting Well',
  CN(['microphone','eye','busts-in-silhouette'],'When we present, we <b>stand tall</b>, <b>look at the audience</b>, speak <b>loudly and clearly</b> and <b>smile</b>. At the end we say <b>thank you</b> and ask: <b>Any questions?</b>','Presenting'),
  CP('B. Good presenting or not? Circle.',[['microphone','Speaking clearly',0],['eye','Looking at the audience',0],['sleeping-face','Mumbling quietly',1],['smiling-face','Smiling',0],['person-running','Rushing through the slides',1]],GN),
  WR('C. Write what you would say on your title slide.',[L]));
 mo(50,'My Slide Checklist',
  CH('True or false? Circle.',[['We check spelling before we present.',0],['Every slide needs ten pictures.',1],['We practise before we present.',0],['Our words should be big enough to read from the back.',0],['The end slide says thank you.',0]],TF));
 addPages(S,'Simple slides',[
  pg('Slides Warm-up ★','Start here if this topic is new. Look at a slide show together.','Know what a slide is and what goes on it.',
   CN(['film-projector','desktop-computer'],'A <b>slide</b> is one page of a slide show. It has a <b>title</b>, some <b>words</b> and a <b>picture</b>.','Slides'),
   MA('A. Match. Write the letter in the box.',['title','picture','Save'],['the heading at the top','shows the idea','keeps your work']),
   BK(['slide','title','picture']),
   F('B. Use the words in the box.',['One page of a slide show is a {{slide}}.','The heading is the {{title}}.','A {{picture}} helps people understand.'],1),
   DR('C. Draw a slide about your favourite fruit.',110)),
  pg('Slides Challenge ★★★','Read each question on your own first. A grown-up can help.','Plan, fix and present slides.',
   CH('A. Spot the mistake. Is the child right? Circle yes or no.',[['Saad says: "One idea on each slide is best."',0],['Hira says: "Tiny words fit more, so they are better."',1],['Omar says: "The title slide comes last."',1],['Sana says: "I practise before I present."',0]],YN),
   WR('B. This slide has the title "my holiday" and 80 tiny words. Write two ways to make it better.',[L,L]),
   WR('C. Plan 3 slides about the seasons. Write a title for each.',['Slide 1: ______________________','Slide 2: ______________________','Slide 3: ______________________']),
   WP('D. Work it out.',['Bilal has 9 slides. He deletes 2 and adds 4. Now he has {{11}} slides.','A class of 30 children works in groups of 5. Each group makes 1 slide show. There are {{6}} slide shows.'])),
  pg('Topic Test: Slides (1)','A grown-up reads the instructions and marks the test out of 20.','Check slide words and buttons.',
   SC(20,10,16),
   MA('1. Match the word to its meaning. (5 marks)',['slide','presentation','title','text box','slide show'],['one page','a group of slides','the heading','where we type words','showing slides on the full screen']),
   CH('2. Which button? Circle. (5 marks)',[['Add another slide',['New slide','Delete'],0],['Keep your work',['Save','Close'],0],['Take back a mistake',['Undo','Print'],0],['Make words bigger',['font size','slide number'],0],['Show on the full screen',['Slide show','Save'],0]]),
   WR('What would you make a slide show about? (no marks)',[L])),
  pg('Topic Test: Slides (2)','Add up your marks from both pages.','Check good slides and presenting.',
   CH('3. Good or not good? Circle. (4 marks)',[['Big, clear words',['good','not good'],0],['Yellow words on white',['good','not good'],1],['One clear picture',['good','not good'],0],['Lots of tiny words',['good','not good'],1]]),
   CH('4. True or false? Circle. (4 marks)',[['We look at the audience when we present.',0],['We read every word with our back to the class.',1],['The title slide comes first.',0],['We speak loudly and clearly.',0]],TF),
   WP('5. Work it out. (2 marks)',['Zara has 6 slides with 2 pictures each. That is {{12}} pictures.','A show has 8 slides. Omar has shown 5. {{3}} are left.']),
   HOW),
  pg('Word Mat: Slides','Keep this mat next to the computer. Read the words together.','Know slide words.',
   CN(['film-projector','desktop-computer'],'<b>slide</b>: one page · <b>presentation</b> or <b>slide show</b>: a group of slides · <b>layout</b>: where things go on a slide','Slide words'),
   CN(['memo','framed-picture','input-numbers'],'<b>title</b>: the heading · <b>text box</b>: where we type · <b>picture</b> · <b>slide number</b>','Parts of a slide'),
   CN(['microphone','eye','smiling-face'],'Stand tall · look at the audience · speak clearly · smile · say thank you','Presenting well'),
   CY('Make a slide show',[['memo','plan on paper'],['desktop-computer','new slide'],['keyboard','title and words'],['framed-picture','picture'],['check-mark-button','save']]),
   BK(['slide','presentation','title','text box','picture','layout','font size','New slide','Save','Undo','slide show','audience']))]);
});

/* D116: Grade 2 ICT topics 13 to 15 (Block coding: sequences; Passwords and privacy; Using a tablet camera safely).
   Old pages p51 to p80 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S="g2-computer";
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn("depth: page mismatch",S,n,title)};
 const HOW=WR("How did I do? Write one thing you can do now.",["I can ______________________________."]);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L="______________________________________________";
 const SN=["safe","not safe"],GN=["good","not good"],GC=["good care","bad care"],PF=["private","fine to share"],SW=["strong","weak"],TO=["trick","OK"];
 const DIR=["up","down","left","right"];

 /* ---- Topic 13: Block coding: sequences ---- */
 mo(51,"What Is a Sequence?",
  CN(["robot","footprints"],"A computer cannot guess what we mean. It does <b>exactly</b> what the code says, in the <b>order</b> it says. If two steps are swapped, the computer still follows them, and the result can go wrong.","Order matters"),
  CH("B. Is each sequence in a sensible order? Circle yes or no.",[["wake up, brush teeth, eat breakfast",0],["put on shoes, then put on socks",1],["wash hands, then eat lunch",0],["get into bed, then put on pyjamas",1]],YN));
 mo(52,"Everyday Sequences",
  BK(["soil","seed","water","grow"]),
  CY("C. Planting a seed. Use the box.",[["potted-plant","add {{soil}}"],["seedling","plant a {{seed}}"],["droplet","{{water}} it"],["sunflower","it will {{grow}}"]]),
  F("D. Write 1 to 3 to make a sandwich.",["Eat the sandwich. {{3}}","Take two slices of bread. {{1}}","Spread butter and put them together. {{2}}"],1));
 mo(53,"Coding Blocks",
  CN(["puzzle-piece","robot"],"Coding blocks come in kinds. A <b>start</b> block begins the code. <b>Move</b> blocks make the sprite go or turn. <b>Talk</b> blocks show a speech bubble. A <b>stop</b> block ends the code.","Kinds of blocks"),
  CH("B. What kind of block is it? Circle.",[["move 10 steps",["start","move","talk"],1],["when green flag clicked",["start","move","talk"],0],["say Hello",["start","move","talk"],2],["turn right",["start","move","talk"],1],["say Goodbye",["start","move","talk"],2]]),
  F("C. Fill in.",["The first block in a code is a {{start}} block.","To make the cat go forward, use a {{move}} block."],1));
 mo(55,"Which Way?",
  {t:"map",rows:["robot:Start|cat:Cat|house:House","bus:Bus|star:Star|dog:Dog","books:Books|red-apple:Apple|trophy:Trophy"]},
  F("B. Follow the arrows from Start. Where does the robot end?",["right, right: the {{House}}","down: the {{Bus}}","right, down: the {{Star}}","down, down, right, right: the {{Trophy}}"],1));
 mo(56,"Find the Bug",
  CN(["lady-beetle","magnifying-glass-tilted-left"],"To debug, we <b>run</b> the code, <b>look</b> for the step that goes wrong, <b>fix</b> it, then run it again to <b>check</b>.","Debugging"),
  CH("B. More bugs. Circle the step that is wrong.",[["Wash hands: 1 wet hands, 2 dry hands, 3 add soap, 4 rub",["dry hands","rub"],0],["Go to school: 1 put on uniform, 2 pack bag, 3 go to sleep, 4 get in the van",["pack bag","go to sleep"],1],["Robot to the star: the star is 2 squares right. Code: right, left",["right","left"],1]]),
  WR("C. Fix this code. Write the steps in the right order: eat, wash the plate, put food on the plate.",[L]));
 mo(57,"Steps for a Sprite",
  CN(["cat","desktop-computer"],"A <b>sprite</b> is a character on the screen that we code, like a cat, a robot or a ball. The <b>stage</b> is the background where the sprite moves.","Sprites"),
  CH("B. True or false? Circle.",[["A sprite is a character we can code.",0],["The stage is where the sprite moves.",0],["This cat moves before the green flag is clicked.",1]],TF),
  F("C. Fill in.",["The cat walks because of the {{move}} block.","Hi! comes from the {{say}} block."],1));
 mo(58,"Repeat Blocks",
  CN(["repeat-button","robot"],"A <b>repeat</b> block is also called a <b>loop</b>. It runs the blocks inside it again and again, as many times as the number says. Loops make code <b>shorter</b> and easier to read.","Loops"),
  F("B. Write the repeat code.",["clap, clap, clap, clap = repeat {{4}} clap","turn, turn = repeat {{2}} turn","repeat 3 (jump) makes {{3}} jumps","repeat 5 (move 2 squares) moves {{10}} squares"],1),
  CH("C. True or false? Circle.",[["A loop repeats steps.",0],["repeat 3 (clap) makes 6 claps.",1],["Loops make code shorter.",0]],TF));
 mo(59,"Code Sums",
  WP("More sums.",["A robot moves 5 squares right, then 3 squares back. It is {{2}} squares from the start.","repeat 3 (move 10 steps) moves the sprite {{30}} steps.","Ali wrote 12 blocks. 4 were bugs, so he deleted them. {{8}} blocks are left.","A sprite jumps 2 times in each loop. The loop repeats 5 times. That is {{10}} jumps."]),
  CH("B. True or false? Circle.",[["repeat 4 (move 5 steps) moves 20 steps.",0],["3 move blocks of 10 steps go 13 steps.",1],["repeat 2 (jump 3 times) makes 6 jumps.",0]],TF));
 mo(60,"Code a Path",
  {t:"map",rows:["robot:Start|deciduous-tree:Tree|cat:Cat","house:House|soccer-ball:Ball|key:Key","dog:Dog|bus:Bus|star:Star"]},
  F("B. Finish the arrow code from Start to the Star.",["right, right, down, {{down}}"],1));
 addPages(S,"Block coding: sequences",[
  pg("Coding Warm-up ★","Start here if this topic is new. Act out the steps together.","Know that a code is steps in order.",
   CN(["robot","footprints"],"A <b>code</b> is a list of steps. A robot follows the steps <b>in order</b>, one by one.","Steps in order"),
   CP("A. Which way does the arrow point? Circle.",[["up-arrow","Arrow",0],["right-arrow","Arrow",3],["down-arrow","Arrow",1],["left-arrow","Arrow",2]],DIR),
   BK(["First","Next","Last"]),
   F("B. Getting dressed. Use the words in the box.",["{{First}} put on your socks.","{{Next}} put on your shoes.","{{Last}} close the straps."],1),
   F("C. Write 1, 2, 3.",["Drink the water. {{3}}","Take a glass. {{1}}","Fill it with water. {{2}}"],1),
   DR("D. Draw a robot and an arrow for it to follow.",60)),
  pg("Coding Challenge ★★★","Read each question on your own first. A grown-up can help.","Plan, check and shorten codes.",
   CH("A. Spot the mistake. Is the child right? Circle yes or no.",[["Ali says: \"The order of blocks does not matter.\"",1],["Sana says: \"A bug is a mistake in code.\"",0],["Omar says: \"repeat 3 (move) is the same as move, move, move.\"",0],["Hira says: \"A turn block moves the robot one square.\"",1]],YN),
   F("B. Make each code shorter with a loop.",["up, up, up, up = repeat {{4}} (up)","right, right, right, down = repeat {{3}} (right), then down","jump, clap, jump, clap = repeat {{2}} (jump, clap)"],1),
   WR("C. A robot must go 2 squares right, then 2 squares down. Write its code with two loops.",[L]),
   WP("D. Work it out.",["A loop repeats 4 times. Each time the cat moves 5 steps. It moves {{20}} steps.","A code has 10 blocks. A loop can replace 6 of them with 2 blocks. The new code has {{6}} blocks."])),
  pg("Topic Test: Coding (1)","A grown-up reads the instructions and marks the test out of 20.","Check arrows, blocks and bugs.",
   SC(20,10,16),
   CP("1. Which way? Circle. (4 marks)",[["up-arrow","Arrow",0],["left-arrow","Arrow",2],["right-arrow","Arrow",3],["down-arrow","Arrow",1]],DIR),
   MA("2. Match the block to what it does. (4 marks)",["when green flag clicked","move 10 steps","say Hello","repeat 3"],["starts the code","goes forward","shows a speech bubble","does the steps inside 3 times"]),
   CH("3. Circle the bug. (2 marks)",[["Feed the fish: 1 open the food, 2 close the lid, 3 sprinkle the food",["close the lid","open the food"],0],["Call Nani: 1 dial the number, 2 say goodbye, 3 say hello",["say goodbye","dial the number"],0]]),
   WR("What would you like to code a robot to do? (no marks)",[L])),
  pg("Topic Test: Coding (2)","Add up your marks from both pages.","Check sequences, loops and coding words.",
   F("4. Write 1 to 4 to put the steps in order. (4 marks)",["Eat the toast. {{4}}","Put bread in the toaster. {{1}}","Take the toast out. {{3}}","Wait for it to pop up. {{2}}"],1),
   BK(["sequence","bug","loop","sprite"]),
   F("5. Use the words in the box. (4 marks)",["Steps in order make a {{sequence}}.","A mistake in code is a {{bug}}.","A {{loop}} repeats steps.","A character we code is a {{sprite}}."],1),
   WP("6. Work it out. (2 marks)",["repeat 5 (move 10 steps) moves {{50}} steps.","A code has 8 blocks. 2 are bugs. {{6}} blocks are fine."]),
   HOW),
  pg("Word Mat: Coding","Keep this mat next to the computer. Read the words together.","Know coding words.",
   CN(["robot","puzzle-piece"],"<b>code</b>: steps for a computer · <b>sequence</b>: steps in order · <b>block</b>: one step we snap in · <b>sprite</b>: a character we code · <b>stage</b>: where it moves","Coding words"),
   CN(["lady-beetle","magnifying-glass-tilted-left"],"<b>bug</b>: a mistake in code · <b>debug</b>: find and fix the bug · <b>run</b>: start the code · <b>loop</b> or <b>repeat</b>: do the steps again","Fixing and repeating"),
   CN(["up-arrow","right-arrow","down-arrow","left-arrow"],"<b>up</b> · <b>down</b> · <b>left</b> · <b>right</b> · one arrow = one square · <b>turn</b> left or right to face a new way","Arrows"),
   CY("Write a code",[["thinking-face","plan"],["puzzle-piece","snap blocks"],["triangular-flag","run"],["lady-beetle","find bugs"],["check-mark-button","fix and check"]]),
   BK(["code","sequence","block","sprite","stage","bug","debug","run","loop","repeat","arrow","turn"]))]);

 /* ---- Topic 14: Passwords and privacy ---- */
 mo(61,"What Is a Password?",
  CP("B. Does it need a password? Circle.",[["mobile-phone","Ammi's phone",0],["video-game","a game account",0],["envelope","an email account",0],["books","a library book",1],["laptop","a school computer",0]],["needs a password","no password"]),
  WR("C. Why should a password be a secret? Write one reason.",[L]));
 mo(62,"Strong or Weak?",
  CH("B. More passwords. Circle strong or weak.",[["ali2017",1],["Rain!Mango8Kite",0],["qwerty",1],["Tea4Tiger?Moon",0]],SW),
  WR("C. Make this weak password stronger: cat. Write a new idea. (Do not use it as your real password.)",[L]));
 mo(63,"What Is Private?",
  CP("B. Private or fine to share? Circle.",[["house","your home address",0],["soccer-ball","your favourite sport",1],["school","the name of your school",0],["mobile-phone","Abbu's phone number",0],["cat","your pet's favourite toy",1]],PF),
  CH("C. True or false? Circle.",[["Your full name and school together are private.",0],["Your favourite colour is private.",1],["We ask a parent before sharing anything about us online.",0]],TF));
 mo(64,"Keep It Locked",
  CH("B. True or false? Circle.",[["We lock a tablet when we walk away.",0],["Logging out is only for grown-ups.",1],["A shared computer can remember your password.",0],["Updates help keep devices safe.",0]],TF));
 mo(65,"Safe or Not Safe?",
  CN(["shield","raised-hand"],"If a game, app or message asks for <b>private information</b>, we <b>stop</b>, do not type anything, and <b>tell a grown-up</b>. A trusted grown-up helps us decide what is safe.","Stop and tell"),
  CH("B. Safe or not safe? Circle.",[["Choosing a cartoon picture instead of your photo for a game",0],["Typing your full name and school in a chat",1],["Logging out of a shared computer",0],["Clicking a link from someone you do not know",1]],SN),
  WR("C. A game asks, \"How old are you and where do you live?\" What do you do?",[L]));
 mo(66,"Make a Strong Password",
  CH("B. Does it follow the recipe? Circle yes or no.",[["Kite7Rain!Moon",0],["sana",1],["Lemon!Train3Cloud",0],["12345678",1]],YN),
  F("C. Fill in.",["A strong password is {{long}}.","It mixes letters, numbers and {{symbols}}.","We never use our name or {{birthday}}."],1));
 mo(67,"Spot the Trick",
  CN(["detective","warning"],"Trick messages often <b>rush</b> you (Quick! Today only!), offer a <b>prize</b>, or ask for a <b>password</b> or <b>private information</b>. When you see one, do not click. Show a grown-up.","Spotting tricks"),
  CH("B. Trick or OK? Circle.",[["Hurry! Click here in 1 minute to win a free tablet!",TO,0],["Abbu: I will pick you up at 2 o'clock.",TO,1],["I am from the game. Tell me your password and I will give you gems.",TO,0]]),
  WR("C. Write one clue that shows a message is a trick.",[L]));
 mo(68,"Who Can Know?",
  CN(["locked-with-key","busts-in-silhouette"],"Your password is for <b>you</b> and your <b>parents</b> only. Even a best friend should not know it. Real games and schools <b>never</b> ask for it in a message.","Password keepers"),
  CP("B. If you forget your password, who can help? Circle yes or no.",[["woman","Ammi",0],["man","Abbu",0],["bust-in-silhouette","a stranger in a chat",1],["woman-teacher","your teacher, for a school computer",0],["video-game","a player in your game",1]],YN));
 mo(69,"Password Sums",
  WP("More sums.",["The words Sun, Kite and Mango have {{12}} letters.","A strong password needs 12 characters. Bilal has 7. He needs {{5}} more.","A family has 4 devices with 1 password each. That is {{4}} passwords.","A tablet locks for 5 minutes after wrong tries. It locked 3 times. That is {{15}} minutes."]),
  CH("B. True or false? Circle.",[["Kite7! has 6 characters.",0],["A 4-letter password is strong.",1]],TF));
 mo(70,"My Safety Rules",
  CN(["shield","check-mark-button"],"Good rules: keep passwords <b>secret</b>, keep private information <b>private</b>, <b>log out</b> when you finish, and <b>tell</b> a grown-up if something feels wrong.","Safety rules"),
  CH("B. Good rule or not? Circle.",[["Use the same easy password for everything.",1],["Lock the tablet when I leave it.",0],["Tell Ammi about strange messages.",0]],GN));
 addPages(S,"Passwords and privacy",[
  pg("Passwords Warm-up ★","Start here if this topic is new. Talk about secrets that keep us safe.","Know that a password is a secret that keeps things safe.",
   CN(["locked-with-key","key"],"A <b>password</b> is a secret word that keeps your things safe, like a key for a lock.","Passwords"),
   CP("A. Keep it secret or fine to share? Circle.",[["key","my password",0],["soccer-ball","my favourite game",1],["house","my home address",0],["red-apple","my favourite fruit",1]],["keep secret","fine to share"]),
   BK(["secret","parents","lock"]),
   F("B. Use the words in the box.",["My password is a {{secret}}.","Only my {{parents}} may know it.","I {{lock}} my tablet when I leave it."],1),
   CH("C. Safe or not safe? Circle.",[["Telling Ammi about a strange message.",0],["Telling a friend my password.",1]],SN),
   DR("D. Draw a lock and a key.",70)),
  pg("Passwords Challenge ★★★","Read each question on your own first. A grown-up can help.","Explain strong passwords and spot tricks.",
   CH("A. Spot the mistake. Is the child right? Circle yes or no.",[["Bilal says: \"My birthday is a strong password.\"",1],["Zara says: \"Long passwords with symbols are stronger.\"",0],["Saad says: \"A message that says Quick! can be a trick.\"",0],["Hira says: \"I should use the same password for everything.\"",1]],YN),
   WR("B. Why is Sun!Kite7Rain stronger than sun? Give two reasons.",[L,L]),
   WP("C. Work it out.",["A password needs 12 characters. Saad has 5 letters and 3 numbers. He needs {{4}} more.","A tablet gives 5 tries. Hina used 3 wrong tries. She has {{2}} tries left."]),
   WR("D. A message says: \"You won a phone! Send your address.\" Write what you do and why.",[L,L])),
  pg("Topic Test: Passwords (1)","A grown-up reads the instructions and marks the test out of 20.","Check strong passwords and private information.",
   SC(20,10,16),
   CH("1. Strong or weak? Circle. (4 marks)",[["1111",1],["Moon5!Tiger8Rain",0],["hina",1],["Kite?Lemon4Sun",0]],SW),
   CP("2. Private or fine to share? Circle. (6 marks)",[["house","home address",0],["artist-palette","favourite colour",1],["mobile-phone","phone number",0],["key","password",0],["dog","favourite animal",1],["school","school name",0]],PF),
   WR("What is one way you keep your tablet safe? (no marks)",[L])),
  pg("Topic Test: Passwords (2)","Add up your marks from both pages.","Check tricks and safe habits.",
   CH("3. Trick or OK? Circle. (4 marks)",[["Type your password to win coins!",TO,0],["Ammi: Please come down for lunch.",TO,1],["Quick! Click now for a free game!",TO,0],["Teacher: Bring your art book tomorrow.",TO,1]]),
   BK(["long","lock","log out","tell"]),
   F("4. Use the words in the box. (4 marks)",["A strong password is {{long}}.","I {{lock}} my tablet when I walk away.","I {{log out}} of a shared computer.","I {{tell}} a grown-up about strange messages."],1),
   WP("5. Work it out. (2 marks)",["The words Sun, Kite and Rain have {{11}} letters.","A family has 3 tablets with 1 password each. That is {{3}} passwords."]),
   HOW),
  pg("Word Mat: Passwords","Keep this mat next to the computer. Read the words together.","Know words about passwords and privacy.",
   CN(["locked-with-key","key"],"<b>password</b>: a secret word or code · <b>strong</b>: long, with letters, numbers and symbols · <b>weak</b>: short or easy to guess","Password words"),
   CN(["house","mobile-phone","school"],"<b>private information</b>: home address · phone number · password · full name with school · birthday","Keep it private"),
   CN(["laptop","shield","warning"],"<b>lock</b> the screen · <b>log out</b> when you finish · <b>update</b> with a grown-up · a <b>trick</b> message rushes you or offers a prize","Safe habits"),
   CY("Make a strong password",[["thinking-face","three random words"],["input-numbers","add a number"],["red-exclamation-mark","add a symbol"],["check-mark-button","check it is long"]]),
   BK(["password","secret","strong","weak","symbol","private","lock","log out","update","trick","stranger","tell"]))]);

 /* ---- Topic 15: Using a tablet camera safely ---- */
 mo(71,"The Tablet Camera",
  CP("B. Photo or video? Circle.",[["framed-picture","a still picture of a flower",0],["video-camera","a clip of a cat playing",1],["birthday-cake","a picture of a cake",0],["soccer-ball","a moving clip of a football match",1]],["photo","video"]),
  F("C. Fill in.",["A still picture is a {{photo}}.","A moving picture is a {{video}}.","Photos are saved in the {{gallery}}."],1));
 mo(72,"Camera Words",
  CN(["camera","framed-picture"],"<b>lens</b>: the small glass eye · <b>flash</b>: a bright light · <b>zoom</b>: makes things look closer · <b>gallery</b>: where photos are kept · <b>delete</b>: removes a photo","Camera words"),
  CH("B. Which camera word? Circle.",[["It is dark. I need the",["flash","gallery"],0],["The bird is far away. I",["zoom in","delete"],0],["I want to see my old photos in the",["gallery","lens"],0],["This photo is blurry. I can",["delete it","flash it"],0]]));
 mo(73,"Ask First",
  WR("B. Write how you would ask your friend before taking a photo.",["\"May I ______________________________?\""]),
  CH("C. Your friend says no. Is it right or wrong? Circle.",[["I take the photo anyway.",["right","wrong"],1],["I say OK and put the camera down.",["right","wrong"],0],["I take a photo of a tree instead.",["right","wrong"],0]]));
 mo(74,"Safe or Not Safe?",
  CN(["camera","shield"],"Before taking or sending a photo, ask: Does it show <b>where I live</b> or <b>go to school</b>? Is the person <b>happy</b> for me to take it? Has a <b>grown-up</b> said yes?","Three questions"),
  CH("B. More choices. Circle.",[["Photographing your own block tower",0],["Sending a photo of yourself in uniform to a game friend",1],["Taking a photo of the moon with Abbu",0],["Filming a friend who is crying",1]],SN));
 mo(75,"Take a Good Photo",
  CH("B. True or false? Circle.",[["A dirty lens makes photos blurry.",0],["Shaky hands make clear photos.",1],["Good light helps a photo.",0],["We tap the screen to focus.",0]],TF));
 mo(76,"Private Details",
  CN(["magnifying-glass-tilted-left","framed-picture"],"Before sharing a photo, <b>zoom in</b> and look at the background. Check for names, numbers, school logos, street signs or a house number. If you see one, do not share it.","Check the background"),
  CH("B. Is it fine to share with family? Circle yes or no.",[["a photo of your sandcastle at the beach",0],["a photo showing your house number",1],["a photo of a rainbow",0],["a photo of your report card with your name",1]],YN));
 mo(77,"Who Can See It?",
  CN(["globe-with-meridians","mobile-phone"],"When a photo is shared online, <b>other people</b> can save it, copy it or send it on. We cannot always get it back. So we think <b>before</b> we share, and ask a grown-up.","Think before you share"),
  CP("B. Who can see our photos? Circle.",[["old-woman","Nani, with Ammi's help",0],["man","Abbu",0],["bust-in-silhouette","a stranger in a game",1],["girl","a cousin, with Ammi's help",0],["busts-in-silhouette","everyone online",1]],["OK with a grown-up","not OK"]));
 mo(78,"Camera Care",
  CN(["sponge","mobile-phone"],"Keep the tablet away from <b>water</b>, <b>sand</b> and <b>hot sun</b>. Wipe the lens with a <b>soft cloth</b>, not your fingers. Hold it with <b>two hands</b> and use a cover.","Camera care"),
  CP("B. Good care or bad care? Circle.",[["sponge","Wiping the lens with a soft cloth",0],["beach-with-umbrella","Leaving the tablet in the sand",1],["droplet","Taking photos in the rain with no cover",1],["raised-hand","Holding it with two hands",0],["sun","Leaving it in a hot car",1]],GC));
 mo(79,"Camera Sums",
  WP("More sums.",["Sana took 7 photos on Monday and 9 on Tuesday. That is {{16}} photos.","A video is 10 seconds long. Omar made 5 videos. That is {{50}} seconds.","There are 18 photos. Hira deletes 6 blurry ones. {{12}} are left.","24 children take 2 photos each. That is {{48}} photos."]),
  CH("B. True or false? Circle.",[["3 photos and 4 photos make 7 photos.",0],["20 photos take away 5 leaves 14.",1]],TF));
 mo(80,"My Photo Rules",
  CN(["camera","check-mark-button"],"My camera rules: <b>ask</b> before a photo of a person, <b>check</b> the background, ask a grown-up <b>before sharing</b>, and <b>look after</b> the tablet.","Photo rules"),
  CH("B. Good rule or not? Circle.",[["Ask before filming a friend.",0],["Share photos with anyone who asks.",1],["Check photos for private details.",0]],GN));
 addPages(S,"Using a tablet camera safely",[
  pg("Camera Warm-up ★","Start here if this topic is new. Look at the tablet camera together.","Know what a tablet camera does and to ask first.",
   CN(["camera","mobile-phone"],"A tablet <b>camera</b> takes <b>photos</b> and <b>videos</b>. We always <b>ask first</b>.","Cameras"),
   BK(["photo","video","lens","flash"]),
   FP("A. Name it. Use the box.",[["framed-picture","a {{photo}}"],["video-camera","a {{video}}"],["camera","the {{lens}}"],["camera-with-flash","the {{flash}}"]],2),
   CH("B. Do I need to ask first? Circle yes or no.",[["Taking a photo of my friend",0],["Taking a photo of my own toy",1]],YN),
   CH("C. Safe or not safe? Circle.",[["Taking a photo of a flower with Ammi.",0],["Sending my photo to a stranger.",1]],SN),
   DR("D. Draw something you would like to photograph.",75)),
  pg("Camera Challenge ★★★","Read each question on your own first. A grown-up can help.","Make safe choices with photos and explain them.",
   CH("A. Spot the mistake. Is the child right? Circle yes or no.",[["Omar says: \"If my friend says no, I can still take the photo.\"",1],["Sana says: \"I check the background before I share.\"",0],["Bilal says: \"A deleted photo is gone from everyone's phones.\"",1],["Zara says: \"A shared photo can be copied.\"",0]],YN),
   WR("B. A photo shows you in front of your house, and the house number is clear. Write two ways to make it safe.",[L,L]),
   WP("C. Work it out.",["The gallery holds 50 photos. Hira has 42. She can take {{8}} more.","Saad takes 4 photos at each of 6 places on a trip. That is {{24}} photos.","A video lasts 30 seconds. Omar cuts 12 seconds. It now lasts {{18}} seconds."]),
   WR("D. Why should we ask a grown-up before sharing a photo?",[L])),
  pg("Topic Test: Camera (1)","A grown-up reads the instructions and marks the test out of 20.","Check camera words and safe photos.",
   SC(20,10,16),
   BK(["lens","flash","zoom","gallery","delete"]),
   FP("1. Name it. Use the box. (5 marks)",[["camera","the {{lens}}"],["camera-with-flash","the {{flash}}"],["magnifying-glass-tilted-left","{{zoom}} in"],["framed-picture","the {{gallery}}"],["wastebasket","{{delete}} a photo"]],2),
   CP("2. Safe or not safe? Circle. (5 marks)",[["sunflower","A photo of a flower",0],["house","My house number, shared online",1],["cat","A video of my cat with Abbu",0],["school","My school badge in a shared photo",1],["bust-in-silhouette","Sending a photo to a stranger",1]],SN),
   NO("Well done! Turn over for page 2.")),
  pg("Topic Test: Camera (2)","Add up your marks from both pages.","Check camera rules and care.",
   CH("3. True or false? Circle. (4 marks)",[["We ask before taking a photo of a person.",0],["A dirty lens gives clear photos.",1],["Shared photos can be copied.",0],["We hold the tablet with one finger.",1]],TF),
   F("4. Write 1 to 4 for a clear photo. (4 marks)",["Press the button. {{4}}","Clean the lens. {{1}}","Tap the screen to focus. {{3}}","Hold the tablet still. {{2}}"],1),
   WP("5. Work it out. (2 marks)",["Ali took 9 photos and deleted 3. {{6}} are left.","4 children take 5 photos each. That is {{20}} photos."]),
   HOW),
  pg("Word Mat: Camera","Keep this mat next to the tablet. Read the words together.","Know camera words and rules.",
   CN(["camera","camera-with-flash","framed-picture"],"<b>photo</b>: a still picture · <b>video</b>: a moving picture · <b>lens</b> · <b>flash</b> · <b>zoom</b> · <b>gallery</b> · <b>delete</b>","Camera words"),
   CN(["raised-hand","magnifying-glass-tilted-left","shield"],"<b>Ask first</b> before a photo of a person · <b>check</b> the background for private details · ask a grown-up <b>before sharing</b>","Photo rules"),
   CN(["sponge","droplet","sun"],"Wipe the lens with a <b>soft cloth</b> · keep away from <b>water</b>, <b>sand</b> and <b>hot sun</b> · hold with <b>two hands</b>","Camera care"),
   CY("A clear photo",[["sponge","clean the lens"],["raised-hand","hold still"],["light-bulb","good light"],["magnifying-glass-tilted-left","tap to focus"],["camera","press"]]),
   BK(["photo","video","lens","flash","zoom","gallery","delete","focus","ask first","private","share","background"]))]);
});

/* D125: Grade 2 AI topics 1 to 4 (Data all around us; How AI learns from examples; Using AI to learn; Sorting and labelling).
   Old pages p1 to p40 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const T5='<s>||||</s>';
 const CAM=['count','ask','measure'],NWP=['numbers','words','pictures'],CW=['correct','wrong'],TT=['training','testing'];

 /* ---- Topic 1: Data all around us ---- */
 mo(1,'What Is Data?',
  CP('B. How do we collect this data? Circle.',[['automobile','cars passing the school',0],['speech-balloon','favourite colours of friends',1],['thermometer','how hot it is today',2],['straight-ruler','how tall a plant is',2],['bird','birds on a wall',0],['ear','favourite songs of the family',1]],CAM),
  WR('C. Write one kind of data you could collect at school.',[L]));
 mo(2,'Tally It',
  CN(['writing-hand','clipboard'],`A <b>tally</b> is a quick way to count. Draw one line for each thing. The fifth line goes <b>across</b> the other four: ${T5} means 5. Count in fives, then add the rest.`,'Tally marks'),
  NO(`Colours of cars at the school gate: white ${T5} ${T5}, red |||, black ${T5} ||, blue |.`),
  F('B. Count the tallies.',['white: {{10}}','red: {{3}}','black: {{7}}','blue: {{1}}','Most cars were {{white}}.','{{21}} cars came in all.'],2),
  WR('C. Draw tally marks for 4, 8 and 12.',[L]),
  DR('D. Make a tally of the shoes by your door.',70));
 mo(3,'Read the Chart',
  CN(['bar-chart','yellow-square'],'A <b>pictogram</b> uses pictures to show data. The <b>key</b> tells us what one picture stands for. If one ★ stands for 2 children, then ★★★ stands for 6 children.','Pictograms and keys'),
  NO('Favourite sport in Class 2 (key: ★ = 2 children): cricket ★★★★★, football ★★★, hockey ★, badminton ★★.'),
  F('B. Use the pictogram.',['cricket: {{10}} children','football: {{6}} children','hockey: {{2}} children','badminton: {{4}} children','{{4}} more like cricket than football.','{{22}} children voted.'],2),
  WR('C. Write one question you could ask about this pictogram.',[L]));
 mo(4,'Labels Help Sort',
  CP('B. Circle the best label for each group.',[['carrot','carrot, potato, onion',0],['bus','bus, train, ship',1],['cloud-with-rain','rain, snow, wind',2],['horse','horse, cow, goat',3]],['vegetables','transport','weather','animals']),
  F('C. Write the odd one out.',['red, blue, mango, green: {{mango}}','cat, bus, dog, goat: {{bus}}','circle, square, apple, triangle: {{apple}}'],1));
 mo(5,'My Data Survey',
  CN(['clipboard','speech-balloon'],'A <b>survey</b> collects data by asking people the same question. Give everyone the same <b>choices</b>, record each answer with a tally, then <b>count</b> and look for the most and the least.','How to do a survey'),
  CY('B. Survey steps',[['thinking-face','choose a question'],['speech-balloon','ask people'],['writing-hand','record tallies'],['abacus','count'],['bar-chart','make a chart']]));
 mo(6,'Kinds of Data',
  CN(['input-numbers','input-latin-letters','framed-picture'],'Data can be <b>numbers</b> (5 goals, 30 degrees), <b>words</b> (red, mango, Lahore) or <b>pictures</b> (photos, drawings). Sounds can be data too, like a recording of birdsong.','Three kinds'),
  CP('B. Circle the kind of data.',[['stopwatch','how long a race took',0],['camera','a photo of the class',2],['memo','the names of the days of the week',1],['straight-ruler','the length of a pencil',0]],NWP),
  WR('C. Write one example of each kind of data about you.',['Number: ______________ Words: ______________ Picture: ______________']));
 mo(7,'Make a Pictogram',
  CN(['bar-chart','check-mark-button'],'A good pictogram has a <b>title</b>, a <b>key</b>, and pictures of the <b>same size</b> lined up in rows so they are easy to compare.','Pictogram tips'),
  F('B. Use the pet data.',['The most popular pet is the {{cat}}.','The least popular pet is the {{rabbit}}.','{{10}} children have pets.','{{1}} more child has a fish than a bird.'],1),
  WR('C. Write a title for your pictogram.',[L]));
 mo(8,'Ask a Good Question',
  CN(['red-question-mark','check-mark-button'],'A good survey question is <b>short</b> and <b>clear</b> and gives <b>choices</b>. "Which pet do you like best: cat, dog or bird?" is easy to tally. "Pets?" is not.','Good questions'),
  CH('B. Circle the better question.',[['',['Which colour do you like best: red, blue or green?','Colours?'],0],['',['Games?','Which game do you play most at break: tag, cricket or skipping?'],1],['',['What time do you go to bed: 8, 9 or 10 o\'clock?','Bed?'],0]]),
  WR('C. Make this question better: "Food?"',[L]));
 mo(9,'Data in Real Life',
  CN(['health-worker','cloud-with-rain','cricket-game'],'Many jobs use data. A <b>doctor</b> checks your temperature. A <b>weather reporter</b> measures rain. A <b>coach</b> counts runs to choose the team.','Jobs and data'),
  CP('B. Who collects this data? Circle.',[['thermometer','your temperature',0],['umbrella-with-rain-drops','how much rain fell',1],['cricket-game','runs in each match',2]],['doctor','weather reporter','coach']),
  WR('C. Write a job you would like. What data would you collect?',[L,L]));
 mo(10,'Data Detective',
  WP('B. More data problems.',['A class voted: 12 for cricket, 9 for football. {{21}} children voted.','There were 30 mangoes. 14 were sold. {{16}} are left.','Each picture stands for 2 children. 5 pictures stand for {{10}} children.','On Monday 8 birds came, on Tuesday 6. {{2}} fewer came on Tuesday.']),
  CH('C. True or false? Circle.',[['Data can be numbers, words or pictures.',0],['A tally helps us count.',0],['If we ask only two friends, we know what the whole school likes.',1],['AI learns from data.',0]],TF));
 addPages(S,'Data all around us',[
  pg('Data Warm-up ★','Start here if this topic is new. Count something at home together.','Know that data is information we collect.',
   CN(['clipboard','bar-chart'],'<b>Data</b> is information. We collect it by <b>counting</b>, <b>asking</b> and <b>measuring</b>.','Data'),
   NO(`Fruit in the basket: mango ${T5}, apple |||, banana ||.`),
   F('A. Count the tallies.',['mango: {{5}}','apple: {{3}}','banana: {{2}}','There are {{10}} fruits.'],2),
   CP('B. Count, ask or measure? Circle.',[['bird','birds on a tree',0],['speech-balloon','friends\' favourite games',1],['straight-ruler','the length of a book',2]],CAM),
   BK(['data','tally','chart']),
   F('C. Use the words in the box.',['Information is called {{data}}.','A {{tally}} helps us count.','A {{chart}} shows data.'],1),
   DR('D. Draw tally marks for 7.',70)),
  pg('Data Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason with tallies, pictograms and fair data.',
   CH('A. Spot the mistake. True or false? Circle.',[[`${T5} || shows 7.`,0],['If we ask only 2 people, we know what everyone likes.',1],['Data can be pictures.',0],['A pictogram never needs a key.',1],['If ★ = 2 children, ★★★ = 6 children.',0]],TF),
   NO('Favourite colour (key: ★ = 2 children): red ★★★, blue ★★★★★, green ★, yellow ★★★.'),
   WP('B. Use the pictogram.',['{{10}} children like blue.','{{4}} more children like blue than red.','{{24}} children voted in all.','If 4 more children vote green, green has {{6}} votes.']),
   WR('C. Zara asked only her cricket team, "Which sport is best?" Everyone said cricket. Is this fair data? Why?',[L,L])),
  pg('Topic Test: Data (1)','A grown-up reads the instructions and marks the test out of 20.','Check tallies and collecting data.',
   SC(20,10,16),
   NO(`Pets in Class 2B: cat ${T5} |, dog ||||, fish |||, bird ||.`),
   F('1. Count the tallies. (4 marks)',['cat: {{6}}','dog: {{4}}','fish: {{3}}','bird: {{2}}'],2),
   F('2. Answer. (3 marks)',['The most popular pet is the {{cat}}.','{{15}} children have pets.','{{2}} more children have a cat than a dog.'],1),
   CP('3. Count, ask or measure? Circle. (3 marks)',[['thermometer','how hot it is',2],['automobile','cars in the car park',0],['speech-balloon','favourite foods',1]],CAM),
   WR('Draw tally marks for 9. (no marks)',[L])),
  pg('Topic Test: Data (2)','Add up your marks from both pages.','Check kinds of data and data words.',
   CH('4. Numbers, words or pictures? Circle. (4 marks)',[['the height of a tree',0],['a photo of a goat',2],['the names of rivers',1],['the number of goals',0]],NWP),
   MA('5. Match. Write the letter in the box. (4 marks)',['tally','pictogram','key','survey'],['a quick way to count with lines','a chart with pictures','tells what one picture stands for','asking people the same question']),
   WP('6. Solve. (2 marks)',['If ★ = 2 children, ★★★★ = {{8}} children.','12 voted mango and 7 voted apple. {{5}} more voted mango.']),
   HOW),
  pg('Word Mat: Data All Around Us','Keep this mat on your desk. Read the words together.','Know the words for collecting and showing data.',
   CN(['clipboard','bar-chart'],'<b>data</b>: information · <b>tally</b>: lines for counting · <b>pictogram</b>: a chart with pictures · <b>key</b>: what one picture stands for · <b>survey</b>: asking people the same question','Words'),
   CN(['writing-hand'],`| = 1 &nbsp; || = 2 &nbsp; ||| = 3 &nbsp; |||| = 4 &nbsp; ${T5} = 5 &nbsp; ${T5} ${T5} = 10`,'Tally marks'),
   CY('Survey steps',[['thinking-face','question'],['speech-balloon','ask'],['writing-hand','tally'],['abacus','count'],['bar-chart','chart']]),
   CN(['input-numbers','input-latin-letters','framed-picture'],'<b>numbers</b>: 5 goals · <b>words</b>: mango · <b>pictures</b>: a photo','Kinds of data'),
   BK(['data','information','tally','pictogram','key','survey','count','ask','measure','chart']))]);

 /* ---- Topic 2: How AI learns from examples ---- */
 mo(11,'Training With Examples',
  CY('B. How AI is trained',[['framed-picture','collect pictures'],['label','add labels'],['robot','AI studies them'],['magnifying-glass-tilted-left','test with new pictures']]),
  CH('C. True or false? Circle.',[['AI learns from examples with labels.',0],['AI knows everything without training.',1],['Training means showing AI many examples.',0]],TF));
 mo(12,'Label the Examples',
  CN(['label','robot'],'A <b>label</b> is the right name for an example. If we label a picture of a rabbit "rabbit", the AI can learn what rabbits look like.','Labels teach AI'),
  BK(['rabbit','cow','duck','horse','lion','frog']),
  FP('B. Write the label.',[['rabbit','{{rabbit}}'],['cow','{{cow}}'],['duck','{{duck}}'],['horse','{{horse}}'],['lion','{{lion}}'],['frog','{{frog}}']],3),
  WR('C. Why do we label each picture before training?',[L,L]));
 mo(13,'More Is Better',
  CN(['books','chart-increasing'],'AI learns best from <b>many</b> examples that are <b>different</b>: big and small, light and dark, near and far, from the front and from the side.','Many and different'),
  CH('B. Which set is better for teaching "cat"? Circle.',[['',['10 photos of the same grey cat','10 photos of cats of many colours and sizes'],1],['',['cats sleeping, running and eating','cats only sleeping'],0],['',['photos taken in the day and at night','photos taken only in the day'],0]]),
  WR('C. You want to teach a robot "bus". Write 3 kinds of bus photos you would show.',[L,L]));
 mo(14,'Spot the Mistake',
  CN(['robot','cross-mark'],'AI makes mistakes when its examples were <b>too few</b>, <b>all the same</b>, or had <b>wrong labels</b>. To fix it, we give it more and better examples.','Why AI gets it wrong'),
  CH('B. Why did Robo get it wrong? Circle.',[['Robo only saw black dogs. It said a white dog was a sheep.',['all the same','wrong labels'],0],['Some cows were labelled "horse". Robo called a cow a horse.',['too few','wrong labels'],1],['Robo saw just 2 pictures of a giraffe. It did not know the next one.',['too few','wrong labels'],0]]),
  WR('C. How would you fix Robo in the first question?',[L,L]));
 mo(15,'Be the Trainer',
  CN(['clipboard','check-mark-button'],'A good trainer chooses examples that are <b>clear</b>, <b>correctly labelled</b> and <b>different</b> from each other.','Trainer tips'),
  CH('B. Check your examples. Circle yes or no.',[['Each example has a label.',0],['My examples look different from each other.',0],['I checked that the labels are right.',0]],YN));
 mo(16,'Training and Testing',
  CN(['open-book','memo'],'Training is like <b>learning</b> in class. Testing is like a <b>quiz</b> with new questions. We test AI with examples it has <b>not seen</b> before, to check it really learned.','Training and testing'),
  CH('B. Training or testing? Circle.',[['Showing AI 500 labelled photos of mangoes',0],['Giving AI a new mango photo to see what it says',1],['Telling AI "this is a banana" again and again',0]],TT),
  WP('C. Solve.',['AI was tested on 10 new photos. It got 8 right. It got {{2}} wrong.','People trained AI with 40 cat photos and 40 dog photos. That is {{80}} photos.']));
 mo(17,'Sort the Training Cards',
  CN(['card-index-dividers','robot'],'Before training, people <b>sort</b> examples into groups and give each group a label. Each card must go in the <b>right</b> group, or the AI learns the wrong thing.','Sort first'),
  SO('B. Sort again.',['animal','plant'],['tiger','rose','owl','cactus','goat','sunflower'],[0,1,0,1,0,1]),
  WR('C. Write one more card for each group.',['fruit: __________ vehicle: __________ animal: __________ plant: __________']));
 mo(18,'Good Labels, Bad Labels',
  CN(['label','warning'],'A <b>bad label</b> is a wrong name tag. If many pictures have bad labels, AI learns the wrong thing and makes mistakes later.','Bad labels'),
  CP('B. Correct label or wrong label? Circle.',[['elephant','label: elephant',0],['carrot','label: orange',1],['owl','label: owl',0],['tiger','label: zebra',1],['train','label: train',0],['pizza','label: roti',1]],['correct label','wrong label']),
  WR('C. Fix the wrong labels.',['The carrot should be labelled ______________.','The tiger should be labelled ______________.']));
 mo(19,'Teach a Friend',
  CN(['busts-in-silhouette','light-bulb'],'When your friend learns "zoggles" from examples, they learn the way AI does: they look for the <b>pattern</b> (three eyes) that all the examples share.','Learning like AI'),
  DR('B. Draw 2 zoggles and 2 not zoggles.',120),
  CH('C. Is it a zoggle? Circle yes or no.',[['a fish with three eyes',0],['a cat with two eyes',1],['a ball with three eyes',0]],YN),
  WR('D. What pattern did your friend look for?',[L]));
 mo(20,'Think About It',
  CH('B. True or false? Circle.',[['AI learns from labelled examples.',0],['More, different examples help AI learn.',0],['Wrong labels make AI smarter.',1],['We test AI with new examples.',0],['AI can never make a mistake.',1]],TF),
  MA('C. Match. Write the letter in the box.',['example','label','training','testing'],['one picture or piece of data','the name tag for an example','showing AI many examples','checking AI with new examples']),
  WR('D. Explain how you would teach AI what a mango is.',[L]));
 addPages(S,'How AI learns from examples',[
  pg('Examples Warm-up ★','Start here if this topic is new. Play a labelling game together.','Know that AI learns from labelled examples.',
   CN(['robot','label'],'We teach AI with <b>examples</b>. Each example has a <b>label</b>, a name tag.','Training'),
   BK(['cat','dog','fish','bird']),
   FP('A. Label the examples.',[['cat','{{cat}}'],['dog','{{dog}}'],['fish','{{fish}}'],['bird','{{bird}}']],2),
   CH('B. Which helps Robo learn more? Circle.',[['',['2 pictures','200 pictures'],1]]),
   CP('C. Correct or wrong label? Circle.',[['cow','label: cow',0],['duck','label: cat',1]],CW),
   DR('D. Draw an example for the label "tree".',90)),
  pg('Examples Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about good training examples.',
   CH('A. Spot the mistake. True or false? Circle.',[['AI can learn "cat" from one photo.',1],['Wrong labels teach AI wrong things.',0],['We test AI with pictures it has already seen.',1],['Examples should be different from each other.',0],['Training means showing AI examples.',0]],TF),
   CH('B. Robo was trained only on photos of red cars. Circle what may happen.',[['Robo sees a blue car.',['It may not know it is a car.','It will surely say car.'],0],['Robo sees a red bus.',['It may think it is a car.','It can never be wrong.'],0]]),
   WR('C. Plan training to teach Robo "fruit". Which 4 examples would you choose? Why?',[L,L]),
   WP('D. Work it out.',['Robo was tested on 20 photos. It got 15 right. It got {{5}} wrong.','A trainer labels 6 photos a minute. In 5 minutes she labels {{30}} photos.'])),
  pg('Topic Test: AI Learns (1)','A grown-up reads the instructions and marks the test out of 20.','Check training words and labels.',
   SC(20,10,16),
   BK(['examples','label','training','testing','mistakes']),
   F('1. Use the words in the box. (5 marks)',['AI learns from many {{examples}}.','A name tag on an example is a {{label}}.','Showing AI examples is {{training}}.','Checking AI with new examples is {{testing}}.','Wrong labels cause {{mistakes}}.'],1),
   CP('2. Correct or wrong label? Circle. (5 marks)',[['elephant','label: elephant',0],['banana','label: lemon',1],['penguin','label: penguin',0],['tiger','label: lion',1],['bus','label: bus',0]],CW)),
  pg('Topic Test: AI Learns (2)','Add up your marks from both pages.','Check training, testing and good examples.',
   CH('3. Training or testing? Circle. (4 marks)',[['Showing AI 100 labelled photos of horses',0],['Giving AI a new photo to name',1],['Adding labels to photos',0],['Checking how many AI got right',1]],TT),
   CH('4. Which is better for training? Circle. (2 marks)',[['',['dogs of many sizes and colours','only small white dogs'],0],['',['10 photos','1000 photos'],1]]),
   WP('5. Solve. (2 marks)',['AI got 9 out of 10 right. It got {{1}} wrong.','30 cat photos and 25 dog photos make {{55}} photos.']),
   WR('6. Robo calls every white animal a sheep. Why? (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: How AI Learns','Keep this mat on your desk. Read the words together.','Know the words for training AI.',
   CN(['framed-picture','label'],'<b>example</b>: one picture or piece of data · <b>label</b>: a name tag · <b>training</b>: teaching AI with examples · <b>testing</b>: checking AI with new examples','Words'),
   CY('How AI is trained',[['framed-picture','collect'],['label','label'],['robot','train'],['magnifying-glass-tilted-left','test'],['hammer','fix']]),
   CN(['check-mark-button','cross-mark'],'Good: <b>many</b> examples, <b>different</b> examples, <b>right</b> labels · Not good: too few, all the same, wrong labels','Good examples'),
   CN(['open-book','memo'],'<b>Training</b> is like learning in class. <b>Testing</b> is like a quiz with new questions.','Remember'),
   BK(['example','label','training','testing','pattern','guess','mistake','many','different','check']))]);

 /* ---- Topic 3: Using AI to learn ---- */
 mo(21,'AI as a Study Buddy',
  CN(['woman-teacher','robot'],'Your <b>teacher</b> and your <b>family</b> are your main helpers. AI can be an extra helper, always used <b>with a grown-up</b>.','Who helps me learn'),
  WR('B. Write one good way to use AI to learn.',[L]),
  CH('C. True or false? Circle.',[['AI can give you practice questions.',0],['AI should do your thinking for you.',1]],TF));
 mo(22,'Ask a Clear Question',
  CN(['speech-balloon','check-mark-button'],'A clear question says <b>what</b> you want, <b>how much</b>, and <b>who</b> it is for. "Give me 3 facts about camels for a Class 2 child" is clear.','Clear questions'),
  CH('B. Circle the clearer question.',[['',['Space.','Tell me 2 facts about the Moon in easy words.'],1],['',['Give me 5 spelling words with "ee", like tree.','Words?'],0]]),
  WR('C. Make this question clearer: "Birds?"',[L,L]));
 mo(23,'Check It',
  CN(['open-book','woman-teacher'],'AI sometimes gives answers that sound sure but are <b>wrong</b>. Check in a <b>book</b>, or ask a <b>teacher</b> or a <b>grown-up</b> before you believe it.','Check it'),
  CH('B. AI said these. Right or wrong? Circle.',[['A spider has 8 legs.',0],['The Sun goes round the Earth.',1],['Water freezes when it is very cold.',0],['A cow is a bird.',1]],['right','wrong']),
  WR('C. Who can you ask to check an answer?',[L]));
 mo(24,'My Own Work',
  CN(['writing-hand','red-heart'],'Your <b>own work</b> shows what <b>you</b> know. If you copy, your teacher cannot see what you need help with. Being <b>honest</b> means saying when you had help.','Why my own work matters'),
  CH('B. Honest or not honest? Circle.',[['Bilal asked AI for practice sums and solved them himself.',0],['Hina let AI write her poem and put her name on it.',1],['Omar told his teacher, "AI helped me find this word."',0],['Sana copied a drawing and said she made it up.',1]],['honest','not honest']),
  WR('C. Why should you do your own homework?',[L,L]));
 mo(25,'Plan a Learning Question',
  CN(['light-bulb','thinking-face'],'A good plan has a <b>topic</b>, a <b>clear question</b> and a way to <b>check</b>. Topic: camels. Question: "Why can camels live in the desert? Use easy words." Check: a library book.','Example plan'),
  CH('B. Is it a good learning question? Circle yes or no.',[['Why do we have night and day? Explain for a 7-year-old.',0],['Stuff.',1],['Give me 3 easy facts about the Indus River.',0],['Do my homework.',1]],YN),
  WR('C. Write 2 more questions about your topic.',[L,L]),
  DR('D. Draw what you want to learn about.',80));
 mo(26,'Explain It Back',
  CN(['speaking-head','busts-in-silhouette'],'When you <b>explain</b> something in your own words, you find out if you really understand. If you get stuck, read it again or ask for help.','Explain it back'),
  CY('B. Learn it well',[['open-book','read'],['thinking-face','think'],['speaking-head','explain'],['writing-hand','practise']]),
  WR('C. Explain in your own words why we wash our hands.',[L,L]),
  DR('D. Draw a picture to explain it.',70));
 mo(27,'Practice Partner',
  CN(['robot','writing-hand'],'AI can make <b>practice</b> questions. <b>You</b> answer them on paper. Then check your answers with a grown-up.','Practice partner'),
  CH('B. Good practice or not good? Circle.',[['Ask for 5 times-table questions and answer them yourself',0],['Ask AI to finish your colouring sheet',1]],['good practice','not good']),
  WP('C. AI gave Ali these practice sums. Solve them.',['24 + 13 = {{37}}','50 − 18 = {{32}}']));
 mo(28,'Question Words',
  CN(['red-question-mark','speech-balloon'],'<b>What</b> asks about a thing. <b>Where</b> asks about a place. <b>When</b> asks about time. <b>Who</b> asks about a person. <b>Why</b> asks for a reason. <b>How</b> asks about the way.','Question words'),
  BK(['Who','When','Why','How']),
  F('B. Use the words in the box.',['{{Who}} helps you with your reading?','{{When}} does winter start?','{{Why}} do camels have humps?','{{How}} many legs does an insect have?'],1),
  WR('C. Write your own question with "Where".',[L]));
 mo(29,'Fact Check',
  CN(['books','globe-showing-asia-australia'],'Trusted places to check facts: a <b>dictionary</b> for spellings and meanings, an <b>atlas</b> for places, a <b>science book</b> for facts, and your <b>teacher</b>.','Where to check'),
  CH('B. Where would you check? Circle.',[['What does "enormous" mean?',['dictionary','atlas'],0],['Which countries are next to Pakistan?',['atlas','dictionary'],0],['How many legs does a spider have?',['science book','atlas'],0],['How do you spell "beautiful"?',['dictionary','atlas'],0]]),
  WR('C. Write one fact you checked this week and where you checked it.',[L]));
 mo(30,'My Learning Plan',
  CN(['spiral-calendar','check-mark-button'],'A plan helps you learn step by step: choose a <b>topic</b>, ask a <b>clear question</b> with a grown-up, <b>practise</b> on paper, <b>check</b> in a book, then <b>explain</b> it to someone.','Plan it'),
  CY('B. My learning steps',[['thinking-face','choose'],['speech-balloon','ask'],['writing-hand','practise'],['open-book','check'],['speaking-head','explain']]),
  CH('C. Check your plan. Circle yes or no.',[['I chose a topic.',0],['My question is clear.',0],['I will do the work myself.',0],['I will check the answer.',0]],YN));
 addPages(S,'Using AI to learn',[
  pg('Learning Warm-up ★','Start here if this topic is new. Talk about good helpers for learning.','Know good ways to learn with AI.',
   CN(['robot','open-book'],'AI can <b>explain</b>, give <b>practice</b> and tell <b>stories</b>. You do your <b>own</b> work.','Study buddy'),
   CH('A. Good use or not? Circle.',[['Ask AI for 3 practice sums',0],['Ask AI to do your homework',1],['Ask AI to explain a word',0],['Copy AI\'s story as your own',1]],['good use','not good']),
   BK(['book','grown-up','own']),
   F('B. Use the words in the box.',['Use AI with a {{grown-up}}.','Check facts in a {{book}}.','Do your {{own}} work.'],1),
   DR('C. Draw yourself learning something new.',90)),
  pg('Learning Challenge ★★★','Read each question on your own first. A grown-up can help.','Think about clear questions, checking and honesty.',
   CH('A. Spot the mistake. True or false? Circle.',[['AI is always right.',1],['A clear question gets a better answer.',0],['Copying AI\'s answer is your own work.',1],['Explaining in your own words shows you understand.',0],['You can check a spelling in a dictionary.',0]],TF),
   CH('B. Which question will get the best answer? Circle.',[['',['Tell me about rain.','Explain in 3 easy sentences why it rains.','Rain?'],1]]),
   WR('C. AI told Sami that a spider has 6 legs. What should Sami do?',[L,L]),
   WR('D. Write a clear question to learn about the Moon.',[L,L])),
  pg('Topic Test: Learning With AI (1)','A grown-up reads the instructions and marks the test out of 20.','Check good use, clear questions and honesty.',
   SC(20,10,16),
   CH('1. Good use or not a good use? Circle. (4 marks)',[['Ask AI to quiz you on spellings',0],['Let AI write your story',1],['Ask AI to explain fractions with a roti',0],['Copy AI\'s answers into your test',1]],['good use','not a good use']),
   CH('2. Circle the clearer question. (3 marks)',[['',['Animals.','Which animals live in the desert?'],1],['',['Give me 5 sums to practise adding tens.','Sums.'],0],['',['Tell me 3 short facts about Lahore.','Lahore?'],0]]),
   CH('3. Honest or not honest? Circle. (3 marks)',[['Sara copied AI\'s poem and said it was hers.',1],['Ali told his teacher AI helped him.',0],['Zain wrote his own story after practising.',0]],['honest','not honest'])),
  pg('Topic Test: Learning With AI (2)','Add up your marks from both pages.','Check question words and where to check facts.',
   BK(['What','Where','Who','Why']),
   F('4. Use the words in the box. (4 marks)',['{{Where}} do lions live?','{{Who}} is your teacher?','{{What}} is a planet?','{{Why}} does ice melt?'],1),
   CH('5. Where would you check? Circle. (4 marks)',[['the meaning of a word',['dictionary','atlas'],0],['where Karachi is',['atlas','dictionary'],0],['the spelling of "friend"',['dictionary','atlas'],0],['how many legs a spider has',['science book','atlas'],0]]),
   WR('6. Write one rule for using AI to learn. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Using AI to Learn','Keep this mat on your desk. Read the words together.','Know the words for learning with AI.',
   CN(['robot','open-book'],'<b>study buddy</b>: a helper for practice · <b>prompt</b>: the question you ask AI · <b>check</b>: make sure it is right · <b>honest</b>: telling the truth about help','Words'),
   CN(['red-question-mark'],'What · Where · When · Who · Why · How','Question words'),
   CY('My learning steps',[['speech-balloon','ask'],['writing-hand','practise'],['open-book','check'],['speaking-head','explain']]),
   CN(['books','globe-showing-asia-australia'],'<b>dictionary</b>: words · <b>atlas</b>: places · <b>science book</b>: facts · <b>teacher</b>: anything','Where to check'),
   BK(['study buddy','prompt','clear','check','honest','own work','practise','explain','dictionary','atlas']))]);

 /* ---- Topic 4: Sorting and labelling ---- */
 mo(31,'Sort, Then Label',
  CH('B. What sorting rule was used? Circle.',[['ball, orange, plate, coin',['round','red'],0],['fire engine, tomato, apple, rose',['red','soft'],0],['elephant, whale, bus, mountain',['big','small'],0]]),
  WR('C. Choose a rule and sort your pencil box. Write your labels.',[L]));
 mo(32,'Label the Pictures',
  CN(['label','eyes'],'A label must <b>match</b> what is in the picture. Look carefully: a <b>lemon</b> is not a <b>mango</b>, even though both can be yellow.','Look carefully'),
  BK(['clothes','furniture','tool','instrument']),
  FP('B. Write the label.',[['t-shirt','label: {{clothes}}'],['chair','label: {{furniture}}'],['hammer','label: {{tool}}'],['guitar','label: {{instrument}}'],['socks','label: {{clothes}}'],['screwdriver','label: {{tool}}']],3),
  WR('C. Write one more thing for the label "furniture".',[L]));
 mo(33,'Living or Not Living?',
  CN(['seedling','robot'],'Living things <b>grow</b>, <b>breathe</b>, need <b>food</b> and <b>water</b>, and have young. A robot can move, but it does not grow or breathe, so it is <b>not living</b>.','Living things'),
  CH('B. True or false? Circle.',[['A robot is living because it moves.',1],['A tree is living.',0],['A kite flies, but it is not living.',0]],TF),
  WR('C. Name 2 living and 2 not living things in your home.',[L]));
 mo(34,'Two Rules at Once',
  CN(['card-index-dividers','check-mark-button'],'With <b>two rules</b>, a thing must pass <b>both</b>. A duck lives on water but has no fins, so it does not pass both rules.','Two rules'),
  NO('New rule: Is it a fruit AND is it yellow?'),
  SO('B. Sort.',['yes to both','no'],['banana','apple','lemon','carrot','mango','grapes'],[0,1,0,1,0,1]));
 mo(35,'Wrong Labels',
  CN(['warning','robot'],'If people label a <b>camel</b> as a <b>horse</b>, the AI learns that camels are horses. One wrong label is a small problem. Many wrong labels are a <b>big</b> problem.','Why wrong labels matter'),
  WR('B. Write the right labels.',['dog: ______________ camel: ______________ lemon: ______________']),
  CH('C. True or false? Circle.',[['Wrong labels confuse AI.',0],['People should check labels.',0]],TF));
 mo(36,'Why Labels Matter',
  WP('B. More problems.',['A set had 50 dog photos. 10 were labelled "cat". {{40}} had the right label.','People fixed 6 wrong labels on Monday and 8 on Tuesday. They fixed {{14}} labels.']),
  WR('C. Why should people check labels before AI learns?',[L,L]));
 mo(37,'How AI Sorts Photos',
  CN(['mobile-phone','framed-picture'],'A phone can sort photos into albums like <b>food</b>, <b>pets</b> and <b>beach</b>. It learned what these look like from many labelled photos. Sometimes it puts a photo in the wrong album.','Photo albums'),
  CP('B. Which album would the phone choose? Circle.',[['pizza','a photo of a pizza',0],['dog','a photo of a dog',1],['beach-with-umbrella','a photo of the sea and sand',2]],['food','pets','beach']),
  WR('C. Write an album name you would make.',[L]));
 mo(38,'Sorting Sums',
  CN(['abacus','card-index-dividers'],'Sorting helps us count. After sorting, we can <b>add</b> groups, <b>take away</b> to compare, or <b>multiply</b> when groups are the same size.','Sorting and sums'),
  WP('B. More sums.',['There are 4 albums with 5 photos each. That is {{20}} photos.','18 red beads and 12 blue beads are sorted. There are {{6}} more red beads.','An app sorted 45 photos. 15 were food. {{30}} were not food.']),
  WR('C. Write your own sorting sum.',[L]));
 mo(39,'Labels All Around',
  CN(['label','convenience-store'],'Labels help us find things fast. In a shop, labels tell us the <b>price</b>. On a medicine bottle, the label tells grown-ups how to use it <b>safely</b>. On a map, labels name places.','Labels help'),
  CH('B. True or false? Circle.',[['Labels help us find things quickly.',0],['A jar labelled "salt" should have sugar in it.',1],['Library books are sorted with labels.',0]],TF),
  WR('C. Write 3 labels you can see in your classroom or home.',[L]),
  DR('D. Draw a labelled box for your toys.',60));
 mo(40,'My Sorting Project',
  CN(['light-bulb','card-index-dividers'],'Ideas: sort toys by size, books by type, socks by colour, spoons by size, or leaves by shape.','Project ideas'),
  CH('B. Check your project. Circle yes or no.',[['Every group has a label.',0],['Each thing is in only one group.',0],['I explained my rule.',0]],YN));
 addPages(S,'Sorting and labelling',[
  pg('Sorting Warm-up ★','Start here if this topic is new. Sort some toys together first.','Sort things into groups and label them.',
   CN(['card-index-dividers','label'],'<b>Sort</b> things into groups. Give each group a <b>label</b>.','Sort and label'),
   SO('A. Sort.',['fruit','animal'],['mango','cat','banana','goat','apple','horse'],[0,1,0,1,0,1]),
   CP('B. Circle the label.',[['bus','a bus',0],['red-apple','an apple',1],['cow','a cow',2]],['vehicle','fruit','animal']),
   DR('C. Draw 3 things with the label "round".',90)),
  pg('Sorting Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about rules and labels.',
   CH('A. Spot the mistake. True or false? Circle.',[['A label is a name tag for a group.',0],['A robot is living because it moves.',1],['Wrong labels can confuse AI.',0],['A shark passes the rule "lives in water AND has fins".',0],['Things can only be sorted one way.',1]],TF),
   CH('B. Odd one out. Circle the one in the wrong group.',[['fruit: mango, apple, carrot, grapes',['carrot','grapes'],0],['living: tree, cat, kite, fish',['kite','fish'],0],['vehicle: bus, train, rickshaw, chair',['chair','bus'],0]]),
   WR('C. Sort these in two different ways. Write your rules: ball, orange, coin, book.',[L,L]),
   WP('D. Work it out.',['100 photos were labelled. 15 labels were wrong. {{85}} were right.','4 boxes hold 8 toys each. That is {{32}} toys.'])),
  pg('Topic Test: Sorting (1)','A grown-up reads the instructions and marks the test out of 20.','Check labels and living things.',
   SC(20,10,16),
   BK(['animal','fruit','vehicle','clothes','weather']),
   FP('1. Write the label. (5 marks)',[['giraffe','{{animal}}'],['grapes','{{fruit}}'],['train','{{vehicle}}'],['scarf','{{clothes}}'],['cloud-with-snow','{{weather}}']],3),
   CP('2. Living or not living? Circle. (5 marks)',[['tulip','a flower',0],['laptop','a laptop',1],['snail','a snail',0],['kite','a kite',1],['robot','a robot',1]],['living','not living'])),
  pg('Topic Test: Sorting (2)','Add up your marks from both pages.','Check wrong labels and two rules.',
   CP('3. Correct or wrong label? Circle. (4 marks)',[['lemon','labelled: mango',1],['camel','labelled: camel',0],['dog','labelled: cow',1],['penguin','labelled: penguin',0]],CW),
   SO('4. Rule: does it fly AND have feathers? (4 marks)',['yes to both','no'],['eagle','aeroplane','owl','butterfly'],[0,1,0,1]),
   WR('5. What happens if many labels are wrong? (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Sorting and Labelling','Keep this mat on your desk. Read the words together.','Know the words for sorting and labelling.',
   CN(['card-index-dividers','label'],'<b>sort</b>: put into groups · <b>rule</b>: how we decide the groups · <b>label</b>: a name tag for a group · <b>group</b>: things that belong together','Words'),
   CY('How AI sorts photos',[['camera','photo'],['magnifying-glass-tilted-left','clues'],['card-index-dividers','group'],['label','label']]),
   CN(['seedling','robot'],'<b>living</b>: grows, breathes, needs food and water · <b>not living</b>: robot, kite, laptop','Living or not'),
   CN(['warning','magnifying-glass-tilted-left'],'Wrong labels teach AI <b>wrong</b> things. People <b>check</b> labels.','Remember'),
   BK(['sort','group','rule','label','living','not living','correct','wrong','album','check']))]);
});

/* D126: Grade 2 AI topics 5 to 8 (Predictions; Robots and sensors; Asking clear questions; Checking answers).
   Old pages p41 to p80 topped up by page number (checked by title), plus a Warm-up ★, Challenge ★★★, 2-page Topic Test and Word Mat for each topic.
   Added at the end so no page number moves. All exercises original. */
DEPTH.push(({addPages})=>{const S='g2-ai';
 const mo=(n,title,...b)=>{const p=PAGES[S][n-1];if(p&&p.title===title)p.blocks=p.blocks.concat(b);else console.warn('depth: page mismatch',S,n,title)};
 const HOW=WR('How did I do? Write one thing you can do now.',['I can ______________________________.']);
 const SC=(tot,a,b)=>NO(`Score: ______ / ${tot} &nbsp; ★ 0 to ${a-1} keep practising &nbsp; ★★ ${a} to ${b-1} good work &nbsp; ★★★ ${b} to ${tot} super!`);
 const L='______________________________________________';
 const GW=['good guess','wild guess'],IO=['input','output'],CM=['clear','muddled'],RW=['right','wrong'],TM=['true','made up'];

 /* ---- Topic 5: Predictions ---- */
 mo(41,'What Is a Prediction?',
  CH('B. Is it a prediction? Circle yes or no.',[['I think it will rain tomorrow.',0],['Today is Monday.',1],['I think our team will win on Friday.',0],['My bag is blue.',1],['The bus may be late tomorrow.',0]],YN),
  WR('C. Write one prediction about tomorrow.',[L]));
 mo(42,'What Comes Next?',
  CN(['repeat-button','crystal-ball'],'A <b>pattern</b> repeats or grows in the same way each time. Find the <b>rule</b>, like "add 10" or "red, blue, red, blue". Then use the rule to predict what comes next.','Find the rule'),
  F('B. Find the rule. Fill in the next two.',['2, 4, 6, 8, {{10}}, {{12}}','3, 6, 9, 12, {{15}}, {{18}}','50, 45, 40, 35, {{30}}, {{25}}','January, February, {{March}}, {{April}}','1, 2, 4, 8, {{16}}, {{32}}','11, 22, 33, 44, {{55}}, {{66}}'],2),
  CH('C. Circle what comes next.',[['red, blue, red, blue, ...',['red','green'],0],['big, small, small, big, small, small, ...',['big','small'],0]]),
  WR('D. Make your own pattern. Write its rule.',[L]));
 mo(43,'Weather Predictions',
  CN(['cloud-with-rain','satellite'],'Weather clues: <b>dark clouds</b> and wind often bring rain. A <b>clear sky</b> often means a sunny day. Weather reporters also use data from <b>satellites</b> and thermometers to predict.','Weather clues'),
  NO('Weather this week: Monday rain, Tuesday rain, Wednesday cloudy, Thursday sunny, Friday sunny.'),
  F('B. Use the data.',['It rained on {{2}} days.','It was sunny on {{2}} days.','The week got {{drier}}. (wetter or drier?)','A good prediction for Saturday is {{sunny}}.'],1),
  CH('C. Circle what to take.',[['The app says rain.',['umbrella','sunglasses'],0],['The app says very hot and sunny.',['cap and water','scarf'],0]]));
 mo(44,'Read the Chart',
  CN(['bar-chart','chart-increasing'],'When numbers go up by the <b>same amount</b> each time, we can predict the next one. This is called a <b>trend</b>. A trend can change, so we check later.','Trends'),
  NO('Books borrowed from the class library: Week 1: 6, Week 2: 9, Week 3: 12, Week 4: 15.'),
  F('B. Use the data.',['Each week, {{3}} more books were borrowed.','In Week 5 they might borrow {{18}}.','The fewest books were borrowed in Week {{1}}.','In four weeks they borrowed {{42}} books.'],1),
  WP('C. Predict.',['Ahmed saves Rs 10 each day. After 5 days he has Rs {{50}}.']));
 mo(45,'Good Guess or Wild Guess?',
  CN(['thinking-face','bar-chart'],'A <b>good guess</b> uses clues or past data. A <b>wild guess</b> has no clues at all. AI tries to make good guesses from lots of data.','Good guess'),
  CH('B. Which clue helps you predict? Circle.',[['Will the plant grow?',['It gets sun and water every day.','It is in a blue pot.'],0],['Will Sara win the race?',['She wins most races.','Her socks are new.'],0]]),
  WR('C. Make this a good guess: "It will snow in Karachi tomorrow."',[L]));
 mo(46,'How AI Predicts',
  CN(['mobile-phone','automobile'],'A map app has data from many trips. It has learned that roads are busy at <b>8 in the morning</b>, when people go to school and work. So it predicts a <b>longer</b> trip at that time.','Example: a map app'),
  CH('B. True or false? Circle.',[['AI needs past data to predict.',0],['AI looks for patterns in data.',0],['People never check AI predictions.',1],['A surprise can make AI wrong.',0]],TF));
 mo(47,'AI Predictions Every Day',
  CN(['mobile-phone','crystal-ball'],'Many apps predict. A phone keyboard guesses your <b>next word</b>. A video app guesses what you might <b>like</b>. A weather app guesses <b>rain</b> or <b>sun</b>.','Everyday predictions'),
  BK(['morning','birthday','you','soon']),
  F('B. What might the keyboard predict next?',['Good {{morning}}','Happy {{birthday}}','Thank {{you}}','See you {{soon}}'],2),
  CH('C. Is it a prediction? Circle yes or no.',[['A weather app says rain at 4 o\'clock.',0],['A calculator adds 2 + 2.',1],['A map app says the trip will take 25 minutes.',0]],YN));
 mo(48,'Prediction Problems',
  WP('B. More problems.',['A chick ate 2 seeds, then 4, then 6. Next it may eat {{8}} seeds.','A tap fills 5 cups each minute. In 4 minutes it fills {{20}} cups.','A class reads 12 books each week. In 3 weeks they read {{36}} books.','A bus comes every 15 minutes. One came at 8:00. The next comes at {{8:15}}.']),
  WR('C. Write a pattern problem for a friend.',[L,L]));
 mo(49,'When Predictions Go Wrong',
  CN(['cloud-with-lightning','cross-mark'],'Predictions can go wrong when there is <b>too little data</b>, or when there is a <b>surprise</b>, like a sudden storm or a closed road.','Why predictions go wrong'),
  CH('B. Why was the prediction wrong? Circle.',[['The map said 10 minutes, but a road was closed.',['a surprise','too little data'],0],['The app saw only one sunny day and said every day would be sunny.',['a surprise','too little data'],1],['The team always won, but their best player was ill.',['a surprise','too little data'],0]]),
  WP('C. Solve.',['The app said 30 minutes. The trip took 45 minutes. It took {{15}} minutes more.']));
 mo(50,'My Prediction Diary',
  CN(['spiral-calendar','check-mark-button'],'Good predictors <b>check</b> their predictions. If one was wrong, think about <b>why</b>. Next time you can make a better one.','Check and learn'),
  WR('B. Predict, then count.',['I predict ______ cars will pass my house in 5 minutes. I counted ______.','I predict ______ birds will sit on the wall. I counted ______.']),
  WR('C. Which prediction was closest? Why?',[L]));
 addPages(S,'Predictions',[
  pg('Predictions Warm-up ★','Start here if this topic is new. Guess what comes next together.','Know that a prediction is a guess about what will happen.',
   CN(['crystal-ball','repeat-button'],'A <b>prediction</b> is a guess about what will happen <b>next</b>. We look at <b>clues</b> and <b>patterns</b>.','Prediction'),
   F('A. What comes next?',['2, 4, 6, {{8}}','10, 20, 30, {{40}}','Monday, Tuesday, {{Wednesday}}','sun, moon, sun, {{moon}}'],2),
   CH('B. Dark clouds are coming. Circle your prediction.',[['',['rain','snow on the beach'],0]]),
   CH('C. Good guess or wild guess? Circle.',[['It rained all week, so it may rain today.',0],['A lion will come to class.',1]],GW),
   BK(['guess','next','clues']),
   F('D. Use the words in the box.',['A prediction is a {{guess}}.','It tells what will happen {{next}}.','We look at {{clues}}.'],1),
   DR('E. Draw what you think the weather will be tomorrow.',80)),
  pg('Predictions Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about patterns and how good a prediction is.',
   CH('A. Spot the mistake. True or false? Circle.',[['A prediction is always right.',1],['More data can make a prediction better.',0],['A wild guess uses lots of clues.',1],['A surprise can make a prediction wrong.',0],['A map app predicts how long a trip takes.',0]],TF),
   NO('Mangoes sold at a fruit stall: Monday 15, Tuesday 20, Wednesday 25, Thursday 30.'),
   WP('B. Use the data.',['Each day, {{5}} more mangoes were sold.','On Friday the stall may sell {{35}}.','From Monday to Thursday, {{90}} mangoes were sold.','If it rains on Friday and fewer people come, sales may go {{down}}.']),
   F('C. Find the rule. Fill in the gaps.',['5, 10, {{15}}, 20, {{25}}','90, 80, {{70}}, 60, {{50}}','2, 4, 8, {{16}}, 32'],1)),
  pg('Topic Test: Predictions (1)','A grown-up reads the instructions and marks the test out of 20.','Check patterns and good guesses.',
   SC(20,10,16),
   F('1. What comes next? (4 marks)',['5, 10, 15, {{20}}','30, 40, 50, {{60}}','20, 18, 16, {{14}}','Thursday, Friday, {{Saturday}}'],2),
   CH('2. Good guess or wild guess? Circle. (3 marks)',[['The shop is busy every Saturday, so it may be busy this Saturday.',0],['It will rain sweets tomorrow.',1],['Sana has read a book every week, so she may read one this week.',0]],GW),
   CH('3. Circle the best prediction. (3 marks)',[['Dark clouds and strong wind',['rain soon','a hot sunny day'],0],['A clear sky in June in Lahore',['a hot day','snow'],0],['Snow on the mountains in January',['cold weather','very hot weather'],0]])),
  pg('Topic Test: Predictions (2)','Add up your marks from both pages.','Check AI predictions and pattern problems.',
   MA('4. Match the app to what it predicts. Write the letter in the box. (4 marks)',['weather app','map app','phone keyboard','video app'],['if it will rain','how long a trip will take','your next word','a video you may like']),
   WP('5. Solve. (4 marks)',['A plant grows 3 cm each week. It is 9 cm now. Next week it will be {{12}} cm.','A shop sold 10, 20, 30 kites. Next it may sell {{40}}.','The app said 20 minutes. The trip took 30. It took {{10}} minutes more.','Ali made 8 predictions. 5 were right. {{3}} were wrong.']),
   WR('6. Write one reason a prediction can be wrong. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Predictions','Keep this mat on your desk. Read the words together.','Know the words for making predictions.',
   CN(['crystal-ball','bar-chart'],'<b>prediction</b>: a careful guess about what will happen · <b>pattern</b>: something that repeats or grows the same way · <b>data</b>: information we collect · <b>trend</b>: numbers going up or down the same way','Words'),
   CY('How AI predicts',[['bar-chart','past data'],['magnifying-glass-tilted-left','find a pattern'],['crystal-ball','predict'],['check-mark-button','check']]),
   CN(['thumbs-up','thumbs-down'],'<b>good guess</b>: uses clues and data · <b>wild guess</b>: no clues at all','Good or wild'),
   CN(['cloud-with-lightning','cross-mark'],'Predictions can be wrong because of <b>too little data</b> or a <b>surprise</b>. So we <b>check</b>.','Remember'),
   BK(['prediction','pattern','rule','data','trend','clue','guess','check','surprise','next']))]);

 /* ---- Topic 6: Robots and sensors ---- */
 mo(51,'Robots Sense the World',
  CP('B. Which sensor does it use? Circle.',[['automobile','sees the road',0],['microphone','hears "lights on"',1],['robot','feels a bump',2],['mobile-phone','spots your face',0]],['camera','microphone','touch sensor']));
 mo(52,'Our Senses, Robot Sensors',
  CN(['eye','camera'],'People have <b>five senses</b>: sight, hearing, touch, smell and taste. Robots use <b>sensors</b> instead. Some robots have sensors people do not have, like cameras that can see in the <b>dark</b>.','Senses and sensors'),
  MA('B. Match the sense to the body part. Write the letter in the box.',['sight','hearing','touch','smell','taste'],['eyes','ears','skin','nose','tongue']),
  WR('C. Which sense do you use most in class? Why?',[L]));
 mo(53,'Which Sensor?',
  CN(['gear','robot'],'<b>camera</b>: sees · <b>microphone</b>: hears · <b>touch sensor</b>: feels a push · <b>heat sensor</b>: feels hot and cold · <b>motion sensor</b>: notices movement · <b>light sensor</b>: notices light and dark','Sensor list'),
  BK(['camera','microphone','heat sensor','motion sensor','light sensor']),
  F('B. Write the sensor.',['A street light that turns on at night: {{light sensor}}','A toy that answers when you talk: {{microphone}}','A fridge that knows it is too warm: {{heat sensor}}','A tap that runs when you hold your hands under it: {{motion sensor}}','A doorbell that shows who is outside: {{camera}}'],1));
 mo(54,'Input, Think, Output',
  CN(['input-numbers','thinking-face','right-arrow'],'<b>Input</b> is what the sensor takes in. <b>Think</b> is the machine deciding. <b>Output</b> is what it does. A smoke alarm: input smoke, think "danger", output a loud beep.','Input and output'),
  CH('B. Input or output? Circle.',[['A camera sees a cat.',0],['A robot says "hello".',1],['A microphone hears a clap.',0]],IO),
  WR('C. A street light turns on when it gets dark. Write the input and the output.',['Input: ______________ Output: ______________']));
 mo(55,'Robot in the Maze',
  CN(['footprints','robot'],'A robot follows <b>rules</b> one step at a time. We write each rule as: <b>if</b> this happens, <b>then</b> do that. This is the start of coding.','If, then'),
  NO('New rules: If the robot sees a wall, turn left. If it sees a green light, go. If it hears a bell, stop.'),
  F('B. What does the robot do now?',['A green light shines. The robot {{goes}}.','A wall is ahead. The robot turns {{left}}.','A bell rings. The robot {{stops}}.'],1),
  WR('C. Write an if-then rule for a robot that waters plants.',['If ______________________, then ______________________.']),
  DR('D. Draw a maze and the robot\'s path.',90));
 mo(56,'Sensors at Home',
  CN(['house','light-bulb'],'Sensors at home: a <b>TV</b> has a sensor for the remote, a <b>fridge</b> senses heat, a <b>phone</b> has a camera and a touch screen, and some lights notice <b>movement</b>.','Sensors at home'),
  CH('B. True or false? Circle.',[['A touch screen senses your finger.',0],['A spoon has a sensor.',1],['A TV remote sends a signal to a sensor in the TV.',0]],TF),
  WR('C. Look round your home. Write 3 things with a sensor.',[L]));
 mo(57,'Sensor Sums',
  WP('B. More sums.',['A robot dog has 4 legs. Each leg has 2 touch sensors. That is {{8}} sensors.','A car has 6 sensors at the back and 4 at the front. It has {{10}} sensors.','A smoke alarm beeps 3 times in each test. It was tested 5 times. It beeped {{15}} times.','50 people went into a shop. The door sensor counted 18 coming out. {{32}} are still inside.']));
 mo(58,'When Sensors Get Confused',
  CN(['sponge','camera'],'We can help sensors work well. <b>Wipe</b> camera lenses, keep sensors <b>dry</b>, move them out of very <b>bright light</b>, and speak <b>clearly</b> to a microphone.','Help the sensor'),
  CH('B. What confused the sensor? Circle.',[['The robot bumped into a glass door.',['it could not see clear glass','the room was noisy'],0],['The speaker did not hear "stop".',['the room was very noisy','the room was dark'],0]]),
  WR('C. How can we fix each problem above?',[L,L]));
 mo(59,'Sensors Helping People',
  CN(['health-worker','robot'],'Sensors help keep people <b>safe</b> and <b>healthy</b>. A thermometer senses body heat. A smoke alarm warns of fire. A car sensor beeps before a bump.','Helpful sensors'),
  CH('B. Who does it help most? Circle.',[['a thermometer at the clinic',['a doctor','a pilot'],0],['a soil sensor that says when to water',['a farmer','a baker'],0],['a door that opens by itself',['a person in a wheelchair','a fish'],0],['a sensor that finds people after an earthquake',['rescue workers','shopkeepers'],0]]),
  WR('C. Invent a sensor that helps your family. What does it sense?',[L]));
 mo(60,'Design a Sensor Robot',
  CN(['light-bulb','robot'],'Ideas: a robot that <b>waters plants</b> when the soil is dry, a robot that <b>turns off lights</b> when a room is empty, a robot that <b>reminds</b> you to drink water.','Robot ideas'),
  CH('B. Check your design. Circle yes or no.',[['My robot has a clear job.',0],['I chose at least 2 sensors.',0],['I wrote an if-then rule.',0],['My robot is safe.',0]],YN));
 addPages(S,'Robots and sensors',[
  pg('Sensors Warm-up ★','Start here if this topic is new. Find sensors at home together.','Know that sensors help machines notice the world.',
   CN(['robot','camera'],'A <b>sensor</b> helps a machine notice things. A <b>camera</b> sees. A <b>microphone</b> hears.','Sensors'),
   FP('A. We sense. Robots sense too. Fill in.',[['eye','We see with our {{eyes}}.'],['ear','We hear with our {{ears}}.'],['camera','A robot sees with a {{camera}}.'],['microphone','A robot hears with a {{microphone}}.']],2),
   CP('B. Sensor or no sensor? Circle.',[['mobile-phone','a phone',0],['spoon','a spoon',1],['television','a TV with a remote',0]],['sensor','no sensor']),
   BK(['sees','hears','feels']),
   F('C. Use the words in the box.',['A camera {{sees}}.','A microphone {{hears}}.','A touch sensor {{feels}}.'],1)),
  pg('Sensors Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about sensors, rules and input and output.',
   CH('A. Spot the mistake. True or false? Circle.',[['A microphone senses light.',1],['Dust can confuse a camera.',0],['A smoke alarm\'s output is a loud beep.',0],['Robots never make mistakes.',1],['A motion sensor notices movement.',0]],TF),
   NO('Rules for Robo the cleaner: If the floor is dirty, clean it. If Robo feels a bump, turn right. If the battery is low, go home to charge.'),
   F('B. What does Robo do?',['Robo bumps into a chair. It turns {{right}}.','The battery is low. Robo goes {{home}}.','The kitchen floor is dirty. Robo {{cleans}} it.'],1),
   WP('C. Work it out.',['A robot has 3 cameras and twice as many touch sensors. It has {{6}} touch sensors.']),
   WR('D. A robot must cross a road safely. Which 2 sensors does it need? Why?',[L])),
  pg('Topic Test: Sensors (1)','A grown-up reads the instructions and marks the test out of 20.','Check senses, sensors and their jobs.',
   SC(20,10,16),
   BK(['camera','microphone','touch sensor','heat sensor','light sensor']),
   F('1. Write the sensor. (5 marks)',['It sees: {{camera}}','It hears: {{microphone}}','It feels a push: {{touch sensor}}','It feels hot and cold: {{heat sensor}}','It notices dark and light: {{light sensor}}'],1),
   CP('2. Sensor or no sensor? Circle. (5 marks)',[['mobile-phone','a phone with face unlock',0],['broom','a broom',1],['light-bulb','a light that turns on at night',0],['books','a book',1],['television','a TV that obeys a remote',0]],['sensor','no sensor'])),
  pg('Topic Test: Sensors (2)','Add up your marks from both pages.','Check input and output, rules and sensor problems.',
   CH('3. Input or output? Circle. (4 marks)',[['A microphone hears a song.',0],['A robot waves its arm.',1],['A camera sees a ball.',0],['An alarm rings.',1]],IO),
   NO('Rules: If the robot sees a wall, turn left. If it hears a clap, stop.'),
   F('4. What does the robot do? (2 marks)',['A wall is ahead. The robot turns {{left}}.','Someone claps. The robot {{stops}}.'],1),
   WP('5. Solve. (2 marks)',['A robot has 2 cameras and 4 touch sensors. It has {{6}} sensors.','5 robots have 3 sensors each. That is {{15}} sensors.']),
   WR('6. Write one thing that can confuse a sensor. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Robots and Sensors','Keep this mat on your desk. Read the words together.','Know the words for robots and sensors.',
   CN(['robot','gear'],'<b>sensor</b>: a part that notices the world · <b>input</b>: what a sensor takes in · <b>output</b>: what a machine does · <b>rule</b>: if this, then that','Words'),
   CN(['camera','microphone','thermometer'],'<b>camera</b>: sees · <b>microphone</b>: hears · <b>touch sensor</b>: feels a push · <b>heat sensor</b>: hot and cold · <b>light sensor</b>: light and dark · <b>motion sensor</b>: movement','Sensors'),
   CY('How a robot works',[['eye','sense'],['thinking-face','think'],['right-arrow','act'],['repeat-button','again']]),
   CN(['eye','ear','hand-with-fingers-splayed'],'see · hear · touch · smell · taste','Our five senses'),
   BK(['sensor','camera','microphone','input','output','rule','if','then','robot','motion']))]);

 /* ---- Topic 7: Asking clear questions ---- */
 mo(61,'Clear Questions Get Clear Answers',
  CH('B. Clear or muddled? Circle.',[['Cats?',1],['What do cats like to eat?',0],['Tell me 2 facts about the Moon.',0],['Thing about the sky.',1],['How many days are in a week?',0]],CM),
  WR('C. Make this question clear: "Trains?"',[L,L]));
 mo(62,'Three Parts of a Question',
  CN(['red-question-mark','check-mark-button'],'A clear question says <b>what</b> you want (facts, a story, sums), the <b>topic</b>, and <b>how much</b> or <b>who it is for</b>.','Parts of a clear question'),
  NO('Question: Give me 5 easy sums about adding tens for a Grade 2 child.'),
  F('B. Find the parts.',['What do I want? {{sums}}','How many? {{5}}','What topic? adding {{tens}}','Who is it for? a Grade {{2}} child'],2),
  NO('Question: Write a short story about a brave kite.'),
  F('C. Find the parts.',['What do I want? a {{story}}','How long? {{short}}','What topic? a brave {{kite}}'],1));
 mo(63,'Pick the Clearer Question',
  CN(['speech-balloon','light-bulb'],'The clearer question usually has more <b>useful details</b>: a topic, a number, or who it is for.','Look for details'),
  CH('B. Circle the clearer question.',[['',['Animals.','Name 4 animals that live in the sea.'],1],['',['Tell me a riddle about a fruit.','Riddle.'],0],['',['Rain?','Why do we need rain? Answer in 2 sentences.'],1]]));
 mo(64,'Picture Prompts',
  CN(['framed-picture','speech-balloon'],'Look at a picture and ask: <b>What</b> is it? <b>Where</b> does it live? <b>What</b> does it eat? <b>How</b> does it move? Each question word gives a new question.','Questions from a picture'),
  BK(['legs','colour','make','home']),
  FP('B. Finish the question.',[['spider','How many {{legs}} does a spider have?'],['flamingo','What {{colour}} is a flamingo?'],['honeybee','What food do bees {{make}}?'],['rabbit','Where is a rabbit\'s {{home}}?']],2));
 mo(65,'Add a Detail',
  CN(['writing-hand','sparkles'],'A <b>detail</b> makes a question better. Add a <b>number</b> (3 facts), a <b>size</b> (short), a <b>reader</b> (for a Grade 2 child) or a <b>topic</b> (about camels).','Kinds of details'),
  CH('B. Which detail was added? Circle.',[['Tell me 3 facts about camels.',['a number','a reader'],0],['Write a short story.',['a size','a topic'],0],['Explain the Moon for a Grade 2 child.',['a reader','a number'],0],['Tell me a joke about tigers.',['a topic','a size'],0]]),
  WR('C. Add a detail to each question.',['Tell me a joke ______________________.','Make a quiz ______________________.']));
 mo(66,'Steps for a Good Prompt',
  CN(['thinking-face','check-mark-button'],'Before you ask, <b>read your question again</b>. Is the topic there? Is there a detail? Is it polite? If not, fix it first.','Read it again'),
  CH('B. Is this prompt ready? Circle yes or no.',[['Please tell me 3 facts about owls.',0],['Owls.',1],['Explain in 2 sentences why owls hunt at night.',0],['Tell me.',1]],YN),
  WR('C. Follow the steps. Write a prompt about the sea.',[L]));
 mo(67,'Polite and Clear',
  CN(['smiling-face','speech-balloon'],'Polite words like <b>please</b>, <b>thank you</b> and <b>can you</b> make a question kind. Being polite is good with people, and a good habit with machines too.','Polite words'),
  BK(['Please','Can','Thank']),
  F('B. Add a polite word.',['{{Please}} tell me a story about a duck.','{{Can}} you explain how rain forms?','{{Thank}} you for the answer.'],1),
  WR('C. Make it polite and clear: "Tell me stuff now!"',[L,L]));
 mo(68,'Question Puzzles',
  WP('B. More puzzles.',['Hina asked 4 questions on Monday and 6 on Tuesday. She asked {{10}} questions.','Each prompt had 3 details. 4 prompts had {{12}} details.','Omar wanted to know a place. His question started with {{Where}}.','A quiz had 20 questions. Zara answered 15. {{5}} are left.']),
  BK(['Who','What','When','Why']),
  F('C. Which question word?',['to ask about a person: {{Who}}','to ask about a time: {{When}}','to ask for a reason: {{Why}}','to ask about a thing: {{What}}'],2));
 mo(69,'Follow-up Questions',
  CN(['repeat-button','speech-balloon'],'A <b>follow-up question</b> is a second question about the same answer. It helps you understand more. Good follow-ups: "Why?", "Can you give an example?", "Can you say it more simply?"','Follow-up questions'),
  NO('Sana asked: "What do pandas eat?" The answer was: "Pandas eat bamboo."'),
  CH('B. Which is a good follow-up for Sana? Circle.',[['',['How much bamboo does a panda eat in a day?','What is a car?'],0],['',['What is your name?','Where do pandas live?'],1]]),
  WR('C. Write two follow-up questions for this answer: "Camels can live in the desert."',[L,L]));
 mo(70,'Write Your Own Prompts',
  CN(['writing-hand','check-mark-button'],'Remember: say <b>what</b> you want, the <b>topic</b>, <b>how much</b>, and <b>who it is for</b>. Add a polite word.','Prompt checklist'),
  WR('B. Write a clear prompt for each topic.',['The Moon: ________________________________?','Cricket: ________________________________?','My school: ________________________________?']),
  CH('C. Check one of your prompts. Circle yes or no.',[['It has a topic.',0],['It has a detail.',0],['It is polite.',0],['A grown-up checked it.',0]],YN));
 addPages(S,'Asking clear questions',[
  pg('Questions Warm-up ★','Start here if this topic is new. Ask each other questions at home.','Know that a clear question gets a better answer.',
   CN(['speech-balloon','red-question-mark'],'A <b>clear question</b> says what you want to know. Add a <b>detail</b> to make it better.','Clear questions'),
   CH('A. Circle the clearer question.',[['',['Dog?','What do dogs eat?'],1],['',['Tell me 2 facts about the sun.','Sun.'],0],['',['Where do fish live?','Fish?'],0]]),
   BK(['What','Where','Who']),
   F('B. Use the words in the box.',['{{Where}} do you live?','{{What}} is your name?','{{Who}} is your teacher?'],1),
   FP('C. Finish the question.',[['cow','What does a cow {{eat}}?'],['bird','Can a bird {{fly}}?']],2),
   DR('D. Draw something you want to ask about.',90)),
  pg('Questions Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about details, question words and follow-ups.',
   CH('A. Spot the mistake. True or false? Circle.',[['"Stuff?" is a clear question.',1],['Adding a number can make a question clearer.',0],['A follow-up question asks for more about an answer.',0],['"Why" asks about a place.',1],['Polite words are a good habit.',0]],TF),
   CH('B. Which question will get the best answer? Circle.',[['',['Tell me about Pakistan.','Name 3 big cities in Pakistan.','Pakistan?'],1],['',['Explain rain.','Rain stuff.','Explain in 3 short sentences why it rains.'],2]]),
   WR('C. Make this question clearer in two ways: "Tell me about birds."',[L,L]),
   WR('D. The answer was "Bees make honey." Write a good follow-up question.',[L])),
  pg('Topic Test: Clear Questions (1)','A grown-up reads the instructions and marks the test out of 20.','Check clear questions and details.',
   SC(20,10,16),
   CH('1. Clear or muddled? Circle. (4 marks)',[['Lions?',1],['Where do lions live?',0],['Tell me 3 facts about rivers.',0],['River thing.',1]],CM),
   NO('Question: Tell me 4 facts about owls for a Grade 2 child.'),
   F('2. Find the parts. (3 marks)',['How many? {{4}}','What topic? {{owls}}','Who is it for? a Grade {{2}} child'],1),
   CH('3. Circle the detail that makes the question better. (3 marks)',[['"Tell me a story." Add:',['about a lost kite','now'],0],['"Make a quiz." Add:',['on Grade 2 maths','please hurry'],0],['"Explain the Moon." Add:',['in 3 easy sentences','or not'],0]])),
  pg('Topic Test: Clear Questions (2)','Add up your marks from both pages.','Check question words, polite words and follow-ups.',
   BK(['Who','Where','When','Why']),
   F('4. Use the words in the box. (4 marks)',['{{Where}} do penguins live?','{{When}} does school start?','{{Who}} drives the bus?','{{Why}} do leaves fall?'],1),
   CH('5. Polite and clear, or rude or unclear? Circle. (2 marks)',[['Please tell me a fact about the sea.',0],['Answer now!',1]],['polite and clear','rude or unclear']),
   WP('6. Solve. (2 marks)',['Ali asked 3 questions a day for 5 days. He asked {{15}} questions.','A prompt asked for 10 facts. 7 came. {{3}} are missing.']),
   WR('7. Write a good follow-up question for: "Camels store fat in their humps." (2 marks)',[L]),
   HOW),
  pg('Word Mat: Asking Clear Questions','Keep this mat on your desk. Read the words together.','Know the words for asking clear questions.',
   CN(['speech-balloon','red-question-mark'],'<b>prompt</b>: the words we ask an AI · <b>topic</b>: what the question is about · <b>detail</b>: extra words that help · <b>follow-up</b>: a second question to learn more','Words'),
   CN(['red-question-mark'],'<b>Who</b>: person · <b>What</b>: thing · <b>Where</b>: place · <b>When</b>: time · <b>Why</b>: reason · <b>How</b>: way','Question words'),
   CY('Steps for a good prompt',[['thinking-face','think'],['open-book','topic'],['writing-hand','detail'],['check-mark-button','read again']]),
   CN(['smiling-face'],'please · thank you · can you','Polite words'),
   BK(['prompt','question','clear','muddled','topic','detail','follow-up','polite','answer','ask']))]);

 /* ---- Topic 8: Checking answers ---- */
 mo(71,'Stop and Check',
  CH('B. How can you check? Circle.',[['AI says 12 + 9 = 21.',['work it out','guess'],0],['AI says Quetta is in Balochistan.',['an atlas','a cartoon'],0],['AI says "freind" is how we spell friend.',['a dictionary','a game'],0]]),
  WR('C. Who at home can help you check?',[L]));
 mo(72,'Right or Wrong?',
  CN(['check-mark-button','cross-mark'],'To check, ask yourself: <b>Does this match what I know?</b> If it sounds strange, look it up or ask a grown-up.','Does it match?'),
  CH('B. More AI answers. Right or wrong? Circle.',[['AI says: A cow gives milk.',0],['AI says: 10 - 4 = 7.',1],['AI says: Fish can breathe in water.',0],['AI says: There are 10 months in a year.',1],['AI says: Ice is frozen water.',0]],RW),
  WR('C. Fix the wrong answers.',['10 - 4 = ______ &nbsp;&nbsp; There are ______ months in a year.']));
 mo(73,'Work It Out',
  CN(['abacus','writing-hand'],'To check a sum, <b>work it out</b> yourself. You can check a take away by <b>adding back</b>: 60 - 25 = 35, because 35 + 25 = 60.','Check a sum'),
  F('B. Write the right answer.',['AI says 23 + 14 = 37. Right answer: {{37}}','AI says 4 x 6 = 26. Right answer: {{24}}','AI says 80 - 45 = 45. Right answer: {{35}}','AI says 2 x 9 = 18. Right answer: {{18}}','AI says 56 + 30 = 76. Right answer: {{86}}','AI says 100 - 1 = 99. Right answer: {{99}}'],2),
  WP('C. Check by adding back.',['50 - 20 = 30, because 30 + 20 = {{50}}.','72 - 12 = 60, because 60 + {{12}} = 72.']),
  WR('D. Write a sum. Ask a friend to check it.',[L]));
 mo(74,'Where Would You Check?',
  CN(['books','globe-showing-asia-australia'],'<b>atlas</b>: places and maps · <b>dictionary</b>: spellings and meanings · <b>science book</b>: animals, plants and the body · <b>calendar</b>: days and dates · <b>teacher or parent</b>: anything','Places to check'),
  CH('B. Where would you check? Circle.',[['How many days are in March?',['calendar','atlas'],0],['What does "tiny" mean?',['dictionary','calendar'],0],['Where is the River Indus?',['atlas','dictionary'],0],['What do frogs eat?',['science book','calendar'],0]]),
  WR('C. Write one question and where you would check it.',[L,L]));
 mo(75,'Trusted or Not Sure?',
  CN(['shield','warning'],'<b>Trusted</b> sources are checked by experts, like a textbook, an encyclopedia or your teacher. A message from a <b>stranger</b> or a funny video may not be true. Ask a grown-up.','Trusted sources'),
  CH('B. More sources. Trusted or not sure? Circle.',[['a dictionary',0],['a rumour in the playground',1],['an atlas',0],['a pop-up advert',1],['the school librarian',0]],['trusted','not sure']),
  WR('C. Name two trusted sources in your home or school.',[L]));
 mo(76,'The Checking Steps',
  NO('AI said: "A spider is an insect." Faiza used the checking steps. Her science book says insects have 6 legs, but spiders have 8 legs.'),
  BK(['answer','book','match','insect']),
  F('B. Follow Faiza\'s steps.',['She read the AI {{answer}}.','She looked in her science {{book}}.','The two did not {{match}}.','A spider is not an {{insect}}.'],1),
  CH('C. True or false? Circle.',[['We compare the AI answer with a book.',0],['If AI sounds sure, it must be right.',1]],TF));
 mo(77,'Spot the Made-Up Fact',
  NO('AI answer about animals: The elephant is the largest land animal. Camels can go many days without water. Cows can fly over mountains.'),
  CH('B. True or made up? Circle.',[['The elephant is the largest land animal.',0],['Camels can go many days without water.',0],['Cows can fly over mountains.',1]],TM),
  NO('AI answer about our body: We have two eyes. Our heart pumps blood. We breathe with our ears.'),
  CH('C. True or made up? Circle.',[['We have two eyes.',0],['Our heart pumps blood.',0],['We breathe with our ears.',1]],TM));
 mo(78,'Checking Problems',
  CN(['check-mark-button','abacus'],'After you solve, <b>check</b>: does the answer make sense? Is it bigger or smaller than you expected?','Check your answer'),
  WP('B. More problems.',['AI said 7 + 8 = 16. The right answer is {{15}}.','Hamza checked 12 spellings. 9 were right. {{3}} were wrong.','AI said an insect has 8 legs. The book says {{6}} legs.','Bilal checked 5 facts each day for 4 days. He checked {{20}} facts.']),
  WR('C. Write a checking problem for a friend.',[L]));
 mo(79,'Sure or Check?',
  CN(['thinking-face','magnifying-glass-tilted-left'],'<b>Ideas</b> and <b>stories</b> are fine as they are, because they are made up on purpose. <b>Facts</b>, <b>numbers</b> and <b>dates</b> must be checked.','Ideas or facts'),
  CH('B. Idea or fact? Circle.',[['a name for a robot',0],['how far away the Moon is',1],['a poem about rain',0],['the capital of Pakistan',1]],['idea','fact']),
  WR('C. Which needs checking: a story about a dragon, or how many legs an ant has? Why?',[L]));
 mo(80,'My Checking Badge',
  CN(['sports-medal','check-mark-button'],'You earn your checking badge when you <b>stop</b>, <b>check</b> in a trusted place, and <b>fix</b> any mistake you find.','Badge rules'),
  CH('B. Badge check. Circle yes or no.',[['I checked 3 facts.',0],['I used a trusted source.',0],['I fixed a mistake if I found one.',0]],YN),
  WR('C. What was the most surprising thing you checked?',[L]));
 addPages(S,'Checking answers',[
  pg('Checking Warm-up ★','Start here if this topic is new. Check one fact together in a book.','Know that we check answers before we trust them.',
   CN(['magnifying-glass-tilted-left','open-book'],'AI can be <b>wrong</b>. We <b>check</b> in a book or ask a grown-up.','Stop and check'),
   CH('A. Right or wrong? Circle.',[['AI says: 2 + 2 = 4.',0],['AI says: A cat can fly.',1],['AI says: Grass is green.',0],['AI says: 5 + 1 = 7.',1]],RW),
   BK(['book','grown-up','check']),
   F('B. Use the words in the box.',['AI can be wrong, so we {{check}}.','We can look in a {{book}}.','We can ask a {{grown-up}}.'],1),
   CH('C. Who can help you check? Circle.',[['',['my teacher','a stranger online'],0],['',['a dictionary','a funny video'],0]]),
   DR('D. Draw yourself checking a fact in a book.',90)),
  pg('Checking Challenge ★★★','Read each question on your own first. A grown-up can help.','Reason about checking facts, sums and sources.',
   CH('A. Spot the mistake. True or false? Circle.',[['If AI sounds sure, it is always right.',1],['A story does not need checking.',0],['An atlas helps us check places.',0],['A forwarded message from a stranger is always true.',1],['We can check take away by adding back.',0]],TF),
   F('B. AI made mistakes. Write the right answers.',['AI says 38 + 25 = 53. Right: {{63}}','AI says 5 x 5 = 30. Right: {{25}}','AI says 90 - 36 = 64. Right: {{54}}','AI says a spider has 6 legs. Right: {{8}}'],2),
   NO('AI answer about Pakistan: Islamabad is the capital. The markhor is the national animal. The River Indus flows through Pakistan. Pakistan has a lake of orange juice.'),
   WR('C. Which fact is made up? How did you know?',[L,L]),
   WR('D. AI gave Sara a date in history for her homework. What should she do next?',[L])),
  pg('Topic Test: Checking (1)','A grown-up reads the instructions and marks the test out of 20.','Check right and wrong answers and sums.',
   SC(20,10,16),
   CH('1. AI said these. Right or wrong? Circle. (4 marks)',[['A week has 7 days.',0],['A spider is an insect.',1],['Water freezes when it is very cold.',0],['The Sun goes round the Earth.',1]],RW),
   F('2. Write the right answer. (4 marks)',['AI says 15 + 15 = 35. Right: {{30}}','AI says 3 x 4 = 12. Right: {{12}}','AI says 60 - 20 = 30. Right: {{40}}','AI says 45 + 10 = 65. Right: {{55}}'],2),
   WP('3. Check by adding back. (2 marks)',['40 - 15 = 25, because 25 + 15 = {{40}}.','90 - 30 = 60, because 60 + {{30}} = 90.'])),
  pg('Topic Test: Checking (2)','Add up your marks from both pages.','Check sources, made-up facts and checking steps.',
   CH('4. Where would you check? Circle. (4 marks)',[['Where is Gilgit?',['atlas','calendar'],0],['How do you spell "school"?',['dictionary','atlas'],0],['What do owls eat?',['science book','calendar'],0],['What day is 1 January?',['calendar','dictionary'],0]]),
   CH('5. Trusted or not sure? Circle. (3 marks)',[['a school textbook',0],['a message from a stranger',1],['your teacher',0]],['trusted','not sure']),
   CH('6. Idea or fact? Circle. (1 mark)',[['how many legs an ant has',1]],['idea','fact']),
   WR('7. Write the checking steps. (2 marks)',[L,L]),
   HOW),
  pg('Word Mat: Checking Answers','Keep this mat on your desk. Read the words together.','Know the words for checking answers.',
   CN(['magnifying-glass-tilted-left','check-mark-button'],'<b>check</b>: make sure it is right · <b>trusted</b>: checked by experts · <b>source</b>: where information comes from · <b>made-up</b>: not true','Words'),
   CY('The checking steps',[['speech-balloon','read'],['open-book','find'],['balance-scale','compare'],['woman-teacher','ask']]),
   CN(['books','world-map'],'<b>atlas</b>: places · <b>dictionary</b>: spellings and meanings · <b>science book</b>: facts · <b>calendar</b>: dates · <b>teacher</b>: anything','Where to check'),
   CN(['thinking-face'],'<b>Ideas</b> and <b>stories</b>: fine as they are · <b>Facts</b>, <b>numbers</b>, <b>dates</b>: check them','Remember'),
   BK(['check','right','wrong','trusted','source','atlas','dictionary','compare','made-up','fact']))]);
});
