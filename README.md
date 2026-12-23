# Indian Children's Academy website

Static website for Indian Children's Academy, Lal Kuan, Ghaziabad.

## Publish

Upload everything in this folder to the root of any static host (GitHub Pages, Vercel, Netlify). Open `index.html` to preview locally. No build step is needed.

## What's inside

- `index.html`, `about.html`, `academics.html`, `gallery.html`, `admissions.html`, `contact.html`: the pages
- `assets/site.css`: all styles (colours are taken from the school logo)
- `assets/app.js`: mobile menu, rotating home photos, photo viewer, tour arrows, class picker and document checklist
- `assets/gallery.js`: gallery filters and the full-size photo viewer
- `assets/img/`: school photos, compressed to WebP. Each photo has a full size (`name.webp`, up to 1600 px) and a small size (`name-sm.webp`, up to 800 px)
- `assets/fonts/`: Bricolage Grotesque and Hind, self-hosted (SIL Open Font License, licence files included)
- `assets/ica-logo.png`, `assets/ica-logo-256.png`, `assets/apple-touch-icon.png`, `favicon.ico`: the new logo

## Director's photo

Save the photo as `assets/img/director.jpg` (portrait, about 1000 x 1250 px). It replaces the placeholder on the home and about pages automatically. The director's vision text is in `index.html` and `about.html`.

## Adding photos

Save a photo as WebP in `assets/img/` in both sizes, then add it to `gallery.html` with a `data-cat` of `sports`, `learning`, `tours`, `events` or `campus` so the filters pick it up.

## Enquiry email

The contact and admissions forms submit to `indianchildrensacademy2001@gmail.com` through FormSubmit. The school must activate the FormSubmit confirmation email sent to that inbox, then submit a test enquiry to check delivery.

## External images

The school building photo and four older event photos still load from the previous host (cloudfront). Replace them with local files in `assets/img/` when the originals are available.
