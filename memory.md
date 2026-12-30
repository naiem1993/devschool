# DevSchool Content Memory (`memory.md`)

> **Read this file completely before writing or editing ANY lesson batch.**
> This is the single source of truth for DevSchool's voice, tone, anti-AI rules, formatting contract, and W3Schools-ordered course progress. Any future writer or AI session MUST follow this exactly so every lesson feels written by the same human author.

---

## 1. Who Is Writing? (Voice & Persona)

Write like a **sharp, friendly senior developer sitting beside the learner**, opening a browser tab and showing one small thing at a time — never like a textbook, never like a corporate blog, never like an AI assistant.

### Bangla (`bn`) Voice
- Address the reader as **"তুমি"** (warm, encouraging, peer-to-peer — like a good mentor/ভাই).
- Use **natural, spoken-meets-clean Bangla** that Bangladeshi & West Bengal students and devs actually read happily.
- Keep standard technical words in English/natural Bangla script where devs really use them (`browser`, `tag`, `attribute`, `file`, `reload`, `VS Code`, `<!DOCTYPE html>`) instead of forced dictionary words nobody says in real life.
- Use **relatable everyday examples**: খাতা-কলম, নোটিশ বোর্ড, রেস্টুরেন্টের মেনু, টিফিন বক্সের ভেতর বক্স, চায়ের দোকানের অর্ডার, Windows-এর `.txt` ফাইল ঝামেলা — never `foo`/`bar`.
- Short paragraphs (1–3 lines max). Fast to scan on a phone screen.

### English (`en`) Voice
- **DO NOT literally translate the Bangla version.** Write the English version fresh as a native, crisp, slightly witty web developer explaining the same concept to a sharp beginner or curious dev.
- Bangla and English share the **same topic, same learning outcome, and same quiz concepts**, **NOT** identical sentences or analogies. Pick whatever phrasing and example hits hardest in each language.
- Direct, warm, zero fluff. Short sentences mixed with occasional punchy one-liners.

---

## 2. Hard Anti-AI Rules (Never Violate)

If a sentence sounds like it came out of a generic chatbot, **delete it and rewrite it**.

**Banned phrases & patterns (EN):**
- "In today's fast-paced digital world...", "Ever wondered how...?", "Let's dive in!", "Let's explore...", "In conclusion...", "To sum up...", "It's important to note that...", "Mastering X is essential...", "Welcome to the exciting world of...", "Whether you're a beginner or an experienced developer...", "Game-changer", "Unlock the power of...", "Seamless", "Robust", "Delve", "Tapestry".
- Formulaic ending blocks like "Key Takeaways" or "Summary" on every single lesson.
- Overusing em-dashes (—) in every sentence.

**Banned phrases & patterns (BN):**
- "আজকের আধুনিক ডিজিটাল যুগে...", "আসুন জেনে নেওয়া যাক...", "এই অধ্যায়ে আমরা বিস্তারিতভাবে আলোচনা করবো...", "পরিশেষে বলা যায়...", "অত্যন্ত গুরুত্বপূর্ণ ভূমিকা পালন করে...", "চলুন শুরু করা যাক আমাদের যাত্রা..."।
- Robotic dictionary translations of English idioms.
- Repeating the same opening line across consecutive lessons.

**Quality Checks Before Saving Any Lesson:**
1. Does the reader see or do something useful in the **first 20 seconds**?
2. Is there at least **one runnable `TryIt` snippet** that is fun to tweak (not just a dead wall of text)?
3. Did we warn about at least **one real mistake** beginners actually make (`[[warn]]` or `[[tip]]`)?
4. Do the Bangla and English versions **each read naturally on their own**?
5. Would a student actually enjoy reading this on their phone at 11 PM without getting sleepy?

---

## 3. Exact Technical Formatting Contract

These rules come directly from `components/LessonContent.tsx`, `components/CalloutBox.tsx`, `lib/quiz-data.ts`, and `app/[locale]/(site)/tutorials/[slug]/[chapter]/page.tsx`:

1. **NO `# H1` heading at the top of `contentBn` / `contentEn`.**
   The page template already renders `<h1>{chapter.title}</h1>`. Start directly with your opening paragraph, and use `##` / `###` for sections inside the lesson.
2. **Leave `codeExampleBn` / `codeExampleEn` as `null`.**
   The page template renders `codeExample` as an extra `<TryIt>` box at the very bottom. Instead, embed runnable examples inline with fenced blocks (` ```html `, ` ```css `, ` ```js `, ` ```javascript `) — `LessonContent` automatically turns them into interactive `<TryIt>` editors right where the reader needs them!
3. **Supported callout & toggle markers** (Markdown works inside them):
   - `[[note]] ... [[/note]]` — yellow W3Schools-style note box (quick facts, context)
   - `[[tip]] ... [[/tip]]` — green tip box (shortcuts, pro habits)
   - `[[warn]] ... [[/warn]]` — red warning box (real beginner traps & subtle bugs)
   - `[[important]] ... [[/important]]` — blue box (must-know rules)
   - `[[solution]] ... [[/solution]]` — collapsible `<details>` solution toggle (for Projects, Exercises, Code Challenges)
4. **Quizzes:**
   - Place `[[quiz]]` once near the bottom of the lesson content (both `bn` and `en`).
   - All `quizzes` entries for that chapter with `orderIndex: 1` appear inside that single interactive quiz card.
   - Aim for **2 sharp questions per lesson** that test actual understanding (not lazy trivia). Always write clear `explanationBn` and `explanationEn`.
