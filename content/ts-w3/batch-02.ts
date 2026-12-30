import type { TsChapterDef } from './types'

/**
 * TypeScript Batch 2 (Lessons 06–10 — completes ts-basics):
 *   06. arrays              — TS Arrays
 *   07. tuples              — TS Tuples
 *   08. object-types        — TS Object Types
 *   09. enums               — TS Enums (plus modern `as const`)
 *   10. aliases-interfaces  — TS Aliases & Interfaces
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const TS_BATCH_02: TsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 06. TS Arrays
  // ────────────────────────────────────────────────────────────
  {
    slug: 'arrays',
    groupKey: 'ts-basics',
    sortOrder: 6,
    titleBn: 'TS অ্যারে (Arrays)',
    titleEn: 'TS Arrays',
    contentBn: `**TypeScript অ্যারে** দিয়ে একই টাইপের অনেকগুলো মান একসাথে নিরাপদভাবে রাখা যায়—যেমন নামের তালিকা \`string[]\` বা দামের তালিকা \`number[]\`। ভুল করে সংখ্যার তালিকায় স্ট্রিং ঢোকাতে গেলেই কম্পাইলার সাথে সাথে আটকে দেয়।

## অ্যারে টাইপ লেখার ২টি উপায়

\`\`\`ts
const friends: string[] = ["রাকিব", "সাদিয়া", "মিতু"];
const scores: Array<number> = [88, 92, 75];

friends.push("তানভীর");  // ✅ ঠিক আছে
// friends.push(100);    // ❌ Error: Argument of type 'number' is not assignable to 'string'
\`\`\`

দুটো উপায়ই এক কাজ করে, তবে বাস্তব প্রজেক্টে \`string[]\` লেখা বেশি সহজ ও ক্লিন।

## \`readonly\` দিয়ে অ্যারে পরিবর্তন বন্ধ করা

কোনো তালিকা যেন ভুলে \`push\` বা \`pop\` করে বদলে না যায়, তার জন্য সামনে \`readonly\` বসিয়ে দাও:

\`\`\`ts
const days: readonly string[] = ["Sat", "Sun", "Mon"];
// days.push("Tue"); // ❌ Error: Property 'push' does not exist on type 'readonly string[]'
\`\`\`

## লাইভ রানটাইম প্র্যাকটিস (TryIt)

নিচের JS কোডে নতুন খাবার যোগ করে বা দাম বদলে **Run** চাপো:

\`\`\`js
const menu = ["সিঙ্গারা", "সমুচা", "চা"];
const prices = [10, 15, 12];

menu.push("কেক");
prices.push(30);

const total = prices.reduce((sum, p) => sum + p, 0);
console.log("আইটেম:", menu.join(", "));
console.log("মোট বিল:", total, "টাকা");
\`\`\`

## ইনফারেন্স ও সাধারণ ভুল

| কোড | TypeScript কী টাইপ ধরবে |
| :--- | :--- |
| \`const ids = [1, 2, 3]\` | \`number[]\` |
| \`const tags = ["js", "ts"]\` | \`string[]\` |
| \`const empty = []\` | ⚠️ খুব ঢিলেঢালা (তাই ফাঁকা অ্যারেতে টাইপ লিখো: \`const empty: string[] = []\`) |

[[warn]]
ফাঁকা অ্যারে \`const cart = []\` লিখলে কখনো কখনো টাইপ অস্পষ্ট হয়ে যায়। শুরুতে ফাঁকা অ্যারে বানালে সব সময় টাইপ বলে দাও—যেমন \`const cart: string[] = []\`।
[[/warn]]

[[tip]]
অ্যারে থেকে কোনো আইটেম \`.map()\` বা \`.filter()\` করলে নতুন অ্যারের টাইপ TypeScript নিজেই সঠিকভাবে বের করে নেয়—আলাদা করে লিখতে হয় না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**TypeScript arrays** lock every element in a list to a predictable type, so a cart of \`number\` prices cannot suddenly end up holding \`"free"\`.

## Two syntaxes for typed arrays

\`\`\`ts
const friends: string[] = ["Rafi", "Nadia", "Tariq"];
const scores: Array<number> = [88, 92, 75];

friends.push("Mim");  // ✅ OK
// friends.push(100); // ❌ Argument of type 'number' is not assignable to parameter of type 'string'
\`\`\`

Both syntaxes compile identically, though \`string[]\` is the shorter convention used in almost every modern codebase.

## Lock arrays with \`readonly\`

Prefixing an array type with \`readonly\` prevents accidental mutations like \`.push()\` or \`.pop()\`:

\`\`\`ts
const weekdays: readonly string[] = ["Mon", "Tue", "Wed"];
// weekdays.push("Thu"); // ❌ Property 'push' does not exist on type 'readonly string[]'
\`\`\`

## Try the compiled array code live

Hit **Run** after adding an extra snack or changing a price:

\`\`\`js
const menu = ["Bagel", "Croissant", "Coffee"];
const prices = [4, 5, 3];

menu.push("Muffin");
prices.push(4);

const total = prices.reduce((sum, p) => sum + p, 0);
console.log("Order:", menu.join(", "));
console.log("Total: $" + total);
\`\`\`

## Quick inference guide

| Declaration | Inferred Type |
| :--- | :--- |
| \`const ids = [1, 2, 3]\` | \`number[]\` |
| \`const tags = ["js", "ts"]\` | \`string[]\` |
| \`const empty = []\` | ⚠️ Always annotate empty arrays: \`const empty: string[] = []\` |

[[warn]]
Never leave an empty array untyped if you plan to push items into it later. Write \`const items: string[] = []\` so TypeScript enforces what belongs inside.
[[/warn]]

[[tip]]
Methods like \`.map()\`, \`.filter()\`, and \`.reduce()\` automatically carry the right types forward—you rarely need extra annotations inside callbacks.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন কোডটি অ্যারেতে push বা pop করা কম্পাইল টাইমে আটকে দেয়?',
        questionEn: 'Which syntax prevents calling .push() or .pop() on a TypeScript array?',
        explanationBn:
          'readonly string[] ব্যবহার করলে অ্যারেটি শুধু পড়া যাবে, সরাসরি পরিবর্তন করা যাবে না।',
        explanationEn:
          'Marking an array type as readonly removes mutating methods like push and pop at compile time.',
        options: [
          {
            textBn: 'const items: readonly string[] = ["a", "b"];',
            textEn: 'const items: readonly string[] = ["a", "b"];',
            isCorrect: true,
          },
          {
            textBn: 'const items: string[] = ["a", "b"];',
            textEn: 'const items: string[] = ["a", "b"];',
            isCorrect: false,
          },
          {
            textBn: 'const items: static string[] = ["a", "b"];',
            textEn: 'const items: static string[] = ["a", "b"];',
            isCorrect: false,
          },
          {
            textBn: 'let items: Array<string> = ["a", "b"];',
            textEn: 'let items: Array<string> = ["a", "b"];',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ফাঁকা স্ট্রিং অ্যারে ডিক্লেয়ার করার সবচেয়ে ভালো উপায় কোনটি?',
        questionEn: 'What is the cleanest way to declare an empty array that will hold strings?',
        explanationBn:
          'ফাঁকা অ্যারেতে স্পষ্টভাবে string[] টাইপ লিখে দিলে পরে ভুল করে সংখ্যা বা boolean push করলে সাথে সাথে ধরা পড়বে।',
        explanationEn:
          'Annotating const tags: string[] = [] ensures only strings can be pushed later.',
        options: [
          {
            textBn: 'const tags = [];',
            textEn: 'const tags = [];',
            isCorrect: false,
          },
          {
            textBn: 'const tags: string[] = [];',
            textEn: 'const tags: string[] = [];',
            isCorrect: true,
          },
          {
            textBn: 'const tags: String = [];',
            textEn: 'const tags: String = [];',
            isCorrect: false,
          },
          {
            textBn: 'const tags: any = [];',
            textEn: 'const tags: any = [];',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 07. TS Tuples
  // ────────────────────────────────────────────────────────────
  {
    slug: 'tuples',
    groupKey: 'ts-basics',
    sortOrder: 7,
    titleBn: 'TS টাপল (Tuples)',
    titleEn: 'TS Tuples',
    contentBn: `**Tuple (টাপল)** হলো নির্দিষ্ট দৈর্ঘ্যের এমন একটি অ্যারে যেখানে **প্রতিটি পজিশনের টাইপ আগে থেকেই ঠিক করা থাকে**। ধরো, ঢাকার লোকেশন লিখছ \`[latitude, longitude]\` বা React-এর \`[count, setCount]\`—ঠিক এমন ফিক্সড জোড়া ডেটার জন্য টাপল পারফেক্ট!

## সাধারণ টাপল ও Named টাপল

\`\`\`ts
// সাধারণ টাপল: প্রথমে number, তারপর string
let student: [number, string] = [101, "আরিফ"];
// student = ["আরিফ", 101]; // ❌ Error: অর্ডার উল্টে গেছে!

// Named টাপল: পড়তে আরও সহজ
type GeoPoint = readonly [lat: number, lng: number];
const dhaka: GeoPoint = [23.8103, 90.4125];
\`\`\`

## টাপল ডিস্ট্রাকচারিং

\`\`\`ts
const [id, studentName] = student;
// id হলো number, studentName হলো string
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

টাপল রানটাইমে সাধারণ JavaScript অ্যারে হিসেবেই চলে। নিচে মান বদলে **Run** চাপো:

\`\`\`js
const product = ["Notebook", 180, true];
const [itemName, price, inStock] = product;

console.log(itemName, "| দাম:", price, "টাকা | স্টকে:", inStock);
\`\`\`

[[warn]]
\`readonly\` ছাড়া টাপলে \`student.push("extra")\` লিখলে TypeScript সব সময় বাধা দেয় না—এটা একটা পুরোনো চমক! তাই টাপল পরিবর্তন না করতে হলে সব সময় **\`readonly [ ... ]\`** ব্যবহার করো।
[[/warn]]

[[tip]]
যদি ৩–৪টার বেশি মান একসাথে রাখতে হয়, তখন টাপলের বদলে **object** ব্যবহার করা অনেক বেশি পরিষ্কার—কারণ \`user.email\` পড়া \`user[3]\`-এর চেয়ে শতগুণ সহজ!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **tuple** is a fixed-length array where **every index has its own exact type and position**. Think of coordinates \`[lat, lng]\`, RGB channels \`[r, g, b]\`, or React's \`[state, setState]\`.

## Basic and named tuples

\`\`\`ts
// Basic tuple: number first, string second
let student: [number, string] = [101, "Arif"];
// student = ["Arif", 101]; // ❌ Wrong order!

// Named readonly tuple (much easier to read on hover)
type GeoPoint = readonly [lat: number, lng: number];
const dhaka: GeoPoint = [23.8103, 90.4125];
\`\`\`

## Destructuring stays fully typed

\`\`\`ts
const [id, studentName] = student;
// id is number, studentName is string
\`\`\`

## Run the JavaScript output live

At runtime a tuple is just a regular array. Hit **Run** below to test destructuring:

\`\`\`js
const product = ["Notebook", 12, true];
const [itemName, price, inStock] = product;

console.log(itemName, "| Price: $" + price, "| In stock:", inStock);
\`\`\`

[[warn]]
Here is a classic TypeScript quirk: calling \`.push()\` on a mutable tuple is allowed in many cases! Adding \`readonly\` in front of the tuple stops extra elements from sneaking in.
[[/warn]]

[[tip]]
If a record has more than two or three fields, use an **object** instead of a tuple—\`user.email\` beats guessing what \`user[3]\` means every time.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'let pair: [string, number] = [10, "hi"]; — এখানে এরর কেন আসবে?',
        questionEn: 'Why does let pair: [string, number] = [10, "hi"]; fail type-checking?',
        explanationBn:
          'টাপলে প্রতিটি পজিশনের টাইপ নির্দিষ্ট থাকে। প্রথম উপাদান string এবং দ্বিতীয়টি number হতে হবে।',
        explanationEn:
          'Tuples enforce both type and position: index 0 must be a string and index 1 must be a number.',
        options: [
          {
            textBn: 'উপাদানের অর্ডার উল্টে গেছে (প্রথমে string, পরে number হওয়া উচিত)',
            textEn: 'The element order is swapped (expected string then number)',
            isCorrect: true,
          },
          {
            textBn: 'টাপলে কখনো string রাখা যায় না',
            textEn: 'Tuples cannot hold strings',
            isCorrect: false,
          },
          {
            textBn: 'টাপলে কমপক্ষে ৩টি মান লাগে',
            textEn: 'Tuples require at least three values',
            isCorrect: false,
          },
          {
            textBn: 'let দিয়ে টাপল লেখা যায় না',
            textEn: 'Tuples cannot be declared with let',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'টাপলে ভুল করে .push() দিয়ে বাড়তি মান যোগ হওয়া আটকাতে কী লিখবে?',
        questionEn: 'How do you stop accidental .push() calls on a TypeScript tuple?',
        explanationBn:
          'readonly [number, number] লিখলে টাপলটি অপরিবর্তনীয় হয়ে যায় এবং .push() কম্পাইল এরর দেয়।',
        explanationEn:
          'Adding the readonly modifier locks the tuple length and removes mutating methods like .push().',
        options: [
          {
            textBn: 'readonly [number, number]',
            textEn: 'readonly [number, number]',
            isCorrect: true,
          },
          {
            textBn: 'fixed [number, number]',
            textEn: 'fixed [number, number]',
            isCorrect: false,
          },
          {
            textBn: 'locked [number, number]',
            textEn: 'locked [number, number]',
            isCorrect: false,
          },
          {
            textBn: 'static [number, number]',
            textEn: 'static [number, number]',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 08. TS Object Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'object-types',
    groupKey: 'ts-basics',
    sortOrder: 8,
    titleBn: 'TS অবজেক্ট টাইপস (Object Types)',
    titleEn: 'TS Object Types',
    contentBn: `রিয়েল প্রজেক্টে আমরা বেশিরভাগ সময় ইউজার, প্রোডাক্ট বা অর্ডারের মতো **object** নিয়ে কাজ করি। TypeScript-এ প্রতিটি প্রপার্টির নাম ও টাইপ লিখে দিলে বানান ভুল (\`usr.nmae\`) বা মিসিং ফিল্ডের ঝামেলা একদমই থাকে না।

## ইনলাইন অবজেক্ট, Optional (\`?\`) ও \`readonly\`

\`\`\`ts
const user: {
  readonly id: number;
  name: string;
  phone?: string; // optional — না দিলেও চলবে
} = {
  id: 1,
  name: "সুমাইয়া",
};

user.name = "সুমাইয়া আক্তার"; // ✅ ঠিক আছে
// user.id = 2;              // ❌ Error: Cannot assign to 'id' because it is read-only
\`\`\`

## ডাইনামিক key-এর জন্য Index Signature

কখনো কখনো key-এর নাম আগে থেকে জানা থাকে না—যেমন শহরের তাপমাত্রা বা পণ্যের স্টক ম্যাপ:

\`\`\`ts
const stockByItem: { [item: string]: number } = {
  notebook: 25,
  pen: 120,
};
stockByItem["marker"] = 40; // ✅ ঠিক আছে
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

optional প্রপার্টি চেক করে সুন্দরভাবে মেসেজ প্রিন্ট করার উদাহরণটি **Run** করে দেখো:

\`\`\`js
const user = { id: 1, name: "সুমাইয়া" };

function showContact(u) {
  const phoneText = u.phone ? u.phone : "ফোন নম্বর দেওয়া নেই";
  console.log("#" + u.id + " " + u.name + " → " + phoneText);
}

showContact(user);
showContact({ id: 2, name: "রাফি", phone: "01700-000000" });
\`\`\`

[[warn]]
অবজেক্ট টাইপ হিসেবে শুধু \`object\` বা \`{}\` লেখা এড়িয়ে চলো—এগুলোতে নির্দিষ্ট প্রপার্টিগুলোর নাম থাকে না, ফলে অটোকমপ্লিট ও টাইপ সেফটি হারায়। সব সময় আসল প্রপার্টিগুলো উল্লেখ করো।
[[/warn]]

[[tip]]
একই অবজেক্টের কাঠামো একাধিক জায়গায় লাগলে বারবার ইনলাইনে না লিখে পরের লেসনের **\`type\`** বা **\`interface\`** ব্যবহার করবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Most real app data lives in **objects**—users, invoices, products, settings. Typing an object's properties stops typo bugs like \`user.emial\` and missing-field crashes dead in their tracks.

## Inline shapes, optional \`?\`, and \`readonly\`

\`\`\`ts
const user: {
  readonly id: number;
  name: string;
  phone?: string; // optional property
} = {
  id: 1,
  name: "Maya",
};

user.name = "Maya Rahman"; // ✅ Allowed
// user.id = 2;            // ❌ Cannot assign to 'id' because it is a read-only property
\`\`\`

## Index signatures for dynamic keys

When you don't know every key name ahead of time—like inventory counts keyed by item name—use an index signature:

\`\`\`ts
const stock: { [item: string]: number } = {
  notebook: 25,
  pen: 120,
};
stock["marker"] = 40; // ✅ Allowed
\`\`\`

## Run the runtime example live

Hit **Run** to see optional property handling in action:

\`\`\`js
const user = { id: 1, name: "Maya" };

function showContact(u) {
  const phoneText = u.phone ? u.phone : "No phone saved";
  console.log("#" + u.id + " " + u.name + " → " + phoneText);
}

showContact(user);
showContact({ id: 2, name: "Rafi", phone: "+1-555-0102" });
\`\`\`

[[warn]]
Avoid vague types like \`object\` or \`{}\`—they throw away property autocomplete and let wrong shapes pass through. Spell out the real fields whenever you can.
[[/warn]]

[[tip]]
If you reuse the same object shape in more than one place, promote it to a named \`type\` or \`interface\` (covered in Lesson 10).
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'অবজেক্ট টাইপে phone?: string এর প্রশ্নবোধক চিহ্ন (?) কী বোঝায়?',
        questionEn: 'What does the question mark mean in phone?: string on a TypeScript object type?',
        explanationBn:
          'প্রশ্নবোধক চিহ্ন মানে প্রপার্টিটি optional—অবজেক্টে এটি থাকলেও string হতে হবে, আর না থাকলেও কোনো এরর হবে না।',
        explanationEn:
          'The ? marks the property as optional: it can be omitted, or provided as a string (or undefined).',
        options: [
          {
            textBn: 'প্রপার্টিটি optional — না দিলেও চলবে',
            textEn: 'The property is optional and may be omitted',
            isCorrect: true,
          },
          {
            textBn: 'প্রপার্টিটি সব সময় null হতে হবে',
            textEn: 'The property must always be null',
            isCorrect: false,
          },
          {
            textBn: 'প্রপার্টিটি private হয়ে যাবে',
            textEn: 'The property becomes private',
            isCorrect: false,
          },
          {
            textBn: 'প্রপার্টিটি কেবল number নেবে',
            textEn: 'The property only accepts numbers',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কখন Index Signature ({ [key: string]: number }) ব্যবহার করা হয়?',
        questionEn: 'When should you use an index signature like { [key: string]: number }?',
        explanationBn:
          'যখন অবজেক্টের key-এর নামগুলো আগে থেকে নির্দিষ্ট নয় কিন্তু সব value-র টাইপ জানা থাকে (যেমন stock map)।',
        explanationEn:
          'Use an index signature when property names are dynamic, but every value shares a known type.',
        options: [
          {
            textBn: 'যখন key-এর নাম আগে থেকে ঠিক নেই কিন্তু প্রতিটি value-র টাইপ একই',
            textEn: 'When keys are dynamic and all values share the same type',
            isCorrect: true,
          },
          {
            textBn: 'যখন কোনো অবজেক্টেই কোনো মান রাখা যাবে না',
            textEn: 'When the object must stay permanently empty',
            isCorrect: false,
          },
          {
            textBn: 'যখন শুধু অ্যারের দৈর্ঘ্য মাপতে হয়',
            textEn: 'When measuring an array length',
            isCorrect: false,
          },
          {
            textBn: 'যখন ফাংশনকে async করতে হয়',
            textEn: 'When turning a function into an async function',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 09. TS Enums
  // ────────────────────────────────────────────────────────────
  {
    slug: 'enums',
    groupKey: 'ts-basics',
    sortOrder: 9,
    titleBn: 'TS এনাম (Enums ও as const)',
    titleEn: 'TS Enums',
    contentBn: `**Enum** দিয়ে কিছু নির্দিষ্ট, নাম দেওয়া কনস্ট্যান্ট মান একসাথে গ্রুপ করা হয়—যেমন অর্ডারের স্ট্যাটাস (\`Pending\`, \`Shipped\`, \`Delivered\`) বা ইউজারের রোল। এতে বানান ভুল যেমন \`"shiped"\` আর কখনো চুপচাপ ঢুকতে পারবে না।

## String Enum বনাম Numeric Enum

\`\`\`ts
// String Enum — ডিবাগ করতে ও লগ পড়তে সবচেয়ে পরিষ্কার
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

let status: OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped; // ✅
// status = "SHIPED";         // ❌ Error!
\`\`\`

মান না দিলে TypeScript ডিফল্টভাবে \`0, 1, 2...\` বসিয়ে দেয় (Numeric Enum), তবে লগে সংখ্যা দেখে বোঝা কঠিন—তাই String Enum বেশি ভালো।

## আধুনিক বিকল্প: \`as const\` (আজকাল সবচেয়ে জনপ্রিয়!)

আধুনিক React ও Next.js প্রজেক্টে অনেকে \`enum\`-এর বদলে সাধারণ অবজেক্টের শেষে **\`as const\`** লেখে—কারণ এটা কম্পাইল করলে অতিরিক্ত JavaScript কোড তৈরি করে না:

\`\`\`ts
const Role = {
  Admin: "admin",
  Student: "student",
} as const;

type Role = (typeof Role)[keyof typeof Role]; // "admin" | "student"
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

নিচের JS কোডে অর্ডার স্ট্যাটাস বদলে **Run** করে দেখো:

\`\`\`js
const OrderStatus = {
  Pending: "PENDING",
  Shipped: "SHIPPED",
  Delivered: "DELIVERED",
};

function statusLabel(status) {
  if (status === OrderStatus.Pending) return "অপেক্ষমান";
  if (status === OrderStatus.Shipped) return "পথে আছে";
  return "পৌঁছে গেছে!";
}

console.log(statusLabel(OrderStatus.Pending));
console.log(statusLabel(OrderStatus.Delivered));
\`\`\`

[[note]]
নতুন প্রজেক্টে \`enum\` বুঝতে জানা জরুরি (পুরোনো ও বড় অনেক কোডবেসে এটি থাকে), তবে হালকা ও আধুনিক JS-বান্ধব কোডের জন্য \`as const\` অবজেক্ট বা ইউনিয়ন টাইপ (\`'pending' | 'shipped'\`) প্রায়ই বেশি ভালো।
[[/note]]

[[tip]]
কখনোই সংখ্যা-ভিত্তিক \`enum\`-এ API ডেটা ম্যাপ করো না—মাঝখানে নতুন আইটেম ঢোকালে আগের সব সংখ্যা সরে গিয়ে বাগ তৈরি হতে পারে। সব সময় স্পষ্ট string মান রাখো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `An **enum** groups a fixed set of named constants—like order statuses or user roles—so a typo like \`"shiped"\` becomes an instant compiler error instead of a silent bug.

## String enums vs. numeric enums

\`\`\`ts
// String enums are clear in logs and API payloads
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

let status: OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped; // ✅
// status = "SHIPED";         // ❌ Type error
\`\`\`

If you omit values, TypeScript numbers members \`0, 1, 2...\`, which looks cryptic in console logs and database rows. String values stay readable everywhere.

## The modern favorite: \`as const\` objects

Many modern TypeScript teams prefer a plain object with **\`as const\`** over \`enum\`, because it emits zero extra runtime wrapper code and plays smoothly with standard JavaScript:

\`\`\`ts
const Role = {
  Admin: "admin",
  Student: "student",
} as const;

type Role = (typeof Role)[keyof typeof Role]; // "admin" | "student"
\`\`\`

## Try the runtime behavior live

Hit **Run** and swap \`OrderStatus.Pending\` for \`OrderStatus.Shipped\`:

\`\`\`js
const OrderStatus = {
  Pending: "PENDING",
  Shipped: "SHIPPED",
  Delivered: "DELIVERED",
};

function statusLabel(status) {
  if (status === OrderStatus.Pending) return "Waiting for pickup";
  if (status === OrderStatus.Shipped) return "On the way";
  return "Delivered!";
}

console.log(statusLabel(OrderStatus.Pending));
console.log(statusLabel(OrderStatus.Delivered));
\`\`\`

[[note]]
Learn \`enum\` because you will see it often in existing codebases—and keep \`as const\` or string literal unions in your pocket for clean, zero-overhead modern apps.
[[/note]]

[[tip]]
Avoid auto-numbered enums for database or API values. Inserting one item in the middle shifts every number below it!
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Numeric Enum-এর তুলনায় String Enum কেন বেশি পছন্দ করা হয়?',
        questionEn: 'Why are string enums generally preferred over numeric enums?',
        explanationBn:
          'লগ বা API রেসপন্সে "PENDING"-এর মতো স্পষ্ট টেক্সট পড়া সহজ এবং মাঝখানে নতুন মান যোগ করলে আগের মানগুলো সরে যায় না।',
        explanationEn:
          'String values stay readable in logs/APIs and do not shift silently if you insert a new member later.',
        options: [
          {
            textBn: 'লগ ও ডেটাবেসে পড়া সহজ এবং নতুন মান যোগে পুরোনো মান সরে যায় না',
            textEn: 'They are readable in logs and will not shift values when new members are added',
            isCorrect: true,
          },
          {
            textBn: 'String Enum ব্রাউজারে CSS যোগ করে',
            textEn: 'String enums automatically style HTML',
            isCorrect: false,
          },
          {
            textBn: 'Numeric Enum-এ মাত্র ২টি মান রাখা যায়',
            textEn: 'Numeric enums only allow two values',
            isCorrect: false,
          },
          {
            textBn: 'String Enum ইন্টারনেট ছাড়া চলে না',
            textEn: 'String enums require an internet connection',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'আধুনিক TypeScript-এ enum-এর হালকা বিকল্প হিসেবে কোনটি সবচেয়ে জনপ্রিয়?',
        questionEn: 'What lightweight modern alternative to enum emits no extra wrapper code?',
        explanationBn:
          'সাধারণ object-এর শেষে as const ব্যবহার করলে সেটি read-only ও exact literal টাইপ দেয় এবং রানটাইমে কোনো বাড়তি enum কোড তৈরি করে না।',
        explanationEn:
          'An object marked with as const gives exact readonly literal types while staying plain JavaScript at runtime.',
        options: [
          {
            textBn: 'as const অবজেক্ট (বা string literal union)',
            textEn: 'An as const object (or string literal union)',
            isCorrect: true,
          },
          {
            textBn: 'global var অ্যারে',
            textEn: 'A global var array',
            isCorrect: false,
          },
          {
            textBn: 'HTML data-enum অ্যাট্রিবিউট',
            textEn: 'An HTML data-enum attribute',
            isCorrect: false,
          },
          {
            textBn: 'JSON.parse(null)',
            textEn: 'JSON.parse(null)',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 10. TS Aliases & Interfaces
  // ────────────────────────────────────────────────────────────
  {
    slug: 'aliases-interfaces',
    groupKey: 'ts-basics',
    sortOrder: 10,
    titleBn: 'TS টাইপ অ্যালিয়াস ও ইন্টারফেস',
    titleEn: 'TS Aliases & Interfaces',
    contentBn: `একই অবজেক্টের কাঠামো বা জটিল টাইপ বারবার ইনলাইনে লিখলে কোড এলোমেলো হয়ে যায়। TypeScript-এ নাম দিয়ে সেই টাইপগুলো পুনর্ব্যবহার করার দুটি দারুণ উপায় আছে—**\`type\` alias** এবং **\`interface\`**।

## \`interface\` — অবজেক্টের ব্লুপ্রিন্ট ও \`extends\`

\`\`\`ts
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

const boss: Admin = {
  id: 1,
  name: "সাদিয়া",
  permissions: ["edit", "delete"],
};
\`\`\`

## \`type\` — যেকোনো টাইপের নাম (প্রিমিটিভ, ইউনিয়ন, অবজেক্ট)

\`\`\`ts
type ID = string | number;
type Course = {
  id: ID;
  title: string;
  price: number;
};

const tsCourse: Course = { id: "ts-01", title: "TypeScript", price: 0 };
\`\`\`

## \`type\` বনাম \`interface\` — কোনটা কখন ব্যবহার করবে?

| পরিস্থিতি | কোনটা নেবে |
| :--- | :--- |
| ইউনিয়ন (\`string \\| number\`), টাপল বা ফাংশন শর্টহ্যান্ড | **\`type\`** (একমাত্র উপায়) |
| অবজেক্ট শেপ ও ক্লাসের চুক্তি (\`implements\`) | **\`interface\`** বা \`type\` |
| লাইব্রেরি বা পাবলিক API-এর অবজেক্ট যেটা পরে extend হতে পারে | **\`interface\`** |

## লাইভ রানটাইম উদাহরণ (TryIt)

রানটাইমে \`type\` ও \`interface\` দুটোই সম্পূর্ণ মুছে যায়। নিচে সাধারণ JS অবজেক্ট নিয়ে **Run** চাপো:

\`\`\`js
const boss = {
  id: 1,
  name: "সাদিয়া",
  permissions: ["edit", "delete"],
};

console.log(boss.name, "এর অনুমতি:", boss.permissions.join(", "));
\`\`\`

[[tip]]
শুরুতে বেশি ভাববে না: নিজের অ্যাপে একটাই নিয়ম ফলো করো—যেমন অবজেক্টের জন্য \`interface\`, আর ইউনিয়ন/টাপলের জন্য \`type\`। পুরো প্রজেক্টে ধারাবাহিক থাকলেই কোড ক্লিন থাকবে!
[[/tip]]

[[warn]]
একই নামে দুটি \`interface\` লিখলে TypeScript সেগুলোকে নীরবে **merge** (একসাথে জুড়ে) দেয়! এটা ভুলে ঘটলে বিভ্রান্তিকর এরর তৈরি করে—কিন্তু \`type\` হলে সাথে সাথে duplicate এরর জানিয়ে দেয়।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Repeating inline object types across five files gets messy fast. TypeScript gives you two clean tools to name and reuse shapes: **\`type\` aliases** and **\`interface\`**.

## \`interface\` for object blueprints and \`extends\`

\`\`\`ts
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

const boss: Admin = {
  id: 1,
  name: "Nadia",
  permissions: ["edit", "delete"],
};
\`\`\`

## \`type\` for objects, unions, tuples, and more

\`\`\`ts
type ID = string | number;
type Course = {
  id: ID;
  title: string;
  price: number;
};

const tsCourse: Course = { id: "ts-01", title: "TypeScript", price: 0 };
\`\`\`

## \`type\` vs. \`interface\` — quick rule of thumb

| Use case | Best fit |
| :--- | :--- |
| Unions (\`string \\| number\`), tuples, mapped types | **\`type\`** (interfaces cannot do this) |
| Object contracts and \`class ... implements\` | **\`interface\`** or \`type\` |
| Public library shapes users may extend | **\`interface\`** |

## Try the runtime result live

Both \`type\` and \`interface\` vanish after compilation. Hit **Run** below:

\`\`\`js
const boss = {
  id: 1,
  name: "Nadia",
  permissions: ["edit", "delete"],
};

console.log(boss.name, "permissions:", boss.permissions.join(", "));
\`\`\`

[[tip]]
Pick one simple convention and stick with it across a repo—for example, \`interface\` for object models and \`type\` for unions, tuples, and utility combinations.
[[/tip]]

[[warn]]
Declaring two \`interface\` blocks with the exact same name silently **merges** them in TypeScript. If you want an immediate duplicate-name error, use \`type\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'string | number-এর মতো Union টাইপ লিখতে কোনটি ব্যবহার করা যায়?',
        questionEn: 'Which keyword can define a union type like string | number?',
        explanationBn:
          'interface শুধু অবজেক্ট শেপের জন্য। ইউনিয়ন বা প্রিমিটিভ অ্যালিয়াস তৈরি করতে type ব্যবহার করতে হয়।',
        explanationEn:
          'Only type aliases can describe unions, primitives, or tuples directly.',
        options: [
          {
            textBn: 'type',
            textEn: 'type',
            isCorrect: true,
          },
          {
            textBn: 'interface',
            textEn: 'interface',
            isCorrect: false,
          },
          {
            textBn: 'enum',
            textEn: 'enum',
            isCorrect: false,
          },
          {
            textBn: 'extends',
            textEn: 'extends',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই ফাইলে একই নামে দুটি interface লিখলে TypeScript কী করে?',
        questionEn: 'What does TypeScript do if you declare two interfaces with the exact same name?',
        explanationBn:
          'Declaration Merging-এর কারণে একই নামের interface-গুলো একসাথে জুড়ে যায়; কিন্তু type হলে duplicate error দেখায়।',
        explanationEn:
          'TypeScript merges identically named interfaces together (declaration merging), whereas duplicate type aliases error.',
        options: [
          {
            textBn: 'দুটোকে একসাথে merge করে ফেলে',
            textEn: 'It merges both declarations together',
            isCorrect: true,
          },
          {
            textBn: 'প্রথমটি মুছে দ্বিতীয়টি রাখে',
            textEn: 'It deletes the first and keeps the second',
            isCorrect: false,
          },
          {
            textBn: 'স্বয়ংক্রিয়ভাবে ফাইল মুছে ফেলে',
            textEn: 'It deletes the source file',
            isCorrect: false,
          },
          {
            textBn: 'সব প্রপার্টিকে any বানিয়ে দেয়',
            textEn: 'It turns every property into any',
            isCorrect: false,
          },
        ],
      },
    ],
  },
]
