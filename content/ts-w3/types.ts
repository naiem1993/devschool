export type TsGroupKey =
  | 'ts-basics'
  | 'ts-core'
  | 'ts-generics'
  | 'ts-real-world'

export type TsGroupDef = {
  key: TsGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type TsQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type TsQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: TsQuizOptionDef[]
}

export type TsPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    tsExample: string
    starterCode: string
    solutionCode: string
    quizzes: TsQuizDef[]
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

export type TsSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: TsQuizDef[]
}

export type TsChapterDef = {
  slug: string
  groupKey: TsGroupKey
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
  quizzes: TsQuizDef[]
  practice?: TsPracticeDef
}
