# Maclimo Concepts website

One folder, no subfolders. Files:
index.html, style.css, script.js, plus placeholder images (hero.svg, project-kachi.svg, project-peau-saine.svg, project-furniture.svg, project-renovation.svg, furniture-spotlight.svg)

## Preview locally
Open a terminal inside this folder and run:
    python3 -m http.server 8000
Then open http://localhost:8000
(Node alternative: npx serve .)

## Swap in real photos
Add your photos to this same folder, then change the src in index.html. Each image has an "IMAGE PLACEHOLDER" comment above it.

## Note on the form
This is a prototype with no server. After a valid submit the page shows a confirmation with a button that sends the details to WhatsApp. To also receive emails, connect a form service in script.js (see the PROTOTYPE NOTE).
