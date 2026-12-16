import { chromium } from "playwright";
import { biography, formats } from "../src/programme.js";

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    deviceScaleFactor: 2,
    viewport: { width: 800, height: 1130 },
  });
  await page.goto(new URL("./press-kit.html", import.meta.url).href);
  await page.evaluate(
    async ({ biography, formats }) => {
      function add(parent, tag, text) {
        const element = document.createElement(tag);
        element.textContent = text;
        parent.append(element);
        return element;
      }
      for (const paragraph of biography.slice(0, 2)) {
        add(document.querySelector("#intro"), "p", paragraph);
      }
      for (const format of formats) {
        const row = add(document.querySelector("#formats"), "article", "");
        add(row, "h3", format.name);
        const details = add(row, "div", "");
        add(details, "p", format.description);
        add(details, "p", format.prompt);
      }
      await Promise.all(Array.from(document.images, (img) => img.decode()));
      await document.fonts.ready;
      for (const footer of document.querySelectorAll("footer")) {
        if (
          footer.previousElementSibling.getBoundingClientRect().bottom >
          footer.getBoundingClientRect().top - 10
        ) {
          throw new Error(
            "Content overlaps the footer. Review the press kit layout.",
          );
        }
      }
    },
    { biography, formats },
  );
  // Keep the text and links native. Only the photos need JPEG compression for print.
  for (const image of await page.locator("img:not(header img)").all()) {
    const jpeg = await image.screenshot({ type: "jpeg", quality: 90 });
    await image.evaluate(async (img, data) => {
      img.src = "data:image/jpeg;base64," + data;
      await img.decode();
    }, jpeg.toString("base64"));
  }
  await page.pdf({
    path: "public/assets/krishana-press-kit.pdf",
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  await page
    .locator("section")
    .first()
    .screenshot({
      path: "public/assets/press-cover.jpg",
      quality: 88,
      scale: "css",
    });
} finally {
  await browser.close();
}
