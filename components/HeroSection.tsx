'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import HomeSearch from './HomeSearch'
import { type HeroContent } from '@/lib/hero-content'
import { useDict, useLocale } from '@/lib/i18n/I18nProvider'
import { localeHref } from '@/lib/i18n/link'

const useIsoLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

interface HeroSectionProps {
  hero: HeroContent
  tutorials: unknown[]
  stats: {
    languageCount: number
    tutorialCount: number
    quizCount: number
    challengeCount: number
  }
}

type FileKey = 'html' | 'css' | 'js'

const DEFAULT_CSS = `body {
  font-family: system-ui, sans-serif;
  padding: 18px;
  margin: 0;
}
h1 {
  color: #22C55E;
  font-size: 22px;
  letter-spacing: -0.02em;
  margin: 0 0 6px;
}
p {
  opacity: 0.72;
  font-size: 14px;
  margin: 0;
}`

function buildDoc(html: string, css: string, js: string, dark: boolean) {
  const closing = '</scr' + 'ipt>'
  const opening = '<scr' + 'ipt>'
  const bg = dark ? '#080e0a' : '#f8fcf9'
  const fg = dark ? '#e6f4ea' : '#0f1d16'
  const themeBridge =
    opening +
    `(function(){
      function apply(d){
        var r = document.documentElement.style;
        r.setProperty('--ds-bg', d ? '#080e0a' : '#f8fcf9');
        r.setProperty('--ds-fg', d ? '#e6f4ea' : '#0f1d16');
      }
      window.addEventListener('message', function(e){
        if (!e.data || e.data.type !== 'ds-theme') return;
        apply(!!e.data.dark);
      });
    })();` +
    closing
  return (
    '<!doctype html><html><head><meta charset="utf-8">' +
    '<style>' +
    'body{font-family:system-ui,-apple-system,sans-serif;padding:18px;margin:0}' +
    css +
    'html,body{background:var(--ds-bg,' + bg + ') !important;color:var(--ds-fg,' + fg + ') !important}' +
    '</style></head><body>' +
    html +
    themeBridge +
    opening + js + closing +
    '</body></html>'
  )
}

