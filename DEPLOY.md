# Deploying ConverzMedia to Vercel

This site is built with **Next.js 15 App Router** (zero database, zero CMS, zero runtime storage) and is designed for fast, automated deployments on **Vercel**.

---

## 1. Local Verification Before Pushing

Run these commands once locally to generate a clean `package-lock.json` and confirm everything builds cleanly:

```bash
rm -rf node_modules
npm install
npm run typecheck
npm run build
```

On Windows PowerShell:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run typecheck
npm run build
```

---

## 2. Push to GitHub

1. Create a new repository on GitHub (e.g., `converzmedia-website`).
2. Commit and push the project:
   ```bash
   git init
   git add .
   git commit -m "Initial production build"
   git branch -M main
   git remote add origin https://github.com/<your-org>/converzmedia-website.git
   git push -u origin main
   ```

---

## 3. Import Into Vercel

1. Log in to [vercel.com](https://vercel.com) → **Add New…** → **Project**.
2. Select your `converzmedia-website` GitHub repository.
3. Confirm defaults:
   - **Framework Preset:** `Next.js`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build` *(automatically runs `prebuild` to sync `/content/media` → `/public/media`)*
   - **Output Directory:** `.next` (default)

---

## 4. Configure Environment Variables

In **Vercel Project Settings → Environment Variables**, add the keys from `.env.example` (apply to **Production** and **Preview**):

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) for sending inquiry & lead emails |
| `RESEND_FROM_EMAIL` | Verified sender address in Resend (e.g., `ConverzMedia <no-reply@converzmedia.com>`) |
| `CONTACT_TO_EMAIL` | Recipient email for advertiser/publisher/contact enquiries (`partners@converzmedia.com`) |
| `PRELANDER_TO_EMAIL` | Recipient email for `/go/*` pre-lander lead submissions |
| `PRELANDER_POST_URL` | *(Optional)* HTTPS webhook URL to also POST pre-lander lead JSON |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public site key |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key |
| `NEXT_PUBLIC_SITE_URL` | `https://www.converzmedia.com` (no trailing slash) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | *(Optional)* Google Search Console HTML meta tag token |
| `NEXT_PUBLIC_GTM_ID` | *(Optional)* GTM container ID (loads only after cookie acceptance) |
| `NEXT_PUBLIC_GA4_ID` | *(Optional)* GA4 measurement ID (loads only after cookie acceptance) |

Click **Deploy**.

---

## 5. Connect Custom Domain (`converzmedia.com`)

1. In **Vercel Project Settings → Domains**, add:
   - `converzmedia.com`
   - `www.converzmedia.com`
2. At your DNS registrar, configure the records Vercel displays:
   - **Apex (`@`):** `A` record pointing to Vercel's recommended IP (typically `76.76.21.21`)
   - **`www`:** `CNAME` record pointing to `cname.vercel-dns.com`
3. **SSL Certificates:** Vercel provisions and renews **HTTPS / SSL automatically** once DNS propagates (no extra setup required).
4. Set `www.converzmedia.com` (or apex) as your primary domain and let Vercel redirect the other with a `308`.

---

## 6. Google Search Console & Sitemap Submission

1. Go to [Google Search Console](https://search.google.com/search-console) and add your domain property (`converzmedia.com`).
2. Verify ownership via DNS TXT record **or** paste the HTML meta verification token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel and redeploy.
3. Open **Sitemaps** in Search Console and submit:
   ```
   https://www.converzmedia.com/sitemap.xml
   ```
4. Confirm `/go/*`, `/prelanders/*`, and `/styleguide` are **excluded** from the sitemap and disallowed in `/robots.txt`.

---

## 7. Resend Domain Verification (Deliverability)

1. In Resend, add and verify `converzmedia.com` (SPF, DKIM, and optional DMARC DNS records).
2. Submit a test enquiry on `/contact`, `/advertisers#inquiry`, `/publishers#register`, and `/go/auto-insurance` to verify:
   - Formatted HTML summary email arrives in the target inbox.
   - Auto-reply reaches the sender.
   - Honeypot / invalid submissions are rejected.
