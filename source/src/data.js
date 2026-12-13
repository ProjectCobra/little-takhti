/* ---------------- grades, subjects, resources ---------------- */
const GRADES=[
 {id:'nursery',name:'Nursery',short:'N',age:'Ages 4 to 5'},
 {id:'kg',name:'KG',short:'KG',age:'Ages 5 to 6'},
 {id:'g1',name:'Grade 1',short:'1',age:'Ages 6 to 7'},
 {id:'g2',name:'Grade 2',short:'2',age:'Ages 7 to 8'},
 {id:'g3',name:'Grade 3',short:'3',age:'Ages 8 to 9'},
 {id:'g4',name:'Grade 4',short:'4',age:'Ages 9 to 10',soon:1},
 {id:'g5',name:'Grade 5',short:'5',age:'Ages 10 to 11',soon:1}];
const GR=Object.fromEntries(GRADES.map(g=>[g.id,g]));
const LIVE=GRADES.filter(g=>!g.soon);
const KIND={
 english:{name:'English',sheet:['#2A74DD','#E2EDFD']},
 maths:{name:'Maths',sheet:['#E2711A','#FDEAD9']},
 science:{name:'Science',sheet:['#2E9E4F','#DDF3DF']},
 social:{name:'Social Studies',sheet:['#CC3672','#FBE1EB']},
 history:{name:'History',sheet:['#B5502C','#F9E5DB']},
 geography:{name:'Geography',sheet:['#0E7FB0','#DCEFF8']},
 gk:{name:'General Knowledge',sheet:['#0D9488','#D7F3EF']},
 urdu:{name:'Urdu',ur:'اردو',sheet:['#6447CC','#EBE6FB']},
 islamiat:{name:'Islamiat',sheet:['#0F7A5A','#DDF2EA']},
 computer:{name:'ICT',sheet:['#475569','#E5E9F0']},
 ai:{name:'AI',sheet:['#7C3AED','#EEE7FD']}};
const REFS={
 english:'Logic of English, Beowulf Grammar, IEW Structure and Style, Oxford',
 maths:'Singapore Maths, Dimensions Math, Beast Academy',
 science:'Real Science Odyssey, Evan-Moor Science, Pearson',
 history:'History Quest, BookShark History',
 geography:"Let's Go Geography, Evan-Moor Daily Geography",
 gk:'Evan-Moor and Real Science Odyssey early years',
 social:'Pakistan Single National Curriculum',
 urdu:'Nardban Urdu, Kashf Urdu',
 islamiat:'National Curriculum of Pakistan Islamiat, Grades 1 to 3',
 computer:'National Curriculum of Pakistan Computing',
 ai:'AI4K12 Five Big Ideas, MIT Day of AI, UNICEF Guidance on AI and Children'};
const ICON={
 english:'<path d="M3 5.5c3-1.3 6-1.3 9 .8 3-2.1 6-2.1 9-.8v13.5c-3-1.3-6-1.3-9 .8-3-2.1-6-2.1-9-.8z"/><path d="M12 6.3v13.4"/>',
 maths:'<path d="M7 4v6M4 7h6M14 7h6M5 15l4 4M9 15l-4 4M14 15.5h6M14 18.5h6"/>',
 science:'<path d="M9 3h6M10 3v6l-5.2 9.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9V3"/><path d="M7.6 15h8.8"/>',
 social:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 2.4-5 5-5s5 2 5 5M13.5 20c0-2.4 1.6-4 3.5-4s3.5 1.6 3.5 4"/>',
 history:'<path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18"/>',
 geography:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
 gk:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.9.7 1.5 1.6 1.5 2.6V17h4v-.5c0-1 .6-1.9 1.5-2.6A6 6 0 0 0 12 3z"/>',
 islamiat:'<path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.6A7 7 0 1 1 15.5 3.5z"/><path d="M17.5 8l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z"/>',
 computer:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 ai:'<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5M3 12v3M21 12v3"/>'};
const subIcon=(s)=>s.kind==='urdu'?'<span class="ur-t">ب</span>':`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[s.kind]}</svg>`;

