# Design

## Sitemap and wireframes
- **Sitemap:** Single-page layout with sections: Home, Education, Achievements, Subjects, Activities, Future Plans, Contacts.
- **Wireframes:** Created for desktop (3-column layout) and mobile (1-column layout with hamburger menu). 

![Desktop Wireframe](diagrams/wireframe-desktop.png)
![Mobile Wireframe](diagrams/wireframe-mobile.png)

## UML diagrams
- **Use Case Diagram:** Visitor views sections, switches language (KZ/RU/EN).
- **Activity Diagram:** User clicks language button -> JS loads translations -> Updates DOM -> Saves to localStorage.
- **Component Diagram:** `index.html` (structure), `style.css` (Minecraft design), `script.js` (logic), connected via CDN.

![Use Case Diagram](diagrams/uml-usecase.png)
![Activity Diagram](diagrams/uml-activity.png)
![Component Diagram](diagrams/uml-component.png)

## Architecture and page structure
- **Frontend:** Static HTML5, Bootstrap 5 (via CDN), Vanilla JavaScript (ES6).
- **No backend:** No database or server-side logic required.
- **Hosting:** InfinityFree (static files in `htdocs`).

## Navigation
- Fixed top navbar (`fixed-top` in Bootstrap) with anchor links for smooth scrolling between sections. Mobile view uses a hamburger menu.

## Language switching
- Implemented using a JavaScript object containing translations for `en`, `ru`, and `kz`.
- Each text element has a `data-i18n` attribute. JS updates `textContent` based on the selected language.
- The `<html lang="...">` attribute is updated to `kk` for Kazakh, `ru` for Russian, and `en` for English.

## Storage
- **localStorage:** Saves the user's language choice so it persists after a page reload.

## Design decisions and trade-offs
1. **Static site vs React:** Chose static HTML/JS over React to keep the project simple, fast, and compatible with free hosting limits.
2. **Minecraft CSS vs Bootstrap default:** Overrode Bootstrap's default styles with custom CSS (hard shadows, pixel fonts) to create a unique "Minecraft" aesthetic, while still relying on Bootstrap's grid system for responsiveness.

## Reused components
- Bootstrap 5 Cards (styled as Minecraft wood blocks).
- Bootstrap Navbar (customized colors).
- Bootstrap Buttons and List Groups.
