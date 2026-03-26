<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Emmanuel Kofi Dugbatey Portfolio

This is a Vite + React portfolio for Emmanuel Kofi Dugbatey, focused on biomedical engineering, AI systems, and healthcare innovation.

## Run locally

Prerequisite: Node.js 20+ recommended.

1. Install dependencies:
   `npm install`
2. Start the dev server:
   `npm run dev`
3. Open the local URL shown by Vite.

## Validate production build

Run:
`npm run build`

The production output will be generated in `dist/`.

## Deploy to Netlify

This repo includes a `netlify.toml` file, so Netlify can detect the correct settings automatically.

Build command:
`npm run build`

Publish directory:
`dist`

## Notes

- The portfolio now handles missing Firebase services gracefully, so the site still loads even if auth or Firestore are not fully configured yet.
- If you want the contact form and admin dashboard to work in production, keep `firebase-applet-config.json` aligned with your real Firebase project and make sure Firestore rules allow the intended access pattern.
