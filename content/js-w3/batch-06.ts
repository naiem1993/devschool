import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 6 (Lessons 26–30 — opens js-logic!):
 *   26. math        — JS Math
 *   27. booleans    — JS Booleans
 *   28. comparisons — JS Comparisons
 *   29. if-else     — JS If Else
 *   30. switch      — JS Switch
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_06: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 26. JS Math
  // ────────────────────────────────────────────────────────────
  {
    slug: 'math',
    groupKey: 'js-logic',
    sortOrder: 26,
    titleBn: 'JavaScript Math অবজেক্ট ও র‍্যান্ডম নম্বর',
    titleEn: 'JS Math',
    contentBn: `**JavaScript \`Math\` অবজেক্ট** তোমাকে কোনো আলাদা লাইব্রেরি ছাড়াই গাণিতিক কাজ করার বিল্ট-ইন টুল দেয়—যেমন দশমিক রাউন্ডিং (\`Math.round()\`, \`Math.floor()\`, \`Math.ceil()\`), সবচেয়ে বড় বা ছোট সংখ্যা বের করা (\`Math.max()\`, \`Math.min()\`), এবং লুডু ছক্কা বা ওটিপির জন্য র‍্যান্ডম সংখ্যা বানানো (\`Math.random()\`)।

## সবচেয়ে ব্যবহৃত \`Math\` মেথডগুলো

| মেথড / ধ্রুবক | উদাহরণ → ফলাফল | কাজ |
| --- | --- | --- |
| \`Math.round(4.5)\` | \`5\` | কাছাকাছি পূর্ণসংখ্যায় রাউন্ড করে |
| \`Math.floor(4.9)\` | \`4\` | সবসময় নিচের দিকে কাটে |
| \`Math.ceil(4.1)\` | \`5\` | সবসময় উপরের দিকে তোলে |
| \`Math.trunc(4.9)\` | \`4\` | শুধু দশমিক অংশ বাদ দেয় |
| \`Math.max(3, 9, 2)\` | \`9\` | সবচেয়ে বড় মান রিটার্ন করে |
| \`Math.random()\` | \`0\` থেকে \`0.999...\` | \`1\`-এর চেয়ে ছোট র‍্যান্ডম দশমিক |

## লাইভ লুডু ছক্কা রোলার চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-size: 16px; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="rollBtn" type="button">ছক্কা রোল করো</button>
    <div id="out">রোল করতে বাটনে ক্লিক করো!</div>

    <script>
      const out = document.getElementById('out');

      function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      document.getElementById('rollBtn').addEventListener('click', () => {
        const dice = randomInt(1, 6);
        const price = 149.4;
        out.innerHTML =
          'ছক্কার মান: <strong>' + dice + '</strong><br>' +
          'Math.floor(149.4) = ' + Math.floor(price) + '<br>' +
          'Math.ceil(149.4) = ' + Math.ceil(price) + '<br>' +
          'Math.max(12, 47, 29) = ' + Math.max(12, 47, 29);
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
যেকোনো রেঞ্জ \`min\` থেকে \`max\` (উভয়ই অন্তর্ভুক্ত) পর্যন্ত পূর্ণসংখ্যা র‍্যান্ডম পেতে এই সূত্রটি মুখস্থ রাখো: \`Math.floor(Math.random() * (max - min + 1)) + min\`।
[[/tip]]

[[warn]]
\`Math\` কোনো কনস্ট্রাক্টর নয়—\`new Math()\` লিখলে **TypeError** হবে! সরাসরি \`Math.floor(...)\` বা \`Math.PI\` ব্যবহার করো। আর সিকিউরিটি পাসওয়ার্ড বা আসল পেমেন্ট OTP-এর জন্য \`Math.random()\` নিরাপদ নয়; সেখানে \`crypto.getRandomValues()\` লাগে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The built-in **JavaScript \`Math\` object** gives you ready-made constants and functions for rounding (\`Math.round()\`, \`Math.floor()\`, \`Math.ceil()\`), finding extremes (\`Math.max()\`, \`Math.min()\`), and generating random numbers (\`Math.random()\`) without creating an instance or importing packages.

## Core \`Math\` methods at a glance

| Method | Example → Result | Purpose |
| --- | --- | --- |
| \`Math.round(4.5)\` | \`5\` | Rounds to nearest integer |
| \`Math.floor(4.9)\` | \`4\` | Always rounds down |
| \`Math.ceil(4.1)\` | \`5\` | Always rounds up |
| \`Math.trunc(4.9)\` | \`4\` | Drops decimal digits (toward zero) |
| \`Math.max(3, 9, 2)\` | \`9\` | Returns largest argument |
| \`Math.random()\` | \`0\` up to \`< 1\` | Pseudo-random decimal |

## Roll a live 6-sided die with \`Math.random()\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-size: 16px; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="rollBtn" type="button">Roll Die</button>
    <div id="out">Click to roll!</div>

    <script>
      const out = document.getElementById('out');

      function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      document.getElementById('rollBtn').addEventListener('click', () => {
        const dice = randomInt(1, 6);
        const price = 149.4;
        out.innerHTML =
          'Die roll: <strong>' + dice + '</strong><br>' +
          'Math.floor(149.4) = ' + Math.floor(price) + '<br>' +
          'Math.ceil(149.4) = ' + Math.ceil(price) + '<br>' +
          'Math.max(12, 47, 29) = ' + Math.max(12, 47, 29);
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
To pick an inclusive random integer between \`min\` and \`max\`, use \`Math.floor(Math.random() * (max - min + 1)) + min\`.
[[/tip]]

[[warn]]
Never call \`new Math()\`—\`Math\` is a static namespace object, not a constructor. Also keep \`Math.random()\` for UI/games only; use \`crypto.getRandomValues()\` for security tokens or real OTP codes.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '১ থেকে ১০ (উভয়ই অন্তর্ভুক্ত) পর্যন্ত একটি র‍্যান্ডম পূর্ণসংখ্যা পেতে কোন এক্সপ্রেশনটি সঠিক?',
        questionEn: 'Which expression returns a random integer from `1` through `10` (inclusive)?',
        explanationBn: '`Math.random() * 10` দেয় `0` থেকে `9.999...`, `Math.floor()` করলে হয় `0..9`, এবং শেষে `+ 1` যোগ করলে `1..10` পাওয়া যায়।',
        explanationEn: '`Math.floor(Math.random() * 10)` yields integers `0` through `9`; adding `1` shifts the range to `1` through `10`.',
        options: [
          { textBn: 'Math.floor(Math.random() * 10) + 1', textEn: 'Math.floor(Math.random() * 10) + 1', isCorrect: true },
          { textBn: 'Math.round(Math.random() * 10)', textEn: 'Math.round(Math.random() * 10)', isCorrect: false },
          { textBn: 'Math.floor(Math.random() * 9) + 1', textEn: 'Math.floor(Math.random() * 9) + 1', isCorrect: false },
          { textBn: 'Math.random(1, 10)', textEn: 'Math.random(1, 10)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`Math.ceil(-3.2)`-এর ফলাফল কত হবে?',
        questionEn: 'What does `Math.ceil(-3.2)` return?',
        explanationBn: '`Math.ceil()` সবসময় বড় পূর্ণসংখ্যার (ধনাত্মক দিক) দিকে রাউন্ড করে। ঋণাত্মক `-3.2`-এর চেয়ে বড় কাছাকাছি পূর্ণসংখ্যা হলো `-3`।',
        explanationEn: '`Math.ceil()` rounds upward toward `+Infinity`, and `-3` is greater than `-3.2`.',
        options: [
          { textBn: '-3', textEn: '`-3`', isCorrect: true },
          { textBn: '-4', textEn: '`-4`', isCorrect: false },
          { textBn: '3', textEn: '`3`', isCorrect: false },
          { textBn: '-3.0', textEn: '`-3.5`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 27. JS Booleans
  // ────────────────────────────────────────────────────────────
  {
    slug: 'booleans',
    groupKey: 'js-logic',
    sortOrder: 27,
    titleBn: 'JavaScript বুলিয়ান ও Truthy/Falsy মান',
    titleEn: 'JS Booleans',
    contentBn: `**JavaScript বুলিয়ান** ডেটা টাইপের মান কেবল দুটি—**\`true\`** অথবা **\`false\`**। যেকোনো সিদ্ধান্ত, ফর্ম ভ্যালিডেশন, লগইন চেক বা বাটন টগলের পেছনে বুলিয়ান মান কাজ করে। পাশাপাশি JavaScript-এ যেকোনো মানকে শর্তের মধ্যে দিলে সেটি **truthy** অথবা **falsy** হিসেবে বিবেচিত হয়।

## JavaScript-এর মাত্র ৮টি Falsy মান

JavaScript-এ নিচের মানগুলো ছাড়া **বাকি সব কিছুই truthy**!

- \`false\`, \`0\`, \`-0\`, \`0n\` (BigInt শূন্য)
- \`""\` (খালি স্ট্রিং)
- \`null\`, \`undefined\`, \`NaN\`

বিস্ময়কর কিন্তু সত্য: \`"0"\`, \`"false"\`, খালি অ্যারে \`[]\`, এবং খালি অবজেক্ট \`{}\`—এগুলো সবই **truthy**!

## লাইভ Truthy / Falsy পরীক্ষক চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
      .t { color: #4ade80; font-weight: bold; }
      .f { color: #f87171; font-weight: bold; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const samples = [
        ['""', ''],
        ['"0"', '0'],
        ['0', 0],
        ['42', 42],
        ['[]', []],
        ['{}', {}],
        ['null', null],
        ['undefined', undefined],
        ['NaN', NaN],
      ];

      document.getElementById('out').innerHTML = samples
        .map(([label, val]) => {
          const ok = Boolean(val);
          const cls = ok ? 't' : 'f';
          return label + ' -> <span class="' + cls + '">' + ok + '</span>';
        })
        .join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[tip]]
যেকোনো মানের বুলিয়ান রূপ দ্রুত দেখতে \`Boolean(value)\` অথবা ডাবল-নট \`!!value\` ব্যবহার করা যায়। যেমন: \`if (items.length)\` স্পষ্ট করে চেক করে অ্যারেতে অন্তত একটি আইটেম আছে কি না।
[[/tip]]

[[warn]]
খালি অ্যারে চেক করতে \`if (items)\` লিখলে **সবসময় \`true\`** হবে, কারণ \`[]\` নিজেই truthy! খালি কি না জানতে সবসময় \`items.length === 0\` চেক করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript booleans** hold one of just two values—**\`true\`** or **\`false\`**—and drive every login check, form validator, filter, and toggle. When any non-boolean value lands inside an \`if\` condition, JavaScript coerces it to either **truthy** or **falsy**.

## The only falsy values in JavaScript

Everything outside this short list evaluates to **truthy**:

- \`false\`, \`0\`, \`-0\`, \`0n\`
- \`""\` (empty string)
- \`null\`, \`undefined\`, \`NaN\`

Watch out: non-empty strings like \`"0"\` and \`"false"\`, plus empty arrays \`[]\` and empty objects \`{}\`, are all **truthy**.

## Test truthy vs falsy values live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
      .t { color: #4ade80; font-weight: bold; }
      .f { color: #f87171; font-weight: bold; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const samples = [
        ['""', ''],
        ['"0"', '0'],
        ['0', 0],
        ['42', 42],
        ['[]', []],
        ['{}', {}],
        ['null', null],
        ['undefined', undefined],
        ['NaN', NaN],
      ];

      document.getElementById('out').innerHTML = samples
        .map(([label, val]) => {
          const ok = Boolean(val);
          const cls = ok ? 't' : 'f';
          return label + ' -> <span class="' + cls + '">' + ok + '</span>';
        })
        .join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Call \`Boolean(value)\` (or use \`!!value\`) when you need an explicit boolean conversion—for example, passing a flag to a UI component.
[[/tip]]

[[warn]]
Never test if an array is empty with \`if (items)\`—an empty array \`[]\` is **truthy**! Check \`items.length > 0\` or \`items.length === 0\` instead.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন মানটি JavaScript-এ **truthy** (সত্য)?',
        questionEn: 'Which of these values is **truthy** in JavaScript?',
        explanationBn: 'খালি স্ট্রিং `""`, `0`, এবং `NaN`—সবগুলোই falsy। কিন্তু খালি অ্যারে `[]` একটি অবজেক্ট, তাই এটি সবসময় truthy।',
        explanationEn: '`""`, `0`, and `NaN` are falsy. An empty array `[]` is an object reference and therefore always truthy.',
        options: [
          { textBn: '[] (খালি অ্যারে)', textEn: '`[]` (empty array)', isCorrect: true },
          { textBn: '"" (খালি স্ট্রিং)', textEn: '`""` (empty string)', isCorrect: false },
          { textBn: '0', textEn: '`0`', isCorrect: false },
          { textBn: 'NaN', textEn: '`NaN`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`Boolean("false")`-এর মান কী হবে?',
        questionEn: 'What does `Boolean("false")` return?',
        explanationBn: '`"false"` একটি অ-খালি স্ট্রিং (এর ভেতর ৫টি অক্ষর আছে), তাই এর অর্থ যাই হোক না কেন এটি **true** রিটার্ন করে।',
        explanationEn: '`"false"` is a non-empty string, so JavaScript treats it as truthy and returns `true`.',
        options: [
          { textBn: 'true', textEn: '`true`', isCorrect: true },
          { textBn: 'false', textEn: '`false`', isCorrect: false },
          { textBn: 'undefined', textEn: '`undefined`', isCorrect: false },
          { textBn: 'SyntaxError', textEn: 'SyntaxError', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 28. JS Comparisons
  // ────────────────────────────────────────────────────────────
  {
    slug: 'comparisons',
    groupKey: 'js-logic',
    sortOrder: 28,
    titleBn: 'JavaScript তুলনা ও লজিক্যাল অপারেটর (Comparisons)',
    titleEn: 'JS Comparisons',
    contentBn: `**JavaScript তুলনা (Comparison) অপারেটর** দুটি মানের সম্পর্ক পরীক্ষা করে \`true\` বা \`false\` রিটার্ন করে। এর সাথে লজিক্যাল অপারেটর \`&&\` (AND), \`||\` (OR), \`!\` (NOT) এবং আধুনিক \`??\` (nullish coalescing) মিলিয়ে শক্তিশালী শর্ত তৈরি করা হয়।

## \`==\` বনাম \`===\` এবং আধুনিক শর্টকাট

| অপারেটর | উদাহরণ | ফলাফল | নোট |
| --- | --- | --- | --- |
| \`===\` | \`5 === "5"\` | \`false\` | মান ও টাইপ দুটোই চেক করে (সবসময় ব্যবহার করো!) |
| \`==\` | \`5 == "5"\` | \`true\` | গোপনে টাইপ বদলায় (বাগ তৈরি করতে পারে) |
| \`!==\` | \`5 !== "5"\` | \`true\` | strict অসমানতা |
| \`&&\` | \`age >= 18 && hasId\` | দুটোই সত্য হলে \`true\` | লজিক্যাল AND |
| \`||\` | \`isAdmin || isEditor\` | যেকোনোটি সত্য হলে \`true\` | লজিক্যাল OR |
| \`??\` | \`0 ?? 10\` | \`0\` | শুধু \`null\` বা \`undefined\` হলে fallback নেয় |

## লাইভ তুলনা ও টার্নারি (\`?\`) ডেমো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const count = 0;
      const age = 20;
      const badge = age >= 18 ? 'প্রাপ্তবয়স্ক' : 'নাবালক';

      document.getElementById('out').innerHTML =
        '5 == "5"  -> ' + (5 == '5') + '<br>' +
        '5 === "5" -> ' + (5 === '5') + '<br>' +
        '0 || 10   -> ' + (count || 10) + ' (0 কে falsy ধরে!)<br>' +
        '0 ?? 10   -> ' + (count ?? 10) + ' (0 নিরাপদ রাখে!)<br>' +
        'age >= 18 -> ' + badge;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
ডিফল্ট মান দিতে \`count || 10\` লিখলে \`count\` যদি সত্যিই \`0\` হয়, তবুও সেটি \`10\` হয়ে যাবে! সংখ্যা বা \`""\` বাঁচাতে চাইলে \`||\`-এর বদলে **\`??\` (nullish coalescing)** ব্যবহার করো।
[[/warn]]

[[tip]]
সব প্রজেক্টে ডিফল্টভাবে **\`===\`** এবং **\`!==\`** ব্যবহার করো। তাহলে \`"" == 0\` (\`true\`) বা \`false == "0"\` (\`true\`) এর মতো অদ্ভুত বাগ থেকে সবসময় বেঁচে থাকবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript comparison operators** evaluate relationships between two values and return a boolean (\`true\` or \`false\`). Combined with logical operators (\`&&\`, \`||\`, \`!\`) and nullish coalescing (\`??\`), they power every condition in your application.

## Strict equality vs loose equality & logical operators

| Operator | Example | Result | Why it matters |
| --- | --- | --- | --- |
| \`===\` | \`5 === "5"\` | \`false\` | Checks value **and** type (default choice) |
| \`==\` | \`5 == "5"\` | \`true\` | Silently coerces types (error-prone) |
| \`!==\` | \`5 !== "5"\` | \`true\` | Strict inequality |
| \`&&\` | \`age >= 18 && hasId\` | \`true\` if both hold | Logical AND |
| \`||\` | \`isAdmin || isEditor\` | \`true\` if either holds | Logical OR |
| \`??\` | \`0 ?? 10\` | \`0\` | Falls back only on \`null\` / \`undefined\` |

## Compare \`==\`, \`===\`, \`||\`, and \`??\` live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const count = 0;
      const age = 20;
      const badge = age >= 18 ? 'Adult' : 'Minor';

      document.getElementById('out').innerHTML =
        '5 == "5"  -> ' + (5 == '5') + '<br>' +
        '5 === "5" -> ' + (5 === '5') + '<br>' +
        '0 || 10   -> ' + (count || 10) + ' (overwrites 0!)<br>' +
        '0 ?? 10   -> ' + (count ?? 10) + ' (preserves 0!)<br>' +
        'age >= 18 -> ' + badge;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Using \`count || 10\` for defaults silently replaces a valid \`0\` (or \`""\`) with \`10\`. Reach for **\`??\`** whenever \`0\`, \`false\`, or \`""\` are legitimate values.
[[/warn]]

[[tip]]
Always default to **\`===\`** and **\`!==\`** so quirky loose coercions like \`"" == 0\` (\`true\`) never sneak bugs into production code.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`0 ?? 25` এবং `0 || 25`-এর ফলাফল যথাক্রমে কী হবে?',
        questionEn: 'What do `0 ?? 25` and `0 || 25` evaluate to, respectively?',
        explanationBn: '`??` কেবল `null` বা `undefined` দেখলেই ডানপাশের মান নেয়, তাই `0 ?? 25` হয় `0`। কিন্তু `||` যেকোনো falsy মান বাদ দেয়, তাই `0 || 25` হয় `25`।',
        explanationEn: '`??` only falls back on `null` or `undefined` (so `0` stays `0`), while `||` treats `0` as falsy and returns `25`.',
        options: [
          { textBn: '0 এবং 25', textEn: '`0` and `25`', isCorrect: true },
          { textBn: '25 এবং 25', textEn: '`25` and `25`', isCorrect: false },
          { textBn: '0 এবং 0', textEn: '`0` and `0`', isCorrect: false },
          { textBn: '25 এবং 0', textEn: '`25` and `0`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মান ও ডেটা টাইপ দুটোই এক কি না নিশ্চিত করতে কোন অপারেটর ব্যবহার করা উচিত?',
        questionEn: 'Which operator checks that two values match in both value AND type?',
        explanationBn: 'Strict equality অপারেটর `===` কোনো ধরনের স্বয়ংক্রিয় টাইপ পরিবর্তন না করেই মান ও টাইপ যাচাই করে।',
        explanationEn: 'Strict equality (`===`) compares without coercing types.',
        options: [
          { textBn: '===', textEn: '`===`', isCorrect: true },
          { textBn: '==', textEn: '`==`', isCorrect: false },
          { textBn: '=', textEn: '`=`', isCorrect: false },
          { textBn: '!=', textEn: '`!=`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 29. JS If Else
  // ────────────────────────────────────────────────────────────
  {
    slug: 'if-else',
    groupKey: 'js-logic',
    sortOrder: 29,
    titleBn: 'JavaScript If, Else ও Else If শর্ত',
    titleEn: 'JS If Else',
    contentBn: `**JavaScript \`if / else\`** স্টেটমেন্ট দিয়ে শর্ত অনুযায়ী আলাদা আলাদা কোড চালানো যায়। একাধিক ধাপ চেক করতে \`else if\` ব্যবহার করা হয়, আর প্রথম যে শর্তটি \`true\` হয় কেবল সেই ব্লকটিই চলে—বাকিগুলো স্কিপ করে!

## শর্তের ক্রম কেন গুরুত্বপূর্ণ?

মনে করো একটি গ্রেড ক্যালকুলেটরে \`score = 88\` আছে। তুমি যদি প্রথমে \`score >= 50\` চেক করো, তাহলে শুরুতেই সেটি ম্যাচ করে **"C"** দেখিয়ে দেবে এবং \`score >= 80\` পর্যন্ত পৌঁছাবেই না! তাই **সবসময় সবচেয়ে কঠোর বা বড় শর্তটি সবার উপরে** লেখো।

## লাইভ গ্রেড ক্যালকুলেটর চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 90px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="score" type="number" value="84" min="0" max="100" />
    <button id="checkBtn" type="button">গ্রেড দেখাও</button>
    <div id="out">নম্বর লিখে বাটনে ক্লিক করো।</div>

    <script>
      document.getElementById('checkBtn').addEventListener('click', () => {
        const score = Number(document.getElementById('score').value);
        const out = document.getElementById('out');

        if (score < 0 || score > 100 || Number.isNaN(score)) {
          out.textContent = 'দয়া করে ০ থেকে ১০০-এর মধ্যে নম্বর দাও।';
        } else if (score >= 80) {
          out.textContent = 'দারুণ! গ্রেড: A+';
        } else if (score >= 60) {
          out.textContent = 'ভালো হয়েছে! গ্রেড: A';
        } else if (score >= 40) {
          out.textContent = 'পাস করেছো! গ্রেড: B';
        } else {
          out.textContent = 'আরও চেষ্টা করো — অকৃতকার্য।';
        }
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
ফাংশনের ভেতরে নেস্টেড \`if / else\` গভীর না করে **early return (guard clause)** ব্যবহার করো: শুরুতেই অবৈধ ইনপুট হলে \`if (!user) return;\` লিখে বেরিয়ে আসো। এতে কোড অনেক পরিষ্কার থাকে!
[[/tip]]

[[warn]]
শর্তে তুলনা \`===\`-এর বদলে ভুল করে অ্যাসাইনমেন্ট \`=\` লিখে ফেললে (\`if (x = 5)\`) সেটি \`x\`-এর মান বদলে \`5\` করে দেবে এবং শর্ত সবসময় সত্য হবে!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript \`if\`, \`else if\`, and \`else\`** statements let your program take different paths based on conditions. JavaScript checks each branch from top to bottom and runs **only the first block** whose condition evaluates to \`true\`.

## Why branch order matters

Imagine grading \`score = 88\`. If you test \`score >= 50\` before \`score >= 80\`, the first branch matches immediately and returns the lower grade—your \`>= 80\` branch never runs. Always place the **narrowest or highest threshold first**.

## Try a live grade calculator

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 90px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 8px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="score" type="number" value="84" min="0" max="100" />
    <button id="checkBtn" type="button">Check Grade</button>
    <div id="out">Enter a score and click Check Grade.</div>

    <script>
      document.getElementById('checkBtn').addEventListener('click', () => {
        const score = Number(document.getElementById('score').value);
        const out = document.getElementById('out');

        if (score < 0 || score > 100 || Number.isNaN(score)) {
          out.textContent = 'Please enter a score between 0 and 100.';
        } else if (score >= 90) {
          out.textContent = 'Excellent! Grade: A';
        } else if (score >= 80) {
          out.textContent = 'Great job! Grade: B';
        } else if (score >= 60) {
          out.textContent = 'Passed! Grade: C';
        } else {
          out.textContent = 'Needs practice — Grade: F';
        }
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Keep functions flat with **guard clauses** (early returns): handle invalid cases right at the top (\`if (!user) return;\`) instead of nesting three levels of \`if / else\`.
[[/tip]]

[[warn]]
Watch out for writing single \`=\` instead of \`===\` inside a condition (\`if (x = 5)\`)—that assigns \`5\` to \`x\` and evaluates truthy every single time.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যদি `score = 85` হয় এবং কোডে প্রথমে `if (score >= 50)` ও পরে `else if (score >= 80)` থাকে, কোন ব্লকটি চলবে?',
        questionEn: 'If `score = 85`, and `if (score >= 50)` comes before `else if (score >= 80)`, which branch runs?',
        explanationBn: '`if / else if` উপর থেকে নিচে চেক করে এবং প্রথম যে শর্তটি সত্য হয় সেটি চালিয়েই বেরিয়ে যায়। তাই `score >= 50` চলবে।',
        explanationEn: 'JavaScript stops at the first matching condition, so the `score >= 50` branch runs and `else if (score >= 80)` is skipped.',
        options: [
          { textBn: 'শুধু `score >= 50` ব্লকটি', textEn: 'Only the `score >= 50` branch', isCorrect: true },
          { textBn: 'শুধু `score >= 80` ব্লকটি', textEn: 'Only the `score >= 80` branch', isCorrect: false },
          { textBn: 'দুটো ব্লকই পরপর চলবে', textEn: 'Both branches run in order', isCorrect: false },
          { textBn: 'কোনোটাই চলবে না', textEn: 'Neither branch runs', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন লাইনটিতে একটি শর্তগত ভুল (bug) আছে?',
        questionEn: 'Which line contains a classic conditional bug?',
        explanationBn: '`if (role = "admin")` তুলনা না করে `role`-এর মান বদলে `"admin"` বানিয়ে দেয়, ফলে শর্তটি সবসময় সত্য হয়ে যায়।',
        explanationEn: '`if (role = "admin")` assigns instead of comparing, making the condition always truthy.',
        options: [
          { textBn: 'if (role = "admin") { ... }', textEn: 'if (role = "admin") { ... }', isCorrect: true },
          { textBn: 'if (role === "admin") { ... }', textEn: 'if (role === "admin") { ... }', isCorrect: false },
          { textBn: 'if (role !== "guest") { ... }', textEn: 'if (role !== "guest") { ... }', isCorrect: false },
          { textBn: 'if (!isBanned) { ... }', textEn: 'if (!isBanned) { ... }', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 30. JS Switch
  // ────────────────────────────────────────────────────────────
  {
    slug: 'switch',
    groupKey: 'js-logic',
    sortOrder: 30,
    titleBn: 'JavaScript Switch স্টেটমেন্ট',
    titleEn: 'JS Switch',
    contentBn: `**JavaScript \`switch\`** স্টেটমেন্ট একটি মাত্র মানকে অনেকগুলো নির্দিষ্ট \`case\`-এর সাথে **strict comparison (\`===\`)** দিয়ে মিলিয়ে দেখে। বারবার লম্বা \`else if (role === ...)\` লেখার চেয়ে \`switch\` অনেক পরিচ্ছন্ন ও পড়তে সহজ।

## তিনটি জরুরি নিয়ম

1. প্রতিটি \`case\`-এর শেষে **\`break;\`** দাও—না হলে নিচের \`case\`-গুলোও অকারণে চলে যাবে (**fall-through**)।
2. কোনো \`case\` না মিললে **\`default:\`** ব্লক চলে।
3. একাধিক মানের কাজ এক হলে ইচ্ছাকৃতভাবে \`case\` একসাথে গ্রুপ করা যায় (যেমন শনি ও শুক্রবার দুটোই \`Weekend\`)।

## লাইভ ডে স্ট্যাটাস সুইচ চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      select { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <label for="day">বার বেছে নাও: </label>
    <select id="day">
      <option value="friday">শুক্রবার</option>
      <option value="saturday">শনিবার</option>
      <option value="sunday">রবিবার</option>
      <option value="monday">সোমবার</option>
      <option value="unknown">অন্য দিন</option>
    </select>
    <div id="out"></div>

    <script>
      const sel = document.getElementById('day');
      const out = document.getElementById('out');

      function updateMessage() {
        let msg = '';
        switch (sel.value) {
          case 'friday':
          case 'saturday':
            msg = 'আজ ছুটির দিন! রিলাক্স করো বা সাইড প্রজেক্ট বানাও।';
            break;
          case 'sunday':
            msg = 'সপ্তাহের শুরু — হালকা প্ল্যান করে নাও।';
            break;
          case 'monday':
            msg = 'কাজের ফুল স্পিড দিন!';
            break;
          default:
            msg = 'সাধারণ একটি কর্মদিবস।';
        }
        out.textContent = msg;
      }

      sel.addEventListener('change', updateMessage);
      updateMessage();
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`break;\` দিতে ভুলে গেলে একটি \`case\` ম্যাচ করার পরের লাইনগুলোও চলতে থাকবে (যাকে fall-through বলে) এবং \`default\` পর্যন্ত ওভাররাইট হয়ে যেতে পারে!
[[/warn]]

[[tip]]
\`switch\` ভেতরে \`===\` ব্যবহার করে—তাই \`case '1':\` কখনো সংখ্যা \`1\`-এর সাথে মিলবে না। আর যদি প্রতিটি কেস শুধু একটি মান রিটার্ন করে, তবে অবজেক্ট লুকআপ (\`const labels = { friday: 'ছুটি' }\`) আরও সংক্ষিপ্ত বিকল্প!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **JavaScript \`switch\` statement** compares one expression against multiple \`case\` clauses using strict equality (\`===\`). When you're matching a single variable against a list of exact values, \`switch\` reads much cleaner than a tall stack of \`else if\` blocks.

## Three rules to remember

1. End each \`case\` with **\`break;\`** (or \`return\`) so execution doesn't fall through into the next case.
2. Add a **\`default:\`** branch to catch unexpected values safely.
3. Stack two \`case\` labels together intentionally when they share the exact same behavior (like weekend days).

## Try a live day picker powered by \`switch\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      select { padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <label for="day">Pick a day: </label>
    <select id="day">
      <option value="saturday">Saturday</option>
      <option value="sunday">Sunday</option>
      <option value="monday">Monday</option>
      <option value="wednesday">Wednesday</option>
    </select>
    <div id="out"></div>

    <script>
      const sel = document.getElementById('day');
      const out = document.getElementById('out');

      function updateMessage() {
        let msg = '';
        switch (sel.value) {
          case 'saturday':
          case 'sunday':
            msg = 'Weekend mode! Time to recharge or build a side project.';
            break;
          case 'monday':
            msg = 'Fresh week — tackle your top priority first.';
            break;
          default:
            msg = 'Mid-week steady progress.';
        }
        out.textContent = msg;
      }

      sel.addEventListener('change', updateMessage);
      updateMessage();
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Forgetting \`break;\` triggers **fall-through**: JavaScript keeps executing every subsequent \`case\` body (even non-matching ones) until it hits a \`break;\` or exits the \`switch\`.
[[/warn]]

[[tip]]
Because \`switch\` matches with \`===\`, \`case "1":\` will **not** match the number \`1\`. For simple key-to-value mapping, an object lookup (\`const labels = { mon: 'Monday' }\`) is often even cleaner.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `case`-এর শেষে `break;` দিতে ভুলে গেলে কী হয়?',
        questionEn: 'What happens if you omit `break;` at the end of a matching `case` block?',
        explanationBn: 'একে fall-through বলে—ম্যাচ করা `case`-এর পরের `case` ব্লকগুলোও না থেমে পরপর চলতে থাকে যতক্ষণ না `break;` বা `switch`-এর শেষ আসে।',
        explanationEn: 'Execution falls through into the following `case` blocks until it hits a `break;`, `return`, or the end of the `switch`.',
        options: [
          { textBn: 'পরের `case` ব্লকগুলোও পরপর চলতে থাকে (fall-through)', textEn: 'Execution falls through into subsequent `case` blocks', isCorrect: true },
          { textBn: 'JavaScript একটি SyntaxError দেখায়', textEn: 'JavaScript throws a SyntaxError', isCorrect: false },
          { textBn: 'স্বয়ংক্রিয়ভাবে `default` ব্লকটি স্কিপ হয়ে বেরিয়ে যায়', textEn: 'It automatically exits before the next `case`', isCorrect: false },
          { textBn: 'ব্রাউজার পেজটি রিফ্রেশ করে দেয়', textEn: 'It restarts the `switch` from the top', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`switch (val)` ভেতরে `val` ও `case` মানের তুলনা কীভাবে করা হয়?',
        questionEn: 'Which comparison does a `switch` statement use to match `case` values?',
        explanationBn: '`switch` সবসময় strict equality (`===`) ব্যবহার করে, তাই মান ও ডেটা টাইপ দুটোই মিলতে হয়।',
        explanationEn: '`switch` always uses strict equality (`===`), so both value and type must match.',
        options: [
          { textBn: 'Strict equality (`===`)', textEn: 'Strict equality (`===`)', isCorrect: true },
          { textBn: 'Loose equality (`==`)', textEn: 'Loose equality (`==`)', isCorrect: false },
          { textBn: 'রেগুলার এক্সপ্রেশন দিয়ে', textEn: 'Case-insensitive regex matching', isCorrect: false },
          { textBn: 'শুধু স্ট্রিংয়ে কনভার্ট করে', textEn: 'String coercion before comparing', isCorrect: false },
        ],
      },
    ],
  },
]
