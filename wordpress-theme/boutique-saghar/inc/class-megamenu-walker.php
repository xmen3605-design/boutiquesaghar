<?php
/**
 * Custom Megamenu Nav Walker (No Elementor, supports WooCommerce category thumbnails)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class BS_Megamenu_Walker extends Walker_Nav_Menu {

	public function start_lvl( &$output, $depth = 0, $args = null ) {
		if ( 0 === $depth ) {
			$output .= '<div class="bs-megamenu-panel smoked-glass-panel"><div class="bs-megamenu-grid">';
		} else {
			$output .= '<ul class="bs-submenu-nested">';
		}
	}

	public function end_lvl( &$output, $depth = 0, $args = null ) {
		if ( 0 === $depth ) {
			$output .= '</div></div>';
		} else {
			$output .= '</ul>';
		}
	}

	public function start_el( &$output, $data_object, $depth = 0, $args = null, $current_object_id = 0 ) {
		$item      = $data_object;
		$classes   = empty( $item->classes ) ? array() : (array) $item->classes;
		$has_child = in_array( 'menu-item-has-children', $classes, true );

		$li_classes = array( 'bs-menu-item', 'bs-depth-' . $depth );
		if ( $has_child ) {
			$li_classes[] = 'has-megamenu';
		}
		if ( in_array( 'current-menu-item', $classes, true ) ) {
			$li_classes[] = 'is-active';
		}

		// Highlight sale item softly
		$is_sale = ( mb_strpos( $item->title, 'فروش ویژه' ) !== false );
		if ( $is_sale ) {
			$li_classes[] = 'is-sale';
		}

		$output .= '<li class="' . esc_attr( implode( ' ', $li_classes ) ) . '">';

		$url = ! empty( $item->url ) ? esc_url( $item->url ) : '#';

		// Pull WooCommerce product_cat thumbnail automatically for submenu items
		$thumb_html = '';
		if ( $depth >= 1 && $item->object === 'product_cat' && $item->object_id ) {
			$thumb_id = get_term_meta( (int) $item->object_id, 'thumbnail_id', true );
			if ( $thumb_id ) {
				$thumb_url = wp_get_attachment_image_url( $thumb_id, 'thumbnail' );
				if ( $thumb_url ) {
					$thumb_html = '<img class="bs-mega-thumb" src="' . esc_url( $thumb_url ) . '" alt="' . esc_attr( $item->title ) . '" loading="lazy" />';
				}
			}
		}

		$output .= '<a href="' . $url . '" class="bs-menu-link">';
		if ( 0 === $depth ) {
			$output .= bs_get_menu_icon_svg( $item->title );
		} elseif ( $thumb_html ) {
			$output .= $thumb_html;
		}
		$output .= '<span>' . esc_html( $item->title ) . '</span>';
		if ( 0 === $depth && $is_sale ) {
			$output .= '<span class="bs-sale-badge">' . esc_html__( 'آف', 'boutique-saghar' ) . '</span>';
		}
		$output .= '</a>';
	}

	public function end_el( &$output, $data_object, $depth = 0, $args = null ) {
		$output .= '</li>';
	}
}

/**
 * Fallback Megamenu matching exact requested RTL order:
 * مد و پوشاک | چاپ روی لباس | هنر های دستی | فروش ویژه
 * Used before the admin assigns a custom menu in Appearance -> Menus.
 *
 * @param bool $mobile Whether rendering inside the mobile drawer.
 */
