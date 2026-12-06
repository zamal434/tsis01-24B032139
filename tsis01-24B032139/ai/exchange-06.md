---
id: 6
date: 2026-12-01
tool: DeepSeek
model: DeepSeek V3/V4
stage: testing
---
## Prompt summary
I asked the AI to review my `index.html` for accessibility and missing `alt` texts.

## Exact prompt
Review my index.html for accessibility and missing alt texts.

## Complete response
I have reviewed your `index.html` code for accessibility and alt texts. Here are the findings:

### 1. Missing Alt Texts (Critical)
*   **Language Buttons:** You have buttons with `EN`, `RU`, `KZ`. While they have text, it is highly recommended to add `aria-label` to them so screen readers know exactly what language they switch to (e.g., `aria-label="English"`).
*   **Images:** 
    *   Your profile image (`creeper.png`) has `alt="Profile photo"`. This is good, but it's better to be specific: `alt="Kalysh Gulzhamal's avatar"`.
    *   Your KBTU logo has `alt="KBTU Logo"`. This is correct.

### 2. Navbar Accessibility
*   **Navbar Toggle Button:** You have `aria-label="Toggle navigation"`, which is great. However, ensure that your mobile menu button also has `data-testid="menu"` for automated testing.

### 3. Headings Structure
*   Your headings are structured well (`h1` for the main name, `h2` for sections, `h5` for card titles).
*   **Warning:** Jumping from `h2` to `h5` skips `h3` and `h4`. For strict accessibility, it's better to use `h3` for card titles, or use CSS to style `h5` to look like `h3`.

### 4. Language Attribute
*   Your `<html>` tag has `lang="en"`. This is good. Just make sure your JavaScript updates this attribute when the user switches to Russian (`ru`) or Kazakh (`kk`).

### 5. Links
*   Your external links (GitHub, LinkedIn) have `target="_blank"` and `rel="noopener"`. This is excellent for security.
*   Ensure the email link uses `mailto:` (which it does).

### Recommendations (Code Snippet):
```html
<!-- Add aria-label to language buttons -->
<button class="btn btn-outline-light lang-btn" data-lang="en" aria-label="English">EN</button>

<!-- Make sure the navbar toggler has aria-label and data-testid -->
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" data-testid="menu" aria-label="Toggle navigation">
```

(The end of the response is cut off in the screenshot; add the remaining part here if you have it.)

## Output used
The heading hierarchy warning (`h2` → `h5` skips levels; use `h3` or style it with CSS), updating the `lang` attribute with JavaScript (`ru`, `kk`), `rel="noopener"` on external links, and the `mailto:` check.

## Problems found
- If `index.html` was not attached or pasted in the prompt, the AI may not have seen the file even though it says "I have reviewed your code". The details it mentions (`creeper.png`, `KBTU Logo`) match the site's earlier code, but confirm that the file was actually sent.
- The heading "Missing Alt Texts (Critical)" is misleading: no missing `alt` is listed, and the images are said to have `alt` texts.
- It recommends adding `aria-label` to the language buttons, but they may already have it (needs checking).
- `data-testid="menu"` is for automated testing and is unrelated to accessibility, so that recommendation is out of place.
- It uses the correct `kk` code for Kazakh, but the code in exchange-03 uses `kz`. The two are inconsistent.
- The AI's overall "everything is fine" conclusion does not fully match the WAVE results (Missing page title, Language missing or invalid, No heading structure, No page regions).

## Changes made
(Fill in yourself: what exactly you changed, e.g. refined `alt` texts, added `aria-label`, fixed headings.)

## Verification sources
(Fill in yourself: e.g. WAVE, Lighthouse accessibility, W3C Validator. This project has WAVE and Lighthouse screenshots.)
