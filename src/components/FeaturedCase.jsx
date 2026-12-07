export default function FeaturedCase({ project }) {
  if (!project) return null;

  const steps = [
    ['1. Solicitud', 'El cliente cotiza el recorrido sin esperar respuesta manual.'],
    ['2. Validación', 'El servidor ordena datos, distancia y tipo de servicio.'],
    ['3. Control', 'Todo queda en MySQL para seguimiento, no perdido en WhatsApp.'],
  ];

  return (
    <section
      className="space-y-4 rounded-2xl border p-6"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)' }}
    >
      <p
        className="text-xs font-bold uppercase tracking-wider"
        style={{ color: 'var(--muted)' }}
      >
        Cómo pasa a operación · {project.title}
      </p>
      <h2 className="text-2xl font-bold">Del chat suelto al pedido registrado</h2>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map(([step, copy]) => (
          <div
            key={step}
            className="rounded-xl border p-4"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <h3 className="font-bold">{step}</h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
              {copy}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}