<?php
/**
 * Plugin Name:       Spadecraft Accessibility
 * Description:       A reading-options button for your visitors: quick profiles (Low vision, Dyslexia, Motion, Focus), high contrast, readable font, text spacing, underline links, reading guide, left-align, pause motion and text size. No tracking, no cookies, no outside calls.
 * Version:           1.0.5
 * Requires at least: 5.8
 * Requires PHP:      7.4
 * Author:            Teevee the Marketer at Rockstar.Marketing
 * Author URI:        https://rockstar.marketing/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       spadecraft-accessibility
 *
 * How it is built (safe by design):
 * - Front end: one CSS file, one small inline script in <head> (fixed code, no settings in it), one JS file. The settings are passed
 *   with wp_json_encode and checked again in the browser. Visitor choices live only in the visitor's browser (localStorage "sca").
 * - No AJAX, no REST routes, no front-end forms, no database writes from visitors, no cookies, no remote requests (the font ships inside).
 * - Settings page: Tools > Accessibility, admins only (manage_options), saved through the WordPress Settings API (nonce + capability
 *   checked by WordPress), every field sanitized in spadecraft_accessibility_sanitize().
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'SPADECRAFT_ACCESSIBILITY_VER', '1.0.4' );
define( 'SPADECRAFT_ACCESSIBILITY_URL', plugin_dir_url( __FILE__ ) );
define( 'SPADECRAFT_ACCESSIBILITY_SITE', 'https://rockstar.marketing/' );
define( 'SPADECRAFT_ACCESSIBILITY_REVIEW', 'https://share.google/ggApR41ZyBBp19paq' );

/** Defaults for every setting. */
function spadecraft_accessibility_defaults() {
	return array(
		'on'        => 1,
		'side'      => 'left',
		'color'     => '#1B1A17',
		'offset'    => 0,
		'statement' => '',
		'skip'      => 1,
		'focus'     => 1,
	);
}

/** Saved settings merged over the defaults, always clean. */
function spadecraft_accessibility_opts() {
	$saved = get_option( 'spadecraft_accessibility', array() );
	return spadecraft_accessibility_sanitize( is_array( $saved ) ? array_merge( spadecraft_accessibility_defaults(), $saved ) : spadecraft_accessibility_defaults() );
}

/** Sanitize everything that comes in from the settings form. */
function spadecraft_accessibility_sanitize( $in ) {
	$d   = spadecraft_accessibility_defaults();
	$in  = is_array( $in ) ? $in : array();
	$out = array();
	$out['on']        = empty( $in['on'] ) ? 0 : 1;
	$out['side']      = ( isset( $in['side'] ) && 'right' === $in['side'] ) ? 'right' : 'left';
	$c                = isset( $in['color'] ) ? sanitize_hex_color( (string) $in['color'] ) : '';
	$out['color']     = $c ? $c : $d['color'];
	$out['offset']    = isset( $in['offset'] ) ? min( 300, absint( $in['offset'] ) ) : 0;
	$u                = isset( $in['statement'] ) ? esc_url_raw( trim( (string) $in['statement'] ), array( 'http', 'https' ) ) : '';
	$out['statement'] = $u ? $u : '';
	$out['skip']      = empty( $in['skip'] ) ? 0 : 1;
	$out['focus']     = empty( $in['focus'] ) ? 0 : 1;
	return $out;
}

/** Where the button shows: public pages only. */
function spadecraft_accessibility_should_show() {
	if ( is_admin() || wp_doing_ajax() || is_feed() || is_embed() || ( function_exists( 'wp_is_json_request' ) && wp_is_json_request() ) ) {
		return false;
	}
	if ( function_exists( 'teevee_acc_on' ) ) {
		return false; // The Spadecraft Creative theme has this built in already; never show two buttons.
	}
	$o = spadecraft_accessibility_opts();
	return (bool) apply_filters( 'spadecraft_accessibility_show', ! empty( $o['on'] ) );
}

register_activation_hook( __FILE__, function () {
	add_option( 'spadecraft_accessibility', spadecraft_accessibility_defaults() );
} );

/* ---------- Front end ---------- */

