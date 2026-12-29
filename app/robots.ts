import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-url'

/**
 * Crawler rules — allow public pages; exclude admin, API, personal progress, and search.
 * All active tool sub-pages are localized and include canonical/hreflang metadata.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/bn/progress',
          '/en/progress',
          '/bn/search',
          '/en/search',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
