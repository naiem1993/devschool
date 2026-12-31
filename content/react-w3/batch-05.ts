import type { ReactChapterDef } from './types'

export const REACT_BATCH_05: ReactChapterDef[] = [
  {
    slug: 'custom-hooks',
    groupKey: 'react-advanced',
    sortOrder: 21,
    titleBn: 'Custom Hooks',
    titleEn: 'Custom Hooks',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার অ্যাপের ৫টি কম্পোনেন্টেই একই \`localStorage\` সেভ/লোড কোড, অথবা একই \`fetch\` + \`loading\` + \`error\` লজিক লিখতে হচ্ছে। কপি-পেস্ট না করে সেই রিউজেবল লজিককে একটি \`use\`-দিয়ে-শুরু ফাংশনে নিয়ে রাখাই হলো **Custom Hook**।

মনে রাখবে: Custom Hook **UI (JSX)** রিটার্ন করে না — এটি শুধু **লজিক ও state** শেয়ার করে।

## একটি বাস্তব \`useLocalStorage\` Custom Hook

\`\`\`tsx
import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? (JSON.parse(saved) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}
\`\`\`

ব্যবহার করা একদম \`useState\`-এর মতোই সহজ:

\`\`\`tsx
const [name, setName] = useLocalStorage('studentName', '')
\`\`\`

## TryIt: কাস্টম টগল হুক সিমুলেশন

নিচের JS উদাহরণটি দেখো — একই \`createToggle\` লজিক দুটি আলাদা জায়গায় ব্যবহার হলেও তাদের state সম্পূর্ণ আলাদা থাকে:

\`\`\`js
function createToggle(initial = false) {
  let value = initial;
  return {
    get: () => value,
    toggle: () => { value = !value; return value; },
  };
}

const modal = createToggle(false);
const sidebar = createToggle(true);

console.log('modal:', modal.toggle());
console.log('sidebar:', sidebar.get()); // modal বদলালেও sidebar অপরিবর্তিত!
\`\`\`

[[important]]
Custom Hook **state শেয়ার করে না**, বরং **stateful লজিক শেয়ার করে**। দুটি কম্পোনেন্ট একই \`useToggle()\` কল করলে প্রতিটির নিজস্ব আলাদা state থাকে।
[[/important]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When several components repeat the same \`useState\` + \`useEffect\` choreography — syncing with \`localStorage\`, debouncing a search input, or tracking online status — extracting that logic into a **custom Hook** keeps your components short and readable.

A custom Hook is simply a JavaScript function whose name starts with **\`use\`** and that calls built-in Hooks inside.

## A Reusable \`useLocalStorage\` Hook

\`\`\`tsx
import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? (JSON.parse(saved) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}
\`\`\`

Call it anywhere just like \`useState\`:

\`\`\`tsx
const [name, setName] = useLocalStorage('studentName', '')
\`\`\`

## Try Isolated Hook State Live

Notice how two instances created from the same helper maintain completely independent state:

\`\`\`js
function createToggle(initial = false) {
  let value = initial;
  return {
    get: () => value,
    toggle: () => { value = !value; return value; },
  };
}

const modal = createToggle(false);
const sidebar = createToggle(true);

console.log('modal:', modal.toggle());
console.log('sidebar:', sidebar.get()); // unaffected by modal
\`\`\`

[[important]]
Custom Hooks share **stateful logic**, not **state itself**. Two components calling the same \`useToggle()\` each receive their own independent state slot.
[[/important]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি Custom Hook-এর নাম অবশ্যই কী দিয়ে শুরু হতে হয়?',
        questionEn: 'What naming convention must every React custom Hook follow?',
        explanationBn: '`use` প্রিফিক্স থাকলে React এবং ESLint বুঝতে পারে এটি একটি Hook এবং এর ভেতরে Rules of Hooks চেক করতে পারে।',
        explanationEn: 'Starting with `use` signals both React and ESLint to enforce the Rules of Hooks inside the function.',
        options: [
          { textBn: '`use` (যেমন `useToggle`, `useDebounce`)', textEn: '`use` (e.g. `useToggle`, `useDebounce`)', isCorrect: true },
          { textBn: '`hook` (যেমন `hookToggle`)', textEn: '`hook` (e.g. `hookToggle`)', isCorrect: false },
          { textBn: 'বড় হাতের অক্ষর (যেমন `ToggleHook`)', textEn: 'Uppercase like a component (`ToggleHook`)', isCorrect: false },
          { textBn: 'আন্ডারস্কোর `_` (যেমন `_toggle`)', textEn: 'An underscore prefix (`_toggle`)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি আলাদা কম্পোনেন্ট একই `useCounter()` কাস্টম হুক কল করলে তাদের `count` state কি একই হয়?',
        questionEn: 'If two separate components call the same `useCounter()` custom Hook, do they share the same `count` value?',
        explanationBn: 'না! Custom Hook শুধু লজিক শেয়ার করে — প্রতিটি কল নিজস্ব স্বাধীন state তৈরি করে।',
        explanationEn: 'No — custom Hooks reuse logic only; every component call gets its own isolated state.',
        options: [
          { textBn: 'না, প্রতিটির নিজস্ব আলাদা state থাকে', textEn: 'No, each component gets its own independent state', isCorrect: true },
          { textBn: 'হ্যাঁ, সব কম্পোনেন্টে একই সংখ্যা থাকে', textEn: 'Yes, they automatically share a global counter', isCorrect: false },
          { textBn: 'হ্যাঁ, কিন্তু শুধু `<StrictMode>`-এ', textEn: 'Yes, but only inside `<StrictMode>`', isCorrect: false },
          { textBn: 'দ্বিতীয় কম্পোনেন্টে এরর দেয়', textEn: 'The second call throws a duplicate-hook error', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'rules-of-hooks',
    groupKey: 'react-advanced',
    sortOrder: 22,
    titleBn: 'Rules of Hooks (হুকের নিয়মাবলি)',
    titleEn: 'Rules of Hooks',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `React কীভাবে মনে রাখে কোন \`useState\`-টা \`name\` আর কোনটা \`age\`? React ভেরিয়েবলের নাম দেখে না — সে শুধু **হুক কল হওয়ার ক্রম (call order)** দেখে! প্রথম কল = স্লট ০, দ্বিতীয় কল = স্লট ১।

তাই কোনো \`if\` ব্লক বা লুপের ভেতরে হুক কল করলে সেই ক্রম ভেঙে যায় এবং সব state এলোমেলো হয়ে যায়।

## হুকের ২টি অলঙ্ঘনীয় নিয়ম

1. **শুধু টপ লেভেলে কল করো** — কখনো \`if\`, \`for\`, \`while\`, বা নেস্টেড ফাংশনের ভেতরে হুক কল করবে না।
2. **শুধু React ফাংশন থেকে কল করো** — সাধারণ JS ফাংশন বা ইভেন্ট হ্যান্ডলারের ভেতরে নয়; শুধু React Component অথবা Custom Hook-এ।

## ভুল বনাম সঠিক

\`\`\`tsx
// ভুল: শর্তের ভেতরে useState!
function Profile({ isAdmin }: { isAdmin: boolean }) {
  if (isAdmin) {
    const [badge, setBadge] = useState('Super') // ❌ ক্রম ভেঙে যাবে
  }
  const [name, setName] = useState('')
  return <p>{name}</p>
}

// সঠিক: সব হুক আগে টপ লেভেলে কল করো
function ProfileFixed({ isAdmin }: { isAdmin: boolean }) {
  const [badge, setBadge] = useState('Super')
  const [name, setName] = useState('')

  if (!isAdmin) return <p>{name}</p>
  return <p>{name} ({badge})</p>
}
\`\`\`

## TryIt: কল-অর্ডার কীভাবে ভাঙে নিজের চোখে দেখো

নিচের JS উদাহরণে দেখো একটা \`if\` স্কিপ হলেই কীভাবে দ্বিতীয় স্লটের ডাটা ভুল ভেরিয়েবলে চলে যায়:

\`\`\`js
const slots = ['Super', 'রাফি']; // index 0 = badge, index 1 = name

function buggyRender(isAdmin) {
  let cursor = 0;
  const badge = isAdmin ? slots[cursor++] : null; // false হলে cursor বাড়বে না!
  const name = slots[cursor++];
  console.log(\`isAdmin=\${isAdmin} -> badge=\${badge}, name=\${name}\`);
}

buggyRender(true);  // ঠিক আছে
buggyRender(false); // সর্বনাশ! name-এ ঢুকে গেল 'Super'!
\`\`\`

[[tip]]
শর্ত অনুযায়ী কোনো ইফেক্ট চালাতে চাইলে **\`if\`-কে \`useEffect\`-এর ভেতরে** নিয়ে যাও — কখনো \`useEffect\`-কে \`if\`-এর ভেতরে লিখো না!
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Neither \`useState(0)\` nor \`useState('')\` takes a name, yet React still remembers which slot holds which value. It tracks Hooks strictly by **call order** across renders: slot 0, slot 1, slot 2.

If a Hook sits inside an \`if\` branch or a loop, skipping it on the next render shifts every following slot out of alignment.

## The Two Rules of Hooks

1. **Only call Hooks at the top level** — never inside \`if\`, loops, nested functions, or after an early \`return\`.
2. **Only call Hooks from React functions** — functional components or custom Hooks starting with \`use\`.

## Wrong vs Right

\`\`\`tsx
// Wrong: conditional Hook call
function Profile({ isAdmin }: { isAdmin: boolean }) {
  if (isAdmin) {
    const [badge, setBadge] = useState('Super') // ❌ breaks call order
  }
  const [name, setName] = useState('')
  return <p>{name}</p>
}

// Right: call all Hooks unconditionally at the top
function ProfileFixed({ isAdmin }: { isAdmin: boolean }) {
  const [badge, setBadge] = useState('Super')
  const [name, setName] = useState('')

  if (!isAdmin) return <p>{name}</p>
  return <p>{name} ({badge})</p>
}
\`\`\`

## Try Watching Call Order Break

Run this snippet to see how one skipped slot corrupts every subsequent variable:

\`\`\`js
const slots = ['Super', 'Alex']; // index 0 = badge, index 1 = name

function buggyRender(isAdmin) {
  let cursor = 0;
  const badge = isAdmin ? slots[cursor++] : null;
  const name = slots[cursor++];
  console.log(\`isAdmin=\${isAdmin} -> badge=\${badge}, name=\${name}\`);
}

buggyRender(true);  // fine
buggyRender(false); // bug! name receives 'Super'
\`\`\`

[[tip]]
Need an effect to run only when a condition holds? Put the **\`if\` inside \`useEffect\`**, never \`useEffect\` inside \`if\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `if` ব্লকের ভেতরে `useState` বা `useEffect` কল করা কেন নিষিদ্ধ?',
        questionEn: 'Why is calling `useState` or `useEffect` inside an `if` block forbidden?',
        explanationBn: 'React প্রতিটি হুককে কল হওয়ার ক্রম (index) দিয়ে চেনে; শর্তের ভেতরে হুক থাকলে রেন্ডারে সেই ক্রম ভেঙে গিয়ে state গুলিয়ে যায়।',
        explanationEn: 'React tracks Hooks strictly by call order across renders; conditional calls shift every slot after them.',
        options: [
          { textBn: 'কারণ React হুকগুলোকে কল হওয়ার ক্রম দিয়ে চেনে, ক্রম ভাঙলে state গুলিয়ে যায়', textEn: 'React matches Hooks by call order, so skipping one corrupts state slots', isCorrect: true },
          { textBn: 'কারণ JavaScript `if` ব্লকের ভেতরে ফাংশন কল সমর্থন করে না', textEn: 'JavaScript forbids calling functions inside `if` blocks', isCorrect: false },
          { textBn: 'কারণ CSS ভেরিয়েবল কাজ বন্ধ করে দেয়', textEn: 'It breaks CSS custom properties', isCorrect: false },
          { textBn: 'শুধু TypeScript-এ এরর দেয়, JS-এ নিরাপদ', textEn: 'It is only a TypeScript restriction; JS allows it safely', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`if (user)` শর্ত সত্য হলে তবেই একটি ইফেক্ট চালাতে চাইলে কোথায় `if` লিখবে?',
        questionEn: 'Where should you place `if (user)` when an effect should only run if `user` exists?',
        explanationBn: 'সবসময় `useEffect` টপ লেভেলে কল করে ভেতরে `if (!user) return` লিখতে হয়।',
        explanationEn: 'Keep `useEffect` at the top level and place the `if (!user) return` guard inside the effect callback.',
        options: [
          { textBn: '`useEffect` কলব্যাকের ভেতরে (`if (!user) return`)', textEn: 'Inside the `useEffect` callback (`if (!user) return`)', isCorrect: true },
          { textBn: '`useEffect`-এর বাইরে (`if (user) useEffect(...)`)', textEn: 'Wrapping `useEffect` inside `if (user) useEffect(...)`', isCorrect: false },
          { textBn: 'কম্পোনেন্টের রিটার্ন JSX-এর পরে', textEn: 'After the component’s `return` statement', isCorrect: false },
          { textBn: '`index.html` ফাইলে', textEn: 'Inside `index.html`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'composition-children',
    groupKey: 'react-advanced',
    sortOrder: 23,
    titleBn: 'Composition ও children প্রপ',
    titleEn: 'Composition & children Prop',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটা সাধারণ \`Card\` বা \`Modal\` বানাতে গিয়ে যদি ২০টা প্রপ (\`title\`, \`subtitle\`, \`buttonText\`, \`showIcon\`, \`footerText\`...) যোগ করে ফেলো, তবে কম্পোনেন্টটি জটিল হয়ে যায়। এর চেয়ে অনেক পরিষ্কার সমাধান হলো **\`children\` প্রপ** দিয়ে **Component Composition**!

একটা ফটো ফ্রেমের কথা ভাবো — ফ্রেমটা জানে তার ভেতরে কী বসাতে হবে, কিন্তু ছবিটা কী হবে সেটা বাইরে থেকে তুমি ঠিক করে দাও।

## \`children\` প্রপের ব্যবহার

\`\`\`tsx
import type { ReactNode } from 'react'

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card">
      <header className="card-header">{title}</header>
      <div className="card-body">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <Card title="React শেখা">
      <p>ভেতরে যেকোনো টেক্সট, বাটন বা আরেকটি কম্পোনেন্ট বসানো যায়!</p>
      <button>শুরু করো</button>
    </Card>
  )
}
\`\`\`

## \`children\` শুধু নয়, নামকরণ করা Slot-ও চলে!

\`header\`, \`sidebar\`, \`footer\` — এগুলোর টাইপ \`ReactNode\` দিয়ে একইভাবে পাস করা যায়। এতে মাঝের কম্পোনেন্টগুলোতে অযথা prop drilling কমে যায়!

## TryIt: Slot ও \`children\` জোড়া লাগানো

নিচের JS উদাহরণটি রান করে দেখো কীভাবে একই \`Panel\` ফাংশন ভেতরে যেকোনো ভিন্ন কন্টেন্ট বসিয়ে দিতে পারে:

\`\`\`js
function Panel({ title, children }) {
  return \`<section><h3>\${title}</h3><div>\${children}</div></section>\`;
}

console.log(Panel({ title: 'প্রোফাইল', children: '<p>নাম: নাবিল</p>' }));
console.log(Panel({ title: 'দ্রুত লিংক', children: '<button>কোর্স দেখো</button>' }));
\`\`\`

[[tip]]
TypeScript-এ \`children\`-এর জন্য সবচেয়ে সঠিক টাইপ হলো **\`ReactNode\`** (এটি JSX, string, number, array, \`null\` — সবই গ্রহণ করে)।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If a \`Card\` or \`Modal\` component grows fifteen props like \`subtitle\`, \`showBadge\`, \`footerButtonLabel\`, and \`iconPosition\`, it becomes rigid fast. **Component composition** with the special **\`children\`** prop flips that around: the wrapper owns the frame and layout while callers pass whatever JSX belongs inside.

## Wrapping Anything with \`children\`

\`\`\`tsx
import type { ReactNode } from 'react'

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card">
      <header className="card-header">{title}</header>
      <div className="card-body">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <Card title="Learning React">
      <p>Drop paragraphs, badges, forms, or whole sub-components right inside.</p>
      <button>Get Started</button>
    </Card>
  )
}
\`\`\`

## Named Slots Prevent Prop Drilling

You are not limited to one \`children\` slot. Accepting props like \`sidebar?: ReactNode\` or \`actions?: ReactNode\` lets a parent compose deeply styled leaves without passing raw data through intermediate layout components.

## Try Composition Live

Run this quick JS simulation showing how one container frames completely different bodies:

\`\`\`js
function Panel({ title, children }) {
  return \`<section><h3>\${title}</h3><div>\${children}</div></section>\`;
}

console.log(Panel({ title: 'Profile', children: '<p>User: Daniel</p>' }));
console.log(Panel({ title: 'Quick Action', children: '<button>Open Course</button>' }));
\`\`\`

[[tip]]
In TypeScript, type \`children\` as **\`ReactNode\`** (from \`'react'\`). It cleanly covers JSX elements, strings, numbers, fragments, arrays, and \`null\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এ একটি কম্পোনেন্টের ওপেনিং ও ক্লোজিং ট্যাগের ভেতরে যা লেখা হয় (`<Card><p>হ্যালো</p></Card>`), তা কোন প্রপ হিসেবে পৌঁছায়?',
        questionEn: 'What prop receives the JSX placed between a component’s opening and closing tags (`<Card><p>Hi</p></Card>`)?',
        explanationBn: 'ট্যাগের ভেতরের যেকোনো JSX বা টেক্সট স্বয়ংক্রিয়ভাবে `children` প্রপের ভেতরে যায়।',
        explanationEn: 'Content nested between opening and closing JSX tags is passed automatically as the `children` prop.',
        options: [
          { textBn: '`children`', textEn: '`children`', isCorrect: true },
          { textBn: '`innerHTML`', textEn: '`innerHTML`', isCorrect: false },
          { textBn: '`slot`', textEn: '`slot`', isCorrect: false },
          { textBn: '`body`', textEn: '`body`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'TypeScript-এ `children` প্রপের জন্য সবচেয়ে নমনীয় ও প্রমিত টাইপ কোনটি?',
        questionEn: 'Which TypeScript type is the standard, most flexible choice for the `children` prop?',
        explanationBn: '`ReactNode` যেকোনো JSX এলিমেন্ট, string, number, array, Fragment ও `null` গ্রহণ করে।',
        explanationEn: '`ReactNode` supports JSX elements, text strings, numbers, fragments, arrays, and `null`.',
        options: [
          { textBn: '`ReactNode`', textEn: '`ReactNode`', isCorrect: true },
          { textBn: '`string`', textEn: '`string`', isCorrect: false },
          { textBn: '`HTMLElement`', textEn: '`HTMLElement`', isCorrect: false },
          { textBn: '`Record<string, any>`', textEn: '`Record<string, any>`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'use-memo',
    groupKey: 'react-advanced',
    sortOrder: 24,
    titleBn: 'React useMemo (ভারী হিসাব ক্যাশ করা)',
    titleEn: 'React useMemo Hook',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার কম্পোনেন্টে ১০,০০০ প্রোডাক্ট ফিল্টার ও সর্ট করার একটা ভারী কাজ আছে। পাশে একটা **Dark Mode** বাটনে ক্লিক করলেও কম্পোনেন্ট রি-রেন্ডার হয় — ফলে অকারণে ১০,০০০ আইটেম আবার সর্ট হয়ে অ্যাপ স্লো হতে পারে!

**\`useMemo\`** সেই ভারী হিসাবের ফলাফল **ক্যাশ (memoize)** করে রাখে। ডিপেন্ডেন্সি না বদলালে React আগের হিসাব করা ফলাফলটাই সাথে সাথে ফিরিয়ে দেয়।

## \`useMemo\` ব্যবহারের উদাহরণ

\`\`\`tsx
import { useMemo, useState } from 'react'

function ProductCatalog({ products }: { products: string[] }) {
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(false)

  const filtered = useMemo(() => {
    return products
      .filter((p) => p.toLowerCase().includes(query.toLowerCase()))
      .sort()
  }, [products, query]) // dark বদলালে আর নতুন করে সর্ট হবে না!

  return (
    <div className={dark ? 'dark' : 'light'}>
      <button onClick={() => setDark((d) => !d)}>থিম বদলাও</button>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>মোট ফলাফল: {filtered.length}</p>
    </div>
  )
}
\`\`\`

## TryIt: ক্যাশ হিট বনাম রি-কম্পিউট

নিচের JS কোডটি চালিয়ে দেখো — শুধু \`query\` বদলালেই ভারী ফিল্টারিং রান হয়, \`dark\` বদলালে ক্যাশ থেকে তাৎক্ষণিক উত্তর আসে:

\`\`\`js
let cache = { key: null, result: null };

function memoFilter(items, query) {
  if (cache.key === query) {
    console.log(\`[Cache HIT] query="\${query}" -> আগের ফলাফল রিটার্ন\`);
    return cache.result;
  }
  console.log(\`[Compute] query="\${query}" -> ভারী ফিল্টারিং চলছে...\`);
  const res = items.filter((i) => i.includes(query)).sort();
  cache = { key: query, result: res };
  return res;
}

const data = ['react', 'redux', 'remix', 'vue', 'svelte'];
memoFilter(data, 're'); // compute
memoFilter(data, 're'); // cache HIT!
memoFilter(data, 'v');  // compute
\`\`\`

[[warn]]
**সব জায়গায় অন্ধভাবে \`useMemo\` দিও না!** সাধারণ যোগ-বিয়োগ বা ১০–২০ আইটেমের লিস্ট ফিল্টার করার জন্য \`useMemo\` ব্যবহার করলে উল্টো মেমোরি ও তুলনার খরচ বাড়ে। শুধু সত্যিই **ভারী হিসাব** বা রেফারেন্স স্থিতিশীল রাখার দরকার হলে ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Every time a component re-renders, the whole function body runs again. If it filters and sorts 10,000 products on every unrelated Dark Mode click, users feel the lag. **\`useMemo\`** caches the result of an expensive computation and only recalculates it when its dependencies change.

## Caching an Expensive Filter

\`\`\`tsx
import { useMemo, useState } from 'react'

function ProductCatalog({ products }: { products: string[] }) {
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(false)

  const filtered = useMemo(() => {
    return products
      .filter((p) => p.toLowerCase().includes(query.toLowerCase()))
      .sort()
  }, [products, query]) // toggling dark skips this work

  return (
    <div className={dark ? 'dark' : 'light'}>
      <button onClick={() => setDark((d) => !d)}>Toggle theme</button>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>Matches: {filtered.length}</p>
    </div>
  )
}
\`\`\`

## Try Memoization Logic Live

Run this cache simulation to watch cache hits skip unnecessary sorting:

\`\`\`js
let cache = { key: null, result: null };

function memoFilter(items, query) {
  if (cache.key === query) {
    console.log(\`[Cache HIT] query="\${query}" -> reused cached list\`);
    return cache.result;
  }
  console.log(\`[Compute] query="\${query}" -> filtering & sorting...\`);
  const res = items.filter((i) => i.includes(query)).sort();
  cache = { key: query, result: res };
  return res;
}

const data = ['react', 'redux', 'remix', 'vue', 'svelte'];
memoFilter(data, 're'); // compute
memoFilter(data, 're'); // cache HIT
memoFilter(data, 'v');  // compute
\`\`\`

[[warn]]
Do **not** wrap trivial math or tiny arrays in \`useMemo\`. Memoization carries comparison and memory overhead — reach for it when profiling shows real work or when a child depends on a stable object/array reference.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`useMemo` কখন পুনরায় তার ভেতরের ফাংশনটি রান করে?',
        questionEn: 'When does `useMemo` recompute its cached value?',
        explanationBn: 'dependency array-এর যেকোনো একটি মান বদলালেই `useMemo` নতুন করে হিসাব করে; নাহলে আগের ক্যাশ করা মান রিটার্ন করে।',
        explanationEn: '`useMemo` recomputes only when at least one value inside its dependency array changes.',
        options: [
          { textBn: 'Dependency array-র কোনো মান বদলালে', textEn: 'When any value in its dependency array changes', isCorrect: true },
          { textBn: 'প্রতি ১০০ মিলিসেকেন্ড পরপর', textEn: 'Every 100 milliseconds on a timer', isCorrect: false },
          { textBn: 'শুধু ইউজার মাউস নাড়ালে', textEn: 'Whenever the user moves the mouse', isCorrect: false },
          { textBn: 'কখনোই না, পুরো অ্যাপ চলাকালীন একই থাকে', textEn: 'Never after the very first render', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ক্ষেত্রে `useMemo` ব্যবহার করা অপ্রয়োজনীয় ও অতিরিক্ত জটিলতা?',
        questionEn: 'In which situation is `useMemo` usually unnecessary overhead?',
        explanationBn: 'সাধারণ `a + b` বা ৫–১০টি আইটেমের ছোট লিস্টে React-এর সাধারণ রেন্ডার `useMemo`-র ক্যাশ চেকের চেয়েও দ্রুত।',
        explanationEn: 'For trivial math or tiny arrays, computing inline is simpler and faster than memoization overhead.',
        options: [
          { textBn: 'সাধারণ `total = price + tax` বা ছোট ১০ আইটেমের অ্যারে', textEn: 'Simple arithmetic like `price + tax` or tiny 10-item arrays', isCorrect: true },
          { textBn: '১০,০০০ রো-এর টেবিল বারবার সর্ট ও ফিল্টার করা', textEn: 'Sorting and filtering a 10,000-row table on every render', isCorrect: false },
          { textBn: 'জটিল চার্ট ডাটা ট্রান্সফর্মেশন', textEn: 'Heavy chart aggregation across large datasets', isCorrect: false },
          { textBn: '`React.memo` চাইল্ডের জন্য স্থিতিশীল অবজেক্ট প্রপ রাখা', textEn: 'Keeping an object prop referentially stable for `React.memo`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'use-callback',
    groupKey: 'react-advanced',
    sortOrder: 25,
    titleBn: 'React useCallback ও React.memo',
    titleEn: 'React useCallback & React.memo',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `JavaScript-এ দুটি আলাদা \`() => {}\` ফাংশন দেখতে একই হলেও তাদের **মেমোরি রেফারেন্স আলাদা** (\`(() => {}) === (() => {})\` → \`false\`)!

তাই প্যারেন্ট রি-রেন্ডার হলে চাইল্ডকে পাঠানো কলব্যাক ফাংশনটি প্রতিবার নতুন হিসেবে তৈরি হয় — ফলে চাইল্ডে \`React.memo\` লাগানো থাকলেও সে অকারণে রি-রেন্ডার হয়ে যায়। **\`useCallback\`** ফাংশনের সেই রেফারেন্সটিকে স্থিতিশীল (stable) রাখে।

## একসাথে \`React.memo\` ও \`useCallback\`

\`\`\`tsx
import { memo, useCallback, useState } from 'react'

const SaveButton = memo(function SaveButton({ onSave }: { onSave: () => void }) {
  console.log('SaveButton রেন্ডার হলো')
  return <button onClick={onSave}>সেভ করো</button>
})

export default function Editor() {
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)

  const handleSave = useCallback(() => {
    console.log('সংরক্ষিত লেখা:', text)
  }, [text]) // শুধু text বদলালেই নতুন ফাংশন তৈরি হবে

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => setCount((c) => c + 1)}>কাউন্ট: {count}</button>
      <SaveButton onSave={handleSave} />
    </div>
  )
}
\`\`\`

## \`useMemo\` বনাম \`useCallback\` এক লাইনে

| হুক | কী ক্যাশ করে? |
| --- | --- |
| \`useMemo(() => fn(), deps)\` | ফাংশনের **রিটার্ন করা মান (value)** |
| \`useCallback(fn, deps)\` | **ফাংশনটিকেই (reference)** |

## TryIt: Function Reference তুলনা

নিচের JS কোডটি চালিয়ে দেখো কেন \`useCallback\` ছাড়া \`React.memo\` রেফারেন্স সমান পায় না:

\`\`\`js
const makeFn = () => () => 'saved';
const a = makeFn();
const b = makeFn();
console.log('নতুন ফাংশন a === b:', a === b); // false!

const stableRef = a;
console.log('ক্যাশড রেফারেন্স a === stableRef:', a === stableRef); // true!
\`\`\`

[[tip]]
**\`React.memo\` ছাড়া \`useCallback\`-এর বেশিরভাগ ক্ষেত্রে কোনো লাভ নেই!** সাধারণ DOM বাটনে \`<button onClick={...}>\` দিতে \`useCallback\` লেখার দরকার নেই। এটি কাজে লাগে মূলত **memoized চাইল্ড কম্পোনেন্ট** বা \`useEffect\` dependency-র জন্য।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `In JavaScript, two identically written functions are never equal by reference: \`(() => {}) === (() => {})\` is \`false\`. When a parent component re-renders, inline callbacks get brand-new references — which silently defeats **\`React.memo\`** on child components.

**\`useCallback\`** preserves the same function reference between renders until one of its dependencies changes.

## Pairing \`React.memo\` with \`useCallback\`

\`\`\`tsx
import { memo, useCallback, useState } from 'react'

const SaveButton = memo(function SaveButton({ onSave }: { onSave: () => void }) {
  console.log('SaveButton rendered')
  return <button onClick={onSave}>Save</button>
})

export default function Editor() {
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)

  const handleSave = useCallback(() => {
    console.log('Saving text:', text)
  }, [text]) // keeps reference stable when count changes

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <SaveButton onSave={handleSave} />
    </div>
  )
}
\`\`\`

## \`useMemo\` vs \`useCallback\`

| Hook | What It Caches |
| --- | --- |
| \`useMemo(() => fn(), deps)\` | The **computed return value** |
| \`useCallback(fn, deps)\` | The **function reference itself** |

## Try Reference Equality Live

Run this quick check to see why recreating a callback breaks shallow prop checks:

\`\`\`js
const makeFn = () => () => 'saved';
const a = makeFn();
const b = makeFn();
console.log('New functions a === b:', a === b); // false

const stableRef = a;
console.log('Cached ref a === stableRef:', a === stableRef); // true
\`\`\`

[[tip]]
Wrapping every \`onClick\` on plain HTML buttons in \`useCallback\` adds clutter for zero gain. Reserve \`useCallback\` for callbacks passed into **\`React.memo\` children** or referenced inside **\`useEffect\` dependencies**.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`useMemo` এবং `useCallback`-এর মূল পার্থক্য কী?',
        questionEn: 'What is the core difference between `useMemo` and `useCallback`?',
        explanationBn: '`useMemo` ফাংশনটি চালিয়ে তার রিটার্ন করা মান (value) ক্যাশ করে, আর `useCallback` ফাংশনটিকেই (reference) ক্যাশ করে।',
        explanationEn: '`useMemo` caches the return value of running a function; `useCallback` caches the function reference itself.',
        options: [
          { textBn: '`useMemo` মান ক্যাশ করে, `useCallback` ফাংশন রেফারেন্স ক্যাশ করে', textEn: '`useMemo` caches a computed value; `useCallback` caches a function reference', isCorrect: true },
          { textBn: '`useCallback` শুধু API ফেচ করতে ব্যবহৃত হয়', textEn: '`useCallback` is only for API calls', isCorrect: false },
          { textBn: '`useMemo` শুধু CSS-এর জন্য ব্যবহৃত হয়', textEn: '`useMemo` is only for styling', isCorrect: false },
          { textBn: 'দুটো একদম ভিন্ন নামে একই কাজ করে', textEn: 'They are exact aliases with identical behavior', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`useCallback` কখন সত্যিই পারফরম্যান্সে সাহায্য করে?',
        questionEn: 'When does `useCallback` actually provide a meaningful benefit?',
        explanationBn: '`React.memo`-তে মোড়া চাইল্ডে প্রপ হিসেবে পাস করলে বা `useEffect` dependency হিসেবে থাকলে স্থিতিশীল ফাংশন রেফারেন্স অযথা কাজ বাঁচায়।',
        explanationEn: 'When passing callbacks into `React.memo` children or listing them in `useEffect` dependency arrays.',
        options: [
          { textBn: '`React.memo` চাইল্ডে প্রপ হিসেবে পাঠালে বা `useEffect` ডিপেন্ডেন্সিতে থাকলে', textEn: 'Passing callbacks to `React.memo` children or using them in `useEffect` deps', isCorrect: true },
          { textBn: 'সাধারণ `<button onClick>`-এ সবসময় লাগালে', textEn: 'Wrapping every inline `<button onClick>` in plain JSX', isCorrect: false },
          { textBn: 'স্ট্যাটিক `<h1>` রেন্ডার করার সময়', textEn: 'Rendering static `<h1>` headings', isCorrect: false },
          { textBn: 'ভেরিয়েবল নাম ছোট করার জন্য', textEn: 'Shortening local variable names', isCorrect: false },
        ],
      },
    ],
  },
]
