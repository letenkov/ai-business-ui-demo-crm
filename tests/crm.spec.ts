import { expect, type Locator, type Page } from '@playwright/test'
import { captureViewport, test } from './zoom'

function directory(page: Page) {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  return {
    button,
    field: page.getByRole('textbox', { name: 'Название клиента' }),
    rows: page.getByRole('listitem'),
    parus: button('Бюро Парус'),
    heading: page.getByRole('heading', { name: 'Бюро Парус', level: 2 }),
    back: button('Назад к списку'),
    clear: button('Очистить'),
    theme: page.locator('.abu-theme'),
  }
}

async function checkFocus(target: Locator) {
  await expect(target).toBeFocused()
  await expect(target).toBeInViewport({ ratio: 1 })
  await expect(target).toBeVisible()
  expect(await target.evaluate(node => {
    const rect = node.getBoundingClientRect()
    const style = getComputedStyle(node)
    const ring = parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth)
    const inside = rect.top >= ring && rect.bottom + ring <= innerHeight
      && rect.left >= ring && rect.right + ring <= innerWidth
    return inside && node.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
  })).toBe(true)
}

async function checkLayout(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth)
  )
  const rows = directory(page).rows
  for (const row of await rows.all()) {
    const name = row.getByRole('button')
    const status = row.getByText('Активен', { exact: true })
    for (const item of [name, status]) {
      await expect(item).toBeVisible()
      expect(await item.evaluate(el => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight)).toBe(true)
    }
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1, name: 'Клиенты' })).toBeVisible()
})

for (const [width, zoom] of [[360, 1], [768, 1], [1440, 1], [1440, 2]] as const) {
  test.describe(`${width}px at ${zoom * 100}%`, () => {
    test.use({ zoom })
    for (const palette of ['emerald', 'indigo']) {
      test(`keyboard flow · ${palette}`, async ({ page }, info) => {
        if (zoom === 1) {
          await page.setViewportSize({ width, height: 900 })
        } else {
          await expect.poll(() => page.evaluate(() => [innerWidth, innerHeight, devicePixelRatio]))
            .toEqual([width / zoom, 900 / zoom, zoom])
        }
        const { button, field, rows, parus, heading, back, clear, theme } = directory(page)
        const press = (key: string) => page.keyboard.press(key)
        async function snapshot(state: string) {
          await checkLayout(page)
          const path = info.outputPath(`${palette}-${width}-${state}.png`)
          if (zoom === 2) await captureViewport(page, path)
          else await page.screenshot({ path, fullPage: true })
        }

        await expect(rows).toHaveCount(3)
        await expect(theme).toHaveAttribute('data-theme', 'emerald')
        for (const target of [button('Клиенты'), button('О проекте'), button('Включить тему indigo')]) {
          await press('Tab')
          await checkFocus(target)
        }
        if (palette === 'indigo') await press('Enter')
        await expect(theme).toHaveAttribute('data-theme', palette)
        await press('Tab')
        await checkFocus(clear)
        await press('Tab')
        await checkFocus(field)
        await snapshot('list')
        await page.keyboard.type('парус')
        await expect(rows).toHaveCount(1)
        await press('Tab')
        await checkFocus(parus)
        if (zoom === 2) await snapshot('result')
        await press('Enter')
        await checkFocus(heading)
        await expect(page.getByText('Контакт · Анна К.')).toBeVisible()
        await snapshot('card')
        await press('Tab')
        await checkFocus(back)
        await press('Enter')
        await checkFocus(parus)
        await expect(heading).toHaveCount(0)
        await expect(field).toHaveValue('парус')
        await press('Enter')
        await checkFocus(heading)

        // The card follows the result list in DOM order.
        await press('Shift+Tab')
        await checkFocus(parus)
        await press('Shift+Tab')
        await checkFocus(field)
        await press('ControlOrMeta+a')
        await page.keyboard.type('zzz')
        await expect(heading).toHaveCount(0)
        await expect(rows).toHaveCount(0)
        await expect(page.getByText('Совпадений нет')).toBeVisible()
        await checkFocus(field)
        await snapshot('empty')
        await press('Shift+Tab')
        await checkFocus(clear)
        await press('Enter')
        await checkFocus(field)
        await expect(field).toHaveValue('')
        await expect(rows).toHaveCount(3)

        await page.keyboard.type(' ПАРУС ')
        await expect(rows).toHaveCount(1)
        await expect(parus).toBeVisible()
        await press('ControlOrMeta+a')
        await press('Backspace')
        await expect(rows).toHaveCount(3)
        await expect(rows.getByRole('button')).toHaveText(['Студия Север', 'Бюро Парус', 'Группа Вектор'])
      })
    }
  })
}

test('changing clients never carries over a contact', async ({ page }) => {
  const { button, parus, heading, field } = directory(page)
  await parus.click()
  await checkFocus(heading)
  await button('Студия Север').click()
  const card = page.getByRole('region', { name: 'Студия Север' })
  await expect(card).toBeVisible()
  await expect(heading).toHaveCount(0)
  await expect(page.getByText(/Контакт|Анна К/)).toHaveCount(0)
  await field.fill('север')
  await expect(card).toHaveCount(0)
})

test('theme and navigation preserve selection until reload', async ({ page }) => {
  const { button, theme, field, parus, heading, back, rows } = directory(page)
  await field.fill('пар')
  await parus.click()
  for (const next of ['indigo', 'emerald']) {
    await button('Включить тему ' + next).click()
    await expect(theme).toHaveAttribute('data-theme', next)
    await expect(field).toHaveValue('пар')
    await expect(heading).toBeVisible()
    await expect(button('Включить тему ' + (next === 'indigo' ? 'emerald' : 'indigo'))).toBeFocused()
  }
  await button('О проекте').click()
  await expect(page.getByText(/синтетические/)).toBeVisible()
  await expect(page.getByRole('link', { name: /AI Business UI 1\.0\.0/ })).toHaveAttribute(
    'href', 'https://github.com/letenkov/ai-business-ui/releases/tag/v1.0.0'
  )
  await button('Клиенты').click()
  await expect(button('Клиенты')).toBeFocused()
  await expect(field).toHaveValue('пар')
  await expect(heading).toBeVisible()
  await back.click()
  await checkFocus(parus)
  await parus.click()
  await button('Включить тему indigo').click()
  await page.reload()
  await expect(theme).toHaveAttribute('data-theme', 'emerald')
  await expect(field).toHaveValue('')
  await expect(rows).toHaveCount(3)
  await expect(heading).toHaveCount(0)
})

test('unavailable opener returns focus to search', async ({ page }) => {
  const { parus, back, field } = directory(page)
  await parus.click()
  await parus.evaluate(button => button.setAttribute('disabled', ''))
  await back.click()
  await checkFocus(field)
})
