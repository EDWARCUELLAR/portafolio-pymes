export default function ContactSection({ lead, onChangeLead, onSubmit }) {
  return (
    <section id="contacto" className="grid gap-6 md:grid-cols-2">
      <div
        className="space-y-3 rounded-2xl border p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h2 className="text-2xl font-bold">Código + criterio comercial</h2>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Soy profesional en Marketing Digital y Negocios Digitales (UNAD) y trabajo de
          forma independiente construyendo webs y sistemas para pymes en Cali, Yumbo,
          Jamundí y Palmira.
        </p>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Mezclar negocio y desarrollo evita el clásico teléfono roto entre quien diseña,
          quien programa y quien intenta vender.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      >
        <h2 className="text-2xl font-bold">Cuéntame qué quieres ordenar</h2>

        <input
          type="text"
          placeholder="Tu nombre o negocio"
          value={lead.name}
          onChange={(e) => onChangeLead({ ...lead, name: e.target.value })}
          className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        />

        <select
          value={lead.goal}
          onChange={(e) => onChangeLead({ ...lead, goal: e.target.value })}
          className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          <option>Vender por internet</option>
          <option>Ordenar pedidos o inventario</option>
          <option>Portal, turnos o reservas</option>
        </select>

        <textarea
          rows="3"
          placeholder="¿Cómo lo llevan hoy? (ej. WhatsApp, cuaderno, Excel)"
          value={lead.details}
          onChange={(e) => onChangeLead({ ...lead, details: e.target.value })}
          className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        />

        <button
          type="submit"
          className="w-full rounded-xl px-4 py-3 text-sm font-bold"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
        >
          Enviar resumen por WhatsApp
        </button>
      </form>
    </section>
  );
}