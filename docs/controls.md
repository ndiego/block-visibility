# Visibility controls

Add controls to a block from the options menu (three vertical dots) in the block's **Visibility** panel. Controls can be enabled or disabled site-wide in the [visibility control settings](settings.md#visibility-control-settings).

For how controls, control sets, and rule sets combine, see [Controls and control sets](getting-started.md#controls-and-control-sets).

- [Hide Block](#hide-block)
- [Date & Time](#date--time)
- [User Role](#user-role)
- [Screen Size](#screen-size)
- [Location](#location)
- [Query String](#query-string)
- [URL Path](#url-path)
- [Referral Source](#referral-source)
- [Browser & Device](#browser--device)
- [Cookie](#cookie)
- [Metadata](#metadata)
- [Visibility Presets](getting-started.md#visibility-presets)
- Integrations: [Advanced Custom Fields](integrations.md#advanced-custom-fields), [WooCommerce](integrations.md#woocommerce), [Easy Digital Downloads](integrations.md#easy-digital-downloads), [WP Fusion](integrations.md#wp-fusion)

## Hide Block

Hides the block from everyone on the front end. Useful for drafting changes to a published page, or for keeping content you'll need again later (seasonal promotions, past events) without deleting it.

Toggle it from the Visibility panel or, if [toolbar controls](settings.md#block-editor) are enabled, from the block toolbar. While a block is hidden, all other controls on it are ignored.

## Date & Time

Schedule when a block is visible. The control uses **schedules**: all settings in a schedule must pass (AND), and only one schedule needs to pass (OR).

- **Start / Stop:** Optional date and time to start and stop showing the block.
- **Seasonal:** Ignore the year so the schedule repeats every year.
- **Day of Week:** Click the recursion icon and choose which days the block is visible. This narrows the Start/Stop range.
- **Time of Day:** Click the clock icon and add one or more time intervals. This narrows both the Start/Stop range and the Day of Week settings.
- **Hide when schedules apply:** Hide the block instead of showing it.

You don't need to set every option. For example, to show a block every Monday from 9am to 5pm, select only "M" under Day of Week and add a 9:00–17:00 interval.

Times use the timezone set in **Settings → General** in WordPress.

## User Role

Show or hide a block based on who is viewing it. Choose one option:

- **Public:** Everyone (the default).
- **Logged-out:** Only visitors who are not logged in.
- **Logged-in:** Only logged-in users, whatever their role.
- **User Role:** Only users with the selected roles, including custom roles from other plugins. Enable **Hide on selected roles** to invert this.
- **Users:** Only the selected users. Enable **Hide on selected users** to invert this. Administrators only.
- **User Rule Sets:** Combine the conditions above (logged-in, logged-out, role, specific users) in rule sets for advanced logic, such as "all Editors except these users". Administrators only.

## Screen Size

Hide a block on desktop, tablet, or mobile screens. This is the only control that uses CSS (`display: none`), so the block is still loaded in the page. For server-side device targeting, use [Browser & Device](#browser--device).

Breakpoints can be changed in the visibility control settings, and two extra breakpoints can be enabled for finer control. You can also disable the plugin's front-end CSS and add your own.

Some blocks, such as Shortcode and Custom HTML, don't support custom CSS classes. Wrap them in a Group block and apply Screen Size to the Group instead.

## Location

Show or hide a block based on where it appears and the attributes of that location. Works especially well in templates and template parts in the Site Editor, and in block-based widgets. "Post" here means any post, page, or custom post type.

Available rules:

- **Page Type:** Front page, posts page, singular, archive, search results, or 404.
- **Post Type**, **Post Taxonomy** (include or exclude terms), **Post** (specific posts), and **Post ID**.
- **Post attributes:** Author (including "current user is the author"), Featured Image, Excerpt, Comments (has, has none, or a count), Hierarchy (top-level, parent, or child), Relative Hierarchy (parent of / child of), and Supports (comments, excerpts, featured images).
- **Archives:** Archive Type (post type, taxonomy, author, or date archives) and Archive (specific terms or authors).
- **Taxonomy attributes:** Term Hierarchy, Relative Term Hierarchy (direct parents and children only), and Supports (term hierarchy).

Includes **Hide when rules apply**.

## Query String

Show or hide a block based on query strings in the URL, such as `?promo=spring`. Enter one value per line in any of these formats:

- `param=value`: the parameter with a specific value
- `param=*` or `param`: the parameter with any value

Fields:

- **Required Queries (Any):** Show if the URL has at least one of these.
- **Required Queries (All):** Show if the URL has all of these (it can have others).
- **Required Queries (Not):** Hide if the URL has any of these. This takes precedence over the other fields.

## URL Path

Show or hide a block based on the current URL path. Enter one path per line, without the domain. For example, enter `/category/destinations` to match `https://example.com/category/destinations`.

- **URL Path Contains:** Show if the path contains at least one of the values.
- **URL Path Does Not Contain:** Hide if the path contains any of the values. This takes precedence over Contains.

## Referral Source

Show or hide a block based on the referring URL, using domains, full URLs, or URL fragments. This also works for navigation between pages on your own site. Enter one value per line.

- **Referral URL Contains:** Show if the referrer contains at least one of the values.
- **Referral URL Does Not Contain:** Hide if the referrer contains any of the values. This takes precedence over Contains.
- **Show if no referral URL:** By default, the block is hidden when no referrer is available. Enable this to show it instead.

The referrer isn't always available:

- Browsers don't send it from an HTTPS site to an HTTP site.
- Links with `rel="noreferrer"` don't send it.
- Some sites use URL shorteners. For example, links from Twitter/X come from `t.co`.

If you control the link, the [Query String](#query-string) control is more reliable.

## Browser & Device

Show or hide a block based on the visitor's browser and device, detected on the server from the user agent. Detection is very accurate but never perfect, and user agents can be spoofed.

- **Browser:** Chrome, Firefox, Microsoft Edge, Internet Explorer, Opera, Safari, or Samsung Internet.
- **Device Platform:** Android, iOS, Linux, Macintosh, or Windows.
- **Device Type:** Mobile, robot (crawlers like Googlebot), or desktop/other.

Includes **Hide when rules apply**.

## Cookie

Show or hide a block based on browser cookies. Block Visibility does not set cookies. You'll need to handle that separately.

Enter a cookie name and choose an operator: has any value, has no value (doesn't exist), is equal to, is not equal to, contains, or does not contain.

Includes **Hide when rules apply**.

## Metadata

Show or hide a block based on post metadata (custom fields) or the logged-in user's metadata. Enter a meta key and choose an operator: has any value, has no value, is equal to, is not equal to, contains, or does not contain.

User metadata rules fail, and hide the block, if the visitor is not logged in. If you use Advanced Custom Fields, the [ACF control](integrations.md#advanced-custom-fields) is a better fit.

Includes **Hide when rules apply**.
