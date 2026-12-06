# Block Visibility

![Block Visibility](https://github.com/ndiego/block-visibility/blob/main/_wordpress-org/banner-1544x500.png)

[![Active Installs](https://img.shields.io/wordpress/plugin/installs/block-visibility?logo=wordpress&logoColor=%23fff&label=Active%20Installs&labelColor=%2323282D&color=%2323282D)](https://wordpress.org/plugins/block-visibility/) [![Playground Demo Link](https://img.shields.io/wordpress/plugin/v/block-visibility?logo=wordpress&logoColor=%23fff&label=Playground%20Demo&labelColor=%233858e9&color=%233858e9)](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/ndiego/block-visibility/main/_playground/blueprint.json) [![Studio Demo Link](https://img.shields.io/wordpress/plugin/v/block-visibility?logo=wordpress&logoColor=%23fff&label=Open%20in%20WordPress%20Studio&labelColor=%2323282D&color=%2323282D)](https://wp.com/open?deep_link=add-site%3Fblueprint_url%3Dhttps%253A%252F%252Fraw.githubusercontent.com%252Fndiego%252Fblock-visibility%252Frefs%252Fheads%252Fmain%252F_playground%252Fblueprint.json
)



[Block Visibility](https://wordpress.org/plugins/block-visibility/) allows you to dynamically control which blocks are visible on your WordPress website and who can see them, which includes the ability to schedule blocks.

Block Visibility is built exclusively for the WordPress Editor (Gutenberg) and is designed to work with **any** WordPress block. This includes blocks natively provided by WordPress, third-party blocks, and even block-based widgets.

Watch the [Plugin Overview](https://www.youtube.com/watch?v=CW1L4vBpXjw) demo video to get started with Block Visibility.

## Integrations

Block Visibility also includes direct integrations for the following third-party services.

* [WooCommerce](docs/integrations.md#woocommerce)
* [Advanced Custom Fields](docs/integrations.md#advanced-custom-fields)
* [Easy Digital Downloads](docs/integrations.md#easy-digital-downloads)
* [WP Fusion](docs/integrations.md#wp-fusion)

## Documentation

Documentation lives in the [`docs`](docs/) folder of this repository:

- [Getting started](docs/getting-started.md)
- [Settings](docs/settings.md)
- [Visibility controls](docs/controls.md)
- [Integrations](docs/integrations.md)
- [Developers](docs/developers.md)
- [FAQ](docs/faq.md)

## Support

- [Support forum on WordPress.org](https://wordpress.org/support/plugin/block-visibility/)
- [Report a bug or request a feature](https://github.com/ndiego/block-visibility/issues)
- [Download on WordPress.org](https://wordpress.org/plugins/block-visibility/)

## Installation

1. Make sure you are running the latest version of WordPress, and you are using the Block Editor
2. Download Block Visibility from the [WordPress plugin directory](https://wordpress.org/plugins/block-visibility/).

## Requirements

- WordPress 6.6+
- PHP 7.4+

## Development

1. Set up a local WordPress environment.
2. In the `wp-content/plugins` folder, clone the GitHub repository: `https://github.com/ndiego/block-visibility.git`
3. Navigate to the `wp-content/plugins/block-visibility` folder in the command line.
4. Run the `npm install` command to install the plugin's dependencies within a `/node_modules/` folder.
5. Run the `composer install` command to install the additional WordPress composer tools within a `/vendor/` folder.
5. Run the `npm run start` command to compile and watch source files for changes while developing.
