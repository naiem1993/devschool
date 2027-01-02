import type { AngularPracticeDef } from './types'

export const ANGULAR_PRACTICE_B4: Record<string, AngularPracticeDef> = {
  'services-di': {
    shortTitleBn: 'Services ও inject()',
    shortTitleEn: 'Services & DI',
    exercise: {
      promptBn: 'একটি শেয়ার্ড `ThemeService` সিমুলেট করো যাতে বাটন ক্লিকে `light` ↔ `dark` বদলালে দুইটি আলাদা প্যানেলই একসাথে আপডেট হয়।',
      promptEn: 'Wire the shared `ThemeService` button so both panels flip between light and dark mode together.',
      tsExample: `@Injectable({ providedIn: 'root' })\nexport class ThemeService { mode = signal<'light'|'dark'>('light'); }`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="toggleTheme()">Toggle Shared Theme</button>
  <p id="p1">Header: light</p>
  <p id="p2">Footer: light</p>
</div>
<script>
  let mode = 'light';
  function toggleTheme() {}
</script>`,
      solutionHtml: `<div id="thWrap" style="padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;">
  <button type="button" onclick="toggleTheme()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;margin-bottom:8px;">Toggle Shared Theme</button>
  <p id="p1" style="margin:4px 0;">Header: light</p>
  <p id="p2" style="margin:4px 0;">Footer: light</p>
</div>
<script>
  let mode = 'light';
  function toggleTheme() {
    mode = mode === 'light' ? 'dark' : 'light';
    const w = document.getElementById('thWrap');
    w.style.background = mode === 'dark' ? '#0f172a' : '#f8fafc';
    w.style.color = mode === 'dark' ? '#f8fafc' : '#0f172a';
    document.getElementById('p1').textContent = 'Header: ' + mode;
    document.getElementById('p2').textContent = 'Footer: ' + mode;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ইভেন্ট হ্যান্ডলার `(click)` মেথডের ভেতরে `inject(MyService)` কল করলে কী ঘটবে?',
          questionEn: 'What happens if you call `inject(MyService)` inside a button `(click)` handler method?',
          explanationBn: '`inject()` শুধুমাত্র injection context-এ (ক্লাস ফিল্ড বা constructor) কাজ করে; ইভেন্ট হ্যান্ডলারে রানটাইম এরর দেয়।',
          explanationEn: 'Angular throws an error because `inject()` can only run inside an injection context.',
          options: [
            { textBn: 'রানটাইম এরর দেবে (injection context-এর বাইরে)', textEn: 'Throws a runtime error outside injection context', isCorrect: true },
            { textBn: 'সার্ভিসটি দ্রুত লোড হবে', textEn: 'Loads the service faster', isCorrect: false },
            { textBn: 'নতুন singleton তৈরি করবে', textEn: 'Creates a root singleton automatically', isCorrect: false },
            { textBn: 'নীরবে null রিটার্ন করবে', textEn: 'Silently returns null', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি শেয়ার্ড `NotificationService` প্রিভিউ বানাও যেখান থেকে `Success` বা `Warning` টোস্ট পুশ করলে লিস্টে দেখাবে এবং ক্লিকে রিমুভ হবে।',
      briefEn: 'Build a shared `NotificationService` simulator supporting pushing and dismissing toast messages.',
      tasksBn: [
        'Success ও Warning টোস্ট যোগ করার ২টি বাটন রাখো।',
        'প্রতিটি টোস্টের পাশে `×` বাটন রাখো যাতে সেটি ডিসমিস করা যায়।',
      ],
      tasksEn: [
        'Add buttons that push Success and Warning notifications into a shared array.',
        'Allow dismissing individual notifications with a close button.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="pushN('Saved!','ok')">+ Success</button>
  <div id="nBox"></div>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="pushN('Saved successfully!','ok')" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Success</button>
    <button type="button" onclick="pushN('Quota almost full','warn')" style="padding:5px 10px;background:#d97706;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">+ Warning</button>
  </div>
  <div id="nBox" style="display:grid;gap:5px;"></div>
</div>
<script>
  const toasts = [];
  function drawN() {
    const h = document.getElementById('nBox');
    h.innerHTML = '';
    toasts.forEach((t, i) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:6px;font-size:12px;font-weight:600;background:' + (t.kind === 'ok' ? '#dcfce7;color:#166534' : '#fef3c7;color:#92400e');
      const sp = document.createElement('span'); sp.textContent = t.msg;
      const b = document.createElement('button'); b.type = 'button'; b.textContent = '×';
      b.style.cssText = 'background:transparent;border:none;color:inherit;font-weight:700;cursor:pointer;';
      b.onclick = () => { toasts.splice(i, 1); drawN(); };
      row.append(sp, b); h.appendChild(row);
    });
  }
  function pushN(msg, kind) { toasts.push({ msg, kind }); drawN(); }
</script>`,
      hintBn: 'শেয়ার্ড অ্যারেতে `{ msg, kind }` অবজেক্ট পুশ ও `splice()` করে UI রি-রেন্ডার করো।',
      hintEn: 'Store `{ msg, kind }` objects in an array and re-render rows on push/dismiss.',
    },
  },
  'rxjs-observables': {
    shortTitleBn: 'RxJS Basics',
    shortTitleEn: 'RxJS Basics',
    exercise: {
      promptBn: '`map` ও `filter` পাইপলাইন সিমুলেট করো যাতে কেবল জোড় সংখ্যাগুলোকে দ্বিগুণ করে দেখায়।',
      promptEn: 'Complete the `filter` + `map` pipeline so only even numbers pass through and get doubled.',
      tsExample: `of(1,2,3,4,5,6).pipe(filter(n => n % 2 === 0), map(n => n * 2));`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="runPipe()">Run filter(even) -> map(*2)</button>
  <pre id="pOut">[1, 2, 3, 4, 5, 6]</pre>
</div>
<script>
  function runPipe() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="runPipe()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run filter(even) -> map(*2)</button>
  <pre id="pOut" style="margin:8px 0 0;padding:6px 8px;background:#0f172a;color:#e2e8f0;border-radius:6px;">[1, 2, 3, 4, 5, 6]</pre>
</div>
<script>
  function runPipe() {
    const out = [1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0).map(n => n * 2);
    document.getElementById('pOut').textContent = JSON.stringify(out);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন RxJS অপারেটর পরপর একই মান এলে ডুপ্লিকেট ইভেন্ট বাদ দেয়?',
          questionEn: 'Which RxJS operator suppresses consecutive duplicate values in a stream?',
          explanationBn: '`distinctUntilChanged()` আগের মানের সাথে নতুন মান হুবহু মিললে সেটিকে ড্রপ করে।',
          explanationEn: '`distinctUntilChanged()` ignores an emission if it matches the immediately preceding value.',
          options: [
            { textBn: 'distinctUntilChanged()', textEn: 'distinctUntilChanged()', isCorrect: true },
            { textBn: 'debounceTime()', textEn: 'debounceTime()', isCorrect: false },
            { textBn: 'switchMap()', textEn: 'switchMap()', isCorrect: false },
            { textBn: 'mergeMap()', textEn: 'mergeMap()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি অফলাইন লাইভ ফিল্টার বানাও যেখানে ৩০০ms debounce-এর পর কোর্সের তালিকা ফিল্টার হয়ে দেখাবে।',
      briefEn: 'Build a debounced live course-filter simulator running 300ms after typing stops.',
      tasksBn: [
        'কোর্সের তালিকা থেকে টেক্সট মিলিয়ে ফিল্টার করো।',
        'টাইপ থামার ৩০০ms পরই কেবল রেজাল্ট ও সার্চ কাউন্টার আপডেট করো।',
      ],
      tasksEn: [
        'Filter a hardcoded array of Angular topics using a debounced timer.',
        'Show both matching items and how many times filtering executed.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="dbIn" placeholder="Filter topics..." oninput="deb(this.value)" />
  <div id="dbOut"></div>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <input id="dbIn" placeholder="Filter (e.g. signal, form)..." oninput="deb(this.value)" style="width:100%;box-sizing:border-box;padding:6px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:6px;margin-bottom:6px;" />
  <div style="font-size:11px;color:#0284c7;margin-bottom:6px;">Filter runs: <strong id="dbCnt">1</strong></div>
  <ul id="dbOut" style="margin:0;padding-left:18px;font-size:13px;"></ul>
</div>
<script>
  const topics = ['Signals Core', 'Reactive Forms', 'Template Forms', 'Angular Router', 'RxJS Operators', 'HttpClient'];
  let t = null, runs = 0;
  function renderDb(q) {
    runs += 1;
    document.getElementById('dbCnt').textContent = runs;
    const ul = document.getElementById('dbOut'); ul.innerHTML = '';
    topics.filter(x => x.toLowerCase().includes(q.toLowerCase())).forEach(x => {
      const li = document.createElement('li'); li.textContent = x; ul.appendChild(li);
    });
  }
  function deb(v) { clearTimeout(t); t = setTimeout(() => renderDb(v), 300); }
  renderDb('');
</script>`,
      hintBn: '`clearTimeout(t); t = setTimeout(() => renderDb(v), 300);` প্যাটার্ন ব্যবহার করো।',
      hintEn: 'Reset a module-level timeout on every `oninput` event before calling `renderDb`.',
    },
  },
  'http-client-api': {
    shortTitleBn: 'HttpClient ও API',
    shortTitleEn: 'HttpClient & API',
    exercise: {
      promptBn: '`retry` বাটন চাপলে যেন এরর স্টেট থেকে পুনরায় লোড হয়ে `200 OK` ডেটা দেখায়।',
      promptEn: 'Make the `Retry Request` button clear the error state and resolve cleanly with mock data.',
      tsExample: `return this.http.get<User[]>('/api/users').pipe(catchError(...));`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p id="errB" style="color:#b91c1c;">Error: 503 Unavailable</p>
  <button type="button" onclick="retryApi()">Retry Request</button>
</div>
<script>
  function retryApi() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <p id="errB" style="margin:0 0 8px;color:#b91c1c;font-weight:700;">Error: 503 Unavailable</p>
  <button type="button" onclick="retryApi()" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Retry Request</button>
</div>
<script>
  function retryApi() {
    const b = document.getElementById('errB');
    b.style.color = '#0284c7'; b.textContent = 'Loading...';
    setTimeout(() => {
      b.style.color = '#15803d'; b.textContent = '200 OK: Loaded 3 users cleanly!';
    }, 300);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTTP GET কলে কুয়েরি প্যারামিটার (`?page=2&limit=10`) নিরাপদে যুক্ত করতে কোন ক্লাস ব্যবহার করবে?',
          questionEn: 'Which Angular class safely builds immutable query parameters like `?page=2&limit=10`?',
          explanationBn: '`new HttpParams().set("page", 2).set("limit", 10)` দিয়ে নিরাপদে URL-এনকোডেড প্যারাম তৈরি হয়।',
          explanationEn: '`HttpParams` constructs properly encoded, immutable query parameter objects.',
          options: [
            { textBn: 'HttpParams', textEn: 'HttpParams', isCorrect: true },
            { textBn: 'HttpBody', textEn: 'HttpBody', isCorrect: false },
            { textBn: 'QueryPipe', textEn: 'QueryPipe', isCorrect: false },
            { textBn: 'RouteParams', textEn: 'RouteParams', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি মিনি `Users CRUD` সিমুলেটর বানাও যেখান থেকে নতুন ইউজার যোগ (`POST`) ও ডিলিট (`DELETE`) করা যাবে।',
      briefEn: 'Build an offline CRUD simulator supporting listing, creating (`POST`), and deleting (`DELETE`) users.',
      tasksBn: [
        'নাম লিখে নতুন ইউজার যোগ করার ফর্ম রাখো।',
        'প্রতিটি ইউজারের পাশে ডিলিট বাটন ও লাইভ মোট সংখ্যা দেখাও।',
      ],
      tasksEn: [
        'Add a form appending new user objects to the local array.',
        'Include a delete button per user and a live item count.',
      ],
      starterHtml: `<div style="max-width:340px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <input id="uIn" placeholder="Name" />
  <button type="button" onclick="addU()">POST</button>
  <ul id="uUl"></ul>
</div>`,
      solutionHtml: `<div style="max-width:360px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;margin-bottom:8px;">
    <input id="uIn" placeholder="New user name..." style="flex:1;padding:5px 8px;background:#ffffff;color:#0f172a;border:1px solid #94a3b8;border-radius:5px;" />
    <button type="button" onclick="addU()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:5px;cursor:pointer;">POST</button>
  </div>
  <div style="font-size:11px;color:#475569;margin-bottom:5px;">Total users: <strong id="uCnt">2</strong></div>
  <ul id="uUl" style="margin:0;padding:0;list-style:none;display:grid;gap:4px;"></ul>
</div>
<script>
  const users = [{ id: 1, name: 'Naiem' }, { id: 2, name: 'Farhana' }];
  function drawU() {
    document.getElementById('uCnt').textContent = users.length;
    const ul = document.getElementById('uUl'); ul.innerHTML = '';
    users.forEach((u, i) => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;justify-content:space-between;padding:5px 8px;background:#ffffff;border:1px solid #e2e8f0;border-radius:5px;font-size:13px;';
      const sp = document.createElement('span'); sp.textContent = '#' + u.id + ' ' + u.name;
      const d = document.createElement('button'); d.type = 'button'; d.textContent = 'DELETE';
      d.style.cssText = 'font-size:11px;padding:2px 6px;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:4px;cursor:pointer;';
      d.onclick = () => { users.splice(i, 1); drawU(); };
      li.append(sp, d); ul.appendChild(li);
    });
  }
  function addU() {
    const inp = document.getElementById('uIn');
    const v = inp.value.trim();
    if (!v) return;
    users.push({ id: users.length + 1, name: v });
    inp.value = ''; drawU();
  }
  drawU();
</script>`,
      hintBn: 'নতুন ইউজার যোগ করে `inp.value = ""` পরিষ্কার ও `drawU()` রি-রেন্ডার করো।',
      hintEn: 'Trim the input, guard against empty names, push into `users`, and re-render.',
    },
  },
  'http-interceptors': {
    shortTitleBn: 'HTTP Interceptors',
    shortTitleEn: 'HTTP Interceptors',
    exercise: {
      promptBn: 'একটি রিকোয়েস্ট লগিং ইন্টারসেপ্টর সিমুলেট করো যাতে URL ও হেডার ক্লোন হওয়ার ধাপগুলো দেখা যায়।',
      promptEn: 'Trace how a logging + auth interceptor clones a request to append `X-Client: DevSchool`.',
      tsExample: `const cloned = req.clone({ setHeaders: { 'X-Client': 'DevSchool' } });`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="trace()">Run Interceptor</button>
  <pre id="tOut"></pre>
</div>
<script>
  function trace() {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="trace()" style="padding:5px 10px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Run Interceptor</button>
  <pre id="tOut" style="margin:8px 0 0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:12px;"></pre>
</div>
<script>
  function trace() {
    const req = { url: '/api/me', headers: { 'X-Client': 'DevSchool' } };
    document.getElementById('tOut').textContent = JSON.stringify({ clonedReq: req, durationMs: 42 }, null, 2);
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইন্টারসেপ্টরে রেসপন্স পরিবর্তন না করে কেবল লগিং বা টাইমিং দেখার জন্য কোন RxJS অপারেটর সেরা?',
          questionEn: 'Which RxJS operator lets an interceptor log response timing without altering emitted data?',
          explanationBn: '`tap()` দিয়ে স্ট্রিমের মান পরিবর্তন না করেই সাইড-ইফেক্ট (যেমন console.log বা টাইমার) চালানো যায়।',
          explanationEn: 'Use `tap()` for non-destructive logging or telemetry inside an interceptor pipe.',
          options: [
            { textBn: 'tap()', textEn: 'tap()', isCorrect: true },
            { textBn: 'replace()', textEn: 'replace()', isCorrect: false },
            { textBn: 'drop()', textEn: 'drop()', isCorrect: false },
            { textBn: 'clone()', textEn: 'clone()', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'দুই ধাপের ইন্টারসেপ্টর চেইন (`Auth` + `Timing`) সিমুলেট করো যেখানে স্ট্যাটাস কোড (`200` বা `401`) বেছে নেওয়া যাবে।',
      briefEn: 'Simulate a two-interceptor chain (`auth` + `timing`) handling both `200` and `401` responses.',
      tasksBn: [
        'Auth হেডার যোগ করার চেকবক্স রাখো।',
        'স্ট্যাটাস `200` ও `401` বাটনে ক্লিক করে প্রতিটি ধাপের লগ দেখাও।',
      ],
      tasksEn: [
        'Include a checkbox toggling the Authorization header.',
        'Trigger both `200` and `401` responses and trace outgoing + incoming order.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="sim(200)">200 OK</button>
  <pre id="icL"></pre>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <label style="display:block;font-size:12px;margin-bottom:8px;"><input id="tk" type="checkbox" checked /> Attach Bearer Token</label>
  <div style="display:flex;gap:6px;margin-bottom:8px;">
    <button type="button" onclick="sim(200)" style="padding:5px 10px;background:#16a34a;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Simulate 200</button>
    <button type="button" onclick="sim(401)" style="padding:5px 10px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">Simulate 401</button>
  </div>
  <pre id="icL" style="margin:0;padding:8px;background:#0f172a;color:#e2e8f0;border-radius:6px;font-size:11px;line-height:1.6;">Ready...</pre>
</div>
<script>
  function sim(code) {
    const t = document.getElementById('tk').checked;
    const steps = [
      '→ timingInterceptor: started',
      t ? '→ authInterceptor: cloned Authorization header' : '→ authInterceptor: skipped header',
      code === 401 ? '← authInterceptor: 401 caught -> redirect /login' : '← authInterceptor: 200 passed through',
      '← timingInterceptor: finished in 38ms'
    ];
    document.getElementById('icL').textContent = steps.join('\\n');
  }
</script>`,
      hintBn: 'Outgoing ধাপ আগে (`→`) এবং Incoming ধাপ উল্টো ক্রমে (`←`) দেখাও।',
      hintEn: 'Print outgoing hops in forward order and incoming hops in reverse order.',
    },
  },
  'angular-router': {
    shortTitleBn: 'Angular Router',
    shortTitleEn: 'Angular Router',
    exercise: {
      promptBn: 'অপরিচিত কোনো URL (`/unknown-xyz`) দিলে যেন ওয়াইল্ডকার্ড রাউট (`**`) স্বয়ংক্রিয়ভাবে `/`-এ রিডাইরেক্ট করে।',
      promptEn: 'Handle an unknown URL so the wildcard route (`**`) redirects cleanly back to `/`.',
      tsExample: `{ path: '**', redirectTo: '' }`,
      starterHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="go('/home')">/home</button>
  <button type="button" onclick="go('/missing')">/missing</button>
  <p id="rOut">URL: /home</p>
</div>
<script>
  function go(p) {}
</script>`,
      solutionHtml: `<div style="padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="go('/home')" style="padding:5px 9px;background:#0284c7;color:#ffffff;border:none;border-radius:6px;margin-right:5px;cursor:pointer;">/home</button>
  <button type="button" onclick="go('/missing')" style="padding:5px 9px;background:#dc2626;color:#ffffff;border:none;border-radius:6px;cursor:pointer;">/missing</button>
  <p id="rOut" style="margin:8px 0 0;font-weight:700;">Active route: /home</p>
</div>
<script>
  const valid = new Set(['/home', '/about']);
  function go(p) {
    document.getElementById('rOut').textContent = valid.has(p)
      ? 'Active route: ' + p
      : 'Wildcard ** matched "' + p + '" -> redirected to /home';
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অজানা URL-এর জন্য `{ path: "**", redirectTo: "" }` রাউটটি `routes` অ্যারের কোথায় রাখতে হয়?',
          questionEn: 'Where in the `routes` array must the wildcard `{ path: "**" }` route be placed?',
          explanationBn: 'Angular ওপর থেকে নিচে প্রথম ম্যাচ হওয়া রাউট বেছে নেয়, তাই `**` সবসময় একদম শেষে রাখতে হয়।',
          explanationEn: 'Angular uses a first-match-wins strategy, so the wildcard route always goes last.',
          options: [
            { textBn: 'একদম শেষে (last item)', textEn: 'At the very end (last route)', isCorrect: true },
            { textBn: 'একদম শুরুতে (first item)', textEn: 'At the very beginning (first route)', isCorrect: false },
            { textBn: 'যেকোনো জায়গায় রাখা যায়', textEn: 'Order does not matter', isCorrect: false },
            { textBn: 'আলাদা CSS ফাইলে', textEn: 'Inside global CSS', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn: 'একটি ৩-ট্যাব মিনি ড্যাশবোর্ড বানাও যা সক্রিয় রাউট হাইলাইট (`routerLinkActive`) ও ডাইনামিক প্যারাম সিমুলেট করবে।',
      briefEn: 'Build a mini 3-tab router with active-link highlighting and dynamic `:id` param display.',
      tasksBn: [
        '`Overview`, `Users/42` এবং `Settings` বাটন রাখো।',
        'সক্রিয় বাটনটি হাইলাইট করো এবং প্যারাম (`42`) স্ক্রিনে দেখাও।',
      ],
      tasksEn: [
        'Add navigation tabs for Overview, Users/42, and Settings.',
        'Highlight the active tab and render the active route view + param.',
      ],
      starterHtml: `<div style="max-width:360px;padding:10px;background:#f8fafc;color:#0f172a;border-radius:8px;">
  <button type="button" onclick="tab('overview')">Overview</button>
  <div id="tView"></div>
</div>`,
      solutionHtml: `<div style="max-width:380px;padding:12px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-radius:10px;">
  <div style="display:flex;gap:5px;margin-bottom:10px;">
    <button id="tb-overview" type="button" onclick="tab('overview')" style="padding:5px 9px;border:none;border-radius:6px;cursor:pointer;">Overview</button>
    <button id="tb-user" type="button" onclick="tab('user')" style="padding:5px 9px;border:none;border-radius:6px;cursor:pointer;">Users/42</button>
    <button id="tb-settings" type="button" onclick="tab('settings')" style="padding:5px 9px;border:none;border-radius:6px;cursor:pointer;">Settings</button>
  </div>
  <div id="tView" style="padding:10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;"></div>
</div>
<script>
  const views = {
    overview: 'Route /overview → Dashboard Summary',
    user: 'Route /users/:id → id() = 42',
    settings: 'Route /settings → Preferences'
  };
  function tab(k) {
    Object.keys(views).forEach(id => {
      const b = document.getElementById('tb-' + id);
      b.style.background = id === k ? '#dc2626' : '#e2e8f0';
      b.style.color = id === k ? '#ffffff' : '#0f172a';
    });
    document.getElementById('tView').textContent = views[k];
  }
  tab('overview');
</script>`,
      hintBn: 'একটি অবজেক্ট ম্যাপে প্রতিটি ট্যাবের ভিউ রেখে সক্রিয় বাটনের রঙ আলাদা করে দাও।',
      hintEn: 'Loop through tab keys to toggle active background and text colors consistently.',
    },
  },
}
