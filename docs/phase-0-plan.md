# Phase 0 Plan - Foundation / Local Setup

**Status:** In progress (local only).  
**Approved by user:** "GO Phase 0" (LocalWP, GitHub repo created, old local React demo to be removed after logo preserved).

## Goals
- Prepare a safe local WordPress/WooCommerce project foundation.
- Preserve brand asset (canbas-1024.png).
- Remove old local React demo (not the target stack).
- Create theme/plugin skeleton and docs.
- Define secure admin bootstrap (no default password, env-based ADMIN_EMAIL, one-time set-password link, 2FA required for all admins).
- Document LocalWP + staging/host handling.
- Commit per feature and stop for approval.

## Non-goals (Phase 0)
- No live server changes.
- No WordPress/WooCommerce installation on host.
- No paid plugin purchase/install.
- No fake business/product/training data.
- No guessing of business settings.

## Decisions locked
- Stack: WordPress + WooCommerce + custom theme + custom plugins (PHP/MySQL).
- Local: LocalWP.
- Multilingual: Polylang (+ Polylang for WooCommerce later, with approval).
- Country: Turkey (details TBD).
- GitHub: https://github.com/abulsamadali94-byte/canbasauto
- Admin install email: ADMIN_EMAIL=abulsamadali94@gmail.com (env/config; owner-controlled).
- Purchases/info contact: WhatsApp +90 552 639 87 83.

## Required info (pending, do not guess)
- Business legal name / display name (AR/EN/TR)
- Currency/tax/VAT rules (Turkey)
- Shipping companies/rules/countries
- Payment provider (iyzico/PayTR/Stripe/PayPal/bank transfer/etc.)
- Email sending service (SMTP/API)
- Hosting/staging policy for 184.94.215.132
- Real product/training content, pricing, policies
- Brand list / authorized brands
- Legal texts review owner
