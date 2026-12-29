'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useDict } from '@/lib/i18n/I18nProvider'

const BTN =
  'rounded-xl border px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/40 disabled:cursor-not-allowed disabled:opacity-40'
const BTN_GHOST = `${BTN} border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0f0c] text-slate-700 dark:text-slate-200 hover:border-[#22C55E] hover:text-[#22C55E]`
const BTN_PRIMARY = `${BTN} border-[#22C55E] bg-[#22C55E] text-black hover:brightness-110`

function createUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

function formatUuid(raw: string, uppercase: boolean, noHyphens: boolean, braces: boolean): string {
  let out = noHyphens ? raw.replace(/-/g, '') : raw
  if (uppercase) out = out.toUpperCase()
  if (braces) out = `{${out}}`
  return out
}

export default function UuidGeneratorTool() {
  const dict = useDict()
  const t = dict.toolUi.uuid
  const shared = dict.toolUi.common

  const [count, setCount] = useState(5)
  const [uppercase, setUppercase] = useState(false)
  const [noHyphens, setNoHyphens] = useState(false)
  const [braces, setBraces] = useState(false)
  const [rawList, setRawList] = useState<string[]>([])
  const [copiedAll, setCopiedAll] = useState(false)
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)
  const [error, setError] = useState('')

  const copyTimer = useRef<number | null>(null)

  const generate = useCallback((qty: number) => {
    const safeQty = Math.min(Math.max(Math.round(qty) || 1, 1), 100)
    const next: string[] = []
    for (let i = 0; i < safeQty; i += 1) {
      next.push(createUuidV4())
    }
    setRawList(next)
    setCopiedAll(false)
    setCopiedIdx(null)
    setError('')
  }, [])

  useEffect(() => {
    generate(5)
    return () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    }
  }, [generate])

  const formatted = rawList.map((id) => formatUuid(id, uppercase, noHyphens, braces))
  const joined = formatted.join('\n')

  const copyText = async (text: string, idx: number | null) => {
    try {
      await navigator.clipboard.writeText(text)
      if (idx === null) {
        setCopiedAll(true)
        setCopiedIdx(null)
      } else {
        setCopiedIdx(idx)
        setCopiedAll(false)
      }
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => {
        setCopiedAll(false)
        setCopiedIdx(null)
      }, 1500)
    } catch {
      setError(t.errClipboard)
    }
  }

  const downloadTxt = () => {
    if (!joined) return
    const blob = new Blob([joined + '\n'], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `uuids-${rawList.length}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c] p-3">
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 px-1">
          <span>{t.countLabel}</span>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => {
              const v = Number(e.target.value)
              setCount(Number.isFinite(v) ? Math.min(Math.max(v, 1), 100) : 1)
            }}
            aria-label={t.countLabel}
            className="w-16 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#050806] px-2 py-1.5 text-center font-mono text-xs text-slate-900 dark:text-white outline-none focus:border-[#22C55E]"
          />
        </label>

        <button type="button" onClick={() => generate(count)} className={BTN_PRIMARY}>
          {t.generateBtn}
        </button>

        <button
          type="button"
          onClick={() => setUppercase((v) => !v)}
          aria-pressed={uppercase}
          className={uppercase ? BTN_PRIMARY : BTN_GHOST}
        >
          {t.uppercaseLabel}
        </button>

        <button
          type="button"
          onClick={() => setNoHyphens((v) => !v)}
          aria-pressed={noHyphens}
          className={noHyphens ? BTN_PRIMARY : BTN_GHOST}
        >
          {t.noHyphensLabel}
        </button>

        <button
          type="button"
          onClick={() => setBraces((v) => !v)}
          aria-pressed={braces}
          className={braces ? BTN_PRIMARY : BTN_GHOST}
        >
          {t.bracesLabel}
        </button>

        <span className="hidden flex-1 sm:block" />

        <button
          type="button"
          onClick={() => copyText(joined, null)}
          disabled={!formatted.length}
          className={BTN_GHOST}
        >
          {copiedAll ? shared.copied : `⧉ ${t.copyAllBtn}`}
        </button>
        <button
          type="button"
          onClick={downloadTxt}
          disabled={!formatted.length}
          className={BTN_GHOST}
        >
          ⬇ {t.downloadBtn}
        </button>
        <button
          type="button"
          onClick={() => setRawList([])}
          disabled={!formatted.length}
          className={BTN_GHOST}
        >
          ✕ {shared.clear}
        </button>
      </div>

      {/* Results list */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c]">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/60" />
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            UUID v4 · {formatted.length}
          </span>
        </div>

        {formatted.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">{t.emptyHint}</div>
        ) : (
          <ul className="max-h-[460px] divide-y divide-slate-100 overflow-y-auto dark:divide-white/5">
            {formatted.map((id, idx) => (
              <li
                key={`${rawList[idx]}-${idx}`}
                className="flex items-center justify-between gap-3 px-4 py-2.5 transition hover:bg-slate-50 dark:hover:bg-white/[0.02]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="w-6 shrink-0 text-right font-mono text-[11px] text-slate-400 tabular-nums">
                    {idx + 1}
                  </span>
                  <code className="truncate font-mono text-[13px] text-slate-900 dark:text-slate-100 select-all">
                    {id}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(id, idx)}
                  className="shrink-0 rounded-lg border border-slate-200 dark:border-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 transition hover:border-[#22C55E] hover:text-[#22C55E]"
                >
                  {copiedIdx === idx ? shared.copied : shared.copy}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Status bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c] p-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center rounded-md border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#15803d] dark:text-[#22C55E]">
            {t.statusReadyTpl.replace('{n}', String(formatted.length))}
          </span>
          <span>{t.privacyNote}</span>
        </div>
        {error && (
          <p className="mt-2 font-mono text-[12px] text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>
    </div>
  )
}
