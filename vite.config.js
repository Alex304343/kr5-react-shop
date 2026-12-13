import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';


// /kr5-react-shop/ сразу для нормальной работы github pages
export default defineConfig({
  plugins: [react()],
  base: '/kr5-react-shop/',
});
