import type { AngularChapterDef } from './types'

export const ANGULAR_BATCH_04: AngularChapterDef[] = [
  {
    slug: 'services-di',
    groupKey: 'angular-architecture',
    sortOrder: 16,
    titleBn: 'Services ও Dependency Injection (inject())',
    titleEn: 'Services & Dependency Injection (inject())',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটি বড় অফিসে প্রতিটি ডিপার্টমেন্টের আলাদা আলাদা প্রিন্টার না রেখে মাঝখানে একটি শেয়ার্ড স্মার্ট প্রিন্টার রুম রাখা হলো—যে ডিপার্টমেন্টেরই দরকার, সে শুধু কল করে ব্যবহার করে! Angular-এ ঠিক এইভাবে ডেটা ফেচিং, অথেনটিকেশন বা শেয়ার্ড কার্ট স্টেটকে একাধিক কম্পোনেন্টে ভাগ করে নেওয়ার জন্য ব্যবহার করা হয় **Services** ও **Dependency Injection (\`inject()\`)**।

## আধুনিক Signal-ভিত্তিক Singleton Service

\`providedIn: 'root'\` দিলে Angular পুরো অ্যাপে ওই সার্ভিসের **একটাই ইনস্ট্যান্স (singleton)** তৈরি করে এবং অব্যবহৃত হলে tree-shake করে বাদ দিয়ে দেয়:

\`\`\`ts
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<string[]>([]);

  // বাইরে থেকে কেউ সরাসরি mutate করতে পারবে না
  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);

  addItem(name: string) {
    this._items.update(list => [...list, name]);
  }

  clear() {
    this._items.set([]);
  }
}
\`\`\`

## আধুনিক \`inject()\` দিয়ে কম্পোনেন্টে ব্যবহার

পুরোনো লম্বা \`constructor(private cart: CartService)\`-এর বদলে আধুনিক Angular 19+-এ সরাসরি ফিল্ডে **\`inject()\`** লেখা হয়:

\`\`\`ts
import { Component, inject } from '@angular/core';
import { CartService } from './cart.service';

@Component({
  selector: 'app-navbar',
  template: \`<span>কার্টে আছে: {{ cart.count() }} টি</span>\`
})
export class NavbarComponent {
  protected readonly cart = inject(CartService);
}
\`\`\`

## \`InjectionToken\` দিয়ে অ্যাপ কনফিগ পাস করা

ক্লাসের বদলে সাধারণ অবজেক্ট বা API URL ইনজেক্ট করতে \`InjectionToken\` ব্যবহার করো:

\`\`\`ts
import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken<string>('API_URL');
// app.config.ts -> { provide: API_URL, useValue: 'https://api.devschool.local' }
\`\`\`

## TryIt: শেয়ার্ড Singleton Service সিমুলেটর

নিচের দুটি আলাদা (sibling) কম্পোনেন্ট একই \`CartService\` ইনস্ট্যান্স শেয়ার করছে—একটিতে যোগ বা ক্লিয়ার করলে অন্যটি সাথে সাথে আপডেট হয়!

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Singleton CartService via inject()</h3>
  <div style="display:grid;gap:10px;grid-template-columns:1fr 1fr;margin-bottom:10px;">
    <div style="padding:10px;background:#ffffff;border:1px solid #0284c7;border-radius:8px;">
      <div style="font-size:11px;font-weight:700;color:#0284c7;margin-bottom:6px;">Component A: ProductPage</div>
      <button type="button" onclick="addSrv('Angular Book')" style="width:100%;padding:5px 8px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;margin-bottom:5px;font-size:12px;">+ Angular Book</button>
      <button type="button" onclick="addSrv('Signals Guide')" style="width:100%;padding:5px 8px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">+ Signals Guide</button>
    </div>
    <div style="padding:10px;background:#ffffff;border:1px solid #16a34a;border-radius:8px;">
      <div style="font-size:11px;font-weight:700;color:#15803d;margin-bottom:6px;">Component B: NavbarBadge</div>
      <div style="font-size:14px;margin-bottom:6px;">cart.count(): <strong id="srvCnt" style="color:#15803d;">0</strong></div>
      <button type="button" onclick="clrSrv()" style="width:100%;padding:5px 8px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;font-size:12px;">cart.clear()</button>
    </div>
  </div>
  <pre id="srvList" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;">items(): []</pre>
</div>
<script>
  const cartStore = [];
  function renderSrv() {
    document.getElementById('srvCnt').textContent = cartStore.length;
    document.getElementById('srvList').textContent = 'items(): ' + JSON.stringify(cartStore);
  }
  function addSrv(item) { cartStore.push(item); renderSrv(); }
  function clrSrv() { cartStore.length = 0; renderSrv(); }
</script>
\`\`\`

[[important]]
কোনো কম্পোনেন্টের নিজস্ব \`@Component({ providers: [MyService] })\`-এ সার্ভিসটি দিলে সেটি গ্লোবাল singleton না হয়ে ওই কম্পোনেন্ট (ও তার চাইল্ড)-এর জন্য আলাদা একটি লোকাল ইনস্ট্যান্স তৈরি করবে!
[[/important]]

[[tip]]
\`inject()\` শুধুমাত্র **injection context**-এ (ক্লাস ফিল্ড ইনিশিয়ালাইজার, \`constructor()\`, বা \`runInInjectionContext\`) কল করা যায়—ইভেন্ট হ্যান্ডলারের ভেতরে কল করা যাবে না।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Think of a shared utility room in an office: instead of every desk owning its own printer, teams request the shared service whenever needed. In Angular, **Services** and **Dependency Injection (\`inject()\`)** centralize API calls, auth state, and shared business logic cleanly outside your UI components.

## Modern Signal-Backed Singleton Service

Providing a service in \`'root'\` registers a single app-wide instance that stays tree-shakeable if unused:

\`\`\`ts
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<string[]>([]);

  // Expose read-only view so components mutate only through explicit methods
  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);

  addItem(name: string) {
    this._items.update(list => [...list, name]);
  }

  clear() {
    this._items.set([]);
  }
}
\`\`\`

## Consuming Services with \`inject()\`

Modern Angular favors the concise \`inject()\` function over verbose constructor parameter lists:

\`\`\`ts
import { Component, inject } from '@angular/core';
import { CartService } from './cart.service';

@Component({
  selector: 'app-navbar',
  template: \`<span>In cart: {{ cart.count() }}</span>\`
})
export class NavbarComponent {
  protected readonly cart = inject(CartService);
}
\`\`\`

## Providing Configuration with \`InjectionToken\`

To inject non-class values such as API base URLs or feature flags, define a typed \`InjectionToken\`:

\`\`\`ts
import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken<string>('API_URL');
// app.config.ts -> { provide: API_URL, useValue: 'https://api.devschool.local' }
\`\`\`

## TryIt: Shared Singleton Service Simulator

Both sibling panels read from the exact same \`CartService\` instance—adding items in **Component A** immediately updates the badge in **Component B**:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Singleton CartService via inject()</h3>
  <div style="display:grid;gap:10px;grid-template-columns:1fr 1fr;margin-bottom:10px;">
    <div style="padding:10px;background:#ffffff;border:1px solid #0284c7;border-radius:8px;">
      <div style="font-size:11px;font-weight:700;color:#0284c7;margin-bottom:6px;">Component A: ProductPage</div>
      <button type="button" onclick="addSrv('Angular Book')" style="width:100%;padding:5px 8px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;margin-bottom:5px;font-size:12px;">+ Angular Book</button>
      <button type="button" onclick="addSrv('Signals Guide')" style="width:100%;padding:5px 8px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">+ Signals Guide</button>
    </div>
    <div style="padding:10px;background:#ffffff;border:1px solid #16a34a;border-radius:8px;">
      <div style="font-size:11px;font-weight:700;color:#15803d;margin-bottom:6px;">Component B: NavbarBadge</div>
      <div style="font-size:14px;margin-bottom:6px;">cart.count(): <strong id="srvCnt" style="color:#15803d;">0</strong></div>
      <button type="button" onclick="clrSrv()" style="width:100%;padding:5px 8px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;font-size:12px;">cart.clear()</button>
    </div>
  </div>
  <pre id="srvList" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;">items(): []</pre>
</div>
<script>
  const cartStore = [];
  function renderSrv() {
    document.getElementById('srvCnt').textContent = cartStore.length;
    document.getElementById('srvList').textContent = 'items(): ' + JSON.stringify(cartStore);
  }
  function addSrv(item) { cartStore.push(item); renderSrv(); }
  function clrSrv() { cartStore.length = 0; renderSrv(); }
</script>
\`\`\`

[[important]]
Listing a service inside a component’s \`providers: [MyService]\` array creates a **scoped instance** for that component subtree instead of sharing the root singleton.
[[/important]]

[[tip]]
Call \`inject()\` only inside an **injection context** (field initializers, constructors, or functional guards/interceptors)—never inside click handlers or async callbacks.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`@Injectable({ providedIn: "root" })` দিয়ে সার্ভিস তৈরি করলে কী সুবিধা পাওয়া যায়?',
        questionEn: 'What does `@Injectable({ providedIn: "root" })` give you in Angular?',
        explanationBn: 'এটি পুরো অ্যাপে একটি শেয়ার্ড singleton তৈরি করে এবং সার্ভিসটি কোথাও ব্যবহৃত না হলে tree-shake করে বান্ডেল সাইজ কমায়।',
        explanationEn: 'Angular provides one app-wide singleton instance and tree-shakes the service if unused.',
        options: [
          { textBn: 'অ্যাপ-ব্যাপী Singleton ইনস্ট্যান্স ও tree-shaking', textEn: 'An app-wide singleton with automatic tree-shaking', isCorrect: true },
          { textBn: 'প্রতিটি বাটন ক্লিকে নতুন ইনস্ট্যান্স তৈরি হয়', textEn: 'A fresh instance is created on every click', isCorrect: false },
          { textBn: 'সার্ভিসটি শুধুমাত্র CSS ফাইলে কাজ করে', textEn: 'The service becomes available only in CSS', isCorrect: false },
          { textBn: 'কোনো টাইপ চেকিং ছাড়াই চলে', textEn: 'It disables TypeScript checking', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কোনো ক্লাস ছাড়া একটি কনফিগ অবজেক্ট বা API URL ইনজেক্ট করতে Angular-এ কী ব্যবহার করবে?',
        questionEn: 'Which Angular utility lets you inject non-class values like an API base URL?',
        explanationBn: '`InjectionToken<T>` ব্যবহার করে স্ট্রিং, অবজেক্ট বা কনফিগারেশন টাইপ-সেফভাবে ইনজেক্ট করা যায়।',
        explanationEn: 'Create a typed `InjectionToken<T>` to provide and inject configuration values cleanly.',
        options: [
          { textBn: 'InjectionToken<T>', textEn: 'InjectionToken<T>', isCorrect: true },
          { textBn: 'ViewToken<T>', textEn: 'ViewToken<T>', isCorrect: false },
          { textBn: 'NgPipe<T>', textEn: 'NgPipe<T>', isCorrect: false },
          { textBn: 'RouterToken<T>', textEn: 'RouterToken<T>', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'rxjs-observables',
    groupKey: 'angular-architecture',
    sortOrder: 17,
    titleBn: 'RxJS Basics (Observable, map, switchMap)',
    titleEn: 'RxJS Basics (Observable, map, switchMap)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি **Promise** হলো এক গ্লাস জল—একবারেই আসে আর শেষ হয়ে যায়। কিন্তু একটি **Observable** হলো একটি পানির পাইপ (stream)—সময়ের সাথে সাথে একটার পর একটা মান (সার্চ কীস্ট্রোক, ওয়েবসকেট মেসেজ, মাউস ইভেন্ট, HTTP রেসপন্স) প্রবাহিত হতে থাকে, আর চাইলে মাঝপথে যেকোনো সময় পাইপটি বন্ধ (\`unsubscribe\`) করে দেওয়া যায়!

Angular-এ অ্যাসিঙ্ক্রোনাস ইভেন্ট ও API স্ট্রিম সামলানোর সুপারপাওয়ার হলো **RxJS**।

## সবচেয়ে দরকারি ৪টি RxJS অপারেটর

| অপারেটর | কাজ |
|---|---|
| \`map(fn)\` | স্ট্রিমের প্রতিটি মানকে নতুন রূপে রূপান্তর করে |
| \`filter(fn)\` | শর্ত পূরণ না করা মানগুলো বাদ দেয় |
| \`debounceTime(300)\` | ইউজার টাইপ থামানোর ৩০০ms পরই কেবল মান পাঠায় |
| \`switchMap(fn)\` | নতুন রিকোয়েস্ট এলে পুরোনো অসমাপ্ত রিকোয়েস্ট **বাতিল (cancel)** করে! |

## বাস্তব উদাহরণ: স্মার্ট সার্চ স্ট্রিম

\`\`\`ts
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule],
  template: \`<input [formControl]="query" placeholder="সার্চ করো..." />\`
})
export class SearchComponent {
  private searchService = inject(SearchService);
  query = new FormControl('', { nonNullable: true });

  constructor() {
    this.query.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter(text => text.trim().length >= 2),
      switchMap(text => this.searchService.find(text)),
      takeUntilDestroyed() // মেমোরি লিক রোধে অটো ক্লিনআপ!
    ).subscribe(results => console.log('Results:', results));
  }
}
\`\`\`

## TryIt: লাইভ \`debounceTime\` + \`switchMap\` সিমুলেটর

দ্রুত টাইপ করে দেখো কীভাবে প্রতি অক্ষরে API কল না হয়ে কেবল থামার **350ms পর** \`switchMap\` চালু হয় এবং পুরোনো অসমাপ্ত কল বাতিল করে!

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">RxJS Debounce + switchMap Pipeline</h3>
  <input id="rxIn" type="text" placeholder="Type quickly (e.g. angular)..." oninput="onRxType(this.value)" style="width:100%;box-sizing:border-box;padding:7px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:10px;" />
  <div style="font-size:12px;margin-bottom:6px;">
    Keystrokes: <strong id="rxKeys">0</strong> · API calls fired: <strong id="rxCalls" style="color:#0284c7;">0</strong> · Cancelled: <strong id="rxCan" style="color:#b91c1c;">0</strong>
  </div>
  <pre id="rxLog" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;max-height:110px;overflow:auto;">Waiting for input (min 2 chars)...</pre>
</div>
<script>
  let keys = 0, calls = 0, cancelled = 0, debTimer = null, reqId = 0, activeReq = 0;
  const rxLogs = [];
  function logRx(msg) {
    rxLogs.unshift(msg);
    document.getElementById('rxLog').textContent = rxLogs.slice(0, 5).join('\\n');
  }
  function onRxType(val) {
    keys += 1;
    document.getElementById('rxKeys').textContent = keys;
    clearTimeout(debTimer);
    debTimer = setTimeout(() => {
      const q = val.trim();
      if (q.length < 2) { logRx('[filter] skipped "' + q + '" (< 2 chars)'); return; }
      if (activeReq) { cancelled += 1; document.getElementById('rxCan').textContent = cancelled; logRx('[switchMap] cancelled req #' + activeReq); }
      const myReq = ++reqId;
      activeReq = myReq;
      calls += 1;
      document.getElementById('rxCalls').textContent = calls;
      logRx('[switchMap] GET /search?q=' + q + ' (req #' + myReq + ')');
      setTimeout(() => {
        if (activeReq === myReq) { activeReq = 0; logRx('[next] 200 OK for "' + q + '" (req #' + myReq + ')'); }
      }, 450);
    }, 350);
  }
</script>
\`\`\`

[[important]]
**মেমোরি লিক এড়াতে** হাতে-কলমে \`.subscribe()\` করলে সবসময় **\`takeUntilDestroyed()\`** পাইপ করো অথবা টেমপ্লেটে সরাসরি **\`async\` pipe** / **\`toSignal()\`** ব্যবহার করো!
[[/important]]

[[note]]
একটি Observable-এ কেউ \`.subscribe()\` না করা পর্যন্ত সেটি সাধারণত কাজ শুরু করে না—একে বলে **lazy (cold) Observable**।
[[/note]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `If a **Promise** delivers a single value once, an **Observable** represents a stream of zero, one, or many values over time—and can be cancelled cleanly before completion. **RxJS** gives Angular powerful operators to coordinate typing events, HTTP streams, and live updates.

## 4 Essential RxJS Operators

| Operator | Purpose |
|---|---|
| \`map(fn)\` | Transforms each emitted value |
| \`filter(fn)\` | Drops emissions that fail a predicate |
| \`debounceTime(300)\` | Waits 300ms after the last event before emitting |
| \`switchMap(fn)\` | Switches to a new inner observable, **cancelling** the previous one |

## Real-World Example: Type-Ahead Search Pipeline

\`\`\`ts
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { SearchService } from './search.service';

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule],
  template: \`<input [formControl]="query" placeholder="Search..." />\`
})
export class SearchComponent {
  private searchService = inject(SearchService);
  query = new FormControl('', { nonNullable: true });

  constructor() {
    this.query.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter(text => text.trim().length >= 2),
      switchMap(text => this.searchService.find(text)),
      takeUntilDestroyed() // auto-unsubscribe on destroy
    ).subscribe(results => console.log('Results:', results));
  }
}
\`\`\`

## TryIt: Live \`debounceTime\` + \`switchMap\` Simulator

Type rapidly below to observe how \`debounceTime(350)\` cuts redundant requests and \`switchMap\` cancels stale in-flight calls:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">RxJS Debounce + switchMap Pipeline</h3>
  <input id="rxIn" type="text" placeholder="Type quickly (e.g. angular)..." oninput="onRxType(this.value)" style="width:100%;box-sizing:border-box;padding:7px 10px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:10px;" />
  <div style="font-size:12px;margin-bottom:6px;">
    Keystrokes: <strong id="rxKeys">0</strong> · API calls fired: <strong id="rxCalls" style="color:#0284c7;">0</strong> · Cancelled: <strong id="rxCan" style="color:#b91c1c;">0</strong>
  </div>
  <pre id="rxLog" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;max-height:110px;overflow:auto;">Waiting for input (min 2 chars)...</pre>
</div>
<script>
  let keys = 0, calls = 0, cancelled = 0, debTimer = null, reqId = 0, activeReq = 0;
  const rxLogs = [];
  function logRx(msg) {
    rxLogs.unshift(msg);
    document.getElementById('rxLog').textContent = rxLogs.slice(0, 5).join('\\n');
  }
  function onRxType(val) {
    keys += 1;
    document.getElementById('rxKeys').textContent = keys;
    clearTimeout(debTimer);
    debTimer = setTimeout(() => {
      const q = val.trim();
      if (q.length < 2) { logRx('[filter] skipped "' + q + '" (< 2 chars)'); return; }
      if (activeReq) { cancelled += 1; document.getElementById('rxCan').textContent = cancelled; logRx('[switchMap] cancelled req #' + activeReq); }
      const myReq = ++reqId;
      activeReq = myReq;
      calls += 1;
      document.getElementById('rxCalls').textContent = calls;
      logRx('[switchMap] GET /search?q=' + q + ' (req #' + myReq + ')');
      setTimeout(() => {
        if (activeReq === myReq) { activeReq = 0; logRx('[next] 200 OK for "' + q + '" (req #' + myReq + ')'); }
      }, 450);
    }, 350);
  }
</script>
\`\`\`

[[important]]
Always prevent subscription leaks when calling \`.subscribe()\`: pipe **\`takeUntilDestroyed()\`** (from \`@angular/core/rxjs-interop\`) or let Angular manage the lifecycle via the \`async\` pipe / \`toSignal()\`.
[[/important]]

[[note]]
Most HTTP and custom observables are **lazy**: nothing runs until something calls \`.subscribe()\` (or binds via \`async\` / \`toSignal()\`).
[[/note]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সার্চ বক্সে নতুন অক্ষর টাইপ হলে আগের অসমাপ্ত API রিকোয়েস্ট স্বয়ংক্রিয়ভাবে বাতিল (cancel) করে কোন অপারেটর?',
        questionEn: 'Which RxJS operator automatically cancels the previous in-flight search request when a new value arrives?',
        explanationBn: '`switchMap` নতুন ইনার Observable-এ সুইচ করার সাথে সাথে পুরোনো সাবস্ক্রিপশন আনসাবস্ক্রাইব/ক্যান্সেল করে দেয়।',
        explanationEn: '`switchMap` cancels the previous inner observable whenever a new outer emission occurs.',
        options: [
          { textBn: 'switchMap', textEn: 'switchMap', isCorrect: true },
          { textBn: 'map', textEn: 'map', isCorrect: false },
          { textBn: 'tap', textEn: 'tap', isCorrect: false },
          { textBn: 'of', textEn: 'of', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'কম্পোনেন্ট ধ্বংস হওয়ার সময় RxJS সাবস্ক্রিপশন স্বয়ংক্রিয়ভাবে বন্ধ করতে আধুনিক Angular-এর সেরা অপারেটর কোনটি?',
        questionEn: 'Which Angular interop operator automatically unsubscribes when the owning component is destroyed?',
        explanationBn: '`takeUntilDestroyed()` (`@angular/core/rxjs-interop` থেকে) কম্পোনেন্টের `DestroyRef`-এর সাথে যুক্ত হয়ে মেমোরি লিক রোধ করে।',
        explanationEn: '`takeUntilDestroyed()` binds unsubscription to the host `DestroyRef` automatically.',
        options: [
          { textBn: 'takeUntilDestroyed()', textEn: 'takeUntilDestroyed()', isCorrect: true },
          { textBn: 'debounceTime()', textEn: 'debounceTime()', isCorrect: false },
          { textBn: 'distinctUntilChanged()', textEn: 'distinctUntilChanged()', isCorrect: false },
          { textBn: 'catchError()', textEn: 'catchError()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'http-client-api',
    groupKey: 'angular-architecture',
    sortOrder: 18,
    titleBn: 'HttpClient, API Fetching ও Error Handling',
    titleEn: 'HttpClient, API Fetching & Error Handling',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাস্তব যেকোনো ওয়েব অ্যাপেই ব্যাকএন্ড API থেকে ডেটা আনা (\`GET\`), নতুন ডেটা পাঠানো (\`POST\`), আপডেট (\`PATCH\`) বা ডিলিট (\`DELETE\`) করতে হয়। Angular-এর বিল্ট-ইন **\`HttpClient\`** সরাসরি TypeScript জেনেরিক টাইপ, কুয়েরি প্যারামস ও ইন্টারসেপ্টর সমর্থন করে!

## ১. \`app.config.ts\`-এ \`provideHttpClient(withFetch())\`

\`\`\`ts
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withFetch())]
};
\`\`\`

## ২. Typed Service ও নিরাপদ Error Handling

\`\`\`ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export interface Course {
  id: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class CourseApiService {
  private http = inject(HttpClient);
  private apiUrl = '/api/courses';

  getCourses(search = '') {
    const params = search ? new HttpParams().set('q', search) : undefined;
    return this.http.get<Course[]>(this.apiUrl, { params }).pipe(
      catchError(err => {
        console.error('API Error:', err.status);
        return throwError(() => new Error('কোর্স তালিকা লোড করা যায়নি।'));
      })
    );
  }

  createCourse(title: string) {
    return this.http.post<Course>(this.apiUrl, { title });
  }
}
\`\`\`

## TryIt: লাইভ \`HttpClient\` লোডিং ও Error সিমুলেটর

নিচের বাটনগুলোতে ক্লিক করে দেখো কীভাবে একটি বাস্তব কম্পোনেন্ট **loading**, **200 OK data**, ও **500 Error** স্টেটগুলো নিরাপদে সামলায় (অফলাইন সিমুলেশন):

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">HttpClient State Simulator</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="simHttp('ok')" style="padding:6px 11px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">GET /courses (200)</button>
    <button type="button" onclick="simHttp('err')" style="padding:6px 11px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Simulate 500 Error</button>
    <button type="button" onclick="simHttp('post')" style="padding:6px 11px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">POST New Course</button>
  </div>
  <div id="httpStatus" style="font-size:12px;font-weight:700;margin-bottom:6px;color:#475569;">State: idle</div>
  <pre id="httpOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;">Click a button to test HttpClient flow.</pre>
</div>
<script>
  const mockDb = [
    { id: 1, title: 'Angular Signals' },
    { id: 2, title: 'Reactive Forms' }
  ];
  function simHttp(mode) {
    const st = document.getElementById('httpStatus');
    const out = document.getElementById('httpOut');
    st.textContent = 'State: loading...';
    st.style.color = '#0284c7';
    out.textContent = 'Pending observable request...';
    setTimeout(() => {
      if (mode === 'err') {
        st.textContent = 'State: error (catchError triggered)';
        st.style.color = '#b91c1c';
        out.textContent = JSON.stringify({ status: 500, message: 'কোর্স তালিকা লোড করা যায়নি।' }, null, 2);
      } else if (mode === 'post') {
        const next = { id: mockDb.length + 1, title: 'Angular Router #' + (mockDb.length + 1) };
        mockDb.push(next);
        st.textContent = 'State: 201 Created';
        st.style.color = '#15803d';
        out.textContent = JSON.stringify(next, null, 2);
      } else {
        st.textContent = 'State: 200 OK (' + mockDb.length + ' items)';
        st.style.color = '#15803d';
        out.textContent = JSON.stringify(mockDb, null, 2);
      }
    }, 350);
  }
</script>
\`\`\`

[[note]]
\`withFetch()\` যোগ করলে Angular ব্রাউজার ও SSR দুই জায়গাতেই আধুনিক নেটিভ **Fetch API** ব্যবহার করে \`HttpClient\` চালায়।
[[/note]]

[[warn]]
\`this.http.post(...)\` কল করে যদি \`.subscribe()\` বা \`toSignal()\` না করো, তাহলে **কোনো নেটওয়ার্ক রিকোয়েস্টই যাবে না!** HTTP Observable হলো lazy।
[[/warn]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Almost every real application fetches (\`GET\`), creates (\`POST\`), updates (\`PATCH\`), and deletes (\`DELETE\`) records over HTTP. Angular’s built-in **\`HttpClient\`** gives you typed responses, immutable query helpers, RxJS composition, and clean interceptor integration.

## 1. Registering \`provideHttpClient(withFetch())\`

\`\`\`ts
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withFetch())]
};
\`\`\`

## 2. Typed API Service & Error Handling

\`\`\`ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export interface Course {
  id: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class CourseApiService {
  private http = inject(HttpClient);
  private apiUrl = '/api/courses';

  getCourses(search = '') {
    const params = search ? new HttpParams().set('q', search) : undefined;
    return this.http.get<Course[]>(this.apiUrl, { params }).pipe(
      catchError(err => {
        console.error('API Error:', err.status);
        return throwError(() => new Error('Unable to load courses.'));
      })
    );
  }

  createCourse(title: string) {
    return this.http.post<Course>(this.apiUrl, { title });
  }
}
\`\`\`

## TryIt: Live \`HttpClient\` Loading & Error Simulator

Test \`GET\`, \`POST\`, and simulated \`500\` error flows cleanly offline:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">HttpClient State Simulator</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="simHttp('ok')" style="padding:6px 11px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">GET /courses (200)</button>
    <button type="button" onclick="simHttp('err')" style="padding:6px 11px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">Simulate 500 Error</button>
    <button type="button" onclick="simHttp('post')" style="padding:6px 11px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">POST New Course</button>
  </div>
  <div id="httpStatus" style="font-size:12px;font-weight:700;margin-bottom:6px;color:#475569;">State: idle</div>
  <pre id="httpOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;">Click a button to test HttpClient flow.</pre>
</div>
<script>
  const mockDb = [
    { id: 1, title: 'Angular Signals' },
    { id: 2, title: 'Reactive Forms' }
  ];
  function simHttp(mode) {
    const st = document.getElementById('httpStatus');
    const out = document.getElementById('httpOut');
    st.textContent = 'State: loading...';
    st.style.color = '#0284c7';
    out.textContent = 'Pending observable request...';
    setTimeout(() => {
      if (mode === 'err') {
        st.textContent = 'State: error (catchError triggered)';
        st.style.color = '#b91c1c';
        out.textContent = JSON.stringify({ status: 500, message: 'Unable to load courses.' }, null, 2);
      } else if (mode === 'post') {
        const next = { id: mockDb.length + 1, title: 'Angular Router #' + (mockDb.length + 1) };
        mockDb.push(next);
        st.textContent = 'State: 201 Created';
        st.style.color = '#15803d';
        out.textContent = JSON.stringify(next, null, 2);
      } else {
        st.textContent = 'State: 200 OK (' + mockDb.length + ' items)';
        st.style.color = '#15803d';
        out.textContent = JSON.stringify(mockDb, null, 2);
      }
    }, 350);
  }
</script>
\`\`\`

[[note]]
Adding \`withFetch()\` enables the modern native **Fetch API** backend for both browser apps and SSR hydration.
[[/note]]

[[warn]]
Calling \`this.http.post(...)\` without subscribing (or converting via \`toSignal()\`) fires **no HTTP request at all**—remember HTTP observables are cold and lazy!
[[/warn]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Angular 19+-এ `app.config.ts` ফাইলে `HttpClient` ও নেটিভ Fetch API চালু করার সঠিক ফাংশন কোনটি?',
        questionEn: 'Which provider call enables `HttpClient` backed by the modern Fetch API in `app.config.ts`?',
        explanationBn: '`provideHttpClient(withFetch())` দিলে আলাদা `HttpClientModule` ইম্পোর্ট না করেই Fetch-ভিত্তিক `HttpClient` চালু হয়।',
        explanationEn: 'Call `provideHttpClient(withFetch())` inside the `providers` array of `app.config.ts`.',
        options: [
          { textBn: 'provideHttpClient(withFetch())', textEn: 'provideHttpClient(withFetch())', isCorrect: true },
          { textBn: 'enableFetchModule()', textEn: 'enableFetchModule()', isCorrect: false },
          { textBn: 'provideAxios()', textEn: 'provideAxios()', isCorrect: false },
          { textBn: 'useHttpClient()', textEn: 'useHttpClient()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'যদি `this.http.post("/api/items", data)` কল করে `.subscribe()` না করা হয়, তাহলে কী ঘটবে?',
        questionEn: 'What happens if you call `this.http.post("/api/items", data)` without subscribing?',
        explanationBn: 'Angular HTTP Observable হলো lazy—কোনো সাবস্ক্রাইবার না থাকলে কোনো নেটওয়ার্ক রিকোয়েস্ট পাঠানো হয় না।',
        explanationEn: 'Because HTTP observables are cold/lazy, zero network requests are sent until subscribed.',
        options: [
          { textBn: 'কোনো নেটওয়ার্ক রিকোয়েস্টই পাঠানো হবে না', textEn: 'No HTTP request is sent at all', isCorrect: true },
          { textBn: 'রিকোয়েস্টটি স্বয়ংক্রিয়ভাবে ২ বার যাবে', textEn: 'It fires twice automatically', isCorrect: false },
          { textBn: 'কম্পাইল-টাইম এরর দেবে', textEn: 'It throws a compile-time error', isCorrect: false },
          { textBn: 'ডেটা localStorage-এ সেভ হয়ে যাবে', textEn: 'It caches data in localStorage', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'http-interceptors',
    groupKey: 'angular-architecture',
    sortOrder: 19,
    titleBn: 'HTTP Interceptors ও Auth Headers',
    titleEn: 'HTTP Interceptors & Auth Headers',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার অ্যাপে ৫০টি API কল আছে এবং প্রতিটির সাথেই \`Authorization: Bearer <token>\` হেডার পাঠাতে হবে—আর কোনো API \`401 Unauthorized\` দিলে লগইন পেজে পাঠিয়ে দিতে হবে! ৫০ জায়গায় একই কোড কপি না করে মাঝখানে একটি **সিকিউরিটি চেকপোস্ট** বসালেই হয়ে যায়—Angular-এ একে বলে **HTTP Interceptor (\`HttpInterceptorFn\`)**!

## আধুনিক Functional Auth Interceptor

\`\`\`ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const router = inject(Router);

  // HttpRequest হলো immutable — তাই সবসময় clone() করতে হয়!
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })
    : req;

  return next(authReq).pipe(
    catchError(err => {
      if (err.status === 401) {
        router.navigateByUrl('/login');
      }
      return throwError(() => err);
    })
  );
};
\`\`\`

## \`app.config.ts\`-এ রেজিস্টার করা

\`\`\`ts
provideHttpClient(
  withFetch(),
  withInterceptors([authInterceptor])
)
\`\`\`

## TryIt: লাইভ Interceptor পাইপলাইন ভিজ্যুয়ালাইজার

Auth Token ও 401 রেসপন্স টগল করে **Send Request** চাপো এবং দেখো \`req.clone()\` কীভাবে রিকোয়েস্ট হেডার বদলে দেয়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">HttpInterceptorFn Pipeline</h3>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px;font-size:13px;">
    <label><input id="icTok" type="checkbox" checked /> Attach Bearer Token</label>
    <label><input id="ic401" type="checkbox" /> Server Returns 401</label>
  </div>
  <button type="button" onclick="runIc()" style="padding:6px 12px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;margin-bottom:10px;">Send GET /api/profile</button>
  <pre id="icOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.6;">Click Send to trace the interceptor chain...</pre>
</div>
<script>
  function runIc() {
    const hasTok = document.getElementById('icTok').checked;
    const is401 = document.getElementById('ic401').checked;
    const lines = [
      '1. Original req: GET /api/profile (headers: {})',
      hasTok
        ? '2. authInterceptor -> req.clone({ Authorization: "Bearer eyJ...9f" })'
        : '2. authInterceptor -> no token found, passing unchanged req',
      is401
        ? '3. Response 401 Unauthorized -> catchError redirects to /login'
        : '3. Response 200 OK -> profile data delivered to subscriber'
    ];
    document.getElementById('icOut').textContent = lines.join('\\n');
  }
</script>
\`\`\`

[[important]]
Angular-এর \`HttpRequest\` অবজেক্ট **immutable** (অপরিবর্তনীয়)। তাই হেডার যোগ করার সময় কখনো \`req.headers.set(...)\` না লিখে সবসময় **\`req.clone({ setHeaders: ... })\`** ব্যবহার করো।
[[/important]]

[[tip]]
\`withInterceptors([loggerInterceptor, authInterceptor, retryInterceptor])\` অ্যারেতে যে ক্রমে ইন্টারসেপ্টরগুলো লিখবে, রিকোয়েস্ট ঠিক সেই ক্রমেই এগোবে এবং রেসপন্স উল্টো ক্রমে ফিরে আসবে!
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `If your app makes 50 API calls that all need an \`Authorization: Bearer <token>\` header—and must redirect to \`/login\` on any \`401\` response—duplicating that logic everywhere creates bugs fast. A functional **HTTP Interceptor (\`HttpInterceptorFn\`)** acts as a clean central checkpoint for every outgoing request and incoming response.

## Modern Functional Auth Interceptor

\`\`\`ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const router = inject(Router);

  // HttpRequest instances are immutable — always call clone()
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })
    : req;

  return next(authReq).pipe(
    catchError(err => {
      if (err.status === 401) {
        router.navigateByUrl('/login');
      }
      return throwError(() => err);
    })
  );
};
\`\`\`

## Registering Interceptors in \`app.config.ts\`

\`\`\`ts
provideHttpClient(
  withFetch(),
  withInterceptors([authInterceptor])
)
\`\`\`

## TryIt: Live Interceptor Pipeline Visualizer

Toggle the Bearer token and simulated \`401\` response to trace every hop in the pipeline:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">HttpInterceptorFn Pipeline</h3>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px;font-size:13px;">
    <label><input id="icTok" type="checkbox" checked /> Attach Bearer Token</label>
    <label><input id="ic401" type="checkbox" /> Server Returns 401</label>
  </div>
  <button type="button" onclick="runIc()" style="padding:6px 12px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;margin-bottom:10px;">Send GET /api/profile</button>
  <pre id="icOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.6;">Click Send to trace the interceptor chain...</pre>
</div>
<script>
  function runIc() {
    const hasTok = document.getElementById('icTok').checked;
    const is401 = document.getElementById('ic401').checked;
    const lines = [
      '1. Original req: GET /api/profile (headers: {})',
      hasTok
        ? '2. authInterceptor -> req.clone({ Authorization: "Bearer eyJ...9f" })'
        : '2. authInterceptor -> no token found, passing unchanged req',
      is401
        ? '3. Response 401 Unauthorized -> catchError redirects to /login'
        : '3. Response 200 OK -> profile data delivered to subscriber'
    ];
    document.getElementById('icOut').textContent = lines.join('\\n');
  }
</script>
\`\`\`

[[important]]
\`HttpRequest\` objects are **immutable** so retries remain safe. Always use **\`req.clone({ setHeaders: ... })\`** instead of trying to mutate \`req.headers\` directly.
[[/important]]

[[tip]]
Interceptors execute on outgoing requests in the exact array order passed to \`withInterceptors([...])\`, and on responses in reverse order.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTTP ইন্টারসেপ্টরে নতুন হেডার (যেমন `Authorization`) যোগ করতে কোন মেথডটি ব্যবহার করা বাধ্যতামূলক?',
        questionEn: 'Because `HttpRequest` is immutable, which method must you call to attach new headers?',
        explanationBn: '`req.clone({ setHeaders: ... })` দিয়ে নতুন কপি তৈরি করে তবেই `next(clonedReq)`-এ পাঠাতে হয়।',
        explanationEn: 'Call `req.clone({ setHeaders: ... })` and pass the cloned request to `next()`.',
        options: [
          { textBn: 'req.clone()', textEn: 'req.clone()', isCorrect: true },
          { textBn: 'req.mutate()', textEn: 'req.mutate()', isCorrect: false },
          { textBn: 'req.pushHeader()', textEn: 'req.pushHeader()', isCorrect: false },
          { textBn: 'req.update()', textEn: 'req.update()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'আধুনিক Angular 19+-এ functional `HttpInterceptorFn` রেজিস্টার করতে `provideHttpClient()`-এর সাথে কী পাস করবে?',
        questionEn: 'Which helper registers functional interceptors inside `provideHttpClient()`?',
        explanationBn: '`withInterceptors([authInterceptor])` সরাসরি `provideHttpClient()`-এর ভেতরে যুক্ত করা হয়।',
        explanationEn: 'Pass `withInterceptors([...])` into `provideHttpClient()`.',
        options: [
          { textBn: 'withInterceptors([...])', textEn: 'withInterceptors([...])', isCorrect: true },
          { textBn: 'useMiddleware([...])', textEn: 'useMiddleware([...])', isCorrect: false },
          { textBn: 'providePipes([...])', textEn: 'providePipes([...])', isCorrect: false },
          { textBn: 'withRoutes([...])', textEn: 'withRoutes([...])', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'angular-router',
    groupKey: 'angular-architecture',
    sortOrder: 20,
    titleBn: 'Angular Router, Params, Lazy Loading ও Guards',
    titleEn: 'Angular Router, Params, Lazy Loading & Guards',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি পূর্ণাঙ্গ Single Page Application (SPA)-এ পেজ রিলোড না করেই \`/\`, \`/courses/angular\`, বা সুরক্ষিত \`/admin\` পেজে যাওয়া—এই পুরো নেভিগেশন ম্যানেজ করে **Angular Router**!

## ১. আধুনিক \`app.routes.ts\` (Lazy Loading + Functional Guard)

\`\`\`ts
import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home.component').then(m => m.HomeComponent) },
  {
    path: 'courses/:slug',
    loadComponent: () => import('./course-detail.component').then(m => m.CourseDetailComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./admin.component').then(m => m.AdminComponent)
  },
  { path: '**', redirectTo: '' }
];
\`\`\`

## ২. Functional \`CanActivateFn\` Auth Guard

\`\`\`ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};
\`\`\`

## ৩. Route Params সরাসরি Signal \`input()\`-এ!

\`provideRouter(routes, withComponentInputBinding())\` চালু থাকলে \`:slug\` প্যারামটি সরাসরি কম্পোনেন্টের \`slug = input.required<string>()\`-এ চলে আসে:

\`\`\`ts
@Component({
  selector: 'app-course-detail',
  template: \`<h2>কোর্স: {{ slug() }}</h2>\`
})
export class CourseDetailComponent {
  slug = input.required<string>();
}
\`\`\`

## TryIt: লাইভ Angular SPA Router ও Guard সিমুলেটর

নেভিগেশন বাটনগুলোতে ক্লিক করে দেখো এবং **Logged In** টগল অন/অফ করে সুরক্ষিত \`/admin\` রাউটের **\`authGuard\`** পরীক্ষা করো:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
    <strong style="color:#b91c1c;">Angular Router Simulator</strong>
    <label style="font-size:12px;"><input id="rtAuth" type="checkbox" /> Logged In (authGuard)</label>
  </div>
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="nav('/')" style="padding:5px 9px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/</button>
    <button type="button" onclick="nav('/courses/angular')" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/courses/angular</button>
    <button type="button" onclick="nav('/courses/rxjs')" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/courses/rxjs</button>
    <button type="button" onclick="nav('/admin')" style="padding:5px 9px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/admin 🔒</button>
  </div>
  <div style="padding:10px 12px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;">
    <div style="font-size:11px;color:#64748b;margin-bottom:4px;">Active URL: <code id="rtUrl">/</code></div>
    <div id="rtView" style="font-weight:600;color:#0f172a;">&lt;router-outlet /&gt; → HomeComponent rendered.</div>
  </div>
</div>
<script>
  function nav(path) {
    const loggedIn = document.getElementById('rtAuth').checked;
    const urlEl = document.getElementById('rtUrl');
    const viewEl = document.getElementById('rtView');
    if (path === '/admin' && !loggedIn) {
      urlEl.textContent = '/login (redirected by authGuard)';
      viewEl.textContent = 'Blocked! Please check "Logged In" to pass authGuard.';
      viewEl.style.color = '#b91c1c';
      return;
    }
    urlEl.textContent = path;
    viewEl.style.color = '#0f172a';
    if (path === '/') viewEl.textContent = '<router-outlet /> → HomeComponent (lazy chunk loaded)';
    else if (path.startsWith('/courses/')) viewEl.textContent = 'CourseDetailComponent → slug() = "' + path.split('/')[2] + '"';
    else if (path === '/admin') viewEl.textContent = 'AdminComponent → Access granted by authGuard!';
  }
</script>
\`\`\`

[[tip]]
সব বড় ফিচার পেজে **\`loadComponent: () => import(...)\`** ব্যবহার করো—এতে প্রাথমিক পেজ লোড অনেক দ্রুত হয় এবং বাকি কোড কেবল প্রয়োজনের সময় ডাউনলোড হয়!
[[/tip]]

[[note]]
রাউট লিংকের জন্য সাধারণ \`href\`-এর বদলে **\`routerLink\`** ও সক্রিয় ট্যাব হাইলাইটের জন্য **\`routerLinkActive="active"\`** ব্যবহার করো যাতে পেজ ফুল রিলোড না হয়।
[[/note]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `The **Angular Router** turns independent components into a seamless Single Page Application (SPA)—handling URL matching, nested layouts, dynamic params, lazy-loaded chunks, and protected route guards without full-page reloads.

## 1. Modern \`app.routes.ts\` with Lazy Loading & Guards

\`\`\`ts
import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home.component').then(m => m.HomeComponent) },
  {
    path: 'courses/:slug',
    loadComponent: () => import('./course-detail.component').then(m => m.CourseDetailComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./admin.component').then(m => m.AdminComponent)
  },
  { path: '**', redirectTo: '' }
];
\`\`\`

## 2. Functional \`CanActivateFn\` Auth Guard

\`\`\`ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};
\`\`\`

## 3. Binding Route Params Directly to Signal \`input()\`

Enable \`provideRouter(routes, withComponentInputBinding())\` and receive \`:slug\` straight as a signal input:

\`\`\`ts
@Component({
  selector: 'app-course-detail',
  template: \`<h2>Course: {{ slug() }}</h2>\`
})
export class CourseDetailComponent {
  slug = input.required<string>();
}
\`\`\`

## TryIt: Live Angular SPA Router & Guard Simulator

Click any route below and toggle **Logged In** to test how \`authGuard\` protects \`/admin\`:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
    <strong style="color:#b91c1c;">Angular Router Simulator</strong>
    <label style="font-size:12px;"><input id="rtAuth" type="checkbox" /> Logged In (authGuard)</label>
  </div>
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="nav('/')" style="padding:5px 9px;background:#0f172a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/</button>
    <button type="button" onclick="nav('/courses/angular')" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/courses/angular</button>
    <button type="button" onclick="nav('/courses/rxjs')" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/courses/rxjs</button>
    <button type="button" onclick="nav('/admin')" style="padding:5px 9px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;font-size:12px;">/admin 🔒</button>
  </div>
  <div style="padding:10px 12px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;">
    <div style="font-size:11px;color:#64748b;margin-bottom:4px;">Active URL: <code id="rtUrl">/</code></div>
    <div id="rtView" style="font-weight:600;color:#0f172a;">&lt;router-outlet /&gt; → HomeComponent rendered.</div>
  </div>
</div>
<script>
  function nav(path) {
    const loggedIn = document.getElementById('rtAuth').checked;
    const urlEl = document.getElementById('rtUrl');
    const viewEl = document.getElementById('rtView');
    if (path === '/admin' && !loggedIn) {
      urlEl.textContent = '/login (redirected by authGuard)';
      viewEl.textContent = 'Blocked! Please check "Logged In" to pass authGuard.';
      viewEl.style.color = '#b91c1c';
      return;
    }
    urlEl.textContent = path;
    viewEl.style.color = '#0f172a';
    if (path === '/') viewEl.textContent = '<router-outlet /> → HomeComponent (lazy chunk loaded)';
    else if (path.startsWith('/courses/')) viewEl.textContent = 'CourseDetailComponent → slug() = "' + path.split('/')[2] + '"';
    else if (path === '/admin') viewEl.textContent = 'AdminComponent → Access granted by authGuard!';
  }
</script>
\`\`\`

[[tip]]
Lazy-load feature pages with **\`loadComponent: () => import(...)\`** so your initial bundle stays small and snappy.
[[/tip]]

[[note]]
Use **\`routerLink\`** instead of raw \`href\` for internal links so navigation stays client-side without reloading the browser tab.
[[/note]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় কম্পোনেন্টগুলো প্রাথমিক বান্ডেলে না রেখে প্রয়োজনের সময় লোড (lazy loading) করতে কোন রাউট প্রপার্টি ব্যবহার করবে?',
        questionEn: 'Which route property lazy-loads a standalone component only when the user navigates to it?',
        explanationBn: '`loadComponent: () => import("./page.component").then(m => m.PageComponent)` দিয়ে আলাদা কোড চাঙ্ক তৈরি হয়।',
        explanationEn: 'Use `loadComponent: () => import(...)` to split standalone pages into lazy chunks.',
        options: [
          { textBn: 'loadComponent', textEn: 'loadComponent', isCorrect: true },
          { textBn: 'lazyModule', textEn: 'lazyModule', isCorrect: false },
          { textBn: 'deferRoute', textEn: 'deferRoute', isCorrect: false },
          { textBn: 'asyncComponent', textEn: 'asyncComponent', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`:slug` রাউট প্যারামিটারটিকে সরাসরি কম্পোনেন্টের Signal `input()`-এ পেতে `provideRouter()`-এ কোন ফিচার ফাংশন যোগ করতে হয়?',
        questionEn: 'Which router feature binds URL params like `:slug` directly to component signal inputs?',
        explanationBn: '`withComponentInputBinding()` চালু করলে রাউট প্যারাম, কুয়েরি প্যারাম ও ডেটা সরাসরি `input()`-এ বাইন্ড হয়।',
        explanationEn: '`withComponentInputBinding()` maps route params and data directly onto matching component inputs.',
        options: [
          { textBn: 'withComponentInputBinding()', textEn: 'withComponentInputBinding()', isCorrect: true },
          { textBn: 'withFetch()', textEn: 'withFetch()', isCorrect: false },
          { textBn: 'withInterceptors()', textEn: 'withInterceptors()', isCorrect: false },
          { textBn: 'withHashOnly()', textEn: 'withHashOnly()', isCorrect: false },
        ],
      },
    ],
  },
]
