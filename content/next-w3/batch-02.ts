import type { NextChapterDef } from './types'

export const NEXT_BATCH_02: NextChapterDef[] = [
  {
    slug: 'server-components',
    groupKey: 'next-rendering',
    sortOrder: 6,
    titleBn: 'React Server Components',
    titleEn: 'React Server Components',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `App Router-এ প্রতিটি কম্পোনেন্ট ডিফল্টভাবে **React Server Component (RSC)**! এর মানে কম্পোনেন্টটি ব্রাউজারে নয়, সরাসরি সার্ভারে রান হয় — ফলে ডাটাবেস কুয়েরি, ফাইল রিড বা গোপন API key নিরাপদে ব্যবহার করা যায় এবং ব্রাউজারে কোনো বাড়তি JS বান্ডেল পাঠাতে হয় না।

## সরাসরি সার্ভারে \`async\` ডেটা লোড

\`\`\`text
// app/users/page.tsx (Server Component)
import { prisma } from '@/lib/prisma'

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    select: { id: true, name: true },
  })
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}
\`\`\`

[[important]]
Server Component-এ \`useState\`, \`useEffect\`, \`onClick\` বা \`window\` ব্যবহার করা যায় না। শুধু HTML আউটপুট তৈরি করতে বা সরাসরি ডেটা আনতে Server Component ব্যবহার করবে!
[[/important]]

## TryIt: Server বনাম Client ক্ষমতা যাচাই

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; margin: 0 5px 6px 0; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; font-weight: 800; }
  pre { margin: 6px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button id="b-db" class="on" onclick="chk('db')">prisma.user.findMany()</button>
<button id="b-secret" onclick="chk('secret')">process.env.API_SECRET</button>
<button id="b-state" onclick="chk('state')">useState / onClick</button>
<button id="b-win" onclick="chk('win')">window.localStorage</button>
<pre id="out"></pre>

<script>
  const map = {
    db: 'Server Component: YES (direct DB access)\\nClient Component: NO (use API or Server Action)',
    secret: 'Server Component: YES (never leaked to browser)\\nClient Component: NO (only NEXT_PUBLIC_* allowed)',
    state: 'Server Component: NO (static render only)\\nClient Component: YES ("use client" required)',
    win: 'Server Component: NO (window is undefined)\\nClient Component: YES (browser environment)',
  };
  function chk(k) {
    ['db', 'secret', 'state', 'win'].forEach((id) => {
      document.getElementById('b-' + id).className = id === k ? 'on' : '';
    });
    document.getElementById('out').textContent = map[k];
  }
  chk('db');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Inside the App Router, components default to **React Server Components (RSC)**. They execute exclusively on the server—letting you query databases, read files, and access server secrets directly while shipping zero component JavaScript to the browser.

## Querying Data Directly in an \`async\` Page

\`\`\`text
// app/users/page.tsx (Server Component)
import { prisma } from '@/lib/prisma'

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    select: { id: true, name: true },
  })
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}
\`\`\`

[[important]]
Server Components cannot use React state hooks (\`useState\`, \`useEffect\`), event handlers (\`onClick\`), or browser globals like \`window\`. Reach for them when fetching data, rendering layouts, and handling secret logic.
[[/important]]

## Try It: Server vs Client Capability Checker

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; margin: 0 5px 6px 0; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; font-weight: 800; }
  pre { margin: 6px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button id="b-db" class="on" onclick="chk('db')">prisma.user.findMany()</button>
<button id="b-secret" onclick="chk('secret')">process.env.API_SECRET</button>
<button id="b-state" onclick="chk('state')">useState / onClick</button>
<button id="b-win" onclick="chk('win')">window.localStorage</button>
<pre id="out"></pre>

<script>
  const map = {
    db: 'Server Component: YES (direct DB access)\\nClient Component: NO (use API or Server Action)',
    secret: 'Server Component: YES (never leaked to browser)\\nClient Component: NO (only NEXT_PUBLIC_* allowed)',
    state: 'Server Component: NO (static render only)\\nClient Component: YES ("use client" required)',
    win: 'Server Component: NO (window is undefined)\\nClient Component: YES (browser environment)',
  };
  function chk(k) {
    ['db', 'secret', 'state', 'win'].forEach((id) => {
      document.getElementById('b-' + id).className = id === k ? 'on' : '';
    });
    document.getElementById('out').textContent = map[k];
  }
  chk('db');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'React Server Component-এ নিচের কোন কাজটি সরাসরি নিরাপদে করা যায়?',
        questionEn: 'Which operation can safely run directly inside a React Server Component?',
        explanationBn: 'Server Component কেবল সার্ভারে চলে — তাই সরাসরি ডাটাবেস কুয়েরি ও প্রাইভেট env ভেরিয়েবল পড়া নিরাপদ।',
        explanationEn: 'Server Components run only on the server, so querying a database or reading secret env vars never exposes them to clients.',
        options: [
          { textBn: 'সরাসরি ডাটাবেস কুয়েরি ও `process.env.SECRET` পড়া', textEn: 'Querying a database or reading `process.env.SECRET`', isCorrect: true },
          { textBn: '`useState()` দিয়ে কাউন্টার বানানো', textEn: 'Calling `useState()` for a live counter', isCorrect: false },
          { textBn: '`window.localStorage.setItem()` কল করা', textEn: 'Reading `window.localStorage`', isCorrect: false },
          { textBn: '`onClick` হ্যান্ডলার অ্যাট্যাচ করা', textEn: 'Attaching `onClick` event handlers', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো বড় মার্কডাউন পার্সার লাইব্রেরি শুধু Server Component-এ ইমপোর্ট করলে ব্রাউজারের JS বান্ডেলের কী হয়?',
        questionEn: 'If a heavy parser library is imported solely inside a Server Component, what happens to the client JS bundle?',
        explanationBn: 'Server Component-এর ডিপেন্ডেন্সিগুলো ব্রাউজারে পাঠানো হয় না, তাই ক্লায়েন্ট বান্ডেল সাইজ বাড়ে না।',
        explanationEn: 'Dependencies used only by Server Components stay on the server and add zero bytes to client bundles.',
        options: [
          { textBn: 'ক্লায়েন্ট বান্ডেলে ০ বাইট যোগ হয়', textEn: 'It adds zero bytes to the client bundle', isCorrect: true },
          { textBn: 'ক্লায়েন্ট বান্ডেল দ্বিগুণ হয়ে যায়', textEn: 'It doubles the browser bundle size', isCorrect: false },
          { textBn: 'Next.js বিল্ড বন্ধ করে দেয়', textEn: 'The Next.js build fails automatically', isCorrect: false },
          { textBn: 'এটি CSS ফাইলে রূপান্তরিত হয়', textEn: 'It compiles into CSS instead', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'client-components',
    groupKey: 'next-rendering',
    sortOrder: 7,
    titleBn: "`'use client'` & Composition",
    titleEn: "`'use client'` & Composition",
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাটন ক্লিক, ফর্ম ইনপুট, মডাল বা \`useState\` লাগলেই ফাইলের একদম প্রথম লাইনে **\`'use client'\`** বসাবে। কিন্তু পুরো পেজকে Client Component বানানো ভুল — শুধু ইন্টারঅ্যাক্টিভ **পাতা (leaf)** অংশটুকুকে আলাদা Client Component-এ রাখো!

## Composition প্যাটার্ন (Server-এর ভেতরে Client)

\`\`\`text
// components/LikeButton.tsx
'use client'
import { useState } from 'react'

export function LikeButton({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial)
  return <button onClick={() => setLikes((n) => n + 1)}>Likes: {likes}</button>
}
\`\`\`

\`\`\`text
// app/posts/[slug]/page.tsx (Server Component!)
import { LikeButton } from '@/components/LikeButton'

export default async function PostPage() {
  const post = { title: 'App Router Guide', likes: 12 }
  return (
    <article>
      <h2>{post.title}</h2>
      <LikeButton initial={post.likes} />
    </article>
  )
}
\`\`\`

[[tip]]
Client Component-এর ভেতরে সরাসরি Server Component ইমপোর্ট করা যায় না — কিন্তু Server Component থেকে Client Component-এ **\`children\`** হিসেবে Server Component পাস করা যায়!
[[/tip]]

## TryIt: ইন্টারঅ্যাক্টিভ Leaf LikeButton প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 12px; }
  .tag { font-size: 10px; color: #38bdf8; margin-bottom: 6px; }
  button { margin-top: 8px; border: none; border-radius: 6px; padding: 6px 12px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
</style>

<div class="card">
  <div class="tag">Server Component shell (0 KB JS)</div>
  <div><strong>Article:</strong> Keep 'use client' boundaries small!</div>
  <button id="btn" onclick="like()">Likes: 12 ('use client' leaf)</button>
</div>

<script>
  let count = 12;
  function like() {
    count++;
    document.getElementById('btn').textContent = 'Likes: ' + count + " ('use client' leaf)";
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Add **\`'use client'\`** at the top of a file only when you need interactivity—state hooks, event handlers, or browser APIs. Instead of turning an entire page into a Client Component, push the boundary down to the smallest interactive **leaf** components.

## Keeping Pages Server-First

\`\`\`text
// components/LikeButton.tsx
'use client'
import { useState } from 'react'

export function LikeButton({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial)
  return <button onClick={() => setLikes((n) => n + 1)}>Likes: {likes}</button>
}
\`\`\`

\`\`\`text
// app/posts/[slug]/page.tsx (stays a Server Component)
import { LikeButton } from '@/components/LikeButton'

export default async function PostPage() {
  const post = { title: 'App Router Guide', likes: 12 }
  return (
    <article>
      <h2>{post.title}</h2>
      <LikeButton initial={post.likes} />
    </article>
  )
}
\`\`\`

[[tip]]
A Client Component cannot directly import a Server Component, **but** a Server Component can pass another Server Component into a Client wrapper through the \`children\` prop!
[[/tip]]

## Try It: Server Shell + Client Leaf Demo

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 12px; }
  .tag { font-size: 10px; color: #38bdf8; margin-bottom: 6px; }
  button { margin-top: 8px; border: none; border-radius: 6px; padding: 6px 12px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
</style>

<div class="card">
  <div class="tag">Server Component shell (0 KB JS)</div>
  <div><strong>Article:</strong> Keep 'use client' boundaries small!</div>
  <button id="btn" onclick="like()">Likes: 12 ('use client' leaf)</button>
</div>

<script>
  let count = 12;
  function like() {
    count++;
    document.getElementById('btn').textContent = 'Likes: ' + count + " ('use client' leaf)";
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি Client Component মডাল বা সাইডবারের ভেতরে Server Component কনটেন্ট দেখানোর সঠিক প্যাটার্ন কোনটি?',
        questionEn: 'How can you display a Server Component inside a Client Component wrapper like a modal or drawer?',
        explanationBn: 'Server Component প্যারেন্ট থেকে `children` প্রপ হিসেবে Client Component-এর ভেতরে পাস করে দিলে সেটি সার্ভারেই রেন্ডার থাকে।',
        explanationEn: 'Pass the Server Component into the Client wrapper via the `children` prop from a Server parent.',
        options: [
          { textBn: 'Server প্যারেন্ট থেকে `children` প্রপ হিসেবে পাস করা', textEn: 'Pass it via `children` from a Server parent', isCorrect: true },
          { textBn: 'Client Component-এর ভেতরে `prisma` ইমপোর্ট করা', textEn: 'Import `prisma` inside the Client Component', isCorrect: false },
          { textBn: 'পুরো অ্যাপে `use client` বসানো', textEn: 'Mark `app/layout.tsx` with `use client`', isCorrect: false },
          { textBn: 'Server Component-এ `useEffect` ব্যবহার করা', textEn: 'Wrap it in `useEffect`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Server Component থেকে Client Component-এ কোন ধরনের prop পাঠানো যায় না?',
        questionEn: 'Which value CANNOT be passed as a prop from a Server Component to a Client Component?',
        explanationBn: 'Props নেটওয়ার্কে serialize হয়ে যায় — তাই সাধারণ ফাংশন (Server Action ছাড়া) বা ক্লাস ইনস্ট্যান্স পাঠানো যায় না।',
        explanationEn: 'Props must be serializable across the server-client boundary, so plain functions (non-Server Actions) cannot be passed.',
        options: [
          { textBn: 'সাধারণ JavaScript ফাংশন বা ক্লাস ইনস্ট্যান্স (serialize করা যায় না)', textEn: 'Non-serializable plain functions or class instances', isCorrect: true },
          { textBn: 'সাধারণ স্ট্রিং ও সংখ্যা', textEn: 'Strings and numbers', isCorrect: false },
          { textBn: 'JSON-safe অবজেক্ট', textEn: 'Plain JSON-safe objects', isCorrect: false },
          { textBn: 'বুলিয়ান মান (`true`/`false`)', textEn: 'Boolean values', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'loading-errors',
    groupKey: 'next-rendering',
    sortOrder: 8,
    titleBn: 'Loading UI, Suspense & `error.tsx`',
    titleEn: 'Loading UI, Suspense & `error.tsx`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সার্ভার থেকে ডেটা আসতে সময় লাগলে ইউজার যেন সাদা স্ক্রিন না দেখে, আর কোনো API ফেইল করলে যেন পুরো সাইট ক্র্যাশ না করে — Next.js-এ এর জন্য বিল্ট-ইন **\`loading.tsx\`**, **\`<Suspense>\`** এবং **\`error.tsx\`** আছে!

## \`loading.tsx\` ও গ্র্যানুলার \`<Suspense>\`

\`\`\`text
// app/dashboard/loading.tsx
export default function Loading() {
  return <p className="animate-pulse">Loading dashboard...</p>
}
\`\`\`

\`\`\`text
// app/dashboard/page.tsx
import { Suspense } from 'react'
import { StatsCard } from '@/components/StatsCard'

export default function DashboardPage() {
  return (
    <Suspense fallback={<p>Loading stats...</p>}>
      <StatsCard />
    </Suspense>
  )
}
\`\`\`

## \`error.tsx\` (Error Boundary)

\`\`\`text
// app/dashboard/error.tsx — অবশ্যই 'use client'!
'use client'

export default function DashboardError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div>
      <p>Something went wrong: {error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}
\`\`\`

[[important]]
\`error.tsx\` ফাইলটি **অবশ্যই \`'use client'\`** হতে হবে — কারণ React Error Boundary এবং \`reset()\` রিকভার বাটন ক্লায়েন্ট সাইডে চলে!
[[/important]]

## TryIt: Loading → Success / Error স্টেট সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.err { background: #ef4444; color: #fff; }
  #box { margin-top: 10px; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #bae6fd; }
</style>

<button onclick="sim(false)">Load Data</button>
<button class="err" onclick="sim(true)">Simulate Error</button>
<div id="box">Idle — click a button</div>

<script>
  function sim(fail) {
    const box = document.getElementById('box');
    box.style.color = '#fcd34d';
    box.textContent = 'loading.tsx / <Suspense fallback> showing skeleton...';
    setTimeout(() => {
      if (fail) {
        box.style.color = '#fca5a5';
        box.innerHTML = 'error.tsx caught failure! <button onclick="sim(false)">reset()</button>';
      } else {
        box.style.color = '#86efac';
        box.textContent = 'Loaded! { revenue: "$4,200", users: 318 }';
      }
    }, 650);
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Instead of showing blank screens while data resolves—or crashing an entire app when one request throws—the App Router provides segment-level **\`loading.tsx\`**, React **\`<Suspense>\`**, and **\`error.tsx\`** boundaries out of the box.

## Segment Loading & Granular \`<Suspense>\`

\`\`\`text
// app/dashboard/loading.tsx
export default function Loading() {
  return <p className="animate-pulse">Loading dashboard...</p>
}
\`\`\`

\`\`\`text
// app/dashboard/page.tsx
import { Suspense } from 'react'
import { StatsCard } from '@/components/StatsCard'

export default function DashboardPage() {
  return (
    <Suspense fallback={<p>Loading stats...</p>}>
      <StatsCard />
    </Suspense>
  )
}
\`\`\`

## Recovering with \`error.tsx\`

\`\`\`text
// app/dashboard/error.tsx — must be a Client Component
'use client'

export default function DashboardError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div>
      <p>Something went wrong: {error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}
\`\`\`

[[important]]
Every \`error.tsx\` file **must begin with \`'use client'\`** because React Error Boundaries and interactive \`reset()\` retry buttons run on the client.
[[/important]]

## Try It: Loading → Success / Error Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.err { background: #ef4444; color: #fff; }
  #box { margin-top: 10px; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #bae6fd; }
</style>

<button onclick="sim(false)">Load Data</button>
<button class="err" onclick="sim(true)">Simulate Error</button>
<div id="box">Idle — click a button</div>

<script>
  function sim(fail) {
    const box = document.getElementById('box');
    box.style.color = '#fcd34d';
    box.textContent = 'loading.tsx / <Suspense fallback> showing skeleton...';
    setTimeout(() => {
      if (fail) {
        box.style.color = '#fca5a5';
        box.innerHTML = 'error.tsx caught failure! <button onclick="sim(false)">reset()</button>';
      } else {
        box.style.color = '#86efac';
        box.textContent = 'Loaded! { revenue: "$4,200", users: 318 }';
      }
    }, 650);
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js App Router-এ `error.tsx` ফাইলের প্রথম লাইনে কোন directive থাকা বাধ্যতামূলক?',
        questionEn: 'Which directive must appear at the top of every `error.tsx` file in the App Router?',
        explanationBn: 'Error Boundary ও রিট্রাই (`reset()`) বাটন ক্লায়েন্টে কাজ করে বলে `\'use client\'` বাধ্যতামূলক।',
        explanationEn: 'Error boundaries and the `reset()` recovery handler execute in the browser, so `\'use client\'` is required.',
        options: [
          { textBn: '`\'use client\'`', textEn: '`\'use client\'`', isCorrect: true },
          { textBn: '`\'use server\'`', textEn: '`\'use server\'`', isCorrect: false },
          { textBn: '`\'use cache\'`', textEn: '`\'use cache\'`', isCorrect: false },
          { textBn: 'কোনো directive লাগে না', textEn: 'No directive is needed', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো `page.tsx`-এর পাশেই `loading.tsx` রাখলে Next.js অটোমেটিক সেটিকে কী দিয়ে র‍্যাপ করে?',
        questionEn: 'Under the hood, what React feature does `loading.tsx` automatically wrap a route segment in?',
        explanationBn: 'Next.js `loading.tsx`-কে `<Suspense fallback={<Loading />}>` হিসেবে ব্যবহার করে, যাতে পেজ লোড হওয়ার সময় সাথে সাথে স্কেলিটন দেখায়।',
        explanationEn: 'Next.js automatically wraps the sibling page inside a `<Suspense fallback={<Loading />}>` boundary.',
        options: [
          { textBn: 'React `<Suspense>` বাউন্ডারি', textEn: 'A React `<Suspense>` boundary', isCorrect: true },
          { textBn: 'একটি `setInterval` লুপ', textEn: 'A `setInterval` polling loop', isCorrect: false },
          { textBn: 'একটি `try/catch` সিনক্রোনাস ব্লক', textEn: 'A synchronous `try/catch` block', isCorrect: false },
          { textBn: 'একটি `window.onload` হ্যান্ডলার', textEn: 'A `window.onload` event handler', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'not-found-templates',
    groupKey: 'next-rendering',
    sortOrder: 9,
    titleBn: '`not-found.tsx`, Templates & Route Groups',
    titleEn: '`not-found.tsx`, Templates & Route Groups',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় অ্যাপে কিছু পেজে আলাদা লেআউট লাগে (যেমন \`/login\`-এ নেভবার নেই, কিন্তু \`/tutorials\`-এ আছে), অথচ URL-এ কোনো বাড়তি ফোল্ডারের নাম দেখাতে চাও না। এর জন্য **Route Groups** \`(group)\` ব্যবহার করা হয়! পাশাপাশি রেকর্ড না পেলে **\`notFound()\`** কল করে কাস্টম 404 UI দেখানো যায়।

## Route Groups (\`(marketing)\` / \`(admin)\`)

\`\`\`text
app/
  (marketing)/
    layout.tsx        // পাবলিক নেভবারসহ লেআউট
    page.tsx          // URL: "/"  (marketing নয়!)
    pricing/page.tsx  // URL: "/pricing"
  (admin)/
    layout.tsx        // অ্যাডমিন সাইডবারসহ লেআউট
    admin/page.tsx    // URL: "/admin"
\`\`\`

## \`notFound()\` ও \`not-found.tsx\`

\`\`\`text
// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound() // সাথে সাথে নিকটস্থ not-found.tsx দেখাবে!
  return <article>{post.title}</article>
}
\`\`\`

[[tip]]
\`layout.tsx\` নেভিগেশনে মাউন্ট অবস্থায় থাকে, কিন্তু **\`template.tsx\`** প্রতিটি নেভিগেশনে নতুন করে রিমাইন/মাউন্ট হয় — পেজ ট্রানজিশন অ্যানিমেশন বা ফ্রেশ ফর্ম স্টেট চাইলে \`template.tsx\` কাজে লাগে!
[[/tip]]

## TryIt: Route Group URL রিজলভার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 9px; margin: 0 5px 6px 0; cursor: pointer; }
  pre { margin: 6px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="go('app/(marketing)/page.tsx')">(marketing)/page.tsx</button>
<button onclick="go('app/(marketing)/pricing/page.tsx')">(marketing)/pricing/page.tsx</button>
<button onclick="go('app/(auth)/login/page.tsx')">(auth)/login/page.tsx</button>
<pre id="out">Click a grouped file path</pre>

<script>
  const outMap = {
    'app/(marketing)/page.tsx': 'Public URL: /  (parentheses omitted from URL!)',
    'app/(marketing)/pricing/page.tsx': 'Public URL: /pricing  (uses marketing layout)',
    'app/(auth)/login/page.tsx': 'Public URL: /login  (uses auth layout without navbar)',
  };
  function go(k) { document.getElementById('out').textContent = outMap[k]; }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Larger Next.js apps often need separate layouts for marketing pages, dashboards, and auth screens—without polluting public URLs. **Route groups** wrapped in parentheses solve that cleanly, while **\`notFound()\`** renders custom 404 UI whenever dynamic lookups miss.

## Route Groups Without Changing URLs

\`\`\`text
app/
  (marketing)/
    layout.tsx        // Public header & footer
    page.tsx          // URL: "/"  ("(marketing)" is omitted!)
    pricing/page.tsx  // URL: "/pricing"
  (admin)/
    layout.tsx        // Admin sidebar layout
    admin/page.tsx    // URL: "/admin"
\`\`\`

## Triggering \`not-found.tsx\` with \`notFound()\`

\`\`\`text
// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound() // renders nearest not-found.tsx with HTTP 404
  return <article>{post.title}</article>
}
\`\`\`

[[tip]]
Unlike \`layout.tsx\` (which stays mounted across route changes), **\`template.tsx\`** creates a fresh instance on every navigation—handy for page-enter animations or resetting local state.
[[/tip]]

## Try It: Route Group URL Resolver

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 9px; margin: 0 5px 6px 0; cursor: pointer; }
  pre { margin: 6px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="go('app/(marketing)/page.tsx')">(marketing)/page.tsx</button>
<button onclick="go('app/(marketing)/pricing/page.tsx')">(marketing)/pricing/page.tsx</button>
<button onclick="go('app/(auth)/login/page.tsx')">(auth)/login/page.tsx</button>
<pre id="out">Click a grouped file path</pre>

<script>
  const outMap = {
    'app/(marketing)/page.tsx': 'Public URL: /  (parentheses omitted from URL!)',
    'app/(marketing)/pricing/page.tsx': 'Public URL: /pricing  (uses marketing layout)',
    'app/(auth)/login/page.tsx': 'Public URL: /login  (uses auth layout without navbar)',
  };
  function go(k) { document.getElementById('out').textContent = outMap[k]; }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`app/(shop)/cart/page.tsx` ফাইলটির আসল ব্রাউজার URL কী হবে?',
        questionEn: 'What public URL corresponds to `app/(shop)/cart/page.tsx` in the App Router?',
        explanationBn: 'প্রথম বন্ধনীতে ঘেরা Route Group (`(shop)`) শুধু ফোল্ডার গোছানো ও আলাদা লেআউটের জন্য — URL-এ এটি যুক্ত হয় না।',
        explanationEn: 'Parenthesized route group segments like `(shop)` are excluded from the URL path.',
        options: [
          { textBn: '`/cart`', textEn: '`/cart`', isCorrect: true },
          { textBn: '`/(shop)/cart`', textEn: '`/(shop)/cart`', isCorrect: false },
          { textBn: '`/shop/cart`', textEn: '`/shop/cart`', isCorrect: false },
          { textBn: '`/group/cart`', textEn: '`/group/cart`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`layout.tsx` এবং `template.tsx`-এর মূল আচরণগত পার্থক্য কী?',
        questionEn: 'How does `template.tsx` behave differently from `layout.tsx` on route transitions?',
        explanationBn: '`layout.tsx` নেভিগেশনে স্টেটসহ মাউন্ট থাকে, আর `template.tsx` প্রতি নেভিগেশনে নতুন ইনস্ট্যান্স হিসেবে রিমাইন/রিমাউন্ট হয়।',
        explanationEn: '`layout.tsx` persists across navigations, whereas `template.tsx` mounts a fresh instance every time.',
        options: [
          { textBn: '`template.tsx` প্রতি নেভিগেশনে নতুন করে মাউন্ট হয়', textEn: '`template.tsx` remounts a fresh instance on each navigation', isCorrect: true },
          { textBn: '`template.tsx` শুধু API রাউটে চলে', textEn: '`template.tsx` only applies to API routes', isCorrect: false },
          { textBn: '`layout.tsx` প্রতিবার রিলোড হয়', textEn: '`layout.tsx` reloads the whole browser', isCorrect: false },
          { textBn: 'দুটির মধ্যে কোনো পার্থক্য নেই', textEn: 'They behave identically', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'data-fetching',
    groupKey: 'next-rendering',
    sortOrder: 10,
    titleBn: 'Async Data Fetching & Caching',
    titleEn: 'Async Data Fetching & Caching',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Server Component-এ \`useEffect\` ছাড়াই সরাসরি \`await fetch(...)\` দিয়ে ডেটা আনা যায়! আর একাধিক স্বাধীন API কল থাকলে একটা একটা করে অপেক্ষা না করে **\`Promise.all()\`** দিয়ে সমান্তরালে চালাবে — এতে পেজ লোডের সময় অর্ধেকে নেমে আসে।

## সমান্তরাল (Parallel) ফেচিং

\`\`\`text
// app/overview/page.tsx
export default async function OverviewPage() {
  const [usersRes, postsRes] = await Promise.all([
    fetch('https://api.example.com/users', { next: { revalidate: 60 } }),
    fetch('https://api.example.com/posts', { cache: 'no-store' }),
  ])

  if (!usersRes.ok || !postsRes.ok) {
    throw new Error('Failed to load overview data')
  }

  const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()])
  return <p>{users.length} users · {posts.length} posts</p>
}
\`\`\`

## তিনটি মূল ক্যাশিং মোড

- \`cache: 'no-store'\` → প্রতি রিকোয়েস্টে একদম তাজা ডেটা (লাইভ ড্যাশবোর্ড)
- \`next: { revalidate: 60 }\` → ৬০ সেকেন্ড পরপর ব্যাকগ্রাউন্ডে নতুন ডেটা (ISR)
- \`cache: 'force-cache'\` → বিল্ড/ক্যাশ থেকে স্থির ডেটা (ডকস, ব্লগ)

[[tip]]
Next.js-এ \`fetch()\` কল করার পর সবসময় \`if (!res.ok) throw new Error(...)\` চেক করবে — না হলে ৪0৪/৫০০ রেসপন্সকেও ভুলভাবে JSON হিসেবে পার্স করার চেষ্টা করবে।
[[/tip]]

## TryIt: Sequential বনাম Parallel Fetch টাইমিং

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="run('seq')">Sequential await</button>
<button class="alt" onclick="run('par')">Promise.all()</button>
<pre id="out">Compare two 300ms API fetches</pre>

<script>
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function run(mode) {
    const out = document.getElementById('out');
    out.textContent = 'Fetching...';
    const t0 = performance.now();
    if (mode === 'seq') {
      await wait(300);
      await wait(300);
    } else {
      await Promise.all([wait(300), wait(300)]);
    }
    const elapsed = Math.round(performance.now() - t0);
    out.textContent = mode === 'seq'
      ? 'Sequential done in ~' + elapsed + ' ms (waterfall!)'
      : 'Promise.all() done in ~' + elapsed + ' ms (parallel!)';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Server Components let you \`await fetch()\` right inside the render function—no \`useEffect\`, no loading-state boilerplate. Whenever two requests do not depend on each other, launch them concurrently with **\`Promise.all()\`** to avoid slow network waterfalls.

## Parallel Fetching & Per-Request Caching

\`\`\`text
// app/overview/page.tsx
export default async function OverviewPage() {
  const [usersRes, postsRes] = await Promise.all([
    fetch('https://api.example.com/users', { next: { revalidate: 60 } }),
    fetch('https://api.example.com/posts', { cache: 'no-store' }),
  ])

  if (!usersRes.ok || !postsRes.ok) {
    throw new Error('Failed to load overview data')
  }

  const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()])
  return <p>{users.length} users · {posts.length} posts</p>
}
\`\`\`

## Common \`fetch\` Caching Options

- \`cache: 'no-store'\` → fresh data on every request (live dashboards)
- \`next: { revalidate: 60 }\` → cached for 60 seconds, then refreshed (ISR)
- \`cache: 'force-cache'\` → serve from cache until revalidated (docs/marketing)

[[tip]]
Always guard \`if (!res.ok) throw new Error(...)\` before calling \`res.json()\`, letting \`error.tsx\` handle upstream failures cleanly.
[[/tip]]

## Try It: Waterfall vs Parallel Timing Demo

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="run('seq')">Sequential await</button>
<button class="alt" onclick="run('par')">Promise.all()</button>
<pre id="out">Compare two 300ms API fetches</pre>

<script>
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function run(mode) {
    const out = document.getElementById('out');
    out.textContent = 'Fetching...';
    const t0 = performance.now();
    if (mode === 'seq') {
      await wait(300);
      await wait(300);
    } else {
      await Promise.all([wait(300), wait(300)]);
    }
    const elapsed = Math.round(performance.now() - t0);
    out.textContent = mode === 'seq'
      ? 'Sequential done in ~' + elapsed + ' ms (waterfall!)'
      : 'Promise.all() done in ~' + elapsed + ' ms (parallel!)';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'প্রতিটি রিকোয়েস্টে একদম তাজা (uncached) ডেটা পেতে Next.js-এ `fetch()` অপশনে কী লিখতে হয়?',
        questionEn: 'Which `fetch()` option forces fresh, uncached data on every request in Next.js?',
        explanationBn: '`cache: \'no-store\'` দিলে Next.js রেসপন্স ক্যাশ না করে প্রতি রিকোয়েস্টে নতুন ডেটা আনে।',
        explanationEn: '`cache: \'no-store\'` bypasses caching so the server fetches live data for every request.',
        options: [
          { textBn: '`{ cache: "no-store" }`', textEn: '`{ cache: "no-store" }`', isCorrect: true },
          { textBn: '`{ cache: "force-cache" }`', textEn: '`{ cache: "force-cache" }`', isCorrect: false },
          { textBn: '`{ next: { forever: true } }`', textEn: '`{ next: { forever: true } }`', isCorrect: false },
          { textBn: '`{ fresh: 1 }`', textEn: '`{ fresh: 1 }`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি স্বাধীন API কল (`users` ও `posts`) পরপর `await` করার বদলে `Promise.all()` ব্যবহার করলে কী লাভ হয়?',
        questionEn: 'Why prefer `Promise.all()` when fetching two independent API endpoints in a Server Component?',
        explanationBn: 'দুটি রিকোয়েস্ট একসাথে চালু হয়, ফলে waterfall এড়িয়ে মোট লোডিং সময় উল্লেখযোগ্যভাবে কমে।',
        explanationEn: 'Running both requests concurrently avoids a network waterfall and cuts total waiting time.',
        options: [
          { textBn: 'দুটি কল একসাথে চলায় waterfall কমে ও পেজ দ্রুত লোড হয়', textEn: 'Requests run in parallel, eliminating waterfalls', isCorrect: true },
          { textBn: 'ডেটা নিজে থেকেই PostgreSQL-এ সেভ হয়', textEn: 'Responses auto-save into PostgreSQL', isCorrect: false },
          { textBn: 'CORS এরর সমাধান হয়', textEn: 'It automatically disables CORS', isCorrect: false },
          { textBn: 'ইমেজ রিসাইজ হয়', textEn: 'It optimizes images faster', isCorrect: false },
        ],
      },
    ],
  },
]
