export default function StackStrip({ layers }) {
  return (
    <section id="stack" className="grid gap-3 md:grid-cols-3">
      {layers.map((layer) => (
        <div
          key={layer.label}
          className="rounded-xl border p-4"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <p className="text-xs font-bold uppercase" style={{ color: 'var(--muted)' }}>
            {layer.label}
          </p>
          <p className="mt-1 text-sm font-medium">{layer.items}</p>
        </div>
      ))}
    </section>
  );
}