5. **Tables:** GitHub-Flavored Markdown tables (`remark-gfm`) are supported and great for quick cheat-sheets. Keep tables narrow (2–3 columns) so they look clean on mobile.
6. **Search-Friendly Without Robot Stuffing (SEO):**
   - **First 1–2 sentences matter most:** `extractMetaDescription` pulls the opening prose for `<meta name="description">`, `og:description`, and `TechArticle` JSON-LD. Answer the core topic directly and naturally right away (including the real topic phrase in BN/EN) so Google snippets hook human readers.
   - **Intent-driven `<h2>` subheadings:** Write subheadings that mirror what real learners/devs actually search (e.g., *"HTML-এ রঙ লেখার ৪ উপায়: HEX, RGB, HSL"*, *"How to link an external CSS file"*), never vague poetic headers.
   - **Never skip heading levels:** Page template renders `<h1>`, so use `<h2>` and `<h3>` cleanly. Use compact comparison tables for rich-snippet clarity, and descriptive link text (never *"click here"*).
7. **Slugs & Order:**
   - Canonical Tutorial slug: `'html'`.
   - Every `ChapterGroup` and `Chapter` must have **both** `titleBn` and `titleEn` non-empty (so `/bn` and `/en` never 404).
   - `sortOrder` is strictly ascending across the entire HTML tutorial (`1, 2, 3, ...`) so Previous / Next buttons flow smoothly in exact W3Schools order.
   - Write in **batches of 5 lessons** (`content/html-w3/batch-XX.ts`), keeping each batch type-safe and idempotent.

---

## 4. File Structure & Seeding

```text
content/html-w3/
  types.ts          # Shared TypeScript interfaces (incl. HtmlPracticeDef & HtmlSubLessonDef)
  groups.ts         # 5 W3Schools ChapterGroups
  projects.ts       # HTML Project I & Project II (single-page builds)
  practice-*.ts     # Tailored Exercises + Code Challenges per nested chapter
  sublessons.ts     # Generates [Topic, Exercises, Code Challenge] for nested chapters
  batch-01.ts ...   # Core W3Schools lessons (5 per batch)
  index.ts          # Combines groups, batches, projects & practice specs
scripts/seed-html-w3.ts
```

**Sidebar & Sub-Lesson Rule (W3Schools match):**
- `home`, `editors`, `project-1`, `project-2` stay **single-page** (no dropdown chevron in sidebar).
- Every concept chapter has **3 nested sub-lessons** rendered with a sidebar dropdown chevron:
  1. `{shortTitle}` (canonical `/tutorials/html/{chapter}`)
  2. `Exercises` (`/tutorials/html/{chapter}/exercises`) — interactive TryIt drill + practice `[[quiz]]`
  3. `Code Challenge` (`/tutorials/html/{chapter}/code-challenge`) — hands-on build brief + `[[solution]]`
- Add matching `HtmlPracticeDef` entries whenever adding a new batch (`practice-b8-12.ts` or inline `practice:` on each chapter).

**Push to live Supabase DB (zero PC terminal needed — 1 tap from phone OR CLI):**
1. **Option A (From Admin Panel — recommended):** Push to GitHub → Vercel auto-deploys → open `/admin/tutorials` → tap **`Sync HTML (N)`** (check *"Clean old/test HTML chapters"* on first run, verify PIN). Immediately updates Supabase and clears live cache.
2. **Option B (CLI):**
```bash
npm run seed:html:w3            # Add/update chapters & sub-lessons from content/html-w3/
npm run seed:html:w3 -- --clean # Same + delete old/test chapters & groups inside 'html'
```
- Upserts Tutorial (`slug: 'html'`, `isPublished: true`)
- Upserts all 5 `ChapterGroup`s
- Upserts every `Chapter` and its nested `Lesson`s (`[Topic, Exercises, Code Challenge]`)
- Safely replaces `QuizQuestion`s + `QuizOption`s so re-running never creates duplicates.

---

## 5. W3Schools HTML Serial Checklist (Progress Tracker)

Write **5 lessons per batch**. Mark `[x]` as each batch is finished.

