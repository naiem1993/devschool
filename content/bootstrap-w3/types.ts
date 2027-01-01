export type BootstrapGroupKey =
  | 'bs-basics'
  | 'bs-components'
  | 'bs-forms-utils'
  | 'bs-grid-project'

export type BootstrapGroupDef = {
  key: BootstrapGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type BootstrapQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type BootstrapQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: BootstrapQuizOptionDef[]
}

export type BootstrapPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    bsExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: BootstrapQuizDef[]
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

export type BootstrapSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: BootstrapQuizDef[]
}

export type BootstrapChapterDef = {
  slug: string
  groupKey: BootstrapGroupKey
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
  quizzes: BootstrapQuizDef[]
  practice?: BootstrapPracticeDef
}
