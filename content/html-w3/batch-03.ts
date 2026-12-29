import type { HtmlChapterDef } from './types'

/**
 * Batch 3 (Lessons 11–15):
 *   11. quotations — HTML Quotations
 *   12. comments   — HTML Comments
 *   13. colors     — HTML Colors
 *   14. css        — HTML CSS
 *   15. links      — HTML Links
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_03: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 11. HTML Quotations
  // ────────────────────────────────────────────────────────────
  {
    slug: 'quotations',
    groupKey: 'html-tutorial',
    sortOrder: 11,
    titleBn: 'HTML কোটেশনস',
    titleEn: 'HTML Quotations',
    contentBn: `ব্লগ বা আর্টিকেলে কারও উক্তি, কোনো বইয়ের নাম, ঠিকানা কিংবা সংক্ষিপ্ত শব্দের পূর্ণরূপ দেখাতে হলে সাধারণ \`<p>\` না দিয়ে HTML-এর **quotation ও citation ট্যাগ** (\`<blockquote>\`, \`<q>\`, \`<abbr>\`, \`<address>\`, \`<cite>\`) ব্যবহার করা হয়।

এতে শুধু দেখতে সুন্দর হয় না—Google আর স্ক্রিন রিডারও আলাদা করে বুঝতে পারে কোন অংশটা কারও উদ্ধৃতি, আর কোনটা বইয়ের নাম বা ঠিকানা।

## ৬টি দরকারি HTML কোটেশন ট্যাগ

| ট্যাগ | কাজ কী |
| --- | --- |
| \`<blockquote>\` | অন্য কোনো সোর্স থেকে নেওয়া **বড় উদ্ধৃতি** (বাম দিক থেকে একটু ইন্ডেন্ট করে দেখায়) |
| \`<q>\` | লেখার লাইনের ভেতরেই **ছোট উক্তি** (ব্রাউজার নিজেই \`"..."\` কোটেশন বসিয়ে দেয়) |
| \`<abbr>\` | সংক্ষিপ্ত রূপ বা acronym (যেমন \`HTML\`, \`WHO\`)—মাউস ধরলে পূর্ণরূপ ভাসে |
| \`<address>\` | লেখক বা প্রতিষ্ঠানের যোগাযোগের ঠিকানা (সাধারণত ইতালিক দেখায়) |
| \`<cite>\` | বই, সিনেমা, গান বা চিত্রকর্মের **নাম** (মানুষের নাম নয়!) |
| \`<bdo>\` | লেখার দিক উল্টে দিতে (যেমন ডান থেকে বামে \`dir="rtl"\`) |

## লাইভ উদাহরণ চালিয়ে দেখো

\`\`\`html
<p>সবাই মিলে বলেছে: <q>একদিন কোড সহজ লাগবেই</q> — শুধু লেগে থাকতে হবে।</p>

<blockquote cite="https://devschool.com">
  "ভালো কোড শুধু মেশিন বোঝে এমন নয়; ছয় মাস পর অন্য মানুষ পড়ে সহজে বুঝলে তবেই সেটা ভালো কোড।"
</blockquote>

<p>
  <abbr title="World Health Organization">WHO</abbr> আর
  <abbr title="HyperText Markup Language">HTML</abbr>—দুটোর ওপরই মাউস রেখে দেখো!
</p>

<p>প্রিয় বইয়ের নাম: <cite>পথের পাঁচালী</cite> (লিখেছেন বিভূতিভূষণ বন্দ্যোপাধ্যায়)।</p>

<address>
  লিখেছেন: দেবস্কুল টিম<br>
  ইমেইল: hello@example.com<br>
  ঢাকা, বাংলাদেশ
</address>
\`\`\`

[[warn]]
**সবচেয়ে বেশি ভুল হয় \`<cite>\` ট্যাগে:** অনেকেই লেখকের নাম \`<cite>\`-এর ভেতর বসিয়ে দেয়। নিয়ম অনুযায়ী \`<cite>\` হলো **সৃষ্টিকর্মের নাম** (বই, ফিল্ম, প্রবন্ধ বা ওয়েবসাইটের নাম)—লেখকের নাম না।
[[/warn]]

[[tip]]
লাইন-ব্রেক ছাড়া সাধারণ বাক্যের মাঝে উক্তি লিখতে হলে নিজে হাতে \`"..."\` টাইপ না করে \`<q>\` ব্যবহার করো। ভাষা ভেদে ব্রাউজার নিজেই ঠিক কোটেশন চিহ্ন বসিয়ে নেয়। আর \`<abbr title="...">\` দিলে মোবাইল বা ডেস্কটপ—দুই জায়গাতেই অজানা শব্দের মানে পরিষ্কার থাকে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `When you quote an article, credit a book title, spell out an acronym like \`HTML\`, or list contact info, **HTML quotation and citation tags** (\`<blockquote>\`, \`<q>\`, \`<abbr>\`, \`<address>\`, \`<cite>\`, \`<bdo>\`) tell browsers and search engines exactly what kind of text they are reading.

## Six quotation & citation elements in plain English

| Tag | What it marks up |
| --- | --- |
| \`<blockquote>\` | A longer quote pulled from another source (indented automatically; accepts an optional \`cite="url"\`) |
| \`<q>\` | A short **inline quote** inside a sentence (browsers insert quotation marks for you) |
| \`<abbr>\` | An abbreviation or acronym—pair it with \`title="..."\` so hovering reveals the full phrase |
| \`<address>\` | Contact details for the author or page owner (email, social handle, physical address) |
| \`<cite>\` | The **title of a creative work**—a book, film, song, painting, or paper |
| \`<bdo>\` | Bi-Directional Override—flips text direction (\`dir="rtl"\`) when needed |

## Try them all in one snippet

\`\`\`html
<p>My mentor used to say: <q>Clarity beats cleverness every single time.</q></p>

<blockquote cite="https://developer.mozilla.org">
  "Programs must be written for people to read, and only incidentally for machines to execute."
</blockquote>

<p>
  Hover over <abbr title="Application Programming Interface">API</abbr> or
  <abbr title="HyperText Markup Language">HTML</abbr> to inspect the full meaning.
</p>

<p><cite>The Pragmatic Programmer</cite> by Andrew Hunt &amp; David Thomas.</p>

<p>Reversed with &lt;bdo&gt;: <bdo dir="rtl">DevSchool</bdo></p>

<address>
  Built by DevSchool Editorial<br>
  Contact: hello@example.com
</address>
\`\`\`

[[warn]]
**Common \`<cite>\` mix-up:** \`<cite>\` is for the **title of a work** (*"The Matrix"* or *"Clean Code"*), **not** a person's name. Put *"Clean Code"* inside \`<cite>\`, and leave the author's name outside as normal text.
[[/warn]]

[[note]]
Don't wrap random street addresses inside \`<address>\`—say, a pizza shop listed in a blog review. HTML reserves \`<address>\` specifically for the **contact info of the page's or article's author/owner**.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাক্যের ভেতরে ছোট কোনো উক্তি রাখতে চাইলে কোন ট্যাগ ব্যবহার করলে ব্রাউজার নিজে থেকেই কোটেশন চিহ্ন ("...") বসিয়ে দেয়?',
        questionEn: 'Which tag marks a short inline quote and lets the browser automatically add quotation marks?',
        explanationBn: '<q> হলো inline quotation ট্যাগ—বড় ব্লকের জন্য <blockquote>, আর বাক্যের ভেতরের উক্তির জন্য <q>।',
        explanationEn: '<q> represents a short inline quote and automatically renders surrounding quote marks.',
        options: [
          { textBn: '<q>', textEn: '<q>', isCorrect: true },
          { textBn: '<blockquote>', textEn: '<blockquote>', isCorrect: false },
          { textBn: '<cite>', textEn: '<cite>', isCorrect: false },
          { textBn: '<abbr>', textEn: '<abbr>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '<abbr title="HyperText Markup Language">HTML</abbr> লেখার মূল সুবিধা কী?',
        questionEn: 'What does wrapping an acronym in <abbr title="..."> do for readers and browsers?',
        explanationBn: '<abbr> সংক্ষিপ্ত শব্দের পূর্ণরূপ title অ্যাট্রিবিউটে রাখে, যা মাউস হোভার করলে দেখা যায় এবং স্ক্রিন রিডার ও সার্চ ইঞ্জিন বুঝতে পারে।',
        explanationEn: 'It defines the abbreviation in the title tooltip and gives browsers, screen readers, and search engines the expanded term.',
        options: [
          { textBn: 'সংক্ষিপ্ত শব্দের পূর্ণরূপ হোভারে দেখায় ও সার্চ ইঞ্জিনকে জানায়', textEn: 'Shows the full term on hover and explains the acronym semantically', isCorrect: true },
          { textBn: 'লেখাটিকে স্বয়ংক্রিয়ভাবে লিংকে বদলে দেয়', textEn: 'Turns the word into a clickable hyperlink', isCorrect: false },
          { textBn: 'লেখাটির দিক ডান থেকে বামে ঘুরিয়ে দেয়', textEn: 'Reverses text direction from right to left', isCorrect: false },
          { textBn: 'টেক্সটকে হুবহু <pre>-এর মতো ফরম্যাট করে', textEn: 'Preserves whitespace like <pre>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 12. HTML Comments
  // ────────────────────────────────────────────────────────────
  {
    slug: 'comments',
    groupKey: 'html-tutorial',
    sortOrder: 12,
    titleBn: 'HTML কমেন্টস',
    titleEn: 'HTML Comments',
    contentBn: `**HTML Comment** হলো কোডের ভেতরে লেখা এমন নোট, যা ব্রাউজার স্ক্রিনে দেখায় না—শুধু তুমি বা তোমার টিমের অন্য ডেভেলপার কোড পড়ার সময় দেখতে পায়।

কোনো HTML কমেন্ট শুরু হয় \`<!--\` দিয়ে এবং শেষ হয় \`-->\` দিয়ে। বড় প্রজেক্টে ছয় মাস পর ফিরে এসে *"এই বাটনটা কেন রেখেছিলাম?"* মনে রাখতে, অথবা ভুল খুঁজে বের করার সময় সাময়িকভাবে কিছু কোড বন্ধ রাখতে এটা দারুণ কাজে দেয়।

## এক লাইন ও বহু লাইনের কমেন্ট

\`\`\`html
<!-- এটি একটি কমেন্ট: ব্রাউজার এই লাইনটা স্ক্রিনে দেখাবে না -->

<h2>স্বাগতম পোর্টফোলিও সাইটে</h2>

<!--
  অস্থায়ীভাবে নিচের অংশটুকু বন্ধ রাখা হলো,
  শুক্রবার অফার লাইভ হলে কমেন্ট তুলে দেবো:
  <p>৫০% ডিসকাউন্ট চলছে!</p>
-->

<p>এই লেখাটা <!-- মাঝখানের গোপন নোট --> একদম স্বাভাবিকভাবে দেখাবে।</p>
\`\`\`

## কমেন্ট বাস্তবে কখন সবচেয়ে বেশি কাজে লাগে?

1. **সেকশন চিহ্নিত করতে:** যেমন \`<!-- Hero Section Start -->\` আর \`<!-- Hero Section End -->\`—হাজার লাইন কোডের ভেতর স্ক্রল করে সেকশন খুঁজতে সময় বাঁচে।
2. **বাগ ধরতে (Debugging):** কোন লাইনের জন্য ডিজাইন ভাঙছে বুঝতে না পারলে কোড ডিলিট না করে কমেন্ট করে দেখো—ঠিক হয়ে গেলে বুঝবে সমস্যাটা ওই অংশেই ছিল!
3. **টিম নোট:** সহকর্মীর জন্য ছোট্ট রিমাইন্ডার রেখে দিতে।

[[warn]]
**গোপন কথা কমেন্টে রাখবে না!** ব্রাউজার স্ক্রিনে না দেখালেও যে কেউ পেজের ওপর **Right Click → View Page Source** চাপলেই তোমার সব HTML কমেন্ট স্পষ্ট পড়তে পারবে। তাই কমেন্টে কখনোই পাসওয়ার্ড, API Key, ব্যক্তিগত ফোন নাম্বার বা ইউজারকে নিয়ে আজেবাজে কথা লিখে রেখো না।
[[/warn]]

[[tip]]
**প্রো শর্টকাট:** VS Code বা বেশিরভাগ কোড এডিটরে পুরো লাইন বা সিলেক্ট করা কোডে কমেন্ট বসাতে/তুলতে একবারেই চাপো **\`Ctrl + /\`** (Mac-এ \`Cmd + /\`)। হাতে \`<!-- -->\` টাইপ করার চেয়ে দশগুণ দ্রুত!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**HTML comments** are private notes inside your source code. Browsers ignore them completely when painting the page, leaving clean reminders for future-you (or teammates) to read in the editor.

Every HTML comment starts with \`<!--\` and ends with \`-->\`.

## Single-line, multi-line, and inline comments

\`\`\`html
<!-- Main announcement banner (updated every Monday) -->
<h2>DevSchool Workshop</h2>

<!--
  Temporarily paused until registration opens:
  <button>Reserve your seat</button>
-->

<p>You can even hide <!-- a tiny middle note --> inside a live sentence.</p>
\`\`\`

## Three smart ways developers use comments

1. **Marking major page landmarks** — e.g., \`<!-- Navbar end -->\` or \`<!-- Pricing cards -->\` when a template grows long.
2. **Debugging layout bugs** — instead of deleting five lines of markup to test what broke CSS, wrap them in a comment for thirty seconds and toggle them back on.
3. **Explaining *why*, not *what*** — \`<!-- Empty spacer needed for print view -->\` beats \`<!-- div -->\`.

[[warn]]
**Comments are hidden from the screen, NOT from the public.** Anyone can right-click your page and hit **View Page Source** (or open DevTools) to read every single HTML comment. Never leave passwords, API keys, staging URLs, or snarky notes inside \`<!-- ... -->\`.
[[/warn]]

[[tip]]
Save your fingers: highlight any chunk in VS Code or most editors and press **\`Ctrl + /\`** (Windows/Linux) or **\`Cmd + /\`** (Mac) to toggle comments in one snap. Also avoid putting double hyphens (\`--\`) inside a comment body—it can confuse older parsers.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ সঠিকভাবে কমেন্ট লেখার সিনট্যাক্স কোনটি?',
        questionEn: 'What is the correct syntax for an HTML comment?',
        explanationBn: 'HTML কমেন্ট শুরু হয় <!-- এবং শেষ হয় --> দিয়ে। // বা /* ... */ ব্যবহৃত হয় CSS/JS-এ।',
        explanationEn: 'HTML uses <!-- ... -->. Formats like // and /* ... */ belong to CSS or JavaScript.',
        options: [
          { textBn: '<!-- এটা একটি কমেন্ট -->', textEn: '<!-- This is a comment -->', isCorrect: true },
          { textBn: '// এটা একটি কমেন্ট', textEn: '// This is a comment', isCorrect: false },
          { textBn: '/* এটা একটি কমেন্ট */', textEn: '/* This is a comment */', isCorrect: false },
          { textBn: '<comment>এটা একটি কমেন্ট</comment>', textEn: '<comment>This is a comment</comment>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কেন ডেভেলপারদের কখনোই HTML কমেন্টের ভেতর পাসওয়ার্ড বা গোপন API key রাখা উচিত নয়?',
        questionEn: 'Why must you never leave secrets or API keys inside HTML comments?',
        explanationBn: 'কমেন্ট পেজের ডিজাইনে দেখা না গেলেও ব্রাউজার পুরো HTML ফাইল ডাউনলোড করে—তাই View Source বা DevTools খুললেই যে কেউ সেটা দেখতে পাবে।',
        explanationEn: 'Browsers still download the raw HTML, so any visitor can open View Page Source or DevTools and read comments.',
        options: [
          { textBn: 'View Page Source বা DevTools খুললেই যে কেউ পড়তে পারবে', textEn: 'Anyone can read them via View Page Source or DevTools', isCorrect: true },
          { textBn: 'কমেন্ট দিলে পেজ আর লোড হবে না', textEn: 'Comments crash the page loader', isCorrect: false },
          { textBn: 'Google-এর কোড এডিটর কমেন্ট মুছে দেয়', textEn: 'Browsers automatically delete the page', isCorrect: false },
          { textBn: 'কমেন্ট শুধুমাত্র CSS-কে ভেঙে দেয়', textEn: 'Comments break linked CSS files', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 13. HTML Colors
  // ────────────────────────────────────────────────────────────
  {
    slug: 'colors',
    groupKey: 'html-tutorial',
    sortOrder: 13,
    titleBn: 'HTML কালারস (রঙ)',
    titleEn: 'HTML Colors',
    contentBn: `HTML-এ লেখার রঙ, ব্যাকগ্রাউন্ড কিংবা বর্ডার রঙিন করতে প্রধানত **৪টা ফরম্যাট** ব্যবহার করা হয়—সাধারণ ইংরেজি নাম (\`Tomato\`, \`Green\`), **RGB**, **HEX** (\`#22C55E\`), এবং **HSL**।

সব মিলিয়ে আধুনিক ব্রাউজার প্রায় ১৪০টা ইংরেজি রঙের নাম চেনে, কিন্তু প্রফেশনাল ওয়েব ডিজাইনে সবচেয়ে বেশি চলে **HEX** আর **RGB/RGBA** (স্বচ্ছতা বা transparency-র জন্য)।

## রঙ লেখার ৪টি জনপ্রিয় উপায়

| ফরম্যাট | কেমন দেখতে হয় | কখন ব্যবহার করবা |
| --- | --- | --- |
| **Color Name** | \`crimson\`, \`seagreen\` | তাড়াতাড়ি টেস্ট করার জন্য |
| **HEX** | \`#22C55E\`, \`#050806\` | সবচেয়ে প্রচলিত—ডিজাইনাররা প্রায় সবসময় HEX কোড দেন |
| **RGB / RGBA** | \`rgb(34, 197, 94)\` / \`rgba(34, 197, 94, 0.2)\` | লাল-সবুজ-নীল আলো মিশিয়ে রঙ + \`a\` দিয়ে স্বচ্ছতা (0 থেকে 1) |
| **HSL / HSLA** | \`hsl(142, 71%, 45%)\` | এক রঙের হালকা বা গাঢ় শেড (dark/light) সহজে বানাতে |

## লাইভ কালার ল্যাব — ভ্যালু বদলে বদলে দেখো

\`\`\`html
<div style="background-color: #050806; padding: 18px; border-radius: 12px; font-family: sans-serif;">
  <h3 style="color: #4ADE80; margin-top: 0;">HEX: #4ADE80 (উজ্জ্বল সবুজ)</h3>

  <p style="background-color: tomato; color: white; padding: 10px; border-radius: 6px;">
    নাম দিয়ে রঙ: background-color: tomato
  </p>

  <p style="background-color: rgba(34, 197, 94, 0.18); border: 2px solid rgb(34, 197, 94); color: #bbf7d0; padding: 10px; border-radius: 6px;">
    RGBA (১৮% স্বচ্ছ সবুজ ব্যাকগ্রাউন্ড) + RGB বর্ডার
  </p>

  <p style="background-color: hsl(217, 91%, 60%); color: white; padding: 10px; border-radius: 6px; margin-bottom: 0;">
    HSL (Hue 217° = নীল, 91% গাঢ়ত্ব, 60% আলো)
  </p>
</div>
\`\`\`

## HEX আর RGB এক নজরে মনে রাখার সূত্র

- **\`rgb(red, green, blue)\`**: প্রতিটি সংখ্যা **0 থেকে 255**। সব \`0\` হলে কালো, সব \`255\` হলে সাদা।
- **\`#RRGGBB\`**: ওই একই লাল-সবুজ-নীল, তবে হেক্সাডেসিমালে (\`00\` থেকে \`FF\`)। যেমন লাল = \`#FF0000\`, সবুজ = \`#00FF00\`। আর ছোট করে \`#000\` (কালো) বা \`#FFF\` (সাদা) লেখা যায়।
- **RGBA / HSLA-র শেষ সংখ্যা (Alpha):** \`0\` মানে পুরো অদৃশ্য (transparent), \`0.5\` মানে ৫০% স্বচ্ছ, আর \`1\` মানে একদম গাঢ়।

[[tip]]
অন্ধকারে সাদা কার্ডের মতো চোখ জ্বলা কম্বিনেশন বানাবে না—টেক্সট আর ব্যাকগ্রাউন্ডের মাঝে ভালো **contrast** রাখো। হালকা সবুজে সাদা লেখা পড়তে কষ্ট হয়; হালকা ব্যাকগ্রাউন্ডে কালো লেখা বা গাঢ় ব্যাকগ্রাউন্ডে সাদা/হালকা লেখা দিলে পড়তে আরাম হয়। নিজের রঙ বানিয়ে দেখতে চাইলে আমাদের **Color Picker Tool** ব্যবহার করতে পারো!
[[/tip]]

[[note]]
একটি রঙের গাঢ় বা হালকা ভার্সন বানাতে **HSL** সবচেয়ে মজার: শুধু শেষের শতাংশ (\`Lightness %\`) ৪০% থেকে ৭০% করে দাও—পুরো কোড না বদলেই সুন্দর হালকা শেড পেয়ে যাবে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `HTML lets you color text, backgrounds, and borders using **color names** (\`tomato\`), **HEX** (\`#22C55E\`), **RGB/RGBA**, and **HSL/HSLA**.

Modern browsers recognize around 140 built-in color names, which is handy for quick demos—but real projects almost always lean on **HEX**, **RGB**, or **HSL** because they give you millions of exact shades plus transparency.

## Four ways to specify colors in HTML

| Format | Example | Best used when |
| --- | --- | --- |
| **Color Name** | \`coral\`, \`midnightblue\` | Prototyping fast without looking up codes |
| **HEX** | \`#22C55E\`, \`#050806\` | Working from Figma/design specs (the web's daily workhorse) |
| **RGB / RGBA** | \`rgba(34, 197, 94, 0.2)\` | Mixing Red-Green-Blue light (0–255) plus an \`alpha\` transparency layer (0 to 1) |
| **HSL / HSLA** | \`hsl(142, 71%, 45%)\` | Tweaking **H**ue, **S**aturation, or **L**ightness to create matching hover shades |

## Play with live color formats

\`\`\`html
<div style="background-color: #050806; padding: 18px; border-radius: 12px; font-family: sans-serif;">
  <h3 style="color: #4ADE80; margin-top: 0;">HEX: #4ADE80</h3>

  <p style="background-color: tomato; color: white; padding: 10px; border-radius: 6px;">
    Named color: tomato
  </p>

  <p style="background-color: rgba(34, 197, 94, 0.18); border: 2px solid rgb(34, 197, 94); color: #bbf7d0; padding: 10px; border-radius: 6px;">
    RGBA gives a subtle 18% translucent green card with a crisp RGB border.
  </p>

  <p style="background-color: hsl(217, 91%, 60%); color: white; padding: 10px; border-radius: 6px; margin-bottom: 0;">
    HSL(217, 91%, 60%) — easy to lighten or darken by nudging the last %
  </p>
</div>
\`\`\`

## Quick decoder for HEX & Alpha

- **\`rgb(0, 0, 0)\`** = pitch black (no light); **\`rgb(255, 255, 255)\`** = pure white (all light).
- **\`#RRGGBB\`** is that exact same Red-Green-Blue trio written in hexadecimal (\`00\` to \`FF\`). You can also shorten pairs: \`#ffffff\` → \`#fff\`, \`#000000\` → \`#000\`.
- **Alpha (\`a\`):** \`0\` is completely invisible, \`0.5\` is 50% see-through, and \`1\` is fully solid.

[[warn]]
**Respect text contrast:** Light-green text on a white box—or neon text on bright yellow—might look "cool" for two seconds, then hurt everyone's eyes. Always keep strong contrast between foreground text and its background so phone users in sunlight can read easily.
[[/warn]]

[[tip]]
When creating hover buttons, **HSL** is unbeatable: keep Hue and Saturation the same, and bump Lightness up or down by 8–10%. Instant matching shade without guessing HEX math!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বক্সের ব্যাকগ্রাউন্ডে ২০% স্বচ্ছতা (transparency) দিতে চাইলে কোন রঙের ফরম্যাট ব্যবহার করা যাবে?',
        questionEn: 'Which color notation lets you add 20% transparency (alpha opacity) directly in the color value?',
        explanationBn: 'rgba(..., 0.2) বা hsla(..., 0.2)-এর শেষ সংখ্যা (alpha) ০ থেকে ১-এর মধ্যে স্বচ্ছতা নির্ধারণ করে।',
        explanationEn: 'Adding the alpha channel in rgba() or hsla() controls opacity from 0 (transparent) to 1 (solid).',
        options: [
          { textBn: 'rgba(34, 197, 94, 0.2)', textEn: 'rgba(34, 197, 94, 0.2)', isCorrect: true },
          { textBn: 'rgb(34, 197, 94)', textEn: 'rgb(34, 197, 94)', isCorrect: false },
          { textBn: 'নাম: green-light', textEn: 'Named color: green-light', isCorrect: false },
          { textBn: 'rgb(20%, 20%, 20%)', textEn: 'rgb(20%, 20%, 20%)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'HEX কোড #FFFFFF কোন রঙ নির্দেশ করে?',
        questionEn: 'Which color does the HEX code #FFFFFF represent?',
        explanationBn: 'FF হলো সর্বোচ্চ মান (২৫৫)—তাই লাল, সবুজ ও নীল তিনটা আলোই পুরোপুরি মিলে সাদা (#FFFFFF) তৈরি হয়।',
        explanationEn: 'FF is maximum intensity (255) for Red, Green, and Blue combined—resulting in pure white (#FFFFFF).',
        options: [
          { textBn: 'সাদা (White)', textEn: 'Pure white', isCorrect: true },
          { textBn: 'কালো (Black)', textEn: 'Pure black', isCorrect: false },
          { textBn: 'লাল (Red)', textEn: 'Pure red', isCorrect: false },
          { textBn: 'ধূসর (Gray)', textEn: 'Medium gray', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 14. HTML CSS
  // ────────────────────────────────────────────────────────────
  {
    slug: 'css',
    groupKey: 'html-tutorial',
    sortOrder: 14,
    titleBn: 'HTML ও CSS সংযোগ',
    titleEn: 'HTML CSS',
    contentBn: `তুমি এক-দুইটা বাটনে \`style="..."\` দিয়ে রঙ দিলে ভালো লাগে—কিন্তু ধরো তোমার সাইটে ৪০টা পেজ আর ২০০টা বাটন। কাল যদি ব্র্যান্ডের রঙ নীল থেকে সবুজ করতে চাও, ২০০ জায়গায় হাত দিয়ে বদলাতে গেলে রাত কাবার!

এই ঝামেলা থেকেই আসে **CSS** (Cascading Style Sheets)—যাতে এক জায়গায় ডিজাইন লিখলেই পুরো সাইটে একসাথে কাজ করে। HTML পেজে CSS যোগ করার **৩টি উপায়** আছে:

1. **Inline CSS:** সরাসরি ট্যাগের ভেতর \`style="..."\` অ্যাট্রিবিউট।
2. **Internal CSS:** ওই পেজের \`<head>\`-এর ভেতর \`<style> ... </style>\` ট্যাগ।
3. **External CSS:** আলাদা \`.css\` ফাইল বানিয়ে \`<link rel="stylesheet" href="styles.css">\` দিয়ে যুক্ত করা।

## Internal CSS রান করে দেখো

নিচের উদাহরণে আমরা \`<style>\` দিয়ে এক জায়গায় নিয়ম লিখে দিচ্ছি, আর সব \`<p>\` আর কার্ড নিজে থেকেই সেজে যাচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background-color: #050806;
      color: #e2e8f0;
      font-family: sans-serif;
      padding: 16px;
    }
    .card {
      border: 2px solid #22C55E;
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 12px;
      background-color: #0b1410;
    }
    h2 { color: #4ADE80; margin-top: 0; }
  </style>
</head>
<body>
  <div class="card">
    <h2>১টা নিয়মে অনেক কার্ড</h2>
    <p>প্রতিটি লাইনে আলাদা করে style লিখতে হলো না!</p>
  </div>
  <div class="card">
    <h2>Padding ও Margin দেখো</h2>
    <p>বর্ডার-এর ভেতরের ফাঁকা হলো padding, আর বাইরের ফাঁকা হলো margin।</p>
  </div>
</body>
</html>
\`\`\`

## আসল প্রজেক্টে কোনটা বেছে নিবা?

| পদ্ধতি | কোথায় লেখা হয় | কখন ব্যবহার করবা |
| --- | --- | --- |
| **External** (\`<link>\`) | আলাদা \`styles.css\` ফাইল | **বাস্তব সব ওয়েবসাইটে (৯৫% সময়)** — একবার লিখলে সব পেজ পায় |
| **Internal** (\`<style>\`) | HTML-এর \`<head>\`-এ | ১-পেজের ছোট ডেমো বা আলাদা বিশেষ কোনো পেজে |
| **Inline** (\`style="..."\`) | সরাসরি এলিমেন্টের গায়ে | ঝটপট টেস্ট বা HTML ইমেইল টেমপ্লেটে |

External CSS যোগ করার এক লাইনের কোড (সবসময় \`<head>\`-এর ভেতরে থাকে):

\`\`\`html
<link rel="stylesheet" href="styles.css" />
\`\`\`

[[important]]
**কার ক্ষমতা বেশি? (Cascading নিয়ম):** একই এলিমেন্টে যদি External, Internal আর Inline—তিন জায়গা থেকেই আলাদা রঙ দাও, শেষ পর্যন্ত **Inline \`style="..."\`** জিতে যাবে (কারণ ওটা ট্যাগের সবচেয়ে কাছে থাকে)। সাধারণত External সবসময় ভিত্তি হিসেবে রাখো, খুব বিশেষ জরুরি না হলে Inline এড়িয়ে চলো।
[[/important]]

[[tip]]
শুরুতে **Padding** আর **Margin** প্রায়ই গুলিয়ে যায়। মনে রাখার সহজ ছবি: **Padding** হলো বক্সের *ভেতরের* ফোম/কভার (লেখা আর বর্ডারের মাঝের গ্যাপ), আর **Margin** হলো দুই বক্সের *বাইরের* দূরত্ব।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Writing \`style="..."\` inside a single tag works fine for a quick test. Now imagine changing the brand green across **40 HTML pages and 200 buttons** by hand. No developer wants that weekend.

**CSS** (*Cascading Style Sheets*) separates design from structure so one stylesheet can control your entire site. There are **three ways** to attach CSS to HTML:

1. **Inline** — inside the element's \`style\` attribute (one tag only).
2. **Internal** — inside a \`<style>\` tag in the page's \`<head>\` (one page only).
3. **External** — a standalone \`.css\` file linked from \`<head>\` (every page that links it).

## Try Internal CSS in one file

Watch how defining \`.card\` once styles multiple boxes cleanly without repeating a single inline attribute:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background-color: #050806;
      color: #e2e8f0;
      font-family: sans-serif;
      padding: 16px;
    }
    .card {
      border: 2px solid #22C55E;
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 14px;
      background-color: #0b1410;
    }
    h2 { color: #4ADE80; margin-top: 0; }
  </style>
</head>
<body>
  <div class="card">
    <h2>One Rule, Many Cards</h2>
    <p>Update .card once and both boxes update together.</p>
  </div>
  <div class="card">
    <h2>Padding vs. Margin</h2>
    <p>Padding breathes inside the border; margin pushes outside neighbors away.</p>
  </div>
</body>
</html>
\`\`\`

## External CSS: what real websites actually ship

In production, you put CSS in a separate file (like \`styles.css\`) and connect it inside \`<head>\` with one tag:

\`\`\`html
<link rel="stylesheet" href="styles.css" />
\`\`\`

| Method | Lives in | Best for |
| --- | --- | --- |
| **External** | \`styles.css\` + \`<link>\` | **Real multi-page sites** (cleanest, cached by the browser) |
| **Internal** | \`<head><style>...</style></head>\` | Single-page demos or page-specific overrides |
| **Inline** | \`<p style="...">\` | Quick tests, HTML emails, or dynamic JS values |

[[important]]
**"Cascading" priority rule:** If External, Internal, and Inline styles all target the exact same property on one element, **Inline \`style="..."\` wins** because it's closest to the element. Use External as your base so you don't end up fighting your own inline overrides later.
[[/important]]

[[warn]]
Don't write \`<link src="styles.css">\`! Images and scripts use \`src\`, while \`<link>\` always uses **\`href\`**—plus \`rel="stylesheet"\`, otherwise the browser ignores the CSS file completely.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাইরের আলাদা CSS ফাইল (styles.css) HTML পেজের <head>-এ যুক্ত করার সঠিক ট্যাগ কোনটি?',
        questionEn: 'Which tag inside <head> correctly connects an external styles.css file?',
        explanationBn: 'বাহ্যিক স্টাইলশিট যুক্ত করতে <link rel="stylesheet" href="..."> ব্যবহার হয়—এখানে src নয়, href বসে।',
        explanationEn: 'Use <link rel="stylesheet" href="...">—<link> takes href (never src) and requires rel="stylesheet".',
        options: [
          { textBn: '<link rel="stylesheet" href="styles.css">', textEn: '<link rel="stylesheet" href="styles.css">', isCorrect: true },
          { textBn: '<style src="styles.css"></style>', textEn: '<style src="styles.css"></style>', isCorrect: false },
          { textBn: '<css href="styles.css">', textEn: '<css href="styles.css">', isCorrect: false },
          { textBn: '<link rel="css" src="styles.css">', textEn: '<link rel="css" src="styles.css">', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই <p> ট্যাগে External CSS ও সরাসরি ট্যাগের ভেতরে Inline style—দুটোই দেওয়া থাকলে শেষ পর্যন্ত কোনটি প্রাধান্য পাবে?',
        questionEn: 'If both an external stylesheet and an inline style="..." set the text color on the same <p>, which one wins?',
        explanationBn: 'Inline style এলিমেন্টের সবচেয়ে কাছে থাকায় সেটি External ও Internal CSS-এর চেয়ে বেশি প্রাধান্য পায়।',
        explanationEn: 'Inline styles sit closest to the element and override external or internal stylesheets.',
        options: [
          { textBn: 'Inline style="..."', textEn: 'The inline style="..." attribute', isCorrect: true },
          { textBn: 'সবসময় External CSS', textEn: 'Always the external stylesheet', isCorrect: false },
          { textBn: 'দুটো মিলে মিশ্র রঙ হবে', textEn: 'The browser blends both colors together', isCorrect: false },
          { textBn: 'কোনোটাই কাজ করবে না', textEn: 'Neither applies due to conflict', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 15. HTML Links
  // ────────────────────────────────────────────────────────────
  {
    slug: 'links',
    groupKey: 'html-tutorial',
    sortOrder: 15,
    titleBn: 'HTML লিংকস',
    titleEn: 'HTML Links',
    contentBn: `ওয়েব কথাটার পুরো আসল শক্তিটাই হলো **হাইপারলিংক**—এক ক্লিকে অন্য পেজ, অন্য ওয়েবসাইট, একই পেজের আরেক অংশ, কিংবা সরাসরি ইমেইল/ফোন খোলা। HTML-এ সব ধরনের লিংকই তৈরি হয় \`<a>\` (anchor) ট্যাগ আর তার \`href\` অ্যাট্রিবিউট দিয়ে।

## লিংক কোথায় খুলবে? (\`target\`) ও দরকারি সব ধরন

নিচের কোডে আমরা একসাথে সাধারণ লিংক, নতুন ট্যাবে খোলা, ছবিকে লিংক বানানো, ইমেইল লিংক, আর একই পেজের ভেতরে জাম্প (**Bookmark link**) দেখে নেবো:

\`\`\`html
<p id="top">
  <a href="#bottom">নিচের সেকশনে লাফ দাও ↓</a>
</p>

<h3>১. অন্য ওয়েবসাইট (নতুন ট্যাবে খুলবে)</h3>
<p>
  <a href="https://example.com" target="_blank" rel="noopener noreferrer">
    Example.com-এ যাও ↗
  </a>
</p>

<h3>২. ছবিকে ক্লিকেবল লিংক বানানো</h3>
<a href="https://devschool.com" target="_blank" rel="noopener noreferrer">
  <img
    src="https://placehold.co/260x80/22C55E/050806?text=Click+Banner"
    alt="DevSchool ব্যানার লিংক"
    style="border-radius: 8px;"
  />
</a>

<h3>৩. ইমেইল ও কল লিংক</h3>
<p>
  <a href="mailto:support@example.com">ইমেইল পাঠাও</a> |
  <a href="tel:+8801700000000">কল করো</a>
</p>

<hr style="margin: 120px 0;">

<p id="bottom">
  এটা নিচের অংশ! <a href="#top">আবার উপরে ফেরত যাও ↑</a>
</p>
\`\`\`

## Absolute URL বনাম Relative URL (খুব কাজের পার্থক্য)

- **Absolute URL:** পুরো ঠিকানা \`https://...\` সহ। বাইরের কোনো ওয়েবসাইটে পাঠাতে হলে এটাই লাগে।
  উদাহরণ: \`<a href="https://github.com">GitHub</a>\`
- **Relative URL:** নিজের ওয়েবসাইটের ভেতরের অন্য পেজে যেতে \`https://\` ছাড়াই শুধু পাথ লিখলে হয়।
  উদাহরণ: \`<a href="/bn/tutorials">সব টিউটোরিয়াল</a>\`

## \`target\` অ্যাট্রিবিউটের ভ্যালুগুলো

| ভ্যালু | ক্লিক করলে কী হয় |
| --- | --- |
| \`_self\` | ডিফল্ট—একই ট্যাবে পেজ খোলে |
| \`_blank\` | **নতুন ট্যাবে** পেজ খোলে (বাইরের ওয়েবসাইটের লিংকে এটা দারুণ) |
| \`_parent\` / \`_top\` | iframe বা ফ্রেমের ভেতর থাকলে উপরের মূল উইন্ডোতে খোলে |

[[warn]]
**নিরাপত্তা নিয়ম:** যখনই \`target="_blank"\` ব্যবহার করে বাইরের কোনো লিংক দেবে, পাশে **\`rel="noopener noreferrer"\`** দিয়ে দিও। না দিলে পুরোনো ব্রাউজার বা দুর্বল ওয়েবসাইটে \`window.opener\` দিয়ে নিরাপত্তা ঝুঁকি তৈরি হতে পারে।
[[/warn]]

[[tip]]
**\"Click here\" লিখে লিংক কোরো না!** \`Click here\` দেখলে স্ক্রিন রিডার আর Google কিছুই বোঝে না লিংকটা কিসের। সবসময় স্পষ্ট লেখা দাও—যেমন: *"HTML অ্যাট্রিবিউট লেসন পড়ো"* বা *"সিলেবাস ডাউনলোড করো"*।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Links are the glue that turns isolated files into the **Web**. Every hyperlink in HTML starts with the \`<a>\` (*anchor*) tag and an \`href\` attribute telling the browser where to jump—another page, an external site, an email app, or a section further down the same page.

## Common HTML link patterns in one playground

Run this snippet and test the new-tab link, image link, \`mailto:\`, and same-page **#bookmark jump**:

\`\`\`html
<p id="top">
  <a href="#bottom">Jump to the bottom section ↓</a>
</p>

<h3>1. External link (opens a new tab)</h3>
<p>
  <a href="https://example.com" target="_blank" rel="noopener noreferrer">
    Visit Example.com ↗
  </a>
</p>

<h3>2. Clickable image link</h3>
<a href="https://devschool.com" target="_blank" rel="noopener noreferrer">
  <img
    src="https://placehold.co/260x80/22C55E/050806?text=Clickable+Banner"
    alt="Visit DevSchool homepage"
    style="border-radius: 8px;"
  />
</a>

<h3>3. Email &amp; phone links</h3>
<p>
  <a href="mailto:hello@example.com">Send an email</a> ·
  <a href="tel:+15550100">Call support</a>
</p>

<hr style="margin: 120px 0;">

<p id="bottom">
  You landed at the bottom! <a href="#top">Back to top ↑</a>
</p>
\`\`\`

## Absolute vs. Relative URLs

- **Absolute URL:** Full address starting with \`https://...\` — required whenever linking to a different website.
  \`<a href="https://github.com">GitHub</a>\`
- **Relative URL:** Short path without the domain — cleaner and faster for pages inside your *own* site, because it still works if your domain changes.
  \`<a href="/en/tools">Developer Tools</a>\`

## \`target\` options at a glance

| Value | Where the page opens |
| --- | --- |
| \`_self\` | Default — replaces the current tab |
| \`_blank\` | Opens a brand-new browser tab |
| \`_parent\` / \`_top\` | Breaks out of an \`<iframe>\` into the parent or full window |

[[warn]]
**Always pair \`target="_blank"\` with \`rel="noopener noreferrer"\`:** Without it, external sites opened in a new tab could access \`window.opener\` on your page in older browsers (tabnabbing risk). Good habit for every external link.
[[/warn]]

[[tip]]
**Skip vague "Click here" links.** Descriptive anchor text like *"Read the HTML Attributes guide"* helps both Google understand the destination page and screen-reader users scanning a list of links.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি লিংকে ক্লিক করলে পেজটি নতুন ব্রাউজার ট্যাবে খুলতে <a> ট্যাগে কোন অ্যাট্রিবিউট ব্যবহার করতে হয়?',
        questionEn: 'Which attribute makes an <a> link open in a new browser tab?',
        explanationBn: 'target="_blank" দিলে লিংকটি নতুন ট্যাবে খোলে (সাথে নিরাপত্তার জন্য rel="noopener noreferrer" রাখা ভালো)।',
        explanationEn: 'target="_blank" opens the destination in a new tab (best paired with rel="noopener noreferrer").',
        options: [
          { textBn: 'target="_blank"', textEn: 'target="_blank"', isCorrect: true },
          { textBn: 'target="_new"', textEn: 'target="_new"', isCorrect: false },
          { textBn: 'open="tab"', textEn: 'open="tab"', isCorrect: false },
          { textBn: 'href="_blank"', textEn: 'href="_blank"', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই পেজের নিচের <h2 id="faq"> সেকশনে ক্লিক করে সরাসরি লাফ দিয়ে যেতে href-এ কী লিখতে হবে?',
        questionEn: 'To jump smoothly to <h2 id="faq"> further down on the same page, what should href be?',
        explanationBn: 'একই পেজের কোনো id-তে যেতে href-এর ভেতর হ্যাশ (#) চিহ্নসহ ওই id-র নাম লিখতে হয়, যেমন href="#faq"।',
        explanationEn: 'Same-page bookmark links start with a # followed by the element id: href="#faq".',
        options: [
          { textBn: 'href="#faq"', textEn: 'href="#faq"', isCorrect: true },
          { textBn: 'href=".faq"', textEn: 'href=".faq"', isCorrect: false },
          { textBn: 'href="id:faq"', textEn: 'href="id:faq"', isCorrect: false },
          { textBn: 'href="/faq"', textEn: 'href="/faq"', isCorrect: false },
        ],
      },
    ],
  },
]
