import prisma from '@/lib/prisma'
import { HTML_GROUPS, HTML_CHAPTERS, getChapterSubLessons } from '@/content/html-w3'
import { CSS_GROUPS, CSS_CHAPTERS, getCssChapterSubLessons } from '@/content/css-w3'
import { JS_GROUPS, JS_CHAPTERS, getJsChapterSubLessons } from '@/content/js-w3'
import { TS_GROUPS, TS_CHAPTERS, getTsChapterSubLessons } from '@/content/ts-w3'
import { REACT_GROUPS, REACT_CHAPTERS, getReactChapterSubLessons } from '@/content/react-w3'
import { TAILWIND_GROUPS, TAILWIND_CHAPTERS, getTailwindChapterSubLessons } from '@/content/tailwind-w3'
import { NODE_GROUPS, NODE_CHAPTERS, getNodeChapterSubLessons } from '@/content/node-w3'
import { NEXT_GROUPS, NEXT_CHAPTERS, getNextChapterSubLessons } from '@/content/next-w3'
import { SQL_GROUPS, SQL_CHAPTERS, getSqlChapterSubLessons } from '@/content/sql-w3'
import { PYTHON_GROUPS, PYTHON_CHAPTERS, getPythonChapterSubLessons } from '@/content/python-w3'
import { GIT_GROUPS, GIT_CHAPTERS, getGitChapterSubLessons } from '@/content/git-w3'
import { BOOTSTRAP_GROUPS, BOOTSTRAP_CHAPTERS, getBootstrapChapterSubLessons } from '@/content/bootstrap-w3'
import { SASS_GROUPS, SASS_CHAPTERS, getSassChapterSubLessons } from '@/content/sass-w3'
import { JQUERY_GROUPS, JQUERY_CHAPTERS, getJqueryChapterSubLessons } from '@/content/jquery-w3'
import { VUE_GROUPS, VUE_CHAPTERS, getVueChapterSubLessons } from '@/content/vue-w3'
import { ANGULAR_GROUPS, ANGULAR_CHAPTERS, getAngularChapterSubLessons } from '@/content/angular-w3'
import { C_GROUPS, C_CHAPTERS, getCChapterSubLessons } from '@/content/c-w3'
import { CPP_GROUPS, CPP_CHAPTERS, getCppChapterSubLessons } from '@/content/cpp-w3'

import { syncHtmlW3Course } from './sync-html-w3'
import { syncCssW3Course } from './sync-css-w3'
import { syncJsW3Course } from './sync-js-w3'
import { syncTsW3Course } from './sync-ts-w3'
import { syncReactW3Course } from './sync-react-w3'
import { syncTailwindW3Course } from './sync-tailwind-w3'
import { syncNodeW3Course } from './sync-node-w3'
import { syncNextW3Course } from './sync-next-w3'
import { syncSqlW3Course } from './sync-sql-w3'
import { syncPythonW3Course } from './sync-python-w3'
import { syncGitW3Course } from './sync-git-w3'
import { syncBootstrapW3Course } from './sync-bootstrap-w3'
import { syncSassW3Course } from './sync-sass-w3'
import { syncJqueryW3Course } from './sync-jquery-w3'
import { syncVueW3Course } from './sync-vue-w3'
import { syncAngularW3Course } from './sync-angular-w3'
import { syncCW3Course } from './sync-c-w3'
import { syncCppW3Course } from './sync-cpp-w3'

import {
  computeCourseFingerprint,
  evaluateCourseSyncStatus,
  type CourseSyncSnapshot,
  type CourseSyncStatusKind,
} from './sync-fingerprint'

const SYNC_STATE_KEY = 'tutorial_sync_state'

export type CourseSyncResult = {
  tutorialId: string
  tutorialSlug: string
  groupsCount: number
  chaptersCount: number
  lessonsCount: number
  quizzesCount: number
  removedChaptersCount: number
  removedGroupsCount: number
  syncedSlugs: string[]
}

export type SyncCourseDef = {
  slug: string
  label: string
  icon: string
  batchSize: number
  endpoint: string
  groups: unknown[]
  chapters: unknown[]
  getSubLessons: (ch: never) => unknown[]
  run: (opts?: {
    clean?: boolean
    slugs?: string[]
    offset?: number
    limit?: number
  }) => Promise<CourseSyncResult>
}

