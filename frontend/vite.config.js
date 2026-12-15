import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Mantém a porta e a pasta de saída que o react-scripts usava (3000 e build/)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'build',
  },
});
