import type { AngularPracticeDef } from './types'

export const ANGULAR_PRACTICE_B1: Record<string, AngularPracticeDef> = {
  'intro-cli-setup': {
    shortTitleBn: 'CLI ও Standalone সেটআপ',
    shortTitleEn: 'CLI & Setup',
    exercise: {
      promptBn: '`ng generate` শর্টকাট বাটনের আউটপুট আপডেট করো যাতে `service` এবং `component` দুটি কমান্ডই দেখায়।',
      promptEn: 'Update the CLI helper button handler so clicking displays both `ng g c` and `ng g s` commands.',
      tsExample: `bootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showGen()">Show Service Command</button>
  <pre id="genOut">Click button...</pre>
</div>
<script>
  function showGen() {
    document.getElementById('genOut').textContent = 'ng g c profile';
  }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showGen()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Show CLI Commands</button>
  <pre id="genOut" style="margin:8px 0 0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;">Click button...</pre>
</div>
<script>
  function showGen() {
    document.getElementById('genOut').textContent = 'ng g c profile\\nng g s auth';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নতুন Angular সার্ভিস (যেমন `cart`) তৈরির CLI শর্টহ্যান্ড কমান্ড কোনটি?',
          questionEn: 'Which CLI shorthand generates a new Angular service named `cart`?',
          explanationBn: '`ng g s cart` হলো `ng generate service cart`-এর সংক্ষিপ্ত রূপ।',
          explanationEn: '`ng g s cart` generates `cart.service.ts` and its unit test file.',
          options: [
            { textBn: 'ng g s cart', textEn: 'ng g s cart', isCorrect: true },
            { textBn: 'ng g c cart', textEn: 'ng g c cart', isCorrect: false },
            { textBn: 'ng serve cart', textEn: 'ng serve cart', isCorrect: false },
            { textBn: 'ng add-service cart', textEn: 'ng add-service cart', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ইন্টারেক্টিভ ফোল্ডার গাইড তৈরি করো যেখানে `main.ts`, `app.config.ts` ও `app.routes.ts` বাটনে চাপলে প্রতিটির ভূমিকা দেখাবে।',
      briefEn: 'Build an interactive starter-file explorer explaining `main.ts`, `app.config.ts`, and `app.routes.ts`.',
      tasksBn: [
        '৩টি ফাইলের জন্য আলাদা বাটন রাখো।',
        'প্রতিটি বাটনে ক্লিক করলে তার দায়িত্ব একটি বক্সে প্রদর্শন করো।',
      ],
      tasksEn: [
        'Add buttons for `main.ts`, `app.config.ts`, and `app.routes.ts`.',
        'Render a clear description inside the info panel on click.',
      ],
      starterHtml: `<div style="max-width:360px;">
  <button type="button" onclick="pick('main')">main.ts</button>
  <p id="info">Select a file...</p>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="pick('main')" style="padding:4px 8px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">main.ts</button>
    <button type="button" onclick="pick('cfg')" style="padding:4px 8px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">app.config.ts</button>
    <button type="button" onclick="pick('rt')" style="padding:4px 8px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">app.routes.ts</button>
  </div>
  <p id="info" style="margin:0;font-size:13px;">Select a file above.</p>
</div>
<script>
  const DESC = {
    main: 'Bootstraps AppComponent using bootstrapApplication().',
    cfg: 'Registers global providers such as provideRouter() & provideHttpClient().',
    rt: 'Defines URL paths mapped to Angular components.'
  };
  function pick(k) { document.getElementById('info').textContent = DESC[k]; }
</script>`,
      hintBn: 'একটি অবজেক্ট ম্যাপে ৩টি ফাইলের বর্ণনা রেখে `onclick="pick(...)"` দিয়ে দেখাও।',
      hintEn: 'Store descriptions in a plain object lookup keyed by button ID.',
    },
  },
  'components-templates': {
    shortTitleBn: 'Components ও {{ }}',
    shortTitleEn: 'Components & {{ }}',
    exercise: {
      promptBn: 'ইনপুট বক্সে `price` ও `qty` বদলালে মোট দাম `price * qty` প্রদর্শন করো (Angular `{{ price * qty }}` আচরণের মতো)।',
      promptEn: 'Update the live preview so changing `price` or `qty` immediately renders `price * qty`.',
      tsExample: `template: \`<p>Total: \${{ price * qty }}</p>\``,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="pr" type="number" value="25" oninput="calc()" />
  <input id="qt" type="number" value="2" oninput="calc()" />
  <p>Total: <strong id="tot">0</strong></p>
</div>
<script>
  function calc() { /* এখানে price * qty বসাও */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="pr" type="number" value="25" oninput="calc()" style="width:70px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" /> ×
  <input id="qt" type="number" value="2" oninput="calc()" style="width:60px;padding:4px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <p style="margin:8px 0 0;">Total: <strong id="tot">50</strong></p>
</div>
<script>
  function calc() {
    const p = Number(document.getElementById('pr').value) || 0;
    const q = Number(document.getElementById('qt').value) || 0;
    document.getElementById('tot').textContent = p * q;
  }
  calc();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Angular কম্পোনেন্টের `styles` / `styleUrl` ডিফল্টভাবে কোথায় প্রযোজ্য হয়?',
          questionEn: 'By default, where do styles defined inside `@Component({ styles: ... })` apply?',
          explanationBn: 'Angular-এর View Encapsulation-এর কারণে কম্পোনেন্টের স্টাইল শুধু ওই কম্পোনেন্টের নিজস্ব টেমপ্লেটেই সীমাবদ্ধ থাকে।',
          explanationEn: 'Angular scopes component styles to that component’s own template by default.',
          options: [
            { textBn: 'শুধুমাত্র ওই কম্পোনেন্টের টেমপ্লেটে', textEn: 'Scoped strictly to that component’s view', isCorrect: true },
            { textBn: 'পুরো গ্লোবাল ওয়েবসাইটের সব ফাইলে', textEn: 'Globally across all sibling components', isCorrect: false },
            { textBn: 'শুধুমাত্র index.html হেডারে', textEn: 'Only inside index.html', isCorrect: false },
            { textBn: 'কেবল প্রোডাকশন বিল্ডে বাদ পড়ে', textEn: 'Ignored during production builds', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি প্রোফাইল কার্ড সিমুলেটর বানাও যেখানে `firstName`, `lastName` ও `city` টাইপ করলে বড় হাতের অক্ষরে পূর্ণ নাম ও ঠিকানা দেখাবে।',
      briefEn: 'Build a profile badge preview formatting uppercase full name and city live like Angular interpolation.',
      tasksBn: [
        'নাম ও শহরের জন্য ৩টি ইনপুট বক্স রাখো।',
        '`(first + " " + last).toUpperCase()` আকারে প্রিভিউ কার্ডে দেখাও।',
      ],
      tasksEn: [
        'Include inputs for first name, last name, and city.',
        'Format the combined name in uppercase live inside the preview card.',
      ],
      starterHtml: `<div style="max-width:340px;">
  <input id="fn" value="Sara" oninput="up()" />
  <input id="ln" value="Khan" oninput="up()" />
  <h4 id="cardName">SARA KHAN</h4>
</div>`,
      solutionHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;display:grid;gap:6px;">
  <input id="fn" value="Sara" oninput="up()" style="padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  <input id="ln" value="Khan" oninput="up()" style="padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  <input id="ct" value="Dhaka" oninput="up()" style="padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  <div style="padding:8px;background:#e0f2fe;color:#0f172a;border-radius:6px;">
    <strong id="cardName">SARA KHAN</strong> — <span id="cardCity">Dhaka</span>
  </div>
</div>
<script>
  function up() {
    const f = document.getElementById('fn').value.trim();
    const l = document.getElementById('ln').value.trim();
    const c = document.getElementById('ct').value.trim();
    document.getElementById('cardName').textContent = (f + ' ' + l).trim().toUpperCase() || 'GUEST';
    document.getElementById('cardCity').textContent = c || 'Unknown';
  }
</script>`,
      hintBn: '`.trim().toUpperCase()` দিয়ে স্ট্রিং সাজিয়ে কার্ডে বসাও।',
      hintEn: 'Use `.trim().toUpperCase()` inside `oninput` handlers.',
    },
  },
  'data-event-binding': {
    shortTitleBn: 'Property ও Event Binding',
    shortTitleEn: 'Property & Event Binding',
    exercise: {
      promptBn: 'স্লাইডারের মান বদলালে টেক্সট বক্সের `[style.fontSize]` ও মান সাথে সাথে আপডেট করো।',
      promptEn: 'Wire the range slider so changing it updates `[style.fontSize]` and the pixel label live.',
      tsExample: `<p [style.fontSize.px]="size()">Preview Text</p>`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="rng" type="range" min="12" max="28" value="16" oninput="resize()" />
  <p id="demo">Angular Binding</p>
</div>
<script>
  function resize() { /* এখানে fontSize আপডেট করো */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="rng" type="range" min="12" max="28" value="16" oninput="resize()" />
  <span id="pxLbl" style="margin-left:8px;font-weight:600;">16px</span>
  <p id="demo" style="margin:8px 0 0;font-size:16px;">Angular Binding</p>
</div>
<script>
  function resize() {
    const px = document.getElementById('rng').value;
    document.getElementById('pxLbl').textContent = px + 'px';
    document.getElementById('demo').style.fontSize = px + 'px';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`[class.selected]="isSelected"` দিয়ে কোনো HTML এলিমেন্টে `selected` ক্লাস কখন যুক্ত হয়?',
          questionEn: 'When does `[class.selected]="isSelected"` add the CSS class `selected` to an element?',
          explanationBn: 'যখন `isSelected` সত্য (truthy) হয় তখন ক্লাস যুক্ত হয়, আর মিথ্যা (falsy) হলে অপসারিত হয়।',
          explanationEn: 'Angular adds `selected` whenever `isSelected` is truthy and removes it otherwise.',
          options: [
            { textBn: 'isSelected সত্য (truthy) হলে', textEn: 'Whenever isSelected evaluates to truthy', isCorrect: true },
            { textBn: 'isSelected false হলে', textEn: 'Only when isSelected is false', isCorrect: false },
            { textBn: 'শুধু প্রথম ক্লিকের পর', textEn: 'Only once after the first click', isCorrect: false },
            { textBn: 'কখনোই সরে না', textEn: 'It stays permanently attached', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটন তৈরি করো যা চেকবক্সে টিক দেওয়া না থাকলে `[disabled]` থাকবে এবং টিক দিয়ে ক্লিক করলে `Submitted!` দেখাবে।',
      briefEn: 'Build a terms-acceptance button that stays disabled until the checkbox is checked, then shows `Submitted!` on click.',
      tasksBn: [
        'চেকবক্সের পরিবর্তনে সাবমিট বাটনের `disabled` প্রপার্টি টগল করো।',
        'সাবমিট বাটনে ক্লিক করলে স্ট্যাটাস বার্তা আপডেট করো।',
      ],
      tasksEn: [
        'Bind the submit button’s `disabled` state to the checkbox.',
        'Display `Submitted!` when the enabled button is clicked.',
      ],
      starterHtml: `<div style="max-width:340px;">
  <label><input id="agree" type="checkbox" onchange="sync()" /> Accept Terms</label><br/>
  <button id="subBtn" disabled>Submit</button>
</div>`,
      solutionHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;display:grid;gap:8px;">
  <label><input id="agree" type="checkbox" onchange="sync()" /> Accept Terms &amp; Conditions</label>
  <button id="subBtn" type="button" disabled onclick="done()" style="padding:6px 12px;background:#94a3b8;color:#ffffff;border:none;border-radius:6px;cursor:not-allowed;">Submit</button>
  <p id="subMsg" style="margin:0;font-size:13px;color:#15803d;font-weight:600;"></p>
</div>
<script>
  function sync() {
    const ok = document.getElementById('agree').checked;
    const btn = document.getElementById('subBtn');
    btn.disabled = !ok;
    btn.style.background = ok ? '#16a34a' : '#94a3b8';
    btn.style.cursor = ok ? 'pointer' : 'not-allowed';
  }
  function done() {
    document.getElementById('subMsg').textContent = 'Submitted! ✓';
  }
</script>`,
      hintBn: 'চেকবক্সের `checked` বুলিয়ান উল্টে (`!ok`) বাটনের `disabled` প্রপার্টিতে বসাও।',
      hintEn: 'Set `btn.disabled = !checkbox.checked` inside `onchange`.',
    },
  },
  'control-flow': {
    shortTitleBn: '@if, @for ও @switch',
    shortTitleEn: '@if, @for & @switch',
    exercise: {
      promptBn: '`@switch` সিমুলেটরে স্ট্যাটাস ড্রপডাউন বদলালে `paid`, `pending`, ও `failed`-এর জন্য আলাদা ব্যাজ দেখাও।',
      promptEn: 'Complete the `@switch` preview so selecting `paid`, `pending`, or `failed` renders matching colored badges.',
      tsExample: `@switch (status()) { @case ('paid') { Paid } @case ('pending') { Pending } @default { Failed } }`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <select id="st" onchange="draw()">
    <option value="paid">paid</option>
    <option value="pending">pending</option>
    <option value="failed">failed</option>
  </select>
  <span id="badge">Status</span>
</div>
<script>
  function draw() { /* এখানে switch লিখো */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;display:flex;gap:10px;align-items:center;">
  <select id="st" onchange="draw()" style="padding:5px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;">
    <option value="paid">paid</option>
    <option value="pending">pending</option>
    <option value="failed">failed</option>
  </select>
  <span id="badge" style="padding:4px 10px;border-radius:999px;font-size:13px;font-weight:600;background:#dcfce7;color:#14532d;">Paid ✓</span>
</div>
<script>
  function draw() {
    const val = document.getElementById('st').value;
    const b = document.getElementById('badge');
    if (val === 'paid') { b.textContent = 'Paid ✓'; b.style.background = '#dcfce7'; b.style.color = '#14532d'; }
    else if (val === 'pending') { b.textContent = 'Pending...'; b.style.background = '#fef9c3'; b.style.color = '#713f12'; }
    else { b.textContent = 'Failed ✕'; b.style.background = '#fee2e2'; b.style.color = '#991b1b'; }
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Angular `@for` লুপে বর্তমান আইটেমের ১-ভিত্তিক ক্রমিক নম্বর দেখাতে কোন কনটেক্সট ভেরিয়েবল ব্যবহার করবে?',
          questionEn: 'Which built-in contextual variable inside `@for` gives the zero-based loop index?',
          explanationBn: 'আধুনিক `@for` ব্লকে `$index` সরাসরি পাওয়া যায়—তাই ১-ভিত্তিক ক্রমিক দেখাতে `{{ $index + 1 }}` লেখা হয়।',
          explanationEn: '`$index` gives the zero-based index automatically inside `@for` blocks.',
          options: [
            { textBn: '$index', textEn: '$index', isCorrect: true },
            { textBn: 'let i = index', textEn: 'let i = index', isCorrect: false },
            { textBn: '$pos', textEn: '$pos', isCorrect: false },
            { textBn: 'loopIndex', textEn: 'loopIndex', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ডাইনামিক টাস্ক তালিকা বানাও যেখানে নতুন আইটেম যোগ/ডিলিট করা যাবে এবং সব মুছে ফেললে `@empty` মেসেজ দেখাবে।',
      briefEn: 'Build a small task list supporting add and delete while showing an `@empty` fallback when no tasks remain.',
      tasksBn: [
        'নতুন আইটেম যোগ ও প্রতিটি আইটেম ডিলিট করার বাটন রাখো।',
        'তালিকা খালি হলে `No tasks left (@empty)` দেখাও।',
      ],
      tasksEn: [
        'Support adding new tasks and removing individual tasks.',
        'Display an `@empty` message whenever the array length reaches 0.',
      ],
      starterHtml: `<div style="max-width:340px;">
  <input id="ti" placeholder="Add task..." />
  <button type="button" onclick="add()">Add</button>
  <ul id="tl"></ul>
</div>`,
      solutionHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ti" placeholder="Add task..." style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <button type="button" onclick="add()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Add</button>
  </div>
  <ul id="tl" style="list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:13px;"></ul>
</div>
<script>
  let tasks = [{ id: 1, text: 'Learn @if / @for' }];
  function render() {
    const ul = document.getElementById('tl');
    if (!tasks.length) {
      ul.innerHTML = '<li style="padding:8px;background:#fef9c3;color:#713f12;border-radius:6px;text-align:center;">No tasks left (@empty)</li>';
      return;
    }
    ul.innerHTML = tasks.map((t, i) =>
      '<li style="display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;">' +
      '<span>' + (i + 1) + '. ' + t.text + '</span>' +
      '<button type="button" onclick="del(' + t.id + ')" style="padding:1px 6px;background:#fee2e2;color:#991b1b;border:none;border-radius:4px;cursor:pointer;">✕</button></li>'
    ).join('');
  }
  function add() {
    const inp = document.getElementById('ti');
    const txt = inp.value.trim();
    if (!txt) return;
    tasks.push({ id: Date.now(), text: txt });
    inp.value = '';
    render();
  }
  function del(id) { tasks = tasks.filter(t => t.id !== id); render(); }
  render();
</script>`,
      hintBn: 'প্রতিটি পরিবর্তনে `render()` কল করো এবং `tasks.length === 0` চেক করে `@empty` দেখাও।',
      hintEn: 'Re-render after each mutation and show the empty state when `tasks.length === 0`.',
    },
  },
}
