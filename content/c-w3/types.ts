export type CGroupKey =
  | 'c-basics'
  | 'c-arrays-functions'
  | 'c-pointers-memory'
  | 'c-files-project'

export type CGroupDef = {
  key: CGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type CQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type CQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: CQuizOptionDef[]
}

export type CPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    cExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: CQuizDef[]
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

export type CSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: CQuizDef[]
}

export type CChapterDef = {
  slug: string
  groupKey: CGroupKey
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
  quizzes: CQuizDef[]
  practice?: CPracticeDef
}
