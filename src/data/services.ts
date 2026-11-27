import imgCortesCespedPiscina from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-cesped-cortacesped-piscina.jpeg';
import imgAreaVerdeLineasCorte from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-area-verde-lineas-corte.jpeg';
import imgPatioEstrechoResiduos from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-patio-estrecho-residuos.jpeg';
import imgPovCortePerro from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-cesped-pov-corte-perro.jpeg';
import imgJardinPerros from '@/assets/images/mantencion-de-areas-verdes-y-jardines/jardin-cesped-cortado-perros.jpeg';

import imgDesmalezadoMuroVerde from '@/assets/images/general/desmalezado/desmalezado-malezas-altas-muro-verde.webp';
import imgDesmalezadoPersonaPatio from '@/assets/images/general/desmalezado/desmalezado-persona-patio-hierba-alta.webp';
import imgDesmalezadoMalezasVereda from '@/assets/images/general/desmalezado/desmalezado-malezas-vereda.webp';
import imgDesmalezadoMalezaAltaReja from '@/assets/images/general/desmalezado/desmalezado-maleza-alta-reja.webp';
import imgDesmalezadoPatioMalezasAltas from '@/assets/images/general/desmalezado/desmalezado-patio-malezas-altas.webp';
import imgDesmalezadoHierbaMuroBlanco from '@/assets/images/general/desmalezado/desmalezado-hierba-muro-blanco.webp';
import imgDesmalezadoTerrenoObra from '@/assets/images/general/desmalezado/desmalezado-terreno-obra.webp';

import imgPaisajismoSenderoPiedra from '@/assets/images/paisajismo/paisajismo-sendero-piedra.webp';
import imgPaisajismoRiegoTuberias from '@/assets/images/paisajismo/paisajismo-riego-tuberias.webp';
import imgPaisajismoCespedPiscina from '@/assets/images/paisajismo/paisajismo-cesped-piscina.webp';
import imgPaisajismoCaminosGrava from '@/assets/images/paisajismo/paisajismo-caminos-grava-instalacion.webp';
import imgPaisajismoSenderoGrava from '@/assets/images/paisajismo/paisajismo-sendero-grava-plantas.webp';
import imgPaisajismoArriateFlores from '@/assets/images/paisajismo/paisajismo-arriate-flores.webp';

import imgPodaPalmeraCuerda from '@/assets/images/podas/poda-palmera-altura-cuerda.webp';
import imgPodaArbolCuerdas from '@/assets/images/podas/poda-arbol-cuerdas.webp';
import imgPodaSetoEscalera from '@/assets/images/podas/poda-seto-alto-escalera.webp';
import imgPodaSetoPoste from '@/assets/images/podas/poda-seto-alto-poste.webp';
import imgPosterPalmera from '@/assets/images/podas/video-poda-palmera-poster.webp';

import imgTalaPalmeraSierra from '@/assets/images/tala-de-arboles/tala-palmera-sierra.webp';
import imgTalaRestos from '@/assets/images/tala-de-arboles/tala-restos-arbol-talado.webp';
import { SITE } from '@/data/site';

