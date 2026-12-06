# lev.zip

Personal site. SvelteKit 1 (pre-release `next.589`) + mdsvex, hosted on Netlify. DNS is at name.com.

## Run locally

The lockfile is Yarn Berry. `packageManager` pins Yarn 4.9.2, and Netlify builds on Node 24 (`netlify.toml`).

```bash
corepack yarn install            # first time
./node_modules/.bin/vite dev     # http://localhost:5173
./node_modules/.bin/vite build && ./node_modules/.bin/vite preview   # production check
```

Don't run Yarn 1 (`npx yarn`). It ignores this lockfile, pulls the latest `@sveltejs/kit@next`, and the build breaks.

## Where things live

| Page | File |
| --- | --- |
| Home | `src/routes/+page.svelte` |
| Research | `src/routes/research/+page.svelte` |
| About | `src/routes/about/+page.svelte` |
| Nav | `src/routes/Header.svelte` |
| Footer links | `src/routes/+layout.svelte` |

## Blog (hidden)

Posts are in `src/lib/posts/*.md`, with frontmatter `slug`, `title`, `date`, `excerpt`, and they render at `/musings/<slug>`.
`src/hooks.server.ts` returns 404 for every `/musings` URL. To bring the blog back, delete that file and re-add the "Blog" link to `/musings` in `Header.svelte`.

## Deploy

Pushing to `master` deploys: Netlify runs `yarn build` and publishes `build/` (see `netlify.toml`). The SvelteKit adapter writes `.netlify/` for the SSR function. That folder is build output and is git-ignored.
