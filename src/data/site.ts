import logoSymbol from '@/assets/icons/logo-lignum-symbol.png';

export type NavigationLink = {
  label: string;
  href: string;
};

export type SiteConfig = {
  /** Dominio canónico público del sitio (producción). */
  url: string;
  name: string;
  legalName: string;
  description: string;
  tagline: string;
  locale: string;
  currency: string;
  /** Teléfono en formato internacional. Confirmado por el cliente. */
  phone: string;
  /** WhatsApp en formato internacional (solo dígitos). Confirmado por el cliente. */
  whatsappNumber: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  hours: {
    days: string;
    range: string;
  };
  coverage: string;
  /** Comunas oficiales de la Región Metropolitana cubiertas por el servicio. */
  coverageCommunes: readonly string[];
  navigation: NavigationLink[];
  logo: {
    path: string;
    alt: string;
    width: number;
    height: number;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  themeColor: string;
  ogImage: string;
  brandLabel: string;
};

/**
 * En CI/Cloudflare Pages la URL se puede inyectar con `SITE_URL`.
 * `process` solo se lee en tiempo de build y se protege con `typeof`
 * porque este módulo también puede evaluarse en contextos de navegador.
 */
const envUrl = typeof process !== 'undefined' ? process.env.SITE_URL : undefined;

/** 52 comunas oficiales de la Región Metropolitana de Santiago, ordenadas alfabéticamente. */
export const coverageCommunes = [
  'Alhué',
  'Buin',
  'Calera de Tango',
  'Cerrillos',
  'Cerro Navia',
  'Colina',
  'Conchalí',
  'Curacaví',
  'El Bosque',
  'El Monte',
  'Estación Central',
  'Huechuraba',
  'Independencia',
  'Isla de Maipo',
  'La Cisterna',
  'La Florida',
  'La Granja',
  'La Pintana',
  'La Reina',
  'Lampa',
  'Las Condes',
  'Lo Barnechea',
  'Lo Espejo',
  'Lo Prado',
  'Macul',
  'Maipú',
  'María Pinto',
  'Melipilla',
  'Ñuñoa',
  'Padre Hurtado',
  'Paine',
  'Pedro Aguirre Cerda',
  'Peñaflor',
  'Peñalolén',
  'Pirque',
  'Providencia',
  'Pudahuel',
  'Puente Alto',
  'Quilicura',
  'Quinta Normal',
  'Recoleta',
  'Renca',
  'San Bernardo',
  'San Joaquín',
  'San José de Maipo',
  'San Miguel',
  'San Pedro',
  'San Ramón',
  'Santiago',
  'Talagante',
  'Tiltil',
  'Vitacura',
] as const;

export const SITE = {
  url: envUrl ?? 'https://lignumltda.cl',
  name: 'Lignum',
  legalName: 'Construcción y Mantenciones de Espacios Verdes Limitada',
  description:
    'Construcción y mantención de áreas verdes en la Región Metropolitana y sus alrededores. Paisajismo, desmalezado, podas y tala de árboles con cotización clara.',
  tagline: 'Construcción y mantención de espacios verdes.',
  locale: 'es-CL',
  currency: 'CLP',
  phone: '+56 9 9582 0797',
  whatsappNumber: '56995820797',
  instagram: '@lignum_ltda',
  instagramUrl: 'https://www.instagram.com/lignum_ltda',
  email: 'lignum.ltda@gmail.com',
  hours: {
    days: 'Lunes a Domingo',
    range: '08:00 - 19:00',
  },
  coverage: 'la Región Metropolitana de Santiago',
  coverageCommunes,
  navigation: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Trabajos', href: '/trabajos' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Contacto', href: '/contacto' },
  ],
  logo: {
    path: logoSymbol.src,
    alt: 'Logotipo de Lignum',
    width: logoSymbol.width,
    height: logoSymbol.height,
  },
  colors: {
    primary: '#2F5C2D',
    secondary: '#1F321F',
    accent: '#7FA87C',
    background: '#F5F5F2',
    text: '#1A1916',
  },
  themeColor: '#162318',
  ogImage: '/og-image.jpg',
  brandLabel: 'Lignum',
} satisfies SiteConfig;
