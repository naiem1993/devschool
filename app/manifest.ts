import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'DevSchool — Learn & Code',
    short_name: 'DevSchool',
    description:
      'Free bilingual programming tutorials, references, quizzes, coding challenges, and browser-based developer tools.',
    start_url: '/bn',
    scope: '/',
    display: 'standalone',
    background_color: '#050806',
    theme_color: '#050806',
    icons: [
      {
        src: '/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
