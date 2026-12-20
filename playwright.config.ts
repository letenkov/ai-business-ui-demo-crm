import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:5188'

export default defineConfig({
  testDir: './tests',
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL ?? 'chromium',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5188 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
})
