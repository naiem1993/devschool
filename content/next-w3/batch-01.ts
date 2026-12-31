import type { NextChapterDef } from './types'

export const NEXT_BATCH_01: NextChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'next-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'Next.js Home',
    titleEn: 'Next.js Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**Next.js** হলো React-এর সবচেয়ে জনপ্রিয় ফুল-স্ট্যাক ফ্রেমওয়ার্ক — যেটি দিয়ে রাউটিং, সার্ভার রেন্ডারিং, API এন্ডপয়েন্ট, SEO এবং অপটিমাইজেশন সব এক প্রজেক্টেই পাওয়া যায়!

## এই কোর্সে যা শিখবে (২৫টি আধুনিক চ্যাপ্টার)

- **Foundations:** App Router, ফোল্ডার স্ট্রাকচার, Layouts, \`<Link>\` ও ডাইনামিক রাউট
- **Server & Client Rendering:** React Server Components, \`'use client'\`, Suspense, Streaming, \`next/image\`
- **Full-Stack Features:** Route Handlers (\`route.ts\`), Server Actions, Caching, Metadata SEO ও Prisma
- **Production & Capstone:** \`[locale]\` i18n, টেস্টিং, ডিপ্লয়মেন্ট ও ফুল-স্ট্যাক ব্লগ প্রজেক্ট

## তোমার প্রথম Next.js পেজ

\`\`\`text
// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Hello Next.js App Router!</h1>
      <p>Server-first React by default.</p>
    </main>
  )
}
\`\`\`

## TryIt: App Router পেজ ট্রি প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .tabs { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; font-weight: 700; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #bae6fd; line-height: 1.5; }
</style>

<div class="tabs">
  <button id="t-home" class="on" onclick="pick('home')">/</button>
  <button id="t-about" onclick="pick('about')">/about</button>
  <button id="t-blog" onclick="pick('blog')">/blog/nextjs-16</button>
</div>
<pre id="out"></pre>

<script>
  const views = {
    home: 'File: app/page.tsx\\nLayout: app/layout.tsx\\nRendered: <h1>Home</h1>',
    about: 'File: app/about/page.tsx\\nLayout: app/layout.tsx\\nRendered: <h1>About</h1>',
    blog: 'File: app/blog/[slug]/page.tsx\\nparams: { slug: "nextjs-16" }\\nRendered: <article>nextjs-16</article>',
  };
  function pick(k) {
    ['home', 'about', 'blog'].forEach((id) => {
      document.getElementById('t-' + id).className = id === k ? 'on' : '';
    });
    document.getElementById('out').textContent = views[k];
  }
  pick('home');
</script>
\`\`\`

[[tip]]
এই কোর্সের প্রতিটি লেসন **Next.js App Router** ও **React 19** স্ট্যান্ডার্ডে লেখা। ব্রাউজারের TryIt সিমুলেটরগুলো অফলাইন-সেফ, আর কোড ব্লকগুলো সরাসরি তোমার Next.js প্রজেক্টে কপি করে চালাতে পারবে।
[[/tip]]

## শুরু করার আগে কুইজ

[[quiz]]`,
    contentEn: `**Next.js** is the production React framework that unifies file-based routing, server rendering, API endpoints, image optimization, and SEO inside one cohesive project.

## What You Will Build & Learn (25 Chapters)

- **Foundations:** App Router, folder structure, nested layouts, \`<Link>\`, and dynamic routes
- **Server & Client Rendering:** React Server Components, \`'use client'\`, Suspense, Streaming, and \`next/image\`
- **Full-Stack Features:** Route Handlers (\`route.ts\`), Server Actions, revalidation, Metadata SEO, and Prisma
- **Production & Capstone:** \`[locale]\` i18n, testing, deployment checklist, and a full-stack blog capstone

## Your First App Router Page

\`\`\`text
// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Hello Next.js App Router!</h1>
      <p>Server-first React by default.</p>
    </main>
  )
}
\`\`\`

## Try It: App Router Path Resolver

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .tabs { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; font-weight: 700; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #bae6fd; line-height: 1.5; }
</style>

<div class="tabs">
  <button id="t-home" class="on" onclick="pick('home')">/</button>
  <button id="t-about" onclick="pick('about')">/about</button>
  <button id="t-blog" onclick="pick('blog')">/blog/nextjs-16</button>
</div>
<pre id="out"></pre>

<script>
  const views = {
    home: 'File: app/page.tsx\\nLayout: app/layout.tsx\\nRendered: <h1>Home</h1>',
    about: 'File: app/about/page.tsx\\nLayout: app/layout.tsx\\nRendered: <h1>About</h1>',
    blog: 'File: app/blog/[slug]/page.tsx\\nparams: { slug: "nextjs-16" }\\nRendered: <article>nextjs-16</article>',
  };
  function pick(k) {
    ['home', 'about', 'blog'].forEach((id) => {
      document.getElementById('t-' + id).className = id === k ? 'on' : '';
    });
    document.getElementById('out').textContent = views[k];
  }
  pick('home');
</script>
\`\`\`

[[tip]]
Every lesson targets modern **Next.js App Router** and **React 19**. Interactive TryIt boxes run right in your browser, while code fences are ready to drop into a real Next.js project.
[[/tip]]

## Warm-Up Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js App Router-এ কোনো ফোল্ডারকে পাবলিক URL পেজ হিসেবে প্রকাশ করতে কোন ফাইলটি তৈরি করতে হয়?',
        questionEn: 'Which special filename makes a route segment publicly accessible in the Next.js App Router?',
        explanationBn: '`app/` ফোল্ডারের ভেতরে `page.tsx` (বা `.js`) তৈরি করলেই কেবল সেই রাউটটি ব্রাউজারে দেখা যায়।',
        explanationEn: 'A folder inside `app/` only becomes a navigable URL route when it contains a `page.tsx` file.',
        options: [
          { textBn: '`page.tsx`', textEn: '`page.tsx`', isCorrect: true },
          { textBn: '`index.html`', textEn: '`index.html`', isCorrect: false },
          { textBn: '`view.tsx`', textEn: '`view.tsx`', isCorrect: false },
          { textBn: '`screen.ts`', textEn: '`screen.ts`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Next.js App Router-এ ডিফল্টভাবে প্রতিটি কম্পোনেন্ট কোন ধরনের কম্পোনেন্ট হয়?',
        questionEn: 'By default, every component inside the Next.js `app/` directory is a:',
        explanationBn: 'App Router-এ সব কম্পোনেন্ট ডিফল্টভাবে React Server Component — ইন্টারঅ্যাক্টিভ হুক লাগলে উপরে `\'use client\'` লিখতে হয়।',
        explanationEn: 'Components inside `app/` default to React Server Components unless opted into client rendering with `\'use client\'`.',
        options: [
          { textBn: 'Server Component', textEn: 'Server Component', isCorrect: true },
          { textBn: 'Client Component', textEn: 'Client Component', isCorrect: false },
          { textBn: 'Web Worker', textEn: 'Web Worker', isCorrect: false },
          { textBn: 'Express Controller', textEn: 'Express Controller', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'introduction',
    groupKey: 'next-basics',
    sortOrder: 2,
    titleBn: 'What is Next.js & App Router',
    titleEn: 'What is Next.js & App Router',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুধু React (SPA) দিয়ে ওয়েবসাইট বানালে ব্রাউজারে প্রথমে একটি ফাঁকা HTML ফাইল যায়, তারপর জাভাস্ক্রিপ্ট ডাউনলোড হয়ে পেজ তৈরি হয়। এতে SEO ও প্রথম লোডের গতি কমে যায়। **Next.js** সার্ভারেই HTML তৈরি করে পাঠায় — তাই পেজ দ্রুত লোড হয় এবং Google সহজেই কনটেন্ট পড়তে পারে!

## সাধারণ React SPA বনাম Next.js App Router

| বৈশিষ্ট্য | সাধারণ React (Vite SPA) | Next.js App Router |
| :--- | :--- | :--- |
| রাউটিং | আলাদা লাইব্রেরি (\`react-router\`) | বিল্ট-ইন ফোল্ডারভিত্তিক রাউটিং |
| প্রথম HTML | খালি \`<div id="root"></div>\` | সার্ভারে রেন্ডার করা পূর্ণ HTML |
| ব্যাকএন্ড API | আলাদা Express সার্ভার লাগে | বিল্ট-ইন \`route.ts\` ও Server Actions |
| ইমেজ ও ফন্ট | ম্যানুয়াল অপটিমাইজেশন | বিল্ট-ইন \`next/image\` ও \`next/font\` |

## TryIt: SPA বনাম SSR লোডিং ফ্লো

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="show('spa')">Client SPA</button>
<button class="alt" onclick="show('ssr')">Next.js Server Render</button>
<pre id="out">Choose a rendering model</pre>

<script>
  const map = {
    spa: '1. Browser gets empty HTML\\n2. Downloads JS bundle\\n3. Runs React + fetch()\\n4. User finally sees content',
    ssr: '1. Server renders React to HTML\\n2. Browser paints real content immediately\\n3. JS hydrates only interactive parts',
  };
  function show(k) { document.getElementById('out').textContent = map[k]; }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `A plain client-side React app ships a nearly empty HTML shell and waits for JavaScript to download, execute, and fetch data before users see real content. **Next.js** flips that default by rendering HTML on the server first—delivering faster initial paints, built-in SEO, and integrated backend endpoints.

## Client SPA vs Next.js App Router

| Capability | Plain React SPA (Vite) | Next.js App Router |
| :--- | :--- | :--- |
| Routing | External router library | Built-in file-system routing |
| Initial HTML | Empty \`<div id="root"></div>\` | Server-rendered HTML payload |
| Backend Logic | Separate server process | Built-in \`route.ts\` & Server Actions |
| Media & Fonts | Manual optimization | Built-in \`next/image\` & \`next/font\` |

## Try It: Compare SPA vs Server Rendering Flow

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="show('spa')">Client SPA</button>
<button class="alt" onclick="show('ssr')">Next.js Server Render</button>
<pre id="out">Choose a rendering model</pre>

<script>
  const map = {
    spa: '1. Browser gets empty HTML\\n2. Downloads JS bundle\\n3. Runs React + fetch()\\n4. User finally sees content',
    ssr: '1. Server renders React to HTML\\n2. Browser paints real content immediately\\n3. JS hydrates only interactive parts',
  };
  function show(k) { document.getElementById('out').textContent = map[k]; }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সাধারণ React SPA-এর তুলনায় Next.js-এ SEO ভালো হওয়ার মূল কারণ কী?',
        questionEn: 'Why does Next.js typically deliver stronger SEO out of the box than a client-only React SPA?',
        explanationBn: 'Next.js সার্ভারেই আসল কনটেন্টসহ HTML তৈরি করে পাঠায়, তাই সার্চ ইঞ্জিন ক্রলারগুলো JS ছাড়াই পেজ পড়তে পারে।',
        explanationEn: 'Next.js sends pre-rendered HTML containing real content immediately so crawlers do not depend on client-side JS execution.',
        options: [
          { textBn: 'সার্ভার থেকেই কনটেন্টসহ পূর্ণ HTML পাঠানো হয়', textEn: 'Real HTML content is rendered on the server first', isCorrect: true },
          { textBn: 'এটি CSS ফাইল ডিলিট করে দেয়', textEn: 'It strips CSS files during build', isCorrect: false },
          { textBn: 'এতে ইমেজ ব্যবহার করা যায় না', textEn: 'It disables images completely', isCorrect: false },
          { textBn: 'এটি কেবল অফলাইনে চলে', textEn: 'It only runs offline', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পুরোনো Pages Router-এর তুলনায় আধুনিক Next.js-এর কোন রাউটারে Server Components ডিফল্টভাবে থাকে?',
        questionEn: 'Which Next.js router enables React Server Components and nested layouts by default?',
        explanationBn: 'আধুনিক `app/` ডিরেক্টরিভিত্তিক App Router-এ Server Components ও nested `layout.tsx` ডিফল্ট।',
        explanationEn: 'The modern `app/`-based App Router ships with Server Components and nested layouts by default.',
        options: [
          { textBn: 'App Router (`app/`)', textEn: 'App Router (`app/`)', isCorrect: true },
          { textBn: 'Pages Router (`pages/`)', textEn: 'Pages Router (`pages/`)', isCorrect: false },
          { textBn: 'Hash Router (`#/`)', textEn: 'Hash Router (`#/`)', isCorrect: false },
          { textBn: 'Express Router', textEn: 'Express Router', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'setup-structure',
    groupKey: 'next-basics',
    sortOrder: 3,
    titleBn: 'Project Setup & Folder Structure',
    titleEn: 'Project Setup & Folder Structure',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি কমান্ডেই TypeScript, Tailwind CSS ও App Router সহ আধুনিক Next.js প্রজেক্ট তৈরি হয়ে যায়!

## নতুন প্রজেক্ট তৈরি ও চালু করা

\`\`\`text
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## গুরুত্বপূর্ণ ফোল্ডার ও ফাইল স্ট্রাকচার

\`\`\`text
my-app/
  app/
    layout.tsx       // সব পেজের মূল HTML শেল (Root Layout)
    globals.css      // Tailwind ও গ্লোবাল CSS
    page.tsx         // "/" হোমপেজ
    loading.tsx      // অটোমেটিক লোডিং UI
    error.tsx        // এরর বাউন্ডারি ('use client')
    not-found.tsx    // কাস্টম 404 পেজ
    api/
      health/
        route.ts     // GET /api/health এন্ডপয়েন্ট
  components/        // রিইউজেবল UI কম্পোনেন্ট
  lib/               // ডাটাবেস ও হেল্পার ফাংশন
  public/            // স্ট্যাটিক ছবি ও ফাইল
  next.config.ts     // Next.js কনফিগারেশন
\`\`\`

[[tip]]
**\`app/\`** ফোল্ডারের ভেতরে \`components/\` বা \`lib/\` রাখলেও কোনো রাউট তৈরি হয় না — যতক্ষণ না ভেতরে \`page.tsx\` বা \`route.ts\` থাকে। তবে আলাদা রুটে রাখলে প্রজেক্ট আরও পরিষ্কার থাকে!
[[/tip]]

## TryIt: স্পেশাল ফাইল এক্সপ্লোরার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 9px; cursor: pointer; }
  button:hover { border-color: #38bdf8; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<div class="btns">
  <button onclick="info('layout')">layout.tsx</button>
  <button onclick="info('page')">page.tsx</button>
  <button onclick="info('route')">route.ts</button>
  <button onclick="info('loading')">loading.tsx</button>
  <button onclick="info('error')">error.tsx</button>
</div>
<pre id="out">Click any Next.js file convention</pre>

<script>
  const desc = {
    layout: 'layout.tsx → Shared UI wrapper preserved across navigations (must wrap {children}).',
    page: 'page.tsx → Unique UI for a route; makes the folder publicly reachable.',
    route: 'route.ts → HTTP API endpoint (GET, POST, PATCH, DELETE) without UI.',
    loading: 'loading.tsx → Automatic React Suspense fallback while the route streams.',
    error: 'error.tsx → Client Error Boundary ("use client") catching runtime errors in that segment.',
  };
  function info(k) { document.getElementById('out').textContent = desc[k]; }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `One CLI command scaffolds a modern Next.js workspace with TypeScript, ESLint, Tailwind CSS, and the App Router already wired up.

## Creating & Starting a Project

\`\`\`text
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## Key App Router Structure

\`\`\`text
my-app/
  app/
    layout.tsx       // Root HTML shell wrapping every route
    globals.css      // Global Tailwind styles
    page.tsx         // "/" home route
    loading.tsx      // Automatic Suspense fallback
    error.tsx        // Segment error boundary ('use client')
    not-found.tsx    // Custom 404 UI
    api/
      health/
        route.ts     // GET /api/health endpoint
  components/        // Reusable UI components
  lib/               // Data helpers, Prisma client, auth
  public/            // Static images & icons
  next.config.ts     // Framework configuration
\`\`\`

[[tip]]
Folders inside \`app/\` only become public routes when they contain \`page.tsx\` or \`route.ts\`, so colocated helpers are safe—though keeping shared UI inside \`components/\` and utilities inside \`lib/\` keeps large repos easier to scan.
[[/tip]]

## Try It: App Router File Convention Explorer

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 9px; cursor: pointer; }
  button:hover { border-color: #38bdf8; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<div class="btns">
  <button onclick="info('layout')">layout.tsx</button>
  <button onclick="info('page')">page.tsx</button>
  <button onclick="info('route')">route.ts</button>
  <button onclick="info('loading')">loading.tsx</button>
  <button onclick="info('error')">error.tsx</button>
</div>
<pre id="out">Click any Next.js file convention</pre>

<script>
  const desc = {
    layout: 'layout.tsx → Shared UI wrapper preserved across navigations (must wrap {children}).',
    page: 'page.tsx → Unique UI for a route; makes the folder publicly reachable.',
    route: 'route.ts → HTTP API endpoint (GET, POST, PATCH, DELETE) without UI.',
    loading: 'loading.tsx → Automatic React Suspense fallback while the route streams.',
    error: 'error.tsx → Client Error Boundary ("use client") catching runtime errors in that segment.',
  };
  function info(k) { document.getElementById('out').textContent = desc[k]; }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js প্রজেক্টে স্ট্যাটিক ছবি বা `robots.txt` কোন ফোল্ডারে রাখলে `/` পাথে সরাসরি সার্ভ হয়?',
        questionEn: 'Which top-level directory serves static files like images and `robots.txt` directly from `/`?',
        explanationBn: '`public/` ফোল্ডারে রাখা যেকোনো ফাইল (যেমন `public/logo.png`) সরাসরি `/logo.png` URL-এ পাওয়া যায়।',
        explanationEn: 'Files inside `public/` are served from the site root (e.g., `public/logo.png` maps to `/logo.png`).',
        options: [
          { textBn: '`public/`', textEn: '`public/`', isCorrect: true },
          { textBn: '`lib/`', textEn: '`lib/`', isCorrect: false },
          { textBn: '`app/static/`', textEn: '`app/static/`', isCorrect: false },
          { textBn: '`components/`', textEn: '`components/`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই ফোল্ডারে `page.tsx` এবং `route.ts` একসাথে রাখলে Next.js কী করে?',
        questionEn: 'Can a single route folder contain both `page.tsx` and `route.ts` at the same level?',
        explanationBn: 'না — `page.tsx` এবং `route.ts` একই URL দখল করে বলে বিল্ড এরর দেয়; তাই API গুলো `app/api/...` ফোল্ডারে রাখা হয়।',
        explanationEn: 'No—both files compete for the same route path, so API endpoints normally live under `app/api/...`.',
        options: [
          { textBn: 'কনফ্লিক্ট হয় — তাই API রাউট আলাদা `app/api/` ফোল্ডারে রাখা হয়', textEn: 'No—they conflict, so API routes live under `app/api/`', isCorrect: true },
          { textBn: 'দুটিই একসাথে HTML ও JSON পাঠায়', textEn: 'Both serve HTML and JSON together', isCorrect: false },
          { textBn: 'Next.js `route.ts` অটোমেটিক ডিলিট করে দেয়', textEn: 'Next.js deletes `route.ts` automatically', isCorrect: false },
          { textBn: 'এটি কেবল প্রোডাকশনে কাজ করে', textEn: 'It only works in production builds', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'routing-pages',
    groupKey: 'next-basics',
    sortOrder: 4,
    titleBn: 'File-based Routing, Pages & Layouts',
    titleEn: 'File-based Routing, Pages & Layouts',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Next.js-এ প্রতিটি ফোল্ডারই একেকটি URL সেগমেন্ট! আর সবচেয়ে দারুণ সুবিধা হলো **Nested Layouts** — সাইডবার বা নেভবার বারবার রেন্ডার না করে কেবল ভেতরের \`{children}\` অংশটুকু বদলে যায়।

## Root Layout ও Nested Layout

\`\`\`text
// app/layout.tsx (সব পেজে থাকে)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>DevSchool Navbar</header>
        {children}
      </body>
    </html>
  )
}
\`\`\`

\`\`\`text
// app/dashboard/layout.tsx (শুধু /dashboard/* পেজে)
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside>Dashboard Sidebar</aside>
      <main>{children}</main>
    </div>
  )
}
\`\`\`

[[important]]
শুধুমাত্র **Root Layout** (\`app/layout.tsx\`) ফাইলেই \`<html>\` এবং \`<body>\` ট্যাগ থাকবে। ভেতরের nested layout-এ কখনো \`<html>\` বা \`<body>\` লিখবে না!
[[/important]]

## TryIt: Nested Layout প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 12px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .nav { background: #1e293b; padding: 6px 10px; border-radius: 6px; margin-bottom: 8px; display: flex; gap: 8px; }
  button { border: none; border-radius: 5px; padding: 4px 8px; background: #334155; color: #e2e8f0; cursor: pointer; font-weight: 700; }
  button.on { background: #38bdf8; color: #082f49; }
  .shell { display: flex; gap: 8px; }
  .side { width: 120px; background: #172554; border: 1px solid #1d4ed8; padding: 8px; border-radius: 6px; }
  .main { flex: 1; background: #020617; border: 1px solid #334155; padding: 8px; border-radius: 6px; color: #bae6fd; }
</style>

<div class="nav">
  <button id="b-home" class="on" onclick="go('home')">/</button>
  <button id="b-dash" onclick="go('dash')">/dashboard</button>
  <button id="b-set" onclick="go('set')">/dashboard/settings</button>
</div>
<div id="view"></div>

<script>
  function go(p) {
    ['home', 'dash', 'set'].forEach((id) => {
      document.getElementById('b-' + id).className = id === p ? 'on' : '';
    });
    const el = document.getElementById('view');
    if (p === 'home') {
      el.innerHTML = '<div class="main">RootLayout → HomePage (no sidebar)</div>';
    } else {
      const page = p === 'dash' ? 'DashboardOverview' : 'DashboardSettings';
      el.innerHTML = '<div class="shell"><div class="side">DashboardLayout<br/>(preserved!)</div><div class="main">Page: ' + page + '</div></div>';
    }
  }
  go('home');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Folders define your URL segments in the App Router, and **nested layouts** wrap child segments so shared chrome—like navbars and sidebars—persists without losing state or re-mounting between navigations.

## Root Layout vs Nested Layout

\`\`\`text
// app/layout.tsx (wraps the entire app)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>DevSchool Navbar</header>
        {children}
      </body>
    </html>
  )
}
\`\`\`

\`\`\`text
// app/dashboard/layout.tsx (wraps /dashboard/* only)
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside>Dashboard Sidebar</aside>
      <main>{children}</main>
    </div>
  )
}
\`\`\`

[[important]]
Only the **root layout** (\`app/layout.tsx\`) may render \`<html>\` and \`<body>\`. Nested layouts only wrap their segment’s \`{children}\`.
[[/important]]

## Try It: Nested Layout Visualizer

\`\`\`html
<style>
  body { margin: 0; padding: 12px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .nav { background: #1e293b; padding: 6px 10px; border-radius: 6px; margin-bottom: 8px; display: flex; gap: 8px; }
  button { border: none; border-radius: 5px; padding: 4px 8px; background: #334155; color: #e2e8f0; cursor: pointer; font-weight: 700; }
  button.on { background: #38bdf8; color: #082f49; }
  .shell { display: flex; gap: 8px; }
  .side { width: 120px; background: #172554; border: 1px solid #1d4ed8; padding: 8px; border-radius: 6px; }
  .main { flex: 1; background: #020617; border: 1px solid #334155; padding: 8px; border-radius: 6px; color: #bae6fd; }
</style>

<div class="nav">
  <button id="b-home" class="on" onclick="go('home')">/</button>
  <button id="b-dash" onclick="go('dash')">/dashboard</button>
  <button id="b-set" onclick="go('set')">/dashboard/settings</button>
</div>
<div id="view"></div>

<script>
  function go(p) {
    ['home', 'dash', 'set'].forEach((id) => {
      document.getElementById('b-' + id).className = id === p ? 'on' : '';
    });
    const el = document.getElementById('view');
    if (p === 'home') {
      el.innerHTML = '<div class="main">RootLayout → HomePage (no sidebar)</div>';
    } else {
      const page = p === 'dash' ? 'DashboardOverview' : 'DashboardSettings';
      el.innerHTML = '<div class="shell"><div class="side">DashboardLayout<br/>(preserved!)</div><div class="main">Page: ' + page + '</div></div>';
    }
  }
  go('home');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন layout ফাইলে `<html>` এবং `<body>` ট্যাগ থাকা বাধ্যতামূলক?',
        questionEn: 'Which layout file must render the `<html>` and `<body>` tags in a Next.js App Router app?',
        explanationBn: 'একমাত্র Root Layout (`app/layout.tsx`) ফাইলেই `<html>` এবং `<body>` থাকতে হয়; অন্য nested layout-এ নয়।',
        explanationEn: 'Only the top-level root layout (`app/layout.tsx`) defines `<html>` and `<body>`.',
        options: [
          { textBn: 'শুধুমাত্র Root Layout (`app/layout.tsx`)', textEn: 'Only the root layout (`app/layout.tsx`)', isCorrect: true },
          { textBn: 'প্রতিটি `page.tsx` ফাইলে', textEn: 'Every `page.tsx` file', isCorrect: false },
          { textBn: 'প্রতিটি nested `layout.tsx` ফাইলে', textEn: 'Every nested `layout.tsx` file', isCorrect: false },
          { textBn: '`next.config.ts` ফাইলে', textEn: 'Inside `next.config.ts`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`/dashboard` থেকে `/dashboard/settings` পেজে গেলে `app/dashboard/layout.tsx`-এর কী হয়?',
        questionEn: 'What happens to `app/dashboard/layout.tsx` when navigating from `/dashboard` to `/dashboard/settings`?',
        explanationBn: 'Next.js shared layout টিকে রিমাইন করে এবং স্টেট অক্ষুণ্ণ রেখে কেবল ভেতরের `page.tsx` অংশ বদলে দেয়।',
        explanationEn: 'Next.js preserves the shared layout instance and its state, swapping only the child page segment.',
        options: [
          { textBn: 'এটি রিমাইন করে ও স্টেট অক্ষুণ্ণ রাখে — কেবল `{children}` বদলায়', textEn: 'It stays mounted with its state while only `{children}` swaps', isCorrect: true },
          { textBn: 'পুরো ব্রাউজার ট্যাব রিলোড হয়', textEn: 'It forces a full browser page reload', isCorrect: false },
          { textBn: 'লেআউটটি মুছে গিয়ে শুধু `page.tsx` দেখায়', textEn: 'It unmounts and hides the sidebar', isCorrect: false },
          { textBn: '৪০৪ এরর দেয়', textEn: 'It triggers a 404 error', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'navigation-links',
    groupKey: 'next-basics',
    sortOrder: 5,
    titleBn: '`<Link>`, `usePathname` & Dynamic Routes',
    titleEn: '`<Link>`, `usePathname` & Dynamic Routes',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Next.js-এ অভ্যন্তরীণ পেজে যাওয়ার জন্য সাধারণ \`<a>\` ট্যাগের বদলে **\`<Link>\`** ব্যবহার করবে — এতে পুরো পেজ রিলোড হয় না এবং লিংকগুলো স্বয়ংক্রিয়ভাবে prefetch হয়ে যায়!

## \`<Link>\` ও Active State (\`usePathname\`)

\`\`\`text
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link href={href} className={active ? 'font-bold text-sky-400' : 'text-slate-300'}>
      {label}
    </Link>
  )
}
\`\`\`

## ডাইনামিক রাউট (\`[slug]/page.tsx\`) — আধুনিক Async \`params\`

\`\`\`text
// app/posts/[slug]/page.tsx
type Props = { params: Promise<{ slug: string }> }

export default async function PostPage({ params }: Props) {
  const { slug } = await params // Next.js 15/16-এ params একটি Promise!
  return <article>Reading post: {slug}</article>
}
\`\`\`

[[important]]
আধুনিক Next.js (15/16)-এ পেজ কম্পোনেন্টে \`params\` এবং \`searchParams\` হলো **Promise** — তাই সরাসরি \`params.slug\` না লিখে অবশ্যই **\`const { slug } = await params\`** লিখবে!
[[/important]]

## TryIt: ডাইনামিক রাউট ম্যাচিং টেস্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 7px 9px; margin-bottom: 8px; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<input id="url" value="/posts/hello-world" oninput="match()" />
<pre id="out"></pre>

<script>
  function match() {
    const val = document.getElementById('url').value.trim();
    const out = document.getElementById('out');
    const m = val.match(/^\\/posts\\/([^/]+)$/);
    if (m) {
      out.style.color = '#86efac';
      out.textContent = 'Matched: app/posts/[slug]/page.tsx\\nawait params → { slug: "' + m[1] + '" }';
    } else if (val === '/posts') {
      out.style.color = '#bae6fd';
      out.textContent = 'Matched: app/posts/page.tsx (list page)';
    } else {
      out.style.color = '#fca5a5';
      out.textContent = '404 → Try /posts or /posts/my-article';
    }
  }
  match();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Use Next.js’s **\`<Link>\`** component instead of plain \`<a>\` tags for internal navigation. It prefetches routes in the background and performs smooth client-side transitions without full browser reloads.

## Active Links with \`usePathname()\`

\`\`\`text
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link href={href} className={active ? 'font-bold text-sky-400' : 'text-slate-300'}>
      {label}
    </Link>
  )
}
\`\`\`

## Dynamic Segments (\`[slug]/page.tsx\`) with Async \`params\`

\`\`\`text
// app/posts/[slug]/page.tsx
type Props = { params: Promise<{ slug: string }> }

export default async function PostPage({ params }: Props) {
  const { slug } = await params // async Promise in Next.js 15/16
  return <article>Reading post: {slug}</article>
}
\`\`\`

[[important]]
In modern Next.js (15/16), \`params\` and \`searchParams\` are **Promises**. Always unwrap them with **\`const { slug } = await params\`** inside async Server Components!
[[/important]]

## Try It: Dynamic Segment Matcher

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 7px 9px; margin-bottom: 8px; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; }
</style>

<input id="url" value="/posts/hello-world" oninput="match()" />
<pre id="out"></pre>

<script>
  function match() {
    const val = document.getElementById('url').value.trim();
    const out = document.getElementById('out');
    const m = val.match(/^\\/posts\\/([^/]+)$/);
    if (m) {
      out.style.color = '#86efac';
      out.textContent = 'Matched: app/posts/[slug]/page.tsx\\nawait params → { slug: "' + m[1] + '" }';
    } else if (val === '/posts') {
      out.style.color = '#bae6fd';
      out.textContent = 'Matched: app/posts/page.tsx (list page)';
    } else {
      out.style.color = '#fca5a5';
      out.textContent = '404 → Try /posts or /posts/my-article';
    }
  }
  match();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Next.js 15/16 App Router-এ `app/posts/[slug]/page.tsx` ফাইলের `params` কীভাবে পড়তে হয়?',
        questionEn: 'How should you read `params` inside an async `app/posts/[slug]/page.tsx` in modern Next.js 15/16?',
        explanationBn: '`params` একটি Promise হওয়ায় `const { slug } = await params` দিয়ে unwrap করতে হয়।',
        explanationEn: 'Because `params` is a Promise in modern Next.js, unwrap it with `const { slug } = await params`.',
        options: [
          { textBn: '`const { slug } = await params`', textEn: '`const { slug } = await params`', isCorrect: true },
          { textBn: '`window.params.slug`', textEn: '`window.params.slug`', isCorrect: false },
          { textBn: '`document.slug`', textEn: '`document.slug`', isCorrect: false },
          { textBn: '`req.params.slug`', textEn: '`req.params.slug`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন কম্পোনেন্টে `usePathname()` হুকটি ব্যবহার করতে চাইলে ফাইলের একদম উপরে কী লেখা বাধ্যতামূলক?',
        questionEn: 'What directive is required at the top of a file that calls `usePathname()`?',
        explanationBn: '`usePathname()` একটি ক্লায়েন্ট হুক — তাই ফাইলের প্রথম লাইনে `\'use client\'` লিখতে হয়।',
        explanationEn: 'Navigation hooks like `usePathname()` only run on the client, so the file must start with `\'use client\'`.',
        options: [
          { textBn: '`\'use client\'`', textEn: '`\'use client\'`', isCorrect: true },
          { textBn: '`\'use server\'`', textEn: '`\'use server\'`', isCorrect: false },
          { textBn: '`\'use route\'`', textEn: '`\'use route\'`', isCorrect: false },
          { textBn: '`export const dynamic`', textEn: '`export const dynamic`', isCorrect: false },
        ],
      },
    ],
  },
]
