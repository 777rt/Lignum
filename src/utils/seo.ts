/**
 * Utilidades reutilizables para SEO técnico.
 *
 * La mayor parte funciona de forma declarativa desde MainLayout; estas
 * funciones concentran la lógica de títulos, canonicals y JSON-LD.
 */

import { SITE, coverageCommunes } from '@/data/site';
import type { Service } from '@/data/services';
import { withBase } from '@/utils/links';

export type JsonLd = Record<string, unknown>;

/**
 * Marcador con el que el proyecto señala el contenido que la empresa todavía
 * no ha confirmado. Todo texto que lo contenga es un borrador: no debe
 * publicarse en el HTML ni en los metadatos.
 */
export const MARCADOR_PENDIENTE = '(PLACEHOLDER)';

/** true si el texto sigue pendiente de confirmación por la empresa. */
export function estaPendiente(texto: string): boolean {
  return texto.includes(MARCADOR_PENDIENTE);
}

/** Genera el <title> con separador de marca. */
export function buildPageTitle(title: string, includeSuffix = true): string {
  return includeSuffix ? `${title} | ${SITE.name}` : title;
}

/**
 * Resuelve la metadescripción de una página.
 *
 * Nunca devuelve un borrador: si la descripción (propia o por defecto)
 * sigue marcada como pendiente, se devuelve una cadena vacía y la página se
 * publica sin metadescripción en lugar de publicar el marcador. En cuanto la
 * empresa confirme el texto, vuelve a emitirse sin tocar nada más.
 */
export function buildMetaDescription(description: string | undefined, fallback: string): string {
  const candidata = description ?? fallback;
  return estaPendiente(candidata) ? '' : candidata;
}

/** URL canónica absoluta a partir de una ruta interna, siempre con barra final. */
export function buildCanonicalURL(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const conBarra = clean.endsWith('/') ? clean : `${clean}/`;
  return new URL(withBase(conBarra), SITE.url).toString();
}

/** URL absoluta de un asset interno, respetando el base path del sitio. */
function buildAssetURL(path: string): string {
  return new URL(withBase(path), SITE.url).toString();
}

/** Entradas de `areaServed`: las 52 comunas de la RM y la región completa. */
type AreaServed = {
  '@type': 'City' | 'AdministrativeArea';
  name: string;
  addressCountry: 'CL';
}[];

function buildCoverageAreaServed(): AreaServed {
  return [
    ...coverageCommunes.map<AreaServed[number]>((name) => ({
      '@type': 'City',
      name,
      addressCountry: 'CL',
    })),
    {
      '@type': 'AdministrativeArea',
      name: 'Región Metropolitana de Santiago',
      addressCountry: 'CL',
    },
  ];
}

/** Schema.org: Organización. */
export function buildOrganizationSchema(): JsonLd {
  const siteUrl = buildCanonicalURL('/');
  const organizationId = `${siteUrl}#organization`;

  return {
    '@context': 'https://schema.org',
    '@id': organizationId,
    '@type': 'Organization',
    name: SITE.name,
    legalName: SITE.legalName,
    url: siteUrl,
    logo: buildAssetURL(SITE.logo.path),
    email: SITE.email,
    sameAs: [SITE.instagramUrl],
    areaServed: buildCoverageAreaServed(),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      contactType: 'customer service',
      areaServed: 'Región Metropolitana de Santiago',
      availableLanguage: ['es'],
    },
  };
}

/** Schema.org: WebSite (con SearchAction deshabilitado, sitio sin buscador). */
export function buildWebSiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: buildCanonicalURL('/'),
    inLanguage: SITE.locale,
  };
}

/** Horario de apertura validado, listo para Schema.org. */
type Horario = {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: string[];
  opens: string;
  closes: string;
};

/** Convierte un rango "HH:MM - HH:MM" en apertura y cierre, o null si no es válido. */
function parseHours(rango: string): [string, string] | null {
  const partes = rango.split('-').map((parte) => parte.trim());
  if (partes.length !== 2) return null;
  const patron = /^\d{2}:\d{2}$/;
  if (!patron.test(partes[0]) || !patron.test(partes[1])) return null;
  return [partes[0], partes[1]];
}

/**
 * Schema.org: Negocio local (base para SEO local en Santiago).
 *
 * Solo se declaran datos que la empresa haya confirmado: los horarios salen
 * de `SITE.hours` (única fuente) y se omiten las tarifas y las coordenadas,
 * que serían datos inventados.
 */
export function buildLocalBusinessSchema(): JsonLd {
  const horarios: Horario[] = [];
  const horas = parseHours(SITE.hours.range);

  if (horas) {
    const [opens, closes] = horas;
    horarios.push({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens,
      closes,
    });
  }

  const siteUrl = buildCanonicalURL('/');
  const businessId = `${siteUrl}#business`;

  // Usar una fotografía real de trabajo (og-image.jpg) en lugar del logo si está disponible
  const workImageUrl = new URL(withBase('/og-image.jpg'), SITE.url).toString();

  return {
    '@context': 'https://schema.org',
    '@id': businessId,
    // Tipos coherentes con el negocio real: jardinería/paisajismo y mantenimiento de espacios verdes.
    '@type': ['LocalBusiness', 'LandscapingBusiness', 'HomeAndConstructionBusiness'],
    name: SITE.name,
    legalName: SITE.legalName,
    image: workImageUrl,
    url: siteUrl,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Región Metropolitana',
      addressCountry: 'CL',
    },
    areaServed: buildCoverageAreaServed(),
    openingHoursSpecification: horarios,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      contactType: 'customer service',
      areaServed: 'Región Metropolitana de Santiago',
      availableLanguage: ['es'],
    },
  };
}

/** Schema.org: servicio individual. */
export function buildServiceSchema(service: Service): JsonLd {
  const siteUrl = buildCanonicalURL('/');
  const businessId = `${siteUrl}#business`;
  const serviceUrl = buildCanonicalURL(`/servicios/${service.slug}`);
  const serviceId = `${serviceUrl}#service`;

  return {
    '@context': 'https://schema.org',
    '@id': serviceId,
    '@type': 'Service',
    name: service.name,
    description: service.description,
    serviceType: service.name,
    url: serviceUrl,
    provider: {
      '@id': businessId,
    },
    areaServed: buildCoverageAreaServed(),
  };
}

/** Pregunta y respuesta de una ficha de servicio. */
type ServiceFAQ = NonNullable<Service['faqs']>[number];

/** Schema.org: preguntas frecuentes (FAQPage). */
type FAQPageSchema = {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: {
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }[];
};

/**
 * Schema.org: FAQPage a partir de las preguntas frecuentes de una ficha.
 *
 * Devuelve null si no hay preguntas válidas (vacías o marcadas como borrador)
 * para no inyectar JSON-LD vacío ni publicar texto pendiente de confirmación.
 */
export function buildFAQPageSchema(faqs: ServiceFAQ[] | null | undefined): FAQPageSchema | null {
  const mainEntity = (faqs ?? [])
    .map((faq) => ({ q: faq.q.trim(), a: faq.a.trim() }))
    .filter(({ q, a }) => q.length > 0 && a.length > 0 && !estaPendiente(q) && !estaPendiente(a))
    .map(({ q, a }) => ({
      '@type': 'Question' as const,
      name: q,
      acceptedAnswer: {
        '@type': 'Answer' as const,
        text: a,
      },
    }));

  if (mainEntity.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity,
  };
}

/** Schema.org: migas de pan. */
export function buildBreadcrumbSchema(crumbs: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: buildCanonicalURL(crumb.path),
    })),
  };
}