export default function HeroSection({ hero, tutorials, stats }: HeroSectionProps) {
  const dict = useDict()
  const locale = useLocale()
  const hasRealStats =
    stats.tutorialCount > 0 || stats.quizCount > 0 || stats.challengeCount > 0

  const starterCode: Record<FileKey, string> = useMemo(
    () => ({
      html: dict.heroDemo.html,
      css: DEFAULT_CSS,
      js: dict.heroDemo.js,
    }),
    [dict.heroDemo.html, dict.heroDemo.js]
  )

  const [activeTab, setActiveTab] = useState<FileKey>('html')
  const [code, setCode] = useState<Record<FileKey, string>>(starterCode)
  const [isDark, setIsDark] = useState(true)
  const [typedText, setTypedText] = useState('')
  const [prefersReduced, setPrefersReduced] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement | null>(null)

  const docSrc = useMemo(
    () => buildDoc(code.html, code.css, code.js, isDark),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [code]
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReduced(mq.matches)
    const h = (e: MediaQueryListEvent) => setPrefersReduced(e.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])

  useEffect(() => {
    const update = () => setIsDark(document.documentElement.classList.contains('dark'))
    update()
    const obs = new MutationObserver(update)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  useIsoLayoutEffect(() => {
    const f = iframeRef.current
    if (!f) return
    const send = (dark: boolean) => {
      try {
        const d = f.contentDocument
        if (d && d.documentElement) {
          const s = d.documentElement.style
          s.setProperty('--ds-bg', dark ? '#080e0a' : '#f8fcf9')
          s.setProperty('--ds-fg', dark ? '#e6f4ea' : '#0f1d16')
        }
      } catch {}
      try {
        f.contentWindow?.postMessage({ type: 'ds-theme', dark }, '*')
      } catch {}
    }
    send(isDark)
    const onLoad = () => send(isDark)
    const onToggle = (e: Event) => {
      const d = (e as CustomEvent<{ dark: boolean }>).detail?.dark
      if (typeof d === 'boolean') send(d)
    }
    f.addEventListener('load', onLoad)
    window.addEventListener('ds-theme-toggle', onToggle)
    return () => {
      f.removeEventListener('load', onLoad)
      window.removeEventListener('ds-theme-toggle', onToggle)
    }
  }, [isDark, docSrc])

  useEffect(() => {
    const line1 = dict.heroDemo.typing1
    const line2 = dict.heroDemo.typing2.replace(/[^\x20-\x7E\u0980-\u09FF\s.,!?@:/_-]/g, '').trim()
    if (prefersReduced) {
      setTypedText(line1)
      return
    }
    const lines = [line1, line2].filter(Boolean)
    let li = 0, ci = 0, del = false
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const cur = lines[li] || line1
      setTypedText(cur.slice(0, ci))
      if (!del && ci < cur.length) ci++
      else if (!del && ci === cur.length) {
        del = true
        timer = setTimeout(tick, 1800)
        return
      } else if (del && ci > 0) ci--
      else {
        del = false
        li = (li + 1) % lines.length
      }
      timer = setTimeout(tick, del ? 34 : 68)
    }
    tick()
    return () => clearTimeout(timer)
  }, [prefersReduced, dict.heroDemo.typing1, dict.heroDemo.typing2])

  const resetCode = () => setCode(starterCode)

  const statItems = hasRealStats
    ? [
        { value: `${stats.languageCount}+`, label: hero.statLabels[0] },
        { value: `${stats.tutorialCount}+`, label: hero.statLabels[1] },
        { value: `${stats.quizCount}+`, label: hero.statLabels[2] },
        { value: `${stats.challengeCount}+`, label: hero.statLabels[3] },
      ]
    : locale === 'bn'
    ? [
        { value: '100%', label: 'বিনামূল্যে সবার জন্য' },
        { value: 'Live', label: 'ইন-ব্রাউজার কোড এডিটর' },
        { value: 'BN / EN', label: 'দ্বিভাষিক শেখার অভিজ্ঞতা' },
        { value: '24/7', label: 'নিজের গতিতে প্র্যাকটিস' },
      ]
    : [
        { value: '100%', label: 'Free for every learner' },
        { value: 'Live', label: 'In-browser code editor' },
        { value: 'BN / EN', label: 'Bilingual experience' },
        { value: '24/7', label: 'Practice at your own pace' },
      ]

  const fileTabs: { key: FileKey; label: string }[] = [
    { key: 'html', label: 'index.html' },
    { key: 'css', label: 'style.css' },
    { key: 'js', label: 'app.js' },
  ]

  const lineCount = code[activeTab].split('\n').length

  return (
    <section className="relative overflow-hidden bg-[#f2fbf4] dark:bg-[#050806] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-white/[0.08]">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.14] [background-image:linear-gradient(to_right,rgba(21,128,61,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(21,128,61,0.12)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_20%,transparent_100%)]"
      />
      {/* Gentle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[720px] max-w-[100vw] h-[260px] rounded-full bg-[#22C55E]/10 dark:bg-[#22C55E]/12 blur-[90px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-20">
        <div className="grid lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-14 items-center">
          {/* LEFT: Editorial Copy + Search + Clear CTA Pair */}
          <div className="text-center lg:text-left">
            <p className="font-mono text-[11.5px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#15803D] dark:text-[#4ADE80] mb-4">
              {hero.badge}
            </p>

            <h1 className="text-[clamp(2.15rem,5vw,3.85rem)] font-extrabold tracking-[-0.032em] leading-[1.08] [text-wrap:balance]">
              {hero.heading}{' '}
              <br className="hidden sm:inline" />
              <span className="text-[#15803D] dark:text-[#4ADE80]">
                {hero.headingHighlight}
              </span>
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[17px] text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {hero.subtitle}
            </p>

            {/* z-20 keeps search dropdown above lower elements */}
            <div className="relative z-20">
              <HomeSearch tutorials={tutorials} placeholder={hero.searchPlaceholder} />
            </div>

            <div className="mt-7 flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
              <Link
                href={localeHref(locale, hero.cta1Href)}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-[#22C55E] hover:bg-[#16A34A] dark:hover:bg-[#4ADE80] text-[#04140a] rounded-xl text-[14.5px] font-bold transition-colors"
              >
                <span>{hero.cta1Label}</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href={localeHref(locale, hero.cta2Href)}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.08] text-slate-900 dark:text-slate-100 rounded-xl text-[14.5px] font-semibold border border-slate-200 dark:border-white/10 transition-colors"
              >
                <span>{hero.cta2Label}</span>
              </Link>
            </div>

            <div className="mt-7 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-500 dark:text-slate-400">
              <svg className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {dict.heroDemo.communityLabel}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <Link
                href={localeHref(locale, '/playground')}
                className="hover:text-[#15803D] dark:hover:text-[#4ADE80] underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4 transition-colors"
              >
                {locale === 'bn' ? 'প্লেগ্রাউন্ড খুলুন' : 'Open Playground'}
              </Link>
            </div>
          </div>

          {/* RIGHT: Unified IDE-Grade Live HTML/CSS/JS Editor */}
          <div className="relative w-full">
            <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#0a100c] border border-slate-200 dark:border-white/10 shadow-[0_24px_60px_-24px_rgba(15,29,22,0.18)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
              {/* Top Window Bar + Tabs */}
              <div className="flex items-center justify-between px-3 border-b border-slate-200/80 dark:border-white/[0.08] bg-slate-50/90 dark:bg-white/[0.02]">
                <div className="flex items-center min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="hidden sm:flex items-center gap-1.5 pr-3 mr-2 border-r border-slate-200/80 dark:border-white/[0.08]">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/70" />
                  </div>
                  {fileTabs.map((tab) => {
                    const active = activeTab === tab.key
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`relative px-3 py-3 font-mono text-[11.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'text-[#15803D] dark:text-[#4ADE80] font-semibold'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        {tab.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#22C55E]"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-2">
                  <button
                    type="button"
                    onClick={resetCode}
                    title={locale === 'bn' ? 'রিসেট করুন' : 'Reset code'}
                    aria-label={locale === 'bn' ? 'রিসেট করুন' : 'Reset code'}
                    className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                      <path d="M3 3v5h5" />
                    </svg>
                  </button>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80]">
                    {dict.heroDemo.liveLabel}
                  </span>
                </div>
              </div>

              {/* Code Editor with subtle line gutter */}
              <div className="flex bg-white dark:bg-[#080e0a]">
                <div
                  aria-hidden="true"
                  className="select-none py-4 pl-3.5 pr-2.5 text-right font-mono text-[12px] leading-[1.65] text-slate-300 dark:text-slate-600 border-r border-slate-100 dark:border-white/[0.05] tabular-nums"
                >
                  {Array.from({ length: Math.max(6, lineCount) }).map((_, idx) => (
                    <div key={idx}>{idx + 1}</div>
                  ))}
                </div>
                <textarea
                  value={code[activeTab]}
                  onChange={(e) => setCode({ ...code, [activeTab]: e.target.value })}
                  spellCheck={false}
                  aria-label="Live code editor"
                  className="flex-1 h-[168px] p-4 resize-none outline-none bg-transparent border-0 text-slate-800 dark:text-[#d6e8dc] font-mono text-[12.5px] leading-[1.65] ds-scroll"
                />
              </div>

              {/* Preview Pane */}
              <div className="border-t border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-50/80 dark:bg-white/[0.02] border-b border-slate-200/60 dark:border-white/[0.06]">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Output
                  </span>
                  <span className="font-mono text-[10.5px] text-slate-400 truncate max-w-[65%]">
                    <span className="text-[#15803D] dark:text-[#4ADE80] mr-1">$</span>
                    {typedText || dict.heroDemo.typing1}
                  </span>
                </div>
                <iframe
                  ref={iframeRef}
                  title="Live preview"
                  sandbox="allow-scripts allow-same-origin"
                  srcDoc={docSrc}
                  className="block w-full h-[142px] bg-[#f8fcf9] dark:bg-[#080e0a]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hairline-divided 4-column bottom strip (no noisy floating boxes) */}
      <div className="relative z-10 border-t border-slate-200/80 dark:border-white/[0.08] bg-white/40 dark:bg-white/[0.015]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-slate-200/70 dark:divide-white/[0.06]">
            {statItems.map((item) => (
              <div key={item.label} className="py-5 px-4 sm:px-6 text-center lg:text-left">
                <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
                  {item.value}
                </div>
                <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
