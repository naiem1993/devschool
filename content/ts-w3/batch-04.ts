import type { TsChapterDef } from './types'

/**
 * TypeScript Batch 4 (Lessons 16–20 — completes ts-core):
 *   16. type-narrowing        — TS Type Narrowing
 *   17. type-guards           — TS Custom Type Guards
 *   18. discriminated-unions  — TS Discriminated Unions
 *   19. null-safety           — TS Null & Undefined Safety
 *   20. keyof-typeof          — TS keyof & typeof
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const TS_BATCH_04: TsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 16. TS Type Narrowing
  // ────────────────────────────────────────────────────────────
  {
    slug: 'type-narrowing',
    groupKey: 'ts-core',
    sortOrder: 16,
    titleBn: 'TS টাইপ ন্যারোয়িং (Type Narrowing)',
    titleEn: 'TS Type Narrowing',
    contentBn: `**Type Narrowing** হলো সাধারণ JavaScript চেক (\`typeof\`, \`in\`, \`instanceof\`, \`Array.isArray\`) ব্যবহার করে একটি বড় ইউনিয়ন টাইপকে নির্দিষ্ট টাইপে নামিয়ে আনা। TypeScript তোমার \`if\` শর্তগুলো পড়েই বুঝে নেয় কোন ব্লকের ভেতরে ভ্যারিয়েবলের আসল টাইপ কী!

## ৪টি প্রতিদিনের Narrowing টুল

\`\`\`ts
// 1. typeof (প্রিমিটিভ চেক)
function format(x: string | number) {
  return typeof x === "string" ? x.trim() : x.toFixed(2);
}

// 2. "prop" in obj (অবজেক্টের প্রপার্টি চেক)
type EmailAlert = { email: string };
type SmsAlert = { phone: string };

function sendAlert(target: EmailAlert | SmsAlert) {
  if ("email" in target) {
    console.log("Email:", target.email);
  } else {
    console.log("SMS:", target.phone);
  }
}

// 3. instanceof (ক্লাস বা Date চেক)
function formatDate(d: Date | string) {
  return d instanceof Date ? d.toISOString() : d;
}
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

\`in\` এবং \`Array.isArray\` দিয়ে কীভাবে ডেটা অনুযায়ী সঠিক মেসেজ বের হয় তা **Run** করে দেখো:

\`\`\`js
function sendAlert(target) {
  if (Array.isArray(target)) {
    return "একাধিক প্রাপক: " + target.join(", ");
  }
  if ("email" in target) {
    return "ইমেইল পাঠানো হলো: " + target.email;
  }
  return "SMS পাঠানো হলো: " + target.phone;
}

console.log(sendAlert({ email: "rafi@example.com" }));
console.log(sendAlert({ phone: "01700-111222" }));
console.log(sendAlert(["Mim", "Tariq"]));
\`\`\`

[[warn]]
JavaScript-এ \`typeof null\` রিটার্ন করে \`"object"\`! তাই কোনো \`string | null\` বা \`object | null\` ভ্যালু চেক করার সময় আগে \`if (val !== null)\` বা truthiness চেক (\`if (val)\`) করে নেবে।
[[/warn]]

[[tip]]
সতর্ক থাকো: \`if (count)\` লিখলে \`0\`-কে JavaScript \`false\` ধরে বাদ দিয়ে দেয়! সংখ্যা বা ফাঁকা স্ট্রিং চেক করার সময় \`count !== null\` বা \`typeof count === "number"\` লেখা বেশি নিরাপদ।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Type narrowing** is how you turn a broad union into a specific type using ordinary JavaScript checks like \`typeof\`, \`in\`, \`instanceof\`, and \`Array.isArray\`. TypeScript traces your control flow and automatically unlocks the right properties inside each branch.

## The four narrowing tools you will use every day

\`\`\`ts
// 1. typeof for primitives
function format(x: string | number) {
  return typeof x === "string" ? x.trim() : x.toFixed(2);
}

// 2. "prop" in obj for object shapes
type EmailAlert = { email: string };
type SmsAlert = { phone: string };

function sendAlert(target: EmailAlert | SmsAlert) {
  if ("email" in target) {
    console.log("Email:", target.email);
  } else {
    console.log("SMS:", target.phone);
  }
}

// 3. instanceof for built-ins and classes
function formatDate(d: Date | string) {
  return d instanceof Date ? d.toISOString() : d;
}
\`\`\`

## Test narrowing in the live sandbox

Hit **Run** and try passing another alert shape:

\`\`\`js
function sendAlert(target) {
  if (Array.isArray(target)) {
    return "Broadcast to: " + target.join(", ");
  }
  if ("email" in target) {
    return "Email sent to: " + target.email;
  }
  return "SMS sent to: " + target.phone;
}

console.log(sendAlert({ email: "maya@example.com" }));
console.log(sendAlert({ phone: "+1-555-0199" }));
console.log(sendAlert(["Nadia", "Tariq"]));
\`\`\`

[[warn]]
Remember JavaScript's oldest quirk: \`typeof null\` evaluates to \`"object"\`. Always guard with \`value !== null\` (or a direct check) before assuming an object exists.
[[/warn]]

[[tip]]
Be careful with truthiness checks on numbers: \`if (count)\` skips \`0\`! Prefer \`typeof count === "number"\` when \`0\` is a valid value.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'EmailAlert | SmsAlert ইউনিয়নের দুটি অবজেক্টের আলাদা প্রপার্টি চেক করতে কোন অপারেটর সবচেয়ে ভালো?',
        questionEn: 'Which operator best narrows two object types that have different property names?',
        explanationBn:
          '"email" in target চেক করলে TypeScript সরাসরি বুঝে নেয় target অবজেক্টটিতে email প্রপার্টি আছে কি না।',
        explanationEn:
          'The `in` operator checks whether a property exists on an object, letting TypeScript narrow the union branch.',
        options: [
          {
            textBn: '"email" in target',
            textEn: '"email" in target',
            isCorrect: true,
          },
          {
            textBn: 'typeof target === "EmailAlert"',
            textEn: 'typeof target === "EmailAlert"',
            isCorrect: false,
          },
          {
            textBn: 'target.is(EmailAlert)',
            textEn: 'target.is(EmailAlert)',
            isCorrect: false,
          },
          {
            textBn: 'target === EmailAlert',
            textEn: 'target === EmailAlert',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ typeof null কী রিটার্ন করে?',
        questionEn: 'What does typeof null evaluate to in JavaScript?',
        explanationBn:
          'JavaScript-এর একটি ঐতিহাসিক বাগের কারণে typeof null সব সময় "object" রিটার্ন করে।',
        explanationEn:
          'Due to a legacy JavaScript quirk, typeof null always returns "object".',
        options: [
          {
            textBn: '"object"',
            textEn: '"object"',
            isCorrect: true,
          },
          {
            textBn: '"null"',
            textEn: '"null"',
            isCorrect: false,
          },
          {
            textBn: '"undefined"',
            textEn: '"undefined"',
            isCorrect: false,
          },
          {
            textBn: '"empty"',
            textEn: '"empty"',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 17. TS Custom Type Guards
  // ────────────────────────────────────────────────────────────
  {
    slug: 'type-guards',
    groupKey: 'ts-core',
    sortOrder: 17,
    titleBn: 'TS কাস্টম টাইপ গার্ড (is Predicate)',
    titleEn: 'TS Custom Type Guards',
    contentBn: `একই জটিল চেক বারবার লিখতে হলে সেটিকে একটা পরিষ্কার হেল্পার ফাংশনে নিয়ে **\`is\` type predicate** যুক্ত করে দাও! তখন \`if (isUser(data))\` লিখলেই TypeScript নিজে থেকেই \`data\`-কে পূর্ণাঙ্গ \`User\` হিসেবে চিনে নেবে।

## \`is\` Type Predicate কীভাবে লেখে?

\`\`\`ts
interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    typeof (value as User).id === "number" &&
    typeof (value as User).name === "string"
  );
}

function welcome(input: unknown) {
  if (isUser(input)) {
    console.log("স্বাগতম,", input.name); // input এখন নিশ্চিতভাবে User!
  }
}
\`\`\`

## \`.filter()\`-এর সাথে দারুণ ব্যবহার

\`const names = [\"Rafi\", null, \"Mim\", undefined].filter((x): x is string => x !== null && x !== undefined);\`

এভাবে লিখলে নতুন অ্যারেটি স্বয়ংক্রিয়ভাবে \`string[]\` হয়ে যায়—কোনো \`null\` বা \`undefined\` অবশিষ্ট থাকে না!

## লাইভ রানটাইম প্র্যাকটিস (TryIt)

নিচের JS রানটাইম গার্ড ফাংশনটি **Run** করে বৈধ ও অবৈধ অবজেক্ট টেস্ট করো:

\`\`\`js
function isUser(value) {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof value.id === "number" &&
    typeof value.name === "string"
  );
}

const samples = [
  { id: 1, name: "সাদিয়া" },
  { id: "bad", name: "ভুল ডেটা" },
  null,
  { id: 2, name: "রাফি" },
];

const validUsers = samples.filter(isUser);
console.log("বৈধ ইউজার:", validUsers.map((u) => u.name));
\`\`\`

[[warn]]
TypeScript \`value is User\` ফাংশনের ভেতরের লজিক সত্যিই নির্ভুল কি না তা নিজে যাচাই করে না—সে তোমাকে বিশ্বাস করে। তাই গার্ডের ভেতরে প্রতিটি জরুরি ফিল্ড ও তার \`typeof\` ভালোভাবে চেক করো!
[[/warn]]

[[tip]]
API থেকে আসা \`unknown\` ডেটা ভ্যালিডেট করতে ছোট ডেটায় কাস্টম type guard দারুণ কাজ করে। আর বড় প্রজেক্টে এই কাজটাই অটোমেটিক করে দেয় **Zod**-এর মতো লাইব্রেরি।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `When a narrowing check gets long or repeats across files, extract it into a helper with a **type predicate** (\`value is User\`). Every time that helper returns \`true\`, TypeScript treats the argument as the narrower type.

## Writing a reusable \`is\` predicate

\`\`\`ts
interface User {
  id: number;
  name: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    typeof (value as User).id === "number" &&
    typeof (value as User).name === "string"
  );
}

function greet(input: unknown) {
  if (isUser(input)) {
    console.log("Welcome,", input.name); // narrowed to User!
  }
}
\`\`\`

## Filtering out \`null\` and \`undefined\` cleanly

Passing a type guard to \`.filter()\` produces a tightly typed array:

\`\`\`ts
const raw: (string | null)[] = ["Rafi", null, "Maya"];
const names: string[] = raw.filter((item): item is string => item !== null);
\`\`\`

## Test the runtime guard live

Hit **Run** to see which sample payloads pass validation:

\`\`\`js
function isUser(value) {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof value.id === "number" &&
    typeof value.name === "string"
  );
}

const samples = [
  { id: 1, name: "Nadia" },
  { id: "bad", name: "Broken" },
  null,
  { id: 2, name: "Rafi" },
];

const validUsers = samples.filter(isUser);
console.log("Valid users:", validUsers.map((u) => u.name));
\`\`\`

[[warn]]
TypeScript trusts your type predicate blindly. If your guard forgets to check \`value.name\` is a string and returns \`true\` anyway, you have introduced a sneaky runtime bug.
[[/warn]]

[[tip]]
Custom type guards shine for small apps and utility helpers. Once an app handles dozens of nested API schemas, consider pairing TypeScript with a schema validator like Zod.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Custom Type Guard ফাংশনের রিটার্ন টাইপ কীভাবে লেখা হয়?',
        questionEn: 'How do you write the return type of a custom TypeScript type guard?',
        explanationBn:
          'paramName is TargetType লিখলে ফাংশনটি true রিটার্ন করলে TypeScript সেই প্যারামিটারটিকে TargetType হিসেবে ন্যারো করে নেয়।',
        explanationEn:
          'A type predicate uses the form `param is TargetType` so callers get narrowed types when it returns true.',
        options: [
          {
            textBn: 'value is User',
            textEn: 'value is User',
            isCorrect: true,
          },
          {
            textBn: 'boolean<User>',
            textEn: 'boolean<User>',
            isCorrect: false,
          },
          {
            textBn: 'User | boolean',
            textEn: 'User | boolean',
            isCorrect: false,
          },
          {
            textBn: 'typeof User',
            textEn: 'typeof User',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি type guard ফাংশনের ভেতর ভুল লজিক লিখে true রিটার্ন করলে কী হতে পারে?',
        questionEn: 'What happens if a custom type guard returns true for the wrong shape?',
        explanationBn:
          'TypeScript গার্ডের ভেতরের শর্তকে নিজে থেকে প্রমাণ করে না; তাই ভুল true রিটার্ন করলে কম্পাইলার চুপ থাকলেও রানটাইমে ক্র্যাশ হতে পারে।',
        explanationEn:
          'TypeScript trusts your predicate logic, so a buggy guard lets bad runtime values slip past the compiler.',
        options: [
          {
            textBn: 'কম্পাইলার বিশ্বাস করে চুপ থাকবে, কিন্তু রানটাইমে এরর হতে পারে',
            textEn: 'The compiler trusts it, risking a runtime error',
            isCorrect: true,
          },
          {
            textBn: 'TypeScript সব সময় অটো-ফিক্স করে দেবে',
            textEn: 'TypeScript automatically rewrites the guard',
            isCorrect: false,
          },
          {
            textBn: 'ভ্যালুটি নিজে থেকে null হয়ে যাবে',
            textEn: 'The value automatically becomes null',
            isCorrect: false,
          },
          {
            textBn: 'JSON ফরম্যাট বদলে যাবে',
            textEn: 'It changes JSON serialization globally',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 18. TS Discriminated Unions
  // ────────────────────────────────────────────────────────────
  {
    slug: 'discriminated-unions',
    groupKey: 'ts-core',
    sortOrder: 18,
    titleBn: 'TS ডিসক্রিমিনেটেড ইউনিয়ন',
    titleEn: 'TS Discriminated Unions',
    contentBn: `**Discriminated Union** হলো রিয়েল-ওয়ার্ল্ড TypeScript-এর সবচেয়ে শক্তিশালী প্যাটার্নগুলোর একটি! এখানে প্রতিটি অবজেক্ট টাইপের মধ্যে একটি সাধারণ **tag / discriminant প্রপার্টি** থাকে (যেমন \`status\` বা \`kind\`)। শুধু \`switch (res.status)\` লিখলেই প্রতিটি \`case\`-এ ঠিক সেই অবস্থার ডেটাগুলো অটোকমপ্লিট হয়ে যায়!

## API স্টেট মডেল করার ক্লিন উপায়

\`\`\`ts
type ApiState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function render(state: ApiState): string {
  switch (state.status) {
    case "loading":
      return "লোড হচ্ছে...";
    case "success":
      return \`পাওয়া গেছে: \${state.data.length}টি আইটেম\`;
    case "error":
      return \`এরর: \${state.message}\`;
    default: {
      const _exhaustive: never = state; // কোনো নতুন case বাদ পড়লেই এখানে Error!
      return _exhaustive;
    }
  }
}
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

তিনটি অবস্থার প্রতিটির জন্য নিচে **Run** করে দেখো:

\`\`\`js
function render(state) {
  switch (state.status) {
    case "loading":
      return "লোড হচ্ছে...";
    case "success":
      return "পাওয়া গেছে: " + state.data.length + "টি আইটেম (" + state.data.join(", ") + ")";
    case "error":
      return "এরর: " + state.message;
  }
}

console.log(render({ status: "loading" }));
console.log(render({ status: "success", data: ["HTML", "CSS", "TS"] }));
console.log(render({ status: "error", message: "নেটওয়ার্ক সংযোগ নেই" }));
\`\`\`

[[tip]]
অসম্ভব অবস্থা (যেমন \`isLoading: true\` এবং একই সাথে \`error: "Failed"\`) ঠেকাতে আলাদা আলাদা boolean না রেখে **Discriminated Union** ব্যবহার করো—তখন একসাথে কেবল একটিই বৈধ অবস্থা থাকা সম্ভব!
[[/tip]]

[[note]]
\`default\` ব্লকে \`const _check: never = state;\` রাখাটাকে বলে **Exhaustiveness Check**। পরে কেউ নতুন \`"empty"\` স্টেট যোগ করে \`switch\` আপডেট করতে ভুলে গেলে কম্পাইলার সাথে সাথে মনে করিয়ে দেবে!
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Discriminated unions** are arguably the cleanest modeling pattern in TypeScript. Every variant shares a literal tag field (like \`status\` or \`type\`), so a single \`switch\` statement unlocks the exact fields belonging to each case.

## Model UI and API states cleanly

\`\`\`ts
type ApiState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function render(state: ApiState): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return \`Loaded \${state.data.length} items\`;
    case "error":
      return \`Error: \${state.message}\`;
    default: {
      const _check: never = state; // Compile error if a new status is missed!
      return _check;
    }
  }
}
\`\`\`

## Try every branch live

Hit **Run** to inspect all three API states:

\`\`\`js
function render(state) {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return "Loaded " + state.data.length + " items: " + state.data.join(", ");
    case "error":
      return "Error: " + state.message;
  }
}

console.log(render({ status: "loading" }));
console.log(render({ status: "success", data: ["HTML", "CSS", "TS"] }));
console.log(render({ status: "error", message: "Network offline" }));
\`\`\`

[[tip]]
Instead of juggling separate \`isLoading\`, \`isError\`, and \`data\` booleans—which accidentally allow impossible states—use one discriminated union so only valid states can exist.
[[/tip]]

[[note]]
Assigning the remaining value to \`never\` inside \`default\` gives you an **exhaustiveness check**: adding a fourth status later immediately flags every \`switch\` that forgot to handle it.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Discriminated Union-এর switch-এর default ব্লকে const _check: never = state; লেখার লাভ কী?',
        questionEn: 'What does `const _check: never = state;` inside a switch default block guarantee?',
        explanationBn:
          'যদি ইউনিয়নে পরে নতুন কোনো case যোগ করা হয় এবং switch-এ তা হ্যান্ডেল করতে ভুলে যাও, TypeScript সাথে সাথে কম্পাইল এরর দেবে।',
        explanationEn:
          'It enforces exhaustiveness: if someone adds a new union variant and forgets to handle it, compilation fails.',
        options: [
          {
            textBn: 'নতুন কোনো case হ্যান্ডেল করতে ভুলে গেলে কম্পাইল টাইমেই ধরা পড়ে',
            textEn: 'It catches missing switch branches at compile time',
            isCorrect: true,
          },
          {
            textBn: 'এটি রানটাইমে কোডকে দ্বিগুণ দ্রুত করে',
            textEn: 'It doubles runtime execution speed',
            isCorrect: false,
          },
          {
            textBn: 'এটি সব এরর চুপচাপ মুছে ফেলে',
            textEn: 'It silently ignores all errors',
            isCorrect: false,
          },
          {
            textBn: 'এটি API কল পুনরায় পাঠায়',
            textEn: 'It automatically retries failed API calls',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একাধিক boolean (isLoading, isError, hasData)-এর বদলে Discriminated Union কেন ভালো?',
        questionEn: 'Why is a discriminated union better than separate boolean flags like isLoading and isError?',
        explanationBn:
          'আলাদা boolean রাখলে একসাথে isLoading: true এবং isError: true-র মতো অসম্ভব অবস্থা তৈরি হতে পারে; discriminated union তা অসম্ভব করে দেয়।',
        explanationEn:
          'Separate booleans allow impossible combinations (both loading and errored), whereas a discriminated union allows only one valid state at a time.',
        options: [
          {
            textBn: 'এটি অসম্ভব অবস্থা (যেমন একসাথে loading ও error) তৈরি হওয়া আটকায়',
            textEn: 'It prevents impossible combined states like loading + error at once',
            isCorrect: true,
          },
          {
            textBn: 'এতে CSS কোড কম লাগে',
            textEn: 'It removes CSS rules',
            isCorrect: false,
          },
          {
            textBn: 'boolean টাইপ TypeScript-এ বাদ হয়ে গেছে',
            textEn: 'Booleans are deprecated in TypeScript',
            isCorrect: false,
          },
          {
            textBn: 'switch শুধু string নেয় না',
            textEn: 'Because switch cannot compare booleans',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 19. TS Null & Undefined Safety
  // ────────────────────────────────────────────────────────────
  {
    slug: 'null-safety',
    groupKey: 'ts-core',
    sortOrder: 19,
    titleBn: 'TS Null ও Undefined সেফটি',
    titleEn: 'TS Null & Undefined Safety',
    contentBn: `প্রোগ্রামিংয়ের সবচেয়ে বিখ্যাত ক্র্যাশ হলো \`Cannot read properties of undefined\`। \`"strictNullChecks": true\` (যা \`strict: true\`-তে এমনিতেই চালু থাকে) অন থাকলে TypeScript প্রতিটি \`null\` বা \`undefined\` সম্ভাবনাকে আগেই ধরিয়ে দেয়।

## Optional Chaining (\`?.\`) ও Nullish Coalescing (\`??\`)

\`\`\`ts
interface Profile {
  name: string;
  address?: { city?: string };
}

function getCity(profile: Profile | null): string {
  return profile?.address?.city ?? "শহর দেওয়া হয়নি";
}
\`\`\`

- **\`?.\`** — মাঝখানে কোনো প্রপার্টি \`null\` বা \`undefined\` হলে ক্র্যাশ না করে নিরাপদভাবে \`undefined\` রিটার্ন করে।
- **\`??\`** — কেবল \`null\` বা \`undefined\` হলেই ডানপাশের ডিফল্ট মান বসায় (\`0\` বা \`""\` কে অক্ষত রাখে!)।

## \`??\` বনাম \`||\` — পার্থক্যটা জরুরি!

\`\`\`js
const score = 0;
console.log("?? ব্যবহারে:", score ?? 100); // 0  (সঠিক!)
console.log("|| ব্যবহারে:", score || 100); // 100 (ভুল! 0 হারিয়ে গেছে)

const user = { name: "রাফি", address: null };
console.log("শহর:", user?.address?.city ?? "অজানা");
\`\`\`

[[warn]]
**Non-null assertion (\`!\`)** যেমন \`user!.name\` ব্যবহারে খুব সাবধান! এটা TypeScript-কে বলে “আমার ভরসা করো, এটা কখনো null হবে না”—কিন্তু রানটাইমে \`null\` এলে অ্যাপ সাথে সাথে ক্র্যাশ করবে। \`!\`-এর বদলে \`if\` চেক বা \`??\` ব্যবহার করো।
[[/warn]]

[[tip]]
কোনো সংখ্যা (যেমন \`price = 0\` বা \`count = 0\`) বা খালি স্ট্রিংয়ের জন্য ডিফল্ট মান দিতে সব সময় **\`??\`** ব্যবহার করো, \`||\` নয়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The most famous crash in JavaScript is \`Cannot read properties of undefined\`. With \`strictNullChecks\` enabled (included in \`strict: true\`), TypeScript refuses to let you ignore possible \`null\` or \`undefined\` values.

## Optional chaining (\`?.\`) and nullish coalescing (\`??\`)

\`\`\`ts
interface Profile {
  name: string;
  address?: { city?: string };
}

function getCity(profile: Profile | null): string {
  return profile?.address?.city ?? "City not set";
}
\`\`\`

- **\`?.\`** stops safely and evaluates to \`undefined\` if any link is \`null\` or \`undefined\`.
- **\`??\`** applies a fallback **only** for \`null\` or \`undefined\`, leaving \`0\`, \`false\`, and \`""\` intact.

## See \`??\` vs. \`||\` live

Hit **Run** to watch why \`||\` surprises beginners when \`0\` is a valid value:

\`\`\`js
const score = 0;
console.log("With ??:", score ?? 100);
console.log("With ||:", score || 100);

const user = { name: "Rafi", address: null };
console.log("City:", user?.address?.city ?? "Unknown");
\`\`\`

[[warn]]
Avoid the non-null assertion operator (\`user!.name\`) unless you just proved it cannot be null. It silences the compiler without adding any runtime safety net.
[[/warn]]

[[tip]]
Default numeric values like discounts, prices, or counters with \`??\` rather than \`||\` so \`0\` never gets overwritten by a fallback.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'const discount = 0; const final = discount ?? 50; — final-এর মান কত হবে?',
        questionEn: 'What is the value of final in const discount = 0; const final = discount ?? 50;?',
        explanationBn:
          '?? কেবল null বা undefined হলেই ডানপাশের মান নেয়। যেহেতু 0 কোনো nullish মান নয়, তাই final হবে 0।',
        explanationEn:
          'Nullish coalescing (??) only falls back for null or undefined, so 0 is preserved.',
        options: [
          {
            textBn: '0',
            textEn: '0',
            isCorrect: true,
          },
          {
            textBn: '50',
            textEn: '50',
            isCorrect: false,
          },
          {
            textBn: 'undefined',
            textEn: 'undefined',
            isCorrect: false,
          },
          {
            textBn: 'null',
            textEn: 'null',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'user!.email-এর ! চিহ্নটি TypeScript-এ কী করে?',
        questionEn: 'What does the exclamation mark (!) do in user!.email?',
        explanationBn:
          'এটি Non-null Assertion Operator—এটি কম্পাইলারকে জোর করে বলে মানটি null/undefined নয়, তবে রানটাইমে কোনো চেক যোগ করে না।',
        explanationEn:
          'The non-null assertion (!) tells TypeScript to drop null/undefined from the type without adding any runtime check.',
        options: [
          {
            textBn: 'কম্পাইলারকে জোর করে বলে মানটি null/undefined নয় (ঝুঁকিপূর্ণ)',
            textEn: 'Tells the compiler to trust the value is not null or undefined (risky)',
            isCorrect: true,
          },
          {
            textBn: 'ইমেইলটিকে boolean বানিয়ে দেয়',
            textEn: 'Converts the email into a boolean',
            isCorrect: false,
          },
          {
            textBn: 'null হলে অটো ডিফল্ট স্ট্রিং বসায়',
            textEn: 'Automatically inserts a default string when null',
            isCorrect: false,
          },
          {
            textBn: 'প্রপার্টিটি মুছে ফেলে',
            textEn: 'Deletes the property from the object',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 20. TS keyof & typeof
  // ────────────────────────────────────────────────────────────
  {
    slug: 'keyof-typeof',
    groupKey: 'ts-core',
    sortOrder: 20,
    titleBn: 'TS keyof ও typeof অপারেটর',
    titleEn: 'TS keyof & typeof',
    contentBn: `**\`keyof\`** একটি অবজেক্ট টাইপের সব বৈধ প্রপার্টি নামের ইউনিয়ন বের করে দেয়, আর **\`typeof\`** (টাইপ পজিশনে) একটি আসল JavaScript ভ্যালু থেকে সরাসরি তার TypeScript টাইপ তৈরি করে! একসাথে ব্যবহার করলে একই কনফিগ বা টাইপ দুবার লিখতে হয় না।

## \`keyof\` দিয়ে নিরাপদ প্রপার্টি অ্যাক্সেস

\`\`\`ts
interface User {
  id: number;
  name: string;
  email: string;
}

type UserKey = keyof User; // "id" | "name" | "email"

function getField(user: User, key: keyof User) {
  return user[key];
}

const u: User = { id: 1, name: "রাকিব", email: "r@example.com" };
getField(u, "name");   // ✅
// getField(u, "age"); // ❌ Error: Argument of type '"age"' is not assignable
\`\`\`

## \`typeof\` দিয়ে আসল ভ্যালু থেকে টাইপ তৈরি

\`\`\`ts
const themeColors = {
  primary: "#22c55e",
  danger: "#ef4444",
  surface: "#0a0f0c",
} as const;

type ThemeColorName = keyof typeof themeColors; // "primary" | "danger" | "surface"
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

কনফিগ ম্যাপ থেকে ডাইনামিকভাবে মান পড়ার উদাহরণটি **Run** করে দেখো:

\`\`\`js
const themeColors = {
  primary: "#22c55e",
  danger: "#ef4444",
  surface: "#0a0f0c",
};

function getColor(key) {
  return themeColors[key];
}

console.log("primary →", getColor("primary"));
console.log("danger →", getColor("danger"));
\`\`\`

[[tip]]
একটাই **Single Source of Truth** রাখো: কনফিগ অবজেক্টটা একবার লেখো, তারপর \`keyof typeof config\` দিয়ে তার টাইপটা বের করে নাও। নতুন রঙ বা কী যোগ করলেই টাইপ অটো-আপডেট হয়ে যাবে!
[[/tip]]

[[note]]
মনে রেখো, TypeScript-এর দুটি \`typeof\` আছে: রানটাইমে (\`if (typeof x === "string")\`) সেটি JavaScript অপারেটর, আর টাইপের জায়গায় (\`type Config = typeof config\`) সেটি TypeScript টাইপ অপারেটর।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**\`keyof\`** extracts a union of an object type’s valid property names, while type-level **\`typeof\`** derives a TypeScript type straight from a real JavaScript value. Together, they keep your types and runtime constants automatically in sync.

## Safe property lookup with \`keyof\`

\`\`\`ts
interface User {
  id: number;
  name: string;
  email: string;
}

type UserKey = keyof User; // "id" | "name" | "email"

function getField(user: User, key: keyof User) {
  return user[key];
}

const u: User = { id: 1, name: "Rafi", email: "r@example.com" };
getField(u, "name");   // ✅
// getField(u, "age"); // ❌ Argument of type '"age"' is not assignable
\`\`\`

## Derive types from real objects with \`keyof typeof\`

\`\`\`ts
const themeColors = {
  primary: "#22c55e",
  danger: "#ef4444",
  surface: "#0a0f0c",
} as const;

type ThemeColorName = keyof typeof themeColors; // "primary" | "danger" | "surface"
\`\`\`

## Test the lookup live

Hit **Run** and swap \`"primary"\` for \`"surface"\`:

\`\`\`js
const themeColors = {
  primary: "#22c55e",
  danger: "#ef4444",
  surface: "#0a0f0c",
};

function getColor(key) {
  return themeColors[key];
}

console.log("primary →", getColor("primary"));
console.log("danger →", getColor("danger"));
\`\`\`

[[tip]]
Define config maps once and derive their types via \`keyof typeof\`. When you add a new key next month, the type updates itself with zero duplication.
[[/tip]]

[[note]]
Do not confuse runtime \`typeof x\` (which returns strings like \`"number"\` in JS) with type-position \`type T = typeof obj\`, which exists only during compilation.
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'interface Car { brand: string; year: number } হলে keyof Car-এর মান কী হবে?',
        questionEn: 'For interface Car { brand: string; year: number }, what is keyof Car?',
        explanationBn:
          'keyof একটি অবজেক্ট টাইপের সব প্রপার্টি নামের ইউনিয়ন তৈরি করে: "brand" | "year"।',
        explanationEn:
          'keyof produces the union of all property names on Car: "brand" | "year".',
        options: [
          {
            textBn: '"brand" | "year"',
            textEn: '"brand" | "year"',
            isCorrect: true,
          },
          {
            textBn: 'string | number',
            textEn: 'string | number',
            isCorrect: false,
          },
          {
            textBn: '["brand", "year"]',
            textEn: '["brand", "year"]',
            isCorrect: false,
          },
          {
            textBn: 'Car[]',
            textEn: 'Car[]',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন কম্বিনেশনটি একটি সাধারণ JS অবজেক্টের সব কী-কে টাইপ হিসেবে বের করে আনে?',
        questionEn: 'Which combination turns a runtime JS object’s keys into a union type?',
        explanationBn:
          'typeof obj আগে ভ্যালুটির টাইপ বের করে, তারপর keyof তার সব কী-এর ইউনিয়ন দেয়—তাই keyof typeof obj।',
        explanationEn:
          'typeof captures the object’s type and keyof extracts its keys as a literal union.',
        options: [
          {
            textBn: 'keyof typeof obj',
            textEn: 'keyof typeof obj',
            isCorrect: true,
          },
          {
            textBn: 'typeof keyof obj',
            textEn: 'typeof keyof obj',
            isCorrect: false,
          },
          {
            textBn: 'Object.keys<obj>',
            textEn: 'Object.keys<obj>',
            isCorrect: false,
          },
          {
            textBn: 'keys(obj)',
            textEn: 'keys(obj)',
            isCorrect: false,
          },
        ],
      },
    ],
  },
]
