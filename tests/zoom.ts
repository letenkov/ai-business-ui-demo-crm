import { chromium, test as base, type Page } from '@playwright/test'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

export const test = base.extend<{ zoom: 1 | 2 }>({
  zoom: [1, { option: true }],
  page: async ({ page, zoom, channel, baseURL }, use) => {
    if (zoom === 1) return use(page)

    // Chromium stores the default zoom as a logarithm with base 1.2.
    // Use a disposable profile and verify the effective CSS viewport in the test.
    const profile = await mkdtemp(join(tmpdir(), 'crm-zoom-'))
    try {
      await mkdir(join(profile, 'Default'))
      const level = Math.log(zoom) / Math.log(1.2)
      await writeFile(join(profile, 'Default', 'Preferences'), JSON.stringify({
        partition: { default_zoom_level: { x: level } },
      }))
      const context = await chromium.launchPersistentContext(profile, {
        channel, baseURL, viewport: { width: 1440, height: 900 },
      })
      try {
        await use(context.pages()[0])
      } finally {
        await context.close()
      }
    } finally {
      await rm(profile, { recursive: true, force: true })
    }
  },
})

// At browser zoom Playwright's CSS clip can shift the image after scrolling.
// Capture the actual Chromium viewport without passing a clip rectangle.
export async function captureViewport(page: Page, path: string) {
  const session = await page.context().newCDPSession(page)
  try {
    const { data } = await session.send('Page.captureScreenshot', { format: 'png' })
    await writeFile(path, data, 'base64')
  } finally {
    await session.detach()
  }
}
