import type { AngularChapterDef } from './types'

export const ANGULAR_BATCH_03: AngularChapterDef[] = [
  {
    slug: 'content-projection',
    groupKey: 'angular-components',
    sortOrder: 11,
    titleBn: 'Content Projection (<ng-content>)',
    titleEn: 'Content Projection (<ng-content>)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি খালি ছবির ফ্রেমের কথা ভাবো—ফ্রেমের নকশা ও বর্ডার একই থাকে, কিন্তু ভেতরে তুমি কখনো পরিবারের ছবি, কখনো সার্টিফিকেট, আবার কখনো পোস্টার বসাতে পারো! Angular-এ ঠিক এইভাবে একটি পুনর্ব্যবহারযোগ্য কার্ড, মডাল বা অ্যাকর্ডিয়ান কম্পোনেন্টের ভেতরে বাইরে থেকে যেকোনো HTML বা কম্পোনেন্ট বসানোর কৌশলকে বলে **Content Projection (\`<ng-content>\`)**।

React-এর \`children\` বা Vue-এর \`<slot>\`-এর মতোই Angular দেয় শক্তিশালী সিঙ্গেল-স্লট ও মাল্টি-স্লট প্রোজেকশন!

## ১. সিঙ্গেল-স্লট ও Fallback Content

আধুনিক Angular 18/19+-এ কোনো কনটেন্ট না পাঠালে দেখানোর জন্য সরাসরি \`<ng-content>\`-এর ভেতরেই **fallback content** লেখা যায়:

\`\`\`ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-panel',
  template: \`
    <section class="panel">
      <ng-content>এখনো কোনো কনটেন্ট দেওয়া হয়নি।</ng-content>
    </section>
  \`
})
export class PanelComponent {}
\`\`\`

## ২. মাল্টি-স্লট প্রোজেকশন (\`select\`)

একটি কার্ডের আলাদা **হেডার**, **বডি** ও **ফুটার** রাখতে \`select\` অ্যাট্রিবিউট ব্যবহার করো:

\`\`\`ts
@Component({
  selector: 'app-card',
  template: \`
    <article class="card">
      <header class="card-head">
        <ng-content select="[card-header]" />
      </header>
      <div class="card-body">
        <ng-content /> <!-- বাকি সব ডিফল্ট কনটেন্ট -->
      </div>
      <footer class="card-foot">
        <ng-content select="[card-footer]">
          <small>ডিফল্ট ফুটার</small>
        </ng-content>
      </footer>
    </article>
  \`
})
export class CardComponent {}
\`\`\`

ব্যবহার:

\`\`\`html
<app-card>
  <h3 card-header>প্রো মেম্বারশিপ</h3>
  <p>সকল প্রিমিয়াম কোর্স ও প্রজেক্টে আজীবন এক্সেস।</p>
  <button card-footer>এখনই শুরু করো</button>
</app-card>
\`\`\`

## TryIt: লাইভ মাল্টি-স্লট \`<ng-content>\` বিল্ডার

নিচের চেকবক্সগুলো চালু/বন্ধ করে দেখো কীভাবে প্রতিটি স্লটে কনটেন্ট প্রোজেক্ট হয় এবং খালি রাখলে **fallback content** স্বয়ংক্রিয়ভাবে চলে আসে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">&lt;ng-content&gt; Slot Preview</h3>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;font-size:13px;">
    <label><input id="cpHead" type="checkbox" checked onchange="renderCard()" /> Header Slot</label>
    <label><input id="cpBody" type="checkbox" checked onchange="renderCard()" /> Body Slot</label>
    <label><input id="cpFoot" type="checkbox" checked onchange="renderCard()" /> Footer Slot</label>
  </div>
  <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;">
    <div id="slotHead" style="padding:10px 14px;background:#fee2e2;color:#7f1d1d;font-weight:700;"></div>
    <div id="slotBody" style="padding:12px 14px;font-size:14px;color:#0f172a;"></div>
    <div id="slotFoot" style="padding:8px 14px;background:#f1f5f9;color:#334155;font-size:12px;text-align:right;"></div>
  </div>
</div>
<script>
  function renderCard() {
    const h = document.getElementById('cpHead').checked;
    const b = document.getElementById('cpBody').checked;
    const f = document.getElementById('cpFoot').checked;
    document.getElementById('slotHead').textContent = h ? 'প্রো মেম্বারশিপ ([card-header])' : 'Fallback Header (কোনো হেডার পাঠানো হয়নি)';
    document.getElementById('slotBody').textContent = b ? 'সব আধুনিক Angular কোর্স, কুইজ ও প্রজেক্ট এখানে প্রোজেক্ট হয়েছে।' : 'Fallback Body: এখানে কনটেন্ট বসাও।';
    document.getElementById('slotFoot').textContent = f ? '[card-footer] → এখনই ভর্তি হও' : 'ডিফল্ট ফুটার (Fallback)';
  }
  renderCard();
</script>
\`\`\`

## \`ngProjectAs\` দিয়ে র‍্যাপার ক্লিন রাখা

যদি কোনো এলিমেন্টকে \`<ng-container>\` দিয়ে র‍্যাপ করে নির্দিষ্ট স্লটে পাঠাতে চাও, তাহলে \`ngProjectAs="[card-header]"\` লিখে দাও—এতে DOM-এ অপ্রয়োজনীয় \`<div>\` যোগ হয় না!

[[note]]
Angular-এ **\`select\` অ্যাট্রিবিউট** সাধারণ CSS সিলেক্টর সমর্থন করে—যেমন ট্যাগ (\`h3\`), ক্লাস (\`.actions\`), বা অ্যাট্রিবিউট (\`[card-footer]\`)।
[[/note]]

[[tip]]
প্রোজেক্ট করা চাইল্ড কম্পোনেন্টের রেফারেন্স ধরতে আধুনিক Angular-এ **\`contentChild()\`** ও **\`contentChildren()\`** Signal Query ব্যবহার করো।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Think of an empty picture frame: the border stays identical, while the artwork inside changes whenever you want. In Angular, **Content Projection (\`<ng-content>\`)** lets you build reusable shells—cards, dialogs, tabs, panels—and pass custom HTML or child components directly from the caller.

It is Angular’s counterpart to React’s \`children\` and Vue’s \`<slot>\`, with built-in CSS selector routing for multiple slots.

## 1. Single-Slot Projection & Fallback Content

In modern Angular 18/19+, anything placed directly inside \`<ng-content>\` renders as **fallback content** when the caller omits projection:

\`\`\`ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-panel',
  template: \`
    <section class="panel">
      <ng-content>No content provided yet.</ng-content>
    </section>
  \`
})
export class PanelComponent {}
\`\`\`

## 2. Multi-Slot Projection with \`select\`

\`\`\`ts
@Component({
  selector: 'app-card',
  template: \`
    <article class="card">
      <header class="card-head">
        <ng-content select="[card-header]" />
      </header>
      <div class="card-body">
        <ng-content /> <!-- default catch-all slot -->
      </div>
      <footer class="card-foot">
        <ng-content select="[card-footer]">
          <small>Default footer</small>
        </ng-content>
      </footer>
    </article>
  \`
})
export class CardComponent {}
\`\`\`

Using the card component:

\`\`\`html
<app-card>
  <h3 card-header>Pro Membership</h3>
  <p>Full access to all interactive modules and projects.</p>
  <button card-footer>Get Started</button>
</app-card>
\`\`\`

## TryIt: Live Multi-Slot \`<ng-content>\` Builder

Toggle each projected slot below to see how default fallback content takes over when a slot is empty:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">&lt;ng-content&gt; Slot Preview</h3>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;font-size:13px;">
    <label><input id="cpHead" type="checkbox" checked onchange="renderCard()" /> Header Slot</label>
    <label><input id="cpBody" type="checkbox" checked onchange="renderCard()" /> Body Slot</label>
    <label><input id="cpFoot" type="checkbox" checked onchange="renderCard()" /> Footer Slot</label>
  </div>
  <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;">
    <div id="slotHead" style="padding:10px 14px;background:#fee2e2;color:#7f1d1d;font-weight:700;"></div>
    <div id="slotBody" style="padding:12px 14px;font-size:14px;color:#0f172a;"></div>
    <div id="slotFoot" style="padding:8px 14px;background:#f1f5f9;color:#334155;font-size:12px;text-align:right;"></div>
  </div>
</div>
<script>
  function renderCard() {
    const h = document.getElementById('cpHead').checked;
    const b = document.getElementById('cpBody').checked;
    const f = document.getElementById('cpFoot').checked;
    document.getElementById('slotHead').textContent = h ? 'Pro Membership ([card-header])' : 'Fallback Header (no slot passed)';
    document.getElementById('slotBody').textContent = b ? 'All modern Angular modules, quizzes, and sandboxes projected here.' : 'Fallback Body: pass default content.';
    document.getElementById('slotFoot').textContent = f ? '[card-footer] → Get Started' : 'Default Footer (Fallback)';
  }
  renderCard();
</script>
\`\`\`

## Routing Wrappers with \`ngProjectAs\`

When grouping multiple nodes inside \`<ng-container>\`, add \`ngProjectAs="[card-header]"\` so Angular routes them into the matching slot without adding an extra DOM wrapper.

[[note]]
The \`select\` attribute accepts standard CSS selectors such as element names (\`h3\`), classes (\`.actions\`), or attributes (\`[card-footer]\`).
[[/note]]

[[tip]]
To query projected child components or directives inside TypeScript, prefer the signal-based **\`contentChild()\`** and **\`contentChildren()\`** queries.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'মাল্টি-স্লট `<ng-content>` ব্যবহারে নির্দিষ্ট এলিমেন্টকে সঠিক জায়গায় পাঠানোর জন্য কোন অ্যাট্রিবিউট লেখা হয়?',
        questionEn: 'Which attribute routes matching projected elements into a specific `<ng-content>` slot?',
        explanationBn: '`select` অ্যাট্রিবিউটে CSS সিলেক্টর (যেমন `[card-footer]` বা `.header`) দিলে কেবল মিলে যাওয়া এলিমেন্টই সেই স্লটে বসে।',
        explanationEn: 'Use `select="..."` with a CSS selector on `<ng-content>` to target named slots.',
        options: [
          { textBn: 'select', textEn: 'select', isCorrect: true },
          { textBn: 'slotName', textEn: 'slotName', isCorrect: false },
          { textBn: 'projectTo', textEn: 'projectTo', isCorrect: false },
          { textBn: 'target', textEn: 'target', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'প্যারেন্ট যদি `<app-panel></app-panel>` খালি পাঠায়, তবে আধুনিক Angular-এ fallback টেক্সট কোথায় লিখবে?',
        questionEn: 'In modern Angular 18/19+, where do you place fallback content when no projection is provided?',
        explanationBn: 'সরাসরি `<ng-content>ডিফল্ট টেক্সট</ng-content>` ট্যাগের ভেতরেই fallback কনটেন্ট লেখা যায়।',
        explanationEn: 'Place default markup directly between `<ng-content>` and `</ng-content>`.',
        options: [
          { textBn: 'সরাসরি <ng-content>...</ng-content> এর ভেতরে', textEn: 'Directly inside <ng-content>...</ng-content>', isCorrect: true },
          { textBn: 'কেবলমাত্র ngOnInit()-এর ভেতরে', textEn: 'Inside ngOnInit() as a string return', isCorrect: false },
          { textBn: 'app.config.ts ফাইলে', textEn: 'Inside app.config.ts providers', isCorrect: false },
          { textBn: 'Fallback সমর্থিত নয়', textEn: 'Fallback content is not supported', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'directives-custom',
    groupKey: 'angular-components',
    sortOrder: 12,
    titleBn: 'Attribute ও Structural Directives',
    titleEn: 'Attribute & Structural Directives',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটি বাড়ির দেয়ালের রঙ বা সুইচ বদলাতে চাও—এর জন্য নতুন একটি বাড়ি (Component) বানানোর দরকার নেই! শুধু বাড়তি একটি আচরণ বা স্টাইল জুড়ে দিলেই চলে। Angular-এ কোনো বিদ্যমান HTML এলিমেন্ট বা কম্পোনেন্টে অতিরিক্ত **আচরণ, স্টাইল বা ইভেন্ট** যোগ করার টুল হলো **Custom Directive (\`@Directive\`)**!

## ২ ধরনের Directive

| ধরন | কাজ | উদাহরণ |
|---|---|---|
| **Attribute Directive** | বিদ্যমান এলিমেন্টের চেহারা বা আচরণ বদলায় | \`[appHighlight]\`, \`[ngClass]\`, \`[disabled]\` |
| **Structural Directive** | DOM-এ এলিমেন্ট যোগ বা সরিয়ে দেয় (\`TemplateRef\`) | কাস্টম \`*appHasRole\` (সাধারণ কাজে বিল্ট-ইন \`@if\`/\`@for\` যথেষ্ট) |

## আধুনিক Attribute Directive (\`host\` + \`input()\` + \`signal\`)

আধুনিক Angular স্টাইল গাইডে পুরোনো \`@HostListener\` / \`@HostBinding\`-এর চেয়ে \`@Directive({ host: { ... } })\` বেশি পরিষ্কার ও দ্রুত:

\`\`\`ts
import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'isHovered() ? color() : "transparent"',
    '[style.transition]': '"background-color 180ms ease"',
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)'
  }
})
export class HighlightDirective {
  color = input('#fef08a', { alias: 'appHighlight' });
  protected isHovered = signal(false);
}
\`\`\`

টেমপ্লেটে ব্যবহার:

\`\`\`html
<p appHighlight="#dbeafe">এই লাইনে মাউস আনলে হালকা নীল হবে!</p>
<p [appHighlight]="'#dcfce7'">আর এখানে হালকা সবুজ!</p>
\`\`\`

## TryIt: লাইভ \`[appHighlight]\` Directive স্যান্ডবক্স

নিচের রঙ বেছে নিয়ে কার্ডগুলোর ওপর মাউস নাড়াও বা ক্লিক করো—দেখো কীভাবে একই ডিরেক্টিভ আলাদা এলিমেন্টে ভিন্ন কনফিগারেশনে কাজ করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">[appHighlight] Directive Demo</h3>
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;font-size:13px;">
    <span>Highlight Color:</span>
    <button type="button" onclick="setHi('#fef08a')" style="padding:4px 10px;background:#fef08a;color:#0f172a;border:1px solid #eab308;border-radius:6px;cursor:pointer;">Yellow</button>
    <button type="button" onclick="setHi('#dbeafe')" style="padding:4px 10px;background:#dbeafe;color:#0f172a;border:1px solid #3b82f6;border-radius:6px;cursor:pointer;">Blue</button>
    <button type="button" onclick="setHi('#dcfce7')" style="padding:4px 10px;background:#dcfce7;color:#0f172a;border:1px solid #22c55e;border-radius:6px;cursor:pointer;">Green</button>
  </div>
  <div onmouseenter="this.style.background=hiColor" onmouseleave="this.style.background='#ffffff'" style="padding:10px 12px;margin-bottom:6px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;transition:background .18s;cursor:pointer;">
    Hover me → <code>&lt;div [appHighlight]="selectedColor"&gt;</code>
  </div>
  <div onmouseenter="this.style.background='#fee2e2'" onmouseleave="this.style.background='#ffffff'" style="padding:10px 12px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;transition:background .18s;cursor:pointer;">
    Hover me → <code>&lt;div appHighlight="#fee2e2"&gt;</code> (fixed red tint)
  </div>
  <div id="hiInfo" style="margin-top:8px;font-size:12px;color:#475569;">Active color input: #fef08a</div>
</div>
<script>
  let hiColor = '#fef08a';
  function setHi(c) {
    hiColor = c;
    document.getElementById('hiInfo').textContent = 'Active color input: ' + c;
  }
</script>
\`\`\`

[[important]]
**কবে \`@Component\` আর কবে \`@Directive\`?** যদি নিজস্ব HTML টেমপ্লেট ও UI থাকে তবে \`@Component\` বানাও; আর যদি শুধু বিদ্যমান এলিমেন্টে আচরণ (যেমন tooltip, autofocus, permission check, click-outside) যোগ করতে চাও তবে \`@Directive\` বানাও।
[[/important]]

[[tip]]
**Host Directives API:** আধুনিক Angular-এ \`hostDirectives: [HighlightDirective]\` লিখে একটি ডিরেক্টিভকে অন্য কম্পোনেন্টের ওপর সহজে কম্পোজ (reuse) করা যায়!
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `When you want to add reusable behavior—auto-focus, hover highlight, tooltip triggers, or click-outside detection—to an existing element, you do not need a brand-new component with its own HTML template. Use a **Custom Directive (\`@Directive\`)**.

## Two Categories of Directives

| Category | Responsibility | Examples |
|---|---|---|
| **Attribute Directive** | Modifies appearance or behavior of an existing element | \`[appHighlight]\`, \`[ngClass]\`, \`[disabled]\` |
| **Structural Directive** | Adds/removes DOM templates via \`TemplateRef\` | Custom \`*appHasRole\` (built-in \`@if\`/\`@for\` cover most cases) |

## Modern Attribute Directive (\`host\` + \`input()\` + \`signal\`)

Modern Angular recommends the \`host\` metadata object inside \`@Directive\` over \`@HostListener\` / \`@HostBinding\` decorators:

\`\`\`ts
import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'isHovered() ? color() : "transparent"',
    '[style.transition]': '"background-color 180ms ease"',
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)'
  }
})
export class HighlightDirective {
  color = input('#fef08a', { alias: 'appHighlight' });
  protected isHovered = signal(false);
}
\`\`\`

Using the directive on any element:

\`\`\`html
<p appHighlight="#dbeafe">Hover for soft blue highlight!</p>
<p [appHighlight]="'#dcfce7'">Hover for soft green highlight!</p>
\`\`\`

## TryIt: Live \`[appHighlight]\` Directive Sandbox

Pick a highlight color and hover over the two target elements to test parameterized directive behavior:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">[appHighlight] Directive Demo</h3>
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;font-size:13px;">
    <span>Highlight Color:</span>
    <button type="button" onclick="setHi('#fef08a')" style="padding:4px 10px;background:#fef08a;color:#0f172a;border:1px solid #eab308;border-radius:6px;cursor:pointer;">Yellow</button>
    <button type="button" onclick="setHi('#dbeafe')" style="padding:4px 10px;background:#dbeafe;color:#0f172a;border:1px solid #3b82f6;border-radius:6px;cursor:pointer;">Blue</button>
    <button type="button" onclick="setHi('#dcfce7')" style="padding:4px 10px;background:#dcfce7;color:#0f172a;border:1px solid #22c55e;border-radius:6px;cursor:pointer;">Green</button>
  </div>
  <div onmouseenter="this.style.background=hiColor" onmouseleave="this.style.background='#ffffff'" style="padding:10px 12px;margin-bottom:6px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;transition:background .18s;cursor:pointer;">
    Hover me → <code>&lt;div [appHighlight]="selectedColor"&gt;</code>
  </div>
  <div onmouseenter="this.style.background='#fee2e2'" onmouseleave="this.style.background='#ffffff'" style="padding:10px 12px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;transition:background .18s;cursor:pointer;">
    Hover me → <code>&lt;div appHighlight="#fee2e2"&gt;</code> (fixed red tint)
  </div>
  <div id="hiInfo" style="margin-top:8px;font-size:12px;color:#475569;">Active color input: #fef08a</div>
</div>
<script>
  let hiColor = '#fef08a';
  function setHi(c) {
    hiColor = c;
    document.getElementById('hiInfo').textContent = 'Active color input: ' + c;
  }
</script>
\`\`\`

[[important]]
**Component vs Directive:** Reach for \`@Component\` when you need a view template; reach for \`@Directive\` when augmenting existing elements with reusable behavior such as tooltips, auto-focus, or keyboard shortcuts.
[[/important]]

[[tip]]
Modern Angular’s **Directive Composition API** (\`hostDirectives: [HighlightDirective]\`) lets you attach directives directly onto components cleanly.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আধুনিক Angular স্টাইল গাইডে ডিরেক্টিভের হোস্ট এলিমেন্টে ইভেন্ট ও স্টাইল বাইন্ড করার সেরা উপায় কোনটি?',
        questionEn: 'What is the recommended modern way to bind events and styles to a directive’s host element?',
        explanationBn: '`@Directive({ host: { "(mouseenter)": "...", "[style.color]": "..." } })` সরাসরি মেটাডেটায় লিখলে কোড সংক্ষিপ্ত ও সহজে বিশ্লেষণযোগ্য থাকে।',
        explanationEn: 'Define host bindings and listeners inside the `host` metadata object of `@Directive`.',
        options: [
          { textBn: '@Directive-এর host মেটাডেটা অবজেক্টে', textEn: 'The host object inside @Directive metadata', isCorrect: true },
          { textBn: 'document.body.innerHTML দিয়ে', textEn: 'Mutating document.body.innerHTML', isCorrect: false },
          { textBn: 'app.routes.ts-এর ভেতরে', textEn: 'Inside app.routes.ts configuration', isCorrect: false },
          { textBn: 'কোনো Pipe ব্যবহার করে', textEn: 'Through a custom Pipe', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`@Component` ও `@Directive`-এর মূল পার্থক্য কী?',
        questionEn: 'What is the core difference between `@Component` and `@Directive` in Angular?',
        explanationBn: 'Component-এর নিজস্ব HTML টেমপ্লেট (view) থাকে, কিন্তু Directive বিদ্যমান এলিমেন্টের ওপর আচরণ বা স্টাইল যোগ করে।',
        explanationEn: 'A Component owns a view template, while a Directive attaches behavior or styling to existing elements.',
        options: [
          { textBn: 'Component-এর নিজস্ব টেমপ্লেট থাকে, Directive-এর থাকে না', textEn: 'Components have a template; directives enhance existing elements', isCorrect: true },
          { textBn: 'Directive-এ TypeScript ব্যবহার করা যায় না', textEn: 'Directives cannot use TypeScript', isCorrect: false },
          { textBn: 'Component শুধুমাত্র CSS ফাইল চালায়', textEn: 'Components only run CSS rules', isCorrect: false },
          { textBn: 'Directive শুধুমাত্র রাউটারে কাজ করে', textEn: 'Directives only work inside the router', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'template-forms',
    groupKey: 'angular-components',
    sortOrder: 13,
    titleBn: 'Template-Driven Forms ও Validation',
    titleEn: 'Template-Driven Forms & Validation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ছোট একটি লগইন, নিউজলেটার বা কন্টাক্ট ফর্মের জন্য ভারী ফর্ম-বিল্ডার কোড না লিখে সরাসরি HTML টেমপ্লেটেই ভ্যালিডেশন ও স্টেট ম্যানেজ করা যায়—Angular-এ একে বলে **Template-Driven Forms**!

এর জন্য \`@angular/forms\` থেকে **\`FormsModule\`** ইম্পোর্ট করলেই \`ngForm\`, \`ngModel\` ও বিল্ট-ইন ভ্যালিডেশন ফ্ল্যাগগুলো পাওয়া যায়।

## বাস্তব Template-Driven ফর্ম উদাহরণ

\`\`\`ts
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
  template: \`
    <form #f="ngForm" (ngSubmit)="submit(f)" novalidate>
      <label>নাম</label>
      <input name="name" [(ngModel)]="name" required minlength="2" #nameCtrl="ngModel" />
      @if (nameCtrl.invalid && (nameCtrl.touched || f.submitted)) {
        <small class="err">কমপক্ষে ২ অক্ষরের নাম দাও।</small>
      }

      <label>ইমেইল</label>
      <input name="email" type="email" [(ngModel)]="email" required email #emailCtrl="ngModel" />
      @if (emailCtrl.invalid && (emailCtrl.touched || f.submitted)) {
        <small class="err">সঠিক ইমেইল ঠিকানা দাও।</small>
      }

      <button type="submit" [disabled]="f.invalid">পাঠাও</button>
    </form>
  \`
})
export class ContactFormComponent {
  name = '';
  email = '';
  submittedText = signal('');

  submit(form: NgForm) {
    if (form.invalid) return;
    this.submittedText.set(\`স্বাগতম, \${this.name}!\`);
    form.resetForm();
  }
}
\`\`\`

## গুরুত্বপূর্ণ ফর্ম স্টেট ফ্ল্যাগ

| ফ্ল্যাগ | অর্থ |
|---|---|
| \`touched\` / \`untouched\` | ইউজার ফিল্ডে ক্লিক করে বেরিয়ে গেছে কি না |
| \`dirty\` / \`pristine\` | ইউজার ইনপুটের মান বদলেছে কি না |
| \`valid\` / \`invalid\` | সব ভ্যালিডেশন রুল পাস করেছে কি না |
| \`submitted\` | ফর্মটি অন্তত একবার সাবমিট চাপ দেওয়া হয়েছে কি না |

## TryIt: লাইভ Template-Driven ফর্ম ভ্যালিডেটর

নাম ও ইমেইল লিখে বা খালি রেখে ব্লার (blur) ও সাবমিট করে দেখো কীভাবে \`touched\`, \`dirty\` ও \`valid\` ফ্ল্যাগগুলো রিয়েল-টাইমে আপডেট হয়:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Template-Driven Form Simulator</h3>
  <form onsubmit="handleTfSubmit(event)" style="display:grid;gap:8px;">
    <div>
      <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Name (required, min 2 chars):</label>
      <input id="tfName" type="text" oninput="tfTouch('name', true)" onblur="tfTouch('name', false)" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
      <div id="tfNameErr" style="font-size:12px;color:#b91c1c;min-height:16px;"></div>
    </div>
    <div>
      <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Email (required, email):</label>
      <input id="tfEmail" type="email" oninput="tfTouch('email', true)" onblur="tfTouch('email', false)" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
      <div id="tfEmailErr" style="font-size:12px;color:#b91c1c;min-height:16px;"></div>
    </div>
    <button id="tfBtn" type="submit" style="padding:7px 14px;background:#dc2626;color:#ffffff;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Submit Form</button>
  </form>
  <div id="tfStatus" style="margin-top:8px;font-size:12px;color:#334155;"></div>
  <pre id="tfFlags" style="margin:6px 0 0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:11px;"></pre>
</div>
<script>
  const state = { touched: { name: false, email: false }, dirty: { name: false, email: false }, submitted: false };
  function tfTouch(field, isInput) {
    if (isInput) state.dirty[field] = true;
    else state.touched[field] = true;
    validateTf();
  }
  function validateTf() {
    const name = document.getElementById('tfName').value.trim();
    const email = document.getElementById('tfEmail').value.trim();
    const nameOk = name.length >= 2;
    const emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
    document.getElementById('tfNameErr').textContent = (!nameOk && (state.touched.name || state.submitted)) ? 'কমপক্ষে ২ অক্ষরের নাম দাও।' : '';
    document.getElementById('tfEmailErr').textContent = (!emailOk && (state.touched.email || state.submitted)) ? 'সঠিক ইমেইল দাও।' : '';
    const formValid = nameOk && emailOk;
    document.getElementById('tfFlags').textContent = JSON.stringify({
      valid: formValid,
      dirty: state.dirty.name || state.dirty.email,
      touched: state.touched.name || state.touched.email,
      submitted: state.submitted
    }, null, 2);
    return formValid;
  }
  function handleTfSubmit(e) {
    e.preventDefault();
    state.submitted = true;
    if (!validateTf()) {
      document.getElementById('tfStatus').textContent = 'Fix validation errors before submitting.';
      return;
    }
    const name = document.getElementById('tfName').value.trim();
    document.getElementById('tfStatus').textContent = 'Submitted cleanly! Welcome, ' + name + '!';
  }
  validateTf();
</script>
\`\`\`

[[warn]]
\`<form>\`-এর ভেতরে \`[(ngModel)]\` ব্যবহার করার সময় প্রতিটি ইনপুটে অবশ্যই ইউনিক **\`name\` অ্যাট্রিবিউট** দিতে হবে—নাহলে Angular রানটাইম এরর ছুড়ে দেবে!
[[/warn]]

[[tip]]
সবসময় \`<form novalidate>\` যোগ করো যাতে ব্রাউজারের ডিফল্ট পপআপ এরর বন্ধ থাকে এবং তোমার Angular এরর মেসেজগুলো সুন্দরভাবে দেখায়।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `For straightforward forms like logins, newsletter sign-ups, or contact widgets, **Template-Driven Forms** let you wire two-way bindings and validation directly in HTML with minimal TypeScript boilerplate.

Import **\`FormsModule\`** from \`@angular/forms\` to activate \`ngForm\`, \`ngModel\`, and Angular’s automatic validation state flags.

## Real-World Template-Driven Form

\`\`\`ts
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
  template: \`
    <form #f="ngForm" (ngSubmit)="submit(f)" novalidate>
      <label>Name</label>
      <input name="name" [(ngModel)]="name" required minlength="2" #nameCtrl="ngModel" />
      @if (nameCtrl.invalid && (nameCtrl.touched || f.submitted)) {
        <small class="err">Enter at least 2 characters.</small>
      }

      <label>Email</label>
      <input name="email" type="email" [(ngModel)]="email" required email #emailCtrl="ngModel" />
      @if (emailCtrl.invalid && (emailCtrl.touched || f.submitted)) {
        <small class="err">Enter a valid email address.</small>
      }

      <button type="submit" [disabled]="f.invalid">Send</button>
    </form>
  \`
})
export class ContactFormComponent {
  name = '';
  email = '';
  submittedText = signal('');

  submit(form: NgForm) {
    if (form.invalid) return;
    this.submittedText.set(\`Welcome, \${this.name}!\`);
    form.resetForm();
  }
}
\`\`\`

## Key Control & Form State Flags

| Flag | Meaning |
|---|---|
| \`touched\` / \`untouched\` | Whether the user focused and blurred the field |
| \`dirty\` / \`pristine\` | Whether the user modified the control’s value |
| \`valid\` / \`invalid\` | Whether all attached validation rules pass |
| \`submitted\` | Whether the form submit handler has fired |

## TryIt: Live Template-Driven Form Validator

Type, blur, or submit the form below to watch \`valid\`, \`dirty\`, \`touched\`, and \`submitted\` update in real time:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Template-Driven Form Simulator</h3>
  <form onsubmit="handleTfSubmit(event)" style="display:grid;gap:8px;">
    <div>
      <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Name (required, min 2 chars):</label>
      <input id="tfName" type="text" oninput="tfTouch('name', true)" onblur="tfTouch('name', false)" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
      <div id="tfNameErr" style="font-size:12px;color:#b91c1c;min-height:16px;"></div>
    </div>
    <div>
      <label style="display:block;font-size:12px;font-weight:700;margin-bottom:3px;">Email (required, email):</label>
      <input id="tfEmail" type="email" oninput="tfTouch('email', true)" onblur="tfTouch('email', false)" style="width:100%;box-sizing:border-box;padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
      <div id="tfEmailErr" style="font-size:12px;color:#b91c1c;min-height:16px;"></div>
    </div>
    <button id="tfBtn" type="submit" style="padding:7px 14px;background:#dc2626;color:#ffffff;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Submit Form</button>
  </form>
  <div id="tfStatus" style="margin-top:8px;font-size:12px;color:#334155;"></div>
  <pre id="tfFlags" style="margin:6px 0 0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:11px;"></pre>
</div>
<script>
  const state = { touched: { name: false, email: false }, dirty: { name: false, email: false }, submitted: false };
  function tfTouch(field, isInput) {
    if (isInput) state.dirty[field] = true;
    else state.touched[field] = true;
    validateTf();
  }
  function validateTf() {
    const name = document.getElementById('tfName').value.trim();
    const email = document.getElementById('tfEmail').value.trim();
    const nameOk = name.length >= 2;
    const emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
    document.getElementById('tfNameErr').textContent = (!nameOk && (state.touched.name || state.submitted)) ? 'Enter at least 2 characters.' : '';
    document.getElementById('tfEmailErr').textContent = (!emailOk && (state.touched.email || state.submitted)) ? 'Enter a valid email address.' : '';
    const formValid = nameOk && emailOk;
    document.getElementById('tfFlags').textContent = JSON.stringify({
      valid: formValid,
      dirty: state.dirty.name || state.dirty.email,
      touched: state.touched.name || state.touched.email,
      submitted: state.submitted
    }, null, 2);
    return formValid;
  }
  function handleTfSubmit(e) {
    e.preventDefault();
    state.submitted = true;
    if (!validateTf()) {
      document.getElementById('tfStatus').textContent = 'Fix validation errors before submitting.';
      return;
    }
    const name = document.getElementById('tfName').value.trim();
    document.getElementById('tfStatus').textContent = 'Submitted cleanly! Welcome, ' + name + '!';
  }
  validateTf();
</script>
\`\`\`

[[warn]]
Every input bound with \`[(ngModel)]\` inside a \`<form>\` **must** declare a unique \`name\` attribute so Angular can register the control inside \`NgForm\`.
[[/warn]]

[[tip]]
Add \`novalidate\` on your \`<form>\` tag to disable inconsistent native browser bubbles and render your own styled Angular error messages.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`<form>`-এর ভেতরে `[(ngModel)]` ব্যবহার করার সময় প্রতিটি ইনপুটে কোন অ্যাট্রিবিউটটি বাধ্যতামূলক?',
        questionEn: 'Which attribute is required on every input using `[(ngModel)]` inside a `<form>`?',
        explanationBn: '`name` অ্যাট্রিবিউট ছাড়া Angular কন্ট্রোলটিকে `NgForm`-এর অধীনে রেজিস্টার করতে পারে না।',
        explanationEn: 'Angular registers each `ngModel` control inside `NgForm` using its `name` attribute.',
        options: [
          { textBn: 'name', textEn: 'name', isCorrect: true },
          { textBn: 'data-model', textEn: 'data-model', isCorrect: false },
          { textBn: 'formKey', textEn: 'formKey', isCorrect: false },
          { textBn: 'slot', textEn: 'slot', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ইউজার কোনো ইনপুট ফিল্ডে একবার ক্লিক করে মান পরিবর্তন না করেই বেরিয়ে গেলে কোন ফ্ল্যাগটি `true` হয়?',
        questionEn: 'Which control flag becomes `true` after a user focuses and blurs an input without editing it?',
        explanationBn: '`touched` মানে ইউজার ফিল্ডটি স্পর্শ করে বেরিয়ে গেছে; মান বদলালে `dirty` true হয়।',
        explanationEn: '`touched` flips to `true` on blur, whereas `dirty` flips when the value changes.',
        options: [
          { textBn: 'touched', textEn: 'touched', isCorrect: true },
          { textBn: 'dirty', textEn: 'dirty', isCorrect: false },
          { textBn: 'submitted', textEn: 'submitted', isCorrect: false },
          { textBn: 'disabled', textEn: 'disabled', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'reactive-forms',
    groupKey: 'angular-components',
    sortOrder: 14,
    titleBn: 'Reactive Forms (FormGroup, FormControl)',
    titleEn: 'Reactive Forms (FormGroup, FormControl)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় এন্টারপ্রাইজ অ্যাপে যেখানে ডাইনামিক ফিল্ড, জটিল শর্তযুক্ত ভ্যালিডেশন ও অটোমেটেড ইউনিট টেস্ট দরকার—সেখানে Angular ডেভেলপারদের প্রথম পছন্দ হলো **Reactive Forms**! এখানে ফর্মের পুরো কাঠামো HTML-এর বদলে **TypeScript ক্লাসেই** কঠোর টাইপ-সেফটিসহ তৈরি করা হয়।

## Typed \`FormGroup\` + \`NonNullableFormBuilder\`

\`\`\`ts
import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators,
  FormArray
} from '@angular/forms';

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="save()">
      <input formControlName="fullName" placeholder="পূর্ণ নাম" />
      <input formControlName="email" placeholder="ইমেইল" />

      <div formArrayName="skills">
        @for (ctrl of skills.controls; track $index) {
          <input [formControlName]="$index" placeholder="স্কিল লিখো" />
        }
      </div>
      <button type="button" (click)="addSkill()">+ স্কিল যোগ</button>
      <button type="submit" [disabled]="form.invalid">সেভ করো</button>
    </form>
  \`
})
export class ProfileFormComponent {
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    skills: this.fb.array([this.fb.control('Angular')])
  });

  get skills(): FormArray {
    return this.form.controls.skills;
  }

  addSkill() {
    this.skills.push(this.fb.control(''));
  }

  save() {
    // getRawValue() strictly typed object রিটার্ন করে
    console.log(this.form.getRawValue());
  }
}
\`\`\`

## \`patchValue()\` বনাম \`setValue()\`

- **\`setValue({...})\`:** ফর্মের **প্রতিটি** কন্ট্রোলের মান দিতে হয়—একটিও বাদ পড়লে TypeScript এরর দেবে।
- **\`patchValue({ fullName: 'Naiem' })\`:** আংশিক (partial) ফিল্ড আপডেট করা যায়—API থেকে আংশিক ডেটা বসানোর জন্য সেরা!

## TryIt: লাইভ \`FormGroup\` ও \`FormArray\` সিমুলেটর

নাম/ইমেইল এডিট করো, **+ Add Skill** দিয়ে ডাইনামিক \`FormArray\` কন্ট্রোল যোগ করো এবং নিচের লাইভ \`getRawValue()\` JSON দেখো:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Reactive FormGroup + FormArray</h3>
  <div style="display:grid;gap:6px;margin-bottom:10px;">
    <input id="rfName" type="text" value="Naiem" oninput="renderRf()" placeholder="fullName" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="rfEmail" type="email" value="dev@devschool.local" oninput="renderRf()" placeholder="email" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <div style="font-size:12px;font-weight:700;margin-bottom:4px;">FormArray: skills</div>
  <div id="rfSkills" style="display:grid;gap:5px;margin-bottom:8px;"></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="addRfSkill()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Add Skill</button>
    <button type="button" onclick="patchRf()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">patchValue()</button>
    <button type="button" onclick="resetRf()" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">reset()</button>
  </div>
  <pre id="rfJson" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:11px;overflow:auto;"></pre>
</div>
<script>
  let skills = ['Angular', 'TypeScript'];
  function renderSkillInputs() {
    const host = document.getElementById('rfSkills');
    host.innerHTML = '';
    skills.forEach((sk, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:5px;';
      const inp = document.createElement('input');
      inp.value = sk;
      inp.style.cssText = 'flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;font-size:13px;';
      inp.oninput = (e) => { skills[idx] = e.target.value; updateJson(); };
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '×';
      del.style.cssText = 'padding:4px 9px;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;cursor:pointer;font-weight:700;';
      del.onclick = () => { skills.splice(idx, 1); renderSkillInputs(); };
      row.appendChild(inp);
      row.appendChild(del);
      host.appendChild(row);
    });
    updateJson();
  }
  function updateJson() {
    const data = {
      fullName: document.getElementById('rfName').value,
      email: document.getElementById('rfEmail').value,
      skills: skills.filter(Boolean)
    };
    document.getElementById('rfJson').textContent = JSON.stringify(data, null, 2);
  }
  function renderRf() { updateJson(); }
  function addRfSkill() { skills.push(''); renderSkillInputs(); }
  function patchRf() { document.getElementById('rfName').value = 'Farhana Rahman'; updateJson(); }
  function resetRf() { document.getElementById('rfName').value = ''; document.getElementById('rfEmail').value = ''; skills = ['Angular']; renderSkillInputs(); }
  renderSkillInputs();
</script>
\`\`\`

[[note]]
\`NonNullableFormBuilder\` ব্যবহার করলে \`form.reset()\` কল করার পর কন্ট্রোলগুলো \`null\` হয়ে না গিয়ে নিরাপদে তাদের প্রাথমিক মান (যেমন \`''\`) ফিরে পায়!
[[/note]]

[[tip]]
Reactive Forms-এ \`valueChanges\` ও \`statusChanges\` অবজারভেবল পাওয়া যায়—যাতে অটো-সেভ বা সার্চ-ডিবাউন্স সহজে যোগ করা যায়।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `When a form grows dynamic—nested addresses, repeatable \`FormArray\` rows, strict unit tests, or conditional validation—**Reactive Forms** shine. Instead of scattering rules across HTML attributes, you define a strongly typed form model right inside TypeScript.

## Typed \`FormGroup\` with \`NonNullableFormBuilder\`

\`\`\`ts
import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators,
  FormArray
} from '@angular/forms';

@Component({
  selector: 'app-profile-form',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="save()">
      <input formControlName="fullName" placeholder="Full name" />
      <input formControlName="email" placeholder="Email" />

      <div formArrayName="skills">
        @for (ctrl of skills.controls; track $index) {
          <input [formControlName]="$index" placeholder="Skill" />
        }
      </div>
      <button type="button" (click)="addSkill()">+ Add Skill</button>
      <button type="submit" [disabled]="form.invalid">Save</button>
    </form>
  \`
})
export class ProfileFormComponent {
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    skills: this.fb.array([this.fb.control('Angular')])
  });

  get skills(): FormArray {
    return this.form.controls.skills;
  }

  addSkill() {
    this.skills.push(this.fb.control(''));
  }

  save() {
    console.log(this.form.getRawValue());
  }
}
\`\`\`

## \`patchValue()\` vs \`setValue()\`

- **\`setValue({...})\`:** Requires every single control key—TypeScript flags missing properties immediately.
- **\`patchValue({ fullName: 'Naiem' })\`:** Updates only a subset of fields—ideal for pre-filling from API responses.

## TryIt: Live \`FormGroup\` & \`FormArray\` Simulator

Edit fields, add/remove dynamic \`FormArray\` skills, test \`patchValue()\`, and inspect the live \`getRawValue()\` JSON output:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Reactive FormGroup + FormArray</h3>
  <div style="display:grid;gap:6px;margin-bottom:10px;">
    <input id="rfName" type="text" value="Naiem" oninput="renderRf()" placeholder="fullName" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="rfEmail" type="email" value="dev@devschool.local" oninput="renderRf()" placeholder="email" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <div style="font-size:12px;font-weight:700;margin-bottom:4px;">FormArray: skills</div>
  <div id="rfSkills" style="display:grid;gap:5px;margin-bottom:8px;"></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
    <button type="button" onclick="addRfSkill()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Add Skill</button>
    <button type="button" onclick="patchRf()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">patchValue()</button>
    <button type="button" onclick="resetRf()" style="padding:5px 10px;background:#e2e8f0;color:#0f172a;border:1px solid #cbd5e1;border-radius:6px;cursor:pointer;">reset()</button>
  </div>
  <pre id="rfJson" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:11px;overflow:auto;"></pre>
</div>
<script>
  let skills = ['Angular', 'TypeScript'];
  function renderSkillInputs() {
    const host = document.getElementById('rfSkills');
    host.innerHTML = '';
    skills.forEach((sk, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:5px;';
      const inp = document.createElement('input');
      inp.value = sk;
      inp.style.cssText = 'flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;font-size:13px;';
      inp.oninput = (e) => { skills[idx] = e.target.value; updateJson(); };
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '×';
      del.style.cssText = 'padding:4px 9px;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:6px;cursor:pointer;font-weight:700;';
      del.onclick = () => { skills.splice(idx, 1); renderSkillInputs(); };
      row.appendChild(inp);
      row.appendChild(del);
      host.appendChild(row);
    });
    updateJson();
  }
  function updateJson() {
    const data = {
      fullName: document.getElementById('rfName').value,
      email: document.getElementById('rfEmail').value,
      skills: skills.filter(Boolean)
    };
    document.getElementById('rfJson').textContent = JSON.stringify(data, null, 2);
  }
  function renderRf() { updateJson(); }
  function addRfSkill() { skills.push(''); renderSkillInputs(); }
  function patchRf() { document.getElementById('rfName').value = 'Farhana Rahman'; updateJson(); }
  function resetRf() { document.getElementById('rfName').value = ''; document.getElementById('rfEmail').value = ''; skills = ['Angular']; renderSkillInputs(); }
  renderSkillInputs();
</script>
\`\`\`

[[note]]
Using \`NonNullableFormBuilder\` ensures \`form.reset()\` restores each control to its initial non-null value (such as \`''\`) instead of turning it into \`null\`.
[[/note]]

[[tip]]
Reactive controls expose \`valueChanges\` and \`statusChanges\` observables—making autosave drafts and debounced validation straightforward.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `FormGroup`-এর শুধুমাত্র একটি বা দুটি ফিল্ড আংশিকভাবে (partial) আপডেট করতে কোন মেথড ব্যবহার করবে?',
        questionEn: 'Which `FormGroup` method lets you update only a subset of form controls without providing every key?',
        explanationBn: '`patchValue()` আংশিক অবজেক্ট গ্রহণ করে, আর `setValue()`-তে ফর্মের প্রতিটি কন্ট্রোলের মান দেওয়া বাধ্যতামূলক।',
        explanationEn: '`patchValue()` accepts partial updates, while `setValue()` requires the complete group shape.',
        options: [
          { textBn: 'patchValue()', textEn: 'patchValue()', isCorrect: true },
          { textBn: 'setValue()', textEn: 'setValue()', isCorrect: false },
          { textBn: 'replaceAll()', textEn: 'replaceAll()', isCorrect: false },
          { textBn: 'emitValue()', textEn: 'emitValue()', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: 'ইউজার যেন ইচ্ছেমতো নতুন "স্কিল" বা "ফোন নম্বর" ইনপুট যোগ-বিয়োগ করতে পারে, সে জন্য কোন ক্লাস সেরা?',
        questionEn: 'Which Angular Reactive Forms class manages a dynamic list of form controls (e.g., repeatable skills)?',
        explanationBn: '`FormArray` দিয়ে রানটাইমে `.push()` ও `.removeAt()` করে ডাইনামিক ইনপুট রো তৈরি করা যায়।',
        explanationEn: '`FormArray` lets you push and remove controls dynamically at runtime.',
        options: [
          { textBn: 'FormArray', textEn: 'FormArray', isCorrect: true },
          { textBn: 'FormStatic', textEn: 'FormStatic', isCorrect: false },
          { textBn: 'NgSwitch', textEn: 'NgSwitch', isCorrect: false },
          { textBn: 'PipeGroup', textEn: 'PipeGroup', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'custom-validators',
    groupKey: 'angular-components',
    sortOrder: 15,
    titleBn: 'Custom ও Cross-Field Form Validators',
    titleEn: 'Custom & Cross-Field Form Validators',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বিল্ট-ইন \`Validators.required\` বা \`Validators.email\` অনেক কাজ সহজ করে, কিন্তু বাস্তব প্রজেক্টে প্রায়ই নিজস্ব নিয়ম লিখতে হয়—যেমন: *“ইউজারনেমে স্পেস থাকা যাবে না”* অথবা *“পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড হুবহু মিলতে হবে”*!

Angular-এ একটি ভ্যালিডেটর আসলে খুবই সহজ একটি **পিওর ফাংশন (\`ValidatorFn\`)**:
- সব ঠিক থাকলে রিটার্ন করবে **\`null\`**।
- ভুল হলে রিটার্ন করবে একটি এরর অবজেক্ট, যেমন **\`{ noSpaces: true }\`**।

## ১. সিঙ্গেল-ফিল্ড Custom Validator

\`\`\`ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noSpacesValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = String(control.value ?? '');
    return val.includes(' ') ? { noSpaces: true } : null;
  };
}
\`\`\`

## ২. Cross-Field (গ্রুপ-লেভেল) Validator: Password Match

দুটি ফিল্ডের তুলনা করতে ভ্যালিডেটরটি একক ইনপুটে নয়, বরং পুরো **\`FormGroup\`**-এ বসাতে হয়:

\`\`\`ts
export const passwordMatchValidator: ValidatorFn = (
  group: AbstractControl
): ValidationErrors | null => {
  const pw = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (!pw || !confirm) return null;
  return pw === confirm ? null : { passwordMismatch: true };
};
\`\`\`

\`FormGroup\`-এ যুক্ত করা:

\`\`\`ts
signupForm = this.fb.group(
  {
    username: ['', [Validators.required, noSpacesValidator()]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  },
  { validators: passwordMatchValidator, updateOn: 'change' }
);
\`\`\`

## TryIt: লাইভ Custom ও Cross-Field Validator ডিবাগার

নিচে ইউজারনেমে স্পেস দিয়ে বা ভিন্ন পাসওয়ার্ড লিখে দেখো Angular ঠিক কী \`ValidationErrors | null\` অবজেক্ট তৈরি করে:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Custom & Cross-Field Validators</h3>
  <div style="display:grid;gap:7px;margin-bottom:10px;">
    <input id="cvUser" type="text" value="naiem dev" oninput="runCv()" placeholder="username (no spaces)" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="cvPw" type="password" value="secret12" oninput="runCv()" placeholder="password (min 6)" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="cvCf" type="password" value="secret99" oninput="runCv()" placeholder="confirmPassword" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <div id="cvBadge" style="margin-bottom:8px;font-size:13px;font-weight:700;"></div>
  <pre id="cvOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;"></pre>
</div>
<script>
  function runCv() {
    const u = document.getElementById('cvUser').value;
    const p = document.getElementById('cvPw').value;
    const c = document.getElementById('cvCf').value;
    const userErr = !u ? { required: true } : (u.includes(' ') ? { noSpaces: true } : null);
    const pwErr = !p ? { required: true } : (p.length < 6 ? { minlength: { requiredLength: 6, actualLength: p.length } } : null);
    const groupErr = (p && c && p !== c) ? { passwordMismatch: true } : null;
    const allValid = !userErr && !pwErr && !groupErr && Boolean(c);
    const badge = document.getElementById('cvBadge');
    badge.textContent = allValid ? '✓ Form VALID (ready to submit)' : '✕ Form INVALID (check errors below)';
    badge.style.color = allValid ? '#15803d' : '#b91c1c';
    document.getElementById('cvOut').textContent = JSON.stringify({
      usernameErrors: userErr,
      passwordErrors: pwErr,
      groupErrors: groupErr
    }, null, 2);
  }
  runCv();
</script>
\`\`\`

[[important]]
ভ্যালিডেটর ফাংশন যখন সফল হয় তখন অবশ্যই **\`null\`** রিটার্ন করবে—\`false\` বা \`{}\` নয়! কারণ Angular যেকোনো non-null অবজেক্টকেই ভ্যালিডেশন এরর হিসেবে ধরে নেয়।
[[/important]]

[[tip]]
ভারী ভ্যালিডেশন বা UX শান্ত রাখতে \`{ updateOn: 'blur' }\` ব্যবহার করতে পারো—এতে ইউজার টাইপ করা শেষ করে ফিল্ড থেকে বেরোলেই এরর দেখাবে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]

[[quiz]]`,
    contentEn: `Built-in rules like \`Validators.required\` and \`Validators.email\` cover the basics, but real apps need custom domain rules: *“no spaces allowed in usernames”* or *“password and confirmation must match.”*

An Angular validator (\`ValidatorFn\`) is simply a pure function:
- Return **\`null\`** when the value is valid.
- Return a plain **\`ValidationErrors\` object** (e.g., \`{ noSpaces: true }\`) when invalid.

## 1. Single-Field Custom Validator Factory

\`\`\`ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noSpacesValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = String(control.value ?? '');
    return val.includes(' ') ? { noSpaces: true } : null;
  };
}
\`\`\`

## 2. Cross-Field Validator: Password Match

Attach validators that compare multiple siblings directly onto the parent **\`FormGroup\`**:

\`\`\`ts
export const passwordMatchValidator: ValidatorFn = (
  group: AbstractControl
): ValidationErrors | null => {
  const pw = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (!pw || !confirm) return null;
  return pw === confirm ? null : { passwordMismatch: true };
};
\`\`\`

Wiring both into \`FormGroup\`:

\`\`\`ts
signupForm = this.fb.group(
  {
    username: ['', [Validators.required, noSpacesValidator()]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  },
  { validators: passwordMatchValidator, updateOn: 'change' }
);
\`\`\`

## TryIt: Live Custom & Cross-Field Validator Debugger

Type a space in the username or mismatch the passwords below to inspect the exact \`ValidationErrors | null\` output:

\`\`\`html
<div style="max-width:460px;padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#0f172a;font-family:system-ui,sans-serif;">
  <h3 style="margin:0 0 10px;color:#b91c1c;">Custom & Cross-Field Validators</h3>
  <div style="display:grid;gap:7px;margin-bottom:10px;">
    <input id="cvUser" type="text" value="naiem dev" oninput="runCv()" placeholder="username (no spaces)" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="cvPw" type="password" value="secret12" oninput="runCv()" placeholder="password (min 6)" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
    <input id="cvCf" type="password" value="secret99" oninput="runCv()" placeholder="confirmPassword" style="padding:6px 9px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;" />
  </div>
  <div id="cvBadge" style="margin-bottom:8px;font-size:13px;font-weight:700;"></div>
  <pre id="cvOut" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:8px;font-size:12px;"></pre>
</div>
<script>
  function runCv() {
    const u = document.getElementById('cvUser').value;
    const p = document.getElementById('cvPw').value;
    const c = document.getElementById('cvCf').value;
    const userErr = !u ? { required: true } : (u.includes(' ') ? { noSpaces: true } : null);
    const pwErr = !p ? { required: true } : (p.length < 6 ? { minlength: { requiredLength: 6, actualLength: p.length } } : null);
    const groupErr = (p && c && p !== c) ? { passwordMismatch: true } : null;
    const allValid = !userErr && !pwErr && !groupErr && Boolean(c);
    const badge = document.getElementById('cvBadge');
    badge.textContent = allValid ? '✓ Form VALID (ready to submit)' : '✕ Form INVALID (check errors below)';
    badge.style.color = allValid ? '#15803d' : '#b91c1c';
    document.getElementById('cvOut').textContent = JSON.stringify({
      usernameErrors: userErr,
      passwordErrors: pwErr,
      groupErrors: groupErr
    }, null, 2);
  }
  runCv();
</script>
\`\`\`

[[important]]
A valid control **must return \`null\`**—never \`false\` or an empty object \`{}\`—because Angular treats any non-null return value as an active error.
[[/important]]

[[tip]]
Set \`{ updateOn: 'blur' }\` on expensive checks or calmer UX so validation feedback fires once the user leaves the field.
[[/tip]]

## Quick Check

[[quiz]]

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি Custom `ValidatorFn` যখন ইনপুটটিকে বৈধ (valid) হিসেবে গণ্য করে, তখন সেটি কী রিটার্ন করে?',
        questionEn: 'What must a custom `ValidatorFn` return when the input control is valid?',
        explanationBn: 'Angular-এ `null` রিটার্ন করলে বোঝায় কোনো এরর নেই; অন্য যেকোনো অবজেক্টকে এরর হিসেবে গণ্য করা হয়।',
        explanationEn: 'Returning `null` signals zero errors; any non-null object marks the control invalid.',
        options: [
          { textBn: 'null', textEn: 'null', isCorrect: true },
          { textBn: 'true', textEn: 'true', isCorrect: false },
          { textBn: '{}', textEn: '{}', isCorrect: false },
          { textBn: 'false', textEn: 'false', isCorrect: false },
        ],
      },
      {
        orderIndex: 2,
        questionBn: '`password` ও `confirmPassword` মিলছে কি না যাচাই করার Cross-Field ভ্যালিডেটরটি কোথায় বসাবে?',
        questionEn: 'Where should you attach a cross-field validator comparing `password` and `confirmPassword`?',
        explanationBn: 'দুটি ফিল্ডের মান একসাথে পড়তে ভ্যালিডেটরটি তাদের প্যারেন্ট `FormGroup`-এর `validators` অপশনে বসাতে হয়।',
        explanationEn: 'Attach cross-field validators to the parent `FormGroup` so they can inspect both child controls.',
        options: [
          { textBn: 'প্যারেন্ট FormGroup-এর validators অপশনে', textEn: 'On the parent FormGroup options', isCorrect: true },
          { textBn: 'শুধুমাত্র index.html ফাইলে', textEn: 'Inside index.html', isCorrect: false },
          { textBn: 'একটি কাস্টম Pipe-এর ভেতরে', textEn: 'Inside a custom Pipe', isCorrect: false },
          { textBn: 'কেবলমাত্র রাউটার কনফিগে', textEn: 'Inside route metadata', isCorrect: false },
        ],
      },
    ],
  },
]
