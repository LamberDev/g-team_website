/**
 * Configuración central del sitio.
 * Un único sitio de la verdad para SEO, metadatos y datos estructurados.
 *
 * TODO: sustituir los placeholders por los datos reales de G-Team antes de
 * publicar (dominio, redes sociales, teléfono, dirección, etc.).
 */
export const SITE = {
  /** URL canónica de producción (sin barra final). */
  url: 'https://www.g-team.example',
  /** Nombre de la marca / organización. */
  name: 'G-Team',
  /** Título por defecto de las páginas. */
  title: 'G-Team — Soluciones a medida para tu negocio',
  /** Descripción por defecto (meta description / OG). ~150-160 caracteres. */
  description:
    'G-Team ayuda a tu negocio a crecer con soluciones a medida. Descubre nuestros servicios, casos de éxito y ponte en contacto con nuestro equipo.',
  /** Idioma principal (usado en <html lang>). */
  lang: 'es',
  /** Locale para Open Graph. */
  locale: 'es_ES',
  /** Imagen social por defecto (relativa a /public o absoluta). */
  defaultOgImage: '/og-default.png',
  /** Perfiles sociales (para JSON-LD sameAs). */
  social: {
    twitter: '', // p.ej. '@gteam'
    instagram: '',
    linkedin: '',
    youtube: '',
  },
} as const;

export type SiteConfig = typeof SITE;
