import type { CPracticeDef } from './types'

export const C_PRACTICE_B5: Record<string, CPracticeDef> = {
  'pointers-functions': {
    shortTitleBn: 'Function Pointers',
    shortTitleEn: 'Function Pointers',
    exercise: {
      promptBn: 'একটি অ্যারের `min` ও `max` একসাথে বের করতে আউটপুট পয়েন্টার প্যারামিটার (`minMax(arr, n, &mn, &mx)`) সিমুলেট করো।',
      promptEn: 'Simulate returning both minimum and maximum via output pointer parameters.',
      cExample: `void minMax(const int a[], size_t n, int *mn, int *mx) {
    *mn = *mx = a[0];
    for (size_t i = 1; i < n; i++) {
        if (a[i] < *mn) *mn = a[i];
        if (a[i] > *mx) *mx = a[i];
    }
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="runMM()">Find min &amp; max</button>
  <pre id="mmOut"></pre>
</div>
<script>function runMM() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="runMM()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Call minMax()</button>
  <pre id="mmOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">arr = [18, 4, 92, 31, 7]</pre>
</div>
<script>
  function runMM() {
    const a = [18, 4, 92, 31, 7];
    let mn = a[0], mx = a[0];
    for (const v of a) { if (v < mn) mn = v; if (v > mx) mx = v; }
    document.getElementById('mmOut').textContent = 'Output params written: *mn = ' + mn + ', *mx = ' + mx;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C-তে কোন স্ট্যান্ডার্ড লাইব্রেরি ফাংশনটি কাস্টম সর্টিং লজিকের জন্য একটি **Function Pointer** নেয়?',
          questionEn: 'Which standard C library function accepts a comparator function pointer?',
          explanationBn: '`qsort()` একটি `int (*cmp)(const void *, const void *)` কলব্যাক নেয়।',
          explanationEn: '`qsort()` takes a comparator function pointer to sort arrays of any type.',
          options: [
            { textBn: 'qsort()', textEn: 'qsort()', isCorrect: true },
            { textBn: 'printf()', textEn: 'printf()', isCorrect: false },
            { textBn: 'strlen()', textEn: 'strlen()', isCorrect: false },
            { textBn: 'fopen()', textEn: 'fopen()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি অ্যারে ট্রান্সফরমার (`map`) বানাও যেখানে কলব্যাক বদলে (`double`, `square`, `negate`) প্রতিটি উপাদানে প্রয়োগ করবে।',
      briefEn: 'Build a `map(arr, fn)` visualizer applying selectable callback pointers to an array.',
      tasksBn: [
        'মূল অ্যারেটি প্রদর্শন করো।',
        'Callback বাটনগুলোতে ক্লিক করলে রূপান্তরিত নতুন অ্যারে দেখাও।',
      ],
      tasksEn: [
        'Display the source integer array.',
        'Apply `double`, `square`, or `negate` callback on click.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="applyMap('dbl')">double</button>
  <pre id="mpOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="applyMap('dbl')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">x * 2</button>
    <button type="button" onclick="applyMap('sq')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">x * x</button>
    <button type="button" onclick="applyMap('neg')" style="padding:5px 10px;background:#475569;color:#fff;border:none;border-radius:5px;cursor:pointer;">-x</button>
  </div>
  <pre id="mpOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const src = [2, 3, 5, 7];
  const FNS = { dbl: x => x * 2, sq: x => x * x, neg: x => -x };
  function applyMap(k) {
    document.getElementById('mpOut').textContent =
      'Input:  [' + src.join(', ') + ']\\nOutput: [' + src.map(FNS[k]).join(', ') + ']';
  }
  applyMap('dbl');
</script>`,
      hintBn: 'ফাংশনগুলোকে অবজেক্টে ম্যাপ করে বাটন ক্লিকে কল করো।',
      hintEn: 'Store callbacks in a keyed table mirroring a C function-pointer dispatch table.',
    },
  },
  'dynamic-memory': {
    shortTitleBn: 'Dynamic Memory',
    shortTitleEn: 'Dynamic Memory',
    exercise: {
      promptBn: 'একটি ডাইনামিক অ্যারেতে নতুন উপাদান পুশ করার সময় `capacity` দ্বিগুণ করার `realloc()` লজিক দেখাও।',
      promptEn: 'Simulate a dynamic array doubling its capacity via `realloc` as items are pushed.',
      cExample: `if (len == cap) {
    size_t nextCap = cap == 0 ? 2 : cap * 2;
    int *tmp = realloc(data, nextCap * sizeof(*data));
    if (!tmp) return -1;
    data = tmp; cap = nextCap;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="pushDyn()">Push item</button>
  <pre id="dynOut"></pre>
</div>
<script>function pushDyn() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="pushDyn()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Push Item</button>
    <button type="button" onclick="resetDyn()" style="padding:5px 10px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">free()</button>
  </div>
  <pre id="dynOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let items = [], cap = 0;
  function showDyn(note) {
    document.getElementById('dynOut').textContent =
      'len=' + items.length + ', cap=' + cap + ' (' + (cap * 4) + 'B)\\n[' + items.join(', ') + ']\\n' + note;
  }
  function pushDyn() {
    let note = 'Appended in existing capacity.';
    if (items.length === cap) { cap = cap === 0 ? 2 : cap * 2; note = 'realloc() doubled capacity to ' + cap + '!'; }
    items.push((items.length + 1) * 10);
    showDyn(note);
  }
  function resetDyn() { items = []; cap = 0; showDyn('Freed buffer and reset cap=0.'); }
  showDyn('Click Push Item to start.');
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`free(p);` কল করার সাথে সাথেই `p = NULL;` লেখা ভালো অভ্যাস কেন?',
          questionEn: 'Why is setting `p = NULL;` immediately after `free(p);` good practice?',
          explanationBn: 'এতে `p` আর dangling pointer থাকে না এবং দুর্ঘটনাবশত use-after-free বা double-free এড়ানো যায়।',
          explanationEn: 'It prevents dangling pointer dereferences and turns an accidental second `free(p)` into a safe no-op.',
          options: [
            { textBn: 'Dangling pointer ও double-free এড়ায়', textEn: 'Prevents dangling pointer and double-free bugs', isCorrect: true },
            { textBn: 'মেমোরি সাইজ দ্বিগুণ করে', textEn: 'Doubles memory size', isCorrect: false },
            { textBn: 'ফাইল ডিলিট করে দেয়', textEn: 'Deletes temporary files', isCorrect: false },
            { textBn: 'কম্পাইলার স্পিড বাড়ায়', textEn: 'Speeds up compilation', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Memory Leak Detector সিমুলেটর বানাও যেখানে প্রতিটি `malloc` ও `free` ট্র্যাক করে প্রোগ্রাম শেষে leak আছে কিনা দেখাবে।',
      briefEn: 'Build a leak tracker counting `malloc` vs `free` calls and flagging unfreed bytes.',
      tasksBn: [
        'Allocate (`+16B`) এবং Free (`-16B`) বাটন রাখো।',
        'Exit Check চাপলে ০ বাইট থাকলে Clean, নচেৎ Leak Warning দেখাও।',
      ],
      tasksEn: [
        'Provide buttons to allocate and free 16-byte heap blocks.',
        'Display a leak check verdict showing any unfreed balance.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="lk('a')">malloc(16)</button>
  <pre id="lkOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="lk('a')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">malloc(16)</button>
    <button type="button" onclick="lk('f')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">free()</button>
    <button type="button" onclick="lk('c')" style="padding:5px 10px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">Check Leaks</button>
  </div>
  <pre id="lkOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">Active blocks: 0 (0 bytes)</pre>
</div>
<script>
  let blocks = 0;
  function lk(act) {
    if (act === 'a') blocks++;
    else if (act === 'f' && blocks > 0) blocks--;
    const status = act === 'c'
      ? (blocks === 0 ? ' [CLEAN: 0 leaks!]' : ' [LEAK: ' + (blocks * 16) + 'B lost!]')
      : '';
    document.getElementById('lkOut').textContent = 'Active blocks: ' + blocks + ' (' + (blocks * 16) + ' bytes)' + status;
  }
</script>`,
      hintBn: 'সক্রিয় ব্লকের সংখ্যা ০ হলেই কেবল প্রোগ্রাম leak-free।',
      hintEn: 'Report zero leaks only when every allocation has been matched with a `free`.',
    },
  },
  'structs-typedef': {
    shortTitleBn: 'Structs ও typedef',
    shortTitleEn: 'Structs & typedef',
    exercise: {
      promptBn: '`Student` স্ট্রাক্টের একটি অ্যারে থেকে সর্বোচ্চ GPA পাওয়া শিক্ষার্থীকে খুঁজে বের করো।',
      promptEn: 'Find the top-scoring student inside an array of `Student` structs.',
      cExample: `const Student *best = &list[0];
for (size_t i = 1; i < len; i++) {
    if (list[i].gpa > best->gpa) best = &list[i];
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="findTop()">Find Top Student</button>
  <pre id="topOut"></pre>
</div>
<script>function findTop() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <button type="button" onclick="findTop()" style="padding:5px 12px;background:#1d4ed8;color:#fff;border:none;border-radius:6px;cursor:pointer;">Find Top Student</button>
  <pre id="topOut" style="margin:8px 0 0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;">3 records loaded.</pre>
</div>
<script>
  const roster = [
    { id: 101, name: 'Tarek', gpa: 3.72 },
    { id: 102, name: 'Mina',  gpa: 3.96 },
    { id: 103, name: 'Rafi',  gpa: 3.84 }
  ];
  function findTop() {
    let best = roster[0];
    for (const s of roster) if (s.gpa > best.gpa) best = s;
    document.getElementById('topOut').textContent = 'Top: #' + best.id + ' ' + best.name + ' (GPA ' + best.gpa.toFixed(2) + ')';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'C99/C11-এর `Student s = { .gpa = 3.9 };` লিখলে বাকি উল্লেখ না করা ফিল্ডগুলোর মান কী হবে?',
          questionEn: 'In C11, what happens to omitted fields in `Student s = { .gpa = 3.9 };`?',
          explanationBn: 'designated initializer ব্যবহার করলে বাকি সব ফিল্ড স্বয়ংক্রিয়ভাবে `0` / `\\0` দিয়ে ইনিশিয়ালাইজ হয়।',
          explanationEn: 'Any omitted fields in a designated initializer are automatically zero-initialized.',
          options: [
            { textBn: 'স্বয়ংক্রিয়ভাবে 0 / \\0 হয়', textEn: 'Automatically zero-initialized', isCorrect: true },
            { textBn: 'গারবেজ মান থাকে', textEn: 'Contain random garbage', isCorrect: false },
            { textBn: 'কম্পাইল এরর হয়', textEn: 'Compile error', isCorrect: false },
            { textBn: 'NULL পয়েন্টার হয়ে যায়', textEn: 'Become pointers', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Nested Struct ঠিকানা বই (Contact + Address) প্রিভিউ ও তালিকা যোগ করার ফর্ম বানাও।',
      briefEn: 'Build a nested `Contact { name, Address { city, zip } }` mini roster.',
      tasksBn: [
        'নাম ও শহর ইনপুট নিয়ে নতুন রেকর্ড যোগ করো।',
        'সকল রেকর্ড `c->addr.city` ফরম্যাটে প্রদর্শন করো।',
      ],
      tasksEn: [
        'Allow adding a contact with name and nested city field.',
        'Render all records showing `c->name` and `c->addr.city`.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="addCt()">Add Contact</button>
  <pre id="ctOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <input id="ctNm" value="Nadia" placeholder="Name" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <input id="ctCity" value="Dhaka" placeholder="City" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="addCt()" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">Add</button>
  </div>
  <pre id="ctOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const cts = [{ name: 'Rafi', addr: { city: 'Chattogram' } }];
  function renderCt() {
    document.getElementById('ctOut').textContent = cts.map((c, i) => (i + 1) + '. ' + c.name + ' (' + c.addr.city + ')').join('\\n');
  }
  function addCt() {
    const n = document.getElementById('ctNm').value.trim();
    const city = document.getElementById('ctCity').value.trim();
    if (!n || !city) return;
    cts.push({ name: n, addr: { city } });
    renderCt();
  }
  renderCt();
</script>`,
      hintBn: 'নেস্টেড ফিল্ড অ্যাক্সেস করতে `contact.addr.city` ব্যবহার করো।',
      hintEn: 'Nest an `addr` object inside each record mirroring a nested C struct.',
    },
  },
  'unions-enums': {
    shortTitleBn: 'Unions ও Enums',
    shortTitleEn: 'Unions & Enums',
    exercise: {
      promptBn: 'একটি `enum HttpStatus` (`OK=200`, `NOT_FOUND=404`, `ERROR=500`) ডিসপ্যাচার তৈরি করো।',
      promptEn: 'Dispatch human-readable messages from an explicit-value `enum HttpStatus`.',
      cExample: `typedef enum { OK = 200, NOT_FOUND = 404, ERROR = 500 } Status;`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="showCode(200)">200</button>
  <pre id="enOut"></pre>
</div>
<script>function showCode() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="showCode(200)" style="padding:4px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">OK (200)</button>
    <button type="button" onclick="showCode(404)" style="padding:4px 10px;background:#b45309;color:#fff;border:none;border-radius:5px;cursor:pointer;">NOT_FOUND (404)</button>
    <button type="button" onclick="showCode(500)" style="padding:4px 10px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">ERROR (500)</button>
  </div>
  <pre id="enOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  const MSG = { 200: 'Status OK — response succeeded.', 404: 'Status NOT_FOUND — resource missing.', 500: 'Status ERROR — server failed.' };
  function showCode(c) { document.getElementById('enOut').textContent = 'enum value ' + c + ': ' + MSG[c]; }
  showCode(200);
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `union`-এ একই সাথে কয়টি সদস্য নিরাপদে সক্রিয় রাখা যায়?',
          questionEn: 'How many members of a `union` should be considered active at the same time?',
          explanationBn: 'একটি `union`-এর সব সদস্য একই মেমোরি শেয়ার করে, তাই একবারে কেবল ১টি সদস্যই বৈধ থাকে।',
          explanationEn: 'Only the single most recently written member of a `union` holds a valid value.',
          options: [
            { textBn: 'কেবল ১টি', textEn: 'Only 1', isCorrect: true },
            { textBn: 'সবগুলো একসাথে', textEn: 'All of them simultaneously', isCorrect: false },
            { textBn: '২টি', textEn: '2', isCorrect: false },
            { textBn: 'একটিও না', textEn: 'None', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি Tagged Union পরিদর্শক বানাও যা `INT` এবং `DOUBLE` মোডের মধ্যে অদলবদল করে সক্রিয় টাইপ ও মেমোরি শেয়ারিং দেখাবে।',
      briefEn: 'Build a tagged-union viewer switching between `VAL_INT` and `VAL_DOUBLE` variants.',
      tasksBn: [
        'INT ও DOUBLE মোড টগল বাটন রাখো।',
        'সর্বদা সক্রিয় `enum` ট্যাগ ও বর্তমান মান দেখাও।',
      ],
      tasksEn: [
        'Provide buttons to write an `int` or `double` into the union.',
        'Display the active `enum` tag and stored payload safely.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="setTag('int')">Store int</button>
  <pre id="tgOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="setTag('int')" style="padding:5px 10px;background:#1d4ed8;color:#fff;border:none;border-radius:5px;cursor:pointer;">VAL_INT (42)</button>
    <button type="button" onclick="setTag('dbl')" style="padding:5px 10px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">VAL_DOUBLE (3.14159)</button>
  </div>
  <pre id="tgOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function setTag(t) {
    document.getElementById('tgOut').textContent = t === 'int'
      ? 'tag = VAL_INT | data.i = 42 (union shares 8B slot)'
      : 'tag = VAL_DOUBLE | data.d = 3.14159 (previous int overwritten!)';
  }
  setTag('int');
</script>`,
      hintBn: 'নতুন ফিল্ড লিখলে আগের ফিল্ডের মান overwrite হয়ে যায়—সেটাই UI-তে স্পষ্ট করে দেখাও।',
      hintEn: 'Highlight that writing a new variant overwrites the shared memory bytes.',
    },
  },
  'file-io-basics': {
    shortTitleBn: 'Text File I/O',
    shortTitleEn: 'Text File I/O',
    exercise: {
      promptBn: 'একটি ফাইলে কয়টি লাইন আছে তা `fgets()` লুপ চালিয়ে গণনা করো।',
      promptEn: 'Count lines in a text stream using a `fgets()` read loop.',
      cExample: `size_t lines = 0;
char buf[128];
while (fgets(buf, sizeof(buf), fp) != NULL) {
    lines++;
}`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <textarea id="txtFile" rows="3" oninput="cntLines()" style="width:100%;box-sizing:border-box;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">alpha
beta
gamma</textarea>
  <pre id="lcOut"></pre>
</div>
<script>function cntLines() {}</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <textarea id="txtFile" rows="3" oninput="cntLines()" style="width:100%;box-sizing:border-box;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;">alpha
beta
gamma</textarea>
  <pre id="lcOut" style="margin:8px 0 0;padding:8px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function cntLines() {
    const raw = document.getElementById('txtFile').value;
    const lines = raw === '' ? 0 : raw.split('\\n').length;
    document.getElementById('lcOut').textContent = 'fgets() read ' + lines + ' line(s), then hit EOF (NULL).';
  }
  cntLines();
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফাইলে ডেটা লেখার পর `fclose(fp);` কল করা জরুরি কেন?',
          questionEn: 'Why must you call `fclose(fp);` after finishing file writes?',
          explanationBn: 'এটি মেমোরি বাফারে থাকা ডেটা ডিস্কে ফ্লাশ করে এবং OS ফাইল হ্যান্ডেল মুক্ত করে।',
          explanationEn: '`fclose()` flushes buffered writes to disk and releases the operating system file descriptor.',
          options: [
            { textBn: 'বাফার ফ্লাশ করে ও ফাইল হ্যান্ডেল মুক্ত করে', textEn: 'Flushes buffers and releases the file handle', isCorrect: true },
            { textBn: 'ফাইলটি এনক্রিপ্ট করে', textEn: 'Encrypts the file automatically', isCorrect: false },
            { textBn: 'ফাইলটি ডিলিট করে', textEn: 'Deletes the file', isCorrect: false },
            { textBn: 'শুধু সৌন্দর্যের জন্য', textEn: 'Purely cosmetic', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি CSV লগ রাইটার ও ভিউয়ার বানাও যা `fprintf(fp, "%s,%s\\n", ...)` স্টাইলে এন্ট্রি সেভ করে ও `fgets()`-এর মতো লাইন বাই লাইন দেখায়।',
      briefEn: 'Build a CSV log writer/reader simulating `fprintf` appends and `fgets` reads.',
      tasksBn: [
        'ইভেন্টের নাম ও লেভেল ইনপুট নিয়ে CSV ফাইল এন্ট্রি যোগ করো।',
        'Clear (`"w"`) বাটনে ফাইল ট্রাঙ্কেট করে খালি করো।',
      ],
      tasksEn: [
        'Append comma-separated entries with level and message.',
        'Include a Clear button simulating `"w"` truncation.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="logCsv()">Append</button>
  <pre id="csvOut"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <select id="lvSel" style="padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;"><option>INFO</option><option>WARN</option></select>
    <input id="lvMsg" value="Server started" style="flex:1;padding:5px;background:#fff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="logCsv()" style="padding:5px 9px;background:#0f766e;color:#fff;border:none;border-radius:5px;cursor:pointer;">"a"</button>
    <button type="button" onclick="clrCsv()" style="padding:5px 9px;background:#b91c1c;color:#fff;border:none;border-radius:5px;cursor:pointer;">"w"</button>
  </div>
  <pre id="csvOut" style="margin:0;padding:10px;background:#0f172a;color:#86efac;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  let rows = ['INFO,Boot complete'];
  function renderCsv() { document.getElementById('csvOut').textContent = rows.length ? rows.join('\\n') : '(empty file)'; }
  function logCsv() {
    rows.push(document.getElementById('lvSel').value + ',' + document.getElementById('lvMsg').value.replace(/,/g, ' '));
    renderCsv();
  }
  function clrCsv() { rows = []; renderCsv(); }
  renderCsv();
</script>`,
      hintBn: 'CSV কমা বিভাজন ঠিক রাখতে মেসেজ থেকে অতিরিক্ত কমা বাদ দিয়ে রাখো।',
      hintEn: 'Sanitize commas inside message text so every line keeps two clean CSV columns.',
    },
  },
}
