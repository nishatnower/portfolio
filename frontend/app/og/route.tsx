import { ImageResponse } from 'next/og';

export const runtime = 'edge';

function clip(value: string | null, max: number): string {
  const text = (value ?? '').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function GET(request: Request): Response {
  const { searchParams } = new URL(request.url);
  const title = clip(searchParams.get('title'), 92) || 'Portfolio';
  const subtitle = clip(searchParams.get('subtitle'), 170);
  const name = clip(searchParams.get('name'), 60) || 'Portfolio';
  const role = clip(searchParams.get('role'), 70) || 'Software Engineer';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          backgroundColor: '#020617',
          backgroundImage: 'linear-gradient(135deg, #020617 0%, #1e1b4b 55%, #083344 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              fontSize: '26px',
              fontWeight: 700,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                backgroundImage: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                color: '#ffffff',
                fontSize: '28px',
              }}
            >
              {name.slice(0, 1).toUpperCase()}
            </div>
            <span>{name}</span>
          </div>
          <div
            style={{
              display: 'flex',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              backgroundColor: 'rgba(255,255,255,0.08)',
              padding: '12px 24px',
              fontSize: '22px',
              color: '#c4b5fd',
            }}
          >
            {role}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: 'flex',
                fontSize: '28px',
                lineHeight: 1.4,
                color: '#cbd5e1',
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#94a3b8',
          }}
        >
          <span>Portfolio</span>
          <span style={{ color: '#67e8f9' }}>Let&apos;s build something great</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable',
      },
    },
  );
}
