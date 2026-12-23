<?php

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Secure admin bootstrap (design skeleton).
 *
 * IMPORTANT:
 * - No default password.
 * - Uses ADMIN_EMAIL from environment/config.
 * - Will issue one-time, expiring set-password link.
 * - 2FA required for all administrators (enforced in later phase).
 */
final class Canbas_Admin_Bootstrap
{
    public static function register_hooks(): void
    {
        // Phase 0: skeleton only. No account creation, no tokens, no emails.
        // Phase 1/7 will implement secure bootstrap workflow with tests.
    }

    public static function get_configured_admin_email(): string
    {
         = getenv('ADMIN_EMAIL');
        if (!is_string() ||  === '') {
            return '';
        }
        return sanitize_email();
    }
}
