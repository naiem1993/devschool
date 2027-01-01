/**
 * Direct CLI script to sync all W3Schools-curated courses into the database.
 * Runs directly via Prisma using the DATABASE_URL in your environment.
 *
 * Usage:
 *   npm run sync:all                # Sync all 13 courses
 *   npm run sync:all -- bootstrap   # Sync only bootstrap
 *   npm run sync:all -- bootstrap sass # Sync bootstrap and sass
 */

import prisma from '@/lib/prisma'
import { syncHtmlW3Course } from '@/lib/seed/sync-html-w3'
import { syncCssW3Course } from '@/lib/seed/sync-css-w3'
import { syncJsW3Course } from '@/lib/seed/sync-js-w3'
import { syncTsW3Course } from '@/lib/seed/sync-ts-w3'
import { syncReactW3Course } from '@/lib/seed/sync-react-w3'
import { syncTailwindW3Course } from '@/lib/seed/sync-tailwind-w3'
import { syncNodeW3Course } from '@/lib/seed/sync-node-w3'
import { syncNextW3Course } from '@/lib/seed/sync-next-w3'
import { syncSqlW3Course } from '@/lib/seed/sync-sql-w3'
import { syncPythonW3Course } from '@/lib/seed/sync-python-w3'
import { syncGitW3Course } from '@/lib/seed/sync-git-w3'
import { syncBootstrapW3Course } from '@/lib/seed/sync-bootstrap-w3'
import { syncSassW3Course } from '@/lib/seed/sync-sass-w3'

type SyncFn = (opts?: { clean?: boolean }) => Promise<{
  tutorialSlug: string
  chaptersCount: number
  lessonsCount: number
  quizzesCount: number
}>

const COURSES: Record<string, { label: string; run: SyncFn }> = {
  html: { label: 'HTML', run: syncHtmlW3Course },
  css: { label: 'CSS', run: syncCssW3Course },
  javascript: { label: 'JavaScript', run: syncJsW3Course },
  typescript: { label: 'TypeScript', run: syncTsW3Course },
  react: { label: 'React', run: syncReactW3Course },
  tailwind: { label: 'Tailwind CSS', run: syncTailwindW3Course },
  nodejs: { label: 'Node.js & Express', run: syncNodeW3Course },
  nextjs: { label: 'Next.js App Router', run: syncNextW3Course },
  sql: { label: 'SQL & PostgreSQL', run: syncSqlW3Course },
  python: { label: 'Python 3', run: syncPythonW3Course },
  git: { label: 'Git & GitHub', run: syncGitW3Course },
  bootstrap: { label: 'Bootstrap 5', run: syncBootstrapW3Course },
  sass: { label: 'Sass / SCSS', run: syncSassW3Course },
}

async function main() {
  const args = process.argv.slice(2).map((a) => a.toLowerCase().trim()).filter((a) => !a.startsWith('--'))
  const clean = process.argv.includes('--clean')

  const targetKeys = args.length > 0 ? args.filter((k) => COURSES[k]) : Object.keys(COURSES)

  if (targetKeys.length === 0) {
    console.error(`❌ No valid courses selected. Available: ${Object.keys(COURSES).join(', ')}`)
    process.exit(1)
  }

  console.log(`\n🚀 Starting DevSchool tutorial sync (${targetKeys.length} course(s))...`)
  if (clean) console.log(`⚠️  --clean mode: old/unused chapters will be removed.`)

  let totalChapters = 0
  let totalLessons = 0
  let totalQuizzes = 0

  for (const key of targetKeys) {
    const course = COURSES[key]
    console.log(`\n⏳ Syncing ${course.label} [${key}]...`)
    const start = Date.now()
    try {
      const res = await course.run({ clean })
      const dur = ((Date.now() - start) / 1000).toFixed(1)
      console.log(`   ✅ Synced ${res.chaptersCount} chapters, ${res.lessonsCount} sub-lessons, ${res.quizzesCount} quizzes (${dur}s)`)
      totalChapters += res.chaptersCount
      totalLessons += res.lessonsCount
      totalQuizzes += res.quizzesCount
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error(`   ❌ Failed to sync ${course.label}:`, msg)
    }
  }

  console.log(`\n🎉 All done! Total: ${totalChapters} chapters, ${totalLessons} sub-lessons, ${totalQuizzes} quizzes across ${targetKeys.length} courses.\n`)
}

main()
  .catch((err) => {
    console.error('Fatal error during sync:', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