// Early: put the visitor's saved choices on <html> before the page paints (no flash). Fixed code, no settings inside.
add_action( 'wp_head', function () {
	if ( ! spadecraft_accessibility_should_show() ) {
		return;
	}
	$f = __DIR__ . '/assets/early.js';
	if ( is_readable( $f ) ) {
		wp_print_inline_script_tag( (string) file_get_contents( $f ), array( 'id' => 'sca-early' ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- our own static file, printed through core.
	}
}, 1 );

add_action( 'wp_enqueue_scripts', function () {
	if ( ! spadecraft_accessibility_should_show() ) {
		return;
	}
	$o = spadecraft_accessibility_opts();
	wp_enqueue_style( 'sca-css', SPADECRAFT_ACCESSIBILITY_URL . 'assets/sca.css', array(), SPADECRAFT_ACCESSIBILITY_VER );
	wp_enqueue_script( 'sca', SPADECRAFT_ACCESSIBILITY_URL . 'assets/sca.js', array(), SPADECRAFT_ACCESSIBILITY_VER, true );
	$cfg = array(
		'side'      => $o['side'],
		'color'     => $o['color'],
		'offset'    => (int) $o['offset'],
		'statement' => $o['statement'],
		'skip'      => (int) $o['skip'],
		'focus'     => (int) $o['focus'],
	);
	wp_add_inline_script( 'sca', 'window.SCA_CFG=' . wp_json_encode( $cfg ) . ';', 'before' );
} );

/* ---------- Settings page ---------- */

// Brand colors on this plugin's settings page only.
add_action( 'admin_enqueue_scripts', function ( $hook ) {
	if ( 'tools_page_spadecraft-accessibility' !== $hook ) {
		return;
	}
	wp_register_style( 'sca-admin', false, array(), SPADECRAFT_ACCESSIBILITY_VER );
	wp_enqueue_style( 'sca-admin' );
	wp_add_inline_style( 'sca-admin', '.sca-wrap .sca-strip{display:flex;height:8px;border-radius:4px;overflow:hidden;max-width:640px;margin:14px 0 18px}.sca-wrap .sca-strip i{flex:1}.sca-wrap .sca-credit{max-width:640px;margin:28px 0 10px;padding:22px 24px;background:#1B1A17;color:#FBF6EC;border-radius:16px;text-align:center}.sca-wrap .sca-credit p{margin:0 0 14px;font:700 16px/1.45 Georgia,serif;color:#FBF6EC}.sca-wrap .sca-credit p span{color:#F4A6B7}.sca-wrap .sca-credit small{display:block;margin-top:4px;font:400 13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#d9d2c3}.sca-wrap .sca-credit a{display:inline-block;margin:4px;border-radius:22px;padding:9px 18px;font:700 14px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;text-decoration:none}.sca-wrap .sca-credit a.rv{background:#F2B632;color:#1B1A17}.sca-wrap .sca-credit a.rs{border:2px solid #FBF6EC;color:#FBF6EC;padding:7px 16px}.sca-wrap .sca-credit a:focus{outline:3px solid #F4A6B7;outline-offset:2px;box-shadow:none}' );
} );

add_action( 'admin_init', function () {
	register_setting(
		'spadecraft_accessibility',
		'spadecraft_accessibility',
		array(
			'type'              => 'array',
			'sanitize_callback' => 'spadecraft_accessibility_sanitize',
			'default'           => spadecraft_accessibility_defaults(),
		)
	);
} );

add_action( 'admin_menu', function () {
	add_management_page( __( 'Spadecraft Accessibility', 'spadecraft-accessibility' ), __( 'Accessibility', 'spadecraft-accessibility' ), 'manage_options', 'spadecraft-accessibility', 'spadecraft_accessibility_page' );
} );

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), function ( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'tools.php?page=spadecraft-accessibility' ) ) . '">' . esc_html__( 'Settings', 'spadecraft-accessibility' ) . '</a>' );
	return $links;
} );

// Credit links on the Plugins screen row.
add_filter( 'plugin_row_meta', function ( $meta, $file ) {
	if ( plugin_basename( __FILE__ ) === $file ) {
		$meta[] = '<a href="' . esc_url( SPADECRAFT_ACCESSIBILITY_REVIEW ) . '" target="_blank" rel="noopener">' . esc_html__( 'Leave a review', 'spadecraft-accessibility' ) . '</a>';
	}
	return $meta;
}, 10, 2 );

add_action( 'admin_notices', function () {
	if ( function_exists( 'teevee_acc_on' ) && current_user_can( 'manage_options' ) ) {
		echo '<div class="notice notice-info"><p>' . esc_html__( 'Spadecraft Accessibility: your theme already has the reading button built in, so this plugin stays quiet here.', 'spadecraft-accessibility' ) . '</p></div>';
	}
} );

