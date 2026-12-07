export default function ServicesSection({ services }) {
  return (
    <section id="servicios" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold md:text-3xl">Servicios</h2>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Dominio y entregables claros desde el arranque. Soporte mensual opcional.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.id}
            className="flex flex-col justify-between rounded-2xl border p-5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
                Plazo estimado: {service.timeline}
              </span>
              <h3 className="text-lg font-bold">{service.name}</h3>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                {service.audience}
              </p>
              <ul className="space-y-1.5 pt-2 text-sm">
                {service.includes.map((inc) => (
                  <li key={inc}>• {inc}</li>
                ))}
              </ul>
            </div>

            <p
              className="mt-5 border-t pt-3 text-xs"
              style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
            >
              {service.valueNote}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}