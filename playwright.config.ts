import { defineConfig, devices } from '@playwright/test';

// Small end-to-end layer: a real browser over the built dev server. Run with
// `npm run test:e2e`. The unit tests (Vitest) stay the fast default.
export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    use: {
        baseURL: 'http://localhost:5173',
        trace: 'on-first-retry',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: {
        command: 'npm run dev',
        url: 'http://localhost:5173/Capstone-react/',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    },
});
