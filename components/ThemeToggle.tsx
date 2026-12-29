'use client'

import { useDict } from '@/lib/i18n/I18nProvider'
import { useTheme } from '@/components/ThemeProvider'

/**
 * Minimalist SVG theme toggle.
 * - `icon`: compact square icon button (desktop header)
 * - `row`: full-width menu row with icon + label + toggle state (mobile drawer)
 */
export default function ThemeToggle({ variant = 'icon' }: { variant?: 'icon' | 'row' }) {
  const t = useDict().themeToggle
  const { theme, setTheme, mounted } = useTheme()

  const isDark = mounted ? theme === 'dark' : true

  const toggle = () => {
    const next = isDark ? 'light' : 'dark'
    setTheme(next)
    window.dispatchEvent(
      new CustomEvent('ds-theme-toggle', { detail: { dark: next === 'dark' } })
    )
  }

  const icon = isDark ? (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300 group-hover:rotate-12"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  ) : (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300 group-hover:-rotate-12"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )

  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={isDark ? t.toLight : t.toDark}
        aria-pressed={isDark}
        className="group flex w-full items-center justify-between min-h-[44px] px-3.5 rounded-xl text-[15px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-[#4ADE80]">
            {icon}
          </span>
          <span>{isDark ? t.toLight : t.toDark}</span>
        </span>
        <span
          aria-hidden="true"
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
            isDark
              ? 'border-emerald-500/40 bg-[#22C55E]/25'
              : 'border-slate-300 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 rounded-full transition-transform ${
              isDark ? 'translate-x-[18px] bg-[#4ADE80]' : 'translate-x-0.5 bg-slate-600'
            }`}
          />
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? t.toLight : t.toDark}
      aria-pressed={isDark}
      title={isDark ? t.toLight : t.toDark}
      className="group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-[#4ADE80] hover:bg-emerald-500/[0.06] transition-colors cursor-pointer"
    >
      {icon}
      <span className="sr-only">{t.srLabel}</span>
    </button>
  )
}
