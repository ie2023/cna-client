import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  console.log(`Vite config: mode=${mode}, env.API_BASE_URL=${env.API_BASE_URL}`);
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/inventory': {
          target: env.API_BASE_URL,
          changeOrigin: true,
        },
      },
    },
  };
});
