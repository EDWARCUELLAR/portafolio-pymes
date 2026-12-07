import profileImg from '../assets/eduardo-perfil.webp';
import { ParallaxBox } from './MotionPrimitives';
export default function Hero({ data, whatsappUrl }) {
  return (
    <section id="inicio" className="space-y-8">
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="space-y-6 md:col-span-8">
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--muted)' }}
          >
            {data.eyebrow}
          </p>

          <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
            {data.title}
          </h1>

          <p className="max-w-2xl text-base md:text-lg" style={{ color: 'var(--muted)' }}>
            {data.subtitle}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="rounded-xl px-5 py-3 text-sm font-bold"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              {data.primaryCta}
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border px-5 py-3 text-sm font-semibold"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              {data.secondaryCta}
            </a>
          </div>
        </div>

        <div className="flex justify-center md:col-span-4 md:justify-end">
  <ParallaxBox speed={0.28} className="relative">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 rounded-3xl blur-2xl"
      style={{
        background:
          'radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent), transparent 68%)',
      }}
    />
    <div
      className="relative overflow-hidden rounded-2xl border p-2"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <img
        src={profileImg}
        alt="Eduardo Cuellar, desarrollador web y especialista en negocios digitales"
        className="h-56 w-56 rounded-xl object-cover sm:h-64 sm:w-64"
      />
    </div>
  </ParallaxBox>
</div>
      </div>

      <ul className="grid gap-3 text-sm sm:grid-cols-3">
        {data.highlights.map((item) => (
          <li
            key={item}
            className="rounded-xl border px-4 py-3"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}