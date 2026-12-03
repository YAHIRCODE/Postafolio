// Todo el contenido editable del portafolio vive aquí.
// Cambia textos, enlaces y proyectos sin tocar los componentes.

export const profile = {
  name: 'Luis Yahir Hernández González',
  shortName: 'Luis Yahir Hernández',
  initials: 'LYHG',
  role: 'DESARROLLADOR EN FORMACIÓN',
  email: 'hernandezgonzalezluisyahir16@gmail.com',
  cvUrl: '/cv.pdf', // coloca tu CV en public/cv.pdf
  /** Pon tu foto en public/ (p. ej. public/foto.jpg) y escribe aquí '/foto.jpg'. Vacío = se muestran las iniciales. */
  photo: '',
  intro:
    'Desarrollo sistemas completos para negocios: backend, panel web y app móvil. He construido dos sistemas reales: uno para una tienda de abarrotes (ventas, inventario, corte de caja y deudas) y otro de seguimiento de técnicos en campo. Me siento más fuerte en backend y busco mi primera experiencia profesional en equipo.',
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
  name: string
  description: string
  stack: string[]
  /** Vacío = no se muestra enlace (p. ej. repositorio privado). */
  repoUrl: string
  /** Sitio en línea del proyecto (opcional). */
  demoUrl?: string
  preview: 'api' | 'dashboard' | 'geo'
}

// El orden de esta lista es el orden en la página.
export const projects: Project[] = [
  {
    category: 'SEGUIMIENTO DE TÉCNICOS',
    name: 'Dipag',
    description:
      'Sistema de seguimiento de técnicos en campo: servicios asignados, estado de cada técnico y reportes para la operación.',
    stack: ['NestJS', 'TypeScript', 'Linux', 'Git'],
    repoUrl: '',
    preview: 'dashboard',
  },
  {
    category: 'SISTEMA DE GESTIÓN',
    name: 'Abarrotes Katy',
    description:
      'Sistema de gestión para una tienda de abarrotes: ventas, inventario, corte de caja, deudas de clientes y proveedores, API, panel web y app Android.',
    stack: ['Laravel', 'PHP', 'MySQL', 'React', 'Kotlin'],
    repoUrl: 'https://github.com/YAHIRCODE/grocery_store_v2',
    preview: 'api',
  },
  {
    category: 'PEDIDOS Y REPARTO · EN EQUIPO',
    name: 'EasyLunch',
    description:
      'Comida de la semana para empresas en Guadalajara: comedores certificados cocinan y la plataforma organiza pedidos y rutas de reparto por zonas. Hice el backend (API en Laravel con PostGIS), el sitio web y el despliegue.',
    stack: ['Laravel', 'PostgreSQL', 'PostGIS', 'Next.js', 'Docker'],
    repoUrl: 'https://github.com/YAHIRCODE/EasyFood-Project',
    demoUrl: 'https://easyfood-project-frontend-reference.vercel.app/',
    preview: 'geo',
  },
]

export const skills = [
  { group: 'Backend', items: ['Laravel / PHP', 'MySQL'] },
  { group: 'Frontend', items: ['React / TypeScript', 'HTML / CSS'] },
  { group: 'Móvil', items: ['Kotlin', 'Android'] },
  { group: 'Flujo de trabajo', items: ['NestJS / TypeScript', 'Linux / Git'] },
]

export const process = [
  { name: 'Conversamos', text: 'Entender tu idea, las personas que la usarán y el problema que quieres resolver.' },
  { name: 'Definimos', text: 'Acordar funcionalidades, plataforma y entregables antes de escribir código.' },
  { name: 'Construimos', text: 'Desarrollar por etapas, conectar las piezas y compartir avances para revisar.' },
  { name: 'Revisamos', text: 'Probar los flujos, ajustar detalles y preparar el código y la documentación.' },
]
