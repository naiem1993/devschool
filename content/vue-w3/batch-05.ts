import type { VueChapterDef } from './types'

export const VUE_BATCH_05: VueChapterDef[] = [
  {
    slug: 'pinia-state-store',
    groupKey: 'vue-pro',
    sortOrder: 21,
    titleBn: 'Pinia দিয়ে গ্লোবাল স্টেট ম্যানেজমেন্ট',
    titleEn: 'Global State Management with Pinia',
    shortTitleBn: 'Pinia স্টেট স্টোর',
    shortTitleEn: 'Pinia State Store',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`provide() / inject()\` দিয়ে একটি প্যারেন্ট গাছের নিচে ডেটা শেয়ার করা যায়—কিন্তু তোমার সাইটের **Navbar** (যেখানে কার্ট কাউন্টার), **Product Page**, আর **Checkout Page** যদি একে অপরের ভাই বা দূরসম্পর্কের কম্পোনেন্ট হয়? তখন সব শেয়ার্ড ডেটা একটি কেন্দ্রীয় গুদামে (**Global Store**) রাখা দরকার।

Vue 3-এর অফিশিয়াল স্ট্যান্ডার্ড স্টেট ম্যানেজমেন্ট লাইব্রেরি হলো **Pinia**! (পুরোনো Vuex এখন অবসরপ্রাপ্ত।)

## আসল প্রজেক্টে Pinia Setup Store (\`stores/cart.js\`)

Pinia-র **Setup Store** দেখতে একদম তোমার পরিচিত \`setup()\` ফাংশনের মতোই:
- **\`ref()\`** → \`state\` (মূল ডেটা)
- **\`computed()\`** → \`getters\` (ক্যাশ করা হিসাব)
- **\`function()\`** → \`actions\` (ডেটা বদলানোর মেথড)

\`\`\`js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const total = computed(() => items.value.reduce((s, i) => s + i.price, 0))

  function addItem(item) {
    items.value.push(item)
  }
  function clear() {
    items.value = []
  }
  return { items, total, addItem, clear }
})
\`\`\`

যেকোনো কম্পোনেন্টে ব্যবহারের সময় **\`storeToRefs(store)\`** দিয়ে state/getters ডিস্ট্রাকচার করবে, আর actions সরাসরি বের করে নেবে:

\`\`\`js
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const { items, total } = storeToRefs(cart) // রিঅ্যাক্টিভিটি অটুট!
const { addItem, clear } = cart            // ফাংশন সরাসরি ডাকা যায়
\`\`\`

## TryIt: দুটি বিচ্ছিন্ন কম্পোনেন্টে একই শেয়ার্ড স্টোর (Pinia প্যাটার্ন)

নিচের উদাহরণে **\`<top-navbar>\`** আর **\`<shop-panel>\`** একে অপরের কোনো \`props\` বা \`emits\` ছাড়াই একটি কেন্দ্রীয় Pinia-স্টাইল স্টোর থেকে লাইভ ডেটা শেয়ার করছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="piniaApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;display:grid;gap:10px;">
  <top-navbar></top-navbar>
  <shop-panel></shop-panel>
</div>

<script>
  const { createApp, ref, computed } = Vue;

  // Shared reactive singleton store (mirrors Pinia Setup Store)
  const items = ref([{ name: 'Vue 3 Book', price: 350 }]);
  const cartStore = {
    items,
    count: computed(() => items.value.length),
    total: computed(() => items.value.reduce((s, i) => s + i.price, 0)),
    addItem(item) { items.value.push(item); },
    reset() { items.value = []; }
  };

  const app = createApp({});

  app.component('top-navbar', {
    setup() {
      return { count: cartStore.count, total: cartStore.total };
    },
    template: \`
      <header style="padding:10px 12px;border-radius:8px;background:#0f172a;color:#f8fafc;display:flex;justify-content:space-between;align-items:center;">
        <strong>DevShop Navbar</strong>
        <span style="font-size:13px;background:#16a34a;color:#ffffff;padding:3px 9px;border-radius:999px;">
          Cart: {{ count }} | ৳{{ total }}
        </span>
      </header>
    \`
  });

  app.component('shop-panel', {
    setup() {
      return {
        items: cartStore.items,
        addItem: cartStore.addItem,
        reset: cartStore.reset
      };
    },
    template: \`
      <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button type="button" @click="addItem({ name: 'Pinia Guide', price: 200 })" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Pinia Guide (৳200)</button>
          <button type="button" @click="addItem({ name: 'Router Pack', price: 150 })" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Router Pack (৳150)</button>
          <button type="button" @click="reset" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Clear</button>
        </div>
        <ul style="margin:0;padding-left:18px;font-size:13px;">
          <li v-for="(item, i) in items" :key="i">{{ item.name }} — ৳{{ item.price }}</li>
          <li v-if="!items.length" style="color:#64748b;list-style:none;margin-left:-18px;">কার্ট এখন খালি।</li>
        </ul>
      </div>
    \`
  });

  app.mount('#piniaApp');
</script>
\`\`\`

[[warn]]
**Pinia Destructuring ফাঁদ:** \`const { count, total } = useCartStore()\` সরাসরি লিখলে \`count\` ও \`total\` সাধারণ মান হয়ে যায় এবং রিঅ্যাক্টিভিটি হারিয়ে ফেলে! state ও getters ডিস্ট্রাকচার করতে **অবশ্যই \`storeToRefs(store)\`** ব্যবহার করবে। তবে actions ফাংশন (\`addItem\`) সরাসরি ডিস্ট্রাকচার করা নিরাপদ।
[[/warn]]

[[tip]]
Vite প্রজেক্টে Pinia চালু করতে \`main.js\`-এ \`createApp(App).use(createPinia()).mount('#app')\` লিখবে—এরপর Vue DevTools-এ প্রতিটি স্টোরের টাইম-ট্রাভেল ডিবাগিং ফ্রি পেয়ে যাবে!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `While \`provide() / inject()\` shares data down one component branch, unrelated siblings—like a **Navbar** cart badge, a **Product Grid**, and a **Checkout Drawer**—need a single shared source of truth. **Pinia** is the official, type-safe global state management library for Vue 3 (replacing Vuex).

## Pinia Setup Store (\`stores/cart.js\`)

A Pinia Setup Store mirrors Vue’s own Composition API:
- **\`ref()\`** → **state**
- **\`computed()\`** → **getters** (cached derived state)
- **\`function()\`** → **actions** (sync or async mutations)

\`\`\`js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const total = computed(() => items.value.reduce((s, i) => s + i.price, 0))

  function addItem(item) {
    items.value.push(item)
  }
  function clear() {
    items.value = []
  }
  return { items, total, addItem, clear }
})
\`\`\`

When consuming a store inside a component, wrap it with **\`storeToRefs()\`** before destructuring reactive state or getters:

\`\`\`js
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const { items, total } = storeToRefs(cart) // keeps reactivity!
const { addItem, clear } = cart            // actions destructure directly
\`\`\`

## TryIt: Two Sibling Components Sharing One Store

Click the buttons inside **\`<shop-panel>\`** below—notice the completely separate **\`<top-navbar>\`** updates immediately with zero props or custom events between them:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="piniaApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;display:grid;gap:10px;">
  <top-navbar></top-navbar>
  <shop-panel></shop-panel>
</div>

<script>
  const { createApp, ref, computed } = Vue;

  const items = ref([{ name: 'Vue 3 Book', price: 25 }]);
  const cartStore = {
    items,
    count: computed(() => items.value.length),
    total: computed(() => items.value.reduce((s, i) => s + i.price, 0)),
    addItem(item) { items.value.push(item); },
    reset() { items.value = []; }
  };

  const app = createApp({});

  app.component('top-navbar', {
    setup() {
      return { count: cartStore.count, total: cartStore.total };
    },
    template: \`
      <header style="padding:10px 12px;border-radius:8px;background:#0f172a;color:#f8fafc;display:flex;justify-content:space-between;align-items:center;">
        <strong>DevShop Navbar</strong>
        <span style="font-size:13px;background:#16a34a;color:#ffffff;padding:3px 9px;border-radius:999px;">
          Cart: {{ count }} | \${{ total }}
        </span>
      </header>
    \`
  });

  app.component('shop-panel', {
    setup() {
      return {
        items: cartStore.items,
        addItem: cartStore.addItem,
        reset: cartStore.reset
      };
    },
    template: \`
      <div style="padding:10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button type="button" @click="addItem({ name: 'Pinia Guide', price: 15 })" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Pinia Guide (\$15)</button>
          <button type="button" @click="addItem({ name: 'Router Pack', price: 10 })" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Router Pack (\$10)</button>
          <button type="button" @click="reset" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Clear</button>
        </div>
        <ul style="margin:0;padding-left:18px;font-size:13px;">
          <li v-for="(item, i) in items" :key="i">{{ item.name }} — \${{ item.price }}</li>
          <li v-if="!items.length" style="color:#64748b;list-style:none;margin-left:-18px;">Cart is empty.</li>
        </ul>
      </div>
    \`
  });

  app.mount('#piniaApp');
</script>
\`\`\`

[[warn]]
**The Destructuring Trap:** Writing \`const { count } = useCartStore()\` strips reactivity from state and getters! Always wrap state/getters with **\`storeToRefs(store)\`** before destructuring. Actions like \`addItem\` can be destructured directly.
[[/warn]]

[[tip]]
Register Pinia once in \`main.js\` via \`createApp(App).use(createPinia()).mount('#app')\`. In Pinia Setup Stores, remember to return every piece of state, getter, and action you want exposed.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Pinia স্টোর থেকে `state` ও `getters` ডিস্ট্রাকচার করার সময় রিঅ্যাক্টিভিটি ধরে রাখতে কোন হেল্পার ফাংশনটি ব্যবহার করতে হয়?',
        questionEn: 'Which Pinia helper preserves reactivity when destructuring state and getters from a store?',
        explanationBn: '`storeToRefs(store)` ব্যবহার করলে প্রতিটি state ও getter আলাদা `ref` হিসেবে থাকে, ফলে UI স্বয়ংক্রিয়ভাবে আপডেট হয়।',
        explanationEn: '`storeToRefs(store)` converts state and getters into reactive refs so destructured values keep updating the UI.',
        options: [
          { textBn: 'storeToRefs(store)', textEn: 'storeToRefs(store)', isCorrect: true },
          { textBn: 'toRaw(store)', textEn: 'toRaw(store)', isCorrect: false },
          { textBn: 'useRouter(store)', textEn: 'useRouter(store)', isCorrect: false },
          { textBn: 'inheritAttrs(store)', textEn: 'inheritAttrs(store)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি Pinia Setup Store (`defineStore("id", () => { ... })`)-এ `computed()` কী হিসেবে কাজ করে?',
        questionEn: 'Inside a Pinia Setup Store (`defineStore("id", () => { ... })`), what role does `computed()` play?',
        explanationBn: 'Pinia Setup Store-এ `ref()` হলো state, `computed()` হলো getter এবং সাধারণ function হলো action।',
        explanationEn: 'In a Setup Store, `ref()` defines state, `computed()` defines getters, and functions define actions.',
        options: [
          { textBn: 'Getters (ক্যাশ করা হিসাবকৃত মান)', textEn: 'Getters (cached derived state)', isCorrect: true },
          { textBn: 'CSS স্টাইলশীট', textEn: 'Scoped CSS styles', isCorrect: false },
          { textBn: 'URL রাউটিং রুলস', textEn: 'Router navigation guards', isCorrect: false },
          { textBn: 'সার্ভার ডাটাবেস টেবিল', textEn: 'Database schema migrations', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'http-async-suspense',
    groupKey: 'vue-pro',
    sortOrder: 22,
    titleBn: 'Async APIs, fetch() ও <Suspense>',
    titleEn: 'Async APIs, fetch() & <Suspense>',
    shortTitleBn: 'Async API ও Suspense',
    shortTitleEn: 'Async & Suspense',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আসল ওয়েব অ্যাপে ডেটা সার্ভার থেকে আসে—তাই প্রতিটি রিকোয়েস্টের ৩টি অবস্থা (UI State) নিখুঁতভাবে হ্যান্ডল করতে হয়: **Loading**, **Success (Data)**, এবং **Error (Retry সহ)**!

## Vue 3-এ Async ডেটা আনার ২টি আধুনিক উপায়

1. **ক্লাসিক Composable / \`onMounted\` প্যাটার্ন:** \`loading\`, \`error\`, ও \`data\` রিফ রেখে \`try / catch / finally\` দিয়ে \`fetch()\` চালানো।
2. **\`<Suspense>\` + Async \`setup()\`:** কম্পোনেন্টে সরাসরি \`async setup()\` (বা \`<script setup>\`-এ top-level \`await\`) লিখে প্যারেন্টে \`<Suspense>\` দিয়ে র‍্যাপ করা:

\`\`\`html
<Suspense>
  <template #default>
    <UserProfile /> <!-- ভেতরে await fetch(...) আছে -->
  </template>
  <template #fallback>
    <p>লোড হচ্ছে...</p>
  </template>
</Suspense>
\`\`\`

## TryIt: লাইভ \`fetch()\` স্টেট মেশিন (Loading, Success, Error & Retry)

নিচের স্যান্ডবক্সে **Fetch Courses** ও **Simulate Error** বাটনে ক্লিক করে দেখো—রিলোড, এরর হ্যান্ডলিং, আর রিট্রাই কীভাবে পরিষ্কারভাবে কাজ করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="asyncApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" @click="loadCourses(false)" :disabled="loading" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">
      Fetch Courses
    </button>
    <button type="button" @click="loadCourses(true)" :disabled="loading" style="padding:5px 10px;background:#ffffff;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;cursor:pointer;">
      Simulate Error
    </button>
  </div>

  <div v-if="loading" style="padding:10px;border-radius:8px;background:#e0f2fe;color:#0f172a;font-size:13px;">
    লোড হচ্ছে... (Server response অপেক্ষমাণ)
  </div>
  <div v-else-if="error" style="padding:10px;border-radius:8px;background:#fee2e2;color:#991b1b;font-size:13px;">
    ত্রুটি: {{ error }}
  </div>
  <ul v-else-if="courses.length" style="margin:0;padding-left:18px;background:#ffffff;color:#0f172a;padding-top:8px;padding-bottom:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;">
    <li v-for="c in courses" :key="c.id">{{ c.title }} — <strong>{{ c.lessons }} লেসন</strong></li>
  </ul>
  <p v-else style="margin:0;font-size:13px;color:#475569;">ডেটা দেখতে ওপরের বাটনে ক্লিক করো।</p>
</div>

<script>
  const { createApp, ref } = Vue;

  function mockFetchCourses(shouldFail) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) reject(new Error('503 Service Unavailable — আবার চেষ্টা করো'));
        else resolve([
          { id: 1, title: 'Vue 3 Reactivity', lessons: 7 },
          { id: 2, title: 'Pinia State Store', lessons: 5 }
        ]);
      }, 650);
    });
  }

  createApp({
    setup() {
      const courses = ref([]);
      const loading = ref(false);
      const error = ref('');

      async function loadCourses(shouldFail) {
        loading.value = true;
        error.value = '';
        try {
          courses.value = await mockFetchCourses(shouldFail);
        } catch (err) {
          error.value = err.message;
          courses.value = [];
        } finally {
          loading.value = false;
        }
      }

      return { courses, loading, error, loadCourses };
    }
  }).mount('#asyncApp');
</script>
\`\`\`

[[warn]]
**\`fetch()\`-এ 404/500 এরর সতর্কতা:** জাভাস্ক্রিপ্ট \`fetch()\` 404 বা 500 স্ট্যাটাস পেলেও নিজে থেকে \`catch\` ব্লকে যায় না! তাই সবসময় \`if (!res.ok) throw new Error('HTTP ' + res.status)\` চেক করবে। আর \`<Suspense>\` এর ভেতরের এরর ধরতে প্যারেন্টে **\`onErrorCaptured()\`** ব্যবহার করবে।
[[/warn]]

[[tip]]
একই সাথে একাধিক সার্চ রিকোয়েস্ট গেলে পুরোনোটা বাতিল করতে **\`AbortController\`** ব্যবহার করে \`onCleanup(() => controller.abort())\` যোগ করে দাও—তাহলে ধীরগতির পুরোনো রেসপন্স কখনো নতুন ডেটা ওভাররাইট করবে না!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Real frontend apps talk to remote APIs, which means every async request must explicitly handle three states: **Loading**, **Success**, and **Error (with retry)**.

## Two Modern Async Patterns in Vue 3

1. **Composable / \`try-catch-finally\` Pattern:** Manage \`loading\`, \`error\`, and \`data\` refs inside a reusable \`useFetch()\` helper or \`onMounted()\` call.
2. **\`<Suspense>\` + Async \`setup()\`:** Coordinate nested async dependencies (including top-level \`await\` inside \`<script setup>\`) behind a single fallback skeleton:

\`\`\`html
<Suspense>
  <template #default>
    <UserProfile /> <!-- uses top-level await fetch(...) -->
  </template>
  <template #fallback>
    <p>Loading profile...</p>
  </template>
</Suspense>
\`\`\`

## TryIt: Async Request State Machine (Loading / Data / Error)

Test both **Fetch Courses** and **Simulate Error** below to see clean \`loading\`, \`error\`, and \`finally\` transitions in action:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="asyncApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" @click="loadCourses(false)" :disabled="loading" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">
      Fetch Courses
    </button>
    <button type="button" @click="loadCourses(true)" :disabled="loading" style="padding:5px 10px;background:#ffffff;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;cursor:pointer;">
      Simulate Error
    </button>
  </div>

  <div v-if="loading" style="padding:10px;border-radius:8px;background:#e0f2fe;color:#0f172a;font-size:13px;">
    Loading... waiting for server response
  </div>
  <div v-else-if="error" style="padding:10px;border-radius:8px;background:#fee2e2;color:#991b1b;font-size:13px;">
    Error: {{ error }}
  </div>
  <ul v-else-if="courses.length" style="margin:0;padding-left:18px;background:#ffffff;color:#0f172a;padding-top:8px;padding-bottom:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;">
    <li v-for="c in courses" :key="c.id">{{ c.title }} — <strong>{{ c.lessons }} lessons</strong></li>
  </ul>
  <p v-else style="margin:0;font-size:13px;color:#475569;">Click a button above to trigger an async fetch.</p>
</div>

<script>
  const { createApp, ref } = Vue;

  function mockFetchCourses(shouldFail) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) reject(new Error('503 Service Unavailable — please retry'));
        else resolve([
          { id: 1, title: 'Vue 3 Reactivity', lessons: 7 },
          { id: 2, title: 'Pinia State Store', lessons: 5 }
        ]);
      }, 650);
    });
  }

  createApp({
    setup() {
      const courses = ref([]);
      const loading = ref(false);
      const error = ref('');

      async function loadCourses(shouldFail) {
        loading.value = true;
        error.value = '';
        try {
          courses.value = await mockFetchCourses(shouldFail);
        } catch (err) {
          error.value = err.message;
          courses.value = [];
        } finally {
          loading.value = false;
        }
      }

      return { courses, loading, error, loadCourses };
    }
  }).mount('#asyncApp');
</script>
\`\`\`

[[warn]]
**\`fetch()\` Does Not Reject on HTTP 404/500:** Always check \`if (!res.ok) throw new Error('HTTP ' + res.status)\` before calling \`res.json()\`. Also note that \`<Suspense>\` does not catch errors by itself—pair it with **\`onErrorCaptured()\`** in an ancestor component.
[[/warn]]

[[tip]]
Pass an \`AbortController\` signal into \`fetch(url, { signal })\` inside watchers or composables so fast typing cancels stale in-flight requests cleanly.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`<Suspense>` কম্পোনেন্টে অ্যাসিনক্রোনাস চাইল্ড লোড হওয়ার সময় লোডিং স্পিনার বা স্কেলেটন দেখাতে কোন স্লট ব্যবহৃত হয়?',
        questionEn: 'Which named slot inside `<Suspense>` renders a loading indicator while async children resolve?',
        explanationBn: '`<Suspense>` দুটি স্লট দেয়: `#default` (আসল কম্পোনেন্ট) এবং `#fallback` (লোড হওয়ার সময় দেখানো UI)।',
        explanationEn: '`<Suspense>` displays `<template #fallback>` until its async `#default` subtree finishes resolving.',
        options: [
          { textBn: '<template #fallback>', textEn: '<template #fallback>', isCorrect: true },
          { textBn: '<template #loading>', textEn: '<template #loading>', isCorrect: false },
          { textBn: '<template #pending>', textEn: '<template #pending>', isCorrect: false },
          { textBn: '<template #error>', textEn: '<template #error>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`fetch()` ব্যবহারের সময় সার্ভার `404` বা `500` রিটার্ন করলে তা ধরার জন্য কোনটি অবশ্যই চেক করতে হয়?',
        questionEn: 'Why must you check `res.ok` after calling `await fetch(url)`?',
        explanationBn: '`fetch()` কেবল নেটওয়ার্ক ব্যর্থ হলে reject করে; HTTP 404/500 পেলে `res.ok` হয় `false`, তাই ম্যানুয়ালি `throw` করতে হয়।',
        explanationEn: '`fetch()` only rejects on network failures, so HTTP 404/500 responses must be checked via `if (!res.ok) throw ...`.',
        options: [
          { textBn: 'if (!res.ok) throw new Error(...)', textEn: 'if (!res.ok) throw new Error(...)', isCorrect: true },
          { textBn: 'res.length === 0', textEn: 'res.length === 0', isCorrect: false },
          { textBn: 'typeof res === "error"', textEn: 'typeof res === "error"', isCorrect: false },
          { textBn: 'onMounted(res)', textEn: 'onMounted(res)', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'testing-vitest',
    groupKey: 'vue-pro',
    sortOrder: 23,
    titleBn: 'Vitest ও Vue Test Utils দিয়ে টেস্টিং বেসিকস',
    titleEn: 'Component Testing Basics with Vitest',
    shortTitleBn: 'Vitest টেস্টিং বেসিকস',
    shortTitleEn: 'Vitest Testing',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি বড় কার্ট ক্যালকুলেটরে ছোট একটি বাগ ঠিক করলে—কিন্তু অজান্তেই ডিসকাউন্ট হিসাব ভেঙে গেল! প্রতিবার নিজে ক্লিক করে চেক করার বদলে **Vitest** ও **\`@vue/test-utils\`** দিয়ে স্বয়ংক্রিয় টেস্ট লিখে দিলে এক সেকেন্ডে সব যাচাই হয়ে যায়।

## একটি বাস্তব Vue কম্পোনেন্ট টেস্ট (\`Counter.spec.js\`)

\`\`\`js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

describe('Counter.vue', () => {
  it('increments count when button is clicked', async () => {
    const wrapper = mount(Counter, { props: { start: 5 } })
    expect(wrapper.text()).toContain('5')

    await wrapper.get('button').trigger('click')
    expect(wrapper.text()).toContain('6')
  })
})
\`\`\`

- **\`mount()\`** → কম্পোনেন্টকে টেস্ট এনভায়রনমেন্টে রেন্ডার করে।
- **\`await wrapper.get('button').trigger('click')\`** → বাটন ক্লিক করে এবং DOM আপডেট হওয়া পর্যন্ত অপেক্ষা করে!
- **\`expect(...).toContain(...)\`** → আউটপুট সঠিক কি না মিলিয়ে দেখে।

## TryIt: লাইভ ইন-ব্রাউজার মিনি ইউনিট টেস্ট রানার

নিচে একটি ক্যালকুলেশন ফাংশন (\`applyDiscount\`) ও রিঅ্যাক্টিভ টেস্ট রানার দেওয়া আছে—**Run All Tests** বাটনে চাপ দাও এবং ইচ্ছামতো ডিসকাউন্ট সীমা পরীক্ষা করে দেখো:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="testApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong>Mini Spec Runner</strong>
    <button type="button" @click="runSuite" style="padding:5px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">
      ▶ Run All Tests
    </button>
  </div>
  <label style="display:block;font-size:12px;margin-bottom:8px;">
    <input type="checkbox" v-model="introduceBug" /> বাগ সিমুলেট করো (100% এর বেশি ডিসকাউন্ট সীমা বন্ধ)
  </label>
  <ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13px;">
    <li v-for="t in results" :key="t.name" :style="{ padding:'7px 10px', borderRadius:'6px', background: t.pass ? '#dcfce7' : '#fee2e2', color: t.pass ? '#14532d' : '#991b1b' }">
      <strong>{{ t.pass ? 'PASS ✓' : 'FAIL ✗' }}</strong> — {{ t.name }}
      <span v-if="!t.pass" style="display:block;font-size:12px;">Expected {{ t.expected }}, got {{ t.actual }}</span>
    </li>
  </ul>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const introduceBug = ref(false);
      const results = ref([]);

      function applyDiscount(price, percent) {
        const clamped = introduceBug.value ? percent : Math.min(100, Math.max(0, percent));
        return Math.round(price * (1 - clamped / 100));
      }

      function runSuite() {
        const cases = [
          { name: '20% off 500 → 400', actual: applyDiscount(500, 20), expected: 400 },
          { name: '0% off stays 250', actual: applyDiscount(250, 0), expected: 250 },
          { name: '150% off clamps to 0', actual: applyDiscount(300, 150), expected: 0 }
        ];
        results.value = cases.map((c) => ({ ...c, pass: c.actual === c.expected }));
      }

      runSuite();
      return { introduceBug, results, runSuite };
    }
  }).mount('#testApp');
</script>
\`\`\`

[[warn]]
**\`await\` ভুলে যাওয়া:** Vue 3-এ DOM আপডেট অ্যাসিনক্রোনাস (\`nextTick\`)! তাই \`wrapper.get('button').trigger('click')\` বা \`wrapper.setValue('abc')\` কল করার আগে **অবশ্যই \`await\`** দেবে, নইলে \`expect(wrapper.text())\` পুরোনো মান দেখে ফেইল করবে!
[[/warn]]

[[tip]]
অ্যাপের অভ্যন্তরীণ ভেরিয়েবলের নাম টেস্ট না করে **ব্যবহারকারী যা দেখে ও করে** (যেমন লেখা, বাটন ক্লিক, ইমিট হওয়া ইভেন্ট) তা টেস্ট করবে—এতে পরে কোড রিফ্যাক্টর করলেও টেস্ট অযথা ভাঙে না।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Shipping features without automated tests means every refactor feels risky. **Vitest** (blazing-fast Vite-native test runner) paired with **\`@vue/test-utils\`** lets you mount Vue components, trigger user clicks, and verify rendered output in milliseconds.

## Anatomy of a Vue Component Spec (\`Counter.spec.js\`)

\`\`\`js
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

describe('Counter.vue', () => {
  it('increments count when button is clicked', async () => {
    const wrapper = mount(Counter, { props: { start: 5 } })
    expect(wrapper.text()).toContain('5')

    await wrapper.get('button').trigger('click')
    expect(wrapper.text()).toContain('6')
  })
})
\`\`\`

- **\`mount()\`** renders the component in a simulated DOM (like \`happy-dom\` or \`jsdom\`).
- **\`await trigger('click')\`** fires the event and awaits Vue’s DOM flush before asserting.
- **\`expect(wrapper.emitted('submit'))\`** verifies emitted custom events cleanly.

## TryIt: Interactive Mini Unit Test Runner

Click **Run All Tests** below, then check **Simulate bug** and re-run to watch a regression get caught immediately:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="testApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong>Mini Spec Runner</strong>
    <button type="button" @click="runSuite" style="padding:5px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">
      ▶ Run All Tests
    </button>
  </div>
  <label style="display:block;font-size:12px;margin-bottom:8px;">
    <input type="checkbox" v-model="introduceBug" /> Simulate bug (skip 100% discount clamp)
  </label>
  <ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:13px;">
    <li v-for="t in results" :key="t.name" :style="{ padding:'7px 10px', borderRadius:'6px', background: t.pass ? '#dcfce7' : '#fee2e2', color: t.pass ? '#14532d' : '#991b1b' }">
      <strong>{{ t.pass ? 'PASS ✓' : 'FAIL ✗' }}</strong> — {{ t.name }}
      <span v-if="!t.pass" style="display:block;font-size:12px;">Expected {{ t.expected }}, got {{ t.actual }}</span>
    </li>
  </ul>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const introduceBug = ref(false);
      const results = ref([]);

      function applyDiscount(price, percent) {
        const clamped = introduceBug.value ? percent : Math.min(100, Math.max(0, percent));
        return Math.round(price * (1 - clamped / 100));
      }

      function runSuite() {
        const cases = [
          { name: '20% off 500 → 400', actual: applyDiscount(500, 20), expected: 400 },
          { name: '0% off stays 250', actual: applyDiscount(250, 0), expected: 250 },
          { name: '150% off clamps to 0', actual: applyDiscount(300, 150), expected: 0 }
        ];
        results.value = cases.map((c) => ({ ...c, pass: c.actual === c.expected }));
      }

      runSuite();
      return { introduceBug, results, runSuite };
    }
  }).mount('#testApp');
</script>
\`\`\`

[[warn]]
**Always \`await\` DOM Triggers:** Because Vue batches DOM updates asynchronously, omitting \`await\` before \`wrapper.get('button').trigger('click')\` makes subsequent assertions read stale pre-click HTML.
[[/warn]]

[[tip]]
Test user-observable behavior—rendered text, form submissions, and emitted events—instead of asserting private internal ref names.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`@vue/test-utils`-এ `wrapper.get("button").trigger("click")` কল করার আগে `await` লেখা জরুরি কেন?',
        questionEn: 'Why should you `await` `wrapper.get("button").trigger("click")` in Vitest component tests?',
        explanationBn: 'Vue 3-তে DOM আপডেট অ্যাসিনক্রোনাস (পরবর্তী tick-এ ঘটে); `await` দিলে assertion করার আগেই নতুন DOM রেন্ডার শেষ হয়।',
        explanationEn: 'Vue flushes DOM updates asynchronously, so awaiting `trigger()` guarantees assertions inspect the updated DOM.',
        options: [
          { textBn: 'কারণ Vue অ্যাসিনক্রোনাসভাবে DOM আপডেট করে', textEn: 'Because Vue updates the DOM asynchronously on the next tick', isCorrect: true },
          { textBn: 'কারণ trigger() সার্ভারে API কল পাঠায়', textEn: 'Because trigger() calls a remote API server', isCorrect: false },
          { textBn: 'কারণ Vite শুধু async ফাংশন সমর্থন করে', textEn: 'Because Vitest forbids synchronous tests', isCorrect: false },
          { textBn: 'CSS ফাইল রিলোড করার জন্য', textEn: 'To recompile CSS styles', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন টেস্ট কৌশলটি সবচেয়ে টেকসই ও রিফ্যাক্টর-বান্ধব?',
        questionEn: 'Which component testing approach stays reliable even after you refactor internal helper functions?',
        explanationBn: 'ব্যবহারকারী যা দেখে (টেক্সট), যা করে (ক্লিক/ইনপুট) এবং চাইল্ড যে ইভেন্ট ইমিট করে তা টেস্ট করা সবচেয়ে নির্ভরযোগ্য।',
        explanationEn: 'Asserting visible UI output, interactions, and emitted events avoids brittle tests tied to private implementation details.',
        options: [
          { textBn: 'ইউজারের দৃশ্যমান আউটপুট, ক্লিক ও emitted ইভেন্ট টেস্ট করা', textEn: 'Testing visible output, user interactions, and emitted events', isCorrect: true },
          { textBn: 'কম্পোনেন্টের ভেতরের প্রতিটি প্রাইভেট ভেরিয়েবল নাম চেক করা', textEn: 'Asserting internal variable names inside setup()', isCorrect: false },
          { textBn: 'শুধু CSS inline style স্ট্রিং মিলানো', textEn: 'Checking exact whitespace inside inline CSS', isCorrect: false },
          { textBn: 'কেবল কোড লাইনের সংখ্যা গণনা করা', textEn: 'Counting total lines of code', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'performance-best-practices',
    groupKey: 'vue-pro',
    sortOrder: 24,
    titleBn: 'পারফরম্যান্স অপ্টিমাইজেশন ও সাধারণ ভুল',
    titleEn: 'Vue Performance Optimization & Best Practices',
    shortTitleBn: 'পারফরম্যান্স ও Best Practices',
    shortTitleEn: 'Performance Tips',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Vue 3 এমনিতেই অনেক দ্রুত—তবে হাজারো রো-ওয়ালা টেবিল, বিশাল JSON চার্ট, বা বড় SPA বানানোর সময় কয়েকটি স্মার্ট টুল জানলে অ্যাপ থাকে মাখনের মতো মসৃণ!

## ৪টি কার্যকর Vue 3 পারফরম্যান্স কৌশল

| কৌশল | কী করে | কখন ব্যবহার করবে |
|---|---|---|
| **\`defineAsyncComponent()\`** | বড় কম্পোনেন্ট (যেমন চার্ট বা এডিটর) প্রয়োজন না হলে ডাউনলোড করে না | কোড-স্প্লিটিং ও প্রাথমিক লোড টাইম কমাতে |
| **\`shallowRef()\`** | গভীর nested অবজেক্ট ট্র্যাক না করে শুধু \`.value\` পরিবর্তন দেখে | বিশাল অ্যারে, Map/Chart ইনস্ট্যান্স বা API ডেটা |
| **\`v-once\`** | এলিমেন্ট মাত্র একবার রেন্ডার করে আর কখনো রি-রেন্ডার করে না | স্থির লোগো, আইনি নোটিস বা স্ট্যাটিক হেডার |
| **\`v-memo="[id, selected]"\`** | নির্দিষ্ট মান না বদলালে পুরো সাব-ট্রি স্কিপ করে | ১,০০০+ আইটেমের বড় \`v-for\` তালিকা |

## TryIt: \`v-once\` বনাম সাধারণ রেন্ডার এবং \`shallowRef\`

**Update Counter** বাটনে বারবার চাপ দাও—লক্ষ্য করো সাধারণ কার্ডে সংখ্যা বাড়ছে, কিন্তু **\`v-once\`** দিয়ে চিহ্নিত অংশটি প্রথমবারের মতোই স্থির রয়েছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="perfApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;display:grid;gap:8px;">
  <button type="button" @click="ticks++" style="padding:6px 12px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">
    Update Counter (ticks: {{ ticks }})
  </button>

  <div style="padding:8px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-size:13px;">
    সাধারণ (Reactive): <strong>{{ ticks }}</strong>
  </div>
  <div v-once style="padding:8px 10px;background:#fef9c3;color:#713f12;border:1px solid #fde047;border-radius:6px;font-size:13px;">
    v-once (একবারই রেন্ডার হয়েছে): <strong>{{ ticks }}</strong>
  </div>
  <div style="padding:8px 10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;border-radius:6px;font-size:13px;">
    shallowRef ডেটা সাইজ: <strong>{{ dataset.count }}</strong>
    <button type="button" @click="swapDataset" style="margin-left:8px;padding:2px 8px;background:#ffffff;color:#0f172a;border:1px solid #16a34a;border-radius:4px;cursor:pointer;">Swap Ref</button>
  </div>
</div>

<script>
  const { createApp, ref, shallowRef } = Vue;
  createApp({
    setup() {
      const ticks = ref(0);
      const dataset = shallowRef({ count: 5000 });
      function swapDataset() {
        dataset.value = { count: dataset.value.count + 1000 };
      }
      return { ticks, dataset, swapDataset };
    }
  }).mount('#perfApp');
</script>
\`\`\`

[[warn]]
**এড়িয়ে চলার ৩টি বড় ভুল:**
1. \`v-for\`-এ **\`:key="index"\`** ব্যবহার করবে না যখন লিস্টে ফিল্টার/সর্ট/ডিলিট হয় (সবসময় ইউনিক \`item.id\` দেবে)।
2. বড় লিস্টে সরাসরি \`v-for\` ও \`v-if\` একই ট্যাগে লিখবে না—\`computed()\` দিয়ে আগেই ফিল্টার করে নাও।
3. প্রিমিটিভ না বুঝে প্রয়োজনের আগেই সব জায়গায় \`v-memo\` বসাবে না—আগে মাপো, তারপর অপ্টিমাইজ করো!
[[/warn]]

[[tip]]
Vite + Vue Router প্রজেক্টে প্রতিটি রাউটে \`component: () => import('./views/Settings.vue')\` লিখলেই আলাদা JS চাঙ্ক তৈরি হয়—ফলে প্রথম পেজ সুপার-ফাস্ট লোড হয়!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Vue 3’s compiler-optimized runtime is already fast out of the box—but large data tables, heavy charts, and growing SPAs benefit enormously from a handful of targeted optimizations.

## Four Practical Vue 3 Optimization Tools

| Tool | Effect | Best Use Case |
|---|---|---|
| **\`defineAsyncComponent()\`** | Splits heavy components into lazy-loaded chunks | Modals, rich-text editors, chart views |
| **\`shallowRef()\`** | Tracks only top-level \`.value\` replacement (skips deep Proxies) | Huge read-only API arrays, chart instances |
| **\`v-once\`** | Renders markup once and skips all future updates | Static legal copy, immutable banners |
| **\`v-memo="[id, selected]"\`** | Re-renders a subtree only when listed values change | Lists with 1,000+ rows |

## TryIt: Comparing Live Reactivity, \`v-once\` & \`shallowRef\`

Click **Update Counter** multiple times and watch the \`v-once\` card stay frozen at \`0\`, while **Swap Ref** cleanly updates a \`shallowRef\` by replacing \`.value\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="perfApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;display:grid;gap:8px;">
  <button type="button" @click="ticks++" style="padding:6px 12px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">
    Update Counter (ticks: {{ ticks }})
  </button>

  <div style="padding:8px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-size:13px;">
    Normal (Reactive): <strong>{{ ticks }}</strong>
  </div>
  <div v-once style="padding:8px 10px;background:#fef9c3;color:#713f12;border:1px solid #fde047;border-radius:6px;font-size:13px;">
    v-once (Rendered once): <strong>{{ ticks }}</strong>
  </div>
  <div style="padding:8px 10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;border-radius:6px;font-size:13px;">
    shallowRef dataset size: <strong>{{ dataset.count }}</strong>
    <button type="button" @click="swapDataset" style="margin-left:8px;padding:2px 8px;background:#ffffff;color:#0f172a;border:1px solid #16a34a;border-radius:4px;cursor:pointer;">Swap Ref</button>
  </div>
</div>

<script>
  const { createApp, ref, shallowRef } = Vue;
  createApp({
    setup() {
      const ticks = ref(0);
      const dataset = shallowRef({ count: 5000 });
      function swapDataset() {
        dataset.value = { count: dataset.value.count + 1000 };
      }
      return { ticks, dataset, swapDataset };
    }
  }).mount('#perfApp');
</script>
\`\`\`

[[warn]]
**Three Pitfalls to Avoid:**
1. Never use array index (\`:key="i"\`) on lists that support filtering, sorting, or deletion—always use a stable unique \`item.id\`.
2. Never place \`v-for\` and \`v-if\` on the same element—filter in a \`computed()\` getter first.
3. Avoid premature optimization—profile real bottlenecks in Vue DevTools before adding \`v-memo\`.
[[/warn]]

[[tip]]
Lazy-load route components in Vue Router with \`component: () => import('./views/Analytics.vue')\` so initial page bundles stay tiny.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '১০,০০০ আইটেমের অপরিবর্তনীয় API ডেটা ধরে রাখার সময় গভীর Proxy তৈরির খরচ বাঁচাতে `ref()`-এর বদলে কোনটি ব্যবহার করা ভালো?',
        questionEn: 'Which primitive avoids deep reactive proxy overhead for a huge 10,000-item dataset replaced via `.value`?',
        explanationBn: '`shallowRef()` শুধু টপ-লেভেল `.value` পরিবর্তন ট্র্যাক করে, ভেতরের প্রতিটি অবজেক্টের জন্য আলাদা Proxy বানায় না।',
        explanationEn: '`shallowRef()` tracks only `.value` reassignment without deeply wrapping every nested object in a Proxy.',
        options: [
          { textBn: 'shallowRef()', textEn: 'shallowRef()', isCorrect: true },
          { textBn: 'watchEffect()', textEn: 'watchEffect()', isCorrect: false },
          { textBn: 'provide()', textEn: 'provide()', isCorrect: false },
          { textBn: 'toRefs()', textEn: 'toRefs()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ডাইরেক্টিভটি একটি বড় স্ট্যাটিক HTML অংশকে কেবল প্রথমবার রেন্ডার করে পরের সব রি-রেন্ডার এড়িয়ে যায়?',
        questionEn: 'Which directive renders a static template block exactly once and skips all subsequent updates?',
        explanationBn: '`v-once` এলিমেন্টকে প্রথমবার রেন্ডার করে স্থির করে রাখে এবং পরবর্তী স্টেট পরিবর্তনে আর আপডেট করে না।',
        explanationEn: '`v-once` treats the element and its children as static content after the initial render.',
        options: [
          { textBn: 'v-once', textEn: 'v-once', isCorrect: true },
          { textBn: 'v-model', textEn: 'v-model', isCorrect: false },
          { textBn: 'v-show', textEn: 'v-show', isCorrect: false },
          { textBn: 'v-bind', textEn: 'v-bind', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'task-board-project',
    groupKey: 'vue-pro',
    sortOrder: 25,
    isSinglePage: true,
    titleBn: 'Capstone: Reactive Vue 3 Task & Budget App',
    titleEn: 'Capstone: Reactive Vue 3 Task & Budget App',
    shortTitleBn: 'Task & Budget প্রজেক্ট',
    shortTitleEn: 'Task & Budget Project',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন! তুমি পুরো Vue.js 3 কোর্সের ২৪টি অধ্যায় শেষ করে এখন **ফাইনাল Capstone প্রজেক্টে** এসেছ। এখানে আমরা শেখা প্রায় সব মূল কৌশল একসাথে ব্যবহার করে একটি বাস্তব **Reactive Task & Budget Tracker App** তৈরি করব!

## এই অ্যাপে যা যা যুক্ত আছে

- **\`ref()\` + \`v-model.trim\` + \`v-model.number\`** → নতুন টাস্ক ও বাজেট যোগ করার ফর্ম।
- **\`computed()\`** → ফিল্টার করা টাস্ক তালিকা, মোট খরচ, সম্পন্ন হওয়া আইটেমের সংখ্যা ও অবশিষ্ট বাজেট হিসাব।
- **\`watch(..., { deep: true })\`** → প্রতি পরিবর্তনে \`localStorage\`-এ নিরাপদে অটো-সেভ।
- **\`v-for\` + ইউনিক \`:key\`** → টাস্ক সম্পন্ন টগল এবং ডিলিট করা।
- **\`v-bind:style\` ও ডাইনামিক প্রগ্রেস বার** → বাজেট সীমা পার করলে সবুজ থেকে লাল সতর্কতায় রূপান্তর!

## TryIt: সম্পূর্ণ Vue 3 Task & Budget Tracker

নিজের মতো টাস্ক ও খরচ যোগ করো, ফিল্টার ট্যাব বদলাও, টিক দিয়ে সম্পন্ন করো—সব হিসাব ও প্রগ্রেস বার মুহূর্তে আপডেট হবে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="capstoneApp" style="max-width:480px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <div>
      <h3 style="margin:0;font-size:17px;">Task &amp; Budget Board</h3>
      <span style="font-size:12px;color:#475569;">সম্পন্ন: {{ doneCount }} / {{ tasks.length }}</span>
    </div>
    <label style="font-size:12px;display:flex;align-items:center;gap:4px;">
      বাজেট (৳):
      <input v-model.number="budgetLimit" type="number" min="100" style="width:82px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    </label>
  </header>

  <div style="margin-bottom:12px;">
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
      <span>মোট খরচ: <strong>৳{{ totalCost }}</strong></span>
      <span :style="{ color: remaining < 0 ? '#b91c1c' : '#15803d', fontWeight: 700 }">
        {{ remaining < 0 ? 'ওভার বাজেট: ৳' + Math.abs(remaining) : 'অবশিষ্ট: ৳' + remaining }}
      </span>
    </div>
    <div style="height:8px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
      <div :style="{ width: spentPercent + '%', height: '100%', background: remaining < 0 ? '#dc2626' : '#16a34a', transition: 'width 0.25s ease' }"></div>
    </div>
  </div>

  <form @submit.prevent="addTask" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <input v-model.trim="newTitle" type="text" placeholder="নতুন টাস্ক (যেমন: Domain Buy)" style="flex:1;min-width:150px;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input v-model.number="newCost" type="number" min="0" placeholder="৳ খরচ" style="width:82px;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="submit" style="padding:6px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">+ যোগ</button>
  </form>

  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button v-for="tab in ['all', 'active', 'done']" :key="tab" type="button" @click="filter = tab"
      :style="{ padding:'4px 10px', borderRadius:'999px', border:'1px solid #94a3b8', cursor:'pointer', fontSize:'12px', background: filter === tab ? '#0f172a' : '#ffffff', color: filter === tab ? '#ffffff' : '#0f172a' }">
      {{ tab === 'all' ? 'সব' : tab === 'active' ? 'বাকি' : 'সম্পন্ন' }}
    </button>
    <input v-model.trim="search" type="text" placeholder="খুঁজুন..." style="margin-left:auto;width:120px;padding:4px 8px;font-size:12px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>

  <ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px;">
    <li v-for="task in filteredTasks" :key="task.id" style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
      <input type="checkbox" v-model="task.done" />
      <span :style="{ flex:1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#64748b' : '#0f172a' }">{{ task.title }}</span>
      <strong style="font-size:13px;">৳{{ task.cost }}</strong>
      <button type="button" @click="removeTask(task.id)" aria-label="Delete" style="padding:2px 7px;background:#fee2e2;color:#991b1b;border:none;border-radius:4px;cursor:pointer;">✕</button>
    </li>
    <li v-if="!filteredTasks.length" style="text-align:center;padding:10px;font-size:13px;color:#64748b;">কোনো টাস্ক পাওয়া যায়নি।</li>
  </ul>
</div>

<script>
  const { createApp, ref, computed, watch } = Vue;
  const STORAGE_KEY = 'devschool_vue_task_budget_v1';

  function loadInitial() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 1, title: 'UI Wireframe তৈরি', cost: 0, done: true },
      { id: 2, title: 'Domain ও Hosting', cost: 1200, done: false },
      { id: 3, title: 'Icon Pack লাইসেন্স', cost: 450, done: false }
    ];
  }

  createApp({
    setup() {
      const tasks = ref(loadInitial());
      const budgetLimit = ref(2000);
      const newTitle = ref('');
      const newCost = ref(0);
      const filter = ref('all');
      const search = ref('');

      const totalCost = computed(() => tasks.value.reduce((sum, t) => sum + (Number(t.cost) || 0), 0));
      const remaining = computed(() => (Number(budgetLimit.value) || 0) - totalCost.value);
      const spentPercent = computed(() => {
        const limit = Number(budgetLimit.value) || 1;
        return Math.min(100, Math.round((totalCost.value / limit) * 100));
      });
      const doneCount = computed(() => tasks.value.filter((t) => t.done).length);

      const filteredTasks = computed(() => {
        const q = search.value.toLowerCase();
        return tasks.value.filter((t) => {
          const matchStatus = filter.value === 'all' || (filter.value === 'done' ? t.done : !t.done);
          const matchQuery = !q || t.title.toLowerCase().includes(q);
          return matchStatus && matchQuery;
        });
      });

      function addTask() {
        if (!newTitle.value) return;
        tasks.value.unshift({
          id: Date.now(),
          title: newTitle.value,
          cost: Math.max(0, Number(newCost.value) || 0),
          done: false
        });
        newTitle.value = '';
        newCost.value = 0;
      }

      function removeTask(id) {
        tasks.value = tasks.value.filter((t) => t.id !== id);
      }

      watch(tasks, (val) => {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(val)); } catch {}
      }, { deep: true });

      return {
        tasks, budgetLimit, newTitle, newCost, filter, search,
        totalCost, remaining, spentPercent, doneCount, filteredTasks,
        addTask, removeTask
      };
    }
  }).mount('#capstoneApp');
</script>
\`\`\`

[[important]]
**পরবর্তী ধাপ (Career Tip):** এই প্রজেক্টটি নিজে Vite দিয়ে \`npm create vue@latest\` চালু করে \`TaskForm.vue\`, \`BudgetBar.vue\`, ও \`useTaskStore.js\` (Pinia) ফাইলে ভাগ করে বানাও এবং \`Vitest\` দিয়ে \`addTask\` ও \`remaining\` হিসাবের ২টি টেস্ট লিখে GitHub-এ প্রকাশ করো!
[[/important]]

## ফাইনাল কুইজ

[[quiz]]`,
    contentEn: `Congratulations on reaching the **Vue.js 3 Capstone Project**! Here we unite core skills from all 24 preceding lessons—\`ref()\`, \`v-model.trim\`, \`v-model.number\`, \`computed()\`, \`watch(..., { deep: true })\`, keyed \`v-for\`, and dynamic styling—into a complete **Reactive Task & Budget Tracker App**.

## Features Combined in This Capstone

- **Form Bindings (\`v-model.trim\` + \`v-model.number\`)** with \`@submit.prevent\` to add new tasks safely.
- **Cached Derived Metrics (\`computed()\`)** for total spent, remaining budget, progress bar width, completed count, and combined status + keyword filtering.
- **Deep Persistence (\`watch(..., { deep: true })\`)** auto-saving changes into \`localStorage\` wrapped in safe \`try / catch\`.
- **Dynamic Visual Feedback** shifting the budget progress bar from green to red when spending exceeds your limit.

## TryIt: Live Reactive Task & Budget Board

Add tasks with budgets, adjust your limit, filter by status or keyword, mark tasks done, and delete items—every metric recalculates instantaneously:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="capstoneApp" style="max-width:480px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <div>
      <h3 style="margin:0;font-size:17px;">Task &amp; Budget Board</h3>
      <span style="font-size:12px;color:#475569;">Completed: {{ doneCount }} / {{ tasks.length }}</span>
    </div>
    <label style="font-size:12px;display:flex;align-items:center;gap:4px;">
      Budget (\$):
      <input v-model.number="budgetLimit" type="number" min="10" style="width:76px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    </label>
  </header>

  <div style="margin-bottom:12px;">
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
      <span>Total Spent: <strong>\${{ totalCost }}</strong></span>
      <span :style="{ color: remaining < 0 ? '#b91c1c' : '#15803d', fontWeight: 700 }">
        {{ remaining < 0 ? 'Over Budget: \$' + Math.abs(remaining) : 'Remaining: \$' + remaining }}
      </span>
    </div>
    <div style="height:8px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
      <div :style="{ width: spentPercent + '%', height: '100%', background: remaining < 0 ? '#dc2626' : '#16a34a', transition: 'width 0.25s ease' }"></div>
    </div>
  </div>

  <form @submit.prevent="addTask" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <input v-model.trim="newTitle" type="text" placeholder="New task (e.g. Domain Renewal)" style="flex:1;min-width:150px;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input v-model.number="newCost" type="number" min="0" placeholder="\$ Cost" style="width:76px;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="submit" style="padding:6px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:600;">+ Add</button>
  </form>

  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button v-for="tab in ['all', 'active', 'done']" :key="tab" type="button" @click="filter = tab"
      :style="{ padding:'4px 10px', borderRadius:'999px', border:'1px solid #94a3b8', cursor:'pointer', fontSize:'12px', background: filter === tab ? '#0f172a' : '#ffffff', color: filter === tab ? '#ffffff' : '#0f172a' }">
      {{ tab.charAt(0).toUpperCase() + tab.slice(1) }}
    </button>
    <input v-model.trim="search" type="text" placeholder="Search..." style="margin-left:auto;width:120px;padding:4px 8px;font-size:12px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>

  <ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px;">
    <li v-for="task in filteredTasks" :key="task.id" style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
      <input type="checkbox" v-model="task.done" />
      <span :style="{ flex:1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#64748b' : '#0f172a' }">{{ task.title }}</span>
      <strong style="font-size:13px;">\${{ task.cost }}</strong>
      <button type="button" @click="removeTask(task.id)" aria-label="Delete" style="padding:2px 7px;background:#fee2e2;color:#991b1b;border:none;border-radius:4px;cursor:pointer;">✕</button>
    </li>
    <li v-if="!filteredTasks.length" style="text-align:center;padding:10px;font-size:13px;color:#64748b;">No matching tasks found.</li>
  </ul>
</div>

<script>
  const { createApp, ref, computed, watch } = Vue;
  const STORAGE_KEY = 'devschool_vue_task_budget_en_v1';

  function loadInitial() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 1, title: 'Design UI Wireframes', cost: 0, done: true },
      { id: 2, title: 'Domain & Hosting', cost: 48, done: false },
      { id: 3, title: 'Icon Pack License', cost: 19, done: false }
    ];
  }

  createApp({
    setup() {
      const tasks = ref(loadInitial());
      const budgetLimit = ref(100);
      const newTitle = ref('');
      const newCost = ref(0);
      const filter = ref('all');
      const search = ref('');

      const totalCost = computed(() => tasks.value.reduce((sum, t) => sum + (Number(t.cost) || 0), 0));
      const remaining = computed(() => (Number(budgetLimit.value) || 0) - totalCost.value);
      const spentPercent = computed(() => {
        const limit = Number(budgetLimit.value) || 1;
        return Math.min(100, Math.round((totalCost.value / limit) * 100));
      });
      const doneCount = computed(() => tasks.value.filter((t) => t.done).length);

      const filteredTasks = computed(() => {
        const q = search.value.toLowerCase();
        return tasks.value.filter((t) => {
          const matchStatus = filter.value === 'all' || (filter.value === 'done' ? t.done : !t.done);
          const matchQuery = !q || t.title.toLowerCase().includes(q);
          return matchStatus && matchQuery;
        });
      });

      function addTask() {
        if (!newTitle.value) return;
        tasks.value.unshift({
          id: Date.now(),
          title: newTitle.value,
          cost: Math.max(0, Number(newCost.value) || 0),
          done: false
        });
        newTitle.value = '';
        newCost.value = 0;
      }

      function removeTask(id) {
        tasks.value = tasks.value.filter((t) => t.id !== id);
      }

      watch(tasks, (val) => {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(val)); } catch {}
      }, { deep: true });

      return {
        tasks, budgetLimit, newTitle, newCost, filter, search,
        totalCost, remaining, spentPercent, doneCount, filteredTasks,
        addTask, removeTask
      };
    }
  }).mount('#capstoneApp');
</script>
\`\`\`

[[important]]
**Next Step for Your Portfolio:** Split this capstone inside a Vite project (\`npm create vue@latest\`) into \`TaskForm.vue\`, \`BudgetBar.vue\`, and a Pinia \`useTaskStore.js\`, then write Vitest tests covering \`addTask\` and \`remaining\` calculations.
[[/important]]

## Final Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'টাস্ক অ্যারের ভেতরে কোনো একটি অবজেক্টের `task.done` টগল করলেও `watch(tasks, ...)` চলার জন্য কোন অপশনটি জরুরি?',
        questionEn: 'Which option makes `watch(tasks, cb)` fire when a nested `task.done` checkbox toggles inside the array?',
        explanationBn: '`{ deep: true }` দিলে অ্যারের ভেতরের অবজেক্টগুলোর নেস্টেড প্রপার্টি পরিবর্তিত হলেও ওয়াচার স্বয়ংক্রিয়ভাবে ট্রিগার হয়।',
        explanationEn: 'Passing `{ deep: true }` tells `watch()` to track mutations nested inside array items and objects.',
        options: [
          { textBn: '{ deep: true }', textEn: '{ deep: true }', isCorrect: true },
          { textBn: '{ lazy: true }', textEn: '{ lazy: true }', isCorrect: false },
          { textBn: '{ once: true }', textEn: '{ once: true }', isCorrect: false },
          { textBn: '{ shallow: true }', textEn: '{ shallow: true }', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Capstone ফর্ম সাবমিট করলে পেজ রিলোড হওয়া আটকাতে `<form>` ট্যাগে কোন ইভেন্ট মডিফায়ার ব্যবহার করা হয়েছে?',
        questionEn: 'Which event modifier on `<form @submit...>` stops the browser from reloading when adding a task?',
        explanationBn: '`@submit.prevent` স্বয়ংক্রিয়ভাবে `event.preventDefault()` কল করে SPA ফর্ম সাবমিটকে পেজ রিলোড থেকে রক্ষা করে।',
        explanationEn: '`@submit.prevent` invokes `event.preventDefault()` so the SPA handles submission without reloading.',
        options: [
          { textBn: '@submit.prevent', textEn: '@submit.prevent', isCorrect: true },
          { textBn: '@submit.stop', textEn: '@submit.stop', isCorrect: false },
          { textBn: '@submit.once', textEn: '@submit.once', isCorrect: false },
          { textBn: '@submit.lazy', textEn: '@submit.lazy', isCorrect: false },
        ],
      },
    ],
  },
]
