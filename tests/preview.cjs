// Run from the project root after installing Playwright and Chromium.
const assert = require('node:assert/strict');
const origin = process.env.SITE_URL || 'http://127.0.0.1:4173';
const { chromium } = require('playwright');

async function preview(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (request.url().startsWith('http') && new URL(request.url()).origin !== new URL(origin).origin) errors.push('Unexpected external request');
  });
  page.setDefaultTimeout(5000);
  await page.goto(origin);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => {
      img.loading = 'eager';
      return img.decode();
    }));
  });
  assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
  if (width <= 900) {
    await page.click('.menu');
    assert.equal(await page.evaluate(() => document.activeElement.hash), '#home');
    await page.keyboard.press('Escape');
    assert.equal(await page.getAttribute('.menu', 'aria-expanded'), 'false');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForURL('**#artist');
    assert.equal(await page.getAttribute('.menu', 'aria-expanded'), 'false');
  }
  await page.click('.bio .text-link');
  await page.waitForURL('**#performances');
  for (const button of await page.locator('[data-track]').all()) {
    await button.click();
    await page.waitForFunction(() => document.querySelector('video').currentTime > 0.1);
    assert.ok(await page.locator('video').evaluate(video => video.videoWidth > 0));
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('video')?.hasAttribute('src'));
  }

  await page.click('header [data-book]');
  await page.waitForURL('**#contact');
  await page.click('form button');
  assert.equal(await page.isVisible('#draft'), false);
  await page.fill('[name="name"]', 'Demo organiser');
  await page.fill('[name="email"]', 'demo@example.org');
  await page.fill('[name="message"]', '   ');
  await page.click('form button');
  assert.equal(await page.isVisible('#draft'), false);
  await page.fill('[name="message"]', 'A recital for <friends>');
  await page.fill('[name="date"]', '2000-01-01');
  assert.equal(await page.locator('form').evaluate(form => form.checkValidity()), false);
  await page.fill('[name="date"]', '');
  await page.click('form button');
  assert.match(await page.innerText('#summary'), /Live performance enquiry[\s\S]*<friends>/);
  await page.click('#draft .text-link');
  await page.selectOption('select', 'Consultation');
  assert.match(await page.innerText('#details'), /discuss/);
  await page.fill('[name="message"]', 'A question about the programme');
  await page.click('form button');
  assert.match(await page.innerText('#summary'), /Consultation enquiry/);
  await page.evaluate(() => {
    // Keep the system clipboard untouched during the test.
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copied = text; } }
    });
  });
  await page.click('#copy');
  assert.equal(await page.evaluate(() => window.copied), await page.textContent('#summary'));
  await page.keyboard.press('Escape');
  await page.click('.intro [data-book]');
  assert.equal(await page.inputValue('select'), 'Live performance');
  assert.deepEqual(errors, []);
  console.log('Passed at ' + width + 'px');
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const width of [1440, 768, 390, 320]) await preview(browser, width);
  } finally {
    await browser.close();
  }
})();