### Group 1: HTML Tutorial (`html-tutorial`) — 39 lessons
- [x] **01.** `home` — HTML Home *(Batch 1)*
- [x] **02.** `introduction` — HTML Introduction *(Batch 1)*
- [x] **03.** `editors` — HTML Editors *(Batch 1)*
- [x] **04.** `basic` — HTML Basic *(Batch 1)*
- [x] **05.** `elements` — HTML Elements *(Batch 1)*
- [x] **06.** `attributes` — HTML Attributes *(Batch 2)*
- [x] **07.** `headings` — HTML Headings *(Batch 2)*
- [x] **08.** `paragraphs` — HTML Paragraphs *(Batch 2)*
- [x] **09.** `styles` — HTML Styles *(Batch 2)*
- [x] **Bonus:** `project-1` — HTML Project I *(after Styles)*
- [x] **10.** `formatting` — HTML Formatting *(Batch 2)*
- [x] **11.** `quotations` — HTML Quotations *(Batch 3)*
- [x] **12.** `comments` — HTML Comments *(Batch 3)*
- [x] **13.** `colors` — HTML Colors *(Batch 3)*
- [x] **14.** `css` — HTML CSS *(Batch 3)*
- [x] **Bonus:** `project-2` — HTML Project II *(after CSS)*
- [x] **15.** `links` — HTML Links *(Batch 3)*
- [x] **16.** `images` — HTML Images *(Batch 4)*
- [x] **17.** `favicon` — HTML Favicon *(Batch 4)*
- [x] **18.** `page-title` — HTML Page Title *(Batch 4)*
- [x] **19.** `tables` — HTML Tables *(Batch 4)*
- [x] **20.** `lists` — HTML Lists *(Batch 4)*
- [x] **21.** `block-inline` — HTML Block & Inline *(Batch 5)*
- [x] **22.** `div` — HTML Div *(Batch 5)*
- [x] **23.** `classes` — HTML Classes *(Batch 5)*
- [x] **24.** `id` — HTML Id *(Batch 5)*
- [x] **25.** `iframes` — HTML Iframes *(Batch 5)*
- [x] **26.** `javascript` — HTML JavaScript *(Batch 6)*
- [x] **27.** `file-paths` — HTML File Paths *(Batch 6)*
- [x] **28.** `head` — HTML Head *(Batch 6)*
- [x] **29.** `layout` — HTML Layout *(Batch 6)*
- [x] **30.** `responsive` — HTML Responsive *(Batch 6)*
- [x] **31.** `computercode` — HTML Computercode *(Batch 7)*
- [x] **32.** `semantics` — HTML Semantics *(Batch 7)*
- [x] **33.** `style-guide` — HTML Style Guide *(Batch 7)*
- [x] **34.** `entities` — HTML Entities *(Batch 7)*
- [x] **35.** `symbols` — HTML Symbols *(Batch 7)*
- [x] **36.** `emojis` — HTML Emojis *(Batch 8)*
- [x] **37.** `charsets` — HTML Charsets *(Batch 8)*
- [x] **38.** `url-encode` — HTML URL Encode *(Batch 8)*
- [x] **39.** `vs-xhtml` — HTML vs. XHTML *(Batch 8)*

### Group 2: HTML Forms (`html-forms`) — 6 lessons
- [x] **40.** `forms` — HTML Forms *(Batch 8)*
- [x] **41.** `form-attributes` — HTML Form Attributes *(Batch 9)*
- [x] **42.** `form-elements` — HTML Form Elements *(Batch 9)*
- [x] **43.** `input-types` — HTML Input Types *(Batch 9)*
- [x] **44.** `input-attributes` — HTML Input Attributes *(Batch 9)*
- [x] **45.** `input-form-attributes` — HTML Input Form Attributes *(Batch 9)*

### Group 3: HTML Graphics (`html-graphics`) — 2 lessons
- [x] **46.** `canvas` — HTML Canvas *(Batch 10)*
- [x] **47.** `svg` — HTML SVG *(Batch 10)*

### Group 4: HTML Media (`html-media`) — 5 lessons
- [x] **48.** `media` — HTML Media *(Batch 10)*
- [x] **49.** `video` — HTML Video *(Batch 10)*
- [x] **50.** `audio` — HTML Audio *(Batch 10)*
- [x] **51.** `plug-ins` — HTML Plug-ins *(Batch 11)*
- [x] **52.** `youtube` — HTML YouTube *(Batch 11)*

### Group 5: HTML APIs (`html-apis`) — 5 lessons *(Batch 11–12)*
- [x] **53.** `geolocation` — HTML Geolocation *(Batch 11)*
- [x] **54.** `drag-and-drop` — HTML Drag/Drop *(Batch 11)*
- [x] **55.** `web-storage` — HTML Web Storage *(Batch 11)*
- [x] **56.** `web-workers` — HTML Web Workers *(Batch 12)*
- [x] **57.** `sse` — HTML SSE *(Batch 12)*

---

