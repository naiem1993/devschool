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

## 9. Master Modern Course Roadmap (All W3Schools + Extra)

1. **Web Core (100% Done):**
   - [x] `html` — HTML5 (59 chapters)
   - [x] `css` — CSS3 (52 chapters)
   - [x] `javascript` — JavaScript (50 chapters)
2. **Modern JS Ecosystem (100% Done):**
   - [x] `typescript` — TypeScript (30 chapters, 6 batches — 100% Done!) — safe modern JS foundation
   - [x] `react` — React (35 chapters, 7 batches — 100% Done!) — modern UI with Hooks, State, Routing, React 19 & Capstone
   - [x] `tailwind` — Tailwind CSS (20 chapters, 4 batches — 100% Done!) — utility-first CSS
   - [x] `nodejs` — Node.js & Express (30 chapters, 6 batches — 100% Done!) — backend JS, REST APIs, Auth basics
   - [x] `nextjs` — Next.js (25 chapters, 5 batches — 100% Done!) — full-stack React + Node apps
3. **Database, Multi-Purpose & Tools (100% Done):**
   - [x] `sql` — SQL & PostgreSQL (30 chapters, 6 batches — 100% Done!) — relational database mastery
   - [x] `python` — Python 3 (40 chapters, 8 batches — 100% Done!) — beginner-friendly general & backend language
   - [x] `git` — Git & GitHub (15 chapters, 3 batches — 100% Done!) — real-world workflow & deployment
4. **W3Schools Web & Frontend Libraries:**
   - [x] `bootstrap` — Bootstrap 5 (25 chapters, 5 batches — 100% Done!) — responsive grid, components, forms & dashboard capstone
   - [x] `sass` — Sass / SCSS (15 chapters, 3 batches — 100% Done!) — variables, nesting, mixins & modular CSS
   - [x] `jquery` — jQuery (20 chapters, 4 batches — 100% Done!) — DOM selectors, effects, AJAX, plugins & interactive FAQ capstone
   - [x] `vue` — Vue.js (25 chapters, 5 batches — 100% Done!) — reactive UI, directives, composition API, Pinia, routing & capstone
   - [x] `angular` — Angular (25 chapters, 5 batches — 100% Done!) — standalone components, signals, control flow, services, routing & capstone
5. **W3Schools Core Languages & Backend (Planned):**
   - [x] `c` — C Programming (30 chapters, 6 batches — 100% Done!) — pointers, memory, structs & systems foundation
   - [ ] `cpp` — C++ (35 chapters, 7 batches — Batch 6/7 complete) — OOP, STL, memory & competitive programming
   - [ ] `java` — Java (~35 chapters) — OOP, Collections, Streams & Spring intro
   - [ ] `csharp` — C# & .NET Basics (~30 chapters) — LINQ, OOP & modern .NET
   - [ ] `php` — PHP 8 (~30 chapters) — forms, sessions, PDO & server-side web
   - [ ] `go` — Go / Golang (~25 chapters) — goroutines, channels & fast backend APIs
   - [ ] `kotlin` — Kotlin (~25 chapters) — null safety, coroutines & Android-ready syntax
   - [ ] `django` — Django (~25 chapters) — Python full-stack web, ORM, admin & auth
6. **W3Schools Databases, Data Science & CS (Planned):**
   - [ ] `mongodb` — MongoDB & NoSQL (~20 chapters) — documents, aggregation & schema patterns
   - [ ] `numpy` — NumPy (~20 chapters) — arrays, broadcasting & vectorized math
   - [ ] `pandas` — Pandas (~20 chapters) — DataFrames, cleaning, grouping & CSV/JSON analysis
   - [ ] `dsa` — Data Structures & Algorithms (~30 chapters) — arrays, trees, graphs, sorting & DP
   - [ ] `cybersecurity` — Cyber Security Basics (~20 chapters) — web security, OWASP, auth & encryption
7. **Extra Modern Career Tracks (Beyond W3Schools — Planned):**
   - [ ] `rust` — Rust Programming (~25 chapters) — ownership, borrowing, traits & fearless concurrency
   - [ ] `docker` — Docker & Containers (~20 chapters) — images, Dockerfiles, Compose & deployment
   - [ ] `linux-bash` — Linux & Bash Scripting (~20 chapters) — shell mastery, permissions, SSH & servers
   - [ ] `ai-ml` — AI, Machine Learning & LLM Engineering (~25 chapters) — ML basics, embeddings, RAG & AI apps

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
- [x] **26.** `react-router-basics` — React Router Basics *(Batch 6)*
- [x] **27.** `dynamic-routes` — Dynamic Routes & `useParams` *(Batch 6)*
- [x] **28.** `navigation-layouts` — Nested Layouts & `Outlet` *(Batch 6)*
- [x] **29.** `error-boundaries` — Error Boundaries & Fallbacks *(Batch 6)*
- [x] **30.** `react-19-features` — Modern React 19 Features *(Batch 6)*

### Group 4: TypeScript, Patterns & Project (`react-real-world`) — 5 lessons
- [x] **31.** `react-typescript` — React with TypeScript *(Batch 7)*
- [x] **32.** `state-architecture` — State Architecture *(Batch 7)*
- [x] **33.** `testing-basics` — Testing Components Basics *(Batch 7)*
- [x] **34.** `best-practices` — React Best Practices *(Batch 7)*
- [x] **35.** `task-board-project` — React Task Board Project *(Batch 7 — single-page capstone)*

### React Batch Log
- **React Batch 1 (Lessons 01–05):** `home` (single-page), `introduction`, `get-started`, `jsx`, `components` — written in `content/react-w3/batch-01.ts` with Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`, wired via `lib/seed/sync-react-w3.ts`, `/api/admin/tutorials/sync-react`, and `SyncReactW3Button.tsx`.
- **React Batch 2 (Lessons 06–10 — completes `react-basics`!):** `props`, `conditionals`, `lists-keys`, `events`, `styling` — written in `content/react-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`.
- **React Batch 3 (Lessons 11–15 — opens `react-state`!):** `use-state`, `state-updates`, `forms`, `lifting-state`, `use-effect` — written in `content/react-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`.
- **React Batch 4 (Lessons 16–20 — completes `react-state`!):** `effect-cleanup`, `data-fetching`, `use-ref`, `use-context`, `use-reducer` — written in `content/react-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b1-04.ts`.
- **React Batch 5 (Lessons 21–25 — opens `react-advanced`!):** `custom-hooks`, `rules-of-hooks`, `composition-children`, `use-memo`, `use-callback` — written in `content/react-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b5-07.ts`.
- **React Batch 6 (Lessons 26–30 — completes `react-advanced`!):** `react-router-basics`, `dynamic-routes`, `navigation-layouts`, `error-boundaries`, `react-19-features` — written in `content/react-w3/batch-06.ts` with matching Exercises & Code Challenges in `content/react-w3/practice-b5-07.ts`.
- **React Batch 7 (Lessons 31–35 — Course Complete!):** `react-typescript`, `state-architecture`, `testing-basics`, `best-practices`, `task-board-project` (single-page capstone) — written in `content/react-w3/batch-07.ts` with matching Exercises & Code Challenges for 31–34 in `content/react-w3/practice-b5-07.ts`. All 35 modern React chapters across 4 groups are now 100% complete.

---

## 12. Modern Tailwind CSS v4 Serial Checklist (`slug: 'tailwind'`)

Write **5 lessons per batch** (`content/tailwind-w3/batch-XX.ts`), keeping `home` and `landing-page-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Tailwind`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-tailwind`). All TryIt previews use offline-safe HTML + inline CSS mirroring the exact Tailwind classes shown.

### Group 1: Tailwind Fundamentals (`tw-basics`) — 5 lessons
- [x] **01.** `home` — Tailwind CSS Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — Utility-First CSS *(Batch 1)*
- [x] **03.** `setup-v4` — Setup & Tailwind v4 *(Batch 1)*
- [x] **04.** `colors-backgrounds` — Colors & Backgrounds *(Batch 1)*
- [x] **05.** `spacing-sizing` — Spacing & Sizing *(Batch 1)*

### Group 2: Layout & Typography (`tw-layout`) — 5 lessons
- [x] **06.** `typography` — Typography & Fonts *(Batch 2)*
- [x] **07.** `borders-shadows` — Borders, Radius & Shadows *(Batch 2)*
- [x] **08.** `flexbox` — Flexbox Layout *(Batch 2)*
- [x] **09.** `grid` — CSS Grid Layout *(Batch 2)*
- [x] **10.** `positioning-zindex` — Display, Position & Z-Index *(Batch 2)*

### Group 3: Responsive, States & Theme (`tw-responsive`) — 5 lessons
- [x] **11.** `responsive-design` — Responsive Breakpoints *(Batch 3)*
- [x] **12.** `hover-focus-states` — Hover, Focus & Active States *(Batch 3)*
- [x] **13.** `dark-mode` — Dark Mode (`dark:`) *(Batch 3)*
- [x] **14.** `custom-theme` — Custom Theme (`@theme`) & Arbitrary Values *(Batch 3)*
- [x] **15.** `transitions-animations` — Transitions, Transforms & Animations *(Batch 3)*

