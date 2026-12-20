# Operations & Product Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, React Router and Lucide icons. All four case studies are explicitly presented as self-initiated simulations.

## Run locally

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Personalise the content

- Replace `YOUR NAME`, email and social profile URLs in `src/data/site.js`.
- Update the simulated case studies and capabilities in `src/data/projects.js`.
- Replace the portrait placeholder in `src/pages/HomePage.jsx` and `src/pages/AboutPage.jsx` with a photograph when ready.
- Update the document title and description in `index.html` if you change the brand or positioning.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. Push to the `main` branch. The workflow at `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages.
4. The Vite configuration automatically uses the repository path for project Pages deployments. React Router uses hash-based URLs so project detail routes work when opened directly on GitHub Pages.

To publish from a different branch, update the branch filter in the workflow. For a custom domain, set `VITE_BASE_PATH` to `/` in the workflow's build step and configure the domain in GitHub Pages.
