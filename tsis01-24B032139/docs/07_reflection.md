# Reflection

## From first prompt to launch
At the beginning of this project, I had a basic understanding of HTML and CSS, but I was unsure how to build a complete, multilingual website from scratch. I started by using DeepSeek as my AI assistant. My very first prompt was to generate a basic HTML5 structure for a personal website with sections for education, achievements, and contacts. The AI provided a clean skeleton, which I then adapted. 

As I progressed, I asked the AI to help me create a unique "Minecraft-style" design using CSS. I learned how to use hard box-shadows and pixel fonts to achieve the blocky look. The most challenging part was implementing the JavaScript language switcher. I had to understand how to use `data-i18n` attributes, create a translations object, and save the user's choice in `localStorage`. Through iterative prompting and testing, I successfully integrated the EN, RU, and KZ languages.

Finally, I uploaded all files to InfinityFree. Seeing my website live on the internet at `https://24b032139.freedev.app` was a great feeling. The entire process taught me that building a website is not just about writing code; it is about planning, testing, and solving unexpected problems.

## What I verified
I performed extensive manual and automated testing to ensure the site met all requirements. I used Chrome DevTools to check responsiveness on different screen sizes, including 320px (mobile), 768px (tablet), and 1440px (desktop). I verified that the hamburger menu works correctly on mobile and that there is no horizontal scrolling. 

For accessibility, I used Lighthouse and WAVE. Lighthouse gave me a score of 91 for Accessibility and 100 for Best Practices. WAVE showed 0 contrast errors, although it reported 2 false-positive errors caused by InfinityFree's protection script. I also manually verified that all images have `alt` text and that the language buttons have `aria-label` attributes. I validated the HTML structure using the W3C Markup Validation Service.

During testing, I found and fixed several defects. For example, my avatar image was not loading because the file was saved as `creeper.png.png` instead of `creeper.png`. I also had to fix a bug where the fixed navbar was overlapping the section titles by adding `scroll-margin-top` to my CSS.

## Remaining limitations
The main limitation of this project is that the site is entirely static. Because I used free hosting, I could not implement a backend database. This means there is no real user authentication, and the contact section only uses `mailto:` and external links instead of a working contact form. 

Additionally, InfinityFree injects a small advertisement script at the bottom of the page, which I cannot remove. The hosting also uses a JavaScript protection script that interferes with some automated testing tools like WAVE.

## Next improvement
If I had more time and resources, I would improve the site in several ways. First, I would add a real backend using Node.js or PHP to handle contact form submissions and store messages in a database. 

Second, I would improve the accessibility by testing with actual screen readers (like NVDA or VoiceOver) and adding more ARIA roles. 

Third, I would enhance the user experience by adding more complex CSS animations, such as particles in the background or typing effects for the hero section, while ensuring they do not slow down the mobile version. Finally, I would test the site with real users to gather feedback and improve the navigation and content based on their experience.
