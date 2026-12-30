import type { HtmlChapterDef } from './types'

/**
 * Batch 9 (Lessons 41–45):
 *   41. form-attributes       — HTML Form Attributes
 *   42. form-elements         — HTML Form Elements
 *   43. input-types           — HTML Input Types
 *   44. input-attributes      — HTML Input Attributes
 *   45. input-form-attributes — HTML Input Form Attributes
 *
 * Group: html-forms
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_09: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 41. HTML Form Attributes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'form-attributes',
    groupKey: 'html-forms',
    sortOrder: 41,
    titleBn: 'HTML ফর্ম অ্যাট্রিবিউট (Action, Method, Target)',
    titleEn: 'HTML Form Attributes',
    contentBn: `ফর্ম বানিয়ে তো ফেললে, কিন্তু সাবমিট বাটনে চাপ দিলে তথ্যটা **কোথায় যাবে** আর **কীভাবে পাঠানো হবে**? এই দুটো সিদ্ধান্তই নিয়ন্ত্রণ করে **HTML \`<form>\` অ্যাট্রিবিউট**—বিশেষ করে \`action\`, \`method\`, \`target\`, \`autocomplete\` আর \`novalidate\`।

সহজ উদাহরণ দিয়ে ভাবো: তুমি কুরিয়ারে পার্সেল পাঠাচ্ছ। \`action\` হলো **গন্তব্যের ঠিকানা**, আর \`method\` হলো পার্সেলটা **খোলা খামে (\`GET\`)** পাঠাবে নাকি **সিল করা প্যাকেটে (\`POST\`)** পাঠাবে!

## ফর্মের ৫টি দরকারি অ্যাট্রিবিউট

| অ্যাট্রিবিউট | কাজ কী | কখন ব্যবহার করবা |
| --- | --- | --- |
| \`action="/submit"\` | ডাটা কোন সার্ভার URL-এ যাবে | প্রতিটি ব্যাকএন্ড-সংযুক্ত ফর্মে |
| \`method="get"\` বা \`"post"\` | পাঠানোর HTTP পদ্ধতি | সার্চে \`GET\`, লগইন/পাসওয়ার্ড/ফর্মে \`POST\` |
| \`target="_blank"\` | রেসপন্স নতুন ট্যাবে বা বর্তমান ট্যাবে খুলবে | আলাদা পেজে রসিদ/রেজাল্ট দেখাতে চাইলে |
| \`autocomplete="on"\` | ব্রাউজার আগের টাইপ করা নাম/ইমেইল সাজেশন দেবে | ইউজার-ফ্রেন্ডলি লগইন বা চেকআউট ফর্মে |
| \`novalidate\` | সাবমিটের আগে ব্রাউজারের অটো ভ্যালিডেশন বন্ধ করে | কাস্টম JavaScript ভ্যালিডেশন চালাতে চাইলে |

## \`GET\` বনাম \`POST\` — কোনটা কখন?

- **\`method="get"\` (ডিফল্ট):** ফর্মের তথ্য URL-এর পেছনে জুড়ে যায় (যেমন \`/search?q=html\`)। এটা **বুকমার্ক** করা যায়, তাই সার্চ বক্স বা ফিল্টারের জন্য সেরা। কিন্তু পাসওয়ার্ড বা গোপন ডাটায় **কখনো \`GET\` ব্যবহার কোরো না**—কারণ ব্রাউজার হিস্ট্রি ও URL-এ সব ফাঁস হয়ে যায়!
- **\`method="post"\`:** ডাটা HTTP request body-র ভেতরে লুকানো অবস্থায় সার্ভারে যায়, URL-এ কিছু দেখায় না। লগইন, সাইনআপ, পেমেন্ট বা বড় মেসেজের জন্য সবসময় \`POST\`।

## লাইভ ডেমো: \`GET\` URL কীভাবে তৈরি হয় (TryIt)

নিচের ফর্মে শব্দ ও ক্যাটাগরি দিয়ে সাবমিট চাপো—দেখবে \`GET\` মেথডে \`action\` ও ইনপুট মিলে কেমন URL তৈরি হয়:

\`\`\`html
<form
  action="/courses/search"
  method="get"
  autocomplete="on"
  style="font-family: sans-serif; max-width: 340px;"
  onsubmit="event.preventDefault(); const url = this.getAttribute('action') + '?q=' + encodeURIComponent(this.q.value) + '&level=' + encodeURIComponent(this.level.value); document.getElementById('urlPreview').textContent = 'GET → ' + url;"
>
  <label for="qBox" style="font-weight: bold;">কী খুঁজতে চাও?</label><br>
  <input
    id="qBox"
    name="q"
    type="text"
    value="HTML Forms"
    style="width: 100%; padding: 8px; margin: 6px 0 10px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <label for="lvl" style="font-weight: bold;">লেভেল:</label><br>
  <select id="lvl" name="level" style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;">
    <option value="beginner">Beginner</option>
    <option value="pro">Pro</option>
  </select>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    সার্চ URL দেখাও
  </button>

  <p id="urlPreview" style="margin-top: 10px; font-family: monospace; color: #22C55E; word-break: break-all;"></p>
</form>
\`\`\`

[[warn]]
**ফাইল আপলোড করার সময় আরেকটা অ্যাট্রিবিউট লাগে!** ফর্মের ভেতর যদি \`<input type="file">\` রাখো, তবে \`method="post"\`-এর পাশাপাশি অবশ্যই **\`enctype="multipart/form-data"\`** লিখতে হবে—নইলে সার্ভারে ছবি বা PDF ফাইল পৌঁছাবেই না, শুধু ফাইলের নাম যাবে!
[[/warn]]

[[tip]]
আধুনিক React/Next.js বা Fetch API অ্যাপে \`action\` না দিয়ে JavaScript-এর \`onSubmit\` দিয়ে ডাটা পাঠানো হয়। তবে বেসিক HTML ফর্মে \`action\` ফাঁকা রাখলে সেটা বর্তমান পেজের URL-ই সাবমিট করে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Building inputs is only half the job—the **HTML \`<form>\` attributes** decide **where** that data goes, **how** it travels over the network, and **how** the browser treats it before sending.

Think of a form like mailing an envelope: \`action\` is the **destination address**, while \`method\` picks between writing the note on a **public postcard (\`GET\`)** or sealing it inside an **envelope (\`POST\`)**.

## Core \`<form>\` attributes at a glance

| Attribute | Purpose | Typical usage |
| --- | --- | --- |
| \`action="/login"\` | Server endpoint receiving the data | Signup, contact, search routes |
| \`method="get"\` / \`"post"\` | HTTP request method | \`GET\` for search, \`POST\` for passwords/data |
| \`target="_blank"\` | Where the server response opens | Open printable receipts in a new tab |
| \`autocomplete="on"\` | Lets browsers suggest saved info | Faster checkout & login flows |
| \`novalidate\` | Skips native browser popup checks | Custom JavaScript validation UIs |

## Choosing \`GET\` vs. \`POST\`

- **\`method="get"\` (default):** Appends form fields directly onto the URL query string (\`/search?q=css\`). Great for search filters because users can bookmark or share the URL. **Never** use \`GET\` for passwords, tokens, or personal details—everything stays visible in browser history and server logs.
- **\`method="post"\`:** Sends values inside the HTTP request body instead of the URL. Always use \`POST\` for login, registration, file uploads, and database writes.

## Inspect how \`GET\` builds a query URL (TryIt)

Change the keyword or track below and submit to preview the exact request path a \`GET\` form generates:

\`\`\`html
<form
  action="/courses/search"
  method="get"
  autocomplete="on"
  style="font-family: sans-serif; max-width: 340px;"
  onsubmit="event.preventDefault(); const url = this.getAttribute('action') + '?q=' + encodeURIComponent(this.q.value) + '&level=' + encodeURIComponent(this.level.value); document.getElementById('urlPreview').textContent = 'GET → ' + url;"
>
  <label for="qBox" style="font-weight: bold;">Search topic:</label><br>
  <input
    id="qBox"
    name="q"
    type="text"
    value="HTML Forms"
    style="width: 100%; padding: 8px; margin: 6px 0 10px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <label for="lvl" style="font-weight: bold;">Level:</label><br>
  <select id="lvl" name="level" style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;">
    <option value="beginner">Beginner</option>
    <option value="pro">Pro</option>
  </select>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    Build GET URL
  </button>

  <p id="urlPreview" style="margin-top: 10px; font-family: monospace; color: #22C55E; word-break: break-all;"></p>
</form>
\`\`\`

[[warn]]
**Uploading files? Add \`enctype\`!** Whenever a form contains \`<input type="file">\`, you must set both \`method="post"\` and \`enctype="multipart/form-data"\`. Without \`multipart/form-data\`, browsers only send the filename string instead of the actual file bytes.
[[/warn]]

[[tip]]
Need custom error banners instead of default browser tooltips? Add \`novalidate\` to the \`<form>\` tag while keeping semantic attributes like \`required\` and \`type="email"\` for JavaScript validation.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি লগইন ফর্ম (ইমেইল ও পাসওয়ার্ড) তৈরি করার সময় কেন সবসময় method="post" ব্যবহার করা উচিত?',
        questionEn: 'Why must a login or password form always use method="post" instead of method="get"?',
        explanationBn: 'GET ব্যবহার করলে পাসওয়ার্ড URL-এর শেষে (?password=123) দৃশ্যমান হয়ে যায় এবং ব্রাউজার হিস্ট্রি ও সার্ভার লগে জমা থাকে; POST ডাটা request body-তে গোপন রাখে।',
        explanationEn: 'GET exposes field values directly inside the URL and browser history, whereas POST sends data securely inside the HTTP request body.',
        options: [
          { textBn: 'কারণ GET দিলে পাসওয়ার্ড সরাসরি URL-এ দেখা যায়; POST ডাটা body-তে রাখে', textEn: 'Because GET exposes values in the URL while POST keeps them in the request body', isCorrect: true },
          { textBn: 'কারণ GET-এ কখনো button ট্যাগ কাজ করে না', textEn: 'Because buttons do not work with GET', isCorrect: false },
          { textBn: 'কারণ POST দিলে CSS স্টাইল সুন্দর হয়', textEn: 'Because POST applies CSS styling automatically', isCorrect: false },
          { textBn: 'কারণ HTML5-এ GET নিষিদ্ধ করা হয়েছে', textEn: 'Because GET is deprecated in HTML5', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্মের ভেতর ছবি বা PDF ফাইল (<input type="file">) আপলোড করতে চাইলে method="post"-এর সাথে আর কোন অ্যাট্রিবিউট দেওয়া বাধ্যতামূলক?',
        questionEn: 'Which <form> attribute must accompany method="post" whenever a form uploads files via <input type="file">?',
        explanationBn: 'ফাইলের আসল বাইনারি ডাটা সার্ভারে পাঠাতে enctype="multipart/form-data" ব্যবহার করা বাধ্যতামূলক।',
        explanationEn: 'enctype="multipart/form-data" instructs the browser to transmit raw file contents instead of plain text.',
        options: [
          { textBn: 'enctype="multipart/form-data"', textEn: 'enctype="multipart/form-data"', isCorrect: true },
          { textBn: 'autocomplete="file"', textEn: 'autocomplete="file"', isCorrect: false },
          { textBn: 'novalidate="file"', textEn: 'novalidate="file"', isCorrect: false },
          { textBn: 'target="_upload"', textEn: 'target="_upload"', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 42. HTML Form Elements
  // ────────────────────────────────────────────────────────────
  {
    slug: 'form-elements',
    groupKey: 'html-forms',
    sortOrder: 42,
    titleBn: 'HTML ফর্ম এলিমেন্টসমূহ',
    titleEn: 'HTML Form Elements',
    contentBn: `ফর্ম মানেই শুধু \`<input>\` আর সাবমিট বাটন নয়। ইউজারের কাছ থেকে জেলা বাছাই, লম্বা ঠিকানা বা মতামত নেওয়া, কিংবা বড় ফর্মকে সুন্দর সেকশনে ভাগ করার জন্য HTML-এ চমৎকার সব **Form Elements** রয়েছে: \`<select>\`, \`<textarea>\`, \`<fieldset>\`, \`<legend>\`, \`<datalist>\`, \`<button>\` এবং \`<output>\`।

## সবচেয়ে দরকারি ৭টি ফর্ম এলিমেন্ট

| এলিমেন্ট | কাজ কী | আসল উদাহরণ |
| --- | --- | --- |
| \`<label>\` | ইনপুটের পরিচয় ও ক্লিক-যোগ্য শিরোনাম | "তোমার জেলা বাছো" |
| \`<select>\` + \`<option>\` | ড্রপডাউন তালিকা (অনেক অপশন জায়গা বাঁচিয়ে) | বিভাগ বা দেশের নাম নির্বাচন |
| \`<textarea>\` | বহু লাইনের বড় লেখা লেখার বক্স | ঠিকানা, কমেন্ট বা প্রজেক্ট বিবরণ |
| \`<fieldset>\` + \`<legend>\` | সম্পর্কিত ইনপুটগুলোর চারপাশে বর্ডার ও শিরোনাম | "ব্যক্তিগত তথ্য" বক্স |
| \`<datalist>\` | ইনপুটে টাইপ করলে অটো-সাজেশন দেখায় | শহরের নাম টাইপের সময় সাজেশন |
| \`<button>\` | টেক্সট বা আইকনসহ কাস্টমাইজযোগ্য বাটন | Submit বা Reset বাটন |
| \`<output>\` | হিসাব-নিকাশের লাইভ ফলাফল দেখানো | স্লাইডার সরালে মোট দাম দেখানো |

## সব এলিমেন্ট একসাথে লাইভ ফর্মে দেখো (TryIt)

নিচের উদাহরণে ড্রপডাউন, গ্রুপ করা অপশন (\`<optgroup>\`), \`<datalist>\` সার্চ, \`<fieldset>\` আর \`<textarea>\` একসাথে পরীক্ষা করে দেখো:

\`\`\`html
<form
  style="font-family: sans-serif; max-width: 360px;"
  onsubmit="event.preventDefault(); document.getElementById('outMsg').value = 'সেভ হয়েছে: ' + this.city.value + ' | ' + this.role.value;"
>
  <fieldset style="border: 1px solid #22C55E; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <legend style="padding: 0 6px; font-weight: bold; color: #22C55E;">কোর্স এনরোলমেন্ট</legend>

    <label for="role" style="font-weight: bold;">পছন্দের ট্র্যাক:</label><br>
    <select id="role" name="role" style="width: 100%; padding: 7px; margin: 5px 0 10px; border-radius: 6px;">
      <optgroup label="Web Design">
        <option value="HTML & CSS">HTML &amp; CSS</option>
        <option value="Tailwind CSS">Tailwind CSS</option>
      </optgroup>
      <optgroup label="Programming">
        <option value="JavaScript" selected>JavaScript</option>
        <option value="Python">Python</option>
      </optgroup>
    </select>

    <label for="city" style="font-weight: bold;">শহর (টাইপ করলে সাজেশন আসবে):</label><br>
    <input id="city" name="city" list="bdCities" placeholder="Dhaka, Chattogram..." style="width: 100%; padding: 7px; margin: 5px 0 10px; border-radius: 6px;">
    <datalist id="bdCities">
      <option value="Dhaka">
      <option value="Chattogram">
      <option value="Sylhet">
      <option value="Rajshahi">
      <option value="Kolkata">
    </datalist>

    <label for="bio" style="font-weight: bold;">সংক্ষিপ্ত লক্ষ্য:</label><br>
    <textarea id="bio" name="bio" rows="3" placeholder="কেন কোডিং শিখতে চাও?" style="width: 100%; padding: 7px; margin-top: 5px; border-radius: 6px;"></textarea>
  </fieldset>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    🚀 তথ্য জমা দাও
  </button>
  <p style="margin-top: 8px;">ফলাফল: <output id="outMsg" style="color: #22C55E; font-weight: bold;"></output></p>
</form>
\`\`\`

[[warn]]
**\`<form>\`-এর ভেতর \`<button>\` ট্যাগের গোপন বিপদ!** তুমি যদি শুধু \`<button>খুলুন</button>\` লেখো এবং \`type="button"\` না দাও, তবে ব্রাউজার সেটিকে **স্বয়ংক্রিয়ভাবে \`type="submit"\` ধরে নেয়**! ফলে কোনো টোগল বা ডিলিট বাটনে ক্লিক করলেই পুরো ফর্ম অজান্তে সাবমিট হয়ে পেজ রিলোড হয়ে যাবে।
[[/warn]]

[[tip]]
\`<select>\` আর \`<datalist>\`-এর পার্থক্য মনে রাখো: \`<select>\`-এ ইউজার শুধু নির্দিষ্ট লিস্ট থেকেই বাছতে পারে, আর \`<datalist>\`-এ ইউজার সাজেশন থেকে বাছতে পারে **আবার নিজের নতুন টেক্সটও** টাইপ করতে পারে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Real-world forms go far beyond plain text boxes. When you need dropdown menus, multi-line comment boxes, searchable autocomplete suggestions, or neat visual groupings, HTML provides dedicated **form elements** built right into the browser.

## The 7 core HTML form elements

| Element | What it builds | Everyday example |
| --- | --- | --- |
| \`<label>\` | Clickable accessible field title | "Choose your country" |
| \`<select>\` + \`<option>\` | Compact dropdown list | Shipping region or plan tier |
| \`<textarea>\` | Resizable multi-line text area | Feedback message or street address |
| \`<fieldset>\` + \`<legend>\` | Grouped section box with caption | "Billing Address" section |
| \`<datalist>\` | Autocomplete suggestion list for an \`<input>\` | City or framework picker |
| \`<button>\` | Flexible button supporting HTML/icons | Submit, toggle, or clear action |
| \`<output>\` | Semantic target for calculated values | Live price or slider total |

## Putting all form elements together (TryIt)

Explore grouped options (\`<optgroup>\`), \`<datalist>\` autocomplete suggestions, \`<fieldset>\` framing, and \`<output>\` in action:

\`\`\`html
<form
  style="font-family: sans-serif; max-width: 360px;"
  onsubmit="event.preventDefault(); document.getElementById('outMsg').value = 'Saved: ' + this.city.value + ' | ' + this.role.value;"
>
  <fieldset style="border: 1px solid #22C55E; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
    <legend style="padding: 0 6px; font-weight: bold; color: #22C55E;">Developer Profile</legend>

    <label for="role" style="font-weight: bold;">Primary focus:</label><br>
    <select id="role" name="role" style="width: 100%; padding: 7px; margin: 5px 0 10px; border-radius: 6px;">
      <optgroup label="Frontend">
        <option value="HTML & CSS">HTML &amp; CSS</option>
        <option value="React">React</option>
      </optgroup>
      <optgroup label="Backend">
        <option value="Node.js" selected>Node.js</option>
        <option value="Python">Python</option>
      </optgroup>
    </select>

    <label for="city" style="font-weight: bold;">Time zone / City (type for suggestions):</label><br>
    <input id="city" name="city" list="cityList" placeholder="Dhaka, London, Tokyo..." style="width: 100%; padding: 7px; margin: 5px 0 10px; border-radius: 6px;">
    <datalist id="cityList">
      <option value="Dhaka">
      <option value="London">
      <option value="New York">
      <option value="Singapore">
      <option value="Tokyo">
    </datalist>

    <label for="bio" style="font-weight: bold;">Short bio:</label><br>
    <textarea id="bio" name="bio" rows="3" placeholder="Tell us what you are building..." style="width: 100%; padding: 7px; margin-top: 5px; border-radius: 6px;"></textarea>
  </fieldset>

  <button type="submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
    Save Profile
  </button>
  <p style="margin-top: 8px;">Status: <output id="outMsg" style="color: #22C55E; font-weight: bold;"></output></p>
</form>
\`\`\`

[[warn]]
**Watch out for \`<button>\` inside a \`<form>\`!** A \`<button>\` with no \`type\` attribute defaults to **\`type="submit"\`**, NOT \`type="button"\`. Clicking an "Add row" or "Cancel" button without \`type="button"\` will unexpectedly submit your entire form!
[[/warn]]

[[tip]]
Pick \`<select>\` when users must choose strictly from fixed options, and pick \`<input list="...">\` paired with \`<datalist>\` when you want helpful suggestions without blocking custom entries.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '<form>-এর ভেতরে কোনো <button> ট্যাগে type অ্যাট্রিবিউট না লিখলে ব্রাউজার সেটিকে ডিফল্ট কী হিসেবে কাজ করায়?',
        questionEn: 'Inside a <form>, what is the default type behavior of a <button> element if you omit its type attribute?',
        explanationBn: 'অনেকেই type="button" ভেবে ভুল করেন, কিন্তু <form>-এর ভেতরে ডিফল্ট <button> সবসময় type="submit" হিসেবে কাজ করে।',
        explanationEn: 'A <button> inside a <form> defaults to type="submit", which triggers form submission unless explicitly set to type="button".',
        options: [
          { textBn: 'type="submit"', textEn: 'type="submit"', isCorrect: true },
          { textBn: 'type="button"', textEn: 'type="button"', isCorrect: false },
          { textBn: 'type="reset"', textEn: 'type="reset"', isCorrect: false },
          { textBn: 'ক্লিক করলে কিছুই হয় না', textEn: 'Nothing happens on click', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বড় ফর্মের অনেকগুলো ইনপুটকে একসাথে বর্ডার দিয়ে ঘিরে গ্রুপ করার জন্য কোন দুটি ট্যাগ জোড়ায় ব্যবহার করা হয়?',
        questionEn: 'Which pair of HTML elements draws a semantic grouped box with a caption around related form fields?',
        explanationBn: '<fieldset> সম্পর্কিত ফিল্ডগুলোকে একসাথে বক্সে রাখে এবং <legend> ওই বক্সের বর্ডারে শিরোনাম দেয়।',
        explanationEn: '<fieldset> groups related controls together while <legend> provides the descriptive caption for the group.',
        options: [
          { textBn: '<fieldset> এবং <legend>', textEn: '<fieldset> and <legend>', isCorrect: true },
          { textBn: '<select> এবং <optgroup>', textEn: '<select> and <optgroup>', isCorrect: false },
          { textBn: '<datalist> এবং <option>', textEn: '<datalist> and <option>', isCorrect: false },
          { textBn: '<textarea> এবং <output>', textEn: '<textarea> and <output>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 43. HTML Input Types
  // ────────────────────────────────────────────────────────────
  {
    slug: 'input-types',
    groupKey: 'html-forms',
    sortOrder: 43,
    titleBn: 'HTML ইনপুট টাইপসমূহ (Input Types)',
    titleEn: 'HTML Input Types',
    contentBn: `একটি মাত্র \`<input>\` ট্যাগ শুধু \`type="..."\` বদলানোর জাদুতে ২০টিরও বেশি আলাদা চেহারা নিতে পারে! শুধু \`email\`, \`number\`, \`date\` বা \`tel\` ঠিকঠাক বসালেই ফোনে অটোমেটিক সঠিক কিবোর্ড (ইমেইল কিবোর্ডে \`@\`, নম্বরে ডায়াল প্যাড) চলে আসে—এক লাইন JavaScript ছাড়াই!

## সবচেয়ে কাজের HTML5 ইনপুট টাইপ

| টাইপ | কাজ ও সুবিধা | মোবাইল কিবোর্ড / UI |
| --- | --- | --- |
| \`type="text"\` | সাধারণ এক লাইনের লেখা | নরমাল টেক্সট কিবোর্ড |
| \`type="password"\` | লেখা \`•••\` ডট দিয়ে লুকিয়ে রাখে | পাসওয়ার্ড মাস্কিং |
| \`type="email"\` | \`@\` ও ডোমেইন ফরম্যাট অটো যাচাই করে | কিবোর্ডে \`@\` এবং \`.com\` বাটন |
| \`type="number"\` | শুধু সংখ্যা নেয় (\`min\`/\`max\` সাপোর্ট) | নাম্বার কিবোর্ড + বাড়ানো/কমানো তীর |
| \`type="tel"\` | ফোন নম্বর নেওয়ার জন্য | ফোনের বড় নম্বর প্যাড খোলে |
| \`type="date"\` | সরাসরি ক্যালেন্ডার থেকে তারিখ বাছাই | নেটিভ ক্যালেন্ডার পিকার |
| \`type="color"\` | রঙ বাছাই করার কালার পিকার | ব্রাউজার কালার পিকার |
| \`type="range"\` | নির্দিষ্ট রেঞ্জে স্লাইডার (যেমন ভলিউম/দাম) | ড্র্যাগ করা স্লাইডার |
| \`type="file"\` | ডিভাইস থেকে ছবি/ডকুমেন্ট বাছাই | ফাইল/গ্যালারি ব্রাউজার |
| \`type="hidden"\` | ইউজারকে না দেখিয়ে গোপন ID সার্ভারে পাঠানো | স্ক্রিনে অদৃশ্য থাকে |

## নিজেই টেস্ট করে দেখো সবগুলো ইনপুট টাইপ (TryIt)

নিচের মিনি-অ্যাপে পাসওয়ার্ড, তারিখ, রঙ, আর রেঞ্জ স্লাইডার বদলে দেখো ব্রাউজার কত সুন্দর কাজ করে:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px; line-height: 1.7;">
  <label for="pw"><strong>পাসওয়ার্ড:</strong></label><br>
  <input id="pw" type="password" value="secret123" style="width: 100%; padding: 6px; margin-bottom: 8px;"><br>

  <label for="em"><strong>ইমেইল:</strong></label><br>
  <input id="em" type="email" placeholder="name@example.com" style="width: 100%; padding: 6px; margin-bottom: 8px;"><br>

  <label for="dob"><strong>জন্ম তারিখ:</strong></label><br>
  <input id="dob" type="date" style="width: 100%; padding: 6px; margin-bottom: 8px;"><br>

  <label for="fav"><strong>প্রিয় রঙ বাছো:</strong></label>
  <input id="fav" type="color" value="#22C55E" oninput="document.getElementById('hexShow').textContent = this.value;" style="vertical-align: middle;">
  <code id="hexShow">#22C55E</code><br><br>

  <label for="vol"><strong>দক্ষতা (১–১০০): <span id="volNum">70</span>%</strong></label><br>
  <input id="vol" type="range" min="0" max="100" value="70" oninput="document.getElementById('volNum').textContent = this.value;" style="width: 100%;">
</div>
\`\`\`

[[warn]]
**\`type="hidden"\` মানে কিন্তু হ্যাকিং প্রুফ নয়!** \`<input type="hidden" name="price" value="500">\` শুধু পর্দার সামনে থেকে লুকানো থাকে—যেকোনো ইউজার ব্রাউজার ইনস্পেক্ট (DevTools) খুলে সেটার দাম \`500\` থেকে \`1\` বানিয়ে সাবমিট করতে পারে। তাই দাম, রোল বা ডিসকাউন্ট সবসময় সার্ভারে আবার যাচাই করতে হয়!
[[/warn]]

[[tip]]
OTP বা পোস্টাল কোডের মতো সংখ্যা (যেখানে শুরুতে \`0\` থাকতে পারে যেমন \`017...\`, \`007\`) নেওয়ার জন্য \`type="number"\` নয়, বরং \`type="text" inputmode="numeric"\` বা ফোন নম্বরে \`type="tel"\` ব্যবহার করো—নইলে ব্রাউজার শুরুর শূন্য কেটে ফেলতে পারে বা স্পিনার তীর দেখাবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `One single HTML tag—\`<input>\`—transforms into over twenty different UI controls simply by changing its \`type\` attribute. Even better, picking the right type gives mobile users the matching keyboard automatically (like showing \`@\` for \`email\` or a dial pad for \`tel\`) with zero JavaScript required.

## Essential HTML5 input types

| Type | What it renders | Built-in advantage |
| --- | --- | --- |
| \`type="text"\` | Standard single-line text box | Default fallback if \`type\` is omitted |
| \`type="password"\` | Masked dots/asterisks | Hides characters from shoulder-surfing |
| \`type="email"\` | Email address field | Native syntax check + \`@\` mobile keyboard |
| \`type="number"\` | Numeric box with step arrows | Supports \`min\`, \`max\`, and numeric validation |
| \`type="tel"\` | Phone number box | Triggers phone dial-pad on touchscreens |
| \`type="date"\` | Date picker input | Opens OS calendar without a JS library |
| \`type="color"\` | Color swatch selector | Returns clean HEX value like \`#22c55e\` |
| \`type="range"\` | Draggable slider bar | Great for ratings, volume, or budget filters |
| \`type="file"\` | Upload picker | Opens device gallery or file manager |
| \`type="hidden"\` | Invisible field | Carries IDs/tokens in form submissions |

## Test live browser controls (TryIt)

Try picking a date, sliding the range bar, or choosing a hex color—every widget comes built into HTML5:

\`\`\`html
<div style="font-family: sans-serif; max-width: 340px; line-height: 1.7;">
  <label for="pw"><strong>Password:</strong></label><br>
  <input id="pw" type="password" value="devschool99" style="width: 100%; padding: 6px; margin-bottom: 8px;"><br>

  <label for="em"><strong>Email:</strong></label><br>
  <input id="em" type="email" placeholder="you@domain.com" style="width: 100%; padding: 6px; margin-bottom: 8px;"><br>

  <label for="dob"><strong>Target launch date:</strong></label><br>
  <input id="dob" type="date" style="width: 100%; padding: 6px; margin-bottom: 8px;"><br>

  <label for="fav"><strong>Brand color:</strong></label>
  <input id="fav" type="color" value="#22C55E" oninput="document.getElementById('hexShow').textContent = this.value;" style="vertical-align: middle;">
  <code id="hexShow">#22C55E</code><br><br>

  <label for="vol"><strong>Confidence (0–100): <span id="volNum">75</span>%</strong></label><br>
  <input id="vol" type="range" min="0" max="100" value="75" oninput="document.getElementById('volNum').textContent = this.value;" style="width: 100%;">
</div>
\`\`\`

[[warn]]
**\`type="hidden"\` is NOT a security vault!** Anyone can open browser DevTools and edit a hidden input value (like changing \`price="500"\` to \`price="1"\`) before hitting Submit. Never trust prices, user roles, or permissions sent from a hidden field without checking them on the server.
[[/warn]]

[[tip]]
Do not use \`type="number"\` for phone numbers, zip codes, or credit cards—numeric fields strip leading zeros (like \`017...\`) and show awkward +/- spinner arrows. Reach for \`type="tel"\` or \`type="text" inputmode="numeric"\` instead.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফর্মের ভেতরে কোন <input> টাইপ ব্যবহার করলে ডিভাইসের মেমোরি থেকে ছবি বা ডকুমেন্ট সিলেক্ট করা যায়?',
        questionEn: 'Which <input> type lets users pick a photo or PDF from their device for upload?',
        explanationBn: 'type="file" ব্রাউজারের ফাইল/গ্যালারি পিকার ওপেন করে (এবং ফর্মে enctype="multipart/form-data" লাগে)।',
        explanationEn: 'type="file" renders a file chooser button allowing users to pick files from their local device.',
        options: [
          { textBn: 'type="file"', textEn: 'type="file"', isCorrect: true },
          { textBn: 'type="upload"', textEn: 'type="upload"', isCorrect: false },
          { textBn: 'type="image"', textEn: 'type="image"', isCorrect: false },
          { textBn: 'type="hidden"', textEn: 'type="hidden"', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রাইস বা ডিসকাউন্টের মান শুধু <input type="hidden"> দিয়ে পাঠালে তা নিরাপদ নয় কেন?',
        questionEn: 'Why should you never trust sensitive values like item prices stored solely inside <input type="hidden">?',
        explanationBn: 'hidden ফিল্ড শুধু ভিজ্যুয়ালি দেখা যায় না, কিন্তু ব্রাউজারের Inspect / DevTools থেকে ইউজার যেকোনো সময় তার value বদলে ফেলতে পারে।',
        explanationEn: 'Hidden fields are still part of the client-side HTML DOM—any user can modify their value in DevTools before submitting.',
        options: [
          { textBn: 'কারণ ইউজার DevTools দিয়ে মানটি পরিবর্তন করে সাবমিট করতে পারে', textEn: 'Because users can inspect and alter its value in browser DevTools', isCorrect: true },
          { textBn: 'কারণ hidden ফিল্ডের ডাটা কখনোই সার্ভারে পৌঁছায় না', textEn: 'Because hidden field data never submits to servers', isCorrect: false },
          { textBn: 'কারণ শুধু ইন্টারনেট এক্সপ্লোরারে এটি কাজ করে', textEn: 'Because it is ignored by modern browsers', isCorrect: false },
          { textBn: 'কারণ ব্রাউজার সব hidden ডাটা মুছে দেয়', textEn: 'Because browsers delete hidden fields on submit', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 44. HTML Input Attributes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'input-attributes',
    groupKey: 'html-forms',
    sortOrder: 44,
    titleBn: 'HTML ইনপুট অ্যাট্রিবিউট (Required, Readonly, Disabled)',
    titleEn: 'HTML Input Attributes',
    contentBn: `ইনপুট বক্স তো বানালে, কিন্তু ইউজার যদি খালি রেখেই সাবমিট চাপে? বা অর্ডার কনফার্ম করার সময় কুপন ফিল্ড যেন **এডিট না করতে পারে**, কিংবা পাসওয়ার্ড কমপক্ষে **৬ অক্ষরের** হতে হয়—এসব নিয়ন্ত্রণ এক লাইনেই করে দেয় **HTML Input Attributes**!

## \`readonly\` বনাম \`disabled\` — ইন্টারভিউয়ের সবচেয়ে কমন প্রশ্ন!

দুটো দেখলেই মনে হয় "ইনপুটে লেখা যায় না"—কিন্তু ভেতরের আচরণে বিরাট পার্থক্য আছে:

| অ্যাট্রিবিউট | ইউজার এডিট করতে পারবে? | ফর্ম সাবমিটে সার্ভারে যাবে? | চেহারা ও ফোকাস |
| --- | --- | --- | --- |
| **\`readonly\`** | না | **হ্যাঁ! মানটি সার্ভারে যাবে** | সাধারণ, সিলেক্ট/কপি করা যায় |
| **\`disabled\`** | না | **না! সার্ভার কিছুই পাবে না** | ধূসর (grayed out), ক্লিক করা যায় না |

## ইনপুট নিয়ন্ত্রণের জরুরি অ্যাট্রিবিউটসমূহ (TryIt)

নিচের উদাহরণে \`readonly\`, \`disabled\`, \`required\`, \`min\`/\`max\`, \`step\`, \`maxlength\` আর \`pattern\` একসাথে চালিয়ে দেখো:

\`\`\`html
<form
  style="font-family: sans-serif; max-width: 340px;"
  onsubmit="event.preventDefault(); document.getElementById('attrRes').textContent = 'Valid! Coupon=' + this.coupon.value + ' | Qty=' + this.qty.value;"
>
  <label for="coupon"><strong>কুপন কোড (readonly — সার্ভারে যাবে):</strong></label><br>
  <input id="coupon" name="coupon" type="text" value="DEVSCHOOL50" readonly style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="vip"><strong>ভিআইপি পাস (disabled — সাবমিট হবে না):</strong></label><br>
  <input id="vip" name="vip" type="text" value="লক করা আছে" disabled style="width: 100%; padding: 6px; margin: 4px 0 10px; opacity: 0.5;"><br>

  <label for="qty"><strong>সংখ্যা (১ থেকে ১০, ২ করে বাড়বে):</strong></label><br>
  <input id="qty" name="qty" type="number" min="2" max="10" step="2" value="4" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="pin"><strong>৪ ডিজিট পিন (required + pattern):</strong></label><br>
  <input id="pin" name="pin" type="text" maxlength="4" pattern="[0-9]{4}" placeholder="যেমন: 1234" required style="width: 100%; padding: 6px; margin: 4px 0 12px;"><br>

  <input type="submit" value="চেক ও সাবমিট" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
  <p id="attrRes" style="color: #22C55E; font-weight: bold; margin-top: 8px;"></p>
</form>
\`\`\`

## আরও কিছু দরকারি অ্যাট্রিবিউট

- **\`placeholder\`:** বক্স খালি থাকতে হালকা যে হিন্ট লেখা থাকে (এটা কিন্তু \`<label>\`-এর বিকল্প নয়!)।
- **\`multiple\`:** \`type="file"\` বা \`type="email"\`-এ দিলে ইউজার একসাথে একাধিক ফাইল বা কমা দিয়ে একাধিক ইমেইল দিতে পারে।
- **\`autofocus\`:** পেজ খুলতেই কার্সর স্বয়ংক্রিয়ভাবে ওই বক্সে চলে যায় (এক পেজে শুধু একটা ইনপুটে দেবে)।

[[warn]]
**\`placeholder\`-কে কখনো \`<label>\` হিসেবে ব্যবহার কোরো না!** ইউজার কিছু টাইপ করা শুরু করলেই placeholder গায়েব হয়ে যায়—তখন লম্বা ফর্মে ইউজার ভুলে যায় এই বক্সটা ফার্স্ট নেমের ছিল নাকি ইউজারনেমের!
[[/warn]]

[[tip]]
সাবমিটের সময় ৪ ডিজিটের কোড বা ইংরেজি ইউজারনেম যাচাই করতে \`pattern="[A-Za-z0-9]{4,12}"\` আর সাথে \`title="৪ থেকে ১২ অক্ষর দাও"\` যোগ করলে ব্রাউজার নিজেই ইউজারকে পরিষ্কার বার্তা দেখিয়ে দেয়!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Raw inputs let users type anything or submit blank forms. **HTML input attributes** let you lock fields, restrict lengths, enforce number bounds, and validate formats natively in the browser before a single line of JavaScript runs.

## \`readonly\` vs. \`disabled\` (classic bug trap)

Both stop the user from typing into a field, yet they behave completely differently when the form submits:

| Attribute | User can edit? | Included in form submit? | Visual & focus behavior |
| --- | --- | --- | --- |
| **\`readonly\`** | No | **Yes — value is sent** | Normal contrast, text can be focused/copied |
| **\`disabled\`** | No | **No — completely omitted** | Dimmed/grayed out, skipped by Tab key |

## Built-in validation & restriction attributes (TryIt)

Try entering \`3\` in the even-number box or submitting an incomplete 4-digit PIN—HTML catches it automatically:

\`\`\`html
<form
  style="font-family: sans-serif; max-width: 340px;"
  onsubmit="event.preventDefault(); document.getElementById('attrRes').textContent = 'Accepted! Coupon=' + this.coupon.value + ' | Qty=' + this.qty.value;"
>
  <label for="coupon"><strong>Promo code (readonly — submits):</strong></label><br>
  <input id="coupon" name="coupon" type="text" value="DEV2026" readonly style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="vip"><strong>Admin badge (disabled — ignored on submit):</strong></label><br>
  <input id="vip" name="vip" type="text" value="Locked tier" disabled style="width: 100%; padding: 6px; margin: 4px 0 10px; opacity: 0.5;"><br>

  <label for="qty"><strong>Quantity (2 to 10, step 2):</strong></label><br>
  <input id="qty" name="qty" type="number" min="2" max="10" step="2" value="4" required style="width: 100%; padding: 6px; margin: 4px 0 10px;"><br>

  <label for="pin"><strong>4-digit PIN (required + regex pattern):</strong></label><br>
  <input id="pin" name="pin" type="text" maxlength="4" pattern="[0-9]{4}" title="Enter exactly 4 digits" placeholder="e.g. 4820" required style="width: 100%; padding: 6px; margin: 4px 0 12px;"><br>

  <input type="submit" value="Validate & Submit" style="background: #22C55E; color: #050806; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">
  <p id="attrRes" style="color: #22C55E; font-weight: bold; margin-top: 8px;"></p>
</form>
\`\`\`

## Three extra attributes worth knowing

- **\`multiple\`:** Allows picking multiple files on \`type="file"\` or comma-separated addresses on \`type="email"\`.
- **\`maxlength\`:** Stops users from typing past a character limit (such as SMS or bio limits).
- **\`autofocus\`:** Automatically focuses one key field right when the page loads (useful on search or login pages).

[[warn]]
**Do not replace \`<label>\` with \`placeholder\`!** As soon as the user types one character, the placeholder disappears. If they pause or autofill mistakes happen, there is no visible label left to tell them what that field represents.
[[/warn]]

[[tip]]
Always pair \`pattern="..."\` with a friendly \`title="..."\` attribute—browsers append your \`title\` hint directly inside the validation tooltip so users immediately understand *what* format is expected.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো ইনপুটে ইউজার যেন ভ্যালু পরিবর্তন না করতে পারে কিন্তু ফর্ম সাবমিট করলে ওই ইনপুটের মান যেন সার্ভারে পৌঁছায়—তার জন্য কোন অ্যাট্রিবিউট ব্যবহার করবা?',
        questionEn: 'Which attribute prevents the user from editing a field while STILL sending its value when the form submits?',
        explanationBn: 'readonly দিলে ইউজার এডিট করতে পারে না কিন্তু ডাটা সাবমিট হয়; disabled দিলে ব্রাউজার ডাটাটি সাবমিট-ই করে না।',
        explanationEn: 'readonly prevents edits while preserving the value in form submission, whereas disabled excludes the field entirely.',
        options: [
          { textBn: 'readonly', textEn: 'readonly', isCorrect: true },
          { textBn: 'disabled', textEn: 'disabled', isCorrect: false },
          { textBn: 'placeholder', textEn: 'placeholder', isCorrect: false },
          { textBn: 'novalidate', textEn: 'novalidate', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি <input type="file"> ফিল্ডে ইউজারকে একসাথে একের বেশি ছবি সিলেক্ট করার সুযোগ দিতে কোন অ্যাট্রিবিউট যোগ করতে হয়?',
        questionEn: 'Which boolean attribute lets a user pick more than one file inside <input type="file">?',
        explanationBn: 'multiple অ্যাট্রিবিউট যোগ করলে ফাইল পিকারে Ctrl/Shift চেপে বা ট্যাপ করে একাধিক ফাইল বাছাই করা যায়।',
        explanationEn: 'Adding multiple to <input type="file"> enables selecting multiple files at once.',
        options: [
          { textBn: 'multiple', textEn: 'multiple', isCorrect: true },
          { textBn: 'step', textEn: 'step', isCorrect: false },
          { textBn: 'pattern', textEn: 'pattern', isCorrect: false },
          { textBn: 'autofocus', textEn: 'autofocus', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 45. HTML Input Form Attributes
  // ────────────────────────────────────────────────────────────
  {
    slug: 'input-form-attributes',
    groupKey: 'html-forms',
    sortOrder: 45,
    titleBn: 'HTML ইনপুট ফর্ম অ্যাট্রিবিউট (Formaction, Formnovalidate)',
    titleEn: 'HTML Input Form Attributes',
    contentBn: `ধরো তোমার একটি ব্লগ এডিটর ফর্মে **দুটি বাটন** আছে: প্রথমটা **"Save Draft"** (খসড়া সেভ করবে, বাধ্যতামূলক ফিল্ড চেক ছাড়াই), আর দ্বিতীয়টা **"Publish Now"** (সব ফিল্ড যাচাই করে মূল পাবলিশ URL-এ পাঠাবে)।

একই \`<form>\`-এর ভেতর দুই বাটনে **আলাদা গন্তব্য আর আলাদা নিয়ম** কীভাবে সেট করবে? ঠিক এই কাজের জন্যই আছে **\`form*\` অ্যাট্রিবিউটগুলো** (\`formaction\`, \`formmethod\`, \`formnovalidate\`, \`formtarget\`, \`formenctype\`, আর \`form\`)!

## ৬টি \`input form*\` অ্যাট্রিবিউটের তালিকা

| অ্যাট্রিবিউট | কী ওভাররাইড করে | কোথায় ব্যবহার হয় |
| --- | --- | --- |
| \`form="myForm"\` | ইনপুটটা \`<form>\` ট্যাগের **বাইরে** থাকলেও যুক্ত করে | নেভবার বা সাইডবারে ফর্মের ইনপুট রাখা |
| \`formaction="/draft"\` | মূল ফর্মের \`action\` বদলে দেয় | একই ফর্মে Save Draft vs Publish বাটন |
| \`formmethod="post"\` | মূল ফর্মের \`method\` (\`get\`/\`post\`) বদলায় | আলাদা বাটনের জন্য আলাদা HTTP মেথড |
| \`formnovalidate\` | শুধু ওই বাটনে চাপলে ভ্যালিডেশন স্কিপ করে | Draft সেভ করার সময় \`required\` এড়িয়ে যাওয়া |
| \`formtarget="_blank"\` | রেসপন্স নতুন ট্যাবে পাঠায় | "Preview in New Tab" বাটন |
| \`formenctype="..."\` | মূল ফর্মের এনকোডিং বদলায় | \`submit\` বা \`image\` ইনপুটে |

## একই ফর্মে ২ বাটন — Save Draft বনাম Publish (TryIt)

নিচের উদাহরণে টাইটেল বক্স খালি রেখেই **"Save Draft"** বাটনে চাপো—\`formnovalidate\` থাকার কারণে আটকাবে না! আবার **"Publish"** চাপলে \`required\` কাজ করবে:

\`\`\`html
<form id="postForm" action="/publish" method="post" style="font-family: sans-serif; max-width: 340px;">
  <label for="ptitle" style="font-weight: bold;">পোস্টের শিরোনাম (Publish-এ বাধ্যতামূলক):</label><br>
  <input
    id="ptitle"
    name="title"
    type="text"
    required
    placeholder="যেমন: HTML শেখার সেরা গাইড"
    style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <button
      type="submit"
      formaction="/save-draft"
      formnovalidate
      onclick="document.getElementById('statusOut').textContent = 'Draft সেভ করা হলো → /save-draft (validation ছাড়াই!)'; return false;"
      style="padding: 8px 12px; border-radius: 6px; border: 1px solid #22C55E; background: transparent; color: #22C55E; font-weight: bold; cursor: pointer;"
    >
      Save Draft
    </button>

    <button
      type="submit"
      onclick="if (document.getElementById('postForm').checkValidity()) { document.getElementById('statusOut').textContent = 'পাবলিশ হয়েছে → /publish!'; return false; }"
      style="padding: 8px 14px; border-radius: 6px; border: none; background: #22C55E; color: #050806; font-weight: bold; cursor: pointer;"
    >
      Publish Now
    </button>
  </div>
</form>

<!-- <form> ট্যাগের বাইরে থাকা ইনপুটও form="postForm" দিয়ে যুক্ত করা যায় -->
<div style="font-family: sans-serif; max-width: 340px; margin-top: 10px;">
  <label for="tagOutside" style="font-size: 13px;">ট্যাগ (ফর্মের বাইরে থাকা সত্ত্বেও <code>form="postForm"</code> দিয়ে যুক্ত):</label>
  <input id="tagOutside" name="tag" form="postForm" type="text" value="html5" style="width: 100%; padding: 6px; margin-top: 4px; border-radius: 6px;">
  <p id="statusOut" style="color: #22C55E; font-weight: bold; margin-top: 8px;"></p>
</div>
\`\`\`

[[important]]
**সাবমিট বাটনের অ্যাট্রিবিউট ফর্মের নিজস্ব অ্যাট্রিবিউটকে জিতে যায়!** মূল \`<form>\`-এ যদি \`method="get"\` থাকে, আর তুমি একটি সাবমিট বাটনে \`formmethod="post"\` বসাও—তবে ওই বাটনে চাপলে ডাটা \`POST\` দিয়েই যাবে।
[[/important]]

[[tip]]
HTML টেবিলের একেক সারিতে আলাদা বাটন বা কার্ড লেআউটে ফর্মের বাইরে কোনো ইনপুট বক্স রাখতে হলে \`<form>\` পুরো পেজজুড়ে ছড়িয়ে না দিয়ে মূল ফর্মকে একটি \`id="orderForm"\` দাও, আর বাইরের ইনপুটে শুধু \`form="orderForm"\` লিখে দাও—একদম পরিষ্কার HTML থাকবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Imagine building a blog editor with two buttons inside one form: **Save Draft** (saves unfinished work without nagging about empty fields) and **Publish** (validates every required field and posts live).

Instead of nesting duplicate forms, HTML lets individual submit buttons override the parent \`<form>\` behavior—and even lets inputs live outside the \`<form>\` tag—using **input \`form*\` attributes**.

## The 6 \`form*\` attributes for inputs & buttons

| Attribute | What it overrides or links | Real-world use case |
| --- | --- | --- |
| \`form="myForm"\` | Links an external input to \`<form id="myForm">\` | Toolbar search box or sticky sidebar button |
| \`formaction="/draft"\` | Overrides the parent form \`action\` URL | Dual Save Draft / Publish endpoints |
| \`formmethod="post"\` | Overrides \`method\` (\`get\` vs \`post\`) | Admin override action button |
| \`formnovalidate\` | Bypasses HTML validation for **this button only** | Save Draft without blocking on \`required\` |
| \`formtarget="_blank"\` | Opens server response in another tab/frame | "Open Print Preview" submit button |
| \`formenctype="..."\` | Overrides \`enctype\` encoding | Alternate payload format on submit |

## Two submit paths inside a single form (TryIt)

Leave the title blank and click **Save Draft**—\`formnovalidate\` lets it pass! Click **Publish Now** with an empty box, and native \`required\` validation kicks in:

\`\`\`html
<form id="postForm" action="/publish" method="post" style="font-family: sans-serif; max-width: 340px;">
  <label for="ptitle" style="font-weight: bold;">Article title (required to Publish):</label><br>
  <input
    id="ptitle"
    name="title"
    type="text"
    required
    placeholder="e.g. Clean HTML Forms Guide"
    style="width: 100%; padding: 8px; margin: 6px 0 12px; border-radius: 6px; border: 1px solid #22C55E;"
  >

  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <button
      type="submit"
      formaction="/save-draft"
      formnovalidate
      onclick="document.getElementById('statusOut').textContent = 'Draft saved → /save-draft (validation skipped!)'; return false;"
      style="padding: 8px 12px; border-radius: 6px; border: 1px solid #22C55E; background: transparent; color: #22C55E; font-weight: bold; cursor: pointer;"
    >
      Save Draft
    </button>

    <button
      type="submit"
      onclick="if (document.getElementById('postForm').checkValidity()) { document.getElementById('statusOut').textContent = 'Published live → /publish!'; return false; }"
      style="padding: 8px 14px; border-radius: 6px; border: none; background: #22C55E; color: #050806; font-weight: bold; cursor: pointer;"
    >
      Publish Now
    </button>
  </div>
</form>

<!-- Input placed OUTSIDE <form> yet attached via form="postForm" -->
<div style="font-family: sans-serif; max-width: 340px; margin-top: 10px;">
  <label for="tagOutside" style="font-size: 13px;">Category tag (outside <code>&lt;form&gt;</code>, linked via <code>form="postForm"</code>):</label>
  <input id="tagOutside" name="tag" form="postForm" type="text" value="html5" style="width: 100%; padding: 6px; margin-top: 4px; border-radius: 6px;">
  <p id="statusOut" style="color: #22C55E; font-weight: bold; margin-top: 8px;"></p>
</div>
\`\`\`

[[important]]
Remember the rule of precedence: any \`form*\` attribute on the clicked submit button **always overrides** the matching attribute on the parent \`<form>\`. All other buttons keep using the parent defaults.
[[/important]]

[[tip]]
Need a submit button in a sticky page header while the actual \`<form id="settingsForm">\` sits further down? Give that header button \`type="submit" form="settingsForm"\`—no messy DOM restructuring or nested forms needed!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো <input> বা <button> মূল <form id="signupForm"> ট্যাগের বাইরে অবস্থান করেও ফর্মটির সাথে যুক্ত হতে কোন অ্যাট্রিবিউট ব্যবহার করে?',
        questionEn: 'Which attribute connects an <input> or <button> located outside <form id="signupForm"> back to that form?',
        explanationBn: 'বাইরের ইনপুট বা বাটনে form="signupForm" (অর্থাৎ ফর্মের id-এর সমান মান) দিলে তা ওই ফর্মের অংশ হিসেবেই সাবমিট হয়।',
        explanationEn: 'Setting form="signupForm" (matching the target form id) attaches any outside control or submit button to that form.',
        options: [
          { textBn: 'form="signupForm"', textEn: 'form="signupForm"', isCorrect: true },
          { textBn: 'formaction="signupForm"', textEn: 'formaction="signupForm"', isCorrect: false },
          { textBn: 'for="signupForm"', textEn: 'for="signupForm"', isCorrect: false },
          { textBn: 'target="signupForm"', textEn: 'target="signupForm"', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই ফর্মের "Save Draft" বাটনে ক্লিক করলে যেন required ফিল্ডের ভ্যালিডেশন চেক না করে, কিন্তু "Publish" বাটনে যেন করে—তার জন্য Draft বাটনে কোন অ্যাট্রিবিউট বসাবে?',
        questionEn: 'Which attribute lets a "Save Draft" submit button skip HTML validation without disabling validation for the "Publish" button?',
        explanationBn: 'শুধু নির্দিষ্ট সাবমিট বাটনে formnovalidate যোগ করলে শুধু ওই বাটনে চাপার সময় required/pattern ভ্যালিডেশন স্কিপ হয়।',
        explanationEn: 'Adding formnovalidate to a specific submit button bypasses validation only when that button is clicked.',
        options: [
          { textBn: 'formnovalidate', textEn: 'formnovalidate', isCorrect: true },
          { textBn: 'formaction', textEn: 'formaction', isCorrect: false },
          { textBn: 'readonly', textEn: 'readonly', isCorrect: false },
          { textBn: 'disabled', textEn: 'disabled', isCorrect: false },
        ],
      },
    ],
  },
]
