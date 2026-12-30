import type { CssChapterDef } from './types'

/**
 * CSS Batch 5 (Lessons 21–25):
 *   21. display   — CSS Display
 *   22. max-width — CSS Max-width
 *   23. position  — CSS Position
 *   24. z-index   — CSS Z-index
 *   25. overflow  — CSS Overflow
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_05: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 21. CSS Display
  // ────────────────────────────────────────────────────────────
  {
    slug: 'display',
    groupKey: 'css-tutorial',
    sortOrder: 21,
    titleBn: 'CSS ডিসপ্লে (Display)',
    titleEn: 'CSS Display',
    contentBn: `**CSS \`display\` প্রোপার্টি** নির্ধারণ করে একটি HTML এলিমেন্ট স্ক্রিনে পুরো প্রস্থ জুড়ে লাইন দখল করবে নাকি লেখার মতো পাশাপাশি বসবে। লেআউট সাজানোর মূল চাবিকাঠি হলো এই প্রোপার্টি—কারণ এর সাহায্যেই \`<span>\`-কে বাটনে বা \`<li>\` মেনুকে পাশাপাশি বারে বদলে দেওয়া যায়।

## সবচেয়ে দরকারি ৪টি \`display\` ভ্যালু

| ভ্যালু | আচরণ | \`width\` / \`height\` কাজ করে? |
| --- | --- | --- |
| \`block\` | নতুন লাইনে শুরু হয় ও পুরো প্রস্থ নেয় (\`<div>\`, \`<p>\`) | হ্যাঁ |
| \`inline\` | পাশাপাশি বসে, শুধু নিজের কনটেন্টের জায়গা নেয় (\`<span>\`, \`<a>\`) | না |
| \`inline-block\` | পাশাপাশি বসে, কিন্তু ব্লকের মতো প্রস্থ-উচ্চতা নেয় | হ্যাঁ |
| \`none\` | পুরোপুরি অদৃশ্য হয় এবং কোনো জায়গাই দখল করে না | প্রযোজ্য নয় |

## \`display: none\` বনাম \`visibility: hidden\`

দুটোই এলিমেন্টকে চোখের আড়াল করে, কিন্তু তফাৎটা বড়:
- **\`display: none;\`** এলিমেন্টকে পেজ থেকে একেবারে গায়েব করে দেয়—নিচের কনটেন্ট ওপরে উঠে এসে সেই ফাঁকা জায়গা ভরে দেয়।
- **\`visibility: hidden;\`** শুধু এলিমেন্টকে অদৃশ্য করে, কিন্তু তার জায়গাটা শূন্য বক্স হিসেবে ধরে রাখে।

নিচের উদাহরণে \`inline\`, \`inline-block\` এবং লুকানোর এই তফাৎটা হাতে-কলমে দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .chip-inline {
        display: inline;
        background: #334155;
        padding: 4px 8px;
        width: 140px; /* inline-এ কাজ করবে না */
      }
      .chip-ib {
        display: inline-block;
        background: #16a34a;
        color: #ffffff;
        padding: 8px 14px;
        width: 140px;
        text-align: center;
        border-radius: 8px;
        margin-top: 10px;
      }
      .ghost {
        visibility: hidden;
        background: #dc2626;
        padding: 6px;
        margin-top: 8px;
      }
      .after {
        background: #1e293b;
        border: 1px dashed #38bdf8;
        padding: 8px;
        margin-top: 6px;
      }
    </style>
  </head>
  <body>
    <span class="chip-inline">Inline ট্যাগ</span>
    <span class="chip-inline">পাশাপাশি</span>
    <br>
    <span class="chip-ib">Inline-Block (140px)</span>
    <span class="chip-ib">বাটন ২</span>

    <div class="ghost">আমি অদৃশ্য, তবু জায়গা ধরে আছি</div>
    <div class="after">দেখো! উপরের অদৃশ্য বক্সের জন্য নিচে ফাঁকা জায়গা রয়ে গেছে।</div>
  </body>
