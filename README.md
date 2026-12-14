# Ronit Tiwari — Personal Portfolio

A responsive React + Vite portfolio with a dark futuristic visual style.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Personalize before publishing
- Replace `public/profile-placeholder.txt` by adding a real photo asset and updating the profile placeholder in `src/main.jsx`.
- Replace `public/resume.pdf` with the latest resume PDF. A copy of the supplied resume is included.
- Add actual project repository URLs in the `projects` array in `src/main.jsx` (`repo` fields). They are intentionally blank until verified.
- Update any profile details or certificate/achievement wording that needs correction.
- The contact form validates fields and opens a prefilled email in the visitor's email app. It does not submit to a server.

## Build
```bash
npm run build
npm run preview
```

## Deploy
Build with `npm run build`; deploy the generated `dist` folder to Vercel, Netlify, or GitHub Pages.
