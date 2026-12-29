import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

/**
 * Idempotent bilingual (Bangla + English) starter content seed for DevSchool.
 * Safe to run multiple times — uses slug/title checks so it never duplicates data.
 *
 * Run with:
 *   npm run seed:starter
 */
async function ensureTutorial(data: {
  slug: string
  titleBn: string
  titleEn: string
  descriptionBn: string
  descriptionEn: string
  icon: string
  difficulty: string
  duration: number
}) {
  return prisma.tutorial.upsert({
    where: { slug: data.slug },
    update: {
      titleBn: data.titleBn,
      titleEn: data.titleEn,
      descriptionBn: data.descriptionBn,
      descriptionEn: data.descriptionEn,
      icon: data.icon,
      difficulty: data.difficulty,
      duration: data.duration,
      isPublished: true,
      isActive: true,
    },
    create: {
      ...data,
      isPublished: true,
      isActive: true,
      rating: 4.9,
    },
  })
}

async function ensureChapter(data: {
  tutorialId: string
  slug: string
  titleBn: string
  titleEn: string
  sortOrder: number
  contentBn: string
  contentEn: string
  codeExampleBn?: string
  codeExampleEn?: string
}) {
  return prisma.chapter.upsert({
    where: {
      tutorialId_slug: { tutorialId: data.tutorialId, slug: data.slug },
    },
    update: {
      titleBn: data.titleBn,
      titleEn: data.titleEn,
      sortOrder: data.sortOrder,
      contentBn: data.contentBn,
      contentEn: data.contentEn,
      codeExampleBn: data.codeExampleBn ?? null,
      codeExampleEn: data.codeExampleEn ?? null,
    },
    create: data,
  })
}

async function ensureReference(data: {
  tutorialId: string
  slug: string
  titleBn: string
  titleEn: string
  descriptionBn: string
  descriptionEn: string
  syntaxBn: string
  syntaxEn: string
  exampleBn: string
  exampleEn: string
  tags: string[]
  language: string
}) {
  return prisma.reference.upsert({
    where: { slug: data.slug },
    update: data,
    create: data,
  })
}

async function ensureQuiz(data: {
  tutorialId: string
  chapterId: string
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: Array<{ textBn: string; textEn: string; isCorrect: boolean }>
}) {
  const existing = await prisma.quizQuestion.findFirst({
    where: {
      tutorialId: data.tutorialId,
      chapterId: data.chapterId,
      orderIndex: data.orderIndex,
    },
  })
  if (existing) return existing

  return prisma.quizQuestion.create({
    data: {
      tutorialId: data.tutorialId,
      chapterId: data.chapterId,
      orderIndex: data.orderIndex,
      questionBn: data.questionBn,
      questionEn: data.questionEn,
      explanationBn: data.explanationBn,
      explanationEn: data.explanationEn,
      options: {
        create: data.options.map((opt, idx) => ({
          ...opt,
          optionOrder: idx + 1,
        })),
      },
    },
  })
}

async function ensureChallenge(data: {
  tutorialId: string
  titleBn: string
  titleEn: string
  descriptionBn: string
  descriptionEn: string
  starterCodeBn: string
  starterCodeEn: string
  solutionBn: string
  solutionEn: string
  language: string
  difficulty: string
  points: number
  testCases: Array<{ input: string; expectedOutput: string; isHidden: boolean }>
}) {
  const existing = await prisma.codeChallenge.findFirst({
    where: { tutorialId: data.tutorialId, titleEn: data.titleEn },
  })
  if (existing) return existing

  return prisma.codeChallenge.create({
    data: {
      tutorialId: data.tutorialId,
      titleBn: data.titleBn,
      titleEn: data.titleEn,
      descriptionBn: data.descriptionBn,
      descriptionEn: data.descriptionEn,
      starterCodeBn: data.starterCodeBn,
      starterCodeEn: data.starterCodeEn,
      solutionBn: data.solutionBn,
      solutionEn: data.solutionEn,
      language: data.language,
      difficulty: data.difficulty,
      points: data.points,
      testCases: {
        create: data.testCases.map((tc, idx) => ({
          ...tc,
          testCaseOrder: idx + 1,
        })),
      },
    },
  })
}

