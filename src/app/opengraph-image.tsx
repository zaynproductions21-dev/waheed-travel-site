import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Waheed Travel — Travel Insurance UK'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: 'linear-gradient(135deg, #312e81, #4338ca)', fontFamily: 'Inter, system-ui, sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80, height: 80, borderRadius: 20, background: 'rgba(255,255,255,0.15)', fontSize: 36, fontWeight: 800, color: '#fff' }}>WT</div>
          <div style={{ fontSize: 52, fontWeight: 800, color: '#ffffff', letterSpacing: -2 }}>Waheed Travel</div>
          <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.8)', maxWidth: 600, textAlign: 'center', lineHeight: 1.4 }}>Travel Insurance That Actually Makes Sense</div>
          <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, color: '#a5b4fc' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: '#a5b4fc' }} />
              {/* TODO(client): confirm FCA FRN */}
              FCA FRN [TBC]
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, color: '#6ee7b7' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: '#6ee7b7' }} />
              48hr Claims
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 16, color: '#fcd34d' }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: '#fcd34d' }} />
              Hajj &amp; Umrah Cover
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
