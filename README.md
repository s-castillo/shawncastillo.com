# shawncastillo.com

Professional website and portfolio of Shawn Castillo, Product & UX Designer.
Plain HTML, CSS and JavaScript: no build step, no framework. The current design is v4, live since December 2026.

## What's where

| Path | What it is |
| :-- | :-- |
| `index.html`, `components/`, `patterns/`, `lab/`, `photography/`, `foundations/`, `changelog/`, `say-hi/` | The live pages. `components/` is the Work page and the ISN case studies; `patterns/` holds the client case studies. |
| `assets/css/v4.css` | The one stylesheet for the current design. |
| `assets/images/` | Every image, shared by all versions of the site. **Never move or rename a file here**: archived versions still point at it. |
| `assets/js/nav.js` | The phone and tablet menu (820px and below). The header links are in each page once; `v4.css` shows them inline or as the menu panel. |
| `assets/js/gate.js` | The access-code gate on the case-study design artifacts. |
| `eras/` | Frozen copies of past designs (`eras/v3/`) and the "Every version" hub. |
| `tools/archive-era.mjs` | Freezes a design into `eras/` and rebuilds the hub. Usage is at the top of the file. |
| `404.html` | The not-found page. Deployed as `404.shtml`, so every path in it is root-absolute. |
| `favicon.ico`, `apple-touch-icon.png` | Tab icon and phone home-screen icon. |
| `robots.txt`, `sitemap.xml` | For search engines. Add new pages to the sitemap. |
| `_concepts/` | Local design concepts. Ignored by git, never deployed. |

## Preview locally

From the repo root:

```bash
npx serve -l 4001 .
```

Then open http://localhost:4001. Ports 3000–3002 are often taken by other dev servers on this machine.

## Deploy

Hosting is GoDaddy cPanel, deployed with cPanel's Git™ Version Control from the `main` branch.

1. Commit and push to `main`. **Pushing alone changes nothing on the live site.**
2. cPanel → **Git™ Version Control** → shawncastillo.com → **Manage** → **Pull or Deploy** → **Update from Remote**, then **Deploy HEAD Commit**.
3. Check the live site in a private window, since your normal browser may show a cached copy.

### What a deploy does (`.cpanel.yml`)

- It copies only this site's own files into `public_html/`: the files in `SITE_FILES` and the folders in `SITE_DIRS`, plus `404.html` as `404.shtml`. Then it sets permissions (644 files, 755 folders).
- **It never deletes.** A page or file you remove from the repo stays on the server until you delete it in cPanel File Manager.
- **New top-level folder or file?** Add it to `SITE_DIRS` or `SITE_FILES`, or it won't deploy.
- **Changed `v4.css` or `nav.js`?** Bump its `?v=` number in every page's `<head>`, and in `tools/archive-era.mjs` (`HUB_CSS` and `writeHub`), so returning visitors get the new file.

### Shared hosting: other sites live inside `public_html/`

This cPanel account also hosts 314marshall.com, roguehouse-collective.com and pinkmoon.hair, each in its own `public_html/<domain>/` folder. This site owns the `public_html/` root, so:

- Never deploy another site to the `public_html/` root, and never delete those folders.
- Any rule in `public_html/.htaccess` also applies to those sites, so every rule for this site has to check the host first.

### Server-only config: `public_html/.htaccess`

This file isn't in the repo and a deploy never touches it. It was empty before v4. This is its full content as of December 2026; keep this copy in sync if you change it.

```apache
# shawncastillo.com: v3's Source page now lives in the frozen copy,
# and the old Patterns index goes to the Work page's client work
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(www\.)?shawncastillo\.com$ [NC]
RewriteRule ^source(/.*)?$ /eras/v3/source$1 [L,R=301]
RewriteCond %{HTTP_HOST} ^(www\.)?shawncastillo\.com$ [NC]
RewriteRule ^patterns/?$ /components/#client-work [NE,L,R=301]

# shawncastillo.com: send http to https
RewriteCond %{HTTP_HOST} ^(www\.)?shawncastillo\.com$ [NC]
RewriteCond %{HTTPS} off
RewriteCond %{REQUEST_URI} !^/\.well-known/
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### Certificate

GoDaddy DV certificate covering `shawncastillo.com` and `www.shawncastillo.com`, valid until June 14, 2027. It isn't a free auto-renewing certificate, so check it renews before then.

## Forms

- **Say hi** (`say-hi/`) posts to Formspree. Test it only with invalid input or with the send stubbed out; a real submission emails Shawn.
- **Gate** (`assets/js/gate.js`): a valid email in "Request access" also sends to Formspree. Entering an access code unlocks in the browser and sends nothing.

## Archiving a design (before the next redesign)

1. Freeze the current design while it's still at the root: `node tools/archive-era.mjs v4 --name "…" --from 2027-01 --summary "…"`. The version defaults to the newest entry on the changelog page.
2. Check it: `node tools/archive-era.mjs --check v4`.
3. Update `current` in `eras/eras.json` for the new design and the header/footer in `writeHub`, then run `node tools/archive-era.mjs --hub`.
4. Nothing to add to `.cpanel.yml`: `eras` is already in `SITE_DIRS`.

## Rolling back

Tags mark known-good points: `v3-final` (the last v3 site) and `v4-concept` (v4 before the move to the root).
To roll back without rewriting history, undo everything since the tag in one new commit, push, then deploy again:

```bash
git checkout main
git revert --no-commit v3-final..main
git commit -m "Roll back to v3"
git push origin main
```

Then **Update from Remote** → **Deploy HEAD Commit**. Because deploys never delete, files added after that tag stay on the server until you remove them by hand.
