SANCHORE BAZAAR WEBSITE

This repository contains the existing production static website for:
https://sanchorebazaar.bg5.net/

DEPLOYMENT
- Cloudflare Pages deploys the main branch from the repository root.
- Keep index.html, firebase-config.js, policy/help pages, _headers, _redirects and PWA files at the root.
- Do not replace this website with a Flutter Web build.
- The website uses Firebase project sanchore-bazaar and the existing Cloudflare Worker API.

PAGES
/, /privacy, /terms, /refund, /shipping, /faq, /contact

SECURITY
firebase-config.js contains public browser configuration only. Never put service-account JSON, Paytm merchant keys, ByteLabs keys or Worker secrets in website files.
