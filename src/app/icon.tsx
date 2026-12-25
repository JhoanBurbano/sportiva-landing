import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

/** Ícono de la pestaña: la «S» de Sportiva sobre el degradado de la marca. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          backgroundImage: 'linear-gradient(135deg, #1AC0FF, #A8FF5F)',
          color: '#0C0C0C',
          fontSize: 24,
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
