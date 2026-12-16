# Krishana

[Live site](https://leapfrog7.github.io/krishana-website/) · [Desktop preview](previews/desktop.jpg) · [Mobile preview](previews/mobile.jpg)

React 19, Tailwind CSS 4 and Vite. The public site is a frontend demo. The photo gallery uses generated illustrations and the performance samples combine stills with synthesized audio.

## Visitor experience

- Visitors can open a short WhatsApp draft from the first screen. The booking section offers WhatsApp and email drafts or a detailed enquiry for performances and consultations. The demo lets visitors edit and copy text. It sends and stores nothing on a server.
- The Instagram and YouTube buttons open local previews. The gallery supports swiping, arrow keys and previous/next buttons. The video player links directly to enquiries.
- The footer offers a share link for WhatsApp and a copy option. Only the page title and clean website URL go into the WhatsApp link. Visitors select their own recipient.

## Launch priorities

1. Add public contact details with the artist’s approval. In `src/Connect.jsx`, set `whatsAppDigits` to a dedicated booking number including country code, digits only. Set `email` to the booking address and use full HTTPS profile URLs for `instagramUrl` and `youtubeUrl`. Each blank field stays in preview mode. All values become public. Review the demo wording and test each destination before announcing it.
2. Replace the images and MP4s in `public/assets`. Update captions, alt text, programme details and demo notices in `src/Media.jsx` and `src/main.jsx`. Check the homepage portrait and gallery crops. Update `share.jpg`, the metadata in `index.html` and both screenshots. Lift the search indexing restriction only when the artist edition is approved.
3. Add an organiser's press kit once approved materials are available. Include a short biography, credited high-resolution photos, live excerpts and stage requirements. Publish upcoming appearances only with confirmed dates and venues.
4. For backend delivery, use the form in `Contact` in `src/main.jsx`. Require a reply method for actual submissions, validate on the server, limit spam, and keep the draft available on failure. Acknowledge receipt only after server confirmation. A received enquiry does not reserve a date.

## Development

Use Node 22.12 or newer. Run `npm ci` followed by `npm run dev`. Run `npm run build` for a production build in `dist/`, then `npm run preview` to serve it.

With the preview server running at http://127.0.0.1:4173, run `npx playwright install chromium` and `npm test` in a separate terminal. Optionally set `CHROMIUM_PATH` to an existing Chromium executable or `SITE_URL` to a hosted build. These tests cover the demo settings, simulate clipboard writes and inspect the share destination without sending messages. Update the demo assertions when real destinations are enabled.

## GitHub Pages

The React source is on `main`. The site is served from the root of `gh-pages`. Build with `npm run build -- --base=/krishana-website/` and publish the contents of `dist/` together with an empty `.nojekyll` file to the deployment branch. Changes to `main` alone do not update the live site.

Cormorant Garamond and Manrope are bundled under the SIL Open Font License. License files are in `public/assets/fonts`.
