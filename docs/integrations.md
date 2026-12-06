# Integrations

Integration controls appear only when the related plugin is installed and active. You can enable or disable them in the [visibility control settings](settings.md#visibility-control-settings). All of them use rule sets and include **Hide when rules apply**. See [Controls and control sets](getting-started.md#controls-and-control-sets).

- [Advanced Custom Fields](#advanced-custom-fields)
- [WooCommerce](#woocommerce)
- [Easy Digital Downloads](#easy-digital-downloads)
- [WP Fusion](#wp-fusion)

## Advanced Custom Fields

Show or hide a block based on [Advanced Custom Fields](https://wordpress.org/plugins/advanced-custom-fields/) values. The available fields come from your ACF field groups. Fields can be evaluated on the current post, the current user, or ACF options pages.

Choose a field, then an operator: has any value, has no value, is equal to, is not equal to, is greater than, is greater than or equal to, is less than, is less than or equal to, contains, or does not contain.

ACF fields can't be read in the editor's Preview window, so conditions may look broken there. Check the published page instead.

## WooCommerce

Show or hide a block based on the [WooCommerce](https://wordpress.org/plugins/woocommerce/) cart, customer history, or product data. Supports variable products. Useful for upsells, free-shipping notices, and loyalty messaging.

**Cart rules**

- **Cart Contents:** Empty, not empty, or contains products or categories. When choosing products or categories, set whether the cart must contain at least one, all, or none of them.
- **Total Products in Cart:** Total item count, including quantities. For example, 5 shirts and 1 pair of pants is 6.
- **Total Cart Value**
- **Quantity of Product in Cart** / **Quantity of Category in Cart:** The quantity is checked separately for each selected product or category, and every one must pass.

**Customer history rules** (require a logged-in customer; otherwise the rule fails and the block is hidden)

- **Total Spend**, **Total Orders**, **Average Order Value**
- **Quantity of Products Ordered** / **Quantity of Category Ordered**
- **Time Since Order** / **Product Ordered** / **Category Ordered:** Days since the customer's first or last order.
- **Date of Order** / **Product Ordered** / **Category Ordered**

Processing and completed orders are both counted.

**Product rules**

- **Product Inventory:** In stock, out of stock, or on backorder.
- **Amount of Product in Stock**

Product rules can also **detect the current product** on single product pages, product templates, and inside Query Loop blocks. To target product categories or tags, use the [Location](controls.md#location) control.

## Easy Digital Downloads

Show or hide a block based on the [Easy Digital Downloads](https://wordpress.org/plugins/easy-digital-downloads/) cart or customer history. Supports variable pricing.

The rules match the WooCommerce control:

- **Cart rules:** Cart Contents, Total Products in Cart, Total Cart Value, Quantity of Product in Cart, and Quantity of Category in Cart.
- **Customer history rules** (require a logged-in customer): Total Spend, Average Order Value, Total Orders, Quantity of Products/Category Ordered, Time Since Order/Product/Category Ordered, and Date of Order/Product/Category Ordered.

## WP Fusion

Show or hide a block based on tags from your CRM through [WP Fusion](https://wpfusion.com/). Works with WP Fusion Lite and the paid version.

- **Required Tags (Any):** Show if the logged-in user has at least one of the tags.
- **Required Tags (All):** Show if the logged-in user has all of the tags.
- **Required Tags (Not):** Hide from logged-in users who have any of the tags.

The Any and All fields require the [User Role](controls.md#user-role) control to be set to Logged-in or User Role. If User Role is Public or disabled, the Not field still shows the block to logged-out visitors.

If WP Fusion's "Exclude Administrators" setting is on, administrators always see the block.
