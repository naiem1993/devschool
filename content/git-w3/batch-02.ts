import type { GitChapterDef } from './types'

export const GIT_BATCH_02: GitChapterDef[] = [
  // 06. Branches (git branch, git switch / checkout)
  {
    slug: 'branching-basics',
    groupKey: 'git-collab',
    sortOrder: 6,
    titleBn: 'ব্রাঞ্চিং (\`git branch\`, \`git switch\`)',
    titleEn: 'Branches (git branch, git switch & checkout)',
    shortTitleBn: 'ব্রাঞ্চিং বেসিকস',
    shortTitleEn: 'Branching Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `লাইভ ওয়েবসাইটের মূল কোড (\`main\` ব্রাঞ্চে) হাতে হাত রেখে নতুন ফিচার বানাতে গেলে একটুখানি ভুলেই পুরো সাইট ক্র্যাশ করতে পারে! এর সমাধান হলো **Git Branch**—এটি তোমার মূল কোডের একটি নিরাপদ সমান্তরাল কপি তৈরি করে, যেখানে নির্ভয়ে পরীক্ষা-নিরীক্ষা করা যায়।

## ব্রাঞ্চ তৈরি ও সুইচ করা (\`git switch\`)

আধুনিক Git-এ ব্রাঞ্চ পরিবর্তনের জন্য \`git checkout\`-এর চেয়ে পরিষ্কার **\`git switch\`** কমান্ড ব্যবহার করা হয়।

\`\`\`bash
# ১. সব লোকাল ব্রাঞ্চ দেখা (* মানে বর্তমান ব্রাঞ্চ)
git branch

# ২. নতুন ব্রাঞ্চ তৈরি করেই সাথে সাথে সেখানে যাওয়া
git switch -c feature/login

# ৩. আগের ব্রাঞ্চে ফিরে আসা
git switch main

# ৪. কাজ শেষ হলে নিরাপদে ব্রাঞ্চ ডিলিট করা
git branch -d feature/login
\`\`\`

| কমান্ড | কাজ | কবে ব্যবহার করবে |
| --- | --- | --- |
| \`git switch -c name\` | নতুন ব্রাঞ্চ বানিয়ে সুইচ করে | নতুন ফিচার বা বাগফিক্স শুরুর সময় |
| \`git switch main\` | \`main\` ব্রাঞ্চে ফিরে আসে | অন্য ব্রাঞ্চ চেক বা মার্জ করার আগে |
| \`git branch -d name\` | মার্জ হওয়া ব্রাঞ্চ মুছে দেয় | PR মার্জ হওয়ার পর পরিষ্কার রাখতে |

[[tip]]
প্রতিটি নতুন ফিচার বা বাগফিক্সের জন্য \`feature/auth\`, \`fix/navbar-gap\` ধরনের অর্থপূর্ণ ব্রাঞ্চ নাম ব্যবহার করো—এতে টিমের সবাই নাম দেখেই কাজের উদ্দেশ্য বুঝতে পারে।
[[/tip]]

[[warn]]
এক ব্রাঞ্চে ফাইল এডিট করে কমিট না দিয়েই অন্য ব্রাঞ্চে সুইচ করলে পরিবর্তনটি সঙ্গে চলে যেতে পারে অথবা Git সুইচ আটকে দিতে পারে! ব্রাঞ্চ বদলানোর আগে \`git status\` চেক করো।
[[/warn]]

## TryIt: ইন্টারঅ্যাক্টিভ ব্রাঞ্চ নেভিগেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  input { background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.sec { background: #334155; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<div class="row">
  <input id="bname" value="feature/dark-mode" />
  <button onclick="createBranch()">git switch -c</button>
  <button class="sec" onclick="switchMain()">git switch main</button>
</div>
<pre id="out"></pre>

<script>
  const branches = ['main'];
  let active = 'main';
  function render(note) {
    const list = branches.map(b => (b === active ? '* ' + b + ' (HEAD)' : '  ' + b)).join('\\n');
    document.getElementById('out').textContent = (note ? note + '\\n\\n' : '') + 'git branch:\\n' + list;
  }
  function createBranch() {
    const name = document.getElementById('bname').value.trim();
    if (!name) return;
    if (!branches.includes(name)) branches.push(name);
    active = name;
    render('Switched to a new branch "' + name + '"');
  }
  function switchMain() { active = 'main'; render('Switched to branch "main"'); }
  render('Current working branch:');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Building a brand-new checkout flow directly on \`main\` is like renovating a plane engine mid-flight—one broken import crashes the whole app for everyone. **Git branches** give you a lightweight, isolated workspace so \`main\` stays deployable while you build and test safely.

## Creating and Switching Branches (\`git switch\`)

Modern Git recommends \`git switch\` over the older, overloaded \`git checkout\` command because its intent is unambiguous.

\`\`\`bash
# List local branches (* marks your active HEAD)
git branch

# Create a new branch and switch to it immediately
git switch -c feature/login

# Return to main when done testing
git switch main

# Delete a merged branch safely (-d blocks deleting unmerged work)
git branch -d feature/login
\`\`\`

| Command | Action | Best Used For |
| --- | --- | --- |
| \`git switch -c name\` | Create & activate new branch | Starting any feature or bugfix |
| \`git switch main\` | Jump back to \`main\` | Preparing to merge or pull |
| \`git branch -d name\` | Safe-delete merged branch | Tidying local branches post-merge |

[[tip]]
Name branches by intent—like \`feat/cart-drawer\` or \`fix/safari-scroll\`—instead of \`test\` or \`my-branch\`, so teammates immediately understand your Pull Request.
[[/tip]]

[[warn]]
Switching branches with uncommitted edits can carry half-finished changes over or trigger a checkout error. Run \`git status\` before running \`git switch\`.
[[/warn]]

## Try It: Interactive Branch Switcher

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  input { background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.sec { background: #334155; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<div class="row">
  <input id="bname" value="feature/dark-mode" />
  <button onclick="createBranch()">git switch -c</button>
  <button class="sec" onclick="switchMain()">git switch main</button>
</div>
<pre id="out"></pre>

<script>
  const branches = ['main'];
  let active = 'main';
  function render(note) {
    const list = branches.map(b => (b === active ? '* ' + b + ' (HEAD)' : '  ' + b)).join('\\n');
    document.getElementById('out').textContent = (note ? note + '\\n\\n' : '') + 'git branch:\\n' + list;
  }
  function createBranch() {
    const name = document.getElementById('bname').value.trim();
    if (!name) return;
    if (!branches.includes(name)) branches.push(name);
    active = name;
    render('Switched to a new branch "' + name + '"');
  }
  function switchMain() { active = 'main'; render('Switched to branch "main"'); }
  render('Current working branch:');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একই কমান্ডে \`feature/search\` নামে নতুন ব্রাঞ্চ তৈরি করে সেখানে যাওয়ার আধুনিক কমান্ড কোনটি?',
        questionEn: 'Which modern Git command creates `feature/search` and switches to it in one step?',
        explanationBn: '`git switch -c feature/search` (বা পুরোনো `git checkout -b feature/search`) নতুন ব্রাঞ্চ বানিয়ে সাথে সাথে অ্যাক্টিভ করে।',
        explanationEn: '`git switch -c feature/search` creates the branch and moves `HEAD` onto it.',
        options: [
          { textBn: '`git switch -c feature/search`', textEn: '`git switch -c feature/search`', isCorrect: true },
          { textBn: '`git branch --move feature/search`', textEn: '`git branch --move feature/search`', isCorrect: false },
          { textBn: '`git add -b feature/search`', textEn: '`git add -b feature/search`', isCorrect: false },
          { textBn: '`git init feature/search`', textEn: '`git init feature/search`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'টিমের মূল `main` ব্রাঞ্চের বদলে ফিচার ব্রাঞ্চে কাজ করা নিরাপদ কেন?',
        questionEn: 'Why should new features be built on a dedicated branch rather than directly on `main`?',
        explanationBn: 'ফিচার ব্রাঞ্চে কাজ করলে অসমাপ্ত বা বাগযুক্ত কোড `main` ব্রাঞ্চকে নষ্ট করে না; সব টেস্ট পাস করলে তবেই তা মার্জ করা হয়।',
        explanationEn: 'Branches isolate work-in-progress changes so `main` stays stable and deployable until review passes.',
        options: [
          { textBn: 'মূল `main` ব্রাঞ্চ অক্ষত ও ডিপ্লয়যোগ্য থাকে, আর ফিচার আলাদাভাবে টেস্ট করা যায়', textEn: '`main` stays stable while incomplete code is tested in isolation', isCorrect: true },
          { textBn: 'ফিচার ব্রাঞ্চে কোনো `.gitignore` ফাইল লাগে না', textEn: 'Feature branches automatically ignore secret files', isCorrect: false },
          { textBn: 'শুধু ফিচার ব্রাঞ্চেই `git commit` কাজ করে', textEn: '`git commit` is disabled on `main` by default', isCorrect: false },
          { textBn: 'ফিচার ব্রাঞ্চ ফাইল সাইজ অর্ধেক করে দেয়', textEn: 'Branches compress source code by 50%', isCorrect: false },
        ],
      },
    ],
  },

  // 07. Merging & Resolving Merge Conflicts
  {
    slug: 'merging-conflicts',
    groupKey: 'git-collab',
    sortOrder: 7,
    titleBn: 'মার্জিং ও Merge Conflict সমাধান',
    titleEn: 'Merging & Resolving Merge Conflicts',
    shortTitleBn: 'মার্জ ও কনফ্লিক্ট সমাধান',
    shortTitleEn: 'Merging & Conflicts',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ফিচার ব্রাঞ্চে কাজ শেষ ও টেস্ট পাস হয়ে গেলে সেটি মূল \`main\` ব্রাঞ্চে একত্র করতে হয়—এটাই **\`git merge\`**। তবে দুজন ডেভেলপার যদি একই ফাইলের একই লাইন আলাদাভাবে বদলায়, তখন Git একা সিদ্ধান্ত নিতে পারে না এবং **Merge Conflict** দেখায়।

## ব্রাঞ্চ মার্জ করার দুই ধাপ

\`\`\`bash
# ১. যে ব্রাঞ্চে কোড আনতে চাও, আগে সেখানে সুইচ করো
git switch main

# ২. ফিচার ব্রাঞ্চটি main-এর সাথে মার্জ করো
git merge feature/login
\`\`\`

- **Fast-Forward Merge**: \`main\`-এ যদি এর মধ্যে কোনো নতুন কমিট না থাকে, Git শুধু পয়েন্টার সামনে এগিয়ে নেয়।
- **3-Way Merge**: দুদিকেই নতুন কমিট থাকলে Git দুটোকে মিলিয়ে একটি নতুন মার্জ কমিট তৈরি করে।

## Merge Conflict চেনা ও সমাধান করা

কনফ্লিক্ট হলে ফাইলের ভেতর Git তিনটি স্পষ্ট চিহ্ন যোগ করে দেয়:

\`\`\`bash
<<<<<<< HEAD (তোমার বর্তমান main ব্রাঞ্চের কোড)
const title = "DevSchool Home";
=======
const title = "DevSchool Pro Portal";
>>>>>>> feature/login (আগত ব্রাঞ্চের কোড)
\`\`\`

[[important]]
কনফ্লিক্ট মানেই বিপদ নয়! ফাইলটি খুলে যে অংশটি রাখতে চাও সেটি রাখো, **\`<<<<<<<\`, \`=======\`, \`>>>>>>>\`** লাইনগুলো মুছে ফেলো, তারপর \`git add <file>\` ও \`git commit\` চালালেই সমাধান শেষ!
[[/important]]

## TryIt: ইন্টারঅ্যাক্টিভ Merge Conflict সমাধানকারী

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  button.ok { background: #16a34a; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #fde68a; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="btns">
  <button class="alt" onclick="resolve('ours')">Accept Current (HEAD)</button>
  <button class="alt" onclick="resolve('theirs')">Accept Incoming (feature)</button>
  <button class="ok" onclick="resolve('both')">Keep Both</button>
</div>
<pre id="out"></pre>

<script>
  const conflict = '<<<<<<< HEAD\\nconst btnColor = "#22c55e";\\n=======\\nconst btnColor = "#ea580c";\\n>>>>>>> feature/theme';
  document.getElementById('out').textContent = conflict;
  function resolve(mode) {
    if (mode === 'ours') document.getElementById('out').textContent = 'const btnColor = "#22c55e";\\n// Resolved! Now run: git add app.ts && git commit';
    if (mode === 'theirs') document.getElementById('out').textContent = 'const btnColor = "#ea580c";\\n// Resolved! Now run: git add app.ts && git commit';
    if (mode === 'both') document.getElementById('out').textContent = 'const primaryColor = "#22c55e";\\nconst accentColor = "#ea580c";\\n// Both kept cleanly! Now run: git add app.ts && git commit';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Once your feature branch is tested and ready, you fold its commits back into \`main\` with **\`git merge\`**. When two branches edit the exact same lines differently, Git pauses and asks a human to pick the winner—this pause is called a **merge conflict**.

## Clean Merging in Two Commands

\`\`\`bash
# Step 1: Switch onto the target branch receiving changes
git switch main

# Step 2: Merge your feature branch into main
git merge feature/login
\`\`\`

- **Fast-Forward Merge**: If \`main\` has zero new commits since branching, Git simply slides the \`main\` pointer forward.
- **3-Way Merge**: When both branches diverged with separate commits, Git creates a merge commit combining both histories.

## Reading & Resolving Conflict Markers

When a conflict triggers, Git inserts visual markers straight inside the file so nothing is lost:

\`\`\`bash
<<<<<<< HEAD (current branch: main)
const title = "DevSchool Home";
=======
const title = "DevSchool Pro Portal";
>>>>>>> feature/login (incoming branch)
\`\`\`

[[important]]
Do not panic when you see \`<<<<<<<\`! Edit the file to keep the right code, delete all three marker lines (\`<<<<<<<\`, \`=======\`, \`>>>>>>>\`), then run \`git add <file>\` and \`git commit\` to finish the merge.
[[/important]]

## Try It: Merge Conflict Resolver Sandbox

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  button.ok { background: #16a34a; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #fde68a; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="btns">
  <button class="alt" onclick="resolve('ours')">Accept Current (HEAD)</button>
  <button class="alt" onclick="resolve('theirs')">Accept Incoming (feature)</button>
  <button class="ok" onclick="resolve('both')">Keep Both</button>
</div>
<pre id="out"></pre>

<script>
  const conflict = '<<<<<<< HEAD\\nconst btnColor = "#22c55e";\\n=======\\nconst btnColor = "#ea580c";\\n>>>>>>> feature/theme';
  document.getElementById('out').textContent = conflict;
  function resolve(mode) {
    if (mode === 'ours') document.getElementById('out').textContent = 'const btnColor = "#22c55e";\\n// Resolved! Now run: git add app.ts && git commit';
    if (mode === 'theirs') document.getElementById('out').textContent = 'const btnColor = "#ea580c";\\n// Resolved! Now run: git add app.ts && git commit';
    if (mode === 'both') document.getElementById('out').textContent = 'const primaryColor = "#22c55e";\\nconst accentColor = "#ea580c";\\n// Both kept cleanly! Now run: git add app.ts && git commit';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফিচার ব্রাঞ্চের কোড `main` ব্রাঞ্চে আনার জন্য সঠিক ক্রম কোনটি?',
        questionEn: 'What is the proper sequence to merge `feature/ui` into `main`?',
        explanationBn: 'যে ব্রাঞ্চে কোড একত্র করতে চাও আগে `git switch main` দিয়ে সেখানে যেতে হয়, তারপর `git merge feature/ui` চালাতে হয়।',
        explanationEn: 'Switch to the receiving branch (`main`) first, then run `git merge feature/ui`.',
        options: [
          { textBn: '`git switch main` তারপর `git merge feature/ui`', textEn: '`git switch main` then `git merge feature/ui`', isCorrect: true },
          { textBn: '`git merge main` তারপর `git switch feature/ui`', textEn: '`git merge main` then `git switch feature/ui`', isCorrect: false },
          { textBn: '`git init main` তারপর `git add feature/ui`', textEn: '`git init main` then `git add feature/ui`', isCorrect: false },
          { textBn: '`git log feature/ui` তারপর `git branch -d main`', textEn: '`git log feature/ui` then `git branch -d main`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Merge Conflict-এর ভেতর কোড ঠিক করার পর কনফ্লিক্ট মার্কারগুলো (`<<<<<<<`, `=======`, `>>>>>>>`) মুছে ফেলার পরের ধাপ কী?',
        questionEn: 'After picking the winning code and deleting `<<<<<<<`, `=======`, and `>>>>>>>` markers, what must you run next?',
        explanationBn: 'সমাধানকৃত ফাইলটি `git add` দিয়ে স্টেজ করে `git commit` চালালেই মার্জ প্রক্রিয়া সম্পন্ন হয়।',
        explanationEn: 'Stage the resolved file with `git add` and run `git commit` to finalize the merge.',
        options: [
          { textBn: '`git add <file>` ও `git commit` চালিয়ে মার্জ শেষ করা', textEn: 'Stage with `git add <file>` and run `git commit`', isCorrect: true },
          { textBn: '`.git` ফোল্ডার রিসেট করা', textEn: 'Delete and re-init `.git`', isCorrect: false },
          { textBn: 'সরাসরি কম্পিউটার রিস্টার্ট করা', textEn: 'Leave markers in and push immediately', isCorrect: false },
          { textBn: '`git branch -d main` চালানো', textEn: 'Run `git branch -d main`', isCorrect: false },
        ],
      },
    ],
  },

  // 08. GitHub Remotes (origin), push, pull & fetch
  {
    slug: 'remotes-github',
    groupKey: 'git-collab',
    sortOrder: 8,
    titleBn: 'GitHub রিমোট (\`origin\`), \`push\`, \`pull\` ও \`fetch\`',
    titleEn: 'GitHub Remotes (origin), push, pull & fetch',
    shortTitleBn: 'Remotes, Push ও Pull',
    shortTitleEn: 'Remotes, Push & Pull',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `এখনো পর্যন্ত সব কমিট শুধু তোমার নিজের কম্পিউটারে ছিল। কিন্তু কম্পিউটার নষ্ট হলে বা টিমমেটের সাথে কোড শেয়ার করতে চাইলে রিপোজিটরিটিকে **GitHub**-এর সাথে যুক্ত করতে হয়—এই রিমোট লিংকের প্রচলিত নাম হলো **\`origin\`**।

## রিমোট যুক্ত করা ও কোড পাঠানো (\`push\`)

\`\`\`bash
# ১. লোকাল রিপোজিটরিতে GitHub-এর রিমোট ঠিকানা যোগ করা
git remote add origin https://github.com/username/portfolio.git

# ২. যুক্ত হওয়া রিমোটের তালিকা যাচাই করা
git remote -v

# ৩. প্রথমবার main ব্রাঞ্চ পুশ ও upstream (-u) সেট করা
git push -u origin main

# এর পরের প্রতিবার শুধু নিচের শর্টকাট লিখলেই হবে
git push
\`\`\`

## \`git fetch\` বনাম \`git pull\` — কোনটা কখন?

- **\`git fetch origin\`**: GitHub থেকে নতুন কমিটগুলোর খবর লোকালি ডাউনলোড করে আনে, কিন্তু তোমার বর্তমান ফাইলে কিছু বদলায় না (নিরাপদভাবে আগে দেখে নেওয়া যায়)।
- **\`git pull origin main\`**: এটি একসাথে দুটো কাজ করে—\`git fetch\` + \`git merge\`—অর্থাৎ ডাউনলোড করে সরাসরি তোমার বর্তমান ব্রাঞ্চে মিলিয়ে দেয়!

[[warn]]
কাজ শুরু করার আগেই \`git pull\` দিয়ে টিমের লেটেস্ট কোড নামিয়ে নাও। অন্যের পুশ করা কমিট নিজের কম্পিউটারে না টেনেই \`git push\` দিতে গেলে Git "rejected (non-fast-forward)" এরর দেখাবে!
[[/warn]]

## TryIt: Local বনাম GitHub (\`origin\`) সিঙ্ক সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<div class="btns">
  <button class="alt" onclick="localCommit()">+ Local Commit</button>
  <button class="alt" onclick="teammateCommit()">+ Teammate Push (GitHub)</button>
  <button onclick="doPull()">git pull origin main</button>
  <button onclick="doPush()">git push</button>
</div>
<pre id="out"></pre>

<script>
  let local = ['c1: init'], remote = ['c1: init'], log = 'Synced.';
  function render() {
    document.getElementById('out').textContent =
      'Status: ' + log +
      '\\nLocal main : ' + local.join(' -> ') +
      '\\nOrigin main: ' + remote.join(' -> ');
  }
  function localCommit() { local.push('c' + (local.length + 1) + ': my-feat'); log = 'Ahead of origin (ready to push)'; render(); }
  function teammateCommit() { remote.push('r' + (remote.length + 1) + ': team-fix'); log = 'Behind origin! Run git pull before pushing.'; render(); }
  function doPull() {
    remote.forEach(c => { if (!local.includes(c)) local.push(c); });
    log = 'Pulled latest commits from origin/main!';
    render();
  }
  function doPush() {
    const behind = remote.some(c => !local.includes(c));
    if (behind) { log = 'REJECTED! Remote has new commits. Run git pull first.'; render(); return; }
    local.forEach(c => { if (!remote.includes(c)) remote.push(c); });
    log = 'Pushed cleanly to origin/main!';
    render();
  }
  render();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Local commits stay strictly on your laptop until you connect a cloud repository. On GitHub, that remote link is conventionally named **\`origin\`**, allowing you to back up code and collaborate across machines via \`push\`, \`fetch\`, and \`pull\`.

## Linking a Remote & Pushing Code

\`\`\`bash
# Connect your local repo to an empty GitHub repository
git remote add origin https://github.com/username/portfolio.git

# Verify remote URLs
git remote -v

# Push main and link upstream tracking (-u) the first time
git push -u origin main

# Subsequent pushes simply need:
git push
\`\`\`

## \`git fetch\` vs \`git pull\`

- **\`git fetch origin\`**: Downloads remote metadata and new commits quietly without altering your working branch—great for inspecting teammate changes first.
- **\`git pull origin main\`**: Runs \`git fetch\` followed immediately by \`git merge\` into your active branch.

[[warn]]
If a teammate pushed new commits while you were coding, running \`git push\` fails with \`rejected (non-fast-forward)\`. Always run \`git pull\` first to sync remote changes, then push cleanly!
[[/warn]]

## Try It: Local vs GitHub (\`origin\`) Sync Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<div class="btns">
  <button class="alt" onclick="localCommit()">+ Local Commit</button>
  <button class="alt" onclick="teammateCommit()">+ Teammate Push (GitHub)</button>
  <button onclick="doPull()">git pull origin main</button>
  <button onclick="doPush()">git push</button>
</div>
<pre id="out"></pre>

<script>
  let local = ['c1: init'], remote = ['c1: init'], log = 'Synced.';
  function render() {
    document.getElementById('out').textContent =
      'Status: ' + log +
      '\\nLocal main : ' + local.join(' -> ') +
      '\\nOrigin main: ' + remote.join(' -> ');
  }
  function localCommit() { local.push('c' + (local.length + 1) + ': my-feat'); log = 'Ahead of origin (ready to push)'; render(); }
  function teammateCommit() { remote.push('r' + (remote.length + 1) + ': team-fix'); log = 'Behind origin! Run git pull before pushing.'; render(); }
  function doPull() {
    remote.forEach(c => { if (!local.includes(c)) local.push(c); });
    log = 'Pulled latest commits from origin/main!';
    render();
  }
  function doPush() {
    const behind = remote.some(c => !local.includes(c));
    if (behind) { log = 'REJECTED! Remote has new commits. Run git pull first.'; render(); return; }
    local.forEach(c => { if (!remote.includes(c)) remote.push(c); });
    log = 'Pushed cleanly to origin/main!';
    render();
  }
  render();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'লোকাল পরিবর্তন না বদলিয়েই শুধু রিমোট GitHub রিপোজিটরি থেকে নতুন কমিটের তথ্য ডাউনলোড করে আনে কোন কমান্ড?',
        questionEn: 'Which command downloads new remote commits for inspection without touching your local branch files?',
        explanationBn: '`git fetch` শুধু রিমোটের নতুন আপডেট ডাউনলোড করে রাখে, কিন্তু `git pull`-এর মতো অটো-মার্জ করে না।',
        explanationEn: '`git fetch` downloads remote updates into tracking branches without merging into your working branch.',
        options: [
          { textBn: '`git fetch`', textEn: '`git fetch`', isCorrect: true },
          { textBn: '`git push -f`', textEn: '`git push -f`', isCorrect: false },
          { textBn: '`git commit --remote`', textEn: '`git commit --remote`', isCorrect: false },
          { textBn: '`git merge origin`', textEn: '`git merge origin`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রথমবার পুশ করার সময় `git push -u origin main` লিখলে `-u` ফ্ল্যাগের কাজ কী?',
        questionEn: 'What does the `-u` flag do in `git push -u origin main`?',
        explanationBn: '`-u` (`--set-upstream`) লোকাল `main` ব্রাঞ্চকে `origin/main`-এর সাথে স্থায়ীভাবে যুক্ত করে, ফলে পরবর্তীতে শুধু `git push` বা `git pull` লিখলেই চলে।',
        explanationEn: '`-u` links your local branch to `origin/main` so future `git push` and `git pull` need no extra arguments.',
        options: [
          { textBn: 'লোকাল ব্রাঞ্চের সাথে রিমোট upstream লিংক সেট করে যাতে পরে শুধু `git push` লেখা যায়', textEn: 'Sets the upstream tracking link so later `git push` and `git pull` need no branch args', isCorrect: true },
          { textBn: 'রিমোট রিপোজিটরির পুরোনো সব কমিট মুছে দেয়', textEn: 'Deletes older remote commits before uploading', isCorrect: false },
          { textBn: '`.gitignore` ফাইল অটো-ডিলিট করে', textEn: 'Bypasses `.gitignore` rules during upload', isCorrect: false },
          { textBn: 'রিপোজিটরিটিকে প্রাইভেট থেকে পাবলিক বানায়', textEn: 'Converts the repository visibility to public', isCorrect: false },
        ],
      },
    ],
  },

  // 09. Cloning, Forking & Pull Requests (PRs)
  {
    slug: 'cloning-forking-pr',
    groupKey: 'git-collab',
    sortOrder: 9,
    titleBn: 'ক্লোনিং, ফর্কিং ও Pull Request (PR)',
    titleEn: 'Cloning, Forking & Pull Requests (PRs)',
    shortTitleBn: 'Clone, Fork ও Pull Request',
    shortTitleEn: 'Clone, Fork & PRs',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অন্যের প্রজেক্ট বা নিজের অফিসের প্রজেক্ট কম্পিউটারে নামানোর জন্য \`git clone\` ব্যবহার করা হয়, আর ওপেন-সোর্স বা টিমে কোড রিভিউয়ের মাধ্যমে কন্ট্রিবিউট করার প্রধান পথ হলো **Fork** ও **Pull Request (PR)**।

## Clone বনাম Fork — মূল পার্থক্য কী?

- **\`git clone <url>\`**: GitHub থেকে পুরো রিপোজিটরি (.git হিস্ট্রিসহ) তোমার লোকাল কম্পিউটারে ডাউনলোড করে আনে।
- **Fork (GitHub বাটন)**: অন্য কারও রিপোজিটরির একটি পূর্ণ কপি GitHub-এ **তোমার নিজের অ্যাকাউন্টে** তৈরি করে, কারণ অন্যের রিপোতে সরাসরি পুশ করার অনুমতি থাকে না!

\`\`\`bash
# ১. ফর্ক করা রিপোজিটরিটি কম্পিউটারে ক্লোন করো
git clone https://github.com/your-user/open-docs.git
cd open-docs

# ২. মূল প্রজেক্টটিকে 'upstream' হিসেবে যোগ করো (আপডেট থাকার জন্য)
git remote add upstream https://github.com/original-org/open-docs.git

# ৩. ফিচার ব্রাঞ্চে কাজ করে নিজের ফর্কে পুশ করো
git switch -c fix/typo-readme
git commit -am "docs: fix typo in setup guide"
git push -u origin fix/typo-readme
\`\`\`

[[tip]]
GitHub-এ ফিচার ব্রাঞ্চ পুশ করার পর **"Compare & pull request"** বাটনে ক্লিক করে PR ওপেন করো—প্রজেক্ট মেইনটেইনার তোমার কোড রিভিউ করে তবেই মূল \`main\`-এ মার্জ করবে।
[[/tip]]

## TryIt: ওপেন-সোর্স Pull Request চেকলিস্ট

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .step { display: flex; align-items: center; gap: 8px; padding: 5px 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; margin-bottom: 5px; cursor: pointer; }
  .step.done { border-color: #22c55e; color: #86efac; }
  #bar { margin-top: 8px; font-weight: 700; color: #fb923c; }
</style>

<div id="list"></div>
<div id="bar">0 / 5 steps complete</div>

<script>
  const steps = [
    '1. Fork repo on GitHub to your account',
    '2. git clone <your-fork-url> locally',
    '3. git switch -c feat/my-fix (never edit main!)',
    '4. Commit changes & git push -u origin feat/my-fix',
    '5. Open Pull Request with clear summary'
  ];
  const checked = new Set();
  function render() {
    document.getElementById('list').innerHTML = steps.map((s, i) =>
      '<div class="step ' + (checked.has(i) ? 'done' : '') + '" onclick="toggle(' + i + ')">' +
      (checked.has(i) ? '[x] ' : '[ ] ') + s + '</div>'
    ).join('');
    document.getElementById('bar').textContent = checked.size === 5
      ? 'Ready! Your Pull Request follows clean team standards.'
      : checked.size + ' / 5 steps complete (click each step)';
  }
  function toggle(i) { checked.has(i) ? checked.delete(i) : checked.add(i); render(); }
  render();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `To start working on an existing codebase, you download a full local copy with **\`git clone\`**. And when contributing to repositories you do not own—or shipping features through team code review—you combine **Forks** with **Pull Requests (PRs)**.

## Clone vs Fork at a Glance

- **\`git clone <url>\`**: Copies a remote GitHub repository (plus its full \`.git\` history and \`origin\` pointer) onto your laptop.
- **Fork (on GitHub)**: Creates an independent cloud copy of someone else's repo under **your own GitHub account**, giving you permission to push branches and propose changes upstream.

\`\`\`bash
# 1. Clone your fork to your local machine
git clone https://github.com/your-user/open-docs.git
cd open-docs

# 2. Link the original repository as 'upstream' to stay synced
git remote add upstream https://github.com/original-org/open-docs.git

# 3. Branch, commit, and push to your fork
git switch -c fix/typo-readme
git commit -am "docs: fix typo in setup guide"
git push -u origin fix/typo-readme
\`\`\`

[[tip]]
Never commit PR work onto your fork's \`main\` branch! Always create a clean feature branch first so you can keep \`main\` synced cleanly with \`upstream/main\`.
[[/tip]]

## Try It: Open-Source Pull Request Tracker

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .step { display: flex; align-items: center; gap: 8px; padding: 5px 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; margin-bottom: 5px; cursor: pointer; }
  .step.done { border-color: #22c55e; color: #86efac; }
  #bar { margin-top: 8px; font-weight: 700; color: #fb923c; }
</style>

<div id="list"></div>
<div id="bar">0 / 5 steps complete</div>

<script>
  const steps = [
    '1. Fork repo on GitHub to your account',
    '2. git clone <your-fork-url> locally',
    '3. git switch -c feat/my-fix (never edit main!)',
    '4. Commit changes & git push -u origin feat/my-fix',
    '5. Open Pull Request with clear summary'
  ];
  const checked = new Set();
  function render() {
    document.getElementById('list').innerHTML = steps.map((s, i) =>
      '<div class="step ' + (checked.has(i) ? 'done' : '') + '" onclick="toggle(' + i + ')">' +
      (checked.has(i) ? '[x] ' : '[ ] ') + s + '</div>'
    ).join('');
    document.getElementById('bar').textContent = checked.size === 5
      ? 'Ready! Your Pull Request follows clean team standards.'
      : checked.size + ' / 5 steps complete (click each step)';
  }
  function toggle(i) { checked.has(i) ? checked.delete(i) : checked.add(i); render(); }
  render();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'অন্যের ওপেন-সোর্স প্রজেক্টে সরাসরি পুশ অ্যাক্সেস না থাকলে কন্ট্রিবিউট করার প্রথম ধাপ কী?',
        questionEn: 'When you do not have direct write access to an open-source repo, what is your first step on GitHub?',
        explanationBn: 'মূল রিপোজিটরিটিকে আগে নিজের GitHub অ্যাকাউন্টে Fork করতে হয়, তারপর সেই ফর্ক ক্লোন করে Pull Request পাঠাতে হয়।',
        explanationEn: 'Fork the repository to your own GitHub account first, clone your fork, push a feature branch, and open a PR.',
        options: [
          { textBn: 'নিজের GitHub অ্যাকাউন্টে রিপোজিটরিটি Fork করা', textEn: 'Fork the repository to your own GitHub account', isCorrect: true },
          { textBn: 'নিজের প্রজেক্টে নতুন `git init` চালানো', textEn: 'Run `git init` inside an empty folder and force push', isCorrect: false },
          { textBn: 'সরাসরি মূল রিপোজিটরির `main` ব্রাঞ্চ ডিলিট করা', textEn: 'Delete the original repo `main` branch', isCorrect: false },
          { textBn: 'ইমেইলে `.zip` ফাইল পাঠানো', textEn: 'Email a `.zip` archive instead of using Git', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্ক করা প্রজেক্টে মূল প্রজেক্টের নাম হিসেবে সাধারণত কোন রিমোট অ্যালাইয়াস (`upstream` নাকি `origin`) যোগ করা হয়?',
        questionEn: 'When working with a forked repo, what remote name convention points back to the original source repository?',
        explanationBn: '`origin` থাকে তোমার নিজের ফর্কের ঠিকানা, আর মূল উৎস রিপোজিটরিটিকে `upstream` নামে যোগ করা হয়।',
        explanationEn: '`origin` points to your personal fork, while `upstream` conventionally points to the original repository.',
        options: [
          { textBn: '`upstream`', textEn: '`upstream`', isCorrect: true },
          { textBn: '`local`', textEn: '`local`', isCorrect: false },
          { textBn: '`backup`', textEn: '`backup`', isCorrect: false },
          { textBn: '`master`', textEn: '`master`', isCorrect: false },
        ],
      },
    ],
  },

  // 10. Undoing Safely: git restore, revert & reset
  {
    slug: 'undo-restore-reset',
    groupKey: 'git-collab',
    sortOrder: 10,
    titleBn: 'নিরাপদে ভুল শোধরানো: \`restore\`, \`revert\` ও \`reset\`',
    titleEn: 'Undoing Safely: git restore, revert & reset',
    shortTitleBn: 'Restore, Revert ও Reset',
    shortTitleEn: 'Restore, Revert & Reset',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কোড করতে গিয়ে ভুল হওয়াটা স্বাভাবিক—আসল দক্ষতা হলো সঠিক মুহূর্তে সঠিক **Undo** কমান্ড বেছে নেওয়া। কখনো আনস্টেজড এডিট মুছতে হয়, কখনো আবার GitHub-এ পুশ করা কমিট নিরাপদে উল্টে দিতে হয়।

## ১. আনস্টেজড বা স্টেজড ফাইল ফেরত আনা (\`git restore\`)

\`\`\`bash
# ওয়ার্কিং ট্রি-তে করা ভুল এডিট বাতিল করে শেষ কমিটের অবস্থায় ফেরা
git restore app.ts

# ভুলে git add করা ফাইলকে স্টেজিং থেকে নামিয়ে আনা (কোড মুছবে না)
git restore --staged .env
\`\`\`

## ২. \`git revert\` বনাম \`git reset\` — জীবনরক্ষাকারী পার্থক্য!

| কমান্ড | কী করে | কখন ব্যবহার করবে |
| --- | --- | --- |
| \`git revert <hash>\` | পুরোনো হিস্ট্রি না মুছে উল্টো আরেকটি নতুন কমিট বানায় | **GitHub-এ পুশ করা ব্রাঞ্চের জন্য নিরাপদ!** |
| \`git reset --soft HEAD~1\` | শেষ কমিটটি বাতিল করে কোডগুলো স্টেজড রাখে | শুধু নিজের লোকাল ব্রাঞ্চে (পুশ করার আগে) |
| \`git reset --hard HEAD~1\` | শেষ কমিট ও ফাইলের সব কোড স্থায়ীভাবে মুছে দেয় | খুব সাবধানে, শুধু লোকাল আবর্জনা মুছতে |

[[warn]]
টিমের সাথে শেয়ার করা \`main\` ব্রাঞ্চে কখনোই \`git reset --hard\` + \`git push --force\` ব্যবহার কোরো না—এতে সহকর্মীদের ইতিহাস ভেঙে যায়! শেয়ার্ড ব্রাঞ্চে সব সময় **\`git revert\`** ব্যবহার করো।
[[/warn]]

## TryIt: কোন Undo কমান্ডটি নেবে? (ডিসিশন হেল্পার)

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  button { border: none; border-radius: 6px; padding: 7px 8px; background: #1e293b; color: #f8fafc; cursor: pointer; text-align: left; font-size: 11px; }
  button:hover { background: #334155; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="btns">
  <button onclick="pick(0)">1. Discard local unstaged edit</button>
  <button onclick="pick(1)">2. Unstage .env from git add</button>
  <button onclick="pick(2)">3. Undo commit already on GitHub</button>
  <button onclick="pick(3)">4. Redo last local commit message</button>
</div>
<pre id="out">Choose a scenario above to see the safest Git command</pre>

<script>
  const ans = [
    'git restore <filename>\\n-> Discards local edits back to the last commit.',
    'git restore --staged .env\\n-> Keeps the file on disk, removes it from staging.',
    'git revert <commit-hash>\\n-> Creates a safe new inverse commit without rewriting shared history!',
    'git reset --soft HEAD~1\\n-> Removes last commit locally while keeping changes staged.'
  ];
  function pick(i) { document.getElementById('out').textContent = ans[i]; }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Mistakes happen at every stage of coding—the pro move is matching the exact undo command to where the change currently lives. Restoring an uncommitted tweak differs completely from rolling back a commit already pushed to your team.

## 1. Undoing Uncommitted & Staged Files (\`git restore\`)

\`\`\`bash
# Discard unstaged edits in a file back to the last commit
git restore app.ts

# Remove an accidental file from staging while keeping edits on disk
git restore --staged .env
\`\`\`

## 2. \`git revert\` vs \`git reset\` — Shared History Rule

| Command | Behavior | Safe Scope |
| --- | --- | --- |
| \`git revert <hash>\` | Adds a new commit that reverses an earlier commit | **Safe on public / shared GitHub branches** |
| \`git reset --soft HEAD~1\` | Uncommits locally while keeping files staged | Unpushed local commits only |
| \`git reset --hard HEAD~1\` | Erases both commit and file edits completely | Careful local cleanup only |

[[warn]]
Never use \`git reset --hard\` followed by \`git push --force\` on shared \`main\`! Rewriting public commits breaks teammate branches—always run **\`git revert\`** on pushed history.
[[/warn]]

## Try It: Git Undo Command Chooser

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  button { border: none; border-radius: 6px; padding: 7px 8px; background: #1e293b; color: #f8fafc; cursor: pointer; text-align: left; font-size: 11px; }
  button:hover { background: #334155; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="btns">
  <button onclick="pick(0)">1. Discard local unstaged edit</button>
  <button onclick="pick(1)">2. Unstage .env from git add</button>
  <button onclick="pick(2)">3. Undo commit already on GitHub</button>
  <button onclick="pick(3)">4. Redo last local commit message</button>
</div>
<pre id="out">Choose a scenario above to see the safest Git command</pre>

<script>
  const ans = [
    'git restore <filename>\\n-> Discards local edits back to the last commit.',
    'git restore --staged .env\\n-> Keeps the file on disk, removes it from staging.',
    'git revert <commit-hash>\\n-> Creates a safe new inverse commit without rewriting shared history!',
    'git reset --soft HEAD~1\\n-> Removes last commit locally while keeping changes staged.'
  ];
  function pick(i) { document.getElementById('out').textContent = ans[i]; }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইতিমধ্যে GitHub-এর শেয়ার্ড `main` ব্রাঞ্চে পুশ হয়ে যাওয়া একটি বাগযুক্ত কমিট নিরাপদে উল্টে দেওয়ার কমান্ড কোনটি?',
        questionEn: 'Which command safely undoes a buggy commit already pushed to a shared `main` branch?',
        explanationBn: '`git revert <hash>` পুরোনো ইতিহাস না মুছে উল্টো পরিবর্তনসহ একটি নতুন কমিট তৈরি করে, তাই টিমমেটদের কোনো কনফ্লিক্ট হয় না।',
        explanationEn: '`git revert <hash>` appends a clean inverse commit without rewriting shared branch history.',
        options: [
          { textBn: '`git revert <hash>`', textEn: '`git revert <hash>`', isCorrect: true },
          { textBn: '`git reset --hard HEAD~1`', textEn: '`git reset --hard HEAD~1`', isCorrect: false },
          { textBn: '`git init --undo`', textEn: '`git init --undo`', isCorrect: false },
          { textBn: '`git rm .git`', textEn: '`git rm .git`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ভুলে `git add config.json` করে ফেলেছ, ফাইল না মুছেই সেটি স্টেজিং এরিয়া থেকে নামিয়ে আনবে কীভাবে?',
        questionEn: 'You staged `config.json` by mistake. How do you unstage it without losing your file edits?',
        explanationBn: '`git restore --staged config.json` ফাইলটিকে ডিস্কে ঠিক রেখেই শুধু স্টেজিং তালিকা থেকে নামিয়ে আনে।',
        explanationEn: '`git restore --staged config.json` removes it from the index while preserving working edits.',
        options: [
          { textBn: '`git restore --staged config.json`', textEn: '`git restore --staged config.json`', isCorrect: true },
          { textBn: '`git restore config.json`', textEn: '`git restore config.json`', isCorrect: false },
          { textBn: '`git delete config.json`', textEn: '`git delete config.json`', isCorrect: false },
          { textBn: '`git merge --abort`', textEn: '`git merge --abort`', isCorrect: false },
        ],
      },
    ],
  },
]
