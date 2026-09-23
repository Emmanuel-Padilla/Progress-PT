import type { Language } from '@/types';
import rehabPoster from '@/assets/images/video-posters/rehabilitacion-video.webp';
import chamberPoster from '@/assets/images/video-posters/camara-hiperbarica-video.webp';
import poolPoster from '@/assets/images/video-posters/alberca-video.webp';
import gymPoster from '@/assets/images/video-posters/gimnasio-video.webp';
import strengthPoster from '@/assets/images/video-posters/fortalecimiento-video.webp';

export interface VideoDef {
  key: 'rehab' | 'chamber' | 'pool' | 'gym' | 'strength';
  src: string;
  poster: string;
  width: number;
  height: number;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export const clinicVideos = {
  rehab: {
    key: 'rehab', src: '/videos/optimized/rehabilitacion.mp4', poster: rehabPoster, width: 1280, height: 720,
    title: { es: 'La recuperación, en movimiento', en: 'Recovery in motion' },
    description: { es: 'Una mirada al trabajo de movilidad y fortalecimiento de piernas en nuestra área de rehabilitación.', en: 'A look at leg mobility and strengthening work in our rehabilitation area.' },
  },
  chamber: {
    key: 'chamber', src: '/videos/optimized/camara-hiperbarica.mp4', poster: chamberPoster, width: 1280, height: 720,
    title: { es: 'Conoce nuestra cámara hiperbárica', en: 'See our hyperbaric chamber' },
    description: { es: 'Acércate al espacio y al equipo que utilizamos durante una sesión en Progress PT.', en: 'Take a closer look at the space and equipment used during a session at Progress PT.' },
  },
  pool: {
    key: 'pool', src: '/videos/optimized/alberca.mp4', poster: poolPoster, width: 1280, height: 720,
    title: { es: 'Un espacio para moverte en el agua', en: 'A space to move in the water' },
    description: { es: 'Conoce de cerca nuestra alberca interior, un espacio dedicado a la terapia acuática.', en: 'Discover our indoor pool, a dedicated space for aquatic therapy.' },
  },
  gym: {
    key: 'gym', src: '/videos/optimized/gimnasio.mp4', poster: gymPoster, width: 1280, height: 720,
    title: { es: 'Recorre nuestro gimnasio', en: 'Step inside our gym' },
    description: { es: 'Explora el área de ejercicio y el equipamiento de nuestra clínica.', en: 'Explore the exercise area and equipment at our clinic.' },
  },
  strength: {
    key: 'strength', src: '/videos/optimized/fortalecimiento.mp4', poster: strengthPoster, width: 720, height: 1280,
    title: { es: 'Fuerza y control en cada movimiento', en: 'Strength and control in every movement' },
    description: { es: 'Un vistazo al ejercicio de fuerza con polea dentro de las instalaciones de Progress PT.', en: 'A look at cable strength training inside the Progress PT facilities.' },
  },
} satisfies Record<string, VideoDef>;

export const videos: VideoDef[] = [clinicVideos.rehab, clinicVideos.chamber, clinicVideos.pool, clinicVideos.gym, clinicVideos.strength];
