# P.M. Professional Manpower website

Static site in English, Thai and Khmer. No packages to install.

| Path | What it holds |
|---|---|
| `site.json` | Phones, address, and the licence for each country |
| `content/*.json` | All page text, one file per language |
| `assets/` | Styles and the home page illustration |
| `build.mjs` | Page layouts. Run `node build.mjs` to write `public/` |

## Pages
Home, About, Employers, Workers, Passport service, Contact, and one page per open country.

## Opening Thailand or Japan
In `site.json`, enter the new licence number and `validUntil` (YYYY-MM-DD), then set `publish` to `true`.
The build skips any country with no licence number or an expired date. Dates are only checked when the site is built.

## Hosting (Cloudflare Pages)
Build command `node build.mjs`, output folder `public`.

Do not store passwords or worker data in this repository.
