# Luis Bustamante’s engineering portfolio

Astro generates static HTML for every page. Tailwind handles layout utilities and `src/style.css` defines shared theme colors, typography and responsive rules. Fonts and SVG artwork ship with the site. Only the menu and theme controls need browser JavaScript.

## Local development

Use Node.js 24 and pnpm 11.25.0. If needed, install pnpm with `npm install -g pnpm@11.25.0`. From this directory run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Astro, normally http://localhost:4321/. Stop with Ctrl+C. Run `pnpm check` for diagnostics, `pnpm build` to generate `dist/`, then `pnpm preview` to inspect the production output.

## Editing content

- Start articles in the ignored root folder `drafts/` using `src/content/journal/template.md` as a guide. Once approved for public release, copy the finished article into `src/content/journal/` with a descriptive lowercase filename, set the date and change `draft` to false. The three newest published entries appear on Home. Dates sort entries and do not schedule publication.
- Copy a file in `src/content/projects/` for a new case study. The filename becomes the URL. Set the status, display order and featured flag. Describe the problem, objectives, architecture, tools, implementation, lessons and results as evidence becomes available. Keep plans clearly marked. Optional `links` accepts a list of objects with a label and HTTPS url.
- **Everything committed here is public.** The draft flag hides entries only on the rendered site. Keep private notes in `local-notes/` and credentials outside the project. Never put private files in `public/`, since Astro copies them into the build even if Git ignores them. Review `git diff --cached` before committing.
- Edit approved contact channels in `src/site.ts`. Each entry needs a label and url. The footer and contact page use the same list.
- Edit shared navigation and metadata in `src/layouts/Site.astro`. Individual pages live under `src/pages/`. Collection schemas are in `src/content.config.ts`.

## GitHub Pages

The default branch, `main`, contains the Astro source. The `master` branch preserves the previous static release. GitHub Pages uses GitHub Actions. Only `main` can deploy to the `github-pages` environment.

Pushes and pull requests to `main` run the type check and production build automatically. Publication is manual.

1. Review the changes, including any new files under `public/`. Run `pnpm check`, `pnpm build` and `pnpm preview` locally.
2. Push the reviewed changes to `main` and confirm that the build passed.
3. When approved, open [Publish portfolio to GitHub Pages](https://github.com/luisbusta/luisbusta.github.io/actions/workflows/pages.yml). Choose **Run workflow**, select `main`, then confirm **Run workflow**. The CLI equivalent is `gh workflow run pages.yml --ref main`.
4. Verify the deployment job and [live site](https://luisbusta.github.io/). To roll back a change, revert it on `main`, review the build and run the workflow again.

The workflow builds for the root of https://luisbusta.github.io and uploads only `dist/`. Keep the former custom domain out of the configuration.
