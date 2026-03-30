export interface Indicator {
  name: string;
  result2023?: number | string;
  result2024: number | string;
  meta: number | string;
  unit?: string;
  rating: 'satisfactorio' | 'bueno' | 'regular';
}

export interface Principle {
  number: number;
  name: string;
  shortName: string;
  color: string;
  bgColor: string;
  definition: string;
  visionEmpresa: string;
  visionCooperativista: string;
  indicators: Indicator[];
  ods: number[];
  planAccion: string;
  importancia: string;
}

export const principles: Principle[] = [
  {
    number: 1,
    name: 'Administración Democrática',
    shortName: 'Democracia',
    color: '#4CAF50',
    bgColor: 'rgba(76,175,80,0.1)',
    definition:
      'Las cooperativas son organizaciones democráticas controladas por sus miembros, quienes participan activamente en la fijación de políticas y en la toma de decisiones.',
    visionEmpresa: 'Tu voz tiene igual peso — todos los asociados participan en las decisiones.',
    visionCooperativista:
      'Garantiza que la cooperativa sirva a los intereses de sus miembros, no de agentes externos.',
    indicators: [
      {
        name: 'Participación delegados en asamblea',
        result2023: 21.39,
        result2024: 21.39,
        meta: 80,
        unit: '%',
        rating: 'regular',
      },
      {
        name: 'Equidad de género en órganos directivos',
        result2023: 'En proceso',
        result2024: 'En mejora',
        meta: '50%',
        rating: 'bueno',
      },
      {
        name: 'Buen gobierno corporativo',
        result2023: 100,
        result2024: 100,
        meta: 100,
        unit: '%',
        rating: 'satisfactorio',
      },
    ],
    ods: [5, 10, 16],
    planAccion:
      'Fortalecer estrategias de convocatoria y participación digital para incrementar la asistencia de delegados a asambleas.',
    importancia:
      'La administración democrática es el corazón del cooperativismo. En el balance social, este principio mide si la toma de decisiones es realmente participativa e inclusiva, garantizando que Coopetrol sirva a sus asociados y no a intereses externos.',
  },
  {
    number: 2,
    name: 'Adhesión Voluntaria y Abierta',
    shortName: 'Adhesión',
    color: '#FF8C00',
    bgColor: 'rgba(255,140,0,0.1)',
    definition:
      'Las cooperativas son organizaciones voluntarias, abiertas a todas las personas capaces de utilizar sus servicios y dispuestas a aceptar las responsabilidades de ser miembro.',
    visionEmpresa: 'Puertas abiertas para quien comparte nuestros valores cooperativos.',
    visionCooperativista:
      'Asegura que la cooperativa crezca de forma orgánica con miembros comprometidos.',
    indicators: [
      {
        name: 'Satisfacción de asociados',
        result2023: 92,
        result2024: 94,
        meta: 80,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Relevo generacional (jóvenes asociados)',
        result2023: 40.1,
        result2024: 43.42,
        meta: 40,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Asociados activos',
        result2023: 85,
        result2024: 88,
        meta: 85,
        unit: '%',
        rating: 'satisfactorio',
      },
    ],
    ods: [1, 10, 17],
    planAccion:
      'Desarrollar programas de vinculación para jóvenes y familiares de asociados, fortaleciendo el relevo generacional.',
    importancia:
      'Este principio evidencia la capacidad de Coopetrol para mantenerse relevante y crecer. Una alta satisfacción (94%) y un sólido relevo generacional (43.42%) demuestran que la cooperativa responde a las necesidades reales de sus miembros.',
  },
  {
    number: 3,
    name: 'Participación Económica de los Miembros',
    shortName: 'Participación',
    color: '#1A237E',
    bgColor: 'rgba(26,35,126,0.15)',
    definition:
      'Los miembros contribuyen equitativamente al capital de sus cooperativas y lo gestionan de forma democrática.',
    visionEmpresa: 'Tu capital trabaja para ti y para todos.',
    visionCooperativista:
      'Diferencia la cooperativa de empresas capitalistas: el excedente se redistribuye social y económicamente.',
    indicators: [
      {
        name: 'Rentabilidad social',
        result2023: -1535,
        result2024: 73.06,
        meta: 50,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Cultura de ahorro asociados',
        result2023: 60,
        result2024: 66.16,
        meta: 55,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Beneficios solidarios totales (M$)',
        result2023: 15200,
        result2024: 18500,
        meta: 15000,
        unit: 'M$',
        rating: 'satisfactorio',
      },
    ],
    ods: [8, 10, 1],
    planAccion:
      'Continuar consolidando el fondo de solidaridad y diversificar los beneficios económicos directos e indirectos para los asociados.',
    importancia:
      'El salto de -1.535% a +73.06% en rentabilidad social es el logro más significativo del año. Este principio demuestra que Coopetrol no solo gestiona capital, sino que lo convierte en bienestar real para sus asociados.',
  },
  {
    number: 4,
    name: 'Educación, Formación e Información',
    shortName: 'Educación',
    color: '#F9C02A',
    bgColor: 'rgba(249,192,42,0.1)',
    definition:
      'Las cooperativas proporcionan educación y formación a sus miembros, representantes elegidos, directivos y empleados para que puedan contribuir eficazmente al desarrollo de sus cooperativas.',
    visionEmpresa: 'Un asociado informado es un asociado con sentido de pertenencia.',
    visionCooperativista:
      'La educación cooperativa genera ciudadanos conscientes de su poder colectivo.',
    indicators: [
      {
        name: 'Cobertura educación asociados',
        result2023: 9.28,
        result2024: 43.06,
        meta: 30,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Formación directivos',
        result2023: 200,
        result2024: 312.5,
        meta: 80,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Formación empleados',
        result2023: 48,
        result2024: 53.4,
        meta: 50,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Indicadores positivos del principio',
        result2023: 3,
        result2024: 5,
        meta: 6,
        unit: '/6',
        rating: 'bueno',
      },
    ],
    ods: [4, 5, 8],
    planAccion:
      'Consolidar el PESEM 2023-2026 y expandir la plataforma Balancoop para mayor acceso a información en tiempo real.',
    importancia:
      'El salto de 9.28% a 43.06% en cobertura educativa es el mayor avance del balance. La educación es el principio que más directamente impacta la cultura cooperativa y el sentido de pertenencia de los asociados.',
  },
  {
    number: 5,
    name: 'Autonomía e Independencia',
    shortName: 'Autonomía',
    color: '#6A1B9A',
    bgColor: 'rgba(106,27,154,0.1)',
    definition:
      'Las cooperativas son organizaciones autónomas de ayuda mutua controladas por sus miembros. Si entran en acuerdos con otras organizaciones, lo hacen en términos que aseguren el control democrático por parte de sus miembros.',
    visionEmpresa: 'Somos libres porque somos nuestros propios dueños.',
    visionCooperativista:
      'La autonomía protege a la cooperativa de influencias externas que puedan desviarla de su misión social.',
    indicators: [
      {
        name: 'Fuentes financiación externa',
        result2023: 6.1,
        result2024: 5.35,
        meta: 12,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Buen gobierno cooperativo',
        result2023: 100,
        result2024: 100,
        meta: 100,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Independencia decisional',
        result2023: 100,
        result2024: 100,
        meta: 100,
        unit: '%',
        rating: 'satisfactorio',
      },
    ],
    ods: [16, 17],
    planAccion:
      'Mantener y reforzar la estructura de gobierno cooperativo para garantizar la independencia ante organismos externos.',
    importancia:
      'Con solo 5.35% de financiación externa (meta ≤12%) y 100% en buen gobierno, Coopetrol demuestra una autonomía sólida que protege la misión cooperativa de presiones del mercado financiero convencional.',
  },
  {
    number: 6,
    name: 'Cooperación entre Cooperativas / Servicio a la Comunidad',
    shortName: 'Comunidad',
    color: '#B71C1C',
    bgColor: 'rgba(183,28,28,0.1)',
    definition:
      'Las cooperativas sirven a sus miembros más eficazmente y fortalecen el movimiento cooperativo trabajando de manera conjunta con estructuras locales, nacionales, regionales e internacionales.',
    visionEmpresa: 'El bien de la comunidad es también nuestro bien.',
    visionCooperativista:
      'Conecta la cooperativa con su entorno social y ambiental más amplio.',
    indicators: [
      {
        name: 'Proveedores locales',
        result2023: 28,
        result2024: 31.91,
        meta: 50,
        unit: '%',
        rating: 'regular',
      },
      {
        name: 'Programas ambientales activos',
        result2023: 0,
        result2024: 0,
        meta: 1,
        unit: 'programas',
        rating: 'regular',
      },
      {
        name: 'Cobertura programas sociales',
        result2023: 22,
        result2024: 33.22,
        meta: 20,
        unit: '%',
        rating: 'satisfactorio',
      },
    ],
    ods: [11, 13, 17],
    planAccion:
      'Desarrollar plan de acción ambiental 2025 y aumentar contratación de proveedores locales al 50%.',
    importancia:
      'Este principio es el área de mayor mejora requerida. Si bien Coopetrol avanza en programas sociales, la ausencia de programas ambientales activos (0%) representa una deuda con el entorno que el balance social evidencia con transparencia.',
  },
  {
    number: 7,
    name: 'Compromiso con la Comunidad',
    shortName: 'Integración',
    color: '#4A148C',
    bgColor: 'rgba(74,20,140,0.1)',
    definition:
      'Las cooperativas trabajan para conseguir el desarrollo sostenible de sus comunidades según los criterios aprobados por sus miembros.',
    visionEmpresa: 'Construimos comunidad desde adentro hacia afuera.',
    visionCooperativista:
      'Materializa el compromiso cooperativo con el desarrollo sostenible e integral.',
    indicators: [
      {
        name: 'Fondeo sector solidario',
        result2023: 80,
        result2024: 86.85,
        meta: 80,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Inversiones en sector cooperativo',
        result2023: 95,
        result2024: 100,
        meta: 80,
        unit: '%',
        rating: 'satisfactorio',
      },
      {
        name: 'Participación redes cooperativas',
        result2023: 100,
        result2024: 100,
        meta: 100,
        unit: '%',
        rating: 'satisfactorio',
      },
    ],
    ods: [1, 11, 17],
    planAccion:
      'Ampliar alianzas con organizaciones del sector solidario y fortalecer la articulación con redes cooperativas nacionales.',
    importancia:
      'Con 86.85% de fondeo en el sector solidario y 100% de inversiones cooperativas, Coopetrol demuestra que su desarrollo económico está intrínsecamente ligado al fortalecimiento del movimiento cooperativo colombiano.',
  },
];