### Group 4: Components & Project (`tw-real-world`) — 5 lessons
- [x] **16.** `forms-inputs` — Styling Forms & Validation *(Batch 4)*
- [x] **17.** `cards-navbars` — Cards, Badges & Navbars *(Batch 4)*
- [x] **18.** `reusable-patterns` — Clean Patterns & `cn()` Helper *(Batch 4)*
- [x] **19.** `best-practices` — Tailwind Best Practices *(Batch 4)*
- [x] **20.** `landing-page-project` — Modern Landing Page Project *(Batch 4 — single-page capstone)*

### Tailwind Batch Log
- **Tailwind Batch 1 (Lessons 01–05 — completes `tw-basics`!):** `home` (single-page), `introduction`, `setup-v4`, `colors-backgrounds`, `spacing-sizing` — written in `content/tailwind-w3/batch-01.ts` with Exercises & Code Challenges in `content/tailwind-w3/practice-b1-02.ts`, wired via `lib/seed/sync-tailwind-w3.ts`, `/api/admin/tutorials/sync-tailwind`, and `SyncTailwindW3Button.tsx`.
- **Tailwind Batch 2 (Lessons 06–10 — completes `tw-layout`!):** `typography`, `borders-shadows`, `flexbox`, `grid`, `positioning-zindex` — written in `content/tailwind-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/tailwind-w3/practice-b1-02.ts`.
- **Tailwind Batch 3 (Lessons 11–15 — completes `tw-responsive`!):** `responsive-design`, `hover-focus-states`, `dark-mode`, `custom-theme`, `transitions-animations` — written in `content/tailwind-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/tailwind-w3/practice-b3-04.ts`.
- **Tailwind Batch 4 (Lessons 16–20 — Course Complete!):** `forms-inputs`, `cards-navbars`, `reusable-patterns`, `best-practices`, `landing-page-project` (single-page capstone) — written in `content/tailwind-w3/batch-04.ts` with matching Exercises & Code Challenges for 16–19 in `content/tailwind-w3/practice-b3-04.ts`. All 20 modern Tailwind CSS v4 chapters across 4 groups are now 100% complete.

---

## 13. Modern Node.js & Express Serial Checklist (`slug: 'nodejs'`)

Write **5 lessons per batch** (`content/node-w3/batch-XX.ts`), keeping `home` and `notes-api-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Node`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-node`). Browser TryIt sandboxes use offline-safe HTML+CSS+JS interactive simulators; never call `window.alert()`.

### Group 1: Node.js Fundamentals (`node-basics`) — 5 lessons
- [x] **01.** `home` — Node.js Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — What is Node.js & Event Loop *(Batch 1)*
- [x] **03.** `setup-nvm` — Install Node.js & Run Scripts *(Batch 1)*
- [x] **04.** `modules-esm` — Modules (CommonJS vs ES Modules) *(Batch 1)*
- [x] **05.** `npm-packages` — npm, `package.json` & Scripts *(Batch 1)*

### Group 2: Core Modules & HTTP (`node-core`) — 10 lessons
- [x] **06.** `fs-module` — File System (`node:fs/promises`) *(Batch 2)*
- [x] **07.** `path-os` — `path` & `os` Modules *(Batch 2)*
- [x] **08.** `events-streams` — EventEmitter & Streams *(Batch 2)*
- [x] **09.** `buffers-binary` — Buffers & Binary Basics *(Batch 2)*
- [x] **10.** `env-config` — Environment Variables (`.env`) *(Batch 2)*
- [x] **11.** `http-server` — Built-in `http` Server *(Batch 3)*
- [x] **12.** `urls-query` — Parsing URLs & Query Params *(Batch 3)*
- [x] **13.** `http-methods` — HTTP Methods & Status Codes *(Batch 3)*
- [x] **14.** `json-apis` — Sending & Parsing JSON *(Batch 3)*
- [x] **15.** `async-errors` — Async Patterns & Error Handling *(Batch 3)*

### Group 3: Express.js & REST APIs (`node-express`) — 10 lessons
- [x] **16.** `express-intro` — Express Setup & First App *(Batch 4)*
- [x] **17.** `express-routing` — Routing & Route Params *(Batch 4)*
- [x] **18.** `express-middleware` — Middleware Pipeline (`next()`) *(Batch 4)*
- [x] **19.** `request-response` — Request Body, Headers & Response *(Batch 4)*
- [x] **20.** `express-error-handler` — Global Error Middleware *(Batch 4)*
- [x] **21.** `rest-crud` — Building a REST CRUD API *(Batch 5)*
- [x] **22.** `input-validation` — Request Validation with Zod *(Batch 5)*
- [x] **23.** `cors-security` — CORS, Helmet & Rate Limiting *(Batch 5)*
- [x] **24.** `auth-jwt` — Password Hashing & JWT Auth Basics *(Batch 5)*
- [x] **25.** `file-uploads` — Static Files & File Uploads *(Batch 5)*

### Group 4: Testing, Deployment & Project (`node-production`) — 5 lessons
- [x] **26.** `logging-debugging` — Debugging & Structured Logging *(Batch 6)*
- [x] **27.** `testing-node` — Testing with `node:test` *(Batch 6)*
- [x] **28.** `database-basics` — Connecting to PostgreSQL / Prisma *(Batch 6)*
- [x] **29.** `deploy-best-practices` — Production & Deployment Checklist *(Batch 6)*
- [x] **30.** `notes-api-project` — REST Notes API Project *(Batch 6 — single-page capstone)*

### Node.js Batch Log
- **Node.js Batch 1 (Lessons 01–05 — completes `node-basics`!):** `home` (single-page), `introduction`, `setup-nvm`, `modules-esm`, `npm-packages` — written in `content/node-w3/batch-01.ts` with Exercises & Code Challenges in `content/node-w3/practice-b1-03.ts`, wired via `lib/seed/sync-node-w3.ts`, `/api/admin/tutorials/sync-node`, and `SyncNodeW3Button.tsx`.
- **Node.js Batch 2 (Lessons 06–10 — opens `node-core`!):** `fs-module`, `path-os`, `events-streams`, `buffers-binary`, `env-config` — written in `content/node-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/node-w3/practice-b1-03.ts`.
- **Node.js Batch 3 (Lessons 11–15 — completes `node-core`! Halfway mark):** `http-server`, `urls-query`, `http-methods`, `json-apis`, `async-errors` — written in `content/node-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/node-w3/practice-b1-03.ts`.
- **Node.js Batch 4 (Lessons 16–20 — opens `node-express`!):** `express-intro`, `express-routing`, `express-middleware`, `request-response`, `express-error-handler` — written in `content/node-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/node-w3/practice-b4-06.ts`.
- **Node.js Batch 5 (Lessons 21–25 — completes `node-express`!):** `rest-crud`, `input-validation`, `cors-security`, `auth-jwt`, `file-uploads` — written in `content/node-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/node-w3/practice-b4-06.ts`.
- **Node.js Batch 6 (Lessons 26–30 — Course Complete!):** `logging-debugging`, `testing-node`, `database-basics`, `deploy-best-practices`, `notes-api-project` (single-page capstone) — written in `content/node-w3/batch-06.ts` with matching Exercises & Code Challenges for 26–29 in `content/node-w3/practice-b4-06.ts`. All 30 modern Node.js & Express chapters across 4 groups are now 100% complete.

---

## 14. Modern Next.js App Router Serial Checklist (`slug: 'nextjs'`)

Write **5 lessons per batch** (`content/next-w3/batch-XX.ts`), keeping `home` and `blog-capstone-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Next`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-next`). Target modern **Next.js App Router (15/16)** with async `params` and React 19.

### Group 1: Next.js Foundations (`next-basics`) — 5 lessons
- [x] **01.** `home` — Next.js Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — What is Next.js & App Router *(Batch 1)*
- [x] **03.** `setup-structure` — Project Setup & Folder Structure *(Batch 1)*
- [x] **04.** `routing-pages` — File-based Routing, Pages & Layouts *(Batch 1)*
- [x] **05.** `navigation-links` — `<Link>`, `usePathname` & Dynamic Routes *(Batch 1)*

### Group 2: Server & Client Rendering (`next-rendering`) — 7 lessons
- [x] **06.** `server-components` — React Server Components *(Batch 2)*
- [x] **07.** `client-components` — `'use client'` & Composition *(Batch 2)*
- [x] **08.** `loading-errors` — Loading UI, Suspense & `error.tsx` *(Batch 2)*
- [x] **09.** `not-found-templates` — `not-found.tsx`, Templates & Route Groups *(Batch 2)*
- [x] **10.** `data-fetching` — Async Data Fetching & Caching *(Batch 2)*
- [x] **11.** `streaming-ssr` — Static vs Dynamic Rendering & Streaming *(Batch 3)*
- [x] **12.** `images-fonts` — `next/image` & `next/font` Optimization *(Batch 3)*

