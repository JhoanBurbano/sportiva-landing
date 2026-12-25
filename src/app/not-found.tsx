import Link from 'next/link'

export const metadata = {
  title: 'Página no encontrada | Sportiva',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main id="contenido" className="flex min-h-screen items-center justify-center bg-dark px-6">
      <div className="max-w-md text-center">
        <p className="font-outfit text-7xl font-extrabold text-blue-electric text-glow">404</p>
        <h1 className="mt-4 text-3xl">Esta cancha no existe</h1>
        <p className="mt-4 text-gray-300">
          La página que buscas no está o cambió de dirección. Vuelve al inicio para conocer Sportiva
          o pedir el acceso anticipado.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Volver al inicio
          </Link>
          <Link href="/#acceso" className="btn-outline">
            Acceso anticipado
          </Link>
        </div>
      </div>
    </main>
  )
}
