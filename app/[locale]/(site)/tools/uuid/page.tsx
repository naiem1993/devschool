import { Metadata } from 'next'
import Link from 'next/link'
import UuidGeneratorTool from '@/components/tools/UuidGeneratorTool'
import { isLocale, DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { getDictionarySync } from '@/lib/i18n/dictionaries'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const dict = getDictionarySync(locale)
  const isEn = locale === 'en'
  const t = dict.toolPages.pageUuid
  return {
    title: `${t.title} — DevSchool`,
    description: t.subtitle,
    keywords: ['uuid', 'guid', 'uuid v4', 'random id', 'generator', 'DevSchool'],
    alternates: {
      canonical: `/${locale}/tools/uuid`,
      languages: {
        bn: '/bn/tools/uuid',
        en: '/en/tools/uuid',
        'x-default': '/bn/tools/uuid',
      },
    },
    openGraph: {
      title: `${t.title} | DevSchool`,
      description: t.subtitle,
      type: 'website',
      url: `/${locale}/tools/uuid`,
      siteName: 'DevSchool',
      locale: isEn ? 'en_US' : 'bn_BD',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${t.title} | DevSchool`,
      description: t.subtitle,
    },
  }
}

export default async function UuidToolPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const dict = getDictionarySync(locale)
  const t = dict.toolPages.pageUuid
  return (
    <div className="min-h-screen bg-white dark:bg-[#050806] text-slate-900 dark:text-slate-100">
      <section className="relative overflow-hidden ds-section-head">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[420px] w-[820px] max-w-full"
          style={{
            background:
              'radial-gradient(ellipse at center top, rgba(34,197,94,0.18), rgba(34,197,94,0.06) 45%, transparent 72%)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link href={`/${locale}`} className="hover:text-[#22C55E] transition">
                  {dict.listing.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/${locale}/tools`} className="hover:text-[#22C55E] transition">
                  {dict.toolPages.breadcrumbTools}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-slate-800 dark:text-slate-200 font-medium">UUID Generator</li>
            </ol>
          </nav>
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
              {t.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <UuidGeneratorTool />
      </div>
    </div>
  )
}
