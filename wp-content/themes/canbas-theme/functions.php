<?php

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
    register_nav_menus([
        'primary' => __('Primary Menu', 'canbas-theme'),
        'footer'  => __('Footer Menu', 'canbas-theme'),
    ]);
});

add_action('wp_enqueue_scripts', function () {
     = '0.1.0';
    wp_enqueue_style('canbas-theme-style', get_stylesheet_uri(), [], );
});
