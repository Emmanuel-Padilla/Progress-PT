import type { Language } from '@/types';
import movilidad from '@/assets/images/clinic/movilidad-tobillo.webp';
import ejercicio from '@/assets/images/clinic/ejercicio-polea.webp';
import atencion from '@/assets/images/clinic/atencion-fisioterapia.webp';
import terapia from '@/assets/images/clinic/terapia-tobillo.webp';
import espalda from '@/assets/images/clinic/terapia-espalda.webp';
import gimnasio from '@/assets/images/clinic/gimnasio-clinica.webp';
import luzRoja from '@/assets/images/clinic/terapia-luz-roja.webp';
import angioEsclero from '@/assets/images/clinic/angiologia-escleroterapia.webp';
import angioVarices from '@/assets/images/clinic/angiologia-varices.webp';
import dentalAtencion from '@/assets/images/clinic/dental-atencion.webp';
import dentalConsulta from '@/assets/images/clinic/dental-consulta.webp';
import dentalEquipo from '@/assets/images/clinic/dental-equipo.webp';
import dentalRetrato1 from '@/assets/images/clinic/dental-retrato-1.webp';
import dentalRetrato2 from '@/assets/images/clinic/dental-retrato-2.webp';

type LocalizedText = Record<Language, string>;
type LocalizedList = Record<Language, string[]>;

export interface ServiceDetails {
  process: { title: string; intro: string; items: string[] };
  space: { title: string; text: string };
  commitment: { title: string; text: string; distinguishTitle: string; distinguishItems: string[]; closing: string };
  brand: { name: string; tagline: string; cta: string; paragraphs: string[] };
}

