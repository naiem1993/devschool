import type { GitPracticeDef } from './types'

export const GIT_PRACTICE_B1_03: Record<string, GitPracticeDef> = {
  'introduction': {
    shortTitleBn: 'ভার্সন কন্ট্রোল কী',
    shortTitleEn: 'Intro & VCS',
    exercise: {
      promptBn:
        'একটি রিপোজিটরির সংক্ষিপ্ত কমিট হিস্ট্রি (`--oneline`) এবং প্রতিটি কমিটের মূল মেসেজ পড়ার অনুশীলন করো।',
      promptEn:
        'Practice reading a compact commit log (`git log --oneline`) to identify milestones and hashes.',
      gitExample: `# Show compact one-line commit snapshots
git log --oneline`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #7dd3fc; line-height: 1.5; }
</style>
<button onclick="runLog()">Run git log --oneline</button>
<pre id="out">Click to inspect repository snapshots</pre>
<script>
  function runLog() {
    document.getElementById('out').textContent =
      'c8f10a2 (HEAD -> main) fix: header mobile padding\\n7b3e411 feat: add course search bar\\n1a09d04 chore: initial commit';
  }
</script>`,
      solutionCode: `git log --oneline -n 3`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বিস্তারিত তথ্যের বদলে প্রতিটি কমিটকে মাত্র এক লাইনে হ্যাশ ও মেসেজসহ দেখার কমান্ড কোনটি?',
          questionEn: 'Which command displays each commit condensed to a single line with its short hash and message?',
          explanationBn: '`git log --oneline` প্রতিটি কমিটকে ছোট হ্যাশ ও কমিট মেসেজসহ এক লাইনে দেখায়।',
          explanationEn: '`git log --oneline` compacts each commit onto one readable line.',
          options: [
            { textBn: '`git log --oneline`', textEn: '`git log --oneline`', isCorrect: true },
            { textBn: '`git status --log`', textEn: '`git status --log`', isCorrect: false },
            { textBn: '`git init --short`', textEn: '`git init --short`', isCorrect: false },
            { textBn: '`git diff --single`', textEn: '`git diff --single`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রজেক্টে সর্বশেষ ২টি কমিট এক লাইনে দেখতে এবং কমিট লেখকের তথ্যসহ পূর্ণাঙ্গ লগ দেখতে দুটি `git log` কমান্ড সাজাও।',
      briefEn:
        'Write two `git log` commands: one to view the last 2 commits in compact one-line mode, and one for the full commit history.',
      tasksBn: [
        'প্রথম লাইনে `-n 2` এবং `--oneline` ব্যবহার করো।',
        'দ্বিতীয় লাইনে স্ট্যান্ডার্ড `git log` রাখো।',
      ],
      tasksEn: [
        'Use `--oneline` and `-n 2` on the first line.',
        'Show full commit details with `git log` on the second line.',
      ],
      starterCode: `# TODO: inspect last 2 compact commits, then full log`,
      solutionCode: `git log --oneline -n 2
git log`,
      hintBn: '`git log --oneline -n 2` লিখলেই সর্বশেষ দুটি কমিট ছোট আকারে দেখাবে।',
      hintEn: 'Combine `--oneline` with `-n 2` to limit output to the newest two commits.',
    },
  },

  'setup-init': {
    shortTitleBn: 'সেটআপ, Config ও Init',
    shortTitleEn: 'Setup, Config & Init',
    exercise: {
      promptBn:
        'নতুন প্রজেক্ট শুরুর আগে তোমার নাম, ইমেইল ও ডিফল্ট ব্রাঞ্চ `main` সেট করে `git init` চালানোর অনুশীলন করো।',
      promptEn:
        'Practice setting your global Git user identity, default branch `main`, and running `git init`.',
      gitExample: `git config --global user.name "Rafi Ahmed"
git config --global user.email "rafi@example.com"
git config --global init.defaultBranch main
git init`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runInit()">Run Config + Init</button>
<pre id="out">Click to simulate git config & git init</pre>
<script>
  function runInit() {
    document.getElementById('out').textContent =
      '$ git config --global init.defaultBranch main\\n$ git init\\nInitialized empty Git repository in ~/my-api/.git/';
  }
</script>`,
      solutionCode: `git config --global user.name "Rafi Ahmed"
git config --global user.email "rafi@example.com"
git config --global init.defaultBranch main
git init`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বর্তমানে কম্পিউটারে সেট করা সব Git কনফিগারেশন (নাম, ইমেইল ইত্যাদি) দেখার কমান্ড কোনটি?',
          questionEn: 'Which command lists all active Git configuration settings?',
          explanationBn: '`git config --list` চালালে বর্তমান গ্লোবাল ও লোকাল সব কনফিগারেশন তালিকা আকারে দেখা যায়।',
          explanationEn: '`git config --list` prints all active configuration key-value pairs.',
          options: [
            { textBn: '`git config --list`', textEn: '`git config --list`', isCorrect: true },
            { textBn: '`git init --show`', textEn: '`git init --show`', isCorrect: false },
            { textBn: '`git user --all`', textEn: '`git user --all`', isCorrect: false },
            { textBn: '`git status --config`', textEn: '`git status --config`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `todo-app` ফোল্ডার তৈরি করে ভেতরে ঢোকো, ডিফল্ট ব্রাঞ্চ `main` নিশ্চিত করো এবং নতুন Git রিপোজিটরি চালু করো।',
      briefEn:
        'Create a `todo-app` directory, step inside it, set `main` as the default branch, and initialize Git.',
      tasksBn: [
        '`mkdir todo-app && cd todo-app` দিয়ে ফোল্ডারে যাও।',
        '`git config --global init.defaultBranch main` সেট করো।',
        'শেষে `git init` রান করো।',
      ],
      tasksEn: [
        'Create and enter the `todo-app` folder.',
        'Set `init.defaultBranch` to `main` globally.',
        'Initialize the repo with `git init`.',
      ],
      starterCode: `# TODO: create todo-app, set defaultBranch main, and run git init`,
      solutionCode: `mkdir todo-app && cd todo-app
git config --global init.defaultBranch main
git init`,
      hintBn: 'ধাপগুলো পরপর সাজাও: `mkdir`, `cd`, `git config --global ...` এবং `git init`।',
      hintEn: 'Chain folder creation (`mkdir` + `cd`), config setting, and `git init`.',
    },
  },

  'staging-commits': {
    shortTitleBn: 'স্টেজিং ও কমিট',
    shortTitleEn: 'Staging & Commits',
    exercise: {
      promptBn:
        '`index.html` ও `app.js` স্টেজ করে `"feat: initial homepage"` মেসেজসহ প্রথম কমিট তৈরি করার অনুশীলন করো।',
      promptEn:
        'Practice staging `index.html` and `app.js` and creating a snapshot with `"feat: initial homepage"`.',
      gitExample: `git add index.html app.js
git commit -m "feat: initial homepage"`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>
<button onclick="runCommit()">Run Stage & Commit</button>
<pre id="out">Click to stage 2 files and create commit</pre>
<script>
  function runCommit() {
    document.getElementById('out').textContent =
      '[main (root-commit) 4e12b88] feat: initial homepage\\n 2 files changed, 42 insertions(+)';
  }
</script>`,
      solutionCode: `git add index.html app.js
git commit -m "feat: initial homepage"`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বর্তমান ডিরেক্টরির সব পরিবর্তিত ও নতুন ফাইল একসাথে স্টেজিং এরিয়ায় যোগ করার শর্টকাট কমান্ড কোনটি?',
          questionEn: 'Which command stages all modified and new files in the current directory at once?',
          explanationBn: '`git add .` ব্যবহার করলে বর্তমান ফোল্ডারের সব ট্র্যাকযোগ্য পরিবর্তন স্টেজিং এরিয়ায় চলে যায়।',
          explanationEn: '`git add .` stages all new and modified files inside the current directory.',
          options: [
            { textBn: '`git add .`', textEn: '`git add .`', isCorrect: true },
            { textBn: '`git commit .`', textEn: '`git commit .`', isCorrect: false },
            { textBn: '`git stage --init`', textEn: '`git stage --init`', isCorrect: false },
            { textBn: '`git push .`', textEn: '`git push .`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'প্রজেক্টে থাকা `README.md` আর `src/index.ts` আলাদাভাবে দুটি ধাপে নয়—এক লাইনে স্টেজ করে `"docs: add README and entry file"` মেসেজে কমিট করো।',
      briefEn:
        'Stage both `README.md` and `src/index.ts` cleanly and commit them with `"docs: add README and entry file"`.',
      tasksBn: [
        'দুটো ফাইলের নাম একসাথে `git add` কমান্ডে দাও।',
        '`git commit -m "..."` দিয়ে কমিট সম্পন্ন করো।',
      ],
      tasksEn: [
        'Pass both file paths to `git add`.',
        'Create the commit using `git commit -m`.',
      ],
      starterCode: `# TODO: stage README.md and src/index.ts, then commit`,
      solutionCode: `git add README.md src/index.ts
git commit -m "docs: add README and entry file"`,
      hintBn: 'স্পেস দিয়ে একাধিক ফাইল `git add file1 file2` আকারে দেওয়া যায়।',
      hintEn: 'Separate multiple filenames by spaces after `git add`.',
    },
  },

  'status-log-diff': {
    shortTitleBn: 'Status, Log ও .gitignore',
    shortTitleEn: 'Status, Log & .gitignore',
    exercise: {
      promptBn:
        'কমিট করার আগে `git status` এবং স্টেজ করা ফাইলের পার্থক্য (`git diff --staged`) পরীক্ষা করার অনুশীলন করো।',
      promptEn:
        'Practice checking `git status` and inspecting staged line edits with `git diff --staged`.',
      gitExample: `git status
git diff --staged`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runDiff()">Run git diff --staged</button>
<pre id="out">Click to inspect staged line changes</pre>
<script>
  function runDiff() {
    document.getElementById('out').textContent =
      'diff --git a/config.ts b/config.ts\\n- export const PORT = 3000\\n+ export const PORT = Number(process.env.PORT) || 3000';
  }
</script>`,
      solutionCode: `git status
git diff --staged`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফাইলের পুরো বিস্তারিতের বদলে ছোট `M`, `A`, `??` প্রতীকে দ্রুত স্ট্যাটাস দেখার ফ্ল্যাগ কোনটি?',
          questionEn: 'Which flag makes `git status` print a compact summary using `M`, `A`, and `??` codes?',
          explanationBn: '`git status -s` (short) সংক্ষিপ্তভাবে কোন ফাইল Modified (`M`), Added (`A`) বা Untracked (`??`) তা দেখায়।',
          explanationEn: '`git status -s` displays compact two-letter status flags for quick inspection.',
          options: [
            { textBn: '`git status -s`', textEn: '`git status -s`', isCorrect: true },
            { textBn: '`git status --log`', textEn: '`git status --log`', isCorrect: false },
            { textBn: '`git status --init`', textEn: '`git status --init`', isCorrect: false },
            { textBn: '`git status --clean`', textEn: '`git status --clean`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ওয়েব প্রজেক্টের জন্য প্রফেশনাল `.gitignore` ফাইল তৈরি করো যাতে ডিপেনডেন্সি, সিক্রেট এনভায়রনমেন্ট ও বিল্ড ফোল্ডার বাদ থাকে, তারপর `.gitignore` স্টেজ করে কমিট করো।',
      briefEn:
        'Write `.gitignore` rules to ignore `node_modules/`, `.env`, `dist/`, and `*.log`, then stage and commit `.gitignore`.',
      tasksBn: [
        'চারটি প্যাটার্নসহ `.gitignore` ফাইল কনটেন্ট লেখো।',
        '`git add .gitignore` ও কমিট কমান্ড যুক্ত করো।',
      ],
      tasksEn: [
        'Include `node_modules/`, `.env`, `dist/`, and `*.log` in `.gitignore`.',
        'Stage and commit `.gitignore` cleanly.',
      ],
      starterCode: `# .gitignore content + git add / commit`,
      solutionCode: `cat << 'EOF' > .gitignore
node_modules/
.env
dist/
*.log
EOF
git add .gitignore
git commit -m "chore: add .gitignore for secrets and build artifacts"`,
      hintBn: 'ফোল্ডারের শেষে `/` দিলে পুরো ডিরেক্টরি বাদ থাকে, আর `*.log` সব লগ ফাইল ধরে।',
      hintEn: 'Use trailing `/` for directories (`node_modules/`, `dist/`) and `*.log` wildcard for logs.',
    },
  },

  'branching-basics': {
    shortTitleBn: 'ব্রাঞ্চিং বেসিকস',
    shortTitleEn: 'Branching Basics',
    exercise: {
      promptBn:
        '`feat/footer` নামে নতুন একটি ব্রাঞ্চ বানিয়ে সেখানে সুইচ করা এবং ব্রাঞ্চের তালিকা দেখার অনুশীলন করো।',
      promptEn:
        'Practice creating and switching to `feat/footer` with `git switch -c` and verifying active branches.',
      gitExample: `git switch -c feat/footer
git branch`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runBr()">Run git switch -c feat/footer</button>
<pre id="out">Click to create and inspect branch state</pre>
<script>
  function runBr() {
    document.getElementById('out').textContent =
      'Switched to a new branch "feat/footer"\\n\\n$ git branch\\n* feat/footer\\n  main';
  }
</script>`,
      solutionCode: `git switch -c feat/footer
git branch`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্রাঞ্চ মার্জ হয়ে যাওয়ার পর লোকাল `feat/footer` ব্রাঞ্চ নিরাপদে মুছে ফেলার কমান্ড কোনটি?',
          questionEn: 'Which command safely deletes `feat/footer` locally once its changes are merged?',
          explanationBn: '`git branch -d feat/footer` শুধু মার্জ হওয়া ব্রাঞ্চই ডিলিট করতে দেয়—অসমাপ্ত কাজ হারানোর ঝুঁকি কমায়।',
          explanationEn: '`git branch -d` removes a branch only after confirming its commits are merged.',
          options: [
            { textBn: '`git branch -d feat/footer`', textEn: '`git branch -d feat/footer`', isCorrect: true },
            { textBn: '`git switch -d feat/footer`', textEn: '`git switch -d feat/footer`', isCorrect: false },
            { textBn: '`git remove feat/footer`', textEn: '`git remove feat/footer`', isCorrect: false },
            { textBn: '`git reset feat/footer`', textEn: '`git reset feat/footer`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`fix/login-error` ব্রাঞ্চে গিয়ে `auth.ts` কমিট করো, তারপর `main`-এ ফিরে এসে `fix/login-error` ব্রাঞ্চ ডিলিট করার আগে স্ট্যাটাস দেখার ধাপগুলো সাজাও।',
      briefEn:
        'Create `fix/login-error`, stage and commit `auth.ts`, return to `main`, and list branches.',
      tasksBn: [
        '`git switch -c fix/login-error` দিয়ে নতুন ব্রাঞ্চ খোলো।',
        '`auth.ts` স্টেজ ও কমিট করো।',
        '`git switch main` দিয়ে ফিরে এসে `git branch` চালাও।',
      ],
      tasksEn: [
        'Create and switch to `fix/login-error`.',
        'Stage and commit `auth.ts` cleanly.',
        'Switch back to `main` and list branches.',
      ],
      starterCode: `# TODO: switch -c, commit auth.ts, switch main`,
      solutionCode: `git switch -c fix/login-error
git add auth.ts
git commit -m "fix: handle expired login token"
git switch main
git branch`,
      hintBn: 'নতুন ব্রাঞ্চ বানাতে `git switch -c` আর ফিরে আসতে `git switch main` ব্যবহার করো।',
      hintEn: 'Use `git switch -c` to branch off and `git switch main` to return.',
    },
  },

  'merging-conflicts': {
    shortTitleBn: 'মার্জ ও কনফ্লিক্ট সমাধান',
    shortTitleEn: 'Merging & Conflicts',
    exercise: {
      promptBn:
        '`main` ব্রাঞ্চে সুইচ করে `feat/footer` মার্জ করা এবং প্রয়োজনে চলমান কনফ্লিক্ট যুক্ত মার্জ বাতিল করার (`--abort`) অনুশীলন করো।',
      promptEn:
        'Practice switching to `main`, merging `feat/footer`, and inspecting how `--abort` cancels a messy merge.',
      gitExample: `git switch main
git merge feat/footer`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>
<button onclick="runMerge()">Run git merge feat/footer</button>
<pre id="out">Click to merge feat/footer into main</pre>
<script>
  function runMerge() {
    document.getElementById('out').textContent =
      'Updating 4e12b88..9f03c12\\nFast-forward\\n footer.tsx | 18 ++++++++++++++++++\\n 1 file changed, 18 insertions(+)';
  }
</script>`,
      solutionCode: `git switch main
git merge feat/footer`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মার্জ করার সময় হঠাৎ কনফ্লিক্ট শুরু হলে সমাধান না করে ঠিক আগের অবস্থায় ফিরে যাওয়ার কমান্ড কোনটি?',
          questionEn: 'If a merge triggers unexpected conflicts and you want to cancel the merge cleanly, which command aborts it?',
          explanationBn: '`git merge --abort` চলমান মার্জ প্রক্রিয়া বাতিল করে ব্রাঞ্চটিকে মার্জ-পূর্ব অবস্থায় ফিরিয়ে আনে।',
          explanationEn: '`git merge --abort` resets the merge state back to before `git merge` ran.',
          options: [
            { textBn: '`git merge --abort`', textEn: '`git merge --abort`', isCorrect: true },
            { textBn: '`git merge --delete`', textEn: '`git merge --delete`', isCorrect: false },
            { textBn: '`git commit --cancel`', textEn: '`git commit --cancel`', isCorrect: false },
            { textBn: '`git branch --reset`', textEn: '`git branch --reset`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`style.css` ফাইলে মার্জ কনফ্লিক্ট দেখা দিয়েছে ধরে নিয়ে ফাইলটি সমাধান করার পর স্টেজ, কমিট এবং পরবর্তীতে `feat/footer` ব্রাঞ্চটি ডিলিট করার কমান্ড লেখো।',
      briefEn:
        'After fixing conflict markers in `style.css`, finish the merge commit and delete the merged `feat/footer` branch.',
      tasksBn: [
        '`git add style.css` ও `git commit` দিয়ে মার্জ শেষ করো।',
        '`git branch -d feat/footer` দিয়ে পরিষ্কার করো।',
      ],
      tasksEn: [
        'Stage `style.css` and complete the merge commit.',
        'Delete `feat/footer` safely with `-d`.',
      ],
      starterCode: `# TODO: stage resolved style.css, commit merge, delete branch`,
      solutionCode: `git add style.css
git commit -m "merge: resolve style.css theme conflict"
git branch -d feat/footer`,
      hintBn: 'মার্জ কনফ্লিক্ট এডিট করে `git add` করার পর `git commit` চালালেই মার্জ সম্পূর্ণ হয়।',
      hintEn: 'Run `git add` on the resolved file, `git commit`, and `git branch -d`.',
    },
  },

  'remotes-github': {
    shortTitleBn: 'Remotes, Push ও Pull',
    shortTitleEn: 'Remotes, Push & Pull',
    exercise: {
      promptBn:
        'লোকাল রিপোজিটরিতে `origin` রিমোট যোগ করে `main` ব্রাঞ্চ পুশ এবং রিমোটের তালিকা যাচাই করার অনুশীলন করো।',
      promptEn:
        'Practice adding an `origin` remote URL, checking `git remote -v`, and pushing with `-u`.',
      gitExample: `git remote add origin https://github.com/nadia/dev-blog.git
git remote -v
git push -u origin main`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runPush()">Run git push -u origin main</button>
<pre id="out">Click to link origin and push main</pre>
<script>
  function runPush() {
    document.getElementById('out').textContent =
      'origin  https://github.com/nadia/dev-blog.git (push)\\nBranch "main" set up to track "origin/main".';
  }
</script>`,
      solutionCode: `git remote add origin https://github.com/nadia/dev-blog.git
git remote -v
git push -u origin main`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'লোকাল রিপোজিটরিতে যুক্ত সব রিমোট URL (`fetch` ও `push`) একসাথে দেখার কমান্ড কোনটি?',
          questionEn: 'Which command displays all configured remote URLs for fetching and pushing?',
          explanationBn: '`git remote -v` (verbose) চালালে রিমোটের নাম ও পূর্ণ URL দেখা যায়।',
          explanationEn: '`git remote -v` lists remote names alongside their fetch and push URLs.',
          options: [
            { textBn: '`git remote -v`', textEn: '`git remote -v`', isCorrect: true },
            { textBn: '`git push --list`', textEn: '`git push --list`', isCorrect: false },
            { textBn: '`git origin --url`', textEn: '`git origin --url`', isCorrect: false },
            { textBn: '`git status --remote`', textEn: '`git status --remote`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'অন্যের পুশ করা আপডেট এনে (`pull`) তারপর তোমার `feat/api` ব্রাঞ্চটি `origin`-এ প্রথমবার আপস্ট্রিম লিংকসহ পুশ করার কমান্ড লেখো।',
      briefEn:
        'Pull the latest `main` commits from `origin`, switch to `feat/api`, and push `feat/api` with `-u`.',
      tasksBn: [
        '`git pull origin main` দিয়ে লেটেস্ট কোড টেনে আনো।',
        '`git push -u origin feat/api` দিয়ে ফিচার ব্রাঞ্চ আপলোড করো।',
      ],
      tasksEn: [
        'Pull latest `main` changes from `origin`.',
        'Push `feat/api` to `origin` with upstream tracking (`-u`).',
      ],
      starterCode: `# TODO: pull main, push feat/api with -u`,
      solutionCode: `git pull origin main
git switch feat/api
git push -u origin feat/api`,
      hintBn: 'প্রথমে `git pull origin main` এবং শেষে `git push -u origin feat/api` ব্যবহার করো।',
      hintEn: 'Run `git pull origin main`, switch branches, then `git push -u origin feat/api`.',
    },
  },

  'cloning-forking-pr': {
    shortTitleBn: 'Clone, Fork ও Pull Request',
    shortTitleEn: 'Clone, Fork & PRs',
    exercise: {
      promptBn:
        'একটি ফর্কড রিপোজিটরি ক্লোন করে মূল প্রজেক্টকে `upstream` রিমোট হিসেবে যুক্ত করার অনুশীলন করো।',
      promptEn:
        'Practice cloning a forked repository and registering the original repository as `upstream`.',
      gitExample: `git clone https://github.com/myname/ui-kit.git
cd ui-kit
git remote add upstream https://github.com/core-org/ui-kit.git`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>
<button onclick="runClone()">Run Clone + Add Upstream</button>
<pre id="out">Click to inspect remotes after cloning fork</pre>
<script>
  function runClone() {
    document.getElementById('out').textContent =
      'origin    https://github.com/myname/ui-kit.git\\nupstream  https://github.com/core-org/ui-kit.git';
  }
</script>`,
      solutionCode: `git clone https://github.com/myname/ui-kit.git
cd ui-kit
git remote add upstream https://github.com/core-org/ui-kit.git`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ফর্ক করা লোকাল রিপোজিটরির `main` ব্রাঞ্চকে মূল `upstream` প্রজেক্টের সাথে আপডেটেড রাখার সঠিক উপায় কী?',
          questionEn: 'How do you keep your fork `main` branch updated with new commits from `upstream`?',
          explanationBn: '`git fetch upstream` বা `git pull upstream main` চালিয়ে মূল রিপোজিটরির নতুন পরিবর্তন আনতে হয়।',
          explanationEn: 'Fetch from `upstream` and merge (or run `git pull upstream main`) while on your local `main`.',
          options: [
            { textBn: '`git pull upstream main` চালিয়ে তারপর নিজের `origin`-এ পুশ করা', textEn: 'Run `git pull upstream main` and push to `origin`', isCorrect: true },
            { textBn: 'আবার পুরো রিপোজিটরি মুছে নতুন করে `git init` করা', textEn: 'Delete the folder and run `git init`', isCorrect: false },
            { textBn: '`git push upstream main --force` চালানো', textEn: 'Force push onto `upstream/main`', isCorrect: false },
            { textBn: 'কোনো আপডেটের দরকার নেই, আপনা-আপনি বদলে যায়', textEn: 'GitHub forks sync automatically with zero commands', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'ফর্ক করা `devschool-docs` রিপোজিটরিতে `docs/fix-links` ব্রাঞ্চ বানিয়ে `README.md` কমিট করো এবং PR খোলার জন্য নিজের ফর্কে পুশ করো।',
      briefEn:
        'On a cloned `devschool-docs` fork, branch `docs/fix-links`, commit `README.md`, and push to `origin`.',
      tasksBn: [
        '`git switch -c docs/fix-links` বানাও।',
        '`README.md` স্টেজ ও কমিট করো।',
        '`git push -u origin docs/fix-links` করো।',
      ],
      tasksEn: [
        'Create branch `docs/fix-links`.',
        'Stage and commit `README.md`.',
        'Push branch to `origin` ready for PR.',
      ],
      starterCode: `# TODO: branch, commit README.md, push to origin`,
      solutionCode: `git switch -c docs/fix-links
git add README.md
git commit -m "docs: fix broken tutorial links"
git push -u origin docs/fix-links`,
      hintBn: 'কোনো PR ব্রাঞ্চ সব সময় `origin`-এই পুশ করতে হয়, যাতে GitHub-এ Pull Request বাটন আসে।',
      hintEn: 'Push the feature branch to `origin` (`git push -u origin docs/fix-links`) to open a PR.',
    },
  },

  'undo-restore-reset': {
    shortTitleBn: 'Restore, Revert ও Reset',
    shortTitleEn: 'Restore, Revert & Reset',
    exercise: {
      promptBn:
        'আনস্টেজড পরিবর্তন বাতিল (`git restore`) এবং স্টেজ করা `.env` নামানোর (`--staged`) কমান্ড দুটির অনুশীলন করো।',
      promptEn:
        'Practice unstaging `.env` safely with `--staged` and reverting working changes in `app.ts`.',
      gitExample: `git restore --staged .env
git restore app.ts`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runRestore()">Run git restore --staged .env</button>
<pre id="out">Staged: .env (SECRET_KEY leaked!)</pre>
<script>
  function runRestore() {
    document.getElementById('out').textContent =
      'Unstaged .env cleanly! Staging area is now clean and .env stays safely on disk.';
  }
</script>`,
      solutionCode: `git restore --staged .env
git restore app.ts`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'পুশ না করা সর্বশেষ লোকাল কমিটটি মুছে কোডগুলো স্টেজিং এরিয়াতেই অক্ষত রেখে দিতে চাইলে কোন ফ্ল্যাগ লাগে?',
          questionEn: 'Which `git reset` mode undoes your last local commit while keeping all edited changes staged?',
          explanationBn: '`git reset --soft HEAD~1` শেষ কমিটটি সরায় কিন্তু কোডের কোনো ক্ষতি না করে সব পরিবর্তন স্টেজড রাখে।',
          explanationEn: '`git reset --soft HEAD~1` removes the commit pointer step while preserving staged files.',
          options: [
            { textBn: '`git reset --soft HEAD~1`', textEn: '`git reset --soft HEAD~1`', isCorrect: true },
            { textBn: '`git reset --hard HEAD~1`', textEn: '`git reset --hard HEAD~1`', isCorrect: false },
            { textBn: '`git restore --all`', textEn: '`git restore --all`', isCorrect: false },
            { textBn: '`git revert --soft`', textEn: '`git revert --soft`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'ভুলে GitHub-এ পুশ করা `b82f910` কমিটটি নিরাপদে রিভার্ট করো এবং পুশ না হওয়া অন্য একটি লোকাল ভুল ফাইল `scratch.js` আগের অবস্থায় ফেরত নাও।',
      briefEn:
        'Safely revert pushed commit `b82f910` on `main`, and discard unpushed edits in `scratch.js`.',
      tasksBn: [
        '`git revert b82f910` ব্যবহার করে নিরাপদ ইনভার্স কমিট বানাও।',
        '`git restore scratch.js` দিয়ে আনকমিটেড ফাইল ফেরত আনো।',
      ],
      tasksEn: [
        'Run `git revert b82f910` to undo the pushed commit cleanly.',
        'Run `git restore scratch.js` to discard local unstaged edits.',
      ],
      starterCode: `# TODO: revert b82f910 safely, restore scratch.js`,
      solutionCode: `git revert b82f910
git restore scratch.js`,
      hintBn: 'শেয়ার্ড কমিটের জন্য `git revert` এবং লোকাল ফাইলের জন্য `git restore`—এই দুটো আলাদা কাজ করে।',
      hintEn: 'Use `git revert` for pushed history and `git restore` for uncommitted file edits.',
    },
  },

  'rebase-squash': {
    shortTitleBn: 'Rebase ও Squash',
    shortTitleEn: 'Rebase & Squash',
    exercise: {
      promptBn:
        'ফিচার ব্রাঞ্চের শেষ ৩টি অগোছালো কমিটকে `git rebase -i HEAD~3` দিয়ে একত্র করা এবং `main`-এর ওপর রিবেস করার অনুশীলন করো।',
      promptEn:
        'Practice replaying `feat/search` onto `main` and running interactive squash for the last 3 commits.',
      gitExample: `git switch feat/search
git rebase main
git rebase -i HEAD~3`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runReb()">Run Interactive Squash (HEAD~3)</button>
<pre id="out">3 noisy commits: wip -> fix typo -> feat: search box</pre>
<script>
  function runReb() {
    document.getElementById('out').textContent =
      'Successfully rebased and updated refs/heads/feat/search!\\n1 clean commit: feat: add instant course search box';
  }
</script>`,
      solutionCode: `git switch feat/search
git rebase main
git rebase -i HEAD~3`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ইন্টারঅ্যাক্টিভ রিবেস (`git rebase -i`) এডিটরে দ্বিতীয় কমিটটি আগেরটির সাথে মেলাতে কোন শব্দ লিখতে হয়?',
          questionEn: 'Inside a `git rebase -i` todo list, which keyword folds a commit into the commit right above it?',
          explanationBn: 'কোনো কমিটের আগে `pick` বদলে `squash` (বা সংক্ষেপে `s`) লিখলে সেটি উপরের কমিটের সাথে মিশে যায়।',
          explanationEn: 'Changing `pick` to `squash` (or `s`) combines that commit into the preceding one.',
          options: [
            { textBn: '`squash` (অথবা `s`)', textEn: '`squash` (or `s`)', isCorrect: true },
            { textBn: '`init`', textEn: '`init`', isCorrect: false },
            { textBn: '`branch`', textEn: '`branch`', isCorrect: false },
            { textBn: '`clone`', textEn: '`clone`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`feat/profile` ব্রাঞ্চে গিয়ে আগে `main`-এর ওপর রিবেস করো, কনফ্লিক্ট না থাকলে শেষ ২টি লোকাল কমিট স্কোয়াশ করার কমান্ড সাজাও।',
      briefEn:
        'Switch to `feat/profile`, rebase onto `main`, and open interactive rebase for the last 2 commits.',
      tasksBn: [
        '`git switch feat/profile` ও `git rebase main` চালাও।',
        '`git rebase -i HEAD~2` দিয়ে ২টি কমিট স্কোয়াশ করো।',
      ],
      tasksEn: [
        'Switch to `feat/profile` and rebase onto `main`.',
        'Run `git rebase -i HEAD~2`.',
      ],
      starterCode: `# TODO: rebase feat/profile onto main and squash HEAD~2`,
      solutionCode: `git switch feat/profile
git rebase main
git rebase -i HEAD~2`,
      hintBn: 'প্রথমে `git rebase main`, তারপর `git rebase -i HEAD~2` চালাও।',
      hintEn: 'Run `git rebase main` first, then `git rebase -i HEAD~2`.',
    },
  },

  'stash-cherrypick-tags': {
    shortTitleBn: 'Stash, Cherry-Pick ও Tags',
    shortTitleEn: 'Stash, Cherry-Pick & Tags',
    exercise: {
      promptBn:
        'অসমাপ্ত কোড স্ট্যাশ করে নাম লিখে রাখা (`-m`) ও রিলিজের জন্য `v1.0.0` অ্যানোটেটেড ট্যাগ বানানোর অনুশীলন করো।',
      promptEn:
        'Practice stashing WIP work with a descriptive message and creating an annotated `v1.0.0` release tag.',
      gitExample: `git stash push -m "wip pricing table"
git tag -a v1.0.0 -m "Release 1.0.0"`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #bae6fd; line-height: 1.5; }
</style>
<button onclick="runStash()">Run Stash + Tag</button>
<pre id="out">Click to save stash entry and tag v1.0.0</pre>
<script>
  function runStash() {
    document.getElementById('out').textContent =
      'Saved working directory: "On feat/pricing: wip pricing table"\\nCreated annotated tag: v1.0.0';
  }
</script>`,
      solutionCode: `git stash push -m "wip pricing table"
git tag -a v1.0.0 -m "Release 1.0.0"
git push origin v1.0.0`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'লোকালি তৈরি করা `v1.2.0` ট্যাগটি রিমোট GitHub রিপোজিটরিতে পাঠানোর সঠিক কমান্ড কোনটি?',
          questionEn: 'Which command pushes your local `v1.2.0` release tag to GitHub?',
          explanationBn: 'সাধারণ `git push` ট্যাগ পাঠায় না—তাই `git push origin v1.2.0` (বা সব ট্যাগের জন্য `--tags`) লিখতে হয়।',
          explanationEn: 'Standard `git push` omits tags, so push explicitly with `git push origin v1.2.0`.',
          options: [
            { textBn: '`git push origin v1.2.0`', textEn: '`git push origin v1.2.0`', isCorrect: true },
            { textBn: '`git commit --tag v1.2.0`', textEn: '`git commit --tag v1.2.0`', isCorrect: false },
            { textBn: '`git stash tag v1.2.0`', textEn: '`git stash tag v1.2.0`', isCorrect: false },
            { textBn: '`git branch v1.2.0`', textEn: '`git branch v1.2.0`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'জরুরি হটফিক্স `a31c902` অন্য ব্রাঞ্চ থেকে বর্তমান `main` ব্রাঞ্চে চেরি-পিক করে নিয়ে আসো এবং প্রোডাকশন রিলিজ `v1.0.1` হিসেবে ট্যাগ করে পুশ করো।',
      briefEn:
        'Cherry-pick hotfix commit `a31c902` onto `main`, tag the release `v1.0.1`, and push both `main` and the tag.',
      tasksBn: [
        '`git cherry-pick a31c902` চালাও।',
        '`git tag -a v1.0.1 -m "Hotfix auth redirect"` দিয়ে ট্যাগ বানাও।',
        '`git push origin main` ও `git push origin v1.0.1` করো।',
      ],
      tasksEn: [
        'Run `git cherry-pick a31c902`.',
        'Create annotated tag `v1.0.1`.',
        'Push `main` and `v1.0.1` to `origin`.',
      ],
      starterCode: `# TODO: cherry-pick a31c902, tag v1.0.1, push both`,
      solutionCode: `git cherry-pick a31c902
git tag -a v1.0.1 -m "Hotfix auth redirect"
git push origin main
git push origin v1.0.1`,
      hintBn: '`cherry-pick` পরপর অটো-কমিট করে; এরপর অ্যানোটেটেড ট্যাগ বানিয়ে আলাদাভাবে পুশ করো।',
      hintEn: '`git cherry-pick` commits the change cleanly, then tag with `-a` and push the tag.',
    },
  },

  'github-actions-ci': {
    shortTitleBn: 'Issues, Protection ও CI',
    shortTitleEn: 'Issues, Rules & CI',
    exercise: {
      promptBn:
        '`.github/workflows/ci.yml`-এ `lint`, `test` এবং `build` ধাপগুলো সাজিয়ে Pull Request-এ স্বয়ংক্রিয় যাচাই চালানোর অনুশীলন করো।',
      promptEn:
        'Practice inspecting a `.github/workflows/ci.yml` trigger and job steps running lint, test, and build.',
      gitExample: `# Trigger CI on pull requests to main
on:
  pull_request:
    branches: [main]
# Step: npm run lint && npm test && npm run build`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #16a34a; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runYml()">Simulate PR Trigger</button>
<pre id="out">Waiting for PR event on main...</pre>
<script>
  function runYml() {
    document.getElementById('out').textContent =
      'Event: pull_request -> main\\nJob verify (ubuntu-latest): PASS (lint + test + build)';
  }
</script>`,
      solutionCode: `git add .github/workflows/ci.yml
git commit -m "ci: add lint test and build workflow"`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন GitHub সেটিংস চালু থাকলে কেউ রিভিউ ও CI চেক পাস করা ছাড়া সরাসরি `main` ব্রাঞ্চে পুশ করতে পারে না?',
          questionEn: 'Which GitHub repository setting blocks direct pushes to `main` and enforces PR reviews plus passing CI?',
          explanationBn: 'Branch Protection Rules চালু করলে `main` সুরক্ষিত থাকে—PR রিভিউ এবং স্ট্যাটাস চেক পাস না হওয়া পর্যন্ত মার্জ বন্ধ থাকে।',
          explanationEn: 'Branch Protection Rules guard `main` by enforcing PR approvals and required CI checks.',
          options: [
            { textBn: 'Branch Protection Rules', textEn: 'Branch Protection Rules', isCorrect: true },
            { textBn: 'Git Stash Stack', textEn: 'Git Stash Stack', isCorrect: false },
            { textBn: 'Local `.gitconfig`', textEn: 'Local `.gitconfig`', isCorrect: false },
            { textBn: 'Tag Annotations', textEn: 'Tag Annotations', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি Pull Request তৈরি করে Issue #77 অটো-বন্ধ করার মেসেজসহ নতুন CI ওয়ার্কফ্লো ফাইল `.github/workflows/ci.yml` স্টেজ ও পুশ করার কমান্ড লেখো।',
      briefEn:
        'Stage `.github/workflows/ci.yml`, commit with Conventional Commits referencing `Closes #77`, and push `chore/ci-checks`.',
      tasksBn: [
        '`git switch -c chore/ci-checks` ব্রাঞ্চ খোলো।',
        '`.github/workflows/ci.yml` স্টেজ ও `"ci: enforce lint and build checks"` মেসেজে কমিট করো।',
        '`git push -u origin chore/ci-checks` করো।',
      ],
      tasksEn: [
        'Create branch `chore/ci-checks`.',
        'Stage `.github/workflows/ci.yml` and commit cleanly.',
        'Push to `origin` with `-u`.',
      ],
      starterCode: `# TODO: branch, add workflow YAML, commit and push`,
      solutionCode: `git switch -c chore/ci-checks
git add .github/workflows/ci.yml
git commit -m "ci: enforce lint and build checks" -m "Closes #77"
git push -u origin chore/ci-checks`,
      hintBn: 'দুটি `-m` ফ্ল্যাগ দিলে প্রথমটি টাইটেল ও পরেরটি কমিট বডিতে `Closes #77` হিসেবে যোগ হয়।',
      hintEn: 'Pass a second `-m "Closes #77"` or include it directly in your Pull Request description.',
    },
  },

  'team-workflows-best-practices': {
    shortTitleBn: 'বেস্ট প্র্যাকটিস ও সিকিউরিটি',
    shortTitleEn: 'Best Practices & Security',
    exercise: {
      promptBn:
        'ভুলে ট্র্যাক হওয়া `.env` ফাইল ডিস্ক থেকে না মুছেই কেবল Git থেকে আনট্র্যাক (`git rm --cached`) করার অনুশীলন করো।',
      promptEn:
        'Practice untracking `.env` safely with `git rm --cached` and committing the updated `.gitignore`.',
      gitExample: `git rm --cached .env
echo ".env" >> .gitignore
git add .gitignore
git commit -m "chore: untrack .env secrets"`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #ea580c; color: #fff; font-weight: 700; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; line-height: 1.5; }
</style>
<button onclick="runUntrack()">Run git rm --cached .env</button>
<pre id="out">Tracked: .env (contains API_SECRET!)</pre>
<script>
  function runUntrack() {
    document.getElementById('out').textContent =
      'rm ".env" (from Git index only!)\\nLocal .env stays intact on disk and will be ignored once .gitignore is committed.';
  }
</script>`,
      solutionCode: `git rm --cached .env
git add .gitignore
git commit -m "chore: untrack .env secrets"`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Conventional Commits নিয়ম অনুযায়ী লগইন পেজের কোনো বাগ ঠিক করলে কোন প্রিফিক্স ব্যবহার করা উচিত?',
          questionEn: 'Under Conventional Commits, which commit prefix marks a bug fix?',
          explanationBn: 'নতুন ফিচারে `feat:` এবং যেকোনো বাগ সমাধানে `fix:` প্রিফিক্স ব্যবহার করা হয়।',
          explanationEn: '`fix:` signals a bug fix, while `feat:` signals a new capability.',
          options: [
            { textBn: '`fix:`', textEn: '`fix:`', isCorrect: true },
            { textBn: '`wip:`', textEn: '`wip:`', isCorrect: false },
            { textBn: '`random:`', textEn: '`random:`', isCorrect: false },
            { textBn: '`push:`', textEn: '`push:`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ফিচার ব্রাঞ্চে ভুলে যোগ হওয়া `.env.local` ফাইল আনট্র্যাক করো, `.gitignore` আপডেট দাও এবং Conventional Commits নিয়মে কমিট সম্পূর্ণ করো।',
      briefEn:
        'Untrack `.env.local` without deleting it locally, append `.env.local` to `.gitignore`, and make a `chore:` commit.',
      tasksBn: [
        '`git rm --cached .env.local` চালাও।',
        '`.gitignore` আপডেট করে `git add .gitignore` দাও।',
        '`chore:` প্রিফিক্সে কমিট দাও।',
      ],
      tasksEn: [
        'Run `git rm --cached .env.local`.',
        'Append `.env.local` to `.gitignore` and stage `.gitignore`.',
        'Commit with a `chore:` message.',
      ],
      starterCode: `# TODO: untrack .env.local, update .gitignore, chore commit`,
      solutionCode: `git rm --cached .env.local
echo ".env.local" >> .gitignore
git add .gitignore
git commit -m "chore: exclude .env.local from version control"`,
      hintBn: '`git rm --cached` শুধু ইনডেক্স থেকে সরায়; সাথে সাথে `.gitignore` আপডেট করতে ভুলবে না।',
      hintEn: 'Pair `git rm --cached` with an updated `.gitignore` inside the same `chore:` commit.',
    },
  },
}


