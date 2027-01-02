export type AngularGroupKey =
  | 'angular-basics'
  | 'angular-components'
  | 'angular-architecture'
  | 'angular-pro'

export type AngularGroupDef = {
  key: AngularGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type AngularQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type AngularQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: AngularQuizOptionDef[]
}

export type AngularPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    tsExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: AngularQuizDef[]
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

export type AngularSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: AngularQuizDef[]
}

export type AngularChapterDef = {
  slug: string
  groupKey: AngularGroupKey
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
  quizzes: AngularQuizDef[]
  practice?: AngularPracticeDef
}
