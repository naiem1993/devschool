import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 2 (Lessons 06–10):
 *   06. syntax     — JS Syntax
 *   07. comments   — JS Comments
 *   08. variables  — JS Variables
 *   09. let        — JS Let
 *   10. const      — JS Const
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_02: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 06. JS Syntax
  // ────────────────────────────────────────────────────────────
  {
    slug: 'syntax',
    groupKey: 'js-tutorial',
    sortOrder: 6,
    titleBn: 'JavaScript সিনট্যাক্স (Syntax)',
    titleEn: 'JS Syntax',
    contentBn: `**JavaScript সিনট্যাক্স** হলো কোড লেখার ব্যাকরণ—কোনটা ফিক্সড মান (Literal), কোনটা ভ্যারিয়েবল, কীভাবে নামকরণ করবে (camelCase), আর কীভাবে অপারেটর ও এক্সপ্রেশন মিলিয়ে ফলাফল বের করবে। একবার এই নিয়মগুলো ধরতে পারলে যেকোনো JS কোড পড়তে সহজ হয়ে যাবে।

## JavaScript সিনট্যাক্সের মূল উপাদান

| উপাদান | উদাহরণ | কাজ |
| --- | --- | --- |
| **Literals** (স্থির মান) | \`42\`, \`"ঢাকা"\`, \`3.14\` | সরাসরি লেখা সংখ্যা বা টেক্সট |
| **Variables** (চলক) | \`let city = "সিলেট";\` | পরে ব্যবহারের জন্য মান জমা রাখে |
| **Expressions** | \`price * 2\` | হিসাব করে নতুন একটি মান বের করে |
| **Identifiers** (নাম) | \`totalPrice\`, \`_count\`, \`$el\` | ভ্যারিয়েবল বা ফাংশনের নাম |

## লাইভ কোডে লিটারেল ও এক্সপ্রেশন বদলে দেখো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { padding: 12px 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out" class="card">হিসাব চলছে...</div>

    <script>
      const cupPrice = 25;
      const cupCount = 4;
      const total = cupPrice * cupCount; // Expression
      const shopName = 'মালাই চা কর্নার'; // String literal

      document.getElementById('out').textContent =
        shopName + ': ' + cupCount + ' কাপ = ' + total + ' টাকা';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
ভ্যারিয়েবলের নাম কখনো **সংখ্যা দিয়ে শুরু করা যাবে না** (যেমন \`let 2cups = 5;\` এরর দেবে) এবং হাইফেন (\`-\`) ব্যবহার করা যায় না (\`let first-name;\` ভুল, কারণ JS সেটিকে বিয়োগফল মনে করে)। সবসময় **\`camelCase\`** (\`firstName\`, \`totalBill\`) ব্যবহার করো!
[[/warn]]

[[tip]]
JavaScript ডেভেলপাররা \`firstName\`, \`userAge\`, \`isLoggedIn\`—এই **lower camelCase** রীতি মেনে চলে। প্রথম অক্ষর ছোট, আর পরের প্রতিটি শব্দের প্রথম অক্ষর বড়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript syntax** is the grammar for writing valid programs: literals for fixed values, variables to label data, operators to compute expressions, and camelCase identifiers to name everything clearly. Nail these rules early and reading unfamiliar JS becomes effortless.

## Core syntax building blocks

| Piece | Example | Purpose |
| --- | --- | --- |
| **Literals** | \`42\`, \`"Dhaka"\`, \`3.14\` | Fixed values written inline |
| **Variables** | \`let city = "Sylhet";\` | Named storage boxes |
| **Expressions** | \`price * 2\` | Combinations that evaluate to a value |
| **Identifiers** | \`totalPrice\`, \`_id\`, \`$btn\` | Names for variables and functions |

## Evaluate literals and expressions live

Edit \`cupPrice\` or \`cupCount\` and hit **Run** to see the expression re-evaluate instantly:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { padding: 12px 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div id="out" class="card">Computing...</div>

    <script>
      const cupPrice = 4;
      const cupCount = 3;
      const total = cupPrice * cupCount; // expression
      const cafeName = 'Roast Lab';      // string literal

      document.getElementById('out').textContent =
        cafeName + ': ' + cupCount + ' cups = $' + total;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Identifiers can **never start with a digit** (\`let 1stItem\` throws a \`SyntaxError\`) and **hyphens are forbidden** (\`first-name\` is parsed as subtraction!). Stick to letters, digits, \`_\`, or \`$\`.
[[/warn]]

[[tip]]
Follow **lower camelCase** (\`totalBill\`, \`isReady\`, \`userName\`). It is the universal naming style across JavaScript libraries and teams.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন ভ্যারিয়েবল নামটি JavaScript সিনট্যাক্স অনুযায়ী সম্পূর্ণ বৈধ?',
        questionEn: 'Which variable identifier is valid under JavaScript syntax rules?',
        explanationBn: 'নাম অক্ষর, `_` বা `$` দিয়ে শুরু হতে পারে। সংখ্যা দিয়ে শুরু (`2total`) বা হাইফেন (`user-name`) ব্যবহার করা অবৈধ।',
        explanationEn: 'Identifiers must start with a letter, `_`, or `$`, and cannot contain hyphens or match reserved keywords.',
        options: [
          { textBn: 'userTotal2', textEn: 'userTotal2', isCorrect: true },
          { textBn: '2userTotal', textEn: '2userTotal', isCorrect: false },
          { textBn: 'user-total', textEn: 'user-total', isCorrect: false },
          { textBn: 'let', textEn: 'let', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ `first-name` লিখলে ব্রাউজার সেটিকে কী হিসেবে ধরে নেয়?',
        questionEn: 'How does JavaScript interpret the expression `first-name`?',
        explanationBn: 'হাইফেন `-` হলো বিয়োগ অপারেটর, তাই JavaScript মনে করে তুমি `first` থেকে `name` বিয়োগ করতে চাইছো!',
        explanationEn: 'The hyphen `-` is the subtraction operator, so JS parses `first-name` as subtracting `name` from `first`.',
        options: [
          { textBn: 'first থেকে name বিয়োগ করার চেষ্টা', textEn: 'Subtracting `name` from `first`', isCorrect: true },
          { textBn: 'একটি বৈধ ভ্যারিয়েবল নাম', textEn: 'A single valid variable name', isCorrect: false },
          { textBn: 'একটি টেক্সট স্ট্রিং', textEn: 'A literal string value', isCorrect: false },
          { textBn: 'একটি কমেন্ট', textEn: 'A single-line comment', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 07. JS Comments
  // ────────────────────────────────────────────────────────────
  {
    slug: 'comments',
    groupKey: 'js-tutorial',
    sortOrder: 7,
    titleBn: 'JavaScript কমেন্ট (Comments)',
    titleEn: 'JS Comments',
    contentBn: `**JavaScript কমেন্ট** হলো এমন নোট যা ব্রাউজার সম্পূর্ণ এড়িয়ে চলে, কিন্তু তুমি এবং তোমার টিমের ডেভেলপাররা পড়ে বুঝতে পারে কোডটা *কেন* লেখা হয়েছে। সিঙ্গেল-লাইন কমেন্টের জন্য \`//\` এবং মাল্টি-লাইন কমেন্টের জন্য \`/* ... */\` ব্যবহার হয়।

## দুই ধরনের কমেন্ট

| ধরন | সিনট্যাক্স | কখন কাজে লাগে |
| --- | --- | --- |
| সিঙ্গেল-লাইন | \`// ছোট নোট\` | এক লাইনের ব্যাখ্যা বা সাময়িকভাবে ১ লাইন বন্ধ রাখতে |
| মাল্টি-লাইন | \`/* একাধিক লাইন */\` | ফাংশনের উদ্দেশ্য লেখা বা একসাথে অনেক লাইন ডিবাগ করতে |

## লাইভ কোডে কমেন্ট অন/অফ করে পরীক্ষা করো

নিচের \`bonus = 50;\` লাইনটির সামনের \`//\` সরিয়ে **Run** চাপো—দেখবে আউটপুট সাথে সাথে বেড়ে গেছে!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #score { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-size: 18px; }
    </style>
  </head>
  <body>
    <div id="score">স্কোর: ...</div>

    <script>
      /*
        নিচের কোড কুইজ স্কোর হিসাব করে।
        বোনাস লাইনটি আনকমেন্ট করে রান করো!
      */
      let points = 100;
      let bonus = 0;
      // bonus = 50; // এই লাইনের সামনের // সরিয়ে দেখো

      const finalScore = points + bonus;
      document.getElementById('score').textContent = 'মোট স্কোর: ' + finalScore;
    </script>
  </body>
</html>
\`\`\`

[[tip]]
কমেন্টে **"কী হচ্ছে"** তা না লিখে **"কেন হচ্ছে"** সেটা লেখো! \`x = x + 1; // x এর সাথে ১ যোগ\`—এটা সবাই দেখেই বোঝে। বরং লেখো: \`// ১-ভিত্তিক সিরিয়াল নম্বর দেখানোর জন্য ১ যোগ\`।
[[/tip]]

[[warn]]
কখনোই **\`/* ... */\`**-এর ভেতর আরেকটি **\`/* ... */\`** নেস্ট (Nested) কোরো না! প্রথম \`*/\` দেখেই কমেন্ট শেষ হয়ে যাবে এবং পরের কোডে SyntaxError আসবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript comments** let you leave human-readable notes that the engine skips completely. Use \`//\` for single-line remarks or temporarily disabling a line during debugging, and \`/* ... */\` for multi-line explanations.

## The 2 comment styles

| Style | Syntax | Best use |
| --- | --- | --- |
| Single-line | \`// short note\` | Brief explanations or toggling off one line |
| Multi-line | \`/* multi-line note */\` | Block descriptions or commenting out chunks |

## Toggle a line live with \`//\`

Remove the leading \`//\` before \`bonus = 50;\` and press **Run** to watch the score jump:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #score { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-size: 18px; }
    </style>
  </head>
  <body>
    <div id="score">Score: ...</div>

    <script>
      /*
        Calculates final quiz score.
        Uncomment the bonus line below and re-run!
      */
      let points = 100;
      let bonus = 0;
      // bonus = 50; // remove leading // to activate

      const finalScore = points + bonus;
      document.getElementById('score').textContent = 'Final score: ' + finalScore;
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Comment the **why**, not the **what**. The code already shows *what* runs—use comments to explain non-obvious rules, edge cases, or workarounds.
[[/tip]]

[[warn]]
Never nest \`/* ... */\` block comments inside each other. JavaScript closes the comment at the very first \`*/\`, leaving stray text that breaks parsing.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ এক লাইনের কমেন্ট শুরু করতে কোন চিহ্ন ব্যবহার করা হয়?',
        questionEn: 'Which syntax starts a single-line comment in JavaScript?',
        explanationBn: '`//` দিলে সেই লাইনের বাকি অংশ JavaScript ইঞ্জিন এড়িয়ে চলে।',
        explanationEn: '`//` comments out everything through the end of that single line.',
        options: [
          { textBn: '// কমেন্ট', textEn: '// comment', isCorrect: true },
          { textBn: '<!-- কমেন্ট -->', textEn: '<!-- comment -->', isCorrect: false },
          { textBn: '# কমেন্ট', textEn: '# comment', isCorrect: false },
          { textBn: '** কমেন্ট **', textEn: '** comment **', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `/* ... */` কমেন্টের ভেতরে আরেকটি `/* ... */` বসালে কী ঘটে?',
        questionEn: 'What happens if you nest one `/* ... */` comment inside another?',
        explanationBn: 'প্রথম `*/` দেখেই ব্রাউজার কমেন্টটি বন্ধ করে দেয়—ফলে বাকি অংশ কোড হিসেবে পড়তে গিয়ে SyntaxError দেয়।',
        explanationEn: 'JavaScript stops the comment at the very first `*/`, leaving the trailing text exposed and causing a syntax error.',
        options: [
          { textBn: 'প্রথম */-এই কমেন্ট বন্ধ হয়ে এরর দেখা দেয়', textEn: 'The first `*/` closes it early and triggers a syntax error', isCorrect: true },
          { textBn: 'দুটো কমেন্ট ঠিকমতো নেস্ট হয়', textEn: 'Both comments nest cleanly', isCorrect: false },
          { textBn: 'ভেতরের লেখাটি কনসোলে প্রিন্ট হয়', textEn: 'The inner text prints to the console', isCorrect: false },
          { textBn: 'কোনো সমস্যা হয় না', textEn: 'Nothing happens', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 08. JS Variables
  // ────────────────────────────────────────────────────────────
  {
    slug: 'variables',
    groupKey: 'js-tutorial',
    sortOrder: 8,
    titleBn: 'JavaScript ভ্যারিয়েবল (Variables)',
    titleEn: 'JS Variables',
    contentBn: `**JavaScript ভ্যারিয়েবল** হলো ডেটা রাখার লেবেলযুক্ত কন্টেইনার—ঠিক যেমন রান্নাঘরের বয়ামের গায়ে "চিনি" বা "চা পাতা" লেখা থাকে। আধুনিক JavaScript-এ আমরা ভ্যারিয়েবল তৈরি করি **\`const\`** (মান বদলাবে না) এবং **\`let\`** (মান পরে বদলাবে) দিয়ে।

## \`const\`, \`let\`, এবং পুরনো \`var\`

| কীওয়ার্ড | মান বদলানো যাবে? | স্কোপ | আধুনিক ব্যবহার |
| --- | --- | --- | --- |
| \`const\` | না | Block (\`{ }\`) | **ডিফল্ট পছন্দ** (সবচেয়ে নিরাপদ) |
| \`let\` | হ্যাঁ | Block (\`{ }\`) | কাউন্টার বা যে মান বদলাবে |
| \`var\` | হ্যাঁ | Function | পুরনো কোড—নতুন প্রজেক্টে এড়িয়ে চলো |

## ভ্যারিয়েবল ব্যবহার করে লাইভ প্রোফাইল কার্ড

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .profile { padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; max-width: 300px; }
    </style>
  </head>
  <body>
    <div id="profile" class="profile">লোড হচ্ছে...</div>

    <script>
      const userName = 'নাঈম';
      let lessonsDone = 7;
      lessonsDone = lessonsDone + 1; // let হওয়ায় মান বাড়ানো গেল!

      document.getElementById('profile').textContent =
        userName + ' — সম্পন্ন লেসন: ' + lessonsDone;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
কখনোই \`const\`, \`let\`, বা \`var\` ছাড়া সরাসরি \`price = 100;\` লিখো না! এটি ভুল করে একটি **Global Variable** বানিয়ে ফেলে যা অন্য ফাংশনের ডেটার সাথে সংঘর্ষ সৃষ্টি করে (এবং \`"use strict"\` মোডে সরাসরি এরর দেয়)।
[[/warn]]

[[tip]]
একটি সহজ অভ্যাস: সবসময় প্রথমে **\`const\`** দিয়ে শুরু করো। পরে যদি সত্যিই মান বদলানোর দরকার পড়ে, তখনই শুধু সেটিকে **\`let\`** বানিয়ে দাও।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript variables** are labeled containers that store values for reuse. Modern code relies on **\`const\`** for values that stay assigned once and **\`let\`** for values that change over time—leaving legacy \`var\` mostly in older tutorials and codebases.

## Choosing between \`const\`, \`let\`, and \`var\`

| Keyword | Reassignable? | Scope | Modern advice |
| --- | --- | --- | --- |
| \`const\` | No | Block (\`{ }\`) | **Default choice** |
| \`let\` | Yes | Block (\`{ }\`) | Counters and changing state |
| \`var\` | Yes | Function | Legacy — avoid in new code |

## Store and update values live

Change \`lessonsDone\` or swap \`userName\` below and hit **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .profile { padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; max-width: 300px; }
    </style>
  </head>
  <body>
    <div id="profile" class="profile">Loading...</div>

    <script>
      const userName = 'Amina';
      let lessonsDone = 7;
      lessonsDone = lessonsDone + 1; // valid because of let

      document.getElementById('profile').textContent =
        userName + ' — lessons completed: ' + lessonsDone;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Never omit the declaration keyword (writing \`score = 10;\` bare). In non-strict mode it silently leaks a **global variable**; in strict mode it throws a \`ReferenceError\`.
[[/warn]]

[[tip]]
Reach for **\`const\`** by default. Only switch a variable to **\`let\`** when you genuinely need to reassign it later.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক JavaScript কোডে কোন মানটি কখনো রি-অ্যাসাইন হবে না—তার জন্য কোন কীওয়ার্ড ব্যবহার করা উচিত?',
        questionEn: 'Which keyword should be your default choice for variables that will not be reassigned?',
        explanationBn: '`const` ব্লক-স্কোপড এবং দুর্ঘটনাবশত নতুন মান বসানো থেকে রক্ষা করে, তাই এটিই আধুনিক ডিফল্ট।',
        explanationEn: '`const` is block-scoped and guards against accidental reassignment, making it the modern default.',
        options: [
          { textBn: 'const', textEn: 'const', isCorrect: true },
          { textBn: 'var', textEn: 'var', isCorrect: false },
          { textBn: 'global', textEn: 'global', isCorrect: false },
          { textBn: 'static', textEn: 'static', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো মান ছাড়া শুধু `let age;` ডিক্লেয়ার করলে শুরুতে `age`-এর মান কী থাকে?',
        questionEn: 'What is the initial value of `let age;` when declared without an assignment?',
        explanationBn: 'কোনো মান না দিলে JavaScript নিজে থেকে ভ্যারিয়েবলের মান `undefined` সেট করে রাখে।',
        explanationEn: 'An uninitialized variable automatically holds the value `undefined` until assigned.',
        options: [
          { textBn: 'undefined', textEn: 'undefined', isCorrect: true },
          { textBn: 'null', textEn: 'null', isCorrect: false },
          { textBn: '0', textEn: '0', isCorrect: false },
          { textBn: 'false', textEn: 'false', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 09. JS Let
  // ────────────────────────────────────────────────────────────
  {
    slug: 'let',
    groupKey: 'js-tutorial',
    sortOrder: 9,
    titleBn: 'JavaScript let কীওয়ার্ড',
    titleEn: 'JS Let',
    contentBn: `**JavaScript \`let\`** দিয়ে **block-scoped** ভ্যারিয়েবল তৈরি করা হয়—মানে \`{ ... }\` সেকেন্ড ব্র্যাকেটের ভেতর যে ভ্যারিয়েবল বানাবে, সেটি শুধু সেই ব্লকের ভেতরেই বেঁচে থাকবে। একই স্কোপে \`let\` দিয়ে একই নাম দুবার ডিক্লেয়ার করা যায় না, ফলে ভুল করে আগের ডেটা মুছে যাওয়ার ভয় কমে।

## \`let\`-এর ৩টি আসল সুবিধা

- **Block Scope:** \`if\` বা \`for\` ব্লকের ভেতরের \`let x = 2;\` বাইরের \`let x = 10;\`-কে নষ্ট করে না।
- **No accidental redeclaration:** একই স্কোপে \`let name = "A"; let name = "B";\` লিখলে JavaScript সাথে সাথে এরর ধরিয়ে দেয়।
- **Safe reassignment:** কাউন্টার, স্কোর বা ইউজার ইনপুট পরিবর্তনের জন্য \`let\` একদম পারফেক্ট।

## লাইভ উদাহরণে ব্লক স্কোপ দেখো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; margin-bottom: 8px; }
    </style>
  </head>
  <body>
    <div id="inside" class="row"></div>
    <div id="outside" class="row"></div>

    <script>
      let x = 10;
      {
        let x = 99; // শুধু এই ব্লকের ভেতরেই আলাদা x!
        document.getElementById('inside').textContent = 'ব্লকের ভেতরে x = ' + x;
      }
      document.getElementById('outside').textContent = 'ব্লকের বাইরে x = ' + x;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**Temporal Dead Zone (TDZ):** \`let\` দিয়ে ডিক্লেয়ার করার লাইনের *আগেই* যদি সেই ভ্যারিয়েবলটি পড়তে চাও, তবে \`undefined\` না এসে সরাসরি **\`ReferenceError\`** আসবে! তাই সবসময় আগে ডিক্লেয়ার করো, তারপর ব্যবহার করো।
[[/warn]]

[[tip]]
উপরের কোডে দুটো \`let x\`-কে \`var x\` দিয়ে বদলে রান করে দেখো—তখন দেখবে বাইরের \`x\`-ও চুপিচুপি \`99\` হয়ে গেছে! এই কারণেই আধুনিক JS-এ \`var\` বাদ দিয়ে \`let\` ব্যবহার করা হয়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript \`let\`** declares variables confined to their enclosing \`{ ... }\` **block scope**. You can reassign a \`let\` variable freely, but you cannot redeclare the same name twice in the same scope—catching accidental overwrites right away.

## Why \`let\` replaced \`var\`

- **Block scoped:** A \`let x = 99;\` inside an \`if\` or \`{ }\` block never leaks out to overwrite an outer \`let x = 10;\`.
- **Blocks duplicate declarations:** Writing \`let score = 1; let score = 2;\` in the same scope raises an immediate \`SyntaxError\`.
- **Clean reassignment:** Ideal for loops, running totals, and toggling UI state.

## Watch block scope in action

Swap \`let\` to \`var\` below and hit **Run** to see how \`var\` leaks outside the curly braces while \`let\` stays isolated:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; margin-bottom: 8px; }
    </style>
  </head>
  <body>
    <div id="inside" class="row"></div>
    <div id="outside" class="row"></div>

    <script>
      let x = 10;
      {
        let x = 99; // separate variable scoped to this block
        document.getElementById('inside').textContent = 'Inside block x = ' + x;
      }
      document.getElementById('outside').textContent = 'Outside block x = ' + x;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**Temporal Dead Zone (TDZ):** Reading a \`let\` variable *before* its declaration line executes throws a \`ReferenceError\` instead of returning \`undefined\`. Always declare before use.
[[/warn]]

[[tip]]
Inside \`for (let i = 0; ...)\` loops, each iteration gets its own \`i\`—fixing one of the oldest callback bugs in JavaScript.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `{ let x = 99; }` ব্লকের বাইরে `let x = 10;` থাকলে ব্লকের পর `x`-এর মান কত হবে?',
        questionEn: 'If `let x = 10;` is followed by `{ let x = 99; }`, what is `x` after the block ends?',
        explanationBn: '`let` ব্লক-স্কোপড হওয়ায় ভেতরের `x = 99` শুধু `{ }` ব্লকের মধ্যেই সীমাবদ্ধ থাকে; বাইরের `x` আগের মতোই `10` থাকে।',
        explanationEn: '`let` is block-scoped, so the inner `99` shadows `x` only inside the braces; the outer `x` stays `10`.',
        options: [
          { textBn: '10', textEn: '10', isCorrect: true },
          { textBn: '99', textEn: '99', isCorrect: false },
          { textBn: 'undefined', textEn: 'undefined', isCorrect: false },
          { textBn: 'SyntaxError', textEn: 'SyntaxError', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই স্কোপে `let count = 1;` এবং পরের লাইনে আবার `let count = 2;` লিখলে কী ঘটবে?',
        questionEn: 'What happens if you write `let count = 1;` followed by `let count = 2;` in the same scope?',
        explanationBn: 'একই স্কোপে `let` দিয়ে একই নাম দ্বিতীয়বার ডিক্লেয়ার করা যায় না—JavaScript সরাসরি `SyntaxError` দেখায়।',
        explanationEn: 'Redeclaring a `let` variable inside the same scope throws a `SyntaxError`.',
        options: [
          { textBn: 'SyntaxError দেবে', textEn: 'It throws a SyntaxError', isCorrect: true },
          { textBn: 'count-এর মান চুপচাপ 2 হবে', textEn: 'count quietly updates to 2', isCorrect: false },
          { textBn: 'count-এর মান 3 হবে', textEn: 'count becomes 3', isCorrect: false },
          { textBn: 'count হয়ে যাবে undefined', textEn: 'count becomes undefined', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 10. JS Const
  // ────────────────────────────────────────────────────────────
  {
    slug: 'const',
    groupKey: 'js-tutorial',
    sortOrder: 10,
    titleBn: 'JavaScript const কীওয়ার্ড',
    titleEn: 'JS Const',
    contentBn: `**JavaScript \`const\`** দিয়ে এমন ভ্যারিয়েবল তৈরি করা হয় যাকে ডিক্লেয়ার করার সময়ই মান দিতে হয় এবং পরে নতুন কোনো মান **রি-অ্যাসাইন করা যায় না**। তবে একটি দারুণ সূক্ষ্ম বিষয়: \`const\` কোনো **অবজেক্ট বা অ্যারেকে** পুরোপুরি বরফ করে রাখে না—শুধু সেই ভ্যারিয়েবলটির রেফারেন্স লক করে, ভেতরের আইটেম বদলানো যায়!

## \`const\`-এর আসল আচরণ

| কাজ | অনুমতি আছে? | উদাহরণ |
| --- | --- | --- |
| মান রি-অ্যাসাইন করা | না (TypeError!) | \`PI = 4;\` |
| \`const\` অ্যারেতে আইটেম \`push()\` করা | হ্যাঁ! | \`tags.push('CSS');\` |
| \`const\` অবজেক্টের প্রোপার্টি বদলানো | হ্যাঁ! | \`user.role = 'admin';\` |
| মান ছাড়া \`const x;\` লেখা | না (SyntaxError!) | ডিক্লেয়ারের সময় মান দিতেই হবে |

## লাইভ উদাহরণে \`const\` অ্যারে আপডেট করো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #list { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="addBtn" type="button">JS যোগ করো</button>
    <div id="list"></div>

    <script>
      const skills = ['HTML', 'CSS'];
      const listEl = document.getElementById('list');
      listEl.textContent = 'স্কিলসমূহ: ' + skills.join(', ');

      document.getElementById('addBtn').addEventListener('click', () => {
        skills.push('JavaScript'); // অ্যারের ভেতর বদলানো সম্পূর্ণ বৈধ!
        listEl.textContent = 'স্কিলসমূহ: ' + skills.join(', ');
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`const\` মানে *"কনস্ট্যান্ট ভ্যালু"* নয়, বরং **"কনস্ট্যান্ট রেফারেন্স"**! তাই \`skills.push('JS')\` কাজ করে, কিন্তু \`skills = ['Only JS']\` লিখলেই ব্রাউজার \`TypeError: Assignment to constant variable\` ছুড়ে মারবে।
[[/warn]]

[[tip]]
সত্যিকারের ফিক্সড কনফিগারেশন মানের জন্য (\`API_TIMEOUT\`, \`TAX_RATE\`) **\`UPPER_SNAKE_CASE\`** নামকরণ ব্যবহার করো—দেখলেই বোঝা যাবে এগুলো কখনো বদলাবে না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript \`const\`** creates a block-scoped binding that must be initialized immediately and cannot be reassigned. One crucial catch trips up beginners: \`const\` locks the **reference**, *not* the contents of an object or array—so mutating items inside a \`const\` array or object is completely valid.

## What \`const\` allows vs blocks

| Action | Allowed? | Example |
| --- | --- | --- |
| Reassign variable | No (\`TypeError\`) | \`PI = 4;\` |
| Push into a \`const\` array | Yes! | \`tags.push('CSS');\` |
| Update a \`const\` object property | Yes! | \`user.role = 'admin';\` |
| Declare without value | No (\`SyntaxError\`) | \`const count;\` |

## Mutate a \`const\` array live

Click the button to push a new item into \`skills\` without ever reassigning the \`skills\` variable:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #list { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="addBtn" type="button">Push JS</button>
    <div id="list"></div>

    <script>
      const skills = ['HTML', 'CSS'];
      const listEl = document.getElementById('list');
      listEl.textContent = 'Skills: ' + skills.join(', ');

      document.getElementById('addBtn').addEventListener('click', () => {
        skills.push('JavaScript'); // mutating contents is valid!
        listEl.textContent = 'Skills: ' + skills.join(', ');
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Think of \`const\` as a **constant reference**, not a frozen value. \`skills.push('JS')\` works cleanly, while \`skills = ['JS']\` throws \`TypeError: Assignment to constant variable\`.
[[/warn]]

[[tip]]
Name truly fixed configuration constants in **\`UPPER_SNAKE_CASE\`** (\`MAX_RETRIES = 3\`) so teammates spot them immediately while reading.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`const nums = [1, 2];` লেখার পর নিচের কোন লাইনটি কোনো এরর ছাড়াই চলবে?',
        questionEn: 'After `const nums = [1, 2];`, which statement executes without throwing an error?',
        explanationBn: '`const` রেফারেন্স লক করে, কিন্তু অ্যারের ভেতরের উপাদান পরিবর্তন করা (`nums.push(3)`) সম্পূর্ণ বৈধ।',
        explanationEn: '`const` prevents reassigning `nums`, while mutating the array contents via `nums.push(3)` is completely valid.',
        options: [
          { textBn: 'nums.push(3);', textEn: 'nums.push(3);', isCorrect: true },
          { textBn: 'nums = [1, 2, 3];', textEn: 'nums = [1, 2, 3];', isCorrect: false },
          { textBn: 'const nums = [4];', textEn: 'const nums = [4];', isCorrect: false },
          { textBn: 'nums = [];', textEn: 'nums = [];', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো মান না দিয়ে শুধু `const tax;` লিখলে JavaScript কী দেখাবে?',
        questionEn: 'What happens if you declare `const tax;` without initializing it?',
        explanationBn: '`const` ভ্যারিয়েবলকে ডিক্লেয়ার করার লাইনেই মান দেওয়া বাধ্যতামূলক, নইলে `SyntaxError` আসে।',
        explanationEn: 'A `const` binding must be initialized when declared, otherwise JS throws a `SyntaxError`.',
        options: [
          { textBn: 'SyntaxError', textEn: 'SyntaxError', isCorrect: true },
          { textBn: 'undefined সেট করবে', textEn: 'It initializes `tax` to `undefined`', isCorrect: false },
          { textBn: 'null সেট করবে', textEn: 'It initializes `tax` to `null`', isCorrect: false },
          { textBn: '0 সেট করবে', textEn: 'It initializes `tax` to `0`', isCorrect: false },
        ],
      },
    ],
  },
]
