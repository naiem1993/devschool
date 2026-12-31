import type { SqlPracticeDef } from './types'

export const SQL_PRACTICE_B4_06: Record<string, SqlPracticeDef> = {
  'self-cross-joins': {
    shortTitleBn: 'Self ও CROSS Join',
    shortTitleEn: 'Self & CROSS Join',
    exercise: {
      promptBn:
        'একই `employees` টেবিলের সাথে `LEFT JOIN` ব্যবহার করে প্রতিটি কর্মচারী ও তার ম্যানেজারের নাম দেখানো প্র্যাকটিস করো।',
      promptEn:
        'Practice pairing each employee with their manager name by self-joining `employees` with `LEFT JOIN`.',
      sqlExample: `SELECT
  e.full_name AS employee,
  COALESCE(m.full_name, 'Top Level') AS manager
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.id;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run Self Join</button>
<pre id="out">Click to view employee → manager pairs</pre>
<script>
  const rows = [
    { id: 1, name: 'Tariq', mid: null },
    { id: 2, name: 'Nadia', mid: 1 },
    { id: 3, name: 'Rafi', mid: 2 }
  ];
  function run() {
    document.getElementById('out').textContent = rows
      .map(e => {
        const m = rows.find(x => x.id === e.mid);
        return e.name + ' → ' + (m ? m.name : 'Top Level');
      })
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  e.full_name AS employee,
  COALESCE(m.full_name, 'Top Level') AS manager
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.id;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Self Join-এ শীর্ষ ম্যানেজার (`manager_id IS NULL`)-কেও লিস্টে রাখতে চাইলে কোন ধরনের জয়েন ব্যবহার করতে হবে?',
          questionEn: 'Which join keeps the top-level employee (`manager_id IS NULL`) in a self-join manager report?',
          explanationBn: '`LEFT JOIN` করলে `manager_id` `NULL` হলেও কর্মচারীর সারিটি বাদ পড়ে না, `COALESCE` দিয়ে সুন্দর fallback দেখানো যায়।',
          explanationEn: '`LEFT JOIN` preserves rows whose `manager_id` is `NULL`, letting `COALESCE` display a fallback label.',
          options: [
            { textBn: '`LEFT JOIN`', textEn: '`LEFT JOIN`', isCorrect: true },
            { textBn: '`INNER JOIN`', textEn: '`INNER JOIN`', isCorrect: false },
            { textBn: '`CROSS JOIN`', textEn: '`CROSS JOIN`', isCorrect: false },
            { textBn: '`INTERSECT`', textEn: '`INTERSECT`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`sizes s` এবং `colors c` টেবিলকে `CROSS JOIN` করে সব `size_code` এবং `color_name` কম্বিনেশন প্রিন্ট করো।',
      briefEn:
        'Cross join `sizes s` and `colors c` to return every combination of `s.size_code` and `c.color_name`.',
      tasksBn: [
        '`FROM sizes s CROSS JOIN colors c` লেখো।',
        '`s.size_code` ও `c.color_name` সিলেক্ট করো।',
      ],
      tasksEn: [
        'Combine `sizes s` and `colors c` with `CROSS JOIN`.',
        'Select `s.size_code` and `c.color_name` ordered cleanly.',
      ],
      starterCode: `-- TODO: generate all size x color combinations`,
      solutionCode: `SELECT
  s.size_code,
  c.color_name
FROM sizes s
CROSS JOIN colors c
ORDER BY s.size_code, c.color_name;`,
      hintBn: '`CROSS JOIN`-এ কোনো `ON` শর্ত লাগে না।',
      hintEn: '`CROSS JOIN` does not take an `ON` condition.',
    },
  },

  'union-set-ops': {
    shortTitleBn: 'UNION ও Set Ops',
    shortTitleEn: 'UNION & Set Ops',
    exercise: {
      promptBn:
        '`web_users` ও `mobile_users` থেকে ডুপ্লিকেট বাদ দিয়ে ইউনিক ইমেইল একত্র করতে `UNION` ব্যবহার পরীক্ষা করো।',
      promptEn:
        'Combine emails from `web_users` and `mobile_users` without duplicates using `UNION`.',
      sqlExample: `SELECT email FROM web_users
UNION
SELECT email FROM mobile_users
ORDER BY email;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run UNION</button>
<pre id="out">Click to merge unique emails</pre>
<script>
  const w = ['rafi@dev.io', 'nadia@dev.io'];
  const m = ['nadia@dev.io', 'tariq@dev.io'];
  function run() {
    const out = Array.from(new Set([...w, ...m])).sort();
    document.getElementById('out').textContent = out.join('\\n');
  }
</script>`,
      solutionCode: `SELECT email FROM web_users
UNION
SELECT email FROM mobile_users
ORDER BY email;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'দুটি কোয়েরির প্রথম সেটে থাকা কিন্তু দ্বিতীয় সেটে **নেই** এমন সারি বের করতে কোন অপারেটর ব্যবহৃত হয়?',
          questionEn: 'Which set operator returns rows present in the first query that are absent from the second query?',
          explanationBn: '`EXCEPT` প্রথম ফলাফল সেট থেকে দ্বিতীয় সেটে থাকা সারিগুলো বাদ দেয়।',
          explanationEn: '`EXCEPT` returns rows from the top query that do not appear in the bottom query.',
          options: [
            { textBn: '`EXCEPT`', textEn: '`EXCEPT`', isCorrect: true },
            { textBn: '`INTERSECT`', textEn: '`INTERSECT`', isCorrect: false },
            { textBn: '`UNION ALL`', textEn: '`UNION ALL`', isCorrect: false },
            { textBn: '`CROSS JOIN`', textEn: '`CROSS JOIN`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`legacy_orders` এবং `current_orders` টেবিলের সব `order_code` দ্রুত এক তালিকায় আনো (কোনো ডুপ্লিকেট চেক ছাড়াই)।',
      briefEn:
        'Stack `order_code` from `legacy_orders` and `current_orders` vertically without deduplicating.',
      tasksBn: [
        'দুটি `SELECT order_code` কোয়েরিকে `UNION ALL` দিয়ে যুক্ত করো।',
      ],
      tasksEn: [
        'Combine both `SELECT order_code` queries using `UNION ALL`.',
      ],
      starterCode: `-- TODO: stack legacy_orders and current_orders fast`,
      solutionCode: `SELECT order_code FROM legacy_orders
UNION ALL
SELECT order_code FROM current_orders;`,
      hintBn: 'ডুপ্লিকেট না সরাতে চাইলে `UNION`-এর বদলে `UNION ALL` লেখো।',
      hintEn: 'Use `UNION ALL` instead of `UNION` to skip deduplication.',
    },
  },

  'case-when': {
    shortTitleBn: 'CASE WHEN',
    shortTitleEn: 'CASE WHEN',
    exercise: {
      promptBn:
        '`CASE WHEN` দিয়ে স্কোরকে গ্রেডে ভাগ করো এবং `COUNT(*) FILTER (WHERE ...)` দিয়ে পাসের সংখ্যা গুনো।',
      promptEn:
        'Bucket numeric scores into letter grades with `CASE WHEN` in a single query.',
      sqlExample: `SELECT
  student_name,
  score,
  CASE
    WHEN score >= 80 THEN 'A+'
    WHEN score >= 60 THEN 'Pass'
    ELSE 'Retry'
  END AS grade
FROM exam_results;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run CASE Grades</button>
<pre id="out">Click to compute student grades</pre>
<script>
  const res = [{ s: 'Rafi', n: 88 }, { s: 'Nadia', n: 65 }, { s: 'Hasan', n: 42 }];
  function run() {
    document.getElementById('out').textContent = res
      .map(r => r.s + ' (' + r.n + ') → ' + (r.n >= 80 ? 'A+' : r.n >= 60 ? 'Pass' : 'Retry'))
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  student_name,
  score,
  CASE
    WHEN score >= 80 THEN 'A+'
    WHEN score >= 60 THEN 'Pass'
    ELSE 'Retry'
  END AS grade
FROM exam_results;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`COUNT(*) FILTER (WHERE status = \'paid\')` PostgreSQL-এ কী কাজ করে?',
          questionEn: 'What does `COUNT(*) FILTER (WHERE status = \'paid\')` do in PostgreSQL?',
          explanationBn: 'এটি কেবল `status = \'paid\'` এমন সারিগুলোকেই গণনা করে, বাকি গ্রুপগুলোর ওপর প্রভাব ফেলে না।',
          explanationEn: 'It restricts the aggregate count to rows matching `status = \'paid\'`.',
          options: [
            { textBn: 'কেবল `status = \'paid\'` এমন সারিগুলো গুনতে সাহায্য করে', textEn: 'Counts only rows matching `status = \'paid\'`', isCorrect: true },
            { textBn: 'অন্য সব সারি টেবিল থেকে মুছে ফেলে', textEn: 'Deletes non-paid rows from the table', isCorrect: false },
            { textBn: 'গ্রুপ বাই ছাড়া ব্যবহার করা অবৈধ', textEn: 'Is illegal without `GROUP BY`', isCorrect: false },
            { textBn: '`status` কলামকে সংখ্যা হিসেবে যোগ করে', textEn: 'Sums the `status` column numerically', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`orders` টেবিল থেকে মোট অর্ডার, এবং `status = \'paid\'` ও `status = \'cancelled\'` অর্ডারের আলাদা সংখ্যা একটি কোয়েরিতেই বের করো।',
      briefEn:
        'Return total orders alongside paid and cancelled counts in one `orders` query using `FILTER`.',
      tasksBn: [
        '`COUNT(*) AS total_orders` লেখো।',
        '`COUNT(*) FILTER (WHERE status = \'paid\')` এবং `cancelled` এর জন্য আলাদা কলাম যোগ করো।',
      ],
      tasksEn: [
        'Include `COUNT(*) AS total_orders`.',
        'Add conditional counts for `paid` and `cancelled` statuses.',
      ],
      starterCode: `-- TODO: conditional order breakdown`,
      solutionCode: `SELECT
  COUNT(*) AS total_orders,
  COUNT(*) FILTER (WHERE status = 'paid') AS paid_orders,
  COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled_orders
FROM orders;`,
      hintBn: 'PostgreSQL-এর `COUNT(*) FILTER (WHERE status = ...)` সবচেয়ে পরিচ্ছন্ন উপায়।',
      hintEn: 'Use `COUNT(*) FILTER (WHERE status = \'...\')` for each bucket.',
    },
  },

  'data-types': {
    shortTitleBn: 'Data Types',
    shortTitleEn: 'Data Types',
    exercise: {
      promptBn:
        'PostgreSQL-এর `NUMERIC(10, 2)` এবং `::TEXT` বা `::INTEGER` কাস্টিং (`::` অপারেটর) ব্যবহার করে দেখো।',
      promptEn:
        'Practice PostgreSQL type casting (`::`) and exact decimal rounding with `NUMERIC(10, 2)`.',
      sqlExample: `SELECT
  '199.95'::NUMERIC(10, 2) * 2 AS exact_total,
  NOW()::TIMESTAMPTZ AS now_utc;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Compare FLOAT vs NUMERIC</button>
<pre id="out">Click to inspect IEEE float drift vs exact NUMERIC</pre>
<script>
  function run() {
    const floatSum = 0.1 + 0.2;
    document.getElementById('out').textContent =
      'JS / FLOAT: 0.1 + 0.2 = ' + floatSum + '\\nPostgreSQL NUMERIC(10,2): 0.10 + 0.20 = 0.30';
  }
</script>`,
      solutionCode: `SELECT
  '199.95'::NUMERIC(10, 2) * 2 AS exact_total,
  NOW()::TIMESTAMPTZ AS now_utc;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'PostgreSQL-এ একটি এক্সপ্রেশনের টাইপ দ্রুত রূপান্তর (cast) করার জন্য কোন শর্টহ্যান্ড অপারেটর ব্যবহৃত হয়?',
          questionEn: 'Which shorthand operator casts an expression to another type in PostgreSQL?',
          explanationBn: 'ডাবল কোলন (`::`, যেমন `\'42\'::INTEGER`) PostgreSQL-এর জনপ্রিয় টাইপ কাস্টিং শর্টহ্যান্ড।',
          explanationEn: 'The double colon (`::`, e.g., `\'42\'::INTEGER`) is PostgreSQL\'s concise cast syntax.',
          options: [
            { textBn: '`::` (ডাবল কোলন)', textEn: '`::` (double colon)', isCorrect: true },
            { textBn: '`=>`', textEn: '`=>`', isCorrect: false },
            { textBn: '`@>`', textEn: '`@>`', isCorrect: false },
            { textBn: '`!=`', textEn: '`!=`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি SQL কোয়েরি লেখো যা `gen_random_uuid()`, `' + "'250.50'" + '` কে `NUMERIC(10, 2)` হিসেবে কাস্ট করে এবং বর্তমান `TIMESTAMPTZ` রিটার্ন করে।',
      briefEn:
        'Select a generated `UUID`, cast `\'250.50\'` to `NUMERIC(10, 2)`, and return the current `TIMESTAMPTZ`.',
      tasksBn: [
        '`gen_random_uuid() AS id` যোগ করো।',
        '`\'250.50\'::NUMERIC(10, 2) AS price` ও `NOW() AS created_at` সিলেক্ট করো।',
      ],
      tasksEn: [
        'Call `gen_random_uuid() AS id`.',
        'Cast `\'250.50\'::NUMERIC(10, 2) AS price` and include `NOW() AS created_at`.',
      ],
      starterCode: `-- TODO: UUID + NUMERIC cast + NOW()`,
      solutionCode: `SELECT
  gen_random_uuid() AS id,
  '250.50'::NUMERIC(10, 2) AS price,
  NOW() AS created_at;`,
      hintBn: 'PostgreSQL-এ স্ট্রিং লিটারেলের পরে `::NUMERIC(10, 2)` বসালেই কাস্ট হয়।',
      hintEn: 'Append `::NUMERIC(10, 2)` right after `\'250.50\'`.',
    },
  },

  'create-alter-table': {
    shortTitleBn: 'CREATE & ALTER',
    shortTitleEn: 'CREATE & ALTER',
    exercise: {
      promptBn:
        '`CREATE TABLE IF NOT EXISTS` ও `GENERATED ALWAYS AS IDENTITY` দিয়ে একটি `tags` টেবিল বানানো ও `ALTER TABLE` দিয়ে কলাম যোগ করা পরীক্ষা করো।',
      promptEn:
        'Practice defining an identity primary key with `CREATE TABLE IF NOT EXISTS` and adding a column via `ALTER TABLE`.',
      sqlExample: `CREATE TABLE IF NOT EXISTS tags (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

ALTER TABLE tags
  ADD COLUMN IF NOT EXISTS color TEXT NOT NULL DEFAULT '#6366f1';`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Apply Migration</button>
<pre id="out">Table tags: not created yet</pre>
<script>
  let step = 0;
  function run() {
    step++;
    document.getElementById('out').textContent = step === 1
      ? '1) CREATE TABLE tags (id BIGINT PK, name TEXT UNIQUE)'
      : '2) ALTER TABLE tags ADD COLUMN color TEXT DEFAULT #6366f1';
  }
</script>`,
      solutionCode: `CREATE TABLE IF NOT EXISTS tags (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

ALTER TABLE tags
  ADD COLUMN IF NOT EXISTS color TEXT NOT NULL DEFAULT '#6366f1';`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নতুন PostgreSQL টেবিলে অটো-ইনক্রিমেন্ট প্রাইমারি কী তৈরি করার আধুনিক SQL-স্ট্যান্ডার্ড সিনট্যাক্স কোনটি?',
          questionEn: 'What is the modern SQL-standard syntax for auto-incrementing primary keys in PostgreSQL?',
          explanationBn: 'আধুনিক PostgreSQL-এ পুরোনো `SERIAL`-এর বদলে `BIGINT GENERATED ALWAYS AS IDENTITY` ব্যবহার করার পরামর্শ দেওয়া হয়।',
          explanationEn: '`GENERATED ALWAYS AS IDENTITY` is the modern SQL-standard replacement for `SERIAL`.',
          options: [
            { textBn: '`BIGINT GENERATED ALWAYS AS IDENTITY`', textEn: '`BIGINT GENERATED ALWAYS AS IDENTITY`', isCorrect: true },
            { textBn: '`AUTO_NUM(1,1)`', textEn: '`AUTO_NUM(1,1)`', isCorrect: false },
            { textBn: '`VARCHAR PRIMARY`', textEn: '`VARCHAR PRIMARY`', isCorrect: false },
            { textBn: '`INCREMENT KEY`', textEn: '`INCREMENT KEY`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`invoices` নামে একটি টেবিল তৈরির DDL লেখো যেখানে `id` (`GENERATED ALWAYS AS IDENTITY PRIMARY KEY`), `amount` (`NUMERIC(10, 2) NOT NULL`), ও `created_at` (`TIMESTAMPTZ DEFAULT NOW()`) থাকবে।',
      briefEn:
        'Write a `CREATE TABLE IF NOT EXISTS invoices` statement with an identity `id`, `NUMERIC(10, 2)` `amount`, and `TIMESTAMPTZ` `created_at`.',
      tasksBn: [
        '`CREATE TABLE IF NOT EXISTS invoices (...)` লেখো।',
        '`id`, `amount`, এবং `created_at` কলাম সঠিক টাইপসহ দাও।',
      ],
      tasksEn: [
        'Start with `CREATE TABLE IF NOT EXISTS invoices`.',
        'Define `id`, `amount`, and `created_at` with appropriate PostgreSQL types.',
      ],
      starterCode: `-- TODO: CREATE TABLE IF NOT EXISTS invoices`,
      solutionCode: `CREATE TABLE IF NOT EXISTS invoices (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  amount NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
      hintBn: 'কলামগুলো কমা দিয়ে আলাদা করে সবশেষে `);` দাও।',
      hintEn: 'Separate columns with commas inside `CREATE TABLE IF NOT EXISTS invoices (...)`.',
    },
  },

  'constraints': {
    shortTitleBn: 'Constraints',
    shortTitleEn: 'Constraints',
    exercise: {
      promptBn:
        '`NOT NULL`, `UNIQUE`, `CHECK (rating BETWEEN 1 AND 5)` এবং `DEFAULT` দিয়ে একটি `reviews` টেবিল গঠন পরীক্ষা করো।',
      promptEn:
        'Test a `reviews` schema enforcing `NOT NULL`, `DEFAULT`, and `CHECK (rating BETWEEN 1 AND 5)`.',
      sqlExample: `CREATE TABLE IF NOT EXISTS reviews (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  is_verified BOOLEAN NOT NULL DEFAULT false
);`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="check(5)">Insert Rating = 5</button>
<button class="alt" onclick="check(8)">Insert Rating = 8</button>
<pre id="out">Click to test CHECK (rating BETWEEN 1 AND 5)</pre>
<script>
  function check(r) {
    document.getElementById('out').textContent = (r >= 1 && r <= 5)
      ? 'OK → inserted review with rating=' + r + ', is_verified=false'
      : 'ERROR → new row violates check constraint (rating BETWEEN 1 AND 5)';
  }
</script>`,
      solutionCode: `CREATE TABLE IF NOT EXISTS reviews (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  is_verified BOOLEAN NOT NULL DEFAULT false
);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইনসার্ট করার সময় `DEFAULT false` দেওয়া কলামে কোনো মান না দিলে PostgreSQL কী বসায়?',
          questionEn: 'What value does PostgreSQL insert when you omit a column defined with `DEFAULT false`?',
          explanationBn: 'কলামের মান উল্লেখ না করলে `DEFAULT` কনস্ট্রেইন্ট স্বয়ংক্রিয়ভাবে `false` বসিয়ে দেয়।',
          explanationEn: 'When omitted from `INSERT`, a `DEFAULT` clause supplies the fallback value automatically.',
          options: [
            { textBn: '`false`', textEn: '`false`', isCorrect: true },
            { textBn: '`NULL`', textEn: '`NULL`', isCorrect: false },
            { textBn: '`0` (সংখ্যা)', textEn: 'Integer `0`', isCorrect: false },
            { textBn: 'ইনসার্ট এরর দেয়', textEn: 'It throws an error', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`coupons` টেবিলের DDL লেখো যেখানে `code` (`TEXT NOT NULL UNIQUE`), `discount_pct` (`INTEGER CHECK (discount_pct BETWEEN 5 AND 80)`), ও `is_active` (`BOOLEAN DEFAULT true`) থাকবে।',
      briefEn:
        'Create a `coupons` table enforcing unique non-null `code`, a `CHECK` constraint on `discount_pct` (`5..80`), and `DEFAULT true` on `is_active`.',
      tasksBn: [
        '`CREATE TABLE IF NOT EXISTS coupons (...)` লেখো।',
        '`code`-এ `NOT NULL UNIQUE` এবং `discount_pct`-এ `CHECK` বসাও।',
      ],
      tasksEn: [
        'Define `code TEXT NOT NULL UNIQUE`.',
        'Add `CHECK (discount_pct BETWEEN 5 AND 80)` and `DEFAULT true` on `is_active`.',
      ],
      starterCode: `-- TODO: CREATE TABLE IF NOT EXISTS coupons`,
      solutionCode: `CREATE TABLE IF NOT EXISTS coupons (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  discount_pct INTEGER NOT NULL CHECK (discount_pct BETWEEN 5 AND 80),
  is_active BOOLEAN NOT NULL DEFAULT true
);`,
      hintBn: 'কলাম ডেফিনিশনের পাশে সরাসরি `NOT NULL`, `UNIQUE`, `CHECK (...)` ও `DEFAULT ...` বসানো যায়।',
      hintEn: 'Attach `NOT NULL`, `UNIQUE`, `CHECK (...)`, and `DEFAULT true` inline.',
    },
  },

  'subqueries': {
    shortTitleBn: 'Subqueries ও EXISTS',
    shortTitleEn: 'Subqueries & EXISTS',
    exercise: {
      promptBn:
        'সাবকোয়েরি ব্যবহার করে সবচেয়ে বেশি দামের চেয়ে কম নয় অথবা গড় বেতনের বেশি পাওয়া কর্মীদের তালিকা বের করা দেখো।',
      promptEn:
        'Filter employees earning more than the company average using a scalar subquery.',
      sqlExample: `SELECT full_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run Scalar Subquery</button>
<pre id="out">Click to filter above-average salaries</pre>
<script>
  const staff = [{ n: 'Rafi', s: 45000 }, { n: 'Nadia', s: 65000 }, { n: 'Tariq', s: 70000 }];
  function run() {
    const avg = staff.reduce((a, b) => a + b.s, 0) / staff.length;
    document.getElementById('out').textContent = 'AVG = ' + avg + '\\nAbove AVG: ' +
      staff.filter(x => x.s > avg).map(x => x.n + ' (' + x.s + ')').join(', ');
  }
</script>`,
      solutionCode: `SELECT full_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন সাবকোয়েরি বাইরের (`outer`) কোয়েরির প্রতিটি সারির কলামকে রেফারেন্স করে এবং সাধারণত `EXISTS`-এ ব্যবহৃত হয়?',
          questionEn: 'What do we call a subquery that references a column from the outer query (commonly used inside `EXISTS`)?',
          explanationBn: 'বাইরের কোয়েরির কলাম রেফার করা সাবকোয়েরিকে **Correlated Subquery** বলে।',
          explanationEn: 'A **correlated subquery** depends on columns from the outer query row.',
          options: [
            { textBn: 'Correlated Subquery', textEn: 'Correlated subquery', isCorrect: true },
            { textBn: 'Cartesian Union', textEn: 'Cartesian union', isCorrect: false },
            { textBn: 'Static Trigger', textEn: 'Static trigger', isCorrect: false },
            { textBn: 'Primary Constraint', textEn: 'Primary constraint', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`NOT EXISTS` ব্যবহার করে এমন সব `products p` খুঁজে বের করো যাদের জন্য `order_items oi` টেবিলে এখনো কোনো বিক্রি (`oi.product_id = p.id`) নেই।',
      briefEn:
        'Find all `products p` that have zero matching rows in `order_items oi` using `NOT EXISTS`.',
      tasksBn: [
        '`FROM products p WHERE NOT EXISTS (...)` লেখো।',
        'সাবকোয়েরির ভেতর `oi.product_id = p.id` যাচাই করো।',
      ],
      tasksEn: [
        'Use `WHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE ...)`.',
        'Correlate `oi.product_id = p.id`.',
      ],
      starterCode: `-- TODO: unsold products using NOT EXISTS`,
      solutionCode: `SELECT p.id, p.title
FROM products p
WHERE NOT EXISTS (
  SELECT 1
  FROM order_items oi
  WHERE oi.product_id = p.id
);`,
      hintBn: '`NOT IN`-এর বদলে `NOT EXISTS` দিলে `NULL` থাকলেও নিরাপদ থাকে।',
      hintEn: 'Correlate on `oi.product_id = p.id` inside `WHERE NOT EXISTS (...)`.',
    },
  },

  'ctes-with': {
    shortTitleBn: 'CTEs (WITH)',
    shortTitleEn: 'CTEs (WITH)',
    exercise: {
      promptBn:
        '`WITH` দিয়ে প্রতিটি কোর্সের মোট আয় বের করে তারপর শুধুমাত্র `revenue >= 10000` কোর্সগুলো ফিল্টার করো।',
      promptEn:
        'Compute revenue per course inside a `WITH` CTE, then filter rows where `revenue >= 10000`.',
      sqlExample: `WITH course_revenue AS (
  SELECT
    course_id,
    SUM(amount) AS revenue
  FROM payments
  GROUP BY course_id
)
SELECT c.title, cr.revenue
FROM course_revenue cr
JOIN courses c ON c.id = cr.course_id
WHERE cr.revenue >= 10000;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run CTE Filter</button>
<pre id="out">Click to run course_revenue CTE</pre>
<script>
  const list = [{ t: 'SQL Pro', r: 14500 }, { t: 'Git Basics', r: 4200 }, { t: 'Next.js', r: 19800 }];
  function run() {
    document.getElementById('out').textContent = list
      .filter(x => x.r >= 10000)
      .map(x => x.t + ' → ' + x.r)
      .join('\\n');
  }
</script>`,
      solutionCode: `WITH course_revenue AS (
  SELECT
    course_id,
    SUM(amount) AS revenue
  FROM payments
  GROUP BY course_id
)
SELECT c.title, cr.revenue
FROM course_revenue cr
JOIN courses c ON c.id = cr.course_id
WHERE cr.revenue >= 10000;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি `WITH` ব্লকের ভেতর একাধিক CTE সংজ্ঞায়িত করলে তাদের কী দিয়ে আলাদা করতে হয়?',
          questionEn: 'How are multiple CTE definitions separated inside a single `WITH` block?',
          explanationBn: '`WITH` কীওয়ার্ডটি কেবল একবার শুরুতে লিখে প্রতিটি CTE-কে কমা (`,`) দিয়ে আলাদা করতে হয়।',
          explanationEn: 'Write `WITH` once at the top and separate each named CTE with a comma.',
          options: [
            { textBn: 'কমা (`,`) দিয়ে, শুরুতে একবার `WITH` লিখে', textEn: 'With a comma (`,`), writing `WITH` only once', isCorrect: true },
            { textBn: 'প্রতিবার নতুন করে `WITH` লিখে', textEn: 'By repeating the `WITH` keyword before each CTE', isCorrect: false },
            { textBn: 'সেমিকোলন (`;`) দিয়ে', textEn: 'With a semicolon (`;`)', isCorrect: false },
            { textBn: 'একই কোয়েরিতে একাধিক CTE লেখা যায় না', textEn: 'Only one CTE is allowed per query', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`WITH` দিয়ে `monthly_orders` CTE তৈরি করে `orders` থেকে প্রতি মাসের অর্ডার সংখ্যা গুনো, এবং বাইরে কেবল `total_orders >= 50` এমন মাস দেখাও।',
      briefEn:
        'Use a `monthly_orders` CTE to count orders by `DATE_TRUNC(\'month\', created_at)`, then keep months with `>= 50` orders.',
      tasksBn: [
        '`WITH monthly_orders AS (...)` লেখো।',
        'বাইরের `SELECT`-এ `WHERE total_orders >= 50` ফিল্টার দাও।',
      ],
      tasksEn: [
        'Define `monthly_orders` grouping by month.',
        'Select from `monthly_orders WHERE total_orders >= 50`.',
      ],
      starterCode: `-- TODO: monthly_orders CTE`,
      solutionCode: `WITH monthly_orders AS (
  SELECT
    DATE_TRUNC('month', created_at) AS month,
    COUNT(*) AS total_orders
  FROM orders
  GROUP BY DATE_TRUNC('month', created_at)
)
SELECT month, total_orders
FROM monthly_orders
WHERE total_orders >= 50
ORDER BY month;`,
      hintBn: '`DATE_TRUNC(\'month\', created_at)` দিয়ে মাস আলাদা করা সহজ।',
      hintEn: 'Group by `DATE_TRUNC(\'month\', created_at)` inside the CTE.',
    },
  },

  'window-functions': {
    shortTitleBn: 'Window Functions',
    shortTitleEn: 'Window Functions',
    exercise: {
      promptBn:
        'উইন্ডো ফাংশন দিয়ে প্রতিটি বিভাগের (`department`) ভেতর বেতনের র‍্যাঙ্ক (`DENSE_RANK()`) ও গ্রুপের গড় পাশাপাশি দেখানো প্র্যাকটিস করো।',
      promptEn:
        'Assign a salary `DENSE_RANK()` per department without collapsing rows using `OVER (PARTITION BY ...)`.',
      sqlExample: `SELECT
  department,
  full_name,
  salary,
  DENSE_RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC
  ) AS dept_rank
FROM employees;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Rank by Department</button>
<pre id="out">Click to compute DENSE_RANK per department</pre>
<script>
  const out = [
    'Engineering | Nadia | 95k → #1',
    'Engineering | Rafi  | 85k → #2',
    'Design      | Tariq | 75k → #1'
  ];
  function run() {
    document.getElementById('out').textContent = out.join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  department,
  full_name,
  salary,
  DENSE_RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC
  ) AS dept_rank
FROM employees;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'উইন্ডো ফাংশনের ফলাফলের ওপর (`WHERE rn <= 3`) সরাসরি `WHERE` ক্লজ চালানো যায় না কেন?',
          questionEn: 'Why can you not filter a window function alias directly inside the same query\'s `WHERE` clause?',
          explanationBn: 'SQL এক্সিকিউশন অর্ডারে `WHERE` আগে চলে এবং `SELECT`-এর ভেতরের উইন্ডো ফাংশন পরে গণনা হয়—তাই CTE বা সাবকোয়েরি দিয়ে র‍্যাপ করে `WHERE` চালাতে হয়।',
          explanationEn: '`WHERE` executes before `SELECT` window functions are evaluated, so wrap it in a CTE or subquery first.',
          options: [
            { textBn: '`WHERE` ক্লজ উইন্ডো ফাংশনের আগেই এক্সিকিউট হয়—তাই CTE বা সাবকোয়েরি লাগে', textEn: '`WHERE` runs before window functions are evaluated, so wrap it in a CTE', isCorrect: true },
            { textBn: 'উইন্ডো ফাংশন শুধু `ORDER BY`-এ চলে, ফিল্টার করাই যায় না', textEn: 'Window results can never be filtered in SQL', isCorrect: false },
            { textBn: 'PostgreSQL-এ `<=` অপারেটর কাজ করে না', textEn: '`<=` is unsupported on window outputs', isCorrect: false },
            { textBn: 'উইন্ডো ফাংশন শুধু স্ট্রিং রিটার্ন করে', textEn: 'Window functions always return strings', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `ranked` CTE ব্যবহার করে প্রতিটি `category` থেকে সবচেয়ে বেশি বিক্রি হওয়া শীর্ষ ২টি প্রোডাক্ট (`ROW_NUMBER() ... WHERE rn <= 2`) বের করো।',
      briefEn:
        'Use `ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC)` in a CTE to select the top 2 products per category.',
      tasksBn: [
        '`WITH ranked AS (...)` তৈরি করে `rn` গণনা করো।',
        'বাইরে `WHERE rn <= 2` দিয়ে প্রতিটি ক্যাটাগরির সেরা ২টি আনো।',
      ],
      tasksEn: [
        'Compute `ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) AS rn` in a CTE.',
        'Filter the outer query with `WHERE rn <= 2`.',
      ],
      starterCode: `-- TODO: top 2 products per category`,
      solutionCode: `WITH ranked AS (
  SELECT
    category,
    title,
    sales,
    ROW_NUMBER() OVER (
      PARTITION BY category
      ORDER BY sales DESC
    ) AS rn
  FROM products
)
SELECT category, title, sales
FROM ranked
WHERE rn <= 2;`,
      hintBn: 'আগে CTE-র ভেতর `rn` কলাম বানাও, তারপর বাইরে `WHERE rn <= 2` লেখো।',
      hintEn: 'Assign `rn` inside `WITH ranked AS (...)`, then filter `WHERE rn <= 2`.',
    },
  },

  'indexes-explain': {
    shortTitleBn: 'Indexes ও EXPLAIN',
    shortTitleEn: 'Indexes & EXPLAIN',
    exercise: {
      promptBn:
        'একটি বড় `events` টেবিলে `(user_id, created_at DESC)` কম্পোজিট ইনডেক্স তৈরি এবং `EXPLAIN ANALYZE` দিয়ে যাচাই করার প্যাটার্ন দেখো।',
      promptEn:
        'Practice creating a composite index on `(user_id, created_at DESC)` and inspecting its plan with `EXPLAIN ANALYZE`.',
      sqlExample: `CREATE INDEX IF NOT EXISTS idx_events_user_created
  ON events (user_id, created_at DESC);

EXPLAIN ANALYZE
SELECT id, event_type
FROM events
WHERE user_id = 101
ORDER BY created_at DESC
LIMIT 20;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run EXPLAIN ANALYZE</button>
<pre id="out">Click to inspect execution plan</pre>
<script>
  function run() {
    document.getElementById('out').textContent =
      'Limit (actual time=0.04..0.09 rows=20)\\n  -> Index Scan Backward using idx_events_user_created\\n     Index Cond: (user_id = 101)';
  }
</script>`,
      solutionCode: `CREATE INDEX IF NOT EXISTS idx_events_user_created
  ON events (user_id, created_at DESC);

EXPLAIN ANALYZE
SELECT id, event_type
FROM events
WHERE user_id = 101
ORDER BY created_at DESC
LIMIT 20;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কয়েক লক্ষ সারির টেবিলে শুধুমাত্র ২% "unread" নোটিফিকেশন দ্রুত খোঁজার জন্য কোন ইনডেক্সটি সবচেয়ে কম জায়গা নেবে ও দ্রুত চলবে?',
          questionEn: 'When querying only the 2% of rows where `is_read = false` on a huge table, which index saves space and runs fastest?',
          explanationBn: '**Partial Index** (`WHERE is_read = false`) কেবল অপ্রয়োজনীয় ৯৮% পড়া সারি বাদ দিয়ে ছোট্ট ও সুপার-ফাস্ট ইনডেক্স তৈরি করে।',
          explanationEn: 'A **partial index** (`WHERE is_read = false`) indexes only matching unread rows, making it tiny and fast.',
          options: [
            { textBn: '`CREATE INDEX ... ON notifications (user_id) WHERE is_read = false` (Partial Index)', textEn: 'A partial index with `WHERE is_read = false`', isCorrect: true },
            { textBn: 'পুরো টেবিলের সব টেক্সট কলামে আলাদা আলাদা ইনডেক্স', textEn: 'Separate indexes on every text column', isCorrect: false },
            { textBn: '`CROSS JOIN` দিয়ে কপি তৈরি', textEn: 'Duplicating rows with `CROSS JOIN`', isCorrect: false },
            { textBn: 'টেবিলটি প্রতিদিন `DROP` করা', textEn: 'Dropping the table daily', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`users` টেবিলে কেবল অ্যাক্টিভ (`deleted_at IS NULL`) ব্যবহারকারীদের `email` দ্রুত খুঁজতে একটি **Partial Index** তৈরি করো।',
      briefEn:
        'Create a partial index named `idx_active_users_email` on `users (email)` covering only rows where `deleted_at IS NULL`.',
      tasksBn: [
        '`CREATE INDEX IF NOT EXISTS idx_active_users_email ON users (email)` লেখো।',
        'শেষে `WHERE deleted_at IS NULL;` যুক্ত করো।',
      ],
      tasksEn: [
        'Start with `CREATE INDEX IF NOT EXISTS idx_active_users_email ON users (email)`.',
        'Add the partial filter `WHERE deleted_at IS NULL;`.',
      ],
      starterCode: `-- TODO: partial index on active user emails`,
      solutionCode: `CREATE INDEX IF NOT EXISTS idx_active_users_email
  ON users (email)
  WHERE deleted_at IS NULL;`,
      hintBn: '`CREATE INDEX ... ON table (col) WHERE condition;` ফরম্যাটে লেখো।',
      hintEn: 'Place `WHERE deleted_at IS NULL` at the end of the `CREATE INDEX` statement.',
    },
  },

  'transactions-acid': {
    shortTitleBn: 'Transactions ও ACID',
    shortTitleEn: 'Transactions & ACID',
    exercise: {
      promptBn:
        '`BEGIN`, `UPDATE`, `SAVEPOINT` ও `COMMIT` / `ROLLBACK` ব্যবহার করে নিরাপদ ব্যালেন্স ট্রান্সফার প্র্যাকটিস করো।',
      promptEn:
        'Practice executing a conditional wallet debit and credit safely inside `BEGIN ... COMMIT`.',
      sqlExample: `BEGIN;

UPDATE wallets SET balance = balance - 200 WHERE user_id = 1 AND balance >= 200;
UPDATE wallets SET balance = balance + 200 WHERE user_id = 2;

COMMIT;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Execute Atomic Transfer</button>
<pre id="out">Wallet #1: 500 | Wallet #2: 100</pre>
<script>
  function run() {
    document.getElementById('out').textContent = 'COMMIT OK → Wallet #1: 300 | Wallet #2: 300';
  }
</script>`,
      solutionCode: `BEGIN;

UPDATE wallets SET balance = balance - 200 WHERE user_id = 1 AND balance >= 200;
UPDATE wallets SET balance = balance + 200 WHERE user_id = 2;

COMMIT;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি ট্রানজ্যাকশনের ভেতর আংশিকভাবে নির্দিষ্ট একটি ধাপে ফিরে যেতে (`ROLLBACK TO ...`) কী তৈরি করা হয়?',
          questionEn: 'Which marker inside a transaction lets you roll back only part of the transaction using `ROLLBACK TO ...`?',
          explanationBn: '`SAVEPOINT point_name;` বসালে পরে পুরো ট্রানজ্যাকশন বাতিল না করেও কেবল ওই বিন্দু পর্যন্ত ফিরে যাওয়া যায়।',
          explanationEn: 'A `SAVEPOINT` creates an intermediate rollback marker inside an active transaction.',
          options: [
            { textBn: '`SAVEPOINT`', textEn: '`SAVEPOINT`', isCorrect: true },
            { textBn: '`CHECKPOINT`', textEn: '`CHECKPOINT`', isCorrect: false },
            { textBn: '`LOCKPOINT`', textEn: '`LOCKPOINT`', isCorrect: false },
            { textBn: '`BOOKMARK`', textEn: '`BOOKMARK`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `BEGIN ... COMMIT` ট্রানজ্যাকশন লেখো যা `products` থেকে `id = 5` এর `stock` ১ কমাবে (`WHERE id = 5 AND stock >= 1`) এবং `orders` টেবিলে একটি নতুন সারি যোগ করবে।',
      briefEn:
        'Write a `BEGIN ... COMMIT` transaction decrementing `stock` for `products.id = 5` (only if `stock >= 1`) and inserting a paid row into `orders`.',
      tasksBn: [
        '`BEGIN;` দিয়ে শুরু ও `COMMIT;` দিয়ে শেষ করো।',
        'প্রথমে `stock >= 1` শর্তসহ `UPDATE products`, এরপর `INSERT INTO orders` লেখো।',
      ],
      tasksEn: [
        'Wrap statements inside `BEGIN;` and `COMMIT;`.',
        'Decrement `stock` only when `stock >= 1`, then insert into `orders`.',
      ],
      starterCode: `-- TODO: atomic checkout transaction`,
      solutionCode: `BEGIN;

UPDATE products
SET stock = stock - 1
WHERE id = 5 AND stock >= 1;

INSERT INTO orders (product_id, status)
VALUES (5, 'paid');

COMMIT;`,
      hintBn: 'শুরুতে `BEGIN;`, মাঝে দুটি স্টেটমেন্ট এবং শেষে `COMMIT;` লেখো।',
      hintEn: 'Place both DML statements between `BEGIN;` and `COMMIT;`.',
    },
  },

  'views-functions': {
    shortTitleBn: 'Views ও Functions',
    shortTitleEn: 'Views & Functions',
    exercise: {
      promptBn:
        '`CREATE OR REPLACE VIEW` দিয়ে একটি অ্যাক্টিভ কোর্স সামারি ভিউ তৈরি করে তা থেকে সাধারণ `SELECT` চালানো দেখো।',
      promptEn:
        'Define a reusable `active_courses` view and query it cleanly.',
      sqlExample: `CREATE OR REPLACE VIEW active_courses AS
SELECT id, title, price
FROM courses
WHERE is_published = true;

SELECT * FROM active_courses ORDER BY price;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Query active_courses VIEW</button>
<pre id="out">Click to read from active_courses</pre>
<script>
  function run() {
    document.getElementById('out').textContent = '1 | SQL Mastery | 990\\n2 | Next.js Pro | 1490';
  }
</script>`,
      solutionCode: `CREATE OR REPLACE VIEW active_courses AS
SELECT id, title, price
FROM courses
WHERE is_published = true;

SELECT * FROM active_courses ORDER BY price;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো সাধারণ `VIEW` নিজে কি আলাদা করে ডিস্কে সব সারির কপি সংরক্ষণ করে রাখে?',
          questionEn: 'Does a standard SQL `VIEW` store its own duplicate copy of table rows on disk?',
          explanationBn: 'না—সাধারণ `VIEW` শুধু একটি সংরক্ষিত `SELECT` কোয়েরি; ডেটা ক্যাশ করে রাখতে হলে `MATERIALIZED VIEW` ব্যবহার করতে হয়।',
          explanationEn: 'No—a standard `VIEW` stores only the query definition; use a `MATERIALIZED VIEW` to persist snapshot rows.',
          options: [
            { textBn: 'না—এটি শুধু সংরক্ষিত কোয়েরি, প্রতিবার মূল টেবিল থেকেই ডেটা আনে', textEn: 'No—it executes the underlying `SELECT` dynamically on each read', isCorrect: true },
            { textBn: 'হ্যাঁ—সবসময় মূল টেবিল ডিলিট করে নতুন টেবিল বানায়', textEn: 'Yes—it deletes the base table and duplicates rows', isCorrect: false },
            { textBn: 'কেবল ৩টি কলাম থাকলে সংরক্ষণ করে', textEn: 'Only when the view has fewer than 3 columns', isCorrect: false },
            { textBn: 'সাধারণ `VIEW` থেকে `SELECT` করাই যায় না', textEn: 'Standard views cannot be queried with `SELECT`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`paid_orders_view` নামে একটি ভিউ তৈরি করো যা `orders` থেকে শুধুমাত্র `status = \'paid\'` অর্ডারের `id`, `customer_id`, ও `total_amount` দেখাবে।',
      briefEn:
        'Create or replace a view named `paid_orders_view` returning `id`, `customer_id`, and `total_amount` from `orders` where `status = \'paid\'`.',
      tasksBn: [
        '`CREATE OR REPLACE VIEW paid_orders_view AS` লেখো।',
        'ভেতরে `WHERE status = \'paid\'` ফিল্টার রাখো।',
      ],
      tasksEn: [
        'Start with `CREATE OR REPLACE VIEW paid_orders_view AS`.',
        'Select `id`, `customer_id`, and `total_amount` where `status = \'paid\'`.',
      ],
      starterCode: `-- TODO: CREATE OR REPLACE VIEW paid_orders_view`,
      solutionCode: `CREATE OR REPLACE VIEW paid_orders_view AS
SELECT id, customer_id, total_amount
FROM orders
WHERE status = 'paid';`,
      hintBn: '`CREATE OR REPLACE VIEW name AS SELECT ...;` প্যাটার্ন অনুসরণ করো।',
      hintEn: 'Follow `CREATE OR REPLACE VIEW paid_orders_view AS SELECT ...;`.',
    },
  },

  'jsonb-postgres': {
    shortTitleBn: 'JSONB ও Arrays',
    shortTitleEn: 'JSONB & Arrays',
    exercise: {
      promptBn:
        '`JSONB` কলাম থেকে `->>` দিয়ে টেক্সট বের করা এবং `@>` অপারেটর দিয়ে ফিল্টার করা প্র্যাকটিস করো।',
      promptEn:
        'Extract a string property with `->>` and match nested keys with `@>` on `JSONB`.',
      sqlExample: `SELECT
  id,
  settings ->> 'theme' AS theme
FROM user_profiles
WHERE settings @> '{"notifications": true}';`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Query JSONB Settings</button>
<pre id="out">Click to filter JSONB profiles</pre>
<script>
  const profiles = [
    { id: 1, settings: { theme: 'dark', notifications: true } },
    { id: 2, settings: { theme: 'light', notifications: false } }
  ];
  function run() {
    document.getElementById('out').textContent = profiles
      .filter(p => p.settings.notifications === true)
      .map(p => 'User #' + p.id + ' | theme = "' + p.settings.theme + '"')
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  id,
  settings ->> 'theme' AS theme
FROM user_profiles
WHERE settings @> '{"notifications": true}';`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`tags` কলামের টাইপ `TEXT[]` হলে কোনো আর্টিকেলে `\'postgres\'` ট্যাগটি আছে কি না তা কীভাবে ফিল্টার করবে?',
          questionEn: 'How do you check whether `\'postgres\'` exists inside a `TEXT[]` column named `tags`?',
          explanationBn: 'PostgreSQL অ্যারেতে নির্দিষ্ট মান খোঁজার সবচেয়ে পরিষ্কার উপায় হলো `\'postgres\' = ANY(tags)` বা `tags @> ARRAY[\'postgres\']`।',
          explanationEn: 'Use `\'postgres\' = ANY(tags)` (or `tags @> ARRAY[\'postgres\']`) to test array membership.',
          options: [
            { textBn: '`WHERE \'postgres\' = ANY(tags)`', textEn: '`WHERE \'postgres\' = ANY(tags)`', isCorrect: true },
            { textBn: '`WHERE tags ->> \'postgres\'`', textEn: '`WHERE tags ->> \'postgres\'`', isCorrect: false },
            { textBn: '`WHERE tags BETWEEN \'postgres\'`', textEn: '`WHERE tags BETWEEN \'postgres\'`', isCorrect: false },
            { textBn: '`WHERE tags IS ARRAY`', textEn: '`WHERE tags IS ARRAY`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`events` টেবিলের `payload` (`JSONB`) কলাম থেকে `event_name` (`TEXT` হিসেবে) সিলেক্ট করো যেখানে `payload` এর ভেতর `"source": "mobile"` আছে।',
      briefEn:
        'Select `payload ->> \'event_name\'` as `event_name` from `events` where `payload` contains `{"source": "mobile"}`.',
      tasksBn: [
        '`payload ->> \'event_name\' AS event_name` সিলেক্ট করো।',
        '`WHERE payload @> \'{"source": "mobile"}\'` দিয়ে ফিল্টার করো।',
      ],
      tasksEn: [
        'Extract `payload ->> \'event_name\' AS event_name`.',
        'Filter with `WHERE payload @> \'{"source": "mobile"}\'`.',
      ],
      starterCode: `-- TODO: query JSONB payload with ->> and @>`,
      solutionCode: `SELECT
  id,
  payload ->> 'event_name' AS event_name
FROM events
WHERE payload @> '{"source": "mobile"}';`,
      hintBn: 'টেক্সট বের করতে `->>` এবং কন্টেইনমেন্ট ম্যাচ করতে `@>` ব্যবহার করো।',
      hintEn: 'Use `->>` in `SELECT` and `@>` in `WHERE`.',
    },
  },

  'security-injection': {
    shortTitleBn: 'SQL Injection ও সুরক্ষা',
    shortTitleEn: 'SQL Security',
    exercise: {
      promptBn:
        'অরক্ষিত স্ট্রিং কনক্যাটেনেশনের ঝুঁকি বুঝে `$1, $2` প্যারামিটারাইজড কোয়েরি কীভাবে ইনপুটকে নিরাপদ রাখে তা পরীক্ষা করো।',
      promptEn:
        'Verify how parameterized placeholders (`$1`, `$2`) keep user-supplied strings harmless.',
      sqlExample: `SELECT id, email, role
FROM accounts
WHERE email = $1
  AND is_active = $2;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Bind $1 Safely</button>
<pre id="out">Click to inspect parameter binding</pre>
<script>
  function run() {
    document.getElementById('out').textContent =
      'Prepared Statement: WHERE email = $1 AND is_active = $2\\nBound Params: ["admin@devschool.io", true]\\nStatus: SQLi-Proof!';
  }
</script>`,
      solutionCode: `SELECT id, email, role
FROM accounts
WHERE email = $1
  AND is_active = $2;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Node.js বা TypeScript থেকে Prisma-তে কাঁচা (raw) SQL চালাতে হলে কোনটি ব্যবহার করা নিরাপদ?',
          questionEn: 'When running a raw SQL query in Prisma with user input, which approach is parameterized and safe?',
          explanationBn: 'ট্যাগড টেমপ্লেট `prisma.$queryRaw` ব্যবহার করলে ভ্যালুগুলো স্বয়ংক্রিয়ভাবে প্যারামিটার বাইন্ড হয়; কিন্তু `$queryRawUnsafe` স্ট্রিং জোড়া লাগিয়ে ঝুঁকি তৈরি করে।',
          explanationEn: 'Tagged template `prisma.$queryRaw` automatically parameterizes interpolated values safely, unlike `$queryRawUnsafe`.',
          options: [
            { textBn: 'ট্যাগড টেমপ্লেট `prisma.$queryRaw` (যা স্বয়ংক্রিয়ভাবে প্যারামিটার বাইন্ড করে)', textEn: 'Tagged template `prisma.$queryRaw` with auto-bound parameters', isCorrect: true },
            { textBn: '`$queryRawUnsafe` + জাভাস্ক্রিপ্ট স্ট্রিং যোগ', textEn: '`$queryRawUnsafe` with manual string concatenation', isCorrect: false },
            { textBn: 'কোনো ভ্যালিডেশন ছাড়াই `eval()`', textEn: 'Wrapping SQL strings inside `eval()`', isCorrect: false },
            { textBn: 'সরাসরি `DROP` ব্লক করা ছাড়াই ক্লায়েন্ট থেকে SQL পাঠানো', textEn: 'Accepting raw SQL directly from browser fetch', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্যারামিটারাইজড `SELECT` কোয়েরি লেখো যা পজিশনাল প্যারামিটার `$1` (status) ও `$2` (limit) ব্যবহার করে নিরাপদভাবে `invoices` টেবিল থেকে সাম্প্রতিক ইনভয়েস আনবে।',
      briefEn:
        'Write a parameterized query fetching recent `invoices` filtered by `status = $1` and capped at `LIMIT $2`.',
      tasksBn: [
        '`WHERE status = $1` এবং `LIMIT $2` ব্যবহার করো (সরাসরি হার্ডকোডেড স্ট্রিং নয়)।',
      ],
      tasksEn: [
        'Use positional placeholders `$1` in `WHERE status = $1` and `$2` in `LIMIT $2`.',
      ],
      starterCode: `-- TODO: parameterized query with $1 and $2`,
      solutionCode: `SELECT id, customer_id, amount, created_at
FROM invoices
WHERE status = $1
ORDER BY created_at DESC
LIMIT $2;`,
      hintBn: 'PostgreSQL প্যারামিটারাইজড প্লেসহোল্ডার হিসেবে `$1` ও `$2` লেখে।',
      hintEn: 'Use `$1` for `status` and `$2` for `LIMIT`.',
    },
  },
}
