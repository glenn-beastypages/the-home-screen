/* Real native Play controls, delayed posters and review switching. BASE selects live; BROWSER=webkit selects iPhone. */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { createServer } from 'node:net'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium, devices, webkit } from 'playwright'
import { freshTestDb } from './pgtest.mjs'
import { navigate } from './live-navigation.mjs'
const iphone = process.env.BROWSER === 'webkit'
const live = process.env.BASE
const reserve = createServer()
await new Promise((resolve) => reserve.listen(0, '127.0.0.1', resolve))
const port = reserve.address().port
await new Promise((resolve) => reserve.close(resolve))
const base = live ?? 'http://127.0.0.1:' + port
const capture = process.env.SCREENSHOT_DIR
if (capture) mkdirSync(capture, { recursive: true })
const db = live ? null : await freshTestDb('review_playback')
const instance = db ? spawn(process.execPath, ['--import', 'tsx', 'server/index.ts'], {
  stdio: ['ignore', 'ignore', 'inherit'],
  env: {
    ...process.env, PORT: String(port), NODE_ENV: 'development', DATABASE_URL: db.url,
    GOODS_ENABLED: '1', GOODS_DATABASE_URL: db.url, GOODS_DEMO_CATALOG: '1',
    GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '', RESEND_API_KEY: '', LEAD_EMAIL: '',
  },
}) : null

