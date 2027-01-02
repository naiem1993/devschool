'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { CourseSyncOverviewItem } from '@/lib/seed/sync-registry'
import PinModal from './PinModal'

type FilterMode = 'all' | 'needs_sync' | 'up_to_date'

const STATUS_META = {
  up_to_date: {
    label: 'Synced',
    badgeClass:
      'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    dotClass: 'bg-emerald-500',
  },
  update_available: {
    label: 'Update Suggested',
    badgeClass:
      'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40',
    dotClass: 'bg-amber-500',
  },
  unverified_sync: {
    label: 'Verify Sync',
    badgeClass:
      'bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    dotClass: 'bg-sky-500',
  },
  not_synced: {
    label: 'Not Synced',
    badgeClass:
      'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    dotClass: 'bg-rose-500',
  },
} as const

function formatShortDate(iso: string | null): string {
  if (!iso) return 'Never tracked'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return 'Recently'
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function CourseSyncManager({
  courses,
}: {
  courses: CourseSyncOverviewItem[]
}) {
  const router = useRouter()
  const [filter, setFilter] = useState<FilterMode>('all')
  const [cleanSlugs, setCleanSlugs] = useState<Record<string, boolean>>({})
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [batchBusy, setBatchBusy] = useState(false)
  const [progressText, setProgressText] = useState<string | null>(null)
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)
  const [pinTarget, setPinTarget] = useState<CourseSyncOverviewItem | null>(null)

  const counts = useMemo(() => {
    const upToDate = courses.filter((c) => c.status === 'up_to_date').length
    const updateAvailable = courses.filter((c) => c.status === 'update_available').length
    const unverified = courses.filter((c) => c.status === 'unverified_sync').length
    const notSynced = courses.filter((c) => c.status === 'not_synced').length
    const needsSync = courses.filter((c) => c.needsSync).length
    return {
      total: courses.length,
      upToDate,
      updateAvailable,
      unverified,
      notSynced,
      needsSync,
    }
  }, [courses])

  const visibleCourses = useMemo(() => {
    const priority: Record<CourseSyncOverviewItem['status'], number> = {
      update_available: 0,
      not_synced: 1,
      unverified_sync: 2,
      up_to_date: 3,
    }
    const filtered = courses.filter((c) => {
      if (filter === 'needs_sync') return c.needsSync
      if (filter === 'up_to_date') return c.status === 'up_to_date'
      return true
    })
    return [...filtered].sort((a, b) => priority[a.status] - priority[b.status])
  }, [courses, filter])

  const syncSingleCourse = async (
    course: CourseSyncOverviewItem,
    opts?: { clean?: boolean; pinToken?: string }
  ) => {
    const clean = Boolean(opts?.clean)
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (opts?.pinToken) headers['x-pin-token'] = opts.pinToken

    const totalBatches = Math.max(1, Math.ceil(course.codeChapters / course.batchSize))
    let totalChaptersSynced = 0
    let totalLessonsSynced = 0
    let totalQuizzesSynced = 0

    for (let b = 0; b < totalBatches; b++) {
      setProgressText(
        `Syncing ${course.label} (batch ${b + 1}/${totalBatches})...`
      )
      const isFirst = b === 0
      const isLast = b === totalBatches - 1
      const res = await fetch('/api/admin/tutorials/sync-course', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          slug: course.slug,
          clean: isFirst ? clean : false,
          offset: b * course.batchSize,
          limit: course.batchSize,
          revalidate: isLast,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || `Sync failed for ${course.label}`)
      }
      totalChaptersSynced += data.chaptersCount ?? 0
      totalLessonsSynced += data.lessonsCount ?? 0
      totalQuizzesSynced += data.quizzesCount ?? 0
    }

    return {
      chapters: totalChaptersSynced,
      lessons: totalLessonsSynced,
      quizzes: totalQuizzesSynced,
    }
  }

  const handleSingleClick = async (course: CourseSyncOverviewItem) => {
    const wantClean = Boolean(cleanSlugs[course.slug])
    if (wantClean) {
      setPinTarget(course)
      return
    }
    setActiveSlug(course.slug)
    setNotice(null)
    try {
      const res = await syncSingleCourse(course, { clean: false })
      setNotice({
        ok: true,
        text: `✅ ${course.label} synced (${res.chapters} chapters, ${res.lessons} sub-lessons, ${res.quizzes} quizzes).`,
      })
      router.refresh()
    } catch (e: unknown) {
      setNotice({
        ok: false,
        text: `⚠️ ${e instanceof Error ? e.message : 'Sync failed'}`,
      })
    } finally {
      setProgressText(null)
      setActiveSlug(null)
    }
  }

  const runBatchSync = async (targets: CourseSyncOverviewItem[], modeLabel: string) => {
    if (targets.length === 0) return
    setBatchBusy(true)
    setNotice(null)
    const succeeded: string[] = []
    const failed: string[] = []

    try {
      for (let i = 0; i < targets.length; i++) {
        const c = targets[i]
        setActiveSlug(c.slug)
        try {
          await syncSingleCourse(c, { clean: false })
          succeeded.push(c.label)
        } catch (err) {
          console.error(`Failed ${c.label}:`, err)
          failed.push(c.label)
        }
      }
      setNotice({
        ok: failed.length === 0,
        text:
          failed.length === 0
            ? `🎉 ${modeLabel}: ${succeeded.length}/${targets.length} course(s) synced & tracked!`
            : `⚠️ ${succeeded.length} synced, failed: ${failed.join(', ')}`,
      })
      router.refresh()
    } finally {
      setActiveSlug(null)
      setProgressText(null)
      setBatchBusy(false)
    }
  }

  const suggestedTargets = courses.filter((c) => c.needsSync)

  return (
    <section
      aria-label='Course Sync Status Center'
      className='rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 shadow-sm space-y-4'
    >
      <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4'>
        <div className='space-y-1'>
          <div className='flex items-center gap-2 flex-wrap'>
            <h2 className='text-base font-bold text-slate-900 dark:text-white'>
              Codebase ↔ Database Sync Center
            </h2>
            <span className='inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300'>
              {counts.upToDate}/{counts.total} In Sync
            </span>
            {counts.updateAvailable > 0 && (
              <span className='inline-flex items-center gap-1 rounded-md bg-amber-50 dark:bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300 border border-amber-500/30'>
                {counts.updateAvailable} Updated in Code
              </span>
            )}
            {counts.notSynced > 0 && (
              <span className='inline-flex items-center gap-1 rounded-md bg-rose-50 dark:bg-rose-500/15 px-2 py-0.5 text-xs font-semibold text-rose-700 dark:text-rose-300 border border-rose-500/30'>
                {counts.notSynced} Not Synced Yet
              </span>
            )}
          </div>
          <p className='text-xs text-slate-500 dark:text-slate-400'>
            Detects new courses and any chapter, lesson, or quiz edits in the codebase automatically so you only sync what changed.
          </p>
        </div>

        <div className='flex items-center gap-2 flex-wrap'>
          {suggestedTargets.length > 0 && (
            <button
              type='button'
              disabled={batchBusy || Boolean(activeSlug)}
              onClick={() => runBatchSync(suggestedTargets, 'Smart Sync')}
              className='inline-flex items-center gap-1.5 rounded-lg bg-[#22C55E] px-3.5 py-2 text-xs font-bold text-[#050806] hover:bg-[#4ADE80] disabled:opacity-50 transition-colors shadow-sm'
            >
              <span>⚡</span>
              <span>Sync Suggested ({suggestedTargets.length})</span>
            </button>
          )}
          <button
            type='button'
            disabled={batchBusy || Boolean(activeSlug)}
            onClick={() => runBatchSync(courses, 'Force Sync All')}
            className='inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors'
          >
            <span>Force Sync All ({courses.length})</span>
          </button>
        </div>
      </div>

      <div className='flex items-center justify-between gap-3 flex-wrap border-t border-slate-100 dark:border-slate-800 pt-3'>
        <div className='flex items-center gap-1.5' role='tablist' aria-label='Filter sync courses'>
          {(
            [
              { id: 'all', label: `All (${counts.total})` },
              { id: 'needs_sync', label: `Needs Sync (${counts.needsSync})` },
              { id: 'up_to_date', label: `Synced (${counts.upToDate})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type='button'
                role='tab'
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={
                  'px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ' +
                  (active
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent')
                }
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {progressText && (
          <div className='text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5'>
            <span className='animate-spin'>⏳</span>
            <span>{progressText}</span>
          </div>
        )}
      </div>

      {notice && (
        <div
          className={
            'rounded-xl border px-3.5 py-2.5 text-xs font-medium ' +
            (notice.ok
              ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
              : 'border-rose-500/40 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300')
          }
        >
          {notice.text}
        </div>
      )}

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3'>
        {visibleCourses.map((course) => {
          const meta = STATUS_META[course.status]
          const isBusy = activeSlug === course.slug
          const isAnyBusy = batchBusy || Boolean(activeSlug)
          const cleanChecked = Boolean(cleanSlugs[course.slug])

          const actionLabel = isBusy
            ? 'Syncing...'
            : course.status === 'not_synced'
              ? 'Sync Now'
              : course.status === 'update_available'
                ? 'Update Sync'
                : course.status === 'unverified_sync'
                  ? 'Verify Sync'
                  : 'Re-sync'

          return (
            <div
              key={course.slug}
              className={
                'rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-colors ' +
                (course.status === 'update_available'
                  ? 'border-amber-400/60 dark:border-amber-500/40 bg-amber-50/30 dark:bg-amber-950/10'
                  : course.status === 'not_synced'
                    ? 'border-rose-300/70 dark:border-rose-500/30 bg-rose-50/20 dark:bg-rose-950/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50')
              }
            >
              <div className='space-y-2'>
                <div className='flex items-start justify-between gap-2'>
                  <div className='flex items-center gap-2 min-w-0'>
                    <span className='text-lg shrink-0' aria-hidden='true'>
                      {course.icon}
                    </span>
                    <div className='min-w-0'>
                      <div className='text-sm font-bold text-slate-900 dark:text-white truncate'>
                        {course.label}
                      </div>
                      <div className='text-[11px] font-mono text-slate-500 dark:text-slate-400'>
                        /{course.slug} · #{course.codeHash.slice(0, 7)}
                      </div>
                    </div>
                  </div>
                  <span
                    className={
                      'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold shrink-0 ' +
                      meta.badgeClass
                    }
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                    {meta.label}
                  </span>
                </div>

                <div className='text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2'>
                  <span>
                    DB: <strong>{course.dbChapters}</strong> ch / <strong>{course.dbLessons}</strong> sub
                  </span>
                  <span>
                    Code: <strong>{course.codeChapters}</strong> ch / <strong>{course.codeLessons}</strong> sub
                  </span>
                </div>

                <p className='text-[11px] text-slate-500 dark:text-slate-400 leading-snug'>
                  {course.reason}
                </p>
              </div>

              <div className='flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800'>
                <div className='flex items-center gap-2'>
                  <label
                    className='inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 cursor-pointer select-none'
                    title='Remove old/unused chapters & groups during sync (requires PIN)'
                  >
                    <input
                      type='checkbox'
                      checked={cleanChecked}
                      disabled={isAnyBusy}
                      onChange={(e) =>
                        setCleanSlugs((prev) => ({
                          ...prev,
                          [course.slug]: e.target.checked,
                        }))
                      }
                      className='accent-emerald-600'
                    />
                    <span>Clean (PIN)</span>
                  </label>
                  <span className='text-[10px] text-slate-400 dark:text-slate-500 hidden sm:inline'>
                    · {formatShortDate(course.lastSyncedAt)}
                  </span>
                </div>

                <button
                  type='button'
                  disabled={isAnyBusy}
                  onClick={() => handleSingleClick(course)}
                  className={
                    'px-3 py-1.5 rounded-lg text-xs font-bold transition-colors disabled:opacity-50 ' +
                    (course.status === 'up_to_date'
                      ? 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                      : course.status === 'update_available'
                        ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                        : 'bg-[#22C55E] text-[#050806] hover:bg-[#4ADE80]')
                  }
                >
                  {actionLabel}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <PinModal
        open={Boolean(pinTarget)}
        onClose={() => setPinTarget(null)}
        onSuccess={async (token) => {
          if (!pinTarget) return
          const target = pinTarget
          setActiveSlug(target.slug)
          setNotice(null)
          try {
            const res = await syncSingleCourse(target, { clean: true, pinToken: token })
            setNotice({
              ok: true,
              text: `✅ ${target.label} clean-synced (${res.chapters} chapters, ${res.lessons} sub-lessons).`,
            })
            router.refresh()
          } catch (e: unknown) {
            setNotice({
              ok: false,
              text: `⚠️ ${e instanceof Error ? e.message : 'Clean sync failed'}`,
            })
          } finally {
            setProgressText(null)
            setActiveSlug(null)
          }
        }}
        itemLabel={pinTarget ? `clean old chapters + sync ${pinTarget.label}` : 'clean sync'}
      />
    </section>
  )
}
