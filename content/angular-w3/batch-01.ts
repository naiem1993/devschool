import type { AngularChapterDef } from './types'

export const ANGULAR_BATCH_01: AngularChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'angular-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'Angular টিউটোরিয়াল',
    titleEn: 'Angular Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটি বড় শহরের মেট্রোরেল সিস্টেম বানাচ্ছ—ছোট একটি ভ্যানে যেমন কাঠামো না থাকলেও চলে, বিশাল মেট্রোরেলে কিন্তু নির্দিষ্ট স্টেশন, সিগন্যাল ও কন্ট্রোল রুম থাকতেই হয়! **Angular** হলো গুগলের তৈরি ঠিক সেই শক্তিশালী, পূর্ণাঙ্গ (Batteries-Included) TypeScript ফ্রেমওয়ার্ক, যেখানে রাউটিং, ফর্ম ভ্যালিডেশন, ডিপেন্ডেন্সি ইনজেকশন ও **Signals** সবই এক ছাদের নিচে বিল্ট-ইন থাকে।

আধুনিক **Angular 19+** এখন আগের তুলনায় অনেক সহজ ও হালকা—আর জটিল \`NgModule\` লিখতে হয় না, প্রতিটি কম্পোনেন্ট ডিফল্টভাবেই **Standalone**!

## প্রথম উদাহরণ: আধুনিক Angular Signal কাউন্টার

নিচে একজন বাস্তব Angular ডেভেলপারের মতো \`@Component\` ও \`signal()\` কোড দেখো:

\`\`\`ts
import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`
    <h3>স্বাগতম Angular-এ!</h3>
    <p>ক্লিক: {{ count() }} (দ্বিগুণ: {{ doubled() }})</p>
    <button (click)="count.update(n => n + 1)">+১ বাড়াও</button>
  \`
})
export class CounterComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);
}
\`\`\`

## TryIt: লাইভ Angular Signal রিঅ্যাক্টিভিটি সিমুলেটর

Angular ব্রাউজারে চালানোর আগে TypeScript কম্পাইল করতে হয়—তাই আমাদের প্রতিটি **TryIt** স্যান্ডবক্সে থাকছে জিরো-সেটআপ ইন্টারঅ্যাক্টিভ সিমুলেশন! বাটন ক্লিক করে দেখো \`signal()\` বদলালে কীভাবে \`computed()\` ও টেমপ্লেট সাথে সাথে আপডেট হয়:

\`\`\`html
<div id="ngHome" style="max-width:440px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">স্বাগতম আধুনিক Angular-এ!</h3>
  <p style="margin:0 0 10px;">
    count(): <strong id="ngCount">0</strong> ·
    doubled(): <strong id="ngDouble" style="color:#0284c7;">0</strong>
  </p>
  <button type="button" onclick="ngUpdate(1)" style="padding:7px 14px;background:#dc2626;color:#ffffff;border:none;border-radius:8px;font-weight:700;cursor:pointer;margin-right:6px;">+১ বাড়াও</button>
  <button type="button" onclick="ngReset()" style="padding:7px 14px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;font-weight:600;cursor:pointer;">রিসেট</button>
</div>
<script>
  let ngVal = 0;
  function render() {
    document.getElementById('ngCount').textContent = ngVal;
    document.getElementById('ngDouble').textContent = ngVal * 2;
  }
  function ngUpdate(delta) { ngVal += delta; render(); }
  function ngReset() { ngVal = 0; render(); }
</script>
\`\`\`

## ২৫ অধ্যায়ের আধুনিক Angular রোডম্যাপ

| গ্রুপ | কী কী শিখবে |
|---|---|
| ১. Basics & Templates | Standalone সেটআপ, CLI, \`{{ }}\`, \`[prop]\`, \`(event)\`, \`@if / @for / @switch\`, Signals ও Pipes |
| ২. Components & Forms | \`input()\`, \`output()\`, \`model()\`, Lifecycle, \`<ng-content>\`, Template ও Reactive Forms |
| ৩. Architecture & Routing | Services, \`inject()\`, RxJS Observables, \`HttpClient\`, Interceptors ও Angular Router |
| ৪. Pro & Capstone | \`toSignal\`, \`@defer\`, OnPush Performance, Testing ও পূর্ণাঙ্গ Task & Expense Tracker |

[[note]]
এই পুরো কোর্সটি **আধুনিক Angular 19+ (Standalone Components + Signals + New Control Flow)** অনুযায়ী সাজানো—পুরোনো \`NgModule\` বা \`*ngIf\`-এর বদলে আজকের আসল প্রোডাকশন প্যাটার্ন শিখবে!
[[/note]]

[[important]]
**কেন বড় কোম্পানিগুলো Angular পছন্দ করে?** কারণ প্রতিটি Angular প্রজেক্টের ফোল্ডার স্ট্রাকচার, TypeScript সেফটি, ফর্ম সিস্টেম ও রাউটিং একই স্ট্যান্ডার্ড মেনে চলে—ফলে নতুন ডেভেলপার দলে যোগ দিয়ে প্রথম দিন থেকেই সহজে কাজ বুঝতে পারে।
[[/important]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If building a small widget is like riding a bicycle, shipping an enterprise web platform is like running a city metro—you want clear tracks, strict TypeScript guardrails, routing, forms, and dependency injection working together out of the box. **Angular** is Google’s batteries-included web framework designed exactly for that scale.

Modern **Angular 19+** is dramatically cleaner than older versions: components are **standalone by default** (no boilerplate \`NgModule\`), templates use concise \`@if / @for\` blocks, and **Signals** deliver effortless fine-grained reactivity.

## First Look: Modern Angular Signal Counter

\`\`\`ts
import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`
    <h3>Welcome to Angular!</h3>
    <p>Count: {{ count() }} (Doubled: {{ doubled() }})</p>
    <button (click)="count.update(n => n + 1)">+1</button>
  \`
})
export class CounterComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);
}
\`\`\`

## TryIt: Live Signal Reactivity Simulator

Because Angular compiles TypeScript ahead of time, every **TryIt** sandbox gives you a zero-setup interactive preview modeling Angular’s exact reactive flow:

\`\`\`html
<div id="ngHome" style="max-width:440px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">Welcome to Modern Angular!</h3>
  <p style="margin:0 0 10px;">
    count(): <strong id="ngCount">0</strong> ·
    doubled(): <strong id="ngDouble" style="color:#0284c7;">0</strong>
  </p>
  <button type="button" onclick="ngUpdate(1)" style="padding:7px 14px;background:#dc2626;color:#ffffff;border:none;border-radius:8px;font-weight:700;cursor:pointer;margin-right:6px;">+1 Increment</button>
  <button type="button" onclick="ngReset()" style="padding:7px 14px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;font-weight:600;cursor:pointer;">Reset</button>
</div>
<script>
  let ngVal = 0;
  function render() {
    document.getElementById('ngCount').textContent = ngVal;
    document.getElementById('ngDouble').textContent = ngVal * 2;
  }
  function ngUpdate(delta) { ngVal += delta; render(); }
  function ngReset() { ngVal = 0; render(); }
</script>
\`\`\`

## 25-Chapter Modern Angular Roadmap

| Group | Topics Covered |
|---|---|
| 1. Basics & Templates | Standalone setup, CLI, \`{{ }}\`, \`[prop]\`, \`(event)\`, \`@if / @for / @switch\`, Signals & Pipes |
| 2. Components & Forms | \`input()\`, \`output()\`, \`model()\`, Lifecycle, \`<ng-content>\`, Template & Reactive Forms |
| 3. Architecture & Routing | Services, \`inject()\`, RxJS Observables, \`HttpClient\`, Interceptors & Angular Router |
| 4. Pro & Capstone | \`toSignal\`, \`@defer\`, OnPush Performance, Testing & Task/Expense Tracker Capstone |

[[note]]
This track teaches **modern Angular 19+ (Standalone + Signals + Built-in Control Flow)** throughout—skipping legacy \`NgModule\` boilerplate in favor of clean production patterns.
[[/note]]

[[important]]
Teams pick Angular for strict TypeScript defaults, cohesive architecture, and first-party routing, HTTP, and form tooling maintained together in one release cycle.
[[/important]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Angular 19+-এ কম্পোনেন্টগুলো ডিফল্টভাবে কোন আর্কিটেকচার অনুসরণ করে?',
        questionEn: 'Which component architecture is the default in modern Angular 19+?',
        explanationBn: 'আধুনিক Angular-এ প্রতিটি কম্পোনেন্ট ডিফল্টভাবে Standalone—তাই আলাদা `NgModule`-এ ডিক্লেয়ার করার ঝামেলা নেই।',
        explanationEn: 'Components are standalone by default in modern Angular, removing mandatory `NgModule` declarations.',
        options: [
          { textBn: 'Standalone Components (NgModule ছাড়া)', textEn: 'Standalone Components (no NgModule required)', isCorrect: true },
          { textBn: 'Class-free jQuery Plugins', textEn: 'jQuery plugins inside global scripts', isCorrect: false },
          { textBn: 'শুধুমাত্র XML Layouts', textEn: 'XML-only layout files', isCorrect: false },
          { textBn: 'PHP Server Templates', textEn: 'Server-side PHP templates', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Angular-এ `count = signal(0)` এর মান টেমপ্লেটে দেখাতে কীভাবে কল করতে হয়?',
        questionEn: 'How do you read the value of `count = signal(0)` inside an Angular template?',
        explanationBn: 'Angular Signal একটি গেটার ফাংশনের মতো—তাই মান পড়তে `{{ count() }}` লিখে শেষে বন্ধনী `()` দিতে হয়।',
        explanationEn: 'Signals are getter functions, so templates invoke them as `{{ count() }}`.',
        options: [
          { textBn: '{{ count() }}', textEn: '{{ count() }}', isCorrect: true },
          { textBn: '{{ count.value }}', textEn: '{{ count.value }}', isCorrect: false },
          { textBn: '{{ $count }}', textEn: '{{ $count }}', isCorrect: false },
          { textBn: '{{ get(count) }}', textEn: '{{ get(count) }}', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'intro-cli-setup',
    groupKey: 'angular-basics',
    sortOrder: 2,
    titleBn: 'Angular ইন্ট্রো, CLI ও Standalone সেটআপ',
    titleEn: 'Angular Intro, CLI & Standalone Setup',
    shortTitleBn: 'CLI ও Standalone সেটআপ',
    shortTitleEn: 'CLI & Setup',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Angular শুরু করার সবচেয়ে সহজ ও অফিশিয়াল উপায় হলো **Angular CLI (\`@angular/cli\`)**। একটি কমান্ডেই পুরো TypeScript, Vite বিল্ড টুল, টেস্ট রানার ও ফোল্ডার স্ট্রাকচার রেডি হয়ে যায়!

## মাত্র ৩ কমান্ডে নতুন প্রজেক্ট

\`\`\`bash
npm install -g @angular/cli
ng new my-first-app
cd my-first-app && ng serve
\`\`\`

এরপর ব্রাউজারে \`http://localhost:4200\` খুললেই লাইভ অ্যাপ দেখা যাবে!

## নতুন প্রজেক্টের মূল ফোল্ডার স্ট্রাকচার

- **\`src/main.ts\`** → \`bootstrapApplication(AppComponent, appConfig)\` দিয়ে পুরো অ্যাপ চালু করে।
- **\`src/app/app.config.ts\`** → রাউটার (\`provideRouter\`), HTTP (\`provideHttpClient\`) ইত্যাদি গ্লোবাল প্রোভাইডার রাখে।
- **\`src/app/app.component.ts\`** → রুট কম্পোনেন্ট (প্রধান শেল)।
- **\`src/app/app.routes.ts\`** → সব পেজের URL রাউট ম্যাপ।

\`\`\`ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
\`\`\`

## TryIt: ইন্টারঅ্যাক্টিভ Angular CLI কমান্ড এক্সপ্লোরার

যেকোনো CLI কমান্ডে ক্লিক করে দেখো সেটি বাস্তবে কোন ফাইল তৈরি করে ও কী কাজ করে:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="showCli('new')" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng new</button>
    <button type="button" onclick="showCli('gen')" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng g c</button>
    <button type="button" onclick="showCli('srv')" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng serve</button>
    <button type="button" onclick="showCli('bld')" style="padding:5px 10px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng build</button>
  </div>
  <div id="cliOut" style="padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-family:monospace;font-size:12px;line-height:1.6;">
    $ ng new my-app → নতুন Angular প্রজেক্ট ও ফোল্ডার স্ট্রাকচার তৈরি করে।
  </div>
</div>
<script>
  const CLI_INFO = {
    new: '$ ng new my-app → নতুন Angular প্রজেক্ট ও ফোল্ডার স্ট্রাকচার তৈরি করে।',
    gen: '$ ng g c navbar → src/app/navbar/ ফোল্ডারে standalone NavbarComponent বানায়।',
    srv: '$ ng serve → http://localhost:4200-এ লাইভ ডেভ সার্ভার চালু করে।',
    bld: '$ ng build → প্রোডাকশনের জন্য অপ্টিমাইজড dist/ বান্ডেল তৈরি করে।'
  };
  function showCli(k) { document.getElementById('cliOut').textContent = CLI_INFO[k]; }
</script>
\`\`\`

[[tip]]
নতুন কম্পোনেন্ট বা সার্ভিস হাতে না লিখে **\`ng g c profile\`** (generate component) ও **\`ng g s auth\`** (generate service) ব্যবহার করো—সময় বাঁচে আর কোনো স্পেলিং ভুল হয় না!
[[/tip]]

[[warn]]
অনলাইনে পুরোনো টিউটোরিয়ালে \`app.module.ts\` (\`NgModule\`) দেখলে ঘাবড়ে যেও না! Angular 19+ নতুন প্রজেক্টে ডিফল্টভাবে \`app.module.ts\` থাকেই না—\`app.config.ts\` ও \`imports: [...]\` দিয়েই সব কাজ পরিষ্কারভাবে করা হয়।
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `The **Angular CLI (\`@angular/cli\`)** scaffolds, serves, generates, tests, and builds Angular applications with zero manual bundler configuration.

## Bootstrapping a New App in Three Commands

\`\`\`bash
npm install -g @angular/cli
ng new my-first-app
cd my-first-app && ng serve
\`\`\`

Open \`http://localhost:4200\` to see your live Angular application.

## Key Files Inside \`src/\`

- **\`src/main.ts\`** — Boots the root standalone component via \`bootstrapApplication(AppComponent, appConfig)\`.
- **\`src/app/app.config.ts\`** — Registers application-wide providers like \`provideRouter(routes)\` and \`provideHttpClient()\`.
- **\`src/app/app.component.ts\`** — Root shell component.
- **\`src/app/app.routes.ts\`** — Route path mappings.

\`\`\`ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
\`\`\`

## TryIt: Interactive Angular CLI Command Explorer

Click any command below to inspect what it generates or runs inside your workspace:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="showCli('new')" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng new</button>
    <button type="button" onclick="showCli('gen')" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng g c</button>
    <button type="button" onclick="showCli('srv')" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng serve</button>
    <button type="button" onclick="showCli('bld')" style="padding:5px 10px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">ng build</button>
  </div>
  <div id="cliOut" style="padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-family:monospace;font-size:12px;line-height:1.6;">
    $ ng new my-app → Scaffolds a fresh standalone Angular workspace.
  </div>
</div>
<script>
  const CLI_INFO = {
    new: '$ ng new my-app → Scaffolds a fresh standalone Angular workspace.',
    gen: '$ ng g c navbar → Generates src/app/navbar/ standalone component files.',
    srv: '$ ng serve → Starts the live dev server at http://localhost:4200.',
    bld: '$ ng build → Compiles an optimized production bundle into dist/.'
  };
  function showCli(k) { document.getElementById('cliOut').textContent = CLI_INFO[k]; }
</script>
\`\`\`

[[tip]]
Use shorthand generators daily: \`ng g c navbar\` creates a component, and \`ng g s cart\` creates an injectable service following official naming conventions.
[[/tip]]

[[warn]]
Older blog posts still reference \`app.module.ts\` (\`NgModule\`). Modern Angular apps omit \`NgModule\` completely and register global services inside \`app.config.ts\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নতুন Angular প্রজেক্টে `bootstrapApplication(AppComponent, appConfig)` সাধারণত কোন ফাইলে লেখা থাকে?',
        questionEn: 'Which file calls `bootstrapApplication(AppComponent, appConfig)` to launch a standalone Angular app?',
        explanationBn: '`src/main.ts` হলো অ্যাপ্লিকেশনের এন্ট্রি পয়েন্ট, যেখান থেকে `bootstrapApplication` কল হয়।',
        explanationEn: '`src/main.ts` is the entry file that bootstraps the root standalone component.',
        options: [
          { textBn: 'src/main.ts', textEn: 'src/main.ts', isCorrect: true },
          { textBn: 'src/styles.css', textEn: 'src/styles.css', isCorrect: false },
          { textBn: 'angular.json', textEn: 'angular.json', isCorrect: false },
          { textBn: 'package.json', textEn: 'package.json', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'টার্মিনালে দ্রুত একটি নতুন কম্পোনেন্ট তৈরি করতে কোন Angular CLI শর্টহ্যান্ড কমান্ড ব্যবহৃত হয়?',
        questionEn: 'Which CLI shorthand generates a new Angular component named `header`?',
        explanationBn: '`ng g c header` (`ng generate component header`) এক কমান্ডেই কম্পোনেন্টের TypeScript, HTML, CSS ও টেস্ট ফাইল তৈরি করে দেয়।',
        explanationEn: '`ng g c header` is shorthand for `ng generate component header`.',
        options: [
          { textBn: 'ng g c header', textEn: 'ng g c header', isCorrect: true },
          { textBn: 'ng make header', textEn: 'ng make header', isCorrect: false },
          { textBn: 'ng serve header', textEn: 'ng serve header', isCorrect: false },
          { textBn: 'ng new component header', textEn: 'ng new component header', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'components-templates',
    groupKey: 'angular-basics',
    sortOrder: 3,
    titleBn: 'কম্পোনেন্ট, টেমপ্লেট ও Interpolation ({{ }})',
    titleEn: 'Angular Components, Templates & Interpolation',
    shortTitleBn: 'Components ও {{ }}',
    shortTitleEn: 'Components & {{ }}',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Angular-এ প্রতিটি UI অংশই হলো একটি **\`@Component\`** ডেকোরেটরযুক্ত TypeScript ক্লাস।

## একটি Standalone কম্পোনেন্টের ৩টি মূল অংশ

\`\`\`ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-user-card',
  imports: [], // প্রয়োজনীয় অন্য কম্পোনেন্ট/পাইপ এখানে বসবে
  template: \`
    <article class="card">
      <h3>{{ name }}</h3>
      <p>ভূমিকা: {{ role.toUpperCase() }}</p>
      <p>মোট পয়েন্ট: {{ points + 50 }}</p>
    </article>
  \`,
  styles: \`
    .card { padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
  \`
})
export class UserCardComponent {
  name = 'Naiem';
  role = 'developer';
  points = 120;
}
\`\`\`

- **\`selector\`** → HTML-এ যে কাস্টম ট্যাগ দিয়ে কম্পোনেন্টটি ডাকা হবে (\`<app-user-card />\`)।
- **\`template\`** (বা \`templateUrl\`) → কম্পোনেন্টের HTML ভিউ, যেখানে **\`{{ }}\` (Interpolation)** দিয়ে ক্লাসের ডেটা ও এক্সপ্রেশন দেখানো হয়।
- **\`styles\`** (বা \`styleUrl\`) → ডিফল্টভাবে এই কম্পোনেন্টের ভেতরেই **Encapsulated (সীমাবদ্ধ)** থাকে!

## TryIt: লাইভ Interpolation (\`{{ }}\`) প্রিভিউ

নাম ও পয়েন্ট বদলে দেখো কীভাবে টেমপ্লেটের \`{{ name }}\`, \`{{ role.toUpperCase() }}\`, ও \`{{ points + bonus }}\` এক্সপ্রেশনগুলো সাথে সাথে আপডেট হয়:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:grid;gap:6px;margin-bottom:10px;">
    <input id="inName" type="text" value="Naiem" oninput="syncTpl()" placeholder="Name" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="inPts" type="number" value="120" oninput="syncTpl()" placeholder="Points" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;">
    <strong id="outTitle">Naiem</strong> (<span id="outRole" style="color:#dc2626;">DEVELOPER</span>)<br/>
    মোট পয়েন্ট (points + 50): <strong id="outTotal">170</strong>
  </div>
</div>
<script>
  function syncTpl() {
    const n = document.getElementById('inName').value.trim() || 'Guest';
    const p = Number(document.getElementById('inPts').value) || 0;
    document.getElementById('outTitle').textContent = n;
    document.getElementById('outTotal').textContent = p + 50;
  }
</script>
\`\`\`

[[warn]]
**\`{{ }}\` এর ভেতর যা লেখা যাবে না:** Angular Interpolation-এ \`=\` অ্যাসাইনমেন্ট (\`{{ x = 5 }}\`), \`new\`, \`++ / --\` বা \`typeof\` লেখা নিষিদ্ধ! এখানে কেবল সরল রিড-ওনলি এক্সপ্রেশন (যেমন \`{{ price * qty }}\`) লিখবে।
[[/warn]]

[[tip]]
অন্য কোনো কম্পোনেন্ট (যেমন \`BadgeComponent\`) ব্যবহার করতে চাইলে বর্তমান কম্পোনেন্টের \`imports: [BadgeComponent]\` অ্যারেতে যুক্ত করলেই টেমপ্লেটে \`<app-badge />\` কাজ করবে!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Every visible building block in Angular is a TypeScript class decorated with **\`@Component\`**. Its decorator metadata wires together a custom HTML selector, template markup, scoped styles, and any imported child components.

## Core Anatomy of a Standalone Component

\`\`\`ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-user-card',
  imports: [], // list child components or pipes used in template
  template: \`
    <article class="card">
      <h3>{{ name }}</h3>
      <p>Role: {{ role.toUpperCase() }}</p>
      <p>Total Score: {{ points + 50 }}</p>
    </article>
  \`,
  styles: \`
    .card { padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
  \`
})
export class UserCardComponent {
  name = 'Naiem';
  role = 'developer';
  points = 120;
}
\`\`\`

- **\`selector\`** defines the HTML tag (\`<app-user-card />\`).
- **\`{{ }}\` (Interpolation)** evaluates read-only expressions and automatically escapes HTML to prevent XSS.
- **\`styles\` / \`styleUrl\`** are view-encapsulated to that component by default.

## TryIt: Live Interpolation Expression Preview

Change the name and points below to see how Angular’s \`{{ }}\` template expressions recompute displayed output instantly:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:grid;gap:6px;margin-bottom:10px;">
    <input id="inName" type="text" value="Naiem" oninput="syncTpl()" placeholder="Name" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="inPts" type="number" value="120" oninput="syncTpl()" placeholder="Points" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;">
    <strong id="outTitle">Naiem</strong> (<span id="outRole" style="color:#dc2626;">DEVELOPER</span>)<br/>
    Total Score (points + 50): <strong id="outTotal">170</strong>
  </div>
</div>
<script>
  function syncTpl() {
    const n = document.getElementById('inName').value.trim() || 'Guest';
    const p = Number(document.getElementById('inPts').value) || 0;
    document.getElementById('outTitle').textContent = n;
    document.getElementById('outTotal').textContent = p + 50;
  }
</script>
\`\`\`

[[warn]]
**Keep Interpolation Side-Effect Free:** Expressions inside \`{{ }}\` forbid assignments (\`=\`), increment operators (\`++\`), \`new\`, and chaining multiple statements. Reserve mutations for class methods triggered by events.
[[/warn]]

[[tip]]
Because modern Angular components are standalone, explicitly list every child component or pipe you use inside the component’s \`imports: [...]\` array.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো চাইল্ড কম্পোনেন্ট `<app-badge />` টেমপ্লেটে ব্যবহার করতে বর্তমান Standalone কম্পোনেন্টের `@Component`-এ কোথায় যুক্ত করতে হবে?',
        questionEn: 'Where inside `@Component({ ... })` must you list a child standalone component before using it in the template?',
        explanationBn: 'Standalone কম্পোনেন্টের `imports: [BadgeComponent]` অ্যারেতে চাইল্ড কম্পোনেন্টটি যুক্ত করতে হয়।',
        explanationEn: 'List any child component, directive, or pipe inside the `@Component` `imports` array.',
        options: [
          { textBn: 'imports: [BadgeComponent]', textEn: 'imports: [BadgeComponent]', isCorrect: true },
          { textBn: 'styles: [BadgeComponent]', textEn: 'styles: [BadgeComponent]', isCorrect: false },
          { textBn: 'selector: [BadgeComponent]', textEn: 'selector: [BadgeComponent]', isCorrect: false },
          { textBn: 'providers: [BadgeComponent]', textEn: 'providers: [BadgeComponent]', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন এক্সপ্রেশনটি Angular Interpolation (`{{ }}`)-এর ভেতর **নিষিদ্ধ**?',
        questionEn: 'Which expression is NOT allowed inside Angular `{{ }}` interpolation?',
        explanationBn: 'Angular টেমপ্লেটে মান পরিবর্তনকারী (`=` অ্যাসাইনমেন্ট বা `++`) এক্সপ্রেশন নিষিদ্ধ—শুধু মান হিসাব ও পড়া যায়।',
        explanationEn: 'Assignment (`=`) and side-effect operators (`++`) are disallowed inside Angular template interpolation.',
        options: [
          { textBn: '{{ count = count + 1 }}', textEn: '{{ count = count + 1 }}', isCorrect: true },
          { textBn: '{{ price * qty }}', textEn: '{{ price * qty }}', isCorrect: false },
          { textBn: '{{ name.toUpperCase() }}', textEn: '{{ name.toUpperCase() }}', isCorrect: false },
          { textBn: '{{ isReady ? "Yes" : "No" }}', textEn: '{{ isReady ? "Yes" : "No" }}', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'data-event-binding',
    groupKey: 'angular-basics',
    sortOrder: 4,
    titleBn: 'Property ([]), Event (()) ও Class/Style বাইন্ডিং',
    titleEn: 'Angular Property, Event & Class Binding',
    shortTitleBn: 'Property ও Event Binding',
    shortTitleEn: 'Property & Event Binding',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Angular-এর বাইন্ডিং সিনট্যাক্স মনে রাখা খুব সহজ—শুধু **ব্র্যাকেটের আকৃতি** দেখে দিক (Direction) চিনে ফেলো!

| সিনট্যাক্স | নাম | দিক | উদাহরণ |
|---|---|---|---|
| **\`[prop]="expr"\`** | Property Binding | Class → DOM | \`<button [disabled]="isSaving">\` |
| **\`(event)="handler($event)"\`** | Event Binding | DOM → Class | \`<button (click)="save()">\` |
| **\`[class.active]="flag"\`** | Class Binding | Class → CSS | \`<div [class.active]="isOpen">\` |
| **\`[style.color]="col"\`** | Style Binding | Class → Style | \`<p [style.color]="accent">\` |

\`\`\`ts
@Component({
  selector: 'app-action',
  template: \`
    <button
      [disabled]="locked()"
      [class.is-locked]="locked()"
      (click)="toggleLock()"
    >
      {{ locked() ? 'Locked' : 'Click Me' }}
    </button>
  \`
})
export class ActionComponent {
  locked = signal(false);
  toggleLock() { this.locked.update(v => !v); }
}
\`\`\`

## TryIt: লাইভ \`[disabled]\`, \`[class.active]\` ও \`(click)\` সিমুলেটর

নিচের বাটনগুলোতে ক্লিক করে দেখো—কীভাবে Property, Class এবং Event binding একসাথে UI নিয়ন্ত্রণ করে:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
    <button id="targetBtn" type="button" onclick="bumpClick()" style="padding:7px 14px;background:#0284c7;color:#ffffff;border:none;border-radius:8px;cursor:pointer;font-weight:600;">
      Submit Order (<span id="ordCount">0</span>)
    </button>
    <button type="button" onclick="toggleDisabled()" style="padding:7px 12px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:8px;cursor:pointer;">
      Toggle [disabled]
    </button>
  </div>
  <div id="stateBadge" style="padding:8px 10px;border-radius:6px;background:#dcfce7;color:#14532d;font-size:13px;">
    [disabled]="false" · ক্লাস: active
  </div>
</div>
<script>
  let isDis = false, count = 0;
  function bumpClick() {
    if (isDis) return;
    count++;
    document.getElementById('ordCount').textContent = count;
  }
  function toggleDisabled() {
    isDis = !isDis;
    const btn = document.getElementById('targetBtn');
    const badge = document.getElementById('stateBadge');
    btn.disabled = isDis;
    btn.style.background = isDis ? '#94a3b8' : '#0284c7';
    btn.style.cursor = isDis ? 'not-allowed' : 'pointer';
    badge.style.background = isDis ? '#fee2e2' : '#dcfce7';
    badge.style.color = isDis ? '#991b1b' : '#14532d';
    badge.textContent = '[disabled]="' + isDis + '" · ক্লাস: ' + (isDis ? 'muted' : 'active');
  }
</script>
\`\`\`

[[warn]]
**কেন \`disabled="{{ isSaving }}"\` লিখবে না?** HTML-এ \`disabled="false"\` স্ট্রিং থাকলেও বাটনটি বন্ধ (disabled) হয়ে যায়! বুলিয়ান অ্যাট্রিবিউট ও সংখ্যা পাঠাতে সবসময় **স্কয়ার ব্র্যাকেট \`[disabled]="isSaving"\`** ব্যবহার করবে।
[[/warn]]

[[tip]]
ইভেন্ট হ্যান্ডলারের সাথে সরাসরি কি-বোর্ড শর্টকাটও বাঁধা যায়: \`(keyup.enter)="submit()"\` বা \`(keydown.escape)="closeModal()"\`!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Angular’s binding brackets make data flow instantly readable at a glance:

| Syntax | Name | Direction | Example |
|---|---|---|---|
| **\`[prop]="expr"\`** | Property Binding | Class → DOM | \`<button [disabled]="isSaving">\` |
| **\`(event)="fn($event)"\`** | Event Binding | DOM → Class | \`<button (click)="save()">\` |
| **\`[class.active]="flag"\`** | Class Binding | Class → CSS | \`<div [class.active]="isOpen">\` |
| **\`[style.color]="col"\`** | Style Binding | Class → Style | \`<p [style.color]="accent">\` |

\`\`\`ts
@Component({
  selector: 'app-action',
  template: \`
    <button
      [disabled]="locked()"
      [class.is-locked]="locked()"
      (click)="toggleLock()"
    >
      {{ locked() ? 'Locked' : 'Click Me' }}
    </button>
  \`
})
export class ActionComponent {
  locked = signal(false);
  toggleLock() { this.locked.update(v => !v); }
}
\`\`\`

## TryIt: Interactive \`[disabled]\` & \`(click)\` Binding Demo

Toggle \`[disabled]\` below to observe how property binding governs clickability and visual class styling:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
    <button id="targetBtn" type="button" onclick="bumpClick()" style="padding:7px 14px;background:#0284c7;color:#ffffff;border:none;border-radius:8px;cursor:pointer;font-weight:600;">
      Submit Order (<span id="ordCount">0</span>)
    </button>
    <button type="button" onclick="toggleDisabled()" style="padding:7px 12px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:8px;cursor:pointer;">
      Toggle [disabled]
    </button>
  </div>
  <div id="stateBadge" style="padding:8px 10px;border-radius:6px;background:#dcfce7;color:#14532d;font-size:13px;">
    [disabled]="false" · class: active
  </div>
</div>
<script>
  let isDis = false, count = 0;
  function bumpClick() {
    if (isDis) return;
    count++;
    document.getElementById('ordCount').textContent = count;
  }
  function toggleDisabled() {
    isDis = !isDis;
    const btn = document.getElementById('targetBtn');
    const badge = document.getElementById('stateBadge');
    btn.disabled = isDis;
    btn.style.background = isDis ? '#94a3b8' : '#0284c7';
    btn.style.cursor = isDis ? 'not-allowed' : 'pointer';
    badge.style.background = isDis ? '#fee2e2' : '#dcfce7';
    badge.style.color = isDis ? '#991b1b' : '#14532d';
    badge.textContent = '[disabled]="' + isDis + '" · class: ' + (isDis ? 'muted' : 'active');
  }
</script>
\`\`\`

[[warn]]
**Avoid Interpolation for Booleans:** Writing \`disabled="{{ isSaving }}"\` sets the HTML attribute to the non-empty string \`"false"\`, which still disables the button! Always use property binding: \`[disabled]="isSaving"\`.
[[/warn]]

[[tip]]
Angular supports key-filtered event bindings natively—try \`(keyup.enter)="submit()"\` or \`(keydown.escape)="close()"\` without manual \`event.key\` checks.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বুলিয়ান ভেরিয়েবল `isSaving` দিয়ে বাটন নিষ্ক্রিয় (disable) করার সঠিক Angular সিনট্যাক্স কোনটি?',
        questionEn: 'Which syntax correctly binds a boolean `isSaving` flag to disable a `<button>` in Angular?',
        explanationBn: 'স্কয়ার ব্র্যাকেট `[disabled]="isSaving"` সত্যিকারের বুলিয়ান DOM প্রপার্টিতে বাইন্ড করে।',
        explanationEn: 'Square brackets `[disabled]="isSaving"` bind the actual boolean DOM property rather than a string attribute.',
        options: [
          { textBn: '<button [disabled]="isSaving">', textEn: '<button [disabled]="isSaving">', isCorrect: true },
          { textBn: '<button (disabled)="isSaving">', textEn: '<button (disabled)="isSaving">', isCorrect: false },
          { textBn: '<button disabled="{{ isSaving }}">', textEn: '<button disabled="{{ isSaving }}">', isCorrect: false },
          { textBn: '<button *disabled="isSaving">', textEn: '<button *disabled="isSaving">', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইনপুট বক্সে **Enter** চাপলে `save()` মেথড কল করতে কোন ইভেন্ট বাইন্ডিং ব্যবহার করা হয়?',
        questionEn: 'Which Angular event binding invokes `save()` specifically when the user presses Enter?',
        explanationBn: 'Angular-এর বিল্ট-ইন pseudo-event `(keyup.enter)="save()"` সরাসরি Enter চাপ শনাক্ত করে।',
        explanationEn: 'Use `(keyup.enter)="save()"` to listen specifically for the Enter key.',
        options: [
          { textBn: '(keyup.enter)="save()"', textEn: '(keyup.enter)="save()"', isCorrect: true },
          { textBn: '[keyup.enter]="save()"', textEn: '[keyup.enter]="save()"', isCorrect: false },
          { textBn: '{{ keyup.enter = save() }}', textEn: '{{ keyup.enter = save() }}', isCorrect: false },
          { textBn: '@keyup="save()"', textEn: '@keyup="save()"', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'control-flow',
    groupKey: 'angular-basics',
    sortOrder: 5,
    titleBn: 'আধুনিক Control Flow (@if, @for, @switch)',
    titleEn: 'Angular Built-in Control Flow (@if, @for, @switch)',
    shortTitleBn: '@if, @for ও @switch',
    shortTitleEn: '@if, @for & @switch',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরোনো Angular-এ \`*ngIf\`, \`*ngFor\` ও \`ng-template\` লিখতে গিয়ে টেমপ্লেট পড়াই কঠিন হয়ে যেত। আধুনিক Angular-এ এখন সরাসরি **বিল্ট-ইন Control Flow (\`@if\`, \`@for\`, \`@switch\`)** আছে—কোনো \`CommonModule\` ইমপোর্ট ছাড়াই চলে আর অনেক দ্রুত!

\`\`\`html
@if (isLoggedIn()) {
  <p>স্বাগতম, {{ user().name }}!</p>
} @else {
  <button (click)="login()">লগইন করুন</button>
}

<ul>
  @for (course of courses(); track course.id) {
    <li>{{ $index + 1 }}. {{ course.title }}</li>
  } @empty {
    <li>কোনো কোর্স পাওয়া যায়নি।</li>
  }
</ul>

@switch (status()) {
  @case ('done') { <span>সম্পন্ন ✓</span> }
  @case ('pending') { <span>চলমান...</span> }
  @default { <span>অজানা</span> }
}
\`\`\`

## TryIt: লাইভ \`@if\`, \`@for ... @empty\` ও \`@switch\` প্রিভিউ

নিচে স্ট্যাটাস ফিল্টার বদলাও এবং **Clear List** চেপে দেখো—তালিকা খালি হলেই **\`@empty\`** ব্লক স্বয়ংক্রিয়ভাবে প্রদর্শিত হয়:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="setFilter('all')" style="padding:4px 10px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">All</button>
    <button type="button" onclick="setFilter('active')" style="padding:4px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">Active</button>
    <button type="button" onclick="setFilter('none')" style="padding:4px 10px;background:#b91c1c;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">Trigger @empty</button>
  </div>
  <ul id="cfList" style="list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13px;"></ul>
</div>
<script>
  const COURSES = [
    { id: 1, name: 'Standalone Setup', status: 'active' },
    { id: 2, name: 'Angular Signals', status: 'done' },
    { id: 3, name: 'Built-in @for', status: 'active' }
  ];
  function setFilter(mode) {
    const ul = document.getElementById('cfList');
    const items = mode === 'none' ? [] : (mode === 'all' ? COURSES : COURSES.filter(c => c.status === mode));
    if (!items.length) {
      ul.innerHTML = '<li style="padding:10px;border-radius:6px;background:#fef9c3;color:#713f12;text-align:center;">@empty — কোনো আইটেম পাওয়া যায়নি!</li>';
      return;
    }
    ul.innerHTML = items.map((c, idx) =>
      '<li style="padding:7px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;display:flex;justify-content:space-between;">' +
      '<span>' + (idx + 1) + '. ' + c.name + '</span>' +
      '<strong style="color:' + (c.status === 'done' ? '#15803d' : '#0284c7') + ';">' + c.status + '</strong></li>'
    ).join('');
  }
  setFilter('all');
</script>
\`\`\`

[[warn]]
**\`@for\`-এ \`track\` বাধ্যতামূলক!** \`@for (item of list; track item.id)\` লিখতেই হবে—\`track\` ছাড়া Angular কম্পাইল এরর দেবে! স্থিতিশীল পারফরম্যান্সের জন্য সবসময় ইউনিক \`item.id\` ট্র্যাক করবে।
[[/warn]]

[[tip]]
\`@for\` লুপের ভেতরে কোনো বাড়তি কোড ছাড়াই **$index**, **$first**, **$last**, এবং **$count** ভেরিয়েবলগুলো সরাসরি পাওয়া যায়!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Modern Angular replaces verbose \`*ngIf\`, \`*ngFor\`, and \`*ngSwitch\` directives with crisp **built-in control flow blocks**: \`@if\`, \`@for\`, and \`@switch\`. They work with zero \`CommonModule\` imports and offer faster diffing and cleaner empty states.

\`\`\`html
@if (isLoggedIn()) {
  <p>Welcome, {{ user().name }}!</p>
} @else {
  <button (click)="login()">Sign In</button>
}

<ul>
  @for (course of courses(); track course.id) {
    <li>{{ $index + 1 }}. {{ course.title }}</li>
  } @empty {
    <li>No courses found.</li>
  }
</ul>

@switch (status()) {
  @case ('done') { <span>Done ✓</span> }
  @case ('pending') { <span>In Progress...</span> }
  @default { <span>Unknown</span> }
}
\`\`\`

## TryIt: Live \`@for ... @empty\` Filter Demo

Switch filters below—click **Trigger @empty** to see how Angular’s native \`@empty\` block cleanly handles empty lists without a separate \`@if\`:

\`\`\`html
<div style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="setFilter('all')" style="padding:4px 10px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">All</button>
    <button type="button" onclick="setFilter('active')" style="padding:4px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">Active</button>
    <button type="button" onclick="setFilter('none')" style="padding:4px 10px;background:#b91c1c;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">Trigger @empty</button>
  </div>
  <ul id="cfList" style="list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13px;"></ul>
</div>
<script>
  const COURSES = [
    { id: 1, name: 'Standalone Setup', status: 'active' },
    { id: 2, name: 'Angular Signals', status: 'done' },
    { id: 3, name: 'Built-in @for', status: 'active' }
  ];
  function setFilter(mode) {
    const ul = document.getElementById('cfList');
    const items = mode === 'none' ? [] : (mode === 'all' ? COURSES : COURSES.filter(c => c.status === mode));
    if (!items.length) {
      ul.innerHTML = '<li style="padding:10px;border-radius:6px;background:#fef9c3;color:#713f12;text-align:center;">@empty — No items found!</li>';
      return;
    }
    ul.innerHTML = items.map((c, idx) =>
      '<li style="padding:7px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;display:flex;justify-content:space-between;">' +
      '<span>' + (idx + 1) + '. ' + c.name + '</span>' +
      '<strong style="color:' + (c.status === 'done' ? '#15803d' : '#0284c7') + ';">' + c.status + '</strong></li>'
    ).join('');
  }
  setFilter('all');
</script>
\`\`\`

[[warn]]
**\`track\` Is Mandatory in \`@for\`:** Angular requires a tracking expression (\`@for (row of rows; track row.id)\`) for efficient DOM identity matching. Always track by a unique ID rather than \`$index\` on mutable lists.
[[/warn]]

[[tip]]
Inside \`@for\`, implicit contextual variables like \`$index\`, \`$first\`, \`$last\`, \`$even\`, \`$odd\`, and \`$count\` are ready to use without aliasing!
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Angular `@for (item of items; ...)` লুপে কোন কীওয়ার্ডটি দেওয়া বাধ্যতামূলক?',
        questionEn: 'Which clause is mandatory inside Angular’s built-in `@for` control flow block?',
        explanationBn: 'DOM নোড সঠিকভাবে ট্র্যাক করার জন্য প্রতিটি `@for` ব্লকে `track item.id` লেখা বাধ্যতামূলক।',
        explanationEn: 'Every `@for` block requires a `track` expression (such as `track item.id`).',
        options: [
          { textBn: 'track (যেমন track item.id)', textEn: 'track (e.g., track item.id)', isCorrect: true },
          { textBn: 'key (যেমন key="item.id")', textEn: 'key (e.g., key="item.id")', isCorrect: false },
          { textBn: 'where', textEn: 'where', isCorrect: false },
          { textBn: 'watch', textEn: 'watch', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`@for` লুপের অ্যারে একদম খালি থাকলে আলাদা `@if` ছাড়াই মেসেজ দেখাতে কোন ব্লক ব্যবহার করা যায়?',
        questionEn: 'Which companion block renders fallback markup automatically when an `@for` collection is empty?',
        explanationBn: '`@empty { ... }` ব্লকটি সরাসরি `@for`-এর নিচেই বসালে তালিকা খালি হওয়ামাত্র প্রদর্শিত হয়।',
        explanationEn: 'Attach an `@empty { ... }` block immediately after `@for` to handle empty arrays cleanly.',
        options: [
          { textBn: '@empty { ... }', textEn: '@empty { ... }', isCorrect: true },
          { textBn: '@none { ... }', textEn: '@none { ... }', isCorrect: false },
          { textBn: '@fallback { ... }', textEn: '@fallback { ... }', isCorrect: false },
          { textBn: '@else-for { ... }', textEn: '@else-for { ... }', isCorrect: false },
        ],
      },
    ],
  },
]