const SUBJECTS=[
 {id:'english',kind:'english',grade:'g1',topics:['Alphabet','Vocabulary','-ing verbs']},
 {id:'maths',kind:'maths',grade:'g1',topics:['Numbers to 20','Number bonds','Addition','Subtraction','2 times table']},
 {id:'science',kind:'science',grade:'g1',topics:['Energy','Heat','Light','Sound']},
 {id:'social',kind:'social',grade:'g1',topics:['Family','Feelings','House rules']},
 {id:'urdu',kind:'urdu',grade:'g1',rtl:true,topics:['چھوٹی اشکال','شرارتی نو','مصوّتے','بصری الفاظ']}];
const ORDER=['english','maths','science','history','geography','social','gk','urdu','islamiat','computer','ai'];
/* English levels moved up one grade: Grade 1 English uses the former Grade 2 topics, Grade 2 the former Grade 3,
   and Grade 3 has new topics at Grade 4 level. The original Grade 1 English stays in Grade 1 as an English Warm-up. */
{const take=g=>{const a=[...((GRADE_DATA[g]||{}).english||[]),...((PLUS[g]||{}).english||[])];if(PLUS[g])delete PLUS[g].english;return a};
 const e2=take('g2'),e3=take('g3');
 GRADE_DATA.g1=GRADE_DATA.g1||{};GRADE_DATA.g1.english=e2;GRADE_DATA.g2.english=e3;GRADE_DATA.g3.english=G3_ENGLISH;
 /* Grade 1 Urdu follows Urdu ka Guldasta: Motia; the earlier Grade 1 Urdu stays as an Urdu Warm-up */
 if(typeof G1_URDU!=='undefined')GRADE_DATA.g1.urdu=G1_URDU;}
/* extra topics (PLUS): other grades join GRADE_DATA; Grade 1 extends its original subjects */
Object.entries(PLUS).forEach(([g,kinds])=>{if(g==='g1')return;GRADE_DATA[g]=GRADE_DATA[g]||{};Object.entries(kinds).forEach(([k,tps])=>{(GRADE_DATA[g][k]=GRADE_DATA[g][k]||[]).push(...tps)})});
Object.entries(GRADE_DATA).forEach(([g,subs])=>{
 Object.keys(subs).sort((a,b)=>ORDER.indexOf(a)-ORDER.indexOf(b)).forEach(kind=>{
  const id=g+'-'+kind,tps=subs[kind];
  SUBJECTS.push({id,kind,grade:g,rtl:kind==='urdu',topics:tps.map(t=>t.t)});
  PAGES[id]=tps.flatMap(t=>t.pages.map(p=>({...p,topic:t.t})));
  tps.forEach(t=>{if(t.en)UR_EN[t.t]=t.en});
  GUIDE[id]=tps.map(t=>t.g);
  PLAN[id]=tps.map((t,k)=>[t.t,['t'+(k+1)],t.g[0],t.g[2],t.story]);
 });
});
Object.entries(PLUS.g1||{}).forEach(([kind,tps])=>{const s=SUBJECTS.find(x=>x.grade==='g1'&&x.kind===kind);
 if(!s){const id='g1-'+kind;SUBJECTS.push({id,kind,grade:'g1',rtl:kind==='urdu',topics:tps.map(t=>t.t)});PAGES[id]=tps.flatMap(t=>t.pages.map(p=>({...p,topic:t.t})));GUIDE[id]=tps.map(t=>t.g);PLAN[id]=tps.map((t,k)=>[t.t,['t'+(k+1)],t.g[0],t.g[2],t.story]);tps.forEach(t=>{if(t.en)UR_EN[t.t]=t.en});return}
 tps.forEach(t=>{const k=s.topics.length;s.topics.push(t.t);if(PACK_T[s.id])PACK_T[s.id][k]=t.t;if(t.en)UR_EN[t.t]=t.en;
  PAGES[s.id].push(...t.pages.map(p=>({...p,topic:t.t})));(GUIDE[s.id]=GUIDE[s.id]||[]).push(t.g);PLAN[s.id].push([t.t,['t'+(k+1)],t.g[0],t.g[2],t.story])})});
