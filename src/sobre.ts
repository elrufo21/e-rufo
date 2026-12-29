// Tu historia, tomada de tu CV. Lo que tenga `pendiente: true` solo se ve en el borrador.
export interface Hito {
  cuando: string;
  titulo: string;
  lugar?: string;
  texto: string;
  logros?: string[];
  tecnologias?: string;
  enlace?: string;
  // Proyectos de content/proyectos hechos en este trabajo.
  proyectos?: string[];
  pendiente?: boolean;
}

export const PERSONA = {
  nombre: 'Rubén Vásquez Porras',
  puesto: 'Programador Fullstack',
  // Tu CV en PDF dentro de public/. Ojo: muestra tu teléfono y tu correo a cualquiera que lo descargue.
  cv: '/cv-ruben-vasquez.pdf',
};

export const TRAYECTORIA: Hito[] = [
  {
    cuando: 'Dic. 2025 a hoy',
    titulo: 'Programador Fullstack',
    lugar: 'SGO-Peru',
    texto: 'Estoy a cargo del área de desarrollo. Diseño y construyo sistemas de gestión para agencias de viaje, ferreterías, restaurantes y otros comercios.',
    logros: [
      'Reservas, pasajeros y rutas para empresas de viajes',
      'Facturas y boletas electrónicas integradas con OSE y SUNAT',
      'Ticketeras POS para imprimir comprobantes en el punto de venta',
      'Despliegue en servidores en la nube y en servidores locales',
    ],
    tecnologias: 'ASP.NET, React, SQL Server',
    proyectos: ['sgo-restaurante', 'sgo-dnx', 'control-asistencia'],
  },
  {
    cuando: 'Nov. 2024 a may. 2026',
    titulo: 'Programador Frontend',
    lugar: 'Linksoft, Huancayo',
    texto: 'Desarrollé funciones clave en los módulos de un ERP.',
    logros: [
      'Módulo Bluetooth para conectar balanzas al punto de venta',
      'Automaticé la creación de módulos y los tiempos de entrega bajaron 50 %',
      'Componentes reutilizables que redujeron 40 % el tiempo de crear formularios',
    ],
    tecnologias: 'React, Tailwind, Supabase, TanStack Table, Node.js, ESP32',
    proyectos: ['s7-erp'],
  },
  {
    cuando: 'Ago. 2024 a dic. 2025',
    titulo: 'Instructor de Programación',
    lugar: 'Colegio Antioquia, Huancayo',
    texto: 'Enseñé robótica y programación a estudiantes de primaria y secundaria, y diseñé el plan de estudios para que cada nivel avance a su ritmo.',
  },
  {
    cuando: 'Abr. 2023 a ago. 2025',
    titulo: 'Instructor de Programación',
    lugar: 'Crack the Code, remoto',
    texto: 'Enseñé programación de videojuegos a alumnos de toda Latinoamérica y diseñé un plan de estudios de programación web con Python y Django.',
  },
  {
    cuando: 'Ene. a may. 2023',
    titulo: 'Programador Fullstack',
    lugar: 'Orange Latam, Lima',
    texto: 'Desarrollé un ERP interno, desde el análisis de requisitos hasta el diseño del frontend y la construcción del backend. También di soporte tecnológico al equipo.',
    tecnologias: 'React, Laravel, SQL Server, Tailwind',
  },
  {
    cuando: 'Set. 2022 a ene. 2023',
    titulo: 'Programador Fullstack',
    lugar: 'Wisbac, remoto',
    texto: 'Desarrollé sistemas de gestión para empresas de seguros, landing pages y plataformas internas, y participé en el diseño de bases de datos.',
    tecnologias: 'PHP, JavaScript, Bootstrap, MySQL, jQuery',
  },
  {
    cuando: 'Jun. 2020 a jun. 2024',
    titulo: 'Ingeniería de Software con Inteligencia Artificial',
    lugar: 'SENATI, Huancayo',
    texto: 'Mi formación técnica en desarrollo de software e inteligencia artificial.',
  },
];

export const DATOS: { etiqueta: string; valor: string; pendiente?: boolean }[] = [
  { etiqueta: 'Nombre', valor: 'Rubén Vásquez Porras' },
  { etiqueta: 'Puesto', valor: 'Programador Fullstack' },
  { etiqueta: 'Programando desde', valor: '2022, con proyectos para Perú y Latinoamérica' },
  { etiqueta: 'Enseñando desde', valor: '2023, a niños, jóvenes y alumnos de toda Latinoamérica' },
  { etiqueta: 'Qué construyo', valor: 'ERPs, sistemas de punto de venta, plataformas de cursos y páginas web' },
  { etiqueta: 'Estudios', valor: 'Ingeniería de Software con IA, SENATI' },
];

export const TECNOLOGIAS = [
  { grupo: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'PHP', 'C#', 'Lua'] },
  { grupo: 'Frontend', items: ['React', 'Tailwind', 'Bootstrap', 'HTML', 'CSS'] },
  { grupo: 'Backend', items: ['Node.js', 'Express', 'ASP.NET', 'REST APIs', 'WebSockets'] },
  { grupo: 'Herramientas', items: ['Git', 'VS Code', 'N8N', 'Cursor', 'Vercel', 'Meta Ads', 'Photoshop', 'DaVinci Resolve'] },
];

export const ESPERAR = [
  { titulo: 'Hablas conmigo', texto: 'La persona que escucha tu idea es la misma que la construye. No tienes que explicarla dos veces.' },
  { titulo: 'Te explico sin tecnicismos', texto: 'Llevo años enseñando programación, así que te digo qué conviene y por qué con palabras que puedas comentar con tu equipo.' },
  { titulo: 'Pienso en tu operación diaria', texto: 'He construido sistemas para vender, facturar e imprimir tickets. Sé que lo importante es que funcione rápido en el mostrador.' },
];
