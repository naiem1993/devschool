import type { SqlPracticeDef } from './types'

export const SQL_PRACTICE_B1_03: Record<string, SqlPracticeDef> = {
  introduction: {
    shortTitleBn: 'SQL & RDBMS Intro',
    shortTitleEn: 'SQL & RDBMS Intro',
    exercise: {
      promptBn:
        'একটি `students` এবং একটি `enrollments` টেবিল কীভাবে `student_id` দিয়ে সম্পর্কিত (relational) থাকে তা নিচের প্রিভিউতে দেখো।',
      promptEn:
        'Inspect how a `students` table links cleanly to an `enrollments` table through `student_id`.',
      sqlExample: `-- students(id, full_name)
-- enrollments(id, student_id, course_title)
SELECT id, full_name FROM students;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="show(1)">Student #1 (Rafi)</button>
<button onclick="show(2)">Student #2 (Nadia)</button>
<pre id="out">Pick a student to view linked enrollments</pre>
<script>
  const rel = {
    1: ['HTML5 Basics', 'SQL & PostgreSQL'],
    2: ['Next.js App Router'],
  };
  function show(id) {
    document.getElementById('out').textContent =
      'enrollments WHERE student_id = ' + id + ':\\n- ' + rel[id].join('\\n- ');
  }
</script>`,
      solutionCode: `-- Clean relational separation avoids repeating emails & names
SELECT id, full_name, email FROM students;
SELECT id, student_id, course_title FROM enrollments;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'সব এনরোলমেন্টের সাথে শিক্ষার্থীর নাম ও ইমেইল বারবার একই টেবিলে না লিখে আলাদা `students` ও `enrollments` টেবিল বানানোর মূল সুবিধা কী?',
          questionEn: 'What is the main advantage of separating `students` and `enrollments` into linked tables?',
          explanationBn: 'আলাদা টেবিলে রাখলে ডেটা ডুপ্লিকেট হয় না এবং ইমেইল বা নাম আপডেট করলে এক জায়গাতেই আপডেট হয়।',
          explanationEn: 'Normalization prevents duplicate data so updates happen in one exact place.',
          options: [
            { textBn: 'ডুপ্লিকেট ডেটা কমে এবং এক জায়গা থেকে সহজেই আপডেট করা যায়', textEn: 'Less duplication and consistent single-source updates', isCorrect: true },
            { textBn: 'সব কলাম টেক্সট হয়ে যায়', textEn: 'All columns automatically become text', isCorrect: false },
            { textBn: 'Primary Key দরকার হয় না', textEn: 'Primary keys are no longer needed', isCorrect: false },
            { textBn: 'SELECT কোয়েরি বন্ধ হয়ে যায়', textEn: 'It disables SELECT queries', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `books` টেবিলের জন্য নমুনা `SELECT` কোয়েরি লেখো এবং কলামগুলো `snake_case`-এ নির্ধারণ করো (`id`, `title`, `author_name`)।',
      briefEn:
        'Write a clean PostgreSQL `SELECT` statement retrieving `id`, `title`, and `author_name` from a `books` table.',
      tasksBn: [
        'কীওয়ার্ডগুলো UPPERCASE-এ লেখো (`SELECT`, `FROM`)।',
        'শুধু `id`, `title`, `author_name` কলাম বাছাই করো।',
        'স্টেটমেন্টের শেষে `;` দাও।',
      ],
      tasksEn: [
        'Write SQL keywords in uppercase (`SELECT`, `FROM`).',
        'Select only `id`, `title`, and `author_name`.',
        'End the statement with a semicolon (`;`).',
      ],
      starterCode: `-- TODO: select id, title, and author_name from books`,
      solutionCode: `SELECT id, title, author_name
FROM books;`,
      hintBn: '`SELECT col1, col2, col3 FROM table_name;` ফরম্যাটে লেখো।',
      hintEn: 'Follow the pattern `SELECT col1, col2, col3 FROM table_name;`.',
    },
  },
  'select-basics': {
    shortTitleBn: 'SELECT Basics',
    shortTitleEn: 'SELECT Basics',
    exercise: {
      promptBn:
        '`products` টেবিল থেকে শুধু `id`, `name`, ও `price` কলাম বেছে নিয়ে কীভাবে দ্রুত ও নিরাপদ কোয়েরি লেখা হয় তা পরীক্ষা করো।',
      promptEn:
        'Compare requesting explicit columns vs `SELECT *` on a `products` table.',
      sqlExample: `SELECT id, name, price
FROM products;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run(false)">SELECT * (bloated)</button>
<button onclick="run(true)">SELECT id, name, price ✅</button>
<pre id="out">Compare returned payload</pre>
<script>
  function run(clean) {
    document.getElementById('out').textContent = clean
      ? '{ id: 1, name: "Keyboard", price: 1500 } (3 safe cols)'
      : '{ id: 1, name: "Keyboard", price: 1500, internal_cost: 900, supplier_token: "secret" }';
  }
</script>`,
      solutionCode: `SELECT id, name, price
FROM products;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SQL স্টেটমেন্ট শেষ করার জন্য প্রচলিত টার্মিনেটর চিহ্ন কোনটি?',
          questionEn: 'Which punctuation mark terminates a SQL statement?',
          explanationBn: 'সেমিকোলন (`;`) প্রতিটি SQL স্টেটমেন্টের সমাপ্তি নির্দেশ করে।',
          explanationEn: 'A semicolon (`;`) cleanly marks the end of each SQL statement.',
          options: [
            { textBn: 'সেমিকোলন (`;`)', textEn: 'Semicolon (`;`)', isCorrect: true },
            { textBn: 'কোলন (`:`)', textEn: 'Colon (`:`)', isCorrect: false },
            { textBn: 'ডলার চিহ্ন (`$`)', textEn: 'Dollar sign (`$`)', isCorrect: false },
            { textBn: 'কমা (`,`)', textEn: 'Comma (`,`)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`users` টেবিল থেকে `password_hash` বাদ দিয়ে শুধু `id`, `full_name`, এবং `email` রিটার্ন করার `SELECT` কোয়েরি লেখো।',
      briefEn:
        'Write a safe `SELECT` query fetching `id`, `full_name`, and `email` from `users` without selecting `password_hash`.',
      tasksBn: [
        '`SELECT *` ব্যবহার করবে না।',
        'ঠিক ৩টি কলাম `id`, `full_name`, `email` উল্লেখ করো।',
      ],
      tasksEn: [
        'Do not use `SELECT *`.',
        'List exactly `id`, `full_name`, and `email`.',
      ],
      starterCode: `-- TODO: safe user query without password_hash`,
      solutionCode: `SELECT id, full_name, email
FROM users;`,
      hintBn: 'কমা দিয়ে আলাদা করে ৩টি কলামের নাম লিখো।',
      hintEn: 'Separate the three safe column names with commas.',
    },
  },
  'distinct-alias': {
    shortTitleBn: 'DISTINCT & AS',
    shortTitleEn: 'DISTINCT & AS',
    exercise: {
      promptBn:
        'ডুপ্লিকেট `category` বাদ দিয়ে ইউনিক ক্যাটাগরি দেখা এবং `price * 1.15 AS price_with_vat` হিসাব করে পরীক্ষা করো।',
      promptEn:
        'Preview unique categories with `DISTINCT` and a VAT-inclusive price alias using `AS`.',
      sqlExample: `SELECT title, price * 1.15 AS price_with_vat
FROM courses;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Compute 15% VAT Alias</button>
<pre id="out">Click to calculate price_with_vat</pre>
<script>
  function run() {
    const items = [['SQL Basics', 1000], ['Next.js Pro', 2000]];
    document.getElementById('out').textContent = items
      .map(([t, p]) => t + ' | price=' + p + ' | price_with_vat=' + Math.round(p * 1.15))
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT DISTINCT category
FROM products;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`SELECT title AS course_name FROM courses;` চালালে কি ডাটাবেস টেবিলের মূল কলামের নাম বদলে যায়?',
          questionEn: 'Does `SELECT title AS course_name FROM courses;` permanently rename the column inside the table?',
          explanationBn: 'না, `AS` alias কেবল ওই নির্দিষ্ট কোয়েরির ফলাফলেই কলামের নাম বদলে দেখায়।',
          explanationEn: 'No—an `AS` alias only affects the returned result header for that query.',
          options: [
            { textBn: 'না, শুধু ওই কোয়েরির আউটপুটেই নামটি দেখায়', textEn: 'No, it only relabels the query output', isCorrect: true },
            { textBn: 'হ্যাঁ, টেবিলের স্কিমা চিরতরে বদলে যায়', textEn: 'Yes, it permanently alters the table schema', isCorrect: false },
            { textBn: 'হ্যাঁ, সব রো মুছে যায়', textEn: 'Yes, it deletes rows lacking an alias', isCorrect: false },
            { textBn: 'এটি কেবল `DELETE` কোয়েরিতে কাজ করে', textEn: 'It only works with `DELETE`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`orders` টেবিল থেকে `quantity * unit_price AS line_total` হিসাব করে এবং ইউনিক `country` বের করার দুটি কোয়েরি লেখো।',
      briefEn:
        'Write two queries: one selecting `DISTINCT country` from `customers`, and one computing `quantity * unit_price AS line_total` from `order_items`.',
      tasksBn: [
        'প্রথম কোয়েরিতে `SELECT DISTINCT country FROM customers;` লেখো।',
        'দ্বিতীয় কোয়েরিতে `quantity * unit_price AS line_total` কলাম দেখাও।',
      ],
      tasksEn: [
        'Use `SELECT DISTINCT country FROM customers;`.',
        'Compute `quantity * unit_price AS line_total` from `order_items`.',
      ],
      starterCode: `-- Query 1: unique countries
-- Query 2: line_total alias`,
      solutionCode: `SELECT DISTINCT country
FROM customers;

SELECT id, quantity * unit_price AS line_total
FROM order_items;`,
      hintBn: 'Alias দেওয়ার জন্য `AS` কীওয়ার্ডটি এক্সপ্রেশনের ঠিক পরে লিখবে।',
      hintEn: 'Place `AS line_total` right after the multiplication expression.',
    },
  },
  'where-filtering': {
    shortTitleBn: 'WHERE Filtering',
    shortTitleEn: 'WHERE Filtering',
    exercise: {
      promptBn:
        'একটি `orders` টেবিলে `status = \'paid\'` শর্ত দিয়ে কীভাবে শুধু পেমেন্ট সম্পন্ন হওয়া অর্ডারগুলো বাছাই হয় তা পরীক্ষা করো।',
      promptEn:
        'Filter a simulated `orders` table to see rows matching `status = \'paid\'`.',
      sqlExample: `SELECT id, customer, total
FROM orders
WHERE status = 'paid';`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="filt('paid')">status = 'paid'</button>
<button onclick="filt('pending')">status = 'pending'</button>
<pre id="out">Choose status filter</pre>
<script>
  const orders = [
    { id: 101, customer: 'Rafi', total: 1200, status: 'paid' },
    { id: 102, customer: 'Tania', total: 800, status: 'pending' },
    { id: 103, customer: 'Nadia', total: 1500, status: 'paid' },
  ];
  function filt(st) {
    const res = orders.filter(o => o.status === st);
    document.getElementById('out').textContent =
      res.map(o => '#' + o.id + ' ' + o.customer + ' — ' + o.total + ' (' + o.status + ')').join('\\n');
  }
  filt('paid');
</script>`,
      solutionCode: `SELECT id, customer, total
FROM orders
WHERE status = 'paid';`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো মান `cancelled` নয় এমন সব অর্ডার খুঁজতে কোন `WHERE` শর্তটি সঠিক?',
          questionEn: 'Which `WHERE` clause matches orders whose status is NOT `cancelled`?',
          explanationBn: 'SQL-এ "সমান নয়" বোঝাতে `<>` অথবা `!=` ব্যবহার করা হয়।',
          explanationEn: 'Both `<>` and `!=` check inequality in PostgreSQL.',
          options: [
            { textBn: '`WHERE status <> \'cancelled\'`', textEn: '`WHERE status <> \'cancelled\'`', isCorrect: true },
            { textBn: '`WHERE status !== \'cancelled\'`', textEn: '`WHERE status !== \'cancelled\'`', isCorrect: false },
            { textBn: '`WHERE status NOT \'cancelled\'`', textEn: '`WHERE status NOT \'cancelled\'`', isCorrect: false },
            { textBn: '`WHERE status == \'cancelled\'`', textEn: '`WHERE status == \'cancelled\'`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`students` টেবিল থেকে `score >= 80` পাওয়া শিক্ষার্থীদের `id`, `full_name`, এবং `score` বের করার SQL কোয়েরি লেখো।',
      briefEn:
        'Write a SQL query selecting `id`, `full_name`, and `score` from `students` where `score >= 80`.',
      tasksBn: [
        '`SELECT id, full_name, score` কলাম বাছাই করো।',
        '`WHERE score >= 80;` শর্তটি যুক্ত করো।',
      ],
      tasksEn: [
        'Select `id`, `full_name`, and `score` from `students`.',
        'Filter rows using `WHERE score >= 80;`.',
      ],
      starterCode: `-- TODO: students with score >= 80`,
      solutionCode: `SELECT id, full_name, score
FROM students
WHERE score >= 80;`,
      hintBn: '`WHERE score >= 80;` অংশটি `FROM students`-এর পরে বসাবে।',
      hintEn: 'Place `WHERE score >= 80;` right after `FROM students`.',
    },
  },
  'and-or-not': {
    shortTitleBn: 'AND, OR & NOT',
    shortTitleEn: 'AND, OR & NOT',
    exercise: {
      promptBn:
        'একটি `products` টেবিলে ব্র্যাকেট ব্যবহার করে কীভাবে `(category = \'book\' OR category = \'course\') AND price <= 1000` ফিল্টার কাজ করে দেখো।',
      promptEn:
        'Test how wrapping `OR` inside parentheses guarantees `AND` applies to both choices.',
      sqlExample: `SELECT name, category, price
FROM products
WHERE (category = 'book' OR category = 'course')
  AND price <= 1000;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="test(true)">With () ✅</button>
<button onclick="test(false)">Without () ❌</button>
<pre id="out">Compare results</pre>
<script>
  const items = [
    { name: 'SQL Book', cat: 'book', price: 1800 },
    { name: 'JS Course', cat: 'course', price: 800 },
    { name: 'CSS Book', cat: 'book', price: 600 },
  ];
  function test(ok) {
    const res = items.filter(i => ok
      ? (i.cat === 'book' || i.cat === 'course') && i.price <= 1000
      : i.cat === 'book' || (i.cat === 'course' && i.price <= 1000)
    );
    document.getElementById('out').textContent = res.map(i => i.name + ' (' + i.price + ')').join('\\n');
  }
  test(true);
</script>`,
      solutionCode: `SELECT name, category, price
FROM products
WHERE (category = 'book' OR category = 'course')
  AND price <= 1000;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ইউজার `banned` বা `suspended` নয় এমন সব অ্যাকাউন্ট বের করতে কোন `WHERE` ক্লজটি সঠিক?',
          questionEn: 'Which `WHERE` condition matches users who are neither `banned` nor `suspended`?',
          explanationBn: '`NOT (status = \'banned\' OR status = \'suspended\')` অথবা `status NOT IN (\'banned\', \'suspended\')` উভয়ই সঠিক।',
          explanationEn: 'Negating the combined `OR` condition inside parentheses excludes both statuses.',
          options: [
            { textBn: '`WHERE NOT (status = \'banned\' OR status = \'suspended\')`', textEn: '`WHERE NOT (status = \'banned\' OR status = \'suspended\')`', isCorrect: true },
            { textBn: '`WHERE NOT status = \'banned\' OR status = \'suspended\'`', textEn: '`WHERE NOT status = \'banned\' OR status = \'suspended\'`', isCorrect: false },
            { textBn: '`WHERE status = \'banned\' AND status = \'suspended\'`', textEn: '`WHERE status = \'banned\' AND status = \'suspended\'`', isCorrect: false },
            { textBn: '`WHERE status != NULL`', textEn: '`WHERE status != NULL`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`orders` টেবিল থেকে `(city = \'Dhaka\' OR city = \'Chattogram\') AND total >= 1000` শর্তে `id`, `customer`, ও `total` বের করার SQL কোয়েরি লেখো।',
      briefEn:
        'Query `id`, `customer`, and `total` from `orders` for paid cities Dhaka or Chattogram where `total >= 1000`.',
      tasksBn: [
        'দুটো শহরকে `(city = \'Dhaka\' OR city = \'Chattogram\')` ব্র্যাকেটে রাখো।',
        'সাথে `AND total >= 1000` যুক্ত করো।',
      ],
      tasksEn: [
        'Wrap the two city options in parentheses.',
        'Require `AND total >= 1000`.',
      ],
      starterCode: `-- TODO: orders from Dhaka or Chattogram with total >= 1000`,
      solutionCode: `SELECT id, customer, total
FROM orders
WHERE (city = 'Dhaka' OR city = 'Chattogram')
  AND total >= 1000;`,
      hintBn: '`OR` শর্তটি ব্র্যাকেটে না দিলে `AND total >= 1000` শুধু দ্বিতীয় শহরের সাথেই যুক্ত হয়ে যাবে।',
      hintEn: 'Without parentheses around the `OR` clause, `AND total >= 1000` binds only to Chattogram.',
    },
  },
  'order-limit': {
    shortTitleBn: 'ORDER BY & LIMIT',
    shortTitleEn: 'ORDER BY & LIMIT',
    exercise: {
      promptBn:
        'একটি `articles` টেবিলকে প্রথমে `views DESC` দিয়ে সাজিয়ে সেরা ৩টি আর্টিকেল বের করার পদ্ধতি পরীক্ষা করো।',
      promptEn:
        'Sort simulated articles by `views DESC` and limit results to the top 3.',
      sqlExample: `SELECT id, title, views
FROM articles
ORDER BY views DESC, id ASC
LIMIT 3;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="top3()">Run ORDER BY views DESC LIMIT 3</button>
<pre id="out">Click to view top 3 articles</pre>
<script>
  const rows = [
    { id: 1, title: 'CSS Grid', views: 410 },
    { id: 2, title: 'Next.js Actions', views: 920 },
    { id: 3, title: 'Postgres CTEs', views: 750 },
    { id: 4, title: 'HTML Forms', views: 610 },
  ];
  function top3() {
    const out = [...rows].sort((a, b) => b.views - a.views || a.id - b.id).slice(0, 3);
    document.getElementById('out').textContent = out.map(r => r.title + ' (' + r.views + ' views)').join('\\n');
  }
</script>`,
      solutionCode: `SELECT id, title, views
FROM articles
ORDER BY views DESC, id ASC
LIMIT 3;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SQL কোয়েরিতে `ORDER BY` এবং `LIMIT` ক্লজ দুটির কোন ক্রমে (order) লিখতে হয়?',
          questionEn: 'In what order must `ORDER BY` and `LIMIT` appear in a PostgreSQL `SELECT` statement?',
          explanationBn: 'প্রথমে `ORDER BY` দিয়ে সারিগুলো সাজাতে হয়, তারপর `LIMIT`/`OFFSET` দিয়ে কাটা হয়।',
          explanationEn: '`ORDER BY` always comes before `LIMIT` and `OFFSET`.',
          options: [
            { textBn: 'আগে `ORDER BY`, পরে `LIMIT`', textEn: '`ORDER BY` first, then `LIMIT`', isCorrect: true },
            { textBn: 'আগে `LIMIT`, পরে `ORDER BY`', textEn: '`LIMIT` first, then `ORDER BY`', isCorrect: false },
            { textBn: 'যেকোনো একটি ব্যবহার করলেই চলে, দুটো একসাথে যায় না', textEn: 'They cannot appear in the same query', isCorrect: false },
            { textBn: '`SELECT`-এর আগেই `LIMIT` লিখতে হয়', textEn: '`LIMIT` goes before `SELECT`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`products` টেবিল থেকে সবচেয়ে নতুন বা সর্বোচ্চ রেটিং পাওয়া ৫টি প্রোডাক্ট পেজ ২ হিসেবে (`LIMIT 5 OFFSET 5`) আনার কোয়েরি লেখো।',
      briefEn:
        'Retrieve Page 2 (5 items) of `products` ordered by `rating DESC, id ASC`.',
      tasksBn: [
        '`ORDER BY rating DESC, id ASC` দিয়ে নির্ভুল ক্রম ঠিক করো।',
        'পেজ ২-এর জন্য `LIMIT 5 OFFSET 5` বসাও।',
      ],
      tasksEn: [
        'Sort with `ORDER BY rating DESC, id ASC`.',
        'Paginate Page 2 with `LIMIT 5 OFFSET 5`.',
      ],
      starterCode: `-- TODO: Page 2 of top-rated products`,
      solutionCode: `SELECT id, name, rating
FROM products
ORDER BY rating DESC, id ASC
LIMIT 5 OFFSET 5;`,
      hintBn: 'টাই-ব্রেকার হিসেবে `, id ASC` রাখলে একই রেটিং থাকা প্রোডাক্টগুলোর ক্রম স্থির থাকে।',
      hintEn: 'Adding `, id ASC` breaks ties deterministically across pages.',
    },
  },
  'between-in-like': {
    shortTitleBn: 'BETWEEN, IN & ILIKE',
    shortTitleEn: 'BETWEEN, IN & ILIKE',
    exercise: {
      promptBn:
        '`users` টেবিলে নামের শুরু অথবা ভেতরে নির্দিষ্ট প্যাটার্ন ম্যাচ করতে `LIKE` ও PostgreSQL `ILIKE`-এর পার্থক্য পরীক্ষা করো।',
      promptEn:
        'Compare case-sensitive `LIKE` against PostgreSQL case-insensitive `ILIKE`.',
      sqlExample: `SELECT full_name, email
FROM users
WHERE email ILIKE '%@gmail.com';`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="cmp(false)">LIKE 'rafi%' (sensitive)</button>
<button onclick="cmp(true)">ILIKE 'rafi%' (insensitive)</button>
<pre id="out">Compare LIKE vs ILIKE</pre>
<script>
  const names = ['Rafi Ahmed', 'rafi_dev', 'Nadia'];
  function cmp(insens) {
    const out = names.filter(n => insens ? n.toLowerCase().startsWith('rafi') : n.startsWith('rafi'));
    document.getElementById('out').textContent = out.join('\\n');
  }
</script>`,
      solutionCode: `SELECT full_name, email
FROM users
WHERE full_name ILIKE 'rafi%';`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`LIKE \'A_i%\'` প্যাটার্নে আন্ডারস্কোর (`_`) চিহ্নটি কী বোঝায়?',
          questionEn: 'In the SQL pattern `LIKE \'A_i%\'`, what does the underscore (`_`) wildcard match?',
          explanationBn: 'আন্ডারস্কোর (`_`) ঠিক **একটি** যেকোনো অক্ষর ম্যাচ করে (যেমন `Ali`, `Ami`)।',
          explanationEn: 'An underscore (`_`) matches exactly one single character.',
          options: [
            { textBn: 'ঠিক যেকোনো একটি অক্ষর', textEn: 'Exactly one single character', isCorrect: true },
            { textBn: 'যেকোনো সংখ্যক অক্ষর (০ বা বেশি)', textEn: 'Zero or more characters', isCorrect: false },
            { textBn: 'শুধু সংখ্যা (0–9)', textEn: 'Only digits 0–9', isCorrect: false },
            { textBn: 'শুধু একটি স্পেস', textEn: 'Only whitespace', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`courses` টেবিল থেকে `level IN (\'beginner\', \'intermediate\')`, `price BETWEEN 300 AND 1200`, এবং `title ILIKE \'%api%\'` শর্তে কোর্স খোঁজার কোয়েরি লেখো।',
      briefEn:
        'Find courses where `level` is `\'beginner\'` or `\'intermediate\'`, `price BETWEEN 300 AND 1200`, and `title ILIKE \'%api%\'`.',
      tasksBn: [
        '`IN` অপারেটর দিয়ে লেভেল ফিল্টার করো।',
        '`BETWEEN 300 AND 1200` দিয়ে দাম সীমাবদ্ধ করো।',
        '`ILIKE \'%api%\'` দিয়ে টাইটেল সার্চ করো।',
      ],
      tasksEn: [
        'Use `IN (\'beginner\', \'intermediate\')`.',
        'Use `BETWEEN 300 AND 1200`.',
        'Use `ILIKE \'%api%\'` for case-insensitive matching.',
      ],
      starterCode: `-- TODO: combine IN, BETWEEN, and ILIKE`,
      solutionCode: `SELECT id, title, level, price
FROM courses
WHERE level IN ('beginner', 'intermediate')
  AND price BETWEEN 300 AND 1200
  AND title ILIKE '%api%';`,
      hintBn: 'তিনটি শর্তই `AND` দিয়ে যুক্ত করো।',
      hintEn: 'Combine all three predicates cleanly with `AND`.',
    },
  },
  'null-values': {
    shortTitleBn: 'NULL & COALESCE',
    shortTitleEn: 'NULL & COALESCE',
    exercise: {
      promptBn:
        '`COALESCE(discount_price, regular_price)` কীভাবে ছাড় দেওয়া দাম না থাকলে রেগুলার দাম দেখায় তা পরীক্ষা করো।',
      promptEn:
        'See how `COALESCE(discount_price, regular_price)` safely picks the first non-null price.',
      sqlExample: `SELECT
  title,
  COALESCE(discount_price, price) AS final_price
FROM courses;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="calc()">Evaluate COALESCE(discount, price)</button>
<pre id="out">Click to resolve final prices</pre>
<script>
  const rows = [
    { title: 'SQL Guide', discount: 790, price: 1200 },
    { title: 'React 19', discount: null, price: 1500 },
  ];
  function calc() {
    document.getElementById('out').textContent = rows
      .map(r => r.title + ' → final_price = ' + (r.discount ?? r.price))
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  title,
  COALESCE(discount_price, price) AS final_price
FROM courses;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'SQL-এ `100 + NULL` এর ফলাফল কী হয়?',
          questionEn: 'What is the result of the SQL expression `100 + NULL`?',
          explanationBn: 'যেকোনো গাণিতিক অপারেশনে `NULL` (অজানা) যুক্ত হলে পুরো ফলাফলই `NULL` হয়ে যায় — তাই আগে `COALESCE(col, 0)` করা জরুরি।',
          explanationEn: 'Arithmetic with `NULL` propagates `NULL`, so wrap nullable numbers in `COALESCE(col, 0)`.',
          options: [
            { textBn: '`NULL`', textEn: '`NULL`', isCorrect: true },
            { textBn: '`100`', textEn: '`100`', isCorrect: false },
            { textBn: '`0`', textEn: '`0`', isCorrect: false },
            { textBn: '`' + '"100NULL"' + '`', textEn: '`' + '"100NULL"' + '`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`orders` টেবিল থেকে `shipped_at IS NULL` এমন পেন্ডিং অর্ডারগুলো বের করো এবং `COALESCE(note, \'No note\')` দেখাও।',
      briefEn:
        'Select unshipped orders (`shipped_at IS NULL`) and display `COALESCE(note, \'No note\') AS order_note`.',
      tasksBn: [
        '`WHERE shipped_at IS NULL` দিয়ে অপ্রেরিত অর্ডার বাছাই করো।',
        '`COALESCE(note, \'No note\') AS order_note` কলাম সিলেক্ট করো।',
      ],
      tasksEn: [
        'Filter rows using `WHERE shipped_at IS NULL`.',
        'Select `COALESCE(note, \'No note\') AS order_note`.',
      ],
      starterCode: `-- TODO: unshipped orders with fallback note`,
      solutionCode: `SELECT
  id,
  COALESCE(note, 'No note') AS order_note
FROM orders
WHERE shipped_at IS NULL;`,
      hintBn: '`WHERE shipped_at = NULL` না লিখে `IS NULL` ব্যবহার করবে।',
      hintEn: 'Remember to write `IS NULL`, never `= NULL`.',
    },
  },
  'insert-update-delete': {
    shortTitleBn: 'INSERT, UPDATE, DELETE',
    shortTitleEn: 'INSERT, UPDATE, DELETE',
    exercise: {
      promptBn:
        '`RETURNING` ক্লজসহ একটি নিরাপদ `UPDATE ... WHERE` কোয়েরি চালালে কীভাবে সাথে সাথে আপডেটেড সারি ফিরে আসে দেখো।',
      promptEn:
        'Inspect how appending `RETURNING` to `UPDATE` gives back the modified columns immediately.',
      sqlExample: `UPDATE students
SET city = 'Sylhet'
WHERE id = 42
RETURNING id, full_name, city;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>
<button onclick="upd()">Run UPDATE ... RETURNING</button>
<pre id="out">id=42 | full_name="Tariq" | city="Dhaka"</pre>
<script>
  function upd() {
    document.getElementById('out').textContent =
      'RETURNING row → { "id": 42, "full_name": "Tariq", "city": "Sylhet" }';
  }
</script>`,
      solutionCode: `UPDATE students
SET city = 'Sylhet'
WHERE id = 42
RETURNING id, full_name, city;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'PostgreSQL-এ একসাথে একাধিক নতুন সারি `INSERT INTO` দিয়ে যোগ করার সঠিক পদ্ধতি কোনটি?',
          questionEn: 'How do you insert multiple rows cleanly in a single PostgreSQL `INSERT` statement?',
          explanationBn: '`VALUES (...), (...)` দিয়ে কমা-সেপারেটেড একাধিক টাপল একসাথে যোগ করা যায় — যা আলাদা আলাদা কোয়েরির চেয়ে অনেক দ্রুত।',
          explanationEn: 'List comma-separated value tuples inside `VALUES (...), (...)` in one batch query.',
          options: [
            { textBn: '`VALUES (\'A\'), (\'B\')` — কমা দিয়ে একাধিক সারি দেওয়া', textEn: '`VALUES (\'A\'), (\'B\')` with comma-separated tuples', isCorrect: true },
            { textBn: 'প্রতি সারির জন্য `AND VALUES` লেখা', textEn: 'Chain `AND VALUES (...)`', isCorrect: false },
            { textBn: '`INSERT MULTIPLE` কীওয়ার্ড ব্যবহার করা', textEn: 'Use `INSERT MULTIPLE`', isCorrect: false },
            { textBn: 'একসাথে একাধিক সারি যোগ করা যায় না', textEn: 'Only one row per `INSERT` is supported', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`tasks` টেবিলে একটি নতুন টাস্ক যোগ করো (`RETURNING id, title`) এবং তারপর `id = 1` টাস্কটিকে `done = true` করে আপডেট করো।',
      briefEn:
        'Insert one task returning `id, title`, then update task `id = 1` setting `done = true` safely with `WHERE`.',
      tasksBn: [
        '`INSERT INTO tasks (title, done) VALUES (...) RETURNING id, title;` লেখো।',
        '`UPDATE tasks SET done = true WHERE id = 1;` লেখো।',
      ],
      tasksEn: [
        'Write `INSERT INTO tasks (title, done) VALUES (...) RETURNING id, title;`.',
        'Write `UPDATE tasks SET done = true WHERE id = 1;`.',
      ],
      starterCode: `-- 1. Insert new task returning id, title
-- 2. Mark task id = 1 as done`,
      solutionCode: `INSERT INTO tasks (title, done)
VALUES ('Practice SQL joins', false)
RETURNING id, title;

UPDATE tasks
SET done = true
WHERE id = 1;`,
      hintBn: 'দুটি আলাদা স্টেটমেন্ট ; দিয়ে শেষ করবে এবং `UPDATE`-এ অবশ্যই `WHERE id = 1` রাখবে।',
      hintEn: 'End each statement with `;` and include `WHERE id = 1` on `UPDATE`.',
    },
  },
  'aggregate-functions': {
    shortTitleBn: 'Aggregates (COUNT/SUM)',
    shortTitleEn: 'Aggregates (COUNT/SUM)',
    exercise: {
      promptBn:
        'একটি `enrollments` টেবিল থেকে মোট এনরোলমেন্ট সংখ্যা এবং `courses` টেবিল থেকে সর্বোচ্চ ও গড় দাম বের করে দেখো।',
      promptEn:
        'Run `COUNT`, `SUM`, `AVG`, and `MAX` on a simulated `courses` table.',
      sqlExample: `SELECT
  COUNT(*) AS total_courses,
  SUM(price) AS total_catalog,
  ROUND(AVG(price), 2) AS avg_price,
  MAX(price) AS max_price
FROM courses;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="agg()">Compute Course Aggregates</button>
<pre id="out">Prices: [0, 500, 1000, 1500]</pre>
<script>
  const p = [0, 500, 1000, 1500];
  function agg() {
    const sum = p.reduce((a, b) => a + b, 0);
    document.getElementById('out').textContent =
      'COUNT(*)=' + p.length + ' | SUM=' + sum + ' | AVG=' + (sum / p.length) + ' | MAX=' + Math.max(...p);
  }
</script>`,
      solutionCode: `SELECT
  COUNT(*) AS total_courses,
  SUM(price) AS total_catalog,
  ROUND(AVG(price), 2) AS avg_price,
  MAX(price) AS max_price
FROM courses;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো টেবিলের `rating` কলামে কয়েকটি সারিতে `NULL` থাকলে `AVG(rating)` কীভাবে হিসাব করে?',
          questionEn: 'How does `AVG(rating)` handle rows where `rating` is `NULL`?',
          explanationBn: '`AVG()`, `SUM()`, ও `COUNT(column)` স্বয়ংক্রিয়ভাবে `NULL` মানগুলো বাদ দিয়ে বাকি সারিগুলোর গড় বের করে (শূন্য ধরে না)।',
          explanationEn: 'Aggregate functions like `AVG(column)` ignore `NULL` entries rather than treating them as `0`.',
          options: [
            { textBn: '`NULL` মানগুলো বাদ দিয়ে শুধু সংখ্যা থাকা সারিগুলোর গড় বের করে', textEn: 'Ignores `NULL` rows and averages only non-null values', isCorrect: true },
            { textBn: '`NULL` কে `0` ধরে গড় কমিয়ে দেয়', textEn: 'Treats every `NULL` as `0`', isCorrect: false },
            { textBn: 'পুরো ফলাফল `NULL` করে দেয়', textEn: 'Returns `NULL` for the whole table', isCorrect: false },
            { textBn: 'PostgreSQL এরর দেয়', textEn: 'Throws a divide-by-zero error', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`orders` টেবিল থেকে `status = \'paid\'` অর্ডারগুলোর মোট সংখ্যা (`paid_count`), মোট আয় (`total_revenue`), এবং গড় মান (`avg_value`) বের করার কোয়েরি লেখো।',
      briefEn:
        'Compute `paid_count`, `total_revenue`, and `avg_value` across `orders` where `status = \'paid\'`.',
      tasksBn: [
        '`COUNT(*)`, `SUM(total_amount)`, এবং `ROUND(AVG(total_amount), 2)` ব্যবহার করো।',
        '`WHERE status = \'paid\'` শর্ত দাও।',
      ],
      tasksEn: [
        'Use `COUNT(*)`, `SUM(total_amount)`, and `ROUND(AVG(total_amount), 2)`.',
        'Filter with `WHERE status = \'paid\'`.',
      ],
      starterCode: `-- TODO: aggregate revenue metrics for paid orders`,
      solutionCode: `SELECT
  COUNT(*) AS paid_count,
  SUM(total_amount) AS total_revenue,
  ROUND(AVG(total_amount), 2) AS avg_value
FROM orders
WHERE status = 'paid';`,
      hintBn: 'সবগুলো অ্যাগ্রিগেট `SELECT` তালিকায় লিখে `FROM orders WHERE status = \'paid\';` করো।',
      hintEn: 'Put the three aggregate expressions in `SELECT` and filter in `WHERE`.',
    },
  },
  'group-by-having': {
    shortTitleBn: 'GROUP BY & HAVING',
    shortTitleEn: 'GROUP BY & HAVING',
    exercise: {
      promptBn:
        '`orders` টেবিলকে `customer_id` অনুযায়ী গ্রুপ করে যারা অন্তত ২টি অর্ডার দিয়েছে (`HAVING COUNT(*) >= 2`) তাদের বের করো।',
      promptEn:
        'Group `orders` by `customer_id` and keep repeat buyers with `HAVING COUNT(*) >= 2`.',
      sqlExample: `SELECT
  customer_id,
  COUNT(*) AS order_count,
  SUM(total_amount) AS spent
FROM orders
GROUP BY customer_id
HAVING COUNT(*) >= 2;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="repeatBuyers()">Find Repeat Buyers (HAVING >= 2)</button>
<pre id="out">Click to group orders by customer_id</pre>
<script>
  const orders = [
    { cid: 1, amt: 400 }, { cid: 1, amt: 600 },
    { cid: 2, amt: 300 }, { cid: 3, amt: 900 }, { cid: 3, amt: 500 },
  ];
  function repeatBuyers() {
    const map = {};
    for (const o of orders) {
      map[o.cid] = map[o.cid] || { cnt: 0, sum: 0 };
      map[o.cid].cnt++;
      map[o.cid].sum += o.amt;
    }
    const res = Object.entries(map).filter(([, v]) => v.cnt >= 2);
    document.getElementById('out').textContent = res
      .map(([cid, v]) => 'customer_id=' + cid + ' | orders=' + v.cnt + ' | spent=' + v.sum)
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  customer_id,
  COUNT(*) AS order_count,
  SUM(total_amount) AS spent
FROM orders
GROUP BY customer_id
HAVING COUNT(*) >= 2;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি `SELECT` কোয়েরিতে `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY` একসাথে থাকলে কোন ক্রমে লিখতে হয়?',
          questionEn: 'What is the valid SQL clause order when combining `WHERE`, `GROUP BY`, `HAVING`, and `ORDER BY`?',
          explanationBn: 'সঠিক ক্রম: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY`।',
          explanationEn: 'Clauses must follow: `WHERE`, then `GROUP BY`, then `HAVING`, and finally `ORDER BY`.',
          options: [
            { textBn: '`WHERE` → `GROUP BY` → `HAVING` → `ORDER BY`', textEn: '`WHERE` → `GROUP BY` → `HAVING` → `ORDER BY`', isCorrect: true },
            { textBn: '`GROUP BY` → `WHERE` → `ORDER BY` → `HAVING`', textEn: '`GROUP BY` → `WHERE` → `ORDER BY` → `HAVING`', isCorrect: false },
            { textBn: '`HAVING` → `WHERE` → `GROUP BY` → `ORDER BY`', textEn: '`HAVING` → `WHERE` → `GROUP BY` → `ORDER BY`', isCorrect: false },
            { textBn: '`ORDER BY` → `HAVING` → `GROUP BY` → `WHERE`', textEn: '`ORDER BY` → `HAVING` → `GROUP BY` → `WHERE`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`products` টেবিলকে `category` অনুযায়ী গ্রুপ করে প্রতি ক্যাটাগরির গড় দাম দেখাও যেখানে গড় দাম `500`-এর বেশি (`HAVING AVG(price) > 500`)।',
      briefEn:
        'Group `products` by `category`, returning categories with `AVG(price) > 500` sorted highest average first.',
      tasksBn: [
        '`category` এবং `ROUND(AVG(price), 2) AS avg_price` সিলেক্ট করো।',
        '`GROUP BY category` ও `HAVING AVG(price) > 500` যুক্ত করো।',
        '`ORDER BY avg_price DESC` দিয়ে সাজাও।',
      ],
      tasksEn: [
        'Select `category` and `ROUND(AVG(price), 2) AS avg_price`.',
        'Use `GROUP BY category` and `HAVING AVG(price) > 500`.',
        'Sort with `ORDER BY avg_price DESC`.',
      ],
      starterCode: `-- TODO: high-priced product categories`,
      solutionCode: `SELECT
  category,
  ROUND(AVG(price), 2) AS avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 500
ORDER BY avg_price DESC;`,
      hintBn: '`HAVING`-এ `AVG(price) > 500` লিখবে (`WHERE`-এ অ্যাগ্রিগেট কাজ করে না)।',
      hintEn: 'Place `AVG(price) > 500` inside `HAVING`, not `WHERE`.',
    },
  },
  'primary-foreign-keys': {
    shortTitleBn: 'PK, FK & Relations',
    shortTitleEn: 'PK, FK & Relations',
    exercise: {
      promptBn:
        'একটি `authors` এবং একটি `articles` টেবিল তৈরি করে Foreign Key (`REFERENCES`) কীভাবে অবৈধ `author_id` ঢোকা আটকায় তা দেখো।',
      promptEn:
        'Explore how a `REFERENCES authors(id)` constraint blocks orphan article rows.',
      sqlExample: `CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  author_id INT NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
  title TEXT NOT NULL
);`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="delAuthor()">DELETE author id=1 (ON DELETE CASCADE)</button>
<button class="alt" onclick="reset()">Reset</button>
<pre id="out"></pre>
<script>
  let articles = [{ id: 10, author_id: 1, title: 'SQL Keys' }, { id: 11, author_id: 1, title: 'Joins' }, { id: 12, author_id: 2, title: 'CSS' }];
  function show(msg) {
    document.getElementById('out').textContent = msg + '\\nArticles remaining:\\n' + JSON.stringify(articles);
  }
  function delAuthor() {
    articles = articles.filter(a => a.author_id !== 1);
    show('Cascade deleted author #1 articles!');
  }
  function reset() {
    articles = [{ id: 10, author_id: 1, title: 'SQL Keys' }, { id: 11, author_id: 1, title: 'Joins' }, { id: 12, author_id: 2, title: 'CSS' }];
    show('Reset to 3 articles');
  }
  reset();
</script>`,
      solutionCode: `CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  author_id INT NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
  title TEXT NOT NULL
);`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ডিলিট আচরণ (`ON DELETE ...`) দিলে চাইল্ড রেকর্ড থাকা অবস্থায় প্যারেন্ট রো ডিলিট করা যাবে না?',
          questionEn: 'Which foreign key rule blocks deleting a parent row while dependent child rows still exist?',
          explanationBn: '`ON DELETE RESTRICT` চাইল্ড রো থাকা অবস্থায় প্যারেন্ট ডিলিট আটকে দেয়, ফলে আর্থিক বা অর্ডার রেকর্ড অক্ষত থাকে।',
          explanationEn: '`ON DELETE RESTRICT` rejects deleting any parent still referenced by child rows.',
          options: [
            { textBn: '`ON DELETE RESTRICT`', textEn: '`ON DELETE RESTRICT`', isCorrect: true },
            { textBn: '`ON DELETE CASCADE`', textEn: '`ON DELETE CASCADE`', isCorrect: false },
            { textBn: '`ON DELETE TRUNCATE`', textEn: '`ON DELETE TRUNCATE`', isCorrect: false },
            { textBn: '`ON DELETE COPY`', textEn: '`ON DELETE COPY`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`categories` ও `products` নামে দুটি টেবিল বানাও যেখানে `products.category_id` হবে `categories(id)`-এর Foreign Key (`ON DELETE RESTRICT`)।',
      briefEn:
        'Define `categories` and `products` tables where `products.category_id` references `categories(id)` with `ON DELETE RESTRICT`.',
      tasksBn: [
        '`categories` টেবিলে `id SERIAL PRIMARY KEY` এবং `name TEXT NOT NULL` রাখো।',
        '`products` টেবিলে `category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT` রাখো।',
      ],
      tasksEn: [
        'Create `categories` with `id SERIAL PRIMARY KEY` and `name TEXT NOT NULL`.',
        'Create `products` with `category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT`.',
      ],
      starterCode: `-- TODO: categories & products tables with FK`,
      solutionCode: `CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  title TEXT NOT NULL
);`,
      hintBn: 'কলামের পাশে সরাসরি `REFERENCES table(col) ON DELETE RESTRICT` লেখা যায়।',
      hintEn: 'Inline foreign keys use `REFERENCES categories(id) ON DELETE RESTRICT`.',
    },
  },
  'inner-join': {
    shortTitleBn: 'INNER JOIN',
    shortTitleEn: 'INNER JOIN',
    exercise: {
      promptBn:
        '`enrollments e` এবং `courses c` টেবিলকে `e.course_id = c.id` দিয়ে `INNER JOIN` করলে কীভাবে প্রতিটি এনরোলমেন্টের কোর্সের নাম ও দাম আসে দেখো।',
      promptEn:
        'Join `enrollments` and `courses` on `course_id` to show course titles and prices cleanly.',
      sqlExample: `SELECT
  e.id AS enrollment_id,
  e.student_name,
  c.title,
  c.price
FROM enrollments e
INNER JOIN courses c ON e.course_id = c.id;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run INNER JOIN</button>
<pre id="out">Click to join enrollments & courses</pre>
<script>
  const courses = [{ id: 1, title: 'SQL Mastery', price: 990 }, { id: 2, title: 'React 19', price: 1200 }];
  const enrolls = [{ id: 50, student: 'Rafi', cid: 1 }, { id: 51, student: 'Nadia', cid: 2 }];
  function run() {
    document.getElementById('out').textContent = enrolls
      .map(e => {
        const c = courses.find(x => x.id === e.cid);
        return '#' + e.id + ' | ' + e.student + ' → ' + c.title + ' (' + c.price + ')';
      })
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  e.id AS enrollment_id,
  e.student_name,
  c.title,
  c.price
FROM enrollments e
INNER JOIN courses c ON e.course_id = c.id;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'দুটি টেবিলের কলামগুলোর মিলের শর্ত (যেমন `o.user_id = u.id`) সাধারণত কোন কীওয়ার্ডের পরে লেখা হয়?',
          questionEn: 'Which keyword introduces the matching condition between two joined tables?',
          explanationBn: '`JOIN table_b b ON a.b_id = b.id` — এখানে `ON` কীওয়ার্ডটি সংযোগের শর্ত নির্ধারণ করে।',
          explanationEn: 'The `ON` clause specifies how rows from the two tables match each other.',
          options: [
            { textBn: '`ON`', textEn: '`ON`', isCorrect: true },
            { textBn: '`HAVING`', textEn: '`HAVING`', isCorrect: false },
            { textBn: '`ORDER`', textEn: '`ORDER`', isCorrect: false },
            { textBn: '`INTO`', textEn: '`INTO`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`articles a` এবং `authors u` টেবিলকে `a.author_id = u.id` দিয়ে `INNER JOIN` করে `published = true` এমন আর্টিকেলের `title` ও লেখকের `name` বের করো।',
      briefEn:
        'Inner join `articles a` with `authors u` to list `a.title` and `u.name` for published articles.',
      tasksBn: [
        '`FROM articles a INNER JOIN authors u ON a.author_id = u.id` লেখো।',
        '`WHERE a.published = true` দিয়ে শুধু প্রকাশিত পোস্ট আনো।',
      ],
      tasksEn: [
        'Join `articles a` and `authors u` on `a.author_id = u.id`.',
        'Filter with `WHERE a.published = true`.',
      ],
      starterCode: `-- TODO: published article titles + author names`,
      solutionCode: `SELECT
  a.title,
  u.name AS author_name
FROM articles a
INNER JOIN authors u
  ON a.author_id = u.id
WHERE a.published = true;`,
      hintBn: 'টেবিল অ্যালিয়াস `a.` এবং `u.` ব্যবহার করে কলামের নাম স্পষ্ট করো।',
      hintEn: 'Prefix columns with `a.` and `u.` before adding `WHERE a.published = true;`.',
    },
  },
  'left-right-full-join': {
    shortTitleBn: 'LEFT/RIGHT/FULL JOIN',
    shortTitleEn: 'LEFT/RIGHT/FULL JOIN',
    exercise: {
      promptBn:
        '`LEFT JOIN` ব্যবহার করে কীভাবে এখনো কোনো পোস্ট করেনি এমন লেখকদেরও (`0 posts`) লিস্টে রাখা যায় তা পরীক্ষা করো।',
      promptEn:
        'Use `LEFT JOIN` + `COUNT(p.id)` to keep authors with zero posts in the result.',
      sqlExample: `SELECT
  u.name,
  COUNT(p.id) AS post_count
FROM authors u
LEFT JOIN posts p ON p.author_id = u.id
GROUP BY u.id, u.name;`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #6366f1; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5b4fc; }
</style>
<button onclick="run()">Run LEFT JOIN + COUNT(p.id)</button>
<pre id="out">Click to include authors with 0 posts</pre>
<script>
  const authors = [{ id: 1, name: 'Rafi' }, { id: 2, name: 'Nadia' }];
  const posts = [{ id: 10, aid: 1 }, { id: 11, aid: 1 }];
  function run() {
    document.getElementById('out').textContent = authors
      .map(a => a.name + ' → post_count = ' + posts.filter(p => p.aid === a.id).length)
      .join('\\n');
  }
</script>`,
      solutionCode: `SELECT
  u.name,
  COUNT(p.id) AS post_count
FROM authors u
LEFT JOIN posts p ON p.author_id = u.id
GROUP BY u.id, u.name;`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`LEFT JOIN` করার পর `COUNT(*)`-এর বদলে `COUNT(p.id)` ব্যবহার করা হয় কেন?',
          questionEn: 'Why use `COUNT(p.id)` instead of `COUNT(*)` when counting joined child rows after a `LEFT JOIN`?',
          explanationBn: 'চাইল্ড রো না থাকলে `LEFT JOIN` প্যারেন্ট সারিকে রেখে `p.id`-তে `NULL` বসায় — তাই `COUNT(*)` ভুল করে `1` দেখাতো, কিন্তু `COUNT(p.id)` সঠিকভাবে `0` দেখায়!',
          explanationEn: '`COUNT(*)` would count the NULL-padded row as `1`, whereas `COUNT(p.id)` skips `NULL` and returns `0`.',
          options: [
            { textBn: '`COUNT(*)` খালি সারিও `1` হিসেবে গুনতো, কিন্তু `COUNT(p.id)` সঠিকভাবে `0` দেয়', textEn: '`COUNT(p.id)` skips NULLs so unmatched rows count as `0`, not `1`', isCorrect: true },
            { textBn: '`LEFT JOIN`-এ `COUNT(*)` সিনট্যাক্স এরর দেয়', textEn: '`COUNT(*)` is illegal with `LEFT JOIN`', isCorrect: false },
            { textBn: '`COUNT(p.id)` সব সময় দ্বিগুণ সংখ্যা দেয়', textEn: '`COUNT(p.id)` doubles matched counts', isCorrect: false },
            { textBn: 'দুটো একদমই একই কাজ করে', textEn: 'They always produce identical numbers', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`customers c` এবং `orders o` এর মধ্যে `LEFT JOIN` চালিয়ে এমন সব ক্রেতাকে খুঁজে বের করো যারা এখনো কোনো অর্ডার দেয়নি (`WHERE o.id IS NULL`)।',
      briefEn:
        'Use a `LEFT JOIN` between `customers c` and `orders o` to find customers who have zero orders.',
      tasksBn: [
        '`FROM customers c LEFT JOIN orders o ON o.customer_id = c.id` লেখো।',
        '`WHERE o.id IS NULL` দিয়ে অর্ডারবিহীন ক্রেতা বাছাই করো।',
      ],
      tasksEn: [
        'Left join `customers c` to `orders o` on `o.customer_id = c.id`.',
        'Filter unmatched rows with `WHERE o.id IS NULL`.',
      ],
      starterCode: `-- TODO: customers with zero orders`,
      solutionCode: `SELECT
  c.id,
  c.full_name,
  c.email
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
WHERE o.id IS NULL;`,
      hintBn: '`WHERE o.id IS NULL` অবশ্যই `WHERE`-এ দেবে (`ON`-এ নয়)।',
      hintEn: 'Place `WHERE o.id IS NULL` in `WHERE`, after the `LEFT JOIN`.',
    },
  },
}
