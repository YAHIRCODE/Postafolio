# Postafolio

Es sobre mi portafolio profesional: proyectos, especialidades (backend, frontend, web y móvil), skills, proceso de trabajo y contacto.

Hecho con **Vite + React + TypeScript** y CSS plano, a partir del diseño en Figma.

## Desarrollo (WSL)

```bash
cd ~/Postafolio
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run lint
```

## Dónde cambiar cosas

| Qué | Archivo |
| --- | --- |
| Nombre, correo, intro, CV, redes, proyectos, skills, proceso | `src/data/portfolio.ts` |
| Cada sección de la página | `src/sections/*.tsx` |
| Colores, tipografías y estilos | `src/index.css` (variables en `:root`) |
| Íconos | `public/icons/*.svg` |
| Tu CV descargable | guarda el archivo como `public/cv.pdf` |

Los enlaces de repositorio de cada proyecto (`repoUrl`) y la "Otra red" están vacíos a propósito: rellénalos en `src/data/portfolio.ts` y se activan solos.

## Despliegue en Vercel

1. En [vercel.com/new](https://vercel.com/new) importa el repositorio `YAHIRCODE/Postafolio`.
2. Vercel detecta Vite automáticamente (build `npm run build`, salida `dist`).
3. Cada `git push` a `main` vuelve a publicar el sitio.
