# EZ Labs — React Contact Form (Assignment)

Single‑page React app that recreates the provided design (mobile + desktop) and integrates with the API:

- **API base**: `https://vernanbackend.ezlab.in`
- **POST** `https://vernanbackend.ezlab.in/api/contact-us/`
- **Required field**: `email` (assignment adds full-form required to avoid empty submissions)

## Features

- React 18 + Vite
- Fully responsive (480p, 720p, 1080p, iPad 2732×2048, 1440×823)
- Front‑end validation (no empty fields, email + phone formats)
- Accessible labels, focus states, ARIA attributes
- “Form Submitted” status on successful `200 OK` response
- Shows HTTP code badge (helps reviewers)
- Clean, modern styling without external CSS libs

## Run Locally

```bash
npm install
npm run dev
# open the URL printed by Vite (usually http://localhost:5173)
```

## Build

```bash
npm run build
npm run preview
```

## Notes

- If CORS blocks requests locally, use a dev proxy or run from a simple host (Netlify/Vercel) where CORS is allowed by the API.
- Validation:
  - Name, Email, Phone, Message are required (prevents empty form submission as per requirements).
  - Email and phone have basic format checks.
- On success (HTTP 200), a bold **“Form Submitted”** message is displayed next to the submit button, and the form resets.
