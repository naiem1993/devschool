import type { HtmlChapterDef } from './types'

/**
 * Batch 5 (Lessons 21–25):
 *   21. block-inline — HTML Block & Inline
 *   22. div          — HTML Div
 *   23. classes      — HTML Classes
 *   24. id           — HTML Id
 *   25. iframes      — HTML Iframes
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_05: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 21. HTML Block & Inline
  // ────────────────────────────────────────────────────────────
  {
    slug: 'block-inline',
    groupKey: 'html-tutorial',
    sortOrder: 21,
    titleBn: 'HTML ব্লক ও ইনলাইন এলিমেন্ট',
    titleEn: 'HTML Block and Inline Elements',
    contentBn: `কখনো খেয়াল করেছো—দুটো \`<p>\` পাশাপাশি লিখলে নিচে নিচে নামে, অথচ দুটো \`<a>\` বা \`<strong>\` লিখলে একই লাইনে পাশাপাশি বসে? HTML-এ প্রতিটি এলিমেন্টের এই স্বভাব নির্ধারিত হয় দুটি প্রধান ক্যাটাগরি দিয়ে: **Block-level** আর **Inline**।

- **Block এলিমেন্ট:** সবসময় **নতুন লাইনে শুরু হয়** এবং নিজের জন্য স্ক্রিনের **পুরো প্রস্থ (১০০% width)** দখল করে নেয়—ভেতরের লেখা ছোট হলেও কাউকে পাশে বসতে দেয় না।
- **Inline এলিমেন্ট:** নতুন লাইন তৈরি করে না; শুধু **যতটুকু লেখা আছে ততটুকু জায়গা** নেয় এবং পাশাপাশি বসে।

## চোখে দেখে পার্থক্য বুঝে নাও (TryIt)

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.7;">
  <!-- Block: পুরো লাইন জুড়ে ব্যাকগ্রাউন্ড নেবে -->
  <div style="background-color: #14532d; color: #ffffff; padding: 8px; margin-bottom: 8px;">
    আমি &lt;div&gt; (Block) — আমার লেখা ছোট, তবু পুরো সারিটা আমার!
  </div>

  <p style="background-color: #1e293b; color: #f8fafc; padding: 8px;">
    আমি আরেকটি Block (&lt;p&gt;) — তাই নিচের নতুন লাইনে এসেছি।
  </p>

  <!-- Inline: শুধু লেখাটুকুর নিচে রঙ পাবে, পাশাপাশি বসবে -->
  <p>
    এই লাইনের ভেতরে
    <span style="background-color: #22C55E; color: #050806; padding: 2px 6px; border-radius: 4px; font-weight: bold;">
      &lt;span&gt;
    </span>
    আর
    <strong style="background-color: #fef08a; color: #050806; padding: 2px 6px; border-radius: 4px;">
      &lt;strong&gt;
    </strong>
    দুটোই Inline—দেখো একই লাইনে সুন্দর বসে আছে!
  </p>
</div>
\`\`\`

## জনপ্রিয় Block ও Inline ট্যাগের তালিকা

| ধরন | সাধারণ উদাহরণ | আসল ব্যবহার |
| --- | --- | --- |
| **Block** | \`<div>\`, \`<p>\`, \`<h1>–<h6>\`, \`<ul>\`, \`<ol>\`, \`<li>\`, \`<table>\`, \`<section>\`, \`<form>\` | পেজের বড় অংশ, অনুচ্ছেদ, তালিকা, কার্ড বা লেআউট তৈরি করতে |
| **Inline** | \`<span>\`, \`<a>\`, \`<strong>\`, \`<em>\`, \`<img>\`, \`<code>\`, \`<input>\` | বাক্যের ভেতর কোনো শব্দ হাইলাইট করতে, লিংক বা ছোট আইকন বসাতে |

[[warn]]
**গোল্ডেন নেস্টিং নিয়ম:** Block এলিমেন্টের ভেতর Inline এলিমেন্ট রাখা যায় (\`<p><span>সঠিক</span></p>\`), কিন্তু **Inline এলিমেন্টের ভেতর Block এলিমেন্ট রাখবে না**—যেমন \`<span><p>ভুল</p></span>\` বা \`<span><div>ভুল</div></span>\`। *(একটি ব্যতিক্রম: HTML5-এ পুরো কার্ড ক্লিকেবল করতে \`<a>\` ট্যাগের ভেতরে \`<div>\` রাখা বৈধ।)*
[[/warn]]

[[tip]]
Inline এলিমেন্টে \`width\` বা \`height\` বসালে সাধারণত কাজ করে না, আর ওপর-নিচের \`margin\`-ও পাত্তা দেয় না। যদি কোনো ছোট বাটন বা ব্যাজ পাশাপাশি বসিয়ে আবার তার \`width\` ও \`padding\` পুরোপুরি নিয়ন্ত্রণ করতে চাও, CSS-এ **\`display: inline-block;\`** ব্যবহার করো!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever noticed how two \`<p>\` tags always stack vertically, while two \`<a>\` links or \`<strong>\` words sit happily side by side on the same line? Every HTML element defaults to one of two display behaviors: **Block-level** or **Inline**.

- **Block elements** always start on a fresh line and claim the **full available width** from edge to edge—even when the text inside is only two words long.
- **Inline elements** stay inside the flow of text, wrapping tightly around **only the width of their content**.

## See the width difference with borders & backgrounds

Run this snippet—the background colors immediately expose how far each element stretches:

\`\`\`html
<div style="font-family: sans-serif; line-height: 1.7;">
  <!-- Block elements claim the whole row -->
  <div style="background-color: #14532d; color: #ffffff; padding: 8px; margin-bottom: 8px;">
    I am a &lt;div&gt; (Block) — tiny text, full-width box.
  </div>

  <p style="background-color: #1e293b; color: #f8fafc; padding: 8px;">
    I am a &lt;p&gt; (Block) — forced onto a new line below.
  </p>

  <!-- Inline elements wrap only their content -->
  <p>
    Inside this sentence,
    <span style="background-color: #22C55E; color: #050806; padding: 2px 6px; border-radius: 4px; font-weight: bold;">
      &lt;span&gt;
    </span>
    and
    <strong style="background-color: #fef08a; color: #050806; padding: 2px 6px; border-radius: 4px;">
      &lt;strong&gt;
    </strong>
    sit side by side because both are Inline.
  </p>
</div>
\`\`\`

## Common Block vs. Inline elements

| Type | Everyday examples | Typical role |
| --- | --- | --- |
| **Block** | \`<div>\`, \`<p>\`, \`<h1>–<h6>\`, \`<ul>\`, \`<ol>\`, \`<table>\`, \`<section>\`, \`<form>\` | Major structure, paragraphs, cards, grids, lists |
| **Inline** | \`<span>\`, \`<a>\`, \`<strong>\`, \`<em>\`, \`<img>\`, \`<code>\`, \`<label>\` | Highlighting phrases, inline links, bold words, icons |

[[warn]]
**The containment rule:** Block elements can wrap inline elements (\`<p><em>Yes</em></p>\`), but **don't wrap block elements inside inline elements** like \`<span><div>No</div></span>\`. *(One useful HTML5 exception: wrapping a whole clickable card inside \`<a>\` is valid as long as there aren't nested links or buttons inside it.)*
[[/warn]]

[[tip]]
Need an element to sit side-by-side like an inline tag *and* respect \`width\`, \`height\`, and vertical \`margin\` like a block? Reach for CSS **\`display: inline-block;\`**—ideal for navbar buttons and status badges.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন দুটি ট্যাগই ডিফল্টভাবে Inline এলিমেন্ট (নতুন লাইনে নামে না)?',
        questionEn: 'Which pair consists purely of inline HTML elements by default?',
        explanationBn: '<span> এবং <a>—দুটোই শুধু নিজের লেখা পরিমাণ জায়গা নেয় ও পাশাপাশি বসে। <div>, <p>, <h1>, <ul> সবই Block এলিমেন্ট।',
        explanationEn: '<span> and <a> stay inline with surrounding text, whereas <div>, <p>, <h1>, and <ul> are block-level.',
        options: [
          { textBn: '<span> এবং <a>', textEn: '<span> and <a>', isCorrect: true },
          { textBn: '<div> এবং <p>', textEn: '<div> and <p>', isCorrect: false },
          { textBn: '<h1> এবং <ul>', textEn: '<h1> and <ul>', isCorrect: false },
          { textBn: '<section> এবং <span>', textEn: '<section> and <span>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি বাটন বা ব্যাজ পাশাপাশি বসাতে চাও, আবার তাতে width ও ওপর-নিচের margin-ও কাজ করাতে চাও—CSS-এ কোন display দেবে?',
        questionEn: 'You want badges to sit on the same line while still honoring custom width and vertical margins. Which CSS display fits?',
        explanationBn: 'inline-block একসাথে inline (পাশাপাশি বসা) আর block (width/height ও vertical margin কাজ করা)—দুই সুবিধাই দেয়।',
        explanationEn: 'display: inline-block keeps elements flowing side by side while respecting width, height, and vertical margin.',
        options: [
          { textBn: 'display: inline-block;', textEn: 'display: inline-block;', isCorrect: true },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'display: block;', textEn: 'display: block;', isCorrect: false },
          { textBn: 'display: hidden;', textEn: 'display: hidden;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 22. HTML Div
  // ────────────────────────────────────────────────────────────
  {
    slug: 'div',
    groupKey: 'html-tutorial',
    sortOrder: 22,
    titleBn: 'HTML Div (ডিভ কন্টেইনার)',
    titleEn: 'HTML Div Element',
    contentBn: `ওয়েব ডিজাইনে সবচেয়ে বেশি ব্যবহৃত ট্যাগটির নাম **\`<div>\`** (*division*)। মজার ব্যাপার হলো, \`<div>\`-এর নিজস্ব কোনো দৃশ্যমান চেহারা নেই—না মোটা লেখা, না রঙ, না বর্ডার!

তাহলে সবাই এটা এত ব্যবহার করে কেন? কারণ \`<div>\` হলো একটা **খালি কন্টেইনার বা বক্স**, যা একাধিক এলিমেন্টকে (শিরোনাম + লেখা + বাটন) একসাথে বেঁধে একটা গ্রুপ বানায়, যাতে CSS দিয়ে পুরো কার্ডটাকেই একসাথে স্টাইল করা বা পাশাপাশি সাজানো যায়।

## \`<div>\` দিয়ে কার্ড বানানো ও পাশাপাশি সাজানো (Flexbox)

\`\`\`html
<div style="display: flex; gap: 12px; flex-wrap: wrap; font-family: sans-serif;">
  <div style="flex: 1; min-width: 180px; background: #050806; color: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #22C55E;">
    <h3 style="color: #4ADE80; margin-top: 0;">ফ্রি প্ল্যান</h3>
    <p style="font-size: 14px; margin-bottom: 0;">সব HTML ও CSS টিউটোরিয়াল আনলিমিটেড প্র্যাকটিস।</p>
  </div>

  <div style="flex: 1; min-width: 180px; background: #14532d; color: #ffffff; padding: 16px; border-radius: 10px;">
    <h3 style="margin-top: 0;">প্রজেক্ট ট্র্যাক</h3>
    <p style="font-size: 14px; margin-bottom: 0;">কোড চ্যালেঞ্জ, কুইজ ও লাইভ প্লেগ্রাউন্ড।</p>
  </div>
</div>
\`\`\`

## \`<div>\`-কে পেজের ঠিক মাঝখানে আনার জনপ্রিয় সূত্র

যেকোনো কন্টেইনারের সর্বোচ্চ চওড়া (\`max-width\`) ঠিক করে দিয়ে দুই পাশের মার্জিন \`auto\` করে দিলেই পুরো বক্সটা মাঝখানে চলে আসে:

\`\`\`html
<div style="max-width: 360px; margin: 0 auto; background: #ecfdf5; color: #064e3b; padding: 14px; border-radius: 8px; text-align: center; font-family: sans-serif;">
  <strong>margin: 0 auto</strong> দিয়ে এই বক্সটি মাঝখানে আনা হয়েছে!
</div>
\`\`\`

[[warn]]
**"Div Soup" বানানো থেকে সাবধান!** যেহেতু \`<div>\` দিয়ে সব করা যায়, অনেক নতুন ডেভেলপার মেনু, হেডার, আর্টিকেল, ফুটার—সবই \`<div>\` দিয়ে বানায়। এতে স্ক্রিন রিডার ও Google কিছুই আলাদা করে বুঝতে পারে না। মেনুর জন্য \`<nav>\`, উপরের অংশের জন্য \`<header>\`, আর নিচের অংশের জন্য \`<footer>\` ব্যবহার করো; শুধু যখন অন্য কোনো অর্থবহ ট্যাগ মানায় না (যেমন ডিজাইনের wrapper বক্স), তখনই \`<div>\` নেবে।
[[/warn]]

[[note]]
এক কথায়: **Block** এলিমেন্ট গ্রুপ করতে চাইলে **\`<div>\`**, আর প্যারাগ্রাফের ভেতরে *একটা লাইন বা শব্দের* অংশ আলাদা করতে চাইলে **\`<span>\`**।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `If HTML tags were moving supplies, **\`<div>\`** (*division*) would be the plain cardboard box. On its own, \`<div>\` draws zero styling—no border, no font bump, no special color.

Its entire job is **grouping**: bundling a heading, paragraph, and button into a single package so CSS can center it, wrap it in a card, or line three boxes up side by side.

## Grouping cards side by side with \`<div>\` and Flexbox

\`\`\`html
<div style="display: flex; gap: 12px; flex-wrap: wrap; font-family: sans-serif;">
  <div style="flex: 1; min-width: 180px; background: #050806; color: #f8fafc; padding: 16px; border-radius: 10px; border: 1px solid #22C55E;">
    <h3 style="color: #4ADE80; margin-top: 0;">Starter Track</h3>
    <p style="font-size: 14px; margin-bottom: 0;">Core HTML, CSS layouts, and interactive TryIt sandboxes.</p>
  </div>

  <div style="flex: 1; min-width: 180px; background: #14532d; color: #ffffff; padding: 16px; border-radius: 10px;">
    <h3 style="margin-top: 0;">Practice Lab</h3>
    <p style="font-size: 14px; margin-bottom: 0;">Quizzes, debugging drills, and coding challenges.</p>
  </div>
</div>
\`\`\`

## How to center a \`<div>\` horizontally in two CSS lines

Give the box a \`max-width\` smaller than the screen, then set left and right margins to \`auto\`:

\`\`\`html
<div style="max-width: 360px; margin: 0 auto; background: #ecfdf5; color: #064e3b; padding: 14px; border-radius: 8px; text-align: center; font-family: sans-serif;">
  Centered cleanly with <strong>max-width</strong> + <strong>margin: 0 auto</strong>.
</div>
\`\`\`

[[warn]]
**Avoid "Div Soup":** Because \`<div>\` is so convenient, it's tempting to wrap *everything* in nested divs—your navbar, main article, footer, all \`<div>\`. Search crawlers and screen readers prefer semantic tags like \`<header>\`, \`<nav>\`, \`<main>\`, and \`<footer>\`. Save \`<div>\` for generic styling wrappers and layout containers.
[[/warn]]

[[tip]]
Easy rule of thumb: need a **block container** around multiple elements? Grab \`<div>\`. Need an **inline wrapper** around two words inside a sentence? Grab \`<span>\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্লক-লেভেল এলিমেন্টগুলোকে গ্রুপ করতে <div> ব্যবহার হয়—কিন্তু একই লাইনের ভেতর দুটি শব্দকে আলাদা স্টাইল দিতে কোন খালি কন্টেইনার ট্যাগ ব্যবহার করা হয়?',
        questionEn: 'You use <div> to group block containers. Which generic inline container wraps specific words inside a sentence?',
        explanationBn: '<div> হলো generic block container, আর <span> হলো generic inline container।',
        explanationEn: '<span> is the inline twin of <div>—ideal for styling phrases inside a sentence without breaking lines.',
        options: [
          { textBn: '<span>', textEn: '<span>', isCorrect: true },
          { textBn: '<section>', textEn: '<section>', isCorrect: false },
          { textBn: '<p>', textEn: '<p>', isCorrect: false },
          { textBn: '<box>', textEn: '<box>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি <div style="max-width: 400px;"> বক্সকে পেজের ডানে-বামে ঠিক মাঝখানে আনতে কোন CSS নিয়মটি সবচেয়ে সহজ?',
        questionEn: 'Which CSS pair horizontally centers a <div> that has max-width: 400px?',
        explanationBn: 'ব্লক এলিমেন্টে চওড়া সীমিত করে (width বা max-width) margin: 0 auto; দিলে ডানে-বামে সমান মার্জিন নিয়ে মাঝখানে বসে।',
        explanationEn: 'Setting left and right margins to auto (margin: 0 auto) splits remaining horizontal space evenly.',
        options: [
          { textBn: 'margin: 0 auto;', textEn: 'margin: 0 auto;', isCorrect: true },
          { textBn: 'padding: auto;', textEn: 'padding: auto;', isCorrect: false },
          { textBn: 'align: center;', textEn: 'align: center;', isCorrect: false },
          { textBn: 'position: middle;', textEn: 'position: middle;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 23. HTML Classes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'classes',
    groupKey: 'html-tutorial',
    sortOrder: 23,
    titleBn: 'HTML ক্লাস (Class Attribute)',
    titleEn: 'HTML Classes',
    contentBn: `ধরো তোমার পেজে ৫টা আলাদা বাটন বা ৩টা নোটিশ কার্ড আছে—তুমি চাও সবগুলোর ডিজাইন একসাথে বদলাতে, কিংবা JavaScript দিয়ে সবগুলো একসাথে খুঁজে বের করতে। এক্ষেত্রে প্রতিটিতে আলাদা স্টাইল না লিখে সবার গায়ে একই লেবেল বসিয়ে দাও—এটাই **\`class\` অ্যাট্রিবিউট**।

একটা \`class\`-এর নাম যেকোনো ট্যাগে, যতবার খুশি ততবার ব্যবহার করা যায়। এমনকি একটি এলিমেন্টে **একাধিক ক্লাস** একসাথে বসানো যায় (মাঝখানে শুধু একটা স্পেস দিয়ে)।

## একটি ও একাধিক ক্লাস ব্যবহারের উদাহরণ

CSS-এ ক্লাস ধরতে নামের আগে **ডট (\`.\`)** দিতে হয় (যেমন \`.badge\`)!

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    .box {
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 10px;
      font-family: sans-serif;
    }
    .success {
      background-color: #ecfdf5;
      color: #065f46;
      border-left: 4px solid #22C55E;
    }
    .warning {
      background-color: #fef2f2;
      color: #991b1b;
      border-left: 4px solid #ef4444;
    }
    .bold-text {
      font-weight: bold;
    }
  </style>
</head>
<body>
  <!-- একই এলিমেন্টে ২টা ক্লাস: "box" আর "success" -->
  <div class="box success">অ্যাকাউন্ট সফলভাবে সেভ হয়েছে!</div>

  <!-- এখানে ৩টা ক্লাস একসাথে: "box", "warning", "bold-text" -->
  <div class="box warning bold-text">সতর্কতা: পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দাও।</div>
</body>
</html>
\`\`\`

## ক্লাস নিয়ে ৩টি কাজের তথ্য

- **CSS সিলেক্টর:** \`.\` (ডট) দিয়ে ধরে — যেমন \`.card { ... }\`
- **JavaScript:** \`document.querySelectorAll('.box')\` অথবা \`document.getElementsByClassName('box')\` দিয়ে ওই ক্লাসের সব এলিমেন্ট একসাথে ধরা যায়।
- **যেকোনো ট্যাগে কাজ করে:** একই \`.highlight\` ক্লাস তুমি \`<p>\`, \`<span>\`, \`<div>\`, এমনকি \`<h2>\`-তেও বসাতে পারো।

[[warn]]
**ক্লাসের নাম লেখার ২টি জরুরি নিয়ম:**
১. ক্লাসের নামের মাঝে **স্পেস দেবে না**—\`class="my card"\` লিখলে ব্রাউজার সেটাকে একটা ক্লাস নয়, বরং **\`my\` এবং \`card\` নামের দুইটা আলাদা ক্লাস** ধরবে! একসাথে লিখতে হাইফেন দাও: \`my-card\`।
২. ক্লাসের নাম **case-sensitive** (ছোট/বড় হাতের অক্ষর আলাদা হিসেবে গণ্য হয়—\`.Card\` আর \`.card\` এক নয়), আর সংখ্যা দিয়ে নাম শুরু কোরো না (\`1card\` ঝামেলা করে)।
[[/warn]]

[[tip]]
অর্থপূর্ণ নাম রাখো—রঙ দেখে \`.green-box\` না লিখে কাজ দেখে নাম দাও \`.alert-success\`। তাহলে কালকে ডিজাইন বদলে নীল করতে চাইলেও ক্লাসের নাম বদলানো লাগবে না!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Suppose your page has four notification cards—three green success alerts and one red warning. Instead of copying inline styles four times, slap a shared label on them using the HTML **\`class\`** attribute.

Think of a class like a jersey color: **many elements** can wear the exact same class, and **one element** can wear multiple classes at once (just separate them with spaces).

## One base class + color modifiers in action

In CSS, select any class name by placing a **period (\`.\`)** right in front of it:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    .alert {
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 10px;
      font-family: sans-serif;
    }
    .success {
      background-color: #ecfdf5;
      color: #065f46;
      border-left: 4px solid #22C55E;
    }
    .danger {
      background-color: #fef2f2;
      color: #991b1b;
      border-left: 4px solid #ef4444;
    }
    .strong-label {
      font-weight: bold;
    }
  </style>
</head>
<body>
  <!-- Two classes stacked on one element -->
  <div class="alert success">Changes saved to your profile.</div>

  <!-- Three classes stacked together -->
  <div class="alert danger strong-label">Heads up: unsaved changes will be lost.</div>
</body>
</html>
\`\`\`

## How CSS & JavaScript find your classes

- **CSS:** Dot prefix — \`.alert { ... }\` targets every element carrying \`class="alert"\`.
- **JavaScript:** \`document.querySelectorAll('.alert')\` or \`document.getElementsByClassName('alert')\` grabs the whole group in one line.

[[warn]]
**Two common class-name gotchas:**
1. **Spaces split classes.** Writing \`class="hero card"\` applies *two* classes (\`hero\` and \`card\`). Need a multi-word name? Connect words with a hyphen like \`hero-card\`.
2. **Case matters.** \`.Card\` and \`.card\` do not match each other, and avoid starting class names with digits like \`.2col\`.
[[/warn]]

[[tip]]
Name classes for **what they mean**, not what color they happen to be today. \`.badge-primary\` still makes sense next year when branding shifts from green to blue; \`.green-badge\` turns awkward overnight.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'CSS ফাইলের ভেতর class="card" দেওয়া এলিমেন্টগুলোকে স্টাইল করার সঠিক সিলেক্টর কোনটি?',
        questionEn: 'In CSS, which selector targets every element with class="card"?',
        explanationBn: 'CSS-এ class ধরতে নামের আগে ডট (.) বসে, যেমন .card — আর id ধরতে হ্যাশ (#) বসে।',
        explanationEn: 'CSS targets classes with a leading dot (.card) and IDs with a hash (#card).',
        options: [
          { textBn: '.card', textEn: '.card', isCorrect: true },
          { textBn: '#card', textEn: '#card', isCorrect: false },
          { textBn: '@card', textEn: '@card', isCorrect: false },
          { textBn: '*card', textEn: '*card', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '<div class="btn primary large"> লিখলে এই এলিমেন্টে কয়টি আলাদা ক্লাস যুক্ত হয়েছে?',
        questionEn: 'How many distinct classes are applied to <div class="btn primary large">?',
        explanationBn: 'class অ্যাট্রিবিউটে স্পেস দিয়ে আলাদা করা প্রতিটি শব্দ এক একটি স্বতন্ত্র ক্লাস—এখানে btn, primary, large মোট ৩টি।',
        explanationEn: 'Spaces separate multiple classes inside the attribute—this element carries 3 separate classes.',
        options: [
          { textBn: '৩টি (btn, primary, এবং large)', textEn: '3 classes (btn, primary, and large)', isCorrect: true },
          { textBn: '১টি ("btn primary large" নামে)', textEn: '1 single class named "btn primary large"', isCorrect: false },
          { textBn: 'ক্লাস লেখা ভুল হয়েছে — কমা দিতে হতো', textEn: 'Invalid syntax — classes must use commas', isCorrect: false },
          { textBn: 'শুধু প্রথমটি (btn) কাজ করবে', textEn: 'Only the first class (btn) applies', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 24. HTML Id
  // ────────────────────────────────────────────────────────────
  {
    slug: 'id',
    groupKey: 'html-tutorial',
    sortOrder: 24,
    titleBn: 'HTML আইডি (Id Attribute)',
    titleEn: 'HTML Id Attribute',
    contentBn: `ক্লাসে ৪০ জন শিক্ষার্থীর জার্সির রঙ এক হতে পারে (**\`class\`**), কিন্তু সবার **রোল নাম্বার** থাকে একদম আলাদা—একটাই! HTML-এ **\`id\` অ্যাট্রিবিউট** হলো প্রতিটি এলিমেন্টের সেই ইউনিক আইডি কার্ড।

একটি পুরো HTML পেজে একই \`id\` **মাত্র একবারই** থাকা উচিত (একই নামে দুটি \`id\` দিলে পেজ ও JavaScript গুলিয়ে ফেলে)।

## \`id\`-র আসল ব্যবহার কোথায় কোথায়?

১. **CSS স্টাইল:** নামের আগে **হ্যাশ (\`#\`)** বসিয়ে নির্দিষ্ট একটা এলিমেন্ট সাজাতে (যেমন \`#main-banner\`)।
২. **একই পেজে জাম্প লিংক (Bookmark):** \`<a href="#pricing">\`-এ ক্লিক করলে ব্রাউজার সাথে সাথে পেজ স্ক্রল করে \`id="pricing"\` সেকশনে নিয়ে যায়!
৩. **JavaScript:** \`document.getElementById('score')\` দিয়ে মুহূর্তেই নির্দিষ্ট একটা এলিমেন্ট বদলে ফেলতে।

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    #hero-title {
      background-color: #050806;
      color: #4ADE80;
      padding: 16px;
      border-radius: 10px;
      text-align: center;
      font-family: sans-serif;
    }
    .note {
      font-family: sans-serif;
      padding: 10px;
      border-left: 4px solid #22C55E;
      background-color: #f0fdf4;
      color: #064e3b;
    }
  </style>
</head>
<body>
  <p><a href="#contact-box">সরাসরি যোগাযোগ বক্সে যাও ↓</a></p>

  <h2 id="hero-title">এক পেজে মাত্র একটিই #hero-title!</h2>

  <p class="note">এটা .note ক্লাস — যত খুশি ব্যবহার করা যায়।</p>
  <p class="note" style="margin-bottom: 120px;">আরেকটা .note ক্লাস।</p>

  <div id="contact-box" class="note">
    <strong>#contact-box:</strong> বুকমার্ক লিংক তোমাকে সোজা এখানে এনেছে!
  </div>
</body>
</html>
\`\`\`

## \`class\` বনাম \`id\` — এক নজরে

| তুলনা | \`class\` | \`id\` |
| --- | --- | --- |
| **কয়বার ব্যবহার করা যায়?** | একই পেজে **অসংখ্যবার** | পুরো পেজে **মাত্র ১বার** |
| **CSS সিলেক্টর** | ডট (\`.btn\`) | হ্যাশ (\`#hero\`) |
| **এক এলিমেন্টে একাধিক?** | হ্যাঁ (\`class="a b"\`) | **না** (স্পেস দেওয়া যায় না) |
| **কার জোর বেশি?** | সাধারণ | **\`#id\`-র ক্ষমতা \`.class\`-এর চেয়ে বেশি!** |

[[warn]]
**শুধু CSS ডিজাইনের জন্য কথায় কথায় \`id\` দেবে না!** \`#id\`-র CSS জোর (specificity) অনেক বেশি—পরে যদি কোনো \`.active\` বা \`.dark\` ক্লাস দিয়ে রঙ বদলাতে চাও, \`#id\` সেটাকে আটকে দেবে! সাধারণ স্টাইলিংয়ের জন্য **\`class\`** ব্যবহার করো, আর **বুকমার্ক লিংক বা JavaScript টার্গেট** করতে হলে **\`id\`** দাও।
[[/warn]]

[[tip]]
HTML ফর্মে যখন \`<label for="email">\` লিখবে, তখন ইনপুট বক্সের \`id="email"\` ওই \`for\`-এর সাথে মিলে যায়—ফলে লেবেলে ক্লিক করলেও ইনপুট বক্স ফোকাস হয়ে যায়। আমরা ফর্ম অধ্যায়ে এটা আরও বিস্তারিত দেখবো!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Forty students in a room can share the same school uniform (**\`class\`**), yet each student gets one unique roll number (**\`id\`**). In HTML, the **\`id\` attribute** is that unique identifier—it must appear **at most once** on a page.

## Three practical superpowers of \`id\`

1. **Targeting one exact element in CSS** with a hash (**\`#\`**) prefix like \`#main-banner\`.
2. **Same-page anchor jumps:** Clicking \`<a href="#footer-note">\` scrolls smoothly straight to \`id="footer-note"\`.
3. **Instant JavaScript lookup:** \`document.getElementById('total')\` grabs that single node without guessing.

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    #banner {
      background-color: #050806;
      color: #4ADE80;
      padding: 16px;
      border-radius: 10px;
      text-align: center;
      font-family: sans-serif;
    }
    .card {
      font-family: sans-serif;
      padding: 12px;
      border-left: 4px solid #22C55E;
      background-color: #f0fdf4;
      color: #064e3b;
    }
  </style>
</head>
<body>
  <p><a href="#faq">Jump straight to FAQ ↓</a></p>

  <h2 id="banner">Unique ID: Only one #banner per page</h2>

  <p class="card">Reusable .card class — drop it anywhere.</p>
  <p class="card" style="margin-bottom: 120px;">Another .card reusing the same rules.</p>

  <div id="faq" class="card">
    <strong>#faq:</strong> Clicking the bookmark anchor jumped you right here!
  </div>
</body>
</html>
\`\`\`

## \`class\` vs. \`id\` side by side

| Feature | \`class\` | \`id\` |
| --- | --- | --- |
| **How many per page?** | Unlimited elements | **One unique element only** |
| **CSS prefix** | Dot (\`.card\`) | Hash (\`#banner\`) |
| **Multiple values allowed?** | Yes (\`class="btn primary"\`) | No (spaces are invalid in IDs) |
| **CSS Specificity** | Standard | Very high (overrides classes easily) |

[[warn]]
**Don't style everything with IDs.** Because \`#id\` selectors carry heavy CSS specificity, overriding them later with helper classes (like \`.hidden\` or \`.highlight\`) turns into a headache. Standard habit across modern teams: **style with \`class\`**, and save **\`id\`** for JavaScript hooks, \`<label for="...">\` pairs, and \`#section\` links.
[[/warn]]

[[note]]
Like classes, IDs are case-sensitive (\`#Faq\` ≠ \`#faq\`), must contain at least one character, and shouldn't contain whitespace.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ একই id নাম একটি ওয়েব পেজে কয়টি এলিমেন্টে ব্যবহার করা উচিত?',
        questionEn: 'How many elements on a single HTML page are allowed to share the exact same id value?',
        explanationBn: 'প্রতিটি id পুরো পেজে সম্পূর্ণ ইউনিক হতে হয়—সর্বোচ্চ ১টি এলিমেন্টেই একটি নির্দিষ্ট id থাকবে।',
        explanationEn: 'An id must be unique across the entire document—at most one element per id value.',
        options: [
          { textBn: 'মাত্র ১টি এলিমেন্টে', textEn: 'Only 1 element', isCorrect: true },
          { textBn: 'সর্বোচ্চ ৫টি এলিমেন্টে', textEn: 'Up to 5 elements', isCorrect: false },
          { textBn: 'যত খুশি, ঠিক class-এর মতোই', textEn: 'Unlimited, just like class', isCorrect: false },
          { textBn: 'প্রতিটি <section>-এ ১টি করে', textEn: 'One inside each <section>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই <div id="promo" class="box"> এলিমেন্টে CSS-এ #promo আর .box—দুটো থেকেই আলাদা background-color দেওয়া থাকলে কোনটি জিতবে?',
        questionEn: 'If CSS sets one background color on #promo and another on .box for the same <div id="promo" class="box">, which rule wins?',
        explanationBn: 'CSS-এ #id সিলেক্টরের specificity (ক্ষমতা) .class সিলেক্টরের চেয়ে অনেক বেশি—তাই #promo-র রঙটাই দেখাবে।',
        explanationEn: 'ID selectors (#promo) have much higher CSS specificity than class selectors (.box), so #promo wins.',
        options: [
          { textBn: '#promo (কারণ id-র CSS ক্ষমতা বেশি)', textEn: '#promo (ID has higher specificity)', isCorrect: true },
          { textBn: '.box (কারণ class বেশি ব্যবহার হয়)', textEn: '.box (classes always win)', isCorrect: false },
          { textBn: 'পেজ রেন্ডার বন্ধ হয়ে যাবে', textEn: 'The browser throws a conflict error', isCorrect: false },
          { textBn: 'দুটো রঙ মিশে যাবে', textEn: 'Both colors average together', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 25. HTML Iframes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'iframes',
    groupKey: 'html-tutorial',
    sortOrder: 25,
    titleBn: 'HTML আইফ্রেমস (Iframes)',
    titleEn: 'HTML Iframes',
    contentBn: `একটি ওয়েব পেজের ভেতরে আরেকটি সম্পূর্ণ ওয়েব পেজ—যেমন Google Map, YouTube ভিডিও কিংবা আমাদের এই লাইভ **TryIt কোড প্রিভিউ বক্স**—দেখাতে ব্যবহার হয় **\`<iframe>\`** (*Inline Frame*)। সহজ কথায়, এটা পেজের ভেতরে ছোট আরেকটা ব্রাউজার জানালা!

## একটি আইফ্রেম উদাহরণ (Title, Size ও পরিষ্কার বর্ডারসহ)

এখানে \`srcdoc\` দিয়ে আমরা আইফ্রেমের ভেতরেই একটি ছোট্ট আলাদা পেজ লোড করে দেখাচ্ছি (বাইরের ওয়েবসাইট দেখাতে হলে \`src="https://..."\` লিখতে হয়):

\`\`\`html
<div style="font-family: sans-serif;">
  <p>নিচের সবুজ ফ্রেমটি মূল পেজের ভেতরে থাকা আরেকটি মিনি-পেজ (&lt;iframe&gt;):</p>

  <iframe
    title="মিনি প্রিভিউ উইজেট"
    srcdoc="<html><body style='margin:0;padding:16px;font-family:sans-serif;background:#050806;color:#f8fafc;'><h3 style='color:#4ADE80;margin-top:0;'>আমি iframe-এর ভেতর থেকে আসছি!</h3><p style='margin-bottom:0;'>আমার CSS বা ব্যাকগ্রাউন্ড মূল পেজের ডিজাইনকে একটুও নষ্ট করে না।</p></body></html>"
    width="100%"
    height="140"
    style="border: 2px solid #22C55E; border-radius: 10px;"
    loading="lazy"
  ></iframe>
</div>
\`\`\`

## আসল প্রজেক্টে দরকারি ৪টি অ্যাট্রিবিউট

- **\`src\`**: যে URL বা পেজ ফ্রেমের ভেতর খুলবে (যেমন এমবেডেড ম্যাপ বা ডকুমেন্ট)।
- **\`title\`**: স্ক্রিন রিডার ও accessibility-র জন্য **অবশ্যই দেবে**—নাহলে ব্যবহারকারীরা বুঝতেই পারবে না ফ্রেমের ভেতর কী আছে।
- **\`width\` / \`height\` / \`style="border: none;"\`**: ডিফল্ট কালো খসখসে বর্ডার সরাতে ও মাপ ঠিক রাখতে।
- **\`loading="lazy"\`**: ইউজার স্ক্রল করে কাছে না যাওয়া পর্যন্ত ভারী ম্যাপ বা ভিডিও লোড আটকে রাখতে।

[[warn]]
**সব ওয়েবসাইট iframe-এ খোলা যায় না!** তুমি যদি \`<iframe src="https://google.com">\` বা Facebook এমবেড করার চেষ্টা করো, দেখবে বক্সটা ফাঁকা বা *"Refused to connect"* দেখাচ্ছে। নিরাপত্তার জন্য (Clickjacking ঠেকাতে) বড় বড় সাইট \`X-Frame-Options\` বা CSP \`frame-ancestors\` দিয়ে iframe ব্লক করে রাখে—শুধু যেসব সাইট এমবেড অনুমতি দেয় (যেমন YouTube embed, Google Maps embed), সেগুলোই দেখায়।
[[/warn]]

[[tip]]
**নিরাপত্তা ঢাল (\`sandbox\`):** কোনো অচেনা বা ইউজারের তৈরি কন্টেন্ট \`<iframe>\`-এ দেখাতে হলে অবশ্যই \`sandbox\` অ্যাট্রিবিউট যোগ করবে (যেমন \`sandbox="allow-scripts"\`)—এতে ভেতরের পেজ আপনার মূল সাইটের কুকি বা ডাটা চুরি করতে পারবে না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever noticed an interactive Google Map, a YouTube player, or even **this very TryIt preview box** living right inside another web page? That miniature browser window inside a page is an HTML **\`<iframe>\`** (*inline frame*).

## Embed an isolated mini-page cleanly

Real-world embeds point \`src="https://..."\` at a URL. Here we use \`srcdoc\` so you can inspect and tweak the embedded page live with zero external network delays:

\`\`\`html
<div style="font-family: sans-serif;">
  <p>The framed box below is its own completely separate HTML document:</p>

  <iframe
    title="Embedded status widget"
    srcdoc="<html><body style='margin:0;padding:16px;font-family:sans-serif;background:#050806;color:#f8fafc;'><h3 style='color:#4ADE80;margin-top:0;'>Hello from inside the iframe!</h3><p style='margin-bottom:0;'>My CSS rules cannot leak out and mess up the parent page.</p></body></html>"
    width="100%"
    height="140"
    style="border: 2px solid #22C55E; border-radius: 10px;"
    loading="lazy"
  ></iframe>
</div>
\`\`\`

## Four attributes every real \`<iframe>\` needs

- **\`src\`**: URL of the embedded resource (always prefer \`https://\`).
- **\`title\`**: Required for screen readers—otherwise assistive tech just announces an unlabeled frame.
- **\`style="border: none;"\`**: Strips the clunky default gray bevel frame browsers add.
- **\`loading="lazy"\`**: Keeps heavy embedded maps or videos from slowing down initial page load.

[[warn]]
**Why won't Google.com or GitHub load inside an iframe?** Security! Sites protect visitors from *clickjacking* attacks by sending \`X-Frame-Options\` or CSP \`frame-ancestors\` headers that block framing. You can only embed pages meant for embedding (like YouTube \`/embed/...\` links or Google Maps shares).
[[/warn]]

[[tip]]
When rendering untrusted HTML inside an iframe, lock it down with the **\`sandbox\`** attribute (for example \`sandbox="allow-scripts"\`). That blocks popups, redirects, and access to your main site's cookies and storage.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাইরের কোনো সাইটকে আপনার সাইটের ভেতর <iframe>-এ আনতে চাইলে Google বা Facebook-এর মতো সাইটগুলো অনেক সময় "Refused to connect" দেখায় কেন?',
        questionEn: 'Why do sites like Google or Facebook refuse to load inside an <iframe> on your site?',
        explanationBn: 'নিরাপত্তার (Clickjacking প্রতিরোধ) জন্য ওই সাইটগুলো X-Frame-Options বা CSP frame-ancestors হেডার দিয়ে অন্য সাইটে iframe এমবেড ব্লক করে রাখে।',
        explanationEn: 'They send X-Frame-Options or CSP frame-ancestors headers to prevent clickjacking attacks.',
        options: [
          { textBn: 'Clickjacking ঠেকাতে ওই সাইটগুলো iframe এমবেড ব্লক করে রাখে', textEn: 'Security headers block framing to prevent clickjacking', isCorrect: true },
          { textBn: '<iframe> দিয়ে কখনো https লিংক খোলা যায় না', textEn: 'Iframes do not support https URLs', isCorrect: false },
          { textBn: 'আপনার পেজে CSS যুক্ত না থাকার কারণে', textEn: 'Because your page is missing CSS', isCorrect: false },
          { textBn: 'HTML5 থেকে <iframe> বাতিল হয়ে গেছে', textEn: 'Iframes were removed in HTML5', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দৃষ্টিপ্রতিবন্ধী ইউজারদের স্ক্রিন রিডার যেন ফ্রেমের বিষয়বস্তু বুঝতে পারে, সেজন্য প্রতিটি <iframe>-এ কোন অ্যাট্রিবিউটটি অবশ্যই রাখা উচিত?',
        questionEn: 'Which attribute should every <iframe> include so screen readers can describe what is inside?',
        explanationBn: 'title অ্যাট্রিবিউট না থাকলে স্ক্রিন রিডার শুধু বলে "frame" — ভেতরে কী আছে বোঝে না। তাই পরিষ্কার title দেওয়া জরুরি।',
        explanationEn: 'The title attribute gives assistive technologies a clear label describing the embedded frame.',
        options: [
          { textBn: 'title', textEn: 'title', isCorrect: true },
          { textBn: 'alt', textEn: 'alt', isCorrect: false },
          { textBn: 'caption', textEn: 'caption', isCorrect: false },
          { textBn: 'placeholder', textEn: 'placeholder', isCorrect: false },
        ],
      },
    ],
  },
]
