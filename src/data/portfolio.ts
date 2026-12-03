// Todo el contenido editable del portafolio vive aquí.
// Cambia textos, enlaces y proyectos sin tocar los componentes.

export const profile = {
  name: 'Luis Yahir Hernández González',
  shortName: 'Luis Yahir Hernández',
  initials: 'LYHG',
  role: 'DESARROLLADOR EN FORMACIÓN',
  email: 'hernandezgonzalezluisyahir16@gmail.com',
  cvUrl: '/cv.pdf', // coloca tu CV en public/cv.pdf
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
  // Cambia `url` y `label` cuando tengas otra red que mostrar.
  { name: 'Otra red', label: '[añade aquí tu enlace]', url: '', icon: 'at-sign' },
] as const

export type Project = {
  category: string
  name: string
  description: string
  stack: string[]
  /** Deja vacío hasta que el repositorio sea público. */
  repoUrl: string
  preview: 'api' | 'dashboard'
}

export const projects: Project[] = [
  {
    category: 'SISTEMA DE GESTIÓN',
    name: 'Abarrotes Katy',
    description:
      'Sistema de gestión para una tienda de abarrotes: ventas, inventario, corte de caja, deudas de clientes y proveedores, API, panel web y app Android.',
    stack: ['Laravel', 'PHP', 'MySQL', 'React', 'Kotlin'],
    repoUrl: '',
    preview: 'api',
  },
  {
    category: 'SEGUIMIENTO DE TÉCNICOS',
    name: 'Dipag',
    description: 'Sistema de seguimiento de técnicos en campo.',
    stack: ['NestJS', 'TypeScript', 'Linux', 'Git'],
    repoUrl: '',
    preview: 'dashboard',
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
