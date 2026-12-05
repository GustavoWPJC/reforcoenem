import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:5173',
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'logica', testMatch: /logica\.spec\.ts/ },
    { name: 'desktop', testMatch: /fluxo\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', testMatch: /fluxo\.spec\.ts/, use: { ...devices['Pixel 5'] } },
  ],
})