SUBJECTS.forEach(s=>{s.name=KIND[s.kind].name;s.ur=KIND[s.kind].ur});
[['english','g1-english','English Warm-up'],['urdu','g1-urdu','Urdu Warm-up']].forEach(([wid,nid,nm])=>{const w=SUBJECTS.find(s=>s.id===wid),m=SUBJECTS.findIndex(s=>s.id===nid);if(w&&m>=0){w.name=nm;w.warm=true;const at=SUBJECTS.indexOf(w),g=SUBJECTS[m];SUBJECTS.splice(m,1);SUBJECTS.splice(at,1,g,w)}});
const SUB=Object.fromEntries(SUBJECTS.map(s=>[s.id,s]));
const subjectsOf=g=>SUBJECTS.filter(s=>s.grade===g&&!s.community);
const planSubjectsOf=g=>subjectsOf(g).filter(s=>!s.warm);

const RES=[];
SUBJECTS.forEach(s=>{
  const pages=PAGES[s.id],G=GR[s.grade].name;
  if(s.grade==='g1'&&SET_DESC[s.id])RES.push({id:s.id+'-set',sub:s.id,set:true,title:(s.rtl?'اردو دہرائی سیٹ':s.name+' Revision Set'),en:s.rtl?'Urdu Revision Set':'',topic:'Revision',pages:[0,1,2,3,4,5,6,7,8,9],desc:SET_DESC[s.id],obj:SET_OBJ[s.id],isNew:true});
  s.topics.forEach((t,k)=>{
    const idx=pages.map((p,i)=>p.topic===t?i:-1).filter(i=>i>=0);
    const name=s.rtl?t:(PACK_T[s.id]?PACK_T[s.id][k]:t);
    const first=pages[idx[0]],last=pages[idx[idx.length-1]];
    RES.push({id:s.id+'-t'+(k+1),sub:s.id,title:s.rtl?t+' کی مشق':name+' Practice',en:s.rtl?UR_EN[t]+' practice':'',topic:t,pages:idx,isNew:s.grade!=='g1',
      desc:s.rtl?`${idx.length} pages of ${G} Urdu practice on ${UR_EN[t].toLowerCase()} (${t}), with an answer key for every page.`
        :`${idx.length} pages of ${G} ${s.name} practice on ${t.toLowerCase()}, from "${first.title}" to "${last.title}". An answer key for every page is at the back.`,
      obj:[...new Set(idx.map(i=>pages[i].obj))]});
  });
});

/* blocks where more than one word bank answer would fit the sentence: kept on worksheets, left out of quizzes */
['A giraffe is {{taller}}','The {{tiny}} ant','{{First}}, boil the water','Turn {{left}} at the shop','آسمان {{نیلا}}','{{یہ}} میرا قلم','The cat is {{sleeping}}','Belief in {{Allah}}'].forEach(m=>SUBJECTS.forEach(s=>PAGES[s.id].forEach(p=>p.blocks.forEach(b=>{if(b.t==='fill'&&b.items.some(it=>it.includes(m)))b.nq=1}))));
const RID=Object.fromEntries(RES.map(r=>[r.id,r]));
/* every subject gets a final revision week so all subjects run to the same number of weeks */
const WEEKS_TARGET=Math.max(...SUBJECTS.filter(s=>!s.community).map(s=>(PLAN[s.id]||[]).length))+1;
const REV_STORY={
 english:["The Word Detective","Sara looked back at her English book and found her favourite words from every week: nouns, rhymes and new spellings. She made a word wall for the fridge. Ask: Which word from this term is your favourite?"],
 maths:["The Maths Fair","At the maths fair, each stall showed something the class had learnt: counting, shapes, money and time. Bilal won a prize for the fastest answers! Ask: What maths did you learn this term?"],
 science:["The Science Show","Hira's class held a science show. They showed plants, magnets, light and water. Parents asked lots of questions. Ask: Which experiment would you show?"],
 social:["The Class Scrapbook","Grade students made a scrapbook of everything they learnt about family, community and Pakistan. Ask: What would you add to the scrapbook?"],
 history:["The Time Machine","Daniyal pretended to travel in a time machine to every place he studied this term. He waved to ancient builders and great leaders. Ask: Where would you travel in a time machine?"],
 geography:["Around Pakistan","Zara drew a big map and marked every place she learnt about: mountains, rivers, cities and deserts. Ask: Which place would you like to visit?"],
 gk:["The Quiz Show","The class held a quiz show with questions from every topic. Everyone got stars for trying. Ask: What is one new fact you learnt?"],
 islamiat:["The Good Deeds Tree","The class made a paper tree. Each leaf had a good deed or lesson from Islamiat this term. Ask: Which lesson will you remember most?"],
 computer:["The Computer Showcase","Each child showed their best computer work: drawings, slides and safe internet posters. Ask: What computer skill are you proud of?"],
 ai:["The Robot Fair","The class held a robot fair. Each child showed a poster about AI: patterns, data, safe questions and fair robots. Ask: What is one AI rule you will always follow?"],
 urdu:["دہرائی کا دن","آج سب بچوں نے اپنی اردو کی کاپیاں دیکھیں اور اپنے پسندیدہ اسباق دوبارہ پڑھے۔ استانی نے سب کو شاباش دی۔ سوال: آپ کا پسندیدہ اردو سبق کون سا ہے؟"]};
