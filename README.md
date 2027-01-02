# ከዝምታ እስከ መገለጥ — ኢብን ዓረቢ እና ኔቪል ጎዳርድ

A production-ready, responsive, accessible static website for the Amharic comparative-spirituality book, plus a standalone second book devoted exclusively to Ibn Arabi. All original content, section structure, and anchor links (including `#sec-intro` and `#sec-ch3`) are preserved verbatim.

## Files

```
index.html            Semantic HTML5, meta/OG tags, full original book content
ibn-arabi-book.html   Book 1 — ሙሒዩዲን ኢብን ዓረቢ ብቻ (standalone page, linked from main nav)
assets/styles.css     Mobile-first CSS, light/sepia/dark themes, print styles
assets/script.js      Theme, font size, drawer, progress, active nav, pager, glossary, self-check
assets/favicon.svg    Favicon placeholder (derived from the book emblem)
assets/og-image.png   Social preview image (1200×630)
vercel.json           Vercel static-site config
netlify.toml          Netlify static-site config
.nojekyll             Enables GitHub Pages to serve assets as-is
```

No build step, no dependencies, and no broken local paths.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/#sec-intro
```

## Deploy live

### Vercel (recommended)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) → **Import Project** → select the repo.
3. Framework preset: **Other** (build command empty, output directory `.`).
4. Click **Deploy**. Your site is live at `https://<project>.vercel.app`.

*Or drag-and-drop the folder into the Vercel dashboard (no Git required).*

### Netlify
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag in this folder (or connect the repo).
2. If using Git: Build command = *(empty)*, Publish directory = `.`.
3. Click **Deploy site**.

### GitHub Pages
1. Push these files to the `main` branch of your GitHub repo (`.nojekyll` is included).
2. Open **Settings → Pages → Build and deployment**.
3. Set **Source: Deploy from a branch**, Branch: `main`, Folder: `/ (root)`, then **Save**.
4. Your site is live at `https://<username>.github.io/<repo>/#sec-intro`.

## Optional polish after deploying
- Replace `og:image` and `twitter:image` in `index.html` with absolute `https://<your-domain>/assets/og-image.png` URLs so social platforms fetch the preview reliably.
- Add `<link rel="canonical" href="https://<your-domain>/">` once you know the final domain.
- Swap `assets/favicon.svg` for your own logo if you have one.
