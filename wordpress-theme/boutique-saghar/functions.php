<?php
/**
 * Boutique Saghar Theme Functions & Definitions
 * Pure WordPress + WooCommerce + Gutenberg (Zero Elementor)
 *
 * @package Boutique_Saghar
 * @version 2.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'BS_THEME_VERSION', '2.1.0' );
define( 'BS_THEME_DIR', get_template_directory() );
define( 'BS_THEME_URI', get_template_directory_uri() );

/**
 * Retrieve theme option safely with default fallback.
 *
 * @param string $key     Option field key.
 * @param mixed  $default Default value.
 * @return mixed
 */
function bs_get_option( $key, $default = '' ) {
	$options = get_option( 'bs_theme_options', array() );
	if ( is_array( $options ) && array_key_exists( $key, $options ) && $options[ $key ] !== '' ) {
		return $options[ $key ];
	}
	return $default;
}

/**
 * Theme Setup: supports, menus, Gutenberg, WooCommerce.
 */
function bs_theme_setup() {
	load_theme_textdomain( 'boutique-saghar', BS_THEME_DIR . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 80,
			'width'       => 260,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);

	// Gutenberg Block Editor Support
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/theme.css' );

	// WooCommerce Full Compatibility
	add_theme_support(
		'woocommerce',
		array(
			'thumbnail_image_width' => 600,
			'single_image_width'    => 900,
			'product_grid'          => array(
				'default_rows'    => 3,
				'min_rows'        => 1,
				'default_columns' => 4,
				'min_columns'     => 2,
				'max_columns'     => 4,
			),
		)
	);
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );

	// Navigation Menus (RTL order: مد و پوشاک | چاپ روی لباس | هنر های دستی | فروش ویژه)
	register_nav_menus(
		array(
			'primary'        => __( 'منوی اصلی بالای سایت (مگامنو)', 'boutique-saghar' ),
			'footer_col_1'   => __( 'فوتر - ستون خدمات مشتریان', 'boutique-saghar' ),
			'footer_col_2'   => __( 'فوتر - ستون دسته‌بندی‌های ویژه', 'boutique-saghar' ),
		)
	);
}
add_action( 'after_setup_theme', 'bs_theme_setup' );

/**
 * Register Widget Areas (Manageable from Appearance -> Widgets).
 */
function bs_widgets_init() {
	register_sidebar(
		array(
			'name'          => __( 'سایدبار فیلتر فروشگاه ووکامرس', 'boutique-saghar' ),
			'id'            => 'shop-sidebar',
			'description'   => __( 'ابزارک‌های فیلتر قیمت، دسته‌بندی و برندها در صفحه فروشگاه.', 'boutique-saghar' ),
			'before_widget' => '<section id="%1$s" class="bs-widget glass-card %2$s">',
			'after_widget'  => '</section>',
			'before_title'  => '<h4 class="bs-widget-title">',
			'after_title'   => '</h4>',
		)
	);
	register_sidebar(
		array(
			'name'          => __( 'ناحیه ابزارک فوتر', 'boutique-saghar' ),
			'id'            => 'footer-widgets',
			'description'   => __( 'افزودن بلوک یا متن اختصاصی در انتهای سایت.', 'boutique-saghar' ),
			'before_widget' => '<div id="%1$s" class="bs-footer-widget %2$s">',
			'after_widget'  => '</div>',
			'before_title'  => '<h5 class="bs-footer-title">',
			'after_title'   => '</h5>',
		)
	);
}
add_action( 'widgets_init', 'bs_widgets_init' );

/**
 * Enqueue Theme Styles & Vanilla JS Scripts.
 */
function bs_enqueue_assets() {
	wp_enqueue_style(
		'boutique-saghar-style',
		get_stylesheet_uri(),
		array(),
		BS_THEME_VERSION
	);

	wp_enqueue_style(
		'boutique-saghar-theme',
		BS_THEME_URI . '/assets/css/theme.css',
		array( 'boutique-saghar-style' ),
		BS_THEME_VERSION
	);

	// Dynamic CSS variables from Customizer & WP Admin Options
	$backdrop_url  = esc_url( bs_get_option( 'backdrop_url', 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_080623_c94c85a3-23d5-4a0c-afff-41be1b5b8191.png&w=2400&q=85' ) );
	$backdrop_blur = absint( get_theme_mod( 'bs_backdrop_blur', 3 ) );
	$accent_color  = sanitize_hex_color( get_theme_mod( 'bs_accent_color', '#be123c' ) ) ?: '#be123c';

	$inline_css = ":root{--bs-room:url('{$backdrop_url}');--bs-blur:{$backdrop_blur}px;--bs-accent:{$accent_color};}";
	wp_add_inline_style( 'boutique-saghar-theme', $inline_css );

	wp_enqueue_script(
		'boutique-saghar-main',
		BS_THEME_URI . '/assets/js/theme.js',
		array(),
		BS_THEME_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);

	wp_localize_script(
		'boutique-saghar-main',
		'bsThemeData',
		array(
			'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
			'nonce'        => wp_create_nonce( 'bs_frontend_nonce' ),
			'homeUrl'      => home_url( '/' ),
			'isWcActive'   => class_exists( 'WooCommerce' ),
			'defaultTheme' => ( 'dark' === bs_get_option( 'default_theme', 'light' ) ) ? 'dark' : 'light',
			'searchEmpty'  => __( 'محصولی با این مشخصات یافت نشد.', 'boutique-saghar' ),
			'notifyThanks' => __( 'درخواست اطلاع‌رسانی موجودی با موفقیت ثبت شد.', 'boutique-saghar' ),
			'notifyError'  => __( 'لطفاً یک ایمیل معتبر وارد کنید.', 'boutique-saghar' ),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'bs_enqueue_assets' );

/**
 * Performance optimizations: preconnect hints, disable WP emoji overhead, async image decoding.
 */
function bs_resource_hints( $urls, $relation_type ) {
	if ( 'preconnect' === $relation_type ) {
		$urls[] = array( 'href' => 'https://cdn.jsdelivr.net', 'crossorigin' => 'anonymous' );
		$urls[] = array( 'href' => 'https://images.higgs.ai' );
	}
	return $urls;
}
add_filter( 'wp_resource_hints', 'bs_resource_hints', 10, 2 );

function bs_cleanup_wp_head() {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
	remove_action( 'wp_head', 'wp_generator' );
}
add_action( 'init', 'bs_cleanup_wp_head' );

function bs_optimize_image_attributes( $attr ) {
	if ( empty( $attr['decoding'] ) ) {
		$attr['decoding'] = 'async';
	}
	return $attr;
}
add_filter( 'wp_get_attachment_image_attributes', 'bs_optimize_image_attributes' );

/**
 * Include Modular Theme Systems.
 */
require_once BS_THEME_DIR . '/inc/class-megamenu-walker.php';
require_once BS_THEME_DIR . '/inc/admin-settings.php';
require_once BS_THEME_DIR . '/inc/customizer.php';
require_once BS_THEME_DIR . '/inc/woocommerce-setup.php';
require_once BS_THEME_DIR . '/inc/gutenberg-blocks.php';
require_once BS_THEME_DIR . '/inc/seo-schema.php';
