import type { BootstrapChapterDef } from './types'

export const BOOTSTRAP_BATCH_04: BootstrapChapterDef[] = [
  {
    slug: 'forms-inputs',
    groupKey: 'bs-forms-utils',
    sortOrder: 16,
    titleBn: 'Bootstrap 5 ফর্ম, ইনপুট গ্রুপ ও ফ্লোটিং লেবেল',
    titleEn: 'Bootstrap 5 Forms & Floating Labels',
    contentBn: `ইনপুট বক্সকে পরিচ্ছন্ন ও ইউজার-ফ্রেন্ডলি করার জন্য Bootstrap 5-এ **\`.form-control\`**, প্রিফিক্স/সাফিক্স আইকনের জন্য **\`.input-group\`**, এবং আধুনিক অ্যানিমেটেড লেবেলের জন্য **\`.form-floating\`** রয়েছে।

## ১. বেসিক ফর্ম ও ইনপুট গ্রুপ

\`\`\`text
<div class="mb-3">
  <label for="userEmail" class="form-label">ইমেইল ঠিকানা</label>
  <div class="input-group">
    <span class="input-group-text">@</span>
    <input type="email" id="userEmail" class="form-control" placeholder="name@example.com">
  </div>
</div>
\`\`\`

## ২. ফ্লোটিং লেবেল (\`.form-floating\`)

\`<input>\` আগে এবং \`<label>\` ঠিক তার নিচে রাখলে ক্লিক করার সাথে সাথে লেবেলটি ভাসমান হয়ে ওপরের কোণায় উঠে যায়!

\`\`\`text
<div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatMail" placeholder="name@example.com">
  <label for="floatMail">ইমেইল লিখো</label>
</div>
\`\`\`

[[warn]]
\`.form-floating\`-এ প্রতিটি \`<input>\`-এ **\`placeholder\`** থাকা বাধ্যতামূলক (খালি দেখতে না চাইলেও \`placeholder=" "\`) এবং \`<input>\` অবশ্যই \`<label>\`-এর আগে থাকতে হবে!
[[/warn]]

## TryIt: ইনপুট গ্রুপ ও ফ্লোটিং লেবেল

নিচের ইনপুটে টাইপ করে ফ্লোটিং লেবেলের অ্যানিমেশন দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .ig { display: flex; margin-bottom: 14px; }
  .ig span { padding: 8px 12px; background: #e9ecef; border: 1px solid #ced4da; border-right: none; border-radius: 6px 0 0 6px; font-weight: 600; color: #495057; }
  .ig input { flex: 1; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 0 6px 6px 0; outline: none; }
  .float-wrap { position: relative; }
  .float-wrap input { width: 100%; box-sizing: border-box; padding: 20px 12px 6px; border: 1px solid #ced4da; border-radius: 6px; font-size: 14px; }
  .float-wrap label { position: absolute; left: 12px; top: 14px; color: #6c757d; font-size: 14px; transition: .15s; pointer-events: none; }
  .float-wrap input:focus + label, .float-wrap input:not(:placeholder-shown) + label { top: 4px; font-size: 11px; color: #0d6efd; font-weight: 600; }
</style>

<div class="ig"><span>https://</span><input type="text" placeholder="yoursite.com"></div>
<div class="float-wrap">
  <input id="em" type="email" placeholder=" ">
  <label for="em">ইমেইল লিখো (.form-floating)</label>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Styling HTML forms consistently across browsers used to take tedious resets. Bootstrap 5 makes inputs crisp out of the box with **\`.form-control\`**, **\`.input-group\`** addons, and Material-style **\`.form-floating\`** labels.

## 1. Input Groups

\`\`\`text
<div class="mb-3">
  <label for="userEmail" class="form-label">Email Address</label>
  <div class="input-group">
    <span class="input-group-text">@</span>
    <input type="email" id="userEmail" class="form-control" placeholder="name@example.com">
  </div>
</div>
\`\`\`

## 2. Floating Labels (\`.form-floating\`)

Place the \`<input>\` **first** and the \`<label>\` **second** inside \`.form-floating\`:

\`\`\`text
<div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatMail" placeholder="name@example.com">
  <label for="floatMail">Email address</label>
</div>
\`\`\`

[[warn]]
\`.form-floating\` depends on \`:placeholder-shown\` in CSS—so every floating \`<input>\` **must** include a non-empty \`placeholder\` attribute and come directly before its \`<label>\`.
[[/warn]]

## TryIt: Input Group & Floating Label

Click inside the floating label field below and type to watch the label glide upward:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .ig { display: flex; margin-bottom: 14px; }
  .ig span { padding: 8px 12px; background: #e9ecef; border: 1px solid #ced4da; border-right: none; border-radius: 6px 0 0 6px; font-weight: 600; color: #495057; }
  .ig input { flex: 1; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 0 6px 6px 0; outline: none; }
  .float-wrap { position: relative; }
  .float-wrap input { width: 100%; box-sizing: border-box; padding: 20px 12px 6px; border: 1px solid #ced4da; border-radius: 6px; font-size: 14px; }
  .float-wrap label { position: absolute; left: 12px; top: 14px; color: #6c757d; font-size: 14px; transition: .15s; pointer-events: none; }
  .float-wrap input:focus + label, .float-wrap input:not(:placeholder-shown) + label { top: 4px; font-size: 11px; color: #0d6efd; font-weight: 600; }
</style>

<div class="ig"><span>https://</span><input type="text" placeholder="yoursite.com"></div>
<div class="float-wrap">
  <input id="em" type="email" placeholder=" ">
  <label for="em">Email address (.form-floating)</label>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.form-floating`-এ ফ্লোটিং অ্যানিমেশন ঠিকমতো কাজ করার জন্য `<input>`-এ কোনটি থাকা আবশ্যক?',
        questionEn: 'What must every `<input>` inside `.form-floating` include for the floating animation to trigger?',
        explanationBn:
          'Bootstrap-এর CSS `:placeholder-shown` সিউডো-ক্লাস ব্যবহার করে, তাই `placeholder` অ্যাট্রিবিউট ও `<input>`-এর পর `<label>` থাকা আবশ্যক।',
        explanationEn:
          'Bootstrap relies on `:placeholder-shown`, so a `placeholder` attribute and placing `<input>` before `<label>` are required.',
        options: [
          { textBn: 'একটি placeholder অ্যাট্রিবিউট', textEn: 'A placeholder attribute', isCorrect: true },
          { textBn: 'data-bs-float="true"', textEn: 'data-bs-float="true"', isCorrect: false },
          { textBn: 'readonly অ্যাট্রিবিউট', textEn: 'The readonly attribute', isCorrect: false },
          { textBn: 'btn-primary ক্লাস', textEn: 'The btn-primary class', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইনপুট ফিল্ডের বামে বা ডানে `@` বা `৳` চিহ্ন জোড়া লাগিয়ে দেখাতে কোন র‍্যাপার ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which wrapper class attaches a prefix or suffix addon (like `@` or `$`) to an input?',
        explanationBn:
          '`.input-group`-এর ভেতরে `.input-group-text` ও `.form-control` পাশাপাশি রাখা হয়।',
        explanationEn:
          '`.input-group` wraps `.input-group-text` addons seamlessly beside a `.form-control`.',
        options: [
          { textBn: '.form-addon', textEn: '.form-addon', isCorrect: false },
          { textBn: '.input-group', textEn: '.input-group', isCorrect: true },
          { textBn: '.field-prefix', textEn: '.field-prefix', isCorrect: false },
          { textBn: '.control-row', textEn: '.control-row', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'select-checks-range',
    groupKey: 'bs-forms-utils',
    sortOrder: 17,
    titleBn: 'Bootstrap 5 সিলেক্ট, সুইচ ও রেঞ্জ',
    titleEn: 'Bootstrap 5 Select, Checks & Range',
    contentBn: `সাধারণ টেক্সট ইনপুট ছাড়াও ড্রপডাউন সিলেক্ট বক্স, চেকবক্স, টগল সুইচ ও স্লাইডার রেঞ্জের জন্য Bootstrap 5 নিজস্ব ক্রস-ব্রাউজার ক্লাস দেয়।

## ১. চারটি মূল ফর্ম কন্ট্রোল

| কম্পোনেন্ট | Bootstrap ক্লাস |
|---|---|
| ড্রপডাউন লিস্ট (\`<select>\`) | \`.form-select\` (আগে ছিল \`.custom-select\`) |
| চেকবক্স ও রেডিও | \`.form-check\` + \`.form-check-input\` + \`.form-check-label\` |
| আধুনিক অন/অফ সুইচ | \`.form-check.form-switch\` + \`role="switch"\` |
| স্লাইডার রেঞ্জ (\`type="range"\`) | \`.form-range\` |

\`\`\`text
<select class="form-select mb-3" aria-label="বিষয়">
  <option selected>কোর্স বেছে নাও</option>
  <option value="1">Bootstrap 5</option>
  <option value="2">React</option>
</select>

<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="darkToggle" checked>
  <label class="form-check-label" for="darkToggle">ইমেইল নোটিফিকেশন চালু</label>
</div>
\`\`\`

[[tip]]
টগল সুইচে \`role="switch"\` যোগ করতে ভুলো না — এতে স্ক্রিন রিডার এটিকে সাধারণ চেকবক্স না বলে “switch” হিসেবে চিনতে পারে।
[[/tip]]

## TryIt: টগল সুইচ ও ভলিউম রেঞ্জ স্লাইডার

সুইচটি ক্লিক করে এবং স্লাইডার টেনে মান পরিবর্তন দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .row { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .switch { position: relative; width: 42px; height: 22px; appearance: none; background: #ced4da; border-radius: 999px; cursor: pointer; transition: .2s; }
  .switch:checked { background: #0d6efd; }
  .switch::after { content: ''; position: absolute; width: 16px; height: 16px; border-radius: 50%; background: #fff; top: 3px; left: 3px; transition: .2s; }
  .switch:checked::after { transform: translateX(20px); }
  input[type=range] { width: 100%; accent-color: #0d6efd; }
</style>

<label class="row">
  <input type="checkbox" class="switch" checked onchange="document.getElementById('st').textContent=this.checked?'চালু আছে':'বন্ধ'">
  <span>নোটিফিকেশন: <strong id="st">চালু আছে</strong></span>
</label>

<label>ভলিউম: <strong id="val">60</strong>%</label>
<input type="range" min="0" max="100" value="60" oninput="document.getElementById('val').textContent=this.value">
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Browser default select menus, checkboxes, and range sliders look wildly inconsistent across macOS, Windows, and Android. Bootstrap 5 unifies all of them cleanly with zero external plugins.

## 1. Key Control Classes

| Control | Bootstrap 5 Class |
|---|---|
| \`<select>\` menu | \`.form-select\` (replaces old \`.custom-select\`) |
| Checkbox / Radio | \`.form-check\` + \`.form-check-input\` + \`.form-check-label\` |
| Toggle Switch | \`.form-check.form-switch\` + \`role="switch"\` |
| Range Slider | \`.form-range\` |

\`\`\`text
<select class="form-select mb-3" aria-label="Course">
  <option selected>Select a track</option>
  <option value="1">Bootstrap 5</option>
  <option value="2">React</option>
</select>

<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="notifySwitch" checked>
  <label class="form-check-label" for="notifySwitch">Email updates</label>
</div>
\`\`\`

[[tip]]
Include \`role="switch"\` on toggle checkboxes so screen readers announce them as on/off switches rather than standard multi-select checkboxes.
[[/tip]]

## TryIt: Toggle Switch & Live Range Slider

Flip the switch and drag the slider below to inspect live updates:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .row { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .switch { position: relative; width: 42px; height: 22px; appearance: none; background: #ced4da; border-radius: 999px; cursor: pointer; transition: .2s; }
  .switch:checked { background: #0d6efd; }
  .switch::after { content: ''; position: absolute; width: 16px; height: 16px; border-radius: 50%; background: #fff; top: 3px; left: 3px; transition: .2s; }
  .switch:checked::after { transform: translateX(20px); }
  input[type=range] { width: 100%; accent-color: #0d6efd; }
</style>

<label class="row">
  <input type="checkbox" class="switch" checked onchange="document.getElementById('st').textContent=this.checked?'Enabled':'Disabled'">
  <span>Alerts: <strong id="st">Enabled</strong></span>
</label>

<label>Volume: <strong id="val">60</strong>%</label>
<input type="range" min="0" max="100" value="60" oninput="document.getElementById('val').textContent=this.value">
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5-এ `<select>` ড্রপডাউন মেনুকে স্টাইল দেওয়ার জন্য কোন ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which class styles a `<select>` element in Bootstrap 5?',
        explanationBn:
          'Bootstrap 5-এ `<select>`-এর জন্য `.form-select` ব্যবহার হয় (আগের ভার্সনের `.custom-select`-এর বদলে)।',
        explanationEn:
          'Bootstrap 5 uses `.form-select` for styled `<select>` elements.',
        options: [
          { textBn: '.form-control', textEn: '.form-control', isCorrect: false },
          { textBn: '.form-select', textEn: '.form-select', isCorrect: true },
          { textBn: '.custom-select', textEn: '.custom-select', isCorrect: false },
          { textBn: '.select-box', textEn: '.select-box', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সাধারণ চেকবক্সকে অন/অফ টগল সুইচে রূপান্তর করতে `.form-check`-এর সাথে কোন ক্লাস যোগ করা হয়?',
        questionEn: 'Which class turns a standard `.form-check` checkbox into a toggle switch?',
        explanationBn:
          '`.form-check`-এর সাথে `.form-switch` যোগ করলেই চেকবক্সটি সুন্দর টগল সুইচ হয়ে যায়।',
        explanationEn:
          'Pairing `.form-switch` with `.form-check` renders an iOS-style toggle switch.',
        options: [
          { textBn: '.form-toggle', textEn: '.form-toggle', isCorrect: false },
          { textBn: '.form-switch', textEn: '.form-switch', isCorrect: true },
          { textBn: '.switch-btn', textEn: '.switch-btn', isCorrect: false },
          { textBn: '.toggle-check', textEn: '.toggle-check', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'form-validation',
    groupKey: 'bs-forms-utils',
    sortOrder: 18,
    titleBn: 'Bootstrap 5 ফর্ম ভ্যালিডেশন',
    titleEn: 'Bootstrap 5 Form Validation',
    contentBn: `ব্রাউজারের ডিফল্ট লাল পপআপ মেসেজ দেখতে বেশ সেকেলে। Bootstrap 5 তোমাকে কাস্টম সবুজ টিক (\`.valid-feedback\`) আর পরিচ্ছন্ন লাল এরর মেসেজ (\`.invalid-feedback\`) দেখানোর চমৎকার ভ্যালিডেশন সিস্টেম দেয়।

## ভ্যালিডেশন চালুর ৩টি ধাপ

1. \`<form>\`-এ **\`class="needs-validation"\`** ও **\`novalidate\`** দাও (যাতে ব্রাউজারের পুরোনো বাবল না আসে)।
2. প্রতিটি ইনপুটের নিচে **\`.valid-feedback\`** ও **\`.invalid-feedback\`** মেসেজ রাখো।
3. সাবমিটের সময় ফর্ম ইনভ্যালিড হলে \`e.preventDefault()\` করো এবং ফর্মে **\`.was-validated\`** ক্লাস যোগ করো!

\`\`\`text
<form class="needs-validation" novalidate>
  <div class="mb-3">
    <label for="uName" class="form-label">ইউজারনেম</label>
    <input type="text" class="form-control" id="uName" required>
    <div class="valid-feedback">দারুণ নাম!</div>
    <div class="invalid-feedback">দয়া করে ইউজারনেম লেখো।</div>
  </div>
  <button class="btn btn-primary" type="submit">সাবমিট</button>
</form>
\`\`\`

[[important]]
ফর্মে \`novalidate\` না দিলে ব্রাউজার নিজের ডিফল্ট পপআপ দেখাবে এবং Bootstrap-এর \`.invalid-feedback\` মেসেজগুলো লুকানোই থেকে যাবে!
[[/important]]

## TryIt: কাস্টম ফর্ম ভ্যালিডেশন টেস্ট

খালি রেখে অথবা নাম লিখে **সাবমিট করো** বাটনে চাপ দাও:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  input { width: 100%; box-sizing: border-box; padding: 8px 12px; border: 1.5px solid #ced4da; border-radius: 6px; font-size: 14px; }
  .msg { font-size: 12px; margin-top: 5px; display: none; font-weight: 600; }
  .bad input { border-color: #dc3545; }
  .bad .err { display: block; color: #dc3545; }
  .ok input { border-color: #198754; }
  .ok .suc { display: block; color: #198754; }
  button { margin-top: 12px; padding: 8px 16px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<form id="f" novalidate>
  <div id="wrap">
    <input id="inp" type="text" placeholder="তোমার নাম লেখো (কমপক্ষে ৩ অক্ষর)">
    <div class="msg err">কমপক্ষে ৩ অক্ষরের নাম দিতে হবে।</div>
    <div class="msg suc">নামটি সঠিক আছে!</div>
  </div>
  <button type="submit">সাবমিট করো</button>
</form>

<script>
  document.getElementById('f').addEventListener('submit', e => {
    e.preventDefault();
    const val = document.getElementById('inp').value.trim();
    const w = document.getElementById('wrap');
    w.className = val.length >= 3 ? 'ok' : 'bad';
  });
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Default browser validation tooltips clash across operating systems. Bootstrap 5 gives you unified green success borders, red error states, and crisp feedback captions right below every input.

## Three Steps to Custom Validation

1. Add **\`class="needs-validation"\`** and **\`novalidate\`** to your \`<form>\` element.
2. Add **\`.valid-feedback\`** and **\`.invalid-feedback\`** messages right after each input.
3. On submit, check \`form.checkValidity()\`—if false, prevent submission and add **\`.was-validated\`** to the form.

\`\`\`text
<form class="needs-validation" novalidate>
  <div class="mb-3">
    <label for="uName" class="form-label">Username</label>
    <input type="text" class="form-control" id="uName" required>
    <div class="valid-feedback">Looks good!</div>
    <div class="invalid-feedback">Please enter a username.</div>
  </div>
  <button class="btn btn-primary" type="submit">Submit</button>
</form>
\`\`\`

[[important]]
Do not omit the \`novalidate\` boolean attribute—without it, native browser tooltips hijack submission before Bootstrap feedback styles can appear.
[[/important]]

## TryIt: Live Form Validation Demo

Try submitting empty first, then enter at least 3 characters and submit again:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  input { width: 100%; box-sizing: border-box; padding: 8px 12px; border: 1.5px solid #ced4da; border-radius: 6px; font-size: 14px; }
  .msg { font-size: 12px; margin-top: 5px; display: none; font-weight: 600; }
  .bad input { border-color: #dc3545; }
  .bad .err { display: block; color: #dc3545; }
  .ok input { border-color: #198754; }
  .ok .suc { display: block; color: #198754; }
  button { margin-top: 12px; padding: 8px 16px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<form id="f" novalidate>
  <div id="wrap">
    <input id="inp" type="text" placeholder="Enter your name (min 3 chars)">
    <div class="msg err">Name must be at least 3 characters.</div>
    <div class="msg suc">Looks great!</div>
  </div>
  <button type="submit">Submit Form</button>
</form>

<script>
  document.getElementById('f').addEventListener('submit', e => {
    e.preventDefault();
    const val = document.getElementById('inp').value.trim();
    const w = document.getElementById('wrap');
    w.className = val.length >= 3 ? 'ok' : 'bad';
  });
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজারের ডিফল্ট এরর বাবল বন্ধ করে Bootstrap-এর কাস্টম ভ্যালিডেশন দেখাতে `<form>` ট্যাগে কোন অ্যাট্রিবিউট দিতে হয়?',
        questionEn: 'Which attribute disables native browser tooltips so Bootstrap custom validation styles appear?',
        explanationBn:
          '`novalidate` অ্যাট্রিবিউট ব্রাউজারের নিজস্ব পপআপ থামিয়ে দেয় যাতে Bootstrap-এর `.was-validated` স্টাইল দেখা যায়।',
        explanationEn:
          '`novalidate` turns off native browser validation popups so Bootstrap styles take over.',
        options: [
          { textBn: 'novalidate', textEn: 'novalidate', isCorrect: true },
          { textBn: 'disabled', textEn: 'disabled', isCorrect: false },
          { textBn: 'autocomplete="off"', textEn: 'autocomplete="off"', isCorrect: false },
          { textBn: 'data-bs-valid', textEn: 'data-bs-valid', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্ম সাবমিট করার পর ভ্যালিড/ইনভ্যালিড স্টাইল দেখাতে জাভাস্ক্রিপ্ট দিয়ে ফর্মে কোন ক্লাস যোগ করা হয়?',
        questionEn: 'Which class is added to a form via JavaScript upon submit to reveal validation feedback?',
        explanationBn:
          'সাবমিটের পর ফর্মে `.was-validated` ক্লাস যোগ করলে `:valid` ও `:invalid` ফিডব্যাক দেখা যায়।',
        explanationEn:
          'Adding `.was-validated` activates Bootstrap valid and invalid styling across child controls.',
        options: [
          { textBn: '.is-checked', textEn: '.is-checked', isCorrect: false },
          { textBn: '.was-validated', textEn: '.was-validated', isCorrect: true },
          { textBn: '.form-done', textEn: '.form-done', isCorrect: false },
          { textBn: '.has-errors', textEn: '.has-errors', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'flex-utilities',
    groupKey: 'bs-forms-utils',
    sortOrder: 19,
    titleBn: 'Bootstrap 5 ফ্লেক্স ইউটিলিটি',
    titleEn: 'Bootstrap 5 Flex Utilities',
    contentBn: `নেভবারের ভেতরে লোগো বামে আর বাটন ডানে রাখতে, কিংবা কার্ডের ভেতরে আইটেমগুলো ঠিক মাঝখানে বসাতে আলাদা CSS ফাইল খোলার দরকার নেই — Bootstrap-এর **Flexbox Utilities** (\`.d-flex\`, \`.justify-content-*\`, \`.align-items-*\`) এক লাইনেই কাজ সেরে দেয়।

## সর্বাধিক ব্যবহৃত ফ্লেক্স ক্লাস

| ক্লাস | কাজ |
|---|---|
| \`.d-flex\` / \`.d-md-flex\` | Flexbox চালু করে (বা নির্দিষ্ট স্ক্রিন থেকে) |
| \`.flex-column\` / \`.flex-row\` | ওপর-নিচ বা পাশাপাশি সাজানো |
| \`.justify-content-between\` | প্রথম ও শেষ আইটেম দুই প্রান্তে ঠেলে দেওয়া |
| \`.align-items-center\` | ওপর-নিচে (cross-axis) মাঝখানে আনা |
| \`.gap-2\` / \`.gap-3\` | আইটেমগুলোর মাঝে সমান ফাঁকা রাখা |

\`\`\`text
<div class="d-flex justify-content-between align-items-center gap-3 p-3 border rounded">
  <div>
    <h6 class="mb-0">মাসিক প্ল্যান</h6>
    <small class="text-body-secondary">পরবর্তী বিলিং: ১ মে</small>
  </div>
  <button class="btn btn-sm btn-primary">আপগ্রেড</button>
</div>
\`\`\`

[[tip]]
দুটি আলাদা \`div\` না বানিয়ে সরাসরি \`.d-flex.gap-3\` ব্যবহার করো — এতে প্রতিটা বাটনে আলাদা \`me-2\` দেওয়ার ঝামেলা থাকে না!
[[/tip]]

## TryIt: Flex Alignment Playground

বাটনে ক্লিক করে \`justify-content\` বদলে দেখো আইটেমগুলো কীভাবে জায়গা বদলায়:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .bar { display: flex; align-items: center; gap: 8px; padding: 12px; background: #f1f5f9; border: 1px dashed #94a3b8; border-radius: 8px; min-height: 54px; margin-bottom: 12px; }
  .item { background: #0d6efd; color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 700; }
  .btns { display: flex; flex-wrap: wrap; gap: 6px; }
  button { padding: 6px 10px; border: 1px solid #ced4da; background: #fff; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; }
</style>

<div class="bar" id="fx" style="justify-content: space-between;">
  <div class="item">Logo</div>
  <div class="item">Menu</div>
  <div class="item">Login</div>
</div>

<div class="btns">
  <button onclick="document.getElementById('fx').style.justifyContent='flex-start'">justify-content-start</button>
  <button onclick="document.getElementById('fx').style.justifyContent='center'">justify-content-center</button>
  <button onclick="document.getElementById('fx').style.justifyContent='space-between'">justify-content-between</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Aligning a logo left and action buttons right, centering a hero badge, or stacking cards vertically on mobile takes one line with Bootstrap's **Flexbox utilities**.

## Everyday Flex Classes

| Class | Effect |
|---|---|
| \`.d-flex\` / \`.d-md-flex\` | Enables flexbox (globally or from a breakpoint up) |
| \`.flex-column\` / \`.flex-row\` | Stacks vertically vs lays out horizontally |
| \`.justify-content-between\` | Pushes first and last items to opposite edges |
| \`.align-items-center\` | Centers items vertically inside a row |
| \`.gap-2\` / \`.gap-3\` | Adds clean spacing between flex children |

\`\`\`text
<div class="d-flex justify-content-between align-items-center gap-3 p-3 border rounded">
  <div>
    <h6 class="mb-0">Pro Plan</h6>
    <small class="text-body-secondary">Renews May 1</small>
  </div>
  <button class="btn btn-sm btn-primary">Upgrade</button>
</div>
\`\`\`

[[tip]]
Prefer \`.gap-2\` or \`.gap-3\` on the flex container instead of putting margin classes like \`me-2\` on every child—wrapping lines stay aligned cleanly.
[[/tip]]

## TryIt: Interactive Flex Justify Switcher

Click the buttons below to toggle \`justify-content\` live:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .bar { display: flex; align-items: center; gap: 8px; padding: 12px; background: #f1f5f9; border: 1px dashed #94a3b8; border-radius: 8px; min-height: 54px; margin-bottom: 12px; }
  .item { background: #0d6efd; color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 700; }
  .btns { display: flex; flex-wrap: wrap; gap: 6px; }
  button { padding: 6px 10px; border: 1px solid #ced4da; background: #fff; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; }
</style>

<div class="bar" id="fx" style="justify-content: space-between;">
  <div class="item">Logo</div>
  <div class="item">Menu</div>
  <div class="item">Login</div>
</div>

<div class="btns">
  <button onclick="document.getElementById('fx').style.justifyContent='flex-start'">justify-content-start</button>
  <button onclick="document.getElementById('fx').style.justifyContent='center'">justify-content-center</button>
  <button onclick="document.getElementById('fx').style.justifyContent='space-between'">justify-content-between</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `.d-flex` কন্টেইনারের ভেতরের আইটেমগুলোকে ভার্টিক্যালি (ওপর-নিচ) মাঝখানে আনতে কোন ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which class centers flex children vertically inside a horizontal `.d-flex` row?',
        explanationBn:
          '`.align-items-center` cross-axis (হরাইজন্টাল রো-এর ক্ষেত্রে ওপর-নিচ) বরাবর মাঝখানে আনে।',
        explanationEn:
          '`.align-items-center` centers children along the cross-axis (vertically in a default row).',
        options: [
          { textBn: '.justify-content-center', textEn: '.justify-content-center', isCorrect: false },
          { textBn: '.align-items-center', textEn: '.align-items-center', isCorrect: true },
          { textBn: '.flex-middle', textEn: '.flex-middle', isCorrect: false },
          { textBn: '.text-center', textEn: '.text-center', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ক্লাসটি ফ্লেক্স কন্টেইনারের প্রথম ও শেষ আইটেমকে দুই বিপরীত প্রান্তে পাঠিয়ে দেয়?',
        questionEn: 'Which class distributes flex items so the first sits at the start edge and the last at the end edge?',
        explanationBn:
          '`.justify-content-between` আইটেমগুলোর মধ্যবর্তী ফাঁকা জায়গা সমানভাবে ভাগ করে দুই প্রান্তে ঠেলে দেয়।',
        explanationEn:
          '`.justify-content-between` places the first item at the start, the last at the end, and spaces the rest evenly.',
        options: [
          { textBn: '.justify-content-between', textEn: '.justify-content-between', isCorrect: true },
          { textBn: '.justify-content-around', textEn: '.justify-content-around', isCorrect: false },
          { textBn: '.align-self-end', textEn: '.align-self-end', isCorrect: false },
          { textBn: '.flex-nowrap', textEn: '.flex-nowrap', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'spacing-sizing-helpers',
    groupKey: 'bs-forms-utils',
    sortOrder: 20,
    titleBn: 'Bootstrap 5 স্পেসিং, বর্ডার ও ডার্ক মোড',
    titleEn: 'Bootstrap 5 Spacing & Dark Mode',
    contentBn: `মার্জিন আর প্যাডিংয়ের জন্য Bootstrap-এর সংক্ষিপ্ত ফর্মুলা হলো **\`{property}{sides}-{size}\`**। একবার এই প্যাটার্নটা ধরতে পারলে আর কখনো \`margin-bottom: 16px\` লিখতে হবে না!

## ১. স্পেসিং ডিকোডার (\`m\` / \`p\`)

- **Property**: \`m\` (margin), \`p\` (padding)
- **Sides**: \`t\` (top), \`b\` (bottom), \`s\` (left/start), \`e\` (right/end), \`x\` (left+right), \`y\` (top+bottom)
- **Size (\`0\` থেকে \`5\`)**: \`0\` = 0, \`1\` = 0.25rem, \`2\` = 0.5rem, \`3\` = 1rem (16px), \`4\` = 1.5rem, \`5\` = 3rem, অথবা \`auto\`।

## ২. বর্ডার, শ্যাডো ও Bootstrap 5.3 ডার্ক মোড

Bootstrap 5.3-এ শুধু \`<html>\` বা যেকোনো কার্ডে **\`data-bs-theme="dark"\`** বসালেই পুরো অংশটি সুন্দর ডার্ক মোডে বদলে যায়!

\`\`\`text
<div class="p-4 mb-3 border rounded-3 shadow-sm" data-bs-theme="dark">
  <h5>ডার্ক মোড কার্ড</h5>
  <p class="mb-0 text-body-secondary">একই ক্লাস, দুই থিমেই সুন্দর।</p>
</div>
\`\`\`

[[tip]]
কোনো ব্লক এলিমেন্টকে (যার নির্দিষ্ট \`width\` আছে) হরাইজন্টালি মাঝখানে আনতে সরাসরি **\`.mx-auto\`** ব্যবহার করো!
[[/tip]]

## TryIt: লাইভ থিম ও প্যাডিং টগল

নিচের বাটনে ক্লিক করে \`data-bs-theme="dark"\` বনাম \`"light"\` পরিবর্তন দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 20px; border-radius: 10px; border: 1px solid #dee2e6; background: #fff; color: #212529; transition: .2s; box-shadow: 0 4px 12px rgba(0,0,0,.06); }
  .card.dark { background: #212529; color: #f8f9fa; border-color: #495057; }
  button { margin-top: 12px; padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<div class="card" id="themeCard">
  <h4 style="margin:0 0 6px">ডুয়াল-থিম কার্ড</h4>
  <p style="margin:0; font-size:14px; opacity:.85">data-bs-theme="dark" ব্যবহার করলে সব কম্পোনেন্টের রঙ স্বয়ংক্রিয়ভাবে বদলায়।</p>
  <button onclick="document.getElementById('themeCard').classList.toggle('dark')">ডার্ক/লাইট বদলাও</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Once you know Bootstrap's spacing formula—**\`{property}{sides}-{size}\`**—you rarely touch custom stylesheet files for margins, padding, borders, or shadows again.

## 1. Spacing Shorthand Formula

- **Property**: \`m\` (margin), \`p\` (padding)
- **Sides**: \`t\` (top), \`b\` (bottom), \`s\` (start/left), \`e\` (end/right), \`x\` (left+right), \`y\` (top+bottom)
- **Scale (\`0\`–\`5\`)**: \`0\` = 0, \`1\` = 0.25rem, \`2\` = 0.5rem, \`3\` = 1rem (16px), \`4\` = 1.5rem, \`5\` = 3rem, or \`auto\`.

## 2. Built-in Dark Mode (Bootstrap 5.3+)

Add **\`data-bs-theme="dark"\`** to \`<html>\`—or even a single card or navbar—and Bootstrap swaps surface, border, and text tokens automatically:

\`\`\`text
<div class="p-4 mb-3 border rounded-3 shadow-sm" data-bs-theme="dark">
  <h5>Dark Mode Surface</h5>
  <p class="mb-0 text-body-secondary">Same markup, effortless theme switch.</p>
</div>
\`\`\`

[[tip]]
Need to center a fixed-width block horizontally? Add **\`.mx-auto\`** instead of writing \`margin: 0 auto;\`.
[[/tip]]

## TryIt: Toggle Light vs Dark Surface

Click the button below to flip the preview card between light and dark theme tokens:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 20px; border-radius: 10px; border: 1px solid #dee2e6; background: #fff; color: #212529; transition: .2s; box-shadow: 0 4px 12px rgba(0,0,0,.06); }
  .card.dark { background: #212529; color: #f8f9fa; border-color: #495057; }
  button { margin-top: 12px; padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<div class="card" id="themeCard">
  <h4 style="margin:0 0 6px">Dual-Theme Card</h4>
  <p style="margin:0; font-size:14px; opacity:.85">Adding data-bs-theme="dark" updates surfaces and text automatically.</p>
  <button onclick="document.getElementById('themeCard').classList.toggle('dark')">Switch Light / Dark</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`py-4` ক্লাসটি কোন দিকে প্যাডিং যোগ করে?',
        questionEn: 'Which sides does the utility class `py-4` apply padding to?',
        explanationBn:
          '`p` মানে padding এবং `y` মানে vertical অক্ষ — অর্থাৎ top ও bottom দুই দিকেই `1.5rem` প্যাডিং দেয়।',
        explanationEn:
          '`p` stands for padding and `y` targets both top and bottom (`padding-top` and `padding-bottom`).',
        options: [
          { textBn: 'বাম এবং ডান', textEn: 'Left and right', isCorrect: false },
          { textBn: 'ওপর এবং নিচ (Top & Bottom)', textEn: 'Top and bottom', isCorrect: true },
          { textBn: 'শুধু ওপর', textEn: 'Top only', isCorrect: false },
          { textBn: 'চারপাশেই', textEn: 'All four sides', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5.3-এ কোনো এলিমেন্ট বা পুরো পেজে ডার্ক মোড চালু করার অফিসিয়াল অ্যাট্রিবিউট কোনটি?',
        questionEn: 'Which attribute enables Bootstrap 5.3 dark color mode on `<html>` or an individual component?',
        explanationBn:
          '`data-bs-theme="dark"` অ্যাট্রিবিউটটি Bootstrap 5.3-এ ডার্ক মোড CSS ভ্যারিয়েবল সক্রিয় করে।',
        explanationEn:
          'Bootstrap 5.3 switches color mode variables using `data-bs-theme="dark"`.',
        options: [
          { textBn: 'class="dark-mode"', textEn: 'class="dark-mode"', isCorrect: false },
          { textBn: 'data-bs-theme="dark"', textEn: 'data-bs-theme="dark"', isCorrect: true },
          { textBn: 'theme="night"', textEn: 'theme="night"', isCorrect: false },
          { textBn: 'data-dark="true"', textEn: 'data-dark="true"', isCorrect: false },
        ],
      },
    ],
  },
]
