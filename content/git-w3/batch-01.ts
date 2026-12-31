import type { GitChapterDef } from './types'

export const GIT_BATCH_01: GitChapterDef[] = [
  // 01. Git & GitHub Home (Single-page Overview)
  {
    slug: 'home',
    groupKey: 'git-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'Git ও GitHub হোম ও রোডম্যাপ',
    titleEn: 'Git & GitHub Home & Roadmap',
    shortTitleBn: 'Git ও GitHub হোম',
    shortTitleEn: 'Git & GitHub Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `তুমি কি কখনো প্রজেক্ট ফোল্ডারের নাম \`project_final.zip\`, \`project_final_v2.zip\`, \`project_pakka_final.zip\` রেখে গুলিয়ে ফেলেছ? এই ঝামেলার স্থায়ী সমাধান হলো **Git** এবং **GitHub**—আধুনিক সফটওয়্যার ডেভেলপমেন্টের সবচেয়ে দরকারি ভার্সন কন্ট্রোল টুল।

## এই কোর্সে যা যা শিখবে

- **Git ফান্ডামেন্টালস**: রিপোজিটরি তৈরি (\`git init\`), স্টেজিং এরিয়া (\`git add\`), কমিট ইতিহাস (\`git commit\`, \`git log\`) ও \`.gitignore\`।
- **ব্রাঞ্চিং ও GitHub**: মূল কোড না ভেঙে নতুন ফিচার ব্রাঞ্চে কাজ, মার্জ কনফ্লিক্ট সমাধান, \`push / pull\` এবং Pull Request।
- **প্রফেশনাল ওয়ার্কফ্লো**: \`git rebase\`, \`stash\`, রিলিজ ট্যাগ, GitHub Actions CI এবং একটি পূর্ণাঙ্গ ওপেন-সোর্স **PR ক্যাপস্টোন**।

\`\`\`bash
# এক নজরে প্রতিদিনের Git ওয়ার্কফ্লো
git init
git add index.html styles.css
git commit -m "feat: add landing page hero"
git push -u origin main
\`\`\`

[[tip]]
Git চলে তোমার নিজের কম্পিউটারে (লোকাল ও অফলাইন), আর GitHub হলো সেই Git ইতিহাসের অনলাইন হোস্টিং ও টিম কোলাবোরেশন প্ল্যাটফর্ম—দুটো এক জিনিস নয়!
[[/tip]]

## TryIt: তিন ধাপের Git লাইফসাইকেল সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.sec { background: #334155; }
  .zones { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .box { background: #020617; border: 1px solid #1e293b; border-radius: 6px; padding: 8px; min-height: 70px; }
  .box h4 { margin: 0 0 6px; font-size: 11px; color: #fb923c; }
  .item { background: #1e293b; padding: 4px 6px; border-radius: 4px; margin-bottom: 4px; color: #bae6fd; }
</style>

<div class="btns">
  <button onclick="stageFile()">1. git add app.ts</button>
  <button onclick="commitFile()">2. git commit</button>
  <button class="sec" onclick="resetSim()">Reset</button>
</div>
<div class="zones">
  <div class="box"><h4>Working Tree</h4><div id="w">app.ts (modified)</div></div>
  <div class="box"><h4>Staging Area</h4><div id="s">(empty)</div></div>
  <div class="box"><h4>Local Repo (.git)</h4><div id="r">(no commits)</div></div>
</div>

<script>
  let state = 'working';
  function render() {
    document.getElementById('w').innerHTML = state === 'working' ? '<div class="item">app.ts (modified)</div>' : '<span style="color:#64748b">clean</span>';
    document.getElementById('s').innerHTML = state === 'staged' ? '<div class="item">app.ts (staged)</div>' : '<span style="color:#64748b">(empty)</span>';
    document.getElementById('r').innerHTML = state === 'committed' ? '<div class="item">a1b2c3d: feat: init app</div>' : '<span style="color:#64748b">(no commits)</span>';
  }
  function stageFile() { if (state === 'working') { state = 'staged'; render(); } }
  function commitFile() { if (state === 'staged') { state = 'committed'; render(); } }
  function resetSim() { state = 'working'; render(); }
  render();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If you have ever saved folders named \`app_final\`, \`app_final_v2\`, and \`app_actually_final\`, **Git** and **GitHub** are built to end that chaos for good. Git tracks every snapshot of your codebase safely over time, while GitHub lets teams review, merge, and ship code together.

## What You Will Master

- **Git Foundations**: Initializing repositories (\`git init\`), staging changes (\`git add\`), writing clean commits, inspecting history, and ignoring secrets with \`.gitignore\`.
- **Branching & GitHub**: Working in isolated feature branches, resolving merge conflicts calmly, pushing to \`origin\`, and opening Pull Requests.
- **Pro Workflows & Capstone**: Interactive rebase, \`git stash\`, semantic release tags, GitHub Actions CI, and a complete Open-Source PR workflow.

\`\`\`bash
# Everyday Git snapshot workflow at a glance
git init
git add index.html styles.css
git commit -m "feat: add landing page hero"
git push -u origin main
\`\`\`

[[tip]]
Git is the distributed version control engine running locally on your machine, whereas GitHub is a cloud platform that hosts Git repositories and powers code reviews—knowing that split clears up half of beginner confusion!
[[/tip]]

## Try It: 3-Stage Git Lifecycle Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.sec { background: #334155; }
  .zones { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .box { background: #020617; border: 1px solid #1e293b; border-radius: 6px; padding: 8px; min-height: 70px; }
  .box h4 { margin: 0 0 6px; font-size: 11px; color: #fb923c; }
  .item { background: #1e293b; padding: 4px 6px; border-radius: 4px; margin-bottom: 4px; color: #bae6fd; }
</style>

<div class="btns">
  <button onclick="stageFile()">1. git add app.ts</button>
  <button onclick="commitFile()">2. git commit</button>
  <button class="sec" onclick="resetSim()">Reset</button>
</div>
<div class="zones">
  <div class="box"><h4>Working Tree</h4><div id="w">app.ts (modified)</div></div>
  <div class="box"><h4>Staging Area</h4><div id="s">(empty)</div></div>
  <div class="box"><h4>Local Repo (.git)</h4><div id="r">(no commits)</div></div>
</div>

<script>
  let state = 'working';
  function render() {
    document.getElementById('w').innerHTML = state === 'working' ? '<div class="item">app.ts (modified)</div>' : '<span style="color:#64748b">clean</span>';
    document.getElementById('s').innerHTML = state === 'staged' ? '<div class="item">app.ts (staged)</div>' : '<span style="color:#64748b">(empty)</span>';
    document.getElementById('r').innerHTML = state === 'committed' ? '<div class="item">a1b2c3d: feat: init app</div>' : '<span style="color:#64748b">(no commits)</span>';
  }
  function stageFile() { if (state === 'working') { state = 'staged'; render(); } }
  function commitFile() { if (state === 'staged') { state = 'committed'; render(); } }
  function resetSim() { state = 'working'; render(); }
  render();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Git এবং GitHub-এর মধ্যকার আসল পার্থক্য কোনটি?',
        questionEn: 'What is the real difference between Git and GitHub?',
        explanationBn: 'Git হলো লোকাল ভার্সন কন্ট্রোল সফটওয়্যার যা অফলাইনেও কাজ করে; আর GitHub হলো Git রিপোজিটরি হোস্ট করার অনলাইন ক্লাউড সার্ভিস।',
        explanationEn: 'Git runs locally on your machine to track snapshots, while GitHub is an online platform for hosting Git repos and collaborating.',
        options: [
          { textBn: 'Git হলো লোকাল ভার্সন কন্ট্রোল টুল, আর GitHub হলো অনলাইন হোস্টিং প্ল্যাটফর্ম', textEn: 'Git is the local version control tool; GitHub is the cloud hosting platform', isCorrect: true },
          { textBn: 'Git শুধু Python কোডের জন্য, GitHub শুধু JavaScript-এর জন্য', textEn: 'Git is only for Python, while GitHub is only for JavaScript', isCorrect: false },
          { textBn: 'GitHub ছাড়া নিজ কম্পিউটারে Git কমান্ড চালানো যায় না', textEn: 'Git commands cannot run locally without an internet connection to GitHub', isCorrect: false },
          { textBn: 'দুটোই হুবহু একই সফটওয়্যারের দুটি আলাদা নাম', textEn: 'They are two different brand names for the exact same program', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো পরিবর্তনকে পার্মানেন্ট হিস্ট্রিতে সেভ (`git commit`) করার ঠিক আগের ধাপ কোনটি?',
        questionEn: 'Which command moves modified files into the staging area before saving a commit?',
        explanationBn: 'কমিট করার আগে কোন কোন ফাইল স্ন্যাপশটে যাবে তা `git add` দিয়ে স্টেজিং এরিয়ায় যোগ করতে হয়।',
        explanationEn: '`git add` places chosen changes into the staging area so `git commit` can snapshot them.',
        options: [
          { textBn: '`git add`', textEn: '`git add`', isCorrect: true },
          { textBn: '`git push`', textEn: '`git push`', isCorrect: false },
          { textBn: '`git log`', textEn: '`git log`', isCorrect: false },
          { textBn: '`git clone`', textEn: '`git clone`', isCorrect: false },
        ],
      },
    ],
  },

  // 02. What is Version Control & Git
  {
    slug: 'introduction',
    groupKey: 'git-basics',
    sortOrder: 2,
    titleBn: 'ভার্সন কন্ট্রোল ও Git পরিচিতি',
    titleEn: 'What is Version Control & Git',
    shortTitleBn: 'ভার্সন কন্ট্রোল কী',
    shortTitleEn: 'Intro & VCS',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `**ভার্সন কন্ট্রোল সিস্টেম (VCS)** হলো এমন একটি টাইম-মেশিন যা সময়ের সাথে সাথে তোমার প্রজেক্টের প্রতিটি পরিবর্তন রেকর্ড করে রাখে। কখনো কোডে বাগ ঢুকলে বা ভুল ফাইল ডিলিট হয়ে গেলে কয়েক সেকেন্ডেই আগের সুস্থ অবস্থায় ফিরে যাওয়া যায়।

## Git কীভাবে কাজ করে? (Snapshots বনাম Diffs)

পুরোনো অনেক সিস্টেম শুধু আগের ফাইলের সাথে পরের লাইনের পার্থক্য রাখত। কিন্তু **Git** প্রতিটি কমিটে পুরো প্রজেক্টের একটি হালকা **স্ন্যাপশট (Snapshot)** সংরক্ষণ করে—আর যেসব ফাইল বদলায়নি সেগুলোর নতুন কপি না বানিয়ে আগের ফাইলের লিংক ধরে রাখে!

| বিষয় | ফোল্ডার কপি করে সেভ | Git (Distributed VCS) |
| --- | --- | --- |
| কে কখন কী বদলেছে | বোঝা অসম্ভব | তারিখ, লেখক ও মেসেজসহ স্পষ্ট |
| ভুল কোড ফেরত আনা | ম্যানুয়ালি খুঁজতে হয় | এক কমান্ডেই রিভার্ট |
| টিমে একসাথে কাজ | ফাইল ওভাররাইট হওয়ার ভয় | ব্রাঞ্চ ও মার্জ দিয়ে নিরাপদ |

\`\`\`bash
# Git-এর পুরো ইতিহাস দেখতে কেমন দেখায়
git log --oneline
# আউটপুট:
# e4a19f0 (HEAD -> main) fix: handle empty cart total
# 9c204b1 feat: add checkout summary card
# 3f8a102 chore: initial project setup
\`\`\`

[[warn]]
কখনো নিজের কম্পিউটারে থাকা প্রজেক্টের গোপন **\`.git\`** ফোল্ডারটি ম্যানুয়ালি ডিলিট কোরো না—ওই একটি ফোল্ডারের ভেতরেই তোমার পুরো প্রজেক্টের কমিট ইতিহাস ও ব্রাঞ্চ জমা থাকে!
[[/warn]]

## TryIt: কমিট টাইম-মেশিন এক্সপ্লোরার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #334155; color: #f8fafc; cursor: pointer; font-weight: 700; }
  button.active { background: #ea580c; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5f3fc; line-height: 1.5; }
</style>

<div class="row">
  <button class="active" onclick="showSnap(0, this)">3f8a102 (Initial)</button>
  <button onclick="showSnap(1, this)">9c204b1 (Checkout)</button>
  <button onclick="showSnap(2, this)">e4a19f0 (Bugfix)</button>
</div>
<pre id="out"></pre>

<script>
  const snaps = [
    'Snapshot 3f8a102 (HEAD)\\n- message: chore: initial setup\\n- app.js: const total = 0;',
    'Snapshot 9c204b1\\n- message: feat: add checkout card\\n- app.js: const total = items.reduce((a,b) => a + b.price);',
    'Snapshot e4a19f0 (Latest)\\n- message: fix: handle empty cart\\n- app.js: const total = items.reduce((a,b) => a + b.price, 0);'
  ];
  function showSnap(idx, btn) {
    document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('out').textContent = snaps[idx];
  }
  document.getElementById('out').textContent = snaps[0];
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `A **Version Control System (VCS)** acts like a save-point history for your source code. Every time you reach a working milestone, Git records who changed what and why—so if a refactor breaks production at 2 AM, you can jump back to a healthy state in seconds.

## Distributed Snapshots Over Fragile Copies

Unlike central-server tools that lock you out when offline, **Git** gives every developer a full local copy of the repository inside a hidden \`.git\` folder. Unchanged files simply link back to their previous snapshot instead of wasting disk space.

| Workflow | Manual Folder Copies | Git (Distributed VCS) |
| --- | --- | --- |
| Audit trail | No clue who changed what | Author, timestamp, and message per commit |
| Rollback | Hunt through old \`.zip\` files | Jump to any commit hash immediately |
| Collaboration | Overwrite teammate edits | Isolated branches merged safely |

\`\`\`bash
# Inspect compact commit snapshots
git log --oneline
# e4a19f0 (HEAD -> main) fix: handle empty cart total
# 9c204b1 feat: add checkout summary card
# 3f8a102 chore: initial project setup
\`\`\`

[[warn]]
Never delete or manually edit files inside the hidden **\`.git\`** directory—wiping \`.git\` erases your entire commit history and branch pointers, leaving only raw files on disk.
[[/warn]]

## Try It: Snapshot Time-Travel Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #334155; color: #f8fafc; cursor: pointer; font-weight: 700; }
  button.active { background: #ea580c; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5f3fc; line-height: 1.5; }
</style>

<div class="row">
  <button class="active" onclick="showSnap(0, this)">3f8a102 (Initial)</button>
  <button onclick="showSnap(1, this)">9c204b1 (Checkout)</button>
  <button onclick="showSnap(2, this)">e4a19f0 (Bugfix)</button>
</div>
<pre id="out"></pre>

<script>
  const snaps = [
    'Snapshot 3f8a102\\n- message: chore: initial setup\\n- app.js: const total = 0;',
    'Snapshot 9c204b1\\n- message: feat: add checkout card\\n- app.js: const total = items.reduce((a,b) => a + b.price);',
    'Snapshot e4a19f0 (Latest)\\n- message: fix: handle empty cart\\n- app.js: const total = items.reduce((a,b) => a + b.price, 0);'
  ];
  function showSnap(idx, btn) {
    document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('out').textContent = snaps[idx];
  }
  document.getElementById('out').textContent = snaps[0];
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Git প্রজেক্টের সমস্ত ইতিহাস, ব্রাঞ্চ এবং মেটাডেটা কোন গোপন ফোল্ডারে সংরক্ষিত থাকে?',
        questionEn: 'Which hidden folder stores all Git history, branches, and repository metadata?',
        explanationBn: 'প্রতিটি Git রিপোজিটরির রুটে থাকা `.git` ফোল্ডারেই সব কমিট ও ব্রাঞ্চের তথ্য জমা থাকে।',
        explanationEn: 'All commits, branches, and object history live inside the hidden `.git` folder at the repo root.',
        options: [
          { textBn: '`.git`', textEn: '`.git`', isCorrect: true },
          { textBn: '`node_modules`', textEn: '`node_modules`', isCorrect: false },
          { textBn: '`.vscode`', textEn: '`.vscode`', isCorrect: false },
          { textBn: '`dist`', textEn: '`dist`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ডিস্ট্রিবিউটেড ভার্সন কন্ট্রোল (Git) ব্যবহারের অন্যতম বড় সুবিধা কী?',
        questionEn: 'What is a key benefit of Git being a distributed version control system?',
        explanationBn: 'প্রতিটি ডেভেলপারের কাছে পুরো রিপোজিটরির পূর্ণ কপি থাকায় ইন্টারনেট ছাড়াও লোকালি কমিট, ব্রাঞ্চ ও হিস্ট্রি দেখা যায়।',
        explanationEn: 'Because each developer holds the full history locally, commits, diffs, and branches work offline.',
        options: [
          { textBn: 'ইন্টারনেট ছাড়াই নিজের কম্পিউটারে পুরো হিস্ট্রি ও কমিট চালানো যায়', textEn: 'Every developer has the full repository history locally and can commit offline', isCorrect: true },
          { textBn: 'কমিট করলে কোডের সব বাগ স্বয়ংক্রিয়ভাবে ঠিক হয়ে যায়', textEn: 'Git automatically fixes syntax bugs on every commit', isCorrect: false },
          { textBn: 'এক সাথে কেবল একজন মানুষ কাজ করতে পারে', textEn: 'Only one person can edit the repository at any time', isCorrect: false },
          { textBn: 'ফাইলের সাইজ শূন্য বাইট হয়ে যায়', textEn: 'Project files shrink to zero bytes on disk', isCorrect: false },
        ],
      },
    ],
  },

  // 03. Installing Git, git config & git init
  {
    slug: 'setup-init',
    groupKey: 'git-basics',
    sortOrder: 3,
    titleBn: 'Git সেটআপ, `git config` ও `git init`',
    titleEn: 'Installing Git, git config & git init',
    shortTitleBn: 'সেটআপ, Config ও Init',
    shortTitleEn: 'Setup, Config & Init',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Git ইনস্টল করার পর প্রথমবারই নিজের নাম আর ইমেইল সেট করে নেওয়া জরুরি, যাতে প্রতিটি কমিটের সাথে তোমার সঠিক পরিচয় যুক্ত থাকে। এরপরেই যেকোনো প্রজেক্ট ফোল্ডারকে \`git init\` দিয়ে রিপোজিটরিতে রূপান্তর করা যায়।

## ১. ভার্সন চেক ও পরিচয় কনফিগার করা

নতুন GitHub অ্যাকাউন্ট যে ইমেইল দিয়ে খোলা, সেই একই ইমেইল \`user.email\`-এ দিলে GitHub-এ তোমার প্রোফাইলের সবুজ কন্ট্রিবিউশন স্কয়ার ঠিকমতো যুক্ত হবে!

\`\`\`bash
# ১. Git ইনস্টল আছে কি না যাচাই করো
git --version

# ২. গ্লোবাল নাম, ইমেইল এবং ডিফল্ট ব্রাঞ্চ সেট করো
git config --global user.name "Tariq Hasan"
git config --global user.email "tariq@example.com"
git config --global init.defaultBranch main

# ৩. বর্তমান সেটিংস দেখে নাও
git config --list
\`\`\`

## ২. প্রজেক্টে নতুন Git রিপোজিটরি শুরু (\`git init\`)

\`\`\`bash
mkdir portfolio-site
cd portfolio-site
git init
# আউটপুট: Initialized empty Git repository in .../portfolio-site/.git/
\`\`\`

[[important]]
যেকোনো প্রজেক্ট ফোল্ডারে একবারই \`git init\` চালাবে। কখনোই পুরো \`Desktop\` বা হোম ফোল্ডারের ভেতর \`git init\` চালিয়ে ফেলো না, নাহলে কম্পিউটারের হাজার হাজার ব্যক্তিগত ফাইল ট্র্যাক হতে শুরু করবে!
[[/important]]

## TryIt: ইন্টারঅ্যাক্টিভ Git Config ও Init বিল্ডার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  input { background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="grid">
  <input id="uname" value="Nadia Karim" placeholder="Your Name" />
  <input id="uemail" value="nadia@dev.bd" placeholder="GitHub Email" />
</div>
<button onclick="genSetup()">Generate Setup Commands</button>
<pre id="out">Click to generate your git config + init commands</pre>

<script>
  function genSetup() {
    const n = document.getElementById('uname').value.trim() || 'Developer';
    const e = document.getElementById('uemail').value.trim() || 'dev@example.com';
    document.getElementById('out').textContent =
      'git config --global user.name "' + n + '"\\n' +
      'git config --global user.email "' + e + '"\\n' +
      'git config --global init.defaultBranch main\\n' +
      'git init';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Right after installing Git, configure your author identity once so every snapshot you save carries your name and matches your GitHub account email. Once that is set, turning any project directory into a tracked repository takes a single command: \`git init\`.

## 1. Verify Git & Set Your Global Identity

Using the same email registered on your GitHub account ensures your commits link straight to your GitHub profile and contribution graph.

\`\`\`bash
# Check installed version
git --version

# Configure author identity and modern default branch name
git config --global user.name "Tariq Hasan"
git config --global user.email "tariq@example.com"
git config --global init.defaultBranch main

# Inspect active settings
git config --list
\`\`\`

## 2. Initialize a Project Repository (\`git init\`)

\`\`\`bash
mkdir portfolio-site
cd portfolio-site
git init
# Initialized empty Git repository in .../portfolio-site/.git/
\`\`\`

[[important]]
Always \`cd\` directly into your specific project folder before running \`git init\`. Running \`git init\` inside your home folder or Desktop accidentally starts tracking your entire computer.
[[/important]]

## Try It: Interactive Git Setup Generator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
  input { background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="grid">
  <input id="uname" value="Alex Rivera" placeholder="Your Name" />
  <input id="uemail" value="alex@dev.io" placeholder="GitHub Email" />
</div>
<button onclick="genSetup()">Generate Setup Commands</button>
<pre id="out">Click to generate your git config + init commands</pre>

<script>
  function genSetup() {
    const n = document.getElementById('uname').value.trim() || 'Developer';
    const e = document.getElementById('uemail').value.trim() || 'dev@example.com';
    document.getElementById('out').textContent =
      'git config --global user.name "' + n + '"\\n' +
      'git config --global user.email "' + e + '"\\n' +
      'git config --global init.defaultBranch main\\n' +
      'git init';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নতুন তৈরি করা খালি ফোল্ডারকে একটি Git রিপোজিটরিতে রূপান্তর করার কমান্ড কোনটি?',
        questionEn: 'Which command initializes a new Git repository inside your current project folder?',
        explanationBn: '`git init` কমান্ডটি বর্তমান ফোল্ডারের ভেতর `.git` সাব-ডিরেক্টরি তৈরি করে রিপোজিটরি চালু করে।',
        explanationEn: '`git init` creates the `.git` directory and initializes version tracking.',
        options: [
          { textBn: '`git init`', textEn: '`git init`', isCorrect: true },
          { textBn: '`git start`', textEn: '`git start`', isCorrect: false },
          { textBn: '`git create`', textEn: '`git create`', isCorrect: false },
          { textBn: '`git setup`', textEn: '`git setup`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সব প্রজেক্টের জন্য একসাথে Git-এ নাম ও ইমেইল সেট করতে কোন ফ্ল্যাগ ব্যবহার করা হয়?',
        questionEn: 'Which flag applies your `user.name` and `user.email` across all repositories on your machine?',
        explanationBn: '`--global` ফ্ল্যাগ ব্যবহার করলে কনফিগারেশনটি ইউজার প্রোফাইলে সেভ হয় এবং সব লোকাল প্রজেক্টে প্রযোজ্য থাকে।',
        explanationEn: 'Passing `--global` stores settings in your user-level `.gitconfig` for every local repo.',
        options: [
          { textBn: '`--global`', textEn: '`--global`', isCorrect: true },
          { textBn: '`--origin`', textEn: '`--origin`', isCorrect: false },
          { textBn: '`--all-files`', textEn: '`--all-files`', isCorrect: false },
          { textBn: '`--remote`', textEn: '`--remote`', isCorrect: false },
        ],
      },
    ],
  },

  // 04. Working Tree, Staging (git add) & Commits (git commit)
  {
    slug: 'staging-commits',
    groupKey: 'git-basics',
    sortOrder: 4,
    titleBn: 'Working Tree, `git add` ও `git commit`',
    titleEn: 'Working Tree, Staging (git add) & git commit',
    shortTitleBn: 'স্টেজিং ও কমিট',
    shortTitleEn: 'Staging & Commits',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `তুমি যখন কোড এডিট করো, সরাসরি তা রিপোজিটরিতে সেভ হয় না—বরং মাঝখানে একটি **"স্টেজিং এরিয়া" (Staging Area)** থাকে। গ্রুপ ফটো তোলার আগে যেমন সবাইকে সাজিয়ে দাঁড় করানো হয়, তেমনি কোন কোন ফাইল নিয়ে পরবর্তী স্ন্যাপশট তৈরি হবে তা \`git add\` দিয়ে বাছাই করা হয়।

## Git-এর তিনটি এলাকা

1. **Working Tree**: যেখানে তুমি VS Code-এ ফাইল এডিট করো।
2. **Staging Area (Index)**: যেসব ফাইল পরবর্তী কমিটের জন্য প্রস্তুত হিসেবে নির্বাচিত হয়েছে।
3. **Repository (History)**: \`git commit\` চালানোর পর চিরস্থায়ীভাবে সেভ হওয়া স্ন্যাপশট।

\`\`\`bash
# নির্দিষ্ট একটি বা একাধিক ফাইল স্টেজ করা
git add index.html
git add styles.css app.js

# বর্তমান ফোল্ডারের সব পরিবর্তিত ও নতুন ফাইল একসাথে স্টেজ করা
git add .

# স্পষ্ট মেসেজসহ কমিট তৈরি করা
git commit -m "feat: build responsive navbar"
\`\`\`

[[tip]]
অর্থপূর্ণ কমিট মেসেজ লেখার অভ্যাস করো! \`"update"\` বা \`"fix"\` না লিখে লেখো: \`"fix: prevent double form submit"\`—তিন মাস পর নিজেই নিজের কোড দেখে খুশি হবে!
[[/tip]]

[[warn]]
কখনো চোখ বন্ধ করে \`git add .\` চালিয়ে কমিট কোরো না—আগে চেক করে নিও সেখানে যেন কোন \`console.log\` বা সিক্রেট পাসওয়ার্ড ফাইল ঢুকে না যায়!
[[/warn]]

## TryIt: স্টেজ ও কমিট সিমুলেটর (মাল্টি-ফাইল)

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .bar { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  input { flex: 1; min-width: 140px; background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #cbd5e1; line-height: 1.5; }
</style>

<div class="bar">
  <button class="alt" onclick="addFile('nav.tsx')">git add nav.tsx</button>
  <button class="alt" onclick="addFile('nav.css')">git add nav.css</button>
</div>
<div class="bar">
  <input id="msg" value="feat: add top navigation bar" />
  <button onclick="doCommit()">git commit -m</button>
</div>
<pre id="out"></pre>

<script>
  const staged = new Set();
  const commits = [];
  function render() {
    const s = staged.size ? Array.from(staged).join(', ') : '(nothing staged)';
    const c = commits.length ? commits.join('\\n') : '(no commits yet)';
    document.getElementById('out').textContent = 'Staged: ' + s + '\\n\\nCommit Log:\\n' + c;
  }
  function addFile(f) { staged.add(f); render(); }
  function doCommit() {
    if (!staged.size) { document.getElementById('out').textContent = 'Error: nothing staged! Run git add first.'; return; }
    const msg = document.getElementById('msg').value.trim() || 'update files';
    const hash = Math.random().toString(16).slice(2, 9);
    commits.unshift(hash + ' ' + msg + ' [' + Array.from(staged).join(', ') + ']');
    staged.clear();
    render();
  }
  render();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Editing a file in your editor does not automatically save it to Git history. Git introduces an intermediate **Staging Area**—think of it like arranging the exact items you want photographed before pressing the camera shutter with \`git commit\`.

## The Three Core Git Areas

1. **Working Tree**: Your live project files on disk where you actively code.
2. **Staging Area (Index)**: A curated draft list of changes queued for the next snapshot.
3. **Local Repository**: Permanent commits recorded inside \`.git\`.

\`\`\`bash
# Stage specific files surgically
git add index.html styles.css

# Or stage all modified and new files in the current directory
git add .

# Record the staged snapshot with a clear message
git commit -m "feat: build responsive navbar"
\`\`\`

[[tip]]
Write commit messages that explain *what* and *why*—prefer \`"fix: guard empty cart checkout"\` over vague messages like \`"fixed stuff"\` or \`"wip"\`.
[[/tip]]

[[warn]]
Resist running \`git add .\` blindly without checking \`git status\` first—that is the fastest way to accidentally commit debug files or \`.env\` secrets!
[[/warn]]

## Try It: Multi-File Stage & Commit Builder

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .bar { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  input { flex: 1; min-width: 140px; background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #cbd5e1; line-height: 1.5; }
</style>

<div class="bar">
  <button class="alt" onclick="addFile('nav.tsx')">git add nav.tsx</button>
  <button class="alt" onclick="addFile('nav.css')">git add nav.css</button>
</div>
<div class="bar">
  <input id="msg" value="feat: add top navigation bar" />
  <button onclick="doCommit()">git commit -m</button>
</div>
<pre id="out"></pre>

<script>
  const staged = new Set();
  const commits = [];
  function render() {
    const s = staged.size ? Array.from(staged).join(', ') : '(nothing staged)';
    const c = commits.length ? commits.join('\\n') : '(no commits yet)';
    document.getElementById('out').textContent = 'Staged: ' + s + '\\n\\nCommit Log:\\n' + c;
  }
  function addFile(f) { staged.add(f); render(); }
  function doCommit() {
    if (!staged.size) { document.getElementById('out').textContent = 'Error: nothing staged! Run git add first.'; return; }
    const msg = document.getElementById('msg').value.trim() || 'update files';
    const hash = Math.random().toString(16).slice(2, 9);
    commits.unshift(hash + ' ' + msg + ' [' + Array.from(staged).join(', ') + ']');
    staged.clear();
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
        questionBn: 'স্টেজিং এরিয়ায় থাকা ফাইলগুলোকে ইনলাইন মেসেজসহ কমিট করার সঠিক কমান্ড কোনটি?',
        questionEn: 'Which command saves staged changes into history with an inline commit message?',
        explanationBn: '`git commit -m "message"` কমান্ডটি স্টেজ করা ফাইলগুলোর একটি স্ন্যাপশট তৈরি করে।',
        explanationEn: '`git commit -m "message"` snapshots everything in the staging area with the given message.',
        options: [
          { textBn: '`git commit -m "feat: add header"`', textEn: '`git commit -m "feat: add header"`', isCorrect: true },
          { textBn: '`git add -m "feat: add header"`', textEn: '`git add -m "feat: add header"`', isCorrect: false },
          { textBn: '`git save "feat: add header"`', textEn: '`git save "feat: add header"`', isCorrect: false },
          { textBn: '`git init -m "feat: add header"`', textEn: '`git init -m "feat: add header"`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'তুমি `a.js` ও `b.js` দুটোই এডিট করেছ, কিন্তু শুধু `a.js` স্টেজ করে `git commit` চালালে কী হবে?',
        questionEn: 'You edited both `a.js` and `b.js`, ran `git add a.js`, and then `git commit -m "msg"`. What gets committed?',
        explanationBn: 'কমিট সব সময় স্টেজিং এরিয়ায় থাকা ফাইলই সেভ করে—তাই শুধু `a.js` কমিট হবে আর `b.js` ওয়ার্কিং ট্রি-তেই থাকবে।',
        explanationEn: 'Commits only record staged changes, so `a.js` is saved while `b.js` stays modified in your working tree.',
        options: [
          { textBn: 'শুধু `a.js` কমিট হবে, আর `b.js` আনস্টেজড অবস্থায় থাকবে', textEn: 'Only `a.js` is committed; `b.js` stays modified in the working tree', isCorrect: true },
          { textBn: 'দুটো ফাইলই স্বয়ংক্রিয়ভাবে কমিট হয়ে যাবে', textEn: 'Both files are committed automatically', isCorrect: false },
          { textBn: 'Git এরর দিয়ে পুরো প্রজেক্ট ডিলিট করে দেবে', textEn: 'Git deletes `b.js` to keep the repo clean', isCorrect: false },
          { textBn: 'কোনোটিই কমিট হবে না', textEn: 'Neither file can be committed until all files are staged', isCorrect: false },
        ],
      },
    ],
  },

  // 05. git status, git log, .gitignore & git diff
  {
    slug: 'status-log-diff',
    groupKey: 'git-basics',
    sortOrder: 5,
    titleBn: '`git status`, `git log`, `.gitignore` ও `git diff`',
    titleEn: 'git status, git log, .gitignore & git diff',
    shortTitleBn: 'Status, Log ও .gitignore',
    shortTitleEn: 'Status, Log & .gitignore',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কাজ করার সময় রিপোজিটরির ভেতর ঠিক কী অবস্থা চলছে তা না দেখে এগোনো মানে অন্ধকারে গাড়ি চালানো! এজন্য **\`git status\`**, **\`git diff\`**, **\`git log\`** আর অদরকারি বা গোপন ফাইল আড়াল করতে **\`.gitignore\`** ব্যবহার করা হয়।

## ১. \`git status\` ও \`git diff\` দিয়ে অবস্থা দেখা

\`\`\`bash
git status            # কোন ফাইল Modified, Staged বা Untracked তা দেখায়
git status -s         # সংক্ষিপ্ত ও দ্রুত ভিউ
git diff              # আনস্টেজড পরিবর্তনের লাইন-বাই-লাইন পার্থক্য
git diff --staged     # স্টেজ করা ফাইলগুলোতে কী বদলেছে তা দেখায়
git log --oneline -n 5
\`\`\`

## ২. \`.gitignore\` দিয়ে গোপন ও ভারী ফাইল বাদ রাখা

প্রজেক্ট রুটে **\`.gitignore\`** নামের ফাইলে যে ফোল্ডার বা ফাইলের নাম লিখে দেবে, Git সেগুলো কখনো ট্র্যাক করবে না।

\`\`\`bash
# .gitignore ফাইলের উদাহরণ
node_modules/
.env
.env.local
dist/
*.log
.DS_Store
\`\`\`

[[warn]]
গুরুত্বপূর্ণ সিক্রেট Rule: API কী বা ডেটাবেজ পাসওয়ার্ড কখনো \`.env\` থেকে GitHub-এ পুশ কোরো না—প্রজেক্ট শুরুতেই \`.gitignore\` ফাইলে \`.env\` যোগ করে রাখো!
[[/warn]]

## TryIt: \`.gitignore\` প্যাটার্ন টেস্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; margin-bottom: 8px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5f3fc; line-height: 1.5; }
</style>

<input id="pat" value="node_modules/, .env, *.log" />
<button onclick="check()">Run git status</button>
<pre id="out">Click to test which project files Git tracks vs ignores</pre>

<script>
  const files = ['src/app.ts', 'package.json', 'node_modules/react/index.js', '.env', 'debug.log'];
  function matches(file, raw) {
    return raw.split(',').map(s => s.trim()).filter(Boolean).some(p => {
      if (p.endsWith('/')) return file.startsWith(p);
      if (p.startsWith('*.')) return file.endsWith(p.slice(1));
      return file === p || file.split('/').pop() === p;
    });
  }
  function check() {
    const raw = document.getElementById('pat').value;
    const tracked = [], ignored = [];
    files.forEach(f => (matches(f, raw) ? ignored : tracked).push(f));
    document.getElementById('out').textContent =
      'Tracked by Git:\\n  + ' + tracked.join('\\n  + ') +
      '\\n\\nIgnored (.gitignore):\\n  x ' + (ignored.join('\\n  x ') || '(none)');
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Before committing or pushing code, pro developers constantly check what changed and ensure bulky dependencies or private secrets stay out of history. Four tools handle this daily checkup: **\`git status\`**, **\`git diff\`**, **\`git log\`**, and **\`.gitignore\`**.

## 1. Inspecting State & Line-by-Line Changes

\`\`\`bash
git status            # Shows modified, staged, and untracked files
git status -s         # Compact view
git diff              # Line-by-line unstaged changes
git diff --staged     # Diff of what is currently staged for commit
git log --oneline -n 5
\`\`\`

## 2. Keeping Secrets & Heavy Folders Out via \`.gitignore\`

Create a plain text file named **\`.gitignore\`** at your repository root to instruct Git which files and directories should stay untracked forever.

\`\`\`bash
# Standard .gitignore rules
node_modules/
.env
.env.local
dist/
*.log
.DS_Store
\`\`\`

[[warn]]
Never commit \`.env\` files containing API keys or database passwords! Add \`.env\` and \`node_modules/\` to \`.gitignore\` before making your very first commit.
[[/warn]]

## Try It: Live \`.gitignore\` Pattern Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; margin-bottom: 8px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 8px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5f3fc; line-height: 1.5; }
</style>

<input id="pat" value="node_modules/, .env, *.log" />
<button onclick="check()">Run git status</button>
<pre id="out">Click to test which project files Git tracks vs ignores</pre>

<script>
  const files = ['src/app.ts', 'package.json', 'node_modules/react/index.js', '.env', 'debug.log'];
  function matches(file, raw) {
    return raw.split(',').map(s => s.trim()).filter(Boolean).some(p => {
      if (p.endsWith('/')) return file.startsWith(p);
      if (p.startsWith('*.')) return file.endsWith(p.slice(1));
      return file === p || file.split('/').pop() === p;
    });
  }
  function check() {
    const raw = document.getElementById('pat').value;
    const tracked = [], ignored = [];
    files.forEach(f => (matches(f, raw) ? ignored : tracked).push(f));
    document.getElementById('out').textContent =
      'Tracked by Git:\\n  + ' + tracked.join('\\n  + ') +
      '\\n\\nIgnored (.gitignore):\\n  x ' + (ignored.join('\\n  x ') || '(none)');
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'স্টেজিং এরিয়ায় (`git add` করার পর) রাখা ফাইলগুলোতে কী কী লাইন পরিবর্তন হয়েছে তা দেখার কমান্ড কোনটি?',
        questionEn: 'Which command displays the line-by-line diff of changes already staged for your next commit?',
        explanationBn: 'সাধারণ `git diff` আনস্টেজড পরিবর্তন দেখায়, আর `git diff --staged` স্টেজ করা পরিবর্তন দেখায়।',
        explanationEn: '`git diff` compares working tree vs staging, while `git diff --staged` inspects staged changes.',
        options: [
          { textBn: '`git diff --staged`', textEn: '`git diff --staged`', isCorrect: true },
          { textBn: '`git log --ignore`', textEn: '`git log --ignore`', isCorrect: false },
          { textBn: '`git status --diff`', textEn: '`git status --diff`', isCorrect: false },
          { textBn: '`git commit --show`', textEn: '`git commit --show`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রজেক্টের `.env` ও `node_modules/` ফোল্ডার যেন কখনোই GitHub-এ পুশ না হয়, সেজন্য কী ব্যবহার করা হয়?',
        questionEn: 'How do you stop Git from tracking `.env` secrets and `node_modules/`?',
        explanationBn: 'রিপোজিটরি রুটে থাকা `.gitignore` ফাইলে `.env` ও `node_modules/` যোগ করলে Git ফাইলগুলো উপেক্ষা করে।',
        explanationEn: 'Listing `.env` and `node_modules/` inside `.gitignore` keeps them untracked.',
        options: [
          { textBn: '`.gitignore` ফাইলে সেগুলোর নাম যোগ করে', textEn: 'Add those paths to the `.gitignore` file', isCorrect: true },
          { textBn: 'ফাইলগুলোর নাম ছোট হাতের অক্ষরে লিখে', textEn: 'Rename the files to lowercase', isCorrect: false },
          { textBn: 'শুধু `git log` কমান্ড চালিয়ে', textEn: 'Run `git log` before pushing', isCorrect: false },
          { textBn: '`.git` ফোল্ডার ডিলিট করে', textEn: 'Delete the `.git` folder', isCorrect: false },
        ],
      },
    ],
  },
]
