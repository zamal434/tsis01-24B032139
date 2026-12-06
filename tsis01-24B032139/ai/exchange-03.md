---
id: 3
date: 2026-12-01
tool: DeepSeek
model: DeepSeek V3/V4
stage: implementation
---
## Prompt summary
I asked for a JavaScript function that switches the language (EN, RU, KZ) using `data-i18n` attributes.

## Exact prompt
Write a JavaScript function to switch languages (EN, RU, KZ) using data-i18n attributes.

## Complete response
```javascript
// Language switcher using data-i18n attributes

const translations = {
  en: {
    nav_home: "Home",
    nav_education: "Education",
    hero_name: "My Name",
    // Add all other keys here...
  },
  ru: {
    nav_home: "Главная",
    nav_education: "Образование",
    hero_name: "Мое Имя",
    // Add all other keys here...
  },
  kz: {
    nav_home: "Басты",
    nav_education: "Білім",
    hero_name: "Менің атым",
    // Add all other keys here...
  }
};

function setLanguage(lang) {
  // Loop through all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    
    // If the translation exists for this key, update the text
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
  
  // Update the HTML lang attribute
  document.documentElement.lang = lang;
  
  // Save the choice in localStorage
  localStorage.setItem('lang', lang);
  
  // Update active state on buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

// Add event listeners to language buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Load saved language on page load
const savedLang = localStorage.getItem('lang') || 'en';
setLanguage(savedLang);
```

## Output used
The `translations` object structure, the `setLanguage(lang)` function (replacing text by `data-i18n` key), saving the chosen language in `localStorage`, and the `active` state of the `.lang-btn` buttons.

## Problems found
- `translations` contains only 3 keys (`nav_home`, `nav_education`, `hero_name`); I have to add the rest myself ("Add all other keys here").
- `document.documentElement.lang = lang` sets `kz` for Kazakh, but the correct ISO code is `kk`. `lang="kz"` may be an invalid value (accessibility, NFR-02).
- If the script runs before the page structure is loaded, the elements are not found. `defer` or `DOMContentLoaded` is needed.
- If `localStorage` is unavailable (e.g. private mode), `setItem` may throw an error; there is no `try/catch`.
- `textContent` only replaces text: `placeholder`, `alt` and `aria-label` attributes are not translated.
- The buttons have no `aria-pressed`, only the `active` class.

## Changes made
(Fill in yourself: what exactly you changed, e.g. added all keys, fixed `kz` → `kk`, added `defer`.)

## Verification sources
(Fill in yourself: the tools you actually used, e.g. browser console, manual check of all 3 languages, WAVE, Lighthouse.)
