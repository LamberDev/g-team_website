/** Datos estructurados (Schema.org) comunes a varias páginas. */
import { SITE } from '../consts.ts';
import { service, type Service } from '../data/services.ts';

const abs = (path: string) => new URL(path, SITE.url).toString();

/** BreadcrumbList. La portada se añade sola. */
export const migas = (...items: { label: string; href: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Inicio', href: '/' }, ...items].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: abs(c.href),
  })),
});

/** Servicio con sus cuotas mensuales, y sus migas. */
export const servicio = (s: Service, description: string) => {
  const parent = s.parent ? service(s.parent) : undefined;
  const url = abs(s.path);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.name,
      serviceType: s.name,
      description,
      url,
      areaServed: SITE.contact.neighbourhood,
      provider: { '@id': abs('/#business') },
      offers: s.rates
        .filter((r) => r.monthly)
        .map((r) => ({
          '@type': 'Offer',
          name: r.label,
          price: r.amount,
          priceCurrency: 'EUR',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: r.amount,
            priceCurrency: 'EUR',
            unitCode: 'MON',
          },
        })),
    },
    migas(
      ...(parent ? [{ label: parent.short, href: parent.path }] : []),
      { label: s.short, href: s.path },
    ),
  ];
};
