<?php
/**
 * WooCommerce Single Product Template (With Restock Alert Support)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>

<section class="bs-section">
	<?php
	while ( have_posts() ) :
		the_post();
		$product = wc_get_product( get_the_ID() );
		?>
		<div class="bs-single-product glass-card">
			<?php do_action( 'woocommerce_before_single_product' ); ?>

			<div class="bs-single-layout">
				<div class="bs-single-gallery">
					<?php do_action( 'woocommerce_before_single_product_summary' ); ?>
				</div>

				<div class="bs-single-summary entry-summary">
					<?php do_action( 'woocommerce_single_product_summary' ); ?>

					<?php if ( $product && ! $product->is_in_stock() ) : ?>
						<div class="bs-restock-box glass">
							<p><?php esc_html_e( 'این کالا فعلاً ناموجود است. ایمیل خود را ثبت کنید تا به محض شارژ مجدد اطلاع دهیم.', 'boutique-saghar' ); ?></p>
							<button type="button"
							        class="bs-btn bs-btn-accent bs-notify-trigger"
							        data-product-id="<?php echo esc_attr( $product->get_id() ); ?>"
							        data-product-name="<?php echo esc_attr( $product->get_name() ); ?>">
								<?php esc_html_e( 'به من اطلاع بده', 'boutique-saghar' ); ?>
							</button>
						</div>
					<?php endif; ?>
				</div>
			</div>

			<div class="bs-single-tabs">
				<?php do_action( 'woocommerce_after_single_product_summary' ); ?>
			</div>
		</div>
		<?php
	endwhile;
	?>
</section>

<?php get_footer(); ?>
