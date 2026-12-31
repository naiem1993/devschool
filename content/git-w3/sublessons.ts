import type {
  GitChapterDef,
  GitPracticeDef,
  GitSubLessonDef,
} from './types'

/**
 * Converts a Git & GitHub chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/git/{slug}
 *   2. Exercises        → /tutorials/git/{slug}/exercises
 *   3. Code Challenge   → /tutorials/git/{slug}/code-challenge
 */
export function buildGitChapterSubLessons(
  ch: GitChapterDef,
  practiceMap: Record<string, GitPracticeDef>
): GitSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^Git\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^Git\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: GitSubLessonDef = {
    slug: ch.slug,
    sortOrder: 1,
    titleBn: shortTitleBn,
    titleEn: shortTitleEn,
    contentBn: ch.contentBn,
    contentEn: ch.contentEn,
    codeExampleBn: ch.codeExampleBn ?? null,
    codeExampleEn: ch.codeExampleEn ?? null,
    quizzes: ch.quizzes,
  }

  if (!practice) return [lesson1]

  const exerciseContentBn = `${practice.exercise.promptBn}

### Git কমান্ড উদাহরণ

\`\`\`bash
${practice.exercise.gitExample}
\`\`\`

### ইন্টারঅ্যাক্টিভ প্রিভিউ (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
উপরের TryIt টার্মিনাল সিমুলেটরটি চালিয়ে স্টেট পরিবর্তন দেখো, তারপর নিচের **সমাধান দেখো** খুলে আসল Git কমান্ডের সাথে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`bash
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### Git Command Example

\`\`\`bash
${practice.exercise.gitExample}
\`\`\`

### Interactive Sandbox (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
Run the terminal simulator above to watch how the repository state updates, then expand the solution below to compare commands.
[[/tip]]

[[solution]]
\`\`\`bash
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: GitSubLessonDef = {
    slug: 'exercises',
    sortOrder: 2,
    titleBn: 'অনুশীলনী (Exercises)',
    titleEn: 'Exercises',
    contentBn: exerciseContentBn,
    contentEn: exerciseContentEn,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: practice.exercise.quizzes,
  }

  const tasksMdBn = practice.challenge.tasksBn.map((t, idx) => `${idx + 1}. ${t}`).join('\n')
  const tasksMdEn = practice.challenge.tasksEn.map((t, idx) => `${idx + 1}. ${t}`).join('\n')

  const challengeContentBn = `${practice.challenge.briefBn}

## চ্যালেঞ্জের শর্তাবলি

${tasksMdBn}

## স্টার্টার কমান্ড

\`\`\`bash
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
আগে নিজে কমান্ডগুলো সাজিয়ে নাও, তারপর নিচের পরিষ্কার সমাধানটি দেখো:

\`\`\`bash
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Commands

\`\`\`bash
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Draft the commands yourself first, then expand below for one clean workflow:

\`\`\`bash
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const lesson3: GitSubLessonDef = {
    slug: 'code-challenge',
    sortOrder: 3,
    titleBn: 'কোড চ্যালেঞ্জ',
    titleEn: 'Code Challenge',
    contentBn: challengeContentBn,
    contentEn: challengeContentEn,
    codeExampleBn: null,
    codeExampleEn: null,
    quizzes: [],
  }

  return [lesson1, lesson2, lesson3]
}
