import type { TsChapterDef } from './types'

/**
 * TypeScript Batch 1 (Lessons 01–05):
 *   01. home          — TypeScript Home (single-page)
 *   02. introduction  — TS Introduction
 *   03. get-started   — TS Get Started
 *   04. simple-types  — TS Simple Types
 *   05. special-types — TS Special Types
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const TS_BATCH_01: TsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 01. TypeScript Home
  // ────────────────────────────────────────────────────────────
  {
    slug: 'home',
    groupKey: 'ts-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'TypeScript হোম',
    titleEn: 'TypeScript Home',
    contentBn: `**TypeScript** হলো JavaScript-এর ওপর তৈরি একটি টাইপ-সেফ প্রোগ্রামিং ভাষা যা কোড রান করার আগেই ভুল ধরে ফেলে। তুমি যা যা JavaScript-এ শিখেছ—ভ্যারিয়েবল, ফাংশন, অ্যারে, \`async/await\`—তার সবই এখানে হুবহু কাজে লাগবে, শুধু সাথে যোগ হবে পরিষ্কার **type**।

বড় প্রজেক্টে একটা ছোট্ট বানান ভুল বা সংখ্যার জায়গায় স্ট্রিং ঢুকে যাওয়া মানেই অ্যাপ ক্র্যাশ। TypeScript ঠিক তোমার পাশে বসে সেই ভুলগুলো টাইপ করার সময়ই ধরিয়ে দেয়!

## TypeScript বনাম JavaScript এক নজরে

নিচের ছোট্ট উদাহরণে দেখো, টাইপ যোগ করলেই কোড কতটা নিরাপদ হয়ে যায়:

\`\`\`ts
function calcTotal(price: number, qty: number): number {
  return price * qty;
}

console.log(calcTotal(120, 3));      // 360
// calcTotal("120", 3);              // ❌ Error: string is not assignable to number
\`\`\`

ব্রাউজার সরাসরি TypeScript বোঝে না—কম্পাইল হলে এটা সাধারণ JavaScript হয়ে যায়। নিচের লাইভ **Run** বাটনে ক্লিক করে সেই কম্পাইলড আউটপুটটাই এখনই চালিয়ে দেখো:

\`\`\`js
function calcTotal(price, qty) {
  return price * qty;
}

console.log("মোট বিল:", calcTotal(120, 3), "টাকা");
console.log("ডেলিভারি সহ:", calcTotal(120, 3) + 60, "টাকা");
\`\`\`

## এই ৩০টি লেসনে তুমি কী কী শিখবে?

একদম সহজ থেকে বাস্তব প্রজেক্ট পর্যন্ত ৪টি ধাপে পুরো কোর্স সাজানো হয়েছে:

- **TS Basics:** বেসিক টাইপ, \`any\` ও \`unknown\`, অ্যারে, টাপল, অবজেক্ট, \`enum\`, \`type\` ও \`interface\`
- **Functions, Unions & Narrowing:** ইউনিয়ন টাইপ, লিটারাল টাইপ, ফাংশন, ক্লাস, টাইপ গার্ড ও null-safety
- **Generics & Utility Types:** জেনেরিক ফাংশন, \`Partial\`, \`Pick\`, \`Omit\`, \`Record\` এবং \`tsconfig.json\`
- **Real-World TS & Project:** \`fetch\`, DOM ইভেন্ট, এরর হ্যান্ডলিং, বেস্ট প্র্যাকটিস ও একটি পূর্ণাঙ্গ **Expense Tracker** প্রজেক্ট

[[tip]]
আগের JavaScript কোর্স শেষ করে থাকলে তুমি ইতিমধ্যেই TypeScript-এর ৭০% জানো! প্রতি লেসনে স্ট্যাটিক \`.ts\` কোডটা পড়ো আর নিচের **TryIt** বক্সে রানটাইম JS কোডটা বদলে **Run** চাপো।
[[/tip]]

[[note]]
TypeScript তৈরি করেছে Microsoft, আর আজ React, Next.js, Node.js ও আধুনিক প্রায় সব ওয়েব টিমই এটি ব্যবহার করে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**TypeScript** is JavaScript with static types layered on top so you catch bugs while typing instead of after your app crashes. Every variable, array, function, and \`async/await\` pattern you already know from JavaScript carries straight over—you just add clear type rules.

Think of it as a sharp co-pilot sitting next to your editor, flagging typos and mismatched values long before a single user opens your site.

## Spot the bug before the browser does

Here is the exact same function written in TypeScript:

\`\`\`ts
function calcTotal(price: number, qty: number): number {
  return price * qty;
}

console.log(calcTotal(120, 3));      // 360
// calcTotal("120", 3);              // ❌ Error: string is not assignable to number
\`\`\`

Browsers only execute JavaScript, so TypeScript strips the type annotations away during compilation. Hit **Run** below to test the compiled runtime code live:

\`\`\`js
function calcTotal(price, qty) {
  return price * qty;
}

console.log("Subtotal:", calcTotal(120, 3));
console.log("With shipping:", calcTotal(120, 3) + 60);
\`\`\`

## What this 30-lesson course covers

Everything flows cleanly from everyday basics to production habits:

- **TS Basics:** primitives, \`any\` vs \`unknown\`, arrays, tuples, object types, enums, \`type\` & \`interface\`
- **Functions, Unions & Narrowing:** unions, literals, function signatures, classes, custom type guards, and null safety
- **Generics & Utility Types:** reusable generics, \`Partial\`, \`Pick\`, \`Omit\`, \`Record\`, modules, and \`tsconfig.json\`
- **Real-World TS & Project:** typed \`fetch\`, DOM events, safe \`catch\` blocks, best practices, and an **Expense Tracker** capstone

[[tip]]
If you finished the JavaScript track, you already know most of TypeScript. Read the \`.ts\` block to see the compile-time rule, then tweak and run the JS sandbox right underneath.
[[/tip]]

[[note]]
TypeScript is built and maintained by Microsoft and powers modern React, Next.js, Node.js, and Angular codebases worldwide.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'TypeScript মূলত ব্রাউজারে কীভাবে চলে?',
        questionEn: 'How does TypeScript actually run in a web browser?',
        explanationBn:
          'ব্রাউজার সরাসরি TypeScript চালাতে পারে না। কম্পাইল করার সময় টাইপগুলো মুছে গিয়ে সাধারণ JavaScript তৈরি হয় এবং সেটিই রান করে।',
        explanationEn:
          'Browsers do not execute TypeScript natively; the compiler strips type annotations and emits standard JavaScript.',
        options: [
          {
            textBn: 'আগে সাধারণ JavaScript-এ কম্পাইল হয়ে তারপর চলে',
            textEn: 'It compiles down to plain JavaScript first',
            isCorrect: true,
          },
          {
            textBn: 'ব্রাউজারের ভেতর একটি আলাদা TypeScript ইঞ্জিন সরাসরি চালায়',
            textEn: 'Browsers ship a dedicated native TypeScript engine',
            isCorrect: false,
          },
          {
            textBn: 'এটি কেবল CSS ফাইলের ভেতরেই কাজ করে',
            textEn: 'It only executes inside CSS stylesheets',
            isCorrect: false,
          },
          {
            textBn: 'এটি HTML ট্যাগের মতো সরাসরি রেন্ডার হয়',
            textEn: 'It renders directly like HTML tags',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'TypeScript-এর সবচেয়ে বড় সুবিধা কোনটি?',
        questionEn: 'What is the main advantage of adding TypeScript to a JavaScript project?',
        explanationBn:
          'TypeScript কোড রান করার আগেই (কম্পাইল ও এডিটর টাইমে) ভুল টাইপ ও বানান ভুল ধরিয়ে দেয়, ফলে রানটাইম বাগ অনেক কমে যায়।',
        explanationEn:
          'Static typing catches mismatched types and property typos in your editor before the code ever runs.',
        options: [
          {
            textBn: 'এটি ইন্টারনেট ছাড়াই ছবি ডাউনলোড করে',
            textEn: 'It downloads images automatically offline',
            isCorrect: false,
          },
          {
            textBn: 'কোড রান করার আগেই টাইপ সংক্রান্ত ভুল ধরে ফেলে',
            textEn: 'It catches type errors before your code runs',
            isCorrect: true,
          },
          {
            textBn: 'HTML ও CSS লেখার দরকার পুরোপুরি বাদ দেয়',
            textEn: 'It completely replaces HTML and CSS',
            isCorrect: false,
          },
          {
            textBn: 'ফাইলের সাইজ সব সময় শূন্য করে দেয়',
            textEn: 'It guarantees zero-byte output files',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 02. TS Introduction
  // ────────────────────────────────────────────────────────────
  {
    slug: 'introduction',
    groupKey: 'ts-basics',
    sortOrder: 2,
    titleBn: 'TS পরিচিতি',
    titleEn: 'TS Introduction',
    contentBn: `**TypeScript** হলো JavaScript-এর একটি **superset**—অর্থাৎ যেকোনো বৈধ JavaScript কোডই বৈধ TypeScript কোড। সাধারণ JavaScript-এ ভ্যারিয়েবলের ভেতর যেকোনো সময় সংখ্যা থেকে স্ট্রিং বা অবজেক্ট রেখে দেওয়া যায়, আর ঠিক এখানেই বড় প্রজেক্টে নীরব বাগ তৈরি হয়।

ভাবো তো, চায়ের দোকানের অর্ডার স্লিপে **কাপ সংখ্যা** লেখার ঘরে কেউ লিখে দিল \`"তিন"\`—তখন \`"তিন" + 1\` হয়ে যাবে \`"তিন1"\`! JavaScript চুপচাপ মেনে নেয়, কিন্তু TypeScript সাথে সাথে লাল দাগ দিয়ে থামিয়ে দেয়।

## JavaScript-এ যে নীরব বাগ ঘটে

নিচের লাইভ কোডটা **Run** করে দেখো JavaScript কীভাবে সংখ্যার সাথে স্ট্রিং জুড়ে দিয়ে অদ্ভুত বিল বানায়:

\`\`\`js
function addDelivery(subtotal, fee) {
  return subtotal + fee;
}

console.log("সঠিক হিসাব:", addDelivery(500, 60));
console.log("অদ্ভুত বাগ:", addDelivery("500", 60));
\`\`\`

## TypeScript যেভাবে এই বাগ আটকায়

এবার একই ফাংশনটা TypeScript-এ লিখলে কী হয় দেখো:

\`\`\`ts
function addDelivery(subtotal: number, fee: number): number {
  return subtotal + fee;
}

addDelivery(500, 60);    // ✅ 560
addDelivery("500", 60);  // ❌ Error: Argument of type 'string' is not assignable to 'number'
\`\`\`

## কেন ডেভেলপাররা TypeScript পছন্দ করে?

| সুবিধা | বাস্তবে কী লাভ হয় |
| :--- | :--- |
| **Early bug catch** | অ্যাপ লাইভ হওয়ার আগেই ভুল ধরা পড়ে |
| **Smart autocomplete** | অবজেক্টের প্রপার্টি ও মেথড এডিটর নিজেই দেখিয়ে দেয় |
| **Safe refactoring** | ফাংশনের নাম বা প্যারামিটার বদলালে কোথায় ভাঙবে সাথে সাথে জানা যায় |

[[warn]]
TypeScript কিন্তু **রানটাইমে** (যেমন API থেকে আসা খারাপ ডেটা) চেক করে না। কম্পাইল শেষ হলেই সব টাইপ মুছে যায়—তাই বাইরের ইউজার ইনপুট বা API রেসপন্সের জন্য রানটাইম ভ্যালিডেশন (যেমন \`if\` চেক বা Zod) এখনো জরুরি।
[[/warn]]

[[note]]
একটা পুরোনো JavaScript প্রজেক্ট রাতারাতি বদলাতে হয় না। তুমি একটা একটা ফাইল \`.js\` থেকে \`.ts\` করে ধাপে ধাপে TypeScript-এ যেতে পারো।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**TypeScript** is a strict **superset** of JavaScript—meaning valid JavaScript is already valid TypeScript, plus optional static types. Plain JavaScript lets a variable morph from a number into a string at any moment, which is how quiet, nasty bugs slip into production.

If an API or teammate accidentally passes \`"500"\` instead of \`500\`, JavaScript happily glues the characters together and keeps going.

## Watch the classic JavaScript surprise

Hit **Run** below to see how one misplaced quote silently turns a bill calculation into string concatenation:

\`\`\`js
function addDelivery(subtotal, fee) {
  return subtotal + fee;
}

console.log("Expected:", addDelivery(500, 60));
console.log("Buggy:", addDelivery("500", 60));
\`\`\`

## How TypeScript stops it cold

Adding two parameter types turns a runtime headache into an instant editor squiggle:

\`\`\`ts
function addDelivery(subtotal: number, fee: number): number {
  return subtotal + fee;
}

addDelivery(500, 60);    // ✅ 560
addDelivery("500", 60);  // ❌ Argument of type 'string' is not assignable to parameter of type 'number'
\`\`\`

## What teams actually gain day to day

| Benefit | Real payoff |
| :--- | :--- |
| **Compile-time safety** | Mistakes surface while coding, not from angry user reports |
| **Editor autocomplete** | Know exact property names without digging through 6 files |
| **Fearless refactoring** | Rename a field and let the compiler list every spot to update |

[[warn]]
TypeScript only checks types at **compile time**. Once compiled to JS, every type annotation disappears—so always validate untrusted API payloads or user form inputs at runtime (for example with \`typeof\` checks or Zod).
[[/warn]]

[[note]]
You never have to rewrite a whole JS app at once. Rename one file from \`.js\` to \`.ts\` and adopt strict checks gradually.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '“TypeScript হলো JavaScript-এর superset” — এর মানে কী?',
        questionEn: 'What does it mean that TypeScript is a superset of JavaScript?',
        explanationBn:
          'superset মানে JavaScript-এর সব নিয়ম ও ফিচার TypeScript-এর ভেতর আছে, সাথে অতিরিক্ত টাইপ সিস্টেম যোগ হয়েছে।',
        explanationEn:
          'Every valid JavaScript feature exists inside TypeScript, with an optional static type system layered on top.',
        options: [
          {
            textBn: 'JavaScript-এর সব বৈধ কোড TypeScript-এ কাজ করে, সাথে বাড়তি টাইপ সুবিধা থাকে',
            textEn: 'Valid JS works inside TS, plus TS adds extra type features',
            isCorrect: true,
          },
          {
            textBn: 'TypeScript-এ কোনো JavaScript ফাংশন ব্যবহার করা যায় না',
            textEn: 'TypeScript forbids using JavaScript functions',
            isCorrect: false,
          },
          {
            textBn: 'TypeScript কেবল Python সার্ভারের সাথে চলে',
            textEn: 'TypeScript only runs alongside Python servers',
            isCorrect: false,
          },
          {
            textBn: 'TypeScript-এ লুপ ও অ্যারে নেই',
            textEn: 'TypeScript removes loops and arrays',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'API থেকে ভুল ডেটা এলে কি TypeScript রানটাইমে নিজেই তা আটকাবে?',
        questionEn: 'Does TypeScript automatically block bad API payloads at runtime?',
        explanationBn:
          'না! কম্পাইল হওয়ার পর সব টাইপ মুছে যায়। তাই রানটাইমে আসা বাইরের ডেটা চেক করতে আলাদা ভ্যালিডেশন কোড দরকার হয়।',
        explanationEn:
          'No—TypeScript erases all types during compilation, so runtime checks are still needed for external data.',
        options: [
          {
            textBn: 'হ্যাঁ, ব্রাউজার সব সময় টাইপ চেক করে',
            textEn: 'Yes, browsers enforce TS types at runtime',
            isCorrect: false,
          },
          {
            textBn: 'না, কম্পাইল হলে টাইপ মুছে যায়—রানটাইম ভ্যালিডেশন আলাদা করে লিখতে হয়',
            textEn: 'No, types are erased at compile time so runtime validation is still required',
            isCorrect: true,
          },
          {
            textBn: 'হ্যাঁ, কিন্তু শুধু Chrome ব্রাউজারে',
            textEn: 'Yes, but only inside Google Chrome',
            isCorrect: false,
          },
          {
            textBn: 'না, কারণ API কখনো JSON পাঠায় না',
            textEn: 'No, because APIs never return JSON',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 03. TS Get Started
  // ────────────────────────────────────────────────────────────
  {
    slug: 'get-started',
    groupKey: 'ts-basics',
    sortOrder: 3,
    titleBn: 'TS শুরু করা (Get Started)',
    titleEn: 'TS Get Started',
    contentBn: `নিজের কম্পিউটারে **TypeScript** সেটআপ করতে Node.js এবং মাত্র একটি প্যাকেজই যথেষ্ট। কম্পাইলারের নাম \`tsc\` (TypeScript Compiler), যা তোমার \`.ts\` ফাইল চেক করে ক্লিন \`.js\` ফাইল তৈরি করে দেয়।

## ধাপে ধাপে সেটআপ (মাত্র ৩টি কমান্ড)

টার্মিনালে প্রজেক্ট ফোল্ডার খুলে নিচের কমান্ডগুলো চালাও:

\`\`\`bash
npm init -y
npm install --save-dev typescript
npx tsc --init
\`\`\`

শেষ কমান্ডটি তোমার ফোল্ডারে একটি \`tsconfig.json\` ফাইল তৈরি করবে। এটাই হলো TypeScript-এর কন্ট্রোল রুম—কোন ফোল্ডার চেক হবে, কতটা কড়া নিয়ম চলবে, সব এখানেই লেখা থাকে।

## প্রথম \`.ts\` ফাইল কম্পাইল করার নিয়ম

\`app.ts\` নামের ফাইলে নিচের কোডটি লিখো:

\`\`\`ts
const studentName: string = "রাকিব";
const batch: number = 7;

console.log(\`\${studentName} — ব্যাচ \${batch}\`);
\`\`\`

তারপর টার্মিনালে \`npx tsc\` চালালেই পাশেই \`app.js\` তৈরি হবে, আর \`node app.js\` দিয়ে আউটপুট দেখতে পারবে। নিচে সেই রানটাইম JS কোডটি চালিয়ে দেখো:

\`\`\`js
const studentName = "রাকিব";
const batch = 7;

console.log(\`\${studentName} — ব্যাচ \${batch}\`);
console.log("সেটআপ সফল!");
\`\`\`

## \`tsconfig.json\`-এর ৩টি জরুরি অপশন

| অপশন | কাজ |
| :--- | :--- |
| \`"strict": true\` | সব গুরুত্বপূর্ণ টাইপ চেক চালু রাখে (সব সময় অন রাখো) |
| \`"target": "ES2022"\` | কোন ভার্সনের JavaScript তৈরি হবে |
| \`"outDir": "./dist"\` | কম্পাইল হওয়া \`.js\` ফাইলগুলো আলাদা ফোল্ডারে রাখে |

[[tip]]
আধুনিক প্রজেক্টে বারবার হাতে \`tsc\` না চালিয়ে \`npx tsc --watch\` চালু রাখলে ফাইল সেভ করার সাথে সাথেই অটো-চেক ও কম্পাইল হবে। আর Next.js বা Vite ব্যবহার করলে TypeScript আগে থেকেই সেটআপ করা থাকে!
[[/tip]]

[[warn]]
\`"strict": false\` দিয়ে শুরু করলে শুরুতে ঝামেলা কম মনে হলেও TypeScript-এর আসল শক্তিটাই হারিয়ে যাবে। নতুন প্রজেক্টে প্রথম দিন থেকেই \`"strict": true\` চালু রাখো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Setting up **TypeScript** locally takes Node.js and a single dev dependency. The compiler command is \`tsc\`, which type-checks your \`.ts\` source files and emits plain \`.js\` files that Node or any browser can run.

## Three commands to get running

Inside a fresh project folder, run:

\`\`\`bash
npm init -y
npm install --save-dev typescript
npx tsc --init
\`\`\`

That last command generates \`tsconfig.json\`—the configuration file where you tell TypeScript how strict to be and where to output compiled files.

## Compile your first \`.ts\` file

Save this as \`app.ts\`:

\`\`\`ts
const studentName: string = "Nadia";
const batch: number = 7;

console.log(\`\${studentName} — Batch \${batch}\`);
\`\`\`

Run \`npx tsc\` to emit \`app.js\`, then execute it with \`node app.js\`. Here is the exact runtime result—hit **Run** to tweak it:

\`\`\`js
const studentName = "Nadia";
const batch = 7;

console.log(\`\${studentName} — Batch \${batch}\`);
console.log("Setup verified!");
\`\`\`

## Three \`tsconfig.json\` settings worth knowing early

| Option | What it controls |
| :--- | :--- |
| \`"strict": true\` | Turns on TypeScript's core safety checks (always keep on) |
| \`"target": "ES2022"\` | JavaScript version emitted by the compiler |
| \`"outDir": "./dist"\` | Sends generated \`.js\` files to a clean build folder |

[[tip]]
Use \`npx tsc --watch\` during local practice so TypeScript recompiles on every save. And if you use Vite or Next.js, TypeScript comes pre-configured out of the box.
[[/tip]]

[[warn]]
Turning off \`"strict": true\` makes errors quieter at first, but it hides null/undefined crashes and defeats most of the reason to use TypeScript. Start strict from day one.
[[/warn]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন কমান্ডটি প্রজেক্টে tsconfig.json ফাইল তৈরি করে?',
        questionEn: 'Which command creates a new tsconfig.json file in your project?',
        explanationBn:
          'npx tsc --init চালালে TypeScript কম্পাইলার ডিফল্ট অপশনসহ একটি নতুন tsconfig.json ফাইল তৈরি করে দেয়।',
        explanationEn:
          'npx tsc --init initializes a starter tsconfig.json with commented compiler options.',
        options: [
          {
            textBn: 'npx tsc --init',
            textEn: 'npx tsc --init',
            isCorrect: true,
          },
          {
            textBn: 'npm start ts',
            textEn: 'npm start ts',
            isCorrect: false,
          },
          {
            textBn: 'node --tsconfig',
            textEn: 'node --tsconfig',
            isCorrect: false,
          },
          {
            textBn: 'git init typescript',
            textEn: 'git init typescript',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'tsconfig.json-এ "strict": true চালু রাখা ভালো কেন?',
        questionEn: 'Why should you keep "strict": true enabled in tsconfig.json?',
        explanationBn:
          'strict মোড null/undefined এবং implicit any-র মতো সূক্ষ্ম বাগগুলো আগেই ধরে ফেলে, ফলে কোড অনেক বেশি নির্ভরযোগ্য হয়।',
        explanationEn:
          'Strict mode turns on essential safety checks like strictNullChecks and noImplicitAny so subtle bugs cannot slip through.',
        options: [
          {
            textBn: 'এটি CSS রঙকে আরও উজ্জ্বল করে',
            textEn: 'It makes CSS colors brighter',
            isCorrect: false,
          },
          {
            textBn: 'এটি null, undefined ও অস্পষ্ট টাইপের ভুলগুলো আগেই ধরে ফেলে',
            textEn: 'It catches null, undefined, and implicit-any mistakes early',
            isCorrect: true,
          },
          {
            textBn: 'এটি JavaScript ফাইল মুছে ফেলে',
            textEn: 'It deletes JavaScript files automatically',
            isCorrect: false,
          },
          {
            textBn: 'এটি কোডকে ইন্টারনেট ছাড়াই সার্ভারে হোস্ট করে',
            textEn: 'It deploys the app without internet access',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 04. TS Simple Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'simple-types',
    groupKey: 'ts-basics',
    sortOrder: 4,
    titleBn: 'TS বেসিক টাইপস (Simple Types)',
    titleEn: 'TS Simple Types',
    contentBn: `TypeScript-এ সবচেয়ে বেশি ব্যবহৃত ৩টি বেসিক (primitive) টাইপ হলো **\`string\`**, **\`number\`**, এবং **\`boolean\`**। তুমি চাইলে টাইপ সরাসরি লিখে দিতে পারো (**explicit**), অথবা TypeScript-কে মান দেখে নিজেই অনুমান করতে দিতে পারো (**type inference**)।

## Explicit বনাম Inference — কোনটা কখন?

\`\`\`ts
// Explicit (সরাসরি টাইপ লেখা)
let city: string = "Dhaka";
let price: number = 250;
let isPaid: boolean = true;

// Inference (TypeScript নিজেই বুঝে নেবে)
let tea = "Milk Tea";     // inferred as string
let cups = 2;             // inferred as number
// cups = "two";          // ❌ Error!
\`\`\`

বাস্তবে সাধারণ ভ্যারিয়েবল ইনিশিয়ালাইজ করার সময় **inference** ব্যবহার করাই ক্লিন ও আধুনিক অভ্যাস। আর ফাঁকা ভ্যারিয়েবল বা ফাংশন প্যারামিটারের ক্ষেত্রে অবশ্যই **explicit** টাইপ লিখবে।

## লাইভ রানটাইম চেক (TryIt)

নিচের JS উদাহরণে মানগুলো বদলে **Run** চাপো আর দেখো JavaScript রানটাইমে \`typeof\` কী রিটার্ন করে:

\`\`\`js
let city = "Dhaka";
let price = 250;
let isPaid = true;

console.log(city, "→", typeof city);
console.log(price, "→", typeof price);
console.log(isPaid, "→", typeof isPaid);
\`\`\`

## ৩টি সাধারণ ভুল এড়িয়ে চলো

| লিখবে না (ভুল/খারাপ) | লিখবে (সঠিক) |
| :--- | :--- |
| \`String\`, \`Number\`, \`Boolean\` (বড় হাতের) | \`string\`, \`number\`, \`boolean\` (ছোট হাতের) |
| \`let score = 0; score = "high"\` | একই টাইপ বজায় রাখো |
| \`let count: number = 10;\` (সব জায়গায় জোর করে) | \`let count = 10;\` (ইনফারেন্সে ভরসা করো) |

[[warn]]
বড় হাতের \`String\` আর ছোট হাতের \`string\` এক জিনিস নয়! \`String\` হলো JavaScript-এর wrapper অবজেক্ট, তাই টাইপ লেখার সময় **সব সময় ছোট হাতের** \`string\`, \`number\`, \`boolean\` ব্যবহার করবে।
[[/warn]]

[[tip]]
VS Code-এ যেকোনো ভ্যারিয়েবলের ওপর মাউস রাখলেই TypeScript দেখিয়ে দেবে সে কী টাইপ অনুমান করেছে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The three everyday primitive types in TypeScript are **\`string\`**, **\`number\`**, and **\`boolean\`**. You can spell them out yourself (**explicit annotation**), or let TypeScript figure them out from the initial value (**type inference**).

## Explicit vs. inferred types

\`\`\`ts
// Explicit annotations
let city: string = "Dhaka";
let price: number = 250;
let isPaid: boolean = true;

// Type inference (preferred when initializing right away)
let drink = "Iced Latte";  // inferred as string
let qty = 2;               // inferred as number
// qty = "two";            // ❌ Type 'string' is not assignable to type 'number'
\`\`\`

Let inference do the boring work for initialized variables, and save explicit annotations for function parameters, return types, or variables declared without an initial value.

## Check the runtime types live

Hit **Run** to confirm what JavaScript's \`typeof\` sees once the annotations are compiled away:

\`\`\`js
let city = "Dhaka";
let price = 250;
let isPaid = true;

console.log(city, "→", typeof city);
console.log(price, "→", typeof price);
console.log(isPaid, "→", typeof isPaid);
\`\`\`

## Quick comparison

| Avoid | Prefer |
| :--- | :--- |
| \`String\`, \`Number\`, \`Boolean\` (boxed objects) | \`string\`, \`number\`, \`boolean\` (primitives) |
| Changing a variable's type later | Keeping one predictable type |
| Redundant \`const x: number = 5\` everywhere | Clean \`const x = 5\` (inferred) |

[[warn]]
Always use lowercase \`string\`, \`number\`, and \`boolean\`. Uppercase \`String\`, \`Number\`, and \`Boolean\` refer to boxed JavaScript wrapper objects and cause subtle compatibility errors.
[[/warn]]

[[tip]]
Hover over any variable in your editor to see the exact type TypeScript inferred—it is the fastest way to build type intuition.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'let name = "Sadia"; লিখলে TypeScript name-এর টাইপ কী ধরবে?',
        questionEn: 'What type does TypeScript infer for let name = "Sadia";?',
        explanationBn:
          'মান দেখে TypeScript নিজেই বুঝে নেয় যে এটি string। একে Type Inference বলে।',
        explanationEn:
          'Because the initial value is a text literal, TypeScript automatically infers the type string.',
        options: [
          {
            textBn: 'any',
            textEn: 'any',
            isCorrect: false,
          },
          {
            textBn: 'string',
            textEn: 'string',
            isCorrect: true,
          },
          {
            textBn: 'String (বড় হাতের অবজেক্ট)',
            textEn: 'String (uppercase object)',
            isCorrect: false,
          },
          {
            textBn: 'unknown',
            textEn: 'unknown',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোনটি টাইপ অ্যানোটেশনের সঠিক আধুনিক নিয়ম?',
        questionEn: 'Which casing is right for primitive TypeScript type annotations?',
        explanationBn:
          'সব সময় ছোট হাতের string, number, boolean ব্যবহার করা উচিত—বড় হাতেরগুলো wrapper অবজেক্ট।',
        explanationEn:
          'Always use lowercase primitive names: string, number, and boolean.',
        options: [
          {
            textBn: 'let age: number = 22;',
            textEn: 'let age: number = 22;',
            isCorrect: true,
          },
          {
            textBn: 'let age: Number = 22;',
            textEn: 'let age: Number = 22;',
            isCorrect: false,
          },
          {
            textBn: 'let age: INT = 22;',
            textEn: 'let age: INT = 22;',
            isCorrect: false,
          },
          {
            textBn: 'let age: Numeric = 22;',
            textEn: 'let age: Numeric = 22;',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 05. TS Special Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'special-types',
    groupKey: 'ts-basics',
    sortOrder: 5,
    titleBn: 'TS স্পেশাল টাইপস (any, unknown, never)',
    titleEn: 'TS Special Types',
    contentBn: `সাধারণ \`string\` বা \`number\`-এর বাইরে TypeScript-এ কিছু বিশেষ টাইপ আছে—**\`any\`**, **\`unknown\`**, **\`never\`**, **\`undefined\`**, এবং **\`null\`**। এর মধ্যে \`any\` বনাম \`unknown\`-এর পার্থক্য বুঝলেই তুমি অনেক বড় বাগ থেকে বেঁচে যাবে।

## \`any\` বনাম \`unknown\` — কে নিরাপদ?

\`\`\`ts
// any: সব চেক বন্ধ! (ঝুঁকিপূর্ণ)
let risky: any = "hello";
risky = 42;
risky.toUpperCase(); // কম্পাইলার চুপ! কিন্তু রানটাইমে CRASH!

// unknown: আগে চেক করো, তারপর ব্যবহার করো (নিরাপদ)
let safeValue: unknown = "hello";
// safeValue.toUpperCase(); // ❌ Error: 'safeValue' is of type 'unknown'

if (typeof safeValue === "string") {
  console.log(safeValue.toUpperCase()); // ✅ HELLO
}
\`\`\`

সহজ কথায়: **\`any\`** হলো দরজা খুলে দারোয়ানকে ছুটি দেওয়া, আর **\`unknown\`** হলো আগে আইডি কার্ড দেখে তারপর ঢুকতে দেওয়া।

## \`never\`, \`undefined\` ও \`null\`

- **\`never\`:** এমন ফাংশনের রিটার্ন টাইপ যেটা কখনো স্বাভাবিক ভাবে শেষ হয় না (যেমন সব সময় \`throw new Error(...)\` করে)
- **\`undefined\`:** ভ্যারিয়েবল তৈরি হয়েছে, কিন্তু এখনো কোনো মান দেওয়া হয়নি
- **\`null\`:** ইচ্ছা করেই “কোনো মান নেই” (খালি) বোঝানো হয়েছে

\`\`\`ts
function fail(message: string): never {
  throw new Error(message);
}
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

\`unknown\` যেভাবে \`typeof\` চেক করে নিরাপদে ব্যবহার করতে হয়, নিচে **Run** চেপে দেখো:

\`\`\`js
function printShout(value) {
  if (typeof value === "string") {
    console.log("Upper:", value.toUpperCase());
  } else {
    console.log("String নয়, আসল টাইপ:", typeof value);
  }
}

printShout("typescript");
printShout(99);
\`\`\`

[[warn]]
\`any\` ব্যবহার করলে TypeScript-এর পুরো লাভটাই নষ্ট হয়ে যায়। API রেসপন্স বা \`catch\` ব্লকের ডেটার টাইপ না জানলে **\`unknown\`** ব্যবহার করো, তারপর চেক করে কাজ করো।
[[/warn]]

[[tip]]
মনে রাখার শর্টকাট: অজানা ডেটা = \`unknown\`, কখনো রিটার্ন করবে না = \`never\`, সাধারণ কোনো রিটার্ন ভ্যালু নেই = \`void\`।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Beyond primitives, TypeScript gives you special types for tricky edges: **\`any\`**, **\`unknown\`**, **\`never\`**, **\`undefined\`**, and **\`null\`**. Knowing when to reach for \`unknown\` instead of \`any\` is one of the highest-leverage habits in TypeScript.

## \`any\` vs. \`unknown\`

\`\`\`ts
// any disables type checking completely (dangerous)
let risky: any = "hello";
risky = 42;
risky.toUpperCase(); // No compiler error, crashes at runtime!

// unknown forces you to prove the type first (safe)
let input: unknown = "hello";
// input.toUpperCase(); // ❌ 'input' is of type 'unknown'

if (typeof input === "string") {
  console.log(input.toUpperCase()); // ✅ Safe: narrowed to string
}
\`\`\`

Think of \`any\` as turning off the smoke alarm, while \`unknown\` simply asks you to check what is inside the box before touching it.

## \`never\`, \`undefined\`, and \`null\`

- **\`never\`:** a function that never finishes normally (for instance, it always throws an error)
- **\`undefined\`:** a variable has not been assigned a value yet
- **\`null\`:** an intentional empty value

\`\`\`ts
function crash(msg: string): never {
  throw new Error(msg);
}
\`\`\`

## Try the safe narrowing pattern live

Hit **Run** and swap values to see how a simple \`typeof\` guard prevents a runtime crash:

\`\`\`js
function printUpper(value) {
  if (typeof value === "string") {
    console.log("Shout:", value.toUpperCase());
  } else {
    console.log("Not a string, received:", typeof value);
  }
}

printUpper("typescript");
printUpper(42);
\`\`\`

[[warn]]
Reaching for \`any\` silences the compiler and hides real crashes—like calling \`.toUpperCase()\` on a number. Prefer \`unknown\` whenever data comes from outside your control.
[[/warn]]

[[tip]]
Quick mental rule: unknown shape → \`unknown\`; throws or loops forever → \`never\`; finishes cleanly without returning data → \`void\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ভ্যালুর টাইপ আগে থেকে না জানলে কোনটি ব্যবহার করা সবচেয়ে নিরাপদ?',
        questionEn: 'Which type is the safest choice when a value’s shape is not known yet?',
        explanationBn:
          'unknown ব্যবহার করলে সরাসরি মেথড কল করা যায় না—আগে typeof বা টাইপ চেক করে নিশ্চিত হতে হয়। তাই এটি any-র চেয়ে অনেক নিরাপদ।',
        explanationEn:
          'unknown requires you to narrow or check the type before calling methods, avoiding silent runtime crashes.',
        options: [
          {
            textBn: 'any',
            textEn: 'any',
            isCorrect: false,
          },
          {
            textBn: 'unknown',
            textEn: 'unknown',
            isCorrect: true,
          },
          {
            textBn: 'never',
            textEn: 'never',
            isCorrect: false,
          },
          {
            textBn: 'object',
            textEn: 'object',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ফাংশন সব সময় throw new Error(...) করলে তার রিটার্ন টাইপ কী হবে?',
        questionEn: 'What is the best return type for a function that always throws an error?',
        explanationBn:
          'যে ফাংশন কখনো স্বাভাবিকভাবে রিটার্ন করে না (সব সময় error থ্রো করে বা infinite loop চালায়), তার রিটার্ন টাইপ never।',
        explanationEn:
          'Functions that always throw or never terminate normally have the return type never.',
        options: [
          {
            textBn: 'never',
            textEn: 'never',
            isCorrect: true,
          },
          {
            textBn: 'string',
            textEn: 'string',
            isCorrect: false,
          },
          {
            textBn: 'boolean',
            textEn: 'boolean',
            isCorrect: false,
          },
          {
            textBn: 'null',
            textEn: 'null',
            isCorrect: false,
          },
        ],
      },
    ],
  },
]
