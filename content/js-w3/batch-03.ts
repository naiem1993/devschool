import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 3 (Lessons 11–15):
 *   11. operators   — JS Operators
 *   12. arithmetic  — JS Arithmetic
 *   13. assignment  — JS Assignment
 *   14. data-types  — JS Data Types
 *   15. functions   — JS Functions
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_03: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 11. JS Operators
  // ────────────────────────────────────────────────────────────
  {
    slug: 'operators',
    groupKey: 'js-tutorial',
    sortOrder: 11,
    titleBn: 'JavaScript অপারেটর (Operators)',
    titleEn: 'JS Operators',
    contentBn: `**JavaScript অপারেটর** হলো এমন প্রতীক (\`+\`, \`-\`, \`=\`, \`===\`, \`&&\`) যা দিয়ে ভ্যারিয়েবলে মান রাখা, হিসাব করা, তুলনা করা এবং একাধিক শর্ত জোড়া লাগানো হয়। ছোট একটি শপিং কার্ট থেকে গেমের স্কোরিং—সব জায়গাতেই অপারেটর কাজ করে।

## প্রধান ৫ ধরনের অপারেটর

| ধরন | উদাহরণ | কাজ |
| --- | --- | --- |
| **Assignment** | \`=\`, \`+=\`, \`-=\` | ভ্যারিয়েবলে মান বসানো বা আপডেট করা |
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\`, \`**\` | যোগ, বিয়োগ, গুণ, ভাগ, ভাগশেষ, ঘাত |
| **Comparison** | \`===\`, \`!==\`, \`>\`, \`<\` | দুটি মান তুলনা করে \`true\`/\`false\` দেয় |
| **Logical** | \`&&\`, \`||\`, \`!\` | একাধিক শর্ত মিলিয়ে সিদ্ধান্ত নেওয়া |
| **String** | \`+\` | দুটি লেখা জোড়া লাগানো (concatenation) |

## লাইভ উদাহরণে অপারেটরগুলো চালিয়ে দেখো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .box { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out" class="box"></div>

    <script>
      const age = 20;
      const hasTicket = true;
      const canEnter = age >= 18 && hasTicket; // Logical AND

      const a = 5;
      const b = '5';

      document.getElementById('out').innerHTML =
        'প্রবেশ করতে পারবে? <strong>' + canEnter + '</strong><br>' +
        '5 == "5" (ঢিলা তুলনা): <strong>' + (a == b) + '</strong><br>' +
        '5 === "5" (কঠোর তুলনা): <strong>' + (a === b) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
সবসময় **\`===\`** এবং **\`!==\`** ব্যবহার করো! ঢিলা তুলনা (\`==\`) গোপনে ডেটা টাইপ বদলে ফেলে, তাই \`0 == ""\` বা \`5 == "5"\`-কেও \`true\` বানিয়ে অদ্ভুত বাগ তৈরি করে।
[[/warn]]

[[tip]]
স্ট্রিং আর সংখ্যা \`+\` দিয়ে জোড়া দিলে JavaScript পুরোটাকে স্ট্রিং বানিয়ে ফেলে—যেমন \`"দাম: " + 10 + 5\` হবে \`"দাম: 105"\`, \`15\` নয়! আগে ব্র্যাকেট দাও: \`"দাম: " + (10 + 5)\`।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript operators** are symbols like \`+\`, \`=\`, \`===\`, and \`&&\` that compute values, store data, compare items, and combine conditions. Every shopping cart total, discount check, and game score relies on them.

## The 5 everyday operator families

| Family | Examples | Job |
| --- | --- | --- |
| **Assignment** | \`=\`, \`+=\`, \`-=\` | Stores or updates variable values |
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\`, \`**\` | Math operations |
| **Comparison** | \`===\`, \`!==\`, \`>\`, \`<\` | Evaluates to \`true\` or \`false\` |
| **Logical** | \`&&\`, \`||\`, \`!\` | Combines boolean checks |
| **String** | \`+\` | Concatenates text strings |

## Compare loose vs strict operators live

Notice why JavaScript developers avoid \`==\` after running this check:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .box { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out" class="box"></div>

    <script>
      const age = 20;
      const hasTicket = true;
      const canEnter = age >= 18 && hasTicket; // logical AND

      const a = 5;
      const b = '5';

      document.getElementById('out').innerHTML =
        'Allowed entry? <strong>' + canEnter + '</strong><br>' +
        '5 == "5" (loose): <strong>' + (a == b) + '</strong><br>' +
        '5 === "5" (strict): <strong>' + (a === b) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Default to strict equality (**\`===\`** and **\`!==\`**). Loose \`==\` silently coerces types, turning surprises like \`0 == ""\` and \`5 == "5"\` into \`true\`.
[[/warn]]

[[tip]]
When mixing strings and numbers with \`+\`, JavaScript evaluates left to right—so \`"Total: " + 10 + 5\` produces \`"Total: 105"\`. Wrap math in parentheses: \`"Total: " + (10 + 5)\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ `5 === "5"` এবং `5 == "5"` এর ফলাফল যথাক্রমে কী হবে?',
        questionEn: 'What do `5 === "5"` and `5 == "5"` evaluate to in JavaScript?',
        explanationBn: '`===` মান ও ডেটা টাইপ দুটোই চেক করে (তাই `false`), আর `==` টাইপ কনভার্ট করে শুধু মান দেখে (তাই `true`)।',
        explanationEn: '`===` checks both value and type (`false`), while `==` coerces types first (`true`).',
        options: [
          { textBn: 'false এবং true', textEn: '`false` and `true`', isCorrect: true },
          { textBn: 'true এবং false', textEn: '`true` and `false`', isCorrect: false },
          { textBn: 'দুটোই true', textEn: 'Both `true`', isCorrect: false },
          { textBn: 'দুটোই false', textEn: 'Both `false`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`"Bill: " + 10 + 5` এক্সপ্রেশনের আউটপুট কী হবে?',
        questionEn: 'What string does `"Bill: " + 10 + 5` produce?',
        explanationBn: 'বাম থেকে ডানে হিসাব হওয়ায় `"Bill: " + 10` আগে স্ট্রিং `"Bill: 10"` হয়, তারপর `5` যোগ হয়ে `"Bill: 105"` দাঁড়ায়।',
        explanationEn: 'Evaluating left-to-right turns `"Bill: " + 10` into a string first, then appends `5` to give `"Bill: 105"`.',
        options: [
          { textBn: '"Bill: 105"', textEn: '"Bill: 105"', isCorrect: true },
          { textBn: '"Bill: 15"', textEn: '"Bill: 15"', isCorrect: false },
          { textBn: '15', textEn: '15', isCorrect: false },
          { textBn: 'NaN', textEn: 'NaN', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 12. JS Arithmetic
  // ────────────────────────────────────────────────────────────
  {
    slug: 'arithmetic',
    groupKey: 'js-tutorial',
    sortOrder: 12,
    titleBn: 'JavaScript অ্যারিথমেটিক (Arithmetic)',
    titleEn: 'JS Arithmetic',
    contentBn: `**JavaScript অ্যারিথমেটিক** অপারেটরগুলো (\`+\`, \`-\`, \`*\`, \`/\`, \`%\`, \`**\`, \`++\`, \`--\`) দিয়ে যেকোনো গাণিতিক হিসাব করা যায়। সাধারণ যোগ-বিয়োগের পাশাপাশি ভাগশেষ বের করার মডিউলাস (\`%\`) এবং ঘাত বের করার এক্সপোনেনশিয়েশন (\`**\`) দৈনন্দিন প্রোগ্রামিংয়ে দারুণ কাজে লাগে।

## ৭টি অ্যারিথমেটিক অপারেটর

| অপারেটর | নাম | উদাহরণ → ফলাফল |
| --- | --- | --- |
| \`+\` / \`-\` | যোগ / বিয়োগ | \`10 + 3\` → \`13\` |
| \`*\` / \`/\` | গুণ / ভাগ | \`10 / 4\` → \`2.5\` |
| \`%\` | ভাগশেষ (Remainder) | \`10 % 3\` → \`1\` |
| \`**\` | পাওয়ার / ঘাত | \`2 ** 4\` → \`16\` |
| \`++\` / \`--\` | ১ বাড়ানো / কমানো | \`count++\` |

## জোড়-বিজোড় ও ঘাত হিসাব করো লাইভ

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 6px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; width: 90px; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="num" type="number" value="17">
    <button id="checkBtn" type="button">চেক করো</button>
    <div id="out">সংখ্যাটি লিখে বাটন চাপো</div>

    <script>
      document.getElementById('checkBtn').addEventListener('click', () => {
        const n = Number(document.getElementById('num').value);
        const type = n % 2 === 0 ? 'জোড় (Even)' : 'বিজোড় (Odd)';
        const square = n ** 2;
        document.getElementById('out').textContent =
          n + ' হলো ' + type + ' | বর্গ: ' + square + ' | ৩ দিয়ে ভাগশেষ: ' + (n % 3);
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**Operator Precedence:** গণিতের মতোই JavaScript আগে গুণ-ভাগ (\`*\`, \`/\`), পরে যোগ-বিয়োগ (\`+\`, \`-\`) করে! তাই \`100 + 50 * 2\`-এর উত্তর \`300\` নয়—**\`200\`**। আগে যোগ করতে চাইলে ব্র্যাকেট দাও: \`(100 + 50) * 2\`।
[[/warn]]

[[tip]]
কোনো সংখ্যা জোড় না বিজোড় তা চেক করতে \`n % 2 === 0\` হলো সবচেয়ে দ্রুত এবং পরিচ্ছন্ন নিয়ম।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript arithmetic** covers standard math (\`+\`, \`-\`, \`*\`, \`/\`) plus three staples you will use constantly: remainder (\`%\`), exponentiation (\`**\`), and increment/decrement (\`++\` / \`--\`). Operator precedence mirrors school algebra, with parentheses overriding order whenever you need clarity.

## Arithmetic quick reference

| Operator | Meaning | Example |
| --- | --- | --- |
| \`+\` / \`-\` | Add / Subtract | \`10 + 3\` → \`13\` |
| \`*\` / \`/\` | Multiply / Divide | \`10 / 4\` → \`2.5\` |
| \`%\` | Remainder (modulus) | \`10 % 3\` → \`1\` |
| \`**\` | Exponentiation | \`2 ** 4\` → \`16\` |
| \`++\` / \`--\` | Increment / Decrement | \`count++\` |

## Test remainder and power live

Enter any integer and click **Analyze** to check even/odd, square, and remainder modulo 3:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { padding: 6px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; width: 90px; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="num" type="number" value="17">
    <button id="checkBtn" type="button">Analyze</button>
    <div id="out">Enter a number and click Analyze</div>

    <script>
      document.getElementById('checkBtn').addEventListener('click', () => {
        const n = Number(document.getElementById('num').value);
        const parity = n % 2 === 0 ? 'Even' : 'Odd';
        const square = n ** 2;
        document.getElementById('out').textContent =
          n + ' is ' + parity + ' | Square: ' + square + ' | n % 3 = ' + (n % 3);
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Multiplication runs before addition: \`100 + 50 * 2\` evaluates to **\`200\`**, not \`300\`. Group with parentheses \`(100 + 50) * 2\` whenever you want addition first.
[[/warn]]

[[tip]]
Check \`n % 2 === 0\` to test whether an integer is even—super handy for zebra-striped tables, alternating card styles, and pagination.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ `17 % 5` এবং `2 ** 3` এর ফলাফল যথাক্রমে কত?',
        questionEn: 'What do `17 % 5` and `2 ** 3` evaluate to?',
        explanationBn: '১৭ কে ৫ দিয়ে ভাগ করলে ভাগশেষ থাকে `2` (`17 % 5`), আর `2`-এর ঘাত `3` হলে হয় `2 * 2 * 2 = 8`।',
        explanationEn: '17 divided by 5 leaves a remainder of `2`, and `2` raised to the power of `3` equals `8`.',
        options: [
          { textBn: '2 এবং 8', textEn: '`2` and `8`', isCorrect: true },
          { textBn: '3 এবং 6', textEn: '`3` and `6`', isCorrect: false },
          { textBn: '2 এবং 6', textEn: '`2` and `6`', isCorrect: false },
          { textBn: '3.4 এবং 8', textEn: '`3.4` and `8`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Operator Precedence অনুযায়ী `100 + 50 * 2` কত হবে?',
        questionEn: 'Following operator precedence, what is `100 + 50 * 2`?',
        explanationBn: 'গুণের অগ্রাধিকার যোগের চেয়ে বেশি—তাই আগে `50 * 2 = 100`, তারপর `100 + 100 = 200`।',
        explanationEn: 'Multiplication executes before addition, giving `100 + 100 = 200`.',
        options: [
          { textBn: '200', textEn: '200', isCorrect: true },
          { textBn: '300', textEn: '300', isCorrect: false },
          { textBn: '150', textEn: '150', isCorrect: false },
          { textBn: '100', textEn: '100', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 13. JS Assignment
  // ────────────────────────────────────────────────────────────
  {
    slug: 'assignment',
    groupKey: 'js-tutorial',
    sortOrder: 13,
    titleBn: 'JavaScript অ্যাসাইনমেন্ট অপারেটর',
    titleEn: 'JS Assignment',
    contentBn: `**JavaScript অ্যাসাইনমেন্ট অপারেটর** (\`=\`, \`+=\`, \`-=\`, \`*=\`, \`??=\`) দিয়ে ভ্যারিয়েবলের মান বসানো ও সংক্ষেপে আপডেট করা যায়। বারবার \`total = total + price\` লেখার চেয়ে \`total += price\` অনেক সংক্ষিপ্ত ও পরিষ্কার—আর আধুনিক \`??=\` অপারেটর শুধু \`null\` বা \`undefined\` হলেই ডিফল্ট মান বসিয়ে দেয়!

## কাজের শর্টকাট অ্যাসাইনমেন্টগুলো

| অপারেটর | শর্টকাট উদাহরণ | পূর্ণ রূপ |
| --- | --- | --- |
| \`+=\` | \`score += 10\` | \`score = score + 10\` |
| \`-=\` | \`hp -= 25\` | \`hp = hp - 25\` |
| \`*=\` | \`price *= 2\` | \`price = price * 2\` |
| \`??=\` | \`name ??= "অতিথি"\` | \`name\` যদি \`null\`/\`undefined\` হয় তবেই বসাবে |

## লাইভ গেম HP ও পয়েন্ট ট্র্যাকার

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      .stat { padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; margin-bottom: 10px; }
    </style>
  </head>
  <body>
    <div id="stat" class="stat"></div>
    <button id="hitBtn" type="button" style="background:#ef4444;color:#fff;">আঘাত (-20 HP)</button>
    <button id="coinBtn" type="button" style="background:#f59e0b;color:#1c1917;">কয়েন (+15)</button>

    <script>
      let hp = 100;
      let coins = 0;
      const statEl = document.getElementById('stat');

      function render() {
        statEl.textContent = 'HP: ' + hp + ' | কয়েন: ' + coins;
      }
      render();

      document.getElementById('hitBtn').addEventListener('click', () => {
        hp -= 20;
        if (hp < 0) hp = 0;
        render();
      });
      document.getElementById('coinBtn').addEventListener('click', () => {
        coins += 15;
        render();
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
\`user.nickname ||= "Guest"\` লিখলে \`0\` বা \`""\`-কেও খালি ভেবে বদলে ফেলে! কিন্তু **\`??=\`** শুধু \`null\` বা \`undefined\` হলেই ডিফল্ট মান বসায়—তাই সংখ্যার বেলায় \`??=\` অনেক বেশি নিরাপদ।
[[/tip]]

[[warn]]
\`=\` (অ্যাসাইনমেন্ট) আর \`===\` (তুলনা) গুলিয়ে ফেলো না! \`if (score = 10)\` লিখলে তুলনা না করেই \`score\`-এর মান ` + '`10`' + ` বসিয়ে দেবে এবং শর্তটি সবসময় সত্য হয়ে যাবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript assignment operators** (\`=\`, \`+=\`, \`-=\`, \`*=\`, \`??=\`) store and update variables cleanly without repeating variable names. Beyond classic compound math (\`score += 10\`), modern nullish assignment (\`??=\`) fills defaults only when a variable is \`null\` or \`undefined\`.

## Everyday assignment shortcuts

| Operator | Shorthand | Equivalent |
| --- | --- | --- |
| \`+=\` | \`score += 10\` | \`score = score + 10\` |
| \`-=\` | \`hp -= 25\` | \`hp = hp - 25\` |
| \`*=\` | \`price *= 2\` | \`price = price * 2\` |
| \`??=\` | \`name ??= "Guest"\` | Assigns only if \`null\` or \`undefined\` |

## Try a mini HP & coin tracker

Click both buttons to watch \`-=\` and \`+=\` mutate game state directly:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      .stat { padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; margin-bottom: 10px; }
    </style>
  </head>
  <body>
    <div id="stat" class="stat"></div>
    <button id="hitBtn" type="button" style="background:#ef4444;color:#fff;">Hit (-20 HP)</button>
    <button id="coinBtn" type="button" style="background:#f59e0b;color:#1c1917;">Coin (+15)</button>

    <script>
      let hp = 100;
      let coins = 0;
      const statEl = document.getElementById('stat');

      function render() {
        statEl.textContent = 'HP: ' + hp + ' | Coins: ' + coins;
      }
      render();

      document.getElementById('hitBtn').addEventListener('click', () => {
        hp -= 20;
        if (hp < 0) hp = 0;
        render();
      });
      document.getElementById('coinBtn').addEventListener('click', () => {
        coins += 15;
        render();
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Prefer **\`??=\`** over \`||=\` when setting numeric defaults: \`let qty = 0; qty ??= 1;\` keeps \`0\` intact, whereas \`||=\` wrongly overwrites \`0\` with \`1\`.
[[/tip]]

[[warn]]
Never confuse \`=\` (assignment) with \`===\` (comparison). Writing \`if (score = 10)\` overwrites \`score\` and always evaluates truthy!
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`let qty = 0; qty ??= 5;` চালানোর পর `qty`-এর মান কত থাকবে?',
        questionEn: 'What is `qty` after running `let qty = 0; qty ??= 5;`?',
        explanationBn: 'Nullish assignment (`??=`) শুধু `null` বা `undefined` হলেই মান বসায়। `0` বৈধ সংখ্যা হওয়ায় `qty` বদলাবে না—`0`-ই থাকবে।',
        explanationEn: '`??=` assigns only when the left side is `null` or `undefined`. Since `0` is neither, `qty` stays `0`.',
        options: [
          { textBn: '0', textEn: '0', isCorrect: true },
          { textBn: '5', textEn: '5', isCorrect: false },
          { textBn: 'null', textEn: 'null', isCorrect: false },
          { textBn: 'undefined', textEn: 'undefined', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`let msg = "Hi"; msg += " Dev";` চালানোর পর `msg` কী হবে?',
        questionEn: 'What does `msg` hold after `let msg = "Hi"; msg += " Dev";`?',
        explanationBn: 'স্ট্রিংয়ে `+=` অপারেটর আগের লেখার শেষে নতুন লেখাটি জোড়া লাগিয়ে দেয়।',
        explanationEn: 'On strings, `+=` appends the right-hand text onto the existing variable.',
        options: [
          { textBn: '"Hi Dev"', textEn: '"Hi Dev"', isCorrect: true },
          { textBn: '"Dev"', textEn: '"Dev"', isCorrect: false },
          { textBn: 'NaN', textEn: 'NaN', isCorrect: false },
          { textBn: '"HiDev"', textEn: '"HiDev"', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 14. JS Data Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'data-types',
    groupKey: 'js-tutorial',
    sortOrder: 14,
    titleBn: 'JavaScript ডেটা টাইপ (Data Types)',
    titleEn: 'JS Data Types',
    contentBn: `**JavaScript ডেটা টাইপ** হলো একটা ভ্যারিয়েবলের ভেতর ঠিক কী ধরনের তথ্য রাখা আছে—লেখা (\`String\`), সংখ্যা (\`Number\`), হ্যাঁ/না (\`Boolean\`), তালিকা (\`Array\`), নাকি একাধিক তথ্যের বান্ডেল (\`Object\`)। JavaScript **dynamically typed**, তাই একই ভ্যারিয়েবলকে টাইপ না লিখেই মান দেওয়া যায়।

## সবচেয়ে ব্যবহৃত ডেটা টাইপসমূহ

| টাইপ | উদাহরণ | \`typeof\` আউটপুট |
| --- | --- | --- |
| String | \`"ঢাকা"\` | \`"string"\` |
| Number | \`42\`, \`3.14\` | \`"number"\` |
| Boolean | \`true\`, \`false\` | \`"boolean"\` |
| Undefined | \`let x;\` | \`"undefined"\` |
| Object / Array | \`{ a: 1 }\`, \`[1, 2]\` | \`"object"\` |
| Null | \`null\` | \`"object"\` *(পুরনো JS বাগ!)* |

## \`typeof\` দিয়ে সব ডেটা টাইপ পরীক্ষা করো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const items = [
        ['"বাংলাদেশ"', 'বাংলাদেশ'],
        ['42', 42],
        ['true', true],
        ['undefined', undefined],
        ['null', null],
        ['[1, 2, 3]', [1, 2, 3]],
        ['{ name: "JS" }', { name: 'JS' }],
      ];

      document.getElementById('out').innerHTML = items
        .map(([label, val]) => label + ' → <strong>' + typeof val + '</strong> (Array? ' + Array.isArray(val) + ')')
        .join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[warn]]
JavaScript-এর একটি ঐতিহাসিক বাগ হলো **\`typeof null === "object"\`**! আর **\`typeof [1, 2]\`**-ও \`"object"\` দেয়। তাই সত্যিই কোনো মান অ্যারে কি না তা চেক করতে সবসময় **\`Array.isArray(val)\`** ব্যবহার করো, আর \`null\` চেক করতে \`val === null\`!
[[/warn]]

[[tip]]
অন্যান্য ভাষার মতো JS-এ আলাদা \`int\` বা \`float\` নেই—পূর্ণসংখ্যা (\`10\`) এবং দশমিক (\`10.5\`) দুটোই একই \`number\` টাইপ (খুব বড় পূর্ণসংখ্যার জন্য আছে \`BigInt\`)।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript data types** categorize every value into primitives (\`string\`, \`number\`, \`boolean\`, \`undefined\`, \`null\`, \`bigint\`, \`symbol\`) and reference objects (plain objects, arrays, functions). Because JS is dynamically typed, values carry types rather than variable names.

## Everyday types & \`typeof\` results

| Type | Example | \`typeof\` result |
| --- | --- | --- |
| String | \`"Dhaka"\` | \`"string"\` |
| Number | \`42\`, \`3.14\` | \`"number"\` |
| Boolean | \`true\`, \`false\` | \`"boolean"\` |
| Undefined | \`let x;\` | \`"undefined"\` |
| Object / Array | \`{ a: 1 }\`, \`[1, 2]\` | \`"object"\` |
| Null | \`null\` | \`"object"\` *(famous JS quirk!)* |

## Inspect \`typeof\` and \`Array.isArray()\` live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const samples = [
        ['"Hello"', 'Hello'],
        ['42', 42],
        ['true', true],
        ['undefined', undefined],
        ['null', null],
        ['[1, 2, 3]', [1, 2, 3]],
        ['{ name: "JS" }', { name: 'JS' }],
      ];

      document.getElementById('out').innerHTML = samples
        .map(([label, val]) => label + ' → <strong>' + typeof val + '</strong> (isArray: ' + Array.isArray(val) + ')')
        .join('<br>');
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Because of a 1995 engine quirk, **\`typeof null\` returns \`"object"\`**, and **\`typeof []\` also returns \`"object"\`**. Use \`val === null\` to test for null and **\`Array.isArray(val)\`** to detect arrays accurately.
[[/warn]]

[[tip]]
JavaScript stores both integers (\`10\`) and decimals (\`10.5\`) as the single \`number\` type—no separate \`int\` vs \`float\` declarations needed.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ভ্যারিয়েবল সত্যিই একটি অ্যারে কি না, তা নির্ভরযোগ্যভাবে চেক করার সঠিক মেথড কোনটি?',
        questionEn: 'Which check reliably confirms whether a value is a JavaScript Array?',
        explanationBn: '`typeof []` রিটার্ন করে `"object"`, তাই সঠিক উপায় হলো `Array.isArray(val)`।',
        explanationEn: '`typeof []` returns `"object"`, so always use `Array.isArray(val)`.',
        options: [
          { textBn: 'Array.isArray(val)', textEn: 'Array.isArray(val)', isCorrect: true },
          { textBn: 'typeof val === "array"', textEn: 'typeof val === "array"', isCorrect: false },
          { textBn: 'val.isList()', textEn: 'val.isList()', isCorrect: false },
          { textBn: 'typeof val === "list"', textEn: 'typeof val === "list"', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ঐতিহাসিক বাগের কারণে `typeof null` JavaScript-এ কী রিটার্ন করে?',
        questionEn: 'Due to a legacy JavaScript quirk, what does `typeof null` return?',
        explanationBn: '১৯৯৫ সালের প্রথম ইমপ্লিমেন্টেশনের বাগের কারণে `typeof null` সবসময় `"object"` রিটার্ন করে।',
        explanationEn: 'For backwards compatibility since 1995, `typeof null` returns `"object"`.',
        options: [
          { textBn: '"object"', textEn: '"object"', isCorrect: true },
          { textBn: '"null"', textEn: '"null"', isCorrect: false },
          { textBn: '"undefined"', textEn: '"undefined"', isCorrect: false },
          { textBn: '"empty"', textEn: '"empty"', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 15. JS Functions
  // ────────────────────────────────────────────────────────────
  {
    slug: 'functions',
    groupKey: 'js-tutorial',
    sortOrder: 15,
    titleBn: 'JavaScript ফাংশন (Functions)',
    titleEn: 'JS Functions',
    contentBn: `**JavaScript ফাংশন** হলো একবার লেখা একটি কোড ব্লক যা তুমি নাম ধরে যখন ইচ্ছা, যতবার ইচ্ছা কল করতে পারো। ঠিক যেমন একটা ব্লেন্ডার—ভেতরে প্যারামিটার হিসেবে ফল (ইনপুট) দাও, সুইচ চাপো (কল করো), আর \`return\` হয়ে জুস (আউটপুট) বেরিয়ে আসে!

## ফাংশনের ৩টি মূল অংশ

- **Name:** ফাংশনের কাজের সাথে মিল রেখে নাম (যেমন \`calculateTax\`, \`formatPrice\`)।
- **Parameters:** ফাংশনের ইনপুট ভ্যারিয়েবল—ডিফল্ট মানও দেওয়া যায় (\`taxRate = 0.05\`)।
- **\`return\`:** হিসাব করা ফলাফল ফিরিয়ে দেয় এবং সাথে সাথেই ফাংশনের কাজ শেষ করে।

## লাইভ উদাহরণ: পুনঃব্যবহারযোগ্য মূল্য ক্যালকুলেটর

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 95px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="price" type="number" value="500">
    <input id="qty" type="number" value="3">
    <button id="go" type="button">হিসাব করো</button>
    <div id="out"></div>

    <script>
      // ডিফল্ট প্যারামিটারসহ পুনঃব্যবহারযোগ্য ফাংশন
      function calculateTotal(unitPrice, qty, vatPercent = 5) {
        const subtotal = unitPrice * qty;
        const vat = subtotal * (vatPercent / 100);
        return subtotal + vat;
      }

      document.getElementById('go').addEventListener('click', () => {
        const p = Number(document.getElementById('price').value);
        const q = Number(document.getElementById('qty').value);
        const finalBill = calculateTotal(p, q);
        document.getElementById('out').textContent = 'VAT সহ মোট বিল: ' + finalBill + ' টাকা';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**\`greet\` বনাম \`greet()\`:** বন্ধনী \`()\` ছাড়া ফাংশনের নাম লিখলে সেটি রান হয় না—বরং ফাংশনের পুরো কোডটাই রেফারেন্স হিসেবে পাওয়া যায়! ইভেন্ট লিসেনারে রেফারেন্স (\`btn.addEventListener('click', run)\`) দিই যাতে *ক্লিক করলে* চলে, পেজ লোডের সময়ই না চলে!
[[/warn]]

[[tip]]
একটি ফাংশনে একটিই পরিষ্কার কাজ রাখো (Single Responsibility)। তাতে বাগ খুঁজতে আর অন্য পেজে পুনরায় ব্যবহার করতে অনেক সুবিধা হয়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript functions** bundle reusable logic into a named block you can call with different inputs whenever you need it. Pass data through **parameters**, optionally provide **default values**, and send a result back with **\`return\`**.

## Anatomy of a clean function

- **Descriptive verb name:** \`calculateTotal\`, \`formatDate\`, \`isValidEmail\`.
- **Parameters + defaults:** \`function priceWithTax(price, rate = 0.05)\` handles missing optional arguments smoothly.
- **\`return\` statement:** Sends the computed value back to the caller and exits the function immediately.

## Build a reusable total calculator

Try editing \`vatPercent = 5\` to \`15\` and hit **Calculate**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 95px; padding: 6px 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <input id="price" type="number" value="40">
    <input id="qty" type="number" value="3">
    <button id="go" type="button">Calculate</button>
    <div id="out"></div>

    <script>
      function calculateTotal(unitPrice, qty, taxPercent = 5) {
        const subtotal = unitPrice * qty;
        const tax = subtotal * (taxPercent / 100);
        return subtotal + tax;
      }

      document.getElementById('go').addEventListener('click', () => {
        const p = Number(document.getElementById('price').value);
        const q = Number(document.getElementById('qty').value);
        const total = calculateTotal(p, q);
        document.getElementById('out').textContent = 'Total with tax: $' + total.toFixed(2);
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**\`save\` vs \`save()\`:** Omitting parentheses references the function without calling it (perfect inside \`addEventListener('click', save)\`). Adding \`()\` invokes it *immediately*!
[[/warn]]

[[tip]]
If a function has no \`return\` statement, JavaScript implicitly returns \`undefined\`. Keep each function focused on one clear job.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ফাংশনের ভেতর `return` স্টেটমেন্ট না থাকলে সেটি কল করলে কী রিটার্ন করে?',
        questionEn: 'What does a JavaScript function return if it has no `return` statement?',
        explanationBn: 'কোনো কিছু রিটার্ন না করলে JavaScript স্বয়ংক্রিয়ভাবে `undefined` ফিরিয়ে দেয়।',
        explanationEn: 'Functions without an explicit `return` value implicitly return `undefined`.',
        options: [
          { textBn: 'undefined', textEn: 'undefined', isCorrect: true },
          { textBn: 'null', textEn: 'null', isCorrect: false },
          { textBn: '0', textEn: '0', isCorrect: false },
          { textBn: 'false', textEn: 'false', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`function greet(name = "বন্ধু") { return "হ্যালো " + name; }`—এটি `greet()` (আর্গুমেন্ট ছাড়া) কল করলে কী ফিরবে?',
        questionEn: 'Given `function greet(name = "Friend") { return "Hi " + name; }`, what does `greet()` return?',
        explanationBn: 'আর্গুমেন্ট না পাঠানোয় ডিফল্ট প্যারামিটার `"বন্ধু"` ব্যবহৃত হবে এবং আউটপুট হবে `"হ্যালো বন্ধু"`।',
        explanationEn: 'With no argument passed, the default parameter `"Friend"` kicks in and returns `"Hi Friend"`.',
        options: [
          { textBn: '"হ্যালো বন্ধু"', textEn: '"Hi Friend"', isCorrect: true },
          { textBn: '"হ্যালো undefined"', textEn: '"Hi undefined"', isCorrect: false },
          { textBn: 'TypeError', textEn: 'TypeError', isCorrect: false },
          { textBn: 'null', textEn: 'null', isCorrect: false },
        ],
      },
    ],
  },
]
