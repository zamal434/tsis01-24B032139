# Deployment and launch

## Hosting platforms (all must use HTTPS)
- **InfinityFree** (free subdomain). HTTPS is enabled by default via InfinityFree's free SSL.

## Public URL
- Live site: [https://24b032139.freedev.app](https://24b032139.freedev.app)

## Release tag
- `v1.0`

## Launch date
- 06.12.2026

## Screenshots
All screenshots are stored in `docs/evidence/`.

**Desktop view:**
![Desktop Home](evidence/desktop-home.png)

**Mobile view:**
![Mobile View](evidence/mobile-view.png)

**Language switching:**
![English](evidence/lang-en.png)
![Russian](evidence/lang-ru.png)
![Kazakh](evidence/lang-kz.png)

**Testing:**
![Lighthouse](evidence/lighthouse.png)
![WAVE](evidence/wave.png)

## Checks on hosted site
- ✅ **HTTPS:** Active and secure (padlock icon in browser).
- ✅ **Languages:** KZ, RU, EN switch correctly without page reload.
- ✅ **Images:** Avatar (`creeper.png`) and KBTU logo (`kbtu-logo.jpg`) load correctly.
- ✅ **Responsive:** Tested on mobile (320px) and desktop (1440px).
- ✅ **Navigation:** Anchor links scroll to the correct sections.
- ✅ **No broken links:** All external links (GitHub, LinkedIn) open in a new tab.

## Hosting limitations
- InfinityFree injects a JavaScript protection script (`aes.js`) and a small ad script at the bottom of the page. 
- This protection script caused false positives in the WAVE accessibility tool (showing missing title/language errors for the protection page, not the actual site).
- Free hosting has no support for backend languages (PHP/Node.js), so the site is fully static.
