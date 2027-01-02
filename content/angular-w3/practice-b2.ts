import type { AngularPracticeDef } from './types'

export const ANGULAR_PRACTICE_B2: Record<string, AngularPracticeDef> = {
  'signals-core': {
    shortTitleBn: 'Signals কোর',
    shortTitleEn: 'Signals Core',
    exercise: {
      promptBn: 'সিমুলেটরে `tempC` Signal-কে সেলসিয়াস থেকে ফারেনহাইটে রূপান্তর করার `computed()` ফর্মুলা (`c * 9 / 5 + 32`) সম্পূর্ণ করো।',
      promptEn: 'Complete the `computed()` conversion formula (`c * 9 / 5 + 32`) so changing Celsius updates Fahrenheit live.',
      tsExample: `tempC = signal(25);\ntempF = computed(() => Math.round(this.tempC() * 9 / 5 + 32));`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <label>Celsius: <input id="tc" type="number" value="25" oninput="syncTemp()" style="width:70px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  <p style="margin:8px 0 0;">Fahrenheit: <strong id="tf">--</strong>°F</p>
</div>
<script>
  function syncTemp() {
    const c = Number(document.getElementById('tc').value) || 0;
    // TODO: c * 9 / 5 + 32 হিসাব করে #tf-এ বসাও
    document.getElementById('tf').textContent = c;
  }
  syncTemp();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <label>Celsius: <input id="tc" type="number" value="25" oninput="syncTemp()" style="width:70px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /></label>
  <p style="margin:8px 0 0;">Fahrenheit: <strong id="tf">77</strong>°F</p>
</div>
<script>
  function syncTemp() {
    const c = Number(document.getElementById('tc').value) || 0;
    const f = Math.round((c * 9) / 5 + 32);
    document.getElementById('tf').textContent = f;
  }
  syncTemp();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'আগের মানের ওপর ভিত্তি করে `count` Signal ১ বাড়াতে কোনটি সঠিক?',
          questionEn: 'Which statement cleanly increments a `count` signal based on its previous value?',
          explanationBn: '`signal.update(prev => prev + 1)` আগের মান পড়ে নিরাপদে নতুন মান সেট করে।',
          explanationEn: '`.update(prev => prev + 1)` computes the next state from the current signal value.',
          options: [
            { textBn: 'this.count.update(n => n + 1)', textEn: 'this.count.update(n => n + 1)', isCorrect: true },
            { textBn: 'this.count()++', textEn: 'this.count()++', isCorrect: false },
            { textBn: 'this.count = this.count + 1', textEn: 'this.count = this.count + 1', isCorrect: false },
            { textBn: 'this.count.push(1)', textEn: 'this.count.push(1)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Signal-চালিত পমোডোরো/ওয়াটার ট্র্যাকার বানাও যেখানে `+250ml` ও `Reset` বাটন, লক্ষ্যমাত্রা `2000ml` এবং `computed()` শতাংশ (`%`) দেখাবে।',
      briefEn: 'Build a reactive water-intake tracker simulating `intake()`, `goal()`, and a `computed()` progress percentage.',
      tasksBn: [
        'ইনটেক বাড়ানোর জন্য `+250ml` ও `Reset` বাটন যোগ করো।',
        'লক্ষ্য `2000ml`-এর বিপরীতে শতকরা প্রোগ্রেস (`%`) ও স্ট্যাটাস মেসেজ দেখাও।',
      ],
      tasksEn: [
        'Add `+250ml` and `Reset` buttons updating the intake state.',
        'Compute and display the percentage toward `2000ml` plus a completion message.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
  <p>Intake: <strong id="wVal">0</strong> / 2000 ml (<span id="wPct">0%</span>)</p>
  <button type="button" onclick="addWater(250)">+250ml</button>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="font-size:14px;margin-bottom:6px;">Intake: <strong id="wVal">0</strong> / 2000 ml (<strong id="wPct" style="color:#0284c7;">0%</strong>)</div>
  <div style="height:10px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-bottom:8px;">
    <div id="wBar" style="height:100%;width:0%;background:#0284c7;transition:width .2s;"></div>
  </div>
  <div style="display:flex;gap:6px;">
    <button type="button" onclick="addWater(250)" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+250ml</button>
    <button type="button" onclick="resetWater()" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">Reset</button>
  </div>
  <div id="wMsg" style="margin-top:6px;font-size:12px;color:#15803d;"></div>
</div>
<script>
  let intake = 0;
  const goal = 2000;
  function renderWater() {
    const pct = Math.min(100, Math.round((intake / goal) * 100));
    document.getElementById('wVal').textContent = intake;
    document.getElementById('wPct').textContent = pct + '%';
    document.getElementById('wBar').style.width = pct + '%';
    document.getElementById('wMsg').textContent = intake >= goal ? 'Daily goal reached!' : '';
  }
  function addWater(ml) { intake += ml; renderWater(); }
  function resetWater() { intake = 0; renderWater(); }
  renderWater();
</script>`,
      hintBn: '`pct = Math.min(100, Math.round((intake / 2000) * 100))` দিয়ে প্রোগ্রেস বারের `width` সেট করো।',
      hintEn: 'Compute `Math.min(100, Math.round((intake / goal) * 100))` to drive both text and bar width.',
    },
  },
  'pipes-formatting': {
    shortTitleBn: 'Pipes ও ফরম্যাটিং',
    shortTitleEn: 'Pipes & Formatting',
    exercise: {
      promptBn: 'কাস্টম `slugify` পাইপ সিমুলেটরটি সম্পূর্ণ করো যা লেখা ছোট হাতের করে স্পেসগুলো `-` দিয়ে প্রতিস্থাপন করে।',
      promptEn: 'Finish the `slugify` pipe simulation so input text becomes lowercase with spaces replaced by hyphens.',
      tsExample: `@Pipe({ name: 'slugify' })\nexport class SlugifyPipe implements PipeTransform {\n  transform(v: string): string { return v.trim().toLowerCase().replace(/\\s+/g, '-'); }\n}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="slIn" type="text" value="Hello Angular Pipes" oninput="makeSlug()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <p style="margin:8px 0 0;">Slug: <code id="slOut"></code></p>
</div>
<script>
  function makeSlug() {
    const v = document.getElementById('slIn').value;
    document.getElementById('slOut').textContent = v;
  }
  makeSlug();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="slIn" type="text" value="Hello Angular Pipes" oninput="makeSlug()" style="width:220px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <p style="margin:8px 0 0;">Slug: <code id="slOut" style="color:#0284c7;font-weight:700;">hello-angular-pipes</code></p>
</div>
<script>
  function makeSlug() {
    const v = document.getElementById('slIn').value.trim().toLowerCase().replace(/\\s+/g, '-');
    document.getElementById('slOut').textContent = v;
  }
  makeSlug();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ডেকোরেটর দিয়ে একটি ক্লাসকে Angular Pipe হিসেবে চিহ্নিত করা হয়?',
          questionEn: 'Which decorator marks a TypeScript class as an Angular Pipe?',
          explanationBn: '`@Pipe({ name: ... })` ডেকোরেটর ক্লাসটিকে টেমপ্লেটে `|` দিয়ে ব্যবহারযোগ্য করে।',
          explanationEn: 'Use `@Pipe({ name: "..." })` above a class implementing `PipeTransform`.',
          options: [
            { textBn: '@Pipe({ name: "..." })', textEn: '@Pipe({ name: "..." })', isCorrect: true },
            { textBn: '@Transform({ name: "..." })', textEn: '@Transform({ name: "..." })', isCorrect: false },
            { textBn: '@Format()', textEn: '@Format()', isCorrect: false },
            { textBn: '@Injectable()', textEn: '@Injectable()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইভ `fileSize` কাস্টম পাইপ প্রিভিউ বানাও যা বাইট (bytes) ইনপুট নিয়ে `B`, `KB`, অথবা `MB` ফরম্যাটে দেখাবে।',
      briefEn: 'Create a custom `fileSize` pipe simulator converting bytes into readable `B`, `KB`, or `MB` strings.',
      tasksBn: [
        'বাইট সংখ্যা নেওয়ার জন্য একটি number input রাখো।',
        '1024-এর কম হলে `B`, 1MB-এর কম হলে `KB`, এবং বেশি হলে `MB` (২ দশমিক ঘর পর্যন্ত) দেখাও।',
      ],
      tasksEn: [
        'Provide a numeric input for bytes.',
        'Format values as `B`, `KB`, or `MB` (2 decimals) accurately.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="fsIn" type="number" value="204800" oninput="fmtSize()" />
  <p>Output: <strong id="fsOut">--</strong></p>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
  <label style="font-size:12px;font-weight:700;">Bytes:</label>
  <input id="fsIn" type="number" value="204800" min="0" oninput="fmtSize()" style="width:140px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-left:6px;" />
  <p style="margin:8px 0 0;"><code>bytes | fileSize</code> → <strong id="fsOut" style="color:#15803d;">200.00 KB</strong></p>
</div>
<script>
  function fmtSize() {
    const b = Math.max(0, Number(document.getElementById('fsIn').value) || 0);
    let out = b + ' B';
    if (b >= 1024 * 1024) out = (b / (1024 * 1024)).toFixed(2) + ' MB';
    else if (b >= 1024) out = (b / 1024).toFixed(2) + ' KB';
    document.getElementById('fsOut').textContent = out;
  }
  fmtSize();
</script>`,
      hintBn: '`1024 * 1024` দিয়ে ভাগ করে `MB` এবং `1024` দিয়ে ভাগ করে `KB` বের করো।',
      hintEn: 'Check `>= 1024 * 1024` first for `MB`, then `>= 1024` for `KB`.',
    },
  },
  'inputs-outputs': {
    shortTitleBn: 'input() ও output()',
    shortTitleEn: 'Inputs & Outputs',
    exercise: {
      promptBn: 'চাইল্ড `BadgeButton`-এ ক্লিক করলে `selected.emit(label)` সিমুলেট করো যাতে প্যারেন্টের মেসেজ আপডেট হয়।',
      promptEn: 'Wire the child buttons so clicking emits the chosen label up to the parent banner.',
      tsExample: `label = input.required<string>();\nselected = output<string>();`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="pick('Angular')">Angular</button>
  <button type="button" onclick="pick('TypeScript')">TypeScript</button>
  <p id="parOut">Selected: none</p>
</div>
<script>
  function pick(label) { /* #parOut আপডেট করো */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="pick('Angular')" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;margin-right:6px;cursor:pointer;">Angular</button>
  <button type="button" onclick="pick('TypeScript')" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">TypeScript</button>
  <p id="parOut" style="margin:8px 0 0;font-weight:700;color:#15803d;">Selected: none</p>
</div>
<script>
  function pick(label) {
    document.getElementById('parOut').textContent = 'Parent received (selected): ' + label;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনপুট ভ্যালু স্ট্রিং হিসেবে এলেও সেটিকে স্বয়ংক্রিয়ভাবে নাম্বারে রূপান্তর করতে কোন অপশন ব্যবহার করবে?',
          questionEn: 'Which `input()` option lets you coerce an incoming value (e.g., string to number)?',
          explanationBn: '`input(0, { transform: numberAttribute })` বা কাস্টম `transform` ফাংশন দিয়ে মানটি কনভার্ট করা যায়।',
          explanationEn: 'Pass `{ transform: ... }` to `input()` to normalize incoming values automatically.',
          options: [
            { textBn: '{ transform: ... }', textEn: '{ transform: ... }', isCorrect: true },
            { textBn: '{ convertTo: ... }', textEn: '{ convertTo: ... }', isCorrect: false },
            { textBn: '{ parse: ... }', textEn: '{ parse: ... }', isCorrect: false },
            { textBn: '{ pipe: ... }', textEn: '{ pipe: ... }', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `ConfirmBanner` চাইল্ড কার্ড বানাও যেখান থেকে `Confirm` বা `Cancel` চাপলে প্যারেন্টের স্ট্যাটাস লগ আপডেট হবে।',
      briefEn: 'Build a reusable confirmation card that emits `confirmed` or `cancelled` events to its parent.',
      tasksBn: [
        'চাইল্ড বক্সে `Confirm` এবং `Cancel` বাটন রাখো।',
        'প্রতিটি ক্লিকে প্যারেন্টে আলাদা ইভেন্ট মেসেজ ও রঙ দেখাও।',
      ],
      tasksEn: [
        'Include `Confirm` and `Cancel` buttons inside the child card.',
        'Display distinct parent status feedback when each event fires.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="onAction('confirm')">Confirm</button>
  <p id="res">Waiting...</p>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="font-size:12px;color:#0284c7;font-weight:700;margin-bottom:6px;">Child: &lt;app-confirm-banner&gt;</div>
  <p style="margin:0 0 8px;font-size:13px;">Delete this draft item?</p>
  <button type="button" onclick="onAction('confirmed')" style="padding:5px 11px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;margin-right:6px;cursor:pointer;">Confirm</button>
  <button type="button" onclick="onAction('cancelled')" style="padding:5px 11px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">Cancel</button>
  <p id="res" style="margin:10px 0 0;font-size:13px;font-weight:700;color:#475569;">Parent status: waiting...</p>
</div>
<script>
  function onAction(type) {
    const el = document.getElementById('res');
    el.textContent = type === 'confirmed'
      ? 'Parent received (confirmed) -> Deleted!'
      : 'Parent received (cancelled) -> Kept safe.';
    el.style.color = type === 'confirmed' ? '#b91c1c' : '#15803d';
  }
</script>`,
      hintBn: 'একটি হ্যান্ডলার ফাংশনে `type` প্যারামিটার পাঠিয়ে টেক্সট ও রঙ বদলাও।',
      hintEn: 'Pass the emitted event type into a single parent handler that updates status text and color.',
    },
  },
  'two-way-model': {
    shortTitleBn: '[(ngModel)] ও model()',
    shortTitleEn: 'Two-Way & model()',
    exercise: {
      promptBn: 'একটি ফন্ট-সাইজ `model()` স্লাইডার সিমুলেট করো যাতে স্লাইডার টানলেই প্রিভিউ টেক্সটের সাইজ সাথে সাথে বদলায়।',
      promptEn: 'Complete the range slider binding so dragging immediately resizes the preview paragraph.',
      tsExample: `fontSize = model(16);\n// Template: <app-size-slider [(fontSize)]="textPx" />`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="szR" type="range" min="12" max="28" value="16" oninput="syncSz(this.value)" />
  <p id="szTxt" style="margin:8px 0 0;">Preview text</p>
</div>
<script>
  function syncSz(v) { /* fontSize আপডেট করো */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="szR" type="range" min="12" max="28" value="16" oninput="syncSz(this.value)" />
  <span id="szLbl" style="font-size:12px;font-weight:700;margin-left:6px;">16px</span>
  <p id="szTxt" style="margin:8px 0 0;font-size:16px;">Preview text</p>
</div>
<script>
  function syncSz(v) {
    document.getElementById('szLbl').textContent = v + 'px';
    document.getElementById('szTxt').style.fontSize = v + 'px';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`<app-toggle [(on)]="darkMode" />` আসলে নিচের কোন সিনট্যাক্সের শর্টহ্যান্ড?',
          questionEn: '`<app-toggle [(on)]="darkMode" />` is shorthand for which pair of bindings?',
          explanationBn: 'Angular-এর banana-in-a-box সিনট্যাক্সে `[x]` এবং `(xChange)` একসাথে যুক্ত থাকে।',
          explanationEn: 'Two-way binding expands to `[on]="darkMode" (onChange)="darkMode = $event"` (or signal sync).',
          options: [
            { textBn: '[on] এবং (onChange)', textEn: '[on] and (onChange)', isCorrect: true },
            { textBn: '[on] এবং (onUpdate)', textEn: '[on] and (onUpdate)', isCorrect: false },
            { textBn: '(on) এবং [changeOn]', textEn: '(on) and [changeOn]', isCorrect: false },
            { textBn: 'শুধুমাত্র [ngOn]', textEn: 'Only [ngOn]', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি কাস্টম টগল সুইচ চাইল্ড বানাও যা `[(enabled)]` মডেলের মাধ্যমে প্যারেন্টের সাথে দুই দিকেই সিঙ্ক হবে।',
      briefEn: 'Build a bidirectional toggle switch simulating `[(enabled)]` shared between parent and child.',
      tasksBn: [
        'চাইল্ডে টগল বাটন রাখো যেটি ক্লিকে ON/OFF অদলবদল করবে।',
        'প্যারেন্ট থেকেও আলাদা একটি `Force OFF` বাটন দিয়ে চাইল্ড আপডেট করো।',
      ],
      tasksEn: [
        'Add a child toggle button flipping the boolean state.',
        'Add a parent `Force OFF` button proving downward sync back to the child.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="flip()">Toggle</button>
  <span id="st">OFF</span>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
    <button type="button" id="tgBtn" onclick="flip()" style="padding:6px 14px;background:#64748b;color:#ffffff;border:none;border-radius:99px;font-weight:700;cursor:pointer;">Child: OFF</button>
    <button type="button" onclick="forceOff()" style="padding:5px 10px;background:#0f172a;color:#e2e8f0;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Parent: Force OFF</button>
  </div>
  <div style="font-size:13px;">Parent enabled(): <strong id="st">false</strong></div>
</div>
<script>
  let enabled = false;
  function renderTg() {
    const b = document.getElementById('tgBtn');
    b.textContent = enabled ? 'Child: ON' : 'Child: OFF';
    b.style.background = enabled ? '#16a34a' : '#64748b';
    document.getElementById('st').textContent = String(enabled);
  }
  function flip() { enabled = !enabled; renderTg(); }
  function forceOff() { enabled = false; renderTg(); }
  renderTg();
</script>`,
      hintBn: 'একটি `renderTg()` ফাংশন দিয়ে প্যারেন্ট টেক্সট ও চাইল্ড বাটন একসাথে আপডেট করো।',
      hintEn: 'Centralize UI syncing in `renderTg()` called by both child and parent actions.',
    },
  },
  'lifecycle-viewchild': {
    shortTitleBn: 'Lifecycle ও viewChild()',
    shortTitleEn: 'Lifecycle & viewChild()',
    exercise: {
      promptBn: '`Reset & Focus` বাটনে ক্লিক করলে ইনপুট বক্স খালি হয়ে যেন সাথে সাথে ফোকাস ফিরে পায় (`viewChild()` আচরণ)।',
      promptEn: 'Make the `Clear & Focus` button clear the text input and focus it immediately like a `viewChild()` ref.',
      tsExample: `searchEl = viewChild.required<ElementRef<HTMLInputElement>>('searchEl');\nclear() { const el = this.searchEl().nativeElement; el.value = ''; el.focus(); }`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="qBox" type="text" value="Hello" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <button type="button" onclick="clearFocus()">Clear & Focus</button>
</div>
<script>
  function clearFocus() { /* খালি ও ফোকাস করো */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="qBox" type="text" value="Hello" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <button type="button" onclick="clearFocus()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;margin-left:6px;cursor:pointer;">Clear & Focus</button>
</div>
<script>
  function clearFocus() {
    const el = document.getElementById('qBox');
    el.value = '';
    el.focus();
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'টেমপ্লেটের `#myBox` এলিমেন্টটি যদি অবশ্যই থাকবে নিশ্চিত হও, তবে কোন Signal Query লিখবে?',
          questionEn: 'Which signal query guarantees a non-undefined template reference after rendering?',
          explanationBn: '`viewChild.required<ElementRef>("myBox")` ব্যবহার করলে বারবার `?.` চেক না করেই নিরাপদে ব্যবহার করা যায়।',
          explanationEn: '`viewChild.required()` removes optional chaining when the queried element is always present.',
          options: [
            { textBn: 'viewChild.required("myBox")', textEn: 'viewChild.required("myBox")', isCorrect: true },
            { textBn: 'viewChild.optional("myBox")', textEn: 'viewChild.optional("myBox")', isCorrect: false },
            { textBn: 'queryChild("myBox")', textEn: 'queryChild("myBox")', isCorrect: false },
            { textBn: 'domRef("myBox")', textEn: 'domRef("myBox")', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইভ টাইমার উইজেট বানাও যেখানে `Start` ও `Stop` বাটন থাকবে এবং `Destroy` চাপলে টাইমার পরিষ্কার (`clearInterval`) হয়ে যাবে।',
      briefEn: 'Build a timer widget demonstrating `DestroyRef.onDestroy()` cleanup when a component unmounts.',
      tasksBn: [
        'প্রতি সেকেন্ডে সেকেন্ড কাউন্টার বাড়ানোর `Start` ও `Stop` বাটন রাখো।',
        '`Destroy Component` বাটন চাপলে অবশ্যই `clearInterval()` কল করে লগে মেসেজ দেখাও।',
      ],
      tasksEn: [
        'Implement `Start` and `Stop` controls driving a 1-second interval.',
        'Implement `Destroy` to clear the interval and log cleanup confirmation.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p>Elapsed: <strong id="tm">0</strong>s</p>
  <button type="button" onclick="startTm()">Start</button>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="font-size:15px;margin-bottom:8px;">Elapsed: <strong id="tm">0</strong>s</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="startTm()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Start</button>
    <button type="button" onclick="stopTm()" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">Stop</button>
    <button type="button" onclick="destroyTm()" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Destroy</button>
  </div>
  <div id="tmMsg" style="font-size:12px;color:#0284c7;">Status: idle</div>
</div>
<script>
  let sec = 0;
  let id = null;
  function startTm() {
    if (id !== null) return;
    id = setInterval(() => {
      sec += 1;
      document.getElementById('tm').textContent = sec;
    }, 1000);
    document.getElementById('tmMsg').textContent = 'Status: running interval #' + id;
  }
  function stopTm() {
    if (id !== null) { clearInterval(id); id = null; }
    document.getElementById('tmMsg').textContent = 'Status: paused';
  }
  function destroyTm() {
    if (id !== null) { clearInterval(id); id = null; }
    sec = 0;
    document.getElementById('tm').textContent = '0';
    document.getElementById('tmMsg').textContent = 'DestroyRef.onDestroy(): interval cleared safely!';
  }
</script>`,
      hintBn: 'টাইমারের আইডি ভেরিয়েবলে রেখে `stopTm()` এবং `destroyTm()` উভয় জায়গায় `clearInterval(id)` করো।',
      hintEn: 'Guard against duplicate intervals by checking `if (id !== null) return;` before starting.',
    },
  },
}