export const COURSE_SYNC_REGISTRY: SyncCourseDef[] = [
  {
    slug: 'html',
    label: 'HTML',
    icon: '🌐',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-html',
    groups: HTML_GROUPS,
    chapters: HTML_CHAPTERS,
    getSubLessons: getChapterSubLessons as (ch: never) => unknown[],
    run: syncHtmlW3Course,
  },
  {
    slug: 'css',
    label: 'CSS',
    icon: '🎨',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-css',
    groups: CSS_GROUPS,
    chapters: CSS_CHAPTERS,
    getSubLessons: getCssChapterSubLessons as (ch: never) => unknown[],
    run: syncCssW3Course,
  },
  {
    slug: 'javascript',
    label: 'JavaScript',
    icon: '🟨',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-js',
    groups: JS_GROUPS,
    chapters: JS_CHAPTERS,
    getSubLessons: getJsChapterSubLessons as (ch: never) => unknown[],
    run: syncJsW3Course,
  },
  {
    slug: 'typescript',
    label: 'TypeScript',
    icon: '🔷',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-ts',
    groups: TS_GROUPS,
    chapters: TS_CHAPTERS,
    getSubLessons: getTsChapterSubLessons as (ch: never) => unknown[],
    run: syncTsW3Course,
  },
  {
    slug: 'react',
    label: 'React',
    icon: '⚛️',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-react',
    groups: REACT_GROUPS,
    chapters: REACT_CHAPTERS,
    getSubLessons: getReactChapterSubLessons as (ch: never) => unknown[],
    run: syncReactW3Course,
  },
  {
    slug: 'tailwind',
    label: 'Tailwind CSS',
    icon: '🌊',
    batchSize: 20,
    endpoint: '/api/admin/tutorials/sync-tailwind',
    groups: TAILWIND_GROUPS,
    chapters: TAILWIND_CHAPTERS,
    getSubLessons: getTailwindChapterSubLessons as (ch: never) => unknown[],
    run: syncTailwindW3Course,
  },
  {
    slug: 'nodejs',
    label: 'Node.js & Express',
    icon: '🟢',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-node',
    groups: NODE_GROUPS,
    chapters: NODE_CHAPTERS,
    getSubLessons: getNodeChapterSubLessons as (ch: never) => unknown[],
    run: syncNodeW3Course,
  },
  {
    slug: 'nextjs',
    label: 'Next.js App Router',
    icon: '▲',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-next',
    groups: NEXT_GROUPS,
    chapters: NEXT_CHAPTERS,
    getSubLessons: getNextChapterSubLessons as (ch: never) => unknown[],
    run: syncNextW3Course,
  },
  {
    slug: 'sql',
    label: 'SQL & PostgreSQL',
    icon: '🗄️',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-sql',
    groups: SQL_GROUPS,
    chapters: SQL_CHAPTERS,
    getSubLessons: getSqlChapterSubLessons as (ch: never) => unknown[],
    run: syncSqlW3Course,
  },
  {
    slug: 'python',
    label: 'Python Tutorial',
    icon: '🐍',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-python',
    groups: PYTHON_GROUPS,
    chapters: PYTHON_CHAPTERS,
    getSubLessons: getPythonChapterSubLessons as (ch: never) => unknown[],
    run: syncPythonW3Course,
  },
  {
    slug: 'git',
    label: 'Git & GitHub',
    icon: '🔀',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-git',
    groups: GIT_GROUPS,
    chapters: GIT_CHAPTERS,
    getSubLessons: getGitChapterSubLessons as (ch: never) => unknown[],
    run: syncGitW3Course,
  },
  {
    slug: 'bootstrap',
    label: 'Bootstrap 5',
    icon: '🅱️',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-bootstrap',
    groups: BOOTSTRAP_GROUPS,
    chapters: BOOTSTRAP_CHAPTERS,
    getSubLessons: getBootstrapChapterSubLessons as (ch: never) => unknown[],
    run: syncBootstrapW3Course,
  },
  {
    slug: 'sass',
    label: 'Sass / SCSS',
    icon: '🎨',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-sass',
    groups: SASS_GROUPS,
    chapters: SASS_CHAPTERS,
    getSubLessons: getSassChapterSubLessons as (ch: never) => unknown[],
    run: syncSassW3Course,
  },
  {
    slug: 'jquery',
    label: 'jQuery',
    icon: '💎',
    batchSize: 20,
    endpoint: '/api/admin/tutorials/sync-jquery',
    groups: JQUERY_GROUPS,
    chapters: JQUERY_CHAPTERS,
    getSubLessons: getJqueryChapterSubLessons as (ch: never) => unknown[],
    run: syncJqueryW3Course,
  },
  {
    slug: 'vue',
    label: 'Vue.js 3',
    icon: '🟩',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-vue',
    groups: VUE_GROUPS,
    chapters: VUE_CHAPTERS,
    getSubLessons: getVueChapterSubLessons as (ch: never) => unknown[],
    run: syncVueW3Course,
  },
  {
    slug: 'angular',
    label: 'Angular',
    icon: '🅰️',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-angular',
    groups: ANGULAR_GROUPS,
    chapters: ANGULAR_CHAPTERS,
    getSubLessons: getAngularChapterSubLessons as (ch: never) => unknown[],
    run: syncAngularW3Course,
  },
  {
    slug: 'c',
    label: 'C Programming',
    icon: '🇨',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-c',
    groups: C_GROUPS,
    chapters: C_CHAPTERS,
    getSubLessons: getCChapterSubLessons as (ch: never) => unknown[],
    run: syncCW3Course,
  },
  {
    slug: 'cpp',
    label: 'C++',
    icon: '⚡',
    batchSize: 15,
    endpoint: '/api/admin/tutorials/sync-cpp',
    groups: CPP_GROUPS,
    chapters: CPP_CHAPTERS,
    getSubLessons: getCppChapterSubLessons as (ch: never) => unknown[],
    run: syncCppW3Course,
  },
]

