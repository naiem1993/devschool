import type { TsChapterDef } from './types'

/**
 * TypeScript Batch 6 (Lessons 26–30 — Course Complete!):
 *   26. async-fetch              — TS Async & Fetch API
 *   27. dom-events               — TS DOM & Events
 *   28. error-handling           — TS Error Handling
 *   29. best-practices           — TS Best Practices
 *   30. expense-tracker-project  — TS Expense Tracker Project (single-page capstone)
 *
 * Voice & rules: see /memory.md.
 * Never call blocking window.alert() inside TryIt sandboxes.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const TS_BATCH_06: TsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 26. TS Async & Fetch API
  // ────────────────────────────────────────────────────────────
  {
    slug: 'async-fetch',
    groupKey: 'ts-real-world',
    sortOrder: 26,
    titleBn: 'TS Async ও Fetch API',
    titleEn: 'TS Async & Fetch API',
    contentBn: `বাস্তব ওয়েব অ্যাপে সবচেয়ে বেশি টাইপের দরকার হয় API থেকে ডেটা আনার সময়। TypeScript-এ যেকোনো \`async\` ফাংশন সব সময় **\`Promise<T>\`** রিটার্ন করে—যেখানে \`T\` হলো রেসপন্সের ডেটার আসল টাইপ।

## \`async\` ফাংশন ও নিরাপদ \`fetch\`

\`\`\`ts
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch("https://example.com/api/todos");
  if (!res.ok) {
    throw new Error(\`HTTP error: \${res.status}\`);
  }

  const raw: unknown = await res.json();
  if (!Array.isArray(raw)) {
    throw new Error("Expected an array of todos");
  }
  return raw as Todo[];
}
\`\`\`

খেয়াল করো, \`res.json()\` সরাসরি \`Todo[]\` হিসেবে বিশ্বাস না করে আগে \`unknown\` হিসেবে নিয়ে অন্তত \`Array.isArray(raw)\` চেক করা হয়েছে!

## লাইভ রানটাইম উদাহরণ (TryIt)

অফলাইন বা নেটওয়ার্ক ঝামেলা ছাড়াই \`async/await\` ফ্লো বুঝতে একটি mock Promise চালিয়ে দেখো (**Run** চাপো):

\`\`\`js
function fakeFetchTodo() {
  return Promise.resolve({
    id: 1,
    title: "TypeScript প্রজেক্ট শেষ করো",
    completed: false,
  });
}

async function loadAndShow() {
  const todo = await fakeFetchTodo();
  const status = todo.completed ? "✅ শেষ" : "⏳ বাকি";
  console.log("#" + todo.id, todo.title, "→", status);
}

loadAndShow();
\`\`\`

[[warn]]
\`fetch()\` কিন্তু \`404\` বা \`500\` এরর পেলে নিজে থেকে \`catch\` ব্লকে যায় না! তাই সব সময় **\`if (!res.ok) throw new Error(...)\`** চেকটা লিখবে।
[[/warn]]

[[tip]]
বড় প্রোডাকশন অ্যাপে \`raw as Todo[]\` করার বদলে **Zod** বা কাস্টম type guard দিয়ে প্রতিটি ফিল্ড চেক করে নিলে API হঠাৎ বদলে গেলেও সাথে সাথে পরিষ্কার এরর পাবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Real apps spend half their life fetching data over the network. In TypeScript, every \`async\` function wraps its return value inside **\`Promise<T>\`**, telling callers the exact shape they will receive after \`await\`.

## Typing \`async\` helpers and checking \`res.ok\`

\`\`\`ts
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch("https://example.com/api/todos");
  if (!res.ok) {
    throw new Error(\`HTTP error: \${res.status}\`);
  }

  const raw: unknown = await res.json();
  if (!Array.isArray(raw)) {
    throw new Error("Expected an array of todos");
  }
  return raw as Todo[];
}
\`\`\`

Notice how we store \`await res.json()\` in \`unknown\` first and verify the basic shape before returning it.

## Try the \`async / await\` flow live

Hit **Run** to execute a self-contained mocked fetch promise:

\`\`\`js
function fakeFetchTodo() {
  return Promise.resolve({
    id: 1,
    title: "Finish TypeScript capstone",
    completed: false,
  });
}

async function loadAndShow() {
  const todo = await fakeFetchTodo();
  const status = todo.completed ? "✅ Done" : "⏳ Pending";
  console.log("#" + todo.id, todo.title, "→", status);
}

loadAndShow();
\`\`\`

[[warn]]
\`fetch()\` does **not** reject on HTTP \`404\` or \`500\` responses—only on network failures. Always check \`if (!res.ok)\` before parsing the body.
[[/warn]]

[[tip]]
In production APIs, replace \`raw as Todo[]\` with a runtime validator (like Zod or a custom type predicate) so unexpected backend changes fail loudly instead of silently breaking your UI.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি async ফাংশন string রিটার্ন করলে TypeScript-এ তার সঠিক রিটার্ন টাইপ কী?',
        questionEn: 'What is the proper return type of an async function that returns a string?',
        explanationBn:
          'যেকোনো async ফাংশন রিটার্ন ভ্যালুকে সব সময় Promise-এ মুড়িয়ে দেয়, তাই Promise<string>।',
        explanationEn:
          'Every async function automatically wraps its return value inside a Promise, so the return type is Promise<string>.',
        options: [
          {
            textBn: 'Promise<string>',
            textEn: 'Promise<string>',
            isCorrect: true,
          },
          {
            textBn: 'string',
            textEn: 'string',
            isCorrect: false,
          },
          {
            textBn: 'Async<string>',
            textEn: 'Async<string>',
            isCorrect: false,
          },
          {
            textBn: 'string | Promise',
            textEn: 'string | Promise',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'fetch() ব্যবহার করার সময় res.ok চেক করা জরুরি কেন?',
        questionEn: 'Why should you always check `if (!res.ok)` after calling fetch()?',
        explanationBn:
          'সার্ভার 404 বা 500 দিলেও fetch() Promise reject করে না; res.ok চেক না করলে ভুল এরর পেজকে JSON হিসেবে পার্স করতে গিয়ে ক্র্যাশ হতে পারে।',
        explanationEn:
          'fetch() only rejects on network errors, not HTTP 404/500 responses—checking res.ok catches failed HTTP statuses early.',
        options: [
          {
            textBn: 'কারণ 404 বা 500 এররেও fetch() নিজে থেকে catch ব্লকে যায় না',
            textEn: 'Because HTTP 404 and 500 responses do not automatically reject fetch()',
            isCorrect: true,
          },
          {
            textBn: 'res.ok ছাড়া ব্রাউজার রিকোয়েস্ট পাঠায় না',
            textEn: 'Browsers refuse to send requests without res.ok',
            isCorrect: false,
          },
          {
            textBn: 'এটি ইন্টারনেট স্পিড বাড়ায়',
            textEn: 'It speeds up network throughput',
            isCorrect: false,
          },
          {
            textBn: 'এটি CORS বন্ধ করে দেয়',
            textEn: 'It disables CORS automatically',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 27. TS DOM & Events
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dom-events',
    groupKey: 'ts-real-world',
    sortOrder: 27,
    titleBn: 'TS DOM ও ইভেন্টস',
    titleEn: 'TS DOM & Events',
    contentBn: `ব্রাউজারের DOM নিয়ে কাজ করতে গিয়ে আমরা প্রায়ই \`null\` এরর বা ভুল এলিমেন্টের প্রপার্টি (\`.value\` কিন্তু \`<div>\`-এ নেই!) পড়ে ফেলি। TypeScript জেনেরিক **\`querySelector<T>\`** এবং ইভেন্ট টাইপ দিয়ে এই ভুলগুলো আগেই আটকে দেয়।

## নিরাপদ DOM সিলেকশন ও ইভেন্ট টাইপ

\`\`\`ts
const form = document.querySelector<HTMLFormElement>("#signupForm");
const emailInput = document.querySelector<HTMLInputElement>("#email");
const output = document.querySelector<HTMLParagraphElement>("#msg");

if (form && emailInput && output) {
  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    output.textContent = \`ইমেইল পাওয়া গেছে: \${emailInput.value.trim()}\`;
  });
}
\`\`\`

## সাধারণ DOM ইভেন্ট টাইপের তালিকা

| ইভেন্ট | TypeScript টাইপ |
| :--- | :--- |
| \`"click"\` | \`MouseEvent\` |
| \`"submit"\` | \`SubmitEvent\` |
| \`"keydown"\` / \`"keyup"\` | \`KeyboardEvent\` |
| \`"input"\` / \`"change"\` | \`Event\` (টার্গেট হিসেবে \`HTMLInputElement\`) |

## লাইভ রানটাইম প্র্যাকটিস (TryIt)

নিচের HTML/JS ফর্মটা **Run** করে নাম লিখে বাটনে ক্লিক করে দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <body style="font-family:sans-serif;padding:12px;">
    <form id="greetForm" style="display:flex;gap:8px;flex-wrap:wrap;">
      <input id="nameInput" placeholder="তোমার নাম লিখো" style="padding:8px;border-radius:6px;border:1px solid #64748b;" />
      <button type="submit" style="padding:8px 14px;border:0;border-radius:6px;background:#22c55e;color:#050806;font-weight:bold;cursor:pointer;">সাবমিট</button>
    </form>
    <p id="msg" style="margin-top:10px;font-weight:600;"></p>
    <script>
      const form = document.querySelector("#greetForm");
      const input = document.querySelector("#nameInput");
      const msg = document.querySelector("#msg");

      if (form && input && msg) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = input.value.trim();
          msg.textContent = name ? "স্বাগতম, " + name + "!" : "আগে একটি নাম লিখো!";
          msg.style.color = name ? "#16a34a" : "#dc2626";
        });
      }
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`document.querySelector("#email")\` কিন্তু সব সময় \`Element | null\` রিটার্ন করে! সরাসরি \`!\` বসিয়ে না দিয়ে \`if (emailInput)\` চেক করে কাজ করা অনেক নিরাপদ—বিশেষ করে পেজে ওই এলিমেন্টটা না থাকলে ক্র্যাশ করবে না।
[[/warn]]

[[tip]]
\`event.target\` সব সময় \`EventTarget | null\` হয়, তাই \`input\` ইভেন্টে \`event.currentTarget as HTMLInputElement\` অথবা সরাসরি সিলেক্ট করা \`emailInput.value\` পড়া সবচেয়ে পরিষ্কার।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `DOM scripting is where \`null\` crashes and wrong element assumptions love to hide (like reading \`.value\` off a \`<div>\`). TypeScript’s generic **\`querySelector<T>\`** and built-in event types catch those mistakes while you type.

## Safe DOM queries and typed event listeners

\`\`\`ts
const form = document.querySelector<HTMLFormElement>("#signupForm");
const emailInput = document.querySelector<HTMLInputElement>("#email");
const output = document.querySelector<HTMLParagraphElement>("#msg");

if (form && emailInput && output) {
  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    output.textContent = \`Saved email: \${emailInput.value.trim()}\`;
  });
}
\`\`\`

## Everyday DOM event types

| Event | TypeScript type |
| :--- | :--- |
| \`"click"\` | \`MouseEvent\` |
| \`"submit"\` | \`SubmitEvent\` |
| \`"keydown"\` / \`"keyup"\` | \`KeyboardEvent\` |
| \`"input"\` / \`"change"\` | \`Event\` (read via typed \`HTMLInputElement\`) |

## Test the interactive form live

Hit **Run**, enter a name, and submit the form:

\`\`\`html
<!DOCTYPE html>
<html>
  <body style="font-family:sans-serif;padding:12px;">
    <form id="greetForm" style="display:flex;gap:8px;flex-wrap:wrap;">
      <input id="nameInput" placeholder="Enter your name" style="padding:8px;border-radius:6px;border:1px solid #64748b;" />
      <button type="submit" style="padding:8px 14px;border:0;border-radius:6px;background:#22c55e;color:#050806;font-weight:bold;cursor:pointer;">Submit</button>
    </form>
    <p id="msg" style="margin-top:10px;font-weight:600;"></p>
    <script>
      const form = document.querySelector("#greetForm");
      const input = document.querySelector("#nameInput");
      const msg = document.querySelector("#msg");

      if (form && input && msg) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = input.value.trim();
          msg.textContent = name ? "Welcome, " + name + "!" : "Please type a name first.";
          msg.style.color = name ? "#16a34a" : "#dc2626";
        });
      }
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`querySelector\` can always return \`null\`. Guard with \`if (emailInput)\` instead of forcing \`!\`—that way a refactored HTML ID never crashes the whole script.
[[/warn]]

[[tip]]
Inside \`addEventListener("keydown", (e) => ...)\`, TypeScript infers \`e\` as \`KeyboardEvent\` automatically, giving you autocomplete for \`e.key\` and \`e.ctrlKey\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইনপুট ফিল্ডের .value পড়তে কোন querySelector টাইপটি ব্যবহার করা সবচেয়ে সঠিক?',
        questionEn: 'Which generic type should you pass to querySelector for an <input> element?',
        explanationBn:
          'HTMLInputElement টাইপে .value ও .checked প্রপার্টি থাকে, আর querySelector<HTMLInputElement> নিরাপদভাবে HTMLInputElement | null রিটার্ন করে।',
        explanationEn:
          'HTMLInputElement exposes .value and .checked while preserving null safety.',
        options: [
          {
            textBn: 'document.querySelector<HTMLInputElement>("#email")',
            textEn: 'document.querySelector<HTMLInputElement>("#email")',
            isCorrect: true,
          },
          {
            textBn: 'document.querySelector<HTMLDivElement>("#email")',
            textEn: 'document.querySelector<HTMLDivElement>("#email")',
            isCorrect: false,
          },
          {
            textBn: 'document.querySelector<string>("#email")',
            textEn: 'document.querySelector<string>("#email")',
            isCorrect: false,
          },
          {
            textBn: 'document.querySelector<MouseEvent>("#email")',
            textEn: 'document.querySelector<MouseEvent>("#email")',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'form.addEventListener("submit", (e) => ...) — এখানে e-এর সঠিক টাইপ কী?',
        questionEn: 'What is the proper event type for a form submit listener?',
        explanationBn:
          'ফর্ম সাবমিট ইভেন্টের টাইপ হলো SubmitEvent।',
        explanationEn:
          'Form submit events are typed as SubmitEvent.',
        options: [
          {
            textBn: 'SubmitEvent',
            textEn: 'SubmitEvent',
            isCorrect: true,
          },
          {
            textBn: 'KeyboardEvent',
            textEn: 'KeyboardEvent',
            isCorrect: false,
          },
          {
            textBn: 'FocusEvent',
            textEn: 'FocusEvent',
            isCorrect: false,
          },
          {
            textBn: 'HTMLFormElement',
            textEn: 'HTMLFormElement',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 28. TS Error Handling
  // ────────────────────────────────────────────────────────────
  {
    slug: 'error-handling',
    groupKey: 'ts-real-world',
    sortOrder: 28,
    titleBn: 'TS এরর হ্যান্ডলিং (Error Handling)',
    titleEn: 'TS Error Handling',
    contentBn: `JavaScript-এ \`throw\` দিয়ে যেকোনো কিছু ছুঁড়ে দেওয়া যায়—একটা \`Error\`, একটি স্ট্রিং, এমনকি একটি সংখ্যাও! তাই strict TypeScript-এ \`catch (err)\` ব্লকের ভেতর \`err\`-এর টাইপ সব সময় **\`unknown\`** থাকে। সরাসরি \`err.message\` লিখতে গেলেই কম্পাইলার আটকে দেয়।

## নিরাপদ \`catch (err: unknown)\` প্যাটার্ন

\`\`\`ts
function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "অজানা একটি সমস্যা হয়েছে";
}

try {
  JSON.parse("{broken json");
} catch (err: unknown) {
  console.log("ধরা পড়েছে:", getErrorMessage(err));
}
\`\`\`

## \`Result<T>\` প্যাটার্ন (ডিসক্রিমিনেটেড ইউনিয়ন + এরর হ্যান্ডলিং!)

\`try/catch\` ছাড়াও অনেকে ফাংশন থেকে ক্লিন ফলাফল রিটার্ন করে:

\`\`\`ts
type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function safeParseNumber(raw: string): Result<number> {
  const n = Number(raw);
  if (raw.trim() === "" || Number.isNaN(n)) {
    return { ok: false, error: "বৈধ সংখ্যা দাও" };
  }
  return { ok: true, data: n };
}
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

নিচের এরর হ্যান্ডলিং ও \`Result\` প্যাটার্ন দুটোই **Run** করে দেখো:

\`\`\`js
function getErrorMessage(err) {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unknown error";
}

try {
  JSON.parse("{invalid");
} catch (err) {
  console.log("JSON Error:", getErrorMessage(err));
}

function safeParseNumber(raw) {
  const n = Number(raw);
  if (raw.trim() === "" || Number.isNaN(n)) {
    return { ok: false, error: "বৈধ সংখ্যা দাও" };
  }
  return { ok: true, data: n };
}

console.log(safeParseNumber("420"));
console.log(safeParseNumber("abc"));
\`\`\`

[[tip]]
একটি ছোট্ট \`getErrorMessage(err: unknown): string\` হেল্পার বানিয়ে প্রজেক্টের \`lib/\` ফোল্ডারে রেখে দাও—তাহলে প্রতিটি \`catch\` ব্লকে আর একই \`instanceof Error\` বারবার লিখতে হবে না!
[[/tip]]

[[warn]]
কখনোই \`catch (err: any)\` লিখবে না—যদি কোনো লাইব্রেরি স্ট্রিং বা খালি অবজেক্ট ছুঁড়ে দেয়, \`err.message\` তখন \`undefined\` হয়ে যাবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `In JavaScript, anything can be thrown—an \`Error\`, a plain string, or even \`null\`. That is why strict TypeScript types \`catch (err)\` as **\`unknown\`**, refusing to let you touch \`err.message\` until you check what you actually caught.

## Safe \`catch (err: unknown)\` helper

\`\`\`ts
function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Something unexpected went wrong";
}

try {
  JSON.parse("{broken json");
} catch (err: unknown) {
  console.log("Caught:", getErrorMessage(err));
}
\`\`\`

## Returning a typed \`Result<T>\` instead of throwing

For expected failures like invalid user input, returning a discriminated union is often cleaner than throwing:

\`\`\`ts
type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function safeParseNumber(raw: string): Result<number> {
  const n = Number(raw);
  if (raw.trim() === "" || Number.isNaN(n)) {
    return { ok: false, error: "Enter a valid number" };
  }
  return { ok: true, data: n };
}
\`\`\`

## Test both patterns live

Hit **Run** to see safe catching and structured results side by side:

\`\`\`js
function getErrorMessage(err) {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unknown error";
}

try {
  JSON.parse("{invalid");
} catch (err) {
  console.log("JSON Error:", getErrorMessage(err));
}

function safeParseNumber(raw) {
  const n = Number(raw);
  if (raw.trim() === "" || Number.isNaN(n)) {
    return { ok: false, error: "Enter a valid number" };
  }
  return { ok: true, data: n };
}

console.log(safeParseNumber("420"));
console.log(safeParseNumber("abc"));
\`\`\`

[[tip]]
Put one shared \`getErrorMessage(err: unknown): string\` utility in your \`lib/\` folder so every \`catch\` block stays short and safe.
[[/tip]]

[[warn]]
Resist the urge to write \`catch (err: any)\`. Non-Error throws will silently hand you \`undefined\` when you read \`err.message\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'strict মোডে catch (err) ব্লকের ভেতরে err-এর ডিফল্ট টাইপ কী?',
        questionEn: 'In strict TypeScript, what is the default type of `err` inside a `catch (err)` block?',
        explanationBn:
          'JavaScript-এ যেকোনো মান throw করা যায়, তাই strict TypeScript-এ err-এর ডিফল্ট টাইপ unknown।',
        explanationEn:
          'Because JavaScript can throw any value, strict mode defaults catch variables to unknown.',
        options: [
          {
            textBn: 'unknown',
            textEn: 'unknown',
            isCorrect: true,
          },
          {
            textBn: 'Error',
            textEn: 'Error',
            isCorrect: false,
          },
          {
            textBn: 'string',
            textEn: 'string',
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
        questionBn: 'err.message নিরাপদভাবে পড়ার আগে কোন চেকটি করা উচিত?',
        questionEn: 'Which check safely confirms `err.message` exists before reading it?',
        explanationBn:
          'err instanceof Error সত্য হলে TypeScript নিশ্চিত হয় err একটি Error অবজেক্ট এবং তার ভেতর message প্রপার্টি আছে।',
        explanationEn:
          'Checking `err instanceof Error` narrows `err` so `.message` is guaranteed to be a string.',
        options: [
          {
            textBn: 'if (err instanceof Error)',
            textEn: 'if (err instanceof Error)',
            isCorrect: true,
          },
          {
            textBn: 'if (typeof err === "error")',
            textEn: 'if (typeof err === "error")',
            isCorrect: false,
          },
          {
            textBn: 'if (err === Error)',
            textEn: 'if (err === Error)',
            isCorrect: false,
          },
          {
            textBn: 'if (!err)',
            textEn: 'if (!err)',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 29. TS Best Practices
  // ────────────────────────────────────────────────────────────
  {
    slug: 'best-practices',
    groupKey: 'ts-real-world',
    sortOrder: 29,
    titleBn: 'TS বেস্ট প্র্যাকটিস',
    titleEn: 'TS Best Practices',
    contentBn: `TypeScript শেখা এক জিনিস, আর পরিষ্কার, সহজে মেইনটেইন করা যায় এমন **আধুনিক TypeScript** লেখা আরেক জিনিস! রিয়েল টিমে কাজ করার সময় নিচের অভ্যাসগুলো তোমাকে জুনিয়র থেকে প্রো-লেভেলে নিয়ে যাবে।

## ৭টি সোনার নিয়ম

| অভ্যাস | কেন মানবে |
| :--- | :--- |
| **১. \`strict: true\` সব সময় অন** | \`null\`, \`undefined\` ও implicit \`any\` বাগ আটকায় |
| **২. \`any\` নয়, \`unknown\`** | অজানা ডেটা আগে চেক করো, চোখ বন্ধ করে ছাড় দিও না |
| **৩. Inference-কে কাজ করতে দাও** | \`const age = 25\` যথেষ্ট; অহেতুক টাইপ লিখলে কোড ভারী হয় |
| **৪. \`as\` কাস্টিং কমিয়ে দাও** | কাস্টিং নয়, narrowing (\`typeof\`, \`in\`, guard) ব্যবহার করো |
| **৫. Discriminated Unions** | একাধিক boolean-এর বদলে স্পষ্ট \`status\` ট্যাগ রাখো |
| **৬. ইউটিলিটি টাইপ পুনর্ব্যবহার** | \`Pick\`, \`Omit\`, \`Partial\` ব্যবহার করে DRY থাকো |
| **৭. \`import type\` ও \`readonly\`** | ক্লিন বিল্ড এবং দুর্ঘটনাবশত ডেটা বদলানো আটকায় |

## পরিষ্কার কোড বনাম অগোছালো কোড

\`\`\`ts
// ❌ অগোছালো: any, জোর করে কাস্টিং, অস্পষ্ট boolean
function handle(data: any, isOk: boolean, isLoading: boolean) { /* ... */ }

