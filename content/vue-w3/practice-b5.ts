import type { VuePracticeDef } from './types'

export const VUE_PRACTICE_B5: Record<string, VuePracticeDef> = {
  'pinia-state-store': {
    shortTitleBn: 'Pinia স্টেট স্টোর',
    shortTitleEn: 'Pinia State Store',
    exercise: {
      promptBn: '`useThemeStore` নামের শেয়ার্ড স্টোরের `toggle()` অ্যাকশন সম্পূর্ণ করো যাতে বাটন ক্লিকে থিম `"Light"` ও `"Dark"`-এর মধ্যে বদলায়।',
      promptEn: 'Complete the `toggle()` action inside the shared store so clicking switches between `"Light"` and `"Dark"`.',
      vueExample: `function toggle() { mode.value = mode.value === 'Light' ? 'Dark' : 'Light'; }`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exPinia">
  <p>Current Mode: <strong>{{ mode }}</strong></p>
  <button type="button" @click="toggle">Toggle Theme</button>
</div>
<script>
  const { createApp, ref } = Vue;
  const mode = ref('Light');
  const store = {
    mode,
    toggle() {
      // এখানে mode.value টগল করো
    }
  };
  createApp({
    setup() { return { mode: store.mode, toggle: store.toggle }; }
  }).mount('#exPinia');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exPinia" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p style="margin:0 0 8px;">Current Mode: <strong>{{ mode }}</strong></p>
  <button type="button" @click="toggle" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Toggle Theme</button>
</div>
<script>
  const { createApp, ref } = Vue;
  const mode = ref('Light');
  const store = {
    mode,
    toggle() {
      mode.value = mode.value === 'Light' ? 'Dark' : 'Light';
    }
  };
  createApp({
    setup() { return { mode: store.mode, toggle: store.toggle }; }
  }).mount('#exPinia');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Pinia স্টোর থেকে কোনো `action` ফাংশন (যেমন `addItem`) সরাসরি ডিস্ট্রাকচার করলে কি সমস্যা হয়?',
          questionEn: 'What happens if you destructure an action directly (`const { addItem } = useCartStore()`) in Pinia?',
          explanationBn: 'Actions সাধারণ ফাংশন হওয়ায় সেগুলো সরাসরি ডিস্ট্রাকচার করা ১০০% নিরাপদ—শুধু state ও getters-এর জন্য `storeToRefs()` লাগে।',
          explanationEn: 'Actions can be destructured directly with zero issues; only reactive state and getters need `storeToRefs()`.',
          options: [
            { textBn: 'কোনো সমস্যা হয় না, actions সরাসরি ডিস্ট্রাকচার করা যায়', textEn: 'Nothing breaks—actions can be destructured directly', isCorrect: true },
            { textBn: 'স্টোরটি রিসেট হয়ে যায়', textEn: 'The entire store resets to null', isCorrect: false },
            { textBn: 'অ্যাকশনটি সিঙ্ক্রোনাস থাকে না', textEn: 'The function stops executing', isCorrect: false },
            { textBn: 'Vite বিল্ড ফেইল করে', textEn: 'Vite throws a syntax error', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি শেয়ার্ড নোটিফিকেশন স্টোর বানাও যেখানে `<add-alert>` বাটন চাপলে বিচ্ছিন্ন `<badge-header>`-এ unread কাউন্ট সাথে সাথে বাড়বে এবং `markAllRead()` চাপলে ০ হবে।',
      briefEn: 'Build a shared alert store connecting two sibling components: `<add-alert>` increments alerts and `<badge-header>` shows & clears the unread count.',
      tasksBn: [
        '`alerts = ref([])` ও `unread = computed(...)` দিয়ে একটি শেয়ার্ড স্টোর বানাও।',
        '`<badge-header>`-এ unread সংখ্যা ও Clear বাটন এবং `<add-alert>`-এ নতুন অ্যালার্ট যোগ করার বাটন রাখো।',
      ],
      tasksEn: [
        'Define a shared reactive store with `alerts`, `unread` getter, `push()`, and `clear()`.',
        'Connect `<badge-header>` and `<add-alert>` directly to the store without props/emits.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chPinia" style="max-width:340px;">
  <badge-header></badge-header>
  <add-alert></add-alert>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chPinia" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;display:grid;gap:8px;">
  <badge-header></badge-header>
  <add-alert></add-alert>
</div>
<script>
  const { createApp, ref, computed } = Vue;
  const alerts = ref(['Welcome!']);
  const alertStore = {
    alerts,
    unread: computed(() => alerts.value.length),
    push(msg) { alerts.value.push(msg); },
    clear() { alerts.value = []; }
  };
  const app = createApp({});
  app.component('badge-header', {
    setup() { return { unread: alertStore.unread, clear: alertStore.clear }; },
    template: \`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px;background:#0f172a;color:#f8fafc;border-radius:6px;">
        <span>Alerts: <strong>{{ unread }}</strong></span>
        <button type="button" @click="clear" style="padding:3px 8px;background:#ffffff;color:#0f172a;border:none;border-radius:4px;cursor:pointer;">Mark Read</button>
      </div>
    \`
  });
  app.component('add-alert', {
    setup() { return { push: alertStore.push }; },
    template: \`
      <button type="button" @click="push('New message')" style="padding:6px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Push Alert</button>
    \`
  });
  app.mount('#chPinia');
</script>`,
      hintBn: 'দুটি কম্পোনেন্ট একই `alertStore` অবজেক্ট রেফারেন্স করলে কোনো `props` ছাড়াই লাইভ সিঙ্ক থাকবে।',
      hintEn: 'Both components read from the same `alertStore` singleton refs.',
    },
  },
  'http-async-suspense': {
    shortTitleBn: 'Async API ও Suspense',
    shortTitleEn: 'Async & Suspense',
    exercise: {
      promptBn: '`loadUser()` অ্যাসিঙ্ক ফাংশনে `try / catch / finally` বসিয়ে `loading` ও `error` স্টেট সঠিকভাবে আপডেট করো।',
      promptEn: 'Wrap the simulated async call inside `try / catch / finally` so `loading` always resets to `false`.',
      vueExample: `loading.value = true; try { data.value = await fakeApi(); } catch (e) { error.value = e.message; } finally { loading.value = false; }`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exAsync">
  <button type="button" @click="loadUser">Load User</button>
  <p v-if="loading">Loading...</p>
  <p v-else-if="error">{{ error }}</p>
  <p v-else-if="user">Hello, {{ user }}</p>
</div>
<script>
  const { createApp, ref } = Vue;
  const fakeApi = () => new Promise((r) => setTimeout(() => r('Naiem'), 400));
  createApp({
    setup() {
      const user = ref('');
      const loading = ref(false);
      const error = ref('');
      async function loadUser() {
        // এখানে try / catch / finally লিখো
      }
      return { user, loading, error, loadUser };
    }
  }).mount('#exAsync');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exAsync" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" @click="loadUser" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Load User</button>
  <p v-if="loading" style="margin:8px 0 0;">Loading...</p>
  <p v-else-if="error" style="margin:8px 0 0;color:#b91c1c;">{{ error }}</p>
  <p v-else-if="user" style="margin:8px 0 0;">Hello, <strong>{{ user }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  const fakeApi = () => new Promise((r) => setTimeout(() => r('Naiem'), 400));
  createApp({
    setup() {
      const user = ref('');
      const loading = ref(false);
      const error = ref('');
      async function loadUser() {
        loading.value = true;
        error.value = '';
        try {
          user.value = await fakeApi();
        } catch (err) {
          error.value = err.message;
        } finally {
          loading.value = false;
        }
      }
      return { user, loading, error, loadUser };
    }
  }).mount('#exAsync');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`<Suspense>`-এর ভেতরে থাকা কোনো async কম্পোনেন্টে এরর হলে তা ধরার জন্য কোন লাইফসাইকেল হুক ব্যবহৃত হয়?',
          questionEn: 'Which Vue hook catches runtime or async errors thrown by descendants inside `<Suspense>`?',
          explanationBn: '`onErrorCaptured()` প্যারেন্ট কম্পোনেন্টে চাইল্ডের এরর ধরে নিরাপদ ফলব্যাক UI দেখানোর সুযোগ দেয়।',
          explanationEn: '`<Suspense>` delegates error handling to an ancestor’s `onErrorCaptured()` hook.',
          options: [
            { textBn: 'onErrorCaptured()', textEn: 'onErrorCaptured()', isCorrect: true },
            { textBn: 'onBeforeMount()', textEn: 'onBeforeMount()', isCorrect: false },
            { textBn: 'watchEffect()', textEn: 'watchEffect()', isCorrect: false },
            { textBn: 'v-once', textEn: 'v-once', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Retry-সমর্থিত async লোডার বানাও যেখানে প্রথমবার ফেইল হলেও **Retry** বাটনে ক্লিক করে সফলভাবে ডেটা দেখানো যাবে।',
      briefEn: 'Build an async loader with a Retry button that recovers cleanly after a simulated initial failure.',
      tasksBn: [
        'প্রথমবার কল হলে এরর মেসেজ দেখাও ও `Retry` বাটন প্রদর্শন করো।',
        'দ্বিতীয়বার (Retry) চাপলে সফলভাবে `["HTML", "Vue 3"]` তালিকা দেখাও।',
      ],
      tasksEn: [
        'Simulate failure on the first attempt and display a Retry button.',
        'Succeed on the second attempt and render the loaded items.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chRetry" style="max-width:340px;">
  <button type="button" @click="fetchItems">Load</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chRetry" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <p v-if="loading" style="margin:0;">Loading...</p>
  <div v-else-if="error" style="color:#991b1b;">
    <p style="margin:0 0 6px;">{{ error }}</p>
    <button type="button" @click="fetchItems" style="padding:4px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Retry</button>
  </div>
  <ul v-else-if="items.length" style="margin:0;padding-left:18px;">
    <li v-for="i in items" :key="i">{{ i }}</li>
  </ul>
  <button v-else type="button" @click="fetchItems" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Load Data</button>
</div>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      let attempt = 0;
      const items = ref([]);
      const loading = ref(false);
      const error = ref('');
      async function fetchItems() {
        attempt += 1;
        loading.value = true;
        error.value = '';
        await new Promise((r) => setTimeout(r, 350));
        if (attempt === 1) error.value = 'Temporary network glitch!';
        else items.value = ['HTML', 'Vue 3', 'Pinia'];
        loading.value = false;
      }
      return { items, loading, error, fetchItems };
    }
  }).mount('#chRetry');
</script>`,
      hintBn: '`attempt === 1` হলে `error.value` সেট করো, আর Retry চাপলে `attempt === 2`-এ `items.value` পূরণ করো।',
      hintEn: 'Track an `attempt` counter so attempt 1 fails and attempt 2 succeeds.',
    },
  },
  'testing-vitest': {
    shortTitleBn: 'Vitest টেস্টিং বেসিকস',
    shortTitleEn: 'Vitest Testing',
    exercise: {
      promptBn: '`formatPrice(amount)` হেল্পার ফাংশনের জন্য ২টি assert চেক (`pass` বুলিয়ান) সম্পূর্ণ করো যাতে দুটিই `PASS` দেখায়।',
      promptEn: 'Fix the expected output assertions for `formatPrice(amount)` so every check reports `PASS`.',
      vueExample: `expect(formatPrice(100)).toBe('$100.00')`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exTest">
  <p v-for="r in checks" :key="r.label">{{ r.pass ? 'PASS' : 'FAIL' }} — {{ r.label }}</p>
</div>
<script>
  const { createApp, ref } = Vue;
  const formatPrice = (n) => '$' + Number(n).toFixed(2);
  createApp({
    setup() {
      const checks = ref([
        { label: 'formatPrice(50)', pass: formatPrice(50) === '$50' }, // ঠিক করো
        { label: 'formatPrice(12.5)', pass: formatPrice(12.5) === '$12.50' }
      ]);
      return { checks };
    }
  }).mount('#exTest');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exTest" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p v-for="r in checks" :key="r.label" :style="{ margin:'4px 0', padding:'6px 8px', borderRadius:'6px', background: r.pass ? '#dcfce7' : '#fee2e2', color: r.pass ? '#14532d' : '#991b1b' }">
    <strong>{{ r.pass ? 'PASS ✓' : 'FAIL ✗' }}</strong> — {{ r.label }}
  </p>
</div>
<script>
  const { createApp, ref } = Vue;
  const formatPrice = (n) => '$' + Number(n).toFixed(2);
  createApp({
    setup() {
      const checks = ref([
        { label: 'formatPrice(50) === "$50.00"', pass: formatPrice(50) === '$50.00' },
        { label: 'formatPrice(12.5) === "$12.50"', pass: formatPrice(12.5) === '$12.50' }
      ]);
      return { checks };
    }
  }).mount('#exTest');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`@vue/test-utils`-এ চাইল্ড কম্পোনেন্ট থেকে ইমিট হওয়া কাস্টম ইভেন্ট পরীক্ষা করতে কোন মেথড ব্যবহৃত হয়?',
          questionEn: 'Which `@vue/test-utils` method inspects custom events emitted by a mounted component?',
          explanationBn: '`wrapper.emitted("eventName")` ইমিট করা সব ইভেন্ট ও পেলোডের অ্যারে রিটার্ন করে।',
          explanationEn: '`wrapper.emitted("eventName")` returns an array of payloads for every emission of that event.',
          options: [
            { textBn: 'wrapper.emitted("eventName")', textEn: 'wrapper.emitted("eventName")', isCorrect: true },
            { textBn: 'wrapper.props("eventName")', textEn: 'wrapper.props("eventName")', isCorrect: false },
            { textBn: 'wrapper.watch("eventName")', textEn: 'wrapper.watch("eventName")', isCorrect: false },
            { textBn: 'wrapper.ref("eventName")', textEn: 'wrapper.ref("eventName")', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `isValidEmail(str)` ভ্যালিডেটর ফাংশন এবং তার জন্য ৩টি লাইভ টেস্ট কেস (`user@dev.io`, `invalid`, খালি স্ট্রিং) দেখাও।',
      briefEn: 'Implement `isValidEmail(str)` and render a 3-case live test matrix showing PASS/FAIL for valid, missing `@`, and blank inputs.',
      tasksBn: [
        '`isValidEmail(str)` ফাংশনটি ট্রিম করে বেসিক `@` ও `.` চেক করবে।',
        '৩টি কেসের ফলাফল সবুজ `PASS ✓` বা লাল `FAIL ✗` ব্যাজে প্রদর্শন করো।',
      ],
      tasksEn: [
        'Write `isValidEmail(str)` validating trimmed email format.',
        'Display 3 test assertions with green PASS / red FAIL badges.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTest" style="max-width:340px;">
  <p>Add 3 email validation assertions here.</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTest" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;display:grid;gap:6px;">
  <div v-for="t in tests" :key="t.name" :style="{ padding:'6px 8px', borderRadius:'6px', fontSize:'13px', background: t.pass ? '#dcfce7' : '#fee2e2', color: t.pass ? '#14532d' : '#991b1b' }">
    <strong>{{ t.pass ? 'PASS ✓' : 'FAIL ✗' }}</strong> — {{ t.name }}
  </div>
</div>
<script>
  const { createApp, ref } = Vue;
  function isValidEmail(str) {
    const clean = String(str || '').trim();
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(clean);
  }
  createApp({
    setup() {
      const tests = ref([
        { name: 'valid: user@dev.io', pass: isValidEmail('user@dev.io') === true },
        { name: 'invalid: missing @', pass: isValidEmail('userdev.io') === false },
        { name: 'invalid: empty string', pass: isValidEmail('   ') === false }
      ]);
      return { tests };
    }
  }).mount('#chTest');
</script>`,
      hintBn: 'রেগুলার এক্সপ্রেশন `/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/` দিয়ে ক্লিন ইমেইল চেক করো।',
      hintEn: 'Trim the string first, then check against a simple non-whitespace `@` and `.` regex.',
    },
  },
  'performance-best-practices': {
    shortTitleBn: 'পারফরম্যান্স ও Best Practices',
    shortTitleEn: 'Performance Tips',
    exercise: {
      promptBn: 'একই ট্যাগে লেখা `v-for` ও `v-if`-কে নিরাপদ ও দ্রুত করতে `computed()` দিয়ে `activeItems` আলাদা করো।',
      promptEn: 'Refactor the combined `v-for` + `v-if` pattern into a clean `computed()` array named `activeItems`.',
      vueExample: `const activeItems = computed(() => items.value.filter(i => i.active));`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exPerf">
  <ul>
    <!-- activeItems-এর ওপর v-for চালাও -->
    <li v-for="i in items" :key="i.id">{{ i.name }}</li>
  </ul>
</div>
<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const items = ref([
        { id: 1, name: 'Vue 3', active: true },
        { id: 2, name: 'Legacy jQuery', active: false },
        { id: 3, name: 'Pinia', active: true }
      ]);
      return { items };
    }
  }).mount('#exPerf');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exPerf" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <ul style="margin:0;padding-left:18px;">
    <li v-for="i in activeItems" :key="i.id">{{ i.name }}</li>
  </ul>
</div>
<script>
  const { createApp, ref, computed } = Vue;
  createApp({
    setup() {
      const items = ref([
        { id: 1, name: 'Vue 3', active: true },
        { id: 2, name: 'Legacy jQuery', active: false },
        { id: 3, name: 'Pinia', active: true }
      ]);
      const activeItems = computed(() => items.value.filter((i) => i.active));
      return { activeItems };
    }
  }).mount('#exPerf');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি বড় `v-for` তালিকায় সর্ট বা ডিলিট করার সময় `:key` হিসেবে কী ব্যবহার করা সবচেয়ে নিরাপদ?',
          questionEn: 'What should you bind to `:key` on a dynamic `v-for` list that supports sorting and deletion?',
          explanationBn: 'স্থায়ী ও ইউনিক `item.id` দিলে Vue সঠিক DOM নোড পুনর্ব্যবহার করতে পারে এবং ইনপুট/স্টেট ভুল জায়গায় চলে যায় না।',
          explanationEn: 'A stable unique `item.id` ensures Vue tracks and reuses the exact DOM nodes across reorders and deletes.',
          options: [
            { textBn: 'ইউনিক ও স্থায়ী আইডি (:key="item.id")', textEn: 'A unique, stable ID (:key="item.id")', isCorrect: true },
            { textBn: 'লুপের ইনডেক্স (:key="index")', textEn: 'Array index (:key="index")', isCorrect: false },
            { textBn: 'Math.random()', textEn: 'Math.random()', isCorrect: false },
            { textBn: 'কোনো :key না দেওয়া', textEn: 'Omitting :key entirely', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `v-once` স্ট্যাটিক হেডার ও `shallowRef` দিয়ে পরিচালিত বিশাল স্ট্যাটাস ব্যাজ কার্ড তৈরি করো যা Counter বাড়লেও স্ট্যাটিক হেডার রি-রেন্ডার করে না।',
      briefEn: 'Build a card combining a `v-once` static stamp with a `shallowRef` snapshot updater and a live reactive counter.',
      tasksBn: [
        'স্ট্যাটিক ব্যানারে `v-once` ব্যবহার করে প্রথম `count` (`0`) লক রাখো।',
        '`shallowRef({ rows: 1000 })` কে নতুন অবজেক্ট দিয়ে আপডেট করার বাটন রাখো।',
      ],
      tasksEn: [
        'Add a `v-once` element frozen at initial `count` (`0`).',
        'Update a `shallowRef({ rows: 1000 })` by reassigning `.value`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chPerf" style="max-width:340px;">
  <button type="button" @click="count++">Count: {{ count }}</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chPerf" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;display:grid;gap:6px;">
  <div style="display:flex;gap:6px;">
    <button type="button" @click="count++" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Count: {{ count }}</button>
    <button type="button" @click="loadMore" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+500 Rows</button>
  </div>
  <div v-once style="padding:6px 8px;background:#fef9c3;color:#713f12;border-radius:6px;font-size:12px;">Frozen v-once count: {{ count }}</div>
  <div style="padding:6px 8px;background:#dcfce7;color:#14532d;border-radius:6px;font-size:12px;">shallowRef rows: <strong>{{ snapshot.rows }}</strong></div>
</div>
<script>
  const { createApp, ref, shallowRef } = Vue;
  createApp({
    setup() {
      const count = ref(0);
      const snapshot = shallowRef({ rows: 1000 });
      function loadMore() {
        snapshot.value = { rows: snapshot.value.rows + 500 };
      }
      return { count, snapshot, loadMore };
    }
  }).mount('#chPerf');
</script>`,
      hintBn: '`shallowRef` আপডেট করতে `snapshot.value = { rows: ... }` দিয়ে নতুন অবজেক্ট অ্যাসাইন করতে হয়।',
      hintEn: 'Replace `snapshot.value` with a new object so `shallowRef` triggers a re-render.',
    },
  },
}
