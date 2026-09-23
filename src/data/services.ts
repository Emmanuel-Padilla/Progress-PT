import type { Language } from '@/types';
import movilidad from '@/assets/images/clinic/movilidad-tobillo.webp';
import ejercicio from '@/assets/images/clinic/ejercicio-polea.webp';
import atencion from '@/assets/images/clinic/atencion-fisioterapia.webp';
import terapia from '@/assets/images/clinic/terapia-tobillo.webp';
import espalda from '@/assets/images/clinic/terapia-espalda.webp';
import gimnasio from '@/assets/images/clinic/gimnasio-clinica.webp';
import recepcion from '@/assets/images/clinic/recepcion-clinica.webp';

type LocalizedText = Record<Language, string>;
type LocalizedList = Record<Language, string[]>;

export interface ServiceDef {
  key: 'terapiaFisica' | 'rehabilitacionDeportiva' | 'manejoDolor' | 'fisioterapiaPostoperatoria' | 'cuidadoDental';
  slug: string;
  image: string;
  imageAlt: LocalizedText;
  gallery: string[];
  includes: LocalizedList;
  idealFor: LocalizedList;
  outcomes: LocalizedList;
}

export const services: ServiceDef[] = [
  {
    key: 'terapiaFisica',
    slug: 'terapia-fisica',
    image: movilidad,
    imageAlt: {
      es: 'Ejercicio de movilidad de tobillo sobre una rampa',
      en: 'Ankle mobility exercise on an incline board',
    },
    gallery: [movilidad, terapia],
    includes: {
      es: [
        'Evaluación funcional inicial',
        'Ejercicio terapéutico guiado',
        'Terapia manual y movilidad articular',
        'Plan de seguimiento para casa',
      ],
      en: [
        'Initial functional assessment',
        'Guided therapeutic exercise',
        'Manual therapy and joint mobility',
        'Take-home follow-up plan',
      ],
    },
    idealFor: {
      es: [
        'Dolor lumbar, cervical o de hombro',
        'Limitaciones de movilidad',
        'Recuperación funcional diaria',
      ],
      en: [
        'Low back, neck, or shoulder pain',
        'Mobility limitations',
        'Daily functional recovery',
      ],
    },
    outcomes: {
      es: ['Menos dolor', 'Mejor movilidad', 'Más seguridad al moverte'],
      en: ['Less pain', 'Better mobility', 'More confidence while moving'],
    },
  },
  {
    key: 'rehabilitacionDeportiva',
    slug: 'rehabilitacion-deportiva',
    image: ejercicio,
    imageAlt: {
      es: 'Programa de rehabilitación deportiva en Progress PT Medical Group',
      en: 'Sports rehabilitation program at Progress PT Medical Group',
    },
    gallery: [ejercicio, gimnasio],
    includes: {
      es: [
        'Valoración biomecánica y de carga',
        'Fortalecimiento progresivo',
        'Trabajo de estabilidad y control',
        'Retorno deportivo por etapas',
      ],
      en: [
        'Biomechanical and load assessment',
        'Progressive strengthening',
        'Stability and control work',
        'Phased return to sport',
      ],
    },
    idealFor: {
      es: [
        'Lesiones por sobreuso',
        'Esguinces o desgarros',
        'Regreso seguro al entrenamiento',
      ],
      en: [
        'Overuse injuries',
        'Sprains or muscle tears',
        'Safe return to training',
      ],
    },
    outcomes: {
      es: ['Mayor rendimiento', 'Mejor control corporal', 'Prevención de recaídas'],
      en: ['Stronger performance', 'Better body control', 'Lower reinjury risk'],
    },
  },
  {
    key: 'manejoDolor',
    slug: 'manejo-del-dolor',
    image: atencion,
    imageAlt: {
      es: 'Atención de fisioterapia con equipo terapéutico en el tobillo',
      en: "Physiotherapy care with therapeutic equipment on the ankle",
    },
    gallery: [atencion, espalda],
    includes: {
      es: [
        'Identificación de detonantes del dolor',
        'Modalidades analgésicas y terapia manual',
        'Educación en movimiento y carga',
        'Plan gradual para recuperar actividad',
      ],
      en: [
        'Pain trigger identification',
        'Analgesic modalities and manual therapy',
        'Movement and load education',
        'Gradual activity recovery plan',
      ],
    },
    idealFor: {
      es: [
        'Dolor agudo o crónico',
        'Tensión muscular persistente',
        'Molestias que limitan trabajo o descanso',
      ],
      en: [
        'Acute or chronic pain',
        'Persistent muscle tension',
        'Symptoms limiting work or rest',
      ],
    },
    outcomes: {
      es: ['Alivio progresivo', 'Mejor descanso', 'Mayor tolerancia a la actividad'],
      en: ['Progressive relief', 'Better rest', 'Higher activity tolerance'],
    },
  },
  {
    key: 'fisioterapiaPostoperatoria',
    slug: 'fisioterapia-postoperatoria',
    image: terapia,
    imageAlt: {
      es: 'Sesión de fisioterapia en tobillo en Progress PT Medical Group',
      en: 'Ankle physiotherapy session at Progress PT Medical Group',
    },
    gallery: [terapia, movilidad],
    includes: {
      es: [
        'Control de dolor e inflamación',
        'Movilidad protegida según indicación médica',
        'Recuperación de fuerza y función',
        'Seguimiento por fases de recuperación',
      ],
      en: [
        'Pain and swelling control',
        'Protected mobility following medical guidance',
        'Strength and function recovery',
        'Phase-based progress monitoring',
      ],
    },
    idealFor: {
      es: [
        'Rehabilitación después de cirugía ortopédica',
        'Pacientes con restricción de carga',
        'Procesos que necesitan supervisión cercana',
      ],
      en: [
        'Recovery after orthopedic surgery',
        'Patients with weight-bearing restrictions',
        'Cases that need close supervision',
      ],
    },
    outcomes: {
      es: ['Recuperación segura', 'Mejor rango de movimiento', 'Vuelta gradual a rutina'],
      en: ['Safer recovery', 'Improved range of motion', 'Gradual return to routine'],
    },
  },
  {
    key: 'cuidadoDental',
    slug: 'cuidado-dental',
    image: recepcion,
    imageAlt: {
      es: 'Recepción de Progress PT Medical Group',
      en: 'Reception at Progress PT Medical Group',
    },
    gallery: [recepcion],
    includes: {
      es: [
        'Revisión clínica y detección de problemas',
        'Limpieza y profilaxis profesional',
        'Resinas, coronas y puentes',
        'Orientación preventiva personalizada',
      ],
      en: [
        'Clinical exam and issue detection',
        'Professional cleaning and prophylaxis',
        'Fillings, crowns, and bridges',
        'Personalized preventive guidance',
      ],
    },
    idealFor: {
      es: [
        'Pacientes que buscan cuidado preventivo',
        'Molestias dentales o sensibilidad',
        'Tratamientos restaurativos integrales',
      ],
      en: [
        'Patients seeking preventive care',
        'Dental discomfort or sensitivity',
        'Comprehensive restorative treatments',
      ],
    },
    outcomes: {
      es: ['Salud bucal estable', 'Menos molestias', 'Seguimiento preventivo claro'],
      en: ['Stable oral movilidad', 'Less discomfort', 'Clear preventive follow-up'],
    },
  },
];