function spadecraft_accessibility_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$o = spadecraft_accessibility_opts();
	$n = 'spadecraft_accessibility';
	?>
	<div class="wrap sca-wrap">
		<h1><?php esc_html_e( 'Spadecraft Accessibility', 'spadecraft-accessibility' ); ?></h1>
		<?php settings_errors(); // Tools pages do not print "Settings saved." on their own. ?>
		<div class="sca-strip" aria-hidden="true"><i style="background:#1F3A5F"></i><i style="background:#F2B632"></i><i style="background:#B9472F"></i><i style="background:#F4A6B7"></i><i style="background:#1B6B5F"></i><i style="background:#FFC93C"></i></div>
		<p><?php esc_html_e( 'A reading-options button for your visitors. Their choices stay in their own browser. Nothing is tracked.', 'spadecraft-accessibility' ); ?></p>
		<form method="post" action="options.php">
			<?php settings_fields( 'spadecraft_accessibility' ); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><?php esc_html_e( 'Show the button', 'spadecraft-accessibility' ); ?></th>
					<td><label><input type="checkbox" name="<?php echo esc_attr( $n ); ?>[on]" value="1" <?php checked( 1, $o['on'] ); ?>> <?php esc_html_e( 'On every public page', 'spadecraft-accessibility' ); ?></label></td>
				</tr>
				<tr>
					<th scope="row"><?php esc_html_e( 'Side', 'spadecraft-accessibility' ); ?></th>
					<td>
						<label><input type="radio" name="<?php echo esc_attr( $n ); ?>[side]" value="left" <?php checked( 'left', $o['side'] ); ?>> <?php esc_html_e( 'Bottom left', 'spadecraft-accessibility' ); ?></label><br>
						<label><input type="radio" name="<?php echo esc_attr( $n ); ?>[side]" value="right" <?php checked( 'right', $o['side'] ); ?>> <?php esc_html_e( 'Bottom right', 'spadecraft-accessibility' ); ?></label>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="sca-color"><?php esc_html_e( 'Button color', 'spadecraft-accessibility' ); ?></label></th>
					<td><input type="color" id="sca-color" name="<?php echo esc_attr( $n ); ?>[color]" value="<?php echo esc_attr( $o['color'] ); ?>"> <p class="description"><?php esc_html_e( 'Pick a dark color so the white icon stands out. Also used for the focus ring.', 'spadecraft-accessibility' ); ?></p></td>
				</tr>
				<tr>
					<th scope="row"><label for="sca-offset"><?php esc_html_e( 'Lift it up', 'spadecraft-accessibility' ); ?></label></th>
					<td><input type="number" id="sca-offset" min="0" max="300" step="1" class="small-text" name="<?php echo esc_attr( $n ); ?>[offset]" value="<?php echo esc_attr( (string) $o['offset'] ); ?>"> px <p class="description"><?php esc_html_e( 'Use this if a chat bubble or cookie bar sits in the same corner.', 'spadecraft-accessibility' ); ?></p></td>
				</tr>
				<tr>
					<th scope="row"><label for="sca-stmt"><?php esc_html_e( 'Accessibility statement', 'spadecraft-accessibility' ); ?></label></th>
					<td><input type="url" id="sca-stmt" class="regular-text" placeholder="https://" name="<?php echo esc_attr( $n ); ?>[statement]" value="<?php echo esc_attr( $o['statement'] ); ?>"> <p class="description"><?php esc_html_e( 'Optional. A link to your statement page, shown at the bottom of the panel.', 'spadecraft-accessibility' ); ?></p></td>
				</tr>
				<tr>
					<th scope="row"><?php esc_html_e( 'Always-on helpers', 'spadecraft-accessibility' ); ?></th>
					<td>
						<label><input type="checkbox" name="<?php echo esc_attr( $n ); ?>[skip]" value="1" <?php checked( 1, $o['skip'] ); ?>> <?php esc_html_e( 'Add a "Skip to content" link (only if your theme has none)', 'spadecraft-accessibility' ); ?></label><br>
						<label><input type="checkbox" name="<?php echo esc_attr( $n ); ?>[focus]" value="1" <?php checked( 1, $o['focus'] ); ?>> <?php esc_html_e( 'Add a clear focus ring for keyboard users', 'spadecraft-accessibility' ); ?></label>
					</td>
				</tr>
			</table>
			<?php submit_button(); ?>
		</form>
		<div class="sca-credit">
			<p><?php
			/* translators: the word "love" is wrapped in a colored span. */
			echo wp_kses( __( 'Made with <span>love</span> by Teevee the Marketer at Rockstar.Marketing.', 'spadecraft-accessibility' ), array( 'span' => array() ) );
			?><small><?php esc_html_e( 'Free, to help more people read the web.', 'spadecraft-accessibility' ); ?></small></p>
			<a class="rv" href="<?php echo esc_url( SPADECRAFT_ACCESSIBILITY_REVIEW ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'Leave a review', 'spadecraft-accessibility' ); ?></a>
			<a class="rs" href="<?php echo esc_url( SPADECRAFT_ACCESSIBILITY_SITE ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'Visit Rockstar.Marketing', 'spadecraft-accessibility' ); ?></a>
		</div>
		<p class="description" style="max-width:640px"><?php esc_html_e( 'Good to know: a button like this helps visitors, but it does not make a site meet WCAG or the ADA by itself. Alt text on images, real headings, labeled form fields and enough color contrast still matter most.', 'spadecraft-accessibility' ); ?></p>
	</div>
	<?php
}
