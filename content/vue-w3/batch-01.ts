import type { VueChapterDef } from './types'

export const VUE_BATCH_01: VueChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'vue-basics',
    sortOrder: 1,
    titleBn: 'Vue.js 3 টিউটোরিয়াল',
    titleEn: 'Vue.js 3 Home',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি লাইভ ক্রিকেট ম্যাচের ডিজিটাল স্কোরবোর্ড বানাচ্ছ। নতুন রান যোগ হওয়ার সাথে সাথে যদি তোমাকে হাত দিয়ে আলাদা করে স্কোর, ওভার আর রান-রেট তিনটি বোর্ডেই মুছে মুছে লিখতে হয়, তাহলে কত ঝামেলা বলো তো? **Vue.js 3** ঠিক এই ঝামেলাটাই শেষ করে দেয়—তুমি শুধু ডেটা (\`runs\`) বদলাবে, স্কোরবোর্ডের সব জায়গা অটোমেটিক আপডেট হয়ে যাবে!

**Vue.js (উচ্চারণ: "ভিউ")** হলো একটি প্রগতিশীল ও অত্যন্ত সহজবোধ্য জাভাস্ক্রিপ্ট ফ্রেমওয়ার্ক, যা দিয়ে ছোট একটি ইন্টারেক্টিভ উইজেট থেকে শুরু করে বিশাল সিঙ্গেল-পেজ ওয়েব অ্যাপ (SPA) তৈরি করা যায়।

HTML, CSS আর সাধারণ JavaScript জানা থাকলেই মাত্র কয়েক মিনিটে Vue 3 শিখে ফেলা সম্ভব—কারণ Vue-এর টেমপ্লেট দেখতে একদম পরিচিত HTML-এরই মতো।

## প্রথম উদাহরণ: রিয়েক্টিভ কাউন্টার (Vue 3 TryIt)

নিচের স্যান্ডবক্সে কোনো \`document.getElementById\` বা ম্যানুয়াল DOM কোড নেই—শুধু \`count\` বেড়ে যাচ্ছে আর স্ক্রিন সাথে সাথে আপডেট হচ্ছে!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .vue-card {
    max-width: 440px; margin: 10px auto; padding: 18px; font-family: system-ui, sans-serif;
    border-radius: 12px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a;
  }
  .vue-card h3 { margin: 0 0 8px; color: #15803d; }
  .vue-btn {
    background: #16a34a; color: #ffffff; border: none; padding: 8px 14px;
    border-radius: 8px; font-weight: 700; cursor: pointer; margin-right: 8px;
  }
  .vue-btn-alt {
    background: #e2e8f0; color: #0f172a; border: 1px solid #cbd5e1; padding: 8px 14px;
    border-radius: 8px; font-weight: 600; cursor: pointer;
  }
</style>

<div id="app" class="vue-card">
  <h3>স্বাগতম Vue 3-তে!</h3>
  <p>মোট ক্লিক সংখ্যা: <strong>{{ count }}</strong></p>
  <button class="vue-btn" @click="count++">+ ১ বাড়াও</button>
  <button class="vue-btn-alt" @click="count = 0">রিসেট</button>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const count = ref(0);
      return { count };
    }
  }).mount('#app');
</script>
\`\`\`

## ২৫ অধ্যায়ের সম্পূর্ণ Vue 3 রোডম্যাপ

| গ্রুপ | কী কী শিখবে |
|---|---|
| ১. Basics & Directives | Vue 3 ইন্ট্রো, CDN ও Vite সেটআপ, \`{{ }}\`, \`v-bind\`, \`v-if/v-show\`, \`v-for\`, \`v-model\` ও \`ref/reactive\` |
| ২. Computed & Components | \`computed\`, \`watch\`, কম্পোনেন্ট, \`props\`, \`emit\`, লাইফসাইকেল হুক ও ফর্ম ভ্যালিডেশন |
| ৩. Composition API & Routing | \`<script setup>\`, Composables, \`slots\`, ডায়নামিক কম্পোনেন্ট ও Vue Router |
| ৪. Pinia, API & Capstone | Pinia স্টেট ম্যানেজমেন্ট, \`fetch()\` ইন্টেগ্রেশন, পারফরম্যান্স ও প্রোডাকশন প্রজেক্ট |

[[note]]
এই কোর্সের প্রতিটি **TryIt** স্যান্ডবক্সে আধুনিক **Vue 3 (Composition API)** বিল্ট-ইন লোড করা আছে—কোনো ইন্সটলেশন ছাড়াই সরাসরি **Run** চেপে রিয়েক্টিভিটি পরীক্ষা করতে পারবে!
[[/note]]

[[important]]
Vue-কে **"Progressive Framework"** বলা হয় কারণ তুমি চাইলে পুরোনো কোনো HTML পেজের এক কোণায় শুধু \`<script>\` দিয়ে Vue বসাতে পারো, আবার চাইলে Vite + Router + Pinia দিয়ে পূর্ণাঙ্গ এন্টারপ্রাইজ অ্যাপও বানাতে পারো।
[[/important]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Think of a digital stadium scoreboard: when a player scores a run, nobody sprints across the bleachers updating three panels by hand. Update the data once, and every linked readout refreshes on its own. That automatic link between JavaScript state and HTML is how **Vue.js 3** works.

**Vue.js** (pronounced *"view"*) is a progressive JavaScript framework for building interactive user interfaces. Its template syntax looks just like clean HTML, making it easy to pick up whether you are enhancing one widget on a server-rendered page or architecting a full Single Page Application (SPA).

## First Live Sandbox: Zero Manual DOM Calls

Click **Run** below and tap the buttons—no \`querySelector\`, no \`.textContent =\`, just reactive state via Vue 3's \`ref()\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .vue-card {
    max-width: 440px; margin: 10px auto; padding: 18px; font-family: system-ui, sans-serif;
    border-radius: 12px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a;
  }
  .vue-card h3 { margin: 0 0 8px; color: #15803d; }
  .vue-btn {
    background: #16a34a; color: #ffffff; border: none; padding: 8px 14px;
    border-radius: 8px; font-weight: 700; cursor: pointer; margin-right: 8px;
  }
  .vue-btn-alt {
    background: #e2e8f0; color: #0f172a; border: 1px solid #cbd5e1; padding: 8px 14px;
    border-radius: 8px; font-weight: 600; cursor: pointer;
  }
</style>

<div id="app" class="vue-card">
  <h3>Welcome to Vue 3!</h3>
  <p>Total clicks: <strong>{{ count }}</strong></p>
  <button class="vue-btn" @click="count++">Increment +1</button>
  <button class="vue-btn-alt" @click="count = 0">Reset</button>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const count = ref(0);
      return { count };
    }
  }).mount('#app');
</script>
\`\`\`

## 25-Chapter Course Roadmap

| Group | Topics Covered |
|---|---|
| 1. Basics & Directives | Vue 3 intro, CDN vs Vite setup, \`{{ }}\`, \`v-bind\`, \`v-if/v-show\`, \`v-for\`, \`v-model\`, \`ref/reactive\` |
| 2. Computed & Components | \`computed\`, \`watch\`, reusable SFC components, \`props\`, \`emit\`, lifecycle hooks |
| 3. Composition API & Routing | \`<script setup>\`, custom composables, \`slots\`, \`Teleport\`, Vue Router |
| 4. Pinia, API & Capstone | Global Pinia store, async API calls, performance habits & Capstone App |

[[note]]
Every **TryIt** box in this track loads **Vue 3.5** with the modern **Composition API** (\`setup()\` and \`ref()\`), so every skill transfers directly to Vite SFC projects.
[[/note]]

[[important]]
Why is Vue called a **progressive framework**? You can drop it onto one widget via a plain CDN \`<script>\` today, or scale up to Vite, Vue Router, and Pinia without rewriting your mental model.
[[/important]]

## Knowledge Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Vue.js-কে কেন "Progressive Framework" বলা হয়?',
        questionEn: 'Why is Vue.js described as a "Progressive Framework"?',
        explanationBn: 'ছোট একটি পেজের অংশ থেকে শুরু করে ধাপে ধাপে পূর্ণাঙ্গ বড় SPA প্রোজেক্ট—উভয় পরিসরেই Vue সহজে মানিয়ে নিতে পারে।',
        explanationEn: 'You can adopt Vue incrementally—from enhancing a tiny static HTML widget to scaling a full SPA with routing and state.',
        options: [
          { textBn: 'ছোট উইজেট থেকে শুরু করে ধাপে ধাপে বড় SPA-তে ব্যবহার করা যায় বলে', textEn: 'It can be adopted incrementally from a small widget to a full SPA', isCorrect: true },
          { textBn: 'এটি কেবল মোবাইল অ্যাপ বানায় বলে', textEn: 'Because it only builds native mobile apps', isCorrect: false },
          { textBn: 'এটি শুধু ব্যাকএন্ড ডাটাবেজে চলে বলে', textEn: 'Because it runs solely inside SQL databases', isCorrect: false },
          { textBn: 'এতে কোনো HTML থাকে না বলে', textEn: 'Because it forbids HTML markup', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'উপরের উদাহরণে যখন `count++` চালানো হয়, তখন `{{ count }}` নিজে থেকেই কীভাবে স্ক্রিনে আপডেট হয়?',
        questionEn: 'In Vue 3, what happens to `{{ count }}` in the template when reactive `count` changes?',
        explanationBn: 'Vue-র রিয়েক্টিভিটি সিস্টেম `ref()` মানের পরিবর্তন ট্র্যাক করে এবং কেবল প্রয়োজনীয় DOM টেক্সট নিজেই আপডেট করে।',
        explanationEn: 'Vue’s reactivity system tracks reactive state dependencies and automatically patches only the affected DOM text.',
        options: [
          { textBn: 'Vue রিয়েক্টিভিটি সিস্টেম অটোমেটিক সংশ্লিষ্ট DOM আপডেট করে', textEn: 'Vue reactivity automatically updates the bound DOM nodes', isCorrect: true },
          { textBn: 'পুরো ব্রাউজার ট্যাব রিলোড হয়', textEn: 'The browser performs a full page reload', isCorrect: false },
          { textBn: 'ডেভেলপারকে document.write() ডাকতে হয়', textEn: 'Developers must manually call document.write()', isCorrect: false },
          { textBn: 'jQuery ব্যাকগ্রাউন্ডে কল হয়', textEn: 'jQuery polls the variable every second', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'intro-setup',
    groupKey: 'vue-basics',
    sortOrder: 2,
    titleBn: 'Vue 3 পরিচিতি ও CDN / Vite সেটআপ',
    titleEn: 'Vue Intro & CDN / Vite Setup',
    shortTitleBn: 'পরিচিতি ও সেটআপ',
    shortTitleEn: 'Intro & Setup',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি ছোট দোকান খোলার সময় আগে এক টেবিলেই বিক্রি শুরু করো (দ্রুত শুরু), আর ব্যবসা বড় হলে পাকা শোরুম তৈরি করো (প্রফেশনাল সেটআপ)। Vue 3 শেখা বা প্রোজেক্ট শুরু করার ক্ষেত্রেও ঠিক দুটি রাস্তা আছে: **CDN** এবং **Vite**!

## ২টি উপায়ে Vue 3 সেটআপ

### ১. দ্রুত শেখা ও প্রোটোটাইপের জন্য CDN
কোনো Node.js বা টার্মিনাল ছাড়াই একটি \`.html\` ফাইলে Vue চালানো যায়:

\`\`\`text
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
\`\`\`

### ২. আসল প্রোডাকশন অ্যাপের জন্য Vite (\`.vue\` SFC)
রিয়েল-ওয়ার্ল্ড প্রোজেক্টে **Single-File Components (SFC)** বা \`.vue\` ফাইল ব্যবহার করা হয়, যেখানে \`<template>\`, \`<script setup>\` ও \`<style scoped>\` এক ফাইলে থাকে:

\`\`\`text
npm create vue@latest
cd my-vue-app
npm install
npm run dev
\`\`\`

## jQuery / Vanilla JS বনাম Vue 3 মানসিকতা

| কাজ | পুরোনো DOM পদ্ধতি | আধুনিক Vue 3 |
|---|---|---|
| ডেটা পরিবর্তন হলে UI বদলানো | ম্যানুয়ালি \`$('#id').text(...)\` ডাকা | শুধু স্টেট বদলানো, Vue নিজেই UI আঁকে |
| অ্যাপ যুক্ত করা | \`$(document).ready(...)\` | \`createApp(App).mount('#app')\` |
| বর্তমান ভার্সন চেক | \`$.fn.jquery\` | \`Vue.version\` |

## TryIt: প্রথম \`createApp()\` মাউন্ট ও ভার্সন চেক

নিচের কোডে দেখো কীভাবে একটি Vue অ্যাপ \`#mountTarget\` ডিভের ভেতরে মাউন্ট হয়ে লাইভ ডেটা ও ভার্সন দেখাচ্ছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="mountTarget" style="padding:14px;border:1px solid #94a3b8;border-radius:10px;max-width:420px;">
  <p style="margin:0 0 6px;"><strong>সক্রিয় Vue ভার্সন:</strong> <span style="color:#16a34a;font-weight:700;">{{ version }}</span></p>
  <p style="margin:0 0 10px;">কোর্স ট্র্যাক: <strong>{{ courseName }}</strong></p>
  <button type="button" @click="toggleTrack" style="padding:6px 12px;cursor:pointer;">Switch Track</button>
</div>

<script>
  const { createApp, ref, version } = Vue;
  createApp({
    setup() {
      const courseName = ref('Vue 3 Composition API');
      function toggleTrack() {
        courseName.value = courseName.value === 'Vue 3 Composition API'
          ? 'Vite + Single-File Components'
          : 'Vue 3 Composition API';
      }
      return { version, courseName, toggleTrack };
    }
  }).mount('#mountTarget');
</script>
\`\`\`

[[warn]]
**সবচেয়ে সাধারণ ভুল (\`.value\` বনাম টেমপ্লেট):** জাভাস্ক্রিপ্টের \`setup()\` ফাংশনের ভেতর কোনো \`ref()\`-এর মান পড়তে বা বদলাতে অবশ্যই **\`.value\`** লিখতে হবে (\`courseName.value = '...'\`)। কিন্তু HTML টেমপ্লেটের ভেতরে \`{{ courseName }}\` লিখলেই চলে—ওখানে \`.value\` লিখতে হয় না!
[[/warn]]

[[tip]]
\`createApp(...).mount('#app')\`-এ দেওয়া ID-টি যদি HTML-এ না থাকে তবে Vue কনসোলে ওয়ার্নিং দেবে এবং অ্যাপ রেন্ডার হবে না—তাই মাউন্ট ID বানান সবসময় মিলিয়ে দেখবে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Just like you can test a new recipe in a home kitchen before opening a commercial restaurant, Vue 3 gives you two clean entry paths: a zero-build **CDN script** for instant experiments and **Vite** for full Single-File Component (\`.vue\`) production apps.

## Two Ways to Run Vue 3

### 1. Instant Browser Setup (CDN)
Drop one script tag into an HTML file—ideal for learning, sandboxes, or adding reactivity to a single server-rendered page:

\`\`\`text
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
\`\`\`

### 2. Production Project Setup (Vite + \`.vue\` SFCs)
Real apps scaffold with \`create-vue\`, bundling \`<template>\`, \`<script setup>\`, and \`<style scoped>\` per component:

\`\`\`text
npm create vue@latest
cd my-vue-app
npm install
npm run dev
\`\`\`

## Mounting & Mental Shift

| Concept | Imperative DOM | Declarative Vue 3 |
|---|---|---|
| Startup hook | \`$(document).ready(...)\` | \`createApp(Root).mount('#app')\` |
| Updating text | Query node + mutate \`.textContent\` | Mutate reactive \`ref\`; Vue updates DOM |
| Check runtime version | \`$.fn.jquery\` | \`Vue.version\` |

## TryIt: Mount a Vue App & Read \`.value\`

Run the snippet and click **Switch Track**—notice \`courseName.value\` inside JavaScript vs plain \`{{ courseName }}\` in HTML:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="mountTarget" style="padding:14px;border:1px solid #94a3b8;border-radius:10px;max-width:420px;">
  <p style="margin:0 0 6px;"><strong>Loaded Vue Version:</strong> <span style="color:#16a34a;font-weight:700;">{{ version }}</span></p>
  <p style="margin:0 0 10px;">Active Track: <strong>{{ courseName }}</strong></p>
  <button type="button" @click="toggleTrack" style="padding:6px 12px;cursor:pointer;">Switch Track</button>
</div>

<script>
  const { createApp, ref, version } = Vue;
  createApp({
    setup() {
      const courseName = ref('Vue 3 Composition API');
      function toggleTrack() {
        courseName.value = courseName.value === 'Vue 3 Composition API'
          ? 'Vite + Single-File Components'
          : 'Vue 3 Composition API';
      }
      return { version, courseName, toggleTrack };
    }
  }).mount('#mountTarget');
</script>
\`\`\`

[[warn]]
**The #1 Vue 3 Beginner Mistake (\`.value\`):** Inside \`setup()\` JavaScript code, you MUST access or update a \`ref\` via **\`.value\`** (\`courseName.value = 'New'\`). Inside HTML templates, Vue automatically unwraps it—write \`{{ courseName }}\`, NOT \`{{ courseName.value }}\`.
[[/warn]]

[[tip]]
Always return every variable and function from \`setup()\` that your HTML template needs (\`return { version, courseName, toggleTrack }\`), or the template will evaluate them as \`undefined\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Vue 3-এর `setup()` ফাংশনের ভেতর `const count = ref(0)`-এর মান ১ বাড়াতে সঠিক কোড কোনটি?',
        questionEn: 'Inside Vue 3 `setup()`, how do you increment `const count = ref(0)` in JavaScript?',
        explanationBn: 'জাভাস্ক্রিপ্ট কোডের ভেতরে `ref()` একটি র‍্যাপার অবজেক্ট, তাই মান বদলাতে `count.value += 1` লিখতে হয় (HTML টেমপ্লেটে অটো আনর‍্যাপ হয়)।',
        explanationEn: 'Inside JavaScript, a `ref` is an object holding `.value`, so you write `count.value += 1`.',
        options: [
          { textBn: 'count.value += 1', textEn: 'count.value += 1', isCorrect: true },
          { textBn: 'count += 1', textEn: 'count += 1', isCorrect: false },
          { textBn: '$(count).inc()', textEn: '$(count).inc()', isCorrect: false },
          { textBn: 'setState(count + 1)', textEn: 'setState(count + 1)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'তৈরি করা Vue অ্যাপকে HTML পেজের `<div id="app">` এলিমেন্টের সাথে যুক্ত করতে কোন মেথড কল করা হয়?',
        questionEn: 'Which method attaches a Vue 3 application instance created via `createApp(...)` to `<div id="app">`?',
        explanationBn: '`.mount("#app")` কল করলে Vue ওই এলিমেন্টের ভেতর টেমপ্লেট কম্পাইল করে রেন্ডার শুরু করে।',
        explanationEn: 'Calling `.mount("#app")` binds the application instance to the target DOM container.',
        options: [
          { textBn: ".mount('#app')", textEn: ".mount('#app')", isCorrect: true },
          { textBn: ".append('#app')", textEn: ".append('#app')", isCorrect: false },
          { textBn: ".render('#app')", textEn: ".render('#app')", isCorrect: false },
          { textBn: ".connect('#app')", textEn: ".connect('#app')", isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'templates-interpolation',
    groupKey: 'vue-basics',
    sortOrder: 3,
    titleBn: 'Vue টেমপ্লেট সিনট্যাক্স ও Interpolation ({{ }})',
    titleEn: 'Vue Templates & Interpolation',
    shortTitleBn: 'টেমপ্লেট ও {{ }}',
    shortTitleEn: 'Templates & Interpolation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি ফর্মের রসিদে নাম ও টাকার অঙ্কের জায়গা ফাঁকা রেখেছ—যেখানে \`{{ name }}\` বসালে তা প্রিন্ট হওয়ার সময় আসল নাম দেখায়। Vue-এর **Text Interpolation** বা ডাবল কোঁকড়ানো ব্র্যাকেট (\`{{ }}\`, অনেকে যাকে Mustache সিনট্যাক্স বলে) ঠিক একই কাজ করে!

## \`{{ }}\`-এর ভেতর কী কী লেখা যায়?

Vue-র \`{{ }}\` শুধু একটি সাধারণ ভেরিয়েবলই নয়, ভেতরে বৈধ যেকোনো **এক-লাইনের JavaScript Expression** চালাতে পারে:

| ব্যবহার | উদাহরণ | ফলাফল |
|---|---|---|
| ভেরিয়েবল দেখানো | \`{{ studentName }}\` | \`"Naiem"\` |
| গাণিতিক হিসাব | \`{{ price * qty }}\` | \`450\` |
| মেথড কল | \`{{ title.toUpperCase() }}\` | \`"VUE 3"\` |
| Ternary অপারেটর | \`{{ stock > 0 ? 'Available' : 'Out' }}\` | \`"Available"\` |

## নিরাপত্তা: \`{{ }}\` বনাম \`v-html\`

সাধারণভাবে \`{{ userInput }}\` লিখলে Vue ভেতরের সব \`<script>\` বা \`<b>\` ট্যাগকে প্লেইন টেক্সট বানিয়ে নিরাপদ রাখে। কিন্তু কখনো সত্যিই নিজের তৈরি করা নিরাপদ HTML রেন্ডার করতে চাইলে \`v-html\` ডাইরেক্টিভ ব্যবহার করতে হয়।

## TryIt: এক্সপ্রেশন ক্যালকুলেটর ও XSS-নিরাপদ রেন্ডারিং

নিচের উদাহরণে দাম বাড়াও-কমাও, আর দেখো \`{{ }}\` কীভাবে \`<mark>\` ট্যাগকে নিরীহ টেক্সট দেখায় বনাম ট্রাস্টেড HTML-এ \`v-html\` কীভাবে কাজ করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="tplApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;">
  <p style="margin:0 0 6px;">পণ্য: <strong>{{ item.toUpperCase() }}</strong></p>
  <p style="margin:0 0 8px;">
    পরিমাণ: {{ qty }} × {{ price }}৳ =
    <strong style="color:#16a34a;">{{ qty * price }} টাকা</strong>
    ({{ qty >= 5 ? 'হোলসেল ছাড় প্রযোজ্য' : 'খুচরা মূল্য' }})
  </p>
  <div style="display:flex;gap:8px;margin-bottom:10px;">
    <button type="button" @click="qty++" style="padding:5px 12px;cursor:pointer;">+ পরিমাণ</button>
    <button type="button" @click="if (qty > 1) qty--" style="padding:5px 12px;cursor:pointer;">- কমাও</button>
  </div>
  <div style="padding:8px;border-radius:6px;background:#f8fafc;color:#0f172a;font-size:13px;">
    <div><strong>Safe {{ }}:</strong> {{ sampleTag }}</div>
    <div><strong>Trusted v-html:</strong> <span v-html="trustedBadge"></span></div>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const item = ref('Mechanical Switch');
      const qty = ref(2);
      const price = ref(120);
      const sampleTag = ref('<b>Not executed as HTML</b>');
      const trustedBadge = ref('<span style="background:#dcfce7;color:#14532d;padding:2px 6px;border-radius:4px;font-weight:700;">Verified Tag</span>');
      return { item, qty, price, sampleTag, trustedBadge };
    }
  }).mount('#tplApp');
</script>
\`\`\`

[[warn]]
**কখনোই ইউজার ইনপুট \`v-html\`-এ বসাবে না!** কেউ কমেন্টে \`<img src=x onerror=alert(1)>\` দিলে সাইটে মারাত্মক **XSS (Cross-Site Scripting)** অ্যাটাক হবে। একমাত্র সিস্টেমের নিজস্ব বিশ্বাসযোগ্য বা স্যানিটাইজ করা HTML-এই \`v-html\` ব্যবহার করবে।
[[/warn]]

[[note]]
\`{{ }}\`-এর ভেতর \`if (...) { ... }\` বা \`for\` লুপের মতো স্টেটমেন্ট লেখা যায় না—লজিক লাগলে Ternary অপারেটর (\`? :\`) অথবা \`computed\` প্রপার্টি ব্যবহার করবে।
[[/note]]

## কুইজ

[[quiz]]`,
    contentEn: `Think of a printed receipt template with blank slots ready to receive today's numbers. Vue's **Mustache syntax** (\`{{ }}\`) binds reactive values right into HTML and keeps them synced whenever state changes.

## What Can Live Inside \`{{ }}\`?

Mustache bindings evaluate any valid **single JavaScript expression**—never statements like \`if\` blocks or loops:

| Usage | Example | Output |
|---|---|---|
| Plain state | \`{{ studentName }}\` | \`"Naiem"\` |
| Inline math | \`{{ price * qty }}\` | \`450\` |
| String methods | \`{{ title.toUpperCase() }}\` | \`"VUE 3"\` |
| Ternary check | \`{{ stock > 0 ? 'In Stock' : 'Sold Out' }}\` | \`"In Stock"\` |

## Text Escaping (\`{{ }}\`) vs \`v-html\`

By default, \`{{ }}\` treats everything as plain text, turning raw HTML tags into harmless characters. Only when you explicitly trust an HTML fragment should you render it with \`v-html\`.

## TryIt: Inline Expressions & HTML Escaping

Adjust the quantity below and compare how \`{{ sampleTag }}\` escapes tags while \`v-html\` renders a trusted badge:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="tplApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;">
  <p style="margin:0 0 6px;">Product: <strong>{{ item.toUpperCase() }}</strong></p>
  <p style="margin:0 0 8px;">
    Qty: {{ qty }} × \${{ price }} =
    <strong style="color:#16a34a;">\${{ qty * price }}</strong>
    ({{ qty >= 5 ? 'Bulk Tier' : 'Standard Tier' }})
  </p>
  <div style="display:flex;gap:8px;margin-bottom:10px;">
    <button type="button" @click="qty++" style="padding:5px 12px;cursor:pointer;">+ Qty</button>
    <button type="button" @click="if (qty > 1) qty--" style="padding:5px 12px;cursor:pointer;">- Qty</button>
  </div>
  <div style="padding:8px;border-radius:6px;background:#f8fafc;color:#0f172a;font-size:13px;">
    <div><strong>Safe {{ }}:</strong> {{ sampleTag }}</div>
    <div><strong>Trusted v-html:</strong> <span v-html="trustedBadge"></span></div>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const item = ref('Mechanical Switch');
      const qty = ref(2);
      const price = ref(12);
      const sampleTag = ref('<b>Rendered literally, never parsed</b>');
      const trustedBadge = ref('<span style="background:#dcfce7;color:#14532d;padding:2px 6px;border-radius:4px;font-weight:700;">Verified Tag</span>');
      return { item, qty, price, sampleTag, trustedBadge };
    }
  }).mount('#tplApp');
</script>
\`\`\`

[[warn]]
Never feed untrusted user input into \`v-html\`. Doing so opens an immediate **XSS vulnerability** where malicious markup can run JavaScript inside another user's session.
[[/warn]]

[[note]]
HTML attributes do NOT accept \`{{ }}\` syntax (for example \`<img src="{{ url }}">\` fails). Use \`v-bind:src\` or the \`:src\` shorthand covered in the very next lesson!
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোনটি Vue টেমপ্লেটের `{{ }}` ভেতরে লেখা **অবৈধ (Invalid)**?',
        questionEn: 'Which expression is INVALID inside Vue’s `{{ }}` template mustache syntax?',
        explanationBn: '`if (...)` হলো একটি JavaScript স্টেটমেন্ট, এক-লাইনের এক্সপ্রেশন নয়—তাই `{{ if (ok) return "Yes" }}` কাজ করবে না; বরং `{{ ok ? "Yes" : "No" }}` ব্যবহার করতে হবে।',
        explanationEn: '`if` is a JavaScript statement rather than an expression; use a ternary `? :` inside `{{ }}` instead.',
        options: [
          { textBn: '{{ if (isActive) return "Yes" }}', textEn: '{{ if (isActive) return "Yes" }}', isCorrect: true },
          { textBn: '{{ isActive ? "Yes" : "No" }}', textEn: '{{ isActive ? "Yes" : "No" }}', isCorrect: false },
          { textBn: '{{ price * 2 }}', textEn: '{{ price * 2 }}', isCorrect: false },
          { textBn: '{{ name.trim().toUpperCase() }}', textEn: '{{ name.trim().toUpperCase() }}', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো ভেরিয়েবলের ভেতর থাকা HTML ট্যাগ `<p>Hello</p>`-কে প্লেইন টেক্সট না দেখিয়ে আসল HTML হিসেবে রেন্ডার করতে কোন ডাইরেক্টিভ ব্যবহার হয়?',
        questionEn: 'Which directive renders raw HTML markup rather than escaping it as plain text?',
        explanationBn: '`v-html` ডাইরেক্টিভ আসল HTML রেন্ডার করে, তবে কেবল বিশ্বস্ত/স্যানিটাইজ করা কনটেন্টের ক্ষেত্রেই এটি ব্যবহারযোগ্য।',
        explanationEn: '`v-html` updates the element’s innerHTML directly and must never be used on untrusted user data.',
        options: [
          { textBn: 'v-html', textEn: 'v-html', isCorrect: true },
          { textBn: 'v-text', textEn: 'v-text', isCorrect: false },
          { textBn: 'v-bind', textEn: 'v-bind', isCorrect: false },
          { textBn: 'v-show', textEn: 'v-show', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'directives-bind-if',
    groupKey: 'vue-basics',
    sortOrder: 4,
    titleBn: 'Directives: v-bind (:), v-if ও v-show',
    titleEn: 'Vue Directives: v-bind, v-if & v-show',
    shortTitleBn: 'v-bind, v-if ও v-show',
    shortTitleEn: 'v-bind, v-if & v-show',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `HTML ট্যাগের ভেতরে \`src="{{ imgUrl }}"\` লিখলে সেটি কাজ করে না! HTML অ্যাট্রিবিউট ও CSS ক্লাস ডাইনামিকভাবে নিয়ন্ত্রণ করতে এবং শর্ত অনুযায়ী এলিমেন্ট দেখাতে-লুকাতে Vue **Directives (\`v-\` দিয়ে শুরু স্পেশাল অ্যাট্রিবিউট)** দেয়।

## ১. \`v-bind\` ও তার শর্টকাট \`: \`

যেকোনো HTML অ্যাট্রিবিউটে JS মান বসাতে \`v-bind:\` বা সংক্ষেপে **কোলন (\`:\`)** ব্যবহার করা হয়:

- \`:href="profileUrl"\` — ডাইনামিক লিংক
- \`:disabled="isSubmitting"\` — শর্ত অনুযায়ী বাটন বন্ধ/চালু করা
- \`:class="{ active: isSelected }"\` — শর্ত সত্য হলে অটোমেটিক \`.active\` ক্লাস যোগ করা

## ২. \`v-if / v-else\` বনাম \`v-show\`

| বৈশিষ্ট্য | \`v-if\` / \`v-else\` | \`v-show\` |
|---|---|---|
| DOM-এ আচরণ | মিথ্যা হলে এলিমেন্ট DOM থেকে **সম্পূর্ণ সরিয়ে ফেলে** | DOM-এ থাকে, শুধু CSS **\`display: none\`** করে |
| কখন ব্যবহার করবে | খুব কম বদলায় এমন UI (যেমন Login vs Dashboard) | বারবার দ্রুত টগল হয় এমন UI (যেমন Accordion/Tab) |

## TryIt: ডাইনামিক ক্লাস, অ্যাট্রিবিউট ও \`v-if / v-show\`

বাটনে ক্লিক করে স্টেট বদলাও—লক্ষ্য করো \`:class\`, \`:disabled\` এবং \`v-if / v-else\` কীভাবে সাথে সাথে প্রতিক্রিয়া জানায়:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .status-box { padding: 12px; border-radius: 8px; border: 2px solid #cbd5e1; background: #f8fafc; color: #0f172a; max-width: 400px; }
  .status-box.is-online { border-color: #16a34a; background: #dcfce7; color: #14532d; }
</style>

<div id="dirApp">
  <div class="status-box" :class="{ 'is-online': isOnline }">
    <p v-if="isOnline" style="margin:0 0 8px;font-weight:700;">🟢 সার্ভার অনলাইন (v-if চালু)</p>
    <p v-else style="margin:0 0 8px;font-weight:700;">🔴 সার্ভার অফলাইন (v-else চালু)</p>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
      <button type="button" @click="isOnline = !isOnline" style="padding:6px 12px;cursor:pointer;">
        Toggle Server
      </button>
      <button type="button" :disabled="!isOnline" style="padding:6px 12px;cursor:pointer;">
        Deploy (:disabled)
      </button>
      <button type="button" @click="showDetails = !showDetails" style="padding:6px 12px;cursor:pointer;">
        Toggle Logs (v-show)
      </button>
    </div>

    <div v-show="showDetails" style="padding:8px;border-radius:6px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;font-size:13px;">
      v-show-এর কারণে এই লগ বক্স DOM-এ থেকেই শুধু display: none হয়!
    </div>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const isOnline = ref(true);
      const showDetails = ref(false);
      return { isOnline, showDetails };
    }
  }).mount('#dirApp');
</script>
\`\`\`

[[warn]]
\`v-else\` অবশ্যই ঠিক তার আগের ভাইবোন এলিমেন্টে থাকা \`v-if\` বা \`v-else-if\`-এর **ঠিক পরের লাইনেই** থাকতে হবে—মাঝখানে অন্য কোনো ট্যাগ বসালে Vue টেমপ্লেট কম্পাইল এরর দেবে!
[[/warn]]

[[tip]]
অনেকবার টগল করা হয় এমন ড্রয়ার বা ফিল্টার প্যানেলে \`v-show\` দ্রুত কাজ করে; কিন্তু শুরুতে ভারী কোনো চার্ট বা গোপন অ্যাডমিন প্যানেল লুকিয়ে রাখতে \`v-if\`-ই সেরা (কারণ মিথ্যা হলে কোড রানই হয় না)।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `HTML attributes cannot take mustache bindings like \`disabled="{{ isBusy }}"\`. Instead, Vue extends HTML with **directives**—special attributes starting with \`v-\` that control attributes, CSS classes, and conditional rendering declaratively.

## 1. \`v-bind\` (and the \`:\` Shorthand)

Prefix any HTML attribute with \`:\` to bind a JavaScript expression dynamically:

- \`:href="profileUrl"\` — reactive anchor URL
- \`:disabled="!isOnline"\` — boolean attribute control (removed completely when \`false\`)
- \`:class="{ 'is-online': isOnline }"\` — object syntax toggles CSS classes automatically

## 2. Conditional Rendering: \`v-if\` vs \`v-show\`

| Feature | \`v-if\` / \`v-else\` | \`v-show\` |
|---|---|---|
| DOM behavior | **Adds/removes** element from the DOM | Always stays in DOM, toggles CSS \`display: none\` |
| Best for | Infrequent switches or lazy sections | High-frequency toggles (tabs, tooltips, drawers) |

## TryIt: Reactive \`:class\`, \`:disabled\`, \`v-if\` & \`v-show\`

Toggle server status to watch \`:class\`, \`:disabled\`, and \`v-if / v-else\` update together, then flip \`v-show\` logs:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .status-box { padding: 12px; border-radius: 8px; border: 2px solid #cbd5e1; background: #f8fafc; color: #0f172a; max-width: 400px; }
  .status-box.is-online { border-color: #16a34a; background: #dcfce7; color: #14532d; }
</style>

<div id="dirApp">
  <div class="status-box" :class="{ 'is-online': isOnline }">
    <p v-if="isOnline" style="margin:0 0 8px;font-weight:700;">🟢 Server Online (v-if active)</p>
    <p v-else style="margin:0 0 8px;font-weight:700;">🔴 Server Offline (v-else active)</p>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
      <button type="button" @click="isOnline = !isOnline" style="padding:6px 12px;cursor:pointer;">
        Toggle Server
      </button>
      <button type="button" :disabled="!isOnline" style="padding:6px 12px;cursor:pointer;">
        Deploy (:disabled)
      </button>
      <button type="button" @click="showDetails = !showDetails" style="padding:6px 12px;cursor:pointer;">
        Toggle Logs (v-show)
      </button>
    </div>

    <div v-show="showDetails" style="padding:8px;border-radius:6px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;font-size:13px;">
      This panel stays in the DOM and switches display: none via v-show!
    </div>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const isOnline = ref(true);
      const showDetails = ref(false);
      return { isOnline, showDetails };
    }
  }).mount('#dirApp');
</script>
\`\`\`

[[warn]]
\`v-else\` MUST be placed on the exact next sibling element immediately after \`v-if\` or \`v-else-if\`. Placing another tag in between triggers a template compiler error.
[[/warn]]

[[tip]]
Keep a clear mental rule: \`v-if\` has higher toggle cost (re-creates DOM/children), while \`v-show\` has higher initial render cost (always mounts) but near-zero toggle cost.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ডাইরেক্টিভের সংক্ষিপ্ত রূপ হিসেবে HTML অ্যাট্রিবিউটের আগে শুধু কোলন (`:`) চিহ্ন ব্যবহার করা হয়?',
        questionEn: 'Which Vue directive does the leading colon (`:`) shorthand represent, as in `:src="avatarUrl"`?',
        explanationBn: '`:src="avatarUrl"` হলো `v-bind:src="avatarUrl"`-এর সংক্ষিপ্ত রূপ।',
        explanationEn: 'A leading colon (`:`) is Vue’s shorthand for `v-bind:`.',
        options: [
          { textBn: 'v-bind', textEn: 'v-bind', isCorrect: true },
          { textBn: 'v-on', textEn: 'v-on', isCorrect: false },
          { textBn: 'v-model', textEn: 'v-model', isCorrect: false },
          { textBn: 'v-if', textEn: 'v-if', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'শর্ত মিথ্যা হলেও কোন ডাইরেক্টিভটি এলিমেন্টকে DOM থেকে ডিলিট না করে শুধু CSS `display: none` দিয়ে লুকিয়ে রাখে?',
        questionEn: 'Which directive keeps the element in the DOM and toggles CSS `display: none` when false?',
        explanationBn: '`v-show` এলিমেন্টকে DOM-এ রেখে কেবল `display: none` সেট করে, তাই ঘন ঘন টগলের ক্ষেত্রে এটি দ্রুত।',
        explanationEn: '`v-show` always renders the node into the DOM and simply toggles CSS `display: none`.',
        options: [
          { textBn: 'v-show', textEn: 'v-show', isCorrect: true },
          { textBn: 'v-if', textEn: 'v-if', isCorrect: false },
          { textBn: 'v-else', textEn: 'v-else', isCorrect: false },
          { textBn: 'v-once', textEn: 'v-once', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'events-v-for',
    groupKey: 'vue-basics',
    sortOrder: 5,
    titleBn: 'List Rendering (v-for, :key) ও Events (@click)',
    titleEn: 'Vue List Rendering (v-for) & Events',
    shortTitleBn: 'v-for ও ইভেন্ট (@)',
    shortTitleEn: 'v-for Lists & Events',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার কাছে ১০টি বইয়ের একটি তালিকা আছে। প্রতিটির জন্য ১০ বার \`<li>\` কপি-পেস্ট না করে Vue-কে বলো—“এই অ্যারের প্রতিটি বইয়ের জন্য একটি করে \`<li>\` বানিয়ে দাও।” এটাই **\`v-for\`**! আর ক্লিক বা ফর্ম সাবমিটে সাড়া দিতে আছে **\`v-on\` (শর্টকাট \`@\`)**।

## ১. \`v-for\` ও বাধ্যতামূলক \`:key\`

\`\`\`html
<li v-for="(item, index) in books" :key="item.id">
  {{ index + 1 }}. {{ item.title }}
</li>
\`\`\`

প্রতিটি আইটেম সঠিকভাবে ট্র্যাক করতে **\`:key\`** হিসেবে সবসময় ইউনিক \`id\` দিতে হয় (যাতে তালিকা থেকে মাঝের আইটেম মুছলেও বাকি আইটেমগুলোর স্টেট গুলিয়ে না যায়)।

## ২. ইভেন্ট হ্যান্ডলিং (\`@click\`, \`@submit.prevent\`)

\`v-on:\`-এর শর্টকাট হলো **\`@\`**! Vue-তে ইভেন্ট মডিফায়ার খুবই কাজের—যেমন \`@submit.prevent\` ব্যবহার করলে হ্যান্ডলারের ভেতর আলাদা করে \`e.preventDefault()\` লিখতেই হয় না!

## TryIt: টাস্ক লিস্ট (যোগ করা, টগল ও ডিলিট)

নতুন একটি টাস্ক লিখে Enter চাপো বা বাটনে ক্লিক করে মুছে ফেলো—সবই চলছে \`v-for\`, \`:key\`, \`@submit.prevent\` এবং \`@click\` দিয়ে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="listApp" style="max-width:420px;font-family:system-ui,sans-serif;">
  <form @submit.prevent="addTodo" style="display:flex;gap:6px;margin-bottom:10px;">
    <input
      type="text"
      :value="draft"
      @input="draft = $event.target.value"
      placeholder="নতুন টাস্ক লিখো..."
      style="flex:1;padding:6px 8px;"
    />
    <button type="submit" style="padding:6px 12px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">
      Add
    </button>
  </form>

  <ul style="list-style:none;padding:0;margin:0;display:grid;gap:6px;">
    <li
      v-for="todo in todos"
      :key="todo.id"
      style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#0f172a;"
    >
      <span
        @click="todo.done = !todo.done"
        :style="{ textDecoration: todo.done ? 'line-through' : 'none', opacity: todo.done ? 0.6 : 1, cursor: 'pointer' }"
      >
        {{ todo.done ? '✅' : '⬜' }} {{ todo.title }}
      </span>
      <button type="button" @click="removeTodo(todo.id)" style="cursor:pointer;">x</button>
    </li>
  </ul>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      let nextId = 3;
      const draft = ref('');
      const todos = ref([
        { id: 1, title: 'Learn Vue v-for & :key', done: true },
        { id: 2, title: 'Test @submit.prevent', done: false }
      ]);

      function addTodo() {
        const clean = draft.value.trim();
        if (!clean) return;
        todos.value.push({ id: nextId++, title: clean, done: false });
        draft.value = '';
      }

      function removeTodo(id) {
        todos.value = todos.value.filter((t) => t.id !== id);
      }

      return { draft, todos, addTodo, removeTodo };
    }
  }).mount('#listApp');
</script>
\`\`\`

[[warn]]
**Vue 3 গুরুত্বপূর্ণ নিয়ম (\`v-if\` + \`v-for\` এক ট্যাগে নয়!):** কখনোই একই এলিমেন্টে \`v-for\` এবং \`v-if\` একসাথে বসাবে না (\`<li v-for="..." v-if="todo.active">\`)। Vue 3-তে \`v-if\` আগে রান হয় বলে তখন \`todo\` ভেরিয়েবলটাই আনডিফাইন্ড থাকে! লিস্ট ফিল্টার করতে সবসময় বাইরে \`<template v-for="...">\` অথবা \`computed\` প্রপার্টি ব্যবহার করবে।
[[/warn]]

[[tip]]
ইভেন্টে প্যারামিটার পাঠানোর পাশাপাশি মূল ব্রাউজার ইভেন্ট অবজেক্টও লাগলে স্পেশাল **\`$event\`** পাস করতে পারো: \`@click="save(item.id, $event)"\`।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Whenever an array of products, comments, or tasks drives your UI, **\`v-for\`** renders one DOM block per item—and **\`v-on\`** (shorthand **\`@\`**) wires user clicks and form submissions directly to reactive state updates.

## 1. \`v-for\` & Stable \`:key\` Attributes

\`\`\`html
<li v-for="(item, index) in books" :key="item.id">
  {{ index + 1 }}. {{ item.title }}
</li>
\`\`\`

Always bind a unique primitive **\`:key\`** (like \`item.id\`) so Vue can reorder, insert, or delete rows cleanly without scrambling local DOM state.

## 2. Events with \`@\` & Modifiers

\`@\` replaces \`v-on:\`, and dot-modifiers eliminate repetitive boilerplate—for example, \`@submit.prevent\` calls \`event.preventDefault()\` automatically before running your handler.

## TryIt: Reactive Todo List (\`v-for\`, \`:key\` & \`@submit.prevent\`)

Add new items, click any row to mark it done, or delete items—each update flows cleanly from the \`todos\` array:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="listApp" style="max-width:420px;font-family:system-ui,sans-serif;">
  <form @submit.prevent="addTodo" style="display:flex;gap:6px;margin-bottom:10px;">
    <input
      type="text"
      :value="draft"
      @input="draft = $event.target.value"
      placeholder="Add a task..."
      style="flex:1;padding:6px 8px;"
    />
    <button type="submit" style="padding:6px 12px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">
      Add
    </button>
  </form>

  <ul style="list-style:none;padding:0;margin:0;display:grid;gap:6px;">
    <li
      v-for="todo in todos"
      :key="todo.id"
      style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#0f172a;"
    >
      <span
        @click="todo.done = !todo.done"
        :style="{ textDecoration: todo.done ? 'line-through' : 'none', opacity: todo.done ? 0.6 : 1, cursor: 'pointer' }"
      >
        {{ todo.done ? '✅' : '⬜' }} {{ todo.title }}
      </span>
      <button type="button" @click="removeTodo(todo.id)" style="cursor:pointer;">x</button>
    </li>
  </ul>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      let nextId = 3;
      const draft = ref('');
      const todos = ref([
        { id: 1, title: 'Learn Vue v-for & :key', done: true },
        { id: 2, title: 'Test @submit.prevent', done: false }
      ]);

      function addTodo() {
        const clean = draft.value.trim();
        if (!clean) return;
        todos.value.push({ id: nextId++, title: clean, done: false });
        draft.value = '';
      }

      function removeTodo(id) {
        todos.value = todos.value.filter((t) => t.id !== id);
      }

      return { draft, todos, addTodo, removeTodo };
    }
  }).mount('#listApp');
</script>
\`\`\`

[[warn]]
**Vue 3 Rule — Never Combine \`v-if\` and \`v-for\` on the Same Element:** In Vue 3, \`v-if\` has higher precedence than \`v-for\`, meaning \`v-if\` evaluates before the loop variable even exists! Wrap with an outer \`<template v-for="...">\` or filter the array first with \`computed()\`.
[[/warn]]

[[tip]]
Keep event handlers expressive with dot modifiers: \`@keyup.enter="submit"\`, \`@click.stop="openModal"\`, and \`@submit.prevent="onSave"\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফর্ম সাবমিট করার পর ব্রাউজার পেজ রিলোড আটকাতে Vue-তে কোন ইভেন্ট মডিফায়ার ব্যবহার করা হয়?',
        questionEn: 'Which Vue event modifier prevents the default browser page reload on form submission?',
        explanationBn: '`@submit.prevent` ফর্ম সাবমিশনের সময় স্বয়ংক্রিয়ভাবে `event.preventDefault()` চালিয়ে দেয়।',
        explanationEn: 'Adding `.prevent` as in `@submit.prevent` calls `event.preventDefault()` automatically.',
        options: [
          { textBn: '@submit.prevent', textEn: '@submit.prevent', isCorrect: true },
          { textBn: '@submit.stop', textEn: '@submit.stop', isCorrect: false },
          { textBn: ':submit.once', textEn: ':submit.once', isCorrect: false },
          { textBn: 'v-for.prevent', textEn: 'v-for.prevent', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Vue 3-তে একই এলিমেন্টে `v-for` এবং `v-if` একসাথে দিলে কেন সমস্যায় পড়তে হয়?',
        questionEn: 'Why should you avoid placing `v-for` and `v-if` on the same element in Vue 3?',
        explanationBn: 'Vue 3-তে `v-if`-এর অগ্রাধিকার `v-for`-এর চেয়ে বেশি; তাই লুপের আইটেম তৈরি হওয়ার আগেই `v-if` তা খুঁজে পায় না।',
        explanationEn: 'In Vue 3, `v-if` evaluates before `v-for`, so the loop alias is not in scope yet inside `v-if`.',
        options: [
          { textBn: 'v-if আগে মূল্যায়ন হয় বলে লুপ ভেরিয়েবলটি তখনো স্কোপে থাকে না', textEn: 'v-if has higher precedence and cannot access the v-for loop variable', isCorrect: true },
          { textBn: 'Vue 3-তে v-if শুধু বাটনে কাজ করে', textEn: 'v-if only works on button elements in Vue 3', isCorrect: false },
          { textBn: ':key প্রপার্টি তখন কাজ বন্ধ করে দেয়', textEn: 'Because :key gets deleted automatically', isCorrect: false },
          { textBn: 'এতে CSS ফাইল লোড বন্ধ হয়', textEn: 'It disables CSS stylesheets', isCorrect: false },
        ],
      },
    ],
  },
]
