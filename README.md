# Ashwath Sridhar portfolio

Static site, no build step. Commit these files to the root of the repository and GitHub Pages serves them.

Where to edit
- `index.html`: hero, experience, skills, About, contact
- `content.js`: projects (text, metrics, images, part label `ref`, filter tags `lens`). The order in the file is the order on the page, so adding a project is one edit
- `script.js`: behavior (intro animation, background traces, filters, dialogs, layer viewer)
- `styles.css`: colors, fonts and layout; fonts live in `fonts/`
- `Ashwath_Sridhar_Resume.pdf`: replace this file, keeping the name, to update the resume

Add `?intro` to the URL to replay the power-on intro; it otherwise plays once per browser session. Press P, or use the footer button, to power-cycle the board.
