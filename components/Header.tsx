'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { useDict, useLocale } from '@/lib/i18n/I18nProvider';
import { localeHref, stripLocale } from '@/lib/i18n/link';
import LanguageSwitcher from './LanguageSwitcher';

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {open ? (
        <path d="M18 6 6 18M6 6l12 12" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <rect width="100" height="100" rx="22" className="fill-[#0f1d16] dark:fill-[#102418]" />
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="20"
        fill="none"
        className="stroke-[#22C55E]/35"
        strokeWidth="3"
      />
      <rect x="24" y="20" width="12" height="60" rx="6" fill="#22C55E" />
      <path
        d="M36,26 H50 C65,26 75,35 75,50 C75,65 65,74 50,74 H36"
        fill="none"
        stroke="#22C55E"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46,42 L55,50 L46,58"
        fill="none"
        stroke="#86EFAC"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ds-logo-symbol"
      />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const dict = useDict();
  const locale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { path } = stripLocale(pathname || '/');

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: dict.nav.tutorials, href: localeHref(locale, '/tutorials') },
    { name: dict.nav.references, href: localeHref(locale, '/references') },
    { name: dict.nav.playground, href: localeHref(locale, '/playground') },
    { name: dict.nav.challenges, href: localeHref(locale, '/challenges') },
    { name: dict.nav.tools, href: localeHref(locale, '/tools') },
  ];

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-slate-200/80 dark:border-white/[0.08] bg-[#f2fbf4]/90 dark:bg-[#050806]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left Zone: Mobile menu toggle + crisp wordmark */}
          <div className="flex items-center gap-2.5 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={dict.common.toggleMenu}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-[#4ADE80] transition-colors shrink-0 cursor-pointer"
            >
              <BurgerIcon open={mobileMenuOpen} />
            </button>

            <Link
              href={localeHref(locale, '/')}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
              aria-label={dict.common.logoAria}
            >
              <BrandMark className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
              <span className="text-[17px] font-extrabold tracking-[-0.025em] leading-none">
                <span className="text-[#15803D] dark:text-[#4ADE80]">Dev</span>
                <span className="text-slate-900 dark:text-white">School</span>
              </span>
            </Link>
          </div>

          {/* Center Zone: Clean single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-1.5"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const linkPath = stripLocale(link.href).path;
              const isActive = path === linkPath || path?.startsWith(linkPath + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 text-[14px] whitespace-nowrap shrink-0 rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#15803D] dark:text-[#4ADE80] font-semibold bg-emerald-500/[0.08]'
                      : 'text-slate-600 dark:text-slate-300 font-medium hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Zone: Language toggle + desktop theme icon (theme toggle lives inside menu on mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
            <div className="hidden md:flex">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label={dict.common.close}
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-16 z-40 bg-black/40 backdrop-blur-[2px]"
          />
          <nav
            aria-label="Mobile navigation"
            className="md:hidden absolute left-0 right-0 top-full z-50 border-b border-slate-200 dark:border-white/10 bg-[#f2fbf4] dark:bg-[#080d0a] shadow-2xl"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const linkPath = stripLocale(link.href).path;
                const isActive = path === linkPath || path?.startsWith(linkPath + '/');
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between min-h-[44px] px-3.5 rounded-xl text-[15px] transition-colors ${
                      isActive
                        ? 'bg-emerald-500/12 text-[#15803D] dark:text-[#4ADE80] font-semibold'
                        : 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-slate-200/80 dark:border-white/[0.08]">
                <ThemeToggle variant="row" />
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
