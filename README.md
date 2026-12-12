# Sanchore Bazaar — Production Website

The production website remains in this repository and is published from the repository root on the existing Cloudflare Pages project.

- Domain: https://sanchorebazaar.bg5.net/
- Branch: main
- Hosting: Cloudflare Pages static site (root directory; no framework build command)
- Frontend: HTML, CSS and JavaScript
- Data/authentication: Firebase project `sanchore-bazaar`
- Backend: existing Sanchore Bazaar Cloudflare Worker

Keep the website files at the repository root. Do not replace this site with a Flutter Web build or move it to another Pages project.

The browser Firebase API key in `firebase-config.js` is public client configuration. Never commit Firebase service-account JSON, Paytm merchant keys, ByteLabs API keys, OTP hash secrets or other Worker secrets.
