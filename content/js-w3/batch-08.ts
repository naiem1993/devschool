import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 8 (Lessons 36–40 — opens js-modern!):
 *   36. arrow-functions — JS Arrow Functions
 *   37. destructuring   — JS Destructuring
 *   38. spread-rest     — JS Spread & Rest
 *   39. json            — JS JSON
 *   40. error-handling  — JS Error Handling (try/catch)
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_08: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 36. JS Arrow Functions
  // ────────────────────────────────────────────────────────────
  {
    slug: 'arrow-functions',
    groupKey: 'js-modern',
    sortOrder: 36,
    titleBn: 'JavaScript Arrow Functions (`=>`)',
    titleEn: 'JS Arrow Functions',
    contentBn: `**JavaScript Arrow Function (\`=>\`)** হলো ফাংশন লেখার আধুনিক, সংক্ষিপ্ত ES6 সিনট্যাক্স। কলব্যাক (\`.map()\`, \`.filter()\`, ইভেন্ট লিসেনার) লেখার সময় কোড অনেক ছোট ও পরিষ্কার করে, আর এর ভেতরে নিজস্ব \`this\` না থেকে বাইরের স্কোপের \`this\` ধরে রাখে (**lexical \`this\`**)।

## সাধারণ ফাংশন বনাম Arrow Function

| কাজ | সাধারণ ফাংশন | Arrow Function |
| --- | --- | --- |
| এক লাইনে রিটার্ন | \`function add(a, b) { return a + b; }\` | \`const add = (a, b) => a + b;\` |
| একটি প্যারামিটার | \`function sq(x) { return x * x; }\` | \`const sq = x => x * x;\` |
| অবজেক্ট রিটার্ন | \`function make(n) { return { name: n }; }\` | \`const make = n => ({ name: n });\` |
| নিজস্ব \`this\` | আছে (কল অনুযায়ী বদলায়) | নেই (বাইরের স্কোপের \`this\` নেয়) |

## লাইভ \`.map()\` ও \`.filter()\`-এ Arrow Function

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
      const prices = [120, 450, 80, 600, 250];
      const withVat = prices.map((p) => Math.round(p * 1.15));
      const expensive = withVat.filter((p) => p >= 200);
      const makeBadge = (price) => ({ label: price + ' টাকা', premium: price >= 500 });

      const sample = makeBadge(expensive[0]);

      document.getElementById('out').innerHTML =
        'ভ্যাটসহ দাম: ' + withVat.join(', ') + '<br>' +
        '২০০ বা বেশি: ' + expensive.join(', ') + '<br>' +
        'অবজেক্ট রিটার্ন: ' + sample.label + ' (premium: ' + sample.premium + ')';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Arrow ফাংশনে সরাসরি অবজেক্ট রিটার্ন করতে গেলে \`() => { name: "Rafi" }\` লিখলে **\`undefined\`** রিটার্ন হবে—কারণ JavaScript কার্লি ব্রেস \`{}\`-কে ফাংশন বডি ভেবে বসে! সবসময় প্রথম বন্ধনীতে মুড়ে লেখো: \`() => ({ name: "Rafi" })\`।
[[/warn]]

[[tip]]
অবজেক্টের মেথডের ভেতরে \`this.name\` পড়তে হলে সাধারণ মেথড শর্টহ্যান্ড (\`greet() { return this.name; }\`) ব্যবহার করো; arrow function দিলে সেখানে বাইরের স্কোপের \`this\` চলে আসবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript arrow functions (\`=>\`)** give you a concise ES6 syntax for writing functions—especially inside callbacks like \`.map()\`, \`.filter()\`, and event listeners. Just as important, they inherit **lexical \`this\`** from the surrounding scope instead of creating their own.

## Classic function vs arrow function

| Pattern | Classic | Arrow |
| --- | --- | --- |
| Implicit return | \`function add(a, b) { return a + b; }\` | \`const add = (a, b) => a + b;\` |
| Single param | \`function sq(x) { return x * x; }\` | \`const sq = x => x * x;\` |
| Return object | \`function make(n) { return { name: n }; }\` | \`const make = n => ({ name: n });\` |
| Own \`this\` | Yes (depends on caller) | No (lexical from outer scope) |

## Chain \`.map()\`, \`.filter()\`, and object returns with arrows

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
      const prices = [120, 450, 80, 600, 250];
      const withTax = prices.map((p) => Math.round(p * 1.15));
      const over200 = withTax.filter((p) => p >= 200);
      const makeBadge = (price) => ({ label: '$' + price, premium: price >= 500 });

      const sample = makeBadge(over200[0]);

      document.getElementById('out').innerHTML =
        'With tax: ' + withTax.join(', ') + '<br>' +
        'Over $200: ' + over200.join(', ') + '<br>' +
        'Object return: ' + sample.label + ' (premium: ' + sample.premium + ')';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Returning an object literal from a concise arrow function **requires parentheses**: \`() => ({ id: 1 })\`. Without them, \`() => { id: 1 }\` parses \`{}\` as a function body and returns \`undefined\`.
[[/warn]]

[[tip]]
Avoid arrow functions for plain object methods that read \`this\` (like \`user.greet\`). Use method shorthand (\`greet() { return this.name; }\`) instead.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন arrow function-টি সরাসরি `{ name: "Asha" }` অবজেক্ট রিটার্ন করবে?',
        questionEn: 'Which arrow function correctly returns the object `{ name: "Asha" }`?',
        explanationBn: 'অবজেক্ট লিটারাল সরাসরি রিটার্ন করতে হলে `{}`-কে প্রথম বন্ধনী `({ ... })` দিয়ে ঘিরতে হয়।',
        explanationEn: 'Wrapping the object literal in parentheses `({ name: "Asha" })` distinguishes it from a function body block.',
        options: [
          { textBn: 'const getUser = () => ({ name: "Asha" });', textEn: '`const getUser = () => ({ name: "Asha" });`', isCorrect: true },
          { textBn: 'const getUser = () => { name: "Asha" };', textEn: '`const getUser = () => { name: "Asha" };`', isCorrect: false },
          { textBn: 'const getUser = => { return name: "Asha"; };', textEn: '`const getUser = => { return name: "Asha"; };`', isCorrect: false },
          { textBn: 'const getUser = () => [ name: "Asha" ];', textEn: '`const getUser = () => [ name: "Asha" ];`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সাধারণ ফাংশনের তুলনায় Arrow Function-এ `this` কীভাবে কাজ করে?',
        questionEn: 'How does `this` behave inside an arrow function compared to a regular function?',
        explanationBn: 'Arrow ফাংশনের নিজস্ব `this` নেই; এটি চারপাশের (lexical) স্কোপ থেকে `this` উত্তরাধিকারসূত্রে নেয়।',
        explanationEn: 'Arrow functions do not bind their own `this`—they inherit it lexically from the enclosing scope.',
        options: [
          { textBn: 'বাইরের স্কোপের `this` ধরে রাখে (lexical `this`)', textEn: 'Inherits `this` from the enclosing scope', isCorrect: true },
          { textBn: 'সবসময় `null` হয়', textEn: 'Is always `null`', isCorrect: false },
          { textBn: 'সবসময় `button` এলিমেন্টকে বোঝায়', textEn: 'Always points to the global `Array`', isCorrect: false },
          { textBn: 'Arrow ফাংশনে `this` লেখা নিষিদ্ধ (SyntaxError)', textEn: 'Throws a SyntaxError if `this` appears', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 37. JS Destructuring
  // ────────────────────────────────────────────────────────────
  {
    slug: 'destructuring',
    groupKey: 'js-modern',
    sortOrder: 37,
    titleBn: 'JavaScript Destructuring (অবজেক্ট ও অ্যারে)',
    titleEn: 'JS Destructuring',
    contentBn: `**JavaScript Destructuring** হলো অবজেক্ট বা অ্যারের ভেতর থেকে দরকারি মানগুলোকে **এক লাইনেই আলাদা ভ্যারিয়েবলে** বের করে আনার আধুনিক উপায়। React প্রপস, API রেসপন্স ও ফাংশন প্যারামিটারের কোড এতে অনেক ঝকঝকে হয়ে যায়।

## সবচেয়ে কাজের ৪টি প্যাটার্ন

- **অবজেক্ট আনপ্যাকিং:** \`const { name, role } = user;\`
- **রিনেম করা:** \`const { name: userName } = user;\`
- **ডিফল্ট মান:** \`const { theme = 'dark' } = settings;\`
- **অ্যারে ও সোয়াপ:** \`const [first, , third] = items;\` এবং \`[a, b] = [b, a];\`

## লাইভ Destructuring ডেমো চালাও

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
      const student = { name: 'তানিয়া', score: 92, track: 'JavaScript' };
      const { name: studentName, score, badge = 'Learner' } = student;

      const topColors = ['#38bdf8', '#f59e0b', '#4ade80'];
      const [primary, , accent] = topColors;

      let a = 1, b = 9;
      [a, b] = [b, a];

      document.getElementById('out').innerHTML =
        'শিক্ষার্থী: ' + studentName + ' | স্কোর: ' + score + ' | ব্যাজ: ' + badge + '<br>' +
        'রঙ: ' + primary + ' ও ' + accent + '<br>' +
        'সোয়াপের পর: a = ' + a + ', b = ' + b;
    </script>
  </body>
</html>
\`\`\`

[[tip]]
ফাংশন প্যারামিটারেই destructuring করলে (\`function card({ title, price = 0 })\`) ফাংশনের ভেতরে বারবার \`props.title\` লিখতে হয় না এবং কী কী ডেটা লাগবে তা দেখেই বোঝা যায়!
[[/tip]]

[[warn]]
অবজেক্ট destructuring-এ **চাবির নাম (key)** হুবহু মিলতে হয়; ভুল নাম দিলে \`undefined\` পাবে। আর ডিফল্ট মান \`= 'dark'\` কেবল মান \`undefined\` হলে কাজ করে (\`null\` হলে নয়!)।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript destructuring** unpacks values from objects and arrays straight into distinct variables in a single line. It keeps API response handling, configuration objects, and component parameters crisp and self-documenting.

## Four patterns you'll use daily

- **Object unpack:** \`const { name, role } = user;\`
- **Rename on the fly:** \`const { name: userName } = user;\`
- **Default fallback:** \`const { theme = 'dark' } = settings;\`
- **Array skip & swap:** \`const [first, , third] = items;\` and \`[a, b] = [b, a];\`

## Unpack objects, skip array slots, and swap variables live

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
      const student = { name: 'Tania', score: 92, track: 'JavaScript' };
      const { name: studentName, score, badge = 'Learner' } = student;

      const topColors = ['#38bdf8', '#f59e0b', '#4ade80'];
      const [primary, , accent] = topColors;

      let a = 1, b = 9;
      [a, b] = [b, a];

      document.getElementById('out').innerHTML =
        'Student: ' + studentName + ' | Score: ' + score + ' | Badge: ' + badge + '<br>' +
        'Colors: ' + primary + ' & ' + accent + '<br>' +
        'After swap: a = ' + a + ', b = ' + b;
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Destructure right in function signatures (\`function renderCard({ title, price = 0 }) { ... }\`) so callers immediately see the expected shape without reading the entire body.
[[/tip]]

[[warn]]
Default values in destructuring only trigger when the property is strictly \`undefined\`—if the value is \`null\`, the default will **not** apply.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`const { title: bookTitle } = { title: "JS Guide" };` চালানোর পর কোন ভ্যারিয়েবলটি তৈরি হবে?',
        questionEn: 'After `const { title: bookTitle } = { title: "JS Guide" };`, which variable is defined?',
        explanationBn: '`title: bookTitle` মানে অবজেক্টের `title` প্রোপার্টির মান নিয়ে `bookTitle` নামে নতুন ভ্যারিয়েবল তৈরি করা (`title` নিজে তৈরি হয় না)।',
        explanationEn: 'The alias `title: bookTitle` creates a variable named `bookTitle` only; `title` is not bound.',
        options: [
          { textBn: 'শুধু `bookTitle` ("JS Guide")', textEn: 'Only `bookTitle` (`"JS Guide"`)', isCorrect: true },
          { textBn: 'শুধু `title` ("JS Guide")', textEn: 'Only `title` (`"JS Guide"`)', isCorrect: false },
          { textBn: '`title` ও `bookTitle` দুটোই', textEn: 'Both `title` and `bookTitle`', isCorrect: false },
          { textBn: 'কোনোটাই নয় (SyntaxError)', textEn: 'Neither (SyntaxError)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`const { role = "member" } = { role: null };` হলে `role`-এর মান কত হবে?',
        questionEn: 'What is `role` after `const { role = "member" } = { role: null };`?',
        explanationBn: 'Destructuring-এর ডিফল্ট মান কেবল `undefined`-এর ক্ষেত্রে কাজ করে; `null` একটি নির্দিষ্ট মান হওয়ায় `role` হবে `null`।',
        explanationEn: 'Destructuring defaults only activate on `undefined`, so explicit `null` stays `null`.',
        options: [
          { textBn: 'null', textEn: '`null`', isCorrect: true },
          { textBn: '"member"', textEn: '`"member"`', isCorrect: false },
          { textBn: 'undefined', textEn: '`undefined`', isCorrect: false },
          { textBn: '""', textEn: '`""`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 38. JS Spread & Rest
  // ────────────────────────────────────────────────────────────
  {
    slug: 'spread-rest',
    groupKey: 'js-modern',
    sortOrder: 38,
    titleBn: 'JavaScript Spread ও Rest অপারেটর (`...`)',
    titleEn: 'JS Spread & Rest',
    contentBn: `একই তিনটি ডট **\`...\`** JavaScript-এ ব্যবহারের জায়গাভেদে দুটি দারুণ কাজ করে—**Spread** অ্যারে বা অবজেক্টকে ছড়িয়ে নতুন কপি বানায়/জোড়া দেয়, আর **Rest** বাকি সব উপাদান বা আর্গুমেন্টকে একসাথে একটি অ্যারেতে গুটিয়ে রাখে!

## Spread বনাম Rest — মনে রাখার সহজ উপায়

- **Spread (\`...\` ডানপাশে বা কল করার সময়):** একটি পাত্র খুলে ভেতরের জিনিসগুলো ছড়িয়ে দেওয়া—\`[...a, ...b]\`, \`{ ...user, role: 'admin' }\`।
- **Rest (\`...\` প্যারামিটার বা destructuring-এর বামপাশে):** বাকি সব জিনিস একটি পাত্রে গুটিয়ে নেওয়া—\`function sum(...nums)\`, \`const [head, ...tail] = list\`।

## লাইভ কার্ট মার্জ ও Rest প্যারামিটার ডেমো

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
      // Spread: মূল অ্যারে না বদলে নতুন কপি ও মার্জ
      const base = ['HTML', 'CSS'];
      const fullStack = [...base, 'JavaScript', 'React'];

      // Spread: অবজেক্ট আপডেট
      const user = { name: 'নাবিল', role: 'student' };
      const updated = { ...user, role: 'mentor' };

      // Rest: যত ইচ্ছা আর্গুমেন্ট যোগ করা
      const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);

      document.getElementById('out').innerHTML =
        'base (অপরিবর্তিত): ' + base.join(', ') + '<br>' +
        'fullStack: ' + fullStack.join(', ') + '<br>' +
        'user.role → updated.role: ' + user.role + ' → ' + updated.role + '<br>' +
        'sum(5, 10, 15, 20) = <strong>' + sum(5, 10, 15, 20) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Spread (**\`{ ...obj }\`**) শুধু **shallow copy** তৈরি করে! ভেতরে যদি নেস্টেড অবজেক্ট থাকে (যেমন \`user.address.city\`), তবে সেটি কপি না হয়ে একই রেফারেন্সে থেকে যাবে। গভীর কপির জন্য আধুনিক **\`structuredClone(obj)\`** ব্যবহার করো।
[[/warn]]

[[tip]]
ফাংশনে Rest প্যারামিটার (\`...rest\`) সবসময় **সবার শেষে** লিখতে হয়—যেমন \`function log(title, ...tags)\`।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The exact same three dots **\`...\`** serve two complementary roles depending on position. **Spread** expands an iterable or object into a new container (\`[...a, ...b]\`, \`{ ...user, active: true }\`), while **Rest** gathers remaining items or arguments into an array (\`function sum(...nums)\`).

## Spread vs Rest at a glance

- **Spread** unpacks values outward when constructing arrays, objects, or calling functions.
- **Rest** collects leftover elements inward inside function parameters or destructuring targets.

## Merge immutably with Spread and sum flexibly with Rest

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
      // Spread: immutable merge without mutating original array
      const base = ['HTML', 'CSS'];
      const fullStack = [...base, 'JavaScript', 'React'];

      // Spread: non-mutating object override
      const user = { name: 'Nabil', role: 'student' };
      const updated = { ...user, role: 'mentor' };

      // Rest: accept any number of numeric args
      const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);

      document.getElementById('out').innerHTML =
        'base (unchanged): ' + base.join(', ') + '<br>' +
        'fullStack: ' + fullStack.join(', ') + '<br>' +
        'user.role -> updated.role: ' + user.role + ' -> ' + updated.role + '<br>' +
        'sum(5, 10, 15, 20) = <strong>' + sum(5, 10, 15, 20) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Spread only makes a **shallow copy**—nested objects inside \`{ ...user }\` still share the same reference. When you need a true deep copy of nested data, use **\`structuredClone(obj)\`**.
[[/warn]]

[[tip]]
A rest parameter must always be the **last** item in a parameter list or destructuring pattern (e.g., \`function log(level, ...messages)\`).
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন লাইনটি মূল `user` অবজেক্টটি পরিবর্তন না করেই `role` বদলে `"admin"` করে নতুন অবজেক্ট বানায়?',
        questionEn: 'Which expression creates a **new** object with `role` updated to `"admin"` without mutating `user`?',
        explanationBn: '`{ ...user, role: "admin" }` আগে `user`-এর সব প্রোপার্টি কপি করে এবং পরে `role` ওভাররাইড করে নতুন অবজেক্ট তৈরি করে।',
        explanationEn: 'Spreading `...user` first and putting `role: "admin"` after creates a fresh copy with the override applied.',
        options: [
          { textBn: 'const next = { ...user, role: "admin" };', textEn: '`const next = { ...user, role: "admin" };`', isCorrect: true },
          { textBn: 'const next = { role: "admin", ...user };', textEn: '`const next = { role: "admin", ...user };`', isCorrect: false },
          { textBn: 'const next = user; next.role = "admin";', textEn: '`const next = user; next.role = "admin";`', isCorrect: false },
          { textBn: 'const next = [...user, "admin"];', textEn: '`const next = [...user, "admin"];`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`{ ...obj }` দিয়ে কপি করলে নেস্টেড অবজেক্টগুলোর ক্ষেত্রে কী ঘটে?',
        questionEn: 'What happens to nested objects when you copy with `{ ...obj }`?',
        explanationBn: 'Spread শুধু প্রথম লেভেল কপি করে (shallow copy), তাই ভেতরের নেস্টেড অবজেক্টগুলোর রেফারেন্স একই থাকে। গভীর কপির জন্য `structuredClone()` লাগে।',
        explanationEn: 'Spread performs a shallow copy, so nested object references remain shared between original and copy.',
        options: [
          { textBn: 'তারা একই রেফারেন্স শেয়ার করে (shallow copy)', textEn: 'They keep sharing the same reference (shallow copy)', isCorrect: true },
          { textBn: 'তারা সবসময় গভীরভাবে কপি হয় (deep copy)', textEn: 'They are always deep-cloned automatically', isCorrect: false },
          { textBn: 'নেস্টেড অবজেক্টগুলো মুছে যায়', textEn: 'Nested objects are deleted', isCorrect: false },
          { textBn: 'তারা JSON স্ট্রিং হয়ে যায়', textEn: 'They are converted into JSON strings', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 39. JS JSON
  // ────────────────────────────────────────────────────────────
  {
    slug: 'json',
    groupKey: 'js-modern',
    sortOrder: 39,
    titleBn: 'JavaScript JSON (`stringify` ও `parse`)',
    titleEn: 'JS JSON',
    contentBn: `**JSON (JavaScript Object Notation)** হলো সার্ভার, API, এবং \`localStorage\`-এর সাথে ডেটা আদান-প্রদানের বিশ্বজনীন টেক্সট ফরম্যাট। JavaScript-এ মাত্র দুটি মেথডেই কাজ হয়—অবজেক্টকে স্ট্রিংয়ে বদলাতে **\`JSON.stringify()\`**, এবং স্ট্রিংকে আবার আসল অবজেক্টে ফেরাতে **\`JSON.parse()\`**।

## সাধারণ JS অবজেক্ট বনাম JSON স্ট্রিং

| নিয়ম | JS অবজেক্ট | সঠিক JSON |
| --- | --- | --- |
| প্রোপার্টির নাম (key) | \`{ name: "Rafi" }\` | \`{ "name": "Rafi" }\` *(ডাবল কোট বাধ্যতামূলক!)* |
| শেষের কমা (trailing comma) | অনুমোদিত | **নিষিদ্ধ!** (parse error দেয়) |
| ফাংশন / \`undefined\` | রাখা যায় | \`stringify\` করার সময় **বাদ পড়ে যায়** |

## লাইভ \`JSON.stringify\` ও \`JSON.parse\` ডেমো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      pre { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; color: #38bdf8; overflow-x: auto; margin: 8px 0; }
      #parsed { padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <pre id="jsonText"></pre>
    <div id="parsed"></div>

    <script>
      const profile = {
        name: 'সাদিয়া',
        skills: ['HTML', 'CSS', 'JS'],
        active: true,
        secretFn: () => 'হারিয়ে যাবে!',
      };

      const raw = JSON.stringify(profile, null, 2);
      document.getElementById('jsonText').textContent = raw;

      const restored = JSON.parse(raw);
      document.getElementById('parsed').textContent =
        'ফিরে পাওয়া নাম: ' + restored.name + ' | প্রথম স্কিল: ' + restored.skills[0] + ' | secretFn: ' + restored.secretFn;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
ভাঙা বা ভুল JSON স্ট্রিংয়ে সরাসরি \`JSON.parse(raw)\` কল করলে পুরো অ্যাপ ক্র্যাশ করে (**SyntaxError**)। বাইরের API বা \`localStorage\` থেকে ডেটা পড়ার সময় সবসময় \`JSON.parse()\`-কে **\`try / catch\`** ব্লকের ভেতরে রাখো!
[[/warn]]

[[tip]]
\`JSON.stringify(obj, null, 2)\`-এর তৃতীয় আর্গুমেন্ট \`2\` দিলে সুন্দর ইনডেন্টেড JSON তৈরি হয়, যা ডিবাগিং ও UI-তে দেখাতে দারুণ কাজে লাগে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JSON (JavaScript Object Notation)** is the universal text format for sending data between browsers, REST APIs, and \`localStorage\`. You only need two built-in methods: **\`JSON.stringify()\`** to serialize data into text, and **\`JSON.parse()\`** to turn valid JSON text back into live JavaScript values.

## Strict JSON rules vs JS object literals

| Feature | JS Object | Valid JSON |
| --- | --- | --- |
| Property keys | Unquoted or single/double quotes | **Double quotes required** (\`"name"\`) |
| Trailing commas | Allowed | **Forbidden** (causes SyntaxError) |
| Functions / \`undefined\` | Allowed | **Silently dropped** by \`stringify\` |

## Serialize and restore an object with \`JSON.stringify\` & \`JSON.parse\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      pre { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; color: #38bdf8; overflow-x: auto; margin: 8px 0; }
      #parsed { padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #22c55e; }
    </style>
  </head>
  <body>
    <pre id="jsonText"></pre>
    <div id="parsed"></div>

    <script>
      const profile = {
        name: 'Sadia',
        skills: ['HTML', 'CSS', 'JS'],
        active: true,
        secretFn: () => 'dropped!',
      };

      const raw = JSON.stringify(profile, null, 2);
      document.getElementById('jsonText').textContent = raw;

      const restored = JSON.parse(raw);
      document.getElementById('parsed').textContent =
        'Restored name: ' + restored.name + ' | First skill: ' + restored.skills[0] + ' | secretFn: ' + restored.secretFn;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Calling \`JSON.parse()\` on malformed text throws an uncaught **SyntaxError**. Always wrap untrusted input (from user forms, APIs, or \`localStorage\`) in **\`try / catch\`**.
[[/warn]]

[[tip]]
Pass \`(data, null, 2)\` to \`JSON.stringify()\` to pretty-print JSON with 2-space indentation when inspecting payloads in the UI or console.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন JSON স্ট্রিংটি `JSON.parse()`-এ কোনো এরর ছাড়াই কাজ করবে?',
        questionEn: 'Which JSON string parses cleanly with `JSON.parse()`?',
        explanationBn: 'সঠিক JSON-এ সব key ও স্ট্রিং মান ডাবল কোট (`"..."`) দিয়ে ঘেরা থাকতে হয় এবং শেষে কোনো অতিরিক্ত কমা থাকা যাবে না।',
        explanationEn: 'Valid JSON requires double-quoted keys and strings with no trailing commas.',
        options: [
          { textBn: '{"name": "Asha", "score": 95}', textEn: '`{"name": "Asha", "score": 95}`', isCorrect: true },
          { textBn: "{name: 'Asha', score: 95}", textEn: "`{name: 'Asha', score: 95}`", isCorrect: false },
          { textBn: '{"name": "Asha", "score": 95,}', textEn: '`{"name": "Asha", "score": 95,}`', isCorrect: false },
          { textBn: "{'name': 'Asha', 'score': 95}", textEn: "`{'name': 'Asha', 'score': 95}`", isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`JSON.stringify({ name: "Rafi", greet: () => "hi" })` করলে `greet` ফাংশনটির কী হয়?',
        questionEn: 'What happens to the `greet` method when running `JSON.stringify({ name: "Rafi", greet: () => "hi" })`?',
        explanationBn: 'JSON শুধু ডেটা রাখে (স্ট্রিং, সংখ্যা, বুলিয়ান, অ্যারে, অবজেক্ট, `null`)—তাই ফাংশন ও `undefined` নীরবে বাদ পড়ে যায়।',
        explanationEn: 'JSON supports pure data only, so functions and `undefined` properties are omitted during serialization.',
        options: [
          { textBn: 'সম্পূর্ণ বাদ পড়ে যায় (শুধু `{"name":"Rafi"}` থাকে)', textEn: 'It is silently omitted (`{"name":"Rafi"}`)', isCorrect: true },
          { textBn: 'TypeError ছুড়ে দেয়', textEn: 'It throws a TypeError', isCorrect: false },
          { textBn: '`"greet": "function"` স্ট্রিং হয়ে যায়', textEn: 'It turns into `"greet": "function"`', isCorrect: false },
          { textBn: '`null` হিসেবে সেভ হয়', textEn: 'It converts to `null`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 40. JS Error Handling (try/catch)
  // ────────────────────────────────────────────────────────────
  {
    slug: 'error-handling',
    groupKey: 'js-modern',
    sortOrder: 40,
    titleBn: 'JavaScript Error Handling (`try / catch / finally`)',
    titleEn: 'JS Error Handling',
    contentBn: `বাস্তব অ্যাপে যেকোনো সময় অপ্রত্যাশিত সমস্যা হতে পারে—ভাঙা JSON, ভুল ইউজার ইনপুট বা নেটওয়ার্ক বিভ্রাট। **\`try / catch / finally\`** ব্যবহার করলে অ্যাপ হঠাৎ ক্র্যাশ না করে নিরাপদে এরর ধরে ইউজারকে সুন্দর বার্তা দেখাতে পারে!

## তিনটি ব্লকের ভূমিকা

- **\`try { ... }\`** — ঝুঁকিপূর্ণ কোড এখানে রাখো।
- **\`catch (err) { ... }\`** — কোনো এরর হলে এখানে ধরা পড়ে (\`err.name\` ও \`err.message\` পাওয়া যায়)।
- **\`finally { ... }\`** — এরর হোক বা না হোক, শেষে **সবসময়** চলে (যেমন লোডিং স্পিনার বন্ধ করা)।
- **\`throw new Error("...")\`** — নিজের বিজনেস রুল ভাঙলে ইচ্ছাকৃতভাবে পরিষ্কার এরর তৈরি করো!

## লাইভ সেফ JSON পার্সার ও কাস্টম \`throw\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      textarea { width: 100%; height: 64px; padding: 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; font-family: monospace; box-sizing: border-box; }
      button { margin-top: 8px; padding: 7px 14px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <textarea id="raw">{"user": "Rafi", "level": 3}</textarea>
    <button id="parseBtn" type="button">পার্স করো</button>
    <div id="out"></div>

    <script>
      const out = document.getElementById('out');

      document.getElementById('parseBtn').addEventListener('click', () => {
        const text = document.getElementById('raw').value;
        try {
          const data = JSON.parse(text);
          if (!data.user) throw new Error('JSON-এ "user" প্রোপার্টি থাকা বাধ্যতামূলক!');
          out.style.color = '#4ade80';
          out.textContent = 'সফল! স্বাগতম ' + data.user + ' (লেভেল ' + (data.level ?? 1) + ')';
        } catch (err) {
          out.style.color = '#f87171';
          out.textContent = 'ধরা পড়েছে [' + err.name + ']: ' + err.message;
        }
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
কখনো খালি \`catch (err) {}\` লিখে এরর **গিলে ফেলো না (swallow errors)**! এতে বাগ লুকিয়ে যায় এবং পরে ডিবাগ করা দুঃস্বপ্ন হয়ে ওঠে। অন্তত \`console.error(err)\` লগ করো অথবা ইউজারকে অর্থবহ বার্তা দেখাও।
[[/warn]]

[[tip]]
নিজের এরর ছুড়তে সবসময় সাধারণ স্ট্রিংয়ের বদলে **\`throw new Error("...")\`** ব্যবহার করো, যাতে \`err.name\`, \`err.message\`, এবং স্ট্যাক ট্রেস সঠিকভাবে পাওয়া যায়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Real-world apps run into invalid user input, malformed JSON, and flaky networks every day. **\`try / catch / finally\`** lets you recover gracefully and show helpful feedback instead of letting one exception crash the entire interface.

## How each block works

- **\`try { ... }\`** runs the risky operation.
- **\`catch (err) { ... }\`** catches thrown errors and exposes \`err.name\` and \`err.message\`.
- **\`finally { ... }\`** always executes afterward—ideal for hiding loading spinners or releasing locks.
- **\`throw new Error("...")\`** raises clear, custom errors when validation rules fail.

## Test a safe JSON validator with custom \`throw\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      textarea { width: 100%; height: 64px; padding: 8px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; font-family: monospace; box-sizing: border-box; }
      button { margin-top: 8px; padding: 7px 14px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <textarea id="raw">{"user": "Rafi", "level": 3}</textarea>
    <button id="parseBtn" type="button">Parse & Validate</button>
    <div id="out"></div>

    <script>
      const out = document.getElementById('out');

      document.getElementById('parseBtn').addEventListener('click', () => {
        const text = document.getElementById('raw').value;
        try {
          const data = JSON.parse(text);
          if (!data.user) throw new Error('Missing required "user" field.');
          out.style.color = '#4ade80';
          out.textContent = 'Valid! Welcome ' + data.user + ' (Level ' + (data.level ?? 1) + ')';
        } catch (err) {
          out.style.color = '#f87171';
          out.textContent = 'Caught [' + err.name + ']: ' + err.message;
        }
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Never swallow exceptions with an empty \`catch {}\` block—it hides real bugs and makes debugging miserable. At minimum, log the error or present a clear fallback state.
[[/warn]]

[[tip]]
Always throw an \`Error\` instance (\`throw new Error("...")\`) rather than a raw string so callers receive a proper \`message\`, \`name\`, and stack trace.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ব্লকটি `try`-এ এরর হোক **বা না হোক**—সব অবস্থাতেই শেষে চলে?',
        questionEn: 'Which block runs at the end whether `try` succeeded or threw an error?',
        explanationBn: '`finally` ব্লকটি ক্লিনআপ কাজের জন্য (যেমন লোডিং ইন্ডিকেটর বন্ধ করা), তাই সব ক্ষেত্রেই এটি চলে।',
        explanationEn: '`finally` always executes after `try`/`catch`, making it perfect for cleanup tasks.',
        options: [
          { textBn: 'finally', textEn: '`finally`', isCorrect: true },
          { textBn: 'catch', textEn: '`catch`', isCorrect: false },
          { textBn: 'throw', textEn: '`throw`', isCorrect: false },
          { textBn: 'else', textEn: '`else`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কাস্টম এরর তৈরি করার সবচেয়ে সঠিক ও মানসম্মত উপায় কোনটি?',
        questionEn: 'What is the recommended way to raise a custom error in JavaScript?',
        explanationBn: '`throw new Error("...")` ব্যবহার করলে স্ট্যান্ডার্ড এরর অবজেক্ট তৈরি হয় যাতে `name`, `message` এবং stack trace থাকে।',
        explanationEn: 'Throwing an `Error` instance preserves `name`, `message`, and stack trace metadata.',
        options: [
          { textBn: 'throw new Error("বার্তা")', textEn: '`throw new Error("message")`', isCorrect: true },
          { textBn: 'return Error("বার্তা")', textEn: '`return Error("message")`', isCorrect: false },
          { textBn: 'catch ("বার্তা")', textEn: '`catch ("message")`', isCorrect: false },
          { textBn: 'error("বার্তা")', textEn: '`error("message")`', isCorrect: false },
        ],
      },
    ],
  },
]
