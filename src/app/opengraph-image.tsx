import { ImageResponse } from 'next/og'

export const alt = 'Sportiva: la app que conecta tu deporte'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#0C0C0C',
          backgroundImage: 'radial-gradient(circle at 85% 20%, rgba(26,192,255,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(168,255,95,0.25), transparent 45%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 800 }}>
          <span style={{ color: '#1AC0FF' }}>Sport</span>
          <span style={{ color: '#A8FF5F' }}>iva</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 30, fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
          <span>La app que</span>
          <span style={{ color: '#1AC0FF' }}>conecta tu deporte</span>
        </div>
        <div style={{ marginTop: 30, fontSize: 34, color: '#d1d5db' }}>
          Encuentra partidos, rivales y comunidad cerca de ti.
        </div>
      </div>
    ),
    size,
  )
}
