import imgCespedNeumaticos from '@/assets/images/paisajismo/cesped-desparejo-neumaticos.jpeg';
import imgCespedRastrillo from '@/assets/images/mantencion-de-areas-verdes-y-jardines/cesped-desparejo-rastrillo.jpeg';
import imgDesmalezadoCaseta from '@/assets/images/desmalezado/desmalezado-malezas-caseta.jpeg';
import imgDesmalezadoMalezas from '@/assets/images/desmalezado/desmalezado-malezas-desbrozadora.jpeg';
import imgDesmalezadoMuro from '@/assets/images/desmalezado/desmalezado-malezas-altas-muro.jpeg';
import imgDesmalezadoResiduos from '@/assets/images/desmalezado/desmalezado-residuos-retirados.jpeg';
import imgJardines from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-area-verde-lineas-corte.jpeg';
import imgLimpiezaCamino from '@/assets/images/desmalezado/limpieza-camino-placas-residuos.jpeg';
import imgMalezasFlores from '@/assets/images/desmalezado/malezas-flores-moradas-muro.jpeg';
import imgMantencionPatio from '@/assets/images/mantencion-de-areas-verdes-y-jardines/mantencion-patio-estrecho-residuos.jpeg';
import imgPaisajismo from '@/assets/images/paisajismo/paisajismo-sendero-piedras.jpeg';
import imgPaisajismoVertical from '@/assets/images/paisajismo/paisajismo-sendero-piedras-vertical.jpeg';
import imgPatioCitrico from '@/assets/images/mantencion-de-areas-verdes-y-jardines/patio-citrico-cesped-arbustos.jpeg';
import imgPatioLateral from '@/assets/images/mantencion-de-areas-verdes-y-jardines/patio-lateral-cesped-seco.jpeg';
import imgPatioMalezas from '@/assets/images/desmalezado/patio-malezas-manguera-enredada.jpeg';
import imgPatioPosterior from '@/assets/images/mantencion-de-areas-verdes-y-jardines/patio-posterior-arboles-cesped.jpeg';
import imgPodaPalmeraPoster from '@/assets/images/podas/video-poda-palmera-poster.jpg';
import imgPodas from '@/assets/images/podas/poda-palmera-motosierra-tronco.jpeg';
import imgPodasAltura from '@/assets/images/podas/poda-palmera-arbolista-altura.jpeg';
import imgResultadoCesped from '@/assets/images/paisajismo/resultado-instalacion-cesped.jpeg';
import imgRollosTrabajador from '@/assets/images/paisajismo/instalacion-cesped-rollos-trabajador.jpeg';
import imgRollosVivienda from '@/assets/images/paisajismo/instalacion-cesped-rollos-vivienda.jpeg';
import imgTala from '@/assets/images/tala-de-arboles/video-poda-tronco-ladera-poster.jpg';
import imgTerrenoAmplio from '@/assets/images/paisajismo/preparacion-terreno-area-amplia.jpeg';
import imgTerrenoPreparado from '@/assets/images/paisajismo/preparacion-terreno-suelo-preparado.jpeg';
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
    image: imgJardines,
    imageAlt: 'Área verde con líneas de corte recientes junto a un muro',
    gallery: [
      {
        src: imgPatioCitrico,
        alt: 'Patio con árbol cítrico y césped',
      },
      {
        src: imgPatioPosterior,
        alt: 'Patio posterior con árboles y césped',
      },
      {
        src: imgCespedRastrillo,
        alt: 'Césped desparejo siendo alisado con rastrillo',
      },
      {
        src: imgPatioLateral,
        alt: 'Patio lateral con césped seco',
      },
      {
        src: imgMantencionPatio,
        alt: 'Patio estrecho durante la mantención',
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
    image: imgDesmalezadoResiduos,
    imageAlt: 'Residuos vegetales retirados tras la limpieza',
    gallery: [
      {
        src: imgDesmalezadoMalezas,
        alt: 'Desbroce de maleza junto a una caseta',
      },
      {
        src: imgDesmalezadoMuro,
        alt: 'Maleza alta junto a un muro',
      },
      {
        src: imgDesmalezadoCaseta,
        alt: 'Terreno con maleza junto a una caseta',
      },
      {
        src: imgLimpiezaCamino,
        alt: 'Camino limpio con placas y residuos retirados',
      },
      {
        src: imgMalezasFlores,
        alt: 'Maleza con flores moradas junto a un muro',
      },
      {
        src: imgPatioMalezas,
        alt: 'Patio con maleza y manguera en el suelo',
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
    image: imgPaisajismo,
    imageAlt: 'Sendero de piedras entre arbustos y gramíneas',
    gallery: [
      {
        src: imgPaisajismoVertical,
        alt: 'Sendero de piedras visto en formato vertical',
      },
      {
        src: imgTerrenoPreparado,
        alt: 'Terreno rastrillado y preparado con pala y sustrato',
      },
      {
        src: imgTerrenoAmplio,
        alt: 'Área amplia de terreno preparada para paisajismo',
      },
      {
        src: imgRollosVivienda,
        alt: 'Rollos de césped apilados junto a una vivienda',
      },
      {
        src: imgRollosTrabajador,
        alt: 'Trabajador acomodando rollos de césped en un patio',
      },
      {
        src: imgCespedNeumaticos,
        alt: 'Césped desparejo con marcas de neumáticos',
      },
      {
        src: imgResultadoCesped,
        alt: 'Césped recién instalado junto a un muro',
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
    image: imgPodas,
    imageAlt: 'Podador cortando el tronco de una palmera con motosierra',
    gallery: [
      {
        src: imgPodasAltura,
        alt: 'Trabajador arborizado en una palmera con equipo de seguridad',
      },
      {
        src: imgPodaPalmeraPoster,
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
    image: imgTala,
    imageAlt: 'Tronco de palmera derribado en una ladera siendo cortado',
    gallery: [],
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
