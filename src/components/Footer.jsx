export default function Footer({ whatsappUrl }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="mt-20 border-t"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14">
        <div
          className="relative overflow-hidden rounded-2xl border p-6 md:p-8"
          style={{ borderColor: 'var(--border)' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%)',
            }}
          />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-2">
              <p
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--muted)' }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                Agenda abierta · Cali, Yumbo, Jamundí y Palmira
              </p>

              <h2 className="text-2xl font-extrabold md:text-3xl">
                ¿Seguimos cerrando ventas en chats perdidos o lo ordenamos?
              </h2>

              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Me cuentas qué te frena hoy y te digo sin rodeo si te sirve una landing,
                un sistema a medida o ajustar pauta.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-5 py-3 text-sm font-bold transition active:scale-95"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                Hablar por WhatsApp
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className="rounded-xl border px-4 py-3 text-sm font-semibold transition active:scale-95"
                style={{ borderColor: 'var(--border)' }}
              >
                Subir ↑
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <a href="#inicio" className="text-lg font-extrabold tracking-tight">
              Eduardo Cuellar{' '}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </a>
            <p className="max-w-sm text-sm" style={{ color: 'var(--muted)' }}>
              Marketing Digital y Negocios Digitales (UNAD) + desarrollo web full-stack.
              Código propio, entrega clara y foco en caja.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Mapa
            </p>
            <ul className="space-y-2 text-sm">
              <li><a href="#proyectos" className="hover:underline">Proyectos</a></li>
              <li><a href="#servicios" className="hover:underline">Servicios</a></li>
              <li><a href="#stack" className="hover:underline">Stack</a></li>
              <li><a href="#contacto" className="hover:underline">Contacto</a></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--muted)' }}
            >
              Directo
            </p>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--muted)' }}>
              <li>
                WhatsApp:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold hover:underline"
                  style={{ color: 'inherit' }}
                >
                  +57 315 616 9567
                </a>
              </li>
              <li>
                GitHub:{' '}
                <a
                  href="https://github.com/EDWARCUELLAR"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold hover:underline"
                  style={{ color: 'inherit' }}
                >
                  github.com/EDWARCUELLAR
                </a>
              </li>
              <li>Valle del Cauca, Colombia · Remoto en todo el país</li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <p>© {year} Eduardo Cuellar. Hecho con React, Vite y Tailwind.</p>
          <p>Sin plantillas infladas · Dominio y código a tu nombre</p>
        </div>
      </div>
    </footer>
  );
}