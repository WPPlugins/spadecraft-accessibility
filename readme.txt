=== Spadecraft Accessibility ===
Contributors: teeveethemarketer
Tags: accessibility, a11y, dyslexia, contrast, font size
Requires at least: 5.8
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.5
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A small reading button for your visitors: high contrast, a dyslexia-friendly font, bigger text, calmer motion. No tracking, no cookies.

== Description ==

Spadecraft Accessibility adds one small round button to the corner of your site.

Visitors tap it and pick what helps them read.

**Quick profiles, one tap each**

* Low vision: high contrast, bigger text, underlined links.
* Dyslexia: a readable font, more space between letters and lines, a reading guide.
* Motion: pauses animations and videos.
* Focus: a reading guide and calmer motion.

**Or pick your own**

* High contrast
* Readable font (Atkinson Hyperlegible, included in the plugin)
* Underline links
* Text spacing
* Reading guide
* Left-align text
* Pause motion
* Text size: A, A+, A++
* Reset, and an optional link to your accessibility statement

**Always on, unless you turn them off**

* A "Skip to content" link, only when your theme has none.
* A clear focus ring for keyboard users.

**Light and private**

* Choices stay in the visitor's own browser and follow them from page to page.
* No tracking, no cookies, no accounts, no calls to other sites.
* Works with page caching, and shows no flash of the wrong look on load.
* Pause motion turns on by itself when the visitor's device asks for reduced motion.

**Good to know**

A button like this helps people read your site.

It does not make a site meet WCAG or the ADA by itself.

Alt text on images, real headings, labeled form fields and good color contrast still matter most.

Made with love by Teevee the Marketer at Rockstar.Marketing.

== Installation ==

1. In WordPress, go to Plugins > Add New, search for "Spadecraft Accessibility", then Install Now and Activate.
2. Go to Tools > Accessibility to pick the side, the button color and your statement link.

== Frequently Asked Questions ==

= Does this make my site ADA or WCAG compliant? =

No plugin can do that alone. It gives visitors helpful reading options, and it adds a skip link and a focus ring. Your content still needs alt text, headings and good contrast.

= Does it track visitors or set cookies? =

No. Each visitor's choices are saved only in their own browser (localStorage). Nothing is sent anywhere.

= A chat bubble sits in the same corner. What do I do? =

Use "Lift it up" in the settings to move the button higher, or put it on the other side.

= Will it slow my site down? =

It loads one small script and one small stylesheet. The font only loads when a visitor turns Readable font on.

== Screenshots ==

1. The reading options panel, opened from the round button.
2. High contrast with the Low vision profile on.
3. The settings page: side, color, lift, statement link and helpers.

== Privacy ==

No data leaves the visitor's browser. No cookies, no analytics, no requests to other sites. The font file ships inside the plugin.

== Credits ==

Made with love by Teevee the Marketer at Rockstar.Marketing: https://rockstar.marketing/

Atkinson Hyperlegible by the Braille Institute of America, SIL Open Font License 1.1 (assets/fonts/OFL.txt).

== Changelog ==

= 1.0.5 =
* The settings page moved to Tools > Accessibility (out of the Settings menu).

= 1.0.4 =
* Settings page in the Spadecraft colors.

= 1.0.3 =
* The early script is printed through WordPress core (wp_print_inline_script_tag).

= 1.0.2 =
* Credit and "Leave a review" links on the settings page and the Plugins screen.

= 1.0.1 =
* High contrast no longer paints see-through layers (chat widgets, overlays) black, which could black out the whole page.
* The button always sits on top, so it can always be turned off.

= 1.0.0 =
* First release.
