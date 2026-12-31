<?php
/**
 * Dynamic Gutenberg Blocks & Patterns (Zero Elementor!)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register custom Gutenberg block category for Boutique Saghar.
 */
function bs_register_block_category( $categories ) {
	array_unshift(
		$categories,
		array(
			'slug'  => 'boutique-saghar',
			'title' => __( 'بلوک‌های اختصاصی بوتیک ساغر', 'boutique-saghar' ),
		)
	);
	return $categories;
}
add_filter( 'block_categories_all', 'bs_register_block_category' );

/**
 * Register dynamic server-rendered Gutenberg blocks editable in the Block Editor.
 */
function bs_register_gutenberg_blocks() {
	wp_register_script(
		'bs-gutenberg-blocks',
		BS_THEME_URI . '/assets/js/blocks.js',
		array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-server-side-render' ),
		BS_THEME_VERSION,
		true
	);

	// 1. Amazing Offers Flash Sale Block
	register_block_type(
		'boutique-saghar/amazing-offers',
		array(
			'api_version'     => 2,
			'editor_script'   => 'bs-gutenberg-blocks',
			'render_callback' => 'bs_render_amazing_offers_block',
			'attributes'      => array(
				'title' => array(
					'type'    => 'string',
					'default' => 'پیشنهادهای شگفت‌انگیز امروز',
				),
				'limit' => array(
					'type'    => 'number',
					'default' => 6,
				),
			),
		)
	);

	// 2. Category Showcase Block
	register_block_type(
		'boutique-saghar/category-showcase',
		array(
			'api_version'     => 2,
			'editor_script'   => 'bs-gutenberg-blocks',
			'render_callback' => 'bs_render_category_showcase_block',
			'attributes'      => array(
				'title' => array(
					'type'    => 'string',
					'default' => 'دسته‌بندی‌های برگزیده',
				),
				'limit' => array(
					'type'    => 'number',
					'default' => 8,
				),
			),
		)
	);

	// 3. Trust Seals & Shipping Info Block
	register_block_type(
		'boutique-saghar/trust-seals',
		array(
			'api_version'     => 2,
			'editor_script'   => 'bs-gutenberg-blocks',
			'render_callback' => 'bs_render_trust_seals_block',
			'attributes'      => array(
				'postLabel'  => array(
					'type'    => 'string',
					'default' => 'ارسال با پست پیشتاز به سراسر کشور',
				),
				'tipaxLabel' => array(
					'type'    => 'string',
					'default' => 'ارسال سریع تیپاکس (پس‌کرایه)',
				),
			),
		)
	);
}
add_action( 'init', 'bs_register_gutenberg_blocks' );

/**
 * Render Callback: Amazing Offers Flash Sale.
 */
function bs_render_amazing_offers_block( $atts ) {
	$title = isset( $atts['title'] ) ? $atts['title'] : 'پیشنهادهای شگفت‌انگیز امروز';
	$limit = isset( $atts['limit'] ) ? max( 1, absint( $atts['limit'] ) ) : 6;

	ob_start();
	?>
	<section class="bs-section bs-amazing">
		<div class="bs-section-head">
			<div>
				<h2><?php echo esc_html( $title ); ?></h2>
				<p class="bs-muted"><?php esc_html_e( 'تخفیف‌های محدود تا پایان شب', 'boutique-saghar' ); ?></p>
			</div>
			<div class="bs-countdown glass" data-bs-countdown aria-label="<?php esc_attr_e( 'زمان باقی‌مانده', 'boutique-saghar' ); ?>">
				<span data-unit="h">00</span>:<span data-unit="m">00</span>:<span data-unit="s">00</span>
			</div>
		</div>

		<?php if ( class_exists( 'WooCommerce' ) ) : ?>
			<?php
			$sale_ids = wc_get_product_ids_on_sale();
			$products = wc_get_products(
				array(
					'status'  => 'publish',
					'limit'   => $limit,
					'include' => ! empty( $sale_ids ) ? $sale_ids : array(),
				)
			);
			?>
			<?php if ( ! empty( $products ) ) : ?>
				<div class="bs-product-grid">
					<?php
					foreach ( $products as $product ) {
						bs_render_product_card( $product );
					}
					?>
				</div>
			<?php else : ?>
				<p class="bs-empty glass-card"><?php esc_html_e( 'در حال حاضر محصول تخفیف‌داری ثبت نشده است.', 'boutique-saghar' ); ?></p>
			<?php endif; ?>
		<?php else : ?>
			<p class="bs-empty glass-card"><?php esc_html_e( 'برای نمایش پیشنهادهای شگفت‌انگیز، افزونه ووکامرس را فعال کنید.', 'boutique-saghar' ); ?></p>
		<?php endif; ?>
	</section>
	<?php
	return ob_get_clean();
}

