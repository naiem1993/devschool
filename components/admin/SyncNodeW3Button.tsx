'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import PinModal from './PinModal'

type SyncResult = {
  groupsCount: number
  chaptersCount: number
  lessonsCount: number
  quizzesCount: number
  removedChaptersCount: number
  removedGroupsCount: number
}

export default function SyncNodeW3Button({ totalCount }: { totalCount: number }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [clean, setClean] = useState(false)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState<string | null>(null)
  const [pinOpen, setPinOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<SyncResult | null>(null)

  const runSync = async (pinToken?: string) => {
    setBusy(true)
    setError(null)
    setProgress(null)
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (pinToken) headers['x-pin-token'] = pinToken

      const batchSize = 15
      const totalBatches = Math.max(1, Math.ceil(totalCount / batchSize))
      const combined: SyncResult = {
        groupsCount: 0,
        chaptersCount: 0,
        lessonsCount: 0,
        quizzesCount: 0,
        removedChaptersCount: 0,
        removedGroupsCount: 0,
      }

      for (let b = 0; b < totalBatches; b++) {
        setProgress(`Syncing ${b + 1}/${totalBatches}...`)
        const isFirst = b === 0
        const isLast = b === totalBatches - 1
        const res = await fetch('/api/admin/tutorials/sync-node', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            clean: isFirst ? clean : false,
            offset: b * batchSize,
            limit: batchSize,
            revalidate: isLast,
          }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok) {
          setError(data.error || 'Sync failed')
          return
        }
        combined.groupsCount = data.groupsCount ?? combined.groupsCount
        combined.chaptersCount += data.chaptersCount ?? 0
        combined.lessonsCount += data.lessonsCount ?? 0
        combined.quizzesCount += data.quizzesCount ?? 0
        combined.removedChaptersCount += data.removedChaptersCount ?? 0
        combined.removedGroupsCount += data.removedGroupsCount ?? 0
      }

      setResult(combined)
      router.refresh()
    } catch {
      setError('Network error')
    } finally {
      setProgress(null)
      setBusy(false)
    }
  }

  const handleStart = () => {
    setResult(null)
    setError(null)
    if (clean) {
      setPinOpen(true)
    } else {
      void runSync()
    }
  }

  return (
    <>
      <button
        type='button'
        onClick={() => {
          setResult(null)
          setError(null)
          setOpen(true)
        }}
        className='inline-flex items-center gap-1.5 rounded-lg border border-lime-500/40 bg-lime-500/10 px-3 py-2 text-xs sm:text-sm font-semibold text-lime-700 dark:text-lime-300 hover:bg-lime-500/20 transition-colors'
      >
        <span>🟢</span>
        <span>Sync Node ({totalCount})</span>
      </button>

      {open && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4'
          role='dialog'
          aria-modal='true'
          aria-labelledby='sync-node-dialog-title'
        >
          <div className='w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xl space-y-4'>
            <div className='flex items-start justify-between gap-3'>
              <div>
                <h3
                  id='sync-node-dialog-title'
                  className='text-base font-bold text-slate-900 dark:text-white'
                >
                  Sync Node.js &amp; Express Course ({totalCount} chapters)
                </h3>
                <p className='text-xs text-slate-500 dark:text-slate-400 mt-1'>
                  Updates Supabase directly &amp; refreshes live Vercel pages immediately.
                </p>
              </div>
              <button
                type='button'
                onClick={() => setOpen(false)}
                disabled={busy}
                aria-label='Close Sync Node dialog'
                className='text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-2 py-1'
              >
                ✕
              </button>
            </div>

            <label className='flex items-start gap-2.5 rounded-xl border border-lime-500/30 bg-lime-50/70 dark:bg-lime-950/20 p-3 cursor-pointer'>
              <input
                type='checkbox'
                checked={clean}
                onChange={(e) => setClean(e.target.checked)}
                disabled={busy}
                className='mt-0.5 accent-lime-500'
              />
              <span className='text-xs text-slate-700 dark:text-slate-300 leading-relaxed'>
                <strong className='block text-slate-900 dark:text-white'>
                  Clean old/test Node.js chapters first (requires PIN)
                </strong>
                Removes old test chapters &amp; unused groups inside the <code className='font-mono'>nodejs</code> tutorial so only these {totalCount} chapters remain.
              </span>
            </label>

            {error && (
              <div className='rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300'>
                {error}
              </div>
            )}

            {result && (
              <div className='rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5 text-xs text-emerald-700 dark:text-emerald-300 space-y-1'>
                <div className='font-semibold'>Live sync complete!</div>
                <div>
                  Synced {result.chaptersCount} chapter(s), {result.lessonsCount} sub-lesson(s), {result.groupsCount} group(s), {result.quizzesCount} quiz(zes).
                </div>
                {(result.removedChaptersCount > 0 || result.removedGroupsCount > 0) && (
                  <div>
                    Removed {result.removedChaptersCount} old chapter(s) and {result.removedGroupsCount} old group(s).
                  </div>
                )}
              </div>
            )}

            <div className='flex items-center justify-end gap-2 pt-1'>
              <button
                type='button'
                onClick={() => setOpen(false)}
                disabled={busy}
                className='px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              >
                Close
              </button>
              <button
                type='button'
                onClick={handleStart}
                disabled={busy}
                className='px-4 py-2 rounded-lg text-xs font-bold bg-[#22C55E] text-[#050806] hover:bg-[#4ADE80] disabled:opacity-50 transition-colors'
              >
                {busy ? (progress || 'Syncing...') : clean ? 'Verify PIN & Sync' : 'Sync Now'}
              </button>
            </div>
          </div>
        </div>
      )}

      <PinModal
        open={pinOpen}
        onClose={() => setPinOpen(false)}
        onSuccess={(token) => {
          void runSync(token)
        }}
        itemLabel='clean old chapters + sync Node.js & Express course'
      />
    </>
  )
}
