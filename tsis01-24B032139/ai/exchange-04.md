---
id: 4
date: 2026-12-01
tool: DeepSeek
model: DeepSeek V3/V4
stage: debugging
---
## Prompt summary
The `creeper.png` image does not load and the browser shows the `alt` text. I asked what is wrong.

## Exact prompt
My image is not loading. The file is creeper.png but browser shows alt text. What is wrong?

## Complete response
If the browser shows the alt text instead of the image, it means the browser cannot find the image file at the specified path. Here are the most common reasons and how to fix them:

1. **Double File Extension (creeper.png.png):** 
   On Windows, file extensions are sometimes hidden. You might have named the file `creeper.png`, but Windows actually saved it as `creeper.png.png`. 
   *Fix:* Rename the file to `creeper.png` (make sure file extensions are visible in Windows settings) OR change your HTML code to `<img src="assets/creeper.png.png">`.

2. **Wrong File Path:**
   The HTML file and the `assets` folder must be in the same directory. Your code should look exactly like this: `<img src="assets/creeper.png">`. Ensure there are no typos in the folder name (`Assets` vs `assets`).

3. **Case Sensitivity:**
   Web servers (like InfinityFree) are case-sensitive. `creeper.png` is different from `Creeper.png`. Ensure the filename in the code matches the actual file exactly.

4. **File Not Uploaded:**
   If you are checking the live site, make sure you actually uploaded the `assets` folder and the image inside it to the `htdocs` folder on InfinityFree.

5. **Browser Cache:**
   Your browser might be showing an old cached version. Press `Ctrl + F5` to hard refresh.

## Output used
The checklist: file name and extension (possible `creeper.png.png`), the `assets/` path, letter case (`Creeper.png` ≠ `creeper.png`), whether the file was uploaded to the server, and the browser cache (Ctrl + F5).

## Problems found
- The answer is generic: it lists possible causes but does not identify a specific one. I did not describe my setup (hosting, folder structure) in full.
- The answer mentions "InfinityFree" and `htdocs`, but I never named a hosting provider in the prompt, so the AI made an assumption. If my hosting is different (e.g. freedev.app), the `htdocs` folder may not apply.
- The "alternative fix" `<img src="assets/creeper.png.png">` would work, but it is not good practice: the file should be renamed instead.
- It does not suggest checking DevTools (F12) → Network/Console, where a 404 error would be visible right away.

## Changes made
(Fill in yourself: what the actual cause was and what you fixed, e.g. corrected the file name/path, re-uploaded the image.)

## Verification sources
(Fill in yourself: the tools you actually used, e.g. checking that the image loads in the browser, DevTools Network, reopening the site.)
