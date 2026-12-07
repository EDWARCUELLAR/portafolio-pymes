import { buildWhatsAppUrl } from '../logic/filterProjects';

export default function ProjectModal({ project, whatsappNumber, onClose }) {
  if (!project) return null;

  const quoteUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hola Eduardo, vi el caso de ${project.title} y quiero algo parecido para mi negocio.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        className="w-full max-w-lg space-y-4 rounded-2xl border p-6"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              {project.location} · {project.timeline}
            </p>
            <h3 id="modal-project-title" className="text-xl font-bold">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
            style={{ borderColor: 'var(--border)' }}
          >
            Cerrar
          </button>
        </div>

        {project.image && (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            className="aspect-video w-full rounded-xl object-cover"
          />
        )}

        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          {project.solution}
        </p>

        <div>
          <p className="text-xs font-bold uppercase" style={{ color: 'var(--muted)' }}>
            Entregables clave
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {project.deliverables.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <a
            href={quoteUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl px-4 py-2.5 text-xs font-bold"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            Cotizar algo similar
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border px-4 py-2.5 text-xs font-semibold"
              style={{ borderColor: 'var(--border)' }}
            >
              Ver demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}