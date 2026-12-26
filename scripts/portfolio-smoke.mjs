import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const url = process.env.PREVIEW_URL || 'http://localhost:4173';
const browser = await chromium.launch();

try {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { name: 'Devashish', exact: true, level: 1 }).waitFor();

    // Ensure no 3D cherry blossom sculpture remains
    assert.equal(await page.locator('canvas').count(), 0, 'No canvas sculpture expected');

    // Carousel + Case Study modal
    await page.getByRole('button', { name: 'Next project' }).click();
    await page.locator('.cin-project').first().click();
    await page.getByRole('dialog').waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });
    assert.equal(await page.getByRole('dialog').count(), 0);

    // Chatbot
    await page.getByRole('button', { name: 'Ask Dev AI' }).click();
    await page.getByRole('button', { name: 'Tell me about Pulse' }).click();
    await page.locator('.cin-question').waitFor();
    assert.match(await page.locator('.cin-messages').innerText(), /Pulse|repository intelligence/i);
    await page.getByRole('button', { name: 'Clear conversation' }).click();
    assert.equal(await page.locator('.cin-question').count(), 0);
    await page.getByRole('button', { name: 'Close chat' }).click();

    // Horizontal overflow check
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'Horizontal overflow'
    );
    assert.deepEqual(errors, []);
    await page.close();
    console.log('Passed', viewport);
  }
} finally {
  await browser.close();
}
