import type { JqueryPracticeDef } from './types'

export const JQUERY_PRACTICE_B3_04: Record<string, JqueryPracticeDef> = {
  'get-set-content': {
    shortTitleBn: 'Get / Set কনটেন্ট',
    shortTitleEn: 'Get & Set Content',
    exercise: {
      promptBn: '`#userInput`-এর লেখা পড়ে `#preview`-তে `.text()` দিয়ে নিরাপদভাবে দেখাও।',
      promptEn: 'Read the input value from `#userInput` and render it safely inside `#preview` via `.text()`.',
      jqueryExample: `$('#preview').text($('#userInput').val());`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<input id="userInput" value="DevSchool Student" />
<button id="showBtn" type="button">Preview</button>
<p id="preview"></p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<input id="userInput" value="DevSchool Student" />
<button id="showBtn" type="button">Preview</button>
<p id="preview"></p>
<script>
  $(function () {
    $('#showBtn').on('click', function () {
      $('#preview').text('Welcome, ' + $('#userInput').val());
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `<input>` বা `<select>`-এর বর্তমান মান পড়তে কোন মেথড ব্যবহৃত হয়?',
          questionEn: 'Which jQuery method reads the current value of an `<input>` or `<select>`?',
          explanationBn: '`.val()` ফর্ম কন্ট্রোলের বর্তমান ভ্যালু পড়ে ও সেট করে।',
          explanationEn: '`.val()` gets or sets the value of form inputs and selects.',
          options: [
            { textBn: '.val()', textEn: '.val()', isCorrect: true },
            { textBn: '.attr()', textEn: '.attr()', isCorrect: false },
            { textBn: '.text()', textEn: '.text()', isCorrect: false },
            { textBn: '.css()', textEn: '.css()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি টার্মস চেকবক্স টিক দিলে তবেই Submit বাটন চালু (`disabled: false`) হবে এমন লজিক লিখো।',
      briefEn: 'Enable `#submitBtn` only when `#agree` is checked using `.prop()`.',
      tasksBn: ['`#agree`-তে `change` ইভেন্ট যোগ করো।', '`.prop("checked")` অনুযায়ী `#submitBtn`-এর `disabled` প্রপার্টি আপডেট করো।'],
      tasksEn: ['Listen for `change` on `#agree`.', 'Set `#submitBtn` `disabled` state via `.prop()`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<label><input id="agree" type="checkbox" /> Accept Terms</label><br/>
<button id="submitBtn" type="button" disabled style="margin-top:8px;">Continue</button>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<label><input id="agree" type="checkbox" /> Accept Terms</label><br/>
<button id="submitBtn" type="button" disabled style="margin-top:8px;">Continue</button>
<script>
  $(function () {
    $('#agree').on('change', function () {
      $('#submitBtn').prop('disabled', !$(this).prop('checked'));
    });
  });
</script>`,
      hintBn: '`$("#submitBtn").prop("disabled", !$(this).prop("checked"))` লিখো।',
      hintEn: 'Use `!$(this).prop("checked")` as the value for `disabled`.',
    },
  },
  'add-remove-elements': {
    shortTitleBn: 'Add ও Remove',
    shortTitleEn: 'Add & Remove Nodes',
    exercise: {
      promptBn: 'ক্লিকে `#skills` লিস্টের শেষে নতুন একটি `<li>` যোগ করো।',
      promptEn: 'Append a new `<li>` item inside `#skills` on button click.',
      jqueryExample: `$('<li></li>').text('jQuery Effects').appendTo('#skills');`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="addSkill" type="button">Add Skill</button>
<ul id="skills"><li>Selectors</li></ul>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="addSkill" type="button">Add Skill</button>
<ul id="skills"><li>Selectors</li></ul>
<script>
  $(function () {
    $('#addSkill').on('click', function () {
      $('<li></li>').text('jQuery Effects').appendTo('#skills');
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো এলিমেন্টের ঠিক **বাইরে পরে** (sibling হিসেবে) নতুন HTML বসাতে কোন মেথড ব্যবহৃত হয়?',
          questionEn: 'Which method inserts content immediately **after** (outside) the selected element?',
          explanationBn: '`.after()` সিলেক্ট করা এলিমেন্টের ঠিক পরেই নতুন সিবলিং যোগ করে, আর `.append()` ভেতরে শেষে যোগ করে।',
          explanationEn: '`.after()` inserts sibling content right after the element, whereas `.append()` inserts inside it.',
          options: [
            { textBn: '.after()', textEn: '.after()', isCorrect: true },
            { textBn: '.append()', textEn: '.append()', isCorrect: false },
            { textBn: '.prepend()', textEn: '.prepend()', isCorrect: false },
            { textBn: '.empty()', textEn: '.empty()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'ট্যাগ যোগ করার ও একবারে সব ট্যাগ মুছতে `.append()` এবং `.empty()` ব্যবহার করো।',
      briefEn: 'Wire buttons to append tag badges inside `#tags` and clear them with `.empty()`.',
      tasksBn: ['Add-এ `.appendTo("#tags")` দিয়ে `<span>` যোগ করো।', 'Clear-এ `#tags.empty()` কল করো।'],
      tasksEn: ['Append a new tag chip.', 'Clear all chips with `.empty()`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="addTag" type="button">+ Tag</button> <button id="clearTags" type="button">Clear</button>
<div id="tags" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;"></div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="addTag" type="button">+ Tag</button> <button id="clearTags" type="button">Clear</button>
<div id="tags" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;"></div>
<script>
  $(function () {
    let i = 0;
    $('#addTag').on('click', function () {
      i += 1;
      $('<span></span>').text('#tag' + i).css({ padding: '2px 8px', background: '#e0f2fe', color: '#0f172a', borderRadius: '6px' }).appendTo('#tags');
    });
    $('#clearTags').on('click', () => $('#tags').empty());
  });
</script>`,
      hintBn: 'নিরাপদভাবে এলিমেন্ট বানিয়ে `.appendTo("#tags")` কল করো।',
      hintEn: 'Create `$("<span></span>").text(...)` and `.appendTo("#tags")`.',
    },
  },
  'css-classes': {
    shortTitleBn: 'CSS ক্লাস ও স্টাইল',
    shortTitleEn: 'CSS Classes & Styles',
    exercise: {
      promptBn: 'বাটন ক্লিকে `#cardBox`-এ `.selected` ক্লাস টগল করো।',
      promptEn: 'Toggle the `.selected` class on `#cardBox` on button click.',
      jqueryExample: `$('#cardBox').toggleClass('selected');`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>.selected { border: 2px solid #16a34a !important; background: #dcfce7; color: #14532d; }</style>
<div id="cardBox" style="padding:10px;border:1px solid #cbd5e1;">Selectable Card</div>
<button id="selBtn" type="button" style="margin-top:8px;">Toggle Select</button>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>.selected { border: 2px solid #16a34a !important; background: #dcfce7; color: #14532d; }</style>
<div id="cardBox" style="padding:10px;border:1px solid #cbd5e1;">Selectable Card</div>
<button id="selBtn" type="button" style="margin-top:8px;">Toggle Select</button>
<script>
  $(function () {
    $('#selBtn').on('click', () => $('#cardBox').toggleClass('selected'));
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'এক সাথে একাধিক CSS প্রপার্টি সেট করতে `.css()`-এ কী পাস করা হয়?',
          questionEn: 'What argument format lets `.css()` update multiple style properties at once?',
          explanationBn: '`.css({ color: "#fff", padding: "12px" })` এভাবে একটি জাভাস্ক্রিপ্ট অবজেক্ট পাস করা হয়।',
          explanationEn: 'Pass a plain JavaScript key-value object like `.css({ color: "#fff", padding: "12px" })`.',
          options: [
            { textBn: 'একটি Key-Value অবজেক্ট { prop: val }', textEn: 'A key-value object { prop: val }', isCorrect: true },
            { textBn: 'কমা আলাদা করা স্ট্রিং', textEn: 'Comma-separated CSS string', isCorrect: false },
            { textBn: 'বুলিয়ান মান', textEn: 'Boolean flag', isCorrect: false },
            { textBn: 'শুধুমাত্র সংখ্যাসূচক অ্যারে', textEn: 'Numeric array', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি লাইক বাটন বানাও যা ক্লিক করলে `.liked` ক্লাস টগল করে কাউন্টার ১ বাড়াবে বা কমাবে।',
      briefEn: 'Build a like button toggling `.liked` class and updating the like count.',
      tasksBn: ['`.hasClass("liked")` চেক করে কাউন্ট বাড়াও/কমাও।', '`.toggleClass("liked")` দিয়ে কালার বদলাও।'],
      tasksEn: ['Check `.hasClass("liked")` to update count.', 'Call `.toggleClass("liked")`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>.liked { background: #dc2626; color: #fff; border-color: #dc2626; }</style>
<button id="likeBtn" type="button" style="padding:6px 12px;border:1px solid #cbd5e1;border-radius:6px;">
  ♥ Like (<span id="likes">10</span>)
</button>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>.liked { background: #dc2626; color: #fff; border-color: #dc2626; }</style>
<button id="likeBtn" type="button" style="padding:6px 12px;border:1px solid #cbd5e1;border-radius:6px;">
  ♥ Like (<span id="likes">10</span>)
</button>
<script>
  $(function () {
    $('#likeBtn').on('click', function () {
      const $btn = $(this);
      const count = parseInt($('#likes').text(), 10);
      if ($btn.hasClass('liked')) {
        $btn.removeClass('liked');
        $('#likes').text(count - 1);
      } else {
        $btn.addClass('liked');
        $('#likes').text(count + 1);
      }
    });
  });
</script>`,
      hintBn: 'বর্তমান কাউন্ট `parseInt($("#likes").text(), 10)` দিয়ে পড়ে নাও।',
      hintEn: 'Parse the current integer with `parseInt($("#likes").text(), 10)`.',
    },
  },
  dimensions: {
    shortTitleBn: 'ডাইমেনশন ও Box Model',
    shortTitleEn: 'Dimensions & Box Size',
    exercise: {
      promptBn: '`#panel`-এর `innerWidth()` এবং `outerWidth()` পরিমাপ করে `#out`-এ দেখাও।',
      promptEn: 'Display both `innerWidth()` and `outerWidth()` of `#panel` inside `#out`.',
      jqueryExample: `$('#out').text($('#panel').innerWidth() + ' / ' + $('#panel').outerWidth());`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="panel" style="width:180px;padding:10px;border:4px solid #0ea5e9;">Box</div>
<p id="out"></p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="panel" style="width:180px;padding:10px;border:4px solid #0ea5e9;">Box</div>
<p id="out"></p>
<script>
  $(function () {
    $('#out').text('innerWidth: ' + $('#panel').innerWidth() + 'px | outerWidth: ' + $('#panel').outerWidth() + 'px');
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বক্সের কনটেন্ট + প্যাডিং + বর্ডার + মার্জিন সব যোগ করে মাপ পেতে কোনটি ব্যবহার হয়?',
          questionEn: 'Which call includes content, padding, border, AND margin?',
          explanationBn: '`.outerWidth(true)` মার্জিনকেও মোট প্রস্থের সাথে যোগ করে।',
          explanationEn: 'Passing `true` to `.outerWidth(true)` includes horizontal margins.',
          options: [
            { textBn: '.outerWidth(true)', textEn: '.outerWidth(true)', isCorrect: true },
            { textBn: '.outerWidth()', textEn: '.outerWidth()', isCorrect: false },
            { textBn: '.innerWidth()', textEn: '.innerWidth()', isCorrect: false },
            { textBn: '.width(true)', textEn: '.width(true)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'বাটন ক্লিকে `#resBox`-এর প্রস্থ ৪০ পিক্সেল করে বাড়াও এবং নতুন `outerWidth()` প্রিন্ট করো।',
      briefEn: 'Increase `#resBox` width by 40px per click and report its updated `outerWidth()`.',
      tasksBn: ['বর্তমান `width()` পড়ে ৪০ যোগ করে সেট করো।', 'নতুন `outerWidth()` `#sizeReadout`-এ দেখাও।'],
      tasksEn: ['Add 40 to current `width()`.', 'Show updated `outerWidth()` inside `#sizeReadout`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="widerBtn" type="button">+40px Wider</button>
<span id="sizeReadout" style="margin-left:8px;"></span>
<div id="resBox" style="width:120px;padding:8px;border:2px solid #16a34a;margin-top:8px;">Resizable</div>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="widerBtn" type="button">+40px Wider</button>
<span id="sizeReadout" style="margin-left:8px;"></span>
<div id="resBox" style="width:120px;padding:8px;border:2px solid #16a34a;margin-top:8px;">Resizable</div>
<script>
  $(function () {
    $('#widerBtn').on('click', function () {
      const $b = $('#resBox');
      $b.width(($b.width() || 120) + 40);
      $('#sizeReadout').text('outerWidth: ' + $b.outerWidth() + 'px');
    });
  });
</script>`,
      hintBn: '`$b.width($b.width() + 40)` সরাসরি নতুন px সেট করে।',
      hintEn: 'Call `$b.width($b.width() + 40)`.',
    },
  },
  'dom-traversing': {
    shortTitleBn: 'DOM Traversing',
    shortTitleEn: 'DOM Traversing',
    exercise: {
      promptBn: 'ক্লিক ইভেন্ট হ্যান্ডলারের ভেতর `.siblings()` ব্যবহার করে শুধু ক্লিক হওয়া `<li>`-কে হাইলাইট করো এবং বাকিগুলো রিসেট করো।',
      promptEn: 'Use `.siblings()` inside a click handler to highlight only the clicked `<li>` and clear its siblings.',
      jqueryExample: `$(this).css('fontWeight', '700').siblings().css('fontWeight', '400');`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="menu"><li>Home</li><li>Docs</li><li>Blog</li></ul>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="menu" style="cursor:pointer;"><li>Home</li><li>Docs</li><li>Blog</li></ul>
<script>
  $(function () {
    $('#menu li').on('click', function () {
      $(this).css({ color: '#16a34a', fontWeight: '700' }).siblings().css({ color: 'inherit', fontWeight: '400' });
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.children()` এবং `.find()`-এর মধ্যে মূল পার্থক্য কী?',
          questionEn: 'What is the main difference between `.children()` and `.find()`?',
          explanationBn: '`.children()` শুধু ১ ধাপ নিচের সরাসরি চাইল্ড খোঁজে, কিন্তু `.find()` ভেতরের সব গভীরতা (descendants) সার্চ করে।',
          explanationEn: '`.children()` searches only direct child nodes, whereas `.find()` searches all nested descendants.',
          options: [
            { textBn: '.children() শুধু সরাসরি সন্তান দেখে, .find() সব গভীরতা দেখে', textEn: '.children() checks direct children only; .find() checks all descendants', isCorrect: true },
            { textBn: '.find() শুধু প্যারেন্টের দিকে যায়', textEn: '.find() walks upward to parents', isCorrect: false },
            { textBn: 'দুটো একদমই একই কাজ করে', textEn: 'They are completely identical', isCorrect: false },
            { textBn: '.children() শুধু বাটন সিলেক্ট করে', textEn: '.children() only returns buttons', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি টেবিল সারির Delete বাটনে ক্লিক করলে `closest("tr")` ব্যবহার করে পুরো সারি হাইলাইট বা রিমুভ করো।',
      briefEn: 'Remove the parent `<tr>` cleanly using `.closest("tr")` when any row button is clicked.',
      tasksBn: ['`.del-row` ক্লিকে `$(this).closest("tr").remove()` চালাও।', 'সর্বদা কমপক্ষে হেডার সারি অক্ষত রাখো।'],
      tasksEn: ['Wire `.del-row` clicks.', 'Call `$(this).closest("tr").remove()`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<table>
  <tr><td>HTML</td><td><button class="del-row" type="button">Remove</button></td></tr>
  <tr><td>jQuery</td><td><button class="del-row" type="button">Remove</button></td></tr>
</table>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<table>
  <tr><td>HTML</td><td><button class="del-row" type="button">Remove</button></td></tr>
  <tr><td>jQuery</td><td><button class="del-row" type="button">Remove</button></td></tr>
</table>
<script>
  $(function () {
    $('table').on('click', '.del-row', function () {
      $(this).closest('tr').remove();
    });
  });
</script>`,
      hintBn: 'টেবিলের ওপর ডেলিগেট করে `$(this).closest("tr").remove()` লিখো।',
      hintEn: 'Delegate on `table` and remove `$(this).closest("tr")`.',
    },
  },
  'ajax-intro': {
    shortTitleBn: 'AJAX ও .load()',
    shortTitleEn: 'AJAX & .load()',
    exercise: {
      promptBn: '`$.Deferred()` ব্যবহার করে একটি অ্যাসিনক্রোনাস রেসপন্স তৈরি করো এবং `.done()`-এ স্ক্রিনে দেখাও।',
      promptEn: 'Create a resolved `$.Deferred()` promise and render its result inside `.done()`.',
      jqueryExample: `$.Deferred().resolve('Data Ready').done(txt => $('#out').text(txt));`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="loadBtn" type="button">Load Mock</button>
<p id="out">Idle</p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="loadBtn" type="button">Load Mock</button>
<p id="out">Idle</p>
<script>
  $(function () {
    $('#loadBtn').on('click', function () {
      const dfd = $.Deferred();
      setTimeout(() => dfd.resolve('Server Notice Loaded!'), 250);
      dfd.promise().done((msg) => $('#out').text(msg));
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.load()` মেথড কলব্যাকে রিকোয়েস্ট সফল হয়েছে কি না তা কোন প্যারামিটার দিয়ে যাচাই করা হয়?',
          questionEn: 'Which callback parameter in `.load(url, fn(res, status, xhr))` indicates success or error?',
          explanationBn: 'দ্বিতীয় প্যারামিটার `status` এর মান `"success"` বা `"error"` হয়ে থাকে।',
          explanationEn: 'The second callback argument `status` receives `"success"` or `"error"`.',
          options: [
            { textBn: 'status ("success" বা "error")', textEn: 'status ("success" or "error")', isCorrect: true },
            { textBn: 'document.cookie', textEn: 'document.cookie', isCorrect: false },
            { textBn: 'window.location', textEn: 'window.location', isCorrect: false },
            { textBn: 'jQuery.fx.off', textEn: 'jQuery.fx.off', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'সিমুলেটেড ফেইলিওর হলে `.fail()` মেথড দিয়ে লাল এরর মেসেজ দেখাও।',
      briefEn: 'Handle both `.done()` and `.fail()` on a `$.Deferred()` mock request.',
      tasksBn: ['Checkbox টিক থাকলে `dfd.reject("Network timeout")` করো।', '`.fail()`-এ লাল রঙে এরর দেখাও।'],
      tasksEn: ['Reject the deferred when `#failMode` is checked.', 'Render error text in `.fail()`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<label><input id="failMode" type="checkbox" /> Simulate Error</label>
<button id="runReq" type="button">Send</button>
<p id="res"></p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<label><input id="failMode" type="checkbox" /> Simulate Error</label>
<button id="runReq" type="button">Send</button>
<p id="res"></p>
<script>
  $(function () {
    $('#runReq').on('click', function () {
      const dfd = $.Deferred();
      if ($('#failMode').prop('checked')) dfd.reject('500 Server Error');
      else dfd.resolve('200 OK: Ready');
      dfd.promise()
        .done((m) => $('#res').text(m).css('color', '#16a34a'))
        .fail((err) => $('#res').text(err).css('color', '#dc2626'));
    });
  });
</script>`,
      hintBn: '`.done(...)` এর সাথে `.fail(...)` চেইন করো।',
      hintEn: 'Chain `.done()` and `.fail()` on `dfd.promise()`.',
    },
  },
  'ajax-get-post': {
    shortTitleBn: '$.get, $.post ও $.ajax',
    shortTitleEn: '$.get / $.post / $.ajax',
    exercise: {
      promptBn: '`#searchForm` সাবমিট আটকে `.serialize()` স্ট্রিংটি স্ক্রিনে প্রিন্ট করো।',
      promptEn: 'Intercept `#searchForm` submit and render its `.serialize()` query string.',
      jqueryExample: `const qs = $(this).serialize();`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<form id="searchForm"><input name="q" value="jquery" /><button type="submit">Serialize</button></form>
<p id="qsOut"></p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<form id="searchForm"><input name="q" value="jquery" /><button type="submit">Serialize</button></form>
<p id="qsOut"></p>
<script>
  $(function () {
    $('#searchForm').on('submit', function (e) {
      e.preventDefault();
      $('#qsOut').text($(this).serialize());
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'সার্ভার থেকে কেবল JSON পাওয়ার আশা থাকলে `$.ajax()` অপশনে কোন প্রপার্টি সেট করা হয়?',
          questionEn: 'Which `$.ajax()` setting tells jQuery to parse the response strictly as JSON?',
          explanationBn: '`dataType: "json"` সেট করলে jQuery স্বয়ংক্রিয়ভাবে রেসপন্স JSON হিসেবে পার্স করে দেয়।',
          explanationEn: 'Setting `dataType: "json"` instructs jQuery to parse the server response into a JS value.',
          options: [
            { textBn: "dataType: 'json'", textEn: "dataType: 'json'", isCorrect: true },
            { textBn: "method: 'JSON'", textEn: "method: 'JSON'", isCorrect: false },
            { textBn: "parseMode: true", textEn: "parseMode: true", isCorrect: false },
            { textBn: "charset: 'json'", textEn: "charset: 'json'", isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'জাভাস্ক্রিপ্ট অবজেক্টকে URL query string-এ রূপান্তর করতে `$.param()` ব্যবহার করো।',
      briefEn: 'Serialize a filter object into a URL query string with `$.param()`.',
      tasksBn: ['`{ track: "jquery", page: 2 }` অবজেক্টটি `$.param()`-এ পাস করো।', 'পুরো URL `/api/lessons?...` স্ক্রিনে দেখাও।'],
      tasksEn: ['Pass `{ track: "jquery", page: 2 }` to `$.param()`.', 'Render `/api/lessons?...` inside `#urlPreview`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="buildUrl" type="button">Build API URL</button>
<p id="urlPreview"></p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="buildUrl" type="button">Build API URL</button>
<p id="urlPreview"></p>
<script>
  $(function () {
    $('#buildUrl').on('click', function () {
      const qs = $.param({ track: 'jquery', page: 2 });
      $('#urlPreview').text('/api/lessons?' + qs);
    });
  });
</script>`,
      hintBn: '`$.param(obj)` স্ট্রিং রিটার্ন করে যেমন `track=jquery&page=2`।',
      hintEn: '`$.param(obj)` returns a URL-encoded query string.',
    },
  },
  'noconflict-misc': {
    shortTitleBn: 'noConflict ও Utilities',
    shortTitleEn: 'noConflict & Utilities',
    exercise: {
      promptBn: '`$.each()` দিয়ে প্রদত্ত অ্যারের সব কোর্সের নাম `<ul>`-এ দেখাও।',
      promptEn: 'Use `$.each()` over an array of course names to populate `#list`.',
      jqueryExample: `$.each(['HTML', 'CSS', 'jQuery'], (i, name) => $('<li></li>').text(name).appendTo('#list'));`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="list"></ul>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="list"></ul>
<script>
  $(function () {
    $.each(['HTML', 'CSS', 'jQuery'], function (_, name) {
      $('<li></li>').text(name).appendTo('#list');
    });
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`$.noConflict()` কল করার পর jQuery-র পূর্ণ ফাংশন নাম কী হিসেবে থাকে?',
          questionEn: 'After calling `$.noConflict()`, which global identifier always points to jQuery?',
          explanationBn: '`$` মুক্ত হলেও গ্লোবাল `jQuery` অবজেক্টটি সবসময় সচল থাকে।',
          explanationEn: 'Even after releasing `$`, the global `jQuery` identifier remains intact.',
          options: [
            { textBn: 'jQuery', textEn: 'jQuery', isCorrect: true },
            { textBn: '$jqOnly', textEn: '$jqOnly', isCorrect: false },
            { textBn: '__$', textEn: '__$', isCorrect: false },
            { textBn: 'window.dom', textEn: 'window.dom', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি তালিকা থেকে `.filter()` ব্যবহার করে যেসব আইটেমে `"Pro"` শব্দটি আছে শুধু সেগুলো সবুজ রঙে দেখাও।',
      briefEn: 'Use `.filter()` to style only list items containing the word `"Pro"`.',
      tasksBn: ['`#plans li` সিলেক্ট করো।', '`.filter()` দিয়ে টেক্সটে `"Pro"` থাকা আইটেম হাইলাইট করো।'],
      tasksEn: ['Select `#plans li`.', 'Use `.filter()` to highlight items containing `"Pro"`.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="plans"><li>Starter</li><li>Pro Team</li><li>Free</li><li>Pro Enterprise</li></ul>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="plans"><li>Starter</li><li>Pro Team</li><li>Free</li><li>Pro Enterprise</li></ul>
<script>
  $(function () {
    $('#plans li').filter(function () {
      return $(this).text().includes('Pro');
    }).css({ color: '#16a34a', fontWeight: '700' });
  });
</script>`,
      hintBn: '`.filter(function () { return $(this).text().includes("Pro"); })` লিখো।',
      hintEn: 'Return `$(this).text().includes("Pro")` inside `.filter()`.',
    },
  },
  'plugins-modern-migration': {
    shortTitleBn: 'Plugins ও Migration',
    shortTitleEn: 'Plugins & Migration',
    exercise: {
      promptBn: '`$.fn.pulseWarn` নামে একটি কাস্টম প্লাগইন তৈরি করে `.alert`-এ চালাও।',
      promptEn: 'Create a chainable `$.fn.pulseWarn` plugin that styles `.alert` and returns `this`.',
      jqueryExample: `$.fn.pulseWarn = function () { return this.css('color', '#dc2626'); };`,
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<p class="alert">Low disk space!</p>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<p class="alert">Low disk space!</p>
<script>
  $.fn.pulseWarn = function () {
    return this.css({ color: '#dc2626', fontWeight: '700' });
  };
  $(function () {
    $('.alert').pulseWarn().fadeOut(150).fadeIn(200);
  });
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'jQuery-র `$(".btn")`-এর সরাসরি আধুনিক Vanilla JS বিকল্প কোনটি?',
          questionEn: 'What is the modern Vanilla JavaScript equivalent of `$(".btn")`?',
          explanationBn: '`document.querySelectorAll(".btn")` সব ম্যাচ করা `.btn` এলিমেন্টের NodeList দেয়।',
          explanationEn: '`document.querySelectorAll(".btn")` returns all matching elements natively.',
          options: [
            { textBn: "document.querySelectorAll('.btn')", textEn: "document.querySelectorAll('.btn')", isCorrect: true },
            { textBn: "document.getElementById('.btn')", textEn: "document.getElementById('.btn')", isCorrect: false },
            { textBn: "window.find('.btn')", textEn: "window.find('.btn')", isCorrect: false },
            { textBn: "navigator.query('.btn')", textEn: "navigator.query('.btn')", isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি চেইনেবল `$.fn.markDone` প্লাগইন তৈরি করো যা লেখার শুরুতে চেকমার্ক (`✓ `) যোগ করে সবুজ স্টাইল দেবে।',
      briefEn: 'Build a chainable `$.fn.markDone` plugin that appends a checkmark and toggles green styling.',
      tasksBn: ['`$.fn.markDone` সংজ্ঞায়িত করে `return this` দাও।', 'ক্লিকে `.task` আইটেমে `markDone()` চালাও।'],
      tasksEn: ['Define `$.fn.markDone` returning `this`.', 'Apply `.markDone()` on button click.'],
      starterHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div class="task">Deploy site</div>
<button id="doneBtn" type="button" style="margin-top:8px;">Mark Done</button>`,
      solutionHtml: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div class="task">Deploy site</div>
<button id="doneBtn" type="button" style="margin-top:8px;">Mark Done</button>
<script>
  $.fn.markDone = function () {
    return this.css({ color: '#16a34a', fontWeight: '700' }).prepend('✓ ');
  };
  $(function () {
    $('#doneBtn').on('click', () => $('.task').markDone());
  });
</script>`,
      hintBn: 'প্লাগইনের ভেতর `return this.css(...).prepend("✓ ")` দাও।',
      hintEn: 'Return `this.css(...).prepend("✓ ")` from `$.fn.markDone`.',
    },
  },
}
