import imgCortesCespedPiscina from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-cesped-cortacesped-piscina.jpeg';
import imgAreaVerdeLineasCorte from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-area-verde-lineas-corte.jpeg';
import imgCanteraLimpia from '@/assets/images/mantencion-de-areas-verdes-y-jardines/jardineria-cantera-limpia-clivo.jpeg';
import imgCanteraEstrelicias from '@/assets/images/mantencion-de-areas-verdes-y-jardines/jardineria-limpieza-cantera-estrelicias.jpeg';
import imgLogoArboles from '@/assets/images/mantencion-de-areas-verdes-y-jardines/marca-logo-arboles-negro.webp';
import imgJardinPiscinaMontanas from '@/assets/images/mantencion-de-areas-verdes-y-jardines/jardin-residencial-piscina-montanas.jpeg';
import imgJardinCespedPerros from '@/assets/images/mantencion-de-areas-verdes-y-jardines/jardin-cesped-cortado-perros.jpeg';

import imgDesmalezadoPersonaPatio from '@/assets/images/desmalezado/desmalezado-persona-patio-hierba-alta.webp';
import imgDesmalezadoMuroVerde from '@/assets/images/desmalezado/desmalezado-malezas-altas-muro-verde.webp';
import imgDesmalezadoPatioHierbaCortada from '@/assets/images/desmalezado/desmalezado-patio-hierba-cortada.webp';
import imgDesmalezadoMalezasVereda from '@/assets/images/desmalezado/desmalezado-malezas-vereda.webp';

import imgPaisajismoSenderoPiedra from '@/assets/images/paisajismo/paisajismo-sendero-piedra.webp';
import imgPaisajismoSenderoGravaTerminado from '@/assets/images/paisajismo/paisajismo-sendero-grava-terminado.webp';
import imgPaisajismoSueloArbustos from '@/assets/images/paisajismo/paisajismo-suelo-preparado-arbustos.webp';
import imgPaisajismoResultadoCesped from '@/assets/images/paisajismo/resultado-instalacion-cesped.jpeg';
import imgPaisajismoPreparacionTerreno from '@/assets/images/paisajismo/preparacion-terreno-suelo-preparado.jpeg';
import imgPaisajismoCespedVivienda from '@/assets/images/paisajismo/instalacion-cesped-rollos-vivienda.jpeg';
import imgPaisajismoCespedPatio from '@/assets/images/paisajismo/instalacion-cesped-rollos-patio.jpeg';

import imgPodaPalmeraSeguridad from '@/assets/images/podas/poda-palmera-seguridad.webp';
import imgPodaPalmeraCuerda from '@/assets/images/podas/poda-palmera-altura-cuerda.webp';
import imgPodaPalmeraArbolista from '@/assets/images/podas/poda-palmera-arbolista-altura.jpeg';
import imgPodaSetoEscalera from '@/assets/images/podas/poda-seto-alto-escalera.webp';
import imgPodaSetoPoste from '@/assets/images/podas/poda-seto-alto-poste.webp';
import imgPodaArbolAltura from '@/assets/images/podas/poda-arbol-altura.webp';
import imgPosterPodaPalmeraAltura from '@/assets/images/podas/poda-palmera-altura-poster.webp';
import videoPodaRamasMotosierra from '@/assets/videos/tala-de-arboles/poda-ramas-motosierra.mp4';
import videoPodaPalmeraAltura from '@/assets/videos/podas/poda-palmera-altura.mp4';
import videoPodaEucalipto from '@/assets/videos/podas/poda-eucalipto-pov.mp4';

import imgTalaPalmeraSierra from '@/assets/images/tala-de-arboles/tala-palmera-sierra.webp';
import imgTalaTroncoPoster from '@/assets/images/tala-de-arboles/video-poda-tronco-ladera-poster.webp';
import videoTalaPalmera from '@/assets/videos/tala-de-arboles/poda-palmera.mp4';
import videoTalaTronco from '@/assets/videos/tala-de-arboles/poda-tronco-ladera.mp4';
import { SITE } from '@/data/site';

export const MANTENCION_IMAGES: ImageMetadata[] = [
  imgCortesCespedPiscina,
  imgAreaVerdeLineasCorte,
  imgCanteraLimpia,
  imgCanteraEstrelicias,
  imgLogoArboles,
  imgJardinPiscinaMontanas,
  imgJardinCespedPerros,
];

export type ServicePhoto = {
  src: ImageMetadata;
  alt: string;
};

