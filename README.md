# Siddhesh Dandekar — Portfolio

Personal portfolio for my software development experience, projects and technical skills. Built with React, Vite and Tailwind CSS.

[Portfolio](https://siddhesh-dandekar.github.io/portfolio/) · [GitHub](https://github.com/Siddhesh-Dandekar) · [LinkedIn](https://www.linkedin.com/in/siddhesh-dandekar/)

## Local development

Use Node.js 22 or newer with npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to create `dist`, `npm run preview` to preview the production build, and `npm run lint` to check the source.

## Deployment

The GitHub Actions workflow builds `main` and publishes `dist` to GitHub Pages. In repository **Settings → Pages**, choose **GitHub Actions** as the source. No deployment secrets are required.

The workflow sets `VITE_BASE_PATH=/portfolio/` for project Pages hosting. Ordinary builds default to `/`, so existing root-hosted deployments such as Vercel remain compatible. To preview the Pages build locally:

```sh
npm run build -- --base=/portfolio/
npm run preview -- --base=/portfolio/
```

The canonical website and social preview image point to the GitHub Pages URL. The image is the existing profile photograph in `public/image.png`.

The resume is served from `public/siddhesh-dandekar-resume.pdf`. Keep that file up to date when the resume changes.

Spotify credential exchange was removed from the browser application. This static site requires no Spotify credentials; client secrets and refresh tokens must never be placed in `VITE_*` variables.
