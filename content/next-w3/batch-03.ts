import type { NextChapterDef } from './types'

export const NEXT_BATCH_03: NextChapterDef[] = [
  {
    slug: 'streaming-ssr',
    groupKey: 'next-rendering',
    sortOrder: 11,
    titleBn: 'Static vs Dynamic Rendering & Streaming',
    titleEn: 'Static vs Dynamic Rendering & Streaming',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Next.js প্রতিটি রাউটকে বিল্ডের সময়ই স্থির HTML বানায় (**Static**), অথবা প্রতিটি রিকোয়েস্টে সার্ভারে তৈরি করে (**Dynamic**)। আর কোনো অংশ ধীর হলে পুরো পেজ আটকে না রেখে **Streaming (\`<Suspense>\`)** দিয়ে তৈরি অংশগুলো আগে দেখিয়ে দেওয়া যায়!

## Static বনাম Dynamic কখন হয়?

- **Static (ডিফল্ট):** কোনো \`cookies()\`, \`headers()\`, \`searchParams\` বা \`no-store\` ফেচ নেই → সবচেয়ে দ্রুত!
- **Dynamic:** \`await cookies()\`, \`await headers()\`, \`await searchParams\` অথবা \`export const dynamic = 'force-dynamic'\` ব্যবহার করলে।

## Streaming SSR উদাহরণ

\`\`\`text
// app/shop/page.tsx
import { Suspense } from 'react'
import { ProductInfo } from '@/components/ProductInfo'
import { Reviews } from '@/components/Reviews'

export default function ProductPage() {
  return (
    <main>
      <ProductInfo />
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </main>
  )
}
\`\`\`

[[tip]]
দ্রুত লোড হওয়া অংশটা (যেমন প্রোডাক্টের নাম ও দাম) \`<Suspense>\`-এর বাইরে রাখো, আর ধীর অংশটা (যেমন রিভিউ বা রেকমেন্ডেশন) \`<Suspense>\`-এর ভেতরে রাখো — এতে ইউজার প্রথম মিলিসেকেন্ডেই আসল পেজ দেখতে পাবে!
[[/tip]]

## TryIt: Streaming Render টাইমলাইন

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; margin-bottom: 10px; }
  .box { padding: 8px 10px; border-radius: 6px; margin-bottom: 6px; background: #1e293b; border: 1px solid #334155; }
</style>

<button onclick="stream()">Start Streaming SSR</button>
<div id="hero" class="box">Header &amp; Product Info: waiting...</div>
<div id="rev" class="box">Slow Reviews (&lt;Suspense&gt;): waiting...</div>

<script>
  function stream() {
    const hero = document.getElementById('hero');
    const rev = document.getElementById('rev');
    hero.style.color = '#86efac';
    hero.textContent = '10ms → Header & Product Info streamed immediately!';
    rev.style.color = '#fcd34d';
    rev.textContent = '10ms → Fallback: Loading reviews...';
    setTimeout(() => {
      rev.style.color = '#86efac';
      rev.textContent = '800ms → Reviews streamed in! (did not block header)';
    }, 800);
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Next.js renders routes **statically** at build time whenever possible for maximum speed, and automatically switches to **dynamic** rendering when a route reads per-request data like cookies, headers, or uncached fetches. When one section is slow, **streaming with \`<Suspense>\`** ships the fast shell right away and fills in the slow pieces as they resolve.

## Static vs Dynamic Triggers

- **Static (default):** no \`cookies()\`, \`headers()\`, \`searchParams\`, or \`no-store\` fetches
- **Dynamic:** triggered by \`await cookies()\`, \`await headers()\`, \`await searchParams\`, or \`export const dynamic = 'force-dynamic'\`

## Streaming a Slow Section Independently

\`\`\`text
// app/shop/page.tsx
import { Suspense } from 'react'
import { ProductInfo } from '@/components/ProductInfo'
import { Reviews } from '@/components/Reviews'

export default function ProductPage() {
  return (
    <main>
      <ProductInfo />
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </main>
  )
}
\`\`\`

[[tip]]
Keep primary content outside \`<Suspense>\` and isolate slow secondary queries inside it so users see meaningful UI immediately rather than waiting on the slowest query.
[[/tip]]

## Try It: Streaming SSR Timeline

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; margin-bottom: 10px; }
  .box { padding: 8px 10px; border-radius: 6px; margin-bottom: 6px; background: #1e293b; border: 1px solid #334155; }
</style>

<button onclick="stream()">Start Streaming SSR</button>
<div id="hero" class="box">Header &amp; Product Info: waiting...</div>
<div id="rev" class="box">Slow Reviews (&lt;Suspense&gt;): waiting...</div>

<script>
  function stream() {
    const hero = document.getElementById('hero');
    const rev = document.getElementById('rev');
    hero.style.color = '#86efac';
    hero.textContent = '10ms → Header & Product Info streamed immediately!';
    rev.style.color = '#fcd34d';
    rev.textContent = '10ms → Fallback: Loading reviews...';
    setTimeout(() => {
      rev.style.color = '#86efac';
      rev.textContent = '800ms → Reviews streamed in! (did not block header)';
    }, 800);
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো Server Component-এ নিচের কোন API ব্যবহার করলে রাউটটি অটোমেটিক Dynamic Rendering-এ চলে যায়?',
        questionEn: 'Which Server Component API automatically opts a route into dynamic per-request rendering?',
        explanationBn: '`cookies()` বা `headers()` প্রতিটি ইউজারের জন্য আলাদা হতে পারে, তাই Next.js রাউটটিকে Dynamic করে দেয়।',
        explanationEn: 'Reading per-request APIs like `cookies()` or `headers()` forces dynamic rendering for each request.',
        options: [
          { textBn: '`await cookies()` অথবা `await headers()`', textEn: '`await cookies()` or `await headers()`', isCorrect: true },
          { textBn: 'একটি সাধারণ `<div>` রেন্ডার করা', textEn: 'Rendering a plain `<div>`', isCorrect: false },
          { textBn: 'Tailwind ক্লাস ব্যবহার করা', textEn: 'Using Tailwind utility classes', isCorrect: false },
          { textBn: '`<Link href="/about">` রাখা', textEn: 'Adding a `<Link href="/about">`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ডাটাবেস-নির্ভর পেজগুলো Vercel বিল্ডের সময় টাইমআউট এড়াতে `generateStaticParams()`-এ কী রিটার্ন করা হয়?',
        questionEn: 'If a dynamic route depends on a live database during build, what keeps builds fast when opting out of pre-rendering?',
        explanationBn: '`generateStaticParams()` থেকে খালি অ্যারে `return []` করলে বিল্ডের সময় হাজার পেজ প্রি-রেন্ডার না করে প্রথম ভিজিটে অন-ডিমান্ড তৈরি হয়।',
        explanationEn: 'Returning `[]` from `generateStaticParams()` avoids build-time database loops and renders routes on demand.',
        options: [
          { textBn: '`return []` (অন-ডিমান্ড রেন্ডারিংয়ের জন্য)', textEn: '`return []` to render pages on demand', isCorrect: true },
          { textBn: '`throw new Error()`', textEn: '`throw new Error()`', isCorrect: false },
          { textBn: '`return null`', textEn: '`return null`', isCorrect: false },
          { textBn: '`return Infinity`', textEn: '`return Infinity`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'images-fonts',
    groupKey: 'next-rendering',
    sortOrder: 12,
    titleBn: '`next/image` & `next/font` Optimization',
    titleEn: '`next/image` & `next/font` Optimization',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় আন-অপটিমাইজড ছবি ও কাস্টম Google ফন্টের কারণে ওয়েবসাইটের গতি ও Core Web Vitals (CLS/LCP) নষ্ট হয়। Next.js-এ বিল্ট-ইন **\`next/image\`** এবং **\`next/font\`** ব্যবহার করলে এগুলো অটোমেটিক অপটিমাইজ হয়ে যায়!

## \`next/image\` দিয়ে স্মার্ট ইমেজ লোডিং

\`\`\`text
import Image from 'next/image'

export function HeroBanner() {
  return (
    <Image
      src="/hero.jpg"
      alt="DevSchool workspace"
      width={1200}
      height={630}
      priority // above-the-fold হিরো ছবির জন্য!
      className="rounded-xl object-cover"
    />
  )
}
\`\`\`

## \`next/font/google\` দিয়ে জিরো লেআউট শিফট ফন্ট

\`\`\`text
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
\`\`\`

[[important]]
বাইরের ডোমেইনের ছবি (যেমন \`https://images.unsplash.com/...\`) \`<Image>\` দিয়ে দেখাতে হলে অবশ্যই \`next.config.ts\` ফাইলে \`images.remotePatterns\` যুক্ত করবে।
[[/important]]

## TryIt: \`<img>\` বনাম \`next/image\` তুলনা

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; margin-right: 6px; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; font-weight: 800; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.6; }
</style>

<button id="b-raw" class="on" onclick="sw('raw')">Plain &lt;img&gt;</button>
<button id="b-opt" onclick="sw('opt')">next/image</button>
<pre id="out"></pre>

<script>
  const map = {
    raw: 'Format: 2.4 MB PNG\\nLazy load: manual\\nLayout shift (CLS): HIGH without width/height',
    opt: 'Format: ~90 KB AVIF/WebP (auto!)\\nLazy load: built-in by default\\nLayout shift (CLS): 0 (reserved space)',
  };
  function sw(k) {
    document.getElementById('b-raw').className = k === 'raw' ? 'on' : '';
    document.getElementById('b-opt').className = k === 'opt' ? 'on' : '';
    document.getElementById('out').textContent = map[k];
  }
  sw('raw');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Oversized images and late-loading web fonts ruin perceived speed and layout stability (CLS). Next.js ships **\`next/image\`** for automatic resizing, modern formats, and lazy loading, plus **\`next/font\`** to self-host fonts with zero external layout flicker.

## Optimized Images with \`next/image\`

\`\`\`text
import Image from 'next/image'

export function HeroBanner() {
  return (
    <Image
      src="/hero.jpg"
      alt="DevSchool workspace"
      width={1200}
      height={630}
      priority // preload above-the-fold hero imagery
      className="rounded-xl object-cover"
    />
  )
}
\`\`\`

## Self-Hosted Fonts with \`next/font/google\`

\`\`\`text
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
\`\`\`

[[important]]
To load images from external domains via \`<Image>\`, explicitly allowlist their hostnames under \`images.remotePatterns\` inside \`next.config.ts\`.
[[/important]]

## Try It: Plain \`<img>\` vs \`next/image\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; margin-right: 6px; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; font-weight: 800; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.6; }
</style>

<button id="b-raw" class="on" onclick="sw('raw')">Plain &lt;img&gt;</button>
<button id="b-opt" onclick="sw('opt')">next/image</button>
<pre id="out"></pre>

<script>
  const map = {
    raw: 'Format: 2.4 MB PNG\\nLazy load: manual\\nLayout shift (CLS): HIGH without width/height',
    opt: 'Format: ~90 KB AVIF/WebP (auto!)\\nLazy load: built-in by default\\nLayout shift (CLS): 0 (reserved space)',
  };
  function sw(k) {
    document.getElementById('b-raw').className = k === 'raw' ? 'on' : '';
    document.getElementById('b-opt').className = k === 'opt' ? 'on' : '';
    document.getElementById('out').textContent = map[k];
  }
  sw('raw');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাইরের কোনো CDN ডোমেইন থেকে `<Image>` ব্যবহার করতে হলে `next.config.ts` ফাইলে কী যোগ করতে হয়?',
        questionEn: 'What must be configured in `next.config.ts` before loading external CDN images with `next/image`?',
        explanationBn: 'নিরাপত্তার জন্য Next.js কেবল `images.remotePatterns`-এ অনুমোদিত ডোমেইনগুলোই অপটিমাইজ করে।',
        explanationEn: 'For security, Next.js requires external hostnames to be allowlisted in `images.remotePatterns`.',
        options: [
          { textBn: '`images.remotePatterns`', textEn: '`images.remotePatterns`', isCorrect: true },
          { textBn: '`fonts.allowAll`', textEn: '`fonts.allowAll`', isCorrect: false },
          { textBn: '`cors.origins`', textEn: '`cors.origins`', isCorrect: false },
          { textBn: '`static.urls`', textEn: '`static.urls`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পেজ খোলার সাথে সাথেই স্ক্রিনের উপরে থাকা (above-the-fold) হিরো `<Image>`-এ কোন প্রপটি দিলে LCP ভালো হয়?',
        questionEn: 'Which prop tells `next/image` to preload an above-the-fold hero image for better LCP?',
        explanationBn: '`priority` প্রপ দিলে ছবিটি lazy-load না করে সবার আগে প্রিলোড হয়, ফলে Largest Contentful Paint (LCP) দ্রুত হয়।',
        explanationEn: 'Setting `priority` disables lazy loading and preloads the image immediately for faster LCP.',
        options: [
          { textBn: '`priority`', textEn: '`priority`', isCorrect: true },
          { textBn: '`defer`', textEn: '`defer`', isCorrect: false },
          { textBn: '`lazy`', textEn: '`lazy`', isCorrect: false },
          { textBn: '`unoptimized`', textEn: '`unoptimized`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'route-handlers',
    groupKey: 'next-fullstack',
    sortOrder: 13,
    titleBn: 'API Route Handlers (`route.ts`)',
    titleEn: 'API Route Handlers (`route.ts`)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আলাদা Express সার্ভার না বানিয়েই Next.js-এর ভেতরেই **\`app/api/**/route.ts\`** দিয়ে REST API তৈরি করা যায়! এখানে স্ট্যান্ডার্ড Web \`Request\` ও \`NextResponse\` অবজেক্ট ব্যবহার করা হয়।

## \`GET\` ও \`POST\` Route Handler

\`\`\`text
// app/api/notes/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({ title: z.string().trim().min(2) })
const notes: Array<{ id: string; title: string }> = []

export async function GET() {
  return NextResponse.json(notes)
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }
  const note = { id: crypto.randomUUID(), title: parsed.data.title }
  notes.push(note)
  return NextResponse.json(note, { status: 201 })
}
\`\`\`

## ডাইনামিক \`app/api/notes/[id]/route.ts\`

\`\`\`text
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params // এখানেও params একটি Promise!
  return NextResponse.json({ deleted: id })
}
\`\`\`

[[tip]]
Webhook রিসিভ করা, মোবাইল অ্যাপ বা বাইরের ক্লায়েন্টের জন্য JSON API বানাতে \`route.ts\` ব্যবহার করবে — আর শুধু নিজের Next.js পেজের ফর্ম সাবমিটের জন্য পরের লেসনের **Server Actions** আরও সহজ!
[[/tip]]

## TryIt: Route Handler রিকোয়েস্ট টেস্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="call('GET')">GET /api/notes</button>
<button onclick="call('POST')">POST /api/notes</button>
<button onclick="call('BAD')">POST invalid JSON</button>
<pre id="out">Click to test route.ts</pre>

<script>
  const res = {
    GET: '200 OK\\n[{ "id": "1", "title": "First note" }]',
    POST: '201 Created\\n{ "id": "2", "title": "Hello Route Handler" }',
    BAD: '400 Bad Request\\n{ "error": { "title": ["String must contain at least 2 character(s)"] } }',
  };
  function call(k) { document.getElementById('out').textContent = res[k]; }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Build REST endpoints directly inside your Next.js app using **\`app/api/**/route.ts\`**. Route Handlers use standard Web \`Request\` and \`NextResponse\` APIs, so you often do not need a separate Express server for webhooks, mobile APIs, or JSON endpoints.

## \`GET\` & \`POST\` Route Handlers

\`\`\`text
// app/api/notes/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({ title: z.string().trim().min(2) })
const notes: Array<{ id: string; title: string }> = []

export async function GET() {
  return NextResponse.json(notes)
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }
  const note = { id: crypto.randomUUID(), title: parsed.data.title }
  notes.push(note)
  return NextResponse.json(note, { status: 201 })
}
\`\`\`

## Dynamic \`app/api/notes/[id]/route.ts\`

\`\`\`text
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params // Promise in Next.js 15/16
  return NextResponse.json({ deleted: id })
}
\`\`\`

[[tip]]
Use \`route.ts\` for external HTTP callers, webhooks, and mobile apps. For mutations triggered directly from your own React forms, **Server Actions** (next lesson) cut out manual fetch boilerplate.
[[/tip]]

## Try It: Route Handler Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="call('GET')">GET /api/notes</button>
<button onclick="call('POST')">POST /api/notes</button>
<button onclick="call('BAD')">POST invalid JSON</button>
<pre id="out">Click to test route.ts</pre>

<script>
  const res = {
    GET: '200 OK\\n[{ "id": "1", "title": "First note" }]',
    POST: '201 Created\\n{ "id": "2", "title": "Hello Route Handler" }',
    BAD: '400 Bad Request\\n{ "error": { "title": ["String must contain at least 2 character(s)"] } }',
  };
  function call(k) { document.getElementById('out').textContent = res[k]; }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js Route Handler-এ `201` স্ট্যাটাস কোডসহ JSON রেসপন্স পাঠানোর সঠিক পদ্ধতি কোনটি?',
        questionEn: 'How do you return JSON with HTTP status `201` from a Next.js `route.ts` handler?',
        explanationBn: '`NextResponse.json(data, { status: 201 })` ডেটাকে JSON করে ও সঠিক স্ট্যাটাস হেডার সেট করে পাঠায়।',
        explanationEn: 'Pass `{ status: 201 }` as the second argument to `NextResponse.json()`.',
        options: [
          { textBn: '`NextResponse.json(data, { status: 201 })`', textEn: '`NextResponse.json(data, { status: 201 })`', isCorrect: true },
          { textBn: '`res.status(201).json(data)`', textEn: '`res.status(201).json(data)`', isCorrect: false },
          { textBn: '`return { status: 201, data }`', textEn: '`return { status: 201, data }`', isCorrect: false },
          { textBn: '`Response.ok(data)`', textEn: '`Response.ok(data)`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Route Handler ফাইলে HTTP মেথড ফাংশনগুলোর নাম কেমন হতে হয়?',
        questionEn: 'How must HTTP method handler functions be named and exported inside `route.ts`?',
        explanationBn: 'বড় হাতের নাম — যেমন `export async function GET()`, `POST()`, `PATCH()`, `DELETE()`।',
        explanationEn: 'Export named functions using uppercase HTTP verbs: `GET`, `POST`, `PATCH`, `DELETE`, etc.',
        options: [
          { textBn: 'বড় হাতের named export (`GET`, `POST`, `DELETE`)', textEn: 'Uppercase named exports (`GET`, `POST`, `DELETE`)', isCorrect: true },
          { textBn: 'ছোট হাতের default export (`export default function get`)', textEn: 'Lowercase default export (`export default function get`)', isCorrect: false },
          { textBn: '`handleRequest()` নামে একটি ফাংশন', textEn: 'A single `handleRequest()` function', isCorrect: false },
          { textBn: '`app.get()` রেজিস্ট্রেশন', textEn: 'Calling `app.get()` globally', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'server-actions',
    groupKey: 'next-fullstack',
    sortOrder: 14,
    titleBn: 'Server Actions & Forms',
    titleEn: 'Server Actions & Forms',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ \`<form>\` সাবমিট করার জন্য আর ম্যানুয়ালি \`fetch('/api/...')\` লিখতে হবে না! **Server Actions** (\`'use server'\`) দিয়ে সরাসরি সার্ভারে থাকা async ফাংশনকে \`<form action={...}>\`-এ জুড়ে দেওয়া যায় — আর সাথে সাথে ডাটাবেস আপডেট ও পেজ রিফ্রেশ হয়ে যায়!

## একটি নিরাপদ Server Action

\`\`\`text
// app/actions/notes.ts
'use server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const schema = z.object({ title: z.string().trim().min(2) })

export async function addNoteAction(formData: FormData) {
  const parsed = schema.safeParse({ title: formData.get('title') })
  if (!parsed.success) return { error: 'Title must be at least 2 chars' }

  // এখানে সরাসরি prisma.note.create(...) চালাতে পারবে!
  revalidatePath('/notes')
  return { ok: true }
}
\`\`\`

## ফর্মে যুক্ত করা

\`\`\`text
// app/notes/page.tsx
import { addNoteAction } from '@/app/actions/notes'

export default function NotesPage() {
  return (
    <form action={addNoteAction}>
      <input name="title" required placeholder="New note..." />
      <button type="submit">Save Note</button>
    </form>
  )
}
\`\`\`

[[important]]
Server Action হলো ব্রাউজার থেকে কলযোগ্য একটি HTTP POST এন্ডপয়েন্ট! তাই প্রতিটি Server Action-এর ভেতরেই **auth চেক** ও **Zod ভ্যালিডেশন** করা বাধ্যতামূলক।
[[/important]]

## TryIt: Server Action ফর্ম সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  form { display: flex; gap: 6px; margin-bottom: 10px; }
  input { flex: 1; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 12px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<form onsubmit="submitAction(event)">
  <input id="t" placeholder="Enter note title..." />
  <button type="submit">Submit</button>
</form>
<pre id="out">Submit triggers 'use server' action + revalidatePath('/notes')</pre>

<script>
  function submitAction(e) {
    e.preventDefault();
    const val = document.getElementById('t').value.trim();
    const out = document.getElementById('out');
    if (val.length < 2) {
      out.style.color = '#fca5a5';
      out.textContent = '{ error: "Title must be at least 2 chars" }';
      return;
    }
    out.style.color = '#86efac';
    out.textContent = '1. POST Server Action\\n2. Saved "' + val + '" on server\\n3. revalidatePath("/notes") refreshed UI!';
    document.getElementById('t').value = '';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Skip manual \`fetch('/api/...')\` wiring for form submissions. **Server Actions**—async functions marked with **\`'use server'\`**—attach straight to React \`<form action={...}>\` elements, run safely on the server, mutate your database, and revalidate cached routes in one round trip.

## Writing a Validated Server Action

\`\`\`text
// app/actions/notes.ts
'use server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const schema = z.object({ title: z.string().trim().min(2) })

export async function addNoteAction(formData: FormData) {
  const parsed = schema.safeParse({ title: formData.get('title') })
  if (!parsed.success) return { error: 'Title must be at least 2 chars' }

  // Safe to run prisma.note.create(...) right here
  revalidatePath('/notes')
  return { ok: true }
}
\`\`\`

## Calling It from a Form

\`\`\`text
// app/notes/page.tsx
import { addNoteAction } from '@/app/actions/notes'

export default function NotesPage() {
  return (
    <form action={addNoteAction}>
      <input name="title" required placeholder="New note..." />
      <button type="submit">Save Note</button>
    </form>
  )
}
\`\`\`

[[important]]
Remember that every exported Server Action is reachable as a public POST endpoint—always check **authentication/authorization** and validate \`FormData\` with **Zod** inside it!
[[/important]]

## Try It: Server Action Form Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  form { display: flex; gap: 6px; margin-bottom: 10px; }
  input { flex: 1; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 12px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<form onsubmit="submitAction(event)">
  <input id="t" placeholder="Enter note title..." />
  <button type="submit">Submit</button>
</form>
<pre id="out">Submit triggers 'use server' action + revalidatePath('/notes')</pre>

<script>
  function submitAction(e) {
    e.preventDefault();
    const val = document.getElementById('t').value.trim();
    const out = document.getElementById('out');
    if (val.length < 2) {
      out.style.color = '#fca5a5';
      out.textContent = '{ error: "Title must be at least 2 chars" }';
      return;
    }
    out.style.color = '#86efac';
    out.textContent = '1. POST Server Action\\n2. Saved "' + val + '" on server\\n3. revalidatePath("/notes") refreshed UI!';
    document.getElementById('t').value = '';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Server Action ফাংশনগুলোর ফাইল বা ফাংশনের শুরুতে কোন directive লিখতে হয়?',
        questionEn: 'Which directive identifies an async function or module as a Next.js Server Action?',
        explanationBn: '`\'use server\'` directive Next.js-কে জানায় যে এই async ফাংশনগুলো কেবল সার্ভারেই চলবে।',
        explanationEn: 'Placing `\'use server\'` at the top of a file or async function declares it as a Server Action.',
        options: [
          { textBn: '`\'use server\'`', textEn: '`\'use server\'`', isCorrect: true },
          { textBn: '`\'use client\'`', textEn: '`\'use client\'`', isCorrect: false },
          { textBn: '`\'use form\'`', textEn: '`\'use form\'`', isCorrect: false },
          { textBn: '`\'use post\'`', textEn: '`\'use post\'`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো Server Action থেকে ডাটাবেসে নতুন ডেটা সেভ করলেও কেন auth ও Zod ভ্যালিডেশন বাদ দেওয়া যাবে না?',
        questionEn: 'Why must every Server Action still enforce authentication and Zod input validation?',
        explanationBn: 'Server Action গুলো নেটওয়ার্কে POST এন্ডপয়েন্ট হিসেবে এক্সপোজড থাকে — তাই যে কেউ ফর্মের বাইরে থেকেও কল করতে পারে।',
        explanationEn: 'Server Actions compile to callable HTTP POST endpoints, so untrusted clients can invoke them directly.',
        options: [
          { textBn: 'এগুলো সরাসরি কলযোগ্য POST এন্ডপয়েন্ট হিসেবে কাজ করে', textEn: 'They are exposed as callable HTTP POST endpoints', isCorrect: true },
          { textBn: 'HTML ফর্ম কখনো সাবমিট হয় না', textEn: 'HTML forms never send data otherwise', isCorrect: false },
          { textBn: 'TypeScript সব সময় এরর দেয়', textEn: 'TypeScript refuses to compile without Zod', isCorrect: false },
          { textBn: 'এটি CSS স্টাইল নষ্ট করে', textEn: 'It breaks Tailwind styles', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'revalidation-cache',
    groupKey: 'next-fullstack',
    sortOrder: 15,
    titleBn: '`revalidatePath`, `revalidateTag` & Caching',
    titleEn: '`revalidatePath`, `revalidateTag` & Caching',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `তুমি যখন ডাটাবেসে কোনো টিউটোরিয়াল বা ব্লগ পোস্ট আপডেট করো, তখন ক্যাশ করা পুরোনো পেজটা যেন সাথে সাথে তাজা হয়ে যায় — এই কাজটিই Next.js-এ **\`revalidatePath()\`** এবং **\`revalidateTag()\`** দিয়ে করা হয়!

## \`revalidatePath\` বনাম \`revalidateTag\`

\`\`\`text
import { revalidatePath, revalidateTag } from 'next/cache'

// ১. নির্দিষ্ট URL পেজের ক্যাশ রিফ্রেশ করা
revalidatePath('/blog')
revalidatePath('/blog/my-post')

// ২. ট্যাগযুক্ত সব fetch() কল একসাথে রিফ্রেশ করা
// (fetch এর সময় { next: { tags: ['posts'] } } দেওয়া থাকতে হবে)
revalidateTag('posts', 'max')
\`\`\`

[[tip]]
অ্যাডমিন প্যানেল থেকে নতুন ডেটা সিঙ্ক বা সেভ করার পর \`revalidatePath()\` কল করলে পুরো সাইট আবার বিল্ড না করেই সাথে সাথে লাইভ Vercel পেজ আপডেট হয়ে যায়!
[[/tip]]

## TryIt: অন-ডিমান্ড ক্যাশ ইনভ্যালিডেশন সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="updateDb()">Update Post in DB</button>
<button class="alt" onclick="reval()">revalidatePath('/blog')</button>
<pre id="out">DB: v1 | Cached /blog page: v1</pre>

<script>
  let db = 1, cache = 1;
  function updateDb() {
    db++;
    document.getElementById('out').style.color = '#fcd34d';
    document.getElementById('out').textContent = 'DB: v' + db + ' | Cached /blog page: v' + cache + ' (stale!)';
  }
  function reval() {
    cache = db;
    document.getElementById('out').style.color = '#86efac';
    document.getElementById('out').textContent = 'DB: v' + db + ' | Cached /blog page: v' + cache + ' (freshly revalidated!)';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When content changes in your database, users should see fresh data without waiting for a full redeploy. Next.js gives you on-demand cache invalidation through **\`revalidatePath()\`** (for specific routes) and **\`revalidateTag()\`** (for tagged data groups).

## Path vs Tag Revalidation

\`\`\`text
import { revalidatePath, revalidateTag } from 'next/cache'

// 1. Refresh specific routes
revalidatePath('/blog')
revalidatePath('/blog/my-post')

// 2. Refresh all fetch calls sharing a cache tag
// (tagged via { next: { tags: ['posts'] } })
revalidateTag('posts', 'max')
\`\`\`

[[tip]]
Calling \`revalidatePath()\` right after an admin save or sync endpoint refreshes live production pages instantly—no rebuild needed.
[[/tip]]

## Try It: On-Demand Cache Revalidation Demo

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button onclick="updateDb()">Update Post in DB</button>
<button class="alt" onclick="reval()">revalidatePath('/blog')</button>
<pre id="out">DB: v1 | Cached /blog page: v1</pre>

<script>
  let db = 1, cache = 1;
  function updateDb() {
    db++;
    document.getElementById('out').style.color = '#fcd34d';
    document.getElementById('out').textContent = 'DB: v' + db + ' | Cached /blog page: v' + cache + ' (stale!)';
  }
  function reval() {
    cache = db;
    document.getElementById('out').style.color = '#86efac';
    document.getElementById('out').textContent = 'DB: v' + db + ' | Cached /blog page: v' + cache + ' (freshly revalidated!)';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো একটি নির্দিষ্ট URL পাথ (যেমন `/tutorials`) এর ক্যাশ তাৎক্ষণিক রিফ্রেশ করতে কোন ফাংশন কল করবে?',
        questionEn: 'Which helper from `next/cache` invalidates the cached output for a specific route like `/tutorials`?',
        explanationBn: '`revalidatePath(\'/tutorials\')` ওই নির্দিষ্ট পেজটির ক্যাশ মুছে পরের ভিজিটে তাজা HTML তৈরি করে।',
        explanationEn: '`revalidatePath(\'/tutorials\')` purges the cached entry for that exact route path.',
        options: [
          { textBn: '`revalidatePath("/tutorials")`', textEn: '`revalidatePath("/tutorials")`', isCorrect: true },
          { textBn: '`clearRoute("/tutorials")`', textEn: '`clearRoute("/tutorials")`', isCorrect: false },
          { textBn: '`window.location.reload()`', textEn: '`window.location.reload()`', isCorrect: false },
          { textBn: '`fetch.reset("/tutorials")`', textEn: '`fetch.reset("/tutorials")`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`revalidateTag("posts", "max")` ব্যবহার করে একাধিক পেজের ক্যাশ একসাথে রিফ্রেশ করতে আগে কী করতে হয়?',
        questionEn: 'What is required before `revalidateTag("posts", "max")` can invalidate multiple fetches together?',
        explanationBn: 'সংশ্লিষ্ট `fetch()` কলগুলোতে `{ next: { tags: ["posts"] } }` ট্যাগটি যুক্ত থাকতে হয়।',
        explanationEn: 'The relevant `fetch()` requests must opt in with `{ next: { tags: ["posts"] } }`.',
        options: [
          { textBn: '`fetch()` কলে `{ next: { tags: ["posts"] } }` দিতে হয়', textEn: 'Tag the `fetch()` calls with `{ next: { tags: ["posts"] } }`', isCorrect: true },
          { textBn: 'প্রতিটি ফোল্ডারে `tag.json` বানাতে হয়', textEn: 'Create a `tag.json` file in each folder', isCorrect: false },
          { textBn: 'সার্ভার রিস্টার্ট করতে হয়', textEn: 'Restart the production server', isCorrect: false },
          { textBn: '`use client` যোগ করতে হয়', textEn: 'Add `\'use client\'` to every page', isCorrect: false },
        ],
      },
    ],
  },
]
