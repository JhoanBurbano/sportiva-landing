import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

/** Ícono para la pantalla de inicio de iOS. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0C0C0C',
          backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(26,192,255,0.45), transparent 60%), radial-gradient(circle at 80% 90%, rgba(168,255,95,0.35), transparent 60%)',
          color: '#1AC0FF',
          fontSize: 120,
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        S
      </div>
    ),
    size,
  )
}
