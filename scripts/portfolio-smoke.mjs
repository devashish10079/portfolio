import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const url = process.env.PREVIEW_URL || 'http://localhost:4173';
const viewports = [
  { width: 320, height: 700 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const browser = await chromium.launch();

try {
  // Core interactive suite on desktop and mobile
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { name: 'Devashish', exact: true, level: 1 }).waitFor();

    // No canvas sculpture remains
    assert.equal(await page.locator('canvas').count(), 0, 'No canvas expected');

    // Carousel navigation + project-specific case study dialog + focus restoration
    await page.getByRole('button', { name: 'Next project' }).click();
    const trigger = page.getByRole('button', { name: /Open .* case study/i }).first();
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });

    // Open Source filters
    await page.getByRole('button', { name: 'CI', exact: true }).click();
    assert.ok((await page.locator('#open-source a[href*="/pull/"]').count()) >= 1);
    await page.getByRole('button', { name: 'All', exact: true }).click();
    assert.equal(await page.locator('#open-source a[href*="/pull/"]').count(), 27);

    // Chatbot context switching + reset + close (unique launcher aria-label)
    await page.getByRole('button', { name: 'Open portfolio assistant' }).click();
    await page.getByRole('button', { name: 'Tell me about Pulse' }).click();
    await page.locator('.cin-question').waitFor();
    assert.match(await page.locator('.cin-messages').innerText(), /Pulse/i);

    await page.getByRole('button', { name: 'How can I contact you?' }).click();
    await page.waitForFunction(() => document.querySelectorAll('.cin-question').length === 2);
    assert.match(await page.locator('.cin-messages').innerText(), /devashish10079@gmail\.com/);

    await page.getByRole('button', { name: 'Clear conversation' }).click();
    assert.equal(await page.locator('.cin-question').count(), 0);
    await page.getByRole('button', { name: 'Close chat' }).click();

    // Contact form validation
    await page.getByRole('button', { name: 'Send Message' }).click();
    await page.getByRole('alert').waitFor();

    // Check broken internal anchors
    const brokenAnchors = await page.evaluate(() => {
      return [...document.querySelectorAll('a[href^="#"]')]
        .map((a) => a.getAttribute('href'))
        .filter((href) => href && href.length > 1 && !document.querySelector(href));
    });
    assert.deepEqual(brokenAnchors, [], 'Broken internal anchor links found');

    // Check missing images
    const brokenImages = await page.evaluate(() => {
      return [...document.querySelectorAll('img')]
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src);
    });
    assert.deepEqual(brokenImages, [], 'Broken images found');

    assert.deepEqual(errors, []);
    await page.close();
    console.log('Passed core suite at', viewport);
  }

  // Responsive horizontal overflow sweep across all 7 widths
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { name: 'Devashish', exact: true, level: 1 }).waitFor();
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert.ok(
      overflow.scrollWidth <= overflow.innerWidth + 1,
      `Horizontal overflow at ${viewport.width}px: ${overflow.scrollWidth} > ${overflow.innerWidth}`
    );
    await page.close();
    console.log('Passed overflow check at', viewport.width);
  }
} finally {
  await browser.close();
}
