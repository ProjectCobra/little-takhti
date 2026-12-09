# Little Takhti: brief for Claude agents

Little Takhti (littletakhti.com) is Sumbul's free website of printable worksheets, quiz games, parent guides and games for children in Pakistan, Nursery to Grade 3. Subjects: English, Urdu, Maths, Science, Geography, Computer, Islamiat and more. Audience: parents and teachers, mostly at British-curriculum schools (LGS, Beaconhouse, City School, Aitchison).

## Rules from Sumbul (always follow)

1. **Never deploy without asking.** Netlify publishes the `main` branch. Work and push on `dev` only. Merge `dev` into `main` only after Sumbul says "deploy" in the current conversation.
2. **Religious content** (Islamiat, Quran verses, Hadith, duas, Hamd, Naat): use only material from authenticated course books, quoted exactly. If unsure, leave it out and ask.
3. **Content policy**: only educational, age-appropriate material. Nothing indecent.
4. **Writing style**: plain, warm, short. No em-dashes, no AI-sounding phrasing. Messages to Sumbul are brief and conversational.
5. **Pushing to GitHub on `dev` is fine without asking.** End commit messages with the attribution lines your session gives you.

## Repo layout

- `site/`: the finished website Netlify serves (publish dir `site`, no build command). Includes `site/pdf` (one PDF per worksheet pack) and `site/thumbs`.
- `source/src/`: all code and content.
  - `build.py` builds the single-page app; `seo.py` writes the per-worksheet Google pages, sitemap, `build.json`, `_headers`, `_redirects`.
  - Content files: `g1.js`, `grades.js`, `english_plus.js`, `english_g3.js`, `urdu_g1.js`, `plus_*.js`, `writing.js` (handwriting practice), `quizbank.js`, `xq_more.js` (extra quiz questions).
  - `render.js` + `sheet.css` render A4 worksheets; `app.js` routes and quizzes; `fun.js` games; `powerups.js`; `family.js`; `help.js` (help, share, curriculum map, stats).
- `source/tools/`: build and test scripts (below).
- `source/firebase/`: Firestore and Storage rules (already published by Sumbul).
- `admin/`: separate admin site (littletakhti-admin.netlify.app), Google sign-in, admin email sumbulaftab@gmail.com only.
- `source/deploys.json`: deploy log shown in the admin panel. Add an entry on each deploy.

## Build and test

```bash
bash source/tools/setup.sh                       # once per session: playwright, pillow, local fonts
bash source/tools/build.sh                       # rebuild site/ (keeps existing PDFs)
bash source/tools/build.sh --pdf                 # also regenerate all worksheet PDFs (slow, ~15 min)
ONLY=g2-maths bash source/tools/build.sh --pdf   # regenerate only matching PDFs
python3 source/tools/render_sheets.py check      # every worksheet page fits above the footer (exit 1 if not)
python3 source/tools/render_sheets.py zoom       # refit per-page zoom after changing page content
python3 source/tools/render_sheets.py sheets g1-english-2,g1-english-3   # PNG previews in source/tools/out/sheets
python3 source/tools/test_site.py                # crawl desktop and phone widths + check every quiz (exit 1 on problems)
```

Before pushing a content change: run `zoom` (if pages changed), `check`, rebuild PDFs for the changed subject, `build.sh`, then `test_site.py`. Look at a PNG preview of any new page before sending it to Sumbul.

New worksheet packs need their Google page: `build.sh` runs `tools/gen_seo.py`, which adds new packs to `source/seo/data.json` and makes thumbnails from their PDFs.

## Content decisions already made

