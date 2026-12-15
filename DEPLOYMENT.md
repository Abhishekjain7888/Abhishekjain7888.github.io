# Publish and update your portfolio

- Website: https://byabhishek.me/
- Repository: https://github.com/Abhishekjain7888/Abhishekjain7888.github.io
- Hosting: GitHub Pages
- Domain registrar: Namecheap / NC.me
- Deployment workflow: `.github/workflows/deploy.yml`

## Edit, preview and publish

Open this `photfolio` folder in VS Code. Edit your personal content in `src/data/profile.js`, interface components in `src/components/`, and images in `public/assets/`.

```sh
npm ci
npm run dev
```

When the changes look right, stop the local server with Ctrl+C, then run:

```sh
npm test
npm run build
git status
git add src public index.html
git commit -m "Update my portfolio"
git push origin main
```

Stage any other files you intentionally changed, such as documentation or configuration, before committing. Review the staged changes with `git diff --cached`.

Each push to `main` starts **Publish portfolio** in the repository's **Actions** tab. The workflow installs the locked dependencies, runs the tests, builds `dist/`, and publishes that folder only if the checks succeed. A failed check leaves the existing website in place. You can also select **Run workflow** in Actions to rebuild the latest commit.

`npm run build` alone does not publish. Do not edit `dist/`; it is generated from the source. Dependencies, local environment files, and `archive/` are ignored by Git. The earlier designs remain available locally.

## Domain settings

GitHub repository **Settings → Pages** should use **GitHub Actions**, with `byabhishek.me` as the custom domain and **Enforce HTTPS** enabled once GitHub finishes issuing its certificate.

The root `CNAME` and `public/CNAME` record the domain in this project. For Actions deployments, the authoritative setting is the custom domain in GitHub Pages settings.

For manual DNS configuration at Namecheap, GitHub documents these records:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | abhishekjain7888.github.io |

Do not replace unrelated mail records. Avoid wildcard DNS records. Check the current [GitHub custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) before changing DNS.

## Contact form

The Contact app sends messages through [FormSubmit](https://formsubmit.co/) to `abhishekjain09164@gmail.com`. Change the `email` field in `src/data/profile.js` to change both the receiving address and direct email link. Delivery logic is in `src/lib/contact.js`; the subject is **Portfolio message — byabhishek.me**, and Reply-To is the visitor's email.

When setting up a new recipient or website, send one clearly labelled test from the live Contact app, check Inbox and Spam, and activate the form if FormSubmit asks. Then confirm receipt before relying on delivery. FormSubmit acceptance does not guarantee inbox placement. Gmail filters for AJ Studio enquiries may not match the portfolio's separate subject.

Preview message stays local. Send shares the visitor's name, email, optional phone and message with FormSubmit for email delivery. Failed or unconfirmed requests keep the form contents, and no automatic retry sends duplicates. `npm test` checks delivery logic using mocked responses and sends no real email. No Gmail credentials belong in the public React source or repository.

## Google Search

Search metadata and the canonical homepage URL live in `index.html`. `public/robots.txt` allows crawling and points to `public/sitemap.xml`, which lists the canonical homepage. The phone and icon preview pages retain their `noindex` metadata.

Use the URL-prefix property `https://byabhishek.me/` in [Google Search Console](https://search.google.com/search-console?resource_id=https%3A%2F%2Fbyabhishek.me%2F&authuser=abhishekjain09164%40gmail.com). The verification meta tag in `index.html` belongs to `abhishekjain09164@gmail.com`; retain it to preserve ownership verification. This public marker is not a password. Submit `https://byabhishek.me/sitemap.xml`, then inspect `https://byabhishek.me/` to view indexing status or request indexing after significant changes. The Search Console interface is the source of truth for verification, sitemap and indexing status.

Publishing a site or requesting indexing does not make it appear immediately in Google. Crawling can take days to weeks and indexing is not guaranteed. See [Google's indexing guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). Check URL Inspection for progress rather than repeatedly submitting the same URL.

## Rebuild on another computer

```sh
git clone https://github.com/Abhishekjain7888/Abhishekjain7888.github.io.git photfolio
cd photfolio
npm ci
npm run dev
```

Use Node.js 26 to match the deployment workflow. The local project also supports Node.js 22.12 or newer. Assets and their existing credits remain in `public/assets/`.
