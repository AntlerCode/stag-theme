# stag.nvim

**A calm, earthy colorscheme for Neovim, with brackets you can actually follow.**

Stag feels like a walk through a forested mountain range: warm golds, soft purples, deep pine and
sandstone on a near-black background. Keywords stay quiet, so the parts of your code that carry
meaning get the color. It's the Neovim version of [Stag Theme for VS Code](https://github.com/AntlerCode/stag-theme),
generated from the same colors, so both editors look the same.

## Four versions

- `stag`: Stag Dark, the main theme.
- `stag-high-vis`: the same, with brackets turned all the way up (bright orange, violet, green).
- `stag-light`: a light version on a warm bone background. Every color meets WCAG AA contrast.
- `stag-light-high-vis`: the light version with extra bold brackets.

## Install

With Neovim's built-in plugin manager (Neovim 0.12 or newer), put this in
`~/.config/nvim/init.lua`:

```lua
vim.pack.add({ "https://github.com/AntlerCode/stag.nvim" })
vim.cmd.colorscheme("stag")
```

The first time you start Neovim it asks to install stag.nvim; say yes.

Or with [lazy.nvim](https://github.com/folke/lazy.nvim):

```lua
{
  "AntlerCode/stag.nvim",
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme("stag")
  end,
}
```

Any other plugin manager works too: install `AntlerCode/stag.nvim`, then run `:colorscheme stag`.

## Bracket colors

Neovim doesn't color brackets by nesting level on its own. Install
[rainbow-delimiters.nvim](https://github.com/HiPhish/rainbow-delimiters.nvim) and Stag colors them
orange, purple and green, the same as in VS Code. No configuration needed: Stag sets the plugin's
default colors so neighbouring levels never share a color.

## Options

Call `setup` before `:colorscheme` (all optional):

```lua
require("stag").setup({
  italic_comments = true, -- comments in italic
  transparent = false,    -- leave the background empty so the terminal shows through
  overrides = function(c) -- change or add highlight groups, using Stag's colors
    return { CursorLineNr = { fg = c.gold, bold = true } }
  end,
})
```

`require("stag").colors("dark")` gives you the colors of a version, for your own highlights.

## Plugins

Stag has colors for Treesitter, LSP semantic tokens and diagnostics, plus gitsigns, telescope,
nvim-cmp, blink.cmp, which-key, neo-tree, nvim-tree, indent-blankline, lazy.nvim and
rainbow-delimiters. For [lualine](https://github.com/nvim-lualine/lualine.nvim), use
`theme = "stag"`; it follows whichever Stag version is active.

## Credits

Made by AntlerCode. MIT licensed. This repository is generated from
[AntlerCode/stag-theme](https://github.com/AntlerCode/stag-theme); color changes happen there.
