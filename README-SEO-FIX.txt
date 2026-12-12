SANCHORE BAZAAR — PRODUCTION WEBSITE / CLEAN URL NOTES

The existing production website is served from the ROOT of this repository:
https://sanchorebazaar.bg5.net/

Cloudflare Pages deploys the main branch. Keep the static website files at the repository root; no Flutter Web build or separate website repository is required.

Clean policy/help URLs are mapped by the root _redirects file:
- /privacy -> /privacy.html
- /terms -> /terms.html
- /refund -> /refund.html
- /shipping -> /shipping.html
- /faq -> /faq.html
- /contact -> /contact.html

Keep the .html source files and _redirects together. Do not add duplicate Cloudflare redirect rules or delete these files.

After a deployment, test the home page, all clean URLs, /sitemap.xml, /manifest.webmanifest and /sw.js. The root _headers file contains the site's security and cache headers.
