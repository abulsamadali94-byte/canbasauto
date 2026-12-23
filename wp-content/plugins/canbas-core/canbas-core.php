<?php
/**
 * Plugin Name: Canbas Core
 * Description: Core business modules for Canbas Auto (bootstrap, settings, admin modules). Phase 0 skeleton.
 * Version: 0.1.0
 * Author: Canbas Auto
 * Text Domain: canbas-core
 * Requires at least: 6.5
 * Requires PHP: 8.1
 */

if (!defined('ABSPATH')) {
    exit;
}

define('CANBAS_CORE_VERSION', '0.1.0');
define('CANBAS_CORE_PATH', plugin_dir_path(__FILE__));
define('CANBAS_CORE_URL', plugin_dir_url(__FILE__));

require_once CANBAS_CORE_PATH . 'includes/class-canbas-admin-bootstrap.php';

add_action('admin_menu', function () {
    if (!current_user_can('manage_options')) {
        return;
    }
    add_menu_page(
        __('Canbas Auto', 'canbas-core'),
        __('Canbas Auto', 'canbas-core'),
        'manage_options',
        'canbas-auto',
        'canbas_core_render_dashboard_placeholder',
        'dashicons-car',
        58
    );
});

function canbas_core_render_dashboard_placeholder(): void {
    if (!current_user_can('manage_options')) {
        wp_die(esc_html__('Unauthorized.', 'canbas-core'));
    }
    echo '<div class="wrap"><h1>' . esc_html__('Canbas Auto - Phase 0', 'canbas-core') . '</h1>';
    echo '<p>' . esc_html__('Core plugin skeleton is active. Business modules will be implemented in approved phases.', 'canbas-core') . '</p>';
    echo '<p><strong>' . esc_html__('Security note:', 'canbas-core') . '</strong> ' . esc_html__('Admin bootstrap must use ADMIN_EMAIL env/config, one-time expiring set-password link, and mandatory 2FA for all administrators.', 'canbas-core') . '</p></div>';
}

// Bootstrap hook placeholder (no default password, no user creation yet).
add_action('init', ['Canbas_Admin_Bootstrap', 'register_hooks']);
