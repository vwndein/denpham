# denpham.com

Personal portfolio and blog of Van Den Pham (Luke). Next.js 16 (App Router), Tailwind CSS 4, JavaScript.

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3000.

## Where to edit things

| What | File |
| --- | --- |
| Name, links, email, photo | `data/site.js` → `profile` |
| Experience | `data/site.js` → `experience` |
| Skills (Devicon class names) | `data/site.js` → `skills` |
| Projects (color, image, links) | `data/site.js` → `projects` |
| States, countries, Japan | `data/site.js` → `travel` |
| Blog posts | `data/posts.js` |
| Intro paragraphs | `app/page.js` |
| Colors (dark and light) | `app/globals.css` (top of file) |

Images live in `public/`: `images/`, `logos/`, `projects/`, `covers/`.

## Resume

Put your PDF at `public/resume.pdf`. The resume icon in the header links to it.

## GitHub activity

The contribution graph loads your real data from `github-contributions-api.jogruber.de` for the user in `profile.githubUser`, and refreshes every 12 hours.

## Deploy

Push to GitHub, import the repo on Vercel, then add `denpham.com` under Project → Settings → Domains.
