import type { AngularPracticeDef } from './types'

export const ANGULAR_PRACTICE_B5: Record<string, AngularPracticeDef> = {
  'signals-rxjs-interop': {
    shortTitleBn: 'toSignal ও resource',
    shortTitleEn: 'Signals Interop',
    exercise: {
      promptBn: '`resource()` সিমুলেটরে `Reload` বাটন চাপলে যেন নতুন টাইমস্ট্যাম্পসহ স্ট্যাটাস আপডেট হয়।',
      promptEn: 'Make the `reload()` button simulate refetching and updating the displayed timestamp.',
      tsExample: `profile = resource({ request: () => ({ id: this.id() }), loader: ... });`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="doReload()">profile.reload()</button>
  <p id="rlOut">Last fetched: never</p>
</div>
<script>
  function doReload() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="doReload()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">profile.reload()</button>
  <p id="rlOut" style="margin:8px 0 0;font-weight:700;">Last fetched: initial</p>
</div>
<script>
  function doReload() {
    const out = document.getElementById('rlOut');
    out.textContent = 'isLoading(): true ...';
    setTimeout(() => {
      out.textContent = 'Last fetched: ' + new Date().toLocaleTimeString();
    }, 250);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো Signal-কে RxJS `Observable`-এ রূপান্তর করার জন্য `@angular/core/rxjs-interop` থেকে কোন ফাংশনটি ব্যবহার করবে?',
          questionEn: 'Which helper turns an Angular Signal into an RxJS `Observable`?',
          explanationBn: '`toObservable(mySignal)` ব্যবহার করে Signal-এর ওপর `debounceTime`, `switchMap` ইত্যাদি RxJS অপারেটর চালানো যায়।',
          explanationEn: '`toObservable()` bridges a Signal into RxJS so you can apply operators like `debounceTime`.',
          options: [
            { textBn: 'toObservable()', textEn: 'toObservable()', isCorrect: true },
            { textBn: 'toStream()', textEn: 'toStream()', isCorrect: false },
            { textBn: 'asRx()', textEn: 'asRx()', isCorrect: false },
            { textBn: 'pipeFrom()', textEn: 'pipeFrom()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `rxResource` সার্চ সিমুলেটর বানাও যা লোডিং, পাওয়া ডেটা এবং খালি/এরর অবস্থা আলাদাভাবে দেখাবে।',
      briefEn: 'Build an `rxResource` search simulator rendering loading, matched results, and empty states.',
      tasksBn: [
        'কোর্স খোঁজার ইনপুট ও `Search` বাটন রাখো।',
        'সার্চ চলাকালীন `isLoading: true` এবং শেষে রেজাল্ট বা `No matches` দেখাও।',
      ],
      tasksEn: [
        'Add a search input and button triggering an async lookup.',
        'Display loading state, matching courses, or an empty fallback message.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="rsQ" placeholder="Search..." />
  <button type="button" onclick="findRes()">Fetch</button>
  <div id="rsOut"></div>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;margin-bottom:8px;">
    <input id="rsQ" value="signal" placeholder="Search..." style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="findRes()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">Fetch</button>
  </div>
  <pre id="rsOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:12px;">Idle...</pre>
</div>
<script>
  const DATA = ['Angular Signals', 'RxJS Operators', 'Reactive Forms', 'Angular Router'];
  function findRes() {
    const q = document.getElementById('rsQ').value.trim().toLowerCase();
    const out = document.getElementById('rsOut');
    out.textContent = '{ isLoading: true }';
    setTimeout(() => {
      const hits = DATA.filter(x => x.toLowerCase().includes(q));
      out.textContent = JSON.stringify({ isLoading: false, value: hits.length ? hits : 'No matches found' }, null, 2);
    }, 300);
  }
</script>`,
      hintBn: '`setTimeout` দিয়ে অ্যাসিঙ্ক লোডিং সিমুলেট করে শেষে `JSON.stringify` দেখাও।',
      hintEn: 'Set loading text immediately, then resolve filtered results inside `setTimeout`.',
    },
  },
  'defer-blocks-ssr': {
    shortTitleBn: '@defer ও Hydration',
    shortTitleEn: '@defer & Hydration',
    exercise: {
      promptBn: '`on hover` ট্রিগার সিমুলেট করো যাতে কার্ডের ওপর মাউস আনলেই `@placeholder` থেকে মডিউল লোড হয়ে যায়।',
      promptEn: 'Wire `onmouseenter` so hovering loads the deferred widget automatically once.',
      tsExample: `@defer (on hover) { <app-preview-card /> }`,
      starterHtml: `<div id="hvBox" onmouseenter="loadHv()" style="padding:14px;background:#f8fafc;color:#0f172a;border:2px dashed #94a3b8;border-radius:8px;text-align:center;">
  Hover here to trigger @defer (on hover)
</div>
<script>
  function loadHv() {}
</script>`,
      solutionHtml: `<div id="hvBox" onmouseenter="loadHv()" style="padding:14px;background:#f8fafc;color:#0f172a;border:2px dashed #94a3b8;border-radius:8px;text-align:center;cursor:pointer;">
  Hover here to trigger @defer (on hover)
</div>
<script>
  let hvLoaded = false;
  function loadHv() {
    if (hvLoaded) return;
    hvLoaded = true;
    const b = document.getElementById('hvBox');
    b.style.borderColor = '#16a34a';
    b.style.background = '#dcfce7';
    b.textContent = '✓ Deferred widget chunk loaded on hover!';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ব্লকটি `@defer` কনটেন্টের চাঙ্ক ডাউনলোড হতে ব্যর্থ হলে বিকল্প UI দেখায়?',
          questionEn: 'Which sibling block renders fallback UI if a `@defer` chunk fails to download?',
          explanationBn: '`@error { ... }` ব্লক নেটওয়ার্ক ফেইল হলে ইউজার-বান্ধব এরর মেসেজ দেখায়।',
          explanationEn: 'Add `@error { ... }` next to `@defer` to handle lazy-chunk load failures gracefully.',
          options: [
            { textBn: '@error', textEn: '@error', isCorrect: true },
            { textBn: '@catch', textEn: '@catch', isCorrect: false },
            { textBn: '@fallback', textEn: '@fallback', isCorrect: false },
            { textBn: '@empty', textEn: '@empty', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি স্ক্রলযোগ্য নিউজ ফিড কার্ড বানাও যেখানে ৩টি হেভি সেকশন আলাদা `Load` বাটনে (interaction trigger) অন-ডিমান্ড লোড হবে।',
      briefEn: 'Create a 3-section deferred dashboard where each heavy widget loads independently on click.',
      tasksBn: [
        '৩টি আলাদা `@placeholder` কার্ড রাখো।',
        'যেকোনোটিতে ক্লিক করলে সেটি লোড হয়ে মোট ডাউনলোডকৃত KB কাউন্ট বাড়বে।',
      ],
      tasksEn: [
        'Render 3 independent placeholder widgets.',
        'Track total lazy KB downloaded as each widget is triggered.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p>Downloaded: <strong id="kb">0</strong> KB</p>
  <button type="button" onclick="loadW(0, 40)">Load Chart (40 KB)</button>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="font-size:12px;margin-bottom:8px;">Lazy bundle loaded: <strong id="kb" style="color:#0284c7;">0</strong> / 125 KB</div>
  <div id="wGrid" style="display:grid;gap:6px;">
    <button id="w0" type="button" onclick="loadW(0,40,'Chart Widget')" style="padding:8px;background:#ffffff;color:#0f172a;border:1px dashed #94a3b8;border-radius:6px;cursor:pointer;">Load Chart Widget (40 KB)</button>
    <button id="w1" type="button" onclick="loadW(1,55,'Maps Widget')" style="padding:8px;background:#ffffff;color:#0f172a;border:1px dashed #94a3b8;border-radius:6px;cursor:pointer;">Load Maps Widget (55 KB)</button>
    <button id="w2" type="button" onclick="loadW(2,30,'Comments Widget')" style="padding:8px;background:#ffffff;color:#0f172a;border:1px dashed #94a3b8;border-radius:6px;cursor:pointer;">Load Comments Widget (30 KB)</button>
  </div>
</div>
<script>
  const doneW = new Set(); let totalKb = 0;
  function loadW(i, size, label) {
    if (doneW.has(i)) return;
    doneW.add(i); totalKb += size;
    const b = document.getElementById('w' + i);
    b.style.background = '#dcfce7'; b.style.borderStyle = 'solid'; b.style.borderColor = '#16a34a'; b.style.color = '#166534';
    b.textContent = '✓ ' + label + ' hydrated (' + size + ' KB)';
    document.getElementById('kb').textContent = totalKb;
  }
</script>`,
      hintBn: 'একটি `Set` দিয়ে কোন উইজেটটি লোড হয়েছে ট্র্যাক করো যাতে ডাবল কাউন্ট না হয়।',
      hintEn: 'Guard against double-counting each widget with a `Set`.',
    },
  },
  'change-detection-perf': {
    shortTitleBn: 'OnPush ও Performance',
    shortTitleEn: 'Change Detection & Perf',
    exercise: {
      promptBn: 'অ্যারেতে মিউটেবল `.push()` এর বদলে ইমিউটেবল স্প্রেড `[...items, next]` ব্যবহার করে রি-রেন্ডার সিমুলেট করো।',
      promptEn: 'Update the array immutably using spread syntax so the reference check detects the change.',
      tsExample: `this.items.update(list => [...list, 'New Item']);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="addImm()">Add Immutable Item</button>
  <pre id="imOut">["Angular"]</pre>
</div>
<script>
  let items = ['Angular'];
  function addImm() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="addImm()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Add Immutable Item</button>
  <pre id="imOut" style="margin:8px 0 0;padding:6px 8px;background:#0f172a;color:#e2e8f0;border-radius:6px;">["Angular"]</pre>
</div>
<script>
  let items = ['Angular'];
  function addImm() {
    items = [...items, 'Signal #' + items.length];
    document.getElementById('imOut').textContent = JSON.stringify(items);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নতুন Angular অ্যাপকে ভবিষ্যতের Zoneless আর্কিটেকচারের জন্য প্রস্তুত রাখতে কোনটি সবচেয়ে বেশি সাহায্য করে?',
          questionEn: 'Which combination best prepares an Angular app for zoneless change detection?',
          explanationBn: 'Signals ও `ChangeDetectionStrategy.OnPush` ব্যবহার করলে Zone.js ছাড়াই Angular সঠিক ভিউ আপডেট করতে পারে।',
          explanationEn: 'Pairing Signals with `ChangeDetectionStrategy.OnPush` removes reliance on Zone.js.',
          options: [
            { textBn: 'Signals + OnPush', textEn: 'Signals + OnPush', isCorrect: true },
            { textBn: 'Global mutable variables + jQuery', textEn: 'Global mutable objects', isCorrect: false },
            { textBn: 'Impure pipes everywhere', textEn: 'Impure pipes everywhere', isCorrect: false },
            { textBn: 'setInterval polling', textEn: 'setInterval polling loops', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ৩-কার্ড ড্যাশবোর্ড বানাও যেখানে যে কার্ডে ক্লিক করবে শুধু তার `Checks` কাউন্ট বাড়বে (`OnPush` আচরণ)।',
      briefEn: 'Build a 3-card `OnPush` dashboard proving updating one card skips re-checking its siblings.',
      tasksBn: [
        'A, B ও C—৩টি কার্ড ও প্রতিটির নিজস্ব `+1` বাটন রাখো।',
        'যেকোনো একটি বাটনে চাপলে কেবল ওই কার্ডের কাউন্ট ও চেক সংখ্যা বাড়াও।',
      ],
      tasksEn: [
        'Render 3 independent cards each with a `+1` button.',
        'Increment only the clicked card’s value and check count.',
      ],
      starterHtml: `<div style="max-width:380px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="incC(0)">Card A +1</button>
</div>`,
      solutionHtml: `<div style="max-width:420px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
  <div id="cc0" style="padding:8px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;text-align:center;font-size:12px;">
    <strong>Card A</strong><div id="cv0">val: 0</div><div id="ck0" style="color:#0284c7;">checks: 1</div>
    <button type="button" onclick="incC(0)" style="margin-top:6px;padding:4px 8px;background:#0284c7;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">+1</button>
  </div>
  <div id="cc1" style="padding:8px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;text-align:center;font-size:12px;">
    <strong>Card B</strong><div id="cv1">val: 0</div><div id="ck1" style="color:#0284c7;">checks: 1</div>
    <button type="button" onclick="incC(1)" style="margin-top:6px;padding:4px 8px;background:#0284c7;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">+1</button>
  </div>
  <div id="cc2" style="padding:8px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;text-align:center;font-size:12px;">
    <strong>Card C</strong><div id="cv2">val: 0</div><div id="ck2" style="color:#0284c7;">checks: 1</div>
    <button type="button" onclick="incC(2)" style="margin-top:6px;padding:4px 8px;background:#0284c7;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">+1</button>
  </div>
</div>
<script>
  const vals = [0, 0, 0], chks = [1, 1, 1];
  function incC(i) {
    vals[i] += 1; chks[i] += 1;
    document.getElementById('cv' + i).textContent = 'val: ' + vals[i];
    document.getElementById('ck' + i).textContent = 'checks: ' + chks[i];
  }
</script>`,
      hintBn: 'ইন্ডেক্সভিত্তিক অ্যারে (`vals`, `chks`) রেখে শুধু `i`-তম DOM এলিমেন্ট আপডেট করো।',
      hintEn: 'Track `vals` and `chks` arrays and update only index `i`.',
    },
  },
  'testing-jasmine-vitest': {
    shortTitleBn: 'Unit Testing',
    shortTitleEn: 'Unit Testing',
    exercise: {
      promptBn: 'সিমুলেটরে `add(2, 3) === 5` অ্যাসার্শনটি ঠিক করো যাতে টেস্টটি পাস করে।',
      promptEn: 'Fix the expected assertion value so the unit test suite reports `PASS`.',
      tsExample: `expect(add(2, 3)).toBe(5);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="checkAdd()">Run Assertion</button>
  <pre id="adOut"></pre>
</div>
<script>
  function add(a, b) { return a + b; }
  function checkAdd() {
    const actual = add(2, 3);
    const expected = 6; // এখানে সঠিক মান বসাও
    document.getElementById('adOut').textContent = actual === expected ? '✓ PASS' : '✕ FAIL: got ' + actual;
  }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="checkAdd()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run Assertion</button>
  <pre id="adOut" style="margin:8px 0 0;padding:6px 8px;background:#0f172a;color:#86efac;border-radius:6px;"></pre>
</div>
<script>
  function add(a, b) { return a + b; }
  function checkAdd() {
    const actual = add(2, 3);
    const expected = 5;
    document.getElementById('adOut').textContent = actual === expected ? '✓ PASS: add(2, 3) === 5' : '✕ FAIL: got ' + actual;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কম্পোনেন্টে ক্লিক বা স্টেট পরিবর্তনের পর DOM আপডেট হওয়ার জন্য টেস্টে কোন মেথড কল করতে হয়?',
          questionEn: 'Which fixture method triggers change detection to sync template DOM inside a unit test?',
          explanationBn: '`fixture.detectChanges()` কল না করলে টেস্টের DOM-এ নতুন মান প্রতিফলিত হয় না।',
          explanationEn: 'Call `fixture.detectChanges()` after state changes or event triggers.',
          options: [
            { textBn: 'fixture.detectChanges()', textEn: 'fixture.detectChanges()', isCorrect: true },
            { textBn: 'fixture.compileHtml()', textEn: 'fixture.compileHtml()', isCorrect: false },
            { textBn: 'TestBed.renderNow()', textEn: 'TestBed.renderNow()', isCorrect: false },
            { textBn: 'window.refresh()', textEn: 'window.refresh()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `TruncatePipe` টেস্ট সুইট বানাও যেখানে ৩টি আলাদা কেস (`short text`, `long text`, `empty string`) যাচাই হবে।',
      briefEn: 'Build a unit-test runner verifying a `TruncatePipe` against short, long, and empty inputs.',
      tasksBn: [
        '`truncate(text, limit)` পিওর ফাংশনটি লেখো।',
        '৩টি টেস্ট কেস রান করে প্রতিটির পাস/ফেইল রেজাল্ট দেখাও।',
      ],
      tasksEn: [
        'Write a pure `truncate(str, limit)` helper.',
        'Run 3 assertions covering short, long, and empty strings.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="runPipeTests()">Run Pipe Tests</button>
  <pre id="ptOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="runPipeTests()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;margin-bottom:8px;">Run Pipe Tests</button>
  <pre id="ptOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:12px;line-height:1.6;">Waiting...</pre>
</div>
<script>
  function truncate(v, lim = 10) {
    if (!v) return '';
    return v.length > lim ? v.slice(0, lim) + '…' : v;
  }
  function runPipeTests() {
    const specs = [
      ['keeps short text', truncate('Angular', 10) === 'Angular'],
      ['truncates long text', truncate('Modern Angular 19', 6) === 'Modern…'],
      ['handles empty string', truncate('', 5) === '']
    ];
    document.getElementById('ptOut').textContent = specs.map(([n, ok]) => (ok ? '✓ PASS  ' : '✕ FAIL  ') + n).join('\\n');
  }
</script>`,
      hintBn: 'খালি স্ট্রিং চেক করে `v.length > lim ? v.slice(0, lim) + "…" : v` রিটার্ন করো।',
      hintEn: 'Return `""` for falsy strings, otherwise slice when length exceeds `lim`.',
    },
  },
}
