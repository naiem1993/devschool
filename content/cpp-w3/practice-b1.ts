import type { CppPracticeDef } from './types'

export const CPP_PRACTICE_B1: Record<string, CppPracticeDef> = {
  'intro-setup': {
    shortTitleBn: 'Intro ও g++ Setup',
    shortTitleEn: 'Intro & g++ Setup',
    exercise: {
      promptBn: '`g++` কমান্ডে `-std=c++20` ও `-Wall -Wextra` ফ্ল্যাগ যুক্ত করে পূর্ণাঙ্গ কম্পাইল কমান্ড বানাও।',
      promptEn: 'Build a complete C++20 `g++` command with strict warnings enabled.',
      cppExample: `g++ -std=c++20 -Wall -Wextra hello.cpp -o hello && ./hello`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="gnIn" value="hello" oninput="genGpp()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="gnOut"></pre>
</div>
<script>function genGpp() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="gnIn" value="hello" oninput="genGpp()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="gnOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function genGpp() {
    const f = (document.getElementById('gnIn').value.trim() || 'main').replace(/\\.cpp$/i, '');
    document.getElementById('gnOut').textContent = 'g++ -std=c++20 -Wall -Wextra ' + f + '.cpp -o ' + f + ' && ./' + f;
  }
  genGpp();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++ প্রোগ্রামকে সর্বোচ্চ পারফরম্যান্সে অপটিমাইজ করতে `g++`-এ সাধারণত কোন ফ্ল্যাগটি ব্যবহার করা হয়?',
          questionEn: 'Which `g++` optimization flag is commonly enabled for release/CP builds?',
          explanationBn: '`-O2` কম্পাইলার অপটিমাইজেশন চালু করে দ্রুত মেশিন কোড তৈরি করে।',
          explanationEn: '`-O2` enables standard high-performance optimizations without excessive compile time.',
          options: [
            { textBn: '-O2', textEn: '-O2', isCorrect: true },
            { textBn: '-E', textEn: '-E', isCorrect: false },
            { textBn: '-c', textEn: '-c', isCorrect: false },
            { textBn: '-g', textEn: '-g', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি C vs C++ তুলনা কার্ড এক্সপ্লোরার বানাও যেখানে প্রতিটি ফিচারে ক্লিক করলে আধুনিক C++ বিকল্পটি দেখাবে।',
      briefEn: 'Create a C-to-C++ quick upgrade explorer mapping C idioms to modern C++20 equivalents.',
      tasksBn: [
        'I/O, Strings, Dynamic Array ও Memory বাটন রাখো।',
        'প্রতিটিতে ক্লিক করলে C বনাম আধুনিক C++ দেখিয়ে দাও।',
      ],
      tasksEn: [
        'Add buttons for I/O, Strings, Dynamic Array, and Memory.',
        'Display the C idiom side-by-side with the idiomatic C++20 replacement.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="cmpC('io')">I/O</button>
  <pre id="ccOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="cmpC('io')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">I/O</button>
    <button type="button" onclick="cmpC('str')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">Strings</button>
    <button type="button" onclick="cmpC('arr')" style="padding:4px 8px;background:#0284c7;color:#fff;border:none;border-radius:4px;cursor:pointer;">Arrays</button>
    <button type="button" onclick="cmpC('mem')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">Memory</button>
  </div>
  <pre id="ccOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const UPG = {
    io:  'C: printf/scanf\\nC++20: std::cout / std::cin',
    str: 'C: char[] + <string.h>\\nC++20: std::string',
    arr: 'C: malloc/realloc arrays\\nC++20: std::vector<T>',
    mem: 'C: malloc() / free()\\nC++20: std::unique_ptr<T> (RAII)'
  };
  function cmpC(k) { document.getElementById('ccOut').textContent = UPG[k]; }
  cmpC('io');
</script>`,
      hintBn: 'কী-ভ্যালু ম্যাপ ব্যবহার করে ক্লিক করা ফিচারের তুলনা দেখাও।',
      hintEn: 'Use a lookup object mapping each feature key to its C vs C++20 summary.',
    },
  },
  'syntax-cout-cin': {
    shortTitleBn: 'cout, cin ও Namespaces',
    shortTitleEn: 'cout, cin & Namespaces',
    exercise: {
      promptBn: '`std::cout <<` দিয়ে এক লাইনে নাম, বয়স ও শহরের একটি সুন্দর ফরম্যাটেড পরিচয় প্রিন্ট করো।',
      promptEn: 'Chain `std::cout <<` insertions to output a formatted profile card line.',
      cppExample: `std::cout << name << " | Age: " << age << " | City: " << city << '\\n';`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="printCard()">Print</button>
  <pre id="cdOut"></pre>
</div>
<script>function printCard() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
    <input id="pNm" value="Nadia" style="width:90px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="pAge" value="21" style="width:50px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <input id="pCt" value="Sylhet" style="width:90px;padding:4px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:4px;" />
    <button type="button" onclick="printCard()" style="padding:4px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">Print</button>
  </div>
  <pre id="cdOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function printCard() {
    document.getElementById('cdOut').textContent =
      document.getElementById('pNm').value + ' | Age: ' +
      document.getElementById('pAge').value + ' | City: ' +
      document.getElementById('pCt').value;
  }
  printCard();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C++ প্রোগ্রামের হেডার ফাইলে `using namespace std;` এড়িয়ে চলা ভালো কেন?',
          questionEn: 'Why should `using namespace std;` be avoided in header files?',
          explanationBn: 'এটি ওই হেডার ইনক্লুড করা সব ফাইলে নাম সংঘাতের (name collision) ঝুঁকি তৈরি করে।',
          explanationEn: 'It pollutes the global scope of every file that includes the header, risking collisions.',
          options: [
            { textBn: 'নাম সংঘাত (name collision) ঘটায়', textEn: 'Causes name collisions in includers', isCorrect: true },
            { textBn: 'কোড সাইজ ১০ গুণ করে', textEn: 'Makes binaries 10x larger', isCorrect: false },
            { textBn: 'std::cout বন্ধ করে দেয়', textEn: 'Disables std::cout', isCorrect: false },
            { textBn: 'কম্পাইল হয় না', textEn: 'Always fails to compile', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `std::cout` বনাম `std::cerr` স্ট্রিম রাউটার সিমুলেটর বানাও।',
      briefEn: 'Build a stream splitter routing normal messages to `std::cout` and errors to `std::cerr`.',
      tasksBn: [
        'Message ও Log Type (`stdout` / `stderr`) সিলেক্টর রাখো।',
        'সংশ্লিষ্ট স্ট্রিম লগে মেসেজটি পাঠিয়ে দেখাও।',
      ],
      tasksEn: [
        'Add a message input and stream selector (`std::cout` vs `std::cerr`).',
        'Append each emitted line to its matching output pane.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="emitMsg('cout')">Emit cout</button>
  <pre id="rtOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="emTxt" value="Process active" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="emitMsg('cout')" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">cout</button>
    <button type="button" onclick="emitMsg('cerr')" style="padding:5px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">cerr</button>
  </div>
  <pre id="rtOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const outLog = [];
  function emitMsg(s) {
    outLog.push('[std::' + s + '] ' + document.getElementById('emTxt').value);
    document.getElementById('rtOut').textContent = outLog.slice(-5).join('\\n');
  }
  emitMsg('cout');
</script>`,
      hintBn: 'দুটি বাটন থেকে একই হ্যান্ডলারে স্ট্রিমের নাম পাঠিয়ে লগ করো।',
      hintEn: 'Pass the stream label into a shared append helper.',
    },
  },
  'variables-datatypes': {
    shortTitleBn: 'Variables ও auto',
    shortTitleEn: 'Variables & auto',
    exercise: {
      promptBn: 'কোন ভ্যালুটি `int x{...}` brace initialization-এ নিরাপদ আর কোনটি narrowing এরর দেবে তা পরীক্ষা করো।',
      promptEn: 'Test whether sample initializers pass C++ brace initialization (`int x{val}`) or trigger narrowing errors.',
      cppExample: `int ok{42};       // OK!
// int bad{3.14}; // Error: narrowing conversion`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="brIn" value="42" oninput="chkBrace()" />
  <pre id="brOut"></pre>
</div>
<script>function chkBrace() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="brIn" value="3.14" oninput="chkBrace()" style="width:120px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="brOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkBrace() {
    const t = document.getElementById('brIn').value.trim();
    const isInt = /^-?\\d+$/.test(t);
    document.getElementById('brOut').textContent = isInt
      ? 'int x{' + t + '}; -> OK (exact integer fit!)'
      : 'int x{' + t + '}; -> COMPILE ERROR: narrowing conversion blocked!';
  }
  chkBrace();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`auto total = 10 + 2.5;` লিখলে `total`-এর নির্ণীত টাইপ কী হবে?',
          questionEn: 'What type does `auto` deduce for `auto total = 10 + 2.5;`?',
          explanationBn: '`int` ও `double` যোগ করলে ফলাফল `double` হয়, তাই `auto` টাইপ হবে `double`।',
          explanationEn: 'Adding `int` and `double` yields a `double`, so `auto` deduces `double`.',
          options: [
            { textBn: 'double', textEn: 'double', isCorrect: true },
            { textBn: 'int', textEn: 'int', isCorrect: false },
            { textBn: 'char', textEn: 'char', isCorrect: false },
            { textBn: 'bool', textEn: 'bool', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `sizeof` C++ ডেটা টাইপ রেফারেন্স কার্ড বানাও যাতে প্রতিটি টাইপ ক্লিক করলে বাইট সাইজ ও রেঞ্জ দেখায়।',
      briefEn: 'Build an interactive C++ primitive type card displaying typical sizes and ranges.',
      tasksBn: [
        '`bool`, `char`, `int`, `long long`, `double` বাটন রাখো।',
        'ক্লিক করলে বাইট সাইজ ও ব্যবহারের পরামর্শ দেখাও।',
      ],
      tasksEn: [
        'Add buttons for `bool`, `char`, `int`, `long long`, and `double`.',
        'Show byte size and common use cases on click.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="tyInfo('ll')">long long</button>
  <pre id="tiOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
    <button type="button" onclick="tyInfo('bool')" style="padding:4px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;">bool</button>
    <button type="button" onclick="tyInfo('char')" style="padding:4px 8px;background:#0f766e;color:#fff;border:none;border-radius:4px;cursor:pointer;">char</button>
    <button type="button" onclick="tyInfo('int')" style="padding:4px 8px;background:#0284c7;color:#fff;border:none;border-radius:4px;cursor:pointer;">int</button>
    <button type="button" onclick="tyInfo('ll')" style="padding:4px 8px;background:#6d28d9;color:#fff;border:none;border-radius:4px;cursor:pointer;">long long</button>
    <button type="button" onclick="tyInfo('dbl')" style="padding:4px 8px;background:#b45309;color:#fff;border:none;border-radius:4px;cursor:pointer;">double</button>
  </div>
  <pre id="tiOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const T = {
    bool: 'sizeof(bool) = 1B | Values: true / false',
    char: 'sizeof(char) = 1B | Single ASCII character',
    int:  'sizeof(int) = 4B | ~-2.1e9 to +2.1e9',
    ll:   'sizeof(long long) = 8B | ~±9.2e18 (must-use in CP!)',
    dbl:  'sizeof(double) = 8B | ~15-17 decimal digits precision'
  };
  function tyInfo(k) { document.getElementById('tiOut').textContent = T[k]; }
  tyInfo('ll');
</script>`,
      hintBn: 'প্রতিযোগিতামূলক প্রোগ্রামিংয়ে বড় সংখ্যার জন্য `long long` হাইলাইট করো।',
      hintEn: 'Highlight `long long` as the go-to type when integers can exceed `2e9`.',
    },
  },
  'operators-strings': {
    shortTitleBn: 'Operators ও std::string',
    shortTitleEn: 'Operators & std::string',
    exercise: {
      promptBn: 'একটি `std::string`-এর অক্ষরগুলোকে বড় হাতের (uppercase) এবং উল্টে (reverse) দেখানোর টুল বানাও।',
      promptEn: 'Transform a `std::string` to uppercase and reverse order.',
      cppExample: `std::reverse(s.begin(), s.end());`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="trStr" value="DevSchool" oninput="xformStr()" />
  <pre id="xfOut"></pre>
</div>
<script>function xformStr() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="trStr" value="DevSchool" oninput="xformStr()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="xfOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function xformStr() {
    const s = document.getElementById('trStr').value;
    document.getElementById('xfOut').textContent =
      'Upper:    ' + s.toUpperCase() + '\\nReversed: ' + s.split('').reverse().join('') + '\\n.size():  ' + s.length;
  }
  xformStr();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`std::cin >> x;` চালানোর পরে `std::getline()` ব্যবহারের সময় আগের `\\n` বাদ দিতে কী ব্যবহার করা হয়?',
          questionEn: 'What consumes leftover newlines before `std::getline()` after `std::cin >> x;`?',
          explanationBn: '`std::cin >> std::ws` সব অগ্রবর্তী whitespace ও newline পরিষ্কার করে দেয়।',
          explanationEn: 'Pass `std::cin >> std::ws` into `std::getline` to discard leading whitespace and newlines.',
          options: [
            { textBn: 'std::cin >> std::ws', textEn: 'std::cin >> std::ws', isCorrect: true },
            { textBn: 'std::endl', textEn: 'std::endl', isCorrect: false },
            { textBn: 'std::clear()', textEn: 'std::clear()', isCorrect: false },
            { textBn: 'std::flush', textEn: 'std::flush', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Username Formatter বানাও যা পুরো নাম (`std::getline`) থেকে স্পেস বাদ দিয়ে ছোট হাতের ইউজারহ্যান্ডেল তৈরি করবে।',
      briefEn: 'Build a username handle generator turning a full name into a lowercase `@handle`.',
      tasksBn: [
        'স্পেসসহ পুরো নাম ইনপুট নাও।',
        'স্পেসকে `_` দিয়ে বদলে ছোট হাতের `@handle` দেখাও।',
      ],
      tasksEn: [
        'Accept a full name with spaces.',
        'Trim, lowercase, and replace spaces with underscores prefixed by `@`.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="uhIn" value="Rafi Hasan" oninput="mkHandle()" />
  <pre id="uhOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="uhIn" value="Rafi Hasan" oninput="mkHandle()" style="width:100%;box-sizing:border-box;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="uhOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function mkHandle() {
    const h = document.getElementById('uhIn').value.trim().toLowerCase().replace(/\\s+/g, '_');
    document.getElementById('uhOut').textContent = h ? '@' + h + ' (.size()=' + (h.length + 1) + ')' : 'Enter a name...';
  }
  mkHandle();
</script>`,
      hintBn: '`.trim().toLowerCase().replace(/\\s+/g, "_")` ব্যবহার করো।',
      hintEn: 'Trim whitespace, lowercase, and replace spaces with underscores.',
    },
  },
}
