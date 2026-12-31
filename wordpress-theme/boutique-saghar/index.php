<?php
/**
 * Main Index Fallback Template
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<section class="bs-section">
	<?php if ( have_posts() ) : ?>
		<div class="bs-posts-grid">
			<?php
			while ( have_posts() ) :
				the_post();
				?>
				<article id="post-<?php the_ID(); ?>" <?php post_class( 'bs-card glass-card' ); ?>>
					<?php if ( has_post_thumbnail() ) : ?>
						<a href="<?php the_permalink(); ?>" class="bs-card-thumb">
							<?php the_post_thumbnail( 'medium_large' ); ?>
						</a>
					<?php endif; ?>
					<div class="bs-card-body">
						<h2 class="bs-card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
						<div class="bs-card-excerpt"><?php the_excerpt(); ?></div>
					</div>
				</article>
				<?php
			endwhile;
			?>
		</div>
		<div class="bs-pagination"><?php the_posts_pagination(); ?></div>
	<?php else : ?>
		<div class="bs-empty glass-card">
			<p><?php esc_html_e( 'مطلبی برای نمایش وجود ندارد.', 'boutique-saghar' ); ?></p>
		</div>
	<?php endif; ?>
</section>

<?php get_footer(); ?>
