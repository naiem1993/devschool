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
  const title = isEn ? 'Privacy Policy — DevSchool' : 'প্রাইভেসি পলিসি — DevSchool'
  const description = isEn
    ? 'Learn how DevSchool handles your data, browser storage, anonymous progress tracking, reviews, donations, and third-party services.'
    : 'DevSchool কীভাবে আপনার ডেটা, ব্রাউজার স্টোরেজ, অগ্রগতি ট্র্যাকিং, রিভিউ, ডোনেশন ও থার্ড-পার্টি সার্ভিস ব্যবহার করে তা জানুন।'

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: {
        bn: '/bn/privacy',
        en: '/en/privacy',
        'x-default': '/bn/privacy',
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `/${locale}/privacy`,
      siteName: 'DevSchool',
      locale: isEn ? 'en_US' : 'bn_BD',
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function PrivacyPage({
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
          heading: '1. No Account Required',
          body: 'You can read tutorials, use developer tools, run code in the playground, and practice quizzes or challenges on DevSchool without creating an account or sharing your email address.',
        },
        {
          heading: '2. Browser Storage & Anonymous Progress',
          body: 'To remember your dark/light theme, quiz scores, and challenge attempts, DevSchool stores a random anonymous device identifier (deviceId) in your browser localStorage. Clearing browser data resets this identifier and progress history.',
        },
        {
          heading: '3. Developer Tools Privacy',
          body: 'All Developer Tools (JSON Formatter, Base64, Image to Base64, Image to PDF, Color Picker, Lorem Ipsum, UUID Generator, and URL Encode/Decode) run 100% locally in your browser. Files, images, and text you paste are never uploaded to our servers.',
        },
        {
          heading: '4. Code Execution & External Services',
          body: 'HTML, CSS, JavaScript, and TypeScript snippets execute inside a sandboxed preview frame in your browser. Compiled or server languages (such as Python, C++, Java, Go, or Rust) are sent to our remote code runner (Judge0) only to compile and return output. Do not submit secrets, passwords, or private data.',
        },
        {
          heading: '5. Reviews, Donations & Sponsors',
          body: 'When you submit a public review, we store the name, role, rating, and message you enter after admin moderation. Optional support/donation submissions are voluntary and verified manually by our team. Affiliate links and sponsor banners may direct you to external websites with their own privacy policies.',
        },
        {
          heading: '6. Changes to This Policy',
          body: 'We may update this Privacy Policy as DevSchool evolves. Material updates will be reflected on this page with an updated revision date.',
        },
      ]
    : [
        {
          heading: '১. কোনো অ্যাকাউন্টের প্রয়োজন নেই',
          body: 'DevSchool-এ টিউটোরিয়াল পড়া, ডেভেলপার টুল ব্যবহার করা, কোড প্লেগ্রাউন্ড চালানো বা কুইজ ও চ্যালেঞ্জ অনুশীলন করার জন্য কোনো অ্যাকাউন্ট খোলা বা ইমেইল দেওয়ার প্রয়োজন নেই।',
        },
        {
          heading: '২. ব্রাউজার স্টোরেজ ও অগ্রগতি সংরক্ষণ',
          body: 'আপনার dark/light থিম, কুইজ স্কোর ও চ্যালেঞ্জের অগ্রগতি মনে রাখার জন্য DevSchool আপনার ব্রাউজারের localStorage-এ একটি র‍্যান্ডম অ্যানোনিমাস আইডি (deviceId) সংরক্ষণ করে। ব্রাউজার ডেটা ক্লিয়ার করলে এই আইডি ও অগ্রগতি রিসেট হয়ে যায়।',
        },
        {
          heading: '৩. ডেভেলপার টুলসের গোপনীয়তা',
          body: 'সবগুলো ডেভেলপার টুল (JSON Formatter, Base64, Image to Base64, Image to PDF, Color Picker, Lorem Ipsum, UUID Generator এবং URL Encode/Decode) সম্পূর্ণ আপনার ব্রাউজারেই চলে। আপনার কোনো ফাইল, ছবি বা টেক্সট কখনোই আমাদের সার্ভারে আপলোড করা হয় না।',
        },
        {
          heading: '৪. কোড রানার ও থার্ড-পার্টি সার্ভিস',
          body: 'HTML, CSS, JavaScript ও TypeScript কোড আপনার ব্রাউজারের নিরাপদ sandbox iframe-এর ভেতর চলে। Python, C++, Java, Go, Rust ইত্যাদি ভাষার কোড কেবল আউটপুট পাওয়ার জন্য রিমোট রানারে (Judge0) পাঠানো হয়। কখনোই পাসওয়ার্ড বা গোপন API key কোডে লিখবেন না।',
        },
        {
          heading: '৫. রিভিউ, ডোনেশন ও স্পনসর',
          body: 'রিভিউ সাবমিট করলে আপনার দেওয়া নাম, পেশা, রেটিং ও মতামত অ্যাডমিন অ্যাপ্রুভালের পর প্রদর্শিত হতে পারে। স্বেচ্ছামূলক ডোনেশন ম্যানুয়ালি যাচাই করা হয়। অ্যাফিলিয়েট বা স্পনসর লিংকে ক্লিক করলে বাইরের ওয়েবসাইটের নিজস্ব প্রাইভেসি পলিসি প্রযোজ্য হবে।',
        },
        {
          heading: '৬. নীতিমালা পরিবর্তন',
          body: 'নতুন ফিচার যুক্ত হলে বা প্রয়োজন অনুযায়ী এই প্রাইভেসি পলিসি আপডেট হতে পারে। যেকোনো পরিবর্তন এই পেজে নতুন তারিখসহ প্রকাশ করা হবে।',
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
                {isEn ? 'Privacy Policy' : 'প্রাইভেসি পলিসি'}
              </li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isEn ? 'Privacy Policy' : 'প্রাইভেসি পলিসি'}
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
          <Link href={`/${locale}/terms`} className="text-[#15803d] dark:text-[#4ADE80] hover:underline font-medium">
            {isEn ? 'Read Terms of Use →' : 'ব্যবহারের শর্তাবলী পড়ুন →'}
          </Link>
          <Link href={`/${locale}/about`} className="hover:text-[#22C55E] transition">
            {isEn ? 'About DevSchool' : 'DevSchool সম্পর্কে'}
          </Link>
        </div>
      </div>
    </div>
  )
}
