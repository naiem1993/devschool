import { SASS_BATCH_01 } from './batch-01'
import { SASS_BATCH_02 } from './batch-02'
import { SASS_BATCH_03 } from './batch-03'
import { buildSassChapterSubLessons } from './sublessons'
import type {
  SassChapterDef,
  SassSubLessonDef,
} from './types'

import { SASS_PRACTICE } from './practice'

export { SASS_GROUPS } from './groups'
export { SASS_PRACTICE } from './practice'
export type {
  SassChapterDef,
  SassGroupDef,
  SassGroupKey,
  SassPracticeDef,
  SassQuizDef,
  SassSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'design-system-project'])

const rawChapters: SassChapterDef[] = [
  ...SASS_BATCH_01,
  ...SASS_BATCH_02,
  ...SASS_BATCH_03,
]

/** Combined Sass / SCSS W3Schools chapters. */
export const SASS_CHAPTERS: SassChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getSassChapterSubLessons(
  ch: SassChapterDef
): SassSubLessonDef[] {
  return buildSassChapterSubLessons(ch, SASS_PRACTICE)
}
