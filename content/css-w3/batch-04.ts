import type { CssChapterDef } from './types'

/**
 * CSS Batch 4 (Lessons 16–20):
 *   16. fonts  — CSS Fonts
 *   17. icons  — CSS Icons
 *   18. links  — CSS Links
 *   19. lists  — CSS Lists
 *   20. tables — CSS Tables
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_04: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 16. CSS Fonts
  // ────────────────────────────────────────────────────────────
  {
    slug: 'fonts',
    groupKey: 'css-tutorial',
    sortOrder: 16,
    titleBn: 'CSS ফন্টস (Fonts)',
    titleEn: 'CSS Fonts',
    contentBn: `**CSS ফন্টস** ঠিক করে দেয় তোমার ওয়েবসাইটের লেখা কতটা আধুনিক, গম্ভীর বা কোড-বান্ধব দেখাবে। যে ফন্টগুলো তুমি কম্পিউটারে দেখো, সব ইউজারের ফোনে সেগুলো নাও থাকতে পারে—তাই CSS-এ একটি ফন্টের বদলে **Font Stack (বিকল্প ফন্টের তালিকা)** লিখে দিতে হয়।

## প্রধান ৩টি Generic Font Family

| পরিবার | কেমন দেখায় | কোথায় মানায় |
| --- | --- | --- |
| \`sans-serif\` | পরিষ্কার, অক্ষরের মাথায় বাড়তি দাগ নেই | অ্যাপ, ড্যাশবোর্ড ও আধুনিক ওয়েবসাইট |
| \`serif\` | অক্ষরের প্রান্তে হালকা আলংকারিক টান | সংবাদপত্র, ম্যাগাজিন বা বইয়ের ব্লগ |
| \`monospace\` | প্রতিটি অক্ষরের প্রস্থ একদম সমান | কোড স্নিপেট, টার্মিনাল ও প্রোগ্রামিং সাইট |

## \`font-size\`-এ \`px\` নাকি \`rem\`?

\`px\` মানে স্থির মাপ, কিন্তু **\`rem\`** ব্রাউজারের মূল রুট সাইজ (সাধারণত \`16px\`) ধরে হিসাব করে:
- \`1rem\` = \`16px\`, \`1.5rem\` = \`24px\`, \`0.875rem\` = \`14px\`।
কোনো ইউজার চোখের সুবিধার জন্য ব্রাউজারে ফন্ট বড় করলে \`rem\` লেখাও তার সাথে সমান তালে বড় হয়ে যায়!

## ফন্ট স্ট্যাক, সাইজ ও ওয়েট চালিয়ে দেখো

নিচের উদাহরণে তিনটি আলাদা ফন্ট পরিবার (\`sans-serif\`, \`serif\`, \`monospace\`) এবং \`font-weight\` পরীক্ষা করো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: "Segoe UI", system-ui, sans-serif;
        padding: 14px;
        background: #0f172a;
        color: #f8fafc;
      }
      .heading {
        font-size: 1.5rem;
        font-weight: 700;
        color: #4ade80;
        margin: 0 0 8px;
      }
      .editorial {
        font-family: Georgia, "Times New Roman", serif;
        font-style: italic;
        color: #cbd5e1;
      }
      .code-tag {
        display: inline-block;
        font-family: ui-monospace, Consolas, monospace;
        background: #1e293b;
        color: #38bdf8;
        padding: 4px 10px;
        border-radius: 6px;
        font-size: 0.9rem;
      }
    </style>
  </head>
  <body>
    <h2 class="heading">আধুনিক Sans-Serif শিরোনাম</h2>
    <p class="editorial">“ভালো টাইপোগ্রাফি মানেই পাঠকের সাথে নীরব বোঝাপড়া।”</p>
    <span class="code-tag">font-family: monospace;</span>
  </body>
</html>
\`\`\`

[[warn]]
একাধিক শব্দওয়ালা ফন্টের নাম—যেমন \`Times New Roman\` বা \`Noto Sans Bengali\`—অবশ্যই ডাবল কোটেশন (\`"..."\`) দিয়ে ঘিরে দেবে, আর স্ট্যাকের একদম শেষে একটি সাধারণ পরিবার (\`sans-serif\` বা \`serif\`) রাখতে ভুলো না!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Fonts** shape the entire personality of your interface—turning raw text into crisp app UI, classic long-form prose, or aligned developer code. Because no single font file lives on every phone and laptop, CSS uses a **font stack**: a fallback chain from your first choice down to a universal system style.

## The 3 core generic font families

| Generic family | Look & feel | Best match |
| --- | --- | --- |
| \`sans-serif\` | Clean strokes, zero decorative tails | Dashboards, web apps, navigation UI |
| \`serif\` | Classic strokes at letter tips | Newspapers, books, long essays |
| \`monospace\` | Every character has equal width | Terminal output, CSS/JS code blocks |

## \`px\` vs \`rem\` for \`font-size\`

Pixels lock text to one rigid measurement, whereas **\`rem\`** scales smoothly from the browser's root font size (typically \`16px\`):
- \`1rem\` = \`16px\`
- \`1.5rem\` = \`24px\`
If someone boosts browser font size for accessibility, \`rem\` typography scales right alongside them.

## Test font stacks, weights, and styles live

Compare \`sans-serif\`, italic \`serif\`, and \`monospace\` together below—tweak \`font-size: 1.5rem;\` or \`font-weight: 700;\` and hit **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: "Segoe UI", system-ui, sans-serif;
        padding: 14px;
        background: #0f172a;
        color: #f8fafc;
      }
      .heading {
        font-size: 1.5rem;
        font-weight: 700;
        color: #4ade80;
        margin: 0 0 8px;
      }
      .editorial {
        font-family: Georgia, "Times New Roman", serif;
        font-style: italic;
        color: #cbd5e1;
      }
      .code-tag {
        display: inline-block;
        font-family: ui-monospace, Consolas, monospace;
        background: #1e293b;
        color: #38bdf8;
        padding: 4px 10px;
        border-radius: 6px;
        font-size: 0.9rem;
      }
    </style>
  </head>
  <body>
    <h2 class="heading">Clean Sans-Serif Heading</h2>
    <p class="editorial">“Clear typography lets the reader focus on meaning, not layout friction.”</p>
    <span class="code-tag">font-family: monospace;</span>
  </body>
</html>
\`\`\`

[[warn]]
Always wrap multi-word font names like \`"Times New Roman"\` in quotes, and **always end every \`font-family\` list with a generic fallback** like \`sans-serif\` or \`monospace\`. Without it, missing local fonts fall back to whatever random default the user's browser chooses.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কেন `font-family`-তে একটি মাত্র ফন্ট না দিয়ে একাধিক ফন্ট (Font Stack) কমা দিয়ে লেখা হয়?',
        questionEn: 'Why should `font-family` list multiple comma-separated fonts instead of just one?',
        explanationBn: 'ইউজারের ডিভাইসে প্রথম ফন্টটি না থাকলে ব্রাউজার যেন পর্যায়ক্রমে পরের বিকল্প ফন্ট বা সর্বশেষ জেনেরিক ফন্ট বেছে নিতে পারে।',
        explanationEn: 'If the user’s system lacks the first font, the browser walks down the fallback stack until it finds an available match.',
        options: [
          {
            textBn: 'প্রথম ফন্টটি ডিভাইসে না থাকলে যেন বিকল্প ফন্ট ব্যবহার হয়',
            textEn: 'So the browser falls back gracefully if the first font is missing',
            isCorrect: true,
          },
          {
            textBn: 'এতে ব্রাউজার সবগুলো ফন্ট মিশিয়ে নতুন ফন্ট বানায়',
            textEn: 'It blends all listed fonts into one typeface',
            isCorrect: false,
          },
          {
            textBn: 'শুধুমাত্র ফন্ট সাইজ দ্বিগুণ করার জন্য',
            textEn: 'To double the font size',
            isCorrect: false,
          },
          {
            textBn: 'কমপক্ষে ৩টি ফন্ট না দিলে CSS কাজ করে না',
            textEn: 'CSS throws a syntax error with fewer than 3 fonts',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'যদি রুট ফন্ট সাইজ `16px` হয়, তবে `1.5rem` সমান কত পিক্সেল হবে?',
        questionEn: 'When the root font size is `16px`, how many pixels tall is `1.5rem`?',
        explanationBn: '১ rem মানে মূল সাইজ ১৬px; তাই ১.৫ × ১৬ = ২৪ পিক্সেল।',
        explanationEn: '`1rem` equals the root `16px`, so `1.5 * 16 = 24px`.',
        options: [
          { textBn: '24px', textEn: '24px', isCorrect: true },
          { textBn: '15px', textEn: '15px', isCorrect: false },
          { textBn: '32px', textEn: '32px', isCorrect: false },
          { textBn: '18px', textEn: '18px', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 17. CSS Icons
  // ────────────────────────────────────────────────────────────
  {
    slug: 'icons',
    groupKey: 'css-tutorial',
    sortOrder: 17,
    titleBn: 'CSS আইকন (Icons)',
    titleEn: 'CSS Icons',
    contentBn: `**CSS আইকন** যেকোনো বাটন, মেনু বা স্ট্যাটাস ব্যাজকে এক নজরে চেনা সহজ করে। আগে Font Awesome বা Google Icons-এর মতো আইকন ফন্ট জনপ্রিয় ছিল, আর আজকের প্রজেক্টগুলোতে **Inline SVG** সবচেয়ে বেশি ব্যবহৃত হয়—কারণ এতে আলাদা ফাইল লোড করতে হয় না, যত জুম করো ফাটে না, আর CSS-এর \`color\` বদলালেই আইকনের রঙও সাথে সাথে বদলে যায়!

## আইকন যোগ করার ২টি প্রধান উপায়

| উপায় | সুবিধা | কখন ব্যবহার করবে |
| --- | --- | --- |
| **Inline SVG + CSS** | শূন্য নেটওয়ার্ক লোড, \`currentColor\` দিয়ে রঙ অটো বদলায় | আধুনিক React/Next.js ও দ্রুত ওয়েবসাইটে (**সেরা**) |
| **Icon Font (CDN)** | \`<link>\` বসিয়ে \`<i class="...">\` ক্লাসে হাজারো আইকন | দ্রুত প্রোটোটাইপে বা Bootstrap টেমপ্লেটে |

## \`currentColor\` দিয়ে স্মার্ট SVG আইকন স্টাইল করো

SVG-এর ভেতর \`stroke="currentColor"\` (অথবা \`fill="currentColor"\`) দিলে আইকনটি নিজে থেকেই প্যারেন্ট বাটনের টেক্সট রঙ ধার করে! আলাদা করে SVG-তে রঙ লিখতে হয় না—বাটনে হোভার করলেই লেখা ও আইকন একসাথে রঙ বদলায়।

নিচের লাইভ বাটনগুলোতে হোভার করে দেখো আইকন ও টেক্সট কীভাবে একসাথে জ্বলে ওঠে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .icon-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        margin-right: 10px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #cbd5e1;
        font-weight: bold;
        cursor: pointer;
      }
      .icon-btn:hover {
        color: #4ade80;
        border-color: #22c55e;
      }
      .icon {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
      }
    </style>
  </head>
  <body>
    <button class="icon-btn" type="button">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M5 12h14M13 5l7 7-7 7" />
      </svg>
      <span>শুরু করো</span>
    </button>

    <button class="icon-btn" type="button">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>সেভ হয়েছে</span>
    </button>
  </body>
</html>
\`\`\`

[[tip]]
যদি আইকন আর লেখা এক লাইনে উঁচু-নিচু দেখায়, তবে বাটনে **\`display: inline-flex; align-items: center; gap: 8px;\`** দাও—এক লাইনেই আইকন আর টেক্সট ঠিক মাঝবরাবর বসে যাবে।
[[/tip]]

[[warn]]
কখনো শুধু আইকন-ওয়ালা বাটন বানালে (ভেতরে কোনো লেখা না থাকলে) HTML-এ \`aria-label="Search"\` দিতে ভুলো না—নইলে স্ক্রিন রিডার ব্যবহারকারীরা বুঝতে পারবেন না বাটনটা কী কাজের।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS icons** make navigation links, alert banners, and action buttons instantly scannable. You can load icon font packs via a stylesheet CDN or embed crisp **inline SVG icons** directly in HTML and size and color them cleanly with CSS.

Inline SVGs have become the modern default because they load zero external fonts, stay razor-sharp at every zoom level, and automatically match parent button colors via \`currentColor\`.

## Two common ways to style icons

| Approach | Strength | Best fit |
| --- | --- | --- |
| **Inline SVG + CSS** | Instant render, sharp on Retina displays, inherits \`currentColor\` | Modern apps and custom UI components |
| **Icon Font CDN** | Huge icon libraries via short class names like \`<i class="...">\` | Quick prototypes without custom SVG assets |

## Sync icon and text color with \`currentColor\`

Notice both buttons below set \`stroke="currentColor"\` inside the SVG. Hover over a button and watch the text and arrow icon flip green together from one single CSS \`color\` rule:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .icon-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        margin-right: 10px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #cbd5e1;
        font-weight: bold;
        cursor: pointer;
      }
      .icon-btn:hover {
        color: #4ade80;
        border-color: #22c55e;
      }
      .icon {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
      }
    </style>
  </head>
  <body>
    <button class="icon-btn" type="button">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M5 12h14M13 5l7 7-7 7" />
      </svg>
      <span>Get Started</span>
    </button>

    <button class="icon-btn" type="button">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>Saved</span>
    </button>
  </body>
</html>
\`\`\`

[[tip]]
Pair an icon and label using **\`display: inline-flex; align-items: center; gap: 8px;\`** on the button or link—never manually nudge icons with weird top/bottom pixel offsets.
[[/tip]]

[[warn]]
Building an icon-only button with zero visible text inside? Always include \`aria-label="Close"\` (or an accessible description) on the \`<button>\` so screen readers don't announce an unlabeled empty control.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'SVG আইকনে `stroke="currentColor"` ব্যবহার করলে কী সুবিধা পাওয়া যায়?',
        questionEn: 'What benefit do you get by using `currentColor` inside an inline SVG icon?',
        explanationBn: '`currentColor` প্যারেন্ট বাটনের CSS `color` প্রোপার্টিকে ধরে নেয়—তাই বাটনে `:hover` রঙ বদলালে আইকনও সাথে সাথে বদলে যায়।',
        explanationEn: '`currentColor` inherits the element’s computed CSS `color`, so hover and active states recolor text and icon automatically.',
        options: [
          {
            textBn: 'বাটনের টেক্সট `color` বদলালেই আইকনের রঙও অটো বদলে যায়',
            textEn: 'The icon automatically matches the button’s CSS color and hover states',
            isCorrect: true,
          },
          {
            textBn: 'আইকনের আকার দ্বিগুণ বড় হয়ে যায়',
            textEn: 'The icon doubles in width',
            isCorrect: false,
          },
          {
            textBn: 'এটি আইকনকে অ্যানিমেটেড GIF বানিয়ে দেয়',
            textEn: 'It converts the SVG into a GIF',
            isCorrect: false,
          },
          {
            textBn: 'HTML-এ `width` লেখা লাগে না',
            textEn: 'Browsers ignore CSS sizing',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'আইকন ও পাশের লেখাকে ঠিক একই সমান্তরাল লাইনে মাঝবরাবর সাজাতে কোন CSS জুটি সবচেয়ে পরিষ্কার?',
        questionEn: 'Which CSS pairing aligns an icon vertically alongside adjacent label text cleanly?',
        explanationBn: '`display: inline-flex; align-items: center;` দিলে আইকন ও টেক্সট একই অক্ষের মাঝখানে বসে এবং `gap` দিয়ে ফাঁকা দেওয়া যায়।',
        explanationEn: '`display: inline-flex; align-items: center;` centers both the icon and text vertically with clean `gap` control.',
        options: [
          { textBn: 'display: inline-flex; align-items: center;', textEn: 'display: inline-flex; align-items: center;', isCorrect: true },
          { textBn: 'float: right; margin: -5px;', textEn: 'float: right; margin: -5px;', isCorrect: false },
          { textBn: 'text-align: justify;', textEn: 'text-align: justify;', isCorrect: false },
          { textBn: 'position: fixed;', textEn: 'position: fixed;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 18. CSS Links
  // ────────────────────────────────────────────────────────────
  {
    slug: 'links',
    groupKey: 'css-tutorial',
    sortOrder: 18,
    titleBn: 'CSS লিংক (Links)',
    titleEn: 'CSS Links',
    contentBn: `HTML-এর সাধারণ \`<a>\` লিংকগুলোকে ডিফল্ট অবস্থায় নীল-বেগুনি রঙ আর নিচের দাগসহ দেখতে বেশ সেকেলে লাগে। **CSS Links** দিয়ে তুমি যেকোনো লিংককে মাউস নেওয়ার পর রঙ বদলানো থেকে শুরু করে ঝকঝকে **বাটন কার্ডে** রূপান্তর করতে পারো—তার জন্য লিংকের ৪টি অবস্থা বা **State** চিনলেই যথেষ্ট।

## লিংকের ৪টি অবস্থা (LoVe HAte নিয়ম!)

| Pseudo-class | কখন কাজ করে | মনে রাখার সিরিয়াল |
| --- | --- | --- |
| \`a:link\` | সাধারণ, এখনো ক্লিক না করা লিংক | **L**o |
| \`a:visited\` | ইউজার আগেই ভিজিট করেছে এমন লিংক | **V**e |
| \`a:hover\` | মাউস পয়েন্টার ওপর দিয়ে গেলে | **H** |
| \`a:active\` | ঠিক ক্লিক করে ধরে রাখার মুহূর্তে | **A**te |

## লিংক থেকে মডার্ন CTA বাটন তৈরি

নিচের কোডে দেখো প্রথমটি পরিষ্কার টেক্সট লিংক (হোভার করলে নিচে আন্ডারলাইন আসে), আর দ্বিতীয় লিংকটিকে \`display: inline-block\`, \`padding\`, আর \`text-decoration: none\` দিয়ে বাটনে বদলে ফেলা হয়েছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .nav-link:link,
      .nav-link:visited {
        color: #93c5fd;
        text-decoration: none;
        margin-right: 18px;
        font-weight: bold;
      }
      .nav-link:hover {
        color: #4ade80;
        text-decoration: underline;
      }
      .nav-link:active {
        color: #ffffff;
      }

      .cta-link {
        display: inline-block;
        padding: 10px 18px;
        background: #22c55e;
        color: #052e16;
        text-decoration: none;
        border-radius: 8px;
        font-weight: bold;
      }
      .cta-link:hover {
        background: #4ade80;
      }
    </style>
  </head>
  <body>
    <a class="nav-link" href="#docs">ডকুমেন্টেশন</a>
    <a class="cta-link" href="#signup">ফ্রি অ্যাকাউন্ট খোলো</a>
  </body>
</html>
\`\`\`

[[warn]]
সিরিয়াল ভঙ্গ করলে লিংক নষ্ট হয়! তুমি যদি \`a:hover\` ওপরে লিখে তার **নিচে** \`a:link\` বা \`a:visited\` লেখো, তবে হোভার রঙ আর কাজ করবে না। তাই **\`L → V → H → A\`** (LoVe HAte) অর্ডার সবসময় মেনে চলবে!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Default browser \`<a>\` links show up in retro blue with hard underlines and turn purple after clicks. **CSS Links** let you style clean navigation text, responsive hover feedback, and full call-to-action pill buttons by targeting a link's four interactive states.

## The 4 link states (remember **LoVe HAte**)

| State | Trigger | Order |
| --- | --- | --- |
| \`a:link\` | Unvisited normal link | **L** |
| \`a:visited\` | Link the user has opened before | **V** |
| \`a:hover\` | Mouse pointer glides over the link | **H** |
| \`a:active\` | Moment the link is pressed down | **A** |

## Style text links and button links side by side

Hover and click both links below—the first acts as an editorial nav link, while the second adds \`display: inline-block;\` and padding to behave like a full CTA button:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .nav-link:link,
      .nav-link:visited {
        color: #93c5fd;
        text-decoration: none;
        margin-right: 18px;
        font-weight: bold;
      }
      .nav-link:hover {
        color: #4ade80;
        text-decoration: underline;
      }
      .nav-link:active {
        color: #ffffff;
      }

      .cta-link {
        display: inline-block;
        padding: 10px 18px;
        background: #22c55e;
        color: #052e16;
        text-decoration: none;
        border-radius: 8px;
        font-weight: bold;
      }
      .cta-link:hover {
        background: #4ade80;
      }
    </style>
  </head>
  <body>
    <a class="nav-link" href="#docs">Read Docs</a>
    <a class="cta-link" href="#signup">Create Free Account</a>
  </body>
</html>
\`\`\`

[[warn]]
CSS cascade order breaks if you mix up the link states! Always write **\`:link\` and \`:visited\` BEFORE \`:hover\`**, and **\`:hover\` BEFORE \`:active\`** (**LVHA**)—otherwise \`:visited\` or \`:link\` overrides your hover color.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'CSS-এ লিংকের চারটি স্টেট লেখার সঠিক ক্রম (LoVe HAte নিয়ম) কোনটি?',
        questionEn: 'In what exact order should link pseudo-classes appear in CSS (**LVHA** rule)?',
        explanationBn: 'ক্যাসকেডের কারণে :link → :visited → :hover → :active ক্রমে লিখলেই প্রতিটি স্টেট সঠিকভাবে ওভাররাইড হয়ে কাজ করে।',
        explanationEn: 'Ordering them `:link → :visited → :hover → :active` ensures hover and active states never get overridden by base link rules.',
        options: [
          { textBn: ':link → :visited → :hover → :active', textEn: ':link → :visited → :hover → :active', isCorrect: true },
          { textBn: ':hover → :active → :link → :visited', textEn: ':hover → :active → :link → :visited', isCorrect: false },
          { textBn: ':visited → :hover → :link → :active', textEn: ':visited → :hover → :link → :active', isCorrect: false },
          { textBn: ':active → :hover → :visited → :link', textEn: ':active → :hover → :visited → :link', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `<a>` লিংককে দেখতে সুন্দর বাটনের মতো করার জন্য `padding` যেন পুরোপুরি কাজ করে, সেজন্য কোন `display` মান যোগ করা উচিত?',
        questionEn: 'Which `display` property ensures top and bottom `padding` on a link button works without overlapping nearby lines?',
        explanationBn: 'ডিফল্ট `inline` লিংকে ওপর-নিচের প্যাডিং লেআউট মানে না; তাই `display: inline-block;` দিলে সেটি সুন্দর বাটনের মতো জায়গা নেয়।',
        explanationEn: 'Plain inline elements ignore vertical layout spacing; `display: inline-block;` lets button padding push neighboring lines cleanly.',
        options: [
          { textBn: 'display: inline-block;', textEn: 'display: inline-block;', isCorrect: true },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'display: none;', textEn: 'display: none;', isCorrect: false },
          { textBn: 'display: table-cell;', textEn: 'display: table-cell;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 19. CSS Lists
  // ────────────────────────────────────────────────────────────
  {
    slug: 'lists',
    groupKey: 'css-tutorial',
    sortOrder: 19,
    titleBn: 'CSS লিস্ট (Lists)',
    titleEn: 'CSS Lists',
    contentBn: `HTML-এর \`<ul>\` আর \`<ol>\` শুধু কালো ডট বা ১-২-৩ তালিকা বানানোর জন্য নয়—আসলে ওয়েবসাইটের প্রায় সব **নেভিগেশন মেনু, সাইডবার আর প্রাইসিং ফিচার চেকলিস্ট** বানানো হয় \`<ul>\` দিয়ে, আর সেগুলোকে সুন্দর সাজায় **CSS Lists** প্রোপার্টি!

## লিস্ট সাজানোর মূল প্রোপার্টিগুলো

| প্রোপার্টি | জনপ্রিয় মান | কাজ |
| --- | --- | --- |
| \`list-style-type\` | \`disc\`, \`square\`, \`decimal\`, \`none\` | বুলেট বা নম্বরের ধরন বদলানো বা পুরোপুরি মুছে ফেলা |
| \`list-style-position\` | \`outside\` (ডিফল্ট), \`inside\` | বুলেটটি বক্সের ভেতরে থাকবে নাকি বাইরে |
| শর্টহ্যান্ড \`list-style\` | \`list-style: none;\` | এক লাইনেই সব ডিফল্ট বুলেট সরিয়ে ফেলা |

## বুলেট ছাড়া আধুনিক চেকলিস্ট ও ন্যাভ মেনু

যখনই \`<ul>\` দিয়ে মেনু বা ফিচার কার্ড বানাবে, দুটি জিনিস রিসেট করতে হয়: \`list-style: none;\` (ডট সরানো) এবং \`padding: 0; margin: 0;\` (ব্রাউজারের ডিফল্ট বাম ফাঁকা জায়গা সরানো)।

নিচের উদাহরণে প্রথম তালিকাটি সাধারণ \`square\` বুলেট রেখেছে, আর দ্বিতীয়টি সব বুলেট মুছে আধুনিক কার্ড চেকলিস্টে পরিণত হয়েছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .classic-list {
        list-style-type: square;
        color: #cbd5e1;
        margin-bottom: 18px;
      }
      .feature-list {
        list-style: none;
        padding: 0;
        margin: 0;
        max-width: 300px;
      }
      .feature-list li {
        background: #1e293b;
        border-left: 4px solid #22c55e;
        padding: 10px 12px;
        margin-bottom: 8px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <ul class="classic-list">
      <li>স্কয়ার বুলেট আইটেম ১</li>
      <li>স্কয়ার বুলেট আইটেম ২</li>
    </ul>

    <ul class="feature-list">
      <li>✓ আনলিমিটেড লাইভ কোড</li>
      <li>✓ বাংলা ও ইংরেজি গাইড</li>
      <li>✓ প্রতিটি অধ্যায়ে কুইজ</li>
    </ul>
  </body>
</html>
\`\`\`

[[tip]]
অনেকে \`list-style: none;\` দিয়েও দেখে তালিকাটা এখনো ডানে সরে আছে! তার কারণ ব্রাউজার প্রতিটি \`<ul>\`-এ ডিফল্ট **\`padding-left: 40px;\`** দিয়ে রাখে। তাই মেনু বা কার্ড লিস্ট বানানোর সময় অবশ্যই সাথে \`padding: 0;\` যোগ করবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `HTML \`<ul>\` and \`<ol>\` lists don't have to stay boring black bullets or numbered lines. Nearly every **navigation bar, sidebar, and SaaS pricing checklist** on the web starts as a semantic \`<ul>\`, then strips or restyles bullets cleanly with CSS.

## Core CSS list properties

| Property | Common values | Purpose |
| --- | --- | --- |
| \`list-style-type\` | \`disc\`, \`square\`, \`decimal\`, \`none\` | Swaps marker shapes or removes bullets cleanly |
| \`list-style-position\` | \`outside\` (default), \`inside\` | Controls whether bullets hang outside text or wrap inside |
| \`list-style\` | \`none\` | One-line shorthand to clear default list markers |

## Build a clean card checklist from a \`<ul>\`

List 1 keeps classic square bullets; List 2 clears bullets with \`list-style: none; padding: 0; margin: 0;\` and turns each \`<li>\` into a crisp dark checklist item:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .classic-list {
        list-style-type: square;
        color: #cbd5e1;
        margin-bottom: 18px;
      }
      .feature-list {
        list-style: none;
        padding: 0;
        margin: 0;
        max-width: 300px;
      }
      .feature-list li {
        background: #1e293b;
        border-left: 4px solid #22c55e;
        padding: 10px 12px;
        margin-bottom: 8px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <ul class="classic-list">
      <li>Square bullet point one</li>
      <li>Square bullet point two</li>
    </ul>

    <ul class="feature-list">
      <li>✓ Interactive TryIt previews</li>
      <li>✓ Real-world code challenges</li>
      <li>✓ Quick concept quizzes</li>
    </ul>
  </body>
</html>
\`\`\`

[[tip]]
Removed bullets with \`list-style: none;\` yet your menu still sits indented 40px from the left? Browsers give \`<ul>\` and \`<ol>\` default left padding—add **\`padding: 0;\`** to align items flush left.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `<ul>` মেনু থেকে ডিফল্ট গোল ডট ও বাম পাশের বাড়তি ফাঁকা জায়গা দুটোই সরাতে কোন দুটি নিয়ম একসাথে লাগে?',
        questionEn: 'Which two declarations remove both default bullets and the built-in 40px left indent on a `<ul>` menu?',
        explanationBn: '`list-style: none;` দিলে বুলেট মুছে যায়, আর `padding: 0;` দিলে ব্রাউজারের ডিফল্ট বাম ইনডেন্ট চলে যায়।',
        explanationEn: '`list-style: none;` hides markers while `padding: 0;` resets the default left indentation.',
        options: [
          { textBn: 'list-style: none; এবং padding: 0;', textEn: 'list-style: none; and padding: 0;', isCorrect: true },
          { textBn: 'text-decoration: none; এবং color: white;', textEn: 'text-decoration: none; and color: white;', isCorrect: false },
          { textBn: 'bullet: hidden; এবং border: 0;', textEn: 'bullet: hidden; and border: 0;', isCorrect: false },
          { textBn: 'outline: none; এবং height: auto;', textEn: 'outline: none; and height: auto;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'তালিকার আইটেমের সামনে গোল ডটের বদলে চৌকো বক্স (`■`) বসাতে `list-style-type`-এর মান কী হবে?',
        questionEn: 'Which `list-style-type` value changes round list bullets into solid squares?',
        explanationBn: '`list-style-type: square;` দিলে প্রতিটা `<li>`-এর আগে চৌকো বুলেট আসে।',
        explanationEn: '`list-style-type: square;` switches default round markers to squares.',
        options: [
          { textBn: 'square', textEn: 'square', isCorrect: true },
          { textBn: 'box', textEn: 'box', isCorrect: false },
          { textBn: 'decimal', textEn: 'decimal', isCorrect: false },
          { textBn: 'block', textEn: 'block', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 20. CSS Tables
  // ────────────────────────────────────────────────────────────
  {
    slug: 'tables',
    groupKey: 'css-tutorial',
    sortOrder: 20,
    titleBn: 'CSS টেবিল (Tables)',
    titleEn: 'CSS Tables',
    contentBn: `HTML-এ তৈরি সাদামাটা টেবিল ব্রাউজারে দেখতে খুবই জরাজীর্ণ—কোনো বর্ডার থাকে না, লেখা একটার গায়ে আরেকটা লেগে থাকে। **CSS Tables** প্রোপার্টি দিয়ে তুমি মাত্র কয়েক লাইন কোডেই ঝকঝকে ড্যাশবোর্ড ডেটা টেবিল বানাতে পারো—জেব্রা-স্ট্রাইপ রঙ আর হোভার হাইলাইটসহ!

## সুন্দর টেবিলের ৪টি গোপন কৌশল

| কৌশল | CSS নিয়ম | কেন দরকার |
| --- | --- | --- |
| ১. ডাবল বর্ডার জোড়া লাগানো | \`border-collapse: collapse;\` | প্রতিটি ঘরের আলাদা দুটো দাগ মিশিয়ে ১টা পরিষ্কার দাগ বানাতে |
| ২. আরামদায়ক গ্যাপ | \`th, td { padding: 10px 14px; }\` | লেখাগুলো যেন দাগের গায়ে লেগে না থাকে |
| ৩. জেব্রা স্ট্রাইপ | \`tr:nth-child(even) { ... }\` | এক সারি পরপর হালকা ভিন্ন রঙ দিলে চোখ লাইন হারায় না |
| ৪. মোবাইল সেফটি | প্যারেন্টে \`overflow-x: auto;\` | চওড়া টেবিল মোবাইলে পুরো পেজ ভেঙে ফেলবে না |

## মডার্ন জেব্রা-স্ট্রাইপ টেবিল চালিয়ে দেখো

নিচের টেবিলের যেকোনো সারির ওপর মাউস নিয়ে যাও—রঙ হাইলাইট হবে, আর নিচের বা ওপরে ডাবল বর্ডার ছাড়াই প্রতিটি সেল একদম পরিষ্কার দেখাচ্ছে!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        background: #1e293b;
        border-radius: 8px;
        overflow: hidden;
      }
      th, td {
        padding: 10px 14px;
        text-align: left;
        border-bottom: 1px solid #334155;
      }
      th {
        background: #065f46;
        color: #ecfdf5;
      }
      tr:nth-child(even) td {
        background: #172033;
      }
      tbody tr:hover td {
        background: #273549;
      }
    </style>
  </head>
  <body>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>কোর্স</th>
            <th>মডিউল</th>
            <th>স্ট্যাটাস</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>HTML5</td>
            <td>৫৯টি</td>
            <td>সম্পূর্ণ</td>
          </tr>
          <tr>
            <td>CSS3</td>
            <td>চলমান</td>
            <td>সক্রিয়</td>
          </tr>
          <tr>
            <td>JavaScript</td>
            <td>পরবর্তী</td>
            <td>শীঘ্রই</td>
          </tr>
        </tbody>
      </table>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
টেবিলে \`td, th { border: 1px solid ... }\` দিলে কিন্তু ভুলে \`table { border-collapse: collapse; }\` না দিলে প্রতিটি ঘরের চারপাশে জোড়া-জোড়া বিশ্রী দাগ দেখা যায়! তাই টেবিল স্টাইল করার একদম প্রথম কাজ হলো **\`border-collapse: collapse;\`** লেখা।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Raw HTML tables look stark and cramped—tight text, no padding, and awkward double borders if you simply add lines to cells. A handful of **CSS Table** rules turns any raw \`<table>\` into a crisp dashboard data grid with zebra striping and hover states.

## 4 secrets of clean CSS tables

| Technique | CSS rule | Why it matters |
| --- | --- | --- |
| Collapse double borders | \`border-collapse: collapse;\` | Merges neighboring cell borders into crisp single lines |
| Generous cell breathing room | \`th, td { padding: 10px 14px; }\` | Keeps numbers and labels from crashing into cell lines |
| Zebra row striping | \`tr:nth-child(even)\` | Helps eyes track smoothly across wide columns |
| Mobile scroll guard | \`overflow-x: auto;\` on a wrapper \`<div>\` | Keeps wide tables scrollable without breaking phone layout |

## Preview a modern zebra-striped table live

Hover over any row below to watch the highlight track your cursor, and notice how \`border-collapse: collapse;\` eliminates double grid lines:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        background: #1e293b;
        border-radius: 8px;
        overflow: hidden;
      }
      th, td {
        padding: 10px 14px;
        text-align: left;
        border-bottom: 1px solid #334155;
      }
      th {
        background: #065f46;
        color: #ecfdf5;
      }
      tr:nth-child(even) td {
        background: #172033;
      }
      tbody tr:hover td {
        background: #273549;
      }
    </style>
  </head>
  <body>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Track</th>
            <th>Modules</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>HTML5</td>
            <td>59</td>
            <td>Complete</td>
          </tr>
          <tr>
            <td>CSS3</td>
            <td>Active</td>
            <td>In Progress</td>
          </tr>
          <tr>
            <td>JavaScript</td>
            <td>Next</td>
            <td>Upcoming</td>
          </tr>
        </tbody>
      </table>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Never add cell borders without setting **\`border-collapse: collapse;\`** on \`<table>\`. By default, cells separate by a tiny gap, producing chunky double lines everywhere.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'টেবিলের সেলগুলোর মাঝের বিশ্রী ডাবল বর্ডার মিশিয়ে একটি পরিষ্কার সরল দাগে রূপান্তর করতে কোন CSS নিয়ম লাগে?',
        questionEn: 'Which CSS declaration merges double cell borders into a single crisp line inside a `<table>`?',
        explanationBn: '`table { border-collapse: collapse; }` দিলে পাশাপাশি থাকা দুটি সেলের বর্ডার একত্র হয়ে একটি একক পরিচ্ছন্ন রেখায় পরিণত হয়।',
        explanationEn: '`border-collapse: collapse;` eliminates cell gaps and merges adjacent borders into one clean line.',
        options: [
          { textBn: 'border-collapse: collapse;', textEn: 'border-collapse: collapse;', isCorrect: true },
          { textBn: 'border-merge: single;', textEn: 'border-merge: single;', isCorrect: false },
          { textBn: 'table-layout: fix;', textEn: 'table-layout: fix;', isCorrect: false },
          { textBn: 'border-spacing: 10px;', textEn: 'border-spacing: 10px;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'চওড়া কোনো টেবিল যেন ছোট মোবাইল স্ক্রিনে পুরো ওয়েবসাইটের লেআউট ভেঙে বাইরে চলে না যায়, তার জন্য প্যারেন্ট `<div>`-এ কী দেওয়া উচিত?',
        questionEn: 'What CSS rule on a wrapper `<div>` keeps a wide table from stretching and breaking a narrow mobile layout?',
        explanationBn: 'টেবিলের বাইরের কন্টেইনারে `overflow-x: auto;` দিলে স্ক্রিন ছোট হলে শুধু টেবিলটুকু ডানে-বামে স্ক্রল করা যায়।',
        explanationEn: 'Wrapping the table in a container with `overflow-x: auto;` enables horizontal scrolling strictly inside the table wrapper.',
        options: [
          { textBn: 'overflow-x: auto;', textEn: 'overflow-x: auto;', isCorrect: true },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'position: absolute;', textEn: 'position: absolute;', isCorrect: false },
          { textBn: 'white-space: nowrap;', textEn: 'white-space: nowrap;', isCorrect: false },
        ],
      },
    ],
  },
]