export type ServicePhoto = {
  src: ImageMetadata;
  alt: string;
};

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: ImageMetadata;
  imageAlt: string;
  gallery: ServicePhoto[];
  includes: string[];
  mainService?: boolean;
  status: 'active';
  faqs?: { q: string; a: string }[];
  relatedSlugs?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'mantencion-de-areas-verdes-y-jardines',
    name: 'Mantención de áreas verdes y jardines',
    shortDescription: `Corte de césped, orillado, fertilización, control de malezas y cuidado de plantas en jardines y áreas verdes de ${SITE.coverage}.`,
    description: `Realizamos la mantención integral de jardines y áreas verdes en ${SITE.coverage}. Nuestro proceso comienza con una evaluación previa, ya sea en terreno o mediante fotografías enviadas por WhatsApp, para entender las necesidades del espacio. Luego coordinamos la fecha y llevamos el equipamiento adecuado: cortadoras, bordeadoras, fertilizantes y herramientas para control de malezas. Ejecutamos el corte de césped, orillado, fertilización y reposición de plantas con cuidado de no dañar especies existentes. Al finalizar, realizamos una limpieza completa del área y retiramos todos los residuos vegetales, dejando el jardín listo para disfrutar.`,
    icon: 'sprout',
    image: imgCortesCespedPiscina,
    imageAlt: 'Césped recién cortado junto a una pileta con terraza',
    gallery: [
      {
        src: imgAreaVerdeLineasCorte,
        alt: 'Área verde con líneas de corte recientes junto a un muro',
      },
      {
        src: imgPatioEstrechoResiduos,
        alt: 'Patio estrecho limpiado durante la mantención',
      },
      {
        src: imgPovCortePerro,
        alt: 'Vista en primera persona cortando el césped con el perro descansando',
      },
      {
        src: imgJardinPerros,
        alt: 'Jardín residencial con césped recién cortado y perros sobre el pasto',
      },
      {
        src: imgCortesCespedPiscina,
        alt: 'Césped cortado en franjas junto a la pileta',
      },
    ],
    includes: [
      'Corte y orillado de césped',
      'Fertilización y control de malezas',
      'Reposición y cuidado de plantas',
      'Retiro de residuos vegetales',
    ],
    mainService: true,
    status: 'active',
    faqs: [
      {
        q: '¿Con qué frecuencia recomiendan la mantención?',
        a: 'Depende del tipo de césped y la estación, pero generalmente cada 2 a 4 semanas en temporada de crecimiento.',
      },
      {
        q: '¿Incluyen el retiro de residuos en el precio?',
        a: 'Sí, el retiro de residuos vegetales está incluido en la cotización.',
      },
      {
        q: '¿Pueden atender condominios y empresas?',
        a: 'Sí, atendemos particulares, condominios y empresas en toda la Región Metropolitana de Santiago.',
      },
    ],
    relatedSlugs: ['desmalezado', 'paisajismo'],
  },
  {
    slug: 'desmalezado',
    name: 'Desmalezado',
    shortDescription: `Limpieza de patios, antejardines y terrenos con eliminación de maleza y retiro de residuos vegetales en ${SITE.coverage}.`,
    description: `Realizamos desmalezado profesional en patios, antejardines, muros, caminos y terrenos en ${SITE.coverage}. El proceso inicia con una evaluación (presencial o por fotos) para dimensionar la maleza y definir la maquinaria adecuada (desbrozadoras, motoguadañas, herramientas manuales). Cortamos y extraemos la maleza desde la raíz, limpiamos muros, canteras y accesos, y retiramos todo el material vegetal según lo acordado. Entregamos el terreno limpio, ordenado y listo para su uso o para una posterior mantención.`,
    icon: 'trees',
    image: imgDesmalezadoMuroVerde,
    imageAlt: 'Maleza alta retirada junto a un muro verde',
    gallery: [
      {
        src: imgDesmalezadoPersonaPatio,
        alt: 'Desmalezado de patio con hierba alta y herramientas',
      },
      {
        src: imgDesmalezadoMalezasVereda,
        alt: 'Maleza alta cortada junto a una reja',
      },
      {
        src: imgDesmalezadoMalezaAltaReja,
        alt: 'Maleza alta en el borde de una vereda',
      },
      {
        src: imgDesmalezadoPatioMalezasAltas,
        alt: 'Patio con maleza alta retirada junto al muro',
      },
      {
        src: imgDesmalezadoHierbaMuroBlanco,
        alt: 'Hierba crecida junto a muro blanco',
      },
      {
        src: imgDesmalezadoTerrenoObra,
        alt: 'Terreno con pala y bolsa de sustrato listo para obra',
      },
    ],
    includes: [
      'Corte y extracción de maleza',
      'Limpieza de muros, caminos y canteras',
      'Retiro de residuos vegetales',
      'Entrega del terreno limpio y ordenado',
    ],
    status: 'active',
    faqs: [
      {
        q: '¿Qué pasa con los residuos después del desmalezado?',
        a: 'Los residuos vegetales se retiran y disponen en puntos autorizados, incluido en el servicio.',
      },
      {
        q: '¿Pueden desmalezar terrenos con pendiente?',
        a: 'Sí, contamos con equipo y personal capacitado para trabajar en terrenos con pendiente y acceso difícil.',
      },
      {
        q: '¿Ofrecen mantención periódica después del desmalezado?',
        a: 'Sí, podemos programar visitas periódicas para control de malezas y mantención del área.',
      },
    ],
    relatedSlugs: ['mantencion-de-areas-verdes-y-jardines', 'paisajismo'],
  },
  {
    slug: 'paisajismo',
    name: 'Paisajismo',
    shortDescription: `Diseño y ejecución de áreas verdes, preparación de suelo, instalación de césped y senderos en ${SITE.coverage}.`,
    description: `Diseñamos y ejecutamos proyectos de paisajismo en ${SITE.coverage}: desde la preparación y nivelación del suelo, instalación de césped en rollos o siembra, creación de senderos y canteras, hasta la plantación de arbustos, gramíneas y árboles ornamentales. Seleccionamos especies según el microclima, exposición solar y uso del espacio. Coordinamos cada etapa para minimizar molestias y entregamos el terreno listo para disfrutar, con riego inicial y recomendaciones de cuidado.`,
    icon: 'pencil-ruler',
    image: imgPaisajismoSenderoPiedra,
    imageAlt: 'Sendero de piedra entre arbustos y gramíneas',
    gallery: [
      {
        src: imgPaisajismoSenderoPiedra,
        alt: 'Sendero de piedra entre arbustos y gramíneas',
      },
      {
        src: imgPaisajismoRiegoTuberias,
        alt: 'Tuberías de riego azul instaladas sobre tierra preparada',
      },
      {
        src: imgPaisajismoCespedPiscina,
        alt: 'Césped verde recién instalado junto a muros y pileta',
      },
      {
        src: imgPaisajismoCaminosGrava,
        alt: 'Caminos de gravilla y canteros de tierra preparados',
      },
      {
        src: imgPaisajismoSenderoGrava,
        alt: 'Sendero de hormigón con cama de grava y plantas',
      },
      {
        src: imgPaisajismoArriateFlores,
        alt: 'Arriate con plantas y flores coloridas',
      },
    ],
    includes: [
      'Preparación y nivelación de suelo',
      'Instalación de césped y plantas',
      'Diseño de canteras y senderos',
      'Limpieza final del área',
    ],
    status: 'active',
    faqs: [
      {
        q: '¿Diseñan el jardín o solo instalan?',
        a: 'Ofrecemos tanto el diseño como la ejecución, adaptándonos a tus ideas o proponiendo opciones según el espacio.',
      },
      {
        q: '¿Qué tipo de césped instalan?',
        a: 'Trabajamos con césped en rollos de especies adaptadas a la zona central de Chile (festuca, ballico, etc.) y también siembra según el caso.',
      },
      {
        q: '¿Incluyen sistema de riego?',
        a: 'La instalación de riego automático se cotiza por separado según el diseño del proyecto.',
      },
    ],
    relatedSlugs: ['mantencion-de-areas-verdes-y-jardines', 'desmalezado'],
  },
  {
    slug: 'podas',
    name: 'Podas',
    shortDescription: `Poda de árboles, palmeras, arbustos y cercos vivos con equipamiento de seguridad en ${SITE.coverage}.`,
    description: `Realizamos podas de formación, mantenimiento y seguridad en árboles, palmeras, arbustos y cercos vivos en ${SITE.coverage}. Evaluamos el estado fitosanitario y la estructura del ejemplar para definir los cortes necesarios. Utilizamos equipamiento de seguridad certificado (arneses, cascos, protección ocular) y técnicas de arboricultura para cortes controlados que preserven la salud del árbol. Al finalizar, limpiamos el área y retiramos los residuos vegetales según lo acordado.`,
    icon: 'scissors',
    image: imgPodaPalmeraCuerda,
    imageAlt: 'Podador en altura podando una palmera con cuerdas de seguridad',
    gallery: [
      {
        src: imgPodaPalmeraCuerda,
        alt: 'Podador en altura podando una palmera con cuerdas de seguridad',
      },
      {
        src: imgPodaArbolCuerdas,
        alt: 'Arborista podando la copa de un árbol alto con cuerda',
      },
      {
        src: imgPodaSetoEscalera,
        alt: 'Jardinero podando un seto alto desde una escalera',
      },
      {
        src: imgPodaSetoPoste,
        alt: 'Operario podando un seto alto junto a un poste',
      },
      {
        src: imgPosterPalmera,
        alt: 'Poda de palmera con motosierra en altura',
      },
    ],
    includes: [
      'Poda de palmeras y árboles en altura',
      'Formación de arbustos y cercos',
      'Uso de equipamiento de seguridad',
      'Limpieza y retiro de residuos vegetales',
    ],
    status: 'active',
    faqs: [
      {
        q: '¿Podan palmeras de gran altura?',
        a: 'Sí, contamos con arboristas certificados y equipo para poda en altura de palmeras y árboles de gran porte.',
      },
      {
        q: '¿La poda incluye retiro de ramas?',
        a: 'Sí, el retiro de residuos vegetales está incluido en la cotización.',
      },
      {
        q: '¿Cuándo es la mejor época para podar?',
        a: 'Depende de la especie; en general, finales de invierno o principios de primavera, pero evaluamos cada caso.',
      },
    ],
    relatedSlugs: ['tala-de-arboles'],
  },
  {
    slug: 'tala-de-arboles',
    name: 'Tala de árboles',
    shortDescription: `Tala y extracción controlada de árboles en casas, patios y terrenos de ${SITE.coverage}.`,
    description: `Realizamos tala y extracción controlada de árboles en ${SITE.coverage}. Previamente evaluamos el árbol, su entorno, riesgos y accesos. Planificamos la dirección de caída y, si el espacio es reducido, desmontamos el árbol por tramos usando técnicas de rigging y poleas. Cortamos con motosierras profesionales, bajamos las secciones de forma segura y retiramos la madera, el follaje y los restos según lo acordado. Dejamos el área limpia y segura.`,
    icon: 'leaf',
    image: imgTalaPalmeraSierra,
    imageAlt: 'Trabajador talando una palmera en una ladera con motosierra',
    gallery: [
      {
        src: imgTalaRestos,
        alt: 'Restos de árbol talado y bolsas de residuos listos para retirar',
      },
    ],
    includes: [
      'Evaluación previa del árbol y del entorno',
      'Corte controlado y bajada por tramos',
      'Limpieza del área de trabajo',
      'Retiro de restos según lo acordado',
    ],
    status: 'active',
    faqs: [
      {
        q: '¿Necesito permiso municipal para talar un árbol?',
        a: 'Depende de la comuna y la especie; te orientamos sobre los trámites y, si corresponde, gestionamos la autorización.',
      },
      {
        q: '¿Qué hacen con la madera?',
        a: 'La madera se corta en trozos manejables y se retira; si el cliente desea conservarla, la dejamos apilada en el lugar.',
      },
      {
        q: '¿Es peligroso talar cerca de la casa?',
        a: 'Tomamos todas las medidas de seguridad: evaluación de riesgos, zona de exclusión, seguros y personal certificado.',
      },
    ],
    relatedSlugs: ['podas'],
  },
];