// ✅ আধুনিক ও পরিষ্কার: Discriminated Union + স্পষ্ট টাইপ
type LoadState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function showLoadState(state: LoadState<string>): string {
  if (state.status === "loading") return "লোড হচ্ছে...";
  if (state.status === "error") return state.message;
  return state.data;
}
\`\`\`

## লাইভ রানটাইম উদাহরণ (TryIt)

ক্লিন ইমমিউটেবল হেল্পার লেখার উদাহরণটি **Run** করে দেখো:

\`\`\`js
const expenses = [
  { title: "চা", amount: 25 },
  { title: "বই", amount: 350 },
];

// মূল অ্যারে না বদলে নতুন তালিকা বানানো (immutability)
const updated = [...expenses, { title: "নাস্তা", amount: 90 }];

console.log("মূল তালিকা:", expenses.length, "টি");
console.log("নতুন তালিকা:", updated.length, "টি");
\`\`\`

[[tip]]
কোনো প্রজেক্টে নতুন ফাইল বানালেই আগে ডেটার **টাইপ শেপ** লিখে ফেলো, তারপর ফাংশনগুলোর লজিক লেখো। দেখবে অর্ধেক বাগ লেখার আগেই গায়েব হয়ে গেছে!
[[/tip]]

[[note]]
পরের শেষ চ্যাপ্টারে আমরা এই সব নিয়ম একসাথে মিলিয়ে একটি সম্পূর্ণ **Expense Tracker** অ্যাপ বানাবো!
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Knowing TypeScript syntax is half the skill; writing **clean, calm TypeScript** that your teammates love reading six months later is the other half. Here are the habits senior teams swear by.

## Seven habits that age well

| Habit | Why it pays off |
| :--- | :--- |
| **1. Keep \`strict: true\` on** | Catches null crashes and implicit \`any\` from day one |
| **2. Prefer \`unknown\` over \`any\`** | Forces safe runtime checks at boundaries |
| **3. Trust inference** | Skip noisy annotations like \`const count: number = 0\` |
| **4. Narrow instead of casting** | Replace \`as\` shortcuts with \`typeof\`, \`in\`, or guards |
| **5. Model states with unions** | Eliminate impossible combinations of boolean flags |
| **6. Reuse utility types** | Derive DTOs with \`Pick\`, \`Omit\`, and \`Partial\` |
| **7. Use \`import type\` & \`readonly\`** | Cleaner builds and fewer accidental mutations |

## Before vs. after

\`\`\`ts
// ❌ Fragile: any + tangled booleans
function handle(data: any, isOk: boolean, isLoading: boolean) { /* ... */ }

// ✅ Clear: generic discriminated union
type LoadState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function showLoadState(state: LoadState<string>): string {
  if (state.status === "loading") return "Loading...";
  if (state.status === "error") return state.message;
  return state.data;
}
\`\`\`

## Practice immutable updates live

Hit **Run** to confirm spreading leaves the original array untouched:

\`\`\`js
const expenses = [
  { title: "Coffee", amount: 5 },
  { title: "Book", amount: 22 },
];

const updated = [...expenses, { title: "Lunch", amount: 14 }];

console.log("Original count:", expenses.length);
console.log("Updated count:", updated.length);
\`\`\`

[[tip]]
Start new features by writing the data types first—half your edge cases reveal themselves before you even write the implementation.
[[/tip]]

[[note]]
Next up is the final capstone chapter: we combine every concept into a working **Expense Tracker**!
[[/note]]

## Quick Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাস্তব প্রজেক্টে `const name: string = "Rafi";` এর বদলে `const name = "Rafi";` লেখা ভালো কেন?',
        questionEn: 'Why is `const name = "Rafi";` preferred over `const name: string = "Rafi";`?',
        explanationBn:
          'TypeScript মান দেখেই টাইপ সঠিকভাবে অনুমান (infer) করতে পারে; অপ্রয়োজনীয় টাইপ লেখা বাদ দিলে কোড আরও পরিষ্কার ও পড়তে সহজ হয়।',
        explanationEn:
          'Type inference handles initialized variables accurately while reducing visual clutter.',
        options: [
          {
            textBn: 'TypeScript নিজেই টাইপ অনুমান করে নেয়, ফলে কোড ক্লিন থাকে',
            textEn: 'Inference already knows the exact type, keeping code cleaner',
            isCorrect: true,
          },
          {
            textBn: 'explicit টাইপ দিলে কোড ক্র্যাশ করে',
            textEn: 'Explicit types crash at runtime',
            isCorrect: false,
          },
          {
            textBn: 'const ভ্যারিয়েবলকে কখনোই string বলা যায় না',
            textEn: 'const variables cannot hold strings',
            isCorrect: false,
          },
          {
            textBn: 'inference কেবল HTML-এ কাজ করে',
            textEn: 'Inference only works in HTML files',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন অভ্যাসটি TypeScript প্রজেক্টকে সবচেয়ে বেশি নিরাপদ রাখে?',
        questionEn: 'Which combination keeps a TypeScript codebase safest long term?',
        explanationBn:
          'strict: true, unknown (any নয়), এবং narrowing/discriminated unions একসাথে ব্যবহার করলে রানটাইম বাগ অনেক কমে যায়।',
        explanationEn:
          'Enabling strict mode, preferring unknown over any, and narrowing unions eliminates whole classes of runtime bugs.',
        options: [
          {
            textBn: 'strict: true, unknown ব্যবহার ও narrowing/discriminated unions',
            textEn: 'strict: true, unknown at boundaries, and narrowed discriminated unions',
            isCorrect: true,
          },
          {
            textBn: 'সব জায়গায় any ও force casting (as any as T)',
            textEn: 'Using any and double assertions everywhere',
            isCorrect: false,
          },
          {
            textBn: 'strict: false ও সব ফাংশনে ! ব্যবহার',
            textEn: 'Disabling strict mode and adding ! everywhere',
            isCorrect: false,
          },
          {
            textBn: 'API রেসপন্স যাচাই না করেই ব্যবহার করা',
            textEn: 'Trusting unvalidated API JSON blindly',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 30. TS Expense Tracker Project (single-page capstone)
  // ────────────────────────────────────────────────────────────
  {
    slug: 'expense-tracker-project',
    groupKey: 'ts-real-world',
    sortOrder: 30,
    isSinglePage: true,
    titleBn: 'TS প্রজেক্ট: Expense Tracker',
    titleEn: 'TS Project: Expense Tracker',
    contentBn: `অভিনন্দন! তুমি **TypeScript কোর্সের একদম শেষ চ্যাপ্টারে** পৌঁছে গেছ। এখন আমরা বেসিক টাইপ, লিটারাল ইউনিয়ন, ইন্টারফেস, ইউটিলিটি টাইপ, DOM সেফটি ও ইমমিউটেবল স্টেট একসাথে মিলিয়ে একটি সম্পূর্ণ **Expense Tracker** অ্যাপ বানাবো!