## 6. Completed Batch Log
- **Batch 1 (Lessons 01–05):** `home`, `introduction`, `editors`, `basic`, `elements` — written in `content/html-w3/batch-01.ts`.
- **Batch 2 (Lessons 06–10):** `attributes`, `headings`, `paragraphs`, `styles`, `formatting` — written in `content/html-w3/batch-02.ts`.
- **Batch 3 (Lessons 11–15):** `quotations`, `comments`, `colors`, `css`, `links` — written in `content/html-w3/batch-03.ts` (plus automatic `extractMetaDescription` + `TechArticle` / `BreadcrumbList` JSON-LD on tutorial lesson pages).
- **Batch 4 (Lessons 16–20):** `images`, `favicon`, `page-title`, `tables`, `lists` — written in `content/html-w3/batch-04.ts`.
- **Batch 5 (Lessons 21–25):** `block-inline`, `div`, `classes`, `id`, `iframes` — written in `content/html-w3/batch-05.ts`.
- **Batch 6 (Lessons 26–30):** `javascript`, `file-paths`, `head`, `layout`, `responsive` — written in `content/html-w3/batch-06.ts`.
- **Batch 7 (Lessons 31–35):** `computercode`, `semantics`, `style-guide`, `entities`, `symbols` — written in `content/html-w3/batch-07.ts`.
- **W3Schools Sidebar & Practice Upgrade (Lessons 01–35):** Added `project-1` & `project-2` (`content/html-w3/projects.ts`), nested `Topic / Exercises / Code Challenge` sub-lessons (`content/html-w3/practice-b1-04.ts`, `practice-b5-07.ts`, `sublessons.ts`), `[[solution]]` toggle marker, and W3Schools-style dropdown sidebar + mobile drawer positioning (`LessonSidebar.tsx`, `LanguageTabs.tsx`).
- **Batch 8 (Lessons 36–40):** `emojis`, `charsets`, `url-encode`, `vs-xhtml`, `forms` — written in `content/html-w3/batch-08.ts` with Exercises & Code Challenges in `content/html-w3/practice-b8-12.ts` (+ `allow-forms` enabled in `TryIt` sandbox).
- **Batch 9 (Lessons 41–45):** `form-attributes`, `form-elements`, `input-types`, `input-attributes`, `input-form-attributes` — written in `content/html-w3/batch-09.ts` with matching Exercises & Code Challenges in `content/html-w3/practice-b8-12.ts` (+ fixed missing `localeHref` on `LessonSidebar.tsx` links).
- **Batch 10 (Lessons 46–50):** `canvas`, `svg`, `media`, `video`, `audio` — written in `content/html-w3/batch-10.ts` with matching Exercises & Code Challenges in `content/html-w3/practice-b8-12.ts`.
- **Batch 11 (Lessons 51–55):** `plug-ins`, `youtube`, `geolocation`, `drag-and-drop`, `web-storage` — written in `content/html-w3/batch-11.ts` with matching Exercises & Code Challenges in `content/html-w3/practice-b8-12.ts`.
- **Batch 12 (Lessons 56–57 — Course Complete!):** `web-workers`, `sse` — written in `content/html-w3/batch-12.ts` with matching Exercises & Code Challenges in `content/html-w3/practice-b8-12.ts`. All 57 W3Schools HTML chapters (+ 2 bonus projects = 59 total chapters) are now 100% complete.

---

## 7. W3Schools CSS Serial Checklist (`slug: 'css'`)

Write **5 lessons per batch** (`content/css-w3/batch-XX.ts`), keeping `home` (plus any bonus projects) single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync CSS`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-css`).

### Group 1: CSS Tutorial (`css-tutorial`) — 27 lessons
- [x] **01.** `home` — CSS Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — CSS Introduction *(Batch 1)*
- [x] **03.** `syntax` — CSS Syntax *(Batch 1)*
- [x] **04.** `selectors` — CSS Selectors *(Batch 1)*
- [x] **05.** `how-to` — CSS How To *(Batch 1)*
- [x] **06.** `comments` — CSS Comments *(Batch 2)*
- [x] **07.** `colors` — CSS Colors *(Batch 2)*
- [x] **08.** `backgrounds` — CSS Backgrounds *(Batch 2)*
- [x] **09.** `borders` — CSS Borders *(Batch 2)*
- [x] **10.** `margins` — CSS Margins *(Batch 2)*
- [x] **11.** `padding` — CSS Padding *(Batch 3)*
- [x] **12.** `height-width` — CSS Height/Width *(Batch 3)*
- [x] **13.** `box-model` — CSS Box Model *(Batch 3)*
- [x] **14.** `outline` — CSS Outline *(Batch 3)*
- [x] **15.** `text` — CSS Text *(Batch 3)*
- [x] **16.** `fonts` — CSS Fonts *(Batch 4)*
- [x] **17.** `icons` — CSS Icons *(Batch 4)*
- [x] **18.** `links` — CSS Links *(Batch 4)*
- [x] **19.** `lists` — CSS Lists *(Batch 4)*
- [x] **20.** `tables` — CSS Tables *(Batch 4)*
- [x] **21.** `display` — CSS Display *(Batch 5)*
- [x] **22.** `max-width` — CSS Max-width *(Batch 5)*
- [x] **23.** `position` — CSS Position *(Batch 5)*
- [x] **24.** `z-index` — CSS Z-index *(Batch 5)*
- [x] **25.** `overflow` — CSS Overflow *(Batch 5)*
- [x] **26.** `float` — CSS Float & Clear *(Batch 6)*
- [x] **27.** `inline-block` — CSS Inline-block *(Batch 6)*

### Group 2: CSS Advanced (`css-advanced`) — 14 lessons
- [x] **28.** `align` — CSS Align *(Batch 6)*
- [x] **29.** `combinators` — CSS Combinators *(Batch 6)*
- [x] **30.** `pseudo-classes` — CSS Pseudo-classes *(Batch 6)*
- [x] **31.** `pseudo-elements` — CSS Pseudo-elements *(Batch 7)*
- [x] **32.** `opacity` — CSS Opacity *(Batch 7)*
- [x] **33.** `navbar` — CSS Navigation Bar *(Batch 7)*
- [x] **34.** `dropdowns` — CSS Dropdowns *(Batch 7)*
- [x] **35.** `forms` — CSS Forms *(Batch 7)*
- [x] **36.** `units` — CSS Units *(Batch 8)*
- [x] **37.** `specificity` — CSS Specificity *(Batch 8)*
- [x] **38.** `rounded-corners` — CSS Rounded Corners *(Batch 8)*
- [x] **39.** `gradients` — CSS Gradients *(Batch 8)*
- [x] **40.** `shadows` — CSS Shadows *(Batch 8)*
- [x] **41.** `transitions` — CSS Transitions *(Batch 9)*

