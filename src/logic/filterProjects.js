export const projectCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'ventas', label: 'Vender más' },
  { id: 'control', label: 'Control interno' },
  { id: 'domicilios', label: 'Domicilios y reservas' },
];

export function filterProjects(projects, activeCategory) {
  if (!activeCategory || activeCategory === 'todos') return projects;
  return projects.filter((project) => project.category === activeCategory);
}

export function buildWhatsAppUrl(phone, message) {
  const cleanPhone = String(phone).replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}