### Group 3: Full-Stack Features (`next-fullstack`) — 8 lessons
- [x] **13.** `route-handlers` — API Route Handlers (`route.ts`) *(Batch 3)*
- [x] **14.** `server-actions` — Server Actions & Forms *(Batch 3)*
- [x] **15.** `revalidation-cache` — `revalidatePath`, `revalidateTag` & Caching *(Batch 3)*
- [x] **16.** `proxy-middleware` — Middleware / Request Interception & Redirects *(Batch 4)*
- [x] **17.** `metadata-seo` — Static & Dynamic Metadata / SEO *(Batch 4)*
- [x] **18.** `auth-sessions` — Auth Patterns & Protected Routes *(Batch 4)*
- [x] **19.** `env-config` — Environment Variables & `next.config.ts` *(Batch 4)*
- [x] **20.** `database-prisma` — Connecting PostgreSQL / Prisma in Next.js *(Batch 4)*

### Group 4: Production & Capstone (`next-production`) — 5 lessons
- [x] **21.** `performance-bundle` — Performance, Code Splitting & Caching *(Batch 5)*
- [x] **22.** `i18n-routing` — Internationalization (`[locale]` Routing) *(Batch 5)*
- [x] **23.** `testing-next` — Testing Server Logic & Components *(Batch 5)*
- [x] **24.** `deploy-vercel` — Production Build & Deployment Checklist *(Batch 5)*
- [x] **25.** `blog-capstone-project` — Full-Stack Blog Project *(Batch 5 — single-page capstone)*

### Next.js Batch Log
- **Next.js Batch 1 (Lessons 01–05 — completes `next-basics`!):** `home` (single-page), `introduction`, `setup-structure`, `routing-pages`, `navigation-links` — written in `content/next-w3/batch-01.ts` with Exercises & Code Challenges in `content/next-w3/practice-b1-03.ts`, wired via `lib/seed/sync-next-w3.ts`, `/api/admin/tutorials/sync-next`, and `SyncNextW3Button.tsx`.
- **Next.js Batch 2 (Lessons 06–10 — opens `next-rendering`!):** `server-components`, `client-components`, `loading-errors`, `not-found-templates`, `data-fetching` — written in `content/next-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/next-w3/practice-b1-03.ts`.
- **Next.js Batch 3 (Lessons 11–15 — completes `next-rendering` & opens `next-fullstack`!):** `streaming-ssr`, `images-fonts`, `route-handlers`, `server-actions`, `revalidation-cache` — written in `content/next-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/next-w3/practice-b1-03.ts`.
- **Next.js Batch 4 (Lessons 16–20 — completes `next-fullstack`!):** `proxy-middleware`, `metadata-seo`, `auth-sessions`, `env-config`, `database-prisma` — written in `content/next-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/next-w3/practice-b4-05.ts`.
- **Next.js Batch 5 (Lessons 21–25 — Course Complete!):** `performance-bundle`, `i18n-routing`, `testing-next`, `deploy-vercel`, `blog-capstone-project` (single-page capstone) — written in `content/next-w3/batch-05.ts` with matching Exercises & Code Challenges for 21–24 in `content/next-w3/practice-b4-05.ts`. All 25 modern Next.js App Router chapters across 4 groups are now 100% complete.

---

## 15. Modern SQL & PostgreSQL Serial Checklist (`slug: 'sql'`)

Write **5 lessons per batch** (`content/sql-w3/batch-XX.ts`), keeping `home` and `ecommerce-db-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync SQL`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-sql`). Use `--` SQL comments inside ```text fences and offline-safe interactive HTML+CSS+JS table previews (no `window.alert()`).

### Group 1: SQL Fundamentals (`sql-basics`) — 10 lessons
- [x] **01.** `home` — SQL Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — What is SQL & Relational Databases *(Batch 1)*
- [x] **03.** `select-basics` — `SELECT` & Choosing Columns *(Batch 1)*
- [x] **04.** `distinct-alias` — `DISTINCT`, Aliases (`AS`) & Expressions *(Batch 1)*
- [x] **05.** `where-filtering` — Filtering Rows with `WHERE` *(Batch 1)*
- [x] **06.** `and-or-not` — `AND`, `OR`, `NOT` & Precedence *(Batch 2)*
- [x] **07.** `order-limit` — `ORDER BY`, `LIMIT` & `OFFSET` *(Batch 2)*
- [x] **08.** `between-in-like` — `BETWEEN`, `IN`, `LIKE` & `ILIKE` *(Batch 2)*
- [x] **09.** `null-values` — `NULL`, `IS NULL` & `COALESCE` *(Batch 2)*
- [x] **10.** `insert-update-delete` — `INSERT`, `UPDATE`, `DELETE` & `RETURNING` *(Batch 2)*

### Group 2: Joins & Aggregation (`sql-joins`) — 8 lessons
- [x] **11.** `aggregate-functions` — `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` *(Batch 3)*
- [x] **12.** `group-by-having` — `GROUP BY` & `HAVING` *(Batch 3)*
- [x] **13.** `primary-foreign-keys` — Primary Keys, Foreign Keys & Relations *(Batch 3)*
- [x] **14.** `inner-join` — `INNER JOIN` *(Batch 3)*
- [x] **15.** `left-right-full-join` — `LEFT`, `RIGHT` & `FULL OUTER JOIN` *(Batch 3)*
- [x] **16.** `self-cross-joins` — Self Joins & `CROSS JOIN` *(Batch 4)*
- [x] **17.** `union-set-ops` — `UNION`, `INTERSECT` & `EXCEPT` *(Batch 4)*
- [x] **18.** `case-when` — Conditional Logic (`CASE WHEN`) *(Batch 4)*

### Group 3: Schema Design & PostgreSQL (`sql-postgres`) — 7 lessons
- [x] **19.** `data-types` — PostgreSQL Data Types (`UUID`, `TIMESTAMPTZ`, `JSONB`) *(Batch 4)*
- [x] **20.** `create-alter-table` — `CREATE TABLE`, `ALTER TABLE` & `DROP` *(Batch 4)*
- [x] **21.** `constraints` — `NOT NULL`, `UNIQUE`, `CHECK` & `DEFAULT` *(Batch 5)*
- [x] **22.** `subqueries` — Subqueries & `EXISTS` *(Batch 5)*
- [x] **23.** `ctes-with` — Common Table Expressions (`WITH`) *(Batch 5)*
- [x] **24.** `window-functions` — Window Functions (`ROW_NUMBER`, `RANK`, `OVER`) *(Batch 5)*
- [x] **25.** `indexes-explain` — Indexes, `B-Tree` & `EXPLAIN ANALYZE` *(Batch 5)*

### Group 4: Transactions, Security & Project (`sql-real-world`) — 5 lessons
- [x] **26.** `transactions-acid` — Transactions (`BEGIN`, `COMMIT`, `ROLLBACK`) & ACID *(Batch 6)*
- [x] **27.** `views-functions` — Views & Basic PostgreSQL Functions *(Batch 6)*
- [x] **28.** `jsonb-postgres` — Querying `JSONB` & Arrays in PostgreSQL *(Batch 6)*
- [x] **29.** `security-injection` — SQL Injection Prevention & Parameterized Queries *(Batch 6)*
- [x] **30.** `ecommerce-db-project` — E-Commerce Analytics DB Project *(Batch 6 — single-page capstone)*

### SQL Batch Log
- **SQL Batch 1 (Lessons 01–05 — opens `sql-basics`!):** `home` (single-page), `introduction`, `select-basics`, `distinct-alias`, `where-filtering` — written in `content/sql-w3/batch-01.ts` with Exercises & Code Challenges in `content/sql-w3/practice-b1-03.ts`, wired via `lib/seed/sync-sql-w3.ts`, `/api/admin/tutorials/sync-sql`, and `SyncSqlW3Button.tsx`.
- **SQL Batch 2 (Lessons 06–10 — completes `sql-basics`!):** `and-or-not`, `order-limit`, `between-in-like`, `null-values`, `insert-update-delete` — written in `content/sql-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/sql-w3/practice-b1-03.ts`.
- **SQL Batch 3 (Lessons 11–15 — opens `sql-joins`! Halfway mark):** `aggregate-functions`, `group-by-having`, `primary-foreign-keys`, `inner-join`, `left-right-full-join` — written in `content/sql-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/sql-w3/practice-b1-03.ts`.
- **SQL Batch 4 (Lessons 16–20 — completes `sql-joins` & opens `sql-postgres`!):** `self-cross-joins`, `union-set-ops`, `case-when`, `data-types`, `create-alter-table` — written in `content/sql-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/sql-w3/practice-b4-06.ts`.
- **SQL Batch 5 (Lessons 21–25 — completes `sql-postgres`!):** `constraints`, `subqueries`, `ctes-with`, `window-functions`, `indexes-explain` — written in `content/sql-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/sql-w3/practice-b4-06.ts`.
- **SQL Batch 6 (Lessons 26–30 — Course Complete!):** `transactions-acid`, `views-functions`, `jsonb-postgres`, `security-injection`, `ecommerce-db-project` (single-page capstone) — written in `content/sql-w3/batch-06.ts` with matching Exercises & Code Challenges for 26–29 in `content/sql-w3/practice-b4-06.ts`. All 30 modern SQL & PostgreSQL chapters across 4 groups are now 100% complete.

