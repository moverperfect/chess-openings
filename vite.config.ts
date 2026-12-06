/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Bind to 0.0.0.0 so the app is reachable from other machines on the LAN.
  server: { host: '0.0.0.0', port: 5173 },
  preview: { host: '0.0.0.0', port: 4173 },
  // The data tests walk every repertoire line and every explorer slice, so they grow with each repertoire, and on a
  // shared machine under load they ran past vitest's 5 s default. 30 s still catches a hang.
  test: { testTimeout: 30_000 },
});
