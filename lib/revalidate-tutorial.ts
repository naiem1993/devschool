import 'server-only'
import { revalidatePath } from 'next/cache'
import prisma from '@/lib/prisma'

/**
 * Tutorial mutation-এর পর সব relevant cached path revalidate করি।
 *
 * Home + categories + sitemap — tutorial list বদলাতে পারে
 * /tutorials/{slug} (layout mode) — সব nested chapter/lesson সহ
 *
 * ISR দিয়ে page চিরকাল static থাকে, কিন্তু admin save করলে শুধু এই paths
 * on-demand refresh হয় → instant update, কোনো background regeneration নেই।
 *
 * ⚠️ গুরুত্বপূর্ণ: `app/(site)/layout.tsx`-এ `revalidate = 300` ISR cache আছে এবং
 * সেই layout-এর ভেতরে `LanguageTabsServer` (nav tab row) বাস করে। তাই শুধু
 * revalidatePath('/tutorials') দিলে nav tab update হয় না — layout-level bust দরকার।
 * `revalidatePath(path, 'layout')` দিলে layout + সব nested page একসাথে revalidate হয়।
 */
export async function revalidateTutorialPaths(tutorialId: string): Promise<void> {
  try {
    const tut = await prisma.tutorial.findUnique({
      where: { id: tutorialId },
      select: { slug: true },
    })
    if (!tut) return

    revalidatePath('/')
    revalidatePath('/bn')
    revalidatePath('/en')
    revalidatePath('/bn/tutorials')
    revalidatePath('/en/tutorials')
    revalidatePath('/sitemap.xml')
    // layout mode — দুই ভাষার সব nested chapter/lesson page একসাথে revalidate
    revalidatePath(`/bn/tutorials/${tut.slug}`, 'layout')
    revalidatePath(`/en/tutorials/${tut.slug}`, 'layout')
    // [locale]/(site)/layout-এর LanguageTabsServer cache bust
    revalidatePath('/bn', 'layout')
    revalidatePath('/en', 'layout')
    revalidatePath('/bn/tutorials', 'layout')
    revalidatePath('/en/tutorials', 'layout')
  } catch (e) {
    console.error('revalidateTutorialPaths failed:', e)
  }
}

/**
 * নতুন tutorial বা tutorial list-এর কোনো পরিবর্তনে list-pages + nav layout revalidate।
 */
export function revalidateTutorialListPaths(): void {
  try {
    revalidatePath('/')
    revalidatePath('/bn')
    revalidatePath('/en')
    revalidatePath('/bn/tutorials')
    revalidatePath('/en/tutorials')
    revalidatePath('/sitemap.xml')
    revalidatePath('/bn', 'layout')
    revalidatePath('/en', 'layout')
    revalidatePath('/bn/tutorials', 'layout')
    revalidatePath('/en/tutorials', 'layout')
  } catch (e) {
    console.error('revalidateTutorialListPaths failed:', e)
  }
}

/** Reference create/update/delete এর পর public cache bust */
export function revalidateReferencePaths(slug?: string): void {
  try {
    revalidatePath('/bn/references')
    revalidatePath('/en/references')
    revalidatePath('/sitemap.xml')
    if (slug) {
      revalidatePath(`/bn/references/${slug}`)
      revalidatePath(`/en/references/${slug}`)
    }
  } catch (e) {
    console.error('revalidateReferencePaths failed:', e)
  }
}

/** Challenge create/update/delete এর পর public cache bust */
export function revalidateChallengePaths(challengeId?: string): void {
  try {
    revalidatePath('/bn')
    revalidatePath('/en')
    revalidatePath('/bn/challenges')
    revalidatePath('/en/challenges')
    revalidatePath('/sitemap.xml')
    if (challengeId) {
      revalidatePath(`/bn/challenges/${challengeId}`)
      revalidatePath(`/en/challenges/${challengeId}`)
    }
  } catch (e) {
    console.error('revalidateChallengePaths failed:', e)
  }
}

/** Quiz create/update/delete এর পর tutorial ও homepage stats cache bust */
export async function revalidateQuizPaths(tutorialId?: string): Promise<void> {
  try {
    revalidatePath('/bn')
    revalidatePath('/en')
    if (tutorialId) {
      await revalidateTutorialPaths(tutorialId)
    }
  } catch (e) {
    console.error('revalidateQuizPaths failed:', e)
  }
}

/** Sponsors / settings / donate / affiliate পরিবর্তনের পর site layout ও public pages revalidate */
export function revalidateSiteLayoutPaths(): void {
  try {
    revalidatePath('/', 'layout')
    revalidatePath('/bn', 'layout')
    revalidatePath('/en', 'layout')
    revalidatePath('/bn')
    revalidatePath('/en')
    revalidatePath('/bn/donate')
    revalidatePath('/en/donate')
    revalidatePath('/bn/supporters')
    revalidatePath('/en/supporters')
  } catch (e) {
    console.error('revalidateSiteLayoutPaths failed:', e)
  }
}