---

## 16. Modern Python 3 Serial Checklist (`slug: 'python'`)

Write **5 lessons per batch** (`content/python-w3/batch-XX.ts`), keeping `home` and `expense-cli-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Python`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-python`). Static ```python code blocks render cleanly alongside offline HTML+CSS+JS interactive TryIt simulators (no `window.alert()`, only `tip|note|warn|important|solution` callout tags).

### Group 1: Python Fundamentals (`py-basics`) — 10 lessons
- [x] **01.** `home` — Python 3 Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — What is Python & Execution *(Batch 1)*
- [x] **03.** `syntax-indentation` — Syntax, Indentation & Comments *(Batch 1)*
- [x] **04.** `variables-types` — Variables & Dynamic Typing *(Batch 1)*
- [x] **05.** `numbers-math` — Numbers & Arithmetic Operators *(Batch 1)*
- [x] **06.** `strings-slicing` — Strings, Indexing & Slicing *(Batch 2)*
- [x] **07.** `string-methods-fstrings` — String Methods & `f-strings` *(Batch 2)*
- [x] **08.** `booleans-operators` — Booleans, Comparison & Logical Operators *(Batch 2)*
- [x] **09.** `if-else-match` — `if / elif / else` & `match / case` *(Batch 2)*
- [x] **10.** `user-input-casting` — Input, Type Casting & Truthiness *(Batch 2)*

### Group 2: Data Structures, Loops & Functions (`py-structures`) — 10 lessons
- [x] **11.** `lists-basics` — Python Lists & Indexing *(Batch 3)*
- [x] **12.** `list-methods-slicing` — List Methods, Sorting & Mutability *(Batch 3)*
- [x] **13.** `tuples-sets` — Tuples & Sets *(Batch 3)*
- [x] **14.** `dictionaries` — Dictionaries (`dict`), Keys & `.get()` *(Batch 3)*
- [x] **15.** `for-loops-range` — `for` Loops, `range()` & `enumerate()` *(Batch 3)*
- [x] **16.** `while-break-continue` — `while` Loops, `break` & `continue` *(Batch 4)*
- [x] **17.** `comprehensions` — List, Dict & Set Comprehensions *(Batch 4)*
- [x] **18.** `functions-params` — Functions (`def`), Default Args & `*args / **kwargs` *(Batch 4)*
- [x] **19.** `scope-lambda` — Scope (LEGB) & Lambda Functions *(Batch 4)*
- [x] **20.** `type-hints` — Modern Python Type Hints & Annotations *(Batch 4)*

### Group 3: OOP, Files & Modules (`py-intermediate`) — 10 lessons
- [x] **21.** `error-handling` — `try / except / finally` & Raising Exceptions *(Batch 5)*
- [x] **22.** `modules-packages` — Modules, `import` & `__name__ == '__main__'` *(Batch 5)*
- [x] **23.** `venv-pip` — Virtual Environments (`venv`) & Packages (`pip` / `uv`) *(Batch 5)*
- [x] **24.** `file-io-pathlib` — Reading/Writing Files (`with open`) & `pathlib` *(Batch 5)*
- [x] **25.** `json-csv` — Working with JSON & CSV Files *(Batch 5)*
- [x] **26.** `classes-objects` — OOP: Classes, `__init__` & `self` *(Batch 6)*
- [x] **27.** `inheritance-dunder` — Inheritance, `super()` & Dunder Methods *(Batch 6)*
- [x] **28.** `dataclasses-enums` — `@dataclass` & `Enum` *(Batch 6)*
- [x] **29.** `iterators-generators` — Iterators, Generators (`yield`) & Lazy Memory *(Batch 6)*
- [x] **30.** `decorators-closures` — Closures & `@decorators` *(Batch 6)*

### Group 4: Real-World Python, APIs & Project (`py-real-world`) — 10 lessons
- [x] **31.** `datetime-timezone` — `datetime`, `timedelta` & `zoneinfo` *(Batch 7)*
- [x] **32.** `regex-re` — Regular Expressions (`re` Module) *(Batch 7)*
- [x] **33.** `http-apis` — Calling REST APIs (`urllib` / `httpx`) *(Batch 7)*
- [x] **34.** `async-asyncio` — Async Python (`async / await` & `asyncio`) *(Batch 7)*
- [x] **35.** `testing-pytest` — Unit Testing with `pytest` & `assert` *(Batch 7)*
- [x] **36.** `sqlite-python` — Embedded Databases with `sqlite3` *(Batch 8)*
- [x] **37.** `fastapi-intro` — Building Modern APIs with FastAPI *(Batch 8)*
- [x] **38.** `cli-env-secrets` — CLI Tools (`argparse`) & Environment Variables *(Batch 8)*
- [x] **39.** `best-practices-lint` — Pythonic Code, PEP 8 & `ruff` / `mypy` *(Batch 8)*
- [x] **40.** `expense-cli-project` — Capstone: Expense Tracker CLI & JSON Report *(Batch 8 — single-page capstone)*

### Python Batch Log
- **Python Batch 1 (Lessons 01–05 — opens `py-basics`!):** `home` (single-page), `introduction`, `syntax-indentation`, `variables-types`, `numbers-math` — written in `content/python-w3/batch-01.ts` with Exercises & Code Challenges in `content/python-w3/practice-b1-04.ts`, wired via `lib/seed/sync-python-w3.ts`, `/api/admin/tutorials/sync-python`, and `SyncPythonW3Button.tsx`.
- **Python Batch 2 (Lessons 06–10 — completes `py-basics`!):** `strings-slicing`, `string-methods-fstrings`, `booleans-operators`, `if-else-match`, `user-input-casting` — written in `content/python-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/python-w3/practice-b1-04.ts`.
- **Python Batch 3 (Lessons 11–15 — opens `py-structures`!):** `lists-basics`, `list-methods-slicing`, `tuples-sets`, `dictionaries`, `for-loops-range` — written in `content/python-w3/batch-03.ts` with matching Exercises & Code Challenges in `content/python-w3/practice-b1-04.ts`.
- **Python Batch 4 (Lessons 16–20 — completes `py-structures`! Halfway mark):** `while-break-continue`, `comprehensions`, `functions-params`, `scope-lambda`, `type-hints` — written in `content/python-w3/batch-04.ts` with matching Exercises & Code Challenges in `content/python-w3/practice-b1-04.ts`.
- **Python Batch 5 (Lessons 21–25 — opens `py-intermediate`!):** `error-handling`, `modules-packages`, `venv-pip`, `file-io-pathlib`, `json-csv` — written in `content/python-w3/batch-05.ts` with matching Exercises & Code Challenges in `content/python-w3/practice-b5-08.ts`.
- **Python Batch 6 (Lessons 26–30 — completes `py-intermediate`!):** `classes-objects`, `inheritance-dunder`, `dataclasses-enums`, `iterators-generators`, `decorators-closures` — written in `content/python-w3/batch-06.ts` with matching Exercises & Code Challenges in `content/python-w3/practice-b5-08.ts`.
- **Python Batch 7 (Lessons 31–35 — opens `py-real-world`!):** `datetime-timezone`, `regex-re`, `http-apis`, `async-asyncio`, `testing-pytest` — written in `content/python-w3/batch-07.ts` with matching Exercises & Code Challenges in `content/python-w3/practice-b5-08.ts`.
- **Python Batch 8 (Lessons 36–40 — Course Complete!):** `sqlite-python`, `fastapi-intro`, `cli-env-secrets`, `best-practices-lint`, `expense-cli-project` (single-page capstone) — written in `content/python-w3/batch-08.ts` with matching Exercises & Code Challenges for 36–39 in `content/python-w3/practice-b5-08.ts`. All 40 modern Python 3 chapters across 4 groups are now 100% complete.

---

## 17. Modern Git & GitHub Serial Checklist (`slug: 'git'`)

Write **5 lessons per batch** (`content/git-w3/batch-XX.ts`), keeping `home` and `open-source-pr-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Git`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-git`). Static ```bash code blocks render cleanly alongside offline HTML+CSS+JS interactive TryIt terminal simulators (no `window.alert()`, only `tip|note|warn|important|solution` callout tags).

