export type TailwindGroupKey =
  | 'tw-basics'
  | 'tw-layout'
  | 'tw-responsive'
  | 'tw-real-world'

export type TailwindGroupDef = {
  key: TailwindGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type TailwindQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type TailwindQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: TailwindQuizOptionDef[]
}

export type TailwindPracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    twExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: TailwindQuizDef[]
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

export type TailwindSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: TailwindQuizDef[]
}

export type TailwindChapterDef = {
  slug: string
  groupKey: TailwindGroupKey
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
  quizzes: TailwindQuizDef[]
  practice?: TailwindPracticeDef
}
