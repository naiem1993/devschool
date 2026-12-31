import type { SqlChapterDef } from './types'

export const SQL_BATCH_02: SqlChapterDef[] = [
  {
    slug: 'and-or-not',
    groupKey: 'sql-basics',
    sortOrder: 6,
    titleBn: '`AND`, `OR`, `NOT` ও Precedence',
    titleEn: '`AND`, `OR`, `NOT` & Precedence',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি \`WHERE\` ক্লজে একসাথে একাধিক শর্ত যোগ করতে **\`AND\`**, **\`OR\`** এবং **\`NOT\`** লজিক্যাল অপারেটর ব্যবহার করা হয়। তবে \`AND\` এবং \`OR\` একসাথে লিখলে কোনটি আগে কাজ করবে তা না জানলে ভুল ডেটা চলে আসতে পারে!

## লজিক্যাল অপারেটর ও ব্র্যাকেটের ব্যবহার

\`\`\`text
-- ১. দুটি শর্তই সত্য হতে হবে (AND)
SELECT title, price
FROM courses
WHERE is_published = true AND price <= 1000;

-- ২. AND এর আগে OR কাজ করাতে চাইলে অবশ্যই () দেবে!
SELECT title, level, price
FROM courses
WHERE (level = 'beginner' OR level = 'intermediate')
  AND is_published = true;

-- ৩. কোনো শর্ত বাদ দিতে NOT
SELECT full_name, role
FROM users
WHERE NOT role = 'banned';
\`\`\`

[[important]]
SQL সবসময় **\`AND\`** অপারেটরকে **\`OR\`**-এর আগে মূল্যায়ন (evaluate) করে — ঠিক যেমন যোগের আগে গুণ হয়। তাই \`OR\` ও \`AND\` একসাথে লিখলে সবসময় **প্রথম বন্ধনী \`()\`** ব্যবহার করবে!
[[/important]]

## TryIt: \`AND\` / \`OR\` শর্ত ও ব্র্যাকেট পরীক্ষক

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="run(false)">No () → level='beg' OR level='int' AND pub=true</button>
<button onclick="run(true)">With () → (level='beg' OR level='int') AND pub=true</button>
<pre id="out"></pre>

<script>
  const rows = [
    { title: 'HTML Draft', level: 'beg', pub: false },
    { title: 'CSS Live', level: 'int', pub: true },
    { title: 'JS Live', level: 'beg', pub: true },
  ];
  function run(grouped) {
    const res = rows.filter(r =>
      grouped
        ? (r.level === 'beg' || r.level === 'int') && r.pub
        : r.level === 'beg' || (r.level === 'int' && r.pub)
    );
    document.getElementById('out').textContent =
      res.map(r => r.title + ' [level=' + r.level + ', pub=' + r.pub + ']').join('\\n');
  }
  run(false);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Combine multiple conditions inside \`WHERE\` using **\`AND\`**, **\`OR\`**, and **\`NOT\`**. Understanding operator precedence prevents subtle bugs where rows slip past your filters when \`AND\` and \`OR\` appear together.

## Combining Conditions Safely

\`\`\`text
-- Both conditions must be true
SELECT title, price
FROM courses
WHERE is_published = true AND price <= 1000;

-- Wrap OR clauses in parentheses when mixing with AND
SELECT title, level, price
FROM courses
WHERE (level = 'beginner' OR level = 'intermediate')
  AND is_published = true;

-- Negate a condition with NOT
SELECT full_name, role
FROM users
WHERE NOT role = 'banned';
\`\`\`

[[important]]
PostgreSQL evaluates **\`NOT\`**, then **\`AND\`**, then **\`OR\`**—just like multiplication binds tighter than addition. Whenever you mix \`OR\` with \`AND\`, wrap the \`OR\` group in **parentheses \`()\`** to make intent crystal clear.
[[/important]]

## Try It: Parentheses Precedence Test

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="run(false)">No () → level='beg' OR level='int' AND pub=true</button>
<button onclick="run(true)">With () → (level='beg' OR level='int') AND pub=true</button>
<pre id="out"></pre>

<script>
  const rows = [
    { title: 'HTML Draft', level: 'beg', pub: false },
    { title: 'CSS Live', level: 'int', pub: true },
    { title: 'JS Live', level: 'beg', pub: true },
  ];
  function run(grouped) {
    const res = rows.filter(r =>
      grouped
        ? (r.level === 'beg' || r.level === 'int') && r.pub
        : r.level === 'beg' || (r.level === 'int' && r.pub)
    );
    document.getElementById('out').textContent =
      res.map(r => r.title + ' [level=' + r.level + ', pub=' + r.pub + ']').join('\\n');
  }
  run(false);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্র্যাকেট না থাকলে SQL-এ `AND` ও `OR`-এর মধ্যে কোন অপারেটরটি আগে কাজ করে?',
        questionEn: 'Without parentheses, which boolean operator has higher precedence in PostgreSQL: `AND` or `OR`?',
        explanationBn: '`NOT` সবার আগে, তারপর `AND` এবং সবশেষে `OR` কাজ করে।',
        explanationEn: 'PostgreSQL evaluates `NOT`, then `AND`, and finally `OR`.',
        options: [
          { textBn: '`AND` আগে কাজ করে, তারপর `OR`', textEn: '`AND` binds tighter and runs before `OR`', isCorrect: true },
          { textBn: '`OR` আগে কাজ করে, তারপর `AND`', textEn: '`OR` runs before `AND`', isCorrect: false },
          { textBn: 'দুটোই ডান থেকে বামে চলে', textEn: 'They always run strictly right-to-left', isCorrect: false },
          { textBn: 'PostgreSQL এরর দেয়', textEn: 'PostgreSQL rejects queries mixing both', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ঢাকা বা সিলেটের এমন শিক্ষার্থীদের আনতে চাই যাদের অ্যাকাউন্ট `active = true` — কোন `WHERE` ক্লজটি নির্ভুল?',
        questionEn: 'Which `WHERE` clause fetches active students from either Dhaka or Sylhet?',
        explanationBn: '`(city = \'Dhaka\' OR city = \'Sylhet\')` অংশটিকে বন্ধনীতে রেখে তারপর `AND active = true` দিতে হবে।',
        explanationEn: 'Wrapping the `OR` condition in parentheses ensures `AND active = true` applies to both cities.',
        options: [
          { textBn: '`WHERE (city = \'Dhaka\' OR city = \'Sylhet\') AND active = true`', textEn: '`WHERE (city = \'Dhaka\' OR city = \'Sylhet\') AND active = true`', isCorrect: true },
          { textBn: '`WHERE city = \'Dhaka\' OR city = \'Sylhet\' AND active = true`', textEn: '`WHERE city = \'Dhaka\' OR city = \'Sylhet\' AND active = true`', isCorrect: false },
          { textBn: '`WHERE city = \'Dhaka\' AND city = \'Sylhet\' OR active = true`', textEn: '`WHERE city = \'Dhaka\' AND city = \'Sylhet\' OR active = true`', isCorrect: false },
          { textBn: '`WHERE NOT active = true`', textEn: '`WHERE NOT active = true`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'order-limit',
    groupKey: 'sql-basics',
    sortOrder: 7,
    titleBn: '`ORDER BY`, `LIMIT` ও `OFFSET`',
    titleEn: '`ORDER BY`, `LIMIT` & `OFFSET`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ডাটাবেস থেকে রো সবসময় নির্দিষ্ট ক্রমে আসে না — তাই রেজাল্ট সাজাতে **\`ORDER BY\`** (\`ASC\` ছোট থেকে বড়, \`DESC\` বড় থেকে ছোট), আর পেজিনেশনের জন্য **\`LIMIT\`** ও **\`OFFSET\`** ব্যবহার করা হয়!

## সাজানো ও পেজিনেশন

\`\`\`text
-- ১. সবচেয়ে দামি ৫টি কোর্স দেখাও
SELECT title, price
FROM courses
ORDER BY price DESC
LIMIT 5;

-- ২. Page 2: প্রথম ১০টি বাদ দিয়ে পরের ১০টি আনো
SELECT id, title, created_at
FROM posts
ORDER BY created_at DESC, id ASC
LIMIT 10 OFFSET 10;
\`\`\`

[[tip]]
\`LIMIT\` এবং \`OFFSET\` ব্যবহার করার সময় সবসময় সাথে **\`ORDER BY\`** (যেমন \`ORDER BY created_at DESC, id ASC\`) দেবে — তা না হলে পেজ ২-এ একই আইটেম ডুপ্লিকেট বা এলোমেলো হতে পারে!
[[/tip]]

## TryIt: সর্টিং ও পেজিনেশন (\`LIMIT 2 OFFSET ...\`)

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="setSort('DESC')">ORDER BY score DESC</button>
<button class="alt" onclick="setSort('ASC')">ORDER BY score ASC</button>
<button onclick="setPage(0)">Page 1 (OFFSET 0)</button>
<button class="alt" onclick="setPage(2)">Page 2 (OFFSET 2)</button>
<pre id="out"></pre>

<script>
  const rows = [
    { name: 'Rafi', score: 94 },
    { name: 'Nadia', score: 88 },
    { name: 'Tanvir', score: 75 },
    { name: 'Mina', score: 98 },
  ];
  let dir = 'DESC', off = 0;
  function render() {
    const sorted = [...rows].sort((a, b) => dir === 'DESC' ? b.score - a.score : a.score - b.score);
    const slice = sorted.slice(off, off + 2);
    document.getElementById('out').textContent =
      'ORDER BY score ' + dir + ' LIMIT 2 OFFSET ' + off + '\\n\\n' +
      slice.map(r => r.name + ' → ' + r.score).join('\\n');
  }
  function setSort(d) { dir = d; render(); }
  function setPage(o) { off = o; render(); }
  render();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Without an explicit **\`ORDER BY\`**, PostgreSQL gives no guarantee about row ordering. Sort results ascending (\`ASC\`, the default) or descending (\`DESC\`), then slice pages cleanly using **\`LIMIT\`** and **\`OFFSET\`**.

## Sorting & Deterministic Pagination

\`\`\`text
-- Top 5 most expensive courses
SELECT title, price
FROM courses
ORDER BY price DESC
LIMIT 5;

-- Page 2 (rows 11-20) with a deterministic tie-breaker
SELECT id, title, created_at
FROM posts
ORDER BY created_at DESC, id ASC
LIMIT 10 OFFSET 10;
\`\`\`

[[tip]]
Always pair \`LIMIT\`/\`OFFSET\` with an \`ORDER BY\` that includes a unique tie-breaker column like \`id\`—otherwise rows sharing the same timestamp can appear on two pages or vanish between requests.
[[/tip]]

## Try It: Live Sort & Pagination

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="setSort('DESC')">ORDER BY score DESC</button>
<button class="alt" onclick="setSort('ASC')">ORDER BY score ASC</button>
<button onclick="setPage(0)">Page 1 (OFFSET 0)</button>
<button class="alt" onclick="setPage(2)">Page 2 (OFFSET 2)</button>
<pre id="out"></pre>

<script>
  const rows = [
    { name: 'Rafi', score: 94 },
    { name: 'Nadia', score: 88 },
    { name: 'Tanvir', score: 75 },
    { name: 'Mina', score: 98 },
  ];
  let dir = 'DESC', off = 0;
  function render() {
    const sorted = [...rows].sort((a, b) => dir === 'DESC' ? b.score - a.score : a.score - b.score);
    const slice = sorted.slice(off, off + 2);
    document.getElementById('out').textContent =
      'ORDER BY score ' + dir + ' LIMIT 2 OFFSET ' + off + '\\n\\n' +
      slice.map(r => r.name + ' → ' + r.score).join('\\n');
  }
  function setSort(d) { dir = d; render(); }
  function setPage(o) { off = o; render(); }
  render();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় থেকে ছোট (যেমন সর্বোচ্চ দাম সবার আগে) ক্রমে সাজাতে `ORDER BY`-এর সাথে কোন কীওয়ার্ড লিখতে হয়?',
        questionEn: 'Which keyword sorts rows from highest to lowest value in `ORDER BY`?',
        explanationBn: '`DESC` (Descending) সবচেয়ে বড় মান আগে দেখায়; আর `ASC` (ডিফল্ট) ছোট থেকে বড় সাজায়।',
        explanationEn: '`DESC` sorts descending (largest first), whereas `ASC` is the ascending default.',
        options: [
          { textBn: '`DESC`', textEn: '`DESC`', isCorrect: true },
          { textBn: '`ASC`', textEn: '`ASC`', isCorrect: false },
          { textBn: '`REVERSE`', textEn: '`REVERSE`', isCorrect: false },
          { textBn: '`TOP`', textEn: '`TOP`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রতি পেজে ১০টি আইটেম দেখালে ৩ নম্বর পেজের (২১–৩০তম আইটেম) জন্য `LIMIT` ও `OFFSET` কত হবে?',
        questionEn: 'For 10 items per page, what `LIMIT` and `OFFSET` retrieve Page 3 (items 21–30)?',
        explanationBn: 'প্রথম ২ পেজের মোট ২০টি আইটেম বাদ দিয়ে পরের ১০টি আনতে হবে `LIMIT 10 OFFSET 20`।',
        explanationEn: 'Skip the first 20 items (`OFFSET 20`) and return the next 10 (`LIMIT 10`).',
        options: [
          { textBn: '`LIMIT 10 OFFSET 20`', textEn: '`LIMIT 10 OFFSET 20`', isCorrect: true },
          { textBn: '`LIMIT 20 OFFSET 10`', textEn: '`LIMIT 20 OFFSET 10`', isCorrect: false },
          { textBn: '`LIMIT 10 OFFSET 30`', textEn: '`LIMIT 10 OFFSET 30`', isCorrect: false },
          { textBn: '`LIMIT 3 OFFSET 10`', textEn: '`LIMIT 3 OFFSET 10`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'between-in-like',
    groupKey: 'sql-basics',
    sortOrder: 8,
    titleBn: '`BETWEEN`, `IN`, `LIKE` ও `ILIKE`',
    titleEn: '`BETWEEN`, `IN`, `LIKE` & `ILIKE`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বারবার অনেকগুলো \`OR\` না লিখে আরও সংক্ষেপে সুন্দর SQL লিখতে **\`IN\`**, নির্দিষ্ট রেঞ্জ খুঁজতে **\`BETWEEN\`**, আর নামের অংশ বা প্যাটার্ন ম্যাচ করতে **\`LIKE\`** ও PostgreSQL-এর **\`ILIKE\`** ব্যবহার করা হয়!

## সংক্ষিপ্ত ও শক্তিশালী ফিল্টারিং

\`\`\`text
-- ১. একাধিক নির্দিষ্ট মান একসাথে খোঁজা (IN)
SELECT full_name, city
FROM students
WHERE city IN ('Dhaka', 'Sylhet', 'Rajshahi');

-- ২. রেঞ্জ খোঁজা (BETWEEN দুপাশের সীমা সহ!)
SELECT title, price
FROM courses
WHERE price BETWEEN 500 AND 1500;

-- ৩. কেস-ইনসেন্সিটিভ টেক্সট সার্চ (PostgreSQL ILIKE)
SELECT title
FROM courses
WHERE title ILIKE '%next%'; -- "Next.js", "NEXTJS" সব পাবে!
\`\`\`

[[tip]]
PostgreSQL-এর **\`ILIKE\`** ছোট-বড় হাতের অক্ষর (case) উপেক্ষা করে সার্চ করে! \`%\` মানে শূন্য বা যেকোনো সংখ্যক অক্ষর, আর \`_\` মানে ঠিক একটি অক্ষর।
[[/tip]]

## TryIt: লাইভ \`ILIKE '%...%'\` সার্চ বক্স

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; padding: 6px 8px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #f8fafc; margin-bottom: 8px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<input id="q" value="sql" placeholder="Type to search with ILIKE '%term%'..." oninput="search()" />
<pre id="out"></pre>

<script>
  const titles = ['SQL & PostgreSQL', 'Next.js App Router', 'Advanced SQL Joins', 'Tailwind CSS v4'];
  function search() {
    const term = document.getElementById('q').value.trim().toLowerCase();
    const hits = titles.filter(t => t.toLowerCase().includes(term));
    document.getElementById('out').textContent =
      "WHERE title ILIKE '%" + term + "%'\\n\\n" +
      (hits.length ? hits.join('\\n') : '0 rows matched');
  }
  search();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Skip repetitive \`OR\` chains by matching lists with **\`IN\`**, inclusive ranges with **\`BETWEEN\`**, and wildcard text patterns with **\`LIKE\`** or PostgreSQL's case-insensitive **\`ILIKE\`**.

## Cleaner Filters with \`IN\`, \`BETWEEN\`, and \`ILIKE\`

\`\`\`text
-- Match any value in a list
SELECT full_name, city
FROM students
WHERE city IN ('Dhaka', 'Sylhet', 'Rajshahi');

-- Inclusive numeric or date range
SELECT title, price
FROM courses
WHERE price BETWEEN 500 AND 1500;

-- Case-insensitive substring match in PostgreSQL
SELECT title
FROM courses
WHERE title ILIKE '%next%';
\`\`\`

[[tip]]
In wildcard patterns, \`%\` matches zero or more characters while \`_\` matches exactly one character. Use **\`ILIKE\`** in PostgreSQL whenever user search input should ignore uppercase vs lowercase differences.
[[/tip]]

## Try It: Live \`ILIKE\` Substring Search

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; padding: 6px 8px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #f8fafc; margin-bottom: 8px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<input id="q" value="sql" placeholder="Type to search with ILIKE '%term%'..." oninput="search()" />
<pre id="out"></pre>

<script>
  const titles = ['SQL & PostgreSQL', 'Next.js App Router', 'Advanced SQL Joins', 'Tailwind CSS v4'];
  function search() {
    const term = document.getElementById('q').value.trim().toLowerCase();
    const hits = titles.filter(t => t.toLowerCase().includes(term));
    document.getElementById('out').textContent =
      "WHERE title ILIKE '%" + term + "%'\\n\\n" +
      (hits.length ? hits.join('\\n') : '0 rows matched');
  }
  search();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'PostgreSQL-এ বড় বা ছোট হাতের অক্ষর বিবেচনা না করে `"react"` বা `"React"` দুটোই ম্যাচ করতে কোন অপারেটর ব্যবহার করবে?',
        questionEn: 'Which PostgreSQL pattern operator matches both `"react"` and `"React"` case-insensitively?',
        explanationBn: '`ILIKE` হলো PostgreSQL-এর case-insensitive প্যাটার্ন ম্যাচিং অপারেটর।',
        explanationEn: '`ILIKE` performs case-insensitive pattern matching in PostgreSQL.',
        options: [
          { textBn: '`ILIKE`', textEn: '`ILIKE`', isCorrect: true },
          { textBn: '`LIKE`', textEn: '`LIKE`', isCorrect: false },
          { textBn: '`IN`', textEn: '`IN`', isCorrect: false },
          { textBn: '`BETWEEN`', textEn: '`BETWEEN`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`WHERE price BETWEEN 500 AND 1000` শর্তে `500` এবং `1000` দামের কোর্সগুলো কি অন্তর্ভুক্ত হবে?',
        questionEn: 'Are boundary prices `500` and `1000` included by `WHERE price BETWEEN 500 AND 1000`?',
        explanationBn: 'হ্যাঁ, SQL-এ `BETWEEN a AND b` সর্বদা `a` এবং `b` দুটি প্রান্তীয় মানকেই (inclusive) অন্তর্ভুক্ত করে।',
        explanationEn: 'Yes—`BETWEEN a AND b` is inclusive of both endpoints (`price >= 500 AND price <= 1000`).',
        options: [
          { textBn: 'হ্যাঁ, `500` এবং `1000` দুটিই অন্তর্ভুক্ত হবে (inclusive)', textEn: 'Yes, both `500` and `1000` are included', isCorrect: true },
          { textBn: 'না, শুধু `501` থেকে `999` পর্যন্ত আসবে', textEn: 'No, only values strictly from `501` to `999`', isCorrect: false },
          { textBn: 'শুধু `500` অন্তর্ভুক্ত হবে, `1000` নয়', textEn: 'Only `500` is included, not `1000`', isCorrect: false },
          { textBn: 'কোনো সংখ্যাই ম্যাচ করবে না', textEn: 'Numeric ranges cannot use `BETWEEN`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'null-values',
    groupKey: 'sql-basics',
    sortOrder: 9,
    titleBn: '`NULL`, `IS NULL` ও `COALESCE`',
    titleEn: '`NULL`, `IS NULL` & `COALESCE`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `SQL-এ **\`NULL\`** মানে \`0\` বা খালি স্ট্রিং (\`""\`) নয় — এর অর্থ **অজানা বা অনুপস্থিত মান (missing/unknown value)**! তাই \`=\` দিয়ে কখনোই \`NULL\` তুলনা করা যায় না; এজন্যই **\`IS NULL\`** ও **\`IS NOT NULL\`** ব্যবহার করতে হয়।

## \`IS NULL\` এবং \`COALESCE()\`

\`\`\`text
-- ১. যাদের ফোন নম্বর এখনো যোগ করা হয়নি
SELECT id, full_name
FROM students
WHERE phone IS NULL;

-- ২. NULL পেলে একটি ডিফল্ট মান দেখানো (COALESCE)
SELECT
  full_name,
  COALESCE(phone, 'Not Provided') AS contact_phone
FROM students;
\`\`\`

[[warning]]
ভুলেও \`WHERE phone = NULL\` লিখবে না! SQL-এ \`NULL = NULL\` সবসময় "অজানা" (falsy) হয় বলে একটি সারিও রিটার্ন হবে না — সবসময় লিখবে **\`WHERE phone IS NULL\`**!
[[/warning]]

## TryIt: \`= NULL\` বনাম \`IS NULL\` & \`COALESCE\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="run('eq')">WHERE phone = NULL ❌</button>
<button onclick="run('is')">WHERE phone IS NULL ✅</button>
<button onclick="run('coal')">COALESCE(phone, 'N/A')</button>
<pre id="out"></pre>

<script>
  const rows = [
    { name: 'Rafi', phone: '01711-000000' },
    { name: 'Nadia', phone: null },
    { name: 'Tania', phone: null },
  ];
  function run(mode) {
    const out = document.getElementById('out');
    if (mode === 'eq') {
      out.style.color = '#fca5a5';
      out.textContent = '0 rows returned! (= NULL always evaluates to UNKNOWN)';
    } else if (mode === 'is') {
      out.style.color = '#86efac';
      out.textContent = rows.filter(r => r.phone === null).map(r => r.name + ' (phone: NULL)').join('\\n');
    } else {
      out.style.color = '#93c5fd';
      out.textContent = rows.map(r => r.name + ' → ' + (r.phone ?? 'N/A')).join('\\n');
    }
  }
  run('is');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `In SQL, **\`NULL\`** does not mean zero or an empty string—it represents an **unknown or missing value**. Because unknown cannot equal unknown, comparisons like \`= NULL\` never match; always test with **\`IS NULL\`** or **\`IS NOT NULL\`**, and supply fallbacks with **\`COALESCE()\`**.

## Handling Missing Values Cleanly

\`\`\`text
-- Find students missing a phone number
SELECT id, full_name
FROM students
WHERE phone IS NULL;

-- Substitute a safe fallback whenever phone is NULL
SELECT
  full_name,
  COALESCE(phone, 'Not Provided') AS contact_phone
FROM students;
\`\`\`

[[warning]]
Never write \`WHERE phone = NULL\` or \`WHERE phone <> NULL\`. Both evaluate to UNKNOWN rather than TRUE and quietly return zero rows—always use **\`IS NULL\`** or **\`IS NOT NULL\`**.
[[/warning]]

## Try It: \`IS NULL\` vs \`COALESCE\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="run('eq')">WHERE phone = NULL ❌</button>
<button onclick="run('is')">WHERE phone IS NULL ✅</button>
<button onclick="run('coal')">COALESCE(phone, 'N/A')</button>
<pre id="out"></pre>

<script>
  const rows = [
    { name: 'Rafi', phone: '01711-000000' },
    { name: 'Nadia', phone: null },
    { name: 'Tania', phone: null },
  ];
  function run(mode) {
    const out = document.getElementById('out');
    if (mode === 'eq') {
      out.style.color = '#fca5a5';
      out.textContent = '0 rows returned! (= NULL always evaluates to UNKNOWN)';
    } else if (mode === 'is') {
      out.style.color = '#86efac';
      out.textContent = rows.filter(r => r.phone === null).map(r => r.name + ' (phone: NULL)').join('\\n');
    } else {
      out.style.color = '#93c5fd';
      out.textContent = rows.map(r => r.name + ' → ' + (r.phone ?? 'N/A')).join('\\n');
    }
  }
  run('is');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`email_verified_at` কলামটি ফাঁকা (`NULL`) নয় এমন ইউজারদের খুঁজে বের করতে কোন শর্তটি সঠিক?',
        questionEn: 'Which condition finds users whose `email_verified_at` column is NOT null?',
        explanationBn: 'কোনো মান `NULL` না হওয়া যাচাই করতে সবসময় `IS NOT NULL` লিখতে হয়।',
        explanationEn: 'Use `IS NOT NULL` to match rows where a column has a non-null value.',
        options: [
          { textBn: '`WHERE email_verified_at IS NOT NULL`', textEn: '`WHERE email_verified_at IS NOT NULL`', isCorrect: true },
          { textBn: '`WHERE email_verified_at != NULL`', textEn: '`WHERE email_verified_at != NULL`', isCorrect: false },
          { textBn: '`WHERE email_verified_at <> NULL`', textEn: '`WHERE email_verified_at <> NULL`', isCorrect: false },
          { textBn: '`WHERE NOT email_verified_at = NULL`', textEn: '`WHERE NOT email_verified_at = NULL`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`COALESCE(nickname, full_name, \'Guest\')` ফাংশনটি নিচের কোনটি রিটার্ন করে?',
        questionEn: 'What does `COALESCE(nickname, full_name, \'Guest\')` evaluate to?',
        explanationBn: '`COALESCE` বাম থেকে ডান দিকে চেক করে **প্রথম non-NULL** মানটি রিটার্ন করে।',
        explanationEn: '`COALESCE` returns the first argument from left to right that is not `NULL`.',
        options: [
          { textBn: 'বাম থেকে প্রথম non-NULL মানটি', textEn: 'The first non-NULL value from left to right', isCorrect: true },
          { textBn: 'তিনটি স্ট্রিং একসাথে জোড়া লাগিয়ে দেয়', textEn: 'Concatenates all three strings together', isCorrect: false },
          { textBn: 'সব সময় শেষের মানটি রিটার্ন করে', textEn: 'Always returns the final argument', isCorrect: false },
          { textBn: 'সারিটি ডিলিট করে দেয়', textEn: 'Deletes rows containing NULL', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'insert-update-delete',
    groupKey: 'sql-basics',
    sortOrder: 10,
    titleBn: '`INSERT`, `UPDATE`, `DELETE` ও `RETURNING`',
    titleEn: '`INSERT`, `UPDATE`, `DELETE` & `RETURNING`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুধু ডেটা পড়াই নয় — নতুন রো যোগ করতে **\`INSERT INTO\`**, পরিবর্তন করতে **\`UPDATE\`**, আর মুছতে **\`DELETE FROM\`** ব্যবহার করা হয়। PostgreSQL-এর দারুণ একটি ফিচার হলো **\`RETURNING\`** — যা পরিবর্তনের সাথে সাথেই নতুন ডেটা রিটার্ন করে দেয়!

## ক্রিয়েট, আপডেট, ডিলিট (\`RETURNING\` সহ)

\`\`\`text
-- ১. নতুন শিক্ষার্থী যোগ করে সাথে সাথে id ফিরে পাওয়া
INSERT INTO students (full_name, city)
VALUES ('Tariq Hasan', 'Dhaka')
RETURNING id, full_name;

-- ২. নির্দিষ্ট রো আপডেট (WHERE ছাড়া কখনো UPDATE করবে না!)
UPDATE courses
SET price = 990
WHERE slug = 'sql-basics'
RETURNING id, price;

-- ৩. নির্দিষ্ট রো ডিলিট
DELETE FROM sessions
WHERE expires_at < NOW();
\`\`\`

[[warning]]
**\`UPDATE\`** বা **\`DELETE\`** লেখার আগে সবসময় **\`WHERE\`** ক্লজ আছে কি না দুইবার চেক করবে! \`WHERE\` ভুলে গেলে পুরো টেবিলের সব সারি আপডেট বা মুছে যাবে। আগে \`SELECT\` চালিয়ে দেখে নেবে কোন কোন রো ম্যাচ করছে!
[[/warning]]

## TryIt: CRUD টেবিল ও \`RETURNING\` সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.warn { background: #ef4444; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<button onclick="ins()">INSERT ('Sadia')</button>
<button onclick="upd()">UPDATE price = 990</button>
<button class="warn" onclick="del()">DELETE id = 2</button>
<pre id="out"></pre>

<script>
  let rows = [
    { id: 1, name: 'SQL Basics', price: 1200 },
    { id: 2, name: 'Old Draft', price: 500 },
  ];
  let nextId = 3;
  function show(log) {
    document.getElementById('out').textContent = log + '\\n\\nTable rows:\\n' + JSON.stringify(rows);
  }
  function ins() {
    const r = { id: nextId++, name: 'Sadia Guide', price: 800 };
    rows.push(r);
    show('RETURNING: ' + JSON.stringify(r));
  }
  function upd() {
    const r = rows.find(x => x.id === 1);
    if (r) r.price = 990;
    show('UPDATED & RETURNING: ' + JSON.stringify(r));
  }
  function del() {
    rows = rows.filter(x => x.id !== 2);
    show('DELETED WHERE id = 2');
  }
  show('Ready');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing data in SQL relies on **\`INSERT INTO\`** to create rows, **\`UPDATE ... SET\`** to modify them, and **\`DELETE FROM\`** to remove them. PostgreSQL enhances all three with **\`RETURNING\`**, letting you get back generated IDs or updated columns without an extra \`SELECT\` round trip.

## Create, Update & Delete with \`RETURNING\`

\`\`\`text
-- Insert and get the generated primary key in one query
INSERT INTO students (full_name, city)
VALUES ('Tariq Hasan', 'Dhaka')
RETURNING id, full_name;

-- Always include WHERE on UPDATE!
UPDATE courses
SET price = 990
WHERE slug = 'sql-basics'
RETURNING id, price;

-- Remove expired rows cleanly
DELETE FROM sessions
WHERE expires_at < NOW();
\`\`\`

[[warning]]
Never run \`UPDATE\` or \`DELETE\` without double-checking your **\`WHERE\`** clause first—omitting \`WHERE\` updates or erases every row in the table! Testing the \`WHERE\` condition with a \`SELECT\` first is a great safety habit.
[[/warning]]

## Try It: Live CRUD + \`RETURNING\` Sandbox

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.warn { background: #ef4444; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<button onclick="ins()">INSERT ('Sadia')</button>
<button onclick="upd()">UPDATE price = 990</button>
<button class="warn" onclick="del()">DELETE id = 2</button>
<pre id="out"></pre>

<script>
  let rows = [
    { id: 1, name: 'SQL Basics', price: 1200 },
    { id: 2, name: 'Old Draft', price: 500 },
  ];
  let nextId = 3;
  function show(log) {
    document.getElementById('out').textContent = log + '\\n\\nTable rows:\\n' + JSON.stringify(rows);
  }
  function ins() {
    const r = { id: nextId++, name: 'Sadia Guide', price: 800 };
    rows.push(r);
    show('RETURNING: ' + JSON.stringify(r));
  }
  function upd() {
    const r = rows.find(x => x.id === 1);
    if (r) r.price = 990;
    show('UPDATED & RETURNING: ' + JSON.stringify(r));
  }
  function del() {
    rows = rows.filter(x => x.id !== 2);
    show('DELETED WHERE id = 2');
  }
  show('Ready');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'PostgreSQL-এ `INSERT INTO` করার সাথে সাথে অটো-জেনারেটেড `id` ফিরে পেতে কোন ক্লজ যোগ করা হয়?',
        questionEn: 'Which PostgreSQL clause appended to `INSERT` immediately returns the generated row `id`?',
        explanationBn: '`RETURNING id` যোগ করলে আলাদা `SELECT` কোয়েরি না চালিয়েই নতুন তৈরি হওয়া কলামের মান পাওয়া যায়।',
        explanationEn: '`RETURNING id` outputs the inserted column values directly without a follow-up `SELECT`.',
        options: [
          { textBn: '`RETURNING id`', textEn: '`RETURNING id`', isCorrect: true },
          { textBn: '`OUTPUT id`', textEn: '`OUTPUT id`', isCorrect: false },
          { textBn: '`GET id`', textEn: '`GET id`', isCorrect: false },
          { textBn: '`SEND id`', textEn: '`SEND id`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'যদি ভুলে `WHERE` ক্লজ ছাড়াই `DELETE FROM students;` চালানো হয়, তবে কী ঘটবে?',
        questionEn: 'What happens if you execute `DELETE FROM students;` without a `WHERE` clause?',
        explanationBn: '`WHERE` না থাকলে টেবিলের **সবগুলো রো** মুছে যাবে (যদিও টেবিলের গঠন টিকে থাকবে)।',
        explanationEn: 'Every row in the `students` table will be deleted while leaving the empty table structure intact.',
        options: [
          { textBn: '`students` টেবিলের সব সারি মুছে যাবে', textEn: 'Every single row in `students` gets deleted', isCorrect: true },
          { textBn: 'শুধু প্রথম সারিটি মুছবে', textEn: 'Only the first row is removed', isCorrect: false },
          { textBn: 'PostgreSQL কোনো সারিই মুছবে না', textEn: 'PostgreSQL deletes nothing without WHERE', isCorrect: false },
          { textBn: 'শুধু ফাঁকা সারিগুলো মুছবে', textEn: 'Only NULL rows are removed', isCorrect: false },
        ],
      },
    ],
  },
]
