# Changelog

## 1.0.0
- Stag for JetBrains IDEs (IntelliJ IDEA, WebStorm, GoLand, PyCharm, Rider...): all four versions in
  one plugin on the JetBrains Marketplace, with the same colors for the editor and the UI. Bracket
  colors by level come through the Rainbow Brackets plugin.
- Every language in Stag's checklist has been checked by hand, in VS Code and in JetBrains.

## 0.4.0
- Every main language checked: the same role gets the same color everywhere. Types are gold
  (`uint8_t`, `u32`, `[string]`, `List<Tine>`), keys purple in YAML and TOML (YAML keys were green), `this` and `self`
  blue, HTML tags green (they were gold next to gold attributes).
- JSON keys are red (quotes included), `true`/`false`/`null` gold, numbers orange, strings sand.
- Languages whose grammar leaves variables untagged (Java, Python, Dart, Ruby, SQL, Swift...) show
  them teal instead of plain text.
- C# methods are gold instead of string-colored sand, variables teal, properties purple.
- PowerShell, Dockerfile and Makefile recipes look like the fish theme: commands red, arguments gold.
- Small fixes: the `$` of PHP and PowerShell variables, the `@` of decorators, CSS `@media`,
  number prefixes like `0x`, string prefixes like `f""`, and char quotes now match their token.
- README bracket screenshots show the new bracket order.

## 0.3.0
- Brackets now go purple, green, orange (was orange, purple, green), so a bracket never blends into
  the gold function name or purple key right next to it. Same colors, new order, in every version.
- String quote marks are the same color as the string.
- Bash looks like the fish theme: commands red, arguments and flags gold, every variable teal,
  `case` labels like strings, and `||` grey everywhere.
- C and C++: variables are teal instead of plain text, built-in types like `int` are gold like every
  other type, and `#include`, `#define` and `sizeof` are quiet red like `import`.
- New terminal: GNOME Terminal. Every terminal in the `extras` guide now has a copy-paste download
  command, and the Neovim guide shows Neovim's built-in plugin manager.

## 0.2.0
- Stag for Neovim: all four versions, as the `AntlerCode/stag.nvim` plugin.
- A Stag prompt for Starship (fish, bash, zsh, PowerShell). See the `extras` folder on GitHub.
- The terminal guide has copy-paste download commands for the fish theme and the Starship prompt.

## 0.1.1
- Stag Dark for your terminal: Ghostty, Kitty, Alacritty, WezTerm, Windows Terminal, Ptyxis and
  iTerm2, plus a theme for the fish shell. See the `extras` folder on GitHub.
- The README explains that the bracket guide line is on without any setup.

## 0.1.0
- New: Stag Light and Stag Light High Vis Brackets, on a bone background. Both meet the WCAG AA
  contrast standard.
- Brackets are orange, purple and green, repeated from level 4, in every version. High Vis Brackets
  uses the same three colors turned all the way up.
- CSS: plain words in values (like `opacity` in `transition`) and the `#` of hex colors are orange.
- New README with screenshots and a guide to the versions.

## 0.0.4
- The extension is now called Stag Theme and has an icon.
- All remaining Gruvbox colors are replaced with Stag's own palette.
- Search matches are copper. Added, edited and deleted lines are green, blue and red.
- Calmer colors for JSON values and Markdown titles.

## 0.0.3
- New variant: Stag Dark High Vis Brackets.
- Bracket pair guides are on by default.

## 0.0.2
- Copper is now the accent for everything active in the editor UI.

## 0.0.1
- First version of Stag Dark.
