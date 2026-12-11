import recepcion from '@/assets/images/clinic/recepcion-clinica.webp';
import atencion from '@/assets/images/clinic/atencion-fisioterapia.webp';
import polea from '@/assets/images/clinic/ejercicio-polea.webp';
import camaraNueva from '@/assets/images/clinic/camara-abierta.webp';
import pesas from '@/assets/images/clinic/mancuernas.webp';
import movilidad from '@/assets/images/clinic/movilidad-tobillo.webp';
import gimnasio from '@/assets/images/clinic/gimnasio-clinica.webp';
import saunaNuevo from '@/assets/images/clinic/sauna-banca.webp';
import kettlebells from '@/assets/images/clinic/pesas-funcionales.webp';
import sesionCamara from '@/assets/images/clinic/sesion-hiperbarica.webp';
import terapiaTobillo from '@/assets/images/clinic/terapia-tobillo.webp';
import terapiaEspalda from '@/assets/images/clinic/terapia-espalda.webp';
import equipoCamara from '@/assets/images/clinic/equipo-hiperbarico.webp';
import bienvenida from '@/assets/images/clinic/bienvenida-clinica.webp';
import saunaDetalle from '@/assets/images/clinic/sauna-interior.webp';
import pesasLigeras from '@/assets/images/clinic/pesas-rehabilitacion.webp';
import red from '@/assets/images/clinic/red-entrenamiento.webp';
import bicicleta from '@/assets/images/clinic/bicicleta-rehabilitacion.webp';
import sesionSauna from '@/assets/images/clinic/sesion-sauna.webp';
import ambienteSauna from '@/assets/images/clinic/ambiente-sauna.webp';
import alberca1 from '@/assets/images/gallery/alberca-1.webp';
import camara from '@/assets/images/gallery/camara.webp';
import ejercicio from '@/assets/images/gallery/ejercicio.webp';
import entrada from '@/assets/images/gallery/entrada.webp';
import facility1 from '@/assets/images/gallery/facility-01.webp';
import facility2 from '@/assets/images/gallery/facility-02.webp';
import facility3 from '@/assets/images/gallery/facility-03.webp';
import alberca2 from '@/assets/images/gallery/alberca-2.webp';
import alberca3 from '@/assets/images/gallery/alberca-3.webp';
import alberca4 from '@/assets/images/gallery/alberca-4.webp';
import camaraHiperbarica from '@/assets/images/gallery/camara-hiperbarica.webp';

export interface GalleryItemDef {
  id: 'recepcion' | 'atencion' | 'polea' | 'camaraNueva' | 'pesas' | 'movilidad' | 'gimnasio' | 'saunaNuevo' | 'kettlebells' | 'sesionCamara' | 'terapiaTobillo' | 'terapiaEspalda' | 'equipoCamara' | 'bienvenida' | 'saunaDetalle' | 'pesasLigeras' | 'red' | 'bicicleta' | 'sesionSauna' | 'ambienteSauna' | 'alberca1' | 'camara' | 'ejercicio' | 'entrada' | 'facility1' | 'facility2' | 'facility3' | 'alberca2' | 'camaraHiperbarica' | 'alberca3' | 'alberca4';
  src: string;
  category: 'facility' | 'treatment' | 'other';
  aspect: 'square' | 'portrait' | 'landscape';
}

export const galleryItems: GalleryItemDef[] = [
  { id: 'recepcion', src: recepcion, category: 'facility', aspect: 'landscape' },
  { id: 'atencion', src: atencion, category: 'treatment', aspect: 'landscape' },
  { id: 'polea', src: polea, category: 'treatment', aspect: 'portrait' },
  { id: 'camaraNueva', src: camaraNueva, category: 'facility', aspect: 'landscape' },
  { id: 'pesas', src: pesas, category: 'facility', aspect: 'portrait' },
  { id: 'movilidad', src: movilidad, category: 'treatment', aspect: 'landscape' },
  { id: 'gimnasio', src: gimnasio, category: 'facility', aspect: 'portrait' },
  { id: 'saunaNuevo', src: saunaNuevo, category: 'facility', aspect: 'landscape' },
  { id: 'kettlebells', src: kettlebells, category: 'facility', aspect: 'portrait' },
  { id: 'sesionCamara', src: sesionCamara, category: 'treatment', aspect: 'landscape' },
  { id: 'terapiaTobillo', src: terapiaTobillo, category: 'treatment', aspect: 'landscape' },
  { id: 'terapiaEspalda', src: terapiaEspalda, category: 'treatment', aspect: 'landscape' },
  { id: 'equipoCamara', src: equipoCamara, category: 'facility', aspect: 'landscape' },
  { id: 'bienvenida', src: bienvenida, category: 'facility', aspect: 'landscape' },
  { id: 'saunaDetalle', src: saunaDetalle, category: 'facility', aspect: 'landscape' },
  { id: 'pesasLigeras', src: pesasLigeras, category: 'facility', aspect: 'portrait' },
  { id: 'red', src: red, category: 'facility', aspect: 'portrait' },
  { id: 'bicicleta', src: bicicleta, category: 'facility', aspect: 'portrait' },
  { id: 'sesionSauna', src: sesionSauna, category: 'other', aspect: 'portrait' },
  { id: 'ambienteSauna', src: ambienteSauna, category: 'other', aspect: 'portrait' },
  { id: 'entrada', src: entrada, category: 'facility', aspect: 'landscape' },
  { id: 'alberca1', src: alberca1, category: 'facility', aspect: 'landscape' },
  { id: 'ejercicio', src: ejercicio, category: 'facility', aspect: 'landscape' },
  { id: 'camaraHiperbarica', src: camaraHiperbarica, category: 'treatment', aspect: 'landscape' },
  { id: 'facility2', src: facility2, category: 'other', aspect: 'portrait' },
  { id: 'camara', src: camara, category: 'treatment', aspect: 'landscape' },
  { id: 'facility1', src: facility1, category: 'other', aspect: 'landscape' },
  { id: 'alberca2', src: alberca2, category: 'facility', aspect: 'square' },
  { id: 'facility3', src: facility3, category: 'other', aspect: 'landscape' },
  { id: 'alberca3', src: alberca3, category: 'facility', aspect: 'portrait' },
  { id: 'alberca4', src: alberca4, category: 'facility', aspect: 'portrait' },
];

// Curated opening selection; the gallery page retains the complete collection.
export const featuredGalleryItems = galleryItems.slice(0, 10);
