# CLAUDE.md

## About this project

Anthony's personal portfolio site, used for **Summer 2027 internship applications** (ECE student at SUNY Oswego, graduating May 2028). Hosted on GitHub Pages at `https://anthonynuzzi.github.io` (repo `AnthonyNuzzi/anthonynuzzi.github.io`). `README.md` has the where-to-edit-what guide. Astro docs: https://docs.astro.build

**Stack:** Astro 7.4.14 (static), plain CSS with custom properties, vanilla TypeScript, `astro:assets` for images. No UI framework.

**Folders:**
- `src/data/`: all text content, each fact written once
  - `profile.ts`: name, contact, education, About stats, resume summary
  - `experience.ts`: jobs and leadership (home page Experience and the resume page both read it)
  - `projects.ts`: every project, including the `detail` text for its own page at `/projects/<slug>/` (built by `src/pages/projects/[slug].astro`); ones with `resume` also appear on the resume page
  - `skills.ts`: website skill groups, resume skill lines, coursework, certifications
- `src/pages/`: `index.astro` (home) and `resume.astro` (`/resume`)
- `src/components/`: one file per home page section, plus Nav, Footer, ProjectCard, ProjectVisual
- `src/styles/global.css`: design tokens, glass and button styles
- `src/scripts/circuit.ts`: hero circuit-trace animation
- `src/assets/`: optimized images. `public/`: files served as-is (resume PDF, favicon)
- `.github/workflows/deploy.yml`: builds and deploys on every push to `main`
- `content-source/`: raw resume, photos and reports. Gitignored, never publish

**Commands** (run in the project root; Node is at `C:\Program Files\nodejs`):

```powershell
npm install      # install dependencies (from package-lock.json)
npm run dev      # dev server at http://localhost:4321
npm run build    # production build into dist/
```

**Resume:** the `/resume` page is built from `src/data/`. The download, `public/Anthony_Nuzzi_Resume.pdf`, is exported from the Word file itself (Anthony prefers its formatting). When the resume changes:
1. Update the matching files in `src/data/`.
2. Copy the .docx to the scratchpad (never edit the original), delete the phone number from the copy, and export it to PDF with Word (`Word.Application` COM, `ExportAsFixedFormat`, format 17).
3. Check the PDF is one page, has no phone number, and has no file paths in its metadata, then copy it to `public/`.

**Link-preview image:** `public/og-image.png` (1200×630) is a screenshot of `tools/og-card.html`. After editing the card, regenerate it:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --hide-scrollbars --window-size=1200,630 --screenshot="public\og-image.png" "file:///C:/Users/antnu/ClaudeProjects/PortfolioWebsite/tools/og-card.html"
```

**Git:** Anthony runs `git add`, `commit`, `push` and `pull` himself to learn. Give him the commands step by step with a short explanation; don't run them for him.

## Rules to always follow

- Never use em dashes anywhere in the site's text. En dashes in date ranges are fine (e.g. `Sep 2026 – Present`).
- Call Sigma Gamma a "fraternity," never a "chapter."
- Always ask Anthony before committing or pushing anything to GitHub. Pushing is fine, but he approves each one first.
- Never name teammates. Say "Team of N."
- Keep the tone professional and plain. Engineering flavor comes from the visuals, not from jokey copy.
- Keep the job title accurate: SRC title is "Software Engineering Intern."
- SRC wording is supervisor-approved. Don't change it, or add detail about the simulator, without telling Anthony it needs re-approval.
- Audit anything before downloading or installing it. Only install package versions published at least 7 days ago (`.npmrc` enforces `min-release-age=7`). GitHub Actions stay pinned to exact commit hashes.
- No phone number on the site or resume PDF. City (Schenectady, NY) is fine.

## Design notes

- Colors: bg `#06080c`, accent cyan `#3de0ff`, accent-2 violet `#7c5cff`. System fonts (Segoe UI Variable, Cascadia Code).
- Liquid glass: `backdrop-filter: blur(18px) saturate(160%)`, cursor-following glow (`.glass-glow`), drifting blurred blobs behind content. Glass on cards and nav, not on body text.
- Motion: custom ease-out curves, UI transitions under 300ms, `scale(0.97)` on press, hover effects only for fine pointers, scroll reveals once per element. Reduced motion means gentler motion (fades), not none.
- Quality bar: responsive from phone to ultrawide, keyboard navigable, alt text on all images, WCAG AA contrast, Lighthouse 95+.

## Done so far

**Dec 14, 2026**
- Built the home page: hero with circuit animation, About, Experience, Projects, Skills, Contact. Added the headshot.
- Toned down the copy: no "part number" styling, plain section titles, monospace only on course codes and measurements.
- Removed every em dash. Date ranges use en dashes.
- Refocused on general ECE while keeping SRC prominent as a defense R&D internship. Hero ends with "Seeking Summer 2027 internships in electrical and computer engineering."
- Skills regrouped for an EE audience.

**Dec 15, 2026**
- Synced the site to the revised resume, including supervisor-approved SRC wording.
- Added the `/resume` page, a Resume nav link, and the Word-exported PDF download (no phone number).
- Location shows Schenectady, NY (changed from Glenville Dec 16; the Nuzzi Properties job stays in Glenville).
- Added the GitHub Pages deploy workflow (official actions, pinned) and base-path-safe links.
- Reorganized `src/data/` so each job, project and skill is written once; replaced the starter README; folded the old PLAN.md and AGENTS.md into this file.

## Next up

- Site is live (first commit pushed Dec 15). Link-preview card added Dec 15.
- Add the site URL to the resume PDF header and to LinkedIn (Featured section and contact info).
- Project photos: robot, lock, and fridge alarm added Dec 15 (fridge card keeps the RC graph by choice). Others welcome. Add to `src/assets/projects/` with EXIF stripped, then set `image` or `detail.gallery` in `projects.ts`.
- Project pages describe Anthony as working on every stage, with the team size stated (robot 4, database 3, others 2). The lock page only uses resume facts: no report exists.
- SRC Bamboo bullet stays "Configuring" (present tense) by Anthony's choice; it's upcoming work. Once done, he may switch it to "Configured" (check with his SRC supervisor).
- Dec 15: added 404 page, sitemap.xml and robots.txt (generated in `src/pages/`), and home-screen icons (edit `tools/app-icon.svg`, then run `node tools/make-icons.mjs`). Lighthouse on the live site: 100 in all four categories, mobile.
- Dec 16: robot demo video added (`public/videos/robot-demo.mp4`, sound removed with `tools/strip-audio.mjs`, which copies the video track without re-encoding). Videos go in `detail.video` in `projects.ts`.
- Later: web fonts (audit first).