### Group 1: Git Foundations (`git-basics`) — 5 lessons
- [x] **01.** `home` — Git & GitHub Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — What is Version Control & Git *(Batch 1)*
- [x] **03.** `setup-init` — Installing Git, `git config` & `git init` *(Batch 1)*
- [x] **04.** `staging-commits` — Working Tree, Staging (`git add`) & `git commit` *(Batch 1)*
- [x] **05.** `status-log-diff` — `git status`, `git log`, `.gitignore` & `git diff` *(Batch 1)*

### Group 2: Branching, Merging & GitHub (`git-collab`) — 5 lessons
- [x] **06.** `branching-basics` — Branches (`git branch`, `git switch` / `checkout`) *(Batch 2)*
- [x] **07.** `merging-conflicts` — Merging & Resolving Merge Conflicts *(Batch 2)*
- [x] **08.** `remotes-github` — GitHub Remotes (`origin`), `push`, `pull` & `fetch` *(Batch 2)*
- [x] **09.** `cloning-forking-pr` — Cloning, Forking & Pull Requests (PRs) *(Batch 2)*
- [x] **10.** `undo-restore-reset` — Undoing Safely: `git restore`, `revert` & `reset` *(Batch 2)*

### Group 3: Advanced Workflows & Capstone (`git-pro`) — 5 lessons
- [x] **11.** `rebase-squash` — Clean History with `git rebase` & Interactive Squash *(Batch 3)*
- [x] **12.** `stash-cherrypick-tags` — `git stash`, `cherry-pick` & Release Tags (`v1.0.0`) *(Batch 3)*
- [x] **13.** `github-actions-ci` — GitHub Issues, Branch Protection & Actions CI Basics *(Batch 3)*
- [x] **14.** `team-workflows-best-practices` — Conventional Commits, Feature Branches & Security (`.env`) *(Batch 3)*
- [x] **15.** `open-source-pr-project` — Capstone: Full Branch → Commit → PR Collaboration Workflow *(Batch 3 — single-page capstone)*

### Git & GitHub Batch Log
- **Git Batch 1 (Lessons 01–05 — completes `git-basics`!):** `home` (single-page), `introduction`, `setup-init`, `staging-commits`, `status-log-diff` — written in `content/git-w3/batch-01.ts` with Exercises & Code Challenges in `content/git-w3/practice-b1-03.ts`, wired via `lib/seed/sync-git-w3.ts`, `/api/admin/tutorials/sync-git`, and `SyncGitW3Button.tsx`.
- **Git Batch 2 (Lessons 06–10 — completes `git-collab`!):** `branching-basics`, `merging-conflicts`, `remotes-github`, `cloning-forking-pr`, `undo-restore-reset` — written in `content/git-w3/batch-02.ts` with matching Exercises & Code Challenges in `content/git-w3/practice-b1-03.ts`.
- **Git Batch 3 (Lessons 11–15 — Course & Roadmap 100% Complete!):** `rebase-squash`, `stash-cherrypick-tags`, `github-actions-ci`, `team-workflows-best-practices`, `open-source-pr-project` (single-page capstone) — written in `content/git-w3/batch-03.ts` with matching Exercises & Code Challenges for 11–14 in `content/git-w3/practice-b1-03.ts`. All 15 modern Git & GitHub chapters across 3 groups (and all 11 DevSchool roadmap courses!) are now 100% complete.

---

## 18. W3Schools Bootstrap 5 Serial Checklist (`slug: 'bootstrap'`)

Write **5 lessons per batch** (`content/bootstrap-w3/batch-XX.ts`), keeping `home` and `portfolio-dashboard-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Bootstrap`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-bootstrap`). Offline-safe TryIt sandboxes mirror Bootstrap 5 styling in `<style>` + vanilla JS (no `window.alert()`, only `tip|note|warn|important|solution` callout tags).

### Group 1: Bootstrap 5 Basics (`bs-basics`) — 7 lessons
- [x] **01.** `home` — Bootstrap 5 Home *(Batch 1 — single-page)*
- [x] **02.** `get-started` — Bootstrap 5 Get Started (CDN & Bundle) *(Batch 1)*
- [x] **03.** `containers` — Bootstrap 5 Containers *(Batch 1)*
- [x] **04.** `grid-basic` — Bootstrap 5 Grid Basic *(Batch 1)*
- [x] **05.** `typography` — Bootstrap 5 Typography *(Batch 1)*
- [x] **06.** `colors` — Bootstrap 5 Colors *(Batch 2)*
- [x] **07.** `tables` — Bootstrap 5 Tables *(Batch 2)*

### Group 2: Core UI Components (`bs-components`) — 8 lessons
- [x] **08.** `images-alerts` — Bootstrap 5 Images & Alerts *(Batch 2)*
- [x] **09.** `buttons-badges` — Bootstrap 5 Buttons, Button Groups & Badges *(Batch 2)*
- [x] **10.** `progress-spinners` — Bootstrap 5 Progress Bars & Spinners *(Batch 2)*
- [x] **11.** `cards` — Bootstrap 5 Cards *(Batch 3)*
- [x] **12.** `dropdowns-collapse` — Bootstrap 5 Dropdowns & Collapse / Accordion *(Batch 3)*
- [x] **13.** `navs-tabs` — Bootstrap 5 Navs, Tabs & Pills *(Batch 3)*
- [x] **14.** `navbar` — Bootstrap 5 Responsive Navbar *(Batch 3)*
- [x] **15.** `carousel-modal` — Bootstrap 5 Modal, Carousel & Toast *(Batch 3)*

### Group 3: Forms & Utilities (`bs-forms-utils`) — 5 lessons
- [x] **16.** `forms-inputs` — Bootstrap 5 Forms & Floating Labels *(Batch 4)*
- [x] **17.** `select-checks-range` — Bootstrap 5 Select, Checks & Range *(Batch 4)*
- [x] **18.** `form-validation` — Bootstrap 5 Form Validation *(Batch 4)*
- [x] **19.** `flex-utilities` — Bootstrap 5 Flex Utilities *(Batch 4)*
- [x] **20.** `spacing-sizing-helpers` — Bootstrap 5 Spacing & Dark Mode *(Batch 4)*

### Group 4: Grid Mastery & Project (`bs-grid-project`) — 5 lessons
- [x] **21.** `grid-breakpoints` — Bootstrap 5 Grid Breakpoints *(Batch 5)*
- [x] **22.** `grid-advanced` — Bootstrap 5 Offsets, Ordering & Nesting *(Batch 5)*
- [x] **23.** `icons-customization` — Bootstrap Icons & Customization *(Batch 5)*
- [x] **24.** `best-practices` — Bootstrap 5 Best Practices *(Batch 5)*
- [x] **25.** `portfolio-dashboard-project` — Capstone: Responsive SaaS Dashboard *(Batch 5 — single-page capstone)*

### Bootstrap 5 Batch Log
- **Bootstrap Batches 1–5 (Lessons 01–25 — Course Complete!):** `batch-01.ts` through `batch-05.ts` with Exercises & Code Challenges in `practice-b1-03.ts` and `practice-b4-05.ts`, wired via `lib/seed/sync-bootstrap-w3.ts`, `/api/admin/tutorials/sync-bootstrap`, and `SyncBootstrapW3Button.tsx`. All 25 Bootstrap 5 chapters across 4 groups are 100% complete.

---

## 19. W3Schools Sass / SCSS Serial Checklist (`slug: 'sass'`)

Write **5 lessons per batch** (`content/sass-w3/batch-XX.ts`), keeping `home` and `design-system-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Sync live via **`Sync Sass`** button on `/admin/tutorials` (`POST /api/admin/tutorials/sync-sass`).

### Group 1: Sass Basics & Syntax (`sass-basics`) — 5 lessons
- [x] **01.** `home` — Sass / SCSS Home *(Batch 1 — single-page)*
- [x] **02.** `introduction` — SCSS vs Indented Syntax *(Batch 1)*
- [x] **03.** `setup-compilation` — Setup & Compilation with Dart Sass *(Batch 1)*
- [x] **04.** `variables-scope` — Variables, `!default` & Scope *(Batch 1)*
- [x] **05.** `nesting-parent-selector` — Nesting & Parent Selector (`&`) *(Batch 1)*

### Group 2: Partials, Mixins & Logic (`sass-modular`) — 5 lessons
- [x] **06.** `partials-use-forward` — Partials, `@use` & `@forward` *(Batch 2)*
- [x] **07.** `mixins-include` — `@mixin` & `@include` *(Batch 2)*
- [x] **08.** `extend-inheritance` — `@extend` & `%placeholder` *(Batch 2)*
- [x] **09.** `operators-functions` — Math Operators & Custom `@function` *(Batch 2)*
- [x] **10.** `lists-maps` — Lists & Maps *(Batch 2)*

