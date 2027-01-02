import type { JqueryPracticeDef } from './types'

export const JQUERY_PRACTICE_B1_02: Record<string, JqueryPracticeDef> = {
  intro: {
    shortTitleBn: 'পরিচিতি ও সেটআপ',
    shortTitleEn: 'Intro & Setup',
    exercise: {
      promptBn: 'DOM লোড হওয়ার পর `#status` এলিমেন্টের টেক্সট `"jQuery Ready!"` করে সবুজ রঙ দাও।',
      promptEn: 'Wait for DOM ready, set `#status` text to `"jQuery Ready!"`, and style it green.',
      jqueryExample: `$(function () {
  $('#status').text('jQuery Ready!').css('color', '#16a34a');
});`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<p id="status">Waiting...</p>
<script>
  // এখানে কোড লিখো
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<p id="status">Waiting...</p>
<script>
  $(function () {
    $('#status').text('jQuery Ready!').css('color', '#16a34a');
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন প্রপার্টি থেকে চলমান jQuery লাইব্রেরির ভার্সন নাম্বার পাওয়া যায়?',
          questionEn: 'Which property returns the loaded jQuery version string?',
          explanationBn: '`$.fn.jquery` সক্রিয় jQuery ভার্সন যেমন `"3.7.1"` রিটার্ন করে।',
          explanationEn: '`$.fn.jquery` exposes the version string of the loaded jQuery build.',
          options: [
            { textBn: '$.fn.jquery', textEn: '$.fn.jquery', isCorrect: true },
            { textBn: '$.version()', textEn: '$.version()', isCorrect: false },
            { textBn: '$(document).ver', textEn: '$(document).ver', isCorrect: false },
            { textBn: 'jQuery.html', textEn: 'jQuery.html', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'বাটন ক্লিকে `#verLabel`-এ সক্রিয় jQuery ভার্সন প্রিন্ট করো।',
      briefEn: 'Print the loaded jQuery version inside `#verLabel` when `#checkBtn` is clicked.',
      tasksBn: [
        '`$(function () { ... })` ব্যবহার করে DOM নিরাপদ করো।',
        '`#checkBtn` ক্লিকে `#verLabel` টেক্সট আপডেট করো।',
      ],
      tasksEn: [
        'Wrap setup in `$(function () { ... })`.',
        'On `#checkBtn` click, display `$.fn.jquery` inside `#verLabel`.',
      ],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="checkBtn" type="button">Check Version</button>
<span id="verLabel" style="margin-left:8px;">?</span>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="checkBtn" type="button">Check Version</button>
<span id="verLabel" style="margin-left:8px;">?</span>
<script>
  $(function () {
    $('#checkBtn').on('click', function () {
      $('#verLabel').text('v' + $.fn.jquery);
    });
  });
</script>`,
      hintBn: '`$("#checkBtn").on("click", ...)` এর ভেতর `$.fn.jquery` পড়ো।',
      hintEn: 'Read `$.fn.jquery` inside a click handler attached to `#checkBtn`.',
    },
  },
  'syntax-selectors': {
    shortTitleBn: 'সিনট্যাক্স ও সিলেক্টর',
    shortTitleEn: 'Syntax & Selectors',
    exercise: {
      promptBn: '`.badge:first` সিলেক্ট করে তাতে ২ পিক্সেল নীল রঙের বর্ডার (`2px solid #2563eb`) দাও।',
      promptEn: 'Select `.badge:first` and give it a blue border using jQuery.',
      jqueryExample: `$('.badge:first').css('border', '2px solid #2563eb');`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<span class="badge">One</span> <span class="badge">Two</span>
<script>
  $(function () {
    // প্রথম .badge-এ বর্ডার দাও
  });
</script>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<span class="badge">One</span> <span class="badge">Two</span>
<script>
  $(function () {
    $('.badge:first').css({ border: '2px solid #2563eb', padding: '2px 6px' });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'টেবিলের জোড় সারি (`0, 2, 4...`) সিলেক্ট করতে কোন ফিল্টার ব্যবহৃত হয়?',
          questionEn: 'Which jQuery selector filter matches even-indexed table rows?',
          explanationBn: '`tr:even` শূন্য-ভিত্তিক সূচকে জোড় সারিগুলো সিলেক্ট করে।',
          explanationEn: '`tr:even` selects zero-indexed even `<tr>` elements.',
          options: [
            { textBn: "$('tr:even')", textEn: "$('tr:even')", isCorrect: true },
            { textBn: "$('tr.pair')", textEn: "$('tr.pair')", isCorrect: false },
            { textBn: "$('tr#2')", textEn: "$('tr#2')", isCorrect: false },
            { textBn: "$('tr:double')", textEn: "$('tr:double')", isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'বাটন ক্লিকে সব `.todo.urgent` আইটেম লাল রঙে হাইলাইট করো।',
      briefEn: 'Highlight only list items that match both `.todo` and `.urgent`.',
      tasksBn: ['সম্মিলিত সিলেক্টর `.todo.urgent` ব্যবহার করো।', 'ফন্ট বোল্ড ও টেক্সট `#dc2626` করো।'],
      tasksEn: ['Target `.todo.urgent`.', 'Set color `#dc2626` and bold font weight on click.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul>
  <li class="todo">Read Docs</li>
  <li class="todo urgent">Fix Production Bug</li>
</ul>
<button id="hlBtn" type="button">Highlight Urgent</button>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul>
  <li class="todo">Read Docs</li>
  <li class="todo urgent">Fix Production Bug</li>
</ul>
<button id="hlBtn" type="button">Highlight Urgent</button>
<script>
  $(function () {
    $('#hlBtn').on('click', function () {
      $('.todo.urgent').css({ color: '#dc2626', fontWeight: '700' });
    });
  });
</script>`,
      hintBn: 'দুটি ক্লাস একসাথে ম্যাচ করতে মাঝখানে স্পেস না দিয়ে `.todo.urgent` লিখো।',
      hintEn: 'Combine two required classes without a space: `.todo.urgent`.',
    },
  },
  events: {
    shortTitleBn: 'ইভেন্ট ও Delegation',
    shortTitleEn: 'Events & Delegation',
    exercise: {
      promptBn: '`#msgBox` ইনপুটে টাইপ (`input` ইভেন্ট) করার সাথে সাথে `#charCount`-এ অক্ষরের সংখ্যা দেখাও।',
      promptEn: 'Update `#charCount` live as the user types inside `#msgBox`.',
      jqueryExample: `$('#msgBox').on('input', function () {
  $('#charCount').text($(this).val().length);
});`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<input id="msgBox" type="text" placeholder="Type..." />
<span>Chars: <strong id="charCount">0</strong></span>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<input id="msgBox" type="text" placeholder="Type..." />
<span>Chars: <strong id="charCount">0</strong></span>
<script>
  $(function () {
    $('#msgBox').on('input', function () {
      $('#charCount').text($(this).val().toString().length);
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফর্ম সাবমিট করলে ব্রাউজারের ডিফল্ট পেজ রিলোড আটকাতে কী কল করতে হয়?',
          questionEn: 'What method prevents the browser from reloading the page on a form submit event?',
          explanationBn: 'হ্যান্ডলারের `event` প্যারামিটারে `e.preventDefault()` কল করলে ডিফল্ট সাবমিশন বন্ধ হয়।',
          explanationEn: 'Calling `e.preventDefault()` stops the browser default form navigation.',
          options: [
            { textBn: 'e.preventDefault()', textEn: 'e.preventDefault()', isCorrect: true },
            { textBn: 'e.stopJquery()', textEn: 'e.stopJquery()', isCorrect: false },
            { textBn: 'return $(this)', textEn: 'return $(this)', isCorrect: false },
            { textBn: '$.noConflict()', textEn: '$.noConflict()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'Event Delegation দিয়ে ডায়নামিক নোটের ডিলিট বাটন সচল করো।',
      briefEn: 'Wire delegated `.remove-note` clicks on `#notes` so newly added notes can also be deleted.',
      tasksBn: ['প্যারেন্ট `#notes`-এ `.on("click", ".remove-note", ...)` লাগাও।', 'ক্লিক হলে শুধু সেই `<li>` মুছে দাও।'],
      tasksEn: ['Delegate click events on `#notes` for `.remove-note`.', 'Remove the parent `<li>` on click.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="newNote" type="button">+ Note</button>
<ul id="notes"><li>First Note <button class="remove-note" type="button">x</button></li></ul>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="newNote" type="button">+ Note</button>
<ul id="notes"><li>First Note <button class="remove-note" type="button">x</button></li></ul>
<script>
  $(function () {
    let n = 1;
    $('#newNote').on('click', function () {
      n += 1;
      $('<li></li>').text('Note #' + n + ' ').append('<button class="remove-note" type="button">x</button>').appendTo('#notes');
    });
    $('#notes').on('click', '.remove-note', function () {
      $(this).closest('li').remove();
    });
  });
</script>`,
      hintBn: '`$(this).closest("li").remove()` সবচেয়ে নিরাপদ।',
      hintEn: 'Use `$(this).closest("li").remove()` inside the delegated handler.',
    },
  },
  'chaining-ready': {
    shortTitleBn: 'Ready ও Chaining',
    shortTitleEn: 'Ready & Chaining',
    exercise: {
      promptBn: 'একই চেইনে `#card`-এর টেক্সট বদলে সবুজ ব্যাকগ্রাউন্ড দাও।',
      promptEn: 'Update `#card` text and background in one chained expression.',
      jqueryExample: `$('#card').text('Updated!').css({ background: '#dcfce7', color: '#14532d' });`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="card" style="padding:10px;border:1px solid #cbd5e1;">Initial</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="card" style="padding:10px;border:1px solid #cbd5e1;">Initial</div>
<script>
  $(function () {
    $('#card').text('Updated!').css({ background: '#dcfce7', color: '#14532d', fontWeight: '700' });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ধরনের মেথড কল করার পর সরাসরি মেথড চেইনিং করা যায় না?',
          questionEn: 'Which type of jQuery method call breaks method chaining if called mid-chain?',
          explanationBn: 'Getter মেথড (যেমন `.text()` কোনো আর্গুমেন্ট ছাড়া) জেকুয়েরি অবজেক্ট না দিয়ে স্ট্রিং রিটার্ন করে, তাই এর পর চেইন করা যায় না।',
          explanationEn: 'A getter like `.text()` returns a string rather than the jQuery object, ending the chain.',
          options: [
            { textBn: 'Getter কল যেমন .text() (আর্গুমেন্ট ছাড়া)', textEn: 'Getter calls like .text() without arguments', isCorrect: true },
            { textBn: '.css("color", "red")', textEn: '.css("color", "red")', isCorrect: false },
            { textBn: '.addClass("active")', textEn: '.addClass("active")', isCorrect: false },
            { textBn: '.slideUp(200)', textEn: '.slideUp(200)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটনে ক্লিক করলে `#toast` এলিমেন্টে এক চেইনে টেক্সট, রঙ ও `slideDown` চালাও।',
      briefEn: 'Trigger a single chained call that sets text, styles, and slides down `#toast`.',
      tasksBn: ['শুরুতে `#toast` লুকানো থাকবে (`display:none`)।', 'ক্লিকে এক চেইনে `text()`, `css()` ও `slideDown(250)` চালাও।'],
      tasksEn: ['Keep `#toast` hidden initially.', 'Chain `text()`, `css()`, and `slideDown(250)` on click.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="showToast" type="button">Show Toast</button>
<div id="toast" style="display:none;padding:10px;margin-top:8px;border-radius:6px;"></div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="showToast" type="button">Show Toast</button>
<div id="toast" style="display:none;padding:10px;margin-top:8px;border-radius:6px;"></div>
<script>
  $(function () {
    $('#showToast').on('click', function () {
      $('#toast')
        .text('Saved cleanly!')
        .css({ background: '#16a34a', color: '#fff', fontWeight: '700' })
        .slideDown(250);
    });
  });
</script>`,
      hintBn: '`.text(...).css(...).slideDown(250)` একই সেমিকোলনের ভেতর লেখো।',
      hintEn: 'Write `.text(...).css(...).slideDown(250)` in one statement.',
    },
  },
  'hide-show-toggle': {
    shortTitleBn: 'Hide, Show ও Toggle',
    shortTitleEn: 'Hide / Show / Toggle',
    exercise: {
      promptBn: '`#togBtn` ক্লিকে `#secretNote`-কে মসৃণভাবে `.toggle(200)` দিয়ে লুকাও ও দেখাও।',
      promptEn: 'Toggle `#secretNote` visibility cleanly when `#togBtn` is clicked.',
      jqueryExample: `$('#togBtn').on('click', () => $('#secretNote').toggle(200));`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="togBtn" type="button">Toggle Secret</button>
<p id="secretNote">Hidden API Tips</p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="togBtn" type="button">Toggle Secret</button>
<p id="secretNote">Hidden API Tips</p>
<script>
  $(function () {
    $('#togBtn').on('click', function () {
      $('#secretNote').toggle(200);
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.hide(400)` মেথডে `400` কী নির্দেশ করে?',
          questionEn: 'What does `400` mean in `.hide(400)`?',
          explanationBn: '৪০০ মিলিসেকেন্ড (০.৪ সেকেন্ড) ধরে অ্যানিমেশন চলবে।',
          explanationEn: 'It specifies an animation duration of 400 milliseconds (0.4 seconds).',
          options: [
            { textBn: '৪০০ মিলিসেকেন্ড সময়কাল', textEn: '400 milliseconds duration', isCorrect: true },
            { textBn: '৪০০ পিক্সেল প্রস্থ', textEn: '400px width', isCorrect: false },
            { textBn: '৪০০ বার লুপ', textEn: 'Repeat 400 times', isCorrect: false },
            { textBn: 'z-index মান', textEn: 'z-index value', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি বাটন বানাও যা প্যানেল টগল করার সাথে সাথে নিজের লেখা `"Show"`/`"Hide"` বদলাবে।',
      briefEn: 'Build a toggle button whose label switches dynamically after `#details` toggles.',
      tasksBn: ['ক্লিকে `#details` টগল করো।', 'দৃশ্যমানতা অনুযায়ী বাটন টেক্সট আপডেট করো।'],
      tasksEn: ['Call `toggle()` on `#details`.', 'Update button label based on visibility.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="detBtn" type="button">Hide Details</button>
<div id="details" style="margin-top:8px;padding:10px;border:1px solid #94a3b8;">Important notes here.</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="detBtn" type="button">Hide Details</button>
<div id="details" style="margin-top:8px;padding:10px;border:1px solid #94a3b8;">Important notes here.</div>
<script>
  $(function () {
    $('#detBtn').on('click', function () {
      $('#details').toggle(200, function () {
        $('#detBtn').text($(this).is(':visible') ? 'Hide Details' : 'Show Details');
      });
    });
  });
</script>`,
      hintBn: 'কলব্যাকের ভেতর `$(this).is(":visible")` চেক করতে পারো।',
      hintEn: 'Inspect `$(this).is(":visible")` inside the `.toggle()` callback.',
    },
  },
  'fade-effects': {
    shortTitleBn: 'Fade ইফেক্টস',
    shortTitleEn: 'Fade Effects',
    exercise: {
      promptBn: '`#photoBox`-কে `fadeTo(250, 0.4)` দিয়ে হালকা ডিম করো।',
      promptEn: 'Dim `#photoBox` smoothly to `0.4` opacity on click.',
      jqueryExample: `$('#photoBox').fadeTo(250, 0.4);`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="dimBtn" type="button">Dim Card</button>
<div id="photoBox" style="padding:12px;background:#2563eb;color:#fff;margin-top:8px;">Gallery Preview</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="dimBtn" type="button">Dim Card</button>
<div id="photoBox" style="padding:12px;background:#2563eb;color:#fff;margin-top:8px;">Gallery Preview</div>
<script>
  $(function () {
    $('#dimBtn').on('click', () => $('#photoBox').fadeTo(250, 0.4));
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.fadeIn()` ব্যবহার করার জন্য এলিমেন্ট শুরুতে কোন অবস্থায় থাকা দরকার?',
          questionEn: 'What initial state should an element be in before calling `.fadeIn()`?',
          explanationBn: 'এলিমেন্টটি লুকানো (`display: none`) থাকলে `.fadeIn()` তা ধীরে দৃশ্যমান করে।',
          explanationEn: '`.fadeIn()` reveals elements that start hidden (`display: none`).',
          options: [
            { textBn: 'লুকানো (hidden / display: none)', textEn: 'Hidden (`display: none`)', isCorrect: true },
            { textBn: 'position: fixed', textEn: 'position: fixed', isCorrect: false },
            { textBn: 'disabled: true', textEn: 'disabled: true', isCorrect: false },
            { textBn: 'contenteditable', textEn: 'contenteditable', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি টোস্ট অ্যালার্ট তৈরি করো যা বাটনে ক্লিক করলে `fadeIn` হয়ে দেখাবে এবং ক্লোজ বাটনে `fadeOut` হবে।',
      briefEn: 'Show a toast alert with `fadeIn()` and close it with `fadeOut()`.',
      tasksBn: ['শুরুতে `#alert` লুকানো থাকবে।', 'Open-এ `fadeIn(250)` এবং Close-এ `fadeOut(250)` চালাও।'],
      tasksEn: ['Start with `#alert` hidden.', 'Wire Open (`fadeIn`) and Close (`fadeOut`).'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="openAlert" type="button">Open Alert</button>
<div id="alert" style="display:none;margin-top:8px;padding:10px;background:#dcfce7;color:#14532d;border-radius:6px;">
  Saved! <button id="closeAlert" type="button">Dismiss</button>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="openAlert" type="button">Open Alert</button>
<div id="alert" style="display:none;margin-top:8px;padding:10px;background:#dcfce7;color:#14532d;border-radius:6px;">
  Saved! <button id="closeAlert" type="button">Dismiss</button>
</div>
<script>
  $(function () {
    $('#openAlert').on('click', () => $('#alert').fadeIn(250));
    $('#closeAlert').on('click', () => $('#alert').fadeOut(250));
  });
</script>`,
      hintBn: 'দুটি বাটনে আলাদা ক্লিক লিসেনার যোগ করো।',
      hintEn: 'Attach click handlers to `#openAlert` and `#closeAlert`.',
    },
  },
  'slide-effects': {
    shortTitleBn: 'Slide ইফেক্টস',
    shortTitleEn: 'Slide Effects',
    exercise: {
      promptBn: '`#menuBtn` ক্লিকে `#menuDrawer`-কে `slideToggle(220)` দিয়ে খুলো ও বন্ধ করো।',
      promptEn: 'Toggle `#menuDrawer` smoothly with `slideToggle(220)` when `#menuBtn` is clicked.',
      jqueryExample: `$('#menuBtn').on('click', () => $('#menuDrawer').slideToggle(220));`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="menuBtn" type="button">Menu ▾</button>
<div id="menuDrawer" style="display:none;padding:10px;border:1px solid #cbd5e1;margin-top:6px;">Home • Docs • Pricing</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="menuBtn" type="button">Menu ▾</button>
<div id="menuDrawer" style="display:none;padding:10px;border:1px solid #cbd5e1;margin-top:6px;">Home • Docs • Pricing</div>
<script>
  $(function () {
    $('#menuBtn').on('click', () => $('#menuDrawer').slideToggle(220));
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'খোলা ড্রপডাউন প্যানেল বন্ধ করতে কোন স্লাইড মেথড ব্যবহার করা হয়?',
          questionEn: 'Which slide method collapses an open dropdown panel upward?',
          explanationBn: '`.slideUp()` ওপরের দিকে গুটিয়ে এলিমেন্ট বন্ধ করে।',
          explanationEn: '`.slideUp()` shrinks height upward until hidden.',
          options: [
            { textBn: '.slideUp()', textEn: '.slideUp()', isCorrect: true },
            { textBn: '.slideDown()', textEn: '.slideDown()', isCorrect: false },
            { textBn: '.fadeIn()', textEn: '.fadeIn()', isCorrect: false },
            { textBn: '.show()', textEn: '.show()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'দুটি সেকশনের মধ্যে একটি খুললে আরেকটি স্বয়ংক্রিয়ভাবে বন্ধ হবে — এমন অ্যাকর্ডিয়ন বানাও।',
      briefEn: 'Build a two-item accordion where opening one panel closes the other.',
      tasksBn: ['`.acc-btn` ক্লিকে `.next(".acc-body")` টগল করো।', 'অন্য `.acc-body` গুলো `slideUp(180)` করো।'],
      tasksEn: ['Toggle `.next(".acc-body")` on button click.', 'Collapse sibling `.acc-body` elements with `slideUp(180)`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button class="acc-btn" type="button">Section 1</button>
<div class="acc-body" style="display:none;padding:8px;">Content One</div>
<button class="acc-btn" type="button">Section 2</button>
<div class="acc-body" style="display:none;padding:8px;">Content Two</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button class="acc-btn" type="button">Section 1</button>
<div class="acc-body" style="display:none;padding:8px;">Content One</div>
<button class="acc-btn" type="button">Section 2</button>
<div class="acc-body" style="display:none;padding:8px;">Content Two</div>
<script>
  $(function () {
    $('.acc-btn').on('click', function () {
      const $body = $(this).next('.acc-body');
      $('.acc-body').not($body).slideUp(180);
      $body.slideToggle(200);
    });
  });
</script>`,
      hintBn: '`$(".acc-body").not($body).slideUp(180)` ব্যবহার করো।',
      hintEn: 'Use `$(".acc-body").not($body).slideUp(180)` before toggling `$body`.',
    },
  },
  'animate-stop': {
    shortTitleBn: 'Animate ও stop()',
    shortTitleEn: 'Animate & stop()',
    exercise: {
      promptBn: '`#bar`-এর প্রস্থ ২২০ পিক্সেলে (`220px`) অ্যানিমেট করো এবং `.stop(true, false)` যুক্ত করো।',
      promptEn: 'Animate `#bar` width to `220px` cleanly with `.stop(true, false)`.',
      jqueryExample: `$('#bar').stop(true, false).animate({ width: '220px' }, 500);`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="growBtn" type="button">Grow Bar</button>
<div id="bar" style="width:40px;height:18px;background:#10b981;margin-top:8px;"></div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="growBtn" type="button">Grow Bar</button>
<div id="bar" style="width:40px;height:18px;background:#10b981;margin-top:8px;"></div>
<script>
  $(function () {
    $('#growBtn').on('click', () => $('#bar').stop(true, false).animate({ width: '220px' }, 500));
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অ্যানিমেশনের আগে `.stop(true, false)` ডাকার প্রধান কারণ কী?',
          questionEn: 'Why do developers call `.stop(true, false)` right before `.animate()`?',
          explanationBn: 'বারবার দ্রুত ক্লিক করলে যেন কিউতে অ্যানিমেশন জমে না যায় এবং চলতি অ্যানিমেশন তাৎক্ষণিক থামে।',
          explanationEn: 'It stops the active animation and clears queued animations caused by rapid repeated clicks.',
          options: [
            { textBn: 'অ্যানিমেশন কিউ জমে যাওয়া থামাতে', textEn: 'To prevent queued animation backlogs on rapid clicks', isCorrect: true },
            { textBn: 'AJAX ডেটা সেভ করতে', textEn: 'To save AJAX requests', isCorrect: false },
            { textBn: 'DOM এলিমেন্ট ডিলিট করতে', textEn: 'To remove the element', isCorrect: false },
            { textBn: 'ইনপুট ভ্যালু ক্লিয়ার করতে', textEn: 'To clear form inputs', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি প্রোগ্রেস বার বানাও যা `0%` থেকে `100%` পর্যন্ত অ্যানিমেট হবে এবং Pause বাটনে থামবে।',
      briefEn: 'Build an animated progress bar that pauses on click.',
      tasksBn: ['Start ক্লিকে `width: "260px"` অ্যানিমেট করো।', 'Pause ক্লিকে `.stop()` কল করো।'],
      tasksEn: ['Animate width on Start.', 'Call `.stop()` on Pause.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="start" type="button">Start</button> <button id="pause" type="button">Pause</button>
<div style="width:260px;height:14px;background:#e2e8f0;margin-top:8px;">
  <div id="fill" style="width:0;height:14px;background:#0284c7;"></div>
</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="start" type="button">Start</button> <button id="pause" type="button">Pause</button>
<div style="width:260px;height:14px;background:#e2e8f0;margin-top:8px;">
  <div id="fill" style="width:0;height:14px;background:#0284c7;"></div>
</div>
<script>
  $(function () {
    $('#start').on('click', () => $('#fill').stop().animate({ width: '260px' }, 1500));
    $('#pause').on('click', () => $('#fill').stop());
  });
</script>`,
      hintBn: '`$("#pause")` ক্লিকে শুধু `$("#fill").stop()` কল করলেই চলমান অ্যানিমেশন ওখানেই থামবে।',
      hintEn: 'Calling `$("#fill").stop()` freezes the bar right at its current width.',
    },
  },
  'callbacks-chaining': {
    shortTitleBn: 'Callbacks ও Timing',
    shortTitleEn: 'Callbacks & Timing',
    exercise: {
      promptBn: '`#box` এলিমেন্ট `fadeOut(300)` শেষ হওয়ার পর কলব্যাকে `#doneMsg`-এ `"Closed!"` লিখো।',
      promptEn: 'Wait for `#box.fadeOut(300)` to complete, then update `#doneMsg` inside its callback.',
      jqueryExample: `$('#box').fadeOut(300, function () { $('#doneMsg').text('Closed!'); });`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="go" type="button">Hide Box</button>
<span id="doneMsg" style="margin-left:8px;">Open</span>
<div id="box" style="margin-top:8px;padding:10px;background:#fef08a;color:#0f172a;">Watch me fade</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="go" type="button">Hide Box</button>
<span id="doneMsg" style="margin-left:8px;">Open</span>
<div id="box" style="margin-top:8px;padding:10px;background:#fef08a;color:#0f172a;">Watch me fade</div>
<script>
  $(function () {
    $('#go').on('click', function () {
      $('#box').fadeOut(300, function () {
        $('#doneMsg').text('Closed!');
      });
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অ্যানিমেশন কলব্যাকের ভেতরে `$(this)` কাকে বোঝায়?',
          questionEn: 'Inside a jQuery effect callback, what does `$(this)` refer to?',
          explanationBn: 'যে DOM এলিমেন্টের ওপর অ্যানিমেশনটি চালানো হয়েছিল, `$(this)` তাকেই নির্দেশ করে।',
          explanationEn: '`$(this)` wraps the exact element whose effect just completed.',
          options: [
            { textBn: 'যে এলিমেন্টের অ্যানিমেশন শেষ হয়েছে', textEn: 'The element whose animation just finished', isCorrect: true },
            { textBn: 'শুধুমাত্র window অবজেক্ট', textEn: 'Only the global window object', isCorrect: false },
            { textBn: 'ডকুমেন্টের প্রথম বাটন', textEn: 'The first button on the page', isCorrect: false },
            { textBn: 'null মান', textEn: 'Always null', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি কার্ডকে `slideUp(300)` করে কলব্যাকে তার টেক্সট বদলে আবার `slideDown(300)` করো।',
      briefEn: 'Slide a card up, swap its text in the callback, then slide it back down.',
      tasksBn: ['ক্লিকে `#card` স্লাইড আপ করো।', 'কলব্যাকে টেক্সট বদলে `slideDown(300)` চালাও।'],
      tasksEn: ['Call `slideUp(300)`.', 'Inside the callback, change text and call `slideDown(300)`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="swapBtn" type="button">Swap Card</button>
<div id="card" style="margin-top:8px;padding:12px;border:1px solid #94a3b8;">Before Update</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="swapBtn" type="button">Swap Card</button>
<div id="card" style="margin-top:8px;padding:12px;border:1px solid #94a3b8;">Before Update</div>
<script>
  $(function () {
    $('#swapBtn').on('click', function () {
      $('#card').slideUp(300, function () {
        $(this).text('Updated cleanly after slideUp!').slideDown(300);
      });
    });
  });
</script>`,
      hintBn: 'কলব্যাকে `$(this).text(...).slideDown(300)` লিখো।',
      hintEn: 'Chain `$(this).text(...).slideDown(300)` inside the callback.',
    },
  },
}
