import type {
  NextChapterDef,
  NextPracticeDef,
  NextSubLessonDef,
} from './types'

/**
 * Converts a Next.js chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/nextjs/{slug}
 *   2. Exercises        → /tutorials/nextjs/{slug}/exercises
 *   3. Code Challenge   → /tutorials/nextjs/{slug}/code-challenge
 */
export function buildNextChapterSubLessons(
  ch: NextChapterDef,
  practiceMap: Record<string, NextPracticeDef>
): NextSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^Next(\.js)?\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^Next(\.js)?\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: NextSubLessonDef = {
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

### Next.js কোড উদাহরণ

\`\`\`text
${practice.exercise.nextExample}
\`\`\`

### ইন্টারঅ্যাক্টিভ প্রিভিউ (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
উপরের TryIt সিমুলেটরটি চালিয়ে **Run** করে দেখো, তারপর নিচের **সমাধান দেখো** খুলে Next.js সমাধানটির সাথে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`text
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### Next.js Example Snippet

\`\`\`text
${practice.exercise.nextExample}
\`\`\`

### Interactive Sandbox (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
Run the interactive simulator above to observe the behavior, then expand the solution to compare with the Next.js implementation.
[[/tip]]

[[solution]]
\`\`\`text
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: NextSubLessonDef = {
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

  const lesson3: NextSubLessonDef = {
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
