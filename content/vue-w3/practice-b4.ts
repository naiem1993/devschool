import type { VuePracticeDef } from './types'

export const VUE_PRACTICE_B4: Record<string, VuePracticeDef> = {
  'slots-named-scoped': {
    shortTitleBn: 'Slots ও Scoped Slots',
    shortTitleEn: 'Slots & Scoped Slots',
    exercise: {
      promptBn: '`<alert-card>` কম্পোনেন্টের ভেতর `#title` নেমড স্লট ও ডিফল্ট `<slot>` বসাও যাতে প্যারেন্ট থেকে পাঠানো লেখা দুটো দেখায়।',
      promptEn: 'Add `<slot name="title">` and default `<slot>` inside `<alert-card>` so both parent sections render.',
      vueExample: `<slot name="title"></slot><slot></slot>`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exSlots">
  <alert-card>
    <template #title><strong>Notice</strong></template>
    <p>Batch 4 slots drill is ready!</p>
  </alert-card>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('alert-card', {
    template: \`<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;"><!-- এখানে slot দুটো বসাও --></div>\`
  });
  app.mount('#exSlots');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exSlots">
  <alert-card>
    <template #title><strong>Notice</strong></template>
    <p style="margin:6px 0 0;">Batch 4 slots drill is ready!</p>
  </alert-card>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('alert-card', {
    template: \`<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;"><slot name="title"></slot><slot></slot></div>\`
  });
  app.mount('#exSlots');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'প্যারেন্ট কম্পোনেন্ট যদি কোনো `<slot>`-এ কোনো কনটেন্ট না পাঠায়, তবে ভেতরের কোন লেখাটি দেখা যাবে?',
          questionEn: 'What renders when a parent omits content for `<slot>No items found</slot>`?',
          explanationBn: '`<slot>` ট্যাগের ভেতরে লেখা কনটেন্টটি Fallback হিসেবে কাজ করে এবং প্যারেন্ট কিছু না পাঠালে সেটি প্রদর্শিত হয়।',
          explanationEn: 'Content placed inside `<slot>...</slot>` acts as fallback markup when the parent passes nothing.',
          options: [
            { textBn: 'No items found (স্লটের ভেতরের Fallback লেখা)', textEn: 'No items found (the fallback inside <slot>)', isCorrect: true },
            { textBn: 'সম্পূর্ণ কম্পোনেন্টটি গায়েব হয়ে যায়', textEn: 'The whole component fails to render', isCorrect: false },
            { textBn: 'undefined লেখা প্রিন্ট হয়', textEn: 'Literal text "undefined"', isCorrect: false },
            { textBn: 'Vue এরর দেখায়', textEn: 'A fatal runtime error occurs', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `<rank-list>` কম্পোনেন্ট বানাও যা প্রতিটি আইটেমের জন্য `:item` ও `:rank` স্কোপড স্লট (`#row`) পাঠাবে।',
      briefEn: 'Build a `<rank-list>` component exposing scoped props `:item` and `:rank` on a `#row` slot.',
      tasksBn: [
        'চাইল্ডে `<slot name="row" :item="entry" :rank="idx + 1"></slot>` ব্যবহার করো।',
        'প্যারেন্টে `<template #row="{ item, rank }">` দিয়ে `#1 — Vue 3` আকারে দেখাও।',
      ],
      tasksEn: [
        'Render `<slot name="row" :item="entry" :rank="idx + 1"></slot>` inside the `v-for` loop.',
        'Format each row in the parent via `<template #row="{ item, rank }">`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chScoped" style="max-width:340px;">
  <rank-list :entries="['Vue 3', 'TypeScript', 'Pinia']">
    <!-- এখানে #row scoped slot লিখো -->
  </rank-list>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chScoped" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <rank-list :entries="['Vue 3', 'TypeScript', 'Pinia']">
    <template #row="{ item, rank }">
      <div style="padding:4px 0;"><strong>#{{ rank }}</strong> — {{ item }}</div>
    </template>
  </rank-list>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('rank-list', {
    props: { entries: Array },
    template: \`
      <div>
        <div v-for="(entry, idx) in entries" :key="idx">
          <slot name="row" :item="entry" :rank="idx + 1"></slot>
        </div>
      </div>
    \`
  });
  app.mount('#chScoped');
</script>`,
      hintBn: 'চাইল্ডে `<slot name="row" :item="entry" :rank="idx + 1"></slot>` দিয়ে ডেটা পাঠাও।',
      hintEn: 'Bind `:item` and `:rank` directly onto `<slot name="row" ...>`.',
    },
  },
  'provide-inject': {
    shortTitleBn: 'Provide ও Inject',
    shortTitleEn: 'Provide & Inject',
    exercise: {
      promptBn: 'চাইল্ড `<app-footer>` কম্পোনেন্টে `inject("brandName", "Default")` কল করে প্রোভাইড করা `brand` দেখাও।',
      promptEn: 'Call `inject("brandName", "Default")` inside `<app-footer>` so it displays the provided brand.',
      vueExample: `const brand = inject('brandName', 'Default');`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exPI">
  <app-footer></app-footer>
</div>
<script>
  const { createApp, ref, provide, inject } = Vue;
  const app = createApp({
    setup() {
      provide('brandName', ref('DevSchool BD'));
    }
  });
  app.component('app-footer', {
    setup() {
      const brand = ref('Not injected yet'); // <- এখানে inject('brandName') ব্যবহার করো
      return { brand };
    },
    template: \`<p>Powered by: <strong>{{ brand }}</strong></p>\`
  });
  app.mount('#exPI');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exPI" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <app-footer></app-footer>
</div>
<script>
  const { createApp, ref, provide, inject } = Vue;
  const app = createApp({
    setup() {
      provide('brandName', ref('DevSchool BD'));
    }
  });
  app.component('app-footer', {
    setup() {
      const brand = inject('brandName', ref('Default'));
      return { brand };
    },
    template: \`<p style="margin:0;">Powered by: <strong>{{ brand }}</strong></p>\`
  });
  app.mount('#exPI');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো চাইল্ডে `inject("userKey", null)` লিখলে `null` দ্বিতীয় আর্গুমেন্টটির কাজ কী?',
          questionEn: 'What role does the second argument `null` play in `inject("userKey", null)`?',
          explanationBn: 'যদি কোনো পূর্বপুরুষ কম্পোনেন্ট `"userKey"` provide না করে থাকে, তবে `inject()` ত্রুটি না দিয়ে এই ডিফল্ট মানটি রিটার্ন করে।',
          explanationEn: 'The second argument provides a fallback default value if no ancestor called `provide("userKey", ...)`.',
          options: [
            { textBn: 'Provide না থাকলে এটি ডিফল্ট Fallback মান হিসেবে কাজ করে', textEn: 'Fallback value used when no ancestor provided that key', isCorrect: true },
            { textBn: 'ইনজেক্ট করা ডেটা মুছে দেয়', textEn: 'Deletes the provided key from memory', isCorrect: false },
            { textBn: 'মানটিকে স্ট্রিং থেকে সংখ্যা বানায়', textEn: 'Casts the value into a number', isCorrect: false },
            { textBn: 'প্রতি ১ সেকেন্ড পরপর রিফ্রেশ করে', textEn: 'Polls the parent every second', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি রুটের `language` (`"BN"` / `"EN"`) `provide("langCtx", ...)` করে মাঝখানের `<page-box>` এড়িয়ে ভেতরের `<greeting-text>` চাইল্ড থেকে টগল করো।',
      briefEn: 'Provide `{ lang: readonly(lang), toggleLang }` from root and consume it inside `<greeting-text>` nested under `<page-box>`.',
      tasksBn: [
        'রুটে `readonly(lang)` ও `toggleLang` প্রোভাইড করো।',
        '`<page-box>` কোনো props না নিয়েই `<greeting-text>` দেখাবে এবং বাটনে ভাষা বদলাবে।',
      ],
      tasksEn: [
        'Provide `{ lang: readonly(lang), toggleLang }` from the root app.',
        'Render `<greeting-text>` inside prop-less `<page-box>` and toggle `"BN"` / `"EN"`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chLang" style="max-width:340px;">
  <page-box></page-box>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chLang" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <page-box></page-box>
</div>
<script>
  const { createApp, ref, provide, inject, readonly } = Vue;
  const app = createApp({
    setup() {
      const lang = ref('BN');
      const toggleLang = () => { lang.value = lang.value === 'BN' ? 'EN' : 'BN'; };
      provide('langCtx', { lang: readonly(lang), toggleLang });
    }
  });
  app.component('page-box', {
    template: \`<greeting-text></greeting-text>\`
  });
  app.component('greeting-text', {
    setup() {
      return inject('langCtx');
    },
    template: \`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span>{{ lang === 'BN' ? 'স্বাগতম!' : 'Welcome!' }} ({{ lang }})</span>
        <button type="button" @click="toggleLang" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Toggle</button>
      </div>
    \`
  });
  app.mount('#chLang');
</script>`,
      hintBn: 'চাইল্ডের `setup()` থেকে `return inject("langCtx");` করলেই `lang` ও `toggleLang` দুটোই টেমপ্লেটে চলে আসবে।',
      hintEn: 'Returning `inject("langCtx")` directly from `setup()` exposes both `lang` and `toggleLang`.',
    },
  },
  'composables-reuse': {
    shortTitleBn: 'Custom Composables',
    shortTitleEn: 'Custom Composables',
    exercise: {
      promptBn: '`useToggle(initial)` নামের Composable সম্পূর্ণ করো যাতে `{ state, toggle }` রিটার্ন করে এবং বাটনে ক্লিকে ON/OFF বদলায়।',
      promptEn: 'Complete the `useToggle(initial)` composable returning `{ state, toggle }` so clicking toggles ON/OFF.',
      vueExample: `function useToggle(init = false) { const state = ref(init); return { state, toggle: () => { state.value = !state.value; } }; }`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exCompo">
  <button type="button" @click="toggle">Status: {{ state ? 'ON' : 'OFF' }}</button>
</div>
<script>
  const { createApp, ref } = Vue;
  function useToggle(initial = false) {
    const state = ref(initial);
    // toggle ফাংশন লিখো ও { state, toggle } রিটার্ন করো
    return { state, toggle: () => {} };
  }
  createApp({
    setup() {
      return useToggle(false);
    }
  }).mount('#exCompo');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exCompo" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" @click="toggle" style="padding:6px 12px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
    Status: <strong>{{ state ? 'ON' : 'OFF' }}</strong>
  </button>
</div>
<script>
  const { createApp, ref } = Vue;
  function useToggle(initial = false) {
    const state = ref(initial);
    function toggle() {
      state.value = !state.value;
    }
    return { state, toggle };
  }
  createApp({
    setup() {
      return useToggle(false);
    }
  }).mount('#exCompo');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Vue 3 ডকুমেন্টেশন অনুযায়ী কাস্টম Composable ফাংশনের নাম কোন শব্দ দিয়ে শুরু করা প্রচলিত নিয়ম?',
          questionEn: 'What prefix does Vue 3 recommend for naming custom composable functions?',
          explanationBn: 'সম্মত নিয়ম অনুযায়ী সব Composable `use` দিয়ে শুরু হয়, যেমন `useFetch`, `useToggle`, `useAuth`।',
          explanationEn: 'By convention, composable function names start with `use`, such as `useFetch` or `useCounter`.',
          options: [
            { textBn: 'use (যেমন useFetch)', textEn: 'use (e.g., useFetch)', isCorrect: true },
            { textBn: 'mixin (যেমন mixinFetch)', textEn: 'mixin (e.g., mixinFetch)', isCorrect: false },
            { textBn: 'hook (যেমন hookFetch)', textEn: 'hook (e.g., hookFetch)', isCorrect: false },
            { textBn: 'vue (যেমন vueFetch)', textEn: 'vue (e.g., vueFetch)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `useTimer()` Composable তৈরি করো যা `seconds` রিফ ও `onMounted` / `onUnmounted` দিয়ে অটো ক্লিনআপ করবে।',
      briefEn: 'Create a `useTimer()` composable returning `seconds` and managing `setInterval` inside `onMounted` / `onUnmounted`.',
      tasksBn: [
        '`useTimer()`-এর ভেতর `onMounted`-এ প্রতি সেকেন্ডে `seconds.value++` চালাও।',
        '`onUnmounted`-এ `clearInterval` বসিয়ে ক্লিনআপ নিশ্চিত করো।',
      ],
      tasksEn: [
        'Start `setInterval` inside `onMounted` inside `useTimer()`.',
        'Clean up the interval inside `onUnmounted` inside `useTimer()`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTimer" style="max-width:340px;">
  <p>Elapsed: {{ seconds }}s</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTimer" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <p style="margin:0;">Elapsed: <strong>{{ seconds }}s</strong></p>
</div>
<script>
  const { createApp, ref, onMounted, onUnmounted } = Vue;
  function useTimer() {
    const seconds = ref(0);
    let id = null;
    onMounted(() => {
      id = setInterval(() => { seconds.value += 1; }, 1000);
    });
    onUnmounted(() => {
      if (id) clearInterval(id);
    });
    return { seconds };
  }
  createApp({
    setup() {
      return useTimer();
    }
  }).mount('#chTimer');
</script>`,
      hintBn: 'Composable নিজেই `onMounted()` ও `onUnmounted()` রেজিস্টার করতে পারে যদি তাকে সরাসরি `setup()` থেকে কল করা হয়।',
      hintEn: 'Lifecycle hooks inside `useTimer()` automatically bind to the calling component.',
    },
  },
  'dynamic-teleport-transition': {
    shortTitleBn: 'Dynamic, Teleport, Transition',
    shortTitleEn: 'Dynamic, Teleport, Transition',
    exercise: {
      promptBn: '`<keep-alive>`-এর ভেতর `<component :is="view"></component>` বসাও যাতে `A` ও `B` ট্যাবের মধ্যে ইনপুট স্টেট সংরক্ষিত থাকে।',
      promptEn: 'Wrap `<component :is="view"></component>` inside `<keep-alive>` so switching tabs preserves state.',
      vueExample: `<keep-alive><component :is="view"></component></keep-alive>`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exDyn">
  <button type="button" @click="view = 'box-a'">Tab A</button>
  <button type="button" @click="view = 'box-b'">Tab B</button>
  <component :is="view"></component>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({ setup() { return { view: ref('box-a') }; } });
  app.component('box-a', { setup() { return { txt: ref('Keep me!') }; }, template: '<input v-model="txt" />' });
  app.component('box-b', { template: '<p>Tab B Content</p>' });
  app.mount('#exDyn');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exDyn" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" @click="view = 'box-a'" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Tab A</button>
    <button type="button" @click="view = 'box-b'" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Tab B</button>
  </div>
  <keep-alive>
    <component :is="view"></component>
  </keep-alive>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({ setup() { return { view: ref('box-a') }; } });
  app.component('box-a', { setup() { return { txt: ref('Keep me!') }; }, template: '<input v-model="txt" style="padding:6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />' });
  app.component('box-b', { template: '<p style="margin:0;">Tab B Content</p>' });
  app.mount('#exDyn');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন CSS ক্লাস দুটি `<Transition name="slide">` দিয়ে কোনো এলিমেন্ট প্রবেশ (`enter`) হওয়ার ঠিক শুরু ও শেষে যুক্ত হয়?',
          questionEn: 'For `<Transition name="slide">`, which class sets the initial enter state before transitioning into view?',
          explanationBn: '`.slide-enter-from` প্রবেশের শুরুতে (`opacity: 0`) আর `.slide-enter-active` ট্রানজিশনের সময়কাল নিয়ন্ত্রণ করে।',
          explanationEn: '`.slide-enter-from` defines the starting state before the enter transition begins.',
          options: [
            { textBn: '.slide-enter-from ও .slide-enter-active', textEn: '.slide-enter-from and .slide-enter-active', isCorrect: true },
            { textBn: '.slide-start ও .slide-end', textEn: '.slide-start and .slide-end', isCorrect: false },
            { textBn: '.slide-show ও .slide-hide', textEn: '.slide-show and .slide-hide', isCorrect: false },
            { textBn: '.enter-slide-only', textEn: '.enter-slide-only', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: '`<Teleport to="body">` দিয়ে একটি পপআপ ব্যানার তৈরি করো যা মূল কার্ডের `overflow: hidden` সীমানা পেরিয়ে স্ক্রিনে দেখাবে।',
      briefEn: 'Use `<Teleport to="body">` so a notification card renders outside a narrow `overflow: hidden` parent box.',
      tasksBn: [
        'বাটন ক্লিকে `open = true/false` টগল করো।',
        '`<teleport to="body">` দিয়ে `v-if="open"` মোডাল দেখাও।',
      ],
      tasksEn: [
        'Toggle `open` boolean on button click.',
        'Wrap the modal `<div>` with `<teleport to="body">` and `v-if="open"`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTele" style="width:220px;overflow:hidden;border:1px solid #cbd5e1;padding:10px;">
  <button type="button" @click="open = !open">Toggle Modal</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTele" style="width:220px;overflow:hidden;border:1px solid #cbd5e1;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" @click="open = !open" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Toggle Modal</button>
  <teleport to="body">
    <div v-if="open" style="position:fixed;bottom:16px;right:16px;padding:12px 16px;background:#0f172a;color:#ffffff;border-radius:8px;box-shadow:0 8px 20px rgba(0,0,0,0.2);">
      Teleported cleanly to body!
      <button type="button" @click="open = false" style="margin-left:10px;padding:2px 8px;background:#ffffff;color:#0f172a;border:none;border-radius:4px;cursor:pointer;">Close</button>
    </div>
  </teleport>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() { return { open: ref(false) }; }
  }).mount('#chTele');
</script>`,
      hintBn: '`<teleport to="body">` সরাসরি `<body>`-তে এলিমেন্ট বসায় বলে মূল কার্ডের `overflow: hidden` আর বাধা দেয় না।',
      hintEn: 'Putting `<teleport to="body">` around the overlay renders it outside the parent box.',
    },
  },
  'vue-router-basics': {
    shortTitleBn: 'Vue Router ও Params',
    shortTitleEn: 'Vue Router Basics',
    exercise: {
      promptBn: '`/lesson/:topic` রুট যোগ করো এবং `<router-link to="/lesson/slots">` দিয়ে `route.params.topic` স্ক্রিনে দেখাও।',
      promptEn: 'Add the `/lesson/:topic` route and render `route.params.topic` when clicking the link.',
      vueExample: `{ path: '/lesson/:topic', component: LessonPage }`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>
<div id="exRouter">
  <router-link to="/">Home</router-link> |
  <router-link to="/lesson/slots">Slots</router-link>
  <router-view></router-view>
</div>
<script>
  const { createApp } = Vue;
  const { createRouter, createMemoryHistory, useRoute } = VueRouter;
  const Home = { template: '<p>Home View</p>' };
  const Lesson = {
    setup() { return { route: useRoute() }; },
    template: '<p>Topic: <!-- route.params.topic দেখাও --></p>'
  };
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: Home }]
  });
  createApp({}).use(router).mount('#exRouter');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>
<div id="exRouter" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <div style="display:flex;gap:10px;margin-bottom:8px;">
    <router-link to="/">Home</router-link>
    <router-link to="/lesson/slots">Slots</router-link>
  </div>
  <router-view></router-view>
</div>
<script>
  const { createApp } = Vue;
  const { createRouter, createMemoryHistory, useRoute } = VueRouter;
  const Home = { template: '<p style="margin:0;">Home View</p>' };
  const Lesson = {
    setup() { return { route: useRoute() }; },
    template: '<p style="margin:0;">Topic: <strong>{{ route.params.topic }}</strong></p>'
  };
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Home },
      { path: '/lesson/:topic', component: Lesson }
    ]
  });
  createApp({}).use(router).mount('#exRouter');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্রাউজার পেজ রিলোড ছাড়া নেভিগেশন লিংক বানাতে Vue Router-এর কোন কম্পোনেন্ট ব্যবহার করা হয়?',
          questionEn: 'Which component creates SPA navigation links without causing full-page reloads?',
          explanationBn: '`<RouterLink to="...">` ক্লিক ইন্টারসেপ্ট করে `<RouterView>`-তে নতুন কম্পোনেন্ট রেন্ডার করে।',
          explanationEn: '`<RouterLink>` swaps the active route inside `<RouterView>` without reloading the page.',
          options: [
            { textBn: '<RouterLink to="...">', textEn: '<RouterLink to="...">', isCorrect: true },
            { textBn: '<a reload="...">', textEn: '<a reload="...">', isCorrect: false },
            { textBn: '<RouterPush>', textEn: '<RouterPush>', isCorrect: false },
            { textBn: '<Teleport>', textEn: '<Teleport>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ২-পেজ মিনি রাউটার অ্যাপ বানাও যেখানে `/profile/:name` রুটে `useRouter().push("/")` বাটন দিয়ে হোমে ফেরা যাবে।',
      briefEn: 'Build a two-route SPA where `/profile/:name` displays `route.params.name` and returns home via `router.push("/")`.',
      tasksBn: [
        '`/` এবং `/profile/:name` দুটি রুট তৈরি করো।',
        'প্রোফাইল পেজে বাটন ক্লিকে `router.push("/")` দিয়ে হোমে ফিরে আসো।',
      ],
      tasksEn: [
        'Register `/` and `/profile/:name` routes with `createMemoryHistory()`.',
        'Display `route.params.name` and navigate back home with `router.push("/")`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>
<div id="chRouter" style="max-width:340px;">
  <router-link to="/">Home</router-link> |
  <router-link to="/profile/Naiem">Naiem</router-link>
  <router-view></router-view>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>
<div id="chRouter" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <div style="display:flex;gap:10px;margin-bottom:8px;">
    <router-link to="/">Home</router-link>
    <router-link to="/profile/Naiem">Naiem</router-link>
  </div>
  <router-view></router-view>
</div>
<script>
  const { createApp } = Vue;
  const { createRouter, createMemoryHistory, useRoute, useRouter } = VueRouter;
  const Home = { template: '<p style="margin:0;">Home Dashboard</p>' };
  const Profile = {
    setup() {
      const route = useRoute();
      const router = useRouter();
      return { route, back: () => router.push('/') };
    },
    template: \`
      <div>
        <p style="margin:0 0 6px;">Profile: <strong>{{ route.params.name }}</strong></p>
        <button type="button" @click="back" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Back Home</button>
      </div>
    \`
  };
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Home },
      { path: '/profile/:name', component: Profile }
    ]
  });
  createApp({}).use(router).mount('#chRouter');
</script>`,
      hintBn: '`use(router)` অবশ্যই `.mount("#chRouter")`-এর আগে কল করবে।',
      hintEn: 'Call `createApp({}).use(router).mount("#chRouter")`.',
    },
  },
}
