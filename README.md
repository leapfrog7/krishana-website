# Krishana

[Desktop preview](previews/desktop.jpg) · [Mobile preview](previews/mobile.jpg)

Open `index.html` in a browser. The page, media and fonts work locally without a build or a server.

## Draft status

This private design preview uses generated illustrations of a fictional musician. The three 12-second videos combine these stills with synthesized sample melodies. All programme titles and contact information are illustrative. The form validates, previews and copies a booking or consultation enquiry locally. It has no delivery service.

## Preparing the artist edition

- Replace `assets/portrait.webp`, `bansuri.webp` and `recital.webp` with approved images. Check the portrait crop at phone and desktop widths and update the image descriptions.
- Replace `assets/sample-1.mp4` through `sample-3.mp4` with the approved recordings. Update the programme titles, player descriptions and demo notices in `index.html` and `main.js`.
- Confirm the artist introduction, contact address and enquiry delivery method. Connect and test real submissions before removing the demo notice and the search indexing restriction.
- Refresh both preview screenshots after replacing the artwork.

Cormorant Garamond and Manrope are bundled under the SIL Open Font License. Their license files are in `assets/fonts`.

## Browser checks

Use Node.js and Playwright for the optional smoke tests. Run from the repository root.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/preview.cjs
```

Set `CHROMIUM_PATH` to use an existing Chromium executable. The checks cover navigation, video playback, form validation, enquiry previews and copying at four viewport widths. Clipboard writing is simulated.
