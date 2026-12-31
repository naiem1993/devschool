import type { SqlChapterDef } from './types'

export const SQL_BATCH_03: SqlChapterDef[] = [
  {
    slug: 'aggregate-functions',
    groupKey: 'sql-joins',
    sortOrder: 11,
    titleBn: '`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`',
    titleEn: '`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অনেকগুলো সারি থেকে এক নজরে সারাংশ বের করতে — যেমন মোট শিক্ষার্থী কতজন, মোট বিক্রি কত টাকা, বা গড় স্কোর কত — SQL-এ **Aggregate Functions** ব্যবহার করা হয়: **\`COUNT()\`, \`SUM()\`, \`AVG()\`, \`MIN()\`, \`MAX()\`**।

## গুরুত্বপূর্ণ অ্যাগ্রিগেট কোয়েরি

\`\`\`text
-- ১. মোট অর্ডার ও মোট আয় (NULL বাদ দিয়ে হিসাব হয়)
SELECT
  COUNT(*) AS total_orders,
  SUM(total_amount) AS gross_revenue,
  ROUND(AVG(total_amount), 2) AS avg_order_value,
  MIN(total_amount) AS smallest_order,
  MAX(total_amount) AS largest_order
FROM orders
WHERE status = 'paid';

-- ২. ইউনিক ক্রেতা সংখ্যা (COUNT DISTINCT)
SELECT COUNT(DISTINCT user_id) AS unique_buyers
FROM orders;
\`\`\`

[[note]]
**\`COUNT(*)\`** টেবিলের সব সারি গোনে (ফাঁকা কলাম থাকলেও), কিন্তু **\`COUNT(column_name)\`** শুধু সেই সারিগুলো গোনে যেখানে ওই কলামে \`NULL\` নেই!
[[/note]]

## TryIt: লাইভ Aggregate ক্যালকুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="calc('all')">All Orders</button>
<button onclick="calc('paid')">WHERE status = 'paid'</button>
<pre id="out"></pre>

<script>
  const orders = [
    { id: 1, total: 500, status: 'paid' },
    { id: 2, total: 1500, status: 'paid' },
    { id: 3, total: 1000, status: 'cancelled' },
    { id: 4, total: 1000, status: 'paid' },
  ];
  function calc(mode) {
    const list = mode === 'paid' ? orders.filter(o => o.status === 'paid') : orders;
    const sum = list.reduce((s, o) => s + o.total, 0);
    const prices = list.map(o => o.total);
    document.getElementById('out').textContent =
      'COUNT(*) = ' + list.length +
      '\\nSUM(total) = ' + sum +
      '\\nAVG(total) = ' + (sum / list.length).toFixed(2) +
      '\\nMIN / MAX = ' + Math.min(...prices) + ' / ' + Math.max(...prices);
  }
  calc('paid');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `To summarize thousands of rows into a single number—total revenue, average score, or highest price—SQL provides **aggregate functions**: **\`COUNT()\`, \`SUM()\`, \`AVG()\`, \`MIN()\`**, and **\`MAX()\`**.

## Core Aggregate Metrics

\`\`\`text
-- Summary metrics across paid orders
SELECT
  COUNT(*) AS total_orders,
  SUM(total_amount) AS gross_revenue,
  ROUND(AVG(total_amount), 2) AS avg_order_value,
  MIN(total_amount) AS smallest_order,
  MAX(total_amount) AS largest_order
FROM orders
WHERE status = 'paid';

-- Count distinct paying customers
SELECT COUNT(DISTINCT user_id) AS unique_buyers
FROM orders;
\`\`\`

[[note]]
**\`COUNT(*)\`** counts every row regardless of \`NULL\` fields, whereas **\`COUNT(column_name)\`** skips rows where that specific column is \`NULL\`. Likewise, \`SUM\` and \`AVG\` ignore \`NULL\` values automatically.
[[/note]]

## Try It: Live Aggregate Calculator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="calc('all')">All Orders</button>
<button onclick="calc('paid')">WHERE status = 'paid'</button>
<pre id="out"></pre>

<script>
  const orders = [
    { id: 1, total: 500, status: 'paid' },
    { id: 2, total: 1500, status: 'paid' },
    { id: 3, total: 1000, status: 'cancelled' },
    { id: 4, total: 1000, status: 'paid' },
  ];
  function calc(mode) {
    const list = mode === 'paid' ? orders.filter(o => o.status === 'paid') : orders;
    const sum = list.reduce((s, o) => s + o.total, 0);
    const prices = list.map(o => o.total);
    document.getElementById('out').textContent =
      'COUNT(*) = ' + list.length +
      '\\nSUM(total) = ' + sum +
      '\\nAVG(total) = ' + (sum / list.length).toFixed(2) +
      '\\nMIN / MAX = ' + Math.min(...prices) + ' / ' + Math.max(...prices);
  }
  calc('paid');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো টেবিলের একটি কলামে `NULL` মান থাকলেও সবগুলো সারি গণনা করার জন্য কী লিখবে?',
        questionEn: 'Which expression counts every row in a table even when some columns contain `NULL`?',
        explanationBn: '`COUNT(*)` সম্পূর্ণ সারিগুলোকে গোনে (কোনো নির্দিষ্ট কলামের NULL বাদ দেয় না)।',
        explanationEn: '`COUNT(*)` counts total rows regardless of whether individual fields are `NULL`.',
        options: [
          { textBn: '`COUNT(*)`', textEn: '`COUNT(*)`', isCorrect: true },
          { textBn: '`SUM(*)`', textEn: '`SUM(*)`', isCorrect: false },
          { textBn: '`AVG(*)`', textEn: '`AVG(*)`', isCorrect: false },
          { textBn: '`COUNT(NULL)`', textEn: '`COUNT(NULL)`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ডুপ্লিকেট বাদ দিয়ে ঠিক কতজন আলাদা ইউজার অর্ডার করেছে তা গুনতে কোন এক্সপ্রেশনটি সঠিক?',
        questionEn: 'How do you count the number of unique customers who placed orders?',
        explanationBn: '`COUNT(DISTINCT user_id)` প্রতিটি ইউনিক `user_id`-কে কেবল একবার করে গোনে।',
        explanationEn: 'Wrapping `DISTINCT column` inside `COUNT(...)` counts each distinct value once.',
        options: [
          { textBn: '`COUNT(DISTINCT user_id)`', textEn: '`COUNT(DISTINCT user_id)`', isCorrect: true },
          { textBn: '`DISTINCT COUNT(user_id)`', textEn: '`DISTINCT COUNT(user_id)`', isCorrect: false },
          { textBn: '`SUM(DISTINCT user_id)`', textEn: '`SUM(DISTINCT user_id)`', isCorrect: false },
          { textBn: '`MAX(user_id)`', textEn: '`MAX(user_id)`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'group-by-having',
    groupKey: 'sql-joins',
    sortOrder: 12,
    titleBn: '`GROUP BY` ও `HAVING`',
    titleEn: '`GROUP BY` & `HAVING`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো টেবিলের একটিমাত্র মোট সংখ্যার বদলে প্রতিটি শহর, ক্যাটাগরি বা ইউজার অনুযায়ী আলাদা আলাদা যোগফল বা গড় বের করতে **\`GROUP BY\`** ব্যবহার করা হয়! আর গ্রুপ করার **পরের** ফলাফলের ওপর শর্ত বসাতে হলে \`WHERE\` নয়, **\`HAVING\`** লিখতে হয়।

## \`GROUP BY\` ও \`HAVING\` একসাথে

\`\`\`text
-- প্রতি শহরের শিক্ষার্থী সংখ্যা, যেখানে অন্তত ৫ জন আছে
SELECT
  city,
  COUNT(*) AS student_count
FROM students
WHERE is_active = true       -- ১. আগে অ্যাক্টিভ রো ফিল্টার
GROUP BY city                -- ২. শহর অনুযায়ী গ্রুপ
HAVING COUNT(*) >= 5         -- ৩. গ্রুপের সংখ্যার ওপর শর্ত
ORDER BY student_count DESC; -- ৪. সাজানো
\`\`\`

[[important]]
**\`WHERE\` বনাম \`HAVING\`:** \`WHERE\` কাজ করে গ্রুপ করার **আগে** (প্রতিটি সারির ওপর), আর \`HAVING\` কাজ করে গ্রুপ হওয়ার **পরে** (অ্যাগ্রিগেট \`COUNT()\`, \`SUM()\` ইত্যাদির ওপর)।
[[/important]]

## TryIt: \`GROUP BY city\` ও \`HAVING COUNT >= ...\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="grp(1)">All Cities (HAVING >= 1)</button>
<button onclick="grp(2)">Popular Only (HAVING COUNT(*) >= 2)</button>
<pre id="out"></pre>

<script>
  const students = ['Dhaka', 'Sylhet', 'Dhaka', 'Rajshahi', 'Dhaka', 'Sylhet'];
  function grp(min) {
    const counts = {};
    for (const c of students) counts[c] = (counts[c] || 0) + 1;
    const rows = Object.entries(counts).filter(([, n]) => n >= min);
    document.getElementById('out').textContent =
      'GROUP BY city HAVING COUNT(*) >= ' + min + '\\n\\n' +
      rows.map(([c, n]) => c.padEnd(10) + ' | count = ' + n).join('\\n');
  }
  grp(1);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When you need totals or counts *per category*, *per city*, or *per customer*, group matching rows with **\`GROUP BY\`**. To filter groups based on an aggregate like \`COUNT(*) >= 5\` or \`SUM(total) > 1000\`, use **\`HAVING\`**—not \`WHERE\`.

## Grouping Rows & Filtering Groups

\`\`\`text
-- Active students per city with at least 5 learners
SELECT
  city,
  COUNT(*) AS student_count
FROM students
WHERE is_active = true       -- 1. Filter individual rows first
GROUP BY city                -- 2. Group remaining rows by city
HAVING COUNT(*) >= 5         -- 3. Keep only large groups
ORDER BY student_count DESC; -- 4. Sort final summary
\`\`\`

[[important]]
\`WHERE\` filters individual rows *before* grouping, whereas \`HAVING\` filters aggregated groups *after* \`GROUP BY\`. PostgreSQL also requires every non-aggregated column in \`SELECT\` to appear in \`GROUP BY\`.
[[/important]]

## Try It: Interactive \`GROUP BY\` + \`HAVING\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="grp(1)">All Cities (HAVING >= 1)</button>
<button onclick="grp(2)">Popular Only (HAVING COUNT(*) >= 2)</button>
<pre id="out"></pre>

<script>
  const students = ['Dhaka', 'Sylhet', 'Dhaka', 'Rajshahi', 'Dhaka', 'Sylhet'];
  function grp(min) {
    const counts = {};
    for (const c of students) counts[c] = (counts[c] || 0) + 1;
    const rows = Object.entries(counts).filter(([, n]) => n >= min);
    document.getElementById('out').textContent =
      'GROUP BY city HAVING COUNT(*) >= ' + min + '\\n\\n' +
      rows.map(([c, n]) => c.padEnd(10) + ' | count = ' + n).join('\\n');
  }
  grp(1);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'গ্রুপ করার পর অ্যাগ্রিগেট মানের (`SUM(total) > 5000`) ওপর ভিত্তি করে ফিল্টার করতে কোন ক্লজটি ব্যবহার করবে?',
        questionEn: 'Which clause filters grouped results by an aggregate condition such as `SUM(total) > 5000`?',
        explanationBn: '`GROUP BY`-এর পরে অ্যাগ্রিগেট ফাংশন ফিল্টার করতে `HAVING` ব্যবহার করা হয় (`WHERE` এখানে এরর দেয়)।',
        explanationEn: '`HAVING` filters groups after aggregation, whereas `WHERE` runs prior to grouping.',
        options: [
          { textBn: '`HAVING`', textEn: '`HAVING`', isCorrect: true },
          { textBn: '`WHERE`', textEn: '`WHERE`', isCorrect: false },
          { textBn: '`ORDER BY`', textEn: '`ORDER BY`', isCorrect: false },
          { textBn: '`DISTINCT`', textEn: '`DISTINCT`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি PostgreSQL কোয়েরিতে `SELECT city, COUNT(*) FROM students;` চালালে কী ঘটবে?',
        questionEn: 'What happens if you run `SELECT city, COUNT(*) FROM students;` without `GROUP BY city`?',
        explanationBn: 'অ্যাগ্রিগেট ফাংশনের সাথে সাধারণ কলাম (`city`) রাখলে PostgreSQL-এ অবশ্যই `GROUP BY city` লিখতে হয়, নাহলে এরর আসে।',
        explanationEn: 'PostgreSQL raises an error because non-aggregated column `city` must appear in a `GROUP BY` clause.',
        options: [
          { textBn: 'এরর দেবে — `city` কলামটি অবশ্যই `GROUP BY city`-তে থাকতে হবে', textEn: 'Error: `city` must appear in `GROUP BY`', isCorrect: true },
          { textBn: 'অটোমেটিক শহর অনুযায়ী গ্রুপ হয়ে যাবে', textEn: 'It automatically groups by `city`', isCorrect: false },
          { textBn: 'শুধু প্রথম শহরটি প্রিন্ট করবে', textEn: 'It returns only the first city silently', isCorrect: false },
          { textBn: 'সব রো ডিলিট হয়ে যাবে', textEn: 'All rows get deleted', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'primary-foreign-keys',
    groupKey: 'sql-joins',
    sortOrder: 13,
    titleBn: 'Primary Keys, Foreign Keys ও Relations',
    titleEn: 'Primary Keys, Foreign Keys & Relations',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `দুটি টেবিলের মধ্যে নিরাপদ ও নির্ভরযোগ্য সম্পর্ক গড়তে **Primary Key** এবং **Foreign Key (\`REFERENCES\`)** ব্যবহার করা হয়। এতে কখনোই এমন কোনো এনরোলমেন্ট বা অর্ডার সেভ হতে পারবে না যার মূল ইউজার বা কোর্স টেবিলে অস্তিত্ব নেই!

## One-to-Many সম্পর্ক (\`REFERENCES\`)

\`\`\`text
CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL
);

CREATE TABLE enrollments (
  id SERIAL PRIMARY KEY,
  course_id INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL
);
\`\`\`

## \`ON DELETE CASCADE\` বনাম \`ON DELETE RESTRICT\`

- **\`CASCADE\`:** মূল কোর্স ডিলিট করলে তার সব এনরোলমেন্ট বা লেসন অটোমেটিক ডিলিট হয়ে যাবে।
- **\`RESTRICT\` (ডিফল্ট):** চাইল্ড রো থাকা অবস্থায় প্যারেন্ট রো ডিলিট করতে দেবে না (যেমন পেমেন্ট ইতিহাস থাকা কাস্টমার ডিলিট আটকানো)।

[[tip]]
ই-কমার্সের অর্ডার বা ইনভয়েস টেবিলে \`ON DELETE RESTRICT\` রাখাই নিরাপদ — যেন পেমেন্ট রেকর্ড থাকা কোনো কাস্টমার ভুল করে ডিলিট না হয়!
[[/tip]]

## TryIt: Foreign Key ইন্টেগ্রিটি পরীক্ষক

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="ins(1)">INSERT course_id = 1</button>
<button class="alt" onclick="ins(999)">INSERT course_id = 999</button>
<pre id="out">Courses table IDs: [1, 2]</pre>

<script>
  const validCourses = new Set([1, 2]);
  function ins(cid) {
    const out = document.getElementById('out');
    if (validCourses.has(cid)) {
      out.style.color = '#86efac';
      out.textContent = 'INSERT OK ✅ — course_id=' + cid + ' exists in courses(id)!';
    } else {
      out.style.color = '#fca5a5';
      out.textContent = 'ERROR ❌ — violates foreign key constraint: course_id=' + cid + ' not in courses!';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Relationships between PostgreSQL tables are enforced directly by the database using **Primary Keys** and **Foreign Keys (\`REFERENCES\`)**. A foreign key guarantees referential integrity—no enrollment or order row can point to a parent record that does not exist.

## One-to-Many Schema with \`REFERENCES\`

\`\`\`text
CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL
);

CREATE TABLE enrollments (
  id SERIAL PRIMARY KEY,
  course_id INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL
);
\`\`\`

## Delete Behaviors

- **\`ON DELETE CASCADE\`:** Deleting a parent automatically deletes dependent child rows (great for comments or post tags).
- **\`ON DELETE RESTRICT\` (default):** Blocks deleting a parent while child rows reference it (crucial for orders or invoices).

[[tip]]
Pair foreign keys with indexes on child columns in PostgreSQL—primary keys are auto-indexed, while foreign key columns are not indexed automatically.
[[/tip]]

## Try It: Foreign Key Integrity Check

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<button onclick="ins(1)">INSERT course_id = 1</button>
<button class="alt" onclick="ins(999)">INSERT course_id = 999</button>
<pre id="out">Courses table IDs: [1, 2]</pre>

<script>
  const validCourses = new Set([1, 2]);
  function ins(cid) {
    const out = document.getElementById('out');
    if (validCourses.has(cid)) {
      out.style.color = '#86efac';
      out.textContent = 'INSERT OK ✅ — course_id=' + cid + ' exists in courses(id)!';
    } else {
      out.style.color = '#fca5a5';
      out.textContent = 'ERROR ❌ — violates foreign key constraint: course_id=' + cid + ' not in courses!';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো চাইল্ড টেবিলের (`orders`) কলাম যখন প্যারেন্ট টেবিলের (`users.id`) সাথে যুক্ত থাকে, তখন সেই সংযোগকারী কলামকে কী বলে?',
        questionEn: 'What is a column in `orders` called when it enforces a valid reference to `users.id`?',
        explanationBn: 'অন্য টেবিলের Primary Key কে রেফারেন্স করা কলামটিকে **Foreign Key** বলে।',
        explanationEn: 'A Foreign Key enforces that every value matches an existing Primary Key in the referenced table.',
        options: [
          { textBn: 'Foreign Key', textEn: 'Foreign Key', isCorrect: true },
          { textBn: 'Composite Sort Key', textEn: 'Composite Sort Key', isCorrect: false },
          { textBn: 'Alias Key', textEn: 'Alias Key', isCorrect: false },
          { textBn: 'View Key', textEn: 'View Key', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো ব্লগ পোস্ট ডিলিট করলে তার সব কমেন্ট যেন স্বয়ংক্রিয়ভাবে মুছে যায়, সেজন্য `REFERENCES posts(id)`-এর সাথে কী যোগ করবে?',
        questionEn: 'Which option on a foreign key deletes child comments automatically when their parent post is deleted?',
        explanationBn: '`ON DELETE CASCADE` প্যারেন্ট রো ডিলিট হওয়ার সাথে সাথে সব চাইল্ড রো মুছে দেয়।',
        explanationEn: '`ON DELETE CASCADE` removes dependent child rows when the parent row is deleted.',
        options: [
          { textBn: '`ON DELETE CASCADE`', textEn: '`ON DELETE CASCADE`', isCorrect: true },
          { textBn: '`ON DELETE KEEP`', textEn: '`ON DELETE KEEP`', isCorrect: false },
          { textBn: '`ON UPDATE LOCK`', textEn: '`ON UPDATE LOCK`', isCorrect: false },
          { textBn: '`AUTO DROP`', textEn: '`AUTO DROP`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'inner-join',
    groupKey: 'sql-joins',
    sortOrder: 14,
    titleBn: '`INNER JOIN` দিয়ে টেবিল জোড়া দেওয়া',
    titleEn: 'Combining Tables with `INNER JOIN`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি টেবিলে \`orders\` আছে আর আরেকটিতে \`customers\` — দুটো টেবিলকে \`customer_id\`-এর ভিত্তিতে জুড়ে দিয়ে অর্ডারের সাথে ক্রেতার নাম দেখাতে **\`INNER JOIN\`** ব্যবহার করা হয়! এটি শুধু সেই সারিগুলো দেখায় যেগুলো **দুই টেবিলেই ম্যাচ করে**।

## \`INNER JOIN\` উদাহরণ (টেবিল Alias সহ)

\`\`\`text
SELECT
  o.id AS order_id,
  c.full_name,
  o.total_amount
FROM orders o
INNER JOIN customers c
  ON o.customer_id = c.id
ORDER BY o.id DESC;
\`\`\`

## \`JOIN\` লেখার পরিষ্কার নিয়ম

- প্রতিটি টেবিলকে ছোট **alias** দাও (\`orders o\`, \`customers c\`)।
- দুটি টেবিলেই \`id\` কলাম থাকলে সবসময় **\`o.id\`** বা **\`c.id\`** উল্লেখ করো, নাহলে "ambiguous column" এরর আসবে!

[[tip]]
শুধু \`JOIN\` লিখলেও SQL সেটিকে ডিফল্টভাবে \`INNER JOIN\` ধরেই কাজ করে — তবে কোড পরিষ্কার রাখতে \`INNER JOIN\` বা \`LEFT JOIN\` পুরোটা লেখাই ভালো অভ্যাস।
[[/tip]]

## TryIt: দুই টেবিলের \`INNER JOIN\` প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; margin-bottom: 8px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="joinRows()">Run INNER JOIN orders o ON o.cid = c.id</button>
<pre id="out">customers: 1=Rafi, 2=Nadia | orders: #10(cid=1), #11(cid=2)</pre>

<script>
  const cust = [{ id: 1, name: 'Rafi' }, { id: 2, name: 'Nadia' }, { id: 3, name: 'Tania (no order)' }];
  const ord = [{ id: 10, cid: 1, total: 950 }, { id: 11, cid: 2, total: 1400 }];
  function joinRows() {
    const out = ord.map(o => {
      const c = cust.find(x => x.id === o.cid);
      return c ? ('order #' + o.id + ' | ' + c.name + ' | ' + o.total) : null;
    }).filter(Boolean);
    document.getElementById('out').textContent = out.join('\\n') + '\\n(Tania skipped: 0 matching orders)';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real queries rarely read from just one table. **\`INNER JOIN\`** connects two related tables on a matching key (like \`o.customer_id = c.id\`) and returns only pairs that match in **both** tables.

## Readable \`INNER JOIN\` with Table Aliases

\`\`\`text
SELECT
  o.id AS order_id,
  c.full_name,
  o.total_amount
FROM orders o
INNER JOIN customers c
  ON o.customer_id = c.id
ORDER BY o.id DESC;
\`\`\`

## Clean Join Habits

- Assign short table aliases (\`o\`, \`c\`) so every column stays concise.
- Qualify shared column names like \`o.id\` or \`c.id\` to avoid "column reference is ambiguous" errors.

[[tip]]
Writing plain \`JOIN\` in PostgreSQL means \`INNER JOIN\` by default—spelling out \`INNER JOIN\` makes your intent unmistakable alongside \`LEFT JOIN\`.
[[/tip]]

## Try It: Interactive \`INNER JOIN\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; margin-bottom: 8px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="joinRows()">Run INNER JOIN orders o ON o.cid = c.id</button>
<pre id="out">customers: 1=Rafi, 2=Nadia | orders: #10(cid=1), #11(cid=2)</pre>

<script>
  const cust = [{ id: 1, name: 'Rafi' }, { id: 2, name: 'Nadia' }, { id: 3, name: 'Tania (no order)' }];
  const ord = [{ id: 10, cid: 1, total: 950 }, { id: 11, cid: 2, total: 1400 }];
  function joinRows() {
    const out = ord.map(o => {
      const c = cust.find(x => x.id === o.cid);
      return c ? ('order #' + o.id + ' | ' + c.name + ' | ' + o.total) : null;
    }).filter(Boolean);
    document.getElementById('out').textContent = out.join('\\n') + '\\n(Tania skipped: 0 matching orders)';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`INNER JOIN`-এর ক্ষেত্রে কোন সারিগুলো ফলাফলে আসে?',
        questionEn: 'Which rows appear in the output of an `INNER JOIN` between two tables?',
        explanationBn: '`INNER JOIN` কেবল সেই সারিগুলোই রিটার্ন করে যেখানে দুই টেবিলের সংযোগ শর্তটি (`ON ...`) ম্যাচ করে।',
        explanationEn: '`INNER JOIN` keeps only rows with matching keys in both tables.',
        options: [
          { textBn: 'শুধু দুই টেবিলেই ম্যাচ করা সারিগুলো', textEn: 'Only rows matching the `ON` condition in both tables', isCorrect: true },
          { textBn: 'ম্যাচ না করলেও বাম টেবিলের সব সারি', textEn: 'Every row from the left table regardless of match', isCorrect: false },
          { textBn: 'সবগুলো সারির গুণফল (Cartesian product)', textEn: 'Every possible pair (Cartesian product)', isCorrect: false },
          { textBn: 'শুধু `NULL` থাকা সারিগুলো', textEn: 'Only rows containing `NULL`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি টেবিলেই `id` কলাম থাকলে `SELECT id FROM orders o JOIN customers c ...` দিলে কেন এরর আসে?',
        questionEn: 'Why does PostgreSQL reject `SELECT id` when joining `orders` and `customers` if both tables have an `id` column?',
        explanationBn: 'কোন টেবিলের `id` চাওয়া হয়েছে তা স্পষ্ট না থাকায় "ambiguous column" এরর আসে; তাই `o.id` বা `c.id` লিখতে হয়।',
        explanationEn: 'Without a table prefix like `o.id` or `c.id`, PostgreSQL reports an ambiguous column error.',
        options: [
          { textBn: 'কোন টেবিলের `id` বোঝানো হয়েছে তা অস্পষ্ট (ambiguous), তাই `o.id` লিখতে হবে', textEn: 'The column name is ambiguous; qualify it as `o.id` or `c.id`', isCorrect: true },
          { textBn: 'SQL-এ প্রাইমারি কী সিলেক্ট করা নিষিদ্ধ', textEn: 'Selecting primary keys is forbidden in joins', isCorrect: false },
          { textBn: '`JOIN`-এ কেবল ১টি কলাম সিলেক্ট করা যায়', textEn: 'Only one column may be selected per join', isCorrect: false },
          { textBn: 'টেবিল অ্যালিয়াস ব্যবহার করলে কলাম বাদ দিতে হয়', textEn: 'Table aliases remove the `id` column', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'left-right-full-join',
    groupKey: 'sql-joins',
    sortOrder: 15,
    titleBn: '`LEFT`, `RIGHT` ও `FULL OUTER JOIN`',
    titleEn: '`LEFT`, `RIGHT` & `FULL OUTER JOIN`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কখনো কখনো ডান টেবিলে কোনো ম্যাচ না থাকলেও বাম টেবিলের **সবগুলো সারি** দেখাতে হয় — যেমন সব শিক্ষার্থীর তালিকা, এমনকি যারা এখনো কোনো কোর্সে এনরোল করেনি! ঠিক এই কাজটিই করে **\`LEFT JOIN\`**!

## \`LEFT JOIN\` বনাম \`FULL OUTER JOIN\`

\`\`\`text
-- ১. সব শিক্ষার্থী + তাদের অর্ডার (অর্ডার না থাকলে NULL দেখাবে)
SELECT
  s.full_name,
  COUNT(o.id) AS order_count
FROM students s
LEFT JOIN orders o
  ON o.student_id = s.id
GROUP BY s.id, s.full_name;

-- ২. এমন শিক্ষার্থী খোঁজা যারা কখনোই অর্ডার করেনি (Anti-Join!)
SELECT s.id, s.full_name
FROM students s
LEFT JOIN orders o ON o.student_id = s.id
WHERE o.id IS NULL;
\`\`\`

[[tip]]
বাস্তব প্রজেক্টে ডেভেলপাররা \`RIGHT JOIN\` খুব কম ব্যবহার করে — কারণ টেবিলের অবস্থান পাল্টে লিখলে যেকোনো \`RIGHT JOIN\`-কে আরও সহজবোধ্য **\`LEFT JOIN\`** হিসেবে লেখা যায়!
[[/tip]]

## TryIt: \`INNER JOIN\` বনাম \`LEFT JOIN\` বনাম \`FULL JOIN\`

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="j('INNER')">INNER JOIN</button>
<button onclick="j('LEFT')">LEFT JOIN</button>
<button class="alt" onclick="j('FULL')">FULL OUTER JOIN</button>
<pre id="out"></pre>

<script>
  function j(kind) {
    const out = document.getElementById('out');
    if (kind === 'INNER') {
      out.textContent = 'INNER JOIN → only matched rows:\\nRafi | Order #10';
    } else if (kind === 'LEFT') {
      out.textContent = 'LEFT JOIN → all students + NULL if no order:\\nRafi | Order #10\\nNadia | NULL (0 orders)';
    } else {
      out.textContent = 'FULL OUTER JOIN → unmatched from BOTH sides:\\nRafi | Order #10\\nNadia | NULL\\nNULL | Orphan Order #99';
    }
  }
  j('LEFT');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Whereas \`INNER JOIN\` drops unmatched rows, **\`LEFT JOIN\`** keeps every row from the left table and fills missing right-table columns with \`NULL\`. You also have **\`RIGHT JOIN\`** and **\`FULL OUTER JOIN\`** when you need unmatched rows from the right or both sides.

## \`LEFT JOIN\` & Finding Unmatched Records

\`\`\`text
-- All students with their order count (including 0)
SELECT
  s.full_name,
  COUNT(o.id) AS order_count
FROM students s
LEFT JOIN orders o
  ON o.student_id = s.id
GROUP BY s.id, s.full_name;

-- Anti-join pattern: students who never placed an order
SELECT s.id, s.full_name
FROM students s
LEFT JOIN orders o ON o.student_id = s.id
WHERE o.id IS NULL;
\`\`\`

[[tip]]
Most teams prefer \`LEFT JOIN\` over \`RIGHT JOIN\` because flipping table order keeps queries reading cleanly top-to-bottom. Also remember to check \`WHERE o.id IS NULL\` after a \`LEFT JOIN\`—never put \`o.id IS NULL\` inside \`ON\`.
[[/tip]]

## Try It: Compare Join Types

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="j('INNER')">INNER JOIN</button>
<button onclick="j('LEFT')">LEFT JOIN</button>
<button class="alt" onclick="j('FULL')">FULL OUTER JOIN</button>
<pre id="out"></pre>

<script>
  function j(kind) {
    const out = document.getElementById('out');
    if (kind === 'INNER') {
      out.textContent = 'INNER JOIN → only matched rows:\\nRafi | Order #10';
    } else if (kind === 'LEFT') {
      out.textContent = 'LEFT JOIN → all students + NULL if no order:\\nRafi | Order #10\\nNadia | NULL (0 orders)';
    } else {
      out.textContent = 'FULL OUTER JOIN → unmatched from BOTH sides:\\nRafi | Order #10\\nNadia | NULL\\nNULL | Orphan Order #99';
    }
  }
  j('LEFT');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`students s LEFT JOIN enrollments e ON e.student_id = s.id` চালালে যে শিক্ষার্থী এখনো কোনো কোর্সে এনরোল করেনি তার ফলাফল কেমন হবে?',
        questionEn: 'In `students s LEFT JOIN enrollments e`, what appears for a student with zero enrollments?',
        explanationBn: '`LEFT JOIN` বাম টেবিলের (`students`) সারিটি ধরে রাখে এবং ডান টেবিলের (`enrollments`) কলামগুলোতে `NULL` বসিয়ে দেয়।',
        explanationEn: '`LEFT JOIN` keeps the student row and fills unmatched columns from `enrollments` with `NULL`.',
        options: [
          { textBn: 'শিক্ষার্থী থাকবে এবং `enrollments`-এর কলামগুলোতে `NULL` দেখাবে', textEn: 'The student row is kept with `NULL` in `enrollments` columns', isCorrect: true },
          { textBn: 'শিক্ষার্থীটি রেজাল্ট থেকে বাদ পড়ে যাবে', textEn: 'The student row is dropped from the result', isCorrect: false },
          { textBn: 'PostgreSQL এরর দেখাবে', textEn: 'PostgreSQL throws a join error', isCorrect: false },
          { textBn: 'অটোমেটিক একটি ফাঁকা এনরোলমেন্ট তৈরি হবে', textEn: 'A new enrollment row is inserted automatically', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি টেবিলের (`left` ও `right`) ম্যাচ করা এবং ম্যাচ না করা **উভয়** পাশের সব সারিই রেজাল্টে দেখতে হলে কোন জয়েন ব্যবহার করবে?',
        questionEn: 'Which join returns matched rows plus unmatched rows from BOTH the left and right tables?',
        explanationBn: '`FULL OUTER JOIN` বাম ও ডান উভয় টেবিলেরই সব সারি অন্তর্ভুক্ত করে, যেখানে ম্যাচ নেই সেখানে `NULL` থাকে।',
        explanationEn: '`FULL OUTER JOIN` preserves unmatched rows from both sides of the join.',
        options: [
          { textBn: '`FULL OUTER JOIN`', textEn: '`FULL OUTER JOIN`', isCorrect: true },
          { textBn: '`INNER JOIN`', textEn: '`INNER JOIN`', isCorrect: false },
          { textBn: '`LEFT JOIN`', textEn: '`LEFT JOIN`', isCorrect: false },
          { textBn: '`NATURAL CROSS JOIN`', textEn: '`NATURAL CROSS JOIN`', isCorrect: false },
        ],
      },
    ],
  },
]
