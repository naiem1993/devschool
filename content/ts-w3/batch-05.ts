import type { TsChapterDef } from './types'

/**
 * TypeScript Batch 5 (Lessons 21–25 — complete ts-generics):
 *   21. generics             — TS Generics
 *   22. generic-constraints  — TS Generic Constraints
 *   23. utility-types-1      — TS Utility Types I (Partial, Required, Readonly, Record)
 *   24. utility-types-2      — TS Utility Types II (Pick, Omit, ReturnType, Parameters)
 *   25. modules-tsconfig     — TS Modules & tsconfig.json
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const TS_BATCH_05: TsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 21. TS Generics
  // ────────────────────────────────────────────────────────────
  {
    slug: 'generics',
    groupKey: 'ts-generics',
    sortOrder: 21,
    titleBn: 'TS জেনেরিক্স (Generics)',
    titleEn: 'TS Generics',
    contentBn: `**Generics (\`<T>\`)** হলো এমন একটি ফাংশন বা টাইপ তৈরি করার উপায় যা যেকোনো ডেটা টাইপের সাথে কাজ করতে পারে, কিন্তু **টাইপ সেফটি একটুও হারায় না**! ভাবো তো একটি স্বচ্ছ টিফিন বক্সের কথা—ভেতরে বিরিয়ানি রাখলে বিরিয়ানি, ফল রাখলে ফল; বক্স একই, কিন্তু ভেতরে কী আছে তা বাইরে থেকেই স্পষ্ট দেখা যায়।

## \`any\` ছাড়া পুনর্ব্যবহারযোগ্য ফাংশন

\`\`\`ts
// ❌ any দিলে রিটার্ন টাইপ হারিয়ে যায়
function firstBad(arr: any[]): any {
  return arr[0];
}

// ✅ Generic <T> দিলে ইনপুট ও আউটপুটের টাইপ হুবহু মিলে থাকে
function firstItem<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = firstItem([10, 20, 30]);       // inferred: number | undefined
const word = firstItem(["tea", "coffee"]); // inferred: string | undefined
\`\`\`

## Generic Interface (API রেসপন্সের জন্য দারুণ!)

\`\`\`ts
interface ApiResponse<T> {
  ok: boolean;
  data: T;
}

const userRes: ApiResponse<{ name: string }> = {
  ok: true,
  data: { name: "মিতু" },
};
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

কম্পাইল হলে \`<T>\` মুছে গিয়ে পরিষ্কার JavaScript হয়ে যায়। নিচে **Run** করে দেখো:

\`\`\`js
function wrapResponse(data) {
  return { ok: true, data };
}

console.log(wrapResponse("সফল!"));
console.log(wrapResponse({ id: 1, item: "বই" }));
console.log(wrapResponse([10, 20, 30]));
\`\`\`

[[tip]]
বেশিভাগ সময় \`firstItem<number>([1, 2])\` এভাবে হাতে টাইপ লিখতে হয় না—TypeScript আর্গুমেন্ট দেখেই \`T\` নিজে অনুমান করে নেয়!
[[/tip]]

[[warn]]
যেই টাইপ প্যারামিটার \`T\` ফাংশনের ভেতর কোথাও পুনর্ব্যবহার হচ্ছে না, সেখানে জোর করে জেনেরিক লিখবে না। যদি কোনো প্যারামিটার শুধু একবারই আসে, সাধারণ টাইপ বা \`unknown\` লেখাই বেশি ক্লিন।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Generics (\`<T>\`)** let you write reusable functions, arrays, and interfaces that work with any type while keeping full type safety. Instead of throwing information away with \`any\`, a generic acts like a clear placeholder that locks in whatever type the caller passes.

## Replacing \`any\` with \`<T>\`

\`\`\`ts
// ❌ Losing type information with any
function firstBad(arr: any[]): any {
  return arr[0];
}

// ✅ Preserving exact types with <T>
function firstItem<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = firstItem([10, 20, 30]);       // inferred: number | undefined
const word = firstItem(["tea", "coffee"]); // inferred: string | undefined
\`\`\`

## Generic interfaces for API wrappers

\`\`\`ts
interface ApiResponse<T> {
  ok: boolean;
  data: T;
}

const userRes: ApiResponse<{ name: string }> = {
  ok: true,
  data: { name: "Maya" },
};
\`\`\`

## Try the compiled JS output live

Type parameters vanish at runtime. Hit **Run** to test the generic wrapper behavior:

\`\`\`js
function wrapResponse(data) {
  return { ok: true, data };
}

console.log(wrapResponse("Saved!"));
console.log(wrapResponse({ id: 1, item: "Book" }));
console.log(wrapResponse([10, 20, 30]));
\`\`\`

[[tip]]
You rarely need to call \`firstItem<number>([1, 2])\` explicitly—TypeScript infers \`T\` straight from your arguments.
[[/tip]]

[[warn]]
Do not add generics when a type parameter appears only once and connects nothing together. If a function just accepts anything and returns \`void\`, \`unknown\` is simpler and cleaner.
[[/warn]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'function wrap<T>(value: T): { value: T } — wrap("hello") কল করলে রিটার্ন টাইপ কী হবে?',
        questionEn: 'For function wrap<T>(value: T): { value: T }, what is the return type of wrap("hello")?',
        explanationBn:
          'ইনপুট আর্গুমেন্ট দেখে TypeScript T-কে string ধরে নেয়, তাই রিটার্ন টাইপ হয় { value: string }।',
        explanationEn:
          'TypeScript infers T as string from the argument, producing the return type { value: string }.',
        options: [
          {
            textBn: '{ value: string }',
            textEn: '{ value: string }',
            isCorrect: true,
          },
          {
            textBn: '{ value: any }',
            textEn: '{ value: any }',
            isCorrect: false,
          },
          {
            textBn: 'string',
            textEn: 'string',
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
        questionBn: 'any-এর তুলনায় Generic <T> ব্যবহারের বড় সুবিধা কী?',
        questionEn: 'What makes a generic <T> better than any for reusable helpers?',
        explanationBn:
          'Generic ইনপুট ও আউটপুটের টাইপ সম্পর্ক বজায় রাখে, ফলে অটোকমপ্লিট ও কম্পাইল-টাইম এরর চেক দুটোই অক্ষত থাকে।',
        explanationEn:
          'Generics preserve the exact relationship between input and output types so autocomplete and type-checking stay intact.',
        options: [
          {
            textBn: 'ইনপুট ও আউটপুটের আসল টাইপ অক্ষত থাকে এবং অটোকমপ্লিট কাজ করে',
            textEn: 'It preserves exact input/output types and keeps autocomplete working',
            isCorrect: true,
          },
          {
            textBn: 'এটি রানটাইমে মেমোরি অর্ধেক করে দেয়',
            textEn: 'It cuts runtime memory usage in half',
            isCorrect: false,
          },
          {
            textBn: 'এটি ব্রাউজারের ক্যাশ মুছে ফেলে',
            textEn: 'It clears the browser cache automatically',
            isCorrect: false,
          },
          {
            textBn: 'এটি কেবল number অ্যারের সাথেই কাজ করে',
            textEn: 'It only works on number arrays',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 22. TS Generic Constraints
  // ────────────────────────────────────────────────────────────
  {
    slug: 'generic-constraints',
    groupKey: 'ts-generics',
    sortOrder: 22,
    titleBn: 'TS জেনেরিক কনস্ট্রেইন্ট (extends)',
    titleEn: 'TS Generic Constraints',
    contentBn: `সাধারণ \`<T>\`-এর ভেতর TypeScript জানে না \`T\`-এর ভেতর \`.length\` বা নির্দিষ্ট কোনো প্রপার্টি আছে কি না! তখন **\`extends\`** দিয়ে বলে দেওয়া যায়: “\`T\` যেকোনো টাইপ হতে পারে, তবে তাতে অন্তত এই প্রপার্টিটা থাকতেই হবে।”

## \`extends\` দিয়ে ন্যূনতম শর্ত বেঁধে দেওয়া

\`\`\`ts
function logLength<T extends { length: number }>(item: T): number {
  console.log("দৈর্ঘ্য:", item.length);
  return item.length;
}

logLength("DevSchool");   // ✅ string-এ length আছে
logLength([1, 2, 3]);     // ✅ array-তে length আছে
// logLength(42);         // ❌ Error: number-এ length নেই!
\`\`\`

## \`K extends keyof T\` — নিরাপদ অবজেক্ট Getter

এটি বাস্তব প্রজেক্টের সবচেয়ে জনপ্রিয় জেনেরিক প্যাটার্ন:

\`\`\`ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const book = { title: "TS Guide", pages: 180 };
const title = getProp(book, "title");   // টাইপ: string
const pages = getProp(book, "pages");   // টাইপ: number
// getProp(book, "author");             // ❌ Error: "author" নেই!
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

নিচের \`getProp\` ও \`logLength\` হেল্পারগুলো **Run** করে দেখো:

\`\`\`js
function getProp(obj, key) {
  return obj[key];
}

function logLength(item) {
  return item.length;
}

const book = { title: "TS Guide", pages: 180 };
console.log("Title:", getProp(book, "title"));
console.log("Pages:", getProp(book, "pages"));
console.log("Length of title:", logLength(book.title));
\`\`\`

[[tip]]
\`K extends keyof T\` লিখলে রিটার্ন টাইপ \`T[K]\` হয়—মানে \`"pages"\` পাস করলে সরাসরি \`number\`, আর \`"title"\` পাস করলে সরাসরি \`string\` রিটার্ন হবে!
[[/tip]]

[[note]]
একইভাবে আইডি-ওয়ালা অবজেক্টের জন্য \`<T extends { id: string | number }>\` লিখলে যেকোনো User, Post বা Product অবজেক্টের সাথে ফাংশনটি নিরাপদে কাজ করবে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Inside an unconstrained generic \`<T>\`, TypeScript refuses to let you read \`item.length\` or \`obj[key]\` because \`T\` could be anything—even a number or \`null\`. **Generic constraints** (\`extends\`) define the minimum shape \`T\` must satisfy.

## Requiring a property with \`extends\`

\`\`\`ts
function logLength<T extends { length: number }>(item: T): number {
  console.log("Length:", item.length);
  return item.length;
}

logLength("DevSchool");   // ✅ string has .length
logLength([1, 2, 3]);     // ✅ arrays have .length
// logLength(42);         // ❌ number does not satisfy { length: number }
\`\`\`

## Safe property lookup with \`K extends keyof T\`

\`\`\`ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const book = { title: "TS Guide", pages: 180 };
const title = getProp(book, "title"); // string
const pages = getProp(book, "pages"); // number
// getProp(book, "author");           // ❌ Argument '"author"' is not assignable
\`\`\`

## Run the helper functions live

Hit **Run** to see both helpers in action:

\`\`\`js
function getProp(obj, key) {
  return obj[key];
}

function logLength(item) {
  return item.length;
}

const book = { title: "TS Guide", pages: 180 };
console.log("Title:", getProp(book, "title"));
console.log("Pages:", getProp(book, "pages"));
console.log("Title length:", logLength(book.title));
\`\`\`

[[tip]]
Pairing \`K extends keyof T\` with return type \`T[K]\` gives callers exact property types without writing a single \`as\` assertion.
[[/tip]]

[[note]]
Constraints like \`T extends { id: string | number }\` are handy for shared list helpers (\`findById\`, \`groupById\`) that work across users, posts, and orders alike.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'function getLength<T extends { length: number }>(x: T) — নিচের কোনটি পাস করলে এরর হবে?',
        questionEn: 'Which call fails `function getLength<T extends { length: number }>(x: T)`?',
        explanationBn:
          'number টাইপে কোনো length প্রপার্টি নেই, তাই 123 পাস করলে constraint এরর হবে।',
        explanationEn:
          'Numbers have no .length property, so passing 123 violates the constraint.',
        options: [
          {
            textBn: 'getLength(123)',
            textEn: 'getLength(123)',
            isCorrect: true,
          },
          {
            textBn: 'getLength("hello")',
            textEn: 'getLength("hello")',
            isCorrect: false,
          },
          {
            textBn: 'getLength([1, 2, 3])',
            textEn: 'getLength([1, 2, 3])',
            isCorrect: false,
          },
          {
            textBn: 'getLength({ length: 10 })',
            textEn: 'getLength({ length: 10 })',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'function getProp<T, K extends keyof T>(obj: T, key: K): T[K] — এখানে K extends keyof T কী নিশ্চিত করে?',
        questionEn: 'What does `K extends keyof T` guarantee in `getProp<T, K extends keyof T>(obj: T, key: K)`?',
        explanationBn:
          'এটি নিশ্চিত করে যে key অবশ্যই obj-এর একটি বৈধ প্রপার্টি নাম হবে, ফলে ভুল বানানের key কম্পাইল টাইমেই ধরা পড়ে।',
        explanationEn:
          'It ensures `key` is strictly one of the valid property keys belonging to `obj`.',
        options: [
          {
            textBn: 'key অবশ্যই obj-এর একটি বৈধ প্রপার্টি নাম হতে হবে',
            textEn: 'key must be an existing property key of obj',
            isCorrect: true,
          },
          {
            textBn: 'key সব সময় একটি number হবে',
            textEn: 'key must always be a number',
            isCorrect: false,
          },
          {
            textBn: 'obj খালি অবজেক্ট হতে হবে',
            textEn: 'obj must be empty',
            isCorrect: false,
          },
          {
            textBn: 'obj মিউটেট করা যাবে না',
            textEn: 'obj becomes immutable at runtime',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 23. TS Utility Types I
  // ────────────────────────────────────────────────────────────
  {
    slug: 'utility-types-1',
    groupKey: 'ts-generics',
    sortOrder: 23,
    titleBn: 'TS ইউটিলিটি টাইপস I (Partial, Required, Readonly, Record)',
    titleEn: 'TS Utility Types I',
    contentBn: `TypeScript আগে থেকেই কিছু দারুণ বিল্ট-ইন **Utility Types** দিয়ে দেয় যাতে আগের একটা টাইপ থেকে নতুন টাইপ বানাতে সব ফিল্ড আবার হাতে লিখতে না হয়! প্রথম পর্বে শিখব সবচেয়ে বেশি ব্যবহৃত ৪টি ইউটিলিটি: **\`Partial\`**, **\`Required\`**, **\`Readonly\`**, এবং **\`Record\`**।

## ৪টি ইউটিলিটি এক নজরে

\`\`\`ts
interface User {
  id: number;
  name: string;
  bio?: string;
}

// 1. Partial<T> — সব প্রপার্টি optional (profile আপডেটের জন্য দারুণ!)
function updateUser(user: User, patch: Partial<User>): User {
  return { ...user, ...patch };
}

// 2. Required<T> — সব optional প্রপার্টিও আবশ্যিক হয়ে যায়
type CompleteUser = Required<User>;

// 3. Readonly<T> — কোনো প্রপার্টি বদলানো যাবে না
type FrozenUser = Readonly<User>;

// 4. Record<K, V> — নির্দিষ্ট key ও value টাইপের ম্যাপ/ডিকশনারি
type StatusLabel = Record<"draft" | "live" | "archived", string>;
const labels: StatusLabel = {
  draft: "খসড়া",
  live: "প্রকাশিত",
  archived: "আর্কাইভ",
};
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

\`Partial\` প্যাচ দিয়ে ইউজার প্রোফাইল আপডেট করার উদাহরণটি **Run** করে দেখো:

\`\`\`js
function updateUser(user, patch) {
  return { ...user, ...patch };
}

const original = { id: 1, name: "রাফি", bio: "Learner" };
const updated = updateUser(original, { name: "রাফি আহমেদ" });

console.log("আগের:", original);
console.log("আপডেটেড:", updated);
\`\`\`

[[tip]]
\`Record<"draft" | "live" | "archived", string>\` লিখলে কোনো একটা কী লিখতে ভুলে গেলেই TypeScript সাথে সাথে এরর দেখিয়ে মনে করিয়ে দেবে—তাই লেবেল বা কালার ম্যাপের জন্য এটি সেরা!
[[/tip]]

[[warn]]
\`Readonly<T>\` কেবল ওপরের স্তরের (shallow) প্রপার্টিগুলোকে লক করে—ভেতরে nested অবজেক্ট থাকলে তার প্রপার্টিগুলো বদলানো যাবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `TypeScript ships built-in **utility types** so you can transform existing interfaces instead of copying and pasting fields. In Part I, let’s cover the four workhorses you will reach for constantly: **\`Partial\`**, **\`Required\`**, **\`Readonly\`**, and **\`Record\`**.

## The big four in one example

\`\`\`ts
interface User {
  id: number;
  name: string;
  bio?: string;
}

// 1. Partial<T> — makes every field optional (ideal for PATCH updates)
function updateUser(user: User, patch: Partial<User>): User {
  return { ...user, ...patch };
}

// 2. Required<T> — makes every optional field mandatory
type CompleteUser = Required<User>;

// 3. Readonly<T> — prevents reassigning top-level properties
type FrozenUser = Readonly<User>;

// 4. Record<K, V> — builds a strict key-to-value map
type StatusLabel = Record<"draft" | "live" | "archived", string>;
const labels: StatusLabel = {
  draft: "Draft",
  live: "Published",
  archived: "Archived",
};
\`\`\`

## Try the \`Partial\` update helper live

Hit **Run** to see how spreading a patch object leaves the original intact:

\`\`\`js
function updateUser(user, patch) {
  return { ...user, ...patch };
}

const original = { id: 1, name: "Rafi", bio: "Learner" };
const updated = updateUser(original, { name: "Rafi Ahmed" });

console.log("Original:", original);
console.log("Updated:", updated);
\`\`\`

[[tip]]
Using \`Record<Status, string>\` guarantees you never forget to add a label or badge color when a new status is added to the union.
[[/tip]]

[[warn]]
\`Readonly<T>\` is shallow—it freezes top-level keys, not deeply nested objects inside them.
[[/warn]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি ইউজার অবজেক্টের শুধু যেকোনো ১–২টি ফিল্ড আপডেট (PATCH) করতে কোন ইউটিলিটি টাইপ সবচেয়ে ভালো?',
        questionEn: 'Which utility type is ideal for typing a PATCH payload that updates only a few fields?',
        explanationBn:
          'Partial<User> সব প্রপার্টিকে optional বানিয়ে দেয়, ফলে আপডেট ফাংশনে কেবল পরিবর্তিত ফিল্ডগুলোই পাঠানো যায়।',
        explanationEn:
          'Partial<T> marks every property optional, making it perfect for partial update objects.',
        options: [
          {
            textBn: 'Partial<User>',
            textEn: 'Partial<User>',
            isCorrect: true,
          },
          {
            textBn: 'Required<User>',
            textEn: 'Required<User>',
            isCorrect: false,
          },
          {
            textBn: 'Readonly<User>',
            textEn: 'Readonly<User>',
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
        questionBn: 'Record<"sm" | "md" | "lg", number> লিখলে কোন অবজেক্টটি সঠিক?',
        questionEn: 'Which object satisfies Record<"sm" | "md" | "lg", number>?',
        explanationBn:
          'Record-এ ইউনিয়নের সবকটি key থাকতেই হবে এবং প্রতিটির value হতে হবে number।',
        explanationEn:
          'Every key in the union must be present and mapped to a number value.',
        options: [
          {
            textBn: '{ sm: 12, md: 16, lg: 20 }',
            textEn: '{ sm: 12, md: 16, lg: 20 }',
            isCorrect: true,
          },
          {
            textBn: '{ sm: 12, md: 16 }',
            textEn: '{ sm: 12, md: 16 }',
            isCorrect: false,
          },
          {
            textBn: '{ sm: "12px", md: "16px", lg: "20px" }',
            textEn: '{ sm: "12px", md: "16px", lg: "20px" }',
            isCorrect: false,
          },
          {
            textBn: '[12, 16, 20]',
            textEn: '[12, 16, 20]',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 24. TS Utility Types II
  // ────────────────────────────────────────────────────────────
  {
    slug: 'utility-types-2',
    groupKey: 'ts-generics',
    sortOrder: 24,
    titleBn: 'TS ইউটিলিটি টাইপস II (Pick, Omit, ReturnType, Parameters)',
    titleEn: 'TS Utility Types II',
    contentBn: `বড় অবজেক্ট বা ফাংশন থেকে ঠিক যতটুকু দরকার ততটুকু কেটে আলাদা টাইপ বানাতে সাহায্য করে **\`Pick\`**, **\`Omit\`**, **\`ReturnType\`**, এবং **\`Parameters\`**। এতে একটি \`User\` ইন্টারফেস বদলালে ফর্ম ও API-এর সব টাইপ নিজে থেকেই আপডেট হয়ে যায়!

## \`Pick\` ও \`Omit\` — অবজেক্ট থেকে বাছাই বা বাদ দেওয়া

\`\`\`ts
interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

// শুধু নিরাপদ ফিল্ডগুলো বাছাই করা (UI-তে দেখানোর জন্য)
type PublicUser = Pick<User, "id" | "name">;

// নতুন ইউজার বানানোর সময় id বাদ রাখা
type CreateUserInput = Omit<User, "id">;
\`\`\`

## \`ReturnType\` ও \`Parameters\` — ফাংশন থেকে টাইপ বের করা

\`\`\`ts
function makeSession(userId: number, role: "admin" | "student") {
  return { userId, role, createdAt: Date.now() };
}

type Session = ReturnType<typeof makeSession>;
// { userId: number; role: "admin" | "student"; createdAt: number }

type SessionArgs = Parameters<typeof makeSession>;
// [userId: number, role: "admin" | "student"]
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

পাবলিক ইউজার প্রোফাইল থেকে গোপন ফিল্ড বাদ দিয়ে দেখানোর উদাহরণটি **Run** করো:

\`\`\`js
function toPublicUser(user) {
  return { id: user.id, name: user.name };
}

const fullUser = {
  id: 7,
  name: "সুমাইয়া",
  email: "s@example.com",
  passwordHash: "secret_hash_xyz",
};

console.log("Public Profile:", toPublicUser(fullUser));
\`\`\`

[[tip]]
API রেসপন্স পাঠানোর আগে সব সময় \`Omit<User, "passwordHash">\` বা \`Pick<User, "id" | "name">\` টাইপ ব্যবহার করো—ভুল করে পাসওয়ার্ড লিক হওয়ার ঝুঁকি কমে যাবে!
[[/tip]]

[[note]]
ইউনিয়ন টাইপ থেকে কিছু বাদ দিতে চাইলে **\`Exclude<A | B | C, "C">\`** এবং রাখতে চাইলে **\`Extract<A | B | C, "A" | "B">\`** একই রকম কাজ করে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `When an interface already exists, **\`Pick\`**, **\`Omit\`**, **\`ReturnType\`**, and **\`Parameters\`** let you slice out focused types without repeating yourself. Change the source interface once and every derived type updates automatically.

## \`Pick\` and \`Omit\` for safer DTOs

\`\`\`ts
interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

// Keep only safe display fields
type PublicUser = Pick<User, "id" | "name">;

// Drop server-generated id when creating a new user
type CreateUserInput = Omit<User, "id">;
\`\`\`

## \`ReturnType\` and \`Parameters\` from existing functions

\`\`\`ts
function makeSession(userId: number, role: "admin" | "student") {
  return { userId, role, createdAt: Date.now() };
}

type Session = ReturnType<typeof makeSession>;
type SessionArgs = Parameters<typeof makeSession>;
\`\`\`

## Test stripping private fields live

Hit **Run** to confirm sensitive fields never leave your helper:

\`\`\`js
function toPublicUser(user) {
  return { id: user.id, name: user.name };
}

const fullUser = {
  id: 7,
  name: "Maya",
  email: "m@example.com",
  passwordHash: "secret_hash_xyz",
};

console.log("Public Profile:", toPublicUser(fullUser));
\`\`\`

[[tip]]
Pair \`Pick\` or \`Omit\` with your API serializers so fields like \`passwordHash\` never sneak into frontend payloads.
[[/tip]]

[[note]]
For unions rather than objects, TypeScript gives you the matching pair \`Exclude<Union, Remove>\` and \`Extract<Union, Keep>\`.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'User টাইপ থেকে passwordHash বাদ দিয়ে বাকি সব ফিল্ড নিয়ে নতুন টাইপ বানাতে কোনটি লিখবে?',
        questionEn: 'Which utility type drops passwordHash from User while keeping every other property?',
        explanationBn:
          'Omit<User, "passwordHash"> লিখলে ওই নির্দিষ্ট প্রপার্টিটি বাদ দিয়ে বাকি সব প্রপার্টি থাকে।',
        explanationEn:
          'Omit removes the specified key(s) from an object type and retains all remaining fields.',
        options: [
          {
            textBn: 'Omit<User, "passwordHash">',
            textEn: 'Omit<User, "passwordHash">',
            isCorrect: true,
          },
          {
            textBn: 'Pick<User, "passwordHash">',
            textEn: 'Pick<User, "passwordHash">',
            isCorrect: false,
          },
          {
            textBn: 'Partial<User>',
            textEn: 'Partial<User>',
            isCorrect: false,
          },
          {
            textBn: 'Exclude<User, "passwordHash">',
            textEn: 'Exclude<User, "passwordHash">',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ইউটিলিটি টাইপটি একটি ফাংশনের রিটার্ন টাইপ নিজেই বের করে নেয়?',
        questionEn: 'Which utility extracts the return type directly from an existing function?',
        explanationBn:
          'ReturnType<typeof myFn> লিখলে ফাংশনটির রিটার্ন টাইপ আলাদা করে আবার লিখতে হয় না।',
        explanationEn:
          'ReturnType<typeof fn> captures whatever type `fn` returns automatically.',
        options: [
          {
            textBn: 'ReturnType<typeof myFn>',
            textEn: 'ReturnType<typeof myFn>',
            isCorrect: true,
          },
          {
            textBn: 'Parameters<typeof myFn>',
            textEn: 'Parameters<typeof myFn>',
            isCorrect: false,
          },
          {
            textBn: 'Pick<typeof myFn, "return">',
            textEn: 'Pick<typeof myFn, "return">',
            isCorrect: false,
          },
          {
            textBn: 'Required<typeof myFn>',
            textEn: 'Required<typeof myFn>',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 25. TS Modules & tsconfig.json
  // ────────────────────────────────────────────────────────────
  {
    slug: 'modules-tsconfig',
    groupKey: 'ts-generics',
    sortOrder: 25,
    titleBn: 'TS মডিউল ও tsconfig.json',
    titleEn: 'TS Modules & tsconfig.json',
    contentBn: `প্রজেক্ট বড় হলে সব কোড এক ফাইলে রাখা যায় না—একাধিক ফাইলে ভাগ করে \`import\` / \`export\` করতে হয়। আধুনিক TypeScript-এ **\`import type\`** এবং পরিষ্কার **\`tsconfig.json\`** সেটিংস তোমার বিল্ডকে দ্রুত, নিরাপদ ও ঝামেলামুক্ত রাখে।

## \`import type\` ও \`export type\`

\`\`\`ts
// types/user.ts
export interface User {
  id: number;
  name: string;
}

export function formatUser(u: User): string {
  return \`\${u.name} (#\${u.id})\`;
}

// app.ts
import { formatUser, type User } from "./types/user";
// বা আলাদাভাবে: import type { User } from "./types/user";
\`\`\`

\`import type\` ব্যবহার করলে বিল্ডার (Next.js, Vite, esbuild) সাথে সাথেই বুঝে যায় যে \`User\` কেবল টাইপ—কম্পাইল হওয়ার পর ওই লাইনটি পুরোপুরি মুছে ফেলা যাবে!

## প্রোডাকশন-মানের \`tsconfig.json\` চেকলিস্ট

| অপশন | কেন চালু রাখা ভালো |
| :--- | :--- |
| \`"strict": true\` | core সব সেফটি চেক একসাথে অন করে |
| \`"noUncheckedIndexedAccess": true\` | \`arr[0]\`-কে \`T \\| undefined\` ধরে crash আটকায় |
| \`"skipLibCheck": true\` | \`node_modules\`-এর থার্ড-পার্টি \`.d.ts\` স্কিপ করে দ্রুত চেক করে |
| \`"paths": { "@/*": ["./src/*"] }\` | লম্বা \`../../../\` পাথের বদলে ক্লিন \`@/lib/...\`, \`@/components/...\` |

## লাইভ রানটাইম উদাহরণ (TryIt)

একটা অ্যারের ইন্ডেক্স পড়ার সময় \`undefined\` চেক করে কাজ করার ভালো অভ্যাসটা **Run** করে দেখো:

\`\`\`js
const lessons = ["Generics", "Constraints", "Utilities"];

function readLesson(list, index) {
  const item = list[index];
  return item !== undefined ? item : "লেসন পাওয়া যায়নি";
}

console.log(readLesson(lessons, 1));
console.log(readLesson(lessons, 9));
\`\`\`

[[tip]]
\`noUncheckedIndexedAccess: true\` অন করলে \`const x = arr[9]\` লেখার পর TypeScript তোমাকে বাধ্য করবে \`if (x)\` চেক করতে—ফলে অগণিত \`undefined\` বাগ আগেই ধরা পড়ে!
[[/tip]]

[[note]]
ফাইলের ভেতর \`type User\` এক্সপোর্ট করতে চাইলে \`export type { User }\` লেখো—এটি Node, Vite এবং Next.js সব মডার্ন বান্ডলারেই নিখুঁতভাবে কাজ করে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `As soon as an app grows past one file, clean module boundaries matter. Modern TypeScript pairs standard ES \`import\`/\`export\` with **\`import type\`** and a handful of smart \`tsconfig.json\` flags that catch real bugs automatically.

## Always mark type-only imports with \`import type\`

\`\`\`ts
// types/user.ts
export interface User {
  id: number;
  name: string;
}

export function formatUser(u: User): string {
  return \`\${u.name} (#\${u.id})\`;
}

// app.ts
import { formatUser, type User } from "./types/user";
// Or separate: import type { User } from "./types/user";
\`\`\`

Bundlers like Vite, Next.js, and esbuild instantly erase \`type\`-only imports during compilation, preventing circular runtime surprises.

## A sharp modern \`tsconfig.json\` checklist

| Option | Why teams enable it |
| :--- | :--- |
| \`"strict": true\` | Turns on core safety checks together |
| \`"noUncheckedIndexedAccess": true\` | Treats \`arr[i]\` as \`T \\| undefined\` to prevent out-of-bounds bugs |
| \`"skipLibCheck": true\` | Speeds up checks by skipping third-party \`node_modules\` declarations |
| \`"paths": { "@/*": ["./src/*"] }\` | Replaces messy \`../../../\` imports with clean \`@/...\` aliases |

## Try safe index access live

Hit **Run** to check an out-of-bounds index safely:

\`\`\`js
const lessons = ["Generics", "Constraints", "Utilities"];

function readLesson(list, index) {
  const item = list[index];
  return item !== undefined ? item : "Lesson not found";
}

console.log(readLesson(lessons, 1));
console.log(readLesson(lessons, 9));
\`\`\`

[[tip]]
Enabling \`noUncheckedIndexedAccess\` catches a surprising number of real bugs—especially when indexing into arrays or dictionary objects with dynamic keys.
[[/tip]]

[[note]]
Re-exporting types as \`export type { User }\` guarantees compatibility with \`isolatedModules\` in Next.js, Vite, and Vitest.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'import type { User } from "./user" লেখার মূল সুবিধা কী?',
        questionEn: 'Why should you use `import type { User }` when importing only a TypeScript type?',
        explanationBn:
          'এটি বান্ডলারকে স্পষ্ট জানায় যে এটি কেবল টাইপ; কম্পাইল হওয়ার পর ইমপোর্ট লাইনটি পুরোপুরি মুছে যায়।',
        explanationEn:
          'Type-only imports are cleanly erased during compilation, avoiding unnecessary runtime imports or bundler errors.',
        options: [
          {
            textBn: 'কম্পাইল হওয়ার পর লাইনটি নিরাপদে মুছে যায় ও বান্ডলার দ্রুত কাজ করে',
            textEn: 'It is cleanly erased at compile time and works smoothly with modern bundlers',
            isCorrect: true,
          },
          {
            textBn: 'এটি রানটাইমে ইন্টারফেসকে ক্লাসে বদলে দেয়',
            textEn: 'It turns the interface into a runtime class',
            isCorrect: false,
          },
          {
            textBn: 'এটি JSON ফাইল অটো ডাউনলোড করে',
            textEn: 'It downloads JSON files automatically',
            isCorrect: false,
          },
          {
            textBn: 'এটি TypeScript-এর সব এরর বন্ধ করে দেয়',
            textEn: 'It silences all TypeScript errors globally',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'tsconfig.json-এ "noUncheckedIndexedAccess": true অন করলে arr[0]-এর টাইপ কী হয়?',
        questionEn: 'With `"noUncheckedIndexedAccess": true`, what type does `arr[0]` get for `arr: string[]`?',
        explanationBn:
          'অ্যারেটি ফাঁকা হতেও পারে—তাই এই অপশন অন থাকলে TypeScript arr[0]-এর টাইপ string | undefined ধরে।',
        explanationEn:
          'Because the array might be empty, TypeScript types `arr[0]` as `string | undefined`.',
        options: [
          {
            textBn: 'string | undefined',
            textEn: 'string | undefined',
            isCorrect: true,
          },
          {
            textBn: 'শুধু string',
            textEn: 'Always string',
            isCorrect: false,
          },
          {
            textBn: 'never',
            textEn: 'never',
            isCorrect: false,
          },
          {
            textBn: 'any',
            textEn: 'any',
            isCorrect: false,
          },
        ],
      },
    ],
  },
]
