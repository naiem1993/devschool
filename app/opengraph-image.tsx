import { ImageResponse } from 'next/og'

export const alt = 'DevSchool — Free Programming Tutorials, Tools & Coding Challenges'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 80% 10%, rgba(34,197,94,0.28), rgba(5,8,6,0) 48%), linear-gradient(135deg, #050806 0%, #09130c 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top brand mark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #86EFAC 0%, #22C55E 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#050806',
              fontSize: '30px',
              fontWeight: 900,
            }}
          >
            D
          </div>
          <div style={{ display: 'flex', fontSize: '36px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            <span style={{ color: '#4ADE80' }}>Dev</span>
            <span>School</span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '920px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.04em',
              color: '#f8fafc',
            }}
          >
            Learn Programming Free. Practice in Real Time.
          </div>
          <div
            style={{
              fontSize: '26px',
              fontWeight: 500,
              color: '#94a3b8',
              lineHeight: 1.4,
            }}
          >
            Bilingual (Bangla & English) tutorials, references, quizzes, coding challenges & browser developer tools.
          </div>
        </div>

        {/* Bottom feature row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '28px',
            fontSize: '20px',
            fontWeight: 700,
            color: '#4ADE80',
          }}
        >
          <span>Tutorials</span>
          <span style={{ color: '#334155' }}>•</span>
          <span>Live Playground</span>
          <span style={{ color: '#334155' }}>•</span>
          <span>Challenges</span>
          <span style={{ color: '#334155' }}>•</span>
          <span>8 Free Tools</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
