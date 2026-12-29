'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import ReviewForm from './ReviewForm'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import type { Locale } from '@/lib/i18n/config'
import { localeHref } from '@/lib/i18n/link'

export type ReviewItem = {
  id: string
  name: string
  role: string | null
  stars: number
  text: string
}

/**
 * Safe scroll reveal: only hides elements that start strictly below the viewport,
 * and guarantees visibility via a safety timeout so sections can never stay hidden.
 */
function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(node.querySelectorAll<HTMLElement>('.reveal'))
    const viewportH = window.innerHeight || 800
    const belowFold: HTMLElement[] = []

    for (const el of targets) {
      if (el.getBoundingClientRect().top > viewportH * 0.95) {
        el.classList.add('reveal-ready')
        belowFold.push(el)
      }
    }

    if (belowFold.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    )
    belowFold.forEach((el) => io.observe(el))

    // Fallback safety timer in case an observer doesn't fire on unusual webviews
    const timer = window.setTimeout(() => {
      belowFold.forEach((el) => el.classList.add('is-visible'))
    }, 1500)

    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [])
  return ref
}

export default function HomeExtras({
  dict,
  locale,
  reviews = [],
  reviewsCount = 0,
  reviewsAvg = 0,
  reviewsEnabled = true,
  faqItems = [],
  techItems = [],
}: {
  dict: Dictionary
  locale: Locale
  reviews?: ReviewItem[]
  reviewsCount?: number
  reviewsAvg?: number
  reviewsEnabled?: boolean
  faqItems?: { q: string; a: string }[]
  techItems?: string[]
}) {
  const wrapRef = useReveal()
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const t = dict.homeExtras
  const ROADMAP = [
    { num: '01', title: t.roadmap1Title, desc: t.roadmap1Desc },
    { num: '02', title: t.roadmap2Title, desc: t.roadmap2Desc },
    { num: '03', title: t.roadmap3Title, desc: t.roadmap3Desc },
    { num: '04', title: t.roadmap4Title, desc: t.roadmap4Desc },
  ]

  const reviewsOff = !reviewsEnabled
  const faqOff = faqItems.length === 0
  const techOff = techItems.length === 0

  const trackRef = useRef<HTMLDivElement | null>(null)
  const [page, setPage] = useState(0)
  const [pageCount, setPageCount] = useState(1)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const cardStep = () => {
    const el = trackRef.current
    if (!el) return 0
    const card = el.querySelector('figure')
    const w = card ? (card as HTMLElement).getBoundingClientRect().width + 14 : 0
    const isMobile = window.innerWidth < 640
    return isMobile ? w : w * 2
  }

  const syncSlider = () => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('figure')
    const w = card ? (card as HTMLElement).getBoundingClientRect().width + 14 : 0
    const isMobile = window.innerWidth < 640
    const step = isMobile ? w : w * 2
    const cols = w > 0 ? Math.max(1, Math.floor((el.clientWidth + 14) / w)) : 1
    const perPage = isMobile ? cols : cols * 2
    setPageCount(Math.max(1, Math.ceil((reviews.length || 1) / perPage)))
    setPage(step > 0 ? Math.round(el.scrollLeft / step) : 0)
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4)
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    syncSlider()
    const ro = new ResizeObserver(() => syncSlider())
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviews.length])

  const scrollPrev = () => trackRef.current?.scrollBy({ left: -cardStep(), behavior: 'smooth' })
  const scrollNext = () => trackRef.current?.scrollBy({ left: cardStep(), behavior: 'smooth' })
  const scrollToPage = (i: number) =>
    trackRef.current?.scrollTo({ left: i * cardStep(), behavior: 'smooth' })

  return (
    <div ref={wrapRef}>
      {/* ================= MARQUEE ================= */}
      {!techOff && (
        <section className="border-b border-slate-200/70 dark:border-white/[0.06] py-7 marquee-wrap bg-white/30 dark:bg-transparent">
          <p className="text-center font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-400 mb-5">
            {t.marqueeLabel}
          </p>
          <div className="marquee-fade overflow-hidden">
            <div className="marquee-track text-[15px] font-semibold tracking-tight text-slate-500 dark:text-slate-400">
              {techItems.map((item) => (
                <span key={'a' + item} className="whitespace-nowrap">{item}</span>
              ))}
              {techItems.map((item) => (
                <span key={'b' + item} className="whitespace-nowrap">{item}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= BENTO FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl mb-10 sm:mb-12 reveal">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#15803D] dark:text-[#4ADE80]">
            {t.bentoBadge}
          </p>
          <h2 className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white [text-wrap:balance]">
            {t.bentoTitle}
          </h2>
          <p className="mt-2.5 text-[15px] text-slate-600 dark:text-slate-400">
            {t.bentoSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Featured card */}
          <div className="md:col-span-2 ds-card gradient-border p-6 sm:p-8 flex flex-col justify-between reveal">
            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[#15803D] dark:text-[#4ADE80] grid place-items-center mb-5">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t.bento1Title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mt-2 text-[14.5px] leading-relaxed max-w-lg">
                {t.bento1Desc}
              </p>
            </div>
            <div className="mt-6 rounded-xl bg-slate-950 dark:bg-[#050806] border border-slate-800 dark:border-white/[0.08] p-4 font-mono text-[12.5px] leading-relaxed overflow-x-auto">
              <div className="text-slate-400">
                <span className="text-[#4ADE80]">const</span> greeting = <span className="text-emerald-200">&quot;Hello, DevSchool!&quot;</span>;
              </div>
              <div className="text-slate-300 mt-1">
                console.<span className="text-[#86EFAC]">log</span>(greeting);
                <span className="text-slate-500 ml-3">{'// -> Hello, DevSchool!'}</span>
              </div>
            </div>
          </div>

          {/* Small 1 */}
          <div className="ds-card ds-card-hover p-6 sm:p-7 flex flex-col justify-between reveal">
            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[#15803D] dark:text-[#4ADE80] grid place-items-center mb-5">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {t.bento2Title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-2">
                {t.bento2Desc}
              </p>
            </div>
            <Link
              href={localeHref(locale, '/challenges')}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] hover:underline underline-offset-4"
            >
              {locale === 'bn' ? 'চ্যালেঞ্জ দেখুন' : 'Explore challenges'} →
            </Link>
          </div>

          {/* Small 2 */}
          <div className="ds-card ds-card-hover p-6 sm:p-7 reveal">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[#15803D] dark:text-[#4ADE80] grid place-items-center mb-5">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 4 7l8 5 8-5-8-5ZM4 17l8 5 8-5M4 12l8 5 8-5" />
              </svg>
            </div>
            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {t.bento3Title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-2">
              {t.bento3Desc}
            </p>
          </div>

          {/* Small 3 */}
          <div className="ds-card ds-card-hover p-6 sm:p-7 reveal md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="max-w-lg">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[#15803D] dark:text-[#4ADE80] grid place-items-center mb-4">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 3v18h18" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </div>
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {t.bento4Title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-1.5">
                {t.bento4Desc}
              </p>
            </div>
            <Link
              href={localeHref(locale, '/progress')}
              className="inline-flex items-center justify-center h-10 px-5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] hover:border-emerald-500/40 text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap shrink-0 transition-colors"
            >
              {dict.nav.progress} →
            </Link>
          </div>
        </div>
      </section>

      {/* ================= ROADMAP TIMELINE ================= */}
      <section className="border-y border-slate-200/70 dark:border-white/[0.06] bg-white/35 dark:bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10 sm:mb-12 reveal">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#15803D] dark:text-[#4ADE80]">
              {t.timelineBadge}
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
              {t.timelineTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROADMAP.map((step, i) => (
              <div key={step.num} className="ds-card p-6 reveal flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs font-bold tracking-wider text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                    STEP {step.num}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-8 rounded-full ${
                      i === 0 ? 'bg-[#22C55E]' : 'bg-slate-200 dark:bg-white/10'
                    }`}
                  />
                </div>
                <h3 className="text-[17px] font-bold tracking-tight text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-2">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      {!reviewsOff && (
        <section className="border-b border-slate-200/70 dark:border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                  {t.reviewsTitle}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                  {t.reviewsCountTpl.replace('{count}', String(reviewsCount))}
                </p>
              </div>
            </div>

            {reviews.length === 0 ? (
              <div className="ds-card p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {t.reviewsEmpty}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-5 items-stretch">
                {/* Summary */}
                <div className="ds-card p-6 flex flex-col justify-center h-full reveal">
                  <div className="text-5xl font-extrabold tracking-tight leading-none tabular-nums text-slate-900 dark:text-white">
                    {reviewsAvg.toFixed(1)}
                  </div>
                  <div className="text-[#22C55E] text-base tracking-wide mt-2">
                    {'★'.repeat(Math.round(reviewsAvg))}
                    {'☆'.repeat(5 - Math.round(reviewsAvg))}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {t.reviewsCountShortTpl.replace('{count}', String(reviewsCount))}
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const cnt = reviews.filter((r) => r.stars === star).length
                      const pct = reviews.length ? (cnt / reviews.length) * 100 : 0
                      return (
                        <div key={star} className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="w-5 tabular-nums">{star}★</span>
                          <span className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.07] overflow-hidden">
                            <span className="block h-full bg-[#22C55E]" style={{ width: pct + '%' }} />
                          </span>
                          <span className="w-6 text-right tabular-nums">{cnt}</span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/[0.08] text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    {t.reviewsVerifiedLabel}
                  </div>
                </div>

                {/* Responsive Slider (1 full readable card on mobile, 2x2 grid on sm+) */}
                <div className="relative min-w-0 h-full flex flex-col reveal">
                  <div className="flex justify-end gap-2 mb-3">
                    <button
                      type="button"
                      onClick={scrollPrev}
                      disabled={atStart}
                      aria-label={t.reviewsPrevAria}
                      className="w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] grid place-items-center text-slate-600 dark:text-slate-300 hover:border-[#22C55E] hover:text-[#15803D] dark:hover:text-[#4ADE80] disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={scrollNext}
                      disabled={atEnd}
                      aria-label={t.reviewsNextAria}
                      className="w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] grid place-items-center text-slate-600 dark:text-slate-300 hover:border-[#22C55E] hover:text-[#15803D] dark:hover:text-[#4ADE80] disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>

                  <div
                    ref={trackRef}
                    onScroll={syncSlider}
                    className="flex-1 min-w-0 grid grid-rows-1 sm:grid-rows-2 grid-flow-col auto-cols-[88%] sm:auto-cols-[calc(50%-7px)] gap-3.5 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {reviews.map((r) => (
                      <figure
                        key={r.id}
                        className="min-w-0 snap-start ds-card p-5 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[#22C55E] text-xs tracking-wide">
                            {'★'.repeat(r.stars)}
                            {'☆'.repeat(5 - r.stars)}
                          </span>
                        </div>
                        <blockquote className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-4">
                          &ldquo;{r.text}&rdquo;
                        </blockquote>
                        <figcaption className="mt-auto flex items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-white/[0.05]">
                          <span className="w-8 h-8 rounded-full bg-emerald-500/15 text-[#15803D] dark:text-[#4ADE80] grid place-items-center font-bold text-xs shrink-0">
                            {r.name.trim().charAt(0).toUpperCase()}
                          </span>
                          <span className="min-w-0">
                            <span className="font-semibold text-sm text-slate-900 dark:text-white flex items-center gap-1 truncate">
                              <span className="truncate">{r.name}</span>
                              <svg className="w-3.5 h-3.5 text-[#22C55E] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                              </svg>
                            </span>
                            {r.role && (
                              <span className="text-xs text-slate-500 dark:text-slate-400 block truncate">
                                {r.role}
                              </span>
                            )}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>

                  {pageCount > 1 && (
                    <div className="flex justify-center gap-1.5 mt-4">
                      {Array.from({ length: pageCount }).map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          aria-label={t.reviewsPageAriaTpl.replace('{n}', String(i + 1))}
                          onClick={() => scrollToPage(i)}
                          className={
                            'h-1.5 rounded-full transition-all cursor-pointer ' +
                            (i === page ? 'w-6 bg-[#22C55E]' : 'w-1.5 bg-slate-300 dark:bg-white/20')
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="max-w-3xl mx-auto mt-10 reveal px-2">
              <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-3">
                {t.reviewsCtaPrompt}
              </p>
              <ReviewForm dict={dict.reviewForm} />
            </div>
          </div>
        </section>
      )}

      {/* ================= FAQ ================= */}
      {!faqOff && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-10 reveal">
            {t.faqTitle}
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-white/[0.08] border-y border-slate-200 dark:border-white/[0.08]">
            {faqItems.map((item, i) => {
              const open = openIdx === i
              return (
                <div key={item.q} className={open ? 'acc-open' : ''}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIdx(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-[15.5px] font-semibold text-slate-900 dark:text-white hover:text-[#15803D] dark:hover:text-[#4ADE80] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <svg
                      className="acc-icon w-4 h-4 shrink-0 text-slate-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <div className="acc-body">
                    <div className="acc-inner">
                      <p className="pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 pr-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* ================= FINAL CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl border border-emerald-500/25 bg-[#0a140e] text-white px-6 py-12 sm:px-12 sm:py-16 text-center reveal relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-[#22C55E]/15 blur-[90px]"
          />
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.025em] [text-wrap:balance]">
              {t.ctaTitle}
            </h2>
            <p className="text-slate-300 mt-3 text-[15px]">{t.ctaSubtitle}</p>
            <Link
              href={localeHref(locale, '/tutorials')}
              className="inline-flex items-center justify-center gap-2 mt-7 h-12 px-7 rounded-xl bg-[#22C55E] hover:bg-[#4ADE80] text-[#04140a] text-[14.5px] font-bold transition-colors"
            >
              <span>{t.ctaButton}</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
