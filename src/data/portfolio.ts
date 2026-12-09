// Todo el contenido editable del portafolio vive aquí.
// Cambia textos, enlaces y proyectos sin tocar los componentes.

export const profile = {
  name: 'Luis Yahir Hernández González',
  shortName: 'Luis Yahir Hernández',
  initials: 'LYHG',
  role: 'DESARROLLADOR EN FORMACIÓN',
  title: 'Software Developer',
  focus: 'Laravel y React',
  email: 'hernandezgonzalezluisyahir16@gmail.com',
  cvUrl: '/cv.pdf', // coloca tu CV en public/cv.pdf
  /** Pon tu foto en public/ (p. ej. public/foto.jpg) y escribe aquí '/foto.jpg'. Vacío = se muestran las iniciales. */
  photo: '',
  intro:
    'Tengo 23 años, vivo en Guadalajara y estudio Ingeniería en Desarrollo y Gestión de Software en la UTJ. Hago sistemas para negocios con Laravel y React, y soy más fuerte en backend que en frontend. Busco una estadía de enero a abril de 2027 y mi primer trabajo como desarrollador.',
}

export const socials = [
  { name: 'GitHub', label: 'github.com/YAHIRCODE', url: 'https://github.com/YAHIRCODE', icon: 'github' },
  {
    name: 'LinkedIn',
    label: 'linkedin.com/in/luis-yahir-hernandez-gonzalez-a9bb5a2a0',
    url: 'https://www.linkedin.com/in/luis-yahir-hernandez-gonzalez-a9bb5a2a0',
    icon: 'linkedin',
  },
  // Para mostrar otra red, rellena `url` y `label` (con `url` vacío no aparece).
  { name: 'Otra red', label: '', url: '', icon: 'at-sign' },
].filter((s) => s.url)

export type Project = {
  category: string
  /** Qué tipo de proyecto es (se muestra junto a la categoría). */
  kind: string
  name: string
  description: string
  stack: string[]
  /** Vacío = no se muestra enlace (p. ej. repositorio privado). */
  repoUrl: string
  /** Sitio en línea del proyecto (opcional). */
  demoUrl?: string
  /** Aviso corto bajo la descripción (opcional). */
  note?: string
  preview: 'store' | 'dashboard' | 'easylunch'
}

// El orden de esta lista es el orden en la página.
export const projects: Project[] = [
  {
    category: 'VENTAS E INVENTARIO',
    kind: 'DEMO CON DATOS DE EJEMPLO',
    name: 'Abarrotes Katy: sistema de ventas e inventario',
    description:
      'Sistema para una tienda de abarrotes familiar: ventas, inventario, cancelaciones sin duplicar stock, corte de caja, deudas de clientes y proveedores, y reportes en PDF y Excel. Yo hice el backend en Laravel; el frontend de la v1 lo hizo sobre todo mi compañero Javier y la v2 la estoy construyendo yo.',
    stack: ['Laravel', 'PHP', 'MySQL', 'React', 'Tailwind', 'Kotlin'],
    repoUrl: 'https://github.com/YAHIRCODE/grocery_store_v2',
    demoUrl: 'https://abarrotes2.yahirdev.dev/',
    note: 'Demo en línea con datos de ejemplo.',
    preview: 'store',
  },
  {
    category: 'COMIDA PROGRAMADA · EN EQUIPO',
    kind: 'PROYECTO UNIVERSITARIO',
    name: 'EasyLunch',
    description:
      'Plataforma de comida programada para empresas, hecha en equipo como proyecto de la universidad (no tiene clientes reales). Trabajé con Laravel, PostgreSQL y Docker.',
    stack: ['Laravel', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/YAHIRCODE/EasyFood-Project',
    demoUrl: 'https://easyfood-project-frontend-reference.vercel.app/',
    preview: 'easylunch',
  },
  {
    category: 'TÉCNICOS EN CAMPO · EN EQUIPO',
    kind: 'ESTADÍA PROFESIONAL',
    name: 'Dipag: seguimiento de técnicos en campo',
    description:
      'Sistema web para saber en qué está trabajando el personal en campo y registrar sus reportes. Lo hice con un compañero durante mi estadía profesional: 11 semanas, en remoto, de mayo a agosto de 2025.',
    stack: ['NestJS', 'TypeScript', 'MySQL', 'React'],
    repoUrl: '',
    demoUrl: 'https://dipag-consultores.vercel.app/',
    note: 'Demo en línea con datos de ejemplo.',
    preview: 'dashboard',
  },
]

// Videos de apps móviles (sección Web + móvil). Archivos en public/videos/.
export const mobileDemos = [
  {
    name: 'Abarrotes Katy',
    src: '/videos/abarrotes-katy-movil.mp4',
    poster: '/videos/abarrotes-katy-movil.jpg',
    label: 'Recorrido de la app Android de Abarrotes Katy: administrador, cajero y almacén',
  },
  {
    name: 'EasyLunch',
    src: '/videos/easylunch-movil.mp4',
    poster: '/videos/easylunch-movil.jpg',
    label: 'Recorrido de la app móvil de EasyLunch: cliente, empleado y repartidor',
  },
]

export const skills = [
  { group: 'Backend', items: ['Laravel / PHP', 'API REST con Sanctum', 'NestJS / TypeScript'] },
  { group: 'Datos', items: ['MySQL', 'PostgreSQL', 'Reportes PDF y Excel'] },
  { group: 'Frontend y móvil', items: ['React + Vite', 'Tailwind', 'Kotlin / Android', 'HTML / CSS'] },
  { group: 'Despliegue', items: ['Docker / Nginx', 'DigitalOcean', 'Linux / Git'] },
]

export const process = [
  { name: 'Conversamos', text: 'Entender tu idea, las personas que la usarán y el problema que quieres resolver.' },
  { name: 'Definimos', text: 'Acordar funcionalidades, plataforma y entregables antes de escribir código.' },
  { name: 'Construimos', text: 'Desarrollar por etapas, conectar las piezas y compartir avances para revisar.' },
  { name: 'Revisamos', text: 'Probar los flujos a mano, ajustar detalles y dejar todo listo para usarse.' },
]

// Capturas de paneles web (sección Web + móvil). Archivos en public/images/, 1400x761.
export const webPanels = [
  {
    name: 'Abarrotes Katy',
    address: 'abarrotes katy / resumen',
    src: '/images/abarrotes-panel.jpg',
    width: 1400,
    height: 761,
    alt: 'Resumen de Abarrotes Katy: ventas del día, tickets, ganancia bruta y ventas de los últimos 7 días',
  },
  {
    name: 'EasyLunch',
    address: 'easylunch / admin',
    src: '/images/easylunch-panel.jpg',
    width: 1400,
    height: 761,
    alt: 'Dashboard de administración de EasyLunch: contratos por vencer, entregas, pedidos activos e ingresos de la semana',
  },
  {
    name: 'Dipag',
    address: 'dipag / panel',
    src: '/images/dipag-panel.jpg',
    width: 1400,
    height: 761,
    alt: 'Panel principal de Dipag: folios del día por estado y por centro de trabajo, y últimos folios capturados',
  },
]
