import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 4 (Lessons 16–20):
 *   16. objects           — JS Objects
 *   17. events            — JS Events
 *   18. strings           — JS Strings
 *   19. string-methods    — JS String Methods
 *   20. template-literals — JS Template Literals
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_04: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 16. JS Objects
  // ────────────────────────────────────────────────────────────
  {
    slug: 'objects',
    groupKey: 'js-tutorial',
    sortOrder: 16,
    titleBn: 'JavaScript অবজেক্ট (Objects)',
    titleEn: 'JS Objects',
    contentBn: `**JavaScript অবজেক্ট** হলো সম্পর্কিত অনেকগুলো তথ্যকে \`key: value\` জোড়া হিসেবে এক বান্ডেলে রাখার উপায়। আলাদা আলাদা ভ্যারিয়েবল (\`bookTitle\`, \`bookAuthor\`, \`bookPrice\`) বানানোর চেয়ে একটি \`book\` অবজেক্ট বানানো অনেক পরিচ্ছন্ন—এবং এর ভেতর **মেথড** (ফাংশন)ও রাখা যায়!

## অবজেক্টের প্রোপার্টি পড়ার ২টি উপায়

| উপায় | উদাহরণ | কখন ব্যবহার করবে |
| --- | --- | --- |
| **Dot Notation** | \`book.title\` | যখন প্রোপার্টির নাম আগে থেকেই জানা ও সাধারণ শব্দ |
| **Bracket Notation** | \`book['page count']\` বা \`book[key]\` | যখন নামে স্পেস আছে বা নামটি একটি ভ্যারিয়েবলে রাখা |

## লাইভ অবজেক্ট ও মেথড চালিয়ে দেখো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 300px; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.6; }
    </style>
  </head>
  <body>
    <div id="card" class="card"></div>

    <script>
      const tea = {
        name: 'স্পেশাল মালাই চা',
        price: 25,
        rating: 4.9,
        describe() {
          return this.name + ' — ' + this.price + ' টাকা (★ ' + this.rating + ')';
        },
      };

      document.getElementById('card').textContent = tea.describe();
    </script>
  </body>
</html>
\`\`\`

[[warn]]
অবজেক্টের মেথডের ভেতর \`this\` ব্যবহার করতে চাইলে সাধারণ ফাংশন (\`describe() { ... }\`) লেখো। অ্যারো ফাংশন (\`describe: () => this.name\`) লিখলে \`this\` অবজেক্টটিকে ধরে না—ফলে \`undefined\` আসে!
[[/warn]]

[[tip]]
কোনো প্রোপার্টি অবজেক্টের ভেতর না থাকলেও এরর হয় না, বরং \`undefined\` আসে। তবে nested প্রোপার্টি (\`user.address.city\`) পড়তে গিয়ে \`address\` না থাকলে এরর আটকাতে **\`user.address?.city\`** (optional chaining) ব্যবহার করো!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript objects** group related data as \`key: value\` pairs inside curly braces—and can even bundle behavior via methods. Instead of juggling \`carBrand\`, \`carYear\`, and \`carColor\`, you keep one tidy \`car\` object.

## 2 ways to read object properties

| Style | Syntax | Best for |
| --- | --- | --- |
| **Dot notation** | \`book.title\` | Known, standard identifier keys |
| **Bracket notation** | \`book['page count']\` / \`book[key]\` | Keys with spaces or dynamic variable names |

## Call an object method using \`this\`

Change \`price\` or \`rating\` below and hit **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 300px; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; line-height: 1.6; }
    </style>
  </head>
  <body>
    <div id="card" class="card"></div>

    <script>
      const item = {
        name: 'Iced Matcha',
        price: 5,
        rating: 4.9,
        describe() {
          return this.name + ' — $' + this.price + ' (★ ' + this.rating + ')';
        },
      };

      document.getElementById('card').textContent = item.describe();
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Use standard method shorthand (\`describe() { ... }\`) whenever a method reads \`this\`. An arrow function (\`describe: () => this.name\`) does *not* bind its own \`this\`, returning \`undefined\`.
[[/warn]]

[[tip]]
When reading deeply nested fields that might be missing (\`user.profile.city\`), add optional chaining **\`user.profile?.city\`** so JS safely returns \`undefined\` instead of crashing.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো অবজেক্টের প্রোপার্টির নাম যদি `const key = "city";` ভ্যারিয়েবলে রাখা থাকে, তবে `user` থেকে সেই মান পড়ার সঠিক উপায় কোনটি?',
        questionEn: 'If a property name is stored in `const key = "city";`, how do you read that property from `user`?',
        explanationBn: '`user.key` লিখলে JS আক্ষরিকভাবে `"key"` নামের প্রোপার্টি খোঁজে! ডাইনামিক নামের জন্য `user[key]` ব্র্যাকেট নোটেশন ব্যবহার করতে হয়।',
        explanationEn: '`user.key` looks for a literal `"key"` property; bracket notation `user[key]` evaluates the variable.',
        options: [
          { textBn: 'user[key]', textEn: 'user[key]', isCorrect: true },
          { textBn: 'user.key', textEn: 'user.key', isCorrect: false },
          { textBn: 'user(key)', textEn: 'user(key)', isCorrect: false },
          { textBn: 'user->key', textEn: 'user->key', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অবজেক্ট মেথডের ভেতর `this.name` কাজ না করে `undefined` আসার সবচেয়ে সাধারণ কারণ কী?',
        questionEn: 'What is the most common reason `this.name` returns `undefined` inside an object method?',
        explanationBn: 'অ্যারো ফাংশন নিজের `this` তৈরি করে না, তাই অবজেক্ট মেথড হিসেবে `() => this.name` লিখলে সেটি বাইরের স্কোপের `this` ধরে।',
        explanationEn: 'Arrow functions do not bind their own `this`, so object methods should use method shorthand (`describe() {}`) or `function`.',
        options: [
          { textBn: 'মেথডটি অ্যারো ফাংশন (() =>) দিয়ে লেখা হয়েছে', textEn: 'The method was written as an arrow function (`() =>`)', isCorrect: true },
          { textBn: 'অবজেক্টটি const দিয়ে তৈরি করা হয়েছে', textEn: 'The object was declared with `const`', isCorrect: false },
          { textBn: 'প্রোপার্টিটি ছোট হাতের অক্ষরে লেখা', textEn: 'The property key is lowercase', isCorrect: false },
          { textBn: 'JavaScript-এ this কীওয়ার্ড নেই', textEn: 'JavaScript does not support `this`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 17. JS Events
  // ────────────────────────────────────────────────────────────
  {
    slug: 'events',
    groupKey: 'js-tutorial',
    sortOrder: 17,
    titleBn: 'JavaScript ইভেন্ট (Events)',
    titleEn: 'JS Events',
    contentBn: `**JavaScript ইভেন্ট** হলো ওয়েব পেজে ঘটা যেকোনো ঘটনা—বাটনে ক্লিক করা (\`click\`), ইনপুট বক্সে লেখা (\`input\`), মাউস নেওয়া (\`mouseenter\`), বা কিবোর্ড চাপা (\`keydown\`)। আধুনিক কোডে HTML-এ \`onclick="..."\` না লিখে JavaScript-এ **\`addEventListener()\`** দিয়ে ইভেন্ট হ্যান্ডেল করা হয়।

## বহুল ব্যবহৃত ৪টি ব্রাউজার ইভেন্ট

| ইভেন্ট নাম | কখন ঘটে | বাস্তব উদাহরণ |
| --- | --- | --- |
| \`click\` | বাটন বা লিংকে ক্লিক/ট্যাপ | লাইক বাটন, ফর্ম সাবমিট |
| \`input\` | টেক্সট বক্সে প্রতিটি অক্ষর লিখলে | লাইভ সার্চ বা ক্যারেক্টার কাউন্টার |
| \`change\` | সিলেক্ট ড্রপডাউন বা চেকবক্স বদলালে | থিম বা ভাষা নির্বাচন |
| \`keydown\` | কিবোর্ডের কোনো কী চাপলে | Enter চেপে সার্চ পাঠানো |

## লাইভ ইনপুট ও ক্লিক ইভেন্ট পরীক্ষা করো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 280px; padding: 8px 10px; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #preview { margin-top: 10px; color: #4ade80; font-size: 14px; }
    </style>
  </head>
  <body>
    <input id="nameBox" type="text" placeholder="তোমার নাম লেখো...">
    <div id="preview">অক্ষর সংখ্যা: 0</div>

    <script>
      const box = document.getElementById('nameBox');
      const preview = document.getElementById('preview');

      box.addEventListener('input', (event) => {
        const val = event.target.value;
        preview.textContent = 'হ্যালো ' + (val || 'বন্ধু') + ' | অক্ষর সংখ্যা: ' + val.length;
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
একই এলিমেন্টে \`el.onclick = ...\` দুবার লিখলে প্রথমটি মুছে যায়, কিন্তু **\`addEventListener()\`** দিয়ে একসাথে একাধিক ফাংশন যুক্ত করা যায়—এবং HTML-ও পরিষ্কার থাকে!
[[/tip]]

[[warn]]
\`<form>\`-এর ভেতর **\`submit\`** ইভেন্টে \`event.preventDefault()\` না দিলে ব্রাউজার ফর্ম সাবমিট করার সাথে সাথে পুরো পেজ রিলোড করে দেয় এবং তোমার JS স্টেট হারিয়ে যায়!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript events** notify your code whenever something happens on the page—a \`click\`, keystroke (\`input\` / \`keydown\`), dropdown \`change\`, or form \`submit\`. Modern JS wires them cleanly with **\`addEventListener()\`** instead of scattering inline \`onclick="..."\` attributes across HTML.

## 4 events you will wire constantly

| Event | Fires when | Common feature |
| --- | --- | --- |
| \`click\` | User clicks or taps | Buttons, tabs, modals |
| \`input\` | Every character typed | Live search & character counters |
| \`change\` | Select/checkbox commits | Theme pickers, filters |
| \`keydown\` | Keyboard key pressed | Submit on \`Enter\`, close on \`Escape\` |

## Try a live \`input\` character counter

Type inside the field below and watch \`event.target.value\` update immediately:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 280px; padding: 8px 10px; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #preview { margin-top: 10px; color: #4ade80; font-size: 14px; }
    </style>
  </head>
  <body>
    <input id="nameBox" type="text" placeholder="Type your name...">
    <div id="preview">Length: 0</div>

    <script>
      const box = document.getElementById('nameBox');
      const preview = document.getElementById('preview');

      box.addEventListener('input', (event) => {
        const val = event.target.value;
        preview.textContent = 'Hi ' + (val || 'friend') + ' | Length: ' + val.length;
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Unlike \`el.onclick = fn\` (which overwrites any earlier handler), **\`addEventListener()\`** lets multiple independent listeners attach cleanly to the same element.
[[/tip]]

[[warn]]
Inside a form's \`submit\` event listener, call **\`event.preventDefault()\`** if you handle submission in JavaScript—otherwise the browser reloads the tab and wipes your state.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইনপুট বক্সে প্রতিটি অক্ষর টাইপ করার সাথে সাথে লাইভ আপডেট দেখাতে কোন ইভেন্ট ব্যবহার করবে?',
        questionEn: 'Which event fires immediately on every keystroke or edit inside a text input?',
        explanationBn: '`input` ইভেন্ট প্রতিটি অক্ষর যোগ বা মোছার সাথে সাথেই চলে; যেখানে `change` সাধারণত ফোকাস সরে যাওয়ার পর চলে।',
        explanationEn: 'The `input` event fires on every character change, whereas `change` waits until the field loses focus.',
        options: [
          { textBn: 'input', textEn: 'input', isCorrect: true },
          { textBn: 'change', textEn: 'change', isCorrect: false },
          { textBn: 'load', textEn: 'load', isCorrect: false },
          { textBn: 'hover', textEn: 'hover', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্ম সাবমিট করলে পেজ যেন রিলোড না হয়, সেজন্য ইভেন্ট হ্যান্ডলারে কোন লাইনটি লিখতে হয়?',
        questionEn: 'Which method stops a `<form>` `submit` event from reloading the page?',
        explanationBn: '`event.preventDefault()` ব্রাউজারের ডিফল্ট ফর্ম রিলোড আচরণ বন্ধ করে দেয়।',
        explanationEn: '`event.preventDefault()` cancels the browser default form navigation and page reload.',
        options: [
          { textBn: 'event.preventDefault();', textEn: 'event.preventDefault();', isCorrect: true },
          { textBn: 'event.stopReload();', textEn: 'event.stopReload();', isCorrect: false },
          { textBn: 'return null;', textEn: 'return null;', isCorrect: false },
          { textBn: 'window.freeze();', textEn: 'window.freeze();', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 18. JS Strings
  // ────────────────────────────────────────────────────────────
  {
    slug: 'strings',
    groupKey: 'js-tutorial',
    sortOrder: 18,
    titleBn: 'JavaScript স্ট্রিং (Strings)',
    titleEn: 'JS Strings',
    contentBn: `**JavaScript স্ট্রিং** হলো টেক্সট ডেটা সংরক্ষণের ধরন—সিঙ্গেল কোট (\`'hi'\`), ডাবল কোট (\`"hi"\`), বা ব্যাকটিক (\`\\\`hi\\\`\`) দিয়ে লেখা যায়। প্রতিটি স্ট্রিংয়ের দৈর্ঘ্য **\`.length\`** প্রোপার্টি দিয়ে পাওয়া যায় এবং **ইনডেক্স শুরু হয় \`0\` থেকে**!

## স্ট্রিং লেখার গুরুত্বপূর্ণ নিয়ম

- **কোটেশন মেলানো:** \`"সে বলল 'ভালো আছি'"\`—এক কোটেশনের ভেতরে অন্য কোটেশন সরাসরি লেখা যায়।
- **Escape Character (\`\\\`):** একই কোটেশন ভেতরে লাগলে \`\\"\`, আর নতুন লাইনের জন্য \`\\n\` ব্যবহার করো।
- **Immutable (অপরিবর্তনীয়):** স্ট্রিংয়ের কোনো একটি অক্ষর সরাসরি বদলানো যায় না (\`word[0] = "B"\` কাজ করে না!), বরং নতুন স্ট্রিং তৈরি করতে হয়।

## লাইভ উদাহরণে স্ট্রিং দৈর্ঘ্য ও ইনডেক্স দেখো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const lang = 'JavaScript';
      document.getElementById('out').innerHTML =
        'শব্দ: <strong>' + lang + '</strong><br>' +
        'মোট অক্ষর (.length): <strong>' + lang.length + '</strong><br>' +
        'প্রথম অক্ষর [0]: <strong>' + lang[0] + '</strong><br>' +
        'শেষ অক্ষর (.at(-1)): <strong>' + lang.at(-1) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[tip]]
স্ট্রিংয়ের শেষ অক্ষর বের করতে লম্বা \`str[str.length - 1]\` না লিখে আধুনিক **\`str.at(-1)\`** ব্যবহার করো—ছোট, পরিষ্কার এবং পড়তে অনেক সহজ!
[[/tip]]

[[warn]]
কখনোই \`new String("Hi")\` ব্যবহার কোরো না—এটি সাধারণ স্ট্রিংয়ের বদলে একটি **Object** বানিয়ে ফেলে, যার ফলে \`"Hi" === new String("Hi")\` হয়ে যায় **\`false\`**!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript strings** store text wrapped in single quotes (\`'hi'\`), double quotes (\`"hi"\`), or backticks (\`\\\`hi\\\`\`). Characters are zero-indexed, \`.length\` counts UTF-16 code units, and strings are **immutable**—meaning you always produce new strings instead of mutating characters in place.

## Everyday string essentials

- **Mix quotes cleanly:** Wrap single quotes inside double quotes (\`"It's working"\`) or escape with \`\\\`.
- **Escape sequences:** \`\\n\` inserts a newline, \`\\t\` inserts a tab.
- **Immutability:** \`word[0] = 'X'\` fails silently (or throws in strict mode)—build a new string instead.

## Inspect length and character positions live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #out { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <div id="out"></div>

    <script>
      const lang = 'JavaScript';
      document.getElementById('out').innerHTML =
        'Word: <strong>' + lang + '</strong><br>' +
        'Length (.length): <strong>' + lang.length + '</strong><br>' +
        'First char [0]: <strong>' + lang[0] + '</strong><br>' +
        'Last char (.at(-1)): <strong>' + lang.at(-1) + '</strong>';
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Grab the last character with **\`str.at(-1)\`** instead of verbose \`str[str.length - 1]\`. Negative indices count cleanly backward from the end.
[[/tip]]

[[warn]]
Avoid \`new String("Hi")\`. It wraps the text in an Object, causing strict equality \`"Hi" === new String("Hi")\` to evaluate to **\`false\`**.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`const word = "Dev";` হলে `word.at(-1)` এবং `word.length` এর মান যথাক্রমে কী?',
        questionEn: 'For `const word = "Dev";`, what are `word.at(-1)` and `word.length`?',
        explanationBn: '`at(-1)` শেষ অক্ষর `"v"` দেয় এবং `"Dev"`-এ মোট ৩টি অক্ষর থাকায় `.length` হলো `3`।',
        explanationEn: '`at(-1)` returns the final character `"v"`, and `"Dev"` has length `3`.',
        options: [
          { textBn: '"v" এবং 3', textEn: '`"v"` and `3`', isCorrect: true },
          { textBn: '"D" এবং 3', textEn: '`"D"` and `3`', isCorrect: false },
          { textBn: '"v" এবং 2', textEn: '`"v"` and `2`', isCorrect: false },
          { textBn: 'undefined এবং 3', textEn: '`undefined` and `3`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`"Hi" === new String("Hi")` এর ফলাফল JavaScript-এ কী হয়?',
        questionEn: 'What does `"Hi" === new String("Hi")` evaluate to?',
        explanationBn: '`"Hi"` একটি প্রিমিটিভ `"string"`, আর `new String("Hi")` একটি `"object"`—তাই কঠোর তুলনা `===` সবসময় `false` দেয়।',
        explanationEn: 'One is a primitive string and the other is an object wrapper, so strict `===` returns `false`.',
        options: [
          { textBn: 'false', textEn: 'false', isCorrect: true },
          { textBn: 'true', textEn: 'true', isCorrect: false },
          { textBn: 'undefined', textEn: 'undefined', isCorrect: false },
          { textBn: 'SyntaxError', textEn: 'SyntaxError', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 19. JS String Methods
  // ────────────────────────────────────────────────────────────
  {
    slug: 'string-methods',
    groupKey: 'js-tutorial',
    sortOrder: 19,
    titleBn: 'JavaScript স্ট্রিং মেথড (String Methods)',
    titleEn: 'JS String Methods',
    contentBn: `**JavaScript স্ট্রিং মেথড** দিয়ে টেক্সট পরিষ্কার করা, সার্চ করা, কেটে নেওয়া এবং পরিবর্তন করা হয়—যেমন ইউজার ইনপুটের বাড়তি স্পেস ছাঁটা (\`.trim()\`), ছোট হাতের অক্ষরে নেওয়া (\`.toLowerCase()\`), শব্দ খোঁজা (\`.includes()\`), বদলানো (\`.replaceAll()\`), অথবা অ্যারো-তালিকায় ভাঙা (\`.split()\`)।

## সবচেয়ে কাজের ৭টি স্ট্রিং মেথড

| মেথড | উদাহরণ → ফলাফল |
| --- | --- |
| \`.trim()\` | \`"  hi  ".trim()\` → \`"hi"\` |
| \`.toLowerCase()\` / \`.toUpperCase()\` | \`"JS".toLowerCase()\` → \`"js"\` |
| \`.includes()\` | \`"hello world".includes("world")\` → \`true\` |
| \`.slice(start, end)\` | \`"DevSchool".slice(0, 3)\` → \`"Dev"\` |
| \`.replaceAll()\` | \`"a-b-c".replaceAll("-", " ")\` → \`"a b c"\` |
| \`.split()\` | \`"HTML,CSS,JS".split(",")\` → \`["HTML","CSS","JS"]\` |

## লাইভ ইমেইল ও ইউজারনেম ক্লিনার

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 280px; padding: 7px 10px; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <input id="email" type="text" value="   Rafi.Dev@GMAIL.COM  ">
    <div id="out"></div>

    <script>
      const input = document.getElementById('email');
      const out = document.getElementById('out');

      function clean() {
        const cleaned = input.value.trim().toLowerCase();
        const isValid = cleaned.includes('@') && cleaned.includes('.');
        out.innerHTML =
          'পরিষ্কার: <strong>' + cleaned + '</strong><br>' +
          'বৈধ ফরম্যাট? <strong>' + (isValid ? 'হ্যাঁ' : 'না') + '</strong>';
      }
      input.addEventListener('input', clean);
      clean();
    </script>
  </body>
</html>
\`\`\`

[[warn]]
**স্ট্রিং মেথড মূল ভ্যারিয়েবলকে কখনো বদলায় না!** \`let s = "hi"; s.toUpperCase();\` লেখার পরও \`s\` থাকবে \`"hi"\`—নতুন ফলাফলটি রাখতে হলে **\`s = s.toUpperCase();\`** অ্যাসাইন করতে হবে!
[[/warn]]

[[tip]]
\`.replace("a", "b")\` শুধু **প্রথম** মিলটি বদলায়। সবগুলো মিল একসাথে বদলাতে আধুনিক **\`.replaceAll("a", "b")\`** ব্যবহার করো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript string methods** handle everyday text cleanup: strip stray whitespace with \`.trim()\`, normalize casing with \`.toLowerCase()\`, search with \`.includes()\`, cut substrings with \`.slice()\`, swap all matches with \`.replaceAll()\`, and break CSV text into arrays with \`.split()\`.

## 6 string methods you will reach for daily

| Method | Example → Output |
| --- | --- |
| \`.trim()\` | \`"  hi  ".trim()\` → \`"hi"\` |
| \`.toLowerCase()\` | \`"JS".toLowerCase()\` → \`"js"\` |
| \`.includes()\` | \`"dev school".includes("dev")\` → \`true\` |
| \`.slice(0, 3)\` | \`"DevSchool".slice(0, 3)\` → \`"Dev"\` |
| \`.replaceAll()\` | \`"a-b-c".replaceAll("-", " ")\` → \`"a b c"\` |
| \`.split()\` | \`"a,b,c".split(",")\` → \`["a","b","c"]\` |

## Try a live email normalizer

Notice how chaining \`.trim().toLowerCase()\` cleans messy user input instantly:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; max-width: 280px; padding: 7px 10px; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      #out { margin-top: 10px; padding: 10px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; line-height: 1.7; }
    </style>
  </head>
  <body>
    <input id="email" type="text" value="   Alex.Dev@EXAMPLE.COM  ">
    <div id="out"></div>

    <script>
      const input = document.getElementById('email');
      const out = document.getElementById('out');

      function normalize() {
        const cleaned = input.value.trim().toLowerCase();
        const looksValid = cleaned.includes('@') && cleaned.includes('.');
        out.innerHTML =
          'Normalized: <strong>' + cleaned + '</strong><br>' +
          'Looks valid? <strong>' + (looksValid ? 'Yes' : 'No') + '</strong>';
      }
      input.addEventListener('input', normalize);
      normalize();
    </script>
  </body>
</html>
\`\`\`

[[warn]]
String methods **never mutate the original string**. Calling \`name.trim();\` alone throws the trimmed string away—capture it with \`name = name.trim();\`.
[[/warn]]

[[tip]]
\`.replace("foo", "bar")\` swaps only the *first* match. Use **\`.replaceAll()\`** to replace every occurrence in one clean call.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`let tag = "  CSS  "; tag.trim();` লেখার পর `tag`-এর মান কী থাকবে?',
        questionEn: 'What is `tag` after running `let tag = "  CSS  "; tag.trim();`?',
        explanationBn: 'স্ট্রিং immutable হওয়ায় `.trim()` মূল ভ্যারিয়েবল বদলায় না—নতুন স্ট্রিং রিটার্ন করে। তাই `tag` আগের মতোই `"  CSS  "` থাকবে।',
        explanationEn: 'Strings are immutable; calling `.trim()` without reassigning leaves `tag` unchanged (`"  CSS  "`).',
        options: [
          { textBn: '"  CSS  " (অপরিবর্তিত)', textEn: '`"  CSS  "` (unchanged)', isCorrect: true },
          { textBn: '"CSS"', textEn: '`"CSS"`', isCorrect: false },
          { textBn: '""', textEn: '`""`', isCorrect: false },
          { textBn: 'undefined', textEn: '`undefined`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`"2026-12-30".replaceAll("-", "/")` এর আউটপুট কী হবে?',
        questionEn: 'What does `"2026-12-30".replaceAll("-", "/")` return?',
        explanationBn: '`.replaceAll()` স্ট্রিংয়ের প্রতিটি হাইফেন `-`-কে `/` দিয়ে বদলে `"2026/12/30"` তৈরি করবে।',
        explanationEn: '`.replaceAll()` replaces every `-` with `/`, returning `"2026/12/30"`.',
        options: [
          { textBn: '"2026/12/30"', textEn: '`"2026/12/30"`', isCorrect: true },
          { textBn: '"2026/12-30"', textEn: '`"2026/12-30"`', isCorrect: false },
          { textBn: '"2026-12/30"', textEn: '`"2026-12/30"`', isCorrect: false },
          { textBn: '["2026","12","30"]', textEn: '`["2026","12","30"]`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 20. JS Template Literals
  // ────────────────────────────────────────────────────────────
  {
    slug: 'template-literals',
    groupKey: 'js-tutorial',
    sortOrder: 20,
    titleBn: 'JavaScript টেমপ্লেট লিটারেল (Backticks)',
    titleEn: 'JS Template Literals',
    contentBn: `**JavaScript Template Literals** হলো ব্যাকটিক (\`\\\` ... \\\`\`) দিয়ে লেখা আধুনিক স্ট্রিং, যেখানে \`+\` আর কোটেশন জোড়া না দিয়ে সরাসরি **\`\${variable}\`** লিখে ভ্যারিয়েবল ও হিসাব বসানো যায়—এবং \`\\n\` ছাড়াই একাধিক লাইনে সুন্দরভাবে লেখা যায়!

## পুরনো \`+\` জোড়া বনাম Template Literal

\`\`\`text
// পুরনো উপায় (পড়তে ও লিখতে ঝামেলা)
const msg = "হ্যালো " + name + "! তোমার " + items + "টি পণ্যের বিল " + (price * items) + " টাকা।";

// আধুনিক Template Literal (পরিষ্কার!)
const msg = \`হ্যালো \${name}! তোমার \${items}টি পণ্যের বিল \${price * items} টাকা।\`;
\`\`\`

## লাইভ কার্ড জেনারেটর (মাল্টি-লাইন HTML)

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 300px; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; }
      .card h3 { margin: 0 0 6px; color: #4ade80; }
      .card p { margin: 0; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div id="mount"></div>

    <script>
      const course = { title: 'JavaScript ES6', lessons: 50, price: 0 };
      const label = course.price === 0 ? 'ফ্রি' : \`\${course.price} টাকা\`;

      document.getElementById('mount').innerHTML = \`
        <div class="card">
          <h3>\${course.title}</h3>
          <p>মোট লেসন: \${course.lessons}টি · ফি: <strong>\${label}</strong></p>
        </div>
      \`;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
সবচেয়ে সাধারণ ভুল: ব্যাকটিক (\`\\\`\`) দিতে ভুলে সাধারণ কোটেশন \`'\${name}'\` লিখে ফেলা! সাধারণ সিঙ্গেল বা ডাবল কোটেশনের ভেতর \`\${...}\` কাজ করে না—অক্ষরগুলো যেমন আছে তেমনই প্রিন্ট হয়!
[[/warn]]

[[tip]]
Template Literal-এর ভেতর \`\${...}\`-এ শুধু ভ্যারিয়েবল নয়, যেকোনো JS এক্সপ্রেশনও (যেমন \`\${a + b}\`, \`\${name.toUpperCase()}\`, বা টার্নারি অপারেটর) বসানো যায়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript template literals** wrap strings in backticks (\`\\\` ... \\\`\`) so you can interpolate variables and expressions directly via **\`\${value}\`** and write multi-line HTML or text cleanly without ugly \`+\` concatenation or \`\\n\` escapes.

## Old concatenation vs template literals

\`\`\`text
// Old way (noisy quotes and + signs)
const msg = "Hi " + name + "! Total for " + qty + " items: $" + (price * qty) + ".";

// Modern template literal
const msg = \`Hi \${name}! Total for \${qty} items: $\${price * qty}.\`;
\`\`\`

## Render a multi-line card cleanly

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 300px; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #22c55e; }
      .card h3 { margin: 0 0 6px; color: #4ade80; }
      .card p { margin: 0; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <div id="mount"></div>

    <script>
      const course = { title: 'JavaScript ES6', lessons: 50, price: 0 };
      const fee = course.price === 0 ? 'Free' : \`$\${course.price}\`;

      document.getElementById('mount').innerHTML = \`
        <div class="card">
          <h3>\${course.title}</h3>
          <p>\${course.lessons} lessons · Fee: <strong>\${fee}</strong></p>
        </div>
      \`;
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Forgetting backticks and writing \`'Hi \${name}'\` with regular quotes leaves the literal text \`\${name}\` on screen. Interpolation *only* activates inside backticks (\`\\\`\`).
[[/warn]]

[[tip]]
Any valid JS expression works inside \`\${...}\`—math (\`\${price * qty}\`), method calls (\`\${user.toUpperCase()}\`), and ternaries.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'স্ট্রিংয়ের ভেতর `${score}` ইন্টারপোলেশন কাজ করার জন্য কোন চিহ্ন ব্যবহার করা বাধ্যতামূলক?',
        questionEn: 'Which quote character enables `${score}` interpolation in JavaScript?',
        explanationBn: 'শুধুমাত্র ব্যাকটিক (` `` `) দিয়ে লেখা Template Literal-এর ভেতরেই `${...}` এক্সপ্রেশন কাজ করে।',
        explanationEn: 'Only backticks (`` `...` ``) evaluate `${...}` expressions; single and double quotes print them literally.',
        options: [
          { textBn: 'ব্যাকটিক (` ... `)', textEn: 'Backticks (`` ` ... ` ``)', isCorrect: true },
          { textBn: 'সিঙ্গেল কোট (\' ... \')', textEn: "Single quotes (`' ... '`)", isCorrect: false },
          { textBn: 'ডাবল কোট (" ... ")', textEn: 'Double quotes (`" ... "`)', isCorrect: false },
          { textBn: 'হ্যাশ (# ... #)', textEn: 'Hash symbols (`# ... #`)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`const name = "Rafi"; console.log(\'Hi ${name}\');`—এর আউটপুট কী হবে?',
        questionEn: 'What does `const name = "Rafi"; console.log(\'Hi ${name}\');` output?',
        explanationBn: 'এখানে ব্যাকটিকের বদলে সিঙ্গেল কোট ব্যবহার করা হয়েছে, তাই `${name}` সরাসরি সাধারণ লেখা হিসেবেই প্রিন্ট হবে!',
        explanationEn: 'Because single quotes are used instead of backticks, `${name}` is printed literally.',
        options: [
          { textBn: 'Hi ${name}', textEn: 'Hi ${name}', isCorrect: true },
          { textBn: 'Hi Rafi', textEn: 'Hi Rafi', isCorrect: false },
          { textBn: 'Hi undefined', textEn: 'Hi undefined', isCorrect: false },
          { textBn: 'SyntaxError', textEn: 'SyntaxError', isCorrect: false },
        ],
      },
    ],
  },
]
