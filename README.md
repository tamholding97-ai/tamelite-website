# TAM Elite — Website

Static one-page marketing site for TAM Elite, a premium lifestyle membership brand (English/Arabic, RTL-aware).

## Project structure

```
tam-elite-website/
├── index.html              Main page (all sections)
├── 404.html                 Branded "not found" page
├── favicon.svg               Scalable favicon
├── site.webmanifest          PWA metadata (icons, theme color)
├── robots.txt
├── sitemap.xml
├── .htaccess                 Apache config for Hostinger (https/www redirect, caching, gzip, security headers)
├── assets/
│   ├── css/style.css         All site styles
│   ├── js/main.js            Language toggle (EN/AR), scroll-driven 3D card, animations
│   └── img/                  All images (webp), OG share image, icons
└── README.md
```

This started as a single self-contained 2.6MB HTML file with every image inlined as base64. It's now split into proper files: images are real `.webp` assets, CSS/JS are external, and the page carries standard SEO/social metadata and a favicon. Total page weight is roughly 20x smaller and every asset can be cached individually by the browser and CDN.

## Before you deploy — things to double-check

1. **Domain**: the site's `<link rel="canonical">`, Open Graph tags, `robots.txt`/`sitemap.xml`, and the visible "www.tamelite.com" address chip in the Join section all point to `https://www.tamelite.com/`. If you register a different domain later, update it in:
   - `index.html` (`canonical`, `og:*`, `twitter:*` meta tags, and the `.addr` chip near the "Join TAM Elite" section)
   - `robots.txt` (Sitemap line)
   - `sitemap.xml` (`<loc>`)
2. **www vs. non-www**: `.htaccess` currently redirects everything to `https://www.yourdomain`. If you'd rather use the bare domain, edit the comment block at the top of `.htaccess`.
3. **Card artwork**: the two membership card designs (Premium/VIP) show a placeholder sample member — replace `assets/img/card-*.webp` if you want a blank/generic template instead of a named sample.
4. **Content**: copy is in English and Arabic (toggle button, top right). Both are stored in `index.html` (English, the default markup) and `assets/js/main.js` (the `AR` object holds Arabic translations).

## Current hosting status (live)

**The site is already deployed and live** at `https://www.tamelite.com/` (bare `tamelite.com` redirects to it via `.htaccess`). Nothing needs to be re-deployed unless you change files in this folder.

- **Registrar/host**: Hostinger, single account, Premium Web Hosting plan (order id `1010064049`).
- **Account owner**: `abonijim2002@gmail.com`. Other Hostinger logins (e.g. the one used to build this site) may only have **collaborator access** — hPanel shows a purple banner for that ("Collaborator access. Changes apply to their account, not yours.") — this is normal, not an error.
- **hosting username**: `u738634053`
- **Website root**: `/home/u738634053/domains/tamelite.com/public_html`
- **SSL**: Hostinger-managed lifetime certificate (`hssl`), already active with HTTPS redirect on. Nothing to do here unless it shows `expired`/`failed` in hPanel → SSL.

## How to redeploy after making changes (for Claude, next time)

The Hostinger **MCP connector** is the primary tool — it's added to this project already (local scope, HTTP transport, `https://mcp.hostinger.com`). Two things to know before using it:

1. **It only loads if the session starts in this directory.** Local-scope MCP servers are loaded at session start, keyed to the working directory. If a session `cd`s here mid-conversation (instead of starting here), the `hostinger` tools won't appear — check with a search for `hostinger` tools; if none show up, ask the user to start a fresh session with `/Users/mac/tam-elite-website` as the initial folder.
2. **`hosting_generateUploadURLV1` (the MCP tool meant for uploading a file/archive) currently 404s** against this account/website — confirmed broken on Hostinger's side as of 2026-09-21, not a permissions issue. Don't waste time retrying it more than once or twice per session; fall back to FTP instead (below). Worth trying again in future sessions in case Hostinger fixed it — if it works, it's simpler (upload a zip, then `hosting_deployStaticSiteArchiveV1` to extract it server-side).

**Working fallback: FTP**, used successfully to deploy this site:
1. In hPanel → this website → **Files → FTP Accounts**, create a *new, scoped* FTP account (don't touch/reset the main account credentials) — set directory to `/public_html`, pick a throwaway username (e.g. `deployagent`) and a generated password.
2. Note the real login username hPanel assigns: it's `{hosting_username}.{the username you typed}`, e.g. `u738634053.deployagent` — NOT just what you typed. Host is `ftp.tamelite.com`, port 21.
3. Upload with plain `curl`, one file per call (no need for an FTP client):
   ```bash
   curl -s -S --disable-eprt --user "u738634053.deployagent:PASSWORD" -T "index.html" "ftp://ftp.tamelite.com/index.html"
   ```
   Create subdirectories first if needed with `-Q "MKD assets"` etc. (curl won't auto-create nested dirs from `-T`).
4. After uploading, call the MCP tool `hosting_clearWebsiteCacheV1` (username `u738634053`, domain `tamelite.com`) so changes show immediately.
5. **Delete the temporary FTP account** afterward (hPanel → FTP Accounts → Delete) — don't leave deploy credentials lying around.
6. Verify with the MCP tool `hosting_listWebsiteFilesAndDirectoriesV1`, then load `https://www.tamelite.com/` in a browser and check the console/network tab for errors.

**Read-only checks that always work via the MCP connector** (no known issues): `domains_getDomainListV1`, `hosting_listWebsitesV1`, `hosting_listWebsiteFilesAndDirectoriesV1`, `hosting_getSSLStatusV1`, `hosting_listOrdersV1`.

### Alternative deploy paths (if FTP or MCP both fail)
- **hPanel File Manager UI directly**: hPanel → this website → Files → File Manager → "Access files of tamelite.com". Note: this opens a *separate* file-browser web app (`*.hstgr.io`) with its own login session, independent of the hPanel SSO session — it can show "logged out due to inactivity" even right after clicking through from hPanel. If automating via browser, don't enter credentials there; ask the user to log in manually if SSO doesn't carry over.
- **Browser automation** (Claude in Chrome extension): works for navigating hPanel and creating FTP accounts, but cannot enter passwords into third-party logins per policy — use it to prep the FTP account, then upload via `curl` from a terminal, not through the browser.

## After going live — quick checklist
- [x] SSL active (padlock in browser, no mixed-content warnings) — confirmed
- [x] `https://tamelite.com/` and `https://www.tamelite.com/` both resolve to the same site — confirmed
- [ ] Submit `sitemap.xml` in Google Search Console — manual, on the user's end
- [ ] Test the EN/AR language toggle and the scroll-driven membership card animation on both desktop and mobile against the **live** URL (only tested on localhost before launch)
- [ ] Run the live URL through [PageSpeed Insights](https://pagespeed.web.dev) — images are already compressed WebP with far-future cache headers via `.htaccess`, so this should score well out of the box

## Local preview

No build step is required — it's plain HTML/CSS/JS. To preview locally:

```bash
cd tam-elite-website
python3 -m http.server 8000
# open http://localhost:8000
```
