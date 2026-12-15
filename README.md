# Anthony Nuzzi: Portfolio

Personal portfolio of Anthony Nuzzi, Electrical & Computer Engineering student at SUNY Oswego (Class of 2028).

**Live site:** https://anthonynuzzi.github.io

Built with [Astro](https://astro.build) as a static site, with plain CSS and a little TypeScript for the animations. Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Where to edit what

| To change... | Edit |
|---|---|
| Name, contact, education, About stats, resume summary | `src/data/profile.ts` |
| Jobs and leadership (home page and resume) | `src/data/experience.ts` |
| Projects (home page cards and resume) | `src/data/projects.ts` |
| Skills, coursework, certifications | `src/data/skills.ts` |
| Downloadable resume | replace `public/Anthony_Nuzzi_Resume.pdf` |
| Photos | `src/assets/` |
| Page layout and styling | `src/components/`, `src/pages/`, `src/styles/global.css` |

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```
