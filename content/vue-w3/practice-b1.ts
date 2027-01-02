import type { VuePracticeDef } from './types'

export const VUE_PRACTICE_B1: Record<string, VuePracticeDef> = {
  'intro-setup': {
    shortTitleBn: 'পরিচিতি ও সেটআপ',
    shortTitleEn: 'Intro & Setup',
    exercise: {
      promptBn: '`status` নামের একটি `ref("Idle")` তৈরি করে বাটনে ক্লিক করলে তার মান `"Vue Active!"` করে দাও।',
      promptEn: 'Create a reactive `status = ref("Idle")` and update `status.value` to `"Vue Active!"` on button click.',
      vueExample: `const status = ref('Idle');
function activate() {
  status.value = 'Vue Active!';
}`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exApp">
  <p>Status: <strong>{{ status }}</strong></p>
  <button type="button" @click="activate">Activate Vue</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const status = ref('Idle');
      function activate() {
        // এখানে status.value আপডেট করো
      }
      return { status, activate };
    }
  }).mount('#exApp');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exApp">
  <p>Status: <strong style="color:#16a34a;">{{ status }}</strong></p>
  <button type="button" @click="activate">Activate Vue</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const status = ref('Idle');
      function activate() {
        status.value = 'Vue Active!';
      }
      return { status, activate };
    }
  }).mount('#exApp');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML টেমপ্লেটের ভেতর `{{ count }}` লিখলে কি `.value` লেখার দরকার আছে?',
          questionEn: 'Do you need `.value` when rendering a `ref` inside `{{ ... }}` in an HTML template?',
          explanationBn: 'না! Vue টেমপ্লেটের ভেতরে শীর্ষ-স্তরের `ref` অটোমেটিক unwrap করে, তাই শুধু `{{ count }}` লিখলেই চলে।',
          explanationEn: 'No—Vue automatically unwraps top-level `ref` values in templates, so write `{{ count }}`.',
          options: [
            { textBn: 'না, টেমপ্লেটে {{ count }} অটোমেটিক unwrap হয়', textEn: 'No, Vue auto-unwraps refs in templates', isCorrect: true },
            { textBn: 'হ্যাঁ, {{ count.value }} লিখতেই হবে', textEn: 'Yes, you must write {{ count.value }}', isCorrect: false },
            { textBn: 'শুধু string হলে .value লাগে', textEn: 'Only for string refs', isCorrect: false },
            { textBn: 'টেমপ্লেটে ref ব্যবহারই করা যায় না', textEn: 'Refs cannot be used in templates', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইভ ইনপুট বাউন্ডিং কার্ড বানাও যেখানে বাটনে ক্লিক করলে কাউন্টার বাড়বে এবং `Vue.version` প্রদর্শিত হবে।',
      briefEn: 'Build a mounted Vue 3 card displaying `Vue.version` and a working +1 / Reset score counter.',
      tasksBn: [
        '`setup()` থেকে `version`, `score` এবং `reset` রিটার্ন করো।',
        'Reset বাটনে ক্লিক করলে `score.value = 0` করো।',
      ],
      tasksEn: [
        'Return `version`, `score`, and `reset` from `setup()`.',
        'Set `score.value = 0` when Reset is clicked.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chApp" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;max-width:340px;">
  <p>Engine: Vue {{ version }}</p>
  <p>Score: <strong>{{ score }}</strong></p>
  <button type="button" @click="score++">+1</button>
  <button type="button" @click="reset">Reset</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chApp" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;max-width:340px;">
  <p>Engine: Vue <strong>{{ version }}</strong></p>
  <p>Score: <strong>{{ score }}</strong></p>
  <button type="button" @click="score++" style="margin-right:6px;">+1</button>
  <button type="button" @click="reset">Reset</button>
</div>
<script>
  const { createApp, ref, version } = Vue;
  createApp({
    setup() {
      const score = ref(0);
      function reset() {
        score.value = 0;
      }
      return { version, score, reset };
    }
  }).mount('#chApp');
</script>`,
      hintBn: '`const { createApp, ref, version } = Vue;` ডিস্ট্রাকচার করে ব্যবহার করো।',
      hintEn: 'Destructure `{ createApp, ref, version } = Vue` and expose them in `setup()`.',
    },
  },
  'templates-interpolation': {
    shortTitleBn: 'টেমপ্লেট ও {{ }}',
    shortTitleEn: 'Templates & Interpolation',
    exercise: {
      promptBn: '`{{ }}`-এর ভেতর Ternary অপারেটর ব্যবহার করে `stock > 0` হলে `"In Stock"` এবং নইলে `"Sold Out"` দেখাও।',
      promptEn: 'Use a ternary expression inside `{{ }}` to render `"In Stock"` when `stock > 0`, otherwise `"Sold Out"`.',
      vueExample: `{{ stock > 0 ? 'In Stock' : 'Sold Out' }}`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exTpl">
  <p>Units left: {{ stock }}</p>
  <p>Availability: <strong><!-- এখানে ternary লিখো --></strong></p>
  <button type="button" @click="stock = stock > 0 ? 0 : 5">Toggle Stock</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const stock = ref(5);
      return { stock };
    }
  }).mount('#exTpl');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exTpl">
  <p>Units left: {{ stock }}</p>
  <p>Availability: <strong>{{ stock > 0 ? 'In Stock' : 'Sold Out' }}</strong></p>
  <button type="button" @click="stock = stock > 0 ? 0 : 5">Toggle Stock</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const stock = ref(5);
      return { stock };
    }
  }).mount('#exTpl');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো HTML অ্যাট্রিবিউটে যেমন `<a href="...">` ডাইনামিক `url` বসাতে কি `href="{{ url }}"` কাজ করবে?',
          questionEn: 'Does mustache syntax work inside HTML attributes like `<a href="{{ url }}">`?',
          explanationBn: 'না! HTML অ্যাট্রিবিউটে ডাবল ব্র্যাকেট কাজ করে না; সেখানে `v-bind:href` বা `:href` লিখতে হয়।',
          explanationEn: 'No—mustaches are invalid inside attributes. Always use `v-bind:href` or `:href`.',
          options: [
            { textBn: 'না, অ্যাট্রিবিউটে :href (v-bind) ব্যবহার করতে হয়', textEn: 'No, attributes require :href (v-bind)', isCorrect: true },
            { textBn: 'হ্যাঁ, সব HTML অ্যাট্রিবিউটে কাজ করে', textEn: 'Yes, it works in all HTML attributes', isCorrect: false },
            { textBn: 'শুধু alt অ্যাট্রিবিউটে কাজ করে', textEn: 'Only inside alt attributes', isCorrect: false },
            { textBn: '{{{ url }}} লিখলে কাজ করে', textEn: 'Triple braces {{{ url }}} work instead', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইভ ডিসকাউন্ট ক্যালকুলেটর কার্ড তৈরি করো যা ইনলাইন এক্সপ্রেশনে আসল দাম ও ১০% ছাড়ের পর চূড়ান্ত মূল্য দেখাবে।',
      briefEn: 'Build an inline expression price calculator showing original total and a 10% discounted total.',
      tasksBn: [
        '`price` (৫০০) ও `qty` (১) ডিক্লেয়ার করো।',
        'ডিসকাউন্টসহ মোট `{{ (price * qty * 0.9).toFixed(0) }}` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Track reactive `price` and `qty`.',
        'Display subtotal and 10% discounted total inside `{{ ... }}`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chPrice" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;max-width:340px;">
  <p>Quantity: {{ qty }} <button type="button" @click="qty++">+1</button></p>
  <p>Subtotal: 0 | After 10% Off: 0</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chPrice" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;max-width:340px;">
  <p>Quantity: {{ qty }} <button type="button" @click="qty++">+1</button></p>
  <p>Subtotal: {{ price * qty }} | After 10% Off: <strong>{{ (price * qty * 0.9).toFixed(0) }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const price = ref(500);
      const qty = ref(1);
      return { price, qty };
    }
  }).mount('#chPrice');
</script>`,
      hintBn: '`{{ (price * qty * 0.9).toFixed(0) }}` এক লাইনেই বৈধ JS এক্সপ্রেশন।',
      hintEn: '`{{ (price * qty * 0.9).toFixed(0) }}` is a valid single-expression binding.',
    },
  },
  'directives-bind-if': {
    shortTitleBn: 'v-bind, v-if ও v-show',
    shortTitleEn: 'v-bind, v-if & v-show',
    exercise: {
      promptBn: '`accepted` চেকবক্সে টিক না দিলে `:disabled="!accepted"` দিয়ে Submit বাটন বন্ধ রাখো।',
      promptEn: 'Disable the Continue button dynamically via `:disabled="!accepted"` until the checkbox is toggled.',
      vueExample: `<button type="button" :disabled="!accepted">Continue</button>`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exDir">
  <button type="button" @click="accepted = !accepted">Terms: {{ accepted ? 'Agreed' : 'Not Agreed' }}</button>
  <button type="button" style="margin-left:8px;">Continue</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const accepted = ref(false);
      return { accepted };
    }
  }).mount('#exDir');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exDir">
  <button type="button" @click="accepted = !accepted">Terms: {{ accepted ? 'Agreed' : 'Not Agreed' }}</button>
  <button type="button" :disabled="!accepted" style="margin-left:8px;">Continue</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const accepted = ref(false);
      return { accepted };
    }
  }).mount('#exDir');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ডিভ-এ শর্ত সাপেক্ষে `is-highlight` ক্লাস বসাতে `:class` কীভাবে লেখা হয়?',
          questionEn: 'How do you conditionally toggle the `is-highlight` class based on `isFeatured`?',
          explanationBn: '`:class="{ \'is-highlight\': isFeatured }"` অবজেক্ট সিনট্যাক্স ব্যবহার করলে `isFeatured` সত্য হলে ক্লাসটি যোগ হয়।',
          explanationEn: 'Object class syntax `:class="{ \'is-highlight\': isFeatured }"` toggles the class reactively.',
          options: [
            { textBn: ":class=\"{ 'is-highlight': isFeatured }\"", textEn: ":class=\"{ 'is-highlight': isFeatured }\"", isCorrect: true },
            { textBn: "class=\"{{ isFeatured }}\"", textEn: "class=\"{{ isFeatured }}\"", isCorrect: false },
            { textBn: "@class=\"is-highlight\"", textEn: "@class=\"is-highlight\"", isCorrect: false },
            { textBn: "v-if=\"is-highlight\"", textEn: "v-if=\"is-highlight\"", isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ডার্ক/লাইট প্রিভিউ বক্স ও `v-if / v-else` ব্যানার তৈরি করো যা `:class` দিয়ে থিম বদলাবে।',
      briefEn: 'Build a card with a theme toggle using `:class` and a `v-if` / `v-else` status banner.',
      tasksBn: [
        '`:class="{ dark: isDark }"` দিয়ে থিম ক্লাস টগল করো।',
        '`v-if="isDark"` এবং `v-else` দিয়ে আলাদা বার্তা দেখাও।',
      ],
      tasksEn: [
        'Bind `:class="{ dark: isDark }"` to the card container.',
        'Switch between two status messages with `v-if` and `v-else`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .box { padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; background: #f8fafc; color: #0f172a; max-width: 340px; }
  .box.dark { background: #0f172a; color: #f8fafc; border-color: #334155; }
</style>
<div id="chDir" class="box">
  <p>Theme Mode</p>
  <button type="button" @click="isDark = !isDark">Switch Theme</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<style>
  .box { padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; background: #f8fafc; color: #0f172a; max-width: 340px; }
  .box.dark { background: #0f172a; color: #f8fafc; border-color: #334155; }
</style>
<div id="chDir" class="box" :class="{ dark: isDark }">
  <p v-if="isDark">🌙 Dark Mode Active</p>
  <p v-else>☀️ Light Mode Active</p>
  <button type="button" @click="isDark = !isDark">Switch Theme</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const isDark = ref(false);
      return { isDark };
    }
  }).mount('#chDir');
</script>`,
      hintBn: 'কন্টেইনার `<div id="chDir" class="box" :class="{ dark: isDark }">` লিখলেই ক্লাস সুন্দরভাবে টগল হবে।',
      hintEn: 'Place `:class="{ dark: isDark }"` alongside the static `class="box"`.',
    },
  },
  'events-v-for': {
    shortTitleBn: 'v-for ও ইভেন্ট (@)',
    shortTitleEn: 'v-for Lists & Events',
    exercise: {
      promptBn: '`v-for` দিয়ে `skills` অ্যারে থেকে প্রতিটি আইটেম রেন্ডার করো এবং ইউনিক `:key` যুক্ত করো।',
      promptEn: 'Render each skill item in `skills` using `v-for` with a unique `:key`.',
      vueExample: `<li v-for="s in skills" :key="s.id">{{ s.name }}</li>`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exLoop">
  <ul>
    <!-- এখানে v-for ব্যবহার করো -->
  </ul>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const skills = ref([
        { id: 1, name: 'Directives' },
        { id: 2, name: 'Reactivity' },
        { id: 3, name: 'Components' }
      ]);
      return { skills };
    }
  }).mount('#exLoop');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exLoop">
  <ul>
    <li v-for="(s, i) in skills" :key="s.id">{{ i + 1 }}. {{ s.name }}</li>
  </ul>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const skills = ref([
        { id: 1, name: 'Directives' },
        { id: 2, name: 'Reactivity' },
        { id: 3, name: 'Components' }
      ]);
      return { skills };
    }
  }).mount('#exLoop');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`v-for` লুপে প্রতিটি এলিমেন্টে `:key="item.id"` দেওয়া কেন গুরুত্বপূর্ণ?',
          questionEn: 'Why is supplying a unique `:key` recommended on every `v-for` element?',
          explanationBn: 'আইটেম যোগ, ডিলিট বা রি-অর্ডার হলে `:key` দেখে Vue নির্দিষ্ট নোড চিহ্নিত করে ও সঠিকভাবে আপডেট করে।',
          explanationEn: '`:key` gives Vue’s virtual DOM diffing a stable identity for each node when arrays reorder or remove items.',
          options: [
            { textBn: 'তালিকা বদলালে Vue প্রতিটি DOM নোড সঠিকভাবে ট্র্যাক করতে পারে', textEn: 'It helps Vue track each node identity across inserts, deletes, and sorts', isCorrect: true },
            { textBn: 'CSS ফাইল কম্প্রেস করার জন্য', textEn: 'To minify CSS stylesheets', isCorrect: false },
            { textBn: 'নইলে HTML ট্যাগ বন্ধ হয় না', textEn: 'Otherwise HTML tags stay unclosed', isCorrect: false },
            { textBn: 'এটি ছাড়া @click কাজ করে না', textEn: '@click stops working without :key', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি শপিং নোট ফর্ম বানাও যেখানে `@submit.prevent` দিয়ে আইটেম যোগ হবে এবং প্রতিটি আইটেমের পাশে ডিলিট বাটন থাকবে।',
      briefEn: 'Create a mini shopping list using `@submit.prevent`, `v-for`, `:key`, and a remove button per row.',
      tasksBn: [
        'ফর্ম সাবমিট হলে নতুন আইটেম `items.value.push(...)` করো।',
        'ডিলিট বাটনে `@click="removeItem(item.id)"` চালাও।',
      ],
      tasksEn: [
        'Add new entries via `@submit.prevent="addItem"`.',
        'Filter out deleted entries via `removeItem(item.id)`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chShop" style="max-width:340px;">
  <form @submit.prevent="addItem" style="display:flex;gap:6px;margin-bottom:8px;">
    <input :value="text" @input="text = $event.target.value" placeholder="Item name..." style="flex:1;padding:6px;" />
    <button type="submit">Add</button>
  </form>
  <ul></ul>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chShop" style="max-width:340px;">
  <form @submit.prevent="addItem" style="display:flex;gap:6px;margin-bottom:8px;">
    <input :value="text" @input="text = $event.target.value" placeholder="Item name..." style="flex:1;padding:6px;" />
    <button type="submit">Add</button>
  </form>
  <ul style="padding-left:18px;margin:0;">
    <li v-for="item in items" :key="item.id" style="margin-bottom:4px;">
      {{ item.name }}
      <button type="button" @click="removeItem(item.id)" style="margin-left:8px;">x</button>
    </li>
  </ul>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      let id = 2;
      const text = ref('');
      const items = ref([{ id: 1, name: 'Green Tea' }]);
      function addItem() {
        const v = text.value.trim();
        if (!v) return;
        items.value.push({ id: id++, name: v });
        text.value = '';
      }
      function removeItem(targetId) {
        items.value = items.value.filter((i) => i.id !== targetId);
      }
      return { text, items, addItem, removeItem };
    }
  }).mount('#chShop');
</script>`,
      hintBn: 'নতুন আইটেম যোগের পর `text.value = ""` করে ইনপুট খালি করে দিও।',
      hintEn: 'Clear `text.value = ""` right after pushing the new item.',
    },
  },
}
