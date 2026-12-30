import type { ReactChapterDef } from './types'

export const REACT_BATCH_02: ReactChapterDef[] = [
  {
    slug: 'props',
    groupKey: 'react-basics',
    sortOrder: 6,
    titleBn: 'React Props',
    titleEn: 'React Props',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**Props** (Properties) হলো এক কম্পোনেন্ট থেকে আরেক কম্পোনেন্টে ডাটা পাঠানোর সহজ মাধ্যম। HTML-এর অ্যাট্রিবিউট যেমন \`<img src="..." alt="..." />\` কাজ করে, React-এ প্রপস ঠিক সেভাবেই কাজ করে।

একটা চায়ের দোকানের অর্ডার স্লিপের কথা ভাবো — স্লিপে লেখা থাকে *"কাপ: ২, চিনি: কম"*। বাবুর্চি (চাইল্ড কম্পোনেন্ট) সেই স্লিপ পড়ে চা বানায়, কিন্তু নিজে স্লিপের লেখা বদলে ফেলে না।

## Props পাঠানো ও Destructuring

\`\`\`tsx
type StudentCardProps = {
  name: string
  course: string
  score?: number // ঐচ্ছিক প্রপ (default value দেওয়া যাবে)
}

function StudentCard({ name, course, score = 0 }: StudentCardProps) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>কোর্স: {course}</p>
      <small>স্কোর: {score}%</small>
    </article>
  )
}

export default function App() {
  return (
    <>
      <StudentCard name="রিয়া" course="React" score={92} />
      <StudentCard name="নাবিল" course="TypeScript" />
    </>
  )
}
\`\`\`

## Props-এর ৩টি মূল নিয়ম

| নিয়ম | মানে |
| --- | --- |
| Read-only | চাইল্ড কম্পোনেন্ট কখনোই প্রপ সরাসরি বদলাতে পারবে না |
| One-way flow | ডাটা সবসময় **Parent → Child** দিকে যায় |
| Default values | Destructuring-এ \`score = 0\` দিয়ে ডিফল্ট মান দেওয়া যায় |

## TryIt: একই ফাংশন, আলাদা Props

নিচের JS সিমুলেশনটি চালিয়ে দেখো — একই \`StudentCard\` ফাংশন আলাদা ডাটা পেয়ে আলাদা কার্ড বানায়:

\`\`\`js
function StudentCard({ name, course, score = 0 }) {
  return \`[\${course}] \${name} — স্কোর: \${score}%\`;
}

console.log(StudentCard({ name: 'রিয়া', course: 'React', score: 92 }));
console.log(StudentCard({ name: 'নাবিল', course: 'TypeScript' }));
\`\`\`

[[warn]]
কখনোই চাইল্ড কম্পোনেন্টের ভেতরে \`props.score = 100\` লিখবে না! React প্রপসকে **immutable (অপরিবর্তনীয়)** হিসেবে ধরে। কোনো মান বদলানোর দরকার হলে প্যারেন্টে **state** ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**Props** (short for properties) let a parent component pass data down to a child component. They look just like HTML attributes, except you can send strings, numbers, booleans, arrays, objects, or even functions.

Think of a kitchen ticket. The server writes *"2 Flat Whites, Oat Milk"* and hands it to the barista. The barista reads the ticket to make the drink — they do not rewrite the customer’s order ticket.

## Passing and Destructuring Props

\`\`\`tsx
type StudentCardProps = {
  name: string
  course: string
  score?: number // optional prop with a default
}

function StudentCard({ name, course, score = 0 }: StudentCardProps) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>Track: {course}</p>
      <small>Score: {score}%</small>
    </article>
  )
}

export default function App() {
  return (
    <>
      <StudentCard name="Priya" course="React" score={92} />
      <StudentCard name="Daniel" course="TypeScript" />
    </>
  )
}
\`\`\`

## Three Rules of Props

| Rule | Why It Matters |
| --- | --- |
| Read-only | A child must never mutate the props it receives |
| One-way flow | Data flows predictably from **Parent → Child** |
| Default values | Destructure with \`score = 0\` for clean optional props |

## Try Props Live

Run this quick JS version to see how one reusable function renders different cards from different props:

\`\`\`js
function StudentCard({ name, course, score = 0 }) {
  return \`[\${course}] \${name} — Score: \${score}%\`;
}

console.log(StudentCard({ name: 'Priya', course: 'React', score: 92 }));
console.log(StudentCard({ name: 'Daniel', course: 'TypeScript' }));
\`\`\`

[[warn]]
Never reassign a prop like \`props.score = 100\` inside a child component. Props are **immutable inputs**. When data needs to change over time, store it in **state** inside the owning component.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এ Props-এর ডাটা প্রবাহ (data flow) কোন দিকে হয়?',
        questionEn: 'In which direction do props flow in React?',
        explanationBn: 'React সবসময় one-way data flow মেনে চলে — ডাটা শুধু Parent কম্পোনেন্ট থেকে Child কম্পোনেন্টে যায়।',
        explanationEn: 'React enforces one-way data flow: props always travel downward from Parent to Child.',
        options: [
          { textBn: 'Parent থেকে Child-এর দিকে', textEn: 'From Parent down to Child', isCorrect: true },
          { textBn: 'Child থেকে সরাসরি Parent-এর দিকে', textEn: 'Directly upward from Child to Parent', isCorrect: false },
          { textBn: 'যেকোনো ফাইল থেকে যেকোনো ফাইলে', textEn: 'Arbitrarily between sibling files without a parent', isCorrect: false },
          { textBn: 'শুধু CSS থেকে JSX-এ', textEn: 'From CSS stylesheets into JSX', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি চাইল্ড কম্পোনেন্টে `{ count = 1 }` লেখার সুবিধা কী?',
        questionEn: 'What does `{ count = 1 }` accomplish when destructuring props?',
        explanationBn: 'প্যারেন্ট যদি `count` না পাঠায় (বা `undefined` পাঠায়), তখন স্বয়ংক্রিয়ভাবে `1` ডিফল্ট মান হিসেবে কাজ করবে।',
        explanationEn: 'If the parent omits `count` or passes `undefined`, the component safely falls back to the default value `1`.',
        options: [
          { textBn: 'প্যারেন্ট `count` না পাঠালে ডিফল্ট হিসেবে `1` ব্যবহার হবে', textEn: 'It uses `1` as a default when `count` is omitted or `undefined`', isCorrect: true },
          { textBn: 'এটি `count`-কে সবসময় `1` করে লক করে দেয়', textEn: 'It permanently locks `count` to `1` even if another value is passed', isCorrect: false },
          { textBn: 'এটি `count`-কে গ্লোবাল ভেরিয়েবল বানিয়ে দেয়', textEn: 'It turns `count` into a global variable', isCorrect: false },
          { textBn: 'এটি প্রপটিকে মিউটেবল করে তোলে', textEn: 'It allows mutating `props.count` directly', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'conditionals',
    groupKey: 'react-basics',
    sortOrder: 7,
    titleBn: 'React কন্ডিশনাল রেন্ডারিং',
    titleEn: 'React Conditional Rendering',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অনেক সময় শর্ত অনুযায়ী আলাদা UI দেখাতে হয় — যেমন ইউজার লগইন থাকলে **Dashboard**, না থাকলে **Login Button**। React-এ এর জন্য আলাদা কোনো টেমপ্লেট সিনট্যাক্স (যেমন \`v-if\`) নেই; সরাসরি সাধারণ JavaScript-ই ব্যবহার করা হয়।

## শর্ত অনুযায়ী UI দেখানোর ৩টি সহজ উপায়

| উপায় | কখন ব্যবহার করবে |
| --- | --- |
| \`if / return\` (Early return) | পুরো পেজ বা বড় ব্লক বদলাতে (যেমন loading / error অবস্থা) |
| Ternary \`a ? b : c\` | দুটো ছোট UI অপশনের মধ্যে বেছে নিতে |
| Logical \`&&\` | শর্ত সত্য হলে দেখাবে, মিথ্যা হলে কিছুই দেখাবে না |

\`\`\`tsx
type AuthBannerProps = {
  isLoading: boolean
  isLoggedIn: boolean
  unreadCount: number
}

function AuthBanner({ isLoading, isLoggedIn, unreadCount }: AuthBannerProps) {
  if (isLoading) {
    return <p>লোড হচ্ছে...</p>
  }

  return (
    <div>
      {isLoggedIn ? <h3>স্বাগতম ফিরে আসার জন্য!</h3> : <button>লগইন করো</button>}
      {unreadCount > 0 && <span>{unreadCount}টি নতুন নোটিফিকেশন</span>}
    </div>
  )
}
\`\`\`

## TryIt: ক্লাসিক \`0\` ফাঁদটি নিজের চোখে দেখো!

\`unreadCount && ...\` লিখলে \`unreadCount\` যদি \`0\` হয়, React স্ক্রিনে আস্ত একটা **\`0\`** প্রিন্ট করে দেয়! নিচের JS কোডটি চালিয়ে পার্থক্য দেখো:

\`\`\`js
function renderBuggy(count) {
  return count && \`\${count}টি মেসেজ\`;
}

function renderSafe(count) {
  return count > 0 ? \`\${count}টি মেসেজ\` : null;
}

console.log('Buggy (0):', renderBuggy(0));
console.log('Safe (0):', renderSafe(0));
console.log('Safe (4):', renderSafe(4));
\`\`\`

[[warn]]
\`&&\`-এর বাম পাশে কখনো সরাসরি সংখ্যা রাখবে না (যেমন \`items.length && <List />\`)। সবসময় **বুলিয়ান তুলনা** করো: \`items.length > 0 && <List />\`, অথবা টার্নারি ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Interfaces constantly branch based on state: show a spinner while loading, a login prompt for guests, or a badge when unread messages exist. React has no special \`v-if\` directive — you just use regular JavaScript.

## Three Everyday Ways to Branch JSX

| Pattern | Best For |
| --- | --- |
| Early \`if / return\` | Loading, error, or empty-state screens |
| Ternary \`cond ? A : B\` | Picking cleanly between two UI branches |
| Logical \`&&\` | Showing something or rendering nothing at all |

\`\`\`tsx
type AuthBannerProps = {
  isLoading: boolean
  isLoggedIn: boolean
  unreadCount: number
}

function AuthBanner({ isLoading, isLoggedIn, unreadCount }: AuthBannerProps) {
  if (isLoading) {
    return <p>Loading...</p>
  }

  return (
    <div>
      {isLoggedIn ? <h3>Welcome back!</h3> : <button>Sign In</button>}
      {unreadCount > 0 && <span>{unreadCount} unread alerts</span>}
    </div>
  )
}
\`\`\`

## Try the Classic \`0\` Bug Live

In JSX, \`0\` is falsy **yet React still renders it on screen**. Run this comparison to see why explicit booleans matter:

\`\`\`js
function renderBuggy(count) {
  return count && \`\${count} messages\`;
}

function renderSafe(count) {
  return count > 0 ? \`\${count} messages\` : null;
}

console.log('Buggy (0):', renderBuggy(0));
console.log('Safe (0):', renderSafe(0));
console.log('Safe (4):', renderSafe(4));
\`\`\`

[[warn]]
Never write \`items.length && <List />\`! When \`items\` is empty, React prints a stray **\`0\`** in your UI. Write \`items.length > 0 && <List />\` (or a ternary returning \`null\`).
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JSX-এ `{items.length && <ItemList />}` লিখলে `items` খালি অ্যারে হলে স্ক্রিনে কী দেখাবে?',
        questionEn: 'What renders on screen if you write `{items.length && <ItemList />}` when `items` is an empty array?',
        explanationBn: '`items.length` হলো `0`; React `false`, `null`, `undefined` লুকায়, কিন্তু সংখ্যা `0` সরাসরি টেক্সট হিসেবে রেন্ডার করে দেয়!',
        explanationEn: 'React ignores `false`, `null`, and `undefined`, but renders the number `0` literally on screen.',
        options: [
          { textBn: 'স্ক্রিনে `0` প্রিন্ট হবে', textEn: 'It renders the digit `0` on screen', isCorrect: true },
          { textBn: 'কিছুই দেখাবে না', textEn: 'It renders nothing at all', isCorrect: false },
          { textBn: '`<ItemList />` রেন্ডার হবে', textEn: 'It renders `<ItemList />` anyway', isCorrect: false },
          { textBn: 'কম্পাইল এরর দেবে', textEn: 'It throws a compile-time error', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কম্পোনেন্টে `loading` বা `error` অবস্থা দেখানোর সবচেয়ে পরিষ্কার উপায় কোনটি?',
        questionEn: 'Which pattern is cleanest for handling full loading or error states in a component?',
        explanationBn: 'উপরে `if (loading) return <Spinner />`-এর মতো early return লিখলে মূল JSX অনেক কম নেস্টেড ও সহজে পড়ার যোগ্য থাকে।',
        explanationEn: 'An early `if / return` keeps the main component markup flat, readable, and easy to follow.',
        options: [
          { textBn: 'Early `if / return` ব্যবহার করা', textEn: 'Use an early `if / return` statement', isCorrect: true },
          { textBn: 'পাঁচটি নেস্টেড টার্নারি লেখা', textEn: 'Stack five nested ternary operators', isCorrect: false },
          { textBn: '`switch` স্টেটমেন্ট JSX `{ }`-এর ভেতরে সরাসরি বসানো', textEn: 'Put a raw `switch` statement inside JSX `{ }`', isCorrect: false },
          { textBn: '`display: none` দিয়ে পুরো পেজ ঢেকে রাখা', textEn: 'Hide errors with `display: none`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'lists-keys',
    groupKey: 'react-basics',
    sortOrder: 8,
    titleBn: 'React লিস্ট ও Keys',
    titleEn: 'React Lists & Keys',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ওয়েব অ্যাপে প্রোডাক্ট, কমেন্ট বা টাস্কের তালিকা দেখাতে React-এ আমরা JavaScript-এর **\`.map()\`** মেথড ব্যবহার করি। তবে প্রতিটি লিস্ট আইটেমে একটি **ইউনিক \`key\`** প্রপ দেওয়া বাধ্যতামূলক।

ক্লাসরুমের রোল নম্বরের কথা ভাবো। কেউ ক্লাস থেকে বেরিয়ে গেলে বা নতুন কেউ ঢুকলে রোল নম্বর (ID) দেখে শিক্ষক সহজেই বুঝতে পারেন কোন ছাত্রটি কে। React-ও ঠিক একইভাবে **\`key\`** দেখে বোঝে কোন আইটেমটি নতুন এসেছে, কোনটা সরে গেছে বা বদলেছে।

## \`.map()\` ও \`key\` দিয়ে লিস্ট রেন্ডার

\`\`\`tsx
type Lesson = {
  id: string
  title: string
  done: boolean
}

function LessonList({ lessons }: { lessons: Lesson[] }) {
  return (
    <ul>
      {lessons.map((lesson) => (
        <li key={lesson.id}>
          {lesson.done ? '✅' : '⬜'} {lesson.title}
        </li>
      ))}
    </ul>
  )
}
\`\`\`

## ভালো Key বনাম খারাপ Key

| \`key\` এর উৎস | ব্যবহার করা যাবে? |
| --- | --- |
| ডেটাবেস বা ইউনিক \`item.id\` | হ্যাঁ, সবচেয়ে নিরাপদ ✅ |
| \`crypto.randomUUID()\` (ডাটা তৈরির সময়) | হ্যাঁ, একবার তৈরি করে ডাটাতেই রাখো ✅ |
| অ্যারে \`index\` (\`key={i}\`) | শুধু স্থির (static) লিস্টে; ডিলিট/সর্ট হলে বাগ তৈরি করে ⚠️ |
| \`key={Math.random()}\` (রেন্ডারের ভেতরে) | কখনোই না — প্রতিবার রেন্ডারে পুরো DOM নষ্ট হয় ❌ |

## TryIt: লিস্ট ফিল্টার ও ম্যাপ

নিচের TryIt-এ \`filter()\` আর \`map()\` একসাথে চালিয়ে দেখো কীভাবে শুধু সম্পন্ন না হওয়া টাস্কগুলো দেখানো যায়:

\`\`\`js
const tasks = [
  { id: 't1', title: 'Props শেখা', done: true },
  { id: 't2', title: 'Lists ও Keys প্র্যাকটিস', done: false },
  { id: 't3', title: 'Events বোঝা', done: false },
];

const pendingHtml = tasks
  .filter((t) => !t.done)
  .map((t) => \`<li data-key="\${t.id}">⬜ \${t.title}</li>\`)
  .join('\\n');

console.log(pendingHtml);
\`\`\`

[[warn]]
অ্যারে \`index\` কে \`key\` হিসেবে দিয়ে তালিকা থেকে আইটেম মুছলে বা রিঅর্ডার করলে ইনপুট বক্সের লেখা বা চেকবক্স **ভুল আইটেমে** চলে যায়! সবসময় ডাটার নিজস্ব স্থায়ী \`id\` ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `To display arrays of products, comments, or tasks in React, you transform data into JSX using **\`.map()\`**. Every sibling element returned from a list **needs a unique, stable \`key\` prop**.

Keys work like student IDs in a classroom. When someone switches seats or leaves, the ID still identifies who is who. React relies on \`key\` during reconciliation to match elements accurately between renders.

## Rendering a List with \`key\`

\`\`\`tsx
type Lesson = {
  id: string
  title: string
  done: boolean
}

function LessonList({ lessons }: { lessons: Lesson[] }) {
  return (
    <ul>
      {lessons.map((lesson) => (
        <li key={lesson.id}>
          {lesson.done ? '✅' : '⬜'} {lesson.title}
        </li>
      ))}
    </ul>
  )
}
\`\`\`

## Choosing Good vs Bad Keys

| Key Choice | Verdict |
| --- | --- |
| Database / stable \`item.id\` | Best choice ✅ |
| \`crypto.randomUUID()\` generated once when creating item | Great ✅ |
| Array \`index\` | Safe only for static lists that never reorder/delete ⚠️ |
| \`Math.random()\` inside render | Never — forces full unmount/remount every render ❌ |

## Try Filtering and Mapping a List

Combine \`.filter()\` and \`.map()\` below to render only pending items:

\`\`\`js
const tasks = [
  { id: 't1', title: 'Learn Props', done: true },
  { id: 't2', title: 'Practice Lists & Keys', done: false },
  { id: 't3', title: 'Handle Events', done: false },
];

const pending = tasks
  .filter((t) => !t.done)
  .map((t) => \`<li data-key="\${t.id}">⬜ \${t.title}</li>\`)
  .join('\\n');

console.log(pending);
\`\`\`

[[warn]]
Using array \`index\` as a \`key\` on editable or reorderable lists causes nasty bugs — typed text or checkbox state can stick to the wrong row after deletion. Always reach for a stable \`id\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এ লিস্ট রেন্ডার করার সময় ইউনিক `key` প্রপ দেওয়ার আসল কারণ কী?',
        questionEn: 'Why does React require a unique `key` prop on elements rendered in a list?',
        explanationBn: '`key` দেখে React বুঝতে পারে কোন আইটেমটি যোগ হয়েছে, মুছে গেছে বা বদলেছে, ফলে সঠিক DOM নোড ও state বজায় থাকে।',
        explanationEn: 'Keys let React track which items changed, were added, or were removed across renders so DOM state stays matched to the right item.',
        options: [
          { textBn: 'কোন আইটেম বদলেছে বা মুছেছে তা React-কে চিনতে সাহায্য করে', textEn: 'It helps React identify which items changed, moved, or were deleted', isCorrect: true },
          { textBn: 'এটি CSS গ্রিড কলাম তৈরি করে', textEn: 'It automatically generates CSS grid columns', isCorrect: false },
          { textBn: 'এটি অ্যারেকে স্বয়ংক্রিয়ভাবে সর্ট করে দেয়', textEn: 'It sorts the array alphabetically', isCorrect: false },
          { textBn: 'এটি `key` প্রপটিকে HTML DOM অ্যাট্রিবিউট হিসেবে ব্রাউজারে দেখায়', textEn: 'It exposes a clickable `key` attribute in DevTools', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'রেন্ডারের ভেতরে `key={Math.random()}` ব্যবহার করা কেন মারাত্মক ভুল?',
        questionEn: 'Why is `key={Math.random()}` inside a render function a serious mistake?',
        explanationBn: 'প্রতিবার রেন্ডারে নতুন র‍্যান্ডম key তৈরি হলে React আগের আইটেমগুলো মুছে একদম নতুন করে মাউন্ট করে — এতে পারফরম্যান্স নষ্ট হয় ও state হারায়।',
        explanationEn: 'Random keys change on every render, forcing React to destroy and recreate every list item and wipe out its state.',
        options: [
          { textBn: 'প্রতিবার রেন্ডারে সব আইটেম নতুন করে তৈরি হয় ও state হারায়', textEn: 'Every render unmounts and remounts all items, losing state', isCorrect: true },
          { textBn: 'JavaScript-এ `Math.random()` কাজ করে না', textEn: '`Math.random()` is banned inside React components', isCorrect: false },
          { textBn: 'শুধু বিজোড় সংখ্যার আইটেম রেন্ডার হয়', textEn: 'Only odd-indexed items render', isCorrect: false },
          { textBn: 'লিস্টের প্রথম আইটেমটি লুকিয়ে যায়', textEn: 'The first list item becomes invisible', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'events',
    groupKey: 'react-basics',
    sortOrder: 9,
    titleBn: 'React ইভেন্টস',
    titleEn: 'React Events',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাটনে ক্লিক করা, ইনপুটে টাইপ করা বা ফর্ম সাবমিট করা — এসব ইউজার অ্যাকশন ধরতে React HTML-এর মতোই ইভেন্ট হ্যান্ডলার দেয়, তবে দুটো ছোট পার্থক্য আছে: নামগুলো **camelCase** (\`onClick\`, \`onChange\`, \`onSubmit\`), আর স্ট্রিংয়ের বদলে সরাসরি **ফাংশন** পাস করতে হয়।

## ফাংশন পাস করো, কল করে দিও না!

\`\`\`tsx
function ActionButtons() {
  function handleSave() {
    console.log('সেভ করা হয়েছে!')
  }

  function handleDelete(id: number) {
    console.log('ডিলিট আইটেম:', id)
  }

  return (
    <div>
      {/* সঠিক: ফাংশনের রেফারেন্স পাস */}
      <button onClick={handleSave}>সেভ</button>

      {/* প্যারামিটার পাঠাতে arrow function দিয়ে মুড়ে দাও */}
      <button onClick={() => handleDelete(42)}>ডিলিট #42</button>
    </div>
  )
}
\`\`\`

## \`e.preventDefault()\` ও \`e.stopPropagation()\`

- **\`e.preventDefault()\`** — ফর্ম সাবমিট হলে ব্রাউজারের ডিফল্ট পেজ রিলোড থামায়।
- **\`e.stopPropagation()\`** — ক্লিক ইভেন্টটি প্যারেন্ট এলিমেন্টে ছড়িয়ে পড়া (**bubbling**) থামায়।

## TryIt: লাইভ ইভেন্ট হ্যান্ডলিং (কোনো \`alert()\` নেই!)

নিচের HTML/JS উদাহরণটি রান করো এবং বাটনে ক্লিক ও ফর্ম সাবমিট করে দেখো কীভাবে ইভেন্ট ধরা হয়:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <form id="demoForm" style="display:flex;gap:6px;margin-bottom:8px">
    <input id="nameInput" placeholder="তোমার নাম লেখো..." style="padding:6px;border:1px solid #94a3b8;border-radius:6px" />
    <button type="submit" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">পাঠাও</button>
  </form>
  <p id="log" style="margin:0;color:#0f766e;font-weight:600">ইভেন্ট দেখার অপেক্ষায়...</p>
</div>
<script>
  const form = document.getElementById('demoForm');
  const input = document.getElementById('nameInput');
  const log = document.getElementById('log');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim() || 'বন্ধু';
    log.textContent = \`হ্যালো, \${val}! ফর্ম রিলোড ছাড়াই সাবমিট হয়েছে।\`;
    input.value = '';
  });
</script>
\`\`\`

[[warn]]
সবচেয়ে বড় নতুনদের ভুল হলো \`onClick={handleDelete(42)}\` লেখা! এতে ক্লিক করার **আগেই** রেন্ডারের সময়ই ফাংশনটি সাথে সাথে রান হয়ে যায়। প্যারামিটার পাঠাতে হলে সবসময় \`onClick={() => handleDelete(42)}\` লেখো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Responding to clicks, typing, and form submissions in React looks familiar to HTML, with two differences: handler names use **camelCase** (\`onClick\`, \`onChange\`, \`onSubmit\`), and you pass a **function** inside curly braces instead of a string.

## Pass a Function — Don’t Call It Immediately

\`\`\`tsx
function ActionButtons() {
  function handleSave() {
    console.log('Saved!')
  }

  function handleDelete(id: number) {
    console.log('Deleted item:', id)
  }

  return (
    <div>
      {/* Right: pass the function reference */}
      <button onClick={handleSave}>Save</button>

      {/* Right: wrap parameterized calls in an arrow function */}
      <button onClick={() => handleDelete(42)}>Delete #42</button>
    </div>
  )
}
\`\`\`

## Two Handy Event Methods

- **\`e.preventDefault()\`** stops the browser’s default behavior (most commonly stopping a form submit from reloading the page).
- **\`e.stopPropagation()\`** keeps an event from bubbling up to a clickable parent container.

## Try Interactive Events Live

Run the snippet below, type your name, and submit — notice the page stays put while the DOM updates:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <form id="demoForm" style="display:flex;gap:6px;margin-bottom:8px">
    <input id="nameInput" placeholder="Enter your name..." style="padding:6px;border:1px solid #94a3b8;border-radius:6px" />
    <button type="submit" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">Send</button>
  </form>
  <p id="log" style="margin:0;color:#0f766e;font-weight:600">Waiting for submit...</p>
</div>
<script>
  const form = document.getElementById('demoForm');
  const input = document.getElementById('nameInput');
  const log = document.getElementById('log');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim() || 'friend';
    log.textContent = \`Hey \${val}! Form submitted without reloading.\`;
    input.value = '';
  });
</script>
\`\`\`

[[warn]]
Writing \`onClick={handleDelete(42)}\` calls \`handleDelete\` **immediately during render** instead of waiting for a click. Whenever you pass arguments, wrap it: \`onClick={() => handleDelete(42)}\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`onClick={handleDelete(5)}` লিখলে কী ঘটবে?',
        questionEn: 'What happens if you write `onClick={handleDelete(5)}` in JSX?',
        explanationBn: 'শেষে `()` থাকায় কম্পোনেন্ট রেন্ডার হওয়ার সাথে সাথেই ফাংশনটি রান হয়ে যায়, ইউজারের ক্লিকের অপেক্ষা করে না।',
        explanationEn: 'Adding `()` invokes the function immediately during render instead of passing a callback for the click event.',
        options: [
          { textBn: 'ক্লিকের আগেই রেন্ডারের সময় ফাংশনটি সাথে সাথে রান হবে', textEn: 'The function runs immediately during render before any click', isCorrect: true },
          { textBn: 'ক্লিক করলে ৫ বার রান হবে', textEn: 'It runs 5 times when clicked', isCorrect: false },
          { textBn: 'সঠিকভাবে ক্লিকের পর রান হবে', textEn: 'It waits properly until the user clicks', isCorrect: false },
          { textBn: 'ব্রাউজার পেজটি বন্ধ হয়ে যাবে', textEn: 'It closes the browser tab', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্ম সাবমিট করলে পেজ রিলোড হওয়া বন্ধ করতে কী কল করতে হয়?',
        questionEn: 'Which event method prevents a form submission from reloading the page?',
        explanationBn: '`e.preventDefault()` ব্রাউজারের ডিফল্ট ফর্ম সাবমিশন রিলোড থামিয়ে দেয়, যাতে React নিজেই সাবমিশন সামলাতে পারে।',
        explanationEn: '`e.preventDefault()` cancels the browser’s built-in form reload so React can handle the submission in JavaScript.',
        options: [
          { textBn: '`e.preventDefault()`', textEn: '`e.preventDefault()`', isCorrect: true },
          { textBn: '`e.stopReload()`', textEn: '`e.stopReload()`', isCorrect: false },
          { textBn: '`e.cancelSubmit()`', textEn: '`e.cancelSubmit()`', isCorrect: false },
          { textBn: '`e.preventBubble()`', textEn: '`e.preventBubble()`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'styling',
    groupKey: 'react-basics',
    sortOrder: 10,
    titleBn: 'React স্টাইলিং (CSS, Modules ও Dynamic Class)',
    titleEn: 'React Styling',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `React-এ ডিজাইন করার কোনো একটাই বাধ্যতামূলক উপায় নেই — সাধারণ CSS, **CSS Modules**, **Tailwind CSS**, কিংবা **ইনলাইন \`style\` অবজেক্ট** সবই চলে। তবে আধুনিক প্রজেক্টগুলোতে **Tailwind CSS** অথবা **CSS Modules** সবচেয়ে জনপ্রিয়।

## স্টাইল করার ৪টি উপায় এক নজরে

| পদ্ধতি | উদাহরণ | কখন ভালো |
| --- | --- | --- |
| Global CSS | \`import './App.css'\` | ফন্ট, রিসেট ও থিম ভেরিয়েবলের জন্য |
| CSS Modules | \`Button.module.css\` | কম্পোনেন্টের ক্লাস নাম অন্যদের সাথে না জড়াতে |
| Tailwind CSS | \`className="px-4 py-2 rounded"\` | দ্রুত ও পরিষ্কার আধুনিক UI বানাতে |
| Inline \`style\` | \`style={{ color: 'teal', fontSize: 18 }}\` | JS দিয়ে হিসাব করা ডাইনামিক মানের জন্য (যেমন progress bar width) |

## ডাইনামিক \`className\` ও \`style\`

\`\`\`tsx
type ProgressBarProps = {
  percent: number
  active: boolean
}

function ProgressBar({ percent, active }: ProgressBarProps) {
  return (
    <div className={\`track \${active ? 'track-active' : ''}\`}>
      <div
        className="fill"
        style={{ width: \`\${percent}%\`, backgroundColor: '#06b6d4' }}
      />
    </div>
  )
}
\`\`\`

## TryIt: লাইভ ডাইনামিক Progress Bar

নিচের স্লাইডারটি টেনে দেখো কীভাবে ইনলাইন \`width\` প্রপার্টি রিয়েল-টাইমে UI আপডেট করে:

\`\`\`html
<div style="font-family:sans-serif;padding:12px">
  <label style="display:block;margin-bottom:6px;font-weight:600">
    কোর্স প্রগ্রেস: <span id="pct">65</span>%
  </label>
  <div style="height:14px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-bottom:10px">
    <div id="bar" style="height:100%;width:65%;background:#06b6d4;transition:width 0.15s"></div>
  </div>
  <input id="slider" type="range" min="0" max="100" value="65" style="width:100%" />
</div>
<script>
  const slider = document.getElementById('slider');
  const bar = document.getElementById('bar');
  const pct = document.getElementById('pct');
  slider.addEventListener('input', () => {
    pct.textContent = slider.value;
    bar.style.width = slider.value + '%';
  });
</script>
\`\`\`

[[tip]]
ইনলাইন \`style\`-এ হাইফেনযুক্ত CSS নাম নয়, **camelCase** লিখতে হয়: \`background-color\` নয় \`backgroundColor\`, \`font-size\` নয় \`fontSize\`। আর সংখ্যা দিলে (যেমন \`padding: 12\`) React নিজেই \`px\` বসিয়ে নেয়।
[[/tip]]

[[note]]
এই কোর্সের পরেই আমাদের রোডম্যাপে **Tailwind CSS** আসছে — যেখানে আলাদা CSS ফাইল ছাড়াই খুব দ্রুত আধুনিক React ডিজাইন করা শিখবে!
[[/note]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `React does not force a single styling tool. You can use plain CSS files, **CSS Modules**, **Tailwind CSS**, or inline **\`style\` objects**. Most modern React teams pair utility classes (like Tailwind) or scoped CSS Modules with rare inline styles for dynamic values.

## Four Styling Options at a Glance

| Approach | Example | Best For |
| --- | --- | --- |
| Global CSS | \`import './App.css'\` | Resets, fonts, and CSS custom properties |
| CSS Modules | \`Button.module.css\` | Scoping class names locally to one component |
| Tailwind CSS | \`className="px-4 py-2 rounded"\` | Fast, consistent, modern component design |
| Inline \`style\` | \`style={{ color: 'teal', fontSize: 18 }}\` | Runtime-computed values like bar widths or positions |

## Dynamic Classes and Inline Styles

\`\`\`tsx
type ProgressBarProps = {
  percent: number
  active: boolean
}

function ProgressBar({ percent, active }: ProgressBarProps) {
  return (
    <div className={\`track \${active ? 'track-active' : ''}\`}>
      <div
        className="fill"
        style={{ width: \`\${percent}%\`, backgroundColor: '#06b6d4' }}
      />
    </div>
  )
}
\`\`\`

## Try a Dynamic Progress Bar Live

Drag the slider to mirror how a dynamic inline \`width\` updates smoothly from data:

\`\`\`html
<div style="font-family:sans-serif;padding:12px">
  <label style="display:block;margin-bottom:6px;font-weight:600">
    Course progress: <span id="pct">65</span>%
  </label>
  <div style="height:14px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-bottom:10px">
    <div id="bar" style="height:100%;width:65%;background:#06b6d4;transition:width 0.15s"></div>
  </div>
  <input id="slider" type="range" min="0" max="100" value="65" style="width:100%" />
</div>
<script>
  const slider = document.getElementById('slider');
  const bar = document.getElementById('bar');
  const pct = document.getElementById('pct');
  slider.addEventListener('input', () => {
    pct.textContent = slider.value;
    bar.style.width = slider.value + '%';
  });
</script>
\`\`\`

[[tip]]
Inline \`style\` keys must be **camelCase** (\`backgroundColor\`, \`borderRadius\`, \`zIndex\`). Numeric values like \`padding: 12\` automatically get \`px\` appended by React.
[[/tip]]

[[note]]
Right after this React course in our roadmap comes **Tailwind CSS**, where you will design responsive React interfaces rapidly without juggling dozens of CSS files.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এর ইনলাইন `style` অবজেক্টে `background-color` প্রপার্টিটি কীভাবে লিখতে হয়?',
        questionEn: 'How do you write the CSS `background-color` property inside a React inline `style` object?',
        explanationBn: 'JSX ইনলাইন style একটি JavaScript অবজেক্ট, তাই হাইফেনযুক্ত নামের বদলে camelCase (`backgroundColor`) লিখতে হয়।',
        explanationEn: 'Because inline styles in React are JavaScript objects, hyphenated CSS names become camelCase (`backgroundColor`).',
        options: [
          { textBn: '`style={{ backgroundColor: "teal" }}`', textEn: '`style={{ backgroundColor: "teal" }}`', isCorrect: true },
          { textBn: '`style="background-color: teal"`', textEn: '`style="background-color: teal"`', isCorrect: false },
          { textBn: '`style={{ background-color: "teal" }}`', textEn: '`style={{ background-color: "teal" }}`', isCorrect: false },
          { textBn: '`style={ bg: "teal" }`', textEn: '`style={ bg: "teal" }`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'CSS Modules (`Button.module.css`) ব্যবহারের সবচেয়ে বড় সুবিধা কী?',
        questionEn: 'What is the main advantage of using CSS Modules (e.g., `Button.module.css`)?',
        explanationBn: 'CSS Modules প্রতিটি ক্লাস নামকে স্বয়ংক্রিয়ভাবে লোকাল ও ইউনিক করে দেয়, ফলে অন্য কম্পোনেন্টের ক্লাসের সাথে কনফ্লিক্ট হয় না।',
        explanationEn: 'CSS Modules automatically scope class names locally to that component, preventing global naming collisions.',
        options: [
          { textBn: 'ক্লাস নাম লোকালি স্কোপড থাকে, অন্য কম্পোনেন্টের সাথে সংঘর্ষ হয় না', textEn: 'Class names are locally scoped, preventing style collisions', isCorrect: true },
          { textBn: 'সব HTML ট্যাগ অদৃশ্য হয়ে যায়', textEn: 'It hides all raw HTML tags from DevTools', isCorrect: false },
          { textBn: 'CSS ছাড়াই ছবি জেনারেট করা যায়', textEn: 'It generates PNG icons automatically', isCorrect: false },
          { textBn: 'সার্ভার স্পিড ১০ গুণ কমে যায়', textEn: 'It disables browser caching in production', isCorrect: false },
        ],
      },
    ],
  },
]