export const radarData = [
  { principio: 'Democracia', resultado2023: 1.88, resultado2024: 1.88, meta: 3 },
  { principio: 'Adhesión', resultado2023: 2.60, resultado2024: 2.40, meta: 3 },
  { principio: 'Participación', resultado2023: 2.29, resultado2024: 2.43, meta: 3 },
  { principio: 'Formación', resultado2023: 1.67, resultado2024: 2.67, meta: 3 },
  { principio: 'Autonomía', resultado2023: 2.20, resultado2024: 3.00, meta: 3 },
  { principio: 'Comunidad', resultado2023: 1.60, resultado2024: 1.20, meta: 3 },
  { principio: 'Integración', resultado2023: 2.00, resultado2024: 2.50, meta: 3 },
];

export const benefitsData = {
  totalSolidario: 18500,
  directos: 1651.994,
  indirectos: 16848.063,
  beneficiosEntregados: 32000,
  satisfaccion: 94,
  coberturaCoserfun: 4811,
  becasIcetex: 22,
  montoIcetex: 916,
  bienestar: 7642,
  formacion: 2363,
};

export const statsData = [
  {
    label: 'Beneficios solidarios',
    value: 18500,
    prefix: '$',
    suffix: 'M',
    icon: 'DollarSign',
    color: '#4CAF50',
    description: 'Total transferencia solidaria 2024',
  },
  {
    label: 'Beneficios entregados',
    value: 32000,
    prefix: '',
    suffix: '+',
    icon: 'Gift',
    color: '#FF8C00',
    description: 'Al 31 de diciembre de 2024',
  },
  {
    label: 'Satisfacción asociados',
    value: 94,
    prefix: '',
    suffix: '%',
    icon: 'Heart',
    color: '#E91E63',
    description: 'Nivel de satisfacción global',
  },
  {
    label: 'Cobertura educación',
    value: 43,
    prefix: '',
    suffix: '%',
    icon: 'GraduationCap',
    color: '#F9C02A',
    description: 'vs 9% en 2023 — crecimiento 4x',
  },
  {
    label: 'Años de existencia',
    value: 71,
    prefix: '',
    suffix: ' años',
    icon: 'Award',
    color: '#6A1B9A',
    description: 'De historia cooperativa',
  },
  {
    label: 'Agencias nacionales',
    value: 15,
    prefix: '',
    suffix: '',
    icon: 'MapPin',
    color: '#1A237E',
    description: '+ 5 puntos de atención',
  },
];

