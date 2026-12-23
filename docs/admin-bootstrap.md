# Admin Bootstrap & Security (Phase 0 Design)

This design overrides any earlier default-password instruction.

## Requirements (locked)
- First administrator is created during installation using ADMIN_EMAIL from an environment variable / secure config.
- Do **not** set a default password.
- Send a one-time, expiring set-password link.
- Require two-factor authentication (2FA) for all administrators.
- Use WordPress authentication and secure password hashing.
- No admin password in frontend/public code. No plain-text passwords.
- No public registration granting administrator permissions.
- Server-side role/capability checks on every protected action.

## Planned implementation (Phase 7 hardening, foundation in Phase 0/1)
1. **Config**
   - ADMIN_EMAIL read from environment or .env loaded outside web root when possible.
   - Bootstrap runs only when no admin bootstrap marker exists.
2. **Account creation**
   - Create WP user with role dministrator only if email matches configured owner email and no existing admin bootstrap was completed.
   - Generate a cryptographically random one-time token (stored hashed) with expiry (e.g., 30-60 minutes).
   - Send set-password URL by email via configured SMTP/API provider.
   - Do not log token or password.
3. **First login**
   - Set-password screen validates token (hash compare, expiry, unused).
   - Enforce strong password policy.
   - Mark token used; invalidate other bootstrap tokens.
   - Require 2FA enrollment before admin dashboard access is granted.
4. **2FA**
   - Require 2FA for all roles with admin capabilities (manage_options / custom canbas capabilities).
   - Recovery codes stored hashed; shown once.
5. **Audit**
   - Log bootstrap, password set, 2FA enroll/reset, role changes, failed logins (no secrets).

## LocalWP note
- .env must not be committed.
- For local dev, set ADMIN_EMAIL in .env or LocalWP environment.
- Email sending in local dev should use Mailpit/SMTP sandbox; do not send real tokens to unintended recipients.

## Open items
- Confirm owner-controlled ADMIN_EMAIL (provided: abulsamadali94@gmail.com).
- Choose email delivery provider for staging/production.
- Choose 2FA plugin/implementation (prefer vetted solution; free-first, paid only with approval).
