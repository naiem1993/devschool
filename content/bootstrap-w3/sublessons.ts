import type {
  BootstrapChapterDef,
  BootstrapPracticeDef,
  BootstrapSubLessonDef,
} from './types'

/**
 * Converts a Bootstrap chapter + optional practice spec into nested sub-lessons:
 *   1. {shortTitle}     → canonical /tutorials/bootstrap/{slug}
 *   2. Exercises        → /tutorials/bootstrap/{slug}/exercises
 *   3. Code Challenge   → /tutorials/bootstrap/{slug}/code-challenge
 */
export function buildBootstrapChapterSubLessons(
  ch: BootstrapChapterDef,
  practiceMap: Record<string, BootstrapPracticeDef>
): BootstrapSubLessonDef[] {
  if (ch.isSinglePage) return []

  const practice = ch.practice ?? practiceMap[ch.slug]
  const cleanTitleEn = ch.titleEn.replace(/^Bootstrap(\s*5)?\s+/i, '').trim()
  const cleanTitleBn = ch.titleBn.replace(/^Bootstrap(\s*5)?\s+/i, '').trim()

  const shortTitleEn = practice?.shortTitleEn ?? ch.shortTitleEn ?? cleanTitleEn
  const shortTitleBn = practice?.shortTitleBn ?? ch.shortTitleBn ?? cleanTitleBn

  const lesson1: BootstrapSubLessonDef = {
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

### Bootstrap লক্ষ্য কোড

\`\`\`text
${practice.exercise.bsExample}
\`\`\`

### লাইভ প্রিভিউ স্যান্ডবক্স (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
উপরের HTML/CSS কোডটা একটু বদলে **Run** চাপো, তারপর নিচের **সমাধান দেখো** খুলে Bootstrap 5 ক্লাসগুলোর সাথে মিলিয়ে নাও।
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionHtml}
\`\`\`
[[/solution]]

## প্র্যাকটিস কুইজ (Exercises)

[[quiz]]`

  const exerciseContentEn = `${practice.exercise.promptEn}

### Target Bootstrap 5 Markup

\`\`\`text
${practice.exercise.bsExample}
\`\`\`

### Live Preview Sandbox (TryIt)

\`\`\`html
${practice.exercise.starterHtml}
\`\`\`

[[tip]]
Edit the runnable sandbox and click **Run** to preview your UI, then open the solution toggle to compare against the clean Bootstrap 5 markup.
[[/tip]]

[[solution]]
\`\`\`html
${practice.exercise.solutionHtml}
\`\`\`
[[/solution]]

## Practice Drill

[[quiz]]`

  const lesson2: BootstrapSubLessonDef = {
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

\`\`\`html
${practice.challenge.starterHtml}
\`\`\`

[[tip]]
**হিন্ট:** ${practice.challenge.hintBn}
[[/tip]]

[[solution]]
আগে নিজে চেষ্টা করে নাও, তারপর নিচের ক্লিন Bootstrap সমাধানটি দেখো:

\`\`\`html
${practice.challenge.solutionHtml}
\`\`\`
[[/solution]]`

  const challengeContentEn = `${practice.challenge.briefEn}

## Challenge Requirements

${tasksMdEn}

## Starter Markup

\`\`\`html
${practice.challenge.starterHtml}
\`\`\`

[[tip]]
**Hint:** ${practice.challenge.hintEn}
[[/tip]]

[[solution]]
Give it a shot yourself first, then expand below for one clean Bootstrap 5 solution:

\`\`\`html
${practice.challenge.solutionHtml}
\`\`\`
[[/solution]]`

  const lesson3: BootstrapSubLessonDef = {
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
