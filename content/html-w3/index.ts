export { HTML_GROUPS } from './groups'
export type { HtmlChapterDef, HtmlGroupDef, HtmlGroupKey, HtmlQuizDef } from './types'

import { BATCH_01 } from './batch-01'
import { BATCH_02 } from './batch-02'
import { BATCH_03 } from './batch-03'
import { BATCH_04 } from './batch-04'
import { BATCH_05 } from './batch-05'
import type { HtmlChapterDef } from './types'

/**
 * Combined W3Schools-ordered HTML chapters.
 * Append each new batch here (BATCH_02, BATCH_03, ...).
 */
export const HTML_CHAPTERS: HtmlChapterDef[] = [
  ...BATCH_01,
  ...BATCH_02,
  ...BATCH_03,
  ...BATCH_04,
  ...BATCH_05,
]
