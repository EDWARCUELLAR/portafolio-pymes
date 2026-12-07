import kairosImg from '../assets/kairos.webp';
import guatavitaImg from '../assets/guatavita.webp';
import gomiImg from '../assets/gomipower.webp';
import cheAmauryImg from '../assets/costillazo.webp';

export const projects = [
  {
    id: 'kairos-express',
    featured: true,
    title: 'Kairos Express',
    category: 'domicilios',
    location: 'Cali y Yumbo',
    clientType: 'Mensajería urbana y servicios a domicilio',
    image: kairosImg,
    imageAlt: 'Vista de la plataforma web de Kairos Express para mensajería y servicios urbanos',
    problem:
      'Solicitudes repartidas en mensajes y cálculo manual de recorridos que quitaba tiempo en cada servicio.',
    solution:
      'Landing comercial integrada con aplicación web y base de datos para centralizar solicitudes, tarifas por distancia y seguimiento.',
    deliverables: [
      'Cálculo de ruta y tarifa',
      'Registro de solicitudes',
      'Panel operativo con base de datos',
    ],
    timeline: '4 semanas',
    demoUrl: 'https://kairostore.shop',
    stack: ['Node.js', 'Express', 'EJS', 'MySQL'],
  },
  {
    id: 'unidad-guatavita',
    featured: false,
    title: 'Gestión Unidad Residencial Guatavita',
    category: 'control',
    location: 'Ciudad Guabinas',
    clientType: 'Conjunto residencial (400 aptos · 5 torres)',
    image: guatavitaImg,
    imageAlt: 'Portal y módulos de gestión para Unidad Residencial Guatavita',
    problem:
      'Información comunitaria, normativas, solicitudes y consultas dispersas entre residentes y administración.',
    solution:
      'Plataforma web con portal para residentes y módulos de gestión para consulta de reglas, censo, cartera, PQRSF y votaciones.',
    deliverables: [
      'Portal de residentes',
      'Normativa y censo organizado',
      'Seguimiento de PQRSF y votaciones',
    ],
    timeline: '3 semanas',
    demoUrl: 'https://crguatavita.netlify.app',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
  },
  {
    id: 'gomipower',
    featured: false,
    title: 'GomiPower',
    category: 'ventas',
    location: 'E-commerce',
    clientType: 'Marca de suplementos y gomitas funcionales',
    image: gomiImg,
    imageAlt: 'Catálogo interactivo de productos de GomiPower',
    problem:
      'Necesidad de presentar varias líneas de producto de forma clara y acompañar el lanzamiento con contenido visual.',
    solution:
      'Tienda y catálogo interactivo enfocado en beneficios por referencia, compra ágil y apoyo visual para redes sociales.',
    deliverables: [
      'Catálogo por línea de producto',
      'Flujo de pedido directo',
      'Apoyo visual para campañas',
    ],
    timeline: '2 semanas',
    demoUrl: 'https://gomipower.store',
    stack: ['HTML', 'CSS', 'JavaScript', 'WebP'],
  },
  {
    id: 'che-amaury',
    featured: false,
    title: 'Che Amaury',
    category: 'control',
    location: 'Cali',
    clientType: 'Restaurante gastronómico',
    image: cheAmauryImg,
    imageAlt: 'Sitio web y panel de control de ventas e inventario para Che Amaury',
    problem:
      'Falta de un punto único que uniera presencia digital con control rápido de ventas e inventario.',
    solution:
      'Sitio web del restaurante acompañado de una microaplicación administrativa para llevar el pulso diario de ventas e inventario.',
    deliverables: [
      'Presentación digital del restaurante',
      'Registro de ventas e inventario',
      'Consulta rápida para operación diaria',
    ],
    timeline: '2 a 3 semanas',
    demoUrl: '',
    stack: ['JavaScript', 'HTML', 'CSS'],
  },
];