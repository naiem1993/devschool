export { SQL_GROUPS } from './groups'
export type {
  SqlChapterDef,
  SqlGroupDef,
  SqlGroupKey,
  SqlPracticeDef,
  SqlQuizDef,
  SqlSubLessonDef,
} from './types'

import { SQL_BATCH_01 } from './batch-01'
import { SQL_BATCH_02 } from './batch-02'
import { SQL_BATCH_03 } from './batch-03'
import { SQL_BATCH_04 } from './batch-04'
import { SQL_BATCH_05 } from './batch-05'
import { SQL_BATCH_06 } from './batch-06'
import { SQL_PRACTICE_B1_03 } from './practice-b1-03'
import { SQL_PRACTICE_B4_06 } from './practice-b4-06'
import { buildSqlChapterSubLessons } from './sublessons'
import type {
  SqlChapterDef,
  SqlPracticeDef,
  SqlSubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'ecommerce-db-project'])

export const SQL_PRACTICE: Record<string, SqlPracticeDef> = {
  ...SQL_PRACTICE_B1_03,
  ...SQL_PRACTICE_B4_06,
}

const rawChapters: SqlChapterDef[] = [
  ...SQL_BATCH_01,
  ...SQL_BATCH_02,
  ...SQL_BATCH_03,
  ...SQL_BATCH_04,
  ...SQL_BATCH_05,
  ...SQL_BATCH_06,
]

/** Combined SQL & PostgreSQL chapters. */
export const SQL_CHAPTERS: SqlChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getSqlChapterSubLessons(
  ch: SqlChapterDef
): SqlSubLessonDef[] {
  return buildSqlChapterSubLessons(ch, SQL_PRACTICE)
}
