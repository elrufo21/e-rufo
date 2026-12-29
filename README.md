# E-Rufo

Web de Rubén Vásquez: proyectos, servicios de programación y cursos para crear con IA.

Hecha con Astro 7 y Tailwind 4. Necesita Node 22.12 o superior.

```bash
npm install
npm run dev      # abre http://localhost:4321
npm run build    # genera la web en dist/
```

## Publicar en Vercel

1. En vercel.com elige **Add New > Project** e importa el repositorio `elrufo21/e-rufo`. Vercel detecta Astro solo: no cambies los comandos.
2. Opcional: para usar el estilo neón agrega la variable de entorno `PUBLIC_ESTILO` con el valor `neon` antes de desplegar.
3. Cada vez que subas cambios a `main`, Vercel vuelve a publicar la web.

### Conectar e-rufo.org.pe

1. En el proyecto de Vercel ve a **Settings > Domains** y agrega `e-rufo.org.pe` y `www.e-rufo.org.pe`.
2. Vercel te mostrará los registros DNS que debes crear. Ponlos en el panel donde compraste el dominio (para .org.pe suele ser Punto.pe o el proveedor que elijas).
3. Espera a que Vercel marque el dominio como válido. El certificado HTTPS se crea solo.

El dominio ya está escrito en `src/site.ts` y `public/robots.txt`. Si compras otro, cámbialo en los dos.

## Datos que puedes editar

En `src/site.ts`: `whatsapp`, `correo` y `redes`. Lo vacío no se muestra.

## Completa "Sobre mí"

- Guarda tu foto como `src/assets/foto.jpg`, en vertical.
- Edita `src/sobre.ts`. Lo marcado `pendiente: true` se ve con `npm run dev` y queda oculto en la web publicada hasta que lo completes.

## Temas claro y oscuro

Los colores de los dos temas están al inicio de `src/styles/global.css`. La web abre en oscuro y recuerda lo que elija cada visitante. Para abrir en claro cambia `let t = 'oscuro'` en `src/layouts/Base.astro`.

## Estilo neón

Para usar el estilo neón en lugar del oscuro, construye con `PUBLIC_ESTILO=neon npm run build`. Sus colores están en `src/styles/global.css`, en el bloque `[data-tema='neon']`.

## Agregar un proyecto

1. Guarda las capturas en `src/assets/`.
2. Copia `src/content/proyectos/iguazu.md` con otro nombre y cambia los datos.

El nombre del archivo es la dirección: `tienda.md` se publica en `/proyectos/tienda`.

## Agregar o abrir un curso

Copia un archivo de `src/content/cursos/`. Cuando abras inscripciones cambia `estado: abierto` y agrega `precio: "S/ 00"` con tu precio real.

## Skills incluidas

En `.claude/skills/` están las skills para seguir trabajando con Claude Code: `landing-page-design`, `astro-dev`, `impeccable` y las seis de `web-quality-skills`. Cada una conserva su licencia. `impeccable` puede descargar su propio programa auxiliar la primera vez que la uses.
