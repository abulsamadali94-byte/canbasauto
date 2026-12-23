<?php
get_header();

if (have_posts()) :
    while (have_posts()) :
        the_post();
        the_content();
    endwhile;
else :
    echo '<div class="container"><p>' . esc_html__('Content will be built in upcoming approved phases.', 'canbas-theme') . '</p></div>';
endif;

get_footer();