export type ServiceVideo = {
  src: string;
  poster?: ImageMetadata;
  orientation?: 'portrait' | 'landscape';
  title: string;
  description: string;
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
  videos?: ServiceVideo[];
  includeImageInGallery?: boolean;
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
    imageAlt: 'Césped cortado en franjas junto a la pileta',
    includeImageInGallery: false,
    gallery: [
      {
        src: imgAreaVerdeLineasCorte,
        alt: 'Área verde con líneas de corte recientes junto a un muro',
      },
      {
        src: imgCanteraLimpia,
        alt: 'Cantera limpia con clivias y pasto recortado',
      },
      {
        src: imgCanteraEstrelicias,
        alt: 'Cantera de estrelicias con tierra nueva tras la limpieza',
      },
      {
        src: imgLogoArboles,
        alt: 'Marca de Lignum sobre fondo con árboles',
      },
      {
        src: imgJardinPiscinaMontanas,
        alt: 'Jardín residencial con piscina y vista a las montañas',
      },
      {
        src: imgJardinCespedPerros,
        alt: 'Jardín con césped cortado y perros',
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
    image: imgDesmalezadoPersonaPatio,
    imageAlt: 'Desmalezado de patio con hierba alta y herramientas',
    includeImageInGallery: false,
    gallery: [
      {
        src: imgDesmalezadoMuroVerde,
        alt: 'Maleza alta retirada junto a un muro verde',
      },
      {
        src: imgDesmalezadoPatioHierbaCortada,
        alt: 'Patio con hierba recién cortada y herramientas de desmalezado',
      },
      {
        src: imgDesmalezadoMalezasVereda,
        alt: 'Maleza alta cortada junto a una reja',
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
    includeImageInGallery: false,
    gallery: [
      {
        src: imgPaisajismoResultadoCesped,
        alt: 'Resultado de la instalación de césped en rollos',
      },
      {
        src: imgPaisajismoSenderoGravaTerminado,
        alt: 'Sendero de grava terminado entre canteros',
      },
      {
        src: imgPaisajismoPreparacionTerreno,
        alt: 'Preparación y nivelación del terreno para paisajismo',
      },
      {
        src: imgPaisajismoSueloArbustos,
        alt: 'Suelo preparado con arbustos listos para plantar',
      },
      {
        src: imgPaisajismoCespedVivienda,
        alt: 'Instalación de césped en rollos junto a una vivienda',
      },
      {
        src: imgPaisajismoCespedPatio,
        alt: 'Instalación de césped en rollos en un patio',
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
    image: imgPodaPalmeraSeguridad,
    imageAlt: 'Arborista con equipo de seguridad podando una palmera',
    includeImageInGallery: false,
    gallery: [
      {
        src: imgPodaPalmeraCuerda,
        alt: 'Podador en altura podando una palmera con cuerdas de seguridad',
      },
      {
        src: imgPodaPalmeraArbolista,
        alt: 'Arborista trabajando en la altura de una palmera',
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
        src: imgPodaArbolAltura,
        alt: 'Poda de árbol en altura con equipo de seguridad',
      },
      {
        src: imgPosterPodaPalmeraAltura,
        alt: 'Fotograma de poda de palmera en altura',
      },
    ],
    videos: [
      {
        src: videoPodaRamasMotosierra,
        poster: imgPodaArbolAltura,
        orientation: 'portrait',
        title: 'Poda de ramas con motosierra',
        description: 'Trabajo de poda de ramas con motosierra.',
      },
      {
        src: videoPodaEucalipto,
        poster: imgPodaPalmeraCuerda,
        orientation: 'portrait',
        title: 'Poda de eucalipto',
        description: 'Poda de eucalipto en primera persona.',
      },
      {
        src: videoPodaPalmeraAltura,
        poster: imgPosterPodaPalmeraAltura,
        orientation: 'portrait',
        title: 'Poda de palmera en altura',
        description:
          'Arborista trabajando en la copa de una palmera alta con equipo de seguridad y cuerdas.',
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
    includeImageInGallery: false,
    gallery: [
      {
        src: imgTalaTroncoPoster,
        alt: 'Corte de tronco de palmera en una ladera',
      },
    ],
    videos: [
      {
        src: videoTalaPalmera,
        poster: imgTalaPalmeraSierra,
        orientation: 'landscape',
        title: 'Tala de palmera',
        description: 'Corte de palmera con motosierra.',
      },
      {
        src: videoTalaTronco,
        poster: imgTalaTroncoPoster,
        orientation: 'landscape',
        title: 'Corte de tronco en pendiente',
        description: 'Corte con motosierra de un tronco de palmera derribado en una ladera.',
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
