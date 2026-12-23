# LocalWP Runbook (Phase 0)

## Prerequisites
- LocalWP installed (Windows).
- Git installed.
- This repo cloned locally.

## Create local site
1. LocalWP > Create a new site.
2. Site name: canbasauto (or preferred).
3. Environment: Preferred (PHP 8.2+, MySQL 8.0+/MariaDB).
4. WordPress admin user: **temporary installer only** for LocalWP wizard; after our secure bootstrap is implemented, use the env-based admin bootstrap flow. Do not reuse default passwords.
5. Set site domain e.g. canbasauto.local.

## Put project files
Recommended for development:
- Keep this repo as the working source.
- Copy/symlink wp-content/themes/canbas-theme and wp-content/plugins/canbas-core into LocalWP site's pp/public/wp-content/.

Alternative:
- Clone repo directly and map LocalWP to it (advanced; be careful not to expose .git/.env publicly).

## Environment
- Copy .env.example to .env (local only, never commit).
- Set:
  - ADMIN_EMAIL=abulsamadali94@gmail.com
  - local SMTP sandbox settings (Mailpit) when available.

## WordPress setup checklist
- Install WordPress (LocalWP).
- Install WooCommerce.
- Install/activate Polylang (+ Polylang for WooCommerce after purchase approval).
- Activate Canbas Theme.
- Activate Canbas Core plugin.
- Configure permalinks (post name).
- Enable HTTPS in LocalWP.

## Staging / Host (184.94.215.132)
- Host belongs to owner. **No direct live changes by agent.**
- Until launch, treat host as staging/controlled environment only.
- Deployment should be via SSH/rsync/SFTP from tested local/staging build after approval.
- Keep backups before any host change.

## Delete old host project (owner action checklist)
1. Take full backup (files + DB) before deletion.
2. Confirm target is http://184.94.215.132/ and correct directory.
3. Put site in maintenance mode.
4. Export any data needed.
5. Remove old files only after backup confirmation.
6. Install clean WordPress staging when ready.
7. Verify DNS/SSL/permissions.
8. Restore only approved assets/config.

Do not store credentials in repo.
