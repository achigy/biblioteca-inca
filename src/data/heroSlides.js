/**
 * CONFIGURACIÓN DE PORTADA ANIMADA (HERO COVER)
 * ============================================
 * Para usar tus propias imágenes, solo reemplaza el valor de `image` en cada objeto
 * por la URL de internet o la ruta local de tu archivo (ej: "/imagenes/portada-1.jpg").
 *
 * Puedes agregar, quitar o editar los textos de cada diapositiva libremente.
 */
import { imagenes } from '../assets/imagenes';
export const heroSlides = [
  {
    id: 1,
    location: 'Cochabamba · Bolivia',
    titleLine1: 'BIBLIOTECA',
    titleLine2: 'INCA',
    cardTitle: 'NUESTRO\nESPACIO',
    description:
      'Más de cuatro décadas custodiando el pensamiento, la literatura y la memoria viva de las culturas andinas desde el corazón de Bolivia.',
    ctaText: 'EXPLORAR ESPACIOS',
    ctaHref: '#/espacios',
    // 👇 Reemplaza este link por el path de tu imagen
    image:
      imagenes.portadaAmbientes,
  },
  {
    id: 2,
    location: 'Archivo Histórico · +300.000 Ejemplares',
    titleLine1: 'ACTIVIDADES',
    titleLine2: 'CULTURALES',
    cardTitle: 'Actividades\nCulturales',
    description:
      'Colecciones únicas de historia, filosofía, arte y letras reunidas para investigadores, estudiantes y amantes del libro latinoamericano.',
    ctaText: 'NUESTRA HISTORIA',
    ctaHref: '#nosotros',
    // 👇 Reemplaza este link por el path de tu imagen
    image:
      imagenes.actividades5,
  },
  {
    id: 3,
    location: '6 Naciones · Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile',
    titleLine1: 'PRESENTACION',
    titleLine2: 'DE LIBROS',
    cardTitle: 'Presentación\nde Libros',
    description:
      'Un puente bibliográfico entre seis repúblicas hermanas, reconocido internacionalmente por el proyecto LARRP y universidades del mundo.',
    ctaText: 'VER COLECCIÓN',
    ctaHref: '#patrimonio',
    // 👇 Reemplaza este link por el path de tu imagen
    image:
      imagenes.presentacionL1,
  },
  {
    id: 4,
    location: 'Cine, Libros y Diálogo · El Frutillar',
    titleLine1: 'PROYECCIONES',
    titleLine2: 'CINEMATOGRAFICAS',
    cardTitle: 'Proyecciones\nCinematográficas',
    description:
      'Proyecciones cinematográficas, presentaciones de autores, encuentros de periodistas y actividades inmersivas abiertas a la comunidad.',
    ctaText: 'ACTIVIDADES CULTURALES',
    ctaHref: '#cultura',
    // 👇 Reemplaza este link por el path de tu imagen
    image:
      imagenes.cine2,
  },
  {
    id: 5,
    location: 'Fundación 1985 · Don Alfredo Montalvo',
    titleLine1: 'ACTIVISMO',
    titleLine2: 'SOCIAL',
    cardTitle: 'ACTIVISMO\nSOCIAL',
    description:
      'Súmate mediante alianzas institucionales, voluntariado o donaciones para preservar y digitalizar este tesoro cultural para nuevas generaciones.',
    ctaText: 'APOYAR EL LEGADO',
    ctaHref: '#colabora',
    // 👇 Reemplaza este link por el path de tu imagen
    image:
      imagenes.actividades1,
  },
];
