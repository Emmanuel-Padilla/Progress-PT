import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cp } from 'node:fs/promises'
import path from 'node:path'

function clinicPublicAssets(): Plugin {
  let outDir = 'dist'
  let ssr = false
  return {
    name: 'clinic-public-assets',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
      ssr = Boolean(config.build.ssr)
    },
    async closeBundle() {
      if (ssr) return
      // Keep the full camera originals locally; publish only the prepared media.
      await cp(path.resolve(import.meta.dirname, 'public'), path.resolve(import.meta.dirname, outDir), {
        recursive: true,
        filter: source => !/^(?:DSC\d+\.(?:JPG|ARW)|C\d+\.MP4)$/i.test(path.basename(source)),
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), clinicPublicAssets()],
  build: { copyPublicDir: false },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
