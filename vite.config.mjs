import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    // Served under https://<user>.github.io/Capstone-react/
    base: '/Capstone-react/',
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        css: false,
        // Unit tests live in src; the Playwright specs under e2e/ run separately.
        include: ['src/**/*.test.{ts,tsx}'],
    },
});
