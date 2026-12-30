import type { TsPracticeDef } from './types'

/**
 * Tailored Exercises & Code Challenges for TypeScript Batches 4–6.
 * Batch 4 covered here: type-narrowing, type-guards, discriminated-unions, null-safety, keyof-typeof.
 */
export const TS_PRACTICE_B4_06: Record<string, TsPracticeDef> = {
  'type-narrowing': {
    shortTitleBn: 'টাইপ ন্যারোয়িং',
    shortTitleEn: 'Type Narrowing',
    exercise: {
      promptBn:
        'একটি `Date | string | number` ইনপুটকে `instanceof`, `typeof` দিয়ে আলাদা করে সুন্দর ফরম্যাটে প্রিন্ট করো। নিচে **Run** চাপো।',
      promptEn:
        'Narrow a `Date | string | number` input using `instanceof` and `typeof` inside the live sandbox.',
      tsExample: `function formatStamp(value: Date | string | number): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "number") return new Date(value).toISOString().slice(0, 10);
  return value.trim();
}`,
      starterCode: `function formatStamp(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "number") return new Date(value).toISOString().slice(0, 10);
  return value.trim();
}

console.log(formatStamp(new Date("2026-05-01")));
console.log(formatStamp("  2026-05-02  "));
console.log(formatStamp(0));`,
      solutionCode: `function formatStamp(value: Date | string | number): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "number") {
    return new Date(value).toISOString().slice(0, 10);
  }
  return value.trim();
}

console.log(formatStamp(new Date("2026-05-01")));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Date ক্লাসের ইনস্ট্যান্স চেক করতে কোন অপারেটর ব্যবহার করা সবচেয়ে সঠিক?',
          questionEn: 'Which operator properly narrows a value to Date in Date | string?',
          explanationBn:
            'instanceof Date রানটাইম ও কম্পাইল টাইম দুই জায়গাতেই নিশ্চিত করে মানটি একটি Date অবজেক্ট।',
          explanationEn:
            'instanceof checks the prototype chain and narrows the branch to Date.',
          options: [
            {
              textBn: 'value instanceof Date',
              textEn: 'value instanceof Date',
              isCorrect: true,
            },
            {
              textBn: 'typeof value === "date"',
              textEn: 'typeof value === "date"',
              isCorrect: false,
            },
            {
              textBn: 'value is Date',
              textEn: 'value is Date',
              isCorrect: false,
            },
            {
              textBn: '"Date" in value',
              textEn: '"Date" in value',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`CardPayment | CashPayment` ইউনিয়ন নিয়ে `"cardNumber" in payment` ব্যবহার করে রিসিপ্ট লাইন তৈরি করো।',
      briefEn:
        'Narrow a `CardPayment | CashPayment` union with the `in` operator to produce a clean receipt line.',
      tasksBn: [
        '`CardPayment` (`amount: number; cardNumber: string`) ও `CashPayment` (`amount: number; change: number`) টাইপ লিখো।',
        '`printReceipt(p: CardPayment | CashPayment): string` ফাংশন লিখো।',
        'কার্ড হলে শেষের ৪ ডিজিট দেখাও, নগদ হলে ফেরত (change) পরিমাণ দেখাও।',
      ],
      tasksEn: [
        'Define `CardPayment` and `CashPayment` types.',
        'Implement `printReceipt(p: CardPayment | CashPayment): string` using `"cardNumber" in p`.',
        'Show the last 4 digits for card payments or the change amount for cash.',
      ],
      starterCode: `function printReceipt(p) {
  if ("cardNumber" in p) {
    return "Card ****" + p.cardNumber.slice(-4) + ": " + p.amount;
  }
  return "Cash paid: " + p.amount + " (change " + p.change + ")";
}

console.log(printReceipt({ amount: 500, cardNumber: "424211119876" }));`,
      solutionCode: `type CardPayment = { amount: number; cardNumber: string };
type CashPayment = { amount: number; change: number };

function printReceipt(p: CardPayment | CashPayment): string {
  if ("cardNumber" in p) {
    return \`Card ****\${p.cardNumber.slice(-4)}: \${p.amount}\`;
  }
  return \`Cash paid: \${p.amount} (change \${p.change})\`;
}

console.log(printReceipt({ amount: 500, cardNumber: "424211119876" }));
console.log(printReceipt({ amount: 200, change: 50 }));`,
      hintBn: '`if ("cardNumber" in p)` ব্লকের বাইরে TypeScript নিজেই বুঝে নেয় `p` একটি `CashPayment`।',
      hintEn: 'After checking `"cardNumber" in p`, the remaining branch narrows cleanly to `CashPayment`.',
    },
  },

  'type-guards': {
    shortTitleBn: 'কাস্টম টাইপ গার্ড',
    shortTitleEn: 'Type Guards',
    exercise: {
      promptBn:
        'একটি মিশ্র অ্যারে থেকে `isNonEmptyString` গার্ড দিয়ে কেবল বৈধ স্ট্রিংগুলো ছেঁকে বের করে **Run** চাপো।',
      promptEn:
        'Filter mixed values down to non-empty strings using a custom guard function in the sandbox.',
      tsExample: `function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}`,
      starterCode: `function isNonEmptyString(val) {
  return typeof val === "string" && val.trim().length > 0;
}

const raw = ["HTML", "", null, "  ", "TypeScript", 42];
const clean = raw.filter(isNonEmptyString);
console.log("পরিষ্কার তালিকা:", clean);`,
      solutionCode: `function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}

const raw: unknown[] = ["HTML", "", null, "  ", "TypeScript", 42];
const clean: string[] = raw.filter(isNonEmptyString);
console.log("Clean list:", clean);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'arr.filter(isString) লিখলে কখন আউটপুট অ্যারেটি string[] টাইপ পাবে?',
          questionEn: 'When does arr.filter(isString) narrow the returned array to string[]?',
          explanationBn:
            'isString ফাংশনের রিটার্ন টাইপ যদি boolean-এর বদলে (x: unknown): x is string হয়, তবেই .filter() আউটপুটকে string[] হিসেবে চেনে।',
          explanationEn:
            'Returning a type predicate (`x is string`) instead of plain `boolean` lets `.filter()` infer `string[]`.',
          options: [
            {
              textBn: 'যখন isString-এর রিটার্ন টাইপ x is string হবে',
              textEn: 'When isString returns the predicate x is string',
              isCorrect: true,
            },
            {
              textBn: 'যখন isString শুধু boolean রিটার্ন করবে',
              textEn: 'When isString only returns boolean',
              isCorrect: false,
            },
            {
              textBn: 'যখন arr টাইপ any হবে',
              textEn: 'Only when arr has type any',
              isCorrect: false,
            },
            {
              textBn: 'filter কখনোই টাইপ ন্যারো করে না',
              textEn: 'filter never narrows types',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `isProduct(raw: unknown): raw is Product` কাস্টম গার্ড লিখো যাতে API ডেটার প্রতিটি প্রপার্টি নিরাপদভাবে চেক হয়।',
      briefEn:
        'Write a strict `isProduct(raw: unknown): raw is Product` type guard checking every required property at runtime.',
      tasksBn: [
        '`interface Product { title: string; price: number; }` তৈরি করো।',
        'গার্ড ফাংশনে `typeof raw === "object" && raw !== null` চেক করো।',
        '`title` যে `string` এবং `price` যে `number` (এবং `>= 0`) তা যাচাই করো।',
      ],
      tasksEn: [
        'Define `interface Product { title: string; price: number; }`.',
        'Check `typeof raw === "object" && raw !== null` before reading keys.',
        'Verify `title` is a `string` and `price` is a non-negative `number`.',
      ],
      starterCode: `function isProduct(raw) {
  // এখানে প্রতিটি শর্ত চেক করো
}

console.log(isProduct({ title: "Pen", price: 15 }));
console.log(isProduct({ title: "Broken", price: -5 }));`,
      solutionCode: `interface Product {
  title: string;
  price: number;
}

function isProduct(raw: unknown): raw is Product {
  if (typeof raw !== "object" || raw === null) return false;
  const candidate = raw as Record<string, unknown>;
  return (
    typeof candidate.title === "string" &&
    typeof candidate.price === "number" &&
    candidate.price >= 0
  );
}

console.log(isProduct({ title: "Pen", price: 15 }));      // true
console.log(isProduct({ title: "Broken", price: -5 }));   // false`,
      hintBn: 'আগে `raw !== null` চেক করে তারপর `Record<string, unknown>` হিসেবে পড়লে `any` ছাড়াই নিরাপদ চেক করা যায়।',
      hintEn: 'Narrow out `null`, then inspect fields via `Record<string, unknown>` instead of `any`.',
    },
  },

  'discriminated-unions': {
    shortTitleBn: 'ডিসক্রিমিনেটেড ইউনিয়ন',
    shortTitleEn: 'Discriminated Unions',
    exercise: {
      promptBn:
        'একটি `Shape` ডিসক্রিমিনেটেড ইউনিয়ন (`circle`, `square`, `rect`) দিয়ে ক্ষেত্রফল বের করার কোডটি **Run** করে দেখো।',
      promptEn:
        'Compute areas across a `Shape` discriminated union using a clean `switch` statement.',
      tsExample: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rect"; w: number; h: number };`,
      starterCode: `function area(shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    case "rect":
      return shape.w * shape.h;
  }
}

console.log("বৃত্ত:", area({ kind: "circle", radius: 5 }).toFixed(2));
console.log("বর্গ:", area({ kind: "square", side: 6 }));
console.log("আয়ত:", area({ kind: "rect", w: 4, h: 9 }));`,
      solutionCode: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rect"; w: number; h: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    case "rect":
      return shape.w * shape.h;
    default: {
      const _exhaustive: never = shape;
      return _exhaustive;
    }
  }
}

console.log(area({ kind: "square", side: 6 })); // 36`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Discriminated Union চেনার মূল চিহ্ন কী?',
          questionEn: 'What makes a union type a discriminated union?',
          explanationBn:
            'ইউনিয়নের প্রতিটি অবজেক্ট টাইপে একটি কমন literal প্রপার্টি (যেমন kind বা status) থাকে যা দিয়ে প্রতিটি কেস আলাদা করা যায়।',
          explanationEn:
            'Every member shares a common literal property (like `kind` or `status`) that uniquely identifies the variant.',
          options: [
            {
              textBn: 'প্রতিটি মেম্বারে একটি কমন literal ট্যাগ প্রপার্টি থাকে (যেমন status বা kind)',
              textEn: 'Every member shares a common literal tag property (e.g. status or kind)',
              isCorrect: true,
            },
            {
              textBn: 'সব মেম্বারই অবশ্যই class হতে হয়',
              textEn: 'Every member must be a class',
              isCorrect: false,
            },
            {
              textBn: 'ইউনিয়নে কেবল number থাকে',
              textEn: 'The union only holds numbers',
              isCorrect: false,
            },
            {
              textBn: 'কোনো switch ব্যবহার করা যায় না',
              textEn: 'It cannot be used with switch statements',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `NotificationEvent` ডিসক্রিমিনেটেড ইউনিয়ন এবং exhaustive `never` চেকসহ `formatNotification()` ফাংশন বানাও।',
      briefEn:
        'Model a `NotificationEvent` union with `type` tags and write an exhaustive `formatNotification` formatter.',
      tasksBn: [
        'তিনটি ইভেন্ট টাইপ লিখো: `"message"` (`from`, `text`), `"like"` (`by`), এবং `"system"` (`code`).',
        '`switch (event.type)` ব্যবহার করে প্রতিটি ইভেন্টের জন্য সুন্দর মেসেজ রিটার্ন করো।',
        '`default` ব্লকে `const _check: never = event;` যোগ করো।',
      ],
      tasksEn: [
        'Define `"message"`, `"like"`, and `"system"` variants tagged by `type`.',
        'Handle all three in `switch (event.type)` and return a formatted string.',
        'Add an exhaustiveness check (`const _check: never = event;`) in `default`.',
      ],
      starterCode: `function formatNotification(event) {
  switch (event.type) {
    case "message":
      return event.from + ": " + event.text;
    case "like":
      return event.by + " liked your post";
    case "system":
      return "System #" + event.code;
  }
}

console.log(formatNotification({ type: "message", from: "Mim", text: "Hello!" }));`,
      solutionCode: `type NotificationEvent =
  | { type: "message"; from: string; text: string }
  | { type: "like"; by: string }
  | { type: "system"; code: number };

function formatNotification(event: NotificationEvent): string {
  switch (event.type) {
    case "message":
      return \`\${event.from}: \${event.text}\`;
    case "like":
      return \`\${event.by} liked your post\`;
    case "system":
      return \`System #\${event.code}\`;
    default: {
      const _check: never = event;
      return _check;
    }
  }
}

console.log(formatNotification({ type: "message", from: "Mim", text: "Hello!" }));`,
      hintBn: 'সবগুলো `case` শেষ হয়ে গেলে `default`-এ `event`-এর টাইপ স্বয়ংক্রিয়ভাবে `never` হয়ে যায়।',
      hintEn: 'Once every union tag has its own `case`, TypeScript narrows `event` to `never` inside `default`.',
    },
  },

  'null-safety': {
    shortTitleBn: 'Null সেফটি',
    shortTitleEn: 'Null Safety',
    exercise: {
      promptBn:
        'nested optional প্রোফাইল থেকে `?.` এবং `??` ব্যবহার করে নিরাপদভাবে ডেটা পড়ার উদাহরণটি **Run** করে দেখো।',
      promptEn:
        'Read deeply nested optional profile data cleanly using `?.` and `??` in the sandbox.',
      tsExample: `function getDisplayName(user: { nickname?: string; name?: string } | null): string {
  return user?.nickname ?? user?.name ?? "Guest";
}`,
      starterCode: `function getDisplayName(user) {
  return user?.nickname ?? user?.name ?? "Guest";
}

console.log(getDisplayName(null));
console.log(getDisplayName({ name: "Sadia" }));
console.log(getDisplayName({ name: "Sadia", nickname: "Sadi" }));`,
      solutionCode: `interface SimpleUser {
  name?: string;
  nickname?: string;
}

function getDisplayName(user: SimpleUser | null | undefined): string {
  return user?.nickname ?? user?.name ?? "Guest";
}

console.log(getDisplayName(null));
console.log(getDisplayName({ name: "Sadia" }));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'const title = ""; const label = title ?? "Untitled"; — label-এর মান কী হবে?',
          questionEn: 'What does `"" ?? "Untitled"` evaluate to?',
          explanationBn:
            'খালি স্ট্রিং "" কিন্তু null বা undefined নয়, তাই ?? বামপাশের মান ""-ই রেখে দেয়।',
          explanationEn:
            'An empty string is neither null nor undefined, so ?? returns "".',
          options: [
            {
              textBn: '"" (খালি স্ট্রিং)',
              textEn: '"" (empty string)',
              isCorrect: true,
            },
            {
              textBn: '"Untitled"',
              textEn: '"Untitled"',
              isCorrect: false,
            },
            {
              textBn: 'null',
              textEn: 'null',
              isCorrect: false,
            },
            {
              textBn: 'false',
              textEn: 'false',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেটিংস অবজেক্ট থেকে নিরাপদভাবে `fontSize` ও `retryCount` পড়ার ফাংশন লিখো যেখানে `0` মান যেন কখনো মুছে না যায়!',
      briefEn:
        'Write a settings reader using `?.` and `??` so a valid `0` retry count is never overwritten by a default.',
      tasksBn: [
        '`interface AppSettings { ui?: { fontSize?: number }; retries?: number }` তৈরি করো।',
        '`readSettings(s: AppSettings | null)` থেকে `{ fontSize: number; retries: number }` রিটার্ন করো।',
        'ডিফল্ট `fontSize = 16`, ডিফল্ট `retries = 3` (তবে `0` থাকলে `0`-ই রাখবে)।',
      ],
      tasksEn: [
        'Define `interface AppSettings { ui?: { fontSize?: number }; retries?: number }`.',
        'Implement `readSettings(s: AppSettings | null)`.',
        'Default `fontSize` to `16` and `retries` to `3`, preserving `retries: 0`.',
      ],
      starterCode: `function readSettings(s) {
  return {
    fontSize: s?.ui?.fontSize ?? 16,
    retries: s?.retries ?? 3,
  };
}

console.log(readSettings({ retries: 0 }));
console.log(readSettings(null));`,
      solutionCode: `interface AppSettings {
  ui?: { fontSize?: number };
  retries?: number;
}

function readSettings(s: AppSettings | null): {
  fontSize: number;
  retries: number;
} {
  return {
    fontSize: s?.ui?.fontSize ?? 16,
    retries: s?.retries ?? 3,
  };
}

console.log(readSettings({ retries: 0 })); // { fontSize: 16, retries: 0 }
console.log(readSettings(null));           // { fontSize: 16, retries: 3 }`,
      hintBn: '`||` ব্যবহার করলে `retries: 0` বদলে `3` হয়ে যাবে—তাই এখানে অবশ্যই `??` দরকার।',
      hintEn: 'Using `||` would turn `retries: 0` into `3`; always use `??` here.',
    },
  },

  'keyof-typeof': {
    shortTitleBn: 'keyof ও typeof',
    shortTitleEn: 'keyof & typeof',
    exercise: {
      promptBn:
        'একটি `shippingFees` ম্যাপ থেকে শহরের নাম দিয়ে নিরাপদভাবে ডেলিভারি ফি বের করার কোডটি **Run** করে দেখো।',
      promptEn:
        'Look up shipping fees by strongly typed city keys derived from a runtime object.',
      tsExample: `const shippingFees = {
  dhaka: 60,
  chattogram: 100,
  sylhet: 120,
} as const;

type City = keyof typeof shippingFees;`,
      starterCode: `const shippingFees = {
  dhaka: 60,
  chattogram: 100,
  sylhet: 120,
};

function getFee(city) {
  return shippingFees[city];
}

console.log("Dhaka:", getFee("dhaka"), "টাকা");
console.log("Sylhet:", getFee("sylhet"), "টাকা");`,
      solutionCode: `const shippingFees = {
  dhaka: 60,
  chattogram: 100,
  sylhet: 120,
} as const;

type City = keyof typeof shippingFees;

function getFee(city: City): number {
  return shippingFees[city];
}

console.log("Dhaka:", getFee("dhaka"));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'const env = { host: "localhost", port: 3000 }; — type Env = typeof env; লিখলে Env-এর ভেতরে কী থাকবে?',
          questionEn: 'For const env = { host: "localhost", port: 3000 };, what is type Env = typeof env;?',
          explanationBn:
            'typeof একটি ভ্যালুর TypeScript টাইপ বের করে আনে: { host: string; port: number } (যেহেতু as const দেওয়া হয়নি)।',
          explanationEn:
            'Without as const, typeof env captures the widened shape { host: string; port: number }.',
          options: [
            {
              textBn: '{ host: string; port: number }',
              textEn: '{ host: string; port: number }',
              isCorrect: true,
            },
            {
              textBn: '"object"',
              textEn: '"object"',
              isCorrect: false,
            },
            {
              textBn: '"host" | "port"',
              textEn: '"host" | "port"',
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
    challenge: {
      briefBn:
        'একটি `LABELS` অবজেক্টকে সিঙ্গেল সোর্স অব ট্রুথ ধরে `keyof typeof LABELS` দিয়ে নিরাপদ `getLabel()` ফাংশন লিখো।',
      briefEn:
        'Build a `LABELS` dictionary with `as const` and derive the parameter type of `getLabel()` using `keyof typeof`.',
      tasksBn: [
        '`LABELS` অবজেক্টে `save`, `cancel`, ও `delete` কী রাখো এবং `as const` দাও।',
        '`type LabelKey = keyof typeof LABELS;` তৈরি করো।',
        '`getLabel(key: LabelKey): string` ফাংশনটি সঠিক টেক্সট রিটার্ন করবে।',
      ],
      tasksEn: [
        'Define `LABELS` with `save`, `cancel`, and `delete` marked `as const`.',
        'Derive `type LabelKey = keyof typeof LABELS;`.',
        'Implement `getLabel(key: LabelKey): string`.',
      ],
      starterCode: `const LABELS = {
  save: "সংরক্ষণ করো",
  cancel: "বাতিল করো",
  delete: "মুছে ফেলো",
};

function getLabel(key) {
  return LABELS[key];
}

console.log(getLabel("save"));
console.log(getLabel("delete"));`,
      solutionCode: `const LABELS = {
  save: "সংরক্ষণ করো",
  cancel: "বাতিল করো",
  delete: "মুছে ফেলো",
} as const;

type LabelKey = keyof typeof LABELS;

function getLabel(key: LabelKey): string {
  return LABELS[key];
}

console.log(getLabel("save"));
console.log(getLabel("delete"));`,
      hintBn: 'নতুন কোনো কী `LABELS`-এ যোগ করলেই `LabelKey` টাইপটি নিজে থেকেই আপডেট হয়ে যাবে!',
      hintEn: 'Adding a new property to `LABELS` automatically expands `LabelKey` with zero extra code.',
    },
  },

  generics: {
    shortTitleBn: 'জেনেরিক্স',
    shortTitleEn: 'Generics',
    exercise: {
      promptBn:
        'একটি জেনেরিক `lastItem<T>` ফাংশন যেকোনো অ্যারে থেকে শেষ আইটেমটা ফিরিয়ে আনে—নিচে **Run** করে দেখো।',
      promptEn:
        'Run a generic `lastItem` helper across number and string arrays in the sandbox.',
      tsExample: `function lastItem<T>(items: readonly T[]): T | undefined {
  return items[items.length - 1];
}`,
      starterCode: `function lastItem(items) {
  return items[items.length - 1];
}

console.log(lastItem([10, 20, 30]));
console.log(lastItem(["html", "css", "ts"]));
console.log(lastItem([]));`,
      solutionCode: `function lastItem<T>(items: readonly T[]): T | undefined {
  return items[items.length - 1];
}

console.log(lastItem([10, 20, 30]));          // 30
console.log(lastItem(["html", "css", "ts"])); // "ts"
console.log(lastItem([]));                    // undefined`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'interface Box<T> { value: T } — const b: Box<number> = { value: "hi" } লিখলে কী হবে?',
          questionEn: 'What happens on `const b: Box<number> = { value: "hi" }` with `interface Box<T> { value: T }`?',
          explanationBn:
            'Box<number> মানে value প্রপার্টিটি অবশ্যই number হতে হবে, তাই string দিলে কম্পাইল এরর হবে।',
          explanationEn:
            'Passing number for T constrains value to number, so assigning a string fails compilation.',
          options: [
            {
              textBn: 'কম্পাইল এরর হবে কারণ string কখনো number নয়',
              textEn: 'A compile-time error because string is not assignable to number',
              isCorrect: true,
            },
            {
              textBn: 'T নিজে থেকেই string হয়ে যাবে',
              textEn: 'T automatically widens to string',
              isCorrect: false,
            },
            {
              textBn: '"hi" সংখ্যা 0 হয়ে যাবে',
              textEn: '"hi" coerces to 0',
              isCorrect: false,
            },
            {
              textBn: 'কোনো এরর হবে না',
              textEn: 'It compiles without errors',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি জেনেরিক `toArray<T>(value: T | T[]): T[]` এবং `ApiResult<T>` ইন্টারফেস তৈরি করো।',
      briefEn:
        'Write a reusable generic `toArray<T>(value: T | T[]): T[]` helper alongside a typed `ApiResult<T>` interface.',
      tasksBn: [
        '`interface ApiResult<T> { ok: boolean; data: T; }` লিখো।',
        '`toArray<T>(value: T | T[]): T[]` ফাংশনে `Array.isArray(value)` চেক করে সব সময় `T[]` রিটার্ন করো।',
        'একটি স্ট্রিং ও একটি অ্যারে পাস করে টেস্ট করো।',
      ],
      tasksEn: [
        'Define `interface ApiResult<T> { ok: boolean; data: T; }`.',
        'Implement `toArray<T>(value: T | T[]): T[]` using `Array.isArray(value)`.',
        'Test it with both a single value and an array.',
      ],
      starterCode: `function toArray(value) {
  return Array.isArray(value) ? value : [value];
}

console.log(toArray("TypeScript"));
console.log(toArray([1, 2, 3]));`,
      solutionCode: `interface ApiResult<T> {
  ok: boolean;
  data: T;
}

function toArray<T>(value: T | T[]): T[] {
  return Array.isArray(value) ? value : [value];
}

const single: ApiResult<string[]> = { ok: true, data: toArray("TypeScript") };
console.log(single);
console.log(toArray([1, 2, 3]));`,
      hintBn: '`Array.isArray(value)` চেক করলে `true` শাখায় `value` হয়ে যায় `T[]`, আর `false` শাখায় `T`।',
      hintEn: '`Array.isArray(value)` narrows the union cleanly into `T[]` vs. `T`.',
    },
  },

  'generic-constraints': {
    shortTitleBn: 'জেনেরিক কনস্ট্রেইন্ট',
    shortTitleEn: 'Generic Constraints',
    exercise: {
      promptBn:
        'একটি জেনেরিক `findById` হেল্পার যেকোনো `{ id }` অবজেক্টের অ্যারে থেকে আইটেম খুঁজে আনে—নিচে **Run** করে দেখো।',
      promptEn:
        'Run a constrained `findById` helper working across any list of objects that carry an `id` field.',
      tsExample: `function findById<T extends { id: number }>(
  items: readonly T[],
  id: number
): T | undefined {
  return items.find((item) => item.id === id);
}`,
      starterCode: `function findById(items, id) {
  return items.find((item) => item.id === id);
}

const users = [
  { id: 1, name: "Rafi" },
  { id: 2, name: "Mim" },
];
console.log(findById(users, 2));
console.log(findById(users, 9));`,
      solutionCode: `function findById<T extends { id: number }>(
  items: readonly T[],
  id: number
): T | undefined {
  return items.find((item) => item.id === id);
}

const users = [
  { id: 1, name: "Rafi" },
  { id: 2, name: "Mim" },
];
console.log(findById(users, 2)); // { id: 2, name: "Mim" }`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন constraint লিখলে ফাংশনের ভেতর item.name পড়া কম্পাইল-সেফ হবে?',
          questionEn: 'Which constraint allows reading `item.name` safely inside a generic function?',
          explanationBn:
            '<T extends { name: string }> নিশ্চিত করে যে প্রতিটি আর্গুমেন্টে একটি string টাইপের name প্রপার্টি থাকবেই।',
          explanationEn:
            'Constraining T with `extends { name: string }` guarantees `.name` exists and is a string.',
          options: [
            {
              textBn: '<T extends { name: string }>',
              textEn: '<T extends { name: string }>',
              isCorrect: true,
            },
            {
              textBn: '<T = name>',
              textEn: '<T = name>',
              isCorrect: false,
            },
            {
              textBn: '<T implements string>',
              textEn: '<T implements string>',
              isCorrect: false,
            },
            {
              textBn: '<T keyof string>',
              textEn: '<T keyof string>',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][]` হেল্পার তৈরি করো যা যেকোনো অবজেক্ট তালিকা থেকে নির্দিষ্ট ফিল্ডের অ্যারে বের করে আনবে।',
      briefEn:
        'Implement a typed `pluck<T, K extends keyof T>` helper that extracts a single property from every object in a list.',
      tasksBn: [
        '`K extends keyof T` constraint ব্যবহার করো।',
        'রিটার্ন টাইপ `T[K][]` দাও।',
        'কোর্স তালিকা থেকে সব `title` এবং সব `price` বের করে টেস্ট করো।',
      ],
      tasksEn: [
        'Constrain `K` with `K extends keyof T`.',
        'Set the return type to `T[K][]`.',
        'Test extracting both `title` (`string[]`) and `price` (`number[]`).',
      ],
      starterCode: `function pluck(items, key) {
  return items.map((item) => item[key]);
}

const courses = [
  { title: "HTML", price: 0 },
  { title: "TypeScript", price: 1200 },
];
console.log(pluck(courses, "title"));
console.log(pluck(courses, "price"));`,
      solutionCode: `function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const courses = [
  { title: "HTML", price: 0 },
  { title: "TypeScript", price: 1200 },
];
const titles = pluck(courses, "title"); // string[]
const prices = pluck(courses, "price"); // number[]
console.log(titles, prices);`,
      hintBn: '`items.map((item) => item[key])` লিখলেই TypeScript রিটার্ন টাইপ নিজেই `T[K][]` হিসেবে মিলিয়ে নেয়।',
      hintEn: '`items.map((item) => item[key])` naturally satisfies the return type `T[K][]`.',
    },
  },

  'utility-types-1': {
    shortTitleBn: 'ইউটিলিটি টাইপস I',
    shortTitleEn: 'Utility Types I',
    exercise: {
      promptBn:
        '`Record` ব্যবহার করে স্ট্যাটাস ব্যাজের রঙ বের করার উদাহরণটি নিচে **Run** করে দেখো।',
      promptEn:
        'Use a `Record`-style lookup map to resolve badge colors cleanly in the sandbox.',
      tsExample: `type Status = "todo" | "doing" | "done";
const COLORS: Record<Status, string> = {
  todo: "#94a3b8",
  doing: "#f59e0b",
  done: "#22c55e",
};`,
      starterCode: `const COLORS = {
  todo: "#94a3b8",
  doing: "#f59e0b",
  done: "#22c55e",
};

console.log("doing color:", COLORS.doing);
console.log("done color:", COLORS.done);`,
      solutionCode: `type Status = "todo" | "doing" | "done";
const COLORS: Record<Status, string> = {
  todo: "#94a3b8",
  doing: "#f59e0b",
  done: "#22c55e",
};

console.log("doing:", COLORS.doing);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ইউটিলিটি টাইপটি একটি ইন্টারফেসের সব optional (?) ফিল্ডকে আবশ্যিক করে দেয়?',
          questionEn: 'Which utility type converts every optional (?) property into a required one?',
          explanationBn:
            'Required<T> দিলে ইন্টারফেসের সব ? উঠে যায় এবং প্রতিটি প্রপার্টি দিতেই হয়।',
          explanationEn:
            'Required<T> strips optional modifiers from all properties of T.',
          options: [
            {
              textBn: 'Required<T>',
              textEn: 'Required<T>',
              isCorrect: true,
            },
            {
              textBn: 'Partial<T>',
              textEn: 'Partial<T>',
              isCorrect: false,
            },
            {
              textBn: 'Readonly<T>',
              textEn: 'Readonly<T>',
              isCorrect: false,
            },
            {
              textBn: 'Pick<T>',
              textEn: 'Pick<T>',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `Task` টাইপের জন্য `Partial<Task>` দিয়ে `patchTask` ফাংশন এবং `Record<Priority, string>` লেবেল ম্যাপ বানাও।',
      briefEn:
        'Write an immutable `patchTask` helper using `Partial<Task>` plus an exhaustive `Record<Priority, string>` label map.',
      tasksBn: [
        '`type Priority = "low" | "medium" | "high";` ডিক্লেয়ার করো।',
        '`PRIORITY_LABEL: Record<Priority, string>` তৈরি করো।',
        '`patchTask(task: Readonly<Task>, patch: Partial<Task>): Task` ফাংশনে স্প্রেড করে নতুন অবজেক্ট রিটার্ন করো।',
      ],
      tasksEn: [
        'Define `type Priority = "low" | "medium" | "high";`.',
        'Create `PRIORITY_LABEL: Record<Priority, string>`.',
        'Implement `patchTask(task: Readonly<Task>, patch: Partial<Task>): Task`.',
      ],
      starterCode: `const PRIORITY_LABEL = {
  low: "কম",
  medium: "মাঝারি",
  high: "জরুরি",
};

function patchTask(task, patch) {
  return { ...task, ...patch };
}

const t = { id: 1, title: "Write tests", priority: "low", done: false };
console.log(patchTask(t, { done: true, priority: "high" }));`,
      solutionCode: `type Priority = "low" | "medium" | "high";

interface Task {
  id: number;
  title: string;
  priority: Priority;
  done: boolean;
}

const PRIORITY_LABEL: Record<Priority, string> = {
  low: "কম",
  medium: "মাঝারি",
  high: "জরুরি",
};

function patchTask(task: Readonly<Task>, patch: Partial<Task>): Task {
  return { ...task, ...patch };
}

const t: Task = { id: 1, title: "Write tests", priority: "low", done: false };
const next = patchTask(t, { done: true, priority: "high" });
console.log(next.title, PRIORITY_LABEL[next.priority], next.done);`,
      hintBn: '`{ ...task, ...patch }` লিখলে পুরোনো `task` অবজেক্ট বদলায় না এবং `patch`-এর মানগুলো নতুন অবজেক্টে ওভাররাইড হয়।',
      hintEn: 'Spreading `{ ...task, ...patch }` creates a fresh updated task without mutating the original.',
    },
  },

  'utility-types-2': {
    shortTitleBn: 'ইউটিলিটি টাইপস II',
    shortTitleEn: 'Utility Types II',
    exercise: {
      promptBn:
        '`Omit` দিয়ে নতুন প্রোডাক্ট তৈরির সময় `id` বাদ রেখে সেটিকে `createProduct` ফাংশনে পাঠানোর প্যাটার্নটি **Run** করে দেখো।',
      promptEn:
        'Test omitting a server-generated `id` field when creating a new product object.',
      tsExample: `interface Product {
  id: string;
  name: string;
  price: number;
}

type NewProduct = Omit<Product, "id">;`,
      starterCode: `let nextId = 1;
function createProduct(input) {
  return { id: "prod-" + nextId++, ...input };
}

console.log(createProduct({ name: "Keyboard", price: 1800 }));
console.log(createProduct({ name: "Mouse", price: 650 }));`,
      solutionCode: `interface Product {
  id: string;
  name: string;
  price: number;
}

type NewProduct = Omit<Product, "id">;

let nextId = 1;
function createProduct(input: NewProduct): Product {
  return { id: \`prod-\${nextId++}\`, ...input };
}

console.log(createProduct({ name: "Keyboard", price: 1800 }));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Parameters<typeof fn> কী রিটার্ন করে?',
          questionEn: 'What type does `Parameters<typeof fn>` produce?',
          explanationBn:
            'Parameters<typeof fn> ফাংশনটির সব প্যারামিটারের টাইপ একটি tuple হিসেবে বের করে আনে।',
          explanationEn:
            'Parameters extracts a function’s parameter list as a typed tuple.',
          options: [
            {
              textBn: 'ফাংশনের প্যারামিটারগুলোর একটি tuple টাইপ',
              textEn: 'A tuple type containing the function’s parameters',
              isCorrect: true,
            },
            {
              textBn: 'ফাংশনের রিটার্ন টাইপ',
              textEn: 'Only the return type of the function',
              isCorrect: false,
            },
            {
              textBn: 'ফাংশনের সব লোকাল ভ্যারিয়েবল',
              textEn: 'All local variables inside the function body',
              isCorrect: false,
            },
            {
              textBn: 'একটি boolean',
              textEn: 'A boolean flag',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `Article` ইন্টারফেস থেকে `Pick` দিয়ে কার্ড প্রিভিউ টাইপ এবং `Omit` দিয়ে ক্রিয়েট ইনপুট টাইপ বানাও।',
      briefEn:
        'Derive both `ArticlePreview` (with `Pick`) and `CreateArticleInput` (with `Omit`) from a single `Article` model.',
      tasksBn: [
        '`interface Article` এ `id`, `title`, `summary`, `body`, `published` ফিল্ড রাখো।',
        '`type ArticlePreview = Pick<Article, "id" | "title" | "summary">;` তৈরি করো।',
        '`type CreateArticleInput = Omit<Article, "id" | "published">;` তৈরি করে `toPreview()` ফাংশন লিখো।',
      ],
      tasksEn: [
        'Define `Article` with `id`, `title`, `summary`, `body`, and `published`.',
        'Derive `ArticlePreview` with `Pick` and `CreateArticleInput` with `Omit`.',
        'Write `toPreview(article: Article): ArticlePreview`.',
      ],
      starterCode: `function toPreview(article) {
  return {
    id: article.id,
    title: article.title,
    summary: article.summary,
  };
}

console.log(toPreview({
  id: 1,
  title: "TS Utilities",
  summary: "Reuse types cleanly",
  body: "Full text...",
  published: true,
}));`,
      solutionCode: `interface Article {
  id: number;
  title: string;
  summary: string;
  body: string;
  published: boolean;
}

type ArticlePreview = Pick<Article, "id" | "title" | "summary">;
type CreateArticleInput = Omit<Article, "id" | "published">;

function toPreview(article: Article): ArticlePreview {
  return {
    id: article.id,
    title: article.title,
    summary: article.summary,
  };
}

const draft: CreateArticleInput = {
  title: "TS Utilities",
  summary: "Reuse types cleanly",
  body: "Full text...",
};
console.log(toPreview({ id: 1, published: false, ...draft }));`,
      hintBn: '`Pick` কেবল রাখা ফিল্ডগুলো নেয়, আর `Omit` বাদ দেওয়া ফিল্ডগুলো ছাড়া বাকি সব রাখে।',
      hintEn: '`Pick` chooses the keys to keep; `Omit` chooses the keys to remove.',
    },
  },

  'modules-tsconfig': {
    shortTitleBn: 'মডিউল ও tsconfig',
    shortTitleEn: 'Modules & tsconfig',
    exercise: {
      promptBn:
        'একটি ইউজার ফরম্যাটার হেল্পার দেখো যা অন্য ফাইল থেকে `import type` করা টাইপ নিয়ে কাজ করে—নিচে **Run** চাপো।',
      promptEn:
        'Run a simple helper module function that operates cleanly after type-only imports are erased.',
      tsExample: `// user.ts
export interface User { id: number; name: string; }
// app.ts
import type { User } from "./user";
export function labelUser(u: User): string { return \`\${u.name} (#\${u.id})\`; }`,
      starterCode: `function labelUser(u) {
  return u.name + " (#" + u.id + ")";
}

console.log(labelUser({ id: 12, name: "Tariq" }));`,
      solutionCode: `export interface User {
  id: number;
  name: string;
}

export function labelUser(u: User): string {
  return \`\${u.name} (#\${u.id})\`;
}

console.log(labelUser({ id: 12, name: "Tariq" }));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'tsconfig.json-এ paths: { "@/*": ["./src/*"] } দেওয়ার সুবিধা কী?',
          questionEn: 'What does `paths: { "@/*": ["./src/*"] }` improve in a TypeScript repo?',
          explanationBn:
            'এটি গভীর ../../../ ফোল্ডার পাথের বদলে পরিষ্কার @/lib/... বা @/components/... ইমপোর্ট পাথ লিখতে দেয়।',
          explanationEn:
            'Path aliases replace fragile relative imports like `../../../` with clean `@/` paths.',
          options: [
            {
              textBn: 'লম্বা ../../../ পাথের বদলে ক্লিন @/ ইমপোর্ট লেখা যায়',
              textEn: 'Replaces messy ../../../ paths with clean @/ imports',
              isCorrect: true,
            },
            {
              textBn: 'ফাইলের সাইজ অর্ধেক হয়',
              textEn: 'Cuts file size in half',
              isCorrect: false,
            },
            {
              textBn: 'strict মোড বন্ধ হয়ে যায়',
              textEn: 'Disables strict mode',
              isCorrect: false,
            },
            {
              textBn: 'npm install আর লাগে না',
              textEn: 'Removes the need for npm install',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট প্রজেক্টের জন্য প্রোডাকশন-মানের `tsconfig.json` সাজাও এবং `noUncheckedIndexedAccess` চালু রেখে নিরাপদ `getFirst()` লিখো।',
      briefEn:
        'Configure a modern `tsconfig.json` with `noUncheckedIndexedAccess` and write a safe `getFirst` helper handling `undefined`.',
      tasksBn: [
        '`strict: true`, `noUncheckedIndexedAccess: true`, `skipLibCheck: true` সেট করো।',
        '`getFirst<T>(list: readonly T[], fallback: T): T` লিখো।',
        '`list[0] !== undefined` চেক করে রিটার্ন করো।',
      ],
      tasksEn: [
        'Enable `strict`, `noUncheckedIndexedAccess`, and `skipLibCheck`.',
        'Implement `getFirst<T>(list: readonly T[], fallback: T): T`.',
        'Handle `undefined` explicitly before returning.',
      ],
      starterCode: `function getFirst(list, fallback) {
  const first = list[0];
  return first !== undefined ? first : fallback;
}

console.log(getFirst(["a", "b"], "none"));
console.log(getFirst([], "none"));`,
      solutionCode: `/* tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true
  }
}
*/

function getFirst<T>(list: readonly T[], fallback: T): T {
  const first = list[0];
  return first !== undefined ? first : fallback;
}

console.log(getFirst(["a", "b"], "none")); // "a"
console.log(getFirst([], "none"));         // "none"`,
      hintBn: '`first ?? fallback` লিখলেও হবে, তবে `first !== undefined` চেকটি `null` মান অক্ষত রাখে।',
      hintEn: 'Checking `first !== undefined` preserves valid `null` entries when a list intentionally holds `null`.',
    },
  },

  'async-fetch': {
    shortTitleBn: 'Async ও Fetch',
    shortTitleEn: 'Async & Fetch',
    exercise: {
      promptBn:
        'একটি mock `Promise` থেকে ইউজার ডেটা এনে `res.ok` চেক করার ফ্লোটি নিচে **Run** করে দেখো।',
      promptEn:
        'Simulate checking `res.ok` before parsing async JSON inside the live sandbox.',
      tsExample: `interface UserDto { id: number; name: string; }

async function loadUser(mockRes: { ok: boolean; status: number; json: () => Promise<unknown> }): Promise<UserDto> {
  if (!mockRes.ok) throw new Error(\`HTTP \${mockRes.status}\`);
  return (await mockRes.json()) as UserDto;
}`,
      starterCode: `async function fakeResponse(ok) {
  return {
    ok,
    status: ok ? 200 : 404,
    json: async () => ({ id: 1, name: "Sadia" }),
  };
}

async function run() {
  const res = await fakeResponse(true);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const user = await res.json();
  console.log("Loaded:", user.name);
}

run();`,
      solutionCode: `interface UserDto {
  id: number;
  name: string;
}

function isUserDto(raw: unknown): raw is UserDto {
  if (typeof raw !== "object" || raw === null) return false;
  const obj = raw as Record<string, unknown>;
  return typeof obj.id === "number" && typeof obj.name === "string";
}

async function loadUser(res: { ok: boolean; status: number; json: () => Promise<unknown> }): Promise<UserDto> {
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const data: unknown = await res.json();
  if (!isUserDto(data)) throw new Error("Invalid user payload");
  return data;
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'const data = await res.json(); লিখলে data-র টাইপ হিসেবে কোনটি নেওয়া সবচেয়ে নিরাপদ?',
          questionEn: 'What is the safest initial type for `const data = await res.json()`?',
          explanationBn:
            'API রেসপন্স যাচাই করার আগে তার আসল আকার নিশ্চিত নয়—তাই unknown ধরে তারপর গার্ড/Zod দিয়ে যাচাই করা সবচেয়ে নিরাপদ।',
          explanationEn:
            'Typing unvalidated JSON as `unknown` forces you to check its shape before reading properties.',
          options: [
            {
              textBn: 'unknown (যাচাইয়ের আগে)',
              textEn: 'unknown (until validated)',
              isCorrect: true,
            },
            {
              textBn: 'any',
              textEn: 'any',
              isCorrect: false,
            },
            {
              textBn: 'never',
              textEn: 'never',
              isCorrect: false,
            },
            {
              textBn: 'boolean',
              textEn: 'boolean',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি জেনেরিক `fetchJson<T>(url: string, guard: (val: unknown) => val is T): Promise<T>` হেল্পার তৈরি করো যা HTTP স্ট্যাটাস ও JSON শেপ দুটোই যাচাই করবে।',
      briefEn:
        'Write a generic `fetchJson<T>` wrapper checking both `res.ok` and a runtime type guard before returning `T`.',
      tasksBn: [
        '`!res.ok` হলে স্পষ্ট `Error` থ্রো করো।',
        '`await res.json()`-কে `unknown` হিসেবে ধরো।',
        '`guard(raw)` `false` হলে এরর থ্রো করো, নইলে `raw` রিটার্ন করো।',
      ],
      tasksEn: [
        'Throw an `Error` if `!res.ok`.',
        'Assign `await res.json()` to `unknown`.',
        'Run `guard(raw)` and throw if validation fails.',
      ],
      starterCode: `async function fetchJson(url, guard) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Request failed: " + res.status);
  const raw = await res.json();
  if (!guard(raw)) throw new Error("Invalid JSON shape");
  return raw;
}`,
      solutionCode: `async function fetchJson<T>(
  url: string,
  guard: (val: unknown) => val is T
): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(\`Request failed: \${res.status}\`);
  }
  const raw: unknown = await res.json();
  if (!guard(raw)) {
    throw new Error("Invalid JSON shape");
  }
  return raw;
}`,
      hintBn: 'গার্ড প্যারামিটারটির রিটার্ন টাইপ `(val: unknown) => val is T` হলেই `return raw;` সরাসরি `T` হিসেবে পাস করবে!',
      hintEn: 'Because `guard` returns `val is T`, TypeScript narrows `raw` to `T` right after the `if (!guard(raw))` check.',
    },
  },

  'dom-events': {
    shortTitleBn: 'DOM ও ইভেন্টস',
    shortTitleEn: 'DOM & Events',
    exercise: {
      promptBn:
        'একটি বাটনে ক্লিক করে কাউন্টার আপডেট করার নিরাপদ `if (btn && countEl)` প্যাটার্নটি নিচে **Run** করে দেখো।',
      promptEn:
        'Run a null-safe DOM click counter verifying both elements exist before attaching the listener.',
      tsExample: `const btn = document.querySelector<HTMLButtonElement>("#incBtn");
const countEl = document.querySelector<HTMLSpanElement>("#count");
let count = 0;

if (btn && countEl) {
  btn.addEventListener("click", (e: MouseEvent) => {
    count += 1;
    countEl.textContent = String(count);
  });
}`,
      starterCode: `let count = 0;
function simulateClick() {
  count += 1;
  console.log("Clicks:", count);
}
simulateClick();
simulateClick();`,
      solutionCode: `const btn = document.querySelector<HTMLButtonElement>("#incBtn");
const countEl = document.querySelector<HTMLSpanElement>("#count");
let count = 0;

if (btn && countEl) {
  btn.addEventListener("click", (_e: MouseEvent) => {
    count += 1;
    countEl.textContent = String(count);
  });
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'keydown ইভেন্ট লিসেনারের event প্যারামিটারের টাইপ কোনটি?',
          questionEn: 'What is the event type for a `keydown` listener?',
          explanationBn:
            'কীবোর্ড চাপার ইভেন্টগুলো KeyboardEvent টাইপের হয়, যেখানে e.key ও e.code পাওয়া যায়।',
          explanationEn:
            'Keyboard listeners receive a KeyboardEvent containing properties like e.key and e.ctrlKey.',
          options: [
            {
              textBn: 'KeyboardEvent',
              textEn: 'KeyboardEvent',
              isCorrect: true,
            },
            {
              textBn: 'MouseEvent',
              textEn: 'MouseEvent',
              isCorrect: false,
            },
            {
              textBn: 'SubmitEvent',
              textEn: 'SubmitEvent',
              isCorrect: false,
            },
            {
              textBn: 'InputData',
              textEn: 'InputData',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `setupEnterShortcut(selector: string, onEnter: () => void): void` হেল্পার লিখো যা ইনপুটে `Enter` চাপলেই কলব্যাক চালাবে।',
      briefEn:
        'Write `setupEnterShortcut(selector: string, onEnter: () => void): void` to safely bind an `Enter` key listener.',
      tasksBn: [
        '`document.querySelector<HTMLInputElement>(selector)` দিয়ে ইনপুট খুঁজো।',
        '`if (!input) return;` দিয়ে `null` গার্ড করো।',
        '`keydown` লিসেনারে `event: KeyboardEvent` ব্যবহার করে `event.key === "Enter"` চেক করো।',
      ],
      tasksEn: [
        'Query with `document.querySelector<HTMLInputElement>(selector)`.',
        'Return early if `!input` (no `!` assertion).',
        'Listen for `keydown` with `KeyboardEvent` and invoke `onEnter()` when `event.key === "Enter"`.',
      ],
      starterCode: `function setupEnterShortcut(selector, onEnter) {
  const input = document.querySelector(selector);
  if (!input) return;
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      onEnter();
    }
  });
}`,
      solutionCode: `function setupEnterShortcut(selector: string, onEnter: () => void): void {
  const input = document.querySelector<HTMLInputElement>(selector);
  if (!input) return;

  input.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      onEnter();
    }
  });
}`,
      hintBn: '`if (!input) return;` লিখলেই বাকি ফাংশনে `input` আর `null` নয়—সরাসরি `HTMLInputElement` হয়ে যায়।',
      hintEn: 'An early `if (!input) return;` narrows `input` to `HTMLInputElement` for the rest of the function.',
    },
  },

  'error-handling': {
    shortTitleBn: 'এরর হ্যান্ডলিং',
    shortTitleEn: 'Error Handling',
    exercise: {
      promptBn:
        'নিরাপদ `getErrorMessage(err)` ফাংশনে `Error`, `string`, ও অজানা অবজেক্ট পাঠিয়ে নিচে **Run** করে দেখো।',
      promptEn:
        'Test `getErrorMessage` against an `Error` instance, a thrown string, and an unknown object.',
      tsExample: `function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unknown error";
}`,
      starterCode: `function getErrorMessage(err) {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unknown error";
}

console.log(getErrorMessage(new Error("DB offline")));
console.log(getErrorMessage("Timeout"));
console.log(getErrorMessage({ code: 500 }));`,
      solutionCode: `function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unknown error";
}

console.log(getErrorMessage(new Error("DB offline")));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Result<T> প্যাটার্নটি কোন ধরনের ব্যর্থতার ক্ষেত্রে সবচেয়ে কার্যকর?',
          questionEn: 'When is returning a `Result<T>` discriminated union most helpful?',
          explanationBn:
            'ফর্ম ভ্যালিডেশন বা নম্বর পার্সিংয়ের মতো প্রত্যাশিত ব্যর্থতায় Exception থ্রো না করে { ok: false, error } রিটার্ন করলে কলারকে পরিষ্কারভাবে দুই অবস্থাই হ্যান্ডেল করতে হয়।',
          explanationEn:
            'Returning `{ ok: true, data } | { ok: false, error }` makes expected failures explicit in the return type.',
          options: [
            {
              textBn: 'ভ্যালিডেশন বা পার্সিংয়ের মতো প্রত্যাশিত ব্যর্থতা স্পষ্টভাবে রিটার্ন করতে',
              textEn: 'When returning expected failures (like validation or parsing) explicitly',
              isCorrect: true,
            },
            {
              textBn: 'CSS স্টাইল লোড করতে',
              textEn: 'When loading CSS stylesheets',
              isCorrect: false,
            },
            {
              textBn: 'অ্যারে সর্ট করতে',
              textEn: 'When sorting arrays',
              isCorrect: false,
            },
            {
              textBn: 'strict মোড বন্ধ করতে',
              textEn: 'When disabling strict mode',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`safeJsonParse<T>(text: string): Result<T>` ফাংশন লিখো যা কখনো ক্র্যাশ না করে `{ ok: true, data }` অথবা `{ ok: false, error }` রিটার্ন করবে।',
      briefEn:
        'Implement `safeJsonParse<T>(text: string): Result<T>` that catches invalid JSON safely using `err: unknown`.',
      tasksBn: [
        '`type Result<T> = { ok: true; data: T } | { ok: false; error: string };` তৈরি করো।',
        '`try` ব্লকে `JSON.parse(text) as T` রিটার্ন করো।',
        '`catch (err: unknown)` ব্লকে `err instanceof Error` চেক করে `{ ok: false, error }` রিটার্ন করো।',
      ],
      tasksEn: [
        'Define `type Result<T> = { ok: true; data: T } | { ok: false; error: string };`.',
        'Parse inside `try` and return `{ ok: true, data }`.',
        'Catch `err: unknown` and return `{ ok: false, error }` cleanly.',
      ],
      starterCode: `function safeJsonParse(text) {
  try {
    return { ok: true, data: JSON.parse(text) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invalid JSON" };
  }
}

console.log(safeJsonParse('{"ok":true}'));
console.log(safeJsonParse('{oops'));`,
      solutionCode: `type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function safeJsonParse<T = unknown>(text: string): Result<T> {
  try {
    return { ok: true, data: JSON.parse(text) as T };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Invalid JSON";
    return { ok: false, error: message };
  }
}

console.log(safeJsonParse<{ ok: boolean }>('{"ok":true}'));
console.log(safeJsonParse("{oops"));`,
      hintBn: 'ডিফল্ট জেনেরিক `<T = unknown>` রাখলে কলার কিছু না বলে দিলেও ফলাফল নিরাপদ `unknown` হিসেবেই থাকে।',
      hintEn: 'Defaulting `<T = unknown>` keeps callers safe even when they skip providing a type argument.',
    },
  },

  'best-practices': {
    shortTitleBn: 'বেস্ট প্র্যাকটিস',
    shortTitleEn: 'Best Practices',
    exercise: {
      promptBn:
        'একটি অগোছালো ফাংশনকে ক্লিন ও ইমমিউটেবল ফর্মে রূপান্তর করার উদাহরণটি নিচে **Run** করে দেখো।',
      promptEn:
        'Compare mutating input arrays against returning a fresh sorted copy inside the sandbox.',
      tsExample: `function sortScores(scores: readonly number[]): number[] {
  return [...scores].sort((a, b) => b - a);
}`,
      starterCode: `const scores = [45, 92, 68, 81];
const ranked = [...scores].sort((a, b) => b - a);

console.log("মূল তালিকা (অপরিবর্তিত):", scores);
console.log("র‍্যাংকিং:", ranked);`,
      solutionCode: `function sortScores(scores: readonly number[]): number[] {
  return [...scores].sort((a, b) => b - a);
}

const scores: readonly number[] = [45, 92, 68, 81];
console.log("Original:", scores);
console.log("Ranked:", sortScores(scores));`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ফাংশন প্যারামিটার টাইপটি মূল অ্যারেটি দুর্ঘটনাবশত mutate করা থেকে রক্ষা করে?',
          questionEn: 'Which parameter type protects the caller’s array from accidental mutation?',
          explanationBn:
            'readonly number[] ব্যবহার করলে ফাংশনের ভেতরে সরাসরি .push() বা .sort() কল করা যায় না।',
          explanationEn:
            'Marking the parameter `readonly number[]` prevents accidental `.push()`, `.pop()`, or `.sort()` mutations.',
          options: [
            {
              textBn: 'readonly number[]',
              textEn: 'readonly number[]',
              isCorrect: true,
            },
            {
              textBn: 'number[]',
              textEn: 'number[]',
              isCorrect: false,
            },
            {
              textBn: 'any[]',
              textEn: 'any[]',
              isCorrect: false,
            },
            {
              textBn: 'Array<any>',
              textEn: 'Array<any>',
              isCorrect: false,
            },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `any`-ভরা পুরোনো কোড স্নিপেটকে ক্লিন, ইমমিউটেবল, strict TypeScript-এ রিফ্যাক্টর করো।',
      briefEn:
        'Refactor an `any`-heavy helper into clean, strict, immutable TypeScript using `readonly`, unions, and inference.',
      tasksBn: [
        'সব `any` সরিয়ে স্পষ্ট `Student` ইন্টারফেস লিখো।',
        'প্যারামিটারে `readonly Student[]` ব্যবহার করো।',
        '`topPerformers(list, minScore = 80): string[]` ফাংশনে চেইন করে শুধু নামগুলো রিটার্ন করো।',
      ],
      tasksEn: [
        'Replace every `any` with a proper `Student` interface.',
        'Accept `readonly Student[]` without mutating it.',
        'Return only the names (`string[]`) of students scoring `>= minScore`.',
      ],
      starterCode: `function topPerformers(list, minScore = 80) {
  return list
    .filter((s) => s.score >= minScore)
    .map((s) => s.name);
}

const students = [
  { name: "Rafi", score: 88 },
  { name: "Mim", score: 74 },
  { name: "Nadia", score: 93 },
];
console.log(topPerformers(students));`,
      solutionCode: `interface Student {
  readonly name: string;
  readonly score: number;
}

function topPerformers(list: readonly Student[], minScore = 80): string[] {
  return list
    .filter((s) => s.score >= minScore)
    .map((s) => s.name);
}

const students: readonly Student[] = [
  { name: "Rafi", score: 88 },
  { name: "Mim", score: 74 },
  { name: "Nadia", score: 93 },
];
console.log(topPerformers(students)); // ["Rafi", "Nadia"]`,
      hintBn: 'আগে ডেটার `interface Student` লিখো—তারপর `.filter()` ও `.map()` নিজে থেকেই রিটার্ন টাইপ `string[]` পেয়ে যাবে।',
      hintEn: 'Write `interface Student` first and `.filter().map()` will automatically infer `string[]`.',
    },
  },
}


