# WITH YOU LEARNS

Static site (HTML + Tailwind CDN + vanilla JS). Deploy by dragging this folder into Netlify.

## Before launch
1. Edit `js/config.js`: set `GOOGLE_FORM_URL`, `WHATSAPP_NUMBER` (digits with country code), `WHATSAPP_MESSAGE`. Until set, buttons show a "coming soon" notice.
2. Update the Google Form to include a required registration-plan question with the options `Standard – ₹129` and `With Notes – ₹149`. Both buttons use the same configured form URL.
3. Logo: the navbar uses a text brand mark. To use the WITH YOU STUDIO logo, drop it in `assets/logo.png` and swap the `.brand` markup in `index.html`.
4. Poster/hero: the hero robot and workshop poster are inline SVG/CSS. Replace with `assets/hero-image.png` and `assets/ai-explorers-poster.png` when final art is ready.
5. Instagram: replace the `data-instagram` placeholder link with the real URL.
6. Tailwind is loaded from the CDN for simplicity. For best performance, compile it (`npx tailwindcss -i ... -o ...`) and replace the CDN script.

## Adding future workshops
Syllabus topics live in the `syllabus` array at the top of `js/script.js`. Duplicate the `#workshops` section in `index.html` for each new workshop.