### Group 3: Control Flow, Modules & Project (`sass-pro`) — 5 lessons
- [x] **11.** `conditionals-if-else` — `@if`, `@else if` & `@else` *(Batch 3)*
- [x] **12.** `loops-each-for-while` — Loops (`@each`, `@for`, `@while`) *(Batch 3)*
- [x] **13.** `builtin-modules` — Built-in Modules (`sass:color`, `sass:string`, `sass:map`) *(Batch 3)*
- [x] **14.** `architecture-best-practices` — 7-1 Architecture & Best Practices *(Batch 3)*
- [x] **15.** `design-system-project` — Capstone: Modular SCSS Design System Kit *(Batch 3 — single-page capstone)*

### Sass Batch Log
- **Sass Batches 1–3 (Lessons 01–15 — Course Complete!):** `batch-01.ts` through `batch-03.ts` with Exercises & Code Challenges in `practice.ts`, wired via `lib/seed/sync-sass-w3.ts`, `/api/admin/tutorials/sync-sass`, and `SyncSassW3Button.tsx`. All 15 Sass / SCSS chapters across 3 groups are 100% complete.

---

## 20. W3Schools Vue.js 3 Serial Checklist (`slug: 'vue'`)

Write **strictly 5 lessons per batch** (`content/vue-w3/batch-XX.ts`), keeping `home` and the final capstone single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Live TryIt sandboxes load Vue 3.5 via jsDelivr CDN. Sync live via Admin Sync Center (`POST /api/admin/tutorials/sync-vue` or Smart Sync).

### Group 1: Vue Basics & Directives (`vue-basics`) — 7 lessons
- [x] **01.** `home` — Vue.js 3 Home *(Batch 1 — single-page)*
- [x] **02.** `intro-setup` — Vue Intro & CDN / Vite Setup *(Batch 1)*
- [x] **03.** `templates-interpolation` — Templates & Text Interpolation (`{{ }}`) *(Batch 1)*
- [x] **04.** `directives-bind-if` — Directives: `v-bind`, `v-if` & `v-show` *(Batch 1)*
- [x] **05.** `events-v-for` — `v-for` Loops, `:key` & Events (`v-on` / `@`) *(Batch 1)*
- [x] **06.** `v-model-forms` — Two-Way Binding (`v-model`) & Form Modifiers *(Batch 2)*
- [x] **07.** `reactivity-ref-reactive` — Reactivity Core: `ref()` vs `reactive()` *(Batch 2)*

### Group 2: Computed, Watchers & Components (`vue-components`) — 8 lessons
- [x] **08.** `computed-properties` — Computed Properties & Caching vs Methods *(Batch 2)*
- [x] **09.** `watchers-watch-effect` — Watchers (`watch` & `watchEffect`) *(Batch 2)*
- [x] **10.** `lifecycle-template-refs` — Lifecycle Hooks (`onMounted`) & Template Refs *(Batch 2)*
- [x] **11.** `components-sfc` — Components & Single-File Components (`.vue`) *(Batch 3)*
- [x] **12.** `props-validation` — Props & One-Way Data Flow *(Batch 3)*
- [x] **13.** `events-emit` — Custom Events (`defineEmits` / `emit`) *(Batch 3)*
- [x] **14.** `component-v-model` — Component `v-model` (`defineModel`) *(Batch 3)*
- [x] **15.** `fallthrough-attrs` — Fallthrough Attributes & Inherited Classes *(Batch 3)*

### Group 3: Composition API, Slots & Routing (`vue-composition`) — 5 lessons
- [x] **16.** `slots-named-scoped` — Slots, Named Slots & Scoped Slots *(Batch 4)*
- [x] **17.** `provide-inject` — Dependency Injection (`provide` & `inject`) *(Batch 4)*
- [x] **18.** `composables-reuse` — Custom Composables (`useFetch`, `useStorage`) *(Batch 4)*
- [x] **19.** `dynamic-teleport-transition` — `<component :is>`, `<Teleport>` & `<Transition>` *(Batch 4)*
- [x] **20.** `vue-router-basics` — Vue Router Basics, Params & Navigation *(Batch 4)*

### Group 4: Pinia State, API & Project (`vue-pro`) — 5 lessons
- [x] **21.** `pinia-state-store` — Global State Management with Pinia *(Batch 5)*
- [x] **22.** `http-async-suspense` — Async APIs, `fetch()` & `<Suspense>` *(Batch 5)*
- [x] **23.** `testing-vitest` — Component Testing Basics with Vitest *(Batch 5)*
- [x] **24.** `performance-best-practices` — Production Optimization & Common Pitfalls *(Batch 5)*
- [x] **25.** `task-board-project` — Capstone: Reactive Vue 3 Task & Budget App *(Batch 5 — single-page capstone)*

### Vue.js 3 Batch Log
- **Vue Batch 1 (Lessons 01–05 — opens `vue-basics`!):** `home` (single-page), `intro-setup`, `templates-interpolation`, `directives-bind-if`, `events-v-for` — written in `content/vue-w3/batch-01.ts` with Exercises & Code Challenges in `content/vue-w3/practice-b1.ts`, wired via `lib/seed/sync-vue-w3.ts`, `/api/admin/tutorials/sync-vue`, and registered in `lib/seed/sync-registry.ts`.
- **Vue Batch 2 (Lessons 06–10 — finishes `vue-basics` & opens `vue-components`!):** `v-model-forms`, `reactivity-ref-reactive`, `computed-properties`, `watchers-watch-effect`, `lifecycle-template-refs` — written in `content/vue-w3/batch-02.ts` with Exercises & Code Challenges in `content/vue-w3/practice-b2.ts`, wired in `content/vue-w3/index.ts`.
- **Vue Batch 3 (Lessons 11–15 — completes `vue-components`!):** `components-sfc`, `props-validation`, `events-emit`, `component-v-model`, `fallthrough-attrs` — written in `content/vue-w3/batch-03.ts` with Exercises & Code Challenges in `content/vue-w3/practice-b3.ts`, wired in `content/vue-w3/index.ts`.
- **Vue Batch 4 (Lessons 16–20 — completes `vue-composition`!):** `slots-named-scoped`, `provide-inject`, `composables-reuse`, `dynamic-teleport-transition`, `vue-router-basics` — written in `content/vue-w3/batch-04.ts` with Exercises & Code Challenges in `content/vue-w3/practice-b4.ts`, wired in `content/vue-w3/index.ts`.
- **Vue Batch 5 (Lessons 21–25 — Course Complete!):** `pinia-state-store`, `http-async-suspense`, `testing-vitest`, `performance-best-practices`, `task-board-project` (single-page capstone) — written in `content/vue-w3/batch-05.ts` with Exercises & Code Challenges in `content/vue-w3/practice-b5.ts`, wired in `content/vue-w3/index.ts`. All 25 Vue.js 3 chapters across 4 groups are 100% complete.

---

## 21. Modern Angular 19+ Serial Checklist (`slug: 'angular'`)