## লাইভ ডেমো চালিয়ে দেখো (TryIt)

নিচে **Run** চেপে তোমার নিজের খরচ যোগ, ক্যাটাগরি ফিল্টার ও ডিলিট করে দেখো (কোনো বিরক্তিকর alert ছাড়াই ইনলাইন ভ্যালিডেশনসহ):

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 14px; margin: 0; }
      .app { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 16px; }
      .row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
      input, select { flex: 1; min-width: 110px; padding: 8px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; }
      button.add { padding: 8px 14px; border: 0; border-radius: 8px; background: #22c55e; color: #050806; font-weight: 700; cursor: pointer; }
      .filters { display: flex; gap: 6px; flex-wrap: wrap; margin: 10px 0; }
      .chip { padding: 5px 10px; border-radius: 999px; border: 1px solid #475569; background: #0f172a; color: #cbd5e1; font-size: 12px; cursor: pointer; }
      .chip.active { background: #22c55e; color: #050806; border-color: #22c55e; font-weight: 700; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 8px 10px; font-size: 13px; }
      .del { background: transparent; border: 1px solid #ef4444; color: #f87171; border-radius: 6px; padding: 2px 7px; font-size: 11px; cursor: pointer; }
      .total { margin-top: 12px; padding-top: 10px; border-top: 1px solid #334155; display: flex; justify-content: space-between; font-weight: 700; color: #4ade80; }
      .err { color: #f87171; font-size: 12px; min-height: 16px; margin-bottom: 6px; }
    </style>
  </head>
  <body>
    <div class="app">
      <h3 style="margin:0 0 12px;">💰 দৈনিক খরচ ট্র্যাকার</h3>
      <form id="expenseForm">
        <div class="row">
          <input id="titleInput" placeholder="খরচের বিবরণ (যেমন: চা)" />
          <input id="amountInput" type="number" min="1" placeholder="টাকা" />
        </div>
        <div class="row">
          <select id="catInput">
            <option value="food">খাবার (Food)</option>
            <option value="travel">যাতায়াত (Travel)</option>
            <option value="study">পড়াশোনা (Study)</option>
          </select>
          <button type="submit" class="add">+ যোগ করো</button>
        </div>
      </form>
      <div id="errMsg" class="err"></div>
      <div id="filters" class="filters"></div>
      <ul id="list"></ul>
      <div class="total">
        <span>মোট খরচ</span>
        <span id="totalAmt">৳0</span>
      </div>
    </div>

    <script>
      const CATEGORY_LABEL = {
        all: "সব",
        food: "খাবার",
        travel: "যাতায়াত",
        study: "পড়াশোনা",
      };

      let items = [
        { id: 1, title: "সকালের নাস্তা", amount: 80, category: "food" },
        { id: 2, title: "বাস ভাড়া", amount: 40, category: "travel" },
      ];
      let activeFilter = "all";
      let nextId = 3;

      const form = document.querySelector("#expenseForm");
      const titleInput = document.querySelector("#titleInput");
      const amountInput = document.querySelector("#amountInput");
      const catInput = document.querySelector("#catInput");
      const errMsg = document.querySelector("#errMsg");
      const filtersEl = document.querySelector("#filters");
      const listEl = document.querySelector("#list");
      const totalEl = document.querySelector("#totalAmt");

      function render() {
        filtersEl.innerHTML = "";
        Object.keys(CATEGORY_LABEL).forEach((cat) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chip" + (activeFilter === cat ? " active" : "");
          btn.textContent = CATEGORY_LABEL[cat];
          btn.addEventListener("click", () => {
            activeFilter = cat;
            render();
          });
          filtersEl.appendChild(btn);
        });

        const visible =
          activeFilter === "all"
            ? items
            : items.filter((it) => it.category === activeFilter);

        listEl.innerHTML = "";
        if (visible.length === 0) {
          const empty = document.createElement("li");
          empty.style.color = "#94a3b8";
          empty.textContent = "এই ক্যাটাগরিতে কোনো খরচ নেই।";
          listEl.appendChild(empty);
        } else {
          visible.forEach((it) => {
            const li = document.createElement("li");
            const label = document.createElement("span");
            label.textContent = it.title + " (" + CATEGORY_LABEL[it.category] + ") — ৳" + it.amount;
            const del = document.createElement("button");
            del.type = "button";
            del.className = "del";
            del.textContent = "মুছো";
            del.addEventListener("click", () => {
              items = items.filter((row) => row.id !== it.id);
              render();
            });
            li.appendChild(label);
            li.appendChild(del);
            listEl.appendChild(li);
          });
        }

        const total = visible.reduce((sum, it) => sum + it.amount, 0);
        totalEl.textContent = "৳" + total;
      }

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = titleInput.value.trim();
        const amount = Number(amountInput.value);
        if (!title || !Number.isFinite(amount) || amount <= 0) {
          errMsg.textContent = "বৈধ বিবরণ ও ০-এর বেশি টাকা লিখো।";
          return;
        }
        errMsg.textContent = "";
        items = [...items, { id: nextId++, title, amount, category: catInput.value }];
        titleInput.value = "";
        amountInput.value = "";
        render();
      });

      render();
    </script>
  </body>
</html>
\`\`\`

## পূর্ণাঙ্গ TypeScript ব্লুপ্রিন্ট (\`expense-tracker.ts\`)

নিচের সমাধানটি খুলে দেখো কীভাবে পুরো অ্যাপটির ডেটা মডেল ও ফাংশনগুলো টাইপ-সেফ TypeScript-এ সাজানো হয়:

[[solution]]
\`\`\`ts
type Category = "food" | "travel" | "study";
type Filter = "all" | Category;

interface Expense {
  readonly id: number;
  title: string;
  amount: number;
  category: Category;
}

type NewExpense = Omit<Expense, "id">;

const CATEGORY_LABEL: Record<Filter, string> = {
  all: "সব",
  food: "খাবার",
  travel: "যাতায়াত",
  study: "পড়াশোনা",
};

function addExpense(
  list: readonly Expense[],
  input: NewExpense,
  nextId: number
): Expense[] {
  return [...list, { id: nextId, ...input }];
}

function removeExpense(list: readonly Expense[], id: number): Expense[] {
  return list.filter((item) => item.id !== id);
}

function filterExpenses(list: readonly Expense[], filter: Filter): Expense[] {
  return filter === "all"
    ? [...list]
    : list.filter((item) => item.category === filter);
}

function totalAmount(list: readonly Expense[]): number {
  return list.reduce((sum, item) => sum + item.amount, 0);
}

// ব্যবহারের উদাহরণ:
let expenses: Expense[] = [];
expenses = addExpense(expenses, { title: "বই", amount: 350, category: "study" }, 1);
const studyOnly = filterExpenses(expenses, "study");
console.log(CATEGORY_LABEL.study, "মোট:", totalAmount(studyOnly));
\`\`\`
[[/solution]]

[[tip]]
পরের ধাপে আমরা **React** শুরু করলে দেখবে ঠিক এই TypeScript মডেলগুলোই (\`Expense\`, \`Category\`, \`Omit<Expense, "id">\`) কম্পোনেন্ট প্রপস ও স্টেটে সরাসরি কাজে লাগবে!
[[/tip]]

## ফাইনাল যাচাই

[[quiz]]`,
    contentEn: `Congratulations—you made it to the **final chapter of the TypeScript course**! Let’s combine literal unions, interfaces, \`Omit\`, \`Record\`, \`readonly\` arrays, safe DOM queries, and immutable updates into one working **Expense Tracker**.

## Run the interactive tracker live

Hit **Run**, add a couple of expenses, switch category filters, and delete an item:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 14px; margin: 0; }
      .app { max-width: 420px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 16px; }
      .row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
      input, select { flex: 1; min-width: 110px; padding: 8px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; }
      button.add { padding: 8px 14px; border: 0; border-radius: 8px; background: #22c55e; color: #050806; font-weight: 700; cursor: pointer; }
      .filters { display: flex; gap: 6px; flex-wrap: wrap; margin: 10px 0; }
      .chip { padding: 5px 10px; border-radius: 999px; border: 1px solid #475569; background: #0f172a; color: #cbd5e1; font-size: 12px; cursor: pointer; }
      .chip.active { background: #22c55e; color: #050806; border-color: #22c55e; font-weight: 700; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 8px 10px; font-size: 13px; }
      .del { background: transparent; border: 1px solid #ef4444; color: #f87171; border-radius: 6px; padding: 2px 7px; font-size: 11px; cursor: pointer; }
      .total { margin-top: 12px; padding-top: 10px; border-top: 1px solid #334155; display: flex; justify-content: space-between; font-weight: 700; color: #4ade80; }
      .err { color: #f87171; font-size: 12px; min-height: 16px; margin-bottom: 6px; }
    </style>
  </head>
  <body>
    <div class="app">
      <h3 style="margin:0 0 12px;">💰 Expense Tracker</h3>
      <form id="expenseForm">
        <div class="row">
          <input id="titleInput" placeholder="Item (e.g. Coffee)" />
          <input id="amountInput" type="number" min="1" placeholder="Amount ($)" />
        </div>
        <div class="row">
          <select id="catInput">
            <option value="food">Food</option>
            <option value="travel">Travel</option>
            <option value="study">Study</option>
          </select>
          <button type="submit" class="add">+ Add</button>
        </div>
      </form>
      <div id="errMsg" class="err"></div>
      <div id="filters" class="filters"></div>
      <ul id="list"></ul>
      <div class="total">
        <span>Total</span>
        <span id="totalAmt">$0</span>
      </div>
    </div>

    <script>
      const CATEGORY_LABEL = {
        all: "All",
        food: "Food",
        travel: "Travel",
        study: "Study",
      };

      let items = [
        { id: 1, title: "Breakfast", amount: 8, category: "food" },
        { id: 2, title: "Subway pass", amount: 5, category: "travel" },
      ];
      let activeFilter = "all";
      let nextId = 3;

      const form = document.querySelector("#expenseForm");
      const titleInput = document.querySelector("#titleInput");
      const amountInput = document.querySelector("#amountInput");
      const catInput = document.querySelector("#catInput");
      const errMsg = document.querySelector("#errMsg");
      const filtersEl = document.querySelector("#filters");
      const listEl = document.querySelector("#list");
      const totalEl = document.querySelector("#totalAmt");

      function render() {
        filtersEl.innerHTML = "";
        Object.keys(CATEGORY_LABEL).forEach((cat) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chip" + (activeFilter === cat ? " active" : "");
          btn.textContent = CATEGORY_LABEL[cat];
          btn.addEventListener("click", () => {
            activeFilter = cat;
            render();
          });
          filtersEl.appendChild(btn);
        });

        const visible =
          activeFilter === "all"
            ? items
            : items.filter((it) => it.category === activeFilter);

        listEl.innerHTML = "";
        if (visible.length === 0) {
          const empty = document.createElement("li");
          empty.style.color = "#94a3b8";
          empty.textContent = "No expenses in this category yet.";
          listEl.appendChild(empty);
        } else {
          visible.forEach((it) => {
            const li = document.createElement("li");
            const label = document.createElement("span");
            label.textContent = it.title + " (" + CATEGORY_LABEL[it.category] + ") — $" + it.amount;
            const del = document.createElement("button");
            del.type = "button";
            del.className = "del";
            del.textContent = "Delete";
            del.addEventListener("click", () => {
              items = items.filter((row) => row.id !== it.id);
              render();
            });
            li.appendChild(label);
            li.appendChild(del);
            listEl.appendChild(li);
          });
        }

        const total = visible.reduce((sum, it) => sum + it.amount, 0);
        totalEl.textContent = "$" + total;
      }

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = titleInput.value.trim();
        const amount = Number(amountInput.value);
        if (!title || !Number.isFinite(amount) || amount <= 0) {
          errMsg.textContent = "Enter a title and an amount greater than 0.";
          return;
        }
        errMsg.textContent = "";
        items = [...items, { id: nextId++, title, amount, category: catInput.value }];
        titleInput.value = "";
        amountInput.value = "";
        render();
      });

      render();
    </script>
  </body>
</html>
\`\`\`

## Full TypeScript Architecture (\`expense-tracker.ts\`)

Expand below to see the complete strictly typed model and pure state helpers powering this app:

[[solution]]
\`\`\`ts
type Category = "food" | "travel" | "study";
type Filter = "all" | Category;

interface Expense {
  readonly id: number;
  title: string;
  amount: number;
  category: Category;
}

type NewExpense = Omit<Expense, "id">;

const CATEGORY_LABEL: Record<Filter, string> = {
  all: "All",
  food: "Food",
  travel: "Travel",
  study: "Study",
};

function addExpense(
  list: readonly Expense[],
  input: NewExpense,
  nextId: number
): Expense[] {
  return [...list, { id: nextId, ...input }];
}

function removeExpense(list: readonly Expense[], id: number): Expense[] {
  return list.filter((item) => item.id !== id);
}

function filterExpenses(list: readonly Expense[], filter: Filter): Expense[] {
  return filter === "all"
    ? [...list]
    : list.filter((item) => item.category === filter);
}

function totalAmount(list: readonly Expense[]): number {
  return list.reduce((sum, item) => sum + item.amount, 0);
}

let expenses: Expense[] = [];
expenses = addExpense(expenses, { title: "TypeScript Book", amount: 28, category: "study" }, 1);
const studyOnly = filterExpenses(expenses, "study");
console.log(CATEGORY_LABEL.study, "Total:", totalAmount(studyOnly));
\`\`\`
[[/solution]]

[[tip]]
When you move on to **React**, these exact pure TypeScript types (\`Expense\`, \`Category\`, \`Omit<Expense, "id">\`) plug straight into component props and \`useState<Expense[]>\`!
[[/tip]]

## Final Check

[[quiz]]`,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Expense Tracker-এ নতুন খরচ যোগ করার ইনপুট টাইপ হিসেবে Omit<Expense, "id"> নেওয়ার সুবিধা কী?',
        questionEn: 'Why is `Omit<Expense, "id">` ideal for the input to addExpense()?',
        explanationBn:
          'নতুন খরচ তৈরির সময় id এখনো তৈরি হয়নি; Omit ব্যবহার করলে Expense-এর সব ফিল্ডই পাওয়া যায় শুধু id বাদে, এবং মূল ইন্টারফেস বদলালে এটিও আপডেট হয়।',
        explanationEn:
          'Callers do not supply the generated id yet, and Omit automatically stays synced if Expense changes later.',
        options: [
          {
            textBn: 'id বাদে Expense-এর বাকি সব ফিল্ড অটো-সিঙ্ক হয়ে পাওয়া যায়',
            textEn: 'It reuses every Expense field except id and stays in sync automatically',
            isCorrect: true,
          },
          {
            textBn: 'এটি id প্রপার্টিটি মুছে ফেলে চিরদিনের জন্য',
            textEn: 'It deletes id from Expense permanently',
            isCorrect: false,
          },
          {
            textBn: 'এটি amount-কে string বানিয়ে দেয়',
            textEn: 'It converts amount into a string',
            isCorrect: false,
          },
          {
            textBn: 'এটি ক্যাটাগরি ফিল্টার বন্ধ করে দেয়',
            textEn: 'It disables category filtering',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'CATEGORY_LABEL: Record<Filter, string> ব্যবহার করলে নতুন ক্যাটাগরি "health" যোগ করলে কী হবে?',
        questionEn: 'What happens when you add "health" to Category if CATEGORY_LABEL uses Record<Filter, string>?',
        explanationBn:
          'Record নিশ্চিত করে প্রতিটি Filter সদস্যের জন্য একটি label থাকতেই হবে—তাই "health"-এর লেবেল যোগ না করা পর্যন্ত TypeScript এরর দেখাবে।',
        explanationEn:
          'Record enforces exhaustiveness: TypeScript flags CATEGORY_LABEL until you provide a label for "health".',
        options: [
          {
            textBn: '"health"-এর লেবেল না দেওয়া পর্যন্ত TypeScript কম্পাইল এরর দেখিয়ে মনে করিয়ে দেবে',
            textEn: 'TypeScript reports a compile error until a label for "health" is added',
            isCorrect: true,
          },
          {
            textBn: 'অ্যাপটি চুপচাপ undefined প্রিন্ট করবে',
            textEn: 'It silently renders undefined in the UI',
            isCorrect: false,
          },
          {
            textBn: 'নতুন ক্যাটাগরিটি নিজে থেকে মুছে যাবে',
            textEn: 'The new category is automatically deleted',
            isCorrect: false,
          },
          {
            textBn: 'সব পুরোনো লেবেল রিসেট হয়ে যাবে',
            textEn: 'All existing labels are reset',
            isCorrect: false,
          },
        ],
      },
    ],
  },
]
