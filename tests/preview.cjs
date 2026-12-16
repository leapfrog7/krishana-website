// Run from the project root after installing Playwright and Chromium.
const assert = require("node:assert/strict");
const origin = process.env.SITE_URL || "http://127.0.0.1:4173";
const { chromium } = require("playwright");

async function preview(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: 850 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (
      request.url().startsWith("http") &&
      new URL(request.url()).origin !== new URL(origin).origin
    )
      errors.push("Unexpected external request");
  });
  page.setDefaultTimeout(12000);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.copied = text;
        },
      },
    });
  });
  const entry = new URL(origin);
  entry.hash = width <= 390 ? "contact" : "organisers";
  await page.goto(entry.href);
  await page.waitForFunction((hash) => {
    const section = document.querySelector(hash);
    return (
      section &&
      Math.abs(
        section.getBoundingClientRect().top -
          document.querySelector("header").getBoundingClientRect().bottom,
      ) < 2
    );
  }, entry.hash);
  await page.click(".logo");
  await page.waitForURL("**#home");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((img) => {
        img.loading = "eager";
        return img.decode();
      }),
    );
  });
  assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
  if (width <= 900) {
    await page.click(".menu");
    assert.equal(
      await page.evaluate(() => document.activeElement.hash),
      "#home",
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.getAttribute(".menu", "aria-expanded"), "false");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await page.waitForURL("**#artist");
    assert.equal(await page.getAttribute(".menu", "aria-expanded"), "false");
  }
  async function closeDialog() {
    await page.keyboard.press("Escape");
    await page.waitForSelector("dialog", { state: "detached" });
  }
  const quick = page.getByRole("group", { name: "Connect with Krishana" });
  await quick.getByRole("button", { name: "WhatsApp preview" }).click();
  assert.match(
    await page.inputValue("#quick textarea"),
    /live bansuri performance/,
  );
  await page.fill("#quick textarea", "  ");
  assert.equal(await page.isDisabled("#quick .dark"), true);
  await page.fill("#quick textarea", "Is next Friday available?");
  await page.click("#quick .dark");
  await page.waitForFunction(
    () => window.copied === "Is next Friday available?",
  );
  await closeDialog();
  await quick.getByRole("button", { name: "Instagram preview" }).click();
  assert.match(
    await page.innerText("#viewer .note"),
    /Instagram isn’t connected/,
  );
  await closeDialog();
  await quick.getByRole("button", { name: "YouTube preview" }).click();
  await page.waitForFunction(
    () => document.querySelector("video")?.currentTime > 0.1,
  );
  await page.click('#player a[href="#contact"]');
  await page.waitForURL("**#contact");
  await page.waitForSelector("dialog", { state: "detached" });
  await page.getByRole("button", { name: "Read biography" }).click();
  await page.click("#biography .dark");
  await page.waitForFunction(() =>
    window.copied.includes("Krishana is a Hindustani"),
  );
  assert.equal(
    await page.getAttribute("#biography a", "href"),
    "assets/krishana-press-kit.pdf",
  );
  await closeDialog();
  await page.click(".bio a[href='#performances']");
  await page.waitForURL("**#performances");
  for (const button of await page.locator("[data-track]").all()) {
    await button.click();
    await page.waitForFunction(
      () => document.querySelector("video").currentTime > 0.1,
    );
    assert.ok(
      await page.locator("video").evaluate((video) => video.videoWidth > 0),
    );
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      () => !document.querySelector("video")?.hasAttribute("src"),
    );
  }

  if (width <= 900) await page.click(".menu");
  await page.click('nav a[href="#gallery"]');
  await page.waitForURL("**#gallery");
  await page.click(".gallery-heading button");
  const images = new Set();
  for (let i = 0; i < 6; i++) {
    await page.locator("#viewer img").evaluate((img) => img.decode());
    images.add(await page.getAttribute("#viewer img", "src"));
    await page.keyboard.press("ArrowRight");
  }
  assert.equal(images.size, 6);
  assert.match(await page.innerText("#viewer .photo-nav"), /^1 \/ 6/);
  await page.keyboard.press("ArrowLeft");
  assert.match(await page.innerText("#viewer .photo-nav"), /^6 \/ 6/);
  await page.click('[aria-label="Next photo"]');
  assert.match(await page.innerText("#viewer .photo-nav"), /^1 \/ 6/);
  await closeDialog();
  assert.equal(
    await page.evaluate(() =>
      document.activeElement.matches(".gallery-heading button"),
    ),
    true,
  );
  await page.locator(".gallery-strip button").nth(1).click();
  assert.match(
    await page.innerText("#viewer .photo-nav"),
    /Before the recital/,
  );
  const photo = page.locator(".viewer-photo");
  await photo.dispatchEvent("touchstart", {
    touches: [{ identifier: 0, clientX: 200, clientY: 100 }],
  });
  await photo.dispatchEvent("touchend", {
    touches: [],
    changedTouches: [{ identifier: 0, clientX: 75, clientY: 100 }],
  });
  assert.match(await page.innerText("#viewer .photo-nav"), /The flute case/);
  await closeDialog();
  if (width <= 900) await page.click(".menu");
  await page.click("nav a[href='#organisers']");
  await page.waitForURL("**#organisers");
  if (width === 1440 || width === 390) {
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.click(".kit .press-download"),
    ]);
    assert.equal(download.suggestedFilename(), "Krishana-Press-Kit.pdf");
    const bytes = require("node:fs").readFileSync(await download.path());
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    await download.delete();
  }
  const organiser = page.locator("#organisers");
  assert.equal(
    await organiser.getByRole("radio", { name: "Recital" }).isChecked(),
    true,
  );
  await organiser.getByRole("radio", { name: "Recital" }).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.innerText(".format-copy h3"), "Festival set");
  await page.click('#organisers a[href="#contact"]');
  await page.waitForURL("**#contact");
  assert.equal(await page.inputValue('[name="format"]'), "Festival set");
  await page.click('.direct-links [aria-label="WhatsApp preview"]');
  assert.match(await page.inputValue("#quick textarea"), /festival set/);
  await closeDialog();
  await page.click('#concerts a[href="#organisers"]');
  await page.waitForURL("**#organisers");
  await page.getByText("Baithak", { exact: true }).click();
  await page.click('#organisers a[href="#contact"]');
  assert.equal(await page.inputValue('[name="format"]'), "Private baithak");
  for (const summary of await page.locator(".questions summary").all()) {
    await summary.click();
    assert.equal(await summary.evaluate((node) => node.parentNode.open), true);
    await summary.click();
  }
  await page.click("header [data-book]");
  await page.waitForURL("**#contact");
  await page.click("form button");
  assert.equal(await page.isVisible("#draft"), false);
  await page.fill('[name="name"]', "Demo organiser");
  await page.fill('[name="email"]', "demo@example.org");
  await page.fill('[name="message"]', "   ");
  await page.click("form button");
  assert.equal(await page.isVisible("#draft"), false);
  await page.fill('[name="message"]', "A recital for <friends>");
  await page.fill('[name="date"]', "2000-01-01");
  assert.equal(
    await page.locator("form").evaluate((form) => form.checkValidity()),
    false,
  );
  await page.fill('[name="date"]', "");
  await page.click("form button");
  assert.match(
    await page.innerText("#summary"),
    /Live performance enquiry[\s\S]*<friends>/,
  );
  assert.match(await page.innerText("#summary"), /Format: Private baithak/);
  await page.click("#draft .text-link");
  await page.selectOption('select[name="type"]', "Consultation");
  assert.equal(await page.locator('[name="format"]').count(), 0);
  assert.match(await page.innerText("#details"), /discuss/);
  await page.click('.direct-links [aria-label="Email preview"]');
  assert.match(await page.inputValue("#quick textarea"), /consultation/);
  await closeDialog();
  await page.fill('[name="email"]', "");
  await page.fill('[name="message"]', "A question about the programme");
  await page.click("form button");
  assert.match(await page.innerText("#summary"), /Consultation enquiry/);
  assert.doesNotMatch(await page.innerText("#summary"), /<>|Format:|baithak/);

  await page.click("#copy");
  assert.equal(
    await page.evaluate(() => window.copied),
    await page.textContent("#summary"),
  );
  await page.keyboard.press("Escape");
  await page.click(".intro [data-book]");
  assert.equal(
    await page.inputValue('select[name="type"]'),
    "Live performance",
  );
  await page.click(".share-site");
  const link = await page.inputValue("#share input");
  const shared = new URL(await page.getAttribute("#share a", "href"));
  const cleanURL = new URL(origin);
  assert.equal(link, cleanURL.origin + cleanURL.pathname);
  assert.equal(shared.origin + shared.pathname, "https://wa.me/");
  assert.equal(
    shared.searchParams.get("text"),
    (await page.title()) + "\n" + link,
  );
  await page.click("#share .dark");
  await page.waitForFunction((url) => window.copied === url, link);
  await closeDialog();
  assert.deepEqual(errors, []);
  console.log("Passed at " + width + "px");
  await page.close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  try {
    for (const width of [1440, 768, 390, 320]) await preview(browser, width);
  } finally {
    await browser.close();
  }
})();
