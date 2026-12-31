<?php
/**
 * WordPress Admin Theme Settings Page (پیشخوان -> تنظیمات بوتیک ساغر)
 * Fully dynamic management of backdrop, Amazing Offers, footer seals, contact info & restock alerts.
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function bs_add_admin_menu() {
	add_menu_page(
		__( 'تنظیمات بوتیک ساغر', 'boutique-saghar' ),
		__( 'بوتیک ساغر', 'boutique-saghar' ),
		'manage_options',
		'boutique-saghar-settings',
		'bs_render_admin_settings_page',
		'dashicons-store',
		58
	);
}
add_action( 'admin_menu', 'bs_add_admin_menu' );

function bs_register_theme_settings() {
	register_setting( 'bs_theme_options_group', 'bs_theme_options', 'bs_sanitize_theme_options' );
}
add_action( 'admin_init', 'bs_register_theme_settings' );

function bs_sanitize_theme_options( $input ) {
	$clean = array();
	$clean['backdrop_url']         = isset( $input['backdrop_url'] ) ? esc_url_raw( $input['backdrop_url'] ) : '';
	$clean['default_theme']        = ( isset( $input['default_theme'] ) && 'dark' === $input['default_theme'] ) ? 'dark' : 'light';
	$clean['virtual_try_on_url']   = isset( $input['virtual_try_on_url'] ) ? esc_url_raw( $input['virtual_try_on_url'] ) : '';
	$clean['show_amazing_offers']  = ! empty( $input['show_amazing_offers'] ) ? 1 : 0;
	$clean['amazing_offers_title'] = isset( $input['amazing_offers_title'] ) ? sanitize_text_field( $input['amazing_offers_title'] ) : '';
	$clean['amazing_offers_limit'] = isset( $input['amazing_offers_limit'] ) ? max( 1, min( 24, absint( $input['amazing_offers_limit'] ) ) ) : 6;
	$clean['contact_phone']        = isset( $input['contact_phone'] ) ? sanitize_text_field( $input['contact_phone'] ) : '';
	$clean['contact_address']      = isset( $input['contact_address'] ) ? sanitize_text_field( $input['contact_address'] ) : '';
	$clean['working_hours']        = isset( $input['working_hours'] ) ? sanitize_text_field( $input['working_hours'] ) : '';
	$clean['footer_description']   = isset( $input['footer_description'] ) ? sanitize_textarea_field( $input['footer_description'] ) : '';
	$clean['enamad_code']          = isset( $input['enamad_code'] ) ? wp_kses_post( $input['enamad_code'] ) : '';
	$clean['samandehi_code']       = isset( $input['samandehi_code'] ) ? wp_kses_post( $input['samandehi_code'] ) : '';
	return $clean;
}

function bs_enqueue_admin_media( $hook ) {
	if ( 'toplevel_page_boutique-saghar-settings' === $hook ) {
		wp_enqueue_media();
	}
}
add_action( 'admin_enqueue_scripts', 'bs_enqueue_admin_media' );

function bs_render_admin_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	// Mark restock alert as notified if admin clicks button
	if ( isset( $_POST['bs_mark_notified_id'], $_POST['_wpnonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ), 'bs_admin_alert_action' ) ) {
		$alert_id = sanitize_text_field( wp_unslash( $_POST['bs_mark_notified_id'] ) );
		$alerts   = get_option( 'bs_restock_alerts', array() );
		if ( is_array( $alerts ) ) {
			foreach ( $alerts as &$a ) {
				if ( isset( $a['id'] ) && $a['id'] === $alert_id ) {
					$a['notified'] = 1;
				}
			}
			unset( $a );
			update_option( 'bs_restock_alerts', $alerts );
		}
	}

	$opts   = get_option( 'bs_theme_options', array() );
	$alerts = get_option( 'bs_restock_alerts', array() );
	?>
	<div class="wrap" dir="rtl">
		<h1><?php esc_html_e( 'مدیریت پوسته وردپرسی بوتیک ساغر (WooCommerce + Gutenberg)', 'boutique-saghar' ); ?></h1>
		<p><?php esc_html_e( 'تمامی بخش‌های سایت بدون نیاز به المنتور از این صفحه، سفارشی‌ساز (Customizer) و ویرایشگر بلوک گوتنبرگ قابل مدیریت هستند.', 'boutique-saghar' ); ?></p>

		<form method="post" action="options.php" style="max-width:920px;background:#fff;padding:24px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.05);">
			<?php settings_fields( 'bs_theme_options_group' ); ?>

			<h2><?php esc_html_e( '۱. ظاهر و پس‌زمینه شیشه‌ای', 'boutique-saghar' ); ?></h2>
			<table class="form-table">
				<tr>
					<th scope="row"><label for="bs_backdrop_url"><?php esc_html_e( 'تصویر پس‌زمینه مات سایت', 'boutique-saghar' ); ?></label></th>
					<td>
						<input type="url" id="bs_backdrop_url" name="bs_theme_options[backdrop_url]" value="<?php echo esc_attr( $opts['backdrop_url'] ?? '' ); ?>" class="regular-text" />
						<button type="button" class="button" id="bs-upload-backdrop"><?php esc_html_e( 'انتخاب از رسانه وردپرس', 'boutique-saghar' ); ?></button>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_default_theme"><?php esc_html_e( 'حالت پیش‌فرض نمایش سایت', 'boutique-saghar' ); ?></label></th>
					<td>
						<select id="bs_default_theme" name="bs_theme_options[default_theme]">
							<option value="light" <?php selected( ( $opts['default_theme'] ?? 'light' ), 'light' ); ?>><?php esc_html_e( 'حالت روشن (Light)', 'boutique-saghar' ); ?></option>
							<option value="dark" <?php selected( ( $opts['default_theme'] ?? 'light' ), 'dark' ); ?>><?php esc_html_e( 'حالت تیره (Dark)', 'boutique-saghar' ); ?></option>
						</select>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_vto_url"><?php esc_html_e( 'آدرس برگه «پرو مجازی» (منوی اصلی)', 'boutique-saghar' ); ?></label></th>
					<td>
						<input type="url" id="bs_vto_url" name="bs_theme_options[virtual_try_on_url]" value="<?php echo esc_attr( $opts['virtual_try_on_url'] ?? home_url( '/virtual-try-on/' ) ); ?>" class="regular-text" />
						<p class="description"><?php esc_html_e( 'یک برگه بسازید و قالب «پرو مجازی» را انتخاب کنید، سپس آدرس آن را اینجا وارد کنید.', 'boutique-saghar' ); ?></p>
					</td>
				</tr>
			</table>

			<h2><?php esc_html_e( '۲. بخش پیشنهادهای شگفت‌انگیز صفحه اصلی', 'boutique-saghar' ); ?></h2>
			<table class="form-table">
				<tr>
					<th scope="row"><?php esc_html_e( 'فعال بودن پیشنهاد شگفت‌انگیز', 'boutique-saghar' ); ?></th>
					<td><label><input type="checkbox" name="bs_theme_options[show_amazing_offers]" value="1" <?php checked( ! isset( $opts['show_amazing_offers'] ) || ! empty( $opts['show_amazing_offers'] ) ); ?> /> <?php esc_html_e( 'نمایش در صفحه اصلی', 'boutique-saghar' ); ?></label></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_amazing_title"><?php esc_html_e( 'عنوان بخش', 'boutique-saghar' ); ?></label></th>
					<td><input type="text" id="bs_amazing_title" name="bs_theme_options[amazing_offers_title]" value="<?php echo esc_attr( $opts['amazing_offers_title'] ?? 'پیشنهادهای شگفت‌انگیز امروز' ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_amazing_limit"><?php esc_html_e( 'تعداد محصولات نمایش داده شده', 'boutique-saghar' ); ?></label></th>
					<td><input type="number" id="bs_amazing_limit" name="bs_theme_options[amazing_offers_limit]" min="1" max="24" value="<?php echo esc_attr( $opts['amazing_offers_limit'] ?? 6 ); ?>" /></td>
				</tr>
			</table>

			<h2><?php esc_html_e( '۳. اطلاعات تماس و فوتر', 'boutique-saghar' ); ?></h2>
			<table class="form-table">
				<tr>
					<th scope="row"><label for="bs_phone"><?php esc_html_e( 'شماره تماس', 'boutique-saghar' ); ?></label></th>
					<td><input type="text" id="bs_phone" name="bs_theme_options[contact_phone]" value="<?php echo esc_attr( $opts['contact_phone'] ?? '09213989191' ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_address"><?php esc_html_e( 'نشانی گالری / فروشگاه', 'boutique-saghar' ); ?></label></th>
					<td><input type="text" id="bs_address" name="bs_theme_options[contact_address]" value="<?php echo esc_attr( $opts['contact_address'] ?? 'کرج، خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر' ); ?>" class="large-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_hours"><?php esc_html_e( 'ساعات کاری', 'boutique-saghar' ); ?></label></th>
					<td><input type="text" id="bs_hours" name="bs_theme_options[working_hours]" value="<?php echo esc_attr( $opts['working_hours'] ?? 'همه‌روزه از ۱۰:۰۰ تا ۲۱:۳۰' ); ?>" class="regular-text" /></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_footer_desc"><?php esc_html_e( 'معرفی کوتاه فوتر', 'boutique-saghar' ); ?></label></th>
					<td><textarea id="bs_footer_desc" name="bs_theme_options[footer_description]" rows="3" class="large-text"><?php echo esc_textarea( $opts['footer_description'] ?? '' ); ?></textarea></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_enamad"><?php esc_html_e( 'کد HTML اینماد', 'boutique-saghar' ); ?></label></th>
					<td><textarea id="bs_enamad" name="bs_theme_options[enamad_code]" rows="3" class="large-text"><?php echo esc_textarea( $opts['enamad_code'] ?? '' ); ?></textarea></td>
				</tr>
				<tr>
					<th scope="row"><label for="bs_samandehi"><?php esc_html_e( 'کد HTML ساماندهی', 'boutique-saghar' ); ?></label></th>
					<td><textarea id="bs_samandehi" name="bs_theme_options[samandehi_code]" rows="3" class="large-text"><?php echo esc_textarea( $opts['samandehi_code'] ?? '' ); ?></textarea></td>
				</tr>
			</table>

			<?php submit_button( __( 'ذخیره تنظیمات بوتیک ساغر', 'boutique-saghar' ) ); ?>
		</form>

		<div style="max-width:920px;background:#fff;padding:24px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.05);margin-top:24px;">
			<h2><?php esc_html_e( 'لیست درخواست‌های «به من اطلاع بده» (موجودی انبار)', 'boutique-saghar' ); ?></h2>
			<?php if ( empty( $alerts ) ) : ?>
				<p><?php esc_html_e( 'هنوز درخواستی ثبت نشده است.', 'boutique-saghar' ); ?></p>
			<?php else : ?>
				<table class="widefat striped">
					<thead>
						<tr>
							<th><?php esc_html_e( 'محصول', 'boutique-saghar' ); ?></th>
							<th><?php esc_html_e( 'ایمیل مشتری', 'boutique-saghar' ); ?></th>
							<th><?php esc_html_e( 'تاریخ ثبت', 'boutique-saghar' ); ?></th>
							<th><?php esc_html_e( 'وضعیت', 'boutique-saghar' ); ?></th>
						</tr>
					</thead>
					<tbody>
						<?php foreach ( array_reverse( $alerts ) as $alert ) : ?>
							<tr>
								<td><?php echo esc_html( $alert['product_name'] ?? '' ); ?></td>
								<td><?php echo esc_html( $alert['email'] ?? '' ); ?></td>
								<td><?php echo esc_html( $alert['created_at'] ?? '' ); ?></td>
								<td>
									<?php if ( ! empty( $alert['notified'] ) ) : ?>
										<span style="color:#047857;font-weight:700;"><?php esc_html_e( 'اطلاع‌رسانی شد', 'boutique-saghar' ); ?></span>
									<?php else : ?>
										<form method="post" style="display:inline;">
											<?php wp_nonce_field( 'bs_admin_alert_action' ); ?>
											<input type="hidden" name="bs_mark_notified_id" value="<?php echo esc_attr( $alert['id'] ?? '' ); ?>" />
											<button type="submit" class="button button-small"><?php esc_html_e( 'علامت‌گذاری ارسال شد', 'boutique-saghar' ); ?></button>
										</form>
									<?php endif; ?>
								</td>
							</tr>
						<?php endforeach; ?>
					</tbody>
				</table>
			<?php endif; ?>
		</div>
	</div>

	<script>
	jQuery(function($){
		$('#bs-upload-backdrop').on('click', function(e){
			e.preventDefault();
			var frame = wp.media({ title: 'انتخاب تصویر پس‌زمینه', multiple: false, library: { type: 'image' } });
			frame.on('select', function(){
				var url = frame.state().get('selection').first().toJSON().url;
				$('#bs_backdrop_url').val(url);
			});
			frame.open();
		});
	});
	</script>
	<?php
}
