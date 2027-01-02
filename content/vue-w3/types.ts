export type VueGroupKey =
  | 'vue-basics'
  | 'vue-components'
  | 'vue-composition'
  | 'vue-pro'

export type VueGroupDef = {
  key: VueGroupKey
  titleBn: string
  titleEn: string
  sortOrder: number
}

export type VueQuizOptionDef = {
  textBn: string
  textEn: string
  isCorrect: boolean
}

export type VueQuizDef = {
  /** Matches the Nth [[quiz]] marker in content (1-based) */
  orderIndex: number
  questionBn: string
  questionEn: string
  explanationBn: string
  explanationEn: string
  options: VueQuizOptionDef[]
}

export type VuePracticeDef = {
  shortTitleBn: string
  shortTitleEn: string
  exercise: {
    promptBn: string
    promptEn: string
    vueExample: string
    starterHtml: string
    solutionHtml: string
    quizzes: VueQuizDef[]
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

export type VueSubLessonDef = {
  slug: string
  sortOrder: number
  titleBn: string
  titleEn: string
  contentBn: string
  contentEn: string
  codeExampleBn?: string | null
  codeExampleEn?: string | null
  quizzes: VueQuizDef[]
}

export type VueChapterDef = {
  slug: string
  groupKey: VueGroupKey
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
  quizzes: VueQuizDef[]
  practice?: VuePracticeDef
}
