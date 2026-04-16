import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import obfuscator from 'vite-plugin-javascript-obfuscator'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    obfuscator({
      // Sólo ofusca cuando construimos para producción (npm run build)
      apply: 'build', 
      exclude: [/node_modules/, /\.html$/],
      options: {
        compact: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 0.5,
        deadCodeInjection: true,
        deadCodeInjectionThreshold: 0.3,
        debugProtection: false, /* Puesto en false para no bloquearte a ti temporalmente */
        disableConsoleOutput: true, /* Previene leaks del log */
        identifierNamesGenerator: 'hexadecimal',
        log: false,
        renameGlobals: false,
        selfDefending: true,
        stringArray: true,
        stringArrayEncoding: ['base64'],
        stringArrayThreshold: 0.8,
        unicodeEscapeSequence: false
      }
    })
  ],
  build: {
    // Desactiva los sourcemaps para evitar que cualquiera pueda ver tu código fuente original en la pestaña Sources
    sourcemap: false
  }
})
