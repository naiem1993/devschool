import type { SqlChapterDef } from './types'

export const SQL_BATCH_05: SqlChapterDef[] = [
  // 21. Constraints (NOT NULL, UNIQUE, CHECK & DEFAULT)
  {
    slug: 'constraints',
    groupKey: 'sql-postgres',
    sortOrder: 21,
    titleBn: 'Constraints (NOT NULL, UNIQUE, CHECK, DEFAULT)',
    titleEn: 'Constraints (NOT NULL, UNIQUE, CHECK & DEFAULT)',
    shortTitleBn: 'Constraints',
    shortTitleEn: 'Constraints',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুধু অ্যাপ্লিকেশন কোডে ভ্যালিডেশন রাখাই যথেষ্ট নয়—স্ক্রিপ্ট বা অন্য সার্ভিস থেকেও যেন ভুল ডেটা না ঢোকে সেজন্য ডেটাবেস লেভেলেই **Constraints** বসাতে হয়। PostgreSQL-এ **\`NOT NULL\`**, **\`UNIQUE\`**, **\`CHECK\`** এবং **\`DEFAULT\`** ডেটার শুদ্ধতা নিশ্চিত করে।

## টেবিল তৈরিতে কনস্ট্রেইন্টের ব্যবহার

\`\`\`text
CREATE TABLE IF NOT EXISTS products (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL CONSTRAINT positive_price CHECK (price >= 0),
  discount_pct INTEGER NOT NULL DEFAULT 0 CHECK (discount_pct BETWEEN 0 AND 90),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);
\`\`\`

## একাধিক কলাম মিলে কম্পোজিট \`UNIQUE\` ও \`CHECK\`

একজন শিক্ষার্থী যেন একই কোর্সে দুইবার এনরোল করতে না পারে—এর জন্য **কম্পোজিট \`UNIQUE\`** দারুণ কার্যকর:

\`\`\`text
CREATE TABLE IF NOT EXISTS enrollments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES users(id),
  course_id BIGINT NOT NULL REFERENCES courses(id),
  CONSTRAINT uq_student_course UNIQUE (student_id, course_id)
);
\`\`\`

[[tip]]
\`CONSTRAINT positive_price CHECK (...)\` এভাবে কনস্ট্রেইন্টের একটি স্পষ্ট নাম দিলে প্রোডাকশনে এরর লগে ঠিক কোন নিয়মটি ভেঙেছে তা সহজেই বোঝা যায়!
[[/tip]]

## TryIt: Constraint Validator সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="tryRow(499, 10)">Valid Row</button>
<button class="alt" onclick="tryRow(-50, 10)">Negative Price</button>
<button class="alt" onclick="tryRow(499, 95)">95% Discount</button>
<pre id="out"></pre>

<script>
  function tryRow(price, disc) {
    if (price < 0) {
      document.getElementById('out').textContent = 'ERROR: violates check constraint "positive_price" (price >= 0)';
    } else if (disc < 0 || disc > 90) {
      document.getElementById('out').textContent = 'ERROR: violates check constraint "discount_pct BETWEEN 0 AND 90"';
    } else {
      document.getElementById('out').textContent = 'INSERT OK → price=' + price + ', discount_pct=' + disc;
    }
  }
  tryRow(499, 10);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Application-layer validation is great, but bugs, background scripts, and manual queries can still slip bad data past your API. PostgreSQL **constraints** enforce data integrity directly inside the engine using **\`NOT NULL\`**, **\`UNIQUE\`**, **\`CHECK\`**, and **\`DEFAULT\`**.

## Defining Constraints Inside \`CREATE TABLE\`

\`\`\`text
CREATE TABLE IF NOT EXISTS products (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL CONSTRAINT positive_price CHECK (price >= 0),
  discount_pct INTEGER NOT NULL DEFAULT 0 CHECK (discount_pct BETWEEN 0 AND 90),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);
\`\`\`

## Composite \`UNIQUE\` Across Multiple Columns

Want to guarantee a student can never enroll in the same course twice—even under concurrent requests? Enforce it at the table level:

\`\`\`text
CREATE TABLE IF NOT EXISTS enrollments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES users(id),
  course_id BIGINT NOT NULL REFERENCES courses(id),
  CONSTRAINT uq_student_course UNIQUE (student_id, course_id)
);
\`\`\`

[[tip]]
Naming constraints explicitly (\`CONSTRAINT positive_price CHECK (...)\`) produces clear, searchable PostgreSQL error messages whenever invalid writes are rejected.
[[/tip]]

## Try It: Constraint Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="tryRow(499, 10)">Valid Row</button>
<button class="alt" onclick="tryRow(-50, 10)">Negative Price</button>
<button class="alt" onclick="tryRow(499, 95)">95% Discount</button>
<pre id="out"></pre>

<script>
  function tryRow(price, disc) {
    if (price < 0) {
      document.getElementById('out').textContent = 'ERROR: violates check constraint "positive_price" (price >= 0)';
    } else if (disc < 0 || disc > 90) {
      document.getElementById('out').textContent = 'ERROR: violates check constraint "discount_pct BETWEEN 0 AND 90"';
    } else {
      document.getElementById('out').textContent = 'INSERT OK → price=' + price + ', discount_pct=' + disc;
    }
  }
  tryRow(499, 10);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন কনস্ট্রেইন্টটি নিশ্চিত করে যে একটি কলামে কেবল `>= 1` ধনাত্মক মানই ইনসার্ট বা আপডেট করা যাবে?',
        questionEn: 'Which constraint enforces an expression such as `quantity >= 1` on every insert or update?',
        explanationBn: '`CHECK (quantity >= 1)` শর্তটি প্রতিটি নতুন বা আপডেট করা সারিতে সত্য কি না তা যাচাই করে।',
        explanationEn: 'A `CHECK` constraint validates boolean expressions like `quantity >= 1` before committing writes.',
        options: [
          { textBn: '`CHECK (quantity >= 1)`', textEn: '`CHECK (quantity >= 1)`', isCorrect: true },
          { textBn: '`DEFAULT 1`', textEn: '`DEFAULT 1`', isCorrect: false },
          { textBn: '`UNIQUE`', textEn: '`UNIQUE`', isCorrect: false },
          { textBn: '`NOT NULL`', textEn: '`NOT NULL`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`UNIQUE (user_id, badge_id)` কম্পোজিট কনস্ট্রেইন্ট যোগ করলে টেবিলে কী ঘটে?',
        questionEn: 'What does adding `UNIQUE (user_id, badge_id)` enforce on a table?',
        explanationBn: 'একই ব্যবহারকারী একই ব্যাজ দুবার পেতে পারবে না, তবে আলাদা আলাদা ব্যবহারকারী একই `badge_id` পেতে পারে।',
        explanationEn: 'The same `(user_id, badge_id)` pair can only appear once, while different users can still share the same `badge_id`.',
        options: [
          { textBn: 'একই `(user_id, badge_id)` জোড়া টেবিলে একাধিকবার থাকতে পারে না', textEn: 'No duplicate `(user_id, badge_id)` pairs are allowed', isCorrect: true },
          { textBn: 'প্রতিটি `user_id` পুরো টেবিলে মাত্র একবারই থাকতে পারে', textEn: 'Each `user_id` can appear only once in the table', isCorrect: false },
          { textBn: 'কলাম দুটিতে স্বয়ংক্রিয়ভাবে `0` বসে যায়', textEn: 'Both columns default to `0`', isCorrect: false },
          { textBn: 'টেবিল থেকে পুরোনো সারি মুছে যায়', textEn: 'Old rows are automatically deleted', isCorrect: false },
        ],
      },
    ],
  },

  // 22. Subqueries & EXISTS
  {
    slug: 'subqueries',
    groupKey: 'sql-postgres',
    sortOrder: 22,
    titleBn: 'Subqueries ও EXISTS',
    titleEn: 'Subqueries & EXISTS',
    shortTitleBn: 'Subqueries ও EXISTS',
    shortTitleEn: 'Subqueries & EXISTS',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি SQL কোয়েরির ভেতরে আরেকটি \`SELECT\` কোয়েরি লেখাকে **Subquery** (nested query) বলে। গড় দামের চেয়ে বেশি দামের পণ্য খোঁজা কিংবা অন্তত একটি অর্ডার দিয়েছে এমন ক্রেতা যাচাই করতে Subquery ও **\`EXISTS\`** অত্যন্ত শক্তিশালী।

## Scalar Subquery ও \`IN\` Subquery

\`\`\`text
-- গড় দামের চেয়ে বেশি দামের কোর্সগুলো দেখাও
SELECT title, price
FROM courses
WHERE price > (
  SELECT AVG(price) FROM courses
)
ORDER BY price DESC;
\`\`\`

## \`EXISTS\` বনাম \`NOT IN\` (NULL ফাঁদ!)

যখন সাবকোয়েরিতে কোনো \`NULL\` মান থাকতে পারে, তখন **\`NOT IN\`** অপ্রত্যাশিতভাবে শূন্যটি সারি ফেরত দেয়! কিন্তু **\`NOT EXISTS\`** কখনোই \`NULL\`-এ আটকে যায় না এবং প্রথম মিল পেলেই থেমে যায় (short-circuit):

\`\`\`text
-- যেসব ক্রেতার অন্তত একটি paid অর্ডার আছে (EXISTS দ্রুত ও নিরাপদ)
SELECT c.id, c.full_name
FROM customers c
WHERE EXISTS (
  SELECT 1
  FROM orders o
  WHERE o.customer_id = c.id
    AND o.status = 'paid'
);
\`\`\`

[[warning]]
সাবকোয়েরি থেকে \`NULL\` আসতে পারলে কখনোই \`WHERE id NOT IN (SELECT ...)\` ব্যবহার কোরো না—একটি মাত্র \`NULL\` পুরো \`NOT IN\` ফলাফলকে খালি করে দেয়! সব সময় **\`NOT EXISTS\`** ব্যবহার করো।
[[/warning]]

## TryIt: গড় মানের সাথে তুলনা ও EXISTS প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="aboveAvg()">Courses Above AVG</button>
<button class="alt" onclick="hasPaid()">WHERE EXISTS (paid)</button>
<pre id="out"></pre>

<script>
  const courses = [{ t: 'HTML', p: 400 }, { t: 'SQL', p: 1000 }, { t: 'Next.js', p: 1600 }];
  function aboveAvg() {
    const avg = courses.reduce((s, c) => s + c.p, 0) / courses.length;
    const hit = courses.filter(c => c.p > avg).map(c => c.t + ' (' + c.p + ')');
    document.getElementById('out').textContent = 'AVG price = ' + avg + '\\nAbove AVG: ' + hit.join(', ');
  }
  function hasPaid() {
    document.getElementById('out').textContent = 'EXISTS short-circuits at 1st paid order → Rafi, Nadia';
  }
  aboveAvg();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `A **subquery** is a \`SELECT\` statement nested inside another query. Scalar subqueries let you compare values dynamically (like finding prices above average), while correlated **\`EXISTS\`** subqueries check whether matching child rows exist.

## Scalar Subqueries in \`WHERE\`

\`\`\`text
-- Return courses priced strictly above the catalog average
SELECT title, price
FROM courses
WHERE price > (
  SELECT AVG(price) FROM courses
)
ORDER BY price DESC;
\`\`\`

## Why Prefer \`EXISTS\` & \`NOT EXISTS\` Over \`IN\` / \`NOT IN\`

\`EXISTS\` stops scanning as soon as it finds a single matching row, and \`NOT EXISTS\` is immune to the infamous SQL **\`NOT IN\` + \`NULL\` trap** (where a single \`NULL\` inside the subquery turns the entire \`NOT IN\` filter empty):

\`\`\`text
-- Customers who have placed at least one paid order
SELECT c.id, c.full_name
FROM customers c
WHERE EXISTS (
  SELECT 1
  FROM orders o
  WHERE o.customer_id = c.id
    AND o.status = 'paid'
);
\`\`\`

[[warning]]
Avoid \`WHERE col NOT IN (SELECT nullable_col FROM ...)\`—if the subquery returns even one \`NULL\`, \`NOT IN\` evaluates to unknown and returns **zero rows**. Use \`NOT EXISTS\` instead.
[[/warning]]

## Try It: Scalar Subquery vs EXISTS

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="aboveAvg()">Courses Above AVG</button>
<button class="alt" onclick="hasPaid()">WHERE EXISTS (paid)</button>
<pre id="out"></pre>

<script>
  const courses = [{ t: 'HTML', p: 400 }, { t: 'SQL', p: 1000 }, { t: 'Next.js', p: 1600 }];
  function aboveAvg() {
    const avg = courses.reduce((s, c) => s + c.p, 0) / courses.length;
    const hit = courses.filter(c => c.p > avg).map(c => c.t + ' (' + c.p + ')');
    document.getElementById('out').textContent = 'AVG price = ' + avg + '\\nAbove AVG: ' + hit.join(', ');
  }
  function hasPaid() {
    document.getElementById('out').textContent = 'EXISTS short-circuits at 1st paid order → Rafi, Nadia';
  }
  aboveAvg();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সাবকোয়েরির ভেতরে একটি `NULL` মান থাকলে `WHERE user_id NOT IN (SELECT author_id FROM posts)` কোয়েরিটি কেমন আচরণ করে?',
        questionEn: 'What happens if `WHERE user_id NOT IN (SELECT author_id FROM posts)` encounters a single `NULL` in `author_id`?',
        explanationBn: '`NOT IN` তুলনায় `NULL` থাকলে শর্তটি অজানা (UNKNOWN) হয়ে যায় এবং কোয়েরিটি ০টি সারি ফেরত দেয়!',
        explanationEn: 'Comparing against `NULL` turns `NOT IN` to UNKNOWN for every row, returning zero rows.',
        options: [
          { textBn: 'একটি `NULL` থাকলেই পুরো `NOT IN` শূন্যটি সারি ফেরত দেয়', textEn: 'It unexpectedly returns zero rows', isCorrect: true },
          { textBn: 'PostgreSQL স্বয়ংক্রিয়ভাবে `NULL` বাদ দিয়ে দেয়', textEn: 'PostgreSQL silently skips the `NULL` value', isCorrect: false },
          { textBn: '`NULL` মানগুলোকে সব সময় ম্যাচ হিসেবে ধরে', textEn: 'It treats `NULL` as matching every ID', isCorrect: false },
          { textBn: 'সিনট্যাক্স এরর দেখায়', textEn: 'A syntax error is raised', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কেন `EXISTS (SELECT 1 FROM ...)` কোয়েরি প্রায়ই বড় চাইল্ড টেবিলে `COUNT(*) > 0`-এর চেয়ে দ্রুত চলে?',
        questionEn: 'Why is `EXISTS (SELECT 1 FROM ...)` typically faster than checking `(SELECT COUNT(*) FROM ...) > 0`?',
        explanationBn: '`EXISTS` প্রথম ম্যাচিং সারি পাওয়া মাত্রই স্ক্যান থামিয়ে দেয় (short-circuit); `COUNT(*)` পুরো টেবিল বা সব ম্যাচ গুনতে থাকে।',
        explanationEn: '`EXISTS` short-circuits on the first matching row instead of counting every match.',
        options: [
          { textBn: '`EXISTS` প্রথম ম্যাচিং সারি পেলেই থেমে যায়', textEn: '`EXISTS` short-circuits immediately after finding the first match', isCorrect: true },
          { textBn: '`EXISTS` ইনডেক্স ছাড়াও সব সময় মেমরিতে থাকে', textEn: '`EXISTS` caches every table permanently in RAM', isCorrect: false },
          { textBn: '`COUNT(*)` কখনোই `WHERE` ক্লজে লেখা যায় না', textEn: '`COUNT(*)` cannot appear in subqueries', isCorrect: false },
          { textBn: '`SELECT 1` লেখা হলে কোনো কলাম পড়া লাগে না', textEn: 'Using `1` reads zero disk blocks for any query', isCorrect: false },
        ],
      },
    ],
  },

  // 23. Common Table Expressions (WITH)
  {
    slug: 'ctes-with',
    groupKey: 'sql-postgres',
    sortOrder: 23,
    titleBn: 'CTE বা WITH ক্লজ',
    titleEn: 'Common Table Expressions (WITH)',
    shortTitleBn: 'CTEs (WITH)',
    shortTitleEn: 'CTEs (WITH)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ভেতরের ওপর ভেতর নেস্টেড Subquery লিখলে SQL পড়া ও ডিবাগ করা কঠিন হয়ে পড়ে। **CTE (Common Table Expression)** বা **\`WITH\`** ক্লজ দিয়ে তুমি জটিল কোয়েরিকে ধাপে ধাপে নামযুক্ত অস্থায়ী টেবিলের মতো পরিচ্ছন্নভাবে সাজাতে পারো।

## ধাপে ধাপে \`WITH\` (Chained CTEs)

প্রথম ধাপে ক্রেতাদের মোট খরচ বের করে পরের ধাপে কেবল VIP ক্রেতাদের বাছাই করা যাক:

\`\`\`text
WITH customer_totals AS (
  SELECT
    customer_id,
    SUM(total_amount) AS lifetime_spend,
    COUNT(*) AS order_count
  FROM orders
  WHERE status = 'paid'
  GROUP BY customer_id
),
vip_customers AS (
  SELECT customer_id, lifetime_spend
  FROM customer_totals
  WHERE lifetime_spend >= 5000
)
SELECT u.full_name, v.lifetime_spend
FROM vip_customers v
JOIN users u ON u.id = v.customer_id
ORDER BY v.lifetime_spend DESC;
\`\`\`

## \`WITH RECURSIVE\` দিয়ে ট্রি বা সিরিজ তৈরি

হায়ারার্কি (যেমন ক্যাটাগরির সাব-ক্যাটাগরি) বা সংখ্যার ধারা বানাতে **\`WITH RECURSIVE\`** ব্যবহৃত হয়:

\`\`\`text
-- ১ থেকে ৫ পর্যন্ত সংখ্যার সিরিজ তৈরি
WITH RECURSIVE nums AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM nums WHERE n < 5
)
SELECT n FROM nums;
\`\`\`

[[tip]]
নেস্টেড সাবকোয়েরি ৩ স্তরের বেশি হয়ে গেলেই সেটিকে \`WITH\` CTE-তে ভেঙে নাও—এতে কোডের পাঠযোগ্যতা নাটকীয়ভাবে বেড়ে যায় এবং টিমের অন্যরা সহজে বুঝতে পারে।
[[/tip]]

## TryIt: CTE পাইপলাইন সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="runStep(1)">Step 1: customer_totals</button>
<button class="alt" onclick="runStep(2)">Step 2: vip_customers (&gt;=5000)</button>
<pre id="out"></pre>

<script>
  const totals = [
    { name: 'Rafi', spend: 7200 },
    { name: 'Nadia', spend: 2400 },
    { name: 'Tariq', spend: 5500 }
  ];
  function runStep(s) {
    const list = s === 1 ? totals : totals.filter(x => x.spend >= 5000);
    document.getElementById('out').textContent =
      (s === 1 ? 'CTE 1 (All totals):\\n' : 'CTE 2 (VIP >= 5000 JOIN users):\\n') +
      list.map(x => x.name + ' → ' + x.spend).join('\\n');
  }
  runStep(2);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Deeply nested subqueries quickly become unreadable. A **CTE (Common Table Expression)** introduced with **\`WITH\`** lets you name intermediate result sets and compose complex analytics step by step like modular functions.

## Chaining Readable Steps with \`WITH\`

Each CTE in a \`WITH\` block can reference earlier CTEs cleanly before the final \`SELECT\`:

\`\`\`text
WITH customer_totals AS (
  SELECT
    customer_id,
    SUM(total_amount) AS lifetime_spend,
    COUNT(*) AS order_count
  FROM orders
  WHERE status = 'paid'
  GROUP BY customer_id
),
vip_customers AS (
  SELECT customer_id, lifetime_spend
  FROM customer_totals
  WHERE lifetime_spend >= 5000
)
SELECT u.full_name, v.lifetime_spend
FROM vip_customers v
JOIN users u ON u.id = v.customer_id
ORDER BY v.lifetime_spend DESC;
\`\`\`

## Trees & Sequences with \`WITH RECURSIVE\`

\`\`\`text
-- Generate numbers 1..5 cleanly using a recursive CTE
WITH RECURSIVE nums AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM nums WHERE n < 5
)
SELECT n FROM nums;
\`\`\`

[[tip]]
Whenever a query needs two or more aggregation passes (e.g., sum per customer, then filter/rank those sums), split each pass into its own named \`WITH\` CTE so teammates can verify every step.
[[/tip]]

## Try It: Step Through a CTE Pipeline

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="runStep(1)">Step 1: customer_totals</button>
<button class="alt" onclick="runStep(2)">Step 2: vip_customers (&gt;=5000)</button>
<pre id="out"></pre>

<script>
  const totals = [
    { name: 'Rafi', spend: 7200 },
    { name: 'Nadia', spend: 2400 },
    { name: 'Tariq', spend: 5500 }
  ];
  function runStep(s) {
    const list = s === 1 ? totals : totals.filter(x => x.spend >= 5000);
    document.getElementById('out').textContent =
      (s === 1 ? 'CTE 1 (All totals):\\n' : 'CTE 2 (VIP >= 5000 JOIN users):\\n') +
      list.map(x => x.name + ' → ' + x.spend).join('\\n');
  }
  runStep(2);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `WITH cte_name AS (...)` (CTE)-এর মূল সুবিধা কী?',
        questionEn: 'What is the primary benefit of writing queries with `WITH` CTEs instead of deeply nested subqueries?',
        explanationBn: 'CTE জটিল লজিককে নামযুক্ত ধাপে ভাগ করে পড়ার যোগ্যতা বাড়ায় এবং পরের ধাপ বা মূল কোয়েরিতে রেফার করা যায়।',
        explanationEn: 'CTEs break complex logic into named, top-to-bottom steps that improve readability and maintainability.',
        options: [
          { textBn: 'জটিল কোয়েরিকে পরিষ্কার, নামযুক্ত ধাপে ভাগ করে পড়া ও রক্ষণাবেক্ষণ সহজ করে', textEn: 'Breaks complex queries into clean, named top-to-bottom steps', isCorrect: true },
          { textBn: 'এটি টেবিলের সব পুরোনো ডেটা স্থায়ীভাবে সংরক্ষণ করে রাখে', textEn: 'It persists a permanent table on disk automatically', isCorrect: false },
          { textBn: '`WITH` লিখলে `JOIN` করার প্রয়োজন থাকে না', textEn: 'It eliminates the need for `JOIN` conditions completely', isCorrect: false },
          { textBn: 'এটি কেবল `DELETE` কোয়েরির ভেতরেই কাজ করে', textEn: 'CTEs only work inside `DELETE` statements', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ক্যাটাগরি ট্রি বা ধাপে ধাপে নিজেকে রেফার করার জন্য `WITH`-এর সাথে কোন কীওয়ার্ড যোগ করতে হয়?',
        questionEn: 'Which modifier is required on `WITH` when a CTE references itself to walk hierarchical tree data?',
        explanationBn: 'হায়ারার্কিক্যাল বা রিকার্সিভ কোয়েরির জন্য `WITH RECURSIVE` লিখতে হয়।',
        explanationEn: '`WITH RECURSIVE` enables a CTE to reference itself until a termination condition stops recursion.',
        options: [
          { textBn: '`RECURSIVE` (`WITH RECURSIVE`)', textEn: '`RECURSIVE` (`WITH RECURSIVE`)', isCorrect: true },
          { textBn: '`REPEAT`', textEn: '`REPEAT`', isCorrect: false },
          { textBn: '`LOOP`', textEn: '`LOOP`', isCorrect: false },
          { textBn: '`CASCADE`', textEn: '`CASCADE`', isCorrect: false },
        ],
      },
    ],
  },

  // 24. Window Functions (ROW_NUMBER, RANK, OVER)
  {
    slug: 'window-functions',
    groupKey: 'sql-postgres',
    sortOrder: 24,
    titleBn: 'Window Functions (ROW_NUMBER, RANK, OVER)',
    titleEn: 'Window Functions (ROW_NUMBER, RANK & OVER)',
    shortTitleBn: 'Window Functions',
    shortTitleEn: 'Window Functions',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `\`GROUP BY\` যেখানে একাধিক সারিকে সংকুচিত করে এক সারিতে নামিয়ে আনে, সেখানে **Window Functions** প্রতিটি মূল সারি **অক্ষত রেখেই** তার পাশেই র‍্যাঙ্ক, চলমান যোগফল (running total) বা গ্রুপের গড় হিসাব করতে পারে! এর চাবিকাঠি হলো **\`OVER (...)\`** ক্লজ।

## \`ROW_NUMBER\`, \`RANK\` এবং \`DENSE_RANK\`

| ফাংশন | টাই (সমান মান) হলে কী করে | উদাহরণ (১০০, ৯০, ৯০, ৮০) |
| :--- | :--- | :--- |
| \`ROW_NUMBER()\` | টাই মানলেও ক্রমিক নম্বর দেয় | \`1, 2, 3, 4\` |
| \`RANK()\` | একই র‍্যাঙ্ক দিয়ে পরেরটি স্কিপ করে | \`1, 2, 2, 4\` |
| \`DENSE_RANK()\` | একই র‍্যাঙ্ক দেয়, পরের নম্বর স্কিপ করে না | \`1, 2, 2, 3\` |

\`\`\`text
-- প্রতিটি ক্যাটাগরির ভেতর দাম অনুযায়ী র‍্যাঙ্ক বের করা
SELECT
  category,
  title,
  price,
  RANK() OVER (
    PARTITION BY category
    ORDER BY price DESC
  ) AS price_rank
FROM courses;
\`\`\`

## রানিং টোটাল ও আগের সারির সাথে তুলনা (\`LAG\`)

\`\`\`text
-- প্রতিদিনকার বিক্রি ও চলমান মোট বিক্রি (Running Total)
SELECT
  sale_date,
  revenue,
  SUM(revenue) OVER (ORDER BY sale_date) AS running_total,
  LAG(revenue) OVER (ORDER BY sale_date) AS prev_day_revenue
FROM daily_sales;
\`\`\`

[[tip]]
কোনো গ্রুপের "শীর্ষ ২ বা ৩টি আইটেম" বের করতে হলে CTE-র ভেতরে \`ROW_NUMBER() OVER (PARTITION BY category ORDER BY score DESC) AS rn\` বসিয়ে বাইরে \`WHERE rn <= 3\` ফিল্টার করো—এটি সিনিয়র SQL ইন্টারভিউয়ের সবচেয়ে জনপ্রিয় প্যাটার্ন!
[[/tip]]

## TryIt: Window Ranking পার্থক্য

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="show('ROW_NUMBER')">ROW_NUMBER</button>
<button class="alt" onclick="show('RANK')">RANK</button>
<button class="alt" onclick="show('DENSE_RANK')">DENSE_RANK</button>
<pre id="out"></pre>

<script>
  const rows = [
    { name: 'Rafi', score: 100, rn: 1, r: 1, dr: 1 },
    { name: 'Nadia', score: 90, rn: 2, r: 2, dr: 2 },
    { name: 'Tariq', score: 90, rn: 3, r: 2, dr: 2 },
    { name: 'Hasan', score: 80, rn: 4, r: 4, dr: 3 }
  ];
  function show(fn) {
    const key = fn === 'ROW_NUMBER' ? 'rn' : fn === 'RANK' ? 'r' : 'dr';
    document.getElementById('out').textContent = fn + '():\\n' +
      rows.map(x => x.name + ' (' + x.score + ') → #' + x[key]).join('\\n');
  }
  show('RANK');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Unlike \`GROUP BY\`, which collapses multiple rows into a single summary row, **window functions** calculate rankings, running totals, and cross-row comparisons across a defined "window" **without collapsing individual rows**. Every window function uses the **\`OVER (...)\`** clause.

## \`ROW_NUMBER()\`, \`RANK()\` & \`DENSE_RANK()\`

| Function | Tie Behavior | Scores \`100, 90, 90, 80\` |
| :--- | :--- | :--- |
| \`ROW_NUMBER()\` | Always assigns unique sequential integers | \`1, 2, 3, 4\` |
| \`RANK()\` | Ties share rank, skips next number | \`1, 2, 2, 4\` |
| \`DENSE_RANK()\` | Ties share rank, no gaps | \`1, 2, 2, 3\` |

\`\`\`text
-- Rank courses by price separately inside each category
SELECT
  category,
  title,
  price,
  RANK() OVER (
    PARTITION BY category
    ORDER BY price DESC
  ) AS price_rank
FROM courses;
\`\`\`

## Running Totals & Previous-Row Lookups (\`LAG\`)

\`\`\`text
-- Daily revenue, cumulative running total, and previous day comparison
SELECT
  sale_date,
  revenue,
  SUM(revenue) OVER (ORDER BY sale_date) AS running_total,
  LAG(revenue) OVER (ORDER BY sale_date) AS prev_day_revenue
FROM daily_sales;
\`\`\`

[[tip]]
To fetch the "top N rows per category," compute \`ROW_NUMBER() OVER (PARTITION BY category ORDER BY ...)\` inside a CTE and filter \`WHERE rn <= N\` in the outer query.
[[/tip]]

## Try It: Compare Ranking Functions

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="show('ROW_NUMBER')">ROW_NUMBER</button>
<button class="alt" onclick="show('RANK')">RANK</button>
<button class="alt" onclick="show('DENSE_RANK')">DENSE_RANK</button>
<pre id="out"></pre>

<script>
  const rows = [
    { name: 'Rafi', score: 100, rn: 1, r: 1, dr: 1 },
    { name: 'Nadia', score: 90, rn: 2, r: 2, dr: 2 },
    { name: 'Tariq', score: 90, rn: 3, r: 2, dr: 2 },
    { name: 'Hasan', score: 80, rn: 4, r: 4, dr: 3 }
  ];
  function show(fn) {
    const key = fn === 'ROW_NUMBER' ? 'rn' : fn === 'RANK' ? 'r' : 'dr';
    document.getElementById('out').textContent = fn + '():\\n' +
      rows.map(x => x.name + ' (' + x.score + ') → #' + x[key]).join('\\n');
  }
  show('RANK');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যদি দুজন শিক্ষার্থীর নম্বর সমান (৯০, ৯০) হয়, তাহলে `DENSE_RANK()` তাদের পরের (৮০ পাওয়া) শিক্ষার্থীকে কোন র‍্যাঙ্ক দেবে?',
        questionEn: 'For scores `100, 90, 90, 80` ordered descending, what `DENSE_RANK()` value does `80` receive?',
        explanationBn: '`DENSE_RANK()` একই মানকে `2` র‍্যাঙ্ক দিয়ে কোনো গ্যাপ না রেখে পরেরটিকে `3` দেয় (`1, 2, 2, 3`)।',
        explanationEn: '`DENSE_RANK()` does not skip numbers after ties, giving `80` rank `3`.',
        options: [
          { textBn: '`3`', textEn: '`3`', isCorrect: true },
          { textBn: '`4`', textEn: '`4`', isCorrect: false },
          { textBn: '`2`', textEn: '`2`', isCorrect: false },
          { textBn: '`1`', textEn: '`1`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রতিটি ডিপার্টমেন্টের ভেতর আলাদাভাবে র‍্যাঙ্কিং শুরু করতে `OVER (...)`-এর ভেতর কোন ক্লজ ব্যবহার করবে?',
        questionEn: 'Which clause inside `OVER (...)` resets window calculations separately for each group (like each department)?',
        explanationBn: '`PARTITION BY department_id` টেবিলের সারিগুলো না গুটিয়ে প্রতিটি গ্রুপের জন্য আলাদা উইন্ডো তৈরি করে।',
        explanationEn: '`PARTITION BY` divides rows into independent windows per group while keeping every row.',
        options: [
          { textBn: '`PARTITION BY`', textEn: '`PARTITION BY`', isCorrect: true },
          { textBn: '`HAVING`', textEn: '`HAVING`', isCorrect: false },
          { textBn: '`DISTINCT ON`', textEn: '`DISTINCT ON`', isCorrect: false },
          { textBn: '`EXCEPT`', textEn: '`EXCEPT`', isCorrect: false },
        ],
      },
    ],
  },

  // 25. Indexes, B-Tree & EXPLAIN ANALYZE
  {
    slug: 'indexes-explain',
    groupKey: 'sql-postgres',
    sortOrder: 25,
    titleBn: 'Indexes, B-Tree ও EXPLAIN ANALYZE',
    titleEn: 'Indexes, B-Tree & EXPLAIN ANALYZE',
    shortTitleBn: 'Indexes ও EXPLAIN',
    shortTitleEn: 'Indexes & EXPLAIN',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `টেবিলে ১০ লক্ষ সারি থাকলে \`WHERE email = '...'\` চালাতে PostgreSQL পুরো টেবিল স্ক্যান (**Sequential Scan**) করলে কয়েকশ মিলিসেকেন্ড লেগে যেতে পারে। বইয়ের সূচিপত্রের মতো **Index** (সাধারণত **B-Tree**) তৈরি করলে একই খোঁজ মিলিসেকেন্ডের ভগ্নাংশে নেমে আসে!

## B-Tree, কম্পোজিট এবং Partial Index তৈরি

\`\`\`text
-- একক কলামে B-Tree ইনডেক্স
CREATE INDEX IF NOT EXISTS idx_orders_customer
  ON orders (customer_id);

-- কম্পোজিট ইনডেক্স: বামের কলামটি ফিল্টারে থাকা জরুরি!
CREATE INDEX IF NOT EXISTS idx_orders_cust_created
  ON orders (customer_id, created_at DESC);

-- Partial Index: কেবল পেন্ডিং অর্ডারের ওপর ছোট, সুপার-ফাস্ট ইনডেক্স
CREATE INDEX IF NOT EXISTS idx_orders_pending
  ON orders (created_at)
  WHERE status = 'pending';
\`\`\`

## \`EXPLAIN ANALYZE\` দিয়ে কোয়েরির গতি মাপা

\`\`\`text
EXPLAIN ANALYZE
SELECT id, total_amount
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;
\`\`\`

- **\`Seq Scan\`**: পুরো টেবিল লাইন বাই লাইন পড়া হচ্ছে (বড় টেবিলে ধীর)।
- **\`Index Scan\` / \`Index Only Scan\`**: ইনডেক্স ব্যবহার করে সরাসরি কাঙ্ক্ষিত সারিতে পৌঁছে গেছে!

[[warning]]
প্রতিটি কলামে অন্ধভাবে ইনডেক্স যোগ কোরো না! ইনডেক্স \`SELECT\` দ্রুত করলেও প্রতিটি \`INSERT\`, \`UPDATE\` ও \`DELETE\`-কে ধীর করে দেয়, কারণ তখন সব ইনডেক্সও আপডেট করতে হয়।
[[/warning]]

## TryIt: Seq Scan বনাম B-Tree Index Scan

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="plan(false)">No Index (Seq Scan)</button>
<button onclick="plan(true)">With B-Tree Index</button>
<pre id="out"></pre>

<script>
  function plan(hasIdx) {
    document.getElementById('out').textContent = hasIdx
      ? 'Index Scan using idx_orders_cust_created on orders\\nRows examined: 12 | Execution Time: 0.18 ms'
      : 'Seq Scan on orders (cost=0.00..24510.00)\\nFilter: (customer_id = 42)\\nRows scanned: 1,000,000 | Execution Time: 142.60 ms';
  }
  plan(true);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Scanning every row of a million-row table (**\`Seq Scan\`**) is slow under load. Adding a PostgreSQL **\`B-Tree\` Index** acts like a sorted phonebook so queries jump directly to matching rows in under a millisecond—and **\`EXPLAIN ANALYZE\`** lets you verify the exact execution plan.

## Standard, Composite & Partial Indexes

\`\`\`text
-- Single-column B-Tree index
CREATE INDEX IF NOT EXISTS idx_orders_customer
  ON orders (customer_id);

-- Composite index (leftmost prefix customer_id should appear in WHERE)
CREATE INDEX IF NOT EXISTS idx_orders_cust_created
  ON orders (customer_id, created_at DESC);

-- Partial index: tiny & fast because it only indexes pending orders
CREATE INDEX IF NOT EXISTS idx_orders_pending
  ON orders (created_at)
  WHERE status = 'pending';
\`\`\`

## Measuring Query Plans with \`EXPLAIN ANALYZE\`

\`\`\`text
EXPLAIN ANALYZE
SELECT id, total_amount
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;
\`\`\`

- **\`Seq Scan\`**: Reads the table sequentially page by page.
- **\`Index Scan\` / \`Index Only Scan\`**: Traverses the index directly to matching rows.

[[warning]]
Don't index every column blindly—every extra index uses storage and adds write overhead to \`INSERT\`, \`UPDATE\`, and \`DELETE\` operations. Index based on real slow queries verified with \`EXPLAIN ANALYZE\`.
[[/warning]]

## Try It: Compare EXPLAIN ANALYZE Plans

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="plan(false)">No Index (Seq Scan)</button>
<button onclick="plan(true)">With B-Tree Index</button>
<pre id="out"></pre>

<script>
  function plan(hasIdx) {
    document.getElementById('out').textContent = hasIdx
      ? 'Index Scan using idx_orders_cust_created on orders\\nRows examined: 12 | Execution Time: 0.18 ms'
      : 'Seq Scan on orders (cost=0.00..24510.00)\\nFilter: (customer_id = 42)\\nRows scanned: 1,000,000 | Execution Time: 142.60 ms';
  }
  plan(true);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় টেবিলে অযথা অতিরিক্ত ইনডেক্স যোগ করলে কোন অপারেশনগুলোর গতি কমে যায়?',
        questionEn: 'Adding unnecessary indexes to a large table primarily slows down which operations?',
        explanationBn: 'প্রতিবার নতুন ডেটা লিখলে বা পরিবর্তন করলে (`INSERT`, `UPDATE`, `DELETE`) সংশ্লিষ্ট সব ইনডেক্সকেও আপডেট করতে হয়।',
        explanationEn: 'Writes (`INSERT`, `UPDATE`, `DELETE`) become slower because PostgreSQL must keep every index updated.',
        options: [
          { textBn: '`INSERT`, `UPDATE` এবং `DELETE` (রাইট অপারেশন)', textEn: '`INSERT`, `UPDATE`, and `DELETE` writes', isCorrect: true },
          { textBn: 'একক-কলামের `SELECT` কোয়েরি', textEn: 'Indexed `SELECT` lookups', isCorrect: false },
          { textBn: 'ডেটাবেস স্টার্টআপ টাইম', textEn: 'Initial SQL comment parsing', isCorrect: false },
          { textBn: '`EXPLAIN` কমান্ডের সিনট্যাক্স', textEn: 'The syntax of `EXPLAIN`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন কমান্ডটি কোয়েরিটি **বাস্তবে চালিয়ে** প্রকৃত এক্সিকিউশন টাইম ও প্ল্যান (`Seq Scan` না কি `Index Scan`) দেখায়?',
        questionEn: 'Which command executes a query and reports actual timing alongside whether `Seq Scan` or `Index Scan` was used?',
        explanationBn: '`EXPLAIN ANALYZE` কোয়েরিটি প্রকৃতপক্ষে রান করে বাস্তব সময় ও সারি সংখ্যা দেখায় (তাই `DELETE`/`UPDATE`-এ সাবধানে চালাতে হয়)।',
        explanationEn: '`EXPLAIN ANALYZE` runs the query and prints both the planner strategy and actual execution timings.',
        options: [
          { textBn: '`EXPLAIN ANALYZE`', textEn: '`EXPLAIN ANALYZE`', isCorrect: true },
          { textBn: '`DESCRIBE TABLE`', textEn: '`DESCRIBE TABLE`', isCorrect: false },
          { textBn: '`SHOW INDEXES`', textEn: '`SHOW INDEXES`', isCorrect: false },
          { textBn: '`CHECK QUERY`', textEn: '`CHECK QUERY`', isCorrect: false },
        ],
      },
    ],
  },
]
