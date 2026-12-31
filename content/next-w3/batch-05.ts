import type { NextChapterDef } from './types'

export const NEXT_BATCH_05: NextChapterDef[] = [
  {
    slug: 'performance-bundle',
    groupKey: 'next-production',
    sortOrder: 21,
    titleBn: 'Performance, Code Splitting & Caching',
    titleEn: 'Performance, Code Splitting & Caching',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি দ্রুত ওয়েবসাইট মানেই ভালো ইউজার এক্সপেরিয়েন্স ও SEO! Next.js অটোমেটিক প্রতিটি রাউট আলাদা বান্ডেলে ভাগ করে (**Code Splitting**), কিন্তু ভারী চার্ট বা এডিটর কম্পোনেন্ট **\`next/dynamic\`** দিয়ে লেজি-লোড করলে প্রাথমিক লোড আরও অনেক দ্রুত হয়!

## ভারী Client Component লেজি-লোড (\`next/dynamic\`)

\`\`\`text
'use client'
import dynamic from 'next/dynamic'

const AnalyticsChart = dynamic(
  () => import('@/components/AnalyticsChart'),
  {
    loading: () => <p>Loading chart...</p>,
    ssr: false, // ব্রাউজার-নির্ভর লাইব্রেরির জন্য
  }
)

export function DashboardPanel() {
  return <AnalyticsChart />
}
\`\`\`

## দ্রুত পারফরম্যান্সের ৩টি গোল্ডেন রুল

- **সার্ভার-ফার্স্ট:** যতটা সম্ভব কোড Server Component-এ রাখো, যেন ব্রাউজার JS বান্ডেল ছোট থাকে।
- **প্যারালাল ফেচিং:** একে অপরের ওপর নির্ভরশীল না হলে \`await\` সিরিয়ালে না চালিয়ে **\`Promise.all([a(), b()])\`** চালাও।
- **স্মার্ট ক্যাশিং:** ধীরগতির অপরিবর্তনীয় ডেটার জন্য \`revalidate\` বা \`revalidateTag()\` ব্যবহার করো।

[[tip]]
অনেক বড় লাইব্রেরি (যেমন আইকন প্যাক বা মোডাল এডিটর) \`page.tsx\`-এর শুরুতেই ইম্পোর্ট করার বদলে \`next/dynamic\` দিয়ে ক্লিক বা স্ক্রলের পরে লোড করো — Initial JS বান্ডেল অর্ধেকেরও বেশি কমে যেতে পারে!
[[/tip]]

## TryIt: Sequential বনাম Parallel ফেচ টাইমার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button class="alt" onclick="run('seq')">Sequential await (slow)</button>
<button onclick="run('par')">Promise.all() (fast)</button>
<pre id="out">Compare total fetch time</pre>

<script>
  function run(mode) {
    const out = document.getElementById('out');
    if (mode === 'seq') {
      out.style.color = '#fcd34d';
      out.textContent = 'user (300ms) → then posts (300ms) → then stats (300ms)\\nTotal waterfall: 900ms ❌';
    } else {
      out.style.color = '#86efac';
      out.textContent = 'Promise.all([user, posts, stats]) in parallel!\\nTotal wait: ~300ms ✅ (3x faster!)';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Next.js splits JavaScript bundles per route automatically, yet heavy client-side libraries—charts, rich text editors, or maps—can still bloat initial page loads. Defer them on demand with **\`next/dynamic\`** and eliminate request waterfalls using **\`Promise.all()\`**.

## Lazy-Loading Heavy Components with \`next/dynamic\`

\`\`\`text
'use client'
import dynamic from 'next/dynamic'

const AnalyticsChart = dynamic(
  () => import('@/components/AnalyticsChart'),
  {
    loading: () => <p>Loading chart...</p>,
    ssr: false, // browser-only widget
  }
)

export function DashboardPanel() {
  return <AnalyticsChart />
}
\`\`\`

## Three Core Speed Habits

- **Server-first UI:** Keep non-interactive rendering in Server Components to minimize browser JS.
- **Parallel data loading:** Run independent server queries concurrently with \`Promise.all([a(), b()])\`.
- **Targeted caching:** Use route/tag revalidation for data that changes infrequently.

[[tip]]
Check large client widgets first whenever pages feel sluggish—moving a chart or markdown editor behind \`next/dynamic\` trims initial JavaScript without changing user features.
[[/tip]]

## Try It: Waterfall vs Parallel Fetch

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button class="alt" onclick="run('seq')">Sequential await (slow)</button>
<button onclick="run('par')">Promise.all() (fast)</button>
<pre id="out">Compare total fetch time</pre>

<script>
  function run(mode) {
    const out = document.getElementById('out');
    if (mode === 'seq') {
      out.style.color = '#fcd34d';
      out.textContent = 'user (300ms) → then posts (300ms) → then stats (300ms)\\nTotal waterfall: 900ms ❌';
    } else {
      out.style.color = '#86efac';
      out.textContent = 'Promise.all([user, posts, stats]) in parallel!\\nTotal wait: ~300ms ✅ (3x faster!)';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ভারী চার্ট বা রিচ-টেক্সট এডিটর Client Component-কে মূল বান্ডেল থেকে আলাদা করে প্রয়োজনে লোড করতে কোন Next.js ফাংশন ব্যবহার করবে?',
        questionEn: 'Which Next.js helper lazy-loads a heavy Client Component in its own split JavaScript chunk?',
        explanationBn: '`next/dynamic` কম্পোনেন্টটিকে আলাদা chunk-এ ভাগ করে এবং শুধু রেন্ডার হওয়ার সময় লোড করে।',
        explanationEn: '`next/dynamic` code-splits the component into a separate chunk loaded only when rendered.',
        options: [
          { textBn: '`next/dynamic`', textEn: '`next/dynamic`', isCorrect: true },
          { textBn: '`next/font`', textEn: '`next/font`', isCorrect: false },
          { textBn: '`next/headers`', textEn: '`next/headers`', isCorrect: false },
          { textBn: '`next/cache`', textEn: '`next/cache`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি Server Component-এ ৩টি স্বাধীন ডাটাবেস কোয়েরি একে অপরের জন্য অপেক্ষা না করে দ্রুত শেষ করতে কী ব্যবহার করা উচিত?',
        questionEn: 'How should a Server Component execute three independent async queries without creating a slow waterfall?',
        explanationBn: '`Promise.all([q1(), q2(), q3()])` তিনটি কোয়েরি একসাথে শুরু করে, ফলে মোট সময় সবচেয়ে ধীর কোয়েরির সমান হয়।',
        explanationEn: '`Promise.all()` runs independent promises in parallel so total latency equals the slowest query.',
        options: [
          { textBn: '`await Promise.all([q1(), q2(), q3()])`', textEn: '`await Promise.all([q1(), q2(), q3()])`', isCorrect: true },
          { textBn: 'একটির পর একটি আলাদা `await`', textEn: 'Three sequential `await` statements', isCorrect: false },
          { textBn: 'প্রতিটির জন্য `setTimeout` দেওয়া', textEn: 'Wrap each query in `setTimeout`', isCorrect: false },
          { textBn: '`useEffect` দিয়ে ব্রাউজারে আনা', textEn: 'Move them into client `useEffect` hooks', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'i18n-routing',
    groupKey: 'next-production',
    sortOrder: 22,
    titleBn: 'Internationalization (`[locale]` Routing)',
    titleEn: 'Internationalization (`[locale]` Routing)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাংলা ও ইংরেজির মতো একাধিক ভাষায় ওয়েবসাইট বানাতে (যেমন \`/bn/blog\` ও \`/en/blog\`) Next.js App Router-এ **\`app/[locale]/...\`** ডাইনামিক সেগমেন্ট ও টাইপড ডিকশনারি প্যাটার্ন ব্যবহার করা হয়!

## ডিকশনারি ও \`[locale]\` পেজ

\`\`\`text
// lib/dictionaries.ts
const dicts = {
  bn: { greeting: 'স্বাগতম', cta: 'শুরু করো' },
  en: { greeting: 'Welcome', cta: 'Get Started' },
} as const

export type Locale = keyof typeof dicts

export function getDictionary(locale: string) {
  return locale === 'bn' ? dicts.bn : dicts.en
}

// app/[locale]/page.tsx
export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = getDictionary(locale)
  return (
    <section>
      <h2>{t.greeting}</h2>
      <button>{t.cta}</button>
    </section>
  )
}
\`\`\`

## \`<html lang={locale}>\` সেট করা

\`app/[locale]/layout.tsx\`-এ \`lang={locale}\` দিলে স্ক্রিন রিডার ও সার্চ ইঞ্জিন (Google) সঠিক ভাষা চিনতে পারে।

[[tip]]
অজানা কোনো লোকেল URL-এ (যেমন \`/xx/blog\`) এলে \`notFound()\` কল করো অথবা ডিফল্ট ভাষায় (\`/bn\` বা \`/en\`) রিডাইরেক্ট করো!
[[/tip]]

## TryIt: লাইভ বাংলা / English ডিকশনারি সুইচার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 13px; }
  button.tab { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; margin-right: 6px; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; font-weight: 700; }
  .box { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
  .cta { display: inline-block; margin-top: 6px; padding: 5px 10px; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: 700; }
</style>

<button id="b-bn" class="tab on" onclick="setLang('bn')">/bn (বাংলা)</button>
<button id="b-en" class="tab" onclick="setLang('en')">/en (English)</button>
<div class="box">
  <div id="route" style="font-family:monospace;color:#94a3b8;font-size:11px;"></div>
  <h3 id="title" style="margin:6px 0 4px;"></h3>
  <span id="cta" class="cta"></span>
</div>

<script>
  const dicts = {
    bn: { route: 'Route: /bn/courses', title: 'স্বাগতম DevSchool-এ', cta: 'শেখা শুরু করো' },
    en: { route: 'Route: /en/courses', title: 'Welcome to DevSchool', cta: 'Start Learning' },
  };
  function setLang(l) {
    document.getElementById('b-bn').className = l === 'bn' ? 'tab on' : 'tab';
    document.getElementById('b-en').className = l === 'en' ? 'tab on' : 'tab';
    document.getElementById('route').textContent = dicts[l].route;
    document.getElementById('title').textContent = dicts[l].title;
    document.getElementById('cta').textContent = dicts[l].cta;
  }
  setLang('bn');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `To serve bilingual apps cleanly (like \`/bn/blog\` and \`/en/blog\`), group routes under a dynamic **\`app/[locale]/\`** segment and load typed translation dictionaries directly in Server Components—sending only the active language to users.

## Typed Dictionary & \`[locale]\` Page

\`\`\`text
// lib/dictionaries.ts
const dicts = {
  bn: { greeting: 'স্বাগতম', cta: 'শুরু করো' },
  en: { greeting: 'Welcome', cta: 'Get Started' },
} as const

export type Locale = keyof typeof dicts

export function getDictionary(locale: string) {
  return locale === 'bn' ? dicts.bn : dicts.en
}

// app/[locale]/page.tsx
export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = getDictionary(locale)
  return (
    <section>
      <h2>{t.greeting}</h2>
      <button>{t.cta}</button>
    </section>
  )
}
\`\`\`

## Accessibility & SEO Tip

Set \`<html lang={locale}>\` inside your root layout so search engines and screen readers recognize the active language accurately.

[[tip]]
Validate the incoming \`locale\` segment against an allowlist like \`['bn', 'en']\`—call \`notFound()\` or redirect when someone hits an unsupported prefix such as \`/zz/blog\`.
[[/tip]]

## Try It: Live Bilingual Switcher

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 13px; }
  button.tab { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; margin-right: 6px; cursor: pointer; }
  button.on { background: #38bdf8; color: #082f49; border-color: #38bdf8; font-weight: 700; }
  .box { margin-top: 10px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
  .cta { display: inline-block; margin-top: 6px; padding: 5px 10px; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: 700; }
</style>

<button id="b-bn" class="tab on" onclick="setLang('bn')">/bn (বাংলা)</button>
<button id="b-en" class="tab" onclick="setLang('en')">/en (English)</button>
<div class="box">
  <div id="route" style="font-family:monospace;color:#94a3b8;font-size:11px;"></div>
  <h3 id="title" style="margin:6px 0 4px;"></h3>
  <span id="cta" class="cta"></span>
</div>

<script>
  const dicts = {
    bn: { route: 'Route: /bn/courses', title: 'স্বাগতম DevSchool-এ', cta: 'শেখা শুরু করো' },
    en: { route: 'Route: /en/courses', title: 'Welcome to DevSchool', cta: 'Start Learning' },
  };
  function setLang(l) {
    document.getElementById('b-bn').className = l === 'bn' ? 'tab on' : 'tab';
    document.getElementById('b-en').className = l === 'en' ? 'tab on' : 'tab';
    document.getElementById('route').textContent = dicts[l].route;
    document.getElementById('title').textContent = dicts[l].title;
    document.getElementById('cta').textContent = dicts[l].cta;
  }
  setLang('bn');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js App Router-এ `/bn/about` ও `/en/about` এর মতো বহুভাষিক URL বানাতে কোন ফোল্ডার কাঠামো ব্যবহার করা হয়?',
        questionEn: 'Which App Router folder pattern cleanly supports routes like `/bn/about` and `/en/about`?',
        explanationBn: '`app/[locale]/about/page.tsx` ফোল্ডার তৈরি করলে `locale` একটি ডাইনামিক প্যারাম হিসেবে সব চাইল্ড রাউটে পাওয়া যায়।',
        explanationEn: 'Wrapping pages inside `app/[locale]/` exposes the active language as a dynamic route parameter.',
        options: [
          { textBn: '`app/[locale]/about/page.tsx`', textEn: '`app/[locale]/about/page.tsx`', isCorrect: true },
          { textBn: '`app/lang=bn/about/page.tsx`', textEn: '`app/lang=bn/about/page.tsx`', isCorrect: false },
          { textBn: '`public/[locale]/about.tsx`', textEn: '`public/[locale]/about.tsx`', isCorrect: false },
          { textBn: '`pages/about.[locale].ts`', textEn: '`pages/about.[locale].ts`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'স্ক্রিন রিডার ও সার্চ ইঞ্জিনকে পেজের বর্তমান ভাষা জানাতে `app/[locale]/layout.tsx`-এ কী সেট করা উচিত?',
        questionEn: 'Which attribute should `app/[locale]/layout.tsx` set dynamically for accessibility and SEO?',
        explanationBn: '`<html lang={locale}>` সেট করলে ব্রাউজার ও Google উভয়ই পেজের সঠিক ভাষা শনাক্ত করতে পারে।',
        explanationEn: 'Setting `<html lang={locale}>` signals the document language to screen readers and search engines.',
        options: [
          { textBn: '`<html lang={locale}>`', textEn: '`<html lang={locale}>`', isCorrect: true },
          { textBn: '`<body locale={true}>`', textEn: '`<body locale={true}>`', isCorrect: false },
          { textBn: '`<main data-lang="none">`', textEn: '`<main data-lang="none">`', isCorrect: false },
          { textBn: '`<div translate="no">`', textEn: '`<div translate="no">`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'testing-next',
    groupKey: 'next-production',
    sortOrder: 23,
    titleBn: 'Testing Server Logic & Components',
    titleEn: 'Testing Server Logic & Components',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় প্রজেক্টে ছোট একটি পরিবর্তনে অন্য কোনো পেজ ভেঙে গেছে কি না তা দ্রুত ধরতে অটোমেটেড টেস্ট দারুণ কার্যকর! Next.js-এ বিজনেস লজিককে আলাদা পিউর ফাংশনে রাখলে **\`node:test\`** বা **Vitest** দিয়ে মুহূর্তেই টেস্ট চালানো যায়।

## পিউর হেল্পার টেস্ট (\`node:test\`)

\`\`\`text
// lib/slug.ts
export function toSlug(title: string): string {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// lib/slug.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { toSlug } from './slug'

test('toSlug normalizes spaces and punctuation', () => {
  assert.equal(toSlug('  Hello, Next.js 16!  '), 'hello-next-js-16')
})
\`\`\`

## কোন স্তরে কী টেস্ট করবে?

- **Unit tests (\`node:test\` / Vitest):** slug হেল্পার, validation schema, প্রাইসিং ক্যালকুলেশন, sidebar বিল্ডার।
- **Component tests (React Testing Library):** বাটন ক্লিক, ফর্ম এরর, কন্ডিশনাল রেন্ডারিং।
- **E2E tests (Playwright):** লগইন ফ্লো, নেভিগেশন ও সম্পূর্ণ পেজ আচরণ।

[[tip]]
সবচেয়ে জটিল \`if/else\` বা ডাটা ট্রান্সফর্মেশন লজিক Server Component থেকে বের করে \`lib/*.ts\` ফাইলে রাখো — এতে ডাটাবেস বা নেটওয়ার্ক মক না করেই শত শত টেস্ট কয়েক মিলিসেকেন্ডে চলে!
[[/tip]]

## TryIt: মিনি \`node:test\` রানার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-bottom: 8px; cursor: pointer; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<button onclick="runTests()">Run Unit Tests</button>
<pre id="out">Click to execute lib/slug.test.ts</pre>

<script>
  const toSlug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function runTests() {
    const cases = [
      ['  Hello, Next.js 16!  ', 'hello-next-js-16'],
      ['Server Actions', 'server-actions'],
    ];
    const lines = cases.map(([inp, exp], i) => {
      const got = toSlug(inp);
      return (got === exp ? 'ok ' : 'fail ') + (i + 1) + ' - toSlug("' + inp + '") === "' + got + '"';
    });
    document.getElementById('out').textContent = lines.join('\\n') + '\\n# pass ' + cases.length + ' / fail 0';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Automated checks catch regressions before users do. Extract pure business logic—slug builders, Zod schemas, sidebar formatters, pricing rules—into plain TypeScript modules under \`lib/\` so you can test them in milliseconds with **\`node:test\`** or **Vitest**, reserving Playwright for critical end-to-end flows.

## Unit Testing Pure Helpers with \`node:test\`

\`\`\`text
// lib/slug.ts
export function toSlug(title: string): string {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// lib/slug.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { toSlug } from './slug'

test('toSlug normalizes spaces and punctuation', () => {
  assert.equal(toSlug('  Hello, Next.js 16!  '), 'hello-next-js-16')
})
\`\`\`

## Practical Test Pyramid for Next.js

- **Unit (\`node:test\` / Vitest):** pure helpers, validators, formatters, and data transformers.
- **Component (Testing Library):** interactive forms, disabled states, and conditional UI.
- **End-to-End (Playwright):** authentication, routing, and full browser flows.

[[tip]]
Because async Server Components can be awkward to render directly in unit runners, keep calculation and transformation logic in pure helpers—your tests stay fast, deterministic, and easy to maintain.
[[/tip]]

## Try It: Mini Unit Test Runner

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #38bdf8; color: #082f49; font-weight: 800; margin-bottom: 8px; cursor: pointer; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<button onclick="runTests()">Run Unit Tests</button>
<pre id="out">Click to execute lib/slug.test.ts</pre>

<script>
  const toSlug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function runTests() {
    const cases = [
      ['  Hello, Next.js 16!  ', 'hello-next-js-16'],
      ['Server Actions', 'server-actions'],
    ];
    const lines = cases.map(([inp, exp], i) => {
      const got = toSlug(inp);
      return (got === exp ? 'ok ' : 'fail ') + (i + 1) + ' - toSlug("' + inp + '") === "' + got + '"';
    });
    document.getElementById('out').textContent = lines.join('\\n') + '\\n# pass ' + cases.length + ' / fail 0';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Next.js অ্যাপে সবচেয়ে দ্রুত ও নির্ভরযোগ্যভাবে ইউনিট টেস্ট চালানোর জন্য বিজনেস লজিক কোথায় রাখা উচিত?',
        questionEn: 'Where should you place reusable calculations and formatters for fast, reliable unit testing in Next.js?',
        explanationBn: 'Server Component থেকে আলাদা করে `lib/*.ts`-এর পিউর ফাংশনে রাখলে নেটওয়ার্ক বা DB ছাড়াই দ্রুত টেস্ট চলে।',
        explanationEn: 'Pure TypeScript helpers in `lib/` test quickly without database or browser mocks.',
        options: [
          { textBn: '`lib/*.ts`-এর পিউর TypeScript ফাংশনে', textEn: 'Inside pure TypeScript helper modules under `lib/`', isCorrect: true },
          { textBn: 'সরাসরি `layout.tsx`-এর JSX-এর ভেতরে', textEn: 'Inlined inside JSX in `layout.tsx`', isCorrect: false },
          { textBn: 'শুধু CSS ফাইলের মধ্যে', textEn: 'Inside global CSS stylesheets', isCorrect: false },
          { textBn: '`public/` ফোল্ডারে', textEn: 'Inside the `public/` asset directory', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'লগইন, নেভিগেশন ও আসল ব্রাউজারে পুরো অ্যাপের ফ্লো যাচাই করার জন্য নিচের কোন টুলটি সেরা?',
        questionEn: 'Which tool is best suited for end-to-end testing real login and navigation flows in a browser?',
        explanationBn: 'Playwright আসল ব্রাউজার চালিয়ে ইউজারের মতো ক্লিক, ফর্ম সাবমিট ও রিডাইরেক্ট পরীক্ষা করে।',
        explanationEn: 'Playwright automates real browser interactions to verify complete user journeys end to end.',
        options: [
          { textBn: 'Playwright', textEn: 'Playwright', isCorrect: true },
          { textBn: '`eslint`', textEn: '`eslint`', isCorrect: false },
          { textBn: '`prettier`', textEn: '`prettier`', isCorrect: false },
          { textBn: '`next/font`', textEn: '`next/font`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'deploy-vercel',
    groupKey: 'next-production',
    sortOrder: 24,
    titleBn: 'Production Build & Deployment Checklist',
    titleEn: 'Production Build & Deployment Checklist',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অ্যাপটি লোকালি চললেও প্রোডাকশনে (Vercel বা Node সার্ভারে) পাঠানোর আগে কয়েকটি চেক করলে বিল্ড ফেইল বা ৪৫-মিনিট টাইমআউটের মতো ঝামেলা এড়ানো যায়!

## প্রোডাকশন বিল্ড কমান্ড

\`\`\`text
// লোকালি প্রি-ডিপ্লয় চেক
npx tsc --noEmit
npm run lint
npm run build
npm run start
\`\`\`

## ডিপ্লয়মেন্ট চেকলিস্ট

- **Environment Variables:** Vercel/হোস্টিং ড্যাশবোর্ডে সব প্রোডাকশন কী (\`DATABASE_URL\`, \`SESSION_SECRET\`) সেট করা আছে।
- **DB-Backed Routes:** \`generateStaticParams()\`-এ প্রচুর ডাটাবেস পেজ প্রি-রেন্ডার না করে \`return []\` দিয়ে অন-ডিমান্ড রেন্ডারিং রাখো।
- **Prisma Build:** \`package.json\`-এর \`build\` স্ক্রিপ্টে \`prisma generate && next build\` রাখো।
- **Health Endpoint:** \`/api/health\` রাউট রেখে ডিপ্লয়মেন্টের পর সার্ভার ও DB ঠিক আছে কি না নিশ্চিত করো।

[[important]]
\`git push\` করার আগে সবসময় লোকালি **\`npm run build\`** চালিয়ে দেখবে — এতে TypeScript, ESLint বা Client/Server boundary এরর আগেই ধরা পড়বে!
[[/important]]

## TryIt: প্রি-ডিপ্লয় চেকলিস্ট ট্র্যাকার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 12px; }
  label { display: flex; align-items: center; gap: 8px; padding: 6px 8px; margin-bottom: 5px; background: #1e293b; border-radius: 6px; cursor: pointer; }
  #status { margin-top: 8px; font-weight: 700; color: #fcd34d; }
</style>

<label><input type="checkbox" onchange="chk()"> npx tsc --noEmit passes</label>
<label><input type="checkbox" onchange="chk()"> npm run build succeeds locally</label>
<label><input type="checkbox" onchange="chk()"> Production env vars configured</label>
<label><input type="checkbox" onchange="chk()"> DB routes use on-demand rendering (no build timeout)</label>
<div id="status">0 / 4 ready for deploy</div>

<script>
  function chk() {
    const boxes = [...document.querySelectorAll('input[type="checkbox"]')];
    const done = boxes.filter(b => b.checked).length;
    const el = document.getElementById('status');
    el.textContent = done + ' / ' + boxes.length + (done === boxes.length ? ' — Ready to ship!' : ' ready for deploy');
    el.style.color = done === boxes.length ? '#86efac' : '#fcd34d';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Shipping a Next.js app to Vercel or a Node host goes smoothly when you verify your production build locally first. Running typecheck, lint, and \`npm run build\` catches boundary mistakes, missing env vars, and slow static generation loops before they block a deploy.

## Local Pre-Deploy Sequence

\`\`\`text
// Run locally before pushing
npx tsc --noEmit
npm run lint
npm run build
npm run start
\`\`\`

## Production Readiness Checklist

- **Environment variables:** Configure production secrets (\`DATABASE_URL\`, \`SESSION_SECRET\`) in your hosting dashboard.
- **Database routes:** Return \`[]\` from \`generateStaticParams()\` on DB-heavy pages so builds stay fast and avoid timeouts.
- **Prisma client generation:** Run \`prisma generate && next build\` in your build script.
- **Smoke check:** Expose a lightweight \`/api/health\` endpoint to verify uptime after each release.

[[important]]
Always run **\`npm run build\`** locally before opening a production pull request—dev mode skips several strict checks that only run during production bundling.
[[/important]]

## Try It: Pre-Deploy Checklist

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 12px; }
  label { display: flex; align-items: center; gap: 8px; padding: 6px 8px; margin-bottom: 5px; background: #1e293b; border-radius: 6px; cursor: pointer; }
  #status { margin-top: 8px; font-weight: 700; color: #fcd34d; }
</style>

<label><input type="checkbox" onchange="chk()"> npx tsc --noEmit passes</label>
<label><input type="checkbox" onchange="chk()"> npm run build succeeds locally</label>
<label><input type="checkbox" onchange="chk()"> Production env vars configured</label>
<label><input type="checkbox" onchange="chk()"> DB routes use on-demand rendering (no build timeout)</label>
<div id="status">0 / 4 ready for deploy</div>

<script>
  function chk() {
    const boxes = [...document.querySelectorAll('input[type="checkbox"]')];
    const done = boxes.filter(b => b.checked).length;
    const el = document.getElementById('status');
    el.textContent = done + ' / ' + boxes.length + (done === boxes.length ? ' — Ready to ship!' : ' ready for deploy');
    el.style.color = done === boxes.length ? '#86efac' : '#fcd34d';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোড প্রোডাকশনে পুশ করার আগে কোন কমান্ডটি Next.js-এর স্ট্রিক্ট প্রোডাকশন বান্ডেল ও টাইপ এরর যাচাই করে?',
        questionEn: 'Which command verifies the strict production bundle and catches errors that dev mode can miss?',
        explanationBn: '`npm run build` পুরো অ্যাপটিকে প্রোডাকশনের জন্য কম্পাইল ও অপটিমাইজ করে এবং সব বিল্ড/টাইপ এরর ধরিয়ে দেয়।',
        explanationEn: '`npm run build` compiles the full production bundle and flags strict errors ignored in dev mode.',
        options: [
          { textBn: '`npm run build`', textEn: '`npm run build`', isCorrect: true },
          { textBn: '`npm run dev`', textEn: '`npm run dev`', isCorrect: false },
          { textBn: '`npm init`', textEn: '`npm init`', isCorrect: false },
          { textBn: '`npm audit fix`', textEn: '`npm audit fix`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Prisma ব্যবহার করা Next.js অ্যাপে Vercel বিল্ড ফেইল না করতে `build` স্ক্রিপ্টে কোন কমান্ডটি `next build`-এর আগে রাখা হয়?',
        questionEn: 'Which Prisma command should run before `next build` in deployment pipelines so typed clients exist?',
        explanationBn: '`prisma generate` সর্বশেষ `schema.prisma` অনুযায়ী TypeScript ক্লায়েন্ট জেনারেট করে, তারপর `next build` চলে।',
        explanationEn: 'Running `prisma generate` creates the matching Prisma Client before Next.js compiles the app.',
        options: [
          { textBn: '`prisma generate`', textEn: '`prisma generate`', isCorrect: true },
          { textBn: '`prisma studio`', textEn: '`prisma studio`', isCorrect: false },
          { textBn: '`prisma db drop`', textEn: '`prisma db drop`', isCorrect: false },
          { textBn: '`prisma init`', textEn: '`prisma init`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'blog-capstone-project',
    groupKey: 'next-production',
    sortOrder: 25,
    isSinglePage: true,
    titleBn: 'Full-Stack Blog Project (Capstone)',
    titleEn: 'Full-Stack Blog Project (Capstone)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন! তুমি পুরো **Next.js App Router** কোর্সটি শেষ করে ফেলেছ। এই ফাইনাল ক্যাপস্টোন প্রজেক্টে তুমি যা শিখেছ — **Server Components**, **Dynamic \`[slug]\` Routes**, **Server Actions + Zod**, **\`revalidatePath\`**, ও **Metadata API** — সবকিছু একসাথে মিলিয়ে একটি সম্পূর্ণ ফুল-স্ট্যাক ব্লগ অ্যাপের আর্কিটেকচার দেখবে!

## প্রজেক্ট আর্কিটেকচার

- \`app/blog/page.tsx\` — প্রকাশিত পোস্টগুলোর তালিকা (Server Component)
- \`app/blog/[slug]/page.tsx\` — ডাইনামিক পোস্ট পেজ ও \`generateMetadata\`
- \`app/actions/posts.ts\` — \`'use server'\` দিয়ে নতুন পোস্ট তৈরি, Zod ভ্যালিডেশন ও \`revalidatePath('/blog')\`

## TryIt: ইন্টারঅ্যাক্টিভ ব্লগ প্রিভিউ (পোস্ট তৈরি ও পড়ো!)

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 12px; }
  form { display: flex; gap: 6px; margin-bottom: 10px; }
  input { flex: 1; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 12px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  .item { padding: 8px 10px; margin-bottom: 6px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
  .slug { font-family: monospace; color: #7dd3fc; font-size: 11px; }
  .msg { color: #86efac; margin-bottom: 8px; min-height: 16px; }
</style>

<form onsubmit="addPost(event)">
  <input id="title" placeholder="New blog post title..." />
  <button type="submit">Publish</button>
</form>
<div id="msg" class="msg"></div>
<div id="list"></div>

<script>
  const posts = [
    { title: 'Welcome to Next.js 16', slug: 'welcome-to-next-js-16' },
    { title: 'Server Actions + Zod', slug: 'server-actions-zod' },
  ];
  const toSlug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function render() {
    document.getElementById('list').innerHTML = posts
      .map(p => '<div class="item"><strong>' + p.title.replace(/</g, '&lt;') + '</strong><span class="slug">/blog/' + p.slug + '</span></div>')
      .join('');
  }
  function addPost(e) {
    e.preventDefault();
    const t = document.getElementById('title').value.trim();
    const msg = document.getElementById('msg');
    if (t.length < 3) {
      msg.style.color = '#fca5a5';
      msg.textContent = 'Zod error: Title must be at least 3 chars.';
      return;
    }
    posts.unshift({ title: t, slug: toSlug(t) || 'post' });
    msg.style.color = '#86efac';
    msg.textContent = 'Server Action saved post & called revalidatePath("/blog")!';
    document.getElementById('title').value = '';
    render();
  }
  render();
</script>
\`\`\`

[[solution]]
সম্পূর্ণ App Router ব্লগ ক্যাপস্টোন সলিউশন:

\`\`\`text
// app/actions/posts.ts
'use server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const createSchema = z.object({
  title: z.string().trim().min(3).max(120),
  content: z.string().trim().min(10),
})

export async function createPostAction(formData: FormData) {
  const parsed = createSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
  })
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors }

  const slug = parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  await prisma.post.create({
    data: { title: parsed.data.title, slug, content: parsed.data.content, published: true },
  })
  revalidatePath('/blog')
  return { ok: true, slug }
}

// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.post.findUnique({ where: { slug }, select: { title: true } })
  return post ? { title: post.title } : { title: 'Post Not Found' }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug },
    select: { title: true, content: true },
  })
  if (!post) notFound()
  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </article>
  )
}
\`\`\`
[[/solution]]

## ফাইনাল কুইজ

[[quiz]]`,
    contentEn: `Congratulations on completing the **Next.js App Router** course! This single-page capstone ties together **Server Components**, **dynamic \`[slug]\` routes**, **Server Actions + Zod**, **\`revalidatePath\`**, **Prisma**, and **dynamic Metadata** inside one cohesive full-stack blog architecture.

## Project File Map

- \`app/blog/page.tsx\` — Published posts feed (Server Component)
- \`app/blog/[slug]/page.tsx\` — Dynamic article view with \`generateMetadata\`
- \`app/actions/posts.ts\` — \`'use server'\` mutation validated with Zod and calling \`revalidatePath('/blog')\`

## Try It: Interactive Blog Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; font-size: 12px; }
  form { display: flex; gap: 6px; margin-bottom: 10px; }
  input { flex: 1; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 12px; background: #38bdf8; color: #082f49; font-weight: 800; cursor: pointer; }
  .item { padding: 8px 10px; margin-bottom: 6px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
  .slug { font-family: monospace; color: #7dd3fc; font-size: 11px; }
  .msg { color: #86efac; margin-bottom: 8px; min-height: 16px; }
</style>

<form onsubmit="addPost(event)">
  <input id="title" placeholder="New blog post title..." />
  <button type="submit">Publish</button>
</form>
<div id="msg" class="msg"></div>
<div id="list"></div>

<script>
  const posts = [
    { title: 'Welcome to Next.js 16', slug: 'welcome-to-next-js-16' },
    { title: 'Server Actions + Zod', slug: 'server-actions-zod' },
  ];
  const toSlug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function render() {
    document.getElementById('list').innerHTML = posts
      .map(p => '<div class="item"><strong>' + p.title.replace(/</g, '&lt;') + '</strong><span class="slug">/blog/' + p.slug + '</span></div>')
      .join('');
  }
  function addPost(e) {
    e.preventDefault();
    const t = document.getElementById('title').value.trim();
    const msg = document.getElementById('msg');
    if (t.length < 3) {
      msg.style.color = '#fca5a5';
      msg.textContent = 'Zod error: Title must be at least 3 chars.';
      return;
    }
    posts.unshift({ title: t, slug: toSlug(t) || 'post' });
    msg.style.color = '#86efac';
    msg.textContent = 'Server Action saved post & called revalidatePath("/blog")!';
    document.getElementById('title').value = '';
    render();
  }
  render();
</script>
\`\`\`

[[solution]]
Complete App Router Blog Capstone Reference:

\`\`\`text
// app/actions/posts.ts
'use server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const createSchema = z.object({
  title: z.string().trim().min(3).max(120),
  content: z.string().trim().min(10),
})

export async function createPostAction(formData: FormData) {
  const parsed = createSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
  })
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors }

  const slug = parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  await prisma.post.create({
    data: { title: parsed.data.title, slug, content: parsed.data.content, published: true },
  })
  revalidatePath('/blog')
  return { ok: true, slug }
}

// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.post.findUnique({ where: { slug }, select: { title: true } })
  return post ? { title: post.title } : { title: 'Post Not Found' }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug },
    select: { title: true, content: true },
  })
  if (!post) notFound()
  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </article>
  )
}
\`\`\`
[[/solution]]

## Final Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্লগ ক্যাপস্টোন অ্যাপে `createPostAction` দিয়ে নতুন পোস্ট সেভ করার পর `/blog` পেজে তাৎক্ষণিক নতুন পোস্ট দেখাতে কোন ফাংশন কল করা হয়েছে?',
        questionEn: 'In the blog capstone, which call ensures `/blog` displays newly published posts immediately after creation?',
        explanationBn: '`revalidatePath(\'/blog\')` ক্যাশ ইনভ্যালিডেট করে দেয়, ফলে পরের রিকোয়েস্টেই নতুন পোস্ট দেখা যায়।',
        explanationEn: 'Calling `revalidatePath(\'/blog\')` purges the cached feed so the new article appears right away.',
        options: [
          { textBn: '`revalidatePath("/blog")`', textEn: '`revalidatePath("/blog")`', isCorrect: true },
          { textBn: '`window.location.reload()`', textEn: '`window.location.reload()`', isCorrect: false },
          { textBn: '`next.config.reset()`', textEn: '`next.config.reset()`', isCorrect: false },
          { textBn: '`useEffect()`', textEn: '`useEffect()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ক্যাপস্টোনের `app/blog/[slug]/page.tsx`-এ কোনো ভুল বা অস্তিত্বহীন স্লাগ ভিজিট করলে 404 পেজ দেখাতে কোন হেল্পার কল করা হয়েছে?',
        questionEn: 'In `app/blog/[slug]/page.tsx`, which helper triggers Next.js\'s 404 boundary when a post does not exist?',
        explanationBn: '`notFound()` কল করলে Next.js HTTP 404 স্ট্যাটাসসহ কাছের `not-found.tsx` পেজটি রেন্ডার করে।',
        explanationEn: 'Calling `notFound()` renders the nearest `not-found.tsx` boundary with HTTP status 404.',
        options: [
          { textBn: '`notFound()`', textEn: '`notFound()`', isCorrect: true },
          { textBn: '`return null`', textEn: '`return null`', isCorrect: false },
          { textBn: '`console.error()`', textEn: '`console.error()`', isCorrect: false },
          { textBn: '`redirect("/admin")`', textEn: '`redirect("/admin")`', isCorrect: false },
        ],
      },
    ],
  },
]
