<?php
/**
 * WooCommerce Integration, AJAX Live Search, Cart Fragments & Restock Alerts
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Reusable Frosted-Glass Product Card renderer.
 *
 * @param WC_Product $product WooCommerce product object.
 */
function bs_render_product_card( $product ) {
	if ( ! $product || ! is_a( $product, 'WC_Product' ) ) {
		return;
	}
	$permalink = $product->get_permalink();
	$in_stock  = $product->is_in_stock();
	$on_sale   = $product->is_on_sale();
	?>
	<article class="bs-product-card<?php echo ! $in_stock ? ' is-out-of-stock' : ''; ?>">
		<a href="<?php echo esc_url( $permalink ); ?>" class="bs-product-thumb">
			<?php if ( $on_sale ) : ?>
				<span class="bs-badge bs-badge-sale"><?php esc_html_e( 'فروش ویژه', 'boutique-saghar' ); ?></span>
			<?php endif; ?>
			<?php if ( ! $in_stock ) : ?>
				<span class="bs-badge bs-badge-out"><?php esc_html_e( 'اتمام موجودی', 'boutique-saghar' ); ?></span>
			<?php endif; ?>
			<?php echo $product->get_image( 'woocommerce_thumbnail', array( 'class' => 'bs-product-img' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<span class="bs-quickview-overlay">
				<span class="bs-quickview-btn"><?php esc_html_e( 'نمایش جزئیات', 'boutique-saghar' ); ?></span>
			</span>
		</a>

		<div class="bs-product-body">
			<h3 class="bs-product-title">
				<a href="<?php echo esc_url( $permalink ); ?>"><?php echo esc_html( $product->get_name() ); ?></a>
			</h3>

			<?php if ( ! $in_stock ) : ?>
				<div class="bs-out-of-stock-label">
					<span class="bs-out-dot" aria-hidden="true"></span>
					<span><?php esc_html_e( 'اتمام موجودی', 'boutique-saghar' ); ?></span>
				</div>
			<?php endif; ?>

			<div class="bs-product-footer">
				<div class="bs-product-price">
					<?php echo wp_kses_post( $product->get_price_html() ); ?>
				</div>

				<?php if ( $in_stock ) : ?>
					<a href="<?php echo esc_url( $product->add_to_cart_url() ); ?>"
					   data-quantity="1"
					   data-product_id="<?php echo esc_attr( $product->get_id() ); ?>"
					   class="bs-btn bs-btn-glass bs-btn-sm add_to_cart_button ajax_add_to_cart">
						<?php esc_html_e( 'افزودن به سبد', 'boutique-saghar' ); ?>
					</a>
				<?php else : ?>
					<button type="button"
					        class="bs-btn bs-btn-danger bs-btn-sm bs-notify-trigger"
					        data-product-id="<?php echo esc_attr( $product->get_id() ); ?>"
					        data-product-name="<?php echo esc_attr( $product->get_name() ); ?>">
						<?php esc_html_e( 'به من اطلاع بده', 'boutique-saghar' ); ?>
					</button>
				<?php endif; ?>
			</div>
		</div>
	</article>
	<?php
}

/**
 * Keep header cart counter in sync via WooCommerce AJAX fragments.
 */
function bs_cart_count_fragment( $fragments ) {
	$count = ( class_exists( 'WooCommerce' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
	$fragments['#bs-header-cart-count'] = '<span class="bs-cart-count" id="bs-header-cart-count">' . esc_html( $count ) . '</span>';
	return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'bs_cart_count_fragment' );

/**
 * AJAX Live Product Search endpoint.
 */
function bs_ajax_live_search() {
	check_ajax_referer( 'bs_frontend_nonce', 'nonce' );

	$query = isset( $_GET['q'] ) ? sanitize_text_field( wp_unslash( $_GET['q'] ) ) : '';
	if ( mb_strlen( $query ) < 2 ) {
		wp_send_json_success( array() );
	}

	$args = array(
		'post_type'      => class_exists( 'WooCommerce' ) ? 'product' : 'post',
		'post_status'    => 'publish',
		's'              => $query,
		'posts_per_page' => 8,
	);

	$search = new WP_Query( $args );
	$items  = array();

	while ( $search->have_posts() ) {
		$search->the_post();
		$pid   = get_the_ID();
		$price = '';
		if ( class_exists( 'WooCommerce' ) ) {
			$wc_prod = wc_get_product( $pid );
			if ( $wc_prod ) {
				$price = wp_strip_all_tags( $wc_prod->get_price_html() );
			}
		}
		$items[] = array(
			'id'    => $pid,
			'title' => get_the_title(),
			'url'   => get_permalink(),
			'thumb' => get_the_post_thumbnail_url( $pid, 'thumbnail' ) ?: '',
			'price' => $price,
		);
	}
	wp_reset_postdata();

	wp_send_json_success( $items );
}
add_action( 'wp_ajax_bs_live_search', 'bs_ajax_live_search' );
add_action( 'wp_ajax_nopriv_bs_live_search', 'bs_ajax_live_search' );

/**
 * AJAX Restock Alert ("به من اطلاع بده") submission stored securely in WP options.
 */
function bs_ajax_register_restock_alert() {
	check_ajax_referer( 'bs_frontend_nonce', 'nonce' );

	$product_id = isset( $_POST['product_id'] ) ? absint( $_POST['product_id'] ) : 0;
	$email      = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';

	if ( ! $product_id || ! is_email( $email ) ) {
		wp_send_json_error( array( 'message' => __( 'لطفاً یک ایمیل معتبر وارد کنید.', 'boutique-saghar' ) ), 400 );
	}

	$alerts = get_option( 'bs_restock_alerts', array() );
	if ( ! is_array( $alerts ) ) {
		$alerts = array();
	}

	$alerts[] = array(
		'id'           => uniqid( 'ra_', false ),
		'product_id'   => $product_id,
		'product_name' => get_the_title( $product_id ),
		'email'        => $email,
		'created_at'   => current_time( 'mysql' ),
		'notified'     => 0,
	);

	update_option( 'bs_restock_alerts', $alerts );
	wp_send_json_success( array( 'message' => __( 'ایمیل شما با موفقیت ثبت شد. به محض موجود شدن اطلاع می‌دهیم.', 'boutique-saghar' ) ) );
}
add_action( 'wp_ajax_bs_restock_alert', 'bs_ajax_register_restock_alert' );
add_action( 'wp_ajax_nopriv_bs_restock_alert', 'bs_ajax_register_restock_alert' );

/**
 * Filter WooCommerce shop archive by ?on_sale=1 cleanly.
 */
function bs_filter_on_sale_archive( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}
	if ( class_exists( 'WooCommerce' ) && ( is_shop() || is_product_taxonomy() ) && isset( $_GET['on_sale'] ) && '1' === $_GET['on_sale'] ) {
		$sale_ids = wc_get_product_ids_on_sale();
		$query->set( 'post__in', ! empty( $sale_ids ) ? $sale_ids : array( 0 ) );
	}
}
add_action( 'pre_get_posts', 'bs_filter_on_sale_archive' );

/**
 * Remove default WooCommerce wrappers and replace with Boutique Saghar glass frame wrappers.
 */
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );

function bs_wc_wrapper_start() {
	echo '<section class="bs-section bs-wc-wrapper">';
}
add_action( 'woocommerce_before_main_content', 'bs_wc_wrapper_start', 10 );

function bs_wc_wrapper_end() {
	echo '</section>';
}
add_action( 'woocommerce_after_main_content', 'bs_wc_wrapper_end', 10 );