let browser
try {
  if (instance) {
    let ready = false
    for (let attempt = 0; attempt < 80; attempt += 1) {
      const response = await fetch(base + '/goods/api/health', { signal: AbortSignal.timeout(1000) }).catch(() => null)
      if (response?.ok) { ready = true; break }
      if (instance.exitCode !== null) break
      await delay(400)
    }
    assert(ready, 'The local host has not started')
  }
  browser = await (iphone ? webkit : chromium).launch(iphone ? {} : { channel: 'chrome', args: ['--mute-audio'] })
  const page = await browser.newPage(iphone ? devices['iPhone 13'] : { viewport: { width: 1380, height: 900 } })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.setDefaultTimeout(15000)
  // Force an uncached, delayed poster to exercise the loading transition.
  await page.route('**/*poster*qaPlayback*', async route => {
    await delay(750)
    await route.continue().catch(() => {})
  })
  let sequence = 0
  const metrics = video => video.evaluate(el => ({
    height: el.getBoundingClientRect().height,
    top: el.getBoundingClientRect().top,
    scroll: el.closest('.nav-scroll').scrollTop,
    source: el.getAttribute('src'),
  }))
  const nativePlay = async video => {
    const box = await video.boundingBox()
    assert(box && box.height > 100, 'The reel reserves its height before loading')
    const x = iphone ? box.x + box.width / 2 : box.x + 24
    const y = iphone ? box.y + box.height / 2 : box.y + box.height - 48
    if (iphone) await page.touchscreen.tap(x, y)
    else await page.mouse.click(x, y)
    await page.waitForFunction(el => el.currentTime > .1 && !el.paused && !el.error,
      await video.elementHandle(), { timeout: 15000 })
  }
  // Enter through Search before measuring a cold play. Offscreen logos
  // must not tie up the connection while the selected review is starting.
  const icons = new Set()
  const countIcon = (request) => {
    const path = new URL(request.url()).pathname
    if (path.startsWith('/icons/')) icons.add(path)
  }
  page.on('request', countIcon)
  await navigate(page, base + '/search')
  await page.waitForFunction(() => document.querySelector('.app-window')?.style.willChange === 'auto')
  const businesses = page.locator('.search-body .search-brand')
  const count = await businesses.count()
  assert(count > 100, 'Full directory is available')
  await businesses.first().locator('svg[width="44"]').waitFor()
  assert(icons.size < count / 2, 'Search must defer offscreen logo requests')
  page.off('request', countIcon)
  const last = businesses.last()
  await last.scrollIntoViewIfNeeded()
  await last.locator('svg[width="44"]').waitFor()
  const search = page.getByPlaceholder('Dishes, businesses, categories, cities')
  await search.fill('@rainaiscrazy')
  const creator = businesses.filter({ hasText: 'Raina Huang' })
  await creator.click()
  await page.getByRole('heading', { name: 'Raina Huang', exact: true }).waitFor()
  await page.waitForFunction(() => document.querySelector('.app-window')?.style.willChange === 'auto')
  const mikiya = page.locator('.foodie-review').filter({ hasText: 'Mikiya Wagyu Shabu House' })
  await mikiya.locator('.foodie-review-head').click()
  const clip = mikiya.locator('video')
  await clip.scrollIntoViewIfNeeded()
  await nativePlay(clip)
  console.log('Played a review from Search', icons.size, 'initial icons for', count, 'rows')

  for (const brand of ['b_noodledynasty', 'b_calialley', 'b_foodiephoebe8food']) {
    await navigate(page, base + '/?b=' + brand)
    await page.locator('.brand-hero').first().waitFor()
    await page.waitForFunction(() => document.querySelector('.app-window')?.style.willChange === 'auto')
    const rows = page.locator('.foodie-review')
    assert(await rows.count() > 1, 'A real page with multiple reviews')
    let previousVideo
    for (const index of [0, 1, 0]) {
      const row = rows.nth(index)
      await row.locator('.foodie-review-head').click()
      const video = row.locator('video')
      await video.waitFor({ state: 'attached' })
      if (previousVideo) await page.waitForFunction(el => !el.isConnected && el.paused, previousVideo, { timeout: 3000 })
      await video.evaluate((el, sequence) => { el.poster += '?qaPlayback=' + sequence }, ++sequence)
      const empty = await metrics(video)
      assert(empty.height > 100, 'Video must not collapse while its poster loads')
      await video.evaluate(async el => {
        const image = new Image()
        image.src = el.poster
        await image.decode()
      })
      await page.waitForTimeout(100)
      const loaded = await metrics(video)
      assert(Math.abs(empty.height - loaded.height) < 1, 'Poster loading must not move the next review')
      assert(Math.abs(empty.scroll - loaded.scroll) < 2, 'Poster loading must not scroll the review')
      await video.scrollIntoViewIfNeeded()
      const before = await metrics(video)
      await nativePlay(video)
      const after = await metrics(video)
      assert.equal(after.source, before.source, 'Play must keep the selected review')
      assert(Math.abs(after.height - before.height) < 1, 'Metadata must not resize the video')
      assert(Math.abs(after.scroll - before.scroll) < 2, 'Playing must not jump down the page')
      assert.equal(await rows.locator('.foodie-review-head[aria-expanded="true"]').count(), 1)
      assert.equal(await row.locator('.foodie-review-head').getAttribute('aria-expanded'), 'true')
      if (!iphone && index === 1) {
        const box = await video.boundingBox()
        // Chromium's native transport controls: pause, sound, timeline, resume.
        await page.mouse.click(box.x + 24, box.y + box.height - 48)
        await page.waitForFunction(el => el.paused, await video.elementHandle())
        await page.mouse.click(box.x + box.width - 120, box.y + box.height - 48)
        await page.waitForFunction(el => !el.muted, await video.elementHandle())
        await page.mouse.click(box.x + box.width - 120, box.y + box.height - 48)
        await page.waitForFunction(el => el.muted, await video.elementHandle())
        await page.mouse.click(box.x + box.width / 2, box.y + box.height - 22)
        await page.waitForFunction(el => el.currentTime > el.duration * .25 && el.paused, await video.elementHandle())
        await nativePlay(video)
        console.log('Native pause, sound, seek and resume', brand)
      }
      console.log('Real play control, stable frame and selected review', brand, index)
      if (capture && index === 1) await page.screenshot({ path: capture + '/' + brand + '.png' })
      previousVideo = await video.elementHandle()
    }
  }
  assert.deepEqual(errors, [])
  console.log('PASS review playback', iphone ? 'iPhone WebKit' : 'Chrome', base)
} finally {
  await browser?.close()
  if (instance && instance.exitCode === null && instance.signalCode === null) {
    const stopped = new Promise((resolve) => instance.once('exit', resolve))
    instance.kill('SIGTERM')
    await stopped
  }
  await db?.drop()
}
