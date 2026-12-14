# rohan payyavula, personal site

Astro site with three sources of content:

| What | Where it comes from | How to change it |
| --- | --- | --- |
| Projects | Your public GitHub repos, newest first | Push to GitHub. Notes, screenshots, pinning and hiding: `/admin` → Projects, or `src/data/projects.json` |
| Work, tools, certifications | `src/data/work.ts` | Edit the file |
| Writing (blog) | Markdown in `src/content/blog`, media in `public/media/uploads` | `/admin` → Writing, or add a `.md` file |

Name, email and links are in `src/site.config.ts`. A photo saved as `public/media/portrait.jpg` appears in the About section.

## Run it locally

```
npm install
npm run dev      # http://localhost:4321, drafts visible
npm run build    # production build into dist/
```

## Put it online (GitHub Pages, free)

1. Create a public repo named **ThePayyavula.github.io** and push this folder to its `main` branch.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds on every push and once a day, so new repos get baked in even if you don't touch the site.

The site is served at https://www.rohanpayyavula.com (custom domain set in Settings → Pages; DNS: `www` CNAME to `thepayyavula.github.io`, apex A records to GitHub Pages). Using a different repo or host? Change `site` in `astro.config.mjs` and `repo` in `public/admin/config.yml`.

## The editor at /admin

It's [Sveltia CMS](https://github.com/sveltia/sveltia-cms). Everything you save becomes a commit, which redeploys the site.

- **Sign in:** choose "Sign in with token" and paste a GitHub fine-grained personal access token that has *Contents: read and write* on this repo only. (The "Sign in with GitHub" button needs a small OAuth helper; see Sveltia's docs if you want it.)
- **Locally, no token:** run `npm run dev`, open `http://localhost:4321/admin/` in Chrome or Edge, and pick "Work with local repository".
- **Videos:** keep each under ~50 MB. GitHub rejects files over 100 MB. Use YouTube for longer ones.

Design notes: built with the unslop skill by Damir Sokolovsky (@heydamir), CC BY 4.0.