export const odsData = [
  { number: 1, name: 'Fin de la Pobreza', color: '#E5243B', principles: [2, 3, 7] },
  { number: 4, name: 'Educación de Calidad', color: '#C5192D', principles: [4] },
  { number: 5, name: 'Igualdad de Género', color: '#FF3A21', principles: [1, 4] },
  { number: 8, name: 'Trabajo Decente', color: '#A21942', principles: [3, 4] },
  { number: 9, name: 'Industria e Innovación', color: '#FD6925', principles: [3, 5] },
  { number: 10, name: 'Reducción de Desigualdades', color: '#DD1367', principles: [1, 2, 3] },
  { number: 11, name: 'Ciudades Sostenibles', color: '#FD9D24', principles: [6, 7] },
  { number: 13, name: 'Acción por el Clima', color: '#3F7E44', principles: [6] },
  { number: 16, name: 'Paz y Justicia', color: '#02558B', principles: [1, 5] },
  { number: 17, name: 'Alianzas para Lograr los Objetivos', color: '#19486A', principles: [6, 7] },
];

export const conclusions = [
  {
    number: 1,
    title: 'Transferencia Solidaria Sin Precedentes',
    text: 'Más de 32 mil beneficios y $18.500 millones en transferencia solidaria consolidan a Coopetrol como una organización que convierte su éxito económico en bienestar colectivo real para sus asociados y familias.',
    icon: 'TrendingUp',
    color: '#4CAF50',
    metric: '+$18.500M',
    metricLabel: 'en beneficios solidarios',
  },
  {
    number: 2,
    title: 'Rentabilidad Social: Un Giro Histórico',
    text: 'El salto de -1.535% a +73.06% en rentabilidad social no es solo un número: es la evidencia de que la gestión cooperativa de 2024 produjo desarrollo social genuino, no solo crecimiento financiero.',
    icon: 'BarChart2',
    color: '#FF8C00',
    metric: '+73.06%',
    metricLabel: 'rentabilidad social 2024',
  },
  {
    number: 3,
    title: 'El Balance Social como Brújula Estratégica',
    text: 'Los 7 principios estructuran los 53 indicadores del balance, conectando cada resultado con una responsabilidad cooperativa. Esta metodología transforma datos en compromiso y convierte el informe en una herramienta de mejora continua.',
    icon: 'Compass',
    color: '#1A237E',
    metric: '53',
    metricLabel: 'indicadores medidos',
  },
];
