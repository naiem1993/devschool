import type { GitChapterDef } from './types'

export const GIT_BATCH_03: GitChapterDef[] = [
  // 11. Clean History with git rebase & Interactive Squash
  {
    slug: 'rebase-squash',
    groupKey: 'git-pro',
    sortOrder: 11,
    titleBn: 'পরিচ্ছন্ন ইতিহাস: \`git rebase\` ও Interactive Squash',
    titleEn: 'Clean History with git rebase & Interactive Squash',
    shortTitleBn: 'Rebase ও Squash',
    shortTitleEn: 'Rebase & Squash',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি ফিচার বানানোর সময় অনেক সময় আমরা ১০টা ছোট ছোট \`"wip"\`, \`"fix typo"\`, \`"again fix"\` কমিট করে ফেলি। Pull Request খোলার আগে এই এলোমেলো কমিটগুলোকে একটি পরিচ্ছন্ন কমিটে গুছিয়ে নেওয়া এবং ব্রাঞ্চের বেস আপডেট করার সেরা উপায় হলো **\`git rebase\`**।

## \`git merge\` বনাম \`git rebase\`

- **\`git merge main\`**: পুরোনো ইতিহাসের সাথে নতুন একটি জংশন (merge commit) যোগ করে—ইতিহাস অক্ষুণ্ণ রাখে।
- **\`git rebase main\`**: তোমার ফিচার ব্রাঞ্চের কমিটগুলো তুলে নিয়ে \`main\`-এর একদম মাথার ওপর একের পর এক সাজিয়ে দেয়, ফলে ইতিহাস থাকে সরলরেখার মতো সোজা!

\`\`\`bash
# ১. ফিচার ব্রাঞ্চে থেকে মূল main-এর লেটেস্ট কোডের ওপর রিব্যাস করো
git switch feat/profile
git rebase main

# ২. শেষ ৩টি লোকাল কমিট একসাথে Squash (১টি পরিচ্ছন্ন কমিটে মার্জ) করো
git rebase -i HEAD~3
\`\`\`

\`\`\`text
# ইন্টারঅ্যাক্টিভ এডিটরে pick বদলে squash (বা s) লিখলেই কাজ শেষ:
pick a12f01d feat: build profile avatar upload
squash 4b9e220 wip: fix button margin
squash 9c0d118 fix typo in label
\`\`\`

[[warn]]
**Golden Rule of Rebasing:** কখনোই শেয়ার্ড \`main\` বা অন্য ডেভেলপার যে ব্রাঞ্চে কাজ করছে সেই ব্রাঞ্চে \`rebase\` চালাবে না! রিবেস কেবল তোমার নিজের প্রাইভেট ফিচার ব্রাঞ্চেই (PR মার্জের আগে) চালাবে।
[[/warn]]

## TryIt: ইন্টারঅ্যাক্টিভ Rebase ও Squash প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.sec { background: #334155; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<div class="btns">
  <button onclick="squashCommits()">git rebase -i HEAD~3 (Squash)</button>
  <button class="sec" onclick="resetLog()">Reset Log</button>
</div>
<pre id="out"></pre>

<script>
  const raw = [
    '9c0d118 fix typo',
    '4b9e220 wip margin',
    'a12f01d feat: build profile card',
    '0d118ab (main) chore: setup theme'
  ];
  function resetLog() {
    document.getElementById('out').textContent = 'Messy feature history (4 commits):\\n' + raw.join('\\n');
  }
  function squashCommits() {
    document.getElementById('out').textContent =
      'Clean PR-ready history after squash (2 commits):\\n' +
      'f88e310 (HEAD -> feat/profile) feat: build profile card\\n' +
      '0d118ab (main) chore: setup theme';
  }
  resetLog();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `While building a feature, saving rapid checkpoints like \`"wip"\`, \`"fix lint"\`, and \`"oops missed semicolon"\` is completely normal. Before opening a Pull Request for review, **\`git rebase\`** lets you replay your branch cleanly on top of updated \`main\` and squash noisy commits into one crystal-clear milestone.

## \`git merge\` vs \`git rebase\`

- **\`git merge main\`**: Joins branches with a non-linear merge commit while preserving exact timestamps.
- **\`git rebase main\`**: Replays your feature commits sequentially onto the tip of \`main\`, producing a tidy linear history.

\`\`\`bash
# Replay feat/profile onto latest main
git switch feat/profile
git rebase main

# Combine the last 3 local commits interactively
git rebase -i HEAD~3
\`\`\`

\`\`\`text
# Inside the interactive editor, keep the first commit and squash the rest:
pick a12f01d feat: build profile avatar upload
squash 4b9e220 wip: fix button margin
squash 9c0d118 fix typo in label
\`\`\`

[[warn]]
**The Golden Rule of Rebasing:** Never rebase commits that teammates have already pulled onto a shared branch like \`main\`. Use rebase strictly to tidy your own local feature branch prior to pushing or updating a PR.
[[/warn]]

## Try It: Commit Squash Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.sec { background: #334155; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<div class="btns">
  <button onclick="squashCommits()">git rebase -i HEAD~3 (Squash)</button>
  <button class="sec" onclick="resetLog()">Reset Log</button>
</div>
<pre id="out"></pre>

<script>
  const raw = [
    '9c0d118 fix typo',
    '4b9e220 wip margin',
    'a12f01d feat: build profile card',
    '0d118ab (main) chore: setup theme'
  ];
  function resetLog() {
    document.getElementById('out').textContent = 'Messy feature history (4 commits):\\n' + raw.join('\\n');
  }
  function squashCommits() {
    document.getElementById('out').textContent =
      'Clean PR-ready history after squash (2 commits):\\n' +
      'f88e310 (HEAD -> feat/profile) feat: build profile card\\n' +
      '0d118ab (main) chore: setup theme';
  }
  resetLog();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিজের ফিচার ব্রাঞ্চের শেষ ৪টি ছোট কমিটকে একত্র করে একটি পরিষ্কার কমিট বানানোর কমান্ড কোনটি?',
        questionEn: 'Which command launches interactive rebasing to combine the last 4 commits cleanly?',
        explanationBn: '`git rebase -i HEAD~4` ইন্টারঅ্যাক্টিভ লিস্ট খোলে যেখানে `squash` বা `s` লিখে একাধিক কমিট একত্র করা যায়।',
        explanationEn: '`git rebase -i HEAD~4` opens an interactive prompt where you can mark commits with `squash`.',
        options: [
          { textBn: '`git rebase -i HEAD~4`', textEn: '`git rebase -i HEAD~4`', isCorrect: true },
          { textBn: '`git commit --squash-4`', textEn: '`git commit --squash-4`', isCorrect: false },
          { textBn: '`git merge -4`', textEn: '`git merge -4`', isCorrect: false },
          { textBn: '`git log --clean 4`', textEn: '`git log --clean 4`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'শেয়ার্ড `main` ব্রাঞ্চে কখনো `git rebase` করা উচিত নয় কেন?',
        questionEn: 'Why should you avoid running `git rebase` on commits already pushed to a shared `main` branch?',
        explanationBn: 'রিবেস পুরোনো কমিটগুলোর হ্যাশ বদলে নতুন ইতিহাস লেখে—ফলে টিমমেটদের লোকাল কপির সাথে তীব্র সিঙ্ক কনফ্লিক্ট তৈরি হয়।',
        explanationEn: 'Rebasing rewrites commit hashes, which breaks branch tracking and causes conflicts for every teammate.',
        options: [
          { textBn: 'রিবেস কমিট হ্যাশ নতুন করে লেখে, ফলে টিমমেটদের হিস্ট্রির সাথে কনফ্লিক্ট হয়', textEn: 'It rewrites commit hashes and diverges from teammates’ local copies', isCorrect: true },
          { textBn: '`main` ব্রাঞ্চে কোনো কোড এডিট করা নিষিদ্ধ বলে', textEn: 'Git refuses to read commits on `main`', isCorrect: false },
          { textBn: 'এটি `.gitignore` ফাইল মুছে দেয়', textEn: 'It erases `.gitignore` patterns automatically', isCorrect: false },
          { textBn: 'রিবেস করলে রিমোট সার্ভার বন্ধ হয়ে যায়', textEn: 'It disables remote fetching permanently', isCorrect: false },
        ],
      },
    ],
  },

  // 12. git stash, cherry-pick & Release Tags
  {
    slug: 'stash-cherrypick-tags',
    groupKey: 'git-pro',
    sortOrder: 12,
    titleBn: '\`git stash\`, \`cherry-pick\` ও Release Tags',
    titleEn: 'git stash, cherry-pick & Release Tags (v1.0.0)',
    shortTitleBn: 'Stash, Cherry-Pick ও Tags',
    shortTitleEn: 'Stash, Cherry-Pick & Tags',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি \`feat/checkout\` ব্রাঞ্চে অর্ধেক কোড লিখেছ—এখনো কমিট করার মতো তৈরি হয়নি। হঠাৎ জরুরি প্রোডাকশন বাগ ঠিক করতে তোমাকে \`main\` ব্রাঞ্চে যেতে হচ্ছে! এ অবস্থায় কাজ না হারিয়ে সাময়িকভাবে ড্রয়ারে তুলে রাখার কমান্ড হলো **\`git stash\`**।

## ১. \`git stash\` — অসমাপ্ত কাজ তুলে রাখা ও ফেরানো

\`\`\`bash
# ১. বর্তমান আনকমিটেড পরিবর্তন পরিষ্কারভাবে লুকিয়ে রাখো
git stash push -m "wip checkout validation"

# ২. ড্রয়ারে জমানো কাজের তালিকা দেখো
git stash list

# ৩. কাজ শেষে ফিরে এসে শেষ স্ট্যাশটি ফিরিয়ে আনো ও তালিকা থেকে মুছে দাও
git stash pop
\`\`\`

## ২. \`git cherry-pick\` ও ভার্সন রিলিজ ট্যাগ (\`git tag\`)

- **\`git cherry-pick <hash>\`**: অন্য ব্রাঞ্চের পুরো কোড মার্জ না করে শুধু **নির্দিষ্ট একটি দরকারি কমিট** বর্তমান ব্রাঞ্চে কপি করে আনে।
- **\`git tag\`**: অ্যাপের বড় কোনো রিলিজ মাইলফলক (\`v1.0.0\`) স্থায়ীভাবে চিহ্নিত করে রাখে।

\`\`\`bash
# নির্দিষ্ট একটি হটফিক্স কমিট শুধু current ব্রাঞ্চে আনা
git cherry-pick 7d3a91c

# সেমান্টিক ভার্সন ট্যাগ তৈরি ও GitHub-এ পাঠানো
git tag -a v1.0.0 -m "First stable production release"
git push origin v1.0.0
\`\`\`

[[tip]]
সব সময় **\`git stash push -m "meaningful note"\`** দিয়ে নাম লিখে স্ট্যাশ রাখবে—তাহলে সপ্তাহখানেক পর \`git stash list\` দেখে সহজেই চিনতে পারবে কোন ড্রয়ারে কী আছে!
[[/tip]]

## TryIt: Stash Drawer ও Release Tag সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<div class="btns">
  <button class="alt" onclick="doStash()">git stash push</button>
  <button class="alt" onclick="doPop()">git stash pop</button>
  <button onclick="addTag()">git tag v1.0.0</button>
</div>
<pre id="out"></pre>

<script>
  let working = 'checkout.ts (unsaved WIP)';
  const stash = [];
  const tags = [];
  function render(msg) {
    document.getElementById('out').textContent =
      msg +
      '\\nWorking Tree: ' + (working || 'clean!') +
      '\\nStash Stack : ' + (stash.length ? stash.join(', ') : '(empty)') +
      '\\nRelease Tags: ' + (tags.length ? tags.join(', ') : '(none)');
  }
  function doStash() {
    if (!working) { render('Nothing dirty to stash.'); return; }
    stash.unshift('stash@{0}: ' + working);
    working = '';
    render('Saved edits cleanly! Safe to switch branch.');
  }
  function doPop() {
    if (!stash.length) { render('Stash stack is empty.'); return; }
    stash.shift();
    working = 'checkout.ts (restored WIP)';
    render('Restored stashed edits to working tree.');
  }
  function addTag() {
    if (!tags.includes('v1.0.0')) tags.push('v1.0.0');
    render('Tagged current commit as v1.0.0!');
  }
  render('Current repo workspace:');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Halfway through a feature, a production bug demands your attention on \`main\` right away—but your current edits are far too messy to commit. **\`git stash\`** tucks uncommitted work onto a clean temporary shelf so you can switch branches without losing a single line.

## 1. Shelving & Restoring Work with \`git stash\`

\`\`\`bash
# Save uncommitted changes cleanly with a helpful note
git stash push -m "wip checkout validation"

# Inspect saved stash entries
git stash list

# Re-apply the newest stash and drop it from the stack
git stash pop
\`\`\`

## 2. Surgical Copies (\`cherry-pick\`) & Version Tags

- **\`git cherry-pick <hash>\`**: Pulls a single bugfix commit from another branch without merging the entire unready branch.
- **\`git tag\`**: Bookmarks permanent release milestones like \`v1.0.0\` directly on a commit.

\`\`\`bash
# Apply one specific fix commit onto your current branch
git cherry-pick 7d3a91c

# Create an annotated release tag and push it to GitHub
git tag -a v1.0.0 -m "First stable production release"
git push origin v1.0.0
\`\`\`

[[tip]]
Always label stashes with \`git stash push -m "..."\`. When you check \`git stash list\` days later, clear labels save you from guessing what \`stash@{2}\` contains!
[[/tip]]

## Try It: Stash Shelf & Tag Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  button.alt { background: #0284c7; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>

<div class="btns">
  <button class="alt" onclick="doStash()">git stash push</button>
  <button class="alt" onclick="doPop()">git stash pop</button>
  <button onclick="addTag()">git tag v1.0.0</button>
</div>
<pre id="out"></pre>

<script>
  let working = 'checkout.ts (unsaved WIP)';
  const stash = [];
  const tags = [];
  function render(msg) {
    document.getElementById('out').textContent =
      msg +
      '\\nWorking Tree: ' + (working || 'clean!') +
      '\\nStash Stack : ' + (stash.length ? stash.join(', ') : '(empty)') +
      '\\nRelease Tags: ' + (tags.length ? tags.join(', ') : '(none)');
  }
  function doStash() {
    if (!working) { render('Nothing dirty to stash.'); return; }
    stash.unshift('stash@{0}: ' + working);
    working = '';
    render('Saved edits cleanly! Safe to switch branch.');
  }
  function doPop() {
    if (!stash.length) { render('Stash stack is empty.'); return; }
    stash.shift();
    working = 'checkout.ts (restored WIP)';
    render('Restored stashed edits to working tree.');
  }
  function addTag() {
    if (!tags.includes('v1.0.0')) tags.push('v1.0.0');
    render('Tagged current commit as v1.0.0!');
  }
  render('Current repo workspace:');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্রাঞ্চের পুরো কাজ মার্জ না করে অন্য ব্রাঞ্চ থেকে শুধু একটি নির্দিষ্ট কমিট বর্তমান ব্রাঞ্চে আনার কমান্ড কোনটি?',
        questionEn: 'Which command copies a single specific commit from another branch into your current branch?',
        explanationBn: '`git cherry-pick <hash>` নির্দিষ্ট একটি কমিটের পরিবর্তন বর্তমান ব্রাঞ্চে প্রয়োগ করে।',
        explanationEn: '`git cherry-pick <hash>` applies just that chosen commit onto your active branch.',
        options: [
          { textBn: '`git cherry-pick <hash>`', textEn: '`git cherry-pick <hash>`', isCorrect: true },
          { textBn: '`git stash pop`', textEn: '`git stash pop`', isCorrect: false },
          { textBn: '`git merge --one`', textEn: '`git merge --one`', isCorrect: false },
          { textBn: '`git clone --commit`', textEn: '`git clone --commit`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সর্বশেষ স্ট্যাশ করা কোডটি বর্তমান ওয়ার্কিং ট্রি-তে ফিরিয়ে এনে স্ট্যাশের তালিকা থেকে মুছে ফেলার কমান্ড কোনটি?',
        questionEn: 'Which command restores the newest stashed work and removes it from the stash stack?',
        explanationBn: '`git stash pop` পরিবর্তন ফিরিয়ে এনে স্ট্যাশ এন্ট্রি মুছে ফেলে (আর শুধু `apply` কপি রাখে)।',
        explanationEn: '`git stash pop` applies the latest stash and removes it from the stack.',
        options: [
          { textBn: '`git stash pop`', textEn: '`git stash pop`', isCorrect: true },
          { textBn: '`git stash list`', textEn: '`git stash list`', isCorrect: false },
          { textBn: '`git stash init`', textEn: '`git stash init`', isCorrect: false },
          { textBn: '`git tag pop`', textEn: '`git tag pop`', isCorrect: false },
        ],
      },
    ],
  },

  // 13. GitHub Issues, Branch Protection & Actions CI Basics
  {
    slug: 'github-actions-ci',
    groupKey: 'git-pro',
    sortOrder: 13,
    titleBn: 'GitHub Issues, Branch Protection ও Actions CI',
    titleEn: 'GitHub Issues, Branch Protection & Actions CI Basics',
    shortTitleBn: 'Issues, Protection ও CI',
    shortTitleEn: 'Issues, Rules & CI',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বড় টিমে কোড নিরাপদ রাখতে শুধু মুখের কথা যথেষ্ট নয়—স্বয়ংক্রিয় নিয়ম দরকার! **GitHub Issues**, **Branch Protection Rules**, আর **GitHub Actions (CI)** মিলে নিশ্চিত করে যে কোনো ভাঙা কোড বা অটেস্টেড পরিবর্তন যেন \`main\` ব্রাঞ্চে ঢুকতে না পারে।

## ১. Branch Protection ও PR-এর সাথে Issue লিংক করা

- **Branch Protection (\`main\`)**: সরাসরি \`main\`-এ পুশ বন্ধ করে দেয়; প্রতিটি পরিবর্তন অবশ্যই Pull Request এবং অন্তত ১ জন টিমমেটের অ্যাপ্রুভালের মাধ্যমে আসতে হয়।
- **Issue Keywords**: PR বর্ণনায় \`Closes #42\` বা \`Fixes #18\` লিখলে ওই PR মার্জ হওয়ার সাথে সাথে GitHub স্বয়ংক্রিয়ভাবে #42 নম্বর Issue বন্ধ করে দেয়!

## ২. GitHub Actions দিয়ে অটোমেটিক টেস্ট ও বিল্ড (CI)

প্রজেক্টের \`.github/workflows/ci.yml\` ফাইলে একটি ছোট YAML ওয়ার্কফ্লো রাখলে প্রতিটি Push বা Pull Request-এ GitHub ক্লাউড সার্ভারে স্বয়ংক্রিয়ভাবে \`lint\`, \`test\` ও \`build\` চালিয়ে সবুজ টিক চিহ্ন দেয়।

\`\`\`yaml
# .github/workflows/ci.yml
name: CI Checks
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint && npm test && npm run build
\`\`\`

[[important]]
যদি CI পাইপলাইনে লাল ক্রস (❌) আসে, তাহলে PR মার্জ না করে আগে এরর ফিক্স করো—এটাই টিমের প্রোডাকশন স্থিতিশীল রাখার সবচেয়ে সহজ নিয়ম।
[[/important]]

## TryIt: সিমুলেটেড GitHub Actions CI পাইপলাইন

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #16a34a; color: #fff; font-weight: 700; cursor: pointer; }
  button.fail { background: #dc2626; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5f3fc; line-height: 1.5; }
</style>

<div class="btns">
  <button onclick="runCI(true)">Run PR Checks (Clean Code)</button>
  <button class="fail" onclick="runCI(false)">Run PR Checks (Type Error)</button>
</div>
<pre id="out">Click to run .github/workflows/ci.yml on PR #14</pre>

<script>
  function runCI(ok) {
    if (ok) {
      document.getElementById('out').textContent =
        '[PASS] Checkout repo\\n[PASS] npm ci\\n[PASS] npm run lint\\n[PASS] npm test (34/34)\\n[PASS] npm run build\\nStatus: All checks passed -> PR ready to merge!';
    } else {
      document.getElementById('out').textContent =
        '[PASS] Checkout repo\\n[PASS] npm ci\\n[FAIL] npm run lint -> Unused import in auth.ts\\nStatus: Merge blocked by Branch Protection rules!';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real engineering teams rely on automated guardrails instead of hoping nobody forgets to run tests. Combining **GitHub Issues**, **Branch Protection Rules**, and **GitHub Actions CI** ensures broken builds never slip into \`main\`.

## 1. Branch Protection & Linking Issues

- **Branch Protection**: Blocks direct \`git push\` to \`main\`, requiring Pull Requests, peer reviews, and passing status checks before merging.
- **Auto-Closing Issues**: Adding \`Closes #42\` or \`Fixes #18\` inside a PR description tells GitHub to close that issue the moment the PR merges.

## 2. Automating Lint, Tests & Build in \`.github/workflows/\`

Placing a YAML workflow inside \`.github/workflows/ci.yml\` tells GitHub to spin up a fresh runner on every push or PR and report pass/fail badges directly inside your Pull Request.

\`\`\`yaml
# .github/workflows/ci.yml
name: CI Checks
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint && npm test && npm run build
\`\`\`

[[important]]
Always inspect failing CI logs directly in the PR Checks tab instead of bypassing rules—that automated check catches environment bugs your local laptop often masks.
[[/important]]

## Try It: GitHub Actions CI Runner Preview

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #16a34a; color: #fff; font-weight: 700; cursor: pointer; }
  button.fail { background: #dc2626; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #a5f3fc; line-height: 1.5; }
</style>

<div class="btns">
  <button onclick="runCI(true)">Run PR Checks (Clean Code)</button>
  <button class="fail" onclick="runCI(false)">Run PR Checks (Type Error)</button>
</div>
<pre id="out">Click to run .github/workflows/ci.yml on PR #14</pre>

<script>
  function runCI(ok) {
    if (ok) {
      document.getElementById('out').textContent =
        '[PASS] Checkout repo\\n[PASS] npm ci\\n[PASS] npm run lint\\n[PASS] npm test (34/34)\\n[PASS] npm run build\\nStatus: All checks passed -> PR ready to merge!';
    } else {
      document.getElementById('out').textContent =
        '[PASS] Checkout repo\\n[PASS] npm ci\\n[FAIL] npm run lint -> Unused import in auth.ts\\nStatus: Merge blocked by Branch Protection rules!';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'GitHub Actions ওয়ার্কফ্লো ফাইল (যেমন `ci.yml`) রিপোজিটরির কোন ফোল্ডারের ভেতর রাখতে হয়?',
        questionEn: 'In which folder must GitHub Actions workflow YAML files live so GitHub detects them?',
        explanationBn: 'GitHub স্বয়ংক্রিয়ভাবে `.github/workflows/` ডিরেক্টরির ভেতরের `.yml` বা `.yaml` ফাইলগুলো চালায়।',
        explanationEn: 'GitHub Actions automatically reads workflow YAML files stored inside `.github/workflows/`.',
        options: [
          { textBn: '`.github/workflows/`', textEn: '`.github/workflows/`', isCorrect: true },
          { textBn: '`.git/actions/`', textEn: '`.git/actions/`', isCorrect: false },
          { textBn: '`src/ci/`', textEn: '`src/ci/`', isCorrect: false },
          { textBn: '`node_modules/ci/`', textEn: '`node_modules/ci/`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Pull Request মার্জ হওয়ার সাথে সাথে #25 নম্বর GitHub Issue অটো-বন্ধ করতে PR-এর বিবরণে কী লেখা হয়?',
        questionEn: 'Which phrase inside a PR description automatically closes Issue #25 upon merging?',
        explanationBn: '`Closes #25` বা `Fixes #25` কীওয়ার্ড লিখলে PR মার্জের মুহূর্তে ইস্যুটি স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যায়।',
        explanationEn: 'Keywords like `Closes #25` or `Fixes #25` link the PR and auto-close the issue once merged.',
        options: [
          { textBn: '`Closes #25` বা `Fixes #25`', textEn: '`Closes #25` or `Fixes #25`', isCorrect: true },
          { textBn: '`Ignore #25`', textEn: '`Ignore #25`', isCorrect: false },
          { textBn: '`Tag #25`', textEn: '`Tag #25`', isCorrect: false },
          { textBn: '`Branch #25`', textEn: '`Branch #25`', isCorrect: false },
        ],
      },
    ],
  },

  // 14. Conventional Commits, Feature Branches & Security (.env)
  {
    slug: 'team-workflows-best-practices',
    groupKey: 'git-pro',
    sortOrder: 14,
    titleBn: 'Conventional Commits, টিম ওয়ার্কফ্লো ও সিকিউরিটি',
    titleEn: 'Conventional Commits, Feature Branches & Security (.env)',
    shortTitleBn: 'বেস্ট প্র্যাকটিস ও সিকিউরিটি',
    shortTitleEn: 'Best Practices & Security',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সিনিয়র ডেভেলপারদের রিপোজিটরি দেখলেই বোঝা যায়—কমিট মেসেজ গোছানো, ব্রাঞ্চগুলো ছোট এবং কোনো সিক্রেট কী কখনো ইতিহাসে ফাঁস হয়নি। প্রতিদিন মানার মতো তিনটি মূল নিয়ম হলো **Conventional Commits**, ছোট ফোকাসড PR, এবং কঠোর সিক্রেট নিরাপত্তা।

## ১. Conventional Commits ফরম্যাট

কমিট মেসেজের শুরুতে ছোট একটা প্রিফিক্স দিলে চট করে বোঝা যায় পরিবর্তনটি নতুন ফিচার নাকি বাগফিক্স:

| প্রিফিক্স | কখন লিখবে | উদাহরণ |
| --- | --- | --- |
| \`feat:\` | নতুন কোনো ফিচার বা UI যোগ করলে | \`feat: add dark theme toggle\` |
| \`fix:\` | কোনো বাগ ঠিক করলে | \`fix: validate empty email input\` |
| \`docs:\` | README বা ডকুমেন্টেশন বদলালে | \`docs: update local setup steps\` |
| \`chore:\` / \`refactor:\` | প্যাকেজ আপডেট বা কোড পরিষ্কার করলে | \`refactor: simplify auth helper\` |

## ২. ভুলে \`.env\` পুশ করে ফেললে করণীয়

\`\`\`bash
# ১. শুধু Git ট্র্যাকিং থেকে .env সরাও (কম্পিউটারের ফাইল অক্ষত রেখে)
git rm --cached .env

# ২. .gitignore ফাইলে .env যোগ করে কমিট দাও
echo ".env" >> .gitignore
git add .gitignore
git commit -m "chore: stop tracking .env file"
\`\`\`

[[warn]]
কমিট ইতিহাস থেকে \`.env\` সরালেও ধরে নাও বটগুলো ইতিমধ্যেই GitHub-এর পাবলিক কমিট পড়ে ফেলেছে! তাই ভুলে কোনো API Key পুশ হয়ে গেলে সবার আগে ওই কী-টা প্রোভাইডার ড্যাশবোর্ড থেকে **রোটেশন (Revoke & Regenerate)** করবে।
[[/warn]]

## TryIt: Conventional Commit বিল্ডার ও ভ্যালিডেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  select, input { background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  input { flex: 1; min-width: 150px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<div class="row">
  <select id="kind">
    <option value="feat">feat</option>
    <option value="fix">fix</option>
    <option value="docs">docs</option>
    <option value="refactor">refactor</option>
    <option value="chore">chore</option>
  </select>
  <input id="desc" value="prevent duplicate cart submission" />
  <button onclick="buildMsg()">Format Commit</button>
</div>
<pre id="out"></pre>

<script>
  function buildMsg() {
    const k = document.getElementById('kind').value;
    const d = document.getElementById('desc').value.trim() || 'update implementation';
    document.getElementById('out').textContent = 'git commit -m "' + k + ': ' + d + '"';
  }
  buildMsg();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `You can spot a disciplined engineering team within ten seconds of opening \`git log\`: readable **Conventional Commits**, focused single-purpose branches, and zero leaked API secrets in history.

## 1. Writing Readable Conventional Commits

Prefixing commit subjects with standardized verbs makes release changelogs and history scans effortless:

| Prefix | Meaning | Example |
| --- | --- | --- |
| \`feat:\` | Adds a new user-facing capability | \`feat: add dark theme toggle\` |
| \`fix:\` | Patches a bug or edge case | \`fix: validate empty email input\` |
| \`docs:\` | Updates docs or README files | \`docs: add env setup guide\` |
| \`chore:\` / \`refactor:\` | Maintenance or code cleanup | \`refactor: simplify auth helper\` |

## 2. Untracking an Accidentally Committed \`.env\` File

\`\`\`bash
# Untrack .env from Git while keeping your local copy on disk
git rm --cached .env

# Ensure .gitignore protects it going forward
echo ".env" >> .gitignore
git add .gitignore
git commit -m "chore: untrack .env secrets file"
\`\`\`

[[warn]]
Automated scanners scrape public GitHub commits within seconds! If a secret API key ever touches GitHub—even for one commit—**revoke and rotate that key immediately** at your provider rather than relying solely on removing the commit.
[[/warn]]

## Try It: Conventional Commit Formatter

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  select, input { background: #020617; border: 1px solid #334155; color: #f8fafc; padding: 6px 8px; border-radius: 6px; font-family: monospace; font-size: 12px; }
  input { flex: 1; min-width: 150px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>

<div class="row">
  <select id="kind">
    <option value="feat">feat</option>
    <option value="fix">fix</option>
    <option value="docs">docs</option>
    <option value="refactor">refactor</option>
    <option value="chore">chore</option>
  </select>
  <input id="desc" value="prevent duplicate cart submission" />
  <button onclick="buildMsg()">Format Commit</button>
</div>
<pre id="out"></pre>

<script>
  function buildMsg() {
    const k = document.getElementById('kind').value;
    const d = document.getElementById('desc').value.trim() || 'update implementation';
    document.getElementById('out').textContent = 'git commit -m "' + k + ': ' + d + '"';
  }
  buildMsg();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কম্পিউটার থেকে ফাইল না মুছেই কেবল Git ট্র্যাকিং থেকে `.env` ফাইলটি সরিয়ে ফেলার কমান্ড কোনটি?',
        questionEn: 'Which command removes `.env` from Git tracking while keeping the file untouched on your disk?',
        explanationBn: '`git rm --cached .env` কেবল Git ইনডেক্স থেকে ফাইলটি সরায় কিন্তু লোকাল ফাইল ডিলিট করে না।',
        explanationEn: '`git rm --cached .env` untracks the file in Git without deleting your local copy.',
        options: [
          { textBn: '`git rm --cached .env`', textEn: '`git rm --cached .env`', isCorrect: true },
          { textBn: '`git rm -f .env`', textEn: '`git rm -f .env`', isCorrect: false },
          { textBn: '`git stash .env`', textEn: '`git stash .env`', isCorrect: false },
          { textBn: '`git push --delete .env`', textEn: '`git push --delete .env`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'যদি কোনো পাবলিক GitHub রিপোজিটরিতে ভুলে API Key পুশ হয়ে যায়, তবে সবচেয়ে জরুরি প্রথম কাজ কী?',
        questionEn: 'If you accidentally push a private API key to a public GitHub repo, what is the critical first step?',
        explanationBn: 'কমিট মুছলেও পাবলিক কী ফাঁস হয়ে যায়; তাই সবার আগে প্রোভাইডার ড্যাশবোর্ড থেকে কী-টা revoke করে নতুন কী (rotate) তৈরি করতে হয়।',
        explanationEn: 'Assume leaked public keys are compromised—revoke and rotate the key at the API provider immediately.',
        options: [
          { textBn: 'প্রোভাইডার ড্যাশবোর্ড থেকে কী-টা বাতিল করে নতুন কী জেনারেট (Rotate) করা', textEn: 'Revoke and rotate the leaked key immediately at your provider', isCorrect: true },
          { textBn: 'শুধু `.gitignore` ফাইলে ফাইলটি যোগ করে চুপ থাকা', textEn: 'Just add `.env` to `.gitignore` and ignore it', isCorrect: false },
          { textBn: 'কম্পিউটারের লোকাল ব্রাঞ্চ ডিলিট করে দেওয়া', textEn: 'Delete your local feature branch', isCorrect: false },
          { textBn: '`git log --hide` চালানো', textEn: 'Run `git log --hide`', isCorrect: false },
        ],
      },
    ],
  },

  // 15. Capstone: Full Branch -> Commit -> PR Collaboration Workflow (Single-Page Capstone)
  {
    slug: 'open-source-pr-project',
    groupKey: 'git-pro',
    sortOrder: 15,
    isSinglePage: true,
    titleBn: 'ক্যাপস্টোন: পূর্ণাঙ্গ Branch → Commit → PR ওয়ার্কফ্লো',
    titleEn: 'Capstone: Full Branch → Commit → PR Collaboration Workflow',
    shortTitleBn: 'PR ক্যাপস্টোন প্রজেক্ট',
    shortTitleEn: 'Open-Source PR Capstone',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `তুমি একদম শুরু থেকে টিম ওয়ার্কফ্লোর সব কৌশল শিখে ফেলেছ! এখন সবগুলো ধাপ একসুতোয় গেঁথে একটি **প্রোডাকশন-মানের Open-Source Pull Request ক্যাপস্টোন** শেষ থেকে শুরু পর্যন্ত পরিচালনা করো।

## সম্পূর্ণ এন্ড-টু-এন্ড ওয়ার্কফ্লো (৭ ধাপ)

1. **Fork & Clone**: মূল রিপোজিটরি ফর্ক করে লোকাল কম্পিউটারে \`git clone\` করো এবং \`upstream\` রিমোট যুক্ত করো।
2. **Sync & Branch**: \`main\` আপডেট করে \`git switch -c feat/search-shortcut\` নামে পরিষ্কার ব্রাঞ্চ খোলো।
3. **Protect & Edit**: \`.gitignore\` যাচাই করে শুধু প্রয়োজনীয় ফাইল এডিট করো।
4. **Stage & Conventional Commit**: \`git status\` ও \`git diff --staged\` দেখে \`feat: add Ctrl+K search shortcut\` মেসেজে কমিট করো।
5. **Rebase & Push**: \`git pull --rebase upstream main\` দিয়ে সিঙ্ক করে \`git push -u origin feat/search-shortcut\` চালাও।
6. **Open PR & Link Issue**: GitHub-এ PR খুলে বর্ণনায় \`Closes #42\` লিখো এবং CI চেক সবুজ হওয়ার পর রিভিউয়ের অপেক্ষা করো।
7. **Post-Merge Cleanup**: PR মার্জ হলে \`git switch main\`, \`git pull upstream main\`, এবং \`git branch -d feat/search-shortcut\` চালাও!

\`\`\`bash
# ক্যাপস্টোন সম্পূর্ণ কমান্ড ব্লুপ্রিন্ট
git clone https://github.com/your-user/devschool-app.git
cd devschool-app
git remote add upstream https://github.com/devschool-org/devschool-app.git

git switch -c feat/search-shortcut
git add components/SearchModal.tsx
git commit -m "feat: add Ctrl+K search shortcut"

git fetch upstream && git rebase upstream/main
git push -u origin feat/search-shortcut
\`\`\`

[[solution]]
**PR মার্জ হওয়ার পর লোকাল রিপো পরিষ্কার রাখার চূড়ান্ত কমান্ড:**

\`\`\`bash
git switch main
git pull upstream main
git push origin main
git branch -d feat/search-shortcut
\`\`\`
[[/solution]]

## TryIt: পূর্ণাঙ্গ Open-Source PR মিশন সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; font-size: 11px; }
  button.done { background: #16a34a; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="btns">
  <button id="b0" onclick="step(0)">1. Clone + Upstream</button>
  <button id="b1" onclick="step(1)">2. Feature Branch</button>
  <button id="b2" onclick="step(2)">3. Stage + Commit</button>
  <button id="b3" onclick="step(3)">4. Push + Open PR</button>
  <button id="b4" onclick="step(4)">5. Cleanup After Merge</button>
</div>
<pre id="out">Follow steps 1 -> 5 to ship your capstone Pull Request!</pre>

<script>
  const msgs = [
    '$ git clone fork-url && git remote add upstream main-url\\n-> Local clone & upstream remote connected.',
    '$ git switch -c feat/search-shortcut\\n-> Working safely in isolated feature branch.',
    '$ git add SearchModal.tsx && git commit -m "feat: add Ctrl+K shortcut"\\n-> Conventional commit saved cleanly.',
    '$ git push -u origin feat/search-shortcut\\n-> PR #101 opened with "Closes #42" | CI checks: PASS!',
    '$ git switch main && git pull upstream main && git branch -d feat/search-shortcut\\n-> Capstone complete! Main synced & feature branch cleaned.'
  ];
  let curr = -1;
  function step(i) {
    if (i > curr + 1) {
      document.getElementById('out').textContent = 'Follow the sequence! Complete step ' + (curr + 2) + ' first.';
      return;
    }
    curr = Math.max(curr, i);
    document.getElementById('b' + i).classList.add('done');
    document.getElementById('out').textContent = msgs[i];
  }
</script>
\`\`\`

## ক্যাপস্টোন যাচাই কুইজ

[[quiz]]`,
    contentEn: `You now have every piece of the Git & GitHub puzzle. In this final capstone, put the complete team workflow together—from forking an upstream repository to shipping a clean Pull Request and tidying local branches after merge.

## Complete 7-Step Collaboration Blueprint

1. **Fork & Clone**: Fork the project on GitHub, \`git clone\` your fork locally, and register \`upstream\`.
2. **Sync & Branch**: Update \`main\` and create a focused branch like \`git switch -c feat/search-shortcut\`.
3. **Verify Hygiene**: Double-check \`.gitignore\` before editing project files.
4. **Stage & Commit**: Review \`git diff --staged\` and save a Conventional Commit (\`feat: add Ctrl+K search shortcut\`).
5. **Rebase & Push**: Rebase onto \`upstream/main\` if needed, then \`git push -u origin feat/search-shortcut\`.
6. **Open PR & Pass CI**: Reference \`Closes #42\` in the PR body and verify green GitHub Actions CI checks.
7. **Post-Merge Cleanup**: Switch back to \`main\`, pull \`upstream/main\`, and delete the merged local branch.

\`\`\`bash
# Capstone end-to-end command blueprint
git clone https://github.com/your-user/devschool-app.git
cd devschool-app
git remote add upstream https://github.com/devschool-org/devschool-app.git

git switch -c feat/search-shortcut
git add components/SearchModal.tsx
git commit -m "feat: add Ctrl+K search shortcut"

git fetch upstream && git rebase upstream/main
git push -u origin feat/search-shortcut
\`\`\`

[[solution]]
**Post-merge local cleanup checklist:**

\`\`\`bash
git switch main
git pull upstream main
git push origin main
git branch -d feat/search-shortcut
\`\`\`
[[/solution]]

## Try It: End-to-End Open-Source PR Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .btns { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; font-size: 11px; }
  button.done { background: #16a34a; }
  pre { margin: 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; white-space: pre-wrap; }
</style>

<div class="btns">
  <button id="b0" onclick="step(0)">1. Clone + Upstream</button>
  <button id="b1" onclick="step(1)">2. Feature Branch</button>
  <button id="b2" onclick="step(2)">3. Stage + Commit</button>
  <button id="b3" onclick="step(3)">4. Push + Open PR</button>
  <button id="b4" onclick="step(4)">5. Cleanup After Merge</button>
</div>
<pre id="out">Follow steps 1 -> 5 to ship your capstone Pull Request!</pre>

<script>
  const msgs = [
    '$ git clone fork-url && git remote add upstream main-url\\n-> Local clone & upstream remote connected.',
    '$ git switch -c feat/search-shortcut\\n-> Working safely in isolated feature branch.',
    '$ git add SearchModal.tsx && git commit -m "feat: add Ctrl+K shortcut"\\n-> Conventional commit saved cleanly.',
    '$ git push -u origin feat/search-shortcut\\n-> PR #101 opened with "Closes #42" | CI checks: PASS!',
    '$ git switch main && git pull upstream main && git branch -d feat/search-shortcut\\n-> Capstone complete! Main synced & feature branch cleaned.'
  ];
  let curr = -1;
  function step(i) {
    if (i > curr + 1) {
      document.getElementById('out').textContent = 'Follow the sequence! Complete step ' + (curr + 2) + ' first.';
      return;
    }
    curr = Math.max(curr, i);
    document.getElementById('b' + i).classList.add('done');
    document.getElementById('out').textContent = msgs[i];
  }
</script>
\`\`\`

## Capstone Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Pull Request-টি `upstream/main`-এ মার্জ হয়ে যাওয়ার পর নিজের লোকাল রিপোজিটরি পরিষ্কার ও সিঙ্ক রাখার সঠিক কমান্ড সেট কোনটি?',
        questionEn: 'After your PR is merged upstream, which sequence syncs local `main` and cleans up the old feature branch?',
        explanationBn: '`git switch main` -> `git pull upstream main` -> `git branch -d feat/...` ক্রমে মূল ব্রাঞ্চ আপডেট করে পুরোনো ব্রাঞ্চ নিরাপদে মুছে ফেলা হয়।',
        explanationEn: 'Switch to `main`, pull latest `upstream/main`, and safely delete the merged branch with `git branch -d`.',
        options: [
          { textBn: '`git switch main`, `git pull upstream main`, তারপর `git branch -d feat/search-shortcut`', textEn: '`git switch main`, `git pull upstream main`, then `git branch -d feat/search-shortcut`', isCorrect: true },
          { textBn: '`git reset --hard`, তারপর `git init`', textEn: '`git reset --hard`, then `git init`', isCorrect: false },
          { textBn: '`git push --force upstream main`', textEn: '`git push --force upstream main`', isCorrect: false },
          { textBn: '`git stash clear`', textEn: '`git stash clear`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো Pull Request-এ একটি পূর্ণাঙ্গ পেশাদার ওয়ার্কফ্লোর সঠিক ক্রম কোনটি?',
        questionEn: 'Which sequence accurately describes a clean Pull Request collaboration workflow?',
        explanationBn: 'সঠিক ক্রম: Fork/Clone -> Feature Branch -> Conventional Commit -> Push -> PR & CI Pass -> Post-Merge Cleanup।',
        explanationEn: 'Fork/Clone -> Feature branch -> Conventional commit -> Push -> PR review & CI -> Sync & cleanup.',
        options: [
          { textBn: 'Fork/Clone -> Feature Branch -> Commit -> Push -> PR & CI -> Merge Cleanup', textEn: 'Fork/Clone -> Feature Branch -> Commit -> Push -> PR & CI -> Merge Cleanup', isCorrect: true },
          { textBn: 'Direct Push to upstream -> Delete `.gitignore` -> `git init`', textEn: 'Direct Push to upstream -> Delete `.gitignore` -> `git init`', isCorrect: false },
          { textBn: 'Commit `.env` -> `git reset --hard` -> Rebase `main`', textEn: 'Commit `.env` -> `git reset --hard` -> Rebase `main`', isCorrect: false },
          { textBn: 'Edit directly on production server without commits', textEn: 'Edit production server files directly without commits', isCorrect: false },
        ],
      },
    ],
  },
]
