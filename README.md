# Rahul Sadgir: Portfolio

Personal portfolio site built with React, Vite and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Edit content

All text (profile, skills, projects, certificates, education) is in `src/data.js`.

- **Resume:** put your PDF at `public/Rahul_Sadgir_Resume.pdf`.
- **Project screenshot:** put an image in `public/` and set `image: '/your-file.png'` on the project in `src/data.js`; it replaces the drawn visual.
- **Demo video:** set `demo: 'https://...'` on a project to show a "Watch demo" button.

## Build

```bash
npm run build      # output in dist/
npm run preview    # serve the built site locally
```

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project**, import the repository and keep the detected Vite settings.
3. Every push to `main` redeploys the site.
