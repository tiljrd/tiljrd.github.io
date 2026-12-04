# tiljordan.com

Personal research site. Hand-written HTML and CSS, one small script, no build step.

```
index.html          the whole site
404.html            "Wrong door" page (GitHub Pages serves it for missing paths)
assets/site.css     styles: light only, one typeface (IBM Plex Serif, self-hosted)
assets/door.js      the door-in-the-face door, plus the email-link assembly
assets/fonts/       IBM Plex Serif woff2 files and their licence (SIL OFL)
assets/img/         og.png (link preview), apple-touch-icon.png
favicon.svg         TJ monogram, drawn from the Plex Serif glyphs
llms.txt            plain-text summary for language models and agents
.nojekyll           tells GitHub Pages to serve the files as they are
```

## Preview locally

```
cd ~/tiljrd.github.io && python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from Finder also works, but some browsers then refuse to load the fonts.

## Common edits

- **New paper:** copy an `<li>` inside `<ol class="papers">` in `index.html`. Keep the one-sentence finding (`.gist`): it is what people read.
- **First LessWrong post:** uncomment the `Writing` section in `index.html` and add one `<li>` per post, newest first. Link out to LessWrong rather than copying the post here.
- **ICLR decision (late January 2027):** update the metacognition entry's `.meta` line.
- **Different email:** change `data-email="user|domain"` in both places in `index.html`. The address is assembled by `door.js`, so it is not in the HTML for scrapers.
- **The footer** says when the page was last re-checked. Change the month whenever you update the page.
- Keep `llms.txt` in step with the page.

## How it is published

This folder is the public repository `tiljrd/tiljrd.github.io`. GitHub Pages serves it for free from the `main` branch, and every push to `main` is live within a minute or two.

## Domain: tiljordan.com

Registered at GoDaddy. The records, under GoDaddy → Domains → tiljordan.com → DNS:

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | tiljrd.github.io |
| TXT   | _github-pages-challenge-tiljrd | the code shown at github.com/settings/pages (domain verification) |

Optional, for IPv6: four AAAA records for `@` with 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153 and 2606:50c0:8003::153.

There must be no other A record for `@` (GoDaddy starts with one that says "Parked") and no domain forwarding.

The custom domain itself is stored in the `CNAME` file. GitHub issues the HTTPS certificate once the records resolve; then tick **Enforce HTTPS** under the repository's Settings → Pages. `www.tiljordan.com` redirects to `tiljordan.com`.

Check the records with `dig tiljordan.com +noall +answer`. Current addresses are in GitHub's docs: "Managing a custom domain for your GitHub Pages site".