/* every subject ends with a revision week (subjects can now have different numbers of topics) */
SUBJECTS.filter(s=>!s.community).forEach(s=>{const plan=PLAN[s.id];if(!plan||plan.length<2)return;
 const pages=[];s.topics.forEach(t=>{const i=PAGES[s.id].findIndex(p=>p.topic===t);if(i>=0)pages.push(i)});
 const ur=!!s.rtl,G=GR[s.grade].name;
 const r={id:s.id+'-rev',sub:s.id,set:true,rev:true,title:ur?'دہرائی سیٹ':s.name+' Revision Set',en:ur?'Urdu revision set':'',topic:'Revision',pages:pages.slice(0,10),
  desc:`${Math.min(10,pages.length)} pages of ${G} ${s.name} revision, one from each of the first ten topics, with an answer key for every page.`,obj:['Revise every topic from the term before a test.'],isNew:true};
 RES.push(r);RID[r.id]=r;
 const at=Math.min(10,plan.length);/* term 1 revision sits in week 11, after the first ten topics; later topics carry on from week 12 */
 plan.splice(at,0,[ur?'دہرائی':'Revision',['rev'],'Revise every topic from this term before the test.',['Do two pages of the revision set each day.','Check with the answer key together and redo mistakes the next day.'],REV_STORY[s.kind]||REV_STORY.gk]);
 (GUIDE[s.id]=GUIDE[s.id]||[]);
 if(ur&&typeof URW!=='undefined'&&URW[s.id])URW[s.id].splice(at,0,W('Revision',['Revise every Urdu topic from this term.','اس ٹرم کے تمام اردو اسباق کی دہرائی۔'],[['Do two pages of the revision set each day.','روزانہ دہرائی سیٹ کے دو صفحے کریں۔'],['Check with the answer key and redo mistakes.','جوابات کی کنجی سے چیک کریں اور غلطیاں دوبارہ کریں۔']],['Revision Day','Today everyone looked back at their Urdu notebooks and read their favourite lessons again. Ask: Which Urdu lesson is your favourite?']))});

/* term 2 revision (Sumbul, Nov 2026): two pages from each topic taught after the term 1 revision (weeks 12 to 16), placed in the week after them, before the winter break */
SUBJECTS.filter(s=>!s.community).forEach(s=>{const plan=PLAN[s.id];if(!plan||!RID[s.id+'-rev'])return;
 const t2=s.topics.slice(10,15);if(t2.length<2)return;
 const pages=[];t2.forEach(t=>{const idx=PAGES[s.id].map((p,i)=>p.topic===t?i:-1).filter(i=>i>=0);if(!idx.length)return;pages.push(idx[0]);if(idx.length>2)pages.push(idx[Math.floor(idx.length/2)])});
 if(pages.length<3)return;const ur=!!s.rtl,G=GR[s.grade].name;
 const r={id:s.id+'-rev2',sub:s.id,set:true,rev:true,title:ur?'دوسری ٹرم کی دہرائی':s.name+' Term 2 Revision Set',en:ur?'Urdu term 2 revision set':'',topic:ur?'دہرائی':'Revision',pages,
  desc:`${pages.length} pages of ${G} ${s.name} term 2 revision, two from each topic taught since the term 1 revision, with an answer key for every page.`,obj:['Revise every topic from term 2 before the end of term test.'],isNew:true};
 RES.push(r);RID[r.id]=r;
 const at=Math.min(plan.length,11+t2.length);
 plan.splice(at,0,[ur?'دوسری ٹرم کی دہرائی':'Term 2 revision',['rev2'],'Revise every topic from term 2 before the end of term test.',['Do two pages of the revision set each day.','Check with the answer key together and redo mistakes the next day.'],REV_STORY[s.kind]||REV_STORY.gk]);
 if(ur&&typeof URW!=='undefined'&&URW[s.id])URW[s.id].splice(at,0,W('Term 2 revision',['Revise every Urdu topic from term 2.','دوسری ٹرم کے تمام اردو اسباق کی دہرائی۔'],[['Do two pages of the revision set each day.','روزانہ دہرائی سیٹ کے دو صفحے کریں۔'],['Check with the answer key and redo mistakes.','جوابات کی کنجی سے چیک کریں اور غلطیاں دوبارہ کریں۔']],['Term 2 Revision Day','Everyone looked back at the Urdu lessons from term 2 and read their favourites again. Ask: Which new Urdu word did you learn this term?']));
});

