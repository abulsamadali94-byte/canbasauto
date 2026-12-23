# Canbas Auto - Automotive E-Commerce & Technical Training Platform

Local-first WordPress + WooCommerce project (Phase 0 foundation).

## Status
- **Phase:** 0 (foundation/setup) - in progress
- **Stack:** WordPress, WooCommerce, custom theme, custom plugins (PHP/MySQL/JS/HTML/CSS)
- **Local environment:** LocalWP (Windows)
- **Staging/host (owner-provided):** http://184.94.215.132/ (SSH access available to owner). **Do not deploy/work directly on live without explicit approval.**
- **Multilingual:** Polylang + Polylang for WooCommerce (planned; paid add-on requires approval before purchase/install)

## Repository
- GitHub: https://github.com/abulsamadali94-byte/canbasauto
- Branch: main

## Important safety / business rules
- No default admin password. First admin is created during installation using ADMIN_EMAIL from environment/config.
- One-time expiring set-password link for first admin; force password change on first use.
- Two-factor authentication (2FA) required for all administrators.
- Admin functionality is implemented as WordPress admin custom plugin pages; reuse WP/WooCommerce users/roles/orders/media.
- No duplicate systems for users/orders/media.
- Work on staging/local only. Never modify live site directly.
- Machine translations must be marked for human review.
- Do not guess business settings (country/currency/tax/shipping/payment/legal). Use config placeholders.

## Project structure (Phase 0)
`
_brand/                      # Preserved brand assets (logo source)
docs/                        # Plans, runbooks, decisions, checklists
wp-content/
  themes/canbas-theme/       # Custom theme (design system / frontend)
  plugins/
    canbas-core/             # Core plugin (bootstrap, settings, shared modules)
scripts/                     # Helper scripts (local/bootstrap)
.env.example                 # Environment/config template (no secrets)
`

## Local setup (LocalWP)
1. Install LocalWP.
2. Create a new local site (e.g., canbasauto.local) with PHP 8.2+ and MySQL 8.0+/MariaDB.
3. Clone this repo into the site's pp/public (or symlink/copy wp-content and project files as appropriate).
4. Copy .env.example to .env (or set server env vars) and set ADMIN_EMAIL.
5. Install WordPress + WooCommerce.
6. Activate Canbas Core plugin and Canbas Theme.
7. Run the secure admin bootstrap flow (see docs/admin-bootstrap.md).

> Note: This workspace currently contains the project source skeleton. The actual WordPress core files are managed by LocalWP.

## Contact / business info (owner-provided)
- WhatsApp (info & purchases): +90 552 639 87 83
- Admin install email (ADMIN_EMAIL): abulsamadali94@gmail.com (owner-controlled; set via env/config)
- Business country: Turkey
- Other business settings (currency/tax/shipping/payment/email/legal): **TBD - owner will provide**

## Phase reporting
After each phase: report completed features, files created/modified, DB changes, tests, known issues, required info, and next phase. Wait for approval before next phase.
