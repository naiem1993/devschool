import type { AngularChapterDef } from './types'

export const ANGULAR_BATCH_02: AngularChapterDef[] = [
  {
    slug: 'signals-core',
    groupKey: 'angular-basics',
    sortOrder: 6,
    titleBn: 'Angular Signals (signal, computed, effect)',
    titleEn: 'Angular Signals (signal, computed, effect)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি এক্সেল (Excel) স্প্রেডশিটের কথা ভাবো: \`A1\` ঘরে দাম আর \`B1\` ঘরে পরিমাণ বসালে \`C1\` ঘরের **মোট হিসাব** সাথে সাথে নিজে থেকেই আপডেট হয়ে যায়! **Angular Signals** হলো ঠিক সেই স্মার্ট রিঅ্যাক্টিভ সেল—কোনো ডেটা বদলালে Angular পুরো অ্যাপ না খুঁজে কেবল ঠিক যে অংশটুকু নির্ভরশীল, সেটিই দ্রুত আপডেট করে।

আধুনিক Angular 19+-এ লোকাল ও শেয়ার্ড স্টেট ম্যানেজমেন্টের প্রথম পছন্দ হলো **Signals**—এতে \`signal()\`, \`computed()\` ও \`effect()\` এই তিনটি মূল ফাংশন রয়েছে।

## ৩টি মূল Signal প্রিমিটিভ

| ফাংশন | কাজ | মান বদলানো যায়? |
|---|---|---|
| \`signal(initial)\` | পরিবর্তনীয় (writable) রিঅ্যাক্টিভ স্টেট তৈরি করে | হ্যাঁ (\`.set()\`, \`.update()\`) |
| \`computed(() => ...)\` | অন্য Signal থেকে স্বয়ংক্রিয়ভাবে নতুন মান হিসাব করে (memoized) | না (read-only) |
| \`effect(() => ...)\` | Signal বদলালে সাইড-ইফেক্ট চালায় (লগিং, \`localStorage\`) | প্রযোজ্য নয় |

## বাস্তব Angular উদাহরণ: কার্ট প্রাইস ও অটো-সেভ

\`\`\`ts
import { Component, signal, computed, effect, untracked } from '@angular/core';

@Component({
  selector: 'app-cart-summary',
  template: \`
    <p>একক দাম: ৳{{ price() }} | পরিমাণ: {{ qty() }}</p>
    <p>মোট: ৳{{ total() }} (ছাড়ের পর: ৳{{ finalTotal() }})</p>
    <button (click)="addOne()">+১টি যোগ</button>
    <button (click)="reset()">রিসেট</button>
  \`
})
export class CartSummaryComponent {
  price = signal(250);
  qty = signal(2);
  readonly currentQty = this.qty.asReadonly();

  // Memoized derived state: price বা qty বদলালেই কেবল পুনরায় হিসাব হয়
  total = computed(() => this.price() * this.qty());
  finalTotal = computed(() =>
    this.total() >= 1000 ? Math.round(this.total() * 0.9) : this.total()
  );

  constructor() {
    effect(() => {
      const savedQty = this.qty();
      const note = untracked(() => this.price()); // price বদলালে effect ট্রিগার হবে না
      localStorage.setItem('cartQty', String(savedQty));
      console.log('Saved qty:', savedQty, 'price snapshot:', note);
    });
  }

  addOne() {
    this.qty.update(n => n + 1);
  }

  reset() {
    this.qty.set(1);
  }
}
\`\`\`

## TryIt: লাইভ Signals, Computed ও Effect সিমুলেটর

নিচের বাটন ও ইনপুট বদলে দেখো কীভাবে \`total()\`, \`finalTotal()\` (৳১,০০০+ হলে ১০% ছাড়) এবং \`effect()\` লগ স্বয়ংক্রিয়ভাবে আপডেট হয়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Angular Signal Cart Simulator</h3>
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
    <label style="font-size:13px;">Price (৳):
      <input id="sigPrice" type="number" value="250" min="50" step="50" oninput="setPrice(this.value)" style="width:80px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    </label>
    <div style="display:flex;align-items:center;gap:6px;">
      <button type="button" onclick="updateQty(-1)" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-weight:700;cursor:pointer;">−</button>
      <span style="font-size:14px;">qty(): <strong id="sigQty">2</strong></span>
      <button type="button" onclick="updateQty(1)" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">+</button>
    </div>
  </div>
  <div style="padding:10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:10px;font-size:14px;">
    <div>total(): <strong id="sigTotal">৳500</strong></div>
    <div>finalTotal(): <strong id="sigFinal" style="color:#15803d;">৳500</strong> <span id="sigBadge" style="font-size:12px;color:#0284c7;"></span></div>
  </div>
  <div style="font-size:12px;font-weight:700;margin-bottom:4px;">effect() Log:</div>
  <pre id="sigLog" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;max-height:92px;overflow:auto;"></pre>
</div>
<script>
  let price = 250;
  let qty = 2;
  const logs = [];

  function runEffect(reason) {
    const total = price * qty;
    const discount = total >= 1000 ? Math.round(total * 0.9) : total;
    document.getElementById('sigQty').textContent = qty;
    document.getElementById('sigTotal').textContent = '৳' + total;
    document.getElementById('sigFinal').textContent = '৳' + discount;
    document.getElementById('sigBadge').textContent = total >= 1000 ? '(10% ছাড় প্রযোজ্য!)' : '(আরও ৳' + (1000 - total) + ' হলে ১০% ছাড়)';
    logs.unshift('[effect] ' + reason + ' -> total=' + total + ', final=' + discount);
    document.getElementById('sigLog').textContent = logs.slice(0, 4).join('\\n');
  }

  function updateQty(delta) {
    qty = Math.max(0, qty + delta);
    runEffect('qty.update() -> ' + qty);
  }

  function setPrice(val) {
    price = Math.max(0, Number(val) || 0);
    runEffect('price.set(' + price + ')');
  }

  runEffect('initial run');
</script>
\`\`\`

## Signal ব্যবহারের সেরা নিয়ম

- **\`.set()\` বনাম \`.update()\`:** নতুন মান আগের মানের ওপর নির্ভর না করলে \`.set(newValue)\`, আর আগের মান থেকে হিসাব করতে হলে \`.update(prev => prev + 1)\` ব্যবহার করো।
- **অবজেক্ট/অ্যারে ইমিউটেবল রাখো:** \`.update(items => [...items, newItem])\` ব্যবহার করো—সরাসরি \`items.push()\` করলে রেফারেন্স বদলায় না, ফলে পরিবর্তনের সংকেত নাও যেতে পারে।
- **\`.asReadonly()\`:** সার্ভিস থেকে Signal বাইরে এক্সপোজ করার সময় \`.asReadonly()\` রিটার্ন করো যাতে বাইরের কম্পোনেন্ট সরাসরি মান বদলাতে না পারে।

[[warn]]
\`computed()\` ফাংশনের ভেতরে কখনো অন্য Signal-এ \`.set()\` বা API কল করো না। \`computed()\` সবসময় পিওর (pure) হিসাব করবে—সাইড-ইফেক্টের জন্য \`effect()\` ব্যবহার করো!
[[/warn]]

[[tip]]
\`effect()\` সাধারণত \`constructor()\`-এর ভেতরে লিখতে হয়, কারণ সেখানেই Angular-এর **injection context** থাকে। কম্পোনেন্ট ধ্বংস হলে Angular নিজে থেকেই \`effect()\` ক্লিনআপ করে দেয়।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Think of a spreadsheet: update cell \`A1\` (price) or \`B1\` (quantity), and cell \`C1\` (total) recalculates instantly without touching unrelated sheets. **Angular Signals** bring that exact fine-grained reactivity into your component state—so Angular updates only the exact views that depend on what changed.

Modern Angular 19+ centers reactive state around three primitives: \`signal()\`, \`computed()\`, and \`effect()\`.

## The 3 Core Signal Primitives

| Primitive | Purpose | Writable? |
|---|---|---|
| \`signal(initial)\` | Holds reactive mutable state | Yes (\`.set()\`, \`.update()\`) |
| \`computed(() => ...)\` | Lazily derives memoized state from other signals | No (read-only) |
| \`effect(() => ...)\` | Runs side effects whenever tracked signals change | N/A |

## Real-World Angular Example: Cart Summary & Persistence

\`\`\`ts
import { Component, signal, computed, effect, untracked } from '@angular/core';

@Component({
  selector: 'app-cart-summary',
  template: \`
    <p>Unit Price: \${{ price() }} | Qty: {{ qty() }}</p>
    <p>Total: \${{ total() }} (Final: \${{ finalTotal() }})</p>
    <button (click)="addOne()">+1 Item</button>
    <button (click)="reset()">Reset</button>
  \`
})
export class CartSummaryComponent {
  price = signal(250);
  qty = signal(2);
  readonly currentQty = this.qty.asReadonly();

  // Memoized derived values: only re-run when price or qty changes
  total = computed(() => this.price() * this.qty());
  finalTotal = computed(() =>
    this.total() >= 1000 ? Math.round(this.total() * 0.9) : this.total()
  );

  constructor() {
    effect(() => {
      const savedQty = this.qty();
      const snapshotPrice = untracked(() => this.price()); // read without tracking
      localStorage.setItem('cartQty', String(savedQty));
      console.log('Saved qty:', savedQty, 'price snapshot:', snapshotPrice);
    });
  }

  addOne() {
    this.qty.update(n => n + 1);
  }

  reset() {
    this.qty.set(1);
  }
}
\`\`\`

## TryIt: Live Signals, Computed & Effect Simulator

Change the price or quantity below to watch \`total()\`, \`finalTotal()\` (10% off at 1000+), and the \`effect()\` log react immediately:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Angular Signal Cart Simulator</h3>
  <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
    <label style="font-size:13px;">Price (৳):
      <input id="sigPrice" type="number" value="250" min="50" step="50" oninput="setPrice(this.value)" style="width:80px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    </label>
    <div style="display:flex;align-items:center;gap:6px;">
      <button type="button" onclick="updateQty(-1)" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-weight:700;cursor:pointer;">−</button>
      <span style="font-size:14px;">qty(): <strong id="sigQty">2</strong></span>
      <button type="button" onclick="updateQty(1)" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">+</button>
    </div>
  </div>
  <div style="padding:10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:10px;font-size:14px;">
    <div>total(): <strong id="sigTotal">৳500</strong></div>
    <div>finalTotal(): <strong id="sigFinal" style="color:#15803d;">৳500</strong> <span id="sigBadge" style="font-size:12px;color:#0284c7;"></span></div>
  </div>
  <div style="font-size:12px;font-weight:700;margin-bottom:4px;">effect() Log:</div>
  <pre id="sigLog" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;max-height:92px;overflow:auto;"></pre>
</div>
<script>
  let price = 250;
  let qty = 2;
  const logs = [];

  function runEffect(reason) {
    const total = price * qty;
    const discount = total >= 1000 ? Math.round(total * 0.9) : total;
    document.getElementById('sigQty').textContent = qty;
    document.getElementById('sigTotal').textContent = '৳' + total;
    document.getElementById('sigFinal').textContent = '৳' + discount;
    document.getElementById('sigBadge').textContent = total >= 1000 ? '(10% discount applied!)' : '(Add ৳' + (1000 - total) + ' more for 10% off)';
    logs.unshift('[effect] ' + reason + ' -> total=' + total + ', final=' + discount);
    document.getElementById('sigLog').textContent = logs.slice(0, 4).join('\\n');
  }

  function updateQty(delta) {
    qty = Math.max(0, qty + delta);
    runEffect('qty.update() -> ' + qty);
  }

  function setPrice(val) {
    price = Math.max(0, Number(val) || 0);
    runEffect('price.set(' + price + ')');
  }

  runEffect('initial run');
</script>
\`\`\`

## Best Practices for Signals

- **\`.set()\` vs \`.update()\`:** Use \`.set(next)\` when replacing a value outright, and \`.update(prev => ...)\` when computing from the current value.
- **Keep objects & arrays immutable:** Update collections via \`.update(list => [...list, item])\` instead of mutating in place with \`.push()\`.
- **Expose read-only state:** In shared services, expose \`public readonly count = this._count.asReadonly()\` so consumers cannot mutate internal state accidentally.

[[warn]]
Keep \`computed()\` functions strictly pure—never mutate another signal or perform HTTP requests inside them. Place side effects such as logging or \`localStorage\` sync inside \`effect()\`.
[[/warn]]

[[tip]]
Create \`effect()\` inside a component or service \`constructor()\` (or pass an explicit \`injector\`) so Angular automatically ties its lifecycle and cleanup to the host instance.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `computed()` Signal কখন পুনরায় হিসাব (re-evaluate) হয়?',
        questionEn: 'When does a `computed()` signal re-evaluate its callback?',
        explanationBn: 'Angular `computed()` হলো lazy ও memoized—শুধুমাত্র এর ভেতরে পড়া ডিপেন্ডেন্সি Signal বদলালেই এবং মানটি পড়া হলেই এটি পুনরায় হিসাব হয়।',
        explanationEn: 'A `computed()` signal is lazy and memoized; it re-runs only when one of its read signal dependencies changes.',
        options: [
          { textBn: 'এর ডিপেন্ডেন্সি Signal বদলালে (lazy & memoized)', textEn: 'Only when a signal read inside it changes (memoized)', isCorrect: true },
          { textBn: 'প্রতি ১০০ মিলিসেকেন্ড পর পর স্বয়ংক্রিয়ভাবে', textEn: 'On a fixed 100ms timer', isCorrect: false },
          { textBn: 'কেবলমাত্র `ngOnDestroy()` চলার সময়', textEn: 'Only during component destruction', isCorrect: false },
          { textBn: 'যখনই যেকোনো অপরিচিত কম্পোনেন্টে ক্লিক করা হয়', textEn: 'Whenever any unrelated event fires anywhere', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`effect()`-এর ভেতরে কোনো Signal-এর মান পড়তে চাও কিন্তু সেটির পরিবর্তনে effect পুনরায় চালাতে চাও না—কোন হেল্পার ব্যবহার করবে?',
        questionEn: 'Which helper lets you read a signal inside `effect()` without subscribing to its future changes?',
        explanationBn: '`untracked(() => this.price())` দিয়ে মানটি পড়া যায় কিন্তু সেটিকে ডিপেন্ডেন্সি হিসেবে ট্র্যাক করা হয় না।',
        explanationEn: 'Wrapping a signal read in `untracked(() => ...)` reads the value without creating a reactive dependency.',
        options: [
          { textBn: 'untracked()', textEn: 'untracked()', isCorrect: true },
          { textBn: 'readonly()', textEn: 'readonly()', isCorrect: false },
          { textBn: 'detach()', textEn: 'detach()', isCorrect: false },
          { textBn: 'freeze()', textEn: 'freeze()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'pipes-formatting',
    groupKey: 'angular-basics',
    sortOrder: 7,
    titleBn: 'Built-in ও Custom Pipes (| date, | currency)',
    titleEn: 'Built-in & Custom Pipes (| date, | currency)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার কাছে কাঁচা একটি ডেটা আছে: \`1499.5\` বা \`2027-01-15T10:30:00Z\`। মূল ডেটা পরিবর্তন না করে কেবল স্ক্রিনে দেখানোর সময় সুন্দর করে \`৳1,499.50\` বা \`Jan 15, 2027\` ফরম্যাট করতে চাও—Angular-এ এই কাজের জন্যই রয়েছে **Pipes (\`|\`)**!

পাইপকে একটি ছাঁকনি বা ফরম্যাটারের মতো ভাবতে পারো: বাম পাশ দিয়ে কাঁচা ডেটা ঢোকে, আর ডান পাশ দিয়ে ঝকঝকে ফরম্যাটেড আউটপুট বের হয়।

## জনপ্রিয় Built-in Pipes

| Pipe | উদাহরণ | আউটপুট |
|---|---|---|
| \`uppercase\` / \`lowercase\` / \`titlecase\` | \`{{ 'devschool' \\| titlecase }}\` | \`Devschool\` |
| \`currency\` | \`{{ 450 \\| currency:'USD':'symbol':'1.2-2' }}\` | \`$450.00\` |
| \`date\` | \`{{ today \\| date:'mediumDate' }}\` | \`Jan 15, 2027\` |
| \`number\` / \`percent\` | \`{{ 0.854 \\| percent:'1.0-1' }}\` | \`85.4%\` |
| \`slice\` | \`{{ text \\| slice:0:12 }}\` | প্রথম ১২ অক্ষর |
| \`json\` | \`{{ user \\| json }}\` | ডিবাগিং JSON স্ট্রিং |

## কাস্টম Pipe তৈরি (\`PipeTransform\`)

নিজস্ব ফরম্যাট (যেমন বাংলা টাকার ফরম্যাট বা বড় লেখা কেটে \`...\` যোগ করা) বানানোর জন্য \`@Pipe\` ডেকোরেটর ব্যবহার করো:

\`\`\`ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate' // Angular 19+-এ ডিফল্টভাবেই standalone
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 20): string {
    if (!value) return '';
    return value.length > limit ? value.slice(0, limit) + '…' : value;
  }
}
\`\`\`

কম্পোনেন্টে ব্যবহার:

\`\`\`ts
import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { TruncatePipe } from './truncate.pipe';

@Component({
  selector: 'app-invoice-row',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, TruncatePipe],
  template: \`
    <h4>{{ title | uppercase | truncate:18 }}</h4>
    <p>{{ issuedAt | date:'dd MMM yyyy' }} — {{ amount | currency:'BDT':'৳':'1.2-2' }}</p>
  \`
})
export class InvoiceRowComponent {
  title = 'Monthly Cloud Hosting Bill';
  issuedAt = new Date('2027-01-15');
  amount = 1499.5;
}
\`\`\`

## TryIt: লাইভ Angular Pipe ফরম্যাটার

ইনপুট বদলে দেখো কীভাবে চেইন করা পাইপ (\`uppercase\`, \`truncate\`, \`currency\`, \`percent\`) মূল ডেটা না বদলিয়েই আউটপুট রূপান্তর করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Angular Pipe Playground</h3>
  <div style="display:grid;gap:8px;margin-bottom:12px;">
    <input id="ppText" type="text" value="Modern Angular Signals Guide" oninput="renderPipes()" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <label style="font-size:12px;">Amount: <input id="ppAmt" type="number" value="1499.5" step="0.5" oninput="renderPipes()" style="width:95px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></label>
      <label style="font-size:12px;">Truncate: <input id="ppLim" type="number" value="18" min="5" max="40" oninput="renderPipes()" style="width:65px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></label>
      <label style="font-size:12px;">Ratio: <input id="ppRat" type="number" value="0.854" min="0" max="1" step="0.01" oninput="renderPipes()" style="width:70px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></label>
    </div>
  </div>
  <div style="padding:10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;line-height:1.8;">
    <div><code>text | uppercase</code> → <strong id="outUp"></strong></div>
    <div><code>text | truncate</code> → <strong id="outTr"></strong></div>
    <div><code>amount | currency:'BDT':'৳'</code> → <strong id="outCur" style="color:#15803d;"></strong></div>
    <div><code>ratio | percent:'1.0-1'</code> → <strong id="outPct" style="color:#0284c7;"></strong></div>
  </div>
</div>
<script>
  function renderPipes() {
    const txt = document.getElementById('ppText').value || '';
    const amt = Number(document.getElementById('ppAmt').value) || 0;
    const lim = Math.max(1, Number(document.getElementById('ppLim').value) || 18);
    const rat = Number(document.getElementById('ppRat').value) || 0;
    document.getElementById('outUp').textContent = txt.toUpperCase();
    document.getElementById('outTr').textContent = txt.length > lim ? txt.slice(0, lim) + '…' : txt;
    document.getElementById('outCur').textContent = '৳' + amt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('outPct').textContent = (rat * 100).toFixed(1) + '%';
  }
  renderPipes();
</script>
\`\`\`

[[note]]
Angular-এর সব পাইপ ডিফল্টভাবে **Pure Pipe** (\`pure: true\`)। অর্থাৎ ইনপুট রেফারেন্স বা প্রিমিটিভ মান না বদলালে \`transform()\` পুনরায় চলে না—এটি অ্যাপের পারফরম্যান্স দারুণ রাখে!
[[/note]]

[[tip]]
অ্যারে ফিল্টার বা সর্ট করার জন্য \`pure: false\` পাইপ না লিখে **\`computed()\` Signal** ব্যবহার করো। Signal অনেক বেশি দ্রুত, টাইপ-সেফ এবং ডিবাগ করতে সহজ।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Suppose you have raw model values like \`1499.5\` or \`2027-01-15T10:30:00Z\`. Rather than mutating your data just for display, Angular **Pipes (\`|\`)** transform values cleanly right inside your template so they render as \`৳1,499.50\` or \`15 Jan 2027\`.

Think of a pipe as a pure formatting lens: raw data enters on the left, formatted text exits on the right, and multiple pipes can be chained left-to-right.

## Essential Built-in Pipes

| Pipe | Example | Output |
|---|---|---|
| \`uppercase\` / \`lowercase\` / \`titlecase\` | \`{{ 'devschool' \\| titlecase }}\` | \`Devschool\` |
| \`currency\` | \`{{ 450 \\| currency:'USD':'symbol':'1.2-2' }}\` | \`$450.00\` |
| \`date\` | \`{{ today \\| date:'mediumDate' }}\` | \`Jan 15, 2027\` |
| \`number\` / \`percent\` | \`{{ 0.854 \\| percent:'1.0-1' }}\` | \`85.4%\` |
| \`slice\` | \`{{ text \\| slice:0:12 }}\` | First 12 characters |
| \`json\` | \`{{ user \\| json }}\` | Formatted JSON string |

## Writing a Custom Pipe (\`PipeTransform\`)

\`\`\`ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate' // standalone by default in Angular 19+
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 20): string {
    if (!value) return '';
    return value.length > limit ? value.slice(0, limit) + '…' : value;
  }
}
\`\`\`

Using built-in and custom pipes inside a standalone component:

\`\`\`ts
import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { TruncatePipe } from './truncate.pipe';

@Component({
  selector: 'app-invoice-row',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, TruncatePipe],
  template: \`
    <h4>{{ title | uppercase | truncate:18 }}</h4>
    <p>{{ issuedAt | date:'dd MMM yyyy' }} — {{ amount | currency:'BDT':'৳':'1.2-2' }}</p>
  \`
})
export class InvoiceRowComponent {
  title = 'Monthly Cloud Hosting Bill';
  issuedAt = new Date('2027-01-15');
  amount = 1499.5;
}
\`\`\`

## TryIt: Live Angular Pipe Formatter

Edit the text, amount, truncate limit, and ratio to inspect chained formatting in real time:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Angular Pipe Playground</h3>
  <div style="display:grid;gap:8px;margin-bottom:12px;">
    <input id="ppText" type="text" value="Modern Angular Signals Guide" oninput="renderPipes()" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <label style="font-size:12px;">Amount: <input id="ppAmt" type="number" value="1499.5" step="0.5" oninput="renderPipes()" style="width:95px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></label>
      <label style="font-size:12px;">Truncate: <input id="ppLim" type="number" value="18" min="5" max="40" oninput="renderPipes()" style="width:65px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></label>
      <label style="font-size:12px;">Ratio: <input id="ppRat" type="number" value="0.854" min="0" max="1" step="0.01" oninput="renderPipes()" style="width:70px;padding:4px 6px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" /></label>
    </div>
  </div>
  <div style="padding:10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;line-height:1.8;">
    <div><code>text | uppercase</code> → <strong id="outUp"></strong></div>
    <div><code>text | truncate</code> → <strong id="outTr"></strong></div>
    <div><code>amount | currency:'BDT':'৳'</code> → <strong id="outCur" style="color:#15803d;"></strong></div>
    <div><code>ratio | percent:'1.0-1'</code> → <strong id="outPct" style="color:#0284c7;"></strong></div>
  </div>
</div>
<script>
  function renderPipes() {
    const txt = document.getElementById('ppText').value || '';
    const amt = Number(document.getElementById('ppAmt').value) || 0;
    const lim = Math.max(1, Number(document.getElementById('ppLim').value) || 18);
    const rat = Number(document.getElementById('ppRat').value) || 0;
    document.getElementById('outUp').textContent = txt.toUpperCase();
    document.getElementById('outTr').textContent = txt.length > lim ? txt.slice(0, lim) + '…' : txt;
    document.getElementById('outCur').textContent = '৳' + amt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('outPct').textContent = (rat * 100).toFixed(1) + '%';
  }
  renderPipes();
</script>
\`\`\`

[[note]]
Pipes are **pure** by default (\`pure: true\`), so Angular skips calling \`transform()\` unless the input primitive value or object reference actually changes.
[[/note]]

[[tip]]
Avoid impure pipes (\`pure: false\`) for heavy list filtering or sorting. Derive filtered arrays with a **\`computed()\` signal** instead—it is faster, predictable, and easier to type.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি কাস্টম Angular Pipe তৈরি করতে কোন ইন্টারফেসটি ইমপ্লিমেন্ট করতে হয়?',
        questionEn: 'Which interface does a custom Angular pipe class typically implement?',
        explanationBn: '`PipeTransform` ইন্টারফেসটি `transform()` মেথড নিশ্চিত করে যা ইনপুট মান গ্রহণ করে ফরম্যাটেড আউটপুট রিটার্ন করে।',
        explanationEn: 'Custom pipes implement `PipeTransform` and define a `transform()` method.',
        options: [
          { textBn: 'PipeTransform', textEn: 'PipeTransform', isCorrect: true },
          { textBn: 'OnInit', textEn: 'OnInit', isCorrect: false },
          { textBn: 'PipeEmitter', textEn: 'PipeEmitter', isCorrect: false },
          { textBn: 'ValueFormatter', textEn: 'ValueFormatter', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'টেমপ্লেটে `{{ title | uppercase | truncate:10 }}` লিখলে কোন পাইপটি আগে চলে?',
        questionEn: 'In `{{ title | uppercase | truncate:10 }}`, in what order do the pipes execute?',
        explanationBn: 'Angular পাইপগুলো বাম থেকে ডানে (left-to-right) চলে: প্রথমে `uppercase`, তারপর তার ফলাফলের ওপর `truncate:10`।',
        explanationEn: 'Chained pipes run left to right: `uppercase` transforms `title` first, then `truncate:10` runs on that output.',
        options: [
          { textBn: 'বাম থেকে ডানে (প্রথমে uppercase, পরে truncate)', textEn: 'Left to right (uppercase first, then truncate)', isCorrect: true },
          { textBn: 'ডান থেকে বামে (প্রথমে truncate, পরে uppercase)', textEn: 'Right to left (truncate first, then uppercase)', isCorrect: false },
          { textBn: 'শুধুমাত্র শেষের পাইপটি চলে', textEn: 'Only the last pipe executes', isCorrect: false },
          { textBn: 'দুটো পাইপ এলোমেলোভাবে চলে', textEn: 'Execution order is nondeterministic', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'inputs-outputs',
    groupKey: 'angular-components',
    sortOrder: 8,
    titleBn: 'Signal Inputs (input()) ও Outputs (output())',
    titleEn: 'Signal Inputs (input()) & Outputs (output())',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি রেস্টুরেন্টে **ম্যানেজার (Parent Component)** আর **শেফ (Child Component)**-এর কথা ভাবো: ম্যানেজার অর্ডার কার্ড নিচে পাঠায় (**Input**), আর রান্না শেষ হলে শেফ বেল বাজিয়ে খবর উপরে পাঠায় (**Output**)!

আধুনিক Angular 19+-এ পুরোনো \`@Input()\` ও \`@Output() new EventEmitter()\`-এর বদলে এখন পরিষ্কার, রিঅ্যাক্টিভ ও টাইপ-সেফ **\`input()\`** ও **\`output()\`** ফাংশন ব্যবহার করা হয়।

## আধুনিক Child কম্পোনেন্ট (\`input.required\` + \`output\`)

\`\`\`ts
import { Component, input, output, computed } from '@angular/core';

@Component({
  selector: 'app-product-card',
  template: \`
    <article class="card">
      <h4>{{ name() }}</h4>
      <p>৳{{ formattedPrice() }}</p>
      <button (click)="addToCart.emit(name())">কার্টে যোগ করো</button>
    </article>
  \`
})
export class ProductCardComponent {
  // বাধ্যতামূলক ইনপুট — না পাঠালে TypeScript সাথে সাথে এরর দেখাবে!
  name = input.required<string>();
  // অপশনাল ইনপুট + ডিফল্ট মান + transform
  price = input(0, { transform: (v: number | string) => Number(v) });
  // রিঅ্যাক্টিভ ইনপুট থেকে সরাসরি computed তৈরি
  formattedPrice = computed(() => this.price().toLocaleString('en-US'));

  // Child -> Parent ইভেন্ট
  addToCart = output<string>();
}
\`\`\`

## Parent কম্পোনেন্ট থেকে সংযোগ

\`\`\`ts
import { Component, signal } from '@angular/core';
import { ProductCardComponent } from './product-card.component';

@Component({
  selector: 'app-shop',
  imports: [ProductCardComponent],
  template: \`
    <p>মোট কার্ট আইটেম: {{ cart().length }}</p>
    <app-product-card
      [name]="'Mechanical Keyboard'"
      [price]="3200"
      (addToCart)="handleAdd($event)"
    />
  \`
})
export class ShopComponent {
  cart = signal<string[]>([]);

  handleAdd(itemName: string) {
    this.cart.update(list => [...list, itemName]);
  }
}
\`\`\`

## TryIt: লাইভ Parent ↔ Child ডেটা ফ্লো সিমুলেটর

নিচে Parent-এর প্রপার্টি বদলে দেখো কীভাবে \`[name]\` ও \`[price]\` Child-এ নেমে আসে এবং বাটনে চাপলে \`(addToCart)\` ইভেন্ট Parent-এ ফিরে গিয়ে কার্ট আপডেট করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong style="color:#b91c1c;">Parent: ShopComponent</strong>
    <span style="padding:3px 9px;background:#0f172a;color:#e2e8f0;border-radius:99px;font-size:12px;">cart(): <span id="ioCount">0</span></span>
  </div>
  <div style="display:flex;gap:6px;margin-bottom:12px;">
    <input id="ioName" type="text" value="Mechanical Keyboard" oninput="syncChild()" style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;font-size:13px;" />
    <input id="ioPrice" type="number" value="3200" oninput="syncChild()" style="width:90px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;font-size:13px;" />
  </div>
  <div style="padding:12px;background:#ffffff;border:2px dashed #0284c7;border-radius:10px;">
    <div style="font-size:11px;color:#0284c7;font-weight:700;margin-bottom:6px;">Child: &lt;app-product-card [name] [price] (addToCart)&gt;</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <div>
        <div id="chTitle" style="font-weight:700;">Mechanical Keyboard</div>
        <div id="chPrice" style="font-size:13px;color:#475569;">৳3,200</div>
      </div>
      <button type="button" onclick="emitAdd()" style="padding:6px 12px;background:#dc2626;color:#ffffff;border:none;border-radius:8px;font-weight:700;cursor:pointer;">+ কার্টে যোগ</button>
    </div>
  </div>
  <div id="ioLog" style="margin-top:10px;font-size:12px;color:#15803d;min-height:18px;"></div>
</div>
<script>
  const cart = [];
  function syncChild() {
    const n = document.getElementById('ioName').value || 'Untitled';
    const p = Number(document.getElementById('ioPrice').value) || 0;
    document.getElementById('chTitle').textContent = n;
    document.getElementById('chPrice').textContent = '৳' + p.toLocaleString('en-US');
  }
  function emitAdd() {
    const n = document.getElementById('ioName').value || 'Untitled';
    cart.push(n);
    document.getElementById('ioCount').textContent = cart.length;
    document.getElementById('ioLog').textContent = 'Emitted (addToCart): "' + n + '" -> Parent cart updated!';
  }
  syncChild();
</script>
\`\`\`

[[important]]
**কেন \`input()\` আগের \`@Input()\`-এর চেয়ে ভালো?** কারণ এটি নিজেই একটি Read-only Signal—ফলে সরাসরি \`computed()\` ও \`effect()\`-এ ব্যবহার করা যায়, \`ngOnChanges\` লেখার ঝামেলা কমে, আর \`input.required<T>()\` দিয়ে কম্পাইল-টাইমেই ভুল ধরা পড়ে!
[[/important]]

[[note]]
\`output()\` আসলে একটি Signal নয়—এটি শুধুমাত্র Parent-এ ইভেন্ট পাঠানোর জন্য একটি হালকা ইমিটার (\`OutputEmitterRef\`)। \`this.addToCart.emit(payload)\` দিয়ে ইভেন্ট পাঠাও।
[[/note]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Picture a restaurant kitchen: the **Parent** manager hands an order ticket down to the **Child** chef (**Input**), and when the dish is ready the chef rings a bell back up to the manager (**Output**).

Modern Angular 19+ replaces legacy \`@Input()\` / \`@Output() new EventEmitter()\` boilerplate with concise, strictly typed **\`input()\`** and **\`output()\`** functions.

## Modern Child Component (\`input.required\` + \`output\`)

\`\`\`ts
import { Component, input, output, computed } from '@angular/core';

@Component({
  selector: 'app-product-card',
  template: \`
    <article class="card">
      <h4>{{ name() }}</h4>
      <p>৳{{ formattedPrice() }}</p>
      <button (click)="addToCart.emit(name())">Add to Cart</button>
    </article>
  \`
})
export class ProductCardComponent {
  // Required input — TypeScript enforces passing [name] in every template
  name = input.required<string>();
  // Optional input with default value and transform
  price = input(0, { transform: (v: number | string) => Number(v) });
  // Directly derive reactive state with computed()
  formattedPrice = computed(() => this.price().toLocaleString('en-US'));

  // Child -> Parent event emitter
  addToCart = output<string>();
}
\`\`\`

## Wiring Inside the Parent Component

\`\`\`ts
import { Component, signal } from '@angular/core';
import { ProductCardComponent } from './product-card.component';

@Component({
  selector: 'app-shop',
  imports: [ProductCardComponent],
  template: \`
    <p>Cart items: {{ cart().length }}</p>
    <app-product-card
      [name]="'Mechanical Keyboard'"
      [price]="3200"
      (addToCart)="handleAdd($event)"
    />
  \`
})
export class ShopComponent {
  cart = signal<string[]>([]);

  handleAdd(itemName: string) {
    this.cart.update(list => [...list, itemName]);
  }
}
\`\`\`

## TryIt: Live Parent ↔ Child Data Flow Simulator

Edit the parent values to watch \`[name]\` and \`[price]\` flow down into the child, then click the child button to emit \`(addToCart)\` back up:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <strong style="color:#b91c1c;">Parent: ShopComponent</strong>
    <span style="padding:3px 9px;background:#0f172a;color:#e2e8f0;border-radius:99px;font-size:12px;">cart(): <span id="ioCount">0</span></span>
  </div>
  <div style="display:flex;gap:6px;margin-bottom:12px;">
    <input id="ioName" type="text" value="Mechanical Keyboard" oninput="syncChild()" style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;font-size:13px;" />
    <input id="ioPrice" type="number" value="3200" oninput="syncChild()" style="width:90px;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;font-size:13px;" />
  </div>
  <div style="padding:12px;background:#ffffff;border:2px dashed #0284c7;border-radius:10px;">
    <div style="font-size:11px;color:#0284c7;font-weight:700;margin-bottom:6px;">Child: &lt;app-product-card [name] [price] (addToCart)&gt;</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <div>
        <div id="chTitle" style="font-weight:700;">Mechanical Keyboard</div>
        <div id="chPrice" style="font-size:13px;color:#475569;">৳3,200</div>
      </div>
      <button type="button" onclick="emitAdd()" style="padding:6px 12px;background:#dc2626;color:#ffffff;border:none;border-radius:8px;font-weight:700;cursor:pointer;">+ Add to Cart</button>
    </div>
  </div>
  <div id="ioLog" style="margin-top:10px;font-size:12px;color:#15803d;min-height:18px;"></div>
</div>
<script>
  const cart = [];
  function syncChild() {
    const n = document.getElementById('ioName').value || 'Untitled';
    const p = Number(document.getElementById('ioPrice').value) || 0;
    document.getElementById('chTitle').textContent = n;
    document.getElementById('chPrice').textContent = '৳' + p.toLocaleString('en-US');
  }
  function emitAdd() {
    const n = document.getElementById('ioName').value || 'Untitled';
    cart.push(n);
    document.getElementById('ioCount').textContent = cart.length;
    document.getElementById('ioLog').textContent = 'Emitted (addToCart): "' + n + '" -> Parent cart updated!';
  }
  syncChild();
</script>
\`\`\`

[[important]]
**Why prefer \`input()\` over \`@Input()\`?** Because it is a read-only Signal: you can compose it directly inside \`computed()\` and \`effect()\`, avoid repetitive \`ngOnChanges\` logic, and guarantee required values at compile time with \`input.required<T>()\`.
[[/important]]

[[note]]
\`output()\` is not a signal—it returns a lightweight \`OutputEmitterRef\`. Call \`this.addToCart.emit(value)\` to notify the parent component.
[[/note]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো চাইল্ড কম্পোনেন্টের ইনপুট বাধ্যতামূলক (required) করতে আধুনিক Angular-এ কোনটি লিখবে?',
        questionEn: 'How do you declare a mandatory signal input in modern Angular?',
        explanationBn: '`input.required<T>()` দিলে প্যারেন্ট টেমপ্লেটে প্রপার্টিটি পাস করতে ভুলে গেলে TypeScript কম্পাইল-টাইমেই এরর দেয়।',
        explanationEn: '`input.required<T>()` enforces passing the binding at compile time.',
        options: [
          { textBn: 'name = input.required<string>()', textEn: 'name = input.required<string>()', isCorrect: true },
          { textBn: 'name = output.required<string>()', textEn: 'name = output.required<string>()', isCorrect: false },
          { textBn: 'name = signal.required<string>()', textEn: 'name = signal.required<string>()', isCorrect: false },
          { textBn: 'name = computed<string>()', textEn: 'name = computed<string>()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'চাইল্ড কম্পোনেন্ট থেকে প্যারেন্টে ইভেন্ট ডেটা পাঠাতে `output()`-এর কোন মেথড কল করা হয়?',
        questionEn: 'Which method on an `output()` sends an event payload back to the parent component?',
        explanationBn: '`this.saved.emit(data)` কল করলে প্যারেন্টের `(saved)="onSaved($event)"` হ্যান্ডলারটি রান করে।',
        explanationEn: 'Call `.emit(payload)` on the `output()` reference to trigger the parent event binding.',
        options: [
          { textBn: '.emit(payload)', textEn: '.emit(payload)', isCorrect: true },
          { textBn: '.set(payload)', textEn: '.set(payload)', isCorrect: false },
          { textBn: '.dispatch(payload)', textEn: '.dispatch(payload)', isCorrect: false },
          { textBn: '.push(payload)', textEn: '.push(payload)', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'two-way-model',
    groupKey: 'angular-components',
    sortOrder: 9,
    titleBn: 'Two-Way Binding ([(ngModel)] ও model())',
    titleEn: 'Two-Way Binding ([(ngModel)] & model())',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**Banana-in-a-box \`[()]\`**—Angular-এর মজার এই সিনট্যাক্সের মানে হলো একসাথে Property Binding (\`[]\`) আর Event Binding (\`()\`)! অর্থাৎ ডেটা বদলালে UI আপডেট হবে, আবার UI-তে কিছু টাইপ বা ক্লিক করলে সাথে সাথেই ডেটা আপডেট হবে।

আধুনিক Angular 19+-এ Two-Way Binding দুই জায়গায় সবচেয়ে বেশি ব্যবহৃত হয়:
1. নেটিভ ফর্ম ইনপুটে **\`[(ngModel)]\`** (\`FormsModule\` ইম্পোর্ট করে)।
2. নিজস্ব কাস্টম কম্পোনেন্টে **\`model()\`** Signal দিয়ে (যেমন \`<app-toggle [(checked)]="isDark" />\`)।

## উদাহরণ ১: নেটিভ ইনপুটে \`[(ngModel)]\`

\`\`\`ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-box',
  imports: [FormsModule],
  template: \`
    <input [(ngModel)]="query" placeholder="সার্চ করো..." />
    <p>খুঁজছো: {{ query() }}</p>
  \`
})
export class SearchBoxComponent {
  query = signal('');
}
\`\`\`

## উদাহরণ ২: কাস্টম কম্পোনেন্টে \`model()\` Signal

আগে কাস্টম টু-ওয়ে বাইন্ডিং বানাতে আলাদা \`@Input() value\` এবং \`@Output() valueChange\` লিখতে হতো। এখন শুধু একটি লাইনেই \`model()\`!

\`\`\`ts
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-rating-stepper',
  template: \`
    <button (click)="dec()">−</button>
    <strong>{{ value() }} / 5</strong>
    <button (click)="inc()">+</button>
  \`
})
export class RatingStepperComponent {
  // একই সাথে input এবং output উভয় হিসেবেই কাজ করে!
  value = model(3);

  dec() { this.value.update(v => Math.max(1, v - 1)); }
  inc() { this.value.update(v => Math.min(5, v + 1)); }
}
\`\`\`

Parent-এ ব্যবহার:

\`\`\`html
<app-rating-stepper [(value)]="courseRating" />
<p>নির্বাচিত রেটিং: {{ courseRating() }} ⭐</p>
\`\`\`

## TryIt: লাইভ \`[(ngModel)]\` ও \`model()\` সিমুলেটর

উপরের নেটিভ ইনপুট বা নিচের কাস্টম স্টেপার বদলে দেখো কীভাবে Parent ও Child উভয় জায়গার স্টেট সাথে সাথে সিঙ্ক থাকে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Banana-in-a-Box [()] Sync</h3>
  <div style="margin-bottom:12px;">
    <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">[(ngModel)] Search Input:</label>
    <input id="twQuery" type="text" value="Angular Signals" oninput="syncQuery(this.value)" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <div style="font-size:13px;margin-top:4px;">query(): <strong id="twQueryOut" style="color:#0284c7;">Angular Signals</strong></div>
  </div>
  <div style="padding:10px;background:#ffffff;border:2px dashed #16a34a;border-radius:10px;margin-bottom:10px;">
    <div style="font-size:11px;color:#15803d;font-weight:700;margin-bottom:6px;">Child: &lt;app-rating-stepper [(value)]="rating"&gt;</div>
    <button type="button" onclick="stepRating(-1)" style="padding:4px 12px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-weight:700;cursor:pointer;">−</button>
    <strong id="twChildVal" style="margin:0 12px;font-size:15px;">3 / 5</strong>
    <button type="button" onclick="stepRating(1)" style="padding:4px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">+</button>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
    <span>Parent rating(): <strong id="twParentVal">3 ⭐</strong></span>
    <button type="button" onclick="setRating(5)" style="padding:4px 10px;background:#0f172a;color:#e2e8f0;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Parent → Set 5</button>
  </div>
</div>
<script>
  let rating = 3;
  function syncQuery(v) {
    document.getElementById('twQueryOut').textContent = v || '(empty)';
  }
  function renderRating() {
    document.getElementById('twChildVal').textContent = rating + ' / 5';
    document.getElementById('twParentVal').textContent = rating + ' ⭐';
  }
  function stepRating(d) {
    rating = Math.min(5, Math.max(1, rating + d));
    renderRating();
  }
  function setRating(v) {
    rating = v;
    renderRating();
  }
  renderRating();
</script>
\`\`\`

[[tip]]
মনে রাখার সহজ কৌশল: **\`[()]\` = Banana in a box!** থার্ড ব্র্যাকেট \`[]\` হলো বাক্স (ইনপুট), আর ফার্স্ট ব্র্যাকেট \`()\` হলো কলা (আউটপুট)।
[[/tip]]

[[warn]]
\`[(ngModel)]\` ব্যবহার করতে হলে অবশ্যই কম্পোনেন্টের \`imports\` অ্যারেতে \`FormsModule\` যোগ করতে হবে—নাহলে Angular টেমপ্লেট কম্পাইল এরর দেবে।
[[/warn]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Angular’s playful **banana-in-a-box \`[()]\`** syntax combines property binding (\`[]\`) and event binding (\`()\`) into one concise expression: when data changes, the UI updates; when the user edits the UI, the data updates right back.

In modern Angular 19+, two-way binding shines in two places:
1. Native form controls via **\`[(ngModel)]\`** (with \`FormsModule\`).
2. Custom components via the **\`model()\`** signal (e.g., \`<app-rating-stepper [(value)]="score" />\`).

## Example 1: \`[(ngModel)]\` with a Signal

\`\`\`ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-box',
  imports: [FormsModule],
  template: \`
    <input [(ngModel)]="query" placeholder="Search..." />
    <p>Searching for: {{ query() }}</p>
  \`
})
export class SearchBoxComponent {
  query = signal('');
}
\`\`\`

## Example 2: Custom Two-Way Binding with \`model()\`

Instead of pairing \`@Input() value\` with \`@Output() valueChange\`, a single \`model()\` signal handles both directions automatically:

\`\`\`ts
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-rating-stepper',
  template: \`
    <button (click)="dec()">−</button>
    <strong>{{ value() }} / 5</strong>
    <button (click)="inc()">+</button>
  \`
})
export class RatingStepperComponent {
  // Writable signal exposed as both input [value] and output (valueChange)
  value = model(3);

  dec() { this.value.update(v => Math.max(1, v - 1)); }
  inc() { this.value.update(v => Math.min(5, v + 1)); }
}
\`\`\`

Consuming it in a parent component:

\`\`\`html
<app-rating-stepper [(value)]="courseRating" />
<p>Selected rating: {{ courseRating() }} ⭐</p>
\`\`\`

## TryIt: Live \`[(ngModel)]\` & \`model()\` Simulator

Type in the input, step the child widget, or reset from the parent to see bidirectional sync in action:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Banana-in-a-Box [()] Sync</h3>
  <div style="margin-bottom:12px;">
    <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">[(ngModel)] Search Input:</label>
    <input id="twQuery" type="text" value="Angular Signals" oninput="syncQuery(this.value)" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <div style="font-size:13px;margin-top:4px;">query(): <strong id="twQueryOut" style="color:#0284c7;">Angular Signals</strong></div>
  </div>
  <div style="padding:10px;background:#ffffff;border:2px dashed #16a34a;border-radius:10px;margin-bottom:10px;">
    <div style="font-size:11px;color:#15803d;font-weight:700;margin-bottom:6px;">Child: &lt;app-rating-stepper [(value)]="rating"&gt;</div>
    <button type="button" onclick="stepRating(-1)" style="padding:4px 12px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-weight:700;cursor:pointer;">−</button>
    <strong id="twChildVal" style="margin:0 12px;font-size:15px;">3 / 5</strong>
    <button type="button" onclick="stepRating(1)" style="padding:4px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">+</button>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
    <span>Parent rating(): <strong id="twParentVal">3 ⭐</strong></span>
    <button type="button" onclick="setRating(5)" style="padding:4px 10px;background:#0f172a;color:#e2e8f0;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Parent → Set 5</button>
  </div>
</div>
<script>
  let rating = 3;
  function syncQuery(v) {
    document.getElementById('twQueryOut').textContent = v || '(empty)';
  }
  function renderRating() {
    document.getElementById('twChildVal').textContent = rating + ' / 5';
    document.getElementById('twParentVal').textContent = rating + ' ⭐';
  }
  function stepRating(d) {
    rating = Math.min(5, Math.max(1, rating + d));
    renderRating();
  }
  function setRating(v) {
    rating = v;
    renderRating();
  }
  renderRating();
</script>
\`\`\`

[[tip]]
Remember **banana in a box** \`[()]\`: the box \`[]\` sends data in, and the banana \`()\` emits updates back out.
[[/tip]]

[[warn]]
Forgetting to add \`FormsModule\` to a standalone component’s \`imports\` array causes a template error whenever you write \`[(ngModel)]\`.
[[/warn]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কাস্টম কম্পোনেন্টে `[(value)]` টু-ওয়ে বাইন্ডিং তৈরি করতে আধুনিক Angular 19+-এর সেরা API কোনটি?',
        questionEn: 'Which API creates a writable signal that powers custom `[(value)]` two-way binding?',
        explanationBn: '`model()` একই সাথে `[value]` ইনপুট এবং `(valueChange)` আউটপুট তৈরি করে দেয়।',
        explanationEn: '`model()` creates a writable signal exposed as both an input and matching `*Change` output.',
        options: [
          { textBn: 'model()', textEn: 'model()', isCorrect: true },
          { textBn: 'input()', textEn: 'input()', isCorrect: false },
          { textBn: 'computed()', textEn: 'computed()', isCorrect: false },
          { textBn: 'effect()', textEn: 'effect()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'স্ট্যান্ডঅ্যালোন কম্পোনেন্টে `[(ngModel)]` ব্যবহারের জন্য কোন মডিউলটি ইম্পোর্ট করতে হয়?',
        questionEn: 'Which module must be imported in a standalone component to use `[(ngModel)]`?',
        explanationBn: '`FormsModule` (`@angular/forms` থেকে) ইম্পোর্ট না করলে `ngModel` ডিরেক্টিভ পাওয়া যায় না।',
        explanationEn: '`FormsModule` from `@angular/forms` provides the `ngModel` directive.',
        options: [
          { textBn: 'FormsModule', textEn: 'FormsModule', isCorrect: true },
          { textBn: 'RouterModule', textEn: 'RouterModule', isCorrect: false },
          { textBn: 'CommonModule', textEn: 'CommonModule', isCorrect: false },
          { textBn: 'HttpClientModule', textEn: 'HttpClientModule', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'lifecycle-viewchild',
    groupKey: 'angular-components',
    sortOrder: 10,
    titleBn: 'Lifecycle Hooks ও viewChild() Queries',
    titleEn: 'Lifecycle Hooks & viewChild() Queries',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রতিটি Angular কম্পোনেন্টের একটি জীবনচক্র (Lifecycle) থাকে: তৈরি হওয়া, স্ক্রিনে রেন্ডার হওয়া, ইনপুট বদলানো এবং শেষে DOM থেকে মুছে যাওয়া। ঠিক কোন মুহূর্তে API কল করবে, ইনপুট ফোকাস করবে, বা টাইমার পরিষ্কার করবে—তা নিয়ন্ত্রণ করা হয় **Lifecycle Hooks** ও **\`viewChild()\`** দিয়ে!

## আধুনিক Angular Lifecycle ক্রম

| Hook / API | কখন চলে | সাধারণ ব্যবহার |
|---|---|---|
| \`constructor()\` | ক্লাস তৈরি হলে (ইনপুট তখনো আসেনি) | \`inject()\`, \`effect()\`, \`DestroyRef\` সেটআপ |
| \`ngOnInit()\` | প্রথমবার ইনপুট সেট হওয়ার পর | প্রাথমিক ডেটা লোড বা সেটআপ |
| \`afterNextRender()\` | ব্রাউজারে DOM রেন্ডারের ঠিক পর (SSR-সেফ!) | চার্ট লাইব্রেরি, স্ক্রল/ফোকাস মাপজোখ |
| \`DestroyRef.onDestroy()\` | কম্পোনেন্ট মুছে যাওয়ার ঠিক আগে | টাইমার, লিসেনার বা কানেকশন ক্লিনআপ |

## বাস্তব উদাহরণ: \`viewChild()\` + \`afterNextRender()\` + \`DestroyRef\`

\`\`\`ts
import {
  Component,
  ElementRef,
  afterNextRender,
  inject,
  DestroyRef,
  viewChild
} from '@angular/core';

@Component({
  selector: 'app-otp-box',
  template: \`
    <input #codeInput type="text" placeholder="OTP লিখো" />
    <button (click)="focusBox()">ফোকাস করো</button>
  \`
})
export class OtpBoxComponent {
  // টেমপ্লেট রেফারেন্স #codeInput-এ Signal Query দিয়ে নিরাপদ এক্সেস
  codeInput = viewChild.required<ElementRef<HTMLInputElement>>('codeInput');
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.codeInput().nativeElement.focus();
    });

    const timer = setInterval(() => console.log('tick'), 1000);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  focusBox() {
    this.codeInput().nativeElement.focus();
  }
}
\`\`\`

## TryIt: লাইভ Lifecycle টাইমলাইন ও \`viewChild()\` সিমুলেটর

কম্পোনেন্ট **Mount / Unmount** করে দেখো কোন হুক কখন চলে এবং **Focus Input** বাটনে ক্লিক করে \`viewChild()\` রেফারেন্স ব্যবহার করো:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="toggleMount()" id="lcMountBtn" style="padding:6px 11px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Unmount Component</button>
    <button type="button" onclick="focusTarget()" style="padding:6px 11px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">viewChild().focus()</button>
    <button type="button" onclick="clearLc()" style="padding:6px 11px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-weight:600;cursor:pointer;">Clear Log</button>
  </div>
  <div id="lcHost" style="padding:10px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:10px;">
    <input id="lcInput" type="text" placeholder="#codeInput reference..." style="width:100%;box-sizing:border-box;padding:6px 9px;background:#f8fafc;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <pre id="lcLog" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;max-height:110px;overflow:auto;"></pre>
</div>
<script>
  let mounted = true;
  const lcLogs = [];
  function logLc(msg) {
    lcLogs.unshift(new Date().toLocaleTimeString() + '  ' + msg);
    document.getElementById('lcLog').textContent = lcLogs.slice(0, 6).join('\\n');
  }
  function bootLogs() {
    logLc('constructor() -> DI & DestroyRef ready');
    logLc('ngOnInit() -> inputs resolved');
    logLc('afterNextRender() -> DOM #codeInput ready');
  }
  function toggleMount() {
    const host = document.getElementById('lcHost');
    const btn = document.getElementById('lcMountBtn');
    if (mounted) {
      mounted = false;
      host.style.display = 'none';
      btn.textContent = 'Mount Component';
      btn.style.background = '#16a34a';
      logLc('DestroyRef.onDestroy() -> cleared timers & listeners');
    } else {
      mounted = true;
      host.style.display = 'block';
      btn.textContent = 'Unmount Component';
      btn.style.background = '#dc2626';
      bootLogs();
    }
  }
  function focusTarget() {
    if (!mounted) { logLc('viewChild() is undefined (unmounted)'); return; }
    document.getElementById('lcInput').focus();
    logLc('viewChild() -> focused #codeInput');
  }
  function clearLc() {
    lcLogs.length = 0;
    document.getElementById('lcLog').textContent = '';
  }
  bootLogs();
</script>
\`\`\`

[[important]]
Server-Side Rendering (SSR) ব্যবহার করলে \`constructor\` বা \`ngOnInit\`-এ সরাসরি \`window\` বা \`document\` স্পর্শ করো না! ব্রাউজার-নির্ভর DOM কাজের জন্য সবসময় **\`afterNextRender()\`** ব্যবহার করো।
[[/important]]

[[tip]]
একাধিক এলিমেন্ট একসাথে ধরতে হলে \`viewChildren()\` সিগন্যাল কোয়েরি ব্যবহার করো—এটি স্বয়ংক্রিয়ভাবে একটি রিঅ্যাক্টিভ অ্যারে রিটার্ন করে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Every Angular component moves through a predictable lifecycle: creation, initialization, browser rendering, updates, and destruction. Pairing modern **lifecycle hooks** with signal-based **\`viewChild()\`** queries lets you run setup, DOM access, and cleanup at exactly the right moment.

## Key Lifecycle Hooks & APIs

| Hook / API | When It Runs | Common Use |
|---|---|---|
| \`constructor()\` | Instance created (inputs not ready yet) | \`inject()\`, \`effect()\`, \`DestroyRef\` setup |
| \`ngOnInit()\` | After initial inputs are resolved | Initial state setup & triggers |
| \`afterNextRender()\` | Once after the browser renders DOM (SSR-safe) | Focus, DOM measurements, chart init |
| \`DestroyRef.onDestroy()\` | Right before the component is destroyed | Clearing intervals, listeners, sockets |

## Modern Example: \`viewChild()\`, \`afterNextRender()\` & \`DestroyRef\`

\`\`\`ts
import {
  Component,
  ElementRef,
  afterNextRender,
  inject,
  DestroyRef,
  viewChild
} from '@angular/core';

@Component({
  selector: 'app-otp-box',
  template: \`
    <input #codeInput type="text" placeholder="Enter OTP" />
    <button (click)="focusBox()">Focus Input</button>
  \`
})
export class OtpBoxComponent {
  codeInput = viewChild.required<ElementRef<HTMLInputElement>>('codeInput');
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.codeInput().nativeElement.focus();
    });

    const timer = setInterval(() => console.log('tick'), 1000);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }

  focusBox() {
    this.codeInput().nativeElement.focus();
  }
}
\`\`\`

## TryIt: Live Lifecycle Timeline & \`viewChild()\` Simulator

Mount and unmount the component to observe the exact hook order, and click **viewChild().focus()** to jump directly into the referenced input:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="toggleMount()" id="lcMountBtn" style="padding:6px 11px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Unmount Component</button>
    <button type="button" onclick="focusTarget()" style="padding:6px 11px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">viewChild().focus()</button>
    <button type="button" onclick="clearLc()" style="padding:6px 11px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;font-weight:600;cursor:pointer;">Clear Log</button>
  </div>
  <div id="lcHost" style="padding:10px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:10px;">
    <input id="lcInput" type="text" placeholder="#codeInput reference..." style="width:100%;box-sizing:border-box;padding:6px 9px;background:#f8fafc;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <pre id="lcLog" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;max-height:110px;overflow:auto;"></pre>
</div>
<script>
  let mounted = true;
  const lcLogs = [];
  function logLc(msg) {
    lcLogs.unshift(new Date().toLocaleTimeString() + '  ' + msg);
    document.getElementById('lcLog').textContent = lcLogs.slice(0, 6).join('\\n');
  }
  function bootLogs() {
    logLc('constructor() -> DI & DestroyRef ready');
    logLc('ngOnInit() -> inputs resolved');
    logLc('afterNextRender() -> DOM #codeInput ready');
  }
  function toggleMount() {
    const host = document.getElementById('lcHost');
    const btn = document.getElementById('lcMountBtn');
    if (mounted) {
      mounted = false;
      host.style.display = 'none';
      btn.textContent = 'Mount Component';
      btn.style.background = '#16a34a';
      logLc('DestroyRef.onDestroy() -> cleared timers & listeners');
    } else {
      mounted = true;
      host.style.display = 'block';
      btn.textContent = 'Unmount Component';
      btn.style.background = '#dc2626';
      bootLogs();
    }
  }
  function focusTarget() {
    if (!mounted) { logLc('viewChild() is undefined (unmounted)'); return; }
    document.getElementById('lcInput').focus();
    logLc('viewChild() -> focused #codeInput');
  }
  function clearLc() {
    lcLogs.length = 0;
    document.getElementById('lcLog').textContent = '';
  }
  bootLogs();
</script>
\`\`\`

[[important]]
In SSR-enabled Angular apps, never read \`window\` or \`document\` inside \`constructor()\` or \`ngOnInit()\`. Wrap browser-only DOM code inside **\`afterNextRender()\`**.
[[/important]]

[[tip]]
Need a list of matching elements or child components? Use \`viewChildren()\`—it returns a reactive signal containing a readonly array.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'SSR-সেফভাবে ব্রাউজার DOM রেন্ডার হওয়ার ঠিক পরে ফোকাস বা মাপজোখের কোড চালাতে কোন API সেরা?',
        questionEn: 'Which SSR-safe API runs browser-only DOM logic right after the first render?',
        explanationBn: '`afterNextRender()` শুধুমাত্র ব্রাউজারে DOM রেন্ডার হওয়ার পর চলে, তাই SSR সার্ভারে ক্র্যাশ করে না।',
        explanationEn: '`afterNextRender()` executes strictly in the browser after rendering completes, making it safe for SSR.',
        options: [
          { textBn: 'afterNextRender()', textEn: 'afterNextRender()', isCorrect: true },
          { textBn: 'constructor()', textEn: 'constructor()', isCorrect: false },
          { textBn: 'ngOnDestroy()', textEn: 'ngOnDestroy()', isCorrect: false },
          { textBn: 'provideRouter()', textEn: 'provideRouter()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'আধুনিক Angular-এ কম্পোনেন্টের টাইমার বা ইভেন্ট লিসেনার ক্লিনআপ করার পরিষ্কার উপায় কোনটি?',
        questionEn: 'What is the modern, composable way to register cleanup callbacks when a component is destroyed?',
        explanationBn: '`inject(DestroyRef).onDestroy(() => ...)` দিয়ে যেকোনো ফাংশন বা হেল্পারের ভেতর থেকেই ক্লিনআপ রেজিস্টার করা যায়।',
        explanationEn: '`inject(DestroyRef).onDestroy()` lets components and reusable helpers clean up resources automatically.',
        options: [
          { textBn: 'inject(DestroyRef).onDestroy()', textEn: 'inject(DestroyRef).onDestroy()', isCorrect: true },
          { textBn: 'window.close()', textEn: 'window.close()', isCorrect: false },
          { textBn: 'viewChild.destroy()', textEn: 'viewChild.destroy()', isCorrect: false },
          { textBn: 'signal.clear()', textEn: 'signal.clear()', isCorrect: false },
        ],
      },
    ],
  },
]