/* handwriting practice sets: English on four lines, Urdu copy lines, Maths square grid. Kept out of the weekly plan and quizzes */
if(typeof WRITE!=='undefined'){UR_EN['خوش خطی']='Handwriting practice';
 [[WRITE,false],[WRITE_WARM,true]].forEach(([SET,warm])=>Object.entries(SET).forEach(([kind,byG])=>Object.entries(warm?{g1:byG}:byG).forEach(([g,pages])=>{
  let s=subjectsOf(g).find(x=>x.kind===kind&&!!x.warm===warm),suf='-write';if(!s&&warm){s=subjectsOf(g).find(x=>x.kind===kind&&!x.warm);suf='-write-warmup'}if(!s)return;const wu=suf!=='-write';const ur=!!s.rtl,topic=ur?'خوش خطی':'Writing practice',G=GR[g].name;
  const start=PAGES[s.id].length;PAGES[s.id].push(...pages.map(p=>({...p,topic})));
  const r={id:s.id+suf,sub:s.id,set:true,write:true,title:ur?'خوش خطی کی مشق':s.name+(wu?' Writing Warm-up':' Writing Practice'),en:ur?'Urdu handwriting practice':'',topic,pages:pages.map((_,i)=>start+i),
   desc:kind==='english'?`${pages.length} pages of ${G} English handwriting on four lines, like a school copy: trace, then write letters, words and sentences.`:kind==='urdu'?`${pages.length} pages of ${G} Urdu handwriting (khush khati) on copy lines: trace, then write letters, words and sentences.`:`${pages.length} pages of ${G} maths writing in a square-grid copy: write numbers, sums and tables neatly in boxes.`,
   obj:[...new Set(pages.map(p=>p.obj))],isNew:true};
  RES.push(r);RID[r.id]=r})))}

/* content depth (depth_*.js): runs last, so new pages go at the very end and no existing page number moves.
   DEPTH functions get helpers: P(sid,title) finds a page; more(sid,title,...blocks) adds blocks to it;
   addPages(sid,topic,pages) appends pages and adds them to that topic's pack;
   addPaper(sid,pages) makes the subject's Term 2 Practice Paper pack (shown with the term 2 revision week). */