function bs_render_default_megamenu( $mobile = false ) {
	$shop_url = class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );

	$items = array(
		array(
			'slug'  => 'women',
			'title' => 'مد و پوشاک',
			'url'   => $shop_url,
			'subs'  => array(
				array( 'شومیز', 'shoumiz' ),
				array( 'بلوز', 'blouse' ),
				array( 'تاپ و کراپ', 'top' ),
				array( 'تیشرت', 'tshirt' ),
				array( 'کت و پالتو', 'jacket' ),
				array( 'جین و شلوار', 'jeans' ),
				array( 'هودی و سویشرت', 'hoodie' ),
				array( 'اکسسوری بانوان', 'accessories' ),
				array( 'بدلیجات بانوان', 'jewelry' ),
				array( 'لباس زیر و خواب', 'lingerie' ),
			),
		),
		array(
			'slug'  => 'printing',
			'title' => 'چاپ روی لباس',
			'url'   => add_query_arg( 'product_cat', 'printing', $shop_url ),
			'subs'  => array(
				array( 'چاپ تیشرت سفارشی', 'custom-tshirt' ),
				array( 'چاپ هودی و سویشرت', 'custom-hoodie' ),
				array( 'چاپ شومیز و مانتو', 'custom-shirt' ),
				array( 'چاپ کیف پارچه‌ای و توت‌بگ', 'custom-totebag' ),
			),
		),
		array(
			'slug'  => 'handcrafts',
			'title' => 'هنر های دستی',
			'url'   => add_query_arg( 'product_cat', 'handcrafts', $shop_url ),
			'subs'  => array(
				array( 'البسه نقاشی با دست', 'painted-apparel' ),
				array( 'تابلو های گلدوزی', 'embroidered-frames' ),
				array( 'کوسن', 'cushions' ),
				array( 'اکسسوری دست بافت', 'knitted-accessories' ),
			),
		),
		array(
			'slug'  => 'sale',
			'title' => 'فروش ویژه',
			'url'   => add_query_arg( 'on_sale', '1', $shop_url ),
			'sale'  => true,
			'subs'  => array(),
		),
		array(
			'slug'  => 'virtual-try-on',
			'title' => 'پرو مجازی',
			'url'   => esc_url( bs_get_option( 'virtual_try_on_url', home_url( '/virtual-try-on/' ) ) ),
			'subs'  => array(),
		),
	);

	echo '<ul class="' . esc_attr( $mobile ? 'bs-mobile-menu-list' : 'bs-menu-list' ) . '">';
	foreach ( $items as $item ) {
		$has_sub = ! empty( $item['subs'] );
		$cls     = 'bs-menu-item' . ( $has_sub ? ' has-megamenu' : '' ) . ( ! empty( $item['sale'] ) ? ' is-sale' : '' );
		echo '<li class="' . esc_attr( $cls ) . '">';
		echo '<a href="' . esc_url( $item['url'] ) . '" class="bs-menu-link">';
		echo bs_get_menu_icon_svg( $item['title'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		echo '<span>' . esc_html( $item['title'] ) . '</span>';
		if ( ! empty( $item['sale'] ) ) {
			echo '<span class="bs-sale-badge">آف</span>';
		}
		echo '</a>';

		if ( $has_sub ) {
			if ( $mobile ) {
				echo '<ul class="bs-mobile-sub">';
				foreach ( $item['subs'] as $sub ) {
					$sub_url = add_query_arg( 'product_cat', $sub[1], $shop_url );
					echo '<li><a href="' . esc_url( $sub_url ) . '">' . esc_html( $sub[0] ) . '</a></li>';
				}
				echo '</ul>';
			} else {
				echo '<div class="bs-megamenu-panel smoked-glass-panel"><div class="bs-megamenu-grid">';
				foreach ( $item['subs'] as $sub ) {
					$sub_url = add_query_arg( 'product_cat', $sub[1], $shop_url );
					echo '<a href="' . esc_url( $sub_url ) . '" class="bs-mega-item smoked-glass-item"><span>' . esc_html( $sub[0] ) . '</span></a>';
				}
				echo '</div></div>';
			}
		}
		echo '</li>';
	}
	echo '</ul>';
}

/**
 * Crisp inline SVG icons matching top-level RTL navigation items.
 *
 * @param string $title Menu item label.
 * @return string
 */
function bs_get_menu_icon_svg( $title ) {
	if ( mb_strpos( $title, 'مد' ) !== false ) {
		return '<svg class="bs-nav-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>';
	}
	if ( mb_strpos( $title, 'چاپ' ) !== false ) {
		return '<svg class="bs-nav-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>';
	}
	if ( mb_strpos( $title, 'هنر' ) !== false ) {
		return '<svg class="bs-nav-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>';
	}
	if ( mb_strpos( $title, 'فروش' ) !== false ) {
		return '<svg class="bs-nav-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>';
	}
	if ( mb_strpos( $title, 'پرو' ) !== false ) {
		return '<svg class="bs-nav-ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>';
	}
	return '';
}
