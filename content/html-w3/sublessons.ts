import type { HtmlChapterDef, HtmlPracticeDef, HtmlSubLessonDef } from './types'

/**
 * Converts a chapter + optional practice spec into its database lessons.
 * - Single-page chapters (Home, Editors, Project I, Project II) return []
 *   so they render directly at /tutorials/html/{slug} with NO dropdown arrow.
 * - All topic chapters return 3 nested sub-lessons matching W3Schools:
 *     1. {shortTitle}     → canonical /tutorials/html/{slug}
 *     2. Exercises        → /tutorials/html/{slug}/exercises
 *     3. Code Challenge   → /tutorials/html/{slug}/code-challenge
 */
export function buildChapterSubLessons(
  ch: HtmlChapterDef,
  practiceMap: Record<string, HtmlPracticeDef>
): HtmlSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^HTML\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^HTML\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: HtmlSubLessonDef = {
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

  if (!practice) {
    return [lesson1]
  }

  const exerciseContentBn = `${practice.exercise.promptBn}

\`\`\`html
${practice.exercise.starterCode}
\`\`\`

[[tip]]
নিজে কোড এডিট করে **Run** চাপো—ভুল হলে নিচের **সমাধান দেখো** বাটন খুলে মিলিয়ে নিতে পারো।
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

\`\`\`html
${practice.exercise.starterCode}
\`\`\`

[[tip]]
Edit the snippet directly and hit **Run** to verify your output before opening the answer key below.
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: HtmlSubLessonDef = {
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

## স্টার্টার কোড (TryIt)

\`\`\`html
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
একবার নিজে চেষ্টা করার পর নিচের সমাধানটির সাথে মিলিয়ে দেখো:

\`\`\`html
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Workspace

\`\`\`html
${practice.challenge.starterCode}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Try solving it on your own first, then expand below to compare with one clean solution:

\`\`\`html
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const lesson3: HtmlSubLessonDef = {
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