if(typeof DEPTH!=='undefined'){const P=(sid,title)=>PAGES[sid].find(p=>p.title===title),
 more=(sid,title,...b)=>{const p=P(sid,title);if(p)p.blocks=p.blocks.concat(b);else console.warn('depth: no page',sid,title)},
 addPages=(sid,topic,pages)=>{const r=RES.find(x=>x.sub===sid&&!x.set&&x.topic===topic);if(!r){console.warn('depth: no pack',sid,topic);return}
  pages.forEach(p=>{PAGES[sid].push({...p,topic});r.pages.push(PAGES[sid].length-1)});
  r.desc=r.desc.replace(/^\d+ pages/,r.pages.length+' pages')};
 addPaper=(sid,pages)=>{const s=SUB[sid];if(!s||RID[sid+'-paper2'])return;const ur=!!s.rtl,G=GR[s.grade].name,start=PAGES[sid].length;
  pages.forEach(p=>PAGES[sid].push({...p,topic:ur?'امتحانی پرچہ':'Practice paper'}));
  const r={id:sid+'-paper2',sub:sid,set:true,rev:true,title:ur?'دوسری ٹرم کا امتحانی پرچہ':s.name+' Term 2 Practice Paper',en:ur?'Urdu term 2 practice paper':'',topic:ur?'امتحانی پرچہ':'Practice paper',
   pages:pages.map((_,i)=>start+i),desc:`A ${pages.length}-page ${G} ${s.name} term 2 practice paper with marks for every question and an answer key, to try before the end of term test.`,obj:['Practise for the end of term test under test conditions.'],isNew:true};
  RES.push(r);RID[r.id]=r;const e=(PLAN[sid]||[]).find(x=>x[1]&&x[1].includes('rev2'));if(e)e[1]=e[1].concat('paper2')};
 /* addTopic(sid,TP(...)): a whole new topic (weekly Classroom topics after the depth programme began), appended at the very end */
 addTopic=(sid,t)=>{const s=SUB[sid];if(!s){console.warn('depth: no subject',sid);return}const k=s.topics.length,start=PAGES[sid].length;s.topics.push(t.t);
  if(PACK_T[sid])PACK_T[sid][k]=t.t;if(t.en)UR_EN[t.t]=t.en;PAGES[sid].push(...t.pages.map(p=>({...p,topic:t.t})));(GUIDE[sid]=GUIDE[sid]||[]).push(t.g);
  (PLAN[sid]=PLAN[sid]||[]).push([t.t,['t'+(k+1)],t.g[0],t.g[2],t.story]);const idx=t.pages.map((_,i)=>start+i),G=GR[s.grade].name;
  const r={id:sid+'-t'+(k+1),sub:sid,title:s.rtl?t.t+' کی مشق':t.t+' Practice',en:s.rtl?(t.en||'')+' practice':'',topic:t.t,pages:idx,isNew:s.grade!=='g1',
   desc:s.rtl?`${idx.length} pages of ${G} Urdu practice on ${(t.en||'').toLowerCase()} (${t.t}), with an answer key for every page.`:`${idx.length} pages of ${G} ${s.name} practice on ${t.t.toLowerCase()}, from "${t.pages[0].title}" to "${t.pages[t.pages.length-1].title}". An answer key for every page is at the back.`,
   obj:[...new Set(t.pages.map(p=>p.obj))]};RES.push(r);RID[r.id]=r};
 DEPTH.forEach(f=>f({P,more,addPages,addPaper,addTopic}))}

/* 5-a-day morning sheets (daily.js, term plan Q1): one pack per grade per week, five pages (Monday to Friday), five quick questions a day.
   Runs after DEPTH so these pages sit at the very end of their subject. addDaily(sid,week,pages) makes pack <sid>-daily<week>, shown in that week's plan. */
if(typeof DAILY!=='undefined'){const addDaily=(sid,week,pages)=>{const s=SUB[sid];if(!s||RID[sid+'-daily'+week]){console.warn('daily: skip',sid,week);return}
  const G=GR[s.grade].name,start=PAGES[sid].length;pages.forEach(p=>PAGES[sid].push({...p,topic:'5-a-day'}));
  const r={id:sid+'-daily'+week,sub:sid,set:true,daily:true,week,title:'5-a-day: Week '+week,en:'',topic:'5-a-day',pages:pages.map((_,i)=>start+i),
   desc:`${pages.length} morning sheets of ${G} 5-a-day practice for Week ${week} (${WEEKS[week-1][1]}): five quick questions a day, Monday to Friday, from that week's Maths and English topics, with an answer key.`,
   obj:['Practise this week\'s Maths and English for five minutes every morning.'],isNew:true};
  RES.push(r);RID[r.id]=r;const e=(PLAN[sid]||[])[week-1];if(e)e[1]=e[1].concat('daily'+week)};
 DAILY.forEach(f=>f({addDaily}))}

/* fun practice packs (funpack.js, term plan Q2): colour by number, mosaics, cut and stick sorting, tracing strips, challenge cards.
   Runs after DAILY so these pages sit at the very end of their subject. addFun(sid,pages) makes pack <sid>-fun. */
