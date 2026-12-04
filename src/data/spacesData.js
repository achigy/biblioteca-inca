import { imagenes } from '../assets/imagenes';

/**
 * ESPACIOS DE LA BIBLIOTECA INCA
 * ==============================
 * Para usar tus propias fotos de la carpeta `src/assets/fotos/`,
 * solo reemplaza el valor de `coverImage` o los elementos de `gallery`
 * por `imagenes.NOMBRE_DE_LA_FOTO` (por ejemplo: `imagenes.DSC08156`)
 * o por cualquier link de internet.
 */
export const spacesData = [
  {
    id: 'salon-montalvo',
    number: '01',
    name: 'Salón Montalvo',
    tag: 'Auditorio y Diálogo Cultural',
    subtitle: 'Escenario principal para presentaciones, conferencias y cine-debate',
    description:
      'Nombrado en homenaje a Don Alfredo Montalvo, fundador de la institución en 1985. Es un recinto cálido y versátil diseñado para acoger presentaciones de libros, coloquios académicos, mesas de periodismo andino y ciclos de proyecciones cinematográficas.',
    highlights: [
      'Presentaciones de obras e investigaciones recientes',
      'Ciclos de cine de autor y cine-debate comunitario',
      'Encuentros de periodistas, escritores e historiadores',
      'Acústica e iluminación preparadas para eventos culturales',
    ],
    schedule: 'Eventos programados y reservas institucionales',
    // 👇 Reemplaza por imagenes.TU_FOTO o un link de internet
    coverImage: imagenes.historiaAmbientes || imagenes.portadaAmbientes,
    gallery: [
      imagenes.historiaAmbientes || imagenes.portadaAmbientes,
      'https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'jatata-frutillar',
    number: '02',
    name: 'Jatata Frutillar',
    tag: 'Encuentro Comunitario y Tradición',
    subtitle: 'Ambiente techado en armonía con la arquitectura tradicional boliviana',
    description:
      'Un espacio distintivo dentro del predio de El Frutillar que evoca la hospitalidad andino-amazónica bajo su cubierta característica de jatata. Ideal para talleres participativos, tertulias literarias, actividades inmersivas y convivencia cultural.',
    highlights: [
      'Arquitectura tradicional con cubierta artesanal de jatata',
      'Talleres culturales, círculos de lectura y actividades inmersivas',
      'Espacio abierto y ventilado en contacto directo con los jardines',
      'Punto de reunión para delegaciones estudiantiles y visitantes',
    ],
    schedule: 'Actividades culturales, talleres y visitas guiadas',
    // 👇 Reemplaza por imagenes.TU_FOTO o un link de internet
    coverImage: imagenes.portadaAmbientes,
    gallery: [
      imagenes.portadaAmbientes,
      'https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'jardines',
    number: '03',
    name: 'Jardines',
    tag: 'Naturaleza y Lectura al Aire Libre',
    subtitle: 'Pulmón verde de calma, contemplación y encuentro en El Frutillar',
    description:
      'Rodeando los pabellones de la biblioteca, los jardines ofrecen un remanso silencioso entre árboles y vegetación cochabambina. Invitan a la lectura pausada al aire libre, ferias del libro en el patio y jornadas culturales bajo el sol del valle.',
    highlights: [
      'Áreas verdes para lectura tranquila e intercambio entre lectores',
      'Escenario natural para ferias de libros, recitales y música',
      'Recorridos paisajísticos que conectan todos los ambientes del predio',
      'Entorno sereno alejado del ruido urbano en la zona El Frutillar',
    ],
    schedule: 'Acceso durante el horario de atención y jornadas especiales',
    // 👇 Reemplaza por imagenes.TU_FOTO o un link de internet
    coverImage:
      'https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1400&q=85',
      imagenes.portadaAmbientes,
      'https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: 'biblioteca',
    number: '04',
    name: 'Biblioteca',
    tag: 'Archivo y Consulta Especializada',
    subtitle: 'Corazón patrimonial con más de 300.000 ejemplares de seis países andinos',
    description:
      'Las salas de lectura y estanterías resguardan una de las colecciones latinoamericanas más importantes de la región: historia, sociología, literatura, minería, antropología y publicaciones periódicas de Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile.',
    highlights: [
      'Más de 300.000 volúmenes y colecciones de 6 repúblicas andinas',
      'Mesas de estudio para investigadores, tesistas y universitarios',
      'Fondos reconocidos por ARL y el proyecto internacional LARRP',
      'Orientación bibliográfica y consulta de fuentes primarias',
    ],
    schedule: 'Consulta en sala previa coordinación y horarios de atención',
    // 👇 Reemplaza por imagenes.TU_FOTO o un link de internet
    coverImage:
      'https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1400&q=85',
      imagenes.historiaAmbientes || imagenes.portadaAmbientes,
    ],
  },
  {
    id: 'libreria',
    number: '05',
    name: 'Librería',
    tag: 'Publicaciones y Libros de Ocasión',
    subtitle: 'Obras andinas, ejemplares especiales y ediciones para llevar a casa',
    description:
      'Un rincón dedicado a la circulación viva del libro. Quienes nos visitan pueden descubrir volúmenes históricos duplicados, libros de ocasión, ensayos latinoamericanos y publicaciones culturales cuyo aporte sostiene la preservación del archivo.',
    highlights: [
      'Selección curada de literatura boliviana y pensamiento andino',
      'Libros de ocasión, primeras ediciones y títulos difíciles de hallar',
      'Adquisición solidaria que apoya el mantenimiento de la institución',
      'Asesoramiento personalizado para lectores y coleccionistas',
    ],
    schedule: 'Abierta durante visitas, eventos y atención al público',
    // 👇 Reemplaza por imagenes.TU_FOTO o un link de internet
    coverImage:
      'https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85',
    ],
  },
];
