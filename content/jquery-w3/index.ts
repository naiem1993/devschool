import { JQUERY_BATCH_01 } from './batch-01'
import { JQUERY_BATCH_02 } from './batch-02'
import { JQUERY_BATCH_03 } from './batch-03'
import { JQUERY_BATCH_04 } from './batch-04'
import { JQUERY_PRACTICE_B1_02 } from './practice-b1-02'
import { JQUERY_PRACTICE_B3_04 } from './practice-b3-04'
import { buildJqueryChapterSubLessons } from './sublessons'
import type {
  JqueryChapterDef,
  JqueryPracticeDef,
  JquerySubLessonDef,
} from './types'

export { JQUERY_GROUPS } from './groups'
export type {
  JqueryChapterDef,
  JqueryGroupDef,
  JqueryGroupKey,
  JqueryPracticeDef,
  JqueryQuizDef,
  JquerySubLessonDef,
} from './types'

export const JQUERY_PRACTICE: Record<string, JqueryPracticeDef> = {
  ...JQUERY_PRACTICE_B1_02,
  ...JQUERY_PRACTICE_B3_04,
}

const SINGLE_PAGE_SLUGS = new Set(['home', 'interactive-faq-project'])

const rawChapters: JqueryChapterDef[] = [
  ...JQUERY_BATCH_01,
  ...JQUERY_BATCH_02,
  ...JQUERY_BATCH_03,
  ...JQUERY_BATCH_04,
]

/** Combined 20-chapter W3Schools-grade jQuery curriculum. */
export const JQUERY_CHAPTERS: JqueryChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getJqueryChapterSubLessons(
  ch: JqueryChapterDef
): JquerySubLessonDef[] {
  return buildJqueryChapterSubLessons(ch, JQUERY_PRACTICE)
}
