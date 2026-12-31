export type PyGroupKey =
  | 'py-basics'
  | 'py-structures'
  | 'py-intermediate'
  | 'py-real-world'

export type PyGroupDef = {
  key: PyGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type PyQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type PyQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: PyQuizOptionDef[]
}

export type PyPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    pyExample: string
    starterHtml: string
    solutionCode: string
    quizzes: PyQuizDef[]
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

export type PySubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: PyQuizDef[]
}

export type PyChapterDef = {
  slug: string
  groupKey: PyGroupKey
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
  quizzes: PyQuizDef[]
  practice?: PyPracticeDef
}
