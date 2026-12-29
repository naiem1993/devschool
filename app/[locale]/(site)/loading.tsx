export default function SiteLoading() {
  return (
    <div className="min-h-[80vh] bg-[#f2fbf4] dark:bg-[#050806] pt-12 pb-16 sm:pt-16 lg:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-14 items-center">
        <div className="space-y-4">
          <div className="h-4 w-40 mx-auto lg:mx-0 rounded bg-[#22C55E]/15 animate-pulse" />
          <div className="space-y-3">
            <div className="h-11 sm:h-14 w-full max-w-xl mx-auto lg:mx-0 rounded-xl bg-slate-200/70 dark:bg-white/[0.06] animate-pulse" />
            <div className="h-11 sm:h-14 w-4/5 max-w-md mx-auto lg:mx-0 rounded-xl bg-slate-200/70 dark:bg-white/[0.06] animate-pulse" />
          </div>
          <div className="h-4 w-3/4 max-w-md mx-auto lg:mx-0 rounded bg-slate-200/60 dark:bg-white/[0.05] animate-pulse" />
          <div className="h-12 w-full max-w-xl mx-auto lg:mx-0 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 animate-pulse" />
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
            <div className="h-12 w-full sm:w-44 rounded-xl bg-[#22C55E]/30 animate-pulse" />
            <div className="h-12 w-full sm:w-44 rounded-xl bg-slate-200/70 dark:bg-white/[0.06] animate-pulse" />
          </div>
        </div>

        <div className="h-[340px] rounded-2xl bg-white dark:bg-[#0a100c] border border-slate-200 dark:border-white/10 animate-pulse" />
      </div>
    </div>
  )
}