- Page IDs are `subject-n` (1-based page number), packs are `subject-tN` (topic N), e.g. `g2-english-t3`. Grade 1 ids are mixed: `g1-english` and `g1-urdu` are the main Grade 1 English and Urdu, `english` and `urdu` are their Warm-ups, and `maths` is the main Grade 1 Maths (its old writing set is `maths-write-warmup`).
- **English is one level up**: Grade 1 English uses former Grade 2 work, Grade 2 former Grade 3, Grade 3 is written at Grade 4 level. The old Grade 1 English is "English Warm-up" (kept out of the weekly plan).
- **Grade 1 Urdu follows Urdu ka Guldasta: Motia (OUP, Class 1)**, in its lesson order, with original exercises (not copied). Old Grade 1 Urdu is "Urdu Warm-up".
- **Grade 1 Maths follows the common international Year 1 / Grade 1 sequence** (Sumbul, Nov 2026): the topics shared by Oxford (International Primary Maths), Pearson, Heinemann and New Syllabus Mathematics. Use the order in `source/term-plan.md` (Grade 1 Maths sequence). When Sumbul shares the Shapes Mathematics Book 1 contents page, line the order up with it.
- **School references**: `source/references/` holds notes on real classwork Sumbul shares (e.g. `lgs-grade1.md`). Read the matching file before writing material for that grade and subject, and match its topics and level.
- **Ten pages per worksheet pack** (Sumbul, Nov 2026): every new topic gets 10 pages. Older packs have 3 and have not been expanded yet.
- **Content depth** (Sumbul, 26 Nov 2026, benchmark Twinkl numeracy for breadth, never copy their content): pages must be well filled, not mostly empty. `python3 source/tools/render_sheets.py fill` writes `source/fill-report.md`: every page should use 0.75 or more of its body at zoom 1 (in Nov 2026 the median was 0.34). Every topic also gets: a **Warm-up ★** page (easier, more support), a **Challenge ★★★** page (true or false, spot the mistake, reasoning, puzzles), a 2-page **Topic Test** (marks per question, score box with star bands, a "How did I do?" line) and a **Word Mat** (key words, facts, a picture or number line). Put this work in `source/src/depth_<grade>.js` (already created and loaded just before data.js in build.py; `depth.js` defines DEPTH) as `DEPTH.push(({more,addPages})=>{...})`: `more(sid,pageTitle,...blocks)` tops up an existing page, `addPages(sid,topic,[pg(...)])` appends new pages to that topic's pack, `addPaper(sid,[pg(...)])` makes the subject's Term 2 Practice Paper (**10 pages, ten sheets of content, never fewer** (Sumbul, 26 Nov 2026, said more than once): marks on every question, total and star bands on page 1, every page 0.75 full, covers every term 2 topic with one or two pages each plus a mixed reasoning page, the "How did I do?" line on page 10, PDF id `<sid>-paper2`; a paper must be the last pages of its subject so lengthening it moves no other page numbers). Never insert pages in the middle of a subject or reorder pages: page numbers must not move. After a depth batch: `zoom`, `check` (answer keys must fit too), `fill`, PDFs for the changed subject, `build.sh`, `test_site.py`. Batches are listed in `source/term-plan.md`, "Content depth programme".
- **5-a-day morning sheets** (term plan Q1): `source/tools/gen_daily.py` writes `source/src/daily.js` (edit the generator, not daily.js). `DAILY.push(({addDaily})=>...)` runs after all DEPTH hooks, so these pages are the last pages of the grade's Maths subject; if a new topic is later added to that Maths subject the 5-a-day pages move back, so run `zoom` and rebuild that subject's PDFs. Packs are `<maths sid>-daily<week>`.
- **Richer worksheets** (Sumbul, Nov 2026): new topics should mix pictures, word problems and concept explanations, not only fill in the blanks. Helpers in `grades.js`: `FP` (picture cards with a blank), `CP` (picture choice), `WP` (word problems), `CN` (big idea box with pictures), `CY` (life cycle or sequence strip, optional size per step), and `{t:"map",rows:["icon:Label|..."]}` for a grid map with compass labels. Pictures are Fluent Emoji SVGs in `source/img` (fetch more from github.com/microsoft/fluentui-emoji, Color variant, saved as lowercase-hyphen names; don't overwrite existing files).
- **Benchmark**: Little Takhti Grade N ≈ Cambridge Primary Stage N+1 ≈ UK Year N+1 (Grade 1 = age 6 to 7 = Aitchison K2).
- **Handwriting practice** (`writing.js`): English on red, blue, blue, red four lines with a gap between sets; Urdu on plain ruled lines with a margin on the right; Maths on a square grid. English sets include words, sentences and stories.
- **Site structure** (Nov 2026 UX pass, `ux.js`): menu is Home, This week, Play, Parents. Grade is asked once on the first visit, then shown as "Grade 1 · Change grade". The resource page is the topic page (worksheets, quiz, parent guide, PowerUps, handwriting, week). Subject pages list topics in teaching order. Warm-ups are a level switch inside English and Urdu. Kids' Play area (`#kids`) links quizzes, games, PowerUps, stickers and stories. The host's floating Netlify badge is hidden; the footer keeps the credit.
- **Colours** (Nov 2026): brand palette layer at the end of `site.css`. Deep green #123B28 for text and banners, yellow #FFD93B for main buttons and selected states, green #1F7A4C for links and secondary buttons. Subject colours have 4.5:1 contrast with white. Check contrast before adding colours.
- **Read aloud**: British or American English voice for every subject except Urdu.

## Brand (Sumbul, Nov 2026: keep the same everywhere)

- **Logo**: exactly the header logo in `source/src/build.py` (also `source/src/favicon.svg` and `logo_mark.svg`): deep green #123B28 rounded square, yellow #FFD93B takhti with a hanger tab, a green hole dot in the tab, a green smile and a green dot below the smile. Never draw it without the two dots. Use these files; do not redraw it.
- **Colours**: #123B28 deep green, #FFD93B yellow, #1F7A4C green, cream #FFFBEA / #FFF3D1.
- **Takhti character**: the 3D cream-face Takhti from `source/tools/video2/assets/glow/tk-*.webp`. Same character in videos, banners, thumbnails and posts.
- Applies to the site, app icons and splash (`app/assets`), YouTube (profile, banner, watermark), video end cards and social posts.

## Learning songs

- Song intros say "Hello friends, it's learning time!", never "Takhti time": Flow Music mispronounces Takhti (Sumbul, Nov 2026).
- All text in a video, reel, thumbnail or post must sit fully inside its card, chip or box with proper padding on every side (Sumbul, 26 Nov 2026). Widen the container (or shorten or wrap the text) when needed, and check preview frames for this before rendering.
- Every song video gets its own setting, matched to the topic where it fits (Sumbul, Nov 2026): never the same background as the previous song. Set `"scene_bg": "<name>"` in the lesson spec (uses `source/tools/video2/assets/glow/bg-<name>.webp`, 1920x1080; `"bg_fx": {"rays": false, "fireflies": false}` for scenes where forest light rays and fireflies look wrong, such as a beach or classroom), pass the same name to `source/video/thumbs/song_thumb.py`, and write the setting in the `source/video/plan.md` log line. Add new backgrounds there in the same soft 3D cartoon style as `bg-garden.webp`; never overwrite one.

## Instagram

- Brand colours: green #123B28, yellow #FFD93B, mid green #2F8F55, cream #FFFBEA. Fonts: Baloo 2 (headings), Lexend (body), Noto Nastaliq Urdu. Tagline: ننھے قدم، اونچی اڑان.
- Carousels are 1080 × 1350, 4 slides. Covers alternate between posts (last post started green, next starts yellow, and so on). Slides inside a post alternate green and yellow.
- Captions: short, casual, an emoji or two, the link littletakhti.com (link in bio), 6 to 8 hashtags including #LittleTakhti #PakistaniParents.
- Design canvas with posts 1 to 4: https://claude.ai/artifact/JBvUkNZTQNYRM8sfEJLZnZ
- Carousels are posted through the Buffer connector (Instagram channel "littletakhti", type post, alt text on every image). The daily song task posts them right away without asking Sumbul once they pass the fact check, saves the PNGs under `social/<date>-<slug>/` on `videos`, and logs each post in `source/social-log.md`. Reels, YouTube videos and Shorts still wait for her "post".

## Weekly Grade 1 topics from Classroom

Every Saturday a scheduled run reads the class's Google Classroom (Grade I (2026 - 2027) Green, signed in as sumbulaftab@gmail.com in the Claude app's built-in browser) and builds that week's new 10-page Grade 1 topics (English, Maths, Science, Social Studies, Urdu) from the concepts taught. These replace the planned Grade 1 topics; the content builder only does Grade 1 ICT and AI, plus fallbacks for subjects with no class work that week.
- Read the Stream and Classwork for posts since the last entry in `source/classroom-log.md`. Attachments are mostly scanned PDFs or photos in Drive: read them by screenshot.
- Write original exercises on the same concepts (never copy school sheets, names or photos). Put them in `source/src/classroom_g1.js` (or extend `plus_g.js` / `references/lgs-grade1.md`). English uses `addPlus("english",{g2:[...]})`, which lands in Grade 1 English.
- Never use the names of children written at the top of class worksheets (e.g. Ayesha, Manha) anywhere on the site. Teacher names and words from class lists are fine.
- Skip Islamiat and anything religious unless it comes from an authenticated course book. Skip announcements (stationery, dress-up days).
- Test, push to `dev`, add a line to `source/classroom-log.md`. Monday's deploy check asks Sumbul before anything goes live.
