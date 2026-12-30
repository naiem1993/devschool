import type { ReactChapterDef } from './types'

export const REACT_BATCH_04: ReactChapterDef[] = [
  {
    slug: 'effect-cleanup',
    groupKey: 'react-state',
    sortOrder: 16,
    titleBn: 'Effect ডিপেন্ডেন্সি ও Cleanup',
    titleEn: 'Effect Dependencies & Cleanup',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`useEffect\`-এর ভেতরে যখন \`setInterval\`, \`window.addEventListener\`, বা কোনো \`fetch\` রিকোয়েস্ট চালু করা হয়, তখন কম্পোনেন্ট স্ক্রিন থেকে চলে গেলে (unmount হলে) সেগুলো বন্ধ করা জরুরি। না করলে ব্যাকগ্রাউন্ডে মেমোরি লিক হয় এবং ডাবল টাইমার চলতে থাকে!

এর জন্য \`useEffect\` থেকে একটি **cleanup ফাংশন** রিটার্ন করতে হয় — React পরেরবার ইফেক্ট চালানোর আগে এবং কম্পোনেন্ট আনমাউন্ট হওয়ার সময় সেটি নিজে থেকেই কল করে।

## টাইমার ও Event Listener Cleanup

\`\`\`tsx
import { useEffect, useState } from 'react'

function Stopwatch() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    // Cleanup: আনমাউন্ট হলে টাইমার বন্ধ
    return () => clearInterval(id)
  }, [])

  return <p>সময়: {seconds} সেকেন্ড</p>
}
\`\`\`

## কখন কী Clean করতে হয়?

| ইফেক্টের কাজ | Cleanup-এ কী লিখবে |
| --- | --- |
| \`setInterval\` / \`setTimeout\` | \`clearInterval(id)\` / \`clearTimeout(id)\` |
| \`window.addEventListener\` | \`window.removeEventListener(...)\` |
| \`fetch\` রিকোয়েস্ট | \`controller.abort()\` (\`AbortController\`) |
| WebSocket / subscription | \`socket.close()\` / \`unsubscribe()\` |

## TryIt: Cleanup ছাড়া বনাম Cleanup সহ স্টপওয়াচ

নিচের Start/Stop বাটনে বারবার ক্লিক করে দেখো — পুরনো টাইমার পরিষ্কার করলে গতি কখনো দ্বিগুণ হয় না:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;display:inline-block">
  <div id="time" style="font-size:20px;font-weight:700;margin-bottom:8px">0 সেকেন্ড</div>
  <button id="toggle" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">চালু করো</button>
  <button id="reset" style="padding:6px 12px;background:#64748b;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">রিসেট</button>
</div>
<script>
  let seconds = 0;
  let timerId = null;
  const timeEl = document.getElementById('time');
  const toggleBtn = document.getElementById('toggle');

  function stop() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    toggleBtn.textContent = 'চালু করো';
  }

  toggleBtn.addEventListener('click', () => {
    if (timerId !== null) {
      stop();
    } else {
      timerId = setInterval(() => {
        seconds += 1;
        timeEl.textContent = seconds + ' সেকেন্ড';
      }, 1000);
      toggleBtn.textContent = 'থামাও';
    }
  });

  document.getElementById('reset').addEventListener('click', () => {
    stop();
    seconds = 0;
    timeEl.textContent = '0 সেকেন্ড';
  });
</script>
\`\`\`

[[tip]]
\`<StrictMode>\` ডেভেলপমেন্টে ইচ্ছে করেই **mount → cleanup → mount** চালায়। তাই যদি দেখো টাইমার দ্বিগুণ দ্রুত চলছে, বুঝে নেবে cleanup ফাংশন লিখতে ভুলে গেছো!
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When an effect starts a \`setInterval\`, subscribes to a \`window\` event, or kicks off a network request, leaving it running after the component disappears creates memory leaks and duplicate listeners. Returning a **cleanup function** from \`useEffect\` lets React tear things down automatically before the next effect run and on unmount.

## Cleaning Up an Interval

\`\`\`tsx
import { useEffect, useState } from 'react'

function Stopwatch() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    // Cleanup runs on unmount (and before re-running)
    return () => clearInterval(id)
  }, [])

  return <p>Elapsed: {seconds}s</p>
}
\`\`\`

## Quick Cleanup Cheat Sheet

| Side Effect | Cleanup |
| --- | --- |
| \`setInterval\` / \`setTimeout\` | \`clearInterval(id)\` / \`clearTimeout(id)\` |
| \`window.addEventListener\` | \`window.removeEventListener(...)\` |
| \`fetch\` request | \`controller.abort()\` (\`AbortController\`) |
| WebSocket / stream | \`socket.close()\` / \`unsubscribe()\` |

## Try Start/Stop Cleanup Live

Click Start and Stop repeatedly below — clearing the active timer prevents overlapping intervals:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;display:inline-block">
  <div id="time" style="font-size:20px;font-weight:700;margin-bottom:8px">0s</div>
  <button id="toggle" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">Start</button>
  <button id="reset" style="padding:6px 12px;background:#64748b;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:4px">Reset</button>
</div>
<script>
  let seconds = 0;
  let timerId = null;
  const timeEl = document.getElementById('time');
  const toggleBtn = document.getElementById('toggle');

  function stop() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    toggleBtn.textContent = 'Start';
  }

  toggleBtn.addEventListener('click', () => {
    if (timerId !== null) {
      stop();
    } else {
      timerId = setInterval(() => {
        seconds += 1;
        timeEl.textContent = seconds + 's';
      }, 1000);
      toggleBtn.textContent = 'Stop';
    }
  });

  document.getElementById('reset').addEventListener('click', () => {
    stop();
    seconds = 0;
    timeEl.textContent = '0s';
  });
</script>
\`\`\`

[[tip]]
In development, \`<StrictMode>\` intentionally runs **setup → cleanup → setup** once to verify your cleanup works. If your timer ticks twice as fast, you forgot to return \`clearInterval(id)\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`useEffect` থেকে রিটার্ন করা cleanup ফাংশনটি React কখন চালায়?',
        questionEn: 'When does React invoke the cleanup function returned by `useEffect`?',
        explanationBn: 'কম্পোনেন্ট আনমাউন্ট হওয়ার আগে এবং ডিপেন্ডেন্সি বদলে পরেরবার ইফেক্টটি পুনরায় চালু হওয়ার ঠিক আগে cleanup রান হয়।',
        explanationEn: 'React runs cleanup both right before re-running the effect for changed dependencies and when the component unmounts.',
        options: [
          { textBn: 'পরেরবার ইফেক্ট চলার আগে এবং কম্পোনেন্ট আনমাউন্ট হওয়ার সময়', textEn: 'Before the effect re-runs and when the component unmounts', isCorrect: true },
          { textBn: 'শুধু অ্যাপ বিল্ড করার সময়', textEn: 'Only during the production build step', isCorrect: false },
          { textBn: 'প্রতিটি বাটন ক্লিকের আগে', textEn: 'Before every unrelated button click', isCorrect: false },
          { textBn: 'কখনোই না, এটি শুধু কমেন্ট হিসেবে থাকে', textEn: 'Never; React ignores the return value', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`useEffect`-এর ভেতরে চালু করা একটি `fetch` রিকোয়েস্ট কম্পোনেন্ট আনমাউন্ট হলে নিরাপদে বাতিল করার টুল কোনটি?',
        questionEn: 'Which standard browser API cancels an in-flight `fetch` inside a `useEffect` cleanup?',
        explanationBn: '`AbortController` তৈরি করে `signal`টি `fetch`-এ পাস করো এবং cleanup-এ `controller.abort()` কল করো।',
        explanationEn: 'Pass `controller.signal` to `fetch` and call `controller.abort()` in the effect cleanup.',
        options: [
          { textBn: '`AbortController` (`controller.abort()`)', textEn: '`AbortController` (`controller.abort()`)', isCorrect: true },
          { textBn: '`clearInterval()`', textEn: '`clearInterval()`', isCorrect: false },
          { textBn: '`event.stopPropagation()`', textEn: '`event.stopPropagation()`', isCorrect: false },
          { textBn: '`window.stop()`', textEn: '`window.stop()`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'data-fetching',
    groupKey: 'react-state',
    sortOrder: 17,
    titleBn: 'ডাটা ফেচিং ও Loading/Error স্টেট',
    titleEn: 'Fetching Data & Loading States',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `রিয়েল-ওয়ার্ল্ড React অ্যাপে প্রায় প্রতিটি পেজই কোনো API থেকে ডাটা আনে। তবে শুধু \`fetch()\` লিখে দিলেই হয় না — ভালো ইউজার এক্সপেরিয়েন্সের জন্য **৩টি অবস্থা** সামলাতে হয়:
1. **\`loading\`** — ডাটা আসার আগ পর্যন্ত স্পিনার/লোডিং টেক্সট।
2. **\`error\`** — নেটওয়ার্ক বা সার্ভার এরর হলে পরিষ্কার মেসেজ।
3. **\`data\`** — সফলভাবে ডাটা এলে সেটি স্ক্রিনে দেখানো।

## নিরাপদ \`fetch\` + \`AbortController\` প্যাটার্ন

\`\`\`tsx
import { useEffect, useState } from 'react'

type User = { id: number; name: string }

function UserList() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
        const data: User[] = await res.json()
        setUsers(data)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    void loadUsers()
    return () => controller.abort()
  }, [])

  if (loading) return <p>লোড হচ্ছে...</p>
  if (error) return <p className="error">এরর: {error}</p>
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
}
\`\`\`

## TryIt: Loading → Success / Error স্টেট ফ্লো

নিচের বাটনগুলো চেপে দেখো কীভাবে একটি async রিকোয়েস্ট ৩টি UI অবস্থা পার করে:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <button id="okBtn" style="padding:6px 10px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">সফল ফেচ</button>
  <button id="errBtn" style="padding:6px 10px;background:#e11d48;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:6px">এরর ফেচ</button>
  <div id="status" style="margin-top:10px;font-weight:600">অবস্থা: Idle</div>
</div>
<script>
  const statusEl = document.getElementById('status');
  function fakeFetch(shouldFail) {
    statusEl.style.color = '#475569';
    statusEl.textContent = 'লোড হচ্ছে...';
    setTimeout(() => {
      if (shouldFail) {
        statusEl.style.color = '#e11d48';
        statusEl.textContent = 'এরর: সার্ভার থেকে ডাটা আনা যায়নি (HTTP 500)';
      } else {
        statusEl.style.color = '#059669';
        statusEl.textContent = 'সফল: রিয়া, নাবিল, মিতু (৩ জন ইউজার)';
      }
    }, 600);
  }
  document.getElementById('okBtn').addEventListener('click', () => fakeFetch(false));
  document.getElementById('errBtn').addEventListener('click', () => fakeFetch(true));
</script>
\`\`\`

[[warn]]
\`useEffect(async () => { ... }, [])\` লিখবে না! একটি \`async\` ফাংশন সবসময় একটি **Promise** রিটার্ন করে, কিন্তু \`useEffect\` হয় \`undefined\` নয়তো একটি **cleanup ফাংশন** আশা করে। তাই ভেতরে আলাদা \`async function load()\` তৈরি করে কল করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real applications spend a lot of time talking to APIs. A dependable fetch component always models **three UI states**: \`loading\`, \`error\`, and \`data\` — and cancels outdated requests if the component unmounts mid-flight.

## The Safe \`fetch\` + \`AbortController\` Pattern

\`\`\`tsx
import { useEffect, useState } from 'react'

type User = { id: number; name: string }

function UserList() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
        const data: User[] = await res.json()
        setUsers(data)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    void loadUsers()
    return () => controller.abort()
  }, [])

  if (loading) return <p>Loading users...</p>
  if (error) return <p className="error">Error: {error}</p>
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
}
\`\`\`

## Try the Async State Machine Live

Click either button to trace \`idle → loading → success / error\`:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <button id="okBtn" style="padding:6px 10px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">Simulate Success</button>
  <button id="errBtn" style="padding:6px 10px;background:#e11d48;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:6px">Simulate Error</button>
  <div id="status" style="margin-top:10px;font-weight:600">State: Idle</div>
</div>
<script>
  const statusEl = document.getElementById('status');
  function fakeFetch(shouldFail) {
    statusEl.style.color = '#475569';
    statusEl.textContent = 'Loading...';
    setTimeout(() => {
      if (shouldFail) {
        statusEl.style.color = '#e11d48';
        statusEl.textContent = 'Error: Server returned HTTP 500';
      } else {
        statusEl.style.color = '#059669';
        statusEl.textContent = 'Loaded 3 users: Priya, Daniel, Maya';
      }
    }, 600);
  }
  document.getElementById('okBtn').addEventListener('click', () => fakeFetch(false));
  document.getElementById('errBtn').addEventListener('click', () => fakeFetch(true));
</script>
\`\`\`

[[warn]]
Do not mark the \`useEffect\` callback itself as \`async\` (\`useEffect(async () => ...)\`). Async functions return a **Promise**, whereas React expects either nothing or a cleanup function. Define an inner \`async\` function and call it instead.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`useEffect(async () => { ... }, [])` সরাসরি লেখা কেন ভুল?',
        questionEn: 'Why should you avoid writing `useEffect(async () => { ... }, [])` directly?',
        explanationBn: '`async` ফাংশন একটি Promise রিটার্ন করে, অথচ `useEffect` শুধু `undefined` অথবা একটি cleanup ফাংশন আশা করে।',
        explanationEn: 'An `async` callback returns a Promise instead of `undefined` or a synchronous cleanup function.',
        options: [
          { textBn: '`async` ফাংশন Promise রিটার্ন করে, কিন্তু `useEffect` cleanup ফাংশন আশা করে', textEn: '`async` returns a Promise instead of a cleanup function or `undefined`', isCorrect: true },
          { textBn: 'React-এর ভেতরে `await` ব্যবহার করা সম্পূর্ণ নিষিদ্ধ', textEn: '`await` cannot exist inside React components at all', isCorrect: false },
          { textBn: 'এতে CSS ক্লাসগুলো হারিয়ে যায়', textEn: 'It strips CSS classes from the component', isCorrect: false },
          { textBn: 'শুধু POST রিকোয়েস্টের ক্ষেত্রে `async` চলে', textEn: 'Only POST requests allow `async` functions', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`fetch()` থেকে 404 বা 500 স্ট্যাটাস এলে কেন `if (!res.ok) throw ...` চেক করা জরুরি?',
        questionEn: 'Why do you need to check `if (!res.ok)` after calling `fetch()`?',
        explanationBn: '`fetch()` HTTP 404 বা 500 এররে Promise reject করে না; শুধু নেটওয়ার্ক ফেইল হলেই catch ব্লকে যায়।',
        explanationEn: '`fetch()` only rejects on network failures, not HTTP error statuses like 404 or 500.',
        options: [
          { textBn: 'কারণ HTTP 404/500 এররে `fetch()` নিজে থেকে reject করে না', textEn: 'Because `fetch()` does not reject on HTTP 404/500 responses', isCorrect: true },
          { textBn: 'কারণ `res.json()` শুধু `res.ok` না হলে কাজ করে', textEn: 'Because `res.json()` only runs on error responses', isCorrect: false },
          { textBn: 'ব্রাউজার অটোমেটিক `res.ok` ডিলিট করে দেয়', textEn: 'Browsers ignore status codes unless checked twice', isCorrect: false },
          { textBn: 'এতে ইন্টারনেট স্পিড বেড়ে যায়', textEn: 'It caches the JSON response automatically', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'use-ref',
    groupKey: 'react-state',
    sortOrder: 18,
    titleBn: 'React useRef হুক',
    titleEn: 'React useRef Hook',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`useRef\` হলো এমন একটি ছোট বাক্স (\`{ current: ... }\`), যা রেন্ডারের পর রেন্ডার তার মান মনে রাখে — **কিন্তু মান বদলালেও কম্পোনেন্ট রি-রেন্ডার হয় না!**

এর প্রধান দুটি বাস্তব ব্যবহার:
1. **DOM এলিমেন্টে সরাসরি অ্যাক্সেস** — যেমন বাটনে ক্লিক করলে ইনপুটে \`.focus()\` করা বা স্ক্রল করা।
2. **টাইমার ID বা আগের মান সংরক্ষণ** — যেটা UI-তে দেখাতে হয় না, তাই রি-রেন্ডারও দরকার নেই।

## \`useRef\` দিয়ে ইনপুট Focus করা

\`\`\`tsx
import { useRef } from 'react'

function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFocus() {
    inputRef.current?.focus()
  }

  return (
    <div>
      <input ref={inputRef} placeholder="এখানে কার্সর আসবে..." />
      <button onClick={handleFocus}>ইনপুটে ফোকাস করো</button>
    </div>
  )
}
\`\`\`

## \`useState\` বনাম \`useRef\`

| বিষয় | \`useState\` | \`useRef\` |
| --- | --- | --- |
| মান বদলালে রি-রেন্ডার হয়? | হ্যাঁ ✅ | না ❌ |
| UI-তে দেখানোর ডাটা | এখানে রাখো | এখানে নয় |
| DOM নোড / Timer ID | এখানে নয় | এখানে রাখো ✅ |

## TryIt: লাইভ \`focus()\` ও রি-রেন্ডার ছাড়াই কাউন্টার

নিচের বাটনে ক্লিক করে ইনপুটে ফোকাস দাও এবং দেখো কীভাবে \`ref.current\` মান জমিয়ে রাখে:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <input id="box" placeholder="বাটন চেপে এখানে ফোকাস আনো" style="padding:6px;border:1px solid #94a3b8;border-radius:6px" />
  <button id="btn" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:6px">ফোকাস করো</button>
  <p id="note" style="margin:8px 0 0;font-size:13px;color:#475569">ফোকাস ক্লিক: 0</p>
</div>
<script>
  const clickRef = { current: 0 };
  const box = document.getElementById('box');
  const note = document.getElementById('note');
  document.getElementById('btn').addEventListener('click', () => {
    clickRef.current += 1;
    box.focus();
    note.textContent = 'ফোকাস ক্লিক (ref.current): ' + clickRef.current;
  });
</script>
\`\`\`

[[warn]]
রেন্ডার চলাকালীন JSX-এ \`ref.current\` পড়ে UI দেখাবে না! \`ref.current\` বদলালে React স্ক্রিন আপডেট করে না — স্ক্রিনে দেখাতে হলে **\`useState\`** ব্যবহার করো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**\`useRef\`** gives you a persistent mutable box — \`{ current: initialValue }\` — that survives across renders **without triggering a re-render** when \`.current\` changes.

You will reach for \`useRef\` for two everyday jobs:
1. **Talking directly to a DOM node** (calling \`.focus()\`, scrolling a container, measuring width).
2. **Storing non-visual values** like interval IDs or previous values that should never repaint the screen.

## Focusing an Input with \`useRef\`

\`\`\`tsx
import { useRef } from 'react'

function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFocus() {
    inputRef.current?.focus()
  }

  return (
    <div>
      <input ref={inputRef} placeholder="Focus lands here..." />
      <button onClick={handleFocus}>Focus input</button>
    </div>
  )
}
\`\`\`

## \`useState\` vs \`useRef\`

| Question | \`useState\` | \`useRef\` |
| --- | --- | --- |
| Triggers re-render on change? | Yes ✅ | No ❌ |
| Best for data shown in JSX? | Yes | No |
| Best for DOM nodes / timer IDs? | No | Yes ✅ |

## Try Focusing a DOM Node Live

Click the button to focus the input and track silent clicks inside a ref-like object:

\`\`\`html
<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px">
  <input id="box" placeholder="Click button to focus me" style="padding:6px;border:1px solid #94a3b8;border-radius:6px" />
  <button id="btn" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-left:6px">Focus</button>
  <p id="note" style="margin:8px 0 0;font-size:13px;color:#475569">Focus clicks: 0</p>
</div>
<script>
  const clickRef = { current: 0 };
  const box = document.getElementById('box');
  const note = document.getElementById('note');
  document.getElementById('btn').addEventListener('click', () => {
    clickRef.current += 1;
    box.focus();
    note.textContent = 'Focus clicks (ref.current): ' + clickRef.current;
  });
</script>
\`\`\`

[[warn]]
Avoid reading or writing \`ref.current\` for values displayed inside JSX. Because mutations never schedule a re-render, the UI goes stale — use **\`useState\`** for anything visual.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`ref.current` এর মান বদলালে React-এ কী ঘটে?',
        questionEn: 'What happens in React when you mutate `ref.current`?',
        explanationBn: '`useRef` এর মান বদলালে সেটি রেন্ডারের মধ্যে সংরক্ষিত থাকে, কিন্তু React কোনো নতুন রি-রেন্ডার চালায় না।',
        explanationEn: 'The new value persists across renders, and React does NOT trigger a re-render.',
        options: [
          { textBn: 'মান সংরক্ষিত থাকে, কিন্তু কোনো রি-রেন্ডার হয় না', textEn: 'The value persists, and no re-render is triggered', isCorrect: true },
          { textBn: 'পুরো অ্যাপ সাথে সাথে রি-রেন্ডার হয়', textEn: 'The entire app immediately re-renders', isCorrect: false },
          { textBn: 'পেজ রিলোড হয়ে যায়', textEn: 'The browser reloads the page', isCorrect: false },
          { textBn: 'React একটি রানটাইম এরর ছুড়ে দেয়', textEn: 'React throws an immutability error', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন কাজের জন্য `useRef` সবচেয়ে উপযুক্ত?',
        questionEn: 'Which task is the best fit for `useRef`?',
        explanationBn: 'DOM এলিমেন্টে `.focus()` বা `.scrollIntoView()` কল করতে এবং টাইমার ID ধরে রাখতে `useRef` সেরা।',
        explanationEn: 'Imperative DOM calls like `.focus()` and storing mutable handles like timer IDs belong in `useRef`.',
        options: [
          { textBn: 'ইনপুট এলিমেন্টে `.focus()` করা বা `setInterval` ID সংরক্ষণ করা', textEn: 'Calling `.focus()` on an input or storing a timer ID', isCorrect: true },
          { textBn: 'কার্টের মোট প্রাইস স্ক্রিনে লাইভ দেখানো', textEn: 'Displaying a live shopping cart total on screen', isCorrect: false },
          { textBn: 'ড্রপডাউন মেনু খোলা/বন্ধ অবস্থা নিয়ন্ত্রণ করা', textEn: 'Toggling whether a dropdown menu is visible', isCorrect: false },
          { textBn: 'সার্ভার থেকে ইউজার তালিকা আনা', textEn: 'Fetching a user list from an API', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'use-context',
    groupKey: 'react-state',
    sortOrder: 19,
    titleBn: 'React useContext (Prop Drilling সমাধান)',
    titleEn: 'React useContext Hook',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার \`theme\` (light/dark) বা লগইন করা \`user\` ডাটা \`App\`-এ আছে, কিন্তু দরকার ৫ লেভেল নিচের \`Avatar\` কম্পোনেন্টে। মাঝখানের ৪টা কম্পোনেন্টের নিজের কোনো কাজ নেই, তবু শুধু পার করে দেওয়ার জন্য \`props\` বয়ে নিয়ে বেড়াতে হচ্ছে — এই ঝামেলাকেই বলে **Prop Drilling**।

**\`useContext\`** একটা ব্রডকাস্ট রেডিওর মতো: উপরে **Provider** দিয়ে ডাটা পাঠাও, আর যত নিচেই থাকুক যেকোনো চাইল্ড সরাসরি **\`useContext\`** দিয়ে তা ধরে নেবে!

## ৩ ধাপে Context তৈরি ও ব্যবহার

1. **\`createContext\`** দিয়ে কনটেক্সট বানাও।
2. প্যারেন্টে **\`<ThemeContext.Provider value={...}>\`** দিয়ে মুড়ে দাও (React 19-এ সরাসরি \`<ThemeContext value={...}>\`-ও চলে!)।
3. যেকোনো চাইল্ডে **\`useContext(ThemeContext)\`** কল করো।

\`\`\`tsx
import { createContext, useContext, useState } from 'react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<Theme>('light')

function AvatarBadge() {
  const theme = useContext(ThemeContext)
  return <span className={\`badge-\${theme}\`}>থিম: {theme}</span>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('light')
  return (
    <ThemeContext value={theme}>
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
        থিম বদলাও
      </button>
      <AvatarBadge />
    </ThemeContext>
  )
}
\`\`\`

## TryIt: সরাসরি গ্লোবাল Theme ব্রডকাস্ট

নিচের বাটনে ক্লিক করে দেখো — মাঝখানের লেয়ারগুলোতে প্রপ না পাঠিয়েই গভীর চাইল্ড কার্ড থিম বদলে নিচ্ছে:

\`\`\`html
<div id="provider" style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a">
  <button id="swap" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">থিম বদলাও</button>
  <div style="margin-top:10px;padding:10px;border:1px dashed #94a3b8;border-radius:8px">
    <small>মাঝখানের লেআউট (কোনো theme প্রপ নেই)</small>
    <div id="deepChild" style="margin-top:6px;padding:8px;border-radius:6px;background:#e2e8f0">
      গভীর চাইল্ড — বর্তমান থিম: <strong>light</strong>
    </div>
  </div>
</div>
<script>
  let theme = 'light';
  const provider = document.getElementById('provider');
  const child = document.getElementById('deepChild');
  document.getElementById('swap').addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    provider.style.background = theme === 'dark' ? '#0f172a' : '#f8fafc';
    provider.style.color = theme === 'dark' ? '#f8fafc' : '#0f172a';
    child.style.background = theme === 'dark' ? '#1e293b' : '#e2e8f0';
    child.innerHTML = 'গভীর চাইল্ড — বর্তমান থিম: <strong>' + theme + '</strong>';
  });
</script>
\`\`\`

[[tip]]
সব state-ই Context-এ ঢুকিয়ে ফেলো না! **Theme, Language, Auth User**-এর মতো সত্যিই গ্লোবাল ডাটার জন্য Context অসাধারণ; সাধারণ লোকাল ডাটার জন্য props-ই সবচেয়ে সহজ ও দ্রুত।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When a value like \`theme\` or the signed-in \`user\` lives at the top of your app and is needed five components deep, threading it through every middle layer that never uses it creates **prop drilling**.

**\`useContext\`** skips the middlemen. Wrap a subtree with a Context Provider, and any descendant below can read the value directly with \`useContext\`.

## Three Steps to Context

\`\`\`tsx
import { createContext, useContext, useState } from 'react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<Theme>('light')

function AvatarBadge() {
  const theme = useContext(ThemeContext)
  return <span className={\`badge-\${theme}\`}>Theme: {theme}</span>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('light')
  return (
    <ThemeContext value={theme}>
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
        Toggle theme
      </button>
      <AvatarBadge />
    </ThemeContext>
  )
}
\`\`\`

*(React 19 lets you render \`<ThemeContext value={theme}>\` directly; older code uses \`<ThemeContext.Provider value={theme}>\`.)*

## Try Deep Context Updates Live

Click Toggle below — notice how the outer value updates the deeply nested card straight away:

\`\`\`html
<div id="provider" style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a">
  <button id="swap" style="padding:6px 12px;background:#0891b2;color:#fff;border:none;border-radius:6px;cursor:pointer">Toggle Theme</button>
  <div style="margin-top:10px;padding:10px;border:1px dashed #94a3b8;border-radius:8px">
    <small>Middle layout (no theme prop passed)</small>
    <div id="deepChild" style="margin-top:6px;padding:8px;border-radius:6px;background:#e2e8f0">
      Deep child — active theme: <strong>light</strong>
    </div>
  </div>
</div>
<script>
  let theme = 'light';
  const provider = document.getElementById('provider');
  const child = document.getElementById('deepChild');
  document.getElementById('swap').addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    provider.style.background = theme === 'dark' ? '#0f172a' : '#f8fafc';
    provider.style.color = theme === 'dark' ? '#f8fafc' : '#0f172a';
    child.style.background = theme === 'dark' ? '#1e293b' : '#e2e8f0';
    child.innerHTML = 'Deep child — active theme: <strong>' + theme + '</strong>';
  });
</script>
\`\`\`

[[tip]]
Save Context for genuinely shared app-wide state like **theme, locale, and authenticated user**. For passing data one or two levels down, plain props stay simpler and easier to trace.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React-এ `useContext` মূলত কোন সমস্যা সমাধান করে?',
        questionEn: 'What problem does `useContext` primarily solve in React?',
        explanationBn: 'মাঝখানের অপ্রয়োজনীয় কম্পোনেন্টগুলোর মধ্য দিয়ে বারবার props পাস করার ঝামেলা (prop drilling) দূর করতে `useContext` ব্যবহৃত হয়।',
        explanationEn: '`useContext` eliminates prop drilling by letting deeply nested components read shared values directly.',
        options: [
          { textBn: 'Prop drilling (অনেক লেয়ার নিচে props বয়ে নেওয়ার ঝামেলা)', textEn: 'Prop drilling across many intermediate components', isCorrect: true },
          { textBn: 'CSS অ্যানিমেশন ধীরগতি হওয়া', textEn: 'Slow CSS keyframe animations', isCorrect: false },
          { textBn: 'ফর্মের ভ্যালিডেশন স্বয়ংক্রিয় করা', textEn: 'Automatic HTML email validation', isCorrect: false },
          { textBn: 'টাইপস্ক্রিপ্ট ফাইল কম্পাইল করা', textEn: 'Compiling `.tsx` files into JavaScript', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ধরনের ডাটা Context-এ রাখা সবচেয়ে যুক্তিসংগত?',
        questionEn: 'Which type of state is the strongest candidate for React Context?',
        explanationBn: 'Theme, ভাষা বা লগইন করা ইউজারের মতো অ্যাপজুড়ে ব্যবহৃত ডাটা Context-এ রাখলে সবচেয়ে ভালো ফল পাওয়া যায়।',
        explanationEn: 'Cross-cutting, low-frequency app state like theme, language, or auth user fits Context best.',
        options: [
          { textBn: 'Theme, ভাষা (Locale), বা লগইন করা ইউজার তথ্য', textEn: 'Theme, locale, or authenticated user info', isCorrect: true },
          { textBn: 'একটি সার্চ বক্সে টাইপ করা প্রতিটি অক্ষর যা শুধু এক কম্পোনেন্টে লাগে', textEn: 'Every keystroke inside one isolated input box', isCorrect: false },
          { textBn: 'একটি অস্থায়ী `hover` বুলিয়ান', textEn: 'A temporary hover boolean inside a button', isCorrect: false },
          { textBn: 'একটি `setInterval` এর টাইমার ID', textEn: 'A `setInterval` handle ID', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'use-reducer',
    groupKey: 'react-state',
    sortOrder: 20,
    titleBn: 'React useReducer হুক',
    titleEn: 'React useReducer Hook',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `যখন একটি কম্পোনেন্টে অনেকগুলো সম্পর্কিত state একসাথে থাকে (যেমন Todo অ্যাপ: \`add\`, \`toggle\`, \`delete\`, \`clearCompleted\`), তখন ১০টা আলাদা \`useState\` ছড়িয়ে না রেখে সব আপডেট লজিক এক জায়গায় **reducer ফাংশনে** গুছিয়ে রাখাই হলো **\`useReducer\`**।

ব্যাংকের খাতার মতো ভাবো — তুমি সরাসরি ব্যালেন্স বদলাও না, বরং একটা **action স্লিপ** (\`{ type: 'deposit', amount: 500 }\`) দাও, আর reducer নিয়ম মেনে নতুন ব্যালেন্স হিসাব করে দেয়।

## TypeScript সহ পরিষ্কার \`useReducer\`

\`\`\`tsx
import { useReducer } from 'react'

type State = { count: number }
type Action =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'add'; by: number }
  | { type: 'reset' }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'add':
      return { count: state.count + action.by }
    case 'reset':
      return { count: 0 }
  }
}

export function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })
  return (
    <div>
      <p>সংখ্যা: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+১</button>
      <button onClick={() => dispatch({ type: 'add', by: 5 })}>+৫</button>
      <button onClick={() => dispatch({ type: 'reset' })}>রিসেট</button>
    </div>
  )
}
\`\`\`

## TryIt: Pure Reducer ফাংশন টেস্ট করো

নিচের TryIt-এ একাধিক action পাঠিয়ে দেখো কীভাবে \`reducer\` নতুন state রিটার্ন করে:

\`\`\`js
function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, action.item];
    case 'remove':
      return state.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

let cart = [];
cart = cartReducer(cart, { type: 'add', item: { id: 1, name: 'কিবোর্ড' } });
cart = cartReducer(cart, { type: 'add', item: { id: 2, name: 'মাউস' } });
console.log('যোগের পর:', cart);
cart = cartReducer(cart, { type: 'remove', id: 1 });
console.log('রিমুভের পর:', cart);
\`\`\`

[[tip]]
Reducer ফাংশনটি সবসময় **pure (নির্ভেজাল)** রাখো — ভেতরে \`fetch()\` করবে না, আর \`state\` সরাসরি মিউটেট করবে না। এতে reducer টেস্ট করা এবং বাগ খোঁজা পানির মতো সহজ হয়!
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When a component manages several related updates — like a todo list handling \`add\`, \`toggle\`, \`delete\`, and \`clear\` — scattering setter logic across event handlers gets noisy fast. **\`useReducer\`** collects every transition into one predictable **reducer function**.

Instead of describing *how* to mutate state inside each button, buttons simply \`dispatch\` an **action object** like \`{ type: 'add', by: 5 }\`.

## Strongly Typed \`useReducer\`

\`\`\`tsx
import { useReducer } from 'react'

type State = { count: number }
type Action =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'add'; by: number }
  | { type: 'reset' }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'add':
      return { count: state.count + action.by }
    case 'reset':
      return { count: 0 }
  }
}

export function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
      <button onClick={() => dispatch({ type: 'add', by: 5 })}>+5</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  )
}
\`\`\`

## Try a Pure Cart Reducer Live

Dispatch a few actions in plain JavaScript to see how clean immutable transitions look:

\`\`\`js
function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, action.item];
    case 'remove':
      return state.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

let cart = [];
cart = cartReducer(cart, { type: 'add', item: { id: 1, name: 'Keyboard' } });
cart = cartReducer(cart, { type: 'add', item: { id: 2, name: 'Mouse' } });
console.log('After adds:', cart);
cart = cartReducer(cart, { type: 'remove', id: 1 });
console.log('After remove:', cart);
\`\`\`

[[tip]]
Keep reducers **pure**: no API calls, no timers, and no direct mutations. Given the same \`(state, action)\`, a reducer must always return the same next state — which makes it effortless to unit-test.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`useReducer(reducer, initialState)` কল করলে এটি কী কী রিটার্ন করে?',
        questionEn: 'What does `useReducer(reducer, initialState)` return?',
        explanationBn: '`useReducer` একটি ২-উপাদানের টাপল রিটার্ন করে: `[বর্তমান state, dispatch ফাংশন]`।',
        explanationEn: '`useReducer` returns a pair containing the current `state` and the `dispatch` function.',
        options: [
          { textBn: '`[state, dispatch]`', textEn: '`[state, dispatch]`', isCorrect: true },
          { textBn: '`[state, setState]`', textEn: '`[state, setState]`', isCorrect: false },
          { textBn: '`[action, reducer]`', textEn: '`[action, reducer]`', isCorrect: false },
          { textBn: '`{ data, loading, error }`', textEn: '`{ data, loading, error }`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `reducer` ফাংশনের গুরুত্বপূর্ণ নিয়ম কোনটি?',
        questionEn: 'Which rule must every React reducer function follow?',
        explanationBn: 'Reducer সবসময় একটি pure ফাংশন হতে হবে — সরাসরি `state` মিউটেট বা API কল না করে সবসময় একটি নতুন state অবজেক্ট/অ্যারে রিটার্ন করতে হবে।',
        explanationEn: 'Reducers must stay pure and return a brand-new state value without mutating inputs or firing side effects.',
        options: [
          { textBn: 'এটি pure থাকবে এবং নতুন state রিটার্ন করবে (side effect ছাড়া)', textEn: 'It must stay pure and return a new state without side effects', isCorrect: true },
          { textBn: 'ভেতরে `fetch()` কল করে ডাটাবেসে সেভ করতে হবে', textEn: 'It should run `fetch()` calls directly inside `switch`', isCorrect: false },
          { textBn: 'সরাসরি `state.items.push(...)` করে `state` রিটার্ন করতে হবে', textEn: 'It should mutate `state` in place for speed', isCorrect: false },
          { textBn: 'অ্যাকশনের নাম সবসময় সংখ্যা হতে হবে', textEn: 'Action types must always be numeric codes', isCorrect: false },
        ],
      },
    ],
  },
]
