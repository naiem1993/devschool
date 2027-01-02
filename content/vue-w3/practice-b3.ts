import type { VuePracticeDef } from './types'

export const VUE_PRACTICE_B3: Record<string, VuePracticeDef> = {
  'components-sfc': {
    shortTitleBn: 'Components ও SFC (.vue)',
    shortTitleEn: 'Components & SFC',
    exercise: {
      promptBn: '`app.component("status-pill", ...)` সম্পূর্ণ করো এবং `#exComp`-এ দুটি আলাদা `<status-pill></status-pill>` বসাও।',
      promptEn: 'Finish registering `<status-pill>` and render two independent instances inside `#exComp`.',
      vueExample: `app.component('status-pill', { setup() { const on = ref(false); return { on }; }, template: '<button @click="on = !on">...</button>' });`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exComp" style="display:flex;gap:8px;">
  <!-- এখানে দুটি status-pill বসাও -->
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({});
  app.component('status-pill', {
    setup() {
      const active = ref(false);
      return { active };
    },
    template: \`<button type="button" @click="active = !active">{{ active ? 'ON' : 'OFF' }}</button>\`
  });
  app.mount('#exComp');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exComp" style="display:flex;gap:8px;">
  <status-pill></status-pill>
  <status-pill></status-pill>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({});
  app.component('status-pill', {
    setup() {
      const active = ref(false);
      return { active };
    },
    template: \`<button type="button" @click="active = !active" style="padding:6px 12px;border-radius:6px;border:1px solid #94a3b8;background:#ffffff;color:#0f172a;cursor:pointer;">{{ active ? 'ON' : 'OFF' }}</button>\`
  });
  app.mount('#exComp');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'সরাসরি HTML ফাইলে (CDN মোডে) নিবন্ধিত `app.component("user-tag", ...)` লেখার সঠিক উপায় কোনটি?',
          questionEn: 'What is the valid way to invoke `app.component("user-tag", ...)` inside an in-DOM HTML template?',
          explanationBn: 'ব্রাউজার HTML পার্সার custom tag self-closing সমর্থন করে না; তাই `<user-tag></user-tag>` সম্পূর্ণ ট্যাগ লিখতে হয়।',
          explanationEn: 'In-DOM HTML requires explicit closing tags (`<user-tag></user-tag>`) rather than self-closing syntax.',
          options: [
            { textBn: '<user-tag></user-tag>', textEn: '<user-tag></user-tag>', isCorrect: true },
            { textBn: '<user-tag />', textEn: '<user-tag />', isCorrect: false },
            { textBn: '{{ user-tag }}', textEn: '{{ user-tag }}', isCorrect: false },
            { textBn: 'v-component="user-tag"', textEn: 'v-component="user-tag"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি পুনর্ব্যবহারযোগ্য `<note-tile>` কম্পোনেন্ট তৈরি করো যার ভেতর নিজস্ব `done` টগল স্টেট থাকবে এবং পেজে তিনটি আলাদা `<note-tile>` রেন্ডার করো।',
      briefEn: 'Build a reusable `<note-tile>` component with its own independent `done` toggle state and mount three tiles.',
      tasksBn: [
        '`app.component("note-tile", ...)`-এ `done = ref(false)` তৈরি করো।',
        'ক্লিক করলে `Done ✓` বা `Pending` টগল হবে এমন তিনটি `<note-tile></note-tile>` দেখাও।',
      ],
      tasksEn: [
        'Register `<note-tile>` with isolated `done = ref(false)` state.',
        'Render three separate `<note-tile></note-tile>` buttons that toggle independently.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTiles" style="display:flex;gap:8px;">
  <!-- এখানে ৩টি note-tile বসাও -->
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTiles" style="display:flex;gap:8px;flex-wrap:wrap;">
  <note-tile></note-tile>
  <note-tile></note-tile>
  <note-tile></note-tile>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({});
  app.component('note-tile', {
    setup() {
      const done = ref(false);
      return { done };
    },
    template: \`
      <button type="button" @click="done = !done" style="padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;cursor:pointer;">
        {{ done ? 'Done ✓' : 'Mark Done' }}
      </button>
    \`
  });
  app.mount('#chTiles');
</script>`,
      hintBn: '`app.component("note-tile", { setup() { ... }, template: "..." })` ব্যবহার করো এবং প্রতিটি ট্যাগের ক্লোজিং ট্যাগ দাও।',
      hintEn: 'Use `app.component("note-tile", ...)` before `app.mount("#chTiles")` and write `<note-tile></note-tile>`.',
    },
  },
  'props-validation': {
    shortTitleBn: 'Props ও Data Flow',
    shortTitleEn: 'Props & Validation',
    exercise: {
      promptBn: '`<user-badge>` কম্পোনেন্টে `name` ও `level` প্রপ পাস করো যাতে `level` ডিফল্টভাবে `"Member"` থাকে এবং স্ক্রিনে দেখায়।',
      promptEn: 'Pass `name` and `level` props to `<user-badge>` with `level` defaulting to `"Member"`.',
      vueExample: `props: { name: { type: String, required: true }, level: { type: String, default: 'Member' } }`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exProps">
  <user-badge name="Rahim" level="Pro"></user-badge>
  <user-badge name="Karim"></user-badge>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('user-badge', {
    // এখানে props যোগ করো
    template: \`<p>{{ name }} — {{ level }}</p>\`
  });
  app.mount('#exProps');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exProps" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <user-badge name="Rahim" level="Pro"></user-badge>
  <user-badge name="Karim"></user-badge>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('user-badge', {
    props: {
      name: { type: String, required: true },
      level: { type: String, default: 'Member' }
    },
    template: \`<p style="margin:4px 0;"><strong>{{ name }}</strong> — {{ level }}</p>\`
  });
  app.mount('#exProps');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বুলিয়ান প্রপ `isAdmin` হিসেবে `true` পাঠানোর সঠিক কোড কোনটি?',
          questionEn: 'Which syntax passes a real boolean `true` value to an `isAdmin` prop?',
          explanationBn: '`:is-admin="true"` (`v-bind`) লিখলে Vue এটিকে জাভাস্ক্রিপ্ট `boolean` হিসেবে পাঠায়; কোলন ছাড়া দিলে স্ট্রিং `"true"` চলে যেত।',
          explanationEn: 'Using `:is-admin="true"` binds a true JavaScript boolean instead of the string `"true"`.',
          options: [
            { textBn: '<user-row :is-admin="true"></user-row>', textEn: '<user-row :is-admin="true"></user-row>', isCorrect: true },
            { textBn: '<user-row is-admin="true"></user-row>', textEn: '<user-row is-admin="true"></user-row>', isCorrect: false },
            { textBn: '<user-row @is-admin="true"></user-row>', textEn: '<user-row @is-admin="true"></user-row>', isCorrect: false },
            { textBn: '<user-row #is-admin="true"></user-row>', textEn: '<user-row #is-admin="true"></user-row>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `<price-tag>` কম্পোনেন্ট বানাও যা `label`, সংখ্যাসূচক `:amount` এবং `:qty` প্রপ নেবে এবং `computed()` দিয়ে মোট দাম দেখাবে।',
      briefEn: 'Build a `<price-tag>` component receiving `label`, numeric `:amount`, and `:qty`, computing the subtotal cleanly.',
      tasksBn: [
        '`props`-এ `label` (String), `amount` (Number) এবং `qty` (Number, default: 1) ডিক্লেয়ার করো।',
        '`computed(() => props.amount * props.qty)` দিয়ে মোট মূল্য দেখাও।',
      ],
      tasksEn: [
        'Declare `label` (String), `amount` (Number), and `qty` (Number, default: 1).',
        'Render `computed(() => props.amount * props.qty)` without mutating props.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chProps" style="max-width:340px;">
  <price-tag label="Notebook" :amount="120" :qty="3"></price-tag>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chProps" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <price-tag label="Notebook" :amount="120" :qty="3"></price-tag>
  <price-tag label="Sticker Pack" :amount="40"></price-tag>
</div>
<script>
  const { createApp, computed } = Vue;
  const app = createApp({});
  app.component('price-tag', {
    props: {
      label: { type: String, required: true },
      amount: { type: Number, required: true },
      qty: { type: Number, default: 1 }
    },
    setup(props) {
      const subtotal = computed(() => props.amount * props.qty);
      return { subtotal };
    },
    template: \`<p style="margin:4px 0;">{{ label }} ({{ qty }}×) = <strong>{{ subtotal }}</strong></p>\`
  });
  app.mount('#chProps');
</script>`,
      hintBn: '`:amount="120"` ও `:qty="3"`-এর আগে কোলন `:` ব্যবহার করতে ভুলবে না।',
      hintEn: 'Remember `:` before `:amount` and `:qty` so Vue sends numbers.',
    },
  },
  'events-emit': {
    shortTitleBn: 'Custom Events (emit)',
    shortTitleEn: 'Custom Events (emit)',
    exercise: {
      promptBn: '`<step-btn>` কম্পোনেন্ট থেকে বাটন ক্লিকে `emit("step", delta)` ফায়ার করো যাতে প্যারেন্টের `total` মান বাড়ে বা কমে।',
      promptEn: 'Emit `"step"` with `props.delta` when clicking `<step-btn>` so the parent `total` updates live.',
      vueExample: `emits: ['step'], setup(props, { emit }) { return { trigger: () => emit('step', props.delta) }; }`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exEmit">
  <p>Total: <strong>{{ total }}</strong></p>
  <step-btn :delta="5" @step="total += $event"></step-btn>
  <step-btn :delta="-1" @step="total += $event"></step-btn>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const total = ref(10);
      return { total };
    }
  });
  app.component('step-btn', {
    props: { delta: Number },
    // এখানে emits এবং @click-এ $emit('step', delta) যোগ করো
    template: \`<button type="button">{{ delta > 0 ? '+' + delta : delta }}</button>\`
  });
  app.mount('#exEmit');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exEmit" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p>Total: <strong>{{ total }}</strong></p>
  <step-btn :delta="5" @step="total += $event" style="margin-right:6px;"></step-btn>
  <step-btn :delta="-1" @step="total += $event"></step-btn>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const total = ref(10);
      return { total };
    }
  });
  app.component('step-btn', {
    props: { delta: Number },
    emits: ['step'],
    template: \`<button type="button" @click="$emit('step', delta)" style="padding:5px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">{{ delta > 0 ? '+' + delta : delta }}</button>\`
  });
  app.mount('#exEmit');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনলাইন ইভেন্ট হ্যান্ডলারে চাইল্ড থেকে পাঠানো পেলোড (payload) ধরতে কোন স্পেশাল ভেরিয়েবল ব্যবহার করা যায়?',
          questionEn: 'In an inline parent event expression (`@step="..."`), which special variable holds the emitted payload?',
          explanationBn: 'টেমপ্লেটের ইনলাইন হ্যান্ডলারে `$event` দিয়ে চাইল্ড থেকে পাঠানো প্রথম আর্গুমেন্ট সরাসরি পাওয়া যায়।',
          explanationEn: '`$event` holds the emitted argument inside inline template listeners.',
          options: [
            { textBn: '$event', textEn: '$event', isCorrect: true },
            { textBn: '$props', textEn: '$props', isCorrect: false },
            { textBn: '$slot', textEn: '$slot', isCorrect: false },
            { textBn: '$emitValue', textEn: '$emitValue', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `<tag-creator>` চাইল্ড কম্পোনেন্ট বানাও যা ইনপুট থেকে টেক্সট লিখে Add চাপলে `emit("create-tag", text)` দিয়ে প্যারেন্টের লিস্টে ট্যাগ যোগ করবে।',
      briefEn: 'Build a `<tag-creator>` child that emits `"create-tag"` with trimmed text to append tags into the parent’s array.',
      tasksBn: [
        'চাইল্ডে `emits: ["create-tag"]` ডিক্লেয়ার করে টেক্সট ইমিট করো ও ইনপুট খালি করো।',
        'প্যারেন্টে `@create-tag="addTag"` দিয়ে ট্যাগগুলো লিস্টে দেখাও।',
      ],
      tasksEn: [
        'Declare `emits: ["create-tag"]`, emit non-empty trimmed text, and reset the input.',
        'Listen in the parent with `@create-tag="addTag"` and render the tags list.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTags" style="max-width:340px;">
  <tag-creator @create-tag="addTag"></tag-creator>
  <ul>
    <li v-for="t in tags" :key="t">{{ t }}</li>
  </ul>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chTags" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <tag-creator @create-tag="addTag"></tag-creator>
  <ul style="padding-left:18px;margin:8px 0 0;">
    <li v-for="(t, i) in tags" :key="i">{{ t }}</li>
  </ul>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const tags = ref(['Vue 3']);
      function addTag(name) {
        tags.value.push(name);
      }
      return { tags, addTag };
    }
  });
  app.component('tag-creator', {
    emits: ['create-tag'],
    setup(_, { emit }) {
      const text = ref('');
      function submit() {
        const clean = text.value.trim();
        if (!clean) return;
        emit('create-tag', clean);
        text.value = '';
      }
      return { text, submit };
    },
    template: \`
      <div style="display:flex;gap:6px;">
        <input v-model="text" placeholder="New tag..." style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
        <button type="button" @click="submit" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Add</button>
      </div>
    \`
  });
  app.mount('#chTags');
</script>`,
      hintBn: '`setup(props, { emit })` থেকে `emit` ডিস্ট্রাকচার করে `emit("create-tag", clean)` কল করো।',
      hintEn: 'Destructure `{ emit }` from the second argument of `setup(props, { emit })`.',
    },
  },
  'component-v-model': {
    shortTitleBn: 'Component v-model',
    shortTitleEn: 'Component v-model',
    exercise: {
      promptBn: '`<search-input>` কম্পোনেন্টে `modelValue` প্রপ ও `update:modelValue` ইমিট জুড়ে প্যারেন্টের `v-model="query"` সক্রিয় করো।',
      promptEn: 'Wire `modelValue` and `update:modelValue` inside `<search-input>` so `v-model="query"` syncs live.',
      vueExample: `<input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" />`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exCModel">
  <search-input v-model="query"></search-input>
  <p>Searching: <strong>{{ query }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const query = ref('vue');
      return { query };
    }
  });
  app.component('search-input', {
    props: ['modelValue'],
    emits: ['update:modelValue'],
    template: \`<input type="text" placeholder="Search..." />\`
  });
  app.mount('#exCModel');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exCModel" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <search-input v-model="query"></search-input>
  <p style="margin:8px 0 0;">Searching: <strong>{{ query }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const query = ref('vue');
      return { query };
    }
  });
  app.component('search-input', {
    props: ['modelValue'],
    emits: ['update:modelValue'],
    template: \`<input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" type="text" placeholder="Search..." style="padding:6px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />\`
  });
  app.mount('#exCModel');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ইভেন্ট নামটি চাইল্ড থেকে প্যারেন্টের ডিফল্ট `v-model` আপডেট করে?',
          questionEn: 'Which exact event name notifies the parent to update a default `v-model` binding?',
          explanationBn: 'ডিফল্ট `v-model` সবসময় `update:modelValue` ইভেন্ট শুনে প্যারেন্টের রিঅ্যাক্টিভ ভেরিয়েবল আপডেট করে।',
          explanationEn: 'Parent `v-model` listens specifically for `update:modelValue`.',
          options: [
            { textBn: 'update:modelValue', textEn: 'update:modelValue', isCorrect: true },
            { textBn: 'change:modelValue', textEn: 'change:modelValue', isCorrect: false },
            { textBn: 'set:value', textEn: 'set:value', isCorrect: false },
            { textBn: 'model-update', textEn: 'model-update', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `<qty-picker v-model="qty">` কম্পোনেন্ট বানাও যেখানে `+` এবং `-` বাটন `update:modelValue` ইমিট করে সংখ্যা ১-এর নিচে নামতে দেবে না।',
      briefEn: 'Build a `<qty-picker v-model="qty">` component whose `+` / `-` buttons emit `update:modelValue` with a minimum of `1`.',
      tasksBn: [
        '`props: { modelValue: Number }` ও `emits: ["update:modelValue"]` ডিক্লেয়ার করো।',
        '`-` বাটনে `Math.max(1, modelValue - 1)` এবং `+` বাটনে `modelValue + 1` ইমিট করো।',
      ],
      tasksEn: [
        'Declare `props: { modelValue: Number }` and `emits: ["update:modelValue"]`.',
        'Emit `Math.max(1, modelValue - 1)` on `-` and `modelValue + 1` on `+`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chQty" style="max-width:340px;">
  <qty-picker v-model="qty"></qty-picker>
  <p>Order Quantity: <strong>{{ qty }}</strong></p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chQty" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <qty-picker v-model="qty"></qty-picker>
  <p style="margin:8px 0 0;">Order Quantity: <strong>{{ qty }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const qty = ref(2);
      return { qty };
    }
  });
  app.component('qty-picker', {
    props: { modelValue: { type: Number, default: 1 } },
    emits: ['update:modelValue'],
    template: \`
      <div style="display:inline-flex;align-items:center;gap:8px;">
        <button type="button" @click="$emit('update:modelValue', Math.max(1, modelValue - 1))" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">-</button>
        <strong>{{ modelValue }}</strong>
        <button type="button" @click="$emit('update:modelValue', modelValue + 1)" style="padding:4px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;cursor:pointer;">+</button>
      </div>
    \`
  });
  app.mount('#chQty');
</script>`,
      hintBn: 'চাইল্ড টেমপ্লেটে সরাসরি `$emit("update:modelValue", ...)` ব্যবহার করলেই প্যারেন্টের `qty` বদলে যাবে।',
      hintEn: 'Call `$emit("update:modelValue", nextValue)` from both button click handlers.',
    },
  },
  'fallthrough-attrs': {
    shortTitleBn: 'Fallthrough Attributes',
    shortTitleEn: 'Fallthrough Attrs',
    exercise: {
      promptBn: '`<labeled-box>`-এ `inheritAttrs: false` দাও এবং ভেতরের `<input>` ট্যাগে `v-bind="$attrs"` বসাও যাতে `placeholder` ও `maxlength` কাজ করে।',
      promptEn: 'Add `inheritAttrs: false` and `v-bind="$attrs"` onto the inner `<input>` of `<labeled-box>`.',
      vueExample: `inheritAttrs: false, template: '<div><input v-bind="$attrs" /></div>'`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exAttrs">
  <labeled-box title="PIN Code" placeholder="4 digits" maxlength="4"></labeled-box>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('labeled-box', {
    props: { title: String },
    // এখানে inheritAttrs: false এবং input-এ v-bind="$attrs" যোগ করো
    template: \`<div><label>{{ title }}: </label><input type="text" /></div>\`
  });
  app.mount('#exAttrs');
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="exAttrs" style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <labeled-box title="PIN Code" placeholder="4 digits" maxlength="4"></labeled-box>
</div>
<script>
  const { createApp } = Vue;
  const app = createApp({});
  app.component('labeled-box', {
    inheritAttrs: false,
    props: { title: String },
    template: \`<div><label style="font-weight:600;">{{ title }}: </label><input v-bind="$attrs" type="text" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></div>\`
  });
  app.mount('#exAttrs');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`inheritAttrs: false` না দিলে `props`-এ ডিক্লেয়ার না করা অ্যাট্রিবিউটগুলো (`id`, `class`, `disabled`) কোথায় বসে?',
          questionEn: 'Without `inheritAttrs: false`, where do undeclared attributes like `id`, `class`, and `disabled` attach?',
          explanationBn: 'ডিফল্টভাবে Fallthrough attributes সরাসরি চাইল্ড কম্পোনেন্টের একক রুট এলিমেন্টে যুক্ত হয়।',
          explanationEn: 'By default, fallthrough attributes attach directly to the component’s single root DOM node.',
          options: [
            { textBn: 'চাইল্ড কম্পোনেন্টের একক রুট এলিমেন্টে', textEn: 'Onto the child component’s single root element', isCorrect: true },
            { textBn: 'document.head-এর ভেতরে', textEn: 'Inside document.head', isCorrect: false },
            { textBn: 'স্বয়ংক্রিয়ভাবে মুছে যায়', textEn: 'They are stripped automatically', isCorrect: false },
            { textBn: 'সব চাইল্ড বাটনে একসাথে', textEn: 'Onto every descendant tag simultaneously', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `<action-card>` তৈরি করো যেখানে ২টি পাশাপাশি রুট এলিমেন্ট থাকবে এবং প্যারেন্টের `@click` ও `title` কেবল দ্বিতীয় `<button>`-এ `v-bind="$attrs"` দিয়ে ফরোয়ার্ড হবে।',
      briefEn: 'Build a multi-root `<action-card>` fragment forwarding parent `@click` and `title` attributes onto its `<button>` using `v-bind="$attrs"`.',
      tasksBn: [
        'রুট হিসেবে পাশাপাশি `<span>` ও `<button v-bind="$attrs">` রাখো।',
        'প্যারেন্ট থেকে `@click="clicks++"` পাস করে বাটন ক্লিকে সংখ্যা বাড়াও।',
      ],
      tasksEn: [
        'Render sibling `<span>` and `<button v-bind="$attrs">` nodes at the root.',
        'Pass `@click="clicks++"` from the parent and verify clicks increment `clicks`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chMulti" style="max-width:340px;">
  <action-card label="Publish" @click="clicks++" title="Click to publish"></action-card>
  <p>Triggered: {{ clicks }}</p>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>
<div id="chMulti" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;border:1px solid #cbd5e1;">
  <action-card label="Publish" @click="clicks++" title="Click to publish"></action-card>
  <p style="margin:8px 0 0;">Triggered: <strong>{{ clicks }}</strong></p>
</div>
<script>
  const { createApp, ref } = Vue;
  const app = createApp({
    setup() {
      const clicks = ref(0);
      return { clicks };
    }
  });
  app.component('action-card', {
    props: { label: String },
    template: \`
      <span style="margin-right:8px;font-weight:600;">Action:</span>
      <button v-bind="$attrs" type="button" style="padding:5px 12px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">
        {{ label }}
      </button>
    \`
  });
  app.mount('#chMulti');
</script>`,
      hintBn: 'একাধিক রুট ট্যাগ থাকলে যেকোনো নির্দিষ্ট ট্যাগে `v-bind="$attrs"` লিখে দিলেই Fallthrough ওয়ার্নিং দূর হয় এবং ইভেন্ট কাজ করে।',
      hintEn: 'Adding `v-bind="$attrs"` to the `<button>` resolves multi-root fallthrough warnings and wires `@click`.',
    },
  },
}
