import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 7 (Lessons 31–35 — completes js-logic!):
 *   31. loop-for   — JS For Loop
 *   32. loop-while — JS While Loop
 *   33. break      — JS Break & Continue
 *   34. scope      — JS Scope
 *   35. hoisting   — JS Hoisting
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_07: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 31. JS For Loop
  // ────────────────────────────────────────────────────────────
  {
    slug: 'loop-for',
    groupKey: 'js-logic',
    sortOrder: 31,
    titleBn: 'JavaScript For, For-Of ও For-In লুপ',
    titleEn: 'JS For Loop',
    contentBn: `**JavaScript \`for\` লুপ** একই কোড নির্দিষ্ট সংখ্যকবার চালানোর জন্য ব্যবহার করা হয়। আধুনিক প্রজেক্টে তিনটি রূপ সবচেয়ে কাজে লাগে—সাধারণ ইনডেক্সড **\`for\`**, অ্যারের মান সরাসরি পড়ার **\`for...of\`**, এবং অবজেক্টের চাবি (key) ঘোরার **\`for...in\`**।

## কোন লুপ কখন ব্যবহার করবে?

| লুপের ধরন | সেরা ব্যবহার | কী দেয় |
| --- | --- | --- |
| \`for (let i = 0; i < n; i++)\` | নির্দিষ্ট কাউন্ট, পেছন দিক থেকে ঘোরা, ইনডেক্স লাগলে | ইনডেক্স সংখ্যা \`i\` |
| \`for (const item of arr)\` | অ্যারে বা স্ট্রিংয়ের প্রতিটি মান পড়া | সরাসরি উপাদান \`item\` |
| \`for (const key in obj)\` | অবজেক্টের প্রোপার্টি নাম (key) ঘোরা | প্রোপার্টির নাম \`key\` |

## লাইভ নামতা জেনারেটর চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 70px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <label for="num">সংখ্যা: </label>
    <input id="num" type="number" value="7" min="1" max="20" />
    <button id="goBtn" type="button">নামতা বানাও</button>
    <div id="out"></div>

    <script>
      const out = document.getElementById('out');

      function renderTable() {
        const n = Number(document.getElementById('num').value) || 1;
        const lines = [];
        for (let i = 1; i <= 5; i++) {
          lines.push(n + ' × ' + i + ' = ' + (n * i));
        }
        out.innerHTML = lines.join('<br>');
      }

      document.getElementById('goBtn').addEventListener('click', renderTable);
      renderTable();
    </script>
  </body>
</html>
\`\`\`

[[tip]]
অ্যারের জন্য \`for...in\` নয়, সবসময় **\`for...of\`** (অথবা \`.forEach()\`/\`.map()\`) ব্যবহার করো—কারণ \`for...in\` ইনডেক্সকে স্ট্রিং হিসেবে দেয় এবং অবজেক্টের প্রোটোটাইপ প্রোপার্টিও ধরে ফেলতে পারে।
[[/tip]]

[[warn]]
লুপের শর্ত কখনো ভুল করে \`i <= arr.length\` লিখো না! শেষ ইনডেক্স হলো \`arr.length - 1\`, তাই \`< arr.length\` না লিখলে শেষ ধাপে \`undefined\` চলে আসবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **JavaScript \`for\` loop** repeats a block of code a predictable number of times. In everyday code you'll switch between three clean forms: classic **\`for\`** (when you need a counter or reverse order), **\`for...of\`** (for array or string values), and **\`for...in\`** (for object property keys).

## Choosing the right \`for\` loop

| Loop | Best for | Gives you |
| --- | --- | --- |
| \`for (let i = 0; i < n; i++)\` | Counting, stepping by 2, reversing | Numeric index \`i\` |
| \`for (const item of arr)\` | Iterating arrays or strings cleanly | Each value \`item\` |
| \`for (const key in obj)\` | Iterating plain object keys | Property name \`key\` |

## Run a live multiplication table generator

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 70px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 14px; margin-left: 6px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <label for="num">Number: </label>
    <input id="num" type="number" value="7" min="1" max="20" />
    <button id="goBtn" type="button">Generate</button>
    <div id="out"></div>

    <script>
      const out = document.getElementById('out');

      function renderTable() {
        const n = Number(document.getElementById('num').value) || 1;
        const lines = [];
        for (let i = 1; i <= 5; i++) {
          lines.push(n + ' × ' + i + ' = ' + (n * i));
        }
        out.innerHTML = lines.join('<br>');
      }

      document.getElementById('goBtn').addEventListener('click', renderTable);
      renderTable();
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Prefer **\`for...of\`** over \`for...in\` for arrays—\`for...of\` gives values directly, whereas \`for...in\` yields string keys and can pick up inherited properties.
[[/tip]]

[[warn]]
Watch for off-by-one bugs: writing \`i <= arr.length\` reads past the end of the array and produces \`undefined\` on the final iteration. Always use \`i < arr.length\`.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি অ্যারে `colors = ["red", "green", "blue"]`-এর প্রতিটি মান সরাসরি পেতে কোন লুপটি সবচেয়ে পরিচ্ছন্ন?',
        questionEn: 'Which loop cleanly iterates over the **values** of `colors = ["red", "green", "blue"]`?',
        explanationBn: '`for...of` সরাসরি অ্যারের মান (`"red"`, `"green"`, `"blue"`) দেয়। অন্যদিকে `for...in` দেয় স্ট্রিং ইনডেক্স (`"0"`, `"1"`, `"2"`)।',
        explanationEn: '`for...of` yields each array value directly, whereas `for...in` yields string property keys.',
        options: [
          { textBn: 'for (const c of colors)', textEn: 'for (const c of colors)', isCorrect: true },
          { textBn: 'for (const c in colors)', textEn: 'for (const c in colors)', isCorrect: false },
          { textBn: 'for (colors of const c)', textEn: 'for (colors of const c)', isCorrect: false },
          { textBn: 'loop (const c of colors)', textEn: 'loop (const c of colors)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`for (let i = 0; i <= 3; i++)` লুপটি মোট কতবার চলবে?',
        questionEn: 'How many times does `for (let i = 0; i <= 3; i++)` execute?',
        explanationBn: '`i`-এর মান হবে `0`, `1`, `2`, এবং `3`—মোট **৪ বার**।',
        explanationEn: 'Because the condition is `<= 3`, `i` runs for `0`, `1`, `2`, and `3` — **4 iterations** total.',
        options: [
          { textBn: '৪ বার (0, 1, 2, 3)', textEn: '4 times (`0, 1, 2, 3`)', isCorrect: true },
          { textBn: '৩ বার (0, 1, 2)', textEn: '3 times (`0, 1, 2`)', isCorrect: false },
          { textBn: '২ বার (1, 2)', textEn: '2 times (`1, 2`)', isCorrect: false },
          { textBn: '৫ বার (0 থেকে 4)', textEn: '5 times (`0` to `4`)', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 32. JS While Loop
  // ────────────────────────────────────────────────────────────
  {
    slug: 'loop-while',
    groupKey: 'js-logic',
    sortOrder: 32,
    titleBn: 'JavaScript While ও Do-While লুপ',
    titleEn: 'JS While Loop',
    contentBn: `**JavaScript \`while\` লুপ** তখন ব্যবহার করা হয় যখন তুমি আগে থেকে জানো না ঠিক কতবার লুপ চলবে—শুধু একটি শর্ত সত্য থাকা পর্যন্ত কাজ চালিয়ে যেতে চাও। আর **\`do...while\`** লুপ শর্ত মিথ্যা হলেও কমপক্ষে **একবার** চলেই।

## \`while\` বনাম \`do...while\`

- **\`while (condition) { ... }\`**: প্রথমে শর্ত চেক করে। শুরুতেই শর্ত \`false\` হলে একবারও চলে না।
- **\`do { ... } while (condition);\`**: আগে কোড ব্লক একবার চালায়, তারপর শর্ত চেক করে (যেমন: প্রথমবার চেষ্টা করার পর পুনরায় চালাতে চাইলে)।

## লাইভ ডাবলিং সেভিংস সিমুলেটর

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      let balance = 100;
      const target = 1000;
      let month = 0;
      const log = [];

      while (balance < target) {
        month++;
        balance *= 2;
        log.push('মাস ' + month + ': ' + balance + ' টাকা');
      }

      log.push('<strong>লক্ষ্য পূরণ হয়েছে ' + month + ' মাসে!</strong>');
      document.getElementById('out').innerHTML = log.join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`while\` লুপের ভেতরে শর্ত বদলানোর লাইনটি (যেমন \`i++\` বা \`balance *= 2\`) দিতে ভুলে গেলে **infinite loop** তৈরি হয়ে ব্রাউজার ট্যাব হ্যাং হয়ে যাবে!
[[/warn]]

[[tip]]
অজানা ধাপ (যেমন কিউ খালি না হওয়া বা কোনো টার্গেটে পৌঁছানো) হলে \`while\` সেরা। আর নির্দিষ্ট কাউন্টারের জন্য সাধারণ \`for\` লুপই নিরাপদ কারণ ইনক্রিমেন্ট হেডারেই চোখে পড়ে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Use a **JavaScript \`while\` loop** when you don't know in advance how many iterations you need—just keep looping as long as a condition holds true. Its cousin **\`do...while\`** checks the condition **after** the body, guaranteeing at least one run.

## \`while\` vs \`do...while\`

- **\`while (condition)\`** checks before entering. If the condition starts \`false\`, the body runs zero times.
- **\`do { ... } while (condition);\`** runs the body once first, then decides whether to repeat.

## Simulate doubling savings until hitting a target

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      let balance = 100;
      const target = 1000;
      let month = 0;
      const log = [];

      while (balance < target) {
        month++;
        balance *= 2;
        log.push('Month ' + month + ': $' + balance);
      }

      log.push('<strong>Target reached in ' + month + ' months!</strong>');
      document.getElementById('out').innerHTML = log.join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[warn]]
If nothing inside a \`while\` loop moves the condition closer to \`false\`, you trigger an **infinite loop** that freezes the tab. Always verify your exit condition changes on every path.
[[/warn]]

[[tip]]
Keep \`while\` for condition-driven loops (draining a queue, halving a number, searching a tree). Reach for \`for\` or \`for...of\` whenever the count is fixed.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'শুরুতেই শর্ত `false` থাকলেও কোন লুপটি কমপক্ষে একবার চলবে?',
        questionEn: 'Which loop is guaranteed to run at least once even if its condition starts `false`?',
        explanationBn: '`do...while` লুপে আগে কোড ব্লক চলে এবং শেষে শর্ত পরীক্ষা হয়, তাই এটি অন্তত একবার চলেই।',
        explanationEn: '`do...while` executes its body first and evaluates the condition at the end.',
        options: [
          { textBn: 'do...while', textEn: '`do...while`', isCorrect: true },
          { textBn: 'while', textEn: '`while`', isCorrect: false },
          { textBn: 'for', textEn: '`for`', isCorrect: false },
          { textBn: 'for...of', textEn: '`for...of`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `while (n < 5)` লুপে `n` আপডেট করতে ভুলে গেলে কী ঘটবে?',
        questionEn: 'What happens if you forget to update `n` inside `while (n < 5)` when `n` starts at `0`?',
        explanationBn: 'শর্ত `0 < 5` সবসময় সত্য থাকবে, ফলে একটি অসীম লুপ (infinite loop) তৈরি হয়ে ব্রাউজার আটকে যাবে।',
        explanationEn: 'Because `0 < 5` never becomes false, the code enters an infinite loop and freezes execution.',
        options: [
          { textBn: 'অসীম লুপ (infinite loop) তৈরি হবে', textEn: 'An infinite loop freezes execution', isCorrect: true },
          { textBn: 'JavaScript নিজে থেকেই ৫ বার চালিয়ে থামিয়ে দেবে', textEn: 'JavaScript stops it after 5 iterations', isCorrect: false },
          { textBn: 'লুপটি একবারও চলবে না', textEn: 'The loop runs zero times', isCorrect: false },
          { textBn: '`n` স্বয়ংক্রিয়ভাবে `undefined` হয়ে যাবে', textEn: '`n` automatically becomes `undefined`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 33. JS Break & Continue
  // ────────────────────────────────────────────────────────────
  {
    slug: 'break',
    groupKey: 'js-logic',
    sortOrder: 33,
    titleBn: 'JavaScript Break ও Continue কন্ট্রোল',
    titleEn: 'JS Break & Continue',
    contentBn: `**\`break\`** এবং **\`continue\`** দিয়ে যেকোনো লুপের স্বাভাবিক গতি মাঝপথে নিয়ন্ত্রণ করা যায়। কাঙ্ক্ষিত আইটেম পেয়ে গেলে পুরো লুপ **এখনই থামাতে \`break;\`**, আর শুধু বর্তমান ধাপটি **স্কিপ করে পরের ধাপে যেতে \`continue;\`** ব্যবহার করো।

## দ্রুত তুলনা

- **\`break;\`** → পুরো লুপ থেকে একেবারে বেরিয়ে আসে (সার্চ করে প্রথম ম্যাচ পাওয়ার পর অকারণে বাকিগুলো ঘোরার দরকার নেই!)।
- **\`continue;\`** → কেবল এই রাউন্ডের বাকি লাইনগুলো বাদ দিয়ে লুপের পরের রাউন্ডে চলে যায়।

## লাইভ স্কিপ ও স্টপ ডেমো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const nums = [3, -2, 7, -5, 10, 99, 12];
      const kept = [];

      for (const n of nums) {
        if (n < 0) continue; // ঋণাত্মক সংখ্যা স্কিপ করো
        if (n === 99) break; // 99 দেখলেই লুপ থামাও
        kept.push(n);
      }

      document.getElementById('out').innerHTML =
        'মূল তালিকা: ' + nums.join(', ') + '<br>' +
        'নেগেটিভ বাদ ও 99-এ স্টপ: <strong>' + kept.join(', ') + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`.forEach()\` মেথডের ভেতরে \`break;\` বা \`continue;\` কাজ করে না (**SyntaxError** দেয়)! মাঝপথে থামাতে চাইলে সাধারণ \`for\` অথবা \`for...of\` লুপ ব্যবহার করো (অথবা সার্চের জন্য \`.find()\` / \`.some()\`)।
[[/warn]]

[[tip]]
নেস্টেড লুপে \`break\` কেবল সবচেয়ে **ভেতরের লুপটিই** থামায়। বাইরের লুপও থামাতে হলে ফাংশনের ভেতর সরাসরি \`return\` করা সবচেয়ে পরিচ্ছন্ন উপায়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**\`break\`** and **\`continue\`** give you fine-grained control inside any loop. Use **\`break\`** to stop the loop immediately once your goal is met, and **\`continue\`** to skip the rest of the current iteration and move straight to the next one.

## Quick difference

- **\`break;\`** exits the entire loop early (great when searching for the first match).
- **\`continue;\`** skips only the current pass and jumps to the next iteration.

## Filter negatives with \`continue\` and stop at \`99\` with \`break\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const nums = [3, -2, 7, -5, 10, 99, 12];
      const kept = [];

      for (const n of nums) {
        if (n < 0) continue; // skip negative numbers
        if (n === 99) break; // stop immediately at sentinel
        kept.push(n);
      }

      document.getElementById('out').innerHTML =
        'Original: ' + nums.join(', ') + '<br>' +
        'Processed: <strong>' + kept.join(', ') + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
You cannot use \`break\` or \`continue\` inside **\`.forEach()\`**—it throws a SyntaxError because the callback is a function, not a loop body. Use \`for...of\`, \`.find()\`, or \`.some()\` instead.
[[/warn]]

[[tip]]
In nested loops, \`break\` only exits the **innermost** loop. When you want to exit both levels cleanly, wrap the loops in a function and use \`return\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন কিওয়ার্ডটি পুরো লুপ না থামিয়ে কেবল বর্তমান রাউন্ডটি স্কিপ করে পরের রাউন্ডে যায়?',
        questionEn: 'Which keyword skips only the current loop iteration without stopping the loop?',
        explanationBn: '`continue;` বর্তমান ধাপের বাকি কোড বাদ দিয়ে সরাসরি পরের ধাপে চলে যায়।',
        explanationEn: '`continue;` jumps straight to the next iteration while keeping the loop alive.',
        options: [
          { textBn: 'continue', textEn: '`continue`', isCorrect: true },
          { textBn: 'break', textEn: '`break`', isCorrect: false },
          { textBn: 'skip', textEn: '`skip`', isCorrect: false },
          { textBn: 'exit', textEn: '`exit`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোনটিতে `break;` ব্যবহার করা যায় না?',
        questionEn: 'Where is a `break;` statement **invalid** (throws a SyntaxError)?',
        explanationBn: '`.forEach()` একটি কলব্যাক ফাংশন নেয়, এটি সরাসরি লুপ স্টেটমেন্ট নয়—তাই ভেতরে `break;` কাজ করে না।',
        explanationEn: '`.forEach()` runs a callback function per item, so `break;` is illegal inside it.',
        options: [
          { textBn: 'arr.forEach(() => { break; })', textEn: '`arr.forEach(() => { break; })`', isCorrect: true },
          { textBn: 'for (const x of arr) { break; }', textEn: '`for (const x of arr) { break; }`', isCorrect: false },
          { textBn: 'while (true) { break; }', textEn: '`while (true) { break; }`', isCorrect: false },
          { textBn: 'switch (x) { case 1: break; }', textEn: '`switch (x) { case 1: break; }`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 34. JS Scope
  // ────────────────────────────────────────────────────────────
  {
    slug: 'scope',
    groupKey: 'js-logic',
    sortOrder: 34,
    titleBn: 'JavaScript Scope (Global, Function ও Block)',
    titleEn: 'JS Scope',
    contentBn: `**JavaScript Scope** নির্ধারণ করে কোডের কোন জায়গা থেকে একটি ভ্যারিয়েবল দেখা ও ব্যবহার করা যাবে। স্কোপ পরিষ্কার থাকলে নাম নিয়ে সংঘর্ষ বা অপ্রত্যাশিত ডেটা ওভাররাইট হওয়া থেকে তোমার অ্যাপ সুরক্ষিত থাকে।

## তিন ধরনের স্কোপ

| স্কোপ | কোথায় তৈরি হয় | কে দেখতে পায় |
| --- | --- | --- |
| **Global** | কোনো ফাংশন বা \`{}\`-এর বাইরে | পুরো ফাইল/স্ক্রিপ্টের সব জায়গা |
| **Function** | ফাংশনের ভেতরে (\`var\`, \`let\`, \`const\`) | শুধু ওই ফাংশনের ভেতরে |
| **Block** | \`if { }\`, \`for { }\` ব্লকের ভেতরে (\`let\`, \`const\`) | শুধু ওই \`{ }\` ব্লকের ভেতরে! |

## লাইভ Block Scope বনাম \`var\` লিক

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const appName = 'DevSchool'; // Global scope
      let result = '';

      if (true) {
        let blockOnly = 'শুধু if ব্লকের ভেতরে';
        var leaked = 'আমি ব্লকের বাইরেও লিক হই!';
        result += 'ভেতরে blockOnly: ' + blockOnly + '<br>';
      }

      result += 'বাইরে appName: ' + appName + '<br>';
      result += 'বাইরে leaked (var): ' + leaked + '<br>';
      result += 'বাইরে typeof blockOnly: ' + typeof blockOnly;

      document.getElementById('out').innerHTML = result;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`var\` ব্লক স্কোপ (\`if\`, \`for\`) মানে না—তাই ব্লকের ভেতর ঘোষণা করলেও বাইরে লিক হয়ে যায়! সবসময় \`const\` (আর বদলাতে হলে \`let\`) ব্যবহার করে ভ্যারিয়েবলকে সঠিক ব্লকের ভেতরেই সীমাবদ্ধ রাখো।
[[/warn]]

[[tip]]
ভেতরের ব্লকে বাইরের ভ্যারিয়েবলের মতো একই নাম দিলে ভেতরেরটি বাইরেরটিকে ঢেকে রাখে—একে **shadowing** বলে। ডিবাগিং সহজ রাখতে অর্থবহ আলাদা নাম ব্যবহার করাই ভালো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript scope** controls where a variable is visible and accessible in your code. Keeping variables scoped tightly prevents accidental overwrites, naming collisions, and hard-to-trace bugs as your codebase grows.

## The three scopes in JavaScript

| Scope | Where it's declared | Visible where |
| --- | --- | --- |
| **Global** | Top level outside functions/blocks | Everywhere below (and in functions) |
| **Function** | Inside any function body | Only inside that function |
| **Block** | Inside \`{ }\` (\`if\`, \`for\`) with \`let\`/\`const\` | Only inside those curly braces |

## Watch \`var\` leak out of an \`if\` block while \`let\` stays contained

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const appName = 'DevSchool'; // Global scope
      let result = '';

      if (true) {
        let blockOnly = 'safe inside if';
        var leaked = 'escaped the if block!';
        result += 'Inside blockOnly: ' + blockOnly + '<br>';
      }

      result += 'Outside appName: ' + appName + '<br>';
      result += 'Outside leaked (var): ' + leaked + '<br>';
      result += 'Outside typeof blockOnly: ' + typeof blockOnly;

      document.getElementById('out').innerHTML = result;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`var\` ignores block boundaries (\`if\`, \`for\`) and leaks into the enclosing function or global scope. Stick to \`const\` and \`let\` so variables stay strictly inside the block where they belong.
[[/warn]]

[[tip]]
Declaring a variable with the same name inside an inner scope **shadows** the outer variable. Rename inner variables clearly when both represent different concepts.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন কিওয়ার্ড দুটি **block scope** মেনে চলে (অর্থাৎ `if { }` বা `for { }`-এর বাইরে লিক হয় না)?',
        questionEn: 'Which keywords respect **block scope** (`{ }`) inside `if` and `for` statements?',
        explanationBn: '`let` এবং `const` ব্লক স্কোপড; `var` ব্লক স্কোপ মানে না বরং পুরো ফাংশনে ছড়িয়ে পড়ে।',
        explanationEn: '`let` and `const` are block-scoped, whereas `var` is function-scoped and leaks out of blocks.',
        options: [
          { textBn: 'let ও const', textEn: '`let` and `const`', isCorrect: true },
          { textBn: 'var ও let', textEn: '`var` and `let`', isCorrect: false },
          { textBn: 'শুধু var', textEn: 'Only `var`', isCorrect: false },
          { textBn: 'কোনোটাই নয়', textEn: 'None of them', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ভেতরের কোনো ফাংশন বা ব্লকে বাইরের ভ্যারিয়েবলের ঠিক একই নামে নতুন ভ্যারিয়েবল তৈরি করাকে কী বলে?',
        questionEn: 'What is it called when an inner variable shares the same name as an outer variable and hides it?',
        explanationBn: 'ভেতরের ভ্যারিয়েবলটি বাইরেরটিকে আড়াল করে রাখলে তাকে **variable shadowing** বলে।',
        explanationEn: 'When an inner declaration temporarily hides an outer one with the same name, that is **shadowing**.',
        options: [
          { textBn: 'Variable Shadowing', textEn: 'Variable shadowing', isCorrect: true },
          { textBn: 'Hoisting', textEn: 'Hoisting', isCorrect: false },
          { textBn: 'Destructuring', textEn: 'Destructuring', isCorrect: false },
          { textBn: 'Coercion', textEn: 'Type coercion', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 35. JS Hoisting
  // ────────────────────────────────────────────────────────────
  {
    slug: 'hoisting',
    groupKey: 'js-logic',
    sortOrder: 35,
    titleBn: 'JavaScript Hoisting ও Temporal Dead Zone',
    titleEn: 'JS Hoisting',
    contentBn: `**JavaScript Hoisting** হলো এমন একটি আচরণ যেখানে কোড চালানোর আগেই JavaScript ইঞ্জিন ফাংশন ডিক্লেয়ারেশন ও ভ্যারিয়েবলের ঘোষণাগুলোকে নিজ নিজ স্কোপের উপরে তুলে নেয়। তবে **\`var\`**, **\`let\`/\`const\`**, এবং **ফাংশন**—এই তিনটির আচরণ একেবারে আলাদা!

## Hoisting-এ কার আচরণ কেমন?

| ঘোষণা | ঘোষণার আগে ব্যবহার করলে কী হয়? |
| --- | --- |
| **Function declaration** (\`function hi() {}\`) | পুরোপুরি কাজ করে! |
| **\`var x = 10\`** | \`undefined\` দেয় *(মান উপরে ওঠে না, শুধু ঘোষণা ওঠে)* |
| **\`let / const\`** | **ReferenceError!** *(Temporal Dead Zone — TDZ)* |
| **Arrow / function expression** (\`const hi = () => {}\`) | **ReferenceError** (বা \`var\` হলে TypeError) |

## লাইভ Hoisting ও TDZ ডেমো চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const lines = [];

      // 1. Function declaration আগে কল করলেও চলে
      lines.push('greet() আগে: ' + greet());
      function greet() {
        return 'হ্যালো Hoisting!';
      }

      // 2. var ঘোষণার আগে undefined দেয়
      lines.push('oldVar আগে: ' + oldVar);
      var oldVar = 'এখন মান এলো';
      lines.push('oldVar পরে: ' + oldVar);

      // 3. let / const থাকে Temporal Dead Zone-এ
      try {
        lines.push(modernLet);
      } catch (err) {
        lines.push('modernLet আগে: ' + err.name + ' (TDZ সুরক্ষা!)');
      }
      let modernLet = 'নিরাপদ মান';

      document.getElementById('out').innerHTML = lines.join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[tip]]
**Temporal Dead Zone (TDZ)** আসলে তোমার বন্ধু! ঘোষণার আগে ভুল করে \`let\` বা \`const\` পড়তে গেলে চুপচাপ \`undefined\` না দিয়ে সঙ্গে সঙ্গে এরর ধরিয়ে দেয়।
[[/tip]]

[[warn]]
Hoisting-এর উপর নির্ভর করে কখনো কোডের নিচে ভ্যারিয়েবল ঘোষণা করে উপরে ব্যবহার করো না। **সবসময় আগে ঘোষণা করো, তারপর ব্যবহার করো**—তাহলে কোড যে কেউ সহজে পড়তে পারবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript hoisting** is the creation-phase behavior where declarations are registered at the top of their scope before code executes line by line. Crucially, **function declarations**, **\`var\`**, and **\`let\`/\`const\`** each behave very differently when referenced early.

## How each declaration hoists

| Syntax | Accessed before its line |
| --- | --- |
| **Function declaration** (\`function hi() {}\`) | Works fully (name **and** body hoist) |
| **\`var x = 10\`** | Evaluates to \`undefined\` (only declaration hoists) |
| **\`let\` / \`const\`** | Throws **ReferenceError** (Temporal Dead Zone) |
| **\`const fn = () => {}\`** | Throws **ReferenceError** (treated like any \`const\`) |

## See hoisting and the Temporal Dead Zone live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const lines = [];

      // 1. Function declarations hoist completely
      lines.push('greet() before: ' + greet());
      function greet() {
        return 'Hello from Hoisting!';
      }

      // 2. var hoists its declaration as undefined
      lines.push('oldVar before: ' + oldVar);
      var oldVar = 'Assigned later';
      lines.push('oldVar after: ' + oldVar);

      // 3. let / const stay in the Temporal Dead Zone
      try {
        lines.push(modernLet);
      } catch (err) {
        lines.push('modernLet before: ' + err.name + ' (TDZ protection!)');
      }
      let modernLet = 'Safe value';

      document.getElementById('out').innerHTML = lines.join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Treat the **Temporal Dead Zone (TDZ)** as a safety net: \`let\` and \`const\` fail fast with a \`ReferenceError\` instead of silently giving you \`undefined\`.
[[/tip]]

[[warn]]
Don't rely on hoisting to write variables at the bottom of a file. Declare \`const\`/\`let\` **before** you read them so top-to-bottom execution matches what readers expect.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`console.log(a); let a = 5;` চালালে কী ঘটবে?',
        questionEn: 'What happens when JavaScript executes `console.log(a); let a = 5;`?',
        explanationBn: '`let` ভ্যারিয়েবল ঘোষণার আগে **Temporal Dead Zone (TDZ)**-এ থাকে, তাই সাথে সাথে **ReferenceError** ছুড়ে দেয়।',
        explanationEn: '`let` stays in the Temporal Dead Zone until its declaration line runs, throwing a `ReferenceError`.',
        options: [
          { textBn: 'ReferenceError দেখাবে (TDZ-এর কারণে)', textEn: 'Throws a `ReferenceError` (TDZ)', isCorrect: true },
          { textBn: '`undefined` প্রিন্ট করবে', textEn: 'Logs `undefined`', isCorrect: false },
          { textBn: '`5` প্রিন্ট করবে', textEn: 'Logs `5`', isCorrect: false },
          { textBn: '`null` প্রিন্ট করবে', textEn: 'Logs `null`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনটি ঘোষণার লাইনের **আগে** কল করলেও পুরোপুরি সঠিকভাবে কাজ করে?',
        questionEn: 'Which syntax works completely even when called **before** its declaration line?',
        explanationBn: 'সাধারণ `function name() {}` ডিক্লেয়ারেশনের নাম ও বডি দুটোই স্কোপের শুরুতে hoist হয়।',
        explanationEn: 'A standard function declaration hoists both its identifier and its function body.',
        options: [
          { textBn: 'function sayHi() { return "Hi"; }', textEn: '`function sayHi() { return "Hi"; }`', isCorrect: true },
          { textBn: 'const sayHi = () => "Hi";', textEn: '`const sayHi = () => "Hi";`', isCorrect: false },
          { textBn: 'let sayHi = function() { return "Hi"; };', textEn: '`let sayHi = function() { return "Hi"; };`', isCorrect: false },
          { textBn: 'var sayHi = () => "Hi";', textEn: '`var sayHi = () => "Hi";`', isCorrect: false },
        ],
      },
    ],
  },
]
