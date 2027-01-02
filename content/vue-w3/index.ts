import { VUE_BATCH_01 } from './batch-01'
import { VUE_BATCH_02 } from './batch-02'
import { VUE_BATCH_03 } from './batch-03'
import { VUE_BATCH_04 } from './batch-04'
import { VUE_BATCH_05 } from './batch-05'
import { VUE_PRACTICE_B1 } from './practice-b1'
import { VUE_PRACTICE_B2 } from './practice-b2'
import { VUE_PRACTICE_B3 } from './practice-b3'
import { VUE_PRACTICE_B4 } from './practice-b4'
import { VUE_PRACTICE_B5 } from './practice-b5'
import { buildVueChapterSubLessons } from './sublessons'
import type {
  VueChapterDef,
  VuePracticeDef,
  VueSubLessonDef,
} from './types'

export { VUE_GROUPS } from './groups'
export type {
  VueChapterDef,
  VueGroupDef,
  VueGroupKey,
  VuePracticeDef,
  VueQuizDef,
  VueSubLessonDef,
} from './types'

export const VUE_PRACTICE: Record<string, VuePracticeDef> = {
  ...VUE_PRACTICE_B1,
  ...VUE_PRACTICE_B2,
  ...VUE_PRACTICE_B3,
  ...VUE_PRACTICE_B4,
  ...VUE_PRACTICE_B5,
}

const SINGLE_PAGE_SLUGS = new Set(['home', 'task-board-project'])

const rawChapters: VueChapterDef[] = [
  ...VUE_BATCH_01,
  ...VUE_BATCH_02,
  ...VUE_BATCH_03,
  ...VUE_BATCH_04,
  ...VUE_BATCH_05,
]

/** Modern Vue.js 3 curriculum (building 5 chapters per batch). */
export const VUE_CHAPTERS: VueChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getVueChapterSubLessons(
  ch: VueChapterDef
): VueSubLessonDef[] {
  return buildVueChapterSubLessons(ch, VUE_PRACTICE)
}
