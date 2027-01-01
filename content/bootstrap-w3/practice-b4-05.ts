import type { BootstrapPracticeDef } from './types'

export const BOOTSTRAP_PRACTICE_B4_05: Record<string, BootstrapPracticeDef> = {
  'forms-inputs': {
    shortTitleBn: 'ফর্ম ও ফ্লোটিং লেবেল',
    shortTitleEn: 'Forms & Floating Labels',
    exercise: {
      promptBn:
        'একটি `@` প্রিফিক্সসহ ইনপুট গ্রুপ এবং একটি ফ্লোটিং লেবেল ইমেইল ইনপুট সাজাও।',
      promptEn:
        'Combine a `@` username input group with a floating-label email input.',
      bsExample: `<div class="input-group mb-3">
  <span class="input-group-text">@</span>
  <input type="text" class="form-control" placeholder="username">
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  input { padding: 8px; border: 1px solid #ced4da; border-radius: 6px; width: 100%; box-sizing: border-box; }
</style>
<input type="text" placeholder="username">`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .ig { display: flex; }
  .ig span { padding: 8px 12px; background: #e9ecef; border: 1px solid #ced4da; border-right: none; border-radius: 6px 0 0 6px; font-weight: 700; }
  .ig input { flex: 1; padding: 8px 12px; border: 1px solid #ced4da; border-radius: 0 6px 6px 0; }
</style>
<div class="ig"><span>@</span><input type="text" placeholder="username"></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap 5-এ ফর্মের `<input>` এবং `<textarea>` সুন্দরভাবে সাজাতে কোন মূল ক্লাস দিতে হয়?',
          questionEn: 'Which standard class styles `<input>` and `<textarea>` fields cleanly in Bootstrap 5?',
          explanationBn:
            'সব টেক্সট-ধরনের ইনপুট ও টেক্সটএরিয়ার জন্য `.form-control` ক্লাস ব্যবহার করা হয়।',
          explanationEn:
            '`.form-control` applies full width, clean borders, padding, and focus glow.',
          options: [
            { textBn: '.form-input', textEn: '.form-input', isCorrect: false },
            { textBn: '.form-control', textEn: '.form-control', isCorrect: true },
            { textBn: '.input-field', textEn: '.input-field', isCorrect: false },
            { textBn: '.text-box', textEn: '.text-box', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'প্রাইস ইনপুট (`৳` প্রিফিক্স + `.00` সাফিক্স)সহ একটি Input Group তৈরি করো।',
      briefEn:
        'Build a currency input group with a `৳` prefix before the field and `.00` suffix after it.',
      tasksBn: [
        'বামে `৳` এবং ডানে `.00` অ্যাডঅন রাখো।',
        'মাঝের ইনপুট বক্সটি বাকি জায়গা জুড়ে (`flex: 1`) রাখো।',
      ],
      tasksEn: [
        'Attach `৳` on the left and `.00` on the right.',
        'Allow the number input to fill the space in between.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div><input type="number" placeholder="500"></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .ig { display: flex; }
  .ig span { padding: 8px 12px; background: #e9ecef; border: 1px solid #ced4da; font-weight: 700; color: #495057; }
  .ig span:first-child { border-right: none; border-radius: 6px 0 0 6px; }
  .ig span:last-child { border-left: none; border-radius: 0 6px 6px 0; }
  .ig input { flex: 1; padding: 8px 10px; border: 1px solid #ced4da; outline: none; }
</style>
<div class="ig"><span>৳</span><input type="number" placeholder="500"><span>.00</span></div>`,
      hintBn: 'flex কন্টেইনারে প্রথম `span`-এ বাম কোণা এবং শেষ `span`-এ ডান কোণা গোল করো।',
      hintEn: 'Use `display: flex` and round only the outer corners of the first and last addons.',
    },
  },
  'select-checks-range': {
    shortTitleBn: 'সিলেক্ট, সুইচ ও রেঞ্জ',
    shortTitleEn: 'Select, Checks & Range',
    exercise: {
      promptBn:
        'একটি ফন্ট-সাইজ রেঞ্জ স্লাইডার বানাও যা নাড়ালে নিচের প্রিভিউ টেক্সটের সাইজ বদলে যাবে।',
      promptEn:
        'Connect the range slider so dragging it resizes the preview text live.',
      bsExample: `<label for="sz" class="form-label">Font Size</label>
<input type="range" class="form-range" min="14" max="32" id="sz">`,
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}input{width:100%}</style>
<input type="range" min="14" max="32" value="18">
<p id="txt">Preview Text</p>`,
      solutionHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}input{width:100%;accent-color:#0d6efd}</style>
<input type="range" min="14" max="32" value="18" oninput="document.getElementById('txt').style.fontSize=this.value+'px'">
<p id="txt" style="font-size:18px;font-weight:700">Preview Text (Drag slider!)</p>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap 5-এ `<input type="range">` স্লাইডার স্টাইল করার নির্ধারিত ক্লাস কোনটি?',
          questionEn: 'Which class styles an `<input type="range">` slider in Bootstrap 5?',
          explanationBn:
            'রেঞ্জ স্লাইডারের জন্য `.form-range` ক্লাস ব্যবহার করা হয়।',
          explanationEn:
            'Use `.form-range` to style HTML range sliders consistently.',
          options: [
            { textBn: '.form-slider', textEn: '.form-slider', isCorrect: false },
            { textBn: '.form-range', textEn: '.form-range', isCorrect: true },
            { textBn: '.range-control', textEn: '.range-control', isCorrect: false },
            { textBn: '.custom-range', textEn: '.custom-range', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেটিংস কার্ড তৈরি করো যাতে `<select>` ল্যাঙ্গুয়েজ ড্রপডাউন এবং একটি অন/অফ টগল সুইচ থাকবে।',
      briefEn:
        'Create a preferences box combining a styled language `<select>` menu with a live toggle switch.',
      tasksBn: [
        'ভাষা নির্বাচনের `<select>` মেনু সাজাও।',
        'একটি অন/অফ টগল সুইচ বানাও যা বর্তমান অবস্থা টেক্সটে দেখাবে।',
      ],
      tasksEn: [
        'Style a `<select>` control for picking a language.',
        'Include an interactive toggle switch displaying ON/OFF status.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<select><option>Bangla</option><option>English</option></select>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  select { width: 100%; padding: 8px; border-radius: 6px; border: 1px solid #ced4da; margin-bottom: 12px; }
  .row { display: flex; align-items: center; gap: 10px; font-size: 14px; }
</style>
<select onchange="document.getElementById('lang').textContent=this.value">
  <option value="Bangla">বাংলা</option>
  <option value="English">English</option>
</select>
<label class="row">
  <input type="checkbox" checked onchange="document.getElementById('sw').textContent=this.checked?'ON':'OFF'">
  <span>Language: <strong id="lang">Bangla</strong> • Auto-save: <strong id="sw">ON</strong></span>
</label>`,
      hintBn: 'select-এ `onchange` ও checkbox-এ `this.checked` ব্যবহার করো।',
      hintEn: 'Listen to `onchange` on both controls to update the summary.',
    },
  },
  'form-validation': {
    shortTitleBn: 'ফর্ম ভ্যালিডেশন',
    shortTitleEn: 'Form Validation',
    exercise: {
      promptBn:
        'ফর্ম সাবমিট করলে ইমেইলে `@` না থাকলে লাল `.invalid-feedback` আর থাকলে সবুজ `.valid-feedback` দেখাও।',
      promptEn:
        'Validate that the email contains `@` on submit and toggle green vs red feedback styling.',
      bsExample: `<form class="needs-validation" novalidate>
  <input type="email" class="form-control" required>
  <div class="invalid-feedback">সঠিক ইমেইল দাও।</div>
</form>`,
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}input{padding:8px;border:1px solid #ced4da;border-radius:6px}</style>
<form id="fm"><input id="em" placeholder="email"><button>Check</button></form>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  input { padding: 8px 10px; border: 1.5px solid #ced4da; border-radius: 6px; margin-right: 6px; }
  button { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
  .msg { margin-top: 8px; font-size: 13px; font-weight: 600; }
</style>
<form id="fm" novalidate>
  <input id="em" placeholder="name@example.com"><button type="submit">Validate</button>
  <div class="msg" id="msg"></div>
</form>
<script>
  document.getElementById('fm').addEventListener('submit', e => {
    e.preventDefault();
    const ok = document.getElementById('em').value.includes('@');
    const em = document.getElementById('em');
    const m = document.getElementById('msg');
    em.style.borderColor = ok ? '#198754' : '#dc3545';
    m.style.color = ok ? '#198754' : '#dc3545';
    m.textContent = ok ? 'সঠিক ইমেইল!' : 'ইমেইলে অবশ্যই @ থাকতে হবে।';
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap ফর্মে লাল এরর মেসেজটি দেখানোর জন্য কোন ডিভ ক্লাস ব্যবহার করা হয়?',
          questionEn: 'Which class holds the error helper caption beneath a form input?',
          explanationBn:
            'ভুল ইনপুটের নিচে `.invalid-feedback` এবং সঠিক ইনপুটের নিচে `.valid-feedback` ব্যবহার করা হয়।',
          explanationEn:
            '`.invalid-feedback` displays validation error messages below a control.',
          options: [
            { textBn: '.error-text', textEn: '.error-text', isCorrect: false },
            { textBn: '.invalid-feedback', textEn: '.invalid-feedback', isCorrect: true },
            { textBn: '.form-warn', textEn: '.form-warn', isCorrect: false },
            { textBn: '.bad-input', textEn: '.bad-input', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি পাসওয়ার্ড চেকার ফর্ম বানাও যেখানে কমপক্ষে ৬ অক্ষর না হলে সাবমিট আটকানো হবে ও লাল এরর দেখাবে।',
      briefEn:
        'Build a password strength check form requiring at least 6 characters with valid/invalid visual states.',
      tasksBn: [
        'ফর্ম সাবমিট `preventDefault()` করো।',
        '৬ অক্ষরের কম হলে লাল বর্ডার + এরর দেখাও, নাহলে সবুজ সাফল্য দেখাও।',
      ],
      tasksEn: [
        'Intercept submission using `e.preventDefault()`.',
        'Show red feedback under 6 characters and green feedback for 6+.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<form><input type="password"><button>Save</button></form>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  input { padding: 8px 10px; border: 1.5px solid #ced4da; border-radius: 6px; }
  button { margin-left: 6px; padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; }
  #fb { margin-top: 8px; font-size: 13px; font-weight: 600; }
</style>
<form onsubmit="event.preventDefault();const v=pw.value;const ok=v.length>=6;pw.style.borderColor=ok?'#198754':'#dc3545';fb.style.color=ok?'#198754':'#dc3545';fb.textContent=ok?'Strong password!':'Minimum 6 characters required.';">
  <input id="pw" type="password" placeholder="Min 6 chars"><button type="submit">Save</button>
  <div id="fb"></div>
</form>`,
      hintBn: '`pw.value.length >= 6` পরীক্ষা করে বর্ডার রঙ পরিবর্তন করো।',
      hintEn: 'Check `pw.value.length >= 6` inside the submit listener.',
    },
  },
  'flex-utilities': {
    shortTitleBn: 'ফ্লেক্স ইউটিলিটি',
    shortTitleEn: 'Flex Utilities',
    exercise: {
      promptBn:
        'একটি নোটিফিকেশন কার্ডে শিরোনাম বামে আর "View" বাটন একদম ডানে পাশাপাশি বসাও।',
      promptEn:
        'Align the notification label on the left and push the View button to the right edge using flex utilities.',
      bsExample: `<div class="d-flex justify-content-between align-items-center p-3 border rounded">
  <span>New Comment</span>
  <button class="btn btn-sm btn-primary">View</button>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 12px; border: 1px solid #dee2e6; border-radius: 8px; }
</style>
<div class="card">
  <span>New Lesson Published!</span>
  <button>View</button>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 16px; border: 1px solid #dee2e6; border-radius: 8px; }
  button { padding: 6px 12px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>
<div class="card">
  <strong>New Lesson Published!</strong>
  <button>View</button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফ্লেক্স আইটেমগুলোর মাঝে সমান ফাঁকা জায়গা তৈরি করতে Bootstrap 5-এ কোন ইউটিলিটি ক্লাস ব্যবহার হয়?',
          questionEn: 'Which utility adds consistent space between flex items without individual margin classes?',
          explanationBn:
            '`.gap-0` থেকে `.gap-5` ক্লাসগুলো ফ্লেক্স ও গ্রিড আইটেমগুলোর মাঝে পরিষ্কার ফাঁকা জায়গা যোগ করে।',
          explanationEn:
            'The `.gap-*` utilities control spacing cleanly between flex or grid children.',
          options: [
            { textBn: '.gap-*', textEn: '.gap-*', isCorrect: true },
            { textBn: '.space-*', textEn: '.space-*', isCorrect: false },
            { textBn: '.pad-between', textEn: '.pad-between', isCorrect: false },
            { textBn: '.flex-pad', textEn: '.flex-pad', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অ্যাভাটার + নাম + প্রো ব্যাজ (বামে) এবং Follow বাটন (ডানে) যুক্ত প্রোফাইল স্ট্রিপ তৈরি করো।',
      briefEn:
        'Create a user profile row with avatar and name grouped on the left and a Follow button pinned to the right.',
      tasksBn: [
        'বামের অংশে অ্যাভাটার ও নামকে `align-items: center; gap: 10px` দিয়ে সাজাও।',
        'পুরো সারিতে `justify-content: space-between` ব্যবহার করো।',
      ],
      tasksEn: [
        'Group avatar and text tightly on the left with `gap: 10px`.',
        'Pin the Follow button to the right using `justify-content: space-between`.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div><span>NS</span> <span>Naiem</span> <button>Follow</button></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .row { display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid #dee2e6; border-radius: 8px; }
  .left { display: flex; align-items: center; gap: 10px; }
  .av { width: 38px; height: 38px; border-radius: 50%; background: #198754; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; }
  button { padding: 6px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>
<div class="row">
  <div class="left"><div class="av">DS</div><div><strong>DevSchool</strong><br><small style="color:#6c757d">@devschool</small></div></div>
  <button onclick="this.textContent=this.textContent==='Follow'?'Following':'Follow'">Follow</button>
</div>`,
      hintBn: 'নেস্টেড `.left` ফ্লেক্স কন্টেইনার ও বাইরের `.row` ফ্লেক্স কন্টেইনার ব্যবহার করো।',
      hintEn: 'Nest a `.left` flex wrapper inside the outer `justify-content: space-between` row.',
    },
  },
  'spacing-sizing-helpers': {
    shortTitleBn: 'স্পেসিং ও ডার্ক মোড',
    shortTitleEn: 'Spacing & Dark Mode',
    exercise: {
      promptBn:
        'একটি কার্ডে সুন্দর প্যাডিং (`p-4`), গোল কোণা (`rounded-3`) ও শ্যাডো (`shadow-sm`) যোগ করো এবং থিম টগল চালু করো।',
      promptEn:
        'Give the card generous padding, rounded corners, subtle shadow, and a working light/dark toggle.',
      bsExample: `<div class="p-4 border rounded-3 shadow-sm" data-bs-theme="dark">
  <h4>Dark Card</h4>
</div>`,
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div id="c"><h4>Summary</h4><p>Clean spacing matters.</p></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 24px; border: 1px solid #dee2e6; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,.06); transition: .2s; }
  .card.dk { background: #1e293b; color: #f8fafc; border-color: #334155; }
  button { margin-top: 8px; padding: 6px 12px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; cursor: pointer; font-weight: 600; }
</style>
<div class="card" id="c">
  <h4 style="margin:0 0 6px">Summary</h4>
  <p style="margin:0;font-size:14px">Clean spacing & dark theme ready.</p>
  <button onclick="document.getElementById('c').classList.toggle('dk')">Toggle Dark</button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap স্পেসিং ইউটিলিটিতে `ms-3` কোন দিকে মার্জিন যোগ করে?',
          questionEn: 'Which side does `ms-3` apply margin to in LTR layouts?',
          explanationBn:
            '`m` মানে margin এবং `s` মানে start (বাম দিক), আর `3` হলো `1rem` (১৬px)।',
          explanationEn:
            '`m` = margin and `s` = start (left in LTR), adding `1rem` left margin.',
          options: [
            { textBn: 'ডান দিকে (margin-right)', textEn: 'Right side (margin-right)', isCorrect: false },
            { textBn: 'বাম দিকে (margin-inline-start)', textEn: 'Left side (margin-inline-start)', isCorrect: true },
            { textBn: 'ওপর-নিচ দুই দিকে', textEn: 'Top and bottom', isCorrect: false },
            { textBn: 'সব দিকে', textEn: 'All four sides', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনি থিম-প্রেফারেন্স কার্ড বানাও যেখানে `.mx-auto` সেন্টারিং, প্যাডিং ও ডার্ক/লাইট মোড টগল থাকবে।',
      briefEn:
        'Build a centered preference panel (`max-width: 340px`, auto horizontal margins) with an instant dark mode switcher.',
      tasksBn: [
        'বক্সটি মাঝখানে রাখো (`margin: auto`)।',
        'বাটনে ক্লিক করে সম্পূর্ণ থিম লাইট থেকে ডার্কে পরিবর্তন করো।',
      ],
      tasksEn: [
        'Center the card with `margin: 0 auto` and `max-width: 340px`.',
        'Toggle dark background and high-contrast text on click.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Centered Panel</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f1f5f9; }
  .box { max-width: 340px; margin: 0 auto; padding: 20px; border-radius: 12px; border: 1px solid #cbd5e1; background: #fff; color: #0f172a; transition: .2s; }
  .box.dark { background: #0f172a; color: #f8fafc; border-color: #334155; }
  button { margin-top: 10px; padding: 7px 14px; border: none; border-radius: 6px; background: #22c55e; color: #052e16; font-weight: 700; cursor: pointer; }
</style>
<div class="box" id="p">
  <h4 style="margin:0 0 6px">.mx-auto Theme Box</h4>
  <p style="margin:0;font-size:13px">Centered cleanly across screens.</p>
  <button onclick="document.getElementById('p').classList.toggle('dark')">Switch Theme</button>
</div>`,
      hintBn: '`.box`-এ `max-width: 340px; margin: 0 auto;` দাও।',
      hintEn: 'Combine `max-width: 340px` with `margin: 0 auto`.',
    },
  },
  'grid-breakpoints': {
    shortTitleBn: 'গ্রিড ব্রেকপয়েন্ট',
    shortTitleEn: 'Grid Breakpoints',
    exercise: {
      promptBn:
        'একটি প্রোডাক্ট গ্রিডের জন্য মোবাইলে ১ কলাম এবং ডেস্কটপ মোডে ৪ কলাম সেটআপ পরীক্ষা করো।',
      promptEn:
        'Switch the preview grid between 1-column mobile (`col-12`) and 4-column desktop (`col-lg-3`).',
      bsExample: `<div class="row g-3">
  <div class="col-12 col-md-6 col-lg-3">Item 1</div>
  <div class="col-12 col-md-6 col-lg-3">Item 2</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .g { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .c { background: #0d6efd; color: #fff; padding: 12px; border-radius: 6px; text-align: center; }
</style>
<div class="g"><div class="c">1</div><div class="c">2</div><div class="c">3</div><div class="c">4</div></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .g { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  @media (max-width: 520px) { .g { grid-template-columns: repeat(2, 1fr); } }
  .c { background: #0d6efd; color: #fff; padding: 12px; border-radius: 6px; text-align: center; font-weight: 700; }
</style>
<div class="g"><div class="c">1</div><div class="c">2</div><div class="c">3</div><div class="c">4</div></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap 5-এ ট্যাবলেট (`md`) ব্রেকপয়েন্ট কত পিক্সেল প্রস্থ থেকে শুরু হয়?',
          questionEn: 'At what viewport width does Bootstrap 5’s `md` breakpoint begin?',
          explanationBn:
            '`sm` শুরু হয় 576px থেকে এবং `md` শুরু হয় 768px থেকে।',
          explanationEn:
            'The `md` breakpoint activates at `768px` and above.',
          options: [
            { textBn: '576px', textEn: '576px', isCorrect: false },
            { textBn: '768px', textEn: '768px', isCorrect: true },
            { textBn: '992px', textEn: '992px', isCorrect: false },
            { textBn: '1200px', textEn: '1200px', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ইন্টারঅ্যাক্টিভ প্রিভিউ বানাও যাতে বোতামে ক্লিক করে ১, ২ এবং ৩ কলামের ব্রেকপয়েন্ট ভিউ টেস্ট করা যায়।',
      briefEn:
        'Build an interactive breakpoint viewer letting learners toggle 1-column, 2-column, and 3-column layouts.',
      tasksBn: [
        'Mobile (1), Tablet (2) ও Desktop (3) বাটন রাখো।',
        'ক্লিক করলে গ্রিড কলাম সংখ্যা তাৎক্ষণিক বদলে দাও।',
      ],
      tasksEn: [
        'Create Mobile, Tablet, and Desktop toggle buttons.',
        'Dynamically update grid column count on click.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<button>1 Col</button><button>2 Col</button><div>A</div><div>B</div><div>C</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  button { padding: 6px 10px; margin: 0 6px 12px 0; border: 1px solid #ced4da; background: #fff; border-radius: 6px; cursor: pointer; font-weight: 600; }
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .item { background: #198754; color: #fff; padding: 14px; border-radius: 6px; text-align: center; font-weight: 700; }
</style>
<button onclick="gr.style.gridTemplateColumns='1fr'">col-12</button>
<button onclick="gr.style.gridTemplateColumns='repeat(2,1fr)'">col-md-6</button>
<button onclick="gr.style.gridTemplateColumns='repeat(3,1fr)'">col-lg-4</button>
<div class="g" id="gr"><div class="item">Card 1</div><div class="item">Card 2</div><div class="item">Card 3</div></div>`,
      hintBn: '`gridTemplateColumns` স্টাইল বদলে কলাম সংখ্যা পরিবর্তন করো।',
      hintEn: 'Update `element.style.gridTemplateColumns` on button click.',
    },
  },
  'grid-advanced': {
    shortTitleBn: 'অফসেট ও অর্ডারিং',
    shortTitleEn: 'Offsets & Ordering',
    exercise: {
      promptBn:
        'একটি ১২-কলাম গ্রিডের মাঝের ৪ কলামে (বামে ৪ কলাম অফসেট রেখে) একটি বক্স বসাও।',
      promptEn:
        'Center a 4-column card horizontally by starting after a 4-column left offset.',
      bsExample: `<div class="row">
  <div class="col-md-4 offset-md-4">Centered 4-col box</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .g { display: grid; grid-template-columns: repeat(12, 1fr); }
  .b { grid-column: 1 / span 4; background: #0d6efd; color: #fff; padding: 12px; border-radius: 6px; text-align: center; }
</style>
<div class="g"><div class="b">Move to center</div></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .g { display: grid; grid-template-columns: repeat(12, 1fr); background: #f1f5f9; padding: 10px; border-radius: 8px; }
  .b { grid-column: 5 / span 4; background: #0d6efd; color: #fff; padding: 12px; border-radius: 6px; text-align: center; font-weight: 700; }
</style>
<div class="g"><div class="b">.col-4 .offset-4</div></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.col-md-4` ও `.offset-md-4` ব্যবহার করলে কলামের ডান দিকে কত কলাম ফাঁকা থাকে?',
          questionEn: 'When using `.col-md-4` with `.offset-md-4`, how many empty columns remain on the right?',
          explanationBn:
            'মোট ১২ কলাম: বামে ৪ অফসেট + ৪ কলাম বক্স = ৮ কলাম। তাই ডানে ৪ কলাম ফাঁকা থাকে।',
          explanationEn:
            '12 total - 4 offset - 4 column width = 4 empty columns on the right.',
          options: [
            { textBn: '২ কলাম', textEn: '2 columns', isCorrect: false },
            { textBn: '৪ কলাম', textEn: '4 columns', isCorrect: true },
            { textBn: '৬ কলাম', textEn: '6 columns', isCorrect: false },
            { textBn: '০ কলাম', textEn: '0 columns', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেকশনে "Flip Order" বাটন রাখো যা ফ্লেক্স `order` প্রোপার্টি বদলে বাম-ডান কলাম অদলবদল করবে।',
      briefEn:
        'Build a 2-column section with a "Flip Order" button that reverses visual column order using CSS `order`.',
      tasksBn: [
        'দুটি কলাম রাখো: "Feature Text" এবং "Illustration".',
        'বাটনে ক্লিক করলে দুটির `order` অদলবদল করো।',
      ],
      tasksEn: [
        'Render "Feature Text" and "Illustration" side by side.',
        'Swap their visual `order` values on button click.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Text</div><div>Image</div><button>Flip</button>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .r { display: flex; gap: 10px; margin-bottom: 10px; }
  .c { flex: 1; padding: 16px; border-radius: 8px; color: #fff; font-weight: 700; text-align: center; }
  button { padding: 7px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>
<div class="r">
  <div class="c" id="c1" style="background:#0d6efd;order:1">Feature Text</div>
  <div class="c" id="c2" style="background:#198754;order:2">Illustration</div>
</div>
<button onclick="const f=c1.style.order==='1';c1.style.order=f?2:1;c2.style.order=f?1:2">Flip Order</button>`,
      hintBn: 'ফ্লেক্স কন্টেইনারে `style.order` ১ ও ২-এর মধ্যে অদলবদল করো।',
      hintEn: 'Toggle `style.order` between `1` and `2` on both flex items.',
    },
  },
  'icons-customization': {
    shortTitleBn: 'আইকন ও কাস্টম থিম',
    shortTitleEn: 'Icons & Customization',
    exercise: {
      promptBn:
        'CSS Variable (`--brand`) ব্যবহার করে বাটন ও বর্ডারের রঙ একসাথে পরিবর্তন করার সিস্টেম বানাও।',
      promptEn:
        'Drive button fill and card border color from a single `--brand` CSS variable.',
      bsExample: `:root {
  --bs-primary: #10b981;
  --bs-primary-rgb: 16, 185, 129;
}`,
      starterHtml: `<style>
  :root { --brand: #0d6efd; }
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  button { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; }
</style>
<button>Brand Action</button>`,
      solutionHtml: `<style>
  :root { --brand: #10b981; }
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .box { padding: 16px; border: 2px solid var(--brand); border-radius: 10px; }
  button { padding: 8px 14px; border: none; border-radius: 6px; background: var(--brand); color: #fff; font-weight: 700; cursor: pointer; }
</style>
<div class="box">
  <button onclick="document.documentElement.style.setProperty('--brand','#7c3aed')">Switch to Purple</button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Sass ফাইল কম্পাইল না করেই রানটাইমে Bootstrap-এর প্রাইমারি রঙ বদলানোর সবচেয়ে সহজ উপায় কী?',
          questionEn: 'What is the quickest way to re-theme Bootstrap colors without compiling Sass?',
          explanationBn:
            'Bootstrap 5 CSS Custom Properties সমর্থন করে — `:root`-এ `--bs-primary` ও `--bs-primary-rgb` ওভাররাইড করলেই রঙ বদলে যায়।',
          explanationEn:
            'Override Bootstrap CSS custom properties like `--bs-primary` and `--bs-primary-rgb` in `:root`.',
          options: [
            { textBn: 'CSS Custom Properties (--bs-*) ওভাররাইড করা', textEn: 'Overriding CSS variables (--bs-*)', isCorrect: true },
            { textBn: 'HTML ট্যাগের নাম বদলানো', textEn: 'Renaming HTML tags', isCorrect: false },
            { textBn: 'সব বাটনে style="" লেখা', textEn: 'Inline styles on every button', isCorrect: false },
            { textBn: 'jQuery ইনস্টল করা', textEn: 'Installing jQuery', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '৩টি রঙের সোয়াচ বাটনসহ একটি থিম-সিলেক্টর তৈরি করো যা একটি মিনি প্রিভিউ কার্ডের ব্যাকগ্রাউন্ড ও অ্যাক্সেন্ট বদলাবে।',
      briefEn:
        'Create a 3-swatch theme selector updating `--brand` across a preview card and action button.',
      tasksBn: [
        'Blue, Emerald এবং Coral সোয়াচ বাটন বানাও।',
        'ক্লিক করলে `--brand` আপডেট করো।',
      ],
      tasksEn: [
        'Create Blue, Emerald, and Coral theme buttons.',
        'Update the root `--brand` CSS variable when clicked.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Preview</div><button>Blue</button><button>Green</button>`,
      solutionHtml: `<style>
  :root { --brand: #0d6efd; }
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 16px; border-left: 5px solid var(--brand); background: #f8fafc; border-radius: 8px; margin-bottom: 12px; }
  .cta { padding: 7px 14px; background: var(--brand); color: #fff; border: none; border-radius: 6px; font-weight: 700; }
  .sw button { margin-right: 6px; padding: 6px 10px; border: 1px solid #ced4da; background: #fff; border-radius: 6px; cursor: pointer; }
</style>
<div class="card"><strong>Themed Card</strong><br><br><button class="cta">★ Starred Action</button></div>
<div class="sw">
  <button onclick="document.documentElement.style.setProperty('--brand','#0d6efd')">Blue</button>
  <button onclick="document.documentElement.style.setProperty('--brand','#10b981')">Emerald</button>
  <button onclick="document.documentElement.style.setProperty('--brand','#f43f5e')">Coral</button>
</div>`,
      hintBn: '`document.documentElement.style.setProperty("--brand", hex)` ব্যবহার করো।',
      hintEn: 'Call `document.documentElement.style.setProperty("--brand", color)`.',
    },
  },
  'best-practices': {
    shortTitleBn: 'সেরা অভ্যাস',
    shortTitleEn: 'Best Practices',
    exercise: {
      promptBn:
        'একটি ফর্মের ভেতরে থাকা "Cancel" বাটনে যেন ক্লিক করলে ফর্ম সাবমিট না হয়, সেজন্য সঠিক `type` যোগ করো ও `aria-label` নিশ্চিত করো।',
      promptEn:
        'Prevent the Cancel icon button inside the form from triggering submission and provide an accessible label.',
      bsExample: `<form>
  <button type="button" class="btn btn-outline-secondary" aria-label="ফর্ম বাতিল করো">✕</button>
  <button type="submit" class="btn btn-primary">Save</button>
</form>`,
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<form onsubmit="event.preventDefault();out.textContent='Submitted!'">
  <button>✕ Cancel</button>
  <button>Save</button>
  <p id="out"></p>
</form>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  button { padding: 7px 12px; border-radius: 6px; cursor: pointer; margin-right: 6px; border: 1px solid #ced4da; }
  .save { background: #0d6efd; color: #fff; border-color: #0d6efd; font-weight: 600; }
</style>
<form onsubmit="event.preventDefault();out.textContent='Form Submitted!'">
  <button type="button" aria-label="Cancel action" onclick="out.textContent='Cancelled safely without submit'">✕</button>
  <button type="submit" class="save">Save</button>
  <p id="out" style="font-size:13px;color:#198754;font-weight:600"></p>
</form>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap-এর রেসপন্সিভ ক্লাসগুলোকে ভেঙে যাওয়া থেকে বাঁচাতে নিজস্ব CSS-এ কী ব্যবহার করা এড়িয়ে চলা উচিত?',
          questionEn: 'What CSS keyword should you avoid in custom styles so Bootstrap utilities remain overridable?',
          explanationBn:
            'নিজস্ব CSS-এ `!important` ব্যবহার করলে Bootstrap-এর utility ও breakpoint ক্লাসগুলো কাজ করা বন্ধ করে দেয়।',
          explanationEn:
            'Overusing `!important` breaks Bootstrap responsive utility overrides.',
          options: [
            { textBn: 'var()', textEn: 'var()', isCorrect: false },
            { textBn: '!important', textEn: '!important', isCorrect: true },
            { textBn: 'rem units', textEn: 'rem units', isCorrect: false },
            { textBn: 'flex-wrap', textEn: 'flex-wrap', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অ্যাক্সেসিবল টুলবার তৈরি করো যেখানে ৩টি আইকন বাটনে `type="button"`, স্পষ্ট `aria-label` এবং কিবোর্ড ফোকাস রিং থাকবে।',
      briefEn:
        'Build an accessible 3-button toolbar with `type="button"`, clear `aria-label` text, and high-visibility focus rings.',
      tasksBn: [
        'Edit, Share এবং Delete আইকন বাটন রাখো।',
        'ক্লিক করলে বাটনের `aria-label` নিচে স্ট্যাটাস হিসেবে দেখাও।',
      ],
      tasksEn: [
        'Include Edit, Share, and Delete icon buttons.',
        'Display the clicked button’s `aria-label` below to verify semantic naming.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<button>✏️</button><button>🔗</button><button>🗑</button>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .bar { display: flex; gap: 8px; }
  button { padding: 8px 12px; border: 1px solid #cbd5e1; background: #fff; border-radius: 6px; cursor: pointer; font-size: 16px; }
  button:focus-visible { outline: 3px solid rgba(13,110,253,.4); }
</style>
<div class="bar">
  <button type="button" aria-label="Edit Document" onclick="st.textContent=this.getAttribute('aria-label')">✏️</button>
  <button type="button" aria-label="Share Link" onclick="st.textContent=this.getAttribute('aria-label')">🔗</button>
  <button type="button" aria-label="Delete Item" onclick="st.textContent=this.getAttribute('aria-label')">🗑</button>
</div>
<p id="st" style="font-size:13px;color:#0d6efd;font-weight:600">Click or Tab through buttons</p>`,
      hintBn: '`:focus-visible` দিয়ে ফোকাস রিং যোগ করো এবং `getAttribute("aria-label")` পড়ো।',
      hintEn: 'Style `:focus-visible` outlines and read `this.getAttribute("aria-label")`.',
    },
  },
}
