export type HtmlGroupKey =
  | 'html-tutorial'
  | 'html-forms'
  | 'html-graphics'
  | 'html-media'
  | 'html-apis'

export type HtmlGroupDef = {
  key: HtmlGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type HtmlQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type HtmlQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: HtmlQuizOptionDef[]
}

export type HtmlChapterDef = {
  slug: string
  groupKey: HtmlGroupKey
  sortOrder: number
  titleBn: string
  titleEn: string
  /** Markdown content — NO leading H1 (page template renders title). */
  contentBn: string
  contentEn: string
  /** Keep null when runnable ```html blocks are embedded inline inside content. */
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: HtmlQuizDef[]
}
