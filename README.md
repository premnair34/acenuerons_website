# ACENEURONS Technologies website

Company website for ACENEURONS Technologies, built with [Next.js](https://nextjs.org) (App Router) and React.
Brand: Emerald Gold Glow palette, Montserrat font.

## Pages

Content follows the client's Website Content Brief. Text in [square brackets] is still to be confirmed.

| Route | Page |
| --- | --- |
| `/` | Home: hero, who we are, four practices, solutions, industries, engineering talent, how we work, ecosystem, insights |
| `/capabilities` | Capabilities overview |
| `/capabilities/data-analytics-ai` | Data Analytics & AI |
| `/capabilities/cloud-engineering-modernization` | Cloud Engineering & Modernization |
| `/capabilities/cybersecurity` | Cybersecurity |
| `/capabilities/engineering-talent` | Engineering Talent |
| `/solutions` | Five problem-led solutions (situation, approach, practices, deliverables) |
| `/industries` | BFSI, Retail, Telecom, Healthcare, Airlines with focus areas |
| `/insights` | Technology perspectives |
| `/about` | Story, principles, where we operate (no leadership section, no founding year) |
| `/careers` | Open roles and the talent-network form |
| `/contact` | Talk to Our Experts form and contact details |
| `/privacy-policy`, `/terms` | Legal drafts (DPDP Act, 2023) for lawyer review |

The home page case study is hidden until one is approved: set `caseStudy` in `lib/site.js` to show it.

## Editing content

Text, menu, practices, solutions, industries and contact details live in **`lib/site.js`**.
Colours are CSS variables at the top of `app/globals.css` (brief palette: deep green #0B7B57,
navy #142738, light grey #F6F8F7, bright green #1DBE86).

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

## Hosting on Netlify (forms email through Microsoft 365)

The site runs as a full Next.js app on Netlify so the forms can use our own API routes:

- `POST /api/contact/`: "Consult an Expert" enquiries, emailed to `CONTACT_TO` (info@aceneurons.com).
- `POST /api/careers/`: careers profiles with an optional CV (PDF/Word, max 3 MB), emailed to `CAREERS_TO` (careers@aceneurons.com).

Mail is sent with the Microsoft Graph API (`lib/mailer.js`), not SMTP, because Microsoft is turning off
SMTP basic authentication. One-time setup in Microsoft 365 / Entra admin:

1. Entra ID > App registrations > New registration (single tenant). Note the Tenant ID and Client ID.
2. Certificates & secrets > New client secret. Note the value.
3. API permissions > Microsoft Graph > Application permissions > `Mail.Send` > Grant admin consent.
4. Limit the app to the sending mailbox (Exchange RBAC for Applications or an application access policy).
5. In Netlify > Site configuration > Environment variables set `MS_TENANT_ID`, `MS_CLIENT_ID`,
   `MS_CLIENT_SECRET`, `MAIL_FROM`, `CONTACT_TO`, `CAREERS_TO` and `NEXT_PUBLIC_SITE_URL`.

`netlify.toml` sets `NEXT_PUBLIC_FORMS_API=1`. The GitHub Pages workflow still builds a static copy
(`STATIC_EXPORT=1`, API routes removed), where the forms fall back to Web3Forms/FormSubmit.
