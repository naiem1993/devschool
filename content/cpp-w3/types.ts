export type CppGroupKey =
  | 'cpp-basics'
  | 'cpp-oop'
  | 'cpp-stl'
  | 'cpp-pro'

export type CppGroupDef = {
  key: CppGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type CppQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type CppQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: CppQuizOptionDef[]
}

export type CppPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    cppExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: CppQuizDef[]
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

export type CppSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: CppQuizDef[]
}

export type CppChapterDef = {
  slug: string
  groupKey: CppGroupKey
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
  quizzes: CppQuizDef[]
  practice?: CppPracticeDef
}
