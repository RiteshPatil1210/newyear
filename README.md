# MIDNIGHT MEMORIES — A Little World Made for You ❤️

A responsive, cinematic New Year 2027 surprise built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Unzip the project.
2. Add your files to the folders listed below.
3. Open `index.html` in a modern browser. For the most reliable local video/audio behaviour, run a tiny local server from this folder:
   - Python: `python3 -m http.server 8000`
   - Then visit `http://localhost:8000`

## Add your memories
- Photos: put JPG/PNG/WebP files in `assets/photos/`. The starter filenames are `photo-01.jpg` through `photo-06.jpg`.
- Video: put your edited MP4 at `assets/videos/memories.mp4`.
- Music: put an MP3 at `assets/music/background.mp3`.
- Optional poster image: add `assets/images/video-poster.jpg`.

## Personalize
Open `script.js` and edit the `CUSTOM` object at the very top:
- `herName`, `myName`, `greeting`, `letter`, `secret`
- `photos`: filename, caption, date and alt text
- `timeline`: titles, dates, descriptions and matching photo filenames
- `littleThings`: card titles and personal messages
- `videoFile` and `musicFile`

No personal events are invented; all story entries are editable prompts. Missing photos show a tasteful filename placeholder so there are no broken-image icons.

## Deploy
Upload the entire `midnight-memories` folder to any static host (GitHub Pages, Netlify, Vercel static hosting, etc.). Keep the `assets` folder structure intact and use relative paths as supplied.

## Notes
- Background music never autoplays; the visitor must tap the Sound button.
- The video starts only when its play control is clicked.
- Reduced-motion preferences are respected.
- The Google Fonts stylesheet needs an internet connection; system serif/sans fallbacks remain available offline.
# newyear