/**
 * Render Callback: Dynamic Category Showcase.
 */
function bs_render_category_showcase_block( $atts ) {
	$title = isset( $atts['title'] ) ? $atts['title'] : 'دسته‌بندی‌های برگزیده';
	$limit = isset( $atts['limit'] ) ? max( 1, absint( $atts['limit'] ) ) : 8;

	if ( ! taxonomy_exists( 'product_cat' ) ) {
		return '';
	}

	$terms = get_terms(
		array(
			'taxonomy'   => 'product_cat',
			'hide_empty' => false,
			'number'     => $limit,
			'orderby'    => 'count',
			'order'      => 'DESC',
		)
	);

	if ( is_wp_error( $terms ) || empty( $terms ) ) {
		return '';
	}

	ob_start();
	?>
	<section class="bs-section">
		<div class="bs-section-head">
			<h2><?php echo esc_html( $title ); ?></h2>
		</div>
		<div class="bs-cat-grid">
			<?php foreach ( $terms as $term ) : ?>
				<?php
				$thumb_id  = get_term_meta( $term->term_id, 'thumbnail_id', true );
				$thumb_url = $thumb_id ? wp_get_attachment_image_url( $thumb_id, 'medium' ) : '';
				?>
				<a href="<?php echo esc_url( get_term_link( $term ) ); ?>" class="bs-cat-card glass-card">
					<?php if ( $thumb_url ) : ?>
						<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php echo esc_attr( $term->name ); ?>" loading="lazy" />
					<?php endif; ?>
					<span><?php echo esc_html( $term->name ); ?></span>
				</a>
			<?php endforeach; ?>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

/**
 * Render Callback: Trust Seals & Shipping Info.
 */
function bs_render_trust_seals_block( $atts ) {
	$post_label  = isset( $atts['postLabel'] ) ? $atts['postLabel'] : 'ارسال با پست پیشتاز به سراسر کشور';
	$tipax_label = isset( $atts['tipaxLabel'] ) ? $atts['tipaxLabel'] : 'ارسال سریع تیپاکس (پس‌کرایه)';

	ob_start();
	?>
	<section class="bs-section">
		<div class="bs-features-grid">
			<div class="bs-feature glass-card">
				<strong><?php echo esc_html( $post_label ); ?></strong>
				<span><?php esc_html_e( 'بسته‌بندی ایمن و رهگیری آنلاین', 'boutique-saghar' ); ?></span>
			</div>
			<div class="bs-feature glass-card">
				<strong><?php echo esc_html( $tipax_label ); ?></strong>
				<span><?php esc_html_e( 'تحویل سریع در شهرهای تحت پوشش', 'boutique-saghar' ); ?></span>
			</div>
			<div class="bs-feature glass-card">
				<strong><?php esc_html_e( 'ضمانت اصالت و کیفیت کالا', 'boutique-saghar' ); ?></strong>
				<span><?php esc_html_e( 'پشتیبانی تخصصی و امکان تعویض سایز', 'boutique-saghar' ); ?></span>
			</div>
		</div>
	</section>
	<?php
	return ob_get_clean();
}