export type CourseSyncOverviewItem = {
  slug: string
  label: string
  icon: string
  batchSize: number
  endpoint: string
  codeChapters: number
  codeLessons: number
  codeGroups: number
  codeHash: string
  dbChapters: number
  dbLessons: number
  tutorialId: string | null
  status: CourseSyncStatusKind
  reason: string
  needsSync: boolean
  chaptersDelta: number
  lessonsDelta: number
  lastSyncedAt: string | null
}

function getCourseCodeMeta(def: SyncCourseDef) {
  const chaptersWithSubs = def.chapters.map((ch) => ({
    chapter: ch,
    subLessons: def.getSubLessons(ch as never),
  }))
  const codeChapters = def.chapters.length
  const codeLessons = chaptersWithSubs.reduce((sum, item) => sum + item.subLessons.length, 0)
  const codeGroups = def.groups.length
  const codeHash = computeCourseFingerprint({
    slug: def.slug,
    groups: def.groups,
    chapters: chaptersWithSubs,
  })
  return { codeChapters, codeLessons, codeGroups, codeHash }
}

function parseSyncStateMap(raw: unknown): Record<string, CourseSyncSnapshot> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  return raw as Record<string, CourseSyncSnapshot>
}

export async function markCourseSynced(slug: string): Promise<CourseSyncSnapshot | null> {
  const def = COURSE_SYNC_REGISTRY.find((c) => c.slug === slug)
  if (!def) return null

  const meta = getCourseCodeMeta(def)
  const snapshot: CourseSyncSnapshot = {
    hash: meta.codeHash,
    chaptersCount: meta.codeChapters,
    subLessonsCount: meta.codeLessons,
    groupsCount: meta.codeGroups,
    syncedAt: new Date().toISOString(),
  }

  const existing = await prisma.siteSettings.findUnique({
    where: { key: SYNC_STATE_KEY },
    select: { value: true },
  })
  const prevMap = parseSyncStateMap(existing?.value)
  const nextMap = { ...prevMap, [slug]: snapshot }

  await prisma.siteSettings.upsert({
    where: { key: SYNC_STATE_KEY },
    update: { value: nextMap },
    create: {
      key: SYNC_STATE_KEY,
      value: nextMap,
      description: 'Tracks last-synced codebase content hashes per tutorial slug',
    },
  })

  return snapshot
}

export async function getCourseSyncOverview(): Promise<CourseSyncOverviewItem[]> {
  const slugs = COURSE_SYNC_REGISTRY.map((c) => c.slug)

  const [settingRow, dbTutorials] = await Promise.all([
    prisma.siteSettings.findUnique({
      where: { key: SYNC_STATE_KEY },
      select: { value: true },
    }),
    prisma.tutorial.findMany({
      where: { slug: { in: slugs } },
      select: {
        id: true,
        slug: true,
        chapters: {
          select: {
            _count: { select: { lessons: true } },
          },
        },
      },
    }),
  ])

  const savedMap = parseSyncStateMap(settingRow?.value)
  const dbBySlug = new Map(dbTutorials.map((t) => [t.slug, t]))

  return COURSE_SYNC_REGISTRY.map((def) => {
    const meta = getCourseCodeMeta(def)
    const dbTut = dbBySlug.get(def.slug)
    const dbChapters = dbTut?.chapters.length ?? 0
    const dbLessons =
      dbTut?.chapters.reduce((sum, ch) => sum + ch._count.lessons, 0) ?? 0
    const saved = savedMap[def.slug] ?? null

    const evalRes = evaluateCourseSyncStatus({
      codeHash: meta.codeHash,
      codeChapters: meta.codeChapters,
      codeLessons: meta.codeLessons,
      dbChapters,
      dbLessons,
      saved,
    })

    return {
      slug: def.slug,
      label: def.label,
      icon: def.icon,
      batchSize: def.batchSize,
      endpoint: def.endpoint,
      codeChapters: meta.codeChapters,
      codeLessons: meta.codeLessons,
      codeGroups: meta.codeGroups,
      codeHash: meta.codeHash,
      dbChapters,
      dbLessons,
      tutorialId: dbTut?.id ?? null,
      status: evalRes.status,
      reason: evalRes.reason,
      needsSync: evalRes.needsSync,
      chaptersDelta: evalRes.chaptersDelta,
      lessonsDelta: evalRes.lessonsDelta,
      lastSyncedAt: saved?.syncedAt ?? null,
    }
  })
}

export async function syncCourseBySlug(
  slug: string,
  options?: {
    clean?: boolean
    slugs?: string[]
    offset?: number
    limit?: number
    recordHash?: boolean
  }
): Promise<CourseSyncResult> {
  const def = COURSE_SYNC_REGISTRY.find((c) => c.slug === slug)
  if (!def) {
    throw new Error(`Unknown course slug: ${slug}`)
  }
  const result = await def.run(options)
  if (options?.recordHash !== false) {
    await markCourseSynced(slug)
  }
  return result
}
