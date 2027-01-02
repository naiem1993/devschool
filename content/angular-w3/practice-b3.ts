import type { AngularPracticeDef } from './types'

export const ANGULAR_PRACTICE_B3: Record<string, AngularPracticeDef> = {
  'content-projection': {
    shortTitleBn: 'Content Projection',
    shortTitleEn: 'Content Projection',
    exercise: {
      promptBn: 'স্লট কার্ডে যদি হেডার টেক্সট খালি থাকে তবে যেন ডিফল্ট fallback টেক্সট দেখায় তা ঠিক করো।',
      promptEn: 'Update the slot renderer so an empty header input gracefully displays fallback text.',
      tsExample: `<ng-content select="[card-header]">Default Title</ng-content>`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="hdIn" type="text" value="" placeholder="Optional header..." oninput="syncSlot()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <h4 id="hdOut" style="margin:8px 0 0;"></h4>
</div>
<script>
  function syncSlot() {
    document.getElementById('hdOut').textContent = document.getElementById('hdIn').value;
  }
  syncSlot();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="hdIn" type="text" value="" placeholder="Optional header..." oninput="syncSlot()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <h4 id="hdOut" style="margin:8px 0 0;color:#b91c1c;">Default Title</h4>
</div>
<script>
  function syncSlot() {
    const v = document.getElementById('hdIn').value.trim();
    document.getElementById('hdOut').textContent = v || 'Default Title (Fallback)';
  }
  syncSlot();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `<ng-container>`-কে অতিরিক্ত `<div>` ছাড়া নির্দিষ্ট `<ng-content>` স্লটে পাঠাতে কোন অ্যাট্রিবিউট ব্যবহার করবে?',
          questionEn: 'Which attribute projects a wrapperless `<ng-container>` into a named `<ng-content>` slot?',
          explanationBn: '`ngProjectAs="[slot-name]"` দিলে অতিরিক্ত DOM এলিমেন্ট যোগ না করেই সঠিক স্লটে প্রোজেকশন হয়।',
          explanationEn: '`ngProjectAs` matches a container or element against a slot selector without adding extra DOM nodes.',
          options: [
            { textBn: 'ngProjectAs', textEn: 'ngProjectAs', isCorrect: true },
            { textBn: 'ngSlotRoute', textEn: 'ngSlotRoute', isCorrect: false },
            { textBn: 'ngModel', textEn: 'ngModel', isCorrect: false },
            { textBn: 'ngContentId', textEn: 'ngContentId', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি পুনর্ব্যবহারযোগ্য Modal শেল প্রিভিউ বানাও যাতে হেডার, মেইন কনটেন্ট ও অ্যাকশন ফুটার—এই ৩টি স্লট ডাইনামিকভাবে এডিট করা যায়।',
      briefEn: 'Build an editable modal shell preview modeling 3 `<ng-content>` slots: header, body, and actions.',
      tasksBn: [
        'হেডার, বডি ও অ্যাকশন বাটনের জন্য আলাদা টেক্সট ইনপুট রাখো।',
        'যেকোনো ইনপুট খালি করলে ওই স্লটে fallback টেক্সট দেখাও।',
      ],
      tasksEn: [
        'Add inputs for the modal header, body, and footer label.',
        'Display clear fallback content whenever an input is empty.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="mH" value="Confirm" oninput="drawM()" />
  <div id="mBox"></div>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:grid;gap:5px;margin-bottom:10px;">
    <input id="mH" value="Delete Draft?" oninput="drawM()" placeholder="Header slot" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="mB" value="This cannot be undone." oninput="drawM()" placeholder="Body slot" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="mF" value="Confirm" oninput="drawM()" placeholder="Footer button" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  </div>
  <div style="background:#ffffff;border:1px solid #94a3b8;border-radius:8px;overflow:hidden;">
    <div id="mHO" style="padding:8px 12px;background:#0f172a;color:#ffffff;font-weight:700;"></div>
    <div id="mBO" style="padding:10px 12px;font-size:13px;"></div>
    <div style="padding:8px 12px;background:#f1f5f9;text-align:right;">
      <span id="mFO" style="padding:4px 10px;background:#dc2626;color:#ffffff;border-radius:6px;font-size:12px;font-weight:700;"></span>
    </div>
  </div>
</div>
<script>
  function drawM() {
    document.getElementById('mHO').textContent = document.getElementById('mH').value.trim() || 'Untitled Modal';
    document.getElementById('mBO').textContent = document.getElementById('mB').value.trim() || 'Default body content.';
    document.getElementById('mFO').textContent = document.getElementById('mF').value.trim() || 'Close';
  }
  drawM();
</script>`,
      hintBn: 'প্রতিটি ইনপুটে `.trim() || "Fallback"` ব্যবহার করে প্রিভিউ আপডেট করো।',
      hintEn: 'Use `.trim() || fallbackText` for each slot inside `drawM()`.',
    },
  },
  'directives-custom': {
    shortTitleBn: 'Custom Directives',
    shortTitleEn: 'Custom Directives',
    exercise: {
      promptBn: '`[appCopyClick]` ডিরেক্টিভের আচরণ সিমুলেট করো যাতে বাটনে ক্লিক করলে টেক্সট কপি স্ট্যাটাস `Copied!` দেখায় এবং ২ সেকেন্ড পরে স্বাভাবিক হয়।',
      promptEn: 'Simulate an `[appCopyClick]` directive that flips the button label to `Copied!` and resets after 2 seconds.',
      tsExample: `@Directive({ selector: '[appCopyClick]', host: { '(click)': 'copy()' } })`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button id="cpBtn" type="button" onclick="runCopy()">Copy Invite Code</button>
</div>
<script>
  function runCopy() { /* 2s পর রিসেট করো */ }
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button id="cpBtn" type="button" onclick="runCopy()" style="padding:6px 12px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Copy Invite Code</button>
</div>
<script>
  function runCopy() {
    const b = document.getElementById('cpBtn');
    b.textContent = 'Copied!';
    b.style.background = '#16a34a';
    setTimeout(() => {
      b.textContent = 'Copy Invite Code';
      b.style.background = '#0284c7';
    }, 2000);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ডেকোরেটর মেটাডেটা প্রপার্টি দিয়ে একটি ডিরেক্টিভকে অন্য কম্পোনেন্টে সরাসরি কম্পোজ (reuse) করা যায়?',
          questionEn: 'Which component metadata property attaches reusable directives via Angular’s Directive Composition API?',
          explanationBn: '`hostDirectives: [HighlightDirective]` ব্যবহার করে কম্পোনেন্টে সরাসরি ডিরেক্টিভের আচরণ যুক্ত করা যায়।',
          explanationEn: 'Use `hostDirectives` inside `@Component` or `@Directive` metadata to compose behaviors.',
          options: [
            { textBn: 'hostDirectives', textEn: 'hostDirectives', isCorrect: true },
            { textBn: 'usePipes', textEn: 'usePipes', isCorrect: false },
            { textBn: 'exportSlots', textEn: 'exportSlots', isCorrect: false },
            { textBn: 'injectRules', textEn: 'injectRules', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `[appCharLimit]` ডিরেক্টিভ প্রিভিউ বানাও যা সর্বোচ্চ ৪০ অক্ষর ট্র্যাক করবে এবং সীমা ছুঁলে বর্ডার লাল করে দেবে।',
      briefEn: 'Build an `[appCharLimit="40"]` directive simulator displaying remaining characters and turning red at the limit.',
      tasksBn: [
        'সর্বোচ্চ ৪০ অক্ষরের `input` বা `textarea` রাখো।',
        'বাকি অক্ষর দেখাও এবং ৩৫+ হলে কমলা, ৪০ হলে লাল বর্ডার দেখাও।',
      ],
      tasksEn: [
        'Track input length against a max limit of 40 characters.',
        'Switch border/label colors to amber at 35+ and red at 40.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <textarea id="clBox" maxlength="40" oninput="checkLim()"></textarea>
  <div id="clMsg">40 left</div>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <textarea id="clBox" maxlength="40" rows="3" oninput="checkLim()" placeholder="Write short bio..." style="width:100%;box-sizing:border-box;padding:7px;background:#ffffff;color:#0f172a;border:2px solid #94a3b8;border-radius:6px;outline:none;"></textarea>
  <div id="clMsg" style="margin-top:4px;font-size:12px;font-weight:700;color:#475569;">40 characters left</div>
</div>
<script>
  function checkLim() {
    const el = document.getElementById('clBox');
    const used = el.value.length;
    const left = 40 - used;
    const msg = document.getElementById('clMsg');
    msg.textContent = left + ' characters left';
    if (left === 0) { el.style.borderColor = '#dc2626'; msg.style.color = '#b91c1c'; }
    else if (used >= 35) { el.style.borderColor = '#d97706'; msg.style.color = '#b45309'; }
    else { el.style.borderColor = '#94a3b8'; msg.style.color = '#475569'; }
  }
  checkLim();
</script>`,
      hintBn: '`used = el.value.length` এবং `left = 40 - used` হিসাব করে স্টাইল বদলাও।',
      hintEn: 'Check `left === 0` first, then `used >= 35` for amber warning styling.',
    },
  },
  'template-forms': {
    shortTitleBn: 'Template Forms',
    shortTitleEn: 'Template Forms',
    exercise: {
      promptBn: 'একটি নিউজলেটার সাইন-আপ ফর্মে বৈধ ইমেইল না দেওয়া পর্যন্ত `Subscribe` বাটন disabled রাখো।',
      promptEn: 'Keep the newsletter `Subscribe` button disabled until the user types a valid email address.',
      tsExample: `<input name="email" type="email" [(ngModel)]="email" required email />`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="nlEm" type="email" placeholder="you@example.com" oninput="checkNl()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <button id="nlBtn" type="button" onclick="subNl()" disabled>Subscribe</button>
  <p id="nlMsg" style="margin:6px 0 0;font-size:12px;"></p>
</div>
<script>
  function checkNl() {}
  function subNl() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="nlEm" type="email" placeholder="you@example.com" oninput="checkNl()" style="padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <button id="nlBtn" type="button" onclick="subNl()" disabled style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;margin-left:6px;cursor:pointer;opacity:.5;">Subscribe</button>
  <p id="nlMsg" style="margin:6px 0 0;font-size:12px;color:#15803d;"></p>
</div>
<script>
  function checkNl() {
    const v = document.getElementById('nlEm').value.trim();
    const ok = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v);
    const b = document.getElementById('nlBtn');
    b.disabled = !ok;
    b.style.opacity = ok ? '1' : '0.5';
  }
  function subNl() {
    document.getElementById('nlMsg').textContent = 'Subscribed: ' + document.getElementById('nlEm').value.trim();
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফর্ম সাবমিটের পর ব্রাউজারের ডিফল্ট এরর পপআপ বন্ধ করে Angular-এর কাস্টম মেসেজ দেখাতে `<form>`-এ কী যোগ করবে?',
          questionEn: 'Which HTML attribute disables native browser validation bubbles so Angular handles error display?',
          explanationBn: '`<form novalidate>` দিলে ব্রাউজার নিজের ডিফল্ট টুলটিপ না দেখিয়ে Angular-কে কন্ট্রোল করতে দেয়।',
          explanationEn: 'Add `novalidate` on `<form>` to let Angular render consistent validation messages.',
          options: [
            { textBn: 'novalidate', textEn: 'novalidate', isCorrect: true },
            { textBn: 'disableErrors', textEn: 'disableErrors', isCorrect: false },
            { textBn: 'ngSilent', textEn: 'ngSilent', isCorrect: false },
            { textBn: 'autocomplete="off"', textEn: 'autocomplete="off"', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ফিডব্যাক ফর্ম তৈরি করো যেখানে নাম (min 2), রেটিং (1–5) এবং কমেন্ট যাচাই হয়ে সাবমিট প্রিভিউ দেখাবে।',
      briefEn: 'Create a feedback form validating name, rating (1–5), and comment before showing a confirmation summary.',
      tasksBn: [
        'নাম, রেটিং সিলেক্ট ও কমেন্ট ফিল্ড রাখো।',
        'ভুল ইনপুটে পরিষ্কার এরর দেখাও এবং ঠিক হলে প্রিভিউ কার্ডে ডেটা প্রদর্শন করো।',
      ],
      tasksEn: [
        'Include name, rating dropdown, and comment fields.',
        'Validate all fields on submit and render the saved summary card.',
      ],
      starterHtml: `<form onsubmit="sendFb(event)" style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="fbN" placeholder="Your name" />
  <button type="submit">Send</button>
  <p id="fbO"></p>
</form>`,
      solutionHtml: `<form onsubmit="sendFb(event)" style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;display:grid;gap:7px;">
  <input id="fbN" placeholder="Your name (min 2 chars)" style="padding:6px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <select id="fbR" style="padding:6px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">
    <option value="">Choose rating...</option>
    <option value="5">5 - Excellent</option>
    <option value="4">4 - Good</option>
    <option value="3">3 - Okay</option>
  </select>
  <textarea id="fbC" rows="2" placeholder="Comment (min 5 chars)" style="padding:6px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;"></textarea>
  <button type="submit" style="padding:6px 12px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Submit Feedback</button>
  <div id="fbO" style="font-size:12px;"></div>
</form>
<script>
  function sendFb(e) {
    e.preventDefault();
    const n = document.getElementById('fbN').value.trim();
    const r = document.getElementById('fbR').value;
    const c = document.getElementById('fbC').value.trim();
    const out = document.getElementById('fbO');
    if (n.length < 2 || !r || c.length < 5) {
      out.style.color = '#b91c1c';
      out.textContent = 'Please provide a valid name, rating, and 5+ char comment.';
      return;
    }
    out.style.color = '#15803d';
    out.textContent = 'Saved! ' + n + ' rated ' + r + '/5: "' + c + '"';
  }
</script>`,
      hintBn: '`e.preventDefault()` দিয়ে পেজ রিলোড আটকে তিনটি ফিল্ড একসাথে যাচাই করো।',
      hintEn: 'Call `e.preventDefault()` and validate all three trimmed values before rendering the confirmation.',
    },
  },
  'reactive-forms': {
    shortTitleBn: 'Reactive Forms',
    shortTitleEn: 'Reactive Forms',
    exercise: {
      promptBn: '`patchValue` বাটনে ক্লিক করলে যেন কেবল `role` ফিল্ডটি `Senior Dev`-এ আপডেট হয় এবং `name` অপরিবর্তিত থাকে।',
      promptEn: 'Make the `patchValue` button update only `role` while preserving the current `name` value.',
      tsExample: `this.form.patchValue({ role: 'Senior Dev' });`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="pN" value="Rafi" /> <input id="pR" value="Junior Dev" />
  <button type="button" onclick="doPatch()">patchValue()</button>
</div>
<script>
  function doPatch() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="pN" value="Rafi" style="width:110px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <input id="pR" value="Junior Dev" style="width:120px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <button type="button" onclick="doPatch()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;margin-left:5px;cursor:pointer;">patchValue()</button>
</div>
<script>
  function doPatch() {
    document.getElementById('pR').value = 'Senior Dev';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`NonNullableFormBuilder` ব্যবহারের প্রধান সুবিধা কী?',
          questionEn: 'What is the main benefit of using `NonNullableFormBuilder` in modern Angular?',
          explanationBn: 'এটি দিয়ে ফর্ম বানালে `.reset()` কল করলেও কন্ট্রোল `null` না হয়ে প্রাথমিক মান ফিরে পায়।',
          explanationEn: 'Controls revert to their initial typed values instead of `null` when `.reset()` is called.',
          options: [
            { textBn: 'reset() করলে null না হয়ে প্রাথমিক মান ফিরে আসে', textEn: 'reset() restores initial values instead of null', isCorrect: true },
            { textBn: 'সব ভ্যালিডেশন বন্ধ করে দেয়', textEn: 'It disables all validators automatically', isCorrect: false },
            { textBn: 'এটি শুধু টেমপ্লেট-ড্রিভেন ফর্মে কাজ করে', textEn: 'It only works with Template-Driven Forms', isCorrect: false },
            { textBn: 'HTML ফর্ম ছাড়াই ব্রাউজার API কল করে', textEn: 'It skips rendering HTML completely', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `FormArray`-ভিত্তিক ইনভয়েস আইটেম তালিকা বানাও যেখানে প্রতিটি লাইনে আইটেম নাম ও দাম যোগ করে মোট হিসাব (total) দেখাবে।',
      briefEn: 'Build a dynamic `FormArray` invoice editor summing item prices live as rows are added or removed.',
      tasksBn: [
        'নতুন আইটেম রো যোগ করার `+ Add Item` এবং মুছে ফেলার `×` বাটন রাখো।',
        'সব আইটেমের দাম যোগ করে লাইভ মোট টাকা দেখাও।',
      ],
      tasksEn: [
        'Allow adding and removing dynamic item rows.',
        'Compute and display the live grand total.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="addInv()">+ Add Item</button>
  <div id="invList"></div>
  <strong>Total: ৳<span id="invTot">0</span></strong>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div id="invList" style="display:grid;gap:5px;margin-bottom:8px;"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <button type="button" onclick="addInv()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Add Item</button>
    <strong>Total: ৳<span id="invTot" style="color:#15803d;">500</span></strong>
  </div>
</div>
<script>
  const rows = [{ name: 'Hosting', price: 500 }];
  function drawInv() {
    const host = document.getElementById('invList');
    host.innerHTML = '';
    let sum = 0;
    rows.forEach((r, idx) => {
      sum += Number(r.price) || 0;
      const d = document.createElement('div');
      d.style.cssText = 'display:flex;gap:5px;';
      const n = document.createElement('input');
      n.value = r.name;
      n.style.cssText = 'flex:1;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;';
      n.oninput = (e) => { rows[idx].name = e.target.value; };
      const p = document.createElement('input');
      p.type = 'number';
      p.value = r.price;
      p.style.cssText = 'width:80px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;';
      p.oninput = (e) => { rows[idx].price = Number(e.target.value) || 0; sumOnly(); };
      const x = document.createElement('button');
      x.type = 'button'; x.textContent = '×';
      x.style.cssText = 'padding:3px 8px;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:4px;cursor:pointer;';
      x.onclick = () => { rows.splice(idx, 1); drawInv(); };
      d.append(n, p, x);
      host.appendChild(d);
    });
    document.getElementById('invTot').textContent = sum;
  }
  function sumOnly() {
    document.getElementById('invTot').textContent = rows.reduce((a, b) => a + (Number(b.price) || 0), 0);
  }
  function addInv() { rows.push({ name: 'Item', price: 0 }); drawInv(); }
  drawInv();
</script>`,
      hintBn: 'রো অ্যারেতে নতুন `{ name, price }` অবজেক্ট যোগ/বাদ দিয়ে `reduce()` দিয়ে মোট বের করো।',
      hintEn: 'Update row values in place and recompute the total with `Array.prototype.reduce()`.',
    },
  },
  'custom-validators': {
    shortTitleBn: 'Custom Validators',
    shortTitleEn: 'Custom Validators',
    exercise: {
      promptBn: '`minWords(3)` কাস্টম ভ্যালিডেটর সিমুলেট করো যাতে কমপক্ষে ৩টি শব্দ না লিখলে `{ minWords: true }` এরর দেখায়।',
      promptEn: 'Finish the `minWords(3)` validator simulator so fewer than 3 words produces `{ minWords: true }`.',
      tsExample: `export const minWords = (n: number): ValidatorFn => c =>\n  String(c.value ?? '').trim().split(/\\s+/).filter(Boolean).length >= n ? null : { minWords: true };`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="mwIn" type="text" value="Hello Angular" oninput="chkMw()" style="width:220px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="mwOut" style="margin:8px 0 0;"></pre>
</div>
<script>
  function chkMw() {
    const words = document.getElementById('mwIn').value.trim().split(/\\s+/).filter(Boolean);
    document.getElementById('mwOut').textContent = words.length;
  }
  chkMw();
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="mwIn" type="text" value="Hello Angular" oninput="chkMw()" style="width:240px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
  <pre id="mwOut" style="margin:8px 0 0;padding:6px 8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkMw() {
    const words = document.getElementById('mwIn').value.trim().split(/\\s+/).filter(Boolean);
    const err = words.length >= 3 ? null : { minWords: { required: 3, actual: words.length } };
    document.getElementById('mwOut').textContent = JSON.stringify(err, null, 2);
  }
  chkMw();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন অপশন দিলে ইউজার টাইপ করা শেষ করে ইনপুট ফিল্ড থেকে বেরোলে (blur) তবেই ভ্যালিডেশন চলবে?',
          questionEn: 'Which control option defers validation checks until the user leaves the field?',
          explanationBn: '`{ updateOn: "blur" }` দিলে টাইপিং চলাকালীন বিরক্তিকর এরর মেসেজ না দেখিয়ে blur ইভেন্টে যাচাই হয়।',
          explanationEn: 'Passing `{ updateOn: "blur" }` updates control value and runs validators on blur.',
          options: [
            { textBn: "{ updateOn: 'blur' }", textEn: "{ updateOn: 'blur' }", isCorrect: true },
            { textBn: "{ checkAt: 'exit' }", textEn: "{ checkAt: 'exit' }", isCorrect: false },
            { textBn: "{ lazy: true }", textEn: "{ lazy: true }", isCorrect: false },
            { textBn: "{ delay: 500 }", textEn: "{ delay: 500 }", isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি স্ট্রং পাসওয়ার্ড মিটার বানাও যেখানে ৩টি কাস্টম রুল (`minLength 8`, `hasNumber`, `hasUpper`) চেক হয়ে স্কোর ও এরর দেখাবে।',
      briefEn: 'Build a password-strength validator checking `minLength(8)`, `hasNumber`, and `hasUpper` live.',
      tasksBn: [
        'পাসওয়ার্ড ইনপুট ফিল্ড রাখো।',
        '৩টি কাস্টম রুলের প্রতিটি পাস করলে সবুজ টিক ও মোট স্ট্রেন্থ লেভেল দেখাও।',
      ],
      tasksEn: [
        'Evaluate `minLength(8)`, `hasNumber`, and `hasUpper` on every keystroke.',
        'Display pass/fail status per rule and an overall strength label.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="psIn" type="text" oninput="chkPs()" placeholder="Test password..." />
  <div id="psOut"></div>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="psIn" type="text" value="Angular9" oninput="chkPs()" placeholder="Type password..." style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:8px;" />
  <div id="psScore" style="font-size:13px;font-weight:700;margin-bottom:6px;"></div>
  <ul id="psList" style="margin:0;padding-left:18px;font-size:12px;line-height:1.7;"></ul>
</div>
<script>
  function chkPs() {
    const v = document.getElementById('psIn').value;
    const rules = [
      { label: 'minLength(8)', ok: v.length >= 8 },
      { label: 'hasNumber (0-9)', ok: /\\d/.test(v) },
      { label: 'hasUpper (A-Z)', ok: /[A-Z]/.test(v) }
    ];
    const pass = rules.filter(r => r.ok).length;
    const score = document.getElementById('psScore');
    score.textContent = pass === 3 ? 'Strength: STRONG (null errors)' : pass === 2 ? 'Strength: MEDIUM' : 'Strength: WEAK';
    score.style.color = pass === 3 ? '#15803d' : pass === 2 ? '#b45309' : '#b91c1c';
    const ul = document.getElementById('psList');
    ul.innerHTML = '';
    rules.forEach(r => {
      const li = document.createElement('li');
      li.textContent = (r.ok ? '✓ ' : '✕ ') + r.label;
      li.style.color = r.ok ? '#15803d' : '#b91c1c';
      ul.appendChild(li);
    });
  }
  chkPs();
</script>`,
      hintBn: 'তিনটি শর্তের জন্য রেজেক্স `/\\d/.test(v)` এবং `/[A-Z]/.test(v)` ব্যবহার করো।',
      hintEn: 'Use `/\\d/.test(v)` and `/[A-Z]/.test(v)` alongside `v.length >= 8`.',
    },
  },
}
