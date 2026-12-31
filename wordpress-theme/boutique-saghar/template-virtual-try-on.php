<?php
/**
 * Template Name: پرو مجازی (Virtual Try-On)
 * Description: قالب اختصاصی صفحه سرمنوی «پرو مجازی» برای بوتیک ساغر (بدون المنتور، سازگار با ووکامرس و گوتنبرگ)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

$products = array();
if ( class_exists( 'WooCommerce' ) ) {
	$products = wc_get_products(
		array(
			'status' => 'publish',
			'limit'  => 6,
		)
	);
}
?>

<section class="bs-section bs-vto-page">
	<div class="bs-section-head">
		<div>
			<h1><?php the_title(); ?></h1>
			<p class="bs-muted"><?php esc_html_e( 'لباس مورد نظر خود را انتخاب کرده و نمای پرو و مشخصات سایز آن را بررسی کنید.', 'boutique-saghar' ); ?></p>
		</div>
	</div>

	<div class="glass-card" style="padding:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;align-items:center;">
		<div style="text-align:center;">
			<?php if ( has_post_thumbnail() ) : ?>
				<?php the_post_thumbnail( 'large', array( 'style' => 'margin:0 auto;max-height:460px;object-fit:contain;border-radius:18px;' ) ); ?>
			<?php else : ?>
				<div class="glass" style="height:360px;border-radius:20px;display:flex;align-items:center;justify-content:center;padding:20px;">
					<span><?php esc_html_e( 'تصویر شاخص برگه را به عنوان تصویر مدل پیش‌فرض در پیشخوان وردپرس انتخاب کنید.', 'boutique-saghar' ); ?></span>
				</div>
			<?php endif; ?>
		</div>

		<div>
			<div class="bs-entry-content">
				<?php
				while ( have_posts() ) :
					the_post();
					the_content();
				endwhile;
				?>
			</div>

			<?php if ( ! empty( $products ) ) : ?>
				<div class="bs-product-grid" style="grid-template-columns:repeat(2,1fr);margin-top:16px;">
					<?php foreach ( $products as $product ) : ?>
						<?php bs_render_product_card( $product ); ?>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>
		</div>
	</div>
</section>

<?php get_footer(); ?>
