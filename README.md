# International Emergency Guide

First aid you can follow when it counts: 35 step-by-step protocols, 36 common medicines, a warning-sign checker, emergency numbers by country, nearby hospitals and fire safety, in eight languages (English, Mongolian, Chinese, Japanese, Russian, Korean, German, Spanish). Works offline once loaded. No account, no tracking.

Live: https://international-emergency-guide.vercel.app

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Content

- Protocols are first-aid information, not a substitute for training or for calling the emergency number.
- Emergency numbers are checked against government and emergency-service sources.
- Text lives in `src/locales/<lang>/translation.json`. Data text in the page files is looked up by a hash of its English (`d.<hash>`), so changing an English string means retranslating that key in every language.

## Stack

Vite, React 19, TypeScript, Tailwind, react-i18next, lucide icons. Deployed on Vercel as a static site.
