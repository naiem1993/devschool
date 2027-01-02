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
import { COURSE_SYNC_REGISTRY, syncCourseBySlug } from '@/lib/seed/sync-registry'

async function main() {
  const args = process.argv.slice(2).map((a) => a.toLowerCase().trim()).filter((a) => !a.startsWith('--'))
  const clean = process.argv.includes('--clean')

  const validSlugs = new Set(COURSE_SYNC_REGISTRY.map((c) => c.slug))
  const targetCourses =
    args.length > 0
      ? COURSE_SYNC_REGISTRY.filter((c) => args.includes(c.slug))
      : COURSE_SYNC_REGISTRY

  if (targetCourses.length === 0) {
    console.error(`❌ No valid courses selected. Available: ${Array.from(validSlugs).join(', ')}`)
    process.exit(1)
  }

  console.log(`\n🚀 Starting DevSchool tutorial sync (${targetCourses.length} course(s))...`)
  if (clean) console.log(`⚠️  --clean mode: old/unused chapters will be removed.`)

  let totalChapters = 0
  let totalLessons = 0
  let totalQuizzes = 0

  for (const course of targetCourses) {
    console.log(`\n⏳ Syncing ${course.label} [${course.slug}]...`)
    const start = Date.now()
    try {
      const res = await syncCourseBySlug(course.slug, { clean, recordHash: true })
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

  console.log(`\n🎉 All done! Total: ${totalChapters} chapters, ${totalLessons} sub-lessons, ${totalQuizzes} quizzes across ${targetCourses.length} courses.\n`)
}

main()
  .catch((err) => {
    console.error('Fatal error during sync:', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
