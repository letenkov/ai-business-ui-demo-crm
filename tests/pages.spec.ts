import { expect, test } from '@playwright/test'

test('Pages serves JS and CSS under the project path after reload', async ({ page, baseURL }) => {
  const assets = new Set<string>()
  const errors: string[] = []
  page.on('requestfailed', request => errors.push(request.url()))
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url())
    if (['stylesheet', 'script'].includes(response.request().resourceType())) {
      assets.add(response.url())
    }
  })
  await page.goto('./')
  const search = page.getByRole('textbox', { name: 'Название клиента' })
  await expect(search).toBeVisible()
  await page.reload()
  await expect(search).toBeVisible()
  await expect(page).toHaveURL(baseURL!)
  expect(errors).toEqual([])
  expect([...assets]).toEqual(expect.arrayContaining([
    expect.stringMatching(/\.js$/), expect.stringMatching(/\.css$/),
  ]))
  for (const asset of assets) expect(asset.startsWith(baseURL + 'assets/')).toBe(true)
})
