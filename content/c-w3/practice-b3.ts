import type { CPracticeDef } from './types'

export const C_PRACTICE_B3: Record<string, CPracticeDef> = {
  'arrays-2d': {
    shortTitleBn: '2D Arrays ও Matrices',
    shortTitleEn: '2D Arrays & Matrices',
    exercise: {
      promptBn: 'একটি 3×3 ম্যাট্রিক্সের প্রধান কর্ণের (main diagonal: `r == c`) যোগফল বের করো।',
      promptEn: 'Compute the sum of the main diagonal (`r == c`) of a 3×3 matrix.',
      cExample: `int sum = 0;
for (int i = 0; i < 3; i++) {
    sum += m[i][i];
}
printf("Diagonal sum = %d\\n", sum);`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="calcDiag()">Sum Diagonal</button>
  <pre id="diagOut"></pre>
</div>
<script>function calcDiag() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="calcDiag()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Sum Diagonal</button>
  <pre id="diagOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">Matrix: [[2,4,6],[1,5,9],[3,7,8]]</pre>
</div>
<script>
  function calcDiag() {
    const m = [[2,4,6],[1,5,9],[3,7,8]];
    let sum = 0;
    const picked = [];
    for (let i = 0; i < 3; i++) { sum += m[i][i]; picked.push(m[i][i]); }
    document.getElementById('diagOut').textContent =
      'Diagonal: ' + picked.join(' + ') + ' = ' + sum;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C ভাষায় 2D অ্যারে মেমোরিতে কোন ক্রমে সংরক্ষিত থাকে?',
          questionEn: 'In what memory order does C store 2D arrays?',
          explanationBn: 'C সবসময় **row-major order**-এ (একটি সারির পর পরের সারি) মেমোরিতে ডেটা রাখে।',
          explanationEn: 'C stores 2D arrays in row-major order, laying out each complete row contiguously.',
          options: [
            { textBn: 'Row-major order', textEn: 'Row-major order', isCorrect: true },
            { textBn: 'Column-major order', textEn: 'Column-major order', isCorrect: false },
            { textBn: 'Random hash order', textEn: 'Random hash order', isCorrect: false },
            { textBn: 'Linked list order', textEn: 'Linked list order', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি 2×3 ম্যাট্রিক্সকে 3×2 ম্যাট্রিক্সে রূপান্তর (Transpose) করে দেখাও।',
      briefEn: 'Build a transpose viewer flipping a 2×3 matrix into a 3×2 matrix.',
      tasksBn: [
        'মূল 2×3 ম্যাট্রিক্সটি প্রদর্শন করো।',
        'Transpose বাটনে ক্লিক করলে `t[c][r] = m[r][c]` করে 3×2 ম্যাট্রিক্স দেখাও।',
      ],
      tasksEn: [
        'Display the original 2×3 matrix.',
        'Transpose it into a 3×2 matrix using `t[c][r] = m[r][c]`.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="doTr()">Transpose</button>
  <pre id="trOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="doTr()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Transpose 2x3 -&gt; 3x2</button>
  <pre id="trOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const orig = [[1, 2, 3], [4, 5, 6]];
  function doTr() {
    const t = [];
    for (let c = 0; c < 3; c++) t.push([orig[0][c], orig[1][c]]);
    document.getElementById('trOut').textContent =
      'Original (2x3):\\n' + orig.map(r => r.join('  ')).join('\\n') +
      '\\n\\nTransposed (3x2):\\n' + t.map(r => r.join('  ')).join('\\n');
  }
  doTr();
</script>`,
      hintBn: 'সারি ও কলামের ইনডেক্স অদলবদল করে `t[c][r] = m[r][c]` বসাও।',
      hintEn: 'Swap row and column indices when copying into the transposed array.',
    },
  },
  'strings-basics': {
    shortTitleBn: 'C Strings',
    shortTitleEn: 'C Strings',
    exercise: {
      promptBn: 'একটি স্ট্রিংয়ে মোট কয়টি স্বরবর্ণ (`a, e, i, o, u`) আছে তা `\\0` না পাওয়া পর্যন্ত লুপ চালিয়ে গণনা করো।',
      promptEn: 'Count vowels (`a, e, i, o, u`) by looping until the null terminator `\\0`.',
      cExample: `int count = 0;
for (int i = 0; s[i] != '\\0'; i++) {
    char c = (char)tolower((unsigned char)s[i]);
    if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') count++;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="vwIn" value="Programming" oninput="cntV()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="vwOut"></pre>
</div>
<script>function cntV() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="vwIn" value="Programming" oninput="cntV()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="vwOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function cntV() {
    const s = document.getElementById('vwIn').value;
    let c = 0;
    for (let i = 0; i < s.length; i++) {
      if ('aeiou'.includes(s[i].toLowerCase())) c++;
    }
    document.getElementById('vwOut').textContent = 'Vowels in "' + s + '": ' + c + ' (stopped at \\\\0)';
  }
  cntV();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ডিক্লেয়ারেশনটি স্ট্রিংয়ের অক্ষর নিরাপদে পরিবর্তন করতে দেয়?',
          questionEn: 'Which declaration lets you safely mutate characters in a C string?',
          explanationBn: '`char s[] = "Hello";` স্ট্যাকে পরিবর্তনযোগ্য কপি তৈরি করে; `char *s` স্ট্রিং লিটারাল read-only।',
          explanationEn: 'A `char[]` array creates a writable copy, whereas string literals are read-only.',
          options: [
            { textBn: 'char s[] = "Hello";', textEn: 'char s[] = "Hello";', isCorrect: true },
            { textBn: 'const char *s = "Hello";', textEn: 'const char *s = "Hello";', isCorrect: false },
            { textBn: 'char *s = "Hello";', textEn: 'char *s = "Hello";', isCorrect: false },
            { textBn: 'int s = "Hello";', textEn: 'int s = "Hello";', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Palindrome পরীক্ষক বানাও যা সামনে ও পেছন থেকে অক্ষর মিলিয়ে বলে শব্দটি palindrome কিনা (যেমন `level`)।',
      briefEn: 'Build a palindrome checker comparing characters from both ends toward the middle.',
      tasksBn: [
        'টেক্সট ইনপুট নাও।',
        'বাম ও ডান ইনডেক্স দিয়ে মিলিয়ে Palindrome বা Not Palindrome দেখাও।',
      ],
      tasksEn: [
        'Read a word input.',
        'Compare mirrored indices from start and end to report Palindrome status.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="palIn" value="level" oninput="chkPal()" />
  <pre id="palOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="palIn" value="level" oninput="chkPal()" style="padding:5px 8px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="palOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkPal() {
    const s = document.getElementById('palIn').value.trim().toLowerCase();
    let ok = s.length > 0;
    for (let i = 0, j = s.length - 1; i < j; i++, j--) {
      if (s[i] !== s[j]) { ok = false; break; }
    }
    document.getElementById('palOut').textContent = '"' + s + '" -> ' + (ok ? 'Palindrome!' : 'Not a palindrome');
  }
  chkPal();
</script>`,
      hintBn: 'দুটি ইনডেক্স `i = 0` এবং `j = len - 1` নিয়ে মাঝামাঝি পর্যন্ত তুলনা করো।',
      hintEn: 'Walk two indices inward until `i >= j`.',
    },
  },
  'string-functions': {
    shortTitleBn: '<string.h> Functions',
    shortTitleEn: '<string.h> Functions',
    exercise: {
      promptBn: '`strcmp()` ব্যবহার করে পাসওয়ার্ড যাচাই করো এবং ভুল হলে সতর্কবার্তা দেখাও।',
      promptEn: 'Validate an entered passcode against `"dev2027"` using `strcmp() == 0` semantics.',
      cExample: `if (strcmp(input, "dev2027") == 0) {
    printf("Access granted\\n");
} else {
    printf("Denied\\n");
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="pwIn" value="dev2027" />
  <button type="button" onclick="chkPw()">Verify</button>
  <pre id="pwOut"></pre>
</div>
<script>function chkPw() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="pwIn" value="dev2027" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="chkPw()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Verify</button>
  </div>
  <pre id="pwOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function chkPw() {
    const val = document.getElementById('pwIn').value;
    const eq = val === 'dev2027';
    document.getElementById('pwOut').textContent = eq
      ? 'strcmp() == 0 -> Access granted!'
      : 'strcmp() != 0 -> Access denied!';
  }
  chkPw();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C-তে `if (str1 == str2)` লিখলে আসলে কী তুলনা করা হয়?',
          questionEn: 'What does `if (str1 == str2)` actually compare in C?',
          explanationBn: 'এটি স্ট্রিংয়ের অক্ষর নয়, বরং দুটি অ্যারের মেমোরি ঠিকানা (pointers) তুলনা করে!',
          explanationEn: 'It compares pointer addresses rather than string contents—always use `strcmp()`.',
          options: [
            { textBn: 'তাদের মেমোরি ঠিকানা (addresses)', textEn: 'Their memory addresses', isCorrect: true },
            { textBn: 'তাদের সব অক্ষর', textEn: 'Their characters', isCorrect: false },
            { textBn: 'তাদের দৈর্ঘ্য', textEn: 'Their lengths', isCorrect: false },
            { textBn: 'ASCII যোগফল', textEn: 'ASCII sums', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি `snprintf` ফরম্যাটার বানাও যেখানে বাফারের সর্বোচ্চ দৈর্ঘ্য (`bufSize`) বদলালে টেক্সট নিরাপদে ট্রাঙ্কেট হয়ে `\\0` সহ দেখাবে।',
      briefEn: 'Build an `snprintf` truncation simulator showing how `bufSize` caps output safely.',
      tasksBn: [
        'নাম ও বাফার সাইজ (4–24) নিয়ন্ত্রণের ব্যবস্থা রাখো।',
        'সর্বোচ্চ `bufSize - 1` অক্ষর + `\\0` রেখে আউটপুট দেখাও।',
      ],
      tasksEn: [
        'Let users type a name and pick a buffer size (`4`–`24`).',
        'Cap output to `bufSize - 1` characters to preserve the null terminator.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="snName" value="Bangladesh" oninput="simSn()" />
  <input id="snSz" type="range" min="4" max="24" value="12" oninput="simSn()" />
  <pre id="snOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="snName" value="Bangladesh" oninput="simSn()" style="width:100%;box-sizing:border-box;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;margin-bottom:6px;" />
  <label style="font-size:12px;">Buffer size: <strong id="szLbl">12</strong> bytes</label>
  <input id="snSz" type="range" min="4" max="24" value="12" oninput="simSn()" style="vertical-align:middle;margin-left:6px;" />
  <pre id="snOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simSn() {
    const name = document.getElementById('snName').value;
    const sz = Number(document.getElementById('snSz').value);
    document.getElementById('szLbl').textContent = sz;
    const full = 'Hi, ' + name + '!';
    const out = full.slice(0, sz - 1);
    document.getElementById('snOut').textContent =
      'snprintf(buf, ' + sz + ', "Hi, %s!", name)\\n' +
      'Stored: "' + out + '\\\\0" (' + out.length + ' chars + 1 null)';
  }
  simSn();
</script>`,
      hintBn: 'সবসময় `full.slice(0, sz - 1)` করে ১ বাইট `\\0`-এর জন্য রাখো।',
      hintEn: 'Reserve 1 byte for `\\0` by slicing to `sz - 1`.',
    },
  },
  'user-input-scanf': {
    shortTitleBn: 'User Input ও Safety',
    shortTitleEn: 'User Input & Safety',
    exercise: {
      promptBn: 'একটি ইনপুট ভ্যালিডেটর বানাও যা `scanf("%d", &n) == 1` সফল কিনা পরীক্ষা করে দেখাবে।',
      promptEn: 'Simulate `scanf("%d", &n)` return-value validation on user-entered text.',
      cExample: `if (scanf("%d", &age) != 1) {
    printf("Please enter digits only!\\n");
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="scTxt" value="42" oninput="simSc()" />
  <pre id="scRes"></pre>
</div>
<script>function simSc() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="scTxt" value="42" oninput="simSc()" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="scRes" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function simSc() {
    const t = document.getElementById('scTxt').value.trim();
    const ok = /^-?\\d+$/.test(t);
    document.getElementById('scRes').textContent = ok
      ? 'scanf returned 1 -> Parsed int: ' + Number(t)
      : 'scanf returned 0 -> Invalid integer input! Flush buffer.';
  }
  simSc();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C11 স্ট্যান্ডার্ড থেকে নিরাপত্তার কারণে কোন ইনপুট ফাংশনটি পুরোপুরি বাদ দেওয়া হয়েছে?',
          questionEn: 'Which input function was completely removed in C11 for causing buffer overflows?',
          explanationBn: '`gets()` বাফারের সীমা পরীক্ষা করে না, তাই C11-এ এটি অপসারিত হয়েছে।',
          explanationEn: '`gets()` cannot bound input length and was removed from the C11 standard.',
          options: [
            { textBn: 'gets()', textEn: 'gets()', isCorrect: true },
            { textBn: 'fgets()', textEn: 'fgets()', isCorrect: false },
            { textBn: 'getchar()', textEn: 'getchar()', isCorrect: false },
            { textBn: 'printf()', textEn: 'printf()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি সাইনআপ ফর্ম সিমুলেটর বানাও যা নাম (`fgets`) ও বয়স (`scanf == 1`) একসাথে যাচাই করে সারাংশ প্রিন্ট করবে।',
      briefEn: 'Build a signup prompt simulator validating both name (`fgets`) and numeric age (`scanf`).',
      tasksBn: [
        'নাম ও বয়সের ইনপুট নাও।',
        'উভয় ইনপুট বৈধ হলে পরিষ্কার সারাংশ দেখাও, নচেৎ নির্দিষ্ট এরর মেসেজ দেখাও।',
      ],
      tasksEn: [
        'Capture full name and age inputs.',
        'Validate non-empty name and integer age (1–120), showing clear feedback.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="valForm()">Submit</button>
  <pre id="vfOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
    <input id="vfName" value="Ayesha Karim" placeholder="Full name" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="vfAge" value="22" placeholder="Age" style="width:65px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="valForm()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Validate</button>
  </div>
  <pre id="vfOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function valForm() {
    const nm = document.getElementById('vfName').value.trim();
    const ageRaw = document.getElementById('vfAge').value.trim();
    const ageOk = /^\\d+$/.test(ageRaw) && Number(ageRaw) >= 1 && Number(ageRaw) <= 120;
    if (!nm) { document.getElementById('vfOut').textContent = 'Error: Name cannot be empty.'; return; }
    if (!ageOk) { document.getElementById('vfOut').textContent = 'Error: Enter valid age (1-120).'; return; }
    document.getElementById('vfOut').textContent = 'Saved: ' + nm + ', age ' + ageRaw + ' (buffer clean)';
  }
  valForm();
</script>`,
      hintBn: 'নাম খালি কিনা ও বয়স ১–১২০ সংখ্যার মধ্যে কিনা দুটি শর্তে চেক করো।',
      hintEn: 'Check both non-empty trimmed name and numeric range before printing confirmation.',
    },
  },
  'functions-basics': {
    shortTitleBn: 'Functions ও Prototypes',
    shortTitleEn: 'Functions & Prototypes',
    exercise: {
      promptBn: 'একটি সংখ্যা প্রাইম (মৌলিক) কিনা তা যাচাই করতে `bool isPrime(int n)` ফাংশনের লজিক লেখো।',
      promptEn: 'Implement a reusable `isPrime(int n)` helper function to test primality.',
      cExample: `bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="prIn" type="number" value="29" oninput="chkPr()" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="prOut"></pre>
</div>
<script>function chkPr() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="prIn" type="number" value="29" oninput="chkPr()" style="width:80px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
  <pre id="prOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }
  function chkPr() {
    const n = Math.trunc(Number(document.getElementById('prIn').value) || 0);
    document.getElementById('prOut').textContent = 'isPrime(' + n + ') -> ' + (isPrime(n) ? 'true (Prime!)' : 'false');
  }
  chkPr();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফাংশন `main()`-এর নিচে লেখা থাকলে `main()`-এর আগে কী লেখা বাধ্যতামূলক?',
          questionEn: 'What should appear above `main()` when a function definition is placed below `main()`?',
          explanationBn: 'কম্পাইলারকে ফাংশনের সিগনেচার জানাতে **Function Prototype** উপরে লিখতে হয়।',
          explanationEn: 'Declare a **function prototype** above `main()` so the compiler can validate arguments and return types.',
          options: [
            { textBn: 'Function Prototype (ডিক্লেয়ারেশন)', textEn: 'Function prototype (declaration)', isCorrect: true },
            { textBn: 'আরেকটি main() ফাংশন', textEn: 'A second main()', isCorrect: false },
            { textBn: 'return 1;', textEn: 'return 1;', isCorrect: false },
            { textBn: 'break;', textEn: 'break;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি তাপমাত্রা কনভার্টার বানাও যেখানে আলাদা `cToF()` ও `fToC()` ফাংশন কল করে সাথে সাথে রূপান্তর দেখাবে।',
      briefEn: 'Build a temperature converter delegating math to separate `cToF()` and `fToC()` helpers.',
      tasksBn: [
        'তাপমাত্রা ইনপুট ও C→F এবং F→C বাটন রাখো।',
        'প্রতিটি ক্লিকে ফাংশন কলের সিগনেচার ও ফলাফল দেখাও।',
      ],
      tasksEn: [
        'Add a temperature input with C→F and F→C buttons.',
        'Display the invoked helper call alongside the converted value.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="tmpIn" type="number" value="37" />
  <button type="button" onclick="conv('cf')">C -> F</button>
  <pre id="tmpOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="tmpIn" type="number" value="37" style="width:90px;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="conv('cf')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">C -&gt; F</button>
    <button type="button" onclick="conv('fc')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">F -&gt; C</button>
  </div>
  <pre id="tmpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function cToF(c) { return (c * 9 / 5) + 32; }
  function fToC(f) { return (f - 32) * 5 / 9; }
  function conv(dir) {
    const v = Number(document.getElementById('tmpIn').value) || 0;
    const out = dir === 'cf'
      ? 'cToF(' + v + ') = ' + cToF(v).toFixed(2) + ' °F'
      : 'fToC(' + v + ') = ' + fToC(v).toFixed(2) + ' °C';
    document.getElementById('tmpOut').textContent = out;
  }
  conv('cf');
</script>`,
      hintBn: 'সূত্র দুটি আলাদা ফাংশনে রেখে বাটন ক্লিকে কল করো।',
      hintEn: 'Keep the conversion formulas in pure helper functions called by the click handler.',
    },
  },
}
