import type { VuePracticeDef } from './types'

export const VUE_PRACTICE_B2: Record<string, VuePracticeDef> = {
  'v-model-forms': {
    shortTitleBn: 'v-model ও ফর্মস',
    shortTitleEn: 'v-model & Forms',
    exercise: {
      promptBn: '`v-model.trim` ব্যবহার করে `email` ইনপুট বাঁধো যাতে বাড়তি স্পেস নিজে থেকেই বাদ পড়ে।',
      promptEn: 'Bind the email input with `v-model.trim` so leading and trailing spaces are stripped automatically.',
      vueExample: `<input v-model.trim="email" type="email" />`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exForm">
  <input type="email" placeholder="  user@dev.io  " />
  <p>Clean length: {{ email.length }} ("{{ email }}")</p>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const email = ref('');
      return { email };
    }
  }).mount('#exForm');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exForm">
  <input v-model.trim="email" type="email" placeholder="  user@dev.io  " />
  <p>Clean length: {{ email.length }} ("{{ email }}")</p>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const email = ref('');
      return { email };
    }
  }).mount('#exForm');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনপুট থেকে পাওয়া সংখ্যা স্ট্রিং হিসেবে না রেখে আসল `number` হিসেবে পেতে কোন মডিফায়ার দরকার?',
          questionEn: 'Which `v-model` modifier ensures numeric input is converted to a JavaScript number instead of a string?',
          explanationBn: '`v-model.number` ইনপুটের ভ্যালুকে স্বয়ংক্রিয়ভাবে সংখ্যা (`number`) টাইপে রূপান্তর করে।',
          explanationEn: '`.number` casts numeric strings into actual JavaScript `number` values.',
          options: [
            { textBn: 'v-model.number', textEn: 'v-model.number', isCorrect: true },
            { textBn: 'v-model.trim', textEn: 'v-model.trim', isCorrect: false },
            { textBn: 'v-model.lazy', textEn: 'v-model.lazy', isCorrect: false },
            { textBn: 'v-model.int', textEn: 'v-model.int', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইভ টিপ (Tip) ক্যালকুলেটর বানাও যেখানে `bill` এবং `tipPercent` ইনপুট দুটি `v-model.number` দিয়ে বাঁধা থাকবে।',
      briefEn: 'Build a reactive tip calculator where both `bill` and `tipPercent` bind via `v-model.number`.',
      tasksBn: [
        'উভয় ইনপুটে `v-model.number` যুক্ত করো।',
        'মোট বিল `{{ (bill + (bill * tipPercent) / 100).toFixed(2) }}` প্রদর্শন করো।',
      ],
      tasksEn: [
        'Bind `bill` and `tipPercent` inputs with `v-model.number`.',
        'Display computed total `{{ (bill + (bill * tipPercent) / 100).toFixed(2) }}`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTip" style="max-width:340px;">
  <label>Bill: <input type="number" /></label><br/>
  <label>Tip %: <input type="number" /></label>
  <p>Total: 0</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTip" style="max-width:340px;display:grid;gap:6px;">
  <label>Bill ($): <input v-model.number="bill" type="number" style="padding:4px;" /></label>
  <label>Tip (%): <input v-model.number="tipPercent" type="number" style="padding:4px;" /></label>
  <p style="margin:4px 0 0;">Total: <strong>\${{ (bill + (bill * tipPercent) / 100).toFixed(2) }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const bill = ref(100);
      const tipPercent = ref(15);
      return { bill, tipPercent };
    }
  }).mount('#chTip');
</script>`,
      hintBn: 'শুরুতে `bill = ref(100)` ও `tipPercent = ref(15)` সেট করে ইনপুটে `v-model.number` বসাও।',
      hintEn: 'Use `v-model.number` on both `<input>` controls so addition does not concatenate strings.',
    },
  },
  'reactivity-ref-reactive': {
    shortTitleBn: 'ref() বনাম reactive()',
    shortTitleEn: 'ref() vs reactive()',
    exercise: {
      promptBn: '`reactive` অবজেক্টকে `toRefs()` দিয়ে নিরাপদে ডিস্ট্রাকচার করো যাতে বাটন ক্লিকে `points` স্ক্রিনে আপডেট হয়।',
      promptEn: 'Use `toRefs(game)` so destructuring `points` preserves live reactivity when clicking +5 Points.',
      vueExample: `const { points } = toRefs(game);`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exReact">
  <p>Points: <strong>{{ points }}</strong></p>
  <button type="button" @click="game.points += 5">+5 Points</button>
</div>
<script>
  const { createApp, reactive, toRefs } = Vue;
  createApp({
    setup() {
      const game = reactive({ points: 10 });
      const { points } = game; // <- এখানে toRefs(game) ব্যবহার করো!
      return { game, points };
    }
  }).mount('#exReact');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exReact">
  <p>Points: <strong>{{ points }}</strong></p>
  <button type="button" @click="game.points += 5">+5 Points</button>
</div>
<script>
  const { createApp, reactive, toRefs } = Vue;
  createApp({
    setup() {
      const game = reactive({ points: 10 });
      const { points } = toRefs(game);
      return { game, points };
    }
  }).mount('#exReact');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`const user = reactive({ name: "Naiem" })` লিখলে পুরো `user` অবজেক্টটিকে `user = { name: "Ali" }` দিয়ে বদলালে কী হবে?',
          questionEn: 'What breaks if you reassign `user = { name: "Ali" }` after `let user = reactive({ name: "Naiem" })`?',
          explanationBn: '`reactive()` কেবল মূল অবজেক্ট রেফারেন্সের সাথে বাঁধা থাকে; পুরো ভেরিয়েবল রি-অ্যাসাইন করলে রিয়েক্টিভিটি বিচ্ছিন্ন হয়ে যায়।',
          explanationEn: 'Reassigning a `reactive` variable replaces the Proxy reference and disconnects template tracking.',
          options: [
            { textBn: 'টেমপ্লেটের সাথে রিয়েক্টিভ সংযোগ বিচ্ছিন্ন হয়ে যায়', textEn: 'Reactivity connection to the template is lost', isCorrect: true },
            { textBn: 'নাম অটোমেটিক বড় হাতের হয়ে যায়', textEn: 'The name becomes uppercase automatically', isCorrect: false },
            { textBn: 'এটি ref-এ রূপান্তর হয়ে যায়', textEn: 'It converts to a ref automatically', isCorrect: false },
            { textBn: 'কোনো সমস্যা ছাড়াই আপডেট হয়', textEn: 'Everything still tracks normally', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: '`ref()` দিয়ে একটি ইউজার সেটিংস কার্ড তৈরি করো যেখানে একটি ক্লিকেই পুরো থিম ও ভাষা কনফিগারেশন অবজেক্ট অদলবদল হবে।',
      briefEn: 'Build a settings card using `ref()` that swaps the entire `config.value` object in one click.',
      tasksBn: [
        '`config = ref({ lang: "EN", mode: "Standard" })` তৈরি করো।',
        'বাটনে ক্লিক করে `config.value = ...` দিয়ে পুরো অবজেক্ট বদলাও।',
      ],
      tasksEn: [
        'Store settings inside `ref({ lang: "EN", mode: "Standard" })`.',
        'Replace `config.value` cleanly on button click.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chConfig" style="padding:10px;border:1px solid #cbd5e1;max-width:320px;">
  <p>{{ config.lang }} — {{ config.mode }}</p>
  <button type="button">Swap Config</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chConfig" style="padding:10px;border:1px solid #cbd5e1;max-width:320px;border-radius:8px;">
  <p><strong>{{ config.lang }}</strong> — {{ config.mode }}</p>
  <button type="button" @click="toggle">Swap Config</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const config = ref({ lang: 'EN', mode: 'Standard' });
      function toggle() {
        config.value = config.value.lang === 'EN'
          ? { lang: 'BN', mode: 'Pro Mentor' }
          : { lang: 'EN', mode: 'Standard' };
      }
      return { config, toggle };
    }
  }).mount('#chConfig');
</script>`,
      hintBn: '`ref` অবজেক্টের ভেতর পুরো নতুন অবজেক্ট `config.value = { ... }` বসালেও রিয়েক্টিভিটি অটুট থাকে।',
      hintEn: 'Assigning a brand-new object to `config.value` stays 100% reactive with `ref()`.',
    },
  },
  'computed-properties': {
    shortTitleBn: 'Computed ও Caching',
    shortTitleEn: 'Computed Properties',
    exercise: {
      promptBn: '`firstName` এবং `lastName` থেকে একটি `fullName` কম্পিউটেড প্রপার্টি তৈরি করো।',
      promptEn: 'Create a `computed()` property named `fullName` combining `firstName` and `lastName`.',
      vueExample: `const fullName = computed(() => firstName.value + ' ' + lastName.value);`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exComp">
  <input v-model="firstName" placeholder="First" />
  <input v-model="lastName" placeholder="Last" />
  <p>Full Name: <strong><!-- fullName দেখাও --></strong></p>
</div>
<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const firstName = ref('Ada');
      const lastName = ref('Lovelace');
      return { firstName, lastName };
    }
  }).mount('#exComp');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exComp">
  <input v-model="firstName" placeholder="First" />
  <input v-model="lastName" placeholder="Last" />
  <p>Full Name: <strong>{{ fullName }}</strong></p>
