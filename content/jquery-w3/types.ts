export type JqueryGroupKey =
  | 'jquery-tutorial'
  | 'jquery-effects'
  | 'jquery-dom'
  | 'jquery-ajax'

export type JqueryGroupDef = {
  key: JqueryGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type JqueryQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type JqueryQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: JqueryQuizOptionDef[]
}

export type JqueryPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    jqueryExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: JqueryQuizDef[]
  }
  challenge: {
    briefBn: string
    briefEn: string
    tasksBn: string[]
    tasksEn: string[]
    starterHtml: string
    solutionHtml: string
    hintBn: string
    hintEn: string
  }
}

export type JquerySubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: JqueryQuizDef[]
}

export type JqueryChapterDef = {
  slug: string
  groupKey: JqueryGroupKey
  sortOrder: number
  titleBn: string
  titleEn: string
  isSinglePage?: boolean
  shortTitleBn?: string
  shortTitleEn?: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: JqueryQuizDef[]
  practice?: JqueryPracticeDef
}
