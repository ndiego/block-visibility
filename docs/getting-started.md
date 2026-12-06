# Getting started

## Installation

Block Visibility is available for free on the [WordPress.org plugin directory](https://wordpress.org/plugins/block-visibility/).

1. In your WordPress dashboard, go to **Plugins → Add New Plugin**.
2. Search for "Block Visibility".
3. Click **Install Now**, then **Activate**.

You can also download the `.zip` from WordPress.org and upload it via **Plugins → Add New Plugin → Upload Plugin**.

Block Visibility works only with the Block Editor (including the Site Editor and the block-based Widgets screen). It does not work with the Classic Editor or page builders like Elementor.

## How it works

Once activated, a **Visibility** panel is added to the block settings sidebar for each selected block. Use the options menu (three vertical dots) on the panel to add the controls you need, then configure them. Visibility is evaluated on the server, so hidden blocks are never rendered on the front end. The one exception is the [Screen Size](controls.md#screen-size) control, which uses CSS.

The [Hide Block](controls.md#hide-block) control is also available in the block toolbar for quick access.

## Controls and control sets

A **visibility control** is a single condition, such as a date range or a user role. A **control set** is a group of controls.

- All active controls in a control set must pass for the block to be visible (AND logic).
- Many controls also use **rule sets**. All rules in a rule set must pass (AND), but only one rule set needs to pass (OR).
- Most rule-based controls include a **Hide when rules apply** toggle that inverts the result.
- If a rule is incomplete or references something that no longer exists (for example, a deleted product), the rule is ignored and the block defaults to visible unless another rule hides it.

See [Visibility controls](controls.md) for the full list.

## Visibility Presets

A Visibility Preset is a reusable collection of visibility conditions that you can apply to any number of blocks. Update the preset once and every block using it updates too.

**Create a preset.** Open the Visibility Preset Manager from the Block Editor options menu (three vertical dots in the top toolbar), or add the Visibility Presets control to a block's Visibility panel and click its settings icon. Click **+** to create a preset, configure its controls, and publish it.

**Apply a preset.** Select a block, add the Visibility Presets control in the Visibility panel, and choose one or more presets.

Things to know:

- Presets can contain multiple control sets. A block is visible if **any** control set in the preset passes (OR logic). Add sets with the **+** icon in the manager's navigation bar.
- If a block has several presets, **all** presets must pass. Any controls set directly on the block also apply.
- Only Administrators and Editors can create or edit presets. Authors can apply existing presets.
- Each preset can be disabled. Blocks hidden by a disabled preset become visible again. You can also disable presets entirely in the [visibility control settings](settings.md#visibility-control-settings).
