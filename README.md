# Maitrey Trivedi: personal site

Built with [Astro](https://astro.build), starting from the
[Terrazzo](https://github.com/trivedi-vatsal/astro-terrazzo) theme (MIT; see `LICENSE`).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/ locally
npm run check    # type check
```

## Where to edit

| What                                  | File                                     |
| ------------------------------------- | ---------------------------------------- |
| Name, email, LinkedIn, nav, page copy | `src/config.ts`                          |
| Home page tiles                       | `src/data/home.ts`                       |
| About bio and portrait                | `src/data/about.ts` (photo in `public/`) |
| Experience timeline, skills, tools    | `src/data/experience.ts`                 |
| Projects (one Markdown file each)     | `src/content/projects/`                  |
| Writing (blog posts)                  | `src/content/blog/`                      |
| Colors and fonts                      | `packages/ui/styles.css`                 |
| Domain                                | `SITE_URL` (see `.env.example`)          |

Posts and projects with `draft: true` show only in `npm run dev`. Remove the
flag to publish them. Search for `TODO` to find everything still waiting for
real details.
