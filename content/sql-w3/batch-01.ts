import type { SqlChapterDef } from './types'

export const SQL_BATCH_01: SqlChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'sql-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'SQL ও PostgreSQL হোম',
    titleEn: 'SQL & PostgreSQL Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**SQL (Structured Query Language)** হলো রিলেশনাল ডাটাবেসের ভাষা — ই-কমার্স, ব্যাংকিং, সোশ্যাল মিডিয়া বা DevSchool-এর মতো প্রায় প্রতিটি আধুনিক অ্যাপেই ডেটা সংরক্ষণ, খোঁজা ও বিশ্লেষণ করতে **PostgreSQL** ও SQL ব্যবহার করা হয়!

## এই কোর্সে যা শিখবে

- **ফান্ডামেন্টালস:** \`SELECT\`, \`WHERE\`, \`ORDER BY\`, \`LIMIT\`, \`NULL\`, \`INSERT/UPDATE/DELETE\`
- **জয়েন ও অ্যাগ্রিগেশন:** \`COUNT/SUM/AVG\`, \`GROUP BY\`, \`HAVING\`, \`INNER/LEFT JOIN\`, \`CASE WHEN\`
- **PostgreSQL ও স্কিমা ডিজাইন:** \`UUID\`, \`JSONB\`, Constraints, Subqueries, CTE (\`WITH\`), Window Functions, Indexes
- **রিয়েল-ওয়ার্ল্ড ও ক্যাপস্টোন:** Transactions (ACID), SQL Injection প্রতিরোধ, এবং একটি **E-Commerce Analytics DB** প্রজেক্ট!

## তোমার প্রথম SQL কোয়েরি

\`\`\`text
-- প্রকাশিত কোর্সগুলোর নাম ও দাম দেখাও
SELECT title, price
FROM courses
WHERE is_published = true
ORDER BY price ASC;
\`\`\`

## TryIt: প্রথম ইন্টারঅ্যাক্টিভ SQL রেজাল্ট প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  table { width: 100%; border-collapse: collapse; margin-top: 4px; background: #020617; }
  th, td { border: 1px solid #1e293b; padding: 6px 8px; text-align: left; }
  th { color: #a5b4fc; }
</style>

<button onclick="run(true)">Published Only (WHERE)</button>
<button class="alt" onclick="run(false)">All Courses</button>
<table><thead><tr><th>title</th><th>level</th><th>price</th></tr></thead><tbody id="rows"></tbody></table>

<script>
  const data = [
    { title: 'HTML5 Basics', level: 'beginner', price: 0, pub: true },
    { title: 'PostgreSQL Mastery', level: 'intermediate', price: 1200, pub: true },
    { title: 'Secret Draft Course', level: 'advanced', price: 2500, pub: false },
  ];
  function run(onlyPub) {
    const out = onlyPub ? data.filter(r => r.pub) : data;
    document.getElementById('rows').innerHTML = out
      .map(r => '<tr><td>' + r.title + '</td><td>' + r.level + '</td><td>' + r.price + '</td></tr>')
      .join('');
  }
  run(true);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**SQL (Structured Query Language)** is the universal language for working with relational databases. Whether you build web apps, mobile backends, or analytics dashboards, knowing **PostgreSQL** and clean SQL unlocks reliable, fast data modeling and querying.

## What You Will Build & Learn

- **Core queries:** \`SELECT\`, \`WHERE\`, \`ORDER BY\`, \`LIMIT\`, \`NULL\`, and \`INSERT / UPDATE / DELETE\`
- **Aggregation & joins:** \`COUNT/SUM/AVG\`, \`GROUP BY\`, \`HAVING\`, \`INNER/LEFT/FULL JOIN\`, and \`CASE WHEN\`
- **PostgreSQL power features:** \`UUID\`, \`TIMESTAMPTZ\`, \`JSONB\`, constraints, CTEs (\`WITH\`), window functions, and indexes
- **Production readiness:** ACID transactions, parameterized queries against SQL injection, and an **E-Commerce Analytics DB** capstone

## Your First SQL Query

\`\`\`text
-- Fetch published courses sorted by lowest price
SELECT title, price
FROM courses
WHERE is_published = true
ORDER BY price ASC;
\`\`\`

## Try It: Live Table Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  table { width: 100%; border-collapse: collapse; margin-top: 4px; background: #020617; }
  th, td { border: 1px solid #1e293b; padding: 6px 8px; text-align: left; }
  th { color: #a5b4fc; }
</style>

<button onclick="run(true)">Published Only (WHERE)</button>
<button class="alt" onclick="run(false)">All Courses</button>
<table><thead><tr><th>title</th><th>level</th><th>price</th></tr></thead><tbody id="rows"></tbody></table>

<script>
  const data = [
    { title: 'HTML5 Basics', level: 'beginner', price: 0, pub: true },
    { title: 'PostgreSQL Mastery', level: 'intermediate', price: 1200, pub: true },
    { title: 'Secret Draft Course', level: 'advanced', price: 2500, pub: false },
  ];
  function run(onlyPub) {
    const out = onlyPub ? data.filter(r => r.pub) : data;
    document.getElementById('rows').innerHTML = out
      .map(r => '<tr><td>' + r.title + '</td><td>' + r.level + '</td><td>' + r.price + '</td></tr>')
      .join('');
  }
  run(true);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'SQL এর পূর্ণরূপ কী?',
        questionEn: 'What does the acronym SQL stand for?',
        explanationBn: 'SQL মানে Structured Query Language — যা রিলেশনাল ডাটাবেসে ডেটা সংরক্ষণ, খোঁজা ও পরিবর্তনের জন্য ব্যবহৃত হয়।',
        explanationEn: 'SQL stands for Structured Query Language, the standard language for relational databases.',
        options: [
          { textBn: 'Structured Query Language', textEn: 'Structured Query Language', isCorrect: true },
          { textBn: 'Simple Queue Logic', textEn: 'Simple Queue Logic', isCorrect: false },
          { textBn: 'System Quick Link', textEn: 'System Quick Link', isCorrect: false },
          { textBn: 'Static Query Library', textEn: 'Static Query Library', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `courses` টেবিল থেকে নির্দিষ্ট শর্তে শুধু প্রকাশিত কোর্সগুলো দেখাতে কোন SQL ক্লজ ব্যবহার করবে?',
        questionEn: 'Which SQL clause filters rows so only published courses are returned?',
        explanationBn: '`WHERE is_published = true` শুধু সেই সারিগুলো (rows) রিটার্ন করে যেখানে শর্তটি সত্য।',
        explanationEn: 'The `WHERE` clause filters table rows matching a condition like `is_published = true`.',
        options: [
          { textBn: '`WHERE`', textEn: '`WHERE`', isCorrect: true },
          { textBn: '`SORT`', textEn: '`SORT`', isCorrect: false },
          { textBn: '`TABLE`', textEn: '`TABLE`', isCorrect: false },
          { textBn: '`STYLE`', textEn: '`STYLE`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'introduction',
    groupKey: 'sql-basics',
    sortOrder: 2,
    titleBn: 'SQL ও Relational Database কী?',
    titleEn: 'What is SQL & Relational Databases',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি **Relational Database (RDBMS)** যেমন **PostgreSQL** ডেটাকে ঠিক একটি গোছানো স্প্রেডশিটের মতো **টেবিল (Tables)**, **সারি (Rows)** এবং **কলামে (Columns)** সাজিয়ে রাখে। প্রতিটি সারিকে একটি ইউনিক **Primary Key (\`id\`)** দিয়ে আলাদা করা হয়।

## একটি টেবিলের গঠন (\`students\`)

\`\`\`text
-- Table: students
-- Column: id (Primary Key), full_name, email, city
id | full_name   | email                | city
---+-------------+----------------------+----------
1  | Rafi Ahmed  | rafi@example.com     | Dhaka
2  | Nadia Islam | nadia@example.com    | Chattogram
\`\`\`

## "রিলেশনাল" কথাটির মানে কী?

ধরো একজন শিক্ষার্থীর অনেকগুলো এনরোলমেন্ট আছে। সব তথ্য এক বিশাল টেবিলে কপি না করে আমরা আলাদা \`students\` এবং \`enrollments\` টেবিল তৈরি করি এবং \`student_id\` কলাম দিয়ে দুটোকে সংযুক্ত করি — এতেই ডেটা ডুপ্লিকেট হয় না এবং আপডেট করা সহজ হয়!

[[tip]]
PostgreSQL-এ SQL কীওয়ার্ড (যেমন \`SELECT\`, \`FROM\`) বড় হাতের বা ছোট হাতের যেভাবেই লেখো কাজ করে — তবে কোড পরিষ্কার রাখতে কীওয়ার্ড **UPPERCASE** এবং টেবিল/কলাম নাম **snake_case** (\`full_name\`, \`created_at\`) লেখা ইন্ডাস্ট্রি স্ট্যান্ডার্ড।
[[/tip]]

## TryIt: Row ও Column ইনস্পেক্টর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  table { width: 100%; border-collapse: collapse; background: #020617; margin-bottom: 8px; }
  th, td { border: 1px solid #334155; padding: 6px 8px; text-align: left; cursor: pointer; }
  th { color: #a5b4fc; background: #1e293b; }
  td:hover { background: #312e81; }
  #info { color: #86efac; min-height: 18px; }
</style>

<table>
  <tr><th>id (PK)</th><th>full_name</th><th>city</th></tr>
  <tr><td onclick="show(1,'id',1)">1</td><td onclick="show(1,'full_name','Rafi Ahmed')">Rafi Ahmed</td><td onclick="show(1,'city','Dhaka')">Dhaka</td></tr>
  <tr><td onclick="show(2,'id',2)">2</td><td onclick="show(2,'full_name','Nadia Islam')">Nadia Islam</td><td onclick="show(2,'city','Chattogram')">Chattogram</td></tr>
</table>
<div id="info">Click any cell to inspect its Row &amp; Column</div>

<script>
  function show(row, col, val) {
    document.getElementById('info').textContent =
      'Row #' + row + ' | Column "' + col + '" = ' + JSON.stringify(val);
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `A **Relational Database Management System (RDBMS)** like **PostgreSQL** organizes data into structured **tables** made of **rows** (individual records) and **columns** (typed attributes). Each row receives a unique **primary key** so tables can safely link to one another without duplicating information.

