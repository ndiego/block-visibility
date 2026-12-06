const BV_GITHUB = 'https://github.com/ndiego/block-visibility';
const BV_DOCS_HOME = `${ BV_GITHUB }/tree/main/docs`;
const BV_DOCS = `${ BV_GITHUB }/blob/main/docs/`;

const docsLink = ( file, anchor = '' ) =>
	`${ BV_DOCS }${ file }${ anchor ? `#${ anchor }` : '' }`;

const links = {
	general: {
		home: BV_GITHUB,
		docs: BV_DOCS_HOME,
		orgSupport: 'https://wordpress.org/support/plugin/block-visibility',
		orgReviews:
			'https://wordpress.org/support/plugin/block-visibility/reviews/?filter=5',
		gitHub: BV_GITHUB,
	},
	settings: {
		home: BV_GITHUB,
		docs: BV_DOCS_HOME,
		general: docsLink( 'settings.md', 'general-settings' ),
		blockEditor: docsLink( 'settings.md', 'block-editor' ),
		fullControlMode: docsLink( 'settings.md', 'full-control-mode' ),
		blockManager: docsLink( 'settings.md', 'block-manager' ),
		visibilityControls: docsLink(
			'settings.md',
			'visibility-control-settings'
		),
		visibilityControlsIntegrations: docsLink( 'integrations.md' ),
	},
	editor: {},
};

// Maps each visibility control to its section in the docs.
const controls = {
	acf: docsLink( 'integrations.md', 'advanced-custom-fields' ),
	browserDevice: docsLink( 'controls.md', 'browser--device' ),
	cookie: docsLink( 'controls.md', 'cookie' ),
	dateTime: docsLink( 'controls.md', 'date--time' ),
	edd: docsLink( 'integrations.md', 'easy-digital-downloads' ),
	hideBlock: docsLink( 'controls.md', 'hide-block' ),
	location: docsLink( 'controls.md', 'location' ),
	metadata: docsLink( 'controls.md', 'metadata' ),
	queryString: docsLink( 'controls.md', 'query-string' ),
	referralSource: docsLink( 'controls.md', 'referral-source' ),
	screenSize: docsLink( 'controls.md', 'screen-size' ),
	urlPath: docsLink( 'controls.md', 'url-path' ),
	userRole: docsLink( 'controls.md', 'user-role' ),
	visibilityPresets: docsLink( 'getting-started.md', 'visibility-presets' ),
	woocommerce: docsLink( 'integrations.md', 'woocommerce' ),
	wpFusion: docsLink( 'integrations.md', 'wp-fusion' ),
};

Object.entries( controls ).forEach( ( [ control, url ] ) => {
	links.settings[ control ] = url;
	links.editor[ control ] = url;
} );

export default links;
