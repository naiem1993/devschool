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
}
