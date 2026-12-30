# Vinh Co · portfolio

Personal site of **Co Phuoc Vinh (Vinh Co)**, Software Engineer in Ho Chi Minh City.

Live: [cophuocvinh.github.io](https://cophuocvinh.github.io)

## Stack

Astro 7 · Bun · TypeScript · Tailwind CSS v4 · Tokyonight palette. Static build, deployed to GitHub Pages
by `.github/workflows/deploy.yml` on every push to `main` and once a day.

## Develop

```bash
bun install
bun dev                                   # http://localhost:4321
GITHUB_API_TOKEN=$(gh auth token) bun run build   # dist/
bun test && bun run check
```

## Edit content

| What | File |
| --- | --- |
| Name, links, daily stack | `src/config/site.ts` |
| Career timeline | `src/config/experiences.ts` + `src/components/career/experiences/*.astro` |
| Projects | `src/config/projects.ts` + `src/assets/projects/` |
| About page | `src/content/authors/default.mdx` |
| Resume | `public/static/resume.pdf` |

## Credits

Design and code are based on [karhdo.dev](https://github.com/Karhdo/karhdo.dev) by Do Trong Khanh,
under the MIT License (see `LICENSE`).
