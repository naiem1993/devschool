import type { TsChapterDef } from './types'

/**
 * TypeScript Batch 3 (Lessons 11–15 — opens ts-core):
 *   11. union-types    — TS Union Types
 *   12. literal-types  — TS Literal Types
 *   13. functions      — TS Functions
 *   14. casting        — TS Casting
 *   15. classes        — TS Classes
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const TS_BATCH_03: TsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 11. TS Union Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'union-types',
    groupKey: 'ts-core',
    sortOrder: 11,
    titleBn: 'TS ইউনিয়ন টাইপস (Union Types)',
    titleEn: 'TS Union Types',
    contentBn: `**Union Type** (\`|\`) দিয়ে একটি ভ্যারিয়েবল বা প্যারামিটারে একাধিক নির্দিষ্ট টাইপের যেকোনো একটি রাখার অনুমতি দেওয়া হয়—যেমন ইউজারের ID হতে পারে \`string | number\`। \`any\` ব্যবহার করে সব চেক বন্ধ করে দেওয়ার বদলে ইউনিয়ন দিয়ে ঠিক যতটুকু নমনীয়তা দরকার ততটুকুই নেওয়া যায়।

## ইউনিয়ন টাইপ ব্যবহার ও \`typeof\` চেক

\`\`\`ts
function printId(id: string | number): void {
  if (typeof id === "string") {
    console.log("ID:", id.toUpperCase()); // এখানে id নিশ্চিতভাবে string
  } else {
    console.log("ID:", id.toFixed(0));    // এখানে id নিশ্চিতভাবে number
  }
}

printId("bk-205");
printId(205);
// printId(true); // ❌ Error: boolean is not assignable to string | number
\`\`\`

## অ্যারেতে ইউনিয়ন টাইপ (বন্ধনী জরুরি!)

\`\`\`ts
const mixed: (string | number)[] = ["চা", 2, "বিস্কুট", 1];
// সতর্কতা: string | number[] মানে হয় "একটা string" অথবা "number-এর অ্যারে"!
\`\`\`

## লাইভ রানটাইম প্র্যাকটিস (TryIt)

নিচের JS কোডে \`id\` হিসেবে স্ট্রিং ও সংখ্যা দুটোই পাঠিয়ে **Run** চাপো:

\`\`\`js
function formatId(id) {
  if (typeof id === "string") {
    return "#" + id.trim().toUpperCase();
  }
  return "#" + String(id).padStart(4, "0");
}

console.log(formatId("  dev-9 "));
console.log(formatId(42));
\`\`\`

[[warn]]
\`string | number\` টাইপের মানের ওপর সরাসরি \`.toUpperCase()\` কল করলে TypeScript এরর দেবে—কারণ \`number\`-এ এই মেথড নেই! আগে \`typeof\` দিয়ে টাইপটা ভাগ (narrow) করে নাও।
[[/warn]]

[[tip]]
\`\`\`ts
let selectedUser: string | null = null;
\`\`\`
রিটার্ন বা স্টেটে কোনো মান “এখনো আসেনি” বোঝাতে \`T | null\` হলো TypeScript-এর সবচেয়ে পরিষ্কার প্যাটার্ন।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **union type** (\`|\`) lets a value safely be one of several known types—like an ID that accepts either a \`string\` or a \`number\`. You get real-world flexibility without throwing away safety with \`any\`.

## Narrow before calling type-specific methods

\`\`\`ts
function printId(id: string | number): void {
  if (typeof id === "string") {
    console.log("ID:", id.toUpperCase()); // narrowed to string
  } else {
    console.log("ID:", id.toFixed(0));    // narrowed to number
  }
}

printId("bk-205");
printId(205);
// printId(true); // ❌ boolean is not assignable to string | number
\`\`\`

## Watch your parentheses in array unions

\`\`\`ts
const mixed: (string | number)[] = ["Tea", 2, "Toast", 1];
// Warning: string | number[] means "a single string OR an array of numbers"!
\`\`\`

## Try the narrowed function live

Hit **Run** and add another test call with a different string or number:

\`\`\`js
function formatId(id) {
  if (typeof id === "string") {
    return "#" + id.trim().toUpperCase();
  }
  return "#" + String(id).padStart(4, "0");
}

console.log(formatId("  dev-9 "));
console.log(formatId(42));
\`\`\`

[[warn]]
TypeScript only lets you access properties that exist on **every** member of a union. Always narrow with \`typeof\` (or an \`if\` check) before calling \`.toUpperCase()\` or \`.toFixed()\`.
[[/warn]]

[[tip]]
Modeling empty or loading state as \`User | null\` beats inventing fake placeholder objects every time.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'string | number[] এবং (string | number)[]-এর মধ্যে পার্থক্য কী?',
        questionEn: 'What is the difference between string | number[] and (string | number)[]?',
        explanationBn:
          'বন্ধনী ছাড়া string | number[] মানে “একটি string অথবা number-এর অ্যারে”। আর (string | number)[] মানে এমন একটি অ্যারে যার ভেতর string ও number দুটোই থাকতে পারে।',
        explanationEn:
          'Without parentheses it is either one string or an array of numbers; with parentheses it is an array containing strings and/or numbers.',
        options: [
          {
            textBn: 'প্রথমটি হয় একটি string নয়তো number[]; দ্বিতীয়টি মিশ্র অ্যারে',
            textEn: 'The first is one string OR a number array; the second is a mixed array',
            isCorrect: true,
          },
          {
            textBn: 'দুটো একদমই এক',
            textEn: 'Both mean the exact same thing',
            isCorrect: false,
          },
          {
            textBn: 'দ্বিতীয়টি কেবল boolean নেয়',
            textEn: 'The second only accepts booleans',
            isCorrect: false,
          },
          {
            textBn: 'প্রথমটিতে Syntax Error হয়',
            textEn: 'The first is a syntax error',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'function show(x: string | number) এর ভেতর সরাসরি x.toUpperCase() লিখলে এরর হয় কেন?',
        questionEn: 'Why does calling x.toUpperCase() directly inside function show(x: string | number) fail?',
        explanationBn:
          'number টাইপে .toUpperCase() মেথড নেই, তাই আগে typeof x === "string" চেক করতে হয়।',
        explanationEn:
          'toUpperCase does not exist on number, so TypeScript requires narrowing x to string first.',
        options: [
          {
            textBn: 'কারণ x একটি number-ও হতে পারে, আর number-এ .toUpperCase() নেই',
            textEn: 'Because x might be a number, which has no .toUpperCase() method',
            isCorrect: true,
          },
          {
            textBn: 'TypeScript-এ .toUpperCase() বন্ধ',
            textEn: 'TypeScript disables .toUpperCase()',
            isCorrect: false,
          },
          {
            textBn: 'ফাংশনের নাম show হতে পারে না',
            textEn: 'Functions cannot be named show',
            isCorrect: false,
          },
          {
            textBn: 'union টাইপে কোনো if ব্যবহার করা যায় না',
            textEn: 'Unions cannot be used with if statements',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 12. TS Literal Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'literal-types',
    groupKey: 'ts-core',
    sortOrder: 12,
    titleBn: 'TS লিটারাল টাইপস (Literal Types)',
    titleEn: 'TS Literal Types',
    contentBn: `**Literal Type** মানে শুধু \`string\` বা \`number\` নয়—**একদম নির্দিষ্ট কোনো মান**! যেমন অ্যাপের থিম হতে পারে কেবল \`"light" | "dark"\`, আর ডাইস রোল হতে পারে কেবল \`1 | 2 | 3 | 4 | 5 | 6\`।

## স্ট্রিং ও নাম্বার লিটারাল ইউনিয়ন

\`\`\`ts
type Theme = "light" | "dark";
type RequestState = "idle" | "loading" | "success" | "error";

let currentTheme: Theme = "dark";
// currentTheme = "blue"; // ❌ Error: Type '"blue"' is not assignable to type 'Theme'

function setState(state: RequestState): void {
  console.log("State:", state);
}
setState("loading"); // ✅
\`\`\`

## \`const\` বনাম \`let\` এবং \`as const\`

\`\`\`ts
const mode = "fast";   // টাইপ হলো: "fast" (লিটারাল)
let mode2 = "fast";    // টাইপ হলো: string (কারণ পরে বদলাতে পারে)

const config = {
  method: "GET",
} as const;            // config.method-এর টাইপ এখন: "GET"
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

লিটারাল স্ট্যাটাস অনুযায়ী UI টেক্সট বদলানোর উদাহরণটি নিচে **Run** করে দেখো:

\`\`\`js
function stateMessage(state) {
  const messages = {
    idle: "শুরু করার জন্য প্রস্তুত",
    loading: "লোড হচ্ছে...",
    success: "ডেটা পাওয়া গেছে!",
    error: "কিছু একটা সমস্যা হয়েছে",
  };
  return messages[state];
}

console.log(stateMessage("loading"));
console.log(stateMessage("success"));
\`\`\`

[[tip]]
API কল বা ফর্মের বাটনের অবস্থা মডেল করতে লিটারাল ইউনিয়ন (\`"idle" | "loading" | "success" | "error"\`) ব্যবহার করলে বানান ভুলের কোনো সুযোগই থাকে না—এডিটর নিজেই ৪টি অপশন অটোকমপ্লিট করে দেবে!
[[/tip]]

[[note]]
একই প্যাটার্ন CSS বা ইভেন্ট নামের জন্যও দারুণ: যেমন \`type Size = "sm" | "md" | "lg"\` বা \`type HttpMethod = "GET" | "POST" | "DELETE"\`।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Literal types** narrow a variable down from “any string” or “any number” to **exact allowed values**—such as \`"light" | "dark"\` or \`"GET" | "POST"\`. That eliminates typo bugs across state logic and UI props.

## String and number literal unions

\`\`\`ts
type Theme = "light" | "dark";
type RequestState = "idle" | "loading" | "success" | "error";

let currentTheme: Theme = "dark";
// currentTheme = "blue"; // ❌ Type '"blue"' is not assignable to type 'Theme'

function setState(state: RequestState): void {
  console.log("State:", state);
}
setState("loading"); // ✅
\`\`\`

## Why \`const\` and \`as const\` stay literal

\`\`\`ts
const speed = "fast";   // inferred as literal "fast"
let speed2 = "fast";    // widened to string

const req = {
  method: "GET",
} as const;             // req.method is locked to "GET"
\`\`\`

## Try mapping literal states live

Hit **Run** and swap \`"loading"\` for \`"error"\`:

\`\`\`js
function stateMessage(state) {
  const messages = {
    idle: "Ready to start",
    loading: "Loading data...",
    success: "Loaded cleanly!",
    error: "Something went wrong",
  };
  return messages[state];
}

console.log(stateMessage("loading"));
console.log(stateMessage("success"));
\`\`\`

[[tip]]
Literal unions shine in React props (\`size?: "sm" | "md" | "lg"\`) and API clients—your editor autocompletes every valid choice automatically.
[[/tip]]

[[note]]
Without \`as const\`, TypeScript widens object properties like \`{ method: "GET" }\` to plain \`string\`, which can fail when passed to a function expecting \`"GET" | "POST"\`.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'const req = { method: "GET" }; লিখলে TypeScript req.method-এর টাইপ কী ধরবে?',
        questionEn: 'What type does TypeScript infer for req.method in const req = { method: "GET" };?',
        explanationBn:
          'অবজেক্টের প্রপার্টি পরে বদলানো যেতে পারে, তাই as const ছাড়া TypeScript req.method-কে সাধারণ string হিসেবে ধরে।',
        explanationEn:
          'Object properties remain mutable by default, so TypeScript widens req.method to string unless you add as const.',
        options: [
          {
            textBn: 'string (as const না দিলে লিটারাল থাকে না)',
            textEn: 'string (widened unless you add as const)',
            isCorrect: true,
          },
          {
            textBn: '"GET" (সব সময় লিটারাল)',
            textEn: '"GET" (always literal)',
            isCorrect: false,
          },
          {
            textBn: 'readonly',
            textEn: 'readonly',
            isCorrect: false,
          },
          {
            textBn: 'never',
            textEn: 'never',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন টাইপটি HTTP মেথডের জন্য সবচেয়ে নিরাপদ?',
        questionEn: 'Which type definition is safest for allowed HTTP methods?',
        explanationBn:
          'নির্দিষ্ট স্ট্রিংগুলোর ইউনিয়ন ("GET" | "POST" | "DELETE") দিলে অন্য কোনো ভুল স্ট্রিং পাস করা যায় না।',
        explanationEn:
          'A string literal union restricts inputs strictly to the valid HTTP verbs.',
        options: [
          {
            textBn: 'type Method = "GET" | "POST" | "DELETE";',
            textEn: 'type Method = "GET" | "POST" | "DELETE";',
            isCorrect: true,
          },
          {
            textBn: 'type Method = string;',
            textEn: 'type Method = string;',
            isCorrect: false,
          },
          {
            textBn: 'type Method = any;',
            textEn: 'type Method = any;',
            isCorrect: false,
          },
          {
            textBn: 'type Method = object;',
            textEn: 'type Method = object;',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 13. TS Functions
  // ────────────────────────────────────────────────────────────
  {
    slug: 'functions',
    groupKey: 'ts-core',
    sortOrder: 13,
    titleBn: 'TS ফাংশন (Functions)',
    titleEn: 'TS Functions',
    contentBn: `TypeScript-এ **ফাংশন**-এর প্যারামিটারে টাইপ লেখা সবচেয়ে গুরুত্বপূর্ণ, কারণ TypeScript নিজে থেকে অনুমান করতে পারে না কে কোন আর্গুমেন্ট পাঠাবে। সাথে রিটার্ন টাইপ পরিষ্কার রাখলে ফাংশন ব্যবহার করা ও ভুল ধরা দুটোই অনেক সহজ হয়ে যায়।

## প্যারামিটার, রিটার্ন, Optional ও Default মান

\`\`\`ts
function greet(name: string, title?: string): string {
  return title ? \`Hello, \${title} \${name}\` : \`Hello, \${name}\`;
}

function addTax(amount: number, rate: number = 0.05): number {
  return amount + amount * rate;
}

function logEvent(msg: string): void {
  console.log("[LOG]", msg); // কিছু রিটার্ন না করলে void
}
\`\`\`

## Function Type Alias (কলব্যাক ও হ্যান্ডলারের জন্য)

\`\`\`ts
type MathOp = (a: number, b: number) => number;
const multiply: MathOp = (x, y) => x * y;
\`\`\`

## লাইভ রানটাইম প্র্যাকটিস (TryIt)

ডিফল্ট ও rest প্যারামিটারসহ নিচের JS ফাংশনটি **Run** করে দেখো:

\`\`\`js
function addTax(amount, rate = 0.05) {
  return amount + amount * rate;
}

function sumAll(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log("ট্যাক্সসহ:", addTax(1000));
console.log("১৫% ট্যাক্স:", addTax(1000, 0.15));
console.log("মোট যোগ:", sumAll(10, 20, 30, 40));
\`\`\`

[[warn]]
প্যারামিটারে default মান দিলে (\`rate = 0.05\`) তার পাশে আবার \`?\` (\`rate?: number = 0.05\`) লেখা যাবে না—দুটো একসাথে ব্যবহার করলে TypeScript সিনট্যাক্স এরর দেয়!
[[/warn]]

[[tip]]
অপশনাল প্যারামিটার (\`title?: string\`) সব সময় **আবশ্যিক প্যারামিটারগুলোর পরে** রাখবে, নইলে কলারকে মাঝখানে \`undefined\` পাস করতে হবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Typing **function parameters** is the single highest-value habit in TypeScript, because the compiler cannot guess what callers will pass in. Adding explicit return types keeps larger functions predictable and catches accidental missing \`return\` statements early.

## Parameters, return types, optionals, defaults, and \`void\`

\`\`\`ts
function greet(name: string, title?: string): string {
  return title ? \`Hello, \${title} \${name}\` : \`Hello, \${name}\`;
}

function addTax(amount: number, rate: number = 0.05): number {
  return amount + amount * rate;
}

function logEvent(msg: string): void {
  console.log("[LOG]", msg); // returns nothing
}
\`\`\`

## Reusable function type aliases

\`\`\`ts
type MathOp = (a: number, b: number) => number;
const multiply: MathOp = (x, y) => x * y;
\`\`\`

## Run the compiled function helpers live

Hit **Run** and tweak the tax rate or argument list:

\`\`\`js
function addTax(amount, rate = 0.05) {
  return amount + amount * rate;
}

function sumAll(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log("Default 5%:", addTax(1000));
console.log("Custom 15%:", addTax(1000, 0.15));
console.log("Sum:", sumAll(10, 20, 30, 40));
\`\`\`

[[warn]]
Never combine \`?\` and a default value on the same parameter (\`rate?: number = 0.05\` is invalid). A default value already makes the parameter optional for callers.
[[/warn]]

[[tip]]
Always place optional parameters after required ones so callers never have to pass awkward \`undefined\` placeholders.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি ফাংশন শুধু console.log() করে, কোনো মান return করে না—এর রিটার্ন টাইপ কী হবে?',
        questionEn: 'What return type fits a function that only calls console.log() and returns nothing?',
        explanationBn:
          'যে ফাংশন স্বাভাবিকভাবে শেষ হয় কিন্তু কোনো মান রিটার্ন করে না, তার রিটার্ন টাইপ void।',
        explanationEn:
          'Use void when a function completes normally without returning a meaningful value.',
        options: [
          {
            textBn: 'void',
            textEn: 'void',
            isCorrect: true,
          },
          {
            textBn: 'never',
            textEn: 'never',
            isCorrect: false,
          },
          {
            textBn: 'null',
            textEn: 'null',
            isCorrect: false,
          },
          {
            textBn: 'string',
            textEn: 'string',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন ফাংশন সিগনেচারটি সঠিক TypeScript?',
        questionEn: 'Which function signature is valid TypeScript?',
        explanationBn:
          'default মান দিলে ? লেখা যায় না, এবং optional প্যারামিটার সব সময় required প্যারামিটারের পরে রাখতে হয়।',
        explanationEn:
          'Default values already imply optionality, so do not combine ? with =.',
        options: [
          {
            textBn: 'function greet(name: string, msg = "Hi"): string',
            textEn: 'function greet(name: string, msg = "Hi"): string',
            isCorrect: true,
          },
          {
            textBn: 'function greet(name?: string, age: number): string',
            textEn: 'function greet(name?: string, age: number): string',
            isCorrect: false,
          },
          {
            textBn: 'function greet(msg?: string = "Hi"): string',
            textEn: 'function greet(msg?: string = "Hi"): string',
            isCorrect: false,
          },
          {
            textBn: 'function greet(name: String = 10): void',
            textEn: 'function greet(name: String = 10): void',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 14. TS Casting
  // ────────────────────────────────────────────────────────────
  {
    slug: 'casting',
    groupKey: 'ts-core',
    sortOrder: 14,
    titleBn: 'TS কাস্টিং (Type Assertions)',
    titleEn: 'TS Casting',
    contentBn: `কখনো কখনো তুমি TypeScript-এর চেয়ে বেশি নিশ্চিত জানো কোনো মানের আসল টাইপ কী—যেমন \`document.getElementById("email")\` একটি \`HTMLInputElement\`। তখন **\`as\`** কীওয়ার্ড দিয়ে কম্পাইলারকে সেই টাইপটা জানিয়ে দেওয়াকেই **Type Casting / Assertion** বলে।

## \`as\` দিয়ে টাইপ অ্যাসার্শন

\`\`\`ts
const emailInput = document.getElementById("email") as HTMLInputElement;
console.log(emailInput.value);

const raw: unknown = "DevSchool";
const textLength = (raw as string).length; // 9
\`\`\`

## \`as\` কোনো ডেটা রূপান্তর করে না!

\`\`\`ts
const maybeNumber: unknown = "৪২";
// ভুল ধারণা: এটি স্ট্রিংকে number বানাবে না!
const num = maybeNumber as number;
// রানটাইমে num এখনো স্ট্রিং "৪২" ই আছে!
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

আসল কনভার্সন করতে হলে \`Number()\`, \`String()\` বা চেক ব্যবহার করতে হয়। নিচে **Run** করে পার্থক্যটা দেখো:

\`\`\`js
const raw = "42";
const converted = Number(raw);

console.log("মূল raw:", raw, typeof raw);
console.log("আসল কনভার্সন:", converted, typeof converted);
console.log("যোগফল:", converted + 8);
\`\`\`

[[warn]]
\`as any as MyType\` (force casting) লেখা মানে TypeScript-কে জোর করে চোখ বন্ধ করতে বলা। এতে আসল বাগ লুকিয়ে থাকে—সত্যিকারের \`if\` / \`typeof\` চেক (type narrowing) সব সময় অনেক বেশি নিরাপদ।
[[/warn]]

[[note]]
পুরোনো কোডে \`<string>val\` সিনট্যাক্স দেখতে পারো, তবে React (\`.tsx\`)-এর JSX ট্যাগের সাথে সংঘর্ষ এড়াতে আধুনিক সব প্রজেক্টেই **\`val as string\`** ব্যবহার করা হয়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Sometimes you know more about a value than the compiler does—for example, knowing a specific DOM lookup returns an \`HTMLInputElement\`. **Type assertions** (\`as\`) let you tell TypeScript to treat a value as a more specific type.

## Casting with \`as\`

\`\`\`ts
const emailInput = document.getElementById("email") as HTMLInputElement;
console.log(emailInput.value);

const raw: unknown = "DevSchool";
const length = (raw as string).length; // 9
\`\`\`

## Assertions do NOT convert runtime values

\`\`\`ts
const raw: unknown = "42";
const fakeNum = raw as number; // Compile-time lie! Still a string "42" at runtime!
\`\`\`

## Perform real conversion at runtime (TryIt)

Use \`Number()\` or \`String()\` to actually change a value in JavaScript. Hit **Run** to verify:

\`\`\`js
const raw = "42";
const realNum = Number(raw);

console.log("Raw:", raw, typeof raw);
console.log("Converted:", realNum, typeof realNum);
console.log("Math works:", realNum + 8);
\`\`\`

[[warn]]
Double assertions like \`data as unknown as User\` blindfold the compiler completely. Reach for runtime checks (narrowing) first and save \`as\` for cases you have genuinely verified.
[[/warn]]

[[note]]
Angle-bracket casting (\`<string>value\`) clashes with JSX syntax in React \`.tsx\` files, so always prefer \`value as string\`.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'const x: unknown = "42"; const n = x as number; — রানটাইমে typeof n কী হবে?',
        questionEn: 'For const x: unknown = "42"; const n = x as number;, what is typeof n at runtime?',
        explanationBn:
          'as শুধু কম্পাইল টাইমে TypeScript-কে বলে কীভাবে টাইপ ধরবে; রানটাইমে কোনো ডেটা রূপান্তর হয় না, তাই n এখনো "string" ই থাকবে।',
        explanationEn:
          'Type assertions are erased at compile time and never transform values at runtime, so typeof n is still "string".',
        options: [
          {
            textBn: '"string" (as রানটাইমে মান রূপান্তর করে না)',
            textEn: '"string" (as does not convert values at runtime)',
            isCorrect: true,
          },
          {
            textBn: '"number"',
            textEn: '"number"',
            isCorrect: false,
          },
          {
            textBn: '"unknown"',
            textEn: '"unknown"',
            isCorrect: false,
          },
          {
            textBn: '"undefined"',
            textEn: '"undefined"',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'React (.tsx) ফাইলে কাস্টিংয়ের কোন সিনট্যাক্সটি ব্যবহার করা উচিত?',
        questionEn: 'Which casting syntax works safely inside React .tsx files?',
        explanationBn:
          '<string>x সিনট্যাক্সটি JSX ট্যাগের সাথে কনফ্লিক্ট করে, তাই সব সময় x as string লিখতে হয়।',
        explanationEn:
          'Angle-bracket assertions collide with JSX tags, so always use the `as` syntax.',
        options: [
          {
            textBn: 'value as HTMLInputElement',
            textEn: 'value as HTMLInputElement',
            isCorrect: true,
          },
          {
            textBn: '<HTMLInputElement>value',
            textEn: '<HTMLInputElement>value',
            isCorrect: false,
          },
          {
            textBn: 'cast(value, HTMLInputElement)',
            textEn: 'cast(value, HTMLInputElement)',
            isCorrect: false,
          },
          {
            textBn: 'value::HTMLInputElement',
            textEn: 'value::HTMLInputElement',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 15. TS Classes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'classes',
    groupKey: 'ts-core',
    sortOrder: 15,
    titleBn: 'TS ক্লাস (Classes)',
    titleEn: 'TS Classes',
    contentBn: `TypeScript JavaScript-এর **class**-এ শক্তিশালী অ্যাক্সেস কন্ট্রোল যোগ করে—**\`public\`**, **\`private\`**, **\`protected\`**, এবং **\`readonly\`**। ব্যাংক অ্যাকাউন্টের ব্যালেন্সের মতো সংবেদনশীল ডেটা যেন বাইরে থেকে সরাসরি কেউ বদলে না ফেলতে পারে, তা \`private\` দিয়ে সহজেই আটকানো যায়।

## Constructor Shorthand ও Access Modifiers

\`\`\`ts
interface AccountInfo {
  owner: string;
  getBalance(): number;
}

class BankAccount implements AccountInfo {
  constructor(
    public owner: string,
    private balance: number,
    public readonly currency: string = "BDT"
  ) {}

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount("তানভীর", 5000);
acc.deposit(1500);
// acc.balance = 999999; // ❌ Error: Property 'balance' is private
\`\`\`

## ৩টি Access Modifier এক নজরে

| Modifier | কোথায় অ্যাক্সেস করা যায় |
| :--- | :--- |
| **\`public\`** | সব জায়গা থেকে (ডিফল্ট) |
| **\`private\`** | কেবল সেই ক্লাসের ভেতরে |
| **\`protected\`** | সেই ক্লাস ও তার চাইল্ড (\`extends\`) ক্লাসে |

## লাইভ রানটাইম উদাহরণ (TryIt)

নিচের JS ক্লাসটি **Run** করে ডিপোজিট বাড়িয়ে দেখো:

\`\`\`js
class BankAccount {
  constructor(owner, balance, currency = "BDT") {
    this.owner = owner;
    this.balance = balance;
    this.currency = currency;
  }

  deposit(amount) {
    if (amount > 0) this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}

const acc = new BankAccount("তানভীর", 5000);
acc.deposit(1500);
console.log(acc.owner, "এর ব্যালেন্স:", acc.getBalance(), acc.currency);
\`\`\`

[[warn]]
TypeScript-এর \`private\` কেবল **কম্পাইল টাইমে** রক্ষা করে—কম্পাইলড JS-এ এটি সাধারণ প্রপার্টি হয়ে যায়। রানটাইমেও পুরোপুরি লুকাতে চাইলে আধুনিক JavaScript-এর **\`#balance\`** (private class field) ব্যবহার করতে পারো।
[[/warn]]

[[tip]]
Constructor-এর প্যারামিটারে সরাসরি \`public\` বা \`private\` লিখলে আলাদা করে ক্লাসের ওপরে ফিল্ড ডিক্লেয়ার ও \`this.owner = owner\` লিখতে হয় না—কোড অর্ধেক ছোট হয়ে যায়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `TypeScript supercharges JavaScript **classes** with visibility modifiers—**\`public\`**, **\`private\`**, **\`protected\`**, and **\`readonly\`**—plus \`implements\` to guarantee a class matches an interface contract.

## Parameter properties and \`implements\`

\`\`\`ts
interface AccountInfo {
  owner: string;
  getBalance(): number;
}

class BankAccount implements AccountInfo {
  constructor(
    public owner: string,
    private balance: number,
    public readonly currency: string = "USD"
  ) {}

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount("Tariq", 500);
acc.deposit(150);
// acc.balance = 999999; // ❌ Property 'balance' is private
\`\`\`

## Access modifiers at a glance

| Modifier | Accessible from |
| :--- | :--- |
| **\`public\`** | Everywhere (default) |
| **\`private\`** | Inside the same class only |
| **\`protected\`** | Same class and subclasses (\`extends\`) |

## Run the JavaScript class live

Hit **Run** and try adding a second deposit:

\`\`\`js
class BankAccount {
  constructor(owner, balance, currency = "USD") {
    this.owner = owner;
    this.balance = balance;
    this.currency = currency;
  }

  deposit(amount) {
    if (amount > 0) this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}

const acc = new BankAccount("Tariq", 500);
acc.deposit(150);
console.log(acc.owner, "balance:", acc.getBalance(), acc.currency);
\`\`\`

[[warn]]
TypeScript's \`private\` keyword disappears after compilation. If you need true runtime privacy in JavaScript too, use ECMAScript private fields (\`#balance\`).
[[/warn]]

[[tip]]
Constructor parameter properties (\`public owner: string\`) cut boilerplate in half—no need to redeclare fields and copy them with \`this.owner = owner\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন modifier দিলে প্রপার্টিটি সেই ক্লাস ও তার child (extends) ক্লাসে ব্যবহার করা যায়, কিন্তু বাইরে থেকে নয়?',
        questionEn: 'Which modifier allows access inside the class and its subclasses, but not from outside?',
        explanationBn:
          'protected প্রপার্টি parent ও child উভয় ক্লাসে কাজ করে, কিন্তু ক্লাসের বাইরের অবজেক্ট থেকে সরাসরি পড়া বা বদলানো যায় না।',
        explanationEn:
          'protected opens access to subclasses extending the parent class while hiding it from external callers.',
        options: [
          {
            textBn: 'protected',
            textEn: 'protected',
            isCorrect: true,
          },
          {
            textBn: 'private',
            textEn: 'private',
            isCorrect: false,
          },
          {
            textBn: 'public',
            textEn: 'public',
            isCorrect: false,
          },
          {
            textBn: 'readonly',
            textEn: 'readonly',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি class কোনো interface-এর সব নিয়ম মেনে চলছে তা নিশ্চিত করতে কোন কীওয়ার্ড ব্যবহার হয়?',
        questionEn: 'Which keyword enforces that a class satisfies an interface contract?',
        explanationBn:
          'class MyClass implements MyInterface লিখলে ইন্টারফেসের কোনো প্রপার্টি বা মেথড বাদ পড়লেই TypeScript এরর দেখায়।',
        explanationEn:
          'Using implements verifies the class provides every required member defined by the interface.',
        options: [
          {
            textBn: 'implements',
            textEn: 'implements',
            isCorrect: true,
          },
          {
            textBn: 'imports',
            textEn: 'imports',
            isCorrect: false,
          },
          {
            textBn: 'asserts',
            textEn: 'asserts',
            isCorrect: false,
          },
          {
            textBn: 'typeof',
            textEn: 'typeof',
            isCorrect: false,
          },
        ],
      },
    ],
  },
]
