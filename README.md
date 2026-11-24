# alfat-portfolio

My portfolio: project case studies, resume, and pages for the coding classes I teach.

**Live:** https://alfat-portfolio.vercel.app

Built with React 19, Vite, React Router and Motion. Deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

## Where things are

- `src/data.js` holds all the content: projects, services, resume, teaching pages. Edit it to update the site.
- `src/pages/` has one file per page. Case studies are all rendered by `CaseStudy.jsx` from `data.js`.
- `scripts/page-meta.mjs` runs after the build. Link-preview crawlers do not run JavaScript, so it writes a copy of `index.html` with its own title, description and image for `/teach` and `/camp`.
