# የሰው ልጅ እውነተኛው ችግር እና ሙሉ መፍትሔው (ከሁሉም አቅጣጫ / In All Directions)

A production-ready, responsive, accessible static website organized as a **four-book series**. **Book 1 is complete and live**; Books 2–4 are reserved labels in the navigation for later standalone volumes. The original comparative Amharic book remains preserved verbatim in `index.html`, including all section structure and anchor links (`#sec-intro`, `#sec-ch3`, …).

## The series

| Book | Status | Subject |
| --- | --- | --- |
| **1** | ✅ Complete — `ibn-arabi-book.html` | ሙሒዩዲን ኢብን ዓረቢ ብቻ — «የሰው ልጅ እውነተኛው ችግር እና ሙሉ መፍትሔው (ከሁሉም አቅጣጫ / In All Directions)» |
| 2 | 📋 Planned (nav label only) | ኔቪል ጎዳርድ ብቻ — እውነተኛው ችግርና መፍትሔው |
| 3 | 📋 Planned (nav label only) | ኢብን ዓረቢና ሸይኽ ዓብዱልቃድር አል-ጂላኒ — አል-ውሱል ኢለላህ |
| 4 | 📋 Planned (nav label only) | «የእውነት ተውሂድ ምንድነው?» — ኢብን ዓረቢ፣ አል-ጂላኒና ኢብን ተይሚያ |

Book 1 draws **only** on «አል-ፉቱሃት አል-መኪያ»፣ «ፉሱስ አል-ሒከም»፣ «ሒልየቱል አብዳል» and «ሪሳለቱል አንዋር». It contains no invented quotations or unverified chapter/page numbers, and never mixes in other thinkers.

Inside Book 1:
- **Chapter 1** — the real problem from five directions (`الغفلة`, `الهوى`, `ضيق الاستعداد / التقييد`, modern social/phone noise, `الحجاب`), plus 10 tagged self-checks.
- **Chapter 2** — why insight alone does not change the heart, and the step-by-step bridge (seeing `الغفلة` without self-hatred → `التوبة` as a turning of the heart → releasing fear/control → practice).
- **Chapter 3** — seven standalone remedy chapters (`الذكر`, `الصمت`, `العزلة / الخلوة`, `الجوع والسهر`, `قيام الليل والليل الإنساني`, `الاستعداد وتوسيع القلب`, `عالم الخيال والرؤيا`), each answering the same five questions: what it is, how/why it heals (heart/mind/emotion/spirit), concrete step-by-step practice for today's world, common mistakes and self-deception, and signs of real fruition.
- **Chapter 4** — a unified 24-hour programme, a 30-day humble self-review, and a beginner-friendly Amharic glossary of 34 terms.

## Files

```
index.html            Semantic HTML5, meta/OG tags, 4-book series nav, original comparative book
ibn-arabi-book.html   Book 1 — ሙሒዩዲን ኢብን ዓረቢ ብቻ (standalone, linked from main nav)
assets/styles.css     Mobile-first CSS, light/sepia/dark themes, print styles
assets/script.js      Theme, font size, drawer, progress, active nav, pager, glossary, self-check
assets/favicon.svg    Favicon (derived from the book emblem)
assets/og-image.png   Social preview image (1200×630)
vercel.json           Vercel static-site config
netlify.toml          Netlify static-site config
.nojekyll             Enables GitHub Pages to serve assets as-is
```

No build step, no dependencies, and no broken local paths.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/ and http://localhost:8000/ibn-arabi-book.html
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
- Replace `og:image` and `twitter:image` in the HTML files with absolute `https://<your-domain>/assets/og-image.png` URLs so social platforms fetch the preview reliably.
- Add `<link rel="canonical" href="https://<your-domain>/">` once you know the final domain.
- Swap `assets/favicon.svg` for your own logo if you have one.
