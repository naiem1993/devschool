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
- [ ] **41.** `form-attributes` — HTML Form Attributes *(Batch 9)*
- [ ] **42.** `form-elements` — HTML Form Elements *(Batch 9)*
- [ ] **43.** `input-types` — HTML Input Types *(Batch 9)*
- [ ] **44.** `input-attributes` — HTML Input Attributes *(Batch 9)*
- [ ] **45.** `input-form-attributes` — HTML Input Form Attributes *(Batch 9)*

### Group 3: HTML Graphics (`html-graphics`) — 2 lessons
- [ ] **46.** `canvas` — HTML Canvas *(Batch 10)*
- [ ] **47.** `svg` — HTML SVG *(Batch 10)*

### Group 4: HTML Media (`html-media`) — 5 lessons
- [ ] **48.** `media` — HTML Media *(Batch 10)*
- [ ] **49.** `video` — HTML Video *(Batch 10)*
- [ ] **50.** `audio` — HTML Audio *(Batch 10)*
- [ ] **51.** `plug-ins` — HTML Plug-ins *(Batch 11)*
- [ ] **52.** `youtube` — HTML YouTube *(Batch 11)*

### Group 5: HTML APIs (`html-apis`) — 5 lessons *(Batch 11–12)*
- [ ] **53.** `geolocation` — HTML Geolocation *(Batch 11)*
- [ ] **54.** `drag-and-drop` — HTML Drag/Drop *(Batch 11)*
- [ ] **55.** `web-storage` — HTML Web Storage *(Batch 11)*
- [ ] **56.** `web-workers` — HTML Web Workers *(Batch 12)*
- [ ] **57.** `sse` — HTML SSE *(Batch 12)*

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
