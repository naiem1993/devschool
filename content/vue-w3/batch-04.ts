import type { VueChapterDef } from './types'

export const VUE_BATCH_04: VueChapterDef[] = [
  {
    slug: 'slots-named-scoped',
    groupKey: 'vue-composition',
    sortOrder: 16,
    titleBn: 'Slots, Named Slots ও Scoped Slots',
    titleEn: 'Vue Slots, Named Slots & Scoped Slots',
    shortTitleBn: 'Slots ও Scoped Slots',
    shortTitleEn: 'Slots & Scoped Slots',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`Props\` দিয়ে আমরা চাইল্ড কম্পোনেন্টে স্ট্রিং, সংখ্যা বা অবজেক্ট পাঠাই। কিন্তু যদি প্যারেন্ট থেকে চাইল্ডের ভেতরে আস্ত **HTML বা অন্য কম্পোনেন্ট** (যেমন একটি কার্ডের ভেতর বাটন, ছবি বা ব্যাজ) ঢোকাতে হয়?

ধরো একটি ছবির ফ্রেম (\`<card-box>\`)—ফ্রেমটি চাইল্ড কম্পোনেন্ট, কিন্তু তার ভেতরে কোন ছবি বসবে তা ঠিক করবে প্যারেন্ট! Vue-র **\`<slot>\`** ঠিক এই খালি জায়গাটি তৈরি করে।

## ৩ ধরনের Slot এক নজরে

| ধরন | সিনট্যাক্স (চাইল্ডে) | প্যারেন্ট থেকে পাঠানো | কাজ |
|---|---|---|---|
| **Default Slot** | \`<slot>ডিফল্ট লেখা</slot>\` | \`<my-card>আসল লেখা</my-card>\` | মূল অংশের HTML পাঠানো (কিছু না পাঠালে Fallback দেখায়) |
| **Named Slot** | \`<slot name="header"></slot>\` | \`<template #header>...</template>\` | কার্ডের মাথা, বডি ও ফুটারে আলাদা জায়গায় কনটেন্ট বসানো |
| **Scoped Slot** | \`<slot :item="row" :idx="i"></slot>\` | \`<template #default="{ item }">...</template>\` | চাইল্ডের ভেতরের ডেটা প্যারেন্টের টেমপ্লেটে ব্যবহার করা! |

## TryIt: Named + Scoped Slot সহ স্মার্ট কোর্স তালিকা

নিচের \`<course-board>\` কম্পোনেন্টে \`#header\` (Named Slot), ডান পাশে ফুটারে Fallback, এবং প্রতিটি রো-এর জন্য **Scoped Slot (\`#item="{ course, index }"\`)** ব্যবহার করে প্যারেন্ট নিজের মতো ডিজাইন সাজিয়েছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="slotsApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <course-board :items="courses">
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>সেরা Vue মডিউল</strong>
        <span style="font-size:12px;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#14532d;">{{ courses.length }} টি</span>
      </div>
    </template>

    <template #item="{ course, index }">
      <div style="display:flex;justify-content:space-between;">
        <span>{{ index + 1 }}. {{ course.name }}</span>
        <strong style="color:#0284c7;">{{ course.level }}</strong>
      </div>
    </template>
  </course-board>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const courses = ref([
        { name: 'Template Syntax', level: 'Easy' },
        { name: 'Scoped Slots', level: 'Pro' }
      ]);
      return { courses };
    }
  });

  app.component('course-board', {
    props: { items: Array },
    template: \`
      <div style="background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
        <header style="padding:10px 12px;background:#e2e8f0;color:#0f172a;">
          <slot name="header">ডিফল্ট শিরোনাম</slot>
        </header>
        <ul style="list-style:none;margin:0;padding:10px 12px;display:grid;gap:6px;">
          <li v-for="(item, index) in items" :key="index" style="padding:6px 8px;border:1px solid #e2e8f0;border-radius:6px;">
            <slot name="item" :course="item" :index="index"></slot>
          </li>
        </ul>
        <footer style="padding:8px 12px;border-top:1px solid #e2e8f0;font-size:12px;color:#475569;">
          <slot name="footer">DevSchool Vue 3 Track</slot>
        </footer>
      </div>
    \`
  });

  app.mount('#slotsApp');
</script>
\`\`\`

[[tip]]
**\`#header\`** হলো \`v-slot:header\`-এর সংক্ষিপ্ত রূপ! একইভাবে ডিফল্ট স্লট থেকে ডেটা পেতে সরাসরি কম্পোনেন্টে \`v-slot="{ item }"\` বা \`#default="{ item }"\` লেখা যায়।
[[/tip]]

[[warn]]
প্যারেন্টের স্লট টেমপ্লেটের ভেতরের লেখা (যেমন উপরের \`{{ courses.length }}\`) প্যারেন্টের স্কোপ থেকেই ডেটা পায়, চাইল্ডের নয়। চাইল্ডের কোনো ভেরিয়েবল প্যারেন্টে দেখাতে চাইলে অবশ্যই **Scoped Slot** দিয়ে পাস করতে হবে।
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `While **props** pass raw data down, **Slots** let a parent pass entire chunks of HTML or nested components directly into placeholders defined inside a child component—perfect for modals, cards, layouts, and customizable lists.

## Three Slot Patterns

| Pattern | Child Placeholder | Parent Usage | Purpose |
|---|---|---|---|
| **Default + Fallback** | \`<slot>Default text</slot>\` | \`<card-box>Custom</card-box>\` | Main body content (with fallback if omitted) |
| **Named Slots** | \`<slot name="header"></slot>\` | \`<template #header>...</template>\` | Place markup into distinct sections (\`header\`, \`footer\`) |
| **Scoped Slots** | \`<slot name="item" :course="c"></slot>\` | \`<template #item="{ course }">...</template>\` | Expose child loop/internal state back to parent template |

## TryIt: Layout Card Using Named & Scoped Slots

Inspect \`<course-board>\` below: the parent injects custom \`#header\` markup, leaves \`#footer\` to render its fallback text, and formats each list row using the child’s scoped \`#item="{ course, index }"\` props:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="slotsApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <course-board :items="courses">
    <template #header>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>Vue Module Roadmap</strong>
        <span style="font-size:12px;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#14532d;">{{ courses.length }} items</span>
      </div>
    </template>

    <template #item="{ course, index }">
      <div style="display:flex;justify-content:space-between;">
        <span>{{ index + 1 }}. {{ course.name }}</span>
        <strong style="color:#0284c7;">{{ course.level }}</strong>
      </div>
    </template>
  </course-board>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const courses = ref([
        { name: 'Template Syntax', level: 'Easy' },
        { name: 'Scoped Slots', level: 'Pro' }
      ]);
      return { courses };
    }
  });

  app.component('course-board', {
    props: { items: Array },
    template: \`
      <div style="background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
        <header style="padding:10px 12px;background:#e2e8f0;color:#0f172a;">
          <slot name="header">Default Heading</slot>
        </header>
        <ul style="list-style:none;margin:0;padding:10px 12px;display:grid;gap:6px;">
          <li v-for="(item, index) in items" :key="index" style="padding:6px 8px;border:1px solid #e2e8f0;border-radius:6px;">
            <slot name="item" :course="item" :index="index"></slot>
          </li>
        </ul>
        <footer style="padding:8px 12px;border-top:1px solid #e2e8f0;font-size:12px;color:#475569;">
          <slot name="footer">DevSchool Vue 3 Track</slot>
        </footer>
      </div>
    \`
  });

  app.mount('#slotsApp');
</script>
\`\`\`

[[tip]]
**\`#header\`** is shorthand for \`v-slot:header\`. Always place text or fallback components inside \`<slot>Fallback</slot>\` so reusable layouts still look complete when an optional slot is omitted.
[[/tip]]

[[warn]]
Remember **Render Scope**: expressions inside parent slot content only see the **parent’s** variables unless the child explicitly passes data back via a **Scoped Slot** attribute (\`:course="item"\`).
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'চাইল্ড কম্পোনেন্টে `<slot name="footer"></slot>` থাকলে প্যারেন্টে এর জন্য শর্টহ্যান্ড সিনট্যাক্স কোনটি?',
        questionEn: 'Which shorthand targets a child `<slot name="footer"></slot>` inside a parent `<template>`?',
        explanationBn: '`v-slot:footer`-এর সংক্ষিপ্ত ও আধুনিক রূপ হলো `#footer`।',
        explanationEn: '`#footer` is the official shorthand for `v-slot:footer`.',
        options: [
          { textBn: '<template #footer>...</template>', textEn: '<template #footer>...</template>', isCorrect: true },
          { textBn: '<template @footer>...</template>', textEn: '<template @footer>...</template>', isCorrect: false },
          { textBn: '<template :footer>...</template>', textEn: '<template :footer>...</template>', isCorrect: false },
          { textBn: '<template v-model:footer>...</template>', textEn: '<template v-model:footer>...</template>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'চাইল্ড কম্পোনেন্টের ভেতরের কোনো লুপ আইটেম প্যারেন্টের স্লট টেমপ্লেটে পাঠিয়ে কাস্টম রেন্ডার করতে চাইলে কী ব্যবহার করতে হয়?',
        questionEn: 'Which slot feature lets a child pass its internal loop item back up so the parent controls how each item renders?',
        explanationBn: 'Scoped Slot (`<slot :item="row">`) চাইল্ডের অভ্যন্তরীণ ডেটা প্যারেন্টের `#default="{ item }"` বা `#item="{ item }"` টেমপ্লেটে পৌঁছে দেয়।',
        explanationEn: 'Scoped slots pass props (`:item="row"`) from the child `<slot>` up to the parent’s `v-slot="{ item }"` template.',
        options: [
          { textBn: 'Scoped Slot', textEn: 'Scoped Slot', isCorrect: true },
          { textBn: 'Fallback Slot', textEn: 'Fallback Slot', isCorrect: false },
          { textBn: 'onUpdated()', textEn: 'onUpdated()', isCorrect: false },
          { textBn: 'inheritAttrs: false', textEn: 'inheritAttrs: false', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'provide-inject',
    groupKey: 'vue-composition',
    sortOrder: 17,
    titleBn: 'Dependency Injection (provide ও inject)',
    titleEn: 'Vue Provide & Inject (Avoiding Prop Drilling)',
    shortTitleBn: 'Provide ও Inject',
    shortTitleEn: 'Provide & Inject',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটি ৫-তলা অ্যাপার্টমেন্টের ৫ম তলায় পানি লাগবে। প্রতিটি তলার মানুষ বালতি হাতে হাতে নিচ থেকে ওপরে পার করলে (**Prop Drilling**) মাঝখানের সবাই অযথা ঝামেলায় পড়ে! তার চেয়ে ছাদে একটি ট্যাংকি বসিয়ে পাইপ দিয়ে সোজা ৫ম তলার ট্যাপে সংযোগ দেওয়াই বুদ্ধিমানের কাজ।

Vue-তেও কোনো প্যারেন্ট থেকে মাঝের ২-৩ স্তরের কম্পোনেন্ট এড়িয়ে সরাসরি গভীর চাইল্ডে ডেটা বা ফাংশন পাঠাতে **\`provide()\`** এবং **\`inject()\`** ব্যবহার করা হয়!

## \`provide()\` ও \`inject()\` যেভাবে কাজ করে

1. **উপরের কম্পোনেন্ট (Provider):** \`provide('themeCtx', { theme, toggle })\`
2. **মাঝখানের কম্পোনেন্ট:** কোনো \`props\` বা \`emits\` পাস করতেই হবে না!
3. **গভীর চাইল্ড (Injector):** \`const ctx = inject('themeCtx')\`

## TryIt: মাঝের কম্পোনেন্ট ছাড়াই থিম শেয়ারিং (\`provide / inject\`)

নিচে \`Root App\` থিম \`provide\` করেছে; \`<layout-shell>\` কোনো প্রপস নেয় না, অথচ তার ভেতরের \`<deep-badge>\` সরাসরি \`inject('themeKey')\` দিয়ে থিম পড়ছে এবং বদলাচ্ছে!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="piApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 8px;">Root থিম স্টেট: <strong>{{ accent }}</strong></p>
  <layout-shell></layout-shell>
</div>

<script>
  const { createApp, ref, provide, inject, readonly } = Vue;
  const app = createApp({
    setup() {
      const accent = ref('Ocean');
      function switchAccent() {
        accent.value = accent.value === 'Ocean' ? 'Emerald' : 'Ocean';
      }
      provide('accentCtx', {
        accent: readonly(accent),
        switchAccent
      });
      return { accent };
    }
  });

  app.component('layout-shell', {
    template: \`
      <div style="padding:10px;border:1px dashed #94a3b8;border-radius:8px;background:#ffffff;color:#0f172a;">
        <div style="font-size:12px;color:#475569;margin-bottom:6px;">Middle Wrapper (কোনো props নেই)</div>
        <deep-badge></deep-badge>
      </div>
    \`
  });

  app.component('deep-badge', {
    setup() {
      const ctx = inject('accentCtx', { accent: ref('Default'), switchAccent: () => {} });
      return { accent: ctx.accent, switchAccent: ctx.switchAccent };
    },
    template: \`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:6px;background:#e0f2fe;color:#0f172a;">
        <span>Deep Child দেখছে: <strong>{{ accent }}</strong></span>
        <button type="button" @click="switchAccent" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #0284c7;border-radius:6px;cursor:pointer;">
          Switch Theme
        </button>
      </div>
    \`
  });

  app.mount('#piApp');
</script>
\`\`\`

[[tip]]
**\`readonly()\` দিয়ে ডেটা সুরক্ষিত রাখো:** \`provide('key', { state: readonly(state), updateFn })\` পাঠালে চাইল্ড সরাসরি ডেটা বদলাতে পারবে না—কেবল অনুমোদিত \`updateFn()\` দিয়েই পরিবর্তন করতে পারবে!
[[/tip]]

[[warn]]
**\`Symbol()\` কী ব্যবহারের সুবিধা:** ছোট অ্যাপে স্ট্রিং কী (\`'themeCtx'\`) ঠিক আছে, কিন্তু বড় প্রজেক্টে বা প্লাগইন লেখার সময় নামের সংঘাত এড়াতে \`export const ThemeKey = Symbol()\` ব্যবহার করা সবচেয়ে নিরাপদ। আর \`inject(key, defaultValue)\`-এ দ্বিতীয় আর্গুমেন্ট হিসেবে Fallback মান দিলে কোনো প্যারেন্ট \`provide\` না করলেও ক্র্যাশ করে না!
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `Passing props down through four intermediate wrapper components that never even use them—known as **Prop Drilling**—makes code noisy and fragile. **\`provide()\`** and **\`inject()\`** let an ancestor component broadcast reactive state and helper functions straight down to any deeply nested descendant.

## The Dependency Injection Flow

1. **Ancestor (Provider):** \`provide('accentCtx', { accent: readonly(accent), switchAccent })\`
2. **Intermediate Components:** Pass **zero** props or emits!
3. **Deep Descendant (Injector):** \`const ctx = inject('accentCtx', fallback)\`

## TryIt: Deep Theme Injection Without Prop Drilling

Notice that \`<layout-shell>\` declares **zero props**, yet \`<deep-badge>\` nested inside it reads and updates the root’s reactive \`accent\` state directly via \`inject('accentCtx')\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="piApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 8px;">Root Theme State: <strong>{{ accent }}</strong></p>
  <layout-shell></layout-shell>
</div>

<script>
  const { createApp, ref, provide, inject, readonly } = Vue;
  const app = createApp({
    setup() {
      const accent = ref('Ocean');
      function switchAccent() {
        accent.value = accent.value === 'Ocean' ? 'Emerald' : 'Ocean';
      }
      provide('accentCtx', {
        accent: readonly(accent),
        switchAccent
      });
      return { accent };
    }
  });

  app.component('layout-shell', {
    template: \`
      <div style="padding:10px;border:1px dashed #94a3b8;border-radius:8px;background:#ffffff;color:#0f172a;">
        <div style="font-size:12px;color:#475569;margin-bottom:6px;">Middle Wrapper (zero props!)</div>
        <deep-badge></deep-badge>
      </div>
    \`
  });

  app.component('deep-badge', {
    setup() {
      const ctx = inject('accentCtx', { accent: ref('Default'), switchAccent: () => {} });
      return { accent: ctx.accent, switchAccent: ctx.switchAccent };
    },
    template: \`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:6px;background:#e0f2fe;color:#0f172a;">
        <span>Deep Child sees: <strong>{{ accent }}</strong></span>
        <button type="button" @click="switchAccent" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #0284c7;border-radius:6px;cursor:pointer;">
          Switch Theme
        </button>
      </div>
    \`
  });

  app.mount('#piApp');
</script>
\`\`\`

[[tip]]
Wrap provided refs in **\`readonly(state)\`** and expose explicit mutation functions alongside them—that preserves a predictable, debuggable data flow just like props + emits.
[[/tip]]

[[warn]]
Always supply a fallback default to \`inject(key, fallback)\` when writing reusable library components, and prefer \`Symbol()\` keys in large codebases to prevent accidental name collisions.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'মাঝখানের স্তরের কম্পোনেন্টগুলোতে অপ্রয়োজনীয় props পাস না করে (Prop Drilling এড়িয়ে) গভীর চাইল্ডে ডেটা পৌঁছাতে Vue-তে কোন পেয়ার ব্যবহার হয়?',
        questionEn: 'Which Vue pair avoids prop drilling by sharing data directly from an ancestor to deep descendants?',
        explanationBn: '`provide()` ওপরের কম্পোনেন্ট থেকে ডেটা সরবরাহ করে এবং যেকোনো গভীর চাইল্ড `inject()` দিয়ে তা গ্রহণ করে।',
        explanationEn: '`provide()` registers a value in an ancestor and any descendant retrieves it with `inject()`.',
        options: [
          { textBn: 'provide() এবং inject()', textEn: 'provide() and inject()', isCorrect: true },
          { textBn: 'computed() এবং watch()', textEn: 'computed() and watch()', isCorrect: false },
          { textBn: 'defineEmits() এবং v-show', textEn: 'defineEmits() and v-show', isCorrect: false },
          { textBn: 'onMounted() এবং toRefs()', textEn: 'onMounted() and toRefs()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্যারেন্ট থেকে `provide()` করা স্টেট যেন চাইল্ড সরাসরি বদলে না ফেলে, তার জন্য কোন র‍্যাপার ফাংশন ব্যবহার করা নিরাপদ?',
        questionEn: 'Which wrapper prevents injected children from directly mutating provided reactive state?',
        explanationBn: '`readonly(state)` দিয়ে প্রোভাইড করলে চাইল্ড শুধু মান পড়তে পারবে, সরাসরি `.value` বদলাতে গেলে Vue সতর্কবার্তা দেবে।',
        explanationEn: 'Wrapping state with `readonly(state)` enforces that mutations only happen via provider-supplied functions.',
        options: [
          { textBn: 'readonly(state)', textEn: 'readonly(state)', isCorrect: true },
          { textBn: 'reactive(state)', textEn: 'reactive(state)', isCorrect: false },
          { textBn: 'watchEffect(state)', textEn: 'watchEffect(state)', isCorrect: false },
          { textBn: 'inheritAttrs(state)', textEn: 'inheritAttrs(state)', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'composables-reuse',
    groupKey: 'vue-composition',
    sortOrder: 18,
    titleBn: 'Custom Composables (useFetch, useCounter)',
    titleEn: 'Vue Custom Composables (Reusable Logic)',
    shortTitleBn: 'Custom Composables',
    shortTitleEn: 'Custom Composables',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার অ্যাপের ৫টি আলাদা কম্পোনেন্টেই টাইমার, উইন্ডো সাইজ ট্র্যাকিং বা \`fetch()\` লোডিং স্টেট দরকার। প্রতিবার একই \`ref\`, \`onMounted\` ও \`onUnmounted\` কপি-পেস্ট করবে?

একদমই না! Composition API-র সবচেয়ে বড় শক্তি হলো **Composable**—অর্থাৎ \`use...\` নামে শুরু হওয়া সাধারণ JavaScript ফাংশন, যা নিজের ভেতর রিয়েক্টিভ \`ref\`, \`computed\` ও লাইফসাইকেল হুক ব্যবহার করে এবং সেগুলো রিটার্ন করে!

## ভালো Composable লেখার ৩টি সোনালি নিয়ম

1. **নামকরণ:** সবসময় \`use\` দিয়ে শুরু করো (যেমন \`useMouse\`, \`useFetch\`, \`useStorage\`)।
2. **স্বাধীন স্টেট:** ফাংশনটি প্রতিবার কল হলে ভেতরের \`ref()\` নতুন করে তৈরি হবে—তাই দুটি কম্পোনেন্টে আলাদা আলাদা স্টেট থাকবে।
3. **পরিষ্কার করা:** ভেতরে \`addEventListener\` বা টাইমার থাকলে Composable-এর ভেতরেই \`onUnmounted()\` বসিয়ে দাও।

\`\`\`js
// composables/useFetch.js (আসল প্রজেক্ট প্যাটার্ন)
import { ref, onMounted } from 'vue'
export function useFetch(url) {
  const data = ref(null)
  const loading = ref(true)
  onMounted(async () => {
    const res = await fetch(url)
    data.value = await res.json()
    loading.value = false
  })
  return { data, loading }
}
\`\`\`

## TryIt: একই \`useToggleCounter()\` দুটি স্বাধীন কার্ডে ব্যবহার

নিচে \`useToggleCounter(step)\` নামের একটি কাস্টম Composable লেখা হয়েছে—দুটি আলাদা \`<score-panel>\` কম্পোনেন্টই এটি কল করে নিজস্ব রিয়েক্টিভ স্টেট চালাচ্ছে!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="compoApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;display:grid;gap:8px;">
  <score-panel title="টিম এ (Step +2)" :step="2"></score-panel>
  <score-panel title="টিম বি (Step +5)" :step="5"></score-panel>
</div>

<script>
  const { createApp, ref, computed } = Vue;

  // Custom Composable
  function useToggleCounter(step = 1) {
    const count = ref(0);
    const doubled = computed(() => count.value * 2);
    const inc = () => { count.value += step; };
    const reset = () => { count.value = 0; };
    return { count, doubled, inc, reset };
  }

  const app = createApp({});
  app.component('score-panel', {
    props: { title: String, step: Number },
    setup(props) {
      const { count, doubled, inc, reset } = useToggleCounter(props.step);
      return { count, doubled, inc, reset };
    },
    template: \`
      <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <strong>{{ title }}</strong>
          <div style="font-size:13px;">Count: {{ count }} (2× = {{ doubled }})</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" @click="inc" style="padding:4px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+{{ step }}</button>
          <button type="button" @click="reset" style="padding:4px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">0</button>
        </div>
      </div>
    \`
  });

  app.mount('#compoApp');
</script>
\`\`\`

[[warn]]
**Composable কোথায় কল করা যাবে?** \`onMounted()\` বা \`watch()\` যুক্ত কোনো Composable কেবল কম্পোনেন্টের **\`setup()\`** (বা \`<script setup>\`)-এর ভেতর সিঙ্ক্রোনাসভাবে কল করতে হবে—\`setTimeout\` বা বাটন \`@click\` কলব্যাকের ভেতর থেকে নয়!
[[/warn]]

[[tip]]
Composable থেকে রিটার্ন করার সময় সাধারণ \`{ count, inc }\` প্লেইন অবজেক্টের ভেতর \`ref\` রাখাই নিয়ম, যাতে ব্যবহারকারী \`const { count } = useCounter()\` ডিস্ট্রাকচার করলেও রিয়েক্টিভিটি অটুট থাকে!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `A **Composable** is a plain JavaScript function leveraging Vue’s Composition API (\`ref\`, \`computed\`, \`watch\`, \`onMounted\`) to encapsulate and reuse **stateful logic** across unrelated components—replacing the brittle Mixins pattern from Vue 2.

## Best Practices for Clean Composables

1. **Naming Convention:** Prefix names with \`use\` (e.g., \`useFetch\`, \`useStorage\`, \`useWindowSize\`).
2. **Return an Object of Refs:** Returning \`{ count, inc }\` keeps reactivity intact when callers destructure (\`const { count } = useCounter()\`).
3. **Self-Contained Cleanup:** Register \`onUnmounted()\` right inside the composable whenever attaching listeners or timers.

\`\`\`js
// composables/useFetch.js
import { ref, onMounted } from 'vue'
export function useFetch(url) {
  const data = ref(null)
  const loading = ref(true)
  onMounted(async () => {
    const res = await fetch(url)
    data.value = await res.json()
    loading.value = false
  })
  return { data, loading }
}
\`\`\`

## TryIt: Sharing \`useToggleCounter()\` Across Two Cards

Two separate \`<score-panel>\` components call the exact same \`useToggleCounter(step)\` composable below—notice each card receives its own independent \`count\` and \`doubled\` computed state:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="compoApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;display:grid;gap:8px;">
  <score-panel title="Team A (+2)" :step="2"></score-panel>
  <score-panel title="Team B (+5)" :step="5"></score-panel>
</div>

<script>
  const { createApp, ref, computed } = Vue;

  function useToggleCounter(step = 1) {
    const count = ref(0);
    const doubled = computed(() => count.value * 2);
    const inc = () => { count.value += step; };
    const reset = () => { count.value = 0; };
    return { count, doubled, inc, reset };
  }

  const app = createApp({});
  app.component('score-panel', {
    props: { title: String, step: Number },
    setup(props) {
      const { count, doubled, inc, reset } = useToggleCounter(props.step);
      return { count, doubled, inc, reset };
    },
    template: \`
      <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <strong>{{ title }}</strong>
          <div style="font-size:13px;">Count: {{ count }} (2× = {{ doubled }})</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" @click="inc" style="padding:4px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+{{ step }}</button>
          <button type="button" @click="reset" style="padding:4px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">0</button>
        </div>
      </div>
    \`
  });

  app.mount('#compoApp');
</script>
\`\`\`

[[warn]]
**Call Composables Synchronously in \`setup()\`:** Composables that register lifecycle hooks (\`onMounted\`) or watchers must execute synchronously inside \`setup()\` / \`<script setup>\`, never asynchronously after an \`await\` or inside a click handler.
[[/warn]]

[[tip]]
Always return a plain object containing individual \`ref()\` values rather than a single \`reactive()\` object so callers can destructure freely without losing reactivity.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Vue 3 Composable ফাংশন থেকে রিয়েক্টিভ মান রিটার্ন করার সেরা ধরন কোনটি, যাতে `const { x, y } = useMouse()` করলে রিয়েক্টিভিটি না হারায়?',
        questionEn: 'What should a composable return so callers can destructure (`const { x, y } = useMouse()`) without losing reactivity?',
        explanationBn: 'সাধারণ জাভাস্ক্রিপ্ট অবজেক্টের ভেতর আলাদা `ref` রিটার্ন করলে destructure করলেও প্রতিটি মান রিঅ্যাক্টিভ `ref` হিসেবেই থাকে।',
        explanationEn: 'Returning a plain object containing individual `ref()` values keeps destructured variables reactive.',
        options: [
          { textBn: 'আলাদা ref গুলো নিয়ে তৈরি সাধারণ অবজেক্ট { x, y }', textEn: 'A plain object wrapping individual refs { x, y }', isCorrect: true },
          { textBn: 'সরাসরি reactive({ x, y }) (toRefs ছাড়া)', textEn: 'A raw reactive({ x, y }) without toRefs()', isCorrect: false },
          { textBn: 'শুধু স্থির সংখ্যা বা স্ট্রিং', textEn: 'Plain unwrapped numbers', isCorrect: false },
          { textBn: 'HTML টেমপ্লেট স্ট্রিং', textEn: 'An HTML template string', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন জায়গায় লাইফসাইকেল হুকযুক্ত (`onMounted`) একটি Composable কল করা বৈধ?',
        questionEn: 'Where is it valid to invoke a composable that registers `onMounted()`?',
        explanationBn: 'Vue কম্পোনেন্টের সাথে হুক যুক্ত করতে Composable অবশ্যই `setup()` বা `<script setup>`-এর ভেতর সিঙ্ক্রোনাসভাবে কল করতে হবে।',
        explanationEn: 'Lifecycle hooks bind to the active component instance only when called synchronously inside `setup()` or `<script setup>`.',
        options: [
          { textBn: 'কম্পোনেন্টের setup() বা <script setup>-এর ভেতর সিঙ্ক্রোনাসভাবে', textEn: 'Synchronously inside setup() or <script setup>', isCorrect: true },
          { textBn: 'যেকোনো বাটনের @click হ্যান্ডলারের ভেতর', textEn: 'Inside a button @click event handler', isCorrect: false },
          { textBn: 'setTimeout(..., 1000) কলব্যাকের ভেতর', textEn: 'Inside an asynchronous setTimeout callback', isCorrect: false },
          { textBn: 'HTML <style> ট্যাগের ভেতর', textEn: 'Inside a CSS <style> block', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dynamic-teleport-transition',
    groupKey: 'vue-composition',
    sortOrder: 19,
    titleBn: '<component :is>, <Teleport> ও <Transition>',
    titleEn: 'Vue Dynamic Components, Teleport & Transition',
    shortTitleBn: 'Dynamic, Teleport, Transition',
    shortTitleEn: 'Dynamic, Teleport, Transition',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Vue 3 আগে থেকেই তিনটি বিল্ট-ইন পাওয়ার-টুল দিয়ে রাখে যেগুলোর জন্য কোনো এক্সটার্নাল লাইব্রেরি লাগে না:

1. **\`<component :is="activeTab">\`** — একটি ভেরিয়েবলের নাম বদলে ডাইনামিকভাবে যেকোনো কম্পোনেন্ট পাল্টানো (সাথে **\`<KeepAlive>\`** দিলে ট্যাব পাল্টালেও ইনপুটের লেখা হারিয়ে যায় না!)।
2. **\`<Teleport to="body">\`** — কোড লেখা থাকবে চাইল্ড কম্পোনেন্টের ভেতর, কিন্তু মোডাল বা টোস্ট রেন্ডার হবে সরাসরি \`<body>\`-র ভেতর—যাতে প্যারেন্টের \`overflow: hidden\` বা \`z-index\` কখনো মোডাল কেটে না দেয়!
3. **\`<Transition name="fade">\`** — \`v-if\` বা \`v-show\` দিয়ে কোনো বক্স আসা-যাওয়ার সময় মসৃণ অ্যানিমেশন যোগ করা।

## TryIt: \`<KeepAlive>\` ট্যাব সুইচার ও \`<Transition>\` নোটিস

নিচে ট্যাবে কিছু লিখে অন্য ট্যাবে ঘুরে আবার ফিরে এসো—\`<KeepAlive>\` তোমার টাইপ করা লেখা ধরে রাখবে! সাথে **Toggle Banner** চাপলে \`<Transition>\` মসৃণ ফেড অ্যানিমেশন দেখাবে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
  .fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-6px); }
</style>

<div id="builtApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:10px;">
    <button type="button" @click="current = 'tab-notes'" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Notes Tab</button>
    <button type="button" @click="current = 'tab-stats'" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Stats Tab</button>
    <button type="button" @click="showTip = !showTip" style="margin-left:auto;padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Toggle Banner</button>
  </div>

  <transition name="fade">
    <div v-if="showTip" style="padding:8px 10px;margin-bottom:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-size:13px;">
      Transition দিয়ে মসৃণভাবে এলো!
    </div>
  </transition>

  <keep-alive>
    <component :is="current"></component>
  </keep-alive>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const current = ref('tab-notes');
      const showTip = ref(true);
      return { current, showTip };
    }
  });

  app.component('tab-notes', {
    setup() { return { draft: ref('ট্যাব পাল্টালেও এটি থাকবে!') }; },
    template: \`<input v-model="draft" style="width:100%;padding:7px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />\`
  });

  app.component('tab-stats', {
    template: \`<div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;">Active Users: <strong>1,240</strong></div>\`
  });

  app.mount('#builtApp');
</script>
\`\`\`

[[tip]]
**\`<Teleport to="body">\` ব্যবহার:** তোমার কম্পোনেন্টটি যদি কোনো \`overflow: hidden\` বা \`transform\`-যুক্ত কার্ডের ভেতর থাকে, তবে \`<Teleport to="body"><div class="modal">...</div></Teleport>\` দিয়ে মোডালকে পুরো স্ক্রিনের ওপরে ভাসিয়ে দিতে পারবে, অথচ তার ডেটা ও ইভেন্ট আগের কম্পোনেন্টেই থাকবে!
[[/tip]]

[[warn]]
\`<Transition>\`-এর ভেতর সরাসরি \`v-if\` বা \`v-show\` অথবা ডাইনামিক \`<component :is>\` থাকতে হবে এবং ভেতরে একসাথে কেবল একটিই দৃশ্যমান রুট এলিমেন্ট থাকা চাই—নইলে অ্যানিমেশন চলবে না।
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `Vue 3 ships three built-in structural components that eliminate external dependencies for common UI mechanics:

1. **\`<component :is="activeTab">\`** — Dynamically swaps components at runtime. Wrapping it in **\`<KeepAlive>\`** caches component instances in memory so tab state (like typed inputs) survives switching!
2. **\`<Teleport to="body">\`** — Renders modal or tooltip DOM outside clipped \`overflow: hidden\` parent containers while preserving full Vue reactivity and events.
3. **\`<Transition name="fade">\`** — Applies CSS enter/leave classes automatically whenever an element toggles with \`v-if\` or \`v-show\`.

## TryIt: Cached \`<KeepAlive>\` Tabs & Animated \`<Transition>\`

Edit the text inside **Notes Tab**, switch to **Stats Tab**, and switch back—\`<KeepAlive>\` preserves your input! Then toggle the banner to observe the smooth CSS transition:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
  .fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-6px); }
</style>

<div id="builtApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;margin-bottom:10px;">
    <button type="button" @click="current = 'tab-notes'" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Notes Tab</button>
    <button type="button" @click="current = 'tab-stats'" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Stats Tab</button>
    <button type="button" @click="showTip = !showTip" style="margin-left:auto;padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Toggle Banner</button>
  </div>

  <transition name="fade">
    <div v-if="showTip" style="padding:8px 10px;margin-bottom:8px;border-radius:6px;background:#dcfce7;color:#14532d;font-size:13px;">
      Smoothly animated with Transition!
    </div>
  </transition>

  <keep-alive>
    <component :is="current"></component>
  </keep-alive>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const current = ref('tab-notes');
      const showTip = ref(true);
      return { current, showTip };
    }
  });

  app.component('tab-notes', {
    setup() { return { draft: ref('Preserved across tab switches!') }; },
    template: \`<input v-model="draft" style="width:100%;padding:7px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />\`
  });

  app.component('tab-stats', {
    template: \`<div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;">Active Users: <strong>1,240</strong></div>\`
  });

  app.mount('#builtApp');
</script>
\`\`\`

[[tip]]
Use \`<Teleport to="body">\` for modals, confirmation dialogs, and dropdowns so CSS \`overflow: hidden\` or stacking contexts inside deep child cards never clip overlays.
[[/tip]]

[[warn]]
Inside \`<Transition>\`, render only a single element or component toggled via \`v-if\`, \`v-show\`, or \`<component :is>\`—wrap multiple sibling nodes if you need to transition them as a group or use \`<TransitionGroup>\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ট্যাব বা ডাইনামিক `<component :is="tab">` পাল্টানোর সময় আগের ট্যাবের ফর্ম ইনপুট ও স্টেট ধরে রাখতে কোন বিল্ট-ইন ট্যাগ দিয়ে র‍্যাপ করতে হয়?',
        questionEn: 'Which built-in Vue wrapper preserves cached state inside `<component :is="tab">` when switching tabs?',
        explanationBn: '`<KeepAlive>` অদৃশ্য হওয়া কম্পোনেন্টকে ডিলিট না করে মেমোরিতে ক্যাশ করে রাখে, ফলে ফিরে এলে আগের স্টেট অক্ষুণ্ণ থাকে।',
        explanationEn: '`<KeepAlive>` caches inactive component instances in memory instead of unmounting them.',
        options: [
          { textBn: '<KeepAlive>', textEn: '<KeepAlive>', isCorrect: true },
          { textBn: '<Teleport>', textEn: '<Teleport>', isCorrect: false },
          { textBn: '<Transition>', textEn: '<Transition>', isCorrect: false },
          { textBn: '<SlotCache>', textEn: '<SlotCache>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্যারেন্ট কার্ডে `overflow: hidden` থাকলেও একটি মোডাল বা ডায়ালগকে সরাসরি `<body>`-র ভেতরে রেন্ডার করতে কোনটি ব্যবহৃত হয়?',
        questionEn: 'Which built-in component moves a modal’s rendered DOM directly into `<body>` to escape a parent’s `overflow: hidden`?',
        explanationBn: '`<Teleport to="body">` লজিক আগের কম্পোনেন্টে রেখেই কেবল HTML DOM-কে `<body>`-তে স্থানান্তর করে।',
        explanationEn: '`<Teleport to="body">` teleports rendered DOM nodes to `<body>` while keeping state tied to the parent.',
        options: [
          { textBn: '<Teleport to="body">', textEn: '<Teleport to="body">', isCorrect: true },
          { textBn: '<component :is="body">', textEn: '<component :is="body">', isCorrect: false },
          { textBn: '<KeepAlive to="body">', textEn: '<KeepAlive to="body">', isCorrect: false },
          { textBn: '<Transition to="body">', textEn: '<Transition to="body">', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'vue-router-basics',
    groupKey: 'vue-composition',
    sortOrder: 20,
    titleBn: 'Vue Router বেসিকস, Params ও Navigation',
    titleEn: 'Vue Router Basics, Params & Navigation',
    shortTitleBn: 'Vue Router ও Params',
    shortTitleEn: 'Vue Router Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি পূর্ণাঙ্গ ওয়েব অ্যাপে শুধু এক পাতা নয়—\`/\` (হোম), \`/courses\`, বা \`/users/42\`-এর মতো আলাদা আলাদা URL থাকে, কিন্তু প্রতিবার ব্রাউজার পুরো পেজ রিলোড না করেই মুহূর্তে স্ক্রিন বদলায় (**SPA Navigation**)!

Vue-র অফিশিয়াল রাউটার লাইব্রেরি **\`vue-router\`** ঠিক এটাই করে।

## রাউটার সেটআপের ৪টি মূল অংশ

1. **\`createRouter\`** — রুট অ্যারে (\`[{ path: '/', component: Home }, { path: '/course/:id', component: Detail }]\`) এবং হিস্ট্রি মোড (\`createWebHistory()\`) কনফিগার করে।
2. **\`<RouterLink to="/course/2">\`** — সাধারণ \`<a>\` ট্যাগের বদলে ব্যবহৃত হয়, যাতে পেজ রিলোড না হয়।
3. **\`<RouterView>\`** — বর্তমান URL-এর সাথে মিলে যাওয়া কম্পোনেন্ট এখানে রেন্ডার হয়।
4. **\`useRoute()\` ও \`useRouter()\`** — \`route.params.id\` দিয়ে URL-এর ডাইনামিক আইডি পড়া এবং \`router.push('/home')\` দিয়ে কোড থেকে পেজ বদলানো।

## TryIt: লাইভ SPA রাউটিং ও ডাইনামিক \`:id\` প্যারামস

নিচের স্যান্ডবক্সে \`VueRouter\` (ইন-মেমরি হিস্ট্রি সহ) চালু করা আছে—\`<router-link>\` ও **Go Home (Code)** বাটনে ক্লিক করে রিলোড ছাড়াই পেজ ও URL প্যারামিটার বদলাতে দেখো!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>

<div id="routerApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <nav style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
    <router-link to="/" style="padding:4px 8px;background:#ffffff;color:#0284c7;border:1px solid #94a3b8;border-radius:6px;text-decoration:none;">Home</router-link>
    <router-link to="/track/vue-3" style="padding:4px 8px;background:#ffffff;color:#0284c7;border:1px solid #94a3b8;border-radius:6px;text-decoration:none;">Track: vue-3</router-link>
    <router-link to="/track/pinia" style="padding:4px 8px;background:#ffffff;color:#0284c7;border:1px solid #94a3b8;border-radius:6px;text-decoration:none;">Track: pinia</router-link>
  </nav>
  <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
    <router-view></router-view>
  </div>
</div>

<script>
  const { createApp } = Vue;
  const { createRouter, createMemoryHistory, useRoute, useRouter } = VueRouter;

  const HomeView = {
    template: '<p style="margin:0;">হোম পেজে স্বাগতম! ওপরের যেকোনো ট্র্যাক লিংকে ক্লিক করো।</p>'
  };

  const TrackView = {
    setup() {
      const route = useRoute();
      const router = useRouter();
      return { route, goHome: () => router.push('/') };
    },
    template: \`
      <div>
        <p style="margin:0 0 8px;">নির্বাচিত ট্র্যাক ID: <strong style="color:#16a34a;">{{ route.params.id }}</strong></p>
        <button type="button" @click="goHome" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
          router.push('/') দিয়ে ফিরে যাও
        </button>
      </div>
    \`
  };

  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: HomeView },
      { path: '/track/:id', component: TrackView }
    ]
  });

  createApp({}).use(router).mount('#routerApp');
</script>
\`\`\`

[[tip]]
**Navigation Guard (\`beforeEach\`):** কোনো পেজে ঢোকার আগে ইউজার লগইন করা আছে কি না যাচাই করতে \`router.beforeEach((to) => { if (to.meta.requiresAuth && !isLoggedIn) return '/login'; })\` ব্যবহার করা হয়!
[[/tip]]

[[warn]]
অনেকেই \`useRoute()\` এবং \`useRouter()\` গুলিয়ে ফেলেন! মনে রাখবে: **\`useRoute()\`** বর্তমান URL-এর তথ্য (যেমন \`params\`, \`query\`) পড়ার জন্য, আর **\`useRouter()\`** প্রোগ্রাম্যাটিক নেভিগেশন (\`router.push()\`, \`router.back()\`) করার জন্য।
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `Real applications organize views across multiple routes (\`/\`, \`/courses\`, \`/track/:id\`) without triggering full-page browser reloads. **\`vue-router\`** maps URL paths to Vue components smoothly while supporting dynamic parameters, programmatic navigation, and route guards.

## Four Core Router Building Blocks

1. **\`createRouter()\`** — Registers route definitions and history mode (\`createWebHistory()\` for production SPAs).
2. **\`<RouterLink to="...">\`** — Intercepts clicks cleanly without reloading the browser document.
3. **\`<RouterView>\`** — Placeholder rendering whichever component matches the active URL.
4. **\`useRoute()\` vs \`useRouter()\`** — Read current \`route.params\` / \`route.query\` vs navigate via \`router.push()\`.

## TryIt: Interactive SPA Routing with Dynamic Params

Click the \`<router-link>\` tabs and the programmatic **Back via router.push('/')** button below—notice instant URL & parameter updates powered by \`vue-router\` inside memory history:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>

<div id="routerApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <nav style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
    <router-link to="/" style="padding:4px 8px;background:#ffffff;color:#0284c7;border:1px solid #94a3b8;border-radius:6px;text-decoration:none;">Home</router-link>
    <router-link to="/track/vue-3" style="padding:4px 8px;background:#ffffff;color:#0284c7;border:1px solid #94a3b8;border-radius:6px;text-decoration:none;">Track: vue-3</router-link>
    <router-link to="/track/pinia" style="padding:4px 8px;background:#ffffff;color:#0284c7;border:1px solid #94a3b8;border-radius:6px;text-decoration:none;">Track: pinia</router-link>
  </nav>
  <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
    <router-view></router-view>
  </div>
</div>

<script>
  const { createApp } = Vue;
  const { createRouter, createMemoryHistory, useRoute, useRouter } = VueRouter;

  const HomeView = {
    template: '<p style="margin:0;">Welcome Home! Click any track link above to inspect dynamic params.</p>'
  };

  const TrackView = {
    setup() {
      const route = useRoute();
      const router = useRouter();
      return { route, goHome: () => router.push('/') };
    },
    template: \`
      <div>
        <p style="margin:0 0 8px;">Active Route Param ID: <strong style="color:#16a34a;">{{ route.params.id }}</strong></p>
        <button type="button" @click="goHome" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
          Back via router.push('/')
        </button>
      </div>
    \`
  };

  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: HomeView },
      { path: '/track/:id', component: TrackView }
    ]
  });

  createApp({}).use(router).mount('#routerApp');
</script>
\`\`\`

[[tip]]
Protect private routes with a global navigation guard: \`router.beforeEach((to) => { if (to.meta.requiresAuth && !loggedIn) return '/login'; })\`.
[[/tip]]

[[warn]]
Never confuse **\`useRoute()\`** and **\`useRouter()\`**: call \`useRoute()\` to inspect the active URL (\`params\`, \`query\`, \`path\`), and \`useRouter()\` when navigating programmatically (\`router.push()\`, \`router.replace()\`).
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`/users/:id` রুটে বর্তমান URL থেকে ডাইনামিক `id` মানটি পড়তে Vue Router-এর কোন ফাংশন ব্যবহার করতে হয়?',
        questionEn: 'Which composable lets a component read the dynamic `id` parameter from a `/users/:id` route?',
        explanationBn: '`useRoute().params.id` বর্তমান সক্রিয় রুটের ডাইনামিক প্যারামিটার দেয়; আর `useRouter()` ব্যবহৃত হয় `push()` দিয়ে নেভিগেট করতে।',
        explanationEn: '`useRoute()` returns the current route location object containing `route.params.id`.',
        options: [
          { textBn: 'useRoute().params.id', textEn: 'useRoute().params.id', isCorrect: true },
          { textBn: 'useRouter().params.id', textEn: 'useRouter().params.id', isCorrect: false },
          { textBn: 'inject("params")', textEn: 'inject("params")', isCorrect: false },
          { textBn: 'onMounted().id', textEn: 'onMounted().id', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পেজ রিলোড না করেই ইউজারকে `/dashboard`-এ পাঠাতে কোনটি ব্যবহার করা হয়?',
        questionEn: 'How do you navigate programmatically to `/dashboard` without reloading the browser tab?',
        explanationBn: '`useRouter()` থেকে `router` নিয়ে `router.push("/dashboard")` কল করলে SPA নেভিগেশন সম্পন্ন হয়।',
        explanationEn: 'Call `router.push("/dashboard")` on the instance returned by `useRouter()`.',
        options: [
          { textBn: 'router.push("/dashboard")', textEn: 'router.push("/dashboard")', isCorrect: true },
          { textBn: 'window.location.reload()', textEn: 'window.location.reload()', isCorrect: false },
          { textBn: 'route.push("/dashboard")', textEn: 'route.push("/dashboard")', isCorrect: false },
          { textBn: 'emit("router", "/dashboard")', textEn: 'emit("router", "/dashboard")', isCorrect: false },
        ],
      },
    ],
  },
]
