import type { ReactPracticeDef } from './types'

export const REACT_PRACTICE_B5_07: Record<string, ReactPracticeDef> = {
  'custom-hooks': {
    shortTitleBn: 'Custom Hooks',
    shortTitleEn: 'Custom Hooks',
    exercise: {
      promptBn:
        'একটি `useToggle` ধারণার JS সিমুলেশন TryIt-এ চালিয়ে দেখো এবং `on`, `off`, ও `toggle` মেথড পরীক্ষা করো।',
      promptEn:
        'Run a `createToggle` helper in TryIt exposing `toggle`, `setOn`, and `setOff` actions.',
      tsxExample: `export function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  return {
    value,
    toggle: () => setValue((v) => !v),
    setOn: () => setValue(true),
    setOff: () => setValue(false),
  }
}`,
      starterCode: `function createToggle(initial = false) {
  let value = initial;
  return {
    get: () => value,
    toggle: () => (value = !value),
    setOn: () => (value = true),
    setOff: () => (value = false),
  };
}

const drawer = createToggle(false);
console.log('শুরু:', drawer.get());
console.log('toggle:', drawer.toggle());
console.log('setOff:', drawer.setOff());`,
      solutionCode: `import { useState } from 'react'

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  return {
    value,
    toggle: () => setValue((v) => !v),
    setOn: () => setValue(true),
    setOff: () => setValue(false),
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Custom Hook থেকে সাধারণত কী রিটার্ন করা হয়?',
          questionEn: 'What does a custom Hook typically return?',
          explanationBn: 'Custom Hook JSX নয়, বরং state মান এবং আপডেট করার ফাংশন (যেমন `[value, setValue]` বা `{ data, loading }`) রিটার্ন করে।',
          explanationEn: 'Custom Hooks return data and helper functions (like `[value, setValue]` or `{ data, loading }`), not JSX.',
          options: [
            { textBn: 'State মান এবং হেল্পার ফাংশন (যেমন `[value, setValue]` বা অবজেক্ট)', textEn: 'State values and helper functions (array or object)', isCorrect: true },
            { textBn: 'সবসময় একটি `<div>` JSX ট্যাগ', textEn: 'Always a `<div>` JSX element', isCorrect: false },
            { textBn: 'একটি CSS স্টাইলশিট স্ট্রিং', textEn: 'A CSS stylesheet string', isCorrect: false },
            { textBn: 'শুধু `true` অথবা `false`', textEn: 'Only booleans', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি জেনেরিক `useDebouncedValue<T>(value, delay)` Custom Hook তৈরি করো, যাতে ইউজার টাইপ করা থামানোর `delay` মিলিসেকেন্ড পর মানটি আপডেট হয়।',
      briefEn:
        'Build a generic `useDebouncedValue<T>(value, delay)` custom Hook that updates its returned value only after typing pauses for `delay` ms.',
      tasksBn: [
        '`useState<T>(value)` দিয়ে ডিবাউন্সড মান রাখো।',
        '`useEffect`-এ `setTimeout` চালাও এবং cleanup-এ `clearTimeout` রিটার্ন করো।',
        'ডিপেন্ডেন্সিতে `[value, delay]` রাখো।',
      ],
      tasksEn: [
        'Store the debounced value in `useState<T>(value)`.',
        'Schedule a `setTimeout` in `useEffect` and clear it in cleanup.',
        'Include `[value, delay]` in the dependency array.',
      ],
      starterCode: `import { useEffect, useState } from 'react'

export function useDebouncedValue<T>(value: T, delay = 300): T {
  return value
}`,
      solutionCode: `import { useEffect, useState } from 'react'

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState<T>(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}`,
      hintBn: 'ইউজার দ্রুত টাইপ করলে প্রতিটি কি-স্ট্রোকে পুরনো টাইমার `clearTimeout` দিয়ে বাতিল হয় — শেষেরটা শুধু রান হয়!',
      hintEn: 'Cleanup cancels the previous timer on every keystroke so only the final pause triggers an update.',
    },
  },
  'rules-of-hooks': {
    shortTitleBn: 'Rules of Hooks',
    shortTitleEn: 'Rules of Hooks',
    exercise: {
      promptBn:
        'TryIt-এ একটি হুক-লিস্ট অডিটর চালিয়ে দেখো কীভাবে শর্তহীন (top-level) কল সবসময় একই ক্রম বজায় রাখে।',
      promptEn:
        'Run a call-order check in TryIt demonstrating why unconditional top-level Hook calls preserve state alignment.',
      tsxExample: `function FixedComponent({ show }: { show: boolean }) {
  const [note, setNote] = useState('')
  const [count, setCount] = useState(0)
  if (!show) return null
  return <p>{note}: {count}</p>
}`,
      starterCode: `function safeRender(show) {
  const hooks = ['useState(note)', 'useState(count)'];
  console.log(\`show=\${show} -> call order:\`, hooks.join(' -> '));
}

safeRender(true);
safeRender(false);`,
      solutionCode: `import { useState } from 'react'

export function FixedComponent({ show }: { show: boolean }) {
  const [note, setNote] = useState('')
  const [count, setCount] = useState(0)

  if (!show) return null
  return (
    <div>
      <input value={note} onChange={(e) => setNote(e.target.value)} />
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        {count}
      </button>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন কম্পোনেন্টের কোডটি Rules of Hooks মেনে চলে?',
          questionEn: 'Which snippet follows the Rules of Hooks?',
          explanationBn: 'সব `useState` / `useEffect` অবশ্যই যেকোনো early `return` বা `if` ব্লকের আগে টপ লেভেলে কল করতে হবে।',
          explanationEn: 'All Hook calls must run unconditionally before any early `return` statement.',
          options: [
            { textBn: '`useState` উপরে কল করে তারপর `if (!open) return null` লেখা', textEn: 'Calling `useState` first, then `if (!open) return null`', isCorrect: true },
            { textBn: '`if (!open) return null` লিখে তার নিচে `useState` কল করা', textEn: 'Writing `if (!open) return null` above `useState`', isCorrect: false },
            { textBn: '`items.forEach(() => useState(0))` লেখা', textEn: 'Calling `useState(0)` inside `items.forEach(...)`', isCorrect: false },
            { textBn: 'একটি বাটনের `onClick`-এর ভেতরে `useEffect` কল করা', textEn: 'Calling `useEffect` inside an `onClick` handler', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'নিচের ভাঙা `UserBanner` কম্পোনেন্টটি ঠিক করো — এখানে early `return` এবং `if`-এর ভেতরে হুক কল করার দুটি বাগ আছে।',
      briefEn:
        'Fix the broken `UserBanner` component by moving both Hook calls above the early return and outside the `if` block.',
      tasksBn: [
        'সব `useState` ও `useEffect` একদম টপ লেভেলে নিয়ে যাও।',
        '`useEffect`-এর ভেতরে `if (!userId) return` গার্ড বসাও।',
        '`if (!userId) return <p>গেস্ট</p>` একদম শেষে রাখো।',
      ],
      tasksEn: [
        'Move `useState` and `useEffect` unconditionally to the top level.',
        'Place `if (!userId) return` inside the `useEffect` callback.',
        'Keep the early JSX return below all Hook calls.',
      ],
      starterCode: `import { useEffect, useState } from 'react'

export function UserBanner({ userId }: { userId: string | null }) {
  if (!userId) return <p>গেস্ট</p>
  const [label, setLabel] = useState('লোড হচ্ছে...')
  if (userId) {
    useEffect(() => {
      setLabel(\`ইউজার #\${userId}\`)
    }, [userId])
  }
  return <p>{label}</p>
}`,
      solutionCode: `import { useEffect, useState } from 'react'

export function UserBanner({ userId }: { userId: string | null }) {
  const [label, setLabel] = useState('লোড হচ্ছে...')

  useEffect(() => {
    if (!userId) return
    setLabel(\`ইউজার #\${userId}\`)
  }, [userId])

  if (!userId) return <p>গেস্ট</p>
  return <p>{label}</p>
}`,
      hintBn: 'সব হুক সবসময় শুরুর কয়েকটি লাইনে থাকলে early return কখনো ক্রম ভাঙতে পারবে না।',
      hintEn: 'Putting every Hook at the very top ensures early returns never skip a Hook call.',
    },
  },
  'composition-children': {
    shortTitleBn: 'Composition ও children',
    shortTitleEn: 'Composition',
    exercise: {
      promptBn:
        'একটি `renderShell({ header, sidebar, children })` ফাংশন TryIt-এ চালিয়ে দেখো কীভাবে নামকরণ করা slots দিয়ে লেআউট বানানো হয়।',
      promptEn:
        'Test a named-slot layout helper `{ header, sidebar, children }` inside TryIt.',
      tsxExample: `type LayoutProps = {
  header: ReactNode
  sidebar?: ReactNode
  children: ReactNode
}`,
      starterCode: `function PageShell({ header, sidebar, children }) {
  return [
    \`<header>\${header}</header>\`,
    sidebar ? \`<aside>\${sidebar}</aside>\` : '',
    \`<main>\${children}</main>\`,
  ].filter(Boolean).join('\\n');
}

console.log(PageShell({ header: 'DevSchool', sidebar: 'মেনু', children: 'React লেসন' }));`,
      solutionCode: `import type { ReactNode } from 'react'

type PageShellProps = {
  header: ReactNode
  sidebar?: ReactNode
  children: ReactNode
}

export function PageShell({ header, sidebar, children }: PageShellProps) {
  return (
    <div className="shell">
      <header>{header}</header>
      <div className="body">
        {sidebar && <aside>{sidebar}</aside>}
        <main>{children}</main>
      </div>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Component Composition (`children` / slots) ব্যবহার করলে কোন সমস্যাটি সবচেয়ে বেশি কমে যায়?',
          questionEn: 'Which common React headache does component composition (`children` / slots) reduce most?',
          explanationBn: 'বাইরের প্যারেন্ট সরাসরি চাইল্ড তৈরি করে পাঠালে মাঝের কম্পোনেন্টগুলোতে অপ্রয়োজনীয় prop drilling করতে হয় না।',
          explanationEn: 'Composing JSX in the parent lets you pass ready-made elements down instead of drilling raw props through middle layers.',
          options: [
            { textBn: 'মাঝের লেআউট কম্পোনেন্টগুলোতে অপ্রয়োজনীয় prop drilling', textEn: 'Unnecessary prop drilling through layout wrappers', isCorrect: true },
            { textBn: 'ব্রাউজারে CSS লোড না হওয়া', textEn: 'CSS stylesheets failing to parse', isCorrect: false },
            { textBn: 'ডেটাবেস ইনডেক্স মিসিং হওয়া', textEn: 'Missing SQL database indexes', isCorrect: false },
            { textBn: 'JS ফাংশন নাম ছোট হয়ে যাওয়া', textEn: 'Shortened JS function names', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি নমনীয় `DialogCard` কম্পোনেন্ট তৈরি করো যাতে `title`, `children`, এবং ঐচ্ছিক `footer?: ReactNode` প্রপ থাকবে।',
      briefEn:
        'Create a reusable `DialogCard` component accepting `title`, `children`, and an optional `footer?: ReactNode` slot.',
      tasksBn: [
        '`children` ও `footer` দুটির টাইপ `ReactNode` দাও।',
        '`footer` থাকলেই শুধু `<footer>` রেন্ডার করো।',
        'ভেতরের `<main>` অংশে `children` বসাও।',
      ],
      tasksEn: [
        'Type both `children` and optional `footer` as `ReactNode`.',
        'Render `<footer>` only when `footer` is provided.',
        'Place `children` inside the card body.',
      ],
      starterCode: `import type { ReactNode } from 'react'

export function DialogCard() {
  return null
}`,
      solutionCode: `import type { ReactNode } from 'react'

type DialogCardProps = {
  title: string
  children: ReactNode
  footer?: ReactNode
}

export function DialogCard({ title, children, footer }: DialogCardProps) {
  return (
    <section className="dialog-card">
      <header>
        <h3>{title}</h3>
      </header>
      <div className="dialog-body">{children}</div>
      {footer && <footer className="dialog-footer">{footer}</footer>}
    </section>
  )
}`,
      hintBn: '`{footer && <footer>{footer}</footer>}` লিখলে ফুটার না পাঠালে খালি ট্যাগও রেন্ডার হবে না।',
      hintEn: 'Conditionally rendering `<footer>` avoids emitting an empty wrapper element when omitted.',
    },
  },
  'use-memo': {
    shortTitleBn: 'useMemo হুক',
    shortTitleEn: 'useMemo',
    exercise: {
      promptBn:
        'TryIt-এ একটি বড় তালিকার মোট যোগফল হিসাব করার মেমো-সিমুলেশন চালাও এবং দেখো দ্বিতীয়বার একই রেজাল্ট ক্যাশ থেকে আসে।',
      promptEn:
        'Test a cached sum helper in TryIt to see identical inputs skip recalculation.',
      tsxExample: `const total = useMemo(
  () => items.reduce((sum, item) => sum + item.price, 0),
  [items]
)`,
      starterCode: `let lastItems = null;
let lastTotal = 0;

function memoTotal(items) {
  if (items === lastItems) {
    console.log('[Cache HIT] পুনরায় হিসাব লাগেনি!');
    return lastTotal;
  }
  console.log('[Recompute] মোট হিসাব হচ্ছে...');
  lastItems = items;
  lastTotal = items.reduce((sum, x) => sum + x, 0);
  return lastTotal;
}

const cart = [100, 250, 450];
console.log(memoTotal(cart));
console.log(memoTotal(cart));
console.log(memoTotal([...cart, 200]));`,
      solutionCode: `import { useMemo } from 'react'

type Item = { id: string; price: number }

export function CartTotal({ items }: { items: Item[] }) {
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items]
  )
  return <strong>মোট: ৳{total}</strong>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`useMemo`-র ভেতরে dependency array দিতে ভুলে গেলে (`useMemo(() => work())`) কী ঘটবে?',
          questionEn: 'What happens if you omit the dependency array from `useMemo(() => work())`?',
          explanationBn: 'ডিপেন্ডেন্সি অ্যারে না দিলে প্রতিটি রেন্ডারেই ফাংশনটি আবার রান হবে — ফলে memoization-এর কোনো লাভই থাকবে না।',
          explanationEn: 'Without a dependency array, `useMemo` recomputes on every single render, defeating memoization.',
          options: [
            { textBn: 'প্রতিটি রেন্ডারেই নতুন করে হিসাব হবে', textEn: 'It recomputes on every render', isCorrect: true },
            { textBn: 'শুধু প্রথমবার রান হয়ে চিরতরে ক্যাশ থাকবে', textEn: 'It runs once and stays cached forever', isCorrect: false },
            { textBn: 'কখনোই রান হবে না', textEn: 'It never executes', isCorrect: false },
            { textBn: 'অ্যাপটি রিলোড হয়ে যাবে', textEn: 'It reloads the browser page', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `SortedScores` কম্পোনেন্ট লেখো যেটি `useMemo` দিয়ে স্কোর তালিকা descending অর্ডারে সর্ট করবে (আসল প্রপ অ্যারে মিউটেট না করে!)।',
      briefEn:
        'Write a `SortedScores` component that uses `useMemo` to return scores sorted descending without mutating the incoming prop array.',
      tasksBn: [
        '`[...scores].sort((a, b) => b - a)` ব্যবহার করো।',
        'ডিপেন্ডেন্সি অ্যারেতে `[scores]` রাখো।',
        'অন্য কোনো `theme` state বদলালে সর্টিং পুনরায় চলবে না।',
      ],
      tasksEn: [
        'Copy before sorting: `[...scores].sort((a, b) => b - a)`.',
        'Include `[scores]` in the `useMemo` dependency array.',
        'Ensure toggling an unrelated `highlight` state does not re-sort.',
      ],
      starterCode: `import { useMemo, useState } from 'react'

export function SortedScores({ scores }: { scores: number[] }) {
  const [highlight, setHighlight] = useState(false)
  return null
}`,
      solutionCode: `import { useMemo, useState } from 'react'

export function SortedScores({ scores }: { scores: number[] }) {
  const [highlight, setHighlight] = useState(false)

  const sorted = useMemo(
    () => [...scores].sort((a, b) => b - a),
    [scores]
  )

  return (
    <div className={highlight ? 'hl' : ''}>
      <button type="button" onClick={() => setHighlight((h) => !h)}>
        হাইলাইট টগল
      </button>
      <ol>
        {sorted.map((score, i) => (
          <li key={\`\${score}-\${i}\`}>{score}</li>
        ))}
      </ol>
    </div>
  )
}`,
      hintBn: '`.sort()` আসল অ্যারেকে সরাসরি বদলে দেয়; তাই আগে `[...scores]` দিয়ে কপি করে নাও।',
      hintEn: 'Always copy `[...scores]` first because `.sort()` mutates arrays in place.',
    },
  },
  'use-callback': {
    shortTitleBn: 'useCallback ও memo',
    shortTitleEn: 'useCallback',
    exercise: {
      promptBn:
        'TryIt-এ ফাংশন রেফারেন্স তুলনা করে দেখো কীভাবে ডিপেন্ডেন্সি বদলালেই নতুন রেফারেন্স তৈরি হয়।',
      promptEn:
        'Compare cached vs recreated function references inside TryIt.',
      tsxExample: `const handleAdd = useCallback((item: string) => {
  setItems((prev) => [...prev, item])
}, [])`,
      starterCode: `let cachedFn = null;
let cachedDep = null;

function useCallbackSim(fn, dep) {
  if (cachedFn && cachedDep === dep) return cachedFn;
  cachedFn = fn;
  cachedDep = dep;
  return cachedFn;
}

const f1 = useCallbackSim(() => 'a', 'v1');
const f2 = useCallbackSim(() => 'a', 'v1');
const f3 = useCallbackSim(() => 'b', 'v2');

console.log('f1 === f2 (same dep):', f1 === f2);
console.log('f2 === f3 (new dep):', f2 === f3);`,
      solutionCode: `import { useCallback, useState } from 'react'

export function TodoAdder() {
  const [items, setItems] = useState<string[]>([])

  const handleAdd = useCallback((title: string) => {
    setItems((prev) => [...prev, title])
  }, [])

  return <button type="button" onClick={() => handleAdd('নতুন টাস্ক')}>যোগ ({items.length})</button>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`useCallback` এর ভেতরে `setItems((prev) => [...prev, title])` ব্যবহার করলে dependency array-তে `items` না দিলেও চলে কেন?',
          questionEn: 'Why can you omit `items` from `useCallback`’s dependencies when using `setItems((prev) => [...prev, title])`?',
          explanationBn: 'Functional updater `prev =>` সরাসরি React-এর সর্বশেষ state পায়, তাই ক্লোজারে পুরনো `items` ধরে রাখার দরকার হয় না।',
          explanationEn: 'The functional updater receives the latest state directly from React, so the callback does not close over `items`.',
          options: [
            { textBn: 'কারণ `prev =>` সবসময় সর্বশেষ state পায়, বাইরে থেকে `items` পড়তে হয় না', textEn: 'Because `prev =>` reads the latest state without closing over `items`', isCorrect: true },
            { textBn: 'কারণ `useCallback` নিজে থেকেই সব state জানে', textEn: 'Because `useCallback` disables JavaScript closures', isCorrect: false },
            { textBn: 'কারণ অ্যারে সবসময় immutable নয়', textEn: 'Because arrays are mutated globally', isCorrect: false },
            { textBn: 'কারণ `setItems` শুধুমাত্র প্রথম রেন্ডারে চলে', textEn: 'Because `setItems` only runs once', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `CounterWithMemoButton` লেখো যেখানে `IncrementButton` হবে `React.memo`-তে মোড়া এবং প্যারেন্টে `useCallback` দিয়ে স্থিতিশীল `onIncrement` পাস করা হবে।',
      briefEn:
        'Build a `CounterWithMemoButton` where `IncrementButton` is wrapped in `React.memo` and receives a stable `onIncrement` created with `useCallback`.',
      tasksBn: [
        '`IncrementButton`-কে `memo(...)` দিয়ে র‍্যাপ করো।',
        'প্যারেন্টে `useCallback(() => setCount((c) => c + 1), [])` বানাও।',
        'অন্য কোনো `label` state বদলালেও `IncrementButton` যেন নতুন রেফারেন্স না পায়।',
      ],
      tasksEn: [
        'Wrap `IncrementButton` with `memo`.',
        'Create `onIncrement` with `useCallback(() => setCount((c) => c + 1), [])`.',
        'Verify editing an unrelated `label` input does not break reference stability.',
      ],
      starterCode: `import { memo, useCallback, useState } from 'react'

export function CounterWithMemoButton() {
  return null
}`,
      solutionCode: `import { memo, useCallback, useState } from 'react'

const IncrementButton = memo(function IncrementButton({
  onIncrement,
}: {
  onIncrement: () => void
}) {
  return (
    <button type="button" onClick={onIncrement}>
      +১ বাড়াও
    </button>
  )
})

export function CounterWithMemoButton() {
  const [count, setCount] = useState(0)
  const [label, setLabel] = useState('')

  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  return (
    <div>
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="নোট লেখো..."
      />
      <p>সংখ্যা: {count}</p>
      <IncrementButton onIncrement={handleIncrement} />
    </div>
  )
}`,
      hintBn: '`setCount((c) => c + 1)` লিখলে `[]` খালি dependency রাখা যায়, ফলে `handleIncrement` পুরো অ্যাপ চলাকালীন একই থাকে।',
      hintEn: 'Using `c => c + 1` keeps the dependency array empty so `handleIncrement` never changes reference.',
    },
  },
  'react-router-basics': {
    shortTitleBn: 'React Router',
    shortTitleEn: 'React Router',
    exercise: {
      promptBn:
        'TryIt-এ একটি সহজ `navigate(path)` সিমুলেশন চালিয়ে দেখো এবং `/`, `/about`, ও অজানা URL `/random`-এর আউটপুট পরীক্ষা করো।',
      promptEn:
        'Run a simple client-side `navigate(path)` lookup in TryIt and test `/`, `/about`, and a fallback `/random` route.',
      tsxExample: `<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />
</Routes>`,
      starterCode: `const pageMap = {
  '/': 'হোম পেজ',
  '/about': 'আমাদের সম্পর্কে',
  '/courses': 'সকল কোর্স',
};

function navigate(path) {
  return pageMap[path] ?? '৪০৪ — পেজ পাওয়া যায়নি';
}

console.log(navigate('/'));
console.log(navigate('/about'));
console.log(navigate('/random'));`,
      solutionCode: `import { BrowserRouter, Routes, Route, Link } from 'react-router'

export function AppRouter() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">হোম</Link>
        <Link to="/about">আমাদের সম্পর্কে</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h2>হোম পেজ</h2>} />
        <Route path="/about" element={<h2>আমাদের সম্পর্কে</h2>} />
        <Route path="*" element={<h2>৪০৪ — পেজ পাওয়া যায়নি</h2>} />
      </Routes>
    </BrowserRouter>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফর্ম সাবমিট করার পর জাভাস্ক্রিপ্ট কোড থেকে ইউজারকে `/dashboard` পেজে পাঠাতে কোন হুক ব্যবহার করবে?',
          questionEn: 'Which React Router Hook redirects a user to `/dashboard` programmatically after a form submit?',
          explanationBn: '`useNavigate()` একটি ফাংশন দেয় (`navigate(\'/dashboard\')`) যা দিয়ে কোডের ভেতর থেকে পেজ পরিবর্তন করা যায়।',
          explanationEn: '`useNavigate()` returns a function you can call inside handlers to navigate programmatically.',
          options: [
            { textBn: '`useNavigate()`', textEn: '`useNavigate()`', isCorrect: true },
            { textBn: '`useParams()`', textEn: '`useParams()`', isCorrect: false },
            { textBn: '`useRef()`', textEn: '`useRef()`', isCorrect: false },
            { textBn: '`useContext()`', textEn: '`useContext()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `MiniRouterApp` তৈরি করো যাতে হোম (`/`), কোর্স (`/courses`), যোগাযোগ (`/contact`) এবং 404 fallback (`*`) রাউট থাকবে এবং নেভবারে `<NavLink>` ব্যবহার করবে।',
      briefEn:
        'Build a `MiniRouterApp` with `/`, `/courses`, `/contact`, and a `*` 404 fallback route using `<NavLink>` in the header.',
      tasksBn: [
        '`<BrowserRouter>`-এর ভেতরে নেভবার ও `<Routes>` রাখো।',
        'হোম `<NavLink to="/" end>`-এ `end` প্রপ দাও।',
        'শেষে `<Route path="*" element={<NotFound />} />` যুক্ত করো।',
      ],
      tasksEn: [
        'Wrap both the navbar and `<Routes>` inside `<BrowserRouter>`.',
        'Add the `end` prop to the home `<NavLink to="/" end>`.',
        'End with `<Route path="*" element={<NotFound />} />`.',
      ],
      starterCode: `import { BrowserRouter, Routes, Route, NavLink } from 'react-router'

export function MiniRouterApp() {
  return null
}`,
      solutionCode: `import { BrowserRouter, Routes, Route, NavLink } from 'react-router'

export function MiniRouterApp() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" end>হোম</NavLink>
        <NavLink to="/courses">কোর্স</NavLink>
        <NavLink to="/contact">যোগাযোগ</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<h2>হোম</h2>} />
        <Route path="/courses" element={<h2>কোর্স তালিকা</h2>} />
        <Route path="/contact" element={<h2>যোগাযোগ</h2>} />
        <Route path="*" element={<h2>৪০৪ — পেজ পাওয়া যায়নি</h2>} />
      </Routes>
    </BrowserRouter>
  )
}`,
      hintBn: '`NavLink` স্বয়ংক্রিয়ভাবে active রাউটে `active` CSS ক্লাস বসিয়ে দেয়।',
      hintEn: '`NavLink` automatically applies an `active` class when its target path matches.',
    },
  },
  'dynamic-routes': {
    shortTitleBn: 'Dynamic Routes',
    shortTitleEn: 'Dynamic Routes',
    exercise: {
      promptBn:
        'TryIt-এ `/products/42`-এর মতো একটি URL থেকে `productId` বের করে `Number()` দিয়ে নিরাপদে রূপান্তর করো।',
      promptEn:
        'Parse a dynamic `:productId` segment in TryIt and safely convert it with `Number()` before comparison.',
      tsxExample: `const { productId } = useParams()
const numericId = Number(productId)`,
      starterCode: `function parseProductId(url) {
  const parts = url.split('/');
  const raw = parts[2];
  return { raw, type: typeof raw, numeric: Number(raw) };
}

console.log(parseProductId('/products/42'));
console.log(parseProductId('/products/abc'));`,
      solutionCode: `import { useParams } from 'react-router'

export function ProductDetails() {
  const { productId } = useParams()
  const numericId = Number(productId)

  if (!Number.isInteger(numericId) || numericId <= 0) {
    return <p>অবৈধ প্রোডাক্ট আইডি</p>
  }

  return <h2>প্রোডাক্ট #{numericId}</h2>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি `ProductPage` যদি `useEffect`-এ `productId` দিয়ে API ফেচ করে, তবে dependency array-তে কী দেওয়া বাধ্যতামূলক?',
          questionEn: 'If `ProductPage` fetches data inside `useEffect` using `productId`, what must go in the dependency array?',
          explanationBn: '`[productId]` না দিলে `/products/1` থেকে `/products/2`-এ গেলেও নতুন ডেটা লোড হবে না।',
          explanationEn: 'Without `[productId]`, navigating between product URLs leaves stale data on screen.',
          options: [
            { textBn: '`[productId]`', textEn: '`[productId]`', isCorrect: true },
            { textBn: 'খালি অ্যারে `[]`', textEn: 'An empty array `[]`', isCorrect: false },
            { textBn: '`[window.location]`', textEn: '`[window.location]`', isCorrect: false },
            { textBn: 'কোনো dependency array না দেওয়া', textEn: 'Omitting the dependency array', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `BlogPostPage` তৈরি করো যেটি `useParams()` দিয়ে `slug` পড়বে এবং `useSearchParams()` দিয়ে ঐচ্ছিক `?lang=bn|en` পড়ে দেখাবে।',
      briefEn:
        'Create a `BlogPostPage` reading `:slug` via `useParams()` and an optional `?lang=bn|en` flag via `useSearchParams()`.',
      tasksBn: [
        '`const { slug } = useParams()` দিয়ে স্লাগ পড়ো।',
        '`const [params] = useSearchParams()` দিয়ে `lang` (ডিফল্ট `bn`) নাও।',
        'স্লাগ না থাকলে fallback বার্তা দেখাও।',
      ],
      tasksEn: [
        'Extract `slug` from `useParams()`.',
        'Read `lang` from `useSearchParams()` defaulting to `bn`.',
        'Render a fallback message if `slug` is missing.',
      ],
      starterCode: `import { useParams, useSearchParams } from 'react-router'

export function BlogPostPage() {
  return null
}`,
      solutionCode: `import { useParams, useSearchParams } from 'react-router'

export function BlogPostPage() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const lang = params.get('lang') ?? 'bn'

  if (!slug) return <p>পোস্ট পাওয়া যায়নি।</p>

  return (
    <article>
      <h2>{slug}</h2>
      <p>ভাষা: {lang}</p>
    </article>
  )
}`,
      hintBn: 'Nullish coalescing `params.get(\'lang\') ?? \'bn\'` দিলে query param না থাকলেও নিরাপদ ডিফল্ট পাওয়া যায়।',
      hintEn: 'Use `params.get(\'lang\') ?? \'bn\'` so missing query parameters fall back cleanly.',
    },
  },
  'navigation-layouts': {
    shortTitleBn: 'Nested Layouts',
    shortTitleEn: 'Nested Layouts',
    exercise: {
      promptBn:
        'TryIt-এ একটি লেআউট ফাংশন চালাও যেটি একই হেডার-সাইডবার ফ্রেমের ভেতর আলাদা চাইল্ড পেজ বসায়।',
      promptEn:
        'Simulate a shared layout wrapper in TryIt that injects different child views into its main Outlet slot.',
      tsxExample: `<Route path="/admin" element={<AdminLayout />}>
  <Route index element={<Dashboard />} />
  <Route path="users" element={<Users />} />
</Route>`,
      starterCode: `function adminLayout(outletContent) {
  return \`[Header] DevSchool Admin\\n[Main Outlet] \${outletContent}\`;
}

console.log(adminLayout('ড্যাশবোর্ড স্ট্যাটস'));
console.log(adminLayout('মোট ইউজার: ৪২০'));`,
      solutionCode: `import { Outlet, NavLink } from 'react-router'

export function AdminLayout() {
  return (
    <div className="admin-shell">
      <nav>
        <NavLink to="/admin" end>ড্যাশবোর্ড</NavLink>
        <NavLink to="/admin/users">ইউজার</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`<Route path="/dashboard" element={<DashboardLayout />}>`-এর ভেতরে চাইল্ড `<Route index element={<Overview />} />` কোন URL-এ রেন্ডার হয়?',
          questionEn: 'At which URL does `<Route index element={<Overview />} />` render when nested under `<Route path="/dashboard">`?',
          explanationBn: '`index` রাউট প্যারেন্টের হুবহু URL (`/dashboard`)-এ ডিফল্ট চাইল্ড হিসেবে রেন্ডার হয়।',
          explanationEn: 'An `index` route renders at the exact parent path (`/dashboard`) when no deeper child matches.',
          options: [
            { textBn: '`/dashboard`', textEn: '`/dashboard`', isCorrect: true },
            { textBn: '`/dashboard/index`', textEn: '`/dashboard/index`', isCorrect: false },
            { textBn: '`/index`', textEn: '`/index`', isCorrect: false },
            { textBn: '`/`', textEn: '`/`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `DocsLayout` কম্পোনেন্ট এবং nested route ট্রি তৈরি করো যাতে `/docs`, `/docs/setup`, এবং `/docs/api` একই সাইডবার শেয়ার করে।',
      briefEn:
        'Build a `DocsLayout` component and nested `<Routes>` config sharing one sidebar across `/docs`, `/docs/setup`, and `/docs/api`.',
      tasksBn: [
        '`DocsLayout`-এর মূল অংশে `<Outlet />` বসাও।',
        'সাইডবারে `<NavLink to="/docs" end>` ব্যবহার করো।',
        'চাইল্ড রাউটে relative পাথ (`setup`, `api`) লেখো।',
      ],
      tasksEn: [
        'Place `<Outlet />` inside `DocsLayout`.',
        'Use `<NavLink to="/docs" end>` for the root docs link.',
        'Declare relative child paths (`setup`, `api`).',
      ],
      starterCode: `import { Routes, Route, Outlet, NavLink } from 'react-router'

export function DocsRoutes() {
  return null
}`,
      solutionCode: `import { Routes, Route, Outlet, NavLink } from 'react-router'

function DocsLayout() {
  return (
    <div className="docs-layout">
      <aside>
        <NavLink to="/docs" end>শুরু</NavLink>
        <NavLink to="/docs/setup">সেটআপ</NavLink>
        <NavLink to="/docs/api">API</NavLink>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export function DocsRoutes() {
  return (
    <Routes>
      <Route path="/docs" element={<DocsLayout />}>
        <Route index element={<h2>ডক্স পরিচিতি</h2>} />
        <Route path="setup" element={<h2>সেটআপ গাইড</h2>} />
        <Route path="api" element={<h2>API রেফারেন্স</h2>} />
      </Route>
    </Routes>
  )
}`,
      hintBn: 'চাইল্ড রাউটে `path="/setup"` লিখবে না — শুরুতে `/` ছাড়া শুধু `path="setup"` লিখো।',
      hintEn: 'Keep child route paths relative (`path="setup"`) with no leading slash.',
    },
  },
  'error-boundaries': {
    shortTitleBn: 'Error Boundaries',
    shortTitleEn: 'Error Boundaries',
    exercise: {
      promptBn:
        'TryIt-এ একটি নিরাপদ র‍্যাপার ফাংশন চালাও যা ক্র্যাশ হওয়া উইজেটকে আটকে রেখে fallback টেক্সট রিটার্ন করে।',
      promptEn:
        'Run a small safe-render wrapper in TryIt that isolates a throwing widget and returns a fallback string.',
      tsxExample: `<ErrorBoundary fallback={<p>এই অংশটি লোড হয়নি</p>}>
  <ChartWidget />
</ErrorBoundary>`,
      starterCode: `function safeRender(fn, fallback) {
  try {
    return fn();
  } catch (e) {
    return fallback(e.message);
  }
}

console.log(safeRender(() => 'ভালো কার্ড', (m) => 'এরর: ' + m));
console.log(safeRender(() => { throw new Error('JSON parse failed'); }, (m) => 'Fallback: ' + m));`,
      solutionCode: `import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback: ReactNode }
type State = { hasError: boolean }

export class SectionBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো বাটনের `onClick` হ্যান্ডলারে এরর ঘটলে সেটি নিরাপদে ধরার সঠিক উপায় কী?',
          questionEn: 'What is the right way to handle an error thrown inside a button `onClick` handler?',
          explanationBn: 'Error Boundary ইভেন্ট হ্যান্ডলারের এরর ধরে না — তাই `onClick`-এর ভেতরে সাধারণ `try/catch` ব্লক ব্যবহার করতে হয়।',
          explanationEn: 'Error Boundaries do not catch event handler errors, so wrap risky handler logic in `try/catch`.',
          options: [
            { textBn: 'হ্যান্ডলারের ভেতরে `try / catch` ব্যবহার করা', textEn: 'Wrap the handler logic in `try / catch`', isCorrect: true },
            { textBn: 'শুধু একটি Error Boundary দিয়ে পুরো অ্যাপ মোড়া', textEn: 'Rely solely on a root Error Boundary', isCorrect: false },
            { textBn: 'কম্পোনেন্টে `useMemo` যোগ করা', textEn: 'Add `useMemo` around the button', isCorrect: false },
            { textBn: 'JSX-এ `onError` প্রপ লেখা', textEn: 'Pass `onError` to the `<button>` element', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রিসেটযোগ্য `RetryBoundary` class কম্পোনেন্ট তৈরি করো যাতে fallback UI-তে *"আবার চেষ্টা করো"* বাটন ক্লিক করলে `hasError` আবার `false` হয়।',
      briefEn:
        'Build a resettable `RetryBoundary` class component whose fallback renders a "Try again" button resetting `hasError` back to `false`.',
      tasksBn: [
        '`static getDerivedStateFromError()`-এ `{ hasError: true }` রিটার্ন করো।',
        '`handleReset = () => this.setState({ hasError: false })` মেথড বানাও।',
        'Fallback UI-তে রিসেট বাটনটি দেখাও।',
      ],
      tasksEn: [
        'Return `{ hasError: true }` from `getDerivedStateFromError()`.',
        'Add a `handleReset` arrow method calling `this.setState({ hasError: false })`.',
        'Render a button in the fallback UI wired to `this.handleReset`.',
      ],
      starterCode: `import { Component, type ReactNode } from 'react'

export class RetryBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  render() {
    return this.props.children
  }
}`,
      solutionCode: `import { Component, type ReactNode } from 'react'

export class RetryBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleReset = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <p>কিছু একটা সমস্যা হয়েছে।</p>
          <button type="button" onClick={this.handleReset}>
            আবার চেষ্টা করো
          </button>
        </div>
      )
    }
    return this.props.children
  }
}`,
      hintBn: 'Arrow function মেথড (`handleReset = () => ...`) লিখলে `this` বাইন্ডিং নিয়ে আলাদা চিন্তা করতে হয় না।',
      hintEn: 'Defining `handleReset` as a class arrow field automatically binds `this`.',
    },
  },
  'react-19-features': {
    shortTitleBn: 'React 19 Features',
    shortTitleEn: 'React 19 Features',
    exercise: {
      promptBn:
        'TryIt-এ একটি async ফর্ম অ্যাকশন সিমুলেশন চালিয়ে দেখো কীভাবে `prevState` ও নতুন ইনপুট থেকে পরবর্তী মেসেজ তৈরি হয়।',
      promptEn:
        'Run an async form-action simulation in TryIt to observe how `previousState` and submitted data produce the next state.',
      tsxExample: `const [status, formAction, isPending] = useActionState(
  submitEmail,
  { message: '' }
)`,
      starterCode: `async function subscribeAction(prevCount, email) {
  if (!email.includes('@')) {
    return { ok: false, count: prevCount, msg: 'সঠিক ইমেইল দাও' };
  }
  await new Promise((r) => setTimeout(r, 80));
  return { ok: true, count: prevCount + 1, msg: \`যুক্ত হয়েছে: \${email}\` };
}

(async () => {
  const r1 = await subscribeAction(0, 'bad-email');
  console.log(r1);
  const r2 = await subscribeAction(r1.count, 'dev@example.com');
  console.log(r2);
})();`,
      solutionCode: `import { useActionState } from 'react'

type FormState = { error: string | null; saved: string | null }

async function saveEmail(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim()
  if (!email.includes('@')) return { error: 'সঠিক ইমেইল দাও', saved: null }
  return { error: null, saved: email }
}

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(saveEmail, { error: null, saved: null })
  return (
    <form action={formAction}>
      <input name="email" type="email" required />
      <button type="submit" disabled={isPending}>{isPending ? 'পাঠানো হচ্ছে...' : 'সাবস্ক্রাইব'}</button>
      {state.error && <p>{state.error}</p>}
      {state.saved && <p>সফল: {state.saved}</p>}
    </form>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`useActionState(action, initialState)` কল করলে রিটার্ন করা টাপলের ৩টি আইটেমের সঠিক ক্রম কোনটি?',
          questionEn: 'What is the exact return tuple order of `useActionState(action, initialState)`?',
          explanationBn: 'প্রথমে বর্তমান `state`, দ্বিতীয়ত ফর্মে দেওয়ার `formAction`, আর শেষে লোডিং বোঝানোর `isPending` বুলিয়ান।',
          explanationEn: '`useActionState` returns `[state, formAction, isPending]` in that exact order.',
          options: [
            { textBn: '`[state, formAction, isPending]`', textEn: '`[state, formAction, isPending]`', isCorrect: true },
            { textBn: '`[isPending, state, formAction]`', textEn: '`[isPending, state, formAction]`', isCorrect: false },
            { textBn: '`[formAction, isPending, state]`', textEn: '`[formAction, isPending, state]`', isCorrect: false },
            { textBn: '`[state, setState]`', textEn: '`[state, setState]`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'React 19-এর `useActionState` ব্যবহার করে একটি `FeedbackForm` তৈরি করো যেটি খালি মেসেজ হলে এরর দেখাবে এবং সাবমিট চলাকালীন বাটন disable রাখবে।',
      briefEn:
        'Build a `FeedbackForm` using React 19’s `useActionState` that validates non-empty messages and disables the submit button while pending.',
      tasksBn: [
        '`useActionState(sendFeedback, initialState)` ব্যবহার করো।',
        '`<form action={formAction}>` সংযুক্ত করো (কোনো `e.preventDefault()` ছাড়াই)।',
        '`disabled={isPending}` দিয়ে ডাবল-সাবমিট আটকাও।',
      ],
      tasksEn: [
        'Wire `useActionState(sendFeedback, initialState)`.',
        'Attach `<form action={formAction}>` with no manual `e.preventDefault()`.',
        'Disable the submit button using `disabled={isPending}`.',
      ],
      starterCode: `import { useActionState } from 'react'

export function FeedbackForm() {
  return null
}`,
      solutionCode: `import { useActionState } from 'react'

type State = { message: string; ok: boolean }

async function sendFeedback(_prev: State, formData: FormData): Promise<State> {
  const text = String(formData.get('feedback') ?? '').trim()
  if (text.length < 5) {
    return { ok: false, message: 'অন্তত ৫ অক্ষরের মতামত লেখো।' }
  }
  await new Promise((r) => setTimeout(r, 300))
  return { ok: true, message: 'ধন্যবাদ! তোমার মতামত জমা হয়েছে।' }
}

export function FeedbackForm() {
  const [state, formAction, isPending] = useActionState(sendFeedback, {
    ok: false,
    message: '',
  })

  return (
    <form action={formAction}>
      <textarea name="feedback" placeholder="তোমার মতামত লেখো..." />
      <button type="submit" disabled={isPending}>
        {isPending ? 'জমা হচ্ছে...' : 'পাঠাও'}
      </button>
      {state.message && (
        <p role={state.ok ? 'status' : 'alert'}>{state.message}</p>
      )}
    </form>
  )
}`,
      hintBn: 'অ্যাকশন ফাংশনের প্রথম প্যারামিটার আগের state (`_prev`), আর দ্বিতীয়টি `formData`।',
      hintEn: 'Remember the action signature is `(previousState, formData) => nextState`.',
    },
  },
  'react-typescript': {
    shortTitleBn: 'React + TypeScript',
    shortTitleEn: 'React + TypeScript',
    exercise: {
      promptBn:
        'TryIt-এ একটি `formatAsyncState(state)` ফাংশন চালিয়ে `idle`, `loading`, `error`, ও `success` চারটি শাখাই পরীক্ষা করো।',
      promptEn:
        'Run a discriminated-union status formatter in TryIt and test `idle`, `loading`, `error`, and `success` branches.',
      tsxExample: `type Status =
  | { kind: 'loading' }
  | { kind: 'ready'; count: number }
  | { kind: 'failed'; reason: string }`,
      starterCode: `function formatStatus(state) {
  switch (state.kind) {
    case 'loading': return 'লোড হচ্ছে...';
    case 'ready': return \`মোট: \${state.count}টি কোর্স\`;
    case 'failed': return \`ব্যর্থ: \${state.reason}\`;
    default: return 'অজানা';
  }
}

console.log(formatStatus({ kind: 'loading' }));
console.log(formatStatus({ kind: 'ready', count: 5 }));
console.log(formatStatus({ kind: 'failed', reason: 'Timeout' }));`,
      solutionCode: `type Status =
  | { kind: 'loading' }
  | { kind: 'ready'; count: number }
  | { kind: 'failed'; reason: string }

export function StatusBadge({ state }: { state: Status }) {
  switch (state.kind) {
    case 'loading':
      return <span>লোড হচ্ছে...</span>
    case 'ready':
      return <span>মোট: {state.count}টি কোর্স</span>
    case 'failed':
      return <span role="alert">ব্যর্থ: {state.reason}</span>
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`<input onChange={handleChange} />`-এর জন্য সঠিক TypeScript ইভেন্ট টাইপ কোনটি?',
          questionEn: 'What is the accurate TypeScript event type for an `<input onChange={handleChange} />` handler?',
          explanationBn: '`React.ChangeEvent<HTMLInputElement>` দিলে `e.target.value` স্বয়ংক্রিয়ভাবে `string` হিসেবে নিরাপদে পাওয়া যায়।',
          explanationEn: '`React.ChangeEvent<HTMLInputElement>` types `e.target.value` accurately as `string`.',
          options: [
            { textBn: '`React.ChangeEvent<HTMLInputElement>`', textEn: '`React.ChangeEvent<HTMLInputElement>`', isCorrect: true },
            { textBn: '`React.FormEvent<HTMLButtonElement>`', textEn: '`React.FormEvent<HTMLButtonElement>`', isCorrect: false },
            { textBn: '`MouseEvent`', textEn: '`MouseEvent`', isCorrect: false },
            { textBn: '`KeyboardEvent`', textEn: '`KeyboardEvent`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি জেনেরিক `ListView<T>` কম্পোনেন্ট লেখো যাতে `items: T[]`, `renderItem: (item: T) => ReactNode`, এবং `getKey: (item: T) => string | number` প্রপ থাকবে।',
      briefEn:
        'Build a generic `ListView<T>` component accepting `items: T[]`, `renderItem: (item: T) => ReactNode`, and `getKey: (item: T) => string | number`.',
      tasksBn: [
        '`export function ListView<T>(props: ListViewProps<T>)` জেনেরিক সিগনেচার দাও।',
        '`items` খালি হলে একটি empty বার্তা দেখাও।',
        'প্রতিটি `<li>`-এ `key={getKey(item)}` বসাও।',
      ],
      tasksEn: [
        'Declare a generic `ListView<T>` props interface.',
        'Render an empty message when `items.length === 0`.',
        'Assign `key={getKey(item)}` on each list item.',
      ],
      starterCode: `import type { ReactNode } from 'react'

export function ListView<T>() {
  return null
}`,
      solutionCode: `import type { ReactNode } from 'react'

type ListViewProps<T> = {
  items: T[]
  getKey: (item: T) => string | number
  renderItem: (item: T) => ReactNode
  emptyText?: string
}

export function ListView<T>({
  items,
  getKey,
  renderItem,
  emptyText = 'কোনো আইটেম নেই।',
}: ListViewProps<T>) {
  if (items.length === 0) return <p>{emptyText}</p>
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  )
}`,
      hintBn: 'Generic `<T>` ব্যবহার করলে একই `ListView` ইউজার, প্রোডাক্ট বা টাস্ক — যেকোনো অ্যারেতেই ফুল টাইপ সেফটিসহ কাজ করবে।',
      hintEn: 'Generic `<T>` lets callers get full autocomplete inside both `getKey` and `renderItem`.',
    },
  },
  'state-architecture': {
    shortTitleBn: 'State Architecture',
    shortTitleEn: 'State Architecture',
    exercise: {
      promptBn:
        'TryIt-এ একটি কার্ট লিস্ট থেকে `subtotal`, `discount` এবং `grandTotal` ডিরাইভ করো (আলাদা state ছাড়া)।',
      promptEn:
        'Compute `subtotal`, `discount`, and `grandTotal` from a cart array in TryIt without duplicating state.',
      tsxExample: `const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0)
const grandTotal = subtotal >= 1000 ? subtotal - 100 : subtotal`,
      starterCode: `const cart = [
  { name: 'বই', price: 350, qty: 2 },
  { name: 'নোটবুক', price: 180, qty: 3 },
];

const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const discount = subtotal >= 1000 ? 100 : 0;
const grandTotal = subtotal - discount;

console.log({ subtotal, discount, grandTotal });`,
      solutionCode: `type CartItem = { id: string; name: string; price: number; qty: number }

export function CartSummary({ cart }: { cart: CartItem[] }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = subtotal >= 1000 ? 100 : 0
  const grandTotal = subtotal - discount

  return (
    <div>
      <p>সাবটোটাল: ৳{subtotal}</p>
      <p>ছাড়: ৳{discount}</p>
      <strong>সর্বমোট: ৳{grandTotal}</strong>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ধরনের ডেটার জন্য `useContext` সবচেয়ে ভালো কাজ করে?',
          questionEn: 'For which type of state is `useContext` usually the best fit?',
          explanationBn: 'থিম (dark/light), ভাষা বা লগ-ইন করা ইউজারের মতো কম ঘনঘন বদলানো গ্লোবাল তথ্যের জন্য `useContext` একদম উপযুক্ত।',
          explanationEn: 'Low-frequency global values such as theme, locale, or current auth user fit `useContext` nicely.',
          options: [
            { textBn: 'থিম, ভাষা বা বর্তমান ইউজার প্রোফাইলের মতো কম বদলানো ডেটা', textEn: 'Low-frequency values like theme, locale, or current user', isCorrect: true },
            { textBn: 'মাউস কার্সরের প্রতি পিক্সেল নড়াচড়া', textEn: 'Mouse cursor coordinates firing every frame', isCorrect: false },
            { textBn: 'একটি ফর্ম ইনপুটের প্রতিটি অক্ষর টাইপিং', textEn: 'A single local input field inside one form', isCorrect: false },
            { textBn: 'কার্ট থেকে হিসাব করা `total` মান', textEn: 'A derived `total` computed from `cart`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `FilterableCatalog` কম্পোনেন্টে সার্চ টেক্সট ও ক্যাটাগরি ফিল্টার থেকে ডিরাইভ করা রেজাল্ট ও কাউন্ট দেখাও — কোনো ডুপ্লিকেট `filteredItems` state ছাড়া।',
      briefEn:
        'Refactor a `FilterableCatalog` component to derive filtered products and result count directly from `items`, `query`, and `category` with zero duplicated state.',
      tasksBn: [
        'শুধু `query` ও `category` রাখো `useState`-এ।',
        '`useMemo` দিয়ে `visibleItems` ডিরাইভ করো।',
        'উপরে `মোট ফলাফল: {visibleItems.length}` দেখাও।',
      ],
      tasksEn: [
        'Store only `query` and `category` in `useState`.',
        'Derive `visibleItems` via `useMemo` (or direct filter).',
        'Display the live match count from `visibleItems.length`.',
      ],
      starterCode: `import { useState } from 'react'

type Item = { id: number; name: string; category: string }

export function FilterableCatalog({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  return null
}`,
      solutionCode: `import { useMemo, useState } from 'react'

type Item = { id: number; name: string; category: string }

export function FilterableCatalog({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const okCat = category === 'all' || item.category === category
      const okName = !q || item.name.toLowerCase().includes(q)
      return okCat && okName
    })
  }, [items, query, category])

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="সার্চ..." />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">সব</option>
        <option value="web">Web</option>
        <option value="backend">Backend</option>
      </select>
      <p>মোট ফলাফল: {visibleItems.length}</p>
      <ul>
        {visibleItems.map((it) => (
          <li key={it.id}>{it.name}</li>
        ))}
      </ul>
    </div>
  )
}`,
      hintBn: 'যখন `query` বা `category` বদলাবে, React আপনা-আপনি `visibleItems` আবার হিসাব করবে — কোনো `useEffect` লাগবে না।',
      hintEn: 'No `useEffect` needed: computing `visibleItems` guarantees it always matches current filters.',
    },
  },
  'testing-basics': {
    shortTitleBn: 'Testing Basics',
    shortTitleEn: 'Testing Basics',
    exercise: {
      promptBn:
        'TryIt-এ একটি ছোট `expectEqual` হেল্পার দিয়ে টাস্ক ফিল্টার ফাংশনের দুটি ইউনিট টেস্ট চালাও।',
      promptEn:
        'Run two Arrange–Act–Assert checks in TryIt using a tiny `expectEqual` helper on a filter utility.',
      tsxExample: `await user.click(screen.getByRole('button', { name: 'Submit' }))
expect(screen.getByText('Done')).toBeInTheDocument()`,
      starterCode: `function filterDone(tasks) {
  return tasks.filter((t) => t.done);
}

function expectEqual(actual, expected, name) {
  console.log(actual === expected ? 'PASS:' : 'FAIL:', name);
}

const sample = [
  { id: 1, done: true },
  { id: 2, done: false },
  { id: 3, done: true },
];

expectEqual(filterDone(sample).length, 2, 'returns only completed tasks');
expectEqual(filterDone([]).length, 0, 'handles empty list');`,
      solutionCode: `import { describe, it, expect } from 'vitest'

function filterDone(tasks: { id: number; done: boolean }[]) {
  return tasks.filter((t) => t.done)
}

describe('filterDone', () => {
  it('returns only completed tasks', () => {
    expect(filterDone([{ id: 1, done: true }, { id: 2, done: false }])).toHaveLength(1)
  })
  it('returns an empty array for no tasks', () => {
    expect(filterDone([])).toEqual([])
  })
})`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'React Testing Library-তে `getByTestId` কখন ব্যবহার করা উচিত?',
          questionEn: 'When should you fall back to `getByTestId` in React Testing Library?',
          explanationBn: 'রোল (`getByRole`), লেবেল (`getByLabelText`) বা টেক্সট (`getByText`) দিয়ে খুঁজে না পেলে তবেই শেষ উপায় হিসেবে `getByTestId` ব্যবহার করবে।',
          explanationEn: 'Use `getByTestId` only as a last resort when semantic queries like role, label, or text cannot uniquely target the element.',
          options: [
            { textBn: 'শুধু যখন role, label বা text দিয়ে এলিমেন্টটি খোঁজা সম্ভব নয়', textEn: 'Only as a last resort when role, label, or text queries fail', isCorrect: true },
            { textBn: 'প্রতিটি `<div>` ও বাটনের প্রথম পছন্দ হিসেবে', textEn: 'As the first choice for every element', isCorrect: false },
            { textBn: 'শুধু CSS কালার চেক করার জন্য', textEn: 'Whenever checking CSS colors', isCorrect: false },
            { textBn: 'কখনোই নয় — এটি নিষিদ্ধ', textEn: 'Never — it throws a syntax error', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `ToggleMessage` কম্পোনেন্টের জন্য Vitest + RTL টেস্ট লেখো যাতে বাটনে প্রথমবার ক্লিকে মেসেজ দেখাবে এবং দ্বিতীয়বার ক্লিকে লুকিয়ে যাবে।',
      briefEn:
        'Write a Vitest + React Testing Library test verifying that clicking `ToggleMessage` reveals the message on the first click and hides it on the second.',
      tasksBn: [
        '`render(<ToggleMessage />)` দিয়ে মাউন্ট করো।',
        'শুরুতে মেসেজ না থাকাটা `queryByText(...)).not.toBeInTheDocument()` দিয়ে চেক করো।',
        '`userEvent.click` দুইবার চালিয়ে দেখানো ও লুকানো যাচাই করো।',
      ],
      tasksEn: [
        'Render `<ToggleMessage />`.',
        'Assert the message is absent initially using `queryByText`.',
        'Click the toggle button twice with `userEvent` and assert visible then hidden.',
      ],
      starterCode: `import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { ToggleMessage } from './ToggleMessage'

describe('ToggleMessage', () => {
  it('shows and hides message on click', async () => {
    // Write your test here
  })
})`,
      solutionCode: `import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { ToggleMessage } from './ToggleMessage'

describe('ToggleMessage', () => {
  it('shows and hides message on click', async () => {
    const user = userEvent.setup()
    render(<ToggleMessage />)

    expect(screen.queryByText('Secret note')).not.toBeInTheDocument()

    const btn = screen.getByRole('button', { name: 'Toggle' })
    await user.click(btn)
    expect(screen.getByText('Secret note')).toBeInTheDocument()

    await user.click(btn)
    expect(screen.queryByText('Secret note')).not.toBeInTheDocument()
  })
})`,
      hintBn: 'এলিমেন্টটি DOM-এ *নেই* এটা চেক করতে `getByText` নয়, `queryByText` ব্যবহার করবে (কারণ `getByText` না পেলে এরর ছোড়ে)।',
      hintEn: 'Use `queryByText` (not `getByText`) when asserting that an element is absent from the document.',
    },
  },
  'best-practices': {
    shortTitleBn: 'Best Practices',
    shortTitleEn: 'Best Practices',
    exercise: {
      promptBn:
        'TryIt-এ গভীর `if/else` নেস্টিং সরিয়ে early return ব্যবহার করে একটি `getBadgeText(user)` ফাংশন পরীক্ষা করো।',
      promptEn:
        'Test a flattened early-return `getBadgeText(user)` helper in TryIt.',
      tsxExample: `if (loading) return <Spinner />
if (!user) return <EmptyState />
return <ProfileCard user={user} />`,
      starterCode: `function getBadgeText(user) {
  if (!user) return 'গেস্ট';
  if (user.banned) return 'ব্লকড';
  if (user.isAdmin) return 'অ্যাডমিন';
  return 'সদস্য';
}

console.log(getBadgeText(null));
console.log(getBadgeText({ banned: true, isAdmin: true }));
console.log(getBadgeText({ banned: false, isAdmin: true }));
console.log(getBadgeText({ banned: false, isAdmin: false }));`,
      solutionCode: `type User = { name: string; banned?: boolean; isAdmin?: boolean } | null

export function UserBadge({ user }: { user: User }) {
  if (!user) return <span>গেস্ট</span>
  if (user.banned) return <span>ব্লকড</span>
  if (user.isAdmin) return <span>অ্যাডমিন</span>
  return <span>সদস্য</span>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'যেই লিস্টের আইটেমগুলো ইউজার ডিলিট বা রি-অর্ডার করতে পারবে, সেখানে কোনটি `key` হিসেবে ব্যবহার করা **উচিত নয়**?',
          questionEn: 'For a list where items can be deleted or reordered, which value should you NOT use as the React `key`?',
          explanationBn: 'অ্যারের `index` দিলে আইটেম মুছলে বা সর্ট করলে বাকি আইটেমগুলোর key বদলে যায় — ফলে ভুল state অন্য আইটেমে চলে যেতে পারে।',
          explanationEn: 'Array indices shift on delete or reorder, causing React to mix up DOM state across items.',
          options: [
            { textBn: 'অ্যারের `index`', textEn: 'The array `index`', isCorrect: true },
            { textBn: 'ডাটাবেস থেকে আসা ইউনিক `item.id`', textEn: 'A unique database `item.id`', isCorrect: false },
            { textBn: 'তৈরির সময় দেওয়া `crypto.randomUUID()`', textEn: 'A stable `crypto.randomUUID()` created once per item', isCorrect: false },
            { textBn: 'একটি ইউনিক `slug`', textEn: 'A unique item `slug`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অ্যাক্সেসিবল `SearchToolbar` কম্পোনেন্ট লেখো যাতে স্পষ্ট `<label htmlFor>`, `<button type="submit">`, এবং ক্লিয়ার করার জন্য `<button type="button">` থাকবে।',
      briefEn:
        'Build an accessible `SearchToolbar` component with a wired `<label htmlFor>`, `<button type="submit">`, and a `<button type="button">` clear control.',
      tasksBn: [
        '`<label htmlFor="q">সার্চ করো</label>` ও `<input id="q" />` যুক্ত করো।',
        'সার্চ বাটনে `type="submit"` এবং ক্লিয়ার বাটনে `type="button"` দাও।',
        '`<div>` দিয়ে কোনো ক্লিকযোগ্য বাটন বানাবে না।',
      ],
      tasksEn: [
        'Connect `<label htmlFor="q">` with `<input id="q">`.',
        'Set `type="submit"` on Search and `type="button"` on Clear.',
        'Use native `<button>` elements rather than clickable `<div>` tags.',
      ],
      starterCode: `import { useState } from 'react'

export function SearchToolbar({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('')
  return null
}`,
      solutionCode: `import { useState } from 'react'

export function SearchToolbar({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="q">সার্চ করো</label>
      <input
        id="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="কোর্সের নাম..."
      />
      <button type="submit">খুঁজো</button>
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery('')
            onSearch('')
          }}
        >
          মুছো
        </button>
      )}
    </form>
  )
}`,
      hintBn: 'ক্লিয়ার বাটনে `type="button"` না দিলে HTML ফর্মের ভেতরে ডিফল্টভাবে সেটি `submit` হিসেবে কাজ করে ফেলে!',
      hintEn: 'Always pass `type="button"` on secondary buttons inside a `<form>` so they do not accidentally submit it.',
    },
  },
}
