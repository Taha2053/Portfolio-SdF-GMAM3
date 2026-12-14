import { defineConfig } from '@playwright/test'

// Tests de bout en bout du portfolio, sur le site construit (npm run build), à 1440 px et à 390 px
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4173/Portfolio-SdF-GMAM3/',
    channel: 'chromium',
  },
  projects: [
    { name: 'ordinateur-1440', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'telephone-390', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173/Portfolio-SdF-GMAM3/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
