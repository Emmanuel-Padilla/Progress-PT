import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';

// Keep the camera originals untouched. Only these WebP exports are used by the site.
const photos = [
  ['04257', 'terapia-tobillo'], ['04260', 'atencion-fisioterapia'],
  ['04264', 'movilidad-tobillo'], ['04269', 'terapia-espalda', 'ARW'],
  ['04277', 'sesion-hiperbarica'], ['04279', 'equipo-hiperbarico'],
  ['04282', 'camara-abierta'], ['04287', 'recepcion-clinica'],
  ['04289', 'bienvenida-clinica'], ['04291', 'sauna-interior'],
  ['04292', 'sauna-banca', 'ARW'], ['04299', 'mancuernas'],
  ['04302', 'pesas-funcionales'], ['04304', 'pesas-rehabilitacion'],
  ['04309', 'gimnasio-clinica'], ['04310', 'red-entrenamiento'],
  ['04312', 'bicicleta-rehabilitacion'], ['04317', 'sesion-sauna'],
  ['04322', 'ambiente-sauna'], ['04324', 'ejercicio-polea'],
];

// Sony RAW files contain a camera-rendered JPEG preview; no RAW decoder is required.
async function cameraPreview(file) {
  const data = await readFile(file);
  let offset = 0;
  let best;
  while ((offset = data.indexOf(Buffer.from([0xff, 0xd8, 0xff]), offset)) !== -1) {
    const end = data.indexOf(Buffer.from([0xff, 0xd9]), offset + 3);
    if (end !== -1) {
      const candidate = data.subarray(offset, end + 2);
      try {
        const { width } = await sharp(candidate).metadata();
        if (width >= 1600 && (!best || candidate.length > best.length)) best = candidate;
      } catch { /* Skip non-image byte sequences in the RAW data. */ }
    }
    offset += 3;
  }
  if (!best) throw new Error(`No usable camera preview in ${file}`);
  return best;
}

await mkdir('src/assets/images/clinic', { recursive: true });
for (const [id, name, extension = 'JPG'] of photos) {
  const file = `public/images/DSC${id}.${extension}`;
  const input = extension === 'ARW' ? await cameraPreview(file) : file;
  await sharp(input).rotate().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 }).toFile(`src/assets/images/clinic/${name}.webp`);
}
console.log(`Exported ${photos.length} clinic photos. Run npm run optimize:images to refresh responsive variants.`);
