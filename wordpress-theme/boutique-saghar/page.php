<?php
/**
 * Standard Gutenberg Page Template
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<section class="bs-section bs-gutenberg-content">
	<?php
	while ( have_posts() ) :
		the_post();
		?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( 'bs-page-article glass-card' ); ?>>
			<header class="bs-page-head">
				<h1><?php the_title(); ?></h1>
			</header>
			<div class="bs-entry-content">
				<?php the_content(); ?>
				<?php
				wp_link_pages(
					array(
						'before' => '<div class="bs-page-links">' . esc_html__( 'صفحات:', 'boutique-saghar' ),
						'after'  => '</div>',
					)
				);
				?>
			</div>
		</article>
		<?php
	endwhile;
	?>
</section>

<?php get_footer(); ?>
