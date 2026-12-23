import { TabBar } from './Phone'

/*
 * Pantallas de prototipo de la app. Los datos son ilustrativos (nombres de canchas,
 * horarios y equipos de ejemplo), no usuarios ni cifras reales.
 */

const sportIcon: Record<string, string> = {
  'Fútbol 5': '⚽',
  Tenis: '🎾',
  Básquet: '🏀',
  Pádel: '🏓',
}

export function ExploreScreen() {
  const matches = [
    { sport: 'Fútbol 5', when: 'Hoy · 7:00 p. m.', place: 'Cancha La 70', level: 'Intermedio', spots: 'Faltan 2', hot: true },
    { sport: 'Tenis', when: 'Mañana · 6:30 a. m.', place: 'Club Los Pinos', level: 'Singles', spots: 'Falta 1', hot: false },
    { sport: 'Básquet', when: 'Sáb · 4:00 p. m.', place: 'Parque Central', level: '3 vs 3', spots: 'Faltan 3', hot: false },
  ]

  return (
    <>
      <div className="px-5 pt-3">
        <p className="text-[11px] text-white/60">Hola, Laura</p>
        <p className="font-outfit text-lg font-bold leading-tight text-white">¿Qué jugamos hoy?</p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-[11px] text-white/50">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15z" />
          </svg>
          Buscar deporte, cancha o equipo
        </div>
        <div className="mt-3 flex gap-1.5 overflow-hidden">
          {Object.keys(sportIcon).map((s, i) => (
            <span
              key={s}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                i === 0 ? 'bg-blue-electric text-dark' : 'bg-white/[0.06] text-white/70'
              }`}
            >
              {sportIcon[s]} {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between px-5">
        <p className="text-[12px] font-semibold text-white">Partidos cerca de ti</p>
        <p className="text-[10px] text-blue-electric">Ver mapa</p>
      </div>

      <div className="mt-2 space-y-2 px-4">
        {matches.map((m) => (
          <div
            key={m.sport}
            className={`rounded-2xl border p-3 ${
              m.hot ? 'border-green-lime/40 bg-green-lime/[0.07]' : 'border-white/10 bg-white/[0.04]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.08] text-sm">
                  {sportIcon[m.sport]}
                </span>
                <div>
                  <p className="text-[12px] font-semibold text-white">{m.sport}</p>
                  <p className="text-[10px] text-white/60">{m.when}</p>
                </div>
              </div>
              <span
                className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-bold ${
                  m.hot ? 'bg-green-lime text-dark' : 'bg-blue-electric/15 text-blue-electric'
                }`}
              >
                {m.spots}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-white/55">
              <span>📍 {m.place}</span>
              <span>{m.level}</span>
            </div>
          </div>
        ))}
      </div>

      <TabBar active="explorar" />
    </>
  )
}

export function MatchScreen() {
  const players = ['LM', 'JC', 'AR', 'SP', 'DV', 'MT', 'CG', 'NB']
  return (
    <>
      <div className="relative mx-4 mt-2 h-32 overflow-hidden rounded-2xl bg-[#0f1a14]">
        {/* Cancha estilizada */}
        <div className="absolute inset-3 rounded-lg border border-green-lime/40" />
        <div className="absolute inset-y-3 left-1/2 w-px bg-green-lime/40" />
        <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-lime/40" />
        <span className="absolute left-3 top-3 rounded-md bg-dark/80 px-2 py-0.5 text-[9px] font-semibold text-green-lime">
          Cancha La 70 · 1,2 km
        </span>
      </div>
      <div className="px-5 pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-electric">Fútbol 5 · Intermedio</p>
        <p className="font-outfit text-lg font-bold text-white">Jueves · 7:00 p. m.</p>
        <p className="text-[11px] text-white/60">Organiza: Laura M. · Cancha reservada</p>
      </div>
      <div className="mx-5 mt-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-white">Jugadores</p>
          <p className="text-[11px] font-bold text-green-lime">8 / 10</p>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-white/10">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-electric to-green-lime" />
        </div>
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {players.map((p) => (
            <span key={p} className="flex h-8 items-center justify-center rounded-full bg-blue-electric/20 text-[9px] font-bold text-blue-electric">
              {p}
            </span>
          ))}
          {[0, 1].map((i) => (
            <span key={i} className="flex h-8 items-center justify-center rounded-full border border-dashed border-white/25 text-[12px] text-white/40">
              +
            </span>
          ))}
        </div>
      </div>
      <div className="mx-5 mt-3 grid grid-cols-2 gap-2 text-[10px]">
        <span className="rounded-xl bg-white/[0.05] px-3 py-2 text-white/70">💬 Chat del partido</span>
        <span className="rounded-xl bg-white/[0.05] px-3 py-2 text-white/70">🗓️ Recordatorio</span>
      </div>
      <div className="mx-5 mt-auto mb-6 rounded-xl bg-green-lime py-2.5 text-center text-[12px] font-bold text-dark">
        Unirme al partido
      </div>
    </>
  )
}

export function ProfileScreen() {
  return (
    <>
      <div className="flex flex-col items-center px-5 pt-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-electric to-green-lime font-outfit text-xl font-bold text-dark">
          LM
        </span>
        <p className="mt-2 font-outfit text-base font-bold text-white">Laura M.</p>
        <p className="text-[10px] text-white/60">Medellín · Disponible tardes y fines de semana</p>
      </div>
      <div className="mt-4 px-5">
        <p className="mb-2 text-[11px] font-semibold text-white">Mis deportes</p>
        {[
          { s: '⚽ Fútbol 5', n: 'Intermedio', w: 'w-3/5' },
          { s: '🎾 Tenis', n: 'Principiante', w: 'w-1/3' },
        ].map((d) => (
          <div key={d.s} className="mb-2 rounded-xl bg-white/[0.05] p-3">
            <div className="flex justify-between text-[11px]">
              <span className="text-white">{d.s}</span>
              <span className="text-blue-electric">{d.n}</span>
            </div>
            <div className="mt-2 h-1 rounded-full bg-white/10">
              <div className={`h-full rounded-full bg-blue-electric ${d.w}`} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 px-5">
        <p className="mb-2 text-[11px] font-semibold text-white">Disponibilidad</p>
        <div className="grid grid-cols-7 gap-1 text-center text-[9px]">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
            <span
              key={i}
              className={`rounded-md py-1.5 font-semibold ${
                [1, 3, 5, 6].includes(i) ? 'bg-green-lime/90 text-dark' : 'bg-white/[0.06] text-white/50'
              }`}
            >
              {d}
            </span>
          ))}
        </div>
      </div>
      <TabBar active="perfil" />
    </>
  )
}

export function CreateScreen() {
  const fields = [
    { k: 'Deporte', v: '⚽ Fútbol 5' },
    { k: 'Fecha y hora', v: 'Jue · 7:00 p. m.' },
    { k: 'Lugar', v: 'Cancha La 70' },
    { k: 'Nivel', v: 'Intermedio' },
  ]
  return (
    <>
      <div className="px-5 pt-3">
        <p className="font-outfit text-lg font-bold text-white">Crear partido</p>
        <p className="text-[10px] text-white/60">Publícalo y deja que la comunidad complete el equipo</p>
      </div>
      <div className="mt-3 space-y-2 px-5">
        {fields.map((f) => (
          <div key={f.k} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            <p className="text-[9px] uppercase tracking-wider text-white/45">{f.k}</p>
            <p className="text-[12px] font-semibold text-white">{f.v}</p>
          </div>
        ))}
        <div className="rounded-xl border border-blue-electric/50 bg-blue-electric/[0.07] px-3 py-2">
          <p className="text-[9px] uppercase tracking-wider text-blue-electric">Cupos</p>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-white">10 jugadores</span>
            <span className="flex gap-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-[11px] text-white">−</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-electric text-[11px] text-dark">+</span>
            </span>
          </div>
        </div>
        <label className="flex items-center gap-2 pt-1 text-[10px] text-white/70">
          <span className="flex h-4 w-7 items-center rounded-full bg-green-lime p-0.5">
            <span className="ml-auto h-3 w-3 rounded-full bg-dark" />
          </span>
          Visible para jugadores cercanos
        </label>
      </div>
      <div className="mx-5 mt-auto mb-3 rounded-xl bg-blue-electric py-2.5 text-center text-[12px] font-bold text-dark">
        Publicar partido
      </div>
      <TabBar active="crear" />
    </>
  )
}

export function ResultScreen() {
  return (
    <>
      <div className="px-5 pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-green-lime">Partido terminado</p>
        <p className="font-outfit text-lg font-bold text-white">Registra el resultado</p>
      </div>
      <div className="mx-5 mt-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center justify-between">
          <div className="text-center">
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-electric/20 text-[11px] font-bold text-blue-electric">AZ</span>
            <p className="mt-1 text-[10px] text-white/70">Azules</p>
          </div>
          <p className="font-outfit text-3xl font-extrabold text-white">
            4 <span className="text-white/30">–</span> 3
          </p>
          <div className="text-center">
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-lime/20 text-[11px] font-bold text-green-lime">VE</span>
            <p className="mt-1 text-[10px] text-white/70">Verdes</p>
          </div>
        </div>
      </div>
      <div className="mx-5 mt-3 space-y-2">
        <p className="text-[11px] font-semibold text-white">Tu partido</p>
        {[
          { k: 'Goles', v: '2' },
          { k: 'Asistencias', v: '1' },
          { k: 'Jugador destacado', v: '⭐ Votación abierta' },
        ].map((r) => (
          <div key={r.k} className="flex justify-between rounded-xl bg-white/[0.05] px-3 py-2 text-[11px]">
            <span className="text-white/60">{r.k}</span>
            <span className="font-semibold text-white">{r.v}</span>
          </div>
        ))}
      </div>
      <div className="mx-5 mt-auto mb-3 rounded-xl bg-green-lime py-2.5 text-center text-[12px] font-bold text-dark">
        Guardar en mi historial
      </div>
      <TabBar active="perfil" />
    </>
  )
}
