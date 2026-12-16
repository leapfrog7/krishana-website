# Krishana

[Live site](https://leapfrog7.github.io/krishana-website/) · [For organisers](https://leapfrog7.github.io/krishana-website/#organisers) · [Press kit PDF](https://leapfrog7.github.io/krishana-website/assets/krishana-press-kit.pdf) · [Desktop](previews/desktop.jpg) · [Mobile](previews/mobile.jpg)

React 19, Tailwind CSS 4 and Vite. The public site is a frontend demo. Its gallery uses generated illustrations and the samples combine stills with synthesized audio.

## Visitor experience

- Review or copy the draft biography in The Artist. The two-page preview press kit includes a shorter profile, programme ideas, links to the site and a venue checklist.
- Compare a recital, festival set or private baithak in For organisers. The enquiry link selects that format for the full form and quick messages. Switching to a consultation leaves performance details out of the draft.
- The form lets visitors preview, edit and copy text. There is no submission service, availability check or reservation. Booking questions appear below the form.
- Blank contact settings open local WhatsApp, email, Instagram and YouTube previews. The footer shares the site through WhatsApp without including enquiry details.

## Preparing the artist edition

Edit `src/programme.js` with approved public information only. Anyone can read the repository and the frontend bundle.

- Set `contacts.whatsAppDigits` to the public business number including country code, digits only. The direct link opens a prefilled WhatsApp conversation for the visitor to review. Set `email`, `instagramUrl` and `youtubeUrl` for other channels. No messaging API or secret is required. Review demo notices and test the destinations before launch.
- Replace the biography and review the format descriptions and booking answers. The sample text makes no commitments about availability, fees, accompaniment or duration.
- Set each recording’s `src` in `tracks` to an approved MP4, update its title and description and remove its demo flag. Keep a featured recording first. Update gallery images and descriptions in `src/Media.jsx`, the homepage and the press kit. Replace `public/assets/share.jpg` and confirm link metadata in `index.html`. Leave indexing disabled until the artist edition is approved.
- Add only approved public dates to `concerts`. Each entry needs `confirmed: true`, `city`, `venue` and `startsAt` in ISO 8601 with UTC offset. Optional fields are `timeZone` (IANA name, defaults to Asia/Kolkata) and `detailsUrl` (HTTPS). The list shows future performances in chronological order at page load. Keep private planning data out of this file.
- Run `npm run press-kit` after changing copy or photography. This uses Playwright Chromium to regenerate the PDF and its cover in `public/assets`. Inspect both pages, check the links and commit the regenerated files. The layout and public URLs are in `scripts/press-kit.html`. The normal production build uses the checked-in PDF.

## Development and testing

Use Node 22.12 or newer. Run `npm ci` followed by `npm run dev`. Run `npm run build` for a production build in `dist/`, then `npm run preview` to serve it.

With the preview server running at http://127.0.0.1:4173, run `npx playwright install chromium` and `npm test` in a separate terminal. Optionally set `CHROMIUM_PATH` to an existing Chromium executable or `SITE_URL` to a hosted build. Tests check concert filtering, contact links and browser behaviour at four viewport widths. They simulate clipboard writes and inspect the share destination without sending messages. Update the demo assertions when real destinations are enabled.

## GitHub Pages

Source is on `main`. Build with `npm run build -- --base=/krishana-website/` and publish the contents of `dist/` together with an empty `.nojekyll` file to the root of `gh-pages`. Changes to `main` alone do not update the live site.

## Later backend work

For actual submissions, require a reply method, validate on the server, limit spam and preserve drafts if delivery fails. Confirm receipt only after server acknowledgement. Booking management and content editing will need separate access controls.

Cormorant Garamond and Manrope are bundled under the SIL Open Font License. License files are in public/assets/fonts.
