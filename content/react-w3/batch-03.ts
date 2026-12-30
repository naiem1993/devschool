import type { ReactChapterDef } from './types'

export const REACT_BATCH_03: ReactChapterDef[] = [
  {
    slug: 'use-state',
    groupKey: 'react-state',
    sortOrder: 11,
    titleBn: 'React useState হুক',
    titleEn: 'React useState Hook',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ ভেরিয়েবল (\`let count = 0\`) বদলালে React স্ক্রিন আপডেট করে না! React-কে জানাতে হলে যে কোনো ডাটা বদলেছে এবং UI নতুন করে আঁকতে হবে, **\`useState\`** হুক ব্যবহার করতে হয়।

**State**-কে কম্পোনেন্টের নিজের মেমোরি হিসেবে ভাবো। চায়ের দোকানের অর্ডার কাউন্টারের মতো — প্রতিবার নতুন অর্ডার এলে স্ক্রিনের সংখ্যাটা মনে রাখে এবং সাথে সাথে আপডেট করে।

## \`useState\`-এর সিনট্যাক্স

\`\`\`tsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>বর্তমান সংখ্যা: {count}</p>
      <button onClick={() => setCount(count + 1)}>+১ বাড়াও</button>
      <button onClick={() => setCount(0)}>রিসেট</button>
    </div>
  )
}
\`\`\`

## \`useState\` কী রিটার্ন করে?

| অংশ | কাজ |
| --- | --- |
| \`count\` | বর্তমান state-এর মান (read-only) |
| \`setCount\` | মান বদলানোর ফাংশন (এটা কল করলেই React রি-রেন্ডার করে) |
| \`useState(0)\` | প্রথম রেন্ডারে শুরুর (initial) মান |

## TryIt: স্টেট + রি-রেন্ডার সিমুলেশন

নিচের বাটনগুলোতে ক্লিক করে দেখো — প্রতিটি স্টেট পরিবর্তনের সাথে সাথেই UI কীভাবে নতুন করে রেন্ডার হয়:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;display:inline-block">
  <div id="view" style="font-size:20px;font-weight:700;margin-bottom:8px">কাউন্ট: 0</div>
  <button id="inc" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">+১</button>
  <button id="dec" style="padding:6px 12px;background:#64748b;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">-১</button>
  <button id="rst" style="padding:6px 12px;background:#e11d48;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">রিসেট</button>
</div>
<script>
  let state = 0;
  const view = document.getElementById('view');
  function setState(next) {
    state = next;
    view.textContent = 'কাউন্ট: ' + state;
  }
  document.getElementById('inc').addEventListener('click', () => setState(state + 1));
  document.getElementById('dec').addEventListener('click', () => setState(state - 1));
  document.getElementById('rst').addEventListener('click', () => setState(0));
</script>
\`\`\`

[[warn]]
কখনোই সরাসরি \`count = count + 1\` লিখবে না! এতে ভেরিয়েবল বদলালেও React জানতে পারে না, তাই স্ক্রিনে পুরনো মানই আটকে থাকে। সবসময় **setter ফাংশন** (\`setCount\`) ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Plain local variables (\`let count = 0\`) reset on every render and never tell React to repaint the screen. When a component needs memory that updates the UI whenever it changes, you use the **\`useState\`** Hook.

Think of state as a component’s own private notebook: update it through React’s setter, and React automatically re-renders the component with the latest value.

## Basic \`useState\` Pattern

\`\`\`tsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add 1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
\`\`\`

## Anatomy of \`useState\`

| Piece | Purpose |
| --- | --- |
| \`count\` | Current snapshot value for this render |
| \`setCount\` | Setter function that queues an update and triggers re-render |
| \`useState(0)\` | Initial value used only on the very first render |

## Try the State → Render Loop Live

Click the buttons below to feel how updating state immediately drives the rendered output:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;display:inline-block">
  <div id="view" style="font-size:20px;font-weight:700;margin-bottom:8px">Count: 0</div>
  <button id="inc" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">+1</button>
  <button id="dec" style="padding:6px 12px;background:#64748b;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">-1</button>
  <button id="rst" style="padding:6px 12px;background:#e11d48;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">Reset</button>
</div>
<script>
  let state = 0;
  const view = document.getElementById('view');
  function setState(next) {
    state = next;
    view.textContent = 'Count: ' + state;
  }
  document.getElementById('inc').addEventListener('click', () => setState(state + 1));
  document.getElementById('dec').addEventListener('click', () => setState(state - 1));
  document.getElementById('rst').addEventListener('click', () => setState(0));
</script>
\`\`\`

[[warn]]
Mutating a variable directly (\`count = count + 1\`) never triggers a re-render in React. Always update state by calling its setter function (\`setCount\`).
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এ সাধারণ `let count = 0` এর বদলে `useState(0)` কেন ব্যবহার করা হয়?',
        questionEn: 'Why do you use `useState(0)` instead of a plain `let count = 0` inside a component?',
        explanationBn: '`useState` রেন্ডারের মধ্যে মান মনে রাখে এবং `setCount` কল করলে React UI নতুন করে রেন্ডার করে।',
        explanationEn: '`useState` preserves the value across renders and notifies React to re-render when the setter is called.',
        options: [
          { textBn: '`useState` মান মনে রাখে এবং বদলালে UI রি-রেন্ডার করে', textEn: '`useState` persists data across renders and triggers re-renders', isCorrect: true },
          { textBn: 'সাধারণ `let` ভেরিয়েবল JavaScript-এ কাজ করে না', textEn: 'Plain `let` variables are illegal in React functions', isCorrect: false },
          { textBn: '`useState` ডাটা সরাসরি সার্ভারে সেভ করে', textEn: '`useState` saves values directly to a SQL database', isCorrect: false },
          { textBn: 'এটি CSS ফাইল লোড করে', textEn: 'It automatically imports CSS modules', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`useState(initialValue)` এর আর্গুমেন্ট `initialValue` কখন ব্যবহৃত হয়?',
        questionEn: 'When does React use the `initialValue` argument passed to `useState(initialValue)`?',
        explanationBn: 'শুরুর মানটি শুধু প্রথমবার কম্পোনেন্ট মাউন্ট/রেন্ডার হওয়ার সময় ব্যবহৃত হয়; পরের রেন্ডারগুলোতে React বর্তমান সংরক্ষিত মান ব্যবহার করে।',
        explanationEn: 'React reads `initialValue` only on the first render; subsequent renders keep the updated state value.',
        options: [
          { textBn: 'শুধু প্রথম রেন্ডারের সময়', textEn: 'Only during the initial render', isCorrect: true },
          { textBn: 'প্রতিটি ক্লিকের পর', textEn: 'After every button click', isCorrect: false },
          { textBn: 'কম্পোনেন্ট আনমাউন্ট হওয়ার সময়', textEn: 'When the component unmounts', isCorrect: false },
          { textBn: 'প্রতিবার `setCount` কল করার সময়', textEn: 'Every time `setCount` is called', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'state-updates',
    groupKey: 'react-state',
    sortOrder: 12,
    titleBn: 'স্টেট ব্যাচিং ও Immutability',
    titleEn: 'State Batching & Immutability',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`useState\` শেখার পরই যে দুটি বিষয়ে ৯০% ডেভেলপার একবার আটকে যায়:
1. পরপর তিনবার \`setCount(count + 1)\` লিখলে **৩ না বেড়ে ১ বাড়ে!**
2. অ্যারে বা অবজেক্টে \`.push()\` করলে স্ক্রিন আপডেট **হয় না!**

## সমাধান ১: Functional Updater (\`prev => prev + 1\`)

React পারফরম্যান্সের জন্য একই ইভেন্টের সব state আপডেট একসাথে **batch** করে। তাই আগের আপডেট করা মানের ওপর নির্ভর করলে সবসময় **কলব্যাক ফর্ম** ব্যবহার করো:

\`\`\`tsx
function handleTripleAdd() {
  // ভুল: তিনটিই একই পুরনো count (0) দেখে -> ফলাফল 1
  // setCount(count + 1)
  // setCount(count + 1)
  // setCount(count + 1)

  // সঠিক: প্রতিটি লাইন আগের নতুন মান (prev) পায় -> ফলাফল 3
  setCount((prev) => prev + 1)
  setCount((prev) => prev + 1)
  setCount((prev) => prev + 1)
}
\`\`\`

## সমাধান ২: অবজেক্ট ও অ্যারে কখনো মিউটেট করবে না (Immutability)

| কাজ | ভুল (Mutation) ❌ | সঠিক (Immutable Copy) ✅ |
| --- | --- | --- |
| অবজেক্ট আপডেট | \`user.name = 'নতুন'\` | \`setUser({ ...user, name: 'নতুন' })\` |
| আইটেম যোগ | \`items.push(x)\` | \`setItems([...items, x])\` |
| আইটেম ডিলিট | \`items.splice(i, 1)\` | \`setItems(items.filter((t) => t.id !== id))\` |
| আইটেম বদল | \`items[0].done = true\` | \`setItems(items.map((t) => t.id === id ? { ...t, done: true } : t))\` |

## TryIt: Batching ও Immutable আপডেট লাইভ দেখো

নিচের JS কোডটি রান করে পুরনো snapshot বনাম \`prev =>\` এবং \`.push()\` বনাম spread কপির পার্থক্য দেখো:

\`\`\`js
let count = 0;
const queue = [(p) => p + 1, (p) => p + 1, (p) => p + 1];
for (const fn of queue) count = fn(count);
console.log('Functional updater পর ৩ বার যোগ:', count);

const tasks = [{ id: 1, title: 'JSX', done: false }];
const updated = tasks.map((t) => (t.id === 1 ? { ...t, done: true } : t));
console.log('আসল অ্যারে অপরিবর্তিত:', tasks[0].done);
console.log('নতুন অ্যারে আপডেট:', updated[0].done);
\`\`\`

[[warn]]
React নতুন ও পুরনো state-কে **\`Object.is\` (রেফারেন্স)** দিয়ে তুলনা করে। \`items.push(x); setItems(items)\` লিখলে অ্যারের মেমোরি রেফারেন্স বদলায় না, তাই React ভেবে নেয় *"কিছুই বদলায়নি"* এবং রি-রেন্ডার বাদ দেয়!
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Two surprises catch nearly every React newcomer right after learning \`useState\`:
1. Calling \`setCount(count + 1)\` three times in a row adds **1, not 3**.
2. Calling \`items.push(newItem)\` followed by \`setItems(items)\` leaves the screen **frozen**.

Both have one-line fixes once you understand how React batches updates and compares state references.

## Fix 1: Functional Updaters for Sequential Changes

React **batches** multiple state updates in the same event handler. Inside that render, \`count\` is a fixed snapshot — so use the updater function \`prev => ...\` whenever the next value depends on the previous one:

\`\`\`tsx
function handleTripleAdd() {
  // Wrong: all three read the same snapshot (0) -> result is 1
  // setCount(count + 1)
  // setCount(count + 1)
  // setCount(count + 1)

  // Right: each update receives the latest queued value -> result is 3
  setCount((prev) => prev + 1)
  setCount((prev) => prev + 1)
  setCount((prev) => prev + 1)
}
\`\`\`

## Fix 2: Always Replace Objects & Arrays Immutably

| Operation | Avoid (Mutates) ❌ | Prefer (New Copy) ✅ |
| --- | --- | --- |
| Update object field | \`user.name = 'Sam'\` | \`setUser({ ...user, name: 'Sam' })\` |
| Add array item | \`items.push(x)\` | \`setItems([...items, x])\` |
| Remove array item | \`items.splice(i, 1)\` | \`setItems(items.filter((t) => t.id !== id))\` |
| Update array item | \`items[0].done = true\` | \`setItems(items.map((t) => t.id === id ? { ...t, done: true } : t))\` |

## Try Both Patterns Live

Run this quick JS check to see queued updater functions and immutable array copies in action:

\`\`\`js
let count = 0;
const queue = [(p) => p + 1, (p) => p + 1, (p) => p + 1];
for (const fn of queue) count = fn(count);
console.log('Queued updater result:', count);

const tasks = [{ id: 1, title: 'JSX', done: false }];
const updated = tasks.map((t) => (t.id === 1 ? { ...t, done: true } : t));
console.log('Original untouched:', tasks[0].done);
console.log('New copy updated:', updated[0].done);
\`\`\`

[[warn]]
React compares previous and next state by **reference** (\`Object.is\`). Mutating an array in place with \`.push()\` keeps the exact same array reference, so React assumes nothing changed and skips re-rendering.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একই ক্লিক হ্যান্ডলারে পরপর ৩ বার `setCount(count + 1)` কল করলে (`count = 0` থেকে) নতুন মান কত হবে?',
        questionEn: 'Starting from `count = 0`, what is the final value after calling `setCount(count + 1)` three times in one click handler?',
        explanationBn: 'একই রেন্ডারের মধ্যে `count` সবসময় `0` থাকে; তিনটি কলই `setCount(1)` পাঠায়, তাই ফলাফল `1` হয়। `3` পেতে `prev => prev + 1` লিখতে হয়।',
        explanationEn: 'All three calls read the same `0` snapshot and queue `setCount(1)`, resulting in `1`. Use `prev => prev + 1` to get `3`.',
        options: [
          { textBn: '`1`', textEn: '`1`', isCorrect: true },
          { textBn: '`3`', textEn: '`3`', isCorrect: false },
          { textBn: '`0`', textEn: '`0`', isCorrect: false },
          { textBn: '`NaN`', textEn: '`NaN`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি অ্যারে state থেকে নির্দিষ্ট `id`-র আইটেম সঠিকভাবে ডিলিট করার immutable উপায় কোনটি?',
        questionEn: 'Which statement immutably removes an item by `id` from a React state array?',
        explanationBn: '`.filter()` সবসময় একটি নতুন অ্যারে রিটার্ন করে, তাই React রেফারেন্স বদলানো ধরে নিয়ে UI আপডেট করে।',
        explanationEn: '`.filter()` returns a brand-new array without mutating the original state reference.',
        options: [
          { textBn: '`setItems((prev) => prev.filter((item) => item.id !== id))`', textEn: '`setItems((prev) => prev.filter((item) => item.id !== id))`', isCorrect: true },
          { textBn: '`items.splice(index, 1); setItems(items)`', textEn: '`items.splice(index, 1); setItems(items)`', isCorrect: false },
          { textBn: '`delete items[index]`', textEn: '`delete items[index]`', isCorrect: false },
          { textBn: '`items.pop(); setItems(items)`', textEn: '`items.pop(); setItems(items)`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'forms',
    groupKey: 'react-state',
    sortOrder: 13,
    titleBn: 'React ফর্ম ও Controlled Inputs',
    titleEn: 'React Forms & Controlled Inputs',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `HTML ফর্মে ইনপুট বক্স নিজেই তার লেখা মনে রাখে। কিন্তু React-এ আমরা চাই **React state-ই হবে একমাত্র সত্যের উৎস (Single Source of Truth)**। একে বলে **Controlled Input** — যেখানে \`value\` আসে state থেকে, আর ইউজার টাইপ করলে \`onChange\` সেই state আপডেট করে।

## Controlled Form-এর পূর্ণ উদাহরণ

\`\`\`tsx
import { useState, type FormEvent } from 'react'

function SignupForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) {
      setError('সঠিক ইমেইল ঠিকানা দাও।')
      return
    }
    setError('')
    console.log('সাবমিট:', email)
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      <button type="submit">সাবস্ক্রাইব</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}
\`\`\`

## একাধিক ইনপুট এক অবজেক্টে রাখা

দশটি আলাদা \`useState\` লেখার বদলে \`name\` অ্যাট্রিবিউট ব্যবহার করে এক অবজেক্টেই সামলাতে পারো:

\`\`\`tsx
function handleField(e: React.ChangeEvent<HTMLInputElement>) {
  const { name, value } = e.target
  setForm((prev) => ({ ...prev, [name]: value }))
}
\`\`\`

## TryIt: লাইভ Controlled Input ও Validation

নিচের ফর্মে টাইপ করে দেখো — ইনলাইনে লাইভ অক্ষর গণনা ও ভ্যালিডেশন হচ্ছে:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <form id="f" style="display:flex;flex-direction:column;gap:8px;max-width:280px">
    <input id="em" type="text" placeholder="তোমার ইমেইল লেখো" style="padding:7px;border:1px solid #94a3b8;border-radius:6px" />
    <small id="meta" style="color:#475569">অক্ষর সংখ্যা: 0</small>
    <button type="submit" style="padding:7px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">সাবমিট করো</button>
    <div id="msg" style="font-size:13px;font-weight:600"></div>
  </form>
</div>
<script>
  const em = document.getElementById('em');
  const meta = document.getElementById('meta');
  const msg = document.getElementById('msg');
  em.addEventListener('input', () => {
    meta.textContent = 'অক্ষর সংখ্যা: ' + em.value.length;
  });
  document.getElementById('f').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!em.value.includes('@')) {
      msg.style.color = '#e11d48';
      msg.textContent = 'সঠিক ইমেইল (@ সহ) দাও!';
      return;
    }
    msg.style.color = '#059669';
    msg.textContent = 'ধন্যবাদ! সাবস্ক্রাইব সম্পন্ন: ' + em.value;
    em.value = '';
    meta.textContent = 'অক্ষর সংখ্যা: 0';
  });
</script>
\`\`\`

[[warn]]
\`<input value={email} />\` লিখে \`onChange\` দিতে ভুলে গেলে ইনপুটটি **ফ্রিজ (read-only)** হয়ে যাবে — ইউজার যতই টাইপ করুক একটা অক্ষরও উঠবে না!
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `In standard HTML, form inputs track their own internal value. In React, you usually keep the value inside state so React stays the **single source of truth**. That pattern is a **controlled input**: \`value\` reads from state and \`onChange\` updates it.

## Complete Controlled Form

\`\`\`tsx
import { useState, type FormEvent } from 'react'

function SignupForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    console.log('Submitted:', email)
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      <button type="submit">Subscribe</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}
\`\`\`

## Handling Multiple Fields with One Handler

When a form grows beyond two inputs, key a single state object by each input’s \`name\` attribute:

\`\`\`tsx
function handleField(e: React.ChangeEvent<HTMLInputElement>) {
  const { name, value } = e.target
  setForm((prev) => ({ ...prev, [name]: value }))
}
\`\`\`

## Try Live Input Tracking & Validation

Type in the field below and test both invalid and valid emails:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <form id="f" style="display:flex;flex-direction:column;gap:8px;max-width:280px">
    <input id="em" type="text" placeholder="Enter your email" style="padding:7px;border:1px solid #94a3b8;border-radius:6px" />
    <small id="meta" style="color:#475569">Characters: 0</small>
    <button type="submit" style="padding:7px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">Submit</button>
    <div id="msg" style="font-size:13px;font-weight:600"></div>
  </form>
</div>
<script>
  const em = document.getElementById('em');
  const meta = document.getElementById('meta');
  const msg = document.getElementById('msg');
  em.addEventListener('input', () => {
    meta.textContent = 'Characters: ' + em.value.length;
  });
  document.getElementById('f').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!em.value.includes('@')) {
      msg.style.color = '#e11d48';
      msg.textContent = 'Please include an @ in your email.';
      return;
    }
    msg.style.color = '#059669';
    msg.textContent = 'Subscribed: ' + em.value;
    em.value = '';
    meta.textContent = 'Characters: 0';
  });
</script>
\`\`\`

[[warn]]
If you pass \`value={email}\` without an \`onChange\` handler, React locks the input in **read-only** mode — typing appears completely broken until you wire \`onChange\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি React ইনপুটকে কখন "Controlled Input" বলা হয়?',
        questionEn: 'What makes a React `<input>` a "controlled input"?',
        explanationBn: 'যখন ইনপুটের `value` সরাসরি React state থেকে আসে এবং `onChange` দিয়ে সেই state আপডেট হয়।',
        explanationEn: 'An input is controlled when React state drives its `value` and its `onChange` handler updates that state.',
        options: [
          { textBn: 'এর `value` React state দ্বারা নিয়ন্ত্রিত হয় ও `onChange`-এ আপডেট হয়', textEn: 'Its `value` comes from React state and updates via `onChange`', isCorrect: true },
          { textBn: 'এতে শুধু `required` অ্যাট্রিবিউট থাকে', textEn: 'It has the HTML `required` attribute', isCorrect: false },
          { textBn: 'এটি CSS দিয়ে `disabled` করা থাকে', textEn: 'It is visually styled with `pointer-events: none`', isCorrect: false },
          { textBn: 'এটি `<form>` ট্যাগের বাইরে থাকে', textEn: 'It sits outside any `<form>` element', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`<input value={text} />` লিখলে কিন্তু `onChange` না দিলে কী হয়?',
        questionEn: 'What happens if you render `<input value={text} />` without providing an `onChange` handler?',
        explanationBn: 'React সবসময় `text` state-এর পুরনো মানই বসিয়ে রাখে, ফলে ইনপুটটি কার্যত read-only হয়ে যায় এবং টাইপ করা যায় না।',
        explanationEn: 'React keeps forcing the input back to `text`, making it effectively read-only (and logs a warning in dev).',
        options: [
          { textBn: 'ইনপুটটি read-only হয়ে যায়, ইউজার টাইপ করতে পারে না', textEn: 'The input becomes locked/read-only so typing does not update it', isCorrect: true },
          { textBn: 'React নিজে থেকেই একটি `onChange` তৈরি করে নেয়', textEn: 'React auto-generates an `onChange` handler', isCorrect: false },
          { textBn: 'ফর্ম নিজে থেকেই সাবমিট হয়ে যায়', textEn: 'The form submits automatically on page load', isCorrect: false },
          { textBn: 'ইনপুটটি পেজ থেকে মুছে যায়', textEn: 'The input disappears from the DOM', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'lifting-state',
    groupKey: 'react-state',
    sortOrder: 14,
    titleBn: 'Lifting State Up',
    titleEn: 'Lifting State Up',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার অ্যাপে পাশাপাশি দুটি কম্পোনেন্ট আছে: \`SearchBox\` আর \`CourseList\`। ইউজার \`SearchBox\`-এ লিখলে \`CourseList\`-এ রেজাল্ট ফিল্টার হতে হবে। কিন্তু React-এ দুই ভাইবোন (**siblings**) সরাসরি একে অন্যের state পড়তে পারে না!

সমাধান খুব সহজ: **state-টাকে দুজনের কাছের সাধারণ Parent কম্পোনেন্টে তুলে দাও** — একেই বলে **Lifting State Up**।

## কীভাবে কাজ করে?

1. \`query\` state থাকবে প্যারেন্ট \`CoursePage\`-এ।
2. প্যারেন্ট \`query\` ও \`setQuery\` পাঠাবে \`SearchBox\`-এ।
3. প্যারেন্ট \`query\` পাঠাবে \`CourseList\`-এ।

\`\`\`tsx
function CoursePage() {
  const [query, setQuery] = useState('')
  const courses = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React']
  const filtered = courses.filter((c) =>
    c.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section>
      <SearchBox value={query} onChange={setQuery} />
      <CourseList items={filtered} />
    </section>
  )
}
\`\`\`

## TryIt: একই State দিয়ে দুটি অংশ একসাথে সিঙ্ক

নিচের সার্চ বক্সে টাইপ করে দেখো — একটি \`query\` ভ্যালু থেকে একই সাথে রেজাল্ট সংখ্যা ও তালিকা দুটিই আপডেট হচ্ছে:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <input id="q" placeholder="কোর্স খুঁজুন (যেমন: script)..." style="width:100%;max-width:260px;padding:6px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px" />
  <div id="count" style="font-size:12px;color:#475569;margin-bottom:4px"></div>
  <ul id="list" style="margin:0;padding-left:18px"></ul>
</div>
<script>
  const courses = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React'];
  const q = document.getElementById('q');
  const count = document.getElementById('count');
  const list = document.getElementById('list');

  function render(query) {
    const filtered = courses.filter((c) => c.toLowerCase().includes(query.toLowerCase()));
    count.textContent = \`মোট পাওয়া গেছে: \${filtered.length}টি\`;
    list.innerHTML = filtered.map((c) => \`<li>\${c}</li>\`).join('') || '<li>কোনো কোর্স মেলেনি</li>';
  }

  q.addEventListener('input', () => render(q.value));
  render('');
</script>
\`\`\`

[[tip]]
**Derived Data আলাদা state-এ রেখো না!** উপরের উদাহরণে \`filtered\` অ্যারেটি আলাদা \`useState\` নয় — \`query\` বদলালেই সরাসরি হিসাব করে নেওয়া হয়েছে। এতে দুটো state একে অপরের সাথে mismatch হওয়ার কোনো সুযোগ থাকে না।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Suppose two sibling components need to stay in sync: a \`SearchBox\` where users type, and a \`CourseList\` that displays matching results. Since React data flows downward, siblings cannot read each other’s state directly.

The standard fix is **lifting state up**: move the shared state into their closest common parent and pass values and updater callbacks down as props.

## Parent Coordinates Both Siblings

\`\`\`tsx
function CoursePage() {
  const [query, setQuery] = useState('')
  const courses = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React']
  const filtered = courses.filter((c) =>
    c.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section>
      <SearchBox value={query} onChange={setQuery} />
      <CourseList items={filtered} />
    </section>
  )
}
\`\`\`

## Try Shared State Sync Live

Type inside the box below — one single \`query\` value drives both the result count and the filtered list simultaneously:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <input id="q" placeholder="Filter courses (e.g. script)..." style="width:100%;max-width:260px;padding:6px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px" />
  <div id="count" style="font-size:12px;color:#475569;margin-bottom:4px"></div>
  <ul id="list" style="margin:0;padding-left:18px"></ul>
</div>
<script>
  const courses = ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React'];
  const q = document.getElementById('q');
  const count = document.getElementById('count');
  const list = document.getElementById('list');

  function render(query) {
    const filtered = courses.filter((c) => c.toLowerCase().includes(query.toLowerCase()));
    count.textContent = \`Matches: \${filtered.length}\`;
    list.innerHTML = filtered.map((c) => \`<li>\${c}</li>\`).join('') || '<li>No matches found</li>';
  }

  q.addEventListener('input', () => render(q.value));
  render('');
</script>
\`\`\`

[[tip]]
**Do not duplicate derived values in state.** Notice \`filtered\` above is calculated right during render from \`query\` and \`courses\` — no extra \`useState\` needed, and zero risk of stale mismatches.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'দুটি sibling কম্পোনেন্টের মধ্যে একই ডাটা শেয়ার ও সিঙ্ক করার সঠিক React প্যাটার্ন কী?',
        questionEn: 'What is the standard React pattern for keeping two sibling components synchronized on the same data?',
        explanationBn: 'দুই ভাইবোন সরাসরি state শেয়ার করতে পারে না; তাদের কাছের সাধারণ Parent-এ state তুলে দিয়ে props হিসেবে নিচে পাঠাতে হয়।',
        explanationEn: 'Lift the shared state to the closest common parent and pass the value and setter callback down via props.',
        options: [
          { textBn: 'State-কে দুজনের সাধারণ Parent-এ তুলে দেওয়া (Lifting State Up)', textEn: 'Lift the state up to their closest common parent', isCorrect: true },
          { textBn: 'একই state দুটো কম্পোনেন্টে আলাদাভাবে কপি করে রাখা', textEn: 'Duplicate the exact same state inside both siblings', isCorrect: false },
          { textBn: 'Window গ্লোবাল ভেরিয়েবলে রাখা', textEn: 'Store it on `window.sharedData`', isCorrect: false },
          { textBn: 'চাইল্ড থেকে চাইল্ডে CSS দিয়ে ডাটা পাঠানো', textEn: 'Pass the data via CSS custom properties', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`courses` ও `query` থেকে পাওয়া `filteredCourses` অ্যারেটি কি আলাদা `useState`-এ রাখা উচিত?',
        questionEn: 'Should `filteredCourses` (computed from `courses` and `query`) live in its own `useState`?',
        explanationBn: 'না! যেটা বর্তমান props বা state থেকে সরাসরি হিসাব করা যায়, সেটা রেন্ডারের সময়ই calculate করা ভালো — একে derived value বলে।',
        explanationEn: 'No — calculate derived data during render instead of storing redundant state that can fall out of sync.',
        options: [
          { textBn: 'না, রেন্ডারের সময়ই সরাসরি হিসাব (derive) করা ভালো', textEn: 'No, compute it directly during render as derived data', isCorrect: true },
          { textBn: 'হ্যাঁ, প্রতিবার নতুন state তৈরি করা বাধ্যতামূলক', textEn: 'Yes, React requires every array to live in state', isCorrect: false },
          { textBn: 'হ্যাঁ, শুধু `localStorage`-এ রাখা যাবে', textEn: 'Yes, and duplicate it inside `localStorage`', isCorrect: false },
          { textBn: 'শুধু ক্লাস কম্পোনেন্টে হিসাব করা যায়', textEn: 'Derived values only work in class components', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'use-effect',
    groupKey: 'react-state',
    sortOrder: 15,
    titleBn: 'React useEffect হুক',
    titleEn: 'React useEffect Hook',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি React কম্পোনেন্টের মূল কাজ হলো JSX রিটার্ন করা (Pure rendering)। কিন্তু বাস্তব অ্যাপে রেন্ডারের **বাইরেও** কিছু কাজ করতে হয় — যেমন API থেকে ডাটা আনা, \`document.title\` বদলানো, \`localStorage\`-এ সেভ করা বা টাইমার চালু করা। এসব বাইরের কাজকে বলে **Side Effects**, আর এগুলো চালানোর জায়গাই হলো **\`useEffect\`**।

## \`useEffect\`-এর ৩টি ধরন (Dependency Array অনুযায়ী)

| লেখা | কখন রান হয় |
| --- | --- |
| \`useEffect(() => { ... }, [])\` | শুধু কম্পোনেন্ট প্রথমবার মাউন্ট হলে **১ বার** |
| \`useEffect(() => { ... }, [count])\` | প্রথমবার এবং প্রতিবার \`count\` বদলালে |
| \`useEffect(() => { ... })\` | **প্রতিটি রেন্ডারে** (খুবই বিরল, সতর্ক থাকো!) |

\`\`\`tsx
import { useEffect, useState } from 'react'

function PageTitleCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = \`মোট ক্লিক: \${count}\`
  }, [count]) // শুধু count বদলালেই টাইটেল আপডেট হবে

  return <button onClick={() => setCount((c) => c + 1)}>ক্লিক ({count})</button>
}
\`\`\`

## TryIt: Dependency Array কীভাবে কাজ করে দেখো

নিচের JS সিমুলেশনটি চালিয়ে দেখো — শুধু ডিপেন্ডেন্সি বদলালেই ইফেক্টটি আবার ফায়ার হয়:

\`\`\`js
let prevDep = null;
function runEffect(count, theme) {
  if (prevDep !== count) {
    console.log(\`[Effect ফায়ার] count বদলেছে -> \${count} (theme: \${theme})\`);
    prevDep = count;
  } else {
    console.log(\`[Skip] শুধু theme (\${theme}) বদলেছে, count একই (\${count})\`);
  }
}

runEffect(0, 'light'); // প্রথমবার রান
runEffect(0, 'dark');  // skip!
runEffect(1, 'dark');  // আবার রান!
\`\`\`

[[warn]]
\`useEffect\`-এর ভেতরে কোনো state আপডেট করে সেই একই state-কে dependency array-তে দিয়ে দিলে (যেমন \`useEffect(() => setCount(count + 1), [count])\`) অ্যাপটি **অসীম লুপে (infinite loop)** আটকে ব্রাউজার ক্র্যাশ করাবে!
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Rendering in React should stay pure: take props and state, return JSX. Talking to anything outside React — browser APIs like \`document.title\`, \`localStorage\`, timers, or fetching data from a server — is a **side effect**, and **\`useEffect\`** lets you synchronize with those external systems after React paints the screen.

## The Dependency Array Decides *When* It Runs

| Form | When It Runs |
| --- | --- |
| \`useEffect(fn, [])\` | Once after the initial mount |
| \`useEffect(fn, [count])\` | On mount and whenever \`count\` changes |
| \`useEffect(fn)\` | After **every** render (rarely what you want!) |

\`\`\`tsx
import { useEffect, useState } from 'react'

function PageTitleCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = \`Clicks: \${count}\`
  }, [count]) // runs only when count changes

  return <button onClick={() => setCount((c) => c + 1)}>Clicked {count}</button>
}
\`\`\`

## Try Dependency Matching Live

Run this tiny simulation showing why unrelated state changes skip the effect:

\`\`\`js
let prevDep = null;
function runEffect(count, theme) {
  if (prevDep !== count) {
    console.log(\`[Effect fired] count changed -> \${count} (theme: \${theme})\`);
    prevDep = count;
  } else {
    console.log(\`[Skipped] only theme (\${theme}) changed, count is still \${count}\`);
  }
}

runEffect(0, 'light'); // mount
runEffect(0, 'dark');  // skipped
runEffect(1, 'dark');  // fired again
\`\`\`

[[warn]]
Updating a state variable unconditionally inside an effect that depends on that same variable (\`useEffect(() => setCount(count + 1), [count])\`) creates an **infinite re-render loop** that freezes the tab.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`useEffect(() => { fetchData() }, [])` — এখানে খালি অ্যারে `[]` দেওয়ার অর্থ কী?',
        questionEn: 'What does the empty dependency array `[]` mean in `useEffect(() => { fetchData() }, [])`?',
        explanationBn: 'খালি dependency array মানে এই ইফেক্টটি কোনো state বা prop-এর ওপর নির্ভর করে না, তাই শুধু প্রথমবার মাউন্ট হওয়ার পর একবার রান হয়।',
        explanationEn: 'An empty dependency array tells React the effect has no reactive dependencies, so it runs only once after initial mount.',
        options: [
          { textBn: 'কম্পোনেন্ট মাউন্ট হওয়ার পর ইফেক্টটি শুধু একবার রান হবে', textEn: 'Run the effect only once after the initial mount', isCorrect: true },
          { textBn: 'প্রতিটি রেন্ডারেই ইফেক্টটি রান হবে', textEn: 'Run the effect after every single render', isCorrect: false },
          { textBn: 'ইফেক্টটি কখনোই রান হবে না', textEn: 'Never run the effect at all', isCorrect: false },
          { textBn: 'প্রতি ৫ সেকেন্ড পরপর রান হবে', textEn: 'Run on a 5-second interval automatically', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন কাজটি করলে `useEffect`-এ অসীম লুপ (infinite loop) তৈরি হয়?',
        questionEn: 'Which pattern inside `useEffect` triggers an infinite re-render loop?',
        explanationBn: '`[count]` ডিপেন্ডেন্সি রেখে ভেতরে শর্ত ছাড়াই `setCount` কল করলে প্রতিবার নতুন মান -> আবার ইফেক্ট -> আবার `setCount` এভাবে অনন্তকাল চলতে থাকে।',
        explanationEn: 'Calling `setCount` unconditionally while listing `count` as a dependency re-triggers the effect forever.',
        options: [
          { textBn: '`[count]` ডিপেন্ডেন্সি রেখে ভেতরে শর্ত ছাড়াই `setCount(count + 1)` কল করা', textEn: 'Calling `setCount(count + 1)` unconditionally with `[count]` as a dependency', isCorrect: true },
          { textBn: '`document.title` আপডেট করা', textEn: 'Updating `document.title` when `count` changes', isCorrect: false },
          { textBn: 'খালি অ্যারে `[]` দিয়ে একবার `console.log` করা', textEn: 'Logging once with an empty `[]` dependency array', isCorrect: false },
          { textBn: '`localStorage.setItem` কল করা', textEn: 'Saving a string to `localStorage` on change', isCorrect: false },
        ],
      },
    ],
  },
]
