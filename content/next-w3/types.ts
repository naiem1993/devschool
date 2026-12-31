export type NextGroupKey =
  | 'next-basics'
  | 'next-rendering'
  | 'next-fullstack'
  | 'next-production'

export type NextGroupDef = {
  key: NextGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type NextQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type NextQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: NextQuizOptionDef[]
}

export type NextPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    nextExample: string
    starterHtml: string
    solutionCode: string
    quizzes: NextQuizDef[]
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

export type NextSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: NextQuizDef[]
}

export type NextChapterDef = {
  slug: string
  groupKey: NextGroupKey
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
  quizzes: NextQuizDef[]
  practice?: NextPracticeDef
}
