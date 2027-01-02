import type { AngularChapterDef } from './types'

export const ANGULAR_BATCH_05: AngularChapterDef[] = [
  {
    slug: 'signals-rxjs-interop',
    groupKey: 'angular-pro',
    sortOrder: 21,
    titleBn: 'Signals ও RxJS Interop (toSignal, resource)',
    titleEn: 'Signals & RxJS Interop (toSignal, resource)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আধুনিক Angular অ্যাপে **RxJS** (ইভেন্ট স্ট্রিম ও HTTP) এবং **Signals** (সিনক্রোনাস UI স্টেট) একে অপরের প্রতিদ্বন্দ্বী নয়—বরং দারুণ টিমমেট! \`@angular/core/rxjs-interop\` ও Angular 19+-এর **\`resource()\`** API দিয়ে এই দুটির মধ্যে খুব সহজেই সেতুবন্ধন তৈরি করা যায়।

## ১. \`toSignal()\` ও \`toObservable()\`

\`\`\`ts
import { Component, inject } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users',
  template: \`
    <p>মোট ইউজার: {{ users().length }}</p>
    @for (u of users(); track u.id) {
      <div>{{ u.name }}</div>
    }
  \`
})
export class UsersComponent {
  private http = inject(HttpClient);
  // স্বয়ংক্রিয়ভাবে subscribe ও component destroy-এ unsubscribe করে!
  users = toSignal(this.http.get<{ id: number; name: string }[]>('/api/users'), {
    initialValue: []
  });

  // উল্টোদিকে Signal -> Observable
  usersCount$ = toObservable(this.users);
}
\`\`\`

## ২. Angular 19+ \`resource()\` API (অ্যাসিঙ্ক ডেটার জন্য!)

কোনো Signal (\`userId\`) বদলালেই স্বয়ংক্রিয়ভাবে নতুন ডেটা ফেচ করা, লোডিং ও এরর স্টেট ট্র্যাক করার জন্য রয়েছে আধুনিক **\`resource()\`**:

\`\`\`ts
import { Component, signal, resource } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  template: \`
    @if (profile.isLoading()) { <p>লোড হচ্ছে...</p> }
    @else if (profile.error()) { <p>এরর ঘটেছে!</p> }
    @else if (profile.value(); as p) {
      <h3>{{ p.name }}</h3>
      <button (click)="profile.reload()">রিফ্রেশ</button>
    }
  \`
})
export class UserProfileComponent {
  userId = signal(1);

  profile = resource({
    request: () => ({ id: this.userId() }),
    loader: async ({ request, abortSignal }) => {
      const res = await fetch(\`/api/users/\${request.id}\`, { signal: abortSignal });
      if (!res.ok) throw new Error('Failed to load user');
      return (await res.json()) as { name: string };
    }
  });
}
\`\`\`

## TryIt: লাইভ \`resource()\` লোডার সিমুলেটর

User ID বদলে বা **Reload** চাপলে দেখো কীভাবে \`isLoading()\`, \`value()\`, \`error()\` ও \`abortSignal\` একসাথে কাজ করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Angular resource() Simulator</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="loadUser(1)" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">userId = 1</button>
    <button type="button" onclick="loadUser(2)" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">userId = 2</button>
    <button type="button" onclick="loadUser(99)" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">userId = 99 (404)</button>
    <button type="button" onclick="loadUser(lastUid)" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">reload()</button>
  </div>
  <pre id="resBox" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;"></pre>
</div>
<script>
  const USERS = { 1: { id: 1, name: 'Naiem Hasan', role: 'Lead Engineer' }, 2: { id: 2, name: 'Farhana Akter', role: 'Product Designer' } };
  let lastUid = 1;
  function loadUser(id) {
    lastUid = id;
    const box = document.getElementById('resBox');
    box.textContent = JSON.stringify({ request: { id }, isLoading: true, value: undefined, error: null }, null, 2);
    setTimeout(() => {
      const found = USERS[id];
      box.textContent = found
        ? JSON.stringify({ request: { id }, isLoading: false, value: found, error: null }, null, 2)
        : JSON.stringify({ request: { id }, isLoading: false, value: undefined, error: '404 User Not Found' }, null, 2);
    }, 320);
  }
  loadUser(1);
</script>
\`\`\`

[[note]]
\`toSignal()\` ব্যবহার করার সময় \`{ initialValue: [] }\` দিলে Signal-এর টাইপ \`T[] | undefined\` না হয়ে সরাসরি **\`T[]\`** থাকে—ফলে টেমপ্লেটে অপ্রয়োজনীয় \`?.\` লিখতে হয় না!
[[/note]]

[[tip]]
HttpClient Observable-কে সরাসরি resource হিসেবে চালাতে \`@angular/core/rxjs-interop\` থেকে **\`rxResource()\`** ব্যবহার করো।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `In modern Angular, **RxJS** (async streams and HTTP) and **Signals** (synchronous UI state) complement each other. Using \`@angular/core/rxjs-interop\` alongside Angular 19+’s **\`resource()\`** API bridges the two cleanly with zero manual subscriptions.

## 1. \`toSignal()\` & \`toObservable()\`

\`\`\`ts
import { Component, inject } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users',
  template: \`
    <p>Total users: {{ users().length }}</p>
    @for (u of users(); track u.id) {
      <div>{{ u.name }}</div>
    }
  \`
})
export class UsersComponent {
  private http = inject(HttpClient);
  // Subscribes automatically and cleans up on destroy
  users = toSignal(this.http.get<{ id: number; name: string }[]>('/api/users'), {
    initialValue: []
  });

  // Reverse bridge: Signal -> Observable
  usersCount$ = toObservable(this.users);
}
\`\`\`

## 2. Angular 19+ \`resource()\` API

When async data depends on reactive signals, \`resource()\` tracks \`isLoading()\`, \`value()\`, \`error()\`, and \`reload()\` automatically:

\`\`\`ts
import { Component, signal, resource } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  template: \`
    @if (profile.isLoading()) { <p>Loading...</p> }
    @else if (profile.error()) { <p>Failed to load!</p> }
    @else if (profile.value(); as p) {
      <h3>{{ p.name }}</h3>
      <button (click)="profile.reload()">Reload</button>
    }
  \`
})
export class UserProfileComponent {
  userId = signal(1);

  profile = resource({
    request: () => ({ id: this.userId() }),
    loader: async ({ request, abortSignal }) => {
      const res = await fetch(\`/api/users/\${request.id}\`, { signal: abortSignal });
      if (!res.ok) throw new Error('Failed to load user');
      return (await res.json()) as { name: string };
    }
  });
}
\`\`\`

## TryIt: Live \`resource()\` Loader Simulator

Switch between valid IDs, a \`404\`, and \`reload()\` to inspect reactive loading states:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Angular resource() Simulator</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="loadUser(1)" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">userId = 1</button>
    <button type="button" onclick="loadUser(2)" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">userId = 2</button>
    <button type="button" onclick="loadUser(99)" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">userId = 99 (404)</button>
    <button type="button" onclick="loadUser(lastUid)" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">reload()</button>
  </div>
  <pre id="resBox" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;"></pre>
</div>
<script>
  const USERS = { 1: { id: 1, name: 'Naiem Hasan', role: 'Lead Engineer' }, 2: { id: 2, name: 'Farhana Akter', role: 'Product Designer' } };
  let lastUid = 1;
  function loadUser(id) {
    lastUid = id;
    const box = document.getElementById('resBox');
    box.textContent = JSON.stringify({ request: { id }, isLoading: true, value: undefined, error: null }, null, 2);
    setTimeout(() => {
      const found = USERS[id];
      box.textContent = found
        ? JSON.stringify({ request: { id }, isLoading: false, value: found, error: null }, null, 2)
        : JSON.stringify({ request: { id }, isLoading: false, value: undefined, error: '404 User Not Found' }, null, 2);
    }, 320);
  }
  loadUser(1);
</script>
\`\`\`

[[note]]
Supplying \`{ initialValue: [] }\` to \`toSignal()\` removes \`undefined\` from the inferred type, simplifying templates cleanly.
[[/note]]

[[tip]]
When your data loader returns an RxJS \`Observable\` (such as \`HttpClient\`), reach for **\`rxResource()\`** from \`@angular/core/rxjs-interop\`.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `Observable`-কে স্বয়ংক্রিয় আনসাবস্ক্রিপশনসহ Read-only Signal-এ রূপান্তর করতে কোন ফাংশন ব্যবহার করবে?',
        questionEn: 'Which interop helper converts an RxJS `Observable` into a read-only Angular Signal with automatic cleanup?',
        explanationBn: '`toSignal()` Observable-এ সাবস্ক্রাইব করে এবং কম্পোনেন্ট ধ্বংস হলে নিজেই ক্লিনআপ করে।',
        explanationEn: '`toSignal()` manages subscription and unsubscription automatically tied to the injection context.',
        options: [
          { textBn: 'toSignal()', textEn: 'toSignal()', isCorrect: true },
          { textBn: 'fromSignal()', textEn: 'fromSignal()', isCorrect: false },
          { textBn: 'pipeSignal()', textEn: 'pipeSignal()', isCorrect: false },
          { textBn: 'syncObservable()', textEn: 'syncObservable()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'Angular 19+-এর `resource()` API-তে কোনো রিকোয়েস্ট বর্তমানে চলছে কি না জানতে কোন Signal পড়া হয়?',
        questionEn: 'Which signal on an Angular `resource()` tells your template whether data is currently fetching?',
        explanationBn: '`profile.isLoading()` ব্যবহার করে সহজেই লোডিং স্পিনার বা স্কেলেটন দেখানো যায়।',
        explanationEn: '`resource.isLoading()` returns a reactive boolean signal indicating an active fetch.',
        options: [
          { textBn: 'isLoading()', textEn: 'isLoading()', isCorrect: true },
          { textBn: 'fetchingNow()', textEn: 'fetchingNow()', isCorrect: false },
          { textBn: 'isPendingRef()', textEn: 'isPendingRef()', isCorrect: false },
          { textBn: 'busy()', textEn: 'busy()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'defer-blocks-ssr',
    groupKey: 'angular-pro',
    sortOrder: 22,
    titleBn: 'Deferrable Views (@defer) ও Hydration',
    titleEn: 'Deferrable Views (@defer) & Hydration',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার ড্যাশবোর্ড পেজের একদম নিচে একটি ভারী **Analytics Chart** আর **Comments Section** আছে। ইউজার পেজ খোলার সাথে সাথেই সব কোড ডাউনলোড করলে প্রথম পেজ লোড ধীর হয়ে যায়! Angular-এর জাদুকরী **\`@defer\` ব্লক** দিয়ে যেকোনো কম্পোনেন্টকে কেবল তখনই ডাউনলোড ও রেন্ডার করতে পারো, যখন সেটি সত্যিই দরকার হয়!

## সম্পূর্ণ \`@defer\` ব্লক সিনট্যাক্স

\`\`\`html
@defer (on viewport) {
  <app-heavy-chart />
} @placeholder (minimum 200ms) {
  <div class="skeleton">চার্ট লোড করার জন্য স্ক্রল করো...</div>
} @loading (minimum 300ms) {
  <p>চার্ট মডিউল ডাউনলোড হচ্ছে...</p>
} @error {
  <p>চার্ট লোড করতে সমস্যা হয়েছে।</p>
}
\`\`\`

## জনপ্রিয় \`@defer\` ট্রিগারগুলো

| ট্রিগার | কখন লোড হবে |
|---|---|
| \`on idle\` | ব্রাউজার অবসর (idle) হলে (ডিফল্ট) |
| \`on viewport\` | এলিমেন্ট স্ক্রিনে দৃশ্যমান হলে |
| \`on interaction\` | ইউজার ক্লিক বা কী-প্রেস করলে |
| \`on hover\` | মাউস ওপরে আনলে |
| \`on timer(2s)\` | নির্দিষ্ট সময় পর |

## SSR Hydration ও Incremental Hydration

\`app.config.ts\`-এ \`provideClientHydration(withEventReplay())\` চালু করলে সার্ভারে তৈরি HTML ব্রাউজারে ফ্লিকার ছাড়াই জীবন্ত (interactive) হয় এবং হাইড্রেশন শেষ হওয়ার আগের ক্লিকগুলোও হারায় না!

## TryIt: লাইভ \`@defer\` ব্লক সিমুলেটর

নিচের ট্রিগার বাটনগুলোতে ক্লিক করে দেখো কীভাবে \`@placeholder\` → \`@loading\` → **loaded component** (বা \`@error\`) ধাপে ধাপে বদলায়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">@defer View Trigger Simulator</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="runDefer('ok')" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Trigger on interaction</button>
    <button type="button" onclick="runDefer('err')" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Simulate @error</button>
    <button type="button" onclick="resetDefer()" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">Reset</button>
  </div>
  <div id="dfBox" style="padding:14px;background:#ffffff;border:2px dashed #94a3b8;border-radius:10px;text-align:center;font-size:13px;">
    <strong>@placeholder:</strong> Heavy Analytics Chart not downloaded yet (0 KB).
  </div>
</div>
<script>
  function runDefer(mode) {
    const box = document.getElementById('dfBox');
    box.style.borderColor = '#0284c7';
    box.style.background = '#e0f2fe';
    box.innerHTML = '<strong>@loading:</strong> Downloading lazy chunk (42 KB)...';
    setTimeout(() => {
      if (mode === 'err') {
        box.style.borderColor = '#dc2626';
        box.style.background = '#fee2e2';
        box.innerHTML = '<strong style="color:#b91c1c;">@error:</strong> Failed to load chart chunk. Try resetting.';
      } else {
        box.style.borderColor = '#16a34a';
        box.style.background = '#dcfce7';
        box.innerHTML = '<strong style="color:#15803d;">&lt;app-heavy-chart /&gt;</strong> mounted & interactive! ████▆▇█';
      }
    }, 450);
  }
  function resetDefer() {
    const box = document.getElementById('dfBox');
    box.style.borderColor = '#94a3b8';
    box.style.background = '#ffffff';
    box.innerHTML = '<strong>@placeholder:</strong> Heavy Analytics Chart not downloaded yet (0 KB).';
  }
</script>
\`\`\`

[[important]]
\`@defer\` ব্লকের ভেতরের কম্পোনেন্টটি সত্যিকারের lazy chunk হতে হলে সেটিকে অবশ্যই **standalone** হতে হবে এবং একই ফাইলের বাইরে অন্য কোথাও সরাসরি ইম্পোর্ট/ব্যবহার করা যাবে না।
[[/important]]

[[tip]]
\`@loading (minimum 200ms)\` দিলে দ্রুত ইন্টারনেটে লোডিং স্পিনার এক ঝলক এসে-যাওয়ার (layout flicker) সমস্যা বন্ধ হয়!
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `If a dashboard ships a heavy chart widget or comment drawer below the fold, downloading its JavaScript up front slows down initial paint. Angular’s built-in **\`@defer\` blocks** automatically code-split standalone components and load them strictly when a trigger fires.

## Complete \`@defer\` Block Anatomy

\`\`\`html
@defer (on viewport) {
  <app-heavy-chart />
} @placeholder (minimum 200ms) {
  <div class="skeleton">Scroll down to load chart...</div>
} @loading (minimum 300ms) {
  <p>Downloading chart chunk...</p>
} @error {
  <p>Could not load chart module.</p>
}
\`\`\`

## Common Built-in Triggers

| Trigger | Loads When |
|---|---|
| \`on idle\` | Browser reaches idle state (default) |
| \`on viewport\` | Placeholder scrolls into view |
| \`on interaction\` | User clicks or focuses placeholder |
| \`on hover\` | Pointer hovers over placeholder |
| \`on timer(2s)\` | After the specified delay |

## SSR Hydration & Event Replay

Calling \`provideClientHydration(withEventReplay())\` in \`app.config.ts\` lets Angular reuse server-rendered DOM nodes seamlessly and replay early user clicks once hydration finishes.

## TryIt: Live \`@defer\` Block Simulator

Trigger lazy loading or a simulated chunk error below to observe \`@placeholder\`, \`@loading\`, and \`@error\` transitions:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">@defer View Trigger Simulator</h3>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="runDefer('ok')" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Trigger on interaction</button>
    <button type="button" onclick="runDefer('err')" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Simulate @error</button>
    <button type="button" onclick="resetDefer()" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">Reset</button>
  </div>
  <div id="dfBox" style="padding:14px;background:#ffffff;border:2px dashed #94a3b8;border-radius:10px;text-align:center;font-size:13px;">
    <strong>@placeholder:</strong> Heavy Analytics Chart not downloaded yet (0 KB).
  </div>
</div>
<script>
  function runDefer(mode) {
    const box = document.getElementById('dfBox');
    box.style.borderColor = '#0284c7';
    box.style.background = '#e0f2fe';
    box.innerHTML = '<strong>@loading:</strong> Downloading lazy chunk (42 KB)...';
    setTimeout(() => {
      if (mode === 'err') {
        box.style.borderColor = '#dc2626';
        box.style.background = '#fee2e2';
        box.innerHTML = '<strong style="color:#b91c1c;">@error:</strong> Failed to load chart chunk. Try resetting.';
      } else {
        box.style.borderColor = '#16a34a';
        box.style.background = '#dcfce7';
        box.innerHTML = '<strong style="color:#15803d;">&lt;app-heavy-chart /&gt;</strong> mounted & interactive! ████▆▇█';
      }
    }, 450);
  }
  function resetDefer() {
    const box = document.getElementById('dfBox');
    box.style.borderColor = '#94a3b8';
    box.style.background = '#ffffff';
    box.innerHTML = '<strong>@placeholder:</strong> Heavy Analytics Chart not downloaded yet (0 KB).';
  }
</script>
\`\`\`

[[important]]
Deferred dependencies must be **standalone** and not eagerly referenced elsewhere in the same template; otherwise Angular bundles them eagerly instead of code-splitting.
[[/important]]

[[tip]]
Add \`minimum 200ms\` on \`@loading\` blocks to prevent jarring spinner flashes on fast connections.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো কম্পোনেন্ট কেবল ইউজার স্ক্রল করে নিচে নামালে (স্ক্রিনে এলে) লোড করতে `@defer`-এর কোন ট্রিগার ব্যবহার করবে?',
        questionEn: 'Which `@defer` trigger downloads a component only when it scrolls into view?',
        explanationBn: '`@defer (on viewport)` IntersectionObserver ব্যবহার করে এলিমেন্টটি দৃশ্যমান হওয়ার সাথে সাথেই চাঙ্ক লোড করে।',
        explanationEn: '`@defer (on viewport)` uses IntersectionObserver to load the lazy chunk when visible.',
        options: [
          { textBn: 'on viewport', textEn: 'on viewport', isCorrect: true },
          { textBn: 'on hover', textEn: 'on hover', isCorrect: false },
          { textBn: 'on blur', textEn: 'on blur', isCorrect: false },
          { textBn: 'on destroy', textEn: 'on destroy', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'SSR হাইড্রেশন চলাকালীন ইউজার কোনো বাটনে ক্লিক করলে সেটি যেন না হারায়, সে জন্য কোন ফিচার যোগ করবে?',
        questionEn: 'Which hydration feature replays early clicks made before client hydration finishes?',
        explanationBn: '`provideClientHydration(withEventReplay())` হাইড্রেশনের আগের ক্লিকগুলো সংরক্ষণ করে হাইড্রেশন শেষ হলেই চালিয়ে দেয়।',
        explanationEn: '`withEventReplay()` captures early DOM events and replays them once Angular hydrates the page.',
        options: [
          { textBn: 'withEventReplay()', textEn: 'withEventReplay()', isCorrect: true },
          { textBn: 'withFetch()', textEn: 'withFetch()', isCorrect: false },
          { textBn: 'withHashLocation()', textEn: 'withHashLocation()', isCorrect: false },
          { textBn: 'withDebugTracing()', textEn: 'withDebugTracing()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'change-detection-perf',
    groupKey: 'angular-pro',
    sortOrder: 23,
    titleBn: 'Change Detection, OnPush ও Performance',
    titleEn: 'Change Detection, OnPush & Performance',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় Angular অ্যাপে পারফরম্যান্স দ্রুত রাখতে সবচেয়ে জরুরি বিষয় হলো **Angular কখন ও কতটুকু DOM পুনরায় চেক করবে (Change Detection)** তা বোঝা!

ডিফল্ট অবস্থায় কোনো ইভেন্ট হলে Angular পুরো কম্পোনেন্ট ট্রি চেক করতে পারে। কিন্তু **\`ChangeDetectionStrategy.OnPush\`** আর **Signals** একসাথে ব্যবহার করলে Angular শুধুমাত্র সত্যিকারের পরিবর্তিত শাখাটুকুই আপডেট করে!

## \`OnPush\` কম্পোনেন্ট প্যাটার্ন

\`\`\`ts
import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div class="stat">
      <h4>{{ label() }}</h4>
      <strong>{{ value() }}</strong>
      <button (click)="likes.update(n => n + 1)">❤️ {{ likes() }}</button>
    </div>
  \`
})
export class StatCardComponent {
  label = input.required<string>();
  value = input.required<number>();
  likes = signal(0);
}
\`\`\`

## \`OnPush\` কখন রান করে?

1. কোনো \`input()\` Signal বা রেফারেন্স বদলালে।
2. ওই কম্পোনেন্টের ভেতরের কোনো ইভেন্ট (\`(click)\`) ফায়ার হলে।
3. টেমপ্লেটে পড়া কোনো \`signal()\` আপডেট হলে।
4. \`async\` পাইপ নতুন মান পেলে।

## পারফরম্যান্স চেকলিস্ট

- **\`@for (item of items(); track item.id)\`:** কখনোই বড় লিস্টে \`$index\` ট্র্যাক না করে ইউনিক \`item.id\` ট্র্যাক করো।
- **\`@defer\`:** ভারী চার্ট/মডালগুলো lazy-load করো।
- **Zoneless-Ready:** Signals + OnPush ব্যবহার করলে ভবিষ্যতের **Zoneless Angular**-এ মাইগ্রেট করা একদম সহজ হয় (\`provideExperimentalZonelessChangeDetection()\`)।

## TryIt: \`Default\` বনাম \`OnPush + Signals\` রেন্ডার কাউন্টার

**Update Card A** বাটনে বারবার ক্লিক করে দেখো ডিফল্ট মোডে যেখানে দুটি কার্ডই চেক হয়, সেখানে **OnPush + Signals** মোডে অপরিবর্তিত **Card B** সম্পূর্ণ স্কিপ হয়!

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">Default vs OnPush Render Count</h3>
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
    <button type="button" onclick="bumpA()" style="padding:6px 11px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Update Card A Signal</button>
    <label style="font-size:12px;"><input id="onPushChk" type="checkbox" checked /> Enable OnPush Mode</label>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
    <div style="padding:10px;background:#ffffff;border:1px solid #0284c7;border-radius:8px;font-size:13px;">
      <strong>Card A (Changed)</strong>
      <div>value(): <span id="cdAVal">0</span></div>
      <div style="color:#0284c7;">Checks: <strong id="cdACnt">1</strong></div>
    </div>
    <div style="padding:10px;background:#ffffff;border:1px solid #16a34a;border-radius:8px;font-size:13px;">
      <strong>Card B (Unchanged)</strong>
      <div>value(): 42</div>
      <div style="color:#15803d;">Checks: <strong id="cdBCnt">1</strong></div>
    </div>
  </div>
</div>
<script>
  let aVal = 0, aCnt = 1, bCnt = 1;
  function bumpA() {
    aVal += 1;
    aCnt += 1;
    if (!document.getElementById('onPushChk').checked) bCnt += 1;
    document.getElementById('cdAVal').textContent = aVal;
    document.getElementById('cdACnt').textContent = aCnt;
    document.getElementById('cdBCnt').textContent = bCnt;
  }
</script>
\`\`\`

[[tip]]
নতুন যেকোনো Angular কম্পোনেন্টেই শুরু থেকেই \`changeDetection: ChangeDetectionStrategy.OnPush\` ও **Signals** ব্যবহার করার অভ্যাস গড়ে তোলো—এটি সবচেয়ে পরিষ্কার ও দ্রুত আর্কিটেকচার!
[[/tip]]

[[note]]
Angular 19+ অ্যাপগুলো ধীরে ধীরে **Zone.js-মুক্ত (Zoneless)** হচ্ছে, যেখানে Signal-ই সরাসরি Angular-কে বলে ঠিক কোন ভিউটি রি-রেন্ডার করতে হবে।
[[/note]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Keeping large Angular apps snappy comes down to knowing **when Angular runs change detection** and limiting unnecessary subtree checks. Combining **\`ChangeDetectionStrategy.OnPush\`** with **Signals** ensures Angular checks only the branches that actually changed.

## Modern \`OnPush\` Component

\`\`\`ts
import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div class="stat">
      <h4>{{ label() }}</h4>
      <strong>{{ value() }}</strong>
      <button (click)="likes.update(n => n + 1)">❤️ {{ likes() }}</button>
    </div>
  \`
})
export class StatCardComponent {
  label = input.required<string>();
  value = input.required<number>();
  likes = signal(0);
}
\`\`\`

## When \`OnPush\` Checks a View

1. One of its \`input()\` signal references changes.
2. A template event handler fires inside that component.
3. A \`signal()\` read in its template updates.
4. An \`async\` pipe emits a new value.

## Performance Checklist

- Track items by unique ID inside \`@for (item of items(); track item.id)\`.
- Lazy-load below-the-fold widgets with \`@defer (on viewport)\`.
- Write Signal-first \`OnPush\` components to stay **zoneless-ready**.

## TryIt: \`Default\` vs \`OnPush + Signals\` Check Counter

Click **Update Card A Signal** with **OnPush** toggled on and off to compare how unchanged sibling **Card B** behaves:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">Default vs OnPush Render Count</h3>
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
    <button type="button" onclick="bumpA()" style="padding:6px 11px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Update Card A Signal</button>
    <label style="font-size:12px;"><input id="onPushChk" type="checkbox" checked /> Enable OnPush Mode</label>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
    <div style="padding:10px;background:#ffffff;border:1px solid #0284c7;border-radius:8px;font-size:13px;">
      <strong>Card A (Changed)</strong>
      <div>value(): <span id="cdAVal">0</span></div>
      <div style="color:#0284c7;">Checks: <strong id="cdACnt">1</strong></div>
    </div>
    <div style="padding:10px;background:#ffffff;border:1px solid #16a34a;border-radius:8px;font-size:13px;">
      <strong>Card B (Unchanged)</strong>
      <div>value(): 42</div>
      <div style="color:#15803d;">Checks: <strong id="cdBCnt">1</strong></div>
    </div>
  </div>
</div>
<script>
  let aVal = 0, aCnt = 1, bCnt = 1;
  function bumpA() {
    aVal += 1;
    aCnt += 1;
    if (!document.getElementById('onPushChk').checked) bCnt += 1;
    document.getElementById('cdAVal').textContent = aVal;
    document.getElementById('cdACnt').textContent = aCnt;
    document.getElementById('cdBCnt').textContent = bCnt;
  }
</script>
\`\`\`

[[tip]]
Defaulting new components to \`ChangeDetectionStrategy.OnPush\` with immutable signal updates yields predictable, fast rendering even in huge dashboards.
[[/tip]]

[[note]]
Writing Signal-first \`OnPush\` components also makes adopting **zoneless change detection** effortless as Angular evolves away from \`Zone.js\`.
[[/note]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় লিস্টে `@for` লুপ চালানোর সময় DOM রি-ইউজ সর্বোচ্চ রাখতে কোন এক্সপ্রেশনটি `track`-এ দেওয়া উচিত?',
        questionEn: 'Which `track` expression minimizes DOM churn when rendering large dynamic lists with `@for`?',
        explanationBn: 'আইটেমের ইউনিক `item.id` ট্র্যাক করলে লিস্ট রি-অর্ডার বা ডিলিট হলেও অপ্রয়োজনীয় DOM পুনর্নির্মাণ হয় না।',
        explanationEn: 'Tracking a stable unique key like `item.id` lets Angular reuse DOM nodes across sorts and deletes.',
        options: [
          { textBn: 'track item.id', textEn: 'track item.id', isCorrect: true },
          { textBn: 'track Math.random()', textEn: 'track Math.random()', isCorrect: false },
          { textBn: 'track new Date()', textEn: 'track new Date()', isCorrect: false },
          { textBn: 'track undefined', textEn: 'track undefined', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`ChangeDetectionStrategy.OnPush` ব্যবহার করলে নিচের কোন পরিবর্তনটি কম্পোনেন্টটিকে আপডেট হতে ট্রিগার করে?',
        questionEn: 'Under `ChangeDetectionStrategy.OnPush`, which action triggers a component re-check?',
        explanationBn: 'টেমপ্লেটে পড়া কোনো `signal()` আপডেট হলে, `input()` বদলালে বা নিজের ইভেন্ট ফায়ার হলে OnPush ভিউটি রি-চেক করে।',
        explanationEn: 'Updating a signal read in the template, changing an input, or firing a local event triggers OnPush.',
        options: [
          { textBn: 'টেমপ্লেটে ব্যবহৃত signal() আপডেট হলে', textEn: 'A signal read inside its template updates', isCorrect: true },
          { textBn: 'অপর কোনো sibling-এর লোকাল ভেরিয়েবল বদলালে', textEn: 'An unrelated sibling mutates a plain field', isCorrect: false },
          { textBn: 'প্রতি ১০০ms পরপর টাইমারে', textEn: 'A fixed 100ms polling loop', isCorrect: false },
          { textBn: 'কখনোই আপডেট হয় না', textEn: 'It never updates after initial render', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'testing-jasmine-vitest',
    groupKey: 'angular-pro',
    sortOrder: 24,
    titleBn: 'Unit Testing Components ও Services',
    titleEn: 'Unit Testing Components & Services',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কোডে নতুন ফিচার যোগ করার সময় পুরোনো কিছু ভেঙে গেল কি না—তা প্রতিবার হাতে ক্লিক করে চেক করা কঠিন। **Unit Testing** (Angular-এ Jasmine/Karma বা আধুনিক Vitest/Jest + \`TestBed\`) মাত্র কয়েক মিলিসেকেন্ডেই স্বয়ংক্রিয়ভাবে সব সার্ভিস ও কম্পোনেন্ট যাচাই করে দেয়!

## ১. Standalone Component টেস্ট (\`TestBed\`)

\`\`\`ts
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  it('increments count on button click', async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent]
    }).compileComponents();

    const fixture = TestBed.createComponent(CounterComponent);
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button'));
    btn.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('1');
  });
});
\`\`\`

## ২. HTTP Service টেস্ট (\`provideHttpClientTesting\`)

বাস্তব ব্যাকএন্ডে রিকোয়েস্ট না পাঠিয়েই \`HttpTestingController\` দিয়ে API কল মক করা হয়:

\`\`\`ts
const req = httpMock.expectOne('/api/courses');
expect(req.request.method).toBe('GET');
req.flush([{ id: 1, title: 'Angular 19' }]);
\`\`\`

## TryIt: লাইভ মিনি Unit Test Runner

**Run Test Suite** বাটনে ক্লিক করে দেখো কীভাবে স্বয়ংক্রিয় অ্যাসার্শনগুলো (\`expect(...).toBe(...)\`) পাস বা ফেইল রিপোর্ট দেয়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">Angular TestBed Mini Runner</h3>
  <button type="button" onclick="runTests()" style="padding:6px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;margin-bottom:10px;">Run 3 Unit Tests</button>
  <pre id="tstOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.6;">Click "Run 3 Unit Tests" to execute assertions...</pre>
</div>
<script>
  function expectEq(actual, expected) {
    if (actual !== expected) throw new Error('Expected ' + expected + ' but got ' + actual);
  }
  function runTests() {
    const cases = [
      ['CounterComponent increments signal()', () => { let c = 0; c += 1; expectEq(c, 1); }],
      ['CartService computes total()', () => { const tot = 250 * 3; expectEq(tot, 750); }],
      ['noSpacesValidator rejects spaces', () => { const ok = 'naiem dev'.includes(' '); expectEq(ok, true); }]
    ];
    const lines = cases.map(([name, fn]) => {
      try { fn(); return '✓ PASS  ' + name; }
      catch (err) { return '✕ FAIL  ' + name + ' -> ' + err.message; }
    });
    lines.push('\\nSummary: ' + cases.length + '/' + cases.length + ' passed (4ms)');
    document.getElementById('tstOut').textContent = lines.join('\\n');
  }
</script>
\`\`\`

[[tip]]
কোনো কম্পোনেন্টে Signal \`input()\` মান সেট করে টেস্ট করতে \`fixture.componentRef.setInput('title', 'Hello')\` ব্যবহার করো—তারপর \`fixture.detectChanges()\` কল করো।
[[/tip]]

[[note]]
Angular 19+-এর CLI-তে \`ng test\` দিয়ে Jasmine ছাড়াও আধুনিক টিমগুলো দ্রুতগতির **Vitest** টেস্ট রানার ব্যবহার করতে পারে।
[[/note]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Automated **unit tests** verify your services, signals, and templates in milliseconds—catching regressions before they reach production. Angular ships \`TestBed\` and \`HttpTestingController\`, working smoothly with Jasmine or modern runners like Vitest.

## 1. Testing a Standalone Component with \`TestBed\`

\`\`\`ts
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  it('increments count on button click', async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent]
    }).compileComponents();

    const fixture = TestBed.createComponent(CounterComponent);
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button'));
    btn.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('1');
  });
});
\`\`\`

## 2. Mocking HTTP Calls with \`HttpTestingController\`

\`\`\`ts
const req = httpMock.expectOne('/api/courses');
expect(req.request.method).toBe('GET');
req.flush([{ id: 1, title: 'Angular 19' }]);
\`\`\`

## TryIt: Live Mini Unit Test Runner

Click **Run 3 Unit Tests** to execute assertions against simulated signals, derived state, and validators:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 8px;color:#b91c1c;">Angular TestBed Mini Runner</h3>
  <button type="button" onclick="runTests()" style="padding:6px 12px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;font-weight:700;cursor:pointer;margin-bottom:10px;">Run 3 Unit Tests</button>
  <pre id="tstOut" style="margin:0;padding:10px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;line-height:1.6;">Click "Run 3 Unit Tests" to execute assertions...</pre>
</div>
<script>
  function expectEq(actual, expected) {
    if (actual !== expected) throw new Error('Expected ' + expected + ' but got ' + actual);
  }
  function runTests() {
    const cases = [
      ['CounterComponent increments signal()', () => { let c = 0; c += 1; expectEq(c, 1); }],
      ['CartService computes total()', () => { const tot = 250 * 3; expectEq(tot, 750); }],
      ['noSpacesValidator rejects spaces', () => { const ok = 'naiem dev'.includes(' '); expectEq(ok, true); }]
    ];
    const lines = cases.map(([name, fn]) => {
      try { fn(); return '✓ PASS  ' + name; }
      catch (err) { return '✕ FAIL  ' + name + ' -> ' + err.message; }
    });
    lines.push('\\nSummary: ' + cases.length + '/' + cases.length + ' passed (4ms)');
    document.getElementById('tstOut').textContent = lines.join('\\n');
  }
</script>
\`\`\`

[[tip]]
Set signal \`input()\` values in component tests with \`fixture.componentRef.setInput('title', 'Hello')\` followed by \`fixture.detectChanges()\`.
[[/tip]]

[[note]]
Keep pure business logic inside plain functions or Signal services so most tests execute fast without compiling templates.
[[/note]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইউনিট টেস্টে কোনো কম্পোনেন্টের Signal `input()`-এ নতুন মান পাস করার সঠিক উপায় কোনটি?',
        questionEn: 'How should you pass a new value into a component’s signal `input()` during a unit test?',
        explanationBn: '`fixture.componentRef.setInput("name", value)` কল করে তারপর `fixture.detectChanges()` চালাতে হয়।',
        explanationEn: 'Use `fixture.componentRef.setInput("prop", value)` followed by `fixture.detectChanges()`.',
        options: [
          { textBn: 'fixture.componentRef.setInput(...)', textEn: 'fixture.componentRef.setInput(...)', isCorrect: true },
          { textBn: 'component.input = value', textEn: 'component.input = value', isCorrect: false },
          { textBn: 'fixture.setSignal(...)', textEn: 'fixture.setSignal(...)', isCorrect: false },
          { textBn: 'TestBed.pushInput(...)', textEn: 'TestBed.pushInput(...)', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'সার্ভিস টেস্ট করার সময় আসল ব্যাকএন্ড API কল না করে মক রেসপন্স দিতে কোনটি ব্যবহার করবে?',
        questionEn: 'Which utility intercepts and mocks outgoing `HttpClient` requests in Angular unit tests?',
        explanationBn: '`provideHttpClientTesting()` ও `HttpTestingController` ব্যবহার করে `req.flush(...)` দিয়ে মক ডেটা পাঠানো হয়।',
        explanationEn: '`HttpTestingController` (with `provideHttpClientTesting()`) lets you assert requests and call `req.flush(...)`.',
        options: [
          { textBn: 'HttpTestingController', textEn: 'HttpTestingController', isCorrect: true },
          { textBn: 'RouterTestingPipe', textEn: 'RouterTestingPipe', isCorrect: false },
          { textBn: 'MockInterceptorModule', textEn: 'MockInterceptorModule', isCorrect: false },
          { textBn: 'FakeFetchPipe', textEn: 'FakeFetchPipe', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'task-tracker-project',
    groupKey: 'angular-pro',
    sortOrder: 25,
    isSinglePage: true,
    titleBn: 'Capstone: Modern Angular Task & Expense Tracker',
    titleEn: 'Capstone: Modern Angular Task & Expense Tracker',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন! তুমি ২৫ অধ্যায়ের **Modern Angular 19+** কোর্সের একদম শেষ প্রান্তে পৌঁছে গেছো! এই ক্যাপস্টোন প্রজেক্টে আমরা **Standalone Components, Signals (\`signal\`, \`computed\`, \`effect\`), Built-in Control Flow (\`@if\`, \`@for\`), Reactive Forms ও \`localStorage\`** একসাথে জুড়ে একটি পূর্ণাঙ্গ **Task & Expense Tracker** তৈরি করব।

## প্রজেক্টের মূল আর্কিটেকচার (Angular 19+)

\`\`\`ts
import { Injectable, signal, computed, effect } from '@angular/core';

export interface TrackerItem {
  id: number;
  title: string;
  amount: number;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TrackerStore {
  private readonly _items = signal<TrackerItem[]>(
    JSON.parse(localStorage.getItem('ng_tracker') ?? '[]')
  );
  readonly filter = signal<'all' | 'active' | 'done'>('all');

  readonly filteredItems = computed(() => {
    const f = this.filter();
    return this._items().filter(i => (f === 'all' ? true : f === 'done' ? i.done : !i.done));
  });

  readonly totalSpent = computed(() =>
    this._items().reduce((sum, i) => sum + i.amount, 0)
  );

  constructor() {
    effect(() => localStorage.setItem('ng_tracker', JSON.stringify(this._items())));
  }

  add(title: string, amount: number) {
    this._items.update(list => [{ id: Date.now(), title, amount, done: false }, ...list]);
  }

  toggle(id: number) {
    this._items.update(list => list.map(i => (i.id === id ? { ...i, done: !i.done } : i)));
  }

  remove(id: number) {
    this._items.update(list => list.filter(i => i.id !== id));
  }
}
\`\`\`

## TryIt: পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ Task & Expense Tracker

নিচে নতুন টাস্ক/খরচ যোগ করো, **All / Active / Done** দিয়ে ফিল্টার করো, চেকবক্সে টিক দাও, আর দেখো **মোট খরচ (৳)** ও **বাকি বাজেট** কীভাবে রিয়েল-টাইমে আপডেট হয়!

\`\`\`html
<div style="max-width:500px;padding:18px;border:1px solid #cbd5e1;border-radius:14px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <h3 style="margin:0;color:#b91c1c;">Angular Task & Expense Tracker</h3>
    <span style="padding:3px 9px;background:#0f172a;color:#e2e8f0;border-radius:99px;font-size:11px;">Budget: ৳5,000</span>
  </div>
  <form onsubmit="addCapItem(event)" style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
    <input id="capTitle" type="text" placeholder="টাস্ক বা খরচের নাম..." style="flex:1;min-width:160px;padding:7px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:7px;" />
    <input id="capAmt" type="number" min="0" value="0" placeholder="৳" style="width:82px;padding:7px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:7px;" />
    <button type="submit" style="padding:7px 13px;background:#dc2626;color:#ffffff;border:none;border-radius:7px;font-weight:700;cursor:pointer;">+ যোগ</button>
  </form>
  <div style="display:flex;gap:6px;margin-bottom:10px;">
    <button id="cf-all" type="button" onclick="setCapFilter('all')" style="padding:4px 10px;border:none;border-radius:6px;font-size:12px;cursor:pointer;">All</button>
    <button id="cf-active" type="button" onclick="setCapFilter('active')" style="padding:4px 10px;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Active</button>
    <button id="cf-done" type="button" onclick="setCapFilter('done')" style="padding:4px 10px;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Done</button>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;font-size:13px;">
    <div style="padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">মোট খরচ: <strong id="capSpent" style="color:#0284c7;">৳0</strong></div>
    <div style="padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">বাকি বাজেট: <strong id="capLeft" style="color:#15803d;">৳5,000</strong></div>
  </div>
  <ul id="capList" style="margin:0;padding:0;list-style:none;display:grid;gap:6px;"></ul>
</div>
<script>
  const BUDGET = 5000;
  let capFilter = 'all';
  let capItems = [
    { id: 1, title: 'Domain Renewal', amount: 1200, done: true },
    { id: 2, title: 'UI Design Kit', amount: 850, done: false }
  ];
  function renderCap() {
    ['all', 'active', 'done'].forEach(k => {
      const b = document.getElementById('cf-' + k);
      b.style.background = capFilter === k ? '#0284c7' : '#e2e8f0';
      b.style.color = capFilter === k ? '#ffffff' : '#0f172a';
    });
    const spent = capItems.reduce((s, i) => s + i.amount, 0);
    const left = BUDGET - spent;
    document.getElementById('capSpent').textContent = '৳' + spent;
    const leftEl = document.getElementById('capLeft');
    leftEl.textContent = '৳' + left;
    leftEl.style.color = left < 0 ? '#b91c1c' : '#15803d';

    const ul = document.getElementById('capList');
    ul.innerHTML = '';
    const view = capItems.filter(i => capFilter === 'all' ? true : capFilter === 'done' ? i.done : !i.done);
    if (view.length === 0) {
      const empty = document.createElement('li');
      empty.textContent = 'কোনো আইটেম পাওয়া যায়নি।';
      empty.style.cssText = 'padding:10px;text-align:center;color:#64748b;font-size:13px;';
      ul.appendChild(empty);
      return;
    }
    view.forEach(i => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;gap:8px;';
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;';
      const chk = document.createElement('input');
      chk.type = 'checkbox'; chk.checked = i.done;
      chk.onchange = () => { i.done = !i.done; renderCap(); };
      const txt = document.createElement('span');
      txt.textContent = i.title + ' (৳' + i.amount + ')';
      if (i.done) txt.style.textDecoration = 'line-through';
      lbl.append(chk, txt);
      const del = document.createElement('button');
      del.type = 'button'; del.textContent = '×';
      del.style.cssText = 'padding:2px 8px;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:5px;cursor:pointer;font-weight:700;';
      del.onclick = () => { capItems = capItems.filter(x => x.id !== i.id); renderCap(); };
      li.append(lbl, del);
      ul.appendChild(li);
    });
  }
  function addCapItem(e) {
    e.preventDefault();
    const tEl = document.getElementById('capTitle');
    const aEl = document.getElementById('capAmt');
    const t = tEl.value.trim();
    if (!t) return;
    capItems.unshift({ id: Date.now(), title: t, amount: Math.max(0, Number(aEl.value) || 0), done: false });
    tEl.value = ''; aEl.value = '0';
    renderCap();
  }
  function setCapFilter(f) { capFilter = f; renderCap(); }
  renderCap();
</script>
\`\`\`

[[important]]
**কোর্স সমাপ্তি চেকলিস্ট:** এখন তুমি আধুনিক Angular 19+-এর Standalone Components, Signals, Control Flow, Pipes, Inputs/Outputs, Forms, DI, RxJS, Interceptors, Router, \`@defer\`, OnPush ও Unit Testing—সবকিছুতেই দক্ষ!
[[/important]]

## চূড়ান্ত যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Congratulations on reaching the final capstone of **Modern Angular 19+**! Here we bring together **Standalone Components, Signals (\`signal\`, \`computed\`, \`effect\`), Built-in Control Flow (\`@if\`, \`@for\`), Reactive Forms, and \`localStorage\`** into a working **Task & Expense Tracker**.

## Core Signal Store Architecture

\`\`\`ts
import { Injectable, signal, computed, effect } from '@angular/core';

export interface TrackerItem {
  id: number;
  title: string;
  amount: number;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TrackerStore {
  private readonly _items = signal<TrackerItem[]>(
    JSON.parse(localStorage.getItem('ng_tracker') ?? '[]')
  );
  readonly filter = signal<'all' | 'active' | 'done'>('all');

  readonly filteredItems = computed(() => {
    const f = this.filter();
    return this._items().filter(i => (f === 'all' ? true : f === 'done' ? i.done : !i.done));
  });

  readonly totalSpent = computed(() =>
    this._items().reduce((sum, i) => sum + i.amount, 0)
  );

  constructor() {
    effect(() => localStorage.setItem('ng_tracker', JSON.stringify(this._items())));
  }

  add(title: string, amount: number) {
    this._items.update(list => [{ id: Date.now(), title, amount, done: false }, ...list]);
  }

  toggle(id: number) {
    this._items.update(list => list.map(i => (i.id === id ? { ...i, done: !i.done } : i)));
  }

  remove(id: number) {
    this._items.update(list => list.filter(i => i.id !== id));
  }
}
\`\`\`

## TryIt: Full Interactive Task & Expense Tracker

Add tasks/expenses, switch between **All / Active / Done** filters, toggle completion, and watch total spend and remaining budget recompute live:

\`\`\`html
<div style="max-width:500px;padding:18px;border:1px solid #cbd5e1;border-radius:14px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
    <h3 style="margin:0;color:#b91c1c;">Angular Task & Expense Tracker</h3>
    <span style="padding:3px 9px;background:#0f172a;color:#e2e8f0;border-radius:99px;font-size:11px;">Budget: ৳5,000</span>
  </div>
  <form onsubmit="addCapItem(event)" style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
    <input id="capTitle" type="text" placeholder="Task or expense..." style="flex:1;min-width:160px;padding:7px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:7px;" />
    <input id="capAmt" type="number" min="0" value="0" placeholder="৳" style="width:82px;padding:7px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:7px;" />
    <button type="submit" style="padding:7px 13px;background:#dc2626;color:#ffffff;border:none;border-radius:7px;font-weight:700;cursor:pointer;">+ Add</button>
  </form>
  <div style="display:flex;gap:6px;margin-bottom:10px;">
    <button id="cf-all" type="button" onclick="setCapFilter('all')" style="padding:4px 10px;border:none;border-radius:6px;font-size:12px;cursor:pointer;">All</button>
    <button id="cf-active" type="button" onclick="setCapFilter('active')" style="padding:4px 10px;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Active</button>
    <button id="cf-done" type="button" onclick="setCapFilter('done')" style="padding:4px 10px;border:none;border-radius:6px;font-size:12px;cursor:pointer;">Done</button>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;font-size:13px;">
    <div style="padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">Spent: <strong id="capSpent" style="color:#0284c7;">৳0</strong></div>
    <div style="padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">Remaining: <strong id="capLeft" style="color:#15803d;">৳5,000</strong></div>
  </div>
  <ul id="capList" style="margin:0;padding:0;list-style:none;display:grid;gap:6px;"></ul>
</div>
<script>
  const BUDGET = 5000;
  let capFilter = 'all';
  let capItems = [
    { id: 1, title: 'Domain Renewal', amount: 1200, done: true },
    { id: 2, title: 'UI Design Kit', amount: 850, done: false }
  ];
  function renderCap() {
    ['all', 'active', 'done'].forEach(k => {
      const b = document.getElementById('cf-' + k);
      b.style.background = capFilter === k ? '#0284c7' : '#e2e8f0';
      b.style.color = capFilter === k ? '#ffffff' : '#0f172a';
    });
    const spent = capItems.reduce((s, i) => s + i.amount, 0);
    const left = BUDGET - spent;
    document.getElementById('capSpent').textContent = '৳' + spent;
    const leftEl = document.getElementById('capLeft');
    leftEl.textContent = '৳' + left;
    leftEl.style.color = left < 0 ? '#b91c1c' : '#15803d';

    const ul = document.getElementById('capList');
    ul.innerHTML = '';
    const view = capItems.filter(i => capFilter === 'all' ? true : capFilter === 'done' ? i.done : !i.done);
    if (view.length === 0) {
      const empty = document.createElement('li');
      empty.textContent = 'No matching items found.';
      empty.style.cssText = 'padding:10px;text-align:center;color:#64748b;font-size:13px;';
      ul.appendChild(empty);
      return;
    }
    view.forEach(i => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;gap:8px;';
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;';
      const chk = document.createElement('input');
      chk.type = 'checkbox'; chk.checked = i.done;
      chk.onchange = () => { i.done = !i.done; renderCap(); };
      const txt = document.createElement('span');
      txt.textContent = i.title + ' (৳' + i.amount + ')';
      if (i.done) txt.style.textDecoration = 'line-through';
      lbl.append(chk, txt);
      const del = document.createElement('button');
      del.type = 'button'; del.textContent = '×';
      del.style.cssText = 'padding:2px 8px;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:5px;cursor:pointer;font-weight:700;';
      del.onclick = () => { capItems = capItems.filter(x => x.id !== i.id); renderCap(); };
      li.append(lbl, del);
      ul.appendChild(li);
    });
  }
  function addCapItem(e) {
    e.preventDefault();
    const tEl = document.getElementById('capTitle');
    const aEl = document.getElementById('capAmt');
    const t = tEl.value.trim();
    if (!t) return;
    capItems.unshift({ id: Date.now(), title: t, amount: Math.max(0, Number(aEl.value) || 0), done: false });
    tEl.value = ''; aEl.value = '0';
    renderCap();
  }
  function setCapFilter(f) { capFilter = f; renderCap(); }
  renderCap();
</script>
\`\`\`

[[important]]
**Course Complete:** You now have hands-on mastery across modern Angular 19+—Standalone Components, Signals, Control Flow, Pipes, Forms, DI, RxJS, Interceptors, Router, \`@defer\`, OnPush, and Testing.
[[/important]]

## Final Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`TrackerStore`-এ `_items()` বদলালে `totalSpent` স্বয়ংক্রিয়ভাবে আপডেট ও মেমোরাইজ করার জন্য কোন Signal API ব্যবহৃত হয়েছে?',
        questionEn: 'Which Signal primitive derives and memoizes `totalSpent` automatically whenever `_items()` changes?',
        explanationBn: '`computed(() => this._items().reduce(...))` ডিপেন্ডেন্সি বদলালেই কেবল পুনরায় হিসাব হয়।',
        explanationEn: '`computed()` memoizes derived state and updates lazily whenever `_items()` changes.',
        options: [
          { textBn: 'computed()', textEn: 'computed()', isCorrect: true },
          { textBn: 'output()', textEn: 'output()', isCorrect: false },
          { textBn: 'viewChild()', textEn: 'viewChild()', isCorrect: false },
          { textBn: 'inject()', textEn: 'inject()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'আইটেম তালিকা বদলানোর সাথে সাথে `localStorage`-এ অটো-সেভ করার জন্য কোন API ব্যবহার করা হয়েছে?',
        questionEn: 'Which Signal primitive runs the `localStorage.setItem()` side effect whenever `_items()` updates?',
        explanationBn: '`effect()`-এর ভেতরে `_items()` পড়লে যেকোনো পরিবর্তনে স্বয়ংক্রিয়ভাবে `localStorage` সিঙ্ক হয়।',
        explanationEn: '`effect()` tracks `_items()` and persists updates automatically as a side effect.',
        options: [
          { textBn: 'effect()', textEn: 'effect()', isCorrect: true },
          { textBn: 'model()', textEn: 'model()', isCorrect: false },
          { textBn: 'input()', textEn: 'input()', isCorrect: false },
          { textBn: 'pipe()', textEn: 'pipe()', isCorrect: false },
        ],
      },
    ],
  },
]
