# Sandeep Kumar Kushwaha (`xandie985`) — GitHub Pages Portfolio

Personal portfolio website built with **Astro** (`output: 'static'`) for [`https://xandie985.github.io`](https://xandie985.github.io).

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server (default: http://localhost:4321)
npm run check      # Run Astro & TypeScript checks
npm run build      # Generate static production bundle in ./dist
npm run preview    # Preview the built ./dist output locally
```

## Adding or Editing Projects

Projects live as Markdown files in `src/content/projects/` validated by the Zod schema in `src/content.config.ts`.
Add a new `.md` file with frontmatter (`title`, `tagline`, `summary`, `category`, `year`, `order`, `highlight`, `stack`, `repoUrl`, and optional `demoUrl` / `videoUrl` / `extraLinks`), and Astro will generate both its card and `/projects/<id>/` case-study page automatically.

Profile data (skills, experience timeline, education, certifications, and Medium articles) is centralized in `src/data/profile.ts`.

## Publishing to `xandie985.github.io`

This repository includes `.github/workflows/deploy.yml` configured for GitHub Pages via GitHub Actions:

1. Push this project to `https://github.com/xandie985/xandie985.github.io` on branch `main`.
2. In the GitHub repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` automatically runs `npm ci`, `npm run build`, and publishes `./dist` to `https://xandie985.github.io`.
