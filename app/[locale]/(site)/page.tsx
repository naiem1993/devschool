import { Metadata } from 'next';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import LoadMoreTutorials from '@/components/LoadMoreTutorials';
import HeroSection from '@/components/HeroSection';
import HomeExtras from '@/components/HomeExtras';
import HomeErrorPanel from '@/components/HomeErrorPanel';
import { getHeroSettings, getReviewsSettings, getFaqSettings } from '@/lib/site-settings';
import { isLocale, DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config';
import { getDictionarySync } from '@/lib/i18n/dictionaries';
import { pickText } from '@/lib/i18n/localize';
import { localeHref } from '@/lib/i18n/link';
import type { ReviewItem } from '@/components/HomeExtras';
import type { Tutorial as TutorialCard } from '@/components/LoadMoreTutorials';
import { getDbErrorSummary, isDbConnectionError, isDbSchemaError } from '@/lib/api-error';

// ISR: ৫ মিনিট cache। Home-এ কোনো user-specific data নেই (শুধু public published tutorials),
// তাই static-safe। প্রতিটা request-এ DB hit হবে না → multi-x fast।
export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const dict = getDictionarySync(locale)

  let tutorialCount = 0
  try {
    tutorialCount = await prisma.tutorial.count({
      where:
        locale === 'en'
          ? { isPublished: true, titleEn: { not: null } }
          : { isPublished: true },
    });
  } catch {
    tutorialCount = 0
  }

  const title = dict.home.metaTitleTpl.replace('{count}', String(tutorialCount))
  const description = dict.home.metaDescTpl.replace('{count}', String(tutorialCount))
  const ogDesc = dict.home.metaOgDesc.replace('{count}', String(tutorialCount))

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { bn: '/bn', en: '/en', 'x-default': '/bn' },
    },
    openGraph: {
      title: dict.home.metaTitleStatic,
      description: ogDesc,
      url: '/',
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const dict = getDictionarySync(locale)

  let popularTutorials: TutorialCard[] = [];
  let latestTutorials: TutorialCard[] = [];
  let allTutorialsForSearch: unknown[] = [];
  let reviews: ReviewItem[] = [];
  let allCategoryNames: string[] = [];
  let reviewsCount = 0;
  let reviewsAvg = 0;
  let languageCount = 0;
  let tutorialCount = 0;
  let quizCount = 0;
  let challengeCount = 0;
  let dbError = false;
  let errorMessage = '';

  try {
    const popularRaw = await prisma.tutorial.findMany({
      where:
        locale === 'en'
          ? { isPublished: true, titleEn: { not: null } }
          : { isPublished: true },
      select: {
        id: true,
        titleBn: true,
        titleEn: true,
        slug: true,
        difficulty: true,
        viewCount: true,
        duration: true,
        rating: true,
      },
      orderBy: { viewCount: 'desc' },
      take: 6,
    });

    popularTutorials = popularRaw.map((t) => ({
      id: t.id,
      title: pickText(locale, t.titleBn, t.titleEn) ?? '',
      slug: t.slug,
      difficulty: t.difficulty,
      views: t.viewCount,
      duration: t.duration,
      rating: t.rating,
    }));

    const latestRaw = await prisma.tutorial.findMany({
      where:
        locale === 'en'
          ? { isPublished: true, titleEn: { not: null } }
          : { isPublished: true },
      select: {
        id: true,
        titleBn: true,
        titleEn: true,
        slug: true,
        difficulty: true,
        viewCount: true,
        duration: true,
        rating: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });

    latestTutorials = latestRaw.map((t) => ({
      id: t.id,
      title: pickText(locale, t.titleBn, t.titleEn) ?? '',
      slug: t.slug,
      difficulty: t.difficulty,
      views: t.viewCount,
      duration: t.duration,
      rating: t.rating,
    }));

    const allTutorialsRaw = await prisma.tutorial.findMany({
      where:
        locale === 'en'
          ? { isPublished: true, titleEn: { not: null } }
          : { isPublished: true },
      select: {
        id: true,
        titleBn: true,
        titleEn: true,
        slug: true,
        difficulty: true,
        viewCount: true,
        chapters: { select: { id: true, slug: true, titleBn: true, titleEn: true } },
      },
      take: 50,
    });

    allTutorialsForSearch = allTutorialsRaw.map((t) => ({
      id: t.id,
      title: pickText(locale, t.titleBn, t.titleEn) ?? '',
      slug: t.slug,
      difficulty: t.difficulty,
      viewCount: t.viewCount,
      chapters: t.chapters.map((c) => ({
        id: c.id,
        slug: c.slug,
        title: pickText(locale, c.titleBn, c.titleEn) ?? '',
      })),
    }));

    [tutorialCount, quizCount, challengeCount] = await Promise.all([
      prisma.tutorial.count({ where: { isPublished: true } }),
      prisma.quizQuestion.count(),
      prisma.codeChallenge.count(),
    ]);
    languageCount = tutorialCount;

    reviews = await prisma.review.findMany({
      where: { status: 'approved' },
      orderBy: { createdAt: 'desc' },
      take: 30,
      select: { id: true, name: true, role: true, stars: true, text: true },
    });

    const reviewAgg = await prisma.review.aggregate({
      where: { status: 'approved' },
      _count: { _all: true },
      _avg: { stars: true },
    });
    reviewsCount = reviewAgg._count._all;
    reviewsAvg = reviewAgg._avg.stars ?? 0;

    // Marquee-র tech list: সব tutorial-এর নাম
    const allTuts = await prisma.tutorial.findMany({
      where:
        locale === 'en'
          ? { isPublished: true, titleEn: { not: null } }
          : { isPublished: true },
      select: { titleBn: true, titleEn: true },
      orderBy: { viewCount: 'desc' },
      take: 12,
    });
    allCategoryNames = allTuts
      .map((t) => pickText(locale, t.titleBn, t.titleEn))
      .filter((v): v is string => v !== null);
  } catch (error: unknown) {
    console.warn('[home page] DB error:', getDbErrorSummary(error));
    dbError = true;

    if (isDbConnectionError(error)) {
      errorMessage = dict.home.errNoConn;
    } else if (isDbSchemaError(error)) {
      errorMessage = dict.home.errNoTable;
    } else {
      errorMessage = dict.home.errUnknown;
    }
  }

  if (dbError) {
    return <HomeErrorPanel message={errorMessage} />;
  }

  const hero = (await getHeroSettings(locale))!
  const reviewsSettings = await getReviewsSettings()
  const faqSettings = await getFaqSettings(locale)

  const tracks = [
    {
      index: '01',
      title: dict.home.frontendTitle,
      desc: dict.home.frontendDesc,
      href: localeHref(locale, '/tutorials'),
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      ),
    },
    {
      index: '02',
      title: dict.home.backendTitle,
      desc: dict.home.backendDesc,
      href: localeHref(locale, '/tutorials'),
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="6" rx="1.5" />
          <rect x="2" y="15" width="20" height="6" rx="1.5" />
          <path d="M6 6h.01M6 18h.01M12 9v6" />
        </svg>
      ),
    },
    {
      index: '03',
      title: dict.home.fullstackTitle,
      desc: dict.home.fullstackDesc,
      href: localeHref(locale, '/tutorials'),
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 2 9 4.5-9 4.5-9-4.5Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 17.5 9 4.5 9-4.5" />
        </svg>
      ),
    },
  ]

  const quickTools = locale === 'bn'
    ? [
        { title: 'কোড প্লেগ্রাউন্ড', desc: 'ব্রাউজারেই HTML, CSS, JavaScript লিখে লাইভ আউটপুট দেখুন।', href: '/playground' },
        { title: 'কোড চ্যালেঞ্জ', desc: 'হাতে-কলমে সমস্যা সমাধান করে নিজের লজিক ও স্কিল যাচাই করুন।', href: '/challenges' },
        { title: 'রেফারেন্স ডকস', desc: 'প্রয়োজনীয় সিনট্যাক্স, ট্যাগ এবং কমান্ডের দ্রুত চিটশিট।', href: '/references' },
        { title: 'ডেভেলপার টুলস', desc: 'JSON ফরম্যাটার, Regex টেস্টার, Base64 সহ দরকারি ইউটিলিটি।', href: '/tools' },
      ]
    : [
        { title: 'Code Playground', desc: 'Write and preview HTML, CSS, and JavaScript live right in the browser.', href: '/playground' },
        { title: 'Code Challenges', desc: 'Sharpen your problem solving with hands-on coding exercises and checks.', href: '/challenges' },
        { title: 'Reference Docs', desc: 'Quick lookup sheets for everyday syntax, methods, tags, and commands.', href: '/references' },
        { title: 'Developer Tools', desc: 'JSON formatter, regex tester, encoder, and daily browser utilities.', href: '/tools' },
      ]

  const hasTutorials = popularTutorials.length > 0 || latestTutorials.length > 0

  return (
    <div className="min-h-screen bg-[#f2fbf4] dark:bg-[#050806] text-slate-900 dark:text-slate-100">
      {/* === হিরো সেকশন === */}
      <HeroSection
        hero={hero}
        tutorials={allTutorialsForSearch}
        stats={{ languageCount, tutorialCount, quizCount, challengeCount }}
      />

      {/* === লার্নিং ট্র্যাক / রোডম্যাপ সেকশন === */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#15803D] dark:text-[#4ADE80]">
            {locale === 'bn' ? 'পাথওয়ে' : 'Learning Paths'}
          </p>
          <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
            {dict.home.trackTitle}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-[15px]">
            {dict.home.trackSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tracks.map((track) => (
            <Link
              key={track.index}
              href={track.href}
              className="ds-card ds-card-hover p-6 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[#15803D] dark:text-[#4ADE80] grid place-items-center">
                    {track.icon}
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    {track.index}
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  {track.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mt-2">
                  {track.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#4ADE80] mt-6 group-hover:translate-x-0.5 transition-transform">
                {dict.home.startTrack} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* === জনপ্রিয় / নতুন টিউটোরিয়াল অথবা Quick Workspace === */}
      {hasTutorials ? (
        <>
          {popularTutorials.length > 0 && (
            <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-white/[0.06]">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                  {dict.home.popularTitle}
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mt-1.5 text-[15px]">
                  {dict.home.popularSubtitle}
                </p>
              </div>
              <LoadMoreTutorials initialTutorials={popularTutorials} />
            </section>
          )}

          {latestTutorials.length > 0 && (
            <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-white/[0.06]">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                  {dict.home.latestTitle}
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mt-1.5 text-[15px]">
                  {dict.home.latestSubtitle}
                </p>
              </div>
              <LoadMoreTutorials initialTutorials={latestTutorials} />
            </section>
          )}
        </>
      ) : (
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-white/[0.06]">
          <div className="max-w-2xl mb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#15803D] dark:text-[#4ADE80]">
              {locale === 'bn' ? 'হাতে-কলমে প্র্যাকটিস' : 'Interactive Workspace'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
              {locale === 'bn' ? 'এখনই কোডিং শুরু করুন' : 'Start building right away'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickTools.map((tool) => (
              <Link
                key={tool.href}
                href={localeHref(locale, tool.href)}
                className="ds-card ds-card-hover p-5 group flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-[16px] font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-[#15803D] dark:group-hover:text-[#4ADE80] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mt-1.5">
                    {tool.desc}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
                  {locale === 'bn' ? 'খুলুন' : 'Open'} →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* === marquee / bento / timeline / reviews / FAQ / CTA === */}
      <HomeExtras
        dict={dict}
        locale={locale}
        reviews={reviews}
        reviewsCount={reviewsCount}
        reviewsAvg={reviewsAvg}
        reviewsEnabled={reviewsSettings.enabled}
        faqItems={faqSettings.items}
        techItems={allCategoryNames}
      />
    </div>
  );
}
