import type { Language } from '@/types';

export const pageContent = {
  es: {
    services: {
      metrics: [
        { value: '5', label: 'Especialidades activas' },
        { value: '1', label: 'Ruta integral de recuperación' },
        { value: '100%', label: 'Atención personalizada' },
      ],
      carePathTitle: 'Cómo trabajamos tu recuperación',
      carePathDescription:
        'Cada servicio se conecta con el siguiente para que tu proceso tenga lógica clínica, seguimiento y una experiencia mucho más completa.',
      carePath: [
        { step: '01', title: 'Evaluamos', description: 'Analizamos dolor, movilidad, antecedentes y objetivos para definir la mejor ruta.' },
        { step: '02', title: 'Tratamos', description: 'Aplicamos terapia, ejercicio y recursos complementarios de acuerdo con tu etapa.' },
        { step: '03', title: 'Seguimos', description: 'Medimos avances y ajustamos el plan para sostener resultados en tu vida diaria.' },
      ],
      focusCards: [
        {
          title: 'Atención interdisciplinaria',
          description: 'La ventaja del proyecto es que varias especialidades conviven en el mismo espacio y pueden complementarse.',
        },
        {
          title: 'Planes pensados por etapas',
          description: 'No todos los pacientes necesitan lo mismo desde el primer día; organizamos prioridades y progresión.',
        },
        {
          title: 'Instalaciones que sí se usan',
          description: 'La alberca, el área de ejercicio y la cámara hiperbárica se integran al tratamiento cuando realmente aportan valor.',
        },
      ],
    },
    about: {
      promiseTitle: 'Un modelo de atención más conectado',
      promiseText:
        'Progress PT Medical Group está diseñado para evitar que el paciente se sienta fragmentado entre consultas. La meta es que cada visita sume contexto, continuidad y claridad.',
      principles: [
        {
          title: 'Escucha clínica',
          description: 'Entender tu historia, tus hábitos y tus metas nos permite construir un plan más realista.',
        },
        {
          title: 'Recuperación funcional',
          description: 'Más allá del alivio inicial, buscamos que vuelvas a tu vida diaria con seguridad y autonomía.',
        },
        {
          title: 'Cuidado continuo',
          description: 'Seguimos el proceso con ajustes, educación y acompañamiento para consolidar resultados.',
        },
      ],
      timelineTitle: 'Lo que define nuestra experiencia',
      timeline: [
        { year: 'Evaluación', text: 'Cada proceso empieza con una lectura completa del caso, no con una rutina genérica.' },
        { year: 'Tratamiento', text: 'Integramos recursos físicos, ejercicio, tecnología y seguimiento según tu etapa.' },
        { year: 'Resultado', text: 'La meta final es recuperar movimiento, confianza y calidad de vida.' },
      ],
    },
    facilities: {
      stats: [
        { value: '4', label: 'Áreas principales' },
        { value: '3', label: 'Videos de recorrido' },
        { value: '1', label: 'Experiencia integral' },
      ],
      introTitle: 'Espacios que acompañan el tratamiento',
      introText:
        'No son áreas decorativas: cada espacio tiene una función concreta dentro del proceso terapéutico y ayuda a que la experiencia se sienta más fluida.',
      visitNotes: [
        'Recorridos claros desde recepción hasta el área de tratamiento.',
        'Zonas pensadas para sesiones activas y también para recuperación.',
        'Ambientes luminosos en modo claro y con profundidad elegante en modo oscuro.',
      ],
    },
    gallery: {
      collectionsTitle: 'Recorridos visuales',
      collections: [
        {
          title: 'Áreas de movimiento',
          description: 'Piscina, ejercicio guiado y recuperación funcional en un mismo recorrido.',
        },
        {
          title: 'Ambientes de tratamiento',
          description: 'Salas y equipamiento que refuerzan confianza clínica y comodidad.',
        },
        {
          title: 'Detalles del espacio',
          description: 'Texturas, luz y materiales que hacen sentir la clínica menos fría y más humana.',
        },
      ],
    },
    testimonials: {
      stats: [
        { value: 'Opiniones', label: 'Consulta en Google' },
        { value: 'Pacientes', label: 'Reseñas destacadas' },
        { value: 'Google', label: 'Fuente principal' },
      ],
      trustPoints: [
        'Reseñas visibles y fáciles de comprobar',
        'Opiniones publicadas por sus autores',
        'Lenguaje cercano, sin promesas exageradas',
      ],
      spotlightTitle: 'Consulta las opiniones originales',
      spotlightText:
        'Encuentra las opiniones publicadas en Google Maps y consulta allí el contenido completo de cada reseña.',
    },
    contact: {
      responseTitle: 'Respuesta directa y rápida',
      responseText:
        'La vía principal es WhatsApp para resolver dudas, orientar el servicio ideal y ayudarte a agendar sin vueltas.',
      stepsTitle: 'Antes de tu visita',
      steps: [
        'Cuéntanos brevemente qué necesitas o qué molestia presentas.',
        'Te orientamos sobre el servicio o valoración más adecuada.',
        'Te compartimos horario, ubicación y siguientes pasos para tu cita.',
      ],
      mapTitle: 'Ubicación de la clínica',
      mapText:
        'Estamos en San Antonio Tlayacapan, con acceso sencillo para pacientes de Chapala, Ajijic y alrededores.',
    },
    blog: {
      featuredTitle: 'Lecturas destacadas',
      featuredText:
        'Artículos breves y útiles para explicar conceptos que suelen aparecer en consulta: dolor, recuperación, ejercicio y bienestar.',
      regularTitle: 'Más artículos',
      ctaTitle: '¿Quieres orientación más personalizada?',
      ctaText:
        'Si prefieres hablar de tu caso y no de un escenario general, podemos ayudarte a definir el siguiente paso por WhatsApp.',
    },
  },
  en: {
    services: {
      metrics: [
        { value: '5', label: 'Active specialties' },
        { value: '1', label: 'Integrated recovery path' },
        { value: '100%', label: 'Personalized care' },
      ],
      carePathTitle: 'How we guide recovery',
      carePathDescription:
        'Each service connects to the next one so your process feels clinically coherent, well tracked, and far more complete.',
      carePath: [
        { step: '01', title: 'Assess', description: 'We review pain, mobility, history, and goals to define the best path forward.' },
        { step: '02', title: 'Treat', description: 'We combine therapy, exercise, and complementary resources based on your stage.' },
        { step: '03', title: 'Follow through', description: 'We track progress and adjust the plan so results hold up in daily life.' },
      ],
      focusCards: [
        {
          title: 'Interdisciplinary care',
          description: 'Several specialties coexist in the same place and can support each other when needed.',
        },
        {
          title: 'Stage-based plans',
          description: 'Not every patient needs the same thing on day one, so priorities and progression are organized carefully.',
        },
        {
          title: 'Facilities with purpose',
          description: 'The pool, training area, and hyperbaric chamber are integrated when they truly add value to treatment.',
        },
      ],
    },
    about: {
      promiseTitle: 'A more connected care model',
      promiseText:
        'Progress PT Medical Group is designed to keep patients from feeling fragmented between appointments. Every visit should add context, continuity, and clarity.',
      principles: [
        {
          title: 'Clinical listening',
          description: 'Understanding your story, habits, and goals helps us build a more realistic plan.',
        },
        {
          title: 'Functional recovery',
          description: 'Beyond short-term relief, we want you to return to daily life with confidence and autonomy.',
        },
        {
          title: 'Continuous care',
          description: 'We follow the process with adjustments, education, and guidance to reinforce results.',
        },
      ],
      timelineTitle: 'What defines the experience',
      timeline: [
        { year: 'Assessment', text: 'Every process starts with a complete reading of the case, not a generic routine.' },
        { year: 'Treatment', text: 'We combine physical resources, exercise, technology, and follow-up according to your stage.' },
        { year: 'Outcome', text: 'The final goal is to recover movement, confidence, and quality of life.' },
      ],
    },
    facilities: {
      stats: [
        { value: '4', label: 'Core areas' },
        { value: '3', label: 'Tour videos' },
        { value: '1', label: 'Integrated experience' },
      ],
      introTitle: 'Spaces that support treatment',
      introText:
        'These are not decorative areas. Each one serves a concrete purpose in the therapeutic process and helps the experience feel more fluid.',
      visitNotes: [
        'Clear circulation from reception to treatment areas.',
        'Zones designed for active sessions as well as recovery.',
        'Bright visual language in light mode and deeper atmosphere in dark mode.',
      ],
    },
    gallery: {
      collectionsTitle: 'Visual journeys',
      collections: [
        {
          title: 'Movement areas',
          description: 'Pool, guided exercise, and functional recovery connected in one visual path.',
        },
        {
          title: 'Treatment environments',
          description: 'Rooms and equipment that reinforce clinical confidence and comfort.',
        },
        {
          title: 'Spatial details',
          description: 'Textures, light, and material choices that make the clinic feel more human.',
        },
      ],
    },
    testimonials: {
      stats: [
        { value: 'Reviews', label: 'Read on Google' },
        { value: 'Patients', label: 'Highlighted reviews' },
        { value: 'Google', label: 'Main source' },
      ],
      trustPoints: [
        'Reviews that are visible and easy to verify',
        'Reviews published by their authors',
        'A warm tone without exaggerated promises',
      ],
      spotlightTitle: 'Read the original reviews',
      spotlightText:
        'Find the reviews published on Google Maps and read each original review there.',
    },
    contact: {
      responseTitle: 'Direct, fast response',
      responseText:
        'WhatsApp is the main channel to answer questions, guide the right service choice, and help you book without extra friction.',
      stepsTitle: 'Before your visit',
      steps: [
        'Tell us briefly what you need or what symptoms you are dealing with.',
        'We help identify the most appropriate service or evaluation.',
        'We share hours, location, and the next steps for your appointment.',
      ],
      mapTitle: 'Clinic location',
      mapText:
        'We are in San Antonio Tlayacapan, with convenient access for patients from Chapala, Ajijic, and nearby areas.',
    },
    blog: {
      featuredTitle: 'Featured reads',
      featuredText:
        'Short, useful articles that explain concepts we see often in clinic: pain, recovery, exercise, and wellness.',
      regularTitle: 'More articles',
      ctaTitle: 'Want more personalized guidance?',
      ctaText:
        'If you would rather talk about your own case than a general scenario, we can help define the next step on WhatsApp.',
    },
  },
} as const satisfies Record<Language, unknown>;
