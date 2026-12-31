import type { ReactChapterDef } from './types'

export const REACT_BATCH_07: ReactChapterDef[] = [
  {
    slug: 'react-typescript',
    groupKey: 'react-real-world',
    sortOrder: 31,
    titleBn: 'React with TypeScript',
    titleEn: 'React with TypeScript',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় React প্রোজেক্টে TypeScript ব্যবহার করলে ভুল প্রপ পাঠানো, \`undefined\` অ্যাক্সেস করা, বা ভুল ইভেন্ট টাইপ — এসব বাগ ব্রাউজার খোলার আগেই এডিটরে ধরা পড়ে যায়।

## ১. Props, \`children\` এবং Callback টাইপিং

\`\`\`tsx
import type { ReactNode } from 'react'

type CourseCardProps = {
  title: string
  lessons: number
  isFree?: boolean
  onEnroll: (title: string) => void
  children?: ReactNode
}

export function CourseCard({
  title,
  lessons,
  isFree = false,
  onEnroll,
  children,
}: CourseCardProps) {
  return (
    <article>
      <h3>{title} {isFree && '(ফ্রি)'}</h3>
      <p>মোট লেসন: {lessons}</p>
      {children}
      <button type="button" onClick={() => onEnroll(title)}>
        এনরোল করো
      </button>
    </article>
  )
}
\`\`\`

## ২. \`useState\`, \`useRef\` ও Event টাইপ

| হুক / ইভেন্ট | সাধারণ টাইপ উদাহরণ |
|---|---|
| \`useState<User \\| null>(null)\` | শুরুতে \`null\`, পরে অবজেক্ট হলে |
| \`useRef<HTMLInputElement>(null)\` | DOM ইনপুট ফোকাস করতে |
| \`React.ChangeEvent<HTMLInputElement>\` | ইনপুট \`onChange\` হ্যান্ডলার |
| \`React.FormEvent<HTMLFormElement>\` | ফর্ম \`onSubmit\` হ্যান্ডলার |

[[tip]]
সাধারণ মান যেমন \`useState(0)\` বা \`useState('')\`-এ আলাদা করে \`<number>\` বা \`<string>\` লেখার দরকার নেই — TypeScript নিজেই টাইপ অনুমান (infer) করে নেয়।
[[/tip]]

## ৩. Discriminated Union দিয়ে নিরাপদ UI স্টেট

\`\`\`tsx
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T }

function renderStatus(state: AsyncState<string[]>) {
  switch (state.status) {
    case 'idle': return <p>শুরু করতে ক্লিক করো</p>
    case 'loading': return <p>লোড হচ্ছে...</p>
    case 'error': return <p>এরর: {state.message}</p>
    case 'success': return <p>পাওয়া গেছে: {state.data.length}টি আইটেম</p>
  }
}
\`\`\`

[[warn]]
\`any\` টাইপ দিয়ে এরর চাপা দিও না! \`props: any\` লিখলে TypeScript-এর পুরো সুরক্ষাই চলে যায় এবং বাগ সরাসরি ইউজারের ব্রাউজারে পৌঁছে যায়।
[[/warn]]

## TryIt: Discriminated Union স্টেট সিমুলেশন

\`\`\`js
function renderState(state) {
  switch (state.status) {
    case 'idle': return 'শুরু করতে ক্লিক করো';
    case 'loading': return 'লোড হচ্ছে...';
    case 'error': return 'এরর: ' + state.message;
    case 'success': return 'মোট আইটেম: ' + state.data.length;
    default: return 'অজানা অবস্থা';
  }
}

console.log(renderState({ status: 'loading' }));
console.log(renderState({ status: 'error', message: 'নেটওয়ার্ক বন্ধ' }));
console.log(renderState({ status: 'success', data: ['HTML', 'CSS', 'React'] }));
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Pairing React with TypeScript moves a whole category of silly bugs — misspelled props, missing click handlers, nullable state crashes — out of the browser console and into red squiggles while you type.

## 1. Typing Props, \`children\`, and Callbacks

\`\`\`tsx
import type { ReactNode } from 'react'

type CourseCardProps = {
  title: string
  lessons: number
  isFree?: boolean
  onEnroll: (title: string) => void
  children?: ReactNode
}

export function CourseCard({
  title,
  lessons,
  isFree = false,
  onEnroll,
  children,
}: CourseCardProps) {
  return (
    <article>
      <h3>{title} {isFree && '(Free)'}</h3>
      <p>Lessons: {lessons}</p>
      {children}
      <button type="button" onClick={() => onEnroll(title)}>
        Enroll
      </button>
    </article>
  )
}
\`\`\`

## 2. Everyday Hook & Event Types

| API | Typical Type |
|---|---|
| \`useState<User \\| null>(null)\` | Starts empty, fills later |
| \`useRef<HTMLInputElement>(null)\` | Holding a DOM input ref |
| \`React.ChangeEvent<HTMLInputElement>\` | Input \`onChange\` handler |
| \`React.FormEvent<HTMLFormElement>\` | Form \`onSubmit\` handler |

[[tip]]
Skip redundant annotations like \`useState<number>(0)\` or \`useState<string>('')\`. TypeScript infers primitives automatically from the initial value.
[[/tip]]

## 3. Modeling Impossible States Out with Unions

Instead of three conflicting booleans (\`isLoading\`, \`isError\`, \`hasData\`), a discriminated union guarantees only valid combinations exist:

\`\`\`tsx
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T }

function renderStatus(state: AsyncState<string[]>) {
  switch (state.status) {
    case 'idle': return <p>Click to start</p>
    case 'loading': return <p>Loading...</p>
    case 'error': return <p>Error: {state.message}</p>
    case 'success': return <p>Loaded {state.data.length} items</p>
  }
}
\`\`\`

[[warn]]
Resist slapping \`any\` on stubborn props or events. Every \`any\` quietly disables type checking for every component downstream.
[[/warn]]

## Try Union State Rendering Live

\`\`\`js
function renderState(state) {
  switch (state.status) {
    case 'idle': return 'Click to start';
    case 'loading': return 'Loading...';
    case 'error': return 'Error: ' + state.message;
    case 'success': return 'Loaded items: ' + state.data.length;
    default: return 'Unknown state';
  }
}

console.log(renderState({ status: 'loading' }));
console.log(renderState({ status: 'error', message: 'Offline' }));
console.log(renderState({ status: 'success', data: ['HTML', 'CSS', 'React'] }));
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `Card` কম্পোনেন্টের `children` প্রপ-এর জন্য TypeScript-এ সবচেয়ে উপযুক্ত টাইপ কোনটি?',
        questionEn: 'Which TypeScript type is recommended for a component’s `children` prop?',
        explanationBn: '`ReactNode` স্ট্রিং, সংখ্যা, JSX এলিমেন্ট, ফ্র্যাগমেন্ট, `null` — সব বৈধ React চাইল্ড গ্রহণ করে।',
        explanationEn: '`ReactNode` accepts JSX elements, strings, numbers, arrays, fragments, and `null`.',
        options: [
          { textBn: '`ReactNode`', textEn: '`ReactNode`', isCorrect: true },
          { textBn: '`HTMLElement`', textEn: '`HTMLElement`', isCorrect: false },
          { textBn: '`string[]`', textEn: '`string[]`', isCorrect: false },
          { textBn: '`VoidFunction`', textEn: '`VoidFunction`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'আলাদা `isLoading`, `isError`, `data` বুলিয়ানের বদলে Discriminated Union ব্যবহার করার বড় সুবিধা কী?',
        questionEn: 'What is the main advantage of a discriminated union over separate `isLoading`, `isError`, and `data` booleans?',
        explanationBn: 'Discriminated union একই সাথে অসম্ভব অবস্থা (যেমন `loading` এবং `error` একসাথে `true`) তৈরি হতে দেয় না এবং `switch`-এ স্বয়ংক্রিয় টাইপ ন্যারোইং দেয়।',
        explanationEn: 'It prevents impossible flag combinations (like loading and errored simultaneously) and enables clean type narrowing in `switch` blocks.',
        options: [
          { textBn: 'অসম্ভব স্টেট কম্বিনেশন বন্ধ হয় এবং টাইপ ন্যারোইং নিরাপদ হয়', textEn: 'It prevents impossible states and narrows types safely', isCorrect: true },
          { textBn: 'নেটওয়ার্ক রিকোয়েস্ট দ্বিগুণ দ্রুত হয়', textEn: 'It doubles network request speed', isCorrect: false },
          { textBn: 'CSS বান্ডেল সাইজ কমে যায়', textEn: 'It shrinks CSS bundle size', isCorrect: false },
          { textBn: '`useState` ব্যবহারের দরকার থাকে না', textEn: 'It removes the need for `useState`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'state-architecture',
    groupKey: 'react-real-world',
    sortOrder: 32,
    titleBn: 'State Architecture',
    titleEn: 'State Architecture',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুরুতে সবাই একটা ভুল করে: সব ডেটা গ্লোবাল স্টোর বা Context-এ ঢুকিয়ে দেয়! ভালো **State Architecture** মানে হলো প্রতিটি ডেটাকে তার সঠিক জায়গায় রাখা — যতটা সম্ভব কাছাকাছি, ততটাই সহজ।

## কোন State কোথায় রাখবে?

| State-এর ধরন | উদাহরণ | সেরা সমাধান |
|---|---|---|
| Local UI State | মোডাল খোলা/বন্ধ, ড্রপডাউন, ফর্ম ইনপুট | \`useState\` |
| Sibling Shared State | ফিল্টার বার + রেজাল্ট লিস্ট | কাছের প্যারেন্টে Lift State Up |
| Low-Frequency App State | থিম (dark/light), ভাষা, ইউজার প্রোফাইল | \`useContext\` |
| Complex Multi-Component State | শপিং কার্ট, ড্যাশবোর্ড ড্রাফট, নোটিফিকেশন | \`useReducer\` বা Zustand |
| Server / API Cache State | প্রোডাক্ট লিস্ট, সার্চ রেজাল্ট, পেজিনেশন | TanStack Query / SWR |
| Shareable URL State | সার্চ কোয়েরি, সর্ট, বর্তমান পেজ নম্বর | URL (\`useSearchParams\`) |

## Derived State কখনো ডুপ্লিকেট কোরো না

যেই মানটি আগের state থেকে সরাসরি হিসাব করা যায়, সেটার জন্য আলাদা \`useState\` লিখো না:

\`\`\`tsx
// ভালো: রেন্ডারের সময় সরাসরি হিসাব করো
const [cart, setCart] = useState([
  { id: 1, title: 'কীবোর্ড', price: 2500 },
  { id: 2, title: 'মাউস', price: 900 },
])
const total = cart.reduce((sum, item) => sum + item.price, 0)
\`\`\`

[[important]]
**সবকিছু Context-এ রেখো না!** কোনো Context-এর মান প্রতি সেকেন্ডে বদলালে সেই Context পড়া সব কম্পোনেন্ট আবার রি-রেন্ডার হয়। দ্রুত বদলানো ডেটার জন্য লোকাল state বা ডেডিকেটেড স্টোর (যেমন Zustand) ভালো।
[[/important]]

## TryIt: Derived State বনাম Duplicate State

\`\`\`js
const tasks = [
  { id: 1, title: 'React শিখা', done: true },
  { id: 2, title: 'TS প্র্যাকটিস', done: false },
  { id: 3, title: 'প্রোজেক্ট বানানো', done: true },
];

// আলাদা doneCount state রাখার দরকার নেই!
const doneCount = tasks.filter((t) => t.done).length;
const pendingCount = tasks.length - doneCount;

console.log({ total: tasks.length, doneCount, pendingCount });
\`\`\`

[[tip]]
সার্চ ইনপুট, ফিল্টার বা ট্যাব বদলালে লিংক কপি করে কাউকে পাঠাতে পারবে কি না ভেবে দেখো — যদি উত্তর **হ্যাঁ** হয়, তবে সেটা \`useState\` নয়, URL query parameter-এ রাখো!
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `The most common architecture mistake in growing React apps is shoving every single variable into one global Context or store. Good **state architecture** puts each piece of data in the smallest home that still works.

## Choosing the Right Home for Each Kind of State

| State Category | Example | Best Tool |
|---|---|---|
| Local UI | Modal open, input draft, hover | \`useState\` |
| Sibling Shared | Filter bar + product list | Lift state to nearest parent |
| Low-Frequency Global | Theme, locale, current user | \`useContext\` |
| Rich Client Workflows | Cart, Kanban board, multi-step wizard | \`useReducer\` or Zustand |
| Remote Server Cache | API lists, pagination, background refetch | TanStack Query / SWR |
| Bookmarkable UI | Search term, active tab, sort order | URL (\`useSearchParams\`) |

## Never Store Derived Values

If a value can be computed from existing state or props, calculate it during render instead of syncing it with \`useEffect\`:

\`\`\`tsx
const [cart, setCart] = useState([
  { id: 1, title: 'Keyboard', price: 75 },
  { id: 2, title: 'Mouse', price: 35 },
])
const total = cart.reduce((sum, item) => sum + item.price, 0)
\`\`\`

[[important]]
**Context is great for configuration, not high-frequency updates.** Every time a Context value changes, every consumer re-renders. For rapidly changing shared state, reach for a selector-based store like Zustand or keep state local.
[[/important]]

## Try Computing Derived Metrics Live

\`\`\`js
const tasks = [
  { id: 1, title: 'Learn React', done: true },
  { id: 2, title: 'Practice TS', done: false },
  { id: 3, title: 'Ship project', done: true },
];

const doneCount = tasks.filter((t) => t.done).length;
const pendingCount = tasks.length - doneCount;

console.log({ total: tasks.length, doneCount, pendingCount });
\`\`\`

[[tip]]
Ask one quick question for filters and tabs: *"Should pasting this URL into a chat reopen the exact same view?"* If yes, put it in the URL with \`useSearchParams\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কার্টের আইটেম তালিকা থেকে মোট দাম (`total`) বের করতে কোন পদ্ধতিটি সবচেয়ে পরিষ্কার ও বাগ-মুক্ত?',
        questionEn: 'What is the cleanest, least bug-prone way to expose a shopping cart `total` from a `cart` array state?',
        explanationBn: '`total` একটি derived value — রেন্ডারের সময় সরাসরি `cart.reduce(...)` দিয়ে হিসাব করলে দুটো state কখনোই অসঙ্গত (out of sync) হবে না।',
        explanationEn: 'Compute `total` directly during render so it can never drift out of sync with `cart`.',
        options: [
          { textBn: 'রেন্ডারের সময় সরাসরি `cart.reduce(...)` দিয়ে হিসাব করা', textEn: 'Compute it during render using `cart.reduce(...)`', isCorrect: true },
          { textBn: 'আলাদা `useState(0)` বানিয়ে `useEffect`-এ আপডেট করা', textEn: 'Duplicate it in `useState` and sync via `useEffect`', isCorrect: false },
          { textBn: 'সবসময় `localStorage`-এ লিখে রাখা', textEn: 'Store it only inside `localStorage`', isCorrect: false },
          { textBn: 'একটি আলাদা গ্লোবাল Context তৈরি করা', textEn: 'Create a dedicated Context just for the total number', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সার্চ ফিল্টার ও পেজ নম্বর (`?q=react&page=2`) রাখার জন্য সবচেয়ে উপযুক্ত জায়গা কোনটি?',
        questionEn: 'Where should shareable filters like search query and page number (`?q=react&page=2`) live?',
        explanationBn: 'URL-এ রাখলে ইউজার পেজ রিফ্রেশ করলেও বা লিংক অন্য কাউকে পাঠালেও ঠিক একই ফিল্টারড ভিউ ফিরে পাবে।',
        explanationEn: 'Storing them in the URL keeps views bookmarkable, shareable, and preserved across reloads.',
        options: [
          { textBn: 'URL query parameter (`useSearchParams`)', textEn: 'URL query parameters (`useSearchParams`)', isCorrect: true },
          { textBn: 'শুধু `useRef`-এ', textEn: 'Inside a `useRef`', isCorrect: false },
          { textBn: 'একটি CSS কাস্টম প্রপার্টিতে', textEn: 'In a CSS custom property', isCorrect: false },
          { textBn: '`ErrorBoundary` state-এ', textEn: 'Inside an `ErrorBoundary` state', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'testing-basics',
    groupKey: 'react-real-world',
    sortOrder: 33,
    titleBn: 'Testing Components Basics',
    titleEn: 'Testing Components Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কোড একটু বদলালেই যদি ভয় লাগে *"আগের কোন বাটনটা ভেঙে গেল কে জানে!"* — তবে **কম্পোনেন্ট টেস্টিং** তোমার সেরা বন্ধু। আধুনিক React-এ সবচেয়ে জনপ্রিয় কম্বিনেশন হলো **Vitest** (বা Jest) + **React Testing Library (RTL)**।

## মূল নীতি: ইন্টারনাল নয়, ইউজারের চোখে টেস্ট করো

ভালো টেস্ট কখনো চেক করে না কম্পোনেন্টের ভেতরে \`count\` ভ্যারিয়েবলের নাম কী — বরং চেক করে স্ক্রিনে *"০"* লেখা আছে কি না, বাটনে ক্লিক করলে *"১"* দেখায় কি না।

\`\`\`tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Counter } from './Counter'

describe('Counter', () => {
  it('বাটনে ক্লিক করলে মান ১ বাড়ে', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    expect(screen.getByText('সংখ্যা: 0')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'বাড়াও' }))

    expect(screen.getByText('সংখ্যা: 1')).toBeInTheDocument()
  })
})
\`\`\`

## Query বাছাইয়ের অগ্রাধিকার ক্রম

| অগ্রাধিকার | Query | কেন ভালো |
|---|---|---|
| ১ম | \`getByRole('button', { name: 'সেভ' })\` | Accessibility ও আসল ইউজার আচরণ যাচাই করে |
| ২য় | \`getByLabelText('ইমেইল')\` | ফর্ম ইনপুট ও লেবেল সংযোগ চেক করে |
| ৩য় | \`getByText('সফল')\` | সাধারণ স্ট্যাটিক বা ডাইনামিক টেক্সট খুঁজতে |
| শেষ উপায় | \`getByTestId('...')\` | শুধু যখন ওপরের কোনোটিই ব্যবহার করা যায় না |

[[warn]]
\`screen.getByRole('button')\` ব্যবহার না করে শুধু CSS ক্লাস (\`.btn-green\`) ধরে টেস্ট লিখো না — পরে Tailwind ক্লাস বদলালেই অকারণে টেস্ট ফেল করবে!
[[/warn]]

## TryIt: মিনি টেস্ট রানার সিমুলেশন (Arrange–Act–Assert)

\`\`\`js
function assertEqual(actual, expected, label) {
  if (actual === expected) {
    console.log('PASS:', label);
  } else {
    console.log('FAIL:', label, '=> পেল:', actual, 'আশা ছিল:', expected);
  }
}

// Arrange
let count = 0;
const clickIncrement = () => { count += 1; };

// Act
clickIncrement();
clickIncrement();

// Assert
assertEqual(count, 2, 'দুইবার ক্লিকে মান ২ হবে');
assertEqual(count > 0, true, 'মান শূন্যের চেয়ে বড় হবে');
\`\`\`

[[tip]]
প্রতিটি টেস্টে **Arrange → Act → Assert** (সাজাও → কাজ চালাও → ফল যাচাই করো) ছন্দ মেনে চললে টেস্ট পড়া ও বোঝা অনেক সহজ হয়।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Automated tests let you refactor a component on Friday afternoon without crossing your fingers. In modern React, the standard setup pairs **Vitest** (or Jest) with **React Testing Library (RTL)**.

## Golden Rule: Test Behavior, Not Internals

Users never inspect your \`useState\` variable names or CSS utility classes. They read text, click buttons, and fill labeled inputs — your tests should do the exact same thing:

\`\`\`tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Counter } from './Counter'

describe('Counter', () => {
  it('increments the count when clicked', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    expect(screen.getByText('Count: 0')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Increment' }))

    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })
})
\`\`\`

## Preferred Query Order in RTL

| Priority | Query | Why |
|---|---|---|
| 1st | \`getByRole('button', { name: 'Save' })\` | Matches assistive tech and real users |
| 2nd | \`getByLabelText('Email')\` | Verifies form labels are properly wired |
| 3rd | \`getByText('Saved')\` | Checks visible confirmation copy |
| Last resort | \`getByTestId('...')\` | Use only when no semantic hook exists |

[[warn]]
Avoid asserting on fragile internal details like Tailwind class names or private state hooks. Refactoring how code looks should not break tests when behavior stayed identical.
[[/warn]]

## Try Arrange–Act–Assert Live

\`\`\`js
function assertEqual(actual, expected, label) {
  if (actual === expected) {
    console.log('PASS:', label);
  } else {
    console.log('FAIL:', label, '=> got:', actual, 'expected:', expected);
  }
}

// Arrange
let count = 0;
const clickIncrement = () => { count += 1; };

// Act
clickIncrement();
clickIncrement();

// Assert
assertEqual(count, 2, 'two clicks set count to 2');
assertEqual(count > 0, true, 'count stays positive');
\`\`\`

[[tip]]
Structure each test into three short beats: **Arrange** (render), **Act** (click/type), and **Assert** (check the screen).
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React Testing Library-তে একটি সেভ বাটন খুঁজে পাওয়ার সবচেয়ে সেরা query কোনটি?',
        questionEn: 'Which React Testing Library query is preferred for finding a Save button?',
        explanationBn: '`getByRole(\'button\', { name: ... })` অ্যাক্সেসিবিলিটি রোল এবং দৃশ্যমান নাম — দুটোই একসাথে যাচাই করে।',
        explanationEn: '`getByRole` mirrors how both users and screen readers locate interactive controls.',
        options: [
          { textBn: '`screen.getByRole(\'button\', { name: \'Save\' })`', textEn: '`screen.getByRole(\'button\', { name: \'Save\' })`', isCorrect: true },
          { textBn: '`document.querySelector(\'.btn-primary\')`', textEn: '`document.querySelector(\'.btn-primary\')`', isCorrect: false },
          { textBn: '`screen.getByTestId(\'save-btn\')`', textEn: '`screen.getByTestId(\'save-btn\')`', isCorrect: false },
          { textBn: '`container.firstChild`', textEn: '`container.firstChild`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কম্পোনেন্ট টেস্টের ক্ষেত্রে `Arrange -> Act -> Assert` ধারায় "Act" ধাপটিতে কী ঘটে?',
        questionEn: 'In the Arrange–Act–Assert pattern, what happens during the "Act" phase?',
        explanationBn: 'Act ধাপে ইউজারের আসল কাজটি (যেমন বাটন ক্লিক, ইনপুটে টাইপ বা ফর্ম সাবমিট) সিমুলেট করা হয়।',
        explanationEn: 'Act performs the user interaction being tested, such as clicking a button or typing into an input.',
        options: [
          { textBn: 'ইউজারের অ্যাকশন সিমুলেট করা (যেমন ক্লিক বা টাইপ করা)', textEn: 'Simulating user interactions like clicking or typing', isCorrect: true },
          { textBn: 'প্যাকেজ ইনস্টল করা', textEn: 'Installing npm packages', isCorrect: false },
          { textBn: 'Git-এ কোড পুশ করা', textEn: 'Pushing code to Git', isCorrect: false },
          { textBn: 'চূড়ান্ত আউটপুট `expect(...)` দিয়ে মিলিয়ে দেখা', textEn: 'Checking the final output with `expect(...)`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'best-practices',
    groupKey: 'react-real-world',
    sortOrder: 34,
    titleBn: 'React Best Practices',
    titleEn: 'React Best Practices',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কাজ চালানোর মতো React কোড লেখা সহজ, কিন্তু ৬ মাস পর নিজেই পড়ে বুঝতে পারাটাই আসল দক্ষতা। নিচের অভ্যাসগুলো মেনে চললে তোমার অ্যাপ থাকবে পরিষ্কার, দ্রুত ও বাগ-মুক্ত।

## ১. ছোট ও এক-কাজের কম্পোনেন্ট বানাও

একটি ফাইল ৩০০ লাইনের বেশি হয়ে গেলে সেটি ভাঙার সময় এসেছে। উদাহরণ: \`TaskPage\`-এর ভেতর \`TaskForm\`, \`TaskFilters\`, এবং \`TaskItem\` আলাদা করে রাখো।

## ২. \`useEffect\` যতটা পারো কম ব্যবহার করো

| যা করতে চাও | ভুল উপায় | সঠিক উপায় |
|---|---|---|
| \`firstName + lastName\` জোড়া দেওয়া | \`useEffect\` + \`setFullName\` | রেন্ডারের সময় সরাসরি \`const fullName = ...\` |
| বাটন ক্লিকে API পাঠানো | ফ্ল্যাগ state + \`useEffect\` | সরাসরি \`onClick\` / ফর্ম \`action\`-এ |
| প্রপ বদলালে ফর্ম রিসেট করা | \`useEffect\`-এ \`setValue\` | প্যারেন্ট থেকে \`key={userId}\` পাস করো |

## ৩. স্থিতিশীল \`key\`, Semantic HTML ও Accessibility

- তালিকায় কখনো অ্যারের index-কে \`key\` বানাবে না (যদি তালিকা সর্ট/ডিলিট হয়) — \`item.id\` ব্যবহার করো।
- ক্লিকযোগ্য \`<div onClick={...}>\` নয় — **\`<button type="button">\`** ব্যবহার করো! এতে কীবোর্ড (\`Enter\`/\`Space\`) ও স্ক্রিন রিডার আপনা-আপনি কাজ করবে।
- সব \`<input>\`-এর সাথে স্পষ্ট \`<label htmlFor="...">\` যুক্ত রাখো।

## ৪. Early Return দিয়ে নেস্টিং কমাও

\`\`\`tsx
function UserProfile({ user, loading }: Props) {
  if (loading) return <p>লোড হচ্ছে...</p>
  if (!user) return <p>ইউজার পাওয়া যায়নি।</p>
  return <h2>{user.name}</h2>
}
\`\`\`

[[tip]]
প্রোডাকশনে পাঠানোর আগে একটি দ্রুত চেক: **\`npm run build\`** এবং **\`npm run lint\`** ক্লিন কি না, খালি/এরর/লোডিং তিনটি স্টেটই দেখায় কি না, আর মোবাইলে বাটনগুলো সহজে ট্যাপ করা যায় কি না।
[[/tip]]

## TryIt: Early Return রিফ্যাক্টর সিমুলেশন

\`\`\`js
function formatOrder(order, isLoading) {
  if (isLoading) return 'অর্ডার লোড হচ্ছে...';
  if (!order) return 'কোনো অর্ডার পাওয়া যায়নি';
  if (order.items.length === 0) return 'কার্ট খালি';
  return \`মোট আইটেম: \${order.items.length}টি\`;
}

console.log(formatOrder(null, true));
console.log(formatOrder(null, false));
console.log(formatOrder({ items: [] }, false));
console.log(formatOrder({ items: ['চা', 'বিস্কুট'] }, false));
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing React that works on your laptop takes an hour. Writing React that your future self can read six months later comes down to a handful of calm habits.

## 1. Keep Components Small and Focused

When a single component climbs past ~200 lines, split logical regions into named pieces (\`TaskForm\`, \`TaskFilters\`, \`TaskItem\`). Small components are easier to read, test, and reuse.

## 2. Reach for \`useEffect\` Last

| Goal | Clunky Approach | Clean Approach |
|---|---|---|
| Combine \`firstName\` + \`lastName\` | \`useEffect\` + extra \`useState\` | Compute directly during render |
| Trigger POST on button click | Flag state + \`useEffect\` | Run inside \`onClick\` or form \`action\` |
| Reset form when \`userId\` changes | Sync props inside \`useEffect\` | Pass \`key={userId}\` to the form |

## 3. Stable Keys, Semantic HTML, and Accessibility

- Use unique \`item.id\` keys for dynamic lists that reorder or delete items.
- Use **\`<button type="button">\`** instead of clickable \`<div onClick>\` so keyboard navigation and screen readers work out of the box.
- Always pair every \`<input>\` with a visible \`<label htmlFor="...">\`.

## 4. Flatten Deep JSX with Early Returns

\`\`\`tsx
function UserProfile({ user, loading }: Props) {
  if (loading) return <p>Loading...</p>
  if (!user) return <p>User not found.</p>
  return <h2>{user.name}</h2>
}
\`\`\`

[[tip]]
Run a quick pre-ship check before deploying: verify loading/empty/error states, confirm keyboard Tab order works, and run both typecheck and production build cleanly.
[[/tip]]

## Try Early-Return Clarity Live

\`\`\`js
function formatOrder(order, isLoading) {
  if (isLoading) return 'Loading order...';
  if (!order) return 'No order found';
  if (order.items.length === 0) return 'Cart is empty';
  return \`Items in cart: \${order.items.length}\`;
}

console.log(formatOrder(null, true));
console.log(formatOrder(null, false));
console.log(formatOrder({ items: [] }, false));
console.log(formatOrder({ items: ['Tea', 'Samosa'] }, false));
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ক্লিকযোগ্য অ্যাকশনের জন্য `<div onClick={...}>`-এর বদলে `<button type="button">` ব্যবহার করা জরুরি কেন?',
        questionEn: 'Why should clickable actions use `<button type="button">` instead of `<div onClick={...}>`?',
        explanationBn: '`<button>` স্বয়ংক্রিয়ভাবে কীবোর্ড ফোকাস, `Enter`/`Space` অ্যাক্টিভেশন এবং স্ক্রিন রিডার সাপোর্ট দেয়।',
        explanationEn: 'Native `<button>` gives you keyboard focus, Enter/Space activation, and proper screen reader semantics automatically.',
        options: [
          { textBn: 'কীবোর্ড ফোকাস, Enter/Space সাপোর্ট ও অ্যাক্সেসিবিলিটি আপনা-আপনি পাওয়া যায়', textEn: 'It provides native keyboard focus, Enter/Space support, and accessibility', isCorrect: true },
          { textBn: '`<div>`-এ `onClick` জাভাস্ক্রিপ্টে নিষিদ্ধ', textEn: '`onClick` throws a syntax error on `<div>`', isCorrect: false },
          { textBn: '`<button>` React state স্বয়ংক্রিয়ভাবে সেভ করে', textEn: '`<button>` persists React state automatically', isCorrect: false },
          { textBn: '`<button>` সবসময় প্যারাগ্রাফের চেয়ে বড় হয়', textEn: '`<button>` is always wider than a paragraph', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`userId` বদলালে একটি `EditProfileForm`-এর ভেতরের সব state এক লাইনে রিসেট করার সেরা React কৌশল কী?',
        questionEn: 'What is the cleanest one-prop way to reset all internal state of `EditProfileForm` whenever `userId` changes?',
        explanationBn: '`<EditProfileForm key={userId} />` দিলে `userId` বদলানো মাত্র React পুরোনোটি সরিয়ে নতুন ফ্রেশ ইনস্ট্যান্স মাউন্ট করে — কোনো `useEffect` লাগে না।',
        explanationEn: 'Passing `key={userId}` tells React to unmount the old form and mount a fresh instance with clean initial state.',
        options: [
          { textBn: 'প্যারেন্ট থেকে `<EditProfileForm key={userId} />` পাস করা', textEn: 'Pass `key={userId}` from the parent component', isCorrect: true },
          { textBn: 'পুরো পেজ `window.location.reload()` করা', textEn: 'Call `window.location.reload()`', isCorrect: false },
          { textBn: 'গ্লোবাল ভ্যারিয়েবলে ফর্ম ডেটা রাখা', textEn: 'Store form drafts in a global variable', isCorrect: false },
          { textBn: '`setTimeout` দিয়ে ইনপুট খালি করা', textEn: 'Clear inputs inside a `setTimeout`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'task-board-project',
    groupKey: 'react-real-world',
    sortOrder: 35,
    titleBn: 'React Task Board Project',
    titleEn: 'React Task Board Project',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন! তুমি পুরো ৩৫ চ্যাপ্টারের React কোর্সের একদম ফাইনাল ক্যাপস্টোন প্রোজেক্টে পৌঁছে গেছ। এখন আমরা JSX, State, Immutability, Derived State, Filtering ও Persistence — সব মিলিয়ে একটি আসল **Interactive Task Board** বানাব।

## প্রোজেক্টের ফিচার তালিকা

- নতুন টাস্ক যোগ করা (ক্যাটাগরি ও প্রায়োরিটিসহ)
- **All / Active / Done** ফিল্টার ট্যাব
- এক ক্লিকে টাস্ক সম্পন্ন / অসম্পন্ন টগল ও ডিলিট করা
- \`useMemo\` ও Derived State-এর মতো মোট, শেষ ও বাকি টাস্কের লাইভ কাউন্টার
- \`localStorage\` সাপোর্ট — রিলোড করলেও টাস্ক মুছবে না

## TryIt: সম্পূর্ণ রানযোগ্য Task Board অ্যাপ

নিচের HTML/CSS/JS স্যান্ডবক্সটি সরাসরি **Run** করে টাস্ক যোগ, ফিল্টার ও সম্পন্ন করে দেখো:

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; font-family: system-ui, sans-serif; }
    body { margin: 0; padding: 16px; background: #0f172a; color: #f1f5f9; }
    .app { max-width: 520px; margin: 0 auto; background: #1e293b; border-radius: 12px; padding: 16px; border: 1px solid #334155; }
    h2 { margin: 0 0 12px; font-size: 18px; color: #38bdf8; }
    .stats { display: flex; gap: 10px; font-size: 12px; color: #cbd5e1; margin-bottom: 12px; }
    .stats span { background: #0f172a; padding: 4px 10px; border-radius: 6px; }
    form { display: flex; gap: 8px; margin-bottom: 12px; }
    input, select { background: #0f172a; color: #f8fafc; border: 1px solid #475569; border-radius: 8px; padding: 8px 10px; font-size: 13px; }
    input { flex: 1; }
    button { background: #22c55e; color: #052e16; border: none; border-radius: 8px; padding: 8px 12px; font-weight: 700; cursor: pointer; font-size: 13px; }
    .filters { display: flex; gap: 6px; margin-bottom: 12px; }
    .filters button { background: #334155; color: #e2e8f0; font-weight: 500; padding: 5px 10px; }
    .filters button.active { background: #38bdf8; color: #082f49; font-weight: 700; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
    li { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: #0f172a; padding: 8px 10px; border-radius: 8px; border: 1px solid #334155; }
    li.done .title { text-decoration: line-through; opacity: 0.6; }
    .left { display: flex; align-items: center; gap: 8px; }
    .badge { font-size: 11px; padding: 2px 6px; border-radius: 4px; background: #334155; color: #bae6fd; }
    .del { background: #ef4444; color: #fff; padding: 4px 8px; font-size: 12px; }
    .empty { text-align: center; color: #94a3b8; font-size: 13px; padding: 14px 0; }
    .msg { color: #fca5a5; font-size: 12px; min-height: 16px; margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="app">
    <h2>DevSchool Task Board</h2>
    <div class="stats" id="stats"></div>
    <form id="taskForm">
      <input id="taskInput" placeholder="নতুন টাস্ক লেখো..." />
      <select id="prioritySelect">
        <option value="High">High</option>
        <option value="Medium" selected>Medium</option>
        <option value="Low">Low</option>
      </select>
      <button type="submit">যোগ করো</button>
    </form>
    <div class="msg" id="msg"></div>
    <div class="filters">
      <button type="button" data-filter="all" class="active">All</button>
      <button type="button" data-filter="active">Active</button>
      <button type="button" data-filter="done">Done</button>
    </div>
    <ul id="list"></ul>
  </div>

  <script>
    const KEY = 'devschool-react-task-board';
    let tasks = [
      { id: 1, title: 'React Hooks রিভিশন', priority: 'High', done: true },
      { id: 2, title: 'TypeScript প্রোজেক্ট বিল্ড', priority: 'Medium', done: false },
    ];
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) tasks = JSON.parse(saved);
    } catch {}

    let filter = 'all';

    function save() {
      try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch {}
    }

    function render() {
      const done = tasks.filter((t) => t.done).length;
      const active = tasks.length - done;
      document.getElementById('stats').innerHTML =
        '<span>মোট: ' + tasks.length + '</span>' +
        '<span>বাকি: ' + active + '</span>' +
        '<span>সম্পন্ন: ' + done + '</span>';

      document.querySelectorAll('.filters button').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
      });

      const visible = tasks.filter((t) =>
        filter === 'all' ? true : filter === 'done' ? t.done : !t.done
      );

      const list = document.getElementById('list');
      if (!visible.length) {
        list.innerHTML = '<div class="empty">এই ফিল্টারে কোনো টাস্ক নেই।</div>';
        return;
      }

      list.innerHTML = visible.map((t) =>
        '<li class="' + (t.done ? 'done' : '') + '">' +
          '<div class="left">' +
            '<input type="checkbox" ' + (t.done ? 'checked' : '') + ' data-toggle="' + t.id + '" />' +
            '<span class="title">' + t.title.replace(/</g, '&lt;') + '</span>' +
            '<span class="badge">' + t.priority + '</span>' +
          '</div>' +
          '<button type="button" class="del" data-del="' + t.id + '">মুছো</button>' +
        '</li>'
      ).join('');
    }

    document.getElementById('taskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('taskInput');
      const msg = document.getElementById('msg');
      const title = input.value.trim();
      if (!title) { msg.textContent = 'টাস্কের নাম খালি রাখা যাবে না।'; return; }
      msg.textContent = '';
      tasks = [{ id: Date.now(), title, priority: document.getElementById('prioritySelect').value, done: false }, ...tasks];
      input.value = '';
      save();
      render();
    });

    document.querySelector('.filters').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filter = btn.dataset.filter;
      render();
    });

    document.getElementById('list').addEventListener('click', (e) => {
      const toggleId = e.target.dataset.toggle;
      const delId = e.target.dataset.del;
      if (toggleId) {
        tasks = tasks.map((t) => (String(t.id) === toggleId ? { ...t, done: !t.done } : t));
        save();
        render();
      } else if (delId) {
        tasks = tasks.filter((t) => String(t.id) !== delId);
        save();
        render();
      }
    });

    render();
  </script>
</body>
</html>
\`\`\`

## আসল React + TypeScript সমাধান (TSX আর্কিটেকচার)

[[solution]]
\`\`\`tsx
import { useEffect, useMemo, useState } from 'react'

type Priority = 'High' | 'Medium' | 'Low'
type Filter = 'all' | 'active' | 'done'
type Task = { id: number; title: string; priority: Priority; done: boolean }

export function TaskBoardApp() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const raw = localStorage.getItem('task-board')
    return raw ? (JSON.parse(raw) as Task[]) : []
  })
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('Medium')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem('task-board', JSON.stringify(tasks))
  }, [tasks])

  const visibleTasks = useMemo(
    () => tasks.filter((t) => (filter === 'all' ? true : filter === 'done' ? t.done : !t.done)),
    [tasks, filter]
  )

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    setTasks((prev) => [{ id: Date.now(), title: clean, priority, done: false }, ...prev])
    setTitle('')
  }

  return (
    <section>
      <form onSubmit={handleAdd}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="নতুন টাস্ক..." />
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button type="submit">যোগ করো</button>
      </form>
      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() =>
                setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))
              }
            />
            <span>{task.title} ({task.priority})</span>
            <button type="button" onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}>
              মুছো
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
\`\`\`
[[/solution]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `You made it to the capstone of the 35-chapter React track! This **Task Board** pulls together JSX, typed state, immutable updates, derived counters, filtering, and \`localStorage\` persistence in one cohesive app.

## What You Will Build

- Create tasks with a priority tag (\`High\`, \`Medium\`, \`Low\`)
- Switch between **All / Active / Done** filters
- Toggle completion and delete tasks immutably
- Live total, active, and completed counters derived straight from state
- Persistent storage in \`localStorage\` across reloads

## Try the Live Task Board Sandbox

Hit **Run**, add a few tasks, toggle checkboxes, and filter them live:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; font-family: system-ui, sans-serif; }
    body { margin: 0; padding: 16px; background: #0f172a; color: #f1f5f9; }
    .app { max-width: 520px; margin: 0 auto; background: #1e293b; border-radius: 12px; padding: 16px; border: 1px solid #334155; }
    h2 { margin: 0 0 12px; font-size: 18px; color: #38bdf8; }
    .stats { display: flex; gap: 10px; font-size: 12px; color: #cbd5e1; margin-bottom: 12px; }
    .stats span { background: #0f172a; padding: 4px 10px; border-radius: 6px; }
    form { display: flex; gap: 8px; margin-bottom: 12px; }
    input, select { background: #0f172a; color: #f8fafc; border: 1px solid #475569; border-radius: 8px; padding: 8px 10px; font-size: 13px; }
    input { flex: 1; }
    button { background: #22c55e; color: #052e16; border: none; border-radius: 8px; padding: 8px 12px; font-weight: 700; cursor: pointer; font-size: 13px; }
    .filters { display: flex; gap: 6px; margin-bottom: 12px; }
    .filters button { background: #334155; color: #e2e8f0; font-weight: 500; padding: 5px 10px; }
    .filters button.active { background: #38bdf8; color: #082f49; font-weight: 700; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
    li { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: #0f172a; padding: 8px 10px; border-radius: 8px; border: 1px solid #334155; }
    li.done .title { text-decoration: line-through; opacity: 0.6; }
    .left { display: flex; align-items: center; gap: 8px; }
    .badge { font-size: 11px; padding: 2px 6px; border-radius: 4px; background: #334155; color: #bae6fd; }
    .del { background: #ef4444; color: #fff; padding: 4px 8px; font-size: 12px; }
    .empty { text-align: center; color: #94a3b8; font-size: 13px; padding: 14px 0; }
    .msg { color: #fca5a5; font-size: 12px; min-height: 16px; margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="app">
    <h2>DevSchool Task Board</h2>
    <div class="stats" id="stats"></div>
    <form id="taskForm">
      <input id="taskInput" placeholder="Add a new task..." />
      <select id="prioritySelect">
        <option value="High">High</option>
        <option value="Medium" selected>Medium</option>
        <option value="Low">Low</option>
      </select>
      <button type="submit">Add</button>
    </form>
    <div class="msg" id="msg"></div>
    <div class="filters">
      <button type="button" data-filter="all" class="active">All</button>
      <button type="button" data-filter="active">Active</button>
      <button type="button" data-filter="done">Done</button>
    </div>
    <ul id="list"></ul>
  </div>

  <script>
    const KEY = 'devschool-react-task-board-en';
    let tasks = [
      { id: 1, title: 'Review React Hooks', priority: 'High', done: true },
      { id: 2, title: 'Ship TypeScript build', priority: 'Medium', done: false },
    ];
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) tasks = JSON.parse(saved);
    } catch {}

    let filter = 'all';

    function save() {
      try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch {}
    }

    function render() {
      const done = tasks.filter((t) => t.done).length;
      const active = tasks.length - done;
      document.getElementById('stats').innerHTML =
        '<span>Total: ' + tasks.length + '</span>' +
        '<span>Active: ' + active + '</span>' +
        '<span>Done: ' + done + '</span>';

      document.querySelectorAll('.filters button').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
      });

      const visible = tasks.filter((t) =>
        filter === 'all' ? true : filter === 'done' ? t.done : !t.done
      );

      const list = document.getElementById('list');
      if (!visible.length) {
        list.innerHTML = '<div class="empty">No tasks match this filter.</div>';
        return;
      }

      list.innerHTML = visible.map((t) =>
        '<li class="' + (t.done ? 'done' : '') + '">' +
          '<div class="left">' +
            '<input type="checkbox" ' + (t.done ? 'checked' : '') + ' data-toggle="' + t.id + '" />' +
            '<span class="title">' + t.title.replace(/</g, '&lt;') + '</span>' +
            '<span class="badge">' + t.priority + '</span>' +
          '</div>' +
          '<button type="button" class="del" data-del="' + t.id + '">Delete</button>' +
        '</li>'
      ).join('');
    }

    document.getElementById('taskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('taskInput');
      const msg = document.getElementById('msg');
      const title = input.value.trim();
      if (!title) { msg.textContent = 'Please enter a task title.'; return; }
      msg.textContent = '';
      tasks = [{ id: Date.now(), title, priority: document.getElementById('prioritySelect').value, done: false }, ...tasks];
      input.value = '';
      save();
      render();
    });

    document.querySelector('.filters').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filter = btn.dataset.filter;
      render();
    });

    document.getElementById('list').addEventListener('click', (e) => {
      const toggleId = e.target.dataset.toggle;
      const delId = e.target.dataset.del;
      if (toggleId) {
        tasks = tasks.map((t) => (String(t.id) === toggleId ? { ...t, done: !t.done } : t));
        save();
        render();
      } else if (delId) {
        tasks = tasks.filter((t) => String(t.id) !== delId);
        save();
        render();
      }
    });

    render();
  </script>
</body>
</html>
\`\`\`

## Full React + TypeScript Implementation

[[solution]]
\`\`\`tsx
import { useEffect, useMemo, useState } from 'react'

type Priority = 'High' | 'Medium' | 'Low'
type Filter = 'all' | 'active' | 'done'
type Task = { id: number; title: string; priority: Priority; done: boolean }

export function TaskBoardApp() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const raw = localStorage.getItem('task-board')
    return raw ? (JSON.parse(raw) as Task[]) : []
  })
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('Medium')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem('task-board', JSON.stringify(tasks))
  }, [tasks])

  const visibleTasks = useMemo(
    () => tasks.filter((t) => (filter === 'all' ? true : filter === 'done' ? t.done : !t.done)),
    [tasks, filter]
  )

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    setTasks((prev) => [{ id: Date.now(), title: clean, priority, done: false }, ...prev])
    setTitle('')
  }

  return (
    <section>
      <form onSubmit={handleAdd}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task..." />
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button type="submit">Add</button>
      </form>
      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() =>
                setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))
              }
            />
            <span>{task.title} ({task.priority})</span>
            <button type="button" onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
\`\`\`
[[/solution]]

## Final Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Task Board-এ একটি নির্দিষ্ট টাস্কের `done` মান immutable ভাবে উল্টাতে (toggle) কোন অ্যারে মেথড ব্যবহার করা উচিত?',
        questionEn: 'Which array method cleanly toggles a single task’s `done` flag without mutating state?',
        explanationBn: '`.map()` একটি নতুন অ্যারে রিটার্ন করে — শুধু মিলে যাওয়া টাস্কটির কপি `{ ...t, done: !t.done }` বদলায়, বাকিগুলো অক্ষত রাখে।',
        explanationEn: '`.map()` returns a brand-new array with only the targeted item cloned and flipped.',
        options: [
          { textBn: '`prev.map((t) => t.id === id ? { ...t, done: !t.done } : t)`', textEn: '`prev.map((t) => t.id === id ? { ...t, done: !t.done } : t)`', isCorrect: true },
          { textBn: '`prev.find((t) => t.id === id).done = true`', textEn: '`prev.find((t) => t.id === id).done = true`', isCorrect: false },
          { textBn: '`prev.splice(id, 1)`', textEn: '`prev.splice(id, 1)`', isCorrect: false },
          { textBn: '`prev.sort()`', textEn: '`prev.sort()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Task Board-এর ফিল্টার করা তালিকা (`visibleTasks`) কি আলাদা `useState` দিয়ে সংরক্ষণ করা উচিত?',
        questionEn: 'Should the filtered `visibleTasks` list be stored inside its own separate `useState`?',
        explanationBn: 'না! এটি `tasks` ও `filter` থেকে সরাসরি বের করা যায় — তাই `useMemo` বা রেন্ডারে ফিল্টার করাই সেরা, ডুপ্লিকেট state নয়।',
        explanationEn: 'No — it is derived from `tasks` and `filter`, so compute it directly or memoize it with `useMemo`.',
        options: [
          { textBn: 'না, `tasks` ও `filter` থেকে সরাসরি হিসাব (`useMemo`) করা উচিত', textEn: 'No, derive it directly from `tasks` and `filter`', isCorrect: true },
          { textBn: 'হ্যাঁ, সবসময় আলাদা ৩টি `useState` রাখা বাধ্যতামূলক', textEn: 'Yes, always duplicate it into three `useState` hooks', isCorrect: false },
          { textBn: 'হ্যাঁ, কিন্তু শুধু ক্লাস কম্পোনেন্টে', textEn: 'Yes, but only in class components', isCorrect: false },
          { textBn: 'না, এটি CSS দিয়ে লুকানো যায় না', textEn: 'No, store it in `window.name` instead', isCorrect: false },
        ],
      },
    ],
  },
]
