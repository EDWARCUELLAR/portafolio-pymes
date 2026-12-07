export default function ProjectCard({ project, onSelect }) {
  const handleMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -5;
    const ry = ((x / rect.width) - 0.5) * 5;

    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="tilt-card group flex flex-col justify-between rounded-2xl border p-5"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <div className="space-y-3">
        {project.image && (
          <div className="overflow-hidden rounded-xl">
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          </div>
        )}

        <div
          className="flex items-center justify-between gap-2 text-xs"
          style={{ color: 'var(--muted)' }}
        >
          <span>{project.clientType}</span>
          <span>{project.timeline}</span>
        </div>

        <h3 className="text-xl font-bold">{project.title}</h3>

        <p className="text-sm">
          <strong>Reto:</strong>{' '}
          <span style={{ color: 'var(--muted)' }}>{project.problem}</span>
        </p>

        <p className="text-sm">
          <strong>Solución:</strong>{' '}
          <span style={{ color: 'var(--muted)' }}>{project.solution}</span>
        </p>
      </div>

      <div
        className="mt-5 space-y-4 border-t pt-4"
        style={{ borderColor: 'var(--border)' }}
      >
        <p className="text-xs" style={{ color: 'var(--muted)' }}>
          {project.stack.join(' · ')}
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="rounded-lg px-3.5 py-2 text-xs font-bold transition active:scale-95"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            Ver detalle
          </button>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border px-3.5 py-2 text-xs font-semibold transition active:scale-95"
              style={{ borderColor: 'var(--border)' }}
            >
              Abrir sitio
            </a>
          )}
        </div>
      </div>
    </article>
  );
}