## Anatomy of a Table (\`students\`)

\`\`\`text
-- Table: students
id | full_name   | email             | city
---+-------------+-------------------+-----------
1  | Rafi Ahmed  | rafi@example.com  | Dhaka
2  | Nadia Islam | nadia@example.com | Chattogram
\`\`\`

## Why Split Data Into Related Tables?

Instead of repeating a student's name and email on every course enrollment row, keep \`students\` in one table and \`enrollments\` in another, linked by \`student_id\`. Updating an email then happens in one exact place.

[[tip]]
PostgreSQL treats SQL keywords case-insensitively, so writing keywords in **UPPERCASE** (\`SELECT\`, \`FROM\`) and table/column names in **lowercase snake_case** (\`full_name\`, \`created_at\`) keeps queries readable.
[[/tip]]

## Try It: Cell Inspector

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  table { width: 100%; border-collapse: collapse; background: #020617; margin-bottom: 8px; }
  th, td { border: 1px solid #334155; padding: 6px 8px; text-align: left; cursor: pointer; }
  th { color: #a5b4fc; background: #1e293b; }
  td:hover { background: #312e81; }
  #info { color: #86efac; min-height: 18px; }
</style>

<table>
  <tr><th>id (PK)</th><th>full_name</th><th>city</th></tr>
  <tr><td onclick="show(1,'id',1)">1</td><td onclick="show(1,'full_name','Rafi Ahmed')">Rafi Ahmed</td><td onclick="show(1,'city','Dhaka')">Dhaka</td></tr>
  <tr><td onclick="show(2,'id',2)">2</td><td onclick="show(2,'full_name','Nadia Islam')">Nadia Islam</td><td onclick="show(2,'city','Chattogram')">Chattogram</td></tr>
</table>
<div id="info">Click any cell to inspect its Row &amp; Column</div>

<script>
  function show(row, col, val) {
    document.getElementById('info').textContent =
      'Row #' + row + ' | Column "' + col + '" = ' + JSON.stringify(val);
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি রিলেশনাল টেবিলে প্রতিটি সারিকে (row) ইউনিকভাবে শনাক্ত করে কোন কলামটি?',
        questionEn: 'Which constraint uniquely identifies each individual row in a relational database table?',
        explanationBn: 'Primary Key প্রতিটি রো-এর জন্য ইউনিক মান নিশ্চিত করে এবং ফাঁকা (`NULL`) হতে দেয় না।',
        explanationEn: 'A Primary Key enforces uniqueness and non-null identity for every row in the table.',
        options: [
          { textBn: 'Primary Key', textEn: 'Primary Key', isCorrect: true },
          { textBn: 'Order Key', textEn: 'Order Key', isCorrect: false },
          { textBn: 'Comment Column', textEn: 'Comment Column', isCorrect: false },
          { textBn: 'Display Tag', textEn: 'Display Tag', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'PostgreSQL-এ টেবিল ও কলামের নাম রাখার সবচেয়ে প্রচলিত ও নিরাপদ কনভেনশন কোনটি?',
        questionEn: 'What naming convention is standard for tables and columns in PostgreSQL?',
        explanationBn: 'PostgreSQL unquoted identifier-গুলোকে lowercase করে ফেলে, তাই `snake_case` (যেমন `created_at`) সবচেয়ে ঝামেলামুক্ত।',
        explanationEn: 'PostgreSQL folds unquoted names to lowercase, making lowercase `snake_case` cleanest and safest.',
        options: [
          { textBn: 'ছোট হাতের `snake_case` (যেমন `full_name`)', textEn: 'Lowercase `snake_case` (e.g., `full_name`)', isCorrect: true },
          { textBn: 'স্পেসসহ বড় হাতের নাম (যেমন `FULL NAME`)', textEn: 'Spaces with uppercase letters', isCorrect: false },
          { textBn: 'সংখ্যা দিয়ে শুরু (যেমন `123users`)', textEn: 'Starting with digits like `123users`', isCorrect: false },
          { textBn: 'হাইফেনযুক্ত নাম (যেমন `user-list`)', textEn: 'Hyphenated names like `user-list`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'select-basics',
    groupKey: 'sql-basics',
    sortOrder: 3,
    titleBn: '`SELECT` ও কলাম বাছাই করা',
    titleEn: '`SELECT` & Choosing Columns',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `SQL-এ সবচেয়ে বেশি ব্যবহার করা কমান্ড হলো **\`SELECT\`**। এটি দিয়ে তুমি নির্দিষ্ট কোনো টেবিল থেকে ঠিক কোন কোন কলাম দেখতে চাও তা বলে দিতে পারো — আর সবশেষে সেমিকোলন (\`;\`) দিয়ে স্টেটমেন্ট শেষ করবে!

## নির্দিষ্ট কলাম বনাম \`SELECT *\`

\`\`\`text
-- ১. শুধু প্রয়োজনীয় কলামগুলো বাছাই (প্রোডাকশনের জন্য সেরা!)
SELECT id, full_name, city
FROM students;

-- ২. সব কলাম দেখা (শুধু দ্রুত এক্সপ্লোর করার জন্য)
SELECT *
FROM students;
\`\`\`

[[tip]]
প্রোডাকশন অ্যাপে সবসময় **নির্দিষ্ট কলামের নাম** লিখবে (\`SELECT id, full_name\`)। এতে অপ্রয়োজনীয় বড় কলাম বা \`password_hash\`-এর মতো গোপন ডেটা ভুল করে পাঠানো বন্ধ হয় এবং নেটওয়ার্ক ট্রাফিক কমে!
[[/tip]]

## TryIt: কলাম বাছাইকারী (\`SELECT\` প্রিভিউ)

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { margin-right: 10px; cursor: pointer; }
  pre { margin: 8px 0; padding: 8px; background: #1e293b; border-radius: 6px; color: #a5b4fc; }
  table { width: 100%; border-collapse: collapse; background: #020617; }
  th, td { border: 1px solid #334155; padding: 5px 8px; text-align: left; }
</style>

<div>
  <label><input type="checkbox" value="id" checked onchange="render()"> id</label>
  <label><input type="checkbox" value="name" checked onchange="render()"> name</label>
  <label><input type="checkbox" value="city" onchange="render()"> city</label>
  <label><input type="checkbox" value="score" onchange="render()"> score</label>
</div>
<pre id="q"></pre>
<table><thead id="th"></thead><tbody id="tb"></tbody></table>

<script>
  const rows = [
    { id: 1, name: 'Rafi', city: 'Dhaka', score: 92 },
    { id: 2, name: 'Nadia', city: 'Sylhet', score: 88 },
  ];
  function render() {
    const cols = [...document.querySelectorAll('input:checked')].map(i => i.value);
    const active = cols.length ? cols : ['id'];
    document.getElementById('q').textContent = 'SELECT ' + active.join(', ') + ' FROM students;';
    document.getElementById('th').innerHTML = '<tr>' + active.map(c => '<th>' + c + '</th>').join('') + '</tr>';
    document.getElementById('tb').innerHTML = rows
      .map(r => '<tr>' + active.map(c => '<td>' + r[c] + '</td>').join('') + '</tr>')
      .join('');
  }
  render();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**\`SELECT\`** is the foundation of every SQL query—it tells PostgreSQL which columns to retrieve, while **\`FROM\`** names the source table. End each complete SQL statement with a semicolon (\`;\`).

## Explicit Columns vs \`SELECT *\`

\`\`\`text
-- Best practice: request only the columns you need
SELECT id, full_name, city
FROM students;

-- Handy for quick ad-hoc exploration only
SELECT *
FROM students;
\`\`\`

[[tip]]
Avoid \`SELECT *\` in production queries. Listing exact columns cuts payload size, allows index-only scans, and prevents accidentally exposing private fields like \`password_hash\`.
[[/tip]]

## Try It: Interactive Column Picker

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { margin-right: 10px; cursor: pointer; }
  pre { margin: 8px 0; padding: 8px; background: #1e293b; border-radius: 6px; color: #a5b4fc; }
  table { width: 100%; border-collapse: collapse; background: #020617; }
  th, td { border: 1px solid #334155; padding: 5px 8px; text-align: left; }
</style>

<div>
  <label><input type="checkbox" value="id" checked onchange="render()"> id</label>
  <label><input type="checkbox" value="name" checked onchange="render()"> name</label>
  <label><input type="checkbox" value="city" onchange="render()"> city</label>
  <label><input type="checkbox" value="score" onchange="render()"> score</label>
</div>
<pre id="q"></pre>
<table><thead id="th"></thead><tbody id="tb"></tbody></table>

<script>
  const rows = [
    { id: 1, name: 'Rafi', city: 'Dhaka', score: 92 },
    { id: 2, name: 'Nadia', city: 'Sylhet', score: 88 },
  ];
  function render() {
    const cols = [...document.querySelectorAll('input:checked')].map(i => i.value);
    const active = cols.length ? cols : ['id'];
    document.getElementById('q').textContent = 'SELECT ' + active.join(', ') + ' FROM students;';
    document.getElementById('th').innerHTML = '<tr>' + active.map(c => '<th>' + c + '</th>').join('') + '</tr>';
    document.getElementById('tb').innerHTML = rows
      .map(r => '<tr>' + active.map(c => '<td>' + r[c] + '</td>').join('') + '</tr>')
      .join('');
  }
  render();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো টেবিলের সব কলাম একসাথে দেখাতে দ্রুত কোন প্রতীক ব্যবহার করা হয়?',
        questionEn: 'Which wildcard symbol selects every column from a table?',
        explanationBn: '`*` (asterisk) লিখলে টেবিলের সব কলাম রিটার্ন হয়, যেমন `SELECT * FROM students;`।',
        explanationEn: 'An asterisk (`*`) expands to all columns of the table.',
        options: [
          { textBn: '`*`', textEn: '`*`', isCorrect: true },
          { textBn: '`%`', textEn: '`%`', isCorrect: false },
          { textBn: '`#`', textEn: '`#`', isCorrect: false },
          { textBn: '`&`', textEn: '`&`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রোডাকশন কোডে `SELECT *`-এর বদলে কলামের নাম আলাদাভাবে লিখে দেওয়ার প্রধান সুবিধা কী?',
        questionEn: 'Why prefer explicit column names over `SELECT *` in production queries?',
        explanationBn: 'নির্দিষ্ট কলাম নিলে কম ডেটা ট্রান্সফার হয়, পারফরম্যান্স ভালো থাকে এবং গোপন কলাম ভুল করে এক্সপোজ হয় না।',
        explanationEn: 'Selecting only required columns improves efficiency and avoids leaking sensitive fields.',
        options: [
          { textBn: 'কম ডেটা আসে ও গোপন কলাম এক্সপোজ হওয়ার ঝুঁকি কমে', textEn: 'Smaller payloads and lower risk of exposing sensitive columns', isCorrect: true },
          { textBn: '`FROM` ক্লজ লিখতে হয় না', textEn: 'It removes the need for `FROM`', isCorrect: false },
          { textBn: 'ডাটাবেস টেবিল ডিলিট করে দেয়', textEn: 'It drops unused tables automatically', isCorrect: false },
          { textBn: 'সব সংখ্যা শূন্য করে দেয়', textEn: 'It resets numeric fields to zero', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'distinct-alias',
    groupKey: 'sql-basics',
    sortOrder: 4,
    titleBn: '`DISTINCT`, Aliases (`AS`) ও Expressions',
    titleEn: '`DISTINCT`, Aliases (`AS`) & Expressions',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একই শহরে থাকা ১০০ জন শিক্ষার্থীর তালিকা থেকে শুধু **ইউনিক শহরের নাম** বের করতে \`DISTINCT\`, আর কলামের নাম সুন্দর ও অর্থবহ করতে **\`AS\`** (Alias) ব্যবহার করা হয়!

## \`DISTINCT\` ও ক্যালকুলেটেড কলাম

\`\`\`text
-- ১. ডুপ্লিকেট বাদ দিয়ে ইউনিক শহরগুলো দেখাও
SELECT DISTINCT city
FROM students;

-- ২. হিসাব করে নতুন নাম দেওয়া (Alias)
SELECT
  title AS course_title,
  price,
  price * 0.8 AS discounted_price
FROM courses;
\`\`\`

[[note]]
\`AS\` দিয়ে দেওয়া কলামের নাম (alias) শুধু রেজাল্ট টেবিলেই দেখায় — মূল ডাটাবেস টেবিলের কোনো কলামের নাম পরিবর্তন হয় না।
[[/note]]

## TryIt: \`DISTINCT\` ও ডিসকাউন্ট হিসাব

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="show(false)">SELECT city FROM students;</button>
<button onclick="show(true)">SELECT DISTINCT city FROM students;</button>
<pre id="out"></pre>

<script>
  const cities = ['Dhaka', 'Sylhet', 'Dhaka', 'Rajshahi', 'Sylhet', 'Dhaka'];
  function show(uniq) {
    const res = uniq ? [...new Set(cities)] : cities;
    document.getElementById('out').textContent =
      'Rows returned: ' + res.length + '\\n' + res.join('\\n');
  }
  show(false);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Use **\`DISTINCT\`** when you want duplicate rows removed from query output, and **\`AS\`** aliases to give columns and calculated expressions clear, readable labels inside the result set.

## Removing Duplicates & Computing Aliased Columns

\`\`\`text
-- Unique list of student cities
SELECT DISTINCT city
FROM students;

-- Rename columns and compute a derived price
SELECT
  title AS course_title,
  price,
  price * 0.8 AS discounted_price
FROM courses;
\`\`\`

[[note]]
Aliases created with \`AS\` rename columns only inside the returned query result—they never modify the stored table schema.
[[/note]]

## Try It: Compare With & Without \`DISTINCT\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="show(false)">SELECT city FROM students;</button>
<button onclick="show(true)">SELECT DISTINCT city FROM students;</button>
<pre id="out"></pre>

<script>
  const cities = ['Dhaka', 'Sylhet', 'Dhaka', 'Rajshahi', 'Sylhet', 'Dhaka'];
  function show(uniq) {
    const res = uniq ? [...new Set(cities)] : cities;
    document.getElementById('out').textContent =
      'Rows returned: ' + res.length + '\\n' + res.join('\\n');
  }
  show(false);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'রেজাল্ট থেকে একই মানের ডুপ্লিকেট সারি বাদ দিতে কোন কীওয়ার্ড ব্যবহার করবে?',
        questionEn: 'Which keyword eliminates duplicate values from a `SELECT` result set?',
        explanationBn: '`SELECT DISTINCT city` লিখলে প্রতিটি শহর কেবল একবার করে দেখায়।',
        explanationEn: '`DISTINCT` deduplicates identical values in the output rows.',
        options: [
          { textBn: '`DISTINCT`', textEn: '`DISTINCT`', isCorrect: true },
          { textBn: '`ONLY`', textEn: '`ONLY`', isCorrect: false },
          { textBn: '`SINGLE`', textEn: '`SINGLE`', isCorrect: false },
          { textBn: '`TRIM`', textEn: '`TRIM`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো ক্যালকুলেটেড কলাম (যেমন `price * 0.8`) কে রেজাল্টে `sale_price` নামে দেখাতে কী লিখবে?',
        questionEn: 'How do you label the expression `price * 0.8` as `sale_price` in query results?',
        explanationBn: '`AS` কীওয়ার্ড দিয়ে রেজাল্ট কলামের অস্থায়ী alias নাম দেওয়া হয়।',
        explanationEn: 'Use `AS` to assign an alias to a column or calculated expression.',
        options: [
          { textBn: '`price * 0.8 AS sale_price`', textEn: '`price * 0.8 AS sale_price`', isCorrect: true },
          { textBn: '`price * 0.8 RENAME sale_price`', textEn: '`price * 0.8 RENAME sale_price`', isCorrect: false },
          { textBn: '`price * 0.8 IS sale_price`', textEn: '`price * 0.8 IS sale_price`', isCorrect: false },
          { textBn: '`price * 0.8 = sale_price`', textEn: '`price * 0.8 = sale_price`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'where-filtering',
    groupKey: 'sql-basics',
    sortOrder: 5,
    titleBn: '`WHERE` দিয়ে রো ফিল্টারিং',
    titleEn: 'Filtering Rows with `WHERE`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টেবিলে লাখ লাখ রো থাকতে পারে — তার মধ্যে শুধু নির্দিষ্ট শর্ত পূরণ করা সারিগুলো বের করে আনার কাজটি করে **\`WHERE\`** ক্লজ! তুলনা করার জন্য **\`=\`, \`<>\` (বা \`!=\`), \`<\`, \`>\`, \`<=\`, \`>=\`** অপারেটর ব্যবহার করা হয়।

## সাধারণ \`WHERE\` উদাহরণ

\`\`\`text
-- ঢাকার শিক্ষার্থীদের বের করো
SELECT id, full_name
FROM students
WHERE city = 'Dhaka';

-- ৫০০ টাকার বেশি দামের কোর্সগুলো
SELECT title, price
FROM courses
WHERE price > 500;
\`\`\`

[[important]]
SQL-এ স্ট্রিং মান সবসময় **সিঙ্গেল কোট (\`'Dhaka'\`)** এর ভেতরে লিখতে হয় — ডাবল কোট (\`"Dhaka"\`) দিলে PostgreSQL সেটিকে একটি কলামের নাম মনে করে এরর দেবে!
[[/important]]

## TryIt: লাইভ \`WHERE price >= ...\` ফিল্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input[type=range] { vertical-align: middle; width: 160px; }
  pre { margin: 6px 0; padding: 7px; background: #1e293b; border-radius: 6px; color: #a5b4fc; }
  table { width: 100%; border-collapse: collapse; background: #020617; }
  th, td { border: 1px solid #334155; padding: 5px 8px; text-align: left; }
</style>

<label>Min price: <strong id="pv">500</strong></label>
<input type="range" id="r" min="0" max="2000" step="250" value="500" oninput="upd()" />
<pre id="q"></pre>
<table><thead><tr><th>title</th><th>price</th></tr></thead><tbody id="tb"></tbody></table>

<script>
  const courses = [
    { title: 'HTML Free', price: 0 },
    { title: 'CSS Layout', price: 500 },
    { title: 'JavaScript Pro', price: 1000 },
    { title: 'PostgreSQL Deep Dive', price: 1500 },
  ];
  function upd() {
    const min = Number(document.getElementById('r').value);
    document.getElementById('pv').textContent = min;
    document.getElementById('q').textContent = 'SELECT title, price FROM courses WHERE price >= ' + min + ';';
    document.getElementById('tb').innerHTML = courses
      .filter(c => c.price >= min)
      .map(c => '<tr><td>' + c.title + '</td><td>' + c.price + '</td></tr>')
      .join('');
  }
  upd();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real tables hold thousands or millions of rows. The **\`WHERE\`** clause narrows results down to only the rows matching a condition using comparison operators: **\`=\`**, **\`<>\`** (or **\`!=\`**), **\`<\`**, **\`>\`**, **\`<=\`**, and **\`>=\`**.

## Practical \`WHERE\` Queries

\`\`\`text
-- Students located in Dhaka
SELECT id, full_name
FROM students
WHERE city = 'Dhaka';

-- Paid courses priced above 500
SELECT title, price
FROM courses
WHERE price > 500;
\`\`\`

[[important]]
In PostgreSQL, text values always belong in **single quotes** (\`'Dhaka'\`). Double quotes (\`"Dhaka"\`) identify table or column names, not string literals.
[[/important]]

## Try It: Interactive Price Threshold

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input[type=range] { vertical-align: middle; width: 160px; }
  pre { margin: 6px 0; padding: 7px; background: #1e293b; border-radius: 6px; color: #a5b4fc; }
  table { width: 100%; border-collapse: collapse; background: #020617; }
  th, td { border: 1px solid #334155; padding: 5px 8px; text-align: left; }
</style>

<label>Min price: <strong id="pv">500</strong></label>
<input type="range" id="r" min="0" max="2000" step="250" value="500" oninput="upd()" />
<pre id="q"></pre>
<table><thead><tr><th>title</th><th>price</th></tr></thead><tbody id="tb"></tbody></table>

<script>
  const courses = [
    { title: 'HTML Free', price: 0 },
    { title: 'CSS Layout', price: 500 },
    { title: 'JavaScript Pro', price: 1000 },
    { title: 'PostgreSQL Deep Dive', price: 1500 },
  ];
  function upd() {
    const min = Number(document.getElementById('r').value);
    document.getElementById('pv').textContent = min;
    document.getElementById('q').textContent = 'SELECT title, price FROM courses WHERE price >= ' + min + ';';
    document.getElementById('tb').innerHTML = courses
      .filter(c => c.price >= min)
      .map(c => '<tr><td>' + c.title + '</td><td>' + c.price + '</td></tr>')
      .join('');
  }
  upd();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'PostgreSQL-এ স্ট্রিং মান (যেমন `Dhaka`) লেখার সঠিক পদ্ধতি কোনটি?',
        questionEn: 'How must string literals such as `Dhaka` be quoted in PostgreSQL `WHERE` clauses?',
        explanationBn: 'SQL-এ টেক্সট মান সবসময় সিঙ্গেল কোট (`\'Dhaka\'`) দিয়ে লিখতে হয়; ডাবল কোট কলাম বা টেবিলের নাম বোঝায়।',
        explanationEn: 'Single quotes (`\'Dhaka\'`) denote text literals; double quotes reference identifiers.',
        options: [
          { textBn: 'সিঙ্গেল কোটে: `\'Dhaka\'`', textEn: 'Single quotes: `\'Dhaka\'`', isCorrect: true },
          { textBn: 'ডাবল কোটে: `"Dhaka"`', textEn: 'Double quotes: `"Dhaka"`', isCorrect: false },
          { textBn: 'ব্যাকটিকে: `` `Dhaka` ``', textEn: 'Backticks: `` `Dhaka` ``', isCorrect: false },
          { textBn: 'কোনো কোট ছাড়াই: `Dhaka`', textEn: 'Unquoted: `Dhaka`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `courses` টেবিলে দাম `1000` বা তার বেশি এমন কোর্সগুলো খুঁজতে কোন শর্তটি সঠিক?',
        questionEn: 'Which condition matches courses priced at `1000` or higher?',
        explanationBn: '`price >= 1000` সমান (`1000`) এবং বড় সব মানই ম্যাচ করে।',
        explanationEn: '`>=` means greater than or equal to.',
        options: [
          { textBn: '`WHERE price >= 1000`', textEn: '`WHERE price >= 1000`', isCorrect: true },
          { textBn: '`WHERE price > 1000`', textEn: '`WHERE price > 1000`', isCorrect: false },
          { textBn: '`WHERE price <= 1000`', textEn: '`WHERE price <= 1000`', isCorrect: false },
          { textBn: '`WHERE price == 1000`', textEn: '`WHERE price == 1000`', isCorrect: false },
        ],
      },
    ],
  },
]