if(typeof FUNP!=='undefined'){const addFun=(sid,pages)=>{const s=SUB[sid];if(!s||RID[sid+'-fun']){console.warn('fun: skip',sid);return}
  const G=GR[s.grade].name,start=PAGES[sid].length;pages.forEach(p=>PAGES[sid].push({...p,topic:'Fun pack'}));
  const r={id:sid+'-fun',sub:sid,set:true,fun:true,title:s.name+' Fun Pack',en:'',topic:'Fun pack',pages:pages.map((_,i)=>start+i),
   desc:`${pages.length} pages of ${G} ${s.name} fun practice: colour by number, mosaics, cut and stick sorting, tracing strips and challenge cards, with an answer key.`,
   obj:[...new Set(pages.map(p=>p.obj))],isNew:true};
  RES.push(r);RID[r.id]=r};
 FUNP.forEach(f=>f({addFun}))}

/* display posters (posters.js, term plan Q3): one A4 poster per topic, key facts and words, no answers.
   Runs after FUNP so these pages sit at the very end of their subject. addPosters(sid,pages) makes pack <sid>-posters. */
if(typeof POSTERS!=='undefined'){const addPosters=(sid,pages)=>{const s=SUB[sid];if(!s||RID[sid+'-posters']){console.warn('posters: skip',sid);return}
  const G=GR[s.grade].name,start=PAGES[sid].length,tp=s.rtl?'پوسٹر':'Posters';pages.forEach(p=>PAGES[sid].push({...p,topic:tp,poster:true}));
  const r={id:sid+'-posters',sub:sid,set:true,poster:true,title:s.rtl?'دیوار کے پوسٹر':s.name+' Topic Posters',en:s.rtl?'Urdu topic posters':'',topic:tp,pages:pages.map((_,i)=>start+i),
   desc:`${pages.length} A4 display posters for ${G} ${s.name}, one for each topic: the key facts, pictures and key words to put up at home or in class and read together.`,
   obj:['Remember the key facts and words of each topic.'],isNew:true};
  RES.push(r);RID[r.id]=r};
 POSTERS.forEach(f=>f({addPosters}))}

/* weekly topics after the depth programme (weekly.js, term plan "Weekly topics: Week 18"): whole new topics plus their depth pages.
   Runs after POSTERS so new pages sit at the very end of their subject and no page number moves. */
if(typeof WEEKLY!=='undefined'){
 const addTopic=(sid,t)=>{const s=SUB[sid];if(!s){console.warn('weekly: no subject',sid);return}const k=s.topics.length,start=PAGES[sid].length;s.topics.push(t.t);
  if(PACK_T[sid])PACK_T[sid][k]=t.t;if(t.en)UR_EN[t.t]=t.en;PAGES[sid].push(...t.pages.map(p=>({...p,topic:t.t})));(GUIDE[sid]=GUIDE[sid]||[]).push(t.g);
  (PLAN[sid]=PLAN[sid]||[]).push([t.t,['t'+(k+1)],t.g[0],t.g[2],t.story]);const idx=t.pages.map((_,i)=>start+i),G=GR[s.grade].name;
  const r={id:sid+'-t'+(k+1),sub:sid,title:s.rtl?t.t+' کی مشق':t.t+' Practice',en:s.rtl?(t.en||'')+' practice':'',topic:t.t,pages:idx,isNew:true,
   desc:s.rtl?`${idx.length} pages of ${G} Urdu practice on ${(t.en||'').toLowerCase()} (${t.t}), with an answer key for every page.`:`${idx.length} pages of ${G} ${s.name} practice on ${t.t.toLowerCase()}, from "${t.pages[0].title}" to "${t.pages[t.pages.length-1].title}". An answer key for every page is at the back.`,
   obj:[...new Set(t.pages.map(p=>p.obj))]};RES.push(r);RID[r.id]=r},
  addPages=(sid,topic,pages)=>{const r=RES.find(x=>x.sub===sid&&!x.set&&x.topic===topic);if(!r){console.warn('weekly: no pack',sid,topic);return}
  pages.forEach(p=>{PAGES[sid].push({...p,topic});r.pages.push(PAGES[sid].length-1)});r.desc=r.desc.replace(/^\d+ pages/,r.pages.length+' pages')};
 WEEKLY.forEach(f=>f({addTopic,addPages}))}

/* subject colour classes for every subject id */
(function(){let css='';SUBJECTS.forEach(s=>{const k=KIND[s.kind].sheet;css+=`.s-${s.id}{--sc:var(--k-${s.kind});--st:var(--k-${s.kind}-t)}.sheet.s-${s.id}{--pc:${k[0]};--pt:${k[1]}}`});
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)})();
