# Automotive Software Website

Static website (no backend) for **Automotive Software**.

## What's included
- `index.html` — home page (catalog, services, how to buy, FAQ, contact)
- `products/` — 41 product detail pages (copied content/images from source catalog)
- `assets/images/` — product images (downloaded locally)
- `assets/css/style.css` — navy blue theme
- `assets/js/main.js` — menu/search/sort/copy helpers
- `site.config.json` — editable settings (contacts, payment addresses/links, discounts)
- `build.mjs` — regenerates pages from `products.json` + `site.config.json`
- Legal pages: `terms.html`, `privacy.html`, `refund.html`

## Before publishing (important)
1. Open `site.config.json` and set your real payment details:
   - `payments.usdt.trc20` = your TRC20 USDT address
   - `payments.usdt.erc20` = your ERC20 USDT address
   - `payments.card` = your card payment link (Norpo/other gateway payment link). Leave empty to use WhatsApp manual card-payment fallback.
   - `payments.paypal` = your PayPal link (later)
2. Confirm contact links:
   - WhatsApp: `https://wa.me/message/WT6UZTLFOUE5E1`
   - Telegram: `https://t.me/AutomotivesoftwareSolutions`
3. Confirm discounts in `site.config.json` (`discounts.default` and `discounts.bySlug`). Current default:
   - 35% default
   - 25%: DST VAG IMMO TOOL, ECU BIN UNLOCKER, PEDROSOFT V6
   - 20%: 4 PROFESSIONAL AUTOMOTIVE SOFTWARES – PRICE OF 1!, HP Tuners 1080 Files Pack Promo
4. After editing config, regenerate pages:
   ```bash
   node build.mjs
   ```

## Pricing
- Prices are shown as: **USD (primary)**, then **EUR**, then **USDT**.
- Conversion uses `currency.eurToUsd` in `site.config.json` (default `1.08`).
- USDT is displayed 1:1 with USD.

## Payments (static-site setup)
- **USDT (TRC20/ERC20):** customers copy your wallet address and send the exact amount, then contact you with proof.
- **Visa/Mastercard:** use a payment link (recommended: Norpo or another gateway that can settle to USDT) in `payments.card`. If empty, the button opens WhatsApp for manual card invoicing.
- **PayPal:** add link later in `payments.paypal`.

## Norpo note
Norpo can work as a card-to-crypto gateway (customers pay by card, you receive crypto/USDT depending on setup). Before going live:
- confirm which asset/network you receive (TRC20/ERC20/USDC etc.)
- run a small test payment
- check real total fees (gateway % + provider fee + network fees)
- keep proof of delivery/support for digital goods (chargeback risk)

## Deploy (no domain)
You can deploy this folder to any static host:
- Netlify (drag & drop folder) — gives a free subdomain
- Vercel
- Cloudflare Pages
- GitHub Pages

## Edit products
Product source data is in `products.json`. Page generation is in `build.mjs`.
