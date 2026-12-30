export type JsGroupKey =
  | 'js-tutorial'
  | 'js-logic'
  | 'js-modern'
  | 'js-dom'

export type JsGroupDef = {
  key: JsGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type JsQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type JsQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: JsQuizOptionDef[]
}

export type JsPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    starterCode: string
    solutionCode: string
    quizzes: JsQuizDef[]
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

export type JsSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: JsQuizDef[]
}

export type JsChapterDef = {
  slug: string
  groupKey: JsGroupKey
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
  quizzes: JsQuizDef[]
  practice?: JsPracticeDef
}
