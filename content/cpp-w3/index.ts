import { CPP_BATCH_01 } from './batch-01'
import { CPP_BATCH_02 } from './batch-02'
import { CPP_BATCH_03 } from './batch-03'
import { CPP_BATCH_04 } from './batch-04'
import { CPP_BATCH_05 } from './batch-05'
import { CPP_BATCH_06 } from './batch-06'
import { CPP_PRACTICE_B1 } from './practice-b1'
import { CPP_PRACTICE_B2 } from './practice-b2'
import { CPP_PRACTICE_B3 } from './practice-b3'
import { CPP_PRACTICE_B4 } from './practice-b4'
import { CPP_PRACTICE_B5 } from './practice-b5'
import { CPP_PRACTICE_B6 } from './practice-b6'
import { buildCppChapterSubLessons } from './sublessons'
import type {
  CppChapterDef,
  CppPracticeDef,
  CppSubLessonDef,
} from './types'

export { CPP_GROUPS } from './groups'
export type {
  CppChapterDef,
  CppGroupDef,
  CppGroupKey,
  CppPracticeDef,
  CppQuizDef,
  CppSubLessonDef,
} from './types'

export const CPP_PRACTICE: Record<string, CppPracticeDef> = {
  ...CPP_PRACTICE_B1,
  ...CPP_PRACTICE_B2,
  ...CPP_PRACTICE_B3,
  ...CPP_PRACTICE_B4,
  ...CPP_PRACTICE_B5,
  ...CPP_PRACTICE_B6,
}

const SINGLE_PAGE_SLUGS = new Set(['home', 'bank-system-project'])

const rawChapters: CppChapterDef[] = [
  ...CPP_BATCH_01,
  ...CPP_BATCH_02,
  ...CPP_BATCH_03,
  ...CPP_BATCH_04,
  ...CPP_BATCH_05,
  ...CPP_BATCH_06,
]

/** Modern C++20/C++23 curriculum (building 5 chapters per batch). */
export const CPP_CHAPTERS: CppChapterDef[] = rawChapters.map((ch, idx) => ({
  ...ch,
  sortOrder: idx + 1,
  isSinglePage: ch.isSinglePage ?? SINGLE_PAGE_SLUGS.has(ch.slug),
}))

/** Returns nested sub-lessons for a chapter (empty array for single-page chapters). */
export function getCppChapterSubLessons(
  ch: CppChapterDef
): CppSubLessonDef[] {
  return buildCppChapterSubLessons(ch, CPP_PRACTICE)
}
