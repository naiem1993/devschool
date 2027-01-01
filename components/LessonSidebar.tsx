'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  type TutorialNav,
  type SidebarActive,
  type ChapterNav,
  type LessonNav,
  buildSidebarSections,
  chapterTargetUrl,
  lessonUrl,
} from '@/lib/tutorial-types'
import { useDict, useLocale } from '@/lib/i18n/I18nProvider'
import { localeHref } from '@/lib/i18n/link'

function DropdownTriangle({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      className={`transition-transform duration-150 ${expanded ? 'rotate-180' : 'rotate-0'}`}
    >
      <path d="M2 4l4 5 4-5H2z" />
    </svg>
  )
}

export default function LessonSidebar({
  tutorialSlug,
  nav,
  active,
}: {
  tutorialSlug: string
  tutorialTitle: string
  nav: TutorialNav
  active: SidebarActive
}) {
  const dict = useDict()
  const locale = useLocale()
  const [open, setOpen] = useState(false)
  const asideRef = useRef<HTMLElement | null>(null)

  const [expanded, setExpanded] = useState<Set<string>>(() => {
    const s = new Set<string>()
    if (active.chapterSlug) {
      const ch = nav.chapters.find((c) => c.slug === active.chapterSlug)
      if (ch && ch.lessons.length > 0) s.add(ch.id)
    }
    return s
  })

  // Restore scroll position on mount & save on scroll/navigate
  useEffect(() => {
    const el = asideRef.current
    if (!el) return
    const key = `sidebar-scroll:${tutorialSlug}`
    const saved = sessionStorage.getItem(key)
    if (saved) {
      el.scrollTop = parseInt(saved, 10) || 0
    }
    const handleScroll = () => {
      sessionStorage.setItem(key, String(el.scrollTop))
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', handleScroll)
    }
  }, [tutorialSlug])

  useEffect(() => {
    if (!active.chapterSlug) return
    const ch = nav.chapters.find((c) => c.slug === active.chapterSlug)
    if (ch && ch.lessons.length > 0) {
      setExpanded((prev) => {
        if (prev.has(ch.id)) return prev
        const next = new Set(prev)
        next.add(ch.id)
        return next
      })
    }
  }, [active.chapterSlug, nav.chapters])

  const toggleChapter = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  useEffect(() => {
    const onToggle = () => setOpen((o) => !o)
    const onClose = () => setOpen(false)
    window.addEventListener('toggle-tutorial-sidebar', onToggle)
    window.addEventListener('close-tutorial-sidebar', onClose)
    return () => {
      window.removeEventListener('toggle-tutorial-sidebar', onToggle)
      window.removeEventListener('close-tutorial-sidebar', onClose)
    }
  }, [])

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onEsc)
    return () => document.removeEventListener('keydown', onEsc)
  }, [])

  const sections = buildSidebarSections(nav.groups, nav.chapters)
  const activeChapterSlug = active.chapterSlug
  const activeLessonSlug = active.lessonSlug

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={[
          'fixed inset-x-0 top-[108px] bottom-0 z-[55] lg:hidden',
          'bg-black/40 backdrop-blur-[2px]',
          'transition-opacity duration-200',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
      />

      <aside
        ref={asideRef}
        className={[
          'w-[270px] lg:w-[250px] flex-shrink-0',
          // Mobile starts directly below Header + LanguageTabs (64px + 44px = 108px)
          // Desktop sticky under Header + LanguageTabs
          'fixed lg:sticky top-[108px] bottom-0 lg:bottom-auto left-0 z-[60] lg:z-auto',
          'lg:self-start',
          'overflow-y-auto overflow-x-hidden sidebar-scroll lg:max-h-[calc(100vh-108px)]',
          'bg-gradient-to-b from-white to-[#F2FBF4]',
          'dark:from-[#080c0a] dark:to-[#050806]',
          'border-r border-slate-200 dark:border-emerald-900/40',
          'transition-transform duration-200 ease-out',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        <nav aria-label={dict.tutorial.navLabel} className="pt-2 pb-8">
          {sections.length === 0 && (
            <p className="px-5 py-4 text-[13px] text-slate-500 dark:text-slate-400">
              {dict.tutorial.emptyChapters}
            </p>
          )}
          <ul>
            {sections.map((section, idx) => {
              if (section.type === 'group') {
                const isFirst = idx === 0
                return (
                  <li
                    key={'g-' + section.group.id}
                    className={
                      isFirst
                        ? 'mt-1.5 mb-2 mx-3 px-1 pb-2 border-b border-slate-200/70 dark:border-emerald-900/35'
                        : 'mt-5 mb-2 mx-3 px-1 pt-4 pb-1.5 border-t border-b border-slate-200/70 dark:border-emerald-900/35'
                    }
                  >
                    <span className="block text-[11px] font-extrabold tracking-[0.14em] uppercase text-slate-400 dark:text-[#7c9c89]">
                      {section.group.title}
                    </span>
                  </li>
                )
              }

              const ch = section.chapter
              const isActiveChapter = activeChapterSlug === ch.slug
              const hasLessons = ch.lessons.length > 0
              const isExpanded = expanded.has(ch.id)
              const chapterUrl = localeHref(locale, chapterTargetUrl(tutorialSlug, ch))

              return (
                <li
                  key={'c-' + ch.id}
                  className={
                    hasLessons && isExpanded
                      ? 'bg-slate-900/[0.03] dark:bg-white/[0.03]'
                      : undefined
                  }
                >
                  <div className="flex items-stretch min-w-0">
                    <Link
                      href={chapterUrl}
                      title={ch.title}
                      onClick={(e) => {
                        const onFirstLesson = isActiveChapter && !activeLessonSlug
                        if (hasLessons && onFirstLesson) {
                          e.preventDefault()
                          toggleChapter(ch.id)
                          return
                        }
                        if (hasLessons) {
                          setExpanded((p) => new Set(p).add(ch.id))
                        }
                        setOpen(false)
                      }}
                      className={[
                        'flex-1 min-w-0 flex items-center pl-5 pr-2 py-2 text-[13.5px] leading-snug transition-colors',
                        isActiveChapter && !hasLessons
                          ? 'bg-[#22C55E] text-[#050806] font-bold'
                          : isActiveChapter
                          ? 'text-[#15803d] dark:text-[#4ADE80] font-bold'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-[#22C55E]/10 hover:text-slate-900 dark:hover:text-white',
                      ].join(' ')}
                    >
                      <span className="truncate">{ch.title}</span>
                    </Link>

                    {hasLessons && (
                      <button
                        type="button"
                        aria-label={`${isExpanded ? dict.tutorial.collapse : dict.tutorial.expand} ${ch.title}`}
                        aria-expanded={isExpanded}
                        onClick={() => toggleChapter(ch.id)}
                        className={[
                          'w-10 shrink-0 flex items-center justify-center transition-colors cursor-pointer',
                          isActiveChapter || isExpanded
                            ? 'text-[#15803d] dark:text-[#4ADE80]'
                            : 'text-slate-400 dark:text-slate-500 hover:text-[#15803d] dark:hover:text-[#4ADE80]',
                        ].join(' ')}
                      >
                        <DropdownTriangle expanded={isExpanded} />
                      </button>
                    )}
                  </div>

                  {hasLessons && isExpanded && (
                    <ul className="pb-1">
                      {[...ch.lessons]
                        .sort((a, b) => a.sortOrder - b.sortOrder)
                        .map((lesson) => {
                          const isActiveLesson =
                            isActiveChapter &&
                            (activeLessonSlug === lesson.slug ||
                              (activeLessonSlug === null && isFirstLesson(ch, lesson)))
                          const href = localeHref(locale, lessonUrl(tutorialSlug, ch, lesson))
                          return (
                            <li key={lesson.id}>
                              <Link
                                href={href}
                                title={lesson.title}
                                onClick={() => setOpen(false)}
                                className={[
                                  'block pl-8 pr-4 py-1.5 text-[13px] truncate transition-colors',
                                  isActiveLesson
                                    ? 'bg-[#22C55E] text-[#050806] font-bold'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-[#22C55E]/10 hover:text-[#15803d] dark:hover:text-[#4ADE80]',
                                ].join(' ')}
                              >
                                {lesson.title}
                              </Link>
                            </li>
                          )
                        })}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}

function isFirstLesson(chapter: ChapterNav, lesson: LessonNav): boolean {
  const sorted = [...chapter.lessons].sort((a, b) => a.sortOrder - b.sortOrder)
  return sorted[0]?.id === lesson.id
}
