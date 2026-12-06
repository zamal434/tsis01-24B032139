# AI workflow and agentic review

## Context given to the agent
I used **DeepSeek** as my vibe-coding assistant throughout the project. I provided the AI with the project requirements (TSIS #01), the target audience (KBTU students and teachers), and the constraint of using InfinityFree hosting. I asked the AI to help with:
1. Generating the initial HTML5 structure.
2. Creating custom CSS for a "Minecraft" style design.
3. Writing the JavaScript logic for the multilingual switcher (EN, RU, KZ).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Use Bootstrap 5 for layout | accepted | Speeds up development and ensures mobile responsiveness. | `src/index.html` |
| R-02 | Use React framework | rejected | Too complex for this static site; free hosting doesn't support Node.js. | - |
| R-03 | Add hover effects to cards | accepted | Improves User Experience (UX) and makes the site interactive. | `src/style.css` |
| R-04 | Fix image path (`creeper.png.png`) | corrected | AI initially suggested a path that didn't match the actual file name on my computer. I corrected it to `creeper.png`. | `src/index.html` |
| R-05 | Add smooth scroll to CSS | accepted | Improves navigation when clicking anchor links in the navbar. | `src/style.css` |
| R-06 | Use `lang="kz"` for Kazakh | corrected | AI used the wrong ISO language code. I corrected it to `lang="kk"` in the JavaScript logic. | `src/script.js` |

## Conclusion
The AI was used as a coding assistant to accelerate the development process. However, all final decisions, content, and bug fixes were made by me. Every AI suggestion was reviewed, tested, and adapted to fit the specific requirements of the assignment.
