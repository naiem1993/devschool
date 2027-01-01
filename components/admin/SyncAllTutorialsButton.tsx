'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const SYNC_COURSES = [
  { name: 'HTML', endpoint: '/api/admin/tutorials/sync-html' },
  { name: 'CSS', endpoint: '/api/admin/tutorials/sync-css' },
  { name: 'JavaScript', endpoint: '/api/admin/tutorials/sync-js' },
  { name: 'TypeScript', endpoint: '/api/admin/tutorials/sync-ts' },
  { name: 'React', endpoint: '/api/admin/tutorials/sync-react' },
  { name: 'Tailwind CSS', endpoint: '/api/admin/tutorials/sync-tailwind' },
  { name: 'Node.js', endpoint: '/api/admin/tutorials/sync-node' },
  { name: 'Next.js', endpoint: '/api/admin/tutorials/sync-next' },
  { name: 'SQL', endpoint: '/api/admin/tutorials/sync-sql' },
  { name: 'Python', endpoint: '/api/admin/tutorials/sync-python' },
  { name: 'Git & GitHub', endpoint: '/api/admin/tutorials/sync-git' },
  { name: 'Bootstrap 5', endpoint: '/api/admin/tutorials/sync-bootstrap' },
  { name: 'Sass / SCSS', endpoint: '/api/admin/tutorials/sync-sass' },
]

export default function SyncAllTutorialsButton() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [currentStep, setCurrentStep] = useState<string | null>(null)
  const [completed, setCompleted] = useState<string[]>([])
  const [failed, setFailed] = useState<string[]>([])
  const [done, setDone] = useState(false)

  const runSyncAll = async () => {
    setBusy(true)
    setDone(false)
    setCompleted([])
    setFailed([])

    for (let i = 0; i < SYNC_COURSES.length; i++) {
      const course = SYNC_COURSES[i]
      setCurrentStep(`Syncing ${course.name} (${i + 1}/${SYNC_COURSES.length})...`)

      try {
        const res = await fetch(course.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clean: false, revalidate: true }),
        })

        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          console.error(`Sync failed for ${course.name}:`, data)
          setFailed((prev) => [...prev, course.name])
        } else {
          setCompleted((prev) => [...prev, course.name])
        }
      } catch (err) {
        console.error(`Network error syncing ${course.name}:`, err)
        setFailed((prev) => [...prev, course.name])
      }
    }

    setCurrentStep(null)
    setBusy(false)
    setDone(true)
    router.refresh()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true)
          setDone(false)
        }}
        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500 bg-emerald-500/20 px-3.5 py-2 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/30 transition-all shadow-sm"
      >
        <span>⚡</span>
        <span>Sync All (13 Courses)</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Sync All 13 DevSchool Courses
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Updates HTML, CSS, JS, TS, React, Tailwind, Node, Next, SQL, Python, Git, Bootstrap &amp; Sass in Supabase directly without PIN.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={busy}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-2 py-1"
              >
                ✕
              </button>
            </div>

            {busy && (
              <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="animate-spin text-base">⏳</span>
                  <span>{currentStep}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-2 transition-all duration-300"
                    style={{
                      width: `${((completed.length + failed.length) / SYNC_COURSES.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {done && (
              <div className="space-y-2 p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-500/30 rounded-xl text-xs text-emerald-700 dark:text-emerald-300">
                <div className="font-bold text-sm">
                  🎉 Completed: {completed.length} of {SYNC_COURSES.length} courses synced!
                </div>
                {failed.length > 0 && (
                  <div className="text-rose-600 dark:text-rose-400 font-medium">
                    ⚠️ Failed courses: {failed.join(', ')}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={busy}
                className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Close
              </button>
              <button
                type="button"
                onClick={runSyncAll}
                disabled={busy}
                className="px-5 py-2 rounded-lg text-xs font-bold bg-[#22C55E] text-[#050806] hover:bg-[#4ADE80] disabled:opacity-50 transition-colors shadow-sm"
              >
                {busy ? 'Syncing...' : 'Start Sync All Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
