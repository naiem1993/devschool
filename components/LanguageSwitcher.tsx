'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { setLocale } from '@/app/actions/setLocale';
import { useDict, useLocale } from '@/lib/i18n/I18nProvider';
import { stripLocale } from '@/lib/i18n/link';

/**
 * Compact segmented language toggle ('বাং' | 'EN').
 * Fits comfortably on 360px mobile headers without wrapping or collision.
 */
export default function LanguageSwitcher() {
  const locale = useLocale();
  const dict = useDict();
  const pathname = usePathname();
  const { path } = stripLocale(pathname || '/');

  const [search, setSearch] = useState('');
  useEffect(() => {
    setSearch(window.location.search || '');
  }, [pathname]);

  const isBn = locale === 'bn';
  const isEn = locale === 'en';

  const btnBase =
    'px-2.5 h-7 inline-flex items-center justify-center rounded-md text-xs font-semibold whitespace-nowrap shrink-0 ' +
    'transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40';
  const btnActive =
    'bg-emerald-500/15 text-[#15803D] dark:text-[#4ADE80] cursor-default';
  const btnIdle =
    'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer';

  return (
    <div
      className="inline-flex items-center p-0.5 rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] select-none shrink-0"
      role="group"
      aria-label={dict.language.switchTo}
    >
      <form action={setLocale} className="contents">
        <input type="hidden" name="locale" value="bn" />
        <input type="hidden" name="path" value={path} />
        <input type="hidden" name="search" value={search} />
        <button
          type="submit"
          disabled={isBn}
          aria-label={dict.languageSwitcher.switchToBn}
          aria-current={isBn ? 'true' : undefined}
          className={`${btnBase} ${isBn ? btnActive : btnIdle}`}
        >
          বাং
        </button>
      </form>

      <form action={setLocale} className="contents">
        <input type="hidden" name="locale" value="en" />
        <input type="hidden" name="path" value={path} />
        <input type="hidden" name="search" value={search} />
        <button
          type="submit"
          disabled={isEn}
          aria-label={dict.languageSwitcher.switchToEn}
          aria-current={isEn ? 'true' : undefined}
          className={`${btnBase} ${isEn ? btnActive : btnIdle}`}
        >
          EN
        </button>
      </form>
    </div>
  );
}
