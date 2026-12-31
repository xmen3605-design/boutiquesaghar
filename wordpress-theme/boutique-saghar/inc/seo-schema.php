<?php
/**
 * Dynamic SEO Schema (ClothingStore + SiteNavigationElement JSON-LD)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function bs_output_seo_schema() {
	$site_name = get_bloginfo( 'name' ) ?: 'بوتیک آنلاین ساغر';
	$site_desc = bs_get_option( 'footer_description', get_bloginfo( 'description' ) ?: 'خرید پوشاک لوکس زنانه، چاپ روی لباس و هنرهای دستی از بوتیک ساغر کرج.' );
	$has_seo_plugin = defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' );

	// Resolve current canonical URL safely.
	if ( is_front_page() || is_home() ) {
		$current_url = home_url( '/' );
		$og_title    = $site_name . ' | پوشاک لوکس زنانه و پرو مجازی';
		$og_desc     = $site_desc;
		$og_type     = 'website';
	} elseif ( is_singular() ) {
		$current_url = get_permalink();
		$og_title    = get_the_title() . ' | ' . $site_name;
		$excerpt     = has_excerpt() ? get_the_excerpt() : wp_trim_words( wp_strip_all_tags( get_post_field( 'post_content', get_queried_object_id() ) ), 24, '...' );
		$og_desc     = $excerpt ?: $site_desc;
		$og_type     = ( function_exists( 'is_product' ) && is_product() ) ? 'product' : 'article';
	} else {
		$current_url = home_url( add_query_arg( array(), $GLOBALS['wp']->request ?? '' ) );
		$og_title    = wp_get_document_title();
		$og_desc     = $site_desc;
		$og_type     = 'website';
	}

	if ( ! $has_seo_plugin ) {
		echo "\n<meta name=\"description\" content=\"" . esc_attr( wp_strip_all_tags( $og_desc ) ) . "\" />\n";
		echo "<meta name=\"robots\" content=\"index, follow\" />\n";
		echo "<link rel=\"canonical\" href=\"" . esc_url( $current_url ) . "\" />\n";
		echo "<meta property=\"og:site_name\" content=\"" . esc_attr( $site_name ) . "\" />\n";
		echo "<meta property=\"og:locale\" content=\"fa_IR\" />\n";
		echo "<meta property=\"og:type\" content=\"" . esc_attr( $og_type ) . "\" />\n";
		echo "<meta property=\"og:title\" content=\"" . esc_attr( $og_title ) . "\" />\n";
		echo "<meta property=\"og:description\" content=\"" . esc_attr( wp_strip_all_tags( $og_desc ) ) . "\" />\n";
		echo "<meta property=\"og:url\" content=\"" . esc_url( $current_url ) . "\" />\n";
		if ( is_singular() && has_post_thumbnail() ) {
			echo "<meta property=\"og:image\" content=\"" . esc_url( get_the_post_thumbnail_url( get_queried_object_id(), 'large' ) ) . "\" />\n";
		}
		echo "<meta name=\"twitter:card\" content=\"summary_large_image\" />\n";
		echo "<meta name=\"twitter:title\" content=\"" . esc_attr( $og_title ) . "\" />\n";
		echo "<meta name=\"twitter:description\" content=\"" . esc_attr( wp_strip_all_tags( $og_desc ) ) . "\" />\n";
	}

	$graph = array(
		array(
			'@type'        => 'ClothingStore',
			'name'         => $site_name,
			'description'  => wp_strip_all_tags( $site_desc ),
			'url'          => home_url( '/' ),
			'telephone'    => array( bs_get_option( 'contact_phone', '09213989191' ), '09336565601', '09336565602' ),
			'openingHours' => 'Mo-Su 10:00-22:00',
			'address'      => array(
				'@type'           => 'PostalAddress',
				'streetAddress'   => bs_get_option( 'contact_address', 'کرج، خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر' ),
				'addressLocality' => 'کرج',
				'addressRegion'   => 'البرز',
				'addressCountry'  => 'IR',
			),
		),
		array(
			'@type'           => 'WebSite',
			'name'            => $site_name,
			'url'             => home_url( '/' ),
			'inLanguage'      => 'fa-IR',
			'potentialAction' => array(
				'@type'       => 'SearchAction',
				'target'      => home_url( '/?s={search_term_string}' ),
				'query-input' => 'required name=search_term_string',
			),
		),
		array(
			'@type' => 'SiteNavigationElement',
			'name'  => array( 'مد و پوشاک', 'چاپ روی لباس', 'هنر های دستی', 'فروش ویژه', 'پرو مجازی' ),
			'url'   => array(
				home_url( '/shop/' ),
				home_url( '/product-category/printing/' ),
				home_url( '/product-category/handcrafts/' ),
				add_query_arg( 'on_sale', '1', home_url( '/shop/' ) ),
				esc_url( bs_get_option( 'virtual_try_on_url', home_url( '/virtual-try-on/' ) ) ),
			),
		),
	);

	// Append rich Product schema on WooCommerce single product pages.
	if ( function_exists( 'is_product' ) && is_product() && function_exists( 'wc_get_product' ) ) {
		$product = wc_get_product( get_queried_object_id() );
		if ( $product ) {
			$img_url = wp_get_attachment_image_url( $product->get_image_id(), 'large' );
			$graph[] = array(
				'@type'       => 'Product',
				'name'        => $product->get_name(),
				'description' => wp_strip_all_tags( $product->get_short_description() ?: $product->get_description() ),
				'sku'         => $product->get_sku() ?: (string) $product->get_id(),
				'image'       => $img_url ? array( $img_url ) : array(),
				'offers'      => array(
					'@type'         => 'Offer',
					'url'           => get_permalink( $product->get_id() ),
					'priceCurrency' => get_woocommerce_currency(),
					'price'         => $product->get_price(),
					'availability'  => $product->is_in_stock() ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
				),
			);
		}
	}

	$payload = array(
		'@context' => 'https://schema.org',
		'@graph'   => $graph,
	);

	echo "<script type=\"application/ld+json\">" . wp_json_encode( $payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) . "</script>\n";
}
add_action( 'wp_head', 'bs_output_seo_schema', 20 );
