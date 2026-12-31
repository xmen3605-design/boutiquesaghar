<?php
/**
 * Front Page Template (Gutenberg-First + Dynamic WooCommerce Sections)
 * All content editable from WordPress Block Editor & Theme Options Page.
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

$show_amazing = (bool) bs_get_option( 'show_amazing_offers', 1 );
?>

<?php
// If the front page has Gutenberg blocks created in wp-admin, render them seamlessly.
if ( have_posts() ) :
	while ( have_posts() ) :
		the_post();
		$content = trim( get_the_content() );
		if ( ! empty( $content ) ) :
			?>
			<section class="bs-gutenberg-content">
				<?php the_content(); ?>
			</section>
			<?php
		endif;
	endwhile;
endif;
?>

<?php
// Render Dynamic Amazing Offers Block when enabled from WP Admin
if ( $show_amazing && function_exists( 'bs_render_amazing_offers_block' ) ) {
	echo bs_render_amazing_offers_block(
		array(
			'title' => bs_get_option( 'amazing_offers_title', 'پیشنهادهای شگفت‌انگیز امروز' ),
			'limit' => absint( bs_get_option( 'amazing_offers_limit', 6 ) ),
		)
	);
}

// Render Dynamic Category Showcase Block
if ( function_exists( 'bs_render_category_showcase_block' ) ) {
	echo bs_render_category_showcase_block(
		array(
			'title' => __( 'دسته‌بندی‌های برگزیده بوتیک ساغر', 'boutique-saghar' ),
			'limit' => 8,
		)
	);
}

// Render Latest WooCommerce Products Grid
if ( class_exists( 'WooCommerce' ) ) :
	$products = wc_get_products(
		array(
			'status'  => 'publish',
			'limit'   => 8,
			'orderby' => 'date',
			'order'   => 'DESC',
		)
	);
	if ( ! empty( $products ) ) :
		?>
		<section class="bs-section">
			<div class="bs-section-head">
				<div>
					<h2><?php esc_html_e( 'جدیدترین محصولات بوتیک', 'boutique-saghar' ); ?></h2>
					<p class="bs-muted"><?php esc_html_e( 'مستقیماً از پیشخوان ووکامرس بارگذاری می‌شود', 'boutique-saghar' ); ?></p>
				</div>
				<a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="bs-btn bs-btn-glass">
					<?php esc_html_e( 'مشاهده همه محصولات', 'boutique-saghar' ); ?>
				</a>
			</div>

			<div class="bs-product-grid">
				<?php
				foreach ( $products as $product ) {
					bs_render_product_card( $product );
				}
				?>
			</div>
		</section>
		<?php
	endif;
endif;
?>

<?php get_footer(); ?>
