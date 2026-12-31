<?php
/**
 * WooCommerce Shop / Category Archive Template
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<section class="bs-section bs-shop-layout">
	<div class="bs-shop-head">
		<h1><?php woocommerce_page_title(); ?></h1>
		<?php do_action( 'woocommerce_archive_description' ); ?>
	</div>

	<div class="bs-shop-grid-wrap">
		<?php if ( is_active_sidebar( 'shop-sidebar' ) ) : ?>
			<aside class="bs-shop-sidebar" aria-label="<?php esc_attr_e( 'فیلترهای فروشگاه', 'boutique-saghar' ); ?>">
				<?php dynamic_sidebar( 'shop-sidebar' ); ?>
			</aside>
		<?php endif; ?>

		<div class="bs-shop-main">
			<?php
			if ( woocommerce_product_loop() ) {
				echo '<div class="bs-wc-toolbar glass-card">';
				do_action( 'woocommerce_before_shop_loop' );
				echo '</div>';

				echo '<div class="bs-product-grid">';
				while ( have_posts() ) {
					the_post();
					$product = wc_get_product( get_the_ID() );
					if ( $product ) {
						bs_render_product_card( $product );
					}
				}
				echo '</div>';

				do_action( 'woocommerce_after_shop_loop' );
			} else {
				do_action( 'woocommerce_no_products_found' );
			}
			?>
		</div>
	</div>
</section>

<?php get_footer(); ?>
