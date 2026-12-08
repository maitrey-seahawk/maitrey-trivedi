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

| What                               | File                                     |
| ---------------------------------- | ---------------------------------------- |
| Name, email, LinkedIn, nav         | `src/config.ts`                          |
| Top tiles on the page              | `src/data/home.ts`                       |
| About bio and photo                | `src/data/about.ts` (photo in `public/`) |
| Experience timeline, skills, tools | `src/data/experience.ts`                 |
| Page layout and sections           | `src/pages/index.astro`                  |
| Colors and fonts                   | `packages/ui/styles.css`                 |
| Domain                             | `SITE_URL` (see `.env.example`)          |

It is a one-page site: the menu links jump to sections of the home page.
Search for `TODO` to find everything still waiting for real details.
