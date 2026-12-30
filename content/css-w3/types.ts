export type CssGroupKey =
  | 'css-tutorial'
  | 'css-advanced'
  | 'css-responsive'
  | 'css-grid'

export type CssGroupDef = {
  key: CssGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type CssQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type CssQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: CssQuizOptionDef[]
}

export type CssPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    starterCode: string
    solutionCode: string
    quizzes: CssQuizDef[]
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

export type CssSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: CssQuizDef[]
}

export type CssChapterDef = {
  slug: string
  groupKey: CssGroupKey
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
  quizzes: CssQuizDef[]
  practice?: CssPracticeDef
}
