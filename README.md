# The Last-Minute Life Saver — Hackathon Prototype

This is a compact, handcrafted prototype built during a short hackathon sprint by Team Vibeship.

Goal
- Provide a simple “last-minute” productivity companion that helps users pick the next right action quickly.

What changed (upgraded demo)
- Polished responsive UI with a hero and stronger copy.
- Deterministic, human-authored prioritization rules (no external AI calls).
- Installable PWA: `manifest.json` + `sw.js` for offline/demo use.

Files
- `index.html` — front-end interface with hero and improved layout
- `styles.css` — polished handcrafted styles and micro-interactions
- `app.js` — deterministic task scoring, suggestions, and small UX improvements
- `manifest.json` — PWA manifest (add icons to improve install UX)
- `sw.js` — simple service-worker caching for offline demo

How to run locally
1. Start a static server in the project folder (example using Python):

```powershell
cd c:/Users/adris/OneDrive/Desktop/vibeship
py -3 -m http.server 8000
```

2. Open http://localhost:8000 in your browser and try the demo. Install the app via your browser's install prompt.

Submission readiness
- This project is ready to become a GitHub-hosted repository for hackathon submission.
- It includes `server.js`, `package.json`, `.gitignore`, and `app.yaml` for Google Cloud App Engine deployment.

How to deploy on Google Cloud
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Run locally:
   ```powershell
   npm start
   ```
3. Deploy to App Engine:
   ```powershell
   gcloud app deploy app.yaml --project YOUR_PROJECT_ID
   ```
4. Open the deployed site:
   ```powershell
   gcloud app browse
   ```

Repository and documentation
- Use this folder as the GitHub repository root and push it to your chosen GitHub account.
- A project description file is included as `PROJECT_DESCRIPTION.md` and can be copied into a Google Doc link for submission.

Notes for judges
- Built for a hackathon: quick iteration, straightforward UX, and clear, human-authored copy.
- If you want a later enhancement, we can add calendar sync, notifications, a small backend, or themed visuals.
