import type { ReactNode } from 'react'

type PhoneProps = {
  children: ReactNode
  /** Descripción para lectores de pantalla. */
  label: string
  className?: string
  tilt?: 'left' | 'right' | 'none'
}

/**
 * Marco de teléfono dibujado con CSS. Las pantallas son componentes de React,
 * no imágenes: se ven nítidas en cualquier densidad y no dependen de /_next/image.
 */
export default function Phone({ children, label, className = '', tilt = 'none' }: PhoneProps) {
  const halo =
    tilt === 'left' ? '-rotate-6' : tilt === 'right' ? 'rotate-3' : 'rotate-0'

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative h-[580px] w-[280px] flex-shrink-0 ${className}`}
    >
      <div
        aria-hidden="true"
        className={`absolute -inset-8 bg-[radial-gradient(closest-side,rgba(26,192,255,0.28),rgba(168,255,95,0.14)_65%,transparent)] ${halo}`}
      />
      <div className="relative h-full w-full rounded-[44px] bg-[#1b1b1f] p-[10px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/15">
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#0b0d10]">
          {/* Isla del teléfono */}
          <div aria-hidden="true" className="absolute left-1/2 top-2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div aria-hidden="true" className="flex h-full flex-col">
            <StatusBar />
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[2px]">
          <span className="h-1.5 w-[3px] rounded-sm bg-white" />
          <span className="h-2 w-[3px] rounded-sm bg-white" />
          <span className="h-2.5 w-[3px] rounded-sm bg-white" />
          <span className="h-3 w-[3px] rounded-sm bg-white/40" />
        </span>
        <span className="ml-1 h-3 w-6 rounded-[4px] border border-white/60 p-[2px]">
          <span className="block h-full w-3/4 rounded-[2px] bg-green-lime" />
        </span>
      </span>
    </div>
  )
}

export function TabBar({ active }: { active: 'explorar' | 'crear' | 'perfil' }) {
  const items = [
    { id: 'explorar', label: 'Explorar', d: 'M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15z' },
    { id: 'crear', label: 'Crear', d: 'M12 5v14M5 12h14' },
    { id: 'perfil', label: 'Perfil', d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  ] as const

  return (
    <div className="mt-auto flex items-center justify-around border-t border-white/10 bg-[#0e1116] px-4 pt-2 pb-5">
      {items.map((it) => (
        <span
          key={it.id}
          className={`flex flex-col items-center gap-0.5 text-[10px] ${
            active === it.id ? 'text-blue-electric' : 'text-white/50'
          }`}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d={it.d} />
          </svg>
          {it.label}
        </span>
      ))}
    </div>
  )
}
