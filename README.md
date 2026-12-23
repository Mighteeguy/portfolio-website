# Bhaavin Jogeshwar — portfolio

A fast, static research portfolio built with Astro, TypeScript, Tailwind CSS 4, and typed editable content modules. It includes a complete homepage, curated work index, six project case studies, publications, About, Personal, Contact, RSS, structured metadata, theme handling, and a GitHub Pages deployment workflow.

The artwork gallery intentionally contains skeleton slots only. No artwork was generated or assumed.

## Local setup

Requirements:

- Node.js 20.11 or newer
- pnpm 10 or newer

```bash
pnpm install
pnpm dev
```

Open `http://localhost:4321`.

Useful commands:

```bash
pnpm dev            # local development server
pnpm check          # Astro and TypeScript diagnostics
pnpm lint           # ESLint
pnpm format         # format source files
pnpm format:check   # verify formatting without edits
pnpm build          # production build in dist/
pnpm preview        # preview the production build
```

## Content map

All recurring portfolio content is kept out of page components.

| Content                   | Editable file                              |
| ------------------------- | ------------------------------------------ |
| Projects and case studies | `src/content/projects/projects.ts`         |
| Publications              | `src/content/publications/publications.ts` |
| Videos and demonstrations | `src/content/videos/videos.ts`             |
| Artwork gallery           | `src/content/artwork/artworks.ts`          |
| Experience                | `src/data/experience.ts`                   |
| Education                 | `src/data/education.ts`                    |
| Awards                    | `src/data/awards.ts`                       |
| Talks and presentations   | `src/data/talks.ts`                        |
| Technical strengths       | `src/data/skills.ts`                       |
| Personal interests        | `src/data/interests.ts`                    |
| Social links              | `src/data/socials.ts`                      |
| Site metadata             | `src/data/site.ts`                         |
| Shared schemas/types      | `src/content/types.ts`                     |

Optional fields can be left empty. Components check for missing metrics, links, videos, media, and metadata before rendering them.

## Add or edit a project

Edit `src/content/projects/projects.ts`.

1. Copy an existing project object.
2. Give it a unique URL-safe `slug`.
3. Add only verified facts and metrics.
4. Set `featured: true` and a unique `homepageOrder` only if it should be one of the four homepage projects.
5. Add related publication IDs, repository links, video IDs, and related-project slugs when available.
6. Put approved project images in `public/images/projects/` and add their paths to the project entry.

The dynamic route at `src/pages/work/[slug].astro` creates the case-study page automatically.

## Add a publication

Edit `src/content/publications/publications.ts` and add an object with a unique `id`, authors, title, venue, year, type, citation, and available links. Add `associatedProject` using the matching project slug. `bibtex` is optional; when present, the site displays a copy button.

## Add a video

Edit `src/content/videos/videos.ts`.

1. Replace a TODO entry or add a new one.
2. Set `provider` to `youtube`, `vimeo`, or `local`.
3. Add the public video URL or a `localSrc` path.
4. Add a poster image, duration, caption, project slug, and a short `whatToNotice` description.
5. Change `status` from `todo` to `published`.

For local video, place the file in `public/videos/`. Players are created only after a visitor selects a video, so embeds are not loaded with the page.

## Add artwork

The current gallery entries are skeletons. Replace them only with artwork you supply.

1. Put a full-size image and thumbnail in `public/images/artwork/`.
2. Open `src/content/artwork/artworks.ts`.
3. Replace one placeholder with factual metadata: `title`, `year`, `medium`, `description`, `fullImage`, `thumbnail`, `altText`, and `aspectRatio`.
4. Set `status: "published"` and remove `isPlaceholder: true`.
5. Keep image dimensions in the data entry to prevent layout shift.

The gallery tolerates different aspect ratios and additional entries. It does not assume the six initial slots are the full collection.

## Replace remaining TODOs

- Add the LinkedIn URL in `src/data/socials.ts`.
- Replace project video placeholders in `src/content/videos/videos.ts`.
- Add approved project images and architecture figures through `src/content/projects/projects.ts`.
- Replace personal-interest notes in `src/data/interests.ts` with your own factual copy.
- Set the production origin and base path through environment variables.

Search the repository for `TODO:` before publishing to review every intentional placeholder.

## Résumé and CV

Downloadable copies live in `public/downloads/`:

- `Bhaavin_Jogeshwar_Resume_Apr2026.pdf`
- `Bhaavin_Jogeshwar_CV_Dec2025.pdf`

Replace the files in place to keep existing links stable, or update the download paths in the relevant components and `src/data/site.ts`.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Create a GitHub repository and push this project to `main`.
2. In the repository, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push a commit or run the **Deploy to GitHub Pages** workflow manually.

The workflow detects whether the repository is a user site (`username.github.io`) or a project site and sets Astro's `SITE_URL` and `BASE_PATH` values accordingly. Local builds default to `http://localhost:4321` and `/`.

For another static host, run `pnpm build` and deploy the generated `dist/` directory. Set `SITE_URL` and `BASE_PATH` using `.env.example` as a guide.

## Privacy and accuracy

- The public contact address is `bj83@students.uwf.edu`.
- No phone number is published.
- Projects are manually curated; GitHub repositories are never imported automatically.
- The April 2026 résumé is authoritative for current roles, dates, and results; the December 2025 CV supplements older work.
- Keep unknown claims and links as explicit TODOs rather than filling them with guesses.
