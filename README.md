# ACENEURONS Technologies website

Company website for ACENEURONS Technologies, built with [Next.js](https://nextjs.org) (App Router) and React.
Brand: Emerald Gold Glow palette, Montserrat font.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home (hero with animated data-flow graphic, services, solutions, talent, insights) |
| `/services` | Services Offered: Data Engineering, ETL & ELT, Data Analytics & BI, Data Talent |
| `/solutions` | Data problems we solve, industries |
| `/about` | About Us, principles, leadership placeholder |
| `/careers` | Open roles (add them in `app/careers/page.js`) |
| `/insights` | Articles and perspectives |
| `/contact` | Contact Us: enquiry form with consent checkbox (sent through Formspree), phone, email, office, hours |
| `/privacy-policy` | Privacy Policy (written for India's DPDP Act, 2023 and DPDP Rules, 2025) |
| `/terms` | Terms & Conditions |

The Privacy Policy and Terms are drafts. Fill in the bracketed company details in `lib/site.js`
(legal name, address, Grievance Officer, jurisdiction city) and have them reviewed by a lawyer before launch.

## SEO

Every page's title, description, keywords, canonical URL and sitemap priority are set in **`lib/seo.js`**.
Adding a page there also adds it to the sitemap.

- **Titles** stay under about 60 characters (`Page title | ACENEURONS`) so Google shows them in full.
- **Social sharing** (LinkedIn, WhatsApp, X): Open Graph and Twitter tags with `public/og-image.png`.
- **`/sitemap.xml`** and **`/robots.txt`** are generated automatically.
- **Structured data (JSON-LD):** Organization and WebSite on every page, breadcrumbs per page,
  Service entries on `/services`, ContactPage on `/contact`, and JobPosting on `/careers` once openings are added.
- **Google Search Console:** set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then submit `https://www.aceneurons.com/sitemap.xml`.

## Animations

Sections on every page animate in as they scroll into view (slide, zoom, blur, 3D flip and wipe styles), inner page headers have a drifting network graphic, (`components/Reveal.js`, styles in `app/globals.css`).
Animations are skipped for visitors who turn on "reduce motion", and content stays visible without JavaScript.

## Editing content

Most text (company details, phone number, menu, services, solutions, roles, insights) lives in
**`lib/site.js`**. Change it there and every page updates. Colours are CSS variables at the top of
`app/globals.css`.

Before launch, replace the placeholders in square brackets, for example `[+91 XXXXX XXXXX]`,
`[info@aceneurons.com]`, the case study, leadership and the company story.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

Requires Node.js 18.18 or newer.

## Hosting on GitHub Pages

The site is a static export (`output: 'export'` in `next.config.mjs`). Every push to `main` runs
`.github/workflows/deploy-pages.yml`, which builds the site and publishes the `out/` folder to GitHub Pages.

- Live address: `https://trinovate2026.github.io/acenuerons_website/`
- One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- Settings for the build go in **Settings → Secrets and variables → Actions → Variables**:

| Variable | Purpose |
| --- | --- |
| `FORM_ENDPOINT` | Formspree form URL for the contact form (free at formspree.io). Without it, the form opens the visitor's email app. |
| `SITE_URL` | Set to `https://www.aceneurons.com` once the custom domain is connected. |
| `GA_ID` | Google Analytics 4 ID (optional). |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console code (optional). |

### Connect the BigRock domain to GitHub Pages

1. **Settings → Pages → Custom domain**: enter `www.aceneurons.com` and save, then tick **Enforce HTTPS** once offered.
2. In BigRock **DNS Management**: add four **A records** for the bare domain pointing to
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a **CNAME** for `www`
   pointing to `trinovate2026.github.io`.
3. Add the repository variable `SITE_URL` = `https://www.aceneurons.com` and re-run the workflow.
   The base path switches to the root automatically once the custom domain is set.

## Alternative: deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub and **Add New → Project**, then import this repository.
2. Keep the detected Next.js settings, add the `NEXT_PUBLIC_*` variables from `.env.example`, and click **Deploy**.
3. Every push to `main` redeploys the site automatically.

## Connect the BigRock domain

1. In Vercel: **Project → Settings → Domains**, add `aceneurons.com` and `www.aceneurons.com`.
2. Vercel shows the DNS records to add. In BigRock: **Manage Orders → List/Search Orders → domain → DNS Management → Manage DNS**, add the **A record** for the bare domain and the **CNAME** for `www` exactly as Vercel shows them, and remove any old A record for the bare domain.
3. Wait for DNS to update (usually under an hour, up to a day). Vercel issues the HTTPS certificate automatically.