Write **strictly 5 lessons per batch** (`content/angular-w3/batch-XX.ts`), keeping `home` and `task-tracker-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Static `.ts` code blocks use modern Standalone + Signals syntax alongside runnable interactive HTML/JS TryIt simulations. Sync live via Admin Sync Center (`POST /api/admin/tutorials/sync-angular`).

### Group 1: Angular Basics & Templates (`angular-basics`) — 7 lessons
- [x] **01.** `home` — Angular Tutorial Home *(Batch 1 — single-page)*
- [x] **02.** `intro-cli-setup` — Angular Intro, CLI & Standalone Architecture *(Batch 1)*
- [x] **03.** `components-templates` — Components, Templates & Interpolation (`{{ }}`) *(Batch 1)*
- [x] **04.** `data-event-binding` — Property (`[]`), Event (`()`) & Class/Style Binding *(Batch 1)*
- [x] **05.** `control-flow` — Modern Control Flow (`@if`, `@for`, `@switch`) *(Batch 1)*
- [x] **06.** `signals-core` — Angular Signals (`signal`, `computed`, `effect`) *(Batch 2)*
- [x] **07.** `pipes-formatting` — Built-in & Custom Pipes (`| date`, `| currency`) *(Batch 2)*

### Group 2: Components & Forms (`angular-components`) — 8 lessons
- [x] **08.** `inputs-outputs` — Signal Inputs (`input()`) & Outputs (`output()`) *(Batch 2)*
- [x] **09.** `two-way-model` — Two-Way Binding (`[(ngModel)]` & `model()`) *(Batch 2)*
- [x] **10.** `lifecycle-viewchild` — Lifecycle Hooks & `viewChild()` Queries *(Batch 2)*
- [x] **11.** `content-projection` — Content Projection (`<ng-content>`) *(Batch 3)*
- [x] **12.** `directives-custom` — Attribute & Structural Directives *(Batch 3)*
- [x] **13.** `template-forms` — Template-Driven Forms & Validation *(Batch 3)*
- [x] **14.** `reactive-forms` — Reactive Forms (`FormGroup`, `FormControl`) *(Batch 3)*
- [x] **15.** `custom-validators` — Custom & Cross-Field Form Validators *(Batch 3)*

### Group 3: Services, DI, RxJS & Routing (`angular-architecture`) — 5 lessons
- [x] **16.** `services-di` — Services & Dependency Injection (`inject()`) *(Batch 4)*
- [x] **17.** `rxjs-observables` — RxJS Basics (`Observable`, `map`, `switchMap`) *(Batch 4)*
- [x] **18.** `http-client-api` — `HttpClient`, API Fetching & Error Handling *(Batch 4)*
- [x] **19.** `http-interceptors` — HTTP Interceptors & Auth Headers *(Batch 4)*
- [x] **20.** `angular-router` — Angular Router, Params, Lazy Loading & Guards *(Batch 4)*

### Group 4: Signals Interop, Perf & Project (`angular-pro`) — 5 lessons
- [x] **21.** `signals-rxjs-interop` — Signals & RxJS Interop (`toSignal`, `resource`) *(Batch 5)*
- [x] **22.** `defer-blocks-ssr` — Deferrable Views (`@defer`) & Hydration *(Batch 5)*
- [x] **23.** `change-detection-perf` — Change Detection, OnPush & Performance *(Batch 5)*
- [x] **24.** `testing-jasmine-vitest` — Unit Testing Components & Services *(Batch 5)*
- [x] **25.** `task-tracker-project` — Capstone: Modern Angular Task & Expense Tracker *(Batch 5 — single-page capstone)*

### Angular Batch Log
- **Angular Batch 1 (Lessons 01–05 — opens `angular-basics`!):** `home` (single-page), `intro-cli-setup`, `components-templates`, `data-event-binding`, `control-flow` — written in `content/angular-w3/batch-01.ts` with Exercises & Code Challenges in `content/angular-w3/practice-b1.ts`, wired via `lib/seed/sync-angular-w3.ts`, `/api/admin/tutorials/sync-angular`, and registered in `lib/seed/sync-registry.ts`.
- **Angular Batch 2 (Lessons 06–10 — finishes `angular-basics` & opens `angular-components`!):** `signals-core`, `pipes-formatting`, `inputs-outputs`, `two-way-model`, `lifecycle-viewchild` — written in `content/angular-w3/batch-02.ts` with Exercises & Code Challenges in `content/angular-w3/practice-b2.ts`, wired in `content/angular-w3/index.ts`.
- **Angular Batch 3 (Lessons 11–15 — completes `angular-components`!):** `content-projection`, `directives-custom`, `template-forms`, `reactive-forms`, `custom-validators` — written in `content/angular-w3/batch-03.ts` with Exercises & Code Challenges in `content/angular-w3/practice-b3.ts`, wired in `content/angular-w3/index.ts`.
- **Angular Batch 4 (Lessons 16–20 — completes `angular-architecture`!):** `services-di`, `rxjs-observables`, `http-client-api`, `http-interceptors`, `angular-router` — written in `content/angular-w3/batch-04.ts` with Exercises & Code Challenges in `content/angular-w3/practice-b4.ts`, wired in `content/angular-w3/index.ts`.
- **Angular Batch 5 (Lessons 21–25 — Course Complete!):** `signals-rxjs-interop`, `defer-blocks-ssr`, `change-detection-perf`, `testing-jasmine-vitest`, `task-tracker-project` (single-page capstone) — written in `content/angular-w3/batch-05.ts` with Exercises & Code Challenges for 21–24 in `content/angular-w3/practice-b5.ts`, wired in `content/angular-w3/index.ts`. All 25 Modern Angular 19+ chapters across 4 groups are now 100% complete.

---

## 22. C Programming Serial Checklist (`slug: 'c'`)

Write **strictly 5 lessons per batch** (`content/c-w3/batch-XX.ts`), keeping `home` and `student-records-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Static `c` (C11/C17) code blocks pair with offline-safe interactive HTML/JS TryIt simulations. Sync live via Admin Sync Center (`POST /api/admin/tutorials/sync-c`).

### Group 1: C Basics & Control Flow (`c-basics`) — 9 lessons
- [x] **01.** `home` — C Programming Tutorial Home *(Batch 1 — single-page)*
- [x] **02.** `intro-setup` — Intro, History & GCC Setup *(Batch 1)*
- [x] **03.** `syntax-output` — Syntax, `main()`, `printf()` & Comments *(Batch 1)*
- [x] **04.** `variables-datatypes` — Variables, Data Types & Format Specifiers *(Batch 1)*
- [x] **05.** `constants-typecasting` — Constants (`const`, `#define`) & Type Casting *(Batch 1)*
- [x] **06.** `operators` — Operators & Precedence *(Batch 2)*
- [x] **07.** `booleans-ifelse` — Booleans (`<stdbool.h>`) & `if / else if / else` *(Batch 2)*
- [x] **08.** `switch-ternary` — `switch`, `case` & Ternary Operator *(Batch 2)*
- [x] **09.** `loops-break-continue` — `for`, `while`, `do-while`, `break` & `continue` *(Batch 2)*

### Group 2: Arrays, Strings & Functions (`c-arrays-functions`) — 8 lessons
- [x] **10.** `arrays-1d` — 1D Arrays & Traversal *(Batch 2)*
- [x] **11.** `arrays-2d` — 2D Arrays & Matrices *(Batch 3)*
- [x] **12.** `strings-basics` — C Strings (`char[]` & Null Terminator `\0`) *(Batch 3)*
- [x] **13.** `string-functions` — String Functions (`<string.h>`) *(Batch 3)*
- [x] **14.** `user-input-scanf` — User Input (`scanf`, `fgets` & Buffer Safety) *(Batch 3)*
- [x] **15.** `functions-basics` — Functions, Parameters & Prototypes *(Batch 3)*
- [x] **16.** `scope-recursion` — Variable Scope, `static` & Recursion *(Batch 4)*
- [x] **17.** `math-stdlib` — Standard Math & Utility Libraries (`<math.h>`, `<stdlib.h>`) *(Batch 4)*

### Group 3: Pointers, Memory & Structs (`c-pointers-memory`) — 7 lessons
- [x] **18.** `memory-addresses` — Memory Layout & Address Operator (`&`) *(Batch 4)*
- [x] **19.** `pointers-basics` — Pointers Basics (`*`, Dereferencing, `NULL`) *(Batch 4)*
- [x] **20.** `pointers-arrays` — Pointers & Array Arithmetic *(Batch 4)*
- [x] **21.** `pointers-functions` — Pass by Reference & Function Pointers *(Batch 5)*
- [x] **22.** `dynamic-memory` — Dynamic Memory (`malloc`, `calloc`, `realloc`, `free`) *(Batch 5)*
- [x] **23.** `structs-typedef` — Structs, Nested Structs & `typedef` *(Batch 5)*
- [x] **24.** `unions-enums` — Unions, Enums & Bitfields Basics *(Batch 5)*

### Group 4: File I/O, Preprocessor & Capstone (`c-files-project`) — 6 lessons
- [x] **25.** `file-io-basics` — Text File I/O (`fopen`, `fprintf`, `fgets`, `fclose`) *(Batch 5)*
- [x] **26.** `binary-files-seek` — Binary Files (`fread`, `fwrite`, `fseek`) *(Batch 6)*
- [x] **27.** `preprocessor-macros` — Preprocessor, Macros & Header Guards *(Batch 6)*
- [x] **28.** `cli-args-errors` — CLI Arguments (`argc`/`argv`) & Error Handling (`errno`) *(Batch 6)*
- [x] **29.** `debugging-best-practices` — Debugging, Sanitizers & Safe C Habits *(Batch 6)*
- [x] **30.** `student-records-project` — Capstone: CLI Student Records Manager *(Batch 6 — single-page capstone)*

