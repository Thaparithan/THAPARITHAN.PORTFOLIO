# Production Deployment Guide — Vercel & Custom Domain (`thaparithan.com`)

This guide walks through deploying Thangavel Thaparithan's interactive 3D portfolio to **Vercel**, configuring email delivery & GitHub sync, and attaching the preferred custom domain **`thaparithan.com`** (subject to domain availability and registration).

---

## 1. Pre-Deployment Verification

Run locally before pushing to GitHub:

```bash
npm run typecheck
npm run lint
npm run build
```

Verify that `.env.local` is **never** committed (already excluded in `.gitignore`).

---

## 2. Deploy to Vercel

1. Push this repository to GitHub (e.g., `github.com/Thaparithan/portfolio`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository. Vercel auto-detects **Next.js**.
4. Configure **Environment Variables** in Vercel Project Settings → Environment Variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Set to `https://thaparithan.com` (canonical URLs, sitemap, OG) |
| `GITHUB_USERNAME` | Optional | Defaults to `Thaparithan` |
| `GITHUB_TOKEN` | Recommended | Fine-grained read-only GitHub PAT (raises rate limit to 5,000 req/hr) |
| `RESEND_API_KEY` | Recommended | Enables instant transactional email delivery via [Resend](https://resend.com) |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender, e.g. `Portfolio <hello@thaparithan.com>` |
| `CONTACT_TO_EMAIL` | Optional | Defaults to `thaparithan29@gmail.com` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional | Alternative SMTP delivery if not using Resend |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional | Cookie-free analytics via Plausible |

5. Click **Deploy**.

---

## 3. Custom Domain Configuration (`thaparithan.com`)

> Note: `thaparithan.com` is subject to domain availability and registration with a domain registrar (e.g., Namecheap, Cloudflare Registrar, Porkbun, or Google/Squarespace Domains).

### Step A: Add Both Apex & WWW in Vercel
1. Open **Vercel Project → Settings → Domains**.
2. Add `thaparithan.com` (primary canonical domain).
3. Add `www.thaparithan.com` and configure Vercel to **Redirect `www.thaparithan.com` → `thaparithan.com` (308 Permanent Redirect)**.
   - Note: `vercel.json` also includes a permanent redirect rule from `www.thaparithan.com` to `https://thaparithan.com`.

### Step B: Configure DNS Records at Your Registrar
In your domain registrar's DNS dashboard, add the records Vercel displays (typically):

| Type | Name / Host | Value | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `76.76.21.21` | Auto / 3600 |
| `CNAME` | `www` | `cname.vercel-dns.com` | Auto / 3600 |

*(If using Cloudflare DNS, keep Proxy status set to **DNS Only (grey cloud)** initially until Vercel finishes issuing the SSL certificate.)*

### Step C: HTTPS / SSL Verification
- Once DNS propagates (usually 5–30 minutes), Vercel automatically provisions and renews free **Let's Encrypt TLS/SSL certificates** for both `thaparithan.com` and `www.thaparithan.com`.
- `vercel.json` enforces `Strict-Transport-Security` (HSTS) along with `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`.

---

## 4. Email Delivery Verification (Resend Recommended)

1. Create a free account at [Resend](https://resend.com).
2. Add and verify `thaparithan.com` in Resend Domains (adds SPF/DKIM DNS records for reliable inbox delivery).
3. Generate an API key and set `RESEND_API_KEY` + `CONTACT_FROM_EMAIL=Portfolio <notifications@thaparithan.com>` in Vercel.
4. Test all three forms on production:
   - Contact form (`/#contact`)
   - Teaching booking inquiry (`/booking/teaching`)
   - Freelance service request (`/booking/freelance`)

---

## 5. SEO & Post-Launch Checklist

- Verify `https://thaparithan.com/sitemap.xml` returns all pages, projects, and blog articles.
- Verify `https://thaparithan.com/robots.txt` points to `https://thaparithan.com/sitemap.xml`.
- Verify social preview card at `https://thaparithan.com/opengraph-image` using OpenGraph / LinkedIn / X validators.
- Submit `https://thaparithan.com/sitemap.xml` in Google Search Console.
- Verify `https://www.thaparithan.com` redirects cleanly with `308`/`301` to `https://thaparithan.com`.