</div>
<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const firstName = ref('Ada');
      const lastName = ref('Lovelace');
      const fullName = computed(() => (firstName.value + ' ' + lastName.value).trim());
      return { firstName, lastName, fullName };
    }
  }).mount('#exComp');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'টেমপ্লেটের ভেতরে একটি `computed` প্রপার্টি `totalPrice` কীভাবে রেন্ডার করতে হয়?',
          questionEn: 'How do you render a `computed()` property named `totalPrice` inside a Vue template?',
          explanationBn: 'টেমপ্লেটে computed প্রপার্টিকে সাধারণ ভেরিয়েবলের মতোই `{{ totalPrice }}` হিসেবে লেখা হয়, শেষে `()` দিতে হয় না।',
          explanationEn: 'Access computed refs just like regular properties without parentheses: `{{ totalPrice }}`.',
          options: [
            { textBn: '{{ totalPrice }}', textEn: '{{ totalPrice }}', isCorrect: true },
            { textBn: '{{ totalPrice() }}', textEn: '{{ totalPrice() }}', isCorrect: false },
            { textBn: '{{ totalPrice.value() }}', textEn: '{{ totalPrice.value() }}', isCorrect: false },
            { textBn: '{{ computed(totalPrice) }}', textEn: '{{ computed(totalPrice) }}', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `computed` সার্চ ফিল্টার তৈরি করো যা লিস্টের মধ্যে `keyword` মিল থাকা কোর্সগুলো আলাদা করে দেখাবে।',
      briefEn: 'Build a reactive course filter using `computed()` without mutating the original `courses` array.',
      tasksBn: [
        '`filteredCourses = computed(...)` দিয়ে ইনপুট অনুযায়ী ফিল্টার করো।',
        'টেমপ্লেটে `v-for` দিয়ে `filteredCourses` দেখাও এবং `filteredCourses.length` দেখাও।',
      ],
      tasksEn: [
        'Return filtered courses inside `filteredCourses = computed(...)`.',
        'Render both matched count and list with `v-for`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chFilter" style="max-width:340px;">
  <input v-model="keyword" placeholder="Filter courses..." style="padding:6px;width:100%;" />
  <p>Matches: 0</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chFilter" style="max-width:340px;">
  <input v-model="keyword" placeholder="Filter courses..." style="padding:6px;width:100%;margin-bottom:6px;" />
  <p style="margin:0 0 6px;">Matches: <strong>{{ filteredCourses.length }}</strong></p>
  <ul style="padding-left:18px;margin:0;">
    <li v-for="c in filteredCourses" :key="c">{{ c }}</li>
  </ul>
</div>
<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const keyword = ref('');
      const courses = ref(['HTML5', 'CSS Grid', 'Vue 3', 'Pinia', 'Node.js']);
      const filteredCourses = computed(() => {
        const q = keyword.value.toLowerCase().trim();
        return courses.value.filter((c) => c.toLowerCase().includes(q));
      });
      return { keyword, filteredCourses };
    }
  }).mount('#chFilter');
