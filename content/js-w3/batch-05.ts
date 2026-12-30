import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 5 (Lessons 21–25 — completes js-tutorial!):
 *   21. numbers         — JS Numbers
 *   22. arrays          — JS Arrays
 *   23. array-methods   — JS Array Methods
 *   24. array-iteration — JS Array Iteration
 *   25. dates           — JS Dates
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_05: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 21. JS Numbers
  // ────────────────────────────────────────────────────────────
  {
    slug: 'numbers',
    groupKey: 'js-tutorial',
    sortOrder: 21,
    titleBn: 'JavaScript নম্বর ও নম্বর মেথড (Numbers)',
    titleEn: 'JS Numbers',
    contentBn: `**JavaScript নম্বর** পূর্ণসংখ্যা (\`42\`) ও দশমিক (\`3.14\`)—দুই ধরনেরই একই \`number\` টাইপে রাখে। বাস্তব প্রজেক্টে স্ট্রিং থেকে সংখ্যায় রূপান্তর (\`Number()\`, \`parseInt()\`, \`parseFloat()\`), দশমিক ঠিক করা (\`.toFixed(2)\`), এবং অবৈধ হিসাব (\`NaN\`) ধরা খুব জরুরি।

## সবচেয়ে ব্যবহৃত নম্বর টুলগুলো

| টুল / মেথড | উদাহরণ → ফলাফল |
| --- | --- |
| \`Number("42")\` | \`42\` (অকার্যকর হলে \`NaN\`) |
| \`parseInt("48px")\` | \`48\` (পূর্ণসংখ্যা টেনে নেয়) |
| \`parseFloat("3.75kg")\` | \`3.75\` (দশমিকসহ টেনে নেয়) |
| \`(19.987).toFixed(2)\` | \`"19.99"\` *(স্ট্রিং রিটার্ন করে!)* |
| \`Number.isNaN(x)\` | \`x\` সত্যিই \`NaN\` কি না তা চেক করে |

## ফ্লোটিং-পয়েন্ট বিস্ময় ও \`toFixed()\` পরীক্ষা করো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const raw = 0.1 + 0.2;
      const fixedStr = raw.toFixed(2);
      const parsed = parseFloat('49.99 USD');

      document.getElementById('out').innerHTML =
        '0.1 + 0.2 = <strong>' + raw + '</strong><br>' +
        '.toFixed(2) = <strong>"' + fixedStr + '"</strong> (' + typeof fixedStr + ')<br>' +
        'Number(fixedStr) = <strong>' + Number(fixedStr) + '</strong><br>' +
        'parseFloat("49.99 USD") = <strong>' + parsed + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**\`.toFixed(2)\` সংখ্যা নয়, একটি স্ট্রিং রিটার্ন করে!** তাই \`(10.5).toFixed(2) + 5\` লিখলে \`15.50\` না হয়ে হবে \`"10.505"\`! আবার যোগ-বিয়োগ করতে হলে \`Number(price.toFixed(2))\` দিয়ে সংখ্যায় ফিরিয়ে নাও।
[[/warn]]

[[tip]]
\`0.1 + 0.2 === 0.3\` JavaScript-এ \`false\` (হয় \`0.30000000000000004\`)! টাকার হিসাবের সময় সবসময় **পয়সা/সেন্ট** (পূর্ণসংখ্যা) হিসেবে যোগ-বিয়োগ করো, তারপর শেষে ১০০ দিয়ে ভাগ করো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript numbers** use a single IEEE-754 floating-point type for both integers (\`42\`) and decimals (\`3.14\`). In real apps you constantly parse numeric text (\`Number()\`, \`parseFloat()\`), format decimals (\`.toFixed(2)\`), and catch invalid math (\`NaN\`).

## Everyday number helpers

| Helper | Example → Result |
| --- | --- |
| \`Number("42")\` | \`42\` (or \`NaN\` if invalid) |
| \`parseInt("48px", 10)\` | \`48\` (strips trailing unit) |
| \`parseFloat("3.75kg")\` | \`3.75\` (keeps decimals) |
| \`(19.987).toFixed(2)\` | \`"19.99"\` *(returns a string!)* |
| \`Number.isNaN(x)\` | Strict check for \`NaN\` |

## See the famous \`0.1 + 0.2\` quirk live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; font-family: monospace; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const raw = 0.1 + 0.2;
      const fixedStr = raw.toFixed(2);
      const parsed = parseFloat('49.99 USD');

      document.getElementById('out').innerHTML =
        '0.1 + 0.2 = <strong>' + raw + '</strong><br>' +
        '.toFixed(2) = <strong>"' + fixedStr + '"</strong> (' + typeof fixedStr + ')<br>' +
        'Number(fixedStr) = <strong>' + Number(fixedStr) + '</strong><br>' +
        'parseFloat("49.99 USD") = <strong>' + parsed + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**\`.toFixed(2)\` returns a string**, not a number! Adding \`(10.5).toFixed(2) + 5\` yields \`"10.505"\` instead of \`15.5\`. Wrap with \`Number(...)\` before doing further math.
[[/warn]]

[[tip]]
Avoid decimal drift in prices (\`0.1 + 0.2 === 0.30000000000000004\`) by storing money in integer **cents** while calculating, then dividing by \`100\` only when displaying.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`(10.5).toFixed(2) + 5` এর আউটপুট কী হবে?',
        questionEn: 'What does `(10.5).toFixed(2) + 5` evaluate to in JavaScript?',
        explanationBn: '`.toFixed(2)` রিটার্ন করে স্ট্রিং `"10.50"`, আর স্ট্রিংয়ের সাথে `5` যোগ হলে concatenation হয়ে দাঁড়ায় `"10.505"`।',
        explanationEn: '`.toFixed(2)` returns the string `"10.50"`, so `+ 5` concatenates it into `"10.505"`.',
        options: [
          { textBn: '"10.505"', textEn: '`"10.505"`', isCorrect: true },
          { textBn: '15.50', textEn: '`15.50`', isCorrect: false },
          { textBn: '15.5', textEn: '`15.5`', isCorrect: false },
          { textBn: 'NaN', textEn: '`NaN`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ফাংশনটি `"48px"` স্ট্রিং থেকে সংখ্যা `48` আলাদা করে বের করতে পারে?',
        questionEn: 'Which built-in function extracts the number `48` from the CSS string `"48px"`?',
        explanationBn: '`parseInt("48px", 10)` শুরু থেকে পূর্ণসংখ্যাটি পড়ে নিয়ে বাকি `"px"` অংশ বাদ দেয়। (`Number("48px")` দেয় `NaN`)।',
        explanationEn: '`parseInt("48px", 10)` reads leading digits and ignores trailing `"px"`, whereas `Number("48px")` returns `NaN`.',
        options: [
          { textBn: 'parseInt("48px", 10)', textEn: 'parseInt("48px", 10)', isCorrect: true },
          { textBn: 'Number("48px")', textEn: 'Number("48px")', isCorrect: false },
          { textBn: 'Math.strip("48px")', textEn: 'Math.strip("48px")', isCorrect: false },
          { textBn: '"48px".toNumber()', textEn: '"48px".toNumber()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 22. JS Arrays
  // ────────────────────────────────────────────────────────────
  {
    slug: 'arrays',
    groupKey: 'js-tutorial',
    sortOrder: 22,
    titleBn: 'JavaScript অ্যারে (Arrays)',
    titleEn: 'JS Arrays',
    contentBn: `**JavaScript অ্যারে** হলো একটি বিশেষ তালিকা যেখানে একসাথে অনেকগুলো মান (নাম, দাম, অবজেক্ট—যেকোনো কিছু) ক্রম অনুযায়ী জমা রাখা হয়। স্কয়ার ব্র্যাকেট \`[ ... ]\` দিয়ে তৈরি হয় এবং প্রতিটি উপাদানের ইনডেক্স শুরু হয় **\`0\`** থেকে!

## অ্যারের ৩টি মৌলিক তথ্য

- **Zero-indexed:** প্রথম আইটেম \`fruits[0]\`, দ্বিতীয় আইটেম \`fruits[1]\`।
- **\`.length\`:** মোট আইটেম সংখ্যা (শেষ আইটেমের ইনডেক্স সবসময় \`length - 1\`)।
- **\`.at(-1)\`:** লম্বা \`arr[arr.length - 1]\` না লিখে সরাসরি শেষ আইটেম পাওয়ার আধুনিক শর্টকাট!

## লাইভ শপিং তালিকায় অ্যারে ব্যবহার করো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const items = ['চা পাতা', 'দুধ', 'চিনি', 'এলাচ'];
      items[2] = 'ব্রাউন সুগার'; // ইনডেক্স ধরে বদলানো যায়!

      document.getElementById('out').innerHTML =
        'তালিকা: <strong>' + items.join(', ') + '</strong><br>' +
        'মোট আইটেম (.length): <strong>' + items.length + '</strong><br>' +
        'প্রথম [0]: <strong>' + items[0] + '</strong> | শেষ (.at(-1)): <strong>' + items.at(-1) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`const list = ['a', 'b'];\` এর পর \`list[5] = 'z'\` লিখলে মাঝখানের ২, ৩, ৪ নম্বর ঘর ফাঁকা (*empty slots / sparse array*) হয়ে যায়! নতুন আইটেম সবসময় **\`.push()\`** দিয়ে শেষে যোগ করো।
[[/warn]]

[[tip]]
অ্যারের সব উপাদান এক লাইনে সুন্দরভাবে দেখাতে \`items.join(', ')\` ব্যবহার করো—কমা আর স্পেস দিয়ে সাজিয়ে দেবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript arrays** hold ordered lists of values—strings, numbers, objects, or even other arrays—inside square brackets \`[ ... ]\`. Indexing starts at **\`0\`**, \`.length\` reports the item count, and \`.at(-1)\` grabs the final element cleanly.

## Array basics to memorize

- **Zero-based:** First item is \`arr[0]\`; last index is \`arr.length - 1\`.
- **Negative lookup:** \`arr.at(-1)\` fetches the last item without repeating \`arr.length\`.
- **Mutable elements:** Even a \`const\` array lets you update \`arr[2] = 'new'\`.

## Update and inspect an array live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const items = ['Tea', 'Milk', 'Sugar', 'Cardamom'];
      items[2] = 'Brown Sugar';

      document.getElementById('out').innerHTML =
        'Items: <strong>' + items.join(', ') + '</strong><br>' +
        'Count (.length): <strong>' + items.length + '</strong><br>' +
        'First [0]: <strong>' + items[0] + '</strong> | Last (.at(-1)): <strong>' + items.at(-1) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Assigning past the end (\`items[10] = 'Honey'\`) leaves empty *holes* in a sparse array and inflates \`.length\`. Always append items with **\`.push()\`**.
[[/warn]]

[[tip]]
Pair \`Array.isArray(x)\` whenever validating unknown data—remember \`typeof []\` returns \`"object"\`!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`const colors = ["লাল", "সবুজ", "নীল"];` হলে `colors.at(-1)` এবং `colors.length` এর মান কত?',
        questionEn: 'For `const colors = ["red", "green", "blue"];`, what are `colors.at(-1)` and `colors.length`?',
        explanationBn: '`at(-1)` সরাসরি শেষ আইটেম `"নীল"` দেয় এবং মোট উপাদান ৩টি হওয়ায় `.length` হলো `3`।',
        explanationEn: '`at(-1)` returns the last item `"blue"`, and `.length` counts all 3 items.',
        options: [
          { textBn: '"নীল" এবং 3', textEn: '`"blue"` and `3`', isCorrect: true },
          { textBn: '"লাল" এবং 3', textEn: '`"red"` and `3`', isCorrect: false },
          { textBn: '"নীল" এবং 2', textEn: '`"blue"` and `2`', isCorrect: false },
          { textBn: 'undefined এবং 3', textEn: '`undefined` and `3`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন মেথডটি একটি অ্যারের সব আইটেমকে `" | "` দিয়ে জোড়া দিয়ে একটি স্ট্রিং বানায়?',
        questionEn: 'Which array method joins all elements into one string separated by `" | "`?',
        explanationBn: '`arr.join(" | ")` প্রতিটি উপাদানের মাঝে নির্দিষ্ট সেপারেটর বসিয়ে একটি স্ট্রিং তৈরি করে।',
        explanationEn: '`.join(" | ")` combines every element into a single string with `" | "` between items.',
        options: [
          { textBn: 'arr.join(" | ")', textEn: 'arr.join(" | ")', isCorrect: true },
          { textBn: 'arr.split(" | ")', textEn: 'arr.split(" | ")', isCorrect: false },
          { textBn: 'arr.merge(" | ")', textEn: 'arr.merge(" | ")', isCorrect: false },
          { textBn: 'arr.glue(" | ")', textEn: 'arr.glue(" | ")', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 23. JS Array Methods
  // ────────────────────────────────────────────────────────────
  {
    slug: 'array-methods',
    groupKey: 'js-tutorial',
    sortOrder: 23,
    titleBn: 'JavaScript অ্যারে মেথড (Array Methods)',
    titleEn: 'JS Array Methods',
    contentBn: `**JavaScript অ্যারে মেথড** দিয়ে অ্যারের শুরু বা শেষে আইটেম যোগ/বাদ দেওয়া (\`push\`, \`pop\`, \`unshift\`, \`shift\`), নির্দিষ্ট অংশ কেটে নেওয়া (\`slice\`), অথবা মূল অ্যারে বদলে ফেলা (\`splice\`) যায়। **\`slice\` বনাম \`splice\`** পার্থক্যটা পরিষ্কার রাখলে অনেক বাগ থেকে বাঁচবে!

## সবচেয়ে কাজের অ্যারে মেথডসমূহ

| মেথড | মূল অ্যারে বদলায়? | কাজ |
| --- | --- | --- |
| \`.push()\` / \`.pop()\` | হ্যাঁ | শেষে আইটেম যোগ / বাদ দেয় |
| \`.unshift()\` / \`.shift()\` | হ্যাঁ | শুরুতে আইটেম যোগ / বাদ দেয় |
| \`.slice(start, end)\` | **না** (নতুন কপি দেয়!) | একটি অংশ কপি করে নেয় |
| \`.splice(start, del)\` | **হ্যাঁ** (মূল অ্যারে কাটে!) | মাঝখান থেকে মোছে বা নতুন আইটেম বসায় |
| \`.includes(val)\` | না | আইটেমটি আছে কি না (\`true\`/\`false\`) |

## লাইভ \`push\`, \`pop\` ও \`slice\` ডেমো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 6px 12px; margin-right: 6px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="pushBtn" type="button" style="background:#22c55e;color:#052e16;">push("ম্যাঙ্গো")</button>
    <button id="popBtn" type="button" style="background:#ef4444;color:#fff;">pop()</button>
    <div id="out"></div>

    <script>
      const fruits = ['আম', 'কলা', 'লিচু'];
      const out = document.getElementById('out');

      function render() {
        const firstTwo = fruits.slice(0, 2); // মূল অ্যারে অক্ষত!
        out.innerHTML =
          'মূল অ্যারে: <strong>[' + fruits.join(', ') + ']</strong><br>' +
          'slice(0, 2): <strong>[' + firstTwo.join(', ') + ']</strong>';
      }
      render();

      document.getElementById('pushBtn').addEventListener('click', () => { fruits.push('ম্যাঙ্গো'); render(); });
      document.getElementById('popBtn').addEventListener('click', () => { fruits.pop(); render(); });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**কখনোই সংখ্যা সাজাতে শুধু \`nums.sort()\` লিখো না!** ডিফল্ট \`.sort()\` সবকিছুকে স্ট্রিং ধরে বর্ণানুক্রমে সাজায়, তাই \`[10, 2, 100]\` হয়ে যায় \`[10, 100, 2]\`! সবসময় কম্পারেটর দাও: **\`nums.sort((a, b) => a - b)\`**!
[[/warn]]

[[tip]]
নতুন আধুনিক মেথড **\`.toSorted()\`** এবং **\`.toReversed()\`** মূল অ্যারে না বদলেই নতুন সাজানো বা উল্টানো কপি রিটার্ন করে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript array methods** handle adding, removing, slicing, and searching list items cleanly. Knowing which methods **mutate** the original array (\`push\`, \`pop\`, \`splice\`, \`sort\`) versus return a **fresh copy** (\`slice\`, \`concat\`, \`toSorted\`) prevents nasty state bugs.

## Mutating vs non-mutating cheat sheet

| Method | Mutates original? | Job |
| --- | --- | --- |
| \`.push()\` / \`.pop()\` | Yes | Add / remove at the end |
| \`.unshift()\` / \`.shift()\` | Yes | Add / remove at the start |
| \`.slice(start, end)\` | **No** (returns copy) | Extract a sub-array |
| \`.splice(start, count)\` | **Yes** | Delete or insert in place |
| \`.includes(val)\` | No | Returns \`true\` if present |

## Play with \`push()\`, \`pop()\`, and \`slice()\` live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 6px 12px; margin-right: 6px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="pushBtn" type="button" style="background:#22c55e;color:#052e16;">push("Mango")</button>
    <button id="popBtn" type="button" style="background:#ef4444;color:#fff;">pop()</button>
    <div id="out"></div>

    <script>
      const fruits = ['Apple', 'Banana', 'Cherry'];
      const out = document.getElementById('out');

      function render() {
        const firstTwo = fruits.slice(0, 2); // leaves original intact
        out.innerHTML =
          'Original: <strong>[' + fruits.join(', ') + ']</strong><br>' +
          'slice(0, 2): <strong>[' + firstTwo.join(', ') + ']</strong>';
      }
      render();

      document.getElementById('pushBtn').addEventListener('click', () => { fruits.push('Mango'); render(); });
      document.getElementById('popBtn').addEventListener('click', () => { fruits.pop(); render(); });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Never sort numbers with bare **\`.sort()\`**! It compares values alphabetically as strings, turning \`[10, 2, 100]\` into \`[10, 100, 2]\`. Always pass a comparator: **\`nums.sort((a, b) => a - b)\`**.
[[/warn]]

[[tip]]
Need a sorted copy without touching the original array? Use \`[...nums].sort((a, b) => a - b)\` or ES2023 **\`nums.toSorted((a, b) => a - b)\`**.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন মেথডটি মূল অ্যারে পরিবর্তন না করেই একটি নির্দিষ্ট অংশের নতুন কপি রিটার্ন করে?',
        questionEn: 'Which method copies a portion of an array WITHOUT mutating the original array?',
        explanationBn: '`.slice()` মূল অ্যারে অক্ষত রেখে নতুন কপি দেয়, আর `.splice()` মূল অ্যারে থেকেই আইটেম কেটে বা যোগ করে দেয়।',
        explanationEn: '`.slice()` returns a shallow copy without modifying the source array, unlike `.splice()`.',
        options: [
          { textBn: '.slice()', textEn: '.slice()', isCorrect: true },
          { textBn: '.splice()', textEn: '.splice()', isCorrect: false },
          { textBn: '.pop()', textEn: '.pop()', isCorrect: false },
          { textBn: '.shift()', textEn: '.shift()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`[10, 2, 100]` সংখ্যাগুলোকে ছোট থেকে বড় সাজানোর সঠিক কোড কোনটি?',
        questionEn: 'Which expression sorts `[10, 2, 100]` numerically from smallest to largest?',
        explanationBn: 'কম্পারেটর `(a, b) => a - b` না দিলে `.sort()` স্ট্রিং হিসেবে সাজিয়ে `[10, 100, 2]` করে ফেলে।',
        explanationEn: 'Passing `(a, b) => a - b` forces numeric sorting (`[2, 10, 100]`) instead of string sorting.',
        options: [
          { textBn: '[10, 2, 100].sort((a, b) => a - b)', textEn: '[10, 2, 100].sort((a, b) => a - b)', isCorrect: true },
          { textBn: '[10, 2, 100].sort()', textEn: '[10, 2, 100].sort()', isCorrect: false },
          { textBn: '[10, 2, 100].sortNumeric()', textEn: '[10, 2, 100].sortNumeric()', isCorrect: false },
          { textBn: '[10, 2, 100].reverse()', textEn: '[10, 2, 100].reverse()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 24. JS Array Iteration
  // ────────────────────────────────────────────────────────────
  {
    slug: 'array-iteration',
    groupKey: 'js-tutorial',
    sortOrder: 24,
    titleBn: 'JavaScript অ্যারে ইটারেশন (map, filter, reduce)',
    titleEn: 'JS Array Iteration',
    contentBn: `**JavaScript অ্যারে ইটারেশন** মেথডগুলো (\`map\`, \`filter\`, \`find\`, \`reduce\`) দিয়ে \`for\` লুপ না লিখেই যেকোনো তালিকা রূপান্তর, ছাঁকাই, খোঁজা ও যোগফল বের করা যায়। আধুনিক React, Next.js ও যেকোনো JS প্রজেক্টে এই ৪টি মেথড সবচেয়ে বেশি কাজে লাগে!

## ৪টি সুপারপাওয়ার মেথড

| মেথড | কী করে | আউটপুট |
| --- | --- | --- |
| \`.map()\` | প্রতিটি আইটেমকে বদলে নতুন রূপ দেয় | একই দৈর্ঘ্যের নতুন অ্যারে |
| \`.filter()\` | শর্ত মানা আইটেমগুলো রেখে বাকি বাদ দেয় | ছোট বা সমান নতুন অ্যারে |
| \`.find()\` | শর্ত মানা **প্রথম** আইটেমটি খুঁজে দেয় | একটি আইটেম (বা \`undefined\`) |
| \`.reduce()\` | সব আইটেম মিলিয়ে **একটি** ফলাফল বানায় | যোগফল, অবজেক্ট বা মান |

## লাইভ কার্ট ফিল্টার ও মোট বিল হিসাব

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const cart = [
        { name: 'কিবোর্ড', price: 1200, inStock: true },
        { name: 'মাউস', price: 500, inStock: false },
        { name: 'স্ট্যান্ড', price: 800, inStock: true },
      ];

      const available = cart.filter((item) => item.inStock);
      const names = available.map((item) => item.name);
      const total = available.reduce((sum, item) => sum + item.price, 0);

      document.getElementById('out').innerHTML =
        'স্টকে আছে: <strong>' + names.join(', ') + '</strong><br>' +
        'মোট দাম (.reduce): <strong>' + total + ' টাকা</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**\`.reduce()\`-এ সবসময় প্রাথমিক মান (\`0\`, \`{}\`, বা \`[]\`) দাও!** খালি অ্যারের ওপর প্রাথমিক মান ছাড়া \`.reduce()\` চালালে সরাসরি \`TypeError: Reduce of empty array with no initial value\` ছুড়ে দেয়!
[[/warn]]

[[tip]]
নতুন অ্যারে বানাতে হলে **\`.map()\`** ব্যবহার করো; আর শুধু কোনো সাইড ইফেক্ট (যেমন কনসোলে প্রিন্ট করা) চাইলে **\`.forEach()\`**—কারণ \`.forEach()\` সবসময় \`undefined\` রিটার্ন করে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript array iteration** methods—\`.map()\`, \`.filter()\`, \`.find()\`, and \`.reduce()\`—let you transform, filter, search, and total lists cleanly without verbose index loops. If you plan to write React or modern web apps, these four methods are your daily bread and butter.

## The big 4 array methods

| Method | Purpose | Returns |
| --- | --- | --- |
| \`.map()\` | Transforms every item | New array (same length) |
| \`.filter()\` | Keeps items matching a test | New array (0 to N items) |
| \`.find()\` | Gets the **first** match | Single item (or \`undefined\`) |
| \`.reduce()\` | Folds list into one result | Sum, object, or value |

## Chain \`filter()\`, \`map()\`, and \`reduce()\` live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const cart = [
        { name: 'Keyboard', price: 65, inStock: true },
        { name: 'Mouse', price: 25, inStock: false },
        { name: 'Stand', price: 40, inStock: true },
      ];

      const available = cart.filter((item) => item.inStock);
      const names = available.map((item) => item.name);
      const total = available.reduce((sum, item) => sum + item.price, 0);

      document.getElementById('out').innerHTML =
        'In stock: <strong>' + names.join(', ') + '</strong><br>' +
        'Total (.reduce): <strong>$' + total + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Always supply an **initial value** (like \`0\`) to \`.reduce((sum, n) => sum + n, 0)\`. Calling \`.reduce()\` without one on an empty array crashes with a \`TypeError\`.
[[/warn]]

[[tip]]
Need a transformed array back? Pick **\`.map()\`**—\`.forEach()\` always returns \`undefined\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`[1, 2, 3].forEach((n) => n * 2)` কী রিটার্ন করে?',
        questionEn: 'What does `[1, 2, 3].forEach((n) => n * 2)` return?',
        explanationBn: '`.forEach()` কখনোই নতুন অ্যারে তৈরি করে না—সবসময় `undefined` রিটার্ন করে। নতুন অ্যারে চাইলে `.map()` ব্যবহার করতে হয়।',
        explanationEn: '`.forEach()` executes side effects and always returns `undefined`. Use `.map()` to build a new array.',
        options: [
          { textBn: 'undefined', textEn: 'undefined', isCorrect: true },
          { textBn: '[2, 4, 6]', textEn: '[2, 4, 6]', isCorrect: false },
          { textBn: '[1, 2, 3]', textEn: '[1, 2, 3]', isCorrect: false },
          { textBn: '6', textEn: '6', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন মেথডটি শর্ত মিললে পুরো তালিকা না ঘুরে শুধু প্রথম মিল পাওয়া আইটেমটি রিটার্ন করে?',
        questionEn: 'Which method stops at and returns the FIRST item matching a condition?',
        explanationBn: '`.find()` প্রথম ম্যাচ পাওয়া আইটেমটি ফেরত দেয় (না পেলে `undefined`), যেখানে `.filter()` সবগুলো ম্যাচের অ্যারে ফেরত দেয়।',
        explanationEn: '`.find()` returns the first matching element (or `undefined`), while `.filter()` returns an array of all matches.',
        options: [
          { textBn: '.find()', textEn: '.find()', isCorrect: true },
          { textBn: '.filter()', textEn: '.filter()', isCorrect: false },
          { textBn: '.map()', textEn: '.map()', isCorrect: false },
          { textBn: '.reduce()', textEn: '.reduce()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 25. JS Dates
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dates',
    groupKey: 'js-tutorial',
    sortOrder: 25,
    titleBn: 'JavaScript তারিখ ও সময় (Dates)',
    titleEn: 'JS Dates',
    contentBn: `**JavaScript \`Date\`** অবজেক্ট দিয়ে বর্তমান তারিখ, সময়, বছর, মাস ও দিন পড়া এবং সুন্দর ফরম্যাটে দেখানো যায়। \`new Date()\` কল করলেই ইউজারের ডিভাইসের বর্তমান সময় পাওয়া যায়—আর \`toLocaleDateString()\` দিয়ে সরাসরি বাংলা বা ইংরেজিতে সুন্দরভাবে ফরম্যাট করা যায়!

## \`Date\` থেকে তথ্য নেওয়ার প্রধান মেথড

| মেথড | কী দেয় | মনে রাখার বিষয় |
| --- | --- | --- |
| \`.getFullYear()\` | ৪-অঙ্কের বছর (\`2026\`) | সবসময় সঠিক |
| \`.getMonth()\` | মাস (**\`0\`–\`11\`**!) | জানুয়ারি = \`0\`, ডিসেম্বর = \`11\` (তাই \`+ 1\` করো!) |
| \`.getDate()\` | মাসের দিন (\`1\`–\`31\`) | সরাসরি তারিখ |
| \`.getDay()\` | সপ্তাহের বার (\`0\`–\`6\`) | রবিবার = \`0\` |
| \`Date.now()\` | বর্তমান টাইমস্ট্যাম্প (ms) | সময়ের পার্থক্য মাপতে দারুণ |

## লাইভ ডিজিটাল ঘড়ি ও তারিখ

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .clock { padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; max-width: 300px; line-height: 1.7; }
      .time { font-size: 22px; font-weight: bold; color: #4ade80; font-family: monospace; }
    </style>
  </head>
  <body>
    <div class="clock">
      <div id="dateText"></div>
      <div id="timeText" class="time"></div>
    </div>

    <script>
      function updateClock() {
        const now = new Date();
        const bnDate = now.toLocaleDateString('bn-BD', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });
        document.getElementById('dateText').textContent = bnDate;
        document.getElementById('timeText').textContent = now.toLocaleTimeString('en-US');
      }
      updateClock();
      setInterval(updateClock, 1000);
    </script>
  </body>
</html>
\`\`\`

[[warn]]
JavaScript-এ **মাসের ইনডেক্স \`0\` থেকে শুরু হয়!** তাই \`now.getMonth()\` ডিসেম্বরের জন্য \`12\` না দিয়ে \`11\` দেয়! মানুষের পড়ার জন্য সবসময় **\`now.getMonth() + 1\`** লেখো।
[[/warn]]

[[tip]]
দুটি তারিখের মধ্যে কত দিন বাকি তা বের করতে \`(target - now) / (1000 * 60 * 60 * 24)\` হিসাব করো—এক দিনে ঠিক \`86,400,000\` মিলিসেকেন্ড থাকে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript \`Date\`** objects capture timestamps, read calendar parts (\`getFullYear\`, \`getMonth\`, \`getDate\`), and format human-friendly dates via \`toLocaleDateString()\`. Just watch out for the single classic quirk: **months are zero-indexed** (\`0\` = January, \`11\` = December).

## Essential Date getters

| Method | Returns | Watch out |
| --- | --- | --- |
| \`.getFullYear()\` | 4-digit year (\`2026\`) | Reliable |
| \`.getMonth()\` | Month **\`0\`–\`11\`** | Add \`+ 1\` for display! |
| \`.getDate()\` | Day of month (\`1\`–\`31\`) | Standard 1-based |
| \`.getDay()\` | Day of week (\`0\`–\`6\`) | Sunday = \`0\` |
| \`Date.now()\` | Unix ms timestamp | Great for elapsed timers |

## Run a live digital clock

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .clock { padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; max-width: 300px; line-height: 1.7; }
      .time { font-size: 22px; font-weight: bold; color: #4ade80; font-family: monospace; }
    </style>
  </head>
  <body>
    <div class="clock">
      <div id="dateText"></div>
      <div id="timeText" class="time"></div>
    </div>

    <script>
      function updateClock() {
        const now = new Date();
        document.getElementById('dateText').textContent = now.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
        document.getElementById('timeText').textContent = now.toLocaleTimeString('en-US');
      }
      updateClock();
      setInterval(updateClock, 1000);
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**\`getMonth()\` returns \`0\` for January and \`11\` for December.** Always add \`+ 1\` when formatting numeric dates like \`MM/DD/YYYY\`.
[[/warn]]

[[tip]]
Need to display dates cleanly across regions? Prefer \`Intl.DateTimeFormat\` or \`.toLocaleDateString(locale, options)\` over manual string glue.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ `new Date("2026-01-15").getMonth()` কোন সংখ্যা রিটার্ন করে?',
        questionEn: 'What number does `new Date("2026-01-15").getMonth()` return?',
        explanationBn: '`getMonth()` শূন্য-ভিত্তিক (`0` থেকে `11`)—তাই জানুয়ারির জন্য `0` রিটার্ন করে।',
        explanationEn: '`getMonth()` is zero-indexed (`0` = January, `11` = December), so January returns `0`.',
        options: [
          { textBn: '0', textEn: '0', isCorrect: true },
          { textBn: '1', textEn: '1', isCorrect: false },
          { textBn: '15', textEn: '15', isCorrect: false },
          { textBn: '12', textEn: '12', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনটি কোনো নতুন `Date` অবজেক্ট তৈরি না করেই সরাসরি বর্তমান Unix মিলিসেকেন্ড টাইমস্ট্যাম্প দেয়?',
        questionEn: 'Which static call returns the current timestamp in milliseconds without constructing a `Date` instance?',
        explanationBn: '`Date.now()` সরাসরি ১৯৭০ সালের ১ জানুয়ারি থেকে বর্তমান পর্যন্ত মোট মিলিসেকেন্ড সংখ্যা রিটার্ন করে।',
        explanationEn: '`Date.now()` returns the current millisecond timestamp directly without allocating a `Date` object.',
        options: [
          { textBn: 'Date.now()', textEn: 'Date.now()', isCorrect: true },
          { textBn: 'Date.current()', textEn: 'Date.current()', isCorrect: false },
          { textBn: 'Time.ms()', textEn: 'Time.ms()', isCorrect: false },
          { textBn: 'new Date.year()', textEn: 'new Date.year()', isCorrect: false },
        ],
      },
    ],
  },
]