</html>
\`\`\`

[[warn]]
অনেকেই \`<a>\` বা \`<span>\`-এ \`width: 160px; margin-top: 20px;\` দিয়ে অবাক হয়ে ভাবেন কাজ করছে না কেন! বাই ডিফল্ট এরা \`inline\`—তাই মাপ ও ওপর-নিচ মার্জিন পেতে হলে আগে **\`display: inline-block;\`** বা \`block\` দিতে হবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **CSS \`display\` property** controls how an element participates in page flow—whether it claims an entire row like a heading or flows side-by-side like words in a sentence. Mastering \`display\` is how you turn plain \`<li>\` items into horizontal nav bars or give inline links crisp button dimensions.

## The 4 classic \`display\` values

| Value | Flow behavior | Honors \`width\` & \`height\`? |
| --- | --- | --- |
| \`block\` | Starts on a new line, stretches across available width | Yes |
| \`inline\` | Sits beside neighbors, wraps text tightly | No |
| \`inline-block\` | Sits inline beside siblings, yet obeys box sizing | Yes |
| \`none\` | Completely removed from visual layout (0 space) | N/A |

## \`display: none\` vs \`visibility: hidden\`

Both hide elements from view, but they behave very differently in layout:
- **\`display: none;\`** collapses the element completely—siblings below immediately slide up to fill the gap.
- **\`visibility: hidden;\`** paints the element transparent while preserving its empty footprint in the layout.

Compare \`inline\`, \`inline-block\`, and hidden spacing below (try swapping \`.ghost\` to \`display: none;\`):

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag-inline {
        display: inline;
        background: #334155;
        padding: 4px 8px;
        width: 140px; /* Ignored on inline elements */
      }
      .tag-ib {
        display: inline-block;
        background: #16a34a;
        color: #ffffff;
        padding: 8px 14px;
        width: 140px;
        text-align: center;
        border-radius: 8px;
        margin-top: 10px;
      }
      .ghost {
        visibility: hidden;
        background: #dc2626;
        padding: 6px;
        margin-top: 8px;
      }
      .after {
        background: #1e293b;
        border: 1px dashed #38bdf8;
        padding: 8px;
        margin-top: 6px;
      }
    </style>
  </head>
  <body>
    <span class="tag-inline">Inline tag</span>
    <span class="tag-inline">Next to it</span>
    <br>
    <span class="tag-ib">Inline-Block (140px)</span>
    <span class="tag-ib">Button 2</span>

    <div class="ghost">I am invisible, yet reserving space</div>
    <div class="after">Notice the blank gap above caused by visibility: hidden.</div>
  </body>
</html>
\`\`\`

[[warn]]
Trying to apply \`width\`, \`height\`, or top/bottom \`margin\` to a \`<span>\` or \`<a>\` silently fails while its display stays \`inline\`. Switch it to **\`display: inline-block;\`** whenever you want inline flow plus full box sizing.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন `display` ভ্যালুটি এলিমেন্টকে পাশাপাশি বসতে দেয় এবং সাথে `width` ও `height`-ও মেনে চলে?',
        questionEn: 'Which `display` value lets elements sit side-by-side while still respecting `width` and `height`?',
        explanationBn: '`inline-block` একদিকে `inline`-এর মতো পাশাপাশি বসে, অন্যদিকে `block`-এর মতো প্রস্থ ও উচ্চতা গ্রহণ করে।',
        explanationEn: '`inline-block` flows horizontally like an inline element while honoring explicit width, height, and vertical margins.',
        options: [
          { textBn: 'inline-block', textEn: 'inline-block', isCorrect: true },
          { textBn: 'inline', textEn: 'inline', isCorrect: false },
          { textBn: 'block', textEn: 'block', isCorrect: false },
          { textBn: 'none', textEn: 'none', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি এলিমেন্ট লুকানোর পরও যদি পেজে তার ফাঁকা জায়গাটা ধরে রাখতে চাও, কোন প্রোপার্টি ব্যবহার করবে?',
        questionEn: 'Which declaration hides an element visually while keeping its empty layout space intact?',
        explanationBn: '`visibility: hidden;` এলিমেন্টটিকে অদৃশ্য করে কিন্তু লেআউটে তার জায়গা দখল করে রাখে; অপরদিকে `display: none;` জায়গাটুকুও মুছে দেয়।',
        explanationEn: '`visibility: hidden;` leaves the element’s footprint behind, whereas `display: none;` collapses its space completely.',
        options: [
          { textBn: 'visibility: hidden;', textEn: 'visibility: hidden;', isCorrect: true },
          { textBn: 'display: none;', textEn: 'display: none;', isCorrect: false },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'overflow: hidden;', textEn: 'overflow: hidden;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 22. CSS Max-width
  // ────────────────────────────────────────────────────────────
  {
    slug: 'max-width',
    groupKey: 'css-tutorial',
    sortOrder: 22,
    titleBn: 'CSS ম্যাক্স-উইডথ (Max-width)',
    titleEn: 'CSS Max-width',
    contentBn: `**CSS \`max-width\`** বলে দেয় কোনো এলিমেন্ট বড় স্ক্রিনে সর্বোচ্চ কতটুকু চওড়া হতে পারবে—কিন্তু ছোট ফোনের স্ক্রিনে জায়গা কম থাকলে সে নিজেকে অটোমেটিক সংকুচিত করে ফিট করে নেয়। শুধু \`width: 600px;\` দিলে মোবাইলে ডানে-বামে বিরক্তিকর স্ক্রলবার চলে আসে, কিন্তু \`max-width: 600px;\` সেই সমস্যা একেবারে দূর করে।

## \`width\` বনাম \`max-width\` বনাম \`min-width\`

| প্রোপার্টি | আসল কাজ | কখন ব্যবহার করবে |
| --- | --- | --- |
| \`width\` | প্রস্থকে এক জায়গায় স্থির বা নির্দিষ্ট % রাখে | ভেতরের কনটেন্ট অনুযায়ী নির্দিষ্ট মাপে |
| \`max-width\` | প্রস্থের সর্বোচ্চ সীমা ঠিক করে দেয় | কার্ড, কন্টেইনার ও আর্টিকেল পেজ (সবসময় সেরা) |
| \`min-width\` | এর চেয়ে সরু হতে দেয় না | বাটন বা টেবিল কলাম ভেঙে যাওয়া আটকাতে |

## মাঝখানে সেন্টার করা রেসপনসিভ কন্টেইনার

আধুনিক ওয়েব লেআউটের সবচেয়ে জনপ্রিয় ৩ লাইনের সূত্র হলো:
- \`max-width: 560px;\` — ডেস্কটপে খুব বেশি ছড়িয়ে পড়বে না
- \`width: 100%;\` — ফোনে পুরো স্ক্রিন ব্যবহার করবে
- \`margin: 0 auto;\` — দুই পাশে সমান ফাঁকা রেখে মাঝে বসাবে

নিচের দুটি বক্সের তুলনা করে দেখো কেন \`max-width\` মোবাইল-বান্ধব:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .frame {
        width: 310px; /* ছোট ফোনের স্ক্রিন কল্পনা করো */
        border: 2px dashed #475569;
        padding: 10px;
      }
      .rigid-box {
        width: 420px;
        background: #991b1b;
        padding: 10px;
        margin-bottom: 12px;
        border-radius: 6px;
      }
      .smart-box {
        max-width: 420px;
        width: 100%;
        box-sizing: border-box;
        margin: 0 auto;
        background: #065f46;
        padding: 10px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="frame">
      <div class="rigid-box">স্থির width: 420px — দেখো ফ্রেমের বাইরে বেরিয়ে গেছে!</div>
      <div class="smart-box">max-width: 420px — জায়গা কম পেলে নিজেই ছোট হয়ে মানিয়ে নেয়।</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
\`max-width\` ও \`padding\` একসাথে ব্যবহার করলে **\`box-sizing: border-box;\`** যোগ করতে ভুলো না—না হলে প্যাডিং যোগ হয়ে বক্স সামান্য বাইরে ঠেলে দিতে পারে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`max-width\`** caps how wide an element can grow on large monitors while letting it shrink naturally inside tight mobile viewports. Hardcoding \`width: 600px;\` forces ugly horizontal scrollbars on phones, whereas \`max-width: 600px;\` eliminates overflow in a single line.

## Comparing \`width\`, \`max-width\`, and \`min-width\`

| Property | Behavior | Ideal use case |
| --- | --- | --- |
| \`width\` | Locks width to a fixed or percentage size | Icons, avatars, fixed columns |
| \`max-width\` | Sets an upper ceiling; shrinks freely below it | Page containers, readable blog prose, cards |
| \`min-width\` | Prevents squeezing narrower than a floor | Buttons, sidebar panels |

## The classic centered responsive container

Nearly every clean layout relies on this compact pattern:
- \`max-width: 560px;\` stops lines of text from stretching too wide to read comfortably.
- \`width: 100%;\` fills smaller screens cleanly.
- \`margin: 0 auto;\` centers the box horizontally once leftover space exists.

Compare a rigid \`width\` box against a \`max-width\` box inside a narrow \`310px\` phone wrapper below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .phone-frame {
        width: 310px;
        border: 2px dashed #475569;
        padding: 10px;
      }
      .rigid-box {
        width: 420px;
        background: #991b1b;
        padding: 10px;
        margin-bottom: 12px;
        border-radius: 6px;
      }
      .smart-box {
        max-width: 420px;
        width: 100%;
        box-sizing: border-box;
        margin: 0 auto;
        background: #065f46;
        padding: 10px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="phone-frame">
      <div class="rigid-box">Fixed width: 420px — breaks right out of the container!</div>
      <div class="smart-box">max-width: 420px — shrinks cleanly to fit any screen.</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Always pair \`max-width\` with **\`box-sizing: border-box;\`** (or omit fixed \`width: 100%\` on block elements) so internal \`padding\` never pushes the box past \`100%\` of its parent.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় স্ক্রিনে কার্ড সর্বোচ্চ ৬০০px চওড়া থাকবে কিন্তু মোবাইলে ছোট হয়ে ফিট হয়ে যাবে—কোনটি ব্যবহার করবে?',
        questionEn: 'Which CSS property caps a card at `600px` on desktop while letting it shrink neatly on small screens?',
        explanationBn: '`max-width: 600px;` সর্বোচ্চ প্রস্থ বেঁধে দেয় এবং জায়গা কম হলে কন্টেইনারকে অটো ছোট হতে দেয়।',
        explanationEn: '`max-width: 600px;` sets a ceiling without forcing a minimum width on narrow viewports.',
        options: [
          { textBn: 'max-width: 600px;', textEn: 'max-width: 600px;', isCorrect: true },
          { textBn: 'width: 600px;', textEn: 'width: 600px;', isCorrect: false },
          { textBn: 'min-width: 600px;', textEn: 'min-width: 600px;', isCorrect: false },
          { textBn: 'display: block;', textEn: 'display: block;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`max-width`-যুক্ত একটি কন্টেইনারকে পেজের ঠিক মাঝখানে আনার প্রচলিত নিয়ম কোনটি?',
        questionEn: 'Which declaration pairs with `max-width` to center a block container horizontally?',
        explanationBn: '`margin: 0 auto;` বাম ও ডান দিকের অতিরিক্ত ফাঁকা জায়গাকে সমান ভাগে ভাগ করে এলিমেন্টকে মাঝখানে বসায়।',
        explanationEn: '`margin: 0 auto;` distributes remaining horizontal space evenly between the left and right edges.',
        options: [
          { textBn: 'margin: 0 auto;', textEn: 'margin: 0 auto;', isCorrect: true },
          { textBn: 'padding: 0 auto;', textEn: 'padding: 0 auto;', isCorrect: false },
          { textBn: 'text-align: middle;', textEn: 'text-align: middle;', isCorrect: false },
          { textBn: 'float: center;', textEn: 'float: center;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 23. CSS Position
  // ────────────────────────────────────────────────────────────
  {
    slug: 'position',
    groupKey: 'css-tutorial',
    sortOrder: 23,
    titleBn: 'CSS পজিশন (Position)',
    titleEn: 'CSS Position',
    contentBn: `**CSS \`position\` প্রোপার্টি** ঠিক করে একটি এলিমেন্ট সাধারণ ফ্লো মেনে বসবে নাকি প্রোডাক্ট কার্ডের কোণায় \`"NEW"\` ব্যাজের মতো ভেসে থাকবে বা স্ক্রল করলেও ওপরের হেডারে আটকে থাকবে। এর সাথেই \`top\`, \`right\`, \`bottom\`, \`left\` অফসেটগুলো কাজ করে।

## CSS Position-এর ৫টি ধরন

| ভ্যালু | কীভাবে কাজ করে |
| --- | --- |
| \`static\` | ডিফল্ট পজিশন; এখানে \`top\`, \`left\` কোনো কাজ করে না |
| \`relative\` | নিজের স্বাভাবিক জায়গা থেকেই সরে এবং ভেতরের \`absolute\` সন্তানের খুঁটি হিসেবে কাজ করে |
| \`absolute\` | সাধারণ ফ্লো থেকে বেরিয়ে নিকটতম positioned প্যারেন্টের সাপেক্ষে বসে |
| \`fixed\` | ব্রাউজারের পুরো পর্দার (Viewport) এক কোণায় আটকে থাকে, স্ক্রল করলেও নড়ে না |
| \`sticky\` | নির্দিষ্ট স্ক্রল দূরত্ব পর্যন্ত সাধারণ থাকে, তারপর হেডারের মতো ওপরে আটকে যায় |

## কার্ডে ব্যাজ বসানো ও Sticky হেডার

নিচের প্রিভিউতে দুটি বাস্তব ব্যবহার দেখো: কার্ডের ডান কোণায় ভাসমান \`NEW\` ব্যাজ (\`relative\` + \`absolute\`) এবং নিচে স্ক্রলযোগ্য বক্সে \`sticky\` টাইটেল বার!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card {
        position: relative;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 18px 16px;
        margin-bottom: 14px;
      }
      .badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #22c55e;
        color: #052e16;
        font-size: 11px;
        font-weight: bold;
        padding: 3px 8px;
        border-radius: 999px;
      }
      .scroll-box {
        height: 110px;
        overflow-y: auto;
        border: 1px solid #334155;
        border-radius: 8px;
        background: #111827;
      }
      .sticky-bar {
        position: sticky;
        top: 0;
        background: #065f46;
        padding: 8px 12px;
        font-weight: bold;
      }
      .scroll-box p { margin: 12px; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="card">
      <span class="badge">NEW</span>
      <strong>প্রো CSS কোর্স</strong>
      <p style="margin:6px 0 0;color:#94a3b8;">প্যারেন্ট .card-এ position: relative থাকায় ব্যাজ ঠিক কোণায় বসেছে।</p>
    </div>

    <div class="scroll-box">
      <div class="sticky-bar">স্ক্রল করে দেখো — আমি ওপরে আটকে থাকবো!</div>
      <p>লাইন ১: লেআউট ফ্লো পরীক্ষা।</p>
      <p>লাইন ২: পজিশন স্টিকি দারুণ কাজের।</p>
      <p>লাইন ৩: হেডার ওপরেই স্থির আছে।</p>
      <p>লাইন ৪: আরও নিচে স্ক্রল করে যাও।</p>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
সবচেয়ে সাধারণ ভুল: কার্ডের কোণায় ব্যাজ বসাতে গিয়ে চাইল্ডে \`position: absolute;\` দিলে, কিন্তু প্যারেন্ট কার্ডে **\`position: relative;\`** দিতে ভুলে গেলে! তখন ব্যাজ কার্ড ছেড়ে সোজা পুরো ব্রাউজার স্ক্রিনের কোণায় উড়ে চলে যাবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **CSS \`position\` property** decides whether an element sits calmly in document flow, floats as a \`"NEW"\` badge pinned to a product card corner, or locks itself to the top of the screen while scrolling. Once an element is positioned (anything except \`static\`), \`top\`, \`right\`, \`bottom\`, and \`left\` come alive.

## The 5 CSS \`position\` values

| Value | How it behaves |
| --- | --- |
| \`static\` | Default flow; \`top\`/\`left\` offsets are ignored |
| \`relative\` | Nudges from its normal spot and acts as an anchor for \`absolute\` children |
| \`absolute\` | Removed from flow; aligns inside its nearest positioned ancestor |
| \`fixed\` | Pinned to the browser viewport even as the user scrolls |
| \`sticky\` | Flows normally until reaching a \`top\`/\`left\` threshold, then sticks |

## Card badges and sticky headers in action

Try scrolling the dark box below and inspecting how the \`.badge\` stays locked inside \`.card\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card {
        position: relative;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 18px 16px;
        margin-bottom: 14px;
      }
      .badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #22c55e;
        color: #052e16;
        font-size: 11px;
        font-weight: bold;
        padding: 3px 8px;
        border-radius: 999px;
      }
      .scroll-box {
        height: 110px;
        overflow-y: auto;
        border: 1px solid #334155;
        border-radius: 8px;
        background: #111827;
      }
      .sticky-bar {
        position: sticky;
        top: 0;
        background: #065f46;
        padding: 8px 12px;
        font-weight: bold;
      }
      .scroll-box p { margin: 12px; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="card">
      <span class="badge">NEW</span>
      <strong>Pro CSS Guide</strong>
      <p style="margin:6px 0 0;color:#94a3b8;">Because .card has position: relative, .badge stays anchored here.</p>
    </div>

    <div class="scroll-box">
      <div class="sticky-bar">Scroll inside me — sticky header!</div>
      <p>Row 1: Watching sticky scroll behavior.</p>
      <p>Row 2: Notice how the header locks at top: 0.</p>
      <p>Row 3: Keep scrolling down.</p>
      <p>Row 4: Still pinned cleanly at the top.</p>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Forgetting **\`position: relative;\`** on the parent container is the classic \`absolute\` bug. Without a positioned parent, your \`top: 10px; right: 10px;\` badge ignores the card and jumps straight to the browser viewport corner.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি কার্ডের ভেতরে ব্যাজ (`position: absolute`) বসাতে চাইলে প্যারেন্ট কার্ডে সাধারণত কোন প্রোপার্টি দিতে হয়?',
        questionEn: 'Which position value do you normally put on a parent card so an `absolute` child badge aligns inside it?',
        explanationBn: 'প্যারেন্টে `position: relative;` দিলে সেটি নিজে নড়ে না, কিন্তু ভেতরের `absolute` এলিমেন্টের জন্য মাপকাঠি হিসেবে কাজ করে।',
        explanationEn: 'Setting `position: relative;` keeps the parent in normal flow while making it the coordinate anchor for `absolute` descendants.',
        options: [
          { textBn: 'position: relative;', textEn: 'position: relative;', isCorrect: true },
          { textBn: 'position: static;', textEn: 'position: static;', isCorrect: false },
          { textBn: 'position: sticky;', textEn: 'position: sticky;', isCorrect: false },
          { textBn: 'position: inline;', textEn: 'position: inline;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন পজিশন ভ্যালুতে `top`, `right`, `bottom`, `left` লিখলেও কোনো কাজ হয় না?',
        questionEn: 'Under which `position` value are `top`, `right`, `bottom`, and `left` offsets completely ignored?',
        explanationBn: '`position: static;` হচ্ছে ডিফল্ট স্বাভাবিক অবস্থান—এতে কোনো অফসেট প্রোপার্টি কার্যকর হয় না।',
        explanationEn: 'Elements with the default `position: static;` ignore directional offsets like `top` and `left`.',
        options: [
          { textBn: 'static', textEn: 'static', isCorrect: true },
          { textBn: 'relative', textEn: 'relative', isCorrect: false },
          { textBn: 'fixed', textEn: 'fixed', isCorrect: false },
          { textBn: 'absolute', textEn: 'absolute', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 24. CSS Z-index
  // ────────────────────────────────────────────────────────────
  {
    slug: 'z-index',
    groupKey: 'css-tutorial',
    sortOrder: 24,
    titleBn: 'CSS জেড-ইনডেক্স (Z-index)',
    titleEn: 'CSS Z-index',
    contentBn: `**CSS \`z-index\`** নির্ধারণ করে দুটি এলিমেন্ট একে অপরের ওপর চেপে বসলে **কোনটি সামনে থাকবে আর কোনটি পেছনে যাবে**। টেবিলে তাসের কার্ড পরপর সাজানোর মতো—যার \`z-index\` সংখ্যা বেশি, সে সবার ওপরে ভেসে উঠবে; আর \`-1\` দিলে টেক্সটের পেছনে চলে যাবে।

## স্তর সাজানোর সহজ নিয়ম

- **বড় সংখ্যা = সামনে:** \`z-index: 20;\` সবসময় \`z-index: 10;\`-এর ওপরে থাকবে।
- **সমান সংখ্যা বা না থাকলে:** HTML কোডে যে এলিমেন্ট পরে লেখা হয়েছে, সে ওপরে থাকে।
- **ঋণাত্মক মান (\`-1\`):** ব্যাকগ্রাউন্ড ডেকোরেশন বা ওয়াটারমার্ক পেছনে পাঠাতে কাজে আসে।

## ওভারল্যাপ করা কার্ড নিয়ে খেলে দেখো

নিচের সবুজ \`.card-top\` বক্সটির \`z-index: 20\` কমিয়ে \`5\` করে দেখো কী হয়:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stage {
        position: relative;
        height: 150px;
      }
      .box {
        position: absolute;
        width: 170px;
        height: 86px;
        padding: 12px;
        border-radius: 10px;
        font-weight: bold;
        border: 2px solid #0f172a;
      }
      .card-back {
        top: 10px;
        left: 10px;
        background: #334155;
        z-index: 10;
      }
      .card-top {
        top: 42px;
        left: 75px;
        background: #16a34a;
        z-index: 20;
      }
      .card-accent {
        top: 72px;
        left: 140px;
        background: #0284c7;
        z-index: 15;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="box card-back">স্তর ১ (z-index: 10)</div>
      <div class="box card-top">সবচেয়ে সামনে (z-index: 20)</div>
      <div class="box card-accent">মাঝখানে (z-index: 15)</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
সবচেয়ে বড় বিভ্রান্তি: \`z-index: 9999;\` দিলেও এলিমেন্ট সামনে আসছে না? পরীক্ষা করে দেখো সেই এলিমেন্টে \`position: static;\` রয়ে গেছে কি না! **\`z-index\` শুধু Positioned এলিমেন্ট (\`relative\`, \`absolute\`, \`fixed\`, \`sticky\`) বা Flex/Grid আইটেমের ওপরই কাজ করে।**
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`z-index\`** controls stacking depth along the Z-axis—deciding which overlapping element paints in front and which tucks behind. Think of layers on a desk: higher numbers sit closer to your eyes, and negative numbers like \`-1\` slide behind standard text.

## Stacking order basics

- **Higher number wins:** \`z-index: 20;\` renders in front of \`z-index: 10;\` inside the same stacking context.
- **Equal or unset values:** Later elements in the HTML source naturally paint on top of earlier ones.
- **Negative values (\`-1\`):** Great for pushing decorative shapes or watermarks behind foreground copy.

## Experiment with overlapping card layers

Try changing \`.card-top\` from \`z-index: 20;\` to \`z-index: 5;\` and hitting **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stage {
        position: relative;
        height: 150px;
      }
      .box {
        position: absolute;
        width: 170px;
        height: 86px;
        padding: 12px;
        border-radius: 10px;
        font-weight: bold;
        border: 2px solid #0f172a;
      }
      .card-back {
        top: 10px;
        left: 10px;
        background: #334155;
        z-index: 10;
      }
      .card-top {
        top: 42px;
        left: 75px;
        background: #16a34a;
        z-index: 20;
      }
      .card-accent {
        top: 72px;
        left: 140px;
        background: #0284c7;
        z-index: 15;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="box card-back">Layer 1 (z-index: 10)</div>
      <div class="box card-top">Frontmost (z-index: 20)</div>
      <div class="box card-accent">Middle (z-index: 15)</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Writing \`z-index: 9999;\` on a default \`position: static\` element does **nothing**. \`z-index\` only takes effect on positioned elements (\`relative\`, \`absolute\`, \`fixed\`, \`sticky\`) or direct Flex/Grid children.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন অবস্থায় `z-index: 999;` লেখার পরও এলিমেন্টটি অন্য বক্সের ওপরে উঠবে না?',
        questionEn: 'Why might `z-index: 999;` fail to lift a standard `<div>` in front of an overlapping neighbor?',
        explanationBn: 'বাই ডিফল্ট `position: static` থাকা এলিমেন্টে `z-index` কাজ করে না; অন্তত `position: relative;` বা অন্য পজিশন থাকতে হয় (অথবা Flex/Grid চাইল্ড হতে হয়)।',
        explanationEn: '`z-index` is ignored on normal `position: static` elements—it requires `relative`, `absolute`, `fixed`, `sticky`, or a flex/grid container.',
        options: [
          { textBn: 'যখন এলিমেন্টটি `position: static` থাকে', textEn: 'When the element still has `position: static`', isCorrect: true },
          { textBn: 'যখন সংখ্যা ৯৯-এর চেয়ে বড় হয়', textEn: 'Because values above 99 are clamped', isCorrect: false },
          { textBn: 'যখন বক্সে `background` রঙ থাকে', textEn: 'When the box uses a solid background color', isCorrect: false },
          { textBn: 'যখন বক্সের `border` দেওয়া থাকে', textEn: 'Because borders disable stacking', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ওভারল্যাপিং মডেলে তিনটি বক্সের `z-index` যথাক্রমে `10`, `50`, এবং `-1`। সবার পেছনে কোনটি থাকবে?',
        questionEn: 'Three overlapping positioned cards have `z-index` values `10`, `50`, and `-1`. Which card sits farthest in the back?',
        explanationBn: 'সংখ্যা যত ছোট হবে স্তর তত পেছনে যাবে—তাই `-1` থাকবে সবার নিচে।',
        explanationEn: 'Lower numbers stack further back, so `-1` renders behind both `10` and `50`.',
        options: [
          { textBn: '`z-index: -1` বক্সটি', textEn: 'The card with `z-index: -1`', isCorrect: true },
          { textBn: '`z-index: 10` বক্সটি', textEn: 'The card with `z-index: 10`', isCorrect: false },
          { textBn: '`z-index: 50` বক্সটি', textEn: 'The card with `z-index: 50`', isCorrect: false },
          { textBn: 'সবগুলো একই স্তরে থাকবে', textEn: 'They will render on the same layer', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 25. CSS Overflow
  // ────────────────────────────────────────────────────────────
  {
    slug: 'overflow',
    groupKey: 'css-tutorial',
    sortOrder: 25,
    titleBn: 'CSS ওভারফ্লো (Overflow)',
    titleEn: 'CSS Overflow',
    contentBn: `**CSS \`overflow\` প্রোপার্টি** নিয়ন্ত্রণ করে কোনো নির্ধারিত উচ্চতা-প্রস্থের বক্সের ভেতরে কনটেন্ট বেশি হয়ে গেলে কী ঘটবে—লেখা কি বাইরে উপচে পড়বে, কেটে যাবে, নাকি সুন্দর স্ক্রলবার দেখাবে। কোড ব্লক, চ্যাট বক্স এবং মোবাইল-ফ্রেন্ডলি টেবিলে এর ব্যবহার অপরিহার্য।

## \`overflow\`-এর ৪টি প্রধান ভ্যালু

| ভ্যালু | কী ঘটে | ব্যবহারিক পরামর্শ |
| --- | --- | --- |
| \`visible\` | (ডিফল্ট) বক্স ছাড়িয়ে বাইরে বেরিয়ে পড়ে | খুব কম ক্ষেত্রে দরকার হয় |
| \`hidden\` | অতিরিক্ত অংশ একদম কেটে লুকিয়ে ফেলে | গোল ছবি বা ক্লিপ-কার্ডে দারুণ |
| \`scroll\` | জায়গা লাগুক বা না লাগুক, সবসময় স্ক্রলবার দেখায় | স্থির জায়গা রাখতে চাইলে |
| \`auto\` | **সেরা:** শুধু কনটেন্ট বেশি হলেই স্ক্রলবার দেখায় | লম্বা লিস্ট, কোড ও রেসপনসিভ টেবিল |

একইভাবে শুধু আড়াআড়ি স্ক্রলের জন্য **\`overflow-x: auto;\`** এবং ওপর-নিচের জন্য **\`overflow-y: auto;\`** আলাদাভাবে ব্যবহার করা যায়।

## তুলনামূলক প্রিভিউ দেখো

নিচে একই লেখা \`hidden\` বনাম \`auto\` বক্সে কেমন দেখায় চালিয়ে দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid { display: flex; gap: 12px; flex-wrap: wrap; }
      .panel {
        width: 210px;
        height: 88px;
        padding: 10px;
        border-radius: 8px;
        background: #1e293b;
        border: 1px solid #334155;
        font-size: 13px;
        line-height: 1.45;
      }
      .clip { overflow: hidden; border-color: #f87171; }
      .smart { overflow: auto; border-color: #4ade80; }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="panel clip">
        <strong>overflow: hidden</strong> — এখানে বাড়তি লেখাগুলো বক্সের সীমানা পার হলেই চুপচাপ কেটে যাবে, ইউজার আর পড়তেই পারবে না।
      </div>
      <div class="panel smart">
        <strong>overflow: auto</strong> — লেখা বক্সের চেয়ে বড় হলেই সাথে সাথে স্ক্রলবার চলে আসবে, সব তথ্য সহজেই পড়া যাবে!
      </div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
টেক্সট বা বাটন কার্ডে হুট করে \`overflow: hidden;\` দিলে ছোট স্ক্রিনে লেখা কেটে গিয়ে ইউজার জরুরি বাটনই দেখতে পাবে না! কনটেন্ট পড়ার জায়গায় সবসময় **\`overflow: auto;\`** অথবা \`overflow-x: auto;\` ব্যবহার করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **CSS \`overflow\` property** decides what happens when content outgrows a fixed-size box—whether it spills outside the border, gets sliced off cleanly, or adds a scrollbar. It is indispensable for chat windows, scrollable code snippets, and mobile-safe data tables.

## The 4 core \`overflow\` values

| Value | Behavior | When to reach for it |
| --- | --- | --- |
| \`visible\` | Default; content spills past the box border | Rare, intentional overlap effects |
| \`hidden\` | Clips everything outside the padding box | Cropping rounded avatars or hero banners |
| \`scroll\` | Always renders scrollbar tracks even if unnecessary | Fixed-chrome panels |
| \`auto\` | **Smart default:** adds scrollbars only when content overflows | Long lists, logs, \`overflow-x: auto\` tables |

You can also target axes independently with **\`overflow-x\`** (horizontal) and **\`overflow-y\`** (vertical).

## Compare \`hidden\` vs \`auto\` side by side

Run the preview and scroll inside the right green panel to see why \`auto\` protects readability:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid { display: flex; gap: 12px; flex-wrap: wrap; }
      .panel {
        width: 210px;
        height: 88px;
        padding: 10px;
        border-radius: 8px;
        background: #1e293b;
        border: 1px solid #334155;
        font-size: 13px;
        line-height: 1.45;
      }
      .clip { overflow: hidden; border-color: #f87171; }
      .smart { overflow: auto; border-color: #4ade80; }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="panel clip">
        <strong>overflow: hidden</strong> — Any extra lines below this box boundary get sliced off silently, hiding text from your user.
      </div>
      <div class="panel smart">
        <strong>overflow: auto</strong> — Scrollbars appear automatically only when content exceeds the height, keeping every word reachable.
      </div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Never slap \`overflow: hidden;\` onto text cards or modal bodies just to tidy up spacing—on smaller screens or enlarged fonts, critical paragraphs and submit buttons can get clipped invisibly. Prefer **\`overflow: auto;\`** whenever content might grow.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বক্সের লেখা বাড়তি হলে কেবল তখনই স্ক্রলবার দেখাবে—নচেৎ পরিষ্কার দেখাবে। কোন ভ্যালু ব্যবহার করবে?',
        questionEn: 'Which `overflow` value displays a scrollbar ONLY when content actually exceeds the box dimensions?',
        explanationBn: '`overflow: auto;` প্রয়োজন ছাড়া স্ক্রলবার দেখায় না, শুধু কনটেন্ট উপচে পড়লেই স্ক্রলবার যোগ করে।',
        explanationEn: '`overflow: auto;` keeps the box clean when text fits and adds scrollbars only when overflow occurs.',
        options: [
          { textBn: 'overflow: auto;', textEn: 'overflow: auto;', isCorrect: true },
          { textBn: 'overflow: visible;', textEn: 'overflow: visible;', isCorrect: false },
          { textBn: 'overflow: hidden;', textEn: 'overflow: hidden;', isCorrect: false },
          { textBn: 'overflow: scroll;', textEn: 'overflow: scroll;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মোবাইলে চওড়া টেবিল শুধু ডানে-বামে স্ক্রলযোগ্য করতে কোন প্রোপার্টিটি সবচেয়ে কার্যকর?',
        questionEn: 'Which property wraps a wide data table so mobile users can scroll left and right without breaking the page?',
        explanationBn: 'র‍্যাপার ডিভ-এ `overflow-x: auto;` দিলে শুধু অনুভূমিক (ডান-বাম) স্ক্রলবার প্রয়োজনমতো চালু হয়।',
        explanationEn: '`overflow-x: auto;` enables horizontal scrolling on the wrapper while keeping the outer viewport intact.',
        options: [
          { textBn: 'overflow-x: auto;', textEn: 'overflow-x: auto;', isCorrect: true },
          { textBn: 'overflow-y: hidden;', textEn: 'overflow-y: hidden;', isCorrect: false },
          { textBn: 'display: none;', textEn: 'display: none;', isCorrect: false },
          { textBn: 'visibility: hidden;', textEn: 'visibility: hidden;', isCorrect: false },
        ],
      },
    ],
  },
]
