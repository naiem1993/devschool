export { BOOTSTRAP_GROUPS } from './groups'
export type {
  BootstrapChapterDef,
  BootstrapGroupDef,
  BootstrapGroupKey,
  BootstrapPracticeDef,
  BootstrapQuizDef,
  BootstrapSubLessonDef,
} from './types'

import { BOOTSTRAP_BATCH_01 } from './batch-01'
import { BOOTSTRAP_BATCH_02 } from './batch-02'
import { BOOTSTRAP_BATCH_03 } from './batch-03'
import { BOOTSTRAP_BATCH_04 } from './batch-04'
import { BOOTSTRAP_BATCH_05 } from './batch-05'
import { BOOTSTRAP_PRACTICE_B1_03 } from './practice-b1-03'
import { BOOTSTRAP_PRACTICE_B4_05 } from './practice-b4-05'
import { buildBootstrapChapterSubLessons } from './sublessons'
import type {
  BootstrapChapterDef,
  BootstrapPracticeDef,
  BootstrapSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'portfolio-dashboard-project'])

export const BOOTSTRAP_PRACTICE: Record<string, BootstrapPracticeDef> = {
  ...BOOTSTRAP_PRACTICE_B1_03,
  ...BOOTSTRAP_PRACTICE_B4_05,
}

const rawChapters: BootstrapChapterDef[] = [
  ...BOOTSTRAP_BATCH_01,
  ...BOOTSTRAP_BATCH_02,
  ...BOOTSTRAP_BATCH_03,
  ...BOOTSTRAP_BATCH_04,
  ...BOOTSTRAP_BATCH_05,
]

/** Combined Bootstrap 5 W3Schools chapters. */
export const BOOTSTRAP_CHAPTERS: BootstrapChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getBootstrapChapterSubLessons(
  ch: BootstrapChapterDef
): BootstrapSubLessonDef[] {
  return buildBootstrapChapterSubLessons(ch, BOOTSTRAP_PRACTICE)
}
