export type SassGroupKey = 'sass-basics' | 'sass-modular' | 'sass-pro'

export type SassGroupDef = {
  key: SassGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type SassQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type SassQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: SassQuizOptionDef[]
}

export type SassPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    scssExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: SassQuizDef[]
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

export type SassSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: SassQuizDef[]
}

export type SassChapterDef = {
  slug: string
  groupKey: SassGroupKey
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
  quizzes: SassQuizDef[]
  practice?: SassPracticeDef
}
