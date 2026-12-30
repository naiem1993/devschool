import type { CssChapterDef } from './types'

/**
 * CSS Batch 6 (Lessons 26–30):
 *   26. float          — CSS Float & Clear       (css-tutorial)
 *   27. inline-block   — CSS Inline-block        (css-tutorial)
 *   28. align          — CSS Align               (css-advanced)
 *   29. combinators    — CSS Combinators         (css-advanced)
 *   30. pseudo-classes — CSS Pseudo-classes      (css-advanced)
 *
 * Voice, SEO, & formatting contract: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_06: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 26. CSS Float & Clear
  // ────────────────────────────────────────────────────────────
  {
    slug: 'float',
    groupKey: 'css-tutorial',
    sortOrder: 26,
    titleBn: 'CSS ফ্লোট ও ক্লিয়ার (Float & Clear)',
    titleEn: 'CSS Float & Clear',
    contentBn: `**CSS \`float\` ও \`clear\`** প্রোপার্টি ব্যবহার করে একটি ছবি বা বক্সকে কন্টেইনারের বাম বা ডান পাশে ভাসিয়ে দেওয়া যায়, যেন চারপাশের লেখা পত্রিকার কলামের মতো ঘিরে বসতে পারে। আজকের দিনে বড় পেজ লেআউটের জন্য Flexbox ও Grid সেরা হলেও, লেখার ভেতর ছবি ভাসানো বা পুরনো কোড রক্ষণাবেক্ষণে \`float\` ও \`clear\` জানা জরুরি।

## \`float\` ও \`clear\`-এর প্রধান ভ্যালুসমূহ

| প্রোপার্টি ও ভ্যালু | কী কাজ করে | কখন দরকার |
| --- | --- | --- |
| \`float: left;\` | এলিমেন্ট বামে ভাসে, লেখা ডানে ঘিরে বসে | আর্টিকেলের ভেতর প্রোফাইল/ফিচার ছবি |
| \`float: right;\` | এলিমেন্ট ডানে ভাসে, লেখা বামে বসে | সাইড-নোট বা উদ্ধৃতি কার্ড |
| \`clear: both;\` | বাম-ডান কোনো ফ্লোটিং বক্সের পাশে না বসে নিচে নামে | ফুটার বা পরের সেকশন আলাদা রাখতে |
| \`display: flow-root;\` | প্যারেন্টের ভেতরের ফ্লোটিং চাইল্ডকে নিরাপদে ধরে রাখে | আধুনিক Clearfix সমাধান |

## ছবির চারপাশে লেখা ঘোরানো ও Clearfix পরীক্ষা

নিচের প্রিভিউতে দেখো কীভাবে \`.thumb\` বাম দিকে ভাসছে আর \`display: flow-root;\` প্যারেন্ট কার্ডের উচ্চতা ভেঙে যাওয়া আটকাচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .article-box {
        display: flow-root; /* ফ্লোটিং সন্তানের কারণে উচ্চতা 0 হওয়া আটকায় */
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 14px;
        margin-bottom: 12px;
      }
      .thumb {
        float: left;
        width: 84px;
        height: 84px;
        margin: 0 14px 6px 0;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .below-note {
        clear: both;
        background: #065f46;
        padding: 10px;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="article-box">
      <div class="thumb">ছবি</div>
      <p style="margin:0;line-height:1.55;color:#cbd5e1;">
        পত্রিকার মতো লেখার বাম পাশে ছবি বসিয়ে বাকি জায়গায় প্যারাগ্রাফ চালিয়ে যেতে float: left দারুণ কাজ করে। প্যারেন্টে display: flow-root থাকায় পুরো কার্ডটির বর্ডারও ঠিকমতো ছবিকে ঘিরে রেখেছে।
      </p>
    </div>
    <div class="below-note">clear: both থাকায় আমি কখনোই পাশের ফ্লোটিং ছবির গায়ে চড়ে বসবো না।</div>
  </body>
</html>
\`\`\`

[[warn]]
প্যারেন্টের ভেতরের সব চাইল্ডকে \`float\` করে দিলে প্যারেন্ট বক্সটির উচ্চতা হঠাৎ শূন্য (\`0px\`) হয়ে যায়—ফলে বর্ডার বা ব্যাকগ্রাউন্ড গায়েব দেখায়! প্যারেন্টে এক লাইনে **\`display: flow-root;\`** যোগ করলেই কোনো বাড়তি \`<div>\` ছাড়া সমস্যার সমাধান হয়।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **CSS \`float\` and \`clear\` properties** push an image or callout box to the left or right edge so surrounding paragraphs wrap naturally around it like a magazine column. Even though Flexbox and Grid now handle page-level columns, \`float\` remains the cleanest tool for editorial text wrapping—and knowing \`clear\` prevents broken legacy layouts.

## Key \`float\` and \`clear\` values

| Declaration | Effect | Best fit |
| --- | --- | --- |
| \`float: left;\` | Pins box left; text flows along its right | Article thumbnails and drop-caps |
| \`float: right;\` | Pins box right; text flows along its left | Pull-quotes and side callouts |
| \`clear: both;\` | Forces element below all left and right floats | Footers and full-width dividers |
| \`display: flow-root;\` | Wraps floated children inside parent height cleanly | Modern one-line clearfix |

## Text wrapping and float clearing in action

Run the example below to see \`.thumb\` float left inside a safe \`display: flow-root;\` card, followed by a \`clear: both;\` banner:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .article-box {
        display: flow-root; /* Prevents parent height from collapsing */
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 14px;
        margin-bottom: 12px;
      }
      .thumb {
        float: left;
        width: 84px;
        height: 84px;
        margin: 0 14px 6px 0;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .below-note {
        clear: both;
        background: #065f46;
        padding: 10px;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="article-box">
      <div class="thumb">IMG</div>
      <p style="margin:0;line-height:1.55;color:#cbd5e1;">
        Editorial text wraps smoothly alongside a floated thumbnail without needing complex grid tracks. Thanks to display: flow-root on the card, the border stretches all the way below the image.
      </p>
    </div>
    <div class="below-note">clear: both guarantees this bar always starts cleanly underneath floated elements.</div>
  </body>
</html>
\`\`\`

[[warn]]
When every child inside a container is floated, the parent collapses to **\`0px\` tall** so its background and border disappear above the content! Add **\`display: flow-root;\`** to the parent container as a clean, modern clearfix.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'প্যারেন্টের ভেতরের চাইল্ড এলিমেন্ট `float` করার কারণে প্যারেন্টের উচ্চতা `0px` হয়ে গেলে আধুনিক কোন ১-লাইনের প্রোপার্টি সমাধান দেয়?',
        questionEn: 'Which single modern CSS declaration on a parent stops its height from collapsing when children are floated?',
        explanationBn: 'প্যারেন্টে `display: flow-root;` দিলে সেটি ভেতরের সব ফ্লোটিং চাইল্ডকে ধারণ করে সঠিক উচ্চতা ধরে রাখে।',
        explanationEn: '`display: flow-root;` creates a new block formatting context so the parent expands cleanly around floated children.',
        options: [
          { textBn: 'display: flow-root;', textEn: 'display: flow-root;', isCorrect: true },
          { textBn: 'float: center;', textEn: 'float: center;', isCorrect: false },
          { textBn: 'clear: none;', textEn: 'clear: none;', isCorrect: false },
          { textBn: 'position: static;', textEn: 'position: static;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'উপরে থাকা কোনো বাম বা ডান দিকের `float` করা এলিমেন্টের পাশে না বসে ঠিক নিচ থেকে শুরু করতে নিচের বক্সে কী লিখবে?',
        questionEn: 'Which declaration forces a footer below any preceding left or right floated elements?',
        explanationBn: '`clear: both;` দিলে এলিমেন্টটি বাম বা ডান কোনো ফ্লোটিং বক্সের পাশে না বসে তাদের নিচ থেকে নতুন লাইন শুরু করে।',
        explanationEn: '`clear: both;` prevents the element from sitting beside left or right floats, pushing it underneath.',
        options: [
          { textBn: 'clear: both;', textEn: 'clear: both;', isCorrect: true },
          { textBn: 'float: bottom;', textEn: 'float: bottom;', isCorrect: false },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'overflow: visible;', textEn: 'overflow: visible;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 27. CSS Inline-block
  // ────────────────────────────────────────────────────────────
  {
    slug: 'inline-block',
    groupKey: 'css-tutorial',
    sortOrder: 27,
    titleBn: 'CSS ইনলাইন-ব্লক (Inline-block)',
    titleEn: 'CSS Inline-block',
    contentBn: `**CSS \`display: inline-block\`** ব্যবহার করে এলিমেন্টগুলোকে \`float\` বা \`clear\`-এর ঝামেলা ছাড়াই পাশাপাশি সাজানো যায়, আবার প্রতিটির জন্য আলাদা \`width\`, \`height\`, \`padding\` ও \`margin\`-ও দেওয়া যায়। হরাইজন্টাল ন্যাভবার, ট্যাগ পিল এবং পাশাপাশি বসা ফিচার কার্ড তৈরিতে এটি সবচেয়ে সহজ পদ্ধতিগুলোর একটি।

## \`inline\`, \`inline-block\` ও \`block\`-এর তুলনা

| বৈশিষ্ট্য | \`inline\` | \`inline-block\` | \`block\` |
| --- | --- | --- | --- |
| নতুন লাইন নেয়? | না | না | হ্যাঁ |
| \`width\` ও \`height\` কাজ করে? | না | **হ্যাঁ** | হ্যাঁ |
| ওপর-নিচ \`margin\` ও \`padding\` | ঠিকমতো ধরে না | **পূর্ণ কাজ করে** | পূর্ণ কাজ করে |

## \`inline-block\` দিয়ে সমান হাইটের মিনি কার্ড

একই লাইনে থাকা দুইটি কার্ডে লেখার পরিমাণ কম-বেশি হলে সাধারণত নিচের লাইন বরাবর এঁকেবেঁকে যায়—তাই **\`vertical-align: top;\`** দিলে সবগুলো কার্ড ওপরের প্রান্ত বরাবর নিখুঁত সোজা থাকে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .mini-card {
        display: inline-block;
        vertical-align: top;
        width: 145px;
        padding: 12px;
        margin: 0 8px 8px 0;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        box-sizing: border-box;
      }
      .mini-card h4 { margin: 0 0 6px; color: #4ade80; }
      .mini-card p { margin: 0; font-size: 13px; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="mini-card">
      <h4>দ্রুত গতির</h4>
      <p>কোনো float বা clear দরকার নেই।</p>
    </div>
    <div class="mini-card">
      <h4>নমনীয়</h4>
      <p>প্রস্থ, উচ্চতা এবং চারপাশের প্যাডিং পুরোপুরি নিয়ন্ত্রণে থাকে।</p>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
দুটি \`inline-block\` কার্ডে লেখার দৈর্ঘ্য আলাদা হলে ওপর-নিচে উঁচু-নিচু দেখাতে পারে। সবসময় **\`vertical-align: top;\`** যোগ করে দিলে সব কার্ড এক সরলরেখায় ওপরের দিকে সমান হয়ে বসবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`display: inline-block\`** lets elements flow side-by-side on the same line without needing \`float\` or \`clear\`, while still obeying full \`width\`, \`height\`, \`padding\`, and top/bottom \`margin\`. It is a clean, reliable choice for horizontal nav links, badge rows, and side-by-side summary cards.

## How \`inline-block\` compares with \`inline\` and \`block\`

| Behavior | \`inline\` | \`inline-block\` | \`block\` |
| --- | --- | --- | --- |
| Forces a line break? | No | No | Yes |
| Respects \`width\` & \`height\`? | No | **Yes** | Yes |
| Full vertical \`margin\`/\`padding\`? | Partial | **Yes** | Yes |

## Top-aligned side-by-side cards

When adjacent \`inline-block\` boxes hold different amounts of text, adding **\`vertical-align: top;\`** locks their top edges cleanly in line:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .mini-card {
        display: inline-block;
        vertical-align: top;
        width: 145px;
        padding: 12px;
        margin: 0 8px 8px 0;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        box-sizing: border-box;
      }
      .mini-card h4 { margin: 0 0 6px; color: #4ade80; }
      .mini-card p { margin: 0; font-size: 13px; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div class="mini-card">
      <h4>Fast</h4>
      <p>Sits side-by-side without float or clearfix hacks.</p>
    </div>
    <div class="mini-card">
      <h4>Predictable</h4>
      <p>Honors width, height, padding, and vertical margins smoothly.</p>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Pair \`display: inline-block;\` with **\`vertical-align: top;\`** on multi-line cards—otherwise browsers default to baseline alignment, making shorter cards drop unevenly below taller neighbors.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পাশাপাশি থাকা দুটি `inline-block` কার্ডে কম-বেশি লেখা থাকলে উভয় কার্ডকে ওপরের দাগ বরাবর সমান রাখতে কী যোগ করবে?',
        questionEn: 'Which property keeps the top edges of uneven-height `inline-block` cards aligned in a neat row?',
        explanationBn: 'বাই ডিফল্ট `inline-block` বেসলাইন ধরে বসে; `vertical-align: top;` দিলে সবগুলো ওপরের প্রান্ত বরাবর সমান হয়।',
        explanationEn: '`vertical-align: top;` overrides default baseline alignment so every card aligns along its top border.',
        options: [
          { textBn: 'vertical-align: top;', textEn: 'vertical-align: top;', isCorrect: true },
          { textBn: 'clear: both;', textEn: 'clear: both;', isCorrect: false },
          { textBn: 'margin-top: auto;', textEn: 'margin-top: auto;', isCorrect: false },
          { textBn: 'text-align: justify;', textEn: 'text-align: justify;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`float: left;` এর বদলে `display: inline-block;` ব্যবহারের একটি বড় সুবিধা কী?',
        questionEn: 'What is one major advantage of `display: inline-block;` over `float: left;` for horizontal link items?',
        explanationBn: '`inline-block` ব্যবহার করলে প্যারেন্ট কন্টেইনারের উচ্চতা শূন্য হয়ে যায় না এবং পরের এলিমেন্টে `clear: both` দিতে হয় না।',
        explanationEn: '`inline-block` stays inside normal document flow, so parents keep their height without needing clearfix or `clear: both`.',
        options: [
          { textBn: 'প্যারেন্ট কন্টেইনার ভেঙে যায় না এবং `clear` লাগে না', textEn: 'Parents keep normal height with no `clear` hacks required', isCorrect: true },
          { textBn: 'এটি প্রতি আইটেমে অটোমেটিক ১০px গ্যাপ বাদ দেয়', textEn: 'It automatically removes all outer spacing', isCorrect: false },
          { textBn: 'এতে এলিমেন্ট সর্বদা পুরো স্ক্রিন দখল করে', textEn: 'It forces every item to 100% width', isCorrect: false },
          { textBn: 'এতে `padding` লেখা নিষিদ্ধ হয়', textEn: 'It disables padding rules', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 28. CSS Align
  // ────────────────────────────────────────────────────────────
  {
    slug: 'align',
    groupKey: 'css-advanced',
    sortOrder: 28,
    titleBn: 'CSS অ্যালাইনমেন্ট (Align)',
    titleEn: 'CSS Align',
    contentBn: `**CSS দিয়ে এলিমেন্ট Center Align করা** ওয়েব ডিজাইনের সবচেয়ে বেশি খোঁজা বিষয়গুলোর একটি—তবে লেখা, ছবি, নির্দিষ্ট প্রস্থের কার্ড বা পুরো বক্স মাঝখানে আনার নিয়ম কিন্তু আলাদা। সঠিক জায়গায় সঠিক পদ্ধতি জানলে \`center\` করতে গিয়ে আর আন্দাজে কোড লিখতে হবে না।

## কোনটি কীভাবে Center করবে?

| কী মাঝখানে আনবে | সবচেয়ে সহজ CSS নিয়ম | জরুরি শর্ত |
| --- | --- | --- |
| **টেক্সট বা Inline লিংক** | \`text-align: center;\` | প্যারেন্ট ব্লকে লিখতে হয় |
| **ব্লক কার্ড বা কন্টেইনার** | \`margin: 0 auto;\` | নির্দিষ্ট \`width\` বা \`max-width\` থাকতে হবে |
| **ওপর-নিচ ও ডান-বাম দুই দিকেই** | \`display: flex; justify-content: center; align-items: center;\` | প্যারেন্টে নির্দিষ্ট \`height\` থাকতে হবে |

## হরাইজন্টাল ও ভার্টিক্যাল সেন্টার লাইভ প্রিভিউ

নিচের প্রথম কার্ডটি \`margin: 0 auto;\` দিয়ে আনুভূমিকভাবে মাঝখানে বসেছে, আর দ্বিতীয় বক্সটি Flexbox দিয়ে দুই দিক থেকেই ঠিক মাঝখানে এসেছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .centered-card {
        max-width: 280px;
        margin: 0 auto 14px;
        padding: 12px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        border-radius: 10px;
        text-align: center;
      }
      .perfect-center {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 110px;
        background: #065f46;
        border-radius: 10px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="centered-card">আমি <code>margin: 0 auto;</code> দিয়ে মাঝখানে আছি!</div>
    <div class="perfect-center">আমি ওপর-নিচ ও ডান-বাম দুই দিকেই একদম সেন্টারে!</div>
  </body>
</html>
\`\`\`

[[warn]]
\`margin: 0 auto;\` দিলে কি \`<div>\` মাঝখানে আসছে না? দেখো বক্সটিতে \`width\` বা \`max-width\` দেওয়া আছে কি না—কারণ ডিফল্ট \`<div>\` একাই ১০০% জায়গা জুড়ে থাকে, তাই \`auto\` মার্জিনের কোনো ফাঁকা জায়গাই থাকে না! আর \`<img>\`-কে এভাবে সেন্টার করতে চাইলে আগে **\`display: block;\`** দিতে হবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Center aligning elements in CSS** depends entirely on what you are centering: inline text, a fixed-width card, or a modal centered both horizontally and vertically. Choosing the right rule up front saves hours of guessing why a \`<div>\` refuses to budge.

## Quick CSS centering cheat-sheet

| Target | Cleanest CSS rule | Must-have condition |
| --- | --- | --- |
| **Text & inline buttons** | \`text-align: center;\` | Applied on the wrapping block parent |
| **Block container or card** | \`margin: 0 auto;\` | Needs a \`width\` or \`max-width\` under \`100%\` |
| **Dead-center (X and Y axes)** | \`display: flex; justify-content: center; align-items: center;\` | Applied on a container with height |

## Horizontal vs dead-center alignment live

See \`margin: 0 auto;\` and two-axis Flexbox centering side by side below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .centered-card {
        max-width: 280px;
        margin: 0 auto 14px;
        padding: 12px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        border-radius: 10px;
        text-align: center;
      }
      .perfect-center {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 110px;
        background: #065f46;
        border-radius: 10px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="centered-card">Centered horizontally via <code>margin: 0 auto;</code></div>
    <div class="perfect-center">Centered horizontally AND vertically!</div>
  </body>
</html>
\`\`\`

[[warn]]
If \`margin: 0 auto;\` does nothing on a \`<div>\`, verify it actually has a \`width\` or \`max-width\` smaller than its parent (a \`100%\` wide box has zero leftover space to center). For an \`<img>\`, add **\`display: block;\`** first so \`auto\` margins take effect.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি বক্সের ভেতরের লেখাটিকে ওপর-নিচ ও ডান-বাম—দুই দিকেই ঠিক মাঝখানে বসাতে আধুনিক সেরা কম্বিনেশন কোনটি?',
        questionEn: 'Which modern CSS combination centers a child element both horizontally and vertically inside a fixed-height container?',
        explanationBn: 'প্যারেন্টে `display: flex; justify-content: center; align-items: center;` লিখলে দুই অক্ষেই চাইল্ড একদম মাঝখানে বসে।',
        explanationEn: 'Setting `display: flex;` with `justify-content: center;` and `align-items: center;` centers content cleanly on both axes.',
        options: [
          { textBn: 'display: flex; justify-content: center; align-items: center;', textEn: 'display: flex; justify-content: center; align-items: center;', isCorrect: true },
          { textBn: 'text-align: center; margin: auto;', textEn: 'text-align: center; margin: auto;', isCorrect: false },
          { textBn: 'float: center; clear: both;', textEn: 'float: center; clear: both;', isCorrect: false },
          { textBn: 'display: inline; vertical-align: top;', textEn: 'display: inline; vertical-align: top;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `<img>` ট্যাগে `margin: 0 auto;` কাজ করানোর জন্য আগে কোন ডিসপ্লে প্রোপার্টি দেওয়া দরকার?',
        questionEn: 'Before `margin: 0 auto;` can horizontally center an `<img>`, what `display` property should the image have?',
        explanationBn: 'ছবি বাই ডিফল্ট `inline` ধাঁচের, তাই আনুভূমিক অটো-মার্জিন কাজ করতে হলে `display: block;` দিতে হয়।',
        explanationEn: 'Images behave like inline elements by default, so adding `display: block;` allows `margin: 0 auto;` to center them.',
        options: [
          { textBn: 'display: block;', textEn: 'display: block;', isCorrect: true },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'display: none;', textEn: 'display: none;', isCorrect: false },
          { textBn: 'position: static;', textEn: 'position: static;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 29. CSS Combinators
  // ────────────────────────────────────────────────────────────
  {
    slug: 'combinators',
    groupKey: 'css-advanced',
    sortOrder: 29,
    titleBn: 'CSS কম্বিনেটর (Combinators)',
    titleEn: 'CSS Combinators',
    contentBn: `**CSS কম্বিনেটর (Combinators)** হলো এমন বিশেষ চিহ্ন যা HTML ট্যাগগুলোর ভেতরের **সম্পর্ক** (বাবা-সন্তান, ভাইবোন বা পরপর আসা এলিমেন্ট) বুঝিয়ে নির্দিষ্ট এলিমেন্ট বেছে নেয়। এর ফলে প্রতিটা প্যারাগ্রাফে অযথা আলাদা \`class="..."\` না লিখেও একদম নিখুঁত স্টাইল দেওয়া যায়!

## CSS-এর ৪টি প্রধান কম্বিনেটর

| চিহ্ন ও উদাহরণ | নাম | কাকে সিলেক্ট করে |
| --- | --- | --- |
| \`div p\` *(স্পেস)* | Descendant | \`div\`-এর ভেতরে যত গভীরেই থাকুক, সব \`p\` |
| \`div > p\` | Child | শুধুমাত্র \`div\`-এর **সরাসরি** সন্তান \`p\` |
| \`h2 + p\` | Adjacent Sibling | \`h2\`-এর **ঠিক পরের** প্রথম ভাইবোন \`p\` |
| \`h2 ~ p\` | General Sibling | একই প্যারেন্টের ভেতর \`h2\`-এর পর আসা **সব** \`p\` |

## \`>\` (Direct Child) ও \`+\` (Next Sibling) পরীক্ষা করো

নিচের কোডে দেখো \`.card > p\` কীভাবে কেবল কার্ডের সরাসরি প্যারাগ্রাফকে সবুজ রেখেছে, অথচ \`.inner-box\`-এর ভেতরের প্যারাগ্রাফে হাত দেয়নি:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 14px; }
      .card > p {
        color: #4ade80;
        font-weight: bold;
      }
      .inner-box {
        background: #0f172a;
        padding: 10px;
        border-radius: 6px;
        margin: 8px 0;
      }
      h3 + p {
        border-left: 3px solid #38bdf8;
        padding-left: 10px;
        color: #cbd5e1;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <p>আমি .card-এর সরাসরি সন্তান (> দিয়ে সিলেক্টেড)।</p>
      <div class="inner-box">
        <p>আমি নাতি (.inner-box-এর ভেতরে), তাই সবুজ হইনি।</p>
      </div>
      <h3>অধ্যায় শিরোনাম</h3>
      <p>h3 + p হওয়ায় শুধু শিরোনামের ঠিক পরের লাইনটাই বর্ডার পেয়েছে!</p>
      <p>আমি পরের প্যারাগ্রাফ, তাই বর্ডার পাইনি।</p>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
\`.sidebar div ul li a span\`-এর মতো ৫–৬ ধাপ লম্বা Descendant সিলেক্টর লেখা থেকে বিরত থাকো—ভবিষ্যতে HTML কাঠামো সামান্য বদলালেই CSS ভেঙে যাবে। তার বদলে সরাসরি ক্লাস বা সংক্ষিপ্ত \`.card > p\` ব্যবহার করো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Combinators** explain the relationship between two selectors—targeting direct children, deeply nested descendants, or immediate siblings without polluting your HTML with endless extra class names. Understanding all four combinators keeps stylesheets tight and surgical.

## The 4 CSS combinators at a glance

| Pattern | Name | What it matches |
| --- | --- | --- |
| \`div p\` *(space)* | Descendant | Any \`p\` anywhere inside \`div\`, regardless of depth |
| \`div > p\` | Direct Child | Only \`p\` elements whose immediate parent is \`div\` |
| \`h2 + p\` | Adjacent Sibling | The single \`p\` sitting **immediately** after \`h2\` |
| \`h2 ~ p\` | General Sibling | Every \`p\` sharing the same parent **after** \`h2\` |

## Test \`>\` (direct child) and \`+\` (next sibling) live

Notice how \`.card > p\` turns only the direct paragraph green while ignoring the nested \`.inner-box p\`, and \`h3 + p\` accents only the lead line right below \`h3\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 14px; }
      .card > p {
        color: #4ade80;
        font-weight: bold;
      }
      .inner-box {
        background: #0f172a;
        padding: 10px;
        border-radius: 6px;
        margin: 8px 0;
      }
      h3 + p {
        border-left: 3px solid #38bdf8;
        padding-left: 10px;
        color: #cbd5e1;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <p>Direct child of .card (matched by .card &gt; p).</p>
      <div class="inner-box">
        <p>Nested grandchild inside .inner-box (untouched by &gt;).</p>
      </div>
      <h3>Section Title</h3>
      <p>Matched by h3 + p because I immediately follow h3.</p>
      <p>Second paragraph after h3—no blue border here.</p>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Avoid fragile selector chains like \`.main nav ul li a span\`. Keep selectors shallow with targeted classes or a single \`.menu > li\` direct-child rule so HTML refactors never shatter your styling.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.menu > li` কম্বিনেটরটি কোন `<li>` এলিমেন্টগুলোকে স্টাইল করবে?',
        questionEn: 'Which `<li>` elements does `.menu > li` select?',
        explanationBn: '`>` হলো Direct Child কম্বিনেটর—এটি কেবল `.menu`-এর সরাসরি নিচের ধাপের `<li>` সিলেক্ট করে, ভেতরের সাব-মেনুর `<li>` নয়।',
        explanationEn: '`>` matches direct children only, leaving any nested sub-menu `<li>` elements untouched.',
        options: [
          { textBn: 'শুধুমাত্র `.menu`-এর সরাসরি সন্তান `<li>` গুলো', textEn: 'Only `<li>` elements whose immediate parent is `.menu`', isCorrect: true },
          { textBn: 'ভেতরের সাব-মেনুসহ পৃথিবীর সব `<li>`', textEn: 'Every nested `<li>` at any depth inside `.menu`', isCorrect: false },
          { textBn: '`.menu`-এর বাইরে থাকা পরের ভাইবোন `<li>`', textEn: 'Sibling `<li>` items sitting outside `.menu`', isCorrect: false },
          { textBn: 'কেবল প্রথম `<li>` এলিমেন্টটি', textEn: 'Only the very first `<li>` item', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন কম্বিনেটর `<h2>`-এর ঠিক পরের প্রথম `<p>` ট্যাগটিকে আলাদাভাবে সিলেক্ট করে?',
        questionEn: 'Which selector targets ONLY the first `<p>` immediately following an `<h2>`?',
        explanationBn: '`+` (Adjacent Sibling) চিহ্নটি ঠিক পরের প্রথম সম-স্তরের ভাইবোন এলিমেন্টকে সিলেক্ট করে।',
        explanationEn: 'The adjacent sibling combinator (`+`) matches an element placed right after the first selector with the same parent.',
        options: [
          { textBn: 'h2 + p', textEn: 'h2 + p', isCorrect: true },
          { textBn: 'h2 ~ p', textEn: 'h2 ~ p', isCorrect: false },
          { textBn: 'h2 > p', textEn: 'h2 > p', isCorrect: false },
          { textBn: 'h2 p', textEn: 'h2 p', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 30. CSS Pseudo-classes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'pseudo-classes',
    groupKey: 'css-advanced',
    sortOrder: 30,
    titleBn: 'CSS সিউডো-ক্লাস (Pseudo-classes)',
    titleEn: 'CSS Pseudo-classes',
    contentBn: `**CSS সিউডো-ক্লাস (Pseudo-classes)** সিলেক্টরের সাথে সিঙ্গেল কোলন (\`:\`) দিয়ে লেখা হয় এবং এলিমেন্টের **বিশেষ অবস্থা**—যেমন মাউস ওপরে আনা (\`:hover\`), ইনপুটে ক্লিক করা (\`:focus\`) বা তালিকার জোড় সারি (\`:nth-child(even)\`)—ধরে স্টাইল বদলে দেয় কোনো JavaScript ছাড়াই!

## সবচেয়ে বেশি ব্যবহৃত সিউডো-ক্লাস

| সিউডো-ক্লাস | কখন সক্রিয় হয় | জনপ্রিয় ব্যবহার |
| --- | --- | --- |
| \`:hover\` | মাউস পয়েন্টার এলিমেন্টের ওপর এলে | বাটন, কার্ড ও লিংকে রঙ পরিবর্তন |
| \`:focus\` / \`:focus-visible\` | কীবোর্ড Tab বা ক্লিকে ফোকাস পেলে | ফর্ম ইনপুটে গ্লো ও অ্যাক্সেসিবিলিটি রিং |
| \`:first-child\` / \`:last-child\` | প্যারেন্টের প্রথম বা শেষ সন্তান হলে | প্রথম আইটেম হাইলাইট বা শেষ বর্ডার বাদ |
| \`:nth-child(even)\` | জোড় ক্রমিকের সন্তান (২, ৪, ৬...) | টেবিল ও লিস্টে জেব্রা স্ট্রাইপ |
| \`:not(.disabled)\` | নির্দিষ্ট ক্লাস বাদে বাকি সবগুলো | ডিজেবল ছাড়া অন্য বাটন স্টাইল করা |

## ইন্টারেক্টিভ হোভার, ফোকাস ও \`:nth-child\`

নিচের ইনপুট বক্সে ক্লিক করো, বাটনে হোভার করো এবং লিস্টের ধাপগুলো লক্ষ্য করো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .search-box {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        border-radius: 8px;
        border: 2px solid #334155;
        background: #1e293b;
        color: #f8fafc;
        outline: none;
        margin-bottom: 10px;
      }
      .search-box:focus {
        border-color: #22c55e;
      }
      .btn {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        cursor: pointer;
        margin-bottom: 12px;
      }
      .btn:hover { background: #15803d; }
      .btn:active { transform: scale(0.97); }
      .steps { list-style: none; padding: 0; margin: 0; border-radius: 8px; overflow: hidden; }
      .steps li { padding: 8px 12px; background: #1e293b; }
      .steps li:nth-child(even) { background: #172033; }
      .steps li:first-child { color: #4ade80; font-weight: bold; }
    </style>
  </head>
  <body>
    <input class="search-box" type="text" placeholder="এখানে ক্লিক করে :focus দেখো...">
    <button class="btn" type="button">হোভার বা ক্লিক করো (:hover / :active)</button>
    <ul class="steps">
      <li>১. প্রথম ধাপ (:first-child)</li>
      <li>২. দ্বিতীয় ধাপ (:nth-child even)</li>
      <li>৩. তৃতীয় ধাপ</li>
      <li>৪. চতুর্থ ধাপ (:nth-child even)</li>
    </ul>
  </body>
</html>
\`\`\`

[[warn]]
কখনোই কেবল \`outline: none;\` লিখে ইনপুট বা বাটনের ফোকাস রিং মুছে ফেলে বিকল্প কিছু না দিয়ে ছেড়ে দেবে না! কীবোর্ডের \`Tab\` দিয়ে সাইট ব্যবহারকারীরা তখন আর বুঝতেই পারবেন না কার্সর কোথায় আছে। \`outline: none;\` দিলে সাথে অবশ্যই পরিষ্কার **\`:focus\`** বা **\`:focus-visible\`** বর্ডার/রিং যোগ করবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Pseudo-classes** attach to a selector with a single colon (\`:\`) to target elements based on **live interaction state or tree position**—handling hover effects, form focus rings, and alternating row stripes without touching JavaScript.

## Essential CSS pseudo-classes to memorize

| Pseudo-class | Triggers when... | Common UI use |
| --- | --- | --- |
| \`:hover\` | Pointer moves over the element | Button & card highlights |
| \`:focus\` / \`:focus-visible\` | Element receives keyboard or click focus | Accessible input borders & focus rings |
| \`:first-child\` / \`:last-child\` | First or last sibling inside parent | Trimming redundant bottom borders |
| \`:nth-child(even)\` | Even-numbered siblings (2, 4, 6...) | Table & list zebra striping |
| \`:not(.disabled)\` | Every match except excluded selector | Styling active buttons only |

## Interactive \`:focus\`, \`:hover\`, and \`:nth-child\` demo

Click the input field, hover and press the button, and observe how the list styles itself below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .search-box {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        border-radius: 8px;
        border: 2px solid #334155;
        background: #1e293b;
        color: #f8fafc;
        outline: none;
        margin-bottom: 10px;
      }
      .search-box:focus {
        border-color: #22c55e;
      }
      .btn {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        cursor: pointer;
        margin-bottom: 12px;
      }
      .btn:hover { background: #15803d; }
      .btn:active { transform: scale(0.97); }
      .steps { list-style: none; padding: 0; margin: 0; border-radius: 8px; overflow: hidden; }
      .steps li { padding: 8px 12px; background: #1e293b; }
      .steps li:nth-child(even) { background: #172033; }
      .steps li:first-child { color: #4ade80; font-weight: bold; }
    </style>
  </head>
  <body>
    <input class="search-box" type="text" placeholder="Click inside to test :focus...">
    <button class="btn" type="button">Hover &amp; Press (:hover / :active)</button>
    <ul class="steps">
      <li>1. First step (:first-child)</li>
      <li>2. Second step (:nth-child even)</li>
      <li>3. Third step</li>
      <li>4. Fourth step (:nth-child even)</li>
    </ul>
  </body>
</html>
\`\`\`

[[warn]]
Never strip browser focus outlines with \`outline: none;\` unless you replace them with an unmistakable **\`:focus\`** or **\`:focus-visible\`** border or ring. Keyboard-only visitors depend on visible focus states to navigate forms and menus safely.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইনপুট ফিল্ডে ক্লিক করলে বা কীবোর্ডের `Tab` দিয়ে গেলে তার বর্ডার রঙ বদলাতে কোন সিউডো-ক্লাস ব্যবহার করবে?',
        questionEn: 'Which pseudo-class styles a form input while the user is actively typing or focused inside it?',
        explanationBn: 'কোনো ফর্ম ইনপুট বা বাটন ফোকাস পেলে `:focus` (এবং কীবোর্ড-কেন্দ্রিক `:focus-visible`) কার্যকর হয়।',
        explanationEn: '`:focus` matches any interactive element currently receiving keyboard or click focus.',
        options: [
          { textBn: ':focus', textEn: ':focus', isCorrect: true },
          { textBn: ':hover', textEn: ':hover', isCorrect: false },
          { textBn: ':nth-child(1)', textEn: ':nth-child(1)', isCorrect: false },
          { textBn: ':visited', textEn: ':visited', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি বাটন তালিকায় `.disabled` ক্লাস থাকা বাটনটি বাদে বাকি সব বাটনে স্টাইল দিতে কোন সিউডো-ক্লাস সবচেয়ে উপযোগী?',
        questionEn: 'Which pseudo-class targets every `.btn` element EXCEPT ones carrying `.disabled`?',
        explanationBn: '`.btn:not(.disabled)` নির্দিষ্ট ক্লাসটি বাদ দিয়ে বাকি সব ম্যাচ করা এলিমেন্ট সিলেক্ট করে।',
        explanationEn: 'The negation pseudo-class `.btn:not(.disabled)` excludes elements matching the inner selector.',
        options: [
          { textBn: '.btn:not(.disabled)', textEn: '.btn:not(.disabled)', isCorrect: true },
          { textBn: '.btn:without(.disabled)', textEn: '.btn:without(.disabled)', isCorrect: false },
          { textBn: '.btn:except(.disabled)', textEn: '.btn:except(.disabled)', isCorrect: false },
          { textBn: '.btn:skip(.disabled)', textEn: '.btn:skip(.disabled)', isCorrect: false },
        ],
      },
    ],
  },
]
