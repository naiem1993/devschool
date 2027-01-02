import { ANGULAR_BATCH_01 } from './batch-01'
import { ANGULAR_BATCH_02 } from './batch-02'
import { ANGULAR_BATCH_03 } from './batch-03'
import { ANGULAR_BATCH_04 } from './batch-04'
import { ANGULAR_BATCH_05 } from './batch-05'
import { ANGULAR_PRACTICE_B1 } from './practice-b1'
import { ANGULAR_PRACTICE_B2 } from './practice-b2'
import { ANGULAR_PRACTICE_B3 } from './practice-b3'
import { ANGULAR_PRACTICE_B4 } from './practice-b4'
import { ANGULAR_PRACTICE_B5 } from './practice-b5'
import { buildAngularChapterSubLessons } from './sublessons'
import type {
  AngularChapterDef,
  AngularPracticeDef,
  AngularSubLessonDef,
} from './types'

export { ANGULAR_GROUPS } from './groups'
export type {
  AngularChapterDef,
  AngularGroupDef,
  AngularGroupKey,
  AngularPracticeDef,
  AngularQuizDef,
  AngularSubLessonDef,
} from './types'

export const ANGULAR_PRACTICE: Record<string, AngularPracticeDef> = {
  ...ANGULAR_PRACTICE_B1,
  ...ANGULAR_PRACTICE_B2,
  ...ANGULAR_PRACTICE_B3,
  ...ANGULAR_PRACTICE_B4,
  ...ANGULAR_PRACTICE_B5,
}

const SINGLE_PAGE_SLUGS = new Set(['home', 'task-tracker-project'])

const rawChapters: AngularChapterDef[] = [
  ...ANGULAR_BATCH_01,
  ...ANGULAR_BATCH_02,
  ...ANGULAR_BATCH_03,
  ...ANGULAR_BATCH_04,
  ...ANGULAR_BATCH_05,
]

/** Complete 25-chapter Modern Angular 19+ curriculum across 4 groups. */
export const ANGULAR_CHAPTERS: AngularChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getAngularChapterSubLessons(
  ch: AngularChapterDef
): AngularSubLessonDef[] {
  return buildAngularChapterSubLessons(ch, ANGULAR_PRACTICE)
}
