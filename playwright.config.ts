import { defineConfig } from '@playwright/test'

const preview = process.env.PW_PREVIEW === '1'
const port = preview ? 4188 : 5188
const path = preview ? '/ai-business-ui-demo-crm/' : '/'
const baseURL = `http://127.0.0.1:${port}${path}`

export default defineConfig({
  testDir: './tests',
  testIgnore: preview ? [] : ['**/pages.spec.ts'],
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL ?? 'chromium',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: `npm run ${preview ? 'preview' : 'dev'} -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: false,
  },
})
