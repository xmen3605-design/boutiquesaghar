<?php
/**
 * WordPress Customizer Live Controls (Blur, Accent Color, Footer Copyright)
 *
 * @package Boutique_Saghar
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function bs_customize_register( $wp_customize ) {
	$wp_customize->add_section(
		'bs_appearance_section',
		array(
			'title'    => __( 'ظاهر شیشه‌ای بوتیک ساغر', 'boutique-saghar' ),
			'priority' => 30,
		)
	);

	// Backdrop blur slider
	$wp_customize->add_setting(
		'bs_backdrop_blur',
		array(
			'default'           => 3,
			'sanitize_callback' => 'absint',
		)
	);
	$wp_customize->add_control(
		'bs_backdrop_blur',
		array(
			'label'       => __( 'شدت تاری پس‌زمینه (px)', 'boutique-saghar' ),
			'section'     => 'bs_appearance_section',
			'type'        => 'range',
			'input_attrs' => array(
				'min'  => 0,
				'max'  => 20,
				'step' => 1,
			),
		)
	);

	// Accent Color
	$wp_customize->add_setting(
		'bs_accent_color',
		array(
			'default'           => '#be123c',
			'sanitize_callback' => 'sanitize_hex_color',
		)
	);
	$wp_customize->add_control(
		new WP_Customize_Color_Control(
			$wp_customize,
			'bs_accent_color',
			array(
				'label'   => __( 'رنگ نشانگر فروش ویژه', 'boutique-saghar' ),
				'section' => 'bs_appearance_section',
			)
		)
	);

	// Footer Copyright
	$wp_customize->add_setting(
		'bs_footer_copyright',
		array(
			'default'           => '© تمامی حقوق مادی و معنوی متعلق به بوتیک ساغر است.',
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'bs_footer_copyright',
		array(
			'label'   => __( 'متن کپی‌رایت فوتر', 'boutique-saghar' ),
			'section' => 'bs_appearance_section',
			'type'    => 'text',
		)
	);
}
add_action( 'customize_register', 'bs_customize_register' );
