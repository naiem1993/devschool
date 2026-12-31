export { PYTHON_GROUPS } from './groups'
export type {
  PyChapterDef,
  PyGroupDef,
  PyGroupKey,
  PyPracticeDef,
  PyQuizDef,
  PySubLessonDef,
} from './types'

import { PYTHON_BATCH_01 } from './batch-01'
import { PYTHON_BATCH_02 } from './batch-02'
import { PYTHON_BATCH_03 } from './batch-03'
import { PYTHON_BATCH_04 } from './batch-04'
import { PYTHON_BATCH_05 } from './batch-05'
import { PYTHON_BATCH_06 } from './batch-06'
import { PYTHON_BATCH_07 } from './batch-07'
import { PYTHON_BATCH_08 } from './batch-08'
import { PYTHON_PRACTICE_B1_04 } from './practice-b1-04'
import { PYTHON_PRACTICE_B5_08 } from './practice-b5-08'
import { buildPyChapterSubLessons } from './sublessons'
import type {
  PyChapterDef,
  PyPracticeDef,
  PySubLessonDef,
} from './types'

const SINGLE_PAGE_SLUGS = new Set(['home', 'expense-cli-project'])

export const PYTHON_PRACTICE: Record<string, PyPracticeDef> = {
  ...PYTHON_PRACTICE_B1_04,
  ...PYTHON_PRACTICE_B5_08,
}

const rawChapters: PyChapterDef[] = [
  ...PYTHON_BATCH_01,
  ...PYTHON_BATCH_02,
  ...PYTHON_BATCH_03,
  ...PYTHON_BATCH_04,
  ...PYTHON_BATCH_05,
  ...PYTHON_BATCH_06,
  ...PYTHON_BATCH_07,
  ...PYTHON_BATCH_08,
]

/** Combined Python 3 chapters. */
export const PYTHON_CHAPTERS: PyChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getPythonChapterSubLessons(
  ch: PyChapterDef
): PySubLessonDef[] {
  return buildPyChapterSubLessons(ch, PYTHON_PRACTICE)
}