export interface ServiceDef {
  key: 'terapiaFisica' | 'rehabilitacionDeportiva' | 'manejoDolor' | 'fisioterapiaPostoperatoria' | 'cuidadoDental' | 'angiologia';
  slug: string;
  image: string;
  /** CSS object-position for the card crop of portrait photos. */
  imagePosition?: string;
  imageAlt: LocalizedText;
  gallery: string[];
  /** Portrait photos: show the whole gallery as a swipeable carousel instead of a single 16:9 hero. */
  photoLayout?: boolean;
  /** Optional long-form sections rendered below the main cards. */
  details?: Record<Language, ServiceDetails>;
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
    image: luzRoja,
    imageAlt: {
      es: 'Terapia para el dolor de espalda con electroestimulación y lámpara de luz infrarroja',
      en: 'Back pain therapy with electrical stimulation and an infrared heat lamp',
    },
    gallery: [luzRoja, atencion, espalda],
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
    image: dentalAtencion,
    imagePosition: 'center 35%',
    imageAlt: {
      es: 'Dentista atendiendo a un paciente en el consultorio dental de Progress PT Medical Group',
      en: 'Dentist treating a patient in the dental office at Progress PT Medical Group',
    },
    gallery: [dentalAtencion, dentalConsulta, dentalEquipo, dentalRetrato1, dentalRetrato2],
    photoLayout: true,
    details: {
      es: {
        process: {
          title: 'Valoración integral y atención personalizada',
          intro: 'Cada tratamiento comienza con una valoración detallada de tu salud bucal. Analizamos tus necesidades, expectativas y objetivos para diseñar un plan de tratamiento adecuado para ti.',
          items: [
            'Evaluación integral de tu salud bucal.',
            'Diagnóstico y planificación digital.',
            'Explicación detallada de las opciones de tratamiento.',
            'Diseño personalizado de tu sonrisa.',
            'Acompañamiento durante cada etapa del tratamiento.',
            'Enfoque en estética, funcionalidad y bienestar.',
          ],
        },
        space: {
          title: 'Un espacio a la altura de tu sonrisa',
          text: 'Instalaciones modernas, equipamiento especializado y un ambiente diseñado para brindarte comodidad, tranquilidad y confianza durante cada visita. Descubre una experiencia diferente en el cuidado de tu salud bucal.',
        },
        commitment: {
          title: 'Nuestro compromiso contigo',
          text: 'Brindamos una atención odontológica integral, enfocada en preservar la salud bucal, recuperar la funcionalidad y realzar la belleza natural de cada sonrisa.',
          distinguishTitle: '¿Qué nos distingue?',
          distinguishItems: [
            'Atención profesional y personalizada.',
            'Diagnóstico y planificación de tratamientos.',
            'Materiales dentales de alta calidad.',
            'Enfoque en la conservación de los dientes naturales.',
            'Protocolos de higiene y bioseguridad.',
            'Tratamientos orientados a la estética y funcionalidad.',
            'Instalaciones cómodas y modernas.',
          ],
          closing: 'Más que una sonrisa hermosa, buscamos una sonrisa saludable, funcional y duradera.',
        },
        brand: {
          name: 'Dental Point',
          tagline: 'Odontología integral y estética',
          cta: 'Agenda tu valoración personalizada',
          paragraphs: [
            'Dental Point nace de una pasión compartida por la odontología y del compromiso de brindar una atención profesional, ética y humana.',
            'Como hermanos y profesionales, compartimos una misma visión: cuidar la salud bucal de nuestros pacientes, combinando conocimiento, precisión y sensibilidad estética para ofrecer una atención integral y personalizada.',
          ],
        },
      },
      en: {
        process: {
          title: 'Comprehensive assessment and personalized care',
          intro: 'Every treatment starts with a detailed assessment of your oral health. We look at your needs, expectations and goals to design a treatment plan that is right for you.',
          items: [
            'Comprehensive evaluation of your oral health.',
            'Digital diagnosis and planning.',
            'Detailed explanation of treatment options.',
            'Personalized smile design.',
            'Support through every stage of treatment.',
            'Focus on aesthetics, function and wellbeing.',
          ],
        },
        space: {
          title: 'A space worthy of your smile',
          text: 'Modern facilities, specialized equipment and an environment designed to give you comfort, calm and confidence at every visit. Discover a different experience in caring for your oral health.',
        },
        commitment: {
          title: 'Our commitment to you',
          text: 'We provide comprehensive dental care focused on preserving oral health, restoring function and enhancing the natural beauty of every smile.',
          distinguishTitle: 'What sets us apart',
          distinguishItems: [
            'Professional, personalized care.',
            'Diagnosis and treatment planning.',
            'High-quality dental materials.',
            'Focus on preserving natural teeth.',
            'Hygiene and biosafety protocols.',
            'Treatments geared to aesthetics and function.',
            'Comfortable, modern facilities.',
          ],
          closing: 'More than a beautiful smile, we aim for a healthy, functional and lasting one.',
        },
        brand: {
          name: 'Dental Point',
          tagline: 'Comprehensive and aesthetic dentistry',
          cta: 'Book your personalized assessment',
          paragraphs: [
            'Dental Point was born from a shared passion for dentistry and a commitment to professional, ethical and humane care.',
            'As brothers and professionals, we share one vision: caring for our patients’ oral health, combining knowledge, precision and aesthetic sensitivity to deliver comprehensive, personalized care.',
          ],
        },
      },
    },
    includes: {
      es: [
        'Odontología preventiva y restauradora',
        'Rehabilitación oral',
        'Coronas y puentes fijos',
        'Carillas dentales',
        'Blanqueamiento dental',
        'Diseño de sonrisa',
        'Limpiezas dentales',
      ],
      en: [
        'Preventive and restorative dentistry',
        'Oral rehabilitation',
        'Crowns and fixed bridges',
        'Dental veneers',
        'Teeth whitening',
        'Smile design',
        'Dental cleanings',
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
      en: ['Stable oral health', 'Less discomfort', 'Clear preventive follow-up'],
    },
  },
  {
    key: 'angiologia',
    slug: 'angiologia',
    image: angioEsclero,
    imagePosition: 'center 55%',
    imageAlt: {
      es: 'Aplicación de escleroterapia en una pierna con várices',
      en: 'Sclerotherapy injection on a leg with varicose veins',
    },
    gallery: [angioEsclero, angioVarices],
    photoLayout: true,
    includes: {
      es: [
        'Consulta de valoración vascular',
        'Escleroterapia para várices pequeñas y telangiectasias',
        'Curación y manejo de heridas',
        'Valoración de úlceras venosas y pie diabético',
        'Evaluación y seguimiento de enfermedades venosas y arteriales',
      ],
      en: [
        'Vascular assessment consultation',
        'Sclerotherapy for small varicose veins and telangiectasias',
        'Wound care and management',
        'Assessment of venous ulcers and diabetic foot',
        'Evaluation and follow-up of venous and arterial disease',
      ],
    },
    idealFor: {
      es: [
        'Várices o arañas vasculares visibles',
        'Pesadez, cansancio o hinchazón en piernas',
        'Pacientes que buscan mejorar su circulación',
      ],
      en: [
        'Visible varicose or spider veins',
        'Heavy, tired or swollen legs',
        'Patients looking to improve circulation',
      ],
    },
    outcomes: {
      es: ['Piernas más ligeras', 'Mejor circulación', 'Seguimiento médico claro'],
      en: ['Lighter legs', 'Better circulation', 'Clear medical follow-up'],
    },
  },
];
