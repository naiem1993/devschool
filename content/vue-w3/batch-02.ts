import type { VueChapterDef } from './types'

export const VUE_BATCH_02: VueChapterDef[] = [
  {
    slug: 'v-model-forms',
    groupKey: 'vue-basics',
    sortOrder: 6,
    titleBn: 'Two-Way Binding (v-model) ও ফর্ম মডিফায়ার',
    titleEn: 'Vue v-model & Form Modifiers',
    shortTitleBn: 'v-model ও ফর্মস',
    shortTitleEn: 'v-model & Forms',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি ওয়াকি-টকি ব্যবহার করছ—এক পাশ থেকে কথা বললে অন্য পাশে শোনা যায়, আবার অন্য পাশ থেকে উত্তর দিলে তোমার হাতেও আসে। আগের অধ্যায়ে আমরা \`:value\` আর \`@input\` আলাদা করে লিখেছিলাম; Vue-র **\`v-model\`** ঠিক ওই দুটোকে একসাথে জুড়ে দিয়ে **Two-Way Data Binding** তৈরি করে!

ইনপুট বক্স, চেকবক্স, রেডিও বাটন বা সিলেক্ট ড্রপডাউন—ইউজার যা বদলাবে ভেরিয়েবল তাৎক্ষণিক বদলাবে, আবার কোড থেকে ভেরিয়েবল বদলালেও ইনপুট বক্স আপডেট হয়ে যাবে।

## ৩টি দারুণ \`v-model\` মডিফায়ার

| মডিফায়ার | কাজ | উদাহরণ |
|---|---|---|
| \`.trim\` | শুরু ও শেষের বাড়তি স্পেস অটোমেটিক ছেঁটে ফেলে | \`v-model.trim="username"\` |
| \`.number\` | ইনপুটের লেখা স্ট্রিং না রেখে আসল সংখ্যায় রূপান্তর করে | \`v-model.number="age"\` |
| \`.lazy\` | প্রতি অক্ষরে না বদলে ফোকাস সরালে (\`change\` ইভেন্টে) আপডেট করে | \`v-model.lazy="bio"\` |

## ফর্ম কন্ট্রোল ভেদে \`v-model\` আচরণ

- **\`<input type="text">\` / \`<textarea>\`** → টেক্সট স্ট্রিং ধরে রাখে।
- **একটি \`<input type="checkbox">\`** → বুলিয়ান \`true / false\` দেয়, আর একাধিক চেকবক্স একই অ্যারের সাথে বাঁধলে নির্বাচিত মানের অ্যারে দেয়!
- **\`<select>\`** → নির্বাচিত \`<option>\`-এর ভ্যালু ধরে রাখে।

## TryIt: মাল্টি-কন্ট্রোল সাইনআপ প্রিভিউ (\`v-model\`)

নাম, বয়স (\`.number\`), পছন্দের ট্র্যাক (মাল্টি চেকবক্স) ও প্ল্যান বদলে নিচের লাইভ প্রিভিউ কার্ডটি দেখো:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="formApp" style="max-width:440px;font-family:system-ui,sans-serif;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;">
  <div style="display:grid;gap:8px;margin-bottom:12px;">
    <input v-model.trim="name" type="text" placeholder="তোমার নাম (অটো ট্রিম হবে)" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;" />
    <input v-model.number="age" type="number" placeholder="বয়স" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;" />

    <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:14px;">
      <label><input type="checkbox" value="HTML" v-model="skills" /> HTML</label>
      <label><input type="checkbox" value="Vue 3" v-model="skills" /> Vue 3</label>
      <label><input type="checkbox" value="Pinia" v-model="skills" /> Pinia</label>
    </div>

    <select v-model="role" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;">
      <option value="student">Student</option>
      <option value="developer">Frontend Dev</option>
    </select>
  </div>

  <div style="padding:10px;border-radius:8px;background:#dcfce7;color:#14532d;font-size:13px;">
    <strong>{{ name || 'Guest' }}</strong> (বয়স: {{ age }}, ধরন: {{ typeof age }}) ·
    ভূমিকা: <strong>{{ role }}</strong> ·
    দক্ষতা: {{ skills.length ? skills.join(', ') : 'কিছুই নয়' }}
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const name = ref('  Naiem  ');
      const age = ref(22);
      const skills = ref(['Vue 3']);
      const role = ref('student');
      return { name, age, skills, role };
    }
  }).mount('#formApp');
</script>
\`\`\`

[[warn]]
**বাংলা/IME টাইপিং ও সংখ্যা নিয়ে সতর্কতা:**
১. \`<input type="number">\` ব্যবহার করলেও ব্রাউজার ভ্যালুকে ডিফল্টভাবে \`string\` দেয়—তাই অঙ্ক করার আগে অবশ্যই \`v-model.number\` যোগ করবে।
২. বাংলা বা IME (যেমন অভ্র/বিজয়) দিয়ে টাইপ করার সময় বর্ণ যুক্ত হওয়ার আগপর্যন্ত \`v-model\` আপডেট না-ও হতে পারে; রিয়েল-টাইম সার্চে প্রতি চাপেই মান চাইলে \`:value\` + \`@input\` ব্যবহার করা যায়।
[[/warn]]

[[tip]]
অনেকগুলো চেকবক্স একসাথে সিলেক্ট করাতে আলাদা ভেরিয়েবল না বানিয়ে সবগুলোর \`v-model="skills"\`-এ একটি \`ref([])\` অ্যারে বসিয়ে দিলেই Vue অটোমেটিক সিলেক্ট করা ভ্যালুগুলো অ্যারেতে ঢুকিয়ে দেয়!
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Writing separate \`:value\` and \`@input\` attributes on every form field gets tedious fast. **\`v-model\`** bundles both directions into one clean directive, keeping form controls and reactive state automatically in sync.

## Built-in \`v-model\` Modifiers

| Modifier | Purpose | Example |
|---|---|---|
| \`.trim\` | Strips leading and trailing whitespace automatically | \`v-model.trim="username"\` |
| \`.number\` | Casts numeric input strings into JavaScript \`number\` | \`v-model.number="age"\` |
| \`.lazy\` | Syncs on \`change\` (blur/Enter) instead of every keystroke | \`v-model.lazy="bio"\` |

## Behavior Across Control Types

- **Text & Textarea** bind a string directly.
- **Single Checkbox** toggles \`true\` / \`false\`, while **multiple checkboxes** bound to an array \`ref([])\` collect selected values automatically.
- **Select & Radio** bind the matching option \`value\`.

## TryIt: Multi-Control Reactive Signup Form

Edit the trimmed name, numeric age, skill checkboxes, and dropdown below to inspect how \`v-model\` updates types and arrays live:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="formApp" style="max-width:440px;font-family:system-ui,sans-serif;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;">
  <div style="display:grid;gap:8px;margin-bottom:12px;">
    <input v-model.trim="name" type="text" placeholder="Your name (auto-trimmed)" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;" />
    <input v-model.number="age" type="number" placeholder="Age" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;" />

    <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:14px;">
      <label><input type="checkbox" value="HTML" v-model="skills" /> HTML</label>
      <label><input type="checkbox" value="Vue 3" v-model="skills" /> Vue 3</label>
      <label><input type="checkbox" value="Pinia" v-model="skills" /> Pinia</label>
    </div>

    <select v-model="role" style="padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;">
      <option value="student">Student</option>
      <option value="developer">Frontend Dev</option>
    </select>
  </div>

  <div style="padding:10px;border-radius:8px;background:#dcfce7;color:#14532d;font-size:13px;">
    <strong>{{ name || 'Guest' }}</strong> (age: {{ age }}, typeof: {{ typeof age }}) ·
    Role: <strong>{{ role }}</strong> ·
    Skills: {{ skills.length ? skills.join(', ') : 'None' }}
  </div>
</div>

<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const name = ref('  Naiem  ');
      const age = ref(22);
      const skills = ref(['Vue 3']);
      const role = ref('student');
      return { name, age, skills, role };
    }
  }).mount('#formApp');
</script>
\`\`\`

[[warn]]
Even \`<input type="number">\` produces a **string** in plain DOM events, meaning \`age + 1\` turns \`"22"\` into \`"221"\`! Always attach \`v-model.number\` whenever a field drives arithmetic. Also note that IME keyboards (like Bengali/CJK composition) defer \`v-model\` updates until composition commits—use \`:value\` + \`@input\` if you ever need mid-composition tracking.
[[/warn]]

[[tip]]
Binding multiple checkboxes to one array \`ref([])\` removes the need for manual array push/filter handlers on every checkbox change.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফর্ম ইনপুটের শুরু ও শেষের বাড়তি স্পেস স্বয়ংক্রিয়ভাবে বাদ দিতে কোন `v-model` মডিফায়ার ব্যবহার করা হয়?',
        questionEn: 'Which `v-model` modifier automatically strips leading and trailing spaces from user input?',
        explanationBn: '`v-model.trim` ইনপুটের দুই পাশের অতিরিক্ত হোয়াইটস্পেস ছেঁটে স্টেটে সেভ করে।',
        explanationEn: 'Adding `.trim` removes leading and trailing whitespace before storing the string in state.',
        options: [
          { textBn: 'v-model.trim', textEn: 'v-model.trim', isCorrect: true },
          { textBn: 'v-model.clean', textEn: 'v-model.clean', isCorrect: false },
          { textBn: 'v-model.lazy', textEn: 'v-model.lazy', isCorrect: false },
          { textBn: 'v-model.number', textEn: 'v-model.number', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '৩টি চেকবক্সে একসাথে `v-model="selectedTags"` দিলে `selectedTags` ভেরিয়েবলটি শুরুতে কোন ডাটা টাইপ হওয়া উচিত?',
        questionEn: 'When multiple checkboxes share `v-model="selectedTags"`, what type should `selectedTags` hold?',
        explanationBn: 'একাধিক চেকবক্সের জন্য `ref([])` অ্যারে দিলে টিক দেওয়া প্রতিটি চেকবক্সের `value` ওই অ্যারেতে জমা হয়।',
        explanationEn: 'Binding multiple checkboxes to an Array (`ref([])`) automatically collects all checked `value` strings.',
        options: [
          { textBn: 'একটি Array (ref([]))', textEn: 'An Array (ref([]))', isCorrect: true },
          { textBn: 'শুধুমাত্র true/false বুলিয়ান', textEn: 'A single boolean', isCorrect: false },
          { textBn: 'একটি Number', textEn: 'A Number', isCorrect: false },
          { textBn: 'null মান', textEn: 'Always null', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'reactivity-ref-reactive',
    groupKey: 'vue-basics',
    sortOrder: 7,
    titleBn: 'রিয়েক্টিভিটি কোর: ref() বনাম reactive()',
    titleEn: 'Vue Reactivity: ref() vs reactive()',
    shortTitleBn: 'ref() বনাম reactive()',
    shortTitleEn: 'ref() vs reactive()',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার কাছে দুটো জিনিস আছে—একটি ছোট কয়েন রাখার **খাম (\`ref\`)**, যেখানে একটি সংখ্যা, নাম বা এমনকি একটি তালিকাও ভরে রাখা যায়; আর আরেকটি হলো অনেকগুলো খোপওয়ালা **টিফিন বক্স (\`reactive\`)**, যার ভেতরে শুধু একগুচ্ছ key-value প্রপার্টিই রাখা যায়।

Vue 3-তে স্টেট তৈরির এই দুটি প্রধান উপায় হলো **\`ref()\`** এবং **\`reactive()\`**।

## \`ref()\` এবং \`reactive()\`-এর আসল পার্থক্য

| তুলনা | \`ref()\` | \`reactive()\` |
|---|---|---|
| কী কী রাখা যায় | সবকিছু (String, Number, Boolean, Array, Object) | শুধু **Object / Array / Map / Set** |
| JS-এ অ্যাক্সেস | \`.value\` লাগে (\`user.value.name\`) | সরাসরি পড়া যায় (\`state.name\`) |
| পুরো অবজেক্ট বদলানো | \`user.value = newUser\` (সহজ!) | \`state = newObj\` লিখলে **রিয়েক্টিভিটি নষ্ট** হয়! |
| Destructuring | নিরাপদ | \`const { name } = state\` করলে **রিয়েক্টিভিটি হারায়** |

## TryIt: \`ref\` বনাম \`reactive\` ও \`toRefs()\`

বাটনগুলোতে ক্লিক করে দেখো—\`ref\` দিয়ে পুরো প্রোফাইল অবজেক্ট বদলানো কত সহজ, আর \`reactive\` অবজেক্টকে \`toRefs()\` ছাড়া destructure না করলে কীভাবে তা রিয়েক্টিভ থাকে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="reactApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h4 style="margin:0 0 8px;color:#15803d;">1. ref() — যেকোনো মান ও রি-অ্যাসাইন সহজ</h4>
  <p style="margin:0 0 8px;">ইউজার: <strong>{{ profile.name }}</strong> ({{ profile.plan }})</p>
  <button type="button" @click="swapProfile" style="padding:5px 10px;margin-bottom:12px;cursor:pointer;">Swap Whole ref Object</button>

  <h4 style="margin:0 0 8px;color:#0369a1;">2. reactive() + toRefs()</h4>
  <p style="margin:0 0 8px;">লাইক: <strong>{{ likes }}</strong> · ভিউ: <strong>{{ views }}</strong></p>
  <button type="button" @click="addInteraction" style="padding:5px 10px;cursor:pointer;">+1 Like &amp; +10 Views</button>
</div>

<script>
  const { createApp, ref, reactive, toRefs } = Vue;
  createApp({
    setup() {
      const profile = ref({ name: 'Rahim', plan: 'Free' });
      function swapProfile() {
        profile.value = profile.value.plan === 'Free'
          ? { name: 'Karim', plan: 'Pro' }
          : { name: 'Rahim', plan: 'Free' };
      }

      const stats = reactive({ likes: 12, views: 100 });
      function addInteraction() {
        stats.likes += 1;
        stats.views += 10;
      }

      // Destructuring reactive safely via toRefs()
      const { likes, views } = toRefs(stats);
      return { profile, swapProfile, likes, views, addInteraction };
    }
  }).mount('#reactApp');
</script>
\`\`\`

[[warn]]
**\`reactive()\` Destructuring ফাঁদ:** যদি লেখো \`const { likes } = stats;\`, তবে \`likes\` সাধারণ সংখ্যা \`12\` হয়ে যাবে—এর মান বাড়ালেও স্ক্রিন আপডেট হবে না! রিয়েক্টিভিটি ধরে রেখে আলাদা ভেরিয়েবল বানাতে হলে অবশ্যই **\`toRefs(stats)\`** ব্যবহার করবে।
[[/warn]]

[[important]]
**Vue টিমের অফিশিয়াল পরামর্শ:** নতুন প্রোজেক্টে **সর্বদা \`ref()\`-কে প্রথম পছন্দ** হিসেবে ব্যবহার করবে। কারণ \`ref\`-এ প্রিমিটিভ ও অবজেক্ট সব রাখা যায়, সরাসরি \`.value = newObj\` দিয়ে বদলানো যায়, এবং চোখে \`ref.value\` দেখে সহজেই বোঝা যায় কোনটি রিয়েক্টিভ স্টেট!
[[/important]]

## কুইজ

[[quiz]]`,
    contentEn: `Vue 3 exposes two core state primitives: **\`ref()\`** (which wraps any single value or object inside a \`.value\` box) and **\`reactive()\`** (which turns an object itself into a JavaScript Proxy). Knowing when each shines—and where \`reactive()\` silently breaks—saves hours of debugging.

## Side-by-Side Comparison

| Trait | \`ref()\` | \`reactive()\` |
|---|---|---|
| Accepted values | Primitives, Arrays, Objects | **Objects, Arrays, Maps, Sets only** |
| Script access | Via \`.value\` | Direct property access (\`state.likes\`) |
| Reassigning whole object | \`profile.value = newObj\` (safe!) | \`state = newObj\` **breaks reactivity!** |
| Destructuring props | N/A | **Loses reactivity** without \`toRefs()\` |

## TryIt: Safe Object Swap with \`ref()\` & \`toRefs()\`

Test replacing an entire object cleanly with \`ref()\` alongside destructuring a \`reactive()\` store safely via \`toRefs()\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="reactApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h4 style="margin:0 0 8px;color:#15803d;">1. ref() — Easy Whole-Object Swaps</h4>
  <p style="margin:0 0 8px;">User: <strong>{{ profile.name }}</strong> ({{ profile.plan }})</p>
  <button type="button" @click="swapProfile" style="padding:5px 10px;margin-bottom:12px;cursor:pointer;">Swap Whole ref Object</button>

  <h4 style="margin:0 0 8px;color:#0369a1;">2. reactive() + toRefs()</h4>
  <p style="margin:0 0 8px;">Likes: <strong>{{ likes }}</strong> · Views: <strong>{{ views }}</strong></p>
  <button type="button" @click="addInteraction" style="padding:5px 10px;cursor:pointer;">+1 Like &amp; +10 Views</button>
</div>

<script>
  const { createApp, ref, reactive, toRefs } = Vue;
  createApp({
    setup() {
      const profile = ref({ name: 'Rahim', plan: 'Free' });
      function swapProfile() {
        profile.value = profile.value.plan === 'Free'
          ? { name: 'Karim', plan: 'Pro' }
          : { name: 'Rahim', plan: 'Free' };
      }

      const stats = reactive({ likes: 12, views: 100 });
      function addInteraction() {
        stats.likes += 1;
        stats.views += 10;
      }

      const { likes, views } = toRefs(stats);
      return { profile, swapProfile, likes, views, addInteraction };
    }
  }).mount('#reactApp');
</script>
\`\`\`

[[warn]]
**The \`reactive()\` Destructuring Trap:** Writing \`const { likes } = stats\` detaches \`likes\` into a plain number—mutating \`stats.likes\` will no longer update \`likes\`! Always wrap with **\`toRefs(stats)\`** if you need destructured refs.
[[/warn]]

[[important]]
**Official Vue 3 Recommendation:** Default to **\`ref()\`** for almost all component state. It handles primitives and objects uniformly, permits clean reassignment (\`data.value = freshData\`), and makes reactive variables visually obvious in scripts.
[[/important]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `reactive({ count: 0 })` অবজেক্ট থেকে `const { count } = state` লিখলে কী সমস্যা হয়?',
        questionEn: 'What happens if you directly destructure `const { count } = reactive({ count: 0 })` without `toRefs()`?',
        explanationBn: 'সরাসরি destructure করলে প্রপার্টিটি সাধারণ প্রিমিটিভ মান হয়ে যায় এবং রিয়েক্টিভিটি হারিয়ে ফেলে; `toRefs(state)` ব্যবহার করলে প্রতিটি প্রপার্টি রিফ হিসেবে থাকে।',
        explanationEn: 'Direct destructuring copies a plain primitive value and loses reactive tracking unless wrapped with `toRefs()`.',
        options: [
          { textBn: 'count রিয়েক্টিভিটি হারিয়ে সাধারণ সংখ্যা হয়ে যায়', textEn: 'count loses reactivity and becomes a plain static value', isCorrect: true },
          { textBn: 'ব্রাউজার অটোমেটিক toRefs() যোগ করে নেয়', textEn: 'Vue auto-converts it to a ref automatically', isCorrect: false },
          { textBn: 'প্যারেন্ট কম্পোনেন্ট ডিলিট হয়ে যায়', textEn: 'The parent component unmounts', isCorrect: false },
          { textBn: 'এটি শুধুমাত্র template-এ error দেয়', textEn: 'Only HTML throws a warning', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Vue 3 টিম সাধারণত কেন `reactive()`-এর বদলে `ref()`-কে ডিফল্ট হিসেবে ব্যবহারের পরামর্শ দেয়?',
        questionEn: 'Why does the official Vue 3 documentation recommend `ref()` as the primary state primitive?',
        explanationBn: '`ref()`-এ প্রিমিটিভ ও অবজেক্ট উভয়ই রাখা যায়, পুরো মান `.value = ...` দিয়ে সহজে বদলানো যায় এবং কখনো রিয়েক্টিভিটি হারায় না।',
        explanationEn: '`ref()` supports both primitives and objects uniformly and allows replacing the entire value without breaking reactivity.',
        options: [
          { textBn: 'সব ধরনের ডেটা রাখা যায় এবং .value দিয়ে পুরো অবজেক্ট বদলানো যায়', textEn: 'It supports any type and lets you reassign whole objects safely via .value', isCorrect: true },
          { textBn: 'reactive() Vue 3-তে বাদ দেওয়া হয়েছে', textEn: 'Because reactive() was removed in Vue 3', isCorrect: false },
          { textBn: 'ref() ব্যবহার করলে CSS লিখতে হয় না', textEn: 'Because ref() generates CSS styles', isCorrect: false },
          { textBn: 'reactive() অ্যারে সাপোর্ট করে না', textEn: 'Because reactive() does not support arrays', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'computed-properties',
    groupKey: 'vue-components',
    sortOrder: 8,
    titleBn: 'Computed Properties ও Caching বনাম Methods',
    titleEn: 'Vue Computed Properties & Caching',
    shortTitleBn: 'Computed ও Caching',
    shortTitleEn: 'Computed Properties',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার দোকানে একটি **সঞ্চয়ী ক্যাশবই** আছে। ক্রেতা কোনো পণ্য বাড়ালে-কমালেই কেবল নতুন করে মোট বিল হিসাব করতে হবে; কিন্তু দোকানের দেয়ালে ঘড়ি বা নাম বদলালে তো আবার পুরোনো বিল ক্যালকুলেট করার দরকার নেই! Vue-র **\`computed()\`** ঠিক এটাই করে—নির্ভরশীল ডেটা বদলালেই কেবল হিসাব করে, নইলে আগের হিসাব করা মান **Cache** থেকে সাথে সাথে দেখায়।

## \`computed()\` বনাম সাধারণ ফাংশন (\`method\`)

| বৈশিষ্ট্য | \`computed(() => ...)\` | সাধারণ \`method()\` |
|---|---|---|
| Caching | আছে — ডিপেন্ডেন্সি না বদলালে পুনরায় রান হয় না | নেই — পেজে যা-ই রি-রেন্ডার হোক, প্রতিবার রান হয় |
| টেমপ্লেটে ডাকা | \`{{ totalPrice }}\` (ব্র্যাকেট \`()\` ছাড়া) | \`{{ getTotalPrice() }}\` |
| কাজের ধরন | ডেটা রূপান্তর, ফিল্টার ও যোগফল হিসাব | বাটন ক্লিক ইভেন্ট বা সাইড-ইফেক্ট |

## TryIt: শপিং কার্ট মোট মূল্য ও \`computed\` ক্যাশিং প্রমাণ

পণ্য যোগ করো এবং নিচের **Unrelated Counter** বাটনে ক্লিক করে দেখো—\`computed\` লগ একবারও বাড়বে না, কিন্তু \`method()\` প্রতিবার রি-ক্যালকুলেট হচ্ছে!

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="compApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 6px;">কার্টে আইটেম: <strong>{{ items.length }}</strong> · মোট দাম (Computed): <strong style="color:#16a34a;">৳{{ totalPrice }}</strong></p>
  <p style="margin:0 0 10px;font-size:13px;">সাধারণ Method ফলাফল: ৳{{ calcMethod() }}</p>

  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" @click="addItem" style="padding:6px 10px;cursor:pointer;">+ পেন (৳50)</button>
    <button type="button" @click="unrelatedClicks++" style="padding:6px 10px;cursor:pointer;">Unrelated Click ({{ unrelatedClicks }})</button>
  </div>

  <div style="padding:8px;border-radius:6px;background:#ffffff;border:1px solid #cbd5e1;font-size:12px;">
    Computed হিসাব চলেছে: <strong>{{ computedRuns }}</strong> বার |
    Method চলেছে: <strong>{{ methodRuns }}</strong> বার
  </div>
</div>

<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const items = ref([{ name: 'Notebook', price: 120 }]);
      const unrelatedClicks = ref(0);
      let computedRuns = 0;
      let methodRuns = 0;

      const totalPrice = computed(() => {
        computedRuns += 1;
        return items.value.reduce((sum, item) => sum + item.price, 0);
      });

      function calcMethod() {
        methodRuns += 1;
        return items.value.reduce((sum, item) => sum + item.price, 0);
      }

      function addItem() {
        items.value.push({ name: 'Pen', price: 50 });
      }

      return {
        items,
        unrelatedClicks,
        totalPrice,
        calcMethod,
        addItem,
        get computedRuns() { return computedRuns; },
        get methodRuns() { return methodRuns; }
      };
    }
  }).mount('#compApp');
</script>
\`\`\`

[[warn]]
**\`computed\`-এ সাইড-ইফেক্ট নিষিদ্ধ:** \`computed()\`-এর ভেতরে কখনো API কল (\`fetch\`) করবে না অথবা অন্য কোনো \`ref\`-এর মান পরিবর্তন করবে না (\`other.value++\`)! \`computed\` সবসময় **Pure** হতে হবে (শুধু ইনপুট পড়ে একটি নতুন মান রিটার্ন করবে), নইলে অসীম লুপ (Infinite Loop) তৈরি হতে পারে।
[[/warn]]

[[tip]]
অ্যারে \`filter()\` বা \`sort()\` করে দেখাতে হলে মূল অ্যারে বদলে না ফেলে \`[...items.value].sort(...)\` কপি করে \`computed\`-এ রিটার্ন করবে—নইলে Vue সতর্কবার্তা দেবে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Suppose a shopping cart holds twenty products and your navbar also displays a live clock or unread badge. Recomputing the cart total every time an unrelated badge changes wastes work. **\`computed()\`** solves this by caching the derived result and recalculating **only** when its tracked dependencies change.

## \`computed()\` vs Plain Methods

| Trait | \`computed(() => ...)\` | Regular \`method()\` |
|---|---|---|
| Caching | **Cached** until dependencies change | Re-runs on every component re-render |
| Template syntax | Accessed like a property (\`{{ totalPrice }}\`) | Invoked with parentheses (\`{{ calcMethod() }}\`) |
| Ideal use | Filtered lists, formatted text, totals | Event handlers & side effects |

## TryIt: Proof of Computed Caching

Click **Unrelated Click** several times first, then click **+ Pen ($5)**: watch how \`computed\` skips redundant recalculation while the regular method runs every render:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="compApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 6px;">Cart Items: <strong>{{ items.length }}</strong> · Computed Total: <strong style="color:#16a34a;">\${{ totalPrice }}</strong></p>
  <p style="margin:0 0 10px;font-size:13px;">Method Total: \${{ calcMethod() }}</p>

  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" @click="addItem" style="padding:6px 10px;cursor:pointer;">+ Pen ($5)</button>
    <button type="button" @click="unrelatedClicks++" style="padding:6px 10px;cursor:pointer;">Unrelated Click ({{ unrelatedClicks }})</button>
  </div>

  <div style="padding:8px;border-radius:6px;background:#ffffff;border:1px solid #cbd5e1;font-size:12px;">
    Computed ran: <strong>{{ computedRuns }}</strong> time(s) |
    Method ran: <strong>{{ methodRuns }}</strong> time(s)
  </div>
</div>

<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const items = ref([{ name: 'Notebook', price: 12 }]);
      const unrelatedClicks = ref(0);
      let computedRuns = 0;
      let methodRuns = 0;

      const totalPrice = computed(() => {
        computedRuns += 1;
        return items.value.reduce((sum, item) => sum + item.price, 0);
      });

      function calcMethod() {
        methodRuns += 1;
        return items.value.reduce((sum, item) => sum + item.price, 0);
      }

      function addItem() {
        items.value.push({ name: 'Pen', price: 5 });
      }

      return {
        items,
        unrelatedClicks,
        totalPrice,
        calcMethod,
        addItem,
        get computedRuns() { return computedRuns; },
        get methodRuns() { return methodRuns; }
      };
    }
  }).mount('#compApp');
</script>
\`\`\`

[[warn]]
**Keep Computed Getters Pure:** Never mutate reactive state (\`count.value++\`) or fire network requests inside \`computed()\`. A computed getter should strictly derive and return a value from existing state—use \`watch()\` for side effects.
[[/warn]]

[[tip]]
When sorting inside a computed getter, clone first (\`[...list.value].sort(...)\`) because \`Array.prototype.sort()\` mutates the source array in place.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একই ডেটা ফিল্টার বা হিসাব করার জন্য সাধারণ মেথডের চেয়ে `computed()` কেন বেশি পারফরম্যান্ট?',
        questionEn: 'Why is `computed()` generally more efficient than calling a helper method inside a template?',
        explanationBn: '`computed()` রিটার্ন করা মান Cache করে রাখে এবং সংশ্লিষ্ট ডিপেন্ডেন্সি বদলানো ছাড়া আর পুনরায় রান হয় না।',
        explanationEn: 'Computed properties cache their result and re-evaluate only when their reactive dependencies actually change.',
        options: [
          { textBn: 'ডিপেন্ডেন্সি না বদলালে computed রেজাল্ট Cache করে রাখে', textEn: 'Computed properties cache results until a tracked dependency changes', isCorrect: true },
          { textBn: 'computed আলাদা সার্ভারে চলে', textEn: 'Computed runs remotely on a server', isCorrect: false },
          { textBn: 'মেথডগুলো Vue-তে রিঅ্যাক্টিভ নয়', textEn: 'Methods cannot access ref() variables', isCorrect: false },
          { textBn: 'computed শুধু একবারই রান হয় আর কখনো বদলায় না', textEn: 'Computed runs once at boot and never updates', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন কাজটি `computed()` ফাংশনের ভেতর **কখনোই** করা উচিত নয়?',
        questionEn: 'Which action should you NEVER perform inside a `computed()` getter?',
        explanationBn: '`computed()` কেবল বিশুদ্ধ (Pure) গণনার জন্য—এর ভেতরে `fetch()` বা অন্য `ref` মিউটেট করা সাইড-ইফেক্ট ও অসীম লুপের ঝুঁকি তৈরি করে।',
        explanationEn: 'Computed getters must remain pure—mutating reactive state or triggering async API calls causes side effects and potential loops.',
        options: [
          { textBn: 'অন্য ref পরিবর্তন করা বা fetch() API কল করা', textEn: 'Mutating another ref or performing fetch() side effects', isCorrect: true },
          { textBn: 'অ্যারের ওপর .filter() চালানো', textEn: 'Filtering an array without mutating it', isCorrect: false },
          { textBn: 'দুটি সংখ্যার যোগফল রিটার্ন করা', textEn: 'Returning the sum of two refs', isCorrect: false },
          { textBn: 'স্ট্রিং uppercase করে রিটার্ন করা', textEn: 'Formatting a string to uppercase', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'watchers-watch-effect',
    groupKey: 'vue-components',
    sortOrder: 9,
    titleBn: 'Watchers (watch ও watchEffect) ও Side Effects',
    titleEn: 'Vue Watchers: watch & watchEffect',
    shortTitleBn: 'Watchers ও Side Effects',
    shortTitleEn: 'Watchers & Effects',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো \`computed\` হলো একজন হিসাবরক্ষক যিনি শুধু নতুন সংখ্যা হিসাব করে খাতায় লিখে রাখেন; আর **\`watch\`** হলো গেটের পাহারাদার—কোনো নির্দিষ্ট মান বদলানোর সাথে সাথে তিনি সাইরেন বাজান, সার্ভারে রিকোয়েস্ট পাঠান, বা \`localStorage\`-এ সেভ করেন!

যখন কোনো ডেটা পরিবর্তনের ফলে **অ্যাসিনক্রোনাস কাজ বা সাইড-ইফেক্ট** চালাতে হয় (যেমন সার্চ কোয়েরি বদলালে API খোঁজা বা থিম সেভ করা), তখন **\`watch()\`** বা **\`watchEffect()\`** ব্যবহৃত হয়।

## \`watch()\` বনাম \`watchEffect()\`

| তুলনা | \`watch(source, cb)\` | \`watchEffect(cb)\` |
|---|---|---|
| কী দেখে | তুমি স্পষ্ট করে বলে দেবে (\`watch(query, ...)\`) | ভেতরে ব্যবহৃত সব রিয়েক্টিভ মান অটোমেটিক ধরে |
| পুরোনো মান (\`oldVal\`) | পায়: \`(newVal, oldVal) => ...\` | পায় না |
| শুরুতে রান | ডিফল্টভাবে **না** (বদলালে চলে; \`{ immediate: true }\` দিলে শুরুতেও চলে) | শুরুতেই **অবিলম্বে ১ বার** চলে |

## TryIt: লাইভ সার্চ ডিবাউন্স ও ইতিহাস (\`watch\`)

সার্চ বক্সে টাইপ করো—\`watch\` কীভাবে নতুন ও পুরোনো মানের লগ রাখে এবং সাথে সাথে আগের টাইমার বাতিল করে \`onCleanup\` দিয়ে ডিবাউন্স করে দেখো:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="watchApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <input
    v-model="query"
    type="text"
    placeholder="যেমন vue, router, pinia..."
    style="width:100%;padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;"
  />
  <p style="margin:0 0 8px;font-size:13px;">স্ট্যাটাস: <strong>{{ status }}</strong></p>
  <ul style="padding-left:18px;margin:0;font-size:12px;">
    <li v-for="(entry, idx) in history" :key="idx">{{ entry }}</li>
  </ul>
</div>

<script>
  const { createApp, ref, watch } = Vue;
  createApp({
    setup() {
      const query = ref('');
      const status = ref('কিছু লিখে সার্চ করো');
      const history = ref([]);

      watch(query, (newVal, oldVal, onCleanup) => {
        if (!newVal.trim()) {
          status.value = 'খালি ইনপুট';
          return;
        }
        status.value = 'টাইপিং থামার অপেক্ষায়...';
        const timer = setTimeout(() => {
          status.value = 'সার্চ সম্পন্ন: "' + newVal + '"';
          history.value.unshift('"' + oldVal + '" → "' + newVal + '"');
          if (history.value.length > 4) history.value.pop();
        }, 400);

        onCleanup(() => clearTimeout(timer));
      });

      return { query, status, history };
    }
  }).mount('#watchApp');
</script>
\`\`\`

[[warn]]
**\`reactive\` প্রপার্টি ওয়াচ করার ভুল:** যদি \`const state = reactive({ count: 0 })\` থাকে, তবে \`watch(state.count, cb)\` লিখলে কাজ করবে না কারণ \`state.count\` শুধু একটি সংখ্যা! সরাসরি প্রপার্টি ওয়াচ করতে চাইলে **Getter ফাংশন** দিতে হবে: \`watch(() => state.count, cb)\`।
[[/warn]]

[[tip]]
অ্যাসিনক্রোনাস ডিবাউন্স বা \`fetch\` চালানোর সময় \`onCleanup\` কলব্যাকে আগের টাইমার বা \`AbortController\` বাতিল করে দিলে পুরোনো রিকোয়েস্ট নতুন রেজাল্ট ওভাররাইট করতে পারে না।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `While \`computed()\` derives pure values, **\`watch()\`** and **\`watchEffect()\`** exist for **side effects** triggered when reactive state changes—such as debounced API fetches, syncing \`localStorage\`, or logging analytics.

## \`watch()\` vs \`watchEffect()\`

| Trait | \`watch(source, cb)\` | \`watchEffect(cb)\` |
|---|---|---|
| Dependency tracking | Explicit source you pass | Automatic for every reactive read inside |
| Previous value access | Yes: \`(newVal, oldVal)\` | No |
| Initial execution | Lazy (runs on change unless \`{ immediate: true }\`) | Runs immediately upon setup |

## TryIt: Debounced Search Watcher with \`onCleanup\`

Type quickly into the input—notice how \`watch\` receives both \`newVal\` and \`oldVal\`, and cancels pending timers cleanly with \`onCleanup\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="watchApp" style="max-width:440px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <input
    v-model="query"
    type="text"
    placeholder="Search e.g. vue, pinia..."
    style="width:100%;padding:7px 10px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;"
  />
  <p style="margin:0 0 8px;font-size:13px;">Status: <strong>{{ status }}</strong></p>
  <ul style="padding-left:18px;margin:0;font-size:12px;">
    <li v-for="(entry, idx) in history" :key="idx">{{ entry }}</li>
  </ul>
</div>

<script>
  const { createApp, ref, watch } = Vue;
  createApp({
    setup() {
      const query = ref('');
      const status = ref('Type something to search');
      const history = ref([]);

      watch(query, (newVal, oldVal, onCleanup) => {
        if (!newVal.trim()) {
          status.value = 'Empty query';
          return;
        }
        status.value = 'Waiting for typing pause...';
        const timer = setTimeout(() => {
          status.value = 'Fetched results for "' + newVal + '"';
          history.value.unshift('"' + oldVal + '" → "' + newVal + '"');
          if (history.value.length > 4) history.value.pop();
        }, 400);

        onCleanup(() => clearTimeout(timer));
      });

      return { query, status, history };
    }
  }).mount('#watchApp');
</script>
\`\`\`

[[warn]]
**Watching a \`reactive()\` Property:** You cannot pass \`watch(state.count, cb)\` directly because \`state.count\` evaluates to a plain number! Always wrap single object properties in a getter function: \`watch(() => state.count, cb)\`.
[[/warn]]

[[tip]]
Always prefer \`computed()\` over \`watch()\` when deriving another UI value—reserve watchers for network requests, timers, or external browser APIs.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`const state = reactive({ count: 0 })` থেকে কেবল `count` পরিবর্তন হলে `watch()` চালাতে কোন সিনট্যাক্সটি সঠিক?',
        questionEn: 'How must you watch a single numeric property `state.count` inside a `reactive()` object?',
        explanationBn: '`state.count` সরাসরি দিলে তা শুধু একটি সংখ্যা পাস করে; তাই `() => state.count` গেটার ফাংশন হিসেবে দিতে হয়।',
        explanationEn: 'Passing a getter function `() => state.count` tells `watch()` to track that specific reactive property.',
        options: [
          { textBn: 'watch(() => state.count, cb)', textEn: 'watch(() => state.count, cb)', isCorrect: true },
          { textBn: 'watch(state.count, cb)', textEn: 'watch(state.count, cb)', isCorrect: false },
          { textBn: 'watch("state.count", cb)', textEn: 'watch("state.count", cb)', isCorrect: false },
          { textBn: 'computed(() => state.count, cb)', textEn: 'computed(() => state.count, cb)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনটির ক্ষেত্রে ওয়াচার সেটআপ হওয়ার সাথে সাথে (প্রথম পরিবর্তন ছাড়াই) নিজে থেকেই ১ বার চলে?',
        questionEn: 'Which watcher runs immediately once on initialization without needing `{ immediate: true }`?',
        explanationBn: '`watchEffect()` তৈরি হওয়ার সাথে সাথেই একবার রান হয়ে ভেতরের রিয়েক্টিভ ডিপেন্ডেন্সি সংগ্রহ করে, যেখানে `watch()` ডিফল্টভাবে lazy থাকে।',
        explanationEn: '`watchEffect()` executes immediately on setup to collect dependencies automatically, whereas `watch()` is lazy by default.',
        options: [
          { textBn: 'watchEffect()', textEn: 'watchEffect()', isCorrect: true },
          { textBn: 'watch(ref, cb)', textEn: 'watch(ref, cb)', isCorrect: false },
          { textBn: 'v-if', textEn: 'v-if', isCorrect: false },
          { textBn: 'v-model.lazy', textEn: 'v-model.lazy', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'lifecycle-template-refs',
    groupKey: 'vue-components',
    sortOrder: 10,
    titleBn: 'Lifecycle Hooks (onMounted) ও Template Refs',
    titleEn: 'Vue Lifecycle Hooks & Template Refs',
    shortTitleBn: 'Lifecycle ও Template Refs',
    shortTitleEn: 'Lifecycle & Refs',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটি মঞ্চনাটকের সব আসন ও লাইট তৈরি হওয়ার পর তবেই প্রধান অতিথি এসে ফিতা কাটবেন। Vue কম্পোনেন্টেরও এমন স্পষ্ট জীবনচক্র (Lifecycle) থাকে—টেমপ্লেট তৈরি হয়ে আসল DOM-এ বসার পরই **\`onMounted()\`** হুক চলে, আর কম্পোনেন্ট সরে যাওয়ার আগে **\`onUnmounted()\`** চলে।

আবার কোনো নির্দিষ্ট \`<input>\` বা \`<canvas>\` এলিমেন্টকে সরাসরি ফোকাস বা মাপতে হলে \`document.querySelector\` না লিখে Vue-তে **Template Ref (\`ref="inputEl"\`)** ব্যবহার করা হয়।

## প্রধান Vue 3 Composition Lifecycle Hooks

| হুক | কখন চলে | বাস্তব ব্যবহার |
|---|---|---|
| \`onMounted()\` | প্রথমবার আসল DOM রেন্ডার শেষ হলে | API ডেটা আনা, \`input.focus()\`, চার্ট বসানো |
| \`onUpdated()\` | ডেটা পরিবর্তনের পর DOM রি-রেন্ডার হলে | আপডেটেড DOM উচ্চতা মাপা (বিরল ব্যবহার) |
| \`onUnmounted()\` | কম্পোনেন্ট DOM থেকে সরে যাওয়ার আগে | \`clearInterval()\`, ইভেন্ট লিসেনার পরিষ্কার করা |

## TryIt: অটো-ফোকাস ইনপুট ও \`onMounted\` টাইমার

পেজ লোড হওয়ার সাথে সাথেই \`onMounted()\`-এ \`nameInput.value.focus()\` কাজ করেছে এবং লাইভ ঘড়ি চলছে—তাছাড়া বাটনে চাপলেও সরাসরি টেমপ্লেট রেফ ব্যবহার করে ফোকাস করা যাচ্ছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="lifeApp" style="max-width:420px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 8px;">স্ট্যাটাস: <strong style="color:#16a34a;">{{ mountMsg }}</strong> (চলমান সময়: {{ seconds }}s)</p>
  <div style="display:flex;gap:8px;">
    <input ref="nameInput" type="text" placeholder="অটো-ফোকাস হবে..." style="flex:1;padding:6px 10px;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="button" @click="focusBox" style="padding:6px 12px;cursor:pointer;">Focus Input</button>
  </div>
</div>

<script>
  const { createApp, ref, onMounted, onUnmounted } = Vue;
  createApp({
    setup() {
      const nameInput = ref(null);
      const mountMsg = ref('অপেক্ষমাণ...');
      const seconds = ref(0);
      let timerId = null;

      function focusBox() {
        if (nameInput.value) nameInput.value.focus();
      }

      onMounted(() => {
        mountMsg.value = 'onMounted() সম্পন্ন!';
        focusBox();
        timerId = setInterval(() => {
          seconds.value += 1;
        }, 1000);
      });

      onUnmounted(() => {
        if (timerId) clearInterval(timerId);
      });

      return { nameInput, mountMsg, seconds, focusBox };
    }
  }).mount('#lifeApp');
</script>
\`\`\`

[[warn]]
**\`setup()\` চলাকালে Template Ref \`null\` থাকে:** \`setup()\` ফাংশন যখন রান হয় তখনো HTML DOM তৈরি হয়নি! তাই সরাসরি \`setup()\`-এর ভেতরে \`nameInput.value.focus()\` লিখলে \`Cannot read properties of null\` এরর আসবে। DOM এলিমেন্ট সবসময় **\`onMounted()\`** বা ইভেন্ট হ্যান্ডলারের ভেতরে অ্যাক্সেস করবে।
[[/warn]]

[[tip]]
কোনো টাইমার (\`setInterval\`) বা \`window.addEventListener\` চালালে সবসময় \`onUnmounted()\` হুকের ভেতরে তা ক্লিয়ার করবে, যাতে পুরোনো কম্পোনেন্ট বন্ধ হয়ে যাওয়ার পরও ব্যাকগ্রাউন্ডে মেমোরি লিক না হয়।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Just as a stage crew finishes rigging lights before the curtain rises, every Vue component passes through well-defined lifecycle stages. Once the real DOM elements exist, Vue invokes **\`onMounted()\`**; just before tearing the component down, it runs **\`onUnmounted()\`**.

When you occasionally need direct access to a real DOM element—to focus an \`<input>\`, measure box dimensions, or mount a canvas library—use a **Template Ref (\`ref="myInput"\`)** instead of \`document.querySelector()\`.

## Core Composition Lifecycle Hooks

| Hook | Fires When | Typical Job |
|---|---|---|
| \`onMounted()\` | Real DOM has rendered for the first time | Fetch initial data, call \`.focus()\`, init chart/map |
| \`onUpdated()\` | Reactive state change updates the DOM | Inspect post-update DOM measurements |
| \`onUnmounted()\` | Component is about to leave the page | Clear intervals, abort requests, remove listeners |

## TryIt: Auto-Focus Template Ref & Cleanup Timer

Notice that \`nameInput\` starts as \`ref(null)\`, receives the actual DOM \`<input>\` after mount inside \`onMounted()\`, and cleans up the interval in \`onUnmounted()\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="lifeApp" style="max-width:420px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <p style="margin:0 0 8px;">Status: <strong style="color:#16a34a;">{{ mountMsg }}</strong> (Uptime: {{ seconds }}s)</p>
  <div style="display:flex;gap:8px;">
    <input ref="nameInput" type="text" placeholder="Auto-focused via ref..." style="flex:1;padding:6px 10px;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="button" @click="focusBox" style="padding:6px 12px;cursor:pointer;">Focus Input</button>
  </div>
</div>

<script>
  const { createApp, ref, onMounted, onUnmounted } = Vue;
  createApp({
    setup() {
      const nameInput = ref(null);
      const mountMsg = ref('Mounting...');
      const seconds = ref(0);
      let timerId = null;

      function focusBox() {
        if (nameInput.value) nameInput.value.focus();
      }

      onMounted(() => {
        mountMsg.value = 'onMounted() ready!';
        focusBox();
        timerId = setInterval(() => {
          seconds.value += 1;
        }, 1000);
      });

      onUnmounted(() => {
        if (timerId) clearInterval(timerId);
      });

      return { nameInput, mountMsg, seconds, focusBox };
    }
  }).mount('#lifeApp');
</script>
\`\`\`

[[warn]]
**Template Refs Are \`null\` During \`setup()\`:** The DOM does not exist while \`setup()\` runs synchronously! Accessing \`nameInput.value.focus()\` at the top level of \`setup()\` throws a TypeError—always read template refs inside \`onMounted()\` or event callbacks.
[[/warn]]

[[tip]]
Always register \`onUnmounted()\` right beside any \`setInterval()\` or global \`window.addEventListener()\` so components clean up cleanly when toggled away with \`v-if\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কম্পোনেন্টের আসল DOM তৈরি হয়ে স্ক্রিনে বসার পর কোন লাইফসাইকেল হুক রান হয়?',
        questionEn: 'Which lifecycle hook runs immediately after the component’s initial DOM nodes are mounted?',
        explanationBn: 'প্রথম রেন্ডার হয়ে DOM প্রস্তুত হলে `onMounted()` কলব্যাকটি চলে; এখানে টেমপ্লেট ref নিরাপদে অ্যাক্সেস করা যায়।',
        explanationEn: '`onMounted()` fires right after the component finishes its initial DOM mount, making template refs safe to read.',
        options: [
          { textBn: 'onMounted()', textEn: 'onMounted()', isCorrect: true },
          { textBn: 'onUnmounted()', textEn: 'onUnmounted()', isCorrect: false },
          { textBn: 'watchEffect()', textEn: 'watchEffect()', isCorrect: false },
          { textBn: 'v-bind()', textEn: 'v-bind()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কেন `setup()`-এর সরাসরি ভেতরেই কোনো Template Ref (`inputRef.value.focus()`) কল করা যায় না?',
        questionEn: 'Why does calling `inputRef.value.focus()` directly inside the synchronous body of `setup()` fail?',
        explanationBn: '`setup()` রান হওয়ার সময় DOM এলিমেন্ট এখনো তৈরি হয়নি, তাই `inputRef.value` তখনো `null` থাকে।',
        explanationEn: 'During synchronous `setup()` execution, the DOM has not rendered yet, so `inputRef.value` is still `null`.',
        options: [
          { textBn: 'তখনো DOM তৈরি হয়নি বলে inputRef.value এর মান null থাকে', textEn: 'The DOM has not mounted yet, so inputRef.value is still null', isCorrect: true },
          { textBn: 'Vue 3-তে HTML ইনপুট ফোকাস করা নিষিদ্ধ', textEn: 'Vue 3 forbids focusing DOM inputs', isCorrect: false },
          { textBn: 'Template ref কেবল computed()-এ কাজ করে', textEn: 'Template refs only work inside computed()', isCorrect: false },
          { textBn: 'এতে অসীম লুপ শুরু হয়', textEn: 'It starts an infinite render loop', isCorrect: false },
        ],
      },
    ],
  },
]
