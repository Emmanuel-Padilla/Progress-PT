import type { Language } from '@/types';
import clinicPool from '@/assets/images/gallery/alberca-1.webp';
import rehabGym from '@/assets/images/clinic/gimnasio-clinica.webp';
import clinicSauna from '@/assets/images/clinic/sauna-banca.webp';
import hyperbaricChamber from '@/assets/images/clinic/camara-abierta.webp';

type LocalizedText = Record<Language, string>;
type LocalizedList = Record<Language, string[]>;

export interface Facility {
  id: 'pool' | 'rehab' | 'hyperbaric' | 'sauna';
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  features: LocalizedList;
  atmosphere: LocalizedText;
  capacity?: number;
}

export const facilities: Facility[] = [
  {
    id: 'pool',
    name: {
      es: 'Alberca terapéutica',
      en: 'Therapeutic pool',
    },
    description: {
      es: 'Espacio pensado para terapia acuática, ejercicios asistidos y sesiones de bajo impacto en un ambiente controlado.',
      en: 'A dedicated space for aquatic therapy, assisted exercise, and low-impact sessions in a controlled environment.',
    },
    image: clinicPool,
    imageAlt: {
      es: 'Alberca interior para terapia acuática',
      en: 'Indoor pool for aquatic therapy',
    },
    features: {
      es: ['Agua templada', 'Ejercicio con soporte', 'Acceso cómodo', 'Sesiones supervisadas'],
      en: ['Warm water', 'Supported exercise', 'Comfortable access', 'Supervised sessions'],
    },
    atmosphere: {
      es: 'Ideal para pacientes que necesitan recuperar movimiento con menos impacto en articulaciones.',
      en: 'Ideal for patients who need to restore movement with less impact on their joints.',
    },
    capacity: 10,
  },
  {
    id: 'rehab',
    name: {
      es: 'Área de rehabilitación',
      en: 'Rehabilitation area',
    },
    description: {
      es: 'Zona equipada para fuerza, movilidad, control motor y progresiones funcionales guiadas por especialistas.',
      en: 'A fully equipped zone for strength, mobility, motor control, and functional progressions guided by specialists.',
    },
    image: rehabGym,
    imageAlt: {
      es: 'Área de ejercicio y rehabilitación',
      en: 'Exercise and rehabilitation area',
    },
    features: {
      es: ['Equipamiento funcional', 'Espacio amplio', 'Circuitos progresivos', 'Atención personalizada'],
      en: ['Functional equipment', 'Open layout', 'Progressive circuits', 'Personalized care'],
    },
    atmosphere: {
      es: 'La distribución permite trabajar fuerza, equilibrio y retorno a actividad en una misma ruta.',
      en: 'The layout allows strength, balance, and return-to-activity work in a single flow.',
    },
    capacity: 15,
  },
  {
    id: 'hyperbaric',
    name: {
      es: 'Cámara hiperbárica',
      en: 'Hyperbaric chamber',
    },
    description: {
      es: 'Tecnología de oxigenoterapia hiperbárica para complementar procesos de recuperación, cicatrización y bienestar general.',
      en: 'Hyperbaric oxygen therapy technology designed to support recovery, healing, and overall wellness.',
    },
    image: hyperbaricChamber,
    imageAlt: {
      es: 'Cámara hiperbárica abierta en Progress PT',
      en: 'Open hyperbaric chamber at Progress PT',
    },
    features: {
      es: ['Oxigenoterapia avanzada', 'Sesiones programadas', 'Monitoreo profesional', 'Tratamiento complementario'],
      en: ['Advanced oxygen therapy', 'Scheduled sessions', 'Professional monitoring', 'Complementary treatment'],
    },
    atmosphere: {
      es: 'Se integra con planes postoperatorios, manejo de dolor y recuperación funcional.',
      en: 'It integrates naturally with post-surgical, pain management, and functional recovery plans.',
    },
    capacity: 1,
  },
  {
    id: 'sauna',
    name: {
      es: 'Sauna',
      en: 'Sauna',
    },
    description: {
      es: 'Área de relajación térmica para complementar la recuperación y ofrecer una experiencia de bienestar más completa.',
      en: 'A thermal relaxation area that complements recovery and creates a more complete wellness experience.',
    },
    image: clinicSauna,
    imageAlt: {
      es: 'Espacio de sauna con iluminación cálida',
      en: 'Sauna space with warm lighting',
    },
    features: {
      es: ['Temperatura controlada', 'Ambiente relajante', 'Complemento terapéutico', 'Recuperación de bienestar'],
      en: ['Controlled temperature', 'Relaxing atmosphere', 'Therapeutic complement', 'Wellness recovery'],
    },
    atmosphere: {
      es: 'Pensado para cerrar el recorrido con una sensación de descanso y cuidado integral.',
      en: 'Designed to complete the visit with a strong sense of rest and holistic care.',
    },
    capacity: 8,
  },
];
