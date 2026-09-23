import { execFileSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';

// Camera originals stay untouched; pages use these smaller, streaming-friendly exports.
const clips = [
  ['C5129', 'rehabilitacion', 4],
  ['C5142', 'camara-hiperbarica', 6],
  ['C5164', 'alberca', 2],
  ['C5186', 'gimnasio', 5],
  ['C5208', 'fortalecimiento', 7],
];
await mkdir('public/videos/optimized', { recursive: true });
await mkdir('src/assets/images/video-posters', { recursive: true });
for (const [source, name, posterTime] of clips) {
  const output = `public/videos/optimized/${name}.mp4`;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', `public/videos/${source}.MP4`,
    '-map', '0:v:0', '-map', '0:a:0?', '-vf', 'scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1',
    '-r', '24000/1001', '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', '-map_metadata', '-1', output]);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(posterTime), '-i', output,
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', `src/assets/images/video-posters/${name}-video.webp`]);
  console.log(`Prepared ${name}`);
}
