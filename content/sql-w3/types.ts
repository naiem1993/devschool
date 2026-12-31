export type SqlGroupKey =
  | 'sql-basics'
  | 'sql-joins'
  | 'sql-postgres'
  | 'sql-real-world'

export type SqlGroupDef = {
  key: SqlGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type SqlQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type SqlQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: SqlQuizOptionDef[]
}

export type SqlPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    sqlExample: string
    starterHtml: string
    solutionCode: string
    quizzes: SqlQuizDef[]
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

export type SqlSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: SqlQuizDef[]
}

export type SqlChapterDef = {
  slug: string
  groupKey: SqlGroupKey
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
  quizzes: SqlQuizDef[]
  practice?: SqlPracticeDef
}
