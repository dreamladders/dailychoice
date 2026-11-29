# Daily Choice — Premium Grocery & Consumer Essentials

A React + Vite storefront for Daily Choice, initially showcasing Premium Raw Peanuts from Nizamabad, Telangana. Includes product catalogue, retail/wholesale enquiry flows, policy pages and a protected admin catalogue editor.

## Features

- Responsive, mobile-first storefront and mobile navigation
- Home, About, Products, Product detail, Business & Wholesale, Quote, Contact, FAQ and policy pages
- WhatsApp enquiry builder; customer manually sends the prepared message
- No public pricing, customer account or online payment gateway in Phase 1
- Private admin login and product catalogue management
- Cloudflare Pages Functions API; server-side authorization
- GitHub-backed JSON catalogue updates through a Cloudflare Worker runtime

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
cp .env.example .env
# Set VITE_WHATSAPP_NUMBER to your WhatsApp number with country code, digits only.
npm run dev
```

Open the local URL printed by Vite. Build with `npm run build` and preview with `npm run preview`.

## GitHub catalogue setup

The initial catalogue is in `public/catalog.json`. The storefront fetches `/api/catalog`; the Pages Function reads this file from the deployed asset bundle until GitHub credentials are configured, then reads the GitHub source of truth. The admin editor reads and updates the GitHub file through the GitHub Contents API.

1. Create a private or public GitHub repository and push this project.
2. In Cloudflare, create a Pages project connected to the repository. Build command: `npm run build`; output directory: `dist`.
3. Add these Pages environment variables for **Production** and **Preview** as appropriate:
   - `GITHUB_OWNER`: GitHub account or organization owning the repo
   - `GITHUB_REPO`: repository name
   - `GITHUB_BRANCH`: branch to update (usually `main`)
   - `CATALOG_PATH`: `public/catalog.json`
4. Add `GITHUB_TOKEN` as a Cloudflare secret. Use a fine-grained GitHub token limited to this repository with Contents: Read and write. Do not expose it as a `VITE_` variable.
5. Add `ADMIN_PASSWORD` as a strong Cloudflare secret and `SESSION_SECRET` as a separate random secret of at least 32 characters. Never commit either secret.
6. Set `VITE_WHATSAPP_NUMBER` in the Pages build environment to the official business WhatsApp number, digits only, including country code.
7. Redeploy after setting environment variables.

The admin page is `/admin`. The API issues an eight-hour signed bearer token and checks it server-side for catalogue writes. Add Cloudflare rate limiting / WAF rules to `/api/admin/login` and `/api/admin/catalog`; restrict admin access further with Cloudflare Access if practical. Rotate credentials immediately if exposed.

## Important implementation notes

- `public/catalog.json` is the initial public catalogue and the source of truth once GitHub API variables are configured. The storefront should be wired to `/api/catalog` for live updates; until that endpoint is configured, the bundled starter catalogue in `src/data/catalog.js` is used by the current UI.
- Product images currently use illustrative Unsplash URLs. Replace them with verified photographs of the actual product and packaging before launch. The current admin editor accepts HTTPS image URLs; production image uploads and strict image-host allowlisting should be implemented before allowing multiple staff to manage media.
- The WhatsApp destination is intentionally configurable. If no number is configured, WhatsApp opens with the message text and the customer chooses a recipient; this is a development fallback, not a launch configuration.
- Policy pages are starter wording, not legal advice. Confirm the legal business identity, FSSAI details, actual shipping/COD/payment process, cancellation rules and privacy practices with qualified advisers before launch.
- No FSSAI number, certification, health claim, stock quantity, price, delivery promise or COD availability is invented or displayed.
- This Phase 1 build does not implement payment collection, customer accounts, automated order capture, stock deduction or database-backed enquiry storage.

## Folder structure

```text
src/
  components/  reusable navigation, footer, layout, headings, product cards
  pages/       storefront pages and admin dashboard
  assets/      local visual assets (add verified brand assets here)
  data/        starter catalogue and FAQ data
  utils/       WhatsApp message and validation helpers
  App.jsx
  main.jsx
  index.css
public/
  catalog.json
functions/
  _lib.js
  api/catalog.js
  api/admin/login.js
  api/admin/catalog.js
worker/
  (reserved for future standalone Worker modules)
```

## Before public launch

- Replace the placeholder WhatsApp number and Unsplash product imagery. Replace `YOUR-DOMAIN.example` in `public/sitemap.xml` with the final canonical domain.
- Confirm domain, DNS, business contact details and legal entity details.
- Review all legal policies and product claims.
- Test admin authentication, unauthorized requests, rate limits, GitHub token permissions and recovery procedure.
- Add a GitHub branch protection rule and backups for `public/catalog.json`.
- Verify keyboard navigation, image alt text, SEO metadata, Lighthouse performance and mobile layouts on real devices.
