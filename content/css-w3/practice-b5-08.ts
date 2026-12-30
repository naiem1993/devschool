import type { CssPracticeDef } from './types'

/**
 * Tailored Exercises & Code Challenges for CSS Batches 5–8 (Lessons 21–40).
 */
export const CSS_PRACTICE_B5_08: Record<string, CssPracticeDef> = {
  display: {
    shortTitleBn: 'ডিসপ্লে (Display)',
    shortTitleEn: 'Display',
    exercise: {
      promptBn:
        'নিচের `.pill` স্প্যানগুলো `inline` থাকার কারণে `width: 110px;` কাজ করছে না এবং পরস্পর গায়ে লেগে আছে। `.pill`-এ `display: inline-block;` ও `margin-right: 8px;` যোগ করো, আর `.secret`-এ `display: none;` দিয়ে জায়গা সমেত লুকিয়ে ফেলো!',
      promptEn:
        'The `.pill` spans ignore `width: 110px;` because they default to inline. Give `.pill` `display: inline-block;` and set `.secret` to `display: none;` so the alert below moves up cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .pill {
        /* display: inline-block যোগ করো */
        width: 110px;
        padding: 8px;
        text-align: center;
        background: #16a34a;
        border-radius: 6px;
      }
      .secret {
        /* display: none দিয়ে লুকাও */
        background: #dc2626;
        padding: 8px;
        margin-top: 10px;
      }
      .notice {
        background: #1e293b;
        border: 1px solid #38bdf8;
        padding: 8px;
        margin-top: 10px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <span class="pill">HTML</span>
    <span class="pill">CSS</span>
    <span class="pill">JS</span>
    <div class="secret">পুরনো মেসেজ</div>
    <div class="notice">নতুন কোর্স আপডেট লাইভ হয়েছে!</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .pill {
        display: inline-block;
        width: 110px;
        padding: 8px;
        margin-right: 8px;
        text-align: center;
        background: #16a34a;
        border-radius: 6px;
        font-weight: bold;
      }
      .secret {
        display: none;
        background: #dc2626;
        padding: 8px;
        margin-top: 10px;
      }
      .notice {
        background: #1e293b;
        border: 1px solid #38bdf8;
        padding: 8px;
        margin-top: 10px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <span class="pill">HTML</span>
    <span class="pill">CSS</span>
    <span class="pill">JS</span>
    <div class="secret">পুরনো মেসেজ</div>
    <div class="notice">নতুন কোর্স আপডেট লাইভ হয়েছে!</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি `<span>` এলিমেন্টে `display: inline-block;` দিলে নিচের কোন কাজটি সম্ভব হয়?',
          questionEn: 'What becomes possible when you change a `<span>` to `display: inline-block;`?',
          explanationBn: '`inline-block` দিলে এলিমেন্ট পাশাপাশি বসেও নিজের `width`, `height` এবং ওপর-নিচ মার্জিন গ্রহণ করতে পারে।',
          explanationEn: '`inline-block` keeps horizontal flow while unlocking `width`, `height`, and vertical margins.',
          options: [
            { textBn: 'পাশাপাশি বসেই নির্দিষ্ট `width` ও `height` সেট করা যায়', textEn: 'Setting explicit `width` and `height` while staying inline', isCorrect: true },
            { textBn: 'এটি জোরপূর্বক নতুন লাইনে চলে যায়', textEn: 'It forces a line break before and after', isCorrect: false },
            { textBn: 'এটি স্ক্রল করলেও এক জায়গায় আটকে থাকে', textEn: 'It pins itself to the viewport on scroll', isCorrect: false },
            { textBn: 'লেখার রঙ অটোমেটিক নীল হয়ে যায়', textEn: 'Text color turns blue automatically', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি горизонтаল বাটন ন্যাভবার বানাও যেখানে ৩টি `<a>` লিংক `display: inline-block;` দিয়ে সমান `100px` প্রস্থের বাটন হিসেবে পাশাপাশি সাজানো থাকবে।',
      briefEn:
        'Build a compact horizontal button bar where three `<a>` links sit side-by-side at equal `100px` widths using `display: inline-block;`.',
      tasksBn: [
        '`.nav-btn`-এ `display: inline-block;` এবং `width: 100px;` সেট করো।',
        '`text-decoration: none;`, `text-align: center;` ও আরামদায়ক `padding` দাও।',
        '`:hover` অবস্থায় হালকা সবুজ ব্যাকগ্রাউন্ড পরিবর্তন যোগ করো।',
      ],
      tasksEn: [
        'Set `display: inline-block;` and `width: 100px;` on `.nav-btn`.',
        'Center the label, strip underlines, and add clean padding.',
        'Add a crisp `:hover` background transition.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .nav-btn {
        /* এখানে display: inline-block ও স্টাইল লেখো */
        color: #f8fafc;
        background: #1e293b;
      }
    </style>
  </head>
  <body>
    <nav>
      <a class="nav-btn" href="#home">হোম</a>
      <a class="nav-btn" href="#css">CSS</a>
      <a class="nav-btn" href="#quiz">কুইজ</a>
    </nav>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .nav-btn {
        display: inline-block;
        width: 100px;
        padding: 10px 8px;
        margin-right: 8px;
        text-align: center;
        text-decoration: none;
        color: #f8fafc;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
        font-weight: bold;
      }
      .nav-btn:hover {
        background: #16a34a;
        border-color: #22c55e;
      }
    </style>
  </head>
  <body>
    <nav>
      <a class="nav-btn" href="#home">হোম</a>
      <a class="nav-btn" href="#css">CSS</a>
      <a class="nav-btn" href="#quiz">কুইজ</a>
    </nav>
  </body>
</html>`,
      hintBn: '`box-sizing: border-box;` দিলে `padding` যুক্ত হয়ে বাটনটি `100px`-এর চেয়ে বড় হয়ে যাবে না।',
      hintEn: 'Adding `box-sizing: border-box;` ensures padding stays inside the `100px` button width.',
    },
  },

  'max-width': {
    shortTitleBn: 'ম্যাক্স-উইডথ (Max-width)',
    shortTitleEn: 'Max-width',
    exercise: {
      promptBn:
        '`.article-card`-এ স্থির `width: 650px;` দেওয়ার ফলে সরু `.preview-area`-তে কার্ডটি ভেঙে বেরিয়ে গেছে! একে `max-width: 650px; width: 100%; box-sizing: border-box; margin: 0 auto;` করে ঠিক করো।',
      promptEn:
        '`.article-card` overflows `.preview-area` because of fixed `width: 650px;`. Switch it to `max-width: 650px; width: 100%; box-sizing: border-box; margin: 0 auto;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .preview-area {
        width: 320px;
        border: 1px dashed #475569;
        padding: 12px;
      }
      .article-card {
        width: 650px; /* এখানে max-width সমাধান বসাও */
        background: #1e293b;
        padding: 14px;
        border-radius: 10px;
        border: 1px solid #38bdf8;
      }
    </style>
  </head>
  <body>
    <div class="preview-area">
      <div class="article-card">
        <strong>রেসপনসিভ কার্ড</strong>
        <p style="margin:6px 0 0;color:#cbd5e1;">ছোট স্ক্রিনেও আমি ফ্রেমের ভেতর পরিপাটি থাকবো।</p>
      </div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .preview-area {
        width: 320px;
        border: 1px dashed #475569;
        padding: 12px;
      }
      .article-card {
        max-width: 650px;
        width: 100%;
        box-sizing: border-box;
        margin: 0 auto;
        background: #1e293b;
        padding: 14px;
        border-radius: 10px;
        border: 1px solid #4ade80;
      }
    </style>
  </head>
  <body>
    <div class="preview-area">
      <div class="article-card">
        <strong>রেসপনসিভ কার্ড</strong>
        <p style="margin:6px 0 0;color:#cbd5e1;">ছোট স্ক্রিনেও আমি ফ্রেমের ভেতর পরিপাটি থাকবো।</p>
      </div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`max-width: 720px; width: 100%;` লিখলে `1200px` ডেস্কটপে বক্সটির আসল প্রস্থ কত হবে?',
          questionEn: 'If a container has `max-width: 720px; width: 100%;`, how wide is it on a `1200px` desktop monitor?',
          explanationBn: 'যদিও `width: 100%` চায় পুরোটা নিতে, `max-width: 720px` সর্বোচ্চ সীমা বেঁধে দেয়—তাই এটি `720px`-এই থামবে।',
          explanationEn: '`max-width` overrides `width` whenever `width` tries to exceed the upper ceiling, locking it at `720px`.',
          options: [
            { textBn: '720px', textEn: '720px', isCorrect: true },
            { textBn: '1200px', textEn: '1200px', isCorrect: false },
            { textBn: '1920px', textEn: '1920px', isCorrect: false },
            { textBn: '480px', textEn: '480px', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রিডেবল ব্লগ কনটেন্ট কন্টেইনার তৈরি করো যেটি বড় পর্দায় `520px` সীমায় মাঝখানে থাকবে এবং ভেতরের বাটন `min-width: 120px;` রেখে কখনো ভাঙবে না।',
      briefEn:
        'Design a centered article container capped at `520px` with an action button guarded by `min-width: 120px;`.',
      tasksBn: [
        '`.story`-তে `max-width: 520px; width: 100%; margin: 0 auto; box-sizing: border-box;` দাও।',
        '`.cta`-তে `min-width: 120px; padding: 10px 16px;` যোগ করো।',
      ],
      tasksEn: [
        'Apply `max-width: 520px; width: 100%; margin: 0 auto; box-sizing: border-box;` on `.story`.',
        'Give `.cta` `min-width: 120px; padding: 10px 16px;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .story {
        /* max-width ও margin: 0 auto লেখো */
        background: #1e293b;
        padding: 16px;
        border-radius: 10px;
      }
      .cta {
        /* min-width যোগ করো */
        background: #22c55e;
        color: #052e16;
        border: none;
        border-radius: 6px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <article class="story">
      <h3 style="margin-top:0;">পড়ার আরামদায়ক প্রস্থ</h3>
      <p style="color:#cbd5e1;">প্যারাগ্রাফ খুব চওড়া হলে চোখ ক্লান্ত হয়ে যায়, তাই max-width দারুণ সমাধান।</p>
      <button class="cta" type="button">পড়া শুরু করো</button>
    </article>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .story {
        max-width: 520px;
        width: 100%;
        box-sizing: border-box;
        margin: 0 auto;
        background: #1e293b;
        border: 1px solid #334155;
        padding: 16px;
        border-radius: 10px;
      }
      .cta {
        min-width: 120px;
        padding: 10px 16px;
        background: #22c55e;
        color: #052e16;
        border: none;
        border-radius: 6px;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <article class="story">
      <h3 style="margin-top:0;">পড়ার আরামদায়ক প্রস্থ</h3>
      <p style="color:#cbd5e1;">প্যারাগ্রাফ খুব চওড়া হলে চোখ ক্লান্ত হয়ে যায়, তাই max-width দারুণ সমাধান।</p>
      <button class="cta" type="button">পড়া শুরু করো</button>
    </article>
  </body>
</html>`,
      hintBn: 'যদি ভেতরের টেক্সট ছাড়া কোনো `<img>` রাখো, তাতেও `max-width: 100%; height: auto;` দিলে ছবি আর ভেঙে বেরোবে না।',
      hintEn: 'Adding `max-width: 100%; height: auto;` to images keeps them scaled cleanly inside `.story`.',
    },
  },

  position: {
    shortTitleBn: 'পজিশন (Position)',
    shortTitleEn: 'Position',
    exercise: {
      promptBn:
        '`.badge`-এ `position: absolute; top: 10px; right: 10px;` লেখা থাকলেও সে `.product-card`-এর বাইরে চলে যাচ্ছে! প্যারেন্ট `.product-card`-এ সঠিক `position` যোগ করে ব্যাজটিকে কার্ডের ভেতরের ডান কোণায় আটকাও।',
      promptEn:
        '`.badge` escapes outside `.product-card`! Add the missing `position` declaration to `.product-card` so `.badge` anchors neatly to its top-right corner.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 24px; background: #0f172a; color: #f8fafc; }
      .product-card {
        /* এখানে সঠিক position দাও */
        max-width: 280px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 18px;
      }
      .badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #f59e0b;
        color: #1e293b;
        padding: 3px 8px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="product-card">
      <span class="badge">-25%</span>
      <strong>মেকানিক্যাল কীবোর্ড</strong>
      <p style="margin:6px 0 0;color:#94a3b8;">ব্যাজটি ঠিক কার্ডের কোণায় বসেছে কি না দেখো।</p>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 24px; background: #0f172a; color: #f8fafc; }
      .product-card {
        position: relative;
        max-width: 280px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 18px;
      }
      .badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #f59e0b;
        color: #1e293b;
        padding: 3px 8px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="product-card">
      <span class="badge">-25%</span>
      <strong>মেকানিক্যাল কীবোর্ড</strong>
      <p style="margin:6px 0 0;color:#94a3b8;">ব্যাজটি ঠিক কার্ডের কোণায় বসেছে কি না দেখো।</p>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন পজিশন ভ্যালু ব্যবহার করলে একটি হেডার স্ক্রল করে ওপরে পৌঁছালে সেখানেই আটকে থাকে?',
          questionEn: 'Which `position` value lets a section header scroll normally until hitting `top: 0`, then stay pinned?',
          explanationBn: '`position: sticky;` নির্দিষ্ট সীমায় (`top: 0;`) পৌঁছানো পর্যন্ত সাধারণ ফ্লোতে থাকে এবং তারপর আটকে যায়।',
          explanationEn: '`position: sticky;` behaves like `relative` until crossing its scroll threshold, then sticks like `fixed` inside its parent.',
          options: [
            { textBn: 'position: sticky;', textEn: 'position: sticky;', isCorrect: true },
            { textBn: 'position: static;', textEn: 'position: static;', isCorrect: false },
            { textBn: 'position: relative;', textEn: 'position: relative;', isCorrect: false },
            { textBn: 'position: absolute;', textEn: 'position: absolute;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোফাইল অ্যাভাটার কার্ড তৈরি করো যেখানে বৃত্তাকার প্রোফাইল আইকনের নিচের-ডান কোণায় সবুজ অনলাইন ডট (`position: absolute; bottom: 2px; right: 2px;`) বসানো থাকবে।',
      briefEn:
        'Build an avatar circle with a crisp green online indicator pinned to its bottom-right edge using `position: relative` and `position: absolute`.',
      tasksBn: [
        '`.avatar-wrap`-এ `position: relative; display: inline-block;` সেট করো।',
        '`.avatar`-কে গোল বৃত্ত বানাও (`width: 64px; height: 64px; border-radius: 50%;`)।',
        '`.online-dot`-কে `position: absolute; bottom: 2px; right: 2px;` ও সাদা বর্ডার দিয়ে বসাও।',
      ],
      tasksEn: [
        'Give `.avatar-wrap` `position: relative; display: inline-block;`.',
        'Style `.avatar` as a `64px` circle (`border-radius: 50%`).',
        'Pin `.online-dot` at `bottom: 2px; right: 2px;` with a subtle contrasting border.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 20px; background: #0f172a; color: #f8fafc; }
      .avatar-wrap {
        /* position: relative যোগ করো */
      }
      .avatar {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: #334155;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 20px;
      }
      .online-dot {
        /* position: absolute দিয়ে কোণায় বসাও */
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="avatar-wrap">
      <div class="avatar">DS</div>
      <span class="online-dot"></span>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 20px; background: #0f172a; color: #f8fafc; }
      .avatar-wrap {
        position: relative;
        display: inline-block;
      }
      .avatar {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: #1e293b;
        border: 2px solid #38bdf8;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 20px;
      }
      .online-dot {
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #22c55e;
        border: 2px solid #0f172a;
      }
    </style>
  </head>
  <body>
    <div class="avatar-wrap">
      <div class="avatar">DS</div>
      <span class="online-dot"></span>
    </div>
  </body>
</html>`,
      hintBn: 'ডটের চারপাশে `border: 2px solid #0f172a;` দিলে বৃত্ত থেকে সবুজ ডটটি আলাদা হয়ে ফুটে উঠবে।',
      hintEn: 'Adding a `2px solid #0f172a` cutout border around `.online-dot` separates it cleanly from the avatar ring.',
    },
  },

  'z-index': {
    shortTitleBn: 'জেড-ইনডেক্স (Z-index)',
    shortTitleEn: 'Z-index',
    exercise: {
      promptBn:
        'নিচের `.alert-modal` বক্সটি পেছনের `.banner`-এর নিচে ঢাকা পড়ে গেছে। `.alert-modal`-এ পজিশন (`relative` বা `absolute`) এবং বড় `z-index` দিয়ে সেটিকে সবার ওপরে তুলে আনো!',
      promptEn:
        '`.alert-modal` is hidden behind `.banner`! Give `.alert-modal` positioning and a higher `z-index` so it rises cleanly to the front.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stage { position: relative; height: 150px; }
      .alert-modal {
        /* এখানে position ও z-index দাও */
        width: 190px;
        padding: 14px;
        background: #16a34a;
        border-radius: 10px;
        font-weight: bold;
      }
      .banner {
        position: absolute;
        top: 22px;
        left: 35px;
        z-index: 10;
        width: 210px;
        padding: 18px;
        background: #334155;
        border-radius: 10px;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="alert-modal">আমাকে সবার সামনে আনো!</div>
      <div class="banner">আমি .banner (z-index: 10)</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stage { position: relative; height: 150px; }
      .alert-modal {
        position: relative;
        z-index: 20;
        width: 190px;
        padding: 14px;
        background: #16a34a;
        border-radius: 10px;
        font-weight: bold;
      }
      .banner {
        position: absolute;
        top: 22px;
        left: 35px;
        z-index: 10;
        width: 210px;
        padding: 18px;
        background: #334155;
        border-radius: 10px;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="alert-modal">আমাকে সবার সামনে আনো!</div>
      <div class="banner">আমি .banner (z-index: 10)</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.modal { z-index: 100; }` কাজ না করলে সবার আগে কোন CSS প্রোপার্টি চেক করা উচিত?',
          questionEn: 'When `.modal { z-index: 100; }` fails to layer a `<div>` above neighbors, what should you inspect first?',
          explanationBn: 'এলিমেন্টটি `position: static;` অবস্থায় থাকলে `z-index` কার্যকর হয় না—`relative`, `absolute` বা `fixed` থাকা চাই।',
          explanationEn: 'Check whether the element is still `position: static`—`z-index` needs a positioned (or flex/grid) element.',
          options: [
            { textBn: '`position` ভ্যালু `static` রয়ে গেছে কি না', textEn: 'Whether `position` is still `static`', isCorrect: true },
            { textBn: '`font-size` বড় কি না', textEn: 'Whether `font-size` is too small', isCorrect: false },
            { textBn: '`margin` শূন্য কি না', textEn: 'Whether `margin` is set to zero', isCorrect: false },
            { textBn: '`color` হেক্স কোডে লেখা কি না', textEn: 'Whether `color` uses hex notation', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '৩টি ধাপের ওভারল্যাপ কার্ড স্ট্যাক বানাও এবং মাঝের বা পেছনের কোনো ডেকোরেটিভ গ্লো-বক্সকে `z-index: -1;` দিয়ে কন্টেইনারের লেখাগুলোর পেছনে পাঠিয়ে দাও।',
      briefEn:
        'Create a layered card header where a decorative accent pill sits behind the heading using `z-index: -1;` inside a clean stacking context.',
      tasksBn: [
        '`.hero` কন্টেইনারে `position: relative; z-index: 0;` দাও যেন `-1` পেজের ব্যাকগ্রাউন্ডের নিচে না হারিয়ে যায়।',
        '`.glow-shape`-এ `position: absolute; z-index: -1;` সেট করো।',
        '`.hero-title`-কে স্পষ্ট দেখা যাচ্ছে কি না তা প্রিভিউতে যাচাই করো।',
      ],
      tasksEn: [
        'Give `.hero` `position: relative; z-index: 0;` so negative children stay inside `.hero`.',
        'Position `.glow-shape` absolutely with `z-index: -1;`.',
        'Ensure `.hero-title` stays crisp and readable on top of `.glow-shape`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .hero {
        /* position: relative ও z-index: 0 দাও */
        padding: 24px;
        border-radius: 12px;
        border: 1px solid #334155;
        background: #1e293b;
      }
      .glow-shape {
        /* position: absolute ও z-index: -1 দিয়ে পেছনে পাঠাও */
        width: 110px;
        height: 44px;
        background: #065f46;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <section class="hero">
      <div class="glow-shape"></div>
      <h2 style="margin:0;">স্তর সাজানোর জাদু</h2>
      <p style="margin:6px 0 0;color:#cbd5e1;">z-index: -1 লেখা ঢেকে না দিয়ে পেছনে শোভা বাড়ায়।</p>
    </section>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .hero {
        position: relative;
        z-index: 0;
        padding: 24px;
        border-radius: 12px;
        border: 1px solid #334155;
        background: #1e293b;
        overflow: hidden;
      }
      .glow-shape {
        position: absolute;
        top: 14px;
        left: 16px;
        z-index: -1;
        width: 120px;
        height: 44px;
        background: #065f46;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <section class="hero">
      <div class="glow-shape"></div>
      <h2 style="margin:0;">স্তর সাজানোর জাদু</h2>
      <p style="margin:6px 0 0;color:#cbd5e1;">z-index: -1 লেখা ঢেকে না দিয়ে পেছনে শোভা বাড়ায়।</p>
    </section>
  </body>
</html>`,
      hintBn: '`.hero`-তে `z-index: 0;` দিলে এটি নিজের একটি Stacking Context তৈরি করে—ফলে ভেতরের `z-index: -1;` লেখা `.hero`-এর ভেতরেই পেছনে থাকে, পুরো `body`-র নিচে হারিয়ে যায় না।',
      hintEn: 'Adding `z-index: 0;` to `.hero` creates a local stacking context so `.glow-shape` (`z-index: -1`) tucks behind text instead of behind `.hero` itself.',
    },
  },

  overflow: {
    shortTitleBn: 'ওভারফ্লো (Overflow)',
    shortTitleEn: 'Overflow',
    exercise: {
      promptBn:
        '`.log-box`-এর ভেতর অনেক লাইন থাকায় তা নিচের কার্ডের ওপর উপচে পড়েছে! `.log-box`-এ `overflow-y: auto;` যোগ করে পরিপাটি স্ক্রলবক্সে রূপ দাও।',
      promptEn:
        'Long terminal lines spill out of `.log-box` onto the text below. Add `overflow-y: auto;` to `.log-box` so users can scroll smoothly inside it.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .log-box {
        height: 85px;
        /* এখানে overflow-y: auto যোগ করো */
        padding: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        border-radius: 8px;
        font-family: monospace;
        font-size: 13px;
      }
      .footer-note {
        margin-top: 10px;
        padding: 8px;
        background: #065f46;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="log-box">
      [10:01] বিল্ড শুরু হচ্ছে...<br>
      [10:02] CSS ফাইল কম্পাইল সম্পন্ন<br>
      [10:03] ইমেজ অপটিমাইজ হচ্ছে<br>
      [10:04] লাইভ সার্ভার চালু হয়েছে<br>
      [10:05] সব টেস্ট পাস করেছে!
    </div>
    <div class="footer-note">আমি লগ বক্সের নিচে থাকা ফুটার।</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .log-box {
        height: 85px;
        overflow-y: auto;
        padding: 10px;
        background: #1e293b;
        border: 1px solid #4ade80;
        border-radius: 8px;
        font-family: monospace;
        font-size: 13px;
        line-height: 1.6;
      }
      .footer-note {
        margin-top: 10px;
        padding: 8px;
        background: #065f46;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="log-box">
      [10:01] বিল্ড শুরু হচ্ছে...<br>
      [10:02] CSS ফাইল কম্পাইল সম্পন্ন<br>
      [10:03] ইমেজ অপটিমাইজ হচ্ছে<br>
      [10:04] লাইভ সার্ভার চালু হয়েছে<br>
      [10:05] সব টেস্ট পাস করেছে!
    </div>
    <div class="footer-note">আমি লগ বক্সের নিচে থাকা ফুটার।</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বক্সের কনটেন্ট ছোট হলে কোনো স্ক্রলবার দেখাবে না, আর বড় হলেই শুধু স্ক্রলবার দেখাবে—কোন ভ্যালু এমন কাজ করে?',
          questionEn: 'Which `overflow` value hides scrollbars when content fits and reveals them only when needed?',
          explanationBn: '`overflow: auto;` শুধুমাত্র তখনই স্ক্রলবার দেখায় যখন কনটেন্ট নির্ধারিত সীমা ছাড়িয়ে যায়।',
          explanationEn: '`overflow: auto;` avoids permanent empty scrollbar tracks while enabling scrolling whenever overflow happens.',
          options: [
            { textBn: 'auto', textEn: 'auto', isCorrect: true },
            { textBn: 'scroll', textEn: 'scroll', isCorrect: false },
            { textBn: 'visible', textEn: 'visible', isCorrect: false },
            { textBn: 'hidden', textEn: 'hidden', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অনুভূমিক স্ক্রলযোগ্য ট্যাগ-বার (`.tag-strip`) তৈরি করো যেখানে অনেকগুলো ট্যাগ এক লাইনে থাকবে (`white-space: nowrap;`) এবং ইউজার ডানে-বামে স্ক্রল করে সব ট্যাগ দেখতে পাবে (`overflow-x: auto;`)।',
      briefEn:
        'Build a horizontal scrollable tag rail (`.tag-strip`) that keeps items on one clean line (`white-space: nowrap;`) with `overflow-x: auto;`.',
      tasksBn: [
        '`.tag-strip`-এ `overflow-x: auto;` ও `white-space: nowrap;` দাও।',
        '`.tag` স্প্যানগুলোকে `display: inline-block;` দিয়ে পিলের মতো সাজাও।',
        'কোনো ট্যাগ কেটে না গিয়ে ডানে-বামে স্ক্রল করা যাচ্ছে কি না পরীক্ষা করো।',
      ],
      tasksEn: [
        'Set `overflow-x: auto;` and `white-space: nowrap;` on `.tag-strip`.',
        'Style `.tag` spans with `display: inline-block;` pill badges.',
        'Verify smooth horizontal scrolling inside the dark container.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag-strip {
        /* এখানে overflow-x ও white-space দাও */
        max-width: 300px;
        padding: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .tag {
        display: inline-block;
        padding: 6px 12px;
        margin-right: 6px;
        background: #065f46;
        border-radius: 999px;
        font-size: 13px;
      }
    </style>
  </head>
  <body>
    <div class="tag-strip">
      <span class="tag">HTML5</span>
      <span class="tag">CSS Display</span>
      <span class="tag">Position</span>
      <span class="tag">Z-Index</span>
      <span class="tag">Overflow</span>
      <span class="tag">Flexbox</span>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tag-strip {
        overflow-x: auto;
        white-space: nowrap;
        max-width: 300px;
        padding: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .tag {
        display: inline-block;
        padding: 6px 12px;
        margin-right: 6px;
        background: #065f46;
        color: #ecfdf5;
        border-radius: 999px;
        font-size: 13px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="tag-strip">
      <span class="tag">HTML5</span>
      <span class="tag">CSS Display</span>
      <span class="tag">Position</span>
      <span class="tag">Z-Index</span>
      <span class="tag">Overflow</span>
      <span class="tag">Flexbox</span>
    </div>
  </body>
</html>`,
      hintBn: '`white-space: nowrap;` না দিলে ট্যাগগুলো স্ক্রল না হয়ে নিচের লাইনে ভেঙে নেমে আসবে।',
      hintEn: 'Without `white-space: nowrap;`, the inline-block tags wrap onto new lines instead of scrolling horizontally.',
    },
  },

  float: {
    shortTitleBn: 'ফ্লোট ও ক্লিয়ার (Float & Clear)',
    shortTitleEn: 'Float & Clear',
    exercise: {
      promptBn:
        'নিচের আর্টিকেল কার্ডে `.avatar` বাম দিকে `float: left;` করার ফলে পুরো `.bio-card` এর বর্ডার ভেঙে গেছে এবং নিচের `.footer` গায়ে চড়ে বসছে! `.bio-card`-এ `display: flow-root;` ও `.footer`-এ `clear: both;` যোগ করে ঠিক করো।',
      promptEn:
        'Floating `.avatar` collapsed `.bio-card` and pulled `.footer` beside it! Add `display: flow-root;` to `.bio-card` and `clear: both;` to `.footer`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bio-card {
        /* display: flow-root যোগ করো */
        background: #1e293b;
        border: 1px solid #38bdf8;
        border-radius: 10px;
        padding: 12px;
      }
      .avatar {
        float: left;
        width: 72px;
        height: 72px;
        margin-right: 12px;
        border-radius: 8px;
        background: #16a34a;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
      .footer {
        /* clear: both যোগ করো */
        margin-top: 10px;
        padding: 8px;
        background: #065f46;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="bio-card">
      <div class="avatar">DS</div>
      <p style="margin:0;">সংক্ষিপ্ত পরিচিতি।</p>
    </div>
    <div class="footer">ফুটার সেকশন</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bio-card {
        display: flow-root;
        background: #1e293b;
        border: 1px solid #4ade80;
        border-radius: 10px;
        padding: 12px;
      }
      .avatar {
        float: left;
        width: 72px;
        height: 72px;
        margin-right: 12px;
        border-radius: 8px;
        background: #16a34a;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
      .footer {
        clear: both;
        margin-top: 10px;
        padding: 8px;
        background: #065f46;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="bio-card">
      <div class="avatar">DS</div>
      <p style="margin:0;">সংক্ষিপ্ত পরিচিতি।</p>
    </div>
    <div class="footer">ফুটার সেকশন</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন CSS প্রোপার্টি ফ্লোটিং এলিমেন্টের পরের ব্লককে নিচের পরিষ্কার লাইন থেকে শুরু হতে বাধ্য করে?',
          questionEn: 'Which property forces an element to start cleanly below preceding left or right floats?',
          explanationBn: '`clear: both;` বাম ও ডান উভয় পাশের float প্রভাব কাটিয়ে নতুন লাইনে নামিয়ে আনে।',
          explanationEn: '`clear: both;` prevents an element from wrapping beside earlier floats on either edge.',
          options: [
            { textBn: 'clear: both;', textEn: 'clear: both;', isCorrect: true },
            { textBn: 'float: none;', textEn: 'float: none;', isCorrect: false },
            { textBn: 'overflow: visible;', textEn: 'overflow: visible;', isCorrect: false },
            { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সংবাদপত্র স্টাইলের আর্টিকেল বক্স বানাও যেখানে `.news-thumb` বামে ভাসবে (`float: left;`) ও লেখার সাথে `14px` গ্যাপ রাখবে, আর পুরো কন্টেইনার `display: flow-root;` দিয়ে সুরক্ষিত থাকবে।',
      briefEn:
        'Build an editorial news snippet where `.news-thumb` floats left with clean spacing while `.story-box` preserves its height using `display: flow-root;`.',
      tasksBn: [
        '`.story-box`-এ `display: flow-root;` দাও।',
        '`.news-thumb`-এ `float: left; margin: 0 14px 6px 0;` সেট করো।',
        '`.story-footer`-এ `clear: both;` যুক্ত করো।',
      ],
      tasksEn: [
        'Add `display: flow-root;` on `.story-box`.',
        'Float `.news-thumb` left with right/bottom margin.',
        'Keep `.story-footer` cleanly below with `clear: both;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .story-box {
        /* display: flow-root লেখো */
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 14px;
      }
      .news-thumb {
        /* float: left দাও */
        width: 80px;
        height: 80px;
        border-radius: 8px;
        background: #0284c7;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
      .story-footer {
        margin-top: 10px;
        font-size: 13px;
        color: #94a3b8;
      }
    </style>
  </head>
  <body>
    <article class="story-box">
      <div class="news-thumb">খবর</div>
      <p style="margin:0;line-height:1.55;">ফ্লোটের মাধ্যমে ছবির পাশে সুন্দরভাবে অনুচ্ছেদ সাজানো যায় এবং পরের ফুটার অংশটি পরিষ্কার নিচে থাকে।</p>
      <div class="story-footer">প্রকাশকাল: আজ সকাল ১০টা</div>
    </article>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .story-box {
        display: flow-root;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 14px;
      }
      .news-thumb {
        float: left;
        margin: 0 14px 6px 0;
        width: 80px;
        height: 80px;
        border-radius: 8px;
        background: #0284c7;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
      .story-footer {
        clear: both;
        margin-top: 10px;
        padding-top: 8px;
        border-top: 1px solid #334155;
        font-size: 13px;
        color: #94a3b8;
      }
    </style>
  </head>
  <body>
    <article class="story-box">
      <div class="news-thumb">খবর</div>
      <p style="margin:0;line-height:1.55;">ফ্লোটের মাধ্যমে ছবির পাশে সুন্দরভাবে অনুচ্ছেদ সাজানো যায় এবং পরের ফুটার অংশটি পরিষ্কার নিচে থাকে।</p>
      <div class="story-footer">প্রকাশকাল: আজ সকাল ১০টা</div>
    </article>
  </body>
</html>`,
      hintBn: '`.story-footer`-এ `padding-top: 8px;` দিলেও `clear: both;` থাকার কারণে সেটি ছবির গায়ে উঠবে না।',
      hintEn: 'Putting `clear: both;` on `.story-footer` prevents the divider border from running behind `.news-thumb`.',
    },
  },

  'inline-block': {
    shortTitleBn: 'ইনলাইন-ব্লক (Inline-block)',
    shortTitleEn: 'Inline-block',
    exercise: {
      promptBn:
        '`.stat-card` গুলো ওপর-নিচে বসে গেছে কারণ `div` বাই ডিফল্ট `block`! এগুলোতে `display: inline-block; vertical-align: top;` যোগ করে সুন্দরভাবে পাশাপাশি সাজাও।',
      promptEn:
        'The `.stat-card` boxes stack vertically because `<div>` defaults to `block`. Add `display: inline-block;` and `vertical-align: top;` so they align neatly side-by-side.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stat-card {
        /* display: inline-block ও vertical-align: top লেখো */
        width: 130px;
        padding: 12px;
        margin: 0 8px 8px 0;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        box-sizing: border-box;
      }
    </style>
  </head>
  <body>
    <div class="stat-card"><strong>২০+</strong><br>লেসন</div>
    <div class="stat-card"><strong>৯৮%</strong><br>সক্রিয় শিক্ষার্থী</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stat-card {
        display: inline-block;
        vertical-align: top;
        width: 130px;
        padding: 12px;
        margin: 0 8px 8px 0;
        background: #1e293b;
        border: 1px solid #4ade80;
        border-radius: 10px;
        box-sizing: border-box;
      }
    </style>
  </head>
  <body>
    <div class="stat-card"><strong>২০+</strong><br>লেসন</div>
    <div class="stat-card"><strong>৯৮%</strong><br>সক্রিয় শিক্ষার্থী</div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'পাশাপাশি বসা `inline-block` কার্ডে কম-বেশি লেখা থাকার পরও ওপরের দিক সমান রাখতে কোন প্রোপার্টি ব্যবহার হয়?',
          questionEn: 'Which declaration aligns uneven `inline-block` cards neatly along their top edges?',
          explanationBn: '`vertical-align: top;` দিলে সব `inline-block` বক্স তাদের ওপরের সীমানা বরাবর সমানভাবে বসে।',
          explanationEn: '`vertical-align: top;` replaces default baseline alignment so top borders line up evenly.',
          options: [
            { textBn: 'vertical-align: top;', textEn: 'vertical-align: top;', isCorrect: true },
            { textBn: 'align-self: stretch;', textEn: 'align-self: stretch;', isCorrect: false },
            { textBn: 'clear: left;', textEn: 'clear: left;', isCorrect: false },
            { textBn: 'float: top;', textEn: 'float: top;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রাইসিং তুলনার সারিতে ২টি ছোট প্যাকেজ কার্ড `display: inline-block; vertical-align: top; width: 46%;` দিয়ে পাশাপাশি তৈরি করো।',
      briefEn:
        'Lay out a two-column pricing comparison strip side-by-side using `display: inline-block;`, `vertical-align: top;`, and clean card borders.',
      tasksBn: [
        '`.tier`-এ `display: inline-block; vertical-align: top; width: 46%; box-sizing: border-box;` দাও।',
        'প্রতি কার্ডের ভেতর পর্যাপ্ত `padding` ও স্পষ্ট `border-radius` দাও।',
        'প্রিমিয়াম কার্ডে হাইলাইট সবুজ বর্ডার যোগ করো।',
      ],
      tasksEn: [
        'Set `display: inline-block; vertical-align: top; width: 46%; box-sizing: border-box;` on `.tier`.',
        'Add generous padding and rounded borders on both cards.',
        'Give the `.tier.pro` card a bright green border highlight.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tier {
        /* inline-block স্টাইল যোগ করো */
        padding: 12px;
        margin-right: 8px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .tier.pro {
        border-color: #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="tier">
      <h4 style="margin:0 0 6px;">ফ্রি প্ল্যান</h4>
      <p style="margin:0;font-size:13px;color:#cbd5e1;">সব বেসিক টিউটোরিয়াল।</p>
    </div>
    <div class="tier pro">
      <h4 style="margin:0 0 6px;color:#4ade80;">প্রো প্ল্যান</h4>
      <p style="margin:0;font-size:13px;color:#cbd5e1;">লাইভ চ্যালেঞ্জ ও প্রজেক্ট রিভিউ।</p>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .tier {
        display: inline-block;
        vertical-align: top;
        width: 46%;
        box-sizing: border-box;
        padding: 12px;
        margin-right: 8px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .tier.pro {
        border: 2px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="tier">
      <h4 style="margin:0 0 6px;">ফ্রি প্ল্যান</h4>
      <p style="margin:0;font-size:13px;color:#cbd5e1;">সব বেসিক টিউটোরিয়াল।</p>
    </div>
    <div class="tier pro">
      <h4 style="margin:0 0 6px;color:#4ade80;">প্রো প্ল্যান</h4>
      <p style="margin:0;font-size:13px;color:#cbd5e1;">লাইভ চ্যালেঞ্জ ও প্রজেক্ট রিভিউ।</p>
    </div>
  </body>
</html>`,
      hintBn: '`width: 46%;` রাখলে মাঝখানে থাকা ডিফল্ট HTML হোয়াইটস্পেস গ্যাপ সত্ত্বেও দুটি কার্ড পরের লাইনে ভেঙে যাবে না।',
      hintEn: 'Keeping `width: 46%;` leaves breathing room for the ~4px inline HTML whitespace gap so cards stay on one line.',
    },
  },

  align: {
    shortTitleBn: 'অ্যালাইনমেন্ট (Align)',
    shortTitleEn: 'Align',
    exercise: {
      promptBn:
        '`.panel` কার্ডটিকে পেজের মাঝখানে (`margin: 0 auto;`) আনো এবং `.center-stage` বক্সের ভেতরের ব্যাজটিকে Flexbox দিয়ে ওপর-নিচ ও ডান-বাম—দুই দিক থেকেই একদম মাঝখানে বসাও!',
      promptEn:
        'Center `.panel` horizontally with `margin: 0 auto;`, then center the badge inside `.center-stage` on both axes using Flexbox.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .panel {
        max-width: 260px;
        /* margin: 0 auto ও text-align: center দাও */
        padding: 12px;
        margin-bottom: 12px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        border-radius: 10px;
      }
      .center-stage {
        /* display: flex; justify-content: center; align-items: center; লেখো */
        height: 110px;
        background: #065f46;
        border-radius: 10px;
      }
    </style>
  </head>
  <body>
    <div class="panel">আনুভূমিক মাঝখান</div>
    <div class="center-stage"><span>দুই অক্ষেই সেন্টার!</span></div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .panel {
        max-width: 260px;
        margin: 0 auto 12px;
        text-align: center;
        padding: 12px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        border-radius: 10px;
      }
      .center-stage {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 110px;
        background: #065f46;
        border-radius: 10px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="panel">আনুভূমিক মাঝখান</div>
    <div class="center-stage"><span>দুই অক্ষেই সেন্টার!</span></div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন শর্ত পূরণ না হলে `div` এলিমেন্টে `margin: 0 auto;` কাজ করে না?',
          questionEn: 'Why does `margin: 0 auto;` sometimes have no visible effect on a `<div>`?',
          explanationBn: 'ব্লক এলিমেন্টে নির্দিষ্ট `width` বা `max-width` না থাকলে সেটি পুরো প্রস্থ দখল করে নেয়, ফলে `auto` মার্জিন ভাগ করার জায়গা থাকে না।',
          explanationEn: 'Without a constrained `width` or `max-width`, a block `<div>` spans 100% width with zero spare margin to split.',
          options: [
            { textBn: '`div`-এ নির্দিষ্ট `width` বা `max-width` না থাকলে', textEn: 'When the `<div>` lacks a constrained `width` or `max-width`', isCorrect: true },
            { textBn: '`background` রঙ দেওয়া না থাকলে', textEn: 'When `background` color is missing', isCorrect: false },
            { textBn: 'বক্সে `border-radius` থাকলে', textEn: 'When `border-radius` is applied', isCorrect: false },
            { textBn: 'লেখার রঙ সাদা হলে', textEn: 'When text color is white', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি খালি-অবস্থার (Empty State) হিরো বক্স তৈরি করো যেখানে ভেতরের আইকন, শিরোনাম ও বাটনগুলো ওপর-নিচ ও ডান-বাম দুই দিক থেকেই পুরোপুরি মাঝখানে থাকবে।',
      briefEn:
        'Design a centered Empty State card (`height: 180px`) with title, subtitle, and button dead-center on both axes.',
      tasksBn: [
        '`.empty-box`-এ `display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;` দাও।',
        '`.empty-box`-এ `max-width: 340px; margin: 0 auto; height: 180px;` সেট করো।',
      ],
      tasksEn: [
        'Center `.empty-box` horizontally with `max-width: 340px; margin: 0 auto;`.',
        'Use `display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;` inside `.empty-box`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .empty-box {
        /* সেন্টারিং প্রোপার্টি লেখো */
        height: 180px;
        padding: 16px;
        background: #1e293b;
        border: 1px dashed #475569;
        border-radius: 12px;
      }
      .btn {
        margin-top: 10px;
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="empty-box">
      <strong>কোনো নোট পাওয়া যায়নি</strong>
      <button class="btn" type="button">নতুন নোট যোগ করো</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .empty-box {
        max-width: 340px;
        margin: 0 auto;
        height: 180px;
        padding: 16px;
        background: #1e293b;
        border: 1px dashed #475569;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
      }
      .btn {
        margin-top: 10px;
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="empty-box">
      <strong>কোনো নোট পাওয়া যায়নি</strong>
      <button class="btn" type="button">নতুন নোট যোগ করো</button>
    </div>
  </body>
</html>`,
      hintBn: '`flex-direction: column;` দেওয়ার ফলে `justify-content: center` ভার্টিক্যাল এবং `align-items: center` হরাইজন্টাল অক্ষ নিয়ন্ত্রণ করে।',
      hintEn: 'With `flex-direction: column;`, `justify-content` centers vertically while `align-items` centers horizontally.',
    },
  },

  combinators: {
    shortTitleBn: 'কম্বিনেটর (Combinators)',
    shortTitleEn: 'Combinators',
    exercise: {
      promptBn:
        '`.post p` লেখায় ভেতরের `.quote`-এর লেখাও সবুজ হয়ে যাচ্ছে! সিলেক্টর বদলে `.post > p` লেখো যেন কেবল `.post`-এর সরাসরি প্যারাগ্রাফ সবুজ হয়, আর `h4 + p` দিয়ে শিরোনামের ঠিক পরের লাইনকে নীল করো।',
      promptEn:
        '`.post p` hits the nested `.quote` paragraph too! Tighten it to `.post > p` for direct children only, and highlight the first line after `h4` with `h4 + p`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .post { background: #1e293b; padding: 14px; border-radius: 10px; }
      .post p { color: #4ade80; } /* এখানে > বসাও */
      .quote { background: #0f172a; padding: 8px; border-radius: 6px; margin: 8px 0; }
      /* এখানে h4 + p নিয়ম লেখো */
    </style>
  </head>
  <body>
    <article class="post">
      <p>সরাসরি সন্তান (সবুজ হবে)।</p>
      <div class="quote"><p>ভেতরের কোট (সাদা থাকবে)।</p></div>
      <h4>শিরোনাম</h4>
      <p>h4-এর ঠিক পরের লাইন (আকাশী নীল হবে)।</p>
    </article>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .post { background: #1e293b; padding: 14px; border-radius: 10px; }
      .post > p { color: #4ade80; font-weight: bold; }
      .quote { background: #0f172a; padding: 8px; border-radius: 6px; margin: 8px 0; }
      h4 + p { color: #38bdf8; }
    </style>
  </head>
  <body>
    <article class="post">
      <p>সরাসরি সন্তান (সবুজ হবে)।</p>
      <div class="quote"><p>ভেতরের কোট (সাদা থাকবে)।</p></div>
      <h4>শিরোনাম</h4>
      <p>h4-এর ঠিক পরের লাইন (আকাশী নীল হবে)।</p>
    </article>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`h2 ~ p` কম্বিনেটর কোন এলিমেন্টগুলোকে সিলেক্ট করে?',
          questionEn: 'Which elements are matched by `h2 ~ p`?',
          explanationBn: '`~` হলো General Sibling কম্বিনেটর—এটি একই প্যারেন্টের ভেতর `h2`-এর পরে আসা সব `<p>` ভাইবোনকে সিলেক্ট করে।',
          explanationEn: 'The general sibling combinator (`~`) selects every `<p>` sibling following an `<h2>` within the same parent.',
          options: [
            { textBn: 'একই প্যারেন্টে `<h2>`-এর পরে থাকা সব `<p>` ভাইবোন', textEn: 'All `<p>` siblings appearing after `<h2>` under the same parent', isCorrect: true },
            { textBn: 'শুধু `<h2>`-এর ঠিক পরের প্রথম `<p>`', textEn: 'Only the very first `<p>` right after `<h2>`', isCorrect: false },
            { textBn: '`<h2>`-এর ভেতরে থাকা `<p>`', textEn: 'Any `<p>` nested inside `<h2>`', isCorrect: false },
            { textBn: '`<h2>`-এর আগে লেখা সব `<p>`', textEn: 'All `<p>` tags placed before `<h2>`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি নেস্টেড FAQ তালিকা বানাও যেখানে `.faq > li` দিয়ে কেবল মূল প্রশ্নগুলোতে বর্ডার থাকবে, আর `.faq input:checked + label` বা `h4 + p` দিয়ে উত্তর হাইলাইট থাকবে।',
      briefEn:
        'Style a multi-level list using `.top-nav > li` for direct links only and `h3 ~ p` to tint every sibling paragraph under a heading.',
      tasksBn: [
        '`.top-nav > li`-তে শুধু মূল আইটেমে সবুজ বাম বর্ডার ও প্যাডিং দাও (ভেতরের `.sub-nav li`-তে নয়)।',
        '`.notice-head + p`-এ হাইলাইট রঙ দাও।',
      ],
      tasksEn: [
        'Use `.top-nav > li` so only direct list items receive a left border highlight.',
        'Target only the first paragraph below `.notice-head` via `.notice-head + p`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ul { list-style: none; padding-left: 14px; }
      /* .top-nav > li এবং .notice-head + p লেখো */
    </style>
  </head>
  <body>
    <ul class="top-nav">
      <li>মূল অধ্যায় ১
        <ul class="sub-nav"><li>উপ-অধ্যায় ১.১</li></ul>
      </li>
      <li>মূল অধ্যায় ২</li>
    </ul>
    <h3 class="notice-head">গুরুত্বপূর্ণ ঘোষণা</h3>
    <p>প্রথম গুরুত্বপূর্ণ লাইন।</p>
    <p>সাধারণ দ্বিতীয় লাইন।</p>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ul { list-style: none; padding-left: 14px; }
      .top-nav > li {
        border-left: 3px solid #22c55e;
        padding: 6px 10px;
        margin-bottom: 6px;
        background: #1e293b;
        border-radius: 6px;
      }
      .sub-nav li {
        color: #94a3b8;
        font-size: 13px;
        margin-top: 4px;
      }
      .notice-head + p {
        color: #38bdf8;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <ul class="top-nav">
      <li>মূল অধ্যায় ১
        <ul class="sub-nav"><li>উপ-অধ্যায় ১.১</li></ul>
      </li>
      <li>মূল অধ্যায় ২</li>
    </ul>
    <h3 class="notice-head">গুরুত্বপূর্ণ ঘোষণা</h3>
    <p>প্রথম গুরুত্বপূর্ণ লাইন।</p>
    <p>সাধারণ দ্বিতীয় লাইন।</p>
  </body>
</html>`,
      hintBn: 'যদি `.top-nav li` (স্পেস দিয়ে) লেখো, তবে উপ-অধ্যায়ের গায়েও সবুজ বর্ডার বসে যাবে—ঠিক সেটাই `>` দিয়ে আটকাতে হবে।',
      hintEn: 'If you write `.top-nav li` with a space instead of `>`, `.sub-nav` items inherit the border too.',
    },
  },

  'pseudo-classes': {
    shortTitleBn: 'সিউডো-ক্লাস (Pseudo-classes)',
    shortTitleEn: 'Pseudo-classes',
    exercise: {
      promptBn:
        'নিচের ফর্ম ও বাটনে কোনো ইন্টারঅ্যাকশন ফিডব্যাক নেই! `.field:focus`-এ সবুজ বর্ডার, `.submit-btn:hover`-এ গাঢ় সবুজ রঙ এবং `.task-list li:nth-child(even)`-এ জেব্রা ব্যাকগ্রাউন্ড যোগ করো।',
      promptEn:
        'Add interactive feedback: highlight `.field:focus` with a green border, darken `.submit-btn:hover`, and stripe `.task-list li:nth-child(even)`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .field {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        border: 2px solid #334155;
        background: #1e293b;
        color: #f8fafc;
        border-radius: 8px;
        outline: none;
        margin-bottom: 10px;
      }
      /* .field:focus, .submit-btn:hover ও li:nth-child(even) যোগ করো */
      .submit-btn {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
        margin-bottom: 12px;
      }
      .task-list { list-style: none; padding: 0; margin: 0; }
      .task-list li { padding: 8px 10px; background: #1e293b; }
    </style>
  </head>
  <body>
    <input class="field" type="text" placeholder="তোমার নাম লেখো...">
    <button class="submit-btn" type="button">সাবমিট</button>
    <ul class="task-list">
      <li>টাস্ক ১</li>
      <li>টাস্ক ২</li>
      <li>টাস্ক ৩</li>
      <li>টাস্ক ৪</li>
    </ul>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .field {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        border: 2px solid #334155;
        background: #1e293b;
        color: #f8fafc;
        border-radius: 8px;
        outline: none;
        margin-bottom: 10px;
      }
      .field:focus {
        border-color: #22c55e;
      }
      .submit-btn {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
        margin-bottom: 12px;
      }
      .submit-btn:hover {
        background: #16a34a;
        color: #ffffff;
      }
      .task-list { list-style: none; padding: 0; margin: 0; border-radius: 8px; overflow: hidden; }
      .task-list li { padding: 8px 10px; background: #1e293b; }
      .task-list li:nth-child(even) { background: #172033; }
    </style>
  </head>
  <body>
    <input class="field" type="text" placeholder="তোমার নাম লেখো...">
    <button class="submit-btn" type="button">সাবমিট</button>
    <ul class="task-list">
      <li>টাস্ক ১</li>
      <li>টাস্ক ২</li>
      <li>টাস্ক ৩</li>
      <li>টাস্ক ৪</li>
    </ul>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন সিউডো-ক্লাস তালিকার শুধুমাত্র শেষ আইটেমটির নিচের বর্ডার বাদ দিতে সবচেয়ে সহজ সমাধান দেয়?',
          questionEn: 'Which pseudo-class makes removing the bottom border on the final item of a list effortless?',
          explanationBn: '`.list li:last-child { border-bottom: none; }` সরাসরি শেষ সন্তানের বর্ডার সরিয়ে দেয়।',
          explanationEn: '`:last-child` targets the very last sibling inside its parent so trailing dividers can be removed cleanly.',
          options: [
            { textBn: ':last-child', textEn: ':last-child', isCorrect: true },
            { textBn: ':first-child', textEn: ':first-child', isCorrect: false },
            { textBn: ':active', textEn: ':active', isCorrect: false },
            { textBn: ':focus', textEn: ':focus', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অ্যাক্সেসিবল একশন প্যানেল বানাও যেখানে সক্রিয় বাটনগুলোর (`button:not(:disabled):hover`) ওপর মাউস নিলে রঙ বদলাবে, কিন্তু `disabled` বাটন ম্লান থেকে কার্সর `not-allowed` দেখাবে।',
      briefEn:
        'Build a button toolbar where active buttons (`button:not(:disabled):hover`) highlight on hover, while disabled buttons stay dimmed with `cursor: not-allowed`.',
      tasksBn: [
        '`button:not(:disabled):hover`-এ সবুজ ব্যাকগ্রাউন্ড ও পয়েন্টার কার্সর দাও।',
        '`button:disabled`-এ `opacity: 0.45; cursor: not-allowed;` সেট করো।',
        '`:focus-visible`-এ স্পষ্ট আকাশী রঙের আউটলাইন দাও।',
      ],
      tasksEn: [
        'Style `button:not(:disabled):hover` with a vivid hover state.',
        'Dim `button:disabled` (`opacity: 0.45; cursor: not-allowed;`).',
        'Provide a clean `2px solid #38bdf8` outline on `:focus-visible`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .action-bar { display: flex; gap: 8px; }
      button {
        padding: 9px 14px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #f8fafc;
        font-weight: bold;
      }
      /* এখানে :not(:disabled):hover, :disabled ও :focus-visible যোগ করো */
    </style>
  </head>
  <body>
    <div class="action-bar">
      <button type="button">সেভ করো</button>
      <button type="button">শেয়ার করো</button>
      <button type="button" disabled>লকড</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .action-bar { display: flex; gap: 8px; }
      button {
        padding: 9px 14px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #f8fafc;
        font-weight: bold;
        cursor: pointer;
      }
      button:not(:disabled):hover {
        background: #16a34a;
        border-color: #22c55e;
      }
      button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      button:focus-visible {
        outline: 2px solid #38bdf8;
        outline-offset: 2px;
      }
    </style>
  </head>
  <body>
    <div class="action-bar">
      <button type="button">সেভ করো</button>
      <button type="button">শেয়ার করো</button>
      <button type="button" disabled>লকড</button>
    </div>
  </body>
</html>`,
      hintBn: '`button:not(:disabled):hover` ব্যবহার করলে ডিজেবল থাকা বাটনে মাউস নিলেও মিথ্যে হোভার রঙ দেখাবে না।',
      hintEn: 'Combining `:not(:disabled):hover` prevents disabled buttons from misleadingly lighting up on hover.',
    },
  },

  'pseudo-elements': {
    shortTitleBn: 'সিউডো-এলিমেন্ট (Pseudo-elements)',
    shortTitleEn: 'Pseudo-elements',
    exercise: {
      promptBn:
        '`.required-label::after`-এ `content: " *";` লিখতে ভুলে যাওয়ায় তারকা চিহ্ন দেখা যাচ্ছে না! আর `::selection`-এ সবুজ হাইলাইট রঙ যোগ করে লেখাটি মাউস দিয়ে ড্র্যাগ করে দেখো।',
      promptEn:
        'The star badge on `.required-label::after` is invisible because `content` is missing! Add `content: " *";` and style `::selection` with green highlight colors.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      /* এখানে ::selection যোগ করো */
      .required-label::after {
        /* content: " *"; যোগ করো */
        color: #f87171;
        font-weight: bold;
      }
      .intro::first-letter {
        font-size: 1.7rem;
        color: #38bdf8;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <label class="required-label">ইমেইল ঠিকানা</label>
    <p class="intro">এই লেখাটি মাউস দিয়ে সিলেক্ট করে দেখো!</p>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ::selection {
        background: #22c55e;
        color: #052e16;
      }
      .required-label::after {
        content: " *";
        color: #f87171;
        font-weight: bold;
      }
      .intro::first-letter {
        font-size: 1.7rem;
        color: #38bdf8;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <label class="required-label">ইমেইল ঠিকানা</label>
    <p class="intro">এই লেখাটি মাউস দিয়ে সিলেক্ট করে দেখো!</p>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.badge::before { width: 8px; height: 8px; background: #22c55e; }` লেখার পরও সবুজ ডট দেখা না যাওয়ার মূল কারণ কী?',
          questionEn: 'Why does `.badge::before { width: 8px; height: 8px; background: #22c55e; }` show nothing on screen?',
          explanationBn: 'সিউডো-এলিমেন্টে `content: "";` ও সাধারণত `display: inline-block;` না দিলে ব্রাউজার বক্সটি আঁকে না।',
          explanationEn: 'Without `content: "";` (and `inline-block` for width/height), CSS never generates the pseudo-element.',
          options: [
            { textBn: '`content: "";` ও `display: inline-block;` দেওয়া হয়নি', textEn: '`content: "";` (plus `display: inline-block;`) is missing', isCorrect: true },
            { textBn: 'ক্লাসের নামে ডাবল কোলন ব্যবহার হয়েছে বলে', textEn: 'Because double colons are invalid syntax', isCorrect: false },
            { textBn: 'হেক্স রঙ `#22c55e` সাপোর্ট করে না', textEn: 'Hex colors fail inside pseudo-elements', isCorrect: false },
            { textBn: '`z-index: 99;` বাদ পড়েছে বলে', textEn: 'Because `z-index: 99;` is missing', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি লাইভ স্ট্যাটাস ব্যাজ (`.live-badge`) বানাও যেখানে কোনো অতিরিক্ত HTML `<span>` না লিখেই `.live-badge::before` দিয়ে সামনে একটি `8px` সবুজ গোল ডট বসাবে।',
      briefEn:
        'Craft a `.live-badge` chip that draws an `8px` green status dot before its text using pure CSS `::before` and zero extra HTML tags.',
      tasksBn: [
        '`.live-badge::before`-এ `content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%;` দাও।',
        'ডট ও লেখার মাঝে `margin-right: 8px;` ফাঁকা রাখো।',
      ],
      tasksEn: [
        'Add `content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%;` on `.live-badge::before`.',
        'Separate the dot from the label with `margin-right: 8px;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .live-badge {
        display: inline-flex;
        align-items: center;
        padding: 6px 12px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 999px;
        font-weight: bold;
      }
      /* এখানে .live-badge::before যোগ করো */
    </style>
  </head>
  <body>
    <span class="live-badge">সার্ভার সচল আছে</span>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .live-badge {
        display: inline-flex;
        align-items: center;
        padding: 6px 12px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 999px;
        font-weight: bold;
      }
      .live-badge::before {
        content: "";
        display: inline-block;
        width: 8px;
        height: 8px;
        margin-right: 8px;
        border-radius: 50%;
        background: #22c55e;
      }
    </style>
  </head>
  <body>
    <span class="live-badge">সার্ভার সচল আছে</span>
  </body>
</html>`,
      hintBn: '`.live-badge`-এ `display: inline-flex; align-items: center;` থাকায় ডটটি আপনা-আপনি লেখার ঠিক মাঝখানে থাকবে।',
      hintEn: 'Because `.live-badge` uses `inline-flex; align-items: center;`, your `::before` dot centers vertically automatically.',
    },
  },

  opacity: {
    shortTitleBn: 'অপাসিটি (Opacity)',
    shortTitleEn: 'Opacity',
    exercise: {
      promptBn:
        '`.glass-card`-এ `opacity: 0.45;` ব্যবহার করার কারণে ভেতরের শিরোনাম লেখাও ঝাপসা হয়ে গেছে! `opacity: 0.45;` বাদ দিয়ে ব্যাকগ্রাউন্ডে `background: rgba(15, 23, 42, 0.55);` দাও যেন লেখা ১০০% পরিষ্কার দেখায়।',
      promptEn:
        '`.glass-card` uses `opacity: 0.45;`, which makes the white heading unreadable. Remove `opacity` and switch to `background: rgba(15, 23, 42, 0.55);` so text stays 100% sharp.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .hero {
        padding: 18px;
        border-radius: 12px;
        background: linear-gradient(135deg, #16a34a, #0284c7);
      }
      .glass-card {
        padding: 14px;
        border-radius: 10px;
        background: #0f172a;
        opacity: 0.45; /* এটি বদলে rgba ব্যাকগ্রাউন্ড দাও */
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <div class="glass-card">
        <strong>গ্লাস ওভারলে কার্ড</strong>
        <p style="margin:6px 0 0;">আমার লেখা যেন একদম স্পষ্ট থাকে!</p>
      </div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .hero {
        padding: 18px;
        border-radius: 12px;
        background: linear-gradient(135deg, #16a34a, #0284c7);
      }
      .glass-card {
        padding: 14px;
        border-radius: 10px;
        background: rgba(15, 23, 42, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
    </style>
  </head>
  <body>
    <div class="hero">
      <div class="glass-card">
        <strong>গ্লাস ওভারলে কার্ড</strong>
        <p style="margin:6px 0 0;">আমার লেখা যেন একদম স্পষ্ট থাকে!</p>
      </div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন CSS মান পুরো কার্ড ও তার ভেতরের ছবি-লেখা সবকিছুকে সমানভাবে ৫০% স্বচ্ছ করে দেয়?',
          questionEn: 'Which declaration fades an entire card along with all of its inner text and images to 50% transparency?',
          explanationBn: '`opacity: 0.5;` পুরো এলিমেন্ট এবং তার ভেতরের সব চাইল্ডকে একত্রে ৫০% স্বচ্ছ করে তোলে।',
          explanationEn: '`opacity: 0.5;` scales the transparency of the whole element tree together.',
          options: [
            { textBn: 'opacity: 0.5;', textEn: 'opacity: 0.5;', isCorrect: true },
            { textBn: 'background: rgba(0, 0, 0, 0.5);', textEn: 'background: rgba(0, 0, 0, 0.5);', isCorrect: false },
            { textBn: 'border-opacity: 0.5;', textEn: 'border-opacity: 0.5;', isCorrect: false },
            { textBn: 'visibility: 50%;', textEn: 'visibility: 50%;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি পিকচার-কার্ড গ্যালারি তৈরি করো যেখানে সাধারণ অবস্থায় কার্ডগুলো `opacity: 0.65;` থাকবে, কিন্তু মাউস নিলে (`:hover`) মসৃণভাবে `opacity: 1;` হয়ে জ্বলে উঠবে।',
      briefEn:
        'Style a compact gallery row where inactive tiles start at `opacity: 0.65;` and smoothly brighten to `opacity: 1;` on hover.',
      tasksBn: [
        '`.tile`-এ `opacity: 0.65; transition: opacity 0.2s;` দাও।',
        '`.tile:hover`-এ `opacity: 1;` সেট করো।',
      ],
      tasksEn: [
        'Give `.tile` `opacity: 0.65;` and a smooth `transition: opacity 0.2s;`.',
        'Restore `opacity: 1;` on `.tile:hover`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; gap: 10px; }
      .tile {
        flex: 1;
        padding: 16px 10px;
        text-align: center;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        cursor: pointer;
        /* এখানে opacity ও :hover লেখো */
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="tile">কার্ড ১</div>
      <div class="tile">কার্ড ২</div>
      <div class="tile">কার্ড ৩</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; gap: 10px; }
      .tile {
        flex: 1;
        padding: 16px 10px;
        text-align: center;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        cursor: pointer;
        opacity: 0.65;
        transition: opacity 0.2s, border-color 0.2s;
      }
      .tile:hover {
        opacity: 1;
        border-color: #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="tile">কার্ড ১</div>
      <div class="tile">কার্ড ২</div>
      <div class="tile">কার্ড ৩</div>
    </div>
  </body>
</html>`,
      hintBn: '`.tile:hover`-এ সাথে সাথে `border-color: #22c55e;` দিলে হোভার ফিডব্যাক আরও স্পষ্ট হবে।',
      hintEn: 'Adding `border-color: #22c55e;` alongside `opacity: 1` on `:hover` gives extra crisp feedback.',
    },
  },

  navbar: {
    shortTitleBn: 'ন্যাভবার (Navigation Bar)',
    shortTitleEn: 'Navigation Bar',
    exercise: {
      promptBn:
        'নিচের `<ul class="menu">` এখনো বুলেটসহ খাড়া তালিকার মতো দেখাচ্ছে! `list-style: none; display: flex; gap: 6px;` যোগ করে একে এক সারির ন্যাভবারে সাজাও এবং `a`-তে `display: block; padding: 8px 12px;` দাও।',
      promptEn:
        'Turn `<ul class="menu">` from a vertical bulleted list into a sleek horizontal navbar with `list-style: none; display: flex;` and clickable block `<a>` pills.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .menu {
        /* list-style: none; margin: 0; padding: 8px; display: flex; gap: 6px; দাও */
        background: #1e293b;
        border-radius: 10px;
      }
      .menu a {
        color: #e2e8f0;
        text-decoration: none;
        /* display: block ও padding দাও */
      }
      .menu a.active { background: #16a34a; border-radius: 6px; font-weight: bold; }
    </style>
  </head>
  <body>
    <nav>
      <ul class="menu">
        <li><a class="active" href="#home">হোম</a></li>
        <li><a href="#lessons">পাঠ</a></li>
        <li><a href="#about">পরিচিতি</a></li>
      </ul>
    </nav>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .menu {
        list-style: none;
        margin: 0;
        padding: 8px;
        display: flex;
        gap: 6px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .menu a {
        display: block;
        padding: 8px 14px;
        color: #e2e8f0;
        text-decoration: none;
        border-radius: 6px;
      }
      .menu a:hover { background: #334155; }
      .menu a.active { background: #16a34a; color: #ffffff; font-weight: bold; }
    </style>
  </head>
  <body>
    <nav>
      <ul class="menu">
        <li><a class="active" href="#home">হোম</a></li>
        <li><a href="#lessons">পাঠ</a></li>
        <li><a href="#about">পরিচিতি</a></li>
      </ul>
    </nav>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ন্যাভবারে `<ul>` ব্যবহার করেও বুলেট ডট লুকানোর স্ট্যান্ডার্ড প্রোপার্টি কোনটি?',
          questionEn: 'Which CSS declaration removes default round bullets from a navigation `<ul>`?',
          explanationBn: '`list-style: none;` (বা `list-style-type: none;`) দিলে তালিকার বুলেট চিহ্ন গায়েব হয়ে যায়।',
          explanationEn: '`list-style: none;` removes default list markers cleanly while keeping semantic `<ul>` structure intact.',
          options: [
            { textBn: 'list-style: none;', textEn: 'list-style: none;', isCorrect: true },
            { textBn: 'text-decoration: none;', textEn: 'text-decoration: none;', isCorrect: false },
            { textBn: 'bullet: hidden;', textEn: 'bullet: hidden;', isCorrect: false },
            { textBn: 'marker: 0;', textEn: 'marker: 0;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ভার্টিক্যাল ড্যাশবোর্ড সাইডবার মেনু তৈরি করো যেখানে প্রস্থ `200px`, সক্রিয় আইটেমে বাম দিকে উজ্জ্বল সবুজ বর্ডার (`border-left: 3px solid #22c55e;`) ও হালকা ব্যাকগ্রাউন্ড থাকবে।',
      briefEn:
        'Design a `200px` vertical sidebar navigation list where links fill the full row width and `.active` shows a crisp left green accent border.',
      tasksBn: [
        '`.sidebar ul`-এ `list-style: none; padding: 0; margin: 0;` দাও।',
        '`.sidebar a`-তে `display: block; padding: 10px 14px;` দিয়ে পুরো সারি ক্লিকেবল করো।',
        '`.sidebar a.active`-এ সবুজ ব্যাকগ্রাউন্ড টিন্ট ও বাম বর্ডার যোগ করো।',
      ],
      tasksEn: [
        'Reset `.sidebar ul` bullets and spacing.',
        'Set `display: block; padding: 10px 14px;` on `.sidebar a`.',
        'Highlight `.sidebar a.active` with a left green accent bar.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .sidebar {
        width: 200px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 8px;
      }
      /* এখানে ul ও a স্টাইল লেখো */
    </style>
  </head>
  <body>
    <aside class="sidebar">
      <ul>
        <li><a class="active" href="#dash">ড্যাশবোর্ড</a></li>
        <li><a href="#courses">আমার কোর্স</a></li>
        <li><a href="#settings">সেটিংস</a></li>
      </ul>
    </aside>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .sidebar {
        width: 200px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 8px;
      }
      .sidebar ul { list-style: none; margin: 0; padding: 0; }
      .sidebar a {
        display: block;
        padding: 10px 14px;
        margin-bottom: 4px;
        color: #cbd5e1;
        text-decoration: none;
        border-radius: 6px;
        border-left: 3px solid transparent;
      }
      .sidebar a:hover { background: #273549; color: #ffffff; }
      .sidebar a.active {
        background: rgba(34, 197, 94, 0.16);
        border-left-color: #22c55e;
        color: #4ade80;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <aside class="sidebar">
      <ul>
        <li><a class="active" href="#dash">ড্যাশবোর্ড</a></li>
        <li><a href="#courses">আমার কোর্স</a></li>
        <li><a href="#settings">সেটিংস</a></li>
      </ul>
    </aside>
  </body>
</html>`,
      hintBn: 'সব `<a>` লিংকে আগে `border-left: 3px solid transparent;` রাখলে সক্রিয় হওয়ার সময় লেখা ডানে লাফ দিয়ে সরবে না।',
      hintEn: 'Putting `border-left: 3px solid transparent;` on every link stops active items from shifting text slightly right.',
    },
  },

  dropdowns: {
    shortTitleBn: 'ড্রপডাউন (Dropdowns)',
    shortTitleEn: 'Dropdowns',
    exercise: {
      promptBn:
        'নিচের `.dd-panel` এখন সবসময় খোলা পড়ে আছে এবং পেজের জায়গা দখল করে নিচ্ছে! `.dd`-তে `position: relative;`, `.dd-panel`-এ `display: none; position: absolute; z-index: 20;` এবং `.dd:hover .dd-panel { display: block; }` যোগ করো।',
      promptEn:
        'Currently `.dd-panel` stays visible in flow and pushes text down. Set `.dd` to `position: relative;`, `.dd-panel` to `display: none; position: absolute; z-index: 20;`, and reveal it on `.dd:hover .dd-panel`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; min-height: 150px; }
      .dd {
        /* position: relative; display: inline-block; */
      }
      .dd-btn {
        padding: 8px 14px;
        border: none;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
      }
      .dd-panel {
        /* display: none; position: absolute; z-index: 20; */
        min-width: 150px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
      }
      .dd-panel a { display: block; padding: 8px 12px; color: #e2e8f0; text-decoration: none; }
    </style>
  </head>
  <body>
    <div class="dd">
      <button class="dd-btn" type="button">অ্যাকাউন্ট ▾</button>
      <div class="dd-panel">
        <a href="#profile">প্রোফাইল</a>
        <a href="#logout">লগআউট</a>
      </div>
    </div>
    <p style="color:#94a3b8;">আমি ড্রপডাউনের নিচের লেখা।</p>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; min-height: 150px; }
      .dd {
        position: relative;
        display: inline-block;
      }
      .dd-btn {
        padding: 8px 14px;
        border: none;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        cursor: pointer;
      }
      .dd-panel {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        z-index: 20;
        min-width: 150px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
        overflow: hidden;
      }
      .dd-panel a { display: block; padding: 8px 12px; color: #e2e8f0; text-decoration: none; }
      .dd-panel a:hover { background: #334155; color: #4ade80; }
      .dd:hover .dd-panel { display: block; }
    </style>
  </head>
  <body>
    <div class="dd">
      <button class="dd-btn" type="button">অ্যাকাউন্ট ▾</button>
      <div class="dd-panel">
        <a href="#profile">প্রোফাইল</a>
        <a href="#logout">লগআউট</a>
      </div>
    </div>
    <p style="color:#94a3b8;">আমি ড্রপডাউনের নিচের লেখা।</p>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কীবোর্ডের `Tab` দিয়েও হোভার ড্রপডাউন মেনু খোলা রাখতে `.dd:hover`-এর সাথে কোন সিউডো-ক্লাসটি যোগ করা ভালো?',
          questionEn: 'Which pseudo-class pairs well with `.dd:hover` so keyboard `Tab` users can also open the dropdown?',
          explanationBn: '`.dd:focus-within .dd-panel` থাকলে বাটন বা ভেতরের যেকোনো লিংকে ফোকাস থাকা অবস্থাতেও ড্রপডাউন খোলা থাকে।',
          explanationEn: '`.dd:focus-within` matches whenever the trigger button or any nested link holds keyboard focus.',
          options: [
            { textBn: '.dd:focus-within .dd-panel', textEn: '.dd:focus-within .dd-panel', isCorrect: true },
            { textBn: '.dd::before .dd-panel', textEn: '.dd::before .dd-panel', isCorrect: false },
            { textBn: '.dd:visited .dd-panel', textEn: '.dd:visited .dd-panel', isCorrect: false },
            { textBn: '.dd:empty .dd-panel', textEn: '.dd:empty .dd-panel', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ডান-পাশে অ্যালাইন করা প্রোফাইল ড্রপডাউন মেনু (`.profile-dd`) বানাও যাতে ডান প্রান্তের কাছে থাকা সত্ত্বেও মেনু (`right: 0;`) স্ক্রিনের বাইরে না চলে যায়।',
      briefEn:
        'Build a right-aligned user menu dropdown (`right: 0;`) anchored cleanly inside a flex navbar header without overflowing the right screen edge.',
      tasksBn: [
        '`.profile-dd`-এ `position: relative;` এবং মেনুতে `right: 0; top: 100%; z-index: 30;` দাও।',
        '`:hover` ও `:focus-within` উভয় অবস্থাতেই মেনু খুলবে।',
        'মেনু ও বাটনের মাঝে `padding-top: 6px;` সেতু তৈরি করো।',
      ],
      tasksEn: [
        'Anchor `.profile-menu` with `position: absolute; top: 100%; right: 0; z-index: 30;`.',
        'Trigger visibility on both `:hover` and `:focus-within`.',
        'Use a `padding-top: 6px;` wrapper gap so hovering never breaks.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; min-height: 160px; }
      .topbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1e293b;
        padding: 8px 12px;
        border-radius: 10px;
      }
      /* .profile-dd ও .profile-menu স্টাইল লেখো */
    </style>
  </head>
  <body>
    <header class="topbar">
      <strong>DevSchool</strong>
      <div class="profile-dd">
        <button type="button" style="padding:6px 12px;border-radius:6px;border:none;background:#16a34a;color:#fff;font-weight:bold;">আমার মেনু ▾</button>
        <div class="profile-menu">
          <div class="menu-box">
            <a href="#p">প্রোফাইল</a>
            <a href="#s">সেটিংস</a>
          </div>
        </div>
      </div>
    </header>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; min-height: 160px; }
      .topbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1e293b;
        border: 1px solid #334155;
        padding: 8px 12px;
        border-radius: 10px;
      }
      .profile-dd { position: relative; }
      .profile-menu {
        display: none;
        position: absolute;
        top: 100%;
        right: 0;
        z-index: 30;
        min-width: 140px;
        padding-top: 6px;
      }
      .menu-box {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
        overflow: hidden;
      }
      .menu-box a { display: block; padding: 8px 12px; color: #e2e8f0; text-decoration: none; font-size: 14px; }
      .menu-box a:hover { background: #334155; color: #4ade80; }
      .profile-dd:hover .profile-menu,
      .profile-dd:focus-within .profile-menu { display: block; }
    </style>
  </head>
  <body>
    <header class="topbar">
      <strong>DevSchool</strong>
      <div class="profile-dd">
        <button type="button" style="padding:6px 12px;border-radius:6px;border:none;background:#16a34a;color:#fff;font-weight:bold;cursor:pointer;">আমার মেনু ▾</button>
        <div class="profile-menu">
          <div class="menu-box">
            <a href="#p">প্রোফাইল</a>
            <a href="#s">সেটিংস</a>
          </div>
        </div>
      </div>
    </header>
  </body>
</html>`,
      hintBn: '`.profile-menu`-তে `left: 0;` এর বদলে `right: 0;` দিলেই মেনু ডান প্রান্ত ধরে বাম দিকে খুলবে, ফলে ডানদিকের কোণা থেকে বেরিয়ে যাবে না।',
      hintEn: 'Replacing `left: 0;` with `right: 0;` anchors the menu along the button’s right border so it never overflows the screen.',
    },
  },

  forms: {
    shortTitleBn: 'ফর্ম স্টাইলিং (Forms)',
    shortTitleEn: 'Forms',
    exercise: {
      promptBn:
        'নিচের `.input-box` টি `width: 100%;` থাকার পরও কার্ডের ডান পাশে বেরিয়ে গেছে! `box-sizing: border-box;` যোগ করে ঠিক করো এবং `:focus`-এ সবুজ বর্ডার ও চেকবক্সে `accent-color: #22c55e;` দাও।',
      promptEn:
        'Fix `.input-box` poking past the right border of `.card` by adding `box-sizing: border-box;`, style `:focus`, and add `accent-color: #22c55e;` to the checkbox.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card {
        max-width: 280px;
        padding: 14px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .input-box {
        width: 100%;
        /* এখানে box-sizing: border-box দাও */
        padding: 9px 12px;
        margin-bottom: 10px;
        border: 2px solid #475569;
        background: #0f172a;
        color: #f8fafc;
        border-radius: 8px;
        outline: none;
      }
      /* .input-box:focus ও checkbox accent-color যোগ করো */
    </style>
  </head>
  <body>
    <form class="card" onsubmit="return false;">
      <input class="input-box" type="email" placeholder="তোমার ইমেইল...">
      <label style="font-size:14px;"><input type="checkbox" checked> আপডেট পাঠাও</label>
    </form>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card {
        max-width: 280px;
        padding: 14px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .input-box {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        margin-bottom: 10px;
        border: 2px solid #475569;
        background: #0f172a;
        color: #f8fafc;
        border-radius: 8px;
        outline: none;
      }
      .input-box:focus {
        border-color: #22c55e;
      }
      input[type="checkbox"] {
        accent-color: #22c55e;
      }
    </style>
  </head>
  <body>
    <form class="card" onsubmit="return false;">
      <input class="input-box" type="email" placeholder="তোমার ইমেইল...">
      <label style="font-size:14px;"><input type="checkbox" checked> আপডেট পাঠাও</label>
    </form>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`<textarea>`-কে শুধু ওপর-নিচে বড় করা যাবে কিন্তু ডানে-বামে টেনে ফর্মের প্রস্থ ভাঙা যাবে না—কোন প্রোপার্টি দেয়?',
          questionEn: 'Which CSS declaration lets users stretch a `<textarea>` taller without pulling it wider horizontally?',
          explanationBn: '`resize: vertical;` দিলে ব্যবহারকারী কেবল উচ্চতা বাড়াতে পারেন, ফলে ফর্ম কার্ডের পাশের মাপ নিরাপদ থাকে।',
          explanationEn: '`resize: vertical;` locks width while permitting vertical resizing.',
          options: [
            { textBn: 'resize: vertical;', textEn: 'resize: vertical;', isCorrect: true },
            { textBn: 'overflow-x: hidden;', textEn: 'overflow-x: hidden;', isCorrect: false },
            { textBn: 'white-space: nowrap;', textEn: 'white-space: nowrap;', isCorrect: false },
            { textBn: 'flex-direction: column;', textEn: 'flex-direction: column;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সাইন-আপ কার্ড বানাও যেখানে `<select>`, `<input>` এবং `<textarea>` সবগুলো সমান প্রস্থে (`box-sizing: border-box`), `:focus`-এ উজ্জ্বল বর্ডার ও একটি কাস্টম সবুজ সাবমিট বাটন থাকবে।',
      briefEn:
        'Style a complete sign-up card where `<input>`, `<select>`, and `<textarea>` align flush at `100%` width (`box-sizing: border-box`) with crisp `:focus` rings and `resize: vertical`.',
      tasksBn: [
        '`input, select, textarea`-তে `width: 100%; box-sizing: border-box; padding: 9px 12px;` দাও।',
        '`:focus`-এ সবুজ বর্ডার (`#22c55e`) ও `textarea`-তে `resize: vertical;` যোগ করো।',
        'সাবমিট বাটনে `:hover` রঙ পরিবর্তন রাখো।',
      ],
      tasksEn: [
        'Style `input, select, textarea` with `width: 100%; box-sizing: border-box; padding: 9px 12px;`.',
        'Add `:focus { border-color: #22c55e; }` and `textarea { resize: vertical; }`.',
        'Give the full-width submit button a clean `:hover` state.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .signup {
        max-width: 320px;
        margin: 0 auto;
        padding: 16px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
      }
      /* input, select, textarea ও button স্টাইল লেখো */
    </style>
  </head>
  <body>
    <form class="signup" onsubmit="return false;">
      <input type="text" placeholder="পূর্ণ নাম">
      <select>
        <option>CSS ট্র্যাক</option>
        <option>HTML5 ট্র্যাক</option>
      </select>
      <textarea placeholder="সংক্ষিপ্ত লক্ষ্য লেখো..."></textarea>
      <button type="submit">নিবন্ধন করো</button>
    </form>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .signup {
        max-width: 320px;
        margin: 0 auto;
        padding: 16px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
      }
      input, select, textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        margin-bottom: 10px;
        border-radius: 8px;
        border: 2px solid #334155;
        background: #0f172a;
        color: #f8fafc;
        outline: none;
      }
      input:focus, select:focus, textarea:focus {
        border-color: #22c55e;
      }
      textarea { resize: vertical; min-height: 64px; }
      button {
        width: 100%;
        padding: 10px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
      }
      button:hover { background: #16a34a; color: #ffffff; }
    </style>
  </head>
  <body>
    <form class="signup" onsubmit="return false;">
      <input type="text" placeholder="পূর্ণ নাম">
      <select>
        <option>CSS ট্র্যাক</option>
        <option>HTML5 ট্র্যাক</option>
      </select>
      <textarea placeholder="সংক্ষিপ্ত লক্ষ্য লেখো..."></textarea>
      <button type="submit">নিবন্ধন করো</button>
    </form>
  </body>
</html>`,
      hintBn: '`input, select, textarea` একসাথে গ্রুপ সিলেক্টরে লিখলে তিনটি ফিল্ডই হুবহু একই মাপ ও প্যাডিং পাবে।',
      hintEn: 'Grouping `input, select, textarea` guarantees identical padding, height feel, and flush alignment.',
    },
  },

  units: {
    shortTitleBn: 'ইউনিট (Units)',
    shortTitleEn: 'Units',
    exercise: {
      promptBn:
        'নেস্টেড `.level-2` বক্সে `font-size: 1.5em;` ব্যবহার করায় লেখা অপ্রত্যাশিতভাবে বিশাল হয়ে গেছে! `.level-2`-তে `em` বদলে `1.25rem;` দাও এবং `.progress-bar`-এর প্রস্থ `65%` সেট করো।',
      promptEn:
        'Nested `.level-2` scales too large because of `1.5em` compounding! Switch `.level-2` to `1.25rem;` and set `.progress-bar` width to `65%`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      html { font-size: 16px; }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .level-1 { font-size: 1.5em; background: #1e293b; padding: 12px; border-radius: 10px; }
      .level-2 {
        font-size: 1.5em; /* এখানে 1.25rem ব্যবহার করো */
        color: #4ade80;
        margin-top: 6px;
      }
      .track { width: 100%; height: 10px; background: #334155; border-radius: 99px; margin-top: 10px; }
      .progress-bar { /* width: 65%; দাও */ height: 100%; background: #22c55e; border-radius: 99px; }
    </style>
  </head>
  <body>
    <div class="level-1">
      ধাপ ১ (24px)
      <div class="level-2">ধাপ ২ (অতিরিক্ত বড় হওয়া আটকাও)</div>
    </div>
    <div class="track"><div class="progress-bar"></div></div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      html { font-size: 16px; }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .level-1 { font-size: 1.5em; background: #1e293b; padding: 12px; border-radius: 10px; }
      .level-2 {
        font-size: 1.25rem;
        color: #4ade80;
        margin-top: 6px;
      }
      .track { width: 100%; height: 10px; background: #334155; border-radius: 99px; margin-top: 10px; }
      .progress-bar { width: 65%; height: 100%; background: #22c55e; border-radius: 99px; }
    </style>
  </head>
  <body>
    <div class="level-1">
      ধাপ ১ (24px)
      <div class="level-2">ধাপ ২ (এখন ঠিক 20px!)</div>
    </div>
    <div class="track"><div class="progress-bar"></div></div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাটনের ফন্ট সাইজ বড় করলে তার ভেতরের চারপাশের প্যাডিংও যেন আনুপাতিক হারে বড় হয়—প্যাডিংয়ে কোন ইউনিট সেরা?',
          questionEn: 'Which unit scales button padding proportionally whenever you change that button’s own `font-size`?',
          explanationBn: 'কোনো এলিমেন্টের `padding`-এ `em` (যেমন `0.6em 1.2em`) দিলে তা ঐ এলিমেন্টের নিজস্ব `font-size` অনুপাতে স্কেল হয়।',
          explanationEn: 'Using `em` for `padding` ties spacing directly to the button’s local `font-size`.',
          options: [
            { textBn: 'em', textEn: 'em', isCorrect: true },
            { textBn: 'px', textEn: 'px', isCorrect: false },
            { textBn: 'vw', textEn: 'vw', isCorrect: false },
            { textBn: 'cm', textEn: 'cm', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি স্কেলেবল বাটন সেট তৈরি করো যেখানে স্মল, রেগুলার ও লার্জ ৩টি বাটনের প্রতিটিতে `padding: 0.6em 1.2em;` থাকবে এবং শুধুমাত্র `font-size` (`0.875rem`, `1rem`, `1.25rem`) বদলালেই বাটনের আকার সুন্দরভাবে বড় হবে।',
      briefEn:
        'Create three responsive button sizes sharing `padding: 0.6em 1.2em;` that scale naturally by adjusting only `font-size` in `rem`.',
      tasksBn: [
        '`.btn`-এ `padding: 0.6em 1.2em;` এবং `border-radius: 0.5em;` দাও।',
        '`.sm`, `.md`, `.lg` ক্লাসে যথাক্রমে `0.85rem`, `1rem`, `1.25rem` সেট করো।',
      ],
      tasksEn: [
        'Give `.btn` relative `padding: 0.6em 1.2em;` and `border-radius: 0.5em;`.',
        'Vary `.sm`, `.md`, `.lg` using `rem` font sizes (`0.85rem`, `1rem`, `1.25rem`).',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .btn {
        /* padding: 0.6em 1.2em; ও border-radius: 0.5em; দাও */
        border: none;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        margin-right: 8px;
      }
      /* .sm, .md, .lg ফন্ট সাইজ লেখো */
    </style>
  </head>
  <body>
    <button class="btn sm" type="button">Small</button>
    <button class="btn md" type="button">Medium</button>
    <button class="btn lg" type="button">Large</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .btn {
        padding: 0.6em 1.2em;
        border-radius: 0.5em;
        border: none;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        margin-right: 8px;
        cursor: pointer;
      }
      .sm { font-size: 0.85rem; }
      .md { font-size: 1rem; }
      .lg { font-size: 1.25rem; }
    </style>
  </head>
  <body>
    <button class="btn sm" type="button">Small</button>
    <button class="btn md" type="button">Medium</button>
    <button class="btn lg" type="button">Large</button>
  </body>
</html>`,
      hintBn: '`em` প্যাডিং নিজস্ব ফন্ট-সাইজের অনুপাতে কাজ করে বলে প্রতিটি সাইজের জন্য আলাদা প্যাডিং লিখতে হয় না।',
      hintEn: 'Because `em` padding scales off each button’s `font-size`, one padding rule handles all three sizes.',
    },
  },

  specificity: {
    shortTitleBn: 'স্পেসিফিসিটি (Specificity)',
    shortTitleEn: 'Specificity',
    exercise: {
      promptBn:
        'নিচের `.save-btn` বাটনটি সবুজ করার চেষ্টা করা হলেও ওপরে থাকা `#action-panel .btn` (স্কোর ১১০) সেটিকে নীল করে রাখছে! `!important` ব্যবহার না করে নিচে `#action-panel .btn.save-btn` লিখে বাটনটিকে সবুজ করো।',
      promptEn:
        'The `#action-panel .btn` rule (score 110) keeps overriding `.save-btn` (score 10). Without using `!important`, write `#action-panel .btn.save-btn` to turn it green cleanly.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      #action-panel .btn {
        background: #0284c7;
        color: #ffffff;
        padding: 10px 16px;
        border: none;
        border-radius: 8px;
        font-weight: bold;
      }
      .save-btn {
        /* #action-panel .btn.save-btn লিখে সবুজ করো */
        background: #16a34a;
      }
    </style>
  </head>
  <body>
    <div id="action-panel">
      <button class="btn save-btn" type="button">সেভ করো</button>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      #action-panel .btn {
        background: #0284c7;
        color: #ffffff;
        padding: 10px 16px;
        border: none;
        border-radius: 8px;
        font-weight: bold;
      }
      #action-panel .btn.save-btn {
        background: #16a34a;
      }
    </style>
  </head>
  <body>
    <div id="action-panel">
      <button class="btn save-btn" type="button">সেভ করো</button>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনলাইন স্টাইল `style="color: red;"` ও `#title { color: green; }` দুটোই থাকলে সাধারণভাবে কোন রঙ দেখাবে?',
          questionEn: 'If `<h2 id="title" style="color: red;">` also matches `#title { color: green; }`, which color renders?',
          explanationBn: '`!important` ছাড়া Inline style-এর স্পেসিফিসিটি (1000) ID সিলেক্টরের (100) চেয়েও শক্তিশালী, তাই লাল রঙ দেখাবে।',
          explanationEn: 'Without `!important`, inline `style` attributes carry higher specificity than ID selectors, so red wins.',
          options: [
            { textBn: 'লাল (`red`)', textEn: 'Red', isCorrect: true },
            { textBn: 'সবুজ (`green`)', textEn: 'Green', isCorrect: false },
            { textBn: 'ব্রাউজারের ডিফল্ট কালো', textEn: 'Default black', isCorrect: false },
            { textBn: 'দুটো মিলে বাদামী রঙ', textEn: 'A blended brown hue', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি পরিষ্কার ক্লাস-ভিত্তিক বাটন সিস্টেম লেখো যেখানে `#id` বা `!important` ছাড়াই `.btn` (বেস), `.btn.btn-danger` (লাল) এবং `.btn.btn-success` (সবুজ) সুন্দরভাবে কাজ করে।',
      briefEn:
        'Refactor a cluttered `#id`-based button snippet into clean class specificity (`.btn`, `.btn.btn-danger`, `.btn.btn-success`) with zero `!important`.',
      tasksBn: [
        'বেস `.btn`-এ সাধারণ প্যাডিং, বর্ডার-রেডিয়াস ও ধূসর ব্যাকগ্রাউন্ড দাও।',
        '`.btn.btn-success` ও `.btn.btn-danger` দিয়ে যথাক্রমে সবুজ ও লাল ভ্যারিয়েন্ট তৈরি করো।',
      ],
      tasksEn: [
        'Define base layout and neutral gray styles on `.btn`.',
        'Override variants cleanly with `.btn.btn-success` and `.btn.btn-danger`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      /* .btn, .btn.btn-success ও .btn.btn-danger লেখো (!important ছাড়াই) */
    </style>
  </head>
  <body>
    <button class="btn" type="button">বাতিল</button>
    <button class="btn btn-success" type="button">নিশ্চিত করো</button>
    <button class="btn btn-danger" type="button">মুছে ফেলো</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .btn {
        padding: 9px 14px;
        border: none;
        border-radius: 8px;
        background: #334155;
        color: #f8fafc;
        font-weight: bold;
        cursor: pointer;
        margin-right: 6px;
      }
      .btn.btn-success {
        background: #16a34a;
        color: #ffffff;
      }
      .btn.btn-danger {
        background: #dc2626;
        color: #ffffff;
      }
    </style>
  </head>
  <body>
    <button class="btn" type="button">বাতিল</button>
    <button class="btn btn-success" type="button">নিশ্চিত করো</button>
    <button class="btn btn-danger" type="button">মুছে ফেলো</button>
  </body>
</html>`,
      hintBn: '`.btn.btn-success` দুটি ক্লাসের স্পেসিফিসিটি (২০) থাকার ফলে সেটি সাধারণ `.btn` (১০)-কে সবসময় হারাবে।',
      hintEn: 'Pairing `.btn.btn-success` raises specificity to 2 classes cleanly beating the single `.btn` base rule.',
    },
  },

  'rounded-corners': {
    shortTitleBn: 'রাউন্ডেড কর্নার (Rounded Corners)',
    shortTitleEn: 'Rounded Corners',
    exercise: {
      promptBn:
        'নিচের `.pill-tag` বাটনটিকে `border-radius: 50%;` দেওয়ায় সেটি অদ্ভুত ডিম্বাকার হয়ে গেছে! এটিকে `border-radius: 9999px;` দিয়ে নিখুঁত পিল বানাও, আর `.avatar`-কে `50%` দিয়ে গোল বৃত্ত করো।',
      promptEn:
        'Fix the oval `.pill-tag` by switching `50%` to `border-radius: 9999px;`, and give `.avatar` `border-radius: 50%;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .avatar {
        width: 54px;
        height: 54px;
        /* border-radius: 50% যোগ করো */
        background: #16a34a;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        margin-right: 10px;
      }
      .pill-tag {
        display: inline-block;
        padding: 10px 26px;
        background: #0284c7;
        border-radius: 50%; /* এটি বদলে 9999px দাও */
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="avatar">DS</div>
    <span class="pill-tag">ক্যাপসুল বাটন</span>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .avatar {
        width: 54px;
        height: 54px;
        border-radius: 50%;
        background: #16a34a;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        margin-right: 10px;
      }
      .pill-tag {
        display: inline-block;
        padding: 10px 26px;
        background: #0284c7;
        border-radius: 9999px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="avatar">DS</div>
    <span class="pill-tag">ক্যাপসুল বাটন</span>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বক্সের উপরের-বাম এবং নিচের-ডান কোণায় `20px`, আর অন্য দুই কোণায় `4px` কার্ভ দিতে সংক্ষিপ্ত কোন নিয়মটি সঠিক?',
          questionEn: 'Which shorthand sets `20px` radius on top-left & bottom-right corners and `4px` on the opposite pair?',
          explanationBn: 'দুটি ভ্যালু দিলে ১ম মান (`20px`) উপরের-বাম ও নিচের-ডানে, আর ২য় মান (`4px`) উপরের-ডান ও নিচের-বামে বসে।',
          explanationEn: 'Two-value `border-radius` assigns the first number (`20px`) to top-left/bottom-right and the second (`4px`) to top-right/bottom-left.',
          options: [
            { textBn: 'border-radius: 20px 4px;', textEn: 'border-radius: 20px 4px;', isCorrect: true },
            { textBn: 'border-radius: 20px 4px 20px 4px 0;', textEn: 'border-radius: 20px 4px 20px 4px 0;', isCorrect: false },
            { textBn: 'border-radius: 4px 20px;', textEn: 'border-radius: 4px 20px;', isCorrect: false },
            { textBn: 'border-curve: 20px 4px;', textEn: 'border-curve: 20px 4px;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনি চ্যাট ইন্টারফেস তৈরি করো যেখানে ইনকামিং মেসেজ (`.msg-in`) নিচের-বাম কোণায় `4px` (`16px 16px 16px 4px`) এবং আউটগোয়িং মেসেজ (`.msg-out`) নিচের-ডান কোণায় `4px` (`16px 16px 4px 16px`) কার্ভ পাবে।',
      briefEn:
        'Design two opposing chat message bubbles with asymmetric rounded corners (`.msg-in` sharper bottom-left, `.msg-out` sharper bottom-right).',
      tasksBn: [
        '`.msg-in`-এ `border-radius: 16px 16px 16px 4px;` দাও।',
        '`.msg-out`-এ `border-radius: 16px 16px 4px 16px;` এবং ডান পাশে অ্যালাইন (`margin-left: auto;`) করো।',
      ],
      tasksEn: [
        'Set `border-radius: 16px 16px 16px 4px;` on `.msg-in`.',
        'Set `border-radius: 16px 16px 4px 16px;` and `margin-left: auto;` on `.msg-out`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .chat { max-width: 320px; display: flex; flex-direction: column; gap: 10px; }
      .msg-in {
        max-width: 78%;
        padding: 10px 14px;
        background: #1e293b;
        /* বাম দিকের বাবল কার্ভ দাও */
      }
      .msg-out {
        max-width: 78%;
        padding: 10px 14px;
        background: #16a34a;
        /* ডান দিকের বাবল কার্ভ ও margin-left: auto দাও */
      }
    </style>
  </head>
  <body>
    <div class="chat">
      <div class="msg-in">হাই! CSS কেমন চলছে?</div>
      <div class="msg-out">দারুণ! border-radius শিখছি।</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .chat { max-width: 320px; display: flex; flex-direction: column; gap: 10px; }
      .msg-in {
        max-width: 78%;
        padding: 10px 14px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 16px 16px 16px 4px;
      }
      .msg-out {
        max-width: 78%;
        margin-left: auto;
        padding: 10px 14px;
        background: #16a34a;
        border-radius: 16px 16px 4px 16px;
      }
    </style>
  </head>
  <body>
    <div class="chat">
      <div class="msg-in">হাই! CSS কেমন চলছে?</div>
      <div class="msg-out">দারুণ! border-radius শিখছি।</div>
    </div>
  </body>
</html>`,
      hintBn: '`border-radius` ঘড়ির কাঁটার ক্রমে কাজ করে: `top-left top-right bottom-right bottom-left`।',
      hintEn: 'Remember four-value `border-radius` runs clockwise: `top-left top-right bottom-right bottom-left`.',
    },
  },

  gradients: {
    shortTitleBn: 'গ্র্যাডিয়েন্ট (Gradients)',
    shortTitleEn: 'Gradients',
    exercise: {
      promptBn:
        '`.hero-banner`-এ ভুল করে `background-color: linear-gradient(...)` লেখায় কোনো রঙই দেখা যাচ্ছে না! প্রোপার্টিটি `background:` করে দাও এবং `135deg` কোণে `#16a34a` থেকে `#0284c7` গ্র্যাডিয়েন্ট ফুটিয়ে তোলো।',
      promptEn:
        '`.hero-banner` appears blank because gradients do not work inside `background-color`. Fix the property to `background:` using `linear-gradient(135deg, #16a34a, #0284c7)`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .hero-banner {
        padding: 20px;
        border-radius: 12px;
        background-color: linear-gradient(135deg, #16a34a, #0284c7); /* ভুল প্রোপার্টি ঠিক করো */
      }
    </style>
  </head>
  <body>
    <div class="hero-banner">
      <h3 style="margin:0 0 6px;">CSS গ্র্যাডিয়েন্ট ব্যানার</h3>
      <p style="margin:0;">সঠিক background প্রোপার্টি দিলে রঙ ভেসে উঠবে!</p>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .hero-banner {
        padding: 20px;
        border-radius: 12px;
        background: linear-gradient(135deg, #16a34a, #0284c7);
      }
    </style>
  </head>
  <body>
    <div class="hero-banner">
      <h3 style="margin:0 0 6px;">CSS গ্র্যাডিয়েন্ট ব্যানার</h3>
      <p style="margin:0;">সঠিক background প্রোপার্টি দিলে রঙ ভেসে উঠবে!</p>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'গ্র্যাডিয়েন্টকে বাম থেকে ডানে অনুভূমিকভাবে প্রবাহিত করতে `linear-gradient(...)`-এর প্রথম প্যারামিটারে কী লেখা হয়?',
          questionEn: 'Which direction keyword starts a horizontal `linear-gradient(...)` flowing left to right?',
          explanationBn: '`to right` (অথবা `90deg`) দিলে গ্র্যাডিয়েন্ট বাম পাশ থেকে ডান পাশের দিকে প্রবাহিত হয়।',
          explanationEn: 'Passing `to right` (or `90deg`) flows color stops smoothly from the left edge to the right edge.',
          options: [
            { textBn: 'to right', textEn: 'to right', isCorrect: true },
            { textBn: 'from left', textEn: 'from left', isCorrect: false },
            { textBn: 'horizontal', textEn: 'horizontal', isCorrect: false },
            { textBn: '0deg', textEn: '0deg', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি স্কিল প্রোগ্রেস ডোনাট কার্ড বানাও যেখানে `.donut` অংশটি `conic-gradient(#22c55e 0% 80%, #334155 80% 100%)` দিয়ে ঠিক ৮০% সবুজ অগ্রগতি দেখাবে।',
      briefEn:
        'Build an 80% CSS progress ring using `conic-gradient(#22c55e 0% 80%, #334155 80% 100%)` and a centered dark inner cutout.',
      tasksBn: [
        '`.donut`-এ `width: 90px; height: 90px; border-radius: 50%;` ও `conic-gradient(...)` দাও।',
        '`.donut-center`-কে ভেতরের `68px` বৃত্ত বানিয়ে `80%` লেখাটি কেন্দ্রে দেখাও।',
      ],
      tasksEn: [
        'Set `conic-gradient(#22c55e 0% 80%, #334155 80% 100%)` on `.donut`.',
        'Center the `.donut-center` cutout circle showing `80%`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .donut {
        width: 90px;
        height: 90px;
        border-radius: 50%;
        /* এখানে conic-gradient যোগ করো */
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .donut-center {
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="donut">
      <div class="donut-center">80%</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .donut {
        width: 90px;
        height: 90px;
        border-radius: 50%;
        background: conic-gradient(#22c55e 0% 80%, #334155 80% 100%);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .donut-center {
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="donut">
      <div class="donut-center">80%</div>
    </div>
  </body>
</html>`,
      hintBn: 'শতাংশ দুটো (`80%` ও `80%`) একই বিন্দুতে শেষ-শুরু করলে মাঝখানে কোনো ঝাপসা ভাব না থেকে ধারালো রঙ বদল দেখা যাবে।',
      hintEn: 'Matching the stop boundary (`#22c55e 0% 80%, #334155 80% 100%`) gives a crisp, hard edge at 80%.',
    },
  },

  shadows: {
    shortTitleBn: 'শ্যাডো (Shadows)',
    shortTitleEn: 'Shadows',
    exercise: {
      promptBn:
        '`.card` বক্সটি এখনো ব্যাকগ্রাউন্ডের সাথে মিশে সমতল দেখাচ্ছে! এতে নরম এলিভেশন শ্যাডো (`box-shadow: 0 12px 24px -4px rgba(0, 0, 0, 0.55);`) এবং `.ring-btn`-এ `box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.35);` যোগ করো।',
      promptEn:
        'Lift `.card` off the canvas with `box-shadow: 0 12px 24px -4px rgba(0, 0, 0, 0.55);`, and give `.ring-btn` a green glow ring using spread radius.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .card {
        padding: 14px;
        margin-bottom: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        /* এখানে box-shadow দাও */
      }
      .ring-btn {
        padding: 9px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        /* এখানে গ্লো রিং box-shadow দাও */
      }
    </style>
  </head>
  <body>
    <div class="card">শ্যাডোসহ এলিভেটেড কার্ড</div>
    <button class="ring-btn" type="button">গ্লো বাটন</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .card {
        padding: 14px;
        margin-bottom: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        box-shadow: 0 12px 24px -4px rgba(0, 0, 0, 0.55);
      }
      .ring-btn {
        padding: 9px 16px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.35);
      }
    </style>
  </head>
  <body>
    <div class="card">শ্যাডোসহ এলিভেটেড কার্ড</div>
    <button class="ring-btn" type="button">গ্লো বাটন</button>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অতিরিক্ত HTML বর্ডার বা লেআউট শিফট ছাড়াই `box-shadow` দিয়ে এলিমেন্টের চারপাশে নরম আউটলাইন-রিং আঁকতে হলে কোন মানগুলো ব্যবহার করা হয়?',
          questionEn: 'How do you draw an even glow ring around a button using `box-shadow` without shifting page layout?',
          explanationBn: 'অফসেট ও ব্লার `0` রেখে ৪র্থ মান (Spread radius) যেমন `4px` দিলে চারদিকে সমান রঙের রিং তৈরি হয়।',
          explanationEn: 'Zero out X, Y, and blur, then set a positive spread radius (like `0 0 0 4px rgba(...)`).',
          options: [
            { textBn: '`box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.35);`', textEn: '`box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.35);`', isCorrect: true },
            { textBn: '`box-shadow: 10px 10px 0 0 #000;`', textEn: '`box-shadow: 10px 10px 0 0 #000;`', isCorrect: false },
            { textBn: '`text-shadow: 0 0 4px #22c55e;`', textEn: '`text-shadow: 0 0 4px #22c55e;`', isCorrect: false },
            { textBn: '`box-shadow: inset 4px 4px;`', textEn: '`box-shadow: inset 4px 4px;`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ইন্টারঅ্যাক্টিভ প্রাইসিং বা ফিচার কার্ড তৈরি করো যেটি হোভার করলে (`:hover`) ওপরের দিকে `3px` ভেসে উঠবে এবং নীল-সবুজ ডাবল গ্লো শ্যাডো (`box-shadow`) পাবে।',
      briefEn:
        'Build an interactive card that lifts smoothly on `:hover` with a layered dark elevation shadow and soft emerald accent glow.',
      tasksBn: [
        'সাধারণ অবস্থায় `.feature-card`-এ হালকা `box-shadow: 0 4px 12px rgba(0,0,0,0.3);` ও `transition: all 0.2s;` দাও।',
        '`.feature-card:hover`-এ `transform: translateY(-3px);` ও সবুজ আভাসহ বড় শ্যাডো যোগ করো।',
      ],
      tasksEn: [
        'Give `.feature-card` a subtle resting `box-shadow` and `transition`.',
        'On `.feature-card:hover`, add `transform: translateY(-3px);` and a deeper shadow + subtle emerald glow.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 20px; background: #0f172a; color: #f8fafc; }
      .feature-card {
        max-width: 260px;
        padding: 16px;
        border-radius: 12px;
        background: #1e293b;
        border: 1px solid #334155;
        cursor: pointer;
        /* resting box-shadow ও :hover শ্যাডো লেখো */
      }
    </style>
  </head>
  <body>
    <div class="feature-card">
      <strong style="color:#4ade80;">হোভার এলিভেশন</strong>
      <p style="margin:6px 0 0;color:#cbd5e1;font-size:14px;">আমার ওপর মাউস নাও—শ্যাডোসহ ভেসে উঠবো!</p>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 20px; background: #0f172a; color: #f8fafc; }
      .feature-card {
        max-width: 260px;
        padding: 16px;
        border-radius: 12px;
        background: #1e293b;
        border: 1px solid #334155;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
        cursor: pointer;
      }
      .feature-card:hover {
        transform: translateY(-3px);
        border-color: #22c55e;
        box-shadow:
          0 16px 32px -6px rgba(0, 0, 0, 0.6),
          0 0 0 2px rgba(34, 197, 94, 0.35);
      }
    </style>
  </head>
  <body>
    <div class="feature-card">
      <strong style="color:#4ade80;">হোভার এলিভেশন</strong>
      <p style="margin:6px 0 0;color:#cbd5e1;font-size:14px;">আমার ওপর মাউস নাও—শ্যাডোসহ ভেসে উঠবো!</p>
    </div>
  </body>
</html>`,
      hintBn: 'কমা দিয়ে একাধিক শ্যাডো (`box-shadow: shadow1, shadow2;`) একসাথে বসানো যায়—একে বলে Layered Shadow!',
      hintEn: 'Separate multiple `box-shadow` declarations with a comma to combine drop elevation with an outline glow.',
    },
  },
}
