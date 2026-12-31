import type { NextPracticeDef } from './types'

export const NEXT_PRACTICE_B1_03: Record<string, NextPracticeDef> = {
  introduction: {
    shortTitleBn: 'Intro & App Router',
    shortTitleEn: 'Intro & App Router',
    exercise: {
      promptBn:
        'একটি Server Component কীভাবে সরাসরি সার্ভারে ডেটা তৈরি করে কোনো `useEffect()` ছাড়াই HTML পাঠায় পরীক্ষা করো।',
      promptEn:
        'Observe how an App Router Server Component computes data directly on the server without `useEffect()`.',
      nextExample: `// app/status/page.tsx (Server Component)
export default async function StatusPage() {
  const serverTime = new Date().toISOString()
  return <p>Rendered on server at {serverTime}</p>
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="render()">Simulate Server Render</button>
<div id="out">Click to render HTML on server</div>
<script>
  function render() {
    document.getElementById('out').textContent =
      '<p>Rendered on server at ' + new Date().toISOString() + '</p> (0 KB client JS needed)';
  }
</script>`,
      solutionCode: `export default async function StatusPage() {
  const serverTime = new Date().toISOString()
  return (
    <section>
      <h2>API Status</h2>
      <p>Rendered on server at {serverTime}</p>
    </section>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো পেজে কেবল স্ট্যাটিক লেখা দেখাতে হলে `useEffect` বা `useState` ছাড়া Next.js-এ কী সুবিধা পাওয়া যায়?',
          questionEn: 'What benefit comes from keeping a static page as a Server Component without `useEffect` or `useState`?',
          explanationBn: 'ব্রাউজারে অতিরিক্ত কম্পোনেন্ট জাভাস্ক্রিপ্ট পাঠাতে হয় না, ফলে পেজ দ্রুত লোড হয়।',
          explanationEn: 'Server Components send zero component JavaScript to the browser, keeping bundles small and fast.',
          options: [
            { textBn: 'ব্রাউজারে অতিরিক্ত JS বান্ডেল যায় না, পেজ দ্রুত লোড হয়', textEn: 'Zero component JS ships to the browser for faster loads', isCorrect: true },
            { textBn: 'পেজটি কেবল HTTPS ছাড়া চলে', textEn: 'It disables HTTPS encryption', isCorrect: false },
            { textBn: 'CSS ফাইল কাজ করা বন্ধ করে দেয়', textEn: 'It blocks Tailwind CSS from running', isCorrect: false },
            { textBn: 'SEO বন্ধ হয়ে যায়', textEn: 'It hides the page from search engines', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `app/about/page.tsx` Server Component লেখো যা একটি টাইপড ফিচার লিস্ট রেন্ডার করবে (কোনো `\'use client\'` ছাড়াই)।',
      briefEn:
        'Create an `app/about/page.tsx` Server Component rendering a typed list of Next.js highlights without `\'use client\'`.',
      tasksBn: [
        '`export default function AboutPage()` ব্যবহার করো।',
        'অন্তত ৩টি ফিচার `<ul><li>` দিয়ে দেখাও।',
        'ফাইলের উপরে `\'use client\'` লিখবে না।',
      ],
      tasksEn: [
        'Export `AboutPage` as the default component.',
        'Render at least 3 highlights inside a `<ul>`.',
        'Keep it a pure Server Component (no `\'use client\'`).',
      ],
      starterCode: `// app/about/page.tsx
export default function AboutPage() {
  return <main></main>
}`,
      solutionCode: `const highlights = [
  'File-based App Router',
  'React Server Components by default',
  'Built-in API Route Handlers & SEO metadata',
]

export default function AboutPage() {
  return (
    <main>
      <h2>About This App</h2>
      <ul>
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  )
}`,
      hintBn: 'যেকোনো `.map()` লিস্টে অবশ্যই ইউনিক `key` প্রপ দেবে।',
      hintEn: 'Always pass a unique `key` prop when mapping items into `<li>` elements.',
    },
  },
  'setup-structure': {
    shortTitleBn: 'Setup & Structure',
    shortTitleEn: 'Setup & Structure',
    exercise: {
      promptBn:
        '`app/` ডিরেক্টরির কোন ফাইলটি `/api/health` এন্ডপয়েন্ট এবং কোনটি `/courses` পেজ তৈরি করে পরীক্ষা করো।',
      promptEn:
        'Verify which App Router path maps to `/api/health` vs `/courses`.',
      nextExample: `// app/api/health/route.ts
import { NextResponse } from 'next/server'
export function GET() {
  return NextResponse.json({ ok: true })
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="map('/api/health')">/api/health</button>
<button onclick="map('/courses')">/courses</button>
<button onclick="map('/lib/db.ts')">lib/db.ts</button>
<div id="out">Click a path</div>
<script>
  const routes = {
    '/api/health': 'app/api/health/route.ts → JSON endpoint',
    '/courses': 'app/courses/page.tsx → Public HTML page',
    '/lib/db.ts': 'Not a public route (internal helper)',
  };
  function map(k) { document.getElementById('out').textContent = routes[k]; }
</script>`,
      solutionCode: `import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ ok: true, service: 'devschool-next' })
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Next.js প্রজেক্টে ডেটাবেস হেল্পার বা ইউটিলিটি ফাংশন কোন ফোল্ডারে রাখা সবচেয়ে ভালো?',
          questionEn: 'Where should internal utilities like database clients and auth helpers live in a Next.js repo?',
          explanationBn: '`lib/` ফোল্ডারে রাখলে সেগুলো পাবলিক URL রাউট হয় না এবং যেকোনো পেজ বা API থেকে সহজেই ইমপোর্ট করা যায়।',
          explanationEn: 'Keeping helpers in `lib/` prevents accidental routes and makes them cleanly importable everywhere.',
          options: [
            { textBn: '`lib/` ফোল্ডারে', textEn: 'Inside `lib/`', isCorrect: true },
            { textBn: '`public/` ফোল্ডারে', textEn: 'Inside `public/`', isCorrect: false },
            { textBn: '`app/route.ts` এর ভেতরে', textEn: 'Inside `app/route.ts`', isCorrect: false },
            { textBn: '`.next/` বিল্ড ফোল্ডারে', textEn: 'Inside the `.next/` build output', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `app/api/ping/route.ts` Route Handler লেখো যা `{ ok: true, timestamp }` JSON পাঠাবে।',
      briefEn:
        'Create an `app/api/ping/route.ts` handler returning `{ ok: true, timestamp }` as JSON.',
      tasksBn: [
        '`export async function GET()` ব্যবহার করো।',
        '`NextResponse.json()` দিয়ে অবজেক্ট পাঠাও।',
        '`timestamp` এ `Date.now()` রাখো।',
      ],
      tasksEn: [
        'Export an async `GET` function.',
        'Use `NextResponse.json()` to return the payload.',
        'Include `ok: true` and `timestamp: Date.now()`.',
      ],
      starterCode: `// app/api/ping/route.ts
import { NextResponse } from 'next/server'`,
      solutionCode: `import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    ok: true,
    timestamp: Date.now(),
  })
}`,
      hintBn: 'Route Handler ফাইলে HTTP মেথডের নাম সবসময় বড় হাতের অক্ষরে (`GET`, `POST`) এক্সপোর্ট করতে হয়।',
      hintEn: 'Route Handler exports must use uppercase HTTP method names such as `GET` or `POST`.',
    },
  },
  'routing-pages': {
    shortTitleBn: 'Pages & Layouts',
    shortTitleEn: 'Pages & Layouts',
    exercise: {
      promptBn:
        'একটি Nested `DocsLayout` পরীক্ষা করো যা `/docs/*` রাউটগুলোতে সাইডবার ঠিক রেখে ভেতরের কনটেন্ট বদলায়।',
      promptEn:
        'Test how a nested `DocsLayout` keeps its sidebar persistent across `/docs/*` pages.',
      nextExample: `export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[200px_1fr]">
      <aside>Docs Menu</aside>
      <section>{children}</section>
    </div>
  )
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 5px 9px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="nav('/docs')">/docs</button>
<button onclick="nav('/docs/routing')">/docs/routing</button>
<div id="out">Sidebar mounted (renders: 1)</div>
<script>
  let pageCount = 0;
  function nav(url) {
    pageCount++;
    document.getElementById('out').textContent =
      'URL: ' + url + ' | Sidebar mounts: 1 (preserved!) | Child swaps: ' + pageCount;
  }
</script>`,
      solutionCode: `export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[220px_1fr] gap-6">
      <aside className="border-r border-slate-800 pr-4">Docs Sidebar</aside>
      <main>{children}</main>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি nested `layout.tsx` কম্পোনেন্টের ভেতরে কোন prop রেন্ডার করা বাধ্যতামূলক?',
          questionEn: 'Which prop must every Next.js `layout.tsx` component render inside its JSX?',
          explanationBn: '`{children}` প্রপ রেন্ডার না করলে ওই ফোল্ডারের ভেতরের কোনো `page.tsx` দেখা যাবে না।',
          explanationEn: 'Without rendering `{children}`, none of the nested pages under that segment will appear.',
          options: [
            { textBn: '`children`', textEn: '`children`', isCorrect: true },
            { textBn: '`outlet`', textEn: '`outlet`', isCorrect: false },
            { textBn: '`routeComponent`', textEn: '`routeComponent`', isCorrect: false },
            { textBn: '`templateHtml`', textEn: '`templateHtml`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/blog/layout.tsx` নামের একটি nested layout লেখো যা `<header>`, `<section>{children}</section>` ও একটি ছোট `<footer>` রেন্ডার করবে (কোনো `<html>` বা `<body>` ছাড়া)।',
      briefEn:
        'Write `app/blog/layout.tsx` wrapping `{children}` with a blog header and footer—without adding `<html>` or `<body>`.',
      tasksBn: [
        '`children: React.ReactNode` টাইপ ব্যবহার করো।',
        '`<header>`, `<section>{children}</section>` ও `<footer>` রেন্ডার করো।',
        '`<html>` বা `<body>` ট্যাগ যোগ করবে না।',
      ],
      tasksEn: [
        'Type the prop as `{ children: React.ReactNode }`.',
        'Wrap `{children}` inside a blog header, section, and footer.',
        'Do not include `<html>` or `<body>`.',
      ],
      starterCode: `// app/blog/layout.tsx
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <></>
}`,
      solutionCode: `export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6 border-b border-slate-800 pb-3 font-bold">
        DevSchool Blog
      </header>
      <section>{children}</section>
      <footer className="mt-10 border-t border-slate-800 pt-3 text-xs text-slate-400">
        All articles written for modern web devs.
      </footer>
    </div>
  )
}`,
      hintBn: 'শুধু Root Layout (`app/layout.tsx`) ফাইলেই `<html>` ও `<body>` থাকে।',
      hintEn: 'Only `app/layout.tsx` may render `<html>` and `<body>`.',
    },
  },
  'navigation-links': {
    shortTitleBn: 'Link & Dynamic Routes',
    shortTitleEn: 'Link & Dynamic Routes',
    exercise: {
      promptBn:
        'একটি `NavLink` কম্পোনেন্টে `usePathname()` দিয়ে বর্তমান অ্যাক্টিভ লিংক কীভাবে হাইলাইট হয় দেখো।',
      promptEn:
        'Test how `usePathname()` highlights the active `<Link>` inside a navigation bar.',
      nextExample: `'use client'
const pathname = usePathname()
const isActive = pathname === '/courses'`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  a { color: #94a3b8; text-decoration: none; margin-right: 12px; cursor: pointer; }
  a.active { color: #38bdf8; font-weight: 800; text-decoration: underline; }
</style>
<nav id="nav"></nav>
<script>
  let cur = '/';
  const links = [['/', 'Home'], ['/courses', 'Courses'], ['/blog', 'Blog']];
  function draw() {
    document.getElementById('nav').innerHTML = links.map(([h, l]) =>
      '<a class="' + (cur === h ? 'active' : '') + '" onclick="cur=\\'' + h + '\\';draw()">' + l + '</a>'
    ).join('');
  }
  draw();
</script>`,
      solutionCode: `'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname()
  const isActive = pathname === href
  return (
    <Link href={href} className={isActive ? 'text-sky-400 font-bold' : 'text-slate-300'}>
      {label}
    </Link>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Next.js App Router-এ `usePathname` এবং `useRouter` কোন প্যাকেজ থেকে ইমপোর্ট করতে হয়?',
          questionEn: 'From which module should `usePathname` and `useRouter` be imported in the App Router?',
          explanationBn: 'App Router-এর সব নেভিগেশন হুক `next/navigation` থেকে ইমপোর্ট করা হয় (`next/router` শুধু পুরোনো Pages Router-এর জন্য)।',
          explanationEn: 'Always import App Router hooks from `next/navigation` (`next/router` is legacy Pages Router only).',
          options: [
            { textBn: '`next/navigation`', textEn: '`next/navigation`', isCorrect: true },
            { textBn: '`next/router`', textEn: '`next/router`', isCorrect: false },
            { textBn: '`next/headers`', textEn: '`next/headers`', isCorrect: false },
            { textBn: '`react-router-dom`', textEn: '`react-router-dom`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/courses/[slug]/page.tsx` লেখো যা async `params` (`await params`) থেকে `slug` পড়ে সুন্দরভাবে দেখাবে।',
      briefEn:
        'Implement `app/courses/[slug]/page.tsx` reading `slug` from async `params` (`await params`).',
      tasksBn: [
        '`params: Promise<{ slug: string }>` টাইপ ডিফাইন করো।',
        'কম্পোনেন্টটিকে `async` বানাও ও `const { slug } = await params` করো।',
        '`<Link href="/courses">` দিয়ে ব্যাক লিংক যোগ করো।',
      ],
      tasksEn: [
        'Type `params` as `Promise<{ slug: string }>`.',
        'Mark the page component `async` and unwrap `const { slug } = await params`.',
        'Include a `<Link href="/courses">` back link.',
      ],
      starterCode: `import Link from 'next/link'
export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {}`,
      solutionCode: `import Link from 'next/link'

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return (
    <main className="space-y-4">
      <h2>Course: {slug}</h2>
      <Link href="/courses" className="text-sky-400 underline">
        Back to all courses
      </Link>
    </main>
  )
}`,
      hintBn: 'আধুনিক Next.js 15/16-এ `params` সিঙ্ক্রোনাস নয় — তাই `await params` দিতে ভুলবে না।',
      hintEn: 'Modern Next.js passes `params` as a Promise, so always `await params` inside the component.',
    },
  },
  'server-components': {
    shortTitleBn: 'Server Components',
    shortTitleEn: 'Server Components',
    exercise: {
      promptBn:
        'একটি `async` Server Component কীভাবে সরাসরি সার্ভার থেকে গোপন তথ্য লিক না করে শুধু UI ডেটা ব্রাউজারে পাঠায় পরীক্ষা করো।',
      promptEn:
        'Verify how a Server Component keeps private env secrets on the server and returns only rendered HTML.',
      nextExample: `export default async function ReportPage() {
  const token = process.env.REPORT_API_KEY
  const res = await fetch('https://api.example.com/report', {
    headers: { Authorization: \`Bearer \${token}\` },
  })
  const data = await res.json()
  return <p>Total Sales: {data.total}</p>
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="inspect()">Inspect Browser Payload</button>
<pre id="out">Click to inspect what reaches the client</pre>
<script>
  function inspect() {
    document.getElementById('out').textContent =
      'Browser receives: <p>Total Sales: $1,840</p>\\nREPORT_API_KEY in browser bundle: NOT PRESENT (safe!)';
  }
</script>`,
      solutionCode: `export default async function ReportPage() {
  const apiKey = process.env.REPORT_API_KEY
  const res = await fetch('https://api.example.com/report', {
    headers: { Authorization: \`Bearer \${apiKey}\` },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Report request failed')
  const data = await res.json()
  return <p>Total Sales: {data.total}</p>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো Server Component-এ `process.env.DB_PASSWORD` ব্যবহার করলে সেটি কি ব্রাউজারের Inspect/Source-এ দেখা যাবে?',
          questionEn: 'If a Server Component reads `process.env.DB_PASSWORD`, is that secret exposed in the browser bundle?',
          explanationBn: 'না — Server Component কেবল সার্ভারে এক্সিকিউট হয়, তাই গোপন env ভেরিয়েবল ক্লায়েন্ট বান্ডেলে কখনো যায় না (যতক্ষণ না তুমি সেটি JSX-এ প্রিন্ট করছ)।',
          explanationEn: 'No—Server Component code never ships to the browser, keeping private env variables safe unless explicitly rendered into JSX.',
          options: [
            { textBn: 'না — সেটি কেবল সার্ভারেই থাকে', textEn: 'No—it stays strictly on the server', isCorrect: true },
            { textBn: 'হ্যাঁ — সব env ভেরিয়েবল অটোমেটিক পাবলিক হয়', textEn: 'Yes—all env variables are bundled publicly', isCorrect: false },
            { textBn: 'শুধু Safari ব্রাউজারে দেখা যায়', textEn: 'Only in Safari DevTools', isCorrect: false },
            { textBn: 'এটি `localStorage`-এ সেভ হয়', textEn: 'It gets saved into `localStorage`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/team/page.tsx` নামে একটি `async` Server Component লেখো যা `prisma.user.findMany()` থেকে শুধু `id` ও `name` সিলেক্ট করে দেখাবে (`passwordHash` বাদ দিয়ে)।',
      briefEn:
        'Create an `async` Server Component `app/team/page.tsx` selecting only `id` and `name` from `prisma.user.findMany()` so sensitive fields never leak.',
      tasksBn: [
        '`select: { id: true, name: true }` ব্যবহার করো।',
        'কোনো `\'use client\'` directive দেবে না।',
        'ফলাফল `<ul><li>` লিস্টে দেখাও।',
      ],
      tasksEn: [
        'Pass `select: { id: true, name: true }` to `findMany()`.',
        'Keep the file as a Server Component.',
        'Render each member in a `<ul>` with a unique `key`.',
      ],
      starterCode: `import { prisma } from '@/lib/prisma'
export default async function TeamPage() {}`,
      solutionCode: `import { prisma } from '@/lib/prisma'

export default async function TeamPage() {
  const members = await prisma.user.findMany({
    select: { id: true, name: true },
    orderBy: { name: 'asc' },
  })
  return (
    <main>
      <h2>Team Directory</h2>
      <ul>
        {members.map((m) => (
          <li key={m.id}>{m.name}</li>
        ))}
      </ul>
    </main>
  )
}`,
      hintBn: 'সবসময় `select` ব্যবহার করলে সংবেদনশীল কলামগুলো দুর্ঘটনাবশত UI-তে যাওয়ার ঝুঁকি থাকে না।',
      hintEn: 'Explicit `select` clauses prevent accidentally serializing private columns like password hashes.',
    },
  },
  'client-components': {
    shortTitleBn: 'Client Components',
    shortTitleEn: 'Client Components',
    exercise: {
      promptBn:
        'একটি ছোট `\'use client\'` টগল কার্ড কম্পোনেন্টে `children` হিসেবে Server কনটেন্ট পাস করার প্যাটার্ন দেখো।',
      promptEn:
        'Test an interactive `\'use client\'` collapsible panel receiving Server-rendered `children`.',
      nextExample: `'use client'
export function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return <div><button onClick={() => setOpen(!open)}>{title}</button>{open && children}</div>
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  #panel { margin-top: 8px; padding: 10px; background: #1e293b; border-radius: 6px; color: #bae6fd; display: none; }
</style>
<button onclick="tog()">Toggle Accordion ('use client')</button>
<div id="panel">Server-rendered children stay 0 KB JS!</div>
<script>
  let open = false;
  function tog() {
    open = !open;
    document.getElementById('panel').style.display = open ? 'block' : 'none';
  }
</script>`,
      solutionCode: `'use client'
import { useState } from 'react'

export function Accordion({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" onClick={() => setOpen((v) => !v)}>
        {title} {open ? '−' : '+'}
      </button>
      {open && <div>{children}</div>}
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাইলের উপরে `\'use client\'` লিখলে তার ভেতরে ইমপোর্ট করা চাইল্ড কম্পোনেন্টগুলোর কী হয়?',
          questionEn: 'When a file adds `\'use client\'`, how are components directly imported inside that file treated?',
          explanationBn: '`\'use client\'` একটি বাউন্ডারি তৈরি করে — ওই ফাইলে সরাসরি ইমপোর্ট করা সব কম্পোনেন্ট ক্লায়েন্ট বান্ডেলে চলে যায়।',
          explanationEn: '`\'use client\'` marks a module boundary: anything directly imported inside it becomes part of the client bundle.',
          options: [
            { textBn: 'সরাসরি ইমপোর্ট করা চাইল্ডগুলোও ক্লায়েন্ট বান্ডেলে চলে যায়', textEn: 'Directly imported children join the client bundle too', isCorrect: true },
            { textBn: 'সব চাইল্ড অটোমেটিক সার্ভারে চলে যায়', textEn: 'All children automatically stay server-only', isCorrect: false },
            { textBn: 'CSS ফাইল কাজ করা বন্ধ করে দেয়', textEn: 'CSS modules stop working', isCorrect: false },
            { textBn: 'শুধু প্রথম ফাংশনটি ক্লায়েন্টে চলে', textEn: 'Only the first export runs on the client', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `CounterButton.tsx` Client Component লেখো যা `useState` দিয়ে ক্লিক গুনবে এবং `step` প্রপ (ডিফল্ট `1`) নেবে।',
      briefEn:
        'Write a `CounterButton.tsx` Client Component using `useState` with an optional `step` prop defaulting to `1`.',
      tasksBn: [
        'ফাইলের প্রথম লাইনে `\'use client\'` লেখো।',
        '`step = 1` প্রপসহ টাইপ ডিফাইন করো।',
        'ক্লিক করলে `setCount((c) => c + step)` কল করো।',
      ],
      tasksEn: [
        'Start the file with `\'use client\'`.',
        'Accept `{ step?: number }` defaulting to `1`.',
        'Update state safely with `setCount((c) => c + step)`.',
      ],
      starterCode: `// components/CounterButton.tsx
export function CounterButton({ step = 1 }: { step?: number }) {}`,
      solutionCode: `'use client'
import { useState } from 'react'

export function CounterButton({ step = 1 }: { step?: number }) {
  const [count, setCount] = useState(0)
  return (
    <button type="button" onClick={() => setCount((c) => c + step)}>
      Count: {count}
    </button>
  )
}`,
      hintBn: 'হুক কল করার আগে প্রথম লাইনেই `\'use client\'` থাকা জরুরি।',
      hintEn: '`\'use client\'` must come before all `import` statements.',
    },
  },
  'loading-errors': {
    shortTitleBn: 'Loading & Errors',
    shortTitleEn: 'Loading & Errors',
    exercise: {
      promptBn:
        'একটি `error.tsx` কম্পোনেন্ট কীভাবে এরর মেসেজ দেখিয়ে `reset()` দিয়ে আবার রেন্ডার চেষ্টা করে পরীক্ষা করো।',
      promptEn:
        'Test how `error.tsx` catches segment failures and lets the user retry via `reset()`.',
      nextExample: `'use client'
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return <button onClick={() => reset()}>Retry ({error.message})</button>
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; color: #fca5a5; }
</style>
<button onclick="retry()">Call reset()</button>
<div id="out">ErrorBoundary: Network timeout</div>
<script>
  function retry() {
    const el = document.getElementById('out');
    el.style.color = '#86efac';
    el.textContent = 'reset() succeeded → segment re-rendered cleanly!';
  }
</script>`,
      solutionCode: `'use client'

export default function SegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="rounded-xl border border-rose-500/40 p-4 space-y-2">
      <p className="text-rose-400">Could not load this view: {error.message}</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি পেজের ভেতরের কেবল একটি ধীর কম্পোনেন্টকে আলাদা করে স্কেলিটন দেখাতে চাইলে কী ব্যবহার করবে?',
          questionEn: 'How do you stream a skeleton only for one slow widget without blocking the rest of the page?',
          explanationBn: 'শুধু সেই ধীর কম্পোনেন্টটিকে `<Suspense fallback={<Skeleton />}>` দিয়ে মুড়ে দিলে বাকি পেজ সাথে সাথেই দেখা যায়।',
          explanationEn: 'Wrap just the slow component in `<Suspense fallback={...}>` so surrounding content renders immediately.',
          options: [
            { textBn: 'সেই কম্পোনেন্টটিকে আলাদা `<Suspense fallback={...}>`-এ মুড়ে দেওয়া', textEn: 'Wrap only that widget in `<Suspense fallback={...}>`', isCorrect: true },
            { textBn: 'পুরো অ্যাপে `setTimeout` বসানো', textEn: 'Add a global `setTimeout`', isCorrect: false },
            { textBn: '`error.tsx` ডিলিট করে দেওয়া', textEn: 'Delete `error.tsx`', isCorrect: false },
            { textBn: 'পাবলিক ফোল্ডারে HTML রাখা', textEn: 'Move it into `public/`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/orders/loading.tsx` এবং `app/orders/error.tsx` (`\'use client\'` ও `reset()` বাটনসহ) দুটি ফাইলই লেখো।',
      briefEn:
        'Write both `app/orders/loading.tsx` (skeleton UI) and `app/orders/error.tsx` (`\'use client\'` with `reset()` retry button).',
      tasksBn: [
        '`loading.tsx`-এ অন্তত ২টি স্কেলিটন বার দেখাও।',
        '`error.tsx`-এর শুরুতে `\'use client\'` দাও।',
        '`reset()` কল করার বাটন যুক্ত করো।',
      ],
      tasksEn: [
        'Render at least 2 skeleton placeholder bars in `loading.tsx`.',
        'Mark `error.tsx` with `\'use client\'`.',
        'Include a button invoking `reset()`.',
      ],
      starterCode: `// loading.tsx & error.tsx`,
      solutionCode: `// app/orders/loading.tsx
export default function OrdersLoading() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-6 w-40 rounded bg-slate-800" />
      <div className="h-20 w-full rounded bg-slate-800" />
    </div>
  )
}

// app/orders/error.tsx
'use client'
export default function OrdersError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="space-y-2">
      <p>Failed to load orders: {error.message}</p>
      <button type="button" onClick={() => reset()}>
        Retry
      </button>
    </div>
  )
}`,
      hintBn: '`error.tsx` নিজের ফোল্ডারের `layout.tsx`-এর এরর ধরতে পারে না — তার ভেতরের `page.tsx` ও চাইল্ড সেগমেন্টের এরর ধরে।',
      hintEn: '`error.tsx` catches errors in sibling `page.tsx` and child segments, not in its sibling `layout.tsx`.',
    },
  },
  'not-found-templates': {
    shortTitleBn: 'Not Found & Groups',
    shortTitleEn: 'Not Found & Groups',
    exercise: {
      promptBn:
        'একটি ডাইনামিক পেজে রেকর্ড না পেলে `notFound()` কল করলে কীভাবে HTTP 404 ও কাস্টম UI দেখায় পরীক্ষা করো।',
      promptEn:
        'Test how calling `notFound()` swaps in your custom `not-found.tsx` UI when a lookup returns `null`.',
      nextExample: `import { notFound } from 'next/navigation'
if (!item) notFound()`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="find('nextjs')">/blog/nextjs</button>
<button onclick="find('missing')">/blog/missing</button>
<div id="out">Pick a post slug</div>
<script>
  const posts = { nextjs: '200 OK → App Router Deep Guide' };
  function find(slug) {
    const el = document.getElementById('out');
    el.style.color = posts[slug] ? '#86efac' : '#fca5a5';
    el.textContent = posts[slug] ?? '404 Not Found → rendered app/not-found.tsx';
  }
</script>`,
      solutionCode: `import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/posts'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()
  return <article>{post.title}</article>
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Server Component-এ কোনো ডাটাবেস রেকর্ড না পেলে কাস্টম `not-found.tsx` দেখানোর জন্য কোন ফাংশন কল করবে?',
          questionEn: 'Which helper from `next/navigation` renders the nearest `not-found.tsx` page with a 404 status?',
          explanationBn: '`notFound()` কল করলে Next.js সাথে সাথে রেন্ডারিং থামিয়ে নিকটস্থ `not-found.tsx` UI এবং HTTP 404 স্ট্যাটাস পাঠায়।',
          explanationEn: 'Calling `notFound()` halts rendering and displays the nearest `not-found.tsx` with HTTP 404.',
          options: [
            { textBn: '`notFound()` (`next/navigation`)', textEn: '`notFound()` from `next/navigation`', isCorrect: true },
            { textBn: '`throw 404`', textEn: '`throw 404`', isCorrect: false },
            { textBn: '`res.send(404)`', textEn: '`res.send(404)`', isCorrect: false },
            { textBn: '`window.location = "/404"`', textEn: '`window.location = "/404"`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি কাস্টম `app/not-found.tsx` পেজ লেখো যাতে পরিষ্কার 404 মেসেজ ও `<Link href="/">` হোম বাটন থাকবে।',
      briefEn:
        'Create a custom `app/not-found.tsx` displaying a clear 404 message and a `<Link href="/">` button back home.',
      tasksBn: [
        '`app/not-found.tsx` ডিফল্ট এক্সপোর্ট করো।',
        'স্পষ্ট ৪0৪ বার্তা দেখাও।',
        '`<Link href="/">` দিয়ে হোমে ফেরার বাটন রাখো।',
      ],
      tasksEn: [
        'Default-export `NotFound` from `app/not-found.tsx`.',
        'Display a friendly 404 heading and explanation.',
        'Include a `<Link href="/">` button returning home.',
      ],
      starterCode: `import Link from 'next/link'
export default function NotFound() {}`,
      solutionCode: `import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="py-20 text-center space-y-4">
      <h2 className="text-3xl font-bold">404 — Page Not Found</h2>
      <p className="text-slate-400">The page you requested does not exist.</p>
      <Link href="/" className="inline-block rounded bg-sky-500 px-4 py-2 font-semibold text-slate-950">
        Return Home
      </Link>
    </main>
  )
}`,
      hintBn: '`not-found.tsx` ফাইলের শুরুতে `\'use client\'` লাগে না — এটি Server Component হিসেবেই কাজ করে।',
      hintEn: '`not-found.tsx` works as a Server Component out of the box—no `\'use client\'` needed.',
    },
  },
  'data-fetching': {
    shortTitleBn: 'Data Fetching',
    shortTitleEn: 'Data Fetching',
    exercise: {
      promptBn:
        'তিনটি `fetch` ক্যাশ অপশন (`no-store`, `revalidate: 60`, `force-cache`) কীভাবে কাজ করে পরীক্ষা করো।',
      promptEn:
        'Compare `no-store`, `next: { revalidate: 60 }`, and `force-cache` behavior across repeated requests.',
      nextExample: `await fetch(url, { next: { revalidate: 60 } })`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="pick('no-store')">no-store</button>
<button onclick="pick('isr')">revalidate: 60</button>
<button onclick="pick('force')">force-cache</button>
<div id="out">Select a caching strategy</div>
<script>
  const info = {
    'no-store': 'Every request hits the origin API (always fresh, slightly slower).',
    isr: 'Serves cached HTML/data for 60s, then regenerates in the background.',
    force: 'Cached until explicitly revalidated or rebuilt (fastest).',
  };
  function pick(k) { document.getElementById('out').textContent = info[k]; }
</script>`,
      solutionCode: `export async function getDashboardData() {
  const [statsRes, newsRes] = await Promise.all([
    fetch('https://api.example.com/stats', { cache: 'no-store' }),
    fetch('https://api.example.com/news', { next: { revalidate: 60 } }),
  ])
  if (!statsRes.ok || !newsRes.ok) throw new Error('API fetch failed')
  return Promise.all([statsRes.json(), newsRes.json()])
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'প্রতি ৬০ সেকেন্ড পরপর ব্যাকগ্রাউন্ডে নতুন ডেটা রিফ্রেশ করতে Next.js `fetch()`-এ কোন অপশন লিখতে হয়?',
          questionEn: 'Which `fetch()` option refreshes cached data every 60 seconds in the background?',
          explanationBn: '`{ next: { revalidate: 60 } }` ৬০ সেকেন্ডের time-based ISR রিভ্যালিডেশন চালু করে।',
          explanationEn: '`{ next: { revalidate: 60 } }` configures 60-second time-based revalidation (ISR).',
          options: [
            { textBn: '`{ next: { revalidate: 60 } }`', textEn: '`{ next: { revalidate: 60 } }`', isCorrect: true },
            { textBn: '`{ cache: "60s" }`', textEn: '`{ cache: "60s" }`', isCorrect: false },
            { textBn: '`{ refresh: 60 }`', textEn: '`{ refresh: 60 }`', isCorrect: false },
            { textBn: '`{ ttl: 60 }`', textEn: '`{ ttl: 60 }`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`loadSummary()` ফাংশন লেখো যা `Promise.all()` দিয়ে দুটি এন্ডপয়েন্ট সমান্তরালে ফেচ করবে এবং `res.ok` যাচাই করবে।',
      briefEn:
        'Write `loadSummary()` fetching two endpoints concurrently with `Promise.all()` and validating `res.ok` before parsing JSON.',
      tasksBn: [
        'দুটি `fetch()` কল `Promise.all()`-এ চালাও।',
        'যেকোনো একটি `!res.ok` হলে এরর throw করো।',
        '`{ users, posts }` অবজেক্ট রিটার্ন করো।',
      ],
      tasksEn: [
        'Launch both `fetch()` calls concurrently with `Promise.all()`.',
        'Throw an error if either response has `!res.ok`.',
        'Return `{ users, posts }`.',
      ],
      starterCode: `export async function loadSummary() {}`,
      solutionCode: `export async function loadSummary() {
  const [usersRes, postsRes] = await Promise.all([
    fetch('https://api.example.com/users', { next: { revalidate: 60 } }),
    fetch('https://api.example.com/posts', { next: { revalidate: 60 } }),
  ])

  if (!usersRes.ok || !postsRes.ok) {
    throw new Error('Failed to load summary data')
  }

  const [users, posts] = await Promise.all([usersRes.json(), postsRes.json()])
  return { users, posts }
}`,
      hintBn: 'দুটি `res.json()` কলও আলাদা `Promise.all()`-এ একসাথে চালালে আরও দ্রুত পার্স হয়।',
      hintEn: 'Running both `res.json()` calls inside `Promise.all()` keeps parsing parallel too.',
    },
  },
  'streaming-ssr': {
    shortTitleBn: 'Streaming SSR',
    shortTitleEn: 'Streaming SSR',
    exercise: {
      promptBn:
        'একটি পেজে ফাস্ট প্রোডাক্ট ডিটেইল বাইরে রেখে ধীর রিভিউ অংশটি `<Suspense>` দিয়ে স্ট্রিম করার ফ্লো দেখো।',
      promptEn:
        'Preview how isolating a slow `<Reviews />` component inside `<Suspense>` lets the main product card render immediately.',
      nextExample: `<ProductCard />
<Suspense fallback={<p>Loading reviews...</p>}>
  <Reviews />
</Suspense>`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; white-space: pre-line; }
</style>
<button onclick="run()">Simulate Streaming</button>
<div id="out">Idle</div>
<script>
  function run() {
    const el = document.getElementById('out');
    el.textContent = '0ms: ProductCard ready!\\n0ms: Reviews fallback showing...';
    setTimeout(() => {
      el.textContent = '0ms: ProductCard ready!\\n500ms: Reviews streamed in!';
    }, 500);
  }
</script>`,
      solutionCode: `import { Suspense } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { Reviews } from '@/components/Reviews'

export default function ProductPage() {
  return (
    <main className="space-y-6">
      <ProductCard />
      <Suspense fallback={<p className="animate-pulse">Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </main>
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো পেজে দ্রুত অংশটি বাইরে ও ধীর অংশটি `<Suspense>`-এর ভেতরে রাখলে ইউজারের কী অভিজ্ঞতা হয়?',
          questionEn: 'What happens for the user when a fast header sits outside `<Suspense>` and a slow list sits inside it?',
          explanationBn: 'হেডার ও মূল অংশটি সাথে সাথেই দেখা যায়, আর ধীর লিস্টটি তৈরি হয়ে গেলে অটোমেটিক স্ট্রিম হয়ে বসে যায়।',
          explanationEn: 'The header paints immediately while the slow list shows a fallback and streams in once ready.',
          options: [
            { textBn: 'দ্রুত অংশ সাথে সাথে দেখায় এবং ধীর অংশ তৈরি হলে স্ট্রিম হয়', textEn: 'Fast UI paints immediately while the slow section streams in later', isCorrect: true },
            { textBn: 'পুরো পেজ ধীর অংশ শেষ না হওয়া পর্যন্ত সাদা থাকে', textEn: 'The entire screen stays blank until everything finishes', isCorrect: false },
            { textBn: 'ধীর অংশটি কখনোই রেন্ডার হয় না', textEn: 'The slow list is discarded permanently', isCorrect: false },
            { textBn: 'CSS ফাইল বন্ধ হয়ে যায়', textEn: 'CSS stops applying until hydration ends', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/catalog/[slug]/page.tsx` লেখো যেখানে `generateStaticParams()` খালি `[]` রিটার্ন করবে এবং `<Recommendations />` অংশটি `<Suspense>`-এ থাকবে।',
      briefEn:
        'Implement `app/catalog/[slug]/page.tsx` exporting `generateStaticParams() { return [] }` and wrapping `<Recommendations />` in `<Suspense>`.',
      tasksBn: [
        '`export async function generateStaticParams() { return [] }` রাখো।',
        '`params` থেকে `await params` দিয়ে `slug` পড়ো।',
        '`<Recommendations />` কে `<Suspense fallback={...}>`-এ মুড়ে দাও।',
      ],
      tasksEn: [
        'Export `generateStaticParams` returning `[]`.',
        'Unwrap `slug` with `await params`.',
        'Wrap `<Recommendations slug={slug} />` inside `<Suspense>`.',
      ],
      starterCode: `import { Suspense } from 'react'
export async function generateStaticParams() { return [] }`,
      solutionCode: `import { Suspense } from 'react'
import { Recommendations } from '@/components/Recommendations'

export async function generateStaticParams() {
  return []
}

export default async function CatalogItemPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return (
    <main className="space-y-6">
      <h2>Catalog Item: {slug}</h2>
      <Suspense fallback={<p>Loading recommendations...</p>}>
        <Recommendations slug={slug} />
      </Suspense>
    </main>
  )
}`,
      hintBn: 'ডাটাবেস-নির্ভর ডাইনামিক পেজে `return []` দিলে বিল্ড টাইমে অযথা টাইমআউট হয় না।',
      hintEn: 'Returning `[]` from `generateStaticParams()` prevents long database loops during builds.',
    },
  },
  'images-fonts': {
    shortTitleBn: 'Images & Fonts',
    shortTitleEn: 'Images & Fonts',
    exercise: {
      promptBn:
        '`next/image`-এ `width`/`height` বা `fill` দিলে কীভাবে Cumulative Layout Shift (CLS) শূন্যে নামে দেখো।',
      promptEn:
        'Compare reserved aspect-ratio boxes (`next/image`) vs unreserved `<img>` elements to see how CLS stays 0.',
      nextExample: `<Image src="/banner.jpg" alt="Banner" width={800} height={400} priority />`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; margin-bottom: 8px; }
  .slot { height: 54px; background: #1e293b; border: 1px dashed #38bdf8; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: #bae6fd; }
</style>
<button onclick="loadImg()">Simulate Image Load</button>
<div class="slot" id="slot">Reserved space (0 CLS)</div>
<div style="margin-top:6px; color:#86efac;">Text below NEVER jumps!</div>
<script>
  function loadImg() {
    document.getElementById('slot').textContent = 'WebP Banner Loaded (CLS: 0.00)';
    document.getElementById('slot').style.background = '#0c4a6e';
  }
</script>`,
      solutionCode: `import Image from 'next/image'

export function HeroImage() {
  return (
    <Image
      src="/banner.jpg"
      alt="Course banner"
      width={1200}
      height={600}
      priority
      className="h-auto w-full rounded-xl object-cover"
    />
  )
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Google Font ব্যবহারের সময় `next/font/google` ব্যবহার করলে লেআউট শিফট কমে কেন?',
          questionEn: 'Why does `next/font/google` eliminate font-related layout shift and extra runtime Google CDN requests?',
          explanationBn: 'Next.js বিল্ডের সময়ই ফন্টটি সেলফ-হোস্ট করে নেয় এবং সঠিক CSS `size-adjust` ফলব্যাক তৈরি করে।',
          explanationEn: 'Next.js self-hosts the font files at build time and pairs them with automatic metric-adjusted fallbacks.',
          options: [
            { textBn: 'বিল্ডের সময় ফন্ট সেলফ-হোস্ট করে ও অটো fallback সাইজ সেট করে', textEn: 'It self-hosts fonts at build time with metric-matched fallbacks', isCorrect: true },
            { textBn: 'সব টেক্সটকে ছবিতে রূপান্তর করে', textEn: 'It converts all text into PNG images', isCorrect: false },
            { textBn: 'শুধু Arial ফন্ট ব্যবহার করতে বাধ্য করে', textEn: 'It replaces fonts with system Arial', isCorrect: false },
            { textBn: 'সব পেজে `use client` বসায়', textEn: 'It forces every page to become a Client Component', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`next.config.ts` ফাইলে `images.unsplash.com` ডোমেইনের জন্য নিরাপদ `images.remotePatterns` কনফিগারেশন লেখো।',
      briefEn:
        'Write a `next.config.ts` configuration allowlisting `images.unsplash.com` via `images.remotePatterns`.',
      tasksBn: [
        '`protocol: "https"` নির্ধারণ করো।',
        '`hostname: "images.unsplash.com"` দাও।',
        '`NextConfig` টাইপ দিয়ে এক্সপোর্ট করো।',
      ],
      tasksEn: [
        'Specify `protocol: "https"`.',
        'Set `hostname: "images.unsplash.com"`.',
        'Type the config object with `NextConfig`.',
      ],
      starterCode: `import type { NextConfig } from 'next'
const nextConfig: NextConfig = {}
export default nextConfig`,
      solutionCode: `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig`,
      hintBn: 'যতটা সম্ভব নির্দিষ্ট `hostname` ব্যবহার করো — ওয়াইল্ডকার্ড `**` এড়িয়ে চলাই নিরাপদ।',
      hintEn: 'Keep `hostname` explicit instead of using broad wildcards.',
    },
  },
  'route-handlers': {
    shortTitleBn: 'Route Handlers',
    shortTitleEn: 'Route Handlers',
    exercise: {
      promptBn:
        'একটি `app/api/todos/route.ts` হ্যান্ডলারে Zod ভ্যালিডেশন ও `201 Created` রেসপন্স ফ্লো পরীক্ষা করো।',
      promptEn:
        'Test validating JSON payloads inside an App Router `POST` Route Handler before returning `201`.',
      nextExample: `export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = todoSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 })
  return NextResponse.json({ created: parsed.data }, { status: 201 })
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="send(true)">Valid POST</button>
<button onclick="send(false)">Empty title</button>
<div id="out">Test Route Handler</div>
<script>
  function send(ok) {
    const el = document.getElementById('out');
    el.style.color = ok ? '#86efac' : '#fca5a5';
    el.textContent = ok
      ? '201 Created → { "id": "t1", "title": "Read docs" }'
      : '400 Bad Request → { "error": "Title too short" }';
  }
</script>`,
      solutionCode: `import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const todoSchema = z.object({ title: z.string().trim().min(2) })

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = todoSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }
  return NextResponse.json({ id: crypto.randomUUID(), ...parsed.data }, { status: 201 })
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো Route Handler-এ `await req.json().catch(() => null)` লেখা নিরাপদ কেন?',
          questionEn: 'Why chain `.catch(() => null)` onto `await req.json()` inside a `POST` Route Handler?',
          explanationBn: 'ক্লায়েন্ট ভাঙা JSON পাঠালে `req.json()` এরর throw করে — `.catch(() => null)` করলে ক্র্যাশ না হয়ে `400 Bad Request` পাঠানো যায়।',
          explanationEn: 'Malformed JSON bodies throw in `req.json()`; catching to `null` lets validation return a clean `400`.',
          options: [
            { textBn: 'ভাঙা JSON এলে `500` এরর না হয়ে পরিষ্কার `400` দেওয়া যায়', textEn: 'Prevents unhandled crashes on invalid JSON so you can return `400`', isCorrect: true },
            { textBn: 'JSON পার্স স্পিড দশগুণ বাড়ায়', textEn: 'Makes JSON parsing 10x faster', isCorrect: false },
            { textBn: 'CORS অটোমেটিক এনাবল করে', textEn: 'Enables CORS headers automatically', isCorrect: false },
            { textBn: 'Zod স্কিমা স্কিপ করে', textEn: 'Skips Zod validation', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/api/messages/route.ts` লেখো যাতে `GET` মেসেজ লিস্ট দেবে এবং `POST` Zod দিয়ে `text` (`min 2`) যাচাই করে `201` ফেরত পাঠাবে।',
      briefEn:
        'Create `app/api/messages/route.ts` with `GET` listing messages and `POST` validating `text` (min 2 chars) with Zod before returning `201`.',
      tasksBn: [
        'ইন-মেমোরি `messages` অ্যারে রাখো।',
        '`GET()` অ্যারেটি JSON হিসেবে রিটার্ন করবে।',
        '`POST()` ভাঙা বডিতে `400` ও বৈধ বডিতে `201` ফেরত দেবে।',
      ],
      tasksEn: [
        'Keep an in-memory `messages` array.',
        'Return the array from `GET()`.',
        'Return `400` on invalid input and `201` on creation in `POST()`.',
      ],
      starterCode: `import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'`,
      solutionCode: `import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const msgSchema = z.object({ text: z.string().trim().min(2).max(300) })
const messages: Array<{ id: string; text: string }> = []

export async function GET() {
  return NextResponse.json(messages)
}

export async function POST(req: NextRequest) {
  const raw = await req.json().catch(() => null)
  const parsed = msgSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }
  const msg = { id: crypto.randomUUID(), text: parsed.data.text }
  messages.push(msg)
  return NextResponse.json(msg, { status: 201 })
}`,
      hintBn: 'সবসময় `parsed.data` সেভ করবে — কাঁচা `raw` অবজেক্ট নয়।',
      hintEn: 'Always store `parsed.data` rather than the raw request object.',
    },
  },
  'server-actions': {
    shortTitleBn: 'Server Actions',
    shortTitleEn: 'Server Actions',
    exercise: {
      promptBn:
        'একটি `<form action={action}>` সাবমিট করলে Server Action কীভাবে `FormData` পড়ে ও `revalidatePath()` চালায় দেখো।',
      promptEn:
        'Observe how a Server Action reads `FormData` fields and refreshes UI data via `revalidatePath()`.',
      nextExample: `'use server'
export async function createTag(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim()
  if (!name) return
  revalidatePath('/tags')
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; color: #bae6fd; }
</style>
<button onclick="add()">Simulate Form Action ("nextjs")</button>
<div id="out">Tags: [react]</div>
<script>
  const tags = ['react'];
  function add() {
    if (!tags.includes('nextjs')) tags.push('nextjs');
    document.getElementById('out').textContent = 'revalidatePath("/tags") → Tags: [' + tags.join(', ') + ']';
  }
</script>`,
      solutionCode: `'use server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const tagSchema = z.object({ name: z.string().trim().min(2).max(30) })

export async function createTagAction(formData: FormData) {
  const parsed = tagSchema.safeParse({ name: formData.get('name') })
  if (!parsed.success) return { error: 'Tag name too short' }
  // save parsed.data.name to DB
  revalidatePath('/tags')
  return { ok: true }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML ফর্ম সাবমিট করলে Server Action প্রথম প্যারামিটার হিসেবে কী পায়?',
          questionEn: 'When passed directly to `<form action={myAction}>`, what is the first argument received by `myAction`?',
          explanationBn: 'ব্রাউজার ফর্মের ইনপুটগুলো একটি স্ট্যান্ডার্ড `FormData` অবজেক্ট হিসেবে Server Action-এ পাঠায়।',
          explanationEn: 'React forwards the submitted form inputs as a standard `FormData` instance.',
          options: [
            { textBn: 'একটি `FormData` অবজেক্ট', textEn: 'A `FormData` instance', isCorrect: true },
            { textBn: 'Express `req` অবজেক্ট', textEn: 'An Express `req` object', isCorrect: false },
            { textBn: 'DOM `<form>` এলিমেন্ট', textEn: 'The raw DOM `<form>` element', isCorrect: false },
            { textBn: 'একটি `URLSearchParams` স্ট্রিং', textEn: 'A raw query string', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/actions/contact.ts` ফাইলে `sendMessageAction(formData)` Server Action লেখো যা Zod দিয়ে `email` ও `message` যাচাই করবে।',
      briefEn:
        'Create `sendMessageAction(formData)` inside `app/actions/contact.ts` (`\'use server\'`) validating `email` and `message` with Zod.',
      tasksBn: [
        'ফাইলের শীর্ষে `\'use server\'` রাখো।',
        '`email` ও `message` (`min 5`) Zod দিয়ে চেক করো।',
        'ভুল হলে `{ ok: false, error }` আর সঠিক হলে `{ ok: true }` রিটার্ন করো।',
      ],
      tasksEn: [
        'Start the module with `\'use server\'`.',
        'Validate `email` and `message` (min 5 chars) via Zod.',
        'Return `{ ok: false, error }` on failure or `{ ok: true }` on success.',
      ],
      starterCode: `'use server'
import { z } from 'zod'
export async function sendMessageAction(formData: FormData) {}`,
      solutionCode: `'use server'
import { z } from 'zod'

const contactSchema = z.object({
  email: z.string().trim().email(),
  message: z.string().trim().min(5),
})

export async function sendMessageAction(formData: FormData) {
  const parsed = contactSchema.safeParse({
    email: formData.get('email'),
    message: formData.get('message'),
  })
  if (!parsed.success) {
    return { ok: false, error: parsed.error.flatten().fieldErrors }
  }
  // persist parsed.data
  return { ok: true }
}`,
      hintBn: 'ফর্মের প্রতিটি `<input>` ও `<textarea>`-তে সঠিক `name` অ্যাট্রিবিউট থাকলে `formData.get(...)` কাজ করবে।',
      hintEn: 'Ensure each input carries a matching `name` attribute so `formData.get()` retrieves its value.',
    },
  },
  'revalidation-cache': {
    shortTitleBn: 'Revalidation & Cache',
    shortTitleEn: 'Revalidation & Cache',
    exercise: {
      promptBn:
        'একটি অ্যাডমিন সেভ হওয়ার পর `revalidateTag("tutorials", "max")` ডাকলে কোন ডেটাগুলো রিফ্রেশ হয় পরীক্ষা করো।',
      promptEn:
        'Inspect how `revalidateTag("tutorials", "max")` refreshes every fetch sharing that tag together.',
      nextExample: `// Fetch with tag
fetch(url, { next: { tags: ['tutorials'] } })
// Later, after an admin update:
revalidateTag('tutorials', 'max')`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="purge()">revalidateTag('tutorials', 'max')</button>
<pre id="out">/tutorials (tag: tutorials) → v1\\n/home (tag: tutorials) → v1\\n/pricing (no tag) → v1</pre>
<script>
  let v = 1;
  function purge() {
    v++;
    document.getElementById('out').textContent =
      '/tutorials (tag: tutorials) → v' + v + ' (refreshed!)\\n' +
      '/home (tag: tutorials) → v' + v + ' (refreshed!)\\n' +
      '/pricing (no tag) → v1 (untouched cache)';
  }
</script>`,
      solutionCode: `import { revalidatePath, revalidateTag } from 'next/cache'

export function refreshTutorialCaches(slug: string) {
  revalidateTag('tutorials', 'max')
  revalidatePath('/tutorials')
  revalidatePath(\`/tutorials/\${slug}\`)
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ব্লগ পোস্ট আপডেট হলে শুধু `/blog` এবং `/blog/[slug]` পেজ দুটো রিফ্রেশ করতে কোন ফাংশনটি সবচেয়ে সহজ?',
          questionEn: 'Which helper is the simplest way to invalidate `/blog` and `/blog/[slug]` after updating a post?',
          explanationBn: '`revalidatePath()` সরাসরি নির্দিষ্ট রুট পাথগুলোর ক্যাশ পরিষ্কার করে দেয়।',
          explanationEn: '`revalidatePath()` directly clears cached entries for exact route paths.',
          options: [
            { textBn: '`revalidatePath()`', textEn: '`revalidatePath()`', isCorrect: true },
            { textBn: '`redirect()`', textEn: '`redirect()`', isCorrect: false },
            { textBn: '`notFound()`', textEn: '`notFound()`', isCorrect: false },
            { textBn: '`useRouter()`', textEn: '`useRouter()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`revalidateArticle(slug)` হেল্পার লেখো যা `revalidateTag("articles", "max")`, `/articles` এবং `/articles/${slug}` রিভ্যালিডেট করবে।',
      briefEn:
        'Write `revalidateArticle(slug)` invoking `revalidateTag("articles", "max")` plus `revalidatePath` for `/articles` and `/articles/${slug}`.',
      tasksBn: [
        '`next/cache` থেকে `revalidatePath` ও `revalidateTag` ইমপোর্ট করো।',
        '`articles` ট্যাগটি রিভ্যালিডেট করো।',
        '`/articles` এবং ডাইনামিক `/articles/${slug}` পাথ রিভ্যালিডেট করো।',
      ],
      tasksEn: [
        'Import `revalidatePath` and `revalidateTag` from `next/cache`.',
        'Call `revalidateTag("articles", "max")`.',
        'Call `revalidatePath("/articles")` and `revalidatePath("/articles/" + slug)`.',
      ],
      starterCode: `import { revalidatePath, revalidateTag } from 'next/cache'
export function revalidateArticle(slug: string) {}`,
      solutionCode: `import { revalidatePath, revalidateTag } from 'next/cache'

export function revalidateArticle(slug: string) {
  revalidateTag('articles', 'max')
  revalidatePath('/articles')
  revalidatePath(\`/articles/\${slug}\`)
}`,
      hintBn: '`revalidatePath` ও `revalidateTag` দুটোই কেবল সার্ভার কোডে (Route Handler বা Server Action) কল করা যায়।',
      hintEn: 'Both `revalidatePath` and `revalidateTag` are server-only helpers.',
    },
  },
}
