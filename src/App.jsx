import { useEffect, useMemo, useState } from 'react';
import { heroData, servicesData } from './data/heroAndServices';
import { projects } from './data/projects';
import {
  buildWhatsAppUrl,
  filterProjects,
  projectCategories,
} from './logic/filterProjects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import FeaturedCase from './components/FeaturedCase';
import ServicesSection from './components/ServicesSection';
import StackStrip from './components/StackStrip';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import { Reveal, ScrollProgressBar } from './components/MotionPrimitives';

const WHATSAPP_NUMBER = '573156169567';

const STACK_LAYERS = [
  { label: 'Frontend', items: 'React, Vite, Tailwind, HTML, CSS, JavaScript' },
  { label: 'Backend y datos', items: 'Node.js, Express, EJS, MySQL' },
  { label: 'Despliegue', items: 'Netlify, Render, Hostinger, GitHub, WebP' },
];

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [activeCategory, setActiveCategory] = useState('todos');
  const [selectedProject, setSelectedProject] = useState(null);
  const [lead, setLead] = useState({
    name: '',
    goal: 'Vender por internet',
    details: '',
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const visibleProjects = useMemo(
    () => filterProjects(projects, activeCategory),
    [activeCategory]
  );

  const featuredProject = useMemo(
    () => projects.find((p) => p.featured) || projects[0],
    []
  );

  const quickWhatsApp = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    'Hola Eduardo, vi tu portafolio y quiero cotizar una web o sistema para mi negocio.'
  );

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Hola Eduardo, soy ${lead.name.trim() || 'un cliente'}.`,
      `Quiero resolver: ${lead.goal}.`,
      lead.details.trim() ? `Contexto: ${lead.details.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    window.open(buildWhatsAppUrl(WHATSAPP_NUMBER, text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen">
      <ScrollProgressBar />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        whatsappUrl={quickWhatsApp}
      />

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-12">
        <Hero data={heroData} whatsappUrl={quickWhatsApp} />

        <section id="proyectos" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Proyectos reales</h2>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Filtra según lo que hoy te quita tiempo o ventas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-text)',
                            borderColor: 'var(--accent)',
                          }
                        : {
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--border)',
                          }
                    }
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <FeaturedCase project={featuredProject} />
        </Reveal>
        <Reveal delay={60}>
          <ServicesSection services={servicesData} />
        </Reveal>
        <Reveal delay={80}>
          <StackStrip layers={STACK_LAYERS} />
        </Reveal>
        <Reveal delay={100}>
          <ContactSection
            lead={lead}
            onChangeLead={setLead}
            onSubmit={handleLeadSubmit}
          />
        </Reveal>
      </main>

      <Reveal delay={80}>
        <Footer whatsappUrl={quickWhatsApp} />
      </Reveal>

      <ProjectModal
        project={selectedProject}
        whatsappNumber={WHATSAPP_NUMBER}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}