# Erina Bakery Ltd.

A small static website for Erina Bakery — European & Balkan bread, est. 2021.

## Stack
- Pure HTML + one shared CSS file
- No build step, no JS framework
- The only third-party script is Instagram's official embed (`gallery.html`)
- Hosts cleanly on any static host (Netlify, GitHub Pages, Cloudflare Pages, S3, plain Apache/Nginx)

## File Layout
```
.
├── index.html        ← Information (default landing page)
├── catering.html     ← Catalogue + Google Form order embed
├── gallery.html      ← Masonry photos + Instagram embed
├── css/style.css     ← All shared styles (CSS variables, layout, page-specific)
└── assets/
    ├── logo.png      ← The bakery's circular logo
    ├── wheat.svg     ← Decorative wheat sprig used in heroes / pull quotes
    └── images/       ← Drop gallery + catering photos here
```

## Run Locally
Either open the files directly in a browser:
```sh
open index.html
```
…or serve them so iframes (Maps / Google Form / Instagram) work cleanly:
```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing Content (Placeholders)
All editable strings are wrapped in double curly braces `{{LIKE_THIS}}` so you can
find them with a global search-and-replace. The full list:

| Placeholder | Where | What to replace with |
|---|---|---|
| `{{ABOUT_BODY}}`, `{{ABOUT_BODY_PARA_2}}`, `{{ABOUT_BODY_PARA_3}}` | index.html · About | The 2–3 paragraphs of bakery story |
| `{{MAPS_EMBED_URL}}` | index.html · Visit | Google Maps → Share → Embed → copy the `src=""` URL |
| `{{ADDRESS_LINE_1}}`, `{{ADDRESS_LINE_2}}`, `{{ADDRESS_CITY}}` | index, catering, gallery (footer) | Street + city/postcode |
| `{{HOURS_WEEKDAY}}`, `{{HOURS_SAT}}`, `{{HOURS_SUN}}` | index + footer | e.g. `7am – 6pm` |
| `{{PHONE_E164}}` | all pages (`tel:` link) | Phone in E.164 format, e.g. `+14165551234` |
| `{{PHONE_DISPLAY}}` | all pages (visible) | Pretty-printed phone, e.g. `(416) 555-1234` |
| `{{EMAIL}}` | footer on all pages | Contact email |
| `{{INSTAGRAM_HANDLE}}` | gallery + footer on all pages | IG handle without the `@` |
| `{{GOOGLE_FORM_EMBED_URL}}` | catering.html · iframe `src` | Google Form → Send → `<>` Embed → the `src=""` URL |
| `{{GOOGLE_FORM_PUBLIC_URL}}` | catering.html · "open in new tab" link | The form's public URL |
| `{{PRICE}}` (×5), `{{INGREDIENTS}}` (×5) | catering.html · catalogue cards | Per-item pricing and ingredients |

A quick way to verify nothing was missed:
```sh
grep -r "{{" *.html
```

## Adding Photos
1. Drop pre-sized JPEGs into `assets/images/`. ~1200px on the long side is plenty.
2. **Catering**: in `catering.html`, replace each
   `<div class="placeholder">photo · burek</div>` block with
   `<img src="assets/images/burek.jpg" alt="Tray of burek" />` inside the same `.thumb` wrapper.
3. **Gallery**: in `gallery.html`, replace each
   `<div class="ph">photo · …</div>` with
   `<img src="assets/images/your-photo.jpg" alt="…" />`. The masonry uses CSS `column-count`,
   so images of varying heights flow naturally — no per-tile sizing needed.

## Design Tokens
All colours, fonts, and shadows live as CSS custom properties at the top of
`css/style.css`:
```
--crust  #E9A98A    --cocoa  #3D2B1F    --wheat  #C9A066
--cream  #F5E6D3    --rye    #6B4A33    --ember  #B8553A
--flour  #FAF3E7
```
Change them once and the whole site re-skins.

## Deploying
Drag the folder onto Netlify or commit + push to a GitHub Pages branch — there is
no build step. The Google Fonts and Instagram embed both fetch from CDNs at
runtime, so the host needs to allow outbound network calls (every static host does).
