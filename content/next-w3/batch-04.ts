import type { NextChapterDef } from './types'

export const NEXT_BATCH_04: NextChapterDef[] = [
  {
    slug: 'proxy-middleware',
    groupKey: 'next-fullstack',
    sortOrder: 16,
    titleBn: 'Middleware / Proxy, Redirects & Headers',
    titleEn: 'Middleware / Proxy, Redirects & Headers',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কোনো রিকোয়েস্ট পেজ বা API রাউটে পৌঁছানোর আগেই সেটিকে চেক করা, রিডাইরেক্ট করা, বা কাস্টম সিকিউরিটি হেডার যোগ করার জন্য Next.js-এ **\`proxy.ts\`** (Next.js 16) অথবা **\`middleware.ts\`** (Next.js 15) ব্যবহার করা হয়!

## রিকোয়েস্ট ইন্টারসেপ্ট ও রিডাইরেক্ট

\`\`\`text
// proxy.ts (Next.js 16) — Next.js 15-এ ফাইলটি middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const session = request.cookies.get('session')?.value

  if (request.nextUrl.pathname.startsWith('/dashboard') && !session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const res = NextResponse.next()
  res.headers.set('x-pathname', request.nextUrl.pathname)
  return res
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
}
\`\`\`

## \`matcher\` কেন জরুরি?

\`matcher\` না দিলে স্ট্যাটিক ফাইল (\`_next/static\`, ছবি, ফ্যাভিকন) এর প্রতিটি রিকোয়েস্টেও ফাংশনটি চলবে — যা পেজ ধীর করে দেয়। তাই সবসময় নির্দিষ্ট পাথে \`matcher\` স্কোপ করে দেবে।

[[important]]
\`proxy.ts\` বা \`middleware.ts\` কেবল দ্রুত রিডাইরেক্ট বা প্রাথমিক গেটের জন্য — **আসল auth/permission যাচাই** সবসময় প্রতিটি Server Component, Server Action ও Route Handler-এর ভেতরেও করবে!
[[/important]]

## TryIt: Proxy / Middleware ফ্লো সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="hit('/dashboard', false)">GET /dashboard (No Cookie)</button>
<button onclick="hit('/dashboard', true)">GET /dashboard (With Session)</button>
<button class="alt" onclick="hit('/about', false)">GET /about</button>
<pre id="out">Click a request to trace proxy.ts</pre>

<script>
  function hit(path, hasCookie) {
    const out = document.getElementById('out');
    if (path.startsWith('/dashboard') && !hasCookie) {
      out.style.color = '#fcd34d';
      out.textContent = 'matcher matched /dashboard\\nno session cookie → 307 Redirect to /login';
      return;
    }
    if (path.startsWith('/dashboard') && hasCookie) {
      out.style.color = '#86efac';
      out.textContent = 'matcher matched /dashboard\\nsession cookie found → NextResponse.next()\\nHeader added: x-pathname=' + path;
      return;
    }
    out.style.color = '#93c5fd';
    out.textContent = 'matcher skipped ' + path + ' → served directly with zero overhead';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When you want to inspect, redirect, rewrite, or attach headers to incoming requests before they reach a page or Route Handler, Next.js runs **\`proxy.ts\`** (the Next.js 16 convention, renamed from **\`middleware.ts\`** in Next.js 15).

## Intercepting Requests & Redirects

\`\`\`text
// proxy.ts (Next.js 16) — named middleware.ts in Next.js 15
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const session = request.cookies.get('session')?.value

  if (request.nextUrl.pathname.startsWith('/dashboard') && !session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const res = NextResponse.next()
  res.headers.set('x-pathname', request.nextUrl.pathname)
  return res
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
}
\`\`\`

## Why \`matcher\` Matters

Without a \`matcher\`, your request interceptor runs on static assets, images, and favicons too. Scoping it to specific paths keeps static asset delivery fast and avoids unnecessary overhead.

[[important]]
Treat \`proxy.ts\` / \`middleware.ts\` as an early routing convenience—never your only security layer. Always verify authentication and authorization inside your Server Components, Server Actions, and Route Handlers as well.
[[/important]]

## Try It: Proxy Request Flow Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="hit('/dashboard', false)">GET /dashboard (No Cookie)</button>
<button onclick="hit('/dashboard', true)">GET /dashboard (With Session)</button>
<button class="alt" onclick="hit('/about', false)">GET /about</button>
<pre id="out">Click a request to trace proxy.ts</pre>

<script>
  function hit(path, hasCookie) {
    const out = document.getElementById('out');
    if (path.startsWith('/dashboard') && !hasCookie) {
      out.style.color = '#fcd34d';
      out.textContent = 'matcher matched /dashboard\\nno session cookie → 307 Redirect to /login';
      return;
    }
    if (path.startsWith('/dashboard') && hasCookie) {
      out.style.color = '#86efac';
      out.textContent = 'matcher matched /dashboard\\nsession cookie found → NextResponse.next()\\nHeader added: x-pathname=' + path;
      return;
    }
    out.style.color = '#93c5fd';
    out.textContent = 'matcher skipped ' + path + ' → served directly with zero overhead';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js 16-এ রিকোয়েস্ট ইন্টারসেপ্ট করার জন্য `config.matcher` কেন নির্ধারণ করা হয়?',
        questionEn: 'Why should you specify `config.matcher` inside `proxy.ts` or `middleware.ts`?',
        explanationBn: '`matcher` কেবল নির্দিষ্ট রাউটগুলোতে ফাংশনটি চালায়, ফলে স্ট্যাটিক ফাইল ও অপ্রয়োজনীয় পাথে অকারণ ওভারহেড হয় না।',
        explanationEn: 'Scoping `matcher` prevents the function from executing on static assets and unrelated public routes.',
        options: [
          { textBn: 'শুধু নির্দিষ্ট পাথে চালিয়ে স্ট্যাটিক ফাইলে অকারণ ওভারহেড এড়াতে', textEn: 'To restrict execution to selected routes and skip static assets', isCorrect: true },
          { textBn: 'CSS ফাইল কম্পাইল করতে', textEn: 'To compile Tailwind CSS styles', isCorrect: false },
          { textBn: 'ডাটাবেস টেবিল তৈরি করতে', textEn: 'To generate database tables', isCorrect: false },
          { textBn: 'সব রাউটকে স্থির HTML বানাতে', textEn: 'To convert every route to static HTML', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কুকি না থাকলে `proxy.ts` থেকে ইউজারকে `/login` পেজে পাঠাতে কোন পদ্ধতিটি ব্যবহার করবে?',
        questionEn: 'Which `NextResponse` helper redirects an unauthenticated request to `/login`?',
        explanationBn: '`NextResponse.redirect(new URL(\'/login\', request.url))` সম্পূর্ণ URL বানিয়ে ব্রাউজারকে `/login`-এ পাঠায়।',
        explanationEn: 'Pass an absolute URL built from `request.url` to `NextResponse.redirect()`.',
        options: [
          { textBn: '`NextResponse.redirect(new URL("/login", request.url))`', textEn: '`NextResponse.redirect(new URL("/login", request.url))`', isCorrect: true },
          { textBn: '`NextResponse.send("/login")`', textEn: '`NextResponse.send("/login")`', isCorrect: false },
          { textBn: '`window.location.href = "/login"`', textEn: '`window.location.href = "/login"`', isCorrect: false },
          { textBn: '`return "/login"`', textEn: '`return "/login"`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'metadata-seo',
    groupKey: 'next-fullstack',
    sortOrder: 17,
    titleBn: 'Static & Dynamic Metadata / SEO',
    titleEn: 'Static & Dynamic Metadata / SEO',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সার্চ ইঞ্জিনে (Google) ভালো র‍্যাঙ্কিং আর সোশ্যাল মিডিয়ায় লিংক শেয়ার করলে সুন্দর প্রিভিউ কার্ড দেখাতে Next.js-এ বিল্ট-ইন **Metadata API** আছে! আলাদা \`<head>\` ট্যাগ ম্যানুয়ালি লেখার দরকার নেই।

## স্ট্যাটিক ও ডাইনামিক \`generateMetadata\`

\`\`\`text
// ১. স্ট্যাটিক metadata (app/layout.tsx বা যেকোনো page.tsx)
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'DevSchool', template: '%s | DevSchool' },
  description: 'Learn modern web development in Bangla and English.',
  openGraph: { type: 'website', siteName: 'DevSchool' },
}

// ২. ডাইনামিক metadata (app/blog/[slug]/page.tsx)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary },
  }
}
\`\`\`

## \`sitemap.ts\` ও \`robots.ts\`

Next.js-এ \`app/sitemap.ts\` এবং \`app/robots.ts\` ফাইল তৈরি করলে অটোমেটিক \`/sitemap.xml\` ও \`/robots.txt\` তৈরি হয়ে যায়।

[[tip]]
\`layout.tsx\`-এ \`title.template: '%s | DevSchool'\` সেট করে দিলে প্রতিটি চাইল্ড পেজে শুধু \`title: 'Next.js Routing'\` লিখলেই ব্রাউজার ট্যাবে দেখাবে **Next.js Routing | DevSchool**!
[[/tip]]

## TryIt: SEO ও OpenGraph প্রিভিউ কার্ড

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; margin-bottom: 6px; padding: 6px 8px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #f8fafc; }
  .card { margin-top: 8px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
  .url { color: #94a3b8; font-size: 11px; }
  .t { color: #7dd3fc; font-size: 15px; font-weight: 700; margin: 2px 0; }
  .d { color: #cbd5e1; font-size: 12px; }
</style>

<input id="ti" value="Server Actions Guide" oninput="upd()" />
<input id="di" value="Build validated forms with zero manual fetch calls." oninput="upd()" />
<div class="card">
  <div class="url">devschool.app/tutorials/nextjs</div>
  <div id="ot" class="t"></div>
  <div id="od" class="d"></div>
</div>

<script>
  function upd() {
    const t = document.getElementById('ti').value.trim() || 'Untitled';
    document.getElementById('ot').textContent = t + ' | DevSchool';
    document.getElementById('od').textContent = document.getElementById('di').value;
  }
  upd();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Strong search visibility and crisp social share cards come built into the App Router via the **Metadata API**. Instead of hand-editing \`<head>\` tags, export typed metadata objects or async generator functions straight from your layouts and pages.

## Static & Dynamic Metadata

\`\`\`text
// 1. Static metadata in app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'DevSchool', template: '%s | DevSchool' },
  description: 'Learn modern web development in Bangla and English.',
  openGraph: { type: 'website', siteName: 'DevSchool' },
}

// 2. Dynamic metadata in app/blog/[slug]/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary },
  }
}
\`\`\`

## File-Based \`sitemap.ts\` & \`robots.ts\`

Dropping \`app/sitemap.ts\` and \`app/robots.ts\` into your app directory automatically serves \`/sitemap.xml\` and \`/robots.txt\` without extra build plugins.

[[tip]]
Define \`title.template: '%s | DevSchool'\` once in your root layout—every child route only returns its short page title and inherits the brand suffix consistently.
[[/tip]]

## Try It: Live SERP / OpenGraph Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; margin-bottom: 6px; padding: 6px 8px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #f8fafc; }
  .card { margin-top: 8px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
  .url { color: #94a3b8; font-size: 11px; }
  .t { color: #7dd3fc; font-size: 15px; font-weight: 700; margin: 2px 0; }
  .d { color: #cbd5e1; font-size: 12px; }
</style>

<input id="ti" value="Server Actions Guide" oninput="upd()" />
<input id="di" value="Build validated forms with zero manual fetch calls." oninput="upd()" />
<div class="card">
  <div class="url">devschool.app/tutorials/nextjs</div>
  <div id="ot" class="t"></div>
  <div id="od" class="d"></div>
</div>

<script>
  function upd() {
    const t = document.getElementById('ti').value.trim() || 'Untitled';
    document.getElementById('ot').textContent = t + ' | DevSchool';
    document.getElementById('od').textContent = document.getElementById('di').value;
  }
  upd();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ডাইনামিক রাউট (`app/blog/[slug]/page.tsx`) এর প্রতিটি পোস্টের জন্য আলাদা `<title>` ও description তৈরি করতে কোন ফাংশন এক্সপোর্ট করবে?',
        questionEn: 'Which exported async function generates route-specific `<title>` and OpenGraph metadata for dynamic pages?',
        explanationBn: '`generateMetadata({ params })` প্রতি রিকোয়েস্টে ডেটা ফেচ করে ডাইনামিক `Metadata` অবজেক্ট রিটার্ন করে।',
        explanationEn: 'Next.js calls `generateMetadata()` on the server with `params` to compute per-route metadata.',
        options: [
          { textBn: '`export async function generateMetadata()`', textEn: '`export async function generateMetadata()`', isCorrect: true },
          { textBn: '`export function setHead()`', textEn: '`export function setHead()`', isCorrect: false },
          { textBn: '`useEffect(() => document.title = ...)`', textEn: '`useEffect(() => document.title = ...)`', isCorrect: false },
          { textBn: '`export const head = {}`', textEn: '`export const head = {}`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Root layout-এ `title: { default: "DevSchool", template: "%s | DevSchool" }` দিলে চাইল্ড পেজের `title: "SQL"` কী হিসেবে দেখাবে?',
        questionEn: 'If the root layout sets `title.template: "%s | DevSchool"`, what renders for a child page with `title: "SQL"`?',
        explanationBn: '`%s` অংশটি চাইল্ড পেজের টাইটেল দিয়ে প্রতিস্থাপিত হয়ে `SQL | DevSchool` তৈরি হয়।',
        explanationEn: 'The `%s` token is replaced by the child title, producing `SQL | DevSchool`.',
        options: [
          { textBn: '`SQL | DevSchool`', textEn: '`SQL | DevSchool`', isCorrect: true },
          { textBn: '`DevSchool | SQL`', textEn: '`DevSchool | SQL`', isCorrect: false },
          { textBn: '`%s | DevSchool`', textEn: '`%s | DevSchool`', isCorrect: false },
          { textBn: 'শুধু `DevSchool`', textEn: 'Only `DevSchool`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'auth-sessions',
    groupKey: 'next-fullstack',
    sortOrder: 18,
    titleBn: 'Auth Patterns & Protected Routes',
    titleEn: 'Auth Patterns & Protected Routes',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি পূর্ণাঙ্গ Next.js অ্যাপে লগইন ও রোল-ভিত্তিক প্রটেকশন (যেমন সাধারণ ইউজার বনাম অ্যাডমিন) নিরাপদভাবে করতে হবে **সার্ভারেই**। শুধু বাটন লুকিয়ে রাখা কোনো নিরাপত্তা নয় — প্রতিটি পেজ ও API-তে সেশন যাচাই করতে হবে!

## \`HttpOnly\` সেশন কুকি ও Data Access Layer (DAL)

\`\`\`text
// lib/auth.ts (server-only helper)
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'

export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get('session')?.value
  if (!token) return null
  return verifySessionToken(token) // HMAC বা DB লুকআপ
})

export async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  if (user.role !== 'ADMIN') redirect('/unauthorized')
  return user
}
\`\`\`

## প্রটেক্টেড Server Component ও API

\`\`\`text
// app/admin/page.tsx
import { requireAdmin } from '@/lib/auth'

export default async function AdminPage() {
  const admin = await requireAdmin()
  return <h2>Welcome, {admin.email}</h2>
}
\`\`\`

[[important]]
সেশন টোকেন কখনোই \`localStorage\`-এ রাখবে না (XSS ঝুঁকি)। সবসময় **\`httpOnly: true\`**, **\`sameSite: 'lax'\`**, এবং প্রোডাকশনে **\`secure: true\`** ফ্ল্যাগসহ কুকি সেট করবে!
[[/important]]

## TryIt: Auth & Role Guard সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button class="alt" onclick="check('guest')">Guest → /admin</button>
<button class="alt" onclick="check('USER')">User → /admin</button>
<button onclick="check('ADMIN')">Admin → /admin</button>
<pre id="out">Choose a role to test requireAdmin()</pre>

<script>
  function check(role) {
    const out = document.getElementById('out');
    if (role === 'guest') {
      out.style.color = '#fca5a5';
      out.textContent = 'getCurrentUser() → null\\nAction: redirect("/login") (401 in API)';
    } else if (role === 'USER') {
      out.style.color = '#fcd34d';
      out.textContent = 'role === "USER" !== "ADMIN"\\nAction: redirect("/unauthorized") (403 in API)';
    } else {
      out.style.color = '#86efac';
      out.textContent = 'role === "ADMIN" verified!\\nAction: render Admin dashboard (200 OK)';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real authentication in Next.js happens on the server—hiding a button in React never protects data. Build a small server-side **Data Access Layer (DAL)** helper wrapped in React's \`cache()\` so every protected page, Server Action, and Route Handler verifies both identity and role consistently.

## \`HttpOnly\` Sessions & a Server Auth Helper

\`\`\`text
// lib/auth.ts (server-only helper)
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'

export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get('session')?.value
  if (!token) return null
  return verifySessionToken(token) // HMAC signature or DB lookup
})

export async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  if (user.role !== 'ADMIN') redirect('/unauthorized')
  return user
}
\`\`\`

## Protecting a Server Component

\`\`\`text
// app/admin/page.tsx
import { requireAdmin } from '@/lib/auth'

export default async function AdminPage() {
  const admin = await requireAdmin()
  return <h2>Welcome, {admin.email}</h2>
}
\`\`\`

[[important]]
Never store session tokens in \`localStorage\`, where XSS scripts can steal them. Always issue cookies with **\`httpOnly: true\`**, **\`sameSite: 'lax'\`**, and **\`secure: true\`** in production.
[[/important]]

## Try It: Role Guard Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button class="alt" onclick="check('guest')">Guest → /admin</button>
<button class="alt" onclick="check('USER')">User → /admin</button>
<button onclick="check('ADMIN')">Admin → /admin</button>
<pre id="out">Choose a role to test requireAdmin()</pre>

<script>
  function check(role) {
    const out = document.getElementById('out');
    if (role === 'guest') {
      out.style.color = '#fca5a5';
      out.textContent = 'getCurrentUser() → null\\nAction: redirect("/login") (401 in API)';
    } else if (role === 'USER') {
      out.style.color = '#fcd34d';
      out.textContent = 'role === "USER" !== "ADMIN"\\nAction: redirect("/unauthorized") (403 in API)';
    } else {
      out.style.color = '#86efac';
      out.textContent = 'role === "ADMIN" verified!\\nAction: render Admin dashboard (200 OK)';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সেশন কুকি সেট করার সময় কোন ফ্ল্যাগটি ব্রাউজার JavaScript (`document.cookie`) থেকে টোকেন চুরি হওয়া আটকায়?',
        questionEn: 'Which cookie flag prevents client-side JavaScript (`document.cookie`) from reading a session token?',
        explanationBn: '`httpOnly: true` সেট করলে XSS আক্রমণেও জাভাস্ক্রিপ্ট ওই কুকি পড়তে পারে না।',
        explanationEn: 'Setting `httpOnly: true` hides the cookie from `document.cookie`, protecting against token theft via XSS.',
        options: [
          { textBn: '`httpOnly: true`', textEn: '`httpOnly: true`', isCorrect: true },
          { textBn: '`path: "/"`', textEn: '`path: "/"`', isCorrect: false },
          { textBn: '`maxAge: 60`', textEn: '`maxAge: 60`', isCorrect: false },
          { textBn: '`public: true`', textEn: '`public: true`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`getCurrentUser()` ফাংশনটিকে React-এর `cache()` দিয়ে মুড়ে নিলে কী সুবিধা পাওয়া যায়?',
        questionEn: 'Why wrap `getCurrentUser()` in React\'s `cache()` helper on the server?',
        explanationBn: 'একই রিকোয়েস্টে লেআউট ও একাধিক Server Component `getCurrentUser()` কল করলেও সেশন যাচাই বা DB কোয়েরি একবারই চলে।',
        explanationEn: 'It deduplicates repeated calls within the same server request so the lookup runs only once.',
        options: [
          { textBn: 'একই রিকোয়েস্টে একাধিকবার কল করলেও যাচাই একবারই চলে', textEn: 'Multiple calls during one request share a single lookup', isCorrect: true },
          { textBn: 'সেশন সারা জীবনের জন্য ব্রাউজারে সেভ থাকে', textEn: 'It persists the session forever in the browser', isCorrect: false },
          { textBn: 'পাসওয়ার্ড হ্যাশিং বন্ধ করে দেয়', textEn: 'It disables password hashing', isCorrect: false },
          { textBn: 'অ্যাডমিন চেক এড়িয়ে যায়', textEn: 'It skips role verification', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'env-config',
    groupKey: 'next-fullstack',
    sortOrder: 19,
    titleBn: 'Environment Variables & `next.config.ts`',
    titleEn: 'Environment Variables & `next.config.ts`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ডাটাবেস পাসওয়ার্ড বা API সিক্রেট কখনোই কোডে বা GitHub-এ লেখা যাবে না! Next.js-এ \`.env.local\` এবং **\`NEXT_PUBLIC_\`** প্রিফিক্সের নিয়ম বুঝে নিলে কখনোই কোনো সিক্রেট ব্রাউজারে লিক হবে না।

## সার্ভার-অনলি বনাম ব্রাউজার এনভায়রনমেন্ট ভ্যারিয়েবল

\`\`\`text
// .env.local (কখনো Git-এ কমিট করবে না!)
DATABASE_URL="postgresql://user:pass@host/db"   // শুধু সার্ভারে!
SESSION_SECRET="long-random-secret-key"        // শুধু সার্ভারে!
NEXT_PUBLIC_SITE_URL="https://devschool.app"   // ব্রাউজারেও যাবে!
\`\`\`

## \`next.config.ts\` কনফিগারেশন

\`\`\`text
// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/old-blog', destination: '/blog', permanent: true },
    ]
  },
}

export default nextConfig
\`\`\`

[[warning]]
কোনো সিক্রেট কী-এর নামের আগে ভুল করেও **\`NEXT_PUBLIC_\`** বসাবে না — Next.js সেটি বিল্ডের সময় সরাসরি ব্রাউজারের JavaScript বান্ডেলে ঢুকিয়ে দেয়!
[[/warning]]

## TryIt: Env ভ্যারিয়েবল নিরাপত্তা পরীক্ষক

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button class="alt" onclick="inspect('DATABASE_URL')">DATABASE_URL</button>
<button onclick="inspect('NEXT_PUBLIC_SITE_URL')">NEXT_PUBLIC_SITE_URL</button>
<button class="alt" onclick="inspect('NEXT_PUBLIC_SECRET_KEY')">NEXT_PUBLIC_SECRET_KEY</button>
<pre id="out">Inspect env variable exposure</pre>

<script>
  function inspect(name) {
    const out = document.getElementById('out');
    if (name === 'DATABASE_URL') {
      out.style.color = '#86efac';
      out.textContent = name + '\\nServer: accessible ✅\\nClient bundle: undefined (safe!)';
    } else if (name === 'NEXT_PUBLIC_SITE_URL') {
      out.style.color = '#93c5fd';
      out.textContent = name + '\\nServer: accessible ✅\\nClient bundle: inlined at build time (OK for public URL)';
    } else {
      out.style.color = '#fca5a5';
      out.textContent = name + '\\nDANGER ❌: NEXT_PUBLIC_ exposes secrets to EVERY browser visitor!';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Secrets such as database URLs and signing keys must never live inside source code or browser bundles. Next.js enforces a strict boundary using the **\`NEXT_PUBLIC_\`** prefix, while **\`next.config.ts\`** configures images, redirects, headers, and build options in TypeScript.

## Server-Only vs Browser Variables

\`\`\`text
// .env.local (never commit to Git!)
DATABASE_URL="postgresql://user:pass@host/db"   // server only
SESSION_SECRET="long-random-secret-key"        // server only
NEXT_PUBLIC_SITE_URL="https://devschool.app"   // inlined into client JS
\`\`\`

## Typed \`next.config.ts\`

\`\`\`text
// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/old-blog', destination: '/blog', permanent: true },
    ]
  },
}

export default nextConfig
\`\`\`

[[warning]]
Never prefix a private token, API key, or database password with **\`NEXT_PUBLIC_\`**—Next.js embeds those values directly into the public client bundle during build time.
[[/warning]]

## Try It: Env Exposure Inspector

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<button class="alt" onclick="inspect('DATABASE_URL')">DATABASE_URL</button>
<button onclick="inspect('NEXT_PUBLIC_SITE_URL')">NEXT_PUBLIC_SITE_URL</button>
<button class="alt" onclick="inspect('NEXT_PUBLIC_SECRET_KEY')">NEXT_PUBLIC_SECRET_KEY</button>
<pre id="out">Inspect env variable exposure</pre>

<script>
  function inspect(name) {
    const out = document.getElementById('out');
    if (name === 'DATABASE_URL') {
      out.style.color = '#86efac';
      out.textContent = name + '\\nServer: accessible ✅\\nClient bundle: undefined (safe!)';
    } else if (name === 'NEXT_PUBLIC_SITE_URL') {
      out.style.color = '#93c5fd';
      out.textContent = name + '\\nServer: accessible ✅\\nClient bundle: inlined at build time (OK for public URL)';
    } else {
      out.style.color = '#fca5a5';
      out.textContent = name + '\\nDANGER ❌: NEXT_PUBLIC_ exposes secrets to EVERY browser visitor!';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো API কী ব্রাউজারের Client Component থেকে লুকিয়ে শুধু সার্ভারে রাখতে চাইলে কী করতে হবে?',
        questionEn: 'How do you guarantee an API key stays server-only and never leaks into client JavaScript?',
        explanationBn: 'ভ্যারিয়েবল নামের আগে `NEXT_PUBLIC_` দেবে না এবং কেবল সার্ভার ফাইল (Server Component, Route Handler, Server Action) থেকে পড়বে।',
        explanationEn: 'Omit the `NEXT_PUBLIC_` prefix and read `process.env.KEY` exclusively on the server.',
        options: [
          { textBn: '`NEXT_PUBLIC_` প্রিফিক্স বাদ দিয়ে শুধু সার্ভারে ব্যবহার করা', textEn: 'Omit `NEXT_PUBLIC_` and read it only in server code', isCorrect: true },
          { textBn: '`NEXT_PUBLIC_` যোগ করে এনক্রিপ্ট করা', textEn: 'Add `NEXT_PUBLIC_` to auto-encrypt it', isCorrect: false },
          { textBn: 'Client Component-এ `const key = "..."` লেখা', textEn: 'Define `const key = "..."` inside a Client Component', isCorrect: false },
          { textBn: '`public/` ফোল্ডারে `.env` রাখা', textEn: 'Move `.env` into the `public/` folder', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`next.config.ts`-এ পুরোনো URL `/old-blog` কে স্থায়ীভাবে (308/301) `/blog`-এ পাঠাতে কোন প্রপার্টি দিতে হয়?',
        questionEn: 'Which boolean inside a `next.config.ts` redirect entry marks the redirect as permanent?',
        explanationBn: '`permanent: true` দিলে ব্রাউজার ও সার্চ ইঞ্জিন স্থায়ী রিডাইরেক্ট বুঝতে পারে এবং SEO মান ধরে রাখে।',
        explanationEn: 'Setting `permanent: true` issues a permanent redirect status for browsers and search engines.',
        options: [
          { textBn: '`permanent: true`', textEn: '`permanent: true`', isCorrect: true },
          { textBn: '`forever: true`', textEn: '`forever: true`', isCorrect: false },
          { textBn: '`static: true`', textEn: '`static: true`', isCorrect: false },
          { textBn: '`cache: true`', textEn: '`cache: true`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'database-prisma',
    groupKey: 'next-fullstack',
    sortOrder: 20,
    titleBn: 'Connecting PostgreSQL / Prisma in Next.js',
    titleEn: 'Connecting PostgreSQL / Prisma in Next.js',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Server Component ও Server Action থেকে সরাসরি **PostgreSQL + Prisma** ব্যবহার করতে পারবে — কোনো অতিরিক্ত মধ্যবর্তী REST লেয়ার ছাড়াই! শুধু ডেভেলপমেন্টের সময় Hot Reload-এ বারবার নতুন DB কানেকশন তৈরি হওয়া আটকাতে **singleton প্যাটার্ন** ব্যবহার করবে।

## Prisma Singleton (\`lib/prisma.ts\`)

\`\`\`text
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
\`\`\`

## Server Component থেকে সরাসরি টাইপড কোয়েরি

\`\`\`text
// app/posts/page.tsx
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { id: true, slug: true, title: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}
\`\`\`

[[tip]]
সবসময় **\`select\`** দিয়ে শুধু প্রয়োজনীয় কলামগুলোই আনবে — এতে পাসওয়ার্ড হ্যাশ বা অপ্রয়োজনীয় বড় টেক্সট কলাম ভুল করে ক্লায়েন্টে যাওয়ার ঝুঁকি কমে এবং কোয়েরিও দ্রুত হয়!
[[/tip]]

## TryIt: Prisma \`findMany\` কোয়েরি প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="run(true)">published: true</button>
<button class="alt" onclick="run(false)">All posts (no filter)</button>
<pre id="out">Run simulated Prisma query</pre>

<script>
  const rows = [
    { id: '1', slug: 'app-router', title: 'App Router Basics', published: true },
    { id: '2', slug: 'draft-seo', title: 'SEO Draft', published: false },
    { id: '3', slug: 'prisma-tips', title: 'Prisma Singleton', published: true },
  ];
  function run(onlyPub) {
    const res = onlyPub ? rows.filter(r => r.published) : rows;
    document.getElementById('out').textContent = JSON.stringify(
      res.map(({ id, slug, title }) => ({ id, slug, title })),
      null,
      2
    );
  }
  run(true);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Because Server Components and Server Actions run exclusively on the server, you can query **PostgreSQL with Prisma** directly—no extra internal REST hops required. Use a singleton instance in \`lib/prisma.ts\` so development reloads do not exhaust your database connection pool.

## The Prisma Singleton Pattern

\`\`\`text
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
\`\`\`

## Querying Directly from a Server Component

\`\`\`text
// app/posts/page.tsx
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { id: true, slug: true, title: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}
\`\`\`

[[tip]]
Always narrow database responses with **\`select\`**—it keeps queries lean and prevents sensitive fields like password hashes from ever being serialized to client components.
[[/tip]]

## Try It: Prisma \`findMany\` Filter Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="run(true)">published: true</button>
<button class="alt" onclick="run(false)">All posts (no filter)</button>
<pre id="out">Run simulated Prisma query</pre>

<script>
  const rows = [
    { id: '1', slug: 'app-router', title: 'App Router Basics', published: true },
    { id: '2', slug: 'draft-seo', title: 'SEO Draft', published: false },
    { id: '3', slug: 'prisma-tips', title: 'Prisma Singleton', published: true },
  ];
  function run(onlyPub) {
    const res = onlyPub ? rows.filter(r => r.published) : rows;
    document.getElementById('out').textContent = JSON.stringify(
      res.map(({ id, slug, title }) => ({ id, slug, title })),
      null,
      2
    );
  }
  run(true);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js ডেভেলপমেন্ট মোডে `PrismaClient`-কে `globalThis`-এ সংরক্ষণ (singleton) করা হয় কেন?',
        questionEn: 'Why store the shared `PrismaClient` instance on `globalThis` during Next.js development?',
        explanationBn: 'Hot Reload-এ প্রতিবার ফাইল রিলোড হলে যেন নতুন DB কানেকশন পুল তৈরি হয়ে "too many connections" এরর না আসে।',
        explanationEn: 'It prevents hot reloads from spawning a fresh database connection pool on every edit.',
        options: [
          { textBn: 'Hot Reload-এ বারবার নতুন DB কানেকশন তৈরি হওয়া আটকাতে', textEn: 'To avoid exhausting DB connections across hot reloads', isCorrect: true },
          { textBn: 'ব্রাউজার থেকে সরাসরি SQL চালানোর জন্য', textEn: 'To allow browsers to run raw SQL directly', isCorrect: false },
          { textBn: 'ডাটাবেস ব্যাকআপ নেওয়ার জন্য', textEn: 'To schedule automatic database backups', isCorrect: false },
          { textBn: 'Tailwind ক্লাস জেনারেট করতে', textEn: 'To generate Tailwind utility classes', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`prisma.user.findMany()`-এ `select` অপশন ব্যবহারের প্রধান নিরাপত্তা সুবিধা কী?',
        questionEn: 'What is the main security benefit of specifying `select` in Prisma queries?',
        explanationBn: '`select` কেবল নির্দিষ্ট কলামগুলোই রিটার্ন করে, ফলে `passwordHash`-এর মতো সংবেদনশীল ফিল্ড কখনোই লিক হয় না।',
        explanationEn: '`select` explicitly returns only safe columns so secrets like `passwordHash` are never exposed.',
        options: [
          { textBn: '`passwordHash`-এর মতো সংবেদনশীল কলাম ভুল করে এক্সপোজ হওয়া আটকায়', textEn: 'It prevents sensitive columns like `passwordHash` from being returned', isCorrect: true },
          { textBn: 'HTTPS এনক্রিপশন বন্ধ করে', textEn: 'It disables TLS encryption', isCorrect: false },
          { textBn: 'সব রো ডিলিট করে দেয়', textEn: 'It deletes unused rows automatically', isCorrect: false },
          { textBn: 'অথেনটিকেশন বাদ দেয়', textEn: 'It replaces authentication checks', isCorrect: false },
        ],
      },
    ],
  },
]
