/**
 * Configuración central del sitio.
 * Un único sitio de la verdad para SEO, metadatos y datos estructurados.
 *
 * Datos del negocio en docs/negocio.md. Los marcados TODO/[VERIFICAR] deben
 * confirmarse con el dueño antes de publicar (ver docs/negocio.md §6).
 */
export const SITE = {
  /** URL canónica de producción (sin barra final). */
  url: 'https://www.spandadojo.com',
  /** Nombre de la marca / organización. */
  name: 'Spanda Dōjō',
  /** Título por defecto de las páginas. */
  title: 'Spanda Dōjō | Jiu-Jitsu Brasileño y Yoga en Villa de Vallecas, Madrid',
  /** Descripción por defecto (meta description / OG). ~150-160 caracteres. */
  description:
    'Centro de desarrollo personal en Villa de Vallecas: Jiu-Jitsu Brasileño (G-Team) y Yoga para niños, adultos y mayores. Cuerpo, mente y consciencia.',
  /** Idioma principal (usado en <html lang>). */
  lang: 'es',
  /** Locale para Open Graph. */
  locale: 'es_ES',
  /** Imagen social por defecto (relativa a /public o absoluta). */
  defaultOgImage: '/og-default.png',
  /** Datos de contacto y ubicación (ver docs/negocio.md). */
  contact: {
    phone: '+34620480891',
    /** Número en formato internacional sin '+' para enlaces wa.me. */
    whatsappNumber: '34620480891',
    email: 'spandadojo@gmail.com',
    streetAddress: 'C. de Palazuelos, 22',
    postalCode: '28031',
    addressLocality: 'Madrid',
    addressRegion: 'Villa de Vallecas',
    addressCountry: 'ES',
    metro: 'Congosto',
    mapsUrl: 'https://maps.google.com/?q=C.+de+Palazuelos+22,+28031+Madrid',
  },
  /** Mensaje predefinido para el CTA de clase de prueba por WhatsApp. */
  trialMessage:
    'Hola Jorge 👋, me gustaría reservar una clase de prueba gratis en Spanda Dōjō.',
  /** Perfiles sociales (para JSON-LD sameAs). */
  social: {
    twitter: '',
    instagram: 'https://www.instagram.com/spandadojo/',
    linkedin: '',
    youtube: '',
  },
} as const;

export type SiteConfig = typeof SITE;
