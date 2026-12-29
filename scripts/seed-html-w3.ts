/**
 * CLI wrapper around syncHtmlW3Course().
 *
 * Usage:
 *   npm run seed:html:w3              → upsert Tutorial + ChapterGroups + Chapters + Quizzes
 *   npm run seed:html:w3 -- --clean   → ALSO remove old/test chapters & groups inside 'html'
 *   npm run seed:html:w3 -- home      → upsert only specific chapter slug(s)
 */

import prisma from '../lib/prisma'
import { syncHtmlW3Course } from '../lib/seed/sync-html-w3'

async function main() {
  const args = process.argv.slice(2).map((s) => s.trim()).filter(Boolean)
  const clean = args.includes('--clean')
  const slugs = args.filter((a) => !a.startsWith('--'))

  console.log(`\nSyncing W3Schools HTML course${clean ? ' (with --clean)' : ''}...`)
  const res = await syncHtmlW3Course({ clean, slugs })

  if (clean) {
    console.log(
      `Cleaned inside '${res.tutorialSlug}': removed ${res.removedChaptersCount} old chapter(s), ${res.removedGroupsCount} old group(s).`,
    )
  }

  for (const slug of res.syncedSlugs) {
    console.log(`  ✓ ${slug}`)
  }

  const allTutorials = await prisma.tutorial.findMany({
    select: { slug: true, titleEn: true, titleBn: true, isPublished: true },
    orderBy: { createdAt: 'asc' },
  })
  console.log('\nCurrent Tutorials in DB:')
  for (const t of allTutorials) {
    console.log(`  - ${t.slug} (${t.titleEn ?? t.titleBn}) [${t.isPublished ? 'published' : 'draft'}]`)
  }

  console.log(
    `\nDone! Upserted ${res.groupsCount} group(s), ${res.chaptersCount} chapter(s), ${res.lessonsCount} sub-lesson(s), ${res.quizzesCount} quiz question(s).\n`,
  )
}

main()
  .catch((err) => {
    console.error('HTML W3 seed failed:', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
