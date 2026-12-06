# FAQ

### Does this work with any block?

Yes, including third-party blocks. Child blocks (such as an individual Column) are excluded by default. Enable [Full Control Mode](settings.md#full-control-mode) to add visibility controls to every block. If you find a block that doesn't work, please [open an issue](https://github.com/ndiego/block-visibility/issues).

### Does it work with any theme?

Yes. Block Visibility isn't theme-specific. It works with classic and block themes, including in the Site Editor and the block-based Widgets screen.

### Does it work with the Classic Editor, Elementor, or other page builders?

No. It only works with content edited in the Block Editor.

### Is visibility controlled with CSS?

No, except for the [Screen Size](controls.md#screen-size) control. All other controls are evaluated on the server, so hidden blocks are never rendered or sent to the browser. Screen Size CSS is only loaded when that control is enabled, and you can turn it off and add your own.

### My block is still visible. What should I check?

- Make sure the control is enabled in the [visibility control settings](settings.md#visibility-control-settings) and the block type isn't disabled in the [Block Manager](settings.md#block-manager).
- Check whether "Hide when rules apply" is toggled on.
- Remember that incomplete rules are ignored and default to showing the block.
- Check for page caching. Visibility is calculated when a page is rendered, so full-page caches can serve the wrong version for user-, cookie-, cart-, or time-based conditions.

### Do I still need Block Visibility Pro?

No. All Pro features were moved into the free plugin in version 3.1.0. Pro can be deactivated and deleted.

### Where can I get help or request a feature?

Ask questions in the [WordPress.org support forum](https://wordpress.org/support/plugin/block-visibility/). Report bugs and request features on [GitHub](https://github.com/ndiego/block-visibility/issues).
