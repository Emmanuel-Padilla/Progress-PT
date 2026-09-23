import { brotliCompressSync, gzipSync, constants } from 'node:zlib';
import { readdir, readFile, writeFile } from 'node:fs/promises';
async function compress(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = `${dir}/${entry.name}`;
    if (entry.isDirectory()) await compress(file);
    else if (/\.(html|css|js|json|xml|svg)$/.test(file)) {
      const data = await readFile(file);
      await writeFile(`${file}.br`, brotliCompressSync(data, { params: { [constants.BROTLI_PARAM_QUALITY]: 7 } }));
      await writeFile(`${file}.gz`, gzipSync(data, { level: 9 }));
    }
  }
}
await compress('dist');
console.log('Generated Brotli and gzip variants for text assets.');
