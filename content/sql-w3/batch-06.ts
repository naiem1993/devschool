import type { SqlChapterDef } from './types'

export const SQL_BATCH_06: SqlChapterDef[] = [
  // 26. Transactions & ACID
  {
    slug: 'transactions-acid',
    groupKey: 'sql-real-world',
    sortOrder: 26,
    titleBn: 'Transactions (BEGIN, COMMIT, ROLLBACK) ও ACID',
    titleEn: 'Transactions (BEGIN, COMMIT, ROLLBACK) & ACID',
    shortTitleBn: 'Transactions ও ACID',
    shortTitleEn: 'Transactions & ACID',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একজন গ্রাহক ৫০০ টাকা অন্য অ্যাকাউন্টে পাঠাচ্ছে: প্রথম অ্যাকাউন্ট থেকে টাকা কাটা হলো, কিন্তু দ্বিতীয় অ্যাকাউন্টে যোগ হওয়ার ঠিক আগেই সার্ভার ক্র্যাশ করল! এই ধরনের আংশিক ব্যর্থতা ঠেকাতে SQL-এ একাধিক স্টেটমেন্টকে একটি অবিভাজ্য ইউনিট হিসেবে চালানো হয়—একেই **Transaction** বলে।

## ACID-এর ৪টি মূল স্তম্ভ

- **Atomicity (অবিভাজ্যতা)**: সব স্টেটমেন্ট সফল হবে (**\`COMMIT\`**), নইলে একটিও না—পুরোটাই ফেরত (**\`ROLLBACK\`**) যাবে।
- **Consistency (সামঞ্জস্যতা)**: ডেটাবেসের সব কনস্ট্রেইন্ট (\`CHECK\`, \`FOREIGN KEY\`) সব সময় অক্ষুণ্ণ থাকবে।
- **Isolation (পৃথকতা)**: পাশাপাশি চলা দুটি ট্রানজ্যাকশন একে অপরের অসমাপ্ত ডেটা নষ্ট করবে না।
- **Durability (স্থায়িত্ব)**: \`COMMIT\` হয়ে গেলে বিদ্যুৎ চলে গেলেও ডেটা ডিস্কে স্থায়ীভাবে টিকে থাকবে।

\`\`\`text
BEGIN;

-- ১. প্রেরকের অ্যাকাউন্ট থেকে ৫০০ টাকা কাটো
UPDATE accounts
SET balance = balance - 500
WHERE id = 1 AND balance >= 500;

-- ২. প্রাপকের অ্যাকাউন্টে ৫০০ টাকা যোগ করো
UPDATE accounts
SET balance = balance + 500
WHERE id = 2;

COMMIT; -- অথবা কোনো ভুল হলে ROLLBACK;
\`\`\`

[[tip]]
উচ্চ ট্রাফিকে স্টক বা ব্যালেন্স আপডেট করার সময় \`SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;\` চালালে ট্রানজ্যাকশন শেষ না হওয়া পর্যন্ত ওই সারিটি অন্য কারো রাইট থেকে লক থাকে (race condition রোধ হয়)।
[[/tip]]

## TryIt: ব্যাংক ট্রান্সফার COMMIT বনাম ROLLBACK

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="tx(true)">Transfer 500 → COMMIT</button>
<button class="alt" onclick="tx(false)">Simulate Error → ROLLBACK</button>
<pre id="out"></pre>

<script>
  function tx(ok) {
    let a = 1000, b = 300;
    if (ok) {
      a -= 500; b += 500;
      document.getElementById('out').textContent = 'BEGIN → Debit A (-500) → Credit B (+500) → COMMIT\\nAccount A: ' + a + ' | Account B: ' + b;
    } else {
      document.getElementById('out').textContent = 'BEGIN → Debit A (-500) → ERROR on Credit B → ROLLBACK\\nAccount A: ' + a + ' | Account B: ' + b + ' (Unchanged!)';
    }
  }
  tx(true);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Imagine transferring $500 between accounts: the debit succeeds, then the server crashes before the credit writes. A **database transaction** groups multiple statements into a single all-or-nothing unit so partial failures never corrupt your data.

## The Four ACID Guarantees

- **Atomicity**: Either every statement succeeds (**\`COMMIT\`**) or none do (**\`ROLLBACK\`**).
- **Consistency**: Every constraint (\`CHECK\`, \`UNIQUE\`, foreign keys) remains valid before and after the transaction.
- **Isolation**: Concurrent transactions do not overwrite or observe each other's uncommitted changes incorrectly.
- **Durability**: Once committed, changes survive crashes or restarts safely.

\`\`\`text
BEGIN;

UPDATE accounts
SET balance = balance - 500
WHERE id = 1 AND balance >= 500;

UPDATE accounts
SET balance = balance + 500
WHERE id = 2;

COMMIT; -- Or ROLLBACK if anything fails
\`\`\`

[[tip]]
When updating inventory counts or wallet balances concurrently, read the row with \`SELECT ... FOR UPDATE\` inside the transaction so another request waits instead of double-spending.
[[/tip]]

## Try It: COMMIT vs ROLLBACK Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 6px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="tx(true)">Transfer 500 → COMMIT</button>
<button class="alt" onclick="tx(false)">Simulate Error → ROLLBACK</button>
<pre id="out"></pre>

<script>
  function tx(ok) {
    let a = 1000, b = 300;
    if (ok) {
      a -= 500; b += 500;
      document.getElementById('out').textContent = 'BEGIN → Debit A (-500) → Credit B (+500) → COMMIT\\nAccount A: ' + a + ' | Account B: ' + b;
    } else {
      document.getElementById('out').textContent = 'BEGIN → Debit A (-500) → ERROR on Credit B → ROLLBACK\\nAccount A: ' + a + ' | Account B: ' + b + ' (Unchanged!)';
    }
  }
  tx(true);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ACID-এর কোন বৈশিষ্ট্যটি নিশ্চিত করে যে ট্রানজ্যাকশনের মাঝপথে কোনো এরর হলে সব পরিবর্তন বাতিল হয়ে আগের অবস্থায় ফিরে যাবে?',
        questionEn: 'Which ACID property guarantees that an aborted transaction leaves zero partial changes behind?',
        explanationBn: '**Atomicity** নিশ্চিত করে যে ট্রানজ্যাকশনের সব অপারেশন একসাথে সফল হবে অথবা পুরোটি `ROLLBACK` হয়ে যাবে।',
        explanationEn: '**Atomicity** treats all statements inside a transaction as an indivisible unit—all succeed or all roll back.',
        options: [
          { textBn: 'Atomicity', textEn: 'Atomicity', isCorrect: true },
          { textBn: 'Durability', textEn: 'Durability', isCorrect: false },
          { textBn: 'Indexing', textEn: 'Indexing', isCorrect: false },
          { textBn: 'Normalization', textEn: 'Normalization', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি ট্রানজ্যাকশন যেন একই সাথে একই ওয়ালেট সারি পড়ে ডাবল-স্পেন্ডিং করতে না পারে সেজন্য ট্রানজ্যাকশনের ভেতর `SELECT`-এর শেষে কী যোগ করা হয়?',
        questionEn: 'Which locking clause appended to a `SELECT` inside a transaction prevents concurrent transactions from modifying the selected row until commit?',
        explanationBn: '`SELECT ... FOR UPDATE` নির্বাচিত সারিগুলোতে রো-লেভেল লক বসায় যতক্ষণ না ট্রানজ্যাকশন `COMMIT` বা `ROLLBACK` হয়।',
        explanationEn: '`FOR UPDATE` locks the selected rows against concurrent writes until the transaction finishes.',
        options: [
          { textBn: '`FOR UPDATE`', textEn: '`FOR UPDATE`', isCorrect: true },
          { textBn: '`WITH CHECK`', textEn: '`WITH CHECK`', isCorrect: false },
          { textBn: '`RETURNING`', textEn: '`RETURNING`', isCorrect: false },
          { textBn: '`UNION ALL`', textEn: '`UNION ALL`', isCorrect: false },
        ],
      },
    ],
  },

  // 27. Views & Basic PostgreSQL Functions
  {
    slug: 'views-functions',
    groupKey: 'sql-real-world',
    sortOrder: 27,
    titleBn: 'Views ও PostgreSQL Functions',
    titleEn: 'Views & Basic PostgreSQL Functions',
    shortTitleBn: 'Views ও Functions',
    shortTitleEn: 'Views & Functions',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বারবার একই বড় \`JOIN\` আর \`GROUP BY\` কোয়েরি না লিখে সেটিকে একটি নামযুক্ত ভার্চুয়াল টেবিল হিসেবে সংরক্ষণ করার নামই **View**! আর ভারী ড্যাশবোর্ডের ফলাফল ক্যাশ করে রাখতে চাইলে PostgreSQL-এর **Materialized View** ও পুনর্ব্যবহারযোগ্য লজিকের জন্য **SQL Functions** ব্যবহার করা হয়।

## সাধারণ View বনাম Materialized View

- **\`CREATE OR REPLACE VIEW\`**: কোনো ডেটা স্টোর করে না; প্রতিবার কোয়েরি চালালে ভেতরের আসল \`SELECT\` চালিয়ে তাজা ডেটা আনে।
- **\`CREATE MATERIALIZED VIEW\`**: কোয়েরির ফলাফল ডিস্কে ক্যাশ করে রাখে—ফলে রিড খুব দ্রুত হয়, এবং প্রয়োজনে \`REFRESH MATERIALIZED VIEW\` দিয়ে রিফ্রেশ করা যায়।

\`\`\`text
-- সাধারণ View: ক্রেতাদের অর্ডার সামারি
CREATE OR REPLACE VIEW customer_summary AS
SELECT
  u.id AS user_id,
  u.full_name,
  COUNT(o.id) AS total_orders,
  COALESCE(SUM(o.total_amount), 0) AS total_spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.full_name;
\`\`\`

## ছোট পুনর্ব্যবহারযোগ্য SQL Function তৈরি

\`\`\`text
-- ট্যাক্সসহ চূড়ান্ত মূল্য হিসাব করার SQL ফাংশন
CREATE OR REPLACE FUNCTION apply_vat(amount NUMERIC, vat_pct NUMERIC DEFAULT 15)
RETURNS NUMERIC
LANGUAGE SQL
IMMUTABLE
AS $$
  SELECT ROUND(amount * (1 + vat_pct / 100), 2);
$$;

SELECT apply_vat(1000); -- ফলাফল: 1150.00
\`\`\`

[[info]]
ড্যাশবোর্ডের চার্টে কয়েক লক্ষ সারি অ্যাগ্রিগেট করতে হলে \`MATERIALIZED VIEW\` ব্যবহার করে পটভূমিতে (cron job-এ) \`REFRESH MATERIALIZED VIEW CONCURRENTLY\` চালালে ইউজার পেজ লোডে শূন্য দেরি অনুভব করবে।
[[/info]]

## TryIt: View বনাম Materialized View

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="viewMode('view')">Standard VIEW</button>
<button class="alt" onclick="viewMode('mat')">MATERIALIZED VIEW</button>
<button class="alt" onclick="viewMode('fn')">SQL Function</button>
<pre id="out"></pre>

<script>
  function viewMode(m) {
    if (m === 'view') {
      document.getElementById('out').textContent = 'VIEW → Always live data (runs underlying SELECT every time)';
    } else if (m === 'mat') {
      document.getElementById('out').textContent = 'MATERIALIZED VIEW → Cached snapshot on disk (~0.2 ms reads!)\\nUpdate with: REFRESH MATERIALIZED VIEW ...';
    } else {
      document.getElementById('out').textContent = 'SELECT apply_vat(1000, 15) → 1150.00';
    }
  }
  viewMode('view');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Instead of repeating complex multi-table \`JOIN\` and \`GROUP BY\` queries across your app, you can save a reusable virtual table as a **View**. For heavy analytics queries, PostgreSQL also supports cached **Materialized Views** and custom **SQL Functions**.

## Standard Views vs Materialized Views

- **Standard \`VIEW\`**: Stores only the query definition; reads execute the underlying query live every time.
- **\`MATERIALIZED VIEW\`**: Persists the computed snapshot on disk for instant reads; update snapshots with \`REFRESH MATERIALIZED VIEW\`.

\`\`\`text
CREATE OR REPLACE VIEW customer_summary AS
SELECT
  u.id AS user_id,
  u.full_name,
  COUNT(o.id) AS total_orders,
  COALESCE(SUM(o.total_amount), 0) AS total_spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.full_name;
\`\`\`

## Writing a Reusable PostgreSQL SQL Function

\`\`\`text
CREATE OR REPLACE FUNCTION apply_vat(amount NUMERIC, vat_pct NUMERIC DEFAULT 15)
RETURNS NUMERIC
LANGUAGE SQL
IMMUTABLE
AS $$
  SELECT ROUND(amount * (1 + vat_pct / 100), 2);
$$;

SELECT apply_vat(1000); -- returns 1150.00
\`\`\`

[[info]]
Dashboard metrics computed over millions of rows load instantaneously when backed by a \`MATERIALIZED VIEW\` refreshed periodically with \`REFRESH MATERIALIZED VIEW CONCURRENTLY\`.
[[/info]]

## Try It: Compare Views & Functions

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="viewMode('view')">Standard VIEW</button>
<button class="alt" onclick="viewMode('mat')">MATERIALIZED VIEW</button>
<button class="alt" onclick="viewMode('fn')">SQL Function</button>
<pre id="out"></pre>

<script>
  function viewMode(m) {
    if (m === 'view') {
      document.getElementById('out').textContent = 'VIEW → Always live data (runs underlying SELECT every time)';
    } else if (m === 'mat') {
      document.getElementById('out').textContent = 'MATERIALIZED VIEW → Cached snapshot on disk (~0.2 ms reads!)\\nUpdate with: REFRESH MATERIALIZED VIEW ...';
    } else {
      document.getElementById('out').textContent = 'SELECT apply_vat(1000, 15) → 1150.00';
    }
  }
  viewMode('view');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নতুন ডেটা যোগ হওয়ার পর একটি `MATERIALIZED VIEW`-তে সর্বশেষ ফলাফল আনতে কোন কমান্ডটি চালাতে হয়?',
        questionEn: 'Which command updates a `MATERIALIZED VIEW` with the latest rows after underlying tables change?',
        explanationBn: '`MATERIALIZED VIEW` ডিস্কে স্ন্যাপশট সংরক্ষণ করে, তাই নতুন ডেটার জন্য `REFRESH MATERIALIZED VIEW view_name;` চালাতে হয়।',
        explanationEn: 'Because materialized views persist snapshots on disk, run `REFRESH MATERIALIZED VIEW view_name;` to update them.',
        options: [
          { textBn: '`REFRESH MATERIALIZED VIEW view_name;`', textEn: '`REFRESH MATERIALIZED VIEW view_name;`', isCorrect: true },
          { textBn: '`REBUILD VIEW view_name;`', textEn: '`REBUILD VIEW view_name;`', isCorrect: false },
          { textBn: '`SELECT * FROM view_name FORCE;`', textEn: '`SELECT * FROM view_name FORCE;`', isCorrect: false },
          { textBn: '`TRUNCATE VIEW view_name;`', textEn: '`TRUNCATE VIEW view_name;`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `IMMUTABLE` SQL ফাংশন (যেমন `apply_vat`) সম্পর্কে নিচের কোনটি সঠিক?',
        questionEn: 'What does the `IMMUTABLE` attribute tell PostgreSQL about a custom function?',
        explanationBn: '`IMMUTABLE` মানে একই ইনপুট দিলে ফাংশনটি সব সময় হুবহু একই আউটপুট দেবে এবং ডেটাবেসে কোনো পরিবর্তন করবে না—ফলে প্ল্যানার এটি ক্যাশ ও ইনডেক্স করতে পারে।',
        explanationEn: '`IMMUTABLE` promises identical inputs always return identical outputs without side effects, enabling query optimizations.',
        options: [
          { textBn: 'একই আর্গুমেন্টে সব সময় একই ফলাফল দেয় এবং কোনো সাইড-ইফেক্ট করে না', textEn: 'Same inputs always produce the exact same output with zero side effects', isCorrect: true },
          { textBn: 'ফাংশনটি ডিলিট করা যায় না', textEn: 'The function can never be dropped', isCorrect: false },
          { textBn: 'ফাংশনটি কেবল `INSERT` চালাতে পারে', textEn: 'The function may only run `INSERT`', isCorrect: false },
          { textBn: 'প্রতিবার র‍্যান্ডম সংখ্যা তৈরি করে', textEn: 'It generates random numbers on every call', isCorrect: false },
        ],
      },
    ],
  },

  // 28. Querying JSONB & Arrays in PostgreSQL
  {
    slug: 'jsonb-postgres',
    groupKey: 'sql-real-world',
    sortOrder: 28,
    titleBn: 'PostgreSQL-এ JSONB ও Array কোয়েরি',
    titleEn: 'Querying JSONB & Arrays in PostgreSQL',
    shortTitleBn: 'JSONB ও Arrays',
    shortTitleEn: 'JSONB & Arrays',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রোডাক্টের পরিবর্তনশীল স্পেসিফিকেশন, ইউজার প্রেফারেন্স বা ট্যাগের লিস্ট রাখতে হলে সব কিছুর জন্য আলাদা NoSQL ডেটাবেস লাগে না! PostgreSQL-এর **\`JSONB\`** এবং নেটিভ **\`TEXT[]\` অ্যারে** রিলেশনাল সুবিধার সাথেই নমনীয় সেমি-স্ট্রাকচার্ড ডেটা সংরক্ষণ ও দ্রুত কোয়েরি করতে দেয়।

## \`JSONB\`-এর জরুরি অপারেটরসমূহ (\`->\`, \`->>\`, \`@>\`)

- **\`->\`**: প্রপার্টিটি **\`JSONB\`** অবজেক্ট/ভ্যালু হিসেবেই দেয়।
- **\`->>\`**: প্রপার্টিটি সরাসরি সাধারণ **\`TEXT\`** হিসেবে দেয় (ফিল্টার বা প্রিন্ট করার জন্য দারুণ)।
- **\`@>\`**: ডান পাশের JSON কী-ভ্যালু জোড়া বাম পাশের \`JSONB\`-তে **অন্তর্ভুক্ত আছে কি না** চেক করে (GIN ইনডেক্সে সুপার-ফাস্ট!)।

\`\`\`text
-- JSONB ফিল্টারিং ও GIN ইনডেক্স
CREATE INDEX IF NOT EXISTS idx_products_attrs_gin
  ON products USING GIN (attributes);

SELECT
  title,
  attributes ->> 'brand' AS brand
FROM products
WHERE attributes @> '{"brand": "DevGear", "wireless": true}';
\`\`\`

## PostgreSQL নেটিভ Array (\`TEXT[]\`)

\`\`\`text
-- ট্যাগ লিস্টে 'sql' আছে এমন আর্টিকেল খোঁজা
SELECT title, tags
FROM articles
WHERE 'sql' = ANY(tags);
\`\`\`

[[tip]]
সব মূল আইডি, দাম বা রিলেশনাল কলামগুলো সাধারণ স্ট্রংলি-টাইপড কলামেই রাখো, আর ডায়নামিক মেটাডেটা বা সেটিংস \`JSONB\`-তে রাখো—তাতে দুটির সেরা সুবিধাই পাবে!
[[/tip]]

## TryIt: JSONB অপারেটর এক্সপ্লোরার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="show('text')">attributes -&gt;&gt; 'brand'</button>
<button class="alt" onclick="show('cont')">attributes @&gt; '{"wireless":true}'</button>
<button class="alt" onclick="show('arr')">'sql' = ANY(tags)</button>
<pre id="out"></pre>

<script>
  const row = { attrs: { brand: 'DevGear', wireless: true }, tags: ['postgres', 'sql'] };
  function show(k) {
    if (k === 'text') document.getElementById('out').textContent = 'Result (TEXT): "' + row.attrs.brand + '"';
    else if (k === 'cont') document.getElementById('out').textContent = 'Containment match (@>): ' + (row.attrs.wireless === true);
    else document.getElementById('out').textContent = "Array match ('sql' = ANY(tags)): " + row.tags.includes('sql');
  }
  show('text');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `You don't need a separate NoSQL store for flexible attributes or tag lists. PostgreSQL's binary **\`JSONB\`** type and native **arrays (\`TEXT[]\`)** give you schema-less flexibility right alongside strict relational tables and transactional integrity.

## Essential \`JSONB\` Operators (\`->\`, \`->>\`, \`@>\`)

- **\`->\`**: Extracts a nested JSON field as **\`JSONB\`**.
- **\`->>\`**: Extracts a JSON field as plain **\`TEXT\`**.
- **\`@>\`**: Tests whether the left \`JSONB\` contains the right JSON structure—accelerated dramatically by **GIN indexes**.

\`\`\`text
-- Add a GIN index for fast JSONB containment queries
CREATE INDEX IF NOT EXISTS idx_products_attrs_gin
  ON products USING GIN (attributes);

SELECT
  title,
  attributes ->> 'brand' AS brand
FROM products
WHERE attributes @> '{"brand": "DevGear", "wireless": true}';
\`\`\`

## Native PostgreSQL Arrays (\`TEXT[]\`)

\`\`\`text
-- Match any row where 'sql' appears inside the TEXT[] array column
SELECT title, tags
FROM articles
WHERE 'sql' = ANY(tags);
\`\`\`

[[tip]]
Keep core relational fields (IDs, foreign keys, prices, timestamps) as standard columns, and reserve \`JSONB\` for variable specs, feature flags, or third-party webhook payloads.
[[/tip]]

## Try It: JSONB & Array Operators

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="show('text')">attributes -&gt;&gt; 'brand'</button>
<button class="alt" onclick="show('cont')">attributes @&gt; '{"wireless":true}'</button>
<button class="alt" onclick="show('arr')">'sql' = ANY(tags)</button>
<pre id="out"></pre>

<script>
  const row = { attrs: { brand: 'DevGear', wireless: true }, tags: ['postgres', 'sql'] };
  function show(k) {
    if (k === 'text') document.getElementById('out').textContent = 'Result (TEXT): "' + row.attrs.brand + '"';
    else if (k === 'cont') document.getElementById('out').textContent = 'Containment match (@>): ' + (row.attrs.wireless === true);
    else document.getElementById('out').textContent = "Array match ('sql' = ANY(tags)): " + row.tags.includes('sql');
  }
  show('text');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `JSONB` কলাম থেকে মানটিকে সাধারণ `TEXT` স্ট্রিং হিসেবে বের করতে কোন অপারেটর ব্যবহার করতে হয়?',
        questionEn: 'Which PostgreSQL operator extracts a JSONB property directly as plain `TEXT`?',
        explanationBn: '`->>` অপারেটর JSON মানকে `TEXT` টাইপে রিটার্ন করে, আর `->` এটিকে `JSONB` হিসেবেই রাখে।',
        explanationEn: '`->>` returns the extracted field as `TEXT`, whereas `->` keeps it typed as `JSONB`.',
        options: [
          { textBn: '`->>`', textEn: '`->>`', isCorrect: true },
          { textBn: '`->`', textEn: '`->`', isCorrect: false },
          { textBn: '`@>`', textEn: '`@>`', isCorrect: false },
          { textBn: '`||`', textEn: '`||`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`JSONB` `@>` কন্টেইনমেন্ট ও `TEXT[]` অ্যারে কোয়েরি দ্রুত করার জন্য PostgreSQL-এ কোন ইনডেক্স টাইপটি আদর্শ?',
        questionEn: 'Which PostgreSQL index type accelerates `JSONB @>` containment and array membership queries?',
        explanationBn: '**GIN (Generalized Inverted Index)** `JSONB` এবং অ্যারের ভেতরের উপাদানগুলোতে দ্রুত লুকআপ দেয়।',
        explanationEn: 'A **GIN (Generalized Inverted Index)** indexes keys and array elements for rapid containment lookups.',
        options: [
          { textBn: '`GIN` ইনডেক্স (`USING GIN`)', textEn: '`GIN` index (`USING GIN`)', isCorrect: true },
          { textBn: '`SEQUENCE` ইনডেক্স', textEn: '`SEQUENCE` index', isCorrect: false },
          { textBn: '`CHECK` ইনডেক্স', textEn: '`CHECK` index', isCorrect: false },
          { textBn: '`CROSS` ইনডেক্স', textEn: '`CROSS` index', isCorrect: false },
        ],
      },
    ],
  },

  // 29. SQL Injection Prevention & Parameterized Queries
  {
    slug: 'security-injection',
    groupKey: 'sql-real-world',
    sortOrder: 29,
    titleBn: 'SQL Injection প্রতিরোধ ও নিরাপদ কোয়েরি',
    titleEn: 'SQL Injection Prevention & Parameterized Queries',
    shortTitleBn: 'SQL Injection ও সুরক্ষা',
    shortTitleEn: 'SQL Security',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কোনো অ্যাপে সবচেয়ে মারাত্মক নিরাপত্তা দুর্বলতাগুলোর একটি হলো **SQL Injection (SQLi)**! যখন ব্যবহারকারীর ইনপুট সরাসরি স্ট্রিং জোড়া লাগিয়ে (concatenation) SQL কোয়েরিতে বসানো হয়, তখন আক্রমণকারী ডেটাবেসের পুরো ডেটা চুরি বা \`DROP TABLE\` করে ফেলতে পারে।

## বিপজ্জনক স্ট্রিং কনক্যাটেনেশন বনাম প্যারামিটারাইজড কোয়েরি

\`\`\`text
-- ❌ বিপজ্জনক: ইউজার ইমেইলের বদলে "' OR '1'='1" দিলে সব সারি খুলে যাবে!
-- SELECT * FROM users WHERE email = '' OR '1'='1';

-- ✅ নিরাপদ (PostgreSQL Parameterized Query): ইনপুট সব সময় ডেটা হিসেবে থাকে, কোড হিসেবে নয়
SELECT id, full_name, role
FROM users
WHERE email = $1;
\`\`\`

## অ্যাপ্লিকেশন লেয়ারে নিরাপদ অনুশীলন

- সবসময় \`pg\` ড্রাইভারে \`$1, $2\` প্লেসহোল্ডার অথবা **Prisma**-এর নিরাপদ মেথড / tagged template (\`prisma.$queryRaw\`) ব্যবহার করো (কখনোই \`$queryRawUnsafe\` + template string নয়)।
- ওয়েব অ্যাপের ডেটাবেস ইউজারকে প্রোডাকশনে \`SUPERUSER\` না দিয়ে শুধু প্রয়োজনীয় \`SELECT, INSERT, UPDATE, DELETE\` পারমিশন দাও (**Principle of Least Privilege**)।

[[warning]]
কখনোই \`WHERE email = '\${userEmail}'\` স্ট্রিং ফরম্যাটিং দিয়ে SQL বানিও না! প্যারামিটারাইজড কোয়েরি (\`$1\`) চালক ও ডেটাবেস ইঞ্জিনে SQL কাঠামো ও ইউজার ডেটাকে সম্পূর্ণ আলাদা রাখে।
[[/warning]]

## TryIt: SQL Injection বনাম Parameterized Query

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #dc2626; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="sim(false)">Unsafe String Concat</button>
<button onclick="sim(true)">Parameterized ($1)</button>
<pre id="out"></pre>

<script>
  const input = "' OR '1'='1";
  function sim(safe) {
    document.getElementById('out').textContent = safe
      ? 'Query: SELECT id FROM users WHERE email = $1\\nParam $1: "' + input + '"\\nResult: 0 rows matched (SQLi neutralized!)'
      : 'UNSAFE SQL: SELECT id FROM users WHERE email = \'\' OR \'1\'=\'1\'\\nResult: LEAKED ALL USER ROWS!';
  }
  sim(true);
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**SQL Injection (SQLi)** happens when untrusted user input is concatenated directly into raw SQL strings, allowing attackers to bypass login checks, dump private tables, or destroy data. You eliminate SQL injection completely by separating SQL syntax from data using **parameterized queries**.

## Unsafe Concatenation vs Parameterized Queries

\`\`\`text
-- ❌ Vulnerable: input "' OR '1'='1" turns WHERE into always-true
-- SELECT * FROM users WHERE email = '' OR '1'='1';

-- ✅ Safe: PostgreSQL binds $1 strictly as a literal string value
SELECT id, full_name, role
FROM users
WHERE email = $1;
\`\`\`

## Production Defense-in-Depth

- Always use parameter placeholders (\`$1, $2\`) or an ORM like Prisma (and avoid \`$queryRawUnsafe\` with interpolated user input).
- Run your application under a dedicated PostgreSQL role granted only the minimum required table permissions (**Principle of Least Privilege**)—never as a cluster \`SUPERUSER\`.

[[warning]]
Never escape quotes manually or build SQL strings with template interpolation for user values. Prepared/parameterized queries guarantee the SQL parser treats user input solely as a scalar value, never executable SQL.
[[/warning]]

## Try It: Compare Unsafe vs Parameterized

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #dc2626; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button class="alt" onclick="sim(false)">Unsafe String Concat</button>
<button onclick="sim(true)">Parameterized ($1)</button>
<pre id="out"></pre>

<script>
  const input = "' OR '1'='1";
  function sim(safe) {
    document.getElementById('out').textContent = safe
      ? 'Query: SELECT id FROM users WHERE email = $1\\nParam $1: "' + input + '"\\nResult: 0 rows matched (SQLi neutralized!)'
      : 'UNSAFE SQL: SELECT id FROM users WHERE email = \'\' OR \'1\'=\'1\'\\nResult: LEAKED ALL USER ROWS!';
  }
  sim(true);
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'SQL Injection থেকে ডেটাবেসকে রক্ষা করার সবচেয়ে নির্ভরযোগ্য ও স্ট্যান্ডার্ড উপায় কোনটি?',
        questionEn: 'What is the most reliable primary defense against SQL Injection attacks?',
        explanationBn: 'প্যারামিটারাইজড কোয়েরি (`$1, $2` বা ORM বাইন্ডিং) ব্যবহার করলে ইউজার ইনপুট কখনোই SQL কমান্ড হিসেবে পার্স হয় না।',
        explanationEn: 'Parameterized / prepared queries strictly separate SQL syntax from bound parameter values.',
        options: [
          { textBn: 'প্যারামিটারাইজড কোয়েরি (`$1, $2`) বা ORM বাইন্ডিং ব্যবহার করা', textEn: 'Using parameterized queries (`$1, $2`) or ORM parameter bindings', isCorrect: true },
          { textBn: 'হ্যাকিং ঠেকাতে শুধু CSS দিয়ে ইনপুট লুকিয়ে রাখা', textEn: 'Hiding input fields with CSS', isCorrect: false },
          { textBn: 'সব টেবিলের কলামের নাম ছোট হাতের অক্ষরে লেখা', textEn: 'Lowercasing all column names', isCorrect: false },
          { textBn: 'অ্যাপে `SUPERUSER` ক্রেডেনশিয়াল ব্যবহার করা', textEn: 'Connecting the web server as PostgreSQL `SUPERUSER`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ওয়েব অ্যাপ্লিকেশনের PostgreSQL অ্যাকাউন্টে কেন "Principle of Least Privilege" প্রয়োগ করা উচিত?',
        questionEn: 'Why apply the Principle of Least Privilege to your application\'s PostgreSQL role?',
        explanationBn: 'অ্যাপ ইউজারের কেবল প্রয়োজনীয় টেবিল ও অপারেশনের অনুমতি থাকলে কোনো বাগ বা নিরাপত্তা ফাঁক হলেও পুরো ক্লাস্টার ক্ষতিগ্রস্ত হতে পারে না।',
        explanationEn: 'Limiting permissions ensures a compromised endpoint cannot drop unrelated tables or access admin cluster settings.',
        options: [
          { textBn: 'কোনো বাগ বা আক্রমণ হলেও ডেটাবেস ক্ষতির সীমা কেবল প্রয়োজনীয় টেবিলটুকুতেই সীমাবদ্ধ থাকে', textEn: 'Limits blast radius if an endpoint or credential is ever compromised', isCorrect: true },
          { textBn: 'এতে `JOIN` কোয়েরি দ্বিগুণ দ্রুত চলে', textEn: 'It doubles `JOIN` execution speed', isCorrect: false },
          { textBn: 'নইলে PostgreSQL প্রাইমারি কী তৈরি করতে দেয় না', textEn: 'PostgreSQL forbids primary keys otherwise', isCorrect: false },
          { textBn: 'এতে সব ডেটা স্বয়ংক্রিয়ভাবে এনক্রিপ্ট হয়ে যায়', textEn: 'It automatically encrypts all disk files', isCorrect: false },
        ],
      },
    ],
  },

  // 30. E-Commerce Analytics DB Project (Single-page Capstone)
  {
    slug: 'ecommerce-db-project',
    groupKey: 'sql-real-world',
    sortOrder: 30,
    isSinglePage: true,
    titleBn: 'ক্যাপস্টোন: ই-কমার্স অ্যানালিটিক্স ডেটাবেস',
    titleEn: 'Capstone: E-Commerce Analytics Database',
    shortTitleBn: 'ই-কমার্স ক্যাপস্টোন',
    shortTitleEn: 'E-Commerce Capstone',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো SQL ও PostgreSQL কোর্সে যা কিছু শিখেছ—নরমালাইজড স্কিমা, \`CHECK\` কনস্ট্রেইন্ট, ফরেন কী, ইন্ডেক্স, ট্রানজ্যাকশন, \`WITH\` CTE এবং \`Window Functions\`—সবকিছু একত্র করে এবার একটি পূর্ণাঙ্গ **ই-কমার্স অ্যানালিটিক্স ডেটাবেস** ডিজাইন ও কোয়েরি করো!

## ১. স্কিমা, কনস্ট্রেইন্ট ও ইনডেক্স ডিজাইন

\`\`\`text
CREATE TABLE IF NOT EXISTS customers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'refunded')),
  total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
  metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_cust_status
  ON orders (customer_id, status, created_at DESC);
\`\`\`

## ২. CTE + Window Function দিয়ে VIP ক্রেতা ও র‍্যাঙ্কিং রিপোর্ট

\`\`\`text
WITH paid_summary AS (
  SELECT
    c.id,
    c.full_name,
    COUNT(o.id) AS paid_orders,
    SUM(o.total_amount) AS lifetime_revenue
  FROM customers c
  JOIN orders o ON o.customer_id = c.id
  WHERE o.status = 'paid'
  GROUP BY c.id, c.full_name
)
SELECT
  full_name,
  paid_orders,
  lifetime_revenue,
  RANK() OVER (ORDER BY lifetime_revenue DESC) AS spend_rank
FROM paid_summary
ORDER BY spend_rank, full_name;
\`\`\`

[[info]]
অভিনন্দন! তুমি শূন্য থেকে শুরু করে আধুনিক PostgreSQL ডেটা মডেলিং, জয়েন, অ্যাগ্রিগেশন, CTE, উইন্ডো ফাংশন, ইনডেক্সিং ও সিকিউরিটি—পুরো SQL যাত্রা সম্পন্ন করেছ।
[[/info]]

## TryIt: লাইভ ই-কমার্স অ্যানালিটিক্স কনসোল

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="runReport('vip')">VIP Spend Rank</button>
<button class="alt" onclick="runReport('status')">Order Status Split</button>
<button class="alt" onclick="runReport('tx')">Atomic Checkout TX</button>
<pre id="out"></pre>

<script>
  const orders = [
    { user: 'Rafi', status: 'paid', total: 4200 },
    { user: 'Nadia', status: 'paid', total: 6800 },
    { user: 'Rafi', status: 'paid', total: 3100 },
    { user: 'Tariq', status: 'pending', total: 1500 }
  ];
  function runReport(mode) {
    if (mode === 'vip') {
      const byUser = {};
      for (const o of orders) {
        if (o.status !== 'paid') continue;
        byUser[o.user] = (byUser[o.user] || 0) + o.total;
      }
      const ranked = Object.entries(byUser).sort((a, b) => b[1] - a[1]);
      document.getElementById('out').textContent = 'CTE + RANK() OVER (ORDER BY lifetime_revenue DESC):\\n' +
        ranked.map((r, i) => '#' + (i + 1) + ' | ' + r[0] + ' → ' + r[1] + ' BDT').join('\\n');
    } else if (mode === 'status') {
      const paid = orders.filter(o => o.status === 'paid').length;
      const pend = orders.filter(o => o.status === 'pending').length;
      document.getElementById('out').textContent = 'COUNT(*) FILTER Breakdown:\\npaid = ' + paid + ' | pending = ' + pend;
    } else {
      document.getElementById('out').textContent = 'BEGIN;\\n  UPDATE products SET stock = stock - 1 WHERE id = 9 AND stock >= 1;\\n  INSERT INTO orders (customer_id, status, total_amount) VALUES ($1, \'paid\', $2);\\nCOMMIT;';
    }
  }
  runReport('vip');
</script>
\`\`\`

## ফাইনাল যাচাই কুইজ

[[quiz]]`,
    contentEn: `Bring together everything you learned across the SQL & PostgreSQL track—normalized schemas, \`CHECK\` constraints, foreign keys, composite indexes, transactions, \`WITH\` CTEs, and window functions—to power an **E-Commerce Analytics Database**.

## 1. Schema, Constraints & Indexing

\`\`\`text
CREATE TABLE IF NOT EXISTS customers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'refunded')),
  total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
  metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_cust_status
  ON orders (customer_id, status, created_at DESC);
\`\`\`

## 2. VIP Leaderboard with CTE + Window Ranking

\`\`\`text
WITH paid_summary AS (
  SELECT
    c.id,
    c.full_name,
    COUNT(o.id) AS paid_orders,
    SUM(o.total_amount) AS lifetime_revenue
  FROM customers c
  JOIN orders o ON o.customer_id = c.id
  WHERE o.status = 'paid'
  GROUP BY c.id, c.full_name
)
SELECT
  full_name,
  paid_orders,
  lifetime_revenue,
  RANK() OVER (ORDER BY lifetime_revenue DESC) AS spend_rank
FROM paid_summary
ORDER BY spend_rank, full_name;
\`\`\`

[[info]]
Congratulations on completing the full SQL & PostgreSQL curriculum—from writing your first \`SELECT\` to designing indexed, transactional, injection-safe production databases!
[[/info]]

## Try It: Interactive E-Commerce SQL Console

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #6366f1; color: #fff; font-weight: 700; margin: 0 4px 8px 0; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; line-height: 1.5; }
</style>

<button onclick="runReport('vip')">VIP Spend Rank</button>
<button class="alt" onclick="runReport('status')">Order Status Split</button>
<button class="alt" onclick="runReport('tx')">Atomic Checkout TX</button>
<pre id="out"></pre>

<script>
  const orders = [
    { user: 'Rafi', status: 'paid', total: 4200 },
    { user: 'Nadia', status: 'paid', total: 6800 },
    { user: 'Rafi', status: 'paid', total: 3100 },
    { user: 'Tariq', status: 'pending', total: 1500 }
  ];
  function runReport(mode) {
    if (mode === 'vip') {
      const byUser = {};
      for (const o of orders) {
        if (o.status !== 'paid') continue;
        byUser[o.user] = (byUser[o.user] || 0) + o.total;
      }
      const ranked = Object.entries(byUser).sort((a, b) => b[1] - a[1]);
      document.getElementById('out').textContent = 'CTE + RANK() OVER (ORDER BY lifetime_revenue DESC):\\n' +
        ranked.map((r, i) => '#' + (i + 1) + ' | ' + r[0] + ' → ' + r[1] + ' BDT').join('\\n');
    } else if (mode === 'status') {
      const paid = orders.filter(o => o.status === 'paid').length;
      const pend = orders.filter(o => o.status === 'pending').length;
      document.getElementById('out').textContent = 'COUNT(*) FILTER Breakdown:\\npaid = ' + paid + ' | pending = ' + pend;
    } else {
      document.getElementById('out').textContent = 'BEGIN;\\n  UPDATE products SET stock = stock - 1 WHERE id = 9 AND stock >= 1;\\n  INSERT INTO orders (customer_id, status, total_amount) VALUES ($1, \'paid\', $2);\\nCOMMIT;';
    }
  }
  runReport('vip');
</script>
\`\`\`

## Final Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ই-কমার্স চেকআউটে স্টক কমানো (`UPDATE products`) এবং অর্ডার তৈরি (`INSERT INTO orders`) দুটি অপারেশনকে কেন একই ট্রানজ্যাকশন (`BEGIN ... COMMIT`) ব্লকে রাখা হয়?',
        questionEn: 'Why wrap both stock decrement (`UPDATE products`) and order creation (`INSERT INTO orders`) inside a single transaction (`BEGIN ... COMMIT`) during checkout?',
        explanationBn: 'যেকোনো একটি ধাপ ব্যর্থ হলে যেন `ROLLBACK` হয়ে স্টক ও অর্ডার টেবিল সামঞ্জস্যপূর্ণ থাকে—অর্ধেক কাজ সেভ না হয়।',
        explanationEn: 'Wrapping both in a transaction ensures Atomicity so stock never decreases without a corresponding order.',
        options: [
          { textBn: 'যাতে একটি ব্যর্থ হলে উভয়ই `ROLLBACK` হয় এবং ডেটা অসামঞ্জস্যপূর্ণ না হয়', textEn: 'So both roll back atomically if either fails, keeping inventory and orders consistent', isCorrect: true },
          { textBn: 'ট্রানজ্যাকশন ছাড়া `INSERT` কাজ করে না বলে', textEn: 'Because `INSERT` cannot run outside `BEGIN`', isCorrect: false },
          { textBn: 'এতে `CHECK` কনস্ট্রেইন্ট বন্ধ হয়ে যায়', textEn: 'To temporarily disable `CHECK` constraints', isCorrect: false },
          { textBn: 'অর্ডার টেবিলের কলাম কমানোর জন্য', textEn: 'To compress column counts automatically', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ই-কমার্স ক্যাপস্টোন রিপোর্টে কাস্টমারের অর্ডার ইতিহাস না হারিয়ে মোট খরচের ওপর র‍্যাঙ্ক বসাতে `WITH` CTE-র সাথে কোন ফিচারটি ব্যবহার করা হয়েছে?',
        questionEn: 'Which feature paired with the `WITH` CTE assigns each customer a leaderboard rank without collapsing rows?',
        explanationBn: '`RANK() OVER (ORDER BY lifetime_revenue DESC)` উইন্ডো ফাংশনটি প্রতিটি ক্রেতার সারিতেই তাদের র‍্যাঙ্ক যুক্ত করে।',
        explanationEn: 'The `RANK() OVER (ORDER BY lifetime_revenue DESC)` window function attaches the spend rank directly to each summarized customer row.',
        options: [
          { textBn: 'Window Function (`RANK() OVER (...)`)', textEn: 'Window Function (`RANK() OVER (...)`)', isCorrect: true },
          { textBn: '`CROSS JOIN`', textEn: '`CROSS JOIN`', isCorrect: false },
          { textBn: '`TRUNCATE TABLE`', textEn: '`TRUNCATE TABLE`', isCorrect: false },
          { textBn: '`UNION ALL`', textEn: '`UNION ALL`', isCorrect: false },
        ],
      },
    ],
  },
]
