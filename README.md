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
| `/contact` | Contact Us: enquiry form with consent checkbox (sends email through `/api/contact`), phone, email, office, hours |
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

Home page sections animate in as they scroll into view (`components/Reveal.js`, styles in `app/globals.css`).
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

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live address, e.g. `https://www.aceneurons.com` (used for SEO and the sitemap) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID (optional) |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form email delivery via [Resend](https://resend.com). Without them, enquiries are only written to the server log. |

## Deploy on Vercel (recommended)

1. Sign in at [vercel.com](https://vercel.com) with GitHub and **Add New → Project**, then import this repository.
2. Keep the detected Next.js settings, add the environment variables above, and click **Deploy**.
3. Every push to `main` redeploys the site automatically.

## Connect the BigRock domain

1. In Vercel: **Project → Settings → Domains**, add `aceneurons.com` and `www.aceneurons.com`.
2. Vercel shows the DNS records to add. In BigRock: **Manage Orders → List/Search Orders → domain → DNS Management → Manage DNS**, add the **A record** for the bare domain and the **CNAME** for `www` exactly as Vercel shows them, and remove any old A record for the bare domain.
3. Wait for DNS to update (usually under an hour, up to a day). Vercel issues the HTTPS certificate automatically.
