# Stag Theme

**A calm, earthy dark theme for VS Code, with brackets you can actually follow.**

Stag feels like a walk through a forested mountain range: warm golds, soft purples, deep pine and
sandstone on a near-black background. Keywords stay quiet, so the parts of your code that carry
meaning get the color. Brackets come in three clear colors, so you can see at a glance where every
block opens and closes, even five levels deep in JSX.

![Stag Dark with a React component open](images/Default-dark-tsx.png)

## Why Stag

- **Easy on the eyes for long sessions.** Stag is built on the calm, earthy feel of Gruvbox. No
  harsh blues, no clashing colors right next to each other.
- **Quiet keywords, loud meaning.** `import`, `const` and `return` are a muted ember red that sits
  back. Functions are gold, variables teal, values orange, so what your code *does* stands out.
- **Brackets in three colors.** Purple, green, orange, then the same again. Neighbouring levels never
  share a color, so `))}` is three different brackets you can tell apart.
- **A guide line for the block you're in.** Click inside any bracket and a line in that bracket's
  color shows where the block starts and ends. Stag turns this on for you.
- **One accent for "you are here".** The cursor, the active tab, the current line number, search
  results and buttons are all aged copper. Everything else in the interface stays neutral.

## Pick your bracket volume

Stag Dark comes in two versions. The code colors are identical; only the brackets change.

### Stag Dark

The brackets use the same calm purple, green and orange as the rest of the theme. They're easy to
tell apart, but they blend into the code. Pick this one if you want everything to feel quiet and in
balance.

![Brackets in Stag Dark](images/brackets-stag-dark.png)

### Stag Dark High Vis Brackets

The same three colors, turned all the way up: vivid violet, signal green and bright orange. Every
bracket jumps off the screen, while the rest of the code stays exactly as calm as in Stag Dark. Pick
this one if you work in deeply nested code (React, config files, long function chains), or if you
just want to find the matching bracket without searching.

![Brackets in Stag Dark High Vis Brackets](images/brackets-high-vis.png)

Look at line 23, `))}`: in Stag Dark the three closing brackets are soft purple, orange and green; in
High Vis Brackets they're bright enough to spot from across the room. A bracket without a partner is
always shown in red, in both versions.

### Prefer a light background?

Stag also comes in two light versions, on a warm bone background instead of near-black:

- **Stag Light**: the same color roles as Stag Dark, darkened so every color stays readable on a
  light background. Gold becomes olive, orange becomes burnt orange, strings become taupe.
- **Stag Light High Vis Brackets**: the same, with extra bold brackets in deep rust, violet and
  forest green. On a light background, brackets stand out by being darker and richer than the code
  around them rather than brighter.

Both light versions meet the WCAG AA contrast standard: every bit of text is at least 4.5:1 against
the background, also on the line you're editing.

## Install

1. Open the Extensions view in VS Code (`Ctrl+Shift+X`, or `Cmd+Shift+X` on Mac).
2. Search for **Stag Theme** and click **Install**.
3. Press `Ctrl+K` then `Ctrl+T` (`Cmd+K` then `Cmd+T` on Mac) and pick one of the four versions:
   **Stag Dark**, **Stag Dark High Vis Brackets**, **Stag Light** or **Stag Light High Vis Brackets**.

That's it: there's nothing to set up for the brackets. Bracket colors are built into VS Code and on
by default, and Stag turns on the bracket pair guide line for you, so the line that connects the
bracket pair you're in shows up right after installing. No settings to change.

Using VSCodium, Cursor or another editor based on VS Code? Stag is also on
[Open VSX](https://open-vsx.org/).

You can switch between the versions at any time with the same shortcut. Try them on your own
code; you'll know within a minute which one you like.

## What the colors mean

Once you know the colors, you can read code at a glance:

- **Gold**: functions, methods, types and classes (`useState`, `TrailCard`, `Tine`), and JSX
  attributes like `className`
- **Teal**: variables and parameters (`tines`, `open`)
- **Purple**: properties and object keys (`tine.label`, `title:`)
- **Orange**: values like numbers, `true`, `false` and `null`
- **Green**: JSX and HTML tags (`<section>`, `<li>`), and CSS `:hover` and `::before`
- **Sand**: strings
- **Ember red**: keywords (`import`, `const`, `if`, `return`)
- **Blue**: kept for rare things, like regular expressions and `\n`, so it means something when you
  see it
- **Grey**: punctuation, and comments in italic

The theme is tuned for TypeScript, JavaScript and React, with its own touches for Go, CSS, JSON and
Markdown. The terminal colors are matched too, so `git status` and `npm audit` fit right in.

## Stag in your terminal

Want the same colors outside VS Code? Stag Dark is available for Ghostty, Kitty, Alacritty, WezTerm,
Windows Terminal, Ptyxis, GNOME Terminal and iTerm2, plus a theme for the fish shell that colors your commands as
you type and a [Starship](https://starship.rs) prompt. Grab the file you need from the
[`extras` folder](https://github.com/AntlerCode/stag-theme/tree/main/extras) and follow the
two-step guide there.

## Stag in Neovim

All four versions are available for Neovim as
[stag.nvim](https://github.com/AntlerCode/stag.nvim), with the same colors, Treesitter and LSP
support, and the purple, green and orange brackets (through rainbow-delimiters.nvim). With
Neovim's built-in plugin manager (0.12 or newer), put this in `~/.config/nvim/init.lua`:

```lua
vim.pack.add({ "https://github.com/AntlerCode/stag.nvim" })
vim.cmd.colorscheme("stag")
```

With lazy.nvim:

```lua
{ "AntlerCode/stag.nvim", lazy = false, priority = 1000, config = function() vim.cmd.colorscheme("stag") end }
```

## Stag in JetBrains IDEs

All four versions are available for IntelliJ IDEA, WebStorm, GoLand, PyCharm, Rider and the other
JetBrains IDEs as [Stag Theme on the JetBrains Marketplace](https://plugins.jetbrains.com/plugin/37621-stag-theme).
Install it from **Settings → Plugins → Marketplace** (search for "Stag Theme"), then pick a version
under **Settings → Appearance & Behavior → Appearance → Theme**. For the purple, green and orange
brackets, also install the Rainbow Brackets plugin.

## Tips

- **Turn the bracket guide line off:** set `editor.guides.bracketPairs` to `false` in your settings.
  Stag only sets it as a default: if you've already chosen your own value, yours always wins. The
  default applies while Stag Theme is installed, also when you use a different theme.
- **No bracket colors at all?** Bracket colors are on by default in VS Code. If you turned them off
  at some point, set `editor.bracketPairColorization.enabled` back to `true`.

## Credits

Made by AntlerCode. Originally based on the
[Gruvbox theme](https://github.com/jdinhify/vscode-theme-gruvbox) (MIT), see
`LICENSE-gruvbox-generator`.
