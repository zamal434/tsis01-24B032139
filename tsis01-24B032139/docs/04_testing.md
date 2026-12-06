# Testing, security and quality

## Automated checks
- **Lighthouse (Chrome DevTools):** 
  - Performance: 81/100
  - Accessibility: 91/100
  - Best Practices: 100/100
  - SEO: 91/100
- **WAVE Accessibility Tool:** 
  - 0 Contrast Errors.
  - 2 Errors and 3 Alerts (False positives caused by InfinityFree's JavaScript protection script, not my code).
- **Evidence:** See `docs/evidence/lighthouse.png` and `docs/evidence/wave.png`.

## Manual user testing
- **Cross-browser:** Tested on Google Chrome and Mozilla Firefox.
- **Responsive:** Tested on 320px (mobile), 768px (tablet), and 1440px (desktop) widths. No horizontal scrolling.
- **Functionality:** Language switch (EN, RU, KZ) works without page reload. All navigation links scroll to the correct sections.
- **Accessibility:** Alt texts are present on all images. Keyboard navigation (Tab) works for all buttons.

### Test Cases (Summary)
| Test ID | Category | Steps | Expected Result | Result |
|---|---|---|---|---|
| T-01 | Language | Click RU button | All text changes to Russian | PASS |
| T-02 | Language | Click KZ button | All text changes to Kazakh | PASS |
| T-03 | Navigation | Click "Education" link | Scrolls to Education section | PASS |
| T-04 | Responsive | Open on 320px screen | Hamburger menu appears, no scroll | PASS |
| T-05 | Security | Inspect source for phone/IIN | No private data found | PASS |

*(Full test list is available in `docs/tests.csv`).*

## Defects and corrections
1. **Image path issue:** The avatar image was initially named `creeper.png.png` due to Windows hiding extensions. The browser couldn't find it. 
   - *Fix:* Renamed the file to `creeper.png` and updated the HTML code.
2. **Navbar overlap:** Section titles were hidden under the fixed-top navbar when clicking anchor links.
   - *Fix:* Added `scroll-margin-top: 80px;` to all `<section>` tags in CSS.
3. **Kazakh language code:** The AI suggested using `lang="kz"`, which is incorrect. 
   - *Fix:* Changed the JS logic to output `lang="kk"` for the Kazakh language.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** Enabled by default via InfinityFree's free SSL. All CDN links use `https://`.
- **Input validation:** Not applicable. The site has no input forms, login, or database.
- **Secrets:** No API keys, passwords, or tokens are stored in the code or repository.
- **Authentication:** Not implemented (not required for this assignment).
- **Failure handling:** Site is static; CDN links (Bootstrap) handle their own fallbacks. 
- **Backup:** All source code and documentation are backed up in the public GitHub repository.
