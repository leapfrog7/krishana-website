# Krishana

[Desktop preview](previews/desktop.jpg) · [Mobile preview](previews/mobile.jpg)

React 19 frontend using Tailwind CSS 4 and Vite. All fonts, images and video samples are local. This project has no backend. The enquiry form validates and previews information in the browser and offers a copy button. It sends no requests.

## Run locally

Use Node 22.12 or newer and run `npm ci` followed by `npm run dev`.
Run `npm run build` for a static production build in `dist/`. Use `npm run preview` to serve that build locally.

## Check the production build

With the preview server running at http://127.0.0.1:4173, run `npx playwright install chromium` and `npm test` in a separate terminal. Optionally set CHROMIUM_PATH to an existing Chromium executable or SITE_URL to a hosted build. Tests use a simulated clipboard.

## Before the artist launch

- Replace the fictional portrait, instrument and recital illustrations in `public/assets` and check image descriptions and crops.
- Replace the three sample MP4s, which use stills and synthetic audio. Update programme details in `src/main.jsx`.
- Confirm biography and contact details. The Contact component currently prepares a local preview. Connect the separately managed backend before offering delivery or removing demo notices.
- Remove the search indexing restriction in index.html once approved.

Cormorant Garamond and Manrope are bundled under the SIL Open Font License. License files are in public/assets/fonts.
