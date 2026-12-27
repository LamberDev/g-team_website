/**
 * Configuración central del sitio.
 * Un único sitio de la verdad para SEO, metadatos y datos estructurados.
 *
 * Datos del negocio en docs/negocio.md y docs/arquitectura-web.md.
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
  defaultOgImage: '/og-default.jpg',
  /** Logotipo usado en los datos estructurados. */
  logo: '/logo.png',
  /** Datos de contacto y ubicación (ver docs/negocio.md). */
  contact: {
    phone: '+34620480891',
    /** Teléfono tal y como se muestra en pantalla. */
    phoneDisplay: '620 48 08 91',
    /** Número en formato internacional sin '+' para enlaces wa.me. */
    whatsappNumber: '34620480891',
    email: 'spandadojo@gmail.com',
    streetAddress: 'C. de Palazuelos, 22',
    postalCode: '28031',
    addressLocality: 'Madrid',
    addressRegion: 'Madrid',
    addressCountry: 'ES',
    neighbourhood: 'Villa de Vallecas',
    metro: 'Congosto',
    latitude: 40.37131,
    longitude: -3.620923,
    mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJe9gyTWQlQg0RId8bAbcQwUg',
  },
  /** Mensajes predefinidos para los enlaces de WhatsApp. */
  messages: {
    hub: 'Hola, me gustaría información sobre las actividades de Spanda Dōjō.',
    trial: 'Hola Jorge 👋, me gustaría reservar una clase de prueba en Spanda Dōjō.',
    yoga: 'Hola, me gustaría información sobre las clases de yoga en Spanda Dōjō.',
  },
  /** Perfiles sociales (para JSON-LD sameAs). */
  social: {
    instagram: 'https://www.instagram.com/spandadojo/',
    instagramTeam: 'https://www.instagram.com/gteambrazilianjiujitsu/',
    facebook: 'https://www.facebook.com/profile.php?id=100087474424011',
  },
} as const;

/** Enlace wa.me con el mensaje ya redactado. */
export const whatsappUrl = (message: string): string =>
  `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Sección visual de una página (define el color de acento). */
export type Section = 'hub' | 'tatami' | 'yoga';

/** Pétalos del logotipo en pastel: uno por modalidad de yoga (ver styles/yoga.css). */
export type Tone = 'salvia' | 'lavanda' | 'arena' | 'cielo';

export type SiteConfig = typeof SITE;
