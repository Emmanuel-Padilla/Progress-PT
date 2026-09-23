import type { Language } from '@/types';
import ankleTherapy from '@/assets/images/clinic/atencion-fisioterapia.webp';
import backTherapy from '@/assets/images/clinic/terapia-espalda.webp';
import strengthExercise from '@/assets/images/clinic/ejercicio-polea.webp';

type LocalizedText = Record<Language, string>;
type LocalizedList = Record<Language, string[]>;

export interface BlogArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  content: LocalizedList;
  takeaways: LocalizedList;
  image: string;
  imageAlt: LocalizedText;
  category: 'salud' | 'rehabilitacion' | 'bienestar' | 'lesiones';
  date: string;
  readTime: number;
  featured: boolean;
}

export const blogArticles: BlogArticle[] = [
  {
    id: 'back-pain-prevention',
    slug: 'dolor-espalda-prevencion',
    title: {
      es: 'Prevención y manejo del dolor de espalda',
      en: 'Back pain prevention and management',
    },
    description: {
      es: 'Aprende cómo prevenir y manejar el dolor de espalda con hábitos, pausas activas y ejercicios simples.',
      en: 'Learn how to prevent and manage back pain with habits, movement breaks, and simple exercises.',
    },
    content: {
      es: [
        'El dolor de espalda suele aparecer cuando combinamos carga repetida, largas horas sentados y poca movilidad entre actividades. Antes de pensar en reposo absoluto, conviene identificar qué movimientos, posturas o esfuerzos lo disparan.',
        'Una estrategia efectiva incluye pausas activas, fortalecimiento progresivo y una mejor organización de la carga diaria. En consulta, solemos trabajar respiración, movilidad torácica, control lumbo-pélvico y tolerancia gradual al esfuerzo.',
        'Si el dolor ya afecta tu sueño, tu trabajo o tus actividades básicas, un plan personalizado puede ayudarte a recuperar seguridad y función sin depender solo de analgésicos.',
      ],
      en: [
        'Back pain often shows up when repetitive load, long seated hours, and limited mobility between tasks all pile up. Before defaulting to complete rest, it helps to identify which movements, postures, or efforts are actually triggering symptoms.',
        'An effective strategy usually combines movement breaks, progressive strengthening, and better daily load management. In treatment, we often focus on breathing, thoracic mobility, lumbo-pelvic control, and gradually rebuilding tolerance to effort.',
        'If pain is already affecting your sleep, work, or basic activities, a personalized plan can help you regain confidence and function without relying only on pain medication.',
      ],
    },
    takeaways: {
      es: ['Haz pausas activas cada 45-60 minutos', 'Fortalece tronco y cadera', 'Evita esperar a que el dolor sea incapacitante'],
      en: ['Take movement breaks every 45-60 minutes', 'Strengthen core and hips', 'Do not wait until pain becomes disabling'],
    },
    image: backTherapy,
    imageAlt: {
      es: 'Paciente recibiendo apoyo terapéutico para espalda',
      en: 'Patient receiving therapeutic support for back pain',
    },
    category: 'lesiones',
    date: '2026-08-15',
    readTime: 5,
    featured: true,
  },
  {
    id: 'post-surgery-recovery',
    slug: 'recuperacion-post-cirugia',
    title: {
      es: 'Recuperación después de cirugía',
      en: 'Recovery after surgery',
    },
    description: {
      es: 'Qué esperar en las primeras etapas de rehabilitación y cómo avanzar con seguridad tras una cirugía.',
      en: 'What to expect during the early stages of rehabilitation and how to progress safely after surgery.',
    },
    content: {
      es: [
        'Después de una cirugía, la recuperación no depende solo del tiempo: depende también de cómo te mueves, cuánto esfuerzo haces y qué tan bien sigues una progresión adecuada.',
        'Las primeras fases suelen enfocarse en controlar inflamación, recuperar movilidad protegida y disminuir compensaciones. Más adelante se busca fuerza, estabilidad y tolerancia a tareas específicas.',
        'Una rehabilitación bien estructurada ayuda a reducir miedo al movimiento y a retomar tus actividades con parámetros claros, en lugar de improvisar según el dolor del día.',
      ],
      en: [
        'After surgery, recovery is not only about time passing. It also depends on how you move, how much effort you apply, and whether your progression is well structured.',
        'Early phases usually focus on swelling control, protected mobility, and reducing compensations. Later stages target strength, stability, and tolerance for specific tasks.',
        'A structured rehab process helps reduce fear of movement and supports a clearer return to daily activities instead of improvising based on symptoms alone.',
      ],
    },
    takeaways: {
      es: ['Respeta las fases del proceso', 'No adelantes carga sin guía', 'El seguimiento evita compensaciones'],
      en: ['Respect the recovery phases', 'Do not rush load progression', 'Follow-up helps prevent compensations'],
    },
    image: ankleTherapy,
    imageAlt: {
      es: 'Atención de fisioterapia en tobillo en Progress PT',
      en: 'Ankle physiotherapy care at Progress PT',
    },
    category: 'rehabilitacion',
    date: '2026-08-10',
    readTime: 7,
    featured: true,
  },
  {
    id: 'strengthening-exercises',
    slug: 'ejercicios-fortalecimiento',
    title: {
      es: 'Ejercicios de fortalecimiento para la vida diaria',
      en: 'Strengthening exercises for daily life',
    },
    description: {
      es: 'Rutinas sencillas para mantener fuerza y estabilidad en casa sin equipo complejo.',
      en: 'Simple routines you can use at home to maintain strength and stability without complex equipment.',
    },
    content: {
      es: [
        'Fortalecer no significa entrenar como atleta. Para muchas personas, el objetivo principal es poder levantarse, cargar objetos, subir escaleras y caminar con mayor seguridad.',
        'Ejercicios como sentarse y levantarse, trabajo de equilibrio, puentes y caminatas con control pueden formar una base muy útil si se ajustan a tu nivel.',
        'La clave está en la constancia, la técnica y la progresión adecuada. Un programa corto y bien hecho suele funcionar mejor que rutinas largas que no se sostienen.',
      ],
      en: [
        'Strengthening does not mean training like an athlete. For many people, the real goal is standing up, carrying things, climbing stairs, and walking with more confidence.',
        'Exercises such as sit-to-stand drills, balance work, bridges, and controlled walking can build a very useful base when matched to your level.',
        'Consistency, technique, and appropriate progression matter most. A short, sustainable program is usually better than a long routine that is hard to maintain.',
      ],
    },
    takeaways: {
      es: ['Prioriza técnica antes que intensidad', 'Empieza con movimientos funcionales', 'Sé constante y progresivo'],
      en: ['Prioritize technique before intensity', 'Start with functional movements', 'Stay consistent and progressive'],
    },
    image: strengthExercise,
    imageAlt: {
      es: 'Ejercicio de fortalecimiento con polea en Progress PT',
      en: 'Cable machine strengthening exercise at Progress PT',
    },
    category: 'bienestar',
    date: '2026-08-05',
    readTime: 6,
    featured: false,
  },
  {
    id: 'manual-therapy-benefits',
    slug: 'terapia-manual-beneficios',
    title: {
      es: 'Beneficios de la terapia manual',
      en: 'Benefits of manual therapy',
    },
    description: {
      es: 'Cómo la terapia manual puede complementar ejercicio, movilidad y control del dolor.',
      en: 'How manual therapy can complement exercise, mobility work, and pain control.',
    },
    content: {
      es: [
        'La terapia manual puede ayudar a reducir rigidez, mejorar percepción de movimiento y facilitar el inicio de ejercicios terapéuticos cuando existe dolor o protección excesiva.',
        'Su mayor valor aparece cuando se combina con educación y ejercicio. No se trata solo de “desbloquear” algo, sino de crear mejores condiciones para que el cuerpo vuelva a moverse con confianza.',
        'Cada paciente responde distinto, así que la selección de técnicas debe integrarse a objetivos claros y medibles dentro del plan de rehabilitación.',
      ],
      en: [
        'Manual therapy can help reduce stiffness, improve movement awareness, and make it easier to begin therapeutic exercise when pain or guarding is present.',
        'Its greatest value usually appears when it is combined with education and exercise. The goal is not simply to “release” something, but to create better conditions for confident movement.',
        'Every patient responds differently, so technique selection should always connect to clear and measurable rehabilitation goals.',
      ],
    },
    takeaways: {
      es: ['Funciona mejor junto con ejercicio', 'Puede disminuir rigidez inicial', 'Debe responder a objetivos claros'],
      en: ['Works best alongside exercise', 'Can reduce early stiffness', 'Should support clear goals'],
    },
    image: ankleTherapy,
    imageAlt: {
      es: 'Atención de fisioterapia en Progress PT',
      en: 'Physiotherapy care at Progress PT',
    },
    category: 'salud',
    date: '2026-07-30',
    readTime: 5,
    featured: false,
  },
];
