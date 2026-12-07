# A Letter for Divya

A mobile-first, buildless letter website. Open `dist/index.html` in a browser or serve `dist` with a static HTTP server. All fonts, decorative assets, and the supplied piano recording are bundled locally.

The envelope opens a music prompt. Playback starts at 10 seconds and loops back to that point. A reader can choose to read without music, pause or resume the track, and return to the envelope. The letter preserves the supplied wording.

The website supports keyboard navigation and reduced motion. No build step, API keys, tracking, or external runtime dependencies are required.

## Vercel

Deploy this project directory, containing both `vercel.json` and `dist/`. The configuration serves `dist` with no build step. In Vercel, select this directory as the Root Directory and use the Other framework preset. If the repository contains the outer Letters Day folder, set Root Directory to `divya-letter`; if the repository starts with this directory's contents, leave Root Directory at its default. Redeploy after changing these settings or uploading the configuration.

For a direct static-folder upload, upload the contents of `dist` so `index.html`, `styles.css`, `app.js`, and `assets/` remain together. Do not deploy only the Sites `.openai` manifest or its tar archive.
