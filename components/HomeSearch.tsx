'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { debounce } from '@/lib/debounce'
import { useDict, useLocale } from '@/lib/i18n/I18nProvider'

type TutorialHit = {
  id: string
  title: string
  slug: string
  description: string | null
  difficulty: string
  categoryName: string | null
}

type ReferenceHit = {
  id: string
  title: string
  slug: string
  syntax: string | null
  language: string | null
  categoryName: string | null
}

type SearchResult = {
  query: string
  tutorials: TutorialHit[]
  references: ReferenceHit[]
  tookMs: number
  fallback?: boolean
}

export default function HomeSearch({
  placeholder,
}: {
  tutorials?: unknown[]
  placeholder?: string
} = {}) {
  const dict = useDict()
  const locale = useLocale()
  const t = dict.homeSearch
  const finalPlaceholder = placeholder || t.placeholder
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<SearchResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const runSearch = useMemo(
    () =>
      debounce(async (q: string) => {
        if (q.trim().length < 2) {
          setResult(null)
          setIsLoading(false)
          return
        }
        try {
          const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=8&locale=${locale}`)
          if (res.ok) setResult(await res.json())
          else setResult(null)
        } catch {
          setResult(null)
        } finally {
          setIsLoading(false)
        }
      }, 280),
    [locale]
  )

  useEffect(() => {
    if (query.trim().length >= 2) setIsLoading(true)
    runSearch(query)
    return () => runSearch.cancel()
  }, [query, runSearch])

  const hasHits =
    result && (result.tutorials.length > 0 || result.references.length > 0)

  return (
    <div className="max-w-xl mx-auto lg:mx-0 mt-7 relative">
      <div className="relative flex items-center">
        <svg
          className="absolute left-4 w-[18px] h-[18px] text-slate-400 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={finalPlaceholder}
          aria-label={finalPlaceholder}
          className="w-full h-12 sm:h-[52px] pl-11 pr-20 rounded-xl bg-white dark:bg-[#0b120e] border border-slate-200 dark:border-white/10 text-[14.5px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm focus:outline-none focus:border-[#22C55E] focus:ring-2 focus:ring-[#22C55E]/20 transition"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={t.clearBtn}
            className="absolute right-2.5 text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition cursor-pointer"
          >
            {t.clearBtn}
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex items-center absolute right-3 px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] font-mono text-[10px] text-slate-400 pointer-events-none">
            /
          </kbd>
        )}
      </div>

      {isLoading && (
        <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#0b120e] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl p-4 z-50">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <svg className="animate-spin h-4 w-4 text-[#22C55E]" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>{t.searching}</span>
          </div>
        </div>
      )}

      {!isLoading && result && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#0b120e] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto ds-scroll text-left">
          {hasHits ? (
            <div className="p-2">
              {result.tutorials.length > 0 && (
                <div>
                  <div className="px-3 py-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    </svg>
                    {t.tutorialsLabel}
                  </div>
                  <div className="space-y-0.5">
                    {result.tutorials.map((hit) => (
                      <Link
                        key={hit.id}
                        href={`/${locale}/tutorials/${hit.slug}`}
                        onClick={() => setQuery('')}
                        className="block p-3 rounded-lg hover:bg-emerald-500/[0.08] transition"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">{hit.title}</span>
                          <span className="text-[11px] font-mono capitalize text-slate-400 shrink-0">{hit.difficulty}</span>
                        </div>
                        {hit.description && (
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                            {hit.description}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {result.references.length > 0 && (
                <div className={result.tutorials.length > 0 ? 'mt-2 pt-2 border-t border-slate-100 dark:border-white/[0.06]' : ''}>
                  <div className="px-3 py-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                    </svg>
                    {t.referencesLabel}
                  </div>
                  <div className="space-y-0.5">
                    {result.references.map((r) => (
                      <Link
                        key={r.id}
                        href={`/${locale}/references/${r.slug}`}
                        onClick={() => setQuery('')}
                        className="block p-3 rounded-lg hover:bg-emerald-500/[0.08] transition"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">{r.title}</span>
                          {r.language && (
                            <span className="text-[10px] font-mono uppercase text-[#15803D] dark:text-[#4ADE80] shrink-0">{r.language}</span>
                          )}
                        </div>
                        {r.syntax && (
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                            {r.syntax}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.emptyMsg}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
