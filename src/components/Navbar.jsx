export default function Navbar({ theme, onToggleTheme, whatsappUrl }) {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#inicio" className="font-bold tracking-tight">
          Eduardo Cuellar <span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <nav
          className="hidden items-center gap-6 text-sm md:flex"
          style={{ color: 'var(--muted)' }}
        >
          <a href="#proyectos" className="hover:underline">Proyectos</a>
          <a href="#servicios" className="hover:underline">Servicios</a>
          <a href="#stack" className="hover:underline">Stack</a>
          <a href="#contacto" className="hover:underline">Contacto</a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            {theme === 'dark' ? 'Claro' : 'Oscuro'}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-3.5 py-1.5 text-xs font-bold"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}