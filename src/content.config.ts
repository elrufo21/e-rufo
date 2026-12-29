import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      orden: z.number(),
      titulo: z.string(),
      tipo: z.string(),
      // web: páginas y tiendas · sistema: sistemas de gestión
      categoria: z.enum(['web', 'sistema']),
      // en-linea: se puede visitar · privado: uso interno con acceso · por-publicar: aún sin dirección
      estado: z.enum(['en-linea', 'privado', 'por-publicar']),
      // Sale en el inicio con su captura.
      destacado: z.boolean().default(false),
      resumen: z.string(),
      icono: z.string(),
      donde: z.string().optional(),
      tecnologias: z.string().optional(),
      enlace: z.url().optional(),
      textoEnlace: z.string().optional(),
      portada: image().optional(),
      portadaAlt: z.string().optional(),
      capturas: z.array(z.object({ src: image(), alt: z.string(), pie: z.string() })).default([]),
      funciones: z.array(z.string()),
      // Solo se ve en el borrador.
      pendiente: z.string().optional(),
    }),
});

const cursos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cursos' }),
  schema: z.object({
    orden: z.number(),
    titulo: z.string(),
    resumen: z.string(),
    icono: z.string(),
    // Cambia a "abierto" cuando empieces a vender el curso.
    estado: z.enum(['preparacion', 'abierto']).default('preparacion'),
    // Ejemplo: "S/ 99". Sin precio se muestra "Precio por confirmar".
    precio: z.string().optional(),
    crearas: z.array(z.string()),
    para: z.string(),
  }),
});

export const collections = { proyectos, cursos };
