export { TAILWIND_GROUPS } from './groups'
export type {
  TailwindChapterDef,
  TailwindGroupDef,
  TailwindGroupKey,
  TailwindPracticeDef,
  TailwindQuizDef,
  TailwindSubLessonDef,
} from './types'

import { TAILWIND_BATCH_01 } from './batch-01'
import { TAILWIND_BATCH_02 } from './batch-02'
import { TAILWIND_BATCH_03 } from './batch-03'
import { TAILWIND_BATCH_04 } from './batch-04'
import { TAILWIND_PRACTICE_B1_02 } from './practice-b1-02'
import { TAILWIND_PRACTICE_B3_04 } from './practice-b3-04'
import { buildTailwindChapterSubLessons } from './sublessons'
import type {
  TailwindChapterDef,
  TailwindPracticeDef,
  TailwindSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'landing-page-project'])

export const TAILWIND_PRACTICE: Record<string, TailwindPracticeDef> = {
  ...TAILWIND_PRACTICE_B1_02,
  ...TAILWIND_PRACTICE_B3_04,
}

const rawChapters: TailwindChapterDef[] = [
  ...TAILWIND_BATCH_01,
  ...TAILWIND_BATCH_02,
  ...TAILWIND_BATCH_03,
  ...TAILWIND_BATCH_04,
]

/** Combined modern Tailwind CSS v4 chapters. */
export const TAILWIND_CHAPTERS: TailwindChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getTailwindChapterSubLessons(
  ch: TailwindChapterDef
): TailwindSubLessonDef[] {
  return buildTailwindChapterSubLessons(ch, TAILWIND_PRACTICE)
}
