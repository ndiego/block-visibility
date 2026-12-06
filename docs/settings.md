# Settings

Open the settings page from **Settings → Block Visibility** in the WordPress admin, or from the Settings link on the Plugins screen. There are three tabs: General Settings, Visibility Controls, and Block Manager.

## General settings

### Block Editor

- **Contextual indicators:** Show an icon and outline on blocks that have active visibility controls. You can change the indicator color or turn indicators off.
- **Contextual block opacity:** Reduce the opacity of blocks with active visibility controls. Requires contextual indicators to be enabled. Opacity is applied to a block's inner content, so blocks without a wrapper (such as Paragraph and Heading) are not affected.
- **Toolbar controls:** Add the Hide Block control to the block toolbar.
- **Control set utilities:** Copy and import visibility settings between blocks.

### User permissions

By default, anyone who can edit blocks can also change their visibility. Enable restrictions to choose which user roles can use visibility controls. Administrators always have access. Restricted users still see contextual indicators, but cannot change the settings.

### Full Control Mode

By default, visibility controls are only added to blocks that can be inserted directly into a post, so child blocks (such as an individual Column inside Columns) are excluded. Enable Full Control Mode to add visibility controls to every block and list all block types in the Block Manager.

Be careful when disabling Full Control Mode later: visibility settings already saved on those extra block types still apply on the front end, but you can no longer edit them. Clear those settings first.

### Uninstall

When enabled, the plugin's settings (the `block_visibility_settings` option) are deleted when the plugin is uninstalled. Visibility attributes saved on individual blocks are not removed, but they do nothing once the plugin is gone.

## Visibility control settings

The Visibility Controls tab lets you enable or disable each control, including third-party integrations. Disabling controls you never use keeps the Visibility panel uncluttered. Some controls also have their own settings here, such as the [Screen Size](controls.md#screen-size) breakpoints.

Integration controls appear in their own section and only when the related plugin is installed and active.

> **Heads up:** Disabling a control makes any blocks hidden by that control visible again, unless another control hides them. Re-enabling the control restores the previous behavior.

## Block Manager

The Block Manager lets you turn off visibility controls for specific block types. Use the search field to find block types quickly.

Disabling a block type removes the Visibility panel for that block **and** stops applying any visibility settings already saved on blocks of that type, so previously hidden blocks will reappear.

Can't find a block type? Enable [Full Control Mode](#full-control-mode).
