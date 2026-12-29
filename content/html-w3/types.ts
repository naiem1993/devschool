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

export type HtmlPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    starterCode: string
    solutionCode: string
    quizzes: HtmlQuizDef[]
  }
  challenge: {
    briefBn: string
    briefEn: string
    tasksBn: string[]
    tasksEn: string[]
    starterCode: string
    solutionCode: string
    hintBn: string
    hintEn: string
  }
}

export type HtmlSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: HtmlQuizDef[]
}

export type HtmlChapterDef = {
  slug: string
  groupKey: HtmlGroupKey
  sortOrder: number
  titleBn: string
  titleEn: string
  /** True for single-page chapters (Home, Editors, Projects — no dropdown arrow in sidebar). */
  isSinglePage?: boolean
  /** Short title used for Lesson 1 inside nested chapters (e.g. "Basic", "Paragraphs"). */
  shortTitleBn?: string
  shortTitleEn?: string
  /** Markdown content — NO leading H1 (page template renders title). */
  contentBn: string
  contentEn: string
  /** Keep null when runnable ```html blocks are embedded inline inside content. */
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: HtmlQuizDef[]
  practice?: HtmlPracticeDef
}
