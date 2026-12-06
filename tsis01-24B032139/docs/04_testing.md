# Testing, security and quality
## Automated checks
- Lighthouse: Accessibility 91, Best Practices 100, SEO 91.
- WAVE: 0 contrast errors (2 false positives from InfinityFree).
## Manual user testing
- Tested on Chrome, mobile 320px width.
- Language switch (EN, RU, KZ) works.
## Defects and corrections
- Fixed image path (creeper.png.png -> creeper.png).
- Fixed navbar overlap with scroll-margin-top.
## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS enabled via InfinityFree.
- No input forms, so no validation needed.
- No secrets in code.
- No authentication.
- Code is backed up on GitHub.