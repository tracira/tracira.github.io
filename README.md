# tracira.github.io

Source of <https://tracira.github.io>, built with the [Academic Pages](https://github.com/academicpages/academicpages.github.io) Jekyll template (MIT License, see [LICENSE](LICENSE)).

## Where to edit

| What | File |
|---|---|
| Name, sidebar, contact links | `_config.yml` |
| Header menu | `_data/navigation.yml` |
| Home page | `_pages/about.md` |
| Resume (previewed on `/resume/`; the deploy workflow makes the phone preview image from the PDF) | `files/Guoyueyang_Cheng_Resume.pdf` |
| Projects (each needs a `category` listed under `portfolio_category` in `_config.yml`; `image`, `tech` and `links` fill in its card; pictures go in `images/projects/`) | `_portfolio/` |
| Experience (`projects` links an entry to pages in `_portfolio/`) | `_data/experience.yml` |
| Publications | `_publications/` |
| Visitor counter and map (Cloudflare Worker; after editing it run `npx wrangler deploy` in `stats-worker/`) | `stats-worker/`, `_includes/visitor-map.html`, `assets/js/visitors.js` |

To add a photo, put it in `images/` and set `author.avatar` in `_config.yml` to the file name.

Every push to `main` rebuilds and deploys the site through GitHub Actions.

## Preview locally

```bash
bundle install
```

```bash
bundle exec jekyll serve -l -H localhost
```

The pages are then at <http://localhost:4000>. The theme toggle and mobile menu also need `assets/js/main.min.js`, which the deploy workflow builds with UglifyJS.