### Group 3: CSS Responsive & Flexbox (`css-responsive`) — 6 lessons
- [x] **42.** `animations` — CSS Animations *(Batch 9)*
- [x] **43.** `variables` — CSS Variables (`var()`) *(Batch 9)*
- [x] **44.** `box-sizing` — CSS Box Sizing *(Batch 9)*
- [x] **45.** `media-queries` — CSS Media Queries *(Batch 9)*
- [x] **46.** `flexbox` — CSS Flexbox *(Batch 10)*
- [x] **47.** `responsive-intro` — CSS RWD Viewport & Images *(Batch 10)*

### Group 4: CSS Grid (`css-grid`) — 5 lessons
- [x] **48.** `grid-intro` — CSS Grid Intro *(Batch 10)*
- [x] **49.** `grid-container` — CSS Grid Container *(Batch 10)*
- [x] **50.** `grid-item` — CSS Grid Item *(Batch 10)*
- [x] **51.** `grid-areas` — CSS Grid Template Areas *(Batch 11)*
- [x] **52.** `grid-responsive` — CSS Responsive Grid Project *(Batch 11 — single-page capstone)*

### CSS Batch Log
- **CSS Batch 1 (Lessons 01–05):** `home`, `introduction`, `syntax`, `selectors`, `how-to` — written in `content/css-w3/batch-01.ts` with Exercises & Code Challenges in `content/css-w3/practice-b1-04.ts`, wired via `lib/seed/sync-css-w3.ts`, `/api/admin/tutorials/sync-css`, and `SyncCssW3Button.tsx`.
- **CSS Batch 2 (Lessons 06–10):** `comments`, `colors`, `backgrounds`, `borders`, `margins` — written in `content/css-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b1-04.ts`.
- **CSS Batch 3 (Lessons 11–15):** `padding`, `height-width`, `box-model`, `outline`, `text` — written in `content/css-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b1-04.ts`.
- **CSS Batch 4 (Lessons 16–20):** `fonts`, `icons`, `links`, `lists`, `tables` — written in `content/css-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b1-04.ts`.
- **CSS Batch 5 (Lessons 21–25):** `display`, `max-width`, `position`, `z-index`, `overflow` — written in `content/css-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b5-08.ts`.
- **CSS Batch 6 (Lessons 26–30):** `float`, `inline-block`, `align`, `combinators`, `pseudo-classes` — written in `content/css-w3/batch-06.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b5-08.ts` (completes `css-tutorial` at #27 and starts `css-advanced` at #28).
- **CSS Batch 7 (Lessons 31–35):** `pseudo-elements`, `opacity`, `navbar`, `dropdowns`, `forms` — written in `content/css-w3/batch-07.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b5-08.ts`.
- **CSS Batch 8 (Lessons 36–40):** `units`, `specificity`, `rounded-corners`, `gradients`, `shadows` — written in `content/css-w3/batch-08.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b5-08.ts`.
- **CSS Batch 9 (Lessons 41–45):** `transitions`, `animations`, `variables`, `box-sizing`, `media-queries` — written in `content/css-w3/batch-09.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b9-11.ts` (completes `css-advanced` at #41 and opens `css-responsive` at #42).
- **CSS Batch 10 (Lessons 46–50):** `flexbox`, `responsive-intro`, `grid-intro`, `grid-container`, `grid-item` — written in `content/css-w3/batch-10.ts` with matching Exercises & Code Challenges in `content/css-w3/practice-b9-11.ts` (completes `css-responsive` at #47 and opens `css-grid` at #48).
- **CSS Batch 11 (Lessons 51–52 — Course Complete!):** `grid-areas`, `grid-responsive` (single-page capstone) — written in `content/css-w3/batch-11.ts` with `grid-areas` Exercises & Code Challenge in `content/css-w3/practice-b9-11.ts`. All 52 W3Schools CSS chapters across 4 groups are now 100% complete.

---

## 8. W3Schools JavaScript Serial Checklist (`slug: 'javascript'`)

Write **5 lessons per batch** (`content/js-w3/batch-XX.ts`), keeping `home` and `todo-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync JS`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-js`). Never call blocking `window.alert()` inside `TryIt` sandboxes (`allow-modals` is intentionally omitted).

### Group 1: JS Tutorial (`js-tutorial`) — 25 lessons
- [x] **01.** `home` — JS Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — JS Introduction *(Batch 1)*
- [x] **03.** `where-to` — JS Where To *(Batch 1)*
- [x] **04.** `output` — JS Output *(Batch 1)*
- [x] **05.** `statements` — JS Statements *(Batch 1)*
- [x] **06.** `syntax` — JS Syntax *(Batch 2)*
- [x] **07.** `comments` — JS Comments *(Batch 2)*
- [x] **08.** `variables` — JS Variables *(Batch 2)*
- [x] **09.** `let` — JS Let *(Batch 2)*
- [x] **10.** `const` — JS Const *(Batch 2)*
- [x] **11.** `operators` — JS Operators *(Batch 3)*
- [x] **12.** `arithmetic` — JS Arithmetic *(Batch 3)*
- [x] **13.** `assignment` — JS Assignment *(Batch 3)*
- [x] **14.** `data-types` — JS Data Types *(Batch 3)*
- [x] **15.** `functions` — JS Functions *(Batch 3)*
- [x] **16.** `objects` — JS Objects *(Batch 4)*
- [x] **17.** `events` — JS Events *(Batch 4)*
- [x] **18.** `strings` — JS Strings *(Batch 4)*
- [x] **19.** `string-methods` — JS String Methods *(Batch 4)*
- [x] **20.** `template-literals` — JS Template Literals *(Batch 4)*
- [x] **21.** `numbers` — JS Numbers *(Batch 5)*
- [x] **22.** `arrays` — JS Arrays *(Batch 5)*
- [x] **23.** `array-methods` — JS Array Methods *(Batch 5)*
- [x] **24.** `array-iteration` — JS Array Iteration *(Batch 5)*
- [x] **25.** `dates` — JS Dates *(Batch 5)*

### Group 2: JS Logic & Flow (`js-logic`) — 10 lessons
- [x] **26.** `math` — JS Math *(Batch 6)*
- [x] **27.** `booleans` — JS Booleans *(Batch 6)*
- [x] **28.** `comparisons` — JS Comparisons *(Batch 6)*
- [x] **29.** `if-else` — JS If Else *(Batch 6)*
- [x] **30.** `switch` — JS Switch *(Batch 6)*
- [x] **31.** `loop-for` — JS For Loop *(Batch 7)*
- [x] **32.** `loop-while` — JS While Loop *(Batch 7)*
- [x] **33.** `break` — JS Break & Continue *(Batch 7)*
- [x] **34.** `scope` — JS Scope *(Batch 7)*
- [x] **35.** `hoisting` — JS Hoisting *(Batch 7)*

### Group 3: Modern JS & Async (`js-modern`) — 8 lessons
- [x] **36.** `arrow-functions` — JS Arrow Functions *(Batch 8)*
- [x] **37.** `destructuring` — JS Destructuring *(Batch 8)*
- [x] **38.** `spread-rest` — JS Spread & Rest *(Batch 8)*
- [x] **39.** `json` — JS JSON *(Batch 8)*
- [x] **40.** `error-handling` — JS Error Handling (`try/catch`) *(Batch 8)*
- [x] **41.** `callbacks` — JS Callbacks *(Batch 9)*
- [x] **42.** `promises` — JS Promises *(Batch 9)*
- [x] **43.** `async-await` — JS Async / Await *(Batch 9)*

### Group 4: JS DOM & Projects (`js-dom`) — 7 lessons
- [x] **44.** `dom-intro` — JS DOM Intro *(Batch 9)*
- [x] **45.** `dom-selectors` — JS DOM Selectors *(Batch 9)*
- [x] **46.** `dom-html-css` — JS DOM HTML & CSS *(Batch 10)*
- [x] **47.** `dom-events` — JS DOM Event Listeners *(Batch 10)*
- [x] **48.** `fetch-api` — JS Fetch API *(Batch 10)*
- [x] **49.** `local-storage` — JS Local Storage *(Batch 10)*
- [x] **50.** `todo-project` — JS To-Do App Project *(Batch 10 — single-page capstone)*

### JS Batch Log
- **JS Batch 1 (Lessons 01–05):** `home` (single-page), `introduction`, `where-to`, `output`, `statements` — written in `content/js-w3/batch-01.ts` with Exercises & Code Challenges in `content/js-w3/practice-b1-05.ts`, wired via `lib/seed/sync-js-w3.ts`, `/api/admin/tutorials/sync-js`, and `SyncJsW3Button.tsx`.
- **JS Batch 2 (Lessons 06–10):** `syntax`, `comments`, `variables`, `let`, `const` — written in `content/js-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b1-05.ts`.
- **JS Batch 3 (Lessons 11–15):** `operators`, `arithmetic`, `assignment`, `data-types`, `functions` — written in `content/js-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b1-05.ts`.
- **JS Batch 4 (Lessons 16–20):** `objects`, `events`, `strings`, `string-methods`, `template-literals` — written in `content/js-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b1-05.ts`.
- **JS Batch 5 (Lessons 21–25):** `numbers`, `arrays`, `array-methods`, `array-iteration`, `dates` — written in `content/js-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b1-05.ts` (completes `js-tutorial` at #25 — halfway mark!).
- **JS Batch 6 (Lessons 26–30):** `math`, `booleans`, `comparisons`, `if-else`, `switch` — written in `content/js-w3/batch-06.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b6-10.ts` (opens `js-logic` at #26).
- **JS Batch 7 (Lessons 31–35):** `loop-for`, `loop-while`, `break`, `scope`, `hoisting` — written in `content/js-w3/batch-07.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b6-10.ts` (completes `js-logic` at #35!).
- **JS Batch 8 (Lessons 36–40):** `arrow-functions`, `destructuring`, `spread-rest`, `json`, `error-handling` — written in `content/js-w3/batch-08.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b6-10.ts` (opens `js-modern` at #36).
- **JS Batch 9 (Lessons 41–45):** `callbacks`, `promises`, `async-await`, `dom-intro`, `dom-selectors` — written in `content/js-w3/batch-09.ts` with matching Exercises & Code Challenges in `content/js-w3/practice-b6-10.ts` (completes `js-modern` at #43 and opens `js-dom` at #44!).
- **JS Batch 10 (Lessons 46–50 — Course Complete!):** `dom-html-css`, `dom-events`, `fetch-api`, `local-storage`, `todo-project` (single-page capstone) — written in `content/js-w3/batch-10.ts` with matching Exercises & Code Challenges for 46–49 in `content/js-w3/practice-b6-10.ts`. All 50 W3Schools-ordered JavaScript chapters across 4 groups are now 100% complete.

---

## 9. Master Modern Course Roadmap (W3Schools-Style, Easy & Connected)

1. **Web Core (100% Done):**
   - [x] `html` — HTML5 (59 chapters)
   - [x] `css` — CSS3 (52 chapters)
   - [x] `javascript` — JavaScript (50 chapters)
2. **Modern JS Ecosystem (Next):**
   - [x] `typescript` — TypeScript (30 chapters, 6 batches — 100% Done!) — safe modern JS foundation
   - [ ] `react` — React (~35–40 chapters) — modern UI with Hooks, State, Forms & Capstone
   - [ ] `tailwind` — Tailwind CSS (~20 chapters) — modern replacement for Bootstrap
   - [ ] `nodejs` — Node.js & Express (~30 chapters) — backend JS, REST APIs, Auth basics
   - [ ] `nextjs` — Next.js (~25 chapters) — full-stack React + Node apps
3. **Database, Multi-Purpose & Tools:**
   - [ ] `sql` — SQL & PostgreSQL (~30 chapters) — relational database mastery
   - [ ] `python` — Python (~40–45 chapters) — beginner-friendly general & backend language
   - [ ] `git` — Git & GitHub (~15 chapters) — real-world workflow & deployment

---

## 10. Modern W3Schools TypeScript Serial Checklist (`slug: 'typescript'`)

Write **5 lessons per batch** (`content/ts-w3/batch-XX.ts`), keeping `home` and `expense-tracker-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Static `.ts` code blocks render cleanly alongside runnable `js` TryIt sandboxes. Sync live via **`Sync TS`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-ts`).

### Group 1: TypeScript Basics (`ts-basics`) — 10 lessons
- [x] **01.** `home` — TypeScript Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — TS Introduction *(Batch 1)*
- [x] **03.** `get-started` — TS Get Started *(Batch 1)*
- [x] **04.** `simple-types` — TS Simple Types *(Batch 1)*
- [x] **05.** `special-types` — TS Special Types *(Batch 1)*
- [x] **06.** `arrays` — TS Arrays *(Batch 2)*
- [x] **07.** `tuples` — TS Tuples *(Batch 2)*
- [x] **08.** `object-types` — TS Object Types *(Batch 2)*
- [x] **09.** `enums` — TS Enums *(Batch 2)*
- [x] **10.** `aliases-interfaces` — TS Aliases & Interfaces *(Batch 2)*

### Group 2: Functions, Unions & Narrowing (`ts-core`) — 10 lessons
- [x] **11.** `union-types` — TS Union Types *(Batch 3)*
- [x] **12.** `literal-types` — TS Literal Types *(Batch 3)*
- [x] **13.** `functions` — TS Functions *(Batch 3)*
- [x] **14.** `casting` — TS Casting *(Batch 3)*
- [x] **15.** `classes` — TS Classes *(Batch 3)*
- [x] **16.** `type-narrowing` — TS Type Narrowing *(Batch 4)*
- [x] **17.** `type-guards` — TS Custom Type Guards *(Batch 4)*
- [x] **18.** `discriminated-unions` — TS Discriminated Unions *(Batch 4)*
- [x] **19.** `null-safety` — TS Null & Undefined Safety *(Batch 4)*
- [x] **20.** `keyof-typeof` — TS `keyof` & `typeof` *(Batch 4)*

### Group 3: Generics & Utility Types (`ts-generics`) — 5 lessons
- [x] **21.** `generics` — TS Generics *(Batch 5)*
- [x] **22.** `generic-constraints` — TS Generic Constraints *(Batch 5)*
- [x] **23.** `utility-types-1` — TS Utility Types I *(Batch 5)*
- [x] **24.** `utility-types-2` — TS Utility Types II *(Batch 5)*
- [x] **25.** `modules-tsconfig` — TS Modules & `tsconfig.json` *(Batch 5)*

### Group 4: Real-World TS & Project (`ts-real-world`) — 5 lessons
- [x] **26.** `async-fetch` — TS Async & Fetch API *(Batch 6)*
- [x] **27.** `dom-events` — TS DOM & Events *(Batch 6)*
- [x] **28.** `error-handling` — TS Error Handling *(Batch 6)*
- [x] **29.** `best-practices` — TS Best Practices *(Batch 6)*
- [x] **30.** `expense-tracker-project` — TS Expense Tracker Project *(Batch 6 — single-page capstone)*

### TS Batch Log
- **TS Batch 1 (Lessons 01–05):** `home` (single-page), `introduction`, `get-started`, `simple-types`, `special-types` — written in `content/ts-w3/batch-01.ts` with Exercises & Code Challenges in `content/ts-w3/practice-b1-03.ts`, wired via `lib/seed/sync-ts-w3.ts`, `/api/admin/tutorials/sync-ts`, and `SyncTsW3Button.tsx`.
- **TS Batch 2 (Lessons 06–10 — completes `ts-basics`!):** `arrays`, `tuples`, `object-types`, `enums`, `aliases-interfaces` — written in `content/ts-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/ts-w3/practice-b1-03.ts`.
- **TS Batch 3 (Lessons 11–15 — opens `ts-core`!):** `union-types`, `literal-types`, `functions`, `casting`, `classes` — written in `content/ts-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/ts-w3/practice-b1-03.ts`.
- **TS Batch 4 (Lessons 16–20 — completes `ts-core`!):** `type-narrowing`, `type-guards`, `discriminated-unions`, `null-safety`, `keyof-typeof` — written in `content/ts-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/ts-w3/practice-b4-06.ts`.
- **TS Batch 5 (Lessons 21–25 — completes `ts-generics`!):** `generics`, `generic-constraints`, `utility-types-1`, `utility-types-2`, `modules-tsconfig` — written in `content/ts-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/ts-w3/practice-b4-06.ts`.
- **TS Batch 6 (Lessons 26–30 — Course Complete!):** `async-fetch`, `dom-events`, `error-handling`, `best-practices`, `expense-tracker-project` (single-page capstone) — written in `content/ts-w3/batch-06.ts` with matching Exercises & Code Challenges for 26–29 in `content/ts-w3/practice-b4-06.ts`. All 30 modern W3Schools-ordered TypeScript chapters across 4 groups are now 100% complete.

---

## 11. Modern W3Schools React Serial Checklist (`slug: 'react'`)

Write **5 lessons per batch** (`content/react-w3/batch-XX.ts`), keeping `home` and `task-board-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Static `tsx` code blocks render cleanly alongside runnable `js`/`html` TryIt sandboxes (never call `window.alert()`). Sync live via **`Sync React`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-react`).

### Group 1: React Fundamentals (`react-basics`) — 10 lessons
- [x] **01.** `home` — React Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — React Introduction *(Batch 1)*
- [x] **03.** `get-started` — React Get Started (Vite) *(Batch 1)*
- [x] **04.** `jsx` — React JSX *(Batch 1)*
- [x] **05.** `components` — React Components *(Batch 1)*
- [x] **06.** `props` — React Props *(Batch 2)*
- [x] **07.** `conditionals` — React Conditional Rendering *(Batch 2)*
- [x] **08.** `lists-keys` — React Lists & Keys *(Batch 2)*
- [x] **09.** `events` — React Events *(Batch 2)*
- [x] **10.** `styling` — React Styling *(Batch 2)*

### Group 2: State, Forms & Effects (`react-state`) — 10 lessons
- [x] **11.** `use-state` — React `useState` Hook *(Batch 3)*
- [x] **12.** `state-updates` — State Batching & Immutability *(Batch 3)*
- [x] **13.** `forms` — React Forms & Controlled Inputs *(Batch 3)*
- [x] **14.** `lifting-state` — Lifting State Up *(Batch 3)*
- [x] **15.** `use-effect` — React `useEffect` Hook *(Batch 3)*
- [x] **16.** `effect-cleanup` — Effect Dependencies & Cleanup *(Batch 4)*
- [x] **17.** `data-fetching` — Fetching Data & Loading States *(Batch 4)*
- [x] **18.** `use-ref` — React `useRef` Hook *(Batch 4)*
- [x] **19.** `use-context` — React `useContext` *(Batch 4)*
- [x] **20.** `use-reducer` — React `useReducer` Hook *(Batch 4)*

### Group 3: Hooks, Performance & Routing (`react-advanced`) — 10 lessons
- [x] **21.** `custom-hooks` — Custom Hooks *(Batch 5)*
- [x] **22.** `rules-of-hooks` — Rules of Hooks *(Batch 5)*
- [x] **23.** `composition-children` — Composition & `children` *(Batch 5)*
- [x] **24.** `use-memo` — React `useMemo` *(Batch 5)*
- [x] **25.** `use-callback` — React `useCallback` & `React.memo` *(Batch 5)*
- [ ] **26.** `react-router-basics` — React Router Basics *(Batch 6)*
- [ ] **27.** `dynamic-routes` — Dynamic Routes & `useParams` *(Batch 6)*
- [ ] **28.** `navigation-layouts` — Nested Layouts & `Outlet` *(Batch 6)*
- [ ] **29.** `error-boundaries` — Error Boundaries & Fallbacks *(Batch 6)*
- [ ] **30.** `react-19-features` — Modern React 19 Features *(Batch 6)*

### Group 4: TypeScript, Patterns & Project (`react-real-world`) — 5 lessons
- [ ] **31.** `react-typescript` — React with TypeScript *(Batch 7)*
- [ ] **32.** `state-architecture` — State Architecture *(Batch 7)*
- [ ] **33.** `testing-basics` — Testing Components Basics *(Batch 7)*
- [ ] **34.** `best-practices` — React Best Practices *(Batch 7)*
- [ ] **35.** `task-board-project` — React Task Board Project *(Batch 7 — single-page capstone)*

### React Batch Log
- **React Batch 1 (Lessons 01–05):** `home` (single-page), `introduction`, `get-started`, `jsx`, `components` — written in `content/react-w3/batch-01.ts` with Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`, wired via `lib/seed/sync-react-w3.ts`, `/api/admin/tutorials/sync-react`, and `SyncReactW3Button.tsx`.
- **React Batch 2 (Lessons 06–10 — completes `react-basics`!):** `props`, `conditionals`, `lists-keys`, `events`, `styling` — written in `content/react-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`.
- **React Batch 3 (Lessons 11–15 — opens `react-state`!):** `use-state`, `state-updates`, `forms`, `lifting-state`, `use-effect` — written in `content/react-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`.
- **React Batch 4 (Lessons 16–20 — completes `react-state`!):** `effect-cleanup`, `data-fetching`, `use-ref`, `use-context`, `use-reducer` — written in `content/react-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`.
- **React Batch 5 (Lessons 21–25 — opens `react-advanced`!):** `custom-hooks`, `rules-of-hooks`, `composition-children`, `use-memo`, `use-callback` — written in `content/react-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b5-07.ts`.


