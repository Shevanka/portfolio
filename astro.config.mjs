import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://shevanka.my.id',
  vite: {
    plugins: [tailwindcss()],
  },
});
