import { defineConfig } from 'vite';
import angular from '@angular-devkit/build-angular/vite';

export default defineConfig({
  plugins: [angular()],
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
});