### C Programming Batch Log
- **C Batch 1 (Lessons 01–05 — opens `c-basics`!):** `home` (single-page), `intro-setup`, `syntax-output`, `variables-datatypes`, `constants-typecasting` — written in `content/c-w3/batch-01.ts` with Exercises & Code Challenges in `content/c-w3/practice-b1.ts`, wired via `lib/seed/sync-c-w3.ts`, `/api/admin/tutorials/sync-c`, and registered in `lib/seed/sync-registry.ts`.
- **C Batch 2 (Lessons 06–10 — finishes `c-basics` & opens `c-arrays-functions`!):** `operators`, `booleans-ifelse`, `switch-ternary`, `loops-break-continue`, `arrays-1d` — written in `content/c-w3/batch-02.ts` with Exercises & Code Challenges in `content/c-w3/practice-b2.ts`, wired in `content/c-w3/index.ts`.
- **C Batch 3 (Lessons 11–15 — continues `c-arrays-functions`!):** `arrays-2d`, `strings-basics`, `string-functions`, `user-input-scanf`, `functions-basics` — written in `content/c-w3/batch-03.ts` with Exercises & Code Challenges in `content/c-w3/practice-b3.ts`, wired in `content/c-w3/index.ts`.
- **C Batch 4 (Lessons 16–20 — finishes `c-arrays-functions` & opens `c-pointers-memory`!):** `scope-recursion`, `math-stdlib`, `memory-addresses`, `pointers-basics`, `pointers-arrays` — written in `content/c-w3/batch-04.ts` with Exercises & Code Challenges in `content/c-w3/practice-b4.ts`, wired in `content/c-w3/index.ts`.
- **C Batch 5 (Lessons 21–25 — finishes `c-pointers-memory` & opens `c-files-project`!):** `pointers-functions`, `dynamic-memory`, `structs-typedef`, `unions-enums`, `file-io-basics` — written in `content/c-w3/batch-05.ts` with Exercises & Code Challenges in `content/c-w3/practice-b5.ts`, wired in `content/c-w3/index.ts`.
- **C Batch 6 (Lessons 26–30 — Course Complete!):** `binary-files-seek`, `preprocessor-macros`, `cli-args-errors`, `debugging-best-practices`, `student-records-project` (single-page capstone) — written in `content/c-w3/batch-06.ts` with Exercises & Code Challenges for 26–29 in `content/c-w3/practice-b6.ts`, wired in `content/c-w3/index.ts`. All 30 C11/C17 chapters across 4 groups are now 100% complete!

---

## 23. Modern C++20 Serial Checklist (`slug: 'cpp'`)

Write **strictly 5 lessons per batch** (`content/cpp-w3/batch-XX.ts`), keeping `home` and `bank-system-project` single-page and all concept chapters as 3 nested sub-lessons `[Topic, Exercises, Code Challenge]`. Static `cpp` (Modern C++20/C++23) code blocks pair with offline-safe interactive HTML/JS TryIt simulations. Sync live via Admin Sync Center (`POST /api/admin/tutorials/sync-cpp`).

### Group 1: C++ Basics & Core Syntax (`cpp-basics`) — 9 lessons
- [x] **01.** `home` — C++ Programming Tutorial Home *(Batch 1 — single-page)*
- [x] **02.** `intro-setup` — Intro, C vs C++ & `g++` Setup *(Batch 1)*
- [x] **03.** `syntax-cout-cin` — Syntax, `std::cout`, `std::cin` & Namespaces *(Batch 1)*
- [x] **04.** `variables-datatypes` — Variables, Brace Init `{}`, `auto` & `constexpr` *(Batch 1)*
- [x] **05.** `operators-strings` — Operators, `std::string` & `std::getline` *(Batch 1)*
- [x] **06.** `booleans-conditions` — Booleans, `if / else`, `switch` & Ternary *(Batch 2)*
- [x] **07.** `loops-range-for` — Loops & Range-Based `for` *(Batch 2)*
- [x] **08.** `functions-overloading` — Functions, Default Args & Overloading *(Batch 2)*
- [x] **09.** `references-pointers` — References (`&`), `const&` & Raw Pointers *(Batch 2)*

### Group 2: Object-Oriented C++ (`cpp-oop`) — 9 lessons
- [x] **10.** `classes-objects` — Classes, Objects & Member Functions *(Batch 2)*
- [x] **11.** `constructors-destructors` — Constructors, Initializer Lists & Destructors *(Batch 3)*
- [x] **12.** `encapsulation-const` — Encapsulation, Access Specifiers & `const` Methods *(Batch 3)*
- [x] **13.** `inheritance-basics` — Inheritance & `protected` Access *(Batch 3)*
- [x] **14.** `polymorphism-virtual` — Polymorphism, `virtual`, `override` & Abstract Classes *(Batch 3)*
- [x] **15.** `operator-overloading` — Operator Overloading & Friend Functions *(Batch 3)*
- [x] **16.** `rule-of-zero-five` — Copy/Move Semantics & Rule of Zero/Five *(Batch 4)*
- [x] **17.** `exceptions-raii` — Exceptions & RAII Resource Safety *(Batch 4)*
- [x] **18.** `namespaces-modules` — Namespaces, Headers & C++20 Modules Intro *(Batch 4)*

### Group 3: Templates, STL & Modern C++ (`cpp-stl`) — 9 lessons
- [x] **19.** `templates-basics` — Function & Class Templates *(Batch 4)*
- [x] **20.** `std-vector-array` — `std::vector`, `std::array` & `std::span` *(Batch 4)*
- [x] **21.** `std-map-set` — `std::map`, `std::unordered_map` & `std::set` *(Batch 5)*
- [x] **22.** `std-stack-queue-pair` — `std::stack`, `std::queue`, `std::priority_queue` & `std::pair` *(Batch 5)*
- [x] **23.** `iterators-algorithms` — Iterators & `<algorithm>` (`sort`, `find`, `transform`) *(Batch 5)*
- [x] **24.** `lambdas-closures` — Lambda Expressions & Closures *(Batch 5)*
- [x] **25.** `smart-pointers` — Smart Pointers (`unique_ptr`, `shared_ptr`, `weak_ptr`) *(Batch 5)*
- [x] **26.** `string-view-optional` — `std::string_view`, `std::optional` & `std::variant` *(Batch 6)*
- [x] **27.** `file-streams` — File Streams (`ifstream`, `ofstream`, `stringstream`) *(Batch 6)*

### Group 4: C++20, Concurrency & Competitive Programming (`cpp-pro`) — 8 lessons
- [x] **28.** `ranges-concepts` — C++20 Ranges, Views & Concepts *(Batch 6)*
- [x] **29.** `concurrency-threads` — Concurrency (`std::thread`, `mutex`, `async`) *(Batch 6)*
- [x] **30.** `fast-io-cp` — Fast I/O & Competitive Programming Template *(Batch 6)*
- [ ] **31.** `stl-cp-patterns` — Prefix Sums, Two Pointers & Binary Search in STL *(Batch 7)*
- [ ] **32.** `bit-manipulation` — Bit Manipulation & `<bit>` Utilities *(Batch 7)*
- [ ] **33.** `testing-debugging` — Assertions, Sanitizers & Modern Debugging *(Batch 7)*
- [ ] **34.** `performance-best-practices` — Memory, Cache & Zero-Cost Abstractions *(Batch 7)*
- [ ] **35.** `bank-system-project` — Capstone: Modern C++20 Bank Account Manager *(Batch 7 — single-page capstone)*

### Modern C++20 Batch Log
- **C++ Batch 1 (Lessons 01–05 — opens `cpp-basics`!):** `home` (single-page), `intro-setup`, `syntax-cout-cin`, `variables-datatypes`, `operators-strings` — written in `content/cpp-w3/batch-01.ts` with Exercises & Code Challenges in `content/cpp-w3/practice-b1.ts`, wired via `lib/seed/sync-cpp-w3.ts`, `/api/admin/tutorials/sync-cpp`, and registered in `lib/seed/sync-registry.ts`.
- **C++ Batch 2 (Lessons 06–10 — finishes `cpp-basics` & opens `cpp-oop`!):** `booleans-conditions`, `loops-range-for`, `functions-overloading`, `references-pointers`, `classes-objects` — written in `content/cpp-w3/batch-02.ts` with Exercises & Code Challenges in `content/cpp-w3/practice-b2.ts`, wired in `content/cpp-w3/index.ts`.
- **C++ Batch 3 (Lessons 11–15 — continues `cpp-oop`!):** `constructors-destructors`, `encapsulation-const`, `inheritance-basics`, `polymorphism-virtual`, `operator-overloading` — written in `content/cpp-w3/batch-03.ts` with Exercises & Code Challenges in `content/cpp-w3/practice-b3.ts`, wired in `content/cpp-w3/index.ts`.
- **C++ Batch 4 (Lessons 16–20 — finishes `cpp-oop` & opens `cpp-stl`!):** `rule-of-zero-five`, `exceptions-raii`, `namespaces-modules`, `templates-basics`, `std-vector-array` — written in `content/cpp-w3/batch-04.ts` with Exercises & Code Challenges in `content/cpp-w3/practice-b4.ts`, wired in `content/cpp-w3/index.ts`.
- **C++ Batch 5 (Lessons 21–25 — continues `cpp-stl`!):** `std-map-set`, `std-stack-queue-pair`, `iterators-algorithms`, `lambdas-closures`, `smart-pointers` — written in `content/cpp-w3/batch-05.ts` with Exercises & Code Challenges in `content/cpp-w3/practice-b5.ts`, wired in `content/cpp-w3/index.ts`.
- **C++ Batch 6 (Lessons 26–30 — finishes `cpp-stl` & opens `cpp-pro`!):** `string-view-optional`, `file-streams`, `ranges-concepts`, `concurrency-threads`, `fast-io-cp` — written in `content/cpp-w3/batch-06.ts` with Exercises & Code Challenges in `content/cpp-w3/practice-b6.ts`, wired in `content/cpp-w3/index.ts`.









