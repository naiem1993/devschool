export type GitGroupKey =
  | 'git-basics'
  | 'git-collab'
  | 'git-pro'

export type GitGroupDef = {
  key: GitGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type GitQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type GitQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: GitQuizOptionDef[]
}

export type GitPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    gitExample: string
    starterHtml: string
    solutionCode: string
    quizzes: GitQuizDef[]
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

export type GitSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: GitQuizDef[]
}

export type GitChapterDef = {
  slug: string
  groupKey: GitGroupKey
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
  quizzes: GitQuizDef[]
  practice?: GitPracticeDef
}
