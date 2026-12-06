---
id: 1
date: 2026-12-01
tool: DeepSeek
model: DeepSeek V3/V4
stage: planning
---
## Prompt summary
I asked for a basic HTML5 structure for a personal website with Education, Achievements and Contacts sections.

## Exact prompt
Generate a basic HTML5 structure for a personal website with sections for education, achievements, and contacts.

## Complete response
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Personal Website</title>
</head>
<body>

    <!-- Header -->
    <header>
        <h1>Welcome to My Website</h1>
        <nav>
            <ul>
                <li><a href="#education">Education</a></li>
                <li><a href="#achievements">Achievements</a></li>
                <li><a href="#contacts">Contacts</a></li>
            </ul>
        </nav>
    </header>

    <!-- Main Content -->
    <main>
        <!-- Education Section -->
        <section id="education">
            <h2>Education</h2>
            <p>Information about my education goes here.</p>
        </section>

        <!-- Achievements Section -->
        <section id="achievements">
            <h2>Achievements</h2>
            <p>Information about my achievements goes here.</p>
        </section>

        <!-- Contacts Section -->
        <section id="contacts">
            <h2>Contacts</h2>
            <p>Email: your.email@example.com</p>
            <p>GitHub: github.com/yourusername</p>
        </section>
    </main>

    <!-- Footer -->
    <footer>
        <p>&copy; 2026 My Personal Website. All rights reserved.</p>
    </footer>

</body>
</html>
```

## Output used
The semantic structure (`header`, `nav`, `main`, `section`, `footer`), the section `id` names (`#education`, `#achievements`, `#contacts`) and the navigation links.

## Problems found
- Only a skeleton: no CSS, no design.
- Placeholder content: "Information about my education goes here", `your.email@example.com`, `github.com/yourusername`.
- No language switcher (EN/RU/KZ), although the requirements need one (FR-01).
- Missing sections: Previous School, Subjects, Extracurricular, Future Plans.
- No images or `alt` texts, and the GitHub link is plain text rather than a real `<a>` link.

## Changes made
(Fill in yourself: what exactly you changed, e.g. replaced placeholders with my own data, added the missing sections and language switcher, added Bootstrap and styling.)

## Verification sources
(Fill in yourself: the tools you actually used, e.g. W3C Validator, Lighthouse, WAVE.)
