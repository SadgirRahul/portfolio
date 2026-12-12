# Rahul Sadgir: Portfolio

Personal portfolio site built with React, Vite and Tailwind CSS.

**Live:** https://rahulsadgir.vercel.app

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Edit content

All text (profile, skills, projects, certificates, education) is in `src/data.js`.

- **Resume:** hosted on Google Drive; the links are `resume` and `resumeDownload` in `src/data.js`.
  To update it, upload the new PDF in Drive with **Manage versions** so the link stays the same.
- **Project screenshot:** put an image in `public/` and set `image: '/your-file.png'` on the project in `src/data.js`; it replaces the drawn visual.
- **Card video:** set `video: { mp4, webm, poster, alt, caption }` on a project to play a short silent recording on its card
  (files in `public/demos/`). The Smart SDLC files come from `npm run record:demo` in the SDLC repository.
- **Demo video:** set `demo: 'https://...'` on a project to show a "Watch demo" button.

## Build

```bash
npm run build      # output in dist/
npm run preview    # serve the built site locally
```

## Deploy (Vercel)

Deployed on Vercel from this repository; every push to `main` redeploys https://rahulsadgir.vercel.app.

To set it up again: on vercel.com, choose **Add New → Project**, import the repository through the GitHub
connection (not by pasting the URL), keep the detected Vite settings, then add `rahulsadgir.vercel.app`
under **Settings → Domains**.
