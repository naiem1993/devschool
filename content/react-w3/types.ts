export type ReactGroupKey =
  | 'react-basics'
  | 'react-state'
  | 'react-advanced'
  | 'react-real-world'

export type ReactGroupDef = {
  key: ReactGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type ReactQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type ReactQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: ReactQuizOptionDef[]
}

export type ReactPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    tsxExample: string
    starterCode: string
    solutionCode: string
    quizzes: ReactQuizDef[]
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

export type ReactSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: ReactQuizDef[]
}

export type ReactChapterDef = {
  slug: string
  groupKey: ReactGroupKey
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
  quizzes: ReactQuizDef[]
  practice?: ReactPracticeDef
}
