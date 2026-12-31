<?php
/**
 * Header Template (RTL, Frosted Glass, Megamenu, AJAX Live Search, WooCommerce Cart)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$bs_phone   = bs_get_option( 'contact_phone', '09213989191' );
$bs_address = bs_get_option( 'contact_address', 'کرج، خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر' );
$cart_count = ( class_exists( 'WooCommerce' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
$cart_url   = class_exists( 'WooCommerce' ) ? wc_get_cart_url() : home_url( '/cart/' );
$acct_url   = class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'myaccount' ) : wp_login_url();
$bs_default_theme = ( 'dark' === bs_get_option( 'default_theme', 'light' ) ) ? 'dark' : 'light';
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?> dir="rtl" data-theme="<?php echo esc_attr( $bs_default_theme ); ?>">
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<script>(function(){try{var t=localStorage.getItem('bs-saghar-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();</script>
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bs-body' ); ?>>
<?php wp_body_open(); ?>

<!-- Fixed Scandinavian Living Room Blurred Backdrop (Configurable in WP Admin) -->
<div class="vf-room" aria-hidden="true"></div>

<div id="boutique-scroll-shell" class="bs-shell">
	<div class="bs-container">
		<div class="glass-surface bs-frame">

			<header class="bs-header smoked-glass" role="banner">
				<div class="bs-header-inner">

					<!-- Right: Mobile Menu Trigger + Site Logo (Clicks navigate to Home) -->
					<div class="bs-brand-wrap">
						<button type="button" class="bs-icon-btn bs-mobile-toggle" id="bs-mobile-menu-open" aria-label="<?php esc_attr_e( 'باز کردن منو', 'boutique-saghar' ); ?>">
							<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
						</button>

						<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="bs-logo" title="<?php bloginfo( 'name' ); ?>">
							<?php if ( has_custom_logo() ) : ?>
								<?php the_custom_logo(); ?>
							<?php else : ?>
								<span class="bs-logo-top">
									<span class="bs-logo-accent">BOUTIQUE</span>
									<span class="bs-logo-main">SAGHAR</span>
								</span>
								<span class="bs-logo-line"></span>
								<span class="bs-logo-sub"><?php echo esc_html( get_bloginfo( 'name' ) ?: 'بوتیک تخصصی ساغر' ); ?></span>
							<?php endif; ?>
						</a>
					</div>

					<!-- Center: Desktop Main Nav (RTL: مد و پوشاک | چاپ روی لباس | هنر های دستی | فروش ویژه) -->
					<nav class="bs-nav" role="navigation" aria-label="<?php esc_attr_e( 'ناوبری اصلی', 'boutique-saghar' ); ?>">
						<?php
						if ( has_nav_menu( 'primary' ) ) {
							wp_nav_menu(
								array(
									'theme_location' => 'primary',
									'container'      => false,
									'menu_class'     => 'bs-menu-list',
									'walker'         => new BS_Megamenu_Walker(),
									'depth'          => 3,
								)
							);
						} else {
							bs_render_default_megamenu();
						}
						?>
					</nav>

					<!-- Left: Live Search + Contact + Cart + Account -->
					<div class="bs-actions">
						<div class="bs-search-box" id="bs-search-wrap">
							<form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="bs-search-form">
								<input
									type="search"
									id="bs-live-search-input"
									name="s"
									value="<?php echo esc_attr( get_search_query() ); ?>"
									placeholder="<?php esc_attr_e( 'جستجوی کالا، دسته‌بندی...', 'boutique-saghar' ); ?>"
									autocomplete="off"
								/>
								<?php if ( class_exists( 'WooCommerce' ) ) : ?>
									<input type="hidden" name="post_type" value="product" />
								<?php endif; ?>
								<svg class="bs-search-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
							</form>
							<div class="bs-search-results glass-surface" id="bs-live-search-results" hidden></div>
						</div>

						<button type="button" class="bs-icon-btn bs-theme-toggle" id="bs-theme-toggle" title="<?php esc_attr_e( 'تغییر نمای روشن و تیره', 'boutique-saghar' ); ?>" aria-label="<?php esc_attr_e( 'تغییر نمای روشن و تیره', 'boutique-saghar' ); ?>">
							<svg class="bs-ico-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
							<svg class="bs-ico-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
						</button>

						<button type="button" class="bs-icon-btn" id="bs-contact-open" title="<?php esc_attr_e( 'تماس با ما و آدرس', 'boutique-saghar' ); ?>" aria-label="<?php esc_attr_e( 'تماس با ما', 'boutique-saghar' ); ?>">
							<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
						</button>

						<a href="<?php echo esc_url( $cart_url ); ?>" class="bs-icon-btn bs-cart-btn" title="<?php esc_attr_e( 'سبد خرید', 'boutique-saghar' ); ?>" aria-label="<?php esc_attr_e( 'سبد خرید', 'boutique-saghar' ); ?>">
							<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
							<span class="bs-cart-count" id="bs-header-cart-count"><?php echo esc_html( $cart_count ); ?></span>
						</a>

						<a href="<?php echo esc_url( $acct_url ); ?>" class="bs-icon-btn" title="<?php esc_attr_e( 'حساب کاربری', 'boutique-saghar' ); ?>" aria-label="<?php esc_attr_e( 'حساب کاربری', 'boutique-saghar' ); ?>">
							<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
						</a>
					</div>

				</div>
			</header>

			<!-- Responsive Mobile Slide-Out Drawer -->
			<div class="bs-drawer-backdrop" id="bs-mobile-drawer" hidden aria-modal="true" role="dialog">
				<div class="bs-drawer glass-surface">
					<div class="bs-drawer-head">
						<strong><?php bloginfo( 'name' ); ?></strong>
						<button type="button" class="bs-icon-btn" id="bs-mobile-menu-close" aria-label="<?php esc_attr_e( 'بستن منو', 'boutique-saghar' ); ?>">✕</button>
					</div>

					<form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="bs-drawer-search">
						<input type="search" name="s" placeholder="<?php esc_attr_e( 'جستجوی محصول...', 'boutique-saghar' ); ?>" />
						<?php if ( class_exists( 'WooCommerce' ) ) : ?>
							<input type="hidden" name="post_type" value="product" />
						<?php endif; ?>
					</form>

					<div class="bs-drawer-nav">
						<?php
						if ( has_nav_menu( 'primary' ) ) {
							wp_nav_menu(
								array(
									'theme_location' => 'primary',
									'container'      => false,
									'menu_class'     => 'bs-mobile-menu-list',
									'depth'          => 3,
								)
							);
						} else {
							bs_render_default_megamenu( true );
						}
						?>
					</div>

					<div class="bs-drawer-foot">
						<p><?php echo esc_html( $bs_address ); ?></p>
						<a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $bs_phone ) ); ?>" class="bs-btn bs-btn-primary">
							<?php echo esc_html( $bs_phone ); ?>
						</a>
					</div>
				</div>
			</div>

			<main id="main-content" class="bs-main">
