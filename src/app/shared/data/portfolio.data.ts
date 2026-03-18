import { ContactLink, EducationBlock, ExperienceItem, HeroStats, Project, SkillGroup } from '../models/portfolio.models';

export const NAV_ITEMS = [
  { label: 'Proyectos', fragment: 'proyectos' },
  { label: 'Skills', fragment: 'skills' },
  { label: 'Experiencia', fragment: 'experiencia' },
  { label: 'Educación', fragment: 'educacion' }
] as const;

export const HERO_TECH_STACK = ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS/SASS', 'Git' , 'SQL', 'Postman', 'PHP'] as const;

export const HERO_STATS: HeroStats[] = [
  { value: '2018–2023', label: 'Freelance' },
  { value: '2023', label: 'Conexus' },
  { value: '2023–2026', label: 'Freelance' }
];

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'gerardosantillann@gmail.com', href: 'mailto:gerardosantillann@gmail.com' },
  { label: '+52 55 6767 3909', href: 'tel:+525567673909' }
];

export const PROJECTS: Project[] = [
  {
    badge: 'Bicible · JS',
    title: 'Página web corporativa',
    description: 'Landing de agencia creativa orientada a marketing experiencial y captación de leads con enfoque visual y conversión.',
    highlights: ['Landing page corporativa', 'Diseño moderno y visual', 'Elementos interactivos y animaciones', 'Sección de servicios y contacto clara'],
    links: [{ label: 'Bicible', href: 'https://www.bicible.com.mx/' }],
    coverVariant: 'default',
    accentLabel: 'Marketing experiencial',
    meta: 'Diseño visual + interacción'
  },
  {
    badge: 'Angular',
    title: 'Sitios web SPA',
    description: 'Páginas informativas y promocionales desarrolladas con Angular, cuidando modularidad, rendimiento y escalabilidad.',
    highlights: ['Navegación sin recarga (SPA)', 'Componentes modulares', 'Animaciones suaves', 'Layout responsivo', 'Mantenimiento sencillo'],
    links: [
      { label: 'Conexus', href: 'https://conexus.us/' },
      { label: 'Tranzmit', href: 'https://conexus.fun/tranzmit/' }
    ],
    coverVariant: 'alt',
    accentLabel: 'Arquitectura escalable',
    meta: 'Angular + experiencia fluida'
  },
  {
    badge: 'Maquetación Mail',
    title: 'Plantillas HTML email',
    description: 'Desarrollo de templates visuales para correo, pensados para compatibilidad, respuesta móvil y consistencia entre clientes.',
    highlights: ['Emails responsive', 'CSS inline optimizado', 'Compatibilidad con clientes de correo', 'Bloques reutilizables para campañas'],
    links: [{ label: 'Demo', href: 'mails/index.html' }],
    coverVariant: 'alt-2',
    accentLabel: 'Compatibilidad real',
    meta: 'HTML email + responsive'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Frontend', items: ['HTML, CSS, SASS', 'JavaScript, TypeScript', 'Angular'] },
  { title: 'Backend / Datos', items: ['SQL', 'Java, PHP', 'C, C++'] },
  { title: 'Habilidades', items: ['Resolución de problemas', 'Gestión de sitios web', 'Actualización constante de frameworks'] }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Freelancer',
    period: '2023 — 2026',
    bullets: ['Asesoramiento y clases.', 'Creación de sitios web.', 'Optimización de sitios web.'],
    techNote: 'Tecnologías: HTML, SASS, TypeScript, Angular.'
  },
  {
    company: 'CONEXUS ADVERTISING GROUP',
    period: '2023',
    bullets: ['Desarrollo Front-End de E-commerce.', 'Dashboards de administrador.', 'Mantenimiento y mejora de funcionalidades web.', 'Desarrollo de páginas web.', 'Brainstorming y apoyo creativo para licitaciones.'],
    techNote: 'Lenguaje utilizado en los proyectos: Angular.'
  },
  {
    company: 'Freelancer',
    period: '2018 — 2023',
    bullets: ['Creación de sitios web.', 'Sistema de gestión escolar.', 'E-commerce de venta de ropa.', 'Optimización de sitios web.'],
    techNote: 'Tecnologías: HTML, CSS, SASS, JS, jQuery, Angular.'
  }
];

export const EDUCATION_BLOCKS: EducationBlock[] = [
  {
    title: 'Educación',
    items: [
      'IPN CIDETEC — Maestría en Tecnología de Cómputo (2021 — 2023)',
      'Universidad UCAD — Ingeniería en Sistemas Computacionales (2018 — 2021)'
    ]
  },
  {
    title: 'Cursos / Certificaciones',
    items: [
      'Angular de Cero a Experto – Fernando Herrera',
      'Fundamentos de diseño de base de datos – IT Open Knowledge Center',
      'Master en CSS: Responsive, SASS, Flexbox, Grid y Bootstrap – Udemy',
      'Master en JavaScript: Aprender JS, jQuery, Angular'
    ]
  }
];
