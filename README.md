# Prem Sagar T.K — Portfolio

Product analyst portfolio built with React 19, Vite and plain CSS (one stylesheet per component, shared design tokens in `src/styles/tokens.css`).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Edit content

All copy (profile, metrics, case studies, toolkit, links) lives in `src/data/content.js`.
Replace `public/resume.pdf` to update the resume.

## Deploy

```bash
npx vercel --prod
```

Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
