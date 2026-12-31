export type NodeGroupKey =
  | 'node-basics'
  | 'node-core'
  | 'node-express'
  | 'node-production'

export type NodeGroupDef = {
  key: NodeGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type NodeQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type NodeQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: NodeQuizOptionDef[]
}

export type NodePracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    nodeExample: string
    starterHtml: string
    solutionCode: string
    quizzes: NodeQuizDef[]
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

export type NodeSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: NodeQuizDef[]
}

export type NodeChapterDef = {
  slug: string
  groupKey: NodeGroupKey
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
  quizzes: NodeQuizDef[]
  practice?: NodePracticeDef
}
