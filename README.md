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

The [Astro source](https://github.com/luisbusta/luisbusta.github.io/tree/main) is on `main`. Clone it with `git clone --branch main https://github.com/luisbusta/luisbusta.github.io.git`. GitHub Pages serves [the live site](https://luisbusta.github.io/) from `master`. Changes to that branch can publish immediately. Keep drafts and private notes out of the deployment.

For each approved release, run `pnpm check`, set `$env:SITE_URL = 'https://luisbusta.github.io'` in PowerShell, and run `pnpm build`. Preview the output. In a separate checkout of the latest master, replace the published files with the contents of `dist/` including `.nojekyll` and the font licenses. Review the diff, commit and push without forcing. Verify the live URL and assets. Do not restore the former CNAME.

The manual Actions workflow is reserved for a future switch to source-based deployments. It requires the Astro source and workflow on the default branch and GitHub Actions selected under Settings → Pages.

The workflow obtains the origin and base path from Pages. To test a project subdirectory locally in PowerShell, run the following in a separate terminal.

```powershell
$env:SITE_URL = 'https://example.org'
$env:BASE_PATH = '/sample/'
pnpm build
pnpm preview
```

Open the preview URL with `/sample/` appended. Close that terminal to discard the temporary environment settings.