async function main() {
  console.log('Seeding bilingual DevSchool starter content...')

  // ── 1. HTML ──────────────────────────────────────────────────
  const html = await ensureTutorial({
    slug: 'html-starter',
    titleBn: 'HTML সম্পূর্ণ শুরু',
    titleEn: 'HTML Fundamentals',
    descriptionBn: 'ওয়েব পেজের কাঠামো তৈরি করতে শূন্য থেকে HTML শিখুন — ট্যাগ, লিংক, ইমেজ ও ফর্মসহ।',
    descriptionEn: 'Learn HTML from scratch to structure web pages — tags, headings, links, images, and semantic elements.',
    icon: '🌐',
    difficulty: 'beginner',
    duration: 90,
  })

  const htmlIntro = await ensureChapter({
    tutorialId: html.id,
    slug: 'introduction',
    titleBn: 'HTML পরিচিতি',
    titleEn: 'Introduction to HTML',
    sortOrder: 1,
    contentBn: `# HTML পরিচিতি

**HTML** (HyperText Markup Language) হলো প্রতিটি ওয়েব পেজের মূল কাঠামো। ব্রাউজার HTML ট্যাগ পড়ে বুঝতে পারে কোনটি শিরোনাম, কোনটি অনুচ্ছেদ এবং কোনটি বাটন।

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>আমার প্রথম পেজ</title>
  </head>
  <body>
    <h1>স্বাগতম DevSchool-এ!</h1>
    <p>এটি আমার প্রথম HTML ওয়েব পেজ।</p>
  </body>
</html>
\`\`\`

[[quiz]]`,
    contentEn: `# Introduction to HTML

**HTML** (HyperText Markup Language) is the backbone of every web page. Browsers read HTML tags to know what is a heading, paragraph, link, or button.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Welcome to DevSchool!</h1>
    <p>This is my first HTML web page.</p>
  </body>
</html>
\`\`\`

[[quiz]]`,
  })

  await ensureChapter({
    tutorialId: html.id,
    slug: 'links-and-images',
    titleBn: 'লিংক ও ছবি',
    titleEn: 'Links and Images',
    sortOrder: 2,
    contentBn: `# লিংক ও ছবি

ওয়েব পেজে এক পেজ থেকে অন্য পেজে যেতে \`<a>\` এবং ছবি দেখাতে \`<img>\` ট্যাগ ব্যবহার করা হয়।

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener">ভিজিট করুন</a>
<br />
<img src="https://placehold.co/320x120/22C55E/050806?text=DevSchool" alt="DevSchool ব্যানার" />
\`\`\``,
    contentEn: `# Links and Images

Use the \`<a>\` tag to link to other pages and the \`<img>\` tag to display images.

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener">Visit Example</a>
<br />
<img src="https://placehold.co/320x120/22C55E/050806?text=DevSchool" alt="DevSchool Banner" />
\`\`\``,
  })

  await ensureQuiz({
    tutorialId: html.id,
    chapterId: htmlIntro.id,
    orderIndex: 1,
    questionBn: 'HTML-এ সবচেয়ে বড় শিরোনাম (heading) দেখাতে কোন ট্যাগ ব্যবহার করা হয়?',
    questionEn: 'Which tag defines the largest heading in HTML?',
    explanationBn: '<h1> সবচেয়ে বড় এবং <h6> সবচেয়ে ছোট heading ট্যাগ।',
    explanationEn: '<h1> is the largest heading tag, while <h6> is the smallest.',
    options: [
      { textBn: '<h1>', textEn: '<h1>', isCorrect: true },
      { textBn: '<h6>', textEn: '<h6>', isCorrect: false },
      { textBn: '<head>', textEn: '<head>', isCorrect: false },
      { textBn: '<title>', textEn: '<title>', isCorrect: false },
    ],
  })

  await ensureReference({
    tutorialId: html.id,
    slug: 'html-anchor-tag',
    titleBn: 'HTML <a> ট্যাগ',
    titleEn: 'HTML <a> Tag',
    descriptionBn: 'একটি পেজ থেকে অন্য পেজ বা ওয়েবসাইটে হাইপারলিংক তৈরি করতে ব্যবহৃত হয়।',
    descriptionEn: 'Creates a hyperlink to another page, section, email address, or website.',
    syntaxBn: '<a href="URL">লিংকের লেখা</a>',
    syntaxEn: '<a href="URL">Link text</a>',
    exampleBn: '<a href="/bn/tutorials">টিউটোরিয়াল দেখুন</a>',
    exampleEn: '<a href="/en/tutorials">Browse Tutorials</a>',
    tags: ['html', 'link', 'anchor'],
    language: 'html',
  })

  // ── 2. CSS ───────────────────────────────────────────────────
  const css = await ensureTutorial({
    slug: 'css-starter',
    titleBn: 'CSS ডিজাইন বেসিক',
    titleEn: 'CSS Styling Basics',
    descriptionBn: 'রঙ, ফন্ট, spacing ও Flexbox দিয়ে ওয়েব পেজ সুন্দর করে সাজানো শিখুন।',
    descriptionEn: 'Style modern web pages with colors, typography, spacing, and Flexbox layouts.',
    icon: '🎨',
    difficulty: 'beginner',
    duration: 90,
  })

  const cssIntro = await ensureChapter({
    tutorialId: css.id,
    slug: 'selectors-and-colors',
    titleBn: 'সিলেক্টর ও রঙ',
    titleEn: 'Selectors and Colors',
    sortOrder: 1,
    contentBn: `# সিলেক্টর ও রঙ

CSS দিয়ে আমরা HTML এলিমেন্টের রঙ, ফন্ট ও লেআউট নিয়ন্ত্রণ করি।

\`\`\`css
body {
  background: #050806;
  color: #f8fafc;
  font-family: sans-serif;
}

.box {
  background: #22C55E;
  color: #050806;
  padding: 16px;
  border-radius: 12px;
  font-weight: bold;
}
\`\`\`

[[quiz]]`,
    contentEn: `# Selectors and Colors

CSS controls the colors, typography, spacing, and layout of HTML elements.

\`\`\`css
body {
  background: #050806;
  color: #f8fafc;
  font-family: sans-serif;
}

.box {
  background: #22C55E;
  color: #050806;
  padding: 16px;
  border-radius: 12px;
  font-weight: bold;
}
\`\`\`

[[quiz]]`,
  })

  await ensureQuiz({
    tutorialId: css.id,
    chapterId: cssIntro.id,
    orderIndex: 1,
    questionBn: 'কোন CSS প্রপার্টি দিয়ে টেক্সটের রঙ পরিবর্তন করা হয়?',
    questionEn: 'Which CSS property changes the text color?',
    explanationBn: 'color প্রপার্টি লেখার রঙ এবং background-color ব্যাকগ্রাউন্ডের রঙ বদলায়।',
    explanationEn: 'The color property sets text color, while background-color sets the background.',
    options: [
      { textBn: 'color', textEn: 'color', isCorrect: true },
      { textBn: 'font-color', textEn: 'font-color', isCorrect: false },
      { textBn: 'text-style', textEn: 'text-style', isCorrect: false },
      { textBn: 'background-color', textEn: 'background-color', isCorrect: false },
    ],
  })

  await ensureReference({
    tutorialId: css.id,
    slug: 'css-flexbox-display',
    titleBn: 'CSS Flexbox (display: flex)',
    titleEn: 'CSS Flexbox (display: flex)',
    descriptionBn: 'একটি সারি বা কলামে এলিমেন্টগুলো সহজে সাজাতে Flexbox ব্যবহার করা হয়।',
    descriptionEn: 'Arranges items flexibly in a row or column with clean alignment and spacing.',
    syntaxBn: 'display: flex;\njustify-content: center;\nalign-items: center;',
    syntaxEn: 'display: flex;\njustify-content: center;\nalign-items: center;',
    exampleBn: '.container {\n  display: flex;\n  gap: 12px;\n}',
    exampleEn: '.container {\n  display: flex;\n  gap: 12px;\n}',
    tags: ['css', 'layout', 'flexbox'],
    language: 'css',
  })

  // ── 3. JavaScript ────────────────────────────────────────────
  const js = await ensureTutorial({
    slug: 'javascript-starter',
    titleBn: 'JavaScript শুরু থেকে',
    titleEn: 'JavaScript Basics',
    descriptionBn: 'ভেরিয়েবল, ফাংশন, অ্যারে ও লজিক শিখে ওয়েব পেজকে ইন্টারঅ্যাক্টিভ করুন।',
    descriptionEn: 'Master variables, functions, arrays, and core logic to make web pages interactive.',
    icon: '🟨',
    difficulty: 'beginner',
    duration: 120,
  })

  const jsVars = await ensureChapter({
    tutorialId: js.id,
    slug: 'variables-and-functions',
    titleBn: 'ভেরিয়েবল ও ফাংশন',
    titleEn: 'Variables and Functions',
    sortOrder: 1,
    contentBn: `# ভেরিয়েবল ও ফাংশন

আধুনিক JavaScript-এ \`const\` (অপরিবর্তনীয়) ও \`let\` (পরিবর্তনযোগ্য) দিয়ে ভেরিয়েবল তৈরি করা হয়।

\`\`\`js
const name = "DevSchool";
let score = 10;
score += 5;

function greet(user) {
  return "হ্যালো, " + user + "!";
}

console.log(greet(name));
console.log("স্কোর:", score);
\`\`\`

[[quiz]]`,
    contentEn: `# Variables and Functions

In modern JavaScript, declare variables with \`const\` (constant reference) or \`let\` (reassignable).

\`\`\`js
const name = "DevSchool";
let score = 10;
score += 5;

function greet(user) {
  return "Hello, " + user + "!";
}

console.log(greet(name));
console.log("Score:", score);
\`\`\`

[[quiz]]`,
  })

  await ensureQuiz({
    tutorialId: js.id,
    chapterId: jsVars.id,
    orderIndex: 1,
    questionBn: 'যার মান পরে পরিবর্তন হবে না এমন ভেরিয়েবলের জন্য কোন কীওয়ার্ড সবচেয়ে ভালো?',
    questionEn: 'Which keyword is best for a variable that should not be reassigned?',
    explanationBn: 'const দিয়ে ডিক্লেয়ার করা ভেরিয়েবল পুনরায় assign করা যায় না।',
    explanationEn: 'Variables declared with const cannot be reassigned.',
    options: [
      { textBn: 'const', textEn: 'const', isCorrect: true },
      { textBn: 'let', textEn: 'let', isCorrect: false },
      { textBn: 'var', textEn: 'var', isCorrect: false },
      { textBn: 'static', textEn: 'static', isCorrect: false },
    ],
  })

  await ensureReference({
    tutorialId: js.id,
    slug: 'js-array-map',
    titleBn: 'Array.prototype.map()',
    titleEn: 'Array.prototype.map()',
    descriptionBn: 'একটি অ্যারের প্রতিটি আইটেমের ওপর ফাংশন চালিয়ে নতুন অ্যারে তৈরি করে।',
    descriptionEn: 'Creates a new array populated with the results of calling a function on every element.',
    syntaxBn: 'const result = array.map((item) => newValue)',
    syntaxEn: 'const result = array.map((item) => newValue)',
    exampleBn: 'const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2); // [2, 4, 6]',
    exampleEn: 'const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2); // [2, 4, 6]',
    tags: ['javascript', 'array', 'map'],
    language: 'javascript',
  })

  await ensureChallenge({
    tutorialId: js.id,
    titleBn: 'দুটি সংখ্যার যোগফল',
    titleEn: 'Sum of Two Numbers',
    descriptionBn: '`a` এবং `b` দুটি সংখ্যা ইনপুট নিয়ে তাদের যোগফল return করুন।',
    descriptionEn: 'Write a function that takes two numbers `a` and `b` and returns their sum.',
    starterCodeBn: 'function solve(input) {\n  const { a, b } = JSON.parse(input);\n  // এখানে আপনার কোড লিখুন\n  return 0;\n}',
    starterCodeEn: 'function solve(input) {\n  const { a, b } = JSON.parse(input);\n  // Write your code here\n  return 0;\n}',
    solutionBn: 'function solve(input) {\n  const { a, b } = JSON.parse(input);\n  return a + b;\n}',
    solutionEn: 'function solve(input) {\n  const { a, b } = JSON.parse(input);\n  return a + b;\n}',
    language: 'js',
    difficulty: 'Easy',
    points: 10,
    testCases: [
      { input: '{"a":2,"b":3}', expectedOutput: '5', isHidden: false },
      { input: '{"a":10,"b":25}', expectedOutput: '35', isHidden: false },
      { input: '{"a":-4,"b":4}', expectedOutput: '0', isHidden: true },
    ],
  })

  // ── 4. Python ────────────────────────────────────────────────
  const python = await ensureTutorial({
    slug: 'python-starter',
    titleBn: 'Python প্রোগ্রামিং শুরু',
    titleEn: 'Python Fundamentals',
    descriptionBn: 'সহজ ও পরিষ্কার সিনট্যাক্সে Python শিখুন — print, ভেরিয়েবল, লিস্ট ও লুপ।',
    descriptionEn: 'Learn Python with clean syntax — printing, variables, lists, and loops.',
    icon: '🐍',
    difficulty: 'beginner',
    duration: 100,
  })

  await ensureChapter({
    tutorialId: python.id,
    slug: 'hello-python',
    titleBn: 'প্রথম Python প্রোগ্রাম',
    titleEn: 'Your First Python Program',
    sortOrder: 1,
    contentBn: `# প্রথম Python প্রোগ্রাম

Python পড়তে ও লিখতে খুব সহজ। \`print()\` ফাংশন দিয়ে স্ক্রিনে আউটপুট দেখানো হয়।

\`\`\`python
name = "DevSchool"
languages = ["HTML", "CSS", "JavaScript", "Python"]

print("স্বাগতম", name)
for lang in languages:
    print("-", lang)
\`\`\``,
    contentEn: `# Your First Python Program

Python is clean and beginner-friendly. Use \`print()\` to display output.

\`\`\`python
name = "DevSchool"
languages = ["HTML", "CSS", "JavaScript", "Python"]

print("Welcome to", name)
for lang in languages:
    print("-", lang)
\`\`\``,
  })

  await ensureReference({
    tutorialId: python.id,
    slug: 'python-print-function',
    titleBn: 'Python print() ফাংশন',
    titleEn: 'Python print() Function',
    descriptionBn: 'কনসোলে টেক্সট, সংখ্যা বা ভেরিয়েবলের মান প্রিন্ট করতে ব্যবহৃত হয়।',
    descriptionEn: 'Outputs text, numbers, or variable values to the standard output console.',
    syntaxBn: 'print(*objects, sep=" ", end="\\n")',
    syntaxEn: 'print(*objects, sep=" ", end="\\n")',
    exampleBn: 'print("Hello", "DevSchool", sep=" - ")',
    exampleEn: 'print("Hello", "DevSchool", sep=" - ")',
    tags: ['python', 'output', 'print'],
    language: 'python',
  })

  await ensureChallenge({
    tutorialId: python.id,
    titleBn: 'ইনপুট দ্বিগুণ করুন (Python)',
    titleEn: 'Double the Number (Python)',
    descriptionBn: 'একটি পূর্ণসংখ্যা `n` স্ট্যান্ডার্ড ইনপুট থেকে পড়ে সেটির দ্বিগুণ (`n * 2`) প্রিন্ট করুন।',
    descriptionEn: 'Read an integer `n` from standard input and print twice its value (`n * 2`).',
    starterCodeBn: 'n = int(input().strip())\n# এখানে আপনার কোড লিখুন\n',
    starterCodeEn: 'n = int(input().strip())\n# Write your code here\n',
    solutionBn: 'n = int(input().strip())\nprint(n * 2)\n',
    solutionEn: 'n = int(input().strip())\nprint(n * 2)\n',
    language: 'python',
    difficulty: 'Easy',
    points: 15,
    testCases: [
      { input: '4', expectedOutput: '8', isHidden: false },
      { input: '15', expectedOutput: '30', isHidden: false },
      { input: '-7', expectedOutput: '-14', isHidden: true },
    ],
  })

  console.log('Done! Counts:')
  console.log('  Tutorials:', await prisma.tutorial.count({ where: { isPublished: true } }))
  console.log('  Chapters:', await prisma.chapter.count())
  console.log('  References:', await prisma.reference.count())
  console.log('  Quizzes:', await prisma.quizQuestion.count())
  console.log('  Challenges:', await prisma.codeChallenge.count())
}

main()
  .catch((err) => {
    console.error('Seed failed:', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
