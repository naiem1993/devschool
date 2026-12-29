import { Metadata } from 'next'
import Link from 'next/link'
import { isLocale, DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { getDictionarySync } from '@/lib/i18n/dictionaries'

const UPDATED_DATE = '2026-12-29'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const isEn = locale === 'en'
  const title = isEn ? 'Terms of Use — DevSchool' : 'ব্যবহারের শর্তাবলী — DevSchool'
  const description = isEn
    ? 'Terms of use for accessing DevSchool tutorials, references, coding playground, developer tools, quizzes, and challenges.'
    : 'DevSchool-এর টিউটোরিয়াল, রেফারেন্স, কোড প্লেগ্রাউন্ড, ডেভেলপার টুলস, কুইজ ও চ্যালেঞ্জ ব্যবহারের শর্তাবলী।'

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/terms`,
      languages: {
        bn: '/bn/terms',
        en: '/en/terms',
        'x-default': '/bn/terms',
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `/${locale}/terms`,
      siteName: 'DevSchool',
      locale: isEn ? 'en_US' : 'bn_BD',
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const dict = getDictionarySync(locale)
  const isEn = locale === 'en'

  const sections = isEn
    ? [
        {
          heading: '1. Educational Purpose',
          body: 'DevSchool provides free programming tutorials, references, quizzes, coding challenges, and browser-based tools for educational purposes. You are welcome to learn from the examples and use them in your own projects.',
        },
        {
          heading: '2. Responsible Use',
          body: 'Do not misuse the playground, remote code runner, search, or public review submission endpoints (for example, submitting harmful code, automated spam, or abusive content). Rate limits apply to keep the platform fast and reliable for everyone.',
        },
        {
          heading: '3. Content & Intellectual Property',
          body: 'DevSchool brand assets, layout, and original tutorial writing remain the property of DevSchool unless noted otherwise. Short code examples may be reused freely for learning and personal or commercial software.',
        },
        {
          heading: '4. External Links & Support',
          body: 'DevSchool may display sponsor placements or affiliate links to helpful developer resources. We are not responsible for the content, pricing, or policies of external websites. Any financial support or donation sent to DevSchool is strictly voluntary.',
        },
        {
          heading: '5. Disclaimer',
          body: 'Content and tools are provided "as is" without warranties of any kind. Always verify production code, security practices, and legal requirements before shipping your own software.',
        },
        {
          heading: '6. Updates to These Terms',
          body: 'We may update these Terms of Use from time to time. Continued use of DevSchool after updates constitutes acceptance of the revised terms.',
        },
      ]
    : [
        {
          heading: '১. শিক্ষামূলক উদ্দেশ্য',
          body: 'DevSchool বিনামূল্যে প্রোগ্রামিং টিউটোরিয়াল, রেফারেন্স, কুইজ, কোড চ্যালেঞ্জ ও ডেভেলপার টুল সরবরাহ করে। আপনি এসব উদাহরণ থেকে শিখে নিজের ব্যক্তিগত বা প্রফেশনাল প্রজেক্টে ব্যবহার করতে পারেন।',
        },
        {
          heading: '২. দায়িত্বশীল ব্যবহার',
          body: 'প্লেগ্রাউন্ড, রিমোট কোড রানার, সার্চ বা রিভিউ ফর্মের অপব্যবহার করবেন না (যেমন ক্ষতিকর কোড চালানো, স্প্যাম বা অশালীন মতামত পাঠানো)। সবার জন্য প্ল্যাটফর্ম সচল রাখতে রেট লিমিট প্রযোজ্য থাকে।',
        },
        {
          heading: '৩. কনটেন্ট ও স্বত্বাধিকার',
          body: 'DevSchool-এর ব্র্যান্ডিং, ডিজাইন ও মৌলিক টিউটোরিয়াল লেখার স্বত্ব DevSchool-এর। তবে শেখার জন্য দেওয়া ছোট কোড উদাহরণগুলো আপনি স্বাধীনভাবে ব্যবহার করতে পারবেন।',
        },
        {
          heading: '৪. বাহ্যিক লিংক ও সাপোর্ট',
          body: 'সাইটে সহায়ক স্পনসর বা অ্যাফিলিয়েট লিংক থাকতে পারে। বাইরের ওয়েবসাইটের কনটেন্ট, মূল্য বা নীতিমালার জন্য DevSchool দায়ী নয়। DevSchool-কে করা যেকোনো ডোনেশন বা সাপোর্ট সম্পূর্ণ স্বেচ্ছামূলক।',
        },
        {
          heading: '৫. দায়মুক্তি',
          body: 'সব কনটেন্ট ও টুল "যেমন আছে তেমনভাবে" (as is) প্রদান করা হয়। নিজের প্রোডাকশন সফটওয়্যারে ব্যবহারের আগে কোড ও নিরাপত্তা নিজ দায়িত্বে যাচাই করে নেবেন।',
        },
        {
          heading: '৬. শর্তাবলীর পরিবর্তন',
          body: 'প্রয়োজনে এই ব্যবহারের শর্তাবলী আপডেট করা হতে পারে। পরিবর্তনের পর সাইট ব্যবহার অব্যাহত রাখলে তা নতুন শর্তে সম্মতি হিসেবে গণ্য হবে।',
        },
      ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050806] text-slate-900 dark:text-slate-100">
      <section className="relative overflow-hidden ds-section-head">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[360px] w-[760px] max-w-full"
          style={{
            background:
              'radial-gradient(ellipse at center top, rgba(34,197,94,0.16), rgba(34,197,94,0.05) 45%, transparent 72%)',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <li>
                <Link href={`/${locale}`} className="hover:text-[#22C55E] transition">
                  {dict.listing.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-slate-800 dark:text-slate-200 font-medium">
                {isEn ? 'Terms of Use' : 'ব্যবহারের শর্তাবলী'}
              </li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isEn ? 'Terms of Use' : 'ব্যবহারের শর্তাবলী'}
          </h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 font-mono">
            {isEn ? `Last updated: ${UPDATED_DATE}` : `সর্বশেষ আপডেট: ${UPDATED_DATE}`}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-6">
        {sections.map((section) => (
          <section key={section.heading} className="ds-card p-6 sm:p-7">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
              {section.heading}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {section.body}
            </p>
          </section>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-sm text-slate-500 dark:text-slate-400">
          <Link href={`/${locale}/privacy`} className="text-[#15803d] dark:text-[#4ADE80] hover:underline font-medium">
            {isEn ? 'Read Privacy Policy →' : 'প্রাইভেসি পলিসি পড়ুন →'}
          </Link>
          <Link href={`/${locale}/about`} className="hover:text-[#22C55E] transition">
            {isEn ? 'About DevSchool' : 'DevSchool সম্পর্কে'}
          </Link>
        </div>
      </div>
    </div>
  )
}
