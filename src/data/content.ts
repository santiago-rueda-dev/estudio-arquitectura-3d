export type SectionId =
  | 'exterior'
  | 'overview'
  | 'proyectos'
  | 'contacto'
  | 'nosotros'
  | 'servicios';

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  year: string;
  type: 'Residencial' | 'Cultural' | 'Corporativo' | 'Uso Mixto';
  area: string;
  status: string;
  leadArchitect: string;
  materials: string[];
  summary: string;
  description: string[];
  coverImage: string;
  gallery: {
    url: string;
    caption: string;
  }[];
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  credentials: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}

export const STUDIO_INFO = {
  name: 'Estudio Arquitectura',
  tagline: 'Materia, luz y silencio espacial',
  location: 'Ciudad de México · Madrid',
  address: 'Calle Colima 248, Col. Roma Norte, Cuauhtémoc, 06700 Ciudad de México',
  hours: 'Lunes a viernes · 09:30 — 18:30 h',
  email: 'hola@estudioarquitectura.mx',
  phone: '+52 55 4162 8890',
  whatsapp: 'https://wa.me/525541628890',
  whatsappDisplay: '+52 55 4162 8890',
  socials: [
    { label: 'Instagram', handle: '@estudio.arquitectura', href: 'https://instagram.com' },
    { label: 'ArchDaily', handle: 'Estudio Arquitectura', href: 'https://archdaily.com' },
    { label: 'LinkedIn', handle: 'Estudio Arquitectura MX', href: 'https://linkedin.com' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'casa-bruma',
    title: 'Casa Bruma',
    location: 'Valle de Bravo, México',
    year: '2025',
    type: 'Residencial',
    area: '540 m²',
    status: 'Obra construida',
    leadArchitect: 'Arq. Valeria Mendoza & Arq. Mateo Cárdenas',
    materials: ['Concreto aparente pigmentado', 'Roble europeo', 'Basalto negro', 'Vidrio bajo emisivo'],
    summary:
      'Residencia en voladizo suspendida entre pinos y neblina matinal, articulada alrededor de un espejo de agua que duplica la luz del atardecer.',
    description: [
      'Emplazada sobre una pendiente boscosa en Valle de Bravo, Casa Bruma parte de una premisa estructural clara: tocar el terreno lo mínimo indispensable para preservar la escorrentía natural y la vegetación de oyameles existente.',
      'Dos volúmenes ortogonales de concreto aparente dialogan entre sí. El basamento alberga las áreas de convivencia abiertas hacia un espejo de agua de basalto, mientras el cuerpo superior se proyecta cuatro metros en voladizo sobre la ladera, enmarcando el horizonte montañoso.',
      'El interior sustituye la ornamentación por la calidez táctil de la madera de roble en plafones y mobiliario fijo, permitiendo que la luz dorada del poniente transforme los muros minerales a lo largo del día.',
    ],
    coverImage: '/src/assets/images/proj_casa_bruma_1795024234753.jpg',
    gallery: [
      {
        url: '/src/assets/images/proj_casa_bruma_1795024234753.jpg',
        caption: 'Fachada sur al atardecer con volumen superior en voladizo y espejo de agua.',
      },
      {
        url: '/src/assets/images/proj_oficinas_monolito_1795024237633.jpg',
        caption: 'Detalle de circulación interior con escalera escultórica de roble.',
      },
      {
        url: '/src/assets/images/proj_casa_mirador_1795024237202.jpg',
        caption: 'Relación entre la estancia principal y el paisaje exterior.',
      },
    ],
  },
  {
    id: 'pabellon-alba',
    title: 'Pabellón Alba',
    location: 'Oaxaca de Juárez, México',
    year: '2024',
    type: 'Cultural',
    area: '1,180 m²',
    status: 'Obra construida',
    leadArchitect: 'Arq. Valeria Mendoza',
    materials: ['Tierra compactada', 'Piedra travertino', 'Concreto arena', 'Acero corten'],
    summary:
      'Recinto cultural y galería abierta construida con muros de tierra compactada y travertino local que celebran la geometría de la sombra.',
    description: [
      'Concebido como un espacio contemplativo para exhibiciones de escultura contemporánea y encuentros comunitarios, Pabellón Alba reinterpreta el patio oaxaqueño tradicional mediante planos minerales puros.',
      'Una pérgola lineal de concreto pigmentado ordena el recorrido perimetral y proyecta sombras cambiantes sobre un patio central dominado por un estanque sereno y flora xerófila endémica.',
      'La ausencia de climatización artificial se resuelve mediante muros térmicos de gran inercia y ventilación cruzada continua.',
    ],
    coverImage: '/src/assets/images/proj_pabellon_alba_1795024235417.jpg',
    gallery: [
      {
        url: '/src/assets/images/proj_pabellon_alba_1795024235417.jpg',
        caption: 'Patio central y galería porticada bajo la luz rasante de la tarde.',
      },
      {
        url: '/src/assets/images/proj_casa_bruma_1795024234753.jpg',
        caption: 'Encuentro entre lámina de agua y planos de concreto.',
      },
    ],
  },
  {
    id: 'edificio-terracota',
    title: 'Edificio Terracota',
    location: 'Ciudad de México, México',
    year: '2024',
    type: 'Uso Mixto',
    area: '2,450 m²',
    status: 'Obra construida',
    leadArchitect: 'Arq. Mateo Cárdenas',
    materials: ['Concreto enduelado cálido', 'Celosía de cedro rojo', 'Herrería negra mate'],
    summary:
      'Vivienda plurifamiliar y planta baja comercial permeable que integra terrazas arboladas y celosías móviles de madera a la vida barrial.',
    description: [
      'Ubicado en una esquina arbolada de la colonia Condesa, Edificio Terracota propone una densidad amable que dialoga con la escala peatonal mediante una planta baja completamente acristalada destinada a café y librería de diseño.',
      'En los tres niveles superiores, seis residencias se abren a terrazas profundas plantadas con olivos, mientras una piel de listones verticales de cedro regula la incidencia solar y la privacidad desde la calle.',
      'El concreto colado con cimbra de madera conserva las vetas orgánicas de la duela, suavizando la presencia urbana del edificio.',
    ],
    coverImage: '/src/assets/images/proj_edificio_terracota_1795024236932.jpg',
    gallery: [
      {
        url: '/src/assets/images/proj_edificio_terracota_1795024236932.jpg',
        caption: 'Fachada principal con terrazas ajardinadas y planta baja activa.',
      },
      {
        url: '/src/assets/images/proj_oficinas_monolito_1795024237633.jpg',
        caption: 'Espacio interior de doble altura iluminado cenitalmente.',
      },
    ],
  },
  {
    id: 'casa-mirador',
    title: 'Casa Mirador',
    location: 'Mendoza, Argentina',
    year: '2023',
    type: 'Residencial',
    area: '410 m²',
    status: 'Obra construida',
    leadArchitect: 'Arq. Sofía Salgado & Arq. Mateo Cárdenas',
    materials: ['Piedra andina', 'Concreto visto', 'Carpintería de acero anodizado', 'Nogal'],
    summary:
      'Cubierta horizontal ligera posada sobre muros de piedra seca que enmarca el ocaso sobre la cordillera de los Andes.',
    description: [
      'En las estribaciones áridas de Mendoza, Casa Mirador adopta una silueta horizontal contenida para resistir los vientos de altura y fundirse con la topografía pedregosa.',
      'Muros portantes de mampostería de piedra local sostienen una losa plana de concreto que vuela sobre la terraza exterior, generando un umbral de sombra indispensable durante el verano.',
      'Al caer el sol, los ventanales corredizos desaparecen dentro de los muros de piedra, unificando la sala y el mirador frente a la cordillera.',
    ],
    coverImage: '/src/assets/images/proj_casa_mirador_1795024237202.jpg',
    gallery: [
      {
        url: '/src/assets/images/proj_casa_mirador_1795024237202.jpg',
        caption: 'Vista oeste desde la terraza de piedra al caer la tarde.',
      },
      {
        url: '/src/assets/images/proj_pabellon_alba_1795024235417.jpg',
        caption: 'Materialidad pétrea y transición hacia el paisaje árido.',
      },
    ],
  },
  {
    id: 'oficinas-monolito',
    title: 'Oficinas Monolito',
    location: 'Madrid, España',
    year: '2023',
    type: 'Corporativo',
    area: '680 m²',
    status: 'Obra construida',
    leadArchitect: 'Arq. Valeria Mendoza & Arq. Sofía Salgado',
    materials: ['Concreto arquitectónico gris', 'Madera de roble macizo', 'Travertino romano', 'Vidrio templado'],
    summary:
      'Rehabilitación de nave industrial convertida en estudio creativo de doble altura con lucernario continuo y mesa central de travertino.',
    description: [
      'El proyecto transforma un antiguo almacén entre medianeras en un atelier luminoso para un colectivo de diseño e ingeniería.',
      'La intervención libera el núcleo central en doble altura bajo un gran lucernario norte, garantizando luz natural homogénea sin deslumbramientos durante toda la jornada laboral.',
      'Una escalera en voladizo de peldaños macizos de roble conecta la zona operativa con el mezanine de reuniones, mientras un patio interior ajardinado aporta frescura vegetal.',
    ],
    coverImage: '/src/assets/images/proj_oficinas_monolito_1795024237633.jpg',
    gallery: [
      {
        url: '/src/assets/images/proj_oficinas_monolito_1795024237633.jpg',
        caption: 'Atrio principal de doble altura con lucernario y escalera flotante.',
      },
      {
        url: '/src/assets/images/proj_edificio_terracota_1795024236932.jpg',
        caption: 'Integración de carpinterías de madera y vegetación interior.',
      },
    ],
  },
  {
    id: 'refugio-costa',
    title: 'Refugio Costa',
    location: 'Punta del Este, Uruguay',
    year: '2025',
    type: 'Residencial',
    area: '320 m²',
    status: 'Obra construida',
    leadArchitect: 'Arq. Mateo Cárdenas',
    materials: ['Lapacho envejecido', 'Concreto blanco', 'Vidrio laminado marino'],
    summary:
      'Vivienda costera elevada sobre pilotes discretos entre dunas vivas, revestida en listones de madera que envejecen con la brisa atlántica.',
    description: [
      'Diseñada como un refugio estacional frente al Atlántico, la casa se eleva ligeramente sobre el cordón de dunas para permitir el libre desplazamiento de la arena y la vegetación costera.',
      'Su envolvente exterior de listones de lapacho sin barnices adquiere con el salitre una pátina plateada que dialoga con la chimenea monolítica de concreto.',
      'Dos amplias terrazas en lados opuestos permiten habitar el exterior a resguardo de los vientos predominantes en cualquier época del año.',
    ],
    coverImage: '/src/assets/images/proj_refugio_costa_1795024238363.jpg',
    gallery: [
      {
        url: '/src/assets/images/proj_refugio_costa_1795024238363.jpg',
        caption: 'Cubierta sobre dunas y deck de madera hacia el océano.',
      },
      {
        url: '/src/assets/images/proj_casa_mirador_1795024237202.jpg',
        caption: 'Apertura panorámica del estar principal en el crepúsculo.',
      },
    ],
  },
];

export const ABOUT_CONTENT = {
  headline: 'Arquitectura silenciosa arraigada al lugar y a la luz natural.',
  lead: 'Fundado en 2016, Estudio Arquitectura es una práctica multidisciplinaria dedicada al diseño residencial, cultural y de interiores contemporáneos entre Ciudad de México y Madrid.',
  philosophy: [
    'Entendemos cada proyecto como una respuesta precisa a su geografía, clima y cultura constructiva. Trabajamos con un repertorio honesto de materiales minerales y maderas nobles que ganan carácter con el paso del tiempo.',
    'Antes de trazar una línea, estudiamos el recorrido del sol, la dirección del viento y las proporciones humanas de habitar el espacio. Creemos en la precisión técnica como vehículo para la serenidad cotidiana.',
  ],
  metrics: [
    { label: 'Años de práctica', value: '10' },
    { label: 'Obras construidas', value: '38' },
    { label: 'Superficie proyectada', value: '42,500 m²' },
    { label: 'Premios internacionales', value: '14' },
  ],
  team: [
    {
      name: 'Valeria Mendoza',
      role: 'Socia Fundadora · Dirección de Diseño',
      credentials: 'Arquitecta por la UNAM · Máster en Proyectos Arquitectónicos, ETSAM Madrid',
      bio: 'Lidera la conceptualización espacial y el diálogo material de cada encargo, con especial enfoque en vivienda unifamiliar y recintos culturales.',
    },
    {
      name: 'Mateo Cárdenas',
      role: 'Socio Fundador · Arquitectura y Estructura',
      credentials: 'Arquitecto por el ITESO · Especialista en Tectónica y Concreto Arquitectónico',
      bio: 'Coordina la resolución constructiva, el detalle tectónico y las colaboraciones con ingenierías estructurales y talleres artesanales.',
    },
    {
      name: 'Sofía Salgado',
      role: 'Directora de Interiorismo y Mobiliario',
      credentials: 'Diseñadora Industrial y de Interiores · Milán / Ciudad de México',
      bio: 'Encargada de la curaduría lumínica, acabados interiores, carpintería fija y piezas de mobiliario diseñadas a medida para cada obra.',
    },
  ] as TeamMember[],
  milestones: [
    {
      year: '2016',
      title: 'Apertura del estudio en Roma Norte',
      detail: 'Inicio de la práctica con los primeros encargos residenciales y pabellones efímeros.',
    },
    {
      year: '2020',
      title: 'Mención Honorífica Bienal Iberoamericana',
      detail: 'Reconocimiento por la integración paisajística y eficiencia pasiva en vivienda rural.',
    },
    {
      year: '2023',
      title: 'Estudio satélite en Madrid',
      detail: 'Expansión de proyectos corporativos y rehabilitación patrimonial en Europa.',
    },
    {
      year: '2025',
      title: 'Finalistas Premio Obra del Año',
      detail: 'Casa Bruma y Pabellón Alba seleccionados entre las mejores obras contemporáneas de la región.',
    },
  ] as MilestoneItem[],
};

export const SERVICES_CONTENT = {
  headline: 'Acompañamiento integral desde el primer trazo hasta la entrega de llaves.',
  intro: 'Cada encargo se desarrolla mediante procesos de modelado tridimensional, maquetas físicas de estudio y control riguroso en obra.',
  services: [
    {
      number: '01',
      title: 'Diseño Arquitectónico',
      subtitle: 'Obra nueva residencial, cultural y corporativa',
      description:
        'Desarrollo completo desde el análisis del sitio y anteproyecto espacial hasta el proyecto ejecutivo listo para licitación y construcción, coordinando ingenierías estructurales e instalaciones.',
      deliverables: [
        'Levantamiento topográfico y análisis bioclimático',
        'Anteproyecto 3D, maquetas físicas y renders de iluminación',
        'Proyecto ejecutivo completo y catálogo de conceptos',
      ],
    },
    {
      number: '02',
      title: 'Interiorismo y Mobiliario',
      subtitle: 'Espacios habitables, iluminación y piezas a medida',
      description:
        'Curaduría de atmósferas interiores donde la continuidad material entre arquitectura, carpintería fija, iluminación arquitectónica y mobiliario refuerza la calma del espacio.',
      deliverables: [
        'Diseño de iluminación arquitectónica y escenas lumínicas',
        'Carpintería fija, cocinas monolíticas y herrería de detalle',
        'Selección de piedras naturales, textiles y mobiliario de autor',
      ],
    },
    {
      number: '03',
      title: 'Remodelación y Puesta en Valor',
      subtitle: 'Transformación de estructuras existentes',
      description:
        'Intervenciones respetuosas en viviendas, casonas o naves industriales para actualizar su comportamiento térmico, espacialidad e ingreso de luz natural sin perder su memoria constructiva.',
      deliverables: [
        'Diagnóstico estructural y patológico de preexistencias',
        'Estrategia de apertura espacial y refuerzo estructural',
        'Integración de sistemas pasivos y eficiencia energética',
      ],
    },
    {
      number: '04',
      title: 'Dirección y Supervisión de Obra',
      subtitle: 'Control técnico, calidad y presupuesto',
      description:
        'Presencia continua en sitio durante toda la ejecución para garantizar que cada junta, cimbra, acabado y detalle constructivo responda con exactitud a lo proyectado.',
      deliverables: [
        'Visitas semanales de supervisión arquitectónica',
        'Aprobación de muestras físicas en obra y control de acabados',
        'Revisión de estimaciones, cronograma y cierre técnico',
      ],
    },
  ] as ServiceItem[],
};
