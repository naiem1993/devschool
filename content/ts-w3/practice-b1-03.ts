import type { TsPracticeDef } from './types'

/**
 * Tailored Exercises & Code Challenges for TypeScript Batches 1–3.
 * Batch 1 covered here: introduction, get-started, simple-types, special-types.
 * (`home` is a single-page intro chapter.)
 */
export const TS_PRACTICE_B1_03: Record<string, TsPracticeDef> = {
  introduction: {
    shortTitleBn: 'পরিচিতি',
    shortTitleEn: 'Introduction',
    exercise: {
      promptBn:
        'একটি বিলের ডিসকাউন্ট ফাংশন দেখো যেখানে ভুল করে সংখ্যার জায়গায় স্ট্রিং চলে গেছে। আগে লাইভ রানটাইম বাগটা দেখো, তারপর TypeScript-এ নিরাপদ ভার্সনটা মিলিয়ে নাও।',
      promptEn:
        'Inspect a discount helper where a string slips in where a number belongs. Run the JS snippet to see the quiet bug, then compare the typed TypeScript fix.',
      tsExample: `function applyDiscount(price: number, discount: number): number {
  return price - discount;
}

console.log(applyDiscount(1000, 150)); // 850`,
      starterCode: `function applyDiscount(price, discount) {
  return price - discount;
}

console.log("সঠিক:", applyDiscount(1000, 150));
console.log("ভুল ইনপুট:", applyDiscount(1000, "150টাকা"));`,
      solutionCode: `function applyDiscount(price: number, discount: number): number {
  if (discount < 0) return price;
  return price - discount;
}

console.log(applyDiscount(1000, 150)); // 850
// applyDiscount(1000, "150টাকা");     // ❌ Compile-time error`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'applyDiscount(1000, "150") — JavaScript-এ এটা NaN না দিলেও কোন ধরনের ঝুঁকি তৈরি করে?',
          questionEn: 'Why is passing "150" to applyDiscount(price, discount) risky in plain JavaScript?',
          explanationBn:
            'JavaScript স্ট্রিংকে জোর করে সংখ্যায় রূপান্তর করতে চেষ্টা করে; ফলে "150টাকা"-র মতো ইনপুট এলেই চুপচাপ NaN তৈরি হয়। TypeScript শুরুতেই এটা থামিয়ে দেয়।',
          explanationEn:
            'JavaScript relies on implicit coercion; the moment text like "150usd" slips in, the math silently turns into NaN.',
          options: [
            {
              textBn: 'অন্য ফরম্যাটের স্ট্রিং এলেই চুপচাপ NaN তৈরি হয়',
              textEn: 'Non-numeric strings silently produce NaN at runtime',
              isCorrect: true,
            },
            {
              textBn: 'কম্পিউটার অটো রিস্টার্ট হয়ে যায়',
              textEn: 'It forces a system reboot',
              isCorrect: false,
            },
            {
              textBn: 'ফাইলের CSS মুছে যায়',
              textEn: 'It deletes CSS files',
              isCorrect: false,
            },
            {
              textBn: 'কোনো ঝুঁকি নেই, সব স্ট্রিংই সংখ্যা',
              textEn: 'No risk at all because all strings are numbers',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সাধারণ JavaScript বিল-হিসাবের ফাংশনকে নিরাপদ TypeScript-এ রূপান্তর করো যাতে ভুল টাইপ ঢুকলেই কম্পাইলার সাথে সাথে ধরে ফেলে।',
      briefEn:
        'Convert a plain JavaScript invoice helper into strict TypeScript so mismatched argument types fail during compilation.',
      tasksBn: [
        '`price`, `quantity` এবং `deliveryFee` প্যারামিটারে `number` টাইপ যোগ করো।',
        'রিটার্ন টাইপ স্পষ্টভাবে `: number` লিখো।',
        'ভুলভাবে `"500"` স্ট্রিং পাস করলে যেন TypeScript error দেখায় তা যাচাই করো।',
      ],
      tasksEn: [
        'Annotate `price`, `quantity`, and `deliveryFee` as `number`.',
        'Explicitly annotate the return type as `: number`.',
        'Verify that passing `"500"` as a string triggers a compiler error.',
      ],
      starterCode: `// নিচের JS ফাংশনটি TypeScript-এ টাইপসহ লিখো
function calculateBill(price, quantity, deliveryFee) {
  return price * quantity + deliveryFee;
}

console.log(calculateBill(250, 2, 60));`,
      solutionCode: `function calculateBill(
  price: number,
  quantity: number,
  deliveryFee: number
): number {
  return price * quantity + deliveryFee;
}

console.log(calculateBill(250, 2, 60)); // 560
// calculateBill("250", 2, 60);         // ❌ Error: string is not assignable to number`,
      hintBn: 'প্যারামিটারের নামের পরে কোলন (`: number`) এবং বন্ধনীর শেষে রিটার্ন টাইপ লিখলেই কাজ হবে।',
      hintEn: 'Place `: number` after each parameter name and after the closing parenthesis.',
    },
  },

  'get-started': {
    shortTitleBn: 'শুরু করা',
    shortTitleEn: 'Get Started',
    exercise: {
      promptBn:
        'ধরো তুমি `tsconfig.json` বানিয়েছ এবং `src/app.ts` কম্পাইল করে `dist/app.js` চালাচ্ছ। নিচের রানটাইম আউটপুটটা চালিয়ে ভেরিফাই করো।',
      promptEn:
        'Imagine you initialized `tsconfig.json` and compiled `src/app.ts` to `dist/app.js`. Run the compiled JS output below to verify it works.',
      tsExample: `const appName: string = "DevSchool TS";
const version: number = 1;
console.log(\`\${appName} v\${version} ready!\`);`,
      starterCode: `const appName = "DevSchool TS";
const version = 1;
console.log(appName + " v" + version + " ready!");`,
      solutionCode: `// tsconfig.json
// {
//   "compilerOptions": {
//     "target": "ES2022",
//     "outDir": "./dist",
//     "rootDir": "./src",
//     "strict": true
//   }
// }

const appName: string = "DevSchool TS";
const version: number = 1;
console.log(\`\${appName} v\${version} ready!\`);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কম্পাইল হওয়া JavaScript ফাইলগুলো আলাদা dist ফোল্ডারে রাখতে tsconfig.json-এ কোন অপশন লাগে?',
          questionEn: 'Which tsconfig.json option sends compiled JS files into a dist folder?',
          explanationBn:
            'outDir অপশনে ফোল্ডারের নাম (যেমন "./dist") দিলে tsc সব কম্পাইলড ফাইল ওই ফোল্ডারে রাখে।',
          explanationEn:
            'Setting "outDir": "./dist" tells tsc to place all generated JavaScript files in that folder.',
          options: [
            {
              textBn: '"outDir": "./dist"',
              textEn: '"outDir": "./dist"',
              isCorrect: true,
            },
            {
              textBn: '"srcDir": "./dist"',
              textEn: '"srcDir": "./dist"',
              isCorrect: false,
            },
            {
              textBn: '"exportTo": "./dist"',
              textEn: '"exportTo": "./dist"',
              isCorrect: false,
            },
            {
              textBn: '"bundleFile": "./dist"',
              textEn: '"bundleFile": "./dist"',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট প্রজেক্টের জন্য ক্লিন `tsconfig.json` সেটআপ ও `greet.ts` ফাইল সাজাও যা strict মোডে কম্পাইল হবে।',
      briefEn:
        'Write a minimal strict `tsconfig.json` and a typed `greet.ts` file ready to compile with `npx tsc`.',
      tasksBn: [
        '`"strict": true` এবং `"target": "ES2022"` সেট করো।',
        '`"outDir": "./dist"` দিয়ে আউটপুট ফোল্ডার ঠিক করো।',
        '`greet(user: string): string` ফাংশন লিখে কল করো।',
      ],
      tasksEn: [
        'Enable `"strict": true` and set `"target": "ES2022"`.',
        'Set `"outDir": "./dist"` for compiled output.',
        'Add and call a typed `greet(user: string): string` helper.',
      ],
      starterCode: `// 1. tsconfig.json-এ কী কী রাখবে?
// 2. greet ফাংশনটি টাইপসহ লিখো
function greet(user) {
  return "স্বাগতম, " + user + "!";
}

console.log(greet("Mim"));`,
      solutionCode: `/* tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "outDir": "./dist",
    "strict": true
  }
}
*/

function greet(user: string): string {
  return \`স্বাগতম, \${user}!\`;
}

console.log(greet("Mim"));`,
      hintBn: 'JSON-এ সব key ডাবল কোট (`"strict"`) দিয়ে লিখতে হয় এবং শেষে অতিরিক্ত কমা রাখা যায় না।',
      hintEn: 'Use double quotes for all JSON keys and avoid trailing commas.',
    },
  },

  'simple-types': {
    shortTitleBn: 'বেসিক টাইপস',
    shortTitleEn: 'Simple Types',
    exercise: {
      promptBn:
        'একজন শিক্ষার্থীর প্রোফাইল ভ্যারিয়েবলগুলোতে `string`, `number`, আর `boolean` টাইপ ব্যবহার করে নিচের কোডটি চালিয়ে দেখো।',
      promptEn:
        'Practice `string`, `number`, and `boolean` variables for a student profile and inspect their runtime `typeof` values.',
      tsExample: `const fullName: string = "Tariq Hasan";
let completedLessons = 5; // inferred: number
let isProMember = false;  // inferred: boolean`,
      starterCode: `const fullName = "Tariq Hasan";
let completedLessons = 5;
let isProMember = false;

console.log(fullName, typeof fullName);
console.log(completedLessons, typeof completedLessons);
console.log(isProMember, typeof isProMember);`,
      solutionCode: `const fullName: string = "Tariq Hasan";
let completedLessons = 5; // inferred as number
let isProMember = false;  // inferred as boolean

function summary(name: string, count: number, pro: boolean): string {
  return \`\${name} (\${count} lessons) — Pro: \${pro}\`;
}

console.log(summary(fullName, completedLessons, isProMember));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ভ্যারিয়েবল ঘোষণায় explicit টাইপ লেখা বেশি দরকারি?',
          questionEn: 'When is an explicit type annotation most useful?',
          explanationBn:
            'প্রথমে মান না দিয়ে ভ্যারিয়েবল ডিক্লেয়ার করলে (যেমন let status: string;) বা ফাংশন প্যারামিটারে explicit টাইপ লেখা জরুরি।',
          explanationEn:
            'Explicit annotations are essential when declaring variables without an initial value or typing function parameters.',
          options: [
            {
              textBn: 'যখন ভ্যারিয়েবলে শুরুতে কোনো মান দেওয়া হয়নি (let status: string;)',
              textEn: 'When declaring a variable without an initial value (let status: string;)',
              isCorrect: true,
            },
            {
              textBn: 'যখন const pi = 3.14 লিখছ',
              textEn: 'When writing const pi = 3.14',
              isCorrect: false,
            },
            {
              textBn: 'যখন HTML মন্তব্য লিখছ',
              textEn: 'When writing HTML comments',
              isCorrect: false,
            },
            {
              textBn: 'কখনোই দরকার হয় না',
              textEn: 'Never—TypeScript guesses every parameter',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অনলাইন কোর্স কার্ডের ডেটা ও ফরম্যাটার ফাংশনকে ক্লিন প্রিমিটিভ টাইপ (এবং inference) দিয়ে লিখো।',
      briefEn:
        'Model a course card with clean primitive types (relying on inference where clear) and write a typed formatter.',
      tasksBn: [
        '`title`, `price`, এবং `isFree` ভ্যারিয়েবল তৈরি করো (কোনো বড় হাতের `String`/`Number` ব্যবহার করবে না)।',
        'একটি `unassignedNote` ভ্যারিয়েবল শুরুতে মান ছাড়া `string` হিসেবে ডিক্লেয়ার করো।',
        '`formatCourseCard` ফাংশনে সব প্যারামিটার ও রিটার্ন টাইপ লিখো।',
      ],
      tasksEn: [
        'Create `title`, `price`, and `isFree` using lowercase primitives or clean inference.',
        'Declare `let badge: string;` before assigning it conditionally.',
        'Write `formatCourseCard` with explicit parameter types and a `: string` return type.',
      ],
      starterCode: `const title = "TypeScript Basics";
const price = 0;
const isFree = price === 0;
let badge;

if (isFree) {
  badge = "ফ্রি";
} else {
  badge = price + " টাকা";
}

console.log(title + " — " + badge);`,
      solutionCode: `const title = "TypeScript Basics"; // inferred: string
const price = 0;                   // inferred: number
const isFree = price === 0;        // inferred: boolean

let badge: string;
badge = isFree ? "ফ্রি" : \`\${price} টাকা\`;

function formatCourseCard(name: string, label: string): string {
  return \`\${name} — \${label}\`;
}

console.log(formatCourseCard(title, badge));`,
      hintBn: 'শুরুতে মান দেওয়া থাকলে inference যথেষ্ট, কিন্তু `let badge: string;` এর মতো ফাঁকা ভ্যারিয়েবলে টাইপ বলে দাও।',
      hintEn: 'Rely on inference for initialized values, and explicitly type `let badge: string;`.',
    },
  },

  'special-types': {
    shortTitleBn: 'স্পেশাল টাইপস',
    shortTitleEn: 'Special Types',
    exercise: {
      promptBn:
        '`unknown` মানকে সরাসরি ব্যবহার না করে আগে `typeof` চেক করে নিরাপদভাবে ফরম্যাট করার অভ্যাসটি নিচে **Run** করে দেখো।',
      promptEn:
        'Practice narrowing an `unknown` input safely with `typeof` before calling string or number operations.',
      tsExample: `function formatInput(val: unknown): string {
  if (typeof val === "string") return val.trim().toUpperCase();
  if (typeof val === "number") return val.toFixed(2);
  return "Unsupported value";
}`,
      starterCode: `function formatInput(val) {
  if (typeof val === "string") return val.trim().toUpperCase();
  if (typeof val === "number") return val.toFixed(2);
  return "Unsupported value";
}

console.log(formatInput("  hello ts  "));
console.log(formatInput(19.5));
console.log(formatInput(true));`,
      solutionCode: `function formatInput(val: unknown): string {
  if (typeof val === "string") return val.trim().toUpperCase();
  if (typeof val === "number") return val.toFixed(2);
  return "Unsupported value";
}

console.log(formatInput("  hello ts  ")); // "HELLO TS"
console.log(formatInput(19.5));           // "19.50"
console.log(formatInput(true));           // "Unsupported value"`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'let x: unknown = "hi"; লিখলে সরাসরি x.toUpperCase() কল করলে কী হবে?',
          questionEn: 'What happens if you call x.toUpperCase() directly when x has type unknown?',
          explanationBn:
            'TypeScript কম্পাইল এরর দেবে কারণ আগে চেক করে নিশ্চিত করা হয়নি যে x আসলেই একটি string।',
          explanationEn:
            'TypeScript reports a compile-time error until you narrow x (for example with typeof x === "string").',
          options: [
            {
              textBn: 'কম্পাইল এরর হবে—আগে typeof দিয়ে চেক করতে হবে',
              textEn: 'A compile-time error—you must narrow it first',
              isCorrect: true,
            },
            {
              textBn: 'নিজে থেকেই "HI" প্রিন্ট হবে',
              textEn: 'It silently prints "HI"',
              isCorrect: false,
            },
            {
              textBn: 'x অটোমেটিক number হয়ে যাবে',
              textEn: 'x converts itself into a number',
              isCorrect: false,
            },
            {
              textBn: 'কনসোল মুছে যাবে',
              textEn: 'The console clears automatically',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'JSON পার্স করার পর আসা `unknown` ডেটা থেকে নিরাপদভাবে `port` সংখ্যা বের করো এবং ভুল হলে `never` রিটার্ন করা একটি এরর হেল্পার কল করো।',
      briefEn:
        'Safely validate an `unknown` port value and call a `never`-returning error helper when the input is invalid.',
      tasksBn: [
        '`fail(message: string): never` নামের একটি এরর হেল্পার লিখো।',
        '`readPort(raw: unknown): number` ফাংশনে চেক করো `raw` একটি `number` এবং `raw > 0` কি না।',
        'ভুল ইনপুট এলে `fail(...)` কল করো (কোনো `any` ব্যবহার করবে না)।',
      ],
      tasksEn: [
        'Write a `fail(message: string): never` helper that throws an `Error`.',
        'Write `readPort(raw: unknown): number` checking `typeof raw === "number"` and `raw > 0`.',
        'Call `fail(...)` for invalid values—with zero `any`.',
      ],
      starterCode: `function fail(message) {
  throw new Error(message);
}

function readPort(raw) {
  // raw যাচাই করে number রিটার্ন করো, নইলে fail() কল করো
}

console.log(readPort(3000));`,
      solutionCode: `function fail(message: string): never {
  throw new Error(message);
}

function readPort(raw: unknown): number {
  if (typeof raw === "number" && Number.isInteger(raw) && raw > 0) {
    return raw;
  }
  fail("Invalid port number");
}

console.log(readPort(3000)); // 3000`,
      hintBn: '`typeof raw === "number"` চেক করলে TypeScript `if` ব্লকের ভেতরে `raw`-কে সরাসরি `number` হিসেবে মেনে নেয়।',
      hintEn: 'Inside `if (typeof raw === "number")`, TypeScript automatically narrows `raw` to `number`.',
    },
  },

  arrays: {
    shortTitleBn: 'অ্যারে',
    shortTitleEn: 'Arrays',
    exercise: {
      promptBn:
        'একটি সংখ্যার অ্যারে থেকে ৫০ বা তার বেশি নম্বরগুলো আলাদা করে গড় বের করো—নিচে **Run** চেপে আউটপুট মিলিয়ে নাও।',
      promptEn:
        'Filter passing marks (`>= 50`) from a typed number array and compute their average inside the live runtime sandbox.',
      tsExample: `const marks: number[] = [42, 78, 55, 91, 38];
const passed: number[] = marks.filter((m) => m >= 50);
console.log(passed);`,
      starterCode: `const marks = [42, 78, 55, 91, 38];
const passed = marks.filter((m) => m >= 50);
const avg = passed.reduce((a, b) => a + b, 0) / passed.length;

console.log("পাস করেছে:", passed);
console.log("গড়:", avg.toFixed(1));`,
      solutionCode: `const marks: number[] = [42, 78, 55, 91, 38];
const passed: number[] = marks.filter((m) => m >= 50);
const avg: number = passed.reduce((sum, m) => sum + m, 0) / passed.length;

console.log("Passed:", passed, "Average:", avg.toFixed(1));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'const nums: readonly number[] = [1, 2, 3]; লিখলে nums.sort() কল করলে কী হবে?',
          questionEn: 'What happens if you call nums.sort() on const nums: readonly number[] = [1, 2, 3];?',
          explanationBn:
            'sort() মূল অ্যারে পরিবর্তন করে (mutate করে), তাই readonly অ্যারেতে এটি কম্পাইল এরর দেয়। পরিবর্তন না করে সর্ট করতে [...nums].sort() ব্যবহার করতে হয়।',
          explanationEn:
            'Array.prototype.sort mutates in place, so TypeScript flags it on readonly arrays. Copy first with [...nums].sort().',
          options: [
            {
              textBn: 'কম্পাইল এরর হবে কারণ sort() অ্যারেটি সরাসরি বদলে দেয়',
              textEn: 'A compile-time error because .sort() mutates the array in place',
              isCorrect: true,
            },
            {
              textBn: 'নিজে থেকেই সংখ্যাগুলো উল্টে যাবে',
              textEn: 'It reverses the array silently',
              isCorrect: false,
            },
            {
              textBn: 'অ্যারেটি string[] হয়ে যাবে',
              textEn: 'The array turns into string[]',
              isCorrect: false,
            },
            {
              textBn: 'readonly শুধু push বন্ধ করে, sort নয়',
              textEn: 'readonly only blocks push, not sort',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি কার্টের দামের তালিকা নিয়ে `readonly number[]` ব্যবহার করে সাবটোটাল ও সবচেয়ে দামি আইটেমটি বের করার ফাংশন লিখো।',
      briefEn:
        'Write a pure shopping-cart summary helper accepting `readonly number[]` so it never mutates the caller’s list.',
      tasksBn: [
        '`summarizePrices(prices: readonly number[])` ফাংশন লিখো।',
        'সব দামের যোগফল (`total`) এবং সর্বোচ্চ দাম (`maxPrice`) রিটার্ন করো।',
        'ফাঁকা অ্যারে দিলে `total: 0, maxPrice: 0` রিটার্ন করো।',
      ],
      tasksEn: [
        'Accept `prices: readonly number[]` without mutating it.',
        'Return an object `{ total: number; maxPrice: number }`.',
        'Handle empty arrays safely by returning `{ total: 0, maxPrice: 0 }`.',
      ],
      starterCode: `function summarizePrices(prices) {
  // এখানে total ও maxPrice বের করো
}

console.log(summarizePrices([120, 450, 80]));`,
      solutionCode: `function summarizePrices(prices: readonly number[]): {
  total: number;
  maxPrice: number;
} {
  if (prices.length === 0) return { total: 0, maxPrice: 0 };
  const total = prices.reduce((sum, p) => sum + p, 0);
  const maxPrice = Math.max(...prices);
  return { total, maxPrice };
}

console.log(summarizePrices([120, 450, 80])); // { total: 650, maxPrice: 450 }`,
      hintBn: '`prices.length === 0` আগে চেক করে নিলে `Math.max()` কখনো `-Infinity` রিটার্ন করবে না।',
      hintEn: 'Guard `prices.length === 0` first so `Math.max(...prices)` never returns `-Infinity`.',
    },
  },

  tuples: {
    shortTitleBn: 'টাপল',
    shortTitleEn: 'Tuples',
    exercise: {
      promptBn:
        'একটি লোকেশন টাপল `[lat, lng]` ডিস্ট্রাকচার করে সুন্দরভাবে প্রিন্ট করো এবং দেখো রানটাইমে এটা কীভাবে সাধারণ অ্যারের মতো কাজ করে।',
      promptEn:
        'Destructure a named `[lat, lng]` coordinate tuple and inspect the runtime output in the sandbox.',
      tsExample: `type Point = readonly [lat: number, lng: number];
const point: Point = [22.3569, 91.7832];
const [lat, lng] = point;`,
      starterCode: `const point = [22.3569, 91.7832];
const [lat, lng] = point;

console.log("Latitude:", lat);
console.log("Longitude:", lng);`,
      solutionCode: `type Point = readonly [lat: number, lng: number];
const chattogram: Point = [22.3569, 91.7832];
const [lat, lng] = chattogram;

console.log(\`Location: \${lat.toFixed(2)}, \${lng.toFixed(2)}\`);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Named Tuple যেমন [name: string, age: number] লেখার মূল সুবিধা কী?',
          questionEn: 'What is the main advantage of naming tuple elements like [name: string, age: number]?',
          explanationBn:
            'Named tuple রানটাইম আচরণ বদলায় না, কিন্তু কোড পড়ার সময় ও এডিটরে হোভার করলে কোন পজিশনে কী আছে তা সাথে সাথে বোঝা যায়।',
          explanationEn:
            'Labels improve readability and editor hints without changing the compiled JavaScript array.',
          options: [
            {
              textBn: 'কোড পড়তে সহজ হয় এবং এডিটরে স্পষ্ট হিন্ট দেখায়',
              textEn: 'Better readability and clearer editor hints on hover',
              isCorrect: true,
            },
            {
              textBn: 'এটি টাপলকে সাধারণ অবজেক্টে বদলে দেয়',
              textEn: 'It converts the tuple into a plain object at runtime',
              isCorrect: false,
            },
            {
              textBn: 'এটি অ্যারের সাইজ আনলিমিটেড করে দেয়',
              textEn: 'It allows unlimited elements',
              isCorrect: false,
            },
            {
              textBn: 'এটি সব মানকে string বানিয়ে ফেলে',
              textEn: 'It coerces every element to string',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `readonly` RGB রঙের টাপল নিয়ে সেটিকে CSS `rgb(r, g, b)` স্ট্রিংয়ে রূপান্তর করার হেল্পার বানাও।',
      briefEn:
        'Create a `readonly` RGB tuple type and convert it into a CSS `rgb(...)` string safely.',
      tasksBn: [
        '`type RGB = readonly [r: number, g: number, b: number];` ডিক্লেয়ার করো।',
        '`toCssRgb(color: RGB): string` ফাংশনটি টাপল ডিস্ট্রাকচার করে `"rgb(r, g, b)"` রিটার্ন করবে।',
        'নিশ্চিত করো টাপলটি অপরিবর্তনীয় (`push` ব্লক করা)।',
      ],
      tasksEn: [
        'Define `type RGB = readonly [r: number, g: number, b: number];`.',
        'Implement `toCssRgb(color: RGB): string` using destructuring.',
        'Keep the tuple immutable so `.push()` is disallowed.',
      ],
      starterCode: `function toCssRgb(color) {
  // ডিস্ট্রাকচার করে "rgb(r, g, b)" রিটার্ন করো
}

console.log(toCssRgb([34, 197, 94]));`,
      solutionCode: `type RGB = readonly [r: number, g: number, b: number];

function toCssRgb(color: RGB): string {
  const [r, g, b] = color;
  return \`rgb(\${r}, \${g}, \${b})\`;
}

console.log(toCssRgb([34, 197, 94])); // "rgb(34, 197, 94)"`,
      hintBn: 'ফাংশনের ভেতরে `const [r, g, b] = color;` লিখলে তিনটি মানই স্বয়ংক্রিয়ভাবে `number` টাইপ পাবে।',
      hintEn: 'Destructuring `const [r, g, b] = color;` keeps all three channels strongly typed as `number`.',
    },
  },

  'object-types': {
    shortTitleBn: 'অবজেক্ট টাইপস',
    shortTitleEn: 'Object Types',
    exercise: {
      promptBn:
        'একটি ডাইনামিক স্কোর ম্যাপ (`{ [player: string]: number }`) থেকে মোট স্কোর বের করার কোডটি **Run** করে দেখো।',
      promptEn:
        'Sum values from a dynamic dictionary object typed with an index signature.',
      tsExample: `const scores: { [player: string]: number } = {
  Rafi: 45,
  Mim: 60,
  Tariq: 52,
};`,
      starterCode: `const scores = {
  Rafi: 45,
  Mim: 60,
  Tariq: 52,
};

const total = Object.values(scores).reduce((sum, n) => sum + n, 0);
console.log("মোট পয়েন্ট:", total);`,
      solutionCode: `const scores: { [player: string]: number } = {
  Rafi: 45,
  Mim: 60,
  Tariq: 52,
};

const total: number = Object.values(scores).reduce((sum, n) => sum + n, 0);
console.log("Total points:", total);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন মডিফায়ারটি অবজেক্টের একটি প্রপার্টিকে তৈরি করার পর আর বদলাতে দেয় না?',
          questionEn: 'Which modifier stops a property from being reassigned after the object is created?',
          explanationBn:
            'readonly id: number লিখলে অবজেক্ট তৈরির পর id-তে নতুন মান বসাতে গেলে TypeScript এরর দেখাবে।',
          explanationEn:
            'Adding readonly before a property name prevents reassignment at compile time.',
          options: [
            {
              textBn: 'readonly',
              textEn: 'readonly',
              isCorrect: true,
            },
            {
              textBn: 'optional',
              textEn: 'optional',
              isCorrect: false,
            },
            {
              textBn: 'final',
              textEn: 'final',
              isCorrect: false,
            },
            {
              textBn: 'lock',
              textEn: 'lock',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোডাক্টের ইনলাইন অবজেক্ট টাইপ ও optional `discount` প্রপার্টি দিয়ে ফাইনাল দাম বের করার ফাংশন লিখো।',
      briefEn:
        'Write a function taking a typed product object with a `readonly id` and optional `discount` to return its final price.',
      tasksBn: [
        '`readonly id: string`, `name: string`, `price: number`, ও `discount?: number` প্রপার্টিসহ প্যারামিটার টাইপ লিখো।',
        '`discount` না থাকলে সেটি `0` ধরে ফাইনাল দাম রিটার্ন করো।',
        'দাম যেন কখনো ঋণাত্মক না হয় (`Math.max(0, ...)`).',
      ],
      tasksEn: [
        'Include `readonly id: string`, `name: string`, `price: number`, and optional `discount?: number`.',
        'Default missing `discount` to `0` when computing the final price.',
        'Clamp the returned price at `0` so it never goes negative.',
      ],
      starterCode: `function getFinalPrice(product) {
  const off = product.discount ?? 0;
  return Math.max(0, product.price - off);
}

console.log(getFinalPrice({ id: "p1", name: "Keyboard", price: 1500 }));`,
      solutionCode: `function getFinalPrice(product: {
  readonly id: string;
  name: string;
  price: number;
  discount?: number;
}): number {
  const off = product.discount ?? 0;
  return Math.max(0, product.price - off);
}

console.log(getFinalPrice({ id: "p1", name: "Keyboard", price: 1500 }));
console.log(getFinalPrice({ id: "p2", name: "Mouse", price: 800, discount: 100 }));`,
      hintBn: 'nullish coalescing অপারেটর `?? 0` ব্যবহার করলে `undefined` বা `null` থাকলেই নিরাপদভাবে `0` বসে যাবে।',
      hintEn: 'Use `product.discount ?? 0` to default an omitted optional property cleanly.',
    },
  },

  enums: {
    shortTitleBn: 'এনাম (Enums)',
    shortTitleEn: 'Enums',
    exercise: {
      promptBn:
        'একটি `as const` স্ট্যাটাস অবজেক্ট থেকে ব্যাজ টেক্সট রিটার্ন করার কোডটি নিচে **Run** করে দেখো এবং মান বদলে টেস্ট করো।',
      promptEn:
        'Test mapping an `as const` status map to user-friendly display labels inside the live sandbox.',
      tsExample: `const TicketStatus = {
  Open: "open",
  InProgress: "in_progress",
  Closed: "closed",
} as const;

type TicketStatus = (typeof TicketStatus)[keyof typeof TicketStatus];`,
      starterCode: `const TicketStatus = {
  Open: "open",
  InProgress: "in_progress",
  Closed: "closed",
};

function badge(status) {
  if (status === TicketStatus.Open) return "নতুন টিকিট";
  if (status === TicketStatus.InProgress) return "কাজ চলছে";
  return "সমাধান হয়েছে";
}

console.log(badge(TicketStatus.Open));
console.log(badge(TicketStatus.InProgress));`,
      solutionCode: `const TicketStatus = {
  Open: "open",
  InProgress: "in_progress",
  Closed: "closed",
} as const;

type TicketStatus = (typeof TicketStatus)[keyof typeof TicketStatus];

function badge(status: TicketStatus): string {
  switch (status) {
    case TicketStatus.Open:
      return "নতুন টিকিট";
    case TicketStatus.InProgress:
      return "কাজ চলছে";
    case TicketStatus.Closed:
      return "সমাধান হয়েছে";
  }
}

console.log(badge(TicketStatus.Open));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'enum Direction { Up, Down, Left, Right } লিখলে Direction.Down-এর মান কত হবে?',
          questionEn: 'In enum Direction { Up, Down, Left, Right }, what is the value of Direction.Down?',
          explanationBn:
            'কোনো মান না দিলে Numeric Enum শূন্য (0) থেকে শুরু হয়—তাই Up = 0, Down = 1, Left = 2, Right = 3।',
          explanationEn:
            'Unassigned numeric enums start at 0, so Up is 0 and Down is 1.',
          options: [
            {
              textBn: '1',
              textEn: '1',
              isCorrect: true,
            },
            {
              textBn: '2',
              textEn: '2',
              isCorrect: false,
            },
            {
              textBn: '"Down"',
              textEn: '"Down"',
              isCorrect: false,
            },
            {
              textBn: 'undefined',
              textEn: 'undefined',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি আধুনিক `as const` `UserRole` অবজেক্ট ও টাইপ তৈরি করে পারমিশন চেক করার ফাংশন লিখো।',
      briefEn:
        'Build an `as const` `UserRole` constant map and a typed `canDeletePost` permission helper.',
      tasksBn: [
        '`UserRole` অবজেক্টে `Admin`, `Editor`, `Viewer` কি রাখো এবং `as const` যোগ করো।',
        'এটি থেকে `type UserRole` বের করে নাও।',
        '`canDeletePost(role: UserRole): boolean` কেবল `Admin` হলে `true` রিটার্ন করবে।',
      ],
      tasksEn: [
        'Define `UserRole` with `Admin`, `Editor`, and `Viewer` using `as const`.',
        'Derive `type UserRole = (typeof UserRole)[keyof typeof UserRole]`.',
        'Write `canDeletePost(role: UserRole): boolean` returning `true` only for `Admin`.',
      ],
      starterCode: `const UserRole = {
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
};

function canDeletePost(role) {
  return role === UserRole.Admin;
}

console.log(canDeletePost(UserRole.Admin));
console.log(canDeletePost(UserRole.Viewer));`,
      solutionCode: `const UserRole = {
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
} as const;

type UserRole = (typeof UserRole)[keyof typeof UserRole];

function canDeletePost(role: UserRole): boolean {
  return role === UserRole.Admin;
}

console.log(canDeletePost(UserRole.Admin));  // true
console.log(canDeletePost(UserRole.Viewer)); // false`,
      hintBn: '`(typeof UserRole)[keyof typeof UserRole]` লিখলে সব স্ট্রিং ভ্যালুর ইউনিয়ন (`"admin" | "editor" | "viewer"`) তৈরি হয়ে যায়।',
      hintEn: '`(typeof UserRole)[keyof typeof UserRole]` extracts the union of all property values.',
    },
  },

  'aliases-interfaces': {
    shortTitleBn: 'অ্যালিয়াস ও ইন্টারফেস',
    shortTitleEn: 'Aliases & Interfaces',
    exercise: {
      promptBn:
        '`interface` extend করে সাধারণ `Course` থেকে `PaidCourse` বানানোর আইডিয়াটা নিচের JS রানটাইম কোডে চালিয়ে দেখো।',
      promptEn:
        'Test a `PaidCourse` record extending a base `Course` shape inside the live sandbox.',
      tsExample: `interface Course {
  id: string;
  title: string;
}

interface PaidCourse extends Course {
  price: number;
}`,
      starterCode: `const tsPro = {
  id: "ts-pro",
  title: "TypeScript Mastery",
  price: 1200,
};

console.log(tsPro.title + " — " + tsPro.price + " টাকা");`,
      solutionCode: `interface Course {
  id: string;
  title: string;
}

interface PaidCourse extends Course {
  price: number;
}

const tsPro: PaidCourse = {
  id: "ts-pro",
  title: "TypeScript Mastery",
  price: 1200,
};

function labelCourse(c: PaidCourse): string {
  return \`\${c.title} — \${c.price} টাকা\`;
}

console.log(labelCourse(tsPro));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন পরিস্থিতিতে interface কাজ করে না এবং type ব্যবহার করতেই হয়?',
          questionEn: 'In which case must you use a type alias instead of an interface?',
          explanationBn:
            'প্রিমিটিভ অ্যালিয়াস, ইউনিয়ন (string | number) বা টাপল ডিফাইন করতে interface ব্যবহার করা যায় না—type লাগে।',
          explanationEn:
            'Interfaces only describe object shapes; unions, primitives, and tuples require a type alias.',
          options: [
            {
              textBn: 'ইউনিয়ন (string | number) বা টাপল টাইপ তৈরি করতে',
              textEn: 'When creating a union (string | number) or tuple type',
              isCorrect: true,
            },
            {
              textBn: 'একটি অবজেক্টের প্রপার্টি লিখতে',
              textEn: 'When describing an object with properties',
              isCorrect: false,
            },
            {
              textBn: 'অন্য একটি অবজেক্ট শেপ extend করতে',
              textEn: 'When extending another object shape',
              isCorrect: false,
            },
            {
              textBn: 'optional প্রপার্টি লিখতে',
              textEn: 'When marking a property optional',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট ই-কমার্স অর্ডার মডেলের জন্য `type EntityId`, `interface Product` এবং `interface CartItem` তৈরি করো।',
      briefEn:
        'Model a clean e-commerce item using a `type EntityId` union, a base `interface Product`, and `interface CartItem extends Product`.',
      tasksBn: [
        '`type EntityId = string | number;` তৈরি করো।',
        '`interface Product` এ `id: EntityId`, `title: string`, `unitPrice: number` রাখো।',
        '`interface CartItem extends Product` এ `quantity: number` যোগ করো এবং `cartLineTotal(item: CartItem): number` লিখো।',
      ],
      tasksEn: [
        'Create `type EntityId = string | number;`.',
        'Define `interface Product` with `id: EntityId`, `title: string`, and `unitPrice: number`.',
        'Define `interface CartItem extends Product` with `quantity: number`, plus `cartLineTotal(item: CartItem): number`.',
      ],
      starterCode: `const item = {
  id: "bk-101",
  title: "JS Handbook",
  unitPrice: 350,
  quantity: 2,
};

function cartLineTotal(entry) {
  return entry.unitPrice * entry.quantity;
}

console.log(cartLineTotal(item));`,
      solutionCode: `type EntityId = string | number;

interface Product {
  id: EntityId;
  title: string;
  unitPrice: number;
}

interface CartItem extends Product {
  quantity: number;
}

function cartLineTotal(entry: CartItem): number {
  return entry.unitPrice * entry.quantity;
}

const item: CartItem = {
  id: "bk-101",
  title: "JS Handbook",
  unitPrice: 350,
  quantity: 2,
};

console.log(cartLineTotal(item)); // 700`,
      hintBn: '`extends Product` লিখলে `CartItem` স্বয়ংক্রিয়ভাবে `id`, `title`, এবং `unitPrice` পেয়ে যাবে।',
      hintEn: 'Using `extends Product` automatically brings `id`, `title`, and `unitPrice` into `CartItem`.',
    },
  },

  'union-types': {
    shortTitleBn: 'ইউনিয়ন টাইপস',
    shortTitleEn: 'Union Types',
    exercise: {
      promptBn:
        'একটি `string | number` দামের মানকে নিরাপদভাবে টাকা/ডলার ফরম্যাটে প্রিন্ট করার কোডটি **Run** করে দেখো।',
      promptEn:
        'Narrow a `string | number` price value with `typeof` and format it cleanly in the live sandbox.',
      tsExample: `function formatPrice(price: string | number): string {
  return typeof price === "number" ? \`৳\${price.toFixed(0)}\` : price.trim();
}`,
      starterCode: `function formatPrice(price) {
  return typeof price === "number" ? "৳" + price.toFixed(0) : price.trim();
}

console.log(formatPrice(450));
console.log(formatPrice("  ফ্রি  "));`,
      solutionCode: `function formatPrice(price: string | number): string {
  if (typeof price === "number") {
    return \`৳\${price.toFixed(0)}\`;
  }
  return price.trim();
}

console.log(formatPrice(450));
console.log(formatPrice("  ফ্রি  "));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন টাইপটি একটি অ্যারেতে string এবং number দুটোই রাখার অনুমতি দেয়?',
          questionEn: 'Which type allows an array to hold both strings and numbers?',
          explanationBn:
            '(string | number)[] লিখলে অ্যারের প্রতিটি উপাদান string অথবা number হতে পারে।',
          explanationEn:
            'Wrap the union in parentheses before [] so both types are allowed as array elements.',
          options: [
            {
              textBn: '(string | number)[]',
              textEn: '(string | number)[]',
              isCorrect: true,
            },
            {
              textBn: 'string | number[]',
              textEn: 'string | number[]',
              isCorrect: false,
            },
            {
              textBn: 'string[] | number',
              textEn: 'string[] | number',
              isCorrect: false,
            },
            {
              textBn: 'union<string, number>',
              textEn: 'union<string, number>',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `padCode(code: string | number): string` হেল্পার বানাও যা সংখ্যা হলে ৪ অঙ্কে শূন্য বসিয়ে (`"0042"`) আর স্ট্রিং হলে বড় হাতের অক্ষরে রিটার্ন করবে।',
      briefEn:
        'Write `padCode(code: string | number): string` that zero-pads numbers to 4 digits and uppercases trimmed strings.',
      tasksBn: [
        '`code` প্যারামিটারে `string | number` ইউনিয়ন ব্যবহার করো।',
        '`typeof code === "number"` হলে `padStart(4, "0")` রিটার্ন করো।',
        'স্ট্রিং হলে `trim().toUpperCase()` রিটার্ন করো।',
      ],
      tasksEn: [
        'Accept `code: string | number`.',
        'When `code` is a `number`, return it zero-padded to 4 digits.',
        'When `code` is a `string`, return it trimmed and uppercased.',
      ],
      starterCode: `function padCode(code) {
  // typeof চেক করে দুই ক্ষেত্রেই string রিটার্ন করো
}

console.log(padCode(7));
console.log(padCode("  ts-1 "));`,
      solutionCode: `function padCode(code: string | number): string {
  if (typeof code === "number") {
    return String(code).padStart(4, "0");
  }
  return code.trim().toUpperCase();
}

console.log(padCode(7));        // "0007"
console.log(padCode("  ts-1 ")); // "TS-1"`,
      hintBn: '`typeof code === "number"` চেক করলে `else` ব্লকে TypeScript নিজেই বুঝে নেয় `code` একটি `string`।',
      hintEn: 'After checking `typeof code === "number"`, TypeScript narrows the remaining branch to `string`.',
    },
  },

  'literal-types': {
    shortTitleBn: 'লিটারাল টাইপস',
    shortTitleEn: 'Literal Types',
    exercise: {
      promptBn:
        'বাটনের সাইজ লিটারাল (`"sm" | "md" | "lg"`) অনুযায়ী প্যাডিং বের করার উদাহরণটি **Run** করে দেখো।',
      promptEn:
        'Map a strict button size literal union (`"sm" | "md" | "lg"`) to CSS padding values in the sandbox.',
      tsExample: `type ButtonSize = "sm" | "md" | "lg";

function getPadding(size: ButtonSize): string {
  if (size === "sm") return "6px 12px";
  if (size === "md") return "10px 18px";
  return "14px 24px";
}`,
      starterCode: `function getPadding(size) {
  if (size === "sm") return "6px 12px";
  if (size === "md") return "10px 18px";
  return "14px 24px";
}

console.log("sm →", getPadding("sm"));
console.log("lg →", getPadding("lg"));`,
      solutionCode: `type ButtonSize = "sm" | "md" | "lg";

function getPadding(size: ButtonSize): string {
  const map: Record<ButtonSize, string> = {
    sm: "6px 12px",
    md: "10px 18px",
    lg: "14px 24px",
  };
  return map[size];
}

console.log("sm →", getPadding("sm"));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'let theme: "light" | "dark" = "light"; লেখার পর theme = "green"; দিলে কী হবে?',
          questionEn: 'What happens when assigning theme = "green" if theme has type "light" | "dark"?',
          explanationBn:
            '"green" লিটারাল ইউনিয়নটিতে নেই, তাই TypeScript সাথে সাথে কম্পাইল এরর দেখাবে।',
          explanationEn:
            'Because "green" is not part of the literal union, TypeScript raises a compile-time type error.',
          options: [
            {
              textBn: 'কম্পাইল এরর হবে কারণ "green" অনুমোদিত নয়',
              textEn: 'A compile-time error because "green" is not allowed',
              isCorrect: true,
            },
            {
              textBn: 'নিজে থেকে "light" হয়ে যাবে',
              textEn: 'It falls back to "light" automatically',
              isCorrect: false,
            },
            {
              textBn: 'ইউনিয়ন নিজেই বড় হয়ে যাবে',
              textEn: 'The union automatically expands to include "green"',
              isCorrect: false,
            },
            {
              textBn: 'CSS ফাইল তৈরি হবে',
              textEn: 'It generates a CSS file',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ট্রাফিক লাইট ফাংশন বানাও যা কেবল `"red" | "yellow" | "green"` লিটারাল গ্রহণ করে এবং সঠিক নির্দেশনা রিটার্ন করে।',
      briefEn:
        'Build a traffic-light helper accepting only `"red" | "yellow" | "green"` and returning the next action.',
      tasksBn: [
        '`type Light = "red" | "yellow" | "green";` ডিক্লেয়ার করো।',
        '`getAction(light: Light): string` ফাংশনে তিনটি অবস্থার জন্যই স্পষ্ট নির্দেশনা রিটার্ন করো।',
        '`const signal = { color: "red" } as const;` ব্যবহার করে কল করো।',
      ],
      tasksEn: [
        'Define `type Light = "red" | "yellow" | "green";`.',
        'Write `getAction(light: Light): string` returning a clear instruction for each light.',
        'Call it using `const signal = { color: "red" } as const;` so `signal.color` stays literal.',
      ],
      starterCode: `function getAction(light) {
  if (light === "red") return "থামো";
  if (light === "yellow") return "প্রস্তুত হও";
  return "চলো!";
}

console.log(getAction("red"));`,
      solutionCode: `type Light = "red" | "yellow" | "green";

function getAction(light: Light): string {
  switch (light) {
    case "red":
      return "থামো";
    case "yellow":
      return "প্রস্তুত হও";
    case "green":
      return "চলো!";
  }
}

const signal = { color: "red" } as const;
console.log(getAction(signal.color)); // "থামো"`,
      hintBn: '`as const` না দিলে `signal.color`-এর টাইপ সাধারণ `string` হয়ে যাবে এবং `getAction()`-এ এরর দেখাবে।',
      hintEn: 'Without `as const`, `signal.color` widens to `string` and fails the `Light` parameter check.',
    },
  },

  functions: {
    shortTitleBn: 'ফাংশন',
    shortTitleEn: 'Functions',
    exercise: {
      promptBn:
        'ডিফল্ট রেটসহ টিপস/সার্ভিস চার্জ হিসাব করার ফাংশনটি নিচে **Run** করে দেখো।',
      promptEn:
        'Run a tip calculator function demonstrating optional/default parameters in the sandbox.',
      tsExample: `function calcTip(bill: number, percent = 10): number {
  return Number(((bill * percent) / 100).toFixed(2));
}`,
      starterCode: `function calcTip(bill, percent = 10) {
  return Number(((bill * percent) / 100).toFixed(2));
}

console.log("১০% টিপস:", calcTip(850));
console.log("১৫% টিপস:", calcTip(850, 15));`,
      solutionCode: `function calcTip(bill: number, percent: number = 10): number {
  return Number(((bill * percent) / 100).toFixed(2));
}

console.log("10% tip:", calcTip(850));
console.log("15% tip:", calcTip(850, 15));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন Function Type Alias দুটি number নিয়ে একটি boolean রিটার্ন করে?',
          questionEn: 'Which function type alias takes two numbers and returns a boolean?',
          explanationBn:
            '(a: number, b: number) => boolean টাইপটি দুটি number প্যারামিটার এবং boolean রিটার্ন বোঝায়।',
          explanationEn:
            'In TypeScript arrow function types, parameter types go inside parentheses before => and the return type follows.',
          options: [
            {
              textBn: 'type Check = (a: number, b: number) => boolean;',
              textEn: 'type Check = (a: number, b: number) => boolean;',
              isCorrect: true,
            },
            {
              textBn: 'type Check = boolean(number, number);',
              textEn: 'type Check = boolean(number, number);',
              isCorrect: false,
            },
            {
              textBn: 'type Check = (number, number) -> boolean;',
              textEn: 'type Check = (number, number) -> boolean;',
              isCorrect: false,
            },
            {
              textBn: 'type Check = function(a: number): void;',
              textEn: 'type Check = function(a: number): void;',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `Formatter` ফাংশন টাইপ অ্যালিয়াস তৈরি করে তা ব্যবহার করে ইউজারনেম ফরম্যাট করার হেল্পার লিখো।',
      briefEn:
        'Define a reusable `Formatter` function type alias and pass it into a typed `formatList` helper.',
      tasksBn: [
        '`type Formatter = (text: string) => string;` ডিক্লেয়ার করো।',
        '`formatList(items: string[], fn: Formatter): string[]` লিখো।',
        'একটি `upper` ফাংশন পাস করে ফলাফল প্রিন্ট করো।',
      ],
      tasksEn: [
        'Declare `type Formatter = (text: string) => string;`.',
        'Implement `formatList(items: string[], fn: Formatter): string[]`.',
        'Pass an uppercase formatter arrow function and print the result.',
      ],
      starterCode: `function formatList(items, fn) {
  return items.map(fn);
}

const upper = (s) => s.toUpperCase();
console.log(formatList(["html", "css", "ts"], upper));`,
      solutionCode: `type Formatter = (text: string) => string;

function formatList(items: string[], fn: Formatter): string[] {
  return items.map(fn);
}

const upper: Formatter = (s) => s.toUpperCase();
console.log(formatList(["html", "css", "ts"], upper)); // ["HTML", "CSS", "TS"]`,
      hintBn: '`items.map(fn)` সরাসরি `string[]` রিটার্ন করবে কারণ `fn`-এর রিটার্ন টাইপ `string`।',
      hintEn: 'Because `fn` returns `string`, `items.map(fn)` is automatically typed as `string[]`.',
    },
  },

  casting: {
    shortTitleBn: 'কাস্টিং',
    shortTitleEn: 'Casting',
    exercise: {
      promptBn:
        'স্ট্রিং ইনপুটকে `as number` দিয়ে ফাঁকি না দিয়ে আসল `Number()` ফাংশনে রূপান্তর করে নিচের কোডটি **Run** করো।',
      promptEn:
        'Compare fake compile-time assumptions against real runtime `Number()` conversion in the sandbox.',
      tsExample: `const rawInput: unknown = "250";
const parsed = Number(rawInput); // আসল রানটাইম কনভার্সন`,
      starterCode: `function parsePrice(raw) {
  const num = Number(raw);
  return Number.isNaN(num) ? 0 : num;
}

console.log(parsePrice("250"));
console.log(parsePrice("abc"));`,
      solutionCode: `function parsePrice(raw: unknown): number {
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

console.log(parsePrice("250")); // 250
console.log(parsePrice("abc")); // 0`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাইরের API থেকে আসা JSON ডেটাতে "as User" লিখে দেওয়ার ঝুঁকি কী?',
          questionEn: 'What is the main risk of writing `const user = data as User` on untrusted API JSON?',
          explanationBn:
            'API যদি ভুল বা ফাঁকা ফিল্ড পাঠায়, TypeScript তা চেক করবে না—ফলে অ্যাপ রানটাইমে ক্র্যাশ করতে পারে।',
          explanationEn:
            'TypeScript trusts your assertion blindly; missing or wrong API fields will still crash at runtime.',
          options: [
            {
              textBn: 'ভুল ডেটা এলেও কম্পাইলার চুপ থাকে, ফলে রানটাইমে ক্র্যাশ হতে পারে',
              textEn: 'The compiler trusts it blindly, so bad data can crash at runtime',
              isCorrect: true,
            },
            {
              textBn: 'এটি নেটওয়ার্ক স্পিড কমিয়ে দেয়',
              textEn: 'It slows down network requests',
              isCorrect: false,
            },
            {
              textBn: 'এটি JSON.parse() বন্ধ করে দেয়',
              textEn: 'It disables JSON.parse()',
              isCorrect: false,
            },
            {
              textBn: 'কোনো ঝুঁকি নেই—as নিজেই ডেটা ঠিক করে নেয়',
              textEn: 'No risk—as validates data automatically',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `safeTextLength(value: unknown): number` ফাংশন লিখো যেখানে `as` কাস্টিং **ছাড়াই** কেবল নিরাপদ চেক করে স্ট্রিংয়ের দৈর্ঘ্য বের করবে।',
      briefEn:
        'Implement `safeTextLength(value: unknown): number` using runtime narrowing—zero `as` assertions allowed.',
      tasksBn: [
        '`value`-এর টাইপ `unknown` রাখো।',
        '`typeof value === "string"` হলে `value.length` রিটার্ন করো।',
        'অন্য যেকোনো টাইপ হলে নিরাপদভাবে `0` রিটার্ন করো।',
      ],
      tasksEn: [
        'Keep the parameter typed as `unknown`.',
        'Return `value.length` only after checking `typeof value === "string"`.',
        'Return `0` for all other runtime values without using `as`.',
      ],
      starterCode: `function safeTextLength(value) {
  // as ছাড়া typeof চেক করে দৈর্ঘ্য রিটার্ন করো
}

console.log(safeTextLength("DevSchool"));
console.log(safeTextLength(12345));`,
      solutionCode: `function safeTextLength(value: unknown): number {
  if (typeof value === "string") {
    return value.length;
  }
  return 0;
}

console.log(safeTextLength("DevSchool")); // 9
console.log(safeTextLength(12345));       // 0`,
      hintBn: '`as` বাদ দিয়ে সরাসরি `if (typeof value === "string")` লিখলেই কম্পাইলার ও রানটাইম দুটোই নিরাপদ থাকে।',
      hintEn: 'Skipping `as` and checking `typeof value === "string"` protects both compile time and runtime.',
    },
  },

  classes: {
    shortTitleBn: 'ক্লাস',
    shortTitleEn: 'Classes',
    exercise: {
      promptBn:
        'একটি `Counter` ক্লাস দেখো যেখানে `increment()` ও `getValue()` দিয়ে নিরাপদভাবে মান বাড়ানো হয়। নিচে **Run** চাপো।',
      promptEn:
        'Run a simple `Counter` class encapsulating its count behind methods in the sandbox.',
      tsExample: `class Counter {
  constructor(private count = 0) {}

  increment(): void {
    this.count += 1;
  }

  getValue(): number {
    return this.count;
  }
}`,
      starterCode: `class Counter {
  constructor(count = 0) {
    this.count = count;
  }

  increment() {
    this.count += 1;
  }

  getValue() {
    return this.count;
  }
}

const c = new Counter(10);
c.increment();
c.increment();
console.log("বর্তমান মান:", c.getValue());`,
      solutionCode: `class Counter {
  constructor(private count: number = 0) {}

  increment(): void {
    this.count += 1;
  }

  getValue(): number {
    return this.count;
  }
}

const c = new Counter(10);
c.increment();
c.increment();
console.log("Current value:", c.getValue()); // 12`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'TypeScript-এর private কীওয়ার্ড কি কম্পাইল হওয়া JavaScript-এ রানটাইম প্রাইভেসি দেয়?',
          questionEn: 'Does TypeScript’s private keyword enforce true runtime privacy in emitted JavaScript?',
          explanationBn:
            'না! private শুধু কম্পাইল টাইমে চেক করে। রানটাইমেও প্রাইভেট রাখতে JavaScript-এর #field সিনট্যাক্স ব্যবহার করতে হয়।',
          explanationEn:
            'No—TypeScript erases private when emitting JS. Use ECMAScript #private fields for runtime privacy.',
          options: [
            {
              textBn: 'না, শুধু কম্পাইল টাইমে—রানটাইম প্রাইভেসির জন্য #field লাগে',
              textEn: 'No, compile time only—use #field for runtime privacy',
              isCorrect: true,
            },
            {
              textBn: 'হ্যাঁ, সব ব্রাউজার private প্রপার্টি ব্লক করে',
              textEn: 'Yes, browsers block TS private properties natively',
              isCorrect: false,
            },
            {
              textBn: 'হ্যাঁ, কিন্তু শুধু Node.js-এ',
              textEn: 'Yes, but only in Node.js',
              isCorrect: false,
            },
            {
              textBn: 'private ব্যবহার করলে কোড রানই হয় না',
              textEn: 'Using private stops compilation completely',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `Student` ক্লাস তৈরি করো যা `Learner` ইন্টারফেস `implements` করে এবং নিরাপদে কোর্স কমপ্লিট কাউন্ট আপডেট করে।',
      briefEn:
        'Create a `Student` class implementing a `Learner` interface with a private `completed` counter and constructor shorthand.',
      tasksBn: [
        '`interface Learner` এ `name: string` এবং `getProgress(): string` রাখো।',
        '`constructor(public name: string, private completed = 0)` ব্যবহার করো।',
        '`finishLesson(): void` মেথড কাউন্ট ১ বাড়াবে এবং `getProgress()` `"Name: X lessons"` রিটার্ন করবে।',
      ],
      tasksEn: [
        'Define `interface Learner` with `name: string` and `getProgress(): string`.',
        'Use constructor parameter properties: `public name: string, private completed = 0`.',
        'Add `finishLesson(): void` and `getProgress(): string`.',
      ],
      starterCode: `class Student {
  constructor(name, completed = 0) {
    this.name = name;
    this.completed = completed;
  }

  finishLesson() {
    this.completed += 1;
  }

  getProgress() {
    return this.name + ": " + this.completed + " lessons";
  }
}

const s = new Student("Rafi", 4);
s.finishLesson();
console.log(s.getProgress());`,
      solutionCode: `interface Learner {
  name: string;
  getProgress(): string;
}

class Student implements Learner {
  constructor(
    public name: string,
    private completed: number = 0
  ) {}

  finishLesson(): void {
    this.completed += 1;
  }

  getProgress(): string {
    return \`\${this.name}: \${this.completed} lessons\`;
  }
}

const s = new Student("Rafi", 4);
s.finishLesson();
console.log(s.getProgress()); // "Rafi: 5 lessons"`,
      hintBn: '`implements Learner` লিখলে ইন্টারফেসের কোনো মেথড বাদ পড়লেই TypeScript সাথে সাথে মনে করিয়ে দেবে।',
      hintEn: 'Adding `implements Learner` makes TypeScript verify every required member exists on `Student`.',
    },
  },
}


