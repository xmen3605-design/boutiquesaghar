<?php
/**
 * Footer Template (Dynamic WP Options, Trust Seals, Contact Modal)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$bs_footer_desc = bs_get_option( 'footer_description', 'بوتیک آنلاین ساغر با کالکشن‌های لوکس پوشاک، چاپ سفارشی، هنرهای دستی، پرداخت امن و ارسال سریع به سراسر کشور.' );
$bs_phone       = bs_get_option( 'contact_phone', '09213989191' );
$bs_address     = bs_get_option( 'contact_address', 'کرج، خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر' );
$bs_hours       = bs_get_option( 'working_hours', 'همه‌روزه از ۱۰:۰۰ تا ۲۱:۳۰' );
$bs_enamad_url  = bs_get_option( 'enamad_code', '' );
$bs_samandehi   = bs_get_option( 'samandehi_code', '' );
$bs_copyright   = get_theme_mod( 'bs_footer_copyright', '© تمامی حقوق مادی و معنوی متعلق به بوتیک ساغر است.' );
?>
			</main><!-- #main-content -->

			<footer class="bs-footer" role="contentinfo">
				<div class="bs-footer-grid">
					<div class="bs-footer-col">
						<h4 class="bs-footer-brand"><?php echo esc_html( get_bloginfo( 'name' ) ?: 'BOUTIQUE SAGHAR' ); ?></h4>
						<p class="bs-footer-text"><?php echo esc_html( $bs_footer_desc ); ?></p>
					</div>

					<div class="bs-footer-col">
						<h5><?php esc_html_e( 'خدمات مشتریان', 'boutique-saghar' ); ?></h5>
						<?php
						if ( has_nav_menu( 'footer_col_1' ) ) {
							wp_nav_menu(
								array(
									'theme_location' => 'footer_col_1',
									'container'      => false,
									'menu_class'     => 'bs-footer-links',
									'depth'          => 1,
								)
							);
						} else {
							?>
							<ul class="bs-footer-links">
								<li><a href="<?php echo esc_url( class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/' ) ); ?>"><?php esc_html_e( 'پیگیری سفارش و حساب کاربری', 'boutique-saghar' ); ?></a></li>
								<li><button type="button" class="bs-link-btn" onclick="document.getElementById('bs-contact-modal').hidden=false;"><?php esc_html_e( 'شعبه حضوری و گالری کرج', 'boutique-saghar' ); ?></button></li>
							</ul>
							<?php
						}
						?>
					</div>

					<div class="bs-footer-col">
						<h5><?php esc_html_e( 'دسته‌بندی‌های ویژه', 'boutique-saghar' ); ?></h5>
						<?php
						if ( has_nav_menu( 'footer_col_2' ) ) {
							wp_nav_menu(
								array(
									'theme_location' => 'footer_col_2',
									'container'      => false,
									'menu_class'     => 'bs-footer-links',
									'depth'          => 1,
								)
							);
						} else {
							$shop_url = class_exists( 'WooCommerce' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
							?>
							<ul class="bs-footer-links">
								<li><a href="<?php echo esc_url( $shop_url ); ?>"><?php esc_html_e( 'مد و پوشاک', 'boutique-saghar' ); ?></a></li>
								<li><a href="<?php echo esc_url( add_query_arg( 'product_cat', 'printing', $shop_url ) ); ?>"><?php esc_html_e( 'چاپ روی لباس', 'boutique-saghar' ); ?></a></li>
								<li><a href="<?php echo esc_url( add_query_arg( 'product_cat', 'handcrafts', $shop_url ) ); ?>"><?php esc_html_e( 'هنر های دستی', 'boutique-saghar' ); ?></a></li>
								<li><a href="<?php echo esc_url( add_query_arg( 'on_sale', '1', $shop_url ) ); ?>"><?php esc_html_e( 'فروش ویژه', 'boutique-saghar' ); ?></a></li>
							</ul>
							<?php
						}
						?>
					</div>

					<div class="bs-footer-col">
						<h5><?php esc_html_e( 'نمادهای اعتماد الکترونیکی', 'boutique-saghar' ); ?></h5>
						<div class="bs-seals">
							<div class="bs-seal glass">
								<?php if ( ! empty( $bs_enamad_url ) ) : ?>
									<?php echo wp_kses_post( $bs_enamad_url ); ?>
								<?php else : ?>
									<span class="bs-seal-ico">🛡️</span>
									<strong>E-NAMAD</strong>
									<small>★★★★★</small>
								<?php endif; ?>
							</div>
							<div class="bs-seal glass">
								<?php if ( ! empty( $bs_samandehi ) ) : ?>
									<?php echo wp_kses_post( $bs_samandehi ); ?>
								<?php else : ?>
									<span class="bs-seal-ico">📝</span>
									<strong>SAMANDEHI</strong>
									<small>APPROVED</small>
								<?php endif; ?>
							</div>
						</div>
					</div>
				</div>

				<?php if ( is_active_sidebar( 'footer-widgets' ) ) : ?>
					<div class="bs-footer-widgets">
						<?php dynamic_sidebar( 'footer-widgets' ); ?>
					</div>
				<?php endif; ?>

				<div class="bs-footer-bottom">
					<p><?php echo esc_html( $bs_copyright ); ?></p>
				</div>
			</footer>

		</div><!-- .bs-frame -->
	</div><!-- .bs-container -->
</div><!-- .bs-shell -->

<!-- Contact & Karaj Gallery Modal -->
<div class="bs-modal-backdrop" id="bs-contact-modal" hidden role="dialog" aria-modal="true" aria-labelledby="bs-contact-title">
	<div class="bs-modal glass-surface">
		<div class="bs-modal-head">
			<h3 id="bs-contact-title"><?php esc_html_e( 'تماس با ما و شعب حضوری', 'boutique-saghar' ); ?></h3>
			<button type="button" class="bs-icon-btn" onclick="document.getElementById('bs-contact-modal').hidden=true;" aria-label="<?php esc_attr_e( 'بستن', 'boutique-saghar' ); ?>">✕</button>
		</div>
		<div class="bs-modal-body">
			<p><strong><?php esc_html_e( 'نشانی گالری:', 'boutique-saghar' ); ?></strong> <?php echo esc_html( $bs_address ); ?></p>
			<p><strong><?php esc_html_e( 'شماره تماس:', 'boutique-saghar' ); ?></strong> <a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $bs_phone ) ); ?>" dir="ltr"><?php echo esc_html( $bs_phone ); ?></a></p>
			<p><strong><?php esc_html_e( 'ساعات کاری:', 'boutique-saghar' ); ?></strong> <?php echo esc_html( $bs_hours ); ?></p>
		</div>
	</div>
</div>

<!-- Restock Alert Modal ("به من اطلاع بده") -->
<div class="bs-modal-backdrop" id="bs-notify-modal" hidden role="dialog" aria-modal="true">
	<div class="bs-modal glass-surface">
		<div class="bs-modal-head">
			<h3><?php esc_html_e( 'اطلاع‌رسانی موجود شدن کالا', 'boutique-saghar' ); ?></h3>
			<button type="button" class="bs-icon-btn" onclick="document.getElementById('bs-notify-modal').hidden=true;">✕</button>
		</div>
		<form id="bs-notify-form" class="bs-modal-body">
			<input type="hidden" name="product_id" id="bs-notify-product-id" value="" />
			<p id="bs-notify-product-name" class="bs-muted"></p>
			<input type="email" name="email" id="bs-notify-email" placeholder="<?php esc_attr_e( 'ایمیل خود را وارد کنید...', 'boutique-saghar' ); ?>" required />
			<button type="submit" class="bs-btn bs-btn-primary bs-btn-block"><?php esc_html_e( 'ثبت درخواست اطلاع‌رسانی', 'boutique-saghar' ); ?></button>
			<p id="bs-notify-feedback" class="bs-feedback" hidden></p>
		</form>
	</div>
</div>

<?php wp_footer(); ?>
</body>
</html>
