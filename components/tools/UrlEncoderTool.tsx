'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useDict } from '@/lib/i18n/I18nProvider'

const MAX_INPUT_LIMIT = 500_000

type Mode = 'encode' | 'decode'
type Method = 'component' | 'uri'

const BTN =
  'rounded-xl border px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/40 disabled:cursor-not-allowed disabled:opacity-40'
const BTN_GHOST = `${BTN} border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0f0c] text-slate-700 dark:text-slate-200 hover:border-[#22C55E] hover:text-[#22C55E]`
const BTN_PRIMARY = `${BTN} border-[#22C55E] bg-[#22C55E] text-black hover:brightness-110`
const TOGGLE_BASE =
  'rounded-xl px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/40'

function parseQueryParams(raw: string): Array<[string, string]> {
  const trimmed = raw.trim()
  if (!trimmed) return []
  try {
    if (/^https?:\/\//i.test(trimmed)) {
      const u = new URL(trimmed)
      return Array.from(u.searchParams.entries())
    }
    const qIndex = trimmed.indexOf('?')
    const queryStr = qIndex >= 0 ? trimmed.slice(qIndex + 1) : trimmed
    if (!queryStr.includes('=')) return []
    const params = new URLSearchParams(queryStr)
    return Array.from(params.entries())
  } catch {
    return []
  }
}

export default function UrlEncoderTool() {
  const dict = useDict()
  const t = dict.toolUi.urlEncoder
  const shared = dict.toolUi.common

  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<Mode>('encode')
  const [method, setMethod] = useState<Method>('component')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const copyTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const convert = useCallback(
    (raw: string, nextMode: Mode, nextMethod: Method) => {
      setError('')
      if (!raw) {
        setOutput('')
        return
      }
      if (raw.length > MAX_INPUT_LIMIT) {
        setOutput('')
        setError(t.errTooBig)
        return
      }
      try {
        if (nextMode === 'encode') {
          setOutput(nextMethod === 'component' ? encodeURIComponent(raw) : encodeURI(raw))
        } else {
          setOutput(nextMethod === 'component' ? decodeURIComponent(raw) : decodeURI(raw))
        }
      } catch {
        setOutput('')
        setError(t.errInvalid)
      }
    },
    [t]
  )

  const handleInput = (value: string) => {
    setInput(value)
    convert(value, mode, method)
  }

  const switchMode = (next: Mode) => {
    setMode(next)
    if (input) convert(input, next, method)
  }

  const toggleMethod = () => {
    const next: Method = method === 'component' ? 'uri' : 'component'
    setMethod(next)
    if (input) convert(input, mode, next)
  }

  const swap = () => {
    const nextMode: Mode = mode === 'encode' ? 'decode' : 'encode'
    setMode(nextMode)
    setInput(output)
    setError('')
    if (output) convert(output, nextMode, method)
  }

  const loadSample = () => {
    setMode('encode')
    setMethod('component')
    setInput(t.sampleText)
    convert(t.sampleText, 'encode', 'component')
  }

  const clearAll = () => {
    setInput('')
    setOutput('')
    setError('')
  }

  const handleCopy = async () => {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setError(t.errClipboard)
    }
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        convert(input, mode, method)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [input, mode, method, convert])

  const parsedParams = useMemo(
    () => parseQueryParams(mode === 'decode' && output ? output : input),
    [input, output, mode]
  )

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c] p-3">
        <div
          role="group"
          aria-label={t.modeAria}
          className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 p-0.5"
        >
          <button
            type="button"
            onClick={() => switchMode('encode')}
            aria-pressed={mode === 'encode'}
            className={`${TOGGLE_BASE} ${
              mode === 'encode'
                ? 'bg-[#22C55E] text-black'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#22C55E]'
            }`}
          >
            {t.encode}
          </button>
          <button
            type="button"
            onClick={() => switchMode('decode')}
            aria-pressed={mode === 'decode'}
            className={`${TOGGLE_BASE} ${
              mode === 'decode'
                ? 'bg-[#22C55E] text-black'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#22C55E]'
            }`}
          >
            {t.decode}
          </button>
        </div>

        <button
          type="button"
          onClick={toggleMethod}
          aria-pressed={method === 'uri'}
          className={method === 'uri' ? BTN_PRIMARY : BTN_GHOST}
        >
          {method === 'component' ? 'encodeURIComponent' : 'encodeURI'}
        </button>

        <button type="button" onClick={swap} disabled={!output && !input} className={BTN_GHOST}>
          {t.swapLabel}
        </button>

        <span className="hidden flex-1 sm:block" />

        <button type="button" onClick={loadSample} className={BTN_GHOST}>
          {shared.sample}
        </button>
        <button type="button" onClick={handleCopy} disabled={!output} className={BTN_GHOST}>
          {copied ? shared.copied : `⧉ ${shared.copy}`}
        </button>
        <button type="button" onClick={clearAll} disabled={!input && !output} className={BTN_GHOST}>
          ✕ {shared.clear}
        </button>
      </div>

      {/* Panes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c]">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/60" />
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              {mode === 'encode' ? 'plain text / URL' : 'encoded URL'}
            </span>
          </div>
          <textarea
            value={input}
            onChange={(e) => handleInput(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            aria-label={t.inputAria}
            placeholder={mode === 'encode' ? t.placeholderEncode : t.placeholderDecode}
            className="h-[260px] w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-relaxed text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c]">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/60" />
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              {mode === 'encode' ? 'encoded URL' : 'plain text / URL'}
            </span>
          </div>
          <pre className="h-[260px] overflow-auto whitespace-pre-wrap break-all p-4 font-mono text-[13px] leading-relaxed text-slate-900 dark:text-slate-100">
            {output || <span className="text-slate-400">{t.resultHere}</span>}
          </pre>
        </div>
      </div>

      {/* Parsed Query Parameters */}
      {parsedParams.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c]">
          <div className="border-b border-slate-200 dark:border-white/5 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            {t.paramsTitle} ({parsedParams.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-slate-100 text-[11px] uppercase text-slate-400 dark:border-white/5">
                <tr>
                  <th className="px-4 py-2 font-semibold">{t.paramKey}</th>
                  <th className="px-4 py-2 font-semibold">{t.paramValue}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {parsedParams.map(([k, v], i) => (
                  <tr key={`${k}-${i}`}>
                    <td className="px-4 py-2 font-semibold text-[#15803d] dark:text-[#4ADE80] whitespace-nowrap">
                      {k}
                    </td>
                    <td className="px-4 py-2 break-all text-slate-700 dark:text-slate-200">
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Status bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0a0f0c] p-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span
            role="status"
            aria-live="polite"
            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${
              error
                ? 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                : output
                  ? 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#15803d] dark:text-[#22C55E]'
                  : 'border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
            }`}
          >
            {error ? t.statusErr : output ? t.statusOk : t.statusIdle}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {t.labelInput} <b className="text-slate-800 dark:text-slate-200">{input.length}</b>
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {t.labelOutput} <b className="text-slate-800 dark:text-slate-200">{output.length}</b>
          </span>
          <span className="ml-auto hidden text-[11px] text-slate-400 sm:block">{t.ctrlHint}</span>
        </div>
        {error && (
          <p className="mt-2 break-words font-mono text-[12px] text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
