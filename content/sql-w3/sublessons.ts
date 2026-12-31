import type {
  SqlChapterDef,
  SqlPracticeDef,
  SqlSubLessonDef,
} from './types'

/**
 * Converts a SQL chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/sql/{slug}
 *   2. Exercises        → /tutorials/sql/{slug}/exercises
 *   3. Code Challenge   → /tutorials/sql/{slug}/code-challenge
 */
export function buildSqlChapterSubLessons(
  ch: SqlChapterDef,
  practiceMap: Record<string, SqlPracticeDef>
): SqlSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^SQL\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^SQL\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: SqlSubLessonDef = {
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

### SQL কোড উদাহরণ

\`\`\`text
${practice.exercise.sqlExample}
\`\`\`

### ইন্টারঅ্যাক্টিভ প্রিভিউ (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
উপরের TryIt সিমুলেটরটি চালিয়ে রেজাল্ট টেবিলটি দেখো, তারপর নিচের **সমাধান দেখো** খুলে SQL সমাধানটির সাথে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`text
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### SQL Example Query

\`\`\`text
${practice.exercise.sqlExample}
\`\`\`

### Interactive Sandbox (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
Run the interactive simulator above to inspect the matching rows, then expand the solution to compare with the SQL query.
[[/tip]]

[[solution]]
\`\`\`text
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: SqlSubLessonDef = {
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

## স্টার্টার কোড

\`\`\`text
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
আগে নিজে চেষ্টা করো, তারপর নিচের পরিষ্কার সমাধানটি দেখো:

\`\`\`text
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Code

\`\`\`text
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Give it a shot yourself first, then expand below for one clean solution:

\`\`\`text
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const lesson3: SqlSubLessonDef = {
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
