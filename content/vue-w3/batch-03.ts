import type { VueChapterDef } from './types'

export const VUE_BATCH_03: VueChapterDef[] = [
  {
    slug: 'components-sfc',
    groupKey: 'vue-components',
    sortOrder: 11,
    titleBn: 'কম্পোনেন্টস ও Single-File Components (.vue)',
    titleEn: 'Vue Components & Single-File Components (.vue)',
    shortTitleBn: 'Components ও SFC (.vue)',
    shortTitleEn: 'Components & SFC',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় একটি বাড়ি কি একটাই বিশাল ইট দিয়ে বানানো হয়? মোটেও না—ছোট ছোট একই মাপের ইট, দরজা আর জানালা জুড়ে পুরো বাড়ি তৈরি হয়। Vue-তেও বিশাল ওয়েব অ্যাপকে ছোট, পুনর্ব্যবহারযোগ্য অংশে ভাগ করাকে বলে **Component (কম্পোনেন্ট)**।

একটি প্রোডাক্ট কার্ড, নেভবার, বা লাইক বাটন একবার বানিয়ে নিলে সাইটের যেকোনো পেজে যতবার খুশি ব্যবহার করা যায়!

## Single-File Component (\`.vue\`) কী?

Vite বা আসল Vue প্রজেক্টে প্রতিটি কম্পোনেন্ট আলাদা **\`.vue\`** ফাইলে থাকে, যেখানে তিনটি অংশ একসাথে সাজানো থাকে:

\`\`\`html
<!-- CourseCard.vue (Vite SFC উদাহরণ) -->
<script setup>
import { ref } from 'vue'
const enrolled = ref(false)
</script>

<template>
  <article class="card">
    <h3>Vue 3 Mastery</h3>
    <button @click="enrolled = !enrolled">
      {{ enrolled ? 'Enrolled ✓' : 'Join Now' }}
    </button>
  </article>
</template>

<style scoped>
.card { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }
</style>
\`\`\`

- **\`<script setup>\`** → লজিক, রিঅ্যাক্টিভ স্টেট এবং ফাংশন।
- **\`<template>\`** → এইচটিএমএল মার্কআপ।
- **\`<style scoped>\`** → কেবল এই কম্পোনেন্টের নিজস্ব CSS (বাইরের কোনো কম্পোনেন্টে ছড়াবে না!)।

## TryIt: একাধিক পুনর্ব্যবহারযোগ্য \`<skill-badge>\` কম্পোনেন্ট

নিচের লাইভ উদাহরণে আমরা \`app.component()\` দিয়ে একটি স্বাধীন কম্পোনেন্ট রেজিস্টার করেছি—লক্ষ্য করো, তিনটি বাটনই নিজের নিজের **আলাদা (\`isolated\`)** ক্লিক কাউন্টার ধরে রাখে!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="sfcApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h4 style="margin:0 0 10px;">ক্লিক করে নিজস্ব স্টেট পরীক্ষা করো:</h4>
  <div style="display:flex;gap:8px;flex-wrap:wrap;">
    <skill-badge></skill-badge>
    <skill-badge></skill-badge>
    <skill-badge></skill-badge>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({});

  app.component('skill-badge', {
    setup() {
      const likes = ref(0);
      return { likes };
    },
    template: \`
      <button
        type="button"
        @click="likes++"
        style="padding:7px 12px;border-radius:8px;border:1px solid #0284c7;background:#ffffff;color:#0f172a;cursor:pointer;font-weight:600;"
      >
        ♥ Vote ({{ likes }})
      </button>
    \`
  });

  app.mount('#sfcApp');
</script>
\`\`\`

[[warn]]
**ব্রাউজার DOM-এ Self-Closing ট্যাগ এড়িয়ে চলো:** \`.vue\` SFC ফাইলে \`<SkillBadge />\` লেখা দারুণ কাজ করে, কিন্তু সরাসরি ব্রাউজারের HTML-এর ভেতর (CDN মোডে) ব্রাউজার কাস্টম ট্যাগকে self-closing হিসেবে চিনতে পারে না—ফলে সবসময় kebab-case-এ খোলা ও বন্ধ ট্যাগ লিখবে: \`<skill-badge></skill-badge>\`।
[[/warn]]

[[tip]]
খেয়াল করে দেখো—তিনটি \`<skill-badge>\` পাশাপাশি থাকলেও প্রথমটিতে ক্লিক করলে দ্বিতীয় বা তৃতীয়টির \`likes\` বাড়ে না! কারণ প্রতিটি কম্পোনেন্ট ইনস্ট্যান্সের জন্য Vue \`setup()\` ফাংশন নতুন করে চালায়।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Large interfaces become unmanageable if every card, modal, and button lives inside one giant file. **Components** break a UI into self-contained, reusable building blocks—each holding its own markup, logic, and optional styles.

## Anatomy of a Single-File Component (\`.vue\`)

In real Vite + Vue projects, each component lives in a \`.vue\` file combining three co-located blocks:

\`\`\`html
<!-- CourseCard.vue (Vite SFC) -->
<script setup>
import { ref } from 'vue'
const enrolled = ref(false)
</script>

<template>
  <article class="card">
    <h3>Vue 3 Mastery</h3>
    <button @click="enrolled = !enrolled">
      {{ enrolled ? 'Enrolled ✓' : 'Join Now' }}
    </button>
  </article>
</template>

<style scoped>
.card { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }
</style>
\`\`\`

- **\`<script setup>\`** compiles cleanly into the component’s \`setup()\` function with zero boilerplate \`return {}\`.
- **\`<style scoped>\`** attaches a unique data attribute so CSS rules never leak into sibling components.

## TryIt: Reusable Component Instances with Isolated State

Register a reusable \`<skill-badge>\` component via \`app.component()\`. Click each button—notice that every instance maintains completely independent state:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="sfcApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h4 style="margin:0 0 10px;">Each component keeps isolated state:</h4>
  <div style="display:flex;gap:8px;flex-wrap:wrap;">
    <skill-badge></skill-badge>
    <skill-badge></skill-badge>
    <skill-badge></skill-badge>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({});

  app.component('skill-badge', {
    setup() {
      const likes = ref(0);
      return { likes };
    },
    template: \`
      <button
        type="button"
        @click="likes++"
        style="padding:7px 12px;border-radius:8px;border:1px solid #0284c7;background:#ffffff;color:#0f172a;cursor:pointer;font-weight:600;"
      >
        ♥ Vote ({{ likes }})
      </button>
    \`
  });

  app.mount('#sfcApp');
</script>
\`\`\`

[[warn]]
**In-DOM HTML Templates vs \`.vue\` Files:** Inside compiled \`.vue\` SFCs, PascalCase self-closing tags like \`<SkillBadge />\` are standard. Inside raw browser HTML (CDN mode), HTML parsers do not recognize custom self-closing tags—always write explicit closing kebab-case tags: \`<skill-badge></skill-badge>\`.
[[/warn]]

[[tip]]
Each mounted \`<skill-badge>\` runs its own fresh \`setup()\` call, ensuring button clicks never accidentally overwrite another badge’s counter.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `.vue` Single-File Component-এ `<style scoped>` ব্যবহারের প্রধান সুবিধা কী?',
        questionEn: 'What is the main purpose of adding `scoped` to `<style scoped>` in a `.vue` file?',
        explanationBn: '`scoped` দিলে CSS নিয়মগুলো শুধু ওই নির্দিষ্ট কম্পোনেন্টের এলিমেন্টেই সীমাবদ্ধ থাকে, অন্য কম্পোনেন্টের স্টাইল নষ্ট করে না।',
        explanationEn: '`scoped` isolates CSS rules to that specific component so classes never collide with other components.',
        options: [
          { textBn: 'CSS শুধু ওই কম্পোনেন্টের ভেতরেই সীমাবদ্ধ থাকে', textEn: 'Styles apply strictly to that component without leaking out', isCorrect: true },
          { textBn: 'CSS ফাইলটি ইন্টারনেট ছাড়াই ডাউনলোড হয়', textEn: 'Styles compile into JavaScript variables', isCorrect: false },
          { textBn: 'সব গ্লোবাল HTML ট্যাগ মুছে যায়', textEn: 'All parent styles are deleted', isCorrect: false },
          { textBn: 'এটি ছাড়া `<template>` রেন্ডার হয় না', textEn: 'Templates fail to mount without it', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই `<like-button></like-button>` কম্পোনেন্ট পেজে ৩ বার বসালে স্টেটের কী আচরণ দেখা যায়?',
        questionEn: 'When the same `<like-button></like-button>` component is rendered three times, how is its state managed?',
        explanationBn: 'প্রতিটি কম্পোনেন্ট ইনস্ট্যান্সের নিজস্ব আলাদা স্টেট তৈরি হয়—একটির মান বদলালে অন্যগুলোর মান বদলায় না।',
        explanationEn: 'Every component instance gets its own isolated reactive state returned from `setup()`.',
        options: [
          { textBn: 'প্রতিটি বাটনের নিজস্ব আলাদা স্টেট থাকে', textEn: 'Each instance keeps independent reactive state', isCorrect: true },
          { textBn: 'তিনটিরই একই গ্লোবাল সংখ্যা দেখায়', textEn: 'All three share one shared global count', isCorrect: false },
          { textBn: 'দ্বিতীয় ও তৃতীয় বাটন কাজ করে না', textEn: 'Only the first instance is interactive', isCorrect: false },
          { textBn: 'Vue একই নামে একাধিক কম্পোনেন্ট অনুমোদন করে না', textEn: 'Vue forbids reusing the same component twice', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'props-validation',
    groupKey: 'vue-components',
    sortOrder: 12,
    titleBn: 'Props ও One-Way Data Flow (defineProps)',
    titleEn: 'Vue Props & One-Way Data Flow',
    shortTitleBn: 'Props ও Data Flow',
    shortTitleEn: 'Props & Validation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার রেস্তোরাঁয় মালিক (Parent) প্রতিটি টেবিলে মেনুকার্ড (**\`Props\`**) পাঠান। টেবিলের অতিথি মেনু পড়তে পারেন, কিন্তু কলম দিয়ে নিজের ইচ্ছামতো প্রিন্ট করা দাম বদলে ফেলতে পারেন না!

Vue-তে প্যারেন্ট কম্পোনেন্ট থেকে চাইল্ড কম্পোনেন্টে ডেটা পাঠানোর মাধ্যমই হলো **\`Props\`**, আর এই ডেটা সবসময় **একমুখী (One-Way Down)** প্রবাহিত হয়—প্যারেন্ট বদলালে চাইল্ড আপডেট হবে, কিন্তু চাইল্ড সরাসরি \`props\` মিউটেট করবে না।

## \`.vue\` SFC-তে \`defineProps\` টাইপ ও ডিফল্ট ভ্যালিডেশন

\`\`\`html
<script setup>
const props = defineProps({
  title: { type: String, required: true },
  price: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true }
})
</script>

<template>
  <div>{{ title }} — ৳{{ price }}</div>
</template>
\`\`\`

- স্ট্রিং পাঠাতে সাধারণ অ্যাট্রিবিউট (\`title="Vue 3"\`), আর আসল **সংখ্যা, বুলিয়ান বা ভেরিয়েবল** পাঠাতে **\`:price="490"\`** (\`v-bind\`) ব্যবহার করবে!

## TryIt: স্ট্যাটিক ও ডাইনামিক Props কার্ড

নিচে প্যারেন্ট অ্যাপ থেকে চাইল্ড \`<course-card>\`-এ \`:title\`, \`:price\`, ও \`:discount\` প্রপস পাঠানো হয়েছে—প্যারেন্টের ডিসকাউন্ট বাটন চাপলেই চাইল্ড কার্ডগুলো অটো আপডেট হচ্ছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="propsApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong>কোর্স তালিকা (ডিসকাউন্ট: {{ discount }}%)</strong>
    <button type="button" @click="discount = discount === 0 ? 20 : 0" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
      Toggle 20% Off
    </button>
  </div>

  <div style="display:grid;gap:8px;">
    <course-card title="Vue 3 Fundamentals" :price="500" :discount="discount"></course-card>
    <course-card title="Pinia State Mastery" :price="800" :discount="discount" badge="Popular"></course-card>
  </div>
</div>

<script>
  const { createApp, ref, computed } = Vue;
  const app = createApp({
    setup() {
      const discount = ref(0);
      return { discount };
    }
  });

  app.component('course-card', {
    props: {
      title: { type: String, required: true },
      price: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      badge: { type: String, default: 'Course' }
    },
    setup(props) {
      const finalPrice = computed(() => Math.round(props.price * (1 - props.discount / 100)));
      return { finalPrice };
    },
    template: \`
      <div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#ffffff;color:#0f172a;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span style="font-size:11px;padding:2px 6px;border-radius:4px;background:#dcfce7;color:#14532d;font-weight:600;">{{ badge }}</span>
          <div style="font-weight:600;margin-top:4px;">{{ title }}</div>
        </div>
        <strong style="color:#15803d;">৳{{ finalPrice }}</strong>
      </div>
    \`
  });

  app.mount('#propsApp');
</script>
\`\`\`

[[warn]]
**কখনো চাইল্ড থেকে \`props.price = 100\` লিখবে না!** প্রপসগুলো Read-Only। কোনো প্রপের ওপর ভিত্তি করে নতুন মান তৈরি করতে হলে \`computed(() => ...)\` ব্যবহার করবে, অথবা শুরুতে কেবল প্রাথমিক মান হিসেবে কপি করে নিতে হলে \`const localCount = ref(props.initialCount)\` লিখবে।
[[/warn]]

[[tip]]
স্ট্রিং ছাড়া বাকি সবকিছু যেমন সংখ্যা (\`:count="5"\`), বুলিয়ান (\`:disabled="false"\`) বা অবজেক্ট পাঠাতে অবশ্যই নামের আগে কোলন (\`:\`) দেবে—নইলে \`count="5"\` স্ট্রিং \`"5"\` হয়ে চলে যাবে!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Props pass data **downward** from a parent component to a child component. Vue enforces a strict **one-way data flow**: whenever the parent updates a prop, the child automatically re-renders with the fresh value, and the child must never mutate incoming props directly.

## Declaring & Validating Props (\`defineProps\`)

In \`.vue\` SFCs, declare expected prop types, defaults, and required constraints via \`defineProps()\`:

\`\`\`html
<script setup>
const props = defineProps({
  title: { type: String, required: true },
  price: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true }
})
</script>

<template>
  <div>{{ title }} — \${{ price }}</div>
</template>
\`\`\`

- Static attributes like \`title="Vue 3"\` pass plain **strings**.
- Use \`v-bind\` shorthand (**\`:price="50"\`** or **\`:in-stock="false"\`**) whenever passing numbers, booleans, arrays, or reactive state.

## TryIt: Reactive Props Driving Derived Card Pricing

Toggle the parent’s \`discount\` below and watch every child \`<course-card>\` recompute its discounted price while keeping props strictly read-only:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="propsApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong>Courses (Discount: {{ discount }}%)</strong>
    <button type="button" @click="discount = discount === 0 ? 20 : 0" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
      Toggle 20% Off
    </button>
  </div>

  <div style="display:grid;gap:8px;">
    <course-card title="Vue 3 Fundamentals" :price="50" :discount="discount"></course-card>
    <course-card title="Pinia State Mastery" :price="80" :discount="discount" badge="Popular"></course-card>
  </div>
</div>

<script>
  const { createApp, ref, computed } = Vue;
  const app = createApp({
    setup() {
      const discount = ref(0);
      return { discount };
    }
  });

  app.component('course-card', {
    props: {
      title: { type: String, required: true },
      price: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      badge: { type: String, default: 'Course' }
    },
    setup(props) {
      const finalPrice = computed(() => Math.round(props.price * (1 - props.discount / 100)));
      return { finalPrice };
    },
    template: \`
      <div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#ffffff;color:#0f172a;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span style="font-size:11px;padding:2px 6px;border-radius:4px;background:#dcfce7;color:#14532d;font-weight:600;">{{ badge }}</span>
          <div style="font-weight:600;margin-top:4px;">{{ title }}</div>
        </div>
        <strong style="color:#15803d;">\${{ finalPrice }}</strong>
      </div>
    \`
  });

  app.mount('#propsApp');
</script>
\`\`\`

[[warn]]
**Never Mutate Props Directly:** Writing \`props.price = 0\` inside a child component triggers a runtime warning and violates one-way data flow. Derive adjusted values via \`computed(() => ...)\` or emit an event asking the parent to update state.
[[/warn]]

[[tip]]
Always bind non-string literals with a colon (\`:price="50"\`, \`:active="true"\`). Writing \`price="50"\` without \`:\` passes the string \`"50"\`, failing \`type: Number\` validation.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'চাইল্ড কম্পোনেন্টে আসল JavaScript সংখ্যা `42` (স্ট্রিং নয়) হিসেবে প্রপস পাঠাতে কোন সিনট্যাক্স সঠিক?',
        questionEn: 'Which syntax passes `42` as an actual JavaScript `Number` prop rather than a string?',
        explanationBn: '`:count="42"` (`v-bind`) ব্যবহার করলে Vue এক্সপ্রেশনটিকে জাভাস্ক্রিপ্ট সংখ্যা হিসেবে মূল্যায়ন করে পাঠায়।',
        explanationEn: 'Using `:count="42"` evaluates `42` as a JavaScript number expression rather than an HTML string attribute.',
        options: [
          { textBn: '<item-box :count="42"></item-box>', textEn: '<item-box :count="42"></item-box>', isCorrect: true },
          { textBn: '<item-box count="42"></item-box>', textEn: '<item-box count="42"></item-box>', isCorrect: false },
          { textBn: '<item-box @count="42"></item-box>', textEn: '<item-box @count="42"></item-box>', isCorrect: false },
          { textBn: '<item-box v-model="42"></item-box>', textEn: '<item-box v-model="42"></item-box>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্যারেন্ট থেকে আসা কোনো prop-এর মান পরিবর্তন করে দেখাতে চাইলে চাইল্ড কম্পোনেন্টে কোনটি করা উচিত?',
        questionEn: 'If a child component needs to format or transform an incoming prop without mutating it, what should it use?',
        explanationBn: 'প্রপস Read-Only; তাই প্রপের ওপর নির্ভর করে `computed()` তৈরি করা সবচেয়ে পরিষ্কার ও নিরাপদ উপায়।',
        explanationEn: 'Since props are read-only, define a `computed()` property that derives the formatted value from `props`.',
        options: [
          { textBn: 'computed() ব্যবহার করে নতুন মান তৈরি করা', textEn: 'Create a computed() property derived from the prop', isCorrect: true },
          { textBn: 'সরাসরি props.value = নতুন মান লেখা', textEn: 'Overwrite props directly inside setup()', isCorrect: false },
          { textBn: 'প্রপটিকে delete করে দেওয়া', textEn: 'Delete the prop key on mount', isCorrect: false },
          { textBn: 'আলাদা HTML ফাইল খোলা', textEn: 'Reload the entire page', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'events-emit',
    groupKey: 'vue-components',
    sortOrder: 13,
    titleBn: 'কাস্টম ইভেন্ট (defineEmits ও emit)',
    titleEn: 'Vue Custom Events (defineEmits & emit)',
    shortTitleBn: 'Custom Events (emit)',
    shortTitleEn: 'Custom Events (emit)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আগের অধ্যায়ে দেখলে প্যারেন্ট থেকে চাইল্ডে ডেটা নামে **\`Props\`** দিয়ে। কিন্তু উল্টোটা—চাইল্ড কম্পোনেন্টের বাটনে ক্লিক করলে প্যারেন্ট কীভাবে জানবে?

ধরো হোটেলের রুমে বসে অতিথি সার্ভিস বেল বাজালেন—অতিথি নিজে রান্নাঘরের হিসাব বদলান না, তিনি শুধু **সংকেত (Event)** পাঠান; রিসেপশন বা প্যারেন্ট সেই সংকেত শুনে কাজ করে! Vue-তে চাইল্ড থেকে প্যারেন্টে সংকেত ও ডেটা পাঠানোর নিয়ম হলো **\`emit()\`**।

## \`.vue\` SFC-তে \`defineEmits\` ব্যবহার

\`\`\`html
<script setup>
const emit = defineEmits(['addToCart'])

function handleBuy() {
  emit('addToCart', { id: 101, name: 'Vue Guide', price: 250 })
}
</script>

<template>
  <button @click="handleBuy">+ Add to Cart</button>
</template>
\`\`\`

আর প্যারেন্ট কম্পোনেন্ট \`@add-to-cart="onAdd"\` লিখে সেই ইভেন্ট শুনে ফেলে!

## TryIt: প্রোডাক্ট আইটেম থেকে প্যারেন্ট কার্টে \`emit\`

নিচের \`<snack-item>\` বাটনগুলোতে ক্লিক করো—প্রতিটি চাইল্ড কম্পোনেন্ট \`emit('select-snack', item)\` ফায়ার করে প্যারেন্টের মোট বিল ও কার্টে পণ্য যোগ করছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="emitApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="padding:10px;border-radius:8px;background:#dcfce7;color:#14532d;margin-bottom:10px;display:flex;justify-content:space-between;">
    <span>কার্টে আইটেম: <strong>{{ cart.length }}</strong></span>
    <span>মোট বিল: <strong>৳{{ totalBill }}</strong></span>
  </div>

  <div style="display:grid;gap:8px;margin-bottom:10px;">
    <snack-item name="চা ও বিস্কুট" :price="30" @add-item="handleAdd"></snack-item>
    <snack-item name="চিকেন রোল" :price="90" @add-item="handleAdd"></snack-item>
  </div>

  <button type="button" v-if="cart.length" @click="cart = []" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;font-size:12px;">
    Clear Cart
  </button>
</div>

<script>
  const { createApp, ref, computed } = Vue;
  const app = createApp({
    setup() {
      const cart = ref([]);
      function handleAdd(payload) {
        cart.value.push(payload);
      }
      const totalBill = computed(() => cart.value.reduce((s, item) => s + item.price, 0));
      return { cart, handleAdd, totalBill };
    }
  });

  app.component('snack-item', {
    props: { name: String, price: Number },
    emits: ['add-item'],
    setup(props, { emit }) {
      function addNow() {
        emit('add-item', { name: props.name, price: props.price });
      }
      return { addNow };
    },
    template: \`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
        <span>{{ name }} — <strong>৳{{ price }}</strong></span>
        <button type="button" @click="addNow" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Add</button>
      </div>
    \`
  });

  app.mount('#emitApp');
</script>
\`\`\`

[[warn]]
**ইভেন্টের নামে কেসিং সতর্কতা:** \`emits: ['add-item']\` (kebab-case) ব্যবহার করা HTML ও \`.vue\` সবখানেই নিরাপদ। সরাসরি HTML DOM টেমপ্লেটে \`@addItem\` লিখলে ব্রাউজার সব ছোট হাতের \`@additem\` বানিয়ে দেয়—তাই লিসেনার লেখার সময় সবসময় \`@add-item\` ব্যবহার করবে!
[[/warn]]

[[tip]]
\`emit('add-item', payload)\`-এর দ্বিতীয় আর্গুমেন্ট হিসেবে অবজেক্ট বা একাধিক ডেটা পাঠানো যায়—প্যারেন্টের হ্যান্ডলার ফাংশনে সেটি প্রথম প্যারামিটার হিসেবে পৌঁছে যায়।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `While **props** send data down from parent to child, **custom events (\`emit\`)** notify the parent when something happens inside a child—completing the **"Props down, Events up"** loop.

## Declaring Events with \`defineEmits\`

In a \`.vue\` SFC, declare emitted event names with \`defineEmits()\` so tooling and runtime validation know what the child can fire:

\`\`\`html
<script setup>
const emit = defineEmits(['addToCart'])

function handleBuy() {
  emit('addToCart', { id: 101, name: 'Vue Guide', price: 25 })
}
</script>

<template>
  <button @click="handleBuy">+ Add to Cart</button>
</template>
\`\`\`

The parent then listens with \`@add-to-cart="handleAdd"\` and receives the emitted payload as its argument.

## TryIt: Child Cart Items Emitting Payloads to Parent

Click **+ Add** on each \`<snack-item>\`—each child calls \`emit('add-item', { name, price })\`, updating the parent’s cart count and computed total:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="emitApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="padding:10px;border-radius:8px;background:#dcfce7;color:#14532d;margin-bottom:10px;display:flex;justify-content:space-between;">
    <span>Cart Items: <strong>{{ cart.length }}</strong></span>
    <span>Total: <strong>\${{ totalBill }}</strong></span>
  </div>

  <div style="display:grid;gap:8px;margin-bottom:10px;">
    <snack-item name="Green Tea" :price="4" @add-item="handleAdd"></snack-item>
    <snack-item name="Chicken Wrap" :price="9" @add-item="handleAdd"></snack-item>
  </div>

  <button type="button" v-if="cart.length" @click="cart = []" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;font-size:12px;">
    Clear Cart
  </button>
</div>

<script>
  const { createApp, ref, computed } = Vue;
  const app = createApp({
    setup() {
      const cart = ref([]);
      function handleAdd(payload) {
        cart.value.push(payload);
      }
      const totalBill = computed(() => cart.value.reduce((s, item) => s + item.price, 0));
      return { cart, handleAdd, totalBill };
    }
  });

  app.component('snack-item', {
    props: { name: String, price: Number },
    emits: ['add-item'],
    setup(props, { emit }) {
      function addNow() {
        emit('add-item', { name: props.name, price: props.price });
      }
      return { addNow };
    },
    template: \`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
        <span>{{ name }} — <strong>\${{ price }}</strong></span>
        <button type="button" @click="addNow" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Add</button>
      </div>
    \`
  });

  app.mount('#emitApp');
</script>
\`\`\`

[[warn]]
**Event Naming in HTML Templates:** HTML attributes are case-insensitive. When listening inside DOM templates, always use kebab-case like \`@add-item\` and register \`emits: ['add-item']\` so events never silently miss due to lowercase conversion.
[[/warn]]

[[tip]]
Pass structured payloads as extra arguments to \`emit('add-item', payload)\` so the parent stays the single source of truth for cart state.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Vue-তে চাইল্ড কম্পোনেন্ট থেকে প্যারেন্ট কম্পোনেন্টে তথ্য ও অ্যাকশন জানানোর সঠিক পদ্ধতি কোনটি?',
        questionEn: 'Which pattern is the standard Vue way for a child component to communicate updates back up to its parent?',
        explanationBn: 'Vue-তে "Props down, Events up" নীতি মেনে চাইল্ড থেকে প্যারেন্টে `emit()` দিয়ে কাস্টম ইভেন্ট পাঠানো হয়।',
        explanationEn: 'Vue follows "Props down, Events up"—children notify parents by emitting custom events via `emit()`.',
        options: [
          { textBn: 'emit() দিয়ে কাস্টম ইভেন্ট ফায়ার করা', textEn: 'Emitting custom events upward via emit()', isCorrect: true },
          { textBn: 'চাইল্ডের ভেতর props সরাসরি বদলে ফেলা', textEn: 'Mutating incoming props directly', isCorrect: false },
          { textBn: 'document.body.innerHTML বদলানো', textEn: 'Overwriting document.body.innerHTML', isCorrect: false },
          { textBn: 'গ্লোবাল window ভেরিয়েবল দিয়ে রিলোড করা', textEn: 'Reloading the browser tab', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'চাইল্ড কম্পোনেন্ট `emit("save-note", { id: 7 })` পাঠালে প্যারেন্ট কীভাবে সেই `{ id: 7 }` অবজেক্টটি ধরবে?',
        questionEn: 'When a child runs `emit("save-note", { id: 7 })`, how does the parent receive `{ id: 7 }`?',
        explanationBn: 'প্যারেন্ট টেমপ্লেটে `@save-note="onSave"` লিখলে `onSave(note)` ফাংশনের প্রথম আর্গুমেন্টে `{ id: 7 }` চলে আসে।',
        explanationEn: 'Listening with `@save-note="onSave"` passes `{ id: 7 }` directly as the first argument to `onSave(payload)`.',
        options: [
          { textBn: '@save-note="onSave" হ্যান্ডলারের প্রথম প্যারামিটারে', textEn: 'As the first argument to `@save-note="onSave"`', isCorrect: true },
          { textBn: 'computed() ফাংশনের ভেতর থেকে', textEn: 'Inside a computed() getter automatically', isCorrect: false },
          { textBn: 'onUnmounted() কলব্যাকের ভেতর', textEn: 'Inside onUnmounted()', isCorrect: false },
          { textBn: 'v-for লুপ দিয়ে', textEn: 'Using a v-for loop', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'component-v-model',
    groupKey: 'vue-components',
    sortOrder: 14,
    titleBn: 'কম্পোনেন্ট v-model ও defineModel()',
    titleEn: 'Vue Component v-model & defineModel()',
    shortTitleBn: 'Component v-model',
    shortTitleEn: 'Component v-model',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ \`<input v-model="text">\`-এর মতো নিজের বানানো স্টার রেটিং বা সার্চ বক্স কম্পোনেন্টেও কি **\`<star-rating v-model="rating">\`** লেখা যায়? অবশ্যই!

আসলে কম্পোনেন্টের ওপর \`v-model="rating"\` লিখলে Vue ভেতরে ভেতরে দুটো কাজ একসাথে করে:
1. চাইল্ডকে \`:model-value="rating"\` (**Prop**) পাঠায়,
2. আর চাইল্ড যখন \`emit('update:modelValue', newVal)\` করে, তখন প্যারেন্টের \`rating\` নিজেই আপডেট হয়ে যায়!

## আধুনিক Vue 3.4+ SFC শর্টকাট: \`defineModel()\`

Vite বা \`.vue\` ফাইলে এখন আর হাতে \`defineProps\` + \`defineEmits\` আলাদা লিখতে হয় না—মাত্র এক লাইনের **\`defineModel()\`** সব করে দেয়:

\`\`\`html
<!-- StarRating.vue (Vue 3.4+ SFC) -->
<script setup>
const model = defineModel({ default: 0 })
</script>

<template>
  <button v-for="n in 5" :key="n" @click="model = n">
    {{ n <= model ? '★' : '☆' }}
  </button>
</template>
\`\`\`

## TryIt: কাস্টম \`<star-rating v-model="rating">\` কম্পোনেন্ট

নিচের লাইভ উদাহরণে (ব্রাউজার CDN মোডে \`modelValue\` + \`update:modelValue\` চুক্তি ব্যবহার করে) স্টারে ক্লিক করে প্যারেন্টের \`rating\` লাইভ বদলাতে দেখো—আবার Reset বাটনে প্যারেন্ট থেকেও চাইল্ড আপডেট হয়!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="vmodelCompApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 8px;">তোমার দেওয়া রেটিং: <strong>{{ rating }} / 5</strong></p>
  <star-rating v-model="rating"></star-rating>
  <div style="margin-top:10px;">
    <button type="button" @click="rating = 5" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;margin-right:6px;">Set 5 Stars</button>
    <button type="button" @click="rating = 0" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Reset (0)</button>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const rating = ref(3);
      return { rating };
    }
  });

  app.component('star-rating', {
    props: { modelValue: { type: Number, default: 0 } },
    emits: ['update:modelValue'],
    template: \`
      <div style="display:flex;gap:6px;">
        <button
          v-for="star in 5"
          :key="star"
          type="button"
          @click="$emit('update:modelValue', star)"
          :style="{
            padding: '6px 10px',
            fontSize: '18px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            background: star <= modelValue ? '#fef08a' : '#ffffff',
            color: star <= modelValue ? '#854d0e' : '#64748b',
            cursor: 'pointer'
          }"
        >
          {{ star <= modelValue ? '★' : '☆' }}
        </button>
      </div>
    \`
  });

  app.mount('#vmodelCompApp');
</script>
\`\`\`

[[tip]]
একাধিক \`v-model\` চাইলে নাম দিয়ে ব্যবহার করা যায়—যেমন \`:first-name\` ও \`:last-name\` এর জন্য \`v-model:first-name="first"\` এবং SFC-তে \`const first = defineModel('firstName')\`!
[[/tip]]

[[warn]]
\`update:modelValue\` নামের মাঝের কোলন (\`:\`) আর \`V\`-এর বড় হাতের অক্ষর হুবহু মিলতে হবে—ভুলে \`update-modelValue\` লিখলে প্যারেন্টের \`v-model\` আপডেট হবে না।
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `Just like native \`<input v-model="text">\`, your custom components—such as star ratings, date pickers, or search inputs—can support \`v-model\` directly! Under the hood, \`<star-rating v-model="rating">\` expands to passing a \`modelValue\` prop and listening for an \`update:modelValue\` event.

## Vue 3.4+ SFC Macro: \`defineModel()\`

Inside \`.vue\` Single-File Components, **\`defineModel()\`** eliminates manual prop and emit wiring in one line:

\`\`\`html
<!-- StarRating.vue (Vue 3.4+ SFC) -->
<script setup>
const model = defineModel({ default: 0 })
</script>

<template>
  <button v-for="n in 5" :key="n" @click="model = n">
    {{ n <= model ? '★' : '☆' }}
  </button>
</template>
\`\`\`

Reading \`model.value\` reads the prop; assigning \`model.value = n\` automatically emits \`update:modelValue\`.

## TryIt: Custom \`<star-rating v-model="rating">\` Component

Click any star inside the child component or click the parent’s Reset/Set buttons—both directions stay seamlessly synchronized:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="vmodelCompApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 8px;">Your rating: <strong>{{ rating }} / 5</strong></p>
  <star-rating v-model="rating"></star-rating>
  <div style="margin-top:10px;">
    <button type="button" @click="rating = 5" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;margin-right:6px;">Set 5 Stars</button>
    <button type="button" @click="rating = 0" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">Reset (0)</button>
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const rating = ref(3);
      return { rating };
    }
  });

  app.component('star-rating', {
    props: { modelValue: { type: Number, default: 0 } },
    emits: ['update:modelValue'],
    template: \`
      <div style="display:flex;gap:6px;">
        <button
          v-for="star in 5"
          :key="star"
          type="button"
          @click="$emit('update:modelValue', star)"
          :style="{
            padding: '6px 10px',
            fontSize: '18px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            background: star <= modelValue ? '#fef08a' : '#ffffff',
            color: star <= modelValue ? '#854d0e' : '#64748b',
            cursor: 'pointer'
          }"
        >
          {{ star <= modelValue ? '★' : '☆' }}
        </button>
      </div>
    \`
  });

  app.mount('#vmodelCompApp');
</script>
\`\`\`

[[tip]]
Need multiple bindings on one component (like \`v-model:first-name\` and \`v-model:last-name\`)? Pass the model name to \`defineModel('firstName')\`.
[[/tip]]

[[warn]]
When implementing component \`v-model\` manually without \`defineModel()\`, the event name must match \`update:modelValue\` exactly (with colon and camelCase \`V\`).
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কাস্টম কম্পোনেন্টে ডিফল্টভাবে `v-model="count"` ব্যবহার করলে চাইল্ড কোন prop ও কোন event পায়?',
        questionEn: 'By default in Vue 3, which prop and event pair backs `<my-counter v-model="count">`?',
        explanationBn: 'ডিফল্ট `v-model` চাইল্ডে `modelValue` প্রপ পাঠায় এবং `update:modelValue` ইভেন্ট শুনে প্যারেন্টের মান আপডেট করে।',
        explanationEn: 'Component `v-model` binds to the `modelValue` prop and listens for the `update:modelValue` event.',
        options: [
          { textBn: 'prop: modelValue এবং event: update:modelValue', textEn: 'prop: modelValue and event: update:modelValue', isCorrect: true },
          { textBn: 'prop: value এবং event: input', textEn: 'prop: value and event: input', isCorrect: false },
          { textBn: 'prop: model এবং event: change', textEn: 'prop: model and event: change', isCorrect: false },
          { textBn: 'prop: count এবং event: onCount', textEn: 'prop: count and event: onCount', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Vue 3.4+ `.vue` ফাইলে `modelValue` প্রপ ও `update:modelValue` ইমিট এক লাইনে লেখার আধুনিক ম্যাক্রো কোনটি?',
        questionEn: 'Which Vue 3.4+ macro replaces manual `modelValue` prop + `update:modelValue` emit boilerplate in `.vue` files?',
        explanationBn: '`defineModel()` ব্যবহার করলে এক লাইনেই read/write রিঅ্যাক্টিভ রেফ পাওয়া যায়।',
        explanationEn: '`defineModel()` creates a two-way reactive ref synced with the parent automatically.',
        options: [
          { textBn: 'defineModel()', textEn: 'defineModel()', isCorrect: true },
          { textBn: 'defineWatch()', textEn: 'defineWatch()', isCorrect: false },
          { textBn: 'useModelRef()', textEn: 'useModelRef()', isCorrect: false },
          { textBn: 'vBindModel()', textEn: 'vBindModel()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'fallthrough-attrs',
    groupKey: 'vue-components',
    sortOrder: 15,
    titleBn: 'Fallthrough Attributes ও inheritAttrs',
    titleEn: 'Vue Fallthrough Attributes & $attrs',
    shortTitleBn: 'Fallthrough Attributes',
    shortTitleEn: 'Fallthrough Attrs',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি \`<fancy-input>\` কম্পোনেন্ট বানালে, কিন্তু \`props\`-এ \`placeholder\` বা \`disabled\` ডিক্লেয়ার করোনি। তারপরও প্যারেন্ট থেকে লিখলে:

\`\`\`html
<fancy-input placeholder="তোমার ইমেইল" class="highlight" />
\`\`\`

বিস্ময়কর ব্যাপার হলো—\`props\` বা \`emits\`-এ ডিক্লেয়ার করা না থাকলেও Vue এই অ্যাট্রিবিউটগুলোকে চুপচাপ চাইল্ড কম্পোনেন্টের **রুট এলিমেন্টে** জুড়ে দেয়! একে বলে **Fallthrough Attributes** (এবং চাইল্ডের নিজস্ব \`class\` ও প্যারেন্টের \`class\` মিলে গিয়ে **একসাথে যুক্ত (merge)** হয়)।

## কখন \`inheritAttrs: false\` ও \`v-bind="$attrs"\` লাগে?

ধরো তোমার \`<fancy-input>\`-এর রুট এলিমেন্ট হলো \`<div>\` আর আসল \`<input>\` আছে তার ভেতরে! তখন \`placeholder="Email"\` বা \`maxlength="12"\` যদি বাইরের \`<div>\`-এ বসে যায়, কোনো কাজেই আসবে না!

সমাধান হলো:
1. \`inheritAttrs: false\` দিয়ে রুট \`<div>\`-এ যাওয়া বন্ধ করা,
2. আর ভেতরের \`<input v-bind="$attrs">\`-এ অ্যাট্রিবিউটগুলো পাঠিয়ে দেওয়া!

## TryIt: রুট \`<div>\` এড়িয়ে ভেতরের \`<input>\`-এ \`$attrs\` পাঠানো

নিচে প্যারেন্ট থেকে পাঠানো \`placeholder\`, \`maxlength="10"\`, ও \`:disabled="isLocked"\` বাইরের \`<label>\` র‍্যাপারে না গিয়ে সোজা ভেতরের \`<input v-bind="$attrs">\`-এ বসে যাচ্ছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="attrsApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <fancy-input
    label="ইউজারনেম (সর্বোচ্চ ১০ অক্ষর)"
    placeholder="যেমন: naiem_dev"
    maxlength="10"
    :disabled="locked"
    style="border:2px solid #0284c7;background:#ffffff;color:#0f172a;"
  ></fancy-input>

  <button type="button" @click="locked = !locked" style="margin-top:10px;padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
    {{ locked ? 'Unlock Input' : 'Lock (disabled) Input' }}
  </button>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const locked = ref(false);
      return { locked };
    }
  });

  app.component('fancy-input', {
    inheritAttrs: false,
    props: { label: String },
    template: \`
      <div style="display:grid;gap:4px;">
        <span style="font-size:13px;font-weight:600;">{{ label }}</span>
        <input
          v-bind="$attrs"
          style="padding:7px 10px;border-radius:6px;outline:none;"
        />
      </div>
    \`
  });

  app.mount('#attrsApp');
</script>
\`\`\`

[[warn]]
**একাধিক রুট এলিমেন্ট থাকলে সতর্কতা:** যদি চাইল্ড কম্পোনেন্টের টেমপ্লেটে ১টির বেশি রুট ট্যাগ থাকে (যেমন পাশাপাশি \`<header>\` এবং \`<main>\`), তবে Vue বুঝতে পারে না কোন ট্যাগে অ্যাট্রিবিউট বসাবে এবং ওয়ার্নিং দেয়! সেক্ষেত্রে যেকোনো একটিতে **\`v-bind="$attrs"\`** নির্দিষ্ট করে দেবে।
[[/warn]]

[[tip]]
SFC (\`<script setup>\`)-এ অটোমেটিক রুট ইনহেরিট্যান্স বন্ধ করতে \`defineOptions({ inheritAttrs: false })\` ব্যবহার করা হয়।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `When a parent passes attributes like \`class\`, \`style\`, \`placeholder\`, or \`@click\` to a component—and the child does **not** declare them in \`props\` or \`emits\`—Vue automatically forwards them onto the child’s single root element. These are called **Fallthrough Attributes**.

If the child already defines a \`class\` or \`style\` on its root tag, Vue **merges** both parent and child classes cleanly instead of overwriting!

## Forwarding Attributes Past a Wrapper (\`inheritAttrs: false\`)

Suppose a custom \`<fancy-input>\` wraps a \`<span>\` label and an inner \`<input>\` inside a root \`<div>\`. You want \`placeholder\`, \`disabled\`, or \`maxlength\` to land on the inner \`<input>\`, **not** on the outer \`<div>\`!

1. Disable automatic root attachment via \`inheritAttrs: false\` (or \`defineOptions({ inheritAttrs: false })\` in SFCs).
2. Bind **\`v-bind="$attrs"\`** onto the target inner \`<input>\`.

## TryIt: Forwarding \`$attrs\` to an Inner \`<input>\`

Toggle **Lock (disabled)** below—notice \`disabled\`, \`maxlength="10"\`, and \`placeholder\` skip the wrapper \`<div>\` and bind directly onto the inner \`<input>\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="attrsApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <fancy-input
    label="Username (max 10 chars)"
    placeholder="e.g. naiem_dev"
    maxlength="10"
    :disabled="locked"
    style="border:2px solid #0284c7;background:#ffffff;color:#0f172a;"
  ></fancy-input>

  <button type="button" @click="locked = !locked" style="margin-top:10px;padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">
    {{ locked ? 'Unlock Input' : 'Lock (disabled) Input' }}
  </button>
</div>

<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const locked = ref(false);
      return { locked };
    }
  });

  app.component('fancy-input', {
    inheritAttrs: false,
    props: { label: String },
    template: \`
      <div style="display:grid;gap:4px;">
        <span style="font-size:13px;font-weight:600;">{{ label }}</span>
        <input
          v-bind="$attrs"
          style="padding:7px 10px;border-radius:6px;outline:none;"
        />
      </div>
    \`
  });

  app.mount('#attrsApp');
</script>
\`\`\`

[[warn]]
**Multi-Root Components:** Unlike single-root components, fragments with multiple top-level elements (siblings) have no implicit fallthrough behavior. Vue logs a runtime warning unless you explicitly bind \`v-bind="$attrs"\` onto one of the root nodes.
[[/warn]]

[[tip]]
In \`.vue\` SFCs with \`<script setup>\`, declare \`defineOptions({ inheritAttrs: false })\` and optionally read attributes in script via \`useAttrs()\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'প্যারেন্ট থেকে `<base-btn class="mt-4">` পাঠানো হলো এবং চাইল্ডের রুটে আগে থেকেই `class="btn"` আছে—রেন্ডারের পর চূড়ান্ত `class` কী হবে?',
        questionEn: 'If a parent renders `<base-btn class="mt-4">` and the child root already has `class="btn"`, what is the final class list?',
        explanationBn: 'Fallthrough `class` ও `style` অ্যাট্রিবিউট ওভাররাইট না হয়ে চাইল্ডের বিদ্যমান ক্লাসের সাথে মার্জ (`btn mt-4`) হয়ে যায়।',
        explanationEn: 'Fallthrough `class` and `style` attributes merge with existing root classes (`btn mt-4`) rather than replacing them.',
        options: [
          { textBn: 'class="btn mt-4" (দুটো ক্লাস মিলে যাবে)', textEn: 'class="btn mt-4" (both classes merge)', isCorrect: true },
          { textBn: 'শুধু class="mt-4" (আগেরটা মুছে যাবে)', textEn: 'Only class="mt-4" (overwrites child)', isCorrect: false },
          { textBn: 'শুধু class="btn" (নতুনটা বাদ যাবে)', textEn: 'Only class="btn" (parent class ignored)', isCorrect: false },
          { textBn: 'Vue এরর দিয়ে থেমে যাবে', textEn: 'Vue throws a fatal template error', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'চাইল্ডের রুট `<div>`-এ না বসিয়ে ভেতরের `<input>` ট্যাগে প্যারেন্টের অ্যাট্রিবিউট (`placeholder`, `disabled`) পাঠাতে কোন দুটি একসাথে ব্যবহার করতে হয়?',
        questionEn: 'Which combination prevents attributes from landing on a wrapper `<div>` and forwards them to an inner `<input>`?',
        explanationBn: '`inheritAttrs: false` রুট এলিমেন্টে যাওয়া বন্ধ করে এবং `<input v-bind="$attrs">` ভেতরের ইনপুটে সেগুলো পাঠিয়ে দেয়।',
        explanationEn: 'Set `inheritAttrs: false` on the component and add `v-bind="$attrs"` on the inner `<input>`.',
        options: [
          { textBn: 'inheritAttrs: false এবং ভেতরে v-bind="$attrs"', textEn: 'inheritAttrs: false together with v-bind="$attrs"', isCorrect: true },
          { textBn: 'v-model এবং computed()', textEn: 'v-model together with computed()', isCorrect: false },
          { textBn: 'defineEmits() এবং onMounted()', textEn: 'defineEmits() together with onMounted()', isCorrect: false },
          { textBn: 'v-show এবং reactive()', textEn: 'v-show together with reactive()', isCorrect: false },
        ],
      },
    ],
  },
]
