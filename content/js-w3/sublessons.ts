import type { JsChapterDef, JsPracticeDef, JsSubLessonDef } from './types'

/**
 * Converts a JavaScript chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/javascript/{slug}
 *   2. Exercises        → /tutorials/javascript/{slug}/exercises
 *   3. Code Challenge   → /tutorials/javascript/{slug}/code-challenge
 */
export function buildJsChapterSubLessons(
  ch: JsChapterDef,
  practiceMap: Record<string, JsPracticeDef>
): JsSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^(JavaScript|JS)\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^(JavaScript|JS)\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: JsSubLessonDef = {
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
নিজে JavaScript কোড বদলে **Run** চাপো—আটকে গেলে নিচের **সমাধান দেখো** খুলে মিলিয়ে নিতে পারো।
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
Edit the JavaScript directly and hit **Run** to verify the output before expanding the solution below.
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionCode}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: JsSubLessonDef = {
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
একবার নিজে চেষ্টা করার পর নিচের সমাধানটির সাথে মিলিয়ে দেখো:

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
Try solving it on your own first, then expand below to inspect one clean solution:

\`\`\`html
${practice.challenge.solutionCode}
\`\`\`
[[/solution]]`

  const lesson3: JsSubLessonDef = {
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
