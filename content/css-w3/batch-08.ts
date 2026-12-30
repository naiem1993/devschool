import type { CssChapterDef } from './types'

/**
 * CSS Batch 8 (Lessons 36–40):
 *   36. units           — CSS Units           (css-advanced)
 *   37. specificity     — CSS Specificity     (css-advanced)
 *   38. rounded-corners — CSS Rounded Corners (css-advanced)
 *   39. gradients       — CSS Gradients       (css-advanced)
 *   40. shadows         — CSS Shadows         (css-advanced)
 *
 * Voice, SEO, & formatting contract: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_08: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 36. CSS Units
  // ────────────────────────────────────────────────────────────
  {
    slug: 'units',
    groupKey: 'css-advanced',
    sortOrder: 36,
    titleBn: 'CSS ইউনিট (Units)',
    titleEn: 'CSS Units',
    contentBn: `**CSS ইউনিট (Units)** নির্ধারণ করে তোমার ফন্ট, প্যাডিং, প্রস্থ ও উচ্চতা স্থির পিক্সেলে থাকবে নাকি স্ক্রিন বা রুট ফন্টের সাথে তাল মিলিয়ে নমনীয়ভাবে বড়-ছোট হবে। সঠিক জায়গায় সঠিক ইউনিট (\`px\`, \`rem\`, \`em\`, \`%\`, \`vw/vh\`) বেছে নিলে যেকোনো মোবাইল বা বড় মনিটরেই ডিজাইন সমান সুন্দর দেখায়।

## কোন CSS ইউনিট কোথায় ব্যবহার করবে?

| ইউনিট | ধরন | কিসের ওপর নির্ভর করে | সেরা ব্যবহার |
| --- | --- | --- | --- |
| \`px\` | স্থির (Absolute) | সরাসরি স্ক্রিন পিক্সেল | সূক্ষ্ম বর্ডার (\`1px\`), শ্যাডো ও আইকন |
| \`rem\` | আপেক্ষিক (Relative) | মূল \`<html>\` রুট ফন্ট (\`16px\`) | শিরোনাম, প্যারাগ্রাফ ও কার্ড স্পেসিং (**সেরা**) |
| \`em\` | আপেক্ষিক | প্যারেন্ট বা নিজস্ব \`font-size\` | বাটনের ভেতরকার প্যাডিং (\`0.6em 1.2em\`) |
| \`%\` | আপেক্ষিক | প্যারেন্ট কন্টেইনারের মাপ | কলাম ও প্রোগ্রেস বারের প্রস্থ |
| \`vh\` / \`vw\` | ভিউপোর্ট | ব্রাউজারের দৃশ্যমান উচ্চতা/প্রস্থ | ফুল-স্ক্রিন হিরো ব্যানার (\`min-height: 60vh\`) |

## \`rem\` বনাম নেস্টেড \`em\`-এর পার্থক্য দেখো

নিচের প্রিভিউতে দেখো কীভাবে \`em\` একের ভেতর আরেকটি বসলে গুণ হয়ে বড় হতে থাকে, কিন্তু \`rem\` সবসময় স্থির থাকে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      html { font-size: 16px; }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .parent-em { font-size: 1.25em; background: #1e293b; padding: 12px; border-radius: 8px; }
      .nested-em { font-size: 1.25em; color: #facc15; margin-top: 6px; } /* 20px এর ১.২৫ গুণ = 25px */
      .stable-rem { font-size: 1.25rem; color: #4ade80; margin-top: 6px; } /* সবসময় 20px */
      .bar-wrap { width: 100%; background: #334155; height: 10px; border-radius: 99px; margin-top: 10px; }
      .bar-fill { width: 75%; height: 100%; background: #22c55e; border-radius: 99px; }
    </style>
  </head>
  <body>
    <div class="parent-em">
      প্যারেন্ট বক্স (20px)
      <div class="nested-em">নেস্টেড 1.25em (গুণ হয়ে ২৫px হয়ে গেছে!)</div>
      <div class="stable-rem">সবুজ 1.25rem (যত গভীরে যাক, ঠিক ২০px থাকবে)</div>
    </div>
    <div class="bar-wrap"><div class="bar-fill"></div></div>
  </body>
</html>
\`\`\`

[[warn]]
পুরো প্রস্থ নেওয়ার জন্য \`width: 100vw;\` ব্যবহার করতে সাবধান! ডেস্কটপে ডান দিকের স্ক্রলবার \`~15px\` জায়গা নেয়, আর \`100vw\` স্ক্রলবারসহ হিসাব করায় পেজের নিচে **অযাচিত ডান-বাম স্ক্রলবার** চলে আসে। তার বদলে সবসময় **\`width: 100%;\`** লেখো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Units** control whether sizing stays locked in fixed pixels or adapts smoothly to browser font settings, parent boxes, and screen dimensions. Picking the right tool among \`px\`, \`rem\`, \`em\`, \`%\`, and viewport units (\`vw\`/\`vh\`) is what keeps interfaces crisp across phones and ultrawide monitors.

## Choosing the right CSS unit for every job

| Unit | Type | Scales relative to... | Best used for |
| --- | --- | --- | --- |
| \`px\` | Absolute | Fixed CSS pixels | Hairline borders (\`1px\`), shadows |
| \`rem\` | Relative | Root \`<html>\` font size (\`16px\`) | Typography, card spacing, layout gaps (**preferred**) |
| \`em\` | Relative | Current element or parent \`font-size\` | Button padding scaling with text size |
| \`%\` | Relative | Immediate parent dimensions | Fluid column widths, progress bars |
| \`vh\` / \`vw\` | Viewport | Browser window height / width | Hero sections (\`min-height: 70vh\`) |

## Watch \`em\` compound vs steady \`rem\`

Run the snippet below to compare nested \`1.25em\` multiplication against predictable \`1.25rem\`, plus a \`75%\` bar:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      html { font-size: 16px; }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .parent-em { font-size: 1.25em; background: #1e293b; padding: 12px; border-radius: 8px; }
      .nested-em { font-size: 1.25em; color: #facc15; margin-top: 6px; } /* 1.25 * 20px = 25px */
      .stable-rem { font-size: 1.25rem; color: #4ade80; margin-top: 6px; } /* Always 20px */
      .bar-wrap { width: 100%; background: #334155; height: 10px; border-radius: 99px; margin-top: 10px; }
      .bar-fill { width: 75%; height: 100%; background: #22c55e; border-radius: 99px; }
    </style>
  </head>
  <body>
    <div class="parent-em">
      Parent Box (20px)
      <div class="nested-em">Nested 1.25em (compounds to 25px!)</div>
      <div class="stable-rem">Green 1.25rem (stays cleanly at 20px)</div>
    </div>
    <div class="bar-wrap"><div class="bar-fill"></div></div>
  </body>
</html>
\`\`\`

[[warn]]
Skip \`width: 100vw;\` for full-width banners! Because \`100vw\` includes the vertical scrollbar width on Windows/Linux desktops, it leaks sideways by ~15px and triggers an unwanted horizontal scrollbar. Reach for **\`width: 100%;\`** instead.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যত নেস্টেড ডিভের ভেতরেই থাকুক না কেন, সর্বদা `<html>` রুট ফন্টের সাথে মিল রেখে মাপ ঠিক রাখে কোন ইউনিট?',
        questionEn: 'Which relative CSS unit always scales strictly against the root `<html>` font size regardless of parent nesting?',
        explanationBn: '`rem` (Root EM) কেবল `<html>` এলিমেন্টের ফন্ট সাইজের ওপর নির্ভর করে, তাই নেস্টিংয়ে গুণ হয়ে বড় হয় না।',
        explanationEn: '`rem` (Root EM) measures solely against the root `<html>` font size, avoiding `em` compounding.',
        options: [
          { textBn: 'rem', textEn: 'rem', isCorrect: true },
          { textBn: 'em', textEn: 'em', isCorrect: false },
          { textBn: 'vh', textEn: 'vh', isCorrect: false },
          { textBn: '%', textEn: '%', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সম্পূর্ণ চওড়া ব্যানার তৈরি করতে গিয়ে `width: 100vw;` দিলে ডেস্কটপে নিচের ডান-বাম স্ক্রলবার দেখা দিতে পারে কেন?',
        questionEn: 'Why can `width: 100vw;` introduce an unwanted horizontal scrollbar on desktop pages?',
        explanationBn: '`100vw` ব্রাউজারের ডান পাশের ভার্টিক্যাল স্ক্রলবারের প্রস্থকেও নিজের ভেতর ধরে নেয়, ফলে পেজের কনটেন্টের চেয়ে সামান্য চওড়া হয়ে যায়।',
        explanationEn: '`100vw` counts the vertical scrollbar width as part of the viewport, making the element wider than the available content area.',
        options: [
          { textBn: 'কারণ `100vw` ভার্টিক্যাল স্ক্রলবারের জায়গাটুকুও হিসাব করে', textEn: 'Because `100vw` includes the vertical scrollbar width', isCorrect: true },
          { textBn: 'কারণ `vw` শুধু মোবাইলে কাজ করে', textEn: 'Because `vw` is only supported on phones', isCorrect: false },
          { textBn: 'কারণ `vw` এককে `box-sizing` কাজ করে না', textEn: 'Because `box-sizing` disables `vw`', isCorrect: false },
          { textBn: 'কারণ `100vw` মানে `100px`', textEn: 'Because `100vw` computes to `100px`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 37. CSS Specificity
  // ────────────────────────────────────────────────────────────
  {
    slug: 'specificity',
    groupKey: 'css-advanced',
    sortOrder: 37,
    titleBn: 'CSS স্পেসিফিসিটি (Specificity)',
    titleEn: 'CSS Specificity',
    contentBn: `**CSS স্পেসিফিসিটি (Specificity)** হলো ব্রাউজারের সেই পয়েন্ট-ভিত্তিক নিয়ম যা ঠিক করে একই HTML এলিমেন্টে একাধিক CSS নিয়ম লড়াই করলে **কার স্টাইল জিতবে**। যখন দেখবে নিচের কোড লিখেও রঙ বদলাচ্ছে না, তখন ৯৯% ক্ষেত্রেই ওপরের কোনো শক্তিশালী সিলেক্টরের স্পেসিফিসিটি বেশি থাকায় সেটা জিতে যাচ্ছে!

## স্পেসিফিসিটি শক্তির ক্রম (নিচ থেকে ওপরে)

| সিলেক্টর ধরন | উদাহরণ | সহজ পয়েন্ট (তুলনার জন্য) |
| --- | --- | --- |
| **Element / Pseudo-element** | \`p\`, \`button\`, \`::before\` | **১** |
| **Class / Attribute / Pseudo-class** | \`.btn\`, \`[type="text"]\`, \`:hover\` | **১০** |
| **ID সিলেক্টর** | \`#submit-btn\` | **১০০** |
| **Inline Style** | \`style="color: red;"\` | **১০০০** |
| **\`!important\`** | \`color: green !important;\` | সব নিয়ম ছাপিয়ে যায় |

**সমান পয়েন্ট হলে?** যে নিয়ম CSS ফাইলে **পরে (নিচে)** লেখা হয়েছে, সে জিতবে!

## একই বাটনে ৪টি সিলেক্টরের লড়াই দেখো

নিচের কোডে \`#hero-btn\` (১০০ পয়েন্ট) সবার ওপর জিতে আছে—কিন্তু \`#hero-btn\` মুছে দিয়ে দেখো কীভাবে \`.btn.primary\` (২০ পয়েন্ট) সাধারণ \`.btn\` (১০ পয়েন্ট)-কে হারায়:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      #hero-btn { background: #22c55e; color: #052e16; }   /* স্কোর: 100 — সবচেয়ে শক্তিশালী */
      .btn.primary { background: #0284c7; color: #fff; }    /* স্কোর: 20 */
      .btn { background: #f59e0b; color: #1e293b; }         /* স্কোর: 10 */
      button {                                              /* স্কোর: 1 */
        background: #475569;
        color: #f8fafc;
        border: none;
        padding: 10px 18px;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <button id="hero-btn" class="btn primary" type="button">আমার স্কোর ১০০ (#hero-btn জিতেছে!)</button>
  </body>
</html>
\`\`\`

[[warn]]
কোড কাজ না করলেই হুট করে **\`!important\`** লাগানো খুব বাজে অভ্যাস! এতে একসময় পুরো ফাইলে \`!important\`-এর যুদ্ধ শুরু হয় ও কোনো স্টাইল আর সহজে বদলানো যায় না। \`!important\` ছাড়াই পরিষ্কার ক্লাস সিলেক্টর দিয়ে সমস্যার সমাধান করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Specificity** is the scoring system browsers use when multiple CSS rules target the same element and conflict over a property. Whenever your new rule gets mysteriously ignored, another selector higher up in the file almost certainly carries a stronger specificity score.

## Specificity hierarchy (weakest to strongest)

| Selector level | Example | Mental weight |
| --- | --- | --- |
| **Element / Pseudo-element** | \`p\`, \`button\`, \`::before\` | **1** |
| **Class / Attribute / Pseudo-class** | \`.btn\`, \`[type="text"]\`, \`:hover\` | **10** |
| **ID selector** | \`#hero-btn\` | **100** |
| **Inline \`style="..."\`** | \`style="color: red;"\` | **1000** |
| **\`!important\`** | \`color: green !important;\` | Overrides normal cascade |

When two rules tie in specificity score, whichever rule appears **later** in your CSS wins.

## Watch 4 selectors compete on one button

Right now \`#hero-btn\` (weight 100) wins—delete the \`#hero-btn\` rule and hit **Run** to watch \`.btn.primary\` (20) beat \`.btn\` (10):

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      #hero-btn { background: #22c55e; color: #052e16; }   /* Score: 100 — wins! */
      .btn.primary { background: #0284c7; color: #fff; }    /* Score: 20 */
      .btn { background: #f59e0b; color: #1e293b; }         /* Score: 10 */
      button {                                              /* Score: 1 */
        background: #475569;
        color: #f8fafc;
        border: none;
        padding: 10px 18px;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <button id="hero-btn" class="btn primary" type="button">Score 100 (#hero-btn wins!)</button>
  </body>
</html>
\`\`\`

[[warn]]
Reaching for **\`!important\`** whenever a color refuses to change creates a maintenance nightmare—you end up fighting \`!important\` with even uglier \`!important\` rules later. Solve conflicts cleanly by keeping selectors consistent and class-based.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একই বাটনে ওপর-নিচ ৩টি নিয়ম লেখা আছে: `button`, `.btn.save`, এবং `#save-id`। সব নিয়ম পরীক্ষা করলে কোনটির রঙ প্রদর্শিত হবে?',
        questionEn: 'A `<button id="save-id" class="btn save">` matches `button`, `.btn.save`, and `#save-id`. Which rule wins?',
        explanationBn: 'ID সিলেক্টরের (`#save-id`) স্পেসিফিসিটি এক বা একাধিক ক্লাস (`.btn.save`) এবং ট্যাগের (`button`) চেয়ে সবসময় বেশি।',
        explanationEn: 'An ID selector (`#save-id`) carries higher specificity than any combination of class or element selectors.',
        options: [
          { textBn: '`#save-id`', textEn: '`#save-id`', isCorrect: true },
          { textBn: '`.btn.save`', textEn: '`.btn.save`', isCorrect: false },
          { textBn: '`button`', textEn: '`button`', isCorrect: false },
          { textBn: 'যেটি সবার আগে লেখা হয়েছে', textEn: 'Whichever rule appeared first', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`.card .title` এবং `.box .heading` দুটোরই স্পেসিফিসিটি সমান (২টি করে ক্লাস)। একই এলিমেন্টে দুটোই ম্যাচ করলে কোনটি জিতবে?',
        questionEn: 'Both `.card .title` and `.box .heading` tie at two classes each. If both match the same heading, which wins?',
        explanationBn: 'স্পেসিফিসিটি সমান হলে ক্যাসকেড নিয়ম অনুযায়ী CSS ফাইলের **নিচে (পরে)** থাকা নিয়মটি জয়ী হয়।',
        explanationEn: 'When specificity ties, source order breaks the tie—the rule declared later in the stylesheet wins.',
        options: [
          { textBn: 'যেটি CSS-এ পরে (নিচে) লেখা হয়েছে', textEn: 'Whichever rule comes later in the stylesheet', isCorrect: true },
          { textBn: 'যে ক্লাসের নাম ছোট', textEn: 'Whichever class name has fewer characters', isCorrect: false },
          { textBn: 'যেটি CSS-এ সবার ওপরে লেখা', textEn: 'Whichever rule comes first at the top', isCorrect: false },
          { textBn: 'দুটোই বাতিল হয়ে যাবে', textEn: 'Both declarations cancel each other out', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 38. CSS Rounded Corners
  // ────────────────────────────────────────────────────────────
  {
    slug: 'rounded-corners',
    groupKey: 'css-advanced',
    sortOrder: 38,
    titleBn: 'CSS রাউন্ডেড কর্নার (Rounded Corners)',
    titleEn: 'CSS Rounded Corners',
    contentBn: `**CSS \`border-radius\`** প্রোপার্টি ব্যবহার করে যেকোনো কার্ড, বাটন বা ছবির তীক্ষ্ণ কোণাগুলোকে মসৃণ গোলাকার কোণায় রূপ দেওয়া যায়—এমনকি প্রোফাইল ছবিকে নিখুঁত গোল বৃত্ত (\`50%\`) কিংবা বাটনকে ক্যাপসুল পিল (\`9999px\`) বানানোও মাত্র এক লাইনের কাজ!

## \`border-radius\` লেখার দরকারি ৪টি প্যাটার্ন

| কোড | আকৃতি কেমন হয় | কোথায় ব্যবহার করবে |
| --- | --- | --- |
| \`border-radius: 12px;\` | চার কোণা সমানভাবে মসৃণ গোলাকার | কার্ড, ইনপুট ও মডাল |
| \`border-radius: 9999px;\` | দুই পাশ সম্পূর্ণ গোল ক্যাপসুল পিল | ট্যাগ, ব্যাজ ও সার্চ বার |
| \`border-radius: 50%;\` | নিখুঁত বৃত্ত (যদি প্রস্থ = উচ্চতা হয়) | প্রোফাইল অ্যাভাটার ও আইকন বাটন |
| \`border-radius: 16px 4px;\` | বিপরীত কোণা জোড়ায় আলাদা কার্ভ | চ্যাট বাবল ও ক্রিয়েটিভ কার্ড |

## বৃত্ত, পিল ও চ্যাট-বাবল একসাথে দেখো

নিচের উদাহরণে চার রকমের \`border-radius\` প্রিভিউ চালাও:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
      .avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: #16a34a;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
      .pill-btn {
        padding: 10px 22px;
        border-radius: 9999px;
        background: #0284c7;
        font-weight: bold;
      }
      .chat-bubble {
        margin-top: 12px;
        padding: 12px 16px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 16px 16px 16px 4px;
        max-width: 260px;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="avatar">50%</div>
      <div class="pill-btn">9999px Pill</div>
    </div>
    <div class="chat-bubble">
      আলাদা কোণার কার্ভ (<code>16px 16px 16px 4px</code>) দিয়ে দারুণ চ্যাট বাবল!
    </div>
  </body>
</html>
\`\`\`

[[warn]]
চওড়া বাটনে (\`width: 180px; height: 42px;\`) কখনো \`border-radius: 50%;\` দেবে না! বর্গাকার না হলে \`50%\` দুই পাশ সুন্দর গোল না করে পুরো বাটনটাকে ডিম্বাকার (Oval) বানিয়ে দেবে। ক্যাপসুল বাটনের জন্য সবসময় **\`border-radius: 9999px;\`** ব্যবহার করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`border-radius\`** rounds off sharp rectangle corners on cards, buttons, inputs, and images in a single line—scaling effortlessly from subtle \`12px\` UI cards up to full \`9999px\` capsule pills and perfect \`50%\` circular avatars.

## 4 high-mileage \`border-radius\` patterns

| Declaration | Visual shape | Ideal use case |
| --- | --- | --- |
| \`border-radius: 12px;\` | Evenly softened corners | Cards, inputs, modals |
| \`border-radius: 9999px;\` | Full capsule ends on wide boxes | Pill tags, search bars, chips |
| \`border-radius: 50%;\` | True circle (when width equals height) | User avatars, round icon buttons |
| \`border-radius: 16px 16px 16px 4px;\` | 4-corner custom curve | Chat bubbles, asymmetric badges |

## Circle, pill, and chat bubble live

Test all three \`border-radius\` shapes side-by-side below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
      .avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: #16a34a;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
      .pill-btn {
        padding: 10px 22px;
        border-radius: 9999px;
        background: #0284c7;
        font-weight: bold;
      }
      .chat-bubble {
        margin-top: 12px;
        padding: 12px 16px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 16px 16px 16px 4px;
        max-width: 260px;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="avatar">50%</div>
      <div class="pill-btn">9999px Pill</div>
    </div>
    <div class="chat-bubble">
      Individual corners (<code>16px 16px 16px 4px</code>) create clean chat bubbles!
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Never use \`border-radius: 50%;\` on a wide rectangular button—it bends the long horizontal edges into a stretched oval egg! Reserve \`50%\` for square avatars (\`width === height\`), and use **\`border-radius: 9999px;\`** for crisp pill capsules.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আয়তাকার চওড়া একটি বাটন বা সার্চ বক্সকে ডিম্বাকার না করে দুই পাশ একদম নিখুঁত ক্যাপসুল-গোল করতে `border-radius`-এ কী লেখা ভালো?',
        questionEn: 'Which `border-radius` value gives a wide button crisp semicircular pill ends without bowing the top edge into an oval?',
        explanationBn: '`9999px` (বা `999px`) দিলে কোণাগুলো সর্বোচ্চ অর্ধবৃত্তে থেমে ক্যাপসুল পিল তৈরি করে, ওপর-নিচ বাঁকে না।',
        explanationEn: '`border-radius: 9999px;` caps corner arcs at half the button height, producing smooth semicircular capsule ends.',
        options: [
          { textBn: 'border-radius: 9999px;', textEn: 'border-radius: 9999px;', isCorrect: true },
          { textBn: 'border-radius: 50%;', textEn: 'border-radius: 50%;', isCorrect: false },
          { textBn: 'border-radius: 2px;', textEn: 'border-radius: 2px;', isCorrect: false },
          { textBn: 'border-radius: 100%;', textEn: 'border-radius: 100%;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`border-radius: 50%;` ব্যবহার করলে কখন এলিমেন্টটি একদম নিখুঁত গোল বৃত্ত হবে?',
        questionEn: 'When does `border-radius: 50%;` produce a true geometric circle?',
        explanationBn: 'এলিমেন্টটির `width` ও `height` সমান (বর্গাকার) হলে `50%` নিখুঁত বৃত্ত তৈরি করে।',
        explanationEn: '`border-radius: 50%;` turns an element into a true circle whenever its `width` and `height` are equal.',
        options: [
          { textBn: 'যখন প্রস্থ (`width`) ও উচ্চতা (`height`) একদম সমান থাকে', textEn: 'When `width` and `height` are equal', isCorrect: true },
          { textBn: 'যখন প্রস্থ উচ্চতার চেয়ে দ্বিগুণ থাকে', textEn: 'When `width` is twice the `height`', isCorrect: false },
          { textBn: 'শুধুমাত্র `<span>` ট্যাগের ওপর', textEn: 'Only on `<span>` elements', isCorrect: false },
          { textBn: 'যখন `padding: 0;` দেওয়া হয়', textEn: 'Only when `padding` is zero', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 39. CSS Gradients
  // ────────────────────────────────────────────────────────────
  {
    slug: 'gradients',
    groupKey: 'css-advanced',
    sortOrder: 39,
    titleBn: 'CSS গ্র্যাডিয়েন্ট (Gradients)',
    titleEn: 'CSS Gradients',
    contentBn: `**CSS গ্র্যাডিয়েন্ট (Gradients)** কোনো ছবি আপলোড না করেই কোডের মাধ্যমে দুই বা ততোধিক রঙকে মসৃণভাবে মিশিয়ে ব্যাকগ্রাউন্ড তৈরি করে। এতে ওয়েবসাইট হালকা ও দ্রুত থাকে এবং যেকোনো স্ক্রিন সাইজেই রঙের মিশ্রণ একদম ঝকঝকে দেখায়।

## CSS-এর ৩ ধরনের গ্র্যাডিয়েন্ট

| ফাংশন | রঙ কীভাবে ছড়ায় | জনপ্রিয় ব্যবহার |
| --- | --- | --- |
| \`linear-gradient()\` | সোজা বা কোণাকুণি (\`135deg\`) রেখায় | বাটন, হিরো ব্যানার ও কার্ড হেডার |
| \`radial-gradient()\` | কেন্দ্র থেকে বৃত্তাকারে বাইরের দিকে | স্পটলাইট ও ডার্ক-মোড ব্যাকগ্রাউন্ড গ্লো |
| \`conic-gradient()\` | ঘড়ির কাঁটার মতো কেন্দ্র ঘিরে | প্রোগ্রেস রিং ও পাই চার্ট! |

## Linear, Radial ও Conic গ্র্যাডিয়েন্ট লাইভ দেখো

নিচের প্রিভিউতে তিনটি গ্র্যাডিয়েন্ট পাশাপাশি চালিয়ে দেখো (তৃতীয়টি দিয়ে \`conic-gradient\` প্রোগ্রেস ডোনাট বানানো হয়েছে!):

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
      .card {
        width: 145px;
        height: 82px;
        border-radius: 10px;
        padding: 10px;
        font-size: 13px;
        font-weight: bold;
        box-sizing: border-box;
      }
      .linear {
        background: linear-gradient(135deg, #16a34a, #0284c7);
      }
      .radial {
        background: radial-gradient(circle, #0284c7 0%, #1e293b 80%);
        border: 1px solid #334155;
      }
      .ring {
        width: 76px;
        height: 76px;
        border-radius: 50%;
        background: conic-gradient(#22c55e 0% 75%, #334155 75% 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 13px;
      }
      .ring-inner {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="card linear">linear-gradient (135deg)</div>
      <div class="card radial">radial-gradient glow</div>
      <div class="ring"><div class="ring-inner">75%</div></div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
সবচেয়ে সাধারণ ভুল: \`background-color: linear-gradient(...);\` লিখে অবাক হওয়া! মনে রাখবে, CSS গ্র্যাডিয়েন্টকে রঙ নয় বরং একটি জেনারেটেড **ইমেজ** ধরে নেয়—তাই সবসময় **\`background:\`** অথবা **\`background-image:\`** ব্যবহার করবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Gradients** render smooth multi-color transitions directly in CSS without downloading heavy background images—keeping pages fast while staying razor-sharp on retina displays. CSS gives you three gradient engines out of the box: \`linear-gradient()\`, \`radial-gradient()\`, and \`conic-gradient()\`.

## The 3 CSS gradient functions

| Function | Direction of color flow | Great for... |
| --- | --- | --- |
| \`linear-gradient()\` | Straight line or angle (\`135deg\`) | Buttons, hero banners, colorful cards |
| \`radial-gradient()\` | Expanding outward from a center point | Dark-UI spotlight glows |
| \`conic-gradient()\` | Sweeping clockwise around a center point | Pie charts & circular progress rings |

## See linear, radial, and conic gradients live

Test all three below—including a 10-line CSS \`conic-gradient\` donut progress indicator:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
      .card {
        width: 145px;
        height: 82px;
        border-radius: 10px;
        padding: 10px;
        font-size: 13px;
        font-weight: bold;
        box-sizing: border-box;
      }
      .linear {
        background: linear-gradient(135deg, #16a34a, #0284c7);
      }
      .radial {
        background: radial-gradient(circle, #0284c7 0%, #1e293b 80%);
        border: 1px solid #334155;
      }
      .ring {
        width: 76px;
        height: 76px;
        border-radius: 50%;
        background: conic-gradient(#22c55e 0% 75%, #334155 75% 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 13px;
      }
      .ring-inner {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="card linear">linear-gradient (135deg)</div>
      <div class="card radial">radial-gradient glow</div>
      <div class="ring"><div class="ring-inner">75%</div></div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Never write \`background-color: linear-gradient(...);\`—browsers treat CSS gradients as generated images, so \`background-color\` silently ignores them! Always declare gradients with **\`background:\`** or **\`background-image:\`**.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন CSS প্রোপার্টিতে `linear-gradient(...)` লিখলে ব্রাউজার সেটা অগ্রাহ্য করে কাজ করে না?',
        questionEn: 'Which property silently ignores `linear-gradient(...)` because CSS treats gradients as images rather than solid colors?',
        explanationBn: '`background-color` কেবল একক সলিড রঙ নেয়; গ্র্যাডিয়েন্ট ব্যবহারের জন্য `background` বা `background-image` দিতে হয়।',
        explanationEn: 'Gradients are CSS `<image>` values, so `background-color` ignores them—use `background` or `background-image`.',
        options: [
          { textBn: 'background-color', textEn: 'background-color', isCorrect: true },
          { textBn: 'background-image', textEn: 'background-image', isCorrect: false },
          { textBn: 'background', textEn: 'background', isCorrect: false },
          { textBn: 'list-style-image', textEn: 'list-style-image', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো JavaScript চার্ট লাইব্রেরি ছাড়াই শুধুমাত্র CSS দিয়ে ৭৫% পূরণ করা বৃত্তাকার পাই চার্ট বানাতে কোন গ্র্যাডিয়েন্ট ফাংশন সেরা?',
        questionEn: 'Which CSS gradient sweeps colors around a center point to build pie charts or progress rings without JS?',
        explanationBn: '`conic-gradient()` কেন্দ্রকে ঘিরে ঘড়ির কাঁটার মতো রঙ ঘোরায়, যা ডোনাট বা পাই চার্টের জন্য আদর্শ।',
        explanationEn: '`conic-gradient()` rotates color stops smoothly around a center point, making pie charts and rings simple.',
        options: [
          { textBn: 'conic-gradient()', textEn: 'conic-gradient()', isCorrect: true },
          { textBn: 'linear-gradient()', textEn: 'linear-gradient()', isCorrect: false },
          { textBn: 'radial-gradient()', textEn: 'radial-gradient()', isCorrect: false },
          { textBn: 'circle-gradient()', textEn: 'circle-gradient()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 40. CSS Shadows
  // ────────────────────────────────────────────────────────────
  {
    slug: 'shadows',
    groupKey: 'css-advanced',
    sortOrder: 40,
    titleBn: 'CSS শ্যাডো (Shadows)',
    titleEn: 'CSS Shadows',
    contentBn: `**CSS শ্যাডো (\`box-shadow\` ও \`text-shadow\`)** সমতল স্ক্রিনের কার্ড বা লেখায় গভীরতা ও উচ্চতার অনুভূতি এনে দেয়—ফলে বোঝা যায় কোন কার্ডটি ওপরে ভেসে আছে আর কোন বাটনটি চাপা অবস্থায় আছে। আধুনিক UI-তে নরম আলফা রঙের শ্যাডো দিয়ে সফট কার্ড যেমন বানানো যায়, তেমনি \`0 0 0 3px\` দিয়ে সুন্দর ফোকাস গ্লো রিংও তৈরি করা যায়।

## \`box-shadow\` মানের ক্রম (বাম থেকে ডানে)

\`\`\`text
box-shadow: [x-offset] [y-offset] [blur] [spread] [color];
\`\`\`

| অংশ | কাজ | উদাহরণ মান |
| --- | --- | --- |
| \`x-offset\` / \`y-offset\` | ছায়া ডানে ও নিচে কত পিক্সেল সরবে | \`0 12px\` |
| \`blur\` | ছায়া কতটা নরম ও ঝাপসা হবে | \`28px\` |
| \`spread\` *(ঐচ্ছিক)* | ছায়া কতটা বাড়বে বা কমবে | \`-4px\` বা \`3px\` (রিংয়ে) |
| \`inset\` *(শুরুতে)* | ছায়া বাইরে না দিয়ে বক্সের **ভেতরে** দেয় | \`inset 0 2px 6px rgba(0,0,0,0.5)\` |

## এলিভেটেড কার্ড, গ্লো ও \`text-shadow\` দেখো

নিচের প্রিভিউতে ফ্লোট হওয়া কার্ড, সবুজ ফোকাস গ্লো এবং ভেতরের ডেপথ (\`inset\`) তুলনা করো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .elevated {
        padding: 14px;
        margin-bottom: 14px;
        border-radius: 12px;
        background: #1e293b;
        border: 1px solid #334155;
        box-shadow: 0 12px 26px -4px rgba(0, 0, 0, 0.55);
      }
      .glow-btn {
        padding: 9px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.28);
        margin-right: 10px;
      }
      .pressed-well {
        display: inline-block;
        padding: 9px 14px;
        border-radius: 8px;
        background: #111827;
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.7);
      }
      .title-shadow {
        margin: 0 0 6px;
        text-shadow: 0 2px 8px rgba(56, 189, 248, 0.45);
      }
    </style>
  </head>
  <body>
    <div class="elevated">
      <h3 class="title-shadow">নরম এলিভেটেড কার্ড</h3>
      <p style="margin:0;color:#cbd5e1;">ড্রপ শ্যাডো বক্সটিকে ব্যাকগ্রাউন্ড থেকে আলাদা করে ভাসিয়ে তুলেছে।</p>
    </div>
    <button class="glow-btn" type="button">গ্লো রিং</button>
    <span class="pressed-well">inset গভীরতা</span>
  </body>
</html>
\`\`\`

[[tip]]
ডার্ক ব্যাকগ্রাউন্ডে কালো শ্যাডো খুব একটা চোখে পড়ে না—তাই ডার্ক মোডে \`box-shadow\`-এর পাশাপাশি \`border: 1px solid #334155;\` বা ওপরে হালকা রিফ্লেকশন রাখলে কার্ডগুলো আলাদা হয়ে ফুটে ওঠে! আর কখনো শক্ত \`#000\` রঙ দিয়ে কড়া ছায়া না দিয়ে \`rgba(0, 0, 0, 0.35)\` ব্যবহার করো।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Shadows (\`box-shadow\` and \`text-shadow\`)** lift UI cards off flat backgrounds, highlight active focus rings, and add subtle tactile depth. Mastering the offset, blur, spread, and \`inset\` parameters keeps shadows natural rather than muddy and dated.

## Anatomy of a \`box-shadow\` rule

\`\`\`text
box-shadow: [x-offset] [y-offset] [blur] [spread] [color];
\`\`\`

| Part | Effect | Typical value |
| --- | --- | --- |
| \`x-offset\` / \`y-offset\` | Shifts shadow right / down | \`0 12px\` |
| \`blur\` | Softens shadow edges (0 = sharp line) | \`26px\` |
| \`spread\` *(optional)* | Expands or shrinks shadow footprint | \`-4px\` (elevation) or \`4px\` (ring) |
| \`inset\` *(prefix)* | Pulls the shadow **inside** the border | \`inset 0 2px 6px rgba(0,0,0,0.6)\` |

## Compare elevation, glow rings, and \`inset\` live

Inspect the floating dark card, soft green focus ring, and recessed well below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .elevated {
        padding: 14px;
        margin-bottom: 14px;
        border-radius: 12px;
        background: #1e293b;
        border: 1px solid #334155;
        box-shadow: 0 12px 26px -4px rgba(0, 0, 0, 0.55);
      }
      .glow-btn {
        padding: 9px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.28);
        margin-right: 10px;
      }
      .pressed-well {
        display: inline-block;
        padding: 9px 14px;
        border-radius: 8px;
        background: #111827;
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.7);
      }
      .title-shadow {
        margin: 0 0 6px;
        text-shadow: 0 2px 8px rgba(56, 189, 248, 0.45);
      }
    </style>
  </head>
  <body>
    <div class="elevated">
      <h3 class="title-shadow">Elevated Card</h3>
      <p style="margin:0;color:#cbd5e1;">Soft shadow + subtle border separate layers cleanly in dark UI.</p>
    </div>
    <button class="glow-btn" type="button">Glow Ring</button>
    <span class="pressed-well">inset depth</span>
  </body>
</html>
\`\`\`

[[tip]]
Dark drop shadows blend into dark backgrounds, so pair elevated dark cards with a crisp \`1px\` border (\`#334155\`). And avoid harsh pure-black \`#000\` shadows—soft translucent \`rgba(0, 0, 0, 0.35)\` looks cleaner on both light and dark themes.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বক্সের বাইরে নয় বরং ভেতরের দিকে ছায়া তৈরি করে দেবে-যাওয়া অনুভূতি আনতে `box-shadow`-তে কোন শব্দটি যোগ করতে হয়?',
        questionEn: 'Which keyword turns a `box-shadow` inward inside the container edge instead of outside?',
        explanationBn: '`inset` কীওয়ার্ডটি ছায়াকে এলিমেন্টের ভেতরের সীমানায় এঁকে দেয়, যা বাটন চাপা বা ইনপুট বক্সের গভীরতায় ব্যবহার হয়।',
        explanationEn: 'Prefixing `inset` renders the shadow inside the box, useful for recessed input wells and pressed buttons.',
        options: [
          { textBn: 'inset', textEn: 'inset', isCorrect: true },
          { textBn: 'inner', textEn: 'inner', isCorrect: false },
          { textBn: 'inside', textEn: 'inside', isCorrect: false },
          { textBn: 'invert', textEn: 'invert', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বাটন বা ইনপুটের চারপাশে ঝাপসা ছাড়া একদম সমান `4px` নরম রঙের রিং তৈরি করতে `box-shadow: 0 0 0 4px rgba(...)` লেখার সময় `4px` অংশটি কী নির্দেশ করে?',
        questionEn: 'In `box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.3)`, what does the `4px` value represent?',
        explanationBn: '১ম দুটি `0` হলো X/Y অফসেট, ৩য় `0` হলো Blur, এবং ৪র্থ `4px` হলো Spread ব্যাসার্ধ—যা চারদিকে সমান রিং ছড়ায়।',
        explanationEn: 'With offsets and blur at `0`, the fourth value (`4px`) is the spread radius, expanding an even ring around the box.',
        options: [
          { textBn: 'Spread radius (রিংয়ের পুরুত্ব)', textEn: 'Spread radius (ring thickness)', isCorrect: true },
          { textBn: 'Vertical offset (নিচের দিকে দূরত্ব)', textEn: 'Vertical offset', isCorrect: false },
          { textBn: 'Blur radius (ঝাপসা ভাব)', textEn: 'Blur radius', isCorrect: false },
          { textBn: 'Border radius (কোণার কার্ভ)', textEn: 'Border radius', isCorrect: false },
        ],
      },
    ],
  },
]
