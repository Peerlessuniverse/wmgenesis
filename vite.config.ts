import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true,
          secure: false,
        }
      }
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          partners: path.resolve(__dirname, 'WMGpartners.html'),
          privasi: path.resolve(__dirname, 'kebijakan-privasi.html'),
          syarat: path.resolve(__dirname, 'syarat-ketentuan.html'),
          pembelian: path.resolve(__dirname, 'pembelian-sukses.html'),
          lpwmg: path.resolve(__dirname, 'lpwmg.html'),
          checkout: path.resolve(__dirname, 'checkout.html'),
          order: path.resolve(__dirname, 'order.html'),
          admin: path.resolve(__dirname, 'admin.html'),
          kasihterima: path.resolve(__dirname, 'kasihterima-semesta.html'),
          akses: path.resolve(__dirname, 'akses-ebook.html'),
        },
      },
    },
  };
});
