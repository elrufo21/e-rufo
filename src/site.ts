// Todo lo que cambia de tu marca vive aquí.
export const SITE = {
  nombre: 'E-Rufo',
  // Tu dominio, sin barra al final.
  url: 'https://e-rufo.org.pe',
  // PENDIENTE: tu WhatsApp con código de país y sin espacios. Ejemplo de formato: 51 + 9 dígitos.
  whatsapp: '51980749534',
  // PENDIENTE: tu correo (opcional). Si queda vacío no se muestra.
  correo: 'neburtnt@gmail.com',
  // PENDIENTE: enlaces de tus redes. Las vacías no se muestran.
  redes: { YouTube: '', TikTok: '', Instagram: '', Facebook: '', GitHub: '' } as Record<string, string>,
  descripcion:
    'E-Rufo, de Rubén Vásquez, programador fullstack. Sistemas de gestión y punto de venta con facturación electrónica SUNAT, plataformas de cursos y páginas web, y cursos para crear con IA.',
};

// El borrador muestra lo que falta completar. La web publicada lo oculta.
export const BORRADOR = Boolean(import.meta.env?.DEV || import.meta.env?.PUBLIC_BORRADOR);

export const NAV = [
  { href: '/proyectos', texto: 'Proyectos' },
  { href: '/servicios', texto: 'Servicios' },
  { href: '/cursos', texto: 'Cursos' },
  { href: '/sobre-mi', texto: 'Sobre mí' },
];

export const SERVICIOS = [
  {
    id: 'web',
    icono: 'browser',
    titulo: 'Páginas web y catálogos',
    resumen: 'Tu negocio con dirección propia, para que te encuentren y te escriban.',
    incluye: ['Diseño para celular y computadora', 'Catálogo con buscador y filtros', 'Botones que abren tu WhatsApp', 'Preparada para aparecer en Google'],
    para: 'Tiendas, profesionales e instituciones que hoy dependen solo de sus redes sociales.',
    precio: 'La cantidad de páginas, si hay catálogo y si ya tienes textos y fotos.',
    prueba: { href: '/proyectos/jade18k', texto: 'Míralo en Jade18k' },
  },
  {
    id: 'plataforma',
    icono: 'graduation-cap',
    titulo: 'Plataformas de cursos',
    resumen: 'Un lugar propio para publicar tus programas, registrar alumnos y dar acceso.',
    incluye: ['Registro y aula virtual', 'Ficha y temario por curso', 'Validación de certificados con código', 'Avisos de próximos inicios'],
    para: 'Academias, centros de capacitación y docentes que reparten su material por chats y carpetas.',
    precio: 'El tipo de clases, los pagos en línea, los certificados y la cantidad de alumnos.',
    prueba: { href: '/proyectos/formasalud', texto: 'Míralo en Formasalud' },
  },
  {
    id: 'sistema',
    icono: 'squares-four',
    titulo: 'Sistemas de gestión',
    resumen: 'Deja los cuadernos y las hojas sueltas: la operación del día en una sola pantalla.',
    incluye: ['Ventas, caja e inventario', 'Boletas y facturas electrónicas con SUNAT', 'Impresión de tickets y balanzas en el punto de venta', 'Reservas, clientes y estadías', 'En la nube o en un servidor de tu local'],
    para: 'Hoteles, restaurantes, ferreterías, agencias de viaje y comercios que cuadran la caja a mano o repiten los mismos datos en varios lugares.',
    precio: 'Los módulos que necesitas, cuántas personas lo usan y si hay datos que trasladar.',
    prueba: { href: '/proyectos/sgo-restaurante', texto: 'Míralo en SGO Restaurante' },
  },
] as const;

export const PASOS = [
  { titulo: 'Me cuentas qué necesitas', texto: 'Me escribes con tu idea, tu rubro y lo que hoy te quita tiempo. No hace falta lenguaje técnico.' },
  { titulo: 'Te paso una propuesta', texto: 'Recibes por escrito qué incluye, cuánto cuesta y cuándo estaría listo. Empezamos solo si estás de acuerdo.' },
  { titulo: 'Construyo y lo publicamos', texto: 'Ves avances en un enlace que puedes abrir desde tu celular. Cuando lo apruebas, sale en tu dirección web.' },
];

export const FAQ = [
  { p: '¿Cuánto cuesta un proyecto?', r: 'Depende de lo que incluya. Una página informativa y un sistema con caja e inventario son trabajos muy distintos. Cuéntame qué necesitas y te paso un precio cerrado antes de empezar.' },
  { p: '¿Qué te tengo que enviar para comenzar?', r: 'Tu logo si ya lo tienes, fotos de tu negocio y una explicación con tus palabras de lo que quieres lograr. Si falta algo, lo vemos juntos.' },
  { p: 'Ya tengo una página, ¿puedes mejorarla?', r: 'Sí. Envíame el enlace y dime qué te molesta de ella. Reviso si conviene arreglarla o hacerla de nuevo.' },
  { p: '¿Voy a poder ver el avance?', r: 'Sí. Trabajo con un enlace de prueba que se actualiza mientras construyo, así corriges a tiempo y no al final.' },
  { p: '¿Tus sistemas emiten boletas y facturas electrónicas?', r: 'Sí. Integro los sistemas con un OSE y con SUNAT para emitir comprobantes electrónicos, e imprimirlos en la ticketera de tu punto de venta.' },
  { p: '¿Necesito saber programar para tus cursos?', r: 'No. Enseño programación desde 2023, a niños, jóvenes y adultos, y los cursos están pensados para gente que parte de cero. Solo necesitas una computadora y ganas de practicar.' },
  { p: '¿Cuándo abren los cursos?', r: 'Están en preparación. Escríbeme cuál te interesa y te aviso cuando abra, con la fecha y el precio.' },
];
