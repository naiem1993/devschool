export { HTML_GROUPS } from './groups'
export type { HtmlChapterDef, HtmlGroupDef, HtmlGroupKey, HtmlQuizDef } from './types'

import { BATCH_01 } from './batch-01'
import type { HtmlChapterDef } from './types'

/**
 * Combined W3Schools-ordered HTML chapters.
 * Append each new batch here (BATCH_02, BATCH_03, ...).
 */
export const HTML_CHAPTERS: HtmlChapterDef[] = [
  ...BATCH_01,
]
