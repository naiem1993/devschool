'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDict, useLocale } from '@/lib/i18n/I18nProvider'
import { localeHref } from '@/lib/i18n/link'

export interface Tutorial {
  id: string
  title: string
  slug: string
  difficulty: string
  views: number
  duration?: number | null
  rating?: number | null
}

export default function LoadMoreTutorials({ initialTutorials }: { initialTutorials: Tutorial[] }) {
  const dict = useDict()
  const locale = useLocale()
  const [tutorials, setTutorials] = useState(initialTutorials)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(initialTutorials.length >= 6)

  const loadMore = async () => {
    setLoading(true)
    try {
      const nextPage = page + 1
      const res = await fetch(`/api/tutorials?page=${nextPage}&limit=6&locale=${locale}`)
      if (!res.ok) return
      const data = await res.json()

      if (Array.isArray(data.tutorials) && data.tutorials.length > 0) {
        setTutorials((prev) => {
          const seen = new Set(prev.map((item) => item.id))
          const fresh = (data.tutorials as Tutorial[]).filter((item) => !seen.has(item.id))
          return [...prev, ...fresh]
        })
        setPage(nextPage)
        setHasMore(nextPage < (data.pagination?.totalPages ?? 0))
      } else {
        setHasMore(false)
      }
    } catch {
      // keep current state on transient network error
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tutorials.map((tutorial) => (
          <Link
            key={tutorial.id}
            href={localeHref(locale, `/tutorials/${tutorial.slug}`)}
            className="ds-card ds-card-hover p-5 flex flex-col justify-between gap-4 group"
          >
            <h3 className="text-[16px] font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-[#15803D] dark:group-hover:text-[#4ADE80] transition-colors">
              {tutorial.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span className="capitalize font-medium text-[#15803D] dark:text-[#4ADE80]">
                {tutorial.difficulty}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span className="inline-flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-[#22C55E]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                </svg>
                {tutorial.rating || 0}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span className="inline-flex items-center gap-1">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                {tutorial.views.toLocaleString()}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {hasMore && (
        <div className="text-center mt-8">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] hover:border-emerald-500/50 text-sm font-semibold text-slate-900 dark:text-white disabled:opacity-50 transition cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-[#22C55E]" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {dict.home.loading}
              </>
            ) : (
              dict.home.loadMoreTutorials
            )}
          </button>
        </div>
      )}
    </div>
  )
}
