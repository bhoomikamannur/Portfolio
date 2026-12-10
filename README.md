# Bhoomika Mannur · Portfolio website

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · MDX. Builds to static files.

## Run it
Needs Node.js 18.17 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in /out
    npm run images     # which screenshots are still missing

## Structure

    src/
      app/                routes: home, about, work/[slug], why-mdes (off)
      components/
        layout/           header, footer
        home/             hero, project card
        case-study/       case hero, content blocks
        diagrams/         flow diagrams
        motion/           reveal, scroll line
        ui/               screenshot slot
      content/work/       one .mdx file per case study
      data/               site info, profile, projects, image list
      lib/                helpers
      styles/             global CSS
    public/images/        your screenshots
    scripts/              image checker

## Common edits
| To change | Edit |
|---|---|
| Hero line, links, resume | `src/data/site.ts` |
| About and background | `src/data/profile.ts` |
| Project order, cards, accents | `src/data/projects.ts` |
| Case study text | `src/content/work/*.mdx` |
| Colours and fonts | `tailwind.config.ts` |
| Screenshots | see `IMAGES.md` |

## Add a case study
1. Add an entry in `src/data/projects.ts` (and its slug to the type).
2. Add `src/content/work/<slug>.mdx`.
3. Register it in `src/content/work/index.ts`.

## Deploy
- **Vercel or Netlify:** import the repository; build command `npm run build`, output folder `out`.
- **GitHub Pages under a sub-path:** add `basePath: "/<repo>"` to `next.config.mjs` and build with `NEXT_PUBLIC_BASE_PATH=/<repo>`.

Rebuild after adding images; they are detected at build time.
