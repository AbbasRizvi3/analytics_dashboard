import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['dayjs', 'react-datepicker'],
    exclude: []
  },
  build: {
    rollupOptions: {
      external: [],
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          charts: ['recharts'],
          date: ['dayjs', 'react-datepicker']
        }
      }
    }
  },
  resolve: {
    dedupe: ['dayjs']
  }
})