</script>`,
      hintBn: '`courses.value.filter(...)` মূল অ্যারে পরিবর্তন করে না, তাই এটি `computed`-এর জন্য ১০০% নিরাপদ।',
      hintEn: '`Array.prototype.filter()` returns a brand-new array safely inside `computed()`.',
    },
  },
  'watchers-watch-effect': {
    shortTitleBn: 'Watchers ও Side Effects',
    shortTitleEn: 'Watchers & Effects',
    exercise: {
      promptBn: '`volume` পরিবর্তন হলে `watch(volume, ...)` ব্যবহার করে `alertMsg`-এ সতর্কতা দেখাও যখন `newVal > 80` হয়।',
      promptEn: 'Use `watch(volume, ...)` to display a high-volume warning whenever `newVal > 80`.',
      vueExample: `watch(volume, (v) => { warning.value = v > 80 ? 'Too loud!' : 'Safe level'; });`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exWatch">
  <p>Volume: {{ volume }}% — <strong>{{ warning }}</strong></p>
  <button type="button" @click="volume = Math.min(100, volume + 20)">+20%</button>
  <button type="button" @click="volume = Math.max(0, volume - 20)">-20%</button>
</div>
<script>
  const { createApp, ref, watch } = Vue;
  createApp({
    setup() {
      const volume = ref(40);
      const warning = ref('Safe level');
      // এখানে watch(volume, ...) লিখো
      return { volume, warning };
    }
  }).mount('#exWatch');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exWatch">
  <p>Volume: {{ volume }}% — <strong>{{ warning }}</strong></p>
  <button type="button" @click="volume = Math.min(100, volume + 20)">+20%</button>
  <button type="button" @click="volume = Math.max(0, volume - 20)">-20%</button>
</div>
<script>
  const { createApp, ref, watch } = Vue;
  createApp({
    setup() {
      const volume = ref(40);
      const warning = ref('Safe level');
      watch(volume, (v) => {
        warning.value = v > 80 ? 'High Volume Warning!' : 'Safe level';
      });
      return { volume, warning };
    }
  }).mount('#exWatch');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনপুট টাইপ করার সময় আগের পেন্ডিং `setTimeout` টাইমার বাতিল করতে `watch()` কলব্যাকের তৃতীয় আর্গুমেন্ট কোনটি?',
          questionEn: 'Which third argument passed to a `watch()` callback lets you cancel an active `setTimeout` or `AbortController`?',
          explanationBn: '`onCleanup` ফাংশন কল করলে পরের বার ওয়াচার চলার আগেই আগের সাইড-ইফেক্ট (যেমন timer) পরিষ্কার করে দেয়।',
          explanationEn: 'Registering a callback via `onCleanup()` cancels stale timers or pending requests before the watcher re-runs.',
          options: [
            { textBn: 'onCleanup', textEn: 'onCleanup', isCorrect: true },
            { textBn: 'unmountNow', textEn: 'unmountNow', isCorrect: false },
            { textBn: 'computedClear', textEn: 'computedClear', isCorrect: false },
            { textBn: 'clearRef', textEn: 'clearRef', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি নোট এডিটর তৈরি করো যা `watch(note, ...)` দিয়ে প্রতি পরিবর্তনে `status` (সময়) ও `saves` সংখ্যা আপডেট করবে।',
      briefEn: 'Build an auto-saving note editor using `watch()` to record save timestamps with `{ immediate: true }`.',
      tasksBn: [
        '`textarea`-তে `v-model="note"` যোগ করো।',
        '`watch(note, ..., { immediate: true })` দিয়ে `status` ও `saves` আপডেট করো।',
      ],
      tasksEn: [
        'Bind `<textarea>` with `v-model="note"`.',
        'Use `watch` with `{ immediate: true }` to log save count & time.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chNote" style="max-width:340px;">
  <textarea placeholder="Write a note..." style="width:100%;height:70px;padding:6px;"></textarea>
  <p>Status: Idle</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chNote" style="max-width:340px;">
  <textarea v-model="note" placeholder="Write a note..." style="width:100%;height:70px;padding:6px;"></textarea>
  <p style="font-size:13px;">{{ status }} (Changes: {{ saves }})</p>
</div>
<script>
  const { createApp, ref, watch } = Vue;
  createApp({
    setup() {
      const note = ref('Initial draft');
      const saves = ref(0);
      const status = ref('');
      watch(
        note,
        () => {
          saves.value += 1;
          status.value = 'Synced at ' + new Date().toLocaleTimeString();
        },
        { immediate: true }
      );
      return { note, saves, status };
    }
  }).mount('#chNote');
</script>`,
      hintBn: '`watch(source, fn, { immediate: true })` দিলে শুরুতেও ১ বার চলে।',
      hintEn: 'Pass `{ immediate: true }` as the third parameter to `watch()`.',
    },
  },
  'lifecycle-template-refs': {
    shortTitleBn: 'Lifecycle ও Template Refs',
    shortTitleEn: 'Lifecycle & Refs',
    exercise: {
      promptBn: '`onMounted()`-এ `boxRef.value.offsetWidth` মেপে `widthPx`-এ বসাও যাতে বক্সের প্রস্থ স্ক্রিনে দেখা যায়।',
      promptEn: 'Inside `onMounted()`, read `boxRef.value.offsetWidth` and update `widthPx`.',
      vueExample: `onMounted(() => { widthPx.value = boxRef.value?.offsetWidth || 0; });`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exLife">
  <div ref="boxRef" style="width:210px;padding:10px;background:#e0f2fe;color:#0f172a;border-radius:6px;">
    Measured Box
  </div>
  <p>Measured width: <strong>{{ widthPx }}px</strong></p>
</div>
<script>
  const { createApp, ref, onMounted } = Vue;
  createApp({
    setup() {
      const boxRef = ref(null);
      const widthPx = ref(0);
      // এখানে onMounted() লিখো
      return { boxRef, widthPx };
    }
  }).mount('#exLife');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exLife">
  <div ref="boxRef" style="width:210px;padding:10px;background:#e0f2fe;color:#0f172a;border-radius:6px;">
    Measured Box
  </div>
  <p>Measured width: <strong>{{ widthPx }}px</strong></p>
</div>
<script>
  const { createApp, ref, onMounted } = Vue;
  createApp({
    setup() {
      const boxRef = ref(null);
      const widthPx = ref(0);
      onMounted(() => {
        if (boxRef.value) widthPx.value = boxRef.value.offsetWidth;
      });
      return { boxRef, widthPx };
    }
  }).mount('#exLife');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কম্পোনেন্ট DOM থেকে সরে যাওয়ার আগে `setInterval` পরিষ্কার করতে কোন হুক ব্যবহার করা হয়?',
          questionEn: 'Which lifecycle hook cleans up intervals and global listeners right before a component is removed?',
          explanationBn: '`onUnmounted()` কম্পোনেন্ট ধ্বংস হওয়ার ঠিক আগে চলে, তাই মেমোরি লিক এড়াতে এখানে `clearInterval` লেখা হয়।',
          explanationEn: '`onUnmounted()` runs during teardown so intervals and global listeners can be cleaned up safely.',
          options: [
            { textBn: 'onUnmounted()', textEn: 'onUnmounted()', isCorrect: true },
            { textBn: 'onMounted()', textEn: 'onMounted()', isCorrect: false },
            { textBn: 'v-show()', textEn: 'v-show()', isCorrect: false },
            { textBn: 'computed()', textEn: 'computed()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটন ক্লিকে ইনপুট ফোকাস এবং `onMounted()`-এ অটো-স্ট্যাটাস আপডেট সহ কুইক-নোট কার্ড তৈরি করো।',
      briefEn: 'Build a quick-focus search card that focuses `searchEl` on mount and via a shortcut button.',
      tasksBn: [
        '`searchEl = ref(null)` দিয়ে ইনপুট ref বাঁধো।',
        '`onMounted()` ও বাটন ক্লিক উভয় স্থানেই `focusInput()` চালাও।',
      ],
      tasksEn: [
        'Attach `ref="searchEl"` to the `<input>`.',
        'Call `searchEl.value?.focus()` in `onMounted()` and button click.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chFocus" style="max-width:340px;">
  <input type="text" placeholder="Search..." style="padding:6px;" />
  <button type="button">Focus</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chFocus" style="max-width:340px;display:flex;gap:6px;">
  <input ref="searchEl" type="text" placeholder="Search..." style="flex:1;padding:6px;" />
  <button type="button" @click="focusInput">Focus</button>
</div>
<script>
  const { createApp, ref, onMounted } = Vue;
  createApp({
    setup() {
      const searchEl = ref(null);
      function focusInput() {
        if (searchEl.value) searchEl.value.focus();
      }
      onMounted(focusInput);
      return { searchEl, focusInput };
    }
  }).mount('#chFocus');
</script>`,
      hintBn: '`onMounted(focusInput)` লিখলে মাউন্ট হওয়ার সাথে সাথেই ফাংশনটি চলে যাবে।',
      hintEn: 'Pass `focusInput` directly to `onMounted(focusInput)`.',
    },
  },
}
