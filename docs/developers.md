# Developers

Block Visibility can be extended with your own visibility controls and settings using the filters and slots below. For a working example, see [block-visibility-add-on-example](https://github.com/ndiego/block-visibility-add-on-example).

## PHP filters

| Filter | Arguments | Description |
| --- | --- | --- |
| `block_visibility_is_block_visible` | `bool $is_visible`, `array $settings`, `array $attributes` | Runs every front-end visibility test. If `$is_visible` is already `false`, another test hid the block, so return `false` too. |
| `block_visibility_control_set_is_block_visible` | `bool $is_visible`, `array $settings`, `array $controls` | Same as above, but per control set. Use this for controls that live inside control sets (and Visibility Presets). |
| `block_visibility_add_custom_classes` | `array $classes`, `array $settings`, `array $attributes` | Add CSS classes to a block on render. |
| `block_visibility_control_set_add_custom_classes` | `array $classes`, `array $settings`, `array $controls` | Add CSS classes per control set. |
| `block_visibility_settings` | `array $settings` | Register custom plugin settings (the schema for the `block_visibility_settings` option). |
| `block_visibility_settings_defaults` | `array $defaults` | Default values for custom settings. |
| `block_visibility_rest_variables` | `array $variables`, `string $request_type` | Add data to the plugin's REST variables endpoint, which is available in the editor and on the settings page. |
| `block_visibility_user_roles` | `array $roles` | Filter the user roles available to the User Role control. |
| `block_visibility_exclude_blocks_from_contextual_opacity` | `array $blocks` | Block names (without `core/`) excluded from contextual opacity. Defaults to `paragraph`, `heading`, and `verse`. |

## JavaScript filters

All filters use `@wordpress/hooks`.

| Filter | Location | Description |
| --- | --- | --- |
| `blockVisibility.attributes` | `src/editor/index.js` | Filter the `blockVisibility` attribute schema. Add sub-attributes for custom controls here, or blocks will error. |
| `blockVisibility.globallyRestrictedBlockTypes` | `src/editor/index.js` | Block types that should never get visibility controls. |
| `blockVisibility.widgetAreaRestrictedBlockTypes` | `src/editor/index.js` | Block types that should not get visibility controls when used as widgets. |
| `blockVisibility.controls` | `src/utils/get-enabled-controls.js` | All available controls. Register custom controls here. |
| `blockVisibility.enabledControls` | `src/utils/get-enabled-controls.js` | Controls that are enabled in settings, and whose plugin is active for integrations. Receives `enabledControls`, `settings`, and `variables`. |
| `blockVisibility.screenSizeIncompatibleBlockTypes` | `src/controls/screen-size/index.js` | Block types that can't use the Screen Size control (no CSS class support). |
| `blockVisibility.contextualIndicatorActiveControls` | `src/editor/contextual-indicators/index.js` | Active controls used to decide whether to show the contextual indicator. |
| `blockVisibility.contextualIndicatorClasses` | `src/editor/contextual-indicators/index.js` | Indicator classes added to blocks in the editor. |
| `blockVisibility.SettingTabs` | `src/settings/index.js` | Tabs on the settings page. |
| `blockVisibility.MastheadLinks` / `blockVisibility.FooterLinks` | `src/settings/` | Links in the settings page header and footer. |

### Component filters (`withFilters`)

| Filter | Location | Description |
| --- | --- | --- |
| `blockVisibility.addInspectorControls` | `src/editor/inspector-controls/index.js` | Add top-level controls to the Visibility panel (outside control sets, like Hide Block). |
| `blockVisibility.addControlSetControls` | `src/editor/inspector-controls/controls-panel.js`, `src/editor/preset-manager/control-set.js` | Add controls inside a control set. They appear on blocks and in Visibility Presets. |
| `blockVisibility.PluginSettings` | `src/settings/plugin-settings/index.js` | Add content to the General Settings tab. |
| `blockVisibility.VisibilityControls` | `src/settings/visibility-controls/index.js` | Add content to the Visibility Controls tab. |

## Slots

Render your UI into these with `<Fill name="...">` from `@wordpress/components`.

| Slot | Where it renders |
| --- | --- |
| `ControlSetControls-[uniqueIndex]` | Inside a control set, with the core controls. |
| `ControlSetControlsIntegrations-[uniqueIndex]` | Inside a control set, with the integration controls. |
| `ControlSetControlsBottom-[uniqueIndex]` | At the bottom of a control set. |
| `PluginSettings` | General Settings tab. |
| `VisibilityControls` | Visibility Controls tab, above the integrations section. |
| `VisibilityControlsGeneral` | Bottom of the General panel on the Visibility Controls tab. |
| `VisibilityControlsIntegrations` / `VisibilityControlsIntegrationsBottom` | Integrations section of the Visibility Controls tab. |
| `SettingTabs` | Settings page tab area. |
