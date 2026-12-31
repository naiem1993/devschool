import type { NextPracticeDef } from './types'

export const NEXT_PRACTICE_B4_05: Record<string, NextPracticeDef> = {
  'proxy-middleware': {
    shortTitleBn: 'Proxy & Redirects',
    shortTitleEn: 'Proxy & Redirects',
    exercise: {
      promptBn:
        'একটি `proxy.ts` রিকোয়েস্ট গেট কীভাবে কুকি চেক করে `/dashboard` থেকে `/login`-এ রিডাইরেক্ট করে অথবা কাস্টম হেডার যোগ করে তা পরীক্ষা করো।',
      promptEn:
        'Test how a `proxy.ts` gate checks cookies to redirect `/dashboard` requests to `/login` or attach custom headers.',
      nextExample: `// proxy.ts (Next.js 16)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(req: NextRequest) {
  const token = req.cookies.get('session')?.value
  if (req.nextUrl.pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
  return NextResponse.next()
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="run(false)">No Cookie</button>
<button onclick="run(true)">With Cookie</button>
<pre id="out">Simulate proxy.ts decision</pre>
<script>
  function run(ok) {
    document.getElementById('out').textContent = ok
      ? 'NextResponse.next() → Allow /dashboard (x-checked: 1)'
      : '307 Temporary Redirect → /login';
  }
</script>`,
      solutionCode: `import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(req: NextRequest) {
  const token = req.cookies.get('session')?.value
  if (req.nextUrl.pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
  const res = NextResponse.next()
  res.headers.set('x-checked', '1')
  return res
}

export const config = {
  matcher: ['/dashboard/:path*'],
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `proxy.ts` বা `middleware.ts` ফাইল কাজ করার পরও কেন Server Action-এর ভেতরে auth চেক রাখতে হয়?',
          questionEn: 'Why must Server Actions still verify authentication even when `proxy.ts` redirects unauthenticated users?',
          explanationBn: 'রুট-লেভেল রিডাইরেক্ট কেবল প্রাথমিক গেট — প্রতিটি Server Action ও API রাউট সরাসরি কলযোগ্য হওয়ায় সেগুলোতে নিজস্ব auth যাচাই জরুরি।',
          explanationEn: 'Server Actions and Route Handlers are directly callable endpoints, so each needs defense-in-depth auth checks.',
          options: [
            { textBn: 'Server Action সরাসরি POST কল করা যায়, তাই ভেতরেও চেক জরুরি', textEn: 'Defense in depth: actions are directly callable endpoints', isCorrect: true },
            { textBn: '`proxy.ts` কখনো POST রিকোয়েস্টে চলে না', textEn: '`proxy.ts` only runs in development mode', isCorrect: false },
            { textBn: 'রিডাইরেক্ট করলে ব্রাউজার বন্ধ হয়ে যায়', textEn: 'Redirects crash client components', isCorrect: false },
            { textBn: 'এটি CSS ফাইল লোড করে না', textEn: 'It prevents CSS loading', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `proxy.ts` লেখো যা `/admin/:path*` রিকোয়েস্টে `role` কুকি না থাকলে `/login`-এ পাঠাবে এবং থাকলে `x-admin-gate: pass` হেডার যোগ করবে।',
      briefEn:
        'Write a `proxy.ts` that redirects `/admin/:path*` requests missing a `session` cookie to `/login` and attaches `x-admin-gate: pass` otherwise.',
      tasksBn: [
        'প্রজেক্ট রুটে `proxy(request: NextRequest)` ফাংশন এক্সপোর্ট করো।',
        '`session` কুকি না থাকলে `NextResponse.redirect(new URL(\'/login\', request.url))` রিটার্ন করো।',
        'কুকি থাকলে `NextResponse.next()`-এ `x-admin-gate: pass` হেডার সেট করো।',
        '`config.matcher`-এ `[\'/admin/:path*\']` স্কোপ দাও।',
      ],
      tasksEn: [
        'Export `proxy(request: NextRequest)` at the project root.',
        'Redirect missing `session` cookies via `NextResponse.redirect(new URL(\'/login\', request.url))`.',
        'Attach header `x-admin-gate: pass` to `NextResponse.next()` when present.',
        'Scope execution with `export const config = { matcher: [\'/admin/:path*\'] }`.',
      ],
      starterCode: `import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // TODO: check session cookie & add header
  return NextResponse.next()
}`,
      solutionCode: `import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const session = request.cookies.get('session')?.value
  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  const res = NextResponse.next()
  res.headers.set('x-admin-gate', 'pass')
  return res
}

export const config = {
  matcher: ['/admin/:path*'],
}`,
      hintBn: '`request.cookies.get(\'session\')?.value` পড়ে শূন্য হলে `new URL(\'/login\', request.url)` দিয়ে রিডাইরেক্ট করো।',
      hintEn: 'Read `request.cookies.get(\'session\')?.value` and build the redirect URL with `new URL(\'/login\', request.url)`.',
    },
  },
  'metadata-seo': {
    shortTitleBn: 'Metadata & SEO',
    shortTitleEn: 'Metadata & SEO',
    exercise: {
      promptBn:
        'একটি ডাইনামিক `generateMetadata` ফাংশন কীভাবে পোস্টের টাইটেল ও OpenGraph কার্ড তৈরি করে তা প্রিভিউ করো।',
      promptEn:
        'Preview how `generateMetadata` dynamically populates page title and OpenGraph descriptions from route params.',
      nextExample: `export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return {
    title: slug.replaceAll('-', ' '),
    description: \`Tutorial guide for \${slug}\`,
  }
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; padding: 6px 8px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #f8fafc; margin-bottom: 8px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<input id="slug" value="nextjs-metadata-api" oninput="upd()" />
<pre id="out"></pre>
<script>
  function upd() {
    const s = document.getElementById('slug').value.trim() || 'home';
    document.getElementById('out').textContent =
      '<title>' + s.replaceAll('-', ' ') + ' | DevSchool</title>\\n<meta name="description" content="Tutorial guide for ' + s + '" />';
  }
  upd();
</script>`,
      solutionCode: `import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const label = slug.replaceAll('-', ' ')
  return {
    title: label,
    description: \`Tutorial guide for \${label}\`,
    openGraph: { title: label, description: \`Read \${label} on DevSchool\` },
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Next.js App Router-এ অটোমেটিক `/sitemap.xml` তৈরি করতে কোন ফাইলটি যোগ করবে?',
          questionEn: 'Which file convention automatically serves `/sitemap.xml` in the Next.js App Router?',
          explanationBn: '`app/sitemap.ts` থেকে URL অ্যারে রিটার্ন করলেই Next.js স্বয়ংক্রিয়ভাবে `/sitemap.xml` সার্ভ করে।',
          explanationEn: 'Exporting a default function from `app/sitemap.ts` generates `/sitemap.xml` automatically.',
          options: [
            { textBn: '`app/sitemap.ts`', textEn: '`app/sitemap.ts`', isCorrect: true },
            { textBn: '`public/map.tsx`', textEn: '`public/map.tsx`', isCorrect: false },
            { textBn: '`app/seo.config.js`', textEn: '`app/seo.config.js`', isCorrect: false },
            { textBn: '`next/head.ts`', textEn: '`next/head.ts`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/courses/[slug]/page.tsx`-এর জন্য `generateMetadata` লেখো যা async `params` await করে `title`, `description`, ও `openGraph` রিটার্ন করবে।',
      briefEn:
        'Write `generateMetadata` for `app/courses/[slug]/page.tsx` that awaits `params` and returns `title`, `description`, and `openGraph`.',
      tasksBn: [
        '`params: Promise<{ slug: string }>` টাইপ দিয়ে `await params` করো।',
        'কোর্স না পাওয়া গেলে `{ title: \'Course Not Found\' }` রিটার্ন করো।',
        'পাওয়া গেলে `title`, `description` এবং `openGraph` অবজেক্ট রিটার্ন করো।',
      ],
      tasksEn: [
        'Type `params` as `Promise<{ slug: string }>` and await it.',
        'Return `{ title: \'Course Not Found\' }` when no course matches.',
        'Return `title`, `description`, and `openGraph` fields for valid courses.',
      ],
      starterCode: `import type { Metadata } from 'next'

async function findCourse(slug: string) {
  return slug === 'nextjs' ? { title: 'Next.js App Router', summary: 'Build full-stack React apps.' } : null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  // TODO
  return {}
}`,
      solutionCode: `import type { Metadata } from 'next'

async function findCourse(slug: string) {
  return slug === 'nextjs' ? { title: 'Next.js App Router', summary: 'Build full-stack React apps.' } : null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const course = await findCourse(slug)
  if (!course) return { title: 'Course Not Found' }
  return {
    title: course.title,
    description: course.summary,
    openGraph: { title: course.title, description: course.summary },
  }
}`,
      hintBn: 'প্রথমে `const { slug } = await params` লিখে `findCourse(slug)`-এর রেজাল্ট যাচাই করো।',
      hintEn: 'Start with `const { slug } = await params` and handle the `null` case cleanly.',
    },
  },
  'auth-sessions': {
    shortTitleBn: 'Auth & Sessions',
    shortTitleEn: 'Auth & Sessions',
    exercise: {
      promptBn:
        'একটি `requireUser()` এবং `requireAdmin()` হেল্পার কীভাবে কুকি পড়ে অননুমোদিত রিকোয়েস্ট ব্লক করে তা পরীক্ষা করো।',
      promptEn:
        'Explore how `requireUser()` and `requireAdmin()` gate access using an `HttpOnly` session cookie.',
      nextExample: `import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function requireSession() {
  const sid = (await cookies()).get('session')?.value
  if (!sid) redirect('/login')
  return sid
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="sim('none')">No session</button>
<button onclick="sim('user')">Role: USER</button>
<button onclick="sim('admin')">Role: ADMIN</button>
<pre id="out">Select a session state</pre>
<script>
  function sim(s) {
    const out = document.getElementById('out');
    if (s === 'none') out.textContent = 'redirect("/login") — missing HttpOnly cookie';
    else if (s === 'user') out.textContent = '403 / redirect("/unauthorized") — requires ADMIN';
    else out.textContent = '200 OK — Admin session verified on server!';
  }
</script>`,
      solutionCode: `import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function requireAdmin(lookup: (token: string) => Promise<{ role: string } | null>) {
  const token = (await cookies()).get('session')?.value
  if (!token) redirect('/login')
  const user = await lookup(token)
  if (!user || user.role !== 'ADMIN') redirect('/unauthorized')
  return user
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Next.js অ্যাপে লগইন সেশন টোকেন `localStorage`-এর বদলে কোথায় রাখা সবচেয়ে নিরাপদ?',
          questionEn: 'Where should a production Next.js app store session tokens instead of `localStorage`?',
          explanationBn: '`HttpOnly`, `Secure`, `SameSite=Lax` কুকি ব্রাউজার JavaScript থেকে লুকানো থাকে, ফলে XSS আক্রমণ থেকে নিরাপদ।',
          explanationEn: 'An `HttpOnly`, `Secure`, `SameSite=Lax` cookie shields session tokens from XSS scripts.',
          options: [
            { textBn: '`HttpOnly`, `Secure`, `SameSite=Lax` কুকিতে', textEn: 'In an `HttpOnly`, `Secure`, `SameSite=Lax` cookie', isCorrect: true },
            { textBn: 'URL query string (`?token=...`)-এ', textEn: 'In the URL query string (`?token=...`)', isCorrect: false },
            { textBn: 'গ্লোবাল `window.token`-এ', textEn: 'In a global `window.token` variable', isCorrect: false },
            { textBn: 'পাবলিক `NEXT_PUBLIC_TOKEN`-এ', textEn: 'In `NEXT_PUBLIC_TOKEN`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`lib/dal.ts`-এ একটি `requireRole(allowedRole)` হেল্পার লেখো যা `cookies()` পড়ে লগইন ও রোল যাচাই করে।',
      briefEn:
        'Implement `requireRole(allowedRole)` in `lib/dal.ts` using `cache()` and `cookies()` to enforce server-side access control.',
      tasksBn: [
        '`getSession` ফাংশনকে React-এর `cache()` দিয়ে র‍্যাপ করো।',
        'টোকেন না থাকলে `/login`-এ `redirect()` করো।',
        'ইউজারের রোল `allowedRole`-এর সাথে না মিললে `/unauthorized`-এ `redirect()` করো।',
      ],
      tasksEn: [
        'Wrap `getSession` with React\'s `cache()` for per-request deduplication.',
        'Call `redirect(\'/login\')` when no session exists.',
        'Call `redirect(\'/unauthorized\')` when the user lacks `allowedRole`.',
      ],
      starterCode: `import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'

export const getSession = cache(async () => {
  const token = (await cookies()).get('session')?.value
  if (!token) return null
  return { email: 'admin@devschool.app', role: 'USER' as 'USER' | 'ADMIN' }
})

export async function requireRole(role: 'USER' | 'ADMIN') {
  // TODO
}`,
      solutionCode: `import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'

export const getSession = cache(async () => {
  const token = (await cookies()).get('session')?.value
  if (!token) return null
  return { email: 'admin@devschool.app', role: 'USER' as 'USER' | 'ADMIN' }
})

export async function requireRole(role: 'USER' | 'ADMIN') {
  const session = await getSession()
  if (!session) redirect('/login')
  if (session.role !== role) redirect('/unauthorized')
  return session
}`,
      hintBn: '`await getSession()` দিয়ে সেশন নিয়ে দুটি `if` গার্ডে `redirect()` কল করো।',
      hintEn: 'Call `await getSession()`, then guard `!session` and `session.role !== role` with `redirect()`.',
    },
  },
  'env-config': {
    shortTitleBn: 'Env & next.config',
    shortTitleEn: 'Env & next.config',
    exercise: {
      promptBn:
        'কোন এনভায়রনমেন্ট ভ্যারিয়েবল শুধু সার্ভারে থাকে আর কোনটি ক্লায়েন্ট বান্ডেলে যায় তা ক্লিক করে যাচাই করো।',
      promptEn:
        'Click each variable to check whether Next.js keeps it server-only or inlines it into the browser bundle.',
      nextExample: `// Server-only:
const db = process.env.DATABASE_URL

// Public (embedded in client bundle):
const url = process.env.NEXT_PUBLIC_SITE_URL`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="chk('SESSION_SECRET')">SESSION_SECRET</button>
<button onclick="chk('NEXT_PUBLIC_APP_NAME')">NEXT_PUBLIC_APP_NAME</button>
<pre id="out">Pick an env var</pre>
<script>
  function chk(k) {
    document.getElementById('out').textContent = k.startsWith('NEXT_PUBLIC_')
      ? k + ' → Exposed in Browser JS + Server'
      : k + ' → Server-Only (safe for secrets!)';
  }
</script>`,
      solutionCode: `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.example.com' }],
  },
  async redirects() {
    return [{ source: '/docs', destination: '/tutorials', permanent: true }]
  },
}

export default nextConfig`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন `.env` ফাইলটি কখনো Git রিপোজিটরিতে কমিট করা উচিত নয়?',
          questionEn: 'Which environment file holds real local secrets and must stay out of Git?',
          explanationBn: '`.env.local` ফাইলে বাস্তব পাসওয়ার্ড ও সিক্রেট থাকে; Git-এ কেবল খালি প্লেসহোল্ডারসহ `.env.example` রাখবে।',
          explanationEn: 'Keep real secrets in `.env.local` (gitignored) and commit only placeholder keys in `.env.example`.',
          options: [
            { textBn: '`.env.local` (বাস্তব সিক্রেটসহ)', textEn: '`.env.local` containing real secrets', isCorrect: true },
            { textBn: '`.env.example` (শুধু খালি প্লেসহোল্ডার)', textEn: '`.env.example` with empty placeholders', isCorrect: false },
            { textBn: '`next.config.ts`', textEn: '`next.config.ts`', isCorrect: false },
            { textBn: '`tsconfig.json`', textEn: '`tsconfig.json`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `next.config.ts` ফাইল লেখো যেখানে `images.remotePatterns`-এ `images.unsplash.com` অনুমোদিত থাকবে এবং `/old` থেকে `/new`-এ স্থায়ী রিডাইরেক্ট থাকবে।',
      briefEn:
        'Configure `next.config.ts` to allowlist `images.unsplash.com` under `images.remotePatterns` and add a permanent redirect from `/old` to `/new`.',
      tasksBn: [
        '`NextConfig` টাইপ ইম্পোর্ট করো।',
        '`images.remotePatterns`-এ HTTPS `images.unsplash.com` যোগ করো।',
        '`async redirects()`-এ `/old` → `/new` (`permanent: true`) যোগ করো।',
      ],
      tasksEn: [
        'Import the `NextConfig` type from `next`.',
        'Allowlist `https://images.unsplash.com` inside `images.remotePatterns`.',
        'Return a permanent redirect from `/old` to `/new` in `async redirects()`.',
      ],
      starterCode: `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // TODO: add images and redirects
}

export default nextConfig`,
      solutionCode: `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async redirects() {
    return [{ source: '/old', destination: '/new', permanent: true }]
  },
}

export default nextConfig`,
      hintBn: '`remotePatterns` একটি অবজেক্ট অ্যারে নেয়: `{ protocol: \'https\', hostname: \'images.unsplash.com\' }`।',
      hintEn: '`remotePatterns` expects `{ protocol: \'https\', hostname: \'images.unsplash.com\' }`.',
    },
  },
  'database-prisma': {
    shortTitleBn: 'Database & Prisma',
    shortTitleEn: 'Database & Prisma',
    exercise: {
      promptBn:
        'একটি `prisma.post.findMany` কোয়েরি কীভাবে `select` দিয়ে শুধু নিরাপদ ফিল্ড রিটার্ন করে তা পরীক্ষা করো।',
      promptEn:
        'See how `prisma.post.findMany` with `select` returns strictly the columns needed for rendering.',
      nextExample: `const users = await prisma.user.findMany({
  select: { id: true, name: true, role: true },
  orderBy: { createdAt: 'desc' },
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="show(false)">Without select ❌</button>
<button onclick="show(true)">With select ✅</button>
<pre id="out">Compare returned user payload</pre>
<script>
  function show(safe) {
    document.getElementById('out').textContent = safe
      ? '{ "id": "u1", "name": "Rafi", "role": "USER" }'
      : '{ "id": "u1", "name": "Rafi", "passwordHash": "$2b$10$..." } // LEAK!';
  }
</script>`,
      solutionCode: `import { prisma } from '@/lib/prisma'

export async function listPublicUsers() {
  return prisma.user.findMany({
    select: { id: true, name: true, role: true },
    orderBy: { name: 'asc' },
  })
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Prisma দিয়ে Next.js Server Component-এ ডেটা আনলে আলাদা `fetch(\'/api/posts\')` না লিখে সরাসরি `prisma.post.findMany()` কল করা যায় কেন?',
          questionEn: 'Why can Server Components call `prisma.post.findMany()` directly without hitting `/api/posts`?',
          explanationBn: 'Server Component গুলো সরাসরি সার্ভারেই চলে — তাই ডাটাবেস কোয়েরি নিরাপদভাবে ও দ্রুত ওখানেই করা যায়।',
          explanationEn: 'Server Components execute on the server, so database access is safe and avoids an extra HTTP hop.',
          options: [
            { textBn: 'Server Component শুধু সার্ভারেই চলে, ব্রাউজারে যায় না', textEn: 'Server Components run exclusively on the server', isCorrect: true },
            { textBn: 'PostgreSQL ব্রাউজারের ভেতরে চলে', textEn: 'PostgreSQL runs natively inside the browser', isCorrect: false },
            { textBn: 'Prisma সব পাসওয়ার্ড সরিয়ে দেয়', textEn: 'Prisma turns SQL into public JSON automatically', isCorrect: false },
            { textBn: 'Next.js HTTP API সাপোর্ট করে না', textEn: 'Next.js cannot serve Route Handlers', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`lib/posts.ts`-এ একটি `getPublishedPosts()` ফাংশন লেখো যা singleton `prisma` দিয়ে প্রকাশিত পোস্টগুলো `select` করে নতুন থেকে পুরোনো ক্রমে রিটার্ন করবে।',
      briefEn:
        'Write `getPublishedPosts()` using the singleton `prisma` client to fetch published posts ordered newest-first with an explicit `select`.',
      tasksBn: [
        '`where: { published: true }` ফিল্টার দাও।',
        '`select: { id: true, slug: true, title: true }` ব্যবহার করো।',
        '`orderBy: { createdAt: \'desc\' }` দিয়ে সাজাও।',
      ],
      tasksEn: [
        'Filter records with `where: { published: true }`.',
        'Project only `{ id: true, slug: true, title: true }` via `select`.',
        'Order results with `orderBy: { createdAt: \'desc\' }`.',
      ],
      starterCode: `import { prisma } from '@/lib/prisma'

export async function getPublishedPosts() {
  // TODO: query published posts safely
  return []
}`,
      solutionCode: `import { prisma } from '@/lib/prisma'

export async function getPublishedPosts() {
  return prisma.post.findMany({
    where: { published: true },
    select: { id: true, slug: true, title: true },
    orderBy: { createdAt: 'desc' },
  })
}`,
      hintBn: '`prisma.post.findMany({ where, select, orderBy })` রিটার্ন করো।',
      hintEn: 'Return `prisma.post.findMany({ where, select, orderBy })`.',
    },
  },
  'performance-bundle': {
    shortTitleBn: 'Performance & Bundles',
    shortTitleEn: 'Performance & Bundles',
    exercise: {
      promptBn:
        'একটি Server Component-এ ৩টি স্বাধীন কুয়েরি সিরিয়ালে না চালিয়ে `Promise.all()` দিয়ে চালালে কত সময় বাঁচে তা পরীক্ষা করো।',
      promptEn:
        'Compare sequential `await` calls against parallel `Promise.all()` inside an async Server Component.',
      nextExample: `const [profile, posts, stats] = await Promise.all([
  getProfile(id),
  getRecentPosts(id),
  getStats(id),
])`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="sim('seq')">Sequential</button>
<button onclick="sim('par')">Promise.all()</button>
<pre id="out">Pick a fetching strategy</pre>
<script>
  function sim(m) {
    document.getElementById('out').textContent = m === 'seq'
      ? '200ms + 250ms + 150ms = 600ms total waterfall'
      : 'max(200ms, 250ms, 150ms) = 250ms total!';
  }
</script>`,
      solutionCode: `export async function loadDashboard(userId: string) {
  const [profile, posts, stats] = await Promise.all([
    fetchProfile(userId),
    fetchPosts(userId),
    fetchStats(userId),
  ])
  return { profile, posts, stats }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ব্রাউজার-নির্ভর চার্ট কম্পোনেন্টকে SSR ছাড়া আলাদা chunk হিসেবে লোড করতে `next/dynamic`-এ কোন অপশন দেবে?',
          questionEn: 'Which option disables SSR when lazy-loading a browser-only widget via `next/dynamic`?',
          explanationBn: '`{ ssr: false }` দিলে কম্পোনেন্টটি সার্ভারে রেন্ডার না হয়ে কেবল ব্রাউজারেই লোড হয়।',
          explanationEn: 'Passing `{ ssr: false }` restricts the dynamically imported component to client rendering.',
          options: [
            { textBn: '`{ ssr: false }`', textEn: '`{ ssr: false }`', isCorrect: true },
            { textBn: '`{ server: true }`', textEn: '`{ server: true }`', isCorrect: false },
            { textBn: '`{ static: false }`', textEn: '`{ static: false }`', isCorrect: false },
            { textBn: '`{ cache: "no-store" }`', textEn: '`{ cache: "no-store" }`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `loadCourseOverview(slug)` ফাংশন লেখো যা ৩টি স্বাধীন async কুয়েরিকে `Promise.all()` দিয়ে প্যারালালে চালাবে।',
      briefEn:
        'Refactor `loadCourseOverview(slug)` so all three independent queries execute concurrently with `Promise.all()`.',
      tasksBn: [
        'তিনটি সিরিয়াল `await` সরিয়ে `Promise.all([...])` ব্যবহার করো।',
        'ডিস্ট্রাকচার করে `{ course, lessons, count }` রিটার্ন করো।',
      ],
      tasksEn: [
        'Replace sequential `await` calls with a single `Promise.all([...])`.',
        'Destructure and return `{ course, lessons, count }`.',
      ],
      starterCode: `async function getCourse(slug: string) { return { slug } }
async function getLessons(slug: string) { return [slug] }
async function getStudentCount(slug: string) { return 42 }

export async function loadCourseOverview(slug: string) {
  const course = await getCourse(slug)
  const lessons = await getLessons(slug)
  const count = await getStudentCount(slug)
  return { course, lessons, count }
}`,
      solutionCode: `async function getCourse(slug: string) { return { slug } }
async function getLessons(slug: string) { return [slug] }
async function getStudentCount(slug: string) { return 42 }

export async function loadCourseOverview(slug: string) {
  const [course, lessons, count] = await Promise.all([
    getCourse(slug),
    getLessons(slug),
    getStudentCount(slug),
  ])
  return { course, lessons, count }
}`,
      hintBn: 'তিনটি ফাংশন কলই `Promise.all([getCourse(slug), ...])` অ্যারের ভেতরে রেখে সামনে `await` বসাও।',
      hintEn: 'Pass all three calls into `await Promise.all([...])` and destructure the tuple result.',
    },
  },
  'i18n-routing': {
    shortTitleBn: 'i18n & [locale]',
    shortTitleEn: 'i18n & [locale]',
    exercise: {
      promptBn:
        'একটি `getDictionary(locale)` হেল্পার কীভাবে `/bn` ও `/en` অনুযায়ী সঠিক টেক্সট দেখায় এবং ভুল লোকেলে ফলব্যাক করে তা পরীক্ষা করো।',
      promptEn:
        'Test how `getDictionary(locale)` maps `/bn` and `/en` segments to typed UI copy.',
      nextExample: `const dict = {
  bn: { title: 'টিউটোরিয়াল' },
  en: { title: 'Tutorials' },
} as const
const t = locale === 'bn' ? dict.bn : dict.en`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>
<button onclick="pick('bn')">/bn</button>
<button onclick="pick('en')">/en</button>
<button onclick="pick('xx')">/xx</button>
<pre id="out">Choose locale param</pre>
<script>
  function pick(l) {
    const out = document.getElementById('out');
    if (l === 'bn') out.textContent = '{ lang: "bn", title: "টিউটোরিয়াল" }';
    else if (l === 'en') out.textContent = '{ lang: "en", title: "Tutorials" }';
    else out.textContent = 'Invalid locale → call notFound() (404)';
  }
</script>`,
      solutionCode: `const SUPPORTED = new Set(['bn', 'en'])

export function isSupportedLocale(value: string): value is 'bn' | 'en' {
  return SUPPORTED.has(value)
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ইউজার অসমর্থিত লোকেল URL (যেমন `/zz/courses`) ভিজিট করলে Next.js-এ কী করা সবচেয়ে পরিষ্কার সমাধান?',
          questionEn: 'What is the cleanest response when a visitor navigates to an unsupported locale like `/zz/courses`?',
          explanationBn: 'সমর্থিত লোকেল লিস্টের বাইরে হলে `notFound()` কল করে 404 দেখানো অথবা ডিফল্ট ভাষায় রিডাইরেক্ট করা উচিত।',
          explanationEn: 'Validate against your supported locale allowlist and call `notFound()` or redirect to the default locale.',
          options: [
            { textBn: 'allowlist চেক করে `notFound()` কল করা বা ডিফল্ট ভাষায় রিডাইরেক্ট করা', textEn: 'Validate against an allowlist and call `notFound()` or redirect', isCorrect: true },
            { textBn: 'সাদা খালি পেজ রেন্ডার করা', textEn: 'Render an empty blank page', isCorrect: false },
            { textBn: 'সব ভাষা একসাথে দেখিয়ে দেওয়া', textEn: 'Render every translation stacked together', isCorrect: false },
            { textBn: 'সার্ভার ক্র্যাশ করানো', textEn: 'Crash the Node process', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `isValidLocale(input)` type guard ও `getCopy(locale)` ফাংশন লেখো যা শুধু `\'bn\' | \'en\'` গ্রহণ করবে।',
      briefEn:
        'Write an `isValidLocale` type guard and `getCopy(locale)` helper supporting strictly `\'bn\' | \'en\'`.',
      tasksBn: [
        '`export type Locale = \'bn\' | \'en\'` ডিফাইন করো।',
        '`isValidLocale(val: string): val is Locale` তৈরি করো।',
        '`getCopy(locale: Locale)` থেকে বাংলা ও ইংরেজি `{ heading, button }` রিটার্ন করো।',
      ],
      tasksEn: [
        'Export `type Locale = \'bn\' | \'en\'`.',
        'Implement `isValidLocale(val: string): val is Locale`.',
        'Return localized `{ heading, button }` objects from `getCopy(locale)`.',
      ],
      starterCode: `export type Locale = 'bn' | 'en'

export function isValidLocale(val: string): val is Locale {
  // TODO
  return false
}

export function getCopy(locale: Locale) {
  // TODO
  return { heading: '', button: '' }
}`,
      solutionCode: `export type Locale = 'bn' | 'en'

const COPY: Record<Locale, { heading: string; button: string }> = {
  bn: { heading: 'স্বাগতম', button: 'শুরু করো' },
  en: { heading: 'Welcome', button: 'Get Started' },
}

export function isValidLocale(val: string): val is Locale {
  return val === 'bn' || val === 'en'
}

export function getCopy(locale: Locale) {
  return COPY[locale]
}`,
      hintBn: '`val === \'bn\' || val === \'en\'` চেক করে টাইপ গার্ড রিটার্ন করো।',
      hintEn: 'Return `val === \'bn\' || val === \'en\'` and index a typed `Record<Locale, ...>` dictionary.',
    },
  },
  'testing-next': {
    shortTitleBn: 'Testing Next.js',
    shortTitleEn: 'Testing Next.js',
    exercise: {
      promptBn:
        'একটি পিউর `formatReadTime(words)` হেল্পার ফাংশনকে কীভাবে `node:test` ও `assert.equal` দিয়ে যাচাই করা হয় তা পরীক্ষা করো।',
      promptEn:
        'Try running assertions against a pure `formatReadTime(words)` helper with `node:test` and `node:assert/strict`.',
      nextExample: `import test from 'node:test'
import assert from 'node:assert/strict'

test('estimates 200 words per minute', () => {
  assert.equal(Math.max(1, Math.ceil(450 / 200)), 3)
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100px; padding: 5px 8px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #f8fafc; margin-right: 6px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>
<input id="w" type="number" value="450" />
<button onclick="calc()">Test Read Time</button>
<pre id="out">Click to assert read time</pre>
<script>
  function calc() {
    const words = Number(document.getElementById('w').value) || 0;
    const mins = Math.max(1, Math.ceil(words / 200));
    document.getElementById('out').textContent = 'assert.equal(readTime(' + words + '), ' + mins + ') → PASS';
  }
</script>`,
      solutionCode: `export function estimateReadMinutes(words: number): number {
  return Math.max(1, Math.ceil(Math.max(0, words) / 200))
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো অতিরিক্ত থার্ড-পার্টি লাইব্রেরি ইনস্টল না করে Node.js-এ বিল্ট-ইন টেস্ট লেখার জন্য কোন মডিউল ইম্পোর্ট করা যায়?',
          questionEn: 'Which built-in Node.js module lets you write fast unit tests with zero extra test runner dependencies?',
          explanationBn: 'আধুনিক Node.js-এ `node:test` এবং `node:assert/strict` বিল্ট-ইন থাকে — কোনো এক্সট্রা প্যাকেজ লাগে না।',
          explanationEn: 'Modern Node.js ships `node:test` and `node:assert/strict` built directly into the runtime.',
          options: [
            { textBn: '`node:test` ও `node:assert/strict`', textEn: '`node:test` and `node:assert/strict`', isCorrect: true },
            { textBn: '`node:zlib`', textEn: '`node:zlib`', isCorrect: false },
            { textBn: '`node:dns`', textEn: '`node:dns`', isCorrect: false },
            { textBn: '`node:os`', textEn: '`node:os`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`estimateReadMinutes(text)` হেল্পার লেখো এবং `node:test` দিয়ে খালি স্ট্রিং ও ৪৫০ শব্দের জন্য দুটি টেস্ট পাস করাও।',
      briefEn:
        'Implement `estimateReadMinutes(text)` and verify empty text plus a 450-word input using `node:test`.',
      tasksBn: [
        'টেক্সট থেকে শব্দ গুনে প্রতি মিনিটে ২০০ শব্দ ধরে `Math.max(1, Math.ceil(...))` রিটার্ন করো।',
        'খালি স্ট্রিংয়ের জন্য ন্যূনতম `1` মিনিট রিটার্ন করা নিশ্চিত করো।',
      ],
      tasksEn: [
        'Count whitespace-separated words and return `Math.max(1, Math.ceil(words / 200))`.',
        'Ensure empty or whitespace-only text returns `1`.',
      ],
      starterCode: `export function estimateReadMinutes(text: string): number {
  // TODO
  return 0
}`,
      solutionCode: `export function estimateReadMinutes(text: string): number {
  const words = text.trim() ? text.trim().split(/\\s+/).length : 0
  return Math.max(1, Math.ceil(words / 200))
}`,
      hintBn: 'প্রথমে `text.trim()` চেক করে খালি হলে `0` শব্দ ধরো, নাহলে `.split(/\\s+/).length` নাও।',
      hintEn: 'Check `text.trim()` first so empty strings count as `0` words before calling `Math.max(1, ...)`.' ,
    },
  },
  'deploy-vercel': {
    shortTitleBn: 'Deploy & Checklist',
    shortTitleEn: 'Deploy & Checklist',
    exercise: {
      promptBn:
        'একটি প্রোডাকশন `/api/health` রুট হ্যান্ডলার কীভাবে ডিপ্লয়মেন্টের পর সার্ভার ও ডাটাবেস স্ট্যাটাস চেক করে তা পরীক্ষা করো।',
      promptEn:
        'Test how a lightweight `/api/health` route handler reports uptime after deployment.',
      nextExample: `// app/api/health/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ ok: true, timestamp: new Date().toISOString() })
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #22c55e; color: #052e16; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>
<button onclick="ping()">GET /api/health</button>
<pre id="out">Ping deployed app</pre>
<script>
  function ping() {
    document.getElementById('out').textContent =
      '200 OK\\n' + JSON.stringify({ ok: true, timestamp: new Date().toISOString() }, null, 2);
  }
</script>`,
      solutionCode: `import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ ok: true, timestamp: new Date().toISOString() })
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Vercel-এ ডিপ্লয়মেন্টের সময় ডাটাবেস-নির্ভর পেজগুলোর `generateStaticParams()`-এ কী রিটার্ন করলে বিল্ড টাইমআউট এড়ানো যায়?',
          questionEn: 'What should `generateStaticParams()` return on DB-backed dynamic routes to avoid slow Vercel build timeouts?',
          explanationBn: 'খালি অ্যারে `return []` করলে বিল্ডের সময় সব পেজ প্রি-রেন্ডার না করে প্রথম ভিজিটে অন-ডিমান্ড তৈরি হয়।',
          explanationEn: 'Returning `[]` skips build-time database loops and generates pages dynamically on demand.',
          options: [
            { textBn: '`return []`', textEn: '`return []`', isCorrect: true },
            { textBn: '`return null`', textEn: '`return null`', isCorrect: false },
            { textBn: '`throw new Error()`', textEn: '`throw new Error()`', isCorrect: false },
            { textBn: '`return {}`', textEn: '`return {}`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`app/api/health/route.ts` লেখো যা `{ ok: true, env: process.env.NODE_ENV }` JSON স্ট্যাটাস `200`-সহ রিটার্ন করবে।',
      briefEn:
        'Create `app/api/health/route.ts` returning `{ ok: true, env: process.env.NODE_ENV }` with HTTP `200`.',
      tasksBn: [
        '`NextResponse` ইম্পোর্ট করো।',
        '`export async function GET()` থেকে `NextResponse.json({ ok: true, env: process.env.NODE_ENV }, { status: 200 })` রিটার্ন করো।',
      ],
      tasksEn: [
        'Import `NextResponse` from `next/server`.',
        'Export `GET()` returning `{ ok: true, env: process.env.NODE_ENV }` with status `200`.',
      ],
      starterCode: `import { NextResponse } from 'next/server'

export async function GET() {
  // TODO
}`,
      solutionCode: `import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    { ok: true, env: process.env.NODE_ENV ?? 'development' },
    { status: 200 }
  )
}`,
      hintBn: '`NextResponse.json({ ok: true, env: ... }, { status: 200 })` রিটার্ন করো।',
      hintEn: 'Call `NextResponse.json({ ok: true, env: ... }, { status: 200 })`.',
    },
